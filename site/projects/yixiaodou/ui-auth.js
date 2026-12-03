/* Shared presentation only. Requests/session state stay in web-auth.js. */
(() => {
  const {escape:esc,icon}=window.YxdUI;
  function field(name,label,{type='text',placeholder='',autocomplete='off',prefix=false,value='',max=254,required=true,eye=false}={}) {
    return `<label class="ui-field"><span class="ui-sr-only">${esc(label)}</span>${prefix?'<span class="ui-field__prefix" aria-hidden="true">+86</span>':''}<input name="${name}" aria-label="${esc(label)}" type="${type}" placeholder="${esc(placeholder)}" autocomplete="${autocomplete}" maxlength="${max}" value="${esc(value)}" ${required?'required':''} ${name==='code'?'inputmode="numeric"':''}>${eye?`<button type="button" class="ui-icon-button" data-password-toggle aria-label="显示密码" aria-pressed="false">${icon('eye-off',20)}</button>`:''}</label>`;
  }
  const closeButton=()=>`<button type="button" class="auth-close" data-auth-close aria-label="关闭弹窗" title="关闭">${icon('x',24)}</button>`;
  function render({view='login',channel='phone',step='identity',mode=channel==='email'?'password':'code',draft={}}={}) {
    if(view==='reset')return resetView({channel,step,draft});
    const reg=view==='register',phone=channel==='phone',passwordStep=reg&&step==='password';
    const activation=()=>field('activation','企业激活码',{placeholder:'输入企业激活码（选填）',required:false,max:20,value:draft.activation||''});
    const password=()=>field('password',reg?'设置密码':'密码',{type:'password',placeholder:reg?'请输入不小于8位数的字符':'请输入密码',autocomplete:reg?'new-password':'current-password',max:128,eye:true});
    const identity=()=>field('identifier',phone?'手机号':'邮箱',{type:phone?'tel':'email',prefix:phone,placeholder:phone?'请输入手机号':'请输入邮箱',autocomplete:'username',value:draft.identifier||''});
    const code=()=>`<div class="auth-code">${field('code','验证码',{placeholder:'验证码',autocomplete:'one-time-code',max:8,value:draft.code||''})}<button class="ui-button" type="button" data-auth-code>获取验证码</button></div>`;
    const tabs=passwordStep?'<h2 class="auth-step-title">设置密码</h2>':`<div class="auth-channels ui-tabs" role="tablist" aria-label="${reg?'注册':'登录'}方式">${[['phone','手机'],['email','邮箱']].map(([key,label])=>`<button type="button" class="ui-tab" role="tab" aria-selected="${key===channel}" data-auth-channel="${key}">${label}${reg?'注册':'登录'}</button>`).join('')}</div>`;
    const fields=passwordStep?`<div class="auth-fields">${password()}${field('confirmation','确认密码',{type:'password',placeholder:'再次输入',autocomplete:'new-password',max:128})}</div>${activation()}`:`<div class="auth-fields">${identity()}${!reg&&mode==='password'?password():code()}${!reg&&mode==='password'?'<div class="auth-validation-row"><p class="auth-field-error" id="auth-field-error" role="alert" aria-live="polite"></p><button type="button" class="ui-link auth-forgot" data-auth-forgot>忘记密码</button></div>':''}</div>${reg&&phone?activation():''}`;
    const label=passwordStep||reg&&phone?'注册':reg?'下一步':'登录';
    const footer=reg&&phone&&!passwordStep?'<p class="auth-switch">未注册手机号，验证后将自动登录</p>':`<p class="auth-switch">${reg?'已经有账号？':'还没有账号？'}<button type="button" class="ui-link" data-auth-view="${reg?'login':'register'}">${reg?'返回登录':'立即注册'}</button></p>`;
    return `<section class="auth-dialog ui-scope" role="dialog" aria-modal="true" aria-labelledby="auth-title" tabindex="-1" data-auth-step="${passwordStep?'password':view}" data-auth-mode="${mode}"><header class="auth-heading"><img src="assets/auth/53-1831.png" alt="" width="28" height="28"><h1 id="auth-title">${reg?'注册':'登录'}议小豆</h1>${closeButton()}</header><div class="auth-content">${tabs}<form id="web-auth-form" novalidate><div class="auth-field-group">${fields}</div><div class="auth-feedback" hidden><button type="button" class="ui-link" data-auth-password hidden>使用密码登录</button><button type="button" class="ui-link" data-auth-back hidden>修改验证码</button></div><div class="auth-actions"><div class="auth-providers"><button class="auth-submit ui-button ui-button--large ui-button--primary" type="submit">${label}</button>${!reg?'<span class="auth-or">更多登录方式</span><button class="auth-feishu ui-button ui-button--large" type="button" data-auth-feishu><img src="assets/auth/53-1860.svg" alt="" width="24" height="24">使用飞书账户登录</button>':''}</div>${footer}</div></form></div></section>`;
  }
  function resetView({channel='email',step='identity',draft={}}) {
    const phone=channel==='phone',done=step==='done',passwordStep=step==='password';
    const content=done?`<div class="auth-reset-result"><h2 class="auth-step-title">密码已重置</h2><p>请使用新密码登录。</p></div><button type="button" class="ui-button ui-button--large ui-button--primary" data-auth-return-login>返回登录</button>`:
      `<h2 class="auth-step-title">${passwordStep?'设置新密码':phone?'手机验证':'邮箱验证'}</h2><form id="web-auth-form" novalidate><div class="auth-fields">${passwordStep?
        field('password','新密码',{type:'password',placeholder:'请输入不小于8位数的字符',autocomplete:'new-password',max:128,eye:true})+field('confirmation','确认新密码',{type:'password',placeholder:'再次输入',autocomplete:'new-password',max:128,eye:true}):
        field('identifier',phone?'手机号':'邮箱',{type:phone?'tel':'email',prefix:phone,placeholder:phone?'请输入手机号':'请输入邮箱',autocomplete:'username',value:draft.identifier||''})+`<div class="auth-code">${field('code','验证码',{placeholder:'验证码',autocomplete:'one-time-code',max:8,value:draft.code||''})}<button class="ui-button" type="button" data-auth-code>获取验证码</button></div>`}
        ${passwordStep?'<button type="button" class="ui-link auth-reset-back" data-auth-back>修改'+(phone?'手机号':'邮箱')+'或验证码</button>':''}</div><div class="auth-actions"><button class="auth-submit ui-button ui-button--large ui-button--primary" type="submit">${passwordStep?'确认重置':'下一步'}</button><p class="auth-switch"><button type="button" class="ui-link" data-auth-return-login>返回登录</button></p></div></form>`;
    return `<section class="auth-dialog ui-scope" role="dialog" aria-modal="true" aria-labelledby="auth-title" tabindex="-1" data-auth-step="${passwordStep?'password':'reset'}" data-auth-mode="reset"><header class="auth-heading"><img src="assets/auth/53-1831.png" alt="" width="28" height="28"><h1 id="auth-title">找回密码</h1>${closeButton()}</header><div class="auth-content">${content}</div></section>`;
  }
  function clearFieldError(root) {
    const error=root.querySelector('.auth-field-error');if(error)error.textContent='';
    root.querySelectorAll('input[aria-describedby="auth-field-error"]').forEach(input=>{
      input.removeAttribute('aria-describedby');input.removeAttribute('aria-invalid');
      const field=input.closest('.ui-field');field.removeAttribute('aria-invalid');field.getAnimations().filter(a=>a.id==='auth-field-shake').forEach(a=>a.cancel());
    });
  }
  function showFieldError(root,name,message) {
    const error=root.querySelector('.auth-field-error'),input=root.querySelector(`[name="${name}"]`);
    if(!error||!input)return false;
    clearFieldError(root);error.textContent=message;
    input.setAttribute('aria-invalid','true');input.setAttribute('aria-describedby','auth-field-error');
    const field=input.closest('.ui-field');field.setAttribute('aria-invalid','true');
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)field.animate(
      [0,-3,3,-2,2,0].map(x=>({transform:`translateX(${x}px)`})),{id:'auth-field-shake',duration:320,easing:'ease-in-out'});
    return true;
  }
  const reducedMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
  function anchor(root){
    // Always measure the default phone login, independently of the current step.
    const probe=document.createElement('div');probe.className='auth-measure';probe.inert=true;probe.setAttribute('aria-hidden','true');probe.innerHTML=render({view:'login',channel:'phone'});root.append(probe);
    const height=probe.firstElementChild.getBoundingClientRect().height;probe.remove();
    root.style.setProperty('--auth-anchor',Math.max(innerWidth<=520?10:20,(innerHeight-height)/2)+'px');root.classList.add('auth-anchored');
  }
  function mount(root,state){
    let dialog=root.querySelector('.auth-dialog');
    const oldHeight=dialog?.getBoundingClientRect().height;
    const oldLine=dialog?.querySelector('.auth-tab-indicator')?.getBoundingClientRect();
    const oldBar=dialog?.querySelector('.auth-channels')?.getBoundingClientRect();
    const oldForm=dialog?.querySelector('#web-auth-form');
    const oldRect=oldForm?.getBoundingClientRect(),dialogRect=dialog?.getBoundingClientRect();
    dialog?.getAnimations().forEach(a=>a.cancel());
    const template=document.createElement('template');template.innerHTML=render(state);const next=template.content.firstElementChild;
    if(!dialog){dialog=next;root.append(dialog);anchor(root);}
    else{
      // Keep the shell and its top edge mounted while replacing presentation only.
      dialog.classList.remove('auth-transitioning');
      for(const attr of ['data-auth-step','data-auth-mode'])dialog.setAttribute(attr,next.getAttribute(attr));
      dialog.replaceChildren(...next.childNodes);
    }
    const targetHeight=dialog.getBoundingClientRect().height;
    const bar=dialog.querySelector('.auth-channels'),selected=bar?.querySelector('[aria-selected=true]');
    if(selected){
      const line=document.createElement('span');line.className='auth-tab-indicator';line.setAttribute('aria-hidden','true');bar.append(line);
      const rect=selected.getBoundingClientRect(),barRect=bar.getBoundingClientRect(),x=rect.left-barRect.left;
      line.style.width=rect.width+'px';line.style.transform=`translateX(${x}px)`;
      if(oldLine&&oldBar&&!reducedMotion())line.animate([{transform:`translateX(${oldLine.left-oldBar.left}px)`,width:oldLine.width+'px'},{transform:`translateX(${x}px)`,width:rect.width+'px'}],{duration:320,easing:'cubic-bezier(.4,0,.2,1)'});
    }
    if(oldHeight&&!reducedMotion()){
      dialog.classList.add('auth-transitioning');
      const size=dialog.animate([{height:oldHeight+'px'},{height:targetHeight+'px'}],{duration:320,easing:'cubic-bezier(.4,0,.2,1)'});
      size.onfinish=()=>dialog.classList.remove('auth-transitioning');
      if(oldForm&&oldRect){
        // The outgoing form is inert and removed after fading; never duplicate IDs or secrets.
        oldForm.className='auth-outgoing';oldForm.inert=true;oldForm.setAttribute('aria-hidden','true');
        for(const n of [oldForm,...oldForm.querySelectorAll('*')]){n.removeAttribute('id');n.removeAttribute('aria-label');for(const a of [...n.attributes])if(a.name.startsWith('data-'))n.removeAttribute(a.name);}
        oldForm.querySelectorAll('.ui-sr-only').forEach(n=>n.remove());
        oldForm.querySelectorAll('.auth-submit,.auth-feishu').forEach(n=>{n.style.width='100%';n.classList.remove('auth-submit','auth-feishu')});
        oldForm.querySelectorAll('input').forEach(n=>{if(n.type==='password'||['password','confirmation','code'].includes(n.name))n.value='';n.removeAttribute('name')});
        Object.assign(oldForm.style,{top:(oldRect.top-dialogRect.top+dialog.scrollTop)+'px',left:(oldRect.left-dialogRect.left)+'px',width:oldRect.width+'px'});dialog.append(oldForm);
        const fade=oldForm.animate([{opacity:1},{opacity:0}],{duration:140,fill:'forwards',easing:'ease-out'});fade.onfinish=()=>oldForm.remove();
      }
      const content=dialog.querySelector('#web-auth-form')||dialog.querySelector('.auth-reset-result');
      content?.animate([{opacity:0},{opacity:1}],{duration:240,delay:70,fill:'backwards',easing:'ease-in-out'});
    }
  }
  window.addEventListener('resize',()=>{const root=document.querySelector('.auth-overlay');if(root)anchor(root)});
  window.YxdAuthView={render,mount,field,showFieldError,clearFieldError};
})();
