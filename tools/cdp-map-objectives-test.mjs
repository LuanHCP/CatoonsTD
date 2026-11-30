import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';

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
  throw new Error('Timed out: '+expression+' errors: '+JSON.stringify(errors)+' state: '+await run('JSON.stringify(document.body?.dataset)'));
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
  await run("history.replaceState(null,'','#hub')");
  await call('Page.reload',{ignoreCache:true});await screen('hub');await waitFor('Boolean(window.__CatoonsTest)');
};

try{
  await call('Runtime.enable');
  await waitFor('Boolean(window.__CatoonsTest)');
  await run("localStorage.setItem('catoonsTD_lang','pt')");
  await reload();
  await run("profile=cloneDefaultProfile();profile.matchTutorialSeen=true;saveProfile();setScreen('play')");
  assert.equal(await run("document.querySelector('#map-objectives').hidden"),false);
  assert.equal(await run("document.querySelectorAll('#map-objectives-list [data-map-objective]').length"),3);
  assert(await run(`(()=>{
    const p=normalizeProfile({coins:700,maps:{grove:{wins:8,cleared:{easy:true,normal:true}}}});
    return p.coins===700&&p.maps.grove.cleared.easy&&p.maps.grove.objectives.easy.length===0;
  })()`),'Historical wins must not grant new objectives');
  for(const [width,height,mobile] of [[1366,768,false],[1093,614,false],[911,512,false],[844,390,true],[390,844,true]]){
    await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile});
    await run("document.querySelector('#map-objectives').open=true;document.querySelector('#map-objectives').scrollIntoView({block:'center'})");
    assert(await run(`(()=>{
      const p=document.querySelector('#map-objectives'),b=p.getBoundingClientRect();
      const s=p.querySelector('summary');s.scrollIntoView({block:'center'});
      const r=s.getBoundingClientRect(),hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);
      return b.width>100&&p.scrollWidth<=p.clientWidth+2&&r.height>=44&&hit?.closest('summary')===s;
    })()`),'Objective details overflow or cannot be clicked at '+width+'x'+height);
  }
  await call('Emulation.setDeviceMetricsOverride',{width:1366,height:768,deviceScaleFactor:1,mobile:false});
  await click('#play-enter');await screen('game');
  const first=await run(`(()=>{
    const t=__CatoonsTest,s=t.state;
    for(const [type,x,y] of [['dart',255,290],['burst',140,295],['frost',265,416]]){
      s.selected=type;if(!t.placeTower(x,y))throw Error(s.msg);
    }
    const budget=Fieldwork.mapObjectives(mapRounds(s.map,s.difficulty),towerPriceMultiplier(s.map))[1].goal;
    window.objectiveCombatRound=()=>{
      for(const tower of s.towers){
        s.selectedTower=tower.id;
        const paths=tower.paths||[0,0,0],path=tower.type==='dart'&&paths[1]<2?1:0;
        const tiers=tower.type==='dart'?DART_PATHS:tower.type==='burst'?BURST_PATHS:FROST_PATHS;
        const maximum=tower.type==='dart'?(path===1?2:5):tower.type==='burst'?2:1;
        if(paths[path]>=maximum)continue;
        const price=t.upgradePrice(tiers[path].tiers[paths[path]].cost);
        if(t.objectiveStats().spent+price>budget)continue;
        if(tower.type==='dart')personalTd.upgradeDartPath(path);
        else if(tower.type==='burst')t.upgradeBurstPath(path);
        else t.upgradeFrostPath(path);
      }
      personalTd.startWave();
      for(let i=0;i<1800&&s.waveActive&&s.lives>0;i++)t.update(.05,1000);
      return {wave:s.wave,alive:s.lives,active:s.waveActive,completed:s.completed,stats:t.objectiveStats()};
    };
    for(let i=0;i<3;i++)window.objectiveCombatRound();
    return {wave:s.wave,stats:t.objectiveStats(),budget};
  })()`);
  assert.equal(first.wave,3);
  await click('#td-exit');
  assert.equal(await run("document.querySelector('#match-map-objectives').hidden"),false);
  await click('#menu-save-lobby');await screen('hub');
  const checkpoint=await run('profile.checkpoints.campaign');
  assert.equal(checkpoint.objectivesVersion,1);
  await reload();await click('[data-checkpoint-mode="campaign"]');await screen('game');
  assert.deepEqual(await run('__CatoonsTest.objectiveStats()'),first.stats,'Purchase history changed on resume');
  // Recreate the upgrade strategy after reloading; this plays all remaining waves.
  const strategy=await run(`(()=>{
    const t=__CatoonsTest,s=t.state,budget=Fieldwork.mapObjectives(mapRounds(s.map,s.difficulty),towerPriceMultiplier(s.map))[1].goal;
    while(s.wave<mapRounds(s.map,s.difficulty)&&s.lives>0&&!s.completed){
      for(const tower of s.towers){
        s.selectedTower=tower.id;const paths=tower.paths||[0,0,0],path=tower.type==='dart'&&paths[1]<2?1:0;
        const tiers=tower.type==='dart'?DART_PATHS:tower.type==='burst'?BURST_PATHS:FROST_PATHS;
        const maximum=tower.type==='dart'?(path===1?2:5):tower.type==='burst'?2:1;
        if(paths[path]>=maximum)continue;
        const price=t.upgradePrice(tiers[path].tiers[paths[path]].cost);
        if(t.objectiveStats().spent+price>budget)continue;
        if(tower.type==='dart')personalTd.upgradeDartPath(path);
        else if(tower.type==='burst')t.upgradeBurstPath(0);
        else t.upgradeFrostPath(0);
      }
      personalTd.startWave();
      for(let i=0;i<1800&&s.waveActive&&s.lives>0;i++)t.update(.05,1000);
      if(s.waveActive&&s.lives>0)throw Error('Wave did not settle '+JSON.stringify({wave:s.wave,paused:s.paused,stats:t.objectiveStats(),enemies:s.enemies.map(e=>({hp:e.hp,kind:e.kind,d:e.d}))}));
    }
    return {won:s.completed,lives:s.lives,wave:s.wave,stats:t.objectiveStats(),budget,
      earned:profile.maps.grove.objectives.easy,rows:document.querySelectorAll('#result-details .objective-new').length};
  })()`);
  console.log('Combat evidence:',JSON.stringify(strategy));
  assert.equal(strategy.won,true,'A fresh profile should be able to win the first map with three units within budget');
  assert(strategy.stats.spent<=strategy.budget);
  assert.deepEqual(strategy.earned,['trio','budget','noSales']);assert.equal(strategy.rows,3);
  assert(await run(`(()=>{const before=JSON.stringify(profile);__CatoonsTest.completeMap();return before===JSON.stringify(profile);})()`),'Victory was paid twice');
  await call('Emulation.setTouchEmulationEnabled',{enabled:true});
  for(const [width,height] of [[844,390],[390,844]]){
    await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:true});
    await tapResult('#result-lobby');await screen('play');
    assert.match(await run("document.querySelector('#map-objectives-summary').textContent"),/3[/]3/);
    await run("__CatoonsTest.showResult(true)");
  }
  await tapResult('#result-lobby');await screen('play');
  await click('[data-difficulty="normal"]');
  assert.match(await run("document.querySelector('#map-objectives-summary').textContent"),/0[/]3/);
  await click('[data-game-mode="random"]');
  assert.equal(await run("document.querySelector('#map-objectives').hidden"),true);
  await run('profile.level=10;saveProfile()');
  await click('[data-game-mode="infinite"]');
  assert.equal(await run("document.querySelector('#map-objectives').hidden"),true);
  // Bookkeeping fixtures cover spending, sales, hero levels, legacy saves and mode exclusions.
  assert(await run(`(()=>{
    personalTd.loadSelection('grove','normal','campaign');
    const t=__CatoonsTest,s=t.state;s.money=100000;
    s.selectedHero=true;if(!t.placeHero(255,290))throw Error(s.msg);
    const before=t.objectiveStats().spent,wallet=s.money;t.buyHeroLevel();
    if(t.objectiveStats().placed!==1||t.objectiveStats().spent-before!==wallet-s.money||wallet===s.money)return false;
    s.selectedHero=false;s.selected='dart';if(!t.placeTower(140,295))throw Error(s.msg);
    s.selectedTower=s.towers[0].id;personalTd.upgradeDartPath(0);
    const beforeSale=t.objectiveStats().spent;t.sellSelectedTower();
    return t.objectiveStats().placed===2&&t.objectiveStats().spent===beforeSale&&t.objectiveStats().sales===1;
  })()`));
  const exclusions=await run(`(()=>{
    const t=__CatoonsTest,s=t.state;
    const list=[];
    for(const mode of ['random','training','campaign']){
      personalTd.loadSelection('meadow','easy',mode);
      if(mode==='campaign')s.matchPlayers=2;
      t.completeMap();list.push(profile.maps.meadow.objectives.easy.length);
    }
    personalTd.loadSelection('meadow','easy','campaign');s.objectivesVersion=0;t.completeMap();
    list.push(profile.maps.meadow.objectives.easy.length);return list;
  })()`);
  assert.deepEqual(exclusions,[0,0,0,0]);
  await run("personalTd.loadSelection('meadow','normal','campaign');setScreen('game')");
  await click('#td-exit');await click('#menu-save-lobby');await screen('hub');
  await run("delete profile.checkpoints.campaign.objectivesVersion;saveProfile()");
  await reload();await click('[data-checkpoint-mode="campaign"]');await screen('game');
  assert.equal(await run('__CatoonsTest.state.objectivesVersion'),0);
  await click('#td-exit');
  assert.match(await run("document.querySelector('#match-map-objectives-list').textContent"),/versão anterior/);
  await click('#menu-resume');
  await run('__CatoonsTest.completeMap()');
  assert.deepEqual(await run('profile.maps.meadow.objectives.normal'),[]);
  await run("saveProfile();setScreen('hub')");await reload();
  assert.deepEqual(await run('profile.maps.grove.objectives.easy'),['trio','budget','noSales']);
  await run("setScreen('play');lobbySelection.map='grove';lobbySelection.category='beginner';lobbySelection.mode='campaign';lobbySelection.difficulty='easy';renderMapLobby();document.querySelector('#map-objectives').open=true");
  for(const [width,height,suffix] of [[1366,768,'desktop'],[390,844,'mobile']]){
    await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<600});
    await run("document.querySelector('#map-objectives').scrollIntoView({block:'center'})");
    await waitFor("document.querySelectorAll('#map-selection-grid .map-preview.has-art').length===6&&[...document.querySelectorAll('#map-selection-grid img')].every(img=>img.complete&&img.naturalWidth>0)");
    const image=await call('Page.captureScreenshot',{format:'png'});
    writeFileSync('release/preview/catoons-v0350-objectives-'+suffix+'.png',Buffer.from(image.data,'base64'));
  }
  await run("localStorage.setItem('catoonsTD_lang','en')");await reload();
  await run("setScreen('play');document.querySelector('#map-objectives').open=true");
  assert.match(await run("document.querySelector('#map-objectives-list').textContent"),/Small team/);
  assert.match(await run("document.querySelector('#map-objectives-summary').textContent"),/Optional objectives/);
  assert.deepEqual(errors,[]);
  console.log('OK: map objective UI at five sizes, actual campaign victory, checkpoint, history, heroes, one-time rewards, migration, mobile result exit, mode exclusion, persistence and translation.');
}finally{try{await call('Page.close');}catch{}socket.close();}
