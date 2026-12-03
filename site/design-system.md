# 火猫设计仓库

版本 2.0 · 2026-12-04

按项目记录设计规则、组件状态和源码依据。在线实例：https://hotcatty.github.io/hotcat-design-system/

## 设计价值观

### 意图优先

先明确用户此刻要完成什么，再决定入口、顺序与优先级。产品目标需要顺着用户的任务发生。

- 写下产品意图、用户意图和设计选择，分别表达。
- 把主任务放在最稳定的位置；增长和公开等次级动作后置。

- 问一问：用户正在发布图文，保存模板附着在编辑流程中 → 让新能力接在已有行为上 → 这个入口是否要求用户临时换一个目标？
- 3DThinkPro：首页建立身份认同与信任，适配判断交给 Shop 和商品页 → 页面按决策阶段分工 → 本页要求的判断是否超过用户现在掌握的信息？

### 把规则讲清

设计主动承担理解成本。新概念、不可逆后果和系统能力边界，要在用户作决定之前可见。

- 先写用户以为发生了什么，再写系统实际做了什么。
- 说明变化时优先保留对象连续性；复杂概念可用过程演示。

- 问一问：保存前解释图片会成为带替换规则的模板 → 在承诺之前校准预期 → 下次使用时，用户会不会才发现规则？
- 猫听：公网与本机采用不同登录步骤 → 能力不同就调整路径 → 界面有没有暗示自己已经完成做不到的事？

### 让注意力留在任务上

界面在有事时出现。可见状态足够表达结果时，减少重复通知；说明尽量就近、简短。

- 持续状态放在对象或步骤旁；瞬时结果用短暂反馈。
- 空状态给一个下一步，常态不保留教学段落。

- 猫听：无新版本时保持安静，异常归属到步骤行 → 反馈与触发它的对象在一起 → 同一个结果是否被说了两次？
- 议小豆：暂停状态已可见，不再提示“暂停成功” → 把注意力还给会议内容 → 反馈是否打断主任务？

### 让人保有掌控

用户应当看得见状态、理解后果，并能停止、返回或恢复。设计支持人的选择，也承认审美与意图有多种答案。

- 取消保持原状态；不可恢复操作说明范围和后果。
- 平台守住必要底线，让创作者和使用者作自己的判断。
- 保留创作的归属与回馈，让作者知道自己的内容被使用、被看见。

- 问一问：公开未通过不影响自用，“发同款”保持稳定 → 附加状态不阻断核心能力 → 次级流程失败，会不会连带损失原来的成果？
- 议小豆：条目详情与整个提示容器分开开合 → 局部操作保持局部影响 → 用户点一条内容，会不会意外挤动整个工作台？
- 问一问：模板被使用后向作者提供回馈 → 创作成果要有清楚的归属 → 内容进入流转后，作者还能感知它与自己的关系吗？

### 对事实与边界负责

真实状态优先于漂亮话。设计能降低理解和操作成本；内容质量、系统性能与商业结果，需要相应机制共同完成。

- 数据保留时间、样本、分母和单位；没有证据不写增长结论。
- 没有测量的尺寸写缺口，没有验证的能力不写完成。

- 3DThinkPro：结算交给 Shopify 托管页面 → 明确设计与平台能力的边界 → 页面承诺是否有系统能力支持？
- 猫听：空历史与加载失败分开表达 → 按实际状态写文案 → 失败是否被包装成了“暂无数据”？

### 把判断沉淀下来

先把问题想清楚，再把稳定的规则交给组件、规范和工具。重复执行可以自动化，真实意图和取舍由人负责。

- 将能力拆成原子，再用状态矩阵补齐边界组合。
- 记录方案的约束、放弃的选项和已知代价。
- 跨项目共享方法；字体、色板和动效配置按项目管理。

- 议小豆：会前、会中、会后沿用共享外壳与组件 → 把一致性放进共享实现 → 同类状态是否因为页面不同而出现不同规则？
- 个人工具：把重复转录等劳动沉淀为工具 → 人定目标，工具执行 → 哪些是判断，哪些是可复用的执行？

## 议小豆

完整 UI Kit · 规范、组件、状态与交互

来源：议小豆现行设计资源库 · 2026-12-03 · 2026-12-04 读取并完整迁入

### 设计资源库概览

分类：业务模式

完整规范、参数、状态和可操作示例。

- 11 组设计规范，75 条规则。
- 8 条空状态完整规则，13 个交互实例。


来源：`projects/yixiaodou/library.js`，行 5–10。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#overview)

### 文案规范

分类：文案

用准确、自然、简洁的文字，说明当前状态和接下来的行动。

- 语气与称呼：以平等、自然、克制的语气和人交流。需要称呼时用“你”，不称呼“用户”，也不堆叠敬语。能直接说明事情，就省去称呼。避免语气词、无必要的感叹号，以及“温馨提示”“马上”“一键”等催促或夸张表达。
- 入口与动作：入口告诉人“这里有什么”，用名词或稳定的功能名称。按钮告诉人“点击会做什么”，用动词，必要时带上对象。不要把导航名称和操作指令混在一起。
- 精简表达：一条文案只表达一件事，优先把关键信息放在前面。删除重复主语、客套话和不影响理解的修饰。精简不能省略操作对象、限制或真实后果。
- 自然用语与专业术语：优先使用目标人群熟悉的词，不把接口、对象、实例、鉴权等内部实现概念放到界面上。必要的专业词保留准确名称，第一次出现且可能陌生时补充简短解释。术语替换要看语境，不做全局机械替换。
- 语法与并列结构：同级入口、选项和按钮保持一致的语法结构。避免双重否定和难以回答的选择问句。句子的主语、动作和对象要清楚；不要为了简短改变功能含义。
- 名称与术语一致：同一功能在导航、页面标题、按钮和帮助中使用同一名称。会议记录指按时间排列的发言内容；会议纪要指会后整理的内容，两者不能混用。
- 确认弹窗：标题直接问即将执行的动作，正文只补充影响决策的后果。按钮明确写出动作，让人不回读正文也能选择。结果尚未产生时，不提前宣称已完成。
- 取消、暂不与关闭：取消表示放弃本次操作并保持原状态；暂不表示暂时不接受可选提议；关闭表示收起信息。按钮含义必须和行为一致。已暂停的录音，取消结束后仍为暂停，不能写成“继续录音”。
- 错误与下一步：说明哪件事未完成；原因已知且能帮助处理时再说明原因，并给出可执行的下一步。不要责备使用者，不露出错误码、接口名和堆栈。没有后续操作的短反馈，可直接使用 Toast。
- 完成与状态反馈：操作名称和结果分开表达。“发送”是动作，“已发送”是结果。页面已经用内容或图标明确反馈时，不再追加“操作成功”。失败、取消和等待不能冒充完成。
- 空状态与等待：区分没有内容、没有匹配结果、正在加载和加载失败。空状态说明当前情况，有必要时给出一个下一步；等待态说明正在做什么，不编造进度或耗时。空列表不用“没有更多”来描述。
- 标点与符号：中文句子使用中文全角标点；英文、网址、文件扩展名按原有格式。标题和短标签一般不加句末句号，问题使用问号。不要用连续感叹号或省略号制造情绪。
- 数字、时间与单位：数字与单位之间保留易读空格，同一场景使用同一种格式。录音时长用分秒格式，日期避免歧义。小数位按任务需要统一，不展示无用精度。
- 文件格式与路径：MD、CSV 等格式缩写使用大写，Word 等产品名保留正式写法，文件扩展名通常使用小写。路径按真实层级从外到内描述；文件名称与页面名称保持一致。
- 品牌与产品名称：产品名、平台名和缩写使用正确的大小写及空格。账号、登录等常用词统一写法。外部品牌名称以对方正式写法为准，不自行缩写或改写。
- 权限、隐私与同意：在需要授权的时刻，说明用途和不授权的影响。协议勾选表达本人意愿；可选项不能伪装为必选项。只说明实际获取或保存的信息，不作无法兑现的保证。
- 国际化与可访问性：用完整消息模板表达句子，不拼接半句话；为长语言和数字变化预留空间。图标动作有可读名称，错误不只依靠颜色。


来源：`projects/yixiaodou/library-content.js`，行 51。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#writing)

### 语气与称呼

分类：文案

以平等、自然、克制的语气和人交流。需要称呼时用“你”，不称呼“用户”，也不堆叠敬语。能直接说明事情，就省去称呼。避免语气词、无必要的感叹号，以及“温馨提示”“马上”“一键”等催促或夸张表达。

- 以平等、自然、克制的语气和人交流。需要称呼时用“你”，不称呼“用户”，也不堆叠敬语。能直接说明事情，就省去称呼。避免语气词、无必要的感叹号，以及“温馨提示”“马上”“一键”等催促或夸张表达。


来源：`projects/yixiaodou/library-content.js`，行 55。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#writing/writing-1)

### 入口与动作

分类：文案

入口告诉人“这里有什么”，用名词或稳定的功能名称。按钮告诉人“点击会做什么”，用动词，必要时带上对象。不要把导航名称和操作指令混在一起。

- 入口告诉人“这里有什么”，用名词或稳定的功能名称。按钮告诉人“点击会做什么”，用动词，必要时带上对象。不要把导航名称和操作指令混在一起。
- 入口：会议记录；动作：下载会议纪要。


来源：`projects/yixiaodou/library-content.js`，行 61。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#writing/writing-2)

### 精简表达

分类：文案

一条文案只表达一件事，优先把关键信息放在前面。删除重复主语、客套话和不影响理解的修饰。精简不能省略操作对象、限制或真实后果。

- 一条文案只表达一件事，优先把关键信息放在前面。删除重复主语、客套话和不影响理解的修饰。精简不能省略操作对象、限制或真实后果。
- “是否确定要结束录音？” → “结束录音？”


来源：`projects/yixiaodou/library-content.js`，行 67。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#writing/writing-3)

### 自然用语与专业术语

分类：文案

优先使用目标人群熟悉的词，不把接口、对象、实例、鉴权等内部实现概念放到界面上。必要的专业词保留准确名称，第一次出现且可能陌生时补充简短解释。术语替换要看语境，不做全局机械替换。

- 优先使用目标人群熟悉的词，不把接口、对象、实例、鉴权等内部实现概念放到界面上。必要的专业词保留准确名称，第一次出现且可能陌生时补充简短解释。术语替换要看语境，不做全局机械替换。


来源：`projects/yixiaodou/library-content.js`，行 73。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#writing/writing-4)

### 语法与并列结构

分类：文案

同级入口、选项和按钮保持一致的语法结构。避免双重否定和难以回答的选择问句。句子的主语、动作和对象要清楚；不要为了简短改变功能含义。

- 同级入口、选项和按钮保持一致的语法结构。避免双重否定和难以回答的选择问句。句子的主语、动作和对象要清楚；不要为了简短改变功能含义。


来源：`projects/yixiaodou/library-content.js`，行 79。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#writing/writing-5)

### 名称与术语一致

分类：文案

同一功能在导航、页面标题、按钮和帮助中使用同一名称。会议记录指按时间排列的发言内容；会议纪要指会后整理的内容，两者不能混用。

- 同一功能在导航、页面标题、按钮和帮助中使用同一名称。会议记录指按时间排列的发言内容；会议纪要指会后整理的内容，两者不能混用。
- 会议记录 / 会议纪要


来源：`projects/yixiaodou/library-content.js`，行 85。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#writing/writing-6)

### 确认弹窗

分类：文案

标题直接问即将执行的动作，正文只补充影响决策的后果。按钮明确写出动作，让人不回读正文也能选择。结果尚未产生时，不提前宣称已完成。

- 标题直接问即将执行的动作，正文只补充影响决策的后果。按钮明确写出动作，让人不回读正文也能选择。结果尚未产生时，不提前宣称已完成。
- 结束录音？ / 结束后将生成会议纪要。 / 取消 · 结束录音


来源：`projects/yixiaodou/library-content.js`，行 91。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#writing/writing-7)

### 取消、暂不与关闭

分类：文案

取消表示放弃本次操作并保持原状态；暂不表示暂时不接受可选提议；关闭表示收起信息。按钮含义必须和行为一致。已暂停的录音，取消结束后仍为暂停，不能写成“继续录音”。

- 取消表示放弃本次操作并保持原状态；暂不表示暂时不接受可选提议；关闭表示收起信息。按钮含义必须和行为一致。已暂停的录音，取消结束后仍为暂停，不能写成“继续录音”。
- 暂停录音 → 打开结束弹窗 → 取消 → 仍为暂停


来源：`projects/yixiaodou/library-content.js`，行 97。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#writing/writing-8)

### 错误与下一步

分类：文案

说明哪件事未完成；原因已知且能帮助处理时再说明原因，并给出可执行的下一步。不要责备使用者，不露出错误码、接口名和堆栈。没有后续操作的短反馈，可直接使用 Toast。

- 说明哪件事未完成；原因已知且能帮助处理时再说明原因，并给出可执行的下一步。不要责备使用者，不露出错误码、接口名和堆栈。没有后续操作的短反馈，可直接使用 Toast。
- 无法读取麦克风，请检查浏览器权限


来源：`projects/yixiaodou/library-content.js`，行 103。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#writing/writing-9)

### 完成与状态反馈

分类：文案

操作名称和结果分开表达。“发送”是动作，“已发送”是结果。页面已经用内容或图标明确反馈时，不再追加“操作成功”。失败、取消和等待不能冒充完成。

- 操作名称和结果分开表达。“发送”是动作，“已发送”是结果。页面已经用内容或图标明确反馈时，不再追加“操作成功”。失败、取消和等待不能冒充完成。
- 发送 / 已发送


来源：`projects/yixiaodou/library-content.js`，行 109。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#writing/writing-10)

### 空状态与等待

分类：文案

区分没有内容、没有匹配结果、正在加载和加载失败。空状态说明当前情况，有必要时给出一个下一步；等待态说明正在做什么，不编造进度或耗时。空列表不用“没有更多”来描述。

- 区分没有内容、没有匹配结果、正在加载和加载失败。空状态说明当前情况，有必要时给出一个下一步；等待态说明正在做什么，不编造进度或耗时。空列表不用“没有更多”来描述。
- 暂无会议记录 / 未找到相关记录 / 正在加载会议记录 / 会议记录加载失败


来源：`projects/yixiaodou/library-content.js`，行 115。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#writing/writing-11)

### 标点与符号

分类：文案

中文句子使用中文全角标点；英文、网址、文件扩展名按原有格式。标题和短标签一般不加句末句号，问题使用问号。不要用连续感叹号或省略号制造情绪。

- 中文句子使用中文全角标点；英文、网址、文件扩展名按原有格式。标题和短标签一般不加句末句号，问题使用问号。不要用连续感叹号或省略号制造情绪。
- 结束录音？


来源：`projects/yixiaodou/library-content.js`，行 121。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#writing/writing-12)

### 数字、时间与单位

分类：文案

数字与单位之间保留易读空格，同一场景使用同一种格式。录音时长用分秒格式，日期避免歧义。小数位按任务需要统一，不展示无用精度。

- 数字与单位之间保留易读空格，同一场景使用同一种格式。录音时长用分秒格式，日期避免歧义。小数位按任务需要统一，不展示无用精度。
- 08:52 / 3.5 MB / 73 KB


来源：`projects/yixiaodou/library-content.js`，行 127。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#writing/writing-13)

### 文件格式与路径

分类：文案

MD、CSV 等格式缩写使用大写，Word 等产品名保留正式写法，文件扩展名通常使用小写。路径按真实层级从外到内描述；文件名称与页面名称保持一致。

- MD、CSV 等格式缩写使用大写，Word 等产品名保留正式写法，文件扩展名通常使用小写。路径按真实层级从外到内描述；文件名称与页面名称保持一致。
- MD / .md；Word / .docx


来源：`projects/yixiaodou/library-content.js`，行 133。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#writing/writing-14)

### 品牌与产品名称

分类：文案

产品名、平台名和缩写使用正确的大小写及空格。账号、登录等常用词统一写法。外部品牌名称以对方正式写法为准，不自行缩写或改写。

- 产品名、平台名和缩写使用正确的大小写及空格。账号、登录等常用词统一写法。外部品牌名称以对方正式写法为准，不自行缩写或改写。


来源：`projects/yixiaodou/library-content.js`，行 139。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#writing/writing-15)

### 权限、隐私与同意

分类：文案

在需要授权的时刻，说明用途和不授权的影响。协议勾选表达本人意愿；可选项不能伪装为必选项。只说明实际获取或保存的信息，不作无法兑现的保证。

- 在需要授权的时刻，说明用途和不授权的影响。协议勾选表达本人意愿；可选项不能伪装为必选项。只说明实际获取或保存的信息，不作无法兑现的保证。


来源：`projects/yixiaodou/library-content.js`，行 145。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#writing/writing-16)

### 国际化与可访问性

分类：文案

用完整消息模板表达句子，不拼接半句话；为长语言和数字变化预留空间。图标动作有可读名称，错误不只依靠颜色。

- 用完整消息模板表达句子，不拼接半句话；为长语言和数字变化预留空间。图标动作有可读名称，错误不只依靠颜色。


来源：`projects/yixiaodou/library-content.js`，行 151。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#writing/writing-17)

### 视觉基础

分类：视觉

字体、颜色、间距和圆角的统一取值。

- 文字层级：标题使用 18px Medium，次级标题 16px Medium，正文 14px Regular，辅助信息 12px Regular。默认行高 140%、字间距 0。
- 中英文字体：中文使用 MiSans，英文和数字使用 Google Sans Flex。混合文本按字符使用对应字体，避免整句切换字体。
- 中性色：正文与主要操作使用 90% 黑，次级正文 60% 黑，辅助信息 40% 黑，占位和不可用状态 30% 黑。边框与分割线使用 12% 黑，内容表面为白色。
- 语义色：分歧、风险、潜台词、机会各自使用固定颜色，并同时保留分类文字。业务标签的颜色不代替表单错误、警告或成功状态。
- 间距：6–12px 用于紧密关联的内容，16–24px 用于字段和内容分组。小弹窗标题到内容 28px、内容到操作区 44px；同一级内容保持一致。
- 圆角：圆角独立于间距设置。输入框 10px，会中内容表面与气泡 12px，登录弹窗及会后阅读卡片 20px，新建任务弹窗 32px。胶囊按钮与标签使用半圆端头。
- 图标：通用图标使用 Lucide。24px 图标线宽 1.75px，20px 为 1.5px，16px 为 1px；侧栏未选中时使用 1.25px，选中和按下时使用 1.5px。不同状态保持相同图形边界。
- 绿色项目图标：文件夹采用两层纯色填充，分别为 #A0C261 和 #D3EDBD。音纹使用 #7FA84E，侧栏 20px、操作栏 24px。图标不使用渐变。


来源：`projects/yixiaodou/library-content.js`，行 160。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#foundations)

### 文字层级

分类：视觉

标题使用 18px Medium，次级标题 16px Medium，正文 14px Regular，辅助信息 12px Regular。默认行高 140%、字间距 0。

- 标题使用 18px Medium，次级标题 16px Medium，正文 14px Regular，辅助信息 12px Regular。默认行高 140%、字间距 0。
- 18 / 16 / 14 / 12px


来源：`projects/yixiaodou/library-content.js`，行 164。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#foundations/foundations-1)

### 中英文字体

分类：视觉

中文使用 MiSans，英文和数字使用 Google Sans Flex。混合文本按字符使用对应字体，避免整句切换字体。

- 中文使用 MiSans，英文和数字使用 Google Sans Flex。混合文本按字符使用对应字体，避免整句切换字体。
- 会议记录 Meeting 08:52


来源：`projects/yixiaodou/library-content.js`，行 170。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#foundations/foundations-2)

### 中性色

分类：视觉

正文与主要操作使用 90% 黑，次级正文 60% 黑，辅助信息 40% 黑，占位和不可用状态 30% 黑。边框与分割线使用 12% 黑，内容表面为白色。

- 正文与主要操作使用 90% 黑，次级正文 60% 黑，辅助信息 40% 黑，占位和不可用状态 30% 黑。边框与分割线使用 12% 黑，内容表面为白色。
- 90 / 60 / 40 / 30 / 12% 黑与白色


来源：`projects/yixiaodou/library-content.js`，行 176。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#foundations/foundations-3)

### 语义色

分类：视觉

分歧、风险、潜台词、机会各自使用固定颜色，并同时保留分类文字。业务标签的颜色不代替表单错误、警告或成功状态。

- 分歧、风险、潜台词、机会各自使用固定颜色，并同时保留分类文字。业务标签的颜色不代替表单错误、警告或成功状态。
- 分歧 / 风险 / 潜台词 / 机会


来源：`projects/yixiaodou/library-content.js`，行 182。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#foundations/foundations-4)

### 间距

分类：视觉

6–12px 用于紧密关联的内容，16–24px 用于字段和内容分组。小弹窗标题到内容 28px、内容到操作区 44px；同一级内容保持一致。

- 6–12px 用于紧密关联的内容，16–24px 用于字段和内容分组。小弹窗标题到内容 28px、内容到操作区 44px；同一级内容保持一致。
- 小弹窗上、左、右 24px，底部 16px


来源：`projects/yixiaodou/library-content.js`，行 22。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#foundations/foundations-5)

### 圆角

分类：视觉

圆角独立于间距设置。输入框 10px，会中内容表面与气泡 12px，登录弹窗及会后阅读卡片 20px，新建任务弹窗 32px。胶囊按钮与标签使用半圆端头。

- 圆角独立于间距设置。输入框 10px，会中内容表面与气泡 12px，登录弹窗及会后阅读卡片 20px，新建任务弹窗 32px。胶囊按钮与标签使用半圆端头。
- 10 / 12 / 20 / 32px 与胶囊


来源：`projects/yixiaodou/library-content.js`，行 194。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#foundations/foundations-6)

### 图标

分类：视觉

通用图标使用 Lucide。24px 图标线宽 1.75px，20px 为 1.5px，16px 为 1px；侧栏未选中时使用 1.25px，选中和按下时使用 1.5px。不同状态保持相同图形边界。

- 通用图标使用 Lucide。24px 图标线宽 1.75px，20px 为 1.5px，16px 为 1px；侧栏未选中时使用 1.25px，选中和按下时使用 1.5px。不同状态保持相同图形边界。
- 24 / 20 / 16px


来源：`projects/yixiaodou/library-content.js`，行 200。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#foundations/foundations-7)

### 绿色项目图标

分类：视觉

文件夹采用两层纯色填充，分别为 #A0C261 和 #D3EDBD。音纹使用 #7FA84E，侧栏 20px、操作栏 24px。图标不使用渐变。

- 文件夹采用两层纯色填充，分别为 #A0C261 和 #D3EDBD。音纹使用 #7FA84E，侧栏 20px、操作栏 24px。图标不使用渐变。
- 绿色文件夹与音纹


来源：`projects/yixiaodou/library-content.js`，行 206。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#foundations/foundations-8)

### 导航与工具栏

分类：导航

固定信息位置，保持工作区的空间关系。

- 侧栏导航：200px展开、76px收起。主导航选中3%黑填充、1.5px/Medium，未选中1.25px/Regular。项目名与Icon共用展开热区；子项缩进28px、行高38px、行间0。任务组只保留一行灰色填充；子项选中时项目行不再填充，悬浮不新增填充。侧栏收起后任务不展开。
- 文档 Tab：在同一阅读区切换文档，使用文字型 Tab。字号16px、行高140%、字距0、间隔24px，无内边距。未选中为Regular、40%黑；选中为Medium、90%黑，不使用描边、填充或下划线。切换时保持尺寸和位置不变。
- 分析 Tab：提示、脑图、要点是三种不同的内容视图，与文档 Tab 共用文字样式：16px、140%行高、间隔24px。未选中为Regular、40%黑；选中为Medium、90%黑。切换时保持标签位置和间距稳定。
- 筛选 Tab：全部、分歧、风险、潜台词、机会用于筛选同一组提示。筛选只改变结果集合，不切换功能区域；选中项使用灰色胶囊填充。
- 录音工具栏：栏高88px、Padding上24/左右24/下32px，距内容10px。暂停/播放/麦克风24px，录音/停止32px；时间位置固定。


来源：`projects/yixiaodou/library-content.js`，行 215。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#navigation)

### 侧栏导航

分类：导航

200px展开、76px收起。主导航选中3%黑填充、1.5px/Medium，未选中1.25px/Regular。项目名与Icon共用展开热区；子项缩进28px、行高38px、行间0。任务组只保留一行灰色填充；子项选中时项目行不再填充，悬浮不新增填充。侧栏收起后任务不展开。

- 200px展开、76px收起。主导航选中3%黑填充、1.5px/Medium，未选中1.25px/Regular。项目名与Icon共用展开热区；子项缩进28px、行高38px、行间0。任务组只保留一行灰色填充；子项选中时项目行不再填充，悬浮不新增填充。侧栏收起后任务不展开。
- 录音时显示绿色音纹与“正在录音”；会后变为绿色文件夹，下含洽谈记录、会议纪要。移除按钮仅悬浮或键盘聚焦显示。


来源：`projects/yixiaodou/library-content.js`，行 219。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#navigation/navigation-1)

### 文档 Tab

分类：导航

在同一阅读区切换文档，使用文字型 Tab。字号16px、行高140%、字距0、间隔24px，无内边距。未选中为Regular、40%黑；选中为Medium、90%黑，不使用描边、填充或下划线。切换时保持尺寸和位置不变。

- 在同一阅读区切换文档，使用文字型 Tab。字号16px、行高140%、字距0、间隔24px，无内边距。未选中为Regular、40%黑；选中为Medium、90%黑，不使用描边、填充或下划线。切换时保持尺寸和位置不变。
- 会中切换材料汇总与会议记录；会后切换纪要、待办、时间轴。标签距正文24px，位置与顺序保持稳定。


来源：`projects/yixiaodou/library-content.js`，行 225。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#navigation/navigation-2)

### 分析 Tab

分类：导航

提示、脑图、要点是三种不同的内容视图，与文档 Tab 共用文字样式：16px、140%行高、间隔24px。未选中为Regular、40%黑；选中为Medium、90%黑。切换时保持标签位置和间距稳定。

- 提示、脑图、要点是三种不同的内容视图，与文档 Tab 共用文字样式：16px、140%行高、间隔24px。未选中为Regular、40%黑；选中为Medium、90%黑。切换时保持标签位置和间距稳定。
- 提示 / 脑图 / 要点


来源：`projects/yixiaodou/library-content.js`，行 231。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#navigation/navigation-3)

### 筛选 Tab

分类：导航

全部、分歧、风险、潜台词、机会用于筛选同一组提示。筛选只改变结果集合，不切换功能区域；选中项使用灰色胶囊填充。

- 全部、分歧、风险、潜台词、机会用于筛选同一组提示。筛选只改变结果集合，不切换功能区域；选中项使用灰色胶囊填充。
- 全部 / 分歧 / 风险 / 潜台词 / 机会


来源：`projects/yixiaodou/library-content.js`，行 237。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#navigation/navigation-4)

### 录音工具栏

分类：导航

栏高88px、Padding上24/左右24/下32px，距内容10px。暂停/播放/麦克风24px，录音/停止32px；时间位置固定。

- 栏高88px、Padding上24/左右24/下32px，距内容10px。暂停/播放/麦克风24px，录音/停止32px；时间位置固定。
- 点击静音后单独显示mic-off；暂停后同一位置变为播放图标。


来源：`projects/yixiaodou/library-content.js`，行 243。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#navigation/navigation-5)

### 基础组件

分类：操作

每个组件都定义用途、状态与业务示例。

- Button · 按钮：主/次/禁用状态共用尺寸。纯文字仅2字用10%字距，≥3字为0；16px、Padding8×18、Gap8。带图标按钮为0字距、20px图标、Gap4。
- Input · 输入框：使用共享字段结构和可读标签。输入、占位、聚焦、不可用状态一致；密码可显隐。
- Avatar · 身份：产品IP与AI头像相同；不同发言人使用不同形象，姓名必须伴随呈现。
- Chip · 标签：四类语义色并保留文字；46×20px、10px Medium。不能只靠颜色传达分类。
- Record Card · 记录卡片：缩略图表达记录内容，优先图片，其次纪要议题/结论，再摘要与标题。
- Switch / Selection · 选择：二元即时设置用开关；互斥集合用单选；多项选择才用复选框。每项标签也可点击。


来源：`projects/yixiaodou/library-content.js`，行 252。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#elements)

### Button · 按钮

分类：操作

主/次/禁用状态共用尺寸。纯文字仅2字用10%字距，≥3字为0；16px、Padding8×18、Gap8。带图标按钮为0字距、20px图标、Gap4。

- 主/次/禁用状态共用尺寸。纯文字仅2字用10%字距，≥3字为0；16px、Padding8×18、Gap8。带图标按钮为0字距、20px图标、Gap4。
- 首页“登录”与“准备会议”分别使用 short/long 变体；登录弹窗使用铺满表单宽度的 50px 高按钮。


来源：`projects/yixiaodou/library-content.js`，行 256。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#elements/elements-1)

### Input · 输入框

分类：输入

使用共享字段结构和可读标签。输入、占位、聚焦、不可用状态一致；密码可显隐。

- 使用共享字段结构和可读标签。输入、占位、聚焦、不可用状态一致；密码可显隐。
- 登录支持手机/邮箱；新建谈判显示项目名与字数；职位编辑可以直接打字。


来源：`projects/yixiaodou/library-content.js`，行 262。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#elements/elements-2)

### Avatar · 身份

分类：操作

产品IP与AI头像相同；不同发言人使用不同形象，姓名必须伴随呈现。

- 产品IP与AI头像相同；不同发言人使用不同形象，姓名必须伴随呈现。
- 林晓与Markus Weber使用独立像素头像，AI解读使用议小豆IP。


来源：`projects/yixiaodou/library-content.js`，行 268。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#elements/elements-3)

### Chip · 标签

分类：操作

四类语义色并保留文字；46×20px、10px Medium。不能只靠颜色传达分类。

- 四类语义色并保留文字；46×20px、10px Medium。不能只靠颜色传达分类。
- 橙红“风险”、黄色“分歧”、蓝色“潜台词”、绿色“机会”。


来源：`projects/yixiaodou/library-content.js`，行 274。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#elements/elements-4)

### Record Card · 记录卡片

分类：操作

缩略图表达记录内容，优先图片，其次纪要议题/结论，再摘要与标题。

- 缩略图表达记录内容，优先图片，其次纪要议题/结论，再摘要与标题。
- Nordlicht卡片直接显示年度框架纪要，未提供图片时不使用无关照片。


来源：`projects/yixiaodou/library-content.js`，行 280。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#elements/elements-5)

### Switch / Selection · 选择

分类：操作

二元即时设置用开关；互斥集合用单选；多项选择才用复选框。每项标签也可点击。

- 二元即时设置用开关；互斥集合用单选；多项选择才用复选框。每项标签也可点击。
- 麦克风设备单选，静音是开关；发言人立场只选“我方”或“对方”。


来源：`projects/yixiaodou/library-content.js`，行 286。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#elements/elements-6)

### 容器与弹窗

分类：容器

按任务的重要性和信息量选择承载方式。

- Dialog · 小弹窗：上、左、右内边距 24px，底部 16px。标题到内容固定 28px，内容到操作区固定 44px。标题 18px Medium，关闭图标 20px；操作按钮靠右。内容过长时在内容区滚动，标题和操作区保持可见。
- 新建谈判：宽 625px、圆角 32px，沿用小弹窗的内边距和 28px、44px 分组间距。字段标题 14px Medium，输入与连接项 14px Regular；项目名称与资料组间隔 16px，资料组内部间隔 12px。主要操作靠右。
- 登录弹窗：宽 458px，圆角 20px，内边距与主要分组间距 32px。输入框高 48px，16px Regular，字段间隔 16px，表单至操作区间隔 24px。“更多登录方式”上下各留 24px，两侧使用细分割线。登录与其他登录方式均使用等宽长按钮，铺满表单宽度，高 50px、圆角 10px。
- Popover · 上下文浮层：靠近触发对象，不改变工作区高度。仅保留一个实例，支持Escape、外侧点击与明确关闭。
- Menu / Picker · 菜单选择：列表展示可选项和当前值，避免把菜单误用为长篇阅读容器。
- Reading Surface · 阅读容器：会中记录/分析/聊天圆角12px；会后两栏圆角20px。左卡Padding16px 24px 0、Tab与正文Gap16px，正文独立滚动；4px滚动条与57px边缘渐变不遮挡固定控件。
- Sheet / Guide · 扩展模板：移动端多步任务可评估Sheet；首次引导聚焦单个任务，避免同时弹出多个引导。当前不作为已交付组件。


来源：`projects/yixiaodou/library-content.js`，行 295。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#containers)

### Dialog · 小弹窗

分类：容器

上、左、右内边距 24px，底部 16px。标题到内容固定 28px，内容到操作区固定 44px。标题 18px Medium，关闭图标 20px；操作按钮靠右。内容过长时在内容区滚动，标题和操作区保持可见。

- 上、左、右内边距 24px，底部 16px。标题到内容固定 28px，内容到操作区固定 44px。标题 18px Medium，关闭图标 20px；操作按钮靠右。内容过长时在内容区滚动，标题和操作区保持可见。
- “移动到”宽 560px、圆角 20px。未选中目标时“移动到此”不可用，选中后启用，按钮位置保持不变。


来源：`projects/yixiaodou/library-content.js`，行 299。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#containers/containers-1)

### 新建谈判

分类：容器

宽 625px、圆角 32px，沿用小弹窗的内边距和 28px、44px 分组间距。字段标题 14px Medium，输入与连接项 14px Regular；项目名称与资料组间隔 16px，资料组内部间隔 12px。主要操作靠右。

- 宽 625px、圆角 32px，沿用小弹窗的内边距和 28px、44px 分组间距。字段标题 14px Medium，输入与连接项 14px Regular；项目名称与资料组间隔 16px，资料组内部间隔 12px。主要操作靠右。
- 项目名称、资料组与准备会议


来源：`projects/yixiaodou/library-content.js`，行 305。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#containers/containers-2)

### 登录弹窗

分类：容器

宽 458px，圆角 20px，内边距与主要分组间距 32px。输入框高 48px，16px Regular，字段间隔 16px，表单至操作区间隔 24px。“更多登录方式”上下各留 24px，两侧使用细分割线。登录与其他登录方式均使用等宽长按钮，铺满表单宽度，高 50px、圆角 10px。

- 宽 458px，圆角 20px，内边距与主要分组间距 32px。输入框高 48px，16px Regular，字段间隔 16px，表单至操作区间隔 24px。“更多登录方式”上下各留 24px，两侧使用细分割线。登录与其他登录方式均使用等宽长按钮，铺满表单宽度，高 50px、圆角 10px。
- 登录弹窗结构与等宽长按钮


来源：`projects/yixiaodou/library-content.js`，行 311。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#containers/containers-3)

### Popover · 上下文浮层

分类：容器

靠近触发对象，不改变工作区高度。仅保留一个实例，支持Escape、外侧点击与明确关闭。

- 靠近触发对象，不改变工作区高度。仅保留一个实例，支持Escape、外侧点击与明确关闭。
- 提示栏收至最小时点击首条，在浮层中查看建议和来源，聊天高度不变。


来源：`projects/yixiaodou/library-content.js`，行 317。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#containers/containers-4)

### Menu / Picker · 菜单选择

分类：容器

列表展示可选项和当前值，避免把菜单误用为长篇阅读容器。

- 列表展示可选项和当前值，避免把菜单误用为长篇阅读容器。
- 发言人名称下拉选择已有身份并带出职位/立场；麦克风菜单显示当前设备。


来源：`projects/yixiaodou/library-content.js`，行 323。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#containers/containers-5)

### Reading Surface · 阅读容器

分类：容器

会中记录/分析/聊天圆角12px；会后两栏圆角20px。左卡Padding16px 24px 0、Tab与正文Gap16px，正文独立滚动；4px滚动条与57px边缘渐变不遮挡固定控件。

- 会中记录/分析/聊天圆角12px；会后两栏圆角20px。左卡Padding16px 24px 0、Tab与正文Gap16px，正文独立滚动；4px滚动条与57px边缘渐变不遮挡固定控件。
- 会后左侧纪要与右侧记录独立滚动；顶部标题、下载与文档标签保持位置，点击出处只定位右栏。


来源：`projects/yixiaodou/library-content.js`，行 329。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#containers/containers-6)

### Sheet / Guide · 扩展模板

