// Dữ liệu giả trong hồ sơ mới. Chạy cùng máy chủ cục bộ của test-flow.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('fs');
const sample={candidate:'HS01',studentName:'Bạn Mẫu',className:'5/1',examCode:'001',roomId:'A-absent',reason:'submitted',started:1,finished:2,
 answers:[{task:1,filename:'A.py',code:'print(1)'}],max:10,report:[{score:8,results:[{subtest:1,label:'1',verdict:'AC'}]}]};
const rounds=Array.from({length:10},(_,i)=>({date:123+i,id:String(i),name:'Đợt '+i,rows:[sample]}));
const file=data=>({name:'so.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(data))});
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.BROWSER_PATH});
 try{
 const p=await browser.newPage();p.setDefaultTimeout(6500);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto('http://127.0.0.1:8145/tht-a/');
 async function enter(){
  assert(await p.evaluate(()=>THTPreview.guest));await p.click('#btnStartApp');await p.click('[data-tab=grade]');
  await p.waitForFunction(()=>THTApp.state.currentExam);
 }
 await enter();
 await p.setInputFiles('#importRounds',file(rounds));
 await p.waitForFunction(()=>document.querySelector('#roundList').length===10);
 await p.reload();await enter();await p.click('#restoreRound');
 const table=()=>p.textContent('#batchTable');
 assert.match(await table(),/8 \/ 10/);
 await p.click('#batchRun');await p.waitForFunction(()=>document.querySelector('#batchStop').disabled);
 console.log('Sau lỗi',await table());
 assert.doesNotMatch(await table(),/8 \/ 10/);
 await p.selectOption('#roundList',{label:'Đợt 0'});await p.click('#restoreRound');assert.match(await table(),/8 \/ 10/);
 const [d]=await Promise.all([p.waitForEvent('download'),p.click('#batchCsv')]);
 assert.match(fs.readFileSync(await d.path(),'utf8'),/"5\/1".*"8";"10"/);
 await p.evaluate(()=>{
  const observer=new MutationObserver(()=>{
   const f=document.querySelector('iframe[title="Bản in bảng điểm"]');
   if(f){observer.disconnect();window.printed=f.contentDocument.body.textContent}
  });observer.observe(document.body,{childList:true});
 });
 await p.click('#batchPrint');await p.waitForFunction(()=>window.printed?.includes('8 / 10'));
 for(const score of [-1,11,'8',null]){
  const invalid=structuredClone(rounds);invalid[9].rows[0].report[0].score=score;
  await p.setInputFiles('#importRounds',file(invalid));
  await p.waitForFunction(()=>!document.querySelector('#importRounds').files.length);
  assert.match(await p.textContent('#batchStatus'),/không hợp lệ/);
  assert.equal(await p.locator('#roundList option').count(),11);
 }
 await p.evaluate(()=>{
  const set=Storage.prototype.setItem;
  Storage.prototype.setItem=function(k,v){if(k.endsWith('grade-history'))throw new DOMException('Đầy','QuotaExceededError');return set.call(this,k,v)};
 });
 await p.fill('#roundName','Chưa lưu');await p.press('#roundName','Tab');await p.waitForSelector('#ledgerWarning:not(:empty)');
 const [backup]=await Promise.all([p.waitForEvent('download'),p.click('#backupRounds')]);
 assert(JSON.parse(fs.readFileSync(await backup.path())).some(r=>r.name==='Chưa lưu'));
 await p.reload();await enter();assert.equal(await p.locator('#roundList option').count(),11);
 const valid=await p.evaluate(()=>{
  const recipe=THTShortRoom.decode('Y6CH-95KU');
  const room=THTRoom.fromExam(THTExternal.sample(THT_SAMPLE_0312),{...recipe,starts:null});
  return {roomId:room.id,examCode:room.code,answers:room.tasks.map((t,i)=>({task:i+1,filename:t.filename,code:'print(1)'}))};
 });
 const before={...sample,...valid,report:valid.answers.map(()=>({...sample.report[0],score:2}))};
 await p.setInputFiles('#importRounds',file([{...rounds[0],name:'Lần đầu',rows:[before]}]));
 await p.waitForFunction(()=>document.querySelector('#roundList').length===12);
 await p.selectOption('#roundList',{label:'Lần đầu'});await p.click('#restoreRound');
 assert.match(await table(),/8 \/ 10/);
 await p.click('#batchRun');await p.click('#batchStop');
 await p.waitForFunction(()=>document.querySelector('#batchTable').textContent.includes('chưa có điểm'));
 assert.doesNotMatch(await table(),/8 \/ 10/);
 const [stopped]=await Promise.all([p.waitForEvent('download'),p.click('#batchCsv')]);
 assert.match(fs.readFileSync(await stopped.path(),'utf8'),/;"";"";"";"";"";"";.*Đã dừng/);
 await p.selectOption('#roundList',{label:'Lần đầu'});await p.click('#restoreRound');
 assert.match(await table(),/8 \/ 10/);
 assert.deepEqual(errors,[]);console.log('Đạt lưu, lỗi, CSV, in, nhập sai và đầy bộ nhớ');
 }finally{await browser.close()}
})();
