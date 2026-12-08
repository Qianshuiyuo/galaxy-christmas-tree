# 移动端（Android / iOS）使用与打包指南

这份改造在原版 Web 应用外面加了两层能力，同一套 `src/` 代码三端通用：

| 载体 | 状态 | 摄像头手势 | 分享 / 存相册 |
| --- | --- | --- | --- |
| 手机浏览器（Safari / Chrome / 微信） | 直接可用 | 需 https | 系统分享面板 / 长按存图 |
| PWA（添加到主屏幕） | 直接可用 | 可用 | 同上 |
| Android APK（Capacitor） | 需打包 | 原生权限申请 | 系统分享面板，海报写入文档目录 |
| iOS IPA（Capacitor） | 需打包 + 签名 | 原生权限申请 | 系统分享面板 |

## 一、最快：用手机浏览器 / 加到主屏幕

```bash
npm install
npm run build
npm run serve:mobile     # 局域网 https 或部署到静态空间
```

- **Android Chrome**：打开页面 → 菜单 →「安装应用 / 添加到主屏幕」，之后像 App 一样全屏启动，支持离线（Service Worker 已缓存场景与 MediaPipe wasm）。
- **iOS Safari**：分享按钮 →「添加到主屏幕」。iOS 必须用 Safari 添加才会走 standalone 模式。
- 摄像头只允许在 `https://` 或 `localhost` 下调用；用局域网 IP 的 http 访问时手势按钮会提示不可用，这是浏览器限制，不是 bug。

## 二、Android APK

原生壳已经生成在 `android/`，配置见 `capacitor.config.json`（appId `com.yg.galaxychristmastree`）。

```bash
npm install
npm run build
npx cap sync android
npx cap open android        # 用 Android Studio 打开
```

命令行打包（需要 JDK 21 + Android SDK）：

```bash
npm run android:debug       # android/app/build/outputs/apk/debug/app-debug.apk
npm run android:release     # 未签名，需自行配 keystore
```

**不想装 Android Studio**：把仓库推到 GitHub，`.github/workflows/android.yml` 会在云端出 `app-debug.apk` 作为 artifact，手机上下载即可安装（设置里允许「安装未知来源应用」）。

已做的原生适配：

- `CAMERA` 运行时权限（手势识别前申请），`INTERNET`、`ACCESS_NETWORK_STATE`
- `uses-feature camera required=false`：没有摄像头的设备也能用触控模式
- 暗色 `windowBackground`，消除 WebView 首帧白闪
- 启动屏使用自绘星河图标，Android 12+ 走 SplashScreen API
- 返回键：优先关弹窗 → 展开控制栏 → 最小化应用
- 深链 `galaxytree://tree?s=<shareId>` 可直接打开某棵分享树

## 三、iOS IPA

工程在 `ios/App/`（Capacitor 9 用 SPM，无需 CocoaPods）。

```bash
npm run build && npx cap sync ios
npx cap open ios            # Xcode 打开，选自己的 Team 签名后真机运行
```

`Info.plist` 已写好：

- `NSCameraUsageDescription` / `NSPhotoLibraryAddUsageDescription` / `NSPhotoLibraryUsageDescription`
- 方向支持竖屏 + 横屏（`UISupportedInterfaceOrientations`）
- `UIFileSharingEnabled` + `LSSupportsOpeningDocumentsInPlace`：海报在「文件」App 里可见
- `CFBundleURLSchemes: galaxytree` 深链

没有 Mac：`.github/workflows/ios.yml` 在 macOS runner 上出**未签名 IPA**，用 Sideloadly / AltStore 侧载到自己的 iPhone；要上架或长期安装必须有 Apple Developer 证书 + provisioning profile。

## 四、移动端体验补丁清单

`src/platform/native.js` 是原生能力桥，`src/pwa/register.js` + `public/sw.js` 是离线层，`src/style.css` 末尾是移动适配层：

