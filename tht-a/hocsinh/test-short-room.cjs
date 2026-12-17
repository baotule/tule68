'use strict';
const {test}=require('node:test'), a=require('node:assert/strict'), C=require('./short-room.js');
test('mã ngắn phát lại chính xác mã đề, cấu hình, chế độ và số phút',()=>{
 const cases=[
  {code:'001',year:'2026-2027',config:{diff:'mix',level:'phuong',count:4,cats:[]}},
  {code:'999',year:'2031-2032',config:{diff:'hard',level:'tinh',count:6,cats:C.categories.at(-1)}},
  {code:'010',year:'2024-2025',config:{diff:'easy',level:'thanhpho',count:1,cats:['chu-so','so-hoc']}}
 ];
 for(const exam of cases)for(const [minutes,mode] of [[1,'practice'],[240,'exam']]){
  const key=C.encode(exam,minutes,mode);
  a.match(key,/^[2-9A-HJKMNP-Z]{4}-[2-9A-HJKMNP-Z]{4}$/);
  const out=C.decode(' '+key.toLowerCase().replace('-',' ')+' ');
  a.deepEqual([out.code,out.year,out.cfg,out.minutes,out.mode],[exam.code,exam.year,exam.config,minutes,mode]);
  for(const [i,char] of Array.from(key).entries())if(char!=='-')a.throws(()=>C.decode(key.slice(0,i)+(char==='Z'?'A':'Z')+key.slice(i+1)),/Mã chưa đúng/);
 }
});
test('đề mẫu cố định và giới hạn đề không thể mã hóa',()=>{
 a.equal(C.encode({source:'sample',code:'0312'},60,'exam'),C.sample);
 a.deepEqual([C.decode(C.sample).code,C.decode(C.sample).minutes],['0312',60]);
 a.equal(C.encode({source:'external'},60,'exam'),null);
 a.equal(C.encode({code:'001',year:'2026-2027',config:{diff:'mix',level:'phuong',count:4,cats:['chu-so','so-hoc','thoi-gian']}},60,'exam'),null);
 a.throws(()=>C.decode('00OO-11IL'),/Mã chưa đúng/);
});
