# OKI 组件分支

来源是现存 aolin-codex 原型。source.css 原样保留最后修改于 2026-11-11 的样式，采用后半段 Figma 35:3426 对应覆盖规则。lab.css 只负责规范示例容器适配。

- 7 个页面展示系统玻璃表面、导航、输入、语音状态、设置、笔记和通话面板。
- 这是组件示例，不复现整角色 3D。未复制角色模型、渲染器、原业务应用或账号数据。
- 语音状态由按钮模拟，不调用麦克风；通话延续原型的纯界面演示范围。
- 消息和笔记只保留在当前页面；不调用 AI，不读取或写入原型浏览器数据。
- 现行系统色与玻璃规则覆盖了初期暖色方案；不把旧 BRIEF 当作现行样式。

## 静态素材来源

- 背景与入口插图：来自用户提供的 Figma 35:3426 画面所导出的现有素材。
- 记事本原始图形：[3dicons](https://3dicons.co/explore)。
- 地图原始图形：[Thiings](https://www.thiings.co/things/emoji-1f5fa-fe0f)。
- 控件图标：原 Figma 导出图标及 [Lucide](https://lucide.dev/)，许可保留在 assets/LUCIDE-LICENSE.txt。
- 浏览器 CSS 近似系统透明材料；不是原生 SwiftUI Liquid Glass API。

索引的行号指向随本分支交付的原样 source.css；具体可操作状态在 lab.js 中。
