import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const context=vm.createContext({});
vm.runInContext(readFileSync('src/fieldwork.js','utf8'),context);
const rules=context.CatoonsFieldwork;
const plain=value=>JSON.parse(JSON.stringify(value));
const objectives=rules.mapObjectives(11,.9);
const budget=objectives.find(o=>o.id==='budget').goal;
const profile={coins:250,maps:{grove:{cleared:{easy:true},objectives:rules.normalizeMapObjectives()}}};
const stats=rules.mapObjectiveStats([{spent:70},{spent:400}],[],{spent:900});
assert.deepEqual(plain(stats),{placed:3,sales:0,spent:1370,valid:true});
const input={map:'grove',difficulty:'easy',rounds:11,priceMultiplier:.9,stats,eligible:true,victory:true};
assert.deepEqual(plain(rules.awardMapObjectives(profile,{...input,victory:false})),[]);
assert.deepEqual(plain(rules.awardMapObjectives(profile,{...input,eligible:false})),[]);
assert.equal(profile.coins,250);
assert.deepEqual(plain(rules.awardMapObjectives(profile,input)).map(o=>o.id),['trio','budget','noSales']);
assert.equal(profile.coins,340);
assert.equal(rules.awardMapObjectives(profile,input).length,0);
assert.equal(profile.coins,340);
assert.equal(rules.awardMapObjectives(profile,{...input,difficulty:'normal'}).length,3);
assert.equal(profile.coins,430);
assert.equal(rules.awardMapObjectives(profile,{...input,map:'missing'}).length,0);
assert.equal(rules.awardMapObjectives(profile,{...input,difficulty:'fake'}).length,0);

// Sold units still use a placement and all their spending; refunds do not erase either.
const history=rules.mapObjectiveStats([{spent:70},{spent:95},{spent:140}],[{spent:budget}],null);
assert.equal(history.placed,4);assert.equal(history.spent,budget+305);assert.equal(history.sales,1);
for(const objective of objectives)assert.equal(rules.meetsMapObjective(objective,history),false);
assert.equal(rules.meetsMapObjective(objectives[0],{...stats,placed:3}),true);
assert.equal(rules.meetsMapObjective(objectives[1],{...stats,spent:budget}),true);
assert.equal(rules.meetsMapObjective(objectives[1],{...stats,spent:budget+.01}),false);
for(const bad of [undefined,NaN,Infinity,-1]){
 const malformed=rules.mapObjectiveStats([{spent:bad}],[],null);
 for(const objective of objectives)assert.equal(rules.meetsMapObjective(objective,malformed),false);
}
assert.deepEqual(plain(rules.normalizeMapObjectives({easy:['trio','trio','unknown'],normal:'budget',hard:['noSales']})),
 {easy:['trio'],normal:[],hard:['noSales']});
assert.deepEqual(plain(rules.normalizeMapObjectives()),{easy:[],normal:[],hard:[]});
assert(rules.mapObjectives(36,1.2)[1].goal>budget);

// Objectives are independent, can be earned across wins and survive serialization.
const separate={coins:0,maps:{grove:{}}};
assert.deepEqual(plain(rules.awardMapObjectives(separate,{...input,stats:{...stats,placed:4,spent:budget+1}})).map(o=>o.id),['noSales']);
const restored=JSON.parse(JSON.stringify(separate));
assert.deepEqual(plain(rules.awardMapObjectives(restored,{...input,stats:{...stats,sales:1}})).map(o=>o.id),['trio','budget']);
assert.equal(restored.coins,90);
console.log('OK: optional objectives, full purchase history, strict budgets, independent difficulties, migration and one-time rewards.');
