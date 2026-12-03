# UI 走查工具：匿名组件示例

依据现有 ui-walkthrough 的 styles.css 与 app.js 中的视觉/状态逻辑，快照 2026-12-04。

- source.css 原样保留，包括深色工具、图层、对比、进度与结果样式。原样式仅使用一个内联 SVG 箭头，无外部运行依赖。
- lab.js 重新封装 7 个匿名状态案例，不复制原 app.js 的模型、TAPD、协作、缓存或截图读取逻辑。
- 对比依据：startCompareOverlay、透明度滑块/快捷值、toggleCompareBlink、nudgeCompareTop、markCompareAnchor 与 updateCompareOffsetReadout。
- 微调读数的 px/3 是原工具3倍图约定；不是通用像素单位换算。
- 缩放保留 zoom 的0.1–5限制和 zoomToFit不放大超过1；本页使用中心缩放，未复现鼠标位置锚定。
- undo/redo 原实现支持添加、删除、clearAll。本页用匿名矩形的状态快照演示等价恢复关系，不处理真实画布截图。
- 走查进度与差异是固定示例，不能被解读为算法或模型检测结论。
- 没有读取或发布 TAPD cookie、模型配置、协作内容、真实截图、真实缺陷、账号或浏览器数据。
