'use strict';
const examKey = (...args) => (typeof module === 'object' ? require('./exam.js') : THTExam).examKey(...args);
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
 const {key,code,year,level,createdAt,items,synced,missingIds,localOnly,title,levelLabel}=draft;
 tx.objectStore('lichSuDe').put({key,code,year,level,createdAt,missingIds,localOnly,title,levelLabel,titles:items.map(i=>i.problem.title),updatedAt:modified(draft),synced});
 const store=tx.objectStore('de');
 if(add)store.add(draft);else store.put(draft);
}
function saveDeletion(tx,{key,year,code,missingIds},updatedAt,synced){
 tx.objectStore('lichSuDe').put({key,year,code,updatedAt,deleted:true,synced,missingIds});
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
function openExamHistory(){
 return new Promise((resolve,reject)=>{
  const req=indexedDB.open(globalThis.THTPreview?.key('THT_A1_EXAM_HISTORY_DB')||'THT_A1_EXAM_HISTORY_DB',1);
  req.onupgradeneeded=()=>{for(const name of historyStores)req.result.createObjectStore(name,{keyPath:'key'})};
  req.onerror=()=>reject(req.error);
  req.onsuccess=()=>resolve(req.result);
 });
}
const examStore={
 get:(db,key)=>historyRequest(db,'de','readonly',tx=>tx.objectStore('de').get(key)),
 list:async db=>(await historyRequest(db,'lichSuDe','readonly',tx=>tx.objectStore('lichSuDe').getAll())).filter(row=>!row.migration),
 migrated:async db=>!!(await historyRequest(db,'lichSuDe','readonly',tx=>tx.objectStore('lichSuDe').get(['@legacy','']))),
 migrate:(db,entries)=>editHistory(db,['@legacy',''],(tx,row)=>{
  if(row)return;
  for(const exam of entries)saveExam(tx,exam,true);
  tx.objectStore('lichSuDe').put({key:['@legacy',''],migration:true});
 }),
 add:(db,draft)=>editHistory(db,draft.key,(tx,row)=>{
  const check=tx.objectStore('lichSuDe').get(['@de-ngoai',...draft.key]);
  check.onsuccess=()=>{
   if(check.result&&!check.result.deleted){tx.abort();return}
   if(row?.deleted)draft.updatedAt=Math.max(draft.updatedAt,row.updatedAt+1);
   saveExam(tx,draft,true);
  };
 }),
 replace:(db,draft,expected)=>editHistory(db,draft.key,(tx,row)=>{
  if(!row||row.deleted||modified(row)!==expected){tx.abort();return}
  draft.updatedAt=Math.max(Date.now(),modified(row)+1);
  saveExam(tx,draft);
 }),
 // Cùng một giao dịch: không ghi đè đề đã soạn, hay phiên bản sửa ở thẻ khác.
 saveExternal:(db,draft,previous=null)=>historyRequest(db,historyStores,'readwrite',tx=>{
  const list=tx.objectStore('lichSuDe'), full=tx.objectStore('de');
  const generatedKey=examKey(draft.year,draft.code);
  const generated=list.get(generatedKey), target=list.get(draft.key);
  const before=previous?list.get(previous.key):null;
  const sameKey=previous&&indexedDB.cmp(previous.key,draft.key)===0;
  const result={state:'ok'};
  const last=before||target;
  last.onsuccess=()=>{
   const old=before?.result;
   if(previous&&(!old?.localOnly||modified(old)!==previous.updatedAt)){result.state='stale';return}
   if(generated.result&&!generated.result.deleted||target.result&&!sameKey){result.state='duplicate';return}
   if(previous&&!sameKey){list.delete(previous.key);full.delete(previous.key)}
   draft.updatedAt=Math.max(Date.now(),old?modified(old)+1:0);
   saveExam(tx,draft,!sameKey);
  };
  return {result};
 }),
 remove:(db,key)=>historyRequest(db,historyStores,'readwrite',tx=>{
  const req=tx.objectStore('lichSuDe').openCursor(key);
  const now=Date.now();
  req.onsuccess=()=>{
   const cursor=req.result;
   if(!cursor)return;
   const row=cursor.value;
   if(row.localOnly){cursor.delete();tx.objectStore('de').delete(row.key)}
   else if(!row.deleted&&!row.migration)saveDeletion(tx,row,Math.max(now,modified(row)+1),false);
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
