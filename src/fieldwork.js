'use strict';
(() => {
  const groups=[
    [{id:'rounds',goal:8,coins:18},{id:'rounds',goal:12,coins:24},{id:'rounds',goal:10,coins:21}],
    [{id:'pops',goal:80,coins:20},{id:'armor',goal:20,coins:28},{id:'camo',goal:15,coins:26}],
    [{id:'win',goal:1,coins:35},{id:'boss',goal:1,coins:40},{id:'mixedWin',goal:1,coins:42}]
  ];
  const discoveries=['normal','camo','armored','heavyArmored','camoArmored','fast','regen','healer','trickster','jester','angel','demon','elite','miniBoss','campaignBoss','spine','eclipse'];
  const weeklyGoal=10,weeklyCoins=60;
  const intro={name:'Primeira Patrulha',map:'grove',difficulty:'easy',rounds:7,money:430,lives:20,
    roster:['dart','frost','burst'],limit:8,perType:4,bossHp:62,coins:45};
  const challenges=[
    {name:'Última Missa',map:'church',difficulty:'normal',rounds:12,money:1260,lives:9,
      roster:['dart','burst','sniper','vine'],limit:6,perType:2,bossHp:165,bossPace:.35,coins:100,hazard:'healer'},
    {name:'Travessia Elétrica',map:'storm',difficulty:'normal',rounds:12,money:1180,lives:10,
      roster:['burst','frost','sniper','electric'],limit:6,perType:2,bossHp:235,coins:100,hazard:'fast'},
    {name:'Turno da Meia-Noite',map:'toll',difficulty:'normal',rounds:12,money:680,lives:6,
      roster:['dart','frost','burst','sniper'],limit:5,perType:2,bossHp:210,coins:100,hazard:'regen'}
  ];
  const period=(date=new Date())=>{
    const dayKey=globalThis.CatoonsEvents.dailyBoss(date).dateKey;
    const day=new Date(dayKey+'T00:00:00Z');
    const index=Math.floor(+day/86400000);
    day.setUTCDate(day.getUTCDate()-(day.getUTCDay()+6)%7);
    return {dayKey,weekKey:day.toISOString().slice(0,10),tasks:groups.map((group,i)=>group[(index+i)%group.length])};
  };
  function weeklyChallenge(calendar=period()){
    const epoch=Date.UTC(2026,10,16);
    const index=Math.round((Date.parse(calendar.weekKey+'T00:00:00Z')-epoch)/604800000);
    return {...challenges[((index%challenges.length)+challenges.length)%challenges.length],weekKey:calendar.weekKey};
  }
  function normalizeScenarios(saved){
    const weeklyWins=Array.isArray(saved?.weeklyWins)?saved.weeklyWins:[];
    return {introWon:saved?.introWon===true,weeklyWins:[...new Set(weeklyWins.filter(key=>
      typeof key==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(key)))].sort().slice(-104)};
  }
  function awardScenario(profile,scenario){
    if(!scenario.weekKey){
      if(profile.scenarios.introWon)return 0;
      profile.scenarios.introWon=true;
    }else{
      if(profile.scenarios.weeklyWins.includes(scenario.weekKey))return 0;
      profile.scenarios.weeklyWins.push(scenario.weekKey);
      profile.scenarios=normalizeScenarios(profile.scenarios);
      if(!profile.honors.medals.includes('weeklyChallengeVictor'))profile.honors.medals.push('weeklyChallengeVictor');
    }
    profile.coins+=scenario.coins;
    return scenario.coins;
  }
  function normalize(saved,calendar=period()){
    const currentDay=saved?.dayKey===calendar.dayKey;
    const progress=Object.fromEntries(calendar.tasks.map(task=>[task.id,currentDay?Math.max(0,Math.min(task.goal,Math.floor(Number(saved.progress?.[task.id])||0))):0]));
    return {dayKey:calendar.dayKey,weekKey:calendar.weekKey,progress,weekly:saved?.weekKey===calendar.weekKey?Math.max(0,Math.min(weeklyGoal,Math.floor(Number(saved.weekly)||0))):0};
  }
  function advance(profile,counts,calendar=period()){
    const track=profile.missions=normalize(profile.missions,calendar);
    const previousWeekly=track.weekly;
    let coins=0;
    for(const task of calendar.tasks){
      if(track.progress[task.id]>=task.goal)continue;
      track.progress[task.id]=Math.min(task.goal,track.progress[task.id]+(counts[task.id]||0));
      if(track.progress[task.id]===task.goal){coins+=task.coins;track.weekly=Math.min(weeklyGoal,track.weekly+1);}
    }
    if(previousWeekly<weeklyGoal&&track.weekly===weeklyGoal){
      coins+=weeklyCoins;
      if(!profile.honors.medals.includes('weeklyDefender'))profile.honors.medals.push('weeklyDefender');
    }
    profile.coins+=coins;
    return coins;
  }
  function discover(seen,enemies){
    let changed=false;
    for(const e of enemies){
      const key=e.eventBoss?e.raidBoss:e.miniBoss?'miniBoss':e.kind==='boss'?'campaignBoss':e.kind;
      for(const id of e.elite?[key,'elite']:[key]){
        if(!discoveries.includes(id)||seen.includes(id))continue;
        seen.push(id);changed=true;
      }
    }
    return changed;
  }
  // Per-map bonuses use the complete purchase history, including sold units.
  const mapObjectiveIds=['trio','budget','noSales'];
  function normalizeMapObjectives(saved){
    return Object.fromEntries(['easy','normal','hard'].map(d=>[d,
      mapObjectiveIds.filter(id=>Array.isArray(saved?.[d])&&saved[d].includes(id))]));
  }
  function mapObjectives(rounds,priceMultiplier=1){
    const budget=Math.ceil((350+rounds*170)*priceMultiplier/50)*50;
    return [{id:'trio',goal:3,coins:30},{id:'budget',goal:budget,coins:30},{id:'noSales',goal:0,coins:30}];
  }
  function mapObjectiveStats(towers,soldTowers,hero){
    const units=[...towers,...soldTowers,...(hero?[hero]:[])];
    return {placed:units.length,sales:soldTowers.filter(unit=>!unit.sacrificed).length,
      spent:units.reduce((sum,unit)=>sum+(Number.isFinite(unit.spent)?unit.spent:0),0),
      valid:units.every(unit=>Number.isFinite(unit.spent)&&unit.spent>=0)};
  }
  function meetsMapObjective(objective,stats){
    if(!stats?.valid)return false;
    return objective.id==='trio'?stats.placed<=objective.goal:
      objective.id==='budget'?stats.spent<=objective.goal:
      objective.id==='noSales'?stats.sales===0:false;
  }
  function awardMapObjectives(profile,{map,difficulty,rounds,priceMultiplier,stats,eligible,victory}){
    const data=profile.maps?.[map];
    if(!eligible||!victory||!data||!['easy','normal','hard'].includes(difficulty))return [];
    data.objectives=normalizeMapObjectives(data.objectives);
    const completed=data.objectives[difficulty];
    const earned=mapObjectives(rounds,priceMultiplier).filter(o=>!completed.includes(o.id)&&meetsMapObjective(o,stats));
    completed.push(...earned.map(o=>o.id));
    profile.coins+=earned.reduce((sum,o)=>sum+o.coins,0);
    return earned;
  }
  const mapIdentities={
    fork:{name:'Frentes alternadas',description:'A partir da rodada 5, uma frente concentra 75% dos balões, depois a outra; a terceira rodada divide a pressão igualmente.'},
    storm:{name:'Rajadas da tempestade',description:'A cada 4 rodadas, os balões chegam em salvas compactas de cinco, com rápidos misturados e intervalos entre as salvas.'},
    blind:{name:'Embuçadas na neblina',description:'Após o primeiro terço da fase, cada terceira rodada concentra camuflados. Nas dificuldades Normal e Difícil, as emboscadas finais também trazem camuflados blindados.'},
    church:{name:'Procissões protegidas',description:'A partir da rodada 8, cada quarta rodada começa com um Anjo e um Curandeiro em cada rota. Os bancos mantêm a visão por cima dos pilares.'}
  };
  function mapWaveRule(map,round,index,total,difficulty){
    if(map==='fork'&&round>=5){
      const focus=(round-5)%3;
      return {path:focus<2?(index%4===3?1-focus:focus):index%2};
    }
    if(map==='storm'&&round>=4&&round%4===0)return {
      at:Math.floor(index/5)*2.2+(index%5)*.12,...(index%3===1?{kind:'fast'}:{})};
    if(map==='blind'&&round>=Math.ceil(total/3)&&round%3===0){
      if(difficulty!=='easy'&&round>=Math.ceil(total*2/3)&&index%8===4)return {kind:'camoArmored'};
      if(index%5<2)return {kind:'camo'};
    }
    if(map==='church'&&round>=8&&round%4===0&&index<4)return {kind:index<2?'angel':'healer'};
    return {};
  }
  function firstVictoryXp(difficulty){return ({easy:80,normal:130,hard:210})[difficulty]||0;}
  function leakLeaders(totals){
    const rows=Object.values(totals||{}).filter(row=>row&&Number.isFinite(row.lives)&&row.lives>0&&Number.isInteger(row.count)&&row.count>0);
    const max=Math.max(0,...rows.map(row=>row.lives));
    return rows.filter(row=>row.lives===max);
  }
  const marketOffers=Object.freeze([
    Object.freeze({id:'advance',name:'Adiantamento arriscado',icon:'⚡',speed:.25,count:0,salmon:300,timing:'now',coins:0}),
    Object.freeze({id:'freight',name:'Caravana lotada',icon:'📦',speed:0,count:.40,salmon:500,timing:'clear',coins:0}),
    Object.freeze({id:'bounty',name:'Contrato de prestígio',icon:'🏅',speed:.15,count:.25,salmon:0,timing:'victory',coins:60})
  ]);
  const marketOffer=id=>marketOffers.find(offer=>offer.id===id);
  function normalizeMarketDeals(saved,rounds){
    const seen=new Set();
    return (Array.isArray(saved)?saved:[]).filter(deal=>{
      if(!deal||!marketOffer(deal.offerId)||!Number.isInteger(deal.acceptedWave)||deal.acceptedWave<2||deal.acceptedWave>rounds-2||seen.has(deal.acceptedWave))return false;
      seen.add(deal.acceptedWave);return true;
    }).slice(0,3).map(deal=>({offerId:deal.offerId,acceptedWave:deal.acceptedWave,
      cleared:deal.cleared===true,rewarded:deal.rewarded===true}));
  }
  function marketModifiers(deals,round){
    let speed=1,count=1;
    for(const deal of deals){
      const offer=marketOffer(deal.offerId);
      // A deal changes only its two scheduled waves, even when waves overlap.
      if(offer&&round>deal.acceptedWave&&round<=deal.acceptedWave+2){speed+=offer.speed;count+=offer.count;}
    }
    return {speed,count};
  }
  function marketAvailability({mode,scenario,wave,rounds,busy,finished,recovering,guest,deals}){
    if(scenario||!['campaign','random','boss-event'].includes(mode))return 'mode';
    if(finished)return 'finished';
    if(guest)return 'host';
    if(recovering)return 'connection';
    if(deals.length>=3)return 'limit';
    if(deals.some(deal=>deal.acceptedWave===wave))return 'round';
    if(busy)return 'busy';
    if(wave<2)return 'early';
    if(wave>rounds-2)return 'late';
    return '';
  }
  globalThis.CatoonsFieldwork={period,normalize,advance,discover,discoveries,weeklyGoal,weeklyCoins,intro,weeklyChallenge,normalizeScenarios,awardScenario,
    marketOffers,marketOffer,normalizeMarketDeals,marketModifiers,marketAvailability,
    mapIdentities,mapWaveRule,firstVictoryXp,leakLeaders,
    normalizeMapObjectives,mapObjectives,mapObjectiveStats,meetsMapObjective,awardMapObjectives};
})();
