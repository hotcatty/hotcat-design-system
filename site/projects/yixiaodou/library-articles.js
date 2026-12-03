/* Focused, noninteractive illustrations for documentation. No product runtime. */
(() => {
 const icon=(name,size=20)=>YxdUI.icon(name,size);
 const pill=(label,on=false)=>`<span class="spec-pill ${on?'is-on':''}">${label}</span>`;
 const button=(label,on=false,disabled=false)=>`<span class="ui-button ui-button--capsule ui-button--${Array.from(label).length===2?'short':'long'} ui-button--${on?'primary':'secondary'} ${disabled?'spec-disabled':''}"><span class="ui-button__label">${label}</span></span>`;
 const skeleton=()=>'<div class="spec-skeleton" aria-hidden="true"><i></i><i></i><i></i></div>';
 const row=(label,value)=>`<div class="spec-line"><span>${label}</span><strong>${value}</strong></div>`;
 const figure=(body,label)=>`<figure class="doc-figure"><div class="doc-static" role="img" aria-label="${label}">${body.replace(/<img /g,'<img loading="lazy" ')}</div></figure>`;
 const loginDialog=()=>{
  const bone=width=>`<i class="spec-login-bone" style="--bone-width:${width}px"></i>`;
  const template=document.createElement('template');
  template.innerHTML=YxdAuthView.render({channel:'email'});
  const dialog=template.content.querySelector('.auth-dialog');
  dialog.classList.add('spec-login');dialog.inert=true;
  ['role','aria-modal','aria-labelledby','tabindex'].forEach(name=>dialog.removeAttribute(name));
  dialog.setAttribute('aria-hidden','true');
  dialog.querySelector('.auth-heading img').remove();
  dialog.querySelector('.auth-feedback').remove();
  dialog.querySelector('.auth-channels').innerHTML=`<span class="spec-login-tab">${bone(64)}</span><span class="spec-login-tab">${bone(64)}</span>`;
  dialog.querySelectorAll('.ui-field').forEach((field,index)=>field.innerHTML=bone(index?96:156));
  dialog.querySelector('.auth-validation-row').innerHTML=bone(84)+bone(48);
  dialog.querySelector('.auth-or').innerHTML=bone(84);
  dialog.querySelector('.auth-feishu').innerHTML=bone(136);
  dialog.querySelector('.auth-switch').innerHTML=bone(132);
  dialog.querySelectorAll('button').forEach(button=>{
   const span=document.createElement('span');
   span.className=button.className;span.innerHTML=button.innerHTML;span.hidden=button.hidden;
   if(button.hasAttribute('aria-selected'))span.setAttribute('aria-selected',button.getAttribute('aria-selected'));
   button.replaceWith(span);
  });
  return figure(dialog.outerHTML,'登录弹窗的标题、关闭按钮、分组间距与等宽长按钮');
 };
 const empty=(text,action='')=>`<div class="spec-empty"><p>${text}</p>${action?pill(action):''}</div>`;
 const dialog=()=>'<div class="spec-dialog"><h3>结束录音？</h3><p>结束后将生成会议纪要。</p><div class="spec-actions">'+pill('取消')+pill('结束录音',true)+'</div></div>';
 const tab=(labels,variant='pill')=>`<div class="spec-tabs spec-tabs--${variant}">${labels.map((label,i)=>variant!=='filter'?`<span class="ui-document-tab" aria-pressed="${i===0}">${label}</span>`:`<span class="${i===0?'is-on':''}">${label}</span>`).join('')}</div>`;
 const waveform='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7FA84E" stroke-width="2" stroke-linecap="round"><path d="M2 11v2m4-6v10m5-15v20m5-16v12m4-10v6m3-3v0"/></svg>';
 const recorder=()=>`<div class="spec-recorder"><span>${waveform}<b>08:52</b></span><span>${icon('pause',24)}<span class="spec-stop"><i></i></span>${icon('mic',24)}</span><span>中文</span></div>`;
 const views={
  typography:()=>figure('<div class="spec-type-scale">'+[['18px · Medium','登录议小豆',18,500],['16px · Medium','手机登录',16,500],['14px · Regular','请输入手机号',14,400],['12px · Regular','辅助信息',12,400]].map(([size,text,font,weight])=>`<div><span>${size}</span><strong style="font-size:${font}px;font-weight:${weight}">${text}</strong></div>`).join('')+'</div>','18、16、14、12px 四级文字'),
  neutral:()=>figure('<div class="spec-colors">'+[['90','正文'],['60','次级正文'],['40','辅助信息'],['30','占位'],['12','边框'],['white','表面']].map(([k,t])=>`<div><i style="background:var(--yxd-${k==='white'?'white':'black-'+k})"></i><strong>${k==='white'?'白色':k+'% 黑'}</strong><span>${t}</span></div>`).join('')+'</div>','中性色六个层级'),
  spacingScale:()=>figure('<div class="spec-space-scale">'+[6,8,10,12,16,18,24,28,32,44,48].map(n=>`<div><span>${n}px</span><i style="width:${n}px"></i></div>`).join('')+'</div>','6 至 48px 间距刻度'),
  radiusScale:()=>figure('<div class="spec-radius-scale">'+[[10,'输入框'],[12,'会中内容'],[20,'登录弹窗'],[32,'任务弹窗'],[999,'胶囊']].map(([n,t])=>`<div><i style="border-radius:${n}px"></i><strong>${n===999?'半圆端头':n+'px'}</strong><span>${t}</span></div>`).join('')+'</div>','输入框10px、会中12px、登录20px、任务32px和胶囊圆角'),
  iconScale:()=>figure('<div class="spec-icon-scale">'+[[24,1.75],[20,1.5],[16,1]].map(([n,w])=>`<div>${icon('eye',n)}<strong>${n}px</strong><span>${w}px 线宽</span></div>`).join('')+'</div>','24px、20px、16px 图标与各自线宽'),
  projectIcons:()=>figure('<div class="spec-project-icons"><div><img src="assets/project-icons/folder-green-20.svg" width="20" height="20" alt=""><span>#A0C261 / #D3EDBD</span></div><div><img src="assets/project-icons/audio-wave-green-24-static.svg" width="24" height="24" alt=""><span>#7FA84E</span></div></div>','绿色文件夹与音纹'),
  layout:()=>figure('<div class="spec-workspace"><div class="spec-workspace-heading"><strong>年度框架</strong><span>09:00</span></div><div class="spec-workspace-columns"><div>'+tab(['材料汇总','会议记录'])+skeleton()+skeleton()+'</div><div>'+tab(['提示','脑图','要点'],'text')+skeleton()+'<div class="spec-workspace-chat">'+skeleton()+'</div></div></div></div>','共用标题栏与顶部对齐的双栏'),
  cueWidths:()=>figure('<div class="spec-cue-widths"><div><span class="spec-cue-size">≥640px</span><div class="spec-cue-columns"><span><b class="spec-risk">风险</b>核对付款条件</span><span>确认付款节点后，再调整报价</span></div></div><div><span class="spec-cue-size">&lt;640px</span><div class="spec-cue-narrow"><b class="spec-risk">风险</b>核对付款条件</div></div></div>','宽提示栏标题和描述均分，窄提示栏只显示标题'),
  split:()=>figure('<div class="spec-split"><div><h3>会议纪要</h3>'+skeleton()+'</div><i></i><div><h3>会议记录</h3>'+skeleton()+'</div></div>','纪要和记录之间的可调整分隔条'),
  loginDialog,

  entry:()=>figure('<div class="spec-pair"><div><small>入口 · 去哪里</small><div class="spec-nav-entry">'+icon('chevron-right')+'<span>会议记录</span></div></div><div><small>动作 · 做什么</small>'+pill('下载会议纪要',true)+'</div></div>','入口是会议记录，操作是下载会议纪要'),
  concise:()=>figure('<div class="spec-compare"><div><small>省去重复确认</small><p class="spec-avoid">是否确定要结束录音？</p></div><div><small>直接问动作</small><p>结束录音？</p></div></div>','问句从是否确定要结束录音精简为结束录音'),
  terminology:()=>figure(row('会议记录','按时间排列的发言')+row('会议纪要','会后整理的内容'),'会议记录与会议纪要的含义'),
  confirm:()=>figure(dialog(),'结束录音确认弹窗：取消或结束录音'),
  cancel:()=>figure('<div class="spec-flow"><span>录音已暂停</span><span>→</span><span>取消结束</span><span>→</span><strong>仍为暂停</strong></div>','取消结束录音后仍保持暂停'),
  error:()=>figure('<div class="spec-toast">无法读取麦克风，请检查浏览器权限</div>','Toast：无法读取麦克风，请检查浏览器权限'),
  result:()=>figure('<div class="spec-pair"><div><small>操作</small>'+pill('发送',true)+'</div><div><small>结果</small><span class="spec-done">'+icon('check',16)+' 已发送</span></div></div>','发送是操作，已发送是结果'),
  states:()=>figure('<div class="spec-state-grid"><div><small>无数据</small><p>暂无会议记录</p></div><div><small>无匹配</small><p>未找到相关记录</p></div><div><small>加载中</small><p>正在加载会议记录</p></div><div><small>请求失败</small><p>会议记录加载失败</p></div></div>','四种不同状态使用四种对应文案'),
  punctuation:()=>figure('<div class="spec-type-sample">结束录音<span class="spec-accent">？</span></div>','确认问题使用中文问号'),
  numbers:()=>figure('<div class="spec-trio"><div><small>录音时长</small><p>08:52</p></div><div><small>文件大小</small><p>3.5 MB</p></div><div><small>小文件大小</small><p>73 KB</p></div></div>','时长08:52，文件大小3.5 MB与73 KB'),
  formats:()=>figure('<div class="spec-formats"><span>格式</span><span>扩展名</span><span>文件名</span><strong>MD</strong><strong>.md</strong><strong>README.md</strong><strong>Word</strong><strong>.docx</strong><strong>会议纪要.docx</strong></div>','MD 的扩展名是 .md，Word 的扩展名是 .docx'),
  sidebar:()=>figure('<div class="spec-sidebar"><span>首页</span><span class="is-on">会议记录</span><span>记忆</span><div class="spec-project"><img src="assets/project-icons/folder-green-20.svg" alt="" width="20" height="20"> 年度框架</div><span class="spec-child">洽谈记录</span><span class="spec-child">会议纪要</span></div>','侧栏导航和分层的项目文件'),
  documents:()=>figure(tab(['材料汇总','会议记录']),'材料汇总与会议记录两个文档Tab'),
  analysis:()=>figure(tab(['提示','脑图','要点'],'text'),'分析Tab：提示、脑图、要点'),
  filters:()=>figure(tab(['全部','分歧','风险','潜台词','机会'],'filter'),'筛选Tab：全部、分歧、风险、潜台词、机会'),
  recorder:()=>figure(recorder(),'录音工具栏：时长、暂停、结束、麦克风与语言'),
  buttons:()=>figure('<div class="spec-actions">'+button('登录',true)+button('准备会议')+button('准备会议',true,true)+'</div>','主要、次要和禁用按钮'),
  input:()=>figure('<div class="spec-field"><span>项目名称</span><span class="spec-input">填写项目名称</span><small>0/15</small></div>','项目名称输入框与字数上限'),
  avatar:()=>figure('<div class="spec-people"><span><img src="assets/avatar.png" width="28" height="28" alt="">议小豆</span><span><img src="assets/speaker-1-pixel.png" width="28" height="28" alt="">林晓</span></div>','头像与姓名共同表达身份'),
  tags:()=>figure('<div class="spec-tags"><span class="risk">风险</span><span class="difference">分歧</span><span class="subtext">潜台词</span><span class="opportunity">机会</span></div>','四类提示标签，颜色与分类文字同时存在'),
  record:()=>figure('<div class="spec-record"><div><h3>年度框架 · 会议纪要</h3>'+skeleton()+'<small>08:52 · 12-01 09:00</small></div><div class="spec-paper">纪要'+skeleton()+'</div></div>','会议记录卡片：标题、摘要骨架和文档缩略图'),
  selection:()=>figure('<div class="spec-device">'+row('内置麦克风','✓')+row('耳机麦克风','')+'</div>','麦克风设备单选'),
  smallDialog:()=>figure('<div class="spec-move ui-dialog--small"><div class="dialog-heading"><h3>移动到</h3><span class="dialog-close">'+icon('x',20)+'</span></div><div class="ui-dialog-body spec-move-body"><div><img src="assets/project-icons/folder-green-20.svg" width="20" height="20" alt="">'+skeleton()+'</div><div class="is-selected"><img src="assets/project-icons/folder-green-20.svg" width="20" height="20" alt="">'+skeleton()+'</div><div><img src="assets/project-icons/folder-green-20.svg" width="20" height="20" alt="">'+skeleton()+'</div></div><div class="ui-dialog-actions">'+button('移动到此',true)+'</div></div>','小弹窗：上左右24px、底部16px，标题到内容28px，内容到按钮44px'),
  task:()=>figure('<div class="spec-task ui-dialog--small"><div class="dialog-heading"><h3>新建谈判</h3><span class="dialog-close">'+icon('x',20)+'</span></div><div class="ui-dialog-body"><div class="spec-input">项目名称</div>'+skeleton()+'</div><div class="ui-dialog-actions">'+button('准备会议',true)+'</div></div>','新建谈判弹窗的标题、内容与右对齐操作'),
  popover:()=>figure('<div class="spec-popover"><small>风险</small><h3>核对付款条件</h3>'+skeleton()+'<span class="spec-link">查看原话 · 06:54</span></div>','局部浮层：标题、说明骨架与原话入口'),
  reading:()=>figure('<div class="spec-reading"><div><h3>会议纪要</h3>'+skeleton()+skeleton()+'</div><div><h3>会议记录</h3>'+skeleton()+skeleton()+'</div></div>','纪要与会议记录并排阅读'),
  waiting:()=>figure('<div class="spec-waiting"><i></i> 正在整理会议纪要</div>','不确定等待状态：正在整理会议纪要'),
  chat:()=>figure('<div class="spec-chat"><span>帮我总结一下会议</span>'+skeleton()+'<div class="spec-input">有问题，直接问</div></div>','局部聊天区域：问题、回复骨架和输入框'),
  identity:()=>figure('<div class="spec-identity"><strong>林晓</strong><span>销售经理 · 我方</span></div>','发言人补充身份后显示职位和立场'),
  meeting:()=>figure('<div class="spec-reading"><div>'+tab(['材料汇总','会议记录'])+skeleton()+skeleton()+'</div><div>'+tab(['提示','脑图','要点'],'text')+skeleton()+skeleton()+'</div></div>','会中左右分栏及其文档与分析内容'),
  width:()=>figure('<div class="spec-sizes"><div>宽屏</div><div>普通窗口</div><div>窄屏</div></div>','同一界面随可用宽度重排'),
  cue:()=>figure('<div class="spec-cue"><span class="spec-tags"><span class="risk">风险</span></span><strong>核对付款条件</strong></div>'+skeleton(),'提示标题与内容骨架'),
  focus:()=>figure('<span class="spec-focus">'+icon('search',20)+'</span>','搜索按钮的可见键盘焦点'),
  type:()=>figure('<div class="spec-type-sample">会议记录 <span>Meeting 08:52</span></div>','中文、英文与数字的字体搭配'),
  translation:()=>figure('<div class="spec-translation"><h3>林晓 <small>00:14</small></h3><p>我们下周再确认交期。</p><p>We’ll confirm the delivery date next week.</p></div>','同一条发言的原文和译文'),
  spacing:()=>figure('<div class="spec-spacing"><span>32px</span><div>20px 圆角</div><span>32px</span></div>','间距32px与圆角20px分别设置')
 };
 const routes={foundations:['typography','type','neutral','tags','spacingScale','radiusScale','iconScale','projectIcons'],workspace:['layout','reading','cueWidths','chat','split'],writing:[null,'entry','concise',null,null,'terminology','confirm','cancel','error','result','states','punctuation','numbers','formats',null,null,null],navigation:['sidebar','documents','analysis','filters','recorder'],elements:['buttons','input','avatar','tags','record','selection'],containers:['smallDialog','task','loginDialog','popover','selection','reading',null],feedback:['error','recorder','waiting','confirm',null],patterns:['task','meeting','chat','identity','reading','cue'],adaptation:['width','width','cue','focus',null,null],localization:['type','translation',null,null,null],decisions:['confirm',null,'popover','spacing',null]};
 window.YxdLibraryArticles={routes,render(section,index){const id=routes[section]?.[index];return id?views[id]():''},empty(text,action){return figure(empty(text,action),text)},figure,views};
})();
