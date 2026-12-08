(()=>{'use strict';
const $=id=>document.getElementById(id),data=window.MSF_DATA,trace=window.MSF_TRACE;
const number=(v,d=2)=>new Intl.NumberFormat('vi-VN',{minimumFractionDigits:d,maximumFractionDigits:d}).format(v);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const names={avoided_loss:'Giảm tổn thất đã quy kết',detention_demurrage:'Giảm detention/demurrage',avoidable_overtime:'Giảm làm thêm/thuê ngoài',road_freight:'Tối ưu vận tải đường bộ',documents_courier:'Chứng từ và chuyển phát'};
function drawCashflow(r){
 const vals=r.cumulative,w=680,h=290,ml=74,mr=24,mt=25,mb=48,pw=w-ml-mr,ph=h-mt-mb;
 let lo=Math.min(0,...vals),hi=Math.max(0,...vals);const pad=Math.max(1,(hi-lo)*.12);lo-=pad;hi+=pad;
 const x=i=>ml+i*pw/5,y=v=>mt+(hi-v)*ph/(hi-lo);
 const ticks=Array.from({length:5},(_,i)=>lo+(hi-lo)*i/4);
 let svg=`<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" aria-labelledby="cashTitle cashDesc" role="img"><title id="cashTitle">Dòng tiền lũy kế ${esc($('scenario').value)}</title><desc id="cashDesc">${vals.map((v,i)=>`Kỳ ${i}: ${number(v)} triệu VND`).join('. ')}</desc>`;
 for(const v of ticks)svg+=`<line x1="${ml}" x2="${w-mr}" y1="${y(v)}" y2="${y(v)}" stroke="#d8e4e8"/><text x="${ml-10}" y="${y(v)+4}" text-anchor="end" fill="#607580" font-family="Arial,sans-serif" font-size="11">${number(v,0)}</text>`;
 svg+=`<line x1="${ml}" x2="${w-mr}" y1="${y(0)}" y2="${y(0)}" stroke="#8ca5b1" stroke-dasharray="5 4"/><path d="${vals.map((v,i)=>`${i?'L':'M'}${x(i)},${y(v)}`).join(' ')}" fill="none" stroke="#007f87" stroke-width="3"/>`;
 vals.forEach((v,i)=>{const yy=y(v);svg+=`<circle cx="${x(i)}" cy="${yy}" r="5" fill="#007f87"/><text x="${x(i)}" y="${yy-12}" text-anchor="${i===0?'start':i===5?'end':'middle'}" fill="#11354b" font-family="Arial,sans-serif" font-size="12">${number(v,0)}</text><text x="${x(i)}" y="${h-16}" text-anchor="middle" fill="#607580" font-family="Arial,sans-serif" font-size="12">${i===0?'t0':'Năm '+i}</text>`});
 svg+='</svg>';$('cashflowChart').innerHTML=svg;
}
function update(){
 const name=$('scenario').value,alpha=Number($('alpha').value)/100,r=window.calculateScenario(data,name,{attribution_rate:alpha});
 $('alphaValue').textContent=number(alpha*100,0)+'%';$('investment').textContent=number(r.investment);$('net').textContent=number(r.net_steady);$('npv3').textContent=number(r.npv3);$('npv3').className=r.npv3>=0?'positive':'negative';
 $('payback').textContent=r.payback_months===null?'Chưa đạt':number(r.payback_months);$('paybackUnit').textContent=r.payback_months===null?'trong 60 tháng':'tháng từ t0';
 $('gross').textContent=number(r.gross_saving);$('opex').textContent=number(r.opex);
 $('benefits').innerHTML=Object.entries(r.benefits).map(([k,v])=>`<tr><th scope="row">${names[k]}</th><td>${number(v)}</td></tr>`).join('');
 $('cfRow').innerHTML='<th scope="row">Dòng tiền ròng</th>'+r.cf.map(v=>`<td>${number(v)}</td>`).join('');
 $('cumRow').innerHTML='<th scope="row">Lũy kế</th>'+r.cumulative.map(v=>`<td>${number(v)}</td>`).join('');
 const original=Math.abs(alpha-data.scenarios[name].attribution_rate)<1e-9,tag=original?`Kịch bản ${name.toLowerCase()}`:`Tùy chỉnh từ ${name.toLowerCase()}, quy kết ${number(alpha*100,0)}%`;
 $('scenarioDecision').textContent=tag+': '+(r.npv3<0?'chưa đạt điều kiện NPV 3 năm không âm. Cần xác nhận dữ liệu hoặc điều chỉnh phạm vi đầu tư.':'NPV 3 năm không âm theo giả định. Vẫn cần kiểm chứng lợi ích, báo giá và các cổng nghiệm thu.');$('scenarioDecision').className='model-decision'+(r.npv3>=0?' positive':'');
 $('npv5Note').textContent=`Với lựa chọn hiện tại, NPV 5 năm = ${number(r.npv5)} triệu VND. ROI cộng dồn 3 năm trên đầu tư ban đầu = ${number(r.roi3*100)}%. Hoàn vốn đơn giản không chiết khấu khác với NPV.`;
 drawCashflow(r);
}
$('alpha').addEventListener('input',update);$('scenario').addEventListener('change',()=>{$('alpha').value=data.scenarios[$('scenario').value].attribution_rate*100;update()});$('reset').addEventListener('click',()=>{$('alpha').value=data.scenarios[$('scenario').value].attribution_rate*100;update()});
function showRecall(){
 const selected=$('sourceLot').value,source=trace.inputs.find(x=>x.id===selected),recall=window.traceFromSource(trace,selected),lots=recall.lots,qty=recall.quantity_kg,balance=trace.inputs.reduce((a,l)=>a+l.quantity_kg,0)-trace.finished_lots.reduce((a,l)=>a+l.quantity_kg,0)-trace.byproduct_kg-trace.loss_kg;
 $('recallSource').innerHTML=`${esc(selected)}<small>${number(source.quantity_kg,0)} kg đầu vào trong mẻ chung</small>`;
 $('recallSummary').innerHTML=`<p><strong>Phạm vi cần xác minh: ${number(qty,0)} kg thành phẩm</strong></p><p>${lots.length} lô thành phẩm, ${recall.customer_ids.length} khách nhận. Chênh lệch cân bằng: ${number(balance,0)} kg.</p><p>Đây là phạm vi liên quan theo genealogy, chưa phải số lượng đã thu hồi.</p>`;
 $('recallRows').innerHTML='<table class="data-table"><thead><tr><th>Khách nhận</th><th>Lô thành phẩm</th><th>Khối lượng kg</th></tr></thead><tbody>'+recall.deliveries.map(v=>`<tr><td>${esc(v.customer_id)}</td><td>${esc(v.lot_id)}</td><td>${number(v.quantity_kg,0)}</td></tr>`).join('')+'</tbody></table>';
}
$('sourceLot').addEventListener('change',showRecall);update();showRecall();
})();
