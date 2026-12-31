(function(root){
"use strict";
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const t=(x,y,v,size=17,fill="#254c69",anchor="middle",weight=700)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" fill="${fill}" font-weight="${weight}">${esc(v)}</text>`;
const r=(x,y,w,h,fill,stroke="none",rx=13)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>`;
const path=(d,stroke,width=3)=>`<path class="cross-highlight" data-draw="true" pathLength="1" d="${d}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
const bg=(title,subtitle)=>r(0,0,640,320,"#e8f5f7","#a9cedb",22)+r(15,14,610,53,"#d8eaf4","none",15)+t(320,35,title,21,"#1f486e")+t(320,55,subtitle,13,"#446781");
function ints(s){const a=s.trim().split(/\s+/);if(a.some(x=>!/^\d+$/.test(x)))throw Error("Chỉ nhập số nguyên không âm.");const n=a.map(Number);if(n.some(x=>!Number.isSafeInteger(x)))throw Error("Số vượt giới hạn dữ liệu.");return n}
function exact(raw,count){const lines=String(raw).trim().split(/\r?\n/);if(lines.length!==count)throw Error("Cần đúng "+count+" dòng như định dạng đề.");return lines.map(ints)}
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const test=(input,output,why)=>({input,output,why});
const quiz=(prompt,answer,why)=>({prompt,answer:String(answer),why});
function powerSvg(A,B,D,digit,step,before,kq,title){
 let s=bg("Lũy thừa · chỉ giữ chữ số cuối",title)+r(21,79,598,151,"#fff","#a9c9d9",15);
 const cards=[["CUỐI TRƯỚC",before??"—"],["NHÂN CUỐI A",A%10],["CUỐI SAU",digit]];
 cards.forEach((c,i)=>{const x=39+i*190;s+=`<g data-power-slot="${i}" data-value="${c[1]}">`+r(x,96,168,93,i===2?"#e3f5e9":"#e5eff8","#b2ced7",13)+t(x+84,120,c[0],12,"#5b8191")+t(x+84,166,c[1],35,i===2?"#168778":"#2b6883")+"</g>";if(i<2)s+=t(x+179,145,i===0?"×":"→",21,"#719ca5");});
 s+=t(320,216,before===null?"Bắt đầu tích bằng 1":before+" × "+(A%10)+" = "+(before*(A%10))+"; lấy dư 10 được "+digit,16,"#527e8e");
 s+=r(21,244,291,56,"#e4eff8","#b0ccdb",12)+r(328,244,291,56,"#e4f3e8","#aed4be",12)+t(166,262,"SỐ LẦN NHÂN",12,"#5b8293")+t(166,290,step+" / "+B,25,"#2d6a84")+t(473,262,"MẪU D = "+D,12,"#5d867a")+t(473,290,kq??"Chưa so sánh",21,"#198777");
 return s;
}
const CK160={
 metric:{key:"cuoi",label:"Chữ số cuối đang giữ"},
 hook:"Không tính cả số mũ rất lớn. Mỗi lần nhân chỉ giữ phần dư khi chia 10, rồi so chữ số cuối với D.",
 concept:[{title:"Giữ phần hàng đơn vị",text:"Chữ số cuối của một tích chỉ phụ thuộc chữ số cuối của hai thừa số. Ví dụ 12×13 có cuối giống 2×3."},{title:"B lần nhân",text:"A mũ B là tích B thừa số A. B≥1; tích ban đầu bằng 1 trước khi nhân."},{title:"Chỉ cần kết quả YES/NO",text:"Giữ mỗi kết quả trong 0…9. Sau đúng B lần, so với D, không cần biết các chữ số còn lại."}],
 strategy:[{title:"Khởi tạo tích",formula:"cuoi = 1",text:"Trước khi nhân chưa dùng thừa số nào."},{title:"Nhân và lấy dư từng bước",formula:"cuoi = (cuoi * (A % 10)) % 10",text:"Lặp B lần. Giá trị không bao giờ lớn hơn 9 sau mỗi phép lấy dư."},{title:"So với mẫu",formula:"print('YES' if cuoi == D else 'NO')",text:"In đúng một từ viết hoa."}],
 python:`A, B, D = map(int, input().split())
cuoi = 1
for i in range(B):
    cuoi = (cuoi * (A % 10)) % 10
if cuoi == D:
    kq = "YES"
else:
    kq = "NO"
print(kq)`,
 parse(raw){const [a]=exact(raw,1);if(a.length!==3||a[0]>1000||a[1]<1||a[1]>1000||a[2]>9)throw Error("0 ≤ A ≤ 1000; 1 ≤ B ≤ 1000; 0 ≤ D ≤ 9.");return a},
 trace([A,B,D]){let cuoi=1,step=0,before=null,kq=null,frames=[];
  const add=(line,title,detail)=>frames.push(frame(line,title,detail,{A,B,D,i:step===0?"—":step-1,da_nhan:step,cuoi,truoc:before??"—",kq:kq??"—"},powerSvg(A,B,D,cuoi,step,before,kq,title)));
  add(2,"Khởi tạo tích bằng 1","Bắt đầu từ 1; còn "+B+" lần nhân với "+A+".");
  let group=0,start=0;
  for(let q=1;q<=B;q++){step=q;before=cuoi;cuoi=(cuoi*(A%10))%10;
   if(q<=6||q>=B-3||B<=11)add(4,"Nhân lần "+q,before+" × "+(A%10)+" lấy dư 10 được "+cuoi+".");
   else{if(!group)start=q;group++;if(q===B-4)add(4,"Gộp "+group+" lần nhân","Đã nhân và lấy dư thực sự từ lượt "+start+" tới "+q+". Hình biểu diễn phép nhân cuối nhóm; chữ số cuối hiện là "+cuoi+".");}
  }
  kq=cuoi===D?"YES":"NO";add(kq==="YES"?6:8,"Đối chiếu chữ số D","Chữ số cuối "+cuoi+(cuoi===D?" bằng ":" khác ")+D+".");
  add(9,"In kết quả","In "+kq+".");
  return {output:kq,frames};
 },
 quiz:[quiz("2 mũ 3 gồm mấy thừa số 2?",3,"2×2×2 có ba thừa số 2."),quiz("Chữ số tận cùng 2 mũ 3 là gì?",8,"2×2=4, 4×2=8."),quiz("D=8 có đúng không?","YES","Chữ số cuối là 8, trùng D.")],
 mistake:{wrong:"Lấy A×B thay cho A mũ B.",why:"2 mũ 3 là 2×2×2=8, không phải 2×3=6.",input:"2 3 8",wrongOutput:"NO"},
 challenge:{input:"7 1000 1",output:"YES",why:"Chữ số cuối của các lũy thừa 7 lặp 7,9,3,1. 1000 chia hết cho 4, kết thúc ở 1."},
 tests:[test("2 3 8","YES","Ví dụ 1"),test("2 3 4","NO","Ví dụ 2"),test("0 1 0","YES","A bằng 0"),test("0 1000 1","NO","0 mũ dương"),test("1 1000 1","YES","A bằng 1"),test("10 1000 0","YES","A tận cùng 0"),test("9 2 1","YES","9 mũ chẵn"),test("9 3 9","YES","9 mũ lẻ"),test("7 1000 1","YES","B lớn nhất"),test("1000 1000 0","YES","A và B giới hạn")]
};
const letters="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
function shiftSvg(S,K,T,i,kq,q,p,title){
 let s=bg("Mật thư · dịch vòng A–Z",title)+r(21,79,598,188,"#fff","#a9c9d9",15);
 const n=S.length,at=i===null?0:i,begin=Math.max(0,Math.min(at-4,n-10)),end=Math.min(n,begin+10),count=end-begin,w=Math.min(45,465/count),left=608-count*w;
 const rows=[["GỐC",S],["ĐÃ DỊCH",kq.join("")],["MẪU",T]];
 rows.forEach((row,j)=>{const y=99+j*49;s+=t(39,y+26,row[0],13,"#5e8190","start");
  for(let pos=begin;pos<end;pos++){const x=left+(pos-begin)*w,ch=row[1][pos]??"",active=pos===i,match=j===2&&pos<kq.length&&kq[pos]===T[pos],mismatch=j===2&&pos<kq.length&&!match;
   s+=`<g data-shift-row="${j}" data-pos="${pos}" data-letter="${ch}">`+r(x+2,y,w-4,38,match?"#cbeada":mismatch?"#f1d5cf":active?"#f7dca4":"#e6eff5",active?"#d2a366":"#a9cbd5",7)+t(x+w/2,y+25,ch||"—",20,match?"#228875":mismatch?"#ad7164":"#326d83")+"</g>";
  }
 });
 s+=t(39,254,i===null?"Chưa dịch":S[i]+"("+p+") + "+K+" lấy dư 26 → "+letters[q]+"("+q+")",14,"#517e8e","start");
 s+=r(21,277,598,23,"#e2f4e9","#afd2c1",7)+t(320,294,"ĐÃ DỊCH "+kq.length+" / "+n+" CHỮ · K = "+K,15,"#198675");
 return s;
}
const XK131={
 metric:{key:"da_dich",label:"Số ký tự đã dịch"},
 hook:"Dịch từng chữ in hoa tiến K bước, qua Z quay về A; xâu kết quả phải trùng mẫu ở mọi vị trí.",
 concept:[{title:"Vòng 26 chữ cái",text:"Đánh A=0 đến Z=25; dịch tiến K bước là cộng K rồi lấy dư 26."},{title:"Giữ vị trí, chỉ đổi chữ",text:"Mỗi chữ dịch riêng, thứ tự và độ dài xâu không thay đổi. K=0 hoặc K=26 cho lại xâu gốc."},{title:"So sánh trọn xâu",text:"YES chỉ khi mọi vị trí giống mẫu T; nếu có dù chỉ một chữ khác thì NO."}],
 strategy:[{title:"Đọc S, K, T",formula:"S = input(); K = int(input()); T = input()",text:"Hai xâu viết hoa cùng độ dài, K từ 0 đến 26."},{title:"Dịch từng chữ",formula:"p = ord(c)-ord('A'); q = (p+K)%26",text:"Đổi chỉ số 0…25 rồi đổi ngược bằng chr(). Lưu chữ đã dịch vào danh sách."},{title:"Ghép và so",formula:"R = ''.join(kq); print('YES' if R == T else 'NO')",text:"So toàn bộ xâu kết quả với T."}],
 python:`S = input()
K = int(input())
T = input()
kq = []
for c in S:
    p = ord(c) - ord("A")
    q = (p + K) % 26
    kq.append(chr(ord("A") + q))
R = "".join(kq)
if R == T:
    ans = "YES"
else:
    ans = "NO"
print(ans)`,
 parse(raw){const a=String(raw).replace(/\r?\n$/,"").split(/\r?\n/);if(a.length!==3||!/^[A-Z]{1,30}$/.test(a[0])||!/^[A-Z]{1,30}$/.test(a[2])||a[0].length!==a[2].length)throw Error("S và T có 1–30 chữ in hoa, cùng độ dài, đúng ba dòng.");const k=ints(a[1]);if(k.length!==1||k[0]>26)throw Error("K từ 0 đến 26.");return [a[0],k[0],a[2]]},
 trace([S,K,T]){let kq=[],i=null,p=null,q=null,R=null,ans=null,frames=[];
  const add=(line,title,detail)=>frames.push(frame(line,title,detail,{S,K,T,c:i===null?"—":S[i],p:p??"—",q:q??"—",da_dich:kq.length,kq:kq.join(""),R:R??"—",ans:ans??"—"},shiftSvg(S,K,T,i,kq,q,p,title)));
  add(4,"Khởi tạo danh sách","Chuẩn bị dịch "+S.length+" chữ, không đổi thứ tự.");
  let group=0,start=0;
  for(let j=0;j<S.length;j++){i=j;p=S[j].charCodeAt(0)-65;q=(p+K)%26;kq.push(letters[q]);
   if(j<6||j>=S.length-4||S.length<=11)add(8,"Dịch chữ "+(j+1),S[j]+" có chỉ số "+p+", cộng "+K+" lấy dư 26 được "+q+" → "+letters[q]+".");
   else{if(!group)start=j;group++;if(j===S.length-5)add(8,"Gộp "+group+" chữ đã dịch","Đã dịch thật từng chữ từ vị trí "+(start+1)+" đến "+(j+1)+". Hình hiển thị cửa sổ quanh chữ cuối nhóm.");}
  }
  R=kq.join("");add(9,"Ghép xâu sau dịch","Xâu sau dịch là "+R+".");
  ans=R===T?"YES":"NO";add(ans==="YES"?11:13,"So với mẫu",R+(ans==="YES"?" trùng đúng ":" khác ")+T+".");
  add(14,"In kết quả","In "+ans+".");
  return {output:ans,frames};
 },
 quiz:[quiz("Dịch A tiến 1 bước được chữ nào?","B","A=0, +1 thành B."),quiz("Xâu ABC dịch 1 bước thành gì?","BCD","A→B, B→C, C→D."),quiz("So với mẫu BCD, in gì?","YES","Trùng đúng mọi chữ.")],
 mistake:{wrong:"Dịch Z tiến 1 bước thành ký tự sau Z trong mã ASCII.",why:"Vòng chữ cái phải quay từ Z về A; lấy dư 26 trước khi dùng chr().",input:"Z\n1\nA",wrongOutput:"NO"},
 challenge:{input:"ZAZ\n26\nZAZ",output:"YES",why:"26 bước là một vòng trọn, từng chữ quay về đúng vị trí cũ."},
 tests:[test("ABC\n1\nBCD","YES","Ví dụ 1"),test("ABC\n1\nABC","NO","Ví dụ 2"),test("A\n0\nA","YES","K bằng 0"),test("Z\n1\nA","YES","Qua Z"),test("ZAZ\n26\nZAZ","YES","K bằng 26"),test("A\n26\nB","NO","Vòng trọn không đổi"),test("XYZ\n3\nABC","YES","Ba chữ qua cuối vòng"),test("AAAA\n0\nAAAB","NO","Khác đúng một chữ"),test("ZZZZ\n25\nYYYY","YES","Dịch 25 bước"),test("A".repeat(30)+"\n1\n"+"B".repeat(30),"YES","Độ dài lớn nhất")]
};
const weekdayNames=["T2","T3","T4","T5","T6","T7","CN"];
function weekendSvg(D,W,day,thu,dem,title){
 let s=bg("Lịch tháng · đếm ngày cuối tuần",title)+r(21,79,417,221,"#fff","#a9c9d9",15)+r(451,79,168,221,"#fff","#a9c9d9",15);
 for(let j=0;j<7;j++)s+=t(54+j*55,102,weekdayNames[j],13,j>=5?"#b27e40":"#5b8394");
 const offset=W-2;
 for(let n=1;n<=D;n++){
  const ix=offset+n-1,row=Math.floor(ix/7),col=ix%7,wd=col+2,isWeekend=wd===7||wd===8,visited=n<=day,active=n===day,x=28+col*55,y=110+row*28;
  s+=`<g data-day="${n}" data-weekday="${wd}" data-visited="${visited?1:0}" data-weekend="${isWeekend?1:0}">`+r(x+2,y,51,25,visited?isWeekend?"#f6d397":"#cde9df":"#ecf3f6",active?"#bd8955":"#b7ced0",5)+t(x+27.5,y+17,n,14,visited&&isWeekend?"#94692e":"#346d7e")+"</g>";
 }
 s+=t(228,293,"Vàng: ngày cuối tuần đã đếm · xanh: ngày thường đã xét",11,"#5b8392");
 const labels=[["ĐÃ XÉT",day+" / "+D],["THỨ TIẾP THEO",thu===8?"CN":"Thứ "+thu],["CUỐI TUẦN",dem]];
 labels.forEach((v,i)=>{const yy=111+i*70;s+=t(535,yy,v[0],11,"#668793")+t(535,yy+34,v[1],i===2?32:21,i===2?"#b47d38":"#2e6d84")});
 return s;
}
const TG071={
 metric:{key:"dem",label:"Số ngày cuối tuần đã đếm"},
 hook:"Đi lần lượt từng ngày trong tháng; Thứ Bảy là 7, Chủ Nhật là 8, sau Chủ Nhật quay về Thứ Hai 2.",
 concept:[{title:"Mã thứ theo đề 2…8",text:"Thứ Hai là 2; Thứ Bảy là 7; Chủ Nhật là 8. Không dùng mã 0 cho Chủ Nhật."},{title:"Một tuần lặp sau 7 ngày",text:"Sang hôm sau tăng mã thứ thêm 1. Khi vượt 8 thì quay lại 2."},{title:"Cộng đúng hai ngày cuối tuần",text:"Mỗi ngày thứ 7 hoặc 8 tăng đếm một lần. Duyệt đủ D ngày, kể cả ngày đầu và ngày cuối."}],
 strategy:[{title:"Khởi tạo thứ ngày đầu",formula:"thu = W; dem = 0",text:"Ngày mùng 1 có thứ W do đề cho."},{title:"Xét D ngày",formula:"for ngay in range(1, D+1): if thu == 7 or thu == 8: dem += 1",text:"Chỉ đếm Thứ Bảy và Chủ Nhật."},{title:"Chuyển thứ",formula:"thu += 1; if thu == 9: thu = 2",text:"Sau Chủ Nhật quay về Thứ Hai. In tổng dem."}],
 python:`D, W = map(int, input().split())
dem = 0
thu = W
for ngay in range(1, D + 1):
    if thu == 7 or thu == 8:
        dem += 1
    thu += 1
    if thu == 9:
        thu = 2
print(dem)`,
 parse(raw){const [a]=exact(raw,1);if(a.length!==2||a[0]<28||a[0]>31||a[1]<2||a[1]>8)throw Error("D từ 28 đến 31; W từ 2 đến 8.");return a},
 trace([D,W]){let day=0,thu=W,dem=0,used=null,frames=[];
  const add=(line,title,detail)=>frames.push(frame(line,title,detail,{D,W,ngay:day||"—",da_xet:day,thu_da_xet:used??"—",thu,dem},weekendSvg(D,W,day,thu,dem,title)));
  add(3,"Khởi tạo lịch tháng","Có "+D+" ngày; ngày 1 là "+(W===8?"Chủ Nhật":"Thứ "+W)+".");
  let histo=[];for(let q=1;q<=D;q++){const w=thu,weekend=w===7||w===8;if(weekend)dem++;thu++;if(thu===9)thu=2;histo.push({day:q,used:w,thu,dem,weekend});}
  const set=h=>{day=h.day;used=h.used;thu=h.thu;dem=h.dem;};
  let gapStart=null,gapEnd=null;
  const flush=()=>{if(gapStart===null)return;set(gapEnd);add(7,"Gộp "+(gapEnd.day-gapStart.day+1)+" ngày thường","Đã xét thật mọi ngày từ "+gapStart.day+" đến "+gapEnd.day+"; không có Thứ Bảy/Chủ Nhật. Thứ ngày tiếp theo là "+thu+".");gapStart=gapEnd=null;};
  histo.forEach((h,i)=>{if(h.weekend||i<3||i>=histo.length-2){flush();set(h);add(used===8?9:7,"Xét ngày "+day+(h.weekend?" · cuối tuần":""),(used===8?"Chủ Nhật":"Thứ "+used)+(h.weekend?": tăng tổng thành "+dem+".":": không tăng đếm.")+" Chuyển tới thứ "+thu+".");}else{if(gapStart===null)gapStart=h;gapEnd=h;}});
  flush();add(10,"In số ngày cuối tuần","Đã xét đủ "+D+" ngày; có "+dem+" ngày Thứ Bảy hoặc Chủ Nhật.");
  return {output:String(dem),frames};
 },
 quiz:[quiz("Tháng 30 ngày, ngày 1 là Thứ Bảy. Ngày 2 là thứ nào? (mã 2…8)",8,"Thứ Bảy 7 sang Chủ Nhật 8."),quiz("Trong tháng này có mấy ngày Thứ Bảy?",5,"Các ngày 1,8,15,22,29."),quiz("Tổng số ngày cuối tuần?",10,"Thứ Bảy 5 ngày, Chủ Nhật 5 ngày: 10.")],
 mistake:{wrong:"Sau Chủ Nhật 8 chuyển về 1 thay vì 2.",why:"Đề đánh mã Thứ Hai là 2, không có thứ 1. Nếu về 1, chu kỳ sai 8 ngày.",input:"30 7",wrongOutput:"8"},
 challenge:{input:"31 8",output:"9",why:"Có 5 Chủ Nhật (1,8,15,22,29) và 4 Thứ Bảy (7,14,21,28), tổng 9."},
 tests:[test("30 7","10","Ví dụ 1"),test("31 2","8","Ví dụ 2"),test("28 2","8","Đúng bốn tuần"),test("28 8","8","Bốn tuần bắt đầu CN"),test("29 7","9","Thêm Thứ Bảy"),test("29 8","9","Thêm Chủ Nhật"),test("29 3","8","Thêm ngày thường"),test("30 6","9","Thứ Sáu bắt đầu"),test("31 8","9","Chủ Nhật bắt đầu"),test("31 7","10","Thứ Bảy bắt đầu")]
};
const lessons={CK160,XK131,TG071};
if(typeof module==="object"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
