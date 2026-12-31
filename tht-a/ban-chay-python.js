/* Lớp giao diện xem thử. Không can thiệp vào chấm bài hay dữ liệu. */
(() => {
 'use strict';
 if (new URLSearchParams(location.search).get('giao-dien') !== 'python') return;
 const root=document.documentElement, asset=document.currentScript.src, prefKey=window.THTPreview?.key('tht-a-bench-appearance:v1')||'tht-a-bench-appearance:v1';
 const modeNames={lite:['Nhẹ','Lightweight'],balanced:['Cân bằng','Balanced'],full:['Đầy đủ','Full']};
 const words=(vi,en)=>root.lang==='en'?en:vi;
 let mode='balanced', fast=false, selected=null;
 try{const p=JSON.parse(localStorage.getItem(prefKey)||'{}');if(Object.hasOwn(modeNames,p.mode))mode=p.mode;fast=p.fast===true}catch{}
 function paint(save){
  root.dataset.aBench=fast?'lite':mode;
  if(save)try{localStorage.setItem(prefKey,JSON.stringify({mode,fast}))}catch{}
  if(selected){
   const active=root.dataset.aBench;
   selected.toggleAttribute('data-bench-override',fast);
   for(const b of selected.querySelectorAll('[data-bench-choice]')){
    const key=b.dataset.benchChoice;
    b.textContent=words(...modeNames[key]);
    b.setAttribute('aria-pressed',String(key===active));
   }
   selected.querySelector('input').checked=fast;
   const label=modeNames[active];
   selected.querySelector('#aBenchRunning').textContent=words('Đang chạy: '+label[0],'Running: '+label[1]);
   const reason=selected.querySelector('#aBenchOverride');
   reason.hidden=!fast;
   if(fast){
    const saved=modeNames[mode];
    reason.textContent=words(
     'Ưu tiên hiệu năng đang giữ mức Nhẹ. Tắt tùy chọn để dùng mức đã chọn: '+saved[0]+'.',
     'Performance priority keeps Lightweight active. Turn it off to use your saved choice: '+saved[1]+'.');
   }
   selected.querySelector('.a-bench-heading').textContent=words('Mức hiệu ứng Bàn chạy','Workbench effects');
   selected.querySelector('.a-bench-fast-text').textContent=words('Ưu tiên hiệu năng','Prioritize performance');
   selected.querySelector('.a-bench-hint').textContent=words('Nhẹ: nền đặc, tĩnh. Cân bằng: có ánh màu, không làm mờ. Đầy đủ: kính trong, viền bắt sáng và nền xanh–vàng.','Lightweight: solid and still. Balanced: tinted, no blur. Full: translucent glass, edge highlights and blue–gold depth.');
  }
 }
 function appendEffects(panel){
  if(panel.querySelector('.a-bench-effects'))return;
  const box=document.createElement('div');box.className='a-bench-effects';
  const heading=document.createElement('b');heading.className='a-bench-heading';box.append(heading);
  const row=document.createElement('div');row.className='a-appearance-mode';box.append(row);
  for(const key of Object.keys(modeNames)){
   const button=document.createElement('button');button.type='button';button.dataset.benchChoice=key;button.setAttribute('aria-describedby','aBenchRunning aBenchOverride');
   button.addEventListener('click',()=>{mode=key;paint(true)});row.append(button);
  }
  const status=document.createElement('div');status.className='a-bench-status';status.setAttribute('role','status');
  const running=document.createElement('strong');running.id='aBenchRunning';
  const reason=document.createElement('small');reason.id='aBenchOverride';reason.hidden=true;
  status.append(running,reason);
  const hint=document.createElement('p');hint.className='a-bench-current a-bench-hint';
  const label=document.createElement('label'), input=document.createElement('input'), caption=document.createElement('span');
  label.className='a-bench-fast';input.type='checkbox';caption.className='a-bench-fast-text';
  input.setAttribute('aria-describedby','aBenchRunning aBenchOverride');
  label.append(input,caption);
  input.addEventListener('change',()=>{fast=input.checked;paint(true)});
  box.append(label,status,hint);selected=box;panel.append(box);paint(false);
 }
 const css=document.createElement('link');css.rel='stylesheet';css.href=new URL('ban-chay-python.css?v=3',asset);
 css.addEventListener('load',()=>{
  const make=(tag,name)=>{const x=document.createElement(tag);x.className=name;return x;};
  const badge=make('div','a-bench-preview no-print');
  document.querySelector('#welcomeScreen .w-inner')?.prepend(badge);
  const ribbon=make('div','a-bench-ribbon no-print');
  const title=make('h2','a-bench-title'), mark=make('span','a-bench-tag'), detail=make('p','a-bench-detail');
  mark.textContent='>_ PY';mark.setAttribute('aria-hidden','true');ribbon.append(title,detail,mark);
  document.querySelector('#pane-grade .grader-grid')?.before(ribbon);
  const copy=()=>{
   badge.textContent=words('Đang thử · Bàn chạy Python','Preview · Python workbench');
   title.textContent=words('Bàn chạy Python','Python workbench');
   detail.textContent=words('Chọn bài và mã nguồn bên trái, đối chiếu test và Subtest bên phải.','Choose a problem and source code on the left; compare test and subtest results on the right.');
  };
  copy();new MutationObserver(()=>{copy();paint(false)}).observe(root,{attributes:true,attributeFilter:['lang']});paint(false);
  const panel=document.getElementById('appearancePanel');
  if(panel){
   new MutationObserver(()=>{if(!panel.hidden)appendEffects(panel)}).observe(panel,{childList:true,attributes:true,attributeFilter:['hidden']});
   if(!panel.hidden)appendEffects(panel);
  }
 },{once:true});
 document.head.append(css);
})();
