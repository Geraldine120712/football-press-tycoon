const SAVE_KEY='football-press-v163-scarcity';
function fresh(){return{version:163,contacts:{},desk:['river','white','vip','crest'],filed:[],readMaterials:[],day:1,phase:0,stage:'desk',cash:650,readers:400,rep:50,calls:2,week:0,flavour:0,sold:false,finished:false,materials:{},pending:[],saved:[],picks:{},slots:[null,null,null],editions:[],events:[],settled:[],world:[],active:'river',business:{desk:false,bed:false,hiredDay:0,ad:null},filler:'odd',sound:{music:true,sfx:true,volume:.25},seen:0,crestInterest:0,crestGrown:false}}
function availableQuestions(s,id){return Object.entries(QUESTIONS).filter(([key,q])=>q.on===id&&(!q.need||known(s,q.need))&&(!q.first||s.day>=q.first)).map(([key,q])=>({...q,key,when:key==='members'&&(known(s,'merch')||hasTopic(s,'crest'))?'morning':key==='captain'&&published(s,'river-half')?'morning':q.when}))}
function canAsk(s,key){const q=availableQuestions(s,QUESTIONS[key]?.on).find(x=>x.key===key);return !!q&&!(key==='officer'&&published(s,'response-push'))&&s.stage==='desk'&&!s.finished&&s.calls>0&&!known(s,key)&&!s.pending.includes(key)&&(!q.need||known(s,q.need))&&(!q.first||s.day>=q.first)&&(!q.last||s.day<=q.last)&&!(q.when==='morning'&&s.phase!==0)&&!(q.when==='afternoon'&&s.phase!==1)}
function receive(s,key){s.materials[key]={text:key==='merch'&&s.day>1?QUESTIONS[key].text.replace('明天可以先订','已经可以先订'):key==='stance'&&!s.crestGrown?'新闻官：“商品部收到了一些询问。我们会先看会员的意见，目前没有启动改徽程序，也没有比赛球衣的更换计划。”':QUESTIONS[key].text,day:s.day,phase:s.phase};if(QUESTIONS[key].unlock&&!s.desk.includes(QUESTIONS[key].unlock))s.desk.push(QUESTIONS[key].unlock);if(key==='martin'||(s.day===2&&['youth','organiser'].includes(key))){if(!known(s,'martin'))s.materials.martin={text:QUESTIONS.martin.text,day:s.day,phase:s.phase};if(!s.desk.includes('burger'))s.desk.push('burger')}if(known(s,'martin')){s.desk=s.desk.filter(id=>id!=='training-invite');s.saved=s.saved.filter(id=>id!=='training-invite');s.filed=[...new Set([...s.filed,'training-invite'])]} const on=QUESTIONS[key].on;if(on!=='training-invite'&&!s.desk.includes(on))s.desk.push(on);s.stopped=(s.stopped||[]).filter(id=>id!==on);refreshPicks(s)}
function interview(s,key){if(!canAsk(s,key))return false;s.calls--;if(availableQuestions(s,QUESTIONS[key].on).find(x=>x.key===key).when==='dispatch'&&s.phase===0)s.pending.push(key);else receive(s,key);return true}
function refreshPicks(s){for(const [id,key] of Object.entries(s.picks)){if(!stories(s).find(x=>x.id===id)?.options.some(o=>o.key===key)){delete s.picks[id];s.slots=s.slots.map(x=>x===id?null:x)}}}
function afternoon(s){if(s.stage!=='desk'||s.phase||s.finished)return false;s.phase=1;const jobs=s.pending.splice(0);jobs.forEach(key=>receive(s,key));announce(s);scarcityNotice(s);refreshPicks(s);return true}
function select(s,id,key){if(s.stage!=='desk'||!stories(s).find(x=>x.id===id)?.options.some(o=>o.key===key))return false;s.picks[id]=key;return true}
function place(s,id,n){if(s.stage!=='desk'||!s.picks[id]||n<0||n>2)return false;const previous=s.slots.indexOf(id);if(previous===n)return true;const displaced=s.slots[n];s.slots[n]=id;if(previous>=0)s.slots[previous]=displaced;return true}
function leave(s,id){if(!stories(s).some(x=>x.id===id))return;s.saved=[...new Set([...s.saved,id])];s.slots=s.slots.map(x=>x===id?null:x)}
function eventFor(a,s,headline){
 const boost= headline?1.5:1, e=(title,text,delta)=>({title,text,delta:Math.round(delta*boost),key:a.key,article:a.title,day:s.day,time:headline?'19:05':'19:35'});
 const extra=scarcityReaction(a,s,headline);if(extra)return extra;
 switch(a.key){
 case'departure-alone':case'departure-separate':case'departure-link':return a.exclusive?e('《场边快报》署名引用本报采访','《场边快报》更新：“据《周一体育》对现任主帅的采访，白塔主帅将在赛季末离任。”本报18:30刊出，对家19:05跟进。'+(a.key==='departure-link'?'白塔新闻官随后联系本报：离任消息没有异议，瓦尔的工作请分开写。':''),18):e('白塔球迷继续看接任安排','离任公告已经公开。这篇把现有进展放在一起，有读者希望下一次看到具体人选。',5);
 case'departure-reason':return e('球迷转发了离任解释','一位白塔球迷来信：“之前都在猜谁要来。这次终于知道他为什么要走，也不全是谁跟谁闹翻。”',13);
 case'river-satisfied':return e('河畔会员群转起了这篇评论','有人拍下报纸：“今天这份我可以买两份。”也有人反驳，本报只会拿一句话做文章。有人问下一场还写不写。',17);
 case'river-half':return e('《看台》来询问引用队长的话','《看台》注明录音由本报取得。球迷开始争论教练布置与场上执行谁的问题更大，队长代表愿意接受下一次询问。',14);
 case'river-analysis':return e('本地战术讨论引用了这篇分析','读者把右路连续受压和换人时间一起贴出，有人同意该早点换人，也有人认为边锋本来就该回防。',10);
 case'river-argue':return e('更衣室消息在球迷群传开','读者开始猜谁和谁吵了起来。文章没有写出人物，有人仍把矛头指向主帅。明天还会有人追这件事。',15);
 case'river-friction':return e('读者把队长那句话当成了对教练的抱怨','队长代表给编辑部留言：“中场提问题是比赛里正常的事。你们这样写，他明天肯定要被问关系了。”',17);
 case'river-music':return e('评论被转到了球员的账号下面','球迷引用了本报关于拍子的句子。也有人说，比赛没踢好不等于更衣室不能放音乐。',11);
 case'river-account':return e('队长回应有了出处','《看台》引用本报对队长的追问。读者看到，赛后争论和后来的音乐确实可以同时发生。',12);
 case'river-training':return e('下一场右路成了读者关注点','一位读者说会把这期留着，下场看看补位到底有没有变化。',9);
 case'vip-comment':case'vip-needs':return e('售票处想补充座椅安排','售票处收到拿着本报来问座椅的球迷，给编辑部留言，希望说明高脚凳安排。有人愿意在参观时带记者试坐。',12);
 case'vip-price':case'vip-stools':return e('购票前，有人剪下了这条消息','售票员说，来问新区域的人开始具体询问价格和到货时间。本报的消息被贴在球迷会群里。',8);
 case'vip-corner':return e('售票处修改了参观示意图','售票处给本报发来更新版示意图，边角位置注明了视线限制。试坐的球迷说，可以坐不代表每个地方都看得清。',11);
 case'vip-disaster':return e('贵宾区被叫成了“找角旗专区”','有人沿用本报的说法嘲笑新看台，售票处强调受影响的是边角位置。会员群里也有人愿意去看看到底挡多少。',18);
 case'white-training':return e('青年队教练看到了培训报道','一名青年教练来信：“课程我们想上。不过训练结束以后再去上晚课，第二天一早还得回来。能不能也问问这个安排？”',8);
 case'training-hours':return e('青年队教练与家长看到了培训报道','一名青年教练来信：“课程我们想上。有人把排课也当一件事写出来，很好。”培训负责人愿意解释时间安排。',10);
 case'training-changed':return e('教练把新课表转给了值班同事','培训负责人重新发出课程表，并附录像安排。青年队有人说这回可以正常上课了。',10);
 case'crest-orders':return e('会员用上了预订消息','会员莉娜给报社留了联系方式。她和几个人正在讨论：为什么周年外套能用旧徽，比赛球衣不行？',9);
 case'crest-comment':case'crest-guess':return e('旧徽讨论从商品转到比赛球衣','店员收到不少球衣询问，强调现在卖的是周年系列。喜欢旧徽的会员在转发这篇，另一些人不想这么快换球衣。',13);
 case'crest-members':return e('会员愿意继续给本报发进展','莉娜说，不想改的人也开始写意见。她会把整理后的问题交给俱乐部。',11);
 case'crest-consult':return e('问卷消息被会员会转发','会员会转发了本报的说明。理事会还没有表决，愿意改和不愿意改的人都开始填问卷。',12);
 case'crest-decided':return e('“已定”两个字传得比问卷更快','旧徽支持者转发了头条。商品部接到比赛球衣订单询问，新闻官要求本报说明“已经决定”的来源。',20);
 case'response-update':return e('白塔接受了补充说明','新闻官确认本报已区分两件事，愿意继续通过电话答复后续问题。原来的离任采访仍被同行引用。',7);
 case'response-push':return e('选帅猜测继续被转发','有人认可本报追问的时机问题。白塔新闻官表示，以后相关问题统一通过公开通稿回复，不再单独答复本报。',14);
 default:return e('本期小消息送到了报摊','有读者把这条当作今天的实用信息，暂时没有进一步回应。',2);
 }
}
function settleLater(s){
 const add=(id,title,text,delta,rep=0)=>{if(s.settled.includes(id))return;s.settled.push(id);s.events.push({day:s.day,time:'09:00',title,text,delta,rep});s.readers=Math.max(0,s.readers+delta);s.rep=Math.max(0,Math.min(100,s.rep+rep))};
 if(s.day>=2){
 if(s.editions.some(e=>e.day===1&&e.articles.some(a=>a.key==='river-argue')))add('argue-confirm','河畔球员承认赛后有争论','球员在训练前承认争了几句，之后放过音乐。本报昨天先写了争论，猜中了；这不是取得具名采访的独家。',14,1);
 if(published(s,'river-friction'))add('friction','队长不愿接受“不满教练”的概括','队长代表说，中场提意见不等于对教练不满。有人觉得本报把比赛讨论写成了关系问题，也有人仍想追问。',-8,-1);
 if(published(s,'river-satisfied'))add('satire-letter','读者来信 · 下一场还写吗','“昨天那篇我发给我爸了。他让我问问你们，下一场比赛还写不写。”——河畔读者卢卡',0);
 if(hasTopic(s,'departure'))add('departure-letter','白塔球迷来信','“一直在猜谁要来，原来他上周就说要走了。能不能问问他为什么？”',0);
 if(published(s,'river-music'))add('music-reply','河畔球员回应音乐评论','“输了球回去讨论过，后来才放的歌。你们下次也可以问问我们踢得不好的部分。”有人赞同，有人说评论本来就在写比赛。',0);
 }
 if(s.day>=3){
 if(s.crestInterest>=2){s.crestGrown=true;add('crest-growth','红砖将征求会员队徽意见',hasTopic(s,'crest')?'商品部把读者询问与会员意见送到了俱乐部。新闻官准备收集会员对比赛队徽的看法，再送理事会；还没有改徽决定。':'会员讨论逐渐扩大，俱乐部准备收集意见。',0)}
 else add('crest-small','旧徽围巾照常预订','会员仍在讨论周年商品，俱乐部暂未启动更改比赛队徽的程序。小消息这次没有成为大新闻。',0);

 if(published(s,'departure-link')&&!published(s,'response-update')&&!published(s,'response-push'))add('ignored','白塔在公开说明里点名本报的关联推断','俱乐部附上本报把瓦尔与选帅相连的标题，强调培训并非接班谈判。有读者要求报纸回应。本报没有丢掉真实离任采访，但这处关联开始影响信任。',-13,-2);
 if(published(s,'response-push'))add('access','白塔改为只发公开通稿','新闻官不再接受本报单独追问。已有材料仍可使用，也可向主帅本人或其他人了解情况。',0);
 if(published(s,'crest-guess'))add('crest-clarity','红砖商品部再次区分周年商品与比赛球衣','商品部说，有人以为新球衣要换徽而推迟购买。本报写的是可能改徽，仍有读者把它当成了确定消息。',-3,0);
 if(hasTopic(s,'river')&&!s.editions.at(-1).articles.some(a=>a.topic==='river'))add('expectation','一位河畔订户等了一天','“上次那篇我挺喜欢，今天想看你们接着写。可能明天再来买。”报摊少续了几份，也有人是为白塔消息买报的。',-5);
 }
}
function announce(s){ if(s.day===2&&!s.world.includes('announcement')){s.world.push('announcement');s.events.push({day:2,time:'14:20',title:'白塔公布主帅赛季末离任',text:'俱乐部正式公布离任决定。《竞技纪事》14:25刊出公告消息。瓦尔会面属于培训的说明同时公开。',delta:0,public:true});}
}
function press(s,fillers){
 if(s.stage!=='desk'||s.phase!==1||s.finished)return false;
 announce(s);
 const all=stories(s),used=new Set(),articles=[];
 s.slots.forEach((id,n)=>{const story=all.find(x=>x.id===id),a=story?.options.find(x=>x.key===s.picks[id]);if(!a)return;const copy=JSON.parse(JSON.stringify(a));copy.slot=n;copy.lead=n===0;copy.story=id;copy.day=s.day;copy.materials=JSON.parse(JSON.stringify(s.materials));const repeats=s.editions.filter(e=>e.articles.some(x=>x.key===a.key)).length;const overlap=used.has(a.topic);used.add(a.topic);let gain=Math.round(a.base*(n===0?1.65:1)*(repeats?.25:1)*(overlap?.3:1));copy.gain=gain;copy.repeat=!!repeats;copy.repGain=repeats||overlap?0:a.rep;articles.push(copy);});
 s.crestInterest+=articles.filter(a=>a.topic==='crest').reduce((sum,a)=>sum+(a.lead?2:1)+(a.key==='crest-comment'||a.key==='crest-members'?1:0),0);
 const reactions=articles.map(a=>eventFor(a,s,a.lead));reactions.forEach((r,i)=>{if(articles[i].repeat){r.delta=Math.round(r.delta*.2);r.title='老读者又看到了这篇';r.text='“这条前一期看过了。有没有新的进展？”仍有第一次看到这件事的读者买报，但这次没有新的同行引用。';}});
 const edition={number:s.day,day:s.day,table:leagueSnapshot(),articles,fill:fillers,readersBefore:s.readers,repBefore:s.rep,cashBefore:s.cash,events:reactions,art:articles.find(a=>a.lead)?.art||null};
 s.readers+=articles.reduce((v,a)=>v+a.gain,0)+reactions.reduce((v,r)=>v+r.delta,0)+fillers.filter(f=>f.title!=='修鞋店广告').length*2;
 s.rep=Math.max(0,Math.min(100,s.rep+articles.reduce((v,a)=>v+a.repGain,0)));
 edition.income=Math.round(s.readers*.19*(.7+s.rep*.006));s.cash+=edition.income-160;
 if(s.business.ad)s.business.ad.remaining--;
 s.events.push(...reactions);s.editions.push(edition);registerContacts(s,reactions);
 if(articles.some(a=>a.key==='crest-decided')){const ev={day:s.day,time:'20:10',title:'红砖公开澄清：问卷不是改徽决定',text:'俱乐部公布新闻官原答复，并点名本报标题。支持旧徽的读者仍有人买报，但另一些人发现“已定”没有依据。',delta:-26,rep:-4};s.events.push(ev);edition.events.push(ev);s.readers-=26;s.rep=Math.max(0,s.rep-4)}
 edition.readersAfter=s.readers;edition.cashAfter=s.cash;edition.repAfter=s.rep;
 s.stage='evening';s.finished=s.cash<0;return edition;
}
function nextDay(s){if(s.stage!=='evening')return false;if(s.day===3||s.cash<0){s.stage='end';s.finished=true;return true}s.day++;s.phase=0;s.calls=2;s.picks={};s.slots=[null,null,null];s.stage='desk';settleLater(s);scarcityMorning(s);const incoming=s.day===2?['training-invite','vip','crest',...(hasTopic(s,'river')?['river']:[]),...(hasTopic(s,'departure')?['departure']:[]),...(known(s,'youth')?['training']:[])]:['crest','press-cancel',...(published(s,'departure-link')?['white-response']:[])];s.filed=[...new Set([...s.filed,...s.desk])];s.desk=[...new Set(incoming)].filter(id=>!s.saved.includes(id)&&!(s.stopped||[]).includes(id)&&!(id==='training-invite'&&known(s,'martin'))&&stories(s).some(x=>x.id===id));s.active=s.desk[0]||null;return true}
function transact(s,kind){if(s.stage!=='desk'||s.finished)return false;const b=s.business;
 if(kind==='desk'&&!b.desk&&s.cash>=80){b.desk=true;s.cash-=80}
 else if(kind==='hire'&&b.desk&&b.hiredDay!==s.day&&s.cash>=28){b.hiredDay=s.day;s.cash-=28;s.calls++}
 else if(kind==='sellDesk'&&b.desk){b.desk=false;s.cash+=40}
 else if(kind==='bed'&&!b.bed&&s.cash>=35){b.bed=true;s.cash-=35}
 else if(kind==='sellBed'&&b.bed){b.bed=false;s.cash+=15}
 else if(kind==='coffee'&&!s.sold){s.sold=true;s.cash+=180}
 else if(kind==='ad'&&!b.ad&&s.day===1){b.ad={remaining:3};s.cash+=90}
 else return false;return true}

