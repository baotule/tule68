(function(root){
"use strict";
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const t=(x,y,v,size=17,fill="#224d68",anchor="middle",weight=700)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" fill="${fill}" font-weight="${weight}">${esc(v)}</text>`;
const r=(x,y,w,h,fill,stroke="none",rx=13)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>`;
const path=(d,stroke,width=3,extra="")=>`<path class="cross-highlight" data-draw="true" pathLength="1" d="${d}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" fill="none" ${extra}/>`;
const bg=(title,subtitle)=>r(0,0,640,320,"#e8f5f7","#a9cedb",22)+r(15,14,610,53,"#d8eaf4","none",15)+t(320,35,title,21,"#1f486e")+t(320,55,subtitle,13,"#446781");
function ints(s){const a=s.trim().split(/\s+/);if(!a.length||a.some(x=>!/^\d+$/.test(x)))throw Error("Chỉ nhập số nguyên không âm.");const n=a.map(Number);if(n.some(x=>!Number.isSafeInteger(x)))throw Error("Số vượt giới hạn dữ liệu.");return n}
function exactLines(raw,count){const lines=String(raw).trim().split(/\r?\n/);if(lines.length!==count)throw Error("Cần đúng "+count+" dòng như định dạng đề.");return lines.map(ints)}
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const test=(input,output,why)=>({input,output,why});
const quiz=(prompt,answer,why)=>({prompt,answer:String(answer),why});
function clockSvg(H,M,K,tong,phut,gio,mm,stage){
 let s=bg("Đồng hồ ga · 24 giờ",stage);
 const isNew=gio!==null&&mm!==null,hour=isNew?gio:H,minute=isNew?mm:M;
 const cx=148,cy=168,rr=76;
 s+=r(22,78,252,203,"#fff","#a8cade",18)+`<circle cx="${cx}" cy="${cy}" r="${rr}" fill="#ecf6f9" stroke="#81aac1" stroke-width="4"/>`;
 for(let i=0;i<12;i++){const a=i*Math.PI/6-Math.PI/2;const x1=cx+Math.cos(a)*(rr-8),y1=cy+Math.sin(a)*(rr-8),x2=cx+Math.cos(a)*(rr-17),y2=cy+Math.sin(a)*(rr-17);s+=`<path d="M${x1} ${y1} L${x2} ${y2}" stroke="#648aa1" stroke-width="3"/>`}
 const a=(hour%12+minute/60)*Math.PI/6-Math.PI/2,b=minute*Math.PI/30-Math.PI/2;
 s+=path(`M${cx} ${cy} L${cx+Math.cos(a)*45} ${cy+Math.sin(a)*45}`,"#245c80",6)+path(`M${cx} ${cy} L${cx+Math.cos(b)*61} ${cy+Math.sin(b)*61}`,"#e19945",4)+`<circle cx="${cx}" cy="${cy}" r="6" fill="#245c80"/>`;
 const shown=gio!==null&&mm!==null?String(gio).padStart(2,"0")+":"+String(mm).padStart(2,"0"):String(H).padStart(2,"0")+":"+String(M).padStart(2,"0");
 s+=t(cx,267,shown+(isNew?" · mới":" · ban đầu"),19,"#245c80"); 
 s+=r(289,78,329,203,"#fff","#a8cade",18);
 const items=[["GIỜ BAN ĐẦU",H+" giờ "+M+" phút"],["THÊM",K+" phút"],["TỔNG PHÚT",tong===null?"—":tong],["TRONG NGÀY",phut===null?"—":phut+" phút"],["GIỜ · PHÚT MỚI",gio===null?"—":gio+" giờ "+(mm===null?"…":mm+" phút")]];
 items.forEach((x,i)=>{let y=99+i*39;s+=t(305,y,x[0],11,"#5d8093","start")+t(603,y+18,x[1],19,i===4?"#148278":"#204e70","end")});
 s+=t(320,304,"1 ngày = 24 giờ = 1.440 phút",16,"#377287");
 return s;
}
const TG002={
 metric:{key:"phut",label:"Phút trong ngày"},
 hook:"Một vòng 24 giờ; đổi tất cả sang phút để chiếc đồng hồ tự quay về nửa đêm.",
 concept:[{title:"Mỗi giờ có 60 phút",text:"8 giờ 20 phút là 8 × 60 + 20 = 500 phút tính từ 0 giờ."},{title:"Mỗi ngày có 1.440 phút",text:"Đồng hồ chỉ hiển thị thời gian trong ngày. Khi tổng phút vượt một ngày thì bỏ các ngày trọn."},{title:"Tách lại giờ và phút",text:"Lấy thương khi chia 60 cho số giờ, lấy số dư cho số phút. Không in số giờ vượt 23."}],
 strategy:[{title:"Cộng theo cùng đơn vị",formula:"tong = H * 60 + M + K",text:"Đổi giờ thành phút rồi cộng phút hiện tại và số phút chờ."},{title:"Quay về ngày hiện tại",formula:"phut = tong % 1440",text:"Bỏ mọi ngày trọn; số phút còn lại luôn từ 0 đến 1.439."},{title:"Tách giờ và phút",formula:"gio = phut // 60; phut_moi = phut % 60",text:"In số giờ và phút trên cùng dòng, cách nhau dấu cách."}],
 python:`H = int(input())
M = int(input())
K = int(input())
tong = H * 60 + M + K
phut = tong % 1440
gio = phut // 60
phut_moi = phut % 60
print(gio, phut_moi)`,
 parse(raw){const a=exactLines(raw,3);if(a.some(x=>x.length!==1))throw Error("Mỗi dòng chỉ có một số.");const [H,M,K]=a.map(x=>x[0]);if(H>23||M>59||K<1||K>1000000)throw Error("H từ 0–23, M từ 0–59, K từ 1–1.000.000.");return [H,M,K]},
 trace(data){const [H,M,K]=data;let tong=null,phut=null,gio=null,mm=null,frames=[];
  const add=(line,title,detail)=>frames.push(frame(line,title,detail,{H,M,K,tong:tong??"—",phut:phut??"—",gio:gio??"—",phut_moi:mm??"—"},clockSvg(H,M,K,tong,phut,gio,mm,title)));
  add(3,"Đọc thời điểm","Đồng hồ đang ở "+H+" giờ "+M+" phút. Cộng thêm "+K+" phút.");
  tong=H*60+M+K;add(4,"Cộng tổng số phút",H+" × 60 + "+M+" + "+K+" = "+tong+".");
  phut=tong%1440;add(5,"Bỏ số ngày trọn",tong+" % 1440 = "+phut+"; đã bỏ "+Math.floor(tong/1440)+" ngày trọn.");
  gio=Math.floor(phut/60);add(6,"Tìm giờ mới",phut+" // 60 = "+gio+" giờ.");
  mm=phut%60;add(7,"Tìm phút mới",phut+" % 60 = "+mm+" phút.");
  add(8,"In giờ và phút","Đồng hồ hiển thị "+gio+" giờ "+mm+" phút.");
  return {output:gio+" "+mm,frames};
 },
 quiz:[quiz("8 giờ 20 phút tính từ 0 giờ là bao nhiêu phút?",500,"8 × 60 + 20 = 500."),quiz("Cộng thêm 125 phút, tổng là bao nhiêu?",625,"500 + 125 = 625."),quiz("Tách 625 phút thành giờ và phút (hai số cách nhau).","10 25","625 // 60 = 10 và 625 % 60 = 25.")],
 mistake:{wrong:"Tính giờ = tong // 60 nhưng quên lấy dư 1440 trước.",why:"Đồng hồ 24 giờ quay về 0 giờ sau nửa đêm; kết quả 24 giờ 15 phút không hợp lệ.",input:"23\n45\n30",wrongOutput:"24 15"},
 challenge:{input:"22\n50\n1500",output:"23 50",why:"1.500 = 1.440 + 60, tức một ngày trọn và thêm 1 giờ."},
 tests:[test("8\n20\n125","10 25","Ví dụ 1"),test("23\n45\n30","0 15","Ví dụ 2"),test("0\n0\n1","0 1","Thời điểm nhỏ nhất"),test("23\n59\n1","0 0","Nửa đêm"),test("1\n59\n1","2 0","Phút sang giờ"),test("0\n0\n1440","0 0","Đúng một ngày"),test("5\n20\n2880","5 20","Hai ngày"),test("22\n50\n1500","23 50","Một ngày và một giờ"),test("0\n0\n1000000","10 40","K lớn nhất"),test("23\n59\n1000000","10 39","Các giới hạn tối đa")]
};
function gardenSvg(N,x,min,best,focus,title,complete=false){
 let s=bg("Vườn hoa · nước lan từ vòi",title),scale=p=>N===1?320:41+(p-1)*558/(N-1);
 s+=r(22,81,596,156,"#fff","#a8c9d4",16)+r(37,130,566,50,"#e0efe0","none",10);
 const sampleCount=Math.min(N,30),radius=Math.max(0,min-1);let j=0;
 const pos=Array.from({length:sampleCount},(_,i)=>N<=30?i+1:Math.round(1+i*(N-1)/(sampleCount-1)));
 pos.forEach(p=>{
  while(j+1<x.length && Math.abs(x[j+1]-p)<=Math.abs(x[j]-p))j++;
  const wet=Math.abs(x[j]-p)<=radius,cx=scale(p),fill=wet?"#65bba8":"#b9d58a";
  s+=`<circle data-luong="${p}" data-wet="${wet?1:0}" data-minute="${min}" cx="${cx}" cy="155" r="${N<=10?12:N<=20?8:5}" fill="${fill}" stroke="${wet?"#2b938d":"#80a650"}" stroke-width="1.5"/>`;
  if(N<=16)s+=t(cx,178,p,11,"#3a596a");
 });
 const focusX=focus?focus.points:[], activeSet=new Set([x[0],x[x.length-1],...focusX]);
 if(x.length<=14)x.forEach(p=>activeSet.add(p));
 [...activeSet].sort((a,b)=>a-b).forEach(p=>{const xp=scale(p);s+=`<circle cx="${xp}" cy="117" r="5.5" fill="#1d90bc"/><path d="M${xp} 123V143" stroke="#1d90bc" stroke-width="2.8" stroke-linecap="round"/>`;});
 if(focus){const [a,b]=focus.span;s+=path(`M${scale(a)} 190v9H${scale(b)}v-9`,"#df8b37",3);}
 s+=t(39,101,"1",13,"#567a89","start")+t(601,101,N,13,"#567a89","end");
 s+=t(320,223,N>30?"Sơ đồ tỷ lệ · "+sampleCount+" luống mẫu (xanh ngọc = ướt) · "+x.length+" vòi":(complete?"Tất cả luống có nước.":"Xanh ngọc = có nước ở phút "+min),13,"#416d80");
 s+=r(22,249,289,50,"#e4f5ef","#99d2c1",12)+r(328,249,290,50,"#fff2d8","#e4c68d",12)+t(165,269,"PHÚT ĐANG XÉT",12,"#377d77")+t(165,291,min,22,"#157b72")+t(473,269,"MỐC LỚN NHẤT ĐÃ TÍNH",12,"#a27136")+t(473,291,best===null?"—":best,22,"#915d18");
 return s;
}
const MP003={
 metric:{key:"ans",label:"Mốc thời gian đã xét (phút)"},
 hook:"Vùng nước lan đều mỗi phút; tìm luống xa vòi gần nhất để biết lúc nào tất cả vườn đủ nước.",
 concept:[{title:"Phút 1 đã có nước",text:"Chỗ đặt vòi ướt ngay ở phút 1, không phải phút 0. Luống xa vòi gần nhất d ô cần d + 1 phút."},{title:"Hai đầu vườn",text:"Đầu trái chỉ cần vòi đầu tiên: x[0] phút. Đầu phải chỉ cần vòi cuối: N − x[K−1] + 1 phút."},{title:"Ở giữa hai vòi",text:"Nước lan từ cả hai phía. Luống ở xa nhất có khoảng cách bằng phần nguyên của một nửa khoảng cách hai vòi."}],
 strategy:[{title:"Tính thời gian hai đầu",formula:"ans = max(x[0], N - x[K-1] + 1)",text:"Đầu trái và phải có thể là nơi lâu ướt nhất."},{title:"Duyệt các khoảng giữa",formula:"t = (x[i] - x[i-1]) // 2 + 1",text:"Chỉ xét các vòi kề nhau nên không cần mô phỏng từng phút trên 100.000 luống."},{title:"Giữ thời gian lớn nhất",formula:"ans = max(ans, t)",text:"Toàn bộ vườn chỉ ướt khi cả đầu trái, đầu phải và mọi đoạn giữa đã ướt."}],
 python:`N, K = map(int, input().split())
x = list(map(int, input().split()))
trai = x[0]
phai = N - x[K - 1] + 1
ans = max(trai, phai)
for i in range(1, K):
    t = (x[i] - x[i - 1]) // 2 + 1
    ans = max(ans, t)
print(ans)`,
 parse(raw){const [first,x]=exactLines(raw,2);if(first.length!==2)throw Error("Dòng 1 gồm N và K.");const [N,K]=first;if(N<1||N>100000||K<1||K>N)throw Error("1 ≤ K ≤ N ≤ 100.000.");if(x.length!==K||x.some((p,i)=>p<1||p>N||(i>0&&p<=x[i-1])))throw Error("Dòng 2 có đúng K vị trí tăng dần, từ 1 đến N.");return {N,K,x}},
 trace({N,K,x}){let trai=null,phai=null,ans=null,i=null,val=null,frames=[],worst=null,focus=null,minute=1;
   const xDisplay=K<=12?x.join(" "):x.slice(0,5).join(" ")+" … "+x.slice(-4).join(" ")+" ("+K+" vòi)";
   const add=(line,title,detail,complete=false)=>frames.push(frame(line,title,detail,{N,K,x:xDisplay,trai:trai??"—",phai:phai??"—",i:i??"—",t:val??"—",ans:ans??"—"},gardenSvg(N,x,minute,ans,focus,title,complete)));
   add(2,"Phút 1 · vòi bắt đầu","Vòi tại các vị trí cho trước có nước; các luống cách vòi một ô cần thêm một phút.");
   trai=x[0];phai=N-x[K-1]+1;ans=Math.max(trai,phai);
   worst=trai>=phai?{points:[x[0]],span:[1,x[0]]}:{points:[x[K-1]],span:[x[K-1],N]};
   focus=worst;minute=ans;add(5,"Kiểm hai đầu","Đầu trái cần "+trai+" phút, đầu phải "+phai+" phút. Giữ mốc "+ans+".");
   let group=0,start=0;
   for(let q=1;q<K;q++){
     i=q;val=Math.floor((x[q]-x[q-1])/2)+1;focus={points:[x[q-1],x[q]],span:[x[q-1],x[q]]};
     if(val>ans){ans=val;worst=focus}minute=val;
     if(q<=5||q>=K-3){add(8,"Đoạn giữa vòi "+q+" và "+(q+1),"Hai vòi tại "+x[q-1]+" và "+x[q]+": khoảng cách "+(x[q]-x[q-1])+". Đoạn này cần "+val+" phút; mốc lớn nhất "+ans+".")}
     else{if(!group)start=q;group++;if(q===K-4){focus=worst;minute=ans;add(8,"Gộp "+group+" khoảng giữa","Đã tính thật các cặp từ cặp "+start+" tới cặp "+q+". Mốc lớn nhất sau nhóm là "+ans+" phút; nét cam đánh dấu đoạn đạt mốc.")}}
   }
   focus=worst;minute=ans;add(9,"Toàn bộ vườn đủ nước","Mọi luống đều có nước ở phút "+ans+". Trước đó, đoạn đạt mốc lớn nhất vẫn còn luống chưa ướt.",true);
   return {output:String(ans),frames};
 },
 quiz:[quiz("7 luống, vòi tại 2 và 6: cần mấy phút đến luống đầu tiên?",2,"Luống 1 cách vòi 2 một ô, tức 1 + 1 phút."),quiz("Khoảng giữa vòi 2 và vòi 6 cần mấy phút?",3,"(6 − 2) // 2 + 1 = 3."),quiz("Toàn bộ 7 luống cần ít nhất mấy phút?",3,"Lấy max(2, 2, 3) = 3.")],
 mistake:{wrong:"Tính khoảng cách xa nhất mà không cộng 1 phút.",why:"Phút thứ 1 nước đã tưới tại vòi; đi xa 2 ô cần đến phút 3, không phải phút 2.",input:"7 2\n2 6",wrongOutput:"2"},
 challenge:{input:"13 3\n1 6 13",output:"4",why:"Hai đầu cần 1 phút; đoạn 1–6 cần 5 // 2 + 1 = 3; đoạn 6–13 cần 7 // 2 + 1 = 4."},
 tests:[test("7 2\n2 6","3","Ví dụ 1"),test("10 2\n4 9","4","Ví dụ 2"),test("1 1\n1","1","Một luống có vòi"),test("5 1\n1","5","Một vòi đầu trái"),test("5 1\n5","5","Một vòi đầu phải"),test("5 1\n3","3","Một vòi chính giữa"),test("5 5\n1 2 3 4 5","1","Mọi luống có vòi"),test("8 2\n1 8","4","Khoảng lẻ"),test("9 2\n1 9","5","Khoảng chẵn"),test("13 3\n1 6 13","4","Nhiều khoảng"),test("100000 1\n1","100000","N lớn nhất")]
};
function carton(x,y,color="#6aa9c7"){return `<g><path d="M${x} ${y+12}l9 -12h28l9 12v43h-46z" fill="${color}" stroke="#527d8f" stroke-width="1.2"/><path d="M${x} ${y+12}h46M${x+10} ${y}v12" fill="none" stroke="#f3f9fc" stroke-width="2"/><rect x="${x+9}" y="${y+24}" width="28" height="19" rx="4" fill="#f1fbff"/><path d="M${x+23} ${y+33}v-3m-4 3h8" stroke="#6caaa4" stroke-width="2"/></g>`}
function milkSvg(N,K,total,v,doi,before,round,title){
 let s=bg("Góc xanh · đổi vỏ hộp sữa",title);
 const cards=[{x:23,label:"VỎ TRƯỚC",n:before??v,c:"#e8b973"},{x:228,label:"HỘP MỚI",n:doi??0,c:"#69b7c8"},{x:433,label:"VỎ HIỆN CÓ",n:v,c:"#97cba5"}];
 cards.forEach((c,i)=>{s+=r(c.x,80,184,129,"#fff","#bad3dc",15)+t(c.x+92,101,c.label,13,"#507887")+carton(c.x+69,109,c.c)+t(c.x+92,189,c.n,Math.min(28,String(c.n).length>6?23:28),"#234f69")});
 s+=path("M207 144h18m-7 -7 7 7-7 7","#d18d46",3)+path("M412 144h18m-7 -7 7 7-7 7","#4e9a8b",3);
 s+=r(23,223,300,76,"#e4f5ec","#9fcfba",15)+r(338,223,279,76,"#fff0d3","#e3c68e",15);
 s+=t(173,245,"TỔNG HỘP ĐÃ UỐNG",13,"#488979")+t(173,281,total,27,"#16766b")+t(477,245,"CẦN "+K+" VỎ / HỘP",13,"#946c31")+t(477,281,"Vòng đổi "+round,22,"#90622a");
 return s;
}
const TT003={
 metric:{key:"tong_sua",label:"Tổng hộp đã uống"},
 hook:"Mỗi hộp đổi được uống xong lại góp thêm một vỏ, vì vậy hãy tiếp tục khi vẫn đủ vỏ.",
 concept:[{title:"Ban đầu uống N hộp",text:"Uống xong N hộp ban đầu thì có N vỏ hộp rỗng."},{title:"Đổi và uống xong",text:"Mỗi K vỏ đổi một hộp mới. Khi uống hộp mới, lại có thêm một vỏ dùng cho vòng sau."},{title:"Dừng khi thiếu vỏ",text:"K ≥ 2 nên sau mỗi vòng số vỏ giảm. Không mượn thêm vỏ hay đổi phần lẻ."}],
 strategy:[{title:"Khởi tạo",formula:"tong_sua = N; vo_hop = N",text:"Ban đầu tổng đã uống và số vỏ đều là N."},{title:"Đổi nhiều hộp cùng lúc",formula:"doi = vo_hop // K",text:"Đổi được số hộp bằng thương chia K. Uống toàn bộ các hộp mới, cộng vào tổng."},{title:"Gom vỏ lại",formula:"vo_hop = vo_hop % K + doi",text:"Vỏ mới bằng số dư chưa đổi cộng vỏ từ hộp mới. Lặp đến khi nhỏ hơn K."}],
 python:`N, K = map(int, input().split())
tong_sua = N
vo_hop = N
while vo_hop >= K:
    doi = vo_hop // K
    tong_sua += doi
    vo_hop = vo_hop % K + doi
print(tong_sua)`,
 parse(raw){const [arr]=exactLines(raw,1);if(arr.length!==2)throw Error("Dòng duy nhất gồm hai số N K.");const [N,K]=arr;if(N<1||N>1000000||K<2||K>1000000)throw Error("N từ 1–1.000.000, K từ 2–1.000.000.");return [N,K]},
 trace([N,K]){let total=N,v=N,doi=null,before=null,round=0,frames=[];
 const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N,K,tong_sua:total,vo_hop:v,doi:doi??"—",vong_doi:round},milkSvg(N,K,total,v,doi,before,round,title)));
 add(3,"Uống N hộp ban đầu","Có "+v+" vỏ hộp, đã uống "+total+" hộp.");
 while(v>=K){round++;before=v;doi=Math.floor(v/K);total+=doi;const rem=v%K;v=rem+doi;add(7,"Đổi lượt "+round,before+" vỏ đổi được "+doi+" hộp, còn "+rem+" vỏ lẻ. Uống xong thêm "+doi+" vỏ: hiện có "+v+" vỏ; tổng đã uống "+total+".");}
 add(8,"Dừng khi thiếu vỏ","Hiện còn "+v+" vỏ, ít hơn "+K+". Tổng tối đa là "+total+" hộp.");
 return {output:String(total),frames};
 },
 quiz:[quiz("Có 10 vỏ, 3 vỏ đổi một hộp: lượt đầu đổi mấy hộp?",3,"10 // 3 = 3 hộp."),quiz("Sau khi uống 3 hộp mới, số vỏ là bao nhiêu?",4,"10 % 3 = 1 vỏ lẻ, cộng 3 vỏ mới = 4."),quiz("Tổng số hộp tối đa uống được?",14,"Đổi tiếp 1 hộp, còn 2 vỏ. Tổng 10 + 3 + 1 = 14.")],
 mistake:{wrong:"Chỉ đổi một lượt, rồi dừng mà không dùng các vỏ mới.",why:"Sau lượt đầu vẫn có 4 vỏ, đủ đổi thêm 1 hộp. Đề cho tiếp tục đổi tới khi không đủ.",input:"10 3",wrongOutput:"13"},
 challenge:{input:"21 5",output:"26",why:"21 vỏ đổi 4 hộp, vỏ hiện có 1 + 4 = 5. Đổi tiếp 1 hộp thì còn 1 vỏ. Tổng 21 + 4 + 1 = 26."},
 tests:[test("10 3","14","Ví dụ 1"),test("15 4","19","Ví dụ 2"),test("1 2","1","Chưa đủ vỏ"),test("2 2","3","Đúng đủ một lượt"),test("3 2","5","Nhiều vòng"),test("4 5","4","K lớn hơn N"),test("9 3","13","Vừa đủ lượt đầu"),test("21 5","26","Hai lượt"),test("1000000 2","1999999","N lớn, K nhỏ"),test("1000000 1000000","1000001","Hai giới hạn lớn nhất")]
};
const lessons={TG002,MP003,TT003};
if(typeof module==="object"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
