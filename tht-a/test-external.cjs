'use strict';
const assert=require('node:assert/strict');
const {test}=require('node:test');
const {createHash}=require('node:crypto');
const {spawnSync}=require('node:child_process');
const data=require('./data/de_mau_0312.js');
const X=require('./js/external-exam.js');
const minimal=()=>({format:X.FORMAT,version:1,exam:{title:'Đề thử',items:[{points:2,problem:{title:'Bài thử',story:'Một câu thử.'}}]}});
const err=(input,msg,args=[])=>assert.throws(()=>X.parse(typeof input==='string'?input:JSON.stringify(input)),e=>e.message===msg&&JSON.stringify(e.args)===JSON.stringify(args));
test('Giữ nguyên toàn bộ nội dung exam của tệp 03/12 đã bàn giao',()=>{
  assert.equal(createHash('sha256').update(JSON.stringify(data.exam)).digest('hex'),'c716fdb803d4a8806736a0e8fd34ce0da6a40a82b9b55e909b083709e60407f0');
  const sample=X.sample(data);
  assert.deepEqual(sample.items.map(i=>i.problem.title),['Vé tham quan','Ba que tính','Chú heo đất của bé An','Ngày hội đọc sách']);
  assert.deepEqual(sample.items.map(i=>i.points),[2,3,3,2]);assert.equal(sample.totalPoints,10);assert.equal(sample.duration,60);
  assert.equal(sample.source,'sample');assert.equal(sample.key,null);
  assert(sample.items.every(i=>i.problem.subtests.length===0&&X.omitConstraints(i.problem)));
});
for(const {problem} of data.exam.items)test(problem.title+' · 10/10 test Python và ví dụ',()=>{
 assert.equal(problem.tests.length,10);
 for(const io of [...problem.examples,...problem.tests]){
  const run=spawnSync('python3',['-I','-S','-c',problem.solution],{input:io.input+'\n',encoding:'utf8',timeout:2500});
  assert.equal(run.status,0,run.stderr);assert.equal(run.stdout.trim(),io.output.trim());
 }
});
test('Tệp mẫu hợp lệ; đề nhập nằm trong không gian khóa cục bộ riêng',()=>{
 const record=X.parse(JSON.stringify(data));
 assert.deepEqual(record.key,['@de-ngoai','2026-2027','312']);
 assert.equal(record.localOnly,true);assert.equal(record.items.length,4);
});
test('Không bắt buộc lời giải, bộ test, độ khó hoặc thông tin trình bày',()=>{
 const r=X.parse(JSON.stringify(minimal()));
 assert.equal(r.items[0].problem.solution,'');assert.deepEqual(r.items[0].problem.tests,[]);
 assert.equal(r.items[0].problem.difficulty,'medium');assert.equal(r.totalPoints,2);
});
test('JSON hỏng hoặc sai kiểu/phiên bản',()=>{
 err('{','Tệp không phải định dạng JSON hợp lệ.');
 for(const field of ['format','version']){const d=minimal();d[field]=null;err(d,'Tệp không đúng định dạng đề của Bảng A.')}
});
test('Giới hạn số bài và trường bắt buộc',()=>{
 const d=minimal();d.exam.items=[];err(d,'Đề chưa có bài nào.');
 d.exam.items=Array(7).fill(minimal().exam.items[0]);err(d,'Đề chỉ được có tối đa 6 bài.');
 d.exam.items=minimal().exam.items;d.exam.items[0].problem.title='';err(d,'Bài {0} thiếu tên bài.',[1]);
 d.exam.items=minimal().exam.items;d.exam.items[0].problem.story='';err(d,'Bài {0} thiếu nội dung.',[1]);
 d.exam.title='';err(d,'Đề thiếu tên.');
});
test('Điểm phải hữu hạn, đúng kiểu và không âm',()=>{
 const d=minimal();
 for(const [score,msg] of [['2','Điểm của bài {0} không phải là số.'],[-1,'Điểm của bài {0} không được âm.']]){
  d.exam.items[0].points=score;err(d,msg,[1]);
 }
});
test('Tệp quá lớn được từ chối theo byte UTF-8, trước khi phân tích',()=>{
 err('ấ'.repeat(800000),'Tệp quá lớn (tối đa 2 MB).');
});
test('Không giấu ràng buộc mới và không sửa nội dung đầu vào',()=>{
 const r=minimal();
 Object.assign(r.exam.items[0].problem,{story:'<b> a_N',inputDesc:'Dòng 1: a (1 ≤ a ≤ 5).',constraints:'1 <= a <= 5; a là số chẵn.'});
 const p=X.normalize(r).items[0].problem;
 assert.equal(p.story,'<b> a_N');assert.equal(X.omitConstraints(p),false);
});
