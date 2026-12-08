import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const site=new URL('../site/',import.meta.url),root=site.pathname;
const packs=fs.readdirSync(new URL('catalog/',site)).filter(f=>f.endsWith('.json')&&f!=='references.json').map(f=>JSON.parse(fs.readFileSync(new URL('catalog/'+f,site),'utf8')));
let entries=0,demos=new Set(),states=0;const ids=new Set();
for(const p of packs){assert(!ids.has(p.id));ids.add(p.id);const used=new Set();assert(p.source&&p.title&&p.subtitle);for(const e of p.entries){entries++;assert(!used.has(e.id),`duplicate ${p.id}/${e.id}`);used.add(e.id);for(const field of ['title','category','summary','demo'])assert(typeof e[field]==='string'&&e[field],`${p.id}/${e.id} missing ${field}`);assert(Array.isArray(e.rules)&&e.rules.length>0);assert(e.source.path&&e.source.label);assert(Array.isArray(e.states)&&Array.isArray(e.tokens)&&e.usage);states+=e.states.length;for(const t of e.tokens)assert(t.name&&t.value&&t.use);for(const s of e.states)for(const k of ['name','trigger','visual','behavior'])assert(s[k],`${p.id}/${e.id} missing state ${k}`);for(const file of [e.demo,...e.codeFiles||[]]){const clean=file.split(/[?#]/)[0];assert(!clean.startsWith('/')&&!clean.includes('..'),'unsafe resource path');assert(fs.statSync(new URL(clean,site)).size>0,`${p.id}/${e.id} missing ${file}`);}demos.add(e.demo.split(/[?#]/)[0]);}}
function files(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(d=>d.isDirectory()?files(path.join(dir,d.name)):[path.join(dir,d.name)]);}
let scripts=0,textFiles=0;for(const f of files(root)){if(!/\.(json|js|html|css|md|txt)$/.test(f))continue;const s=fs.readFileSync(f,'utf8');textFiles++;assert(!/\/Users\/hotcat|gh[pousr]_[A-Za-z0-9]{25,}|github_pat_[A-Za-z0-9_]{20,}/.test(s),'private path or credential: '+f);if(f.endsWith('.js')){try{new vm.Script(s);}catch(error){if(!/^import |^export /m.test(s))throw error;}}if(f.endsWith('.html'))for(const block of s.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)){if(/src=|application\/json|type=["']module/.test(block[1]))continue;new vm.Script(block[2],{filename:f});scripts++;}}
const ctx={window:{}};vm.runInNewContext(fs.readFileSync(new URL('catalog.js',site),'utf8'),ctx);assert.equal(ctx.window.LAB_DATA.projects.length,packs.length,'rebuild catalog.js');
for(const f of ['index.html','app.js','styles.css','catalog.js','data.js','design-system.md'])assert(fs.statSync(new URL(f,site)).size>0);
for(const p of packs)if(p.id!=='yixiaodou')assert(fs.statSync(new URL('bundles/'+p.id+'.zip',site)).size>0,'missing complete demo bundle: '+p.id);
assert(packs.find(p=>p.id==='yixiaodou').entries.length>=117,'original UI Kit incomplete');assert(!packs.some(p=>p.id==='motion'),'warehouse must not include generic or business demos');
const ed={window:{}};vm.runInNewContext(fs.readFileSync(new URL('articles.js',site),'utf8'),ed);const articles=ed.window.EDITORIAL_DATA.articles;
assert.equal(ed.window.EDITORIAL_DATA.interactions.length,0);
assert.equal(JSON.parse(fs.readFileSync(new URL('interactions.json',site),'utf8')).length,0);
assert.equal((fs.readFileSync(new URL('index.html',site),'utf8').match(/data-nav=/g)||[]).length,2);
for(const p of packs.filter(p=>p.id!=='yixiaodou'))for(const entry of p.entries)assert(articles.some(a=>a.project===p.id&&a.sections.some(s=>s.id===entry.id)),'missing article section '+p.id+'/'+entry.id);
for(const e of packs.find(p=>p.id==='yixiaodou').entries.filter(e=>/^(writing|foundations|navigation|elements|containers|feedback|workspace|patterns|adaptation|localization|decisions)-[0-9]+$|^empty-rule-|^empty-states-[0-9]+$|^motion-/.test(e.id)))assert(articles.some(a=>a.project==='yixiaodou'&&a.sections.some(s=>s.id===e.id)),'missing original rule '+e.id);
for(const a of articles){assert(a.title&&a.intro&&a.sections.length);const keys=new Set();for(const s of a.sections){assert(!keys.has(s.id));keys.add(s.id);if(s.figure){assert(s.figure.src);assert(fs.existsSync(new URL(s.figure.src.split('?')[0],site)));for(const f of s.figure.files)assert(fs.existsSync(new URL(f,site)));}}}
const reading=JSON.parse(fs.readFileSync(new URL('source-index.json',site),'utf8'));
const exported=JSON.parse(fs.readFileSync(new URL('articles.json',site),'utf8'));
assert.equal(JSON.stringify(exported),JSON.stringify(ed.window.EDITORIAL_DATA),'structured article export is stale');
const expectedFigures=articles.flatMap(a=>a.sections.filter(s=>s.figure).map(s=>({id:`${a.project}/${a.id}/${s.id}`,figure:s.figure})));
assert.equal(reading.figures.length,expectedFigures.length,'incomplete source index');
assert.equal(new Set(reading.figures.map(f=>f.id)).size,expectedFigures.length,'duplicate source mapping');
for(const expected of expectedFigures){
 const record=reading.figures.find(f=>f.id===expected.id);assert(record,'missing source mapping: '+expected.id);
 assert.equal(record.preview_url,new URL(expected.figure.src,reading.site).href);
 for(const file of expected.figure.files)assert(record.source_files.some(f=>f.path===file),'source omitted: '+file);
 for(const file of record.source_files){assert.equal(file.url,new URL(file.path,reading.site).href);assert(!file.path.includes('..')&&!file.path.startsWith('/'));assert(fs.statSync(new URL(file.path,site)).size>0,'unavailable source: '+file.path);}
}
const discovery=fs.readFileSync(new URL('index.html',site),'utf8');
for(const file of ['llms.txt','source-index.json','articles.json'])assert(discovery.includes('./'+file),'missing direct reading link: '+file);
assert(!fs.readFileSync(new URL('app.js',site),'utf8').includes('查看配图源码'),'illustration source button remains');
console.log(`PASS: ${reading.figures.length} directly readable source mappings; public code files exist and article JSON matches the website.`);
console.log(`PASS: ${articles.length} editorial articles; every original rule and project example retained; exactly two primary sections; empty interaction repository.`);
console.log(`PASS: ${packs.length} project branches, ${entries} entries, ${demos.size} demo documents, ${states} state cases, ${scripts} inline scripts, ${textFiles} text files; schema, unique IDs, all demo/code paths, JS syntax, private-path/credential hygiene.`);
