/* Chat presentation extracted from app.js. Original spring constants and 70ms text cadence. */
(()=>{
 window.YxdChatMotion={create(log){
 const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const motionComps=[],motionTimers=[];
 let motionLoop=false,motionLast=0,chatEpoch=0;
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
function mkSpring(x,k,c){return {x,v:0,t:x,k,c}}
function stepSpring(s,dt){if(reduceMotion){s.x=s.t;s.v=0;return}const a=-s.k*(s.x-s.t)-s.c*s.v;s.v+=a*dt;s.x+=s.v*dt}
function motionAfter(sec,fn){if(reduceMotion||sec<=0){fn();return}motionTimers.push({t:sec,fn});ensureMotion()}
function ensureMotion(){if(motionLoop)return;motionLoop=true;motionLast=performance.now();requestAnimationFrame(motionFrame)}
function motionFrame(now){
 const dt=Math.min((now-motionLast)/1000,1/30);motionLast=now;
 for(let i=motionTimers.length-1;i>=0;i--){const t=motionTimers[i];if((t.t-=dt)<=0){motionTimers.splice(i,1);t.fn()}}
 for(let i=motionComps.length-1;i>=0;i--){const c=motionComps[i];if(c.dead||(c.row&&!c.row.isConnected))motionComps.splice(i,1)}
 const list=motionComps.slice();
 const sub=reduceMotion?1:4;
 for(let k=0;k<sub;k++)list.forEach(c=>{if(!c.dead)c.frame(dt/sub)});
 list.forEach(c=>{if(!c.dead&&c.render)c.render()});
 if(motionComps.some(c=>!c.dead)||motionTimers.length)requestAnimationFrame(motionFrame);else motionLoop=false;
}
function registerMotion(c){motionComps.push(c);ensureMotion()}
function streamPieces(text){
 const raw=String(text);
 const chars=[...raw];
 const pieces=[];
 const isCjk=ch=>/[\u3400-\u9fff]/.test(ch);
 const isSpace=ch=>/\s/.test(ch);
 if(!chars.some(isSpace)){
  for(let i=0;i<chars.length;i+=2)pieces.push({text:chars.slice(i,i+2).join(''),gap:''});
  return pieces.length?pieces:[{text:raw,gap:''}];
 }
 let i=0;
 while(i<chars.length){
  if(isSpace(chars[i])){i++;continue}
  if(isCjk(chars[i])){
   let chunk=chars[i++];
   if(i<chars.length&&isCjk(chars[i]))chunk+=chars[i++];
   while(i<chars.length&&!isSpace(chars[i])&&!isCjk(chars[i])&&!/[A-Za-z0-9]/.test(chars[i]))chunk+=chars[i++];
   let gap='';
   while(i<chars.length&&isSpace(chars[i]))gap+=chars[i++];
   pieces.push({text:chunk,gap});
  }else{
   let word='';
   while(i<chars.length&&!isSpace(chars[i])&&!isCjk(chars[i]))word+=chars[i++];
   let gap='';
   while(i<chars.length&&isSpace(chars[i]))gap+=chars[i++];
   pieces.push({text:word,gap});
  }
 }
 return pieces.length?pieces:[{text:raw,gap:''}];
}
function mountUserBubble(log,text,animate){
 const row=document.createElement('div');row.className='ask-row mine question';
 const bubble=document.createElement('div');bubble.className='bubble';bubble.textContent=text;
 row.append(bubble);log.append(row);log.scrollTop=log.scrollHeight;
 if(!animate||reduceMotion)return;
 bubble.style.opacity='0';bubble.style.transform='translateY(14px) scale(.92)';
 const meS=mkSpring(0,300,22);
 const comp={kind:'user',row,frame(dt){stepSpring(meS,dt)},render(){
  if(!row.isConnected)return;
  bubble.style.opacity=clamp(meS.x,0,1).toFixed(3);
  bubble.style.transform=`translateY(${((1-meS.x)*14).toFixed(2)}px) scale(${(.92+.08*meS.x).toFixed(4)})`;
  if(Math.abs(meS.x-1)<0.01&&Math.abs(meS.v)<0.02){bubble.style.opacity='';bubble.style.transform='';comp.dead=true}
 }};
 motionAfter(.15,()=>{if(row.isConnected)meS.t=1});
 registerMotion(comp);
}
function mountAiBubble(log,text,opts){
 const opening=!!opts.opening,gen=opts.gen||0;
 const row=document.createElement('div');row.className='ask-row';
 if(!opening)row.dataset.reply=String(gen);
 const bubble=document.createElement('div');bubble.className='bubble';
 row.append(bubble);log.append(row);
 const finish=()=>{row.dataset.done='1'};
 if(reduceMotion||opts.instant){bubble.textContent=text;if(!opening)finish();log.scrollTop=log.scrollHeight;return}
 bubble.classList.add('is-stream');if(opts.thinking===false)bubble.classList.add('without-thinking');
 const think=document.createElement('span');think.className='think-label';think.textContent='思考中';
 const body=document.createElement('p');body.className='stream-text';
 bubble.append(think,body);
 const pieces=streamPieces(text);
 const words=pieces.map(p=>{
  const el=document.createElement('span');el.className='wd';el.textContent=p.text;el.style.opacity='0';
  body.append(el);if(p.gap)body.append(document.createTextNode(p.gap));
  return {el,s:mkSpring(0,340,26),on:false};
 });
 // Match the final bubble's 80% of the available row, including narrow previews.
 const bubbleLimit=()=>row.clientWidth*.8;
 let maxBubble=bubbleLimit();
 bubble.style.width=maxBubble+'px';
 body.style.width='max-content';body.style.maxWidth=(maxBubble-32)+'px';
 const pillW=Math.max(32,think.offsetWidth+32);
 let contentW=Math.min(maxBubble,Math.max(pillW,body.offsetWidth+32));
 body.style.width=Math.max(1,contentW-32)+'px';body.style.maxWidth='none';
 const epoch=chatEpoch;
 const still=()=>row.isConnected&&epoch===chatEpoch;
 const aiS=mkSpring(0,300,22),W=mkSpring(pillW,260,26),H=mkSpring(40,260,26),T=mkSpring(1,300,30);
 bubble.style.width=pillW.toFixed(2)+'px';bubble.style.height='40px';bubble.style.opacity='0';bubble.style.transform='translateY(14px)';
 const appearAt=opening?0.04:0.75;
 motionAfter(appearAt,()=>{if(still())aiS.t=1});
 motionAfter(appearAt+(opts.thinking===false?0:1.35),()=>{
  if(!still())return;
  T.t=0;W.t=contentW;
  words.forEach((w,i)=>motionAfter(i*0.07,()=>{
   if(!still())return;
   w.on=true;w.s.t=1;
   H.t=body.offsetTop+w.el.offsetTop+w.el.offsetHeight+10;
   log.scrollTop=log.scrollHeight;
  }));
 });
 const comp={kind:opening?'opening':'reply',gen,row,frame(dt){
  if(!still())return;
  const nextLimit=bubbleLimit();
  if(Math.abs(nextLimit-maxBubble)>.5){
   maxBubble=nextLimit;body.style.width='max-content';body.style.maxWidth=Math.max(1,maxBubble-32)+'px';
   contentW=Math.min(maxBubble,Math.max(pillW,body.offsetWidth+32));body.style.width=Math.max(1,contentW-32)+'px';body.style.maxWidth='none';
   if(T.t===0)W.t=contentW;
   const last=words.filter(w=>w.on).at(-1);if(last)H.t=body.offsetTop+last.el.offsetTop+last.el.offsetHeight+10;
  }
  [aiS,W,H,T].forEach(s=>stepSpring(s,dt));
  words.forEach(w=>stepSpring(w.s,dt));
 },render(){
  if(!still())return;
  bubble.style.opacity=clamp(aiS.x,0,1).toFixed(3);
  bubble.style.transform=`translateY(${((1-aiS.x)*14).toFixed(2)}px)`;
  bubble.style.width=W.x.toFixed(2)+'px';
  bubble.style.height=Math.max(40,H.x).toFixed(2)+'px';
  think.style.opacity=clamp(T.x,0,1).toFixed(3);
  words.forEach(w=>{
   if(!w.on)return;
   const v=clamp(w.s.x,0,1.2);
   w.el.style.opacity=clamp(v,0,1).toFixed(3);
   w.el.style.transform=`translateY(${((1-w.s.x)*6).toFixed(2)}px)`;
   w.el.style.filter=v<.98?`blur(${((1-clamp(v,0,1))*4).toFixed(2)}px)`:'none';
  });
  const wordsDone=!words.length||words.every(w=>w.on&&Math.abs(w.s.x-1)<.02&&Math.abs(w.s.v)<.05);
  if(T.x<.05)think.setAttribute('aria-hidden','true');
  if(wordsDone&&Math.abs(W.x-W.t)<.6&&Math.abs(H.x-H.t)<.6&&T.x<.03&&Math.abs(aiS.x-1)<.02){
   // Completed bubbles remain fluid when the viewport or sidebar changes.
   bubble.textContent=text;bubble.classList.remove('is-stream');
   bubble.style.width='';bubble.style.height='';bubble.style.opacity='';bubble.style.transform='';
   if(!opening)finish();
   comp.dead=true;
  }
 }};
 registerMotion(comp);
}
 return {
  user(text){mountUserBubble(log,text,true)},
  reply(text,options={}){mountAiBubble(log,text,options)},
  reset(){chatEpoch++;motionComps.length=0;motionTimers.length=0;log.replaceChildren()}
 };
 }};
})();
