import test from 'node:test';
import assert from 'node:assert/strict';

import { GreetingWall } from '../src/storage/GreetingWall.js';
import { decodeReply, encodeReply, readReplyCode } from '../src/storage/GreetingPackage.js';

/** 有 jsdom 才跑；没有就跳过，CI 里不会因为缺依赖变红。 */
async function loadDom() {
  for (const id of ['jsdom', '/tmp/jsd/node_modules/jsdom/lib/api.js']) {
    try {
      const mod = await import(id);
      if (mod?.JSDOM) return mod.JSDOM;
      if (mod?.default?.JSDOM) return mod.default.JSDOM;
    } catch {
      /* 换下一个来源 */
    }
  }
  return null;
}

const JSDOM = await loadDom();
const skip = JSDOM ? false : '本机没有 jsdom，跳过 DOM 集成测试';

const setGlobal = (name, value) => {
  Object.defineProperty(globalThis, name, { value, configurable: true, writable: true });
};

/** 把 jsdom 的窗口塞进 node 全局，模拟浏览器里的模块环境。 */
function useDom(url) {
  const dom = new JSDOM('<!doctype html><html><body></body></html>', { url, pretendToBeVisual: true });
  setGlobal('window', dom.window);
  setGlobal('document', dom.window.document);
  setGlobal('localStorage', dom.window.localStorage);
  setGlobal('navigator', dom.window.navigator);
  setGlobal('location', dom.window.location);
  setGlobal('history', dom.window.history);
  return dom;
}

const PHOTO = 'data:image/jpeg;base64,' + 'Zm9vYmFy'.repeat(40);

test('访客在分享页贴照片写祝福，能生成可被树主读回的回帖', { skip }, async () => {
  const dom = useDom('https://example.com/galaxy-christmas-tree/?s=share-abc');
  const { GreetingFlow } = await import('../src/ui/GreetingFlow.js');

  const stored = [];
  const added = [];
  const flow = new GreetingFlow({
    shared: true,
    shareId: 'share-abc',
    photoStore: { add: async (item) => stored.push(item) },
    photoWall: { addPhoto: (item) => added.push(item) },
    wall: new GreetingWall(dom.window.localStorage),
    normalizePhoto: async () => ({ dataUrl: PHOTO }),
    toast: () => {},
    refreshPhotos: () => {},
    baseUrl: dom.window.location.href,
  });

  flow.openContribute();
  const modal = document.getElementById('greeting-contribute');
  assert.ok(modal && !modal.classList.contains('hidden'), '面板应该打开');

  document.getElementById('contribute-name').value = '小雪';
  document.getElementById('contribute-message').value = '圣诞快乐，愿你今年的愿望都被接住';

  flow.draft.photos.push(PHOTO);
  flow._saveDraft();

  const generate = [...modal.querySelectorAll('button')].find((btn) => btn.textContent === '生成回帖');
  await generate.click();
  await new Promise((resolve) => setTimeout(resolve, 40));

  const link = modal.querySelector('.tree-share-link').value;
  assert.ok(link.startsWith('https://example.com/galaxy-christmas-tree/#reply='), '应当生成 hash 回帖链接');
  assert.ok(!modal.querySelector('.greeting-result').classList.contains('hidden'), '应该显示回帖结果区');

  const reply = await decodeReply(readReplyCode(link));
  assert.equal(reply.name, '小雪');
  assert.equal(reply.message, '圣诞快乐，愿你今年的愿望都被接住');
  assert.equal(reply.shareId, 'share-abc');
  assert.equal(reply.photos.length, 1);
});

test('树主打开回帖链接，收下后照片与留言都进了本地', { skip }, async () => {
  const dom = useDom('https://example.com/galaxy-christmas-tree/');
  const { GreetingFlow } = await import('../src/ui/GreetingFlow.js');

  const { code } = await encodeReply({ shareId: 's1', name: '阿明', message: '挂一张照片给你', photos: [PHOTO] });

  const stored = [];
  const added = [];
  const wall = new GreetingWall(dom.window.localStorage);
  let refreshed = 0;
  const flow = new GreetingFlow({
    shared: false,
    shareId: 's1',
    photoStore: { add: async (item) => stored.push(item) },
    photoWall: { addPhoto: (item) => added.push(item) },
    wall,
    normalizePhoto: async () => ({ dataUrl: PHOTO }),
    toast: () => {},
    refreshPhotos: () => {
      refreshed += 1;
    },
    baseUrl: dom.window.location.href,
  });

  assert.equal(await flow.offerIncoming(code), true);
  const card = document.querySelector('.greeting-incoming');
  assert.ok(card && !card.classList.contains('hidden'), '应该弹出收下卡片');
  assert.match(card.textContent, /阿明/);

  await [...card.querySelectorAll('button')].find((btn) => btn.textContent === '收下').click();
  await new Promise((resolve) => setTimeout(resolve, 40));

  assert.equal(stored.length, 1, '照片应写进照片库');
  assert.equal(added.length, 1, '照片应挂到 3D 树上');
  assert.equal(wall.count(), 1);
  assert.equal(wall.list()[0].from, '阿明');
  assert.equal(refreshed, 1);
  assert.equal(readReplyCode(dom.window.location.href), null, '收下后应把链接里的回帖清掉');
});

