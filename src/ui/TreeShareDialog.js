import {
  MAX_SHARE_PHOTOS, createTreeShare, requestTreeShare, shrinkTreePhoto, treeShareIdentity, treeShareUrl,
} from '../storage/TreeShare.js';
import { encodeTreePackage, decodeTreePackage, treePackageUrl } from '../storage/GreetingPackage.js';
import { renderTreeSharePoster } from './TreeSharePoster.js';
import { isNative, saveImageToGallery, shareLink } from '../platform/native.js';

const SHARER_NAME_KEY = 'galaxy_tree_sharer_name';

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function button(text, onClick, className = 'tool-btn') {
  const node = element('button', text, className);
  node.type = 'button';
  node.addEventListener('click', onClick);
  return node;
}

function loadSharerName() {
  try {
    return localStorage.getItem(SHARER_NAME_KEY) || '';
  } catch {
    return '';
  }
}

function saveSharerName(name) {
  try {
    if (name) localStorage.setItem(SHARER_NAME_KEY, name);
    else localStorage.removeItem(SHARER_NAME_KEY);
  } catch {
    // 忽略本地存储异常
  }
}

export function isMobileDevice(win = globalThis.window, nav = globalThis.navigator) {
  const ua = nav?.userAgent || '';
  if (/Android|iPhone|iPad|iPod|Mobile|MicroMessenger/i.test(ua)) return true;
  return Boolean(win?.matchMedia?.('(pointer: coarse)')?.matches);
}

function canvasToBlob(canvas, type, quality) {
  if (!canvas?.toBlob) return Promise.resolve(null);
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob || null), type, quality);
  });
}

export function canShareImageFile(file, nav = globalThis.navigator) {
  if (!file || typeof nav?.share !== 'function') return false;
  if (typeof nav.canShare !== 'function') return true;
  try {
    return Boolean(nav.canShare({ files: [file] }));
  } catch {
    return false;
  }
}

export async function savePosterImage({
  blob,
  file,
  filename,
  mobile = isMobileDevice(),
  nav = globalThis.navigator,
  doc = globalThis.document,
  urlApi = globalThis.URL,
}) {
  // 原生外壳：直接写进系统文档/相册目录并调起系统保存面板
  if (isNative && file) {
    const saved = await saveImageToGallery(file, filename);
    if (saved) return { outcome: 'saved', message: '海报已保存，可在系统相册或文件里查看。' };
  }

  if (mobile) {
    if (canShareImageFile(file, nav)) {
      const sharePromise = nav.share({ files: [file] });
      return Promise.resolve(sharePromise).then(
        () => ({ outcome: 'shared', message: '已调起系统保存，请在相册中查看海报照片。' }),
        (err) =>
          err?.name === 'AbortError'
            ? { outcome: 'cancelled', message: '已取消系统保存，也可直接长按上方海报选择「存储到照片」。' }
            : { outcome: 'long-press', message: '当前浏览器不支持一键存相册，请直接长按上方海报选择「存储到照片 / 保存图片」。' }
      );
    }
    return Promise.resolve({
      outcome: 'long-press',
      message: '请直接长按上方海报照片，选择「保存到相册 / 存储到照片」。',
    });
  }

  if (!blob) {
    return Promise.resolve({ outcome: 'error', message: '海报导出失败，请右键海报保存' });
  }
  const href = urlApi.createObjectURL(blob);
  const a = doc.createElement('a');
  a.href = href;
  a.download = filename;
  doc.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => urlApi.revokeObjectURL(href), 15000);
  return Promise.resolve({ outcome: 'downloaded', message: '海报已开始下载。' });
}

export class TreeShareDialog {
  constructor(getTree) {
    this.getTree = getTree;
    this.dialog = document.getElementById('tree-share-dialog');
    this.title = document.getElementById('tree-share-title');
    this.content = document.getElementById('tree-share-content');
    this.status = document.getElementById('tree-share-status');
    this.closeButton = document.getElementById('tree-share-close');
    this.dialog.addEventListener('cancel', (event) => {
      if (this.closeButton.disabled) event.preventDefault();
    });
    document.getElementById('btn-tree-share').addEventListener('click', () => this.selectPhotos());
    document.getElementById('btn-tree-share-manage').addEventListener('click', () => {
      this.open('管理分享');
      this.manage();
    });
  }

