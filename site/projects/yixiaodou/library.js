/* Article documentation and an inline, independently runnable motion gallery. */
(() => {
 'use strict';
 const data=YxdLibraryContent,articles=YxdLibraryArticles,$=s=>document.querySelector(s);
 const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const groups=[['开始使用',[['overview','概览'],['updates','近期更新']]],['设计规范',[['writing','文案规范'],['foundations','视觉基础'],['navigation','导航与工具栏'],['elements','基础组件'],['containers','容器与弹窗'],['empty-states','空状态'],['feedback','反馈与通知'],['workspace','工作区规范'],['patterns','业务交互模式'],['adaptation','适配与可访问性'],['localization','国际化与内容格式'],['decisions','设计决策速查']]],['资源',[['inventory','资源清单']]]];
 const titles=Object.fromEntries(groups.flatMap(g=>g[1]));
 const header=(label,title,intro)=>`<header class="lib-page-header"><p class="lib-eyebrow">${label}</p><h1>${title}</h1>${intro?`<p>${intro}</p>`:''}</header>`;
 const count=data.sections.reduce((n,s)=>n+s.groups.length,0);
 $('#overview').innerHTML=header('UI CSS / DESIGN SYSTEM','议小豆设计资源库','文字、视觉与交互约定。')+`<div class="lib-overview-grid"><a class="lib-entry lib-entry-dark" href="#writing"><span class="lib-entry-number">01 / GUIDELINES</span><h2>设计规范</h2><p>文案、视觉基础、导航、弹窗与工作区。</p><span class="lib-entry-bottom">${count} 条规则 <span>开始阅读 ↗</span></span></a><a class="lib-entry" href="#motion"><span class="lib-entry-number">02 / INTERACTIONS</span><h2>动效与交互</h2><p>按钮、输入、反馈、布局与录音。</p><span class="lib-entry-bottom">${data.motions.length} 个实例 <span>查看实例 ↗</span></span></a></div><div class="doc-links"><a href="design-library.md" download>规范文档 ↓</a><a href="ui-system.css">共享 UI CSS ↗</a></div>`;
 $('#lib-sections').innerHTML=data.sections.map(section=>`<section class="lib-page lib-article-page" id="${section.id}">${header('设计规范',section.title,section.intro)}<div class="doc-article">${section.groups.map(([title,rule,example,status],i)=>`<article class="doc-rule" id="${section.id}-${i+1}" data-rule-index="${i}"><header><h2>${escape(title)}</h2>${status==='规划中'?'<span class="lib-status is-proposed">规划中</span>':''}</header><p>${escape(rule)}</p>${articles.render(section.id,i)||''}</article>`).join('')}</div></section>`).join('');
 $('#empty-states').innerHTML=header('设计规范','空状态','准确说明为什么没有内容，并在必要时给出一个下一步。')+`<div class="doc-article"><article class="doc-rule" id="empty-states-1"><header><h2>先区分状态</h2></header><p>请求成功但列表为空，才显示无数据。正在加载和加载失败使用各自的文案，不以空列表掩盖失败。</p>${articles.views.states()}</article><article class="doc-rule" id="empty-states-2"><header><h2>一个有用的下一步</h2></header><p>保留与当前状态直接相关的一个操作。不需要操作时，只展示简短状态。</p>${articles.empty('尚未登录，登录后查看会议记录','登录')}</article><article class="doc-rule" id="empty-states-3"><header><h2>位置与留白</h2></header><p>以标题、Tab、筛选和输入框之外的可用空间为准。普通容器居中，高度大于宽度 1.35 倍的空白区靠上方三分之一；不添加装饰性大图标或重复标题。</p>${articles.empty('暂无会议记录')}</article><article class="doc-rule" id="empty-states-4"><header><h2>文字与动作样式</h2></header><p>文字使用 12px Regular、140% 行高、40% 黑色。文字与按钮相隔 12px，左右至少留出 16px。按钮使用 1px、12% 黑色边框和胶囊圆角。</p></article><article class="doc-rule" id="empty-states-5"><header><h2>有内容后及时退出</h2></header><p>第一条内容到达后撤下空状态。已有内容不因后台刷新而清空；加载状态与原有内容可以共存。暂停和静音通过对应控件表达，不重复弹出提示。</p></article></div>`;

 $('#empty-states .doc-article').insertAdjacentHTML('beforeend', data.emptyStates.rules.map(([title,value,rule],i)=>'<article class="doc-rule" id="empty-rule-'+(i+1)+'"><header><h2>'+escape(title)+' · 完整参数</h2></header><p><strong>'+escape(value)+'</strong></p><p>'+escape(rule)+'</p></article>').join(''));
 $('#motion').innerHTML=header('INTERACTIONS','动效与交互','')+`<div class="lib-motion-filters" role="group" aria-label="动效分类">${['全部',...new Set(data.motions.map(m=>m.category))].map((x,i)=>`<button type="button" data-motion-filter="${x}" aria-pressed="${i===0}">${x}</button>`).join('')}</div><div class="lib-motion-grid">${data.motions.map(m=>`<article class="lib-motion-card" data-category="${m.category}" id="motion-${m.id}" data-motion="${m.id}"><div class="motion-inline-stage"><span class="motion-placeholder">滚动到此处体验</span></div><div class="motion-card-body"><div class="lib-motion-card-title"><h2>${m.name}</h2><button type="button" data-replay="${m.id}" aria-label="重置${m.name}">重置</button></div><p>${m.scene}</p><div class="lib-motion-meta"><span>${m.category}</span><span>${m.time}</span></div><details class="motion-code"><summary>查看代码</summary><pre tabindex="0"><code></code></pre><a href="${m.file}" target="_blank" rel="noopener">示例实现模块：${m.file} ↗</a></details><button class="motion-copy" type="button" data-copy="${m.id}">复制代码</button><span class="motion-copy-status" role="status"></span></div></article>`).join('')}</div><p id="motion-result-count" class="lib-result-count">${data.motions.length} 个实例</p>`;
 $('#lib-search-icon').innerHTML=YxdUI.icon('search',16);
 $('#interaction-count').textContent=data.motions.length;
 $('#updates').innerHTML=header('2026.12.03','近期更新','')+`<div class="doc-article"><article class="doc-rule" id="updates-1"><header><h2>视觉基础</h2></header><p>字体、颜色、间距、圆角和图标分别归入独立章节。</p><div class="doc-links"><a href="#foundations">视觉基础 ↗</a></div></article><article class="doc-rule" id="updates-2"><header><h2>工作区与弹窗</h2></header><p>工作区补齐双栏、提示条、聊天与拖动边界；容器规范保留登录弹窗及密码错误状态。</p><div class="doc-links"><a href="#workspace">工作区规范 ↗</a><a href="#containers/containers-3">登录弹窗 ↗</a></div></article><article class="doc-rule" id="updates-3"><header><h2>交互实例</h2></header><p>新增按钮状态、输入字数、文档切换、密码错误反馈和短滚动条。</p><div class="doc-links"><a href="#motion">动效与交互 ↗</a></div></article></div>`;
 $('#foundations-7').insertAdjacentHTML('beforeend','<div class="doc-links"><a href="https://lucide.dev/icons/" target="_blank" rel="noopener">Lucide 图标库 ↗</a><a href="assets/lucide/LICENSE.txt">许可</a></div>');
 $('#foundations-8').insertAdjacentHTML('beforeend','<div class="doc-links"><a href="assets/project-icons/yixiaodou-green-icons.zip" download>图标 SVG ↓</a></div>');
 const legacy=['updates','inventory'];
 legacy.forEach(id=>$('#'+id).classList.add('lib-page'));
 const inventoryTitle=$('#inventory .kit-title');inventoryTitle.outerHTML=header('RESOURCES','资源清单','');
  const toc=document.createElement('aside');toc.className='doc-toc';toc.setAttribute('aria-label','本章目录');document.body.append(toc);
 const cards=[...document.querySelectorAll('[data-motion]')],documents=new Map(),epochs=new WeakMap();
 const documentFor=id=>{if(!documents.has(id))documents.set(id,YxdMotionDemos.documentFor(id).catch(e=>{documents.delete(id);throw e}));return documents.get(id)};
 function unmount(card){epochs.set(card,(epochs.get(card)||0)+1);card.querySelector('iframe')?.remove();card.querySelector('.motion-inline-stage').innerHTML='<span class="motion-placeholder">滚动到此处体验</span>';}
 async function mount(card){
  if($('#motion').hidden||card.hidden||card.querySelector('iframe'))return;
  const epoch=(epochs.get(card)||0)+1;epochs.set(card,epoch);
  try{const source=await documentFor(card.dataset.motion);if(epochs.get(card)!==epoch||$('#motion').hidden||card.hidden)return;
   const frame=document.createElement('iframe');frame.title=data.motions.find(m=>m.id===card.dataset.motion).name+' · 可操作示例';frame.setAttribute('allow',"microphone 'none'; camera 'none'");frame.srcdoc=source;card.querySelector('.motion-inline-stage').replaceChildren(frame);card.querySelector('code').textContent=source;
  }catch{card.querySelector('.motion-inline-stage').innerHTML='<span class="motion-placeholder">暂时无法加载，请点击重置</span>';}
 }
 function inView(card){const b=card.getBoundingClientRect();return b.bottom>0&&b.top<innerHeight+80}
 function refreshMotions(){cards.forEach(card=>{if($('#motion').hidden||card.hidden||!inView(card))unmount(card);else mount(card)})}
 const observer=new IntersectionObserver(()=>refreshMotions(),{rootMargin:'80px 0px'});cards.forEach(c=>observer.observe(c));
 function navigation(mode){$('#lib-navigation').innerHTML=mode==='motion'?`<div class="lib-nav-group"><p>动效与交互</p><a href="#motion" data-route="motion">全部实例</a>${data.motions.map(m=>`<a href="#motion/${m.id}">${m.name}</a>`).join('')}</div>`:groups.map(([name,items])=>`<div class="lib-nav-group"><p>${name}</p>${items.map(([id,label])=>`<a href="#${id}" data-route="${id}">${label}</a>`).join('')}</div>`).join('')}
 function route(){
  const aliases={'motion/cue':'motion/hints','motion/streaming':'motion/bubble','motion/thinking':'motion/bubble',components:'motion/buttons',auth:'motion/password-error',scrollbars:'motion/scrollbar'};const hash=location.hash.slice(1);if(aliases[hash])history.replaceState(null,'','#'+aliases[hash]);
  const parts=(location.hash.slice(1)||'overview').split('/'),target=document.getElementById(parts[0]),id=target?.classList.contains('lib-page')?parts[0]:'overview';
  document.querySelectorAll('.lib-page').forEach(n=>n.hidden=n.id!==id);const mode=id==='motion'?'motion':'design';navigation(mode);
  document.body.dataset.libraryMode=mode;document.body.dataset.libraryPage=id;
  document.querySelectorAll('[data-mode]').forEach(n=>{n.classList.toggle('is-current',n.dataset.mode===mode);if(n.dataset.mode===mode)n.setAttribute('aria-current','page');else n.removeAttribute('aria-current')});
  document.querySelector(`[data-route="${id}"]`)?.setAttribute('aria-current','page');
  const headings=[...document.getElementById(id).querySelectorAll('.doc-rule h2')];toc.hidden=!headings.length;toc.innerHTML=`<p>本章内容</p>${headings.map(h=>`<a href="#${id}/${h.closest('article').id}">${h.textContent}</a>`).join('')}`;
  document.title=`${id==='motion'?'动效与交互':titles[id]||'搜索'} · 议小豆设计资源库`;
  if(id!=='search-results'){$('#lib-search').value='';document.body.classList.remove('lib-menu-open');$('.lib-menu').setAttribute('aria-expanded','false')}
  window.scrollTo(0,0);
  if(parts[1]){if(id==='motion'){filter('全部');document.getElementById('motion-'+parts[1])?.scrollIntoView({block:'start'})}else document.getElementById(parts[1])?.scrollIntoView({block:'start'})}
  refreshMotions();window.dispatchEvent(new Event('library-route'));
 }
 function filter(value){let n=0;cards.forEach(card=>{card.hidden=value!=='全部'&&card.dataset.category!==value;if(!card.hidden)n++});document.querySelectorAll('[data-motion-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.motionFilter===value)));$('#motion-result-count').textContent=`${n} 个实例`;refreshMotions()}
 function toast(text){$('.lib-toast')?.remove();const n=document.createElement('div');n.className='kit-toast lib-toast';n.setAttribute('role','status');n.textContent=text;document.body.append(n);setTimeout(()=>n.remove(),2400)}
 document.addEventListener('library-toast',e=>toast(String(e.detail)));
 document.addEventListener('click',async e=>{
  const f=e.target.closest('[data-motion-filter]');if(f)filter(f.dataset.motionFilter);
  const replay=e.target.closest('[data-replay]');if(replay){const card=replay.closest('[data-motion]');unmount(card);mount(card)}
  const copy=e.target.closest('[data-copy]');if(copy){copy.disabled=true;const status=copy.parentNode.querySelector('.motion-copy-status');try{await navigator.clipboard.writeText(await documentFor(copy.dataset.copy));status.textContent='已复制'}catch{status.textContent='未能复制，请展开代码后手动复制'}finally{copy.disabled=false;setTimeout(()=>status.textContent='',3000)}}
 });
 cards.forEach(card=>card.querySelector('details').addEventListener('toggle',async()=>{if(card.querySelector('details').open){try{card.querySelector('code').textContent=await documentFor(card.dataset.motion)}catch{card.querySelector('code').textContent='代码暂时无法加载，请重试'}}}));
 const searchIndex=[...data.emptyStates.rules.map(([title,value,rule],i)=>({title:'空状态 · '+title,text:value+'。'+rule,label:'空状态',href:'#empty-states/empty-rule-'+(i+1),hay:[title,value,rule,'空状态'].join(' ').toLowerCase()})),...data.sections.flatMap(s=>s.groups.map(([title,rule,example],i)=>({title,text:rule,label:s.title,href:`#${s.id}/${s.id}-${i+1}`,hay:[title,rule,example,s.title].join(' ').toLowerCase()}))),...data.motions.map(m=>({title:m.name,text:m.scene,label:'交互 · '+m.category,href:'#motion/'+m.id,hay:[m.name,m.scene,m.category].join(' ').toLowerCase()})),...legacy.map(id=>({title:titles[id],text:$('#'+id).innerText.slice(0,100),label:'资源',href:'#'+id,hay:$('#'+id).innerText.toLowerCase()}))];
 $('#lib-search').addEventListener('input',e=>{const q=e.target.value.trim();if(!q){location.hash='overview';return}if(location.hash!=='#search-results'){history.replaceState(null,'','#search-results');route()}const matches=searchIndex.filter(x=>x.hay.includes(q.toLowerCase()));$('#search-results').innerHTML=header('搜索',escape(q),`${matches.length} 个结果`)+`<div class="lib-search-results">${matches.map(x=>`<a href="${x.href}"><span>${escape(x.label)}</span><h2>${escape(x.title)}</h2><p>${escape(x.text)}</p></a>`).join('')||'<p>未找到相关规则，请尝试其他关键词</p>'}</div>`});
 $('#lib-search').addEventListener('keydown',e=>{if(e.key==='Enter'){document.body.classList.remove('lib-menu-open');$('.lib-menu').setAttribute('aria-expanded','false');$('#lib-content').focus()}});
 $('.lib-menu').onclick=()=>{const on=document.body.classList.toggle('lib-menu-open');$('.lib-menu').setAttribute('aria-expanded',String(on))};
 document.addEventListener('keydown',e=>{if(e.key==='/'&&!e.target.matches('input,textarea,[contenteditable]')){e.preventDefault();document.body.classList.add('lib-menu-open');$('.lib-menu').setAttribute('aria-expanded','true');$('#lib-search').focus()}if(e.key==='Escape'){document.body.classList.remove('lib-menu-open');$('.lib-menu').setAttribute('aria-expanded','false')}});
 $('.lib-skip').addEventListener('click',e=>{e.preventDefault();$('#lib-content').focus();$('#lib-content').scrollIntoView({block:'start'});});
 addEventListener('hashchange',route);route();
})();
