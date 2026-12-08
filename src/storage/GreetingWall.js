/**
 * 本地祝福墙：好友送来的文字与照片挂件都存在浏览器里（不上传、不联网）。
 * 和其它本地数据一样，清缓存或换设备就没了；想永久保留请截图或重新分享。
 */
const STORAGE_KEY = 'galaxy_tree_greetings';
const MAX_ENTRIES = 40;
const MAX_PHOTOS = 60;

export class GreetingWall {
  constructor(storage = globalThis.localStorage) {
    this.storage = storage;
  }

  list() {
    try {
      const raw = this.storage?.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.filter((item) => item && typeof item.id === 'string') : [];
    } catch {
      return [];
    }
  }

  count() {
    return this.list().length;
  }

  has(id) {
    return this.list().some((item) => item.id === id);
  }

  /**
   * 收下一条祝福。重复 id 直接返回 added:false，避免同一条回帖反复入库。
   */
  add(entry) {
    if (!entry?.id) throw new Error('祝福缺少标识，无法保存');
    const list = this.list();
    if (list.some((item) => item.id === entry.id)) return { added: false, list };
    list.unshift({
      id: entry.id,
      from: String(entry.from || '神秘朋友').slice(0, 16),
      message: String(entry.message || '').slice(0, 240),
      photos: Array.isArray(entry.photos) ? entry.photos.slice(0, 6) : [],
      at: Number(entry.at) || Date.now(),
    });
    const trimmed = list.slice(0, MAX_ENTRIES);
    let photos = 0;
    for (let i = trimmed.length - 1; i >= 0; i -= 1) {
      photos += trimmed[i].photos.length;
      if (photos > MAX_PHOTOS) trimmed[i].photos = [];
    }
    this._save(trimmed);
    return { added: true, list: trimmed };
  }

  remove(id) {
    const list = this.list().filter((item) => item.id !== id);
    this._save(list);
    return list;
  }

  clear() {
    this._save([]);
    return [];
  }

  _save(list) {
    try {
      this.storage?.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      throw new Error('浏览器本地存储已满，请先删掉几条旧祝福再收下');
    }
  }
}