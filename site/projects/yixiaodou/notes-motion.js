/* Notes card 67:4633. Geometry, not time, is the source of truth for all three
 * views. Dragging writes the exact current pose; the dock owns click easing.
 * Each title stays mounted. There is deliberately no compact-content clone. */
(() => {
  const clamp=n=>Math.max(0,Math.min(1,n));
  const phase=(height,expanded,collapsed)=>clamp((expanded-height)/(expanded-collapsed));
  const scrollOrigins=new WeakMap();
  const cueObservers=new WeakMap();
  function measureCue(row){
    const heading=row.querySelector('.cue-heading');if(!heading||!row.getClientRects().length)return;
    // One breakpoint for the entire hints panel, independent of individual title length.
    const panel=row.closest('.dock-upper'),style=getComputedStyle(row);
    const contentWidth=row.getBoundingClientRect().width-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight)-parseFloat(style.columnGap);
    row.style.setProperty('--cue-title-slot',`${Math.max(0,contentWidth/2)}px`);
    const breakpoint=parseFloat(style.getPropertyValue('--yxd-cue-description-breakpoint'))||640;
    row.dataset.summary=String((panel?.getBoundingClientRect().width||0)>=breakpoint);
    const label=heading.querySelector('.cue-label');if(label)label.title=label.textContent;
    const lineHeight=parseFloat(getComputedStyle(heading).lineHeight);
    row.dataset.multiline=String(heading.getBoundingClientRect().height>lineHeight+.5);
  }
  function collapsedCueHeight(title){
    if(!title)return 44;
    return title.offsetHeight+(parseFloat(getComputedStyle(title.closest('.cue')).paddingBottom)||0);
  }
  function prepare(module){
    cueObservers.get(module)?.disconnect();
    const titles=module.querySelectorAll('.cue-title');
    if(titles.length){
      // ResizeObserver only reacts to content/width. Vertical dragging keeps rows rigid.
      const observer=new ResizeObserver(entries=>{
        if(!module.isConnected){dispose();return}
        const rows=new Set(entries.map(({target})=>target.closest('.cue-title')));
        rows.forEach(measureCue);
        module.dispatchEvent(new CustomEvent('notes-content-resized',{bubbles:true}));
      });
      const refresh=()=>{
        if(!module.isConnected){dispose();return}
        titles.forEach(measureCue);
        module.dispatchEvent(new CustomEvent('notes-content-resized',{bubbles:true}));
      };
      const textObserver=new MutationObserver(refresh);
      const dispose=()=>{observer.disconnect();textObserver.disconnect();document.fonts.removeEventListener('loadingdone',refresh)};
      titles.forEach(title=>{
        measureCue(title);observer.observe(title);
        const heading=title.querySelector('.cue-heading');if(heading)observer.observe(heading);
        const label=title.querySelector('.cue-label');if(label)textObserver.observe(label,{childList:true,characterData:true,subtree:true});
      });
      document.fonts.addEventListener('loadingdone',refresh);
      cueObservers.set(module,{disconnect:dispose});
    }
    const filters=module.querySelector('.filters');
    if(filters&&!filters.parentElement.classList.contains('filters-clip')){
      const clip=document.createElement('div');clip.className='filters-clip';filters.before(clip);clip.append(filters);
    }
    if(module.dataset.module==='hints'&&filters){
      const scroller=module.querySelector('.panel-scroll');
      if(!scroller.querySelector('.hint-track')){
        const track=document.createElement('div');track.className='hint-track';
        track.append(...scroller.childNodes);scroller.append(track);
      }
    }
    module.querySelectorAll('.notes-points > .point-row').forEach(row=>{
      const slot=document.createElement('div');slot.className='point-slot';row.before(slot);slot.append(row);
    });
    // New hints intentionally reset to the newest row. Other views must retain
    // their original scroll anchor across SDK snapshots, even mid-gesture.
    if(module.dataset.module==='hints')scrollOrigins.delete(module);
  }
  function update(upper,height,minimum=118){
    const title=upper.querySelector('[data-module="hints"] .cue-title');
    const rowHeight=collapsedCueHeight(title),hintMin=Math.max(98,54+rowHeight);
    const tail=rowHeight-(title?.offsetHeight||44);
    const hints=phase(height,Math.max(300,hintMin+80),hintMin);
    const inset=Math.max(0,(hintMin-54-rowHeight)/2);
    const detail=1-phase(height,420,220),map=phase(height,240,118);
    const pointDetail=1-phase(height,420,250),pointRows=1-phase(height,230,118);
    const vars={
      // Wrapped rows keep their intrinsic height throughout a vertical drag.
      // Only translate the shared track and clip its viewport.
      // 37px filter strip, followed directly by the list (Figma gap = 0).
      '--hint-shift':`${-(37-inset)*hints}px`,
      '--hint-bottom-inset':`${(inset+tail)*hints}px`,
      '--hint-line-opacity':1-clamp((hints-.7)/.3),
      '--map-action-opacity':1-phase(height,180,130),
      '--notes-fade':1-phase(height,240,160),
      '--map-detail-rows':`${detail}fr`,
      '--map-child-gap':`${8*detail}px`,
      '--map-tail-gap':`${2*detail}px`,
      '--map-child-shift':`${-10*(1-detail)}px`,
      '--map-topic-gap':`${36*(1-map)}px`,
      '--map-second-y':`${-32*map}px`,
      '--map-other-opacity':clamp(detail*2),
      '--point-description-rows':`${pointDetail}fr`,
      '--point-title-expansion':pointDetail,
      '--point-description-opacity':1-phase(height,420,300),
      '--point-description-gap':`${6*pointDetail}px`,
      '--point-copy-padding':`${6+6*pointDetail}px`,
      '--point-row-min':`${32+58*pointDetail}px`,
      '--point-row-gap':`${6*pointRows}px`,
      '--point-old-opacity':pointRows,
      '--point-old-rows':`${pointRows}fr`,
      '--point-time-top':`${6+10*pointDetail}px`,
      '--point-title-gap':`${21+3*(1-pointDetail)}px`
    };
    for(const [key,value] of Object.entries(vars))upper.style.setProperty(key,value);
    upper.dataset.notesContracting=String(height<420);
    upper.dataset.notesMinimum=String(height<=minimum+.5);
    upper.dataset.hintsContracting=String(hints>0);
    upper.querySelectorAll('.dock-module').forEach(module=>{
      const clip=module.querySelector('.filters-clip');if(clip)clip.inert=hints>.2;
      module.querySelectorAll('.cue-reveal').forEach(n=>{n.inert=height<=minimum+.5||!n.closest('.cue').classList.contains('is-open')});
      module.querySelectorAll('.cue:not(:first-child),.point-slot:not(:first-child),.map-topic:nth-child(n+3)').forEach(n=>n.inert=height<=minimum+.5);
      if(module.hidden)return;
      module.querySelectorAll('.point-title').forEach(title=>{
        const natural=title.firstElementChild?.offsetHeight||20;
        title.style.setProperty('--point-title-full-height',`${natural}px`);
      });
      const scroller=module.querySelector('.panel-scroll');
      // Restore a user's prior scroll position on the inverse path as well.
      const progress=module.dataset.module==='hints'?hints:phase(height,420,118);
      if(progress>0){if(!scrollOrigins.has(module))scrollOrigins.set(module,scroller.scrollTop);scroller.scrollTop=scrollOrigins.get(module)*(1-progress)}
      else if(scrollOrigins.has(module)){scroller.scrollTop=scrollOrigins.get(module);scrollOrigins.delete(module)}
      const firstRoot=module.querySelector('.map-root');
      if(firstRoot){
        const x=(firstRoot.offsetWidth+12)*clamp(map/.62);
        module.style.setProperty('--map-second-x',`${x}px`);
        module.style.setProperty('--map-link-width',`${12*map}px`);
        module.style.setProperty('--map-link-opacity',phase(height,165,118));
      }
    });
  }
  window.YxdNotesMotion={prepare,update,collapsedCueHeight,dispose:module=>cueObservers.get(module)?.disconnect()};
})();
