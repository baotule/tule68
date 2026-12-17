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
    headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({key,action,...params,app:"A"}),signal:controller.signal});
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
 if(!record||typeof record.year!=='string'||typeof record.code!=='string')throw Error('record');
 const key=examKey(record.year,record.code),updatedAt=modified(record);
 if(!key.every(Boolean)||!Number.isSafeInteger(updatedAt)||updatedAt<0||
    record.deleted!=null&&typeof record.deleted!=='boolean')throw Error('record');
 return {...record,key,updatedAt};
}
// Dữ liệu từ Drive chỉ được dùng sau khi kiểm tra cấu trúc Bảng A.
function checkedRecord(data,key){
 const row=remoteRow(data), e=row.exam;
 if(JSON.stringify(row.key)!==JSON.stringify(key))throw Error('key');
 if(row.deleted===true)return row;
 const text=(v)=>typeof v==='string';
 const strings=(v)=>Array.isArray(v)&&v.every(text);
 const validItem=it=>{
  const p=it?.problem;
  return p&&Number.isFinite(it.points)&&it.points>=0&&
   ['id','title','filename','story','requirement','inputDesc','outputDesc','constraints','category','difficulty'].every(f=>text(p[f]))&&
   /^(easy|medium|hard)$/.test(p.difficulty)&&
   (p.batch==null||typeof p.batch==='string'&&/^\d{2}$/.test(p.batch))&&
   strings(p.subtests)&&p.subtests.length>=2&&
   Array.isArray(p.examples)&&p.examples.every(x=>x&&[x.input,x.output,x.explanation].every(text))&&
   (p.steps==null||strings(p.steps))&&
   (p.solution==null||text(p.solution))&&
   (p.tests==null||Array.isArray(p.tests)&&p.tests.every(t=>t&&text(t.input)&&text(t.output)));
 };
 if(!e||JSON.stringify(examKey(e.year,e.code))!==JSON.stringify(key)||
    !Number.isSafeInteger(e.createdAt)||e.createdAt<0||
    !['phuong','thanhpho','tinh'].includes(e.level)||
    !Number.isFinite(e.duration)||e.duration<1||e.duration>999||
    !Number.isFinite(e.totalPoints)||!text(e.id)||!text(e.levelLabel)||!text(e.orgName)||
    !Array.isArray(e.items)||e.items.length<1||e.items.length>6||!e.items.every(validItem)||
    new Set(e.items.map(i=>i.problem.id)).size!==e.items.length)throw Error('exam');
 return row;
}
async function lookupExam(client,store,db,key,strict=false){
 const data=await client.get(key);
 if(!data)return false;
 let row;
 try{row=checkedRecord(data,key)}catch(error){if(strict)throw error;return false}
 await store.receive(db,row);
 return true;
}
// Chỉ trao đổi danh sách trước. Mỗi lần chỉ đọc một đề có ảnh khi cần.
async function syncHistory(client,store,db){
 const remote=new Map();
 for(const data of await client.list()){
  let row;
  try{row=remoteRow(data)}catch{continue}
  const id=JSON.stringify(row.key);
  if(!remote.has(id)||remote.get(id).updatedAt<row.updatedAt)remote.set(id,row);
 }
 for(const row of await store.list(db)){
  if(row.localOnly)continue;
  const id=JSON.stringify(row.key),other=remote.get(id);
  if(row.missingIds?.length){remote.delete(id);continue}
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
   let verified;
   try{verified=checkedRecord(result.record,row.key)}catch{continue}
   await store.receive(db,verified);
  }else await store.acknowledge(db,{key:row.key,updatedAt:record.updatedAt});
 }
 for(const row of remote.values()){
  if(row.deleted||row.exam){
   let verified;
   try{verified=checkedRecord(row,row.key)}catch{continue}
   await store.receive(db,verified);
  }else await lookupExam(client,store,db,row.key);
 }
}
