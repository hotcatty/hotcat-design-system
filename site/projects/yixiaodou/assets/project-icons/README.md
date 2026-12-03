# 议小豆 · 绿色项目图标

- `folder-green-20.svg`：侧栏文件夹，沿用截图的两层绿色。
- `audio-wave-green-20-static.svg`：侧栏音纹静态版，可导入 Figma。
- `audio-wave-green-20-animated.svg`：侧栏音纹动画版，可在浏览器直接打开。
- `audio-wave-green-24-animated.svg`：操作栏音纹动画版。
- 全套包含 16 / 20 / 24px 三档，以及各尺寸的静态音纹。

## 颜色

| 角色 | 色值 |
| --- | --- |
| 文件夹后层 | #A0C261 |
| 文件夹前层 | #D3EDBD |
| 音纹纯色 | #7FA84E |

## 图形和动效

项目 Icon 使用平涂，不使用渐变。文件夹保留两个分区色块，音纹各柱统一为 #7FA84E。

音纹采用 Lucide audio-lines 的六柱路径；文件夹以 Lucide folder 外轮廓为基础增加前后两层填色。是议小豆配色的衍生版本，并非 Lucide 官方彩色 Icon。
尺寸规则：24px / 1.75px，20px / 1.5px，16px / 1px；描边圆头圆角、non-scaling-stroke。文件夹为填充型例外，不额外添加黑色描边。
动画720ms ease-in-out、逐柱错位137ms，与现有波形节奏一致；系统减少动态效果时静止。文件不含脚本、位图、字体或外部依赖，背景透明。
Figma 导入静态 SVG 保留可编辑路径和平涂颜色；动画版的 CSS 动画用于网页，Figma 导入不保留动画。
产品内需共用 recording-wave.js 的时间轴来控制两处波形、暂停与恢复；独立动画 SVG 用于资源预览，不能替代录音状态逻辑。

## 来源

- Lucide 图标库：https://lucide.dev/icons/
- 用户指定的样式参考：https://lucide.dev/icons/list-indent-increase
- 文件夹：https://lucide.dev/icons/folder
- 音纹：https://lucide.dev/icons/audio-lines
- ISC 许可及必要归属见 LICENSE.txt。
