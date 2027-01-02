// Chromium, hồ sơ mới. Đo màu đã tính trên vùng có nền đặc và vùng chạm thực tế.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.BROWSER_PATH});
 try{
 const p=await browser.newPage({viewport:{width:360,height:740},reducedMotion:'reduce'});
 p.setDefaultTimeout(12000);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const base='http://127.0.0.1:8145/tht-a/';
 async function measure(page){
  const results=await p.evaluate(()=>{
   const small=[],ratios=[];
   for(const el of document.querySelectorAll('button,a[href],input:not([type=file],[type=hidden],[type=checkbox],[type=radio]),select,summary')){
    const r=el.getBoundingClientRect();
    if(!r.width||!r.height||getComputedStyle(el).visibility==='hidden')continue;
    if(Math.min(r.width,r.height)<45.99)small.push([el.id||el.className||el.tagName,Math.round(r.width),Math.round(r.height)]);
   }
   function lum(rgb){
    const nums=rgb.match(/[\d.]+/g)?.map(Number);
    if(!rgb.startsWith('rgb')||nums.length!==3)return null;
    return nums.reduce((sum,n,i)=>{const x=n/255;return sum+[.2126,.7152,.0722][i]*(x<=.04045?x/12.92:((x+.055)/1.055)**2.4)},.05);
   }
   for(const [id] of Motion4.palettes)for(const theme of ['light','dark']){
    document.documentElement.dataset.palette=id;THTAppearance.paint(theme);
    for(const el of document.querySelectorAll('#result,#cases summary,#cases pre,#joinCode,#joinName,#joinClass,.question-body h2,#codeInk span,#gateInfo,.card-title,#cfgExamCode,#cfgCount,#composeGroup,.a-controls button')){
     if(!el.getBoundingClientRect().width)continue;
     let bg=null;
     for(let n=el;n;n=n.parentElement){
      const css=getComputedStyle(n);if(css.backgroundImage.includes('gradient'))break;
      bg=lum(css.backgroundColor);if(bg!==null)break;
     }
     const fg=lum(getComputedStyle(el).color);if(!fg||!bg)continue;
     ratios.push([Math.round(100*Math.max(bg,fg)/Math.min(bg,fg))/100,id,theme,el.id||el.className]);
    }
   }
   return {small,min:ratios.sort((a,b)=>a[0]-b[0])[0],pairs:ratios.length,width:document.documentElement.scrollWidth};
  });
  console.log(page,JSON.stringify(results));return results;
 }
 const checks=[];
 await p.goto(base);assert(await p.evaluate(()=>THTPreview.guest));checks.push(await measure('Sảnh thầy'));
 await p.click('#btnStartApp');await p.waitForFunction(()=>THTApp.state.currentExam);checks.push(await measure('Soạn đề'));
 await p.goto(base+'hocsinh/');checks.push(await measure('Sảnh em'));
 await p.click('#demo');await p.fill('#gateName','Bạn Mẫu');await p.fill('#gateClass','5/9');await p.click('#start');
 await p.focus('[data-view=read]');await p.keyboard.press('ArrowRight');assert(await p.isVisible('#code'));
 await p.fill('#code','if True:\n    print(42) # Mẫu');await p.press('#code','Escape');await p.keyboard.press('Tab');
 assert(!await p.evaluate(()=>document.activeElement.id==='code'));
 checks.push(await measure('Viết mã'));
 const session=await p.context().newCDPSession(p);await session.send('Emulation.setCPUThrottlingRate',{rate:4});
 await p.click('#run');await p.waitForSelector('#cases summary',{timeout:70000});
 assert(await p.isVisible('#panel-result'));checks.push(await measure('Kết quả CPU 4×'));
 assert.deepEqual(errors,[]);
 for(const x of checks){assert.equal(x.width,360);assert.deepEqual(x.small,[]);assert(x.min?.[0]>=4.5)}
 }finally{await browser.close()}
})();
