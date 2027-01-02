const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.BROWSER_PATH});
 try{
 const p=await b.newPage({viewport:{width:390,height:844}});p.setDefaultTimeout(4000);
 await p.goto('http://127.0.0.1:8145/tht-a/hocsinh/');
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 for(let i=1;i<=6;i++){
  await p.click('#theme');
  await p.locator('.sample4').nth(i).click();
  for(const mode of ['dark','light','auto']){
   await p.click('[data-mode-choice='+mode+']');
   await p.waitForFunction(m=>document.documentElement.dataset.themePref===m,mode);
   await p.click('#theme');
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  }
  await p.keyboard.press('Escape');
  await p.reload();
  assert(await p.evaluate(i=>document.documentElement.dataset.palette===Motion4.palettes[i][0],i));
 }
 await p.click('#theme');await p.locator('.sample4').first().click();await p.check('.paletteOptions input');
 await p.keyboard.press('Escape');await p.reload();assert(await p.evaluate(()=>document.documentElement.hasAttribute('data-still')));
 await p.click('#demo');await p.fill('#gateClass','3/1');await p.fill('#gateName','Bạn Mẫu');await p.click('#start');
 await p.click('#submit');const hold=p.locator('.hold4');await hold.focus();await p.keyboard.down('Space');await p.keyboard.up('Space');
 await p.waitForTimeout(950);assert(await hold.isVisible());
 await p.keyboard.down('Enter');await p.waitForSelector('#finished');await p.keyboard.up('Enter');assert.deepEqual(errors,[]);
 }finally{await b.close()}
})();
