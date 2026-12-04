// UI-only journal. Never changes world state, interview budgets or article conditions.
const DESK_NOTES={
 welcome:{hand:'ines',from:'伊内斯留的条子',text:'今天的稿子都在上面这几个文件夹里，点一下就换着看。想写的安排进版面，不用每份都处理。下午就能付印，空着的小栏会用短讯补上。'},
 keeping:{hand:'ines',from:'伊内斯留的条子',text:'这份材料我夹好了，在左边的“留存与旧材料”里，想写的时候再拿出来。已经安排进版面的稿子不用重新放。印过的报纸也留着，在合订本里。'},
 quiet:{hand:'editor',from:'值班编辑留的条子',text:'今天新消息不多。可以先看看留存材料。想写点别的，桌上有“交给猫主编”的入口，手头能用的东西都列在那里了。'}
};
function notesState(s){if(!s.uiNotes||!Array.isArray(s.uiNotes.received)||!Array.isArray(s.uiNotes.dismissed))s.uiNotes={received:[],dismissed:[]};return s.uiNotes}
function deliverNote(s,id){if(!DESK_NOTES[id])return false;const n=notesState(s);if(n.received.some(x=>x.id===id))return false;n.received.push({id,day:s.day,phase:s.phase});return true}
function syncDeskNotes(s){notesState(s);if(s.stage!=='desk')return;if(s.day===1)deliverNote(s,'welcome');if(s.day===3)deliverNote(s,'quiet')}
function currentDeskNote(s){if(s.stage!=='desk')return null;const n=notesState(s);return n.received.find(x=>DESK_NOTES[x.id]&&!n.dismissed.includes(x.id))||null}
function dismissDeskNote(s,id){const n=notesState(s);if(!n.received.some(x=>x.id===id)||n.dismissed.includes(id))return false;n.dismissed.push(id);return true}
let crumplingNote=false;
function renderDeskNote(){if(crumplingNote)return;const el=$('colleagueNote'),entry=currentDeskNote(state);el.hidden=!entry;el.classList.remove('crumpling');if(!entry){el.innerHTML='';return}const note=DESK_NOTES[entry.id];el.innerHTML=`<div class="colleague-note-paper" data-hand="${note.hand}"><b>${esc(note.from)}</b><p>${esc(note.text)}</p><button data-dismiss-note="${entry.id}">知道了，揉掉</button></div>`}
function crumpleDeskNote(id){if(crumplingNote||!dismissDeskNote(state,id))return;crumplingNote=true;save();const el=$('colleagueNote');el.querySelector('button').disabled=true;let finished=false;const finish=()=>{if(finished)return;finished=true;crumplingNote=false;el.classList.remove('crumpling');renderDeskNote()};if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){finish();return}fx('paper');el.classList.add('crumpling');el.addEventListener('animationend',finish,{once:true});setTimeout(finish,600)}
function notesArchiveHTML(){const entries=notesState(state).received.filter(x=>DESK_NOTES[x.id]);return `<details class="colleague-archive" ${!state.events.length?'open':''}><summary>同事留的条子 · ${entries.length} 张</summary>${entries.length?entries.map(x=>`<article class="archived-note" data-hand="${DESK_NOTES[x.id].hand}"><small>第 ${x.day} 天 · ${x.phase?'午后':'上午'}</small><h3>${esc(DESK_NOTES[x.id].from)}</h3><p>${esc(DESK_NOTES[x.id].text)}</p></article>`).join(''):'<p>还没有收到条子。</p>'}</details>`}
