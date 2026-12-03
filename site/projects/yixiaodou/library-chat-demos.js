/* Local component previews: product geometry, SVG assets and chat presentation springs. */
(()=>{
 const icon=(name)=>YxdUI.icon(name,16);
 const chatCSS=`
 body{padding:16px}.demo{max-width:410px}
 .ask-card{height:242px;flex:none;background:#fff;border-radius:12px;position:relative;padding:28px 12px 12px;display:flex;flex-direction:column;gap:8px;overflow:hidden;transition:none}
 .ask-log{display:flex;flex-direction:column;gap:16px;width:100%;flex:1;min-height:0;overflow:auto;scrollbar-width:thin;scrollbar-color:#0002 transparent;opacity:1;transition:opacity 240ms ease-in-out}
 .ask-row{display:flex;align-items:flex-start;gap:12px;flex:none;min-width:0}.ask-row.mine{justify-content:flex-end}
 .bubble{width:fit-content;max-width:80%;background:#00000008;border-radius:12px;padding:10px 16px;font-size:14px;line-height:20px;font-weight:400;color:#000000e5;overflow-wrap:anywhere}
 .ask-row.mine .bubble{color:#000}.ask-row .bubble.is-stream{position:relative;overflow:hidden;max-width:100%;flex:none}
 .think-label{position:absolute;left:16px;top:10px;white-space:nowrap;font-weight:400;line-height:20px;background:linear-gradient(90deg,#00000066 20%,#000000e5 50%,#00000066 80%) 0 0/200% 100%;background-clip:text;-webkit-background-clip:text;color:transparent;animation:ask-shine 1.4s linear infinite}
 @keyframes ask-shine{to{background-position:-200% 0}}
 .stream-text{position:absolute;left:16px;top:10px;margin:0;font-size:14px;line-height:20px;font-weight:400;color:#000000e5}
 .stream-text .wd{display:inline-block;max-width:100%;white-space:pre-wrap;overflow-wrap:anywhere;will-change:transform,opacity,filter}
 .without-thinking .think-label{visibility:hidden}
 .ask-form{display:flex;align-items:center;position:relative;margin:0;flex:none;width:100%;height:42px;gap:8px;padding:8px 8px 8px 24px;border:1px solid #dfe1e5;border-radius:999px;background:#fff}
 .ask-form input{flex:1;min-width:0;width:100%;border:0;outline:0;background:transparent;padding:0;font-size:14px;line-height:20px;color:#000000e5}
 .ask-form input::placeholder{color:#0006}.ask-form:focus-within{border-color:#aaa}
 .ask-send,.dock-voice{width:24px;height:24px;padding:0;border:0;display:grid;place-items:center;flex:none;background:none}
 .ask-form svg{display:block;width:24px;height:24px}.ask-send:disabled{cursor:default}.ask-send:disabled circle{fill-opacity:.4}
 .chat-demo{height:288px;display:flex;flex-direction:column;justify-content:flex-end}.chat .ask-log{opacity:var(--chat-mix,1);transition:none}.chat.compact{gap:0}.chat.compact .ask-log{visibility:hidden;pointer-events:none}
 .chat-handle{cursor:row-resize;touch-action:none;position:absolute;top:8px;left:50%;translate:-50% 0;width:44px;height:12px;padding:0;border:0;background:none;border-radius:4px}
 .chat-handle:after{content:'';display:block;margin:auto;width:32px;height:2px;background:#0004;border-radius:2px}
 .is-resizing,.is-resizing *{cursor:row-resize!important;user-select:none!important}.chat-handle:hover:after,.is-dragging .chat-handle:after{background:#0009}.effect-demo{display:flex;flex-direction:column;gap:24px}.effect-demo .ask-card{height:188px;padding:24px 16px}.effect-demo .controls{margin:0}
 .effect-demo .ask-log{overflow:hidden}.effect-demo button{font-size:12px}
 @media(prefers-reduced-motion:reduce){.think-label{animation:none}}
 `;
 const scripts=['library-chat-runtime.js'];
 const greeting='有什么问题可以和我沟通哦～';
 const answer='先确认交付时间，再核对付款条件。';
 const effect=(id)=>`<div class="demo effect-demo ${id}-demo"><div class="ask-card"><div class="ask-log" aria-live="polite"></div></div><div class="controls"><button id="play" type="button">发送消息</button></div></div>`;
 YxdMotionDemos.register({
  chat:{scripts:[...scripts,'library-resize.js'],assets:{voice:'assets/workspace/I57-4353-57-4322.svg',send:'assets/workspace/57-4333.svg'},
   html:`<div class="demo chat-demo"><section class="ask-card chat"><div class="chat-handle" id="chat-resize" role="separator" tabindex="0" aria-label="拖动调整聊天高度" aria-orientation="horizontal"></div><div class="ask-log" aria-live="polite"></div><form class="ask-form"><input aria-label="提问" placeholder="有问题，直接问" autocomplete="off"><span class="dock-voice" aria-hidden="true">{{voice}}</span><button class="ask-send" type="submit" aria-label="发送" disabled>{{send}}</button></form></section></div>`,
   css:chatCSS,
   js:`const card=document.querySelector('.chat'),log=document.querySelector('.ask-log'),input=document.querySelector('input'),send=document.querySelector('[type=submit]'),handle=document.querySelector('#chat-resize'),motion=YxdChatMotion.create(log);motion.reply('${greeting}',{opening:true,instant:true});const resize=YxdPreviewResize.create({element:card,handle,min:82,max:288,initial:242,direction:-1,onResize(height){card.classList.toggle('compact',height<=82.5);card.style.setProperty('--chat-mix',Math.min(1,(height-82)/60));log.inert=height<110}});let composing=false;input.oncompositionstart=()=>composing=true;input.oncompositionend=()=>composing=false;input.addEventListener('input',()=>send.disabled=!input.value.trim());document.querySelector('form').onsubmit=e=>{e.preventDefault();if(composing||!input.value.trim())return;if(resize.height<=142)resize.animate(242);motion.user(input.value.trim());input.value='';send.disabled=true;motion.reply('${answer}');input.focus()};new ResizeObserver(()=>log.scrollTop=log.scrollHeight).observe(log);`
  },
  bubble:{scripts,html:effect('bubble'),css:chatCSS,js:`const motion=YxdChatMotion.create(document.querySelector('.ask-log'));function play(){motion.reset();motion.user('帮我整理本次会议的要点');motion.reply('${answer}')}document.querySelector('#play').onclick=play;play();`}
 });
})();
