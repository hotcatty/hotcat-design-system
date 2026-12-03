/* Figma 73:3859 geometry; every recorder indicator shares one animation clock. */
(() => {
 const paths=['M1.66675 8.3335V10.8335','M5 5V14.1667','M8.33325 2.5V17.5','M11.6667 6.6665V12.4998','M15 4.1665V14.9998','M18.3333 8.3335V10.8335'];
 const frames=[{transform:'scaleY(.4)',offset:0},{transform:'scaleY(1)',offset:.4},{transform:'scaleY(.55)',offset:.75},{transform:'scaleY(.85)',offset:1}];
 const tokens=getComputedStyle(document.documentElement);
 const period=parseFloat(tokens.getPropertyValue('--yxd-wave-period'))||720,phaseStep=parseFloat(tokens.getPropertyValue('--yxd-wave-phase-step'))||137;
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const animations=new Map();
 let kind='idle',elapsed=0,started=0,lastVisual=null;
 function markup(){return `<svg viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false">${paths.map(d=>`<path class="recording-wave-bar" d="${d}" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</svg>`}
 function sync(visual,target){
  if(target){
   target.dataset.recordingState=visual.kind;target.setAttribute('aria-label',visual.label);
   target.classList.toggle('is-active',visual.active);target.classList.toggle('is-paused',visual.paused);
  }
  lastVisual=visual;
  const now=document.timeline.currentTime??0;
  if(kind!==visual.kind){
   if(kind==='recording')elapsed+=now-started;
   kind=visual.kind;
   if(kind==='recording')started=now;
   else if(kind!=='paused')elapsed=0;
  }
  const time=elapsed+(kind==='recording'?now-started:0);
  const moving=!motion.matches&&(kind==='recording'||kind==='paused');
  for(const [bar,animation] of animations){
   if(!bar.isConnected||!moving){animation.cancel();animations.delete(bar)}
  }
  document.querySelectorAll('[data-recording-wave]').forEach(wave=>{
   wave.querySelectorAll('.recording-wave-bar').forEach((bar,index)=>{
    const muted=wave.dataset.recordingState==='muted';
    bar.setAttribute('d',muted?paths[index].replace(/^(M[\d.]+) .*/, '$1 10V10'):paths[index]);
    if(!moving||!['recording','paused'].includes(wave.dataset.recordingState))return;
    let animation=animations.get(bar);
    if(!animation){animation=bar.animate(frames,{duration:period,iterations:Infinity,direction:'alternate',easing:'ease-in-out'});animations.set(bar,animation)}
    // Identical offsets and a shared origin keep newly mounted icons in phase.
    if(kind==='recording'){
     animation.play();animation.startTime=now-time-index*phaseStep;
    }else{
     animation.pause();animation.currentTime=time+index*phaseStep;
    }
   });
  });
 }
 motion.addEventListener('change',()=>{if(lastVisual)sync(lastVisual)});
 window.YxdRecordingWave={markup,sync};
})();
