/* GIẢI MÃ Bảng A · Trang 22 · CK149/XK094. Motion UI 4+ · SVG trạng thái thật */
(function(root){
'use strict';
const C={ink:'#173a52',sub:'#476b7b',teal:'#137a69',blue:'#245d9b',gold:'#986719',violet:'#71529f',red:'#a64651',mint:'#d9f2e6',sky:'#e4eef8',sand:'#fff0cd',paper:'#ffffff',line:'#c2dce8'};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
const r=(x,y,w,h,fill=C.paper,stroke='none',rx=10)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/>`;
const t=(x,y,s,size=15,fill=C.ink,anchor='start',weight=700)=>`<text x="${x}" y="${y}" fill="${fill}" font-size="${size}" text-anchor="${anchor}" font-weight="${weight}">${esc(s)}</text>`;
const ln=(x1,y1,x2,y2,col=C.line,w=2,dash='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${dash?' stroke-dasharray="'+dash+'"':''}/>`;
const path=(d,col=C.teal,w=2.5)=>`<path d="${d}" class="cross-highlight" data-draw="true" pathLength="1" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const circle=(x,y,rr,fill,stroke='none')=>`<circle cx="${x}" cy="${y}" r="${rr}" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>`;
const shell=(head,sub,acc=C.teal)=>r(1,1,638,318,'#edf5fa','#bdd8e6',22)+r(23,17,7,35,acc,'none',4)+t(40,34,head,20,acc)+t(40,53,sub,12,C.sub);
const strip=(s,acc=C.teal)=>r(24,281,592,26,C.paper,C.line,8)+t(320,299,s,12,acc,'middle');
const chip=(x,y,w,label,value,col=C.blue)=>r(x,y,w,51,C.paper,C.line,10)+t(x+10,y+17,label,10.5,C.sub)+t(x+10,y+39,value,String(value).length>23?11:String(value).length>14?13:String(value).length>9?16:20,col,'start',800);
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars:{...vars},svg});
const test=(input,output,why)=>({input,output,why});
function read(raw,bounds){if(typeof raw!=='string')throw Error('Cần nhập văn bản.');let s=raw.replace(/\r\n/g,'\n').replace(/\r/g,'\n').replace(/\n$/,'');if(s.includes('\n'))throw Error('Cần đúng một dòng.');const a=s.trim().split(/[ \t]+/);if(a.length!==bounds.length||a.some(x=>!/^\d+$/.test(x)))throw Error('Sai số lượng hoặc định dạng số nguyên.');const nums=a.map(Number);nums.forEach((v,i)=>{if(!Number.isSafeInteger(v)||v<bounds[i][0]||v>bounds[i][1])throw Error('Số ngoài phạm vi đề bài.');});return nums}

function norm(raw){if(typeof raw!=='string')throw Error('Cần nhập văn bản.');return raw.replace(/\r\n/g,'\n').replace(/\r/g,'\n').replace(/\n$/,'');}
function chairScene(v){
 const {N,A,B}=v;let a=shell('VÒNG GHẾ · CHỌN HƯỚNG NGẮN','Một vòng kín; số bước là số lần chuyển ghế, không phải số ghế đã đứng.',C.blue);
 const cx=200,cy=165,rad=78,point=(i,R=rad)=>{const angle=2*Math.PI*(i-1)/N-Math.PI/2;return [cx+R*Math.cos(angle),cy+R*Math.sin(angle)]};
 const arc=(start,steps,clock,R,color)=>{if(!steps)return '';const p=point(start,R),end=1+((start-1+(clock?steps:-steps))%N+N)%N,q=point(end,R);return path(`M ${p[0]} ${p[1]} A ${R} ${R} 0 ${steps>N/2?1:0} ${clock?1:0} ${q[0]} ${q[1]}`,color,4);};
 a+=r(24,65,350,205,C.paper,C.line,12)+circle(cx,cy,rad,'#f3f7fa',C.line)+t(cx,159,N+' ghế',18,C.ink,'middle')+t(cx,182,N>16?'Các ghế khác được gộp':'Vòng ghế 1…N',11,C.sub,'middle');
 if(v.thuan!==undefined)a+=arc(A,v.thuan,true,rad-11,v.d!==undefined&&v.thuan===v.d?C.teal:C.blue);
 if(v.nguoc!==undefined)a+=arc(A,v.nguoc,false,rad+11,v.d!==undefined&&v.nguoc===v.d?C.teal:C.gold);
 const labels=N<=16?Array.from({length:N},(_,i)=>i+1):[...new Set([1,A,B])];
 for(let i=1;i<=N;i++){if(N>16&&!labels.includes(i))continue;const [x,y]=point(i),isA=i===A,isB=i===B;a+=circle(x,y,N<=16?10:7,isA?C.blue:isB?C.gold:C.sky,isA||isB?'#fff':C.line);if(N<=16)a+=t(x,y+3.5,i,9,isA||isB?'#fff':C.ink,'middle');}
 a+=chip(387,65,229,'GHẾ XUẤT PHÁT → ĐÍCH',A+' → '+B,C.blue)+chip(387,119,229,'THUẬN · SỐ GHẾ TĂNG',v.thuan??'…',C.blue)+chip(387,173,229,'NGƯỢC · SỐ GHẾ GIẢM',v.nguoc??'…',C.gold);
 a+=r(387,228,229,42,v.d===undefined?C.paper:C.mint,C.line,8)+t(399,245,'ÍT BƯỚC NHẤT',11,C.sub)+t(603,255,v.d??'…',23,C.teal,'end');
 return a+strip(A===B?'Đang ở đúng ghế đích: cả hai hướng cần 0 bước.':v.d===undefined?'Cung trong: thuận · Cung ngoài: ngược.':v.thuan===v.nguoc?'Hai hướng dài bằng nhau, chọn hướng nào cũng được.':v.thuan<v.nguoc?'Cung trong ngắn hơn: đi thuận.':'Cung ngoài ngắn hơn: đi ngược.',C.blue);
}
const CK149={
 metric:{key:'d',label:'Số bước ít nhất'},hook:'Tính quãng đường theo hai chiều rồi lấy số nhỏ hơn.',
 concept:[{title:'Vòng ghế khép kín',text:'Đi thuận từ ghế N sang ghế 1 chỉ mất một bước. Đi ngược cũng có thể qua điểm nối đó.'},{title:'Phần dư xác định cung',text:'Số bước thuận là (B−A+N)%N; số bước ngược là (A−B+N)%N. Cả hai không âm.'},{title:'Đích trùng điểm đi',text:'Khi A=B thì không phải di chuyển, cả hai bằng 0. Nếu khác nhau, tổng hai chiều đúng N.'}],
 strategy:[{title:'Đọc ba dòng',formula:'N = int(input())',text:'Đọc lần lượt số ghế N, ghế A, ghế B.'},{title:'Hai chiều',formula:'thuan = (B-A+N)%N; nguoc = (A-B+N)%N',text:'Dùng phép chia lấy dư để xử lý điểm nối cuối vòng.'},{title:'Lấy ít nhất',formula:'d = min(thuan,nguoc)',text:'So hai số bước và in số nhỏ hơn.'}],
 python:`N = int(input())
A = int(input())
B = int(input())
thuan = (B-A+N)%N
nguoc = (A-B+N)%N
d = min(thuan,nguoc)
print(d)`,
 parse(raw){const l=norm(raw).split('\n');if(l.length!==3)throw Error('Cần đúng ba dòng.');const n=read(l[0],[[1,500]])[0];return [n,read(l[1],[[1,n]])[0],read(l[2],[[1,n]])[0]];},
 trace([N,A,B]){const v={N,A,B},frames=[],push=(line,title,detail)=>frames.push(frame(line,title,detail,v,chairScene(v)));push(3,'Đọc vòng ghế',`${N} ghế: ${A} → ${B}.`);v.thuan=(B-A+N)%N;push(4,'Đi chiều thuận',`(${B}−${A}+${N}) % ${N} = ${v.thuan}.`);v.nguoc=(A-B+N)%N;push(5,'Đi chiều ngược',`(${A}−${B}+${N}) % ${N} = ${v.nguoc}.`);v.d=Math.min(v.thuan,v.nguoc);push(6,'Chọn số bước ít hơn',`min(${v.thuan}, ${v.nguoc}) = ${v.d}.`);v.output=String(v.d);push(7,'In kết quả',v.output);return {output:v.output,frames};},
 quiz:[{prompt:'N=6, A=6, B=1, thuận cần mấy bước?',answer:'1',why:'Sau ghế 6 là ghế 1.'},{prompt:'N=6, A=1, B=4, ngắn nhất?',answer:'3',why:'Hai chiều đều dài 3.'},{prompt:'A=B cần bao nhiêu bước?',answer:'0',why:'Không cần di chuyển.'}],
 mistake:{wrong:'d = abs(B-A)',why:'Không xét đường qua điểm nối N–1 của vòng.',input:'5\n1\n5',wrongOutput:'4'},
 challenge:test('500\n499\n2','3','Đi thuận 499→500→1→2.'),
 tests:[test('6\n1\n3','2','Ví dụ gốc.'),test('5\n1\n5','1','Ví dụ gốc.'),test('1\n1\n1','0','Một ghế.'),test('6\n3\n3','0','Cùng ghế.'),test('6\n1\n4','3','Hai hướng bằng nhau.'),test('2\n2\n1','1','Vòng hai ghế.'),test('500\n1\n500','1','Qua điểm nối.'),test('500\n250\n500','250','Khoảng xa nhất.'),test('500\n499\n2','3','Vòng lớn, thuận quấn.'),test('8\n6\n2','4','Hòa hai hướng.')]
};
function freqScene(v,counts,rank){
 let a=shell('TÒA SOẠN · BẢNG TẦN SUẤT','Đếm 26 chữ cái; tần suất giảm, hòa thì a đứng trước z.',C.violet);
 a+=chip(24,65,190,'ĐỘ DÀI XÂU',v.N,C.blue)+chip(225,65,190,'ĐÃ ĐỌC',v.da_doc??0,C.gold)+chip(426,65,190,'SỐ CHỮ KHÁC NHAU',v.so_loai??0,C.teal);
 a+=r(24,124,592,146,C.paper,C.line,12)+t(38,141,rank?'XẾP HẠNG · TẦN SUẤT GIẢM / CHỮ TĂNG':'BẢNG ĐẾM a…z · CỘT CAO THEO SỐ LẦN',11,C.sub);
 const max=Math.max(1,...counts);
 if(rank){for(let i=0;i<Math.min(6,rank.length);i++){const [c,n]=rank[i],col=i<3?0:1,j=i%3,x=37+col*290,y=148+j*32;
  a+=r(x,y,277,28,i%2===0?'#edf5fa':'#f9fafb','none',5)+r(x+64,y+6,135*n/max,16,i===0?C.gold:C.teal,'none',4)+t(x+9,y+19,i+1+'. '+c,14,C.ink)+t(x+268,y+19,n,12,C.ink,'end');
 }if(rank.length>6)a+=t(320,259,'Gộp '+(rank.length-6)+' hạng còn lại; xem đủ ở kết quả.',11,C.sub,'middle');}else{
 for(let i=0;i<26;i++){const row=Math.floor(i/13),col=i%13,x=38+43*col,y=151+row*56,n=counts[i];
  a+=r(x,y,40,51,'#f2f6fa',C.line,5)+r(x+3,y+27-n/max*17,34,n/max*17,C.teal,'none',3)+t(x+20,y+37,String.fromCharCode(97+i),11,C.ink,'middle')+t(x+20,y+47,n,8.5,C.sub,'middle');
 }}
 return a+strip(rank?'Đã bỏ chữ có đếm 0; toàn bộ bảng xếp hạng sắp đúng quy tắc.':`Đếm thật ${v.da_doc??0}/${v.N} ký tự. ${v.N>24?'Các đoạn dài được gộp, không lược bớt phép đếm.':'Mỗi ô ứng với một chữ cái.'}`,C.violet);
}
const XK094={
 metric:{key:'so_loai',label:'Số chữ cái có xuất hiện'},hook:'Dùng 26 bộ đếm rồi xếp tần suất giảm dần; khi hòa, chữ nhỏ hơn đứng trước.',
 concept:[{title:'Bảng 26 ô',text:'Mỗi chữ cái a–z có một ô đếm. Chữ giống nhau luôn cộng vào cùng một ô.'},{title:'Thứ tự ưu tiên kép',text:'Tần suất lớn hơn đứng trước. Nếu bằng nhau, thứ tự a–z quyết định.'},{title:'Không cần sắp xếp toàn văn',text:'Xâu tối đa 200.000 chữ, nhưng chỉ có 26 chữ cái. Đếm một lượt và sắp tối đa 26 cặp.'}],
 strategy:[{title:'Đếm',formula:'dem[ord(c)-ord("a")] += 1',text:'Chỉ số của a là 0, b là 1, ..., z là 25.'},{title:'Tạo cặp để xếp',formula:'hang.append((-dem[i],i))',text:'Bỏ ô đếm 0. Dùng số âm để sắp số nhỏ trước tương ứng tần suất lớn trước; chỉ số tăng khi hòa.'},{title:'Sắp và in',formula:'hang.sort()',text:'Đổi chỉ số về chữ cái; đổi dấu tần suất về dương rồi in từng dòng.'}],
 python:`S = input()
dem = [0]*26
for c in S:
    dem[ord(c)-ord('a')] += 1
hang = []
for i in range(26):
    if dem[i] > 0:
        hang.append((-dem[i],i))
hang.sort()
for so,i in hang:
    print(chr(ord('a')+i),-so)`,
 parse(raw){const S=norm(raw);if(!/^[a-z]{1,200000}$/.test(S))throw Error('Cần một dòng 1–200.000 chữ thường a–z, không có khoảng trắng.');return S;},
 trace(S){const N=S.length,counts=Array(26).fill(0),v={N,da_doc:0,so_loai:0},frames=[],update=()=>{v.dem=counts.map((n,i)=>String.fromCharCode(97+i)+':'+n).join(' ');v.so_loai=counts.filter(n=>n>0).length;},push=(line,title,detail,rank)=>{update();frames.push(frame(line,title,detail,v,freqScene(v,counts,rank)));};push(2,'Chuẩn bị 26 bộ đếm','Tất cả bắt đầu bằng 0.');
 const stride=N<=16?1:Math.ceil(N/12);for(let lo=0;lo<N;lo+=stride){const hi=Math.min(N,lo+stride);for(let j=lo;j<hi;j++)counts[S.charCodeAt(j)-97]++;v.da_doc=hi;v.c=S[hi-1];const part=S.slice(lo,hi);push(4,stride===1?'Đếm chữ '+v.c:`Gộp ký tự ${lo+1}–${hi}`,stride===1?`Tăng ô ${v.c}: ${counts[S.charCodeAt(hi-1)-97]}.`:`Đọc đủ ${hi-lo} chữ trong đoạn ${part.length>12?part.slice(0,6)+'…'+part.slice(-6):part}; hiện trạng thái sau đoạn.`);}
 const rawRank=counts.map((n,i)=>[String.fromCharCode(97+i),n]).filter(x=>x[1]);v.hang=rawRank.map(([c,n])=>'('+(-n)+','+(c.charCodeAt(0)-97)+')').join(' ');push(8,'Tạo các cặp xếp hạng','Chỉ đưa các chữ đã xuất hiện vào danh sách: (-tần suất, chỉ số).');
 const rank=rawRank.slice().sort((a,b)=>b[1]-a[1]||a[0].charCodeAt(0)-b[0].charCodeAt(0));v.hang=rank.map(([c,n])=>'('+(-n)+','+(c.charCodeAt(0)-97)+')').join(' ');push(9,'Xếp hạng','Sắp cặp theo thứ tự tăng dần: số âm trước, rồi chỉ số chữ.',rank);v.output=rank.map(x=>x.join(' ')).join('\n');push(11,'In từng dòng','Đổi số âm về dương và chỉ số về chữ cái. In đủ '+rank.length+' dòng.',rank);return {output:v.output,frames};},
 quiz:[{prompt:'Xâu abab, chữ nào đứng đầu?',answer:'a',why:'a và b đều 2 lần, a đứng trước b.'},{prompt:'Xâu zzzab, chữ nào đứng đầu?',answer:'z',why:'z xuất hiện 3 lần.'},{prompt:'Có in chữ không xuất hiện không?',answer:'Không',why:'Chỉ in ô có tần suất >0.'}],
 mistake:{wrong:'hang.append((dem[i],i)); hang.sort()',why:'Sắp tần suất dương tăng dần làm chữ ít xuất hiện đứng trước.',input:'zzza',wrongOutput:'a 1\nz 3'},
 challenge:test('zzzaaaabbbcc','a 4\nb 3\nz 3\nc 2','Hòa b và z, b đứng trước.'),
 tests:[test('danang','a 2\nn 2\nd 1\ng 1','Ví dụ gốc.'),test('baabcc','a 2\nb 2\nc 2','Ví dụ gốc.'),test('a','a 1','Độ dài 1.'),test('zzzz','z 4','Chỉ một loại.'),test('cba','a 1\nb 1\nc 1','Hòa cả ba.'),test('abbb','b 3\na 1','Tần suất ưu tiên.'),test('zaza','a 2\nz 2','Chữ đầu/cuối bảng.'),test('abcabcddd','d 3\na 2\nb 2\nc 2','Nhiều nhóm hòa.'),test('abcdefghijklmnopqrstuvwxyz','abcdefghijklmnopqrstuvwxyz'.split('').map(c=>c+' 1').join('\n'),'Cả 26 chữ.'),test('zzzaaaabbbcc','a 4\nb 3\nz 3\nc 2','Hòa tần suất 3.')]
};
const lessons={CK149,XK094};if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);})(globalThis);
