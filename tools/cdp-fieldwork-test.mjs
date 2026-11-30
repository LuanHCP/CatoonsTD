import assert from 'node:assert/strict';

const endpoint=process.argv[2]||'http://127.0.0.1:9231';
const base=process.argv[3]||'http://127.0.0.1:4200';
const url=base+'/?testHooks=1';
const target=await (await fetch(endpoint+'/json/new?'+encodeURIComponent(url),{method:'PUT'})).json();
const socket=new WebSocket(target.webSocketDebuggerUrl);
const pending=new Map(),errors=[];
let id=0;
socket.addEventListener('message',event=>{
  const m=JSON.parse(event.data);
  if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);
  const request=pending.get(m.id);
  if(request){pending.delete(m.id);m.error?request.reject(new Error(m.error.message)):request.resolve(m.result);}
});
await new Promise(resolve=>socket.addEventListener('open',resolve,{once:true}));
const call=(method,params={})=>new Promise((resolve,reject)=>{
  const key=++id;pending.set(key,{resolve,reject});socket.send(JSON.stringify({id:key,method,params}));
});
const run=async expression=>{
  const r=await call('Runtime.evaluate',{expression,returnByValue:true});
  if(r.exceptionDetails)throw new Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);
  return r.result.value;
};
async function waitFor(expression){
  for(let i=0;i<80;i++){
    if(await run(expression))return;
    await new Promise(resolve=>setTimeout(resolve,50));
  }
  throw new Error('Timed out: '+expression);
}
const click=selector=>run(`document.querySelector(${JSON.stringify(selector)}).click()`);
const screen=name=>waitFor(`document.body?.dataset.screen==='${name}'`);
async function tapResult(selector){
  await waitFor("document.querySelector('#result-screen .result-card').getAnimations().every(animation=>animation.playState==='finished')");
  const target=await run(`(()=>{
    const button=document.querySelector(${JSON.stringify(selector)}),rect=button.getBoundingClientRect();
    const x=rect.left+rect.width/2,y=rect.top+rect.height/2;
    const hit=document.elementFromPoint(x,y);
    return {x,y,rect:rect.toJSON(),viewportHeight:visualViewport.height,
      hit:hit?.id||hit?.className,buttonHit:hit?.closest('button')===button};
  })()`);
  const {rect,viewportHeight,buttonHit,x,y}=target;
  assert(rect.width>0&&rect.height>=43.9&&rect.top>=0&&rect.bottom<=viewportHeight&&buttonHit,
    selector+' must be visible and tappable without scrolling: '+JSON.stringify(target));
  const point={x,y};
  await call('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point]});
  await call('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
}
const reload=async()=>{
  await call('Page.reload',{ignoreCache:true});await screen('hub');await waitFor('Boolean(window.__CatoonsTest)');
};

try{
  await call('Runtime.enable');
  await waitFor('Boolean(window.__CatoonsTest)');
  await run("localStorage.setItem('catoonsTD_lang','pt')");
  await reload();
  await run("profile=cloneDefaultProfile();profile.matchTutorialSeen=true;saveProfile();");
  await click('[data-screen="missions"]');
  assert.equal(await run("document.querySelectorAll('#daily-missions article').length"),3);
  assert.equal(await run(`(()=>{
    const p=cloneDefaultProfile(),d=new Date('2026-11-09T02:59:59Z'),next=new Date('2026-11-09T03:00:00Z');
    const before=Fieldwork.period(d),after=Fieldwork.period(next);
    if(before.dayKey!=='2026-11-08'||after.dayKey!=='2026-11-09'||before.weekKey===after.weekKey)return false;
    p.missions={...Fieldwork.normalize(null,after),weekly:9};
    const task=after.tasks[0],count={[task.id]:task.goal};
    const paid=Fieldwork.advance(p,count,after),again=Fieldwork.advance(p,count,after);
    return paid===task.coins+Fieldwork.weeklyCoins&&again===0&&p.honors.medals.includes('weeklyDefender');
  })()`),true);
  await click('[data-screen="tutorial"]');
  assert.equal(await run("document.querySelectorAll('#tutorial-balloons .undiscovered').length"),17);
  await click('[data-screen="play"]');await click('#play-enter');await screen('game');
  await click('[data-td-tower="dart"]');
  assert(await run('[[200,110],[400,110],[700,105],[450,460]].some(([x,y])=>__CatoonsTest.placeTower(x,y))'));
  await click('#td-start');
  assert(await run(`(()=>{
    const t=__CatoonsTest,s=t.state;t.update(.02,0);t.usePower('frenzy');
    return profile.discoveries.includes('normal')&&profile.inventory.frenzy===1&&s.pendingPowers.frenzy===1&&profile.checkpoints.campaign.towers.length===1;
  })()`));
  await reload();
  await click('[data-checkpoint-mode="campaign"]');await screen('game');
  assert(await run(`(()=>{
    const s=__CatoonsTest.state;return s.wave===0&&s.towers.length===1&&s.towers[0].type==='dart'&&profile.inventory.frenzy===1;
  })()`));
  await click('#td-start');
  assert(await run(`(()=>{
    const t=__CatoonsTest,s=t.state;t.usePower('frenzy');
    s.spawn=[];s.enemies=[];t.update(0,0);
    return profile.checkpoints.campaign.wave===1&&profile.inventory.frenzy===0&&profile.missions.progress.rounds===1;
  })()`));
  assert(await run(`(()=>{
    const t=__CatoonsTest,s=t.state,previous=s.wave;
    s.wave=6;t.update(0,0);
    const warns=document.querySelector('#next-wave-alert').textContent.includes('Primeiros camuflados');
    s.wave=previous;t.update(0,0);
    return warns;
  })()`),'Upcoming wave warning must mention the first camouflaged enemies');
  await click('#td-exit');await click('#menu-save-lobby');await screen('hub');
  await run("profile.level=20;eventVariant='normal';saveProfile()");
  await click('[data-screen="event"]');await click('#event-start');await screen('game');
  const event=await run(`(()=>{
    const t=__CatoonsTest,s=t.state;return {boss:s.eventBossId,id:s.matchId,firstHp:t.makeDailyBoss(20).maxHp};
  })()`);
  await click('#td-exit');await click('#menu-save-lobby');await screen('hub');
  await click('[data-go-screen="training"]');await click('#training-enter');await screen('game');
  assert(await run("__CatoonsTest.state.mode==='training'&&__CatoonsTest.state.money===100000"));
  assert(await run(`(()=>{
    const t=__CatoonsTest;t.state.eventBossId=${JSON.stringify(event.boss)};
    return t.makeDailyBoss(20).maxHp===${event.firstHp};
  })()`),'Training invasion should use the event HP');
  const before=await run('JSON.stringify(profile)');
  for(const [width,height,mobile] of [[1366,768,false],[844,390,true],[390,844,true]]){
    await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile});
    assert(await run(`(()=>{
      const e=document.querySelector('#training-enemy'),r=e.getBoundingClientRect();
      const b=document.querySelector('#td-start').getBoundingClientRect();
      return r.width>20&&r.height>15&&r.right<=innerWidth+2&&b.right<=innerWidth+2&&b.bottom<=innerHeight+2;
    })()`),'Training controls at '+width+'×'+height);
  }
  await call('Emulation.setDeviceMetricsOverride',{width:844,height:390,deviceScaleFactor:1,mobile:true});
  const launch=await run(`(()=>{
    const e=document.querySelector('#training-enemy');e.value='eclipse';e.dispatchEvent(new Event('change'));
    document.querySelector('#training-pack').value='60';
    const r=document.querySelector('#td-start').getBoundingClientRect();
    return {x:r.x+r.width/2,y:r.y+r.height/2};
  })()`);
  await call('Input.dispatchMouseEvent',{...launch,type:'mousePressed',button:'left',clickCount:1});
  await call('Input.dispatchMouseEvent',{...launch,type:'mouseReleased',button:'left',clickCount:1});
  assert(await run(`(()=>{
    const t=__CatoonsTest,s=t.state,boss=s.spawn[0]||s.enemies[0];
    if(boss?.raidBoss!=='eclipse'||boss.round!==60)return false;
    t.usePower('frenzy');
    for(let i=0;i<4;i++)t.damageEnemy(boss,1e9,{sourceType:'laser'});
    t.update(0,0);
    document.querySelector('#training-clear').click();
    return boss.dead&&!s.waveActive&&s.enemies.length===0;
  })()`));
  assert.equal(await run('JSON.stringify(profile)'),before,'Training changed profile progress');
  await click('#td-exit');await click('#menu-lobby');await screen('training');
  await click('[data-screen="hub"]');
  assert.equal(await run("document.querySelectorAll('[data-checkpoint-mode]').length"),2);
  await click('[data-checkpoint-mode="boss-event"]');await screen('game');
  assert(await run(`__CatoonsTest.state.eventBossId===${JSON.stringify(event.boss)}&&__CatoonsTest.state.matchId===${JSON.stringify(event.id)}`));
  await run('__CatoonsTest.state.wave=19;__CatoonsTest.state.lastFarmPaidWave=19;');
  const killInvasion=`(()=>{
    const t=__CatoonsTest,s=t.state;
    personalTd.startWave();
    const boss=s.spawn.find(e=>e.eventBoss);
    boss.id=5000;
    for(let i=0;i<8&&!boss.dead;i++)t.damageEnemy(boss,1e9,{sourceType:'laser',detectsCamo:true,breaksArmor:true});
    return boss.dead&&profile.salmonCans===0&&s.pendingBossRewards.length===1;
  })()`;
  assert(await run(killInvasion),'Boss reward should wait for a safe checkpoint');
  await reload();
  await click('[data-checkpoint-mode="boss-event"]');await screen('game');
  assert(await run(killInvasion),'Invasion should replay cleanly after reload');
  assert(await run(`(()=>{
    const t=__CatoonsTest,s=t.state;s.spawn=[];s.enemies=[];t.update(0,0);
    return profile.salmonCans===3&&profile.checkpoints['boss-event'].wave===20;
  })()`),'Boss reward should settle once with the checkpoint');
  assert.deepEqual(await run(`(()=>{
    personalTd.loadSelection('church','hard','campaign');setScreen('game');
    const t=__CatoonsTest,s=t.state;
    s.lives=12;s.wave=6;personalTd.startWave();personalTd.startWave();
    const leak=(round,path,kind,hp)=>({round,path,kind,hp,maxHp:hp,d:10000,speed:0,id:s.nextEnemyId++});
    s.spawn=[];
    s.enemies=[leak(7,0,'camo',4),leak(8,1,'fast',3),leak(7,1,'normal',1),leak(7,1,'normal',1)];
    t.update(0,0);
    return {lives:s.lives,report:profile.checkpoints.campaign.worstLeak};
  })()`),{lives:3,report:{round:7,lives:6,routes:{0:{lives:4,enemies:{camo:1}},1:{lives:2,enemies:{normal:2}}}}});
  await reload();
  await click('[data-checkpoint-mode="campaign"]');await screen('game');
  await call('Emulation.setDeviceMetricsOverride',{width:844,height:390,deviceScaleFactor:1,mobile:true});
  const defeatReport=await run(`(()=>{
    const t=__CatoonsTest,s=t.state;
    profile.secretUnlocks.mister=true;
    personalTd.startWave();
    const enemy=s.spawn[0];enemy.d=10000;enemy.hp=6;
    s.enemies=[enemy];s.spawn=[];
    t.update(0,0);
    const report=document.querySelector('.defeat-report');
    const card=report.closest('.result-card'),box=card.getBoundingClientRect();
    return {defeat:s.defeatShown,hostSnapshot:t.lanSnapshot().worstLeak?.round,
      summary:report.querySelector('p').textContent,
      right:report.querySelector('li').textContent,
      bottom:report.querySelector('li:nth-child(2)').textContent,
      fits:box.width<=innerWidth&&card.scrollWidth<=card.clientWidth+2};
  })()`);
  assert.equal(defeatReport.defeat,true);
  assert.equal(defeatReport.hostSnapshot,7);
  assert.match(defeatReport.summary,/Rodada 7 · 6 vidas perdidas|Round 7 · 6 lives lost/);
  assert.match(defeatReport.right,/Saída à direita · 4 vidas perdidas1× Camuflado|Right exit · 4 lives lost1× Camo/);
  assert.match(defeatReport.bottom,/Saída embaixo · 2 vidas perdidas2× Balão comum|Bottom exit · 2 lives lost2× Basic balloon/);
  assert.equal(defeatReport.fits,true);
  assert(await run(`(()=>{
    const t=__CatoonsTest;
    t.showResult(true);
    const victoryHidesReport=!document.querySelector('.defeat-report');
    personalTd.loadSelection('church','hard','campaign');
    return victoryHidesReport&&t.state.worstLeak===null;
  })()`),'Victory or restart displayed a previous defeat report');

  await run("profile=cloneDefaultProfile();profile.matchTutorialSeen=true;saveProfile();setScreen('hub')");
  await click('[data-scenarios="hub"] [data-scenario-action="intro"]');
  await screen('game');
  const intro=await run(`(()=>{
    const t=__CatoonsTest,s=t.state,rules=Fieldwork.intro,coins=profile.coins;
    const roster=[...document.querySelectorAll('[data-td-tower]:not([hidden])')].map(b=>b.dataset.tdTower);
    if(s.mode!=='intro'||s.money!==rules.money||roster.join()!==rules.roster.join())throw Error('Intro setup failed');
    for(const [type,x,y] of [['dart',255,290],['burst',140,295],['frost',265,416]]){
      s.selected=type;if(!t.placeTower(x,y))throw Error(s.msg);
    }
    const dart=s.towers[0];s.selectedTower=dart.id;personalTd.upgradeDartPath(0);
    if(!dart.paths[0])throw Error('Could not afford the first upgrade');
    let boss,ticks=0;
    for(let round=1;round<=rules.rounds;round++){
      if(round===2){s.selected='dart';if(!t.placeTower(130,175))throw Error(s.msg);}
      for(const tower of s.towers){
        s.selectedTower=tower.id;
        if(tower.type==='dart')personalTd.upgradeDartPath(0);
        else if(tower.type==='burst'&&round>=4)t.upgradeBurstPath(0);
      }
      personalTd.startWave();
      if(round===1){personalTd.startWave();if(s.wave!==1)throw Error('Patrol allowed overlapping rounds');}
      if(round===rules.rounds)boss=s.spawn.find(enemy=>enemy.kind==='boss');
      for(let i=0;i<800&&s.waveActive&&s.lives>0;i++){t.update(.1,1000);ticks++;}
    }
    return {won:s.completed,rounds:s.wave,bossHp:boss?.maxHp,coins:profile.coins-coins,
      introWon:profile.scenarios.introWon,stars:totalStars(),xp:profile.xp,ticks};
  })()`);
  const {ticks,...introResult}=intro;
  assert.deepEqual(introResult,{won:true,rounds:7,bossHp:62,coins:45,introWon:true,stars:0,xp:0});
  assert(ticks<2400,'Intro exceeded four minutes of simulated combat');
  await call('Emulation.setTouchEmulationEnabled',{enabled:true});
  await tapResult('#result-lobby');
  await screen('hub');
  assert.equal(await run("document.querySelector('#result-screen').getAttribute('aria-hidden')"),'true');
  await click('[data-scenarios="hub"] [data-scenario-action="details"]');
  await screen('missions');
  await click('[data-scenarios="missions"] [data-scenario-action="weekly"]');
  await screen('game');
  const weekly=await run(`(()=>{
    const t=__CatoonsTest,s=t.state,rules=personalTd.scenarioRules();
    if(s.mode!=='weekly'||s.wave!==0||s.lives!==rules.lives)throw Error('Weekly launch failed');
    const roster=[...document.querySelectorAll('[data-td-tower]:not([hidden])')].map(b=>b.dataset.tdTower);
    if(roster.length!==4||!roster.every(id=>rules.roster.includes(id)))throw Error('Weekly roster on the dock is wrong');
    if(!document.querySelector('.td-hero-slot').hidden||!document.querySelector('.power-hotbar-wrap').hidden)throw Error('Weekly controls showed unavailable items');
    s.selected='litter';if(t.placeTower(100,60))throw Error('Restricted cat was accepted');
    const funds=s.money;profile.inventory.cash=2;t.usePower('cash');
    if(s.money!==funds||profile.inventory.cash!==2)throw Error('Weekly used a backpack power');
    const type=rules.roster[0];profile.mastery[type].level=50;
    if(t.towerStats({type,level:1,paths:[0,0,0]}).masteryMax)throw Error('Weekly used permanent mastery');
    const points=[];for(let y=80;y<580;y+=65)for(let x=65;x<1050;x+=65)points.push([x,y]);
    const place=id=>{s.selected=id;return points.some(([x,y])=>t.placeTower(x,y));};
    s.money=20000;
    for(let i=0;i<rules.perType;i++)if(!place(type))throw Error('Could not fill per-type slots');
    if(place(type))throw Error('Exceeded per-type limit');
    for(const id of rules.roster.slice(1)){
      for(let i=0;i<rules.perType&&s.towers.length<rules.limit;i++)if(!place(id))throw Error('Could not fill team slots');
    }
    if(place(rules.roster.at(-1)))throw Error('Exceeded total team limit');
    // Use the real wave and completion path with a nearly finished field.
    const coins=profile.coins,cans=profile.salmonCans;
    s.wave=rules.rounds-1;personalTd.startWave();
    const boss=s.spawn.find(enemy=>enemy.kind==='boss');
    if(!boss||boss.maxHp!==rules.bossHp)throw Error('Wrong weekly boss');
    s.spawn=[];s.enemies=[boss];t.damageEnemy(boss,1e6,{sourceType:'burst',breaksArmor:true});t.update(0,0);
    const persisted=normalizeProfile(JSON.parse(localStorage.getItem(SAVE_KEY)));
    return {won:s.completed,coins:profile.coins-coins,cans:profile.salmonCans-cans,
      saved:persisted.scenarios.weeklyWins.includes(rules.weekKey),
      medal:persisted.honors.medals.includes('weeklyChallengeVictor'),
      duplicate:Fieldwork.awardScenario(persisted,rules)};
  })()`);
  assert.deepEqual(weekly,{won:true,coins:100,cans:0,saved:true,medal:true,duplicate:0});
  await call('Emulation.setDeviceMetricsOverride',{width:568,height:256,deviceScaleFactor:1,mobile:true});
  assert(await run(`(()=>{
    const content=document.querySelector('.result-content'),button=document.querySelector('#result-lobby');
    const initialY=button.getBoundingClientRect().top;
    content.scrollTop=content.scrollHeight;
    return content.scrollTop>0&&button.getBoundingClientRect().top===initialY;
  })()`),'Scrolling the victory report must keep the footer in place');
  await tapResult('#result-lobby');
  await screen('missions');
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
  await run(`(()=>{
    personalTd.loadSelection('grove','easy','campaign');setScreen('game');
    const t=__CatoonsTest,s=t.state;
    s.wave=mapRounds('grove','easy')-1;personalTd.startWave();
    s.enemies=[];s.spawn=[];t.update(0,0);
  })()`);
  const nextMap=await run("document.querySelector('#result-next').dataset.nextMap");
  assert(nextMap,'Campaign victory should offer the next map');
  await tapResult('#result-next');
  await waitFor(`__CatoonsTest.state.map===${JSON.stringify(nextMap)}&&!document.querySelector('#result-screen').classList.contains('visible')`);
  await call('Emulation.setDeviceMetricsOverride',{width:844,height:390,deviceScaleFactor:1,mobile:true});
  assert.deepEqual(await run(`['2026-11-16','2026-11-23','2026-11-30','2026-12-07'].map(weekKey=>Fieldwork.weeklyChallenge({weekKey}).map)`),
    ['church','storm','toll','church']);

  await run("profile=cloneDefaultProfile();personalTd.loadSelection('grove','easy','campaign');saveProfile();setScreen('hub')");
  await click('[data-select-mode="random"]');
  await screen('play');
  assert(await run(`document.querySelector('[data-game-mode="random"]').getAttribute('aria-pressed')==='true'&&
    document.querySelector('#play-team-options').hidden`),'Mystery shortcut should open solo setup');
  await click('#play-enter');
  await screen('game');
  assert(await run(`(()=> {
    const t=__CatoonsTest,s=t.state,box=document.querySelector('#td-mystery-box');
    const tap=(x,y)=>{
      const canvas=document.querySelector('#personal-td-canvas'),r=canvas.getBoundingClientRect();
      canvas.dispatchEvent(new MouseEvent('click',{clientX:r.left+x*r.width/canvas.width,clientY:r.top+y*r.height/canvas.height}));
    };
    if(s.mode!=='random'||box.hidden||!document.querySelector('.td-hero-slot').hidden||
      document.querySelector('[data-td-tower]:not([hidden])'))throw Error('Wrong mystery dock');
    if(s.money!==380)throw Error('Wrong starting budget');
    s.selected='dart';if(t.placeTower(255,290))throw Error('Direct placement accepted');
    box.click();if(box.getAttribute('aria-pressed')!=='true')throw Error('Box did not arm');
    box.click();if(box.getAttribute('aria-pressed')!=='false')throw Error('Box did not cancel');
    const offensive=Object.keys(types).filter(id=>id!=='mister'&&types[id].damage>0);
    const random=Math.random;let rolls=0;
    try{
      Math.random=()=>{rolls++;return (offensive.indexOf('sniper')+.5)/offensive.length;};
      box.click();
      const road=t.pointAt(90,0);tap(road.x,road.y);
      if(s.money!==380||rolls||s.towers.length||box.getAttribute('aria-pressed')!=='true')throw Error('Invalid click consumed a box');
      tap(255,290);
    }finally{Math.random=random;}
    return s.towers[0]?.type==='sniper'&&s.towers[0].spent===200&&s.money===180;
  })()`),'Expected Sniper for 200 salmon at a valid placement');
  await reload();
  await click('[data-checkpoint-mode="random"]');
  await screen('game');
  assert.deepEqual(await run(`(()=> {
    const t=__CatoonsTest,s=t.state,box=document.querySelector('#td-mystery-box'),sniper=s.towers[0];
    if(!s.unitPlacedThisMatch||s.money!==180||sniper?.type!=='sniper')throw Error('Mystery checkpoint failed');
    personalTd.startWave();
    for(let tick=0;tick<800&&s.waveActive&&s.lives>0;tick++)t.update(.1,1000);
    if(s.wave!==1||s.waveActive||s.lives<=0||s.money<200)throw Error('First round did not finish with funds for a second box');
    const price=Math.round(SNIPER_PATHS[0].tiers[0].cost*GLOBAL_UPGRADE_PRICE_MULTIPLIER);
    s.money=price;s.selectedTower=sniper.id;personalTd.upgradeSniperPath(0);
    if(sniper.paths[0]!==1||sniper.spent!==200+price||s.money!==0)throw Error('Mystery upgrade cost changed');
    t.sellSelectedTower();
    if(s.money!==Math.floor((200+price)/2))throw Error('Incorrect mystery refund');
    const random=Math.random,all=Object.keys(types);
    const draw=(pool,id,x,y)=>{
      Math.random=()=> (pool.indexOf(id)+.5)/pool.length;
      s.money=200;box.click();
      if(!t.placeTower(x,y)||s.money!==0||s.towers.at(-1).type!==id)throw Error('Wrong draw: '+id);
    };
    try{
      draw(all,'litter',255,290);
      draw(all.filter(id=>id!=='litter'),'demonking',140,295);
    }finally{Math.random=random;}
    const statsBefore={level:profile.level,xp:profile.xp,coins:profile.coins};
    s.wave=mapRounds('grove','easy')-1;personalTd.startWave();s.enemies=[];s.spawn=[];t.update(0,0);
    return {won:s.completed,stars:mapStars('grove'),secret:profile.secretUnlocks.demonking,
      rewarded:(profile.level>statsBefore.level||profile.xp>statsBefore.xp)&&profile.coins>statsBefore.coins,
      nextHidden:document.querySelector('#result-next').hidden};
  })()`),{won:true,stars:0,secret:false,rewarded:true,nextHidden:true});
  assert.deepEqual(errors,[]);
  console.log('OK: missions, checkpoints, training, defeat report, mobile victory navigation, first patrol, weekly rotation, and mystery draws, prices, cap, resume, and rewards.');
}finally{
  try{await call('Page.close');}catch{}
  socket.close();
}
