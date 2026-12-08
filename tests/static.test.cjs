const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const pages=['index.html','overview.html','research.html'],idsByFile={};
for(const file of pages){const text=fs.readFileSync(path.join(root,file),'utf8');const ids=[...text.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size,`${file}: duplicate IDs`);idsByFile[file]=new Set(ids);assert.equal([...text.matchAll(/<h1\b/g)].length,1);assert.match(text,/<html lang="vi"/);assert.match(text,/class="skip"/);assert.ok(!/\b0\d{11}\b/.test(text),`${file}: possible MSSV`);assert.ok(!/chatgpt\.site|chatgpt\.com\/site/.test(text));}
let count=0;
for(const file of pages){const text=fs.readFileSync(path.join(root,file),'utf8');for(const m of text.matchAll(/(?:href|src)="([^"]+)"/g)){const ref=m[1];if(/^(https?:|mailto:|data:)/.test(ref))continue;const [rel,hash]=ref.split('#'),target=rel||file;assert.ok(fs.existsSync(path.resolve(root,target)),`${file}: missing ${target}`);if(hash&&idsByFile[target])assert.ok(idsByFile[target].has(decodeURIComponent(hash)),`${file}: missing anchor ${target}#${hash}`);count++;}}
const html=fs.readFileSync(path.join(root,'research.html'),'utf8');assert.equal([...html.matchAll(/id="fnref-/g)].length,36);assert.equal([...html.matchAll(/id="fn-/g)].length,36);assert.equal([...html.matchAll(/<math /g)].length,5);
assert.match(html,/5 triệu đồng\/container/);assert.match(html,/198/);
const landing=fs.readFileSync(path.join(root,'index.html'),'utf8');
assert.match(landing,/<title>MSD - Chuỗi lạnh kết nối<\/title>/);
const appendixTargets=[...landing.matchAll(/<a\b(?=[^>]*\bclass="appendix-card")(?=[^>]*\bhref="([^"]+)")[^>]*>/g)].map(m=>m[1]);
assert.deepEqual(appendixTargets,['h053','h054','h015','h055','h058','h062'].map(id=>'research.html#'+id),'Six appendix cards must open the expected report sections');
const lum=c=>{const x=c.replace('#','').match(/../g).map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*x[0]+.7152*x[1]+.0722*x[2]},contrast=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const pairs=[['body','#21383f','#ffffff'],['muted','#52686e','#ffffff'],['muted on wash','#52686e','#f4f6f2'],['teal links','#086b66','#ffffff'],['primary CTA','#0b2530','#f5b956'],['navy hero','#ffffff','#102f3c'],['hero secondary','#c3d8db','#102f3c'],['negative NPV','#923b29','#fff7ee'],['pilot budget label','#bde6dc','#173b47']];
for(const [name,fg,bg] of pairs){const ratio=contrast(fg,bg);assert.ok(ratio>=4.5,`${name}: ${ratio}`);console.log(`PASS contrast ${name}: ${ratio.toFixed(2)}:1`);}
console.log(`PASS ${count} local links/assets, six appendix routes, site title, headings, footnotes, formulas, privacy scan and 9 defined text-color pairs`);
