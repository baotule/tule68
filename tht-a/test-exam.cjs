'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict');
const {spawnSync}=require('node:child_process'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const {choose,examKey}=require('./js/exam.js');
const year='2026-2027',cfg={level:'phuong',diff:'mix',count:4,cats:[]};
function fixture(){
 const browser={};const root=path.join(__dirname,'data');
 for(const file of ['bank_loader.js',...fs.readdirSync(path.join(root,'meta')).sort().map(n=>'meta/'+n)]) {
  vm.runInNewContext(fs.readFileSync(path.join(root,file),'utf8'),{window:browser});
 }
 return {bank:browser.THT_GET_DEFAULT_BANK(),levels:browser.THT_META.levels};
}
if(process.argv[2]==='sample'){
 const {bank,levels}=fixture();
 // Hỏng kiểm thử ngay nếu vô tình dùng bộ sinh toàn cục.
 Math.random=()=>{throw Error('Math.random must not be called')};
 const flags=JSON.parse(process.argv[5]);
 if(flags.reverse)bank.reverse();
 bank.forEach(p=>{p.used=!!flags.used});
 const items=choose(bank,{...cfg,...flags.config},levels,process.argv[3],process.argv[4]);
 console.log(JSON.stringify(items.map(i=>[i.problem.id,i.points])));
}else{
 function sample(code='001',y=year,flags={}){
  const r=spawnSync(process.execPath,[__filename,'sample',y,code,JSON.stringify(flags)],{encoding:'utf8'});
  assert.equal(r.status,0,r.stderr);return JSON.parse(r.stdout);
 }
 test('cùng mã/cấu hình sinh cùng đề trong hai tiến trình, không gọi Math.random',()=>assert.deepEqual(sample(),sample()));
 test('001, 1, và khoảng trắng là cùng mã',()=>{const a=sample();assert.deepEqual(a,sample('1'));assert.deepEqual(a,sample(' 001 '));assert.deepEqual(examKey('  2026-2027 ',' 001 '),[year,'1'])});
 test('002 khác 001',()=>assert.notDeepEqual(sample(),sample('002')));
 test('năm học khác cho đề khác',()=>assert.notDeepEqual(sample(),sample('001','2027-2028')));
 test('cấu hình khác cho đề khác, thứ tự dạng bài không ảnh hưởng',()=>{
  assert.notDeepEqual(sample(),sample('001',year,{config:{diff:'easy'}}));
  assert.deepEqual(sample('1',year,{config:{cats:['so-hoc','chu-so']}}),sample('001',year,{config:{cats:['chu-so','so-hoc']}}));
 });
 test('không phụ thuộc thứ tự ngân hàng hoặc đã dùng',()=>assert.deepEqual(sample(),sample('001',year,{reverse:true,used:true})));
 test('giữ số bài, không trùng bài trong đề, đúng thang điểm cấp thi',()=>{
  const {bank,levels}=fixture();
  for(const lv of Object.values(levels))for(let count=2;count<=6;count++){
   const items=choose(bank,{...cfg,level:lv.id,count},levels,year,'001');
   assert.equal(items.length,count);assert.equal(new Set(items.map(it=>it.problem.id)).size,count);
   assert.equal(Math.round(items.reduce((n,it)=>n+it.points,0)*100)/100,lv.totalPoints);
   if(count===4)assert.deepEqual(Array.from(items,it=>it.points),Array.from(lv.weights));
  }
 });
}
