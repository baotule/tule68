/* Visual+ Signal · Motion 12.4: mô hình theo dõi dữ kiện và biến thật.
 * Mỗi hồ sơ khai báo vật thể/cơ chế riêng. Không giả lập giá trị đúng trong trạng thái lỗi. */
(function(global){
'use strict';
const T=global.ThtLab,C=T.Covers;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const col={mint:'#8cebd5',amber:'#ffd293',blue:'#8cc6ed',ink:'#132732',violet:'#dcbcf3',line:'#4d7880',pale:'#eafaf4'};
const rect=(x,y,w,h,f,rx=5,st='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" stroke="${st}"/>`;
const circle=(x,y,r,f,st='none')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${st}"/>`;
const path=(d,stroke=col.mint,w=3,fill='none')=>`<path d="${d}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" fill="${fill}"/>`;
const txt=(x,y,v,size=11,anchor='start',f=col.pale)=>`<text x="${x}" y="${y}" font-size="${size}" font-weight="700" text-anchor="${anchor}" fill="${f}">${esc(v)}</text>`;
const short=(v,n=15)=>{const s=String(v??'');return s.length>n?s.slice(0,n-1)+'…':s;};
const dots=(n,x=17,y=30,spacing=15)=>Array.from({length:n},(_,i)=>circle(x+(i%4)*spacing,y+Math.floor(i/4)*spacing,5,i%2?col.amber:col.mint)).join('');
// 32 vật thể ngữ nghĩa: dấu hiệu trực quan của từng dạng tư duy, không phải trang trí ngẫu nhiên.
const motifs={
 tray:()=>rect(9,57,83,27,'#28515d',8,col.blue)+rect(12,61,77,20,col.ink,3)+dots(7,20,35,18),
 clock:()=>circle(50,48,35,col.ink,col.blue)+Array.from({length:12},(_,i)=>{let a=i*Math.PI/6;return path(`M${50+27*Math.sin(a)} ${48-27*Math.cos(a)}l${4*Math.sin(a)} ${-4*Math.cos(a)}`,col.pale,1.4)}).join('')+path('M50 48V27M50 48L69 55',col.amber,4)+circle(50,48,4,col.mint),
 ruler:()=>rect(8,33,84,29,col.amber,3)+[0,1,2,3,4,5,6,7,8].map(i=>path(`M${15+i*9} 33v${i%2?9:16}`,col.ink,1.3)).join('')+path('M18 73H81M18 70v6M81 70v6',col.mint,2),
 grid:()=>Array.from({length:16},(_,i)=>rect(12+i%4*18,12+Math.floor(i/4)*18,16,16,i<4||i>=12||i%4===0||i%4===3?col.mint:'#31515b',2,col.line)).join(''),
 stock:()=>[0,1,2].map(i=>rect(12+i*27,37,23,38,i===1?col.amber:col.mint,3)+path(`M${12+i*27} 49h23`,col.ink,2)).join(''),
 ticket:()=>rect(13,23,74,50,col.amber,8)+circle(13,48,6,col.ink)+circle(87,48,6,col.ink)+path('M63 27v40',col.ink,1.4)+txt(35,52,'VÉ',16,'middle',col.ink),
 exchange:()=>dots(3,18,34,15)+path('M18 59H72m-9 -7 9 7-9 7',col.blue,3)+circle(77,33,12,col.amber)+txt(77,37,'1',13,'middle',col.ink),
 switch:()=>rect(12,31,76,37,'#315461',18,col.blue)+circle(70,49,15,col.mint)+path('M26 43v13',col.pale,3)+circle(70,49,6,col.ink),
 water:()=>rect(28,12,44,73,'#284954',9,col.blue)+rect(32,39,36,42,col.blue,4)+path('M38 28h25M38 46h25M38 64h25',col.pale,1.2),
 relay:()=>[0,1,2].map(i=>circle(15+i*35,40,10,i===2?col.amber:col.mint)).join('')+path('M25 40h15M60 40h15M15 62h70',col.blue,3)+path('M75 62l-7 -5m7 5-7 5',col.amber,3),
 receipt:()=>rect(23,13,53,75,col.pale,3)+path('M32 27h35M32 37h28M32 47h35M32 63h22',col.ink,2)+rect(54,60,14,13,col.amber,3),
 row:()=>[0,1,2].map(i=>rect(10+i*28,30,22,24,col.mint,4)+path(`M${13+i*28} 54v13m16 -13v13`,col.blue,3)).join('')+path('M12 78h77',col.amber,2),
 tape:()=>Array.from({length:5},(_,i)=>rect(7+i*18,31,16,29,i%2?col.amber:col.mint,3)+txt(15+i*18,49,'ABABC'[i],12,'middle',col.ink)).join('')+path('M14 70l15 7 17-7 17 7 16-7',col.blue,2),
 truck:()=>rect(8,35,52,32,col.mint,4)+rect(60,44,27,23,col.amber,4)+circle(24,68,9,col.ink,col.blue)+circle(72,68,9,col.ink,col.blue)+path('M18 45h30M18 54h30',col.ink,2),
 calendar:()=>rect(15,13,70,71,col.pale,6)+rect(15,13,70,17,col.amber,5)+Array.from({length:12},(_,i)=>rect(21+i%4*15,36+Math.floor(i/4)*14,12,11,i===9?col.mint:'#93a8aa',2)).join(''),
 dial:()=>circle(50,48,35,col.ink,col.mint)+path('M22 55a28 28 0 1 1 56 0',col.blue,3)+path('M50 55l15-22',col.amber,4)+circle(50,55,5,col.pale),
 flag:()=>path('M23 80V17',col.blue,4)+path('M24 18h58l-15 18 15 18H24z',col.mint,2,col.mint),
 scale:()=>path('M50 15v57M20 27h60M17 27L7 53h25L22 27M78 27L67 53h26L82 27M34 76h32',col.blue,3)+rect(9,54,21,9,col.amber,4)+rect(69,54,21,9,col.mint,4),
 coins:()=>Array.from({length:4},(_,i)=>rect(15+i*7,50-i*8,45,11,i%2?col.amber:col.blue,5)).join('')+circle(74,28,12,col.amber)+txt(74,32,'$',14,'middle',col.ink),
 route:()=>path('M17 74V20h36v28h30V15',col.line,7)+path('M17 74V20h36v28h30V15',col.mint,2)+circle(17,74,7,col.amber)+circle(83,15,7,col.blue),
 lock:()=>rect(24,42,53,38,col.amber,7)+path('M35 42V27a15 15 0 1 1 30 0v15',col.mint,5)+circle(50,56,5,col.ink)+path('M50 56v10',col.ink,3),
 tree:()=>path('M50 13v18M50 31L25 55M50 31l25 24',col.blue,3)+circle(50,14,8,col.mint)+rect(13,55,25,24,col.amber,5)+rect(63,55,25,24,col.violet,5),
 histogram:()=>[27,43,17,57].map((h,i)=>rect(12+i*20,78-h,15,h,[col.blue,col.amber,col.mint,col.violet][i],3)).join('')+path('M8 80h86',col.line,2),
 puzzle:()=>rect(12,14,35,35,col.blue,5)+circle(31,14,7,col.ink)+rect(49,48,35,35,col.mint,5)+circle(49,66,7,col.ink)+path('M43 35l15 12',col.amber,4),
 ladder:()=>Array.from({length:4},(_,i)=>rect(12+19*i,62-14*i,18,22+14*i,i%2?col.amber:col.mint,3)).join(''),
 book:()=>path('M10 19l39 8v54l-39-8z',col.mint,2,col.ink)+path('M49 27l41-8v54l-41 8z',col.blue,2,col.ink)+path('M18 33l22 5M18 43l22 5M57 38l23-5M57 48l23-5',col.pale,2),
 train:()=>rect(10,34,48,29,col.mint,4)+rect(60,45,29,18,col.amber,3)+[23,45,73].map(x=>circle(x,66,7,col.ink,col.blue)).join('')+path('M7 76h88',col.line,2),
 maze:()=>rect(10,12,80,80,col.ink,5,col.line)+path('M10 32h22v22h22V12M32 92V73h44V48h14',col.blue,4)+circle(19,20,5,col.amber)+circle(80,80,6,col.mint),
 meter:()=>rect(14,24,69,48,col.ink,5,col.blue)+rect(21,33,45,29,col.mint,4)+rect(85,39,6,18,col.amber,2),
 basket:()=>path('M9 42H91L78 79H22z',col.amber,2,'#644c35')+path('M28 42a22 22 0 0 1 44 0',col.mint,4)+dots(5,24,32,16),
 steps:()=>path('M12 76h20V60h20V44h20V28h18',col.mint,5)+circle(80,20,7,col.amber),
 windows:()=>[0,1,2,3].map(i=>rect(21+i%2*30,14+Math.floor(i/2)*34,26,27,i===1?col.amber:col.blue,3)+path(`M${34+i%2*30} ${14+Math.floor(i/2)*34}v27`,col.ink,1)).join(''),
 factory:()=>rect(13,24,74,53,'#315461',6,col.blue)+path('M13 36h74M27 24V12M43 24V9M60 24V14',col.mint,3)+rect(22,47,16,20,col.amber,3)+rect(44,47,16,20,col.mint,3)+rect(66,47,12,20,col.blue,3)+path('M12 83h76',col.line,3),
 network:()=>[ [15,20],[85,20],[50,45],[15,80],[85,80] ].map(([x,y],i)=>circle(x,y,6,i===2?col.amber:col.mint)).join('')+path('M15 20L85 20 85 80 15 80zM15 20L50 45 85 20M15 80L50 45 85 80',col.blue,1.6),
 nav:()=>navGrid()+path('M50 48L72 48 72 25',col.blue,3)+circle(50,48,3,col.amber)+path('M72 20l-5 9h10z',col.mint,1,col.mint),
 signal:()=>path('M10 51h17l10-18 14 35 12-28 13 11h16',col.mint,4)+circle(10,51,5,col.amber)+circle(92,51,5,col.blue)
};
function navGrid(){return rect(9,9,82,78,'#1b3b48',5,col.line)+[20,30,40,50,60,70,80].map(x=>path('M'+x+' 12v72',col.line,.6)).join('')+[18,28,38,48,58,68,78].map(y=>path('M12 '+y+'h76',col.line,.6)).join('')+path('M50 12v72M12 48h76',col.blue,1.2);}
function navigation(st,frame,r){
 const trace=r.trace||[],idx=trace.indexOf(frame);
 const pts=trace.filter(t=>Number.isFinite(t.state?.x)&&Number.isFinite(t.state?.y));
 const extent=Math.max(5,...pts.flatMap(t=>[Math.abs(t.state.x),Math.abs(t.state.y)]));
 const k=32/extent, X=x=>50+k*x,Y=y=>48-k*y;
 if(!Number.isFinite(st.x)||!Number.isFinite(st.y))return navGrid()+txt(50,94,'Chờ đặt gốc',10,'middle',col.amber);
 const trail=(idx>=0?trace.slice(0,idx+1):[frame]).filter(t=>Number.isFinite(t.state?.x)&&Number.isFinite(t.state?.y)).map(t=>[X(t.state.x),Y(t.state.y)]);
 const d=trail.length?'M'+trail.map(q=>q.join(' ')).join('L'):'';
 const x=X(st.x),y=Y(st.y),ang=Number(st['hướng']||0);
 return navGrid()+(d?path(d,col.mint,2):'')+circle(50,48,2,col.amber)+`<g transform="translate(${x} ${y}) rotate(${ang})"><path class="lab3-data-change" d="M0 -6L-4 4L0 2L4 4Z" fill="${col.amber}" stroke="${col.ink}"/></g>`+txt(50,94,'±'+extent+' ô',10,'middle',col.pale);
}
function navCover(c){
 const pts=T.PredictionCache?.[c.id]?.path||[];
 if(!pts.length)return graphic('nav');
 const extent=Math.max(5,...pts.flatMap(t=>[Math.abs(t[0]),Math.abs(t[1])])),k=32/extent,X=x=>50+k*x,Y=y=>48-k*y;
 const d='M'+pts.map(t=>[X(t[0]),Y(t[1])].join(' ')).join('L');
 const [sx,sy]=pts[0],[ex,ey,dir]=pts.at(-1);
 return navGrid()+path(d,col.mint,2)+circle(X(sx),Y(sy),3,col.blue)+`<g transform="translate(${X(ex)} ${Y(ey)}) rotate(${dir})"><path d="M0 -6L-4 4L0 2L4 4Z" fill="${col.amber}" stroke="${col.ink}"/></g>`+txt(50,94,'LỘ TRÌNH',9,'middle',col.mint);
}
function bitGraphic(c,input,st={}){
 const one=(label,raw,y)=>{if(typeof raw==='string'&&raw.length>8)label='8 bit cuối';let bits=typeof raw==='string'&&/^[01]+$/.test(raw)?raw.slice(-8):Number.isFinite(raw)&&raw>=0?Math.trunc(raw).toString(2).padStart(c.id==='SC210'?3:4,'0').slice(-8):'—';
 const cells=Array.from(bits),size=Math.min(19,Math.floor(80/cells.length)),left=50-cells.length*size/2;
 return txt(50,y,label,10,'middle',col.pale)+cells.map((b,i)=>rect(left+i*size,y+5,size-2,18,b==='1'?col.amber:'#294a58',3,col.line)+txt(left+i*size+(size-2)/2,y+18,b,11,'middle',b==='1'?col.ink:col.pale)).join('');};
 if(c.id==='SC210')return one('Mã A',st.a??input[0],18)+one('Mã B',st.b??input[1],59);
 if(Array.isArray(input))return one('Đầu vào',input.join(''),20)+one('Mã thực',st.mã??st.bật,61);
 if(c.kind==='Python')return one('Tín hiệu',String(input),20)+txt(50,71,'Giá trị thực',10,'middle',col.mint)+txt(50,87,short(st.so??st.dem??st.doan??'—',10),14,'middle',col.pale);
 return one('Ban đầu',input,20)+(Number.isFinite(st.mã)||Number.isFinite(st.bit)?one('Đang xét',st.mã??st.bit,61):txt(50,82,'Đếm: '+String(st.đếm??st.báo??'—'),11,'middle',col.pale));
}
function arrayGraphic(input,st){
 const items=input.slice(0,12);const active=Number.isInteger(st.i)?st.i:-1;
 return items.map((x,i)=>{const a=8+i%3*28,b=11+Math.floor(i/3)*19;return rect(a,b,26,17,i===active?col.amber:'#264c59',3,i===active?col.pale:col.line)+txt(a+13,b+12,short(x,4),10,'middle',i===active?col.ink:col.pale)}).join('')+txt(50,94,'Dãy · '+input.length+' số',10,'middle',col.mint);
}
// Giai đoạn 7: sơ đồ tài nguyên/bể nhận, khoảng thời gian và lưới dựa trên biến thật.
function resourceGraphic(c,input,st={}){
 const id=c.id, xs=Array.isArray(input)?input:[input];
 if(id==='SC252'){
   const a=Number(st.a??xs[0]),b=Number(st.b??xs[1]),r=Number(st['rót']??0);
   const tank=(x,v,label)=>rect(x,17,34,64,col.ink,5,col.blue)+rect(x+3,78-5.8*Math.max(0,Math.min(10,v)),28,5.8*Math.max(0,Math.min(10,v)),col.mint,2)+txt(x+17,94,label+' '+v,9,'middle');
   return tank(5,a,'A')+tank(61,b,'B')+path('M41 43H59m-5 -4 5 4-5 4',col.amber,2)+txt(50,12,'Rót '+r,10,'middle',col.amber);
 }
 let key=['pin','bể','nuoc','còn','chưa mở','rót'].find(k=>Object.hasOwn(st,k));
 let v=key===undefined?(id==='PY259'?10:Number(xs[0])):Number(st[key]);
 const limit=id==='SC251'?12:id==='SC257'?9:id==='PY259'?10:Math.max(1,Number(xs[0])||0,v,24);
 if(!Number.isFinite(v)) return graphic('water');
 const ratio=Math.max(0,Math.min(1,v/limit));
 return rect(20,12,60,66,col.ink,7,col.blue)+rect(25,73-56*ratio,50,56*ratio,col.mint,4)+[0,1,2,3].map(i=>path('M66 '+(22+15*i)+'h9',col.pale,1)).join('')+txt(50,50,short(v,6),16,'middle',ratio>.5?col.ink:col.pale)+txt(50,91,short(key??'ban đầu',10),10,'middle')+(v>limit?txt(50,9,'VƯỢT '+limit,8,'middle',col.amber):'');
}
function intervalGraphic(c,input,st={}){
 const id=c.id,x=Array.isArray(input)?input:[input];
 let rows;
 if(id==='PY279')rows=[[0,x[0], 'A'],[x[1],x[1]+x[2],'B']];
 else if(id==='SC274')rows=[[x[0],x[1],'[a,b)']];
 else if(id==='SC275')rows=[[2,x[0],'A'],[5,9,'B']];
 else if(id==='SC292')rows=[[20,40,'Khóa']];
 else if(id==='PY274')rows=[[Math.min(...x),Math.max(...x),'Mốc']];
 else return graphic('ruler');
 const max=Math.max(1,...rows.flatMap(r=>r.slice(0,2)),...x.filter(Number.isFinite)),X=n=>10+80*n/max;
 return path('M10 76H90',col.line,2)+rows.map(([a,b,l],i)=>{const y=19+i*28;return txt(10,y-5,l,10,'start',col.pale)+(b<a?txt(50,y+11,'rỗng',9,'middle',col.amber):rect(X(a),y,Math.max(2,X(b)-X(a)),12,i?col.amber:col.mint,3))+txt(X(a),y+24,a,8,'middle')+txt(X(b),y+24,b,8,'middle')}).join('')+txt(10,91,'0',9,'middle')+txt(90,91,max,9,'middle');
}
function gridGraphic(c,input,st={}){
 const n=Number(c.id.slice(2)),xs=Array.isArray(input)?input:[input];
 if(c.kind==='Python'&&Array.isArray(input)&&['PY285','PY286','PY287','PY288'].includes(c.id))return arrayGraphic(input,st);
 let a=Math.max(1,Math.min(12,Number(xs[0])||1)),b=Math.max(1,Math.min(12,Number(xs[1]??xs[0])||1));
 if(c.id==='SC282'){a=1;b=Math.min(12,Number(xs[0])||1);}
 if(c.id==='PY281'){a=Number(xs[0]);b=4;}
 const scale=Math.min(70/a,84/b,20),left=50-b*scale/2,top=9;
 const row=Number(st['hàng']??st.i??-1),column=Number(st['cột']??st.j??-1);
 return Array.from({length:a*b},(_,i)=>{const rr=Math.floor(i/b)+1,cc=i%b+1,active=rr===row&&cc===column;let fill='#31515b';if(c.id==='SC286'||c.id==='PY283'||c.id==='PY289')fill=(rr+cc)%2===0?col.blue:'#31515b';if(c.id==='SC281'||c.id==='SC289'||c.id==='PY290')fill=(rr===1||rr===a||cc===1||cc===b)?col.blue:'#31515b';return rect(left+(cc-1)*scale,top+(rr-1)*scale,Math.max(1,scale-1),Math.max(1,scale-1),active?col.amber:fill,2,col.line);}).join('')+txt(50,94,xs.join(' × '),10,'middle',col.mint);
}
function stage7Graphic(c,input,st={}){
 if(Number(c.id.slice(2))<251||Number(c.id.slice(2))>300)return null;
 const m=c.vizConfig.motif;
 if(m==='tank'||m==='meter')return resourceGraphic(c,input,st);
 if(m==='interval')return intervalGraphic(c,input,st);
 if(m==='grid')return gridGraphic(c,input,st);
 if(m==='thermo'){const x=Number(st.n??input);return rect(42,9,16,62,col.ink,7,col.blue)+rect(46,67-54*Math.max(0,Math.min(1,x/40)),8,54*Math.max(0,Math.min(1,x/40)),x>=18&&x<=26?col.mint:col.amber,4)+circle(50,76,13,col.amber)+txt(50,80,x,10,'middle',col.ink)+txt(50,96,'18–26 °C',9,'middle')}
 return null;
}
// Giai đoạn 8: thẻ nguồn lực, so sánh và hàng đợi có số lượng thực.
function stage8Graphic(c,input,st={}){
 if(Number(c.id.slice(2))<301||Number(c.id.slice(2))>350)return null;
 const m=c.vizConfig.motif,arr=Array.isArray(input)?input:[input];
 if(m==='balance'||m==='rank'){
   if(m==='rank'&&c.kind==='Python'&&Array.isArray(input)&&input.length>3)return arrayGraphic(input,st);
   const keys=c.vizConfig.watch.filter(k=>Object.hasOwn(st,k)).slice(0,3);
   const vals=keys.length?keys.map(k=>[k,st[k]]):arr.slice(0,3).map((x,i)=>['D'+(i+1),x]);
   const count=vals.length,ww=Math.min(78,Math.floor(86/count)),left=50-ww*count/2;
   return vals.map(([k,v],i)=>{const x=left+i*ww;return rect(x,25,ww-3,44,i%2?col.amber:col.mint,5,col.line)+txt(x+(ww-3)/2,41,short(k,5),9,'middle',col.ink)+txt(x+(ww-3)/2,57,short(v,4),11,'middle',col.ink)}).join('')+path('M12 77H88',col.blue,2)+txt(50,92,m==='rank'?'SO SÁNH':'NGUỒN LỰC',9,'middle',col.pale);
 }
 if(m==='queue'){
  const key=['hàng','hang','ton','xong'].find(k=>Object.hasOwn(st,k));
  const q=key!==undefined?Number(st[key]):null;
  if(q===null||!Number.isFinite(q))return rect(8,23,84,40,'#284954',5,col.line)+txt(50,40,'HÀNG ĐỢI',11,'middle',col.mint)+txt(50,56,'Chờ trạng thái',9,'middle',col.pale);
  const cells=Math.max(0,Math.min(10,q));
  return rect(8,16,84,58,'#294b57',5,col.line)+Array.from({length:10},(_,i)=>rect(12+(i%5)*15,21+Math.floor(i/5)*24,12,19,i<cells?col.mint:col.ink,3,col.line)).join('')+txt(50,90,short(key,8)+' '+q+(q>10?' (10 ô)':''),9,'middle',col.pale);
 }
 if(m==='thermo'&&c.id==='SC328'){
  const x=Number(st['nhiệt']??arr[0]),ratio=Math.max(0,Math.min(1,x/8));
  return rect(42,10,16,61,col.ink,7,col.blue)+rect(46,67-54*ratio,8,54*ratio,x>=6?col.amber:col.mint,4)+path('M36 27h27',col.amber,1.4)+circle(50,76,13,col.amber)+txt(50,80,short(x,4),10,'middle',col.ink)+txt(50,96,'Ngưỡng 6',9,'middle');
 }
 return null;
}
// Giai đoạn 9: bàn chơi, hoàn tác, phiếu kiểm thử và mẫu hình.
function stage9Graphic(c,input,st={}){
 if(Number(c.id.slice(2))<351||Number(c.id.slice(2))>400)return null;
 const m=c.vizConfig.motif,arr=Array.isArray(input)?input:[input],known=k=>Object.hasOwn(st,k);
 if(m==='game'||m==='dice'){
  const key=['ô','o'].find(known),val=key?Number(st[key]):NaN;
  if(m==='dice'){
   const v=Math.max(1,Math.min(6,Number(st['xúc xắc']??arr[0]))),pips={1:[[50,46]],2:[[28,27],[72,65]],3:[[28,27],[50,46],[72,65]],4:[[28,27],[72,27],[28,65],[72,65]],5:[[28,27],[72,27],[50,46],[28,65],[72,65]],6:[[28,27],[72,27],[28,46],[72,46],[28,65],[72,65]]},positions=pips[v]||[];
   return rect(13,10,74,72,col.pale,10,col.blue)+positions.slice(0,v).map(([x,y])=>circle(x,y,6,col.ink)).join('')+txt(50,95,'Mặt '+v,10,'middle');
  }
  const bounded=['SC354','SC359','PY355','PY359'].includes(c.id),limit=c.id==='PY359'?12:10,start=bounded?0:Math.max(0,Number.isFinite(val)?Math.floor(val)-6:0),n=bounded?limit+1:13;
  return Array.from({length:n},(_,i)=>{const x=7+i%7*12.5,y=15+Math.floor(i/7)*29,cell=start+i,active=Number.isFinite(val)&&val===cell;return rect(x,y,11,23,active?col.amber:'#31515b',3,col.line)+txt(x+5.5,y+15,cell,7,'middle',active?col.ink:col.pale)}).join('')+txt(50,89,Number.isFinite(val)?'Ô '+val:'BÀN CHƠI',11,'middle',col.pale);
 }
 if(m==='undo'||m==='test'){
  const keys=c.vizConfig.watch.filter(known).slice(0,2);
  const vals=keys.length?keys.map(k=>[k,st[k]]):arr.slice(0,2).map((x,i)=>['D'+(i+1),x]);
  const key2=['đạt','ok','dem','phản','moc','kq','đầu'].find(known);
  return vals.map(([k,v],i)=>rect(8+i*45,22,39,36,i?col.amber:col.mint,5,col.line)+txt(27+i*45,36,short(k,6),9,'middle',col.ink)+txt(27+i*45,50,short(v,5),11,'middle',col.ink)).join('')+(m==='undo'?path('M83 72H26m6-5-6 5 6 5',col.blue,2):path('M15 73H84',col.blue,2))+txt(50,94,key2?short(key2,7)+': '+short(st[key2],7):m==='undo'?'HOÀN TÁC':'ĐỐI CHIẾU',9,'middle',col.pale);
 }
 if(m==='pattern'){
  if(typeof input==='string'){
   const chars=Array.from(input).slice(0,12),idx=Number(st.i??-1);
   return chars.map((v,i)=>{const x=8+i%4*21,y=12+Math.floor(i/4)*22;return rect(x,y,19,20,i===idx?col.amber:v==='A'?col.mint:v==='B'?col.blue:'#31515b',3,col.line)+txt(x+9.5,y+14,v,10,'middle',i===idx||v==='A'||v==='B'?col.ink:col.pale)}).join('')+txt(50,94,input.length>12?'12 ký tự đầu':'MẪU KÝ TỰ',9,'middle');
  }
  const i=Number(st.i??st['hàng']??-1),j=Number(st.j??-1);
  if(c.id==='SC389'||c.id==='SC400'){const rows=Number(arr[0]),cols=Number(arr[1]);if(!rows||!cols)return txt(50,48,'Lưới rỗng',10,'middle');const w=Math.min(16,75/cols,65/rows),left=50-cols*w/2;return Array.from({length:rows*cols},(_,n)=>{const a=Math.floor(n/cols)+1,b=n%cols+1,active=i===a&&j===b;return rect(left+(b-1)*w,10+(a-1)*w,w-1,w-1,active?col.amber:'#31515b',2,col.line)}).join('')+txt(50,94,arr[0]+' × '+arr[1],9,'middle');}
  const keys=c.vizConfig.watch.filter(known).slice(0,2),vals=keys.length?keys.map(k=>[k,st[k]]):arr.slice(0,2).map((x,i)=>['D'+(i+1),x]);return vals.map(([k,v],i)=>rect(8+i*45,27,39,38,i?col.amber:col.mint,5)+txt(27+i*45,42,short(k,5),9,'middle',col.ink)+txt(27+i*45,57,short(v,5),11,'middle',col.ink)).join('')+txt(50,93,'MẪU · GIÁ TRỊ',9,'middle');
 }
 if(m==='paper'){
   const keys=c.vizConfig.watch.filter(known).slice(0,2);
   const vals=keys.length?keys.map(k=>[k,st[k]]):arr.slice(0,2).map((x,i)=>['D'+(i+1),x]);
   return vals.map(([k,v],i)=>rect(11+i*43,17,35,60,col.pale,5,col.blue)+rect(16+i*43,23,25,5,col.amber,2)+txt(28+i*43,44,short(k,5),9,'middle',col.ink)+txt(28+i*43,58,short(v,5),12,'middle',col.ink)).join('')+txt(50,93,'PHIẾU DỮ LIỆU',9,'middle');
 }
 return null;
}
// Giai đoạn 10: sơ đồ đường, ngưỡng điều khiển, bản ghi và bài toán chọn lọc.
function stage10Graphic(c,input,st={}){
 if(Number(c.id.slice(2))<401||Number(c.id.slice(2))>450)return null;
 const m=c.vizConfig.motif,arr=Array.isArray(input)?input:[input],known=k=>Object.hasOwn(st,k);
 const vals=(n=3)=>{const k=c.vizConfig.watch.filter(known).slice(0,n);return k.length?k.map(x=>[x,st[x]]):arr.slice(0,n).map((x,i)=>['D'+(i+1),x]);};
 if(m==='graph'){
  if(c.id==='SC409'){return path('M12 48Q50 4 88 48',col.blue,2)+path('M12 48Q50 92 88 48',arr[2]?col.mint:col.line,2)+circle(12,48,5,col.pale)+circle(88,48,5,col.pale)+txt(50,22,'A: '+(Number(arr[0])+2),10,'middle')+txt(50,77,'B: '+arr[1],10,'middle')+txt(50,92,arr[2]?'B mở':'B khóa',9,'middle',col.amber)}
  if(c.id==='SC401'){return path('M14 47H86M14 47L50 15 86 47',col.blue,2)+circle(14,47,6,col.mint)+circle(86,47,6,col.mint)+circle(50,15,5,col.amber)+txt(50,43,arr[0],10,'middle')+txt(30,24,arr[1],8,'middle')+txt(70,24,arr[2],8,'middle')+txt(50,84,'HAI ĐƯỜNG',10,'middle',col.pale);
  }
  if(typeof input==='string'){
   const chars=Array.from(input).slice(0,10),i=Number(st.i??-1);
   return chars.map((v,j)=>{const x=9+j%5*20,y=25+Math.floor(j/5)*35;return (j%5?path('M'+(x-13)+' '+y+'H'+(x-6),col.line,2):'')+circle(x,y,8,j===i?col.amber:'#31515b',col.blue)+txt(x,y+4,v,10,'middle',j===i?col.ink:col.pale);}).join('')+txt(50,93,input.length>10?'10 trạm đầu':'TUYẾN',9,'middle');
  }
  const a=vals(3);
  return path('M20 18L80 18 50 70Z',col.blue,2)+a.map(([k,v],i)=>{const [x,y]=[[20,18],[80,18],[50,70]][i];return circle(x,y,13,i===1?col.amber:col.mint,col.line)+txt(x,y+4,short(v,4),9,'middle',col.ink)+txt(x,y+24,short(k,6),8,'middle')}).join('');
 }
 if(m==='control'){
  const id=c.id,key=['nhiệt','mức','x','that'].find(known),v=key?Number(st[key]):Number(arr[0]);
  const limits={SC411:[28,28,40],SC413:[20,30,40],SC415:[3,7,10],SC417:[6,6,10],SC418:[8,8,8],SC419:[3,6,10],SC420:[0,10,10],PY412:[20,30,40],PY416:[3,7,10],PY417:[3,7,10],PY419:[4,7,10],PY420:[8,8,10]};
  const lim=limits[id];if(lim&&Number.isFinite(v)){
   const [a,b,max]=lim,X=x=>12+76*Math.max(0,Math.min(1,x/max)),mark=X(v),state=['quạt','bơm','bom','bat','ngu','khoa'].find(known);
   return rect(12,28,76,18,'#31515b',4,col.line)+rect(12,28,X(a)-12,18,col.blue,3)+rect(X(b),28,88-X(b),18,col.amber,3)+path('M'+mark+' 20v33',col.mint,3)+txt(mark,16,short(v,6),10,'middle',col.pale)+txt(12,61,'0',8,'middle')+txt(88,61,max,8,'middle')+txt(50,78,a===b?'NGƯỠNG '+a:a+' / '+b,10,'middle')+txt(50,94,state?short(state,6)+': '+st[state]:'ĐIỀU KHIỂN',9,'middle',col.mint);
  }
 }
 if(m==='record'){
  let a=vals(3);
  if(!c.vizConfig.watch.some(known)&&typeof input==='string')a=String(input).split(/[:| ,]/).filter(Boolean).slice(0,3).map((v,i)=>['P'+(i+1),v]);
  if(a.length===0)a=[['D1','—']];
  const w=Math.floor(84/a.length);
  return a.map(([k,v],i)=>rect(8+i*w,27,w-2,38,i%2?col.amber:col.mint,4)+txt(8+i*w+(w-2)/2,41,short(k,5),8,'middle',col.ink)+txt(8+i*w+(w-2)/2,56,short(v,4),10,'middle',col.ink)).join('')+txt(50,88,'BẢN GHI',10,'middle');
 }
 if(m==='math'||m==='puzzle'||m==='control'){
  if(c.kind==='Python'&&Array.isArray(input)&&input.length>3)return arrayGraphic(input,st);
  const a=vals(3),w=Math.floor(84/a.length);
  return a.map(([k,v],i)=>rect(8+i*w,25,w-2,45,i%2?col.amber:col.mint,6)+txt(8+i*w+(w-2)/2,41,short(k,5),8,'middle',col.ink)+txt(8+i*w+(w-2)/2,56,short(v,4),10,'middle',col.ink)).join('')+txt(50,89,m==='math'?'QUY LUẬT':m==='control'?'TRẠNG THÁI':'LỰA CHỌN',10,'middle');
 }
 return null;
}
// Giai đoạn 11: phiếu thử, chuỗi dữ liệu, trạng thái quyết định và thước đo.
// Không hiển thị kết quả dự kiến như trạng thái đang chạy.
function stage11Graphic(c,input,st={}){
 if(Number(c.id.slice(2))<451)return null;
 const m=c.vizConfig.motif,watch=c.vizConfig.watch||[],known=k=>Object.hasOwn(st,k),active=watch.filter(known);
 const arr=Array.isArray(input)?input:typeof input==='string'?(input.includes(' ')?input.split(' '):Array.from(input)):[input];
 if(c.id==='SC451'||c.id==='SC452'){
  const a=st.a??arr[0],b=st.b??arr[1],sum=c.id==='SC451';
  return circle(22,31,14,col.mint)+txt(22,35,short(a,4),12,'middle',col.ink)+circle(78,31,14,col.amber)+txt(78,35,short(b,4),12,'middle',col.ink)
   +(sum?path('M36 31H64M22 45L50 64 78 45',col.line,2)+txt(50,28,'+',13,'middle')+txt(50,78,'TỔNG = 8?',10,'middle',col.pale)+txt(50,91,'KHÁC NHAU?',8,'middle',col.amber):path('M37 31H62m-5 -5 5 5-5 5',col.blue,2)+txt(50,23,'+2',10,'middle')+txt(50,74,'A + 2 = B?',10,'middle',col.pale));
 }
 if(m==='measure'){
  const nums=active.filter(k=>typeof st[k]==='number').slice(-3).map(k=>[k,st[k]]);
  const vals=nums.length?nums:arr.slice(0,3).map((v,i)=>['D'+(i+1),v]);
  const max=Math.max(1,...vals.map(([,v])=>Math.abs(Number(v)||0)));
  return path('M10 47H92',col.line,1.5)+vals.map(([k,v],i)=>{let x=13+i*28,h=26*Math.min(1,Math.abs(Number(v)||0)/max),neg=Number(v)<0;return rect(x,neg?47:47-h,20,h,i%2?col.amber:col.mint,2)+txt(x+10,12,short(k,5),8,'middle')+txt(x+10,87,short(v,5),9,'middle',col.pale)}).join('')+txt(50,96,'SỐ ĐO',8,'middle',col.mint);
 }
 if(m==='record'||(typeof input==='string'&&arr.length>1)){
  const a=arr.slice(0,12);
  const ix=Number.isInteger(st.i)?st.i:-1;
  return a.map((v,j)=>{let x=8+j%3*28,y=9+Math.floor(j/3)*19;return rect(x,y,26,17,j===ix?col.amber:'#284b58',3,j===ix?col.pale:col.line)+txt(x+13,y+12,short(v,4),10,'middle',j===ix?col.ink:col.pale)}).join('')+txt(50,92,arr.length>12?'12 mục đầu':m==='record'?'BẢN GHI':'CHUỖI',9,'middle',col.mint);
 }
 if(m==='algorithm'&&Array.isArray(input)&&input.length>3)return arrayGraphic(input,st);
 if(m==='decision'){
  const k=active.slice(-2),rows=k.length?k.map(v=>[v,st[v]]):arr.slice(0,2).map((v,i)=>['D'+(i+1),v]);
  return rows.map(([k,v],i)=>rect(9+i*43,8,39,25,'#294b5a',4,col.blue)+txt(28+i*43,18,short(k,5),7,'middle')+txt(28+i*43,28,short(v,5),9,'middle',col.mint)).join('')+path('M28 34L50 48 72 34',col.line,2)+path('M50 46L70 62 50 79 30 62Z',col.amber,2,'#294b58')+txt(50,65,'?',12,'middle',col.amber)+txt(50,95,'XÉT ĐIỀU KIỆN',8,'middle',col.pale);
 }
 if(m==='challenge'||m==='algorithm'){
  const vals=active.length?active.slice(0,3).map(k=>[k,st[k]]):arr.slice(0,3).map((v,i)=>['D'+(i+1),v]);
  return vals.map(([k,v],i)=>rect(10,9+i*27,80,23,i%2?'#334957':'#28505b',4,col.line)+txt(15,24+i*27,short(k,7),8,'start',col.mint)+txt(85,24+i*27,short(v,6),10,'end',col.amber)).join('')+txt(50,95,m==='challenge'?'LƯỢT THỬ':'DẤU VẾT',8,'middle');
 }
 return null;
}
function graphic(which){return (motifs[which]||motifs.signal)();}
const scenes={};
for(const c of [...(T.Stage3Cases||[]),...(T.Stage4Cases||[]),...(T.Stage5Cases||[]),...(T.Stage6Cases||[]),...(T.Stage7Cases||[]),...(T.Stage8Cases||[]),...(T.Stage9Cases||[]),...(T.Stage10Cases||[]),...(T.Stage11Cases||[])]){
 const cfg=c.vizConfig,first=c.tests[0],w=cfg.watch||[],m=cfg.motif;
 scenes[c.id]=()=>`<rect x="8" y="8" width="304" height="140" rx="14" fill="#152e39" stroke="#42737e"/>
 <path d="M120 16v124M127 102h177" stroke="#355960" stroke-dasharray="3 5"/>
 <g transform="translate(11 22) scale(1.02)">${m==='nav'?navCover(c):m==='bits'?bitGraphic(c,first[0]):(stage11Graphic(c,first[0])??stage10Graphic(c,first[0])??stage9Graphic(c,first[0])??stage8Graphic(c,first[0])??stage7Graphic(c,first[0])??graphic(m))}</g>
 ${txt(132,30,c.kind==='Scratch'?'KHỐI LỆNH':'PYTHON',11,'start',col.mint)}
 ${txt(132,54,'Dữ liệu: '+short(Array.isArray(first[0])?first[0].join(' · '):first[0],18),13,'start')}
 ${txt(132,76,'Mong đợi: '+short(first[1],16),13,'start',col.amber)}
 ${w.slice(0,3).map((v,i)=>rect(132+i*58,111,54,23,i===0?'#22454d':'#273b48',5,col.line)+txt(159+i*58,126,short(v,7),10,'middle',col.pale)).join('')}
 ${txt(60,137,c.multiBug?'2 LỖI':'DÒ LỖI',10,'middle',col.amber)}`;
}
C.register(scenes);
function render(el,c,frame,r){
 const cfg=c.vizConfig||{},st=frame.state||{},changed=new Set(frame.changed||[]);
 const w=cfg.watch||[],values=w.slice(0,5).map(k=>({k,val:Object.prototype.hasOwnProperty.call(st,k)?st[k]:null}));
 const condition=st['điều kiện']||(/điều kiện/i.test(frame.note||'')?((frame.note||'').match(/Đúng|Sai/)||[])[0]:null);
 const out=c.kind==='Python'&&frame.stdout?.length===1?frame.stdout[0]:frame.out;const isDone=out!==null&&out!==undefined;
 const ok=isDone&&String(out)===String(r.expected)&&(!Array.isArray(frame.stdout)||frame.stdout.length<=1);
 const state=isDone?(ok?'ĐÚNG':'LỆCH'):'ĐANG DÒ';
 let output=isDone?String(out):'chưa in';
 el.dataset.vizId=c.id+'-signal';
 el.innerHTML=`<svg viewBox="0 0 360 176" role="img" aria-label="Sa bàn ${esc(c.title)}; biến thực tại bước ${frame.line+1}">
 <rect x="9" y="8" width="342" height="160" rx="14" fill="#132a34" stroke="#426a73"/>
 <g transform="translate(18 16) scale(.86)">${cfg.motif==='nav'?navigation(st,frame,r):cfg.motif==='bits'?bitGraphic(c,r.input,st):(stage11Graphic(c,r.input,st)??stage10Graphic(c,r.input,st)??stage9Graphic(c,r.input,st)??stage8Graphic(c,r.input,st)??stage7Graphic(c,r.input,st)??(Number(c.id.slice(2))>=151&&c.kind==='Python'&&Array.isArray(r.input)?arrayGraphic(r.input,st):graphic(cfg.motif)))}</g>
 ${txt(58,112,'DỮ LIỆU',10,'middle',col.mint)}
 ${txt(58,130,short(fmtInput(r.input),13),12,'middle',col.pale)}
 ${condition?txt(58,151,'Nhánh: '+condition,11,'middle',condition==='Đúng'?col.mint:col.amber):''}
 <path d="M108 18v140M112 132h230" stroke="#47636a" stroke-dasharray="4 4"/>
 ${values.map(({k,val},i)=>{let y=13+i*23,active=changed.has(k),tone=active?col.mint:'#9ac8cc';return `<g class="${active?'lab3-data-change':''}">${rect(117,y,226,20,active?'#28564e':'#233f49',5,active?col.mint:'#355a63')}${txt(124,y+14,short(k,14),10,'start',tone)}${txt(334,y+14,val===null?'—':short(val,16),12,'end',active?col.amber:col.pale)}</g>`;}).join('')}
 ${rect(118,136,224,28,isDone?(ok?'#225b4d':'#5b3638'):'#293e4c',6)}
 ${txt(125,147,state,9,'start',isDone?(ok?col.mint:'#ffc1b5'):col.blue)}
 ${txt(335,157,short(output,15),12,'end',col.amber)}
 </svg>`;
}
function fmtInput(x){return Array.isArray(x)?x.join(' · '):String(x??'');}
T.Stage3Visuals={render,scenes};
})(typeof window!=='undefined'?window:globalThis);
