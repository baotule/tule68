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
function awardSvg(A,B,C,D,tong,flags,kq,title){
 let s=bg("Phiếu tiêu chí giả định · kiểm đồng thời",title)+r(21,79,598,163,"#fff","#a9c9d9",15);
 const specs=[["TOÁN ≥ 9",A],["TIẾNG VIỆT ≥ 9",B],["TIN HỌC ≥ 9",C],["TỔNG ≥ 28",tong],["NGHỈ ≤ 2",D]];
 specs.forEach((v,i)=>{const x=30+i*117,flag=flags[i],color=flag===null?"#e7eff5":flag?"#d8f1e2":"#f3d7d1";
  s+=`<g data-criterion="${i}" data-value="${v[1]??""}" data-pass="${flag===null?"":flag?1:0}">`+r(x,95,110,125,color,flag===null?"#b4ccd6":flag?"#9ecdb8":"#d1a098",11)+t(x+55,115,v[0],10,"#527d90")+t(x+55,156,v[1]??"—",29,"#2b6b84");
  if(flag===true)s+=path(`M${x+42} 179l9 9 18 -21`,"#249985",3.8);
  else if(flag===false)s+=path(`M${x+45} 174l20 20m0 -20 -20 20`,"#b67567",3.8);
  else s+=t(x+55,192,"—",20,"#7a9aa5");
  s+=t(x+55,211,flag===null?"Chưa kiểm":flag?"Đạt":"Chưa đạt",11,flag===false?"#b27469":"#507f87")+"</g>";
 });
 s+=r(21,255,291,45,"#e4eff8","#b1ced9",11)+r(328,255,291,45,"#e2f4e9","#acd3bf",11)+t(166,283,"ĐÃ ĐẠT "+flags.filter(v=>v===true).length+" / 5",17,"#3c7c93")+t(473,283,kq??"CHƯA KẾT LUẬN",20,kq==="NO"?"#b4794b":"#168778");
 return s;
}
const TT013={
 metric:{key:"tong",label:"Tổng điểm đang xét"},
 hook:"Kiểm đủ năm điều kiện giả định trong đề; chỉ khi tất cả đều đúng thì in YES.",
 concept:[{title:"Bộ tiêu chí của bài toán",text:"Các mức điểm và nghỉ học là điều kiện giả định được đề cho, không dùng để kết luận quy định khen thưởng thực tế."},{title:"Điều kiện riêng và tổng",text:"Cả ba môn đều ít nhất 9, đồng thời tổng phải ít nhất 28. Ba điểm 9 có tổng 27 nên chưa đủ."},{title:"Phép và logic",text:"Cần tất cả năm điều kiện đều đúng. Chỉ một điều kiện sai thì kết quả NO."}],
 strategy:[{title:"Tính tổng ba điểm",formula:"tong = A+B+C",text:"Tổng dùng để kiểm mốc 28."},{title:"Kiểm năm điều kiện",formula:"dk1=A>=9; dk2=B>=9; dk3=C>=9; dk4=tong>=28; dk5=D<=2",text:"Mỗi điều kiện nhận True hoặc False; các mốc đúng bằng cũng đạt."},{title:"Kết hợp bằng and",formula:"if dk1 and dk2 and dk3 and dk4 and dk5:",text:"In YES nếu tất cả đúng; nếu không in NO."}],
 python:`A, B, C, D = map(int, input().split())
tong = A + B + C
dk1 = A >= 9
dk2 = B >= 9
dk3 = C >= 9
dk4 = tong >= 28
dk5 = D <= 2
if dk1 and dk2 and dk3 and dk4 and dk5:
    kq = "YES"
else:
    kq = "NO"
print(kq)`,
 parse(raw){const [a]=exact(raw,1);if(a.length!==4||a.slice(0,3).some(v=>v>10)||a[3]>30)throw Error("A,B,C từ 0 đến 10; D từ 0 đến 30.");return a},
 trace([A,B,C,D]){let tong=null,flags=Array(5).fill(null),kq=null,frames=[];
  const add=(line,title,detail)=>frames.push(frame(line,title,detail,{A,B,C,D,tong:tong??"—",dk1:flags[0]??"—",dk2:flags[1]??"—",dk3:flags[2]??"—",dk4:flags[3]??"—",dk5:flags[4]??"—",kq:kq??"—"},awardSvg(A,B,C,D,tong,flags,kq,title)));
  add(1,"Đọc phiếu giả định","Ba điểm "+A+", "+B+", "+C+" và số nghỉ D="+D+".");
  tong=A+B+C;add(2,"Tính tổng điểm",A+"+"+B+"+"+C+" = "+tong+".");
  const labels=["Toán","Tiếng Việt","Tin học","Tổng điểm","Số nghỉ"],values=[A>=9,B>=9,C>=9,tong>=28,D<=2],rules=[A+" ≥ 9",B+" ≥ 9",C+" ≥ 9",tong+" ≥ 28",D+" ≤ 2"];
  for(let j=0;j<5;j++){flags[j]=values[j];add(3+j,"Kiểm "+labels[j],rules[j]+(flags[j]?" đúng.":" sai."));}
  kq=flags.every(Boolean)?"YES":"NO";add(kq==="YES"?9:11,"Kết hợp cả năm điều kiện",kq==="YES"?"Cả năm đều đúng.":"Có ít nhất một điều kiện sai.");
  add(12,"In kết quả theo đề","In "+kq+".");
  return {output:kq,frames};
 },
 quiz:[quiz("10,9,9 có tổng điểm bằng bao nhiêu?",28,"10+9+9=28."),quiz("D=1 có thỏa D≤2 không? (YES/NO)","YES","1 không vượt quá 2."),quiz("Cả năm tiêu chí đều đúng, in gì?","YES","Đủ mọi điều kiện giả định của đề.")],
 mistake:{wrong:"Chỉ kiểm từng môn ≥9 và số nghỉ, quên tổng ≥28.",why:"Ba điểm 9 có tổng 27 nên thiếu điều kiện tổng điểm.",input:"9 9 9 0",wrongOutput:"YES"},
 challenge:{input:"10 10 9 3",output:"NO",why:"Điểm mỗi môn và tổng đều đạt nhưng D=3 vượt mốc 2, nên NO."},
 tests:[test("10 9 9 1","YES","Ví dụ 1"),test("9 9 9 0","NO","Ví dụ 2"),test("0 0 0 0","NO","Giới hạn thấp"),test("10 10 10 2","YES","Đúng mốc nghỉ"),test("10 10 10 3","NO","Vượt mốc nghỉ"),test("8 10 10 0","NO","Tổng đủ nhưng một môn dưới 9"),test("9 10 9 0","YES","Tổng đúng 28"),test("9 10 10 30","NO","Số nghỉ lớn nhất"),test("10 10 9 3","NO","Chỉ một điều kiện sai"),test("10 10 10 0","YES","Tất cả cao nhất")]
};
function balSvg(N,a,b,sa,sb,dem,title){
 let s=bg("Hai thẻ số · cân tổng chữ số",title)+r(21,79,598,156,"#fff","#a9c9d9",15);
 if(a===null)s+=t(320,157,"N = "+N+" · chuẩn bị thử a ≤ b",24,"#2c7187");
 else{
  const vals=[a,b],sums=[sa,sb];for(let j=0;j<2;j++){const left=38+j*304,str=String(vals[j]);
   s+=`<g data-side="${j}" data-number="${vals[j]}" data-digit-sum="${sums[j]}">`+r(left,94,258,112,"#e5eff7","#a9c8d7",13)+t(left+129,114,j===0?"THẺ a":"THẺ b",12,"#5b8091")+t(left+129,149,vals[j],27,"#2b6d84")+t(left+129,174,[...str].join(" + ")+" = "+sums[j],17,"#218877")+"</g>";
  }
  s+=t(320,157,sa===sb?"=":"≠",30,sa===sb?"#239582":"#b78349")+t(320,226,sa===sb?"Cân tổng chữ số":"Tổng chữ số khác nhau",14,sa===sb?"#168779":"#ad7b45");
 }
 s+=r(21,247,291,53,"#e4eff8","#b0ced9",12)+r(328,247,291,53,"#e3f4e9","#afd4bf",12)+t(166,265,"CẶP CÓ TỔNG N",12,"#5a8294")+t(166,290,a===null?"—":a+" + "+b,22,"#2d6b84")+t(473,265,"SỐ CẶP HỢP LỆ",12,"#588779")+t(473,290,dem,25,"#168778");
 return s;
}
function digitSum(x){let s=0;while(x>0){s+=x%10;x=Math.floor(x/10)}return s}
const SH128={
 metric:{key:"dem",label:"Số cặp cân đã đếm"},
 hook:"Thử a từ 1 đến N//2; b=N−a. Chỉ đếm nếu tổng chữ số hai thẻ bằng nhau.",
 concept:[{title:"Hai số dương, không đảo cặp",text:"a≥1, b≥1 và a≤b. Với a+b=N, chỉ cần a=1…N//2 để không đếm (b,a) lần nữa."},{title:"Tổng chữ số không phải giá trị số",text:"Ví dụ tổng chữ số 20 là 2+0=2. Tổng chữ số 2 cũng bằng 2."},{title:"Cặp bằng nhau được phép",text:"Đề dùng a≤b, không phải a<b. Nếu N chẵn thì cặp a=b=N/2 luôn có tổng chữ số bằng nhau."}],
 strategy:[{title:"Hàm tính tổng chữ số",formula:"while x>0: s += x%10; x//=10",text:"Tách chữ số cuối liên tục rồi cộng."},{title:"Duyệt a không lớn hơn b",formula:"for a in range(1,N//2+1): b=N-a",text:"Mọi cặp dương tổng N xuất hiện đúng một lần."},{title:"So và đếm",formula:"if sa==sb: dem += 1",text:"Cộng một cặp nếu hai tổng chữ số bằng nhau; in dem."}],
 python:`def tongcs(x):
    s = 0
    while x > 0:
        s += x % 10
        x //= 10
    return s
N = int(input())
dem = 0
for a in range(1, N // 2 + 1):
    b = N - a
    sa = tongcs(a)
    sb = tongcs(b)
    if sa == sb:
        dem += 1
print(dem)`,
 parse(raw){const [a]=exact(raw,1);if(a.length!==1||a[0]<1||a[0]>3000)throw Error("N từ 1 đến 3000.");return a[0]},
 trace(N){let a=null,b=null,sa=null,sb=null,dem=0,frames=[];
  const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N,a:a??"—",b:b??"—",sa:sa??"—",sb:sb??"—",dem},balSvg(N,a,b,sa,sb,dem,title)));
  add(8,"Khởi tạo số cặp","Chỉ thử a từ 1 tới "+Math.floor(N/2)+".");
  let group=0,start=0,old=0,limit=Math.floor(N/2);
  for(let j=1;j<=limit;j++){a=j;b=N-a;sa=digitSum(a);sb=digitSum(b);const before=dem,ok=sa===sb;if(ok)dem++;
   if(j<=6||j>=limit-3||limit<=11)add(ok?14:13,"Thử cặp "+a+", "+b,sa+(ok?" = ":" ≠ ")+sb+". "+(ok?"Tăng đếm thành ":"Giữ đếm bằng ")+dem+".");
   else{if(!group){start=j;old=before}group++;if(j===limit-4)add(ok?14:13,"Gộp "+group+" cặp đã thử","Đã thực sự thử mọi a từ "+start+" tới "+j+", thêm "+(dem-old)+" cặp hợp lệ. Hình thể hiện cặp cuối nhóm.");}
  }
  add(15,"In số cặp","Tổng số cặp hợp lệ là "+dem+".");
  return {output:String(dem),frames};
 },
 quiz:[quiz("N=2, a và b dương có thể là cặp nào? (hai số cách nhau)","1 1","a=1,b=1."),quiz("Tổng chữ số mỗi số 1 là bao nhiêu?",1,"Chỉ có một chữ số 1."),quiz("Có mấy cặp cân với N=2?",1,"Cặp a=b=1 được phép vì a≤b.")],
 mistake:{wrong:"Duyệt a < b, bỏ cặp a=b.",why:"Đề cho a≤b nên cặp 1,1 hợp lệ với N=2.",input:"2",wrongOutput:"0"},
 challenge:{input:"22",output:"2",why:"Hai cặp cân là (2,20) và (11,11)."},
 tests:[test("2","1","Ví dụ 1"),test("22","2","Ví dụ 2"),test("1","0","Không có hai số dương tổng 1"),test("3","0","Cặp 1,2 không cân"),test("4","1","Cặp 2,2"),test("10","1","Cặp 5,5"),test("11","1","Cặp 1,10"),test("20","1","Cặp 10,10"),test("30","2","Cặp 6,24 và 15,15"),test("3000","106","Giới hạn lớn nhất")]
};
const reverseText=x=>String(x).split("").reverse().join("");
const isPalindrome=x=>String(x)===reverseText(x);
function reverseSvg(N,x,prev,rev,step,title){
 let s=bg("Phép cộng gương · đảo và cộng",title)+r(21,79,598,153,"#fff","#a9c9d9",15);
 if(prev===null){
  s+=t(320,119,"SỐ BAN ĐẦU",14,"#5b8294")+t(320,168,String(x),Math.min(34,490/String(x).length),"#286e85")+t(320,205,isPalindrome(x)?"Đã đối xứng ngay":"Chưa đối xứng, chuẩn bị đảo",16,"#538490");
 }else{
  const a=String(prev),b=String(rev),c=String(x);
  s+=`<g data-old="${a}" data-reverse="${b}" data-new="${c}">`;
  s+=t(38,109,"ĐANG CÓ",12,"#608493","start")+t(602,131,a,Math.min(28,510/a.length),"#2b6e85","end")+t(38,155,"+ SỐ ĐẢO",12,"#608493","start")+t(602,177,b,Math.min(28,510/b.length),"#2b6e85","end")+path("M38 186H602","#8fbeca",2)+t(602,215,c,Math.min(30,510/c.length),"#168778","end")+"</g>";
 }
 s+=r(21,245,291,56,"#e4eff8","#b2cdda",12)+r(328,245,291,56,"#e3f4e9","#afd4bf",12)+t(166,263,"SỐ BƯỚC",12,"#5a8394")+t(166,290,step,25,"#2c6d85")+t(473,263,"KIỂM TRA",12,"#58877b")+t(473,290,isPalindrome(x)?"ĐỐI XỨNG":"CHƯA ĐỐI XỨNG",18,isPalindrome(x)?"#168778":"#ab7b43");
 return s;
}
function converges(n){let x=BigInt(n);for(let step=0;step<=20;step++){if(isPalindrome(x))return true;if(step<20)x+=BigInt(reverseText(x));}return false}
const CS098={
 metric:{key:"buoc",label:"Số bước cộng gương"},
 hook:"Nếu số chưa đối xứng, đảo các chữ số, đổi thành số nguyên rồi cộng. Dừng ngay khi đối xứng; đề bảo đảm trong 20 bước.",
 concept:[{title:"Đối xứng đọc xuôi ngược",text:"Ví dụ 121 đọc xuôi và ngược đều là 121. Nếu số ban đầu đã đối xứng, số bước bằng 0."},{title:"Đảo rồi cộng",text:"57 đảo thành 75, cộng được 132. Nếu số đảo có số 0 ở đầu, khi đổi sang số nguyên thì bỏ các số 0 đó."},{title:"Chỉ nhận dữ liệu đúng guarantee",text:"Đề chỉ xét N từ 10 đến 100.000 hội tụ không quá 20 bước. Ví dụ N=196 không thuộc miền được bảo đảm và không được nhận thử ở bài này."}],
 strategy:[{title:"Kiểm chuỗi đọc ngược",formula:"while str(x) != str(x)[::-1]:",text:"Chỉ lặp khi số hiện tại chưa đối xứng."},{title:"Tạo số đảo và cộng",formula:"dao = int(str(x)[::-1]); x += dao; buoc += 1",text:"Đảo chữ số, đổi thành số nguyên, cộng chính xác và tăng một bước."},{title:"Dừng và in",formula:"print(buoc, x)",text:"Khi đối xứng dừng ngay. Mô phỏng chỉ nhận đầu vào hội tụ trong phạm vi 20 bước; dùng số nguyên chính xác."}],
 python:`N = int(input())
x = N
buoc = 0
while str(x) != str(x)[::-1]:
    dao = int(str(x)[::-1])
    x += dao
    buoc += 1
print(buoc, x)`,
 parse(raw){const [a]=exact(raw,1);if(a.length!==1||a[0]<10||a[0]>100000)throw Error("N từ 10 đến 100.000.");if(!converges(a[0]))throw Error("N này không hội tụ trong 20 bước, nằm ngoài miền dữ liệu được đề bảo đảm.");return a[0]},
 trace(N){let x=BigInt(N),prev=null,rev=null,buoc=0,frames=[];
  const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N,x:String(x),dao:rev===null?"—":String(rev),buoc,x_truoc:prev===null?"—":String(prev)},reverseSvg(N,x,prev,rev,buoc,title)));
  add(3,"Kiểm số ban đầu",String(x)+(isPalindrome(x)?" đã đối xứng, không cộng.":" chưa đối xứng."));
  while(!isPalindrome(x)&&buoc<20){prev=x;rev=BigInt(reverseText(x));x+=rev;buoc++;add(7,"Cộng gương bước "+buoc,prev+" đảo thành "+rev+", cộng được "+x+". "+(isPalindrome(x)?"Đã đối xứng.":"Tiếp tục."));}
  if(!isPalindrome(x))throw Error("N không hội tụ trong 20 bước; không có đáp án trong miền đề.");
  add(8,"In số bước và kết quả","Sau "+buoc+" bước, thu được số đối xứng "+x+".");
  return {output:buoc+" "+String(x),frames};
 },
 quiz:[quiz("57 đảo ngược thành số nào?",75,"Đổi thứ tự chữ số 5,7 thành 7,5."),quiz("57+75 bằng bao nhiêu?",132,"132 chưa đọc xuôi ngược giống nhau."),quiz("Đáp án cho 57 là gì? (số bước và số đối xứng)","2 363","132+231=363, dừng sau 2 bước.")],
 mistake:{wrong:"Luôn cộng ít nhất một lần, kể cả số ban đầu đối xứng.",why:"121 đã đối xứng, nên dừng ngay và in 0 121.",input:"121",wrongOutput:"1 242"},
 challenge:{input:"6999",output:"20 16668488486661",why:"Lặp đúng phép đảo và cộng; lần đầu đối xứng tại bước 20. Đây là biên tối đa của dữ liệu đề."},
 tests:[test("57","2 363","Ví dụ 1"),test("121","0 121","Ví dụ 2"),test("10","1 11","N nhỏ nhất"),test("11","0 11","Đối xứng sẵn"),test("19","2 121","Hai bước"),test("100","1 101","Đảo mất số 0 ở đầu"),test("120","1 141","Đảo 021 thành 21"),test("100000","1 100001","N lớn nhất"),test("6999","20 16668488486661","Hội tụ đúng bước 20"),test("99678","20 111675303576111","Kết quả 15 chữ số, biên 20 bước")]
};
const lessons={TT013,SH128,CS098};
if(typeof module==="object"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