分类：容器

移动端多步任务可评估Sheet；首次引导聚焦单个任务，避免同时弹出多个引导。当前不作为已交付组件。

- 移动端多步任务可评估Sheet；首次引导聚焦单个任务，避免同时弹出多个引导。当前不作为已交付组件。
- 后续如增加移动端录音导入，可复用当前字段规范再设计Sheet流程。


来源：`projects/yixiaodou/library-content.js`，行 335。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#containers/containers-7)

### 反馈与通知

分类：反馈

反馈足够明确，同时尽量不打断谈判与阅读。

- Toast · 简短反馈：仅在需要说明且页面无明显反馈时使用。短消息不占表单正文，高于弹窗遮罩。
- 状态内反馈：已经由按钮、Icon、声纹或内容变化表达的状态，不重复弹Toast，包括静音、取消静音、暂停、继续和演示状态切换。
- 进行中状态：未知耗时用不确定型动效，不编造百分比；暂停与失败要退出正常进行中状态。
- 需用户决策：重要后果需要明确操作入口，不能让Toast承载确认流程。标题问动作、正文说后果、按钮写动作；取消保持原状态。
- Snackbar / 通知栏：只有确实需要后续操作或跨页面提醒时才新增。不能把业务风险标签当作系统通知颜色。


来源：`projects/yixiaodou/library-content.js`，行 344。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#feedback)

### Toast · 简短反馈

分类：反馈

仅在需要说明且页面无明显反馈时使用。短消息不占表单正文，高于弹窗遮罩。

- 仅在需要说明且页面无明显反馈时使用。短消息不占表单正文，高于弹窗遮罩。
- 账号服务未连接、无法读取设备、提交错误使用Toast；未登录、空列表和列表加载失败保留在内容区，不用短暂Toast替代。


来源：`projects/yixiaodou/library-content.js`，行 348。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#feedback/feedback-1)

### 状态内反馈

分类：反馈

已经由按钮、Icon、声纹或内容变化表达的状态，不重复弹Toast，包括静音、取消静音、暂停、继续和演示状态切换。

- 已经由按钮、Icon、声纹或内容变化表达的状态，不重复弹Toast，包括静音、取消静音、暂停、继续和演示状态切换。
- 暂停→播放；静音→静音图标；发送后消息进入聊天并显示回复。


来源：`projects/yixiaodou/library-content.js`，行 354。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#feedback/feedback-2)

### 进行中状态

分类：反馈

未知耗时用不确定型动效，不编造百分比；暂停与失败要退出正常进行中状态。

- 未知耗时用不确定型动效，不编造百分比；暂停与失败要退出正常进行中状态。
- 会中提示“思考中”使用圆点与省略号；录制声纹和计时同步状态。


来源：`projects/yixiaodou/library-content.js`，行 360。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#feedback/feedback-3)

### 需用户决策

分类：反馈

重要后果需要明确操作入口，不能让Toast承载确认流程。标题问动作、正文说后果、按钮写动作；取消保持原状态。

- 重要后果需要明确操作入口，不能让Toast承载确认流程。标题问动作、正文说后果、按钮写动作；取消保持原状态。
- “结束录音？”与“结束后将生成会议纪要。”，按钮“取消 / 结束录音”；失败时解释原因并保留会议，不伪装保存完成。


来源：`projects/yixiaodou/library-content.js`，行 366。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#feedback/feedback-4)

### Snackbar / 通知栏

分类：反馈

只有确实需要后续操作或跨页面提醒时才新增。不能把业务风险标签当作系统通知颜色。

- 只有确实需要后续操作或跨页面提醒时才新增。不能把业务风险标签当作系统通知颜色。
- 可撤销的删除记录未来可用“已删除 · 撤销”，当前未实现撤销能力。


来源：`projects/yixiaodou/library-content.js`，行 372。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#feedback/feedback-5)

### 工作区规范

分类：业务模式

会中与会后的布局、内容边界和面板关系。

- 整体布局：顶部标题栏最小高 66px，内边距上下 12px、左右 24px，信息组间距 32px。标题栏与内容相隔 8px，双栏间隔 8px，左右内容顶部对齐。
- 阅读区域：正文随面板可用宽度伸展，标题与正文共用内容边界。会中表面圆角 12px，会后阅读卡片 20px。文档 Tab 与正文相隔 24px，固定标题和操作区不参与正文滚动。
- 提示条：以整个提示栏的宽度判断布局：小于 640px 时统一隐藏描述，标题自然换行；大于或等于 640px 时显示描述。左右内边距 24px，扣除 6px 列间距后，标题与描述各占一半。
- 聊天区域：聊天输入框保留在底部，消息气泡最大宽度为面板的 80%。收起高度在 82–142px 之间时，有效提交消息才恢复默认高度；正常状态保留用户调整的高度。
- 调整与收起：左右分栏通过分隔条调宽；会后会议记录收起时，右侧保留 16px 拉回热区。拖动把手在悬浮、聚焦和拖动时显示。窄屏改为上下排列，内容和操作仍可到达。


来源：`projects/yixiaodou/library-content.js`，行 381。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#workspace)

### 整体布局

分类：业务模式

顶部标题栏最小高 66px，内边距上下 12px、左右 24px，信息组间距 32px。标题栏与内容相隔 8px，双栏间隔 8px，左右内容顶部对齐。

- 顶部标题栏最小高 66px，内边距上下 12px、左右 24px，信息组间距 32px。标题栏与内容相隔 8px，双栏间隔 8px，左右内容顶部对齐。
- 标题栏与双栏内容


来源：`projects/yixiaodou/library-content.js`，行 385。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#workspace/workspace-1)

### 阅读区域

分类：业务模式

正文随面板可用宽度伸展，标题与正文共用内容边界。会中表面圆角 12px，会后阅读卡片 20px。文档 Tab 与正文相隔 24px，固定标题和操作区不参与正文滚动。

- 正文随面板可用宽度伸展，标题与正文共用内容边界。会中表面圆角 12px，会后阅读卡片 20px。文档 Tab 与正文相隔 24px，固定标题和操作区不参与正文滚动。
- 会后纪要与会议记录


来源：`projects/yixiaodou/library-content.js`，行 391。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#workspace/workspace-2)

### 提示条

分类：业务模式

以整个提示栏的宽度判断布局：小于 640px 时统一隐藏描述，标题自然换行；大于或等于 640px 时显示描述。左右内边距 24px，扣除 6px 列间距后，标题与描述各占一半。

- 以整个提示栏的宽度判断布局：小于 640px 时统一隐藏描述，标题自然换行；大于或等于 640px 时显示描述。左右内边距 24px，扣除 6px 列间距后，标题与描述各占一半。
- 宽栏两列，窄栏只保留标题


来源：`projects/yixiaodou/library-content.js`，行 397。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#workspace/workspace-3)

### 聊天区域

分类：业务模式

聊天输入框保留在底部，消息气泡最大宽度为面板的 80%。收起高度在 82–142px 之间时，有效提交消息才恢复默认高度；正常状态保留用户调整的高度。

- 聊天输入框保留在底部，消息气泡最大宽度为面板的 80%。收起高度在 82–142px 之间时，有效提交消息才恢复默认高度；正常状态保留用户调整的高度。
- 问题、回复与固定输入框


来源：`projects/yixiaodou/library-content.js`，行 403。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#workspace/workspace-4)

### 调整与收起

分类：业务模式

左右分栏通过分隔条调宽；会后会议记录收起时，右侧保留 16px 拉回热区。拖动把手在悬浮、聚焦和拖动时显示。窄屏改为上下排列，内容和操作仍可到达。

- 左右分栏通过分隔条调宽；会后会议记录收起时，右侧保留 16px 拉回热区。拖动把手在悬浮、聚焦和拖动时显示。窄屏改为上下排列，内容和操作仍可到达。
- 阅读分栏与拖动边界


来源：`projects/yixiaodou/library-content.js`，行 409。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#workspace/workspace-5)

### 业务交互模式

分类：业务模式

按会前、会中、会后三个阶段组织完整任务。

- 会前 · 创建与准备：新建项目后才出现工作区入口；项目名、资料和对象信息保留在当前工作区；持久化由实际服务负责。会前提示为空。
- 会中 · 实时处理：会中与会后共用全宽标题栏：最小高66px、Padding12px 24px、分组Gap32px；标题下方8px，左右内容顶部对齐、栏间8px。会中记录与分析表面圆角12px。
- 聊天 · 不丢上下文：输入框保持挂载、保留草稿。只有有效提交时，82–142px的收起聊天恢复默认高度。
- 身份 · 渐进补全：初始只展示姓名；悬浮出现编辑，编辑后才展示职位和立场。隐藏编辑Icon不预留空位。
- 会后 · 来源与结果：延续会中全宽标题栏与8px双栏间隔；左侧纪要/待办/时间轴、右侧记录，卡片圆角20px。下载包含转录文本、会议纪要、会议音频；查找浮层在搜索Icon下方，定位高亮并支持上/下一个。
- 卡片开合 · 连续与稳定：保留同一组节点，只裁切/移动必要内容。单条提示标题不随详情开合跳动。


来源：`projects/yixiaodou/library-content.js`，行 418。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#patterns)

### 会前 · 创建与准备

分类：业务模式

新建项目后才出现工作区入口；项目名、资料和对象信息保留在当前工作区；持久化由实际服务负责。会前提示为空。

- 新建项目后才出现工作区入口；项目名、资料和对象信息保留在当前工作区；持久化由实际服务负责。会前提示为空。
- 洽谈桌助手 → 新建谈判 → 关联资料 → 准备会议 → 材料汇总。


来源：`projects/yixiaodou/library-content.js`，行 422。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#patterns/patterns-1)

### 会中 · 实时处理

分类：业务模式

会中与会后共用全宽标题栏：最小高66px、Padding12px 24px、分组Gap32px；标题下方8px，左右内容顶部对齐、栏间8px。会中记录与分析表面圆角12px。

- 会中与会后共用全宽标题栏：最小高66px、Padding12px 24px、分组Gap32px；标题下方8px，左右内容顶部对齐、栏间8px。会中记录与分析表面圆角12px。
- Markus的发言追加到左侧记录，新风险进入右侧提示。切换文档或暂停录音，标题和双栏位置保持稳定。


来源：`projects/yixiaodou/library-content.js`，行 428。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#patterns/patterns-2)

### 聊天 · 不丢上下文

分类：业务模式

输入框保持挂载、保留草稿。只有有效提交时，82–142px的收起聊天恢复默认高度。

- 输入框保持挂载、保留草稿。只有有效提交时，82–142px的收起聊天恢复默认高度。
- 收起后输入“交期有什么风险？”并按Enter，聊天恢复以展示回复。


来源：`projects/yixiaodou/library-content.js`，行 434。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#patterns/patterns-3)

### 身份 · 渐进补全

分类：业务模式

初始只展示姓名；悬浮出现编辑，编辑后才展示职位和立场。隐藏编辑Icon不预留空位。

- 初始只展示姓名；悬浮出现编辑，编辑后才展示职位和立场。隐藏编辑Icon不预留空位。
- 选择Markus Weber后带出采购总监/对方；也允许输入新姓名与职位。


来源：`projects/yixiaodou/library-content.js`，行 440。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#patterns/patterns-4)

### 会后 · 来源与结果

分类：业务模式

延续会中全宽标题栏与8px双栏间隔；左侧纪要/待办/时间轴、右侧记录，卡片圆角20px。下载包含转录文本、会议纪要、会议音频；查找浮层在搜索Icon下方，定位高亮并支持上/下一个。

- 延续会中全宽标题栏与8px双栏间隔；左侧纪要/待办/时间轴、右侧记录，卡片圆角20px。下载包含转录文本、会议纪要、会议音频；查找浮层在搜索Icon下方，定位高亮并支持上/下一个。
- 389欧元的出处直接定位右栏记录，保留左侧纪要位置。Enter/Shift+Enter切换查找结果，Esc或外侧点击关闭；没有真实音频时使用Toast反馈。


来源：`projects/yixiaodou/library-content.js`，行 446。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#patterns/patterns-5)

### 卡片开合 · 连续与稳定

分类：业务模式

保留同一组节点，只裁切/移动必要内容。单条提示标题不随详情开合跳动。

- 保留同一组节点，只裁切/移动必要内容。单条提示标题不随详情开合跳动。
- 脑图先压缩二级节点，要点先隐藏说明，再留下最新条目。


来源：`projects/yixiaodou/library-content.js`，行 452。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#patterns/patterns-6)

### 适配与可访问性

分类：视觉

以实际窗口和内容容器为准，避免按显示器像素整体放大。

- 窗口与宽屏：1440设计基准；普通比例铺满至5K/HiDPI；只有超宽按21:9可用区域留白。
- 窄屏与重排：≤1100侧栏收为图标栏；≤900工作区上下排列；≤600首页入口单列。保留动作可达。
- 文本与截断：可操作标题不能被不可见热区遮挡。提示栏<640只显示标题；≥640两列单行省略。
- 键盘与焦点：图标提供可读名称；选中、展开状态有语义。浮层支持Escape，关闭后返回触发点；分隔条支持键盘。
- 减少动态效果：尊重prefers-reduced-motion，保留状态意义，直接切到终态；连续声纹停止波动。
- 对比度与缩放验收：灰色按信息重要性使用；必要内容不能只用极浅灰。检查200%缩放、长姓名和无障碍可读名称。


来源：`projects/yixiaodou/library-content.js`，行 461。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#adaptation)

### 窗口与宽屏

分类：视觉

1440设计基准；普通比例铺满至5K/HiDPI；只有超宽按21:9可用区域留白。

- 1440设计基准；普通比例铺满至5K/HiDPI；只有超宽按21:9可用区域留白。
- 5120×2880与2560×1440@2x均铺满；5120×1440按超宽规则居中。


来源：`projects/yixiaodou/library-content.js`，行 465。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#adaptation/adaptation-1)

### 窄屏与重排

分类：视觉

≤1100侧栏收为图标栏；≤900工作区上下排列；≤600首页入口单列。保留动作可达。

- ≤1100侧栏收为图标栏；≤900工作区上下排列；≤600首页入口单列。保留动作可达。
- 手机宽度下聊天不能强撑420px，弹窗限制可用宽高并允许滚动。


来源：`projects/yixiaodou/library-content.js`，行 471。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#adaptation/adaptation-2)

### 文本与截断

分类：视觉

可操作标题不能被不可见热区遮挡。提示栏<640只显示标题；≥640两列单行省略。

- 可操作标题不能被不可见热区遮挡。提示栏<640只显示标题；≥640两列单行省略。
- 窄提示栏中长风险标题自然换行；宽栏描述统一对齐。


来源：`projects/yixiaodou/library-content.js`，行 477。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#adaptation/adaptation-3)

### 键盘与焦点

分类：视觉

图标提供可读名称；选中、展开状态有语义。浮层支持Escape，关闭后返回触发点；分隔条支持键盘。

- 图标提供可读名称；选中、展开状态有语义。浮层支持Escape，关闭后返回触发点；分隔条支持键盘。
- 键盘Tab聚焦提示栏收起按钮；方向键调整分栏，Home/End到边界。


来源：`projects/yixiaodou/library-content.js`，行 483。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#adaptation/adaptation-4)

### 减少动态效果

分类：视觉

尊重prefers-reduced-motion，保留状态意义，直接切到终态；连续声纹停止波动。

- 尊重prefers-reduced-motion，保留状态意义，直接切到终态；连续声纹停止波动。
- 聊天仍会恢复高度，但不播放420ms动画；滚动边缘仍正确显示。


来源：`projects/yixiaodou/library-content.js`，行 489。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#adaptation/adaptation-5)

### 对比度与缩放验收

分类：视觉

灰色按信息重要性使用；必要内容不能只用极浅灰。检查200%缩放、长姓名和无障碍可读名称。

- 灰色按信息重要性使用；必要内容不能只用极浅灰。检查200%缩放、长姓名和无障碍可读名称。
- 时间戳、禁用按钮与辅助提示要区分；颜色标签始终伴随分类文字。


来源：`projects/yixiaodou/library-content.js`，行 495。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#adaptation/adaptation-6)

### 国际化与内容格式

分类：文案

会议内容可以多语言，界面规则必须保持可读、准确。

- 字体分配：中文MiSans，所有英文与数字Google Sans Flex；混合句按字符回退。默认行高140%、字距0。
- 原文与译文：会议记录保留原文/译文层级，译文为次要文本；说话人、时间戳与段落对应。
- 完整消息模板：新增多语言文案使用完整句子与命名变量，不拼接半句话；单复数、日期和单位按语言处理。
- 长文本与业务术语：预留德语长词、英文姓名和多位数字空间；保留IRIS、UIC 541-3等业务术语。
- 范围说明：当前翻译语言仅支持中文，录音工具栏显示静态“中文”标签，不显示箭头或切换入口。其他翻译语言支持后再开放选择。


来源：`projects/yixiaodou/library-content.js`，行 504。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#localization)

### 字体分配

分类：文案

中文MiSans，所有英文与数字Google Sans Flex；混合句按字符回退。默认行高140%、字距0。

- 中文MiSans，所有英文与数字Google Sans Flex；混合句按字符回退。默认行高140%、字距0。
- “Nordlicht 年度框架 · 389 欧元”中英文和数字使用Google Sans Flex。


来源：`projects/yixiaodou/library-content.js`，行 508。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#localization/localization-1)

### 原文与译文

分类：文案

会议记录保留原文/译文层级，译文为次要文本；说话人、时间戳与段落对应。

- 会议记录保留原文/译文层级，译文为次要文本；说话人、时间戳与段落对应。
- 林晓的中文发言和下方英文翻译属于同一个发言条目。


来源：`projects/yixiaodou/library-content.js`，行 514。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#localization/localization-2)

### 完整消息模板

分类：文案

新增多语言文案使用完整句子与命名变量，不拼接半句话；单复数、日期和单位按语言处理。

- 新增多语言文案使用完整句子与命名变量，不拼接半句话；单复数、日期和单位按语言处理。
- “已上传 {count} 份资料”作为完整模板；不要拼接“已上传”+数量+“份”。


来源：`projects/yixiaodou/library-content.js`，行 520。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#localization/localization-3)

### 长文本与业务术语

分类：文案

预留德语长词、英文姓名和多位数字空间；保留IRIS、UIC 541-3等业务术语。

- 预留德语长词、英文姓名和多位数字空间；保留IRIS、UIC 541-3等业务术语。
- Dr. Anna Kowalski允许完整显示/合理换行；不要将认证名称缩写成不可辨识符号。


来源：`projects/yixiaodou/library-content.js`，行 526。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#localization/localization-4)

### 范围说明

分类：文案

当前翻译语言仅支持中文，录音工具栏显示静态“中文”标签，不显示箭头或切换入口。其他翻译语言支持后再开放选择。

- 当前翻译语言仅支持中文，录音工具栏显示静态“中文”标签，不显示箭头或切换入口。其他翻译语言支持后再开放选择。


来源：`projects/yixiaodou/library-content.js`，行 532。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#localization/localization-5)

### 设计决策速查

分类：业务模式

先确定用户任务，再选组件与反馈方式。

- 短提示还是弹窗？：无后续操作、不会阻断任务 → Toast；必须决定下一步 → Dialog。已有可见状态 → 不再叠加提示。
- Tab还是筛选？：切换不同内容类型 → Tab；缩小同一集合 → 筛选。
- 原位展开还是浮层？：空间充足 → 原条目下展开；提示栏已最小化 → 独立Popover，不改变上下栏高度。
- 间距还是圆角？：间距负责布局与分组，圆角负责表面边缘。分别选择token，不能按“xl”猜数值。
- 统一设计基准：以议小豆统一设计规范为准，保持字体、颜色、间距与动效参数一致。


来源：`projects/yixiaodou/library-content.js`，行 541。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#decisions)

### 短提示还是弹窗？

分类：业务模式

无后续操作、不会阻断任务 → Toast；必须决定下一步 → Dialog。已有可见状态 → 不再叠加提示。

- 无后续操作、不会阻断任务 → Toast；必须决定下一步 → Dialog。已有可见状态 → 不再叠加提示。
- 设备切换失败用Toast；结束录音用确认弹窗；暂停不弹Toast。


来源：`projects/yixiaodou/library-content.js`，行 545。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#decisions/decisions-1)

### Tab还是筛选？

分类：业务模式

切换不同内容类型 → Tab；缩小同一集合 → 筛选。

- 切换不同内容类型 → Tab；缩小同一集合 → 筛选。
- 提示/脑图/要点是Tab；风险/机会是筛选。


来源：`projects/yixiaodou/library-content.js`，行 551。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#decisions/decisions-2)

### 原位展开还是浮层？

分类：业务模式

空间充足 → 原条目下展开；提示栏已最小化 → 独立Popover，不改变上下栏高度。

- 空间充足 → 原条目下展开；提示栏已最小化 → 独立Popover，不改变上下栏高度。
- 查看让步规则和06:54来源，不让整张聊天卡突然变矮。


来源：`projects/yixiaodou/library-content.js`，行 557。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#decisions/decisions-3)

### 间距还是圆角？

分类：业务模式

间距负责布局与分组，圆角负责表面边缘。分别选择token，不能按“xl”猜数值。

- 间距负责布局与分组，圆角负责表面边缘。分别选择token，不能按“xl”猜数值。
- 小弹窗上、左、右 24px，底部 16px；“移动到”圆角 20px，新建谈判圆角 32px。


来源：`projects/yixiaodou/library-content.js`，行 563。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#decisions/decisions-4)

### 统一设计基准

分类：业务模式

以议小豆统一设计规范为准，保持字体、颜色、间距与动效参数一致。

- 以议小豆统一设计规范为准，保持字体、颜色、间距与动效参数一致。
- 保留我们的MiSans/Google Sans Flex、实际6/10/12px间距和420ms工作区动效。


来源：`projects/yixiaodou/library-content.js`，行 569。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#decisions/decisions-5)

### 空状态

分类：反馈

说明当前状态和下一步，让没有数据的界面也有明确的方向

- 文案：当前状态，下一步行动：文本水平居中，仅用中文逗号连接，不使用句号，不添加重复标题或装饰性大图标
- 位置：居中 / 上方 1/3：以扣除标题、Tab、筛选和输入框后的可用空白区为准，高度 > 宽度 × 1.35 时整组内容中心在上方 1/3，其余在中央，紧凑菜单始终居中
- 字体与颜色：12px / 400 / 140% / 40% 黑：中文 MiSans，英文和数字 Google Sans Flex，字间距 0，行高由完整行框承担，不用底部 Padding 模拟
- 间距：文字与按钮 12px，左右安全留白 16px：内容最大宽 360px，文字自然换行，按钮内边距上下 6px、左右 16px，基础最小高 48px，紧凑容器 80px，有动作时至少 112px
- 圆角与边框：动作按钮 999px 圆角，1px / 12% 黑边框：空状态自身不增加卡片或边框，沿用所在容器的圆角，圆角与间距分别设置
- 状态区分：未登录 / 加载中 / 请求失败 / 无数据 / 无匹配：只在请求成功且集合为空时显示无数据，失败保留重试，加载和处理中说明等待，不编造进度或生成结果
- 操作入口：保留与当前状态对应的一个主要行动：Front 未登录页使用空状态中的登录入口，暂不重复显示顶部登录、注册，注册保留在登录弹窗内，关闭弹窗后焦点回到入口
- 更新与反馈：首次内容到达即退出空状态：调整面板或窗口尺寸后重算位置，已有内容不因加载而清空，暂停和静音通过 Icon 与必要的空态文案表达，不再重复弹 Toast


来源：`projects/yixiaodou/library-content.js`，行 3。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#empty-states)

### 空状态 · 文案

分类：反馈

当前状态，下一步行动

- 当前状态，下一步行动
- 文本水平居中，仅用中文逗号连接，不使用句号，不添加重复标题或装饰性大图标

- `文案`：当前状态，下一步行动（文本水平居中，仅用中文逗号连接，不使用句号，不添加重复标题或装饰性大图标）

来源：`projects/yixiaodou/library-content.js`，行 7。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#empty-states/empty-rule-1)

### 空状态 · 位置

分类：反馈

居中 / 上方 1/3

- 居中 / 上方 1/3
- 以扣除标题、Tab、筛选和输入框后的可用空白区为准，高度 > 宽度 × 1.35 时整组内容中心在上方 1/3，其余在中央，紧凑菜单始终居中

- `位置`：居中 / 上方 1/3（以扣除标题、Tab、筛选和输入框后的可用空白区为准，高度 > 宽度 × 1.35 时整组内容中心在上方 1/3，其余在中央，紧凑菜单始终居中）

来源：`projects/yixiaodou/library-content.js`，行 12。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#empty-states/empty-rule-2)

### 空状态 · 字体与颜色

分类：反馈

12px / 400 / 140% / 40% 黑

- 12px / 400 / 140% / 40% 黑
- 中文 MiSans，英文和数字 Google Sans Flex，字间距 0，行高由完整行框承担，不用底部 Padding 模拟

- `字体与颜色`：12px / 400 / 140% / 40% 黑（中文 MiSans，英文和数字 Google Sans Flex，字间距 0，行高由完整行框承担，不用底部 Padding 模拟）

来源：`projects/yixiaodou/library-content.js`，行 17。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#empty-states/empty-rule-3)

### 空状态 · 间距

分类：反馈

文字与按钮 12px，左右安全留白 16px

- 文字与按钮 12px，左右安全留白 16px
- 内容最大宽 360px，文字自然换行，按钮内边距上下 6px、左右 16px，基础最小高 48px，紧凑容器 80px，有动作时至少 112px

- `间距`：文字与按钮 12px，左右安全留白 16px（内容最大宽 360px，文字自然换行，按钮内边距上下 6px、左右 16px，基础最小高 48px，紧凑容器 80px，有动作时至少 112px）

来源：`projects/yixiaodou/library-content.js`，行 22。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#empty-states/empty-rule-4)

### 空状态 · 圆角与边框

分类：反馈

动作按钮 999px 圆角，1px / 12% 黑边框

- 动作按钮 999px 圆角，1px / 12% 黑边框
- 空状态自身不增加卡片或边框，沿用所在容器的圆角，圆角与间距分别设置

- `圆角与边框`：动作按钮 999px 圆角，1px / 12% 黑边框（空状态自身不增加卡片或边框，沿用所在容器的圆角，圆角与间距分别设置）

来源：`projects/yixiaodou/library-content.js`，行 27。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#empty-states/empty-rule-5)

### 空状态 · 状态区分

分类：反馈

未登录 / 加载中 / 请求失败 / 无数据 / 无匹配

- 未登录 / 加载中 / 请求失败 / 无数据 / 无匹配
- 只在请求成功且集合为空时显示无数据，失败保留重试，加载和处理中说明等待，不编造进度或生成结果

- `状态区分`：未登录 / 加载中 / 请求失败 / 无数据 / 无匹配（只在请求成功且集合为空时显示无数据，失败保留重试，加载和处理中说明等待，不编造进度或生成结果）

来源：`projects/yixiaodou/library-content.js`，行 32。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#empty-states/empty-rule-6)

### 空状态 · 操作入口

分类：反馈

保留与当前状态对应的一个主要行动

- 保留与当前状态对应的一个主要行动
- Front 未登录页使用空状态中的登录入口，暂不重复显示顶部登录、注册，注册保留在登录弹窗内，关闭弹窗后焦点回到入口

- `操作入口`：保留与当前状态对应的一个主要行动（Front 未登录页使用空状态中的登录入口，暂不重复显示顶部登录、注册，注册保留在登录弹窗内，关闭弹窗后焦点回到入口）

来源：`projects/yixiaodou/library-content.js`，行 37。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#empty-states/empty-rule-7)

### 空状态 · 更新与反馈

分类：反馈

首次内容到达即退出空状态

- 首次内容到达即退出空状态
- 调整面板或窗口尺寸后重算位置，已有内容不因加载而清空，暂停和静音通过 Icon 与必要的空态文案表达，不再重复弹 Toast

- `更新与反馈`：首次内容到达即退出空状态（调整面板或窗口尺寸后重算位置，已有内容不因加载而清空，暂停和静音通过 Icon 与必要的空态文案表达，不再重复弹 Toast）

来源：`projects/yixiaodou/library-content.js`，行 42。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#empty-states/empty-rule-8)

### 先区分状态

分类：反馈

请求成功但列表为空，才显示无数据。正在加载和加载失败使用各自的文案，不以空列表掩盖失败。

- 请求成功但列表为空，才显示无数据。正在加载和加载失败使用各自的文案，不以空列表掩盖失败。


来源：`projects/yixiaodou/library.js`，行 11。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#empty-states/empty-states-1)

### 一个有用的下一步

分类：反馈

保留与当前状态直接相关的一个操作。不需要操作时，只展示简短状态。

- 保留与当前状态直接相关的一个操作。不需要操作时，只展示简短状态。


来源：`projects/yixiaodou/library.js`，行 11。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#empty-states/empty-states-2)

### 位置与留白

分类：反馈

以标题、Tab、筛选和输入框之外的可用空间为准。普通容器居中，高度大于宽度 1.35 倍的空白区靠上方三分之一。

- 以标题、Tab、筛选和输入框之外的可用空间为准。普通容器居中，高度大于宽度 1.35 倍的空白区靠上方三分之一。


来源：`projects/yixiaodou/library.js`，行 11。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#empty-states/empty-states-3)

### 文字与动作样式

分类：反馈

12px Regular、140% 行高、40% 黑色。文字与按钮相隔12px，左右至少16px。

- 12px Regular、140% 行高、40% 黑色。文字与按钮相隔12px，左右至少16px。


来源：`projects/yixiaodou/library.js`，行 11。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#empty-states/empty-states-4)

### 有内容后及时退出

分类：反馈

第一条内容到达后撤下空状态。已有内容不因后台刷新而清空。

- 第一条内容到达后撤下空状态。已有内容不因后台刷新而清空。


来源：`projects/yixiaodou/library.js`，行 11。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#empty-states/empty-states-5)

### 动效与交互

分类：动效

保留原有13个可运行实例、重置、分类与代码复制。

- 按钮状态：悬浮、按下、提交中与不可用状态。
- 输入与字数：输入项目名，字数同步更新，最多 15 字。
- 文档切换：切换材料汇总与会议记录，标签宽度保持稳定。
- 密码错误反馈：提交后提示密码错误，修改输入即可清除。
- 短滚动条：滚轮、拖动与键盘控制同一阅读区域。
- 侧栏收起与展开：释放的空间交给右侧，维持工作区的位置关系。
- 提示收起与建议展开：顶部固定，列表向上收起；点击建议查看详情。
- 脑图层级收缩：二级内容逐步收起，主要节点的关系保持连续。
- 要点连续收缩：拖动下沿调整高度，说明和旧条目随空间连续收起。
- 聊天拖拽与发送恢复：底部固定，拖动上沿调整高度；收起后发送消息恢复默认高度。
- 对话气泡弹性生长：用户气泡弹入，思考文字流动，回复随文字浮现平滑长高。
- 录音波形、暂停与静音：波形同步起伏，暂停冻结；静音时收平为一排圆点。
- 阅读边缘渐变：随实际滚动边界显示上下遮挡，告诉人还有内容。


来源：`projects/yixiaodou/library-content.js`，行 完整文件。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#motion)

### 按钮状态

分类：动效

悬浮、按下、提交中与不可用状态。

- 悬浮、按下、提交中与不可用状态。
- 默认 → 提交中 → 恢复
- 按钮尺寸保持不变。

- `时长`：160ms（按钮状态）
- `曲线 / 驱动`：ease-in-out（按钮尺寸保持不变。）

来源：`projects/yixiaodou/library-interaction-demos.js`，行 1。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#motion/buttons)

### 输入与字数

分类：动效

输入项目名，字数同步更新，最多 15 字。

- 输入项目名，字数同步更新，最多 15 字。
- 输入 → 达到上限 → 修改
- 字数占位固定。

- `时长`：即时（输入与字数）
- `曲线 / 驱动`：none（字数占位固定。）

来源：`projects/yixiaodou/library-interaction-demos.js`，行 1。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#motion/input)

### 文档切换

分类：动效

切换材料汇总与会议记录，标签宽度保持稳定。

- 切换材料汇总与会议记录，标签宽度保持稳定。
- 材料汇总 → 会议记录
- 字距、标签位置与正文起点保持不变。

- `时长`：160ms（文档切换）
- `曲线 / 驱动`：ease-in-out（字距、标签位置与正文起点保持不变。）

来源：`projects/yixiaodou/library-interaction-demos.js`，行 1。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#motion/tabs)

### 密码错误反馈

分类：动效

提交后提示密码错误，修改输入即可清除。

- 提交后提示密码错误，修改输入即可清除。
- 提交 → 错误与抖动 → 再次输入
- 保留输入值和字段位置。

- `时长`：320ms（密码错误反馈）
- `曲线 / 驱动`：ease-in-out（保留输入值和字段位置。）

来源：`projects/yixiaodou/ui-auth.js`，行 1。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#motion/password-error)

### 短滚动条

分类：动效

滚轮、拖动与键盘控制同一阅读区域。

- 滚轮、拖动与键盘控制同一阅读区域。
- 滚动 → 拖动 → Home / End
- 4px 可见宽度与 12px 操作热区。

- `时长`：即时（短滚动条）
- `曲线 / 驱动`：none（4px 可见宽度与 12px 操作热区。）

来源：`projects/yixiaodou/transcript-scrollbar.js`，行 1。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#motion/scrollbar)

### 侧栏收起与展开

分类：动效

释放的空间交给右侧，维持工作区的位置关系。

- 释放的空间交给右侧，维持工作区的位置关系。
- 展开侧栏 → 收起 → 再展开
- 导航与当前项目保留；隐藏文字不占多余空间。

- `时长`：240ms（侧栏收起与展开）
- `曲线 / 驱动`：ease-in-out（导航与当前项目保留；隐藏文字不占多余空间。）

来源：`projects/yixiaodou/library-motion-demos.js`，行 1。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#motion/sidebar)

### 提示收起与建议展开

分类：动效

顶部固定，列表向上收起；点击建议查看详情。

- 顶部固定，列表向上收起；点击建议查看详情。
- 展开建议 → 收起列表 → 单条浮层
- 同一组文字节点；不缩放标题、不重排条目。

- `时长`：420ms（提示收起与建议展开）
- `曲线 / 驱动`：ease-in-out（同一组文字节点；不缩放标题、不重排条目。）

来源：`projects/yixiaodou/library-layout-demos.js`，行 1。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#motion/hints)

### 脑图层级收缩

分类：动效

二级内容逐步收起，主要节点的关系保持连续。

- 二级内容逐步收起，主要节点的关系保持连续。
- 完整脑图 → 主节点状态 → 恢复
- 首个主节点位置稳定，结构化数据持续保留。

- `时长`：420ms（脑图层级收缩）
- `曲线 / 驱动`：height-driven（首个主节点位置稳定，结构化数据持续保留。）

来源：`projects/yixiaodou/library-motion-demos.js`，行 1。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#motion/mind)

### 要点连续收缩

分类：动效

拖动下沿调整高度，说明和旧条目随空间连续收起。

- 拖动下沿调整高度，说明和旧条目随空间连续收起。
- 拖动下沿 → 说明淡出 → 保留最新要点
- 最新条目的时间、圆点、标题和背景保持同一身份。

- `时长`：随拖动（要点连续收缩）
- `曲线 / 驱动`：height-driven（最新条目的时间、圆点、标题和背景保持同一身份。）

来源：`projects/yixiaodou/notes-motion.js`，行 1。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#motion/points)

### 聊天拖拽与发送恢复

分类：动效

底部固定，拖动上沿调整高度；收起后发送消息恢复默认高度。

- 底部固定，拖动上沿调整高度；收起后发送消息恢复默认高度。
- 向下拖动 → 发送问题 → 恢复高度
- 只有成功提交才展开，保留焦点、草稿规则和上下文。

- `时长`：420ms（聊天拖拽与发送恢复）
- `曲线 / 驱动`：ease-in-out（只有成功提交才展开，保留焦点、草稿规则和上下文。）

来源：`projects/yixiaodou/library-chat-demos.js`，行 1。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#motion/chat)

### 对话气泡弹性生长

分类：动效

用户气泡弹入，思考文字流动，回复随文字浮现平滑长高。

- 用户气泡弹入，思考文字流动，回复随文字浮现平滑长高。
- 发送消息 → 思考 → 回复展开
- 文字与气泡共用同一组弹性变化。

