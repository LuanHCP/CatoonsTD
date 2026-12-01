import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const c=vm.createContext({structuredClone});vm.runInContext(readFileSync('src/rogue.js','utf8'),c);const r=c.CatoonsRogue,plain=x=>JSON.parse(JSON.stringify(x));
const p=r.normalizeProfile();assert.deepEqual(plain(p.owned),[]);assert.equal(r.equip(p,'fortune'),false);
for(let stage=0;stage<4;stage++){assert.equal(r.unlock(p,stage),true);assert.equal(r.unlock(p,stage),false);}
assert.equal(r.equip(p,'fortune'),true);assert.equal(r.equip(p,'spear'),true);assert.equal(r.equip(p,'domain'),false);assert.equal(r.equip(p,'fortune'),true);assert.equal(r.equip(p,'domain'),true);
assert.deepEqual(plain(r.normalizeProfile({owned:['invalid','fortune'],equipped:['invalid','fortune','spear']}).equipped),['fortune']);
const run=r.newRun('extreme',123),same=r.newRun('extreme',123);assert.deepEqual(Array.from({length:20},()=>r.random(run)),Array.from({length:20},()=>r.random(same)));
const credit=r.newRun('normal',1);assert.equal(r.credit(credit,29),0);assert.equal(r.credit(credit,1),1);assert.equal(credit.pendingCards,2);assert.equal(r.credit(credit,40),1);assert.equal(r.nextCard(credit),50);assert.equal(r.credit(credit,NaN),0);
for(const stage of [0,1])assert.equal(r.pathAllowed({paths:[3,0,0]},0,stage),false);
assert.equal(r.pathAllowed({paths:[3,0,0]},0,2),true);assert.equal(r.pathAllowed({paths:[4,3,0]},1,3),false);assert.equal(r.pathAllowed({paths:[2,1,0]},2,3),false);assert.equal(r.pathAllowed({paths:[4,0,0]},0,3),true);
const relic=r.newRelics(['fortune','spear','domain']);assert.equal(relic.ids.length,2);relic.fortuneWaves=[3,5];assert.equal(r.fortuneMultiplier(relic,3),2);assert.equal(r.fortuneMultiplier(relic,4),1);
relic.spear=10;relic.spearCooldown=180;relic.domain=15;r.tickRelics(relic,3,false);assert.equal(relic.spear,7);assert.equal(relic.spearCooldown,180);assert.equal(relic.domain,12);r.tickRelics(relic,3,true);assert.equal(relic.spearCooldown,177);
assert.equal(r.teamDps([{damage:10,rate:2},{damage:4,rate:.5},{farm:true,damage:999,rate:1},{damage:2,rate:1,multiShot:3}]),19);
assert.equal(r.normalizeRun({...r.newRun('normal'),stage:8},['dart']),null);assert.equal(r.normalizeRun({...r.newRun('normal'),reserve:[{id:1,type:'invalid'}]},['dart']),null);
const reward=r.finish(p,'run1','extreme');assert.equal(reward.coins,160);assert.equal(reward.xp,340);assert.equal(r.finish(p,'run1','extreme'),null);assert.equal(r.finish(p,'run2','extreme').xp,260);
console.log('OK: relic acquisition/equipment, deterministic draws, progressive card credit, legal tier gates, one-time run rewards, simulation clocks, combat cooldown and DPS.');
