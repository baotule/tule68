/* GIẢI MÃ Bảng A · Trang 32 · TG072 / DL004. Motion UI 4+; SVG trạng thái thật, gộp minh bạch. */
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

function weekScene(v){
 let a=shell('CHIẾN DỊCH XANH · THỨ HAI MỖI TUẦN','Quy ước 2 = Thứ Hai, …, 8 = Chủ Nhật; ngày đầu được tính.',C.teal);
 a+=chip(24,65,190,'SỐ NGÀY N',v.N,C.blue)+chip(225,65,190,'THỨ KHỞI ĐỘNG',v.W===8?'CN':'Thứ '+v.W,C.gold)+r(426,65,190,51,C.paper,C.line,10)+t(436,82,'SỐ NGÀY THỨ HAI',10.5,C.sub);
 if(v.dem!==undefined)a+=t(436,104,v.dem,String(v.dem).length>9?16:20,C.teal);
 a+=r(24,124,592,102,C.paper,C.line,12)+t(39,142,'7 NGÀY KỂ TỪ NGÀY KHỞI ĐỘNG',11,C.sub);
 for(let i=0;i<7;i++){const day=(v.W-2+i)%7+2,x=39+i*81,y=154,within=i<v.N,known=!!v.kcReady,mon=known&&day===2&&within,col=!within?C.sub:mon?C.teal:C.blue;a+=r(x,y,75,52,!within?'#edf0f3':mon?C.mint:C.sky,mon?C.teal:C.line,6)+t(x+37.5,y+18,day===8?'CN':'T'+day,17,col,'middle')+t(x+37.5,y+35,'Ngày '+(i+1),10,col,'middle')+t(x+37.5,y+47,within?(mon?'Tổng kết':'Trong đợt'):'Ngoài đợt',8.5,col,'middle');if(mon)a+=circle(x+65,y+8,4,C.teal);}
 a+=r(24,234,592,39,C.paper,C.line,10)+t(39,250,!v.kcReady?'Chưa xác định Thứ Hai đầu tiên.':'Cách ngày đầu '+v.kc+' ngày → mốc '+(v.kc+1),12,C.ink);
 if(v.dem!==undefined&&v.dem>0)a+=t(603,263,'Thứ Hai cuối: ngày '+(v.kc+1+7*(v.dem-1)),11,C.teal,'end');
 return a+strip(v.dem===0?'Đợt đã kết thúc trước Thứ Hai đầu tiên.':v.dem!==undefined?`Mỗi 7 ngày gặp thêm một Thứ Hai; đã gộp ${v.dem} lần.`:'Chỉ vẽ 7 ngày đầu, không duyệt toàn bộ chiến dịch.',C.teal);
}
const TG072={
 metric:{key:'dem',label:'Số ngày Thứ Hai'},hook:'Tìm ngày Thứ Hai đầu tiên, rồi đếm thêm một lần sau mỗi 7 ngày.',
 concept:[{title:'Ngày đầu cũng tính',text:'Nếu W=2 thì ngay ngày 1 đã là Thứ Hai. Nếu W=8 (Chủ Nhật) thì cần thêm 1 ngày.'},{title:'Khoảng cách đầu',text:'Từ W≠2 đến Thứ Hai tới có 9−W ngày. Gọi khoảng cách kc; ngày tổng kết đầu tiên là kc+1.'},{title:'Lặp mỗi tuần',text:'Nếu N≤kc thì chưa có Thứ Hai. Nếu đã tới, còn N−1−kc ngày kể từ lần đầu; cứ đủ 7 lại có thêm một lần.'}],
 strategy:[{title:'Tìm khoảng cách',formula:'kc = 0 nếu W==2, ngược lại 9-W',text:'Dùng đúng quy ước 2…8 của đề.'},{title:'Kiểm thời hạn',formula:'if N <= kc: dem = 0',text:'Ngày kc+1 nằm ngoài chiến dịch.'},{title:'Đếm các tuần đầy',formula:'dem = 1+(N-1-kc)//7',text:'Cộng lần đầu và số khoảng 7 ngày còn lại.'}],
 python:`N,W = map(int,input().split())
kc = 0
if W != 2:
    kc = 9-W
if N <= kc:
    dem = 0
else:
    dem = 1+(N-1-kc)//7
print(dem)`,
 parse(raw){return read(raw,[[1,1e12],[2,8]]);},
 trace([N,W]){const v={N,W},frames=[],add=(line,title,detail)=>frames.push(frame(line,title,detail,v,weekScene(v)));add(1,'Đọc chiến dịch',`${N} ngày, ngày đầu thứ ${W===8?'Chủ Nhật':W}.`);v.kc=0;add(2,'Khởi tạo khoảng cách','Tạm đặt kc=0 (trường hợp bắt đầu Thứ Hai).');if(W!==2){v.kc=9-W;v.kcReady=true;add(4,'Tìm Thứ Hai đầu tiên',`9−${W} = ${v.kc}, ngày đầu tiên cần đếm là ${v.kc+1}.`);}else {v.kcReady=true;add(3,'Bắt đầu đúng Thứ Hai','Giữ kc=0, ngày đầu được tính.');}
 if(N<=v.kc){v.dem=0;add(6,'Chưa đến Thứ Hai',`N=${N} ≤ kc=${v.kc}.`);}else{v.dem=1+Math.floor((N-1-v.kc)/7);add(8,'Đếm số lần trong đoạn',`1+(${N}−1−${v.kc})//7 = ${v.dem}.`);}
 v.output=String(v.dem);add(9,'In kết quả',v.output);return {output:v.output,frames};},
 quiz:[{prompt:'W bằng mấy là Thứ Hai theo đề?',answer:'2',why:'Quy ước từ 2 đến 8.'},{prompt:'Nếu ngày đầu là Thứ Năm (W=5), sau bao nhiêu ngày mới tới Thứ Hai?',answer:'4',why:'9−5=4.'},{prompt:'Sau một Thứ Hai, mấy ngày mới tới Thứ Hai tiếp theo?',answer:'7',why:'Một tuần có 7 ngày.'}],
 mistake:{wrong:'dem = N//7',why:'Bỏ sót phần tuần lẻ có chứa Thứ Hai.',input:'10 8',wrongOutput:'1'},
 challenge:test('1000000000000 2','142857142858','Một nghìn tỷ ngày, không duyệt từng ngày.'),
 tests:[test('10 8','2','Ví dụ gốc.'),test('25 2','4','Ví dụ gốc.'),test('1 2','1','Ngay lần đầu.'),test('1 8','0','Chưa tới Thứ Hai.'),test('6 3','0','Kết thúc một ngày trước lần đầu.'),test('7 3','1','Vừa gặp lần đầu.'),test('7 8','1','Đủ một tuần.'),test('8 2','2','Qua một tuần có lần thứ 2.'),test('1000000000000 2','142857142858','N tối đa.'),test('1000000000000 3','142857142857','N tối đa, thứ khác.')]
};
function norm(raw){if(typeof raw!=='string')throw Error('Cần nhập văn bản.');return raw.replace(/\r\n/g,'\n').replace(/\r/g,'\n').replace(/\n$/,'');}
function ropeScene(v,arr){
 let a=shell('KÉO CO · CHỌN VẠCH CHIA HAI ĐỘI','Hai đội liền nhau, đều không rỗng. So tích tổng sức khỏe.',C.violet);
 a+=r(24,65,190,51,C.paper,C.line,10)+t(34,82,'ĐỘI TRÁI',10.5,C.sub)+r(225,65,190,51,C.paper,C.line,10)+t(235,82,'ĐỘI PHẢI',10.5,C.sub)+r(426,65,190,51,C.paper,C.line,10)+t(436,82,'VẠCH TỐT NHẤT',10.5,C.sub);
 if(v.trai!==undefined)a+=t(34,104,v.trai,String(v.trai).length>9?16:20,C.blue);
 if(v.phai!==undefined)a+=t(235,104,v.phai,String(v.phai).length>9?16:20,C.gold);
 if(v.vi_tri>0)a+=t(436,104,'Sau bạn '+v.vi_tri,16,C.teal);
 a+=r(24,123,592,103,C.paper,C.line,12)+t(39,141,'HÀNG HỌC SINH · TRÁI VÀ PHẢI GIỮ NGUYÊN THỨ TỰ',11,C.sub);
 const n=arr.length,cut=v.i===undefined?0:v.i+1;
 if(v.i===undefined){a+=t(320,183,'Đọc '+n+' chỉ số sức khỏe, chưa đặt vạch.',14,C.sub,'middle');}
 else {const start=Math.max(0,Math.min(n-6,cut-3)),end=Math.min(n,start+6),size=84,x0=44;
  for(let j=start;j<end;j++){const x=x0+(j-start)*size,left=j<cut,col=left?C.blue:C.gold;a+=r(x,154,76,42,left?C.sky:C.sand,col,6)+t(x+38,168,'Bạn '+(j+1),9,col,'middle')+t(x+38,185,arr[j],12,C.ink,'middle');}
  const cutX=x0+(cut-start)*size-4;a+=ln(cutX,148,cutX,201,C.teal,3,'4 3');
  a+=t(39,218,start>0||end<n?'Hiện cửa sổ 6 bạn quanh vạch; các bạn khác gộp.':'Vạch sau bạn '+cut+' chia hai đội không rỗng.',10,C.sub);
 }
 a+=r(24,232,592,42,C.paper,C.line,10)+t(39,246,'TÍCH ĐANG XÉT',9.5,C.sub)+t(39,264,v.tich??'…',String(v.tich??'').length>16?12:15,C.violet)+t(320,246,'TÍCH LỚN NHẤT',9.5,C.sub)+t(320,264,v.lon_nhat??'…',String(v.lon_nhat??'').length>16?12:15,C.teal);
 return a+strip(v.output!==undefined?'Kết quả chính xác: '+v.output:v.i!==undefined?`Đã xét ${v.i+1}/${n-1} vạch. ${v.vi_tri?'Giữ vạch tốt nhất sau bạn '+v.vi_tri+'.':''}`:'Không đảo thứ tự; chỉ dời vạch chia.',C.violet);
}
const DL004={
 metric:{key:'vi_tri',label:'Vạch chia tốt nhất (sau bạn số)'},hook:'Cộng dồn đội trái, suy đội phải từ tổng toàn hàng, so từng tích bằng số nguyên chính xác.',
 concept:[{title:'Chỉ chia ở một vạch',text:'Nếu có N bạn, chỉ có N−1 vạch hợp lệ. Không đảo vị trí, không để đội nào rỗng.'},{title:'Tổng trái và phải',text:'Tính tổng toàn hàng một lần. Mỗi lần dời vạch sang phải, cộng sức khỏe một bạn vào trái; phải = tổng toàn hàng−trái.'},{title:'Tích lớn nhất',text:'Tích hai đội là tiêu chí duy nhất. Nhớ tích lớn nhất và vạch đã gặp đầu tiên khi hòa (đề chỉ yêu cầu tích). Tích có thể vượt 10²¹, dùng số nguyên chính xác.'}],
 strategy:[{title:'Tính tổng',formula:'tong_het = sum(a)',text:'Đọc N và đúng N số dương.'},{title:'Duyệt N−1 vạch',formula:'tong_trai += a[i]; tong_phai=tong_het-tong_trai',text:'Tích bằng hai tổng nhân nhau; luôn có ít nhất một bạn mỗi bên.'},{title:'Giữ tích lớn nhất',formula:'if tich > lon_nhat: ...',text:'Chỉ cập nhật khi tích mới lớn hơn; in đúng giá trị, không in vạch.'}],
 python:`N = int(input())
a = list(map(int,input().split()))
tong_het = sum(a)
tong_trai = 0
lon_nhat = 0
vi_tri = 0
for i in range(N-1):
    tong_trai += a[i]
    tong_phai = tong_het-tong_trai
    tich = tong_trai*tong_phai
    if tich > lon_nhat:
        lon_nhat = tich
        vi_tri = i+1
print(lon_nhat)`,
 parse(raw){const l=norm(raw).split('\n');if(l.length!==2)throw Error('Cần đúng hai dòng.');const N=read(l[0],[[2,100000]])[0],vals=l[1].trim().split(/[ \t]+/);if(vals.length!==N||vals.some(s=>!/^\d+$/.test(s)||Number(s)<1||Number(s)>1000000||!Number.isSafeInteger(Number(s))))throw Error('Cần đúng N số nguyên dương 1…1000000.');return vals.map(Number);},
 trace(arr){const N=arr.length,total=arr.reduce((s,x)=>s+BigInt(x),0n),v={N,tong_het:String(total)},frames=[],add=(line,title,detail)=>frames.push(frame(line,title,detail,v,ropeScene(v,arr)));add(3,'Tổng tất cả sức khỏe',String(total));let left=0n,best=0n,bestAt=0;const stride=N<=12?1:Math.ceil((N-1)/12);
 for(let lo=0;lo<N-1;lo+=stride){const hi=Math.min(N-1,lo+stride);let updates=0,lastUpdate=false;
  for(let i=lo;i<hi;i++){left+=BigInt(arr[i]);const right=total-left,p=left*right;Object.assign(v,{i,trai:String(left),phai:String(right),tich:String(p)});if(stride===1)add(10,'Thử vạch sau bạn '+(i+1),`${left}×${right} = ${p}.`);lastUpdate=p>best;if(lastUpdate){best=p;bestAt=i+1;updates++;}v.lon_nhat=String(best);v.vi_tri=bestAt;if(stride===1)add(lastUpdate?13:11,lastUpdate?'Vạch tốt hơn':'Giữ vạch đang dẫn',`Tích tốt nhất: ${best}, sau bạn ${bestAt}.`);}
  if(stride>1)add(lastUpdate?13:11,`Gộp vạch ${lo+1}–${hi}`,`Xét thật ${hi-lo} vạch; ${updates} lần tăng kỷ lục; vạch tốt nhất hiện sau bạn ${bestAt}, tích ${best}.`);
 }
 v.output=String(best);add(14,'In tích nguyên chính xác',v.output);return {output:v.output,frames};},
 quiz:[{prompt:'N bạn có bao nhiêu vạch chia hợp lệ?',answer:'N-1',why:'Không chia trước bạn đầu hoặc sau bạn cuối.'},{prompt:'Khi chuyển vạch sang phải thêm một bạn, cần cộng vào tổng nào?',answer:'Tổng trái',why:'Bạn vừa chuyển từ đội phải sang trái.'},{prompt:'Nếu hai vạch cùng có tích lớn nhất, đề cần in gì?',answer:'Tích lớn nhất',why:'Không yêu cầu in vị trí vạch.'}],
 mistake:{wrong:'lon_nhat = max(a)',why:'Giá trị lớn nhất một bạn không phải tích tổng hai đội.',input:'4\n2 3 4 1',wrongOutput:'4'},
 challenge:test('4\n1000000 1000000 1000000 1000000','4000000000000','Chia 2 và 2, tổng hai bên 2 triệu.'),
 tests:[test('4\n2 3 4 1','25','Ví dụ gốc.'),test('3\n5 1 6','36','Ví dụ gốc.'),test('2\n1 1','1','Chỉ một vạch.'),test('2\n1000000 1000000','1000000000000','Hai bạn max.'),test('3\n2 2 2','8','Hai vạch hòa.'),test('3\n10 1 1','20','Vạch đầu tốt nhất.'),test('3\n1 1 10','20','Vạch cuối tốt nhất.'),test('5\n1 2 3 4 5','54','Tổng trái 6 và phải9.'),test('4\n1000000 1000000 1000000 1000000','4000000000000','Số lớn.'),test('5\n1 1 1 1 1','6','Hai vạch giữa hòa.')]
};
const lessons={TG072,DL004};if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);})(globalThis);