- iOS Safari / WKWebView 没有 Fullscreen API → 「全屏」按钮自动降级为沉浸模式（隐藏界面元素），不再点了没反应
- 横屏按钮在原生壳里改走 `@capacitor/screen-orientation` 系统方向锁（iOS 也能用）
- 双指手势缩放 / 双击放大 / 长按选中 / 橡皮筋回弹全部禁用，画布手势不再被浏览器抢走
- 输入框统一 ≥16px，iOS 聚焦时不再整体放大页面
- 安全区（刘海、灵动岛、手势条）用 `env(safe-area-inset-*)` + 原生外壳类名兜底
- 原生壳里「保存海报 / 保存截图」走 Filesystem + 系统分享面板，不再依赖 `a[download]`（WebView 里无效）
- 「分享给好友」按钮：原生走 `@capacitor/share`，浏览器走 Web Share API，都不支持时退回复制链接
- 分享链接在原生壳里强制用公开网页地址 `PUBLIC_SHARE_BASE`（`src/storage/TreeShare.js`），避免生成 `capacitor://localhost` 这种别人打不开的二维码

## 五、改成自己的域名 / 后端

- 分享二维码里的地址：改 `src/storage/TreeShare.js` 的 `PUBLIC_SHARE_BASE`
- 分享后端：`src/config/supabase.js` 目前指向作者的 Supabase 项目，长期使用请按 `supabase/README.md` 自建，避免别人项目限流或下线
- 原生包名 / 应用名：改 `capacitor.config.json` 的 `appId`、`appName`，Android 还要同步 `android/app/build.gradle` 的 `applicationId` 与 `res/values/strings.xml`
## 六、分享与「贴照片 · 写祝福」

分享分两层，互相兜底：

**1. 云端分享（默认）**
「照片 → 分享圣诞树」把祝福、主题和选中的照片传到分享服务，生成短链接和二维码。好友打开就能观赏。

**2. 好友回礼（不需要后端）**
好友在分享页点底部「✍️ 贴照片 · 写祝福」：
- 选最多 6 张照片（自动压到 200px，单张 ≤12KB）、写一句祝福、留个署名
- 生成一条 `#reply=…` 链接（可用二维码，文字版够短时）→ 复制或系统分享发回给你

你打开这条链接：
- 顶部弹出「XX 送来了 N 张照片和一段祝福」，点「收下」
- 照片进本地相册、挂到 3D 树上；文字进「祝福墙」（工具栏按钮，带未读角标）
- 收下后链接里的回帖自动清除，同一条不会重复入库

数据全部编解码在浏览器里完成（`src/storage/GreetingPackage.js`，deflate-raw + base64url），不经过任何服务器，也不会因为服务下线失效。照片太多塞不下时会自动丢照片保文字。

**3. 云端分享挂了的兜底**
`createTreeShare` 失败（限流 / 断网 / 服务下线）时，分享面板自动切到「离线礼包」：把整棵树 + 最多 6 张小图打包进 `#tree=…` 链接，打开即可还原整棵树。

**4. 互相装饰（整树链）**
好友打开你发的离线礼包 `#tree=…` 页面时，底部会出现「✍️ 再加点装饰」：
- 他加的照片会叠在原有照片后面，留言会追加进祝福语（`阿明：我也挂一张`）
- 生成的是**装饰后的整棵树**，你打开即看到成品，顶部弹「收下这棵树」
- 收下 = 照片进相册、祝福与主题一起接管，页面自动刷新成你自己的树；之后重新分享，就是大家共同的版本

这样一棵树可以在多人之间来回传，谁都能往上加，且不依赖任何服务器。

### 边界

- 回帖链接很长（带照片时 20–100KB），请用「复制 / 分享」发送；聊天软件偶尔会截断超长链接，截断了会提示「链接不完整」
- 祝福墙存在浏览器 localStorage，换设备或清缓存会丢；想留存就截图，或收下后重新分享一次
- 二维码只能承载纯文字回帖（约 1.8KB 以内），带照片时只给链接
