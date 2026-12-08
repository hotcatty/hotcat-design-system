'use strict';
const data=window.EDITORIAL_DATA;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const url=a=>`#spec/${a.project}/${a.id}`;
const projectName=id=>data.projects.find(p=>p.id===id)?.title||'设计规范';
let currentKey='',currentArticle,observers=[],tocObserver,toastTimer,pendingAnchor='';
const figureStore=new Map();
function notify(text){$('#toast').textContent=text;$('#toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('visible'),2300)}
function table(head,rows){return `<div class="table-wrap"><table><thead><tr>${head.map(h=>`<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`}
function links(items){return `<div class="inline-links">${items.map(l=>`<a href="${esc(l.url)}" target="_blank" rel="noreferrer">${esc(l.label)}</a>`).join('')}</div>`}
function renderFigure(s,a){if(!s.figure?.src)return '';const key='figure-'+figureStore.size;figureStore.set(key,s.figure);return `<figure class="code-figure" id="${key}" data-source-id="${esc(a.project+'/'+a.id+'/'+s.id)}" data-source-files="${esc(JSON.stringify(s.figure.files))}" ${s.figure.static?'':'data-interactive'}><div class="figure-surface"><iframe src="${esc(s.figure.src)}" loading="lazy" title="${esc(s.title)}${s.figure.static?' · 代码配图':' · 可操作示例'}" sandbox="allow-scripts allow-same-origin allow-forms allow-downloads"></iframe></div><figcaption><span>${esc(s.caption||s.title)}${s.figure.static?'':' · 可操作示例'}</span></figcaption>${s.figure.static?'':`<details class="code-panel" data-code="${key}"><summary>查看示例源码</summary><div class="source-toolbar"><select aria-label="选择源文件">${s.figure.files.map(f=>`<option value="${esc(f)}">${esc(f.split('/').pop())}</option>`).join('')}</select><button data-copy>复制代码</button><a class="text-link" data-source-link href="${esc(s.figure.files[0])}" target="_blank" rel="noreferrer">打开源文件</a></div><pre tabindex="0"><code>展开后加载源码</code></pre></details>`}</figure>`}
function section(s,a){return `<section class="article-section" id="${esc(s.id)}"><h2>${esc(s.title)}</h2>${(s.paragraphs||[]).map(p=>`<p>${esc(p)}</p>`).join('')}${s.note?`<p class="spec-note">${esc(s.note)}</p>`:''}${s.bullets?`<ul>${s.bullets.map(b=>`<li>${esc(b)}</li>`).join('')}</ul>`:''}${renderFigure(s,a)}${s.example&&!s.figure?`<p class="example-copy">${esc(s.example)}</p>`:''}${s.tokens?.length?`<h3>设计参数</h3>${table(['参数','取值','用途'],s.tokens.map(t=>[t.name,t.value,t.use]))}`:''}${s.states?.length?`<h3>状态与处理</h3>${table(['状态与触发','界面表现','交互处理'],s.states.map(t=>[t.name+' · '+t.trigger,t.visual,t.behavior]))}`:''}${s.usage&&(s.usage.when||s.usage.avoid)?`<div class="usage">${s.usage.when?`<p><strong>适用</strong>${esc(s.usage.when)}</p>`:''}${s.usage.avoid?`<p><strong>边界</strong>${esc(s.usage.avoid)}</p>`:''}</div>`:''}${s.decisions?s.decisions.map(d=>`<div class="decision"><p>${esc(d[0])}</p><p>${esc(d[1])}。${esc(d[2])}</p></div>`).join(''):''}${s.chapterIndex?`<div class="chapter-index">${data.articles.filter(b=>b.project===a.project&&b.id!=='overview').map(b=>`<a href="${url(b)}">${esc(b.title)}</a>`).join('')}</div>`:''}${s.links?links(s.links):''}${s.references?`<ul class="reference-list">${s.references.map(r=>`<li><a href="${esc(r.url)}" target="_blank" rel="noreferrer">${esc(r.title||r.name)}</a><small>${esc(r.note||r.description||r.category||'')}</small></li>`).join('')}</ul>`:''}${s.source?`<p class="source-note">依据：${esc(s.source.label)} · ${esc(s.source.path)}${s.source.lines?' · '+esc(s.source.lines):''}</p>`:''}</section>`}
function sidebar(a){$('#sidebar').innerHTML=`<div class="sidebar-scroll"><div class="common-links"><p class="side-label">开始</p>${data.articles.filter(p=>p.project==='common').map(p=>`<a class="side-link" href="${url(p)}" ${a===p?'aria-current="page"':''}>${esc(p.title)}</a>`).join('')}</div><p class="side-label">项目规范</p>${data.projects.map(p=>`<details class="project-menu" ${a.project===p.id?'open':''}><summary class="${a.project===p.id?'active':''}">${esc(p.title)}</summary><nav aria-label="${esc(p.title)}章节">${data.articles.filter(b=>b.project===p.id).map(b=>`<a class="side-link" href="${url(b)}" ${a===b?'aria-current="page"':''}>${esc(b.title)}</a>`).join('')}</nav></details>`).join('')}</div><div class="side-footer"><a href="https://github.com/hotcatty/hotcat-design-system" target="_blank" rel="noreferrer">GitHub</a><a href="./design-system.md" download>文字版</a></div>`;$('#mobile-title').textContent=a.project==='common'?a.title:projectName(a.project)+' · '+a.title}
function article(a){figureStore.clear();sidebar(a);const siblings=data.articles.filter(b=>b.project===a.project),i=siblings.indexOf(a),prev=siblings[i-1],next=siblings[i+1];$('#main').innerHTML=`<article class="article"><header class="article-header"><p class="eyebrow">设计规范${a.project==='common'?'':' / '+esc(projectName(a.project))}</p><h1>${esc(a.title)}</h1><p class="lead">${esc(a.intro)}</p><details class="local-index"><summary>本文目录</summary><nav>${a.sections.map(s=>`<a href="${url(a)}/${s.id}">${esc(s.title)}</a>`).join('')}</nav></details></header>${a.sections.map(s=>section(s,a)).join('')}<footer class="article-footer">${prev?`<a href="${url(prev)}"><small>上一篇</small>${esc(prev.title)}</a>`:''}${next?`<a class="next" href="${url(next)}"><small>下一篇</small>${esc(next.title)}</a>`:''}</footer><div class="article-meta">火猫设计 · ${esc(projectName(a.project))} · 整理于 2026.12.09</div></article>`;$('#toc').innerHTML=`<h2>本文目录</h2>${a.sections.map(s=>`<a href="${url(a)}/${s.id}" data-target="${s.id}">${esc(s.title)}</a>`).join('')}`;$$('.code-figure iframe').forEach(frame=>frame.addEventListener('load',()=>sizeFrame(frame)));$$('.code-panel').forEach(panel=>panel.addEventListener('toggle',()=>{if(panel.open&&!panel.dataset.loaded)loadCode(panel)}));tocObserver=new IntersectionObserver(entries=>{const visible=entries.filter(e=>e.isIntersecting);if(visible.length){const id=visible[0].target.id;$$('#toc a').forEach(a=>a.classList.toggle('active',a.dataset.target===id))}},{rootMargin:'-100px 0px -55% 0px',threshold:0});$$('.article-section').forEach(el=>tocObserver.observe(el))}
function sizeFrame(frame){try{const doc=frame.contentDocument;if(!doc)return;const isStatic=!frame.closest('[data-interactive]');const size=()=>{if(!frame.isConnected)return;let h;if(isStatic)h=doc.querySelector('main')?.getBoundingClientRect().height;else{const b=doc.body,r=b.getBoundingClientRect(),cs=getComputedStyle(b);h=r.height+parseFloat(cs.marginTop||0)+parseFloat(cs.marginBottom||0);h=Math.max(260,Math.min(h,800))}if(h>0&&Math.abs(frame.clientHeight-h)>2){frame.style.height=Math.ceil(h)+'px';if(pendingAnchor)requestAnimationFrame(()=>document.getElementById(pendingAnchor)?.scrollIntoView({block:'start'}))}};size();const observer=new ResizeObserver(size);observer.observe(doc.body);observers.push(observer);doc.fonts?.ready.then(size);frame.dataset.ready='true'}catch{frame.dataset.ready='failed'}}
async function loadCode(panel){const file=panel.querySelector('select').value;panel.dataset.loaded='loading';panel.querySelector('[data-source-link]').href=file;try{const res=await fetch(file);if(!res.ok)throw Error('missing');const text=await res.text();if(panel.querySelector('select').value!==file)return;panel.querySelector('code').textContent=text;panel.dataset.loaded='true'}catch{panel.querySelector('code').textContent='源码加载失败，请打开源文件查看。';delete panel.dataset.loaded}}
function closeMenu(){document.body.classList.remove('menu-open');$('#mobile-menu').setAttribute('aria-expanded','false');$('#menu-scrim').hidden=true;if(matchMedia('(max-width:760px)').matches)$('#sidebar').inert=true}
function resolve(){let parts=decodeURIComponent(location.hash.slice(1)).split('/');if(parts[0]==='main')return null;if(['motion','saved','interactions'].includes(parts[0]))return {warehouse:true};if(['values','references'].includes(parts[0]))return {a:data.articles.find(a=>a.project==='common'&&a.id===parts[0])};if(parts[0]==='project'){const [,pid,id='overview']=parts;const a=data.articles.find(a=>a.project===pid&&(a.id===id||a.sections.some(s=>s.id===id)));if(a)return {a,anchor:a.id===id?'':id}}
 if(parts[0]==='spec'){const a=data.articles.find(a=>a.project===parts[1]&&a.id===parts[2]);if(a)return {a,anchor:parts[3]||''}}
 return {a:data.articles.find(a=>a.project==='yixiaodou'&&a.id==='overview')};}
function route(){const state=resolve();if(!state)return;pendingAnchor=state.anchor||'';closeMenu();const key=state.warehouse?'interactions':url(state.a);const changed=key!==currentKey;document.body.classList.toggle('warehouse',!!state.warehouse);$$('.topnav a').forEach(a=>{if(a.dataset.nav===(state.warehouse?'interactions':'spec'))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});if(changed){observers.forEach(o=>o.disconnect());observers=[];tocObserver?.disconnect();currentKey=key;if(state.warehouse){currentArticle=null;$('#main').innerHTML='<div class="warehouse-page"><h1>交互仓库</h1><p>收藏值得反复体验的业务交互，记录它怎样发生，又为什么这样设计。</p><div class="warehouse-empty"><h2>暂未收录</h2><p>这里先留白，等待第一个值得拆解的案例。</p></div></div>';$('#toc').innerHTML='';document.title='交互仓库 · 火猫设计'}else{currentArticle=state.a;article(state.a);document.title=state.a.title+' · 火猫设计';$('.topnav [data-nav="spec"]').href=url(state.a)}window.scrollTo(0,0)}if(state.anchor){requestAnimationFrame(()=>{const el=document.getElementById(state.anchor);el?.scrollIntoView({block:'start'});if(el){el.tabIndex=-1;el.focus({preventScroll:true})}})}else if(changed&&document.activeElement?.closest('#sidebar'))$('#main').focus({preventScroll:true});$('#sidebar').inert=matchMedia('(max-width:760px)').matches;}
// Inline expansion follows the storefront header search: 320ms, focus on
// open, local suggestions, and dismiss on Escape / outside interaction.
let searchExpanded=false,searchActiveIndex=-1,searchBlurTimer;
function syncSearchNavigation(){
  $('.topnav').inert=searchExpanded&&matchMedia('(max-width:760px)').matches;
}
function prepareSearchNavigation(){
  const nav=$('.topnav');
  nav.style.setProperty('--search-nav-width',nav.scrollWidth+'px');
  // Match the actual label width so the phone header never grows over the logo.
  nav.getBoundingClientRect();
}
function openSearch(){
  if(!searchExpanded)prepareSearchNavigation();
  clearTimeout(searchBlurTimer);
  closeMenu();
  searchExpanded=true;
  $('.header-tools').classList.add('is-search-open');
  $('#search-open').setAttribute('aria-expanded','true');
  $('#search-open').setAttribute('aria-label','收起搜索');
  $('#search-open').title='收起搜索（Esc）';
  $('#search-input-slot').inert=false;
  $('#search-input-slot').removeAttribute('aria-hidden');
  $('#global-search').tabIndex=0;
  $('#global-search').setAttribute('aria-expanded','true');
  $('#search-panel').hidden=false;
  syncSearchNavigation();
  search();
  $('#global-search').focus({preventScroll:true});
}
function closeSearch(restoreFocus=false){
  if(!searchExpanded)return;
  clearTimeout(searchBlurTimer);
  prepareSearchNavigation();
  searchExpanded=false;
  $('.header-tools').classList.remove('is-search-open');
  $('#search-open').setAttribute('aria-expanded','false');
  $('#search-open').setAttribute('aria-label','搜索规范');
  $('#search-open').title='搜索规范（⌘ K）';
  $('#search-panel').hidden=true;
  $('#global-search').value='';
  $('#global-search').tabIndex=-1;
  $('#global-search').setAttribute('aria-expanded','false');
  $('#global-search').removeAttribute('aria-activedescendant');
  $('#search-input-slot').inert=true;
  $('#search-input-slot').setAttribute('aria-hidden','true');
  $('#search-clear').hidden=true;
  $('#search-results').replaceChildren();
  $('#search-status').textContent='';
  searchActiveIndex=-1;
  syncSearchNavigation();
  if(restoreFocus)$('#search-open').focus({preventScroll:true});
}
function search(){
  const q=$('#global-search').value.trim().toLowerCase();
  searchActiveIndex=-1;
  $('#global-search').removeAttribute('aria-activedescendant');
  $('#search-clear').hidden=!$('#global-search').value;
  if(!q){
    $('#search-results').replaceChildren();
    $('#search-status').textContent='输入项目、组件或状态，查找规范';
    return;
  }
  const hits=[];
  for(const a of data.articles){
    if((projectName(a.project)+' '+a.title+' '+a.intro).toLowerCase().includes(q))hits.push({a,title:a.title,href:url(a)});
    for(const s of a.sections){
      if((s.title+' '+(s.paragraphs||[]).join(' ')+' '+JSON.stringify(s.tokens||[])+' '+JSON.stringify(s.states||[])).toLowerCase().includes(q))hits.push({a,title:s.title,href:url(a)+'/'+s.id});
    }
  }
  $('#search-status').textContent=hits.length?(hits.length>40?'找到 '+hits.length+' 条规范，显示前 40 条':'找到 '+hits.length+' 条相关规范'):'没有找到相关规范，试试其他关键词';
  $('#search-results').innerHTML=hits.slice(0,40).map((h,i)=>`<a id="search-result-${i}" href="${h.href}" role="option" aria-selected="false" tabindex="-1"><small>${esc(projectName(h.a.project))} / ${esc(h.a.title)}</small>${esc(h.title)}</a>`).join('');
}
function moveSearchSelection(direction){
  const items=$$('#search-results a');
  if(!items.length)return;
  searchActiveIndex=searchActiveIndex<0?(direction>0?0:items.length-1):(searchActiveIndex+direction+items.length)%items.length;
  items.forEach((item,i)=>item.setAttribute('aria-selected',String(i===searchActiveIndex)));
  const active=items[searchActiveIndex];
  $('#global-search').setAttribute('aria-activedescendant',active.id);
  active.scrollIntoView({block:'nearest'});
}
function followSearchResult(link){
  const href=link.getAttribute('href');
  const targetId=href.slice(1).split('/')[3]||'main';
  closeSearch();
  location.hash=href;
  requestAnimationFrame(()=>{
    const target=document.getElementById(targetId);
    if(!target)return;
    target.tabIndex=-1;
    target.scrollIntoView({block:'start'});
    target.focus({preventScroll:true});
  });
}
document.addEventListener('click',async e=>{
  if(e.target.closest('#search-open'))searchExpanded?closeSearch(true):openSearch();
  if(e.target.closest('#search-clear')){$('#global-search').value='';search();$('#global-search').focus()}
  const result=e.target.closest('#search-results a');
  if(result&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){e.preventDefault();followSearchResult(result)}
  if(e.target.closest('[data-copy]')){
    const panel=e.target.closest('.code-panel');
    if(panel.dataset.loaded!=='true')return notify('请等待源码加载完成');
    try{await navigator.clipboard.writeText(panel.querySelector('code').textContent);notify('代码已复制')}catch{notify('未能复制，请选中源码后复制')}
  }
});
document.addEventListener('change',e=>{const panel=e.target.closest('.code-panel');if(panel)loadCode(panel)});
$('#mobile-menu').onclick=()=>{const open=!document.body.classList.contains('menu-open');document.body.classList.toggle('menu-open',open);$('#mobile-menu').setAttribute('aria-expanded',String(open));$('#menu-scrim').hidden=!open;$('#sidebar').inert=!open};$('#menu-scrim').onclick=closeMenu;
$('#global-search').oninput=search;
$('#global-search').addEventListener('keydown',e=>{
  if(e.isComposing||e.keyCode===229)return;
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();moveSearchSelection(e.key==='ArrowDown'?1:-1)}
});
$('#header-search').addEventListener('submit',e=>{
  e.preventDefault();
  const result=$$('#search-results a')[Math.max(0,searchActiveIndex)];
  if(result)followSearchResult(result);
});
// IME Enter confirms composition only; do not submit a partially entered query.
$('#global-search').addEventListener('keydown',e=>{
  if(e.key==='Enter'&&(e.isComposing||e.keyCode===229))e.preventDefault();
});
$('#search-wrap').addEventListener('focusin',()=>clearTimeout(searchBlurTimer));
$('#search-wrap').addEventListener('focusout',()=>{
  clearTimeout(searchBlurTimer);
  searchBlurTimer=setTimeout(()=>{if(searchExpanded&&!$('#search-wrap').contains(document.activeElement))closeSearch()},120);
});
document.addEventListener('pointerdown',e=>{if(searchExpanded&&!$('#search-wrap').contains(e.target))closeSearch()});
window.addEventListener('blur',()=>{
  setTimeout(()=>{if(searchExpanded&&document.activeElement instanceof HTMLIFrameElement)closeSearch()},0);
});
document.addEventListener('keydown',e=>{
  if(e.isComposing||e.keyCode===229)return;
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openSearch()}
  if(e.key==='Escape'){
    if(searchExpanded){e.preventDefault();closeSearch(true)}
    else if(document.body.classList.contains('menu-open')){closeMenu();$('#mobile-menu').focus()}
  }
});
matchMedia('(max-width:760px)').addEventListener('change',()=>{closeMenu();$('#sidebar').inert=matchMedia('(max-width:760px)').matches;syncSearchNavigation()});
$('.topnav').addEventListener('transitionend',e=>{if(e.propertyName==='width'&&!searchExpanded)$('.topnav').style.removeProperty('--search-nav-width')});
window.addEventListener('resize',()=>{if(!searchExpanded)$('.topnav').style.removeProperty('--search-nav-width')});
window.addEventListener('hashchange',()=>closeSearch());
for(const event of ['wheel','touchstart','pointerdown'])window.addEventListener(event,()=>{pendingAnchor=''}, {passive:true});
window.addEventListener('keydown',e=>{if(['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' '].includes(e.key))pendingAnchor=''});
window.addEventListener('hashchange',route);route();
