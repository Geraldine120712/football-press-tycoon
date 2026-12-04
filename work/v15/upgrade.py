from pathlib import Path
p=Path('work/v5/build.py');s=p.read_text().replace('work/v4','work/v5').replace('football-press-v4','football-press-v5').replace("'state.version!==4'","'state.version!==5'")
s=s.replace("# New fresh()", "base=base.replace('state.world.length!==21','state.world.length!==42')\n# New fresh()")
s=s.replace("html=p.read_text().replace('VOL. 003','VOL. 004')","html=p.read_text().replace('VOL. 003','VOL. 005')")
s=s.replace('每天两次采访，三条来稿。','每天两次采访安排，三条来稿。上午可打限时电话或派人查材料，外出回报午后送达；也可留次数追问午后材料。')
s=s.replace('早间安排采访，午后查看对家进展。','错过上午的联络窗口就不能补约。午后公布新材料和对家进展，再决定报道范围。')
s=s.replace("html+='<style>'", "html=html.replace('<div class=\"layout\">','<div class=\"weekbar\"><label for=\"weekselect\">本次七天</label><select id=\"weekselect\"><option value=\"0\">第一周 · 北城会面</option><option value=\"1\">第二周 · 南城来函</option></select><span id=\"weekhint\"></span></div><div class=\"layout\">').replace('<option value=\"weather\">球场天气</option>','<option value=\"weather\">球场天气</option><option value=\"odd\">场外短讯</option>')\nhtml+='<style>'")
s=s.replace("+base+Path('work/v5/audio.js')","+Path('work/v5/new-week.js').read_text()+Path('work/v5/flavour.js').read_text()+base+Path('work/v5/audio.js')")
p.write_text(s)
p=Path('work/v5/engine.js');s=p.read_text().replace('function fresh(){return{version:4,','function fresh(week=1){const world=[...worldCases(),...Array.from({length:21},()=>Math.floor(Math.random()*2))];world[30]=world[36]=world[21];return{version:5,week,flavour:Math.floor(Math.random()*14),assignments:{},answerPhase:{},')
s=s.replace('world:worldCases()','world')
s=s.replace('return SLOT.slice((day-1)*3,day*3)','return state.week===1?[21+(day-1)*3,22+(day-1)*3,23+(day-1)*3]:SLOT.slice((day-1)*3,day*3)')
s=s.replace('function getStory(i){const d=rawStory(i)',"function getStory(i){if(i>=21){const d=WEEK2[i-21],w=state.world[i];return{...d,day:Math.floor((i-21)/3)+1,due:d.due||Math.floor((i-21)/3)+2,answers:d.caseAnswers[w],end:d.ends[w]}}const d=rawStory(i)")
s=s.replace('const d=getStory(i),w=state.world[i];if(d.arc)',"const d=getStory(i),w=state.world[i];if(i>=21)return d.claims.map((title,k)=>({title,verdict:k===0?'confirmed':k===1?(w===0?'confirmed':'false'):(w===1?'confirmed':'false'),interest:k===0?18:d.public?35:85,body:title+'。'+d.source+'说：“'+d.quote+'”'}));if(d.arc)")
a=s.index('function ask(');b=s.index('function choose(',a)
s=s[:a]+'''function interviewMode(j){return j===0?'上午电话 · 11:30 前可联系':j===2?'上午派记者 · 15:00 带回材料':'午后追问 · 15:00 后可联系'}
function canAsk(i,j){return current(i)&&state.calls>0&&[0,1,2].includes(j)&&!Object.hasOwn(state.answers,`${i}:${j}`)&&!Object.hasOwn(state.assignments,`${i}:${j}`)&&(j===1?state.phase===1:state.phase===0)}
function ask(i,j){if(!canAsk(i,j))return;const key=`${i}:${j}`;state.calls--;state.answerPhase[key]=state.phase;if(j===2){state.assignments[key]={id:i,j};fx('dispatch')}else{state.answers[key]=getStory(i).answers[j];fx('phone')}save();render()}
function interviewHTML(d){return d.asks.map((q,j)=>{const key=`${d.id}:${j}`;if(Object.hasOwn(state.answers,key))return `<div class="reply"><b>${esc(q)}</b><small>${j===2?'记者核查回报':state.answerPhase[key]===0?'上午电话记录':'午后追问记录'}</small><p>${esc(state.answers[key])}</p></div>`;if(Object.hasOwn(state.assignments,key))return `<div class="assignment"><b>${esc(q)}</b><p>记者已出发 · 午后回报，已占用 1 次采访安排。</p></div>`;const closed=state.phase===1&&j!==1;return `<button class="askbutton" data-ask="${d.id}:${j}" ${canAsk(d.id,j)?'':'disabled'}>${esc(q)}<small>${closed?'上午窗口已结束':interviewMode(j)}</small></button>`}).join('')}
function afternoonUpdate(d){if(d.update)return d.update;return d.arc?'新闻室公布了午后答复，随队记者可以继续追问。':`午后的《${d.rivals[1][0]}》刊出：“${d.rivals[1][1]}”。现在可联系第二位消息源追问。`}
function scoopEligible(id,k){const d=getStory(id);if(d.public||id===6)return false;const allowed=id>=21?[1,2]:({0:[2],3:[2],1:[],2:[1,2],4:[2],5:[2],7:[2],8:[2],9:[2],10:[2],11:[1,2],12:[2],13:[2],14:[2],15:[1,2],16:[2],17:[2],18:[1,2],19:[1,2],20:[2]}[id]||[]);return allowed.includes(k)&&Object.hasOwn(state.answers,`${id}:2`)}
''' + s[b:]
s=s.replace("state.phase=1;save();render();fx('phone')","state.phase=1;for(const [key,a] of Object.entries(state.assignments)){state.answers[key]=getStory(a.id).answers[a.j]}state.assignments={};save();render();audioRefresh();fx('return')")
a=s.index('function audienceMail(');b=s.index('function press()',a)
s=s[:a]+'''function audienceMail(published,settled){const resolved=settled.map(id=>state.archive.find(a=>a.id===id));const mis=resolved.find(a=>['false','overstated'].includes(a.status));const recent=state.editions.slice(-3);const north=recent.length===3&&recent.every(e=>e.articles.find(a=>a.id===e.lead)?.title.includes('北城'));let m;if(mis)m=makeMail('error',mis.original);else if(north)m=makeMail('north');else if(state.editions.at(-1)?.corrections.length)m=makeMail('correction');else if(!published.length)m=makeMail('empty');else if(published.some(a=>[11,15,25,32].includes(a.id)))m=makeMail('worker');else if(resolved.some(a=>a.originalScoop&&a.status==='confirmed'))m=makeMail('scoop');else if(state.day%2===0)m=makeMail('routine');if(m){state.readers+=m.delta;state.letters.push({...m,day:state.day+1});clamp()}return m}
''' +s[b:]
a=s.index('originalScoop:({');b=s.index('};state.archive.push(a)',a)
s=s[:a]+'originalScoop:scoopEligible(id,k)'+s[b:]
s=s.replace('fill:{...FILLERS[state.filler]}','fill:editionFiller()').replace('day:state.day,number:state.day','day:state.day,week:state.week,number:state.day+state.week*7').replace('day:state.day,number:state.editions','day:state.day,week:state.week,number:state.week*7+state.editions')
s=s.replace('state.day++;state.phase=0;state.choices={};state.calls=2;state.lead=null','state.day++;state.phase=0;state.choices={};state.calls=2;state.assignments={};state.lead=null')
s=s.replace('function rivalEvent(day){','''function rivalEvent(day){if(state.week===1){if(day===2)return{title:'《场边快报》补充南城消息来源',text:'报道加入“经纪团队人士”的说明，未再使用“另一独立来源”。编辑部没有撤回有关报价的判断。'};if(day===4)return{title:'《看台》追查重复座位票',text:'该报记者向两名购票者索取付款回执。网站暂时撤下“一座两卖”的标题，保留投诉本身。'};if(day===6)return{title:'《竞技纪事》刊出南城邮件时间线',text:state.world[21]===0?'公开文件支持该报对周一报价的判断。文章另行指出：费用被接受，不等于球员已签约。':'该报将周一的“报价”更正为“推介”，并标注正式报价实际发于周四。'};return null}''')
s=s.replace('${11+e.day}','${11+e.day+(e.week||0)*7}')
s=s.replace("${d.arc?'<span class=\"tag\">北城会面 · 跟进</span>':''}","${d.arc?'<span class=\"tag\">北城会面 · 跟进</span>':d.series?'<span class=\"tag\">南城来函 · 跟进</span>':''}")
a=s.index('${d.asks.map((q,j)=>Object.hasOwn');b=s.index('</details><div class="headlinebox">',a)
s=s[:a]+ '${interviewHTML(d)}'+s[b:]
s=s.replace('<summary>继续追问</summary>','<summary>安排采访 / 查看回报</summary>')
s=s.replace('${rivalHTML(d)}</details>','${rivalHTML(d)}</details>${state.phase===1?`<div class="afternoon-note"><small>午后新材料</small><p>${esc(afternoonUpdate(d))}</p></div>`:""}')
s=s.replace("'10:30 早间'","'10:30 早间'")
s=s.replace("state.phase===0?'查看午后进展 →':'午后进展已收到'","state.phase===0?'结束上午，等记者回报 →':'午后 · 可用剩余次数追问'")
s=s.replace("$('officeCaption').textContent=state.sold?'记者开始自带咖啡。':'马丁的稿纸压在咖啡杯下面。'","$('officeCaption').textContent=officeLine()")
s=s.replace("$('cards').innerHTML=", "$('weekselect').value=String(state.week);$('weekselect').disabled=!(state.finished||state.day===1&&state.calls===2&&state.phase===0&&Object.keys(state.choices).length===0&&Object.keys(state.angles).length===0);$('weekhint').textContent=state.finished?'选择另一个七天会开启新档。':state.week?'第二周 · 南城来函（独立七天）':'第一周 · 北城会面';$('cards').innerHTML=")
s=s.replace("'先收到午后进展，处理完三条稿件，再付印。'","state.phase===0?'上午联络窗口将在进入午后时关闭；未使用的次数仍可留作午后追问。':'核对采访回报，处理三条稿件，再付印。'")
s=s.replace("SLOT.slice(0,(state.day-1)*3)","Array.from({length:state.day-1},(_,d)=>todayIDs(d+1)).flat()")
s=s.replace('state=fresh();save();render();audioRefresh()','state=fresh(state.week);save();render();audioRefresh()')
s=s.replace("$('sell').onclick=sale;","$('weekselect').onchange=e=>{const week=Number(e.target.value);if(![0,1].includes(week)||$('weekselect').disabled)return;state=fresh(week);save();render();audioRefresh()};$('sell').onclick=sale;")
s=s.replace('Object.hasOwn(FILLERS,e.target.value)','Object.hasOwn(FILLER_BANK,e.target.value)')
p.write_text(s)
