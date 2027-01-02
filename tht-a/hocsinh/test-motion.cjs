const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.BROWSER_PATH});
 try{
 for(const who of ['teacher','student']){
  const c=await b.newContext({viewport:{width:390,height:844},colorScheme:'dark'});
  const p=await c.newPage();p.setDefaultTimeout(4000);
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto('http://127.0.0.1:8145/tht-a/'+(who==='student'?'hocsinh/':''));
  const colors=()=>p.evaluate(()=>['--bg','--card','--ink','--pri'].map(k=>getComputedStyle(document.documentElement).getPropertyValue(k)));
  const initial=await colors();
  for(const value of ['original','dawn','bamboo','sea','grid','chalk','stars','unknown','','{"bad":true}']){
   await p.evaluate(v=>{localStorage.setItem('tht-a:palette-v1',v);localStorage.setItem('tule68-preview-v1:tht-a:palette-v1',v);localStorage.setItem('keep-test-data','yes')},value);
   await p.reload();
   assert.deepEqual(await p.evaluate(()=>({
    legacy:localStorage.getItem('tht-a:palette-v1'),keep:localStorage.getItem('keep-test-data'),
    palette:document.documentElement.getAttribute('data-palette'),
    mode:document.documentElement.dataset.themePref,theme:document.documentElement.dataset.theme
   })),{legacy:null,keep:'yes',palette:null,mode:'auto',theme:'dark'});
   assert.deepEqual(await colors(),initial);
  }
  await p.evaluate(()=>localStorage.removeItem('keep-test-data'));
  const button=who==='teacher'?'#aTheme':'#theme';
  for(const mode of ['dark','light','auto']){
   await p.locator(button).first().evaluate(e=>e.click());
   assert.equal(await p.locator('.paletteOptions,.sample4,.swatches').count(),0);
   assert.deepEqual(await p.locator('[data-mode-choice]').evaluateAll(ns=>ns.map(n=>n.dataset.modeChoice)),['auto','light','dark']);
   await p.locator('[data-mode-choice='+mode+']').evaluate(e=>e.click());
   await p.waitForFunction(m=>document.documentElement.dataset.themePref===m,mode);
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  }
  assert.deepEqual(errors,[]);
  await c.close();
 }
 const p=await b.newPage({viewport:{width:390,height:844}});p.setDefaultTimeout(4000);
 await p.goto('http://127.0.0.1:8145/tht-a/hocsinh/');
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.click('#theme');await p.check('.motionOptions input');
 await p.keyboard.press('Escape');await p.reload();assert(await p.evaluate(()=>document.documentElement.hasAttribute('data-still')));
 await p.click('#theme');await p.uncheck('.motionOptions input');
 assert(!await p.evaluate(()=>document.documentElement.hasAttribute('data-still')));
 await p.check('.motionOptions input');await p.keyboard.press('Escape');
 await p.click('#demo');await p.fill('#gateClass','3/1');await p.fill('#gateName','Bạn Mẫu');await p.click('#start');
 await p.click('#submit');const hold=p.locator('.hold4');await hold.focus();await p.keyboard.down('Space');await p.keyboard.up('Space');
 await p.waitForTimeout(950);assert(await hold.isVisible());
 await p.keyboard.down('Enter');await p.waitForSelector('#finished');await p.keyboard.up('Enter');assert.deepEqual(errors,[]);
 }finally{await b.close()}
})();
