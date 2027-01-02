/* Máy chủ cục bộ 8145. Chỉ dùng chế độ xem thử với bài giả. */
'use strict';
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.BROWSER_PATH||undefined});
 try{
  const p=await b.newPage({viewport:{width:1280,height:900},acceptDownloads:true,reducedMotion:'reduce'});
  const errors=[], requests=[];p.on('pageerror',e=>errors.push(e.message));
  await p.route('https://**/*',r=>{requests.push(r.request().url());return r.abort();});
  await p.goto('http://127.0.0.1:8145/tht-a/');
  assert(await p.evaluate(()=>window.THTPreview?.guest));await p.click('#btnStartApp');
  await p.waitForFunction(()=>!!window.THTApp.state.currentExam);
  await p.locator('[data-tab=history]').click();await p.locator('[data-open-sample]').click();
  await p.waitForFunction(()=>THTApp.state.currentExam?.source==='sample');
  const {room,codes}=await p.evaluate(()=>{const exam=THTApp.state.currentExam;
   return {room:THTRoom.fromExam(exam,{id:'room-testing',mode:'exam',minutes:60,starts:null}),
    codes:exam.items.map(({problem:p})=>p.solutionCode||p.solution||'')};
  });
  assert.equal(room.tasks.length,4);assert(typeof codes[0]==='string'&&codes[0].includes('print'));
  const attempt={format:'tht-a-bai-lam',version:1,roomId:room.id,examCode:room.code,candidate:'A07',started:100,finished:60100,
   reason:'submitted',answers:room.tasks.map((t,i)=>({task:i+1,filename:t.filename,code:[codes[0],'print("Không đúng")','',''][i]}))};
  const item=(name,d)=>({name:name+'.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(d))});
  await p.locator('[data-tab=grade]').click();
  await p.locator('#batchFiles').setInputFiles([item('de',room),item('bai',attempt),item('khong-khop',{...attempt,candidate:'A08',examCode:'OTHER'})]);
  await p.waitForFunction(()=>document.querySelectorAll('#batchTable tbody tr').length===2);
  await p.locator('#batchRun').click();
  await p.waitForFunction(()=>/Đã chấm|Không chấm được/.test(document.querySelector('#batchStatus').textContent),null,{timeout:120000});
  assert.match(await p.locator('#batchStatus').innerText(),/Đã chấm 1\/2/,await p.locator('#batchTable').innerText());
  const row=await p.locator('#batchTable tbody tr').first().locator('td').allTextContents();
  assert.deepEqual(row.slice(5,10),['2','0','0','0','2 / 10']);
  await p.getByRole('button',{name:'A07',exact:true}).click();await p.locator('#batchDetail').waitFor();
  assert.match(await p.locator('#batchDetail').innerText(),/Test 01 · Subtest 1 · AC/);
  await p.locator('#batchDetail button').click();
  const dl=p.waitForEvent('download');await p.locator('#batchCsv').click();
  assert.match(fs.readFileSync(await (await dl).path(),'utf8'),/^\uFEFF"Mã học sinh"[\s\S]*"A07"/);
  if(process.env.TEST_OUTPUT)await p.screenshot({path:path.join(process.env.TEST_OUTPUT,'batch-1280.png')});
  await p.locator('#batchClear').click();assert.equal(await p.locator('#batchTable tbody tr').count(),0);
  const s=await b.newPage({hasTouch:true,viewport:{width:390,height:844},reducedMotion:'reduce'});
  s.on('pageerror',e=>errors.push(e.message));await s.goto('http://127.0.0.1:8145/tht-a/hocsinh/');
  await s.locator('#studentLang').click();await s.getByRole('button',{name:'Open sample'}).waitFor();
  await s.locator('#studentLang').click();await s.locator('#demo').click();await s.locator('#gateName').fill('Hà An');await s.locator('#gateClass').fill('5B');await s.locator('#candidate').fill('T01');await s.locator('#start').click();
  await s.click('[data-view=write]');const ed=s.locator('#code');await ed.fill('if a:  # comment');await ed.press('End');await ed.press('Enter');
  assert.equal(await ed.inputValue(),'if a:  # comment\n    ');
  await ed.press('Control+z');assert.equal(await ed.inputValue(),'if a:  # comment');
  await ed.fill('    print(a)');await ed.press('End');
  assert.equal(await ed.evaluate(e=>e.dispatchEvent(new InputEvent('beforeinput',{inputType:'insertLineBreak',bubbles:true,cancelable:true}))),false);
  assert.equal(await ed.inputValue(),'    print(a)\n    ');
  await ed.press('Backspace');assert.equal(await ed.inputValue(),'    print(a)\n');
  await s.locator('[data-edit=indent]').click();await s.locator('[data-edit=colon]').click();
  assert.equal(await ed.inputValue(),'    print(a)\n    :');
  assert.match(await s.locator('#cursorPos').innerText(),/Dòng 2, cột 6/);
  assert.equal((await s.locator('#codeInk').textContent()),await ed.inputValue());
  await s.locator('#submit').click();assert.match(await s.locator('#submitMissing').innerText(),/chưa viết mã/);
  assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);
  console.log('PASS: isolated real Python scores correct/wrong/blank; mismatched exam; CSV BOM; Enter, beforeinput, undo, touch keys, caret, bilingual lobby and blank count.');
 }finally{await b.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
