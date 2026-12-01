import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
const endpoint=process.argv[2]||'http://127.0.0.1:9375',base=process.argv[3]||'http://127.0.0.1:4395';
const target=await(await fetch(endpoint+'/json/new?'+encodeURIComponent(base+'/?testHooks=1'),{method:'PUT'})).json();
const socket=new WebSocket(target.webSocketDebuggerUrl),pending=new Map(),errors=[];let serial=0;
socket.addEventListener('message',({data})=>{const m=JSON.parse(data);if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);const p=pending.get(m.id);if(p){pending.delete(m.id);m.error?p.reject(Error(m.error.message)):p.resolve(m.result);}});
await new Promise(resolve=>socket.addEventListener('open',resolve,{once:true}));
const call=(method,params={})=>new Promise((resolve,reject)=>{const id=++serial;pending.set(id,{resolve,reject});socket.send(JSON.stringify({id,method,params}));});
const run=async expression=>{const r=await call('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value;};
async function until(expression){for(let i=0;i<120;i++){if(await run(expression))return;await new Promise(resolve=>setTimeout(resolve,50));}throw Error('Timeout '+expression+' '+JSON.stringify(errors));}
const click=selector=>run(`document.querySelector(${JSON.stringify(selector)}).click()`);
const reload=async()=>{await run("history.replaceState(null,'','#hub')");await call('Page.reload',{ignoreCache:true});await until("document.body.dataset.screen==='hub'&&Boolean(window.__CatoonsTest)");await setup();};
const setup=()=>run(`window.fresh=()=>{profile=cloneDefaultProfile();profile.level=15;profile.matchTutorialSeen=true;saveProfile();};
 window.begin=()=>{fresh();personalTd.loadSelection('grove','easy','campaign');setScreen('game');__CatoonsTest.state.wave=2;};
 window.clearWave=()=>{const t=__CatoonsTest,s=t.state;s.paused=false;s.spawn=[];s.enemies=[];s.pendingClearCash=0;s.pendingWaveXp=0;t.update(0,0);};
 window.withLan=(role,fn)=>{const lan=CatoonsLan,descriptors=Object.getOwnPropertyDescriptors(lan);try{for(const [key,value] of Object.entries({connected:true,isHost:role==='host',isGuest:role==='guest',role,localPlayerId:role==='host'?'host':'p2',players:['host','p2'],recovering:false,send:()=>{},disconnect:()=>{},setAccepting:()=>{}}))Object.defineProperty(lan,key,{value,configurable:true});return fn();}finally{Object.defineProperties(lan,descriptors);}};`);
async function touch(selector){
 await run(`document.querySelector(${JSON.stringify(selector)}).scrollIntoView({block:'center'})`);
 const p=await run(`(()=>{const b=document.querySelector(${JSON.stringify(selector)}),r=b.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;return{x,y,hit:document.elementFromPoint(x,y)?.closest('button')===b,h:r.height};})()`);
 assert.equal(p.hit&&p.h>=32,true,'Unreachable control '+selector+' '+JSON.stringify(p));
 await call('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:p.x,y:p.y}]});await call('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
}
try{
 await call('Runtime.enable');await until('Boolean(window.__CatoonsTest)');await run("localStorage.setItem('catoonsTD_lang','pt')");await reload();
 const limits=await run(`(()=>{
   begin();const t=__CatoonsTest,s=t.state,out={};const start=s.money;
   out.invalid=t.acceptMarketDeal('bad');out.first=t.acceptMarketDeal('advance');out.advance=s.money-start;out.duplicate=t.acceptMarketDeal('freight');
   personalTd.startWave();out.busy=t.acceptMarketDeal('freight');
   const modified=s.spawn[0].speed,saved=s.marketDeals;s.marketDeals=[];out.speed=modified/t.makeEnemy(3,0).speed;s.marketDeals=saved;
   clearWave();out.second=t.acceptMarketDeal('freight');personalTd.startWave();out.overlap=t.marketModifiers(4);clearWave();
   out.third=t.acceptMarketDeal('bounty');personalTd.startWave();out.stacked=t.marketModifiers(5);const cash=s.money;clearWave();out.freight=s.money-cash;
   out.fourth=t.acceptMarketDeal('advance');out.limit=t.marketReason();const paid=s.money;t.settleMarketDeals();out.freightAgain=s.money-paid;
   personalTd.startWave();clearWave();out.status=s.marketDeals.map(d=>[d.cleared,d.rewarded]);out.beforeVictory=s.progressAwards.filter(r=>r.marketCoins).length;
   s.wave=t.matchRounds();t.completeMap();out.receipts=s.progressAwards.filter(r=>r.marketCoins).map(r=>r.marketCoins);const coins=profile.coins;t.completeMap();out.duplicateWin=profile.coins-coins;
   out.summary=document.querySelector('#result-summary').textContent;return out;
 })()`);
 assert.deepEqual([limits.invalid,limits.first,limits.advance,limits.duplicate,limits.busy],[false,true,300,false,false]);
 assert.equal(limits.speed,1.25);assert.equal(limits.second,true);assert.equal(limits.third,true);assert.deepEqual(limits.overlap,{speed:1.25,count:1.4});
 assert(Math.abs(limits.stacked.count-1.65)<1e-9);assert.equal(limits.stacked.speed,1.15);assert.equal(limits.freight,500);assert.equal(limits.freightAgain,0);
 assert.equal(limits.fourth,false);assert.equal(limits.limit,'limit');assert.deepEqual(limits.status,[[true,true],[true,true],[true,false]]);
 assert.equal(limits.beforeVictory,0);assert.deepEqual(limits.receipts,[60]);assert.equal(limits.duplicateWin,0);assert.match(limits.summary,/3\/3 acordos.*60/);

 // Resume the same match before combat and roll an unfinished wave back without reissuing cash.
 await run("begin();__CatoonsTest.acceptMarketDeal('advance');window.savedMarketMoney=__CatoonsTest.state.money;window.savedMarketMatch=__CatoonsTest.state.matchId");
 const saved=await run('({money:savedMarketMoney,match:savedMarketMatch})');await reload();
 await run("__CatoonsTest.resumeCheckpoint('campaign')");
 assert.deepEqual(await run('({money:__CatoonsTest.state.money,match:__CatoonsTest.state.matchId,deals:__CatoonsTest.state.marketDeals.length,duplicate:__CatoonsTest.acceptMarketDeal("advance")})'),{...saved,deals:1,duplicate:false});
 await run('personalTd.startWave()');await reload();await run("__CatoonsTest.resumeCheckpoint('campaign')");
 assert.equal(await run('__CatoonsTest.state.wave'),2);assert.equal(await run('__CatoonsTest.state.money'),saved.money);
 await run("setScreen('hub');delete profile.checkpoints.campaign.marketDeals;saveProfile()");await reload();await run("__CatoonsTest.resumeCheckpoint('campaign')");assert.equal(await run('__CatoonsTest.state.marketDeals.length'),0);

 // A failed local save cannot consume a negotiation or issue an advance.
 assert.deepEqual(await run(`(()=>{begin();const t=__CatoonsTest,s=t.state,before=s.money,save=saveProfile;try{saveProfile=()=>false;return{accepted:t.acceptMarketDeal('advance'),money:s.money-before,deals:s.marketDeals.length};}finally{saveProfile=save;}})()`),{accepted:false,money:0,deals:0});

 // Delayed rewards require cleared waves; coins additionally require match victory.
 const loss=await run(`(()=>{begin();const t=__CatoonsTest,s=t.state;t.acceptMarketDeal('bounty');personalTd.startWave();clearWave();personalTd.startWave();clearWave();const coins=profile.coins;t.settleMarketDeals(true);s.lives=0;s.defeatShown=true;t.showResult(false);return{coins:profile.coins-coins,paid:s.marketDeals[0].rewarded,report:document.querySelector('#result-details').textContent};})()`);
 assert.equal(loss.coins,0);assert.equal(loss.paid,false);assert.match(loss.report,/Encerrado sem recompensa/);
 assert.deepEqual(await run(`(()=>{begin();const t=__CatoonsTest,s=t.state;t.acceptMarketDeal('freight');personalTd.startWave();clearWave();personalTd.startWave();const cash=s.money;s.lives=0;s.spawn=[];s.enemies=[];s.waveActive=false;t.settleMarketDeals();return{cash:s.money-cash,paid:s.marketDeals[0].rewarded};})()`),{cash:0,paid:false});

 // Only normal balloons change. Campaign bosses, mini bosses and event bosses keep their speed/HP.
 const bosses=await run(`(()=>{
   begin();const t=__CatoonsTest,s=t.state,base={boss:t.makeBoss(4),mini:t.makeMiniBoss(4)};t.acceptMarketDeal('advance');
   const same=(a,b)=>a.speed===b.speed&&a.maxHp===b.maxHp;const campaign=same(base.boss,t.makeBoss(4))&&same(base.mini,t.makeMiniBoss(4));
   personalTd.loadSelection('grove','easy','boss-event','easy','spine');s.wave=28;const boss=t.makeDailyBoss(30);t.acceptMarketDeal('freight');personalTd.startWave();const count=s.spawn.length;clearWave();personalTd.startWave();return{campaign,event:same(boss,t.makeDailyBoss(30)),count,spawnBoss:s.spawn.filter(e=>e.eventBoss).length};
 })()`);assert.equal(bosses.campaign,true);assert.equal(bosses.event,true);assert.equal(bosses.spawnBoss,1);assert(bosses.count>50);

 // Exclusions and late agreements; random mode remains supported.
 assert.deepEqual(await run(`(()=>{fresh();const t=__CatoonsTest,out=[];for(const mode of ['training','infinite','random']){personalTd.loadSelection('grove','easy',mode);t.state.wave=2;out.push(t.acceptMarketDeal('advance'));}personalTd.loadSelection('grove','easy','campaign');t.state.wave=t.matchRounds()-1;out.push(t.acceptMarketDeal('advance'));return out;})()`),[false,false,true,false]);
 assert.deepEqual(await run(`(()=>{fresh();const t=__CatoonsTest,out=[];for(const [mode,rules] of [['intro',Fieldwork.intro],['weekly',Fieldwork.weeklyChallenge()]]){personalTd.loadSelection(rules.map,rules.difficulty,mode,'easy','spine',rules);t.state.wave=2;out.push(t.acceptMarketDeal('advance'),document.querySelector('#td-market').hidden);}return out;})()`),[false,true,false,true]);

 // Host owns acceptance. Cash is per wallet, and replayed guest snapshots cannot pay coins twice.
 const lanResult=await run(`(()=>{
   begin();const t=__CatoonsTest,s=t.state;return withLan('host',()=>{
     s.matchPlayers=2;s.playerWallets={host:720,p2:450};t.acceptMarketDeal('advance');const wallets={...s.playerWallets};
     window.__CatoonsMessageHandler({type:'action',from:'p2',payload:{action:'acceptMarketDeal',id:'freight'}});const forged=s.marketDeals.length;
     s.wave=3;t.acceptMarketDeal('bounty');s.wave=5;s.waveActive=false;s.spawn=[];s.enemies=[];t.settleMarketDeals();s.wave=t.matchRounds();t.completeMap();
     const snapshot=structuredClone(t.lanSnapshot());t.openMarket();const hostPaused=s.paused;t.closeMarket();
     return withLan('guest',()=>{profile=cloneDefaultProfile();profile.level=15;profile.matchTutorialSeen=true;const before=profile.coins;t.applyLanSnapshot(snapshot);const coins=profile.coins-before;t.applyLanSnapshot(snapshot);return{wallets,forged,coins,again:profile.coins-before,guestAccept:t.acceptMarketDeal('advance'),deals:s.marketDeals.length,hostPaused};});
   });
 })()`);
 assert.deepEqual(lanResult.wallets,{host:1020,p2:750});assert.equal(lanResult.forged,1);assert.equal(lanResult.coins,60);assert.equal(lanResult.again,60);assert.equal(lanResult.guestAccept,false);assert.equal(lanResult.deals,2);
 assert.deepEqual(await run(`(()=>{begin();const t=__CatoonsTest,s=t.state;return withLan('host',()=>{t.openMarket();const pause=s.paused;t.closeMarket();return{pause,after:s.paused};});})()`),{pause:false,after:false});

 // Modal closing restores the previous pause state and traps keyboard focus.
 await run('begin();__CatoonsTest.openMarket()');assert.equal(await run('__CatoonsTest.state.paused'),true);
 await run("document.querySelector('#market-back').focus()");
 await call('Input.dispatchKeyEvent',{type:'keyDown',key:'Tab',code:'Tab',windowsVirtualKeyCode:9});
 assert.equal(await run('document.activeElement.id'),'market-close');
 await call('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape',windowsVirtualKeyCode:27});
 assert.equal(await run('__CatoonsTest.state.paused'),false);assert.equal(await run('document.activeElement.id'),'td-market');
 await run('__CatoonsTest.state.paused=true;__CatoonsTest.openMarket();__CatoonsTest.closeMarket()');assert.equal(await run('__CatoonsTest.state.paused'),true);

 for(const [width,height,mobile] of [[1366,768,false],[1093,614,false],[911,512,false],[844,390,true],[667,375,true],[390,844,true],[320,568,true]]){
   await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile});await call('Emulation.setTouchEmulationEnabled',{enabled:mobile});
   await run('begin()');await (mobile?touch('#td-market'):click('#td-market'));
   await (mobile?touch('[data-market-offer="advance"]'):click('[data-market-offer="advance"]'));
   assert.match(await run("document.querySelector('#market-confirmation').textContent"),/Rodada 3.*25% velocidade/);
   const layout=await run("(()=>{const b=document.querySelector('#market-accept'),r=b.getBoundingClientRect(),c=document.querySelector('.market-content'),confirmation=document.querySelector('#market-confirmation').getBoundingClientRect();return{bottom:r.bottom,top:r.top,overflow:c.scrollWidth>c.clientWidth+2,confirmation:confirmation.top>=c.getBoundingClientRect().top-1&&confirmation.bottom<=c.getBoundingClientRect().bottom+1};})()");
   assert.equal(layout.overflow,false,'Market overflow '+width);assert(layout.bottom<=height&&layout.top>=0,'Footer unreachable '+width);
   assert.equal(layout.confirmation,true,'Confirmation not visible '+width);
   if(width===1366||width===844){const shot=await call('Page.captureScreenshot',{format:'png'});writeFileSync('release/preview/catoons-v0380-market-'+width+'.png',Buffer.from(shot.data,'base64'));}
   await (mobile?touch('#market-accept'):click('#market-accept'));assert.equal(await run('__CatoonsTest.state.marketDeals.length'),1);
   await (mobile?touch('#market-back'):click('#market-back'));assert.equal(await run("document.querySelector('#market-modal').getAttribute('aria-hidden')"),'true');
 }
 await run("localStorage.setItem('catoonsTD_lang','en')");await reload();await run('begin();__CatoonsTest.openMarket()');
 assert.match(await run("document.querySelector('#market-title').textContent"),/Fish Market/);
 assert.match(await run("document.querySelector('#market-offers').textContent"),/Risky advance.*now.*speed.*Crowded caravan.*after clearing.*Prestige contract.*victory/s);
 assert.deepEqual(errors,[]);
 console.log('OK: real acceptance/limits, additive risks, cash now/after clearing, victory-only coins, save/resume/rollback/failure, boss immunity, exclusions, host authority, per-wallet co-op rewards, guest receipt replay, pause restoration, touch controls at seven viewports, fixed footer and English.');
}finally{try{await call('Page.close');}catch{}socket.close();}
