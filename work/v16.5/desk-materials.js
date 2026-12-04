// Presentation metadata only: dates come from acquired material, never from hidden truth.
const MATERIAL_LABELS={assistant:'助教回电',recording:'混采区录音',coach:'主帅电话采访',officer:'新闻官答复',translator:'会面翻译回电',youth:'青年队教练答复',price:'售票处回电',builder:'施工方答复',fans:'球迷采访',merch:'商品部答复',captain:'队长采访',reason:'主帅续访',organiser:'培训负责人答复',trainingField:'训练场回报',seatVisit:'新看台试坐',members:'会员采访',stance:'新闻官答复',martin:'马丁的采访'};
function materialOrigin(s,story,o){
 const map={'river-analysis':'assistant','river-satisfied':'assistant','river-argue':'recording','river-half':'recording','river-friction':'recording','river-music':'recording','river-account':'captain','river-training':'trainingField','white-guess':'translator','white-training':known(s,'translator')?'translator':'officer','departure-alone':'coach','departure-link':known(s,'officer')?'officer':'coach','departure-separate':'officer','departure-reason':'reason','training-hours':'youth','training-changed':'organiser','vip-price':'price','vip-comment':'price','vip-needs':'fans','vip-stools':'builder','vip-corner':'seatVisit','vip-disaster':'seatVisit','crest-orders':'merch','crest-comment':'merch','crest-members':'members','crest-consult':'stance','crest-decided':'stance','burger-feature':'martin'};
 const key=map[o.key],m=s.materials[key];
 if(m)return {id:key,day:m.day,phase:m.phase,label:MATERIAL_LABELS[key]};
 if(story.id==='departure')return {id:'announcement',day:2,phase:1,label:'俱乐部公告'};
 if(story.id==='white-response')return {id:'response',day:2,phase:0,label:'俱乐部来信'};
 if(['crest-orders','crest-comment'].includes(o.key))return {id:'merch-public',day:2,phase:0,label:'会员预订消息'};
 if(['white-column','white-reheat','white-advert'].includes(story.id))return {id:'old-papers',day:3,phase:0,label:'本报旧稿与公开消息'};
 return {id:'incoming',day:1,phase:0,label:'最初来稿'};
}
function writingGroups(s,story){const groups=new Map();for(const o of story.options){const from=materialOrigin(s,story,o),key=story.id+':'+from.day+':'+from.phase+':'+from.id;if(!groups.has(key))groups.set(key,{...from,key,options:[]});groups.get(key).options.push(o)}return [...groups.values()].sort((a,b)=>b.day-a.day||b.phase-a.phase)}
function syncDeskPresentation(s){
 s.uiDesk??={mail:{},seenGroups:{},folds:{}};s.uiDesk.mail??={};s.uiDesk.seenGroups??={};s.uiDesk.folds??={};
 if(s.stage==='desk')s.uiDesk.mail[s.day]=[...new Set([...(s.uiDesk.mail[s.day]||s.desk),...s.desk.filter(id=>!(s.uiDesk.available||[]).includes(id)&&!(s.filed||[]).includes(id))])];
 s.uiDesk.available=stories(s).map(x=>x.id);
 // Migrate completed invitations from older saves without discarding their interview record.
 if(known(s,'martin')&&(s.desk.includes('training-invite')||s.saved.includes('training-invite'))){s.saved=s.saved.filter(id=>id!=='training-invite');shelveStory(s,'training-invite')}
}
function optionRowHTML(story,o){const selected=state.picks[story.id]===o.key,slot=selected?state.slots.indexOf(story.id):-1;return `<div class="angle-row ${selected?'selected':''}"><button class="direction" data-select="${story.id}|${o.key}" aria-pressed="${selected}">${esc(o.direction)}</button><div class="angle-placement"><button data-assign="${story.id}|${o.key}|0" class="${slot===0?'placement-stamp':''}" aria-pressed="${slot===0}">头条</button><button data-small="${story.id}|${o.key}" class="${slot>0?'placement-stamp':''}" aria-pressed="${slot>0}">${slot>0?'小栏'+slot:'小栏'}</button></div></div>`}
function groupedOptionsHTML(story){
 const groups=writingGroups(state,story),ui=state.uiDesk||{folds:{},seenGroups:{}};
 return groups.map(g=>{const sig=g.options.map(o=>o.key+o.direction).join('|'),seen=ui.seenGroups[g.key],fresh=seen!==undefined&&sig.split('|').some(item=>!seen.split('|').includes(item));
 const selected=g.options.find(o=>state.picks[story.id]===o.key),latest=g.day===groups[0].day&&g.phase===groups[0].phase;
 const open=fresh||(ui.folds[g.key]===undefined?(latest||!!selected):ui.folds[g.key]);
 const date=['周一','周二','周三'][g.day-1]+' '+(g.phase?'午后':'上午');
 return `<details class="writing-group" data-group="${esc(g.key)}" data-signature="${esc(sig)}" ${open?'open':''}><summary><span>${date} · ${esc(g.label)}</span><small>${g.options.length} 种写法${selected?' · 已交办':''}</small>${selected?`<span class="chosen-direction">${esc(selected.direction)}</span>`:''}</summary><div class="group-options">${g.options.map(o=>optionRowHTML(story,o)).join('')}</div></details>`;
 }).join('');
}
function shelfActionsHTML(story){return `<div class="shelf-actions"><button class="keep-link" data-keep="${story.id}">${state.saved.includes(story.id)?'放回留存材料':'夹进留存材料'}</button><details class="shelf-more"><summary aria-label="其他材料操作">···</summary><div><button data-stop="${story.id}">停止跟进</button><small>收进旧材料，需要时仍可取回。已入版的稿件保留。</small></div></details></div>`}
