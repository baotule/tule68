/* NODE_PATH=... BROWSER_PATH=... STUDENT_ZIP_DIR=... node hocsinh/test-browser.cjs */
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {pathToFileURL}=require('node:url');
const {chromium}=require('playwright');
const R=require('./room.js');
const app=path.dirname(__dirname), dir=process.env.STUDENT_ZIP_DIR||app;
const BASE='/tule68/tht-a';
const cssMime={'.jpeg':'image/jpeg','.svg':'image/svg+xml','.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.ttf':'font/ttf'};
const server=http.createServer((req,res)=>{
 try{const url=new URL(req.url,'http://localhost'),name=url.pathname.endsWith('/')?url.pathname+'index.html':url.pathname;
 if(name==='/tule68/motion-ui3/preview-access.js'){
  res.setHeader('Content-Type','application/javascript');
  return res.end(fs.readFileSync(path.join(app,'../motion-ui3/preview-access.js')));
 }
 const packed=name.startsWith('/packed/');
 const folder=packed?path.resolve(dir):app;
 if(!packed&&!name.startsWith(BASE+'/'))return res.writeHead(404).end();
 const p=path.resolve(folder,'.'+decodeURIComponent(name.slice(packed?7:BASE.length)));
 if(!p.startsWith(folder+path.sep))return res.writeHead(404).end();
 const b=fs.readFileSync(p);res.setHeader('Content-Type',cssMime[path.extname(p)]||'application/octet-stream');res.end(b);
 }catch{res.writeHead(404).end();}
});
function draft(name){return R.normalize({format:R.FORMAT,version:1,id:name,title:'Đề thử tính giờ',code:'001',minutes:1,mode:'exam',starts:null,
 tasks:[{title:'Tổng hai số',story:'Tính tổng hai số.',points:10,filename:'tong.py',examples:[{input:'1 2',output:'3'}]}]});}
