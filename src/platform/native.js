/**
 * 原生外壳（Capacitor）与移动浏览器之间的能力桥。
 *
 * 目标：同一份 Web 代码既能在浏览器 / PWA 里跑，也能在 Android WebView 与 iOS WKWebView 里跑。
 * 所有原生能力都做能力检测，浏览器里自动退回 Web API，绝不抛错中断场景。
 */
const Cap = globalThis.Capacitor;
const nativePlatform = Cap?.getPlatform?.() || (Cap?.isNativePlatform?.() ? 'native' : 'web');

export const isNative = Boolean(Cap?.isNativePlatform?.() || (Cap?.platform && Cap.platform !== 'web'));
export const platform = nativePlatform;

const safe = async (loader, handler, fallback) => {
  try {
    const mod = await loader();
    return await handler(mod);
  } catch {
    return typeof fallback === 'function' ? fallback() : fallback;
  }
};

/* ---------------------------------- 相机 ---------------------------------- */

export async function ensureCameraPermission() {
  const media = globalThis.navigator?.mediaDevices;
  if (media?.getUserMedia) {
    // 浏览器：直接交给 getUserMedia 触发系统授权弹窗
    if (!isNative) return true;
  }
  if (isNative && nativePlatform === 'android') {
    const state = await safe(
      () => import('@capacitor/camera'),
      async ({ Camera }) => Camera.requestPermissions({ permissions: ['camera'] }),
      null
    );
    if (state && state.camera === 'denied') return false;
  }
  return true;
}

/* ---------------------------------- 分享 ---------------------------------- */

export async function shareLink({ url, title = '星河粒子圣诞树', text = '' }) {
  if (isNative) {
    const result = await safe(
      () => import('@capacitor/share'),
      ({ Share }) => Share.share({ title, text, url, dialogTitle: '分享圣诞树' }),
      null
    );
    if (result) return true;
  }
  if (globalThis.navigator?.share) {
    try {
      await navigator.share({ title, text, url });
      return true;
    } catch (error) {
      if (error?.name === 'AbortError') return false;
    }
  }
  return false;
}

export async function shareFiles({ files, title = '分享海报', text = '', filename = 'poster.jpg' }) {
  if (isNative) {
    const ok = await safe(
      () => import('@capacitor/filesystem'),
      async ({ Filesystem, Directory }) => {
        const { Share } = await import('@capacitor/share');
        const uri = await saveBlobNative(Filesystem, Directory, files[0], filename);
        if (!uri?.uri) return false;
        await Share.share({ title, text, files: [uri.uri], dialogTitle: title });
        return true;
      },
      false
    );
    if (ok) return true;
  }
  if (globalThis.navigator?.canShare?.({ files }) && globalThis.navigator?.share) {
    try {
      await navigator.share({ files, title, text });
      return true;
    } catch (error) {
      if (error?.name !== 'AbortError') return false;
    }
  }
  return false;
}

const blobToBase64 = (blob) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(',')[1] || '');
    reader.onerror = () => reject(new Error('读取图片失败'));
    reader.readAsDataURL(blob);
  });

async function saveBlobNative(Filesystem, Directory, blob, filename) {
  const base64 = await blobToBase64(blob);
  return Filesystem.writeFile({
    path: filename,
    data: base64,
    directory: Directory.Cache,
    recursive: true,
  });
}

/** 把海报 / 截图直接写进系统相册（原生才有），返回是否成功。 */
export async function saveImageToGallery(blob, filename = `christmas-tree-${Date.now()}.jpg`) {
  if (!isNative) return false;
  return safe(
    () => import('@capacitor/filesystem'),
    async ({ Filesystem, Directory }) => {
      const base64 = await blobToBase64(blob);
      const saved = await Filesystem.writeFile({
        path: filename,
        data: base64,
        directory: Directory.Documents,
        recursive: true,
      });
      try {
        const { Share } = await import('@capacitor/share');
        await Share.share({ files: [saved.uri], dialogTitle: '保存到相册' });
      } catch {
        /* 用户取消分享面板：文件已经落在文档目录里 */
      }
      return true;
    },
    false
  );
}

/* -------------------------------- 屏幕方向 -------------------------------- */

export async function lockLandscape(lock = true) {
  if (!isNative) return false;
  return safe(
    () => import('@capacitor/screen-orientation'),
    async ({ ScreenOrientation }) => {
      if (lock) await ScreenOrientation.lock({ orientation: 'landscape' });
      else await ScreenOrientation.unlock();
      return true;
    },
    false
  );
}

