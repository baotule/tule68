(function(){
'use strict';
const doc=document,html=doc.documentElement,$=id=>doc.getElementById(id);
// Mặc định (Vở ô li E) + 4 chủ đề tùy chọn (đã bỏ Giấy kẻ ô học trò và Ngân hà dịu mắt).
const palettes=[
 ['original','Mặc định','faf4e6 fffdf7 16244a 525d76 19449e','181613 23201b f6efe2 c4b8a5 7eb0ff','Default'],
 ['dawn','Bình minh','fff5e8 fffdf9 352115 6e4f3c a3410e','1f1610 2c2018 fff2df d4b698 ffb075','Dawn'],
 ['bamboo','Rừng tre','eef5e7 fbfdf7 1a3021 465e49 1f5e36','101d15 1a2c20 ecfaec accba9 8be09e','Bamboo'],
 ['sea','Biển xanh','e9f5f7 f9fefe 11303d 3d5d69 0b6070','0b1e27 132d39 e4f8fc a1cdd7 72dce9','Sea'],
 ['chalk','Bảng đen','f1f4ee fcfdf9 1b2f29 465b53 235043','10251f 18362e f0fbf2 b6d6c3 8ee5c2','Blackboard']
];
const paletteKey='tht-a:palette-v1',reduceKey='tht-a:reduce-v1';
function read(k){try{return localStorage.getItem(k)}catch{return null}}
function save(k,v){try{localStorage.setItem(k,v)}catch{}}
function load(){
 const raw=read(paletteKey);
 const found=palettes.find(p=>p[0]===raw)?.[0];
 if(!found){
  html.dataset.palette='original';
  if(raw==='grid'||raw==='stars')save(paletteKey,'original');
 }else{
  html.dataset.palette=found;
 }
 html.toggleAttribute('data-still',read(reduceKey)==='1');
}
load();
addEventListener('storage',e=>{if(!e.key||[paletteKey,reduceKey].includes(e.key))load()});
const reduced=()=>html.hasAttribute('data-still')||matchMedia('(prefers-reduced-motion: reduce)').matches;
function el(parent,tag,label,cls){
 const n=doc.createElement(tag);if(label!=null)n.textContent=label;
 if(cls)n.className=cls;if(tag==='button')n.type='button';parent.append(n);return n;
}
function options(panel){
 const en=html.lang==='en';
 const box=el(panel,'section',null,'paletteOptions');
 const heading=el(box,'b',null);
 heading.innerHTML='<svg class="ic a-ui-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="3" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><rect x="14" y="3" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><rect x="3" y="14" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><rect x="14" y="14" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>';
 el(heading,'span',en?'4 optional themes':'4 chủ đề màu tùy chọn');
 const row=el(box,'div',null,'swatches');
 for(const [id,name,light,dark,enName] of palettes){
  const btn=el(row,'button',null,'sample4');
  btn.dataset.paletteChoice=id;
  const colors=(html.dataset.theme==='dark'?dark:light).split(' ');
  const sw=el(btn,'i');sw.style.cssText='display:inline-block;width:18px;height:18px;border-radius:50%;flex:0 0 18px;border:1.5px solid #'+colors[2]+';background:linear-gradient(135deg,#'+colors[0]+' 48%,#'+colors[4]+' 52%)';
  el(btn,'span',en?enName:name);
  const check=doc.createElementNS('http://www.w3.org/2000/svg','svg');
  const checkAttrs={class:'a-theme-check',width:'14',height:'14',viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','stroke-width':'2.4','stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true',focusable:'false'};
  for(const [k,v] of Object.entries(checkAttrs))check.setAttribute(k,v);
  const checkPath=doc.createElementNS('http://www.w3.org/2000/svg','path');
  for(const [k,v] of Object.entries({d:'m5 12 4.5 4.5L19 7',fill:'none',stroke:'currentColor','stroke-width':'2.4','stroke-linecap':'round','stroke-linejoin':'round'}))checkPath.setAttribute(k,v);
  check.append(checkPath);btn.append(check);
  btn.setAttribute('aria-label',en?enName:name);
  btn.setAttribute('aria-pressed',String(html.dataset.palette===id));
  btn.onclick=()=>{
   save(paletteKey,id);html.dataset.palette=id;
   for(const b of row.children)b.setAttribute('aria-pressed',String(b===btn));
   if(!reduced())sw.animate([{transform:'scale(.65)',opacity:.4},{transform:'none',opacity:1}],260);
  };
 }
 const rmBtn=el(box,'button',null,'a-opt-btn a-reduce-btn');
 rmBtn.id='btnReduceMotion';
 const syncRm=()=>{
  const on=html.hasAttribute('data-still');
  rmBtn.setAttribute('aria-pressed',String(on));
  rmBtn.replaceChildren();
  el(rmBtn,'span',en?'Reduce motion':'Giảm chuyển động');
  el(rmBtn,'span',on?(en?'On':'Đang bật'):(en?'Off':'Tắt'));
 };
 rmBtn.onclick=()=>{
  const on=!html.hasAttribute('data-still');
  html.toggleAttribute('data-still',on);
  save(reduceKey,on?'1':'0');
  syncRm();
 };
 syncRm();
}
function move(n,frames,ms=320){
 if(!n||reduced()||doc.hidden)return;
 n._motion?.cancel();n._motion=n.animate(frames,{duration:ms,easing:'cubic-bezier(.2,.85,.32,1.05)'});
}
function slide(n,d=1){
 if(!n||!d)return;
 n._motion?.cancel();
 if(reduced()||doc.hidden)return;
 const distance=Math.sign(d)*Math.min(44,Math.round(innerWidth*.075));
 move(n,[{transform:'translateX('+distance+'px)',opacity:.45},{transform:'none',opacity:1}]);
 const frame=n.parentElement,animation=n._motion;
 if(!frame||!animation)return;
 frame.classList.add('slideFrame4');
 frame._slide4=animation;
 function release(){
  if(frame._slide4!==animation)return;
  frame.classList.remove('slideFrame4');
  delete frame._slide4;
 }
 animation.finished.then(release,release);
}
function progress(parent,done,total,passes=[],stage='run'){
 if(!parent||!Number.isInteger(total)||total<1||!Number.isInteger(done)||done<0||done>total)return;
 let n=parent.querySelector('.track4');
 if(!n){n=el(parent,'div',null,'track4');const dots=el(n,'div',null,'dots4');for(let i=0;i<10;i++)el(dots,'i');el(n,'span');}
 const last=done===total,ok=passes.every(Boolean);
 [...n.firstChild.children].forEach((dot,i)=>{
  const t=i*Math.PI/5;
  const [x,y]=last?(ok?[i*3,i<4?10+i*3:31-i*3]:[14,i===9?28:i*2.6]):
   stage==='load'?[14+12*Math.cos(t),14+12*Math.sin(t)]:stage==='read'?[i*3,14]:[(i%5)*6,9+Math.floor(i/5)*7];
  dot.style.transform='translate('+x+'px,'+y+'px)';
 });
 n.firstChild.dataset.stage=stage;
 n.children[1].textContent=last?(ok?'Hoàn tất':'Cần xem lại'):'Còn '+(total-done)+' lượt';
 n.querySelector('svg')?.remove();
 const svg=doc.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 210 24');n.append(svg);
 const position=k=>10+190*k/total;
 svg.innerHTML='<path d="M10 12H200" stroke="currentColor" opacity=".2"/><path d="M10 12H'+position(done)+'" stroke="currentColor" stroke-width="3"/>';
 const stride=Math.ceil(total/24);
 for(let k=1;k<=total;k++){
  if(k%stride&&k!==total&&k!==done)continue;
  const mark=doc.createElementNS(svg.namespaceURI,'text');
  mark.setAttribute('x',position(k));mark.setAttribute('y',17);
  mark.setAttribute('text-anchor','middle');mark.setAttribute('fill','currentColor');
  mark.setAttribute('paint-order','stroke');mark.setAttribute('stroke','var(--card)');mark.setAttribute('stroke-width',3);
  mark.textContent=k>done?'·':passes[k-1]?'✓':'×';svg.append(mark);
 }
 if(done>0)move(svg.children[1],[{strokeDasharray:'190',strokeDashoffset:190/total},{strokeDasharray:'190',strokeDashoffset:0}],190);
}
function chart(parent,rows){
 parent.replaceChildren();const graded=rows.filter(r=>r.report&&!r.error);
 if(!graded.length){el(parent,'p','Chưa có điểm để tổng hợp.');return;}
 const table=el(parent,'table'),body=el(table,'tbody');
 function line(name,value){const tr=el(body,'tr');el(tr,'th',name);el(tr,'td',value);return tr}
 const svg=doc.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 120 120');svg.setAttribute('width','134');parent.prepend(svg);
 for(const sub of [1,2]){
  const pass=graded.filter(row=>row.report.every(p=>{
   const tests=p.results.filter(t=>Number(t.subtest)===sub);
   return tests.length&&tests.every(t=>t.verdict==='AC');
  })).length;
  line('Trọn Subtest '+sub+' ('+(sub===1?40:60)+'%)',pass+'/'+graded.length);
  const c=doc.createElementNS(svg.namespaceURI,'circle'),r=sub===1?49:33;
  for(const [k,v] of Object.entries({cx:60,cy:60,r,fill:'none',stroke:sub===1?'var(--pri)':'var(--ink)','stroke-width':10,pathLength:100,'stroke-dasharray':100,'stroke-dashoffset':100-100*pass/graded.length}))c.setAttribute(k,v);
  svg.append(c);move(c,[{strokeDashoffset:100},{strokeDashoffset:100-100*pass/graded.length}],340);
 }
 const averages=Array.from({length:Math.max(...graded.map(r=>r.report.length))},(_,i)=>{
  const scores=graded.flatMap(r=>r.report[i]?[r.report[i].score]:[]);
  return scores.reduce((n,x)=>n+x,0)/scores.length;
 });
 const best=Math.max(...averages);
 averages.forEach((x,i)=>{
  const tr=line('Bài '+(i+1)+(x===best&&best?' · Cao nhất':''),x.toFixed(2));
  const bar=el(el(tr,'td'),'i',null,'bar4');bar.style.transform='scaleX('+(best?x/best:0)+')';move(bar,[{transform:'scaleX(0)'},{transform:bar.style.transform}]);
 });
}
function hold(dialog){
 const b=dialog.querySelector('[value=submit]');b.type='button';b.classList.add('hold4');b.textContent='Giữ để chốt bài';
 const other=el(dialog,'button','Xác nhận từng bước');
 let timer;
 function cancel(){clearTimeout(timer);timer=null;b.classList.remove('holding')}
 function start(e){
  if(timer||e.repeat||e.type==='pointerdown'&&e.button!==0)return;
  e.preventDefault();b.focus();b.classList.add('holding');
  timer=setTimeout(()=>{cancel();if(dialog.open)dialog.close('submit')},900);
 }
 b.onpointerdown=start;b.onkeydown=e=>{if(['Enter',' '].includes(e.key))start(e)};
 for(const ev of ['pointerup','pointercancel','pointerleave','blur','keyup','lostpointercapture'])b.addEventListener(ev,cancel);
 b.onpointermove=e=>{const r=b.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)cancel()};
 addEventListener('blur',cancel);dialog.addEventListener('close',()=>{cancel();other.textContent='Xác nhận từng bước';dialog.dataset.step=''});
 other.onclick=()=>{if(dialog.dataset.step)dialog.close('submit');else{dialog.dataset.step='1';other.textContent='Chốt bài ngay'}};
}
function wheel(host,items){
 const toggle=el(host,'button','Công cụ trình chiếu'),menu=el(host,'div',null,'wheel4');menu.hidden=true;
 const center=el(menu,'strong','Chọn công cụ');
 function close(){menu.hidden=true;toggle.focus()}
 for(const [i,[name,fn]] of items.entries()){
  const b=el(menu,'button',name);b.style.setProperty('--angle',i*360/items.length+'deg');
  b.onfocus=b.onpointerenter=()=>{menu.style.setProperty('--turn',i*360/items.length+'deg');center.textContent=name+' · '+(i+1)};
  b.onclick=()=>{close();fn()};
 }
 const buttons=[...menu.querySelectorAll('button')];
 toggle.onclick=()=>{menu.hidden=!menu.hidden;if(!menu.hidden)buttons[0].focus()};
 menu.onkeydown=e=>{
  if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close()}
  else if(e.key.startsWith('Arrow')){e.preventDefault();buttons[(buttons.indexOf(doc.activeElement)+buttons.length+(['ArrowDown','ArrowRight'].includes(e.key)?1:-1))%buttons.length].focus()}
  else if(/^[1-5]$/.test(e.key))buttons[+e.key-1]?.click();
 };
}
window.Motion4={palettes,options,slide,progress,chart,hold,wheel};
})();
