(function(){
'use strict';
const doc=document,html=doc.documentElement,$=id=>doc.getElementById(id);
const palettes=[
 ['original','Giao diện gốc','f2f5fb ffffff 16244a 5a6989 1d4aa8','0f1729 17223a e8eef9 93a2c2 6ea0f5'],
 ['dawn','Bình minh','fff8ee fffdf8 3b281c 6e5344 a3410e','231911 35261e fff3df e3c3a8 ffb075'],
 ['bamboo','Rừng tre','f1f6e8 fcfdf5 1e3324 465e49 2d652d','101f16 1e3324 efffea b9d5b4 9ae08b'],
 ['sea','Biển xanh','ecf7f8 f8fefe 123442 3f5f6a 096775','09232d 123442 e4fbff acd4dc 74deed'],
 ['grid','Giấy kẻ ô học trò','fbf8ee fffef8 263657 4d5872 31528a','171f33 263657 fffef8 c4d3ec 99c9ff'],
 ['chalk','Bảng đen phấn trắng','f3f5ef ffffff 1f332d 465b53 254f43','102923 193d33 f3fff4 c0dbce 97eac8'],
 ['stars','Ngân hà dịu mắt','f3f2fb fdfcff 2c2b50 555475 4d458f','191833 2c2b50 f5f3ff d1cfee c2baff']
];
const paletteKey='tht-a:palette-v1',reduceKey='tht-a:reduce-v1';
function read(k){try{return localStorage.getItem(k)}catch{return null}}
function save(k,v){try{localStorage.setItem(k,v)}catch{}}
function load(){
 html.dataset.palette=palettes.find(p=>p[0]===read(paletteKey))?.[0]||'original';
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
 const box=el(panel,'section',null,'paletteOptions');
 el(box,'b','Chủ đề màu');
 const row=el(box,'div',null,'swatches');
 for(const [id,name,light,dark] of palettes){
  const btn=el(row,'button',null,'sample4');
  const colors=(html.dataset.theme==='dark'?dark:light).split(' ');
  const sw=el(btn,'i');sw.style.cssText='background-color:#'+colors[0]+';border-color:#'+colors[4]+';color:#'+colors[1];
  el(btn,'span',id==='original'?'Về giao diện gốc':name);
  btn.setAttribute('aria-pressed',String(html.dataset.palette===id));
  btn.onclick=()=>{
   save(paletteKey,id);html.dataset.palette=id;
   for(const b of row.children)b.setAttribute('aria-pressed',String(b===btn));
   if(!reduced())sw.animate([{transform:({dawn:'translateY(8px)',sea:'translateX(-8px)',grid:'rotateY(80deg)',chalk:'scaleX(.1)',stars:'scale(.25)',bamboo:'rotate(-40deg)'})[id]||'scale(.9)',opacity:.4},{transform:'none',opacity:1}],350);
  };
 }
 const label=el(box,'label'),input=el(label,'input');input.type='checkbox';input.checked=html.hasAttribute('data-still');
 input.onchange=()=>{html.toggleAttribute('data-still',input.checked);save(reduceKey,input.checked?'1':'0')};label.append(' Giảm chuyển động');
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
 // Clip only the moving panel's parent, including during rapid tab changes.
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
const selector='button,a.btn,.card,.panel,.tile,.level-opt,.cat-pill,.chip,.prob-card,.exam-card,.history-item,.hist-item,.w-pill,.bank-combo-option,.prob-mini,.a-file-label,.w-author-card,.w-hero-box,.w-quote,.case,.badge,tr,summary,.seg-btn,[role=tab],[class$="-card"]';
function sweep(e,enter){
 const n=e.target.closest(selector);if(!n||n.contains(e.relatedTarget)||reduced()||e.pointerType==='touch')return;
 const r=n.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
 const shift=Math.abs(x)>Math.abs(y)?'translateX('+Math.sign(x)*100+'%)':'translateY('+Math.sign(y)*100+'%)';
 n._wash?.remove();
 const layer=el(n.closest('dialog')||doc.body,'div',null,'wash4');n._wash=layer;
 Object.assign(layer.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px',borderRadius:getComputedStyle(n).borderRadius});
 const a=el(layer,'i'),frames=[{transform:shift},{transform:'none'}];
 move(a,enter?frames:frames.reverse(),190);
 if(!enter)a._motion?.finished.then(()=>layer.remove(),()=>{});
}
doc.addEventListener('pointerover',e=>sweep(e,true));
doc.addEventListener('pointerout',e=>sweep(e,false));
function clean(){doc.querySelectorAll('.wash4').forEach(n=>n.remove())}
doc.addEventListener('scroll',clean,true);doc.addEventListener('click',clean,true);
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
 // The left endpoint represents zero tests. Test k occupies k/total of the track.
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
