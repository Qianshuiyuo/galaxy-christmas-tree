import test from 'node:test';
import assert from 'node:assert/strict';

import {
  MAX_REPLY_CODE,
  MAX_REPLY_PHOTOS,
  decodeReply,
  decodeTreePackage,
  encodeReply,
  encodeTreePackage,
  readReplyCode,
  readTreeCode,
  replyId,
  replyUrl,
  treePackageUrl,
} from '../src/storage/GreetingPackage.js';
import { GreetingWall } from '../src/storage/GreetingWall.js';
import { randomBytes } from 'node:crypto';

// 真实 JPEG 的字节是近乎随机的，压缩率很低；这里用随机字节模拟，避免测试被压缩比误导
const photo = (seed = 0, size = 900) => {
  const bytes = randomBytes(Math.ceil(size * 0.75));
  bytes.writeUInt32BE(seed >>> 0, 0);
  return 'data:image/jpeg;base64,' + bytes.toString('base64').slice(0, size);
};

class MemoryStorage {
  constructor() {
    this.map = new Map();
  }
  getItem(key) {
    return this.map.has(key) ? this.map.get(key) : null;
  }
  setItem(key, value) {
    this.map.set(key, String(value));
  }
  removeItem(key) {
    this.map.delete(key);
  }
}

test('纯文字祝福可以原样编码解码', async () => {
  const { code, acceptedPhotos } = await encodeReply({
    shareId: 'abc-123',
    name: '小雪',
    message: '圣诞快乐，愿你被温柔以待',
    photos: [],
  });
  assert.equal(acceptedPhotos, 0);
  const reply = await decodeReply(code);
  assert.equal(reply.shareId, 'abc-123');
  assert.equal(reply.name, '小雪');
  assert.equal(reply.message, '圣诞快乐，愿你被温柔以待');
  assert.deepEqual(reply.photos, []);
});

test('照片能一起带走并还原', async () => {
  const photos = [photo(1), photo(2, 1200)];
  const { code, acceptedPhotos } = await encodeReply({ name: '阿明', message: '挂两张照片', photos });
  assert.equal(acceptedPhotos, 2);
  const reply = await decodeReply(code);
  assert.equal(reply.photos.length, 2);
  assert.equal(reply.photos[0], photos[0]);
});

test('超出体积时丢照片而不是丢祝福', async () => {
  const photos = Array.from({ length: MAX_REPLY_PHOTOS }, (_, i) => photo(i, 40000));
  const { code, droppedPhotos, acceptedPhotos } = await encodeReply({
    name: '大图党',
    message: '照片有点多',
    photos,
  });
  assert.ok(code.length <= MAX_REPLY_CODE, '编码结果必须在上限内');
  assert.ok(droppedPhotos > 0, '应当丢弃部分照片');
  assert.equal(acceptedPhotos + droppedPhotos, photos.length);
  const reply = await decodeReply(code);
  assert.equal(reply.message, '照片有点多');
});

test('被聊天软件截断的链接解不出来也不抛错', async () => {
  const { code } = await encodeReply({ name: 'a', message: '被截断的祝福', photos: [] });
  assert.equal(await decodeReply(code.slice(0, Math.floor(code.length / 2))), null);
  assert.equal(await decodeReply('rxxxx'), null);
  assert.equal(await decodeReply(''), null);
  assert.equal(await decodeReply(undefined), null);
});

test('全是空白或空照片的载荷不算有效回帖', async () => {
  const { code } = await encodeReply({ name: '空', message: '   ', photos: [] });
  assert.equal(await decodeReply(code), null);
});

