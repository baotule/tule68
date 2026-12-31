/* GIẢI MÃ Bảng A · Trang 17, TT143 / SH139 / CS085 / DS017 / CK123.
   Độc lập từ catalog500.js. SVG theo trạng thái thật; gộp có chú thích, không mô phỏng vô hạn. */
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

function rectangleScene(v,stage){
 let a=shell('GÓC VƯỜN HOA · CHỌN HAI THANH DÀI','So ba độ dài rồi dùng đúng hai thanh còn lại.',C.teal);
 const nums=[v.A,v.B,v.C],names=['A','B','C'],m=Math.max(...nums),drop=stage>=2?nums.indexOf(v.ngan):-1;
 a+=r(24,65,286,202,C.paper,C.line,12)+t(38,82,'BA THANH GỖ (TỈ LỆ THEO ĐỘ DÀI)',11,C.sub);
 nums.forEach((n,i)=>{const y=101+i*51,skip=i===drop,col=skip?C.red:stage>=2?C.teal:C.blue,bw=190*n/m;
  a+=t(40,y+21,names[i],15,col)+r(66,y+5,bw,23,skip?'#f2dce0':stage>=2?C.mint:C.sky,col,5)+t(296,y+21,n,13,col,'end',800);
  if(skip)a+=path('M 68 '+(y+7)+' L '+(66+bw)+' '+(y+27),C.red,2);
  a+=t(66,y+41,skip?'Bỏ thanh này':stage>=2?'Giữ lại':'Chưa chọn',10,col);
 });
 a+=r(326,65,290,202,C.paper,C.line,12)+t(341,82,'KHUNG CHỮ NHẬT',11,C.sub);
 if(stage>=3){const keep=nums.filter((_,i)=>i!==drop).sort((x,y)=>y-x),w=192,h=Math.max(14,100*keep[1]/keep[0]),x=371,y=99+(100-h)/2;
  a+=r(x,y,w,h,'#d9f2e6',C.teal,5)+path(`M ${x} ${y} H ${x+w} V ${y+h} H ${x} Z`,C.teal,2.8)+t(x+w/2,y-6,keep[0],12,C.teal,'middle')+t(x-7,y+h/2+4,keep[1],12,C.teal,'end')+t(x+w/2,y+h+15,keep[0],12,C.teal,'middle')+t(x+w+7,y+h/2+4,keep[1],12,C.teal);
  a+=t(341,225,'Tổng hai cạnh: '+v.tong,15,C.blue)+t(341,251,'Chu vi: '+(stage>=4?v.chuvi:'…'),21,C.teal);
 }else a+=r(363,107,214,90,'#eef4f8',C.line,9)+t(470,145,'Chờ chọn cạnh',15,C.sub,'middle')+t(470,169,'Bỏ đúng một thanh ngắn nhất.',11,C.sub,'middle');
 return a+strip(stage>=4?`P = 2 × ${v.tong} = ${v.chuvi}`:'Nếu có độ dài bằng nhau, bỏ một thanh ngắn nhất vẫn cho đúng chu vi.');
}
const TT143={
 metric:{key:'chuvi',label:'Chu vi hình chữ nhật'},hook:'Bỏ đúng một thanh ngắn nhất, cộng hai thanh còn lại rồi nhân đôi.',
 concept:[{title:'Chọn hai cạnh dài nhất',text:'Trong ba độ dài, sau khi bỏ một giá trị nhỏ nhất thì hai giá trị còn lại là hai cạnh dài nhất. Nếu có thanh bằng nhau, chỉ bỏ một thanh.'},{title:'Tính tổng không cần sắp xếp',text:'Tổng hai cạnh bằng A+B+C−min(A,B,C). Cách này giữ đúng cả trường hợp ba thanh đều bằng nhau.'},{title:'Chu vi hình chữ nhật',text:'Hình chữ nhật có hai cạnh dài và hai cạnh rộng bằng nhau từng cặp, nên P=2×(dài+rộng).'}],
 strategy:[{title:'Tìm thanh ngắn nhất',formula:'ngan = min(A,B,C)',text:'Đọc ba số rồi lấy độ dài nhỏ nhất.'},{title:'Giữ tổng hai cạnh',formula:'tong = A+B+C-ngan',text:'Lấy tổng ba thanh trừ đúng một thanh ngắn nhất.'},{title:'Nhân đôi và in',formula:'chuvi = 2*tong',text:'Nhân hai lần tổng hai cạnh, in chu vi nguyên.'}],
 python:`A,B,C = map(int,input().split())
ngan = min(A,B,C)
tong = A+B+C-ngan
chuvi = 2*tong
print(chuvi)`,parse(raw){return read(raw,[[1,100],[1,100],[1,100]]);},
 trace([A,B,C]){const v={A,B,C},frames=[],add=(n,title,detail,stage)=>frames.push(frame(n,title,detail,v,rectangleScene(v,stage)));
 add(1,'Đọc ba thanh',`A=${A}, B=${B}, C=${C}.`,1);v.ngan=Math.min(A,B,C);add(2,'Bỏ thanh ngắn nhất',`Bỏ đúng một thanh dài ${v.ngan}.`,2);v.tong=A+B+C-v.ngan;add(3,'Tổng hai cạnh còn lại',`${A} + ${B} + ${C} − ${v.ngan} = ${v.tong}.`,3);v.chuvi=2*v.tong;add(4,'Tính chu vi',`2 × ${v.tong} = ${v.chuvi}.`,4);v.output=String(v.chuvi);add(5,'In kết quả',`In ${v.output}.`,4);return {output:v.output,frames};},
 quiz:[{prompt:'Với 2 3 6, cần bỏ độ dài nào?',answer:'2',why:'2 là độ dài nhỏ nhất.'},{prompt:'Hai cạnh còn lại có tổng bao nhiêu?',answer:'9',why:'3+6=9.'},{prompt:'Chu vi bằng bao nhiêu?',answer:'18',why:'2×9=18.'}],
 mistake:{wrong:'chuvi = 2*(A+B+C-max(A,B,C))',why:'Trừ thanh dài nhất sẽ giữ hai độ dài nhỏ nhất, không đúng yêu cầu.',input:'2 3 6',wrongOutput:'10'},
 challenge:test('8 8 2','32','Hai cạnh 8 và 8, chu vi 2×(8+8)=32.'),
 tests:[test('2 3 6','18','Ví dụ gốc.'),test('1 4 2','12','Ví dụ gốc.'),test('1 1 1','4','Ba thanh ngắn như nhau.'),test('100 100 100','400','Chu vi lớn nhất.'),test('100 1 100','400','Hai thanh dài bằng nhau.'),test('3 3 8','22','Bỏ một trong hai thanh 3.'),test('9 1 2','22','Thanh dài nhất ở đầu.'),test('9 2 1','22','Thanh ngắn nhất ở cuối.'),test('4 5 4','18','Hai thanh ngắn bằng nhau.'),test('8 8 2','32','Giữ hai cạnh bằng nhau.')]
};

