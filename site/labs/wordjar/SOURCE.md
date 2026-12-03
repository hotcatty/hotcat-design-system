# WordJar · 单词罐

这是从现有 macOS SwiftUI 项目提炼的网页组件示例，不是 Web 原版，也不运行原生服务。

- PopupView.swift：320px 查词卡、14px 圆角、20px 半粗词头、13.5px 释义、11px 页脚，原生 hudWindow 材料。
- VocabularyView.swift：生词本搜索、列表行与空态。
- SettingsView.swift：快捷键录制、辅助功能状态、通用偏好与数据操作范围。
- MenuBarController.swift：查词、生词本、偏好设置与退出入口。
- AccentColor.colorset：sRGB (0, 0.478, 1)，近似 #007AFF。

source-ui.txt 保留仅与界面有关的原始 SwiftUI 摘录及原文件行号；lab.css 是依数值重建的 Web 表达，不冒充原生 CSS。系统材质、系统色和 SF Symbols 仅作近似；网页录制取消和无匹配结果提示为演示可用性补充。

本页不会读取选中文本、剪贴板、生词本、系统权限或真实文件，不注册全局快捷键，不调用系统词典、TTS 或开机启动服务。所有词条与导出内容都是匿名手写示例，状态仅存在当前页面。