function deskStories(s){return stories(s).filter(x=>s.desk.includes(x.id))}
function materialKeys(s,id){return Object.keys(QUESTIONS).filter(key=>known(s,key)&&(QUESTIONS[key].on===id||QUESTIONS[key].unlock===id))}
function hasUnread(s,id){return materialKeys(s,id).some(key=>!s.readMaterials.includes(id+':'+key))}
function openStory(s,id){if(!stories(s).some(x=>x.id===id))return false;if(!s.desk.includes(id))s.desk.push(id);s.stopped=(s.stopped||[]).filter(x=>x!==id);s.active=id;for(const key of materialKeys(s,id)){const mark=id+':'+key;if(!s.readMaterials.includes(mark))s.readMaterials.push(mark)}return true}
function keepStory(s,id,keep){if(!stories(s).some(x=>x.id===id))return false;s.saved=keep?[...new Set([...s.saved,id])]:s.saved.filter(x=>x!==id);if(keep&&s.stage==='desk')shelveStory(s,id);return true}
// This slice has one completed league fixture. No invented daily matches.
const LEAGUE_START=[{name:'海港联',p:7,w:5,d:1,l:1,gf:14,ga:6},{name:'皇家白塔',p:7,w:4,d:2,l:1,gf:13,ga:7},{name:'南城',p:6,w:4,d:1,l:1,gf:10,ga:5},{name:'北城',p:7,w:3,d:1,l:3,gf:9,ga:10},{name:'红砖竞技',p:7,w:2,d:1,l:4,gf:7,ga:11},{name:'河畔',p:6,w:1,d:2,l:3,gf:6,ga:11}];
function leagueSnapshot(){const rows=LEAGUE_START.map(x=>({...x}));const home=rows.find(x=>x.name==='河畔'),away=rows.find(x=>x.name==='南城');home.p++;home.l++;home.ga+=2;away.p++;away.w++;away.gf+=2;return rows.map(x=>({...x,pts:x.w*3+x.d,gd:x.gf-x.ga})).sort((a,b)=>b.pts-a.pts||b.gd-a.gd||b.gf-a.gf)}

// Shelf actions change desk visibility, never selected articles or source evidence.
function shelveStory(s,id){s.filed=[...new Set([...s.filed,id])];s.desk=s.desk.filter(x=>x!==id);if(s.active===id)s.active=s.desk[0]||null}
function stopFollowing(s,id){if(s.stage!=='desk'||!stories(s).some(x=>x.id===id))return false;s.saved=s.saved.filter(x=>x!==id);s.stopped=[...new Set([...(s.stopped||[]),id])];shelveStory(s,id);return true}
