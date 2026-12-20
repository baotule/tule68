'use strict';
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');
const c=vm.createContext({TextEncoder});
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
const run=s=>vm.runInContext(s,c);
run('window=globalThis');
for(const file of ['data/bank.js','data/lo01.js','data/lo02.js','data/lo03.js','data/generators.js','data/images.js','history.js','exam.js'])run(read(file));
const app=read('app.js');
run(app.split('const pic=')[0]+'\nconst t=x=>x;\n'+
 app.slice(app.indexOf('function restoreM1Question'),app.indexOf('let bank='))+
 app.slice(app.indexOf('function upgradeM1Bank'),app.indexOf('function loadM1LocalBank')));
const canonical=run('M1_PACKAGED_BANK'), fresh=run('M1_LO03');
const previous=canonical.slice(0,-fresh.length);
assert.equal(previous.length,730);
c.previous=previous;
assert.equal(run('ready(previous,{}).length'),700);
assert.equal(canonical.length,1030);
assert.equal(run('ready(M1_PACKAGED_BANK,{}).length'),1000);
assert.equal(new Set(canonical.map(q=>q.id)).size,1030);
assert.equal(fresh.length,new Set(fresh.map(q=>q.coChe??q.id)).size);
const lookup=new Map(fresh.map(q=>[q.id,q]));
const edits=previous.slice();
const i=edits.findIndex(q=>q.id==='V2-05-01');
edits[i]={...edits[i],loiGiai:'Bản sửa riêng của giáo viên'};
const removed=edits.splice(edits.findIndex(q=>q.id.startsWith('M1-L02-')),1)[0];
const upgraded=c.upgradeM1Bank(edits,true,true);
assert.equal(upgraded.length,1029);
assert.equal(upgraded.find(q=>q.id==='V2-05-01').loiGiai,'Bản sửa riêng của giáo viên');
assert(!upgraded.some(q=>q.id===removed.id));
assert.equal(c.upgradeM1Bank(previous.slice(1),true,true).length,729);
assert.equal(c.upgradeM1Bank(upgraded.filter(q=>q.id!==fresh[0].id),true,true).length,1028);
assert.equal(c.upgradeM1Bank(previous.map(q=>({...q,hinh:''})),true,true).length,730);
const overlap=c.upgradeM1Bank([...previous,{...fresh[0],id:'M1T-repeated'}],true,true);
assert.equal(overlap.length,1030);
assert(overlap.some(q=>q.id==='M1T-repeated')&&!overlap.some(q=>q.id===fresh[0].id));

let count=0;
for(const group of new Set(fresh.map(q=>q.chuyenDe)))for(const difficulty of ['Cơ bản','Khá','Nâng cao'])for(const code of ['007','509','812']){
 c.group=group;c.difficulty=difficulty;c.code=code;
 const parts=run(`(()=>{
  const config={mode:'bank',difficulty,focusTopic:group};
  const picked=ready(M1_LO03,config),partI=picked.filter(q=>q.phan==='I').length;
  const quota=keys.map(k=>k===group?picked.length:0);
  return choose(M1_LO03,'2026-2027',code,{...config,partI,partII:picked.length-partI,quota});
 })()`);
 const expected=fresh.filter(q=>q.chuyenDe===group&&q.mucDo===difficulty);
 assert.equal(parts.flat().length,expected.length);
 assert.equal(new Set(parts.flat().map(q=>q.id)).size,expected.length);
 for(const q of parts.flat()){
  const original=lookup.get(q.id);
  assert.equal(q.mucDo,difficulty);assert.equal(q.chuyenDe,group);
  if(q.phan==='I'){
   assert.equal(q.phuongAn[q.dapAn],original.phuongAn[original.dapAn]);
   assert.deepEqual(Object.values(q.phuongAn).sort(),Object.values(original.phuongAn).sort());
  }else assert.equal(q.dapAn,original.dapAn);
 }
 count++;
}
assert.equal(count,63);
console.log('1.000 câu chọn được / 1.030 mục; đạt 63 đề, đảo phương án, giữ sửa/xóa và kho nhập.');
