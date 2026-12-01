import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const c=vm.createContext({});vm.runInContext(readFileSync('src/visuals.js','utf8'),c);const v=c.CatoonsVisuals,plain=x=>JSON.parse(JSON.stringify(x));
for(const type of ['dart','frost','burst','laser','ninja','wizard','electric','vine','salmon','sniper','boomerang','alchemist','chronomancer','celestial','demonking','mister','litter']){
 for(const [tier,stage] of [[0,0],[1,0],[2,1],[3,1],[4,2],[5,2]])for(const branch of [0,1,2]){
  const unit={type,paths:[0,0,0]};unit.paths[branch]=tier;const before=JSON.stringify(unit),style=v.evolution(unit);
  assert.equal(style.stage,stage);assert.equal(style.apex,tier===5);if(tier)assert.equal(style.branch,branch);assert.equal(JSON.stringify(unit),before);
 }
}
assert.equal(v.evolution({level:2}).stage,1);assert.equal(v.evolution({level:4}).apex,true);
const map={paths:[[{x:-20,y:100},{x:400,y:200},{x:1120,y:300}],[{x:500,y:-40},{x:500,y:660}]]},before=JSON.stringify(map);
const routes=v.previewRoutes(map);assert.equal(routes.length,2);assert.equal(routes[0].start.x,16);assert.equal(routes[1].end.y,604);assert.equal(JSON.stringify(map),before);
assert.deepEqual(plain(routes[0].points),map.paths[0]);const svg=v.routePreview(map,'A & B');assert.match(svg,/A &amp; B/);assert.equal((svg.match(/class="route-line"/g)||[]).length,2);
const markup=v.currencyMarkup('<button title="🐟">🐟 200 <b>🪙 60</b></button>');assert.match(markup,/title="🐟"/);assert.match(markup,/icon-salmon/);assert.match(markup,/icon-coin/);
const low=v.fxBudget('low'),high=v.fxBudget('high');assert(low.impacts<high.impacts);assert(low.numbers<high.numbers);assert.equal(low.shake,0);assert.equal(v.fxBudget('high',true).mode,'low');
const labels=[];v.addDamageLabel(labels,{x:100,y:100,amount:2,color:'#fff'},low);v.addDamageLabel(labels,{x:103,y:101,amount:3,crit:true,color:'#ffd'},low);
assert.equal(labels.length,1);assert.equal(labels[0].amount,5);assert.equal(labels[0].crit,true);assert.match(labels[0].text,/−5/);
for(let i=0;i<30;i++)v.addDamageLabel(labels,{x:i*100,y:300,amount:1,color:'#fff'},low);assert.equal(labels.length,low.numbers);
const count=labels.length;v.addDamageLabel(labels,{x:1,y:1,amount:NaN},low);assert.equal(labels.length,count);
console.log('OK: all unit evolution stages/branches, immutable units and map routes, entry/exit bounds, accessible SVG markup, effect budgets, reduced motion, merged damage and label caps.');
