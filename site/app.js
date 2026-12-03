'use strict';
const {pages,sources}=window.DESIGN_DATA;
const order=['overview','values','principles','foundations','components','motion','writing','accessibility','profile-personal','profile-yixiaodou','profile-maoting','profile-storefront','profile-admin','profile-wechat','project-map','sources'];
const sorted=order.map(id=>pages.find(p=>p.id===id)).filter(Boolean);
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const content=document.querySelector('#content');
let current='',demoTimer,toastTimer;
const labels=['开始','设计规范','项目规范','维护'];
document.querySelector('#navigation').innerHTML=labels.map(g=>`<div class="nav-group"><span class="nav-group-label">${g}</span>${sorted.filter(p=>p.group===g).map(p=>`<a class="nav-link" href="#${p.id}">${e(p.id==='overview'?'介绍':p.title)}</a>`).join('')}</div>`).join('');
const projectColors={'profile-personal':['个人设计','#171717'],'profile-yixiaodou':['议小豆','#7fa84e'],'profile-maoting':['猫听','#000000'],'profile-storefront':['3DThinkPro','#ffe100'],'profile-admin':['运营后台','#ffe100'],'profile-wechat':['微信生态','#07c160']};
function table(t){return `<div class="table-wrap"><table><thead><tr>${t.headers.map(h=>`<th scope="col">${e(h)}</th>`).join('')}</tr></thead><tbody>${t.rows.map(r=>`<tr>${r.map(c=>`<td>${e(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`}
function section(s,i,p){return `<section class="doc-section" id="section-${i}"><h2>${e(s.title)}</h2>${(s.paragraphs||[]).map(t=>`<p>${e(t)}</p>`).join('')}${s.bullets?`<ul>${s.bullets.map(t=>`<li>${e(t)}</li>`).join('')}</ul>`:''}${s.table?table(s.table):''}${s.note?`<div class="note">${e(s.note)}</div>`:''}</section>`}
function swatches(items){return `<div class="palette">${items.map(([name,value])=>`<div class="swatch"><div class="swatch-color" style="--color:${e(value)}"></div><p>${e(name)}</p><code>${e(value)}</code></div>`).join('')}</div>`}
const palettes={
 'profile-yixiaodou':[['正文 / 黑 90%','rgba(0,0,0,.9)'],['表面','#ffffff'],['录音','#7FA84E'],['分歧','#FFB700'],['风险','#FC4526'],['潜台词','#0A86CD'],['机会','#00874A'],['边框 / 黑 12%','rgba(0,0,0,.12)']],
 'profile-maoting':[['舞台','#000000'],['卡片','#ffffff'],['链接','#185488'],['危险 / 历史行','#fe3636']],
 'profile-storefront':[['品牌黄','#FFE100'],['文字','#000000'],['Catalog 红','#D20005'],['Catalog 蓝','#071DAE']],
 'profile-admin':[['主行动','#FFE100'],['正文','#171717'],['开启','#16a34a'],['危险 / 状态点','#dc2626']],
 'profile-personal':[['文字','#171717'],['背景','#ffffff'],['分隔线 · 本站','#e5e5e5'],['弱表面 · 本站','#f5f5f3']]
};
function special(p){
 if(p.demo==='overview')return `<div class="intro-actions"><a class="primary-link" href="#values">阅读设计价值观</a><a class="secondary-link" href="#foundations">查看设计规范</a></div><div class="system-diagram" aria-label="价值观、通用规则与项目规范三个层级"><div class="system-layer"><small>WHY / 价值观</small><strong>明确取舍的依据</strong><p>意图、认知、注意力与掌控</p></div><div class="system-layer"><small>HOW / 通用规则</small><strong>形成稳定的做法</strong><p>结构、状态、动效与文案</p></div><div class="system-layer"><small>WHERE / 项目规范</small><strong>回到具体的场景</strong><p>保留每个产品的独立表达</p></div></div><div class="project-ribbon">${Object.entries(projectColors).map(([id,[name,color]])=>`<a href="#${id}"><i style="--project:${color}" aria-hidden="true"></i>${name}</a>`).join('')}</div>`;
 if(p.demo==='values'){
 const tags=['INTENT','UNDERSTANDING','ATTENTION','CONTROL','HONESTY','REUSE'];
 const lines=['沿着用户此刻的目标组织设计。','在承诺之前，把预期对齐。','界面在有事时出现。','状态可见，选择留在人手里。','真实表达能力、结果与限制。','把反复成立的判断变成规则。'];
 return `<div class="values-index">${p.sections.map((s,i)=>`<a class="value-index-item" href="#values/section-${i}"><small>${tags[i]}</small><strong>${e(s.title)}</strong><p>${lines[i]}</p></a>`).join('')}</div>`;
 }
 if(p.demo==='foundations')return `<div class="note">选定项目，才能确定一组数值。下面的档案保留各自的来源与适用范围。</div><div class="project-ribbon">${Object.entries(projectColors).map(([id,[name,color]])=>`<a href="#${id}"><i style="--project:${color}" aria-hidden="true"></i>${name}</a>`).join('')}</div>`;
 if(palettes[p.id])return swatches(palettes[p.id]);
 return '';
}
function liveDemo(p){
 if(p.demo==='components')return `<section class="doc-section" id="live-demo"><h2>试一试状态反馈</h2><div class="demo"><div class="demo-top"><strong>输入与提交</strong><small>本站交互示意 · 示例内容只保留在当前页面</small></div><div class="demo-panel"><form id="demo-form" novalidate><label for="demo-name">会议名称</label><input id="demo-name" type="text" maxlength="40" placeholder="例如：产品设计评审" aria-describedby="demo-help"><p id="demo-help" class="field-help">填写名称后，创建一条示例记录</p><button class="demo-button" id="demo-submit" type="submit">创建示例</button><button class="demo-reset" type="reset">重置</button><div id="demo-result" aria-live="polite"></div></form></div><p class="demo-foot">先空白提交，再输入名称，可以查看错误、加载和完成状态。</p></div></section>`;
 if(p.demo==='motion')return `<section class="doc-section" id="live-demo"><h2>试一试可反向的开合</h2><div class="demo" id="motion-demo"><div class="demo-top"><strong>局部详情 · 220ms</strong><label class="demo-check"><input type="checkbox" id="reduce-toggle">在此演示中减少动态效果</label></div><div class="motion-stage"><button class="motion-trigger" id="motion-trigger" aria-expanded="false" aria-controls="motion-body"><span>查看这条提示的详情</span><span id="motion-symbol" aria-hidden="true">+</span></button><div class="motion-grid" id="motion-grid"><div class="motion-inner" id="motion-body" inert><p>只展开当前内容，保留主要动作的位置。连续点击时，以最后一次操作为准。</p></div></div></div><div class="motion-status" id="motion-status" role="status">当前：收起 · 系统减少动态设置会自动生效</div></div></section>`;
 return '';
}
function bindDemo(p){
 if(p.demo==='components'){
 const form=document.querySelector('#demo-form'),input=document.querySelector('#demo-name'),help=document.querySelector('#demo-help'),button=document.querySelector('#demo-submit'),result=document.querySelector('#demo-result');
 const reset=()=>{clearTimeout(demoTimer);input.removeAttribute('aria-invalid');help.className='field-help';help.textContent='填写名称后，创建一条示例记录';button.disabled=false;button.textContent='创建示例';result.innerHTML='';};
 form.addEventListener('reset',reset);
 input.addEventListener('input',()=>{input.removeAttribute('aria-invalid');help.className='field-help';help.textContent='填写名称后，创建一条示例记录';});
 form.addEventListener('submit',ev=>{ev.preventDefault();if(button.disabled)return;const name=input.value.trim();if(!name){input.setAttribute('aria-invalid','true');help.className='field-help error';help.textContent='请填写会议名称';input.focus();return;}button.disabled=true;button.textContent='正在创建';result.innerHTML='';demoTimer=setTimeout(()=>{result.innerHTML=`<div class="demo-result">已创建示例：${e(name)}</div>`;button.disabled=false;button.textContent='创建示例';},650);});
 }
 if(p.demo==='motion'){
 const trigger=document.querySelector('#motion-trigger'),grid=document.querySelector('#motion-grid'),body=document.querySelector('#motion-body');
 trigger.addEventListener('click',()=>{const open=trigger.getAttribute('aria-expanded')!=='true';trigger.setAttribute('aria-expanded',String(open));grid.classList.toggle('open',open);body.inert=!open;document.querySelector('#motion-symbol').textContent=open?'−':'+';document.querySelector('#motion-status').textContent=`当前：${open?'展开':'收起'} · 最后一次操作决定终态`;});
 document.querySelector('#reduce-toggle').addEventListener('change',ev=>document.querySelector('#motion-demo').classList.toggle('reduce',ev.target.checked));
 }
}
function render(){
 const [id='overview',anchor]=location.hash.slice(1).split('/');const p=sorted.find(x=>x.id===id)||sorted[0];
 if(current!==p.id){clearTimeout(demoTimer);current=p.id;document.title=`${p.id==='overview'?'火猫设计规范':p.title+' · 火猫设计规范'}`;
 const n=sorted.indexOf(p);
 content.className=p.id;
 content.innerHTML=`<div class="page-grid"><article class="article"><div class="breadcrumb">火猫设计规范<span>/</span>${e(p.group)}</div><header><p class="eyebrow">${e(p.eyebrow)}</p><h1 class="page-title">${e(p.title)}</h1><p class="lead">${e(p.lead)}</p><div class="page-meta"><span class="status">${e(p.status)}</span><span>更新于 2026.12.03</span></div></header>${special(p)}${p.sections.map((s,i)=>section(s,i,p)).join('')}${liveDemo(p)}<div class="sources-strip"><p>本页依据</p>${(p.sourceIds||[]).filter(id=>sources[id]).map(id=>{const s=sources[id];return s.url?`<a class="source-chip" href="${e(s.url)}" target="_blank" rel="noreferrer" title="${e(s.detail)}">${e(s.title)}</a>`:`<span class="source-chip" title="${e(s.detail)}">${e(s.title)}</span>`}).join('')}<a class="source-chip" href="#sources">来源与适用边界</a></div><nav class="page-footer" aria-label="相邻文档">${n>0?`<a href="#${sorted[n-1].id}"><span>上一篇</span>${e(sorted[n-1].title)}</a>`:'<div></div>'}${n<sorted.length-1?`<a href="#${sorted[n+1].id}"><span>下一篇</span>${e(sorted[n+1].title)}</a>`:''}</nav></article><aside class="toc" aria-label="本页目录"><p>本页内容</p>${p.sections.map((s,i)=>`<a href="#${p.id}/section-${i}">${e(s.title)}</a>`).join('')}${liveDemo(p)?`<a href="#${p.id}/live-demo">交互演示</a>`:''}</aside></div><footer class="site-footer"><span>HOTCAT DESIGN SYSTEM · 让判断可以被复用</span><a href="./design-system.md" download>下载完整规范 Markdown</a></footer>`;
 document.querySelectorAll('.nav-link').forEach(a=>{if(a.hash===`#${p.id}`)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});bindDemo(p);
 if(!anchor)window.scrollTo({top:0,behavior:'instant'});
 }
 document.querySelector('#sidebar').classList.remove('mobile-open');document.querySelector('#menu-toggle').setAttribute('aria-expanded','false');
 if(anchor)requestAnimationFrame(()=>document.getElementById(anchor)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
}
document.querySelector('.skip').addEventListener('click',ev=>{ev.preventDefault();content.focus();content.scrollIntoView({behavior:'instant'});});
window.addEventListener('hashchange',render);render();
document.querySelector('#menu-toggle').addEventListener('click',ev=>{const open=document.querySelector('#sidebar').classList.toggle('mobile-open');ev.currentTarget.setAttribute('aria-expanded',String(open));});
const dialog=document.querySelector('#search-dialog'),search=document.querySelector('#search-input'),results=document.querySelector('#search-results');
const searchEntries=sorted.flatMap(p=>[{title:p.id==='overview'?'介绍':p.title,page:p.title.replace('\n',''),text:p.lead,href:`#${p.id}`},...p.sections.map((s,i)=>({title:s.title,page:p.title.replace('\n',''),text:[...(s.paragraphs||[]),...(s.bullets||[]),...(s.table?.rows.flat()||[]),s.note||''].join(' '),href:`#${p.id}/section-${i}`}))]);
function runSearch(){const q=search.value.trim().toLocaleLowerCase();const matches=q?searchEntries.filter(x=>(x.title+' '+x.text+' '+x.page).toLocaleLowerCase().includes(q)).slice(0,24):searchEntries.filter(x=>['#values','#foundations','#motion','#profile-yixiaodou','#profile-maoting','#profile-storefront'].includes(x.href));results.innerHTML=matches.length?matches.map(x=>{const index=x.text.toLocaleLowerCase().indexOf(q);const start=q?Math.max(0,index-24):0;return `<a class="search-item" href="${x.href}"><strong>${e(x.title)}</strong><p>${e(x.page)} · ${start?'…':''}${e(x.text.slice(start,start+100))}${x.text.length>start+100?'…':''}</p></a>`;}).join(''):'<p class="search-empty">没有找到相关规范，试试项目名或更短的关键词</p>';}
function openSearch(){runSearch();if(!dialog.open)dialog.showModal();search.focus();}document.querySelector('#search-open').addEventListener('click',openSearch);document.querySelector('#search-close').addEventListener('click',()=>dialog.close());search.addEventListener('input',runSearch);results.addEventListener('click',ev=>{if(ev.target.closest('a')){dialog.close();setTimeout(()=>content.focus({preventScroll:true}),0);}});dialog.addEventListener('click',ev=>{const r=dialog.getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)dialog.close();});document.addEventListener('keydown',ev=>{if((ev.metaKey||ev.ctrlKey)&&ev.key.toLowerCase()==='k'){ev.preventDefault();openSearch();}});
