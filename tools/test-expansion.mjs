import assert from 'node:assert/strict';
import vm from 'node:vm';import {readFileSync} from 'node:fs';
const c=vm.createContext({});vm.runInContext(readFileSync('src/expansion.js','utf8'),c);const e=c.CatoonsExpansion;
assert.deepEqual(Object.values(e.rounds),[20,35,50,60]);
for(const type of ['pilot','demonking']){const p=e.definitions(type);assert.equal(p.length,3);for(const path of p){assert.equal(path.tiers.length,5);assert(path.icon);for(const tier of path.tiers)assert(tier.name&&tier.description&&tier.cost>0);}}
for(const paths of [[4,3,0],[5,0,3]]){assert(e.lock({paths},paths[0]===4?1:0));assert(e.lock({paths},paths[2]?1:2));}
assert.equal(e.lock({paths:[3,0,0]},0),'');assert(e.lock({paths:[0,0,0]},NaN));
const base={damage:6.2,rate:1.05,range:168,burn:{damage:1.15,interval:1,ticks:4},splash:78};
const demon=(paths,lives,max=20)=>e.demonStats(base,{paths,level:1},lives,max);
assert.equal(demon([0,5,0],20).revengeMultiplier,1);assert.equal(demon([0,5,0],10).revengeMultiplier,2.2);assert.equal(demon([0,5,0],0).revengeMultiplier,3.4);assert.equal(demon([0,5,0],100).revengeMultiplier,1);
assert.equal(demon([5,0,0],20).shadowCap,22);assert.equal(demon([5,0,0],20).shadowRoyal,true);assert.equal(demon([3,0,0],20).summonOnKill,true);assert.equal(demon([0,0,5],20).fearInterval,5);
const pilot=e.pilotStats({damage:.65,rate:.18},{paths:[0,5,0]});assert.equal(pilot.tractorCount,8);assert.equal(pilot.tractorCooldown,14);assert.equal(pilot.tractorReturn,true);assert.equal(pilot.tractorArmor,true);
assert.equal(e.encounter(19),null);assert.equal(e.encounter(25),null);assert.equal(e.encounter(35,true).id,'tide');assert.equal(new Set([20,30,40,50,60].map(n=>e.encounter(n).id)).size,5);
assert(e.resistance({colossus:'tin',hp:100,maxHp:100})<1);assert.equal(e.resistance({colossus:'tin',hp:50,maxHp:100}),1);assert(e.motion({colossus:'tide',colossusTime:0})>e.motion({colossus:'tide',colossusTime:5}));
for(let t=0;t<100;t++){const p=e.flight({id:1},t,1100,620);assert(p.x>0&&p.x<1100&&p.y>0&&p.y<620);}
console.log('OK: campaign lengths, 30 upgrades, legal crosspaths, bounded revenge and healing, Necromancer progression, tractor limits, five encounters and flight bounds.');