test('短回帖走查询参数（刷新不丢），长回帖退回 hash（避免 414）', () => {
  const short = replyUrl('zABC123', 'https://example.com/tree/?s=share-1#x');
  assert.equal(short, 'https://example.com/tree/?reply=zABC123');

  const long = replyUrl('z' + 'A'.repeat(4000), 'https://example.com/tree/');
  assert.match(long, /#reply=zA+$/);
  assert.ok(!long.includes('?reply='));
});

test('能从各种形态的网址里取出回帖', () => {
  assert.equal(readReplyCode('https://a.com/#reply=zXYZ'), 'zXYZ');
  assert.equal(readReplyCode('https://a.com/?s=1#reply=zXYZ'), 'zXYZ');
  assert.equal(readReplyCode('https://a.com/?reply=zXYZ'), 'zXYZ');
  assert.equal(readReplyCode('https://a.com/#zABCDEFGH123456789'), 'zABCDEFGH123456789');
  assert.equal(readReplyCode('https://a.com/?s=1'), null);
  assert.equal(readReplyCode('not a url'), null);
});

test('同一条回帖算出的 id 稳定，不同回帖不撞号', async () => {
  const a = await decodeReply((await encodeReply({ name: 'a', message: 'hi', photos: [] })).code);
  const b = await decodeReply((await encodeReply({ name: 'b', message: 'ho', photos: [] })).code);
  assert.equal(await replyId(a), await replyId(a));
  assert.notEqual(await replyId(a), await replyId(b));
});

test('祝福墙按 id 去重，重复收下不会重复入库', () => {
  const wall = new GreetingWall(new MemoryStorage());
  assert.equal(wall.count(), 0);
  const first = wall.add({ id: 'x1', from: '小雪', message: '圣诞快乐', photos: [photo(3)] });
  assert.equal(first.added, true);
  const second = wall.add({ id: 'x1', from: '小雪', message: '圣诞快乐', photos: [photo(3)] });
  assert.equal(second.added, false);
  assert.equal(wall.count(), 1);
});

test('祝福墙按时间倒序，最新的在最前面', () => {
  const wall = new GreetingWall(new MemoryStorage());
  wall.add({ id: 'old', from: 'a', message: '早', at: 1 });
  wall.add({ id: 'new', from: 'b', message: '晚', at: 2 });
  assert.deepEqual(wall.list().map((item) => item.id), ['new', 'old']);
  wall.remove('new');
  assert.deepEqual(wall.list().map((item) => item.id), ['old']);
});

test('祝福墙写满后给出可读的错误，而不是静默丢数据', () => {
  const storage = new MemoryStorage();
  storage.setItem = () => {
    throw new Error('QuotaExceededError');
  };
  const wall = new GreetingWall(storage);
  assert.throws(() => wall.add({ id: 'x', from: 'a', message: 'b' }), /本地存储已满/);
});
test('整棵树可以打包成不依赖服务器的链接并还原', async () => {
  const { code, acceptedPhotos } = await encodeTreePackage({
    greeting: '圣诞快乐',
    blessing: { to: 'TO: 老朋友', lines: ['愿你今年顺顺利利', '新年见'], sender: '小雪', fireworkText: 'HOHO' },
    themeId: 'classic',
    photos: [photo(7), photo(8)],
  });
  assert.equal(acceptedPhotos, 2);
  const tree = await decodeTreePackage(code);
  assert.equal(tree.greeting, '圣诞快乐');
  assert.equal(tree.themeId, 'classic');
  assert.equal(tree.blessing.sender, '小雪');
  assert.equal(tree.blessing.lines.length, 2);
  assert.equal(tree.photos.length, 2);
  assert.ok(tree.photos[0].url.startsWith('data:image/jpeg;base64,'));
});

test('整树礼包：短码走查询参数、长码走 hash，都能解析回来', async () => {
  const { code } = await encodeTreePackage({ greeting: 'hi', themeId: 'ice', photos: [] });
  const short = treePackageUrl(code, 'https://example.com/tree/?s=old#junk');
  assert.match(short, /^https:\/\/example\.com\/tree\/\?tree=/, '短码应放查询参数');
  assert.equal(readTreeCode(short), code);

  const long = treePackageUrl('z' + 'B'.repeat(4000), 'https://example.com/tree/');
  assert.match(long, /#tree=zB+$/);
  assert.equal(readTreeCode(long), 'z' + 'B'.repeat(4000));

  assert.equal(readTreeCode('https://example.com/tree/'), null);
});

test('坏掉的整树礼包不会让页面崩溃', async () => {
  assert.equal(await decodeTreePackage('zZZZ'), null);
  assert.equal(await decodeTreePackage('nope'), null);
  const { code } = await encodeTreePackage({ greeting: 'x', photos: [photo(9)] });
  assert.equal(await decodeTreePackage(code.slice(0, code.length - 40)), null);
});

test('整树礼包超限时丢最早的照片，保留最新装饰', async () => {
  const photos = Array.from({ length: 6 }, (_, i) => photo(100 + i, 42000));
  const { code, droppedPhotos } = await encodeTreePackage({ greeting: 'g', themeId: 't', photos });
  assert.ok(droppedPhotos > 0);
  const tree = await decodeTreePackage(code);
  const kept = tree.photos.map((p) => p.url);
  assert.equal(kept.length, 6 - droppedPhotos);
  // 最后一张（最新装饰）必须还在
  assert.equal(kept.at(-1), photos.at(-1));
});
