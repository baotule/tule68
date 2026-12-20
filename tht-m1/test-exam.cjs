'use strict';
const assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const read=file=>fs.readFileSync(path.join(__dirname,file),'utf8');
const modes=['bank','mixed','generate'];

if(process.argv[2]==='child'){
 const context=vm.createContext({TextEncoder});
 vm.runInContext('window=globalThis; Math.random=()=>{throw Error("Math.random")}',context);
 for(const file of ['data/bank.js','data/generators.js','data/images.js','history.js','exam.js']){
  vm.runInContext(read(file),context);
 }
 // Dùng cùng hằng số và hàm tra ảnh với trang thật, không cần khởi tạo DOM.
 vm.runInContext(read('app.js').split('const pic=')[0]+'\nconst t=x=>x;',context);
 const generate=vm.runInContext(`(mode,year,code)=>{
  const config={mode,difficulty:'',partI:12,partII:8,focusTopic:''};
  const quota=distribution(M1_BANK,year,code,config).even();
  return {quota,parts:choose(M1_BANK,year,code,{...config,quota})};
 }`,context);
 assert.equal(context.fnv1a('hello'),0x4f9f2cab);
 assert.notEqual(context.fingerprint([{id:'a',deBai:'1',phuongAn:{}}]),context.fingerprint([{id:'a',deBai:'2',phuongAn:{}}]));
 const results={};
 for(const mode of modes){
  const create=(year='2026-2027',code='001')=>generate(mode,year,code);
  const first=create();
  assert.deepEqual(first,create());
  assert.deepEqual(first,create(' 2026-2027 ','1'));
  assert.notDeepEqual(first.parts,create('2026-2027','002').parts);
  assert.notDeepEqual(first.parts,create('2027-2028').parts);
  const [one,two]=first.parts;
  assert.equal(one.length,12);assert.equal(two.length,8);
  for(const letter of 'ABCD')assert.equal(one.filter(q=>q.dapAn===letter).length,3);
  assert.equal(new Set(first.parts.flat().map(context.M1_GENERATORS.identity)).size,20);
  results[mode]=first;
 }
 process.stdout.write(JSON.stringify(results));
}else{
 const run=()=>JSON.parse(execFileSync(process.execPath,[__filename,'child'],{encoding:'utf8'}));
 const first=run();
 for(let i=1;i<3;i++)assert.deepEqual(run(),first);
 console.log('3 nguồn × 3 tiến trình × 5 lần sinh = 45 đề đạt.');
}
