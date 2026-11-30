import {writeFileSync} from 'node:fs';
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
async function pointer(selector,mobile=false){
  await run(`document.querySelector(${JSON.stringify(selector)})?.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'})`);
  const target=await run(`(()=>{
    const b=document.querySelector(${JSON.stringify(selector)});
    if(!b)return {missing:true};
    const r=b.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;
    return {x,y,rect:r.toJSON(),hit:document.elementFromPoint(x,y)?.id,
      reachable:r.height>=28&&x>0&&y>0&&x<innerWidth&&y<innerHeight&&document.elementFromPoint(x,y)?.closest('button')===b};
  })()`);
  assert(target.reachable,'Button is unreachable: '+selector+' '+JSON.stringify(target));
  const {x,y}=target;
  if(mobile){
    await call('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
    await call('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  }else{
    await call('Input.dispatchMouseEvent',{type:'mousePressed',x,y,button:'left',clickCount:1});
    await call('Input.dispatchMouseEvent',{type:'mouseReleased',x,y,button:'left',clickCount:1});
  }
}
try{
  await call('Runtime.enable');await waitFor('Boolean(window.__CatoonsTest)');
  await run("localStorage.setItem('catoonsTD_lang','pt')");
  await call('Page.reload',{ignoreCache:true});await waitFor('Boolean(window.__CatoonsTest)');
  for(const level of [1,9,10,14,15,19,20]){
    await run(`profile=cloneDefaultProfile();profile.level=${level};profile.matchTutorialSeen=true;saveProfile();setScreen('hub')`);
    const access=await run(`(()=>{
      const hub=document.querySelector('#screen-hub'),infinite=hub.querySelector('[data-select-mode="infinite"]'),boss=hub.querySelector('[data-go-screen="event"]');
      const initial=__CatoonsTest.state.matchId,loaded=personalTd.loadSelection('grove','easy','infinite');
      const preserved=loaded||__CatoonsTest.state.matchId===initial;
      personalTd.loadSelection('grove','easy','campaign');
      const before=__CatoonsTest.state.matchId,event=personalTd.loadSelection('grove','normal','boss-event');
      const eventPreserved=event||__CatoonsTest.state.matchId===before;
      personalTd.loadSelection('grove','easy','campaign');setScreen('play');
      const picker=document.querySelector('[data-game-mode="infinite"]').disabled;
      lobbySelection.mode='infinite';renderMapLobby();const entry=document.querySelector('#play-enter').disabled;setScreen('event');
      return {infiniteLocked:infinite.disabled,bossLocked:boss.disabled,loaded,event,preserved,eventPreserved,picker,entry,
        bossStart:document.querySelector('#event-start').disabled,bossRoom:document.querySelector('#screen-event [data-room-create]').disabled};
    })()`);
    assert.deepEqual(access,{infiniteLocked:level<10,bossLocked:level<15,loaded:level>=10,event:level>=15,
      preserved:true,eventPreserved:true,picker:level<10,entry:level<10,bossStart:level<15,bossRoom:level<15});
    if(level<15)assert.equal(await run(`(()=>{const id=__CatoonsTest.state.matchId;personalTd.startEvent();return id===__CatoonsTest.state.matchId&&!document.querySelector('#event-start').dataset.loading;})()`),true,'Direct event start bypassed the requirement');
  }
  for(const [from,to,mode] of [[9,10,'infinite'],[14,15,'boss-event']]){
    assert.deepEqual(await run(`(()=>{profile.level=${from};profile.xp=requiredXp(${from})-1;saveProfile();const before=modeUnlocked('${mode}');grantXp(1);saveProfile();return {before,after:modeUnlocked('${mode}'),level:profile.level};})()`),{before:false,after:true,level:to});
  }
  // Saved matches remain stored while locked and resume after reaching the required level.
  await run("profile=cloneDefaultProfile();profile.level=15;profile.matchTutorialSeen=true;saveProfile();setScreen('event')");
  await pointer('#event-start');await screen('game');await waitFor("!document.querySelector('#loading-screen').classList.contains('visible')");
  const match=await run('__CatoonsTest.state.matchId');
  await pointer('#td-exit');await pointer('#menu-save-lobby');await screen('hub');await run('profile.level=14;saveProfile()');
  assert.equal(await run(`document.querySelector('[data-checkpoint-mode="boss-event"]').disabled`),true);
  assert.equal(await run('profile.checkpoints["boss-event"].matchId'),match);
  await run(`document.querySelector('[data-checkpoint-mode="boss-event"]').dispatchEvent(new MouseEvent('click',{bubbles:true}))`);await screen('hub');
  await run('profile.level=15;saveProfile()');await pointer('[data-checkpoint-mode="boss-event"]');await screen('game');
  assert.equal(await run('__CatoonsTest.state.matchId'),match);
  await pointer('#td-exit');await pointer('#menu-save-lobby');await screen('hub');

  // Deterministic transport descriptors exercise the real LAN handlers without a signaling service.
  await run(`window.withTestLan=(role,fn)=>{
    const lan=CatoonsLan,descriptors=Object.getOwnPropertyDescriptors(lan);
    const host=role==='host';
    try{
      const fake={connected:true,isHost:host,isGuest:!host,role,players:host?['host','p2','p3']:['host','p2'],localPlayerId:host?'host':'p2',status:'connected',playerCount:host?3:2,send:()=>true,sendTo:()=>true};
      for(const [key,value] of Object.entries(fake))Object.defineProperty(lan,key,{value,configurable:true});
      return fn(lan);
    }finally{Object.defineProperties(lan,descriptors);roomPlayerLevels={};}
  }`);
  assert.equal(await run(`withTestLan('host',()=>{
    profile.level=15;personalTd.loadSelection('grove','easy','campaign');setScreen('event');roomPlayerLevels={};renderEventLobby();
    if(teamModeUnlocked('boss-event')||!document.querySelector('#event-start').disabled)throw Error('Unverified teammate admitted');
    __CatoonsMessageHandler({type:'ready',from:'p2',payload:{level:15}});
    __CatoonsMessageHandler({type:'ready',from:'p3',payload:{level:14}});
    if(teamModeUnlocked('boss-event')||personalTd.loadSelection('grove','normal','boss-event'))throw Error('Low level teammate admitted');
    __CatoonsMessageHandler({type:'player-level',from:'p3',payload:{level:15}});
    if(!teamModeUnlocked('boss-event')||document.querySelector('#event-start').disabled)throw Error('Qualified team blocked');
    __CatoonsMessageHandler({type:'player-level',from:'p2',payload:{level:9}});
    lobbySelection.mode='infinite';renderMapLobby();
    if(teamModeUnlocked('infinite')||!document.querySelector('#play-enter').disabled)throw Error('Infinite ignored guest level');
    __CatoonsMessageHandler({type:'player-level',from:'p2',payload:{level:10}});
    if(!teamModeUnlocked('infinite')||document.querySelector('#play-enter').disabled)throw Error('Level 10 guest blocked');return true;
  })`),true);
  assert.deepEqual(await run(`withTestLan('guest',lan=>{
    let disconnects=0;lan.disconnect=()=>disconnects++;const results=[];
    for(const [mode,level] of [['infinite',9],['boss-event',14]]){
      profile.level=level;
      for(const type of ['start','resume','snapshot']){
        personalTd.loadSelection('grove','easy','campaign');setScreen('hub');
        const id=__CatoonsTest.state.matchId,next={map:'grove',difficulty:'normal',mode};
        __CatoonsMessageHandler({type,payload:type==='resume'?{snapshot:next}:next});
        results.push(__CatoonsTest.state.matchId===id&&__CatoonsTest.state.mode==='campaign'&&document.body.dataset.screen!=='game');
      }
    }
    return {results,disconnects};
  })`),{results:Array(6).fill(true),disconnects:6});

  await run("profile=cloneDefaultProfile();profile.matchTutorialSeen=true;saveProfile();setScreen('tutorial')");
  assert.deepEqual(await run(`({cards:document.querySelectorAll('#synergy-guide [data-synergy-guide]').length,
    secret:document.querySelectorAll('#synergy-guide .synergy-guide-secret').length,
    leaks:['Gato Alquimista','Gato Bumerangue','Gato Cronomante'].some(name=>document.querySelector('#synergy-guide').textContent.includes(name))})`),{cards:8,secret:3,leaks:false});
  assert.equal(await run(`Object.entries(SYNERGIES).filter(([id])=>!document.querySelector('#synergy-guide [data-synergy-guide="'+id+'"]').classList.contains('synergy-guide-secret')).every(([id,syn])=>document.querySelector('#synergy-guide [data-synergy-guide="'+id+'"] p').textContent===syn.description)`),true);
  assert.deepEqual(await run(`(()=>{
    const reference=document.createElement('div');reference.innerHTML=synergyGuideMarkup([],['boomerang']);
    const revealed=reference.querySelector('[data-synergy-guide="glacialReturn"]');
    return {temporary:!revealed.classList.contains('synergy-guide-secret'),name:revealed.textContent.includes('Gato Bumerangue'),
      permanent:profile.secretUnlocks.boomerang,lobbyHidden:document.querySelector('#synergy-guide [data-synergy-guide="glacialReturn"]').classList.contains('synergy-guide-secret')};
  })()`),{temporary:true,name:true,permanent:false,lobbyHidden:true});
  await run("profile.secretUnlocks.boomerang=true;saveProfile();renderTutorial()");
  assert.equal(await run("document.querySelectorAll('#synergy-guide .synergy-guide-secret').length"),2);
  assert.match(await run(`document.querySelector('#synergy-guide [data-synergy-guide="glacialReturn"]').textContent`),/Gato Bumerangue/);
  for(const [width,height,mobile] of [[1366,768,false],[1093,614,false],[911,512,false],[844,390,true],[390,844,true],[320,568,true]]){
    await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile});await call('Emulation.setTouchEmulationEnabled',{enabled:mobile});
    await run("profile.level=9;saveProfile();setScreen('hub')");
    assert.equal(await run("[...document.querySelectorAll('.hub-mode-card')].every(card=>card.getBoundingClientRect().height>=44&&card.scrollWidth<=card.clientWidth+2)"),true,'Locked cards overflow at '+width);
    await run("setScreen('cats')");await pointer('#screen-cats [data-almanac-section]',mobile);await screen('tutorial');
    assert.equal(await run("document.querySelector('#synergy-guide').scrollWidth<=document.querySelector('#synergy-guide').clientWidth+2"),true,'Guide overflow at '+width);
    await pointer('.almanac-navigation [data-almanac-section="almanac-enemies"]',mobile);
    await pointer('.almanac-navigation [data-almanac-section="almanac-synergies"]',mobile);
  }
  // Reading in the pause menu preserves the match. Selling a participant disables the synergy.
  await call('Emulation.setDeviceMetricsOverride',{width:844,height:390,deviceScaleFactor:1,mobile:true});
  await run("profile=cloneDefaultProfile();profile.matchTutorialSeen=true;personalTd.loadSelection('grove','easy','campaign');setScreen('game')");
  assert.equal(await run(`(()=>{const t=__CatoonsTest,s=t.state;for(const [type,x,y] of [['dart',255,290],['burst',140,295]]){s.selected=type;if(!t.placeTower(x,y))return false;}return true;})()`),true);
  const liveMatch=await run('__CatoonsTest.state.matchId');await pointer('#td-exit',true);await run("document.querySelector('#match-synergy-guide').open=true");
  assert.equal(await run("document.querySelectorAll('#match-synergy-guide .synergy-guide-active').length"),1);
  assert.match(await run(`document.querySelector('#match-synergy-guide [data-synergy-guide="improvisedArtillery"] .synergy-guide-status').textContent`),/Ativa em campo/);
  await pointer('#menu-resume',true);assert.equal(await run('__CatoonsTest.state.paused'),false);assert.equal(await run('__CatoonsTest.state.matchId'),liveMatch);
  await run("const s=__CatoonsTest.state;s.selectedTower=s.towers.find(t=>t.type==='burst').id;__CatoonsTest.sellSelectedTower()");
  await pointer('#td-exit',true);assert.equal(await run("document.querySelectorAll('#match-synergy-guide .synergy-guide-active').length"),0);
  await pointer('#menu-save-lobby',true);await screen('hub');await run("profile.level=9;saveProfile();setScreen('hub')");
  for(const [width,height,suffix] of [[1366,768,'desktop'],[390,844,'mobile']]){
    await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<600});await run("setScreen('hub')");
    await call('Runtime.evaluate',{expression:"Promise.all([...document.querySelectorAll('#screen-hub img')].map(img=>img.decode().catch(()=>{})))",awaitPromise:true});
    let shot=await call('Page.captureScreenshot',{format:'png'});writeFileSync('release/preview/catoons-v0361-modes-'+suffix+'.png',Buffer.from(shot.data,'base64'));
    await run("setScreen('tutorial')");shot=await call('Page.captureScreenshot',{format:'png'});writeFileSync('release/preview/catoons-v0361-synergies-'+suffix+'.png',Buffer.from(shot.data,'base64'));
  }
  await run("localStorage.setItem('catoonsTD_lang','en');history.replaceState(null,'','#hub')");
  await call('Page.reload',{ignoreCache:true});await waitFor('Boolean(window.__CatoonsTest)');await run("profile.level=9;saveProfile();setScreen('hub')");
  assert.match(await run(`document.querySelector('#screen-hub [data-select-mode="infinite"]').textContent`),/Unlocks at level 10/);
  await run("setScreen('tutorial')");assert.match(await run("document.querySelector('#almanac-synergies').textContent"),/Synergies/);
  assert.match(await run(`document.querySelector('#synergy-guide [data-synergy-guide="improvisedArtillery"]').textContent`),/How it works/);
  assert.deepEqual(errors,[]);
  console.log('OK: exact level gates and XP unlocks, checkpoint preservation, team requirements, LAN start/resume/snapshot guards, eight synergy cards, secrets, six viewports, touch shortcuts, active/sold synergies, paused consultation and English.');
}finally{try{await call('Page.close');}catch{}socket.close();}
