// Chỉ thử trên máy chủ cục bộ, với hai hồ sơ trình duyệt mới.
const assert=require('node:assert/strict'),{chromium}=require('playwright');
const base='http://127.0.0.1:8145/tht-a/';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.BROWSER_PATH});
 const errors=[];
 async function open(url){
  const p=await browser.newPage({viewport:{width:1366,height:768}});
  p.setDefaultTimeout(8000);
  p.on('pageerror',e=>{console.error(e.message);errors.push(e.message)});
  await p.goto(url);
  if(url===base){
   assert(await p.evaluate(()=>window.THTPreview?.guest));
   await p.click('#btnStartApp');await p.waitForFunction(()=>window.THTApp?.state.currentExam);
  }
  return p;
 }
 try{
  const t=await open(base);
  console.log('Đã mở xem thử');
  const ids=await t.evaluate(()=>THTApp.state.currentExam.items.map(x=>x.problem.id));
  await t.locator('[data-swap-idx]').first().click();
  await t.waitForFunction(old=>THTApp.state.currentExam.items[0].problem.id!==old,ids[0]);
  await t.click('[data-tab=view]');await t.click('#makeStudentRoom');await t.selectOption('#roomMode','exam');
  await t.fill('#roomStarts',new Date(Date.now()+7*3600000-60000).toISOString().slice(0,16));
  await t.locator('#studentRoomDialog details summary').first().click();
  await t.fill('#contestName','Hội thi minh họa');await t.fill('#contestClasses','3,4/2,5/1');
  await t.click('#roomMakeLink');
  console.log(await t.textContent('#roomNote'));
  const key=await t.textContent('#roomDisplayCode');
  assert(key.length>9);
  const s=await open(base+'hs/#ma='+key.toLowerCase());
  await s.fill('#joinName','Học Sinh Mẫu');await s.fill('#joinClass','5/1');await s.click('#shortJoinButton');
  await s.click('#start');await s.waitForSelector('#workspace');
  for(const [width,height] of [[360,740],[390,844],[820,1180],[1024,1366],[1180,820],[1440,900],[1366,768]]){
   await s.setViewportSize({width,height});
   if(width<900)await s.click('[data-view=write]');
   console.log(width,await s.locator('#code').boundingBox());
   assert(await s.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  }
  await s.fill('#code','print(42)');await s.click('#customMode');await s.click('#run');
  await s.waitForFunction(()=>document.querySelector('#cases').textContent.includes('42'),null,{timeout:45000});
  await s.click('#examplesMode');await s.click('#run');await s.waitForSelector('#cases details');
  await s.click('#submit');await s.getByText('Xác nhận từng bước').click();await s.getByText('Chốt bài ngay').click();
  await s.click('#showTransfer');await s.waitForSelector('#transferBody img');await s.click('#transferDialog form button');
  const [d]=await Promise.all([s.waitForEvent('download'),s.click('#exportFinal')]);
  const file=require('fs').readFileSync(await d.path());
  const batch=Array.from({length:40},(_,i)=>{
   const data=JSON.parse(file);
   data.candidate='MAU'+i;data.className=['3/1','4/2','5/1'][i%3];
   if(i)for(const a of data.answers)a.code='';
   return {name:i+'.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(data))};
  });
  await t.keyboard.press('Escape');await t.click('[data-tab=grade]');
  await t.setInputFiles('#batchFiles',batch);await t.waitForFunction(()=>document.querySelectorAll('#batchTable tbody tr').length===40);
  await t.click('#batchRun');await t.waitForFunction(()=>document.querySelector('#batchStatus').textContent.includes('Đã chấm 40/40'),null,{timeout:60000});
  await t.click('#contest summary');await t.fill('#tiers','0 0 0 0');await t.click('#rank');
  assert.equal(await t.locator('#rankTable tbody tr').count(),40);
  t.on('dialog',dlg=>dlg.accept());await t.click('#approve');await t.click('#displayRanks');
  assert(!((await t.textContent('#publicRanks')).includes('Học Sinh Mẫu')));await t.keyboard.press('Escape');
  await t.evaluate(()=>{
   const observer=new MutationObserver(()=>{
    const frame=document.querySelector('iframe[title="Bản in hội thi"]');
    if(frame){
     observer.disconnect();
     frame.contentWindow.addEventListener('beforeprint',()=>{
      window.printReady=frame.contentDocument.querySelector('h1').textContent==='GIẤY KHEN'&&frame.contentDocument.querySelector('img').naturalWidth>0;
     });
    }
   });
   observer.observe(document.body,{childList:true});
  });
  await t.locator('.certificate').first().click();await t.waitForFunction(()=>window.printReady);
  const [csv]=await Promise.all([t.waitForEvent('download'),t.click('#rankCsv')]);
  assert(require('fs').readFileSync(await csv.path(),'utf8').includes('5/1'));
  const g=await open(base);await g.click('[data-tab=grade]');
  await g.setInputFiles('#batchFiles',{name:'mau.json',mimeType:'application/json',buffer:require('fs').readFileSync(await d.path())});
  await g.click('#batchRun');await g.waitForFunction(()=>document.querySelector('#batchStop').disabled,null,{timeout:55000});
  console.log(await g.textContent('#batchTable'));
  assert.match(await g.textContent('#batchStatus'),/Đã chấm 1\/1/);
  await g.reload();await g.click('#btnStartApp');await g.click('[data-tab=grade]');await g.click('#restoreRound');
  assert.match(await g.textContent('#batchTable'),/5\/1/);assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})();
