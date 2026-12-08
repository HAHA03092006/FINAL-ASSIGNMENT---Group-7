import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {calculateScenario} from '../model.mjs';
const data=JSON.parse(await readFile(new URL('../technical/financial_model.json',import.meta.url),'utf8'));
const near=(a,b,label)=>assert.ok(Math.abs(a-b)<1e-6,label+': '+a+' != '+b);
for (const [name, expected] of Object.entries(data.results)) {
  const actual=calculateScenario(data,name);
  for(const k of ['quantity_kg','cargo_value','investment','opex','gross_saving','net_steady','npv3','npv5','roi3','roi5']) near(actual[k],expected[k],name+' '+k);
  for(const k of ['cf','cumulative']) actual[k].forEach((v,i)=>near(v,expected[k][i],name+' '+k+'['+i+']'));
  if(expected.payback_years===null) assert.equal(actual.payback_years,null); else near(actual.payback_years,expected.payback_years,name+' payback');
  for(const k in expected.benefits)near(actual.benefits[k],expected.benefits[k],name+' '+k);
  console.log('PASS: '+name);
}
