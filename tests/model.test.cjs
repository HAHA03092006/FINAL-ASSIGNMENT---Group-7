const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');
const {calculateScenario,traceFromSource}=require('../assets/model.js');const data=JSON.parse(fs.readFileSync(path.join(__dirname,'../technical/financial_model.json')));
const near=(a,b,label)=>assert.ok(Math.abs(a-b)<1e-6,`${label}: ${a} != ${b}`);
for(const [name,e] of Object.entries(data.results)){const a=calculateScenario(data,name);for(const k of ['investment','opex','gross_saving','net_steady','npv3','npv5','roi3','roi5'])near(a[k],e[k],name+' '+k);a.cf.forEach((v,i)=>near(v,e.cf[i],name+' cashflow'));if(e.payback_months===null)assert.equal(a.payback_months,null);else near(a.payback_months,e.payback_months,name+' payback');assert.ok(a.monthly.slice(1,7).every(m=>m.benefit===0));console.log('PASS',name);}
near(calculateScenario(data,'Cơ sở',{attribution_rate:1}).npv3,data.upper_attribution_comparison.npv3,'Upper comparator');
assert.ok(calculateScenario(data,'Cơ sở',{attribution_rate:0}).npv3<0);assert.ok(calculateScenario(data,'Cơ sở',{attribution_rate:1}).npv3>0);
near(calculateScenario(data,'Cơ sở',{attribution_rate:data.breakeven.attribution_npv3}).npv3,0,'attribution threshold');
const t=JSON.parse(fs.readFileSync(path.join(__dirname,'../technical/traceability.json')));assert.equal(t.inputs.reduce((a,v)=>a+v.quantity_kg,0),t.finished_lots.reduce((a,v)=>a+v.quantity_kg,0)+t.byproduct_kg+t.loss_kg);assert.equal(t.deliveries.reduce((a,v)=>a+v.quantity_kg,0),20000);assert.equal(new Set(t.deliveries.map(v=>v.customer_id)).size,2);console.log('PASS thresholds and traceability');

for(const input of t.inputs){const r=traceFromSource(t,input.id);assert.equal(r.quantity_kg,20000);assert.equal(r.lots.length,2);assert.equal(r.customer_ids.length,2)}
assert.equal(traceFromSource(t,'SIM-FG-001').quantity_kg,12000);assert.equal(traceFromSource(t,'INVALID').quantity_kg,0);console.log('PASS genealogy traversal and partial-lot scope');
