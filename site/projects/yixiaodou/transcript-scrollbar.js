// Shared short overlay scrollbar: 4px / 12% black, independent of OS settings.
(()=>{
 const selector='.transcript-body,.minutes-scroll,.speaker-dropdown,.mic-device-list,.ask-log,.panel-scroll,.cues,.ui-page,.dialog,.auth-dialog,.expanded-map,.sidebar-top,.simple-content,[data-scrollable]';
 const bindings=new Map(),pending=new Set([document.body]);let frame=0,sequence=0;
 const schedule=()=>{if(!frame)frame=requestAnimationFrame(sync)};
 function sync(){
  frame=0;
  for(const [scroller,binding] of bindings)if(!scroller.isConnected){binding.observer.disconnect();bindings.delete(scroller)}
  // Discover new scroll containers globally, without rescanning the DOM on each scroll frame.
  const candidates=new Set(bindings.keys());
  for(const root of pending){
   if(!root.isConnected)continue;
   for(const node of [root,...root.querySelectorAll('*')]){
    if(!(node instanceof HTMLElement)||node.matches('body,input,textarea,select,.ui-scroll-thumb')||bindings.has(node))continue;
    if(node.matches(selector)||['auto','scroll'].includes(getComputedStyle(node).overflowY))candidates.add(node);
   }
  }
  pending.clear();
  candidates.forEach(scroller=>{
   let binding=bindings.get(scroller);
   if(!binding){
    const transcript=scroller.matches('.transcript-card:not(.is-brief):not(.is-minutes) .transcript-body');
    const card=scroller.closest('.transcript-card')||(scroller.matches('.ask-log')?scroller.closest('.dock-chat,.ask-card'):null)||(scroller.matches('.panel-scroll,.cues')?scroller.closest('.dock-upper,.note-card'):null)||scroller;
    scroller.classList.add('yxd-scrollable');
    if(getComputedStyle(card).position==='static')card.classList.add('yxd-scroll-positioned');
    const thumb=document.createElement('button');thumb.type='button';thumb.className=transcript?'transcript-scroll-thumb ui-scroll-thumb':'ui-scroll-thumb';thumb.setAttribute('role','scrollbar');thumb.setAttribute('aria-label',transcript?'滚动会议记录':scroller.matches('.speaker-dropdown')?'滚动角色列表':'滚动内容');thumb.setAttribute('aria-orientation','vertical');thumb.setAttribute('aria-valuemin','0');
    if(!scroller.id)scroller.id=`transcript-scroll-${++sequence}`;thumb.setAttribute('aria-controls',scroller.id);card.append(thumb);
    const observer=new ResizeObserver(schedule);observer.observe(card);observer.observe(scroller);binding={card,thumb,observer,children:new Set(),travel:0};bindings.set(scroller,binding);
    scroller.addEventListener('scroll',schedule,{passive:true});
    let drag;
    thumb.addEventListener('pointerdown',e=>{if(e.button!==0)return;e.preventDefault();thumb.focus();thumb.setPointerCapture(e.pointerId);drag={y:e.clientY,top:scroller.scrollTop,scale:card.getBoundingClientRect().height/card.offsetHeight};});
    thumb.addEventListener('pointermove',e=>{if(!drag)return;const travel=binding.travel;if(travel>0)scroller.scrollTop=drag.top+(e.clientY-drag.y)/drag.scale/travel*(scroller.scrollHeight-scroller.clientHeight)});
    thumb.addEventListener('lostpointercapture',()=>drag=null);
    thumb.addEventListener('keydown',e=>{const max=scroller.scrollHeight-scroller.clientHeight;const jumps={ArrowDown:40,ArrowUp:-40,PageDown:scroller.clientHeight,PageUp:-scroller.clientHeight};if(e.key==='Home'||e.key==='End'||e.key in jumps){e.preventDefault();scroller.scrollTop=e.key==='Home'?0:e.key==='End'?max:scroller.scrollTop+jumps[e.key]}});
    thumb.addEventListener('wheel',e=>{e.preventDefault();scroller.scrollTop+=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?scroller.clientHeight:1)},{passive:false});
   }
   // Content renderers may replace innerHTML without replacing the scroll container.
   if(binding.thumb.parentElement!==binding.card)binding.card.append(binding.thumb);
   for(const child of binding.children)if(child.parentElement!==scroller){binding.observer.unobserve(child);binding.children.delete(child)}
   for(const child of scroller.children)if(child!==binding.thumb&&!binding.children.has(child)){binding.observer.observe(child);binding.children.add(child)}
   const css=getComputedStyle(binding.card),token=(name,fallback)=>parseFloat(css.getPropertyValue('--yxd-scrollbar-'+name))||fallback;
   const inset=token('end-inset',16),minimum=token('min-length',24),maximum=token('max-length',108),ratio=token('length-ratio',.5);
   const own=binding.card===scroller,fullCard=binding.card.matches('.transcript-card:not(.is-minutes):not(.review-records)');
   const hostRect=binding.card.getBoundingClientRect(),rect=scroller.getBoundingClientRect(),scale=hostRect.height/binding.card.offsetHeight||1;
   // Position against the outer surface, never the padded text column. Keep fixed headers/input clear.
   const start=own||fullCard?0:(rect.top-hostRect.top)/scale-binding.card.clientTop;
   const viewport=fullCard?binding.card.clientHeight:scroller.clientHeight;
   const track=Math.max(0,viewport-inset*2),max=scroller.scrollHeight-scroller.clientHeight;
   binding.thumb.hidden=max<=1||!track||!['auto','scroll'].includes(getComputedStyle(scroller).overflowY);
   if(scroller.matches('.transcript-body')&&binding.card.matches('.transcript-card')){
    const card=binding.card,scrollable=max>1&&scroller.clientHeight>0;
    card.dataset.scrollFade='true';
    card.dataset.scrollAbove=String(scrollable&&scroller.scrollTop>1);
    card.dataset.scrollBelow=String(scrollable&&max-scroller.scrollTop>1);
    // Fixed minutes/export headings remain fully visible; only the reading viewport fades.
    const fixedHeading=card.matches('.is-minutes,.review-records')||card.querySelector('.export-links');
    const fadeTop=fixedHeading?Math.max(0,(rect.top-hostRect.top)/scale-card.clientTop):0;
    const fadeSize=parseFloat(css.getPropertyValue('--yxd-scroll-fade-height'))||57;
    card.style.setProperty('--yxd-scroll-fade-top',fadeTop+'px');
    card.style.setProperty('--yxd-scroll-fade-extent',Math.min(fadeSize,scroller.clientHeight/2)+'px');
   }
   if(max>1&&track){
    const height=Math.min(track,maximum,Math.max(minimum,track*scroller.clientHeight/scroller.scrollHeight*ratio));
    binding.travel=track-height;
    binding.thumb.style.height=height+'px';
    binding.thumb.style.top=((own?scroller.scrollTop:0)+start+inset+binding.travel*Math.max(0,Math.min(1,scroller.scrollTop/max)))+'px';
    binding.thumb.setAttribute('aria-valuemax',String(Math.round(max)));binding.thumb.setAttribute('aria-valuenow',String(Math.round(scroller.scrollTop)));
   }
  });
 }
 window.addEventListener('resize',()=>{pending.add(document.body);schedule()});
 new MutationObserver(records=>{
  for(const record of records)for(const node of record.addedNodes)if(node instanceof HTMLElement&&!node.matches('.ui-scroll-thumb'))pending.add(node);
  schedule();
 }).observe(document.body,{childList:true,subtree:true,characterData:true});schedule();
})();
