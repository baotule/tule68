'use strict';
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const read = file => fs.readFileSync(path.join(__dirname,file),'utf8');
const c = vm.createContext({TextEncoder});
vm.runInContext('window=globalThis; window.M1_LO03=[]',c);
for(const f of ['data/bank.js','data/lo01.js','data/lo02.js','data/generators.js','data/images.js','history.js','exam.js']){
 vm.runInContext(read(f),c,{filename:f});
}
const app=read('app.js');
// Dùng cùng bộ lọc, bảng sửa, kho đóng gói và hàm nâng cấp với trình duyệt.
vm.runInContext(app.split('const pic=')[0]+'\nconst t=x=>x;\n'+
 app.slice(app.indexOf('function restoreM1Question'),app.indexOf('let bank='))+
 app.slice(app.indexOf('function upgradeM1Bank'),app.indexOf('function loadM1LocalBank')),c);
const run=code=>vm.runInContext(code,c);
if(process.argv[2]==='--original'){
 process.stdout.write(run('JSON.stringify(ready([...M1_BANK,...M1_LO01],{}))'),()=>process.exit(0));
 return;
}
assert.equal(run('M1_BANK.length'),330);
assert.equal(run('M1_LO01.length'),100);
assert.equal(run('ready([...M1_BANK,...M1_LO01],{}).length'),399);
assert.equal(run('M1_PACKAGED_BANK.length'),730);
assert.equal(run('new Set(M1_PACKAGED_BANK.map(q=>q.id)).size'),730);
assert.equal(run('ready(M1_PACKAGED_BANK,{}).length'),700);
assert.equal(run('ready(M1_LO02,{}).length'),300);
const old=run('M1_BANK.find(q=>q.id==="V2-05-01")');
assert.notEqual(old.trangThai,'Sẵn sàng');
const fix=run('M1_PACKAGED_BANK.find(q=>q.id==="V2-05-01")');
assert.equal(fix.nguon,old.nguon);
assert.equal(fix.dapAn,'14');
assert.equal(fix.trangThai,'Sẵn sàng');
for(const field of Object.keys(old)){
 const edited={...old,[field]:field==='phuongAn'?{A:'khác'}:'đã sửa'};
 assert.equal(c.restoreM1Question(edited),edited);
}
for(const seen of [true,false]){
 const legacy=[...c.M1_BANK,...c.M1_LO01.slice(1)];
 const result=c.upgradeM1Bank(legacy,seen);
 assert.equal(result.length,729);
 assert(!result.some(q=>q.id===c.M1_LO01[0].id));
 assert.equal(c.upgradeM1Bank(legacy.slice(1),seen).length,legacy.length-1);
}
const duplicate={...c.M1_LO02[0],id:'M1T-local'};
const touched=c.upgradeM1Bank([...c.M1_BANK,duplicate],false);
assert.equal(touched.length,730);
assert(touched.includes(duplicate)&&!touched.some(q=>q.id===c.M1_LO02[0].id));
const oldById=new Map(c.M1_LO02.map(q=>[q.id,q]));
for(const code of ['001','204','902']){
 for(const topic of new Set(c.M1_LO02.map(q=>q.chuyenDe))){
  for(const level of ['Cơ bản','Khá','Nâng cao']){
   c.config={mode:'bank',focusTopic:topic,difficulty:level};
   c.code=code;
   const parts=run(`(()=>{
    const all=ready(M1_LO02,config);
    const partI=all.filter(q=>q.phan==='I').length;
    const quota=keys.map(k=>k===config.focusTopic?all.length:0);
    return choose(M1_LO02,'2026-2027',code,{...config,partI,partII:all.length-partI,quota});
   })()`);
   const want=c.M1_LO02.filter(q=>q.chuyenDe===topic&&q.mucDo===level);
   assert.equal(new Set(parts.flat().map(q=>q.id)).size,want.length);
   for(const q of parts[0]){
    const src=oldById.get(q.id);
    assert.equal(q.phuongAn[q.dapAn],src.phuongAn[src.dapAn]);
    assert.deepEqual(Object.values(q.phuongAn).sort(),Object.values(src.phuongAn).sort());
   }
  }
 }
}
console.log('399 + 1 + 300 = 700 câu chọn được / 730 mục. Đạt 63 đề theo nhóm × mức, đảo đáp án, bảo toàn sửa/xóa.');
