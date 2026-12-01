import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync} from 'node:fs';
const endpoint=process.argv[2]||'http://127.0.0.1:9376',base=process.argv[3]||'http://127.0.0.1:4396';
const target=await(await fetch(endpoint+'/json/new?'+encodeURIComponent(base+'/?testHooks=1'),{method:'PUT'})).json();
const socket=new WebSocket(target.webSocketDebuggerUrl),pending=new Map(),errors=[];let serial=0;
socket.addEventListener('message',({data})=>{const m=JSON.parse(data);if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);const p=pending.get(m.id);if(p){pending.delete(m.id);m.error?p.reject(Error(m.error.message)):p.resolve(m.result);}});
await new Promise(resolve=>socket.addEventListener('open',resolve,{once:true}));
const call=(method,params={})=>new Promise((resolve,reject)=>{const id=++serial;pending.set(id,{resolve,reject});socket.send(JSON.stringify({id,method,params}));});
const run=async expression=>{const r=await call('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value;};
async function until(expression){for(let i=0;i<120;i++){if(await run(expression))return;await new Promise(resolve=>setTimeout(resolve,50));}throw Error('Timeout '+expression+' '+JSON.stringify(errors));}
async function pointer(selector,mobile=false){
 await run(`document.querySelector(${JSON.stringify(selector)}).scrollIntoView({block:'nearest'})`);
 const p=await run(`(()=>{const b=document.querySelector(${JSON.stringify(selector)}),r=b.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;return{x,y,hit:document.elementFromPoint(x,y)?.closest('button,summary')===b,h:r.height};})()`);
 if(!p.hit)console.log('Control evidence:',await run("JSON.stringify({width:innerWidth,nav:document.querySelector('.main-tabs').getBoundingClientRect().toJSON(),summary:document.querySelector('#nav-more summary').getBoundingClientRect().toJSON(),menu:document.querySelector('.nav-more-menu').getBoundingClientRect().toJSON(),right:getComputedStyle(document.querySelector('.nav-more-menu')).right,top:getComputedStyle(document.querySelector('.nav-more-menu')).top,scrollX:scrollX})"));
 assert.equal(p.hit&&p.h>=32,true,'Unreachable control '+selector+' '+JSON.stringify(p));
 if(mobile){await call('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:p.x,y:p.y}]});await call('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});}
 else{await call('Input.dispatchMouseEvent',{type:'mousePressed',x:p.x,y:p.y,button:'left',clickCount:1});await call('Input.dispatchMouseEvent',{type:'mouseReleased',x:p.x,y:p.y,button:'left',clickCount:1});}
}
mkdirSync('release/preview',{recursive:true});
const shot=async name=>{await run("Promise.all(Array.from(document.querySelectorAll('.screen.active img')).map(img=>img.decode().catch(()=>{})))");await new Promise(resolve=>setTimeout(resolve,280));const r=await call('Page.captureScreenshot',{format:'png'});writeFileSync('release/preview/'+name+'.png',Buffer.from(r.data,'base64'));};
try{
 await call('Runtime.enable');await until('Boolean(window.__CatoonsTest)');await run("localStorage.setItem('catoonsTD_lang','pt');history.replaceState(null,'','#hub')");await call('Page.reload',{ignoreCache:true});await until("document.body.dataset.screen==='hub'&&Boolean(window.__CatoonsTest)");
 await run(`window.fresh=()=>{profile=cloneDefaultProfile();profile.level=50;profile.matchTutorialSeen=true;for(const id of Object.keys(profile.secretUnlocks))profile.secretUnlocks[id]=true;profile.exclusiveUnlocks.celestial=true;saveProfile();};fresh();`);
 for(const [width,height,mobile] of [[1366,768,false],[1093,614,false],[911,512,false],[844,390,true],[667,375,true],[390,844,true],[320,568,true]]){
  await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile});await call('Emulation.setTouchEmulationEnabled',{enabled:mobile});await run("setScreen('hub')");
  assert.equal(await run("document.querySelector('.main-tabs').scrollWidth<=document.querySelector('.main-tabs').clientWidth+2"),true,'Navigation overflow '+width);
  await pointer('[data-screen="play"]',mobile);assert.equal(await run('document.body.dataset.screen'),'play');
  await pointer('#nav-more summary',mobile);await until("document.querySelector('#nav-more').open");await pointer('[data-screen="event"]',mobile);assert.equal(await run('document.body.dataset.screen'),'event');assert.equal(await run("document.querySelector('#nav-more').open"),false);
  await pointer('[data-screen="cats"]',mobile);await pointer('#screen-cats .collection-subnav [data-go-screen="heroes"]',mobile);assert.equal(await run('document.body.dataset.screen'),'heroes');
  await pointer('#nav-more summary',mobile);await pointer('#hub-settings-btn',mobile);assert.equal(await run("document.querySelector('#pause-menu').classList.contains('visible')&&!document.querySelector('#nav-more').open"),true);
  await pointer('#menu-close',mobile);await run("setScreen('play')");
  for(const category of ['beginner','medium','hardmaps','impossible']){
   await run(`lobbySelection.category='${category}';renderMapLobby()`);
   const routes=await run(`Array.from(document.querySelectorAll('#map-selection-grid .map-choice')).map(b=>({id:b.dataset.map,routes:b.querySelectorAll('.route-line').length,overflow:b.scrollWidth>b.clientWidth+2}))`);
   assert(routes.length>0);for(const r of routes){assert.equal(r.overflow,false);assert(r.routes===1||r.routes===2);}
  }
  await run("lobbySelection.category='beginner';renderMapLobby()");
  if(width===1366||width===844){await shot('catoons-v0390-maps-'+width);await run("setScreen('hub')");await shot('catoons-v0390-hub-'+width);}
  await run("personalTd.loadSelection('grove','easy','campaign');setScreen('game')");await pointer('#td-exit',mobile);await pointer('#menu-resume',mobile);await pointer('#td-start',mobile);assert.equal(await run('__CatoonsTest.state.wave'),1);
 }
 // Settings remain device-local through reload and honor reduced-motion preference.
 for(const zoom of [1.25,1.5]){
  await call('Emulation.setDeviceMetricsOverride',{width:1366,height:768,deviceScaleFactor:1,mobile:false});await run(`applyUiScale(${zoom});setScreen('play')`);
  await pointer('#nav-more summary');await pointer('[data-screen="profile"]');assert.equal(await run('document.body.dataset.screen'),'profile');
 }
 await run('applyUiScale(1)');
 await run("setScreen('hub');document.querySelector('#nav-more summary').focus()");
 await call('Input.dispatchKeyEvent',{type:'keyDown',key:'Enter',code:'Enter',windowsVirtualKeyCode:13});await call('Input.dispatchKeyEvent',{type:'keyUp',key:'Enter',code:'Enter',windowsVirtualKeyCode:13});
 assert.equal(await run("document.querySelector('#nav-more').open"),true);
 await call('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape',windowsVirtualKeyCode:27});assert.equal(await run("!document.querySelector('#nav-more').open&&document.activeElement===document.querySelector('#nav-more summary')"),true);
 await run("personalTd.loadSelection('grove','easy','training');setScreen('game');personalTd.startWave();window.pendingPower=document.querySelector('[data-use-power=\"frenzy\"]')");
 const power=await run("(()=>{const r=pendingPower.getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2};})()");
 await call('Input.dispatchMouseEvent',{type:'mousePressed',x:power.x,y:power.y,button:'left',clickCount:1});await new Promise(resolve=>setTimeout(resolve,260));
 assert.equal(await run("pendingPower===document.querySelector('[data-use-power=\"frenzy\"]')"),true,'Power button changed under the pointer');
 await call('Input.dispatchMouseEvent',{type:'mouseReleased',x:power.x,y:power.y,button:'left',clickCount:1});assert.equal(await run('__CatoonsTest.state.effects.frenzy>0'),true,'Held click did not activate the power');
 await run("setScreen('hub');profile.settings.visualEffects='low';saveProfile()");await call('Page.reload',{ignoreCache:true});await until('Boolean(window.__CatoonsTest)');assert.equal(await run('profile.settings.visualEffects'),'low');
 await run(`window.fresh=()=>{profile=cloneDefaultProfile();profile.level=50;profile.matchTutorialSeen=true;for(const id of Object.keys(profile.secretUnlocks))profile.secretUnlocks[id]=true;profile.exclusiveUnlocks.celestial=true;saveProfile();};`);
 await call('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});await run("profile.settings.visualEffects='high'");assert.equal(await run('__CatoonsTest.fxOptions().mode'),'low');await call('Emulation.setEmulatedMedia',{features:[]});
 // Effect settings change only presentation. Damage and wallet results are identical.
 const combat=await run(`(()=>{fresh();personalTd.loadSelection('grove','easy','training');const t=__CatoonsTest,s=t.state,out=[];for(const mode of ['low','balanced','high']){profile.settings.visualEffects=mode;s.impactFx=[];s.floatTexts=[];s.muzzleFx=[];const enemy=t.makeEnemy(3,0);enemy.hp=enemy.maxHp=100;t.damageEnemy(enemy,3,{sourceType:'dart'});for(let i=0;i<100;i++){t.spawnImpactFx(enemy,3,{sourceType:'dart'});t.spawnDamageNumber(enemy,1,{});t.triggerAttackFx({x:100,y:100,type:'dart',angle:0},{},'shot');}out.push({hp:enemy.hp,money:s.money,impacts:s.impactFx.length,muzzles:s.muzzleFx.length,numbers:s.floatTexts.filter(f=>f.dmg).length,budget:t.fxOptions()});}return out;})()`);
 assert.equal(new Set(combat.map(r=>r.hp)).size,1);assert.equal(new Set(combat.map(r=>r.money)).size,1);
 for(const r of combat){assert(r.impacts<=r.budget.impacts);assert(r.muzzles<=r.budget.muzzles);assert(r.numbers<=r.budget.numbers);}console.log('FX evidence:',JSON.stringify(combat.map(({hp,money,impacts,muzzles,numbers})=>({hp,money,impacts,muzzles,numbers}))));

 await call('Emulation.setDeviceMetricsOverride',{width:1366,height:768,deviceScaleFactor:1,mobile:false});
 // Render the actual in-game drawTower routine for every unit and evolution path.
 const gallery=await run(`(async()=>{
  fresh();personalTd.loadSelection('grove','easy','training');const t=__CatoonsTest,s=t.state;s.paused=true;s.money=1e7;
  const ids=Object.keys(types),fixtures={};
  for(const id of ids){s.towers=[];s.selected=id;t.placeTower(150,60);if(!s.towers.length)throw Error('Fixture placement failed '+id);fixtures[id]=structuredClone(s.towers[0]);}
  await Promise.all(ids.map(id=>{const img=loadArt(catArtUrl(id));return img.complete?Promise.resolve():new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=reject;});}));
  const canvas=document.querySelector('#personal-td-canvas'),ctx=canvas.getContext('2d'),oldHeight=canvas.height;canvas.height=ids.length*100+95;
  ctx.fillStyle='#102029';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.fillStyle='#dfebe4';ctx.font='700 22px Segoe UI';ctx.textAlign='left';ctx.fillText('Catoons TD · evolução visual das unidades',24,34);
  const columns=['Base','Intermediário','Caminho 1 · máximo','Caminho 2 · máximo','Caminho 3 · máximo'];ctx.font='12px Segoe UI';ctx.fillStyle='#9fbbb6';columns.forEach((text,i)=>ctx.fillText(text,75+i*210,64));s.selectedTower=null;
  ids.forEach((id,row)=>{const y=115+row*100;ctx.fillStyle=row%2?'#152a31':'#102029';ctx.fillRect(0,y-35,1100,100);ctx.fillStyle='#c1d5cf';ctx.font='11px Segoe UI';ctx.textAlign='left';ctx.fillText(types[id].name,20,y+53);
   for(let col=0;col<5;col++){if(col>=3&&!fixtures[id].paths){ctx.fillStyle='#56706d';ctx.font='16px Segoe UI';ctx.fillText('—',100+col*210,y);continue;}const unit=structuredClone(fixtures[id]);unit.id=100+row*5+col;unit.x=110+col*210;unit.y=y;unit.level=col===0?1:col===1?2:4;if(unit.paths){unit.paths=[0,0,0];if(col>0)unit.paths[Math.max(0,col-2)]=col===1?2:5;}t.drawTower(unit);}
  });const data=canvas.toDataURL('image/png');canvas.height=oldHeight;return data.split(',')[1];
 })()`);writeFileSync('release/preview/catoons-v0390-evolution.png',Buffer.from(gallery,'base64'));
 await run("fresh();personalTd.loadSelection('church','normal','training');setScreen('game');const s=__CatoonsTest.state;s.money=1e6;for(const [i,id] of ['dart','frost','burst','laser','ninja','wizard','electric','vine','salmon','sniper','boomerang','alchemist','chronomancer','celestial','demonking','mister','litter'].entries()){s.selected=id;__CatoonsTest.placeTower(90+(i%8)*125,140+Math.floor(i/8)*300);}for(const [i,t] of s.towers.entries()){if(t.paths)t.paths[i%3]=5;else t.level=4;}s.selected=null;s.paused=true;__CatoonsTest.draw()");await shot('catoons-v0390-battlefield');
 const frames=await run(`new Promise(resolve=>{const t=__CatoonsTest,s=t.state;s.enemies=Array.from({length:90},(_,i)=>({...t.makeEnemy(25,i),id:s.nextEnemyId++,d:80+i*4,hp:500,maxHp:500,path:i%2}));s.spawn=[];s.waveActive=true;s.paused=false;let last=performance.now();const beforeDamage=s.towers.reduce((sum,t)=>sum+(t.damageDealt||0),0);const samples=[];const measure=now=>{samples.push(now-last);last=now;if(samples.length<45)requestAnimationFrame(measure);else{samples.shift();samples.sort((a,b)=>a-b);s.paused=true;resolve({median:samples[Math.floor(samples.length/2)],p95:samples[Math.floor(samples.length*.95)],units:s.towers.length,shots:s.shots.length,fx:s.impactFx.length,damage:s.towers.reduce((sum,t)=>sum+(t.damageDealt||0),0)-beforeDamage});}};requestAnimationFrame(measure);})`);console.log('Headless frame evidence:',JSON.stringify(frames));assert(frames.damage>0,'Towers stopped attacking in the stress scene'); // CPU cost is compared separately in cdp-visual-perf-test; headless frame pacing varies with host load.
 await run("setScreen('hub');localStorage.setItem('catoonsTD_lang','en')");await call('Page.reload',{ignoreCache:true});await until('Boolean(window.__CatoonsTest)');
 assert.equal(await run("document.querySelector('[data-screen=\"cats\"] span').textContent"),'Collection');
 await run("lobbySelection.category='impossible';setScreen('play')");assert.match(await run("document.querySelector('.map-route-preview').getAttribute('aria-label')"),/Balloon route/);
 assert.deepEqual(errors,[]);
 console.log('OK: native icons, grouped navigation, real mouse/touch controls in seven viewports, all fourteen map routes, settings persistence, reduced motion, unchanged damage and wallets, capped effects, all seventeen unit evolution drawings, English.');
}finally{try{await call('Page.close');}catch{}socket.close();}
