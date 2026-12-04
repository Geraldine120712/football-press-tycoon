const fs=require('fs'),vm=require('vm'),assert=require('assert');const ctx=vm.createContext({console});vm.runInContext(fs.readFileSync('work/v16.5/content.js','utf8')+fs.readFileSync('work/v16.5/scarcity.js','utf8')+fs.readFileSync('work/v16.5/model.js','utf8'),ctx);const run=x=>vm.runInContext(x,ctx);run('let s=fresh()');
assert(!run('stories(s).some(x=>x.id==="departure")'));assert(!run('stories(s).find(x=>x.id==="vip").options.some(x=>x.key==="vip-comment")'));
run('interview(s,"coach")');assert(run('stories(s).some(x=>x.id==="departure")'));assert.equal(run('s.calls'),1);run('interview(s,"officer")');assert(!run('known(s,"officer")'));run('afternoon(s)');assert(run('known(s,"officer")'));run('select(s,"departure","departure-separate");place(s,"departure",0);press(s,[])');assert(run('s.editions[0].articles[0].exclusive'));const snapshot=run('JSON.stringify(s.editions[0])');assert(!run('press(s,[])'));run('nextDay(s);interview(s,"reason");afternoon(s);select(s,"departure","departure-reason");place(s,"departure",0);press(s,[])');assert.equal(run('JSON.stringify(s.editions[0])'),snapshot);assert(run('s.events.some(e=>e.title.includes("离任解释"))'));
run('s=fresh();interview(s,"recording");interview(s,"merch");afternoon(s);select(s,"river","river-half");place(s,"river",0);select(s,"crest","crest-orders");place(s,"crest",1);press(s,[])');assert(run('s.events.some(e=>e.title.includes("引用队长"))'));run('nextDay(s);interview(s,"captain");afternoon(s)');assert(run('known(s,"captain")'));assert(!run('known(s,"assistant")'));
run('s=fresh();interview(s,"assistant");interview(s,"price");afternoon(s);select(s,"river","river-satisfied");place(s,"river",0);select(s,"vip","vip-comment");place(s,"vip",1);press(s,[])');assert(run('s.events.some(e=>e.title.includes("会员群"))'));assert(run('s.events.some(e=>e.title.includes("座椅安排"))'));assert.equal(run('s.rep'),51);
run('s=fresh();afternoon(s);interview(s,"translator");interview(s,"youth")');assert(run('stories(s).some(x=>x.id==="training")'));assert(!run('stories(s).some(x=>x.id==="departure")'));assert.equal(run('s.calls'),0);
run('s=fresh();afternoon(s);press(s,[]);nextDay(s);afternoon(s);press(s,[]);nextDay(s)');assert(run('stories(s).some(x=>x.id==="departure")'));assert(!run('stories(s).find(x=>x.id==="departure").options[0].exclusive'));
run('s=fresh();select(s,"river","river-argue");place(s,"river",0);afternoon(s);press(s,[]);nextDay(s)');assert(run('s.events.some(e=>e.title.includes("承认赛后有争论"))'));const before=run('s.readers');run('settleLater(s)');assert.equal(run('s.readers'),before);
// Exhaustively check all first-day acquired material subsets for content integrity.
for(let mask=0;mask<1024;mask++){run('s=fresh();s.phase=1');const keys=['assistant','recording','coach','officer','translator','youth','price','builder','fans','merch'];keys.forEach((k,i)=>{if(mask&(1<<i))run(`s.materials.${k}={text:QUESTIONS.${k}.text,day:1,phase:1}`)});const list=run('stories(s)');for(const st of list){assert.equal(new Set(st.options.map(x=>x.key)).size,st.options.length);for(const o of st.options){assert(o.body&&o.title&&o.direction);assert(!JSON.stringify(o).includes('undefined'))}}}
console.log('PASS: three reviewed routes, divergent leads, source gating, dispatch, preserved editions, publication idempotence, guess payoff, independent world, 1024 content states.');
// Recovery regression: publication must not announce future facts on the morning desk.
run('s=fresh();interview(s,"coach");afternoon(s);press(s,[]);nextDay(s)');
assert(!run('s.world.includes("announcement")'));
assert(!run('stories(s).find(x=>x.id==="departure").options.find(x=>x.key==="departure-alone").direction.includes("正式公布")'));
run('afternoon(s)');assert(run('s.world.includes("announcement")'));
assert(!run('stories(s).find(x=>x.id==="departure").options[0].exclusive'));
assert.equal(run('s.events.filter(e=>e.public).length'),1);
run('press(s,[]);nextDay(s);afternoon(s);press(s,[]);nextDay(s)');
assert.equal(run('s.stage'),'end');assert.equal(run('s.editions.length'),3);assert(!run('press(s,[])'));
// A specific hostile follow-up affects actual access, without cancelling other sources.
run('s=fresh();interview(s,"coach");select(s,"departure","departure-link");place(s,"departure",0);afternoon(s);press(s,[]);nextDay(s);select(s,"white-response","response-push");place(s,"white-response",0);afternoon(s);press(s,[]);nextDay(s)');
assert(!run('canAsk(s,"officer")'));assert(run('canAsk(s,"reason")'));
// Reprints may reach a few new readers, but cannot manufacture a second first citation.
run('s=fresh();interview(s,"recording");afternoon(s);select(s,"river","river-half");place(s,"river",0);press(s,[]);nextDay(s);afternoon(s);select(s,"river","river-half");place(s,"river",0);press(s,[])');
assert(run('s.editions[1].articles[0].repeat'));assert.equal(run('s.editions[1].events[0].title'),'老读者又看到了这篇');
assert(run('s.editions[1].articles[0].gain<s.editions[0].articles[0].gain'));
console.log('PASS: announcement timing, complete three-day end, source access consequences, repeat citation suppression.');
// Working desk lifecycle: keep is meaningful, archiving is reversible, material never disappears.
run('s=fresh();interview(s,"coach")');assert.equal(run('s.active'),'river');assert(run('s.desk.includes("departure")'));assert(run('hasUnread(s,"departure")'));run('openStory(s,"departure")');assert(!run('hasUnread(s,"departure")'));assert(run('hasUnread(s,"white")'));assert.equal(run('materialKeys(s,"departure")[0]'),'coach');
run('keepStory(s,"white",true);afternoon(s);press(s,[]);nextDay(s)');assert(!run('s.desk.includes("white")'));assert(run('s.saved.includes("white")'));assert(!run('s.desk.includes("river")'));assert(run('s.filed.includes("river")'));assert(run('known(s,"coach")'));run('openStory(s,"river")');assert(run('s.desk.includes("river")'));
run('keepStory(s,"white",false);afternoon(s);press(s,[]);nextDay(s)');assert(!run('s.desk.includes("white")'));assert.equal(run('deskStories(s).length'),2);assert(run('s.filed.includes("white")'));
assert(run('leagueSnapshot().every(x=>x.p===x.w+x.d+x.l&&x.pts===3*x.w+x.d)'));assert.equal(run('leagueSnapshot().find(x=>x.name==="南城").pts'),16);assert.equal(run('leagueSnapshot().find(x=>x.name==="河畔").gd'),-7);
console.log('PASS: new lead navigation state, per-story unread, keep/archive/retrieve, quieter third day, league arithmetic.');
// Scarcity slice: sourcing, keeping, variant prose and mixed editorial strategies.
run('s=fresh()');assert(!run('stories(s).some(x=>x.id==="burger")'));assert(!run('stories(s).some(x=>x.id==="white-column")'));
run('select(s,"white","white-guess");place(s,"white",0);afternoon(s);press(s,[]);nextDay(s)');assert(run('s.desk.includes("training-invite")'));
run('interview(s,"martin")');assert(!run('known(s,"martin")'));run('afternoon(s)');assert(run('known(s,"martin")'));assert(run('s.world.includes("quiet-warning")'));assert(run('hasUnread(s,"burger")'));run('keepStory(s,"burger",true);press(s,[]);nextDay(s)');assert(!run('s.desk.includes("burger")'));assert(run('s.saved.includes("burger")'));assert(!run('s.desk.includes("training-invite")'));assert(run('s.world.includes("quiet-morning")'));assert(run('stories(s).some(x=>x.id==="white-reheat")'));
assert(!run('stories(s).find(x=>x.id==="white-column").options[0].body.includes("续约讨论期间")'));
run('select(s,"white-advert","white-advert");place(s,"white-advert",0);select(s,"burger","burger-feature");place(s,"burger",1);select(s,"white-reheat","white-reheat");place(s,"white-reheat",2);afternoon(s);press(s,[])');
assert.equal(run('s.editions[2].articles.length'),3);assert(run('s.contacts.coach'));assert.equal(run('s.editions[2].articles.find(a=>a.key==="white-advert").repGain'),0);assert(run('s.events.some(e=>e.title==="本报收到十一份简历")'));
assert(run('replyContact(s,"coach")'));assert(!run('replyContact(s,"coach")'));assert(run('s.contacts.coach.reply.includes("白塔那边怎么找，我不知道")'));const frozen=run('JSON.stringify(s.editions[2])');run('nextDay(s)');assert.equal(run('JSON.stringify(s.editions[2])'),frozen);
// Outcome depends on placement and earlier coverage, not a serious/funny morality rule.
run('s=fresh();s.day=3');assert(!run('stories(s).some(x=>x.id==="burger")'));assert(!run('stories(s).some(x=>x.id==="white-reheat")'));
run('s.materials.reason={text:QUESTIONS.reason.text,day:2,phase:1}');assert(run('stories(s).find(x=>x.id==="white-column").options[0].body.includes("续约讨论期间")'));
assert.equal(run('scarcityReaction(stories(s).find(x=>x.id==="white-advert").options[0],s,false).delta'),0);
assert(run('scarcityReaction(stories(s).find(x=>x.id==="white-advert").options[0],s,true).delta>0'));
run('s=fresh();s.day=2;s.phase=1;receive(s,"martin");s.day=3');assert.equal(run('scarcityReaction(stories(s).find(x=>x.id==="burger").options[0],s,false).delta'),0);
run('s.editions.push({articles:[{topic:"training",key:"training-hours"}]})');assert(run('scarcityReaction(stories(s).find(x=>x.id==="burger").options[0],s,false).delta>0'));
console.log('PASS: sourced burger, advance notice, stored draft, conditional reheat/comment, three mixed slots, satire payoff and actionable coach contact.');
