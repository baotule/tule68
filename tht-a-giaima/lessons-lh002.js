(function(root){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const text=(x,y,value,size=16,fill='#16445d',anchor='start',weight=700)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${fill}" font-size="${size}" font-weight="${weight}">${esc(value)}</text>`;
const rect=(x,y,w,h,fill,stroke='none',r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const fixture=(input,output,why)=>({input,output,why});
const python=`N = int(input())
a, b = map(int, input().split())
x, y = map(int, input().split())
rows = 1 if a == x else 2
cols = 1 if b == y else 2
H = rows*N
C = cols*N
I = rows*cols
ans = H+C-I
print(ans)`;
function parse(raw){
 const rows=String(raw).trim().split(/\r\n?|\n/);
 if(rows.length!==3||rows[0].trim().split(/\s+/).length!==1||rows.slice(1).some(row=>row.trim().split(/\s+/).length!==2))throw Error("Nhập đúng 3 dòng: N ở dòng 1, a b ở dòng 2, x y ở dòng 3.");
 const t=rows.flatMap(row=>row.trim().split(/\s+/));
 if(t.length!==5||t.some(s=>!/^\d+$/.test(s)))throw Error('Nhập đúng 5 số nguyên dương N, a, b, x, y.');
 const a=t.map(Number),n=a[0];
 if(!Number.isSafeInteger(n)||n<1||n>10000)throw Error('N phải từ 1 đến 10 000.');
 if(a.slice(1).some(v=>!Number.isSafeInteger(v)||v<1||v>n))throw Error('Các tọa độ ô phải từ 1 đến N.');
 return a;
}
// Each band contains either one selected row/column or an exact contiguous interval.
// The small scene is a one-to-one board; the large scene uses an explicitly compressed grid.
function bands(n,chosen){
 if(n<=12)return Array.from({length:n},(_,i)=>({a:i+1,b:i+1,size:1,chosen:chosen.includes(i+1)}));
 const hits=[...new Set(chosen)].sort((a,b)=>a-b),result=[];let next=1;
 for(const h of hits){if(h>next)result.push({a:next,b:h-1,size:h-next,chosen:false});result.push({a:h,b:h,size:1,chosen:true});next=h+1;}
 if(next<=n)result.push({a:next,b:n,size:n-next+1,chosen:false});
 return result;
}
const label=b=>b.a===b.b?String(b.a):b.a+'–'+b.b;
function scene(data,stage,rows,cols,H,C,I,ans){
 const [N,a,b,x,y]=data,rr=bands(N,[a,x]),cc=bands(N,[b,y]);
 const left=70,top=88,w=327,h=195,cw=w/cc.length,ch=h/rr.length;
 let s=rect(0,0,640,320,'#f0f7fa','none',20)+text(24,29,'Bức tranh hai chữ thập',20)+text(24,50,N<=12?`Lưới thật ${N} × ${N} · từng ô riêng biệt`:`Lưới ${N} × ${N} · gộp dải liên tiếp, không theo tỉ lệ`,13,'#4d697e');
 s+=text(70,70,'CỘT',11,'#49718a')+text(17,85,'HÀNG',10,'#49718a');
 cc.forEach((col,i)=>{s+=text(left+(i+.5)*cw,82,label(col),cc.length>8?10:11,'#406278','middle');});
 rr.forEach((row,j)=>{const cy=top+(j+.5)*ch;s+=text(64,cy+4,label(row),row.a!==row.b?9:11,'#406278','end');});
 rr.forEach((row,j)=>cc.forEach((col,i)=>{
  const gx=left+i*cw,gy=top+j*ch,n=row.size*col.size;
  const rowOn=stage>=3&&row.chosen,colOn=stage>=4&&col.chosen,overlap=rowOn&&colOn;
  const fill=overlap?'#277e79':rowOn?'#8ebde9':colOn?'#f8c776':'#fff';
  s+=`<rect x="${gx}" y="${gy}" width="${cw}" height="${ch}" fill="${fill}" stroke="#aec8d4" data-r0="${row.a}" data-r1="${row.b}" data-c0="${col.a}" data-c1="${col.b}" data-cell-count="${n}" data-cell-color="${overlap?'both':rowOn?'row':colOn?'col':'none'}"/>`;
  // Numbers in compressed colored regions record the exact number of individual cells represented.
  if(N>12&&(rowOn||colOn)&&!overlap)s+=text(gx+cw/2,gy+ch/2+4,n,10,'#204c61','middle');
  if(stage>=5&&overlap){
   const p=2;
   s+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M ${gx+p} ${gy+p} H ${gx+cw-p} V ${gy+ch-p} H ${gx+p} Z" fill="none" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/>`;
   if(N>12)s+=text(gx+cw/2,gy+ch/2+4,'1',11,'#fff','middle');
  }
  // Selected coordinate markers are actual chosen centers, not all row/column intersections.
  const first=row.a===row.b&&col.a===col.b&&row.a===a&&col.a===b;
  const second=row.a===row.b&&col.a===col.b&&row.a===x&&col.a===y;
  if(first||second){
   let radius=Math.min(cw,ch)*.25;
   s+=`<circle cx="${gx+cw/2}" cy="${gy+ch/2}" r="${radius}" fill="none" stroke="${overlap?'#fff':'#16445d'}" stroke-width="2"/>`;
  }
 }));
 s+=text(50,299,N>12?'Số trong miền màu = số ô thật của miền.':'Vòng tròn = ô được chọn ban đầu.',11,'#42647d');
 s+=rect(418,64,205,237,'#fff','#c1dbe5',14);
 const pill=(y,label,val,fill)=>rect(434,y,173,35,fill,'none',9)+text(445,y+13,label,10,'#35566d')+text(595,y+26,val,20,'#153e55','end',800);
 s+=pill(75,'SỐ HÀNG · SỐ CỘT',stage>=2?rows+' / '+cols:stage===1?rows+' / …':'…','#e3eff9');
 s+=pill(116,'Ô THEO HÀNG',stage>=3?H:'…','#e0efff');
 s+=pill(157,'Ô THEO CỘT',stage>=4?C:'…','#fff0d5');
 s+=pill(198,'Ô GIAO ĐẾM HAI LẦN',stage>=5?I:'…','#d5f2ed');
 s+=pill(239,'TỔNG Ô CÓ MÀU',stage>=6?ans:'…','#d7eee7');
 s+=text(434,289,stage>=5?'Viền sáng = giao hàng và cột':'Mỗi ô chỉ được tính một lần.',10,'#3e6a6e');
 return s;
}
function trace(data){
 const [N,a,b,x,y]=data,rows=a===x?1:2,cols=b===y?1:2,H=rows*N,C=cols*N,I=rows*cols,ans=H+C-I;
 const svg=s=>scene(data,s,rows,cols,H,C,I,ans);
 const frames=[
 frame(3,'Đặt hai ô được chọn',`Hai ô ở (${a}, ${b}) và (${x}, ${y}). ${a===x&&b===y?'Hai tọa độ trùng nhau nên chỉ có một ô gốc.':'Bắt đầu bằng hai dấu tròn trên lưới.'}`,{N,a,b,x,y},svg(0)),
 frame(4,'Tìm số hàng phân biệt',a===x?`Cùng ở hàng ${a}; chỉ tô 1 hàng.`:`Hai hàng ${a} và ${x} khác nhau; tô 2 hàng.`,{rows},svg(1)),
 frame(5,'Tìm số cột phân biệt',b===y?`Cùng ở cột ${b}; chỉ tô 1 cột.`:`Hai cột ${b} và ${y} khác nhau; tô 2 cột.`,{rows,cols},svg(2)),
 frame(6,'Tô các hàng',`${rows} hàng phân biệt × ${N} ô mỗi hàng = ${H} ô.`,{rows,cols,H},svg(3)),
 frame(7,'Tô thêm các cột',`${cols} cột phân biệt × ${N} ô mỗi cột = ${C} lượt đếm. Các ô giao hàng và cột đã có màu, không thể tính thêm lần nữa.`,{rows,cols,H,C},svg(4)),
 frame(8,'Khoanh các ô giao',`Mỗi hàng đã tô gặp mỗi cột đã tô đúng một ô. Có ${rows} × ${cols} = ${I} ô bị tính hai lần.`,{rows,cols,H,C,I},svg(5)),
 frame(9,'Trừ phần bị đếm trùng',`Tổng số ô có màu = ${H} + ${C} − ${I} = ${ans}.`,{H,C,I,ans},svg(6)),
 frame(10,'In kết quả',`Mỗi ô mang màu đã được tính đúng một lần. Kết quả: ${ans}.`,{output:String(ans)},svg(6))];
 return {output:String(ans),frames};
}
const LH002={
 hook:'Tô kín cả hàng và cột, rồi tìm những ô bị tô hai lần để đếm mỗi ô đúng một lần.',
 concept:[{title:'Cùng hàng chỉ tính một',text:'Hai tọa độ có thể trùng hàng, trùng cột hoặc trùng cả ô. Ta cần số hàng, số cột phân biệt.'},{title:'Hàng và cột gặp nhau',text:'Mỗi hàng đã tô gặp mỗi cột đã tô tại đúng một ô, dù bảng lớn hay nhỏ.'},{title:'Đếm một lần',text:'Tổng số lượt đếm theo hàng và cột chứa những ô giao bị đếm hai lần. Trừ số ô giao một lần.'}],
 strategy:[{title:'Số dải phân biệt',formula:'rows = 1 if a == x else 2; cols = 1 if b == y else 2',text:'Dải trùng tọa độ chỉ tính một lần.'},{title:'Đếm theo mỗi hướng',formula:'H = rows*N; C = cols*N',text:'Mỗi hàng hoặc mỗi cột luôn có đúng N ô.'},{title:'Bỏ phần trùng',formula:'I = rows*cols; ans = H+C-I',text:'Mỗi cặp hàng-cột tạo đúng một ô giao; trừ một lần để ô đó còn đúng một lượt đếm.'}],
 python,parse,trace,
 quiz:[{prompt:'Ví dụ 1 có bao nhiêu hàng phân biệt được tô?',answer:'2',why:'Hai hàng được chọn là 2 và 4, khác nhau.'},{prompt:'Có bao nhiêu ô giao bị đếm hai lần?',answer:'4',why:'Hai hàng × hai cột = 4 ô giao gồm (2,2),(2,5),(4,2),(4,5).'}, {prompt:'Số ô thực sự có màu?',answer:'16',why:'10 + 10 − 4 = 16.'}],
 mistake:{wrong:'print(rows*N + cols*N)',why:'Quên trừ phần giao nhau của các hàng và cột đã tô. Ví dụ có 4 ô bị đếm hai lần, nên 20 không phải số ô phân biệt.',input:'5\n2 2\n4 5',wrongOutput:'20'},
 challenge:{input:'6\n3 4\n5 4',output:'16',why:'Hai hàng (3,5) và một cột (4): 2×6 + 1×6 − 2×1 = 16.'},
 tests:[fixture('5\n2 2\n4 5','16','Ví dụ 1, khác cả hàng và cột.'),fixture('5\n2 1\n2 4','13','Ví dụ 2, chung hàng.'),fixture('5\n2 4\n5 4','13','Chung cột.'),fixture('5\n3 3\n3 3','9','Hai tọa độ trùng ô.'),fixture('1\n1 1\n1 1','1','Bảng nhỏ nhất, một ô.'),fixture('2\n1 1\n2 2','4','Tô đủ bốn ô.'),fixture('2\n1 1\n1 1','3','Một chữ thập trên bảng hai hàng.'),fixture('10000\n1 1\n10000 10000','39996','Hai hàng và hai cột cực biên.'),fixture('10000\n5000 5000\n5000 5000','19999','Một chữ thập cực đại.'),fixture('10000\n2 3\n9999 3','29998','Hai hàng chung cột, không quét bảng.') ]
};
const lessons={LH002};if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
