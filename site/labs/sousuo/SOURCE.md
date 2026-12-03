# 搜索即笔记：独立组件示例

公开来源：[hotcatty/sousuo-jishiben](https://github.com/hotcatty/sousuo-jishiben/tree/001323bd4d0637f29d75f67cd31a4b6d2cbdbe92)，快照 2026-12-04。

- theme.css 与 panel.css 原样保留；当前侧栏以 panel.css 的 .fgp 为准，早期暖色 dock 不能代替当前黑白侧栏色板。
- 图标为该固定提交中的公开 SVG，已保存到 assets，运行时不从 GitHub 获取素材。
- 原 panel.js 用于核对分区、素材、历史、频道与操作行为，没有复制其扩展通信、密钥配置、导出和文件读取代码。
- lab.js 是匿名、内存中的演示封装；入口选择、整理结果和异常使用明确标记的演示状态。
- 8 个独立案例可直接打开，也可放进只允许脚本的 sandbox iframe，不依赖扩展权限或持久存储。
- 索引行号引用随分支交付的原样 CSS；动画数值遵循原 CSS，整理时延是示例补充。
