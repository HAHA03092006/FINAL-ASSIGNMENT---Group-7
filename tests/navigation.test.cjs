const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),nodes={},events={};
const node=id=>nodes[id]||(nodes[id]={value:'',innerHTML:'',textContent:'',hidden:true,dataset:{},attrs:{},events:{},classList:{values:new Set(),remove(n){this.values.delete(n)},toggle(n,on){if(on)this.values.add(n);else this.values.delete(n)}},getAttribute(k){return this.attrs[k]},setAttribute(k,v){this.attrs[k]=v},removeAttribute(k){delete this.attrs[k]},addEventListener(k,f){this.events[k]=f},querySelectorAll(){return[]},contains(t){return t===this},focus(){this.focused=true}});
for(const id of ['primaryNav','menuToggle','siteSearch','searchResults','searchList','searchStatus','searchForm','incidentCase','incidentResult','scenarioBars'])node(id);
nodes.incidentCase.value='warning';nodes.menuToggle.attrs['aria-expanded']='false';
const context={console,Intl,Math,Number,String,Object,Array,Set,JSON,setTimeout,document:{getElementById:id=>nodes[id],querySelectorAll:()=>[],addEventListener:(k,f)=>events[k]=f},window:{}};context.window=context;vm.createContext(context);
for(const file of ['assets/data.js','assets/model.js','assets/search-index.js','assets/navigation.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),context,{filename:file});
assert.equal(context.MSF_UI.normalize('Truy xuất ĐÔNG LẠNH'),'truy xuat dong lanh');
nodes.siteSearch.value='truy xuat';nodes.siteSearch.events.input();assert.ok(nodes.searchList.innerHTML.includes('overview.html#recall'));assert.equal(nodes.searchResults.hidden,false);
nodes.siteSearch.value='SIM-UP-B';nodes.siteSearch.events.input();assert.ok(nodes.searchList.innerHTML.includes('overview.html#recall'));
nodes.siteSearch.value='198';nodes.siteSearch.events.input();assert.ok(nodes.searchList.innerHTML.includes('overview.html#pilot'));
nodes.siteSearch.value='qzxunknown983';nodes.siteSearch.events.input();assert.ok(nodes.searchStatus.textContent.startsWith('Không tìm thấy'));assert.equal(nodes.searchList.innerHTML,'');
nodes.siteSearch.value='';nodes.siteSearch.events.input();assert.equal(nodes.searchResults.hidden,true);
nodes.menuToggle.events.click();assert.equal(nodes.menuToggle.attrs['aria-expanded'],'true');assert.ok(nodes.primaryNav.classList.values.has('is-open'));
events.keydown({key:'Escape'});assert.equal(nodes.menuToggle.attrs['aria-expanded'],'false');assert.ok(nodes.menuToggle.focused);
for(const [key,expect] of [['warning','không tự động giữ'],['review','Chặn cấp hàng'],['offline','Lưu tại chỗ'],['gap','DATA_GAP']]){nodes.incidentCase.value=key;nodes.incidentCase.events.change();assert.ok(nodes.incidentResult.innerHTML.includes(expect),key);assert.equal(nodes.incidentResult.dataset.level,key);}
assert.ok(nodes.scenarioBars.innerHTML.includes('4.303,24'));assert.ok(nodes.scenarioBars.innerHTML.includes('736,57'));
assert.equal(context.MSF_DATA.pilot.budget.base.total,198);
console.log('PASS accent-insensitive search, lot and budget lookup, no results, menu/Escape, four cold-chain branches, scenario comparison and pilot total (DOM simulation)');