test('同一份回帖重复打开会被识别为已收下', { skip }, async () => {
  const dom = useDom('https://example.com/');
  const { GreetingFlow } = await import('../src/ui/GreetingFlow.js');

  const wall = new GreetingWall(dom.window.localStorage);
  const messages = [];
  const flow = new GreetingFlow({
    wall,
    photoStore: { add: async () => {} },
    photoWall: { addPhoto: () => {} },
    normalizePhoto: async () => ({ dataUrl: '' }),
    toast: (msg) => messages.push(msg),
    baseUrl: 'https://example.com/',
  });

  const { code } = await encodeReply({ name: 'a', message: '只收一次', photos: [] });
  await flow.offerIncoming(code);
  const card = document.querySelector('.greeting-incoming');
  await [...card.querySelectorAll('button')].find((btn) => btn.textContent === '收下').click();
  await new Promise((resolve) => setTimeout(resolve, 40));

  assert.equal(wall.count(), 1);
  assert.equal(await flow.offerIncoming(code), false);
  assert.match(messages.at(-1), /已经收下过/);
});
test('好友在别人的树上加装饰，生成的是包含原树的整棵树', { skip }, async () => {
  const dom = useDom('https://example.com/galaxy-christmas-tree/#tree=seed');
  const { GreetingFlow } = await import('../src/ui/GreetingFlow.js');
  const { decodeTreePackage, readTreeCode } = await import('../src/storage/GreetingPackage.js');

  const originPhoto = 'data:image/jpeg;base64,' + 'T1JJR0lO'.repeat(30);
  const flow = new GreetingFlow({
    shared: true,
    treePackage: true,
    photoStore: null,
    photoWall: null,
    wall: new GreetingWall(dom.window.localStorage),
    normalizePhoto: async () => ({ dataUrl: PHOTO }),
    toast: () => {},
    baseUrl: dom.window.location.href,
    getTree: () => ({
      greeting: '圣诞快乐',
      blessing: { to: 'TO: 老朋友', lines: ['愿你所求皆如愿'], sender: '树主', fireworkText: '' },
      themeId: 'classic',
      photos: [originPhoto],
    }),
  });

  flow.openDecorate();
  const modal = document.getElementById('greeting-contribute');
  assert.equal(modal.querySelector('#contribute-generate').textContent, '生成装饰后的树');
  assert.match(modal.querySelector("#greeting-contribute-title").textContent, /加点装饰/);

  document.getElementById('contribute-name').value = '阿明';
  document.getElementById('contribute-message').value = '我也挂一张';
  flow.draft.photos.push(PHOTO);

  await modal.querySelector('#contribute-generate').click();
  await new Promise((r) => setTimeout(r, 40));

  const link = modal.querySelector('.tree-share-link').value;
  const tree = await decodeTreePackage(readTreeCode(link));
  assert.ok(tree, '应该生成可解码的整树礼包');
  assert.equal(tree.greeting, '圣诞快乐');
  assert.equal(tree.themeId, 'classic');
  assert.equal(tree.photos.length, 2, '原有照片 + 新照片都在');
  assert.equal(tree.photos[0].url, originPhoto);
  assert.equal(tree.blessing.sender, '树主');
  assert.ok(tree.blessing.lines.some((line) => line.includes('阿明') && line.includes('我也挂一张')), '祝福里要带上这次留言');
});

test('树主收下装饰过的整棵树：照片入库、祝福接管', { skip }, async () => {
  const dom = useDom('https://example.com/galaxy-christmas-tree/#tree=abc');
  const { GreetingFlow } = await import('../src/ui/GreetingFlow.js');

  const stored = [];
  const flow = new GreetingFlow({
    treePackage: true,
    photoStore: { add: async (item) => stored.push(item) },
    photoWall: { addPhoto: () => {} },
    wall: new GreetingWall(dom.window.localStorage),
    normalizePhoto: async () => ({ dataUrl: PHOTO }),
    toast: () => {},
    baseUrl: dom.window.location.href,
  });

  await flow.offerTree({
    greeting: '一起过圣诞',
    blessing: { to: 'TO: 你', lines: ['阿明：我也挂一张'], sender: '阿明' },
    themeId: 'ice',
    photos: [{ id: 'a', url: PHOTO }, { id: 'b', url: PHOTO + 'x' }],
  });
  const card = document.querySelector('.greeting-incoming');
  assert.match(card.textContent, /2 张照片/);

  await [...card.querySelectorAll('button')].find((b) => b.textContent === '收下这棵树').click();
  await new Promise((r) => setTimeout(r, 40));

  assert.equal(stored.length, 2);
  assert.equal(dom.window.localStorage.getItem('galaxy_tree_greeting'), '一起过圣诞');
  assert.equal(dom.window.localStorage.getItem('galaxy_tree_theme'), 'ice');
  assert.match(dom.window.localStorage.getItem('galaxy_tree_blessing'), /阿明/);
  assert.equal(dom.window.location.hash, '', '收下后应清掉 hash');
});
