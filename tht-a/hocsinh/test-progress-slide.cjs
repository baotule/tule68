// Chạy từ máy chủ cục bộ cổng 8145. Phòng giả với đúng một ví dụ.
const assert=require('node:assert/strict');
const {chromium}=require('playwright'),R=require('./room.js');
const room=R.fromExam({code:'001',items:[{points:10,problem:{
 title:'Bài thử',story:'In số 2',filename:'thu.py',examples:[{input:'',output:'2'}]
}}]},{id:'test-one',minutes:60,mode:'practice',starts:null});
const base='http://127.0.0.1:8145/tht-a/';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.BROWSER_PATH});
 try{
  const p=await browser.newPage(),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  async function change(button,panel,sign){
   const m=await p.evaluate(async({button,panel})=>{
    document.querySelector(button).click();
    const el=document.querySelector(panel),motion=el._motion;
    const shift=new DOMMatrix(motion.effect.getKeyframes()[0].transform).m41;
    let overflow=0;
    do{
     await new Promise(requestAnimationFrame);
     overflow=Math.max(overflow,document.documentElement.scrollWidth-innerWidth);
    }while(motion.playState==='running');
    return {shift,overflow,clipped:el.parentElement.classList.contains('slideFrame4')};
   },{button,panel});
   assert(m.shift*sign>=26,JSON.stringify(m));assert.equal(m.overflow,0);assert(!m.clipped);
  }
  for(const [width,height] of [[360,740],[390,844],[820,1180]]){
   await p.setViewportSize({width,height});await p.goto(base);
   assert(await p.evaluate(()=>THTPreview.guest));await p.click('#btnStartApp');
   await p.waitForFunction(()=>THTApp.state.currentExam);
   await change('[data-tab=view]','#pane-view',1);
   await change('[data-tab=compose]','#pane-compose',-1);
   await p.goto(base+'hocsinh/#room='+R.encode({...room,id:'test-'+width}));
   await p.fill('#gateName','Bạn Mẫu');await p.fill('#gateClass','5/1');await p.click('#start');
   await p.waitForSelector('#workspace');
   await change('[data-view=write]','.work-grid',1);
   await change('[data-view=read]','.work-grid',-1);
   await p.evaluate(()=>{for(const view of ['write','read','result','read','write'])document.querySelector('[data-view='+view+']').click()});
   await p.waitForFunction(()=>!document.querySelector('.slideFrame4'));
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   console.log('Đạt hai chiều và chuyển nhanh',width);
  }
  for(const [code,symbol] of [['print(1)','×'],['print(2)','✓']]){
   await p.click('[data-view=write]');await p.fill('#code',code);await p.click('#run');
   await p.waitForSelector('#cases summary',{timeout:60000});
   const out=await p.evaluate(()=>[document.querySelector('#path4 path:last-of-type').getTotalLength(),document.querySelector('#path4 text').textContent]);
   assert.deepEqual(out,[190,symbol]);
  }
  await p.emulateMedia({reducedMotion:'reduce'});
  for(const total of [1,2,5,40]){
   for(const done of [0,1,Math.ceil(total/2),total]){
    const result=await p.evaluate(({done,total})=>{
     const path=document.querySelector('#path4');
     Motion4.progress(path,done,total,Array(done).fill(true));
     const svg=path.querySelector('svg');
     return [svg.querySelector('path:last-of-type').getTotalLength(),Number(svg.querySelector('text:last-child').getAttribute('x')),svg.getAnimations({subtree:true}).length];
    },{done,total});
    assert(Math.abs(result[0]-190*done/total)<.001);assert.equal(result[1],200);assert.equal(result[2],0);
   }
  }
  assert.deepEqual(errors,[]);console.log('Đạt 1 ví dụ đúng/sai, 1–40 mốc và giảm chuyển động');
 }finally{await browser.close()}
})();
