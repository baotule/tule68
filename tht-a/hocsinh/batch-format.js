(function(root){
'use strict';
const MAX=270000, kind='tht-a-bai-lam', key=(root.THTPreview?.key('tht-a:v1:issued-rooms')||'tht-a:v1:issued-rooms');
const bounded=(x,n)=>typeof x==='string'&&x.length<=n;
function parse(text){
  if(new TextEncoder().encode(text).length>MAX)throw Error('Bài làm vượt 270 KB.');
  let x;try{x=JSON.parse(text.replace(/^\uFEFF/,''));}catch{throw Error('Tệp JSON bị hỏng, không đọc được.');}
  if(x?.format!==kind||x.version!==1||!bounded(x.roomId,64)||!/^[A-Za-z0-9_-]+$/.test(x.roomId)||
    !bounded(x.candidate,24)||!/^[A-Za-z0-9_-]+$/.test(x.candidate)||!bounded(x.examCode,24)||
    !['submitted','expired'].includes(x.reason)||!Number.isSafeInteger(x.finished)||x.finished<=0||
    (x.started!==null&&(!Number.isSafeInteger(x.started)||x.started<=0||x.started>x.finished))||
    !Array.isArray(x.answers)||!x.answers.length||x.answers.length>6)throw Error('Tệp không đúng định dạng bài làm Bảng A.');
  const seen=new Set();
  const answers=x.answers.map(a=>{
    if(!Number.isInteger(a?.task)||a.task<1||a.task>x.answers.length||seen.has(a.task)||
      !bounded(a.filename,80)||!/^[A-Za-z0-9_-]+\.py$/.test(a.filename)||!bounded(a.code,32000))throw Error('Bài làm có số thứ tự, tên tệp hoặc mã Python không hợp lệ.');
    seen.add(a.task);return {task:a.task,filename:a.filename,code:a.code};
  }).sort((a,b)=>a.task-b.task);
  return {studentName:bounded(x.studentName,60)?x.studentName:'',className:bounded(x.className,15)?x.className:'',roomId:x.roomId,candidate:x.candidate,examCode:x.examCode,started:x.started,finished:x.finished,reason:x.reason,answers};
}
function roomMatch(room,exam,Room){
  if(!exam||!room||room.code!==String(exam.code))return false;
  const current=Room.fromExam(exam,{id:room.id,mode:room.mode,minutes:room.minutes,starts:room.starts});
  const content=tasks=>JSON.stringify(tasks.map(({largeLimit,...task})=>task));
  return content(current.tasks)===content(room.tasks);
}
function answersFor(row,room){
  if(!room||row.roomId!==room.id||row.examCode!==room.code)throw Error('Mã đề hoặc mã phiên không trùng với đề học sinh.');
  if(row.answers.length!==room.tasks.length||row.answers.some((a,i)=>a.filename!==room.tasks[i].filename))throw Error('Thứ tự bài hoặc tên tệp không khớp đề.');
  return row.answers;
}
function savedRooms(){try{return JSON.parse(root.localStorage.getItem(key)||'{}')||{};}catch{return {};}}
function register(room){try{const rooms=new Map(Object.entries(savedRooms()));rooms.delete(room.id);rooms.set(room.id,room);root.localStorage.setItem(key,JSON.stringify(Object.fromEntries([...rooms].slice(-25))));}catch(_){}}
const csv=(headers,rows)=>'\uFEFF'+[headers,...rows].map(r=>r.map(x=>'"'+String(x??'').replace(/^[=+\-@\t\r]/,"'$&").replaceAll('"','""')+'"').join(';')).join('\r\n')+'\r\n';
const api={MAX,parse,roomMatch,answersFor,savedRooms,register,csv};
if(typeof module==='object'&&module.exports)module.exports=api;else root.THTBatchFormat=api;
})(globalThis);
