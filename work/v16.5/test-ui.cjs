const fs=require('fs'),vm=require('vm'),assert=require('assert');
const read=n=>fs.readFileSync('work/v16.5/'+n,'utf8');
const context=vm.createContext({console,localStorage:{getItem:()=>null},MEDIA:[{id:'touchline',name:'场边快报'},{id:'record',name:'竞技纪事'},{id:'stand',name:'看台'}]});
vm.runInContext(['content.js','scarcity.js','model.js','desk-materials.js','ui-notes.js'].map(read).join('\n')+'\n'+read('app.js').split("document.addEventListener('click'")[0],context);
const run=x=>vm.runInContext(x,context);
run('state=fresh();const before=JSON.stringify(state);syncDeskNotes(state);syncDeskNotes(state)');
assert.equal(run('notesState(state).received.length'),1);
assert.equal(run('currentDeskNote(state).id'),'welcome');
assert(run('dismissDeskNote(state,"welcome")'));assert(!run('dismissDeskNote(state,"welcome")'));
run('state=JSON.parse(JSON.stringify(state));syncDeskNotes(state)');assert.equal(run('currentDeskNote(state)'),null);
assert(run('notesArchiveHTML().includes("伊内斯留的条子")'));
assert.equal(run('JSON.stringify(Object.fromEntries(Object.entries(state).filter(([k])=>k!=="uiNotes")))'),run('before'));
run('keepStory(state,"river",true);deliverNote(state,"keeping");deliverNote(state,"keeping")');assert.equal(run('notesState(state).received.length'),2);
run('dismissDeskNote(state,"keeping");afternoon(state);press(state,[]);nextDay(state);syncDeskNotes(state)');assert.equal(run('currentDeskNote(state)'),null);
run('afternoon(state);press(state,[]);nextDay(state);syncDeskNotes(state)');assert.equal(run('currentDeskNote(state).id'),'quiet');assert.equal(run('notesState(state).received.length'),3);
run('state=fresh();state.day=2;syncDeskNotes(state)');assert.equal(run('notesState(state).received.length'),0,'old day-2 saves should not get a day-1 welcome');
run('state=fresh();syncDeskNotes(state)');assert.equal(run('notesState(state).received.length'),1,'new game gets its own welcome');
for(let day=1;day<=3;day++){
 run(`state=fresh();state.day=${day}`);
 const ids=run('stories(state).map(x=>x.id)');
 for(const id of ids){const html=run(`cardHTML(stories(state).find(x=>x.id===${JSON.stringify(id)}))`);assert(html.includes(`data-keep="${id}"`));assert.equal(html.split(`data-keep="${id}"`).length-1,1);assert(!html.includes('undefined'));}
}
run('state=fresh()');const html=run('cardHTML(stories(state).find(x=>x.id==="river"))');assert(html.includes('data-media="record"'));assert(html.includes('data-media="touchline"'));assert(html.includes('data-assign="river|river-analysis|0"'));
const old=fs.readFileSync('work/v16.3/app.js','utf8'),now=read('app.js');
for(const [a,b] of [['function fillEdition','\nfunction paperHTML'],['function paperHTML','\nlet openPaper'],['function eventsHTML','\nfunction eveningHTML'],['function eveningHTML','\nfunction fillEdition']])assert.equal(now.slice(now.indexOf(a),now.indexOf(b,now.indexOf(a))),old.slice(old.indexOf(a),old.indexOf(b,old.indexOf(a))),a+' changed');
console.log('PASS: unchanged newspaper/receipts, unchanged newspaper/receipts, notes persist and archive once, fresh and existing saves, UI-only state, keep controls on every story, media links and inline assignment.');