  open(title) {
    this.title.textContent = title;
    this.content.replaceChildren();
    this.status.textContent = '';
    if (!this.dialog.open) this.dialog.showModal();
  }

  selectPhotos() {
    this.open('分享圣诞树');
    const tree = this.getTree();
    const note = element('p', '当前主题、祝福语和选中的照片（可选）将一起生成分享海报。拿到链接或二维码的人都能查看。', 'photo-modal-tip');
    const sharerField = element('label', '', 'blessing-field');
    sharerField.append(element('span', '分享者署名（选填，将印在海报上）'));
    const sharerInput = element('input', '', 'blessing-input');
    sharerInput.type = 'text';
    sharerInput.maxLength = 24;
    sharerInput.placeholder = '例如：你的名字 / 小星';
    sharerInput.value = loadSharerName();
    sharerField.append(sharerInput);

    const grid = element('div', '', 'photo-grid tree-share-selection');
    const choices = tree.photos.map((src, index) => {
      const card = element('label', '', 'photo-thumb-card');
      const checkbox = element('input');
      checkbox.type = 'checkbox';
      checkbox.setAttribute('aria-label', '选择第 ' + (index + 1) + ' 张照片');
      checkbox.checked = index < MAX_SHARE_PHOTOS;
      const img = element('img');
      img.src = src;
      img.alt = '';
      img.loading = 'lazy';
      card.append(img, checkbox);
      grid.append(card);
      return checkbox;
    });
    const actions = element('div', '', 'photo-modal-actions');
    const submit = button('上传并生成分享海报', async () => {
      const photos = tree.photos.filter((_, index) => choices[index].checked);
      const sharerName = sharerInput.value.trim();
      saveSharerName(sharerName);
      submit.disabled = this.closeButton.disabled = sharerInput.disabled = true;
      choices.forEach((choice) => { choice.disabled = true; });
      try {
        const treeCanvas = tree.captureTree?.();
        const id = await createTreeShare({ ...tree, photos }, {
          onProgress: (message) => { this.status.textContent = message; },
        });
        await this.showLink(id, {
          greeting: tree.greeting,
          blessing: tree.blessing,
          sharerName,
          themeId: tree.themeId,
          photoCount: photos.length,
          treeCanvas,
        });
      } catch (error) {
        // 云端分享服务不可用（限流 / 下线 / 断网）时，改用不依赖服务器的离线礼包
        this.status.textContent = '云端分享暂时不可用，正在改用离线礼包…';
        try {
          const packed = [];
          for (const src of photos) {
            try {
              packed.push(await shrinkTreePhoto(src));
            } catch {
              /* 单张跳过 */
            }
          }
          const { code, acceptedPhotos } = await encodeTreePackage({
            greeting: tree.greeting,
            blessing: tree.blessing,
            themeId: tree.themeId,
            photos: packed,
          });
          this.showLocalLink(code, acceptedPhotos, photos.length);
        } catch (fallbackError) {
          this.status.textContent = error.message || fallbackError.message;
        }
      } finally {
        this.closeButton.disabled = sharerInput.disabled = false;
        choices.forEach((choice) => { choice.disabled = false; });
        submit.disabled = false;
      }
    }, 'tool-btn active');
    const update = () => {
      const count = choices.filter((choice) => choice.checked).length;
      if (!tree.photos.length) {
        this.status.textContent = '当前未上传照片 · 可直接分享圣诞树与冬日祝福';
      } else if (!count) {
        this.status.textContent = '已选 0 张照片 · 将仅分享圣诞树与冬日祝福';
      } else {
        this.status.textContent = '已选 ' + count + ' 张 · 每份最多 ' + MAX_SHARE_PHOTOS + ' 张';
      }
      submit.textContent = count > 0 ? '上传并生成分享海报' : '生成分享海报';
      submit.disabled = count > MAX_SHARE_PHOTOS;
    };
    grid.addEventListener('change', update);
    actions.append(submit);
    if (tree.photos.length) {
      this.content.append(note, sharerField, grid, actions);
    } else {
      this.content.append(note, sharerField, actions);
    }
    update();
  }

