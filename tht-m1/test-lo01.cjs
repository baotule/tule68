'use strict';
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const {join}=require('node:path');
const vm=require('node:vm');
const c=vm.createContext({TextEncoder});
vm.runInContext('window=globalThis',c);
for(const f of ['data/bank.js','data/lo01.js','data/generators.js','data/images.js','history.js','exam.js']){
 vm.runInContext(readFileSync(join(__dirname,f),'utf8'),c,{filename:f});
}
vm.runInContext(readFileSync(join(__dirname,'app.js'),'utf8').split('const pic=')[0]+'\nconst t=x=>x;',c);
const out=vm.runInContext(`(()=>{
 const all=[...M1_BANK,...M1_LO01], levels=['Cơ bản','Khá','Nâng cao'];
 const readyCount=ready(all,{}).length;
 const pick=(bank,year,code,config)=>{
  const quota=distribution(bank,year,code,config).even();
  return choose(bank,year,code,{...config,quota});
 };
 const tests=[];
 for(const topic of ['07','13','15']){
  for(const level of ['',...levels]){
   const base={mode:'bank',difficulty:level,focusTopic:topic,partI:level?4:12,partII:level?3:8};
   const one=pick(M1_LO01,'2026-2027','MC01',base),two=pick(M1_LO01,'2026-2027','MC01',base);
   tests.push({topic,level,partI:one[0].length,partII:one[1].length,
      stable:JSON.stringify(one)===JSON.stringify(two),
      onlyTopic:one.flat().every(q=>q.chuyenDe===topic&&(!level||q.mucDo===level)),
      sourceKeys:one[0].every(q=>{
       const src=M1_LO01.find(x=>x.id===q.id);
       return src.phuongAn[src.dapAn]===q.phuongAn[q.dapAn];
      })
   });
  }
 }
 return {readyCount,total:all.length,unique:new Set(all.map(q=>q.id)).size,tests};
})()`,c);
assert.equal(out.total,430);
assert.equal(out.unique,430);
assert.equal(out.readyCount,399);
for(const t of out.tests){
 assert.equal(t.partI,t.level?4:12);
 assert.equal(t.partII,t.level?3:8);
 assert.ok(t.stable&&t.onlyTopic&&t.sourceKeys,JSON.stringify(t));
}
console.log('430 mục, 399 chọn được. Soạn 12 tổ hợp chuyên đề × mức: đúng câu, đúng đáp án sau đảo, cùng mã cho cùng đề.');