async function start(p){
 await p.locator('#gateName').fill('Nguyễn An');await p.locator('#gateClass').fill('5A');await p.locator('#candidate').fill('A07');await p.locator('#start').click();await p.locator('#workspace').waitFor();
}
async function expectRun(p,code,needle){
 if(await p.locator('[data-view=write]').isVisible())await p.click('[data-view=write]');
 await p.locator('#code').fill(code);await p.locator('#run').click();
 await p.waitForFunction(needle=>[...document.querySelectorAll('#cases summary')].some(s=>s.textContent.includes(needle)),needle,{timeout:50000});
}
async function run(){
 await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
 const browser=await chromium.launch({executablePath:process.env.BROWSER_PATH||undefined});
 const file=pathToFileURL(path.join(dir,'hocsinh/index.html')).href, web='http://127.0.0.1:'+server.address().port+BASE+'/hocsinh/';
 const env=process.env.TEST_OUTPUT;
 try{
  const teacher=await browser.newPage({viewport:{width:1280,height:900},reducedMotion:'reduce'});
  await teacher.goto(new URL('../',web).href);
  assert(await teacher.evaluate(()=>window.THTPreview?.guest));
  const popup=teacher.waitForEvent('popup');
  await teacher.locator('#welcomeScreen a[href="hocsinh/index.html"]').click();
  const welcome=await popup;
  await welcome.waitForFunction(()=>document.querySelector('.brand img')?.naturalWidth>0 && document.querySelector('.solo-typist')?.naturalWidth>0);
  assert.match(welcome.url(),/\/tule68\/tht-a\/hocsinh\/index\.html$/);
  await welcome.getByRole('heading',{name:'Phòng làm bài Tin học trẻ Bảng A'}).waitFor();
  assert.equal(await welcome.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  const cycle=welcome.locator('#theme');
  for(const [i,mode] of ['auto','light','dark','auto'].entries()){
    assert.equal(await cycle.getAttribute('data-mode'),mode);
    const box=await cycle.evaluate((b,mode)=>{const a=b.getBoundingClientRect(),c=b.querySelector('[data-glyph="'+mode+'"]').getBoundingClientRect();return [a.width,a.height,Math.abs(a.x+a.width/2-c.x-c.width/2),Math.abs(a.y+a.height/2-c.y-c.height/2)];},mode);
    assert.deepEqual(box,[46,46,0,0]);
    if(i<3){await cycle.click();await welcome.locator('[data-mode-choice='+['light','dark','auto'][i]+']').click();}
  }
  assert.equal(await cycle.getAttribute('data-mode'),'auto');
  assert.match(await cycle.getAttribute('aria-label'),/Tự động/);
  assert.match(await welcome.locator('.author-credit').innerText(),/Lê Bảo Tú[\s\S]+Giáo viên Tin học/);
  async function checkSchoolNote(page){
    assert.equal(await page.evaluate(()=>document.querySelector('.entry-grid').getBoundingClientRect().bottom<
      document.querySelector('.author-credit').getBoundingClientRect().top),true);
    assert(await page.locator('#schoolSaying').innerText());
    assert.equal(await page.locator('#nextSchoolSaying').count(),0);
    assert.equal(await page.locator('#schoolNote').evaluate(el=>el.getBoundingClientRect().width<=490.02),true);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  }
  await checkSchoolNote(welcome);
  assert.equal(await welcome.locator('#pauseSchoolSaying').isVisible(),false);
  const palette=page=>page.evaluate(()=>getComputedStyle(document.documentElement).getPropertyValue('--welcome-bg').trim());
  assert.equal(await palette(welcome),await palette(teacher));
  await cycle.click();await welcome.locator('[data-mode-choice=dark]').click();
  await teacher.waitForFunction(()=>document.documentElement.dataset.themePref==='dark');
  assert.equal(await palette(welcome),await palette(teacher));
  const backdrop=await welcome.locator('body').evaluate(x=>getComputedStyle(x).backgroundImage);
  assert.equal(backdrop,await teacher.locator('#welcomeScreen').evaluate(x=>getComputedStyle(x).backgroundImage));
  await teacher.locator('#aTheme').click();await teacher.locator('[data-mode-choice=auto]').click();
  await welcome.waitForFunction(()=>document.documentElement.dataset.themePref==='auto');
  assert.equal(await palette(welcome),await palette(teacher));

  assert.equal(await welcome.locator('#projectionInk .py-keyword').count(),3);
  if(env)await welcome.screenshot({path:path.join(env,'chao-online-1280.png'),fullPage:true});
  await welcome.close();await teacher.close();
  console.log('PASS · Từ Bảng A mở tab học sinh cùng đường dẫn; logo HNH và hoạt cảnh tải trên web');
  let p=await browser.newPage({viewport:{width:1280,height:870},acceptDownloads:true});
  const errors=[],outgoing=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.route('https://**/*',r=>{outgoing.push(r.request().url());return r.abort();});
  let location=file;
  try{await p.goto(file)}
  catch(e){
   if(!e.message.includes('ERR_BLOCKED_BY_ADMINISTRATOR'))throw e;
   console.warn('SKIP file:// · ERR_BLOCKED_BY_ADMINISTRATOR. Tiếp tục kiểm tra qua HTTP cục bộ.');
   location=new URL('/packed/hocsinh/',web).href;await p.close();p=await browser.newPage({viewport:{width:1280,height:870}});p.on('pageerror',e=>errors.push(e.message));await p.route('https://**/*',r=>{outgoing.push(r.request().url());return r.abort()});await p.goto(location);
  }
  await p.locator('#demo').click();await start(p);
  await expectRun(p,'a, b = map(int, input().split())\nprint(a + b)','Đúng');
  assert.match(await p.locator('#result').innerText(),/2\/2/);
  await p.context().setOffline(true);
  await p.click('#customMode');
  await p.fill('#trial','3\n5');
  await p.fill('#code','print(int(input()) + int(input()))');
  await p.click('#run');await p.waitForFunction(()=>document.querySelector('#cases pre')?.textContent==='8');
  await p.click('#clearTrial');await p.fill('#code','print(77)');await p.click('#run');
  await p.waitForFunction(()=>document.querySelector('#cases pre')?.textContent==='77');
  await p.fill('#code','while True: pass');await p.click('#run');await p.click('#halt');
  assert.match(await p.textContent('#result'),/Đã dừng/);
  await p.waitForTimeout(1200);assert.equal(await p.textContent('#cases'),'');
  await p.context().setOffline(false);await p.click('#examplesMode');
  console.log('PASS · Python đã nạp, ngắt mạng, nhiều dòng, đầu vào rỗng và dừng');
  await expectRun(p,'def tong(a, b):\n    if b < 0:  # Số âm\n        return a - abs(b)\n    return a + b\na, b = map(int, input().split())\nprint(tong(a, b))','Đúng');
  assert.equal(await p.locator('#codeInk .py-keyword').first().textContent(),'def');
  assert.equal(await p.locator('#codeInk .py-comment').first().textContent(),'# Số âm');
  const mirror=await p.evaluate(()=>[document.querySelector('#code').value,document.querySelector('#codeInk').textContent]);
  assert.equal(mirror[0],mirror[1]);
  const alignment=await p.evaluate(()=>['code','codeInk'].map(id=>{
    const f=getComputedStyle(document.getElementById(id));return [f.textAlign,f.paddingLeft,f.fontSize,f.lineHeight];
  }));
  assert.equal(alignment[0][0],'left');assert.deepEqual(alignment[0],alignment[1]);
  await p.locator('#code').fill('x = "<span>không phải HTML</span>"');
  assert.equal(await p.locator('#codeInk span span').count(),0);
  assert.match(await p.locator('#codeInk .py-string').textContent(),/<span>/);
  await expectRun(p,'def tong(a, b):\n    if b < 0:  # Số âm\n        return a - abs(b)\n    return a + b\na, b = map(int, input().split())\nprint(tong(a, b))','Đúng');
  if(env)await p.screenshot({path:path.join(env,'phong-1280.png')});
  await expectRun(p,'print(0)','Chưa đúng');
  await expectRun(p,'while True:\n    pass','Quá thời gian');
  await expectRun(p,'a, b = map(int, input().split())\nprint(a + b)','Đúng');
  await p.locator('#tasks button').nth(1).click();await p.locator('#code').fill('print(3)');
  await p.reload();await p.locator('#workspace').waitFor();
  assert.match(await p.locator('#code').inputValue(),/a \+ b/);
  assert.deepEqual(outgoing,[]);
  await p.locator('#submit').click();await p.getByText('Xác nhận từng bước').click();await p.getByText('Chốt bài ngay').click();
  let pending=p.waitForEvent('download');await p.locator('#exportFinal').click();
  let saved=JSON.parse(fs.readFileSync(await (await pending).path(),'utf8'));
  assert.equal(saved.answers[1].code,'print(3)');assert.equal(saved.candidate,'A07');
  console.log(location===file?'file://':'HTTP','PASS · Python đúng/sai/TLE, chạy lại, không ra mạng, nháp qua tải lại, chốt và tải bài nhiều câu');
  assert.deepEqual(errors,[]);await p.close();

  const o=await browser.newPage({viewport:{width:390,height:860},colorScheme:'dark'});
  await o.goto(web);
  await o.waitForFunction(()=>document.querySelector('.brand img')?.naturalWidth>0 && document.querySelector('.solo-typist')?.naturalWidth>0);
  assert.equal(await o.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  await checkSchoolNote(o);
  if(env)await o.screenshot({path:path.join(env,'chao-online-390.png'),fullPage:true});
  await o.locator('#demo').click();await start(o);
  assert.equal(await o.locator('#schoolNote').isVisible(),false);
  await expectRun(o,'a, b = map(int, input().split())\nprint(a + b)','Đúng');
  assert.equal(await o.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  if(env){
    await o.screenshot({path:path.join(env,'phong-390.png'),fullPage:true});
    await o.setViewportSize({width:1280,height:880});
    await o.emulateMedia({colorScheme:'light',reducedMotion:'reduce'});
    await expectRun(o,'def tong(a, b):\n    if b < 0:  # Số âm\n        return a - abs(b)\n    return a + b\na, b = map(int, input().split())\nprint(tong(a, b))','Đúng');
    await o.screenshot({path:path.join(env,'goc-code-online-1280.png')});
  }
  await o.close();
  console.log('PASS · Cùng giao diện online HTTP, 390 px tối, chạy Python thật');

  const off=await browser.newPage();
  await off.clock.install({time:new Date(2026,11,17,8,0,0)});
  await off.goto(location);await off.locator('#join').click();await off.locator('#file').setInputFiles({name:'de.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(draft('offline-timer')))});
  await off.locator('#candidate').fill('A07');await off.locator('#verifyRoom').fill('BAD');await off.locator('#start').click();
  assert.match(await off.locator('#message').innerText(),/chưa khớp/);await off.locator('#verifyRoom').fill('001');
  await start(off);await off.locator('#code').fill('print(42)');
  await off.clock.fastForward(31e3);await off.reload();
  assert.equal(await off.locator('#code').inputValue(),'print(42)');
  assert.match(await off.locator('#clock').innerText(),/00:[12]\d/);
  await off.clock.fastForward(31e3);await off.locator('#finished').waitFor();
  assert.match(await off.locator('#finishHeading').innerText(),/hết giờ/);
  await off.reload();await off.locator('#finished').waitFor();await off.close();
  console.log(location===file?'file://':'HTTP','PASS · Đồng hồ không đặt lại sau tải trang; hết giờ khóa bài nhưng còn tải được');

  const timed=await browser.newPage();
  const begins=Date.UTC(2026,11,17,1,0,0);
  await timed.clock.install({time:new Date(begins-31000)});
  await timed.clock.pauseAt(new Date(begins-30000));
  const published={...draft('web-timer'),starts:begins};
  await timed.goto(web);await timed.locator('#join').click();
  await timed.locator('#joinLink').fill('https://example.invalid/hocsinh/#room='+R.encode(published));
  await timed.locator('#joinOpen').click();
  assert.match(await timed.locator('#message').innerText(),/đúng link/);
  await timed.locator('#joinLink').fill(web+'#room='+R.encode(published));
  await timed.locator('#joinOpen').click();
  if(env)await timed.screenshot({path:path.join(env,'cho-mo-online.png'),fullPage:true});
  assert.equal(await timed.locator('#start').isDisabled(),true);
  await timed.clock.fastForward(60e3);await start(timed);
  assert.match(await timed.locator('#clock').innerText(),/00:3[01]/);
  await timed.locator('#code').fill('print(42)');await timed.clock.fastForward(31e3);
  await timed.locator('#finished').waitFor();assert.equal(await timed.locator('#workspace').isVisible(),false);
  if(env)await timed.screenshot({path:path.join(env,'phong-het-gio.png')});
  await timed.close();
  console.log('PASS · Dán link đúng Bảng A, vào muộn online vẫn kết thúc cùng giờ; màn hình kết thúc giữ nút tải');
  const word=await browser.newPage({reducedMotion:'no-preference'});
  const clockOrigin=new Date(2026,11,17,9,0,0);
  await word.clock.install({time:clockOrigin});
  await word.clock.pauseAt(new Date(clockOrigin.getTime()+1000));
  await word.goto(web);
  const saying=()=>word.locator('#schoolSaying').innerText();
  const original=await saying();
  await word.clock.fastForward(11900);
  assert.equal(await saying(),original);
  await word.clock.fastForward(200);
  const second=await saying();assert.notEqual(second,original);
  await word.locator('#pauseSchoolSaying').click();
  await word.mouse.move(0,0);
  await word.clock.fastForward(25000);assert.equal(await saying(),second);
  await word.locator('#pauseSchoolSaying').click();await word.mouse.move(0,0);
  await word.clock.fastForward(12100);assert.notEqual(await saying(),second);
  await word.emulateMedia({reducedMotion:'reduce'});
  await word.locator('#pauseSchoolSaying').waitFor({state:'hidden'});
  const still=await saying();
  await word.clock.fastForward(13000);assert.equal(await saying(),still);
  await word.close();
  console.log('PASS · Lời hay đổi đúng 12 giây, tạm dừng được, giảm chuyển động giữ câu tĩnh');

 }finally{await browser.close();server.close();}
}
run().catch(e=>{console.error(e);process.exitCode=1;server.close();});
