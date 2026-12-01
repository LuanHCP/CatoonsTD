import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const context=vm.createContext({window:{}});
for(const path of ['src/fieldwork.js','src/identity.js'])vm.runInContext(readFileSync(path,'utf8'),context);
const f=context.CatoonsFieldwork,identity=context.window.CatoonsIdentity,plain=value=>JSON.parse(JSON.stringify(value));
const deals=[{offerId:'advance',acceptedWave:2},{offerId:'freight',acceptedWave:3},{offerId:'bounty',acceptedWave:4}];
for(const [round,speed,count] of [[2,1,1],[3,1.25,1],[4,1.25,1.4],[5,1.15,1.65],[6,1.15,1.25],[7,1,1]]){
 const mod=f.marketModifiers(deals,round);assert(Math.abs(mod.speed-speed)<1e-9,'Speed round '+round);assert(Math.abs(mod.count-count)<1e-9,'Count round '+round);
}
const availability=overrides=>f.marketAvailability({mode:'campaign',scenario:false,wave:2,rounds:15,busy:false,finished:false,recovering:false,guest:false,deals:[],...overrides});
assert.equal(availability({}), '');
assert.equal(availability({deals:[deals[0]]}),'round');
assert.equal(availability({wave:5,deals}),'limit');
assert.equal(availability({wave:1}),'early');
assert.equal(availability({wave:13}),'');assert.equal(availability({wave:14}),'late');
for(const mode of ['infinite','training','weekly','unknown'])assert.equal(availability({mode}),'mode');
for(const mode of ['campaign','random','boss-event'])assert.equal(availability({mode}),'');
for(const [key,expected] of [['scenario','mode'],['busy','busy'],['finished','finished'],['recovering','connection'],['guest','host']])assert.equal(availability({[key]:true}),expected);
const clean=f.normalizeMarketDeals([null,{offerId:'hacked',acceptedWave:2},{offerId:'advance',acceptedWave:1},...deals,{offerId:'freight',acceptedWave:4},{offerId:'advance',acceptedWave:5}],15);
assert.equal(clean.length,3);assert.deepEqual(plain(clean.map(d=>d.acceptedWave)),[2,3,4]);
assert.deepEqual(plain(f.normalizeMarketDeals(undefined,15)),[]);
assert.equal(f.normalizeMarketDeals([{offerId:'advance',acceptedWave:14}],15).length,0);
assert.equal(f.normalizeMarketDeals([{offerId:'advance',acceptedWave:2.5}],15).length,0);
const repeats=f.normalizeMarketDeals([2,3,4].map(acceptedWave=>({offerId:'bounty',acceptedWave})),15);assert.equal(repeats.length,3);
const p={maps:{},coins:12};identity.normalize(p);
for(const wave of [2,3,4]){
 const reward={id:'match:market-'+wave,marketCoins:60};assert.equal(identity.grant(p,reward),true);assert.equal(identity.grant(p,reward),false);
}
assert.equal(p.coins,192);identity.grant(p,{id:'invalid',marketCoins:600});assert.equal(p.coins,192);
console.log('OK: three deals per match, one per round, fixed two-wave additive risks, repeat offers, exclusions, save normalization and idempotent coin receipts.');
