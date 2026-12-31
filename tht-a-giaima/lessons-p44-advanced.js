/* GIẢI MÃ Bảng A · Trang 44 · TG125 / DL152. Motion UI 4+, SVG trạng thái thật. */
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

const leap=y=>y%4===0&&(y%100!==0||y%400===0),prefix=y=>Math.floor(y/4)-Math.floor(y/100)+Math.floor(y/400);
function calendar(v){
 let a=shell('LỊCH SINH NHẬT · NGÀY 29/02','Chỉ năm nhuận có ngày 29 tháng 2. Không đếm lại năm sinh.',C.violet);
 a+=chip(24,65,190,'NĂM SINH Y1',v.Y1,C.blue)+chip(225,65,190,'NĂM CUỐI Y2',v.Y2,C.blue)+r(426,65,190,51,C.paper,C.line,10)+t(436,82,'SỐ SINH NHẬT ĐÚNG NGÀY',10,C.sub);
 if(v.dem!==undefined)a+=t(436,104,v.dem,15,C.violet);
 a+=r(24,123,592,66,C.paper,C.line,9)+t(36,140,'ĐẾM LŨY KẾ TỪ NĂM 1:  BỘI 4 − BỘI 100 + BỘI 400',10,C.sub);
 if(v.L1!==undefined)a+=t(36,162,'L(Y1) = '+v.L1,14,C.blue);
 if(v.L2!==undefined)a+=t(326,162,'L(Y2) = '+v.L2,14,C.blue);
 if(v.dem!==undefined)a+=t(36,181,'Hiệu hai tổng = '+v.dem,12,C.violet);
 const y0=Math.floor(v.Y2/4)*4,years=[y0-4,y0,y0+4,y0+8];a+=r(24,197,592,77,C.paper,C.line,9)+t(36,211,'CÁC BỘI 4 GẦN MỐC Y2',10,C.sub);
 years.forEach((y,i)=>{let x=36+i*145,sel=v.cand===y,col=sel?C.violet:leap(y)?C.teal:C.red;a+=r(x,219,137,46,sel?C.sand:leap(y)?C.mint:'#fae4e6',col,7)+t(x+68.5,235,y,String(y).length>10?11:13,col,'middle')+t(x+68.5,253,(leap(y)?'29/02':'Không nhuận')+(y<=v.Y2?' · ≤ Y2':''),9,col,'middle');});
 return a+strip(v.output!==undefined?'Kết quả: '+v.output:v.cand!==undefined?'Đang xét năm '+v.cand:v.dem!==undefined?'Đã đếm '+v.dem+' lần; tìm năm lớn hơn Y2.':'Đếm theo bội số, không duyệt từng năm.',C.violet);
}
const TG125={
 metric:{key:'dem',label:'Số sinh nhật đúng 29/02'},
 hook:'Sinh nhật 29/02 không có mỗi năm. Đếm theo quy tắc lịch Gregory và tìm mốc tiếp theo.',
 concept:[{title:'Quy tắc năm nhuận',text:'Năm chia hết cho 4 thường nhuận; năm tròn thế kỷ chia hết 100 lại không nhuận, trừ khi chia hết 400. Vì vậy 2000 nhuận nhưng 1900 và 2100 không nhuận.'},{title:'Đếm không cần liệt kê',text:'Từ 1 đến X có X//4 bội của 4. Trừ X//100 rồi cộng lại X//400. Hiệu L(Y2)−L(Y1) không chứa năm sinh và có chứa Y2 nếu nhuận.'},{title:'Mốc gần nhất sau Y2',text:'Bội 4 tiếp theo là (Y2//4+1)*4. Nếu mốc đó là thế kỷ không nhuận, thêm đúng 4 năm. Hai bội 4 liên tiếp không thể đều chia hết 100.'}],
 strategy:[{title:'Đếm đến hai mốc',formula:'L(X)=X//4-X//100+X//400',text:'Tính L1 và L2 riêng.'},{title:'Loại năm sinh',formula:'dem=L2-L1',text:'Số năm nhuận trong (Y1,Y2].'},{title:'Chọn năm sau mốc',formula:'cand=(Y2//4+1)*4',text:'Nếu cand chia hết 100 nhưng không chia hết 400, thêm 4 rồi in dem và cand.'}],
 python:`Y1,Y2 = map(int,input().split())
L1 = Y1//4-Y1//100+Y1//400
L2 = Y2//4-Y2//100+Y2//400
dem = L2-L1
cand = (Y2//4+1)*4
if cand%100 == 0 and cand%400 != 0:
    cand = cand+4
print(dem,cand)`,
 parse(raw){const a=read(raw,[[1900,1e12],[1900,1e12]]);if(a[0]>=a[1]||!leap(a[0]))throw Error('Y1 phải là năm nhuận nhỏ hơn Y2.');return a;},
 trace([Y1,Y2]){const v={Y1,Y2},frames=[],add=(line, title,detail)=>frames.push(frame(line,title,detail,v,calendar(v)));add(1,'Đọc hai mốc',`Y1=${Y1}, Y2=${Y2}; không đếm năm sinh.`);v.L1=prefix(Y1);add(2,'Đếm đến năm sinh',`L(Y1)=${v.L1}.`);v.L2=prefix(Y2);add(3,'Đếm đến năm cuối',`L(Y2)=${v.L2}.`);v.dem=v.L2-v.L1;add(4,'Lấy hiệu',`${v.L2}−${v.L1}=${v.dem}.`);v.cand=(Math.floor(Y2/4)+1)*4;add(5,'Bội 4 tiếp theo',`cand=${v.cand}, lớn hơn Y2.`);const skip=!leap(v.cand);add(6,'Kiểm tra thế kỷ',skip?'Năm này chia hết 100 nhưng không chia hết 400.':'Không phải thế kỷ bị loại.');if(skip){v.cand+=4;add(7,'Tiến thêm 4 năm',`cand=${v.cand}.`);}v.output=v.dem+' '+v.cand;add(8,'In hai kết quả',v.output);return{output:v.output,frames};},
 quiz:[{prompt:'Năm 2200 có ngày 29/02 không?',answer:'Không',why:'2200 chia hết 100 nhưng không chia hết 400.'},{prompt:'Vì sao không cộng cả năm Y1?',answer:'Đề đếm sau năm sinh',why:'Khoảng (Y1,Y2] loại đầu trái.'},{prompt:'Có thể tìm năm kế tiếp bằng Y2+4 trong mọi trường hợp không?',answer:'Không',why:'Y2 có thể chưa chia hết 4 và thế kỷ có ngoại lệ.'}],
 mistake:{wrong:'dem = Y2//4-Y1//4',why:'Quên loại các năm thế kỷ không nhuận.',input:'2096 2100',wrongOutput:'1 2104'},
 challenge:test('2396 2401','1 2404','Thế kỷ chia hết 400 vẫn nhuận.'),
 tests:[test('2000 2024','6 2028','Ví dụ gốc.'),test('2092 2100','1 2104','Ví dụ gốc.'),test('1904 1905','0 1908','Chưa có sinh nhật tiếp.'),test('1996 2000','1 2004','2000 nhuận.'),test('2096 2099','0 2104','Bỏ năm 2100.'),test('2096 2100','0 2104','Y2 là thế kỷ không nhuận.'),test('2096 2104','1 2108','Đi qua khoảng trống 8 năm.'),test('2396 2399','0 2400','2400 vẫn nhuận.'),test('999999999996 1000000000000','1 1000000000004','Vượt trần Y2 khi tìm năm kế tiếp.'),test('1904 1000000000000',String(prefix(1e12)-prefix(1904))+' 1000000000004','Khoảng năm cực lớn.')]
};
function blocks(v){
 let a=shell('THƯ VIỆN · LẬT KHỐI BA','Giữ nguyên vị trí của khối; chỉ đảo thứ tự bên trong.',C.blue);
 a+=chip(24,65,190,'ĐỘ DÀI N',v.N,C.blue)+(v.K===undefined?r(225,65,190,51,C.paper,C.line,10)+t(235,82,'VỊ TRÍ K',10,C.sub):chip(225,65,190,'VỊ TRÍ K',v.K,C.gold))+r(426,65,190,51,C.paper,C.line,10)+t(436,82,'GIÁ TRỊ TẠI K',10,C.sub);
 if(v.kq!==undefined)a+=t(436,104,v.kq,20,C.teal);
 a+=r(24,123,592,150,C.paper,C.line,10)+t(36,141,'KHỐI CHỨA VỊ TRÍ K',10,C.sub);
 if(v.L===undefined){a+=t(320,199,'Chờ xác định khối chứa ô K.',14,C.sub,'middle');}
 else {
 const R=v.R===undefined?Math.min(v.L+2,v.N):v.R,n=R-v.L+1,w=106,x0=320-n*(w+12)/2;
 a+=t(36,163,'Khối '+v.L+'…'+R+(v.R===undefined?' (minh họa)':''),12,C.blue);
 for(let i=0;i<n;i++){let x=x0+i*(w+12),pos=v.L+i,col=pos===v.K?C.gold:C.blue;a+=r(x,172,w,31,pos===v.K?C.sand:C.sky,col,6)+t(x+w/2,186,'Vị trí '+pos,10,col,'middle')+t(x+w/2,199,pos,12,C.ink,'middle');if(v.R!==undefined){let tx=x0+(n-1-i)*(w+12);a+=path('M '+(x+w/2)+' 203 Q '+(x+w/2)+' 220 '+(tx+w/2)+' 230',C.teal,1.5);}}
 if(v.R!==undefined)for(let i=0;i<n;i++){let x=x0+i*(w+12),pos=v.L+i,col=pos===v.K?C.gold:C.teal;a+=r(x,230,w,31,pos===v.K?C.sand:C.mint,col,6)+t(x+w/2,244,'Vị trí '+pos,10,col,'middle')+t(x+w/2,257,R-i,12,C.ink,'middle');}
 }
 return a+strip(v.kq!==undefined?'Giá trị ở ô '+v.K+' sau lật: '+v.kq:v.R!==undefined?'Đảo đầu ↔ cuối trong khối '+v.L+'…'+v.R:v.L!==undefined?'Đã tìm đầu khối; xác định cuối khối.':'Không cần dựng cả dãy khi chỉ hỏi một ô.',C.blue);
}
const DL152={
 metric:{key:'kq',label:'Giá trị sau lật ở vị trí K'},hook:'Khoanh đúng khối ba chứa vị trí hỏi, rồi soi gương bên trong khối.',
 concept:[{title:'Mỗi khối có tối đa ba ô',text:'Khối 1…3, 4…6, 7…9…; nếu dãy kết thúc sớm thì đảo cả khối cuối ngắn.'},{title:'Vị trí bắt đầu',text:'K−1 đổi vị trí về mốc 0. Chia nguyên cho 3, nhân 3 rồi cộng 1 để tìm đầu khối L.'},{title:'Soi gương trong khối',text:'Cuối khối R=min(L+2,N). Ô K cách đầu khối K−L bước, sau đảo nhận giá trị cách cuối khối đúng K−L bước, tức R−(K−L).'}],
 strategy:[{title:'Tìm đầu khối',formula:'L=(K-1)//3*3+1',text:'Không nhầm K=3 thuộc khối 1…3.'},{title:'Tìm cuối khối',formula:'R=min(L+2,N)',text:'Giới hạn bằng N nếu khối cuối thiếu.'},{title:'Đảo vị trí',formula:'kq=R-(K-L)',text:'In giá trị duy nhất, không in cả dãy.'}],
 python:`N = int(input())
K = int(input())
L = (K-1)//3*3+1
R = min(L+2,N)
kq = R-(K-L)
print(kq)`,
 parse(raw){if(typeof raw!=='string')throw Error('Cần văn bản.');const a=raw.replace(/\r\n/g,'\n').replace(/\r/g,'\n').replace(/\n$/,'').split('\n');if(a.length!==2)throw Error('Cần hai dòng.');const N=read(a[0],[[1,2000]])[0],K=read(a[1],[[1,N]])[0];return[N,K];},
 trace([N,K]){const v={N},frames=[],add=(line,title,detail)=>frames.push(frame(line,title,detail,v,blocks(v)));add(1,'Đọc độ dài',`N=${N}.`);v.K=K;add(2,'Đọc ô cần tìm',`K=${K}.`);v.L=Math.floor((K-1)/3)*3+1;add(3,'Đầu khối',`L=${v.L}.`);v.R=Math.min(v.L+2,N);add(4,'Cuối khối',`R=${v.R}.`);v.kq=v.R-(K-v.L);add(5,'Soi gương trong khối',`${v.R}−(${K}−${v.L})=${v.kq}.`);v.output=String(v.kq);add(6,'In giá trị tại K',v.output);return{output:v.output,frames};},
 quiz:[{prompt:'Vị trí 12 thuộc khối nào?',answer:'10…12',why:'(12−1)//3=3, đầu khối 3×3+1=10.'},{prompt:'Khối cuối có một ô thì có đổi giá trị không?',answer:'Không',why:'Đảo một ô vẫn là chính nó.'},{prompt:'Phần tử giữa khối đủ ba có chuyển sang ô khác không?',answer:'Không',why:'Cách hai đầu bằng nhau.'}],
 mistake:{wrong:'R = L+2',why:'Khối cuối ngắn bị tính cả ô không tồn tại.',input:'5\n4',wrongOutput:'6'},
 challenge:test('1999\n1999','1999','Khối cuối chỉ một ô.'),
 tests:[test('8\n1','3','Ví dụ gốc.'),test('8\n2','2','Ví dụ gốc.'),test('1\n1','1','Một ô.'),test('2\n1','2','Khối hai ô.'),test('3\n3','1','Cuối khối đủ.'),test('4\n4','4','Khối cuối một ô.'),test('5\n4','5','Khối cuối hai ô.'),test('8\n8','7','Đảo khối cuối ngắn.'),test('2000\n1999','2000','N tối đa, đầu khối cuối.'),test('2000\n2000','1999','N tối đa, cuối khối.')]
};
const lessons={TG125,DL152};if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);})(globalThis);
