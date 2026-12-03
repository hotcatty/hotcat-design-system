import fs from 'node:fs';
const data=JSON.parse(fs.readFileSync(new URL('../site/data.json',import.meta.url),'utf8'));
const root=new URL('../site/',import.meta.url);
fs.writeFileSync(new URL('data.js',root),'window.DESIGN_DATA = '+JSON.stringify(data).replace(/</g,'\\u003c')+';\n');
const order=['overview','values','principles','foundations','components','motion','writing','accessibility','profile-personal','profile-yixiaodou','profile-maoting','profile-storefront','profile-admin','profile-wechat','project-map','sources'];
let md='# 火猫设计规范\n\n版本 '+data.version+' · '+data.date+'\n\n设计价值观、通用规范与独立的项目档案。\n\n';
for(const id of order){const p=data.pages.find(p=>p.id===id);if(!p)continue;md+='## '+(id==='overview'?'介绍':p.title.replaceAll('\n',''))+'\n\n'+p.lead+'\n\n状态：'+p.status+'\n\n';for(const s of p.sections){md+='### '+s.title+'\n\n';for(const text of s.paragraphs||[])md+=text+'\n\n';if(s.bullets)md+=s.bullets.map(t=>'- '+t).join('\n')+'\n\n';if(s.table){const clean=x=>String(x).replaceAll('|','／').replaceAll('\n',' ');md+='| '+s.table.headers.map(clean).join(' | ')+' |\n| '+s.table.headers.map(()=>'---').join(' | ')+' |\n'+s.table.rows.map(r=>'| '+r.map(clean).join(' | ')+' |').join('\n')+'\n\n';}if(s.note)md+='> '+s.note+'\n\n';}md+='依据：'+p.sourceIds.map(id=>data.sources[id]).filter(Boolean).map(s=>s.url?'['+s.title+']('+s.url+')':s.title).join('；')+'。\n\n---\n\n';}
fs.writeFileSync(new URL('design-system.md',root),md);
console.log(`Built ${data.pages.length} pages and Markdown export.`);
