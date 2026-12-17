/* Browser smoke test and documentation captures. Synthetic PIN and pupil only. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const {createHash,randomInt}=require('node:crypto');
const {chromium,webkit}=require('playwright');
const C=require('./short-room.js'),R=require('./room.js');
const root=path.dirname(__dirname),base='/tule68/tht-a/';
const pin=String(randomInt(10000000,100000000));
const hash=createHash('sha256').update('tule68-tht-a1:'+pin).digest('hex');
const types={'.html':'text/html;charset=utf-8','.js':'application/javascript;charset=utf-8','.css':'text/css;charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpeg':'image/jpeg','.woff2':'font/woff2','.ttf':'font/ttf','.pdf':'application/pdf'};
const server=http.createServer((req,res)=>{
 try{
  const url=new URL(req.url,'http://localhost');if(!url.pathname.startsWith(base))return res.writeHead(404).end();
  const name=url.pathname.endsWith('/')?url.pathname+'index.html':url.pathname;
  const file=path.resolve(root,name.slice(base.length));
  if(!file.startsWith(root+path.sep))return res.writeHead(404).end();
  let content=fs.readFileSync(file);
  if(file.endsWith('/js/app.js'))content=content.toString('utf8').replace(/(const PIN_HASH = ')[a-f0-9]+/,'$1'+hash);
  res.setHeader('Content-Type',types[path.extname(file)]||'application/octet-stream');
  res.end(content);
 }catch{res.writeHead(404).end();}
});
const engine=process.env.ENGINE==='webkit'?webkit:chromium;
const testout=process.env.TEST_OUTPUT;
async function capture(p,n){if(testout){fs.mkdirSync(testout,{recursive:true});await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:path.join(testout,n+'.png'),animations:'disabled'});}}
async function safeWidth(p){const overflow=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1?[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>innerWidth+1&&e.getBoundingClientRect().width&&getComputedStyle(e).position!=='absolute').slice(0,12).map(e=>e.id||e.tagName+'.'+e.className):[]);assert.deepEqual(overflow,[],'page has horizontal overflow');}
async function run(){
 await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
 const browser=await engine.launch({executablePath:engine===chromium?process.env.BROWSER_PATH||undefined:undefined});
 const local='http://127.0.0.1:'+server.address().port;
 const host=process.env.PUBLIC_HOST?'https://baotule.github.io':local,url=host+base;
 try{
  for(const width of [1280,390])for(const theme of ['light','dark']){
   const tag=width+'-'+theme,ctx=await browser.newContext({viewport:{width,height:width===390?844:920},colorScheme:theme,reducedMotion:'reduce',hasTouch:width===390});
   if(host!==local)await ctx.route(host+'/**',async route=>{const req=new URL(route.request().url()), response=await fetch(local+req.pathname+req.search);await route.fulfill({status:response.status,contentType:response.headers.get('content-type')||'text/plain',body:Buffer.from(await response.arrayBuffer())});});
   await ctx.addInitScript(m=>localStorage.setItem('tht-a1-theme',m),theme);
   const p=await ctx.newPage(), errors=[];p.on('pageerror',e=>errors.push(e.message));
   await p.goto(url);await p.locator('#btnStartApp').waitFor();await safeWidth(p);await capture(p,'giao-vien-'+tag);
   await p.locator('#btnStartApp').click();await p.locator('#pinInput').fill(pin);await p.locator('#btnPinUnlock').click();
   await p.waitForFunction(()=>!!window.THTApp?.state?.currentExam);
   const titles=await p.evaluate(()=>THTApp.state.currentExam.items.map(x=>x.problem.title));assert.equal(titles.length,4);
   await capture(p,'soan-de-'+tag);
   await p.locator('[data-tab=grade]').click();await safeWidth(p);
   await p.locator('#bankChooseButton').click();const search=p.locator('.bank-combo-panel input');
   await search.fill('MP103');await p.locator('.bank-combo-option').first().waitFor();
   assert.match(await p.locator('.bank-combo-option').first().innerText(),/MP103/);
   await capture(p,'chon-bai-'+tag);
   await search.press('ArrowDown');await search.press('Enter');
   assert.equal(await p.locator('#graderProblemSelect').inputValue(),'MP103');
   await p.locator('#bankChooseButton').click();await search.press('Escape');assert.equal(await search.isVisible(),false);
   await p.locator('[data-tab=view]').click();await p.locator('#makeStudentRoom').click();
   await p.locator('#roomMode').selectOption('exam');await p.locator('#roomMinutes').fill('42');
   await p.locator('#roomMakeLink').click();
   await p.locator('#roomResult').waitFor({timeout:5000}).catch(async e=>{throw Error(tag+': '+await p.locator('#roomNote').innerText()+': '+e.message);});
   const code=await p.locator('#roomDisplayCode').innerText();assert.equal(C.decode(code).minutes,42);
   assert.match(await p.locator('#roomLink').getAttribute('href'),/\/hs\/#ma=/);
   assert((await p.locator('#roomQr path').getAttribute('d')).length>100);
   await capture(p,'phat-de-'+tag);
   await p.locator('#roomProject').click();await p.locator('#roomProjector').waitFor();assert.equal(await p.locator('#projectCode').innerText(),code);
   await capture(p,'man-chieu-'+tag);
   await p.locator('#roomProjector button').click();
   const s=await ctx.newPage(),requests=[];s.on('pageerror',e=>errors.push(e.message));s.on('request',r=>requests.push(r.url()));
   await s.goto(url+'hs/?lop=thu#ma='+code);
   await s.waitForURL('**/hocsinh/?lop=thu#ma='+code);
   assert.equal(await s.locator('#joinCode').inputValue(),code);
   await s.locator('#joinCode').fill(code.slice(0,-1)+(code.endsWith('Z')?'A':'Z'));
   assert.match(await s.locator('#shortJoinError').innerText(),/Mã chưa đúng/);
   await s.locator('#joinCode').fill(code.toLowerCase().replace('-',''));await s.locator('#joinName').fill('Nguyễn An');await s.locator('#joinClass').fill('5A');
   await safeWidth(s);await capture(s,'nhap-ma-'+tag);
   await s.locator('#shortJoinButton').click();await s.locator('#gate').waitFor({timeout:20000}).catch(async e=>{throw Error(await s.locator('#shortJoinError').innerText()+': '+e.message);});
   assert.match(await s.locator('#namedCandidate').innerText(),/Nguyễn An · Lớp 5A/);
   await s.locator('#start').click();
   const actual=[];
   for(let i=0;i<titles.length;i++){await s.locator('#tasks button').nth(i).click();actual.push(await s.locator('#question h2').innerText());}
   assert.deepEqual(actual,titles);
   await s.locator('#code').fill('if a > 0:');await s.locator('#code').press('End');await s.locator('#code').press('Enter');
   assert.equal(await s.locator('#code').inputValue(),'if a > 0:\n    ');
   await safeWidth(s);await capture(s,'lam-bai-'+tag);
   assert.equal(requests.some(u=>u.includes('/data/details/')),false);
   const sample=await ctx.newPage();await sample.goto(url+'hocsinh/#ma='+C.sample);
   assert.equal(await sample.locator('#joinCode').inputValue(),C.sample);
   await sample.locator('#joinName').fill('Hà An');await sample.locator('#joinClass').fill('5B');await sample.locator('#shortJoinButton').click();
   await sample.locator('#gate').waitFor();
   assert.match(await sample.locator('#gateTitle').innerText(),/03\/12\/2026/);
   const old=await ctx.newPage(),legacy=R.normalize({format:R.FORMAT,version:1,id:'legacy-test',title:'Đề cũ',code:'099',mode:'practice',minutes:15,tasks:[{title:'Một bài',story:'Tính tổng.',points:10}]});
   const hashPart='#room='+R.encode(legacy);await old.goto(url+'student/?tu=cu'+hashPart);
   await old.waitForURL('**/hocsinh/?tu=cu'+hashPart);assert.equal(await old.locator('#gateTitle').innerText(),'Đề cũ');
   assert.deepEqual(errors,[]);
   await ctx.close();
   console.log('PASS '+engine.name()+' '+tag+': QR hiển thị, mã đúng/sai, 4 bài đúng thứ tự, mẫu, link cũ, bộ chọn và tự thụt lề');
  }
 }finally{await browser.close();server.close();}
}
run().catch(e=>{console.error(e);server.close();process.exitCode=1;});