- `时长`：spring（对话气泡弹性生长）
- `曲线 / 驱动`：spring（文字与气泡共用同一组弹性变化。）

来源：`projects/yixiaodou/library-chat-runtime.js`，行 1。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#motion/bubble)

### 录音波形、暂停与静音

分类：动效

波形同步起伏，暂停冻结；静音时收平为一排圆点。

- 波形同步起伏，暂停冻结；静音时收平为一排圆点。
- 录音 → 暂停 → 继续 → 静音
- 保留20/24px尺寸与统一绿色，时钟与相位一致。

- `时长`：720ms（录音波形、暂停与静音）
- `曲线 / 驱动`：shared timeline（保留20/24px尺寸与统一绿色，时钟与相位一致。）

来源：`projects/yixiaodou/recording-wave.js`，行 1。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#motion/recording)

### 阅读边缘渐变

分类：动效

随实际滚动边界显示上下遮挡，告诉人还有内容。

- 随实际滚动边界显示上下遮挡，告诉人还有内容。
- 顶部 → 中间 → 底部
- 固定抬头不遮挡，渐变不拦截操作。

- `时长`：160ms（阅读边缘渐变）
- `曲线 / 驱动`：ease-in-out（固定抬头不遮挡，渐变不拦截操作。）

来源：`projects/yixiaodou/library-motion-demos.js`，行 1。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#motion/reading)

### 资源清单

分类：视觉

基础组件、字体、图标与交互模块清单。

- 按钮、输入、Tab、登录、图标、头像、导航、发言人、提示、录音控件。


来源：`projects/yixiaodou/ui-kit.html`，行 21–23。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#inventory)

### 近期更新

分类：业务模式

视觉基础、工作区与弹窗、交互实例的现行版本记录。

- 保留原2026-12-03版本记录，未将新站迁移日期写成产品设计更新时间。


来源：`projects/yixiaodou/library.js`，行 19。

[操作实例](https://hotcatty.github.io/hotcat-design-system/projects/yixiaodou/ui-kit.html?embed=1#updates)

## 猫听

深空舞台上的转文字工具 · 依据真实源码整理

来源：media-transcriber · static 源码 · 5fef2aa · 2026-12-04 读取；相关静态文件无未提交改动

### 黑色舞台与白卡片

分类：视觉

背景承担氛围，输入与任务始终落在白色卡片上。

- 原项目使用黑色深空舞台、背景插画与白色任务卡片；本例仅重建黑白层次，未复制插画或 WebGL 星空。
- 卡片最大宽度 830px，20px 圆角，12px 内边距；不随窗口等比放大文字。
- 桌面链接在卡片下方，与卡片间隔 32px。

适用：猫听首页与任务容器。

边界：不要替换成多栏后台或全白首页。

- `--card-w`：830px（桌面卡片上限）
- `--radius-card`：20px（卡片与弹层）
- `--input`：rgba(0,0,0,.03)（输入表面）
- **宽窗口**：调整示例宽度为宽 → 卡片保留最大宽度；扩展留白，不放大控件
- **窄窗口**：切到窄窗口 → 卡片收窄、按钮缩短；输入仍占剩余空间

来源：`static/style.css`，行 5–30, 79–103, 224–252。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/maoting/stage.html)

### 字体与语义色

分类：视觉

不同文字角色使用不同字号与透明度，颜色保留功能语义。

- 系统无衬线字体栈；任务标题 18px / 400，步骤与输入 16px / 300。
- 文稿正文 16px / 300、1.7 行高与黑 80%；历史辅助信息 12px、黑 60%。
- 蓝色用于链接、黄色用于中断、红色用于失败；状态仍须配文字。

适用：查找猫听现行排版角色。

边界：不要把历史 12px 辅助字推广为所有正文。

- `--link`：#185488（链接）
- `--warn`：#edc200（中断状态）
- `--danger`：#fe3636（失败状态）
- `--ink-60`：rgba(0,0,0,.6)（辅助文字）
- **标题**：选择任务标题 → 18px / 400；与正文拉开层级
- **文稿**：选择文稿正文 → 16px / 300 / 1.7；保留换行

来源：`static/style.css`，行 5–25, 334–355, 396–415, 914–922。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/maoting/type-color.html)

### 入口与上下文返回

分类：导航

历史从首页进入，文稿从历史打开后返回原来的历史列表。

- 首页只有主要转录入口与下方历史入口，不添加侧栏或任务看板。
- 从历史进入完成文稿时记录返回来源；后退恢复历史弹层。
- 本例重建返回关系；焦点恢复由原生 dialog 提供，属于演示补充。

适用：任务详情具有明确来源时。

边界：不要从历史返回后把用户丢到无关首页。

- `.desk-links gap`：24px（次级入口间距）
- `.modal radius`：20px（历史与文稿容器）
- **首页**：初始状态 → 白卡片下方历史入口；点击打开历史
- **历史文稿**：在历史中选择完成记录 → 文稿与返回按钮；返回恢复历史

来源：`static/app.js`，行 1152–1165, 1764–1777。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/maoting/navigation.html)

### 链接输入与清除

分类：输入

输入保持主导，清除按钮只在可编辑且有内容时出现。

- 输入高 45px、12px 圆角、黑 3% 底色；右侧留出清除空间。
- 有内容且非只读时，桌面 hover 或 focus 显示清除；触屏直接可见。
- 提交时先校验链接格式；示例只验证 URL，不请求媒体。
- 原项目以 placeholder 呈现入口提示；本例增加可读名称，不冒称原稿已有可见标签。

适用：首页转录链接输入。

边界：不要在只读任务进行中显示可清除入口。

- `.url-input height`：45px（输入高度）
- `.url-clear`：20 × 20px（清除图标）
- `.url-input padding`：12px 40px 12px 12px（保留清除槽位）
- **空**：清空文本 → 隐藏清除按钮；保留提示
- **有值**：输入文本 → 聚焦可见清除；点击清空并恢复焦点
- **格式错误**：提交非网址 → 居中短反馈；保留输入供修改

来源：`static/style.css`，行 251–299；static/app.js 717–747, 1082–1093。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/maoting/input.html)

### 主按钮的等待与重试

分类：操作

正常、处理中与失败恢复使用同一动作位置。

- 主按钮黑底白字，16px / 400，12px 圆角；hover 仅改变背景。
- 按下 scale(0.98)，120ms 过渡；禁用非忙碌态透明度 0.6。
- 正常提交宽 132px，忙碌态宽 82px；窄容器正常态缩为 64px 并显示“转录”。
- 忙碌时禁止重复提交，失败恢复“重新转录”；本例使用可取消计时器模拟结果。

适用：转录主动作与同位置重试。

边界：不要 hover 放大，也不要让忙碌按钮仍可重复提交。

- `.btn transition`：120ms ease（颜色、缩放、透明度）
- `.btn active`：scale(.98)（按下反馈）
- `.btn--submit`：132 × 45px / busy 82px（状态宽度）
- **默认**：首次输入 → 转录为逐字稿；可开始
- **忙碌**：点击主按钮 → 82px 宽 spinner；禁用重复点击
- **失败**：模拟失败 → 重新转录；可以重试

来源：`static/ui.css`，行 39–77；static/app.js 717–738。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/maoting/button.html)

### 任务步骤与就近异常

分类：反馈

持续状态、失败原因和恢复入口归属到对应步骤。

- 步骤图标 20px，文字 16px / 300，步骤间距 12px。
- 待处理文字黑 40%；当前、完成、登录需要与失败文字为黑。
- 登录失败在该步骤旁放说明与“读取登录状态”，不再重复 Toast。
- 普通失败在失败行说明原因；本例所有状态由控制栏模拟。

适用：长时间任务的状态说明。

边界：不要把持续失败当作消失的 Toast，也不要将失败写成空数据。

- `.steps gap`：12px（步骤节奏）
- `.step-ico`：20px（状态图标）
- `.step-label`：16px / 300（步骤文字）
- **处理中**：选择处理中 → 当前行旋转图标；后续步骤保持待处理
- **需要登录**：选择需要登录 → 解析失败与登录动作；恢复发生在当前步骤
- **失败**：选择网络失败 → 失败图标及原因；保留重试动作

来源：`static/app.js`，行 864–982；static/style.css 368–428。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/maoting/task-steps.html)

### 任务展开与摘要

分类：容器

收起复杂步骤时，仍可看到当前状态与返回入口。

- 运行、排队、需要登录、失败与中断可收起，完成态使用紧凑结果。
- 收起后右侧动作显示当前状态，点击展开原步骤。
- 原项目会在任务出现时调整卡片舞台落点；本例只演示局部折叠，不宣称还原整页坐标。

适用：保留任务上下文且减少空间占用。

边界：不要收起后只剩模糊的“处理中”而丢失任务对象。

- `.job gap`：24px（标题与步骤）
- `.job-title`：18px / 400（稳定任务标题）
- `.job-action-slot collapsed`：auto（摘要动作宽度）
- **展开**：初始 → 标题与步骤可见；提供收起控制
- **收起**：点击收起步骤 → 只保留标题与当前摘要；点击摘要回到详情

来源：`static/app.js`，行 793–864, 875–903。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/maoting/collapse.html)

### 历史记录与异常入口

分类：业务模式

列表承载标题、创建时间和与该任务相关的恢复动作。

- 历史行 24px 内边距、12px 圆角，最后一行不显示分割线。
- 标题单行截断，辅助信息 12px；状态使用文字链接而非彩色大标签。
- 中断可继续、需要登录可读取、失败可查看原因；空列表与加载失败分别表达。
- 本例的状态切换和数据为匿名模拟，不读取本机历史。

适用：浏览以时间为主的转录历史。

边界：不要在全页加教学段落；真实失败不要写暂无记录。

- `.hist-row padding`：24px（列表留白）
- `.hist-rule`：1px / 黑 12%（行间分隔）
- `.hist-title`：16px / 400（标题）
- **有记录**：选择有记录 → 标题与状态分行；进入对应恢复动作
- **空**：选择空 → 暂无记录；不显示错误
- **失败**：选择加载失败 → 加载失败；不伪装为空记录

来源：`static/ui.css`，行 323–426；static/app.js 1703–1736。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/maoting/history.html)

### 更多菜单的局部操作

分类：操作

点击更多只打开该行菜单，删除不误触行详情。

- 菜单宽 120px、8px 圆角，8px 10px 内边距；单项 100 × 27px。
- 同一时刻只展开一份历史菜单，触发器记录 aria-expanded。
- 原代码在行内区分菜单、删除和打开动作；本例以本地数组模拟删除，重置可恢复。
- Escape 和点击外部关闭是本例补充的可用性行为。

适用：少量针对对象的操作。

边界：不要将整个菜单操作冒泡为打开文稿。

- `.menu width`：120px（菜单宽度）
- `.menu shadow`：0 4px 20px rgba(0,0,0,.1)（浮层层级）
- `.menu-item`：100 × 27px（菜单行）
- **关闭**：初始或外部点击 → 更多图标；不触发行详情
- **展开**：点击更多 → 白色小菜单；一次只开一个
- **删除**：点击删除 → 该行移除；可重置匿名数据

来源：`static/ui.css`，行 278–321；static/app.js 1739–1762, 2056–2088。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/maoting/menu.html)

### 文稿阅读与固定操作区

分类：容器

标题和操作区保持可达，正文独立滚动并保留段落换行。

- 原文稿弹层最大 860px，文稿正文 16px / 300、行高 1.7、黑 80%。
- 正文使用 pre-wrap，避免把转录换行压成一段；滚动发生在正文容器。
- 创建时间、复制全文与导出位于标题下方；长标题截断。
- 本例复制匿名文本，复制失败明确反馈。

适用：以连续阅读为主的逐字稿。

边界：不要把正文装成卡片拼贴或忽略原始换行。

- `.sheet-body`：16px / 300 / 1.7（文稿正文）
- `.sheet-clip`：overflow-y:auto（独立滚动）
- `.sheet-rule`：1px / 黑 12%（头部隔线）
- **阅读**：打开示例 → 稳定头部与可滚正文；不滚走复制入口
- **复制**：点击复制全文 → 短 Toast；复制匿名文稿到剪贴板

来源：`static/style.css`，行 850–939；static/app.js 1381–1452。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/maoting/transcript.html)

### 文稿导出菜单

分类：操作

同一份结果通过小菜单选择格式，不引入新的长流程。

- 原文稿提供 Text、Markdown、SRT、JSON 四种导出选项。
- 导出菜单位于触发器下方 4px 并靠右对齐。
- 本例生成可下载的匿名示例文件；格式转换使用同一份示例数据，不访问任务 API。
- 下载动作明确标记示例文件，实际业务应按真实时间戳生成字幕。

适用：文稿已完成且可导出时。

边界：不要为不存在的音频或时间戳提供伪造业务结果。

- `.menu--export top`：calc(100% + 4px)（触发器关系）
- `.menu--export right`：0（右侧对齐）
- `.menu-item font`：14px / 19px（选项）
- **关闭**：初始 → 导出为动作；点击打开格式列表
- **选择格式**：点击选项 → 菜单关闭；生成对应本地示例文件

来源：`static/index.html`，行 155–172；static/ui.css 278–321。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/maoting/export.html)

### 本机与公网的不同登录路径

分类：业务模式

运行环境决定可执行动作，说明与步骤相应变化。

- 本机路径：选择浏览器后读取；公网路径：分步骤引导并提供输入区。
- 标题“读取登录状态”，补充信息收在标题旁 info 中。
- 本例不读取浏览器、不接收凭据；只用固定的匿名占位，模拟成功或失败。
- 不要把前端说明文字当作已经验证的服务端保存策略。

适用：相同任务跨公网与本机运行时。

边界：不要在规范演示中索取真实 Cookie 或声称读取了账号。

- `.login-title gap`：4px（标题与 info）
- `.login-row gap`：56px / 窄屏16px（本机选择与动作）
- `.need-tip`：14px / 1.55 / radius10px（辅助说明）
- **本机**：切本机 → 浏览器选择与读取；模拟本机步骤
- **公网**：切公网 → 步骤与只读占位；不提供本机能力
- **失败**：点击模拟失败 → 结果提示恢复动作；数据不离开示例

来源：`static/app.js`，行 1250–1293；static/style.css 533–554, 676–708。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/maoting/login.html)

### 瞬时反馈的时间与去重

分类：反馈

Toast 只承担瞬时结果，新的提示替换当前提示并重置计时。

- Toast 居中显示，#343434 背景、白字、16px、8px 圆角。
- 24 字以内显示 2400ms，更长显示 5600ms；新提示会清除旧计时器。
- 原代码对已在步骤中说明的登录需要消息进行过滤，避免重复打扰。
- 复制等瞬时结果可以使用 Toast，任务持续失败仍留在步骤中。

适用：无需后续动作的短暂结果。

边界：不要用会消失的提示替代持续错误和可恢复操作。

- `.toast padding`：12px 24px（内容留白）
- `.toast duration`：2400ms / 5600ms（按消息长度）
- `.toast max-width`：min(480px,100vw - 48px)（窄屏可读）
- **短反馈**：点击复制结果 → 居中 2.4 秒；自动消失
- **长反馈**：点击长消息 → 居中 5.6 秒；可换行
- **替换**：连续点击 → 显示最后消息；旧计时器不提前关闭新消息

来源：`static/ui.css`，行 244–265；static/app.js 645–663。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/maoting/toast.html)

### 居中弹层与说明层级

分类：容器

弹层有明确标题和关闭动作，补充解释按需展开。

- 原 overlay 为黑 50% 遮罩，弹层宽 min(860px,100%)，20px 圆角。
- 默认内边距 30px 40px、内容间隔 32px；小窗口转为 20px 16px 24px。
- 标题 16px / 600；信息按钮附近展开简短说明。
- 示例使用原生 dialog 实现键盘隔离与焦点返回，属于本次演示增强，不表示源码已有焦点管理。

适用：读取、历史、更新等独立任务。

边界：不要给已可理解的步骤重复添加长段背景。

- `--mask`：rgba(0,0,0,.5)（背景遮罩）
- `.modal padding`：30px 40px（常规弹层）
- `.modal-head h2`：16px / 600（标题）
- **关闭**：初始 → 页面不被打断；由用户动作打开
- **打开**：点击打开弹层 → 遮罩和居中白面板；Esc 或关闭按钮返回
- **说明**：点击 info → 就近短说明；保留主要内容

来源：`static/style.css`，行 436–481, 489–540, 984–1002。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/maoting/modal.html)

### 安静的更新入口

分类：反馈

没有新版本时不留结果文案；有新版本时出现独立入口。

- 原 paintUpdateLink 只在存在 newer 与更新链接且阶段允许时显示“有新版本”。
- 检查、无新版本与静默失败不向主卡片追加“已是最新”等无关消息。
- 桌面更新弹层的进度支持已知百分比和不确定进度；本例仅模拟已知进度。
- 更新过程允许关闭说明；实际安装与下载不在演示内执行。

适用：桌面应用的可选更新状态。

边界：不要让检查超时占据转录主流程。

- `.update-bar-track`：8px / pill（更新进度）
- `.update-bar known`：250ms linear（已知进度宽度变化）
- `.update modal max`：640px（更新弹层宽度）
- **无更新**：选择无新版本 → 只保留历史入口；保持安静
- **可更新**：选择有新版本 → 出现有新版本；可打开说明
- **下载中**：模拟更新 → 进度与状态文案；不产生真实安装

来源：`static/app.js`，行 166–239；static/style.css 140–181。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/maoting/update.html)

### 音频控件按内容能力出现

分类：操作

只有可用音频存在时才显示播放器，字幕来源不伪造音频能力。

- 源码以 has_audio 且 origin 不为 subtitle 控制播放器与音频下载入口。
- 播放器使用浅黑 2% 背景、60px 圆角；时间、进度、静音、倍速在同一条中。
- 窄屏进度条收缩，操作不被推出容器。
- 本例仅模拟时间与控件状态，不播放音频；可用性判断与样式来自源码。

适用：文稿关联音频确实存在时。

边界：不要对纯字幕结果展示不存在的媒体动作。

- `.audio-bar`：padding16px 24px / radius60px（播放器容器）
- `.audio-bar background`：rgba(0,0,0,.02)（轻量背景）
- `.audio-play`：24px（播放控件）
- **有音频**：选择音频转录 → 显示播放器；可模拟播放与拖动
- **字幕来源**：选择字幕结果 → 播放器隐藏；不暗示可下载原音频
- **暂停**：点击暂停 → 时间停止；保留当前进度

来源：`static/app.js`，行 1399–1428；static/style.css 734–848, 1029–1049。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/maoting/audio.html)

## 3DThinkPro · 顾客站

品牌商品界面：视觉、选车、购买与反馈

来源：3DThinkPro 现行工作区源码 · 95a3f27 · 工作区快照 2026-12-04

### 色彩与字阶

分类：视觉

现行 token、主次标题与响应式页边距的可视化。

- Google Sans Flex 用于界面，Montserrat 用于字标；离线演示保持字体栈并使用系统回落。
- 900px 触发布局档，1199px 只收缩页边距。
- 历史黑红方案不进入现行默认色板。

适用：建立顾客站新页面与校准字阶。

边界：把黄色、56px 展示字搬进后台。

- `--fill-accent`：#ffe100（品牌强调）
- `--fill-shop`：#5b31f4（快捷购买）
- `--type-title-0`：32px → 24px（页面标题）
- `--gutter`：48 / 32 / 16px（页边距）
- **宽屏**：容器宽度 >900px → Primary 32px；保持当前字阶
- **小屏**：窗口 ≤900px → Primary 24px；内容收缩，不整体缩放

来源：`src/styles/tokens.css`，行 1–134。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/storefront/tokens.html)

### 五类按钮与状态

分类：操作

同一 Button 组件映射五个真实样式变体。

- 内容按钮、购买按钮为直角；Hero 白描边是单独变体。
- 悬停只改颜色，不改字重、字号、字距。
- busy 示例锁定操作，避免重复提交；原按钮通过 disabled 表达不可用。

适用：明确区分内容、购买和 Hero 行动。

边界：把所有按钮收成一个全圆黄按钮。

- `accent radius`：0（内容动作）
- `solid / shop min-height`：57px（购买动作）
- `solid-white min-height`：56px（页脚 Join）
- **默认**：尚未点击 → 五类按钮各自颜色；展示动作
- **按下**：按住按钮 → 变色，字体稳定；松开执行
- **禁用**：勾选禁用 → opacity .45；不可重复提交

来源：`src/components/ui/Button.tsx`，行 1–47。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/storefront/buttons.html)

### 页头导航

分类：导航

保留品牌字标、正文导航与窄屏菜单分工。

- Shop / Tech / Contact 使用 Title Case。
- 深媒体背景反白、浅背景黑字，切换不改变字重。
- 手机菜单和桌面导航共用信息结构。

适用：整站页头与分类入口。

边界：为手机另造内容层级。

- `wordmark`：16px / 700（品牌字标）
- `nav text`：14px（导航正文）
- `layout breakpoint`：900px（手机菜单）
- **浅背景**：默认 → 黑字白底；导航可选择
- **深背景**：切换背景 → 白字深底；保留布局
- **小屏**：≤900px → 菜单按钮出现；展开后显示导航

来源：`src/components/layout/HeaderBar.tsx`，行 336–563。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/storefront/navigation.html)

### 展开式站内搜索

分类：输入

图标展开为搜索框，查询和历史建议在原位置浮出。

- 展开后输入获焦，Esc 收起并回到触发点。
- 宽度过渡 320ms，输入内容不随字体缩放。
- 演示只搜索三条匿名本地记录，不查询商品接口。

适用：页头商品搜索。

边界：把搜索空结果写成网络失败。

- `input expanded width`：230px（桌面搜索输入）
- `width motion`：320ms cubic-bezier(.22,1,.36,1)（展开反馈）
- **收起**：初始 → 只保留图标；点击展开
- **搜索中**：输入关键词 → 筛选本地候选；可点击候选
- **无结果**：关键词无匹配 → 空结果文字；保留输入

来源：`src/components/layout/HeaderBar.tsx`，行 386–480。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/storefront/search.html)

### 语言选择与草稿

分类：导航

桌面锚定地球图标，小屏贴底；Apply 才提交选择。

- LANGUAGE 使用全大写，选项与 Apply 使用 Title Case。
- 关闭时丢弃草稿，保留已应用语言。
- 手机半屏含底部安全区。

适用：全站语言切换。

边界：把语言选择做成订阅卡式居中大面板。

- `desktop width`：403px（语言浮层）
- `mobile breakpoint`：900px（贴底布局）
- **打开**：点击 Language → 显示当前语言；复制当前值为草稿
- **未应用**：选择另一语言 → 下拉值改变；主页面语言尚未变
- **应用**：Apply → 浮层关闭；提交草稿
- **取消**：Esc 或关闭 → 浮层关闭；保留原语言

来源：`src/components/layout/LocalePopover.tsx`，行 1–70。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/storefront/language.html)

### 车型层级筛选

分类：输入

品牌、车型、年份逐层选择；小屏折叠筛选。

- 级联顺序为品牌 → 车型 → 年份，改品牌后重置下级。
- 手机点外部或 Esc 只收起，不清除筛选。
- 设计合同三列与默认 CSS 四列存在漂移；此演示只验证筛选行为。

适用：按具体车型适配商品。

边界：让收起动作同时清空用户条件。

- `selected fill`：#ffe100（选中芯片）
- `chip gap`：12px（筛选组）
- `mobile option height`：46px（手机选项）
- **未选**：初始 → 展示品牌；下级隐藏
- **已选品牌**：点击品牌 → 黄底品牌；出现该品牌车型
- **已选车型**：点击车型 → 显示年份选择；过滤结果
- **收起**：Esc → 面板关闭；保留选择

来源：`src/app/(site)/shop/ShopClient.tsx`，行 69–324。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/storefront/vehicle-filter.html)

### 商品卡与换图

分类：业务模式

商店方图与横滑商品卡有不同元信息布局；第二图只淡入。

- 商店图片方形、圆角 0；轨道卡图比例 410/500、圆角 8。
- SKU 仅展示层大写，价格始终两位小数。
- 缺货徽章 OUT OF STOCK，hover 不缩放文字或整张卡。

适用：商品浏览与适配识别。

边界：将素材本身的色彩变为整站配色。

- `hover transition`：opacity 280ms ease（第二图）
- `rail image`：410 / 500（轨道比例）
- `shop radius`：0（商店图框）
- **默认**：打开样例 → 第一张图；保留元信息
- **悬停**：指针进入图片 → 第二张图淡入；不移动卡片
- **缺货**：切换库存 → 出现缺货徽章；购买规则由业务判断

来源：`src/components/commerce/ProductCard.tsx`，行 1–130。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/storefront/product-card.html)

### 固定描述槽与数量

分类：业务模式

描述开合留在既定槽位内，数量和购买动作位置稳定。

- 桌面购买列高 700px；描述槽内部滚动。
- 数量最小值为 1，减号在下界不可用。
- 手机数量移入购买半屏，不在正文重复放一份。

适用：桌面商品购买列。

边界：用流式内容把数量顶出视口。

- `purchase column`：700px（固定桌面槽）
- `quantity min`：1（数量下限）
- **收起**：初始 → Details 未展开；Quantity 留在原位
- **展开**：点击 Details → 描述区增内容并内滚；数量不移动
- **数量变化**：加减 → 数字改变；不能小于 1

来源：`src/app/globals.css`，行 2764–2888。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/storefront/quantity.html)

### 购买确认与手机半屏

分类：容器

同一规格确认卡承接 Add to Cart 与 Buy with Shop。

- 桌面宽至 440px、居中；手机贴底，最大高度扣除视口边缘。
- 手机数量可调，桌面显示数量结果。
- 确认中锁定重复操作；取消不改变已确认的购物状态。

适用：结账前校对适配。

边界：把示例确认按钮接到真实结账 API。

- `card width`：min(440px,100%)（桌面确认）
- `desktop padding`：24px（内容留白）
- `mobile bottom`：32px + safe-area（底部安全区）
- `mobile action height`：57px（购买动作）
- **打开**：点击购买 → 规格、数量与总额可见；同一张卡
- **快捷购买**：点击 Buy with Shop → 确认钮紫色；保留同一规格
- **取消**：Cancel 或 Esc → 卡片关闭；不下单
- **处理中**：确认 → 按钮禁用；本地模拟后关闭

来源：`src/components/commerce/PurchaseConfirmDialog.module.css`，行 1–446。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/storefront/purchase-confirm.html)

### 购物车行与摘要

分类：业务模式

商品、适配、数量与金额在同一行建立对应关系。

- 价格保持两位小数，活动价旁保留划线原价。
- 增减同步更新行金额与摘要；最小数量为 1。
- 删除作用于本地示例，可用重置重新体验，不执行真实购物车请求。

适用：购物车与结算前校验。

边界：把暂时加载失败显示为购物车为空。

- `cart row desktop`：472×211px（设计合同参考）
- `thumbnail`：170×210px（桌面图）
- `mobile row`：390×219px（手机稿面参考）
- **有商品**：默认 → 图片、数量与总价；可调整
- **更新数量**：点击加减 → 金额重新计算；不重复建行
- **为空**：Remove → 显示空状态；提供继续浏览入口

来源：`src/app/globals.css`，行 3551–3907。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/storefront/cart.html)

### 优惠码输入状态机

分类：输入

点击展开输入，短暂停止后校验，错误只归属当前内容。

- 输入防抖 450ms；相同代码避免重复提交。
- 修改输入后旧错误不继续挂在新值上。
- 已应用展示代码和移除，勾选反馈约 1500ms。

适用：购物车与确认卡优惠码。

边界：按长度猜测代码有效性。

- `bar height`：52px（摘要优惠码栏）
- `input debounce`：450ms（自动校验）
- `check visible`：1500ms（成功图标）
- **空闲**：初始 → Add Code；点击展开并获焦
- **编辑**：输入 → 右对齐输入；450ms 后校验
- **错误**：无效代码 → 行内错误；可直接继续输入
- **已应用**：DEMO10 → 代码与移除；允许移除再输入

来源：`src/components/commerce/DiscountCodeField.tsx`，行 1–256。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/storefront/discount.html)

### 活动价与优惠码取舍

分类：业务模式

两种报价并列，明确选择其中一种。

- 活动价与优惠码不叠加。
- 每项同一行给出名称和对应价格。
- 选择以 aria-pressed 表达，待处理时两项同时禁用。

适用：活动价与代码产生冲突时。

边界：自动叠加并显示无法结算的价格。

- `option min-height`：44px（报价选项）
- `selected`：#ffe100（选择结果）
- `radius`：4px（选项边界）
- **未选**：初始 → 两项白底；等待选择
- **使用代码**：第一项 → 黄底选中；更新总价
- **保留活动**：第二项 → 黄底选中；恢复活动基准

来源：`src/components/commerce/SaleOrCodeChoice.tsx`，行 1–58。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/storefront/sale-choice.html)

### 页脚邮箱建议

分类：输入

黑底页脚中的白色 Join 与邮箱自动补全。

- Join 白底黑字、700，输入与按钮共享一条基线。
- 根据邮箱前缀生成域名建议，最多六项。
- 选择建议回填输入；演示不保存邮箱也不发送订阅。

适用：页脚订阅输入。

边界：在演示中收集真实用户邮箱。

- `Join weight`：700（主要提交）
- `Join min-height`：56px（页脚动作）
- `blur delay`：120ms（允许点击建议）
- **空**：未输入 → 占位文案；等待输入
- **建议**：输入前缀 → 域名候选；点击回填
- **提交**：有效邮箱 → 本地反馈；不发送外部请求

来源：`src/components/layout/NewsletterForm.tsx`，行 1–130。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/storefront/newsletter.html)

### 订阅卡的独立形态

分类：容器

既有居中订阅卡保留自己的尺寸和开关运动。

- 976px 宽、540px 高是此卡专属，不泛化为所有弹层。
- 卡片圆角 12px；文案列与媒体列各自布局。
- 展示数据与插图均匿名，提交只切换本地完成态。

适用：现有订阅卡维护。

边界：复制为语言、购买等所有浮层的模板。

- `panel width`：min(976px,100% - 32px)（居中订阅卡）
- `card height`：540px（固定形态）
- `motion`：320ms ease（透明度与位移）
- **关闭**：初始 → 只显示入口；可打开
- **打开**：点击入口 → 居中卡片与遮罩；可关闭
- **完成**：提交有效邮箱 → 本地 Thank You；不请求订阅服务

来源：`src/sections/home/SubscribeCard.module.css`，行 175–265。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/storefront/subscription.html)

### 底部 Cookie 选择

分类：反馈

底部横条保留标题、说明与并列选择。

- 固定底部，不遮挡页头与购物车入口。
- 两项动作并列；拒绝保留黑底样式。
- 本地演示仅记录当前页面选择，不建立追踪或持久标识。

适用：当前 Cookie 提示组件。

边界：以无法拒绝的按钮布局代替明确选择。

- `padding`：20px / gutter（横条）
- `mobile gap`：16px（小屏排列）
- `button radius`：0（同类动作）
- **待决定**：初始 → 底部横条；保留两个选择
- **已选择**：任一按钮 → 横条关闭；状态文字记录选择
- **重新查看**：重置 → 横条恢复；允许重复验证

来源：`src/components/layout/cookie-banner.css`，行 1–108。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/storefront/cookie-choice.html)

## 3DThinkPro · 运营后台

品牌黄操作台：浏览、编辑、保存与发布

来源：3DThinkPro 现行工作区源码 · 95a3f27 · 工作区快照 2026-12-04

### 主题与排版参数

分类：视觉

从 AntdProvider 读取后台独立主题，保留白底、品牌黄与控件尺度。

- 后台不导入顾客站 token。
- 主题 borderRadiusSM 为 6，默认 8、大容器 12；按组件具体覆盖。
- 默认控件高 34px，字体 14px；静态演示用原参数封装，不打包 Ant Design 运行时。

适用：新增后台组件与主题检查。

边界：把顾客站字号、字体和直角购买按钮搬进后台。

- `colorPrimary`：#ffe100（主要动作）
- `colorPrimaryActive`：#e6cc00（按下态）
- `controlHeight`：34px（默认控件）
- `borderRadiusSM / default / LG`：6 / 8 / 12px（形状档）
- **默认**：初始 → 白底细边；参数可查看
- **强调**：勾选高亮 → 黄底黑字；比较主题语义

来源：`src/app/admin/AntdProvider.tsx`，行 62–101。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/admin/tokens.html)

### 操作按钮与保存状态

分类：操作

默认按钮与品牌黄主按钮有清晰分工。

- 新增商品、导出、导入同为默认按钮，保存使用主按钮。
- 双字按钮不自动插空格；配置关闭波纹。
- 无改动禁用保存，提交中避免重复点击。

适用：列表页工具栏和编辑页保存。

边界：把所有动作都涂成品牌黄。

- `height`：34px（常规按钮）
- `weight`：500（按钮文字）
- `hover`：#f5d400（主按钮悬停）
- `disabled`：#f4f4f5 / #a1a1aa（禁用底与字）
- **无改动**：初始 → 保存禁用；等待编辑
- **有改动**：点击修改 → 主按钮可用；可以保存
- **保存中**：点击保存 → 文案变化且禁用；阻止重复提交
- **已保存**：本地完成 → 恢复禁用；报告完成

来源：`src/app/admin/AntdProvider.tsx`，行 118–129。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/admin/buttons.html)

### 侧栏导航与收起

分类：导航

白底侧栏，选中整行使用品牌黄，内容获得释放的空间。

- 侧栏选中圆角实际覆盖为 8px，主题 Menu 的 10px 不是最终结果。
- 图标默认 16px，1.5px 描边，颜色跟随文字。
- 展开和收起不改变当前导航选择。
- 当前 AdminShell 为五分组、11 个入口，已超出旧 DESIGN 文档的五项清单。

适用：后台主导航。

边界：用色条或白胶囊替代整行选中。

- `itemHeight`：40px（导航行）
- `selected radius`：8px（admin.css 覆盖）
- `itemMarginInline`：12px（左右边距）
- `sider width`：248 / 72px（展开与收起）
- **展开**：初始 → 图标与标题；可选导航
- **选中**：点击导航 → 黄底黑字；更新内容标题
- **收起**：点击收起 → 仅保留图标；当前项保持

来源：`src/app/admin/AdminShell.tsx`，行 1–354。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/admin/sidebar.html)

### 商品浏览表格

分类：业务模式

SKU 主列弹性，价格与状态列固定，编辑行为离开单元格。

- table-layout: fixed，主列不定宽，其余列明确宽度。
- 标题使用 SKU，适配信息作为次级行。
- 行内只保留状态、开关与文字动作。

适用：商品或评论数据浏览。

边界：在表格单元格放整套编辑表单。

- `head text`：12px / 500（表头）
- `table hover`：#fffdf0（当前主题值）
- `border`：#f0f0f0（行分隔）
- **浏览**：初始 → 匿名商品行；可选择
- **悬停**：指针进入行 → 浅黄底；显示可操作区域
- **编辑**：点击编辑 → 状态反馈指定 SKU；真实编辑应进入抽屉

来源：`src/app/admin/products/ProductTable.tsx`，行 1092–1417。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/admin/table.html)

### 搜索与状态分段

分类：输入

关键词与上架状态组合筛选，数量保留整体口径。

- query trim 后不区分大小写，搜索标题、Handle、SKU、车型等字段。
- 状态分段只切换当前筛选条件，不改商品状态。
- 无匹配明确表示搜索结果为空。

适用：表格工具栏筛选。

边界：把筛选计数误当全量库存。

- `search width`：300px（搜索框）
- `segment padding`：3px（分段外侧）
- `selected`：#ffe100（当前分段）
- **全部**：初始 → 全部三行；可输入
- **关键词**：输入 Road → 只留匹配行；不改源数据
- **草稿**：选草稿 → 只看草稿；与关键词相交
- **无结果**：组合无匹配 → 空结果文本；可清除搜索

来源：`src/app/admin/products/ProductTable.tsx`，行 877–886。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/admin/search-filter.html)

### 状态胶囊

分类：反馈

细边胶囊承载文字，语义色只出现在 6px 圆点。

- 正常、待处理、危险用小圆点区分，文字同时说明状态。
- 可点击胶囊用于查看缺项，hover 改细边和浅底。
- 状态不是彩色整块 Tag。

适用：列表状态与编辑保存状态。

边界：只使用颜色、不写状态文字。

