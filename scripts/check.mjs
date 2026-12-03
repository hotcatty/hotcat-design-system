import fs from 'node:fs';
import assert from 'node:assert/strict';
const site=new URL('../site/',import.meta.url);
const data=JSON.parse(fs.readFileSync(new URL('data.json',site),'utf8'));
const ids=new Set();let sections=0;
for(const p of data.pages){assert(!ids.has(p.id),`duplicate page ${p.id}`);ids.add(p.id);for(const f of ['id','group','title','eyebrow','lead','status'])assert(typeof p[f]==='string'&&p[f],`${p.id} missing ${f}`);assert(p.sections.length>0);for(const source of p.sourceIds)assert(data.sources[source],`${p.id} unknown source ${source}`);for(const s of p.sections){sections++;assert(s.title);if(s.table)for(const row of s.table.rows)assert.equal(row.length,s.table.headers.length,`${p.id}/${s.title}: table mismatch`);}}
for(const file of ['index.html','app.js','styles.css','data.js','data.json','design-system.md','favicon.svg'])assert(fs.statSync(new URL(file,site)).size>0);
const all=[...['index.html','app.js','styles.css','data.json','design-system.md'].map(p=>fs.readFileSync(new URL(p,site),'utf8'))].join('\n');
assert(!/\/Users\/|gh[pousr]_[A-Za-z0-9]{20}/.test(all),'private path or credential in published content');
assert(ids.has('values')&&ids.has('profile-yixiaodou')&&ids.has('profile-wechat'));
console.log(`PASS: ${ids.size} unique pages, ${sections} sections, table dimensions, source references, published files and path hygiene.`);
