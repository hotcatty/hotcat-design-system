import fs from 'node:fs';
import vm from 'node:vm';

export function makeArticles(site, projects, values, references) {
  const ctx={window:{}};
  vm.runInNewContext(fs.readFileSync(new URL('projects/yixiaodou/library-content.js',site),'utf8'),ctx);
  vm.runInNewContext(fs.readFileSync(new URL('projects/yixiaodou/library-articles.js',site),'utf8'),ctx);
  const native=ctx.window.YxdLibraryContent, routes=ctx.window.YxdLibraryArticles.routes;
  const figure=(section,index,view)=>({src:`projects/yixiaodou/figure.html?${view?'view='+view:'section='+section+'&index='+index}`,static:true,files:['projects/yixiaodou/library-articles.js','projects/yixiaodou/library-articles.css','projects/yixiaodou/ui-system.css']});
  const articles=[];
  const add=(project,id,title,intro,sections,extra={})=>articles.push({project,id,title,intro,sections,...extra});
  const fromEntry=e=>({id:e.id,title:e.title,paragraphs:[...new Set([e.summary,...e.rules])],tokens:e.tokens,states:e.states,usage:e.usage,source:e.source,figure:{src:e.native?e.codeFiles.find(f=>f.includes('/demos/')):e.demo+(e.demo.includes('?')?'&':'?')+'figure=1',files:e.codeFiles||[e.demo]}});
  const yxd=projects.find(p=>p.id==='yixiaodou');
  add('yixiaodou','overview','议小豆设计规范','围绕一场会议，把会前准备、会中记录与会后整理放在连续的工作空间里。这里记录议小豆的视觉、文案、组件与交互判断。',[
    {id:'workspace',title:'围绕当前会议展开',paragraphs:['材料与会议记录在左侧，提示、脑图、要点和对话在右侧。共享标题、对齐关系与稳定的工具栏，让用户处理信息时保留会议上下文。'],figure:figure(null,null,'layout'),caption:'工作区结构 · 使用议小豆组件绘制'},
    {id:'language',title:'从文字到状态，保持同一种表达',paragraphs:['入口说明这里有什么，按钮说明点击后会做什么。空状态、等待和失败各有自己的文案；暂停、静音等持续状态直接显示在对象上。'],figure:figure(null,null,'states'),caption:'同一内容区域的四种状态'},
    {id:'chapters',title:'阅读规范',paragraphs:['从视觉基础与文案开始，再查看任务中实际使用的导航、组件、容器和状态。业务内的交互示例随对应规范保留。'],chapterIndex:true},
    {id:'basis',title:'使用依据',paragraphs:['规范以现有议小豆 UI Kit 的内容与组件为依据。示例直接使用项目样式和本地字体；涉及登录、生成或录音的操作只演示界面状态。'],links:[{label:'查看原始 UI Kit',url:'projects/yixiaodou/ui-kit.html'},{label:'查看项目源文件',url:'https://github.com/hotcatty/hotcat-design-system/tree/main/site/projects/yixiaodou'}]}
  ]);
  const nativeOrder=['foundations','writing','navigation','elements','containers','workspace','feedback','patterns','adaptation','localization','decisions'];
  for(const id of nativeOrder){const s=native.sections.find(s=>s.id===id);add('yixiaodou',id,s.title,s.intro,s.groups.map((g,i)=>({id:`${id}-${i+1}`,title:g[0],paragraphs:[g[1]],example:g[2],status:g[3],figure:routes[id]?.[i]?figure(id,i):undefined,caption:g[2]||g[0]})));}
  const empty=native.emptyStates;
  add('yixiaodou','empty-states',empty.title,empty.intro,empty.rules.map((g,i)=>({id:`empty-rule-${i+1}`,title:g[0],paragraphs:[g[2]],note:g[1],figure:[0,5].includes(i)?figure(null,null,i===0?'empty':'states'):undefined,caption:i===0?'暂无会议记录，开始一场会议':'无数据、无匹配、等待与失败分别表达'})).concat(yxd.entries.filter(e=>/^empty-states-\d$/.test(e.id)).map(e=>({id:e.id,title:e.title,paragraphs:e.rules}))));
  add('yixiaodou','motion','交互与状态','把操作前后发生的变化放在一起看。输入、切换、收起与展开都应保持对象连续，反馈出现在用户操作的位置。',yxd.entries.filter(e=>e.id.startsWith('motion-')).map(fromEntry));
  const groups={
    sousuo:[['foundations','视觉与搜索入口','从搜索意图开始，在紧凑侧栏中收集并组织素材。',['foundations','gate']],['content','分区、素材与整理','素材先保留原有上下文，再按分区展开、编辑与整理。',['tabs','cards','organize']],['feedback','历史、设置与反馈','记录可恢复的操作边界，让删除、频道控制与偏离提示各有明确的状态。',['history','settings','collect-focus']]],
    maoting:[['foundations','视觉与布局','用黑色舞台承托白色工作卡片，保持输入和结果的阅读层次。',['stage','type-color']],['tasks','输入与转录任务','粘贴链接、等待处理，再阅读结果。任务进度和异常跟随当前步骤出现。',['navigation','input','button','task-steps','collapse']],['reading','历史与文稿阅读','历史、逐字稿、导出与音频都围绕已有内容展开。',['history','menu','transcript','export','audio']],['feedback','登录、反馈与更新','按环境提供可执行的登录路径；即时反馈与持续状态各司其职。',['login','toast','modal','update']]]
  };
  for(const [pid,chapters] of Object.entries(groups)){const p=projects.find(p=>p.id===pid);for(const [id,title,intro,ids] of chapters)add(pid,id,title,intro,ids.map(id=>fromEntry(p.entries.find(e=>e.id===id))),{source:p.source});}
  const v=values.pages.find(p=>p.id==='values');
  const valueFigures=['entry','confirm','recorder','cancel','states','buttons'];
  add('common','values','设计价值观','用真实的设计判断解释我们在意什么，也为下一次取舍提供依据。',v.sections.map((s,i)=>({id:'value-'+(i+1),title:s.title,paragraphs:s.paragraphs,bullets:s.bullets,decisions:s.table.rows,figure:figure(null,null,valueFigures[i]),caption:'议小豆 · '+s.title})));
  add('common','references','参考资料','规范的结构、内容与案例来源。',[
    {id:'sources',title:'项目依据',paragraphs:['议小豆沿用现有设计资源库；搜索即笔记、猫听依据已整理的项目样式与代码。文中保留源文件与适用边界，方便回到实现核对。'],links:projects.map(p=>({label:p.title+' · 源码依据',url:'https://github.com/hotcatty/hotcat-design-system/blob/main/site/catalog/'+p.id+'.json'}))},
    {id:'reading',title:'设计参考',references}
  ]);
  return {version:'3.0',date:'2026-12-09',projects:[{id:'yixiaodou',title:'议小豆'},{id:'sousuo',title:'搜索即笔记'},{id:'maoting',title:'猫听'}],articles,interactions:JSON.parse(fs.readFileSync(new URL('interactions.json',site),'utf8'))};
}
