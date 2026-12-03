# 火猫设计规范

覆盖设计价值观、通用规则，以及个人设计站、议小豆、猫听、3DThinkPro 顾客站与运营后台、微信生态的项目规范。

## 阅读

- 网站：https://hotcatty.github.io/hotcat-design-system/
- 完整文档：[design-system.md](site/design-system.md)
- 原始结构化内容：[data.json](site/data.json)

网站提供全文搜索、项目档案、参数表、颜色样本、输入状态演示、可反向动效演示，以及 Markdown 导出。

## 本地运行

需要 Node.js 18+ 和 Python 3，无第三方运行依赖。

```sh
npm run build
npm run check
npm start
```

打开 http://127.0.0.1:8765 。也可直接打开 `site/index.html`。

## 内容维护

编辑 `site/data.json`，执行 `npm run build` 生成浏览器数据和 Markdown，随后执行 `npm run check`。布局与交互位于 `site/app.js` 和 `site/styles.css`。

现行规范、平台参考、本版建议、历史方案与待对齐项分别标记。当前版本为 2026-12-03 的资料快照；资料出处见网站“来源与版本”。原始私人文档不随仓库发布。

## 发布

推送 main 分支后，GitHub Actions 构建并发布 `site/` 到 GitHub Pages。仓库 Settings → Pages 的发布来源为 GitHub Actions。静态站不需要账号、数据库或任何密钥。

本仓库整理的是个人设计方法和项目实践；微信部分为个人平台参考，不代表微信官方规范。示意交互与项目的像素验收稿分别标明。
