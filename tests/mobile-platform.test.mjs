import test from 'node:test';
import assert from 'node:assert/strict';

import { PUBLIC_SHARE_BASE, treeShareUrl } from '../src/storage/TreeShare.js';
import { ensureCameraPermission, isNative, lockLandscape, platform, shareLink } from '../src/platform/native.js';

test('原生壳里的地址会换成公开网页地址，二维码才发给得出去', () => {
  assert.equal(treeShareUrl(undefined, 'capacitor://localhost/'), PUBLIC_SHARE_BASE);
  assert.equal(treeShareUrl(undefined, 'capacitor://localhost/index.html?x=1#y'), PUBLIC_SHARE_BASE);
});

test('分享链接只保留 s 参数，不带上原生壳的路径与 hash', () => {
  const id = '11111111-1111-4111-8111-111111111111';
  const url = new URL(treeShareUrl(id, 'capacitor://localhost/index.html?foo=1#bar'));
  assert.equal(url.origin + url.pathname, PUBLIC_SHARE_BASE);
  assert.equal(url.searchParams.get('s'), id);
  assert.equal(url.searchParams.get('foo'), null);
  assert.equal(url.hash, '');
});

test('普通 https 环境保留自身域名', () => {
  const url = treeShareUrl('abc', 'https://example.com/tree/index.html?keep=1');
  assert.equal(url, 'https://example.com/tree/index.html?s=abc');
});

test('浏览器环境判定为非原生', () => {
  assert.equal(isNative, false);
  assert.equal(platform, 'web');
});

test('原生能力缺失时安静降级，不抛错中断场景', async () => {
  assert.equal(await shareLink({ url: 'https://example.com' }), false);
  assert.equal(await lockLandscape(true), false);
  assert.equal(await ensureCameraPermission(), true);
});