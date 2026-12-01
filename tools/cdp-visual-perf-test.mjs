import assert from 'node:assert/strict';
// Requires an extracted previous HTML5 release with __PerfTest exposing
// state/draw/update/placeTower/makeEnemy. release/perf-baseline-path.txt points
// to its index.html relative to the local server; production builds have no hooks.
import {readFileSync,writeFileSync} from 'node:fs';
const endpoint=process.argv[2]||'http://127.0.0.1:9377',base=process.argv[3]||'http://127.0.0.1:4397';
const results=[];
for(const [name,path] of [['baseline',readFileSync('release/perf-baseline-path.txt','utf8').trim()],['current','?testHooks=1']]){
 const target=await(await fetch(endpoint+'/json/new?'+encodeURIComponent(base+'/'+path),{method:'PUT'})).json(),socket=new WebSocket(target.webSocketDebuggerUrl),pending=new Map();let serial=0;
 socket.addEventListener('message',({data})=>{const m=JSON.parse(data),p=pending.get(m.id);if(p){pending.delete(m.id);m.error?p.reject(Error(m.error.message)):p.resolve(m.result);}});await new Promise(resolve=>socket.addEventListener('open',resolve,{once:true}));
 const call=(method,params={})=>new Promise((resolve,reject)=>{const id=++serial;pending.set(id,{resolve,reject});socket.send(JSON.stringify({id,method,params}));});
 const run=async expression=>{const r=await call('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value;};
 try{
  await call('Page.bringToFront');await call('Emulation.setDeviceMetricsOverride',{width:1366,height:768,deviceScaleFactor:1,mobile:false});
  for(let i=0;i<120;i++){if(await run('Boolean(window.__PerfTest||window.__CatoonsTest)'))break;await new Promise(resolve=>setTimeout(resolve,50));}
  await run(`profile=cloneDefaultProfile();profile.level=50;profile.matchTutorialSeen=true;for(const id of Object.keys(profile.secretUnlocks))profile.secretUnlocks[id]=true;profile.exclusiveUnlocks.celestial=true;saveProfile();window.perf=window.__PerfTest||window.__CatoonsTest;
    personalTd.loadSelection('church','normal','training');setScreen('game');const s=perf.state;s.money=1e6;for(const [i,id] of ['dart','frost','burst','laser','ninja','wizard','electric','vine','salmon','sniper','boomerang','alchemist','chronomancer','celestial','demonking','mister','litter'].entries()){s.selected=id;perf.placeTower(90+(i%8)*125,140+Math.floor(i/8)*300);}for(const [i,t] of s.towers.entries()){if(t.paths)t.paths[i%3]=5;else t.level=4;}s.selected=null;s.paused=true;`);
  await run("Promise.all(Array.from(document.images).map(img=>img.decode().catch(()=>{})))");await new Promise(resolve=>setTimeout(resolve,500));
  const sample=await run(`(()=>{const s=perf.state,c=document.querySelector('#personal-td-canvas').getContext('2d');for(let i=0;i<3;i++)perf.draw();const draw=[];for(let i=0;i<25;i++){const start=performance.now();perf.draw();c.getImageData(0,0,1,1);draw.push(performance.now()-start);}draw.sort((a,b)=>a-b);s.enemies=Array.from({length:90},(_,i)=>({...perf.makeEnemy(25,i),id:s.nextEnemyId++,d:80+i*4,hp:500,maxHp:500,path:i%2}));s.spawn=[];s.waveActive=true;s.paused=false;const update=[];for(let i=0;i<25;i++){const start=performance.now();perf.update(1/60,performance.now());update.push(performance.now()-start);}s.paused=true;update.sort((a,b)=>a-b);return{units:s.towers.length,drawMedian:draw[12],drawP95:draw[23],updateMedian:update[12],updateP95:update[23]};})()`);
  results.push({name,...sample});console.log(name+': '+JSON.stringify(sample));
 }finally{try{await call('Page.close');}catch{}socket.close();}
}
assert.equal(results[0].units,results[1].units);
assert(results[1].drawP95<=results[0].drawP95*2+10,'Material render regression against the previous release');
assert(results[1].updateP95<=results[0].updateP95*2+10,'Material update regression against the previous release');
writeFileSync('release/preview/catoons-v0390-performance.json',JSON.stringify(results,null,2));
console.log('OK: comparable field, bounded CPU rendering and simulation cost against v0.38.0. Headless frame pacing is diagnostic only.');
