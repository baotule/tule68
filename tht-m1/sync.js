'use strict';
const validSyncUrl=url=>/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(url);
function driveClient(url,key,signal){
 if(!validSyncUrl(url)||!key)throw Error('invalid');
 async function post(action,params={}){
  const controller=new AbortController(),abort=()=>controller.abort();
  if(signal.aborted)throw Error('cancelled');
  signal.addEventListener('abort',abort);
  const timer=setTimeout(abort,15000);
  try{
   const response=await fetch(url,{method:'POST',redirect:'follow',credentials:'omit',referrerPolicy:'no-referrer',
    headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({key,action,...params}),signal:controller.signal});
   const data=await response.json();
   if(data?.error==='unauthorized')throw Error('unauthorized');
   if(!response.ok||!data||typeof data!=='object'||data.error||data.ok===false||controller.signal.aborted)throw Error('sync');
   return data;
  }finally{
   clearTimeout(timer);
   signal.removeEventListener('abort',abort);
  }
 }
 return {
  ping:()=>post('ping'),
  list:async()=>{
   const data=await post('list');
   const rows=Array.isArray(data)?data:data.records??data.items??data.list;
   if(!Array.isArray(rows))throw Error('list');
   return rows;
  },
  get:async([year,code])=>{
   const result=await post('get',{year,code});
   if('record' in result)return result.record;
   if(result.found===false)return null;
   throw Error('get');
  },
  put:record=>post('put',{record}),
  delete:({year,code,updatedAt})=>post('delete',{year,code,updatedAt}),
  sync:records=>post('sync',{records})
 };
}
function driveRecord(row,exam=null){
 const key=examKey(row.year,row.code);
 return {id:key.join('|'),year:row.year,code:row.code,updatedAt:modified(row),deleted:!!row.deleted,exam};
}
function remoteRow(record){
 const key=examKey(record.year,record.code),updatedAt=modified(record);
 if(!key.every(Boolean)||!Number.isSafeInteger(updatedAt)||updatedAt<0||
    record.deleted!=null&&typeof record.deleted!=='boolean')throw Error('record');
 return {...record,key,updatedAt};
}
function validPart(questions,index){
 return Array.isArray(questions)&&questions.every(q=>
  q&&typeof q.deBai==='string'&&typeof q.dapAn==='string'&&
  (index?q.phan==='III':q.phan==='I'&&['A','B','C','D'].every(k=>typeof q.phuongAn?.[k]==='string')));
}
function checkedRecord(data,key){
 const row=remoteRow(data),e=row.exam;
 if(JSON.stringify(row.key)!==JSON.stringify(key))throw Error('key');
 if(row.deleted===true)return row;
 if(!e||JSON.stringify(examKey(e.year,e.code))!==JSON.stringify(key)||
    !Number.isFinite(new Date(e.createdAt).getTime())||!Number.isFinite(e.createdAt)||
    !Number.isInteger(+e.time)||+e.time<1||+e.time>999||
    !Array.isArray(e.parts)||e.parts.length!==2||!e.parts.every(validPart)||!e.parts.some(p=>p.length))throw Error('exam');
 return row;
}
async function lookupExam(client,store,db,key){
 const data=await client.get(key);
 if(data)await store.receive(db,checkedRecord(data,key));
 return !!data;
}
// Chỉ trao đổi danh sách trước. Mỗi lần chỉ đọc một đề có ảnh khi cần.
async function syncHistory(client,store,db){
 const remote=new Map();
 for(const data of await client.list()){
  const row=remoteRow(data),id=JSON.stringify(row.key);
  if(!remote.has(id)||remote.get(id).updatedAt<row.updatedAt)remote.set(id,row);
 }
 for(const row of await store.list(db)){
  const id=JSON.stringify(row.key),other=remote.get(id);
  if(other&&other.updatedAt>modified(row))continue;
  remote.delete(id);
  if(other&&other.updatedAt===modified(row)){
   if(!row.synced)await store.acknowledge(db,other);
   continue;
  }
  const exam=row.deleted?null:await store.get(db,row.key);
  if(!row.deleted&&(!exam||modified(exam)!==modified(row)))continue;
  const record=driveRecord(row,exam);
  const result=await (row.deleted?client.delete(record):client.put(record));
  if(result.record&&modified(result.record)>record.updatedAt){
   await store.receive(db,checkedRecord(result.record,row.key));
  }else await store.acknowledge(db,{key:row.key,updatedAt:record.updatedAt});
 }
 for(const row of remote.values()){
  if(row.deleted||row.exam)await store.receive(db,checkedRecord(row,row.key));
  else if(!await lookupExam(client,store,db,row.key))throw Error('missing');
 }
}
