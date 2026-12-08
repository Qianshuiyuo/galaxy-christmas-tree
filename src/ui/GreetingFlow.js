import QRCode from 'qrcode';
import {
  MAX_REPLY_MESSAGE,
  MAX_REPLY_NAME,
  MAX_REPLY_PHOTOS,
  QR_MAX_CODE,
  decodeReply,
  encodeReply,
  encodeTreePackage,
  readReplyCode,
  replyId,
  replyUrl,
  treePackageUrl,
} from '../storage/GreetingPackage.js';
import { shareLink } from '../platform/native.js';

const CONTRIBUTE_DRAFT_KEY = 'galaxy_tree_contribute_draft';

const el = (tag, text, className) => {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
};

const button = (label, onClick, className = 'tool-btn') => {
  const node = el('button', label, className);
  node.type = 'button';
  node.addEventListener('click', onClick);
  return node;
};

const formatTime = (ts) => {
  try {
    return new Date(ts).toLocaleString('zh-CN', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  } catch {
    return '';
  }
};

/**
 * 圣诞祝福流：好友在分享页贴照片写祝福 → 生成回帖链接 → 树主打开收下。
 * 全流程不依赖后端，链接本身就是载体。
 */
export class GreetingFlow {
  constructor({
    shared = false,
    shareId = null,
    photoStore = null,
    photoWall = null,
    wall,
    normalizePhoto,
    toast = () => {},
    refreshPhotos = () => {},
    baseUrl = globalThis.location?.href || '',
    treePackage = false,
    getTree = null,
  } = {}) {
    this.shared = shared;
    this.shareId = shareId;
    this.photoStore = photoStore;
    this.photoWall = photoWall;
    this.wall = wall;
    this.normalizePhoto = normalizePhoto;
    this.toast = toast;
    this.refreshPhotos = refreshPhotos;
    this.baseUrl = baseUrl;
    this.treePackage = treePackage;
    this.getTree = getTree;
    this.mode = 'reply';

    this.draft = { name: '', message: '', photos: [] };
    this.contributeModal = null;
    this.wallModal = null;
    this.incomingCard = null;
    this.pendingCode = readReplyCode(baseUrl);
  }

  /* ------------------------------- 访客编辑 ------------------------------- */

  openContribute(mode = 'reply') {
    this.mode = mode === 'decorate' && this.treePackage ? 'decorate' : 'reply';
    const modal = this._ensureContribute();
    this._syncMode();
    modal.classList.remove('hidden');
    modal.querySelector('#contribute-name')?.focus();
  }

  /** 在别人的整树礼包上继续加装饰。 */
  openDecorate() {
    this.openContribute('decorate');
  }

  closeContribute() {
    this.contributeModal?.classList.add('hidden');
  }

  _syncMode() {
    if (!this.contributeModal) return;
    const title = this.contributeModal.querySelector('#greeting-contribute-title');
    const note = this.contributeModal.querySelector('#contribute-note');
    const generate = this.contributeModal.querySelector('#contribute-generate');
    const decorate = this.mode === 'decorate';
    if (title) title.textContent = decorate ? '再给这棵树加点装饰' : '给这棵树贴张照片、写句话';
    if (note) {
      note.textContent = decorate
        ? '这些照片只打包进链接发给 TA，不会存进你本机的相册；想留在自己树上，请用「照片 → 上传照片」。'
        : '照片和文字会打包进一条链接（或二维码），你发给 TA，TA 打开就能收下。全程不上传到任何服务器。';
    }
    if (generate) generate.textContent = decorate ? '生成装饰后的树' : '生成回帖';
  }

  _loadDraft() {
    try {
      const raw = JSON.parse(localStorage.getItem(CONTRIBUTE_DRAFT_KEY) || 'null');
      if (raw && typeof raw === 'object') {
        this.draft = {
          name: String(raw.name || '').slice(0, MAX_REPLY_NAME),
          message: String(raw.message || '').slice(0, MAX_REPLY_MESSAGE),
          photos: Array.isArray(raw.photos) ? raw.photos.slice(0, MAX_REPLY_PHOTOS) : [],
        };
      }
    } catch {
      /* 忽略损坏草稿 */
    }
    return this.draft;
  }

  _saveDraft() {
    try {
      localStorage.setItem(CONTRIBUTE_DRAFT_KEY, JSON.stringify(this.draft));
    } catch {
      /* 草稿存不下不影响生成 */
    }
  }

  _ensureContribute() {
    if (this.contributeModal) return this.contributeModal;

    const modal = el('div', '', 'photo-modal greeting-modal hidden');
    modal.id = 'greeting-contribute';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');

    const card = el('div', '', 'photo-modal-card');
    const header = el('div', '', 'photo-modal-header');
    const title = el('strong', '给这棵树贴张照片、写句话');
    title.id = 'greeting-contribute-title';
    const close = el('button', '×', 'cam-close');
    close.type = 'button';
    close.setAttribute('aria-label', '关闭');
    close.addEventListener('click', () => this.closeContribute());
    header.append(title, close);

    const note = el('p', '照片和文字会打包进一条链接（或二维码），你发给 TA，TA 打开就能收下。全程不上传到任何服务器。', 'photo-modal-tip');
    note.id = 'contribute-note';

    const nameField = el('label', '', 'blessing-field');
    nameField.append(el('span', '你的署名'));
    const nameInput = el('input', '', 'blessing-input');
    nameInput.id = 'contribute-name';
    nameInput.type = 'text';
    nameInput.maxLength = MAX_REPLY_NAME;
    nameInput.placeholder = '例如：小雪';
    nameField.append(nameInput);

    const msgField = el('label', '', 'blessing-field');
    msgField.append(el('span', `写一句祝福（最多 ${MAX_REPLY_MESSAGE} 字）`));
    const msgInput = el('textarea', '', 'blessing-textarea');
    msgInput.id = 'contribute-message';
    msgInput.rows = 3;
    msgInput.maxLength = MAX_REPLY_MESSAGE;
    msgInput.placeholder = 'Merry Christmas！愿你今年的每个愿望都被接住。';
    msgField.append(msgInput);

    const photoBar = el('div', '', 'photo-modal-actions');
    const pick = button(`选择照片（最多 ${MAX_REPLY_PHOTOS} 张）`, () => fileInput.click(), 'tool-btn active');
    const clear = button('清空照片', () => {
      this.draft.photos = [];
      this._saveDraft();
      renderPhotos();
    });
    const fileInput = el('input');
    fileInput.type = 'file';
    fileInput.accept = 'image/*';
    fileInput.multiple = true;
    fileInput.className = 'hidden';
    fileInput.addEventListener('change', async () => {
      const files = Array.from(fileInput.files || []);
      fileInput.value = '';
      for (const file of files) {
        if (this.draft.photos.length >= MAX_REPLY_PHOTOS) break;
        try {
          const { dataUrl } = await this.normalizePhoto(file, { maxSide: 200, quality: 0.55, maxBytes: 12 * 1024 });
          this.draft.photos.push(dataUrl);
        } catch {
          /* 单张失败跳过 */
        }
      }
      this._saveDraft();
      renderPhotos();
    });
    photoBar.append(pick, clear, fileInput);

    const grid = el('div', '', 'photo-grid greeting-photo-grid');
    const status = el('p', '', 'photo-modal-tip hidden');
    status.id = 'contribute-status';
    status.setAttribute('role', 'status');

    const result = el('div', '', 'greeting-result hidden');
    const resultNote = el('p', '把这条链接发给 TA，TA 打开就能收下你的照片和祝福：', 'photo-modal-tip greeting-result-note');
    const linkField = el('input', '', 'blessing-input tree-share-link');
    linkField.readOnly = true;
    linkField.setAttribute('aria-label', '回帖链接');
    linkField.addEventListener('focus', () => linkField.select());
    const actions = el('div', '', 'photo-modal-actions');
    const copyBtn = button('复制链接', async () => {
      try {
        await navigator.clipboard.writeText(linkField.value);
        status.textContent = '链接已复制，去发给 TA 吧';
        status.classList.remove('hidden');
      } catch {
        linkField.focus();
        linkField.select();
        status.textContent = '请长按选中链接后复制';
        status.classList.remove('hidden');
      }
    }, 'tool-btn active');
    const sendBtn = button('直接分享', async () => {
      const ok = await shareLink({
        url: linkField.value,
        title: '给你的圣诞树留了句话',
        text: '打开这条链接，收下我贴的照片和祝福',
      });
      if (!ok) {
        linkField.focus();
        linkField.select();
        status.textContent = '当前环境不支持直接分享，请复制上面的链接';
        status.classList.remove('hidden');
      }
    });
    const qrWrap = el('div', '', 'greeting-qr hidden');
    const qrCanvas = el('canvas');
    qrCanvas.width = 220;
    qrCanvas.height = 220;
    const qrTip = el('p', '让 TA 扫这个码', 'photo-modal-tip');
    qrWrap.append(qrCanvas, qrTip);
    actions.append(copyBtn, sendBtn);
    result.append(resultNote, linkField, actions, qrWrap);

    const footer = el('div', '', 'photo-modal-actions');
    const generate = button('生成回帖', async () => {
      generate.disabled = true;
      generate.textContent = '正在打包…';
      try {
        await this._generate(status, result, linkField, qrWrap, qrCanvas, qrTip);
      } finally {
        generate.disabled = false;
        generate.textContent = '重新生成';
      }
    }, 'tool-btn active');
    generate.id = 'contribute-generate';
    footer.append(generate);

    card.append(header, note, nameField, msgField, photoBar, grid, status, footer, result);
    modal.append(card);
    document.body.append(modal);

    nameInput.addEventListener('input', () => {
      this.draft.name = nameInput.value.slice(0, MAX_REPLY_NAME);
      this._saveDraft();
    });
    msgInput.addEventListener('input', () => {
      this.draft.message = msgInput.value.slice(0, MAX_REPLY_MESSAGE);
      this._saveDraft();
    });

    const renderPhotos = () => {
      grid.innerHTML = '';
      if (!this.draft.photos.length) {
        grid.append(el('div', '还没有照片，点「选择照片」加几张吧', 'photo-empty'));
        return;
      }
      this.draft.photos.forEach((dataUrl, index) => {
        const tile = el('div', '', 'photo-thumb-card');
        const img = el('img');
        img.src = dataUrl;
        img.alt = '要送给 TA 的照片';
        const del = el('button', '×', 'photo-thumb-del');
        del.type = 'button';
        del.title = '移除这张';
        del.addEventListener('click', (event) => {
          event.stopPropagation();
          this.draft.photos.splice(index, 1);
          this._saveDraft();
          renderPhotos();
        });
        tile.append(img, del);
        grid.append(tile);
      });
    };

    this._loadDraft();
    nameInput.value = this.draft.name;
    msgInput.value = this.draft.message;
    renderPhotos();

    this.contributeModal = modal;
    this.contributeRender = renderPhotos;
    return modal;
  }

  async _generate(status, result, linkField, qrWrap, qrCanvas, qrTip) {
    const name = this.contributeModal.querySelector('#contribute-name')?.value || '';
    const message = this.contributeModal.querySelector('#contribute-message')?.value || '';
    this.draft.name = name.slice(0, MAX_REPLY_NAME);
    this.draft.message = message.slice(0, MAX_REPLY_MESSAGE);
    this._saveDraft();

    if (!this.draft.message.trim() && !this.draft.photos.length) {
      status.textContent = '写一句话，或者贴一张照片，TA 才知道你来了';
      status.classList.remove('hidden');
      return;
    }

    const decorate = this.mode === 'decorate';
    let code;
    let droppedPhotos = 0;
    let qrFriendly = false;
    let photoCount = this.draft.photos.length;

    if (decorate) {
      // 把这棵树原有的内容 + 这次新加的照片与祝福，合成一棵新的树
      const base = this.getTree?.() || { greeting: '', blessing: null, themeId: '', photos: [] };
      const mergedPhotos = [...(base.photos || []), ...this.draft.photos];
      const blessing = base.blessing
        ? { ...base.blessing, lines: [...(base.blessing.lines || [])] }
        : { to: '', lines: [], sender: '', fireworkText: '' };
      if (this.draft.message) {
        const line = this.draft.name ? `${this.draft.name}：${this.draft.message}` : this.draft.message;
        blessing.lines = [...blessing.lines, line].slice(-8);
        if (!blessing.sender && this.draft.name) blessing.sender = this.draft.name;
      }
      const packed = await encodeTreePackage({
        greeting: base.greeting,
        blessing,
        themeId: base.themeId,
        photos: mergedPhotos,
      });
      code = packed.code;
      droppedPhotos = packed.droppedPhotos;
      qrFriendly = packed.qrFriendly;
      photoCount = mergedPhotos.length - droppedPhotos;
    } else {
      const packed = await encodeReply({
        shareId: this.shareId || '',
        name: this.draft.name,
        message: this.draft.message,
        photos: this.draft.photos,
      });
      code = packed.code;
      droppedPhotos = packed.droppedPhotos;
      qrFriendly = packed.qrFriendly;
      photoCount = this.draft.photos.length - droppedPhotos;
    }

    const url = decorate ? treePackageUrl(code, this.baseUrl) : replyUrl(code, this.baseUrl);
    linkField.value = url;
    result.classList.remove('hidden');
    status.classList.remove('hidden');
    const resultNote = result.querySelector('.greeting-result-note');
    if (resultNote) {
      resultNote.textContent = decorate
        ? '把这棵装饰好的树发给 TA，TA 打开就能看到你们一起挂上去的照片：'
        : '把这条链接发给 TA，TA 打开就能收下你的照片和祝福：';
    }
    if (droppedPhotos > 0) {
      status.textContent = `照片有 ${droppedPhotos} 张放不下，已保留 ${photoCount} 张（越新的越优先）`;
    } else {
      status.textContent = decorate ? '已生成装饰后的整棵树' : '回帖已生成';
    }

    // 自己的照片也挂到当前树上，所见即所送（只影响本机画面）
    if (this.photoWall && this.draft.photos.length) {
      this.draft.photos.forEach((dataUrl, index) => {
        try {
          this.photoWall.addPhoto({ id: `draft-${index}-${dataUrl.length}`, dataUrl });
        } catch {
          /* 挂件失败不影响生成 */
        }
      });
      this.refreshPhotos?.();
    }

    if (qrFriendly) {
      qrWrap.classList.remove('hidden');
      try {
        await QRCode.toCanvas(qrCanvas, url, {
          width: 220,
          margin: 1,
          color: { dark: '#f8d47b', light: '#0b0712' },
        });
        qrTip.textContent = decorate ? '让 TA 扫这个码看装饰后的树' : '让 TA 扫这个码';
      } catch {
        qrWrap.classList.add('hidden');
      }
    } else {
      qrWrap.classList.add('hidden');
      qrTip.textContent = '';
    }
    result.scrollIntoView?.({ behavior: 'smooth', block: 'nearest' });
  }

  /* ------------------------------ 树主收下 ------------------------------ */

  _ensureIncomingCard() {
    if (this.incomingCard) return this.incomingCard;
    const card = el('div', '', 'greeting-incoming hidden');
    card.setAttribute('role', 'status');
    this.incomingCard = card;
    document.body.append(card);
    return card;
  }

  /** 打开分享链接里带的回帖，先给作者一个「收下 / 先不要」的选择。 */
  async offerIncoming(code = this.pendingCode) {
    if (!code) return false;
    const reply = await decodeReply(code);
    if (!reply) {
      this.toast('这条祝福链接不完整，可能被聊天软件截断了');
      return false;
    }
    const id = await replyId(reply);
    if (this.wall?.has(id)) {
      this.toast('这条祝福已经收下过了');
      return false;
    }

    const card = this._ensureIncomingCard();
    card.innerHTML = '';
    const title = el('strong', `${reply.name || '神秘朋友'} 送来了${reply.photos.length ? ` ${reply.photos.length} 张照片` : ''}${reply.photos.length && reply.message ? '和' : ''}${reply.message ? '一段祝福' : ''}`);
    card.append(title);

    if (reply.message) card.append(el('p', `「${reply.message}」`, 'greeting-incoming-text'));

    if (reply.photos.length) {
      const strip = el('div', '', 'greeting-incoming-photos');
      for (const dataUrl of reply.photos) {
        const img = el('img');
        img.src = dataUrl;
        img.alt = '送来的照片';
        strip.append(img);
      }
      card.append(strip);
    }

    const actions = el('div', '', 'greeting-incoming-actions');
    actions.append(button('收下', async () => {
      await this.accept(reply, id);
      card.classList.add('hidden');
    }, 'tool-btn active'));
    actions.append(button('先不要', () => card.classList.add('hidden')));
    card.append(actions);

    card.classList.remove('hidden');
    return true;
  }

  /** 打开好友送来的整棵树时，给树主一个「收下」的入口。 */
  async offerTree(tree, { onAccepted = null } = {}) {
    if (!tree) return false;
    const card = this._ensureIncomingCard();
    card.innerHTML = '';
    card.append(el('strong', `这也是圣诞树 · ${tree.photos?.length || 0} 张照片`));
    card.append(el('p', tree.greeting || 'Merry Christmas', 'greeting-incoming-text'));
    const lines = (tree.blessing?.lines || []).slice(-2).filter(Boolean);
    if (lines.length) card.append(el('p', lines.join(' / '), 'greeting-incoming-text'));
    if (tree.photos?.length) {
      const strip = el('div', '', 'greeting-incoming-photos');
      for (const photo of tree.photos.slice(0, 6)) {
        const img = el('img');
        img.src = photo.url || photo.dataUrl;
        img.alt = '树上的照片';
        strip.append(img);
      }
      card.append(strip);
    }
    const actions = el('div', '', 'greeting-incoming-actions');
    actions.append(button('收下这棵树', async () => {
      const result = await this.acceptTree(tree);
      card.classList.add('hidden');
      if (result) {
        this.toast(`已收下这棵树 · ${result.photos} 张照片存到本机`, 3200);
        if (onAccepted) onAccepted(result);
      }
    }, 'tool-btn active'));
    actions.append(button('先看看', () => card.classList.add('hidden')));
    card.append(actions);
    card.classList.remove('hidden');
    return true;
  }

  /** 收下好友装饰过的整棵树：照片入库，祝福语与主题一起接管。 */
  async acceptTree(tree) {
    if (!tree) return false;
    await this.photoStore?.init?.();
    let saved = 0;
    for (const [index, dataUrl] of (tree.photos || []).entries()) {
      try {
        const ok = await this.photoStore?.add({ id: `tree-${Date.now()}-${index}`, dataUrl });
        if (ok === false) continue;
        saved += 1;
      } catch {
        /* 单张失败继续 */
      }
    }
    try {
      if (tree.greeting) localStorage.setItem('galaxy_tree_greeting', tree.greeting);
      if (tree.blessing) localStorage.setItem('galaxy_tree_blessing', JSON.stringify(tree.blessing));
      if (tree.themeId) localStorage.setItem('galaxy_tree_theme', tree.themeId);
    } catch {
      this.toast('本地存储写入失败，可能空间已满');
    }
    this._clearReplyFromUrl();
    return { photos: saved };
  }

  /** 把回帖内容合并进本地的树：照片进相册与 3D 挂件，文字进祝福墙。 */
  async accept(reply, id) {
    const photoData = [];
    let index = 0;
    for (const dataUrl of reply.photos) {
      const item = { id: `gift-${id}-${index}`, dataUrl };
      index += 1;
      try {
        const saved = await this.photoStore?.add(item);
        if (saved === false) this.toast('照片没能存到本机，刷新后会消失', 3600);
        this.photoWall?.addPhoto(item);
        photoData.push(dataUrl);
      } catch {
        /* 单张失败不影响其它 */
      }
    }

    let added = true;
    try {
      const result = this.wall.add({
        id,
        from: reply.name || '神秘朋友',
        message: reply.message,
        photos: photoData,
        at: reply.createdAt,
      });
      added = result.added;
    } catch (error) {
      this.toast(error.message || '本地存储写入失败');
      return false;
    }

    this.refreshPhotos?.();
    this._emitCount();
    this.toast(
      added
        ? '已收下这份祝福，照片挂到树上了 · 想让朋友也看到，可以再分享一次'
        : '这份祝福已经收下过了',
      4200
    );
    this._clearReplyFromUrl();
    return added;
  }

  _clearReplyFromUrl() {
    try {
      const url = new URL(location.href);
      url.hash = '';
      url.searchParams.delete('reply');
      url.searchParams.delete('c');
      url.searchParams.delete('tree');
      url.searchParams.delete('gift');
      globalThis.history?.replaceState(null, '', url.href);
    } catch {
      /* 忽略 */
    }
    this.pendingCode = null;
  }

  /* ------------------------------- 祝福墙 ------------------------------- */

  openWall() {
    const modal = this._ensureWall();
    this._renderWall(modal);
    modal.classList.remove('hidden');
  }

  _ensureWall() {
    if (this.wallModal) return this.wallModal;
    const modal = el('div', '', 'photo-modal greeting-modal hidden');
    modal.id = 'greeting-wall';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');

    const card = el('div', '', 'photo-modal-card');
    const header = el('div', '', 'photo-modal-header');
    header.append(el('strong', '收到的祝福'));
    const close = el('button', '×', 'cam-close');
    close.type = 'button';
    close.setAttribute('aria-label', '关闭');
    close.addEventListener('click', () => modal.classList.add('hidden'));
    header.append(close);
    const body = el('div', '', 'greeting-wall-list');
    body.id = 'greeting-wall-list';
    card.append(header, body);
    modal.append(card);
    document.body.append(modal);
    this.wallModal = modal;
    return modal;
  }

  _renderWall(modal) {
    const body = modal.querySelector('#greeting-wall-list');
    body.innerHTML = '';
    const list = this.wall.list();
    if (!list.length) {
      body.append(el('div', '还没有人留言。把「分享圣诞树」的链接或二维码发出去，好友就能贴照片、写祝福。', 'photo-empty'));
      return;
    }
    for (const entry of list) {
      const row = el('div', '', 'greeting-wall-row');
      const head = el('div', '', 'greeting-wall-head');
      head.append(el('strong', entry.from || '神秘朋友'), el('span', formatTime(entry.at), 'greeting-wall-time'));
      row.append(head);
      if (entry.message) row.append(el('p', entry.message, 'greeting-wall-text'));
      if (entry.photos?.length) {
        const strip = el('div', '', 'greeting-incoming-photos');
        entry.photos.forEach((dataUrl) => {
          const img = el('img');
          img.src = dataUrl;
          img.alt = '好友照片';
          strip.append(img);
        });
        row.append(strip);
      }
      const del = button('删除', () => {
        this.wall.remove(entry.id);
        this._renderWall(modal);
        this._emitCount();
      }, 'tool-btn greeting-wall-del');
      row.append(del);
      body.append(row);
    }
  }

  _emitCount() {
    this.onCountChange?.(this.wall.count());
  }

  setBadge(node) {
    this.badge = node;
    const update = (count) => {
      if (!node) return;
      node.textContent = String(count);
      node.classList.toggle('hidden', count === 0);
    };
    this.onCountChange = update;
    update(this.wall.count());
  }
}