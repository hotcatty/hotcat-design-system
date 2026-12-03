# 火猫设计仓库

[在线网站](https://hotcatty.github.io/hotcat-design-system/) · [交互动效](https://hotcatty.github.io/hotcat-design-system/#motion) · [设计价值观](https://hotcatty.github.io/hotcat-design-system/#values)

按项目查找视觉、文案、导航、组件、状态和使用规则。进入条目可以操作示例、切换宽窄屏、重播、查参数、复制文件或下载包含依赖的完整示例包。议小豆保留完整原生 UI Kit，其他项目从现行代码或已有规范中提炼独立匿名案例。

动效单独按按钮、输入、导航、容器、浮层、反馈、文本与 AI 分组。支持跨项目搜索、收藏，以及外部参考收录和 JSON 导入/导出。收藏数据仅保存到当前浏览器，不会自动写入公共 GitHub 仓库。

## 运行与校验

```sh
npm run build
npm run check
npm start
```

访问 `http://127.0.0.1:8765`。需要 Node.js 18+ 和 Python 3，无第三方运行依赖。请通过 HTTP 服务运行：代码预览和原生 UI Kit 使用同源 fetch，直接双击 HTML 不能完整使用这些功能。

## 维护一个项目

1. 编辑 `site/catalog/<project>.json`。每个条目包含 `id/title/category/summary/rules/tokens/states/usage/source/demo`，可选 `codeFiles`。
2. 独立案例放在 `site/labs/<project>/`。HTML 包含示例所需的样式和本地状态；字体或图标依赖留在同项目目录，并保留授权。
3. 用 `source.path`、`source.lines`、项目 `source.revision` 记录依据。保持“现行源码”“原型行为”“规范演示”“本次补充”可区分。
4. 在 `scripts/build.mjs` 的顺序列表中注册项目，运行构建和校验。构建产出 `site/catalog.js` 与 [Markdown 导出](site/design-system.md)。
5. 新增行为需检查默认、交互中、完成、失败、取消/返回；并验证窄屏、键盘与减少动态效果。只出现于文档的建议不能冒充现有产品能力。

`site/data.json` 保留六组设计价值观及来源。`site/catalog/references.json` 是从个人“设计 UX”收藏中整理的公开参考链接。未经允许不镜像第三方组件库的代码。

## 发布与边界

`main` 推送后 GitHub Actions 构建、校验并部署 `site/` 到 GitHub Pages。无需数据库、账号或密钥。

案例里的登录、支付、发消息、录音、权限和文件写入均为本地模拟，不能当作完整业务实现。微信部分是个人规范演示，非微信官方规范。WordJar 等原生界面的 Web 案例用于呈现状态与规则，不替代原生平台能力。原始私人文档、业务数据、账户设置与凭据不在发布范围内。

议小豆原生样式和历史记录保留其项目来源；字体/图标的原有授权保留在资源目录。本次没有重新完成全部 Figma 像素对照，具体边界参见 [验证记录](VALIDATION.md)。
