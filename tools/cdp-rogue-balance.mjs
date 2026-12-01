import {mkdirSync,writeFileSync} from 'node:fs';
const endpoint=process.argv[2]||'http://127.0.0.1:9380',base=process.argv[3]||'http://127.0.0.1:4400';
const target=await(await fetch(endpoint+'/json/new?'+encodeURIComponent(base+'/?testHooks=1'),{method:'PUT'})).json(),socket=new WebSocket(target.webSocketDebuggerUrl),pending=new Map();let serial=0;
socket.addEventListener('message',({data})=>{const m=JSON.parse(data),p=pending.get(m.id);if(p){pending.delete(m.id);m.error?p.reject(Error(m.error.message)):p.resolve(m.result);}});await new Promise(resolve=>socket.addEventListener('open',resolve,{once:true}));
const call=(method,params={})=>new Promise((resolve,reject)=>{const id=++serial;pending.set(id,{resolve,reject});socket.send(JSON.stringify({id,method,params}));});
const run=async expression=>{const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value;};
try{
 for(let i=0;i<120;i++){if(await run('Boolean(window.__CatoonsTest)'))break;await new Promise(resolve=>setTimeout(resolve,50));}
 await run(`window.rogueProbe=(variant,seed)=>{
  profile=cloneDefaultProfile();profile.matchTutorialSeen=true;const t=__CatoonsTest,s=t.state;
  personalTd.loadSelection('grove',variant==='extreme'?'hard':'normal','rogue','normal','spine',t.rogueRules(variant));setScreen('game');s.rogue.seed=seed;
  let seconds=0,steps=0;const stages=[];
  const spot=(range=145,moving=null)=>{let best=null,score=-1;const samples=[];for(let path=0;path<(t.currentMap().paths?.length||1);path++)for(let d=40;d<t.pathTotal(path);d+=55)samples.push(t.pointAt(d,path));
   const others=s.towers.filter(u=>u.id!==moving?.id).map(u=>({u,st:t.towerStats(u)}));const covered=samples.map(p=>others.reduce((n,{u,st})=>n+((!moving?.rogueAdapt||st.detectsCamo&&st.breaksArmor)&&(st.globalRange||Math.hypot(u.x-p.x,u.y-p.y)<st.range)&&t.hasLineOfSight(u,p)?1:0),0));
   for(let x=55;x<1070;x+=40)for(let y=55;y<590;y+=40){if(t.distPath(x,y)<48||t.obstacleAt(x,y,25)||others.some(({u})=>Math.hypot(u.x-x,u.y-y)<65))continue;const tower={x,y,elevated:Boolean(t.perchAt(x,y))};const value=samples.reduce((n,p,i)=>n+(Math.hypot(p.x-x,p.y-y)<range&&t.hasLineOfSight(tower,p)?1/(1+covered[i]):0),0);if(value>score){score=value;best={x,y};}}return best;};
  const weighted=st=>(st.damage||0)*Math.max(1,st.multiShot||1)/Math.max(.1,st.rate||1)*(st.fullAoe?4:st.splash?3:st.chainTargets?2.5:1)+(st.farmIncome||0)/12;
  const cards=()=>{let guard=0;while(s.rogue.pendingCards&&t.rogueCardCandidates().length&&guard++<80){const options=t.ensureRogueDraft();let best=options[0],value=-Infinity;const need=s.towers.filter(u=>{const st=t.towerStats(u);return st.damage>0&&st.detectsCamo&&st.breaksArmor;}).length<(t.currentMap().paths?.length||1);for(const c of options){const u=s.towers.find(u=>u.id===c.unit),copy=structuredClone(u);let score;
    if(c.kind==='adapt')score=need?1000:1;else{if(c.kind==='path'){copy.paths[c.path]++;if(c.tier===4)copy[copy.type+'MainPath']=c.path;}else copy.level++;score=weighted(t.towerStats(copy))-weighted(t.towerStats(u))+(c.kind==='path'?c.tier*.15:0);}
    if(score>value){value=score;best=c;}}
   if(!t.applyRogueCard(best.id))throw Error('Card failed '+best.id);t.closeRogueModal();}t.closeRogueModal();};
  while(!s.completed&&s.lives>0&&steps<150000){
   if(s.rogue.awaiting){stages.push({stage:s.rogue.stage+1,lives:s.lives,money:Math.round(s.money),cards:s.rogue.cardsEarned,units:s.towers.map(u=>u.type)});t.advanceRogueStage();}
   while(s.rogue.reserve.length){const p=spot();if(!p)throw Error('No reserve location');if(!t.placeRogueReserve(s.rogue.reserve[0].id,p.x,p.y))throw Error('Reserve failed');}
   while(s.money>=200&&s.towers.length<6){const p=spot();if(!p)break;s.selected='__mystery__';if(!t.placeTower(p.x,p.y))break;}
   cards();for(const u of [...s.towers].sort((a,b)=>(b.rogueAdapt?1:0)-(a.rogueAdapt?1:0))){const st=t.towerStats(u);if(st.farm||st.supportOnly)continue;const p=spot(st.globalRange?1600:Math.max(80,st.range),u);if(p){s.repositionTower=u.id;t.moveRepositionedTower(p.x,p.y);}}s.selectedTower=null;personalTd.startWave();s.paused=false;if(!s.waveActive)throw Error('Wave did not start '+s.msg);
   while(s.waveActive&&s.lives>0&&!s.completed&&steps<150000){t.update(.05,seconds*1000);steps++;seconds+=.05;}
  }
  return{variant,seed,won:s.completed,stage:s.rogue.stage+1,wave:s.wave,lives:s.lives,cards:s.rogue.cardsEarned,simulatedSeconds:Math.round(seconds),units:s.towers.map(u=>({type:u.type,paths:u.paths,level:u.level,adapt:u.rogueAdapt})),stages};
 };`);
 const results=[];
 for(const variant of ['normal','extreme'])for(const seed of [2819837105,1498407194,4082939915]){const result=await run('rogueProbe('+JSON.stringify(variant)+','+seed+')');results.push(result);console.log(JSON.stringify(result));}
 mkdirSync('release/preview',{recursive:true});writeFileSync('release/preview/catoons-v0400-balance.json',JSON.stringify(results,null,2));
 console.log('Automated planner evidence; this is not a human playtest or a difficulty guarantee.');
}finally{try{await call('Page.close');}catch{}socket.close();}
