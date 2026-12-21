/* Lớp giao diện xem thử. Không can thiệp vào chấm bài hay dữ liệu. */
(() => {
 'use strict';
 if (new URLSearchParams(location.search).get('giao-dien') !== 'python') return;
 const root=document.documentElement, asset=document.currentScript.src, prefKey='tht-a-bench-appearance:v1';
 const modeNames={lite:['Nhẹ','Lightweight'],balanced:['Cân bằng','Balanced'],full:['Đầy đủ','Full']};
 const words=(vi,en)=>root.lang==='en'?en:vi;
 let mode='balanced', fast=false, selected=null;
 try{const p=JSON.parse(localStorage.getItem(prefKey)||'{}');if(modeNames[p.mode])mode=p.mode;fast=p.fast===true}catch{}
 function paint(save){
  root.dataset.aBench=fast?'lite':mode;
  if(save)try{localStorage.setItem(prefKey,JSON.stringify({mode,fast}))}catch{}
  if(selected){
   for(const b of selected.querySelectorAll('[data-bench-choice]'))b.setAttribute('aria-pressed',String(b.dataset.benchChoice===mode));
   selected.querySelector('input').checked=fast;
   const label=modeNames[root.dataset.aBench];
   selected.querySelector('.a-bench-current').textContent=words('Đang dùng: '+label[0],'Active: '+label[1]);
  }
 }
 function appendEffects(panel){
  if(panel.querySelector('.a-bench-effects'))return;
  const box=document.createElement('div');box.className='a-bench-effects';
  const b=document.createElement('b');b.textContent=words('Mức hiệu ứng Bàn chạy','Workbench effects');box.append(b);
  const row=document.createElement('div');row.className='a-appearance-mode';box.append(row);
  for(const [key,[vi,en]] of Object.entries(modeNames)){
   const button=document.createElement('button');button.type='button';button.textContent=words(vi,en);button.dataset.benchChoice=key;
   button.addEventListener('click',()=>{mode=key;paint(true)});row.append(button);
  }
  const status=document.createElement('small');status.className='a-bench-current';
  const hint=document.createElement('p');hint.className='a-bench-current';hint.textContent=words('Nhẹ: nền đặc, tĩnh. Cân bằng: có ánh màu, không làm mờ. Đầy đủ: kính trong, viền bắt sáng và nền xanh–vàng.','Lightweight: solid and still. Balanced: tinted, no blur. Full: translucent glass, edge highlights and blue–gold depth.');
  const label=document.createElement('label'), input=document.createElement('input');
  label.className='a-bench-fast';input.type='checkbox';label.append(input,words('Ưu tiên hiệu năng','Prioritize performance'));
  input.addEventListener('change',()=>{fast=input.checked;paint(true)});
  box.append(label,status,hint);selected=box;panel.append(box);paint(false);
 }
 const css=document.createElement('link');css.rel='stylesheet';css.href=new URL('ban-chay-python.css?v=2',asset);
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
  copy();new MutationObserver(copy).observe(root,{attributes:true,attributeFilter:['lang']});paint(false);
  const panel=document.getElementById('appearancePanel');
  if(panel){
   new MutationObserver(()=>{if(!panel.hidden)appendEffects(panel)}).observe(panel,{childList:true,attributes:true,attributeFilter:['hidden']});
   if(!panel.hidden)appendEffects(panel);
  }
 },{once:true});
 document.head.append(css);
})();
