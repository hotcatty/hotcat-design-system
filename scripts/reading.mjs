import fs from 'node:fs';

export const publicBase = 'https://hotcatty.github.io/hotcat-design-system/';
const absolute = path => new URL(path, publicBase).href;

// Include the HTML entry and its direct code dependencies, including scripts
// used by shared illustration renderers. No client-side interaction is needed.
function sourceFiles(site, figure) {
  const entry = figure.src.split(/[?#]/)[0];
  const paths = new Set([entry, ...figure.files]);
  const html = fs.readFileSync(new URL(entry, site), 'utf8');
  const baseHref = html.match(/<base\b[^>]*href=["']([^"']+)["']/i)?.[1];
  const base = baseHref ? new URL(baseHref, absolute(entry)) : new URL(absolute(entry));
  for (const match of html.matchAll(/<(?:script|link)\b[^>]*(?:src|href)=["']([^"']+)["']/gi)) {
    const target = new URL(match[1], base);
    if (!target.href.startsWith(publicBase) || !/\.(css|js)$/.test(target.pathname)) continue;
    paths.add(decodeURIComponent(target.pathname.slice(new URL(publicBase).pathname.length)));
  }
  return [...paths].map(path => ({path, url: absolute(path)}));
}

export function writeReadingFiles(site, editorial) {
  const figures = editorial.articles.flatMap(article => article.sections
    .filter(section => section.figure)
    .map(section => ({
      id: `${article.project}/${article.id}/${section.id}`,
      project: article.project,
      article: article.title,
      title: section.title,
      caption: section.caption || section.title,
      kind: section.figure.static ? 'illustration' : 'interactive-example',
      article_url: absolute(`#spec/${article.project}/${article.id}/${section.id}`),
      preview_url: absolute(section.figure.src),
      render_parameters: Object.fromEntries(new URL(section.figure.src, publicBase).searchParams),
      source_files: sourceFiles(site, section.figure)
    })));
  const index = {
    schema_version: 1,
    site: publicBase,
    specification_url: absolute('design-system.md'),
    articles_url: absolute('articles.json'),
    description: '每张配图与交互示例对应的真实 HTML、CSS、JavaScript 文件。可直接请求 source_files 中的 URL，无需打开页面按钮。render_parameters 用于定位共享渲染器中的具体配图。',
    figures
  };
  fs.writeFileSync(new URL('articles.json', site), JSON.stringify(editorial, null, 2) + '\n');
  fs.writeFileSync(new URL('source-index.json', site), JSON.stringify(index, null, 2) + '\n');
  fs.writeFileSync(new URL('llms.txt', site), `# 火猫设计

> 议小豆、搜索即笔记、猫听的设计规范，以及暂未收录案例的交互仓库。

## 规范与源码

- [规范文字版](${absolute('design-system.md')})：文案、视觉、导航、组件、参数、状态与设计判断。
- [结构化文章](${absolute('articles.json')})：与网站一致的完整文章、章节顺序和配图元数据。
- [配图与示例源码索引](${absolute('source-index.json')})：每张配图对应的原始 HTML、CSS、JavaScript 直链与渲染参数。
- [GitHub 仓库](https://github.com/hotcatty/hotcat-design-system)：网站与所有已发布的示例源码。

## 读取说明

网站正文通过 JavaScript 渲染。不能运行 JavaScript 的阅读工具，可以直接读取以上 Markdown 和 JSON 文件。

源码索引的 id 对应“项目 / 文章 / 章节”。source_files 中的 URL 返回实际代码；共享配图通过 render_parameters 的 view 或 section/index 区分。配图下不再显示源码展开按钮，源码文件仍公开可读。

规范中的业务交互示例归属于各项目，交互仓库目前为空。示例只演示界面与本地状态，不连接真实业务后端。
`);
  return figures.length;
}
