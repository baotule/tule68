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
async function header(p,sel){
 const result=await p.locator(sel).evaluate(el=>{
  const b=el.querySelector('.brand').getBoundingClientRect(), tools=el.querySelector('.a-controls');
  const items=[...tools.children].filter(el=>el.matches('a,button')&&!el.hidden);
  return {count:items.length,order:items.map(e=>e.id||'guide'),matches:items.every(el=>{
    const r=el.getBoundingClientRect(),svg=el.querySelector('svg[data-glyph="'+el.dataset.mode+'"],svg:not([data-glyph])');
    const q=svg?.getBoundingClientRect(),center=r.top+r.height/2;
    return r.left>=b.right-1&&r.right<=innerWidth&&Math.abs(r.width-r.height)<1&&Math.abs(b.top+b.height/2-center)<1&&
      (!q||(Math.abs(r.left+r.width/2-q.left-q.width/2)<1&&Math.abs(center-q.top-q.height/2)<1));
  }),background:getComputedStyle(el).backgroundImage===getComputedStyle(document.body).backgroundImage,bottom:getComputedStyle(el).borderBottomColor};
 });
 assert.equal(result.count,4,JSON.stringify(result));assert(result.matches,JSON.stringify(result));assert(result.background,JSON.stringify(result));
 assert.deepEqual(result.order,sel==='.site-head'?['guide','studentLang','theme','teacherLink']:['guide','aLanguage','aTheme','btnLockPin']);
}
async function checkContrast(p){
 const values=await p.evaluate(()=>{
  const c=getComputedStyle(document.documentElement);
  const lum=h=>{const x=h.trim().slice(1).match(/../g).map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return x[0]*.2126+x[1]*.7152+x[2]*.0722};
  const bg=lum(c.getPropertyValue('--code-bg'));
  return Object.fromEntries(['fg','keyword','builtin','function','string','number','operator','comment'].map(k=>{
    const fg=lum(c.getPropertyValue('--py-'+k));return [k,(Math.max(bg,fg)+.05)/(Math.min(bg,fg)+.05)];
  }));
 });
 assert(Object.values(values).every(x=>x>=4.5),JSON.stringify(values));
}
const sampleCode='def tong(a, b):\n    if a == 0:  # Số 0\n        print("Không")\n    return a + b\na, b = map(int, input().split())\nprint(tong(a, b))';
async function run(){
 await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
 const browser=await engine.launch({executablePath:engine===chromium?process.env.BROWSER_PATH||undefined:undefined});
 const u='http://127.0.0.1:'+server.address().port+base;
 try {
  for(const width of [390,768,1280])for(const theme of ['light','dark']){
   const tag=width+'-'+theme,ctx=await browser.newContext({viewport:{width,height:width===390?844:900},hasTouch:width<=768,isMobile:width<=768,colorScheme:theme,reducedMotion:'reduce'});
   await ctx.route('https://**/*',r=>r.abort());
   const p=await ctx.newPage(),s=await ctx.newPage(),errors=[];
   for(const page of [p,s])page.on('pageerror',e=>errors.push(e.message));
   await p.goto(u);await s.goto(u+'hs/');await s.waitForURL('**/hocsinh/');
   await header(p,'.w-head');await header(s,'.site-head');
   await p.locator('#aTheme').click();await p.locator('#appearancePanel').waitFor();await safeWidth(p);
   await p.locator('[data-mode-choice='+theme+']').click();
   await s.waitForFunction(m=>document.documentElement.dataset.themePref===m,theme);
   if(testout)await capture(p,'gv-chao-'+tag);
   for(const paper of ['circuit','notebook','blueprint','pixels']){
    await p.locator('#aTheme').click();await p.locator('[data-paper-choice='+paper+']').click();await p.keyboard.press('Escape');
    await s.waitForFunction(m=>document.documentElement.dataset.paper===m,paper);
    await safeWidth(p);await safeWidth(s);
    if(width===390)await capture(s,'hs-chao-'+paper+'-'+theme);
    await s.locator('#demo').click();await s.locator('#gate').waitFor();
    assert(await s.locator('#candidate').isVisible());
    await s.locator('#gateName').fill('Nguyễn An');await s.locator('#gateClass').fill('5A');
    await s.locator('#start').click();await s.locator('#workspace').waitFor();await safeWidth(s);await header(s,'.site-head');
    await checkContrast(s);
    await s.locator('#code').fill(sampleCode);await s.locator('#code').blur();
    assert.equal(await s.locator('#codeInk').textContent(),sampleCode);
    assert.equal(await s.locator('#codeInk .py-builtin').count(),4);
    if(width===390){
     await s.evaluate(()=>window.scrollTo(0,Math.max(0,document.querySelector('.editor-panel').getBoundingClientRect().top+scrollY-78)));
     await capture(s,'hs-lam-'+paper+'-'+theme);
    }
    await s.locator('#submit').click();await safeWidth(s);
    await s.locator('#confirmSubmit button[value=submit]').click();await s.locator('#finished').waitFor();
    await s.locator('#doneBack').click();await s.locator('#lobby').waitFor();await s.evaluate(()=>scrollTo(0,0));
   }
   if(testout)await capture(s,'hs-header-'+tag);
   await p.locator('#btnStartApp').click();await p.locator('#pinInput').waitFor();await safeWidth(p);
   await p.locator('#pinInput').fill(pin);await p.locator('#btnPinUnlock').click();await p.waitForFunction(()=>!!THTApp.state.currentExam);
   await header(p,'.topbar');if(testout)await capture(p,'gv-header-'+tag);
   for(const paper of ['circuit','notebook','blueprint','pixels']){
    await p.locator('#aTheme').click();await p.locator('[data-paper-choice='+paper+']').click();await p.keyboard.press('Escape');
    for(const tab of ['compose','view','answer','grade','history','settings']){
     await p.locator('[data-tab='+tab+']').click();await safeWidth(p);
    }
    await p.locator('[data-tab=view]').click();await p.locator('#makeStudentRoom').click();
    await p.locator('#roomMakeLink').click();await p.locator('#roomResult').waitFor();await safeWidth(p);
    await p.locator('#roomProject').click();await p.locator('#roomProjector').waitFor();await safeWidth(p);
    await p.locator('#roomProjector button').click();
    if(await p.locator('#studentRoomDialog').isVisible())await p.locator('#studentRoomDialog form button').click();
    await p.locator('[data-tab=grade]').click();
    await p.locator('#studentCode').fill(sampleCode);assert.equal(await p.locator('#teacherInk').textContent(),sampleCode);
    const long=Array.from({length:60},(_,i)=>'print('+i+')'+ ' '.repeat(145)+'# cuối').join('\n');
    await p.locator('#studentCode').fill(long);await p.locator('#studentCode').evaluate(el=>{el.scrollTop=350;el.scrollLeft=250;el.dispatchEvent(new Event('scroll'));});
    const pos=await p.evaluate(()=>['studentCode','teacherInk','codeGutter'].map(id=>{const e=document.getElementById(id);return [e.scrollTop,e.scrollLeft,getComputedStyle(e).lineHeight]}));
    assert.equal(pos[0][0],pos[1][0]);assert.equal(pos[0][0],pos[2][0]);assert.equal(pos[0][1],pos[1][1]);assert.equal(pos[0][2],pos[1][2]);
    await p.locator('#studentCode').fill(sampleCode);
    await p.locator('#studentCode').blur();
   }
   if(testout&&width===390&&theme==='light'){
    await s.locator('#demo').click();await s.locator('#gateName').fill('Nguyễn An');await s.locator('#gateClass').fill('5A');await s.locator('#start').click();
    for(const [key,code] of [['dung',sampleCode],['sai','print(0)'],['loi','a = 1\nif a > 0\n    print(a)']]){
     await s.locator('#code').fill(code);await s.locator('#run').click();await s.locator('#cases summary').first().waitFor({timeout:60000});
     assert((await s.locator('#cases').innerText()).includes({dung:'Đúng',sai:'Kết quả mong đợi',loi:'Dòng 2: thiếu dấu hai chấm ở cuối lệnh if'}[key]));
     await s.evaluate(()=>scrollTo(0,document.querySelector('.result-section').getBoundingClientRect().top+scrollY-320));
     await capture(s,'ket-qua-'+key);
    }
   }
   assert.deepEqual(errors,[]);await ctx.close();
   console.log('PASS '+engine.name()+' '+tag+' · bốn chủ đề, hai thanh trên, bố cục, tương phản cú pháp, chốt bài và cuộn đồng bộ');
  }
 }finally{await browser.close();server.close();}
}
run().catch(e=>{console.error(e);server.close();process.exitCode=1});
