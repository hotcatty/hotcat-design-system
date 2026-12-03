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