- `height`：22px（胶囊）
- `dot`：6px（语义圆点）
- `radius`：999px（全圆边界）
- `text`：12px / #525252（状态文字）
- **正常**：校验完整 → 绿色圆点；显示齐全
- **待处理**：有缺项 → 橙色圆点；可查看缺项
- **失败**：异常状态 → 红色圆点；给出明确原因

来源：`src/app/admin/admin.css`，行 1389–1434。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/admin/status.html)

### 上架与展示开关

分类：操作

开关开启为绿，与品牌黄色动作分开。

- Switch 使用 #16a34a，hover #15803d。
- 文字说明当前业务含义，不用颜色代替标签。
- 禁用与保存状态分别处理。

适用：上架、前台展示等布尔设置。

边界：用黄开关表达已开启。

- `on`：#16a34a（打开状态）
- `on hover`：#15803d（悬停）
- `track`：44×22px（独立演示采用 Ant Design 常规尺度）
- **关闭**：初始 → 灰轨道；未展示
- **打开**：点击或空格 → 绿轨道；本地状态变为展示
- **禁用**：勾选禁用 → 半透明；阻止切换

来源：`src/app/admin/AntdProvider.tsx`，行 147–148。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/admin/switch.html)

### 商品编辑抽屉

分类：容器

右侧抽屉展示完整编辑任务，列表保持浏览角色。

- 商品抽屉 820px；评论编辑抽屉 520px，尺寸不混用。
- 抽屉标题显示 SKU，右侧保留保存与未保存状态。
- 演示加入原生焦点管理，接口结果以本地内存代替。

适用：商品或评论的完整编辑。

边界：把 820px 作为所有弹层的通用宽度。

- `product width`：820px（商品编辑）
- `review width`：520px（评论编辑）
- `padding`：24px（抽屉内容）
- **关闭**：默认 → 列表入口；不编辑
- **打开**：点击编辑 → 右侧 820px 抽屉；焦点进入
- **有改动**：修改字段 → 未保存提示；保存按钮启用
- **保存**：点击保存 → 已保存状态；本地记录更新

来源：`src/app/admin/products/ProductTable.tsx`，行 1435–1477。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/admin/drawer.html)

### 字段层级与校验

分类：输入

弱标签、必要字段加重、黄色焦点环，输入占满所在列。

- 字段标签 12px 次要色；必填字段另以加粗说明。
- 焦点黄边与 3px 外环来自 Input 主题。
- 保留有效输入，错误放在对应字段下。

适用：编辑抽屉与运营表单。

边界：以占位符完全替代字段标签。

- `field label`：12px / #71717a（字段名称）
- `input height`：34px（常规输入）
- `focus ring`：3px rgba(255,225,0,.45)（焦点）
- `form padding`：20px（表单分区）
- **默认**：初始 → 白底细边输入；可编辑
- **焦点**：点击字段 → 黄色边与外环；保持标签可见
- **无效**：提交空 SKU → 字段错误；保留其他输入
- **有效**：补全提交 → 反馈校验完成；不请求服务器

来源：`src/app/admin/admin.css`，行 1566–1624。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/admin/form.html)

### 素材选择与完整预览

分类：输入

112px 方框完整展示图片，更换与移除位于素材信息下方。

- 图片使用 object-fit: contain，不裁切。
- 视频分别保留 160×90 或 90×160 的原始比例槽。
- 本地选图仅创建浏览器对象 URL，不上传文件。

适用：首页内容与商品素材编辑。

边界：为了填满槽位裁掉产品内容。

- `image`：112×112px（图片槽）
- `video landscape`：160×90px（横视频槽）
- `video portrait`：90×160px（竖视频槽）
- `radius`：8px（预览框）
- **空**：初始 → 虚线槽；可选择图片
- **已选**：选择本地图片 → 整图可见；读取文件名与尺寸
- **移除**：点击移除 → 回到空槽；释放对象 URL

来源：`src/app/admin/admin.css`，行 996–1100。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/admin/media.html)

### 图文编辑栅格

分类：业务模式

序号、素材、字段、操作共用四列，内容增减仍保持对齐。

- 四列为 24 / 280 / 1fr / 96px，列间 20px。
- 素材列完整显示图片，字段列从同一竖线起笔。
- 窄窗口遵循源码媒体查询，避免将桌面列宽硬塞进手机。

适用：首页内容、卖点素材等重复编辑行。

边界：为每一行单独调整边距。

- `columns`：24px 280px minmax(0,1fr) 96px（编辑行）
- `column gap`：20px（列间距）
- `tool button`：28×28px（行操作）
- **两行**：初始 → 字段竖线一致；可修改
- **新增**：新增内容 → 同结构追加；不改变列宽
- **移除**：点击移除 → 该行消失；序号重新排列

来源：`src/app/admin/admin.css`，行 1205–1252。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/admin/editor-grid.html)

### 评论星级

分类：输入

评分用品牌黄，空星保持灰色，清空结果回到默认 5。

- Rate 星色来自主题 #ffe100，空星 #e5e5e5。
- 评论编辑源码使用 value || 5，空值回到五分。
- 键盘能选择评分，保留可读的分值。

适用：评论编辑评分。

边界：以品牌黄表示评分之外的危险状态。

- `starColor`：#ffe100（已选星）
- `starBg`：#e5e5e5（未选星）
- `starSize`：18px（原主题尺寸）
- **五分**：初始 → 五颗黄星；默认评分
- **修改**：点击第 n 颗 → 前 n 颗变黄；更新分值
- **重置**：重置 → 恢复五分；遵循空值 fallback

来源：`src/app/admin/reviews/ReviewsTable.tsx`，行 257–262。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/admin/rating.html)

### 删除确认与取消

分类：反馈

标题说动作，正文说影响范围，危险按钮明确标识删除。

- 商品删除确认说明只删除本地记录，保存后生效。
- 取消不改变记录；确认后才执行本地删除。
- 演示不连接外部商品或线上数据。

适用：不可直接撤销的本地删除与发布前确认。

边界：用 Toast 代替确认。

- `dialog radius`：12px（主题大圆角）
- `danger`：#dc2626（危险动作）
- `action gap`：8px（确认动作）
- **待操作**：初始 → 一条匿名记录；可发起删除
- **确认**：点击删除 → 确认对话框；等待明确决定
- **取消**：取消或 Esc → 记录保留；焦点返回
- **删除**：确认删除 → 记录移除；仅当前演示

来源：`src/app/admin/products/ProductTable.tsx`，行 927–939。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/admin/confirmation.html)

### 未保存与保存进度

分类：反馈

编辑立即标记未保存，保存动作与状态保持对应。

- 未保存只提示一句，不重复堆叠说明。
- 保存成功后才回到已保存；失败保留内容和重试。
- 示例通过可选失败模式验证恢复路径。

适用：所有运营编辑页。

边界：未收到成功结果先写已保存。

- `saved dot`：#16a34a（已保存）
- `dirty dot`：#d97706（未保存）
- `button height`：34px（保存动作）
- **已保存**：初始 → 绿点，保存禁用；等待改动
- **未保存**：输入 → 橙点与提示；按钮启用
- **保存中**：点击保存 → 按钮忙碌；阻止重复
- **失败**：模拟失败 → 错误文字；内容保留，可重试

来源：`src/app/admin/reviews/ReviewsTable.tsx`，行 79–109。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/admin/dirty-save.html)

### 内容分组标签页

分类：导航

标签页在当前编辑任务里分组，黄色下划线表示选择。

- 主题 Tabs：选中字为黑、inkBar 品牌黄。
- 切换标签保留各自输入，不触发保存。
- 用键盘方向键切换可见面板。

适用：商品抽屉内的内容分组。

边界：切换一个 Tab 就丢弃草稿。

- `inkBarColor`：#ffe100（选中下划线）
- `itemSelectedColor`：#171717（选中文字）
- `itemColor`：#737373（默认文字）
- **基本信息**：初始 → 黄色底线；显示基本字段
- **其他页**：点击或方向键 → 底线随选项；保留原字段输入

来源：`src/app/admin/AntdProvider.tsx`，行 137–138。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/admin/tabs.html)

## 微信生态

个人平台适配参考 · 规范演示，非原稿还原

来源：微信设计规范·火猫版 / 火猫设计系统底稿 · 2026-07 个人整理 + 2026-12-03 方法底稿；未核验微信最新官方版本

### 文案与动作语义

分类：文案

平等、沉稳、准确；词语由当前动作含义决定。

- 用“你”交流，减少称呼、感叹号、语气词和“温馨提示”。
- 入口用名词帮助定位，按钮用具体动作，反馈保留完成状态。
- 本版修订原资料的机械替换：延后可用“暂不”，终止当前编辑用“取消”，不同动作不能只为语气柔和而改名。
- 规范演示采用对照卡，不代表微信真实界面稿。

适用：中文界面中的入口、按钮、反馈与退出。

边界：不要把“无法”当成无需解释原因的万能失败句。

- **动作**：选择动作场景 → 展示错误写法与具体按钮；语义与后果对应
- **反馈**：选择保存完成 → 显示已保存；保留真实完成状态
- **退出**：选择终止编辑 → 显示取消；不伪装为稍后继续

来源：`微信设计规范-火猫版.md`，行 35–105；火猫设计系统-给Codex.md 247–271。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/wechat/writing.html)

### 间距、字重与可读区

分类：视觉

8pt 主节奏配合少量 4pt 微调；文字层级优先于装饰。

- 个人平台参考记载 8pt 基数、少量 4pt 微调；已有 12/20pt 组件值不强行取整。
- 正文常用 17pt / 400，标题常用 22pt / 500；默认行高 140%，长文 160%。
- 大屏阅读区最大 600pt，媒体和多栏可按场景例外。
- 本例用 CSS px 展示逻辑尺寸关系，未将原生 pt 当作网页 CSS pt 单位；不提供缺失的官方色板。

适用：微信场景的阅读与分组关系。

边界：不要将其强制覆盖猫听、议小豆或电商 token。

- `spacing base`：8pt（原生设计节奏）
- `body`：17pt / 400 / 140%（主体阅读）
- `long body`：160%（长文阅读）
- `readable max`：600pt（含水平内边距）
- **常规**：选择常规正文 → 140% 行高；展示紧凑信息
- **长文**：选择长文 → 160% 行高；增加连续阅读舒适度
- **微调**：选择4px微调 → 演示间距变化；不改变平台基数

来源：`微信设计规范-火猫版.md`，行 171–202, 236–323。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/wechat/rhythm.html)

### 主次按钮与容器顺序

分类：操作

同一任务明确主要动作，布局顺序随承载容器区分。

- 微信资料规定每屏最多一个主要按钮；本条仅保留其平台适用范围。
- 纵向排列主要按钮在上；页面内横排主次从左到右；弹层横排积极操作在右。
- 按钮文案脱离正文也应可理解；破坏性动作明确说明对象。
- 本例使用 #07C160 案例色；按钮高度、圆角为说明性绘制，不宣称是官方完整按钮 token。

适用：微信场景中需要主次动作时。

边界：不要把容器不同的左右顺序合并成全局统一规则。

- `case accent`：#07C160（底稿中的微信案例色）
- **页面横排**：选择页面横排 → 主动作在左；次动作不争抢焦点
- **纵向**：选择纵向 → 主动作在上；顺序与任务优先级一致
- **弹层横排**：选择弹层横排 → 积极操作在右；退出在左

来源：`微信设计规范-火猫版.md`，行 472–490；火猫设计系统-给Codex.md 127–145。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/wechat/buttons.html)

### 反馈组件的选择

分类：反馈

信息量、后续动作与阻塞程度决定使用何种反馈。

- Toast 同时满足轻量、简短、无后续操作且页面没有其他明显反馈。
- 有一个可执行动作可用 Snackbar；流程阻塞或重要决定使用 Dialog；复杂说明使用 Sheet。
- 原资料 Action Sheet 点击蒙层关闭规则相互矛盾，本演示不确定该行为。
- 本次示例 Dialog 明确由关闭或动作结束；Sheet 提供关闭，规则是演示选择。

适用：为同一结果选择最小必要反馈。

边界：不要用 Toast 承载需要用户决定或修复的阻塞问题。

- `snackbar action`：最多1个（控制轻量反馈的复杂度）
- `dialog actions`：最多3个 / 至多1个主要（个人平台参考）
- **轻反馈**：选择复制完成 → 短提示；无需二次操作
- **可恢复动作**：选择移除可撤回 → 底部含一个动作；撤回恢复
- **重要决定**：选择结束编辑 → 确认弹层；明确选择后执行

来源：`微信设计规范-火猫版.md`，行 702–729, 766–815。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/wechat/feedback.html)

### 模板生命周期与叠加标记

分类：业务模式

公开状态不抢走自用能力，置顶与生命周期分别记录。

- 生命周期互斥：仅自己可见、审核中、已公开、未通过、已下架。
- 原方法文档明确五种卡片状态里“发同款”始终原位，公开失败不影响本人自用。
- 置顶是挂在已公开状态上的标记，不属于第六个生命周期；本人和访客权限另分维度。
- 素材依赖失效、重新审核后的置顶保留策略另行定义；本例不虚构这些缺失规则。

适用：模板、草稿与公开审核存在独立流程时。

边界：不要把公开失败等同于删除用户的私有成果。

- **本人**：选择本人视角 → 所有生命周期保留发同款；保持自用入口
- **访客**：选择访客且未公开 → 不显示私有内容；不越过可见性边界
- **已公开置顶**：选择已公开并勾选置顶 → 显示独立标记；不改变生命周期

来源：`火猫设计系统-给Codex.md`，行 263–273, 339–361；设计方法沉淀_可写入作品集.md 52–75。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/wechat/lifecycle.html)

### 保存前看见替换规则

分类：业务模式

用过程解释模板结构，让人知道保存的不是一张静态图片。

- 源方法顺序：完整成品 → 元素脱出、空位显现 → 换上新图、模板成立。
- 演示同时说明固定部分、可替换部分和替换后的结果；在作出保存决定之前建立预期。
- 原资料没有固定时长，本例采用的 650ms 步间隔仅为规范演示参数。
- 支持手动逐步观看；系统减少动态效果时直接显示每个状态。

适用：用户心智与实际保存对象不同的新概念。

边界：不要用装饰性转场替代规则；也不要把本次示意冒充原教育动效。

- `sequence`：成品 / 结构 / 替换结果（方法顺序）
- `demo interval`：650ms（本次演示，非原项目 token）
- **成品**：第1步 → 图片、文字组成整体；建立原始参照
- **结构**：第2步 → 图片抬离、空位显现；指出替换边界
- **结果**：第3步 → 新图片进入同一容器；背景与结构保持

来源：`火猫设计系统-给Codex.md`，行 283–293。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/wechat/save-education.html)

### 能力、阶段与动作矩阵

分类：业务模式

先写清对象的能力，再决定保存、合成和应用各阶段的动作。

- 源方法将能力拆到原子，以保存、合成、应用三个阶段填满规则矩阵。
- 本例仅从已知“固定底图、可替换图片容器、可增删文字与贴纸”抽取三类对象，属于说明性缩小矩阵。
- 本次表格不是原项目完整 8 项能力矩阵，不应直接用于开发验收。
- 保存后能否再次编辑、资源失效如何处理等未提供的细节需由真实项目补全。

适用：编辑器、模板或具有多种对象能力的产品。

边界：不要凭一个漂亮理想态跳过冷门组合或依赖失效。

- **保存**：选择保存 → 高亮结构记录列；理解各对象被怎样记录
- **应用**：选择应用 → 高亮可操作列；替换图片或调整文案
- **局部编辑**：点击替换/移除 → 仅目标对象改变；固定背景保持

来源：`设计方法沉淀_可写入作品集.md`，行 14–37；火猫设计系统-给Codex.md 48–50, 283–291。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/wechat/capability.html)

### 输入错误贴近字段

分类：输入

让错误指向能被修改的对象，并保留已有输入。

- 个人平台参考优先原位报错，文本说明在输入行下方；多项提交校验可汇总第一项错误与数量。
- 错误不只用红色表达，还提供文字原因与字段关系。
- 本例采用提交后校验，随后修改时更新反馈；这是演示选择，并非所有微信输入框统一时机。
- 示例的字符数约束为匿名演示条件，非平台既有字段规则。

适用：可定位到具体输入项的校验。

边界：不要清空有效输入，也不要只给没有原因的红框。

- `feedback location`：字段旁 / 字段下方（原位报错）
- `demo max length`：12个字符（仅本次演示条件）
- **未提交**：初始 → 普通输入；不提前责备
- **错误**：提交空值或超长 → 字段下方文字原因；保留内容并定位字段
- **修正**：修改为有效内容 → 错误消失；可继续提交

来源：`微信设计规范-火猫版.md`，行 537–544, 841–853。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/wechat/field-error.html)

### 弹簧与 H5 降级

分类：操作

不同运动模型承担不同反馈，快速反向从当前状态继续。

- 资料基础弹簧为 stiffness 400、damping 40、mass 1；弹性反馈为 500 / 34 / 1。
- H5 降级 300ms cubic-bezier(0.25,0.1,0.25,1)。
- 本例数值积分用来比较弹簧参数的差异，不是微信原生引擎的像素级还原。
- 减少动态模式直接到目标位置；切换方向时取消旧帧，不排队播放。

适用：在微信平台适配场景比较运动意图与参数。

边界：不要照搬到电商 hover，也不要用弹性动画解释复杂规则。

- `WeMotion`：400 / 40 / 1（基础弹簧）
- `WeSpring`：500 / 34 / 1（弹性反馈）
- `H5`：300ms cubic-bezier(.25,.1,.25,1)（降级过渡）
- **基础**：选择基础弹簧 → 更快稳定到目标；保持连贯
- **弹性**：选择弹性反馈 → 适量越过目标后稳定；仅适合情感反馈
- **减少动态**：勾选或系统偏好 → 直接到终态；不丢失结果

来源：`微信设计规范-火猫版.md`，行 372–405；火猫设计系统-给Codex.md 313–328。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/wechat/motion.html)

## Wellcee · 房源发布

真实发布表单：类型选择、房源信息、校验与审核反馈

来源：现有独立原型工作区 · style.css 2026-11-13 · 快照 2026-12-04

### 色彩、字体与主操作

分类：视觉

以现存 Wellcee 发布原型的视觉为准，保留主色版本冲突的说明。

- 当前 style.css 的 --brand 为 #2DB6B6；初始需求稿写 #5BB3B4，尚未统一。本分支保留当前实现。
- 中文使用 PingFang SC、Noto Sans SC 等系统字体栈，不强制议小豆的 MiSans。
- 出租类型采用整块选中背景和白字；主操作与轻量标签保持各自形态。
- 示例容器采用 390px 内容宽度，缩短展示高度；原型逻辑画布为 390 × 844。

适用：搭建发布表单及同项目轻量移动界面。

边界：把 brief 的颜色悄悄替换进现存 CSS，或把全部项目统一成这个品牌色。

- `--brand`：#2DB6B6（当前主色）
- `--ink`：#151515（主要文字）
- `--fill`：#F7F7F7（输入背景）
- `--line`：#F2F2F2（分隔线）
- `主按钮`：48px 高 / 12px 圆角 / 17px 字号（发布主动作）
- `出租类型卡`：≥76px 高 / 16px 圆角（整租与合租）
- **默认**：未选择出租类型 → 浅灰底；标题灰色；可选择整租或合租
- **已选择**：点击任一卡片 → 主色底和白色文字；同一组只保留一个选中项
- **键盘焦点**：Tab 到达控件 → 2px 品牌色外轮廓 / 3px offset；保留可见键盘位置

来源：`labs/wellcee/source.css`，行 1–11、37–47、95–96。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/wellcee/foundations.html)

### 发布入口与底部导航

分类：导航

底部面板把发布房源与发布动态分成两个明确目的。

- 底部面板使用 22px 顶部圆角，主入口有品牌色底，次入口用浅色底。
- 每个入口同时给出动作标题和内容范围，不只留下图标。
- 关闭与点击背景均回到原位置；示例选择后显示选中目的，不跳转到后端。

适用：一个入口对应不同发布目的时。

边界：把两个不同内容任务混入同一个长表单。

- `entry-sheet`：22px 22px 0 0（底部入口圆角）
- `entry padding`：24px 18px 36px（面板留白）
- `entry-card`：≥100px 高 / 14px 圆角（发布目的入口）
- `secondary`：#E3F3F6 / #5A9AAB（次入口背景与文字）
- **展开**：点击发布 → 出现遮罩与底部入口面板；焦点进入面板
- **选择房源**：点击发布房源 → 关闭面板并显示选中结果；继续房源发布任务
- **选择动态**：点击发布动态 → 关闭面板并显示选中结果；继续动态发布任务
- **取消**：关闭、Esc 或点击背景 → 移除面板和遮罩；还原触发按钮焦点

来源：`labs/wellcee/source.css`，行 119–130。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/wellcee/navigation.html)

### 出租类型与条件字段

分类：输入

先选出租类型、租期，再展示必要字段。

- 整租显示全屋面积；合租显示房间面积并增加主卧、次卧选择。
- 短租显示日租金和押金；长租、租期不限显示月租金和押金。
- 租金需大于 0；押金可为 0，但不可留空。示例保留当前页面输入，未写入存储。
- 当前选项使用品牌色实底，未选项保持白底细边框。

适用：发布信息随上游选择发生变化时。

边界：提前展示所有互斥字段，或切换选项后清空无关用户输入。

- `field row`：≥58px（字段行高度）
- `label`：16px / 600（字段名）
- `input`：15px / 40px 高（行内输入）
- `pills`：7px 14px padding / 6px radius（租期与卧室选择）
- `unit`：11px（m² 与 RMB 单位）
- **尚未选择**：首次打开 → 所有选择保持默认；先选择出租类型和租期
- **合租**：选择合租 → 显示主卧、次卧和房间面积；按出租房间填写
- **整租**：选择整租 → 隐藏卧室类型，面积标签调整；按整套房屋填写
- **短租**：选择短租 → 日租金 + 押金；不同时展示月租金
- **长租或不限**：选择长租或租期不限 → 月租金 + 押金；切换时保留已填写的示例价格

来源：`labs/wellcee/source.css`，行 37–62。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/wellcee/rental-fields.html)

### 照片与数量校验

分类：输入

四列照片网格、删除操作与最小提交数量。

- 照片最少 3 张、最多 20 张；未达 3 张时说明还差几张。
- 网格保留每张照片的独立移除按钮。示例使用匿名占位图，不打开相册或上传。
- 原型还支持可选视频，超过 300 秒会拒绝；本组件聚焦照片状态，不伪装为视频上传器。

适用：房源照片收集和最低信息量提示。

边界：用笼统的“上传失败”代替缺失数量，或未经操作打开文件选择器。

- `photos grid`：4 列 / 10px gap（照片排列）
- `photo item`：80px 高 / 10px radius（图片容器）
- `remove`：18px × 18px（单张移除）
- `数量`：3–20 张（提交与容量限制）
- **空**：初始或点击清空 → 显示 0/20；可添加匿名示例照片
- **不足**：1–2 张时校验 → 显示还差 N 张；保持已添加照片
- **可提交**：达到 3 张 → 显示符合当前规则；仍可继续添加
- **已满**：达到 20 张 → 添加按钮禁用；可先移除再添加
- **删除**：点击照片右上角 → 移除该张并更新计数；立即重新计算容量

来源：`labs/wellcee/source.css`，行 66–75、91。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/wellcee/photos.html)

### 表单状态与保存开关

分类：反馈

错误落在字段附近，描述保留计数，图片保存默认关闭。

- 校验错误在相关字段行内出现，同时将焦点移回第一个无效字段。
- 房源描述上限 2046 字，个人描述上限 200 字；字符计数贴近输入区域。
- 发布后保存图片至相册默认关闭，使用 36 × 22 开关。
- 本演示仅内存保留输入，不读取或写入原型的草稿；提示明确写当前页面。

适用：连续填写、多选偏好与错误恢复。

边界：错误后清空整个表单，或把保存照片的开关默认勾上。

- `房源描述`：112px 高 / 14px 字号 / 1.6 行高（多行输入）
- `个人描述`：88px 高（短介绍）
- `textarea radius`：10px（文字区域）
- `switch`：36 × 22px / 18px knob（保存至相册）
- `switch motion`：200ms / 14px 位移（开关变化）
- `error`：#D36B58 / 12px / 1.5（字段错误）
- **空白提交**：未填写正数面积后检查 → 字段旁显示具体原因；标记 aria-invalid 并聚焦输入
- **修正**：重新编辑面积 → 清除原字段错误；保留描述和其他内容
- **计数**：输入描述 → 即时更新当前长度/上限；达到 maxlength 后停止新增
- **关闭**：初始 → 灰色轨道和左侧滑块；不请求相册权限
- **开启**：点击开关 → 品牌轨道和右侧滑块；只更新当前示例状态

来源：`labs/wellcee/source.css`，行 85–99。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/wellcee/form-states.html)

### 户型选择弹层

分类：容器

三个数值列独立调整，确认才提交草稿值。

- 卧室范围 1–9，客厅和卫生间范围 0–6；不能越过边界。
- 中间行用浅灰选中背景，并用更深更大的数字表示当前值。
- 面板内保持草稿；确认写入字段，取消、Esc 或背景点击保留旧值。
- 原型还支持滚轮调整；独立示例以点击相邻数字展示同一状态。

适用：少量整数、组合型字段的移动端选择。

边界：每一次滚动都立即提交，导致取消无效。

- `layout-sheet radius`：16px 16px 0 0（底部选择器）
- `head height`：48px（取消、标题和确认）
- `wheel row`：44px（相邻数值行）
- `selected highlight`：#F3F3F3 / 12px radius（当前选中背景）
- `selected type`：18px / 500（当前数字）
- **打开**：点击户型 → 复制当前值到面板草稿；保持字段值不变
- **调整**：点击上下相邻数字 → 中间数字与高亮同步；只修改草稿
- **到达边界**：卧室 1/9 或客厅卫生间 0/6 → 越界选项不可操作；不生成非法组合
- **取消**：取消、Esc、背景 → 关闭面板；回到原户型
- **确认**：点击确认 → 字段显示新户型；关闭面板并还原焦点

来源：`labs/wellcee/source.css`，行 142–161。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/wellcee/layout-dialog.html)

### 提交与审核状态

分类：业务模式

把字段校验、审核反馈和后续查看连接起来。

- 完整原型检查类型、户型、面积、合租卧室类型、楼层整数、位置、照片、租期、租金和押金。
- 本页面只截取位置、月租金和 3 张照片，明确标记为局部流程演示；不等同完整发布表单。
- 提交结果写“已提交，审核中”，避免把排队审核写成已公开发布。
- 审核提示给出 24 小时内审核、查看房源和发布规则入口；这里展示原型文案，不承诺真实平台审核时效。

适用：提交不会立即公开，需要后续审核的内容。

边界：用成功图标暗示已审核通过，或让静态演示向真实服务提交。

- `result width`：300px（提交反馈卡）
- `result radius`：7px（卡片圆角）
- `result action`：44px 高 / 13px radius（查看房源）
- `result title`：16px / 600（审核中标题）
- **缺少信息**：空白提交或数量不足 → 显示具体缺失字段；聚焦第一个需要处理的位置
- **信息齐备**：填写位置、正数月租金、3 张示例图 → 出现审核反馈卡；仅当前页面模拟，不发送数据
- **审核中**：反馈卡已打开 → 品牌色头部和完成符号；说明审核状态与原型时效文案
- **查看规则**：点击发布规则 → 解释审核与未通过处理方式；可关闭回到表单

来源：`labs/wellcee/source.css`，行 131–141。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/wellcee/submission-flow.html)

## OKI · 伙伴界面

系统玻璃控件、消息、语音状态与记事本 · 组件示例不含角色 3D

来源：现有独立原型工作区 · Figma 35:3426 对应 CSS 2026-11-11 · 快照 2026-12-04

### 视觉表面与透明度

分类：视觉

沿用现行 Figma 35:3426 对应 CSS：玻璃用于控件，正文使用不透明表面。

- 当前 CSS 后半部分覆盖了早期暖色方案，本分支以覆盖后的 #F2F2F7 / #007AFF 为准。
- 玻璃只用于导航和控件；成组正文用白色不透明背景保证阅读。
- 背景和两个入口插图复用已存在的小型静态素材；不加载角色模型，不复现整个 3D 场景。
- 降低透明度会替换玻璃为不透明表面；系统减少动态和增加对比度偏好继续生效。

适用：OKI 主场景导航、工具与偏好界面。

边界：把整页正文都变成玻璃，或把组件样例说成完整角色 3D 复现。

- `--paper`：#F2F2F7（页面背景）
- `--ink`：#1C1C1E（正文）
- `--muted`：#6E6E73（次级文字）
- `--accent`：#007AFF（主行动）
- `glass`：blur(22px) saturate(150%)（控件背景）
- `round-button`：44 × 44px（圆形图标控件）
- `font`：SF Pro Text / PingFang SC / system（系统字体栈）
- **标准透明度**：默认 → 半透明渐变、内侧高光和细描边；背景透过玻璃控件
- **降低透明度**：开启设置或系统偏好 → 实色 #F4F4F6；去除背景滤镜
- **声音关闭**：点击声音 → 图标变为关闭状态；只改变本地界面偏好
- **按下**：点击入口 → 入口缩放到 .98；160ms 转换；减少动态时移除

来源：`labs/oki/source.css`，行 69–84、102–109、183–206。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/oki/surfaces.html)

### 主场景入口与分组导航

分类：导航

主场景保留记事本与小小世界，次级能力放进分组面板。

- 两个任务入口保留插图、名称和一句说明，不用无标签图标代替。
- 更多面板通过行列表组织伙伴档案、功能和设置；实际原型还包含角色与能力等更深页面。
- 独立示例选择后显示目的；不复制原账号、伙伴记录或任何真实活动数据。

适用：以角色场景为中心，旁边提供少量工具时。

边界：给每个低频功能放一个常驻悬浮按钮。

- `portal`：75px 高 / 26px radius（首页任务入口）
- `portal title`：17px / 400 / 1.4（任务名）
- `portal subtitle`：12px / 300 / 1.4（任务说明）
- `grouped-list`：20px radius / #FFFFFF（次级导航组）
- `row`：≥56px / 17px（可点击导航行）
- **打开更多**：点击圆形更多按钮 → 出现底部面板及白色分组；焦点限制在当前弹层
- **选择入口**：点击导航行 → 关闭面板并显示目的；完整产品应进入对应页面
- **主页快捷入口**：点击记事本或小小世界 → 显示已选择任务；保留明确任务名称
- **退出面板**：关闭、Esc 或背景 → 恢复原场景；回到更多按钮

来源：`labs/oki/source.css`，行 102–109、133–147。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/oki/navigation.html)

### 输入与消息气泡

分类：输入

输入框根据内容切换发送状态，消息采用左右气泡。

- 消息输入上限 500 字，空白不能发送；有内容时显示发送按钮。
- 输入框 56px 高、28px 圆角，内部圆形控件 44px，发送按钮 38px。
- 用户和伙伴使用不同背景和圆角尾部方向；长文本允许换行。
- 示例只新增用户气泡，不生成假 AI 回复；所有输入用 textContent 显示。

适用：主场景消息输入和轻量会话。

边界：用假回复掩盖尚未接入的服务，或允许连续空白消息。

- `message-field`：56px 高 / 28px radius（输入容器）
- `input type`：17px / 1.4（消息输入）
- `home-send`：38 × 38px / #1C1C1E（发送动作）
- `bubble`：15px / 20px radius（会话气泡）
- `bubble fills`：#E9E9EB / #D9EAFF（伙伴 / 用户）
- **空**：未输入或清空 → 发送按钮隐藏；不能创建空消息
- **已输入**：输入非空文本 → 显示黑色发送按钮；可点击或 Enter 提交
- **已发送**：提交非空文本 → 右侧出现用户气泡；清空输入并保留焦点
- **语音入口**：点击麦克风图标 → 出现入口说明；不请求权限，可到语音状态示例查看

来源：`labs/oki/source.css`，行 115–127、150–155。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/oki/composer.html)

### 语音权限与录音状态

分类：反馈

完整展示权限等待、拒绝、录音、失败和录好待发送的视觉状态。

- 开始前先处理浏览器支持和麦克风权限；权限等待时主按钮禁用。
- 正在录音用红色操作、计时和呼吸反馈，结束后才显示预览和发送。
- 权限拒绝、设备不支持、中断和空音频各自给出可理解的原因及文字输入退路。
- 本例通过状态按钮模拟，不请求麦克风、没有音频播放和真实录制。原型真实录音最长 60 秒；示例固定展示 00:08。

适用：设备权限与媒体采集存在多个中间状态时。

边界：让权限等待看起来已经在录音，或在规范网站真实请求麦克风。

- `record-time`：32px / 500 / tabular-nums（计时）
- `record-status`：14px / 1.6（状态说明）
- `recording`：#FF3B30（录音状态主操作）
- `pulse`：1.2s infinite（录音呼吸；减少动态时关闭）
- **初始**：进入语音面板 → 00:00 和开始录音；等待用户操作
- **权限等待**：状态示例选择权限等待 → 提示允许麦克风，按钮禁用；选择其他示例状态继续；不触发系统权限
- **权限拒绝或不支持**：选择错误状态 → 解释原因和文字替代路径；可重新选择状态
- **录音中**：点击开始或重新录音 → 00:08、红色按钮、呼吸圆形；点击结束进入录好状态
- **录音完成**：点击结束 → 显示预览占位区和发送按钮；只有此时才可发送
- **录音中断或空音频**：选择对应状态 → 显示具体失败原因；提供重新录音
- **已发送**：点击发送语音 → 显示已发送到本地示例会话；未连接识别或 AI 服务

来源：`labs/oki/source.css`，行 156–166。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/oki/voice-states.html)

### 偏好设置与清空确认

分类：操作

系统式分组设置，破坏性操作单独确认。

- 声音开关用绿色表达开启，次级文字解释降低透明度的作用。
- 清空聊天记录前说明不可恢复，并明确记事本会保留。
- 确认面板包含保留记录和清空两个清晰动作；关闭或取消不改变数量。
- 本例只清空两条匿名示例计数，不访问用户浏览器中的原项目存储。

适用：偏好开关与不可逆内容管理。

边界：把删除做成无说明的图标点击，或把清空聊天连带删除笔记。

- `settings title`：34px / 1.25（页面标题）
- `group caption`：13px / #8E8E93（分组标题）
- `system-switch`：49 × 30px / 26px knob（系统开关）
- `switch motion`：200ms / 19px 位移（开关状态转换）
- `on / destructive`：#34C759 / #FF3B30（开启 / 清空）
- **默认**：打开设置 → 声音开启、2 条示例记录；显示当前值
- **改变偏好**：点击声音或降低透明度 → 开关/图标/表面同步变化；只在本页生效
- **请求清空**：点击清空聊天记录 → 出现确认面板；先保留原数量
- **保留**：点击保留记录或退出 → 关闭面板；2 条示例不变
- **确认清空**：点击红色动作 → 显示暂无记录；提示聊天记录已清空

来源：`labs/oki/source.css`，行 167–190。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/oki/settings.html)

### 记事本保存流程

分类：业务模式

从空态到输入、保存和内容回看，保留原型 2000 字与 30 条限制。

- 空白保存应返回编辑区，不创建空笔记。
- 每条笔记上限 2000 字，最多保留最近 30 条，新笔记置顶。
- 保存后清空编辑框，显示确认并立即呈现新笔记。
- 原型支持本地存储；规范示例改为内存状态，不读取或保存真实笔记。

适用：捕捉短念头、轻量记录与本地保存反馈。

边界：把演示保存承诺为账号云同步，或保存空白占位条目。

- `editor`：16px / 18px radius（笔记输入）
- `saved-note`：18px radius / 1.7 行高（已保存笔记）
- `limit`：2000 字 / 30 条（原型容量）
- `primary`：≥48px / 24px radius / 16px（保存动作）
- **空态**：没有笔记 → 说明还没有笔记；邀请记录一件小事
- **空白提交**：编辑器留空 → 提示写一点内容；焦点返回编辑器
- **输入**：填写内容 → 多行编辑区域；浏览器按 maxlength 限制长度
- **已保存**：点击保存 → 新笔记置顶、编辑区清空；保留至当前示例关闭
- **达到容量**：超过 30 条 → 仅显示最新 30 条；移除最旧的示例笔记

来源：`labs/oki/source.css`，行 43–46、59–60、148–150。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/oki/notebook.html)

### 通话浮层与结束

