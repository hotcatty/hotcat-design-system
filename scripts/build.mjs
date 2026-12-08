import fs from 'node:fs';
import {makeArticles} from './articles.mjs';
import {writeReadingFiles} from './reading.mjs';
import {execFileSync} from 'node:child_process';
const root=new URL('../site/',import.meta.url),dir=new URL('catalog/',root);
const order=['sousuo','yixiaodou','maoting'];
const packs=fs.readdirSync(dir).filter(x=>x.endsWith('.json')&&x!=='references.json').map(x=>JSON.parse(fs.readFileSync(new URL(x,dir),'utf8')));
const data={version:'3.0',date:'2026-12-09',projects:packs.sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id)),previews:Object.fromEntries(packs.filter(p=>fs.existsSync(new URL('previews/'+p.id+'.jpg',root))).map(p=>[p.id,'previews/'+p.id+'.jpg'])),references:JSON.parse(fs.readFileSync(new URL('references.json',dir),'utf8'))};
fs.writeFileSync(new URL('catalog.js',root),'window.LAB_DATA = '+JSON.stringify(data).replace(/</g,'\\u003c')+';\n');
const values=JSON.parse(fs.readFileSync(new URL('data.json',root),'utf8'));
fs.writeFileSync(new URL('data.js',root),'window.DESIGN_DATA = '+JSON.stringify(values).replace(/</g,'\\u003c')+';\n');
let md='# 火猫设计仓库\n\n版本 '+data.version+' · '+data.date+'\n\n按项目记录设计规则、组件状态和源码依据。在线实例：https://hotcatty.github.io/hotcat-design-system/\n\n';
const v=values.pages.find(p=>p.id==='values');md+='[配图与示例源码索引](https://hotcatty.github.io/hotcat-design-system/source-index.json) · [结构化文章](https://hotcatty.github.io/hotcat-design-system/articles.json) · [AI 读取说明](https://hotcatty.github.io/hotcat-design-system/llms.txt)\n\n';md+='## 设计价值观\n\n';for(const s of v.sections){md+='### '+s.title+'\n\n'+s.paragraphs.join('\n\n')+'\n\n'+s.bullets.map(t=>'- '+t).join('\n')+'\n\n';for(const r of s.table.rows)md+='- '+r.join(' → ')+'\n';md+='\n';}
for(const p of data.projects){md+='## '+p.title+'\n\n'+p.subtitle+'\n\n来源：'+p.source.label+' · '+(p.source.revision||'')+'\n\n';for(const e of p.entries){md+='### '+e.title+'\n\n分类：'+e.category+'\n\n'+e.summary+'\n\n'+e.rules.map(r=>'- '+r).join('\n')+'\n\n';if(e.usage.when)md+='适用：'+e.usage.when+'\n\n';if(e.usage.avoid)md+='边界：'+e.usage.avoid+'\n\n';for(const t of e.tokens)md+='- `'+t.name+'`：'+t.value+'（'+t.use+'）\n';for(const s of e.states)md+='- **'+s.name+'**：'+s.trigger+' → '+s.visual+'；'+s.behavior+'\n';md+='\n来源：`'+e.source.path+'`，行 '+(e.source.lines||'完整文件')+'。\n\n[操作实例](https://hotcatty.github.io/hotcat-design-system/'+e.demo+')\n\n';}}
const editorial=makeArticles(root,data.projects,values,data.references);
fs.writeFileSync(new URL('articles.js',root),'window.EDITORIAL_DATA = '+JSON.stringify(editorial).replace(/</g,'\\u003c')+';\n');
console.log(`Indexed ${writeReadingFiles(root,editorial)} illustrations and examples for direct source access.`);
md+='## 交互仓库\n\n暂未收录。项目内交互示例归属各项目设计规范。\n';
fs.writeFileSync(new URL('design-system.md',root),md);
console.log(`Editorial: ${editorial.articles.length} articles, ${editorial.interactions.length} interaction cases.`);
console.log(`Built ${data.projects.length} projects, ${data.projects.reduce((n,p)=>n+p.entries.length,0)} rules, ${data.references.length} references.`);

execFileSync('python3',[new URL('bundle.py',import.meta.url).pathname],{stdio:'inherit'});
