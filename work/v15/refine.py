from pathlib import Path
p=Path('work/v6/build.py');s=p.read_text().replace('work/v5','work/v6').replace('football-press-v5','football-press-v6').replace("'state.version!==5'","'state.version!==6'").replace("'VOL. 005'","'VOL. 006'")
s=s.replace("html+='<style>'",'''html=html.replace('<aside><div class="eyebrow">THE NEWSROOM','<aside class="newsroom-sidebar" tabindex="0" aria-label="编辑部与资料室，可独立滚动"><div class="eyebrow">THE NEWSROOM')
html=html.replace('<div class="cat"></div>','<div class="shelf"></div><div class="files"></div><div class="chair"></div><div class="phonebook" title="垫在椅子上的厚电话簿"></div><div class="cat"></div><div class="tail"></div><div class="telephone"></div><div class="deskpaper"></div><div class="lamp"></div>')
html=html.replace('猫主编坐在电脑旁，咖啡冒着热气','猫主编坐在垫有厚电话簿的椅子上，桌上有电话和稿纸，咖啡冒着热气')
html=html.replace('<section id="papers"','<section id="clubs" class="clubs" aria-label="球队档案"></section><section id="papers"')
html=html.replace('<div class="fillerchoice">','<div class="interviewbar interviewbar-bottom"><b id="callsBottom"></b><button id="phaseBottom">结束上午，等记者回报 →</button></div><div class="fillerchoice">')
html+='<style>' ''')
s=s.replace("+Path('work/v6/flavour.js').read_text()", "+Path('work/v6/flavour.js').read_text()+Path('work/v6/clubs.js').read_text()")
p.write_text(s)
p=Path('work/v6/flavour.js');s=p.read_text().replace('桌上剩下半块饼干，没有人承认是谁的。','稿纸上多了一个爪印。排字员把它圈起来，问这算不算签字。').replace('财务把账单压在键盘下面，确保主编看得见。','财务把账单放进了主编常趴的纸箱。今天这个箱子不太好睡。').replace('哪支球队离下一座奖杯最近？上期答案因奖杯展示柜搬迁暂缓公布。','本地联赛有几支球队从未降级？答案见下期。来信请注明您从哪一年开始算。').replace('工作人员调整了两次，他要求先回答站着的问题。','工作人员调了两次没修好，主帅干脆站起来开完了发布会。')
s=s.replace("function officeLine(){", "function officeLine(){if(state.day===1&&state.phase===0&&!state.sold)return '租来的办公室。咖啡机暂时属于我们。';")
p.write_text(s)
p=Path('work/v6/new-week.js');s=p.read_text().replace('备注发布拍摄','备注栏写着“供新援发布会拍照使用”')
s+='''
const SPECIFIC_ASKS=[
['致电贝尔经纪团队，问附件送给了谁','问南城新闻官：收到的是哪类文件？','找两家记者核对报价文件'],
['问洛伦的代表周末行程','问医务组：能否参加门将合练？','到训练场看洛伦练了哪些项目'],
['问装备员是谁要求搬备用球衣','问比赛监督换装是否涉及违规','查赛前服装检查表'],
['问引语提供者接触过几位记者','问白塔新闻官具体评估哪个位置','分别找两家记者核对录音'],
['问东看台工作人员今天在做什么','问售票处已购票观众如何安排','到现场查看验收通知与座位图'],
['问家长这一周少了哪些课','问青训负责人教练工时是否调整','核对室内馆预约和两版课表'],
['问随队队务使用哪张行程单','向主办方询问地址通知时间','核对赛事邮件和车载导航记录'],
['问店员是谁下的印字订单','问商店新品何时上架','查看样衣工单与付款收据'],
['问餐厅经理如何结账','请财务核对付款账户和餐费用途','查俱乐部接待活动记录'],
['问经纪团队还差哪项条款','问收件方是否接受这份报价','查往来函件及附件日期'],
['问来访教练的住宿安排','问白塔负责接待的工作人员','核对邀请函和访客登记材料'],
['请志愿者查两人的订单号','问票务部门如何处理投诉','对照付款回执与售票后台'],
['问主帅代表下午是否还有会议','问新闻官今天的教练组分工','核对主帅预约与下午会议安排'],
['问球童家长培训时怎样交代','问比赛监督如何执行交球规则','找现场工作人员核对最终工作单'],
['问会员组织最近续费情况','请会员部说明各类会员的增幅','查看社区活动发卡记录'],
['问经纪团队还有哪些条件未谈妥','问南城新闻官接受函涵盖什么','整理已公开文件的时间线'],
['问队务门将最近练什么','问教练热身赛准备怎样用人','核对训练分组与报名表'],
['问场地主管是谁给的尺寸','问俱乐部训练场是否正常使用','对照训练计划与草坪检测单'],
['问会员代表收到什么通知','向董事会秘书核对表决和生产安排','查看投票平台维护记录'],
['问食堂工作人员此前有无异常','问俱乐部如何处理供应商账务','核对供电通知和维修单'],
['问球迷协会票号来自哪里','问南城合作方接待名额的安排','对照预约日志与配额记录']];
for(const d of WEEK2)d.asks=SPECIFIC_ASKS[d.id-21];
// Which source has the decisive detail varies by story; no universal third-button advantage.
for(const id of [29,35,39]){const d=WEEK2[id-21];for(const answers of d.caseAnswers)[answers[1],answers[2]]=[answers[2],answers[1]];d.proof=1;}
'''
p.write_text(s)
p=Path('work/v6/engine.js');s=p.read_text().replace('version:5','version:6').replace('function options(i){','function baseOptions(i){')
pos=s.index('function setAngle(')
s=s[:pos]+'''function storyAttention(i){const d=getStory(i);if(d.arc||d.series||[17,22,33,40].includes(i))return {label:'全城热议',factor:1.1,why:'牵动球队阵容或俱乐部前景'};if([5,8,13,16,19,20,23,27,37,38].includes(i))return {label:'圈内关注',factor:.9,why:'主要吸引相关球队的固定读者'};return {label:'本地关注',factor:1,why:'关系到本地球迷、会员或比赛安排'}}
function options(i){const attention=storyAttention(i);return baseOptions(i).map(o=>({...o,interest:Math.round(o.interest*attention.factor)}))}
function proofIndex(i){return i>=21?(getStory(i).proof??2):2}
function returnToDay(){window.scrollTo({top:0,behavior:'instant'});$('headline').setAttribute('tabindex','-1');$('headline').focus?.({preventScroll:true})}
''' +s[pos:]
s=s.replace('Object.hasOwn(state.answers,`${id}:2`)','Object.hasOwn(state.answers,`${id}:${proofIndex(id)}`)')
s=s.replace('state.answers[`${id}:2`]','state.answers[`${id}:${proofIndex(id)}`]')
s=s.replace('function render(){const passed=',"function render(){document.body?.setAttribute('data-phase',state.phase?'afternoon':'morning');const passed=")
s=s.replace("$('cards').innerHTML=", "$('callsBottom').textContent=$('calls').textContent;$('phaseBottom').textContent=$('phase').textContent;$('phaseBottom').disabled=$('phase').disabled;$('cards').innerHTML=")
s=s.replace("$('phase').onclick=afternoon;", "$('phase').onclick=afternoon;$('phaseBottom').onclick=afternoon;")
s=s.replace("$('closeedition').onclick=()=>$('editionDialog').close();", "$('closeedition').onclick=()=>$('editionDialog').close();$('editionDialog').addEventListener?.('close',returnToDay);")
s=s.replace('save();render();audioRefresh();fx(\'press\')','save();render();returnToDay();audioRefresh();fx(\'press\')')
s=s.replace("<h3>${esc(d.title)}</h3>","<h3>${esc(d.title)}</h3><p class=\"attention\" title=\"${esc(storyAttention(i).why)}\">预计关注：${storyAttention(i).label}<small>按题材估计，非真实性判断；实际反响取决于报道内容。</small></p>")
s=s.replace("$('papers').innerHTML=", "$('clubs').innerHTML=clubsHTML();$('papers').innerHTML=")
p.write_text(s)