分类：容器

复用原型已有的通话界面演示：进入、驻留和结束。

- 通话使用独立入口和底部面板，避免与文字输入的发送动作混淆。
- 面板持续显示结束动作，退出后回到原页面。
- 原项目此功能本身就是界面演示；本分支同样不连接麦克风或实时服务。
- 保持 30px 顶部圆角、32px 关闭控件和 48px 主动作的同一容器系统。

适用：独立任务在主场景之上暂时展开时。

边界：让用户误以为已经建立真实音频通话，或隐藏退出入口。

- `overlay`：#00000026 / blur(4px)（场景降级）
- `sheet`：30px 30px 0 0 / 28px 20px 30px（底部面板）
- `sheet title`：25px / 650（面板标题）
- `close`：32 × 32px（退出控件）
- `sheet enter`：200ms / translateY(20px)（进入动效；减少动态时关闭）
- **打开**：点击通话入口 → 出现图标、状态说明和结束按钮；焦点进入面板
- **驻留**：面板打开 → 持续显示结束通话；无录制、无网络连接
- **结束**：点击结束通话 → 面板关闭，显示已结束；恢复入口焦点
- **关闭**：Esc、关闭按钮或背景 → 同样退出当前面板；保留原场景

来源：`labs/oki/source.css`，行 24–30、53–57、133–139。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/oki/call.html)

## 求职工作台

蓝灰桌面工作台 · 匿名组件模式与操作边界

来源：Job-Hunting-Helper / web/src · 2026-12-04 本地源码快照；未读取简历、个人任务或接口配置

### 蓝灰操作台的基础层级

分类：视觉

白色面板放在浅灰背景上，蓝色集中用于导航与操作。

- 源码基底为 #F7F8FA，文字 #263247，字体 Inter 与系统回退。
- 主导航强调 #1978E6，常用操作按钮 #176CC3；两者按已有角色保留。
- 详情面板 9px 圆角、18px 22px 内边距和 1px #E8ECF1 边框。
- 本例以组件角色展示颜色，不复刻真实岗位与个人资料。

适用：求职工作台的列表、配置与详情。

边界：不要改成猫听黑色舞台，也不要借用电商品牌黄。

- `page`：#F7F8FA（页面底色）
- `ink`：#263247（主文字）
- `nav active`：#1978E6（当前导航）
- `action`：#176CC3（主要操作）
- `detail radius`：9px（详情面板）
- **默认**：初始 → 白面板、浅灰底；信息层级稳定
- **聚焦**：Tab或点输入 → 浅蓝焦点环；与普通边框区分

来源：`web/src/style.css`，行 1–8, 50–149, 739–777；web/src/features/jobs/details.css 1–19。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/jobs/visual.html)

### 按任务组织的侧栏

分类：导航

工作台统领采集与监测，配置作为独立入口。

- 主侧栏 252px、白底与细右边框；品牌行高 72px。
- 工作台下的采集任务、监测任务使用缩进与左侧细线表达从属关系。
- 当前入口同时改变底色、字色和 aria-current。
- 本例窄屏切为横向入口属于 Web 展示补充，不声称与原页面全部断点相同。

适用：跨多个任务阶段的桌面工具。

边界：不要按底层模块名替代用户工作流程。

- `.workspace-sidebar`：252px（主导航宽度）
- `.sidebar-child active`：#EAF3FF / #1978E6（当前项）
- `.sidebar-parent radius`：9px（分组入口）
- **工作台**：选择工作台 → 父级高亮；显示总览
- **采集/监测**：点击子项 → 缩进项高亮；主内容随任务切换
- **配置**：选择配置 → 独立项高亮；不混入子任务

来源：`web/src/components/WorkspaceSidebar.jsx`，行 1–33；web/src/style.css 50–139。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/jobs/navigation.html)

### 中文输入法安全的标签输入

分类：输入

空格或回车添加，去重，退格删除最后一个标签。

- 标签输入容器可换行，最小高 43px，9px 圆角，聚焦时浅蓝环。
- 组合输入过程中不拆词；compositionend 后再处理分隔，避免中文候选确认被误当提交。
- 空格或 Enter 加入，去重，空输入 Backspace 删除末项，失焦补录未提交文字。
- 本例只使用通用能力关键词，不读取真实求职偏好。

适用：城市、关键词等短集合输入。

边界：不要用 keydown 抢走中文输入法的 Enter 确认。

- `.tag-input`：min-height43px / gap9px（输入容器）
- `.tag-input-chip`：29px min / radius7px（标签）
- `focus ring`：0 0 0 3px #E5F2FF（焦点提示）
- **输入中**：键入词语 → 保留输入值；等待确认
- **组合输入**：中文输入法候选 → 不拆分候选文字；确认后再提交
- **已添加**：空格/Enter/失焦 → 生成去重标签；可单独删除

来源：`web/src/components/TagInput.jsx`，行 1–58；web/src/components/TagInput.css 1–79。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/jobs/tags.html)

### 分类计数与搜索的关系

分类：导航

分类只改变同一结果集合的视图，空结果保留可恢复解释。

- 原工具栏显示全部、高分、已招呼、高分未招呼、操作失败、本轮新增等分类与数量。
- 搜索与分类共同约束结果；忙碌时锁定查询条件，避免处理中悄悄改变目标集合。
- 未采集与筛选无结果分别表达；本例用三条匿名数据模拟，不实现原工作台复杂布尔查询语法。

适用：同一集合的多种状态视图。

边界：不要把筛选无结果误报为没有任何业务数据。

- `.inbox-tabs gap`：8px（分类节奏）
- `tab/control height`：36px（紧凑工具栏）
- `toolbar radius`：7px（搜索与按钮）
- **有结果**：匹配关键词 → 列表与计数一致；保留当前分类
- **无匹配**：输入不存在的关键词 → 没有符合条件的岗位；调整筛选恢复
- **忙碌**：勾选处理状态 → 分类与搜索禁用；不改变处理中集合

来源：`web/src/features/jobs/JobToolbar.jsx`，行 3–41；web/src/features/jobs/JobList.jsx 20–25, 60–74。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/jobs/filters.html)

### 横向列表中的内嵌详情

分类：容器

列表可横向浏览，展开详情仍使用当前容器的可读宽度。

- 源码岗位表 min-width 1040px，在 table-scroll 内横向滚动，不将全部列硬挤窄。
- 展开详情使用当前 table 容器宽度，定位在左侧，避免详情跟随超宽表格伸出视口。
- 详情卡正文 pre-wrap、1.75 行高，长描述最大高 420px 后滚动。
- 原分页每页 15 条；本例使用 3 条以便验证上一页、下一页与详情状态。

适用：具有多列结构与长详情的桌面工作台。

边界：不要让详情正文跟随1040px表宽溢出屏幕。

- `.job-list-table min-width`：1040px（完整桌面数据列）
- `detail width`：calc(100cqw - 44px)（跟随可视容器）
- `page size`：15（原源码分页；演示3条）
- **收起**：默认 → 紧凑数据行；保留全局扫描
- **展开**：点击详情 → 行下方可读详情卡；再次点击收起
- **分页边界**：第一页或末页 → 相应按钮禁用；不进入无效页

来源：`web/src/style.css`，行 780–818；web/src/features/jobs/details.css 1–50；web/src/lib/pagination.js 1。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/jobs/table.html)

### 批量操作与处理中的锁定

分类：操作

选择数量、当前动作和进度同时可见，忙碌时阻止重复操作。

- 原批量面板宽190px，12px圆角，右侧固定，清楚显示选择数量和进度。
- 无选择不能批量删除或评分；处理中禁用重复操作、关闭和改变选择。
- 点击面板外空白可退出，但点击其他交互控件不误关；忙碌时不允许空白退出。
- 本例将面板嵌入预览布局，动作仅修改内存中的匿名记录，不连接真实任务。

适用：多对象批处理且需要观察结果时。

边界：不要让批处理中途换集合，也不要把模拟动作连接到真实投递或消息。

- `.bulk-actions width`：190px（批量面板）
- `.bulk-actions padding`：14px（内部留白）
- `.bulk-actions gap`：8px（动作节奏）
- **未选择**：取消全部勾选 → 数量0，动作禁用；不能误执行
- **已选择**：勾选记录 → 数量更新；可模拟评分
- **处理中**：开始模拟 → 进度逐项更新；锁定选择与重复动作

来源：`web/src/features/jobs/BulkActions.jsx`，行 1–18；web/src/hooks/useCloseOnOutsideBlank.js 1–25；web/src/style.css 1027–1067。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/jobs/batch.html)

### 当前阶段与可进入阶段

分类：业务模式

当前位置、已访问和可执行下一步分别表达。

- 原状态节点112×34px，节点间距28px，已到达阶段与下一可用动作区分。
- current使用aria-current，查看选择使用aria-pressed，两者不是同一维度。
- 未到达且不可进入的阶段禁用；评分不足时下一动作受限，不伪装成已推进。
- 本例用HTML节点演示状态，未复制原WebGL连接线，也不执行真实招呼动作。

适用：结果存在业务生命周期与阶段权限时。

边界：不要把“正在查看哪个阶段”混同于任务已到哪个阶段。

- `NODE_WIDTH / HEIGHT`：112 × 34px（阶段节点）
- `NODE_GAP`：28px（阶段距离）
- `current background`：#D9F2E5（当前位置）
- **已评分**：选择已评分且达阈值 → 当前评分、下一阶段可用；可查看下一阶段示意
- **低于阈值**：选择低于阈值 → 下一阶段禁用；不误推进
- **已招呼**：选择已招呼 → 历史阶段可查看；不重复发送

来源：`web/src/components/StatusFlow.jsx`，行 6–10, 34–42, 73–99；web/src/features/jobs/details.css 53–79。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/jobs/status-flow.html)

### 草稿、保存与不确定结果

分类：输入

生成、修改、保存和发送状态分别可见，不确定时阻止自动重发。

- 原招呼语最多300字，编辑区最小高116px、7px圆角、1.6行高。
- 未保存、已保存、发送中、结果待确认分别表达；发送确认说明对象。
- 源码遇到unknown状态提示人工核查，系统不自动重发；确认未发送后才解除锁定。
- 本例按钮统一写“模拟”，仅操作匿名草稿和本地状态，不发送给任何人。

适用：需要人为确认内容和外部结果的任务。

边界：不要将网络超时直接当失败重发，也不要把示例接入真实联系人。

- `MAX_GREETING_LENGTH`：300（输入上限）
- `textarea min-height`：116px（草稿区域）
- `textarea radius`：7px（编辑容器）
- **草稿**：修改文本 → 尚未保存与字数；可保存
- **处理中**：点击模拟提交 → 按钮与输入禁用；阻止重复
- **结果不确定**：模拟返回unknown → 警告与人工核查入口；不会自动重发

来源：`web/src/features/jobs/GreetingComposer.jsx`，行 5–108；web/src/features/jobs/details.css 93–123。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/jobs/draft.html)

## 毕设小程序

记录与见证研究原型 · rpx 基础样式与可见性模式

来源：bishe-miniprogram / miniprogram · 2026-12-04 读取的研究原型源码；不代表完成上线或通过隐私验收

### 独立的 rpx 视觉基础

分类：视觉

研究原型的色彩、字号与空间集中在 theme.wxss。

- 源码把颜色、字号、间距集中定义，页面通过变量使用；导航栏在app.json单独定义白底黑字。
- 标题34rpx、正文30rpx、辅助24rpx，正文行高1.7。
- 空间8/16/24/40rpx，圆角8rpx，边框1rpx；与微信个人参考8pt网格并非同一套token。
- 本例按750rpx对应容器宽度换算，显示的是Web适配示意，不是微信真机渲染验收。

适用：“记录与见证”原型页面。

边界：不要把本套rpx参数称为跨项目微信官方规范。

- `--color-text`：#1A1A1A（正文）
- `--color-notice`：#576B95（已见证提示）
- `--color-danger`：#D93025（删除等危险）
- `--font-size-body`：30rpx（主体文本）
- `--radius`：8rpx（输入与柔和容器）
- **375宽**：选择375px → 30rpx约15px；保留比例关系
- **320宽**：选择320px → rpx按容器收缩；参数本身不改变

来源：`miniprogram/styles/theme.wxss`，行 1–31；miniprogram/app.wxss 1–103。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/miniprogram/tokens.html)

### 任务入口与条件显示

分类：导航

主入口先支持写作，其他能力按任务明确命名。

- 首页依次提供写一条、时间线、见证、提示、我的数据与联系研究者。
- “提供正文”仅在provideEnabled为真时出现，未开放的能力不作为可用入口。
- 通知区仅在存在通知时显示，不在常态留下空容器。
- 本例入口切换只展示匿名说明；没有研究者联系信息或真实内容。

适用：功能存在权限或阶段前置条件的简洁首页。

边界：不要为凑齐导航暴露尚未开放的内容提供入口。

- `.page padding`：40rpx 24rpx（页面边距）
- `.section margin`：40rpx（任务分组）
- `primary action`：小程序原生type=primary（Web示例按钮为说明性绘制）
- **未开放**：关闭提供正文 → 入口隐藏；不暗示尚不可用的权限
- **已开放**：打开开关 → 出现提供正文；仍需逐条选择
- **有通知**：打开通知示例 → 显示通知容器；可进入对应匿名记录

来源：`miniprogram/pages/home/home.wxml`，行 1–19。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/miniprogram/home.html)

### 测试说明与确认状态

分类：业务模式

先呈现说明，再通过明确动作进入研究原型。

- 源码将测试说明分段显示，确认按钮为“我已了解”。
- 提交期间loading与disabled同时生效；失败解除忙碌状态，允许恢复。
- 本例只提供匿名示例说明，并非真实知情同意文本，不替代研究协议审查。
- Web演示以状态文字模拟小程序loading，保持主动作位置稳定。

适用：进入研究或测试前说明规则与使用范围。

边界：不要把示例文字当作已经批准的真实同意协议。

- `body line-height`：1.7（说明阅读）
- `section gap`：40rpx（分段关系）
- **阅读**：初始 → 分段说明与确认；由用户主动继续
- **提交中**：点击确认 → 同位置显示处理中；禁止重复
- **失败**：模拟失败 → 可再次确认；已读内容保留

来源：`miniprogram/pages/consent/consent.wxml`，行 1–7；miniprogram/pages/consent/consent.js 6–20。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/miniprogram/consent.html)

### 默认仅自己与保存状态

分类：输入

新记录默认私有，公开给见证者需要独立选择。

- compose初始visibility为private，界面显示“仅自己/见证可见”单选。
- 正文输入最多10000字符，textarea高360rpx；保存期间锁定重复提交。
- 保存失败保留内容并解除busy，成功返回上一页面。
- 本例为保护演示边界仅保存到页面内存，并以文案代替真实页面返回。

适用：记录默认需要保留私人边界时。

边界：不要将保存正文隐式等同于向他人提供或公开。

- `--textarea-height`：360rpx（正文输入）
- `maxlength`：10000（原型字段上限）
- `default visibility`：private（默认仅自己）
- **初始**：新建 → 仅自己被选中；不默认共享
- **保存中**：点击保存 → 按钮loading与禁用；不重复写入
- **失败**：模拟失败 → 正文保留；恢复按钮

来源：`miniprogram/pages/compose/compose.js`，行 5–15, 43–77；miniprogram/pages/compose/compose.wxml 1–11。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/miniprogram/compose.html)

### 修改正文与改变可见度分开

分类：操作

内容编辑只处理正文，可见范围在条目页单独调整。

- 编辑已有记录时隐藏新建页的可见度单选，并提示可见度在条目页修改。
- entry.update请求只传正文；可见度通过entry.setVisibility单独动作改变。
- 原界面说明未改动不记一次编辑；本例用前后比较演示该约定，不宣称已验证后端统计。

适用：内容与访问范围具有不同风险时。

边界：不要一次保存意外改变读者范围。

- `edit scope`：text only（正文编辑职责）
- `visibility scope`：entry page（可见范围职责）
- **详情**：初始 → 可见度与正文；可进入编辑或独立改范围
- **编辑**：点击修改正文 → 只有正文编辑；不出现可见度控件
- **未改动**：原样保存 → 编辑计数不增加；回到详情

来源：`miniprogram/pages/compose/compose.wxml`，行 2–10；miniprogram/pages/compose/compose.js 54–58；miniprogram/pages/entry/entry.js 52–58。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/miniprogram/edit.html)

### 追加解释保留原文

分类：业务模式

新的理解作为追加段落留存，原始文字继续可见。

- 条目页把原文与retells分开呈现，追加带序号与时间。
- 追加区明确说明“原文不会变”，textarea使用较小200rpx高度。
- 保存追加后清空输入并重新加载条目；失败保留输入、解除忙碌。
- 本例使用固定匿名内容和示例时间，不读取个人叙事。

适用：需要保留时间层次和原始版本的记录。

边界：不要把追加悄悄覆盖成新的原文。

- `--textarea-height-small`：200rpx（追加输入）
- `.box background`：#F5F5F5（追加段落容器）
- `.pre`：pre-wrap / break-all（保留换行）
- **原文**：初始 → 正文固定；可在下方追加
- **保存追加**：输入后保存 → 新增编号容器；原文字不变
- **忙碌**：保存期间 → 按钮禁用；不产生重复段落

来源：`miniprogram/pages/entry/entry.wxml`，行 4–16；miniprogram/pages/entry/entry.js 34–50。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/miniprogram/append.html)

### 时间线的可见度与追加摘要

分类：导航

在列表里先交代记录的时间、范围和后续变化。

- 时间线每行显示preview、created_at、可见度标签与追加数量。
- 空列表直接写“还没有记录”，没有预设假记录进入真实产品。
- 点击条目进入自身详情；本例的列表全部为明确的匿名示例。
- 独立HTML使用展开详情模拟页面进入，属于演示补充。

适用：个人记录按时间浏览。

边界：不要隐藏可见范围，或只用颜色让用户猜测公开状态。

- `.item padding`：24rpx 0（条目留白）
- `.item border`：1rpx #E5E5E5（列表分隔）
- `.muted font`：24rpx（元信息）
- **有记录**：选择有记录 → 预览与元信息；点击看详情
- **空**：选择空 → 还没有记录；不显示模拟业务数量
- **详情**：点击条目 → 保留可见度与追加说明；可返回列表

来源：`miniprogram/pages/timeline/timeline.wxml`，行 1–8。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/miniprogram/timeline.html)

### 见证保持轻量且不可重复

分类：业务模式

只表达已经看见，不引入评论和评分。

- 见证列表只呈现同组且对方设为见证可见的记录，这是原型界面声明，真实访问控制需由后端另验。
- 按钮忙碌或seen_by_me为真时禁用，防止重复标记。
- 标记后更新已见证文案；页面明确没有评论与打分。
- 本例使用匿名同组内容，不包含真实参与者标识。

适用：需要弱关系反馈但不希望评价内容的记录场景。

边界：不要把见证扩展成点赞排名、评论区或质量评分。

- `mark disabled`：busy || seen_by_me（防止重复）
- `notice color`：#576B95（记录被见证的提示）
- **未标记**：初始 → 可点击见证动作；只表达一次
- **处理中**：点击动作 → 禁用与loading；不重复发送
- **已标记**：模拟完成 → 已看过且禁用；不出现评分入口

来源：`miniprogram/pages/witness/witness.wxml`，行 1–9；miniprogram/pages/witness-entry/witness-entry.wxml 1–12；witness-entry.js 20–35。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/miniprogram/witness.html)

### 导出与分范围删除

分类：操作

删除正文与删除所有数据具有不同后果，必须分别说明。

- 我的数据页先提供导出和复制，再分为“只删正文”与“全部删除”。
- 源码确认文案：只删正文保留不含正文的匿名操作记录；全部删除涵盖账号、记录与操作记录。
- 本例仅对三条内存字段执行模拟，不删除任何本机文件或研究数据。
- 前端描述不构成后端删除证明；真实产品需验证删除范围与不可恢复性。

适用：用户需要掌控自己的记录时。

边界：不要用相同模糊文案混淆两种删除，也不要先删后解释。

- `danger`：#D93025（破坏性动作）
- `delete modes`：text_only / all（分别表达后果）
- **导出**：点击导出 → 展示匿名文本与复制；不读取真实数据
- **待确认**：点击删除模式 → 说明对应范围；取消保持原状态
- **模拟删除**：确认 → 只改变所选范围；可以重置演示

来源：`miniprogram/pages/mydata/mydata.wxml`，行 1–14；miniprogram/pages/mydata/mydata.js 7–38。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/miniprogram/data-control.html)

### 逐条选择是否提供正文

分类：业务模式

开放提供能力后，参与者仍逐条决定并可以取消。

- provideEnabled只是功能开放条件，不等于自动提供所有正文。
- 列表中每条记录显示“提供这条”或“已提供，点此取消”。
- 未开放状态说明当前不能提供，开放后仍强调只导出明确选中的记录。
- 本例仅模拟UI选择，不证明原后台导出权限已经经过验证。

适用：内容提供与日常记录分离的研究原型。

边界：不要把功能开放误写成全部同意，不自动勾选所有内容。

- `provided`：逐条布尔状态（独立授权）
- `enabled`：阶段开关（能力开放条件）
- **未开放**：关闭开关 → 说明不可提供；不展示选择动作
- **未提供**：开放后初始 → 提供这条；默认不提供
- **已提供**：点击某一条 → 已提供，点此取消；可撤回该条选择

来源：`miniprogram/pages/provide/provide.wxml`，行 1–16；miniprogram/pages/provide/provide.js 5–24。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/miniprogram/provide.html)

## 网站体检 · 诊断插件

记录、解释、脱敏与本地导出的过程界面

来源：网站体检 2.0 · extension 现行源码 · 3775a74 · 工作区快照 2026-12-04

### 浅绿界面与响应式密度

分类：视觉

现行插件用浅绿底、深绿正文和白色信息卡降低持续采集的视觉负担。

- 主容器最大 1080px，内边距 30px 28px；680px 以下改为 18px 14px。
- H1 32px，小屏 26px；正文 14px、行高 1.6，分组标题 17px。
- 卡片圆角 14px、内边距 20px，小屏 16px；四列表单和统计在 680px 以下变两列。

适用：短时诊断工具与采集过程页面。

边界：把品牌电商黄色或营销大标题复制进诊断工具。

- `page`：#f3f6f2（页面底色）
- `ink`：#173c38（正文）
- `action`：#1d6053（主操作）
- `card border`：#dce5dd（白卡边界）
- `focus`：3px #7cb59e（键盘焦点）
- **默认**：进入页面 → 浅绿底与白卡；保持内容层级
- **焦点**：Tab 选中色样 → 可见焦点圈；用键盘选择与读取

来源：`extension/style.css`，行 1–1。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/diagnostics/tokens.html)

### 测试地址校验

分类：输入

在打开新标签页之前验证协议与凭据，错误显示在原操作位置。

- 输入框 padding 12px、圆角 8px、边框 #bdd0c4、继承正文字号。
- 仅接受 http / https；URL 中出现用户名或密码即拒绝。
- 验证失败保留用户输入，不开始采集；状态区 role=status、aria-live=polite。

适用：用户指定诊断目标的入口。

边界：直接打开未校验地址，或把密码放进 URL。

- `URL radius`：8px（输入外框）
- `URL border`：#bdd0c4（默认边框）
- `URL padding`：12px（输入内边距）
- **可用地址**：输入 https 地址后验证 → 绿色状态区；仅本地校验
- **无效地址**：缺协议、非 http(s) 或带凭据 → 说明修正方法；保留当前输入

来源：`extension/capture.js`，行 32–35。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/diagnostics/url-validation.html)

### 环境信息四列表单

分类：输入

用固定枚举解释采集环境，允许“不确定”，避免逼迫用户猜测。

- 四个字段为网络、VPN／代理、登录入口、现象；不要混成自由文本。
- 默认值来自实际控件：前三项 unknown，现象 slow。
- core.context 对非法枚举回落到各数组首值；这是数据校验，不等于 UI 默认值。
- 标签 12px / 600、控件 14px、间距 14px；小屏两列。

适用：诊断报告的背景信息。

边界：根据现象自动猜测 VPN 或故障原因。

- `grid`：4 → 2 列（680px 断点）
- `gap`：14px（字段间距）
- `select radius`：7px（选择控件）
- `label`：#4c6962 / 12px / 600（字段说明）
- **未说明**：保留默认选择 → 不确定选项可见；不制造环境结论
- **已选择**：改变任一字段 → 显示枚举快照；保留独立字段

来源：`extension/capture.html`，行 4–4。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/diagnostics/context.html)

### 采集生命周期与按钮权限

分类：操作

五阶段状态机决定哪些操作可用，并在采集中锁定环境。

- idle → starting → recording → stopping → stopped；准备、采集、停止中禁用重新开始。
- 只有 recording 可停止；只有 stopped 可导出；记录期间锁定地址和环境。
- 现行 update 只改 badge 文本，未添加 CSS 的 recording / stopped 类；本示例忠实保留此现状。
- 真实采集上限约 10 分钟；演示以短延迟模拟，不请求调试权限。

适用：需要连续收集信息的工具。

边界：让停止与导出在尚无数据时看似可用。

- `button radius`：8px（操作按钮）
- `disabled opacity`：0.4（不可用操作）
- `danger`：#9e4c36（停止操作）
- `auto stop`：600000ms（真实采集上限）
- **准备**：开始采集 → 正在准备…；控件禁用；防重复启动
- **采集中**：准备完成 → ● 正在采集；仅停止可用
- **已停止**：停止完成 → 导出按钮启用；保留本轮结果

来源：`extension/capture.js`，行 12–20。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/diagnostics/capture-lifecycle.html)

### 四项统计与事件计数

分类：反馈

显示观测事实，而不是凭单个指标宣判根因。

- 四项为记录请求、尚未完成、HTTP 错误／请求失败、视频事件。
- 错误数使用 httpErrors + failed；取消请求单独计数，不归为失败。
- 数字 28px / 650、等宽数字；卡背景 #e8eee5、圆角 12px。
- 现行界面最多每秒更新一次，避免每个网络事件都重排。

适用：采集期间轻量进度反馈。

边界：用请求总耗时相加表达页面耗时。

- `count`：28px / 650（统计数字）
- `number style`：tabular-nums（计数对齐）
- `stat fill`：#e8eee5（统计块）
- `render interval`：1000ms（真实界面刷新）
- **等待中**：创建请求 → pending +1；totalMs 保持 null
- **失败**：注入匿名失败事件 → 错误数 +1；保留失败类型
- **视频事件**：注入 waiting → 视频事件 +1；不直接等同播放卡顿

来源：`extension/tracker.js`，行 80–80。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/diagnostics/statistics.html)

### 概况与未知值表达

分类：文案

未知保留为未知；慢请求是线索，页面与视频事件分别解释。

- 概况正文为 13px 的预格式文本，自动换行，最大高 400px 可滚动。
- 未完成请求 totalMs 为 null；停止时 elapsedAtStopMs 只是已观察时长。
- 首次内容绘制未观察到时显示“尚未观测到”；视频首帧缺失显示“未知”。
- 发送前等待包含多种阶段，不能写成 CPU 阻塞或服务器处理时间。

适用：不完整诊断数据的解释。

边界：将 null 写成 0，或将等待次数写成卡顿次数。

- `overview font`：13px（采集概况）
- `overview max-height`：400px（长报告滚动）
- `slow threshold`：≥3000ms（已完成慢请求线索）
- **信息不足**：没有绘制事件 → 尚未观测到；不填入零
- **观测到首屏**：加入匿名 FCP → 显示毫秒值；仍不证明网站完全可用

来源：`extension/capture.js`，行 20–32。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/diagnostics/observation.html)

### 路径脱敏与范围披露

分类：业务模式

默认路径使用本轮别名；原始路径作为明确、可见的选项。

- 默认删去所有查询参数和片段；常见路由词保留，其余路径片段映射成本轮编号。
- 勾选原始路径只改变 pathname，参数和片段仍然删除。
- data scope 用原生 details / summary 折叠，重要的路径提醒紧邻复选框。
- 旧 core 含 1.0 DevTools 报告文案；现行 2.0 范围以 Tracker.report 与 capture.html 为准。

适用：向其他人分享诊断文件之前。

边界：把诊断工具的原始路径选项默认打开。

- `option font`：13px（隐私选项）
- `details body`：13px（范围说明）
- `notice fill`：#fff1d7（需要知情的提示）
- **默认脱敏**：输入匿名 URL → 替换非常见路径；同轮编号稳定
- **保留路径**：勾选选项 → 显示原始路径；始终删参数和片段
- **范围展开**：点击说明 → 显示采集边界；不隐藏必要提醒

来源：`extension/tracker.js`，行 12–17。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/diagnostics/privacy.html)

### 本地导出与结果留存

分类：操作

停止后提供机器可读 JSON 和可直接阅读的文字摘要。

- 仅停止后允许导出；导出通过 Blob 与临时链接下载，不上传。
- JSON 保留结构数据；文字摘要提供概况与会话背景。
- 再次开始会替换当前记录，实际采集先要求确认已有数据已导出。
- 当前 2.0 报告 schemaVersion 为 site-diagnostics/2；不要误用共享 core 的旧版 report。

适用：将匿名诊断结果交给技术同事。

边界：自动上传，或把报告编号当作服务器关联 ID。

- `JSON type`：application/json（结构数据下载）
- `text type`：text/plain;charset=utf-8（可读摘要）
- `URL release`：60000ms（释放 Blob URL）
- **记录完成**：停止采集 → 导出按钮可用；保留一轮结果
- **导出**：选择 JSON 或摘要 → 状态提示文件类型；只创建本地文件

来源：`extension/capture.js`，行 75–76。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/diagnostics/export.html)

## LitFlow · 论文工作台

暖白阅读空间、文献筛选与本地归档

来源：LitFlow 0.1 · React/Tailwind 现行源码 · 3775a74 · 工作区快照 2026-12-04

### 暖白色板与阅读字阶

分类：视觉

以 13px 正文和暖白分层建立紧凑的个人阅读工作台。

- 页面 #F1EFE8、次级背景 #F7F6F2、卡片 #FFFFFF，避免大面积纯灰。
- 正文 13px / 1.6；辅助 11–12px；标题 15、18、22px，按内容层级使用。
- 正文使用系统中文无衬线栈；Source Han Serif SC / Songti SC 只用于衬线角色。
- 圆角 md 8、lg 12、xl 16；line 为黑 8% 透明度，strong 为 16%。

适用：研究资料、笔记与知识工作台。

边界：把 32px 电商标题当作后台默认标题。

- `bg.tertiary`：#F1EFE8（页面底）
- `ink.primary`：#1F1F1D（主要文字）
- `ink.secondary`：#5F5E5A（正文辅助）
- `ink.tertiary`：#888780（元信息）
- `base`：13px / 1.6（正文）
- `card`：12px radius / 20px padding（信息容器）
- **默认**：进入页面 → 三层暖白背景；保持文字对比
- **色样选择**：选择视觉角色 → 显示对应值；仅检查当前 token

来源：`tailwind.config.js`，行 1–64。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/litflow/tokens.html)

### 固定侧栏与双行导航

分类：导航

224px 侧栏把目的地与用途说明分开，减少图标猜测。

- 侧栏固定 w-56，即 224px，不随内容收缩；白底与右边细线分割。
- 每项标题 13px、说明 11px；间距 4px，点击区 px-3 py-2、圆角 8px。
- 当前项浅暖白背景与深色文字，其他项 hover 同背景。
- 现行源码没有移动端收起机制；小屏布局是后续需补的能力，不能宣称已具备。

适用：四个稳定一级目的地。

边界：继续塞入长目录而不重新设计导航层级。

- `sidebar width`：224px（固定导航）
- `item padding`：8px 12px（命中区域）
- `active background`：#F7F6F2（当前页面）
- `hint`：11px #888780（用途说明）
- **当前页**：点击导航项 → 浅底深字；同步主区标题与 aria-current
- **悬停**：指针进入 → 浅底过渡；保持导航宽度

来源：`src/components/Sidebar.tsx`，行 1–49。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/litflow/sidebar.html)

### 页标题与辅助信息

分类：容器

标题保持短而稳定，右侧容纳截断的背景说明与当前操作。

- 头部白底，左右 16px、上 24px、下 20px，底部细线。
- 标题 15px / 500、行高 28px，shrink-0；不挤压标题。
- 右区 11px、间距 12px、min-width:0；长说明只截断，不撑宽页面。

适用：工作台一级页面标题。

边界：把多段操作说明硬塞进标题行。

- `heading`：15px / 500 / 28px（页面标题）
- `padding`：24px 16px 20px（头部留白）
- `subtitle`：11px #888780（背景信息）
- **普通说明**：短文本 → 标题与操作并排；保证扫描效率
- **长说明**：切换长文本 → 单行省略；完整值通过 title 保留

来源：`src/components/PageHeader.tsx`，行 1–19。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/litflow/page-header.html)

### 带范围的即时搜索

分类：输入

标题与全文是可见的搜索范围，输入防抖 250ms，清除立即生效。

- 控件高 32px、圆角 8px；Inbox / Library 现行调用宽度为 260px。
- 选中范围用 #F1EFE8 底色；输入 12px，placeholder 使用 faint。
- 输入防抖 250ms；清除同时清空本地值与上层过滤值。
- 注释中的 w-44 / w-80 已过时，当前 inputWidthClass 默认空字符串。

适用：文献标题与正文有不同检索需求时。

边界：让用户靠不透明规则猜搜索范围。

- `height`：32px（组合输入）
- `width`：260px（现行页面调用）
- `debounce`：250ms（输入传播）
- `input font`：12px / 1.6（搜索内容）
- **标题**：默认范围 → 标题按钮浅底；只匹配标题
- **全文**：切换范围 → placeholder 同步；匹配标题、作者与正文
- **清除**：点击 × → 输入为空；立即恢复完整列表

来源：`src/components/SearchBox.tsx`，行 1–93。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/litflow/search.html)

### 维度标签与色彩映射

分类：反馈

维度色用于分类识别，标签保持 20px 高与紧凑节奏。

- D1–D5 分别映射蓝、青绿、紫、琥珀、珊瑚，背景为对应色 10% 透明度。
- DimChip 高 20px、横向 6px、11px / 500；通用 chip 高 24px、横向 8px，二者不可混用。
- 未知维度回落到次级背景与次级文字。
- 维度色表示类别，不是成功、警告或优先级。

适用：多维文献分类与匹配结果。

边界：把同一维度的颜色在不同页面改成状态色。

- `D1`：#185FA5（蓝）
- `D2`：#0F6E56（青绿）
- `D3`：#534AB7（紫）
- `D4`：#854F0B（琥珀）
- `D5`：#993C1D（珊瑚）
- `DimChip`：20px / px6 / 11px（维度标签）
- **已知维度**：选择 D1–D5 → 对应浅色底；保持类别语义
- **未知维度**：选择 DX → 中性色回退；显示原 ID

来源：`src/components/DimChip.tsx`，行 1–16。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/litflow/dimension-chips.html)

### 收件箱的组合筛选

分类：导航

阅读状态、来源和研究维度分成三组，可组合筛选且计数口径稳定。

- 现行可见一级标签只有“待读”和“已拒收”；内部类型还有 reading / done / all，但不是同等可见入口。
- 来源四项全部、国际期刊、知网中文、本地；高 28px，激活蓝色 10% 背景与 30% 边框。
- 维度按钮高 24px；再次点击当前维度取消过滤。
- 计数先排除已有精读笔记，再分别统计；计数不是当前多条件交集数量。

适用：多来源的文献收件箱。

边界：把不同维度做成互相覆盖的单个下拉框。

- `status tab`：32px（一级标签）
- `source filter`：28px（来源选择）
- `dimension filter`：24px（维度选择）
- `active source`：#185FA5 at 10% / 30%（背景和边框）
- **组合过滤**：选择来源和维度 → 分别显示激活态；多个条件取交集
- **清除维度**：再点同一维度 → 恢复中性色；保留其他过滤条件
- **无匹配**：组合没有结果 → 该筛选下没有文献；不制造空白区域

来源：`src/pages/Inbox.tsx`，行 96–289。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/litflow/inbox-filters.html)

### 文献卡、摘要与拒收

分类：业务模式

卡片优先呈现标题与来源，再提供可展开摘要和可撤销拒收。

