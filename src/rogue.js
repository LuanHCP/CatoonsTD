/* Expedition and relic rules; all clocks use simulation seconds. */
(()=>{
  'use strict';
  const maps=['grove','harbor','storm','church'],relicIds=['fortune','spear','domain','sacrifice'];
  const relics=[
    {id:'fortune',name:'Fortuna do Rei',icon:'crown',description:'Dobra os salmões dos balões, fazendas e bônus da próxima rodada. Dois usos por partida. Vendas e transferências mantêm o valor.',uses:2},
    {id:'spear',name:'Lança do Herói',icon:'spear',description:'Dobra o dano por 10 segundos de jogo. Recarga de 180 segundos de combate.',duration:10,cooldown:180},
    {id:'domain',name:'Domínio Temporal',icon:'clock',description:'Paralisa balões e chefes por 15 segundos de jogo. Os gatos continuam atacando. Um uso por partida.',uses:1,duration:15},
    {id:'sacrifice',name:'Sacrifício Mútuo',icon:'sacrifice',description:'Consome todos os gatos e o herói, sem devolver compras ou upgrades. Cada inimigo presente recebe 10× o DPS atual da equipe. Um uso por partida.',uses:1}
  ];
  const integer=(n,min,max,fallback=min)=>Number.isInteger(n)?Math.max(min,Math.min(max,n)):fallback;
  function normalizeProfile(saved){
    const owned=relicIds.filter(id=>saved?.owned?.includes(id));
    return {owned,equipped:relicIds.filter(id=>owned.includes(id)&&saved?.equipped?.includes(id)).slice(0,2),
      wins:{normal:integer(saved?.wins?.normal,0,1e6),extreme:integer(saved?.wins?.extreme,0,1e6)},
      seenRuns:Array.isArray(saved?.seenRuns)?[...new Set(saved.seenRuns.filter(id=>typeof id==='string'&&id.length<=128))].slice(-80):[]};
  }
  function equip(profile,id){
    if(!profile.owned.includes(id))return false;
    if(profile.equipped.includes(id)){profile.equipped=profile.equipped.filter(x=>x!==id);return true;}
    if(profile.equipped.length>=2)return false;profile.equipped.push(id);return true;
  }
  function unlock(profile,stage){const id=relicIds[stage];if(!id||profile.owned.includes(id))return false;profile.owned.push(id);return true;}
  function finish(profile,id,variant){
    if(!['normal','extreme'].includes(variant)||typeof id!=='string'||!id)return null;
    if(profile.seenRuns.includes(id))return null;
    const first=!profile.wins[variant];profile.wins[variant]++;profile.seenRuns.push(id);profile.seenRuns=profile.seenRuns.slice(-80);
    return {coins:variant==='extreme'?160:90,xp:(variant==='extreme'?260:150)+(first?80:0),first};
  }
  function newRun(variant,seed=Date.now()){
    return {schema:1,variant:variant==='extreme'?'extreme':'normal',stage:0,seed:(Number(seed)>>>0)||1,
      layers:0,cardsEarned:0,pendingCards:1,draft:null,reserve:[],awaiting:false};
  }
  function normalizeRun(saved,validTypes){
    if(saved?.schema!==1||!['normal','extreme'].includes(saved.variant)||!Number.isInteger(saved.stage)||saved.stage<0||saved.stage>3)return null;
    if(saved.awaiting===true&&saved.stage===3)return null;
    if(!Array.isArray(saved.reserve)||saved.reserve.length>6||saved.reserve.some(t=>!t||!validTypes.includes(t.type)||!Number.isInteger(t.id)))return null;
    const r=newRun(saved.variant,saved.seed);r.stage=saved.stage;r.layers=Number.isFinite(saved.layers)?Math.max(0,Math.min(1e6,saved.layers)):0;
    r.cardsEarned=integer(saved.cardsEarned,0,100);r.pendingCards=integer(saved.pendingCards,0,100);r.awaiting=saved.awaiting===true;
    r.reserve=structuredClone(saved.reserve);
    r.draft=Array.isArray(saved.draft)&&saved.draft.length<=3?saved.draft.filter(c=>c&&typeof c.id==='string'&&Number.isInteger(c.unit)&&['path','level','adapt'].includes(c.kind)).map(c=>({...c})):null;
    return r;
  }
  function random(run){let n=run.seed>>>0;n^=n<<13;n^=n>>>17;n^=n<<5;run.seed=n>>>0;return run.seed/4294967296;}
  function shuffle(run,items){const out=[...items];for(let i=out.length-1;i>0;i--){const j=Math.floor(random(run)*(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;}
  const nextCard=run=>30+run.cardsEarned*10;
  function credit(run,layers){
    if(!Number.isFinite(layers)||layers<=0)return 0;
    run.layers+=layers;let earned=0;
    while(run.cardsEarned<100&&run.layers+1e-8>=nextCard(run)){run.layers-=nextCard(run);run.cardsEarned++;run.pendingCards++;earned++;}
    return earned;
  }
  const maxTier=stage=>stage>=3?5:stage>=2?4:3;
  const maxLevel=stage=>stage>=3?4:stage>=2?3:2;
  function pathAllowed(unit,path,stage){
    const p=unit.paths||[0,0,0],value=p[path]||0,active=p.filter(n=>n>0).length,main=p.findIndex(n=>n>=4);
    return value<maxTier(stage)&&!(value===0&&active>=2)&&!(value>=3&&main>=0&&main!==path);
  }
  function newRelics(ids){return {ids:relicIds.filter(id=>ids?.includes(id)).slice(0,2),fortuneWaves:[],domainUsed:false,sacrificeUsed:false,spear:0,spearCooldown:0,domain:0};}
  function normalizeRelics(saved){
    const r=newRelics(saved?.ids);r.fortuneWaves=Array.isArray(saved?.fortuneWaves)?[...new Set(saved.fortuneWaves.filter(n=>Number.isInteger(n)&&n>0&&n<=1000))].slice(0,2):[];
    for(const key of ['domainUsed','sacrificeUsed'])r[key]=saved?.[key]===true;
    for(const [key,max] of [['spear',10],['spearCooldown',180],['domain',15]])r[key]=r.ids.includes(key==='domain'?'domain':'spear')&&Number.isFinite(saved?.[key])?Math.max(0,Math.min(max,saved[key])):0;
    return r;
  }
  function tickRelics(r,dt,combat){if(!Number.isFinite(dt)||dt<0)return;r.spear=Math.max(0,r.spear-dt);r.domain=Math.max(0,r.domain-dt);if(combat)r.spearCooldown=Math.max(0,r.spearCooldown-dt);}
  const fortuneMultiplier=(r,round)=>r.ids.includes('fortune')&&r.fortuneWaves.includes(round)?2:1;
  function teamDps(stats){return stats.reduce((total,s)=>{
    if(!s||s.farm||s.supportOnly||!Number.isFinite(s.damage)||!Number.isFinite(s.rate)||s.rate<=0)return total;
    return total+Math.max(0,s.damage)*Math.max(1,s.multiShot||1)/s.rate;
  },0);}
  globalThis.CatoonsRogue={maps,relicIds,relics,normalizeProfile,equip,unlock,finish,newRun,normalizeRun,random,shuffle,nextCard,credit,maxTier,maxLevel,pathAllowed,newRelics,normalizeRelics,tickRelics,fortuneMultiplier,teamDps};
})();