/* -------------------------------- 系统外观 -------------------------------- */

export async function setDarkStatusBar() {
  if (!isNative) return;
  await safe(
    () => import('@capacitor/status-bar'),
    async ({ StatusBar, Style }) => {
      await StatusBar.setStyle?.({ style: Style.Dark });
      await StatusBar.setOverlaysWebView?.({ overlay: true });
      await StatusBar.setBackgroundColor?.({ color: '#040306' });
    }
  );
}

export async function hideSplash() {
  if (!isNative) return;
  await safe(
    () => import('@capacitor/splash-screen'),
    ({ SplashScreen }) => SplashScreen.hide({ fadeOutDuration: 320 })
  );
}

/* --------------------------------- 返回键 --------------------------------- */

const backHandlers = new Set();

export function onNativeBack(handler) {
  if (!isNative) return () => {};
  backHandlers.add(handler);
  return () => backHandlers.delete(handler);
}

async function bootBackButton() {
  if (!isNative || nativePlatform !== 'android') return;
  const { App } = await safe(() => import('@capacitor/app'), (m) => m, null);
  if (!App?.addListener) return;
  App.addListener('backButton', async () => {
    for (const handler of backHandlers) {
      if (handler() === true) return;
    }
    const closable = document.querySelector(
      '#photo-modal:not(.hidden) #btn-photo-close, #blessing-modal:not(.hidden) #btn-blessing-close, #tree-share-dialog[open] #tree-share-close, #greeting-contribute:not(.hidden) .cam-close, #greeting-wall:not(.hidden) .cam-close'
    );
    if (closable) {
      closable.click();
      return;
    }
    const restore = document.querySelector('#btn-toolbar-show:not(.hidden)');
    if (restore) {
      restore.click();
      return;
    }
    try {
      await App.minimizeApp();
    } catch {
      /* ignore */
    }
  });
}

/* -------------------------------- 深链分享 -------------------------------- */

async function bootDeepLinks() {
  if (!isNative) return;
  const { App } = await safe(() => import('@capacitor/app'), (m) => m, null);
  if (!App?.addListener) return;
  const apply = (rawUrl) => {
    if (!rawUrl) return;
    try {
      const url = new URL(rawUrl);
      const shareId = url.searchParams.get('s');
      if (!shareId) return;
      location.replace(`${location.pathname}?s=${encodeURIComponent(shareId)}`);
    } catch {
      /* 非法链接直接忽略 */
    }
  };
  App.addListener('appUrlOpen', (event) => apply(event?.url));
  const launch = await App.getLaunchUrl?.();
  apply(launch?.url);
}

/* ------------------------------- 滚动/缩放锁 ------------------------------- */

function installTouchGuards() {
  const stopGesture = (event) => {
    if (event.touches?.length > 1) event.preventDefault();
  };
  document.addEventListener('gesturestart', (event) => event.preventDefault(), { passive: false });
  document.addEventListener('gesturechange', (event) => event.preventDefault(), { passive: false });
  document.addEventListener('touchmove', stopGesture, { passive: false });

  let lastTouch = 0;
  document.addEventListener(
    'touchend',
    (event) => {
      const now = Date.now();
      if (now - lastTouch <= 300) event.preventDefault();
      lastTouch = now;
    },
    { passive: false }
  );
}

/* --------------------------------- 初始化 --------------------------------- */

export async function initPlatform() {
  document.documentElement.classList.add(isNative ? `native-${nativePlatform}` : 'is-web');
  installTouchGuards();
  setDarkStatusBar();

  if (isNative) {
    document.documentElement.style.setProperty('--safe-top-pad', '0px');
    bootBackButton();
    bootDeepLinks();
  }

  // 首次交互时隐藏启动屏，避免黑屏等待
  const once = () => {
    hideSplash();
    window.removeEventListener('pointerdown', once);
    window.removeEventListener('touchstart', once);
  };
  window.addEventListener('pointerdown', once, { passive: true });
  window.addEventListener('touchstart', once, { passive: true });
  setTimeout(hideSplash, 2600);

  // 页面进入后台（切走/锁屏）时暂停音频已由 SoundEngine 处理，这里只处理方向恢复
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) window.dispatchEvent(new Event('resize'));
  });
}