function multipleScene(v,step){
 let a=shell('CÂN THẺ · HAI BỘI CÓ TỔNG N','Hai phần dương, bằng bội của K và phần trái không lớn hơn phần phải.',C.blue);
 const N=v.N,K=v.K,has=v.a!==undefined&&v.a>0;
 a+=chip(24,65,190,'TỔNG N',N,C.blue)+chip(225,65,190,'BỘI CƠ SỞ K',K,C.gold)+chip(426,65,190,'BỘI A ĐƯỢC CHỌN',v.a??'…',C.teal);
 a+=r(24,124,592,151,C.paper,C.line,12)+t(40,143,'NỬA TỔNG: A KHÔNG ĐƯỢC VƯỢT MỐC N/2',11,C.sub);
 const x=42,w=556,y=171; a+=r(x,y,w,23,'#e9eef3',C.line,5)+ln(x+w/2,y-7,x+w/2,y+33,C.violet,2,'3 4')+t(x+w/2,y-10,'N/2',11,C.violet,'middle')+t(x,y+38,'0',11,C.sub)+t(x+w,y+38,N,11,C.sub,'end');
 if(has){const xx=x+w*v.a/N;a+=r(x,y,w*v.a/N,23,C.mint,C.teal,5)+r(xx,y,w*(N-v.a)/N,23,C.sand,C.gold,5)+circle(xx,y+11,5,C.teal)+t(x,y+61,'a = '+v.a+'  ·  '+(v.a/K)+' bội K',13,C.teal)+t(x+w,y+61,'b = '+(N-v.a)+'  ·  '+((N-v.a)/K)+' bội K',13,C.gold,'end');}
 else if(v.a===0)a+=t(320,y+61,v.du!==0?'Tổng N không chia hết cho K.':'Không đủ hai bội dương.',15,C.red,'middle');
 else a+=t(320,y+61,'Kiểm tra N chia hết cho K trước.',14,C.sub,'middle');
 a+=t(320,263,step===1?'Chưa tính phần dư.':`N % K = ${v.du}. `+(v.du===0?'Có thể xét các bội không vượt N/2.':'Không thể cộng hai bội để được N.'),12,C.sub,'middle');
 return a+strip(has?'Đã gộp các bội trong hai đoạn; không vẽ từng đơn vị.':step>=3?'In 0 khi không tồn tại cặp bội nguyên dương.':'Mỗi đoạn biểu diễn đúng tỉ lệ phần của N.');
}
const SH139={
 metric:{key:'a',label:'Bội a lớn nhất'},hook:'Tổng phải là bội của K; chọn bội dương lớn nhất không vượt một nửa N.',
 concept:[{title:'Tổng hai bội phải là bội',text:'Nếu a=mK và b=nK, tổng N=(m+n)K. Vì vậy N không chia hết cho K thì không có cặp nào.'},{title:'Giới hạn phần nhỏ hơn',text:'a≤b=N−a tương đương 2a≤N. Bội lớn nhất không vượt N/2 có hệ số N//(2K).'}, {title:'Cặp phải dương',text:'a=0 không phải một cặp dương: nó là kết quả báo vô nghiệm. Nếu a≥K thì b=N−a≥a>0 và b cũng chia hết cho K.'}],
 strategy:[{title:'Kiểm điều kiện tổng',formula:'if N % K != 0: a = 0',text:'Nếu N không chia hết cho K, trả 0.'},{title:'Chọn bội sát nửa N',formula:'a = (N // (2*K))*K',text:'Chia lấy nguyên cho 2K để tìm hệ số lớn nhất; nếu bằng 0 thì không đủ hai bội dương.'},{title:'In đúng một số',formula:'print(a)',text:'In a tối đa hoặc 0.'}],
 python:`N,K = map(int,input().split())
if N % K != 0:
    a = 0
else:
    a = (N // (2*K))*K
print(a)`,
 parse(raw){return read(raw,[[1,5000],[1,5000]]);},
 trace([N,K]){const v={N,K},frames=[],add=(n,title,detail,stage)=>frames.push(frame(n,title,detail,v,multipleScene(v,stage)));add(1,'Đọc tổng và bội',`N=${N}, K=${K}.`,1);v.du=N%K;add(2,'Kiểm tra chia hết',`${N} % ${K} = ${v.du}.`,2);
 if(v.du!==0){v.a=0;add(3,'Không thể có hai bội',`Tổng hai bội phải chia hết cho K, nhưng dư ${v.du}.`,3);}else{v.a=Math.floor(N/(2*K))*K;add(5,'Chọn bội lớn nhất',`(${N} // ${2*K}) × ${K} = ${v.a}. `+(v.a?'b = '+(N-v.a)+' cũng là bội.':'Không đủ hai bội dương.'),3);}
 v.output=String(v.a);add(6,'In kết quả',`In ${v.output}.`,3);return {output:v.output,frames};},
 quiz:[{prompt:'Ví dụ 2 1, N chia hết cho K không?',answer:'Có',why:'2 % 1 = 0.'},{prompt:'Một nửa N là bao nhiêu?',answer:'1',why:'N=2 nên N/2=1.'},{prompt:'Bội a lớn nhất là bao nhiêu?',answer:'1',why:'1 là bội của K=1 không vượt 1.'}],
 mistake:{wrong:'a = (N//2//K)*K (không kiểm tra N % K)',why:'Với N=7,K=2, chọn a=2 nhưng b=5 không chia hết cho 2, tức cặp không hợp lệ.',input:'7 2',wrongOutput:'2'},
 challenge:test('30 6','12','a=12, b=18 đều chia hết cho 6; bội kế tiếp 18 vượt nửa 30.'),
 tests:[test('2 1','1','Ví dụ gốc.'),test('4 1','2','Ví dụ gốc.'),test('1 1','0','Không đủ hai số dương.'),test('7 2','0','Tổng không chia hết.'),test('8 4','4','Hai bội bằng nhau chính xác.'),test('6 6','0','Chỉ có một bội trong tổng.'),test('5 10','0','K lớn hơn N.'),test('30 6','12','Bội sát nửa N.'),test('5000 1','2500','N lớn nhất, K nhỏ nhất.'),test('5000 5000','0','Hai giới hạn lớn nhất.')]
};

