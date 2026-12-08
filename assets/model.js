function calculateScenario(data,name,overrides={}){
 const s={...data.scenarios[name],...overrides},a=data.shared;
 const quantity_kg=a.containers*a.kg_per_container,cargo_value=quantity_kg*a.cost_usd_per_kg*a.fx_planning_vnd/1e6;
 const investment=data.capex.reduce((t,x)=>t+x.amount,0)*(1+a.contingency_rate)*s.investment_multiplier;
 const opex=data.opex.reduce((t,x)=>t+x.quantity*x.unit_cost*x.frequency,0)*s.opex_multiplier;
 const improvement=cargo_value*(a.baseline_loss_rate-s.loss_target);
 const benefits={avoided_loss:improvement*s.attribution_rate,detention_demurrage:a.containers*s.dd_days_saved*a.dd_cost_m_vnd_per_day,avoidable_overtime:s.labor_saved,road_freight:a.containers*a.truck_cost_m_vnd_per_container*s.truck_saving_rate,documents_courier:s.docs_saved};
 const gross_saving=Object.values(benefits).reduce((x,y)=>x+y,0),net_steady=gross_saving-opex;
 const cf=[-investment,gross_saving*s.ramp_y1-opex,...Array(4).fill(net_steady)];let c=0;
 const cumulative=cf.map(x=>c+=x);const pv=cf.map((x,i)=>x/(1+a.discount_rate)**i);
 let balance=-investment,payback_months=null;const monthly=[{month:0,benefit:0,opex:0,cf:-investment,cumulative:-investment}];
 for(let m=1;m<=60;m++){
  const realization=m<=a.implementation_months?0:m<=12?s.ramp_y1*12/(12-a.implementation_months):1;
  const benefit=gross_saving/12*realization,x=benefit-opex/12,prev=balance;balance+=x;
  if(payback_months===null&&prev<0&&balance>=0)payback_months=m-1-prev/x;
  monthly.push({month:m,benefit,opex:opex/12,cf:x,cumulative:balance});
 }
 return {quantity_kg,cargo_value,investment,opex,unattributed_avoided_loss:improvement,attribution_rate:s.attribution_rate,benefits,gross_saving,net_steady,cf,cumulative,pv,npv3:pv.slice(0,4).reduce((x,y)=>x+y,0),npv5:pv.reduce((x,y)=>x+y,0),roi3:cumulative[3]/investment,roi5:cumulative[5]/investment,tco3:investment+3*opex,tco5:investment+5*opex,payback_months,payback_years:payback_months===null?null:payback_months/12,monthly};
}
function traceFromSource(trace,sourceId){
 const seen=new Set([sourceId]),pending=[sourceId];
 while(pending.length){const current=pending.shift();for(const edge of trace.genealogy_edges){if(edge.from_id===current&&!seen.has(edge.to_id)){seen.add(edge.to_id);pending.push(edge.to_id);}}}
 const lots=trace.finished_lots.filter(l=>seen.has(l.id));
 const deliveries=trace.deliveries.filter(d=>seen.has(d.lot_id));
 return {lots,deliveries,quantity_kg:lots.reduce((a,l)=>a+l.quantity_kg,0),customer_ids:[...new Set(deliveries.map(d=>d.customer_id))]};
}
if(typeof module!=="undefined") module.exports={calculateScenario,traceFromSource};
else {window.calculateScenario=calculateScenario;window.traceFromSource=traceFromSource;}