  /** 离线礼包：整棵树塞进链接，分享服务挂了也能发给别人。 */
  showLocalLink(code, acceptedPhotos, totalPhotos) {
    this.open('离线礼包分享');
    const url = treePackageUrl(code);
    const note = element(
      'p',
      acceptedPhotos < totalPhotos
        ? `照片较多，已保留前 ${acceptedPhotos} 张。这条链接不依赖服务器，长期有效；链接偏长，请用「复制 / 分享」发送，不要手动改字。`
        : '这条链接自带你选的祝福和照片，不依赖服务器，长期有效。链接偏长，请用「复制 / 分享」发送。',
      'photo-modal-tip'
    );
    const field = element('input', '', 'blessing-input tree-share-link');
    field.readOnly = true;
    field.value = url;
    field.setAttribute('aria-label', '离线礼包链接');
    field.addEventListener('focus', () => field.select());
    const actions = element('div', '', 'photo-modal-actions');
    actions.append(button('复制链接', async () => {
      try {
        await navigator.clipboard.writeText(url);
        this.status.textContent = '链接已复制，发给好友就能打开';
      } catch {
        field.focus();
        field.select();
        this.status.textContent = '请长按选中链接后复制';
      }
    }, 'tool-btn active'), button('直接分享', async () => {
      const shared = await shareLink({ url, title: '我的圣诞树', text: '打开这棵星河圣诞树' });
      if (!shared) {
        field.focus();
        field.select();
        this.status.textContent = '当前环境不支持系统分享，请复制上面的链接';
      }
    }));
    this.content.append(note, field, actions);
    decodeTreePackage(code).then((tree) => {
      if (!tree) return;
      const info = element('p', `包含 ${tree.photos.length} 张照片 · 主题 ${tree.themeId || '默认'}`, 'photo-modal-tip');
      this.content.append(info);
    });
  }

  async showLink(shareId, meta = {}) {
    this.open('圣诞树分享海报');
    const url = treeShareUrl(shareId);
    const note = element('p', '保存海报后发送到微信，好友扫码即可观赏圣诞树与照片。', 'photo-modal-tip');
    const field = element('input', '', 'blessing-input tree-share-link');
    field.readOnly = true;
    field.value = url;
    field.setAttribute('aria-label', '分享链接');
    field.addEventListener('focus', () => field.select());
    const actions = element('div', '', 'photo-modal-actions');
    const open = element('a', '打开分享', 'tool-btn');
    open.href = url;
    open.target = '_blank';
    open.rel = 'noopener';
    actions.append(button('复制链接', async () => {
      try {
        await navigator.clipboard.writeText(url);
        this.status.textContent = '链接已复制';
      } catch {
        field.focus();
        this.status.textContent = '请手动复制选中的链接';
      }
    }), button('分享给好友', async () => {
      const shared = await shareLink({
        url,
        title: '送你的星河圣诞树',
        text: '打开这棵星河圣诞树，看看我写给你的祝福',
      });
      if (!shared) {
        field.focus();
        field.select?.();
        this.status.textContent = '当前环境不支持系统分享，请复制上面的链接';
      }
    }), open);
    this.content.append(note, field, actions);
    this.status.textContent = '正在合成分享海报…';
    try {
      const tree = this.getTree();
      const canvas = await renderTreeSharePoster({
        treeCanvas: meta.treeCanvas ?? tree.captureTree?.(),
        greeting: meta.greeting ?? tree.greeting,
        blessing: meta.blessing ?? tree.blessing,
        sharerName: meta.sharerName ?? loadSharerName(),
        themeId: meta.themeId ?? tree.themeId,
        photoCount: meta.photoCount ?? tree.photos.length,
        shareUrl: url,
      });
      const mobile = isMobileDevice();
      const mimeType = mobile ? 'image/jpeg' : 'image/png';
      const quality = mobile ? 0.95 : undefined;
      const filename = mobile ? '星河圣诞树分享海报.jpg' : '星河圣诞树分享海报.png';

      const image = element('img', '', 'tree-share-poster');
      image.src = canvas.toDataURL(mimeType, quality);
      image.alt = '星河圣诞树分享海报';

      const posterBlob = await canvasToBlob(canvas, mimeType, quality);
      const posterFile =
        posterBlob && typeof File !== 'undefined'
          ? new File([posterBlob], filename, { type: mimeType })
          : null;
      const mobileCanShare = mobile && canShareImageFile(posterFile);
      const saveLabel = !mobile ? '保存海报' : mobileCanShare ? '保存到相册' : '长按海报存相册';

      const saveBtn = button(saveLabel, async () => {
        const result = await savePosterImage({
          blob: posterBlob,
          file: posterFile,
          filename,
          mobile,
        });
        this.status.textContent = result.message;
        if (result.outcome === 'long-press') {
          image.scrollIntoView?.({ behavior: 'smooth', block: 'center' });
        }
      }, 'tool-btn active');

      note.after(image);
      actions.prepend(saveBtn);
      if (mobile) {
        note.textContent = mobileCanShare
          ? '点击「保存到相册」后在系统弹窗中选择「存储图像」，或长按海报保存为照片。'
          : '请直接长按上方海报照片，选择「保存到相册 / 存储到照片」。';
        this.status.textContent = mobileCanShare
          ? '海报照片已生成，点击「保存到相册」或长按图片即可存入相册。'
          : '海报照片已生成，请长按上方图片保存到相册。';
      } else {
        this.status.textContent = '分享海报已生成，保存后发给好友扫码即可观赏。';
      }
    } catch {
      this.status.textContent = '海报生成失败，仍可复制下方链接分享。';
    }
  }