function digitScene(v,raw,begin,end,step){
 let a=shell('SỔ NHẬT KÝ TẾ BÀO · 2^N','Chuyển số nguyên chính xác thành dải chữ số thập phân.',C.violet);
 a+=chip(24,65,190,'SỐ CHU KỲ N',v.N,C.blue)+chip(225,65,190,'SỐ CHỮ SỐ',raw?raw.length:'…',C.violet)+chip(426,65,190,'TỔNG ĐÃ CỘNG',v.tong??'…',C.teal);
 a+=r(24,125,592,104,C.paper,C.line,12)+t(40,143,'DẢI CHỮ SỐ (TRÍCH ĐOẠN ĐƯỢC CHÚ THÍCH)',10.5,C.sub);
 if(raw){const n=raw.length, first=step>=4?Math.max(0,end-10):0, shown=raw.slice(first,first+10), x=40;
  a+=t(40,155,`Vị trí ${first+1}–${first+shown.length} / ${n}`,10,C.sub);
  for(let i=0;i<shown.length;i++){const j=first+i,xx=x+i*55,done=j<end,active=j>=begin&&j<end&&step>=4;
   a+=`<g data-digit-index="${j}" data-digit-value="${shown[i]}" data-counted="${done}">`+r(xx,163,48,39,active?C.sand:done?C.mint:C.sky,active?C.gold:done?C.teal:C.line,7)+t(xx+24,187,shown[i],19,active?C.gold:done?C.teal:C.blue,'middle',800)+t(xx+24,215,j+1,9,C.sub,'middle')+'</g>';}
 }else a+=t(320,192,'Chưa tạo biểu diễn thập phân.',15,C.sub,'middle');
 a+=r(24,240,592,33,'#e8eff8',C.line,8);const q=raw&&end!==undefined?end/raw.length:0;a+=r(29,246,582*q,21,C.mint,'none',7);
 a+=t(320,260,raw?`ĐÃ CỘNG ${end??0}/${raw.length} CHỮ SỐ`:'Đọc N và tính lũy thừa.',12,C.teal,'middle',800);
 return a+strip(step>=5?'Tổng cuối: '+v.tong+'. Đã cộng đủ dải chữ số.':raw&&step>=4&&end-begin>1?`Gộp thật ${end-begin} lượt cộng, từ vị trí ${begin+1} đến ${end}.`:raw&&raw.length>10?'Dải dài: chỉ hiện 10 chữ số lân cận; tổng vẫn xét tất cả.':'Cộng lần lượt giá trị của từng ký tự số.',C.violet);
}
const CS085={
 metric:{key:'tong',label:'Tổng chữ số đang cộng'},hook:'Tính 2^N bằng số nguyên chính xác, chuyển sang chuỗi và cộng từng chữ số.',
 concept:[{title:'Nhân đôi theo chu kỳ',text:'Sau N chu kỳ nhân đôi, số tế bào là 2^N; ví dụ 2^5=32.'},{title:'Số nguyên lớn vẫn chính xác',text:'Python có số nguyên lớn. Với N=1000, số 2^N có 302 chữ số; không dùng số thực vì sẽ làm tròn hoặc mất chữ số.'},{title:'Chữ số khác giá trị cả số',text:'str(p) cho dải ký tự. int(ch) đổi từng ký tự thành giá trị chữ số 0–9; tổng các giá trị mới là đáp án.'}],
 strategy:[{title:'Tính lũy thừa',formula:'p = 2 ** N',text:'Dùng phép lũy thừa với hai số nguyên, không dùng float.'},{title:'Lấy dải chữ số',formula:'s = str(p); tong = 0',text:'Đổi số nguyên chính xác sang chuỗi thập phân, đặt tổng bằng 0.'},{title:'Cộng từng chữ số',formula:'for ch in s: tong += int(ch)',text:'Duyệt đủ các chữ số, kể cả 0; in tong.'}],
 python:`N = int(input())
p = 2 ** N
s = str(p)
tong = 0
for ch in s:
    tong += int(ch)
print(tong)`,parse(raw){return read(raw,[[1,1000]])[0];},
 trace(N){const v={N},frames=[];let digits='',p=0,begin=0;const add=(n,title,detail,step)=>frames.push(frame(n,title,detail,v,digitScene(v,digits,begin,p,step)));add(1,'Đọc số chu kỳ',`N=${N}.`,1);
 const exact=2n**BigInt(N);v.p=exact.toString();add(2,'Tính lũy thừa chính xác',`2^${N} có ${v.p.length} chữ số; dùng số nguyên, không làm tròn.`,2);
 digits=v.p;v.s=digits;add(3,'Chuyển sang chuỗi chữ số',`Dải thập phân dài ${digits.length} chữ số.`,3);v.tong=0;v.i=0;add(4,'Khởi tạo tổng','tong = 0; chưa cộng chữ số nào.',3);
 const stride=Math.max(1,Math.ceil(digits.length/24));while(p<digits.length){begin=p;let sum=0;const stop=Math.min(p+stride,digits.length);while(p<stop){sum+=Number(digits[p]);p++}v.tong+=sum;v.ch=digits[p-1];v.i=p;add(6,'Cộng chữ số',stop-begin===1?`Vị trí ${p}: cộng ${v.ch}, tổng thành ${v.tong}.`:`Gộp ${stop-begin} lượt thật của dòng 6: vị trí ${begin+1}–${p}, cộng thêm ${sum}, tổng thành ${v.tong}.`,4);}
 v.output=String(v.tong);add(7,'In tổng chữ số',`In ${v.output}.`,5);return {output:v.output,frames};},
 quiz:[{prompt:'Ví dụ N=5, 2^5 bằng mấy?',answer:'32',why:'2×2×2×2×2=32.'},{prompt:'Hai chữ số cần cộng là gì?',answer:'3 2',why:'Dải thập phân của 32 gồm 3 và 2.'},{prompt:'Tổng chữ số bằng mấy?',answer:'5',why:'3+2=5.'}],
 mistake:{wrong:'tong = 2 ** N',why:'Đây là giá trị lũy thừa, không phải tổng chữ số. N=5 cho 32, tổng đúng là 5.',input:'5',wrongOutput:'32'},
 challenge:test('12','19','2^12=4096, 4+0+9+6=19.'),
 tests:[test('5','5','Ví dụ gốc.'),test('10','7','Ví dụ gốc.'),test('1','2','Một chữ số.'),test('2','4','Hai chu kỳ.'),test('3','8','Số 8.'),test('4','7','16 có tổng 7.'),test('8','13','256 có tổng 13.'),test('12','19','4096 chứa chữ số 0.'),test('30','37','Biên subtest 1, 1073741824.'),test('100','115','Số nguyên lớn.'),test('1000','1366','Biên cực đại, 302 chữ số.')]
};

