/* Four approved editorial directions; bounded third-day material reuse. */
QUESTIONS.martin={label:'找青年队教练马丁，聊聊培训和带队的事。',on:'training-invite',when:'dispatch',first:2,last:2,unlock:'burger',text:'马丁说培训的安排正在协调，随后聊起第一次带队踢客场：“我们输了七个。回来的车上没人说话，我准备了一路，想给他们讲讲怎么面对失败。后来后排有人问，输了是不是就不去吃汉堡了。我说照去，车里马上就热闹了。”记者问他后来讲了多久。他说大概五分钟，没说原来准备讲多久。伊内斯：“这段我也记下来了。今天如果放不下，可以留着。”'};
function scarcityStories(s){
 const items=[],make=(id,title,summary,source,quote,options)=>({id,title,summary,source,quote,options,rivals:[]});
 if(s.day>=2)items.push(make('training-invite','青年队教练愿意聊聊培训安排','伊内斯约到了白塔青年队教练马丁。除了上课安排，也可以问问他平常怎样带队。','记者伊内斯','“他今天有空。要去的话，我把录音机带上。”',[]));
 if(known(s,'martin'))items.push(make('burger','留稿：输了七个，汉堡照吃','采访排课之外，马丁讲起第一次带队的客场经历。录音已经拿到，可以整理成一篇人物小稿。','马丁 · 白塔青年队教练', '“我说汉堡照吃，车里马上就热闹了。”',[
 article('burger-feature','就写输了七个之后，他们还惦记着汉堡。','输了七个，汉堡照吃','白塔青年队教练马丁第一次带队踢客场，球队输了七个球。回程时，他准备给队员讲讲怎样面对失败。\n后排有人先问，输了是不是就不去吃汉堡了。\n马丁说照去，车里很快恢复了交谈。\n“后来还是讲了比赛，大概五分钟。”\n至于原来准备说多久，他不愿透露。','youth-feature',34,0,'interview') ]));
 if(s.day>=3){
 items.push(make('press-cancel','白塔取消今天的发布会','俱乐部表示没有需要补充的内容。接任人选将在确定后公布。','白塔新闻官','“有新消息会通知各位。”',[]));
 const reason=known(s,'reason');
 items.push(make('white-column','本报评论：白塔选帅','主帅离任已经公开。可以用已有采访或公告写评论，不需要等候选名单。','猫主编的稿签','评论依据手头材料，不是新的候选人消息。',[
 article('white-column','没人知道谁来，那我们先说说谁不合适。','白塔选帅，阵容计划应先于签约确定',reason?'白塔现任主帅表示，续约讨论期间，双方未能就阵容调整达成共识。俱乐部希望尽快引入年轻球员，他则主张保留几名主力。\n寻找继任者时，白塔需要先明确新教练将得到怎样的球队。如果培养年轻球员是既定方向，就应把相应的时间和成绩要求一起谈清楚。\n一份长期合同可以签上五年，俱乐部的耐心却未必会在合同里写明。':'白塔已宣布现任主帅将在赛季末离任，尚未公布接任人选。\n在比较候选人的履历之前，俱乐部不妨先确定新教练能参与哪些决定。选人、用人和成绩要求，总要有人负责协调。\n如果双方对这些安排各有理解，再长的合同也未必够用。','white-opinion',38,0,'meeting') ]));
 if(published(s,'white-guess')||published(s,'departure-link')||published(s,'response-push'))items.push(make('white-reheat','旧报：瓦尔与白塔的帅位','本报写过瓦尔与帅位的联系，俱乐部后来说明会面属于培训。目前没有新的候选名单，也没有新的接班消息。','本报合订本','这一篇使用旧材料重新提出问题，不新增采访。',[
 article('white-reheat','白塔还没公布人选，就再问一次瓦尔有没有机会。','白塔帅位仍空缺，瓦尔是否已经出局？','白塔尚未公布新帅人选。此前瓦尔的代表曾与俱乐部会面，新闻官解释会谈涉及教练培训。\n瓦尔是否可能进入选帅考虑，目前没有进一步消息。俱乐部也尚未说明候选名单。\n随着现任主帅离任时间临近，白塔仍需确定下赛季由谁带队。','white-reheat',50,0,'meeting') ]));
 items.push(make('white-advert','本报代拟：白塔招聘启事','用招聘栏的格式写一篇讽刺稿。启事标明本报代拟，俱乐部没有委托，也不会把它当成真的招聘广告。','猫主编的稿签','本报评论栏目，可占头条或小栏。',[
 article('white-advert','给白塔登个招聘启事。写明是本报代拟，别让人真去俱乐部报名。','皇家白塔主教练一名','《周一体育》招聘栏 · 本报代拟\n工作地点：白塔主场及其他指定地点。\n工作内容：训练、比赛、新闻发布会。\n任职要求：具备职业足球执教经验。\n其他条件：须与俱乐部就阵容计划达成共识。\n薪酬面议。\n本启事未经俱乐部委托，请勿向本报投递简历。','white-satire',42,0,'dugout') ]));
 }
 return items;
}
function scarcityNotice(s){if(s.day!==2||s.world.includes('quiet-warning'))return;s.world.push('quiet-warning');s.events.push({day:2,time:'午后',title:'明天来稿可能不多',text:'“明天没比赛，白塔的发布会也取消了。来稿估计不多。”'+(known(s,'martin')?'伊内斯把青年队的采访记录放在桌上：“这段可以留着，哪天写。”':''),delta:0})}
function scarcityMorning(s){if(s.day!==3||s.world.includes('quiet-morning'))return;s.world.push('quiet-morning');s.events.push({day:3,time:'09:10',title:'报摊来电',text:'“今天照旧留六十份？隔壁咖啡店昨天也拿了几份。”'+(known(s,'martin')?'伊内斯说昨天那段青年队采访还在。':'编辑部今天收到的新消息不多，可以翻翻旧材料。'),delta:0})}
function youthAudience(s){return hasTopic(s,'training')||published(s,'white-training')}
function whiteAudience(s){return hasTopic(s,'departure')||hasTopic(s,'white')||hasTopic(s,'response')}
function scarcityReaction(a,s,headline){
 const e=(title,text,delta,contact)=>({day:s.day,time:headline?'19:05':'19:35',title,text,delta:Math.round(delta*(headline?1.5:1)),key:a.key,article:a.title,...(contact?{contact}:{})});
 switch(a.key){
 case'burger-feature':return youthAudience(s)?e('青年队家长群转发了本报','有人认出了那趟客场，补充说门将当天吃了两份。几位家长订了报纸，希望以后能看到青年队比赛时间。',18):headline?e('报摊老板留了口信','“今天有人翻到这篇看了半天，笑完放回去了。你们要不要把购买方式也印大一点？”也有第一次看到本报的人买了一份。',3):e('人物小稿随报纸送出','这篇填上了小栏。今晚还没有收到专门谈它的来信。',0);
 case'white-column':return headline||whiteAudience(s)?e('《场边快报》记者发来消息','“你们谈的阵容计划，让我想到一个人。我想去问问。”对家附上了本报评论的剪报，一些读者顺着找到了原文。',12,'rival'):e('新闻官转发了这篇评论','新闻官把文章转给了同事，没有补充选帅消息。今晚暂时没有其他回应。',2);
 case'white-reheat':return e('瓦尔的话题又热了起来', '白塔球迷群开始讨论“是否已经出局”是不是意味着此前确实在名单上。有人为了看全文买了报纸。\n一位订户来信：“昨天培训，今天没出局。明天如果还没消息，是不是该写‘仍未排除’了？”'+(headline?'瓦尔的代表贝尔留下电话，愿意介绍他的执教计划。':'今晚没有收到经纪人的联系。'),headline?22:9,headline?'agent':null);
 case'white-advert':return headline?e('本报收到十一份简历','八份附有足球游戏存档截图，两份来自同一个人。还有一份写明持有教练资格证，询问是否接受兼职。\n其中一位应聘者卢卡斯曾带过地区青年队，愿意介绍球队平时怎样找教练。',16,'coach'):published(s,'river-satisfied')||published(s,'river-music')?e('咖啡店加订两份','老板把招聘启事贴在收银台旁边。有客人问这家报纸是不是每天都有。',10):e('招聘启事刊在小栏','本期已送到报摊。今晚没有收到简历，也没有俱乐部投诉。',0);
 default:return null;
 }
}
const CONTACTS={
 coach:{name:'卢卡斯 · 地区青年队教练',intro:'从本报招聘启事寄来的简历。教练资格证编号已经核对，曾带过地区青年队。',ask:'问问他，球队通常怎样找教练。',reply:'卢卡斯：“我们队上次没登广告，理事先问了认识的人。最后来面试的三个人，有两个以前就在队里干过。白塔那边怎么找，我不知道。”',lead:'地区球队的选帅渠道'},
 agent:{name:'贝尔 · 瓦尔的代表',intro:'本报再次刊登瓦尔猜测后，他主动留下了电话。',ask:'问他愿意介绍什么执教计划。',reply:'贝尔：“瓦尔愿意带一线队，也愿意做培训。他现在可以谈工作，不等于白塔已经给了主帅职位。要写他的想法，我可以安排一次采访。”',lead:'瓦尔愿意接受执教计划采访'},
 rival:{name:'《场边快报》记者奥托',intro:'引用本报的选帅评论后，奥托寄来消息，说这篇文章让他想起了一位可以采访的人。',ask:'问问他想到的那个人是谁。',reply:'奥托：“白塔以前有位球探，现在在地区联赛工作。我准备问他，技术部门定的名单，教练到底能改多少。还没问到，有消息再聊。”',lead:'白塔旧球探与选人权限'}
};
function registerContacts(s,events){for(const e of events)if(e.contact&&!s.contacts[e.contact])s.contacts[e.contact]={day:s.day,replied:false}}
function replyContact(s,id){if(!s.contacts[id]||s.contacts[id].replied||!CONTACTS[id])return false;s.contacts[id].replied=true;s.contacts[id].reply=CONTACTS[id].reply;return true}
