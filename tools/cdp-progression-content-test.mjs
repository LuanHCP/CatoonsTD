import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
const endpoint=process.argv[2]||'http://127.0.0.1:9374',base=process.argv[3]||'http://127.0.0.1:4394';
const target=await(await fetch(endpoint+'/json/new?'+encodeURIComponent(base+'/?testHooks=1'),{method:'PUT'})).json();
const socket=new WebSocket(target.webSocketDebuggerUrl),pending=new Map(),errors=[];let serial=0;
socket.addEventListener('message',({data})=>{const m=JSON.parse(data);if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);const p=pending.get(m.id);if(p){pending.delete(m.id);m.error?p.reject(Error(m.error.message)):p.resolve(m.result);}});
await new Promise(resolve=>socket.addEventListener('open',resolve,{once:true}));
const call=(method,params={})=>new Promise((resolve,reject)=>{const id=++serial;pending.set(id,{resolve,reject});socket.send(JSON.stringify({id,method,params}));});
const run=async expression=>{const r=await call('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value;};
async function until(expression){for(let i=0;i<100;i++){if(await run(expression))return;await new Promise(r=>setTimeout(r,50));}throw Error('Timeout '+expression+' '+JSON.stringify(errors));}
const click=selector=>run(`document.querySelector(${JSON.stringify(selector)}).click()`);
const reload=async()=>{await run("history.replaceState(null,'','#hub')");await call('Page.reload',{ignoreCache:true});await until("document.body.dataset.screen==='hub'&&Boolean(window.__CatoonsTest)");await run("window.accountXp=()=>profile.xp+Array.from({length:profile.level-1},(_,i)=>requiredXp(i+1)).reduce((a,b)=>a+b,0);window.fresh=()=>{profile=cloneDefaultProfile();profile.level=15;profile.matchTutorialSeen=true;saveProfile();}");};
async function touch(selector){
 await run(`document.querySelector(${JSON.stringify(selector)}).scrollIntoView({block:'center'})`);
 const p=await run(`(()=>{const b=document.querySelector(${JSON.stringify(selector)}),r=b.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;return{x,y,hit:document.elementFromPoint(x,y)?.closest('button')===b,h:r.height};})()`);
 assert(p.hit&&p.h>=28,'Unreachable control '+selector+JSON.stringify(p));
 await call('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:p.x,y:p.y}]});await call('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
}
try{
 await call('Runtime.enable');await until('Boolean(window.__CatoonsTest)');await run("localStorage.setItem('catoonsTD_lang','pt')");await reload();
 await run(`window.accountXp=()=>profile.xp+Array.from({length:profile.level-1},(_,i)=>requiredXp(i+1)).reduce((a,b)=>a+b,0);
   window.fresh=()=>{profile=cloneDefaultProfile();profile.level=15;profile.matchTutorialSeen=true;saveProfile();};fresh();`);
 // Accounting fixtures exercise the real completion path, independently of combat balance.
 const xp=await run(`(()=>{
   const t=__CatoonsTest,results=[];
   for(const [map,difficulty,expected] of [['grove','easy',160],['grove','easy',80],['grove','normal',260],['grove','hard',420],['meadow','easy',160]]){
     personalTd.loadSelection(map,difficulty,'campaign');const before=accountXp();t.completeMap();
     results.push(accountXp()-before);const paid=accountXp();t.completeMap();if(accountXp()!==paid)throw Error('Duplicate completion paid XP');
   }
   personalTd.loadSelection('creek','easy','random');const before=accountXp();t.completeMap();results.push(accountXp()-before);
   return results;
 })()`);
 assert.deepEqual(xp,[160,80,260,420,160,80]);await reload();
 assert.equal(await run(`(()=>{personalTd.loadSelection('grove','easy','campaign');const before=accountXp();__CatoonsTest.completeMap();return accountXp()-before;})()`),80,'Reload paid a first win twice');
 // A guest earns their own first-clear bonus once, even if the host has already cleared that map.
 assert.deepEqual(await run(`(()=>{
   fresh();profile.maps.grove.cleared.easy=true;personalTd.loadSelection('grove','easy','campaign');__CatoonsTest.completeMap();
   const snapshot=structuredClone(__CatoonsTest.lanSnapshot()),lan=CatoonsLan,descriptors=Object.getOwnPropertyDescriptors(lan);
   profile=cloneDefaultProfile();profile.matchTutorialSeen=true;const before=accountXp();
   try{
     for(const [key,value] of Object.entries({connected:true,isHost:false,isGuest:true,role:'guest',localPlayerId:'p2',players:['host','p2']}))Object.defineProperty(lan,key,{value,configurable:true});
     __CatoonsTest.applyLanSnapshot(snapshot);const first=accountXp()-before;
     __CatoonsTest.applyLanSnapshot(snapshot);return {first,again:accountXp()-before,cleared:profile.maps.grove.cleared.easy};
   }finally{Object.defineProperties(lan,descriptors);}
 })()`),{first:80,again:80,cleared:true});

 // Actual wave generation uses each identity. Intro/training/endless retain their own rules.
 const identities=await run(`(()=>{
   fresh();const t=__CatoonsTest,s=t.state,out={};
   personalTd.loadSelection('fork','normal','campaign');s.wave=4;personalTd.startWave();
   out.fork=s.spawn.slice(0,8).map(e=>e.path);
   personalTd.loadSelection('storm','normal','campaign');s.wave=3;personalTd.startWave();
   out.storm=s.spawn.slice(0,6).map(e=>({at:e.at,kind:e.kind}));
   personalTd.loadSelection('blind','normal','campaign');s.wave=17;personalTd.startWave();out.blind=s.spawn[4].kind;
   personalTd.loadSelection('blind','easy','campaign');s.wave=8;personalTd.startWave();out.easyArmor=s.spawn.some(e=>e.armored);
   personalTd.loadSelection('church','normal','campaign');s.wave=7;personalTd.startWave();out.church=s.spawn.slice(0,4).map(e=>[e.kind,e.path]);
   personalTd.loadSelection('storm','normal','training');out.training=t.enemyKind(4,1)!=='fast'||t.pickEnemyPath(4,1)===1;
   return out;
 })()`);
 assert.deepEqual(identities.fork,[0,0,0,1,0,0,0,1]);
 assert.deepEqual(identities.storm.map(e=>e.at),[0,.12,.24,.36,.48,2.2]);assert.equal(identities.storm[1].kind,'fast');
 assert.equal(identities.blind,'camoArmored');assert.equal(identities.easyArmor,false);
 assert.deepEqual(identities.church,[['angel',0],['angel',1],['healer',0],['healer',1]]);

 // Clear event waves with test actions; use real spawning, shields, payments and victory routing.
 for(const [variant,rounds,cans,medal] of [['easy',30,5,'eventEasyVictor'],['normal',60,16,'eventVictor'],['insane',60,48,'insaneVictor']]){
   const event=await run(`(()=>{
     fresh();const t=__CatoonsTest,s=t.state;personalTd.loadSelection('grove','${variant==='easy'?'easy':'normal'}','boss-event','${variant}','spine');setScreen('game');
     const full=t.makeDailyBoss(${rounds}).maxHp,appearances=[];
     while(s.wave<t.matchRounds()&&!s.completed){
       personalTd.startWave();const boss=s.spawn.find(e=>e.eventBoss);
       if(boss){boss.id=s.nextEnemyId++;appearances.push({round:s.wave,fraction:boss.lifeFraction,hp:boss.maxHp/full});for(let i=0;i<12&&!boss.dead;i++)t.damageEnemy(boss,1e9,{sourceType:'laser',universalPop:true,breaksArmor:true,detectsCamo:true});if(!boss.dead)throw Error('Boss did not complete four shields');}
       s.spawn=[];s.enemies=[];t.update(0,0);
     }
     const paid=profile.salmonCans;t.completeBossEvent();
     return {rounds:s.wave,won:s.completed,cans:paid,duplicate:profile.salmonCans,appearances,medals:profile.honors.medals,
       text:document.querySelector('#result-summary').textContent};
   })()`);
   assert.equal(event.won,true);assert.equal(event.rounds,rounds);assert.equal(event.cans,cans);assert.equal(event.duplicate,cans);assert(event.medals.includes(medal));
   assert.deepEqual(event.appearances.map(e=>e.round),variant==='easy'?[30]:[20,40,60]);
   assert.deepEqual(event.appearances.map(e=>e.fraction),variant==='easy'?[1]:[.5,.75,1]);
   for(const appearance of event.appearances)assert(Math.abs(appearance.hp-appearance.fraction)<.0001);
   assert.match(event.text,variant==='easy'?/1\/1/:/3\/3/);
   if(variant==='easy')assert(!event.medals.includes('eventVictor'));
 }
 const scale=await run(`(()=>{
   const t=__CatoonsTest,s=t.state,out=[];
   for(const players of [1,2,3,4]){s.matchPlayers=players;s.eventVariant='normal';const a=t.makeDailyBoss(20);s.eventVariant='insane';const b=t.makeDailyBoss(20);out.push(b.maxHp===a.maxHp*5&&b.bossShieldMax===a.bossShieldMax*5);}
   return out;
 })()`);assert.deepEqual(scale,[true,true,true,true]);
 const eclipse=await run(`(()=>{
   fresh();const t=__CatoonsTest;personalTd.loadSelection('grove','easy','boss-event','easy','eclipse');t.state.wave=30;t.completeBossEvent();
   return {easy:profile.honors.medals.includes('eclipseEasyVictor'),full:profile.honors.medals.includes('eclipseVictor'),pure:profile.honors.medals.includes('eclipsePure')};
 })()`);assert.deepEqual(eclipse,{easy:true,full:false,pure:false});

 // Legacy saved event keeps the old boss scaling and sixty-wave schedule.
 await run("fresh();personalTd.loadSelection('grove','normal','boss-event','normal');__CatoonsTest.state.wave=19;setScreen('game')");
 await click('#td-exit');await click('#menu-save-lobby');
 await run("delete profile.checkpoints['boss-event'].eventRulesVersion;saveProfile()");await reload();await click('[data-checkpoint-mode="boss-event"]');
 assert.deepEqual(await run(`({legacy:__CatoonsTest.eventRules().legacy,rounds:__CatoonsTest.matchRounds(),scale:__CatoonsTest.makeDailyBoss(20).bossScale})`),{legacy:true,rounds:60,scale:120});

 // Sum real losses over different rounds, preserve them in checkpoints, and show no tactical advice.
 await run(`fresh();personalTd.loadSelection('church','hard','campaign');setScreen('game');
   const t=__CatoonsTest;for(let i=0;i<6;i++)t.recordLeak({round:2,path:0,kind:'normal',hp:1},1);
   t.recordLeak({round:3,path:1,kind:'camo',hp:4},4);t.recordLeak({round:4,path:1,kind:'camo',hp:4},4);`);
 await click('#td-exit');await click('#menu-save-lobby');await reload();await click('[data-checkpoint-mode="campaign"]');
 assert.equal(await run('Object.values(__CatoonsTest.state.leakTotals).reduce((n,r)=>n+r.lives,0)'),14);
 await run('__CatoonsTest.state.defeatShown=true;__CatoonsTest.showResult(false)');
 assert.match(await run("document.querySelector('.leak-leader-report').textContent"),/Camuflado.*Amarelo.*8.*2/);
 assert.doesNotMatch(await run("document.querySelector('.leak-leader-report').textContent"),/Sniper|Experimente|recomenda|Use /i);
 assert.equal(await run('Object.values(__CatoonsTest.lanSnapshot().leakTotals).reduce((n,r)=>n+r.lives,0)'),14);
 await run("for(let i=0;i<2;i++)__CatoonsTest.recordLeak({round:5,path:0,kind:'normal',hp:1},1);__CatoonsTest.showResult(false)");
 assert.equal(await run("document.querySelectorAll('.leak-leader-report li').length"),2);
 await run('__CatoonsTest.showResult(true)');assert.equal(await run("Boolean(document.querySelector('.leak-leader-report'))"),false);

 for(const [width,height,mobile] of [[1366,768,false],[911,512,false],[844,390,true],[390,844,true],[320,568,true]]){
   await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile});await call('Emulation.setTouchEmulationEnabled',{enabled:mobile});
   await run("fresh();eventVariant='easy';setScreen('event')");
   assert.equal(await run("document.querySelector('.event-variant-picker').scrollWidth<=document.querySelector('.event-variant-picker').clientWidth+2"),true,'Event overflow '+width);
   await (mobile?touch('[data-event-variant="normal"]'):click('[data-event-variant="normal"]'));
   assert.match(await run("document.querySelector('#event-description').textContent"),/50% \/ 75% \/ 100%/);
   await run("lobbySelection={map:'church',difficulty:'normal',mode:'campaign',category:'impossible'};setScreen('play')");
   assert.equal(await run("!document.querySelector('#map-identity').hidden&&document.querySelector('#map-identity').scrollWidth<=document.querySelector('#map-identity').clientWidth+2"),true,'Identity overflow '+width);
   await run("personalTd.loadSelection('church','normal','campaign');__CatoonsTest.recordLeak({round:1,path:0,kind:'camo',hp:4},4);__CatoonsTest.showResult(false)");
   const button=await run("document.querySelector('#result-lobby').getBoundingClientRect().toJSON()");assert(button.bottom<=height&&button.top>=0);
   await click('#result-lobby');
 }
 await call('Emulation.setDeviceMetricsOverride',{width:1366,height:768,deviceScaleFactor:1,mobile:false});
 await run("fresh();eventVariant='normal';setScreen('event')");
 await new Promise(resolve=>setTimeout(resolve,250));let shot=await call('Page.captureScreenshot',{format:'png'});writeFileSync('release/preview/catoons-v0370-event.png',Buffer.from(shot.data,'base64'));
 await run("lobbySelection={map:'church',difficulty:'normal',mode:'campaign',category:'impossible'};setScreen('play');document.querySelector('#map-identity').scrollIntoView({block:'center'})");
 await new Promise(resolve=>setTimeout(resolve,250));shot=await call('Page.captureScreenshot',{format:'png'});writeFileSync('release/preview/catoons-v0370-map-identity.png',Buffer.from(shot.data,'base64'));
 await run("localStorage.setItem('catoonsTD_lang','en')");await reload();await run("setScreen('event')");assert.match(await run("document.querySelector('#event-description').textContent"),/One invasion at round 30/);
 assert.deepEqual(errors,[]);
 console.log('OK: first-win XP per map/difficulty, repeat and reload safety, guest bonus once, four authored map identities, Easy R30, Hard/Insane R20/40/60 at 50/75/100%, rewards and medals, legacy saves, complete-match leak rankings/ties, neutral text, five viewport sizes and English.');
}finally{try{await call('Page.close');}catch{}socket.close();}
