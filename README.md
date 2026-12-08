# 火猫设计

网站：https://hotcatty.github.io/hotcat-design-system/

顶层只有 **设计规范**、**交互仓库**。

设计规范以图文文章组织，保留议小豆、搜索即笔记、猫听三个项目。共 23 篇文章，包含原有规则、参数、状态和源码依据。议小豆的规范配图由项目组件直接绘制，业务交互示例保留在项目文章内。设计价值观与参考资料位于规范目录中。

视觉风格参考 [LeiBox](https://leibox.pantoria.cn/components?category=transitions)，内容和层级继续采用图文规范的文章结构。取消“单独查看”和静态配图下的“查看配图源码”；可操作示例仍可展开源码。

站内搜索在页头原位展开，结果贴近输入框展示。支持方向键、回车、Esc 和 ⌘ K；点击外部收起。

交互仓库当前为空，`site/interactions.json` 是空数组。以后用于收录值得拆解的业务交互案例；没有自动填充项目组件、通用动效或浏览器收藏。旧版的浏览器本地收录数据不会被清除，也不会显示在新仓库中。

## 本地运行

```sh
npm run build
npm run check
npm start
```

打开 http://127.0.0.1:8765/ 。无需第三方运行时依赖。

## 内容维护

- `site/catalog/{yixiaodou,sousuo,maoting}.json`：原始规则与源码定位。
- `site/projects/yixiaodou/library-content.js`：议小豆原始章节内容。
- `site/projects/yixiaodou/library-articles.js`：议小豆代码配图。
- `scripts/reading.mjs`：生成结构化文章、配图源码索引和 AI 读取说明。
- `scripts/articles.mjs`：文章编排，将项目内容转换为章节；新增内容须明确项目归属。
- `site/data.json`：设计价值观。
- `site/catalog/references.json`：参考资料。
- `site/articles.js`、`site/catalog.js`、`site/data.js`、`site/design-system.md` 与 `site/bundles/`：构建产物，修改源文件后重新构建。

业务示例是界面演示，不连接登录、转录、生成等后端服务。文章区分规范事实、示例状态与能力边界。配图源码与实际文件保留公开访问。AI 可直接读取 [llms.txt](https://hotcatty.github.io/hotcat-design-system/llms.txt)、[source-index.json](https://hotcatty.github.io/hotcat-design-system/source-index.json) 和 [articles.json](https://hotcatty.github.io/hotcat-design-system/articles.json)，无需点击按钮或运行 JavaScript。源码索引由构建自动生成，包含配图的渲染参数、HTML 入口及代码依赖。

新增交互案例时，应先准备实际示例、适用场景、状态变化与设计判断，再实现仓库分类和展示；本版只提供明确的空页，不生成占位案例。

## 发布

GitHub `main` 分支更新后，由 `.github/workflows/pages.yml` 构建、校验并部署到 GitHub Pages。校验覆盖原有规则完整性、文章映射、资源路径、JavaScript 语法、两个主入口及空仓库约束。