- 卡片 20px padding、12px 圆角；标题 13px / 500，作者信息 12px。
- 摘要默认截取 220 个字符，超过长度才出现展开与收起。
- 拒收理由在原位输入，Enter 确认、Escape 取消；拒收卡片透明度 60%，保留撤销入口。
- 现行综合评分文字使用 tertiary；scoreColor 工具存在但此卡没有使用红绿评分色。

适用：评估一篇文献是否值得继续阅读。

边界：把拒收做成无恢复入口的删除。

- `card padding`：20px（资料密度）
- `abstract limit`：220 字符（折叠边界）
- `rejected opacity`：0.6（降权显示）
- `score color`：#888780（当前评分）
- **摘要折叠**：初始卡片 → 220 字符预览；点击展开完整文本
- **拒收中**：点击拒收 → 出现原位输入；可确认或取消
- **已拒收**：确认原因 → 卡片 60% 透明度；允许撤销

来源：`src/pages/Inbox.tsx`，行 303–610。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/litflow/paper-card.html)

### 精读笔记卡与收藏

分类：业务模式

紧凑卡承载重要性、最新标记和收藏，收藏动作不触发打开笔记。

- card-tight 内边距 16px；标题 13px / 500，作者与期刊 12px。
- 最新笔记珊瑚色 15% 背景，阅读状态紫色 10%；收藏按钮高 24px。
- 收藏点击停止事件传播；用户可在不改变当前笔记的情况下收藏另一篇。
- 现行拖拽样式为 opacity 40% / scale .99、目标 2px 蓝 ring；但 sortedNotes 未读取 noteOrder，不能声称手动顺序已稳定生效。

适用：按篇阅读与建立个人资料集合。

边界：把当前拖拽持久排序缺口包装成已完成的规范。

- `compact padding`：16px（笔记卡）
- `keep action`：24px height（收藏）
- `newest`：#993C1D at 15%（最新标记）
- `dragging`：opacity .4 / scale .99（现行拖动样式）
- **选中**：点击卡片主体 → 边框加深；打开笔记详情
- **收藏**：点击收藏 → 显示 ✓ 已收藏；阻止卡片点击传播
- **取消收藏**：再点已收藏 → 恢复 + 收藏；保持当前详情

来源：`src/pages/Library.tsx`，行 466–624。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/litflow/note-card.html)

### 本地检索抽屉与异步反馈

分类：容器

右侧抽屉将扫描过程、三类结果和失败重试放在同一上下文。

- 面板宽 640px、最大 90vw，左侧遮罩黑 30%；内部结果独立滚动。
- 首次空态说明下一步；扫描中禁用扫描按钮，成功后按有数据的类别选择默认页签。
- 错误区使用珊瑚色 10% 背景，保留重试入口；候选需要人工判断，不能自动等同已识别。
- 演示补充 Escape、焦点循环与关闭后焦点恢复；这些是独立示例的可访问性补强，原组件尚未全部具备。

适用：检索结果需要与当前收件箱并排参照时。

边界：把“候选”直接当成确认匹配。

- `panel`：640px / max 90vw（右侧面板）
- `mask`：rgba(0,0,0,.3)（背景遮罩）
- `panel header`：16px 20px（内边距）
- `error fill`：#993C1D at 10%（扫描失败）
- **空态**：打开抽屉 → 下一步说明；等待扫描
- **扫描中**：点击开始 → 扫描中…；防重复触发
- **结果**：模拟成功 → 三类页签；选择有数据类别
- **失败**：开启失败开关后扫描 → 错误提示；可重新扫描

来源：`src/components/LocalScanPanel.tsx`，行 1–434。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/litflow/scan-drawer.html)

### 批量选择与逐项归档

分类：业务模式

批量操作显示选择数、进度与部分失败，不把整批处理当作一次无差别成功。

- 切换结果页签清空已选；未选中或处理中禁用归档按钮。
- 选中卡片蓝色 5% 背景、蓝色 50% 边框；checkbox 保留可见选择。
- 逐条处理并显示 done / total；只移走成功条目，失败条目保留供重试。
- 实际源码失败反馈用 alert，最多列出前三项；此独立示例用可读状态区承载同一信息，不执行文件操作。

适用：本地文献批量处理。

边界：单条失败后仍显示“全部成功”。

- `selected border`：#185FA5 at 50%（已选记录）
- `selected fill`：#185FA5 at 5%（已选记录）
- `batch action`：28px（批量按钮）
- `progress`：done / total（逐项进度）
- **未选**：首次进入 → 归档按钮禁用；等待明确选择
- **已选**：勾选或全选 → 卡片高亮与计数；允许归档
- **处理中**：开始归档 → 逐项计数；暂时禁用选择
- **部分失败**：模拟失败 → 成功移出，失败保留；允许再次选择重试

来源：`src/components/LocalScanPanel.tsx`，行 112–174。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/litflow/batch-archive.html)

## 搜索即笔记

浏览器侧栏：意图、收集、分区、整理与回看

来源：公开仓库 sousuo-jishiben · 真实样式与匿名示例 · 001323b · 快照 2026-12-04

### 当前侧栏视觉与空态

分类：视觉

350px 侧栏使用黑白中性色，原型保留的早期暖色主题不作为当前面板默认。

- panel.css 的 .fgp token 是当前主流程依据：#FAFAFA 背景、白卡、黑色正文、黑色 60%/40% 辅助文本。
- 中文界面使用 PingFang SC 等系统字体栈，基本字号 12px、行高 1.4。
- 空态直接说明可粘贴图片或文字；示例开关和 Toast 只控制本页，不是浏览器扩展。

适用：侧栏面板、紧凑素材列表与空状态。

边界：把 theme.css 顶部早期暖色 dock token 当作现行 .fgp 规范。

- `sidebar width`：350px（原型侧栏逻辑宽度）
- `panel palette`：#FAFAFA / #FFF / #000（背景 / 卡片 / 正文）
- `secondary text`：black 60% / 40%（次级与辅助）
- `base type`：12px / 1.4（面板基础字阶）
- **空态**：没有素材 → 居中的轻量提示；说明下一步收集方式
- **专注开启**：点击专注按钮 → 开关图形更新；原型切换 search/browse；本页仅改视觉状态
- **反馈**：点击显示反馈 → 深色圆角 Toast；2.8 秒后收起

来源：`labs/sousuo/panel.css`，行 1–23、238–254、865–891。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/sousuo/foundations.html)

### 意图输入与按钮拆分

分类：动效

空输入时一个完整浏览按钮；有意图时拆成搜索与浏览两个动作。

- 入口卡宽 460px、最大宽度留 32px，24px 圆角与 24px 内边距。
- 有输入时添加 is-filled：搜索按钮从 0 扩到 82px；浏览按钮从 170px 缩到 82px，并移到 88px。
- 颜色/按下变化使用 120ms，按钮布局变化 360ms；卡片进入 240ms。
- 可以明确选择随便逛逛；本示例不打开外部搜索，结果在原位置显示。

适用：需要先明确目标，但允许用户有意识地继续浏览时。

边界：只允许搜索、不给浏览出口，或减少动态时仍强制播放位移。

- `gate card`：460px / radius 24px / padding 24px（入口容器）
- `field`：radius 12px / 1px black 12%（意图输入）
- `action height`：44px（两个动作）
- `split motion`：360ms cubic-bezier(.22,1,.36,1)（布局重分配）
- `enter`：240ms / +8px / scale .98→1（卡片入场）
- **空**：初始或清空 → 只有完整浏览动作；搜索和清空不可操作
- **有意图**：输入非空文本 → 搜索与浏览并列，清空出现；Enter 执行示例搜索
- **清空**：点击清除 → 按钮合回完整浏览动作；焦点回到输入
- **退出**：搜索、浏览或 Esc → 入口消失，显示选择结果；可再次打开

来源：`labs/sousuo/theme.css`，行 201–437。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/sousuo/gate.html)

### 分区新增、改名与删除

分类：导航

固定素材入口与用户创建的分区共存，改名在标签内完成。

- 标签 29px 高、24px 圆角；选中黑字 500，默认黑色 40% 常规字重。
- 分区名称上限 16 字；Enter 或失焦提交，Esc 取消，空白不创建新分区。
- 新编辑标签用 360ms 宽度展开；素材入口保持固定，不允许删除。
- 删除前明确整个分区及内容的范围；当前示例仅修改匿名标签。

适用：让用户按自己的思路组织收集内容。

边界：只显示图标删除且不解释内容范围，或把空白名称写入列表。

- `tab`：29px 高 / 6px 14px padding / radius 24px（导航标签）
- `editor`：100px / maxlength 16（行内改名）
- `grow`：360ms cubic-bezier(.22,1,.36,1)（新增分区）
- `delete dialog`：260px / radius 16px / padding 20px（删除确认）
- **选择**：点击分区 → 选中加深并加权；当前内容目标切换
- **编辑**：新增或改名 → 标签转为输入框；Enter/blur 提交，Esc 取消
- **确认删除**：点击删除当前分区 → 显示明确范围的确认；取消保留，删除回到素材入口

来源：`labs/sousuo/panel.css`，行 101–219、850–864。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/sousuo/tabs.html)

### 素材展开、阅读与编辑

分类：容器

保留卡片收起、展开、已整理、待更新与编辑状态。

- 素材卡白底、12px 圆角、16px 内边距，收起最大高度 200px。
- 长内容底部 56px 淡出提示；展开后移除淡出，并显示独立动作区。
- 已整理以 45% 透明度降低强调；待更新保留虚线轮廓，不删除原素材。
- 演示提供显式编辑入口；Ctrl/Cmd + Enter 或失焦保存，Esc 取消。

适用：收集素材与整理结论需要并排回看时。

边界：用已整理状态让原素材不可读，或展开时直接销毁原结构。

- `card`：radius 12px / padding 16px / max-height 200px（素材容器）
- `body type`：12px / 1.7 / black 80%（长文本）
- `card motion`：400ms cubic-bezier(.22,1,.36,1)（内容展开）
- `action reveal`：320ms + opacity 220ms（下方操作展开）
- **收起**：初始 → 限制高度和底部渐隐；可点击或键盘展开
- **展开**：点击卡片 → 完整正文和动作区；可编辑或收起
- **编辑**：点击编辑 → 同位置多行输入；取消恢复原文，保存替换本页文本
- **已整理/待更新**：示例状态按钮 → 透明度 45% / 虚线；仍可回看和编辑

来源：`labs/sousuo/panel.css`，行 255–365、625–667。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/sousuo/cards.html)

### 整理、失败与重新生成

分类：反馈

待整理素材、忙碌、结果和重试保持明确边界。

- 有未处理素材时出现快速整理胶囊，正在整理时禁用，文案改为整理中。
- 已完成的素材用已整理状态保留；重新生成入口使用浅色胶囊，和首次处理区分。
- 失败保留原素材，并允许重试；不把出错视为清空或完成。
- 本页 600ms 延迟和固定结果是匿名演示补充，不调用模型，不自动改变真实分区。

适用：异步整理存在耗时与失败的操作。

边界：让忙碌时可重复提交，或在失败后丢失原素材。

- `pill`：36px 高 / radius 24px / 14px（整理主操作）
- `first / redo`：black 80% / white 80%（首次 / 再生成）
- `material blur`：60px（胶囊背景材料）
- `disabled`：opacity .5（忙碌不可重复点击）
- **待整理**：新素材加入 → 深色快速整理胶囊；允许开始
- **忙碌**：点击快速整理 → 整理中文案、按钮禁用；不允许重复启动
- **失败**：勾选模拟失败后处理 → 保留原卡片，出现可重试提示；再次操作重试
- **完成**：正常示例处理完成 → 素材淡化、再生成入口；结果明确标示固定示例

来源：`labs/sousuo/panel.css`，行 384–486。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/sousuo/organize.html)

### 历史笔记与删除确认

分类：容器

历史卡片先选择，再显露当前条目的删除操作。

- 历史笔记显示意图名称、日期和分区摘要，列表保留独立卡片。
- 选择卡片后以网格轨道展开操作槽，避免每张卡片一直放满操作。
- 删除需要确认；删完所有示例后显示原型历史空态。
- 本页面不读取扩展历史，也不持久保存删除结果。

适用：已整理结果的查找与管理。

边界：把点击笔记与删除合为一个动作。

- `history layout`：flex column / gap 16px（历史笔记列表）
- `action slot`：0fr→1fr / 320ms（当前条目的动作）
- `confirm`：white / radius 16px / 260px（删除范围确认）
- **列表**：有两条匿名笔记 → 标题、日期和摘要；选择后显示操作
- **选择**：点击笔记 → 删除操作展开；其他内容保持原位置
- **删除确认**：点击删除 → 说明本条笔记及内容范围；取消保留、确认移除
- **空**：删完两条笔记 → 还没有存过笔记；可恢复匿名样例

来源：`labs/sousuo/panel.css`，行 535–667、850–864。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/sousuo/history.html)

### 频道控制与开关

分类：操作

按频道控制拦截范围，默认开启首页、RED、直播。

- 沿用原型 8 个频道名称，开关按频道独立生效。
- 默认开启首页、RED、直播；其余保持关闭。
- 每行用 14px 名称与右侧 28px 控件，行间用半像素分隔线。
- 原型设置还包含模型连接；规范示例仅展示频道控制，不提供密钥输入或真实网站拦截。

适用：提供明确、有限的产品干预范围。

边界：隐藏拦截范围，或在示例站要求访问扩展账号和密钥。

- `settings card`：radius 12px / padding 16px / gap 8px（设置分组）
- `row`：min-height 28px / 14px 文本（频道项）
- `switch hitbox`：28 × 28px（开关操作）
- `divider`：0.5px black 12%（分组内分隔）
- **默认**：进入设置 → 首页/RED/直播开启；保持原型默认范围
- **开启**：点击关闭项 → 原 SVG 切换到开启态；状态提示说明被更改频道
- **关闭**：点击开启项 → 切换到关闭图形；仅改当前页面，不拦截网站

来源：`labs/sousuo/panel.css`，行 677–744。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/sousuo/settings.html)

### 收集入口与偏离提示

分类：业务模式

收集贴近内容，偏离提示给出回到搜索与继续看的选择。

- 收集胶囊使用白底、35px 圆角、手形图标探出与轻阴影。
- 偏离提示在内容旁展示原因与两个动作，保留用户继续浏览的选择权。
- 点击收集给出已收集和 Toast；本页使用匿名片段，不监听复制、截屏或网页内容。
- 原样式明确隐藏已移除的悬停收图、OCR 和选区气泡，这些能力没有被加回。

适用：搜索过程中的轻量收集与注意力提醒。

边界：把猜测当成强制阻断，或恢复原型已砍掉的 OCR 弹层。

- `collect capsule`：radius 35px / 16px / shadow 0 4px 10px #0000000F（收集入口）
- `press`：120ms / scale .96（收集按下）
- `drift action`：radius 24px / 14px（返回或继续）
- **可收集**：片段出现 → 收集帖子胶囊；显式点击才收集
- **已收集**：点击收集 → 已收集与短反馈；不读取页面以外的信息
- **可能偏离**：提示出现 → 回到搜索 / 我就看看；用户选择去向
- **继续或返回**：点击对应动作 → 提示收起、显示决策；演示不打开外部网站

来源：`labs/sousuo/theme.css`，行 638–771。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/sousuo/collect-focus.html)

## 敦 · 蹲后续原型

期待后续、评论意图、更新提醒与作者创作

来源：公开仓库 dun-prototype · 真实样式与匿名示例 · 7f32c1e · 快照 2026-12-04

### 视觉与操作层级

分类：视觉

红色关键动作、深色正文、浅灰字段和系统字体。

- 原型以 #FE2C55 作为发布与关键行动色，#161823 为主要文字，#F2F2F4 为输入填充。
- 正文使用 PingFang SC、Noto Sans SC 等中文系统字体。
- 通用开关 44 × 26px，圆点 22px，开启位移 18px、200ms。
- 界面示例只展示控件状态，不申请系统通知权限。

适用：短视频和后续提醒原型中的动作层级。

边界：把红色扩大为所有文本颜色，或冒充已订阅真实推送。

- `--red`：#FE2C55（关键行动）
- `--ink`：#161823（主要文字）
- `--chip`：#F2F2F4（输入填充）
- `--navy`：#34508C（关联强调）
- `switch`：44 × 26px / 22px knob / 200ms（偏好切换）
- **主次动作**：初始 → 红色主动作与浅灰次动作；重要程度可区分
- **关闭**：初始开关 → 灰色轨道、左侧圆点；当前示例未开启
- **开启**：点击开关 → 红色轨道、右侧圆点；只改本页状态

来源：`labs/dun/source.css`，行 1–52、2287–2301、2478–2506。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/dun/foundations.html)

### 章节导航与后续入口

分类：导航

横向章节与完整目录共用选中状态，新后续保留单独标记。

- 章节胶囊高 40px、圆角 8px；当前项增强描边，后续项使用红色。
- 完整目录同时显示缩略图、时间、标题与后续标记。
- 用户主动选择章节后同步当前内容与选中项；示例仅切换匿名画面。

适用：内容存在原作、章节与后续关联时。

边界：只显示序号不说明内容，或自动跳转却不给取消。

- `chapter chip`：40px 高 / radius 8px / ≥112px（横向导航）
- `chip active`：white 70% 描边（当前章节）
- `next`：#FE2C55 88%（后续入口）
- `directory thumbnail`：72 × 46px / radius 4px（章节封面）
- **当前章节**：点击胶囊 → 增强描边；显示当前匿名片段
- **完整目录**：点击查看完整章节 → 底部章节列表；可在同一弹层跳转
- **新后续**：点击新后续 → 红色标记保留；切换到后续内容并关闭目录

来源：`labs/dun/source.css`，行 946–1000、1792–1867。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/dun/chapters.html)

### 评论输入与意图触发

分类：输入

普通评论和“蹲后续”的意图识别在同一输入流程中完成。

- 空白不发送；聚焦显示快捷表达，有文本后出现发送按钮。
- 原型正则识别 [蹲后续]、蹲后续/更新、求后续、等后续、蹲一个等表达。
- 只有当前尚无后续且未蹲时，匹配评论才首次触发关注；本例从该初始状态开始。
- 发送后清空并收起输入快捷区；所有评论都是本页创建的匿名内容。

适用：自然表达能够映射明确功能意图时。

边界：把所有评论都当作订阅，或发送空白占位记录。

- `input pill`：38px 高 / radius 19px / 15px（评论输入）
- `send`：34px 高 / radius 17px / 14px（发送动作）
- `comment type`：原型评论布局（头像、作者、内容和时间分层）
- **空**：未输入 → 发送隐藏；禁止空白评论
- **输入**：聚焦后键入 → 快捷蹲后续和表情出现；可插入快捷表达
- **普通评论**：发送普通文本 → 新增匿名评论；保留未蹲状态
- **匹配意图**：发送求后续等表达 → 新增评论并显示已蹲反馈；只触发一次关注

来源：`labs/dun/source.css`，行 1330–1402。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/dun/comment.html)

### 蹲后续与取消状态

分类：操作

关注动作在原位置切换成已蹲，并允许再次取消。

- 提醒条高至少 51px、圆角 4px、0.5px 黑色 12% 边框。
- 未蹲按钮使用浅红底和红字，已蹲切为浅灰底与弱化文字。
- 显式点击关注后反馈结果；再次点击取消，关闭提醒条不等于取消关注。
- 新增头像和 +1 用于状态反馈；匿名人数只是演示数据。

适用：需要期待某个具体内容更新时。

边界：让关闭提示意外取消订阅，或让已蹲按钮完全失去撤销能力。

- `dun tag`：min-height 51px / radius 4px（后续提醒条）
- `button`：25px 高 / radius 4px / 12px（关注动作）
- `squat-in`：650ms cubic-bezier(.3,1.3,.5,1)（头像弹性落下）
- `+1`：900ms ease-out（人数增长反馈）
- **未蹲**：初始 → 浅红行动按钮；允许关注
- **已蹲**：点击蹲后续 → 灰色已蹲、人数+1；可再次点击取消
- **取消**：再次点击 → 恢复未蹲与原人数；明确提示已取消
- **关闭条**：点击右上关闭 → 提醒条消失；保留已有关注状态

来源：`labs/dun/source.css`，行 1404–1545。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/dun/follow.html)

### 后续到达通知

分类：反馈

后续发布后，通过短暂通知提供直接继续看的入口。

- 原型只在后续更新且用户已蹲时提示：延迟 1.6 秒出现，9 秒自动收起。
- 通知保留标题、相对时间、摘要和小封面，整卡可以进入后续。
- 材料为浅色半透明、24px blur、22px 圆角；进入从上方弹出。
- 本例用按钮立即触发以便检查视觉，替代原共享状态监听；不连接推送服务。

适用：需要把被期待的更新带回用户当前场景时。

边界：所有更新都强行弹出，或把静态示例说成真实推送。

- `notification`：radius 22px / padding 11px 12px（通知容器）
- `material`：rgba(246,246,248,.9) / blur24 saturate1.6（通知表面）
- `enter`：600ms cubic-bezier(.2,1.3,.4,1)（顶部入场）
- `thumbnail`：38 × 50px / radius 6px（后续缩略图）
- **等待**：没有更新 → 不显示通知；保留当前画面
- **到达**：点击模拟到达 → 标题摘要与匿名封面出现；9 秒后收起
- **进入后续**：点击通知 → 当前画面切成新后续；通知立即关闭
- **关闭**：点击关闭通知 → 通知移除；继续当前观看

来源：`labs/dun/source.css`，行 1896–1967。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/dun/notification.html)

### 原作品引用选择

分类：容器

在发布页选原作品，形成可移除的后续关联。

- 引用选择从发布表单的一行进入，面板列出封面、作品标题和元数据。
- 选中后回到原表单，以“后续”加作品名的 chip 展示。
- 移除只解除当前引用，不删除原作品或清空标题描述。
- 示例作品、日期与人数均匿名化，不读取真实账号作品。

适用：新作品需要解释与旧作品的关系时。

边界：把解除引用等同删除作品，或让选择操作丢失正在编辑的文案。

- `picker`：底部 sheet / radius 12px（引用选择容器）
- `quote-chip`：inline-flex / constrained width（关联结果）
- `quote cover`：原型作品封面比例（区分候选作品）
- **未引用**：初始 → 行尾显示进入箭头；可打开选择器
- **选择**：打开作品列表 → 显示匿名作品与等待后续标记；选择后关闭弹层
- **已引用**：点击候选作品 → 后续 chip 和原作名称；保留表单内容
- **移除**：点击 chip 关闭 → 恢复未引用状态；不删除原作品

来源：`labs/dun/source.css`，行 2567–2730。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/dun/quote.html)

### 后续贴纸选择

分类：业务模式

用人数与上集来源构成后续贴图，预览后可以移除。

- 后续贴图在有人等待后续的情境中出现，包含人数、后续来了和上集标题。
- 选择后回到预览，并保留明确移除操作。
- 贴纸入场使用 550ms 弹性缩放，减少动态时关闭动画。
- 本页图片用匿名占位，普通表情选择只给状态反馈；不生成视频文件。

适用：让创作者向等待的观众明确回应时。

边界：用真实关注者头像/人数作示例，或把每张普通贴纸都改成关注工具。

- `sticker`：白底 / 轻旋转 -1.5deg / 阴影（叠加视觉）
- `enter`：550ms cubic-bezier(.3,1.5,.5,1)（贴纸入场）
- `source label`：上集标题（解释内容关系）
- **未添加**：初始 → 匿名预览；可打开贴纸选择
- **选择**：点击后续贴图 → 面板关闭并显示贴纸；保留上集来源
- **已添加**：返回预览 → 人数和上集信息可见；可移除
- **移除**：点击移除后续贴纸 → 恢复干净预览；不影响原作关联数据

来源：`labs/dun/source.css`，行 1050–1116、2926–2985。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/dun/stickers.html)

### 作者发布流程

分类：业务模式

选择片段、编辑、进度和完成形成一个可复位的匿名原型流程。

- 相册阶段使用网格单选和数量标记，再进入编辑页。
- 标题、描述与所选片段先保留，发布后显示百分比进度。
- 进度期间不提供重复发布动作，完成后回到新内容画面。
- 本页固定进度计时是演示补充；不访问相册、摄像头、文件或发布服务。

适用：作者从素材选择到新内容出现的原型串联。

边界：把模拟进度当实际上传速度，或让展示站真的发布内容。

- `album grid`：3 列（片段选择）
- `primary`：#FE2C55 / radius 4px（下一步与发布）
- `title`：原型 pb-title（标题输入）
- `progress`：conic-gradient / 百分比（发布过程）
- **选片段**：初始相册 → 当前片段有选中标记；只保留一个选中项
- **编辑**：点击下一步 → 标题和描述表单；填写当前示例内容
- **发布中**：点击发作品 → 百分比进度；阻止重复发布
- **完成**：模拟进度到 100% → 新匿名片段和标题；明确作品未上传
- **重置**：任意阶段点重新开始 → 回到片段选择；取消未完成计时

来源：`labs/dun/source.css`，行 2162–2370、2986–3018。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/dun/publish.html)

## 个人作品集

历史演示稿与讲稿工具 · 排版、论证与阅读节奏

来源：作品集页面 / HTML 演示稿 · 2026-12-04 本地源码快照；历史蓝白稿与黑白讲稿工具分别记录，不等同于当前火猫品牌规范

### 封面中的主张与职责层级

分类：视觉

先用一句主张解释项目，再把职责和范围放在辅助层。

- 历史封面以960×540白色演示画布、顶部4px蓝色强调条承载内容。
- 主标题32px/700、1.35行高，关键动词或对象使用#3578E5；副标题14px/1.75。
- 职责、项目时间、核心用户、结果分列；缺失信息使用待补充，不写成已证实结果。
- 这套蓝白演示稿不是当前黑白火猫品牌的默认皮肤；本例不发布真实履历。

适用：项目开场和作品集封面。

边界：不要将所有名词都着色，也不要以匿名示例替代真实业绩证明。

- `slide`：960 × 540px（历史固定画布）
- `headline`：32px / 700 / 1.35（主张）
- `accent`：#3578E5 / 4px（关键词与顶边）
- `subtitle`：14px / 1.75（范围解释）
- **有重点**：开启关键字强调 → 重点对象变蓝；读者先看到设计对象
- **纯文字**：关闭强调 → 保留字号层级；检验没有颜色时是否仍能理解

来源：`封面.html`，行 15–63。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/personal/cover.html)

### 页眉、正文、结论的阅读节奏

分类：导航

章节编号帮助定位，正文完成论证，页脚提供进度感。

- 设计方案页使用小号英文眉题、20–24px标题和72–80px浅色章节号；大编号为装饰，不盖住正文。
- 页内依次安排探索、流程和亮点；页码位于底角。
- 历史页固定960×540并overflow:hidden；直接放进网页会有截断风险，本示例改为自适应高度。
- 示例的上一节/下一节是阅读导航补充，原独立HTML页面没有统一路由。

适用：需要按背景、推导、方案、验证讲述的作品集。

边界：不要只展示连续大图，也不要让固定画布隐藏超出的文字。

- `eyebrow`：9px / letter-spacing 3px（章节辅助）
- `section number`：80px / #EDF1FB（背景定位）
- `title`：20px / 600（正文入口）
- `page index`：10px（底角进度）
- **章节初始**：进入示例 → 背景章节号、标题和结论；当前页码可见
- **切换章节**：上一节/下一节 → 标题正文同时变化；首尾禁用越界动作

来源：`设计方案P4.html`，行 20–74, 201–309；设计方案1.html 27–85。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/personal/reading.html)

### 问题与设计目标逐行对应

分类：业务模式

问题、转化依据和目标放在同一行，避免目标成为口号。

- 目标页采用1fr 72px 1fr三列网格，左侧问题、中间连接节点、右侧目标。
- 每行用细边线分隔；问题序号是20px方形标识，目标保持同层级对齐。
- 中间虚线与小节点表达推导关系，节点必须有具体文字。
- 示例切换行、窄屏纵向排列为本次增加；不把示例目标当作原项目实绩。

适用：问题需要转化为可评审目标时。

边界：不要只有“提升体验、增强效率”而缺乏具体触发情境。

- `goal grid`：1fr 72px 1fr（问题到目标）
- `number`：20 × 20px（行序号）
- `body`：12px / 1.7（论证文字）
- `connector`：#C5D6F7（辅助连接线）
- **总览**：未筛选 → 三行对应；横向比较
- **聚焦**：选择一个问题 → 保留一行问题到目标；集中解释推导

来源：`设计目标.html`，行 75–180。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/personal/problem-goal.html)

### 方案对比保留取舍依据

分类：容器

采用和不采用都给出原因，读者可以沿标准复查判断。

- 原方案页将三个入口选择并列，以蓝边、浅蓝底和“采用”标记突出最终选择。
- 未采用方案保持可读，另附红色拒绝原因，不依赖灰化表达全部意思。
- 方案区下方列共同评价标准，上方前提条交代约束。
- 本例使用匿名配置情境；点击卡片仅检查理由，不会重新决定原项目方案。

适用：需要评审入口、布局或流程的多方案决策。

边界：不要删除被否决方案，也不要只写“更好看”。

- `option border`：1.5px solid #E4E8F0（对比容器）
- `selected`：#3578E5 / #F0F5FF（采用方案）
- `reason`：#E05C5C（不采用原因）
- `option gap`：8px（并列间距）
- **采用**：初始推荐方案 → 蓝色边框与文字标记；显示选择理由
- **查看替代项**：点另一个方案 → 细焦点环；展示该方案限制，保留采用标记

来源：`设计方案P4.html`，行 94–199, 319–352。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/personal/alternatives.html)

### 规则表、设计示意与结论同屏

分类：容器

同一页交代能力边界、界面证据与设计结论。

- 方案页采用1fr 200px双栏，左侧规则表、右侧设计稿；底部三张结果卡收束。
- 表头底色#F5F7FA并使用1.5px深色下边线；正文11px、1.55行高。
- 新增能力使用浅蓝行底和文字标记，原有能力仍保留在上下文中。
- 原稿图片包含本机资源引用，规范演示替换为说明性图示；不复制失效路径或内部设计稿。

适用：讲解复杂编辑能力或规则增量。

边界：不要用占位示意图冒充原项目截图或已实现功能。

- `body columns`：1fr 200px（规则与证据）
- `table text`：11px / 1.55（紧凑能力表）
- `new row`：#F5F8FF（增量能力）
- `result strip`：repeat(3,1fr) / gap 10px（结论分组）
- **完整边界**：显示全部 → 原有与新增行同表；比较差异
- **聚焦新增**：开关只看新增 → 保留表头、显示新增；避免混淆当前基线

来源：`设计方案1.html`，行 84–188, 193–270, 291–397。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/personal/evidence.html)

### 区分已有证据与待验证指标

分类：反馈

没有数据时明确留空，不用演示数字伪装效果。

- 数据页以三列指标卡表达证据范围，已有数据为蓝边浅蓝底，待补充为虚线灰边。
- 待验证值用破折号与“待补充”，另写未来需要观察的具体指标。
- 历史稿中的业务数字没有在本次独立核验；本例不发布这些数字，也不将方向数据归因到个人设计。
- 切换仅演示证据状态，示例值明确标为虚构。

适用：结果页和验证计划，需要区分基线、增量与推断。

边界：不要把历史原稿里的数字直接当作已审计的个人贡献。

- `verified`：#3578E5 / #F0F5FF（有来源的证据）
- `pending`：dashed #DDD / #FAFAFA（待验证）
- `metric value`：36px / 700（数值层级）
- `placeholder`：28px / 400（无数据）
- **待验证**：初始 → 虚线卡片、破折号；说明观察计划
- **示例已有数据**：切换模拟状态 → 蓝色卡片、示例数字；始终显示虚构数据标识

来源：`数据结果.html`，行 39–88, 101–128。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/personal/metrics.html)

### 复盘把已做与展望分开

分类：文案

左侧提炼方法，右侧标注后续链路，结尾说明自己的职责边界。

- 复盘页双栏：设计收获与生态展望并列，展望附“后续迭代”说明。
- 收获卡按编号、短标题、解释排列；结尾深色条承载职责边界。
- 复盘的价值是解释决策怎样改变，不把后续设想写成已经交付。
- 本例的职责文字为匿名写作模板，用户应以自己的真实工作替换。

适用：案例收尾、评审复盘与个人贡献说明。

边界：不要用项目整体目标替代本人工作，也不要将展望当成果。

- `reflection grid`：1fr 1fr / gap 14px（成果与后续分区）
- `lesson`：12px / 600（结论标题）
- `lesson body`：11px / 1.6（解释）
- `closing`：#1A1A2E（职责收束）
- **完整复盘**：初始 → 收获和展望并列；读者区分已做与后续
- **只看已做**：关闭展望 → 已做内容保留；不改变职责描述

来源：`复盘.html`，行 38–88, 99–131。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/personal/reflection.html)

### 讲稿时长用阈值表达紧迫程度

分类：反馈

估算时长与目标同时可见，接近上限才改变强调。

- 讲稿工具是独立黑白工具皮肤，不使用蓝白演示稿的整套参数。
- 默认语速200字/分钟，目标300秒；计数字段统计中文字符与英文单词，不计标点和数字。
- 低于或等于目标85%为绿色，85%到100%为黄色，超时红色；状态同时用文字说明。
- 52px等宽数字显示估算；实际演讲速度仍需本人校准，本例不请求麦克风或读取原讲稿。

适用：作品集讲述准备与限时演示。

边界：不要将估算当作录音测量结果。

- `target`：300s（五分钟）
- `warning threshold`：85%（4分15秒起接近上限）
- `time display`：52px / 800 / tabular-nums（时长）
- `status colors`：#07C160 / #F5A623 / #E34C4C（充足/注意/超时）
- **空稿**：没有字数 → 目标5分钟；不显示假剩余
- **接近上限**：估算超过255秒 → 黄色条与控制提示；建议调整内容
- **超时**：估算超过300秒 → 红色条、超时时长；明确超出量

来源：`讲稿工具.html`，行 9–17, 111–143, 573, 844–901。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/personal/timing.html)

### 段落导航不干扰备注编辑

分类：导航

每段有编号、预计时长和短预览，点正文才定位编辑区。

- 讲稿工具按空行分段，段落卡列出编号、时长和正文预览。
- 点击段号或预览定位并选中编辑器对应文字；输入备注不会触发跳转。
- 源码左右面板与正文形成290px 1fr 220px布局，预览栏可拖拽160–480px；本例只重建段落定位核心。
- 备注在原工具存入本地存储，本例仅保存在内存；新增段落按当前顺序生成编号。

适用：长篇讲稿中定位、标注和分配时间。

边界：不要把备注输入和整卡点击绑定为同一个动作。

- `main layout`：290px 1fr 220px（原三栏阅读工具）
- `paragraph gap`：8px（列表节奏）
- `paragraph radius`：6px（段落卡）
- `preview width`：160–480px（原拖拽范围）
- **分段**：编辑器包含空行 → 每段独立卡片；显示段号与摘要
- **定位**：点段号/摘要 → 编辑器选中该段；焦点回到正文
- **备注**：输入备注 → 备注保持输入焦点；不选中正文

来源：`讲稿工具.html`，行 27–32, 162–189, 858–860, 903–955。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/personal/paragraphs.html)

## Dota 2 键位管理

暖灰轻工具 · 方案、文件状态与恢复路径

来源：dota2-keybind-manager / index.html · 2026-12-04 本地源码快照；index.html 使用内联脚本，未引用旁边的 app.js，以实际入口为准

### 暖灰背景与紧凑按钮层级

分类：视觉

低饱和底色让文件信息占主导，动作颜色只表达用途。

- 入口页底色#F5F4F0，主文字#2C2C2A，白卡配0.5px #D3D1C7边框和12px圆角。
- 常规按钮12px/500、7px圆角、6px 10px内边距；hover仅改变背景和边框，过渡120ms。
- 黑色用于保存/主要入口，深绿用于应用，危险按钮保持白底红字。
- 本例焦点环和窄屏重排为可操作示例补充，不代表原桌面布局已完成移动适配。

适用：改键方案的轻量桌面工具。

边界：不要将危险动作也做成绿色，也不要引入与任务无关的品牌渐变。

- `surface`：#F5F4F0（页面）
- `ink`：#2C2C2A（主文字与主按钮）
- `apply`：#3B6D11（应用动作）
- `danger`：#C0392B（删除）
- `border`：0.5px #D3D1C7（容器与按钮）
- **常规**：初始 → 白色次要按钮；保持低干扰
- **应用**：点绿色按钮 → 绿底白字；仅模拟操作
- **禁用**：勾选禁用 → 0.5透明度；不响应动作

