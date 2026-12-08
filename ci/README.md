# CI 工作流（需手动启用）

GitHub 的经典 Personal Access Token 如果没有 `workflow` 权限，无法通过命令行推送 `.github/workflows/` 下的文件。
这里的三个工作流已经写好，启用方式二选一：

## 方式 A：网页拖拽（不用 token）

1. 打开仓库 → Add file → Upload files
2. 把 `ci/workflows/` 里的三个文件拖进去，路径改成 `.github/workflows/`
3. Commit

## 方式 B：用带 workflow 权限的 token

```bash
mkdir -p .github/workflows
cp ci/workflows/*.yml .github/workflows/
git add .github/workflows && git commit -m "ci: 启用 Pages / APK / IPA 工作流"
git push
```

## 三个工作流的作用

| 文件 | 作用 |
| --- | --- |
| `pages.yml` | push 到 main 时自动构建并部署 GitHub Pages |
| `android.yml` | 云端出 `app-debug.apk`（可直接安装）与未签名 release APK |
| `ios.yml` | macOS runner 出未签名 IPA（Sideloadly / AltStore 侧载） |

在启用 `pages.yml` 之前，站点通过 `gh-pages` 分支发布。改完代码执行：

```bash
bash ci/deploy-pages.sh
```

会重新构建并把 `dist/` 推到 `gh-pages`，约 1 分钟后生效。