function oddScene(v,K,stage){
 const a0=K*(K-1n)+1n,b0=K*(K+1n)-1n;
 let a=shell('BẢNG ĐÈN TAM GIÁC · HÀNG SỐ LẺ','Hàng k có k đèn, mỗi giá trị tiếp theo hơn 2.',C.violet);
 a+=r(24,64,224,205,'#e6edf7',C.line,12)+t(36,84,'BA HÀNG ĐẦU (MẪU QUY LUẬT)',10,C.sub);
 let odd=1;for(let row=1;row<=3;row++){for(let i=0;i<row;i++){const x=136-(row-1)*26+i*52,y=106+(row-1)*45;const sel=K===BigInt(row);a+=circle(x,y,19,sel?C.sand:C.paper,sel?C.gold:C.line)+t(x,y+5,odd,15,sel?C.gold:C.blue,'middle');odd+=2}a+=t(36,111+(row-1)*45,'H'+row,10,C.sub);}
 a+=t(136,247,'Bảng mẫu chỉ gồm 6 đèn.',10,C.sub,'middle');
 a+=r(260,64,356,205,C.paper,C.line,12)+t(276,83,'HÀNG CẦN TÌM K = '+K,13,C.violet);
 a+=t(276,104,'Tổng số trước hàng: '+(v.truoc??'…'),String(v.truoc??'').length>14?11:13,C.sub);
 if(stage>=3){
  const shown=K<=5n?Array.from({length:Number(K)},(_,i)=>(a0+2n*BigInt(i)).toString()):[a0.toString(),(a0+2n).toString(),'…',(b0-2n).toString(),b0.toString()];
  const dx=65,x0=438-(shown.length-1)*dx/2;
  shown.forEach((s,i)=>{const x=x0+i*dx,shownValue=s.length>9?s.slice(0,4)+'…'+s.slice(-3):s,sz=shownValue.length>7?9:13;
   a+=`<g data-odd-exact="${esc(s)}">`+r(x-31,116,62,44,s==='…'?'#eef4f9':C.sand,s==='…'?C.line:C.gold,7)+t(x,141,shownValue,sz,s==='…'?C.sub:C.gold,'middle',800)+'</g>';
  });
  a+=t(276,177,K>5n?'Gộp '+(K-4n)+' số giữa; ô dài rút gọn.':'Hiện đủ các số trong hàng.',10,C.sub);
 }else a+=t(438,139,'Chờ tính số đầu của hàng.',13,C.sub,'middle');
 a+=t(276,200,'Số đầu: '+(v.dau??'…'),String(v.dau??'').length>16?11:14,C.blue);
 a+=t(276,220,'Số cuối: '+(v.cuoi??'…'),String(v.cuoi??'').length>16?11:14,C.blue);
 a+=t(276,239,'Tổng hàng (K³)',10,C.sub)+t(276,259,v.tong??'…',String(v.tong??'').length>23?12:String(v.tong??'').length>17?13:21,C.teal,'start',800);
 if(stage>=5)a+=path('M 278 264 H 599',C.teal,2.2);
 return a+strip(stage>=5?'Tổng hàng = K × trung bình hai đầu = K³.':'Tính bằng công thức, không phát sinh K đèn khi K rất lớn.',C.violet);
}
const DS017={
 metric:{key:'tong',label:'Tổng hàng số lẻ'},hook:'Đếm số trước hàng bằng số tam giác, tìm hai đầu và tính tổng K số lẻ liên tiếp trong O(1).',
 concept:[{title:'Số lượng trước hàng K',text:'Các hàng trước có 1,2,…,K−1 số; tổng số đèn trước hàng K là K(K−1)/2. Số lẻ thứ j bằng 2j−1.'},{title:'Tìm số đầu và số cuối',text:'Số đầu là 2×truoc+1 = K(K−1)+1. Hàng có K số, mỗi số hơn 2, nên số cuối bằng dau+2(K−1).'}, {title:'Cộng bằng cách ghép hai đầu',text:'Mỗi cặp đối xứng có cùng tổng dau+cuoi. Vì thế tổng K số bằng K×(dau+cuoi)/2 = K³. Không cần vòng lặp, cả khi K = 10^9.'}],
 strategy:[{title:'Tính số đèn trước hàng',formula:'truoc = K*(K-1)//2',text:'Dùng số nguyên; tích K(K−1) luôn chẵn.'},{title:'Tính hai đầu',formula:'dau = 2*truoc+1; cuoi = dau+2*(K-1)',text:'Đầu hàng là số lẻ kế tiếp. Cuối hàng cách đầu hàng K−1 bước, mỗi bước tăng 2.'},{title:'Tính tổng và in hai dòng',formula:'tong = K*(dau+cuoi)//2',text:'Trung bình hai đầu là K²; tổng chính là K³. In dau rồi tong trên hai dòng.'}],
 python:`K = int(input())
truoc = K*(K-1)//2
dau = 2*truoc+1
cuoi = dau+2*(K-1)
tong = K*(dau+cuoi)//2
print(dau)
print(tong)`,parse(raw){return read(raw,[[1,1e9]])[0];},
 trace(n){const K=BigInt(n),v={K:String(K)},frames=[],add=(line,title,detail,stage)=>frames.push(frame(line,title,detail,v,oddScene(v,K,stage)));
 add(1,'Đọc chỉ số hàng',`K=${K}.`,1);const truoc=K*(K-1n)/2n;v.truoc=String(truoc);add(2,'Đếm tất cả hàng trước',`K(K−1)/2 = ${truoc} đèn.`,2);
 const dau=2n*truoc+1n;v.dau=String(dau);add(3,'Tìm số lẻ đầu hàng',`2×${truoc}+1=${dau}.`,3);
 const cuoi=dau+2n*(K-1n);v.cuoi=String(cuoi);add(4,'Tìm số cuối hàng',`${dau}+2×(${K}−1)=${cuoi}.`,4);
 const tong=K*(dau+cuoi)/2n;v.tong=String(tong);add(5,'Tính tổng chính xác',`${K}×(${dau}+${cuoi})//2 = ${tong}.`,5);add(6,'In dòng thứ nhất',`In số đầu ${dau}.`,5);v.output=v.dau+'\n'+v.tong;add(7,'In dòng thứ hai',`In tổng ${tong}.`,5);return {output:v.output,frames};},
 quiz:[{prompt:'Trước hàng 3 có bao nhiêu đèn?',answer:'3',why:'Hàng 1 có 1, hàng 2 có 2; tổng 3.'},{prompt:'Hàng 3 bắt đầu bằng số nào?',answer:'7',why:'2×3+1=7.'},{prompt:'Tổng các số ở hàng 3 là bao nhiêu?',answer:'27',why:'7+9+11=27=3³.'}],
 mistake:{wrong:'dau = 2*K-1',why:'2K−1 là số lẻ thứ K trong dãy, không phải số đầu của hàng thứ K. K=3 thì 5 thuộc hàng 2.',input:'3',wrongOutput:'5\n21'},
 challenge:test('7','43\n343','Số đầu 7×6+1=43; tổng 7³=343.'),
 tests:[test('3','7\n27','Ví dụ gốc.'),test('4','13\n64','Ví dụ gốc.'),test('1','1\n1','Hàng đầu.'),test('2','3\n8','Hàng hai.'),test('5','21\n125','Bắt đầu hiện đủ 5 đèn.'),test('7','43\n343','Hàng dài, gộp giữa.'),test('10','91\n1000','Số tròn.'),test('100','9901\n1000000','Hàng 100.'),test('1000000','999999000001\n1000000000000000000','Biên subtest 1.'),test('1000000000','999999999000000001\n1000000000000000000000000000','Biên cực đại; JS BigInt chính xác.')]
};

