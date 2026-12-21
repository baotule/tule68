/* Optional D1 UI. No exam, export, history, or access-control dependencies. */
(() => {
 'use strict';
 if(new URLSearchParams(location.search).get('giao-dien')!=='scratch')return;
 const root=document.documentElement, head=document.currentScript, get=(s)=>document.querySelector(s);
 const barSets=[...document.querySelectorAll('.topbar .tools-group,.w-head .tools-group')];
 const pane=get('#pane-compose');
 if(!barSets.length||!pane||!head)return;
 const css=document.createElement('link');
 css.rel='stylesheet';css.href=new URL('../css/d1-scratch-skin.css?v=2',head.src).href;
 css.onload=init;
 document.head.append(css);
 function init(){
  const prefs=['lite','balanced','full'],storageKey='tht-d1-scratch-preview-profile';
  const getProfile=()=>{try{const s=localStorage.getItem(storageKey);if(prefs.includes(s))return s;}catch{}return 'balanced';};
  const set=(v)=>{root.dataset.d1Studio=v;try{localStorage.setItem(storageKey,v);}catch{}};
  root.dataset.d1Studio=getProfile();
  const badge=document.createElement('span');badge.className='d1s-preview-badge';
  const intro=get('#welcomeScreen .w-title');if(intro)intro.before(badge);
  const dialog=document.createElement('dialog');
  dialog.className='d1s-mode';
  dialog.setAttribute('aria-labelledby','d1s-settings-heading');
  dialog.innerHTML='<form method="dialog"><div class="d1s-head"><h2 id="d1s-settings-heading"></h2><button type="submit" class="d1s-close">×</button></div><label class="fld"><span id="d1s-mode-label"></span><select id="d1s-profile"><option value="lite"></option><option value="balanced"></option><option value="full"></option></select></label><p id="d1s-mode-help" class="d1s-info"></p></form>';
  document.body.append(dialog);
  const profile=get('#d1s-profile');profile.value=root.dataset.d1Studio;
  profile.onchange=()=>{if(prefs.includes(profile.value))set(profile.value);};
  const gears=barSets.map(set=>{
   const b=document.createElement('button');
   b.className='round d1s-gear';b.type='button';b.setAttribute('aria-haspopup','dialog');
   b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/><circle cx="8" cy="6" r="2" fill="var(--d1s-panel)"/><circle cx="15" cy="12" r="2" fill="var(--d1s-panel)"/><circle cx="10" cy="18" r="2" fill="var(--d1s-panel)"/></svg>';
   set.insertBefore(b,set.querySelector('.btn-lock'));
   b.onclick=()=>{if(!dialog.open)dialog.showModal();};
   return b;
  });
  const strip=document.createElement('aside');
  strip.className='d1s-strip no-print';strip.setAttribute('aria-labelledby','d1s-title');
  strip.innerHTML='<div class="d1s-intro"><p class="d1s-kicker"></p><h2 class="d1s-title" id="d1s-title"></h2><p class="d1s-info"></p><button id="d1s-run-demo" class="btn-sm d1s-run" type="button"></button></div><div class="d1s-code"><div class="d1s-block"></div><div class="d1s-block"></div><div class="d1s-block"></div></div><div class="d1s-stage" aria-hidden="true"><img src="assets/scratch-cat.svg" alt=""><span class="d1s-speech"></span></div><p class="d1s-status" role="status"></p>';
  pane.prepend(strip);
  const run=get('#d1s-run-demo'), blocks=[...strip.querySelectorAll('.d1s-block')];
  const copy={
   vi:{beta:'Đang thử · Xưởng Scratch',settings:'Cài đặt giao diện',close:'Đóng',mode:'Mức hiệu ứng',modes:['Nhẹ','Cân bằng','Đầy đủ'],help:'Nhẹ: nền đặc, tĩnh. Cân bằng: ánh màu, không làm mờ. Đầy đủ: kính trong, viền bắt sáng và nền xanh–hổ phách.',kicker:'MINH HỌA TƯƠNG TÁC · D1',name:'Xưởng Scratch',info:['60 phút · biên tập kịch bản','120 phút · chọn đề có sẵn'],run:'⚑ Chạy thử',blocks:['Khi bấm cờ xanh','Di chuyển 10 bước','Đợi 0,5 giây'],status:['Minh họa thứ tự lệnh, không ảnh hưởng đề đang soạn.','Đã bấm cờ xanh.','Mèo di chuyển 10 bước.','Hoàn tất · mèo đã di chuyển 10 bước.'],done:'Xong rồi!'},
   en:{beta:'Preview · Scratch Workshop',settings:'Appearance',close:'Close',mode:'Effects',modes:['Lightweight','Balanced','Full'],help:'Lightweight: solid and still. Balanced: tinted, no blur. Full: translucent glass, edge highlights and green–amber depth.',kicker:'INTERACTIVE DEMO · D1',name:'Scratch Workshop',info:['60 minutes · edit a scenario','120 minutes · choose a prepared exam'],run:'⚑ Run demo',blocks:['When green flag clicked','Move 10 steps','Wait 0.5 seconds'],status:['This demo does not modify your exam.','Green flag clicked.','Cat moves 10 steps.','Done · the cat moved 10 steps.'],done:'Done!'}
  };
  const tr=()=>copy[root.lang.toLowerCase().startsWith('en')?'en':'vi'];
  function currentMode(){return get('#edDuration')?.value==='120'||get('#composeLayout')?.hidden?1:0;}
  function note(){strip.querySelector('.d1s-info').textContent=tr().info[currentMode()];}
  function step(n){
   strip.dataset.step=String(n);
   blocks.forEach((b,i)=>b.setAttribute('aria-current',String(i===n-1)));
   strip.querySelector('.d1s-status').textContent=tr().status[n];
  }
  let timers=[];
  run.onclick=()=>{
   timers.forEach(clearTimeout);timers=[];step(0);
   if(root.dataset.d1Studio==='lite'||matchMedia('(prefers-reduced-motion: reduce)').matches){step(3);return;}
   run.disabled=true;
   for(const [ms,n] of [[70,1],[360,2],[920,3]])timers.push(setTimeout(()=>{step(n);if(n===3)run.disabled=false;},ms));
  };
  function words(){
   const c=tr();badge.textContent=c.beta;
   get('#d1s-settings-heading').textContent=c.settings;dialog.querySelector('.d1s-close').setAttribute('aria-label',c.close);
   get('#d1s-mode-label').textContent=c.mode;get('#d1s-mode-help').textContent=c.help;
   Array.from(profile.options).forEach((e,i)=>{e.textContent=c.modes[i];});
   gears.forEach(b=>{b.title=c.settings;b.setAttribute('aria-label',c.settings);});
   strip.querySelector('.d1s-kicker').textContent=c.kicker;get('#d1s-title').textContent=c.name;
   run.textContent=c.run;blocks.forEach((b,i)=>{b.textContent=c.blocks[i];});
   strip.querySelector('.d1s-speech').textContent=c.done;note();step(Number(strip.dataset.step)||0);
  }
  new MutationObserver(words).observe(root,{attributes:true,attributeFilter:['lang']});
  const layout=get('#composeLayout');
  if(layout)new MutationObserver(note).observe(layout,{attributes:true,attributeFilter:['hidden']});
  pane.addEventListener('change',note);
  words();
 }
})();
