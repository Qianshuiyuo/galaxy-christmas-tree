import { isNative } from '../platform/native.js';

/**
 * 只在安全上下文（https / localhost）且非原生外壳时注册 Service Worker。
 * 原生 WebView 里资源已经打包在本地，无需再套一层缓存。
 */
export function registerServiceWorker() {
  if (isNative) return;
  if (!('serviceWorker' in navigator)) return;
  if (!/^https?:$/.test(location.protocol)) return;
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register(new URL('sw.js', document.baseURI).href, { scope: './' })
      .catch(() => {
        /* 离线能力不可用不影响在线运行 */
      });
  });
}