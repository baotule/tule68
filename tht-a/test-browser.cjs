/* Chạy: npm install playwright (ngoài repo), npx playwright install chromium,
   NODE_PATH=... node tht-a/test-browser.cjs. BROWSER_PATH tùy chọn.
   Chỉ thay mã băm trên bản sao tạm và chặn toàn bộ truy cập mạng thật. */
'use strict';
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {createHash,randomInt,randomUUID}=require('node:crypto');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const raw=require('./data/de_mau_0312.js');
const root=fs.mkdtempSync(path.join(os.tmpdir(),'tht-a-browser-'));
const fixture=path.join(root,'tht-a');
fs.cpSync(__dirname,fixture,{recursive:true});
const output=process.env.TEST_OUTPUT;
if(output)fs.mkdirSync(output,{recursive:true});
const pin=String(randomInt(10000000,100000000));
const hash=createHash('sha256').update('tule68-tht-a1:'+pin).digest('hex');
const app=path.join(fixture,'js/app.js');
fs.writeFileSync(app,fs.readFileSync(app,'utf8').replace(/(const PIN_HASH = ')[a-f0-9]+/,'$1'+hash));
const pageURL=pathToFileURL(path.join(fixture,'index.html')).href;
const endpoint='https://script.google.com/macros/s/'+randomUUID()+'/exec', proof=randomUUID();
const mockRecords=new Map(), requests=[];
let passed=0;
const okay=name=>console.log('PASS '+(++passed)+' · '+name);
const check=(p,f,arg)=>p.waitForFunction(f,arg,{timeout:12000});
const visible=(p,id)=>p.locator(id).waitFor({state:'visible'});
async function login(p){
 await p.locator('#btnStartApp').click();await p.locator('#pinInput').fill(pin);await p.locator('#btnPinUnlock').click();
 await check(p,()=>!!window.THTApp.state.currentExam);
}
const section=(p,name)=>p.locator('[data-tab="'+name+'"]').click();
const image=async(p,n)=>{if(output){await p.locator('#toastWrap').evaluate(el=>el.replaceChildren());await p.screenshot({path:path.join(output,n+'.png'),animations:'disabled',...(n.startsWith('de-mau-390')?{fullPage:true}:{})})}};
const chooseFile=(p,json,name='de-thu.json')=>p.locator('#externalExamFile').setInputFiles({name,mimeType:'application/json',buffer:Buffer.from(typeof json==='string'?json:JSON.stringify(json))});
async function doc(p,selector,name,magic){
 const pending=p.waitForEvent('download',{timeout:60000});await p.locator(selector).last().click();const d=await pending;
 const local=await d.path();assert.equal(fs.readFileSync(local).subarray(0,magic.length).toString(),magic);
 if(output)await d.saveAs(path.join(output,name));
}
async function run(){
 const browser=await chromium.launch({executablePath:process.env.BROWSER_PATH||undefined,args:['--allow-file-access-from-files']});
 try{
  const session=await browser.newContext({viewport:{width:1280,height:900},reducedMotion:'reduce',acceptDownloads:true});
  await session.route('https://**/*',async route=>{
   if(route.request().url()!==endpoint)return route.abort();
   const req=JSON.parse(route.request().postData());requests.push(req);
   assert.equal(req.app,'A');
   const id=(year,code)=>year+'|'+code.replace(/^0+(?=\d)/,'');
   const result={ok:true};
   if(req.key!==proof)result.error='unauthorized';
   else if(req.action==='list')result.records=Array.from(mockRecords.values(),({exam,...meta})=>meta);
   else if(req.action==='get')result.record=mockRecords.get(id(req.year,req.code))||null;
   else if(req.action==='put')mockRecords.set(id(req.record.year,req.record.code),req.record);
   else if(req.action==='delete')mockRecords.set(id(req.year,req.code),{year:req.year,code:req.code,updatedAt:req.updatedAt,deleted:true});
   await route.fulfill({json:result});
  });
  const p=await session.newPage(), errors=[];
  p.on('pageerror',err=>errors.push(err.message));
  await p.goto(pageURL);
  assert.equal(await p.locator('#pinInput').isVisible(),false);
  assert.equal(await p.locator('#welcomeScreen [data-open-sample]').count(),0);
  await p.locator('#btnStartApp').click();await visible(p,'#pinInput');await p.locator('#btnPinCancel').click();
  okay('Màn chào như cũ, không mở đề mẫu công khai');
  await p.evaluate(()=>localStorage.setItem('tht-a1-history',JSON.stringify([{id:'old',createdAt:'2025-12-01T00:00:00Z',year:'2025-2026',level:'phuong',problemIds:['SH001'],points:[10]}])));
  await p.reload();await login(p);
  const current=await p.evaluate(()=>THTApp.state.currentExam.items.map(i=>i.problem.id));
  assert.equal(current.length,4);
  await section(p,'view');
  await doc(p,'#pane-view [data-act=dl-exam-docx]','de-sinh.docx','PK');
  await doc(p,'[data-act=pdf-exam]','de-sinh.pdf','%PDF-');
  await p.evaluate(()=>{window.print=()=>{window.didPrint=true}});
  await p.locator('[data-act=print-exam]').click();await check(p,()=>window.didPrint&&document.querySelector('.pp-page'));
  assert.match(await p.locator('#examPaperContainer').innerText(),/không kể thời gian giao đề/);
  okay('Đề sinh 001, Word, PDF và in vẫn giữ bố cục');
  await section(p,'history');
  await visible(p,'[data-open-sample]');
  await p.locator('[data-open-sample]').click();
  assert.equal(await p.locator('#examPaperContainer .ep-prob').count(),4);
  const paper=await p.locator('#examPaperContainer').innerText();
  assert.match(paper,/2 \+ 3 \+ 3 \+ 2 = 10 điểm/);
  assert.match(paper,/Ngày: 03\/12\/2026 - Thời gian làm bài: 60 phút/);
  assert.match(paper,/vethamquan\.\*/);
  assert.doesNotMatch(paper,/Subtest|Ràng buộc|không kể thời gian giao đề|1 giây/);
  assert.equal(await p.locator('#examPaperContainer > .exam-paper > ul > li').count(),4);
  for(const width of [390,1280]){
   await p.setViewportSize({width,height:900});
   for(const theme of ['light','dark']){
    await p.locator('#aTheme').click();await p.locator('[data-mode-choice='+theme+']').click();
    await p.waitForFunction(m=>document.documentElement.dataset.themePref===m,theme);
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await image(p,'de-mau-'+width+'-'+theme);
   }
  }
  okay('Đề mẫu đúng 4 bài, 2–3–3–2, đủ yêu cầu chung; sáng/tối 390 và 1280 px');
  await p.locator('#makeStudentRoom').click();
  await p.locator('#roomMode').selectOption('exam');
  assert.equal(await p.locator('#roomMinutes').inputValue(),'60');
  assert.equal(await p.locator('#roomMakeLink').isVisible(),false);
  const roomDownload=p.waitForEvent('download');
  await p.locator('#roomDownload').click();
  const studentRoom=JSON.parse(fs.readFileSync(await (await roomDownload).path(),'utf8'));
  assert.equal(studentRoom.format,'tht-a-phong-lam-bai');
  assert.equal(studentRoom.tasks.length,4);
  assert(studentRoom.tasks.every(t=>!('solution' in t)&&!('tests' in t)&&t.examples.length));
  await p.locator('#studentRoomDialog form button').click();
  okay('Phát đề 03/12 từ màn giáo viên: đúng 60 phút, không xuất lời giải/test chấm cuối');

  await doc(p,'#pane-view [data-act=dl-exam-docx]','de-mau.docx','PK');
  await doc(p,'[data-act=pdf-exam]','de-mau.pdf','%PDF-');
  await p.evaluate(()=>{window.didPrint=false});
  await p.locator('[data-act=print-exam]').click();await check(p,()=>window.didPrint&&document.querySelector('.pp-page'));
  assert.match(await p.locator('.pp-root').textContent(),/Câu 4 \(2 điểm\): NGÀY HỘI ĐỌC SÁCH/);
  okay('Đề mẫu tải Word, PDF và in đủ nội dung');
  await section(p,'answer');assert.equal(await p.locator('#answerKeyContainer article').count(),4);
  assert.equal(await p.locator('#answerKeyContainer tbody tr').count(),40);
  assert.doesNotMatch(await p.locator('#answerKeyContainer').innerText(),/40%|60%|Subtest/);
  await image(p,'dap-an');
  await doc(p,'#pane-answer [data-act=dl-ans-docx]','dap-an.docx','PK');
  await doc(p,'[data-act=pdf-ans]','dap-an.pdf','%PDF-');
  okay('Đáp án đủ 4 lời giải và 40 test, xuất Word/PDF');
  await section(p,'history');
  await p.setViewportSize({width:390,height:900});
  await p.locator('#pane-history .a-external-actions').evaluate(el=>el.scrollIntoView({block:'start'}));
  await image(p,'nut-nhap');
  const imported=JSON.parse(JSON.stringify(raw));imported.exam.title='Đề nhập kiểm thử';
  await chooseFile(p,imported);await check(p,()=>document.querySelector('#externalNotice').textContent.includes('Đã nhập đề'));
  assert.equal(await p.getByText('Đề nhập kiểm thử',{exact:true}).count(),1);
  await p.locator('#pane-history .a-external-actions').evaluate(el=>el.scrollIntoView({block:'start'}));
  await image(p,'nhap-thanh-cong');
  await chooseFile(p,'{');await check(p,()=>document.querySelector('#externalNotice').textContent.includes('không phải định dạng JSON'));
  await p.locator('#pane-history .a-external-actions').evaluate(el=>el.scrollIntoView({block:'start'}));
  await image(p,'nhap-loi');
  okay('Nhập JSON hợp lệ và báo lỗi JSON hỏng, không lưu mục lỗi');
  await chooseFile(p,imported);await visible(p,'#externalEditor');
  assert.match(await p.locator('#externalEditorError').innerText(),/Mã đề đã tồn tại/);
  await p.locator('#externalCancel').click();
  await p.locator('[data-edit-external]').first().click();
  await p.locator('#externalEditor').getByLabel('Tên đề',{exact:true}).fill('Đề đã sửa và lưu');
  await p.locator('#externalEditor').getByLabel('Mã đề',{exact:true}).fill('0312-B');
  await p.locator('#externalEditor details summary').first().click();
  await p.locator('#externalEditor details').first().getByLabel('Nội dung bài',{exact:true}).fill('<b>Nội dung mới</b> a_N');
  await p.locator('#externalSave').click();await check(p,()=>!document.querySelector('#externalEditor').open);
  await p.reload();await login(p);await section(p,'history');
  const edited=p.locator('.hist-item',{hasText:'Đề đã sửa và lưu'});
  await edited.locator('[data-open-hist]').click();
  await check(p,()=>window.THTApp.state.currentExam?.code==='0312-B');
  assert.match(await p.locator('#examPaperContainer').innerText(),/<b>Nội dung mới<\/b>/);
  assert.equal(await p.locator('#examPaperContainer p b').count(),0);
  assert.match(await p.locator('#examPaperContainer sub').first().innerText(),/N/);
  okay('Trùng mã không ghi đè; sửa, đổi mã, tải lại, giữ định dạng chỉ số và thoát HTML');
  await section(p,'history');
  await p.locator('[data-sample-copy]').click();await p.locator('#externalSave').click();await check(p,()=>!document.querySelector('#externalEditor').open);
  assert.equal(await p.locator('.hist-item',{hasText:'0312-SAO'}).count(),1);
  const old=p.locator('.hist-item',{hasText:'2025-2026'});await old.locator('[data-open-hist]').click();
  await check(p,()=>window.THTApp.state.currentExam?.items[0]?.problem?.id==='SH001');
  assert.equal(await p.evaluate(()=>THTApp.state.currentExam.items[0].problem.id),'SH001');
  okay('Tạo bản sao không sửa mẫu; đề cũ vẫn mở đúng bài');
  await section(p,'history');
  await p.locator('#syncUrl').fill(endpoint);await p.locator('#syncKey').fill(proof);
  await p.locator('#syncSave').click();await p.locator('#syncTest').click();await visible(p,'#syncCompact');
  await p.locator('#syncCompactNow').click();
  await check(p,()=>document.querySelector('#syncCompactStatus').textContent.includes('lần cuối'));
  assert(requests.some(r=>r.action==='put'));
  assert(requests.every(r=>!r.record?.localOnly&&!r.record?.exam?.source));
  await p.locator('#syncSettings').click();await visible(p,'#syncUrl');
  await p.locator('#syncCollapse').click();await visible(p,'#syncCompact');
  await p.locator('#syncSettings').click();await p.locator('#syncKey').fill(randomUUID());await p.locator('#syncTest').click();
  await check(p,()=>document.querySelector('#syncStatus').textContent.includes('Sai mã kết nối'));
  okay('Drive giả: thu gọn, mở lại, thu gọn thủ công, lỗi hiện rõ; không gửi đề mẫu/đề nhập');
  p.once('dialog',dialog=>dialog.accept());await p.locator('#btnClearHistory').click();
  await check(p,()=>document.querySelectorAll('#historyList .hist-item').length===1);
  await p.locator('[data-open-sample]').click();
  assert.equal(await p.locator('#examPaperContainer .ep-prob').count(),4);
  assert.deepEqual(errors,[]);
  okay('Xóa lịch sử không mất mẫu và không có lỗi JS chưa xử lý');
 }finally{await browser.close()}
}
run().then(()=>console.log('TỔNG '+passed+'/'+passed)).catch(error=>{console.error(error);process.exitCode=1}).finally(()=>fs.rmSync(root,{recursive:true,force:true}));
