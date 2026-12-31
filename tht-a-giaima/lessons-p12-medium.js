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
function marbleSvg(N,k,con,win,title){
 const last=k===0?"—":k%2?"AN":"BINH",next=k%2?"BINH":"AN",possible=con>=k+1;
 let s=bg("Túi bi · rút tăng dần từng lượt",title)+r(21,79,309,220,"#fff","#a9c9d9",15)+r(345,79,274,220,"#fff","#a9c9d9",15);
 s+=`<path d="M109 105q40 17 79 0l-10 37q58 27 58 67q0 26-24 30H84q-24-4-24-30q0-40 58-67Z" fill="#e8d4ad" stroke="#b59c69" stroke-width="2"/><path d="M118 143h60" stroke="#b59c69" stroke-width="5" stroke-linecap="round"/>`;
 const sample=Math.min(con,12),palette=["#6dbdc0","#8cb0d9","#dfb36c","#a0c69e"];
 for(let j=0;j<sample;j++)s+=`<circle cx="${84+j%6*23}" cy="${185+Math.floor(j/6)*21}" r="8" fill="${palette[j%4]}" stroke="#6f909f" stroke-width="1"/>`;
 s+=`<g data-marbles-left="${con}" data-success="${k}" data-next="${next}">`+t(175,264,con+" viên còn lại",23,"#2b6e83")+t(175,285,con>12?"12 viên minh họa · tổng thật ghi trên":"Các viên bi còn trong túi",11,"#678596")+"</g>";
 const rows=[["LƯỢT THÀNH CÔNG",k],["VỪA RÚT XONG",last],["LƯỢT KẾ",next+" · cần "+(k+1)],["TRẠNG THÁI",win?"Thắng: "+win:possible?"Đủ bi":"Không đủ bi"]];
 rows.forEach((v,i)=>{const y=101+i*50;s+=t(482,y,v[0],11,"#628495")+t(482,y+25,v[1],i===2?18:22,i===3?"#b17c43":"#2a6e84")});
 return s;
}
const MP090={
 metric:{key:"con",label:"Số bi còn trong túi"},
 hook:"Mỗi lượt cần nhiều hơn một viên. Khi tới lượt mà không đủ bi, người ấy thua ngay; không rút phần còn thiếu.",
 concept:[{title:"Luân phiên lượt lẻ, lượt chẵn",text:"An đi các lượt 1,3,5…; Bình đi lượt 2,4,6…."},{title:"Chỉ rút khi đủ cả lượt",text:"Lượt k cần đúng k viên. Nếu túi còn ít hơn cần thì không rút thêm viên nào và trò chơi kết thúc."},{title:"Người cuối rút thành công thắng",text:"Đếm số lượt thành công k. Nếu k lẻ, lượt thành công cuối của An; nếu k chẵn, của Bình."}],
 strategy:[{title:"Khởi tạo túi bi",formula:"k = 0; con = N",text:"Chưa có lượt thành công."},{title:"Lặp nếu đủ lượt kế",formula:"while con >= k+1: k += 1; con -= k",text:"Tăng số lượt thành công trước, rồi trừ đúng số bi của lượt ấy."},{title:"Xác định người thắng",formula:"if k % 2 == 1: AN; else: BINH",text:"Lượt kế không đủ, người vừa rút thành công thắng; in tên và số bi dư."}],
 python:`N = int(input())
k = 0
con = N
while con >= k + 1:
    k += 1
    con -= k
if k % 2 == 1:
    win = "AN"
else:
    win = "BINH"
print(win, con)`,
 parse(raw){const [a]=exact(raw,1);if(a.length!==1||a[0]<1||a[0]>1000000)throw Error("N từ 1 đến 1.000.000.");return a[0]},
 trace(N){let k=0,con=N,win=null,frames=[],histo=[];
  const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N,k,con,luot_ke:k+1,win:win??"—"},marbleSvg(N,k,con,win,title)));
  add(3,"Khởi tạo túi bi","Có "+N+" viên, An đi trước.");
  while(con>=k+1){k++;con-=k;histo.push({k,con});}
  let prior=0;
  histo.forEach((h,i)=>{k=h.k;con=h.con;const len=histo.length;
   if(i<6||i>=len-4||len<=11){add(6,"Lượt "+k+" · "+(k%2?"AN":"BINH"),"Rút đúng "+k+" viên; còn "+con+" viên.");}
   else if(i===len-5){const start=histo[6].k;add(6,"Gộp "+(k-start+1)+" lượt thành công","Đã thực sự trừ từng lượt "+start+" tới "+k+". Còn "+con+" viên; người vừa rút cuối là "+(k%2?"AN":"BINH")+".");}
  });
  win=k%2?"AN":"BINH";add(k%2?8:10,"Lượt kế không đủ bi","Lượt "+(k+1)+" cần "+(k+1)+" nhưng chỉ còn "+con+". "+(k%2?"BINH":"AN")+" thua; "+win+" thắng.");
  add(11,"In người thắng và số bi dư","In "+win+" "+con+".");
  return {output:win+" "+con,frames};
 },
 quiz:[quiz("N=8: sau lượt 1 An rút 1 còn bao nhiêu?",7,"8−1=7."),quiz("Sau 3 lượt thành công, đã rút tổng bao nhiêu viên?",6,"1+2+3=6, còn 2."),quiz("Lượt 4 Bình thiếu bi, in gì?","AN 2","An vừa rút thành công lượt 3; còn 2 viên.")],
 mistake:{wrong:"Xác định người tới lượt không đủ bi là người thắng.",why:"Người không đủ bi thua. Người vừa hoàn thành lượt trước mới thắng.",input:"8",wrongOutput:"BINH 2"},
 challenge:{input:"10",output:"BINH 0",why:"1+2+3+4=10; Bình rút thành công lượt 4, An không đủ lượt 5. Còn 0 viên."},
 tests:[test("8","AN 2","Ví dụ 1"),test("5","BINH 2","Ví dụ 2"),test("1","AN 0","Một viên"),test("2","AN 1","Thiếu lượt 2"),test("3","BINH 0","Đủ hai lượt"),test("6","AN 0","Đủ ba lượt"),test("9","AN 3","Thiếu lượt 4"),test("10","BINH 0","Đủ bốn lượt"),test("15","AN 0","Đủ năm lượt"),test("1000000","AN 1009","Giới hạn lớn nhất")]
};
function gridSvg(N,b,ngang,doc,tong,title){
 let s=bg("Lưới vuông · cộng đoạn nhiều bậc",title)+r(21,79,390,221,"#fff","#a9c9d9",15)+r(425,79,194,221,"#fff","#a9c9d9",15);
 if(b===null)s+=t(216,171,"Chuẩn bị xét bậc 1",24,"#2b7187");
 else if(b<=8){
  const step=Math.min(26,151/b),x=216-b*step/2,y=180-b*step/2;
  for(let i=0;i<=b;i++)for(let j=0;j<b;j++){s+=`<path data-segment-dir="h" d="M${x+j*step} ${y+i*step}h${step}" stroke="#71b4db" stroke-width="3" stroke-linecap="round"/>`+ `<path data-segment-dir="v" d="M${x+i*step} ${y+j*step}v${step}" stroke="#d9a369" stroke-width="3" stroke-linecap="round"/>`;}
  s+=t(216,282,"Lưới "+b+" × "+b+" ô: xanh ngang · cam dọc",13,"#5c8090");
 }else{
  s+=r(104,107,224,151,"#e1edf2","#9fbfc9",4)+path("M121 132H311M121 182H311M121 232H311","#71b4db",3)+path("M141 118V246M216 118V246M291 118V246","#d9a369",3)+t(216,180,b+" × "+b+" ô",26,"#2d7488")+t(216,282,"Sơ đồ đại diện · không vẽ từng đoạn của lưới lớn",12,"#5f8290");
 }
 const rows=[["BẬC ĐANG XÉT",b??"—"],["ĐOẠN NGANG",ngang??"—"],["ĐOẠN DỌC",doc??"—"],["TỔNG DỒN",tong]];
 rows.forEach((v,i)=>{const y=102+i*50;s+=t(522,y,v[0],11,"#648394")+t(522,y+25,v[1],i===3?(String(v[1]).length>8?21:26):22,i===3?"#168778":"#286b84")});
 return s;
}
const LH232={
 metric:{key:"tong",label:"Tổng đoạn cộng dồn"},
 hook:"Mỗi lưới bậc b có b×(b+1) đoạn ngang và từng ấy đoạn dọc; cộng riêng từng bậc từ 1 tới N.",
 concept:[{title:"Đoạn đơn vị của lưới",text:"Lưới bậc b có b hàng ô và b cột ô. Theo chiều ngang có b+1 đường, mỗi đường gồm b đoạn đơn vị."},{title:"Cộng cả ngang và dọc",text:"Số đoạn ngang và dọc bằng nhau: b×(b+1) mỗi loại. Tổng một bậc là 2×b×(b+1), khớp ví dụ bậc 1 có 4 đoạn, bậc 2 có 12 đoạn."},{title:"Cộng tất cả bậc riêng",text:"Không chỉ tính lưới lớn nhất. Phải lấy tổng của từng bậc b=1…N."}],
 strategy:[{title:"Khởi tạo tổng",formula:"tong = 0",text:"Chưa cộng lưới nào."},{title:"Tính từng bậc",formula:"doan = 2 * b * (b + 1)",text:"Hai hướng, mỗi hướng có b đường đoạn trên mỗi đường lưới và b+1 đường."},{title:"Cộng dồn",formula:"for b in range(1,N+1): tong += doan",text:"Lặp đủ từ 1 đến N; in tổng cuối."}],
 python:`N = int(input())
tong = 0
for b in range(1, N + 1):
    doan = 2 * b * (b + 1)
    tong += doan
print(tong)`,
 parse(raw){const [a]=exact(raw,1);if(a.length!==1||a[0]<1||a[0]>1000)throw Error("N từ 1 đến 1000.");return a[0]},
 trace(N){let b=null,doan=null,tong=0,frames=[];
  const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N,b:b??"—",doan:doan??"—",ngang:b===null?"—":b*(b+1),doc:b===null?"—":b*(b+1),tong},gridSvg(N,b,b===null?null:b*(b+1),b===null?null:b*(b+1),tong,title)));
  add(2,"Khởi tạo tổng","Chuẩn bị tính từ bậc 1 tới "+N+".");
  let group=0,start=0,old=0;
  for(let j=1;j<=N;j++){b=j;doan=2*b*(b+1);const before=tong;tong+=doan;
   if(j<=6||j>=N-3||N<=11)add(5,"Cộng bậc "+b,"Ngang "+b+"×"+(b+1)+" = "+(doan/2)+", dọc cũng "+(doan/2)+". Thêm "+doan+" đoạn; tổng "+tong+".");
   else{if(!group){start=j;old=before}group++;if(j===N-4)add(5,"Gộp "+group+" bậc","Đã cộng thật các bậc "+start+" tới "+j+", tăng "+(tong-old)+" đoạn. Hình ghi bậc cuối nhóm, tổng đúng "+tong+".");}
  }
  add(6,"In tổng số đoạn","Tổng của tất cả lưới bậc 1…"+N+" là "+tong+".");
  return {output:String(tong),frames};
 },
 quiz:[quiz("Bậc 1 có bao nhiêu đoạn ngang?",2,"1×(1+1)=2 đoạn ngang."),quiz("Có bao nhiêu đoạn dọc?",2,"Số đoạn dọc cũng bằng 2."),quiz("N=1: tổng số đoạn?",4,"2+2=4 đoạn.")],
 mistake:{wrong:"Tính chỉ N×(N+1) đoạn ở bậc cuối.",why:"Cần tính cả ngang+dọc của mọi bậc, không chỉ bậc lớn nhất.",input:"2",wrongOutput:"6"},
 challenge:{input:"4",output:"80",why:"Các bậc có 4,12,24,40 đoạn. Tổng 4+12+24+40=80."},
 tests:[test("1","4","Ví dụ 1"),test("2","16","Ví dụ 2"),test("3","40","Ba bậc"),test("4","80","Bốn bậc"),test("5","140","Năm bậc"),test("6","224","Sáu bậc"),test("10","880","Mười bậc"),test("20","6160","Hai mươi bậc"),test("100","686800","Giới hạn trung"),test("1000","668668000","Giới hạn lớn nhất")]
};
function shipmentSvg(N,M,a,i,groups,so_doan,tong_doan,title){
 let s=bg("Xe đẩy sách · chia chuyến liên tiếp",title)+r(21,79,598,140,"#fff","#a9c9d9",15);
 const at=i===null?0:i,start=Math.max(0,Math.min(at-4,N-10)),end=Math.min(N,start+10),n=end-start,w=Math.min(54,540/n),left=320-n*w/2,palette=["#b9e4d3","#c1d9ee","#f1d8a9","#d8cce9"];
 s+=t(37,101,"HÀNG "+N+" THÙNG · KHÔNG ĐẢO THỨ TỰ",12,"#5c8190","start");
 for(let j=start;j<end;j++){
  const x=left+(j-start)*w,used=i!==null&&j<=i,group=used?groups[j]:null,active=j===i,n=a[j];
  s+=`<g data-box-index="${j}" data-weight="${n}" data-group="${group??""}">`+r(x+2,113,w-4,57,used?palette[(group-1)%4]:"#edf3f7",active?"#d09c55":"#b2ccd3",7)+t(x+w/2,135,"#"+(j+1),10,"#668391")+t(x+w/2,158,n,n>=1000000?10:n>=100000?12:16,"#326b80")+t(x+w/2,189,used?"C"+group:"—",11,"#4b7d8f")+"</g>";
 }
 s+=t(37,209,"C = số chuyến chứa thùng · màn hình chỉ hiện cửa sổ quanh vị trí đang xét",11,"#638491","start");
 s+=r(21,233,389,67,"#e4eff9","#b0cddc",13)+r(425,233,194,67,"#e2f4e9","#afd4c0",13);
 s+=t(37,252,"TẢI XE HIỆN TẠI: "+tong_doan+" / "+M+" kg",14,"#4f8295","start")+r(37,266,353,17,"#d3e7ee","none",7);
 if(tong_doan>0)s+=r(37,266,353*tong_doan/M,17,"#69b9ab","none",7);
 s+=t(522,252,"SỐ CHUYẾN",11,"#568779")+t(522,285,so_doan,26,"#168778");
 return s;
}
const TU049={
 metric:{key:"so_doan",label:"Số chuyến đang dùng"},
 hook:"Giữ đúng thứ tự thùng sách; gom chuyến hiện tại nhiều nhất có thể, chỉ mở chuyến mới khi thêm thùng kế tiếp vượt tải.",
 concept:[{title:"Không đảo thứ tự",text:"Mỗi chuyến là một đoạn liên tiếp của hàng thùng. Không được nhặt thùng ở xa để lấp chỗ trống."},{title:"Tải không vượt M",text:"Nếu tổng hiện tại + thùng tiếp theo ≤ M thì đưa vào cùng chuyến; bằng M vẫn vừa."},{title:"Vì sao gom dài nhất là tối ưu?",text:"Chuyến đầu của mọi cách hợp lệ không thể đi xa hơn đoạn dài nhất còn đủ tải. Dùng đoạn tham lam dài nhất chỉ lấy bớt thùng ở các chuyến sau, không thể làm tăng số chuyến còn cần. Lặp lý do đó cho phần còn lại."}],
 strategy:[{title:"Khởi tạo chuyến đầu",formula:"so_doan = 1; tong_doan = 0",text:"N≥1 và mọi thùng vừa xe nên luôn cần ít nhất một chuyến."},{title:"Thêm thùng nếu vừa",formula:"if tong_doan + x <= M: tong_doan += x",text:"Duyệt đúng thứ tự; giữ thùng trên xe hiện tại khi đủ sức chứa."},{title:"Mở chuyến mới nếu vượt",formula:"else: so_doan += 1; tong_doan = x",text:"Khi vượt tải, kết thúc chuyến trước, bắt đầu chuyến mới chỉ chứa x. In tổng số chuyến."}],
 python:`N, M = map(int, input().split())
a = list(map(int, input().split()))
so_doan = 1
tong_doan = 0
for x in a:
    if tong_doan + x <= M:
        tong_doan += x
    else:
        so_doan += 1
        tong_doan = x
print(so_doan)`,
 parse(raw){const [first,a]=exact(raw,2);if(first.length!==2)throw Error("Dòng 1 chứa N M.");const [N,M]=first;if(N<1||N>100000||M<1||M>1000000||a.length!==N||a.some(v=>v<1||v>M))throw Error("1 ≤ N ≤ 100.000; 1 ≤ M ≤ 1.000.000; có đúng N thùng và mỗi thùng 1…M.");return {N,M,a}},
 trace({N,M,a}){let so_doan=1,tong_doan=0,i=null,groups=[],frames=[];
  const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N,M,x:i===null?"—":a[i],da_xet:i===null?0:i+1,so_doan,tong_doan},shipmentSvg(N,M,a,i,groups,so_doan,tong_doan,title)));
  add(4,"Khởi tạo chuyến 1","Xe rỗng, chưa xếp thùng nào.");
  let group=0,start=0,prior=0;
  for(let j=0;j<N;j++){i=j;const before=tong_doan,old=so_doan,fit=before+a[j]<=M;if(fit)tong_doan+=a[j];else{so_doan++;tong_doan=a[j];}groups.push(so_doan);
   if(j<6||j>=N-4||N<=11)add(fit?7:10,fit?"Xếp thêm thùng "+(j+1):"Mở chuyến "+so_doan,before+" + "+a[j]+(fit?" ≤ ":" > ")+M+". "+(fit?"Tổng tải hiện tại "+tong_doan+".":"Kết thúc chuyến trước, xe mới chứa "+a[j]+" kg."));
   else{if(!group){start=j;prior=old}group++;if(j===N-5)add(fit?7:10,"Gộp "+group+" thùng liên tiếp","Đã thực sự xét mọi thùng "+(start+1)+" tới "+(j+1)+", mở thêm "+(so_doan-prior)+" chuyến. Hình hiện cửa sổ cuối nhóm.");}
  }
  add(11,"In số chuyến ít nhất","Đã chuyển đủ "+N+" thùng, tổng "+so_doan+" chuyến theo quy tắc tham lam tối ưu.");
  return {output:String(so_doan),frames};
 },
 quiz:[quiz("Với M=10, hai thùng đầu 4 và 3 kg có tổng bao nhiêu?",7,"4+3=7, vẫn vừa xe."),quiz("Thêm thùng 5 kg tiếp theo có vừa không? (YES/NO)","NO","7+5=12>10, phải mở chuyến mới."),quiz("Dãy 4 3 5 2 6 4 cần ít nhất mấy chuyến?",3,"[4,3], [5,2], [6,4] là ba chuyến hợp lệ.")],
 mistake:{wrong:"Lấy tổng khối lượng chia tải M rồi làm tròn lên.",why:"Cận theo tổng có thể nhỏ hơn số chuyến thật vì phải giữ thứ tự. Ba thùng 6 kg, M=10 cần 3 chuyến, không phải ceil(18/10)=2.",input:"3 10\n6 6 6",wrongOutput:"2"},
 challenge:{input:"5 9\n4 5 2 7 1",output:"3",why:"[4,5] vừa 9; [2,7] vừa 9; [1] là chuyến cuối, tổng 3."},
 tests:[test("6 10\n4 3 5 2 6 4","3","Ví dụ 1"),test("7 8\n5 4 2 3 6 1 5","5","Ví dụ 2"),test("1 1\n1","1","N và tải nhỏ nhất"),test("3 10\n6 6 6","3","Tổng chia tải không đủ"),test("4 10\n1 2 3 4","1","Vừa đúng một chuyến"),test("5 9\n4 5 2 7 1","3","Hai chuyến vừa tải và chuyến cuối"),test("4 5\n5 5 5 5","4","Mỗi thùng một chuyến"),test("3 10\n5 5 1","2","Bằng tải vẫn vừa"),test("100000 1\n"+Array(100000).fill(1).join(" "),"100000","N lớn nhất, mỗi thùng một chuyến"),test("100000 1000000\n"+Array(100000).fill(1).join(" "),"1","N lớn nhất, một chuyến")]
};
const lessons={MP090,LH232,TU049};
if(typeof module==="object"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
