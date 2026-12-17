'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {test}=require('node:test');
const script=['history.js','sync.js'].map(f=>fs.readFileSync(path.join(__dirname,'js',f),'utf8')).join('\n');
const url='https://script.google.com/macros/s/demo/exec',secret='test-only';
const problem={id:'SH001',title:'Bài mẫu',filename:'bai.py',story:'a_N',requirement:'Đếm',inputDesc:'N',outputDesc:'Số',constraints:'1–10',category:'so-hoc',difficulty:'easy',subtests:['1','2'],examples:[],solution:'print(1)',tests:[{input:'1',output:'1',subtest:1}]};
const year='2026-2027';
function make(code,updatedAt,deleted=false){
 const exam={id:'test',year,code,orgName:'Trường thử',createdAt:updatedAt,duration:90,level:'phuong',levelLabel:'Cấp phường',totalPoints:2.5,items:[{problem:{...problem},points:2.5}]};
 return {year,code,updatedAt,deleted,exam:deleted?null:exam};
}
function fixture(local=[],server=[]){
 const requests=[];
 // Máy chủ giả lưu theo năm, mã chuẩn hóa. list chỉ trả siêu dữ liệu.
 async function fetch(endpoint,options){
  assert.equal(endpoint,url);
  assert.equal(options.method,'POST');
  assert.equal(options.redirect,'follow');
  assert.equal(options.headers['Content-Type'],'text/plain;charset=utf-8');
  const {action,key,record,records,app,...args}=JSON.parse(options.body);
  assert.equal(app,'A');
  const data={ok:true};
  requests.push(action);
  if(key!==secret)return {ok:true,json:async()=>({error:'unauthorized'})};
  switch(action){
   case 'ping':break;
   case 'list':data.records=[...remote.values()].map(({exam,...row})=>row);break;
   case 'get':data.record=remote.get(id(args))||null;break;
   case 'put':remote.set(id(record),record);break;
   case 'delete':remote.set(id(args),{...args,deleted:true,exam:null});break;
   case 'sync':data.records=records;break;
   default:assert.fail(action);
  }
  return {ok:true,json:async()=>data};
 }
 const api=vm.runInNewContext(script+'\n;({examKey,driveClient,syncHistory,lookupExam,validSyncUrl,modified})',
   {fetch,AbortController,setTimeout,clearTimeout,THTExam:require('./js/exam.js')});
 const id=row=>api.examKey(row.year,row.code).join('|');
 const remote=new Map(server.map(r=>[id(r),r]));
 const rows=new Map(local.map(r=>[id(r),{...r,key:api.examKey(r.year,r.code)}]));
 const client=api.driveClient(url,secret,new AbortController().signal);
 const store={
  list:()=>[...rows.values()],
  get:(_,key)=>rows.get(key.join('|'))?.exam,
  receive:(_,row)=>{
   const old=rows.get(id(row));
   if(!old||api.modified(old)<row.updatedAt)rows.set(id(row),row);
  },
  acknowledge:(_,row)=>{rows.get(row.key.join('|')).synced=true}
 };
 return {api,client,requests,remote,rows,run:()=>api.syncHistory(client,store),get:()=>api.lookupExam(client,store,null,[year,'1'])};
}
const code=year+'|1';
test('Drive mới hơn, 001 và 1 cùng một đề, giữ đề và giải',async()=>{
 const f=fixture([make('001',1)],[make('1',2)]);
 await f.run();
 assert.equal(f.rows.size,1);assert.equal(f.rows.get(code).exam.createdAt,2);
 assert.equal(f.rows.get(code).exam.items[0].problem.solution,problem.solution);
 assert.deepEqual(f.requests,['list','get']);
});
test('Máy mới hơn, chỉ gửi lại một lần',async()=>{
 const f=fixture([make('001',4)],[make('1',2)]);
 await f.run();await f.run();
 assert.equal(f.remote.get(code).updatedAt,4);
 assert.equal(f.remote.get(code).id,code);
 assert.equal(f.rows.get(code).synced,true);
 assert.deepEqual(f.requests,['list','put','list']);
});
test('Dấu xóa mới hơn ở hai phía, không hồi sinh đề',async()=>{
 const f=fixture([make('001',5,true),make('2',2)],[make('1',4),make('002',3,true)]);
 await f.get();await f.run();await f.run();
 assert.equal(f.remote.get(code).deleted,true);
 assert.equal(f.rows.get(year+'|2').deleted,true);
 assert.deepEqual(f.requests,['get','list','delete','list']);
});
test('Tạo lại sau khi xóa ở cả hai phía',async()=>{
 const f=fixture([make('001',5),make('2',2,true)],[make('1',4,true),make('002',3)]);
 await f.run();
 assert.equal(f.remote.get(code).deleted,false);
 assert.equal(f.rows.get(year+'|2').deleted,false);
});
test('Đề cũ lấy createdAt, đồng bộ đủ đề chỉ có ở mỗi phía',async()=>{
 const old=make('001',2);old.createdAt=2;delete old.updatedAt;
 const f=fixture([old],[make('002',3)]);
 await f.run();
 assert.equal(f.remote.get(code).updatedAt,2);assert.equal(f.rows.size,2);
 assert.deepEqual(f.remote.get(code).exam,old.exam);
});
test('Từ chối URL sai và báo sai mã, không đổi lịch sử',async()=>{
 const f=fixture();
 for(const bad of [url+'?q',url+'#x',url.replace('https','http'),url.replace('.com','.com.example'),url.replace('demo','..')]){
  assert.equal(f.api.validSyncUrl(bad),false);
 }
 await assert.rejects(f.api.driveClient(url,'wrong',new AbortController().signal).ping(),/unauthorized/);
 await f.client.ping();await f.client.sync([]);
 assert.deepEqual(f.requests,['ping','ping','sync']);
 assert.equal(f.rows.size,0);
});
test('Bỏ qua phản hồi sai mã đề hoặc thiếu danh sách bài trước khi ghi',async()=>{
 const f=fixture([make('001',1)],[make('001',3)]);
 const item=f.remote.get(code);
 item.exam.code='2';
 await f.run();
 item.exam.code='1';
 item.exam.items.pop();
 assert.equal(await f.get(),false);
 assert.equal(f.rows.get(code).exam.createdAt,1);
});
test('Có thể hủy kết nối, không gửi yêu cầu mới',async()=>{
 const f=fixture();
 const controller=new AbortController();
 const client=f.api.driveClient(url,secret,controller.signal);
 controller.abort();
 await assert.rejects(client.list(),/cancelled/);
 assert.equal(f.requests.length,0);
});

test('Đề nhập cục bộ và dữ liệu đã xóa không được gửi lên Drive',async()=>{
 const sample={...make('0312',2),key:['@de-ngoai',year,'312'],localOnly:true};
 const f=fixture();
 f.rows.set('local',sample);
 await f.run();
 assert.equal(f.remote.size,0);
 assert.deepEqual(f.requests,['list']);
});
