/* Trang 11 kho 500: SH126, CS142, DS160. Dữ liệu gốc, SVG tượng trưng
   rõ ràng và số thực; n lớn không lưu mảng trong từng khung. */
(function(root){
"use strict";
const P={ink:"#173b54",muted:"#46697d",blue:"#2d66bb",teal:"#14796a",gold:"#a76725",red:"#a84151",purple:"#77529d"};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"})[c]);
const t=(x,y,v,size=16,c=P.ink,anchor="start",weight=700)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${c}" text-anchor="${anchor}" font-weight="${weight}">${esc(v)}</text>`;
const r=(x,y,w,h,fill,stroke="none",rx=10)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/>`;
const l=(x1,y1,x2,y2,c,width=2,dash="")=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${width}" stroke-linecap="round" ${dash?'stroke-dasharray="'+dash+'"':""}/>`;
const mark=(d,c,width=2.5)=>`<path d="${d}" class="cross-highlight" data-draw="true" pathLength="1" fill="none" stroke="${c}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
const f=(line,title,detail,vars,svg)=>({line,title,detail,vars:{...vars},svg});
const test=(input,output,why)=>({input,output,why});
const shell=(title,sub,c)=>r(1,1,638,318,"#edf6fa","#bdd5e5",24)+r(24,18,7,30,c,"none",4)+t(44,39,title,19,c)+t(44,57,sub,12,P.muted);
const chip=(x,y,w,title,value,c)=>r(x,y,w,47,"#fff","#c5dce8",11)+t(x+10,y+15,title,11,P.muted)+t(x+10,y+36,value,String(value).length>12?15:String(value).length>9?17:21,c);
const footer=(v,c=P.teal)=>r(24,277,592,28,"#fff","#c7dce6",9)+t(320,295,v,12,c,"middle");
function range(x,min,max,label){if(!Number.isSafeInteger(x)||x<min||x>max)throw Error(label+" phải từ "+min+" đến "+max+".");return x;}
function int(s,min,max,label){if(!/^\d+$/.test(s))throw Error(label+" phải là số nguyên.");return range(Number(s),min,max,label);}
function stripTerm(raw){if(typeof raw!=="string")throw Error("Dữ liệu phải là văn bản.");return raw.endsWith("\r\n")?raw.slice(0,-2):raw.endsWith("\n")||raw.endsWith("\r")?raw.slice(0,-1):raw;}
function lines(raw,n){const a=stripTerm(raw).split(/\r\n?|\n/);if(a.length!==n)throw Error("Cần đúng "+n+" dòng dữ liệu.");return a.map(s=>s.trim());}
function tokens(s,n){const a=s.trim().split(/\s+/);if(a.length!==n)throw Error("Cần đúng "+n+" số trên dòng.");return a;}
function pairScene(n,{nua=null,ans=null,checked=false,output=null}={}){
 let q=shell("CẶP LẺ CÙNG TỔNG · KHÔNG ĐẾM NGƯỢC","a ≤ b, cả hai đều lẻ; a bằng b cũng được tính",P.gold);
 q+=chip(24,70,180,"TỔNG N",n,P.blue)+chip(215,70,180,"GIỚI HẠN a",nua===null?"—":nua,P.teal)+chip(406,70,210,"SỐ CẶP",ans===null?"—":ans,P.gold);
 q+=r(24,129,592,137,"#fff","#c7dce5",14);
 if(!checked)q+=t(320,202,"Kiểm tra N chẵn hay lẻ trước.",18,P.muted,"middle");
 else if(n%2===1){
  q+=r(87,147,195,74,"#fff0ce","#ddc99c",11)+t(184,174,"LẺ",20,P.gold,"middle")+t(184,197,"2k + 1",14,P.muted,"middle");
  q+=t(320,190,"+",32,P.ink,"middle");
  q+=r(358,147,195,74,"#fff0ce","#ddc99c",11)+t(455,174,"LẺ",20,P.gold,"middle")+t(455,197,"2j + 1",14,P.muted,"middle");
  q+=t(320,251,"Lẻ + lẻ luôn chẵn; N lẻ nên không có cặp.",14,P.red,"middle");
 }else if(ans===null)q+=t(320,202,"Chỉ xét số lẻ a từ 1 đến "+nua+".",16,P.teal,"middle");
 else{
  const show=ans<=5?Array.from({length:ans},(_,i)=>i):[0,1,2,ans-2,ans-1],step=Math.min(111,550/Math.max(1,show.length)),start=320-(show.length-1)*step/2;
  show.forEach((idx,j)=>{
   const a=2*idx+1,b=n-a,x=start+j*step,ww=step*.87;
   q+=r(x-ww/2,145,ww,36,"#e5f1fa","#c3dbe8",8)+t(x,169,a,19,P.blue,"middle");
   q+=t(x,195,"+",15,P.muted,"middle");
   q+=r(x-ww/2,200,ww,36,"#fff1cf","#ddc79d",8)+t(x,224,b,19,P.gold,"middle");
   q+=t(x,250,a===b?"Bằng nhau":"Cặp "+(idx+1),10,a===b?P.teal:P.muted,"middle");
   if(j&&idx-show[j-1]>1)q+=t(x-step/2,196,"…",12,P.muted,"middle");
  });
  if(ans>5)q+=t(320,263,"Gộp "+(ans-5)+" cặp giữa; mỗi cặp gồm a lẻ và b=N−a.",9,P.muted,"middle");
 }
 return q+footer(output!==null?"In "+output+" cặp; không đếm (b,a) lần nữa.":checked&&n%2===1?"Không có hai số lẻ có tổng lẻ.":"Khi N chẵn, mỗi số lẻ a ≤ N/2 cho đúng một cặp.",P.gold);
}
const SH126={
 metric:{key:"ans",label:"Số cặp"},
 hook:"Lẻ + lẻ luôn chẵn. Giữ a≤b để đếm mỗi cặp đúng một lần, kể cả a=b.",
 concept:[{title:"Tổng hai số lẻ",text:"Hai số lẻ cộng lại luôn chẵn. N lẻ chắc chắn không có cặp thỏa."},{title:"Đếm một chiều",text:"a+b=N và a≤b nên a≤N/2. Khi N chẵn, a lẻ thì b=N−a cũng lẻ. Hai số được phép bằng nhau."},{title:"Đếm các số lẻ",text:"Từ 1 đến m có (m+1)//2 số lẻ. Mỗi số lẻ a trong đoạn này xác định đúng một cặp."}],
 strategy:[{title:"Tìm giới hạn",text:"a≤b và tổng N nên a không lớn hơn N//2.",formula:"nua = n // 2"},{title:"N lẻ: không cặp",text:"Khởi tạo ans=0. Chỉ tính thêm khi N chẵn.",formula:"ans = 0; if n % 2 == 0:"},{title:"N chẵn: đếm a",text:"Số lựa chọn a lẻ từ 1 đến nua là (nua+1)//2. In số cặp.",formula:"ans = (nua + 1) // 2"}],
 python:"n = int(input())\nnua = n // 2\nans = 0\nif n % 2 == 0:\n    ans = (nua + 1) // 2\nprint(ans)",
 parse(raw){return int(lines(raw,1)[0],1,5000,"N");},
 trace(n){
  range(n,1,5000,"N");const nua=Math.floor(n/2),even=n%2===0,ans=even?Math.floor((nua+1)/2):0,out=String(ans);
  const frames=[f(1,"Đọc tổng N","Cần đếm cặp lẻ có tổng "+n+".",{n},pairScene(n)),
  f(2,"Giới hạn số nhỏ",`a ≤ b và a+b=N nên a ≤ ${nua}.`,{n,nua},pairScene(n,{nua})),
  f(3,"Khởi tạo đáp số","Đặt ans=0 trước khi kiểm tra tính chẵn lẻ.",{n,nua,ans:0},pairScene(n,{nua,ans:0})),
  f(4,"Kiểm tra N có chẵn",even?"N chẵn, xét các a lẻ.":"N lẻ, giữ 0 cặp.",{n,nua,ans:0},pairScene(n,{nua,ans:even?null:0,checked:true}))];
  if(even)frames.push(f(5,"Đếm các a lẻ",`(${nua}+1)//2=${ans} số lẻ a. Mỗi a cho duy nhất b=N−a.`,{n,nua,ans},pairScene(n,{nua,ans,checked:true})));
  frames.push(f(6,"In số cặp","In "+out+".",{ans,output:out},pairScene(n,{nua,ans,checked:true,output:out})));return {output:out,frames};
 },
 quiz:[{prompt:"Ví dụ N=2: a không lớn hơn N/2. Giới hạn a bằng mấy?",answer:"1",why:"N/2 = 1."},{prompt:"a=1 thì b=N−a bằng bao nhiêu?",answer:"1",why:"2−1=1; cả hai lẻ và bằng nhau được phép."},{prompt:"N=2 có bao nhiêu cặp?",answer:"1",why:"Chỉ cặp (1,1), được tính đúng một lần."}],
 mistake:{wrong:"if a < b:",why:"Dùng a<b bỏ nhầm cặp bằng nhau. N=2 có (1,1), phải tính vì đề dùng a≤b.",input:"2",wrongOutput:"0"},
 challenge:{input:"14",output:"4",why:"Các cặp (1,13),(3,11),(5,9),(7,7); có 4 cặp khác nhau."},
 tests:[test("2","1","Ví dụ 1."),test("6","2","Ví dụ 2."),test("1","0","N lẻ."),test("3","0","N lẻ."),test("4","1","(1,3)."),test("8","2","(1,7),(3,5)."),test("10","3","Có cặp (5,5)."),test("12","3","Ba giá trị a lẻ đến 6."),test("40","10","Biên subtest."),test("5000","1250","Biên lớn nhất.")]
};
function palindromeScene(d,{tu_do=null,ans=null,i=null,checked=false,output=null}={}){
 let q=shell("ĐẾM SỐ THUẬN · ĐỐI XỨNG VÀ KỀ KHÁC","Các ô chỉ là vị trí tượng trưng, không phải một số cụ thể",P.purple);
 q+=chip(24,70,180,"SỐ CHỮ SỐ D",d,P.blue)+chip(215,70,180,"VỊ TRÍ TỰ DO",tu_do===null?"—":tu_do,P.teal)+chip(406,70,210,"SỐ CÁCH",ans===null?"—":ans,P.gold);
 q+=r(24,129,592,137,"#fff","#c7dce5",14);
 const dx=Math.min(63,544/d),start=320-(d-1)*dx/2,odd=d%2===1,half=Math.floor(d/2);
 q+=l(320,142,320,249,"#b9cedd",1.5,"4 4");
 for(let j=0;j<d;j++){
  const x=start+j*dx,mirror=Math.min(j,d-1-j),label=checked?String.fromCharCode(65+mirror):"?",center=!odd&&(j===half-1||j===half);
  const chosen=odd&&i!==null&&mirror<=i,fill=checked&&!odd&&center?"#f6d6dd":chosen?"#d9efdf":"#edf3f8";
  q+=r(x-dx*.43,159,dx*.86,39,fill,checked&&!odd&&center?P.red:chosen?P.teal:"#c3d7e2",7)+t(x,185,label,dx<43?15:21,checked&&!odd&&center?P.red:P.ink,"middle");
  q+=t(x,215,j+1,9,P.muted,"middle");
 }
 if(checked&&!odd){q+=t(320,245,"Hai ô giữa buộc bằng nhau → mâu thuẫn điều kiện kề khác.",13,P.red,"middle");}
 else if(checked&&odd){
  if(i===null)q+=t(320,245,"Chọn nửa trái và ô giữa; nửa phải tự phản chiếu.",13,P.teal,"middle");
  else q+=t(320,245,i===0?"Vị trí đầu: 9 cách (1..9).": "Vị trí mới: 9 cách, bỏ chữ số giống vị trí trước.",13,P.teal,"middle");
  const right=start+(d-1)*dx;
  if(d>1)q+=mark(`M ${start} 154 Q 320 130 ${right} 154`,P.purple,2);
 }else q+=t(320,245,"Chưa xét số chữ số chẵn hay lẻ.",13,P.muted,"middle");
 const note=output!==null?"Kết quả: "+output+" số thuận.":checked&&!odd?"Đối xứng độ dài chẵn luôn lặp chữ số ở giữa.":"Không có chữ số 0 đứng đầu; nửa phải được xác định từ nửa trái.";
 return q+footer(note,checked&&!odd?P.red:P.purple);
}
const CS142={
 metric:{key:"ans",label:"Số cách"},
 hook:"Với số chữ số lẻ, chỉ chọn nửa trái và ô giữa; phần còn lại được xác định nhờ đối xứng.",
 concept:[{title:"Độ dài chẵn không thể",text:"Đối xứng có D chẵn buộc hai chữ số chính giữa bằng nhau, nhưng đề yêu cầu mọi cặp kề khác. Vì vậy không có số thuận."},{title:"D lẻ: chọn nửa đầu và tâm",text:"Nếu D lẻ, có (D+1)//2 vị trí tự do. Sau khi chọn xong những vị trí này, nửa bên phải chính là phản chiếu."},{title:"Mỗi vị trí có 9 cách",text:"Chữ đầu có 9 lựa chọn từ 1 đến 9, không được 0. Mỗi vị trí sau có 10 chữ số 0..9 nhưng loại chữ số đứng trước, còn 9 lựa chọn. Khi phản chiếu, điều kiện kề khác vẫn giữ."}],
 strategy:[{title:"Kiểm tra chẵn/lẻ",text:"Đặt đáp số 0. D chẵn thì giữ nguyên 0, chỉ xử lý D lẻ.",formula:"ans = 0; if d % 2 == 1:"},{title:"Đếm vị trí tự do",text:"Nửa trái gồm (D−1)//2 vị trí, cộng tâm là (D+1)//2.",formula:"tu_do = (d + 1) // 2"},{title:"Nhân số lựa chọn",text:"Mỗi vị trí tự do có 9 lựa chọn hợp lệ. Nhân 9 đúng tu_do lần rồi in.",formula:"ans = 1; for i in range(tu_do): ans *= 9"}],
 python:"d = int(input())\nans = 0\nif d % 2 == 1:\n    tu_do = (d + 1) // 2\n    ans = 1\n    for i in range(tu_do):\n        ans *= 9\nprint(ans)",
 parse(raw){return int(lines(raw,1)[0],1,15,"D");},
 trace(d){
  range(d,1,15,"D");const frames=[],odd=d%2===1;let ans=0,tu_do=null;
  frames.push(f(1,"Đọc số chữ số","Cần đếm số thuận có "+d+" chữ số.",{d},palindromeScene(d)));
  frames.push(f(2,"Khởi tạo","Ban đầu ans=0.",{d,ans},palindromeScene(d,{ans})));
  frames.push(f(3,"Xét độ dài",odd?"D lẻ, có ô tâm riêng.":"D chẵn: hai ô giữa phải bằng nhau, mâu thuẫn.",{d,ans},palindromeScene(d,{ans,checked:true})));
  if(odd){
   tu_do=Math.floor((d+1)/2);frames.push(f(4,"Đếm vị trí tự do","Nửa trái cùng ô tâm có "+tu_do+" vị trí.",{d,tu_do,ans},palindromeScene(d,{tu_do,ans,checked:true})));
   ans=1;frames.push(f(5,"Bắt đầu phép nhân","Chưa chọn vị trí nào, số cách của lựa chọn rỗng bằng 1.",{tu_do,ans},palindromeScene(d,{tu_do,ans,checked:true})));
   for(let i=0;i<tu_do;i++){
    const before=ans;ans*=9;frames.push(f(7,"Chọn vị trí tự do "+(i+1),`${before} × 9 = ${ans}.`+(i===0?" Chữ đầu 1..9.":" Bỏ đúng chữ số trùng vị trí trước."),{tu_do,i,ans},palindromeScene(d,{tu_do,ans,i,checked:true})));
   }
  }
  const out=String(ans),i=odd?tu_do-1:null;
  frames.push(f(8,"In số thuận","In "+out+".",{ans,output:out},palindromeScene(d,{tu_do,ans,i,checked:true,output:out})));return {output:out,frames};
 },
 quiz:[{prompt:"Ví dụ D=1: số vị trí tự do là bao nhiêu?",answer:"1",why:"(1+1)//2=1 vị trí."},{prompt:"Chữ số đầu không được 0, có bao nhiêu lựa chọn?",answer:"9",why:"Từ 1 đến 9."},{prompt:"D=1 có bao nhiêu số thuận?",answer:"9",why:"Mỗi chữ số 1..9 là số đối xứng, không có cặp kề nhau."}],
 mistake:{wrong:"ans = 9 ** ((d + 1) // 2)",why:"Quên kiểm tra D chẵn. D=2, hai chữ số đối xứng phải giống nhau nên không thể thỏa kề khác.",input:"2",wrongOutput:"9"},
 challenge:{input:"12",output:"0",why:"D chẵn nên hai chữ số giữa phải giống nhau, trái yêu cầu kề khác."},
 tests:[test("1","9","Ví dụ 1."),test("3","81","Ví dụ 2."),test("2","0","Hai chữ giữa giống nhau."),test("4","0","D chẵn."),test("5","729","Ba vị trí tự do."),test("7","6561","Bốn vị trí tự do."),test("9","59049","Năm vị trí tự do."),test("11","531441","Sáu vị trí tự do."),test("13","4782969","Bảy vị trí tự do."),test("15","43046721","Tám vị trí tự do.")]
};
function divisionScene(n,{i=null,w=null,x=null,dem=null,lon=null,real=null,skipped=0,skippedDiv=0,output=null}={}){
 let q=shell("LẦN CHIA 2 · GIỮ MỨC CAO NHẤT","Mỗi số có bộ đếm riêng, dừng ngay khi số trở thành lẻ",P.teal);
 q+=chip(24,70,180,"PHẦN TỬ",i===null?"—":(i+1)+"/"+n,P.blue)+chip(215,70,180,"LẦN CHIA SỐ NÀY",dem===null?"—":dem,P.teal)+chip(406,70,210,"CAO NHẤT ĐÃ GIỮ",lon===null?"—":lon,P.gold);
 q+=r(24,129,592,137,"#fff","#c7dce5",14);
 q+=r(39,145,170,80,"#e1edf8","#c3d9e8",12)+t(124,163,"SỐ GỐC",11,P.muted,"middle")+t(124,197,w===null?"—":w,25,P.blue,"middle");
 q+=r(431,145,170,80,"#e3f2e8","#bfd9cb",12)+t(516,163,"SỐ HIỆN TẠI",11,P.muted,"middle")+t(516,197,x===null?"—":x,25,P.teal,"middle");
 if(w!==null&&x!==null){
  q+=mark("M 218 183 H 421 M 413 176 L 421 183 L 413 190",P.gold,2.6);
  q+=t(320,168,real===null?"÷2":real===0?"Chưa chia":"÷2 × "+real+" lần",14,P.gold,"middle");
  q+=t(320,212,x%2===0?"Số chẵn, còn chia được":"Số lẻ, dừng chia",13,x%2===0?P.blue:P.teal,"middle");
 }else q+=t(320,192,"Chưa chọn phần tử",15,P.muted,"middle");
 q+=t(320,253,skipped>0?"Gộp "+skipped+" phần tử đã xử lý đầy đủ.":skippedDiv>0?"Gộp "+skippedDiv+" phép chia giữa; vẫn cập nhật chính xác.":real!==null&&dem!==null&&real>dem?"Giá trị đã chia, bộ đếm sẽ tăng ở dòng tiếp theo.":"Phần tử đang xét có số lần chia độc lập.",11,P.muted,"middle");
 return q+footer(output!==null?"In "+output+" · số lần chia lớn nhất của một phần tử.":"Không cộng số lần chia giữa các phần tử; chỉ giữ giá trị lớn nhất.",P.teal);
}
const DS160={
 metric:{key:"lon",label:"Lần chia lớn nhất"},
 hook:"Đếm riêng số lần chia 2 cho từng phần tử đến khi nó lẻ, rồi giữ mức lớn nhất.",
 concept:[{title:"Số lẻ dừng ngay",text:"Nếu x lẻ thì không chia. Nếu x chẵn, chia nguyên cho 2 rồi kiểm tra lại cho đến khi lẻ."},{title:"Bộ đếm riêng",text:"Đặt dem=0 cho từng phần tử mới. Mỗi lần chia thành công tăng dem đúng 1."},{title:"Giữ giá trị lớn nhất",text:"Sau khi phần tử trở thành lẻ, so dem với lon. Nếu dem lớn hơn thì thay lon. Không cộng dồn dem của các phần tử."}],
 strategy:[{title:"Đọc dãy",text:"Đọc N và đúng N số dương. Khởi tạo lon=0.",formula:"n = int(input()); a = list(map(int, input().split()))"},{title:"Đếm cho từng số",text:"Sao chép số đang xét thành x, đặt dem=0. Lặp chia nguyên 2 khi x còn chẵn.",formula:"while x % 2 == 0: x //= 2; dem += 1"},{title:"Cập nhật mốc",text:"Sau khi x lẻ, lấy dem lớn hơn lon nếu có. In lon sau tất cả N số.",formula:"if dem > lon: lon = dem"}],
 python:"n = int(input())\na = list(map(int, input().split()))\nlon = 0\nfor i in range(n):\n    w = a[i]\n    x = w\n    dem = 0\n    while x % 2 == 0:\n        x //= 2\n        dem += 1\n    if dem > lon:\n        lon = dem\nprint(lon)",
 parse(raw){const [a,b]=lines(raw,2),n=int(a,1,100000,"N");return tokens(b,n).map((s,i)=>int(s,1,1000000,"a"+(i+1)));},
 trace(a){
  if(!Array.isArray(a))throw Error("Cần dãy số.");const n=range(a.length,1,100000,"N");a.forEach((v,i)=>range(v,1,1000000,"a"+(i+1)));
  const frames=[];let i=null,w=null,x=null,dem=null,lon=null,real=null;
  const add=(line,title,detail,vars,extra={})=>frames.push(f(line,title,detail,vars,divisionScene(n,{i,w,x,dem,lon,real,...extra})));
  add(1,"Đọc số phần tử","Có "+n+" phần tử cần xét.",{n});
  add(2,"Đọc dãy","Đã đọc đủ N số; mô phỏng không sao chép cả dãy vào mỗi khung.",{n});
  lon=0;add(3,"Khởi tạo mốc","Chưa xét phần tử nào; lon=0.",{n,lon});
  let last=-1;
  for(i=0;i<n;i++){
   w=a[i];x=w;dem=0;real=0;
   const show=n<=8||i<3||i>=n-2,skipped=show?i-last-1:0;
   if(show){add(6,"Bắt đầu phần tử "+(i+1),(skipped>0?"Đã xử lý đầy đủ "+skipped+" phần tử giữa (gộp cảnh). ":"")+"Số gốc w="+w+", đặt x=w.",{i,w,x,lon},{dem:null,skipped});last=i;add(7,"Đặt bộ đếm riêng","dem=0 cho phần tử mới.",{i,w,x,dem,lon});}
   let lastDiv=0;
   while(x%2===0){
    x=Math.floor(x/2);real++;
    const draw=show&&(real<=2||x%2!==0),skippedDiv=draw?real-lastDiv-1:0;
    if(draw){add(9,"Chia 2",(skippedDiv>0?"Gộp "+skippedDiv+" phép chia giữa. ":"")+"x mới bằng "+x+".",{i,w,x,dem,lon},{skippedDiv});lastDiv=real;}
    dem++;
    if(draw)add(10,"Cộng số lần chia","Bộ đếm riêng tăng thành "+dem+".",{i,w,x,dem,lon});
   }
   if(show)add(11,"So với mức cao nhất",`x=${x} đã lẻ. ${dem} ${dem>lon?">":"≤"} ${lon}.`,{i,w,x,dem,lon});
   if(dem>lon){
    const before=lon;lon=dem;
    const omitted=show?0:i-last-1;
    add(12,"Giữ kỷ lục mới",(omitted>0?"Đã gộp "+omitted+" phần tử giữa. ":"")+`Phần tử #${i+1}: ${dem} lần chia, lớn hơn ${before}. Cập nhật lon=${lon}.`,{i,w,x,dem,lon},{skipped:omitted});
    if(!show)last=i;
   }
  }
  const out=String(lon);add(13,"In mức lớn nhất","In "+out+".",{lon,output:out},{i:n-1,w:null,x:null,dem:null,real:null,output:out});return {output:out,frames};
 },
 quiz:[{prompt:"Ví dụ 1, số 1 cần chia cho 2 mấy lần để lẻ?",answer:"0",why:"1 đã lẻ ngay từ đầu."},{prompt:"Số 8 chia cho 2 đến khi lẻ cần bao nhiêu lần?",answer:"3",why:"8→4→2→1 là 3 phép chia."},{prompt:"Số lần chia lớn nhất trong dãy 1,2,4,8?",answer:"3",why:"Số lần riêng lần lượt 0,1,2,3; lớn nhất 3."}],
 mistake:{wrong:"dem = 0  # đặt trước vòng for, không đặt lại trong mỗi lượt",why:"Cộng dồn số lần chia của các phần tử thay vì đếm riêng. Dãy 1,2,4,8 sẽ cho 0+1+2+3=6 sai.",input:"4\n1 2 4 8",wrongOutput:"6"},
 challenge:{input:"4\n12 24 5 96",output:"5",why:"12 cần 2 lần, 24 cần 3, 5 cần 0, 96→48→24→12→6→3 cần 5; lớn nhất 5."},
 tests:[test("4\n1 2 4 8","3","Ví dụ 1."),test("1\n2","1","Ví dụ 2."),test("4\n1 3 5 999999","0","Tất cả số lẻ."),test("1\n524288","19","2^19, không thể 2^20 trong giới hạn."),test("1\n1000000","6","1 000 000=64×15 625."),test("1\n786432","18","3×2^18."),test("1\n1","0","Biên nhỏ."),test("3\n3 6 12","2","Mốc tăng dần."),test("3\n64 4 32","6","Mốc lớn nằm đầu."),test("5\n1 999999 512 256 8","9","Mốc lớn nằm giữa.")]
};
const lessons={SH126,CS142,DS160};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
