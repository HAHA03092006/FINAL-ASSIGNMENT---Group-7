const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');const html=fs.readFileSync(path.join(root,'overview.html'),'utf8');const nodes={};
for(const m of html.matchAll(/id="([^"]+)"/g)){assert.ok(!nodes[m[1]],'duplicate ID '+m[1]);nodes[m[1]]={value:'',textContent:'',innerHTML:'',className:'',events:{},addEventListener(k,fn){this.events[k]=fn;}};}
nodes.scenario.value='Cơ sở';nodes.alpha.value='60';nodes.sourceLot.value='SIM-UP-A';
const context={console,Intl,Math,Number,String,Object,Array,Set,JSON,document:{getElementById(id){assert.ok(nodes[id],'Missing element '+id);return nodes[id]}},window:{}};context.window=context;vm.createContext(context);
for(const file of ['assets/data.js','assets/trace-data.js','assets/model.js','assets/app.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),context,{filename:file});
assert.ok(nodes.npv3.textContent.includes('1.270,06'));assert.equal(nodes.payback.textContent,'51,95');assert.ok(nodes.recallSummary.innerHTML.includes('20.000'));
nodes.alpha.value='100';nodes.alpha.events.input();assert.equal(nodes.npv3.textContent,'137,83');
nodes.reset.events.click();assert.equal(nodes.alpha.value,60);assert.ok(nodes.npv3.textContent.includes('1.270,06'));
nodes.scenario.value='Thận trọng';nodes.scenario.events.change();assert.equal(nodes.alpha.value,40);assert.ok(nodes.npv3.textContent.includes('4.303,24'));assert.equal(nodes.payback.textContent,'Chưa đạt');
nodes.scenario.value='Thuận lợi';nodes.scenario.events.change();assert.equal(nodes.alpha.value,80);assert.equal(nodes.npv3.textContent,'736,57');
nodes.sourceLot.value='SIM-UP-B';nodes.sourceLot.events.change();assert.ok(nodes.recallSource.innerHTML.includes('13.000'));assert.ok(nodes.recallSummary.innerHTML.includes('20.000'));assert.ok(nodes.recallRows.innerHTML.includes('SIM-US-CUSTOMER-B'));
assert.ok(nodes.cashflowChart.innerHTML.includes('<svg'));assert.ok(!nodes.cashflowChart.innerHTML.includes('NaN'));assert.ok(nodes.cfRow.innerHTML.includes('td'));
console.log('PASS UI initialization, scenario changes, attribution slider, reset, recall branch and SVG generation (DOM simulation, not browser rendering)');
