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
function binarySvg(S,i,before,val,dem1,dem0,title){
 let s=bg("Bảng tín hiệu · nhị phân sang thập phân",title)+r(21,79,598,124,"#fff","#a9c9d9",15);
 let at=i===null?0:i,start=Math.max(0,Math.min(at-5,S.length-12)),end=Math.min(S.length,start+12),n=end-start,w=Math.min(44,542/n),left=320-n*w/2;
 s+=t(37,101,"MÃ NHỊ PHÂN · "+S.length+" BIT",13,"#5a8191","start");
 for(let j=start;j<end;j++){const x=left+(j-start)*w,ch=S[j],used=i!==null&&j<=i,cur=j===i;
  s+=`<g data-bit-index="${j}" data-bit="${ch}" data-read="${used?1:0}">`+r(x+2,112,w-4,54,used?ch==="1"?"#bfebd8":"#e1e9f0":"#edf3f6",cur?"#d4a15b":"#adcbd1",8)+`<circle cx="${x+w/2}" cy="125" r="5" fill="${used&&ch==="1"?"#38ae8d":"#a6bec8"}"/>`+t(x+w/2,151,ch,23,"#326e82")+t(x+w/2,183,j+1,11,"#678694")+"</g>";
 }
 s+=t(37,196,i===null?"Chưa đọc bit nào":before+" × 2 + "+S[i]+" = "+val,14,"#517d90","start");
 const rows=[["THẬP PHÂN",val,"#e4eff9"],["BIT 1",dem1,"#e1f5e9"],["BIT 0",dem0,"#e8edf5"]];
 rows.forEach((v,i)=>{const x=21+i*201;s+=r(x,218,194,81,v[2],"#b1ced6",13)+t(x+97,239,v[0],12,"#5a8290")+t(x+97,278,v[1],String(v[1]).length>8?20:29,i===1?"#168778":"#2c6c85");});
 return s;
}
const CS105={
 metric:{key:"val",label:"Giá trị thập phân đang tính"},
 hook:"Đọc từng bit từ trái sang phải, nhân giá trị đã có với 2 rồi cộng bit mới; đếm bit 1, bit 0 song song.",
 concept:[{title:"Mỗi bit là 0 hoặc 1",text:"Hệ nhị phân dùng hai ký tự. Khi thêm một bit vào cuối, giá trị cũ dịch sang trái một vị trí, nghĩa là nhân 2."},{title:"Cộng bit mới",text:"Nếu bit mới bằng 1 thì cộng 1, nếu bằng 0 thì cộng 0. Ví dụ 101: từ 1 → 2 → 5."},{title:"Đếm riêng hai loại bit",text:"Đọc bit 1 thì tăng dem1, đọc bit 0 tăng dem0. Tổng hai bộ đếm bằng số bit đã đọc."}],
 strategy:[{title:"Khởi tạo ba biến",formula:"val = 0; dem1 = 0; dem0 = 0",text:"Chưa đọc ký tự nào."},{title:"Cập nhật giá trị",formula:"val = val * 2 + int(ch)",text:"Nhân giá trị tiền tố với 2 rồi thêm bit hiện tại."},{title:"Đếm và in",formula:"if ch == '1': dem1 += 1; else: dem0 += 1",text:"Sau khi đọc hết, in val dem1 dem0 cách nhau bởi dấu cách."}],
 python:`S = input()
val = 0
dem1 = 0
dem0 = 0
for ch in S:
    val = val * 2 + int(ch)
    if ch == "1":
        dem1 += 1
    else:
        dem0 += 1
print(val, dem1, dem0)`,
 parse(raw){const S=String(raw).replace(/\r?\n$/,"");if(S.length<1||S.length>30||S[0]!=="1"||/[^01]/.test(S))throw Error("Một dòng 1–30 bit 0/1, bắt đầu bằng 1.");return S},
 trace(S){let val=0,dem1=0,dem0=0,i=null,before=null,frames=[];
  const add=(line,title,detail)=>frames.push(frame(line,title,detail,{S,ch:i===null?"—":S[i],da_doc:i===null?0:i+1,val,dem1,dem0,gia_tri_cu:before??"—"},binarySvg(S,i,before,val,dem1,dem0,title)));
  add(4,"Khởi tạo bộ đếm","Giá trị và hai bộ đếm đều bằng 0.");
  let group=0,start=0,old=0;
  for(let j=0;j<S.length;j++){i=j;before=val;val=val*2+Number(S[j]);if(S[j]==="1")dem1++;else dem0++;
   if(j<6||j>=S.length-4||S.length<=11)add(S[j]==="1"?8:10,"Đọc bit "+(j+1),before+"×2 + "+S[j]+" = "+val+". Đếm "+dem1+" bit 1, "+dem0+" bit 0.");
   else{if(!group){start=j;old=before}group++;if(j===S.length-5)add(S[j]==="1"?8:10,"Gộp "+group+" bit","Đã thực sự đọc bit "+(start+1)+" tới "+(j+1)+", giá trị đổi từ "+old+" thành "+val+". Hình hiện cửa sổ quanh bit cuối nhóm.");}
  }
  add(11,"In ba kết quả","Giá trị "+val+", bit 1: "+dem1+", bit 0: "+dem0+".");
  return {output:val+" "+dem1+" "+dem0,frames};
 },
 quiz:[quiz("Đọc bit 1 đầu của 10110, val bằng bao nhiêu?",1,"0×2+1=1."),quiz("Đọc tiếp bit 0 thì val bằng bao nhiêu?",2,"1×2+0=2."),quiz("In ba giá trị cho 10110?","22 3 2","Giá trị 22, ba bit 1, hai bit 0.")],
 mistake:{wrong:"Cộng các bit mà không nhân giá trị cũ với 2.",why:"10110 có ba bit 1 nhưng giá trị thập phân là 22, không phải 3.",input:"10110",wrongOutput:"3 3 2"},
 challenge:{input:"100101",output:"37 3 3",why:"32+4+1=37; có 3 bit 1 và 3 bit 0."},
 tests:[test("10110","22 3 2","Ví dụ 1"),test("1111","15 4 0","Ví dụ 2"),test("1","1 1 0","Một bit"),test("10","2 1 1","Một bit 0"),test("11","3 2 0","Hai bit 1"),test("100","4 1 2","Hai bit 0"),test("100101","37 3 3","Xen kẽ"),test("101010","42 3 3","Xen kẽ đều"),test("1"+"0".repeat(29),"536870912 1 29","30 bit, giá trị 2^29"),test("1".repeat(30),"1073741823 30 0","30 bit lớn nhất")]
};
function squareSvg(N,a,b,kq,title){
 let s=bg("Hiệu hai số chính phương dương",title)+r(21,79,598,145,"#fff","#a9c9d9",15);
 if(a!==null&&b!==null){
  const scale=94/a,sa=94,sb=b*scale;
  s+=`<g data-square-a="${a}" data-square-b="${b}" data-area-a="${a*a}" data-area-b="${b*b}">`+r(109,93,sa,sa,"#b5dfce","#75b6a2",0)+t(156,88,"a = "+a,12,"#4d8190")+t(156,210,a+"² = "+(a*a),16,"#267b76");
  s+=r(430-sb/2,93+(94-sb)/2,sb,sb,"#f1d2a0","#caaa70",0)+t(430,88,"b = "+b,12,"#65818b")+t(430,210,b+"² = "+(b*b),16,"#a37538")+t(320,153,"−",32,"#7d9ca4")+"</g>";
 }else{
  s+=t(320,125,"a² − b² = (a−b)(a+b)",25,"#2b6d84")+t(320,161,N%2?"N là số lẻ":"N là số chẵn",18,"#4e7f90")+t(320,197,kq==="NO"?"Không có cặp a>b≥1":"Chưa chọn cặp cạnh",15,"#728997");
 }
 s+=r(21,238,396,62,"#e3eef8","#b3cbd9",13)+r(432,238,187,62,"#e3f4e9","#add4c0",13)+t(219,258,"HIỆU DIỆN TÍCH",12,"#567f92")+t(219,289,a===null?"N = "+N:(a*a)+" − "+(b*b)+" = "+N,Math.min(25,(a!==null&&String(a*a).length>8)?19:25),"#2b6a83")+t(525,258,"KIỂM TRA",12,"#588779")+t(525,289,kq??"—",25,kq==="NO"?"#b17b48":"#168779");
 return s;
}
const DS085={
 metric:{key:"a",label:"Cạnh a tìm được"},
 hook:"Biến hiệu hai bình phương thành tích hai thừa số cùng tính chẵn lẻ; tìm cặp cạnh dương hoặc kết luận không có.",
 concept:[{title:"Hiệu hai bình phương",text:"a²−b²=(a−b)(a+b). Vì a>b≥1, hai thừa số dương, khác nhau và cùng chẵn hoặc cùng lẻ."},{title:"N lẻ từ 3 trở lên",text:"Chọn hai thừa số 1 và N. Khi đó a=(N+1)//2, b=(N−1)//2; b≥1 nếu N≥3."},{title:"N chẵn phải chia hết cho 4",text:"Nếu tích hai thừa số cùng chẵn thì chia hết cho 4. Với N≥8 chia hết cho 4, chọn 2 và N/2, được a=N//4+1, b=N//4−1. N=1,4 không có b dương."}],
 strategy:[{title:"Kiểm số lẻ đủ lớn",formula:"if N % 2 == 1 and N >= 3:",text:"Lập cặp a,b từ thừa số 1,N."},{title:"Kiểm bội của 4 đủ lớn",formula:"elif N % 4 == 0 and N >= 8:",text:"Lập cặp a=N//4+1, b=N//4−1."},{title:"In đúng kết luận",formula:"print('YES') hoặc print('NO')",text:"Các trường hợp khác không thể có hai thừa số cùng chẵn lẻ và khác nhau thỏa N."}],
 python:`N = int(input())
if N % 2 == 1 and N >= 3:
    a = (N + 1) // 2
    b = (N - 1) // 2
    kq = "YES"
elif N % 4 == 0 and N >= 8:
    a = N // 4 + 1
    b = N // 4 - 1
    kq = "YES"
else:
    kq = "NO"
print(kq)`,
 parse(raw){const [v]=exact(raw,1);if(v.length!==1||v[0]<1||v[0]>1000000)throw Error("N nguyên dương từ 1 đến 1.000.000.");return v[0]},
 trace(N){let a=null,b=null,kq=null,frames=[];
  const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N,a:a??"—",b:b??"—",kq:kq??"—"},squareSvg(N,a,b,kq,title)));
  add(1,"Đọc số N","Cần kiểm tồn tại a>b≥1 với a²−b²="+N+".");
  add(2,"Kiểm số lẻ",N%2===1&&N>=3?"N lẻ và ít nhất 3: có thể chọn 1 và N.":"Không đạt điều kiện lẻ từ 3.");
  if(N%2===1&&N>=3){a=(N+1)/2;b=(N-1)/2;add(4,"Lập cặp cạnh dương","a="+a+", b="+b+", hiệu bình phương = "+(a*a-b*b)+".");kq="YES";add(5,"Có nghiệm","a>b≥1 nên kết luận YES.");}
  else{
   add(6,"Kiểm bội của 4",N%4===0&&N>=8?"N chia hết cho 4 và ít nhất 8.":"Không đạt điều kiện bội 4 từ 8.");
   if(N%4===0&&N>=8){a=N/4+1;b=N/4-1;add(8,"Lập cặp cạnh dương","a="+a+", b="+b+", hiệu bình phương = "+(a*a-b*b)+".");kq="YES";add(9,"Có nghiệm","Cả hai cạnh dương và khác nhau.");}
   else{kq="NO";add(11,"Không tồn tại cặp hợp lệ","N không thuộc hai trường hợp có nghiệm, hoặc cần b=0 nên bị loại.");}
  }
  add(12,"In kết quả","In "+kq+".");
  return {output:kq,frames};
 },
 quiz:[quiz("12 có chia hết cho 4 không? (YES/NO)","YES","12=4×3 và 12≥8."),quiz("Chọn a=12//4+1 thì a bằng mấy?",4,"3+1=4."),quiz("4²−2²=12, in gì?","YES","Hai cạnh 4 và 2 dương, khác nhau, hiệu 12.")],
 mistake:{wrong:"Mọi số chia hết cho 4 đều có nghiệm.",why:"N=4 chỉ có 2²−0²=4, nhưng b phải dương.",input:"4",wrongOutput:"YES"},
 challenge:{input:"999999",output:"YES",why:"N lẻ và ≥3; a=500000, b=499999. Hiệu (a−b)(a+b)=1×999999."},
 tests:[test("12","YES","Ví dụ 1"),test("4","NO","Ví dụ 2"),test("1","NO","b phải dương"),test("2","NO","Chẵn không chia 4"),test("3","YES","Lẻ nhỏ nhất có nghiệm"),test("6","NO","Chẵn không chia 4"),test("8","YES","Bội 4 nhỏ nhất có nghiệm"),test("9","YES","Số lẻ chính phương"),test("999999","YES","N lẻ gần giới hạn"),test("1000000","YES","Bội 4 lớn nhất")]
};
function lightSvg(A,R1,B,R2,x,y,g,k,tt,ans,title,finalized){
 let s=bg("Hai đèn lệch pha · tìm thời điểm cùng bật",title)+r(21,79,598,150,"#fff","#a9c9d9",15);
 if(tt===null){
  s+=t(320,111,"Chu kỳ A = "+A+" · B = "+B,20,"#346d83")+t(320,151,"Euclid: x = "+x+", y = "+y,22,"#286f84")+t(320,190,g===null?"Tìm ước chung lớn nhất":("g = "+g+" · |R1−R2| = "+Math.abs(R1-R2)),17,"#527e90");
 }else{
  const arr=[{period:A,phase:R1,res:tt%A},{period:B,phase:R2,res:tt%B}];
  s+=t(320,101,"THỬ t = "+tt+" GIÂY",15,"#457f91");
  arr.forEach((v,j)=>{const cx=166+j*308,on=v.res===v.phase;
   s+=`<g data-light="${j+1}" data-time="${tt}" data-rem="${v.res}" data-on="${on?1:0}">`+r(cx-108,113,216,103,on?"#e3f5e5":"#eef2f5",on?"#8fc7ab":"#c2d3da",13)+`<circle cx="${cx}" cy="143" r="21" fill="${on?"#f4d36f":"#d2dfe4"}" stroke="${on?"#d0ab4d":"#a9c1cb"}" stroke-width="2"/>`;
   if(on)s+=path(`M${cx} 116v-4 M${cx-28} 143h-4 M${cx+28} 143h4`,"#d9b75b",2);
   s+=t(cx,180,"t % "+v.period+" = "+v.res,17,on?"#1c8776":"#547e90")+t(cx,201,"Pha yêu cầu "+v.phase+" · "+(on?"BẬT":"TẮT"),12,"#638490")+"</g>";
  });
 }
 s+=r(21,243,291,57,"#e4eff8","#afd0d9",13)+r(328,243,291,57,"#e3f4e9","#afd2c0",13)+t(166,261,"ỨNG VIÊN ĐÃ THỬ",12,"#588294")+t(166,289,k===null?0:k+1,24,"#2b6b84")+t(473,261,"ĐÁP ÁN",12,"#578779")+t(473,289,finalized?ans:"—",23,"#168778");
 return s;
}
const CK101={
 metric:{key:"so_da_thu",label:"Số ứng viên đã thử"},
 hook:"Hai đèn bật theo hai chu kỳ lệch pha; kiểm có thể gặp nhau, rồi xét các mốc bật của đèn 1 theo thứ tự tăng.",
 concept:[{title:"Mỗi đèn có các mốc bật riêng",text:"Đèn 1 bật tại t=R1+kA với k≥0; đèn 2 bật khi t%B=R2. Chỉ cần xét những mốc đèn 1 bật."},{title:"Ước chung lớn nhất quyết định có nghiệm",text:"Nếu hai đèn gặp nhau, R1−R2 là hiệu của bội A và bội B, nên phải chia hết cho g=UCLN(A,B). Nếu không thì không thể gặp."},{title:"Chỉ cần thử B/g mốc",text:"Thêm A mỗi lần làm số dư modulo B lặp lại sau đúng B/g bước. Trong B/g ứng viên, các số dư ở lớp R1 mod g xuất hiện đủ; nếu pha R2 cùng lớp thì sẽ gặp một lần. Duyệt tăng bảo đảm thời điểm đầu tiên."}],
 strategy:[{title:"Tìm UCLN",formula:"while y > 0: x, y = y, x % y",text:"Bắt đầu x=A,y=B. Khi y=0, x là UCLN g."},{title:"Loại vô nghiệm",formula:"if abs(R1-R2) % g == 0:",text:"Chỉ tìm ứng viên khi hai pha có cùng dư modulo g."},{title:"Tìm mốc đầu tiên",formula:"for k in range(B//g): t = R1 + k*A; if t%B == R2: ...",text:"Duyệt tăng k, gặp mốc đúng thì dừng ngay. Nếu không có nghiệm in KHONG."}],
 python:`A, R1, B, R2 = map(int, input().split())
x, y = A, B
while y > 0:
    x, y = y, x % y
g = x
ans = "KHONG"
if abs(R1 - R2) % g == 0:
    for k in range(B // g):
        t = R1 + k * A
        if t % B == R2:
            ans = t
            break
print(ans)`,
 parse(raw){const [v]=exact(raw,1);if(v.length!==4)throw Error("Một dòng gồm A R1 B R2.");const [A,R1,B,R2]=v;if(A<1||A>10000||B<1||B>10000||R1>=A||R2>=B)throw Error("1 ≤ A,B ≤ 10.000; 0 ≤ R1 < A; 0 ≤ R2 < B.");return v},
 trace([A,R1,B,R2]){let x=A,y=B,g=null,k=null,tt=null,ans=null,finalized=false,frames=[];
  const add=(line,title,detail)=>frames.push(frame(line,title,detail,{A,R1,B,R2,x,y,g:g??"—",k:k??"—",t:tt??"—",so_da_thu:k===null?0:k+1,ans:ans??"—"},lightSvg(A,R1,B,R2,x,y,g,k,tt,ans,title,finalized)));
  add(2,"Khởi tạo Euclid","Tìm UCLN của "+A+" và "+B+".");
  while(y>0){const oldX=x,oldY=y;x=oldY;y=oldX%oldY;add(4,"Chia lấy dư",oldX+" % "+oldY+" = "+y+", cặp mới "+x+", "+y+".");}
  g=x;add(5,"Tìm được UCLN","g="+g+". Hiệu pha tuyệt đối "+Math.abs(R1-R2)+".");
  ans="KHONG";
  if(Math.abs(R1-R2)%g!==0){finalized=true;add(7,"Hai pha không thể gặp nhau","Hiệu pha không chia hết cho "+g+", nên không có nghiệm.");}
  else{
   add(7,"Có thể có mốc cùng bật","Hiệu pha chia hết cho "+g+". Kiểm tối đa "+(B/g)+" ứng viên t tăng dần.");
   const histo=[];for(let j=0;j<B/g;j++){const v=R1+j*A,hit=v%B===R2;histo.push({k:j,t:v,hit});if(hit)break;}
   histo.forEach((h,i)=>{k=h.k;tt=h.t;const len=histo.length;if(h.hit){ans=tt;finalized=true;}
    if(i<6||i>=len-4||len<=11)add(h.hit?11:10,h.hit?"Hai đèn cùng bật":"Thử ứng viên "+(k+1),tt+" % "+B+" = "+(tt%B)+(h.hit?" đúng pha R2. Đây là mốc đầu tiên.":" khác pha R2, tiếp tục."));
    else if(i===len-5){const start=histo[6];add(10,"Gộp "+(k-start.k+1)+" ứng viên","Đã thực sự xét từ t="+start.t+" đến t="+tt+"; chưa có mốc cùng bật. Hình hiện ứng viên cuối nhóm.");}
   });
  }
  finalized=true;add(13,"In kết quả","In "+ans+".");
  return {output:String(ans),frames};
 },
 quiz:[quiz("Đèn 1 pha 2, chu kỳ 6: ba mốc đầu là gì?","2 8 14","2, 2+6=8, 8+6=14."),quiz("14 % 8 bằng bao nhiêu?",6,"14 chia 8 dư 6."),quiz("Thời điểm đầu tiên hai đèn cùng bật?",14,"2,8 chưa đúng pha 6 của đèn 2; 14 đúng.")],
 mistake:{wrong:"Chỉ lấy bội chung nhỏ nhất của A và B, bỏ qua pha lệch.",why:"BCNN 6 và 8 là 24, nhưng 24%6=0 và 24%8=0, không đúng pha 2 và 6. Cần tìm mốc lệch pha nhỏ nhất.",input:"6 2 8 6",wrongOutput:"24"},
 challenge:{input:"9999 9998 10000 9999",output:"99989999",why:"t=9998+9999k; modulo 10000 là 9998−k. Để bằng 9999 cần k=9999, t=99989999."},
 tests:[test("6 2 8 6","14","Ví dụ 1"),test("6 1 4 2","KHONG","Ví dụ 2"),test("1 0 1 0","0","Chu kỳ 1, gặp ngay 0"),test("6 0 8 0","0","Cùng pha 0"),test("5 1 5 2","KHONG","Chu kỳ bằng nhau, lệch pha"),test("5 2 5 2","2","Chu kỳ bằng nhau, cùng pha"),test("3 2 4 1","5","Chu kỳ nguyên tố cùng nhau"),test("4 1 6 3","9","Có nghiệm với g>1"),test("10000 0 10000 9999","KHONG","Giới hạn và vô nghiệm"),test("9999 9998 10000 9999","99989999","Mốc gần giới hạn")]
};
const lessons={CS105,DS085,CK101};
if(typeof module==="object"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
