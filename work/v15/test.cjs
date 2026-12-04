const fs=require('fs'),vm=require('vm'),assert=require('assert');const code=fs.readFileSync('work/v15/combined.js','utf8');
function env(storage={}){const elems={};const el=id=>elems[id]??={style:{},classList:{toggle(){}},textContent:'',innerHTML:'',open:false,setAttribute(){},scrollIntoView(){},showModal(){this.open=true},close(){this.open=false}};const context=vm.createContext({Math,document:{getElementById:el,querySelector:el,querySelectorAll:()=>[],addEventListener(){},hidden:false},localStorage:{getItem:k=>storage[k],setItem:(k,v)=>storage[k]=v},window:{addEventListener(){},scrollTo(){},print(){}},navigator:{},setTimeout(){},setInterval(){return 1},clearInterval(){},console});vm.runInContext(code,context);return{run:s=>vm.runInContext(s,context),storage,elems}}
const {run,storage,elems}=env();
// Enumerate every story, world variant, phase and subset of acquired answers.
let combinations=0;
for(let flavour=0;flavour<14;flavour++)for(let world=0;world<2;world++)for(let arc=0;arc<3;arc++)for(let id=0;id<21;id++){
 run(`state=fresh(0);state.flavour=${flavour};state.world.fill(${world});state.arc=${arc};state.day=Math.floor(SLOT.indexOf(${id})/3)+1;`);
 const qs=run(`getStory(${id}).questions.map(q=>q.key)`);
 for(let mask=0;mask<(1<<qs.length);mask++)for(let phase=0;phase<2;phase++){
  run(`state.answers={};state.phase=${phase}`);qs.forEach((q,k)=>{if(mask&(1<<k))run(`state.answers['${id}:${q}']=question(${id},'${q}').text`)});
  const opts=run(`options(${id})`);assert.ok(opts.length,`no options ${id}`);assert.equal(new Set(opts.map(o=>o.key)).size,opts.length);
  for(const o of opts){assert.ok(o.direction&&o.body&&o.title);assert.ok(['confirmed','false','overstated','unresolved'].includes(o.verdict));}
  const html=run(`cardHTML(getStory(${id}),0)`);assert.ok(!html.includes('undefined'),`undefined ${id}`);combinations++;
 }
}
run('state=fresh(0);state.arc=1;state.flavour=0');assert.ok(!run('cardHTML(getStory(0),0)').includes('青训主管'));
run("ask(0,'hotel');afternoon()");assert.ok(run("options(0).some(o=>o.key==='base')"));
// An invalidated choice cannot silently become the option that shifted into its index.
run("state=fresh(0);state.world[1]=0;setAngle(1,1);choose(1,'publish');ask(1,'video');afternoon()");
assert.equal(run('state.angles[1]'),undefined);assert.equal(run('state.choices[1]'),undefined);
// Prerequisite and free public materials.
run("state=fresh(0);state.day=2;state.calls=4");assert.ok(!run("canAsk(5,'fans')"));run("ask(5,'price')");assert.ok(!run("canAsk(5,'fans')"));run('afternoon()');assert.ok(run("canAsk(5,'fans')"));
run('state=fresh(0);state.day=7;state.world[18]=0;state.calls=0;afternoon()');assert.equal(run('state.calls'),0);assert.ok(run("options(18).some(o=>o.key==='conditions')"));
// Before printing, approval updates cannot remain phrased as still unpublished.
assert.ok(!run("options(18).some(o=>o.key==='agenda')"));
// Contract status at publication is independent of eventual appointment and enquiries.
function arcArticle(key='signed',id=3){run(`state.day=${id===3?3:1};state.phase=1;var oo=options(${id}).find(o=>o.key==='${key}');state.archive=[{id:${id},day:state.day,key:oo.key,original:oo.title,snapshot:{...oo},specific:oo.specific,due:6,status:'pending'}]`)}
run('state=fresh(0);state.arc=0;state.world[3]=0;state.flavour=0');arcArticle();run('state.day=6;settle(6)');assert.equal(run('state.archive[0].status'),'confirmed');
run('state=fresh(0);state.arc=0;state.world[3]=1;state.flavour=0');arcArticle();run('state.day=6;settle(6)');assert.equal(run('state.archive[0].status'),'false');
run('state=fresh(0);state.arc=0;state.world[3]=0;state.flavour=2');arcArticle();run('state.day=6;settle(6)');assert.equal(run('state.archive[0].status'),'pending');run('state.day=7;settle(7)');assert.equal(run('state.archive[0].status'),'unresolved');
// Complete playable weeks, ensure no crashes or invalid frozen selections.
for(let seed=0;seed<36;seed++){
 run(`state=fresh(0);state.flavour=${seed%14};state.arc=${seed%3};state.world=state.world.map((_,i)=>(i+${seed})%2)`);
 for(let day=1;day<=7;day++){
  run(`for(const i of todayIDs()){const x=getStory(i).questions.find((q,j)=>canAsk(i,j));if(x)ask(i,x.key)}afternoon();for(const i of todayIDs()){const x=getStory(i).questions.find((q,j)=>canAsk(i,j));if(x)ask(i,x.key);setAngle(i,0);choose(i,'publish')}press()`);
  assert.ok(!JSON.stringify(run('state')).includes('undefined'));assert.equal(run('state.editions.length'),day);assert.equal(run('state.archive.length'),day*3);
  if(run('state.finished'))break;
 }
 assert.equal(run('state.day'),7);assert.ok(run('state.finished'));assert.ok(run("state.archive.every(a=>a.status!=='pending')"));
 const old=run('JSON.stringify(state.editions[0])');run("state.archive.filter(a=>['false','overstated'].includes(a.status)).forEach(a=>queueCorrection(a.id))");assert.equal(run('JSON.stringify(state.editions[0])'),old);
}
// Existing independent second week, including Redbrick editorial case, still prints.
run('state=fresh(1)');for(let d=1;d<=7;d++){run("afternoon();for(const i of todayIDs()){setAngle(i,0);choose(i,'publish')}press()");if(run('state.finished'))break}assert.equal(run('state.day'),7);assert.equal(run('state.editions.length'),7);
// Reload keeps a paid dispatch and its eventual answer.
run("state=fresh(0);ask(1,'video');save()");const loaded=env(storage);assert.equal(loaded.run('state.calls'),1);loaded.run('afternoon()');assert.ok(loaded.run("got(1,'video')"));
console.log(`PASS: ${combinations} content states, 36 first weeks, second week, publication-time truth, immutable papers, reload, free public updates.`);
// Conditional identities and failed callbacks must not become fabricated evidence.
run("state=fresh(0);state.flavour=4;state.world[2]=0;state.phase=1;ask(2,'agent')");assert.ok(!run("options(2).some(o=>['flight','quote'].includes(o.key))"));
run("state=fresh(0);state.day=2;state.flavour=1;state.world[4]=0;state.world[12]=1;state.calls=3;ask(4,'identity');ask(4,'host');afternoon()");assert.ok(run("got(4,'host')"));assert.ok(!run("options(4).some(o=>o.key==='host')"));assert.ok(run("options(4).some(o=>o.key==='identity')"));
run("state=fresh(0);state.day=5;state.world[14]=1;ask(14,'media');ask(14,'join')");assert.equal(run('state.calls'),0);assert.ok(run("options(14).some(o=>o.key==='briefing')"));
// A withdrawn assertion retains its original snapshot; it is not relabelled as the safe option.
run("state=fresh(0);state.flavour=0;state.arc=0;state.world[3]=1");arcArticle();const snapshot=run('JSON.stringify(state.archive[0].snapshot)');run('queueClarification(3);commitClarifications();state.day=6;settle(6)');assert.equal(run('JSON.stringify(state.archive[0].snapshot)'),snapshot);assert.equal(run('state.archive[0].status'),'false');
// Identical named facts can coexist: old board and current reuse; music and earlier argument.
run('state=fresh(0);state.flavour=2;state.world[16]=0;state.world[10]=0');assert.equal(run("options(16).find(o=>o.key==='names').verdict"),'confirmed');assert.equal(run("options(10).find(o=>o.key==='fight').verdict"),'confirmed');
// No source answer is invented because of a future fixture result.
run("state=fresh(0);state.day=3;state.fixtures[1].hg=0;state.fixtures[1].ag=2");const firstText=run('getStory(7).summary');run('state.day=7;state.fixtures[3].ag=4');assert.equal(run('getStory(7).summary'),firstText);
console.log('PASS: callback refusal, sponsor non-host, paid live attendance, non-erasing clarification, coexistence, stable score history.');