  async manage() {
    const identity = treeShareIdentity();
    if (!identity) {
      this.status.textContent = '此浏览器还没有可管理的分享。';
      return;
    }
    this.status.textContent = '正在读取分享记录…';
    this.closeButton.disabled = true;
    try {
      const result = await requestTreeShare({ action: 'list', ...identity });
      const list = element('div', '', 'tree-share-history');
      const actions = element('div', '', 'photo-modal-actions');
      const update = async (action, shareId) => {
        if (action === 'revoke' && !window.confirm('撤销这份分享或草稿？原二维码将失效。')) return;
        [...list.querySelectorAll('button'), ...actions.querySelectorAll('button')]
          .forEach((node) => { node.disabled = true; });
        this.closeButton.disabled = true;
        try {
          await requestTreeShare({ action, ...identity, shareId });
          await this.manage();
        } catch (error) {
          this.status.textContent = error.message;
          [...list.querySelectorAll('button'), ...actions.querySelectorAll('button')]
            .forEach((node) => { node.disabled = false; });
        } finally {
          this.closeButton.disabled = false;
        }
      };
      for (const share of result.shares) {
        const row = element('section', '', 'tree-share-history-row');
        const rowActions = element('div', '', 'photo-modal-actions');
        const published = share.kind === 'published';
        row.append(element('strong', share.greeting), element('p',
          (published ? '已发布' : '上传草稿') + ' · ' + share.photoCount + ' 张 · ' +
          new Date(share.updatedAt).toLocaleString(), 'photo-modal-tip'));
        if (published) {
          rowActions.append(button('查看海报', () => this.showLink(share.shareId, {
            greeting: share.greeting,
            themeId: share.themeId,
            photoCount: share.photoCount,
          })));
        }
        rowActions.append(button(published ? '撤销分享' : '删除草稿',
          () => update('revoke', share.shareId)));
        row.append(rowActions);
        list.append(row);
      }
      if (result.cleanupPending) {
        actions.append(button('重试清理', () => update('retry-cleanup')));
      }
      this.content.replaceChildren(list, actions);
      this.status.textContent = result.shares.length ? '' : '此浏览器没有可管理的分享。';
    } catch (error) {
      this.status.textContent = error.message;
    } finally {
      this.closeButton.disabled = false;
    }
  }
}
