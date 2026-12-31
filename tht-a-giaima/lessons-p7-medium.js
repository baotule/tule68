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
function parcelSvg(W,P1,P2,vuot,bac,tong,title){
 let s=bg("Bưu kiện sách · cước theo bậc",title)+r(21,79,190,220,"#fff","#a9c9d9",15)+r(225,79,394,220,"#fff","#a9c9d9",15);
 s+=`<g><path d="M57 118l55-27 64 27-55 30z" fill="#e8c68b" stroke="#a78355" stroke-width="2"/><path d="M57 118v82l64 28v-80z" fill="#cba46e" stroke="#a78355" stroke-width="2"/><path d="M121 148l55-30v82l-55 28z" fill="#e2be87" stroke="#a78355" stroke-width="2"/><path d="M84 105l63 29v48l-12 6v-47l-63-29" fill="#f4e2b9"/><rect x="71" y="160" width="35" height="22" rx="4" fill="#fff6d9"/><path d="M78 167h21m-21 5h13" stroke="#ae987a" stroke-width="2"/></g>`;
 s+=t(116,257,"CÂN NẶNG",12,"#5f8291")+t(116,282,W+" g",25,"#2b6882");
 s+=`<g data-vuot="${vuot??""}" data-bac="${bac??""}" data-tong="${tong??""}">`+t(244,101,"500 g ĐẦU · PHÍ CỐ ĐỊNH",12,"#5f8291","start")+r(244,112,355,30,"#d9f0e5","#a8d3bc",7)+t(421,132,P1+" đ",19,"#187e73");
 s+=t(244,161,"PHẦN VƯỢT: "+(vuot===null?"—":vuot+" g"),13,"#5f8291","start");
 if(bac!==null&&bac>0){
  const n=Math.min(6,bac),w=350/n;
  for(let i=0;i<n;i++){const chosen=bac<=6?i+1:i===5?bac:i+1,actual=Math.min(100,vuot-(chosen-1)*100),x=244+i*w;
   s+=r(x+2,173,w-4,32,"#fae4bb","#d9b47f",5);
   if(actual>0)s+=r(x+3,174,(w-6)*actual/100,30,"#e7bd70","none",4);
   s+=t(x+w/2,194,bac>6&&i===5?"#"+bac:chosen,14,"#946431");
  }
  if(bac>6)s+=t(421,222,"Gộp "+bac+" bậc; hiển thị "+n+" bậc mốc",12,"#967746");
  else s+=t(421,222,"Mỗi ô = 100 g tính phí",12,"#967746");
 }else s+=t(421,194,bac===0?"Không có bậc phát sinh":"Chưa tính bậc phát sinh",14,"#66848e");
 s+=t(244,249,"TỔNG CƯỚC",13,"#5f8291","start")+t(599,273,tong===null?"—":tong+" đ",25,"#187e73","end")+"</g>";
 return s;
}
const TT006={
 metric:{key:"tong",label:"Tổng cước (đồng)"},
 hook:"Phí 500 g đầu luôn cố định; chỉ phần trên 500 g làm tròn lên từng bậc 100 g.",
 concept:[{title:"Gói nhẹ vẫn trả phí cơ bản",text:"Nếu W ≤ 500, tổng tiền đúng bằng P1, không nhân theo cân nặng thực."},{title:"Tính riêng phần vượt",text:"Phần vượt = max(W−500,0). Không tính phí tăng thêm cho 500 g đầu tiên."},{title:"Phần lẻ làm tròn lên",text:"101 g vượt tính hai bậc 100 g. Nếu chia hết cho 100 thì không tăng thêm bậc."}],
 strategy:[{title:"Lấy phần vượt mức",formula:"vuot = max(0, W - 500)",text:"Không để phần vượt âm khi bưu kiện nhẹ."},{title:"Làm tròn lên số bậc",formula:"bac = (vuot + 99) // 100",text:"Đây là chia nguyên làm tròn lên; vuot=0 thì bac=0."},{title:"Cộng phí cơ bản",formula:"tong = P1 + bac * P2",text:"Mỗi bậc phát sinh giá P2, cộng đúng một lần phí cơ bản."}],
 python:`W, P1, P2 = map(int, input().split())
vuot = max(0, W - 500)
bac = (vuot + 99) // 100
tong = P1 + bac * P2
print(tong)`,
 parse(raw){const [a]=exact(raw,1);if(a.length!==3)throw Error("Một dòng gồm W P1 P2.");const [W,P1,P2]=a;if(W<1||W>100000||P1<1000||P1>100000||P2<1000||P2>100000)throw Error("W từ 1–100.000 g; P1, P2 từ 1.000–100.000.");return a},
 trace([W,P1,P2]){let vuot=null,bac=null,tong=null,frames=[];
  const add=(line,title,detail)=>frames.push(frame(line,title,detail,{W,P1,P2,vuot:vuot??"—",bac:bac??"—",tong:tong??"—"},parcelSvg(W,P1,P2,vuot,bac,tong,title)));
  add(1,"Cân bưu kiện","Gói nặng "+W+" g. Phí cơ bản "+P1+" đồng.");
  vuot=Math.max(0,W-500);add(2,"Tách phần vượt",W<=500?"Không quá 500 g: phần vượt = 0.":"W − 500 = "+vuot+" g.");
  bac=Math.floor((vuot+99)/100);add(3,"Làm tròn bậc 100 g","("+vuot+" + 99) // 100 = "+bac+" bậc tính phí.");
  tong=P1+bac*P2;add(4,"Tính cước",P1+" + "+bac+" × "+P2+" = "+tong+" đồng.");
  add(5,"In tổng tiền","Cước theo dữ liệu đề = "+tong+" đồng.");
  return {output:String(tong),frames};
 },
 quiz:[quiz("Gói 450 g vượt mức 500 g bao nhiêu gam?",0,"450 ≤ 500, phần vượt bằng 0."),quiz("Phần vượt 0 g tính mấy bậc 100 g?",0,"Không có phần vượt nên không có bậc phát sinh."),quiz("P1=15000, P2=3000, W=450: cước bao nhiêu đồng?",15000,"15000 + 0×3000 = 15000.")],
 mistake:{wrong:"Dùng vuot // 100, bỏ bậc lẻ cuối.",why:"Phần lẻ 30 g vẫn trả thêm một bậc 100 g. 230 g vượt phải tính 3 bậc, không phải 2.",input:"730 15000 3000",wrongOutput:"21000"},
 challenge:{input:"501 1000 2000",output:"3000",why:"Chỉ vượt 1 g vẫn tính một bậc 100 g: 1000 + 2000 = 3000."},
 tests:[test("450 15000 3000","15000","Ví dụ 1"),test("730 15000 3000","24000","Ví dụ 2"),test("1 1000 1000","1000","Nhẹ nhất"),test("500 1000 2000","1000","Đúng 500 g"),test("501 1000 2000","3000","Vượt 1 g"),test("599 1000 2000","3000","Vượt 99 g"),test("600 1000 2000","3000","Vượt đủ 100 g"),test("601 1000 2000","5000","Vượt 101 g"),test("1000 1000 2000","11000","Vượt đúng 500 g"),test("100000 100000 100000","99600000","Các giá trị giới hạn lớn nhất")]
};
const fmt=n=>String(n).padStart(2,"0");
function timeText(n){return fmt(Math.floor(n/60))+":"+fmt(n%60)}
function mirrorSvg(start,end,minute,dem,checked,isMatch,title){
 const p=minute??start,h=fmt(Math.floor(p/60)),m=fmt(p%60),digits=h+m;
 let s=bg("Đồng hồ điện tử · đọc xuôi, đọc ngược",title)+r(21,80,598,147,"#fff","#a9c9d9",15)+t(38,103,"CA TRỰC: "+timeText(start)+" – "+timeText(end),13,"#527c8d","start");
 const xs=[157,230,357,430];
 s+=`<g data-minute="${p}" data-match="${isMatch===null?"":isMatch?1:0}">`;
 for(let i=0;i<4;i++){const pair=digits[i]===digits[3-i];s+=r(xs[i],115,58,59,isMatch===null?"#e7f0f4":pair?"#cbece1":"#f5dbd2",pair?"#75baa8":"#d7a59a",11)+t(xs[i]+29,155,digits[i],35,isMatch===null?"#3c7388":pair?"#268b79":"#b37365");}
 s+=t(320,153,":",31,"#6a94a7");
 if(isMatch!==null){s+=path("M186 184v10h273v-10",digits[0]===digits[3]?"#53a998":"#cb8a7b",3)+path("M259 180v8h127v-8",digits[1]===digits[2]?"#53a998":"#cb8a7b",3);}
 s+=t(320,216,isMatch===null?"Chưa kiểm phút nào":isMatch?"Hai cặp chữ số trùng nhau":"Không đối xứng",14,isMatch?"#178674":"#7b8190")+"</g>";
 s+=r(21,240,291,60,"#e4eff9","#b1ccdd",13)+r(328,240,291,60,"#e1f4e9","#acd7c2",13)+t(166,258,"SỐ PHÚT ĐÃ DUYỆT",12,"#537e93")+t(166,289,checked+" / "+(end-start+1),22,"#2b7190")+t(473,258,"MỐC ĐỐI XỨNG",12,"#538779")+t(473,289,dem,26,"#178674");
 return s;
}
const TG004={
 metric:{key:"dem",label:"Mốc đối xứng đã đếm"},
 hook:"Đồng hồ đối xứng khi hai chữ số giờ đảo lại đúng hai chữ số phút; kiểm cả phút bắt đầu lẫn phút kết thúc.",
 concept:[{title:"Giữ đủ bốn chữ số",text:"00:00, 01:10, 12:21 là đối xứng. Giờ hoặc phút chỉ một chữ số vẫn phải hiểu có số 0 ở trước."},{title:"Mỗi thời điểm là một tổng phút",text:"h×60+m giúp duyệt liên tục qua ranh giới giữa hai giờ."},{title:"Hai cặp chữ số trùng nhau",text:"Hàng chục giờ = hàng đơn vị phút và hàng đơn vị giờ = hàng chục phút. Cả hai điều kiện phải đúng."}],
 strategy:[{title:"Đổi hai mốc sang phút",formula:"bd = h1 * 60 + m1; kt = h2 * 60 + m2",text:"Mốc từ 0 đến 1.439 phút của cùng ngày."},{title:"Duyệt cả hai đầu",formula:"for t in range(bd, kt + 1):",text:"range thường không gồm điểm cuối, nên cần kt+1 để xét cả phút kết thúc."},{title:"Tách và kiểm đối xứng",formula:"h = t // 60; m = t % 60; h//10 == m%10 and h%10 == m//10",text:"Nếu cả hai cặp bằng nhau thì tăng dem một lần. Sau cùng in dem."}],
 python:`h1, m1 = map(int, input().split())
h2, m2 = map(int, input().split())
bd = h1 * 60 + m1
kt = h2 * 60 + m2
dem = 0
for t in range(bd, kt + 1):
    h = t // 60
    m = t % 60
    if h // 10 == m % 10 and h % 10 == m // 10:
        dem += 1
print(dem)`,
 parse(raw){const a=exact(raw,2);if(a.some(v=>v.length!==2))throw Error("Mỗi dòng gồm giờ và phút.");const [[h1,m1],[h2,m2]]=a;if(h1>23||h2>23||m1>59||m2>59||h1*60+m1>h2*60+m2)throw Error("Giờ từ 0–23, phút từ 0–59 và mốc đầu không muộn hơn mốc cuối.");return [h1,m1,h2,m2]},
 trace([h1,m1,h2,m2]){
  const bd=h1*60+m1,kt=h2*60+m2;let minute=null,dem=0,checked=0,match=null,frames=[];
  const add=(line,title,detail)=>frames.push(frame(line,title,detail,{h1,m1,h2,m2,bd,kt,t:minute??"—",h:minute===null?"—":Math.floor(minute/60),m:minute===null?"—":minute%60,da_xet:checked,dem},mirrorSvg(bd,kt,minute,dem,checked,match,title)));
  add(5,"Đổi hai mốc thành phút","Bắt đầu "+bd+", kết thúc "+kt+". Cần duyệt đúng "+(kt-bd+1)+" phút gồm cả hai đầu.");
  const history=[];for(let q=bd;q<=kt;q++){const h=Math.floor(q/60),m=q%60,ok=Math.floor(h/10)===m%10&&h%10===Math.floor(m/10);if(ok)dem++;history.push({q,dem,ok});}
  const set=h=>{minute=h.q;dem=h.dem;checked=minute-bd+1;match=h.ok};
  let gapStart=null,gapEnd=null;
  const flush=()=>{if(gapStart===null)return;set(gapEnd);const n=gapEnd.q-gapStart.q+1;add(9,"Gộp "+n+" phút không đối xứng","Đã kiểm thật từng phút từ "+timeText(gapStart.q)+" đến "+timeText(gapEnd.q)+" (kể cả hai đầu nhóm); không có mốc đối xứng. Hình hiển thị phút cuối nhóm.");gapStart=gapEnd=null};
  history.forEach((h,i)=>{if(h.ok||i<3||i>=history.length-2||history.length<=8){flush();set(h);add(h.ok?10:9,timeText(h.q)+(h.ok?" · đối xứng":" · không đối xứng"),h.ok?"Hai cặp chữ số bằng nhau. Tăng đếm thành "+dem+".":"Có ít nhất một cặp chữ số không bằng nhau, không tăng đếm.");}else{if(gapStart===null)gapStart=h;gapEnd=h;}});
  flush();add(11,"In số mốc đối xứng","Đã xét đủ "+checked+" phút; có "+dem+" mốc đối xứng.");
  return {output:String(dem),frames};
 },
 quiz:[quiz("00:00 có phải thời điểm đối xứng? (YES/NO)","YES","00 đảo lại vẫn là 00."),quiz("02:20 có nằm trong khoảng 00:00 đến 02:30? (YES/NO)","YES","02:20 trước mốc kết thúc và đối xứng."),quiz("Từ 00:00 đến 02:30 có mấy thời điểm đối xứng?",3,"00:00, 01:10, 02:20.")],
 mistake:{wrong:"Dùng range(bd, kt), không xét phút cuối.",why:"Đề tính cả hai mốc. Khoảng 01:00 đến 01:10 phải tính luôn 01:10.",input:"1 0\n1 10",wrongOutput:"0"},
 challenge:{input:"23 32\n23 32",output:"1",why:"Chỉ có một phút, chính là 23:32 đối xứng; cả hai mốc được tính."},
 tests:[test("0 0\n2 30","3","Ví dụ 1"),test("10 0\n15 55","6","Ví dụ 2"),test("0 0\n0 0","1","Cùng mốc đối xứng"),test("0 1\n0 1","0","Cùng mốc không đối xứng"),test("1 0\n1 10","1","Tính mốc cuối"),test("1 10\n1 11","1","Tính mốc đầu"),test("5 50\n6 59","1","Giờ 06 không có phút 60"),test("20 0\n23 59","4","Bốn mốc cuối ngày"),test("23 32\n23 32","1","Cùng mốc cuối ngày đặc biệt"),test("0 0\n23 59","16","Toàn bộ 1.440 phút")]
};
function layerSvg(X,tang,cuoi,title){
 const dau=cuoi-tang+1,found=X>=dau&&X<=cuoi;
 let s=bg("Thẻ số tam giác · xác định tầng",title)+r(21,79,390,221,"#fff","#a9c9d9",15)+r(425,79,194,221,"#fff","#a9c9d9",15);
 if(tang<=5){
  for(let k=1;k<=tang;k++){const start=k*(k-1)/2+1,ww=43,left=216-k*ww/2,y=100+(k-1)*36;
   for(let j=0;j<k;j++){const num=start+j,active=num===X,x=left+j*ww;
    s+=`<g data-card-number="${num}" data-layer="${k}" data-target="${active?1:0}">`+r(x+2,y,39,31,active?"#f6d386":k===tang?"#bfe7da":"#e3eef5",active?"#d09d45":"#a5c9cc",6)+t(x+21.5,y+21,num,16,active?"#95662c":"#356b7b")+"</g>";
   }
  }
 }else{
  s+=`<path d="M216 91 L58 227 H374Z" fill="#dbeee6" stroke="#9bc7b5" stroke-width="1.6"/>`+t(216,120,"Gộp "+(tang-3)+" tầng trước",13,"#507f76");
  for(let k=tang-2;k<=tang;k++){const from=k*(k-1)/2+1,to=k*(k+1)/2,y=145+(k-tang+2)*43,active=k===tang&&found;
   s+=`<g data-layer="${k}" data-from="${from}" data-to="${to}" data-target="${active?1:0}">`+r(42,y,348,35,active?"#fae5b4":k===tang?"#cce9dd":"#e5f0f4",active?"#d6a961":"#a8c9c9",9)+t(56,y+23,"Tầng "+k,14,"#386e7b","start")+t(376,y+23,from+" – "+to,17,"#2c6379","end")+"</g>";
  }
 }
 s+=t(216,293,tang<=5?"Vàng: thẻ X khi đã gặp":"Hiện 3 dải tầng cuối, không vẽ từng thẻ",12,"#64828e");
 const rows=[["THẺ CẦN TÌM",X],["TẦNG ĐANG XÉT",tang],["SỐ ĐẦU – CUỐI",dau+"–"+cuoi],["TRẠNG THÁI",found?"Đã tìm thấy":"Còn ở phía dưới"]];
 rows.forEach((v,i)=>{const yy=101+i*50;s+=t(522,yy,v[0],11,"#628391")+t(522,yy+25,v[1],i===3?15:String(v[1]).length>10?16:22,i===3&&found?"#b38334":"#286781")});
 return s;
}
const DS007={
 metric:{key:"tang",label:"Tầng đang xét"},
 hook:"Tầng k có đúng k thẻ; cứ cộng số thẻ từng tầng đến khi số cuối đạt hoặc vượt X.",
 concept:[{title:"Tầng 1 bắt đầu ở số 1",text:"Tầng 2 gồm số 2,3; tầng 3 gồm 4,5,6. Mỗi tầng mới có thêm một thẻ so với tầng trước."},{title:"Số cuối tầng là tổng cộng dồn",text:"Số cuối tầng k là 1+2+...+k. Có thể tính bằng cách lấy số cuối tầng trước cộng k."},{title:"Dừng ngay tại tầng chứa X",text:"Nếu số cuối tầng ≥ X thì dừng; khi đó số cuối tầng trước < X, nên X thuộc đúng tầng hiện tại."}],
 strategy:[{title:"Bắt đầu tầng 1",formula:"tang = 1; cuoi_tang = 1",text:"Tầng đầu chỉ có số 1."},{title:"Thêm tầng khi chưa tới X",formula:"while cuoi_tang < X: tang += 1; cuoi_tang += tang",text:"Cập nhật đúng số tầng và số cuối tầng mới."},{title:"In tầng tìm được",formula:"print(tang)",text:"Dấu < giúp dừng khi X bằng số cuối tầng; không chuyển sang tầng tiếp theo."}],
 python:`X = int(input())
tang = 1
cuoi_tang = 1
while cuoi_tang < X:
    tang += 1
    cuoi_tang += tang
print(tang)`,
 parse(raw){const [a]=exact(raw,1);if(a.length!==1||a[0]<1||a[0]>1000000)throw Error("Một số nguyên X từ 1 đến 1.000.000.");return a[0]},
 trace(X){let tang=1,cuoi=1,frames=[],histo=[];
  const add=(line,title,detail)=>frames.push(frame(line,title,detail,{X,tang,cuoi_tang:cuoi,dau_tang:cuoi-tang+1},layerSvg(X,tang,cuoi,title)));
  add(3,"Bắt đầu tầng 1","Tầng 1 chứa thẻ 1; số cuối tầng là 1.");
  while(cuoi<X){tang++;cuoi+=tang;histo.push({tang,cuoi});}
  histo.forEach((h,i)=>{tang=h.tang;cuoi=h.cuoi;const last=histo.length;
   if(i<5||i>=last-3||last<=9){add(6,"Xét tầng "+tang,"Tầng "+tang+" chứa các số từ "+(cuoi-tang+1)+" đến "+cuoi+". "+(cuoi>=X?"Đã tìm được X.":"Chưa tới X, chuyển tầng sau."));}
   else if(i===last-4){const first=histo[5].tang;add(6,"Gộp "+(i-4)+" tầng liên tiếp","Đã chạy thật phép cộng từng tầng "+first+" đến "+tang+"; số cuối hiện là "+cuoi+". Chỉ hiển thị dải 3 tầng cuối để không vẽ quá nhiều thẻ.");}
  });
  add(7,"In tầng chứa X","Số cuối tầng trước "+(cuoi-tang)+" < "+X+" ≤ "+cuoi+"; X thuộc tầng "+tang+".");
  return {output:String(tang),frames};
 },
 quiz:[quiz("Tầng 2 có số cuối là bao nhiêu?",3,"1+2=3."),quiz("Tầng 3 có số cuối là bao nhiêu?",6,"3+3=6."),quiz("Thẻ 5 nằm ở tầng nào?",3,"3 < 5 ≤ 6.")],
 mistake:{wrong:"Dùng while cuoi_tang <= X, chuyển tầng khi X bằng số cuối.",why:"Nếu X đã bằng số cuối tầng thì X nằm ngay ở tầng này, không được chuyển sang tầng sau.",input:"6",wrongOutput:"4"},
 challenge:{input:"1000000",output:"1414",why:"Tầng 1413 kết thúc ở 998991; tầng 1414 kết thúc ở 1000405, chứa số 1000000."},
 tests:[test("5","3","Ví dụ 1"),test("11","5","Ví dụ 2"),test("1","1","Thẻ đầu"),test("2","2","Đầu tầng 2"),test("3","2","Cuối tầng 2"),test("4","3","Đầu tầng 3"),test("6","3","Cuối tầng 3"),test("10","4","Cuối tầng 4"),test("1000","45","Gần giới hạn nhỏ"),test("1000000","1414","Giới hạn lớn nhất")]
};
const lessons={TT006,TG004,DS007};
if(typeof module==="object"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
