/**
 * 祝福回帖包（Greeting Reply Package）
 *
 * 不需要任何后端：好友在分享页贴的照片、写的祝福被压成一段字符串，
 * 放进网址的 hash 里（hash 不会发给服务器，GitHub Pages 也不会 414）。
 * 树主打开这条链接，就能把内容收下并合并到自己的树里。
 *
 * 载荷格式：<flag><base64url>
 *   flag = 'z' 表示 deflate-raw 压缩，'r' 表示未压缩
 * 压缩前的 JSON 是一个短键数组，尽量省字节：
 *   [版本, shareId, 署名, 祝福, [照片 dataUrl…], 时间戳]
 */
export const REPLY_VERSION = 1;
export const MAX_REPLY_PHOTOS = 6;
export const MAX_REPLY_NAME = 16;
export const MAX_REPLY_MESSAGE = 240;
export const MAX_REPLY_CODE = 120 * 1024;
export const QR_MAX_CODE = 1800;

const PHOTO_PREFIX = 'data:image/jpeg;base64,';
const encoder = new TextEncoder();
const decoder = new TextDecoder();

function bytesToBase64Url(bytes) {
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToBytes(text) {
  const normalized = String(text).replace(/-/g, '+').replace(/_/g, '/');
  const padded = normalized + '='.repeat((4 - (normalized.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

async function deflate(bytes) {
  if (typeof CompressionStream !== 'function') return null;
  try {
    const stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream('deflate-raw'));
    return new Uint8Array(await new Response(stream).arrayBuffer());
  } catch {
    return null;
  }
}

async function inflate(bytes) {
  if (typeof DecompressionStream !== 'function') return null;
  try {
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
    return new Uint8Array(await new Response(stream).arrayBuffer());
  } catch {
    return null;
  }
}

const cleanText = (value, limit) =>
  String(value ?? '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, limit);

export function isReplyPhoto(value) {
  return typeof value === 'string' && value.startsWith(PHOTO_PREFIX) && value.length < 120 * 1024;
}

/**
 * 把好友填写的内容编码成可以塞进网址的字符串。
 * 超长时从最后一张照片开始丢，直到塞得下；文字始终保留。
 */
export async function encodeReply({ shareId = '', name = '', message = '', photos = [] }) {
  const cleanPhotos = (Array.isArray(photos) ? photos : []).filter(isReplyPhoto).slice(0, MAX_REPLY_PHOTOS);
  const trimmed = cleanPhotos.slice();
  const payload = (list) => JSON.stringify([
    REPLY_VERSION,
    String(shareId || '').slice(0, 64),
    cleanText(name, MAX_REPLY_NAME),
    cleanText(message, MAX_REPLY_MESSAGE),
    list,
    Date.now(),
  ]);

  let code = null;
  let kept = trimmed.length;
  for (let attempt = 0; attempt <= cleanPhotos.length; attempt += 1) {
    const json = payload(trimmed);
    const raw = encoder.encode(json);
    const packed = await deflate(raw);
    code = packed ? `z${bytesToBase64Url(packed)}` : `r${bytesToBase64Url(raw)}`;
    if (code.length <= MAX_REPLY_CODE) break;
    if (!trimmed.length) break;
    trimmed.pop();
    kept = trimmed.length;
  }

  return {
    code,
    acceptedPhotos: kept,
    droppedPhotos: cleanPhotos.length - kept,
    tooLong: code.length > MAX_REPLY_CODE,
    qrFriendly: code.length <= QR_MAX_CODE,
  };
}

/** 解码回帖包。格式不对、被截断、被篡改都返回 null，绝不抛错打断场景。 */
export async function decodeReply(code) {
  if (typeof code !== 'string' || code.length < 8) return null;
  const flag = code[0];
  if (flag !== 'z' && flag !== 'r') return null;
  try {
    const bytes = base64UrlToBytes(code.slice(1));
    const raw = flag === 'z' ? await inflate(bytes) : bytes;
    if (!raw) return null;
    const data = JSON.parse(decoder.decode(raw));
    if (!Array.isArray(data) || data[0] !== REPLY_VERSION) return null;
    const [, shareId, name, message, photos, createdAt] = data;
    const validPhotos = Array.isArray(photos) ? photos.filter(isReplyPhoto).slice(0, MAX_REPLY_PHOTOS) : [];
    if (!message && !validPhotos.length) return null;
    return {
      version: REPLY_VERSION,
      shareId: typeof shareId === 'string' ? shareId : '',
      name: cleanText(name, MAX_REPLY_NAME),
      message: cleanText(message, MAX_REPLY_MESSAGE),
      photos: validPhotos,
      createdAt: Number(createdAt) || Date.now(),
      code,
    };
  } catch {
    return null;
  }
}

/** 从当前网址（hash 或 query）里取出回帖包，没有就返回 null。 */
export function readReplyCode(href) {
  try {
    const url = new URL(href);
    // 优先看查询参数：短内容包括在 ?reply= 里，刷新/转发都不会丢
    for (const key of ['reply', 'c']) {
      const value = url.searchParams.get(key);
      if (value) return value;
    }
    const hash = url.hash.replace(/^#/, '');
    if (hash) {
      const params = new URLSearchParams(hash);
      for (const key of ['reply', 'c', 'gift']) {
        const value = params.get(key);
        if (value) return value;
      }
      if (/^[zr][A-Za-z0-9_-]{16,}$/.test(hash)) return hash;
    }
  } catch {
    /* 非法网址忽略 */
  }
  return null;
}

/** 短链接放查询参数（可被服务端接受、刷新不丢），长链接放 hash（不会 414）。 */
export const QUERY_MAX_CODE = 1800;

export function replyUrl(code, base = globalThis.location?.href || '') {
  try {
    const url = new URL(base);
    url.search = '';
    url.hash = '';
    if (code.length <= QUERY_MAX_CODE) url.searchParams.set('reply', code);
    else url.hash = `reply=${code}`;
    return url.href;
  } catch {
    return `${base}${code.length <= QUERY_MAX_CODE ? `?reply=${code}` : `#reply=${code}`}`;
  }
}

/** 给回帖算一个稳定 id，重复打开同一条链接不会重复入库。 */
export async function replyId(reply) {
  const seed = `${reply.createdAt}|${reply.name}|${reply.message}|${reply.photos.length}|${(reply.photos[0] || '').slice(-32)}`;
  if (globalThis.crypto?.subtle) {
    const digest = await crypto.subtle.digest('SHA-256', encoder.encode(seed));
    return Array.from(new Uint8Array(digest).slice(0, 8), (b) => b.toString(16).padStart(2, '0')).join('');
  }
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) hash = (hash * 31 + seed.charCodeAt(i)) | 0;
  return Math.abs(hash).toString(16);
}
/* ------------------------------------------------------------------------ *
 * 整棵树分享包：云端分享服务不可用时的兜底
 * 载荷：[2, greeting, blessing, themeId, [照片 dataUrl…], 时间戳]
 * ------------------------------------------------------------------------ */
export const TREE_VERSION = 2;
export const MAX_TREE_PHOTOS = 6;
export const MAX_TREE_CODE = 160 * 1024;

export async function encodeTreePackage({ greeting = '', blessing = null, themeId = '', photos = [] }) {
  const cleanPhotos = (Array.isArray(photos) ? photos : []).filter(isReplyPhoto).slice(0, MAX_TREE_PHOTOS);
  const list = cleanPhotos.slice();
  const build = () => JSON.stringify([
    TREE_VERSION,
    cleanText(greeting, 40),
    blessing && typeof blessing === 'object'
      ? {
        to: cleanText(blessing.to, 40),
        lines: (Array.isArray(blessing.lines) ? blessing.lines : []).map((line) => cleanText(line, 60)).filter(Boolean).slice(0, 8),
        sender: cleanText(blessing.sender, 16),
        fireworkText: cleanText(blessing.fireworkText, 24),
      }
      : null,
    String(themeId || '').slice(0, 24),
    list,
    Date.now(),
  ]);

  let code = null;
  while (true) {
    const raw = encoder.encode(build());
    const packed = await deflate(raw);
    code = packed ? `z${bytesToBase64Url(packed)}` : `r${bytesToBase64Url(raw)}`;
    if (code.length <= MAX_TREE_CODE || !list.length) break;
    // 装饰链上越晚加的照片越重要，先丢最早的
    list.shift();
  }

  return {
    code,
    acceptedPhotos: list.length,
    droppedPhotos: cleanPhotos.length - list.length,
    qrFriendly: code.length <= QR_MAX_CODE,
  };
}

export async function decodeTreePackage(code) {
  if (typeof code !== 'string' || code.length < 8) return null;
  const flag = code[0];
  if (flag !== 'z' && flag !== 'r') return null;
  try {
    const bytes = base64UrlToBytes(code.slice(1));
    const raw = flag === 'z' ? await inflate(bytes) : bytes;
    if (!raw) return null;
    const data = JSON.parse(decoder.decode(raw));
    if (!Array.isArray(data) || data[0] !== TREE_VERSION) return null;
    const [, greeting, blessing, themeId, photos] = data;
    const list = Array.isArray(photos) ? photos.filter(isReplyPhoto).slice(0, MAX_TREE_PHOTOS) : [];
    return {
      greeting: cleanText(greeting, 40) || 'Merry Christmas',
      blessing: blessing && typeof blessing === 'object'
        ? {
          to: cleanText(blessing.to, 40),
          lines: (Array.isArray(blessing.lines) ? blessing.lines : []).map((line) => cleanText(line, 60)).filter(Boolean).slice(0, 8),
          sender: cleanText(blessing.sender, 16),
          fireworkText: cleanText(blessing.fireworkText, 24),
        }
        : null,
      themeId: String(themeId || ''),
      photos: list.map((dataUrl, index) => ({ id: `local-${index}`, url: dataUrl })),
    };
  } catch {
    return null;
  }
}

export function readTreeCode(href) {
  try {
    const url = new URL(href);
    const fromQuery = url.searchParams.get('tree');
    if (fromQuery) return fromQuery;
    const hash = url.hash.replace(/^#/, '');
    if (!hash) return null;
    const params = new URLSearchParams(hash);
    return params.get('tree') || null;
  } catch {
    return null;
  }
}

export function treePackageUrl(code, base = globalThis.location?.href || '') {
  try {
    const url = new URL(base);
    url.search = '';
    url.hash = '';
    if (code.length <= QUERY_MAX_CODE) url.searchParams.set('tree', code);
    else url.hash = `tree=${code}`;
    return url.href;
  } catch {
    return `${base}${code.length <= QUERY_MAX_CODE ? `?tree=${code}` : `#tree=${code}`}`;
  }
}