来源：`index.html`，行 10–99, 325–334。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/dota/visual.html)

### 方案列表与详情的同一选择状态

分类：导航

当前方案在侧栏和详情同步，备份保持独立分组。

- 原侧栏宽260px、白底细右边框，方案区独立滚动；详情最大宽660px。
- 方案名称13px/500，备注与更新时间11px；长内容省略，不挤压详情。
- 选中项背景#F0EFE9、边框#D3D1C7；空列表给出添加入口解释。
- 原页面用div点击，本例改为按钮并补充aria-current；窄屏上下布局是演示补充。

适用：名称驱动的本地配置列表。

边界：不要让侧栏高亮和详情对象不一致。

- `sidebar`：260px（桌面列表宽）
- `selected`：#F0EFE9（选中背景）
- `scheme radius`：8px（选中形状）
- `detail max`：660px（详情阅读宽度）
- **无方案**：切换空列表 → 没有方案与添加解释；不保留过期详情
- **有方案**：注入匿名数据 → 显示名称与备注；可逐项选择
- **选中**：点击方案 → 列表高亮、详情同步；一次仅一个当前项

来源：`index.html`，行 20–30, 102–146, 790–848, 854–883。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/dota/navigation.html)

### 能力不可用时解释入口限制

分类：反馈

检测实际能力后改变入口，让用户理解为什么不能继续。

- 实际入口检测window.showDirectoryPicker；不支持时显示提示，读取按钮改为“需要 Chrome / Edge”并禁用。
- 旁边app.js存在“手动输入方案”降级逻辑，但index.html没有加载它；不能声称入口已实现该降级。
- 原入口也有测试通道，本例借此展示匿名演示数据，不需要真实游戏账户。
- 规范以能力检测为准，不把历史文案中的浏览器版本当作本次兼容性验证。

适用：依赖浏览器能力的本地工具。

边界：不要混用未接入脚本的降级行为，也不要仅凭浏览器名称认定能力可用。

- `warning surface`：#FAEEDA（能力限制提示）
- `warning border`：#FAC775（提示边框）
- `warning text`：#854F0B（提示文字）
- `disabled opacity`：0.5（不可用入口）
- **支持**：控制开关开启 → 读取入口可用；仅执行模拟
- **不支持**：控制开关关闭 → 警告出现、入口禁用；不假装能够读目录
- **测试通道**：点加载示例 → 示例说明出现；无账户要求

来源：`index.html`，行 751, 907–927；app.js 291–317（未被入口引用）。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/dota/capability.html)

### 命名必填、备注可选的保存弹层

分类：输入

先完成读取，再由用户命名；保存后返回明确的方案。

- 新建弹层标题可说明内容来源，名称必填，备注标注可选；名称空白时保留弹层并提示。
- 标准弹层最大480px，保存弹层宽版600px，24px内边距；遮罩黑35%。
- 打开后50ms聚焦名称输入；取消或点击遮罩关闭并丢弃待保存内容。
- 本例使用原生dialog补充键盘焦点管理，输入只进入内存，不调用原程序存储。

适用：从文件读入或复制后需要用户确认归属的配置。

边界：不要把文件被读取等同于用户已经保存。

- `modal width`：480px / wide 600px（编辑/保存弹层）
- `modal radius`：12px（圆角）
- `backdrop`：rgba(0,0,0,.35)（遮罩）
- `field padding`：8px 10px（输入）
- **填写**：点新建 → 名称聚焦、备注可选；等待用户命名
- **缺少名称**：空白保存 → 保持弹层并给文字提示；不产生方案
- **取消**：取消/遮罩 → 弹层关闭；不保存草稿
- **成功**：有效名称保存 → 详情名称同步；显示保存反馈

来源：`index.html`，行 435–483, 678–705, 1046–1101。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/dota/save.html)

### 按需展开的文件内容编辑

分类：输入

默认先看到方案说明，原始文本是次级视图。

- 内容区默认折叠，点击“查看文件内容”后展开；箭头旋转200ms，分隔线随展开出现。
- 文本区域为12px等宽字体、1.6行高、220px最小高度、#F9F8F5背景。
- 保存内容会更新方案时间、重新渲染列表和详情，并提示“文件内容已保存”。
- 本例新增已保存字节与未保存状态说明，属于演示补充；实际写入游戏需另一个动作。

适用：用户偶尔需要检查原始文件内容时。

边界：不要让折叠动作隐式保存，也不要把方案库保存称为写入游戏。

- `content min-height`：220px（原始文本编辑区）
- `code text`：12px / 1.6 monospace（配置阅读）
- `code background`：#F9F8F5（编辑表面）
- `toggle transition`：200ms（箭头旋转）
- **折叠**：初始 → 仅显示展开标题；降低信息密度
- **编辑**：展开并修改 → 文本保留；不自动保存
- **保存**：点保存修改 → 更新字节数和反馈；只改变内存示例

来源：`index.html`，行 367–432, 666–677, 885–905。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/dota/content.html)

### 写入前备份与阶段反馈

分类：业务模式

把旧内容和新方案分开，写入结果要明确到步骤。

- index.html的流程先尝试读取并保存旧内容为backup，再写入新方案；备份列表按时间倒序。
- 源码备份异常会记录警告后继续写入，这是实际限制，不能声称已保障“备份失败必停止”。
- 本规范演示增加明确确认和备份失败即停止，作为建议补充；全部读写仅模拟内存。
- 入口页目前只对user类型显示应用，backup详情不提供恢复按钮；旁边app.js的恢复分支不能当作已接入行为。

适用：有覆盖风险的本地配置操作。

边界：不要把尝试备份描述成保证备份成功，也不要展示未接入的恢复动作。

- `backup separation`：type: backup（独立备份组）
- `apply button`：#3B6D11（写入动作）
- `backup ordering`：reverse chronological（新记录优先）
- `suggested failure policy`：stop before write（本次演示补充）
- **待确认**：点模拟应用 → 确认目标与影响；可取消
- **备份失败**：模拟失败 → 停止并说明未写入；旧内容保留
- **写入失败**：模拟写入失败 → 说明已有备份；不报应用成功
- **完成**：两步完成 → 新内容与备份同时可查；仍仅内存

来源：`index.html`，行 875–883, 977–1042；app.js 73–78（未被入口引用）。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/dota/backup.html)

### 删除说明对象、范围和后果

分类：操作

确认文案带上方案名称，删除后不留下失效详情。

- 入口按对象类型显示“删除方案”或“删除备份”，确认中包含类型和名称，并说明不可撤销。
- 取消时保持选中对象和内容；确认后删除该对象、清空selectedId并回到欢迎状态。
- 删除影响工具保存的方案库，源码没有在此动作中删除真实游戏配置文件。
- 本例用HTML dialog说明浏览器confirm的内容，增加可访问的焦点行为；删除仅作用内存。

适用：方案库和备份库中的明确对象删除。

边界：不要把删除库记录写成删除游戏配置，或隐藏不可撤销后果。

- `danger ink`：#C0392B（危险动作）
- `danger border`：#E8B4B0（低强度危险边界）
- `confirmation scope`：object type + name（确认对象）
- **确认前**：点删除 → 明确对象与不可撤销；仍可取消
- **取消**：取消按钮 → 详情保留；不删除
- **删除后**：确认 → 欢迎/空状态；不显示旧详情

来源：`index.html`，行 84–90, 881–883, 1141–1154。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/dota/delete.html)

### 结果反馈说明动作和下一步

分类：反馈

成功、失败与普通结果分别编码，文字保持可理解。

- 实际入口Toast位于底部24px，多个提示纵向堆叠、间距6px，不遮住主要内容。
- 13px/500、9px 18px内边距、8px圆角；进入200ms，由下方8px淡入。
- 停留2200ms后300ms淡出、350ms移除；旁边未接入app.js是2400ms单Toast，不能混用。
- 成功写入的真实文案提醒重启游戏；本示例明确“模拟”，失败反馈保留动作阶段。

适用：轻量完成反馈，且任务结果还可在详情中查阅。

边界：不要仅闪一个成功图标，也不要把读取成功写成应用成功。

- `toast position`：bottom 24px（底部反馈）
- `toast lifetime`：2200ms + fade 300ms（实际入口时序）
- `toast enter`：200ms / translateY(8px)（进入）
- `success/error`：#3B6D11 / #C0392B（结果语义）
- **普通**：点保存反馈 → 深灰提示；说明库内保存
- **成功**：模拟写入成功 → 绿色提示；说明模拟及下一步
- **失败**：模拟写入失败 → 红色提示；清楚说明失败阶段

来源：`index.html`，行 492–525, 754–766, 1037–1040。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/dota/toast.html)

## WordJar · 单词罐

macOS 原生工具：查词浮窗、生词本、快捷键与权限 · Web 表达

来源：现有 WordJar SwiftUI 源码 · 2026-12-04 只读快照 · 网页示例不运行原生服务

### 查词浮窗与材料

分类：视觉

原生材料卡只保留词头、朗读、核心释义和已入本状态。

- PopupView 原生使用 hudWindow 材料；网页背景滤镜和明暗切换仅用于近似展示，不定义系统材质的固定颜色。
- 词卡宽 320、连续圆角 14，水平内边距 16、顶部 14、底部 12。
- 词头 20px semibold，释义 13.5px、行间额外 3px，段间 6px，页脚 11px。
- 未找到词条也有明确释义占位；关闭按钮与 Esc 退出。本页朗读仅显示说明。

适用：桌面查词这类需要迅速读懂、迅速离开的辅助界面。

边界：让例句和营销占用主要位置，或把网页滤镜当作原生材料实现。

- `accent`：#007AFF（资源色值的近似十六进制）
- `popup`：320px / radius14（原生卡片宽度）
- `spacing`：16px horizontal / 14px top / 12px bottom（卡片留白）
- `type`：20 / 13.5 / 11px（词头 / 释义 / 状态）
- `shadow`：black35% / radius20 / y10（卡片悬浮感）
- **命中**：显示匿名词条 → 核心中文释义与已记入状态；支持选择文字
- **未找到**：点击示例按钮 → 显示系统词典未找到中文释义；不给空白结果
- **退出**：关闭或 Esc → 词卡隐藏；再次查词可恢复

来源：`labs/wordjar/source-ui.txt`，行 1–103。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/wordjar/popup.html)

### 生词本搜索与列表

分类：输入

搜索单词或中文释义，行内保留频次、时间和轻量操作。

- 原生单词匹配不区分大小写，释义按输入文本包含匹配。
- 窗口最小 560×460，主窗口初始 620×520；网页为嵌入容器适配小屏。
- 列表词头 14px semibold，释义 12.5px 最多三行，右侧频次 11px、时间 10px。
- 单条删除直接移除当前列表；本例只修改匿名样本，无匹配文案是网页补充。

适用：个人查词历史的回看和检索。

边界：把删列表误写成连长期档案一起删除。

- `search`：max-width240 / radius8 / 13px（搜索区域）
- `row spacing`：12px gap / inset 8px 12px（列表密度）
- `definition`：12.5px / 3 lines（释义摘要）
- `metadata`：11 / 10px（次数 / 时间）
- **全部**：搜索为空 → 显示全部匿名词条；计数表示总词量
- **匹配**：输入单词片段或释义 → 只显示符合项；清空恢复全部
- **无匹配**：输入不命中内容 → 显示可恢复提示（Web 补充）；保留原列表
- **删除**：点击行内删除 → 该词从本页移除；长期档案不受影响

来源：`labs/wordjar/source-ui.txt`，行 105–270。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/wordjar/vocabulary.html)

### 空态与菜单栏入口

分类：导航

菜单栏是常驻入口，空生词本直接说明查词动作。

- 原生常驻菜单栏、Dock 不占位；菜单按查词、生词本、偏好设置、退出组织。
- 空态使用 44px 轻图形、14px 中等标题和 12px 次级操作说明。
- 原生空态文字硬编码默认 ⌘1；本分支保留默认场景，不声称会自动同步自定义组合。
- 网页菜单只报告选择，不调用 AppKit、系统剪贴板或退出应用。

适用：后台常驻、按需唤出的 macOS 工具。

边界：空态只写暂无数据，或假装网页能直接退出原生应用。

- `empty stack`：12px gap（空态节奏）
- `empty type`：44px symbol / 14px title / 12px help（图形与文案）
- `menu`：macOS native NSMenu（原生入口层级）
- **空**：0 个词 → 说明还没有单词与查词方式；为下一次真实使用提供方向
- **菜单打开**：点击菜单栏入口 → 显示四类功能；方向键移动，Esc 退出
- **选择**：点击菜单项 → 报告当前选择；演示不执行系统动作

来源：`labs/wordjar/source-ui.txt`，行 503–536。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/wordjar/empty-menu.html)

### 快捷键录制

分类：输入

点击进入录制态，组合有效才替换旧快捷键。

- 默认快捷键 ⌘1；录制态提示请按下新的组合键。
- 至少有 Command、Option、Control、Shift 中一个修饰键，避免普通按键被占用。
- 录制态以 accent15% 背景和 1px 强调边框显示，正常态 primary8% 底。
- 网页只在控件获得焦点时捕获；Esc 取消和文本错误说明是补充，不注册全局快捷键。

适用：需要用户自定义且避免误占普通输入的快捷键。

边界：用户未进入录制态时拦截全局按键。

- `recorder`：min-width110 / radius6（快捷键槽）
- `type`：13px medium monospace（组合键）
- `padding`：6px vertical / 12px horizontal（点击区域）
- `recording`：accent15% fill / 1px accent border（录制状态）
- **默认**：未录制 → 显示当前组合；点击才进入录制
- **录制中**：点击录制框 → 提示等待组合键；保留旧配置直到有效提交
- **无修饰键**：只按普通字符 → 说明需要修饰键；不替换旧值
- **有效组合**：按含修饰键的组合 → 显示新组合；保存到本页并结束
- **取消**：Esc → 恢复旧组合；Web 演示补充

来源：`labs/wordjar/source-ui.txt`，行 272–501。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/wordjar/hotkey.html)

### 权限与通用设置

分类：反馈

未授权时说明失去的能力，授权后把动作换成重新检查。

- 原生权限依赖辅助功能，以绿勾或橙色警告表达是否可读选中文本。
- 未授权的主要动作是打开系统设置，已授权切成次级重新检查。
- 通用卡使用 14px 内边距、10px 连续圆角、primary6% 填充和 primary8% 细边。
- 本例中的授权、启动项都只模拟，不发起真实系统权限。

适用：能力受到操作系统权限影响时。

边界：只写失败而不说明原因，或在规范站索取权限。

- `settings layout`：padding24 / section gap20（偏好页面）
- `card`：padding14 / radius10 / border .5px（设置组）
- `title / help`：13px / 11px（设置内容）
- `permission icon`：16px system symbol（状态反馈）
- **未授权**：初始示例 → 橙色状态和主行动；说明无法读取选中单词
- **已授权**：切换示例状态 → 绿色图标、次级检查动作；说明功能可用
- **检查**：点击重新检查 → 保留当前示例结果；不查询系统状态
- **开机启动**：点击开关 → 偏好值变化；不改系统启动项

来源：`labs/wordjar/source-ui.txt`，行 272–501。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/wordjar/permissions.html)

### 数据范围与清空确认

分类：业务模式

把可清空的列表与保留的长期档案分开说明。

- 原生 JSON 是当前结构化列表，Markdown 是追加式长期档案。
- 设置里的清空确认明确只清当前列表和 JSON，vocabulary.md 不会删除。
- 整理版 Markdown 导出基于当前列表；示例用预览替代系统保存面板。
- 源码中生词本顶部菜单还存在直接清空路径，和设置确认路径不完全一致；这是现有行为差异，未擅自宣称已统一。

适用：当前工作集与长期日志具有不同删除范围时。

边界：用清空数据统称多个范围，或暴露真实生词记录与本机路径。

- `data group`：10px internal gap / padding14（文件与操作分组）
- `file name`：10px monospace（文件身份）
- `danger`：native destructive role（清空范围）
- `dialog`：原生 NSAlert；Web 近似（确认与取消）
- **有词条**：初始3条匿名词 → 显示当前数量和两类文件；不展示本机绝对路径
- **请求清空**：点击清空 → 明确不会删长期档案；取消保持数量
- **确认**：点击清空确认 → 当前数量归零；长期档案仍保留
- **导出示例**：点击预览 → 显示匿名 Markdown；不操作本地文件

来源：`labs/wordjar/source-ui.txt`，行 272–501。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/wordjar/data.html)

## 求职跟踪

投递记录、轮次推导、笔试交付与分享范围 · 独立本机产品

来源：现有独立工具源码；原样样式与匿名状态演示 · 2026-12-04 本地只读快照

### 黑白工具视觉与结果色

分类：视觉

保留独立求职跟踪项目的黑白层级、胶囊操作与结果文字。

- 当前原型主色 #222；正文层级 #222/#696969/#979797，页面底 #F5F5F5。
- 按钮分实底、描边、轻操作与危险动作；常规过渡 120ms，实底按下 scale(.98)。
- 结果用“过、待定、挂”和颜色共同表达，不只依赖色彩。

适用：独立求职记录工具的控件和结果表达。

边界：把 Job-Hunting-Helper 的视觉直接套入这个独立项目。

- `palette`：#222 / #696969 / #979797（文字层级）
- `radius`：8px / 999px（容器 / 胶囊）
- `result`：#1B7A3A / #8A6A00 / #B42318（通过 / 等待 / 未通过）
- **默认**：初始 → 各动作形态与结果 chip；按重要程度区分
- **悬停/按下**：操作按钮 → 颜色变化与轻微缩放；保持文字与几何稳定
- **反馈**：点击示例 → 显示动作名称；仅本页状态

来源：`labs/jobtracker/source.css`，行 1–19、163–244。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/jobtracker/foundations.html)

### 投递列表与组合筛选

分类：导航

当前首页是列表，不把早期看板 CSS 当成当前信息结构。

- 源码 renderBoard 实际渲染 table，显示公司岗位、渠道、阶段与日期/笔试信息。
- 搜索匹配公司、岗位、地点、渠道等文本，与公司和阶段筛选叠加。
- 结束记录使用低强调背景与文字，仍能回看；空结果给清空筛选出口。

适用：持续跟踪多个岗位和当前行动。

边界：因函数叫 renderBoard 就把界面误称为卡片看板。

- `table`：min-width720px（原型表格；本例仅保留3列并适配宽度）
- `cells`：10px 12px / 13px（表格密度）
- `filter chip`：28px 高 / 12px（阶段筛选）
- `ended`：#9AA0A6 / #F5F5F6（结束记录）
- **全部**：无筛选 → 显示4条匿名记录；可输入关键字
- **组合筛选**：文本与阶段同时选 → 仅保留同时匹配项；计数更新
- **无结果**：筛选不命中 → 说明无匹配与恢复方法；清空恢复全部

来源：`labs/jobtracker/source.css`，行 119–193、599–644。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/jobtracker/filters.html)

### 阶段由轮次推导

分类：业务模式

添加流程后自动得到当前阶段，最终结果优先。

- syncJobStatus 先读最终 outcome；没有最终结果时，取最高 STAGE_RANK 的轮次。
- 轮次顺序：HR初筛、部门筛选、笔试、一面、二面、三面；无轮次默认已投简历。
- Offer、已拒绝、已放弃覆盖中间阶段。示例允许移除轮次观察恢复。

适用：业务阶段能够由明确流程记录推导时。

边界：让用户在多处重复维护同一阶段，产生冲突。

- `stage rank`：1–6（筛选→笔试→面试）
- `default`：已投简历（无流程时阶段）
- `outcome`：Offer / 已拒绝 / 已放弃（最终结果）
- **无轮次**：初始 → 已投简历；避免重复填写阶段
- **新增轮次**：点击添加流程 → 显示最高轮次阶段；低级轮次不覆盖高级
- **最终结果**：选择 outcome → 阶段变为最终结果；恢复进行后重新推导
- **移除**：移除最高轮次 → 回退到剩余最高轮次；不留下过期阶段

来源：`labs/jobtracker/source.css`，行 406–412、546–580。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/jobtracker/stages.html)

### 筛选与面试的条件字段

分类：输入

根据流程类型显示必要信息，面完后再填写反馈。

- HR初筛、部门筛选和面试属于不同记录类型。
- 筛选只记日期和结果；面试才展示可选会议相关内容。
- 待筛/待面与完成结果分开；结果包括尚未出结果、过、待定、挂。
- 网页流程切换仅修改匿名记录，不访问会议链接。

适用：不同流程需要不同信息量时。

边界：在初筛阶段就要求会议链接或面试复盘。

- `field`：padding9px 12px / radius8（行内输入）
- `textarea`：min-height88px / line1.5（面试反馈）
- `round card`：现行 jt-round / is-current（当前轮次）
- **待筛**：筛选类型 → 只显示日期等基本项；不要求会议信息
- **待面**：面试类型 → 出现可选会议链接；仍未填写反馈
- **完成**：标记已完成 → 结果和反馈出现；可改回待进行

来源：`labs/jobtracker/source.css`，行 127–141、379–412、546–580。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/jobtracker/rounds.html)

### 笔试交付前后状态

分类：反馈

截止与题目先出现，交付后再处理回答与结果。

- 原型用 handoff、answers、completed 和结果综合判断笔试是否待做。
- 交付前关注截止时间与题目，交付后关注回答、反馈与结果。
- 本例只有文本与交付状态，不接入原型的 exam-files 上传接口。

适用：笔试、作业等先执行后复盘的流程。

边界：把录入题目误写成已完成，或在设计站接收真实作业附件。

- `exam stage`：待做 / 已交 / 结果（交付过程）
- `textarea`：88px 基础 / 140px tall（题目与回答）
- `result chip`：wait / ok / no（状态视觉）
- **待做**：初始 → 截止时间与题目说明；不提前展开结果
- **已交**：点击已交作业 → 展开回答与结果；不上传文件
- **恢复**：点击恢复待做 → 收起后续字段；保留本页已填写内容

来源：`labs/jobtracker/source.css`，行 140–141、191–193、406–435。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/jobtracker/exam.html)

### 分享件与完整备份

分类：业务模式

先让用户理解范围，再预览不同用途的数据。

- sharePack 明确用于投递情况，排除 JD 全文、题目正文、作业、反馈、会议链接、私人备注等。
- 完整备份保留复盘与私密范围，原型明确提醒不要发给老师。
- 源码 shareJob 包含 location，assertShareClean 又将 location 列为禁用，存在实现冲突；示例只展示范围，不宣称原导出已正常。
- 本页仅预览匿名对象，不下载真实资料。

适用：同一数据需要给不同受众时。

边界：用“导出”一个按钮掩盖分享与完整备份的范围差异。

- `formats`：job-tracker-share / job-tracker（分享 / 备份）
- `preview`：12px monospace（可检查的数据范围）
- `scope`：白名单字段（分享内容控制）
- **分享件**：选择分享 → 仅公开投递字段；敏感范围不进入预览
- **备份**：选择完整备份 → 展示额外匿名私人字段；明确不适合转发
- **审阅**：对比预览 → 字段可读；不执行文件或网络操作

来源：`labs/jobtracker/source.css`，行 649–681。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/jobtracker/sharing.html)

### 导入合并与错误恢复

分类：输入

相同公司岗位合并，无效输入保留原列表。

- 原 mergeImportedJobs 优先匹配 id，再匹配 company+role。
- 本例覆盖无 id 文本样本的公司+岗位合并；已存在更新，新组合插入前部。
- 实际实现还保留或迁移轮次；本例只展示岗位摘要，不宣称支持完整备份导入。
- 非法 JSON 或缺失公司、岗位时说明原因，原样例保持不变。

适用：用户自主迁移个人记录时。

边界：解析失败后清空现有记录，或假装少量摘要示例覆盖完整数据迁移。

- `merge key`：id → company + role（源实现匹配顺序）
- `input`：jt-area--tall 140px（JSON 输入）
- `error`：#B42318（无效数据反馈）
- **有效样本**：填入预置数组 → 可检查原数据；只用匿名记录
- **合并**：点击预览合并 → 报告更新/新增数；不重复创建同组合
- **错误**：输入格式错误 → 说明无效且保留原列表；修正后可重试

来源：`labs/jobtracker/source.css`，行 127–141、649–681。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/jobtracker/import.html)

## UI 走查工具

深色图层工作台、叠图、微调、标注与检查状态

来源：现有独立工具源码；原样样式与匿名状态演示 · 2026-12-04 本地只读快照

### 深色工作台与工具选择

分类：视觉

原工具使用深色表面、系统蓝和32px工具组。

- toolbar 52px 高，玻璃底 rgba(28,28,30,.72)、blur20。
- 表面 #000/#1C1C1E/#2C2C2E/#3A3A3C，字色 #F5F5F7/#A1A1A6/#6E6E73。
- 工具按钮 32×32、圆角6；当前工具蓝底白色，悬停用轻白底。
- 4px 空间刻度和200ms基础过渡仅属此项目，不强制其他品牌复用。

适用：图像与界面对比工具的高密度工作区域。

边界：把深色工具表面当作所有项目的统一视觉。

- `blue`：#007AFF（当前工具与主要操作）
- `toolbar`：52px / blur20（顶部工具区）
- `tool`：32×32px / radius6（工具按钮）
- `motion`：200ms cubic-bezier(.25,.1,.25,1)（基础状态过渡）
- **默认**：进入 → 选择工具激活；工具组互斥
- **切换**：点击其他工具 → 蓝底转移；只有一个当前工具
- **悬停**：鼠标进入 → 轻白背景；不改变控件位置

来源：`labs/uireview/source.css`，行 12–174。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/uireview/foundations.html)

### 图层选择、显隐与置顶

分类：操作

保留原型图层卡的选择与层次规则，用匿名布局代替截图。

- 图层卡圆角8、内边距8、1.5px透明边框；选中改为蓝边和蓝色6%底。
- 每层可独立显隐，隐藏不等于删除。
- 置顶改变叠放顺序但不改变内容；原工具另支持拖拽，此例用明确按钮覆盖排序。
- 新增最多5层是本演示容量限制，不是原产品规则。

适用：需要操作多个画布图层时。

边界：把隐藏等同删除，或把示例5层上限写成产品限制。

- `layer card`：radius8 / padding8 / border1.5（图层项）
- `selection`：#007AFF / blue6%（当前图层）
- `dragging`：opacity .4（原型拖拽视觉）
- **选择**：点击图层卡 → 蓝边和当前画面强调；同步当前层
- **隐藏**：点击显隐 → 对应匿名画面隐藏；数据与顺序保留
- **置顶**：点击置顶 → 图层重排且画面盖在上面；不删除其他层
- **新增**：点击添加匿名图层 → 出现新卡和占位布局；不读取上传文件

来源：`labs/uireview/source.css`，行 358–508。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/uireview/layers.html)

### 叠图、透明度与闪烁对比

分类：输入

先选择两个不同图层，再用透明度检查差异。

- 基准与对比层必须不同；相同选择给出错误。
- 开始对比会选中对比层并初始化50%透明度。
- 0/50/100快捷值与滑块同步；闪烁在100%与0%之间切换。
- 匿名色块只是检查控件与状态，不是实际设计差异检测结果。

适用：设计稿和实现截图需要叠放检查时。

边界：没选基准就开始检测，或让数值与视觉透明度不一致。

- `select`：28px 高 / radius4 / 12px（图层选择）
- `opacity`：0–100% / initial50%（叠图透明度）
- `slider`：4px track / 16px knob（微调滑块）
- `action`：32px 高 / radius6（开始对比）
- **未开始**：初始 → 选择两个图层；控件等待有效对象
- **相同图层**：选同一层后开始 → 错误提示；不进入对比
- **对比中**：有效开始 → 上层50%；滑块和快捷值同步
- **闪烁**：点击闪烁 → 上层显/隐；有助观察位置差异

来源：`labs/uireview/source.css`，行 2652–2768。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/uireview/compare.html)

### 像素微调与基准点

分类：输入

以用户标记位置为零点显示偏移，不改变基准图。

- 方向动作只移动对比图，步长由当前选择决定。
- 标记基准记录当前对齐位置，使相对dx/dy归零。
- 原工具显示 px/3 的 pt，属于3倍图约定，不能泛化为通用像素换算。
- 本例保留相对读数与透明叠图，不读取实际屏幕坐标。

适用：要把肉眼差异变为可沟通数值时。

边界：只移动图层不更新读数，或不说明3倍图假设。

- `nudge`：方向步进 / px（对比层位移）
- `anchor`：当前 offsetX / offsetY（读数零点）
- `pt display`：px ÷ 3 / 1位小数（原工具约定）
- **基准**：初始 → dx0 dy0；保留初始画面偏差
- **微调**：点击方向 → 对比层移动、读数更新；基准图固定
- **重新标记**：点击标记对齐基准 → 读数清零；当前位置成为新参考

来源：`labs/uireview/source.css`，行 2770–2853。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/uireview/nudge.html)

### 标注与撤销重做

分类：操作

添加、清空、撤销和重做都可恢复到之前状态。

- 原型的 undo/redo 支持添加、删除和清空全部操作。
- 新的编辑发生后旧 redo 分支失效，避免错误跨分支恢复。
- 本例用匿名矩形标注演示操作历史；不复制实际截图、缺陷内容或截图数据。
- 清空后仍可撤销，和直接不可恢复删除区分。

适用：设计走查需要反复修正标注时。

边界：清空不可恢复，或新的编辑后仍保留旧分支重做。

- `annotation`：红色边框与序号（匿名标注）
- `history`：undo / redo stacks（状态恢复）
- `empty history`：disabled（不可用操作）
- **新增**：点击画布或添加按钮 → 出现编号矩形；写入撤销历史
- **撤销**：点击撤销 → 移除最近变化；可重做
- **重做**：点击重做 → 恢复刚撤销状态；维持历史顺序
- **清空**：点击清空 → 画布无标注；撤销可恢复全部

来源：`labs/uireview/source.css`，行 138–174、232–281。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/uireview/annotations.html)

### 缩放与适应画布

分类：导航

缩放范围、数值与画布变化同步。

- zoom 限制0.1–5，每次按钮±0.1。
- zoomToFit 为画布留40px余量，取宽高适应值与1的最小值。
- 本例保留10%–500%与fit≤100%的约束；缩放中心固定，原鼠标锚点缩放未在此复现。

适用：画布内容超过视口时。

边界：把查看缩放写入图层真实尺寸，或宣称本例实现完整锚点缩放。

- `range`：10%–500%（缩放边界）
- `step`：10%（按钮步进）
- `fit`：min(scaleX,scaleY,1)（不放大小图）
- `readout`：monospace（百分比读数）
- **默认**：初始 → 100%；保持内容比例
- **缩放**：加减 → 读数与画面同步；边界禁用对应按钮
- **适应**：点击适应 → 内容适合当前区域；不超过100%

来源：`labs/uireview/source.css`，行 582–663。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/uireview/zoom.html)

### 走查进度、停止与差异结果

分类：反馈

自动过程有明确进行、停止和结果三个状态。

- 原型提供停止按钮、进度条、状态文字和按项差异结果。
- 开始后禁止重复启动，停止结束当前计时并保留停止位置。
- 结果颜色区分ok/warn/bad，差异说明保持编号和具体数值。
- 本例结果固定且明确标匿名示例，没有执行识别算法、AI、TAPD或协作提交。

适用：长耗时检查必须允许用户掌控时。

边界：没有真实运行却声称发现了用户截图中的问题。

- `progress`：5px 高 / radius3 / blue→purple（进度条）
- `progress motion`：250ms（数值变化）
- `stop`：28px / red / 11px（停止操作）
- `verdict`：green / orange / red（通过 / 注意 / 问题）
- **未开始**：初始 → 开始可用、停止禁用；等待用户动作
- **运行中**：点击开始 → 进度变化、开始禁用；可以停止
- **停止**：点击停止 → 保留停止百分比；允许重新开始
- **完成**：进度到100% → 展示2条固定匿名差异；不发送缺陷

来源：`labs/uireview/source.css`，行 2934–2956、3138–3228。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/uireview/review-states.html)

## 消费觉察工具

暖纸色分步体验 · 选择、估算与自我回看

来源：consumption-app / index.html · 2026-12-04 本地单页原型快照；只提炼界面和状态，不包含个人答案；换算不是测量结果

### 暖纸色与低压力入口

分类：视觉

暖底、纸色卡片和单一强调色组织短流程。

- 页面#F5F0E8，卡片#FFFDF8，主文字#1A1A1A，强调#D4502A；边框#E0D8CC。
- 屏幕内容最大420px，常规左右内边距24px；原型定位单列短流程。
- 卡片16px圆角、20px内边距、轻阴影，主按钮14px圆角。
- 原稿封面36px/800，页面标题22px/700；颜色与强调服务内容层级，不套用其他工具皮肤。

适用：消费觉察原型的短时自我回看体验。

边界：不要将暖色风格自动推广为所有项目的公共皮肤。

- `background`：#F5F0E8（暖纸底）
- `card`：#FFFDF8（内容表面）
- `accent`：#D4502A（数值与选中）
- `screen max-width`：420px（单列体验）
- `card radius`：16px（内容容器）
- **默认**：初始 → 纸色卡片和黑按钮；清楚识别开始入口
- **窄容器**：切换宽度 → 单列收缩；保持文字可读

来源：`index.html`，行 10–20, 49–105, 213–235, 339–355。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/consumption/visual.html)

### 四步问题与结果页的进度区分

分类：导航

进度条包含到结果的过渡，题目计数只统计问题。

- 源码有封面s0、四个问题页s1–s4、结果页s5；一次仅一个screen.active。
- 顶栏3px高，进度公式step/5：第4道问题是80%，结果页才100%。
- 每次切页滚到页顶，新页400ms淡入并上移16px；进度宽度500ms过渡。
- 本例增加返回与焦点转移以便检查状态；原型只提供向前和结果页重测。

适用：步骤数与最终结果阶段不同的短问卷。

边界：不要把4/4误说成所有计算和结果已经完成。

- `progress`：3px / #D4502A（顶部定位）
- `progress calculation`：step / 5（含结果阶段）
- `screen enter`：400ms ease / 16px（换页）
- `progress transition`：500ms ease（宽度变化）
- **封面**：初始 → 0%；开始后进入问题1
- **问题4**：到第4问 → 4/4与80%；尚未展示结果
- **结果**：完成问题 → 100%；提供重新开始

来源：`index.html`，行 34–61, 536–542。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/consumption/steps.html)

### 先选择再继续的单选卡片

分类：输入

整行是触点，选中状态同时改变边框、底色和标记。

- 原第1步先要求单选，再启用下一步；初始hourly为0，不默认替用户选择。
- 选项15px，14px 18px内边距，12px圆角，20px圆形选择标记。
- 已选状态使用强调色边框和浅强调底，并提升字重。
- 示例用中性档位替代收入与职业标签，不发布或推断个人收入。

适用：有限选项中的单一选择。

边界：不要在未选择时让默认值悄悄进入计算。

- `option padding`：14px 18px（整行触点）
- `option radius`：12px（选择容器）
- `check size`：20px（可见选择标记）
- `selected`：#F5E6E0 / #D4502A（选中反馈）
- **未选**：初始 → 全部未选、下一步禁用；需要主动选择
- **已选**：点某档位 → 仅一个标记填充；启用下一步
- **更改**：点另一项 → 旧选择取消；只保留新选择

来源：`index.html`，行 107–154, 389–413, 544–550。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/consumption/single.html)

### 多选标签与“没有”项的冲突边界

分类：输入

多选允许组合，但排除项应有明确互斥规则。

- 原标签是可重复切换的胶囊，padding8px 16px、gap10px，选中橙底白字。
- 原toggleTag只切换class，因此“以上都没有”可与具体选项同时选中，这是源码限制。
- 原App/支出标签上的data-min、data-amount没有驱动时长或金额，不能描述为自动计算。
- 本例明确增加“没有”与其他项互斥，并以按钮aria-pressed表达状态；属于规范建议补充。

适用：带有排除选项的多选控件。

边界：不要把原型已有标签高亮误称为完善的互斥和自动汇总。

- `tag radius`：100px（胶囊）
- `tag spacing`：10px（多选排列）
- `selected color`：#D4502A / white（选中）
- `none exclusivity`：建议补充（防止矛盾答案）
- **多选**：选两个普通项 → 两个标签选中；保留组合
- **没有**：点没有 → 其他项取消；不保留矛盾
- **再次具体选择**：点普通项 → 没有取消；恢复具体组合