function pendulumScene(v,stage){
 const L=v.L,S=v.S,Tm=v.T;
 let a=shell('THANH QUANG HỌC · HÀNH TRÌNH PHẢN XẠ','Mở thẳng hành trình, chia độ dài L rồi gập lại tọa độ thật.',C.blue);
 a+=chip(24,65,190,'ĐỘ DÀI L',L,C.blue)+chip(225,65,190,'VỊ TRÍ ĐẦU S',S,C.violet)+chip(426,65,190,'THỜI GIAN T',Tm,C.gold);
 a+=r(24,125,592,85,C.paper,C.line,12)+t(40,143,'THANH THẬT: 0 ↔ L',11,C.sub);
 const x=52,w=536,y=174;
 a+=ln(x,y,x+w,y,'#a9c6d2',10)+circle(x,y,8,C.paper,C.blue)+circle(x+w,y,8,C.paper,C.blue)+t(x,y+23,'0',11,C.sub,'middle')+t(x+w,y+23,L,11,C.sub,'end');
 const sx=x+w*S/L;a+=circle(sx,y,6,C.violet)+t(Math.min(x+w-12,Math.max(x+10,sx)),y-11,'S',11,C.violet,'middle');
 if(v.x!==undefined){const xx=x+w*v.x/L;a+=circle(xx,y,10,C.mint,C.teal)+circle(xx,y,4,C.teal);if(v.q%2===0)a+=path(`M ${xx-6} ${y-15} l 11 0 -4 -4 M ${xx+5} ${y-15} l -4 4`,C.teal,1.8);else a+=path(`M ${xx+6} ${y-15} l -11 0 4 -4 M ${xx-5} ${y-15} l 4 4`,C.teal,1.8);}
 a+=r(24,220,286,52,'#e6eef8',C.line,10)+t(36,236,'ĐÃ QUA Q ĐOẠN L',10,C.sub)+t(36,256,v.q??'…',16,C.blue,'start',800)+t(297,256,v.r!==undefined?'dư r = '+v.r:'dư r = …',11,C.violet,'end');
 a+=r(326,220,290,52,C.sand,C.line,10)+t(339,236,'SỐ LẦN CHẠM HAI MỐC',10,C.sub)+t(339,258,'L: '+(v.cham_L??'…'),14,C.gold)+t(604,258,'0: '+(v.cham_0??'…'),14,C.blue,'end');
 return a+strip(v.x!==undefined?'Tọa độ cuối: '+v.x+' · q '+(v.q%2===0?'chẵn, đi phải':'lẻ, đi trái')+'.':v.X!==undefined?'Đường mở thẳng X = '+v.X+'; gộp các đoạn L.' :'Vận tốc 1 đơn vị/giây; không đếm thời điểm xuất phát.',C.blue);
}
const CK123={
 metric:{key:'x',label:'Tọa độ cuối trên thanh'},hook:'Mở thanh ra thành đường đi một chiều, đếm bội lẻ/chẵn của L rồi gập phần dư theo tính chẵn lẻ.',
 concept:[{title:'Mở thẳng thay cho đổi chiều',text:'Tưởng tượng mỗi lần chạm mốc thì đi tiếp trên một bản sao phản chiếu của thanh. Sau T giây, X=S+T trên đường mở thẳng.'},{title:'Các mốc chạm luân phiên',text:'L,3L,5L,… ứng với mốc L; 2L,4L,6L,… ứng với mốc 0. Vì S<L, không có mốc dương nào ở trước xuất phát. Nếu X đúng bội L vẫn đếm lần chạm tại giây T.'},{title:'Gập địa chỉ dư',text:'q=X//L đoạn đầy đủ, r=X%L. q chẵn thì đi sang phải từ 0 nên x=r; q lẻ thì đi sang trái từ L nên x=L−r. Công thức O(1), không chạy từng giây.'}],
 strategy:[{title:'Chia đường mở thẳng',formula:'X=S+T; q=X//L; r=X%L',text:'Gộp các đoạn đã đi đủ L và tìm đoạn dư.'},{title:'Tách lượt chạm',formula:'cham_L=(q+1)//2; cham_0=q//2',text:'Trong q mốc dương, lẻ là mốc L, chẵn là mốc 0.'},{title:'Gập và in ba số',formula:'x=r if q%2==0 else L-r',text:'Lấy tọa độ tùy hướng của đoạn dư, in x, cham_L, cham_0 cùng dòng.'}],
 python:`L,S,T = map(int,input().split())
X = S+T
q = X//L
r = X%L
cham_L = (q+1)//2
cham_0 = q//2
if q%2 == 0:
    x = r
else:
    x = L-r
print(x,cham_L,cham_0)`,
 parse(raw){const [L,S,T]=read(raw,[[1,1e9],[0,1e9-1],[1,1e12]]);if(S>=L)throw Error('Vị trí S phải nhỏ hơn L.');return [L,S,T];},
 trace([L,S,T]){const v={L,S,T},frames=[],add=(n,title,detail,stage)=>frames.push(frame(n,title,detail,v,pendulumScene(v,stage)));
 add(1,'Đọc thanh và vị trí',`L=${L}, S=${S}, T=${T}.`,1);v.X=S+T;add(2,'Mở thẳng hành trình',`${S}+${T}=${v.X}.`,2);v.q=Math.floor(v.X/L);add(3,'Đếm đoạn trọn vẹn',`${v.X}//${L}=${v.q}. Gộp đủ các đoạn, không mô phỏng từng giây.`,3);v.r=v.X%L;add(4,'Lấy phần dư',`${v.X}%${L}=${v.r}.`,4);v.cham_L=Math.floor((v.q+1)/2);add(5,'Đếm bội lẻ',`${v.cham_L} lần chạm L.`,5);v.cham_0=Math.floor(v.q/2);add(6,'Đếm bội chẵn dương',`${v.cham_0} lần chạm 0.`,6);
 add(7,'Xét đoạn chẵn lẻ',`q ${v.q%2===0?'chẵn':'lẻ'}; ${v.q%2===0?'đoạn xuôi từ 0':'đoạn ngược từ L'}.`,7);if(v.q%2===0){v.x=v.r;add(8,'Gập đoạn xuôi',`x=r=${v.x}.`,8);}else{v.x=L-v.r;add(10,'Gập đoạn ngược',`x=L−r=${v.x}.`,8);}
 v.output=[v.x,v.cham_L,v.cham_0].join(' ');add(11,'In ba số',`In ${v.output}.`,8);return {output:v.output,frames};},
 quiz:[{prompt:'Ví dụ 10 3 20: X=S+T bằng bao nhiêu?',answer:'23',why:'3+20=23.'},{prompt:'Chia X cho L được số đoạn trọn vẹn q bằng bao nhiêu?',answer:'2',why:'23//10=2 dư 3.'},{prompt:'Kết quả ba số là gì?',answer:'3 1 1',why:'q chẵn, x=3; một bội lẻ và một bội chẵn dương.'}],
 mistake:{wrong:'X=T (quên S ban đầu)',why:'Mở thẳng phải tính từ vị trí S, không phải 0. Ví dụ L=10,S=4,T=12: X=16 cho x=4, nhưng dùng T cho x=8.',input:'10 4 12',wrongOutput:'8 1 0'},
 challenge:test('10 9 11','0 1 1','Chạm L ở giây 1, chạm 0 ở giây 11. Vẫn tính lần chạm ở giây cuối.'),
 tests:[test('10 3 20','3 1 1','Ví dụ gốc.'),test('10 4 12','4 1 0','Ví dụ gốc.'),test('10 0 1','1 0 0','Xuất phát mốc 0, không tính lần chạm giây 0.'),test('10 0 10','10 1 0','Vừa chạm L ở giây cuối.'),test('10 0 20','0 1 1','Vừa chạm 0 ở giây cuối.'),test('10 9 1','10 1 0','Xuất phát sát mốc L.'),test('10 9 11','0 1 1','Hai lần chạm cuối.'),test('1 0 1','1 1 0','Thanh nhỏ nhất.'),test('1 0 1000000000000','0 500000000000 500000000000','T cực đại, không mô phỏng từng giây.'),test('1000000000 999999999 1000000000000','999999999 500 500','L và T cực đại, S lớn nhất.')]
};
const lessons={TT143,SH139,CS085,DS017,CK123};if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
