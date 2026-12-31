/* GIẢI MÃ Bảng A · Trang 42 · DT044 / MP073. Motion UI 4+, SVG trạng thái thật. */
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

function pairScene(v){
 let a=shell('GIỎ THẺ · GHÉP CÙNG SỐ DƯ','Mỗi cặp gồm hai thẻ khác nhau, không phân thứ tự.',C.teal);
 a+=chip(24,65,190,'SỐ THẺ N',v.N,C.blue)+chip(225,65,190,'SỐ GIỎ K',v.K,C.gold)+r(426,65,190,51,C.paper,C.line,10)+t(436,82,'SỐ GIỎ CÓ THÊM 1 THẺ',10,C.sub);
 if(v.r!==undefined)a+=t(436,104,v.r,20,C.teal);
 a+=r(24,123,592,93,C.paper,C.line,12)+t(39,140,'MẪU GIỎ THEO PHẦN DƯ 0…K−1',11,C.sub);
 if(v.r===undefined)a+=t(320,179,'Chờ xác định số thẻ ở mỗi giỏ.',14,C.sub,'middle');
 else {
  const residues=v.K<=6?Array.from({length:v.K},(_,i)=>i):[...new Set([0,1,Math.min(2,v.K-1),Math.max(0,v.r),Math.min(v.K-1,v.r+1),v.K-1])].sort((x,y)=>x-y),w=Math.min(88,Math.floor(560/residues.length)-5),x0=40+(560-residues.length*(w+5))/2;
  residues.forEach((j,i)=>{const x=x0+i*(w+5),more=j>=1&&j<=v.r,n=v.q+Number(more),col=more?C.teal:C.blue;a+=r(x,149,w,54,more?C.mint:C.sky,col,6)+t(x+w/2,164,'Dư '+j,j>9999?9:10,col,'middle')+t(x+w/2,186,n,String(n).length>7?11:17,C.ink,'middle',800)+t(x+w/2,198,'thẻ',9,C.sub,'middle');});
  if(v.K>6)a+=t(39,213,'Các giỏ khác được gộp; số thẻ thật theo đúng ranh giới.',9,C.sub);
 }
 a+=r(24,224,592,52,C.paper,C.line,10)+t(39,240,'NHÓM NHIỀU: r GIỎ, q+1 THẺ/GIỎ',9.8,C.sub)+t(320,240,'NHÓM ÍT: K−r GIỎ, q THẺ/GIỎ',9.8,C.sub);
 if(v.lon!==undefined)a+=t(39,263,v.lon,String(v.lon).length>15?12:17,C.teal);
 if(v.nho!==undefined)a+=t(320,263,v.nho,String(v.nho).length>15?12:17,C.blue);
 return a+strip(v.tong!==undefined?'Tổng số cặp chính xác: '+v.tong:v.r!==undefined?`${v.r} giỏ nhiều; ${v.K-v.r} giỏ ít. ${v.q===0?'Không giỏ nào có hai thẻ.':''}`:'Không cần chia từng thẻ khi N rất lớn.',C.teal);
}
const DT044={
 metric:{key:'r',label:'Số giỏ có thêm một thẻ'},hook:'Chia N thành q vòng đủ K thẻ và r thẻ lẻ; đếm cặp theo hai loại giỏ.',
 concept:[{title:'Giỏ phần dư',text:'Mọi thẻ 1…N thuộc đúng một giỏ dư 0…K−1. Mỗi vòng K số liên tiếp đóng góp một thẻ cho mỗi giỏ.'},{title:'Hai kích thước giỏ',text:'N=qK+r. r thẻ lẻ có dư 1…r nên r giỏ có q+1 thẻ, K−r giỏ còn lại có q thẻ (kể cả giỏ dư 0). Khi K>N, q=0, mỗi giỏ có tối đa một thẻ.'},{title:'Đếm cặp khác nhau',text:'Một giỏ có m thẻ cho m(m−1)//2 cặp: chọn hai thẻ khác nhau, chia 2 vì cặp không phân thứ tự. Cộng cặp của mọi giỏ, không ghép khác giỏ.'}],
 strategy:[{title:'Chia N cho K',formula:'q=N//K; r=N%K',text:'Tìm số vòng đủ và số thẻ dư.'},{title:'Hai loại giỏ',formula:'lon=r*(q+1)*q//2; nho=(K-r)*q*(q-1)//2',text:'Nhân số cặp trong một giỏ với số giỏ cùng kích thước.'},{title:'In tổng',formula:'tong=lon+nho',text:'Kết quả có thể rất lớn, dùng số nguyên chính xác.'}],
 python:`N,K = map(int,input().split())
q = N//K
r = N%K
lon = r*(q+1)*q//2
nho = (K-r)*q*(q-1)//2
tong = lon+nho
print(tong)`,
 parse(raw){return read(raw,[[2,1e9],[1,1e6]]);},
 trace([N,K]){const v={N,K},frames=[],add=(line,title,detail)=>frames.push(frame(line,title,detail,v,pairScene(v)));add(1,'Đọc số thẻ và số giỏ',`N=${N}, K=${K}.`);v.q=Math.floor(N/K);add(2,'Vòng thẻ đủ',`${N}//${K} = ${v.q}.`);v.r=N%K;add(3,'Thẻ dư',`${N}%${K} = ${v.r}; r giỏ có thêm một thẻ.`);const q=BigInt(v.q),r=BigInt(v.r),k=BigInt(K),lon=r*(q+1n)*q/2n,nho=(k-r)*q*(q-1n)/2n;v.lon=String(lon);add(4,'Cặp ở nhóm nhiều',`${r}×(${q}+1)×${q}//2 = ${lon}.`);v.nho=String(nho);add(5,'Cặp ở nhóm ít',`(${k}−${r})×${q}×(${q}−1)//2 = ${nho}.`);v.tong=String(lon+nho);add(6,'Cộng số cặp',`${lon}+${nho} = ${v.tong}.`);v.output=v.tong;add(7,'In số nguyên chính xác',v.output);return {output:v.output,frames};},
 quiz:[{prompt:'Hai thẻ khác giỏ có tạo cặp đồng dư không?',answer:'Không',why:'Hai thẻ phải cùng phần dư.'},{prompt:'Giỏ chỉ có một thẻ tạo được bao nhiêu cặp?',answer:'0',why:'Cần hai thẻ khác nhau.'},{prompt:'Khi N chia hết K, có bao nhiêu giỏ có q+1 thẻ?',answer:'0',why:'r=0, mọi giỏ đều có q thẻ.'}],
 mistake:{wrong:'tong = r*(q+1)*q+(K-r)*q*(q-1)',why:'Đếm mỗi cặp hai lần theo hai thứ tự, quên chia 2.',input:'5 3',wrongOutput:'4'},
 challenge:test('1000000000 1','499999999500000000','Tất cả thẻ cùng dư 0; giữ chính xác BigInt.'),
 tests:[test('5 3','2','Ví dụ gốc.'),test('8 3','7','Ví dụ gốc.'),test('2 1','1','Hai thẻ một giỏ.'),test('2 2','0','Mỗi giỏ một thẻ.'),test('2 1000000','0','K lớn hơn N.'),test('6 3','3','Ba giỏ mỗi giỏ hai thẻ.'),test('7 3','5','Một giỏ có thêm thẻ.'),test('10 1','45','Tất cả cùng giỏ.'),test('1000000000 1','499999999500000000','N tối đa,K=1.'),test('1000000 1000000','0','N=K tối đa K.')]
};
function clockScene(v){
 let a=shell('THÁP ĐỒNG HỒ · CHU KỲ 12 GIỜ','Giờ 1 điểm 1 tiếng, giờ 12 điểm 12, rồi trở lại 1.',C.gold);
 a+=chip(24,65,190,'SỐ GIỜ N',v.N,C.blue)+r(225,65,190,51,C.paper,C.line,10)+t(235,82,'CHU KỲ TRỌN',10.5,C.sub)+r(426,65,190,51,C.paper,C.line,10)+t(436,82,'TỔNG TIẾNG CHUÔNG',10.5,C.sub);
 if(v.q!==undefined)a+=t(235,104,v.q,String(v.q).length>9?16:20,C.teal);
 if(v.tong!==undefined)a+=t(436,104,v.tong,String(v.tong).length>10?15:20,C.gold);
 a+=r(24,123,247,151,C.paper,C.line,12)+r(282,123,334,151,C.paper,C.line,12)+t(39,141,'MẶT ĐỒNG HỒ',11,C.sub)+t(297,141,'GIỜ LẺ · MỖI CỘT = SỐ TIẾNG',11,C.sub);
 const cx=147,cy=209,R=48,point=(hour,rad=R)=>[cx+rad*Math.sin(hour*Math.PI/6),cy-rad*Math.cos(hour*Math.PI/6)];
 a+=circle(cx,cy,R+11,'#edf5fa',C.line)+circle(cx,cy,3,C.blue);
 for(let i=1;i<=12;i++){const [x,y]=point(i);a+=t(x,y+4,i,10,v.gio_cuoi===i?C.gold:C.ink,'middle',v.gio_cuoi===i?850:650);}
 if(v.gio_cuoi!==undefined){const [x,y]=point(v.gio_cuoi,R-10);a+=path(`M ${cx} ${cy} L ${x} ${y}`,C.gold,4)+circle(cx,cy,5,C.blue);}
 const x=299,y=235,w=23;
 for(let i=1;i<=12;i++){const on=v.du!==undefined&&i<=v.du,col=on?C.gold:C.line,bh=4.8*i;a+=r(x+(i-1)*25,y-bh,w,bh,on?C.sand:'#eef2f6',col,3)+t(x+(i-1)*25+w/2,y+14,i,9,on?C.gold:C.sub,'middle');}
 a+=t(297,264,v.du===undefined?'Chưa tách giờ lẻ.':v.du===0?'Đủ chu kỳ; không có giờ lẻ.':v.du+' giờ lẻ được cộng từ 1 đến '+v.du+'.',10,C.sub);
 return a+strip(v.gio_cuoi!==undefined?`Riêng giờ cuối: ${v.gio_cuoi} tiếng chuông.`:v.tong!==undefined?`Tổng ${v.q}×78 + phần giờ lẻ = ${v.tong}.`:'Mỗi chu kỳ đủ 12 giờ góp đúng 78 tiếng.',C.gold);
}
const MP073={
 metric:{key:'tong',label:'Tổng tiếng chuông đã điểm'},hook:'Mỗi vòng 12 giờ có 78 tiếng; gộp vòng đầy, cộng giờ lẻ và xác định riêng giờ cuối.',
 concept:[{title:'Chu kỳ 12',text:'Giờ thứ 1…12 điểm số tiếng tương ứng; giờ 13 lại điểm 1. Không cộng dồn giờ vô hạn.'},{title:'Tổng trong một chu kỳ',text:'1+2+…+12=78. Nếu có q chu kỳ đầy thì góp 78q tiếng. r giờ lẻ góp 1+…+r=r(r+1)//2.'},{title:'Giờ cuối không phải 0',text:'Nếu r=0, giờ cuối là giờ 12 của vòng trước nên điểm 12 tiếng. Nếu r>0, giờ cuối điểm r tiếng.'}],
 strategy:[{title:'Tách chu kỳ',formula:'q=N//12; du=N%12',text:'N≥1, chia lấy nguyên và dư.'},{title:'Cộng tổng',formula:'tong=q*78+du*(du+1)//2',text:'Cộng tổng vòng đầy và giờ lẻ.'},{title:'Xác định giờ cuối',formula:'gio_cuoi=12 nếu du==0, ngược lại du',text:'In tổng và tiếng chuông riêng giờ N.'}],
 python:`N = int(input())
q = N//12
du = N%12
tong = q*78+du*(du+1)//2
if du == 0:
    gio_cuoi = 12
else:
    gio_cuoi = du
print(tong,gio_cuoi)`,
 parse(raw){return read(raw,[[1,1e12]])[0];},
 trace(N){const v={N},frames=[],add=(line,title,detail)=>frames.push(frame(line,title,detail,v,clockScene(v)));add(1,'Đọc số giờ',String(N));v.q=Math.floor(N/12);add(2,'Chu kỳ đủ',`${N}//12 = ${v.q}.`);v.du=N%12;add(3,'Giờ lẻ',`${N}%12 = ${v.du}.`);v.tong=v.q*78+v.du*(v.du+1)/2;add(4,'Tổng tiếng chuông',`${v.q}×78 + ${v.du}×(${v.du}+1)//2 = ${v.tong}.`);if(v.du===0){v.gio_cuoi=12;add(6,'Giờ cuối là 12','Vừa hết chu kỳ, giờ cuối điểm 12 tiếng.');}else{v.gio_cuoi=v.du;add(8,'Giờ cuối thuộc phần lẻ',`Giờ thứ ${N} điểm ${v.du} tiếng.`);}
 v.output=v.tong+' '+v.gio_cuoi;add(9,'In hai số',v.output);return {output:v.output,frames};},
 quiz:[{prompt:'Một vòng 12 giờ điểm tổng bao nhiêu tiếng?',answer:'78',why:'1+2+…+12=78.'},{prompt:'Nếu số giờ chia hết cho 12, giờ cuối điểm mấy tiếng?',answer:'12',why:'Đó là giờ 12 cuối vòng.'},{prompt:'Sau giờ thứ 12, số tiếng của giờ kế là bao nhiêu?',answer:'1',why:'Bắt đầu chu kỳ mới.'}],
 mistake:{wrong:'gio_cuoi = N%12',why:'Khi N chia hết 12 thì dư 0, nhưng giờ cuối vẫn điểm 12 tiếng.',input:'12',wrongOutput:'78 0'},
 challenge:test('1000000000000','6499999999984 4','Một nghìn tỷ giờ, tính trực tiếp theo chu kỳ.'),
 tests:[test('5','15 5','Ví dụ gốc.'),test('14','81 2','Ví dụ gốc.'),test('1','1 1','Giờ đầu.'),test('11','66 11','Trước hết vòng.'),test('12','78 12','Đúng một chu kỳ.'),test('13','79 1','Bắt đầu vòng kế.'),test('24','156 12','Hai vòng đủ.'),test('25','157 1','Hai vòng và một giờ.'),test('999999999999','6499999999980 3','Sát giới hạn.'),test('1000000000000','6499999999984 4','Giới hạn N.')]
};
const lessons={DT044,MP073};if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);})(globalThis);