来源：`index.html`，行 156–180, 421–433, 464–471, 552–554。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/consumption/tags.html)

### 数值滑块始终携带单位

分类：输入

拖动时即时更新可读值，零值使用自然语言。

- 时长0–8小时、步进0.5小时；0显示“几乎没刷”，不足1小时显示分钟。
- 金额0–500、步进10；0显示“没花”，其余显示货币符号。
- 原右端标注“¥500+”，实际滑块最大500，不能记录任意500以上精确金额；演示明确显示上限。
- 数值20px/700、强调色；滑轨4px，22px圆形拇指。

适用：允许粗略估计的数值输入。

边界：需要精确超范围值时不要只提供封顶滑块。

- `hours range`：0–8 / step 0.5（时间粒度）
- `amount range`：0–500 / step 10（金额粒度）
- `value`：20px / 700（实时数值）
- `thumb`：22px（拖动目标）
- **零**：调到最小 → 几乎没刷/没花；明确没有发生
- **半小时**：调到0.5 → 30分钟；单位自然转换
- **上限**：金额到500 → ¥500（上限）；不伪装无限范围

来源：`index.html`，行 182–211, 439–450, 477–488, 556–565。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/consumption/ranges.html)

### 大数字下方解释估算组成

分类：反馈

总量、明细和换算关系在同一屏可核对。

- 结果页64px/800大数字强调总额；卡片中按时间换算、金额和等价时间逐项列出。
- 源码公式为round(自报时长×选择时薪)+自报金额，并不是实际注意力测量或确定损失。
- 本例增加“虚构换算示例”和公式说明，避免将金额包装成客观事实。
- 金额为0时不展示无意义的金额明细；全部为0时显示明确空结果。

适用：解释原型中假设值如何形成结果。

边界：不要称为真实财务损失、心理测量或对用户行为的客观判定。

- `big number`：64px / 800（主要换算结果）
- `result row`：14px 0（明细节奏）
- `row divider`：1px #E0D8CC（条目分隔）
- `formula`：round(hours × hourly) + money（源码换算）
- **有输入**：选择示例数据 → 总额与明细一致；可核对公式
- **全为零**：选择零数据 → 零值和无条目解释；不制造负面结论

来源：`index.html`，行 243–270, 575–615, 641–645。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/consumption/bill.html)

### 解释性提问与结论强度

分类：文案

问题帮助回想情境，评语避免替人下结论。

- 原结果页先展示深色问题卡，再用ok/warn/neutral三类浅底提示回应选择。
- 问题卡18px/1.6、20px圆角、28px 24px内边距，优先形成停顿与阅读。
- 源码将部分感受归因到App设计，这是未经本次验证的强归因；本例改为开放提问，不当作事实规范。
- 本例保留三种反馈容器，但评语仅解释示例选择，不对真实个人作判断。

适用：以自我回看为目标的轻量体验。

边界：不要从几道选择题推断人格、心理状况或唯一因果。

- `question`：18px / 1.6（反思提问）
- `question radius`：20px（阅读停顿）
- `verdict accent`：3px left border（语义区分）
- `verdict colors`：#E8F5E9 / #FFF3E0 / #F5E6E0（三类提示背景）
- **主动**：选择主动示例 → 绿色提示；邀请回顾有效选择
- **被动**：选择被动示例 → 暖色提示；提出可尝试的问题
- **混合**：选择混合示例 → 中性提示；允许复杂感受同时存在

来源：`index.html`，行 274–314, 617–639。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/consumption/reflection.html)

### 重测必须清除上一轮状态

分类：操作

重新开始同时重置数据、控件、计数和进度。

- 源码restart将hourly归零、hours还原1、money还原50，清空感受计数与选中标签，再回封面。
- 第一次选择的下一步重新禁用，避免继承上一轮身份假设。
- 原showResult每次累加感受计数；演示以本轮选择重新计算，标明幂等处理是补充。
- 本例不使用localStorage或请求接口，刷新也不会恢复任何答案。

适用：可以多轮使用的问卷和估算工具。

边界：不要只切回封面而保留隐藏答案，也不要重复渲染时重复计数。

- `reset defaults`：hourly 0 / hours 1 / money 50（原初始值）
- `selection reset`：none（清除上一轮）
- `progress reset`：0%（回封面）
- **完成一轮**：选择匿名标签后结算 → 结果计数可见；重复结算不累加
- **重新开始**：点重新测一次 → 所有标签清除；计数回0、继续禁用

来源：`index.html`，行 528–534, 568–574, 650–663。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/consumption/restart.html)

## 图层爆炸图工具

参数侧栏与可视化舞台 · 图层、透明度与导出

来源：exploded / index.html · 2026-12-04 本地源码快照；未复制 assets.js 中的原始素材；示意图由本页生成

### 参数分组侧栏与舞台

分类：容器

控件留在一侧，主要空间用于查看变化。

- 原侧栏固定308px、16px内边距，分为图层、视角、堆叠、标注、画布、操作。
- 各组用细上边线与11px辅助标题区分，不为每个参数增加大卡片。
- 右侧舞台居中显示画布，底部信息同时报告画布尺寸和导出尺寸。
- 本例压缩为三组并补充窄屏堆叠，原页面为桌面固定侧栏，不能宣称已具备移动适配。

适用：画面生成、参数调试类桌面工具。

边界：不要把舞台切成彼此不共享状态的图片卡片。

- `sidebar`：308px（原桌面控制区）
- `base font`：13px（工具文字）
- `section title`：11px / 600 / .6px（参数分组）
- `line`：#E3E5E8（分区）
- `accent`：#2563EB（控制焦点）
- **默认**：初始 → 参数与舞台并列；主要反馈靠近画布
- **标签关闭**：取消标签 → 舞台简化；参数保留
- **颜色改变**：选择强调色 → 示意物更新；不加载外部素材

来源：`index.html`，行 9–40, 92–124, 136–205, 643–645。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/exploded/workspace.html)

### 图层顺序、命名与操作在同一行

分类：操作

列表顺序与上下移动的实际含义一致。

- 源码图层数组自下而上，列表column-reverse，因此视觉上方是更高图层。
- 每行含缩略图、可编辑名称、尺寸/透明标记和上下移、透明切换、删除按钮。
- 名称聚焦时才出现蓝色边框，不让静态文字像一个表单墙。
- 源码上下移动越界时无动作；本例补充禁用边界按钮和较大触点，不复制20×17px的小触点限制。

适用：具有视觉堆叠关系的素材列表。

边界：不要让“上移”与画面实际层级相反。

- `list gap`：7px（图层节奏）
- `layer radius`：8px（每行容器）
- `thumbnail`：34 × 44px（缩略图）
- `name text`：12px（行内名称）
- `list order`：column-reverse（高层在视觉上方）
- **改名**：编辑名称 → 只有聚焦框显示边界；画面名称同步
- **上/下移**：点移动 → 列表和堆叠顺序变化；边界禁用
- **删除**：点删除 → 该行移除；其他层保留

来源：`index.html`，行 44–74, 710–747。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/exploded/layers.html)

### 数值控件与画面拖拽同步

分类：输入

同一个状态同时驱动滑块、数值和画面。

- 俯视角0–75°、水平旋转−60–60°；滑块右端使用等宽数字并显示单位。
- 画面拖拽每像素分别改变yaw0.28°、pitch0.24°，取整并限制范围，然后同步控件。
- pointerdown捕获指针，up/cancel结束grabbing；本例保留该交互关系。
- 示意层采用CSS3D统一旋转，只演示状态同步；原项目使用自定义Canvas投影，不声称像素级还原。

适用：具有直接操控和精确调参两条路径的工具。

边界：不要让拖拽只改画面而不更新可见数值。

- `pitch`：0–75° / default 52°（俯视角）
- `yaw`：−60–60° / default −16°（水平旋转）
- `drag gain`：yaw .28 / pitch .24（每像素变化）
- `value width`：46px（稳定读数）
- **滑块**：拖动参数 → 数值和画面同步；单位保持可见
- **画面拖动**：按住舞台 → grab变grabbing；同步两个角度
- **边界**：拖出范围 → 数值停在上下限；不溢出控件

来源：`index.html`，行 37–40, 139–145, 244–248, 673–695, 795–810。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/exploded/view.html)

### 透明标记决定棋盘格与引导线

分类：视觉

棋盘格解释透明区域，不是素材自身的一部分。

- 源码缩放采样图像到最长240px，alpha<12计为透明；透明像素占比超过12%时标记透明层。
- 透明层且showChecker开启时绘制棋盘格；用户可以手动切换透明层标记，影响棋盘格和引导线。
- 棋盘格为24×24图案，白色与#E6E8EA组成12px方格。
- 采样只是一种启发式，本例用生成图形演示标记开关，不读取或分析用户素材。

适用：图层透明区域和可见内容边界的解释。

边界：不要把棋盘格当作已写入图片的像素或完美自动识别。

- `analysis max`：240px（采样尺寸）
- `alpha cutoff`：12 / 255（透明像素判断）
- `clear ratio`：>12%（透明层启发式）
- `checker tile`：24px / 12px squares（显示透明区域）
- **透明层**：标记开启 → 棋盘格透过几何图形留白显示；辅助理解边界
- **不透明**：关闭透明标记 → 实色底板；不显示透明引导
- **隐藏棋盘**：关闭棋盘开关 → 透明标记保留；只改变辅助显示

来源：`index.html`，行 263–291, 415–422, 519–527, 738–741。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/exploded/alpha.html)

### 替换与追加要说明目标

分类：操作

单图定向替换，多图和舞台拖入追加，不让文件落点含糊。

- 点击缩略图记录pickTarget；单图且目标有效时替换该层，多图或无目标时追加。
- 拖入只接收image类型，非图片显示错误；拖动进入舞台显示蓝色浅遮罩与虚线框。
- 原错误状态通过err显示，但加载失败与draw清错存在时序限制，本例只演示明确的输入结果。
- 示例按钮注入代码生成的匿名素材名，不打开文件选择器也不接受真实文件。

适用：需要明确替换/追加语义的素材工具。

边界：不要只写“上传成功”而不说明替换了哪一层。

- `drop overlay`：rgba(37,99,235,.06)（可放置范围）
- `drop border`：2px dashed #2563EB（拖入反馈）
- `replace condition`：target exists + one image（替换）
- `append condition`：multiple or no target（追加）
- **单图替换**：选已有目标+单图 → 目标内容更新；层数保持
- **多图追加**：选择多图 → 新增两层；不覆盖目标
- **非图片**：选择错误类型 → 红色错误；层列表不变

来源：`index.html`，行 99–104, 751–791, 812–823。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/exploded/import.html)

### 画布比例、背景和导出倍数

分类：操作

预览尺寸和导出像素分别显示，透明输出保留真实Alpha。

- 原画布提供16:9、4:3、1:1、4:5和宽幅；导出倍率1×/2×/3×，默认2×。
- 背景分纯白、透明、自定义；仅自定义显示颜色控件。
- 导出新建目标尺寸Canvas，以同一渲染函数绘制，toBlob为空时报告错误。
- 本例用320级匿名示意画布生成PNG，降低示例资源占用；比例和倍数关系沿用源码，不复制任何原素材。

适用：图像生成器的可预期导出。

边界：不要将屏幕CSS尺寸当作实际导出像素。

- `source sizes`：1920×1080 / 2000×1500 / 1600×1600 / 1080×1350 / 2400×1000（原输出选项）
- `export scale`：1× / 2× / 3×（像素倍率）
- `background modes`：white / transparent / custom（背景职责）
- `demo base`：320px级（本次资源缩减）
- **透明**：选择透明 → 预览棋盘但输出不含棋盘；PNG保留透明区域
- **自定义**：选择颜色 → 颜色控件出现；导出用所选颜色
- **倍率变化**：选择2×或3× → 输出像素更新；不改变逻辑画布比例

来源：`index.html`，行 170–194, 643–645, 700–707, 825–844。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/exploded/export.html)

### 短提示与持续错误使用不同层级

分类：反馈

完成结果快速确认，失败信息保留可恢复的解释。

- 原tip在舞台顶部居中，深色半透明底、14px圆角、11px文字，1600ms后消失，250ms透明度变化。
- err位于舞台底部，白底红边并加3px红色左边框；文本以“出错了：”开头。
- 源码draw成功会clearFail，保存时localStorage配额异常静默；“刷新不丢”的原提示存在边界。
- 本例将保存失败持续显示且明确未保存，属于补充建议；模拟状态不读写真实存储。

适用：有快速操作反馈和可恢复错误的编辑工具。

边界：不要把渲染成功当作持久化成功，也不要保证静默失败的保存绝不丢失。

- `tip life`：1600ms（短确认）
- `tip transition`：250ms（透明度）
- `tip background`：rgba(26,29,33,.86)（轻量反馈）
- `error left border`：3px #C0392B（持续问题）
- **完成**：模拟更新 → 短提示出现；自动消失
- **保存失败**：模拟配额错误 → 持续红色错误；不声称已保存
- **恢复**：再次成功 → 错误清除、提示成功；当前状态可理解

来源：`index.html`，行 105–119, 229–239, 636–667。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/exploded/feedback.html)

### 重新适配与恢复默认分开

分类：操作

一个只改缩放，另一个重置参数和素材，不能混为同一动作。

- 原fit只把zoom设为100并同步UI、绘制，提示“已重新适配”。
- reset先确认“恢复默认参数和默认素材？当前设置会丢失”，再清除存储并重新初始化。
- 默认视角52°/−16°、间距150、缩放100，其他参数按DEF恢复。
- 本例使用匿名几何素材及内存状态，确认中明确重置范围；不调用原工具localStorage。

适用：参数编辑器中需要轻恢复和全重置两种动作。

边界：不要把一个自动适配按钮做成隐式清空工作。

- `fit scope`：zoom = 100（只重新适配）
- `reset scope`：parameters + assets（全部恢复）
- `defaults`：pitch52 / yaw−16 / gap150 / zoom100（原默认参数）
- **重新适配**：点适配 → 缩放回100；其他参数与图层名保留
- **取消恢复**：取消确认 → 全部保留；不更改内容
- **恢复默认**：确认恢复 → 参数与素材名一起重置；清楚说明范围

来源：`index.html`，行 244–248, 847–866。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/exploded/reset.html)

## 交互动效

可操作、可查看代码的交互实验

来源：独立实现与项目行为提炼 · 2026-12-04

### 按下反馈

分类：按钮

颜色与轻微压缩响应按下，释放后立即回到原位。

- 先响应按下，再在 click 提交动作；不要在 pointerdown 提前提交。
- 缩放幅度只承担触感，不改变按钮占位或让相邻内容跳动。
- 开启“减少动态效果”时保留功能与终态，关闭非必要运动。

适用：需要快速确认输入已被接收的按钮。

边界：按下反馈不代表保存成功；必须由真实结果提供完成态。

- `duration`：180ms（基础反馈）
- `scale`：.98（按下态）
- **默认**：等待操作 → 按钮保持原尺寸；可用鼠标或键盘激活
- **按下**：Pointer down / Space → 缩小到 .98；保持布局占位
- **释放**：click → 恢复原尺寸，计数增加；每次 click 仅响应一次

来源：`site/labs/motion/press.html`，行 完整文件。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/motion/press.html)

### 提交状态变换

分类：按钮

同一颗按钮完成待提交、处理中、完成与失败的连续反馈。

- 进入忙碌态后禁用重复提交，并保留可取消的等待入口。
- 失败保留上下文、提供重试；成功由真实请求结果触发。
- 此例取消的是本地计时器；生产请求中“取消等待”不等于服务器回滚。
- 减少动态效果时停止旋转，仍保留“正在保存”文字。

适用：耗时操作的可追踪反馈。

边界：不要在真实结果返回前显示“已保存”；取消等待不能替代服务端事务撤销。

- `feedback`：180ms（颜色）
- `demo delay`：1000ms（演示延迟，非产品参数）
- **默认**：可提交 → 保存改动；点击提交
- **处理中**：提交后 → 旋转图标与正在保存；防止重复提交，可取消
- **失败**：模拟失败 → 重试保存；保留上下文
- **完成**：模拟成功 → 已保存；显示结果
- **取消**：处理中点击取消等待 → 恢复保存改动；停止本地计时器，示例记录不改变

来源：`site/labs/motion/submit-state.html`，行 完整文件。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/motion/submit-state.html)

### 按住确认

分类：按钮

按住直到进度完成，提前松开就取消。键盘与指针共用一套状态。

- 持续按住达到 900ms 才改变本地状态。
- 提前松开、离开焦点或 pointercancel 都复位进度；键盘 Enter/Space 可操作。
- 开启“减少动态效果”时保留功能与终态，关闭非必要运动。

适用：需要表达持续承诺且后果较轻的实验。

边界：不能作为不可恢复删除的唯一确认方式，也不能只支持指针设备。

- `hold`：900ms（本实验阈值）
- **空闲**：初始/重置 → 归档按钮和时长说明；可开始按住
- **进行中**：保持按住 → 进度填充增长；松开或失焦取消
- **取消**：不足900ms松开 → 进度归零，原对象保留；可再次尝试
- **完成**：达到900ms → 已归档；需要重置后才能再次操作

来源：`site/labs/motion/hold-confirm.html`，行 完整文件。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/motion/hold-confirm.html)

### 输入聚焦

分类：输入

标签始终可见，焦点在边框与轻量焦点环中体现。

- 焦点环在输入外沿呈现，避免边框变粗导致内容抖动。
- 焦点离开后保留文本，placeholder 只在为空时出现。
- 开启“减少动态效果”时保留功能与终态，关闭非必要运动。

适用：单行输入聚焦反馈。

边界：不要用 placeholder 替代始终可见的字段标签。

- `duration`：180ms（焦点变化）
- `ring`：3px（焦点环）
- **空白**：初始 → 显示标签和占位说明；可聚焦
- **聚焦**：点击或Tab进入 → 边线和3px焦点环变化；输入内容
- **已填写**：失焦 → 焦点环撤去，文本保留；再次聚焦可续改

来源：`site/labs/motion/focus-field.html`，行 完整文件。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/motion/focus-field.html)

### 输入错误与修正

分类：输入

提交后错误就近出现，修正输入后解除错误态。

- 提交时才校验，错误紧贴字段并设置 aria-invalid。
- 修正时移除上一次错误；保持输入内容并把焦点交还错误字段。
- 开启“减少动态效果”时保留功能与终态，关闭非必要运动。

适用：可由前端判断的格式错误。

边界：格式正确不代表邮箱存在；实际发送需独立反馈。

- `duration`：220ms（错误反馈）
- **待填**：初始 → 普通边线与字段说明；提交触发校验
- **错误**：格式不完整提交 → 错误文字、边线与一次轻微位移；保留值，聚焦字段
- **修正**：继续输入 → 移除旧错误；再次提交重新校验
- **有效**：格式通过 → 格式正确说明；演示不发送请求

来源：`site/labs/motion/field-error.html`，行 完整文件。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/motion/field-error.html)

### 字符额度

分类：输入

剩余额度与输入同步变化，临界状态在字段附近反馈。

- 计数和额度条同步更新，布局预留固定位置。
- 临近上限先用颜色预告；到上限同时给文字说明。
- 开启“减少动态效果”时保留功能与终态，关闭非必要运动。

适用：存在明确字符长度约束的短文本。

边界：此例按 JS UTF-16 length 计数；复杂 emoji 如按用户可见字数需改用字素分段。

- `maxLength`：80（演示字符限制）
- **空**：初始 → 0/80，额度为空；可输入
- **输入**：1–64 → 绿色额度条；计数同步
- **临近**：65–79 → 额度变为警示色；仍可修改
- **满额**：80 → 已达到上限；maxlength阻止继续输入，可删改

来源：`site/labs/motion/letter-limit.html`，行 完整文件。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/motion/letter-limit.html)

### 标签的加入与撤销

分类：输入

回车添加，退格移除最后一项，已存在的标签不会重复添加。

- Enter 生成标签；中文输入法组合输入时不提前提交。
- 空输入按 Backspace 移除最后一项；重复与超量反馈留在控件旁。
- 开启“减少动态效果”时保留功能与终态，关闭非必要运动。

适用：短标签输入与自由分类。

边界：不要把删除按钮做成不可聚焦的装饰；生产项目按业务定义标签长度。

- `entry`：180ms（加入反馈）
- **待输入**：初始 → 已有标签和输入框；可输入新标签
- **加入**：Enter且非组合输入 → 新标签短暂出现，输入清空；最多5个
- **重复/满额**：已有名称或第6个 → 就近说明原因；保持输入便于修改
- **移除**：×或空输入Backspace → 删除选中或最后标签；其余标签保持顺序

来源：`site/labs/motion/tag-input.html`，行 完整文件。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/motion/tag-input.html)

### 验证码流转

分类：输入

输入自动前进，退格回到前一格，完整粘贴一次填入。

- 填入一位数字后进入下一位；空位 Backspace 返回上一位。
- 粘贴时提取最多6位数字并清空其余位置，不混用上次输入。
- 开启“减少动态效果”时保留功能与终态，关闭非必要运动。

适用：短数字验证码的输入流转实验。

边界：不要将六位填满等同于认证通过；真实验证码需要服务端验证。

- `length`：6（演示长度）
- **空**：初始 → 6个独立空位；从任意位开始
- **填写**：输入数字 → 自动前进；非数字被过滤
- **粘贴**：粘贴一组数字 → 从第一位分配；余位清空
- **填满**：6位都有值 → 等待真实服务校验；不发起登录

来源：`site/labs/motion/otp.html`，行 完整文件。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/motion/otp.html)

### 分段选择器

分类：导航

选中底板连续移动，内容随选择切换，键盘方向键也可操作。

- 底板位置和 aria-selected 随同一个状态更新。
- 左右方向键循环切换；只让选中项留在常规Tab序列。
- 开启“减少动态效果”时保留功能与终态，关闭非必要运动。

适用：同一层级、数量少、长度相近的视图切换。

边界：不要把切换动画的完成事件当成加载数据的前提。

- `duration`：240ms（底板位移）
- **选中**：初始或选择一项 → 底板位于当前项；对应面板显示
- **切换**：点击或方向键 → 底板平移240ms；文本立即切换，允许连续操作
- **窄容器**：宽度改变 → 等分布局随容器变化；保持三个选项可用

来源：`site/labs/motion/segment.html`，行 完整文件。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/motion/segment.html)

### 文字 Tab 指示线

分类：导航

指示线对齐当前文字，保持标签的字号与占位稳定。

- 指示线按当前文字实际宽度测量，容器变化时重新定位。
- 当前项、面板和指示线保持一致；键盘方向键与首尾键可切换。
- 开启“减少动态效果”时保留功能与终态，关闭非必要运动。

适用：需要突出选中项且标签长度不同的文字导航。

边界：该实验不覆盖议小豆的无下划线文字Tab规则；项目使用时遵守自己的分支。

- `duration`：220ms（实验指示线，不替代议小豆文字Tab规范）
- **当前**：初始 → 选中项下有指示线；展示当前内容
- **切换**：点击或键盘 → 线宽和位置同步过渡；更新选中语义
- **容器变化**：ResizeObserver → 重新测量目标位置；选中项不改变

来源：`site/labs/motion/underline-tab.html`，行 完整文件。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/motion/underline-tab.html)

### 侧栏收起

分类：导航

容器宽度改变，主体使用释放的空间，图标列保持稳定。

- 收起时保留操作入口，展开和收起都更新 aria-expanded。
- 宽度改变为主内容释放空间，文字隐藏不造成长文本挤压。
- 开启“减少动态效果”时保留功能与终态，关闭非必要运动。

适用：工具型界面中的可选导航收纳。

边界：实验160/54px不是任何项目默认值；议小豆用自己的200/76px。

- `width`：160 → 54px（实验尺寸）
- `duration`：240ms（参考侧栏交代空间变化）
- **展开**：初始 → 图标和文字可见；可收起
- **收起**：点击菜单 → 宽度160→54px，隐藏文字；主内容获得更多空间
- **恢复**：再次点击 → 恢复完整宽度；导航位置保留

来源：`site/labs/motion/sidebar.html`，行 完整文件。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/motion/sidebar.html)

### 可中断的内容展开

分类：容器

使用 Grid 行高过渡，不锁死内容高度，可连续反向。

- 0fr到1fr跟随自然内容高度，不写死内容像素高度。
- 收起内容设置 inert，隐藏后不让键盘焦点进入。
- 开启“减少动态效果”时保留功能与终态，关闭非必要运动。

适用：FAQ、行内说明和低密度详情。

边界：关键错误或必须阅读的前置条件不应默认藏在折叠内。

- `duration`：220ms（开合）
- `height`：0fr → 1fr（随内容变化）
- **收起**：初始 → 0fr，+号；内容inert
- **展开**：点击触发器 → 1fr，−号；内容可读取可聚焦
- **反向**：过渡中再次点击 → 从当前进度反向；无等待锁

来源：`site/labs/motion/accordion.html`，行 完整文件。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/motion/accordion.html)

### 对话框进出

分类：浮层

轻微缩放和淡入定位焦点，关闭后回到原触发按钮。

- 使用原生 dialog.showModal()，让焦点和背景交互进入模态范围。
- 取消、Esc、确认均可关闭，关闭后焦点返回打开按钮。
- 开启“减少动态效果”时保留功能与终态，关闭非必要运动。

适用：需要暂停主流程并确认一个选择。

边界：本例只演示进入与关闭；取消和确认在真实业务中必须各有明确结果。

- `duration`：180ms（进入）
- `scale`：.96 → 1（小幅缩放）
- **关闭**：初始 → 只有入口；背景正常可操作
- **打开**：点击打开 → 遮罩淡入+轻微缩放；焦点进入对话框
- **退出**：Esc/取消/结束演示 → 模态关闭；焦点回到入口

来源：`site/labs/motion/dialog.html`，行 完整文件。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/motion/dialog.html)

### 局部抽屉

分类：浮层

侧向进入保留列表上下文，蒙层点击与 Esc 提供退出。

- 编辑草稿与列表已保存名称分开存储。
- 保存后更新列表；关闭、Esc或点击左侧遮罩则丢弃本次草稿。
- 开启“减少动态效果”时保留功能与终态，关闭非必要运动。

适用：保留列表上下文的局部编辑。

边界：真实请求失败时应保留草稿并反馈；演示只保存内存。

- `duration`：260ms（实验侧向过渡）
- **关闭**：初始 → 列表可见；点击编辑
- **编辑**：打开抽屉 → 从右侧进入，填入已保存值；输入只改草稿
- **取消**：Esc/关闭/左侧遮罩 → 抽屉关闭；原名称不改变
- **保存**：提交非空名称 → 列表更新后关闭；焦点回编辑入口

来源：`site/labs/motion/drawer.html`，行 完整文件。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/motion/drawer.html)

### 撤销通知

分类：反馈

结果短暂出现，撤销留在同一条反馈中，连续操作替换旧计时。

- 移除后立即反映对象状态，同时提供短暂撤销窗口。
- 鼠标停留或键盘焦点进入通知时暂停计时，离开后重新提供5秒阅读窗口。
- 重复触发前清理计时器，撤销恢复对象并关闭通知。
- 开启“减少动态效果”时保留功能与终态，关闭非必要运动。

适用：可逆的轻量本地操作。

边界：5秒只是演示阈值；涉及重要内容应有持久恢复入口，并考虑键盘/辅助技术阅读时间。

- `entry`：180ms（淡入位移）
- `visible`：5000ms（演示停留；真实产品按阅读长度确定）
- **存在**：初始 → 显示记录与移除按钮；可移除
- **已移除**：点击移除 → 记录消失，通知出现；5秒内可撤销
- **撤销**：点击撤销 → 记录恢复；移除入口重新可用
- **关闭通知**：手动关闭或超时 → 通知隐藏；本次内存记录仍为移除状态；重播可恢复

来源：`site/labs/motion/toast-undo.html`，行 完整文件。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/motion/toast-undo.html)

### 骨架到内容

分类：反馈

加载结束后用相同布局替换骨架，避免上下文跳动。

- 占位与最终内容共享结构和尺寸，避免加载完成后位移。
- 每次重新加载清掉旧计时器，并同步 aria-busy。
- 开启“减少动态效果”时保留功能与终态，关闭非必要运动。

适用：首次加载已知结构的卡片。

边界：本例没有网络错误态；真实项目必须区分空内容与请求失败。

- `shimmer`：1100ms（加载提示）
- `layout`：固定占位（避免内容跳动）
- **加载**：初始/重新加载 → 骨架闪动，aria-busy=true；固定内容占位
- **完成**：演示延迟结束 → 真实示例内容替代骨架；aria-busy=false
- **再次加载**：点击重新加载 → 回到同一骨架；旧计时器取消

来源：`site/labs/motion/skeleton.html`，行 完整文件。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/motion/skeleton.html)

### 步骤进度

分类：反馈

当前步骤、已完成步骤与未来步骤采用不同状态。

- 当前、已完成与未到达三个视觉语义分开表达。
- 每次切换同时更新进度线、当前文案和边界按钮。
- 开启“减少动态效果”时保留功能与终态，关闭非必要运动。

适用：短流程中解释当前所处阶段。

边界：不要用固定动画速度伪造真实上传或处理百分比。

- `progress`：300ms（进度线）
- **首步**：初始 → 第1步突出；上一步不可用
- **中间**：下一步 → 已完成标记与进度线前进；可前进或返回
- **末步**：第3步 → 当前确认发布；按钮变为重新开始
- **重置**：重新开始 → 回到第1步；仅重置演示

来源：`site/labs/motion/steps.html`，行 完整文件。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/motion/steps.html)

### 流式内容

分类：文本与 AI

逐步显示内容，可暂停、继续、重播，减少动态时直接显示完整内容。

- 流式显示时避免逐字 aria-live 播报，状态文字单独提供。
- 暂停保留进度，继续从已有文本之后显示，清空取消计时器。
- 开启“减少动态效果”时保留功能与终态，关闭非必要运动。

适用：解释 AI 内容逐步到达的过程。

边界：这里只播放预设文本；接入真实模型后需单独处理网络错误、中断和重试。

- `interval`：45ms / 字符（演示速度）
- **待生成**：初始/清空 → 文本为空；暂停不可用
- **生成中**：开始 → 文字逐步增加，光标闪动；可暂停或清空
- **暂停**：点击暂停 → 已有文本保留；按钮改为继续
- **完成**：到达末尾 → 完整内容；暂停禁用；减少动态时直接到此状态

来源：`site/labs/motion/stream.html`，行 完整文件。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/motion/stream.html)

### 录音逐柱波动

分类：反馈

每根柱子单独波动，暂停时停止，不缩放整颗图标。

- 每根柱子以不同相位运动，避免整体缩放的机械感。
- 暂停同时停计时与波形，继续延续累计时间。
- 开启“减少动态效果”时保留功能与终态，关闭非必要运动。

适用：展示录音中/暂停的可辨识差异。

边界：示例没有麦克风权限和音量检测，不代表真实声音采集；波形不是测得音量。

- `duration`：800ms（每根柱子的周期）
- `color`：#7FA84E（沿用议小豆录音语义色）
- **待开始**：初始 → 静态波形00:00；不访问麦克风
- **演示中**：点击开始/继续 → 逐柱运动，计时增加；可暂停
- **暂停**：点击暂停 → 波形静止，时间冻结；可继续

来源：`site/labs/motion/recording.html`，行 完整文件。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/motion/recording.html)

### 列表重排

分类：容器

FLIP 记录前后位置，移动对象保持连续，不改变最终文档顺序。

- 先记录元素旧位置，再调整DOM顺序，用差值执行FLIP。
- 动画不改变最终DOM顺序；减少动态时直接显示结果。
- 开启“减少动态效果”时保留功能与终态，关闭非必要运动。

适用：列表中少量相邻位置调整。

边界：首项不能上移；大列表应加持久排序与服务端失败恢复。

- `duration`：260ms（FLIP 位移）
- **原顺序**：初始 → 三个条目；首项上移无效
- **交换**：非首项点击上移 → 两项从旧位置过渡到新位置；DOM顺序立即更新
- **减少动态**：系统设置开启 → 直接换位；保留操作结果

来源：`site/labs/motion/reorder.html`，行 完整文件。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/motion/reorder.html)

### 开关状态

分类：输入

轨道与拇指同步变化，保持可见状态和键盘语义。

- 开关状态立即反映在 aria-checked、轨道颜色、拇指位置与说明中。
- Space/Enter通过原生button触发；不额外绑定重复键盘提交。
- 开启“减少动态效果”时保留功能与终态，关闭非必要运动。

适用：立即生效的二元设置。

边界：如需要点击保存才生效，应明确草稿状态，不能暗示已应用。

- `duration`：180ms（轨道/拇指同步）
- **关闭**：初始 → 浅轨道，拇指靠左；aria-checked=false
- **开启**：点击/键盘激活 → 深轨道，拇指右移；aria-checked=true
- **恢复**：再次激活 → 恢复关闭样式；状态立即反转

来源：`site/labs/motion/switch.html`，行 完整文件。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/motion/switch.html)

### 商品第二图

分类：容器

保留图片尺寸，通过 opacity 交代同一商品的另一个视角。

- 仅对opacity做交叉淡入，两张视角在同一个占位中叠放。
- 键盘聚焦与hover得到相同的第二视角。
- 开启“减少动态效果”时保留功能与终态，关闭非必要运动。

适用：商品卡片的补充视角预览。

边界：这是匿名SVG占位；不能把第二视角承载的信息设成购买判断的唯一来源。

- `transition`：opacity 280ms ease（3DThinkPro 现行商品卡行为）
- **默认**：初始/失焦 → 第一视角可见；卡片大小固定
- **第二视角**：hover或focus → 第二图淡入280ms；信息只作补充
- **离开**：移出或失焦 → 恢复第一图；无布局偏移

来源：`site/labs/motion/image-crossfade.html`，行 完整文件。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/motion/image-crossfade.html)

### 数字稳定切换

分类：文本与 AI

数值变化保留数字槽位，避免把相邻按钮推开。

- 数字使用 tabular-nums 和3ch占位，位数变化不推挤单位。
- 值更新后做短暂位移淡入，不从零播放长数字滚动。
- 开启“减少动态效果”时保留功能与终态，关闭非必要运动。

适用：局部计数的轻量更新。

边界：示例限制0–999；真实数值应按业务定义格式、单位和上限。

- `number slots`：3ch / tabular-nums（稳定宽度）
- `duration`：180ms（短暂更新反馈）
- **当前**：初始 → 008条；固定占位
- **变化**：增加/减少 → 数字短暂更新反馈；直接显示新值
- **边界**：0或999再操作 → 保持边界值；不出现负数或超界

来源：`site/labs/motion/number.html`，行 完整文件。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/motion/number.html)

### 说明提示

分类：浮层

悬停和键盘焦点均可读，Esc 关闭，说明不承担唯一操作入口。

- hover与键盘聚焦都能读到同一说明，并用aria-describedby关联。
- Esc可关闭当前提示，离开后下一次聚焦重新显示。
- 开启“减少动态效果”时保留功能与终态，关闭非必要运动。

适用：简短且不影响主任务理解的补充说明。

边界：重要规则应常驻；触屏入口和长内容需使用可点击说明或Popover。

- `duration`：160ms（说明出现）
- **隐藏**：初始 → 只显示说明按钮；可Tab聚焦
- **显示**：hover/focus → 短说明淡入；不抢焦点
- **暂时关闭**：Esc → 提示隐藏；失焦或移出后恢复下一次触发

来源：`site/labs/motion/tooltip.html`，行 完整文件。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/motion/tooltip.html)

### 空状态到首条内容

分类：反馈

首次内容到达就退出空态，已有内容不会被加载状态清空。

- 空状态提供一个明确下一步；产生第一条内容后替换教学内容。
- 首条内容出现时保留列表位置，避免切换成另一种页面结构。
- 开启“减少动态效果”时保留功能与终态，关闭非必要运动。

适用：首次使用或主动清空后的列表。

边界：加载失败不应显示成空列表；本例仅表示确实没有内容。

- `duration`：220ms（首条内容出现）
- **空**：初始/恢复 → 说明与添加示例按钮；可创建第一条
- **有内容**：添加示例 → 列表出现，空提示消失；显示匿名示例
- **恢复**：恢复空状态 → 清空本地列表；可再次开始

来源：`site/labs/motion/empty-content.html`，行 完整文件。

[操作实例](https://hotcatty.github.io/hotcat-design-system/labs/motion/empty-content.html)

