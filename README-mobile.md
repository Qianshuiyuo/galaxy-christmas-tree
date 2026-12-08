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