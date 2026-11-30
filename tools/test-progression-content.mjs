import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const context=vm.createContext({window:{}});
for(const path of ['src/events.js','src/fieldwork.js','src/identity.js'])vm.runInContext(readFileSync(path,'utf8'),context);
const events=context.window.CatoonsEvents,field=context.CatoonsFieldwork,identity=context.window.CatoonsIdentity;
const plain=value=>JSON.parse(JSON.stringify(value));
assert.deepEqual(plain(events.eventFormat('easy').bossRounds),[30]);
assert.equal(events.eventFormat('easy').rounds,30);
assert.deepEqual(plain(events.eventFormat('normal').bossRounds),[20,40,60]);
assert.deepEqual(plain(events.eventFormat('normal').hpFractions),[.5,.75,1]);
assert.equal(events.eventFormat('insane').multiplier,5);
assert.equal(events.eventFormat('normal',0).legacy,true);
assert.equal(events.eventFormat('normal',0).rounds,60);
assert.deepEqual(plain(events.eventFormat('normal',0).cans),[3,5,8]);
assert.deepEqual(['easy','normal','hard'].map(field.firstVictoryXp),[80,130,210]);
assert.equal(field.firstVictoryXp('unknown'),0);
for(const [round,expected] of [[5,[75,25]],[6,[25,75]],[7,[50,50]]]){
 const counts=[0,0];for(let i=0;i<100;i++)counts[field.mapWaveRule('fork',round,i,24,'normal').path]++;
 assert.deepEqual(counts,expected);
}
assert.deepEqual(plain(field.mapWaveRule('fork',4,0,24,'normal')),{});
const volleys=Array.from({length:10},(_,i)=>field.mapWaveRule('storm',4,i,29,'normal'));
assert.deepEqual(volleys.slice(0,6).map(rule=>rule.at),[0,.12,.24,.36,.48,2.2]);
assert(volleys.every((rule,i)=>i===0||rule.at>volleys[i-1].at));
assert.equal(volleys[1].kind,'fast');
assert.deepEqual(plain(field.mapWaveRule('storm',5,1,29,'normal')),{});
assert.equal(field.mapWaveRule('blind',18,4,26,'normal').kind,'camoArmored');
assert.notEqual(field.mapWaveRule('blind',18,4,26,'easy').kind,'camoArmored');
assert.equal(field.mapWaveRule('blind',9,0,26,'easy').kind,'camo');
assert.deepEqual([0,1,2,3].map(i=>field.mapWaveRule('church',8,i,31,'normal').kind),['angel','angel','healer','healer']);
for(const map of ['grove','meadow','creek','ridge','garden','toll','harbor','canyon','ruins','factory']){
 for(let round=1;round<=40;round++)assert.deepEqual(plain(field.mapWaveRule(map,round,0,40,'hard')),{});
}
const totals={a:{type:'normal',lives:6,count:6},b:{type:'camo',lives:8,count:2}};
assert.equal(field.leakLeaders(totals)[0].type,'camo');
totals.a.lives=8;assert.equal(field.leakLeaders(totals).length,2);
assert.equal(field.leakLeaders({bad:{lives:Infinity,count:1}}).length,0);

const p={maps:{}};identity.normalize(p);
assert(identity.grant(p,{id:'easy',eventEasyWin:true,cans:5}));
assert.equal(p.salmonCans,5);assert(p.honors.medals.includes('eventEasyVictor'));
assert(!p.honors.medals.includes('eventVictor'));assert(!identity.grant(p,{id:'easy',eventEasyWin:true,cans:5}));
assert.equal(p.salmonCans,5);assert.equal(p.honors.eventEasyWins,1);
identity.grant(p,{id:'moonEasy',eclipseEasyWin:true});
assert(p.honors.medals.includes('eclipseEasyVictor'));assert(!p.honors.medals.includes('eclipseVictor'));
const restored={maps:{}};identity.normalize(restored,JSON.parse(JSON.stringify(p)));
assert.equal(restored.honors.eventEasyWins,1);assert.equal(restored.honors.eclipseEasyWins,1);
console.log('OK: new and legacy event formats, 50/75/100% health, first-clear amounts, four map identities, neutral leak rankings, ties and separate Easy medals.');