// Material provenance is chronological and does not lose wild options or introduce future sources.
run('state=fresh();syncDeskPresentation(state)');
assert.equal(run('writingGroups(state,stories(state)[0]).length'),1);
run('interview(state,"recording");afternoon(state);select(state,"river","river-half");place(state,"river",0);press(state,[]);nextDay(state);interview(state,"captain");interview(state,"trainingField");afternoon(state);syncDeskPresentation(state)');
assert.equal(run('stories(state).find(x=>x.id==="river").options.length'),9);
assert.equal(run('writingGroups(state,stories(state).find(x=>x.id==="river")).flatMap(g=>g.options).length'),9);
const rich=run('cardHTML(stories(state).find(x=>x.id==="river"))');assert(rich.includes('周一 午后 · 混采区录音'));assert(rich.includes('周二 上午 · 队长采访'));assert(rich.includes('周二 午后 · 训练场回报'));assert(rich.includes('river-friction'));assert(!rich.includes('undefined'));
run('select(state,"river","river-friction");place(state,"river",0);keepStory(state,"river",true)');
assert(!run('state.desk.includes("river")'));assert.equal(run('state.slots[0]'),'river');assert(run('known(state,"recording")'));
run('press(state,[])');assert.equal(run('state.editions.at(-1).articles[0].key'),'river-friction');
run('nextDay(state);syncDeskPresentation(state)');assert(!run('state.desk.includes("river")'));run('openStory(state,"river")');assert(run('state.desk.includes("river")'));
run('state=fresh();interview(state,"recording");stopFollowing(state,"river");afternoon(state)');assert(run('known(state,"recording")'));assert(run('state.desk.includes("river")'),'pending dispatch returns even after stopping');
run('stopFollowing(state,"river");press(state,[]);nextDay(state)');assert(!run('state.desk.includes("river")'));run('openStory(state,"river")');assert(!run('state.stopped.includes("river")'));
// All authored article choices retain conditions and payoff, except two approved prose corrections.
const prior=vm.createContext({console});vm.runInContext(['content.js','scarcity.js','model.js'].map(n=>fs.readFileSync('work/v16.4/'+n,'utf8')).join('\n'),prior);
for(let mask=0;mask<1024;mask++){
 const seed=vm.runInContext('fresh()',prior);seed.day=1+mask%3;seed.phase=mask%2;
 const keys=['assistant','recording','coach','officer','translator','youth','price','builder','fans','merch'];keys.forEach((k,i)=>{if(mask&(1<<i))seed.materials[k]={text:'known',day:1,phase:1}});
 const data=JSON.stringify(seed);const before=vm.runInContext('stories('+data+')',prior),after=run('stories('+data+')');
 const clean=list=>list.map(st=>({...st,options:st.options.map(o=>{const x={...o};if(x.key==='vip-disaster')delete x.body;return x})}));assert.equal(JSON.stringify(clean(before)),JSON.stringify(clean(after)));
 for(const st of after){const grouped=run('writingGroups('+data+','+JSON.stringify(st)+')');assert.equal(grouped.flatMap(g=>g.options).length,st.options.length);assert(grouped.every(g=>g.day<=seed.day));}
}
console.log('PASS: 1024 unchanged content/payoff states, dated source grouping, nine river choices retained, shelf preserves printed picks, stop/retrieve, pending dispatch, note authors.');
// Removing options from a group must not be mistaken for newly received material.
run('state=fresh();syncDeskPresentation(state);const initial=writingGroups(state,stories(state)[0])[0];state.uiDesk.seenGroups[initial.key]=initial.options.map(o=>o.key+o.direction).join("|");interview(state,"recording");afternoon(state);syncDeskPresentation(state)');
let grouped=run('groupedOptionsHTML(stories(state).find(x=>x.id==="river"))');
assert(/data-group="river:1:0:incoming"[^>]*><summary>/.test(grouped),'old original group collapses when recording arrives');
assert(/data-group="river:1:1:recording"[^>]* open>/.test(grouped),'new source is expanded');
run('state=fresh();state.day=3;state.desk=["crest","press-cancel"];syncDeskPresentation(state);openStory(state,"white-advert");syncDeskPresentation(state)');assert.equal(run('state.uiDesk.mail[3].length'),2,'opening an in-house column is not incoming mail');
run('state=fresh();interview(state,"recording");stopFollowing(state,"river");afternoon(state);syncDeskPresentation(state)');assert(run('state.desk.includes("river")'));
console.log('PASS: fold defaults distinguish removed vs new options, in-house drafts do not inflate incoming count.');
