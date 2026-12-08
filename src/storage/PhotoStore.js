const DB_NAME = 'GalaxyTreePhotosDB';
const STORE_NAME = 'photos';
const DB_VERSION = 1;

/**
 * 将用户上传的任意图片文件统一规范化为 sRGB 像素的 JPEG DataURL，
 * 最长边限制在 1024px，防止大图占满显存及广色域偏色。
 */
export function normalizeImageFile(file, { maxSide = 1024, quality = 0.88, maxBytes = Infinity } = {}) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('读取图片文件失败'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('图片解码失败'));
      img.onload = () => {
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height, 1));
        let w = Math.max(1, Math.round(img.width * scale));
        let h = Math.max(1, Math.round(img.height * scale));

        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d', { colorSpace: 'srgb' }) || canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('无法创建图片画布'));
          return;
        }
        while (true) {
          canvas.width = w;
          canvas.height = h;
          ctx.fillStyle = '#09070c';
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          const dataUrl = canvas.toDataURL('image/jpeg', quality);
          const padding = dataUrl.endsWith('==') ? 2 : dataUrl.endsWith('=') ? 1 : 0;
          const bytes = (dataUrl.length - 23) * 3 / 4 - padding;
          if (dataUrl.startsWith('data:image/jpeg;base64,') && bytes <= maxBytes) {
            resolve({ dataUrl, width: w, height: h });
            return;
          }
          if (Math.max(w, h) <= 64) {
            reject(new Error('无法将照片压缩到分享大小'));
            return;
          }
          w = Math.max(1, Math.floor(w * 0.8));
          h = Math.max(1, Math.floor(h * 0.8));
        }
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

const FALLBACK_KEY = 'galaxy_tree_photos_fallback';
const FALLBACK_MAX_BYTES = 3.5 * 1024 * 1024;

export class PhotoStore {
  constructor(storage = globalThis.localStorage) {
    this.storage = storage;
    this.db = null;
    this.memory = [];
    this.persistent = null; // null=未检测 true=IndexedDB false=降级/不可用
    this.lastError = '';
  }

  async init() {
    if (!('indexedDB' in window)) {
      this.persistent = false;
      this.lastError = '浏览器不支持 IndexedDB';
      return;
    }
    try {
      this.db = await new Promise((resolve, reject) => {
        const req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME, { keyPath: 'id' });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    } catch (err) {
      console.warn('IndexedDB unavailable, using in-memory store:', err);
      this.db = null;
    }
  }

  /** IndexedDB 不可用时的兜底：压缩后的小图放进 localStorage。 */
  _readFallback() {
    try {
      const raw = JSON.parse(this.storage?.getItem?.(FALLBACK_KEY) || 'null');
      return Array.isArray(raw) ? raw : [];
    } catch {
      return [];
    }
  }

  _writeFallback(list) {
    try {
      this.storage.setItem(FALLBACK_KEY, JSON.stringify(list));
      return true;
    } catch {
      return false;
    }
  }

  async getAll() {
    if (!this.db) {
      const fallback = this._readFallback();
      return fallback.length ? fallback : [...this.memory];
    }
    return new Promise((resolve) => {
      try {
        const tx = this.db.transaction(STORE_NAME, 'readonly');
        const req = tx.objectStore(STORE_NAME).getAll();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => resolve([...this.memory]);
      } catch {
        resolve([...this.memory]);
      }
    });
  }

  /**
   * 写入一张照片，返回是否真的落盘。
   * 落盘失败时不再静默成功，调用方必须提示用户。
   */
  async add(item) {
    this.memory.push(item);
    if (!this.db) {
      const list = this._readFallback().filter((p) => p.id !== item.id);
      list.push(item);
      const bytes = JSON.stringify(list).length;
      if (bytes > FALLBACK_MAX_BYTES) {
        this.lastError = '本地存储空间不足';
        return false;
      }
      const ok = this._writeFallback(list);
      if (!ok) this.lastError = '本地存储写入被拒绝';
      this.persistent = ok ? 'fallback' : false;
      return ok;
    }
    return new Promise((resolve) => {
      let settled = false;
      const done = (ok, message = '') => {
        if (settled) return;
        settled = true;
        if (!ok) {
          this.persistent = false;
          this.lastError = message || '数据库写入失败';
        }
        resolve(ok);
      };
      try {
        const tx = this.db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).put(item);
        tx.oncomplete = () => done(true);
        tx.onerror = () => done(false, tx.error?.message);
        tx.onabort = () => done(false, '写入被中断');
      } catch (err) {
        done(false, err?.message);
      }
    });
  }

  /** 回读校验：确认这条记录真的在库里。 */
  async has(id) {
    if (!this.db) return this._readFallback().some((p) => p.id === id);
    return new Promise((resolve) => {
      try {
        const tx = this.db.transaction(STORE_NAME, 'readonly');
        const req = tx.objectStore(STORE_NAME).get(id);
        req.onsuccess = () => resolve(Boolean(req.result));
        req.onerror = () => resolve(false);
      } catch {
        resolve(false);
      }
    });
  }

  async remove(id) {
    this.memory = this.memory.filter((p) => p.id !== id);
    if (!this.db) {
      this._writeFallback(this._readFallback().filter((p) => p.id !== id));
      return;
    }
    return new Promise((resolve) => {
      try {
        const tx = this.db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).delete(id);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
  }

  async clear() {
    this.memory = [];
    if (!this.db) {
      this._writeFallback([]);
      return;
    }
    return new Promise((resolve) => {
      try {
        const tx = this.db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).clear();
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
  }
}
