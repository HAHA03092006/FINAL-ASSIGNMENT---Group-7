// Incremental project cash flow. All financial amounts are million VND.
export function calculateScenario(model, scenarioName) {
  const s = model.scenarios[scenarioName];
  if (!s) throw new Error('Unknown scenario');
  const b = model.shared;
  const quantity_kg = b.containers * b.kg_per_container;
  const cargo_value = quantity_kg * b.cost_usd_per_kg * b.fx_planning_vnd / 1e6;
  const investment = model.capex.reduce((total, row) => total + row.amount, 0) * (1+b.contingency_rate) * s.investment_multiplier;
  const opex = model.opex.reduce((total, row) => total + row.quantity*row.unit_cost*row.frequency, 0)*s.opex_multiplier;
  const benefits = {
    avoided_loss: cargo_value*(b.baseline_loss_rate-s.loss_target),
    detention_demurrage: b.containers*s.dd_days_saved*b.dd_cost_m_vnd_per_day,
    avoidable_overtime:s.labor_saved,
    road_freight:b.containers*b.truck_cost_m_vnd_per_container*s.truck_saving_rate,
    documents_courier:s.docs_saved,
  };
  const gross_saving = Object.values(benefits).reduce((a,v)=>a+v,0);
  const net_steady = gross_saving-opex;
  const cf=[-investment,s.ramp_y1*gross_saving-opex,...Array(4).fill(net_steady)];
  let running=0; const cumulative=cf.map(v=>(running+=v));
  let payback_years=null;
  for(let i=1;i<cumulative.length;i++) if(cumulative[i]>=0 && cumulative[i-1]<0 && cf[i]>0){payback_years=i-1-cumulative[i-1]/cf[i];break;}
  const npv=n=>cf.slice(0,n+1).reduce((total, v, t)=>total+v/(1+b.discount_rate)**t,0);
  const roi=n=>cumulative[n]/investment;
  return {quantity_kg,cargo_value,investment,opex,benefits,gross_saving,net_steady,cf,cumulative,payback_years,npv3:npv(3),npv5:npv(5),roi3:roi(3),roi5:roi(5)};
}
