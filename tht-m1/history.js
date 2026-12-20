'use strict';
// Giữ mã 001 và 1 là cùng một mã. Không sửa kho "kho" từ bản cũ.
const examKey=(year,code)=>[year.trim().toUpperCase(), /^(\d+)$/.test(code.trim())?code.trim().replace(/^0+(?=\d)/,''):code.trim().toUpperCase()];
function historyRequest(db,names,mode,operation){
 return new Promise((resolve,reject)=>{
  if(!db){reject(new Error('No database'));return;}
  const tx=db.transaction(names,mode), req=operation(tx);
  tx.oncomplete=()=>resolve(req?.result);
  tx.onabort=tx.onerror=()=>reject(tx.error||req?.error||new Error('Storage failed'));
 });
}
const modified=row=>row.updatedAt??row.createdAt;
const historyStores=['de','lichSuDe'];
function saveExam(tx,draft,add=false){
 const {key,code,year,time,createdAt,parts,synced}=draft;
 tx.objectStore('lichSuDe').put({key,code,year,time,createdAt,counts:parts.map(p=>p.length),updatedAt:modified(draft),synced});
 const store=tx.objectStore('de');
 if(add)store.add(draft);else store.put(draft);
}
function saveDeletion(tx,{key,year,code},updatedAt,synced){
 tx.objectStore('lichSuDe').put({key,year,code,updatedAt,deleted:true,synced});
 tx.objectStore('de').delete(key);
}
// Đọc lại phiên bản trong cùng giao dịch ghi. Trong khi chờ Drive, máy
// có thể đã xóa hoặc tạo lại đề ở một thẻ khác.
function editHistory(db,key,change){
 return historyRequest(db,historyStores,'readwrite',tx=>{
  const req=tx.objectStore('lichSuDe').get(key);
  req.onsuccess=()=>change(tx,req.result);
  return req;
 });
}
const examStore={
 get:(db,key)=>historyRequest(db,'de','readonly',tx=>tx.objectStore('de').get(key)),
 list:db=>historyRequest(db,'lichSuDe','readonly',tx=>tx.objectStore('lichSuDe').getAll()),
 add:(db,draft)=>editHistory(db,draft.key,(tx,row)=>{
  if(row?.deleted)draft.updatedAt=Math.max(draft.updatedAt,row.updatedAt+1);
  saveExam(tx,draft,true);
 }),
 remove:(db,key)=>historyRequest(db,historyStores,'readwrite',tx=>{
  const req=tx.objectStore('lichSuDe').openCursor(key);
  const now=Date.now();
  req.onsuccess=()=>{
   const cursor=req.result;
   if(!cursor)return;
   const row=cursor.value;
   if(!row.deleted)saveDeletion(tx,row,Math.max(now,modified(row)+1),false);
   cursor.continue();
  };
  return req;
 }),
 receive:(db,record)=>editHistory(db,record.key,(tx,row)=>{
  if(row&&modified(row)>=record.updatedAt)return;
  const {key,updatedAt,exam}=record;
  if(record.deleted)saveDeletion(tx,record,updatedAt,true);
  else saveExam(tx,{...exam,key,updatedAt,synced:true});
 }),
 acknowledge:(db,{key,updatedAt})=>editHistory(db,key,(tx,row)=>{
  if(!row||row.synced||modified(row)!==updatedAt)return;
  tx.objectStore('lichSuDe').put({...row,synced:true});
  // Không ghi lại nội dung đề cũ chưa có cờ đồng bộ.
  if(row.deleted||row.synced===undefined)return;
  const store=tx.objectStore('de'),req=store.get(key);
  req.onsuccess=()=>{if(req.result)store.put({...req.result,synced:true})};
 }),
};
function examStamp(date){
 return new Date(date).toISOString().replace(/[-:]/g,'').replace('.','-');
}
