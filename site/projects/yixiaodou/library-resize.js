/* Isolated presentation of the workspace divider: direct drag, edge snap, 420ms restore. */
(()=>{
 window.YxdPreviewResize={create({element,handle,min,max,initial,direction=1,onResize=()=>{}}){
  const reduced=matchMedia('(prefers-reduced-motion:reduce)'),clamp=n=>Math.min(max,Math.max(min,n));
  let height=initial,frame=0,drag=null;
  function set(value){height=clamp(value);element.style.height=height+'px';handle.setAttribute('aria-valuenow',String(Math.round(height)));onResize(height)}
  function stop(){cancelAnimationFrame(frame);frame=0}
  function animate(value){stop();const target=clamp(value),start=height,begin=performance.now();if(reduced.matches){set(target);return}function tick(now){const t=Math.min(1,(now-begin)/420),ease=t*t*(3-2*t);set(start+(target-start)*ease);if(t<1)frame=requestAnimationFrame(tick);else frame=0}frame=requestAnimationFrame(tick)}
  function end(rollback=false){if(!drag)return;const {id,start}=drag;drag=null;if(handle.hasPointerCapture(id))handle.releasePointerCapture(id);element.classList.remove('is-dragging');document.body.classList.remove('is-resizing');if(rollback)animate(start);else if(height<min+24)animate(min);else if(height>max-24)animate(max)}
  handle.setAttribute('aria-valuemin',String(min));handle.setAttribute('aria-valuemax',String(max));
  handle.addEventListener('pointerdown',e=>{if(e.button!==0)return;e.preventDefault();stop();drag={id:e.pointerId,y:e.clientY,start:height};handle.setPointerCapture(e.pointerId);element.classList.add('is-dragging');document.body.classList.add('is-resizing')});
  handle.addEventListener('pointermove',e=>{if(drag?.id===e.pointerId)set(drag.start+direction*(e.clientY-drag.y))});
  handle.addEventListener('pointerup',e=>{if(drag?.id===e.pointerId)end()});
  handle.addEventListener('pointercancel',()=>end(true));handle.addEventListener('lostpointercapture',()=>end(true));window.addEventListener('blur',()=>end(true));
  handle.addEventListener('keydown',e=>{if(e.key==='Escape'){end(true);return}if(!['ArrowUp','ArrowDown','Home','End'].includes(e.key))return;e.preventDefault();end();animate(e.key==='Home'?min:e.key==='End'?max:height+(e.key==='ArrowUp'?-24:24)*direction)});
  handle.addEventListener('dblclick',()=>animate(initial));
  set(initial);return {get height(){return height},set,animate};
 }};
})();
