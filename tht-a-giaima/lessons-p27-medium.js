/* Trang 27: SH136, CS063, DS014, CK121. */
(function(root){
"use strict";
const P={ink:"#18384e",blue:"#2867af",teal:"#14776c",gold:"#a26922",red:"#a84250",violet:"#72569f",muted:"#547184"};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"})[c]);
const t=(x,y,v,size=16,c=P.ink,anchor="start",weight=700)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${c}" text-anchor="${anchor}" font-weight="${weight}">${esc(v)}</text>`;
const r=(x,y,w,h,fill,stroke="none",rx=10)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="1.2" rx="${rx}"/>`;
const circ=(x,y,d,fill,stroke="none")=>`<circle cx="${x}" cy="${y}" r="${d}" fill="${fill}" stroke="${stroke}"/>`;
const path=(d,c,w=2)=>`<path d="${d}" class="cross-highlight" data-draw="true" pathLength="1" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars:{...vars},svg});
const test=(input,output,why)=>({input,output,why});
const item=(title,text)=>({title,text}),strat=(title,formula,text)=>({title,formula,text}),quiz=(prompt,answer,why)=>({prompt,answer:String(answer),why});
const shell=(title,sub,c)=>r(1,1,638,318,"#edf6fa","#bdd5e5",24)+r(24,18,7,30,c,"none",4)+t(44,39,title,19,c)+t(44,57,sub,12,P.muted);
const chip=(x,w,label,value,c)=>r(x,70,w,46,"#fff","#bfd8e5",11)+t(x+10,86,label,11,P.muted)+t(x+10,106,value,String(value).length>12?14:19,c);
const pane=()=>r(24,127,592,140,"#fff","#c4dce6",14);
const foot=(s,c)=>r(24,278,592,27,"#fff","#c4dce6",9)+t(320,296,s,12,c,"middle");
const lines=(s,n)=>{if(typeof s!=="string")throw Error("Dữ liệu phải là văn bản.");const a=s.replace(/(?:\r\n|\n|\r)$/,"").split(/\r\n|\r|\n/);if(a.length!==n)throw Error("Cần đúng "+n+" dòng.");return a;};
const tokens=(s,n)=>{const a=s.trim().split(/\s+/);if(a.length!==n)throw Error("Cần đúng "+n+" số.");return a;};
const num=(s,min,max)=>{if(!/^\d+$/.test(s)||!Number.isSafeInteger(+s)||+s<min||+s>max)throw Error("Số nguyên phải trong khoảng "+min+" đến "+max+".");return +s;};
const inputList=(s,minN,maxN,minV,maxV)=>{const a=lines(s,2),n=num(tokens(a[0],1)[0],minN,maxN);return [n,tokens(a[1],n).map(x=>num(x,minV,maxV))];};
const show=(i,n)=>n<=10||i<4||i>=n-3;
const samples=(n,i)=>n<=7?Array.from({length:n},(_,j)=>j):[...new Set([0,1,Math.max(0,i-1),i,Math.min(n-1,i+1),n-2,n-1])].filter(j=>j>=0&&j<n).sort((a,b)=>a-b);
function pairs(d,a,b,ds,dem,skip=0,done=false){let[n,S]=d,q=shell("CẶP THẺ · TỔNG CHỮ SỐ","a+b=N, a≤b; chỉ tính tổng chữ số của thẻ a.",P.violet)+chip(24,180,"TỔNG N",n,P.blue)+chip(215,180,"TỔNG CHỮ SỐ CẦN",S,P.gold)+chip(406,210,"SỐ CẶP ĐẠT",dem??"—",P.teal)+pane()+r(49,141,326,111,"#eaf1f9","#c3d8e6",10)+r(418,141,174,111,"#ecf4ed","#c5dfd0",10);
 q+=t(61,159,"THẺ a",12,P.violet)+t(505,159,"THẺ b=N−a",12,P.teal,"middle");if(a!=null){let s=String(a),x=212-43*s.length/2;[...s].forEach((c,i)=>{let z=x+43*i;q+=r(z,171,39,39,"#e2d7f4",P.violet,6)+t(z+19.5,198,c,20,P.violet,"middle");});q+=t(212,237,[...s].join(" + ")+" = "+ds,15,ds===S?P.teal:P.red,"middle")+t(505,213,b,28,P.teal,"middle")+path("M 381 195 H 411",P.violet,2.5);}
 return q+foot(done?"Đã xét đủ a=1…N//2.":skip?"Đã xét "+skip+" thẻ ở giữa (gộp).":a==null?"Bắt đầu từ a=1, không thử quá một nửa N.":ds===S?"Tổng chữ số a đúng S: đếm cặp.":"Tổng chữ số a khác S: bỏ cặp.",P.violet);}
const SH136={
 metric:{key:"dem",label:"Số cặp có tổng chữ số đúng"},hook:"Mỗi a xác định đúng một b=N−a; chỉ tính tổng các chữ số của a.",
 concept:[item("Không đếm đảo","a≤b và tổng N, nên a chạy từ 1 đến N//2."),item("Tổng chữ số","Cộng từng chữ số của a; ví dụ 14 có tổng 1+4=5."),item("Đếm đúng S","Chỉ khi tổng chữ số a bằng S mới tăng kết quả.")],
 strategy:[strat("Khoảng cần thử","for a in range(1, n // 2 + 1):","Không thử a=0 hoặc vượt nửa N."),strat("Cộng chữ số","for ch in str(a): tong += int(ch)","Cộng từng chữ số, không cộng giá trị b."),strat("Kiểm kết quả","if tong == s: dem += 1","Sau tất cả a in dem.")],
 python:"n, s = map(int, input().split())\ndem = 0\nfor a in range(1, n // 2 + 1):\n    tong = 0\n    for ch in str(a):\n        tong += int(ch)\n    if tong == s:\n        dem += 1\nprint(dem)",
 parse(s){return tokens(lines(s,1)[0],2).map((x,i)=>num(x,i===0?1:0,i===0?3000:36));},
 trace(d){let[n,s]=d,dem=0,last=null,prev=-1,m=Math.floor(n/2),F=[frame(1,"Đọc N, S","Tổng cặp "+n+", tổng chữ số cần "+s+".",{n,s},pairs(d,null,null,null,null)),frame(2,"Bắt đầu","Chưa có cặp đạt.",{n,s,dem},pairs(d,null,null,null,dem))];for(let i=0;i<m;i++){let a=i+1,b=n-a,tong=[...String(a)].reduce((t,x)=>t+Number(x),0);if(tong===s)dem++;last=[a,b,tong];if(show(i,m)){let skip=i-prev-1;F.push(frame(tong===s?8:7,"Thử a="+a,(skip?"Đã xét "+skip+" giá trị giữa. ":"")+"Tổng chữ số "+tong+".",{n,s,i,a,b,tong,dem},pairs(d,a,b,tong,dem,skip)));prev=i;}}let output=String(dem);F.push(frame(9,"In số cặp",output,{n,s,dem,output},pairs(d,...(last||[null,null,null]),dem,0,true)));return{output,frames:F};},
 quiz:[quiz("N=28, a lớn nhất có thể thử?",14,"a không vượt nửa N."),quiz("Tổng chữ số của 14?",5,"1+4."),quiz("Ví dụ 2 có mấy a hợp lệ?",2,"5 và 14.")],
 mistake:{wrong:"Đếm cả a>b.",why:"N=10,S=9 thì a=9 vượt nửa N, phải loại.",input:"10 9",wrongOutput:"1"},
 challenge:test("30 6","2","a=6 và a=15."),
 tests:[test("10 5","1","Ví dụ 1."),test("28 5","2","Ví dụ 2."),test("1 0","0","Không có a dương."),test("2 1","1","a=1,b=1."),test("10 0","0","Không có a dương tổng 0."),test("10 9","0","Không được vượt N//2."),test("20 1","2","a=1,10."),test("30 6","2","a=6,15."),test("40 2","3","a=2,11,20."),test("3000 36","0","Tổng chữ số 36 không khả thi.")]
};
function complement(s,i,out,dem,bu=null){let n=s.length,step=550/n,q=shell("MẬT MÃ · BÙ CHÍN VÀ BẢNG CHỮ","Mỗi chữ số d → 9−d → chữ A…J, giữ độ dài.",P.teal)+chip(24,180,"ĐÃ MÃ HÓA",dem??"—",P.blue)+chip(215,180,"BÙ CHÍN",bu??"—",P.gold)+chip(406,210,"MẬT MÃ",out||"—",P.teal)+pane();for(let j=0;j<n;j++){let x=45+step*(j+.5),sel=j===i,ready=j<dem;q+=r(x-step*.37,144,step*.74,24,sel?"#cbe6ed":"#e6f0f5",sel?P.blue:"#c4d8e4",4)+t(x,161,s[j],14,P.ink,"middle")+t(x,181,ready?9-Number(s[j]):"—",13,P.gold,"middle")+r(x-step*.37,188,step*.74,25,ready?"#ccebe0":"#edf2f6",sel?P.teal:"#bfd8e3",4)+t(x,206,ready?out[j]:"—",15,P.teal,"middle");if(sel)q+=path("M "+x+" 169 V 185",P.teal,2);}
 for(let j=0;j<10;j++){let x=43+j*55,active=bu===j;q+=r(x,228,51,24,active?"#d2ebe0":"#eaf1f5",active?P.teal:"#bcd4df",4)+t(x+25.5,245,j+"→"+"ABCDEFGHIJ"[j],12,P.ink,"middle");}
 return q+foot(i<0?"Giữ đúng thứ tự chữ số từ trái qua phải.":s[i]+" → "+bu+" → "+out[i]+". Số bù bằng 0 vẫn mã thành A.",P.teal);}
const CS063={
 metric:{key:"dem",label:"Số chữ số đã mã hóa"},hook:"Bù chín mỗi chữ số, rồi đổi 0 thành A, 1 thành B, …, 9 thành J.",
 concept:[item("Bù chín","Lấy 9−d cho từng chữ số d."),item("Bảng đối chiếu","A ứng với 0, B ứng với 1, …, J ứng với 9."),item("Giữ thứ tự và độ dài","Chữ số 9 có bù 0 vẫn tạo A, không bỏ ký tự.")],
 strategy:[strat("Đọc số","s = str(int(input()))","Đổi N dương thành xâu chữ số."),strat("Tính bù","bu = 9 - int(ch)","Xử lý từng chữ số từ trái qua phải."),strat("Tra chữ","ma += bang[bu]","Thêm chữ cái đúng vị trí. In ma.")],
 python:"s = str(int(input()))\nbang = 'ABCDEFGHIJ'\nma = ''\ndem = 0\nfor ch in s:\n    bu = 9 - int(ch)\n    ma += bang[bu]\n    dem += 1\nprint(ma)",
 parse(s){return String(num(tokens(lines(s,1)[0],1)[0],1,1000000));},
 trace(s){let ma="",dem=0,F=[frame(2,"Đọc N và bảng A–J","Số N có "+s.length+" chữ số.",{n:s},complement(s,-1,ma,null)),frame(4,"Chưa mã hóa","Bắt đầu từ chữ số đầu.",{dem},complement(s,-1,ma,dem))];for(let i=0;i<s.length;i++){let ch=s[i],bu=9-Number(ch);ma+="ABCDEFGHIJ"[bu];dem++;F.push(frame(8,"Mã chữ số "+(i+1),ch+" → "+bu+" → "+ma[i]+".",{i,ch,bu,ma,dem},complement(s,i,ma,dem,bu)));}F.push(frame(9,"In mật mã",ma,{dem,ma,output:ma},complement(s,s.length-1,ma,dem,9-Number(s.at(-1)))));return{output:ma,frames:F};},
 quiz:[quiz("Bù chín của 1 là?",8,"9−1=8."),quiz("Bù 8 ứng với chữ nào?","I","Bảng A..J có chỉ số từ 0."),quiz("Chữ số 9 mã thành chữ gì?","A","9−9=0, vẫn giữ ký tự A.")],
 mistake:{wrong:"Bỏ chữ số bù bằng 0.",why:"Bù 0 tương ứng A nên không được bỏ.",input:"109",wrongOutput:"IJ"},
 challenge:test("907","AJC","9→A,0→J,7→C."),
 tests:[test("109","IJA","Ví dụ 1."),test("45","FE","Ví dụ 2."),test("1","I","Giới hạn nhỏ nhất."),test("9","A","Giữ bù 0."),test("10","IJ","Giữ bù 9 của 0."),test("99","AA","Hai chữ A."),test("123","IHG","Thứ tự không đảo."),test("908","AJB","0 giữa."),test("1000000","IJJJJJJ","Giới hạn."),test("987654","ABCDEF","Bù tăng.")]
};
function machine(d,step,x,old=null,branch=null,skip=0,done=false){let[A,K,M,N]=d,q=shell("MÁY BIẾN ĐỔI · MỖI VỊ TRÍ MỘT SỐ","Số chẵn cộng K; số lẻ nhân đôi cộng 1; lấy dư M.",P.gold)+chip(24,180,"VỊ TRÍ HIỆN TẠI",step??"—",P.blue)+chip(215,180,"SỐ HIỂN THỊ",x??"—",P.teal)+chip(406,210,"MÔ-ĐUN M",M,P.gold)+pane();
 q+=r(47,155,126,75,"#eaf1f7","#c3d9e5",9)+t(110,174,"SỐ TRƯỚC",12,P.muted,"middle")+t(110,207,old??"—",21,P.ink,"middle");
 [[190,"CHẴN","x + "+K,"even"],[330,"LẺ","2x + 1","odd"]].forEach(([xx,lab,formula,key])=>{let on=branch===key;q+=r(xx,147,126,84,on?"#f5dfa8":"#eaf0f5",on?P.gold:"#c3d6e2",8)+t(xx+63,166,lab,12,P.muted,"middle")+t(xx+63,198,formula,14,P.ink,"middle")+t(xx+63,219,on?"ĐÃ CHỌN":"Không chạy",10,on?P.gold:P.muted,"middle");});
 q+=r(475,155,116,75,"#d0e9e1","#b3d5ce",9)+t(533,174,"LẤY DƯ",12,P.teal,"middle")+t(533,207,x??"—",21,P.teal,"middle");if(branch)q+=path("M 176 237 H "+(branch==="even"?253:393)+" Q "+(branch==="even"?253:393)+" 250 533 237",P.gold,2.5);
 return q+foot(skip?"Đã tính "+skip+" vị trí giữa (gộp), số hiển thị chính xác.":done?"Đã tới vị trí "+N+".":step===1?"Vị trí 1 chính là A; chưa bấm nút.":"Chọn nhánh theo số trước, rồi lấy dư M.",P.gold);}
const DS014={
 metric:{key:"step",label:"Vị trí trong dãy"},hook:"Bắt đầu ở vị trí 1, bấm nút đúng N−1 lần theo tính chẵn/lẻ của số đang giữ.",
 concept:[item("Vị trí đầu tiên","x₁=A, chưa áp dụng quy tắc."),item("Chẵn/lẻ","Nếu x chẵn thì x+K, nếu x lẻ thì 2x+1."),item("Lấy dư","Lấy phần dư theo M mỗi lần; 0 là số chẵn hợp lệ.")],
 strategy:[strat("Bắt đầu","x = a; step = 1","Vị trí đầu đã có."),strat("Lặp đúng số lượt","for i in range(1, n):","Có N−1 lần chuyển."),strat("Chọn nhánh","if x % 2 == 0: ... else: ...","Cập nhật x bằng số dư và in số cuối.")],
 python:"a = int(input())\nk = int(input())\nm = int(input())\nn = int(input())\nx = a\nstep = 1\nfor i in range(1, n):\n    if x % 2 == 0:\n        x = (x + k) % m\n    else:\n        x = (2 * x + 1) % m\n    step += 1\nprint(x)",
 parse(s){let[a,k,m,n]=lines(s,4).map((x,i)=>num(tokens(x,1)[0],1,i===3?100000:1000000));if(a>=m)throw Error("A phải nhỏ hơn M.");return[a,k,m,n];},
 trace(d){let[A,K,M,N]=d,x=A,step=1,prev=0,F=[frame(4,"Đọc dữ liệu","Cần tìm vị trí "+N+".",{a:A,k:K,m:M,n:N},machine(d,null,null)),frame(6,"Số đầu tiên","Vị trí 1 có x="+x+".",{x,step},machine(d,step,x))];for(let i=1;i<N;i++){let old=x,branch=x%2===0?"even":"odd";x=(branch==="even"?x+K:2*x+1)%M;step++;if(show(i,N)){let skip=i-prev-1;F.push(frame(12,"Đến vị trí "+step,(skip?"Đã tính "+skip+" vị trí giữa. ":"")+old+(branch==="even"?" chẵn: cộng K.":" lẻ: nhân đôi cộng 1.")+" Kết quả "+x+".",{i,step,old,x,branch},machine(d,step,x,old,branch,skip)));prev=i;}}let output=String(x);F.push(frame(13,"In số hạng",output,{step,x,output},machine(d,step,x,null,null,0,true)));return{output,frames:F};},
 quiz:[quiz("N=1 thì bấm mấy lần?",0,"x₁ đã bằng A."),quiz("Ví dụ 1 số 2 chẵn, số tiếp theo?",5,"(2+3)%10."),quiz("Từ 5 lẻ, số tiếp theo?",1,"(2*5+1)%10.")],
 mistake:{wrong:"Lặp N lần thay vì N−1.",why:"Vị trí 1 là A trước khi biến đổi.",input:"2\n3\n10\n1",wrongOutput:"5"},
 challenge:test("1\n2\n5\n4","4","1→3→2→4."),
 tests:[test("2\n3\n10\n5","7","Ví dụ 1."),test("4\n5\n12\n4","3","Ví dụ 2."),test("1\n1\n2\n1","1","N=1."),test("1\n1\n2\n2","1","1 lẻ→3%2=1."),test("2\n2\n4\n2","0","Chẵn, lấy dư 0."),test("2\n2\n4\n3","2","0 vẫn là chẵn."),test("3\n2\n7\n2","0","Lẻ, lấy dư 0."),test("3\n2\n7\n3","2","0→2."),test("999999\n1000000\n1000000\n2","999999","Giới hạn m."),test("1\n1\n2\n100000","1","Giới hạn N.")]
};
function rail(d,qv=null,rem=null,pos=null){let[L,T]=d,s=shell("RÃNH BI · CHẠM TƯỜNG VÀ ĐỔI CHIỀU","Mỗi chặng dài L giây, chạm lần đầu ở giây L.",P.blue)+chip(24,180,"SỐ LẦN CHẠM",qv??"—",P.blue)+chip(215,180,"THỜI GIAN CÒN",rem??"—",P.gold)+chip(406,210,"TỌA ĐỘ",pos??"—",P.teal)+pane();
 const x0=73,x1=567,y=192,x=pos==null?x0:x0+(x1-x0)*pos/L;
 s+=r(x0-9,162,9,63,"#a7becb",P.blue,2)+r(x1,162,9,63,"#a7becb",P.blue,2)+r(x0,187,x1-x0,10,"#dce8ee","#abc4d2",4);
 for(let i=0;i<=4;i++){let xx=x0+i*(x1-x0)/4;s+=path("M "+xx+" 199 V 205","#7a9caf",1);}
 s+=t(x0,219,"0",12,P.ink,"middle")+t(x1,219,L,12,P.ink,"middle")+(pos!==null||qv===null?circ(x,y,12,"#77c7b7",P.teal):t(320,181,"Chưa tính tọa độ",12,P.muted,"middle"));
 if(qv!==null){let from=qv%2===0?x0:x1;let to=qv%2===0?x1:x0;let xx=(from+to)/2;s+=path("M "+from+" 151 H "+to+" l "+(qv%2===0?-8:8)+" -5 M "+to+" 151 l "+(qv%2===0?-8:8)+" 5",P.blue,2.5)+t(xx,244,qv%2===0?"Chặng cuối hướng phải":"Chặng cuối hướng trái",14,P.blue,"middle");}
 return s+foot(pos===null?"Không tính chạm lúc xuất phát ở giây 0.":"Vị trí chính xác "+pos+" cm; tổng "+qv+" lần chạm.",P.blue);}
const CK121={
 metric:{key:"cham",label:"Số lần chạm tường"},hook:"Mỗi L giây bi chạm một vách; số chặng trọn xác định chiều của chặng đang đi.",
 concept:[item("Mỗi chặng trọn","Mỗi L giây bi đi hết đoạn và chạm một vách."),item("Không tính giây 0","Số lần chạm đúng bằng T//L, kể cả chạm ngay giây T."),item("Chiều cuối","Chạm chẵn lần: đi từ 0 sang phải. Chạm lẻ lần: đi từ L sang trái.")],
 strategy:[strat("Đếm chạm","cham = t // l","Mỗi chặng trọn một lần chạm."),strat("Phần còn lại","du = t % l","Số giây sau lượt chạm cuối."),strat("Tọa độ","if cham % 2 == 0: vi_tri = du; else: vi_tri = l-du","In tọa độ trước, số lần chạm sau.")],
 python:"l, t = map(int, input().split())\ncham = t // l\ndu = t % l\nif cham % 2 == 0:\n    vi_tri = du\nelse:\n    vi_tri = l - du\nprint(vi_tri, cham)",
 parse(s){return tokens(lines(s,1)[0],2).map((x,i)=>num(x,1,i===0?100000:1000000));},
 trace(d){let[L,T]=d,cham=Math.floor(T/L),du=T%L,vi_tri=cham%2===0?du:L-du,output=vi_tri+" "+cham;return{output,frames:[frame(1,"Đọc chiều dài và thời gian","L="+L+", T="+T+".",{l:L,t:T},rail(d)),frame(2,"Đếm chặng trọn","Có "+cham+" lần chạm, không tính giây 0.",{l:L,t:T,cham},rail(d,cham)),frame(3,"Phần thời gian lẻ","Còn "+du+" giây.",{l:L,t:T,cham,du},rail(d,cham,du)),frame(cham%2===0?5:7,"Tính tọa độ",(cham%2===0?"Đi sang phải.":"Đi sang trái.")+" Tọa độ "+vi_tri+".",{l:L,t:T,cham,du,vi_tri},rail(d,cham,du,vi_tri)),frame(8,"In hai số",output,{l:L,t:T,cham,du,vi_tri,output},rail(d,cham,du,vi_tri))]};},
 quiz:[quiz("Bi bắt đầu ở 0 tại giây 0, được tính chạm không?","NO","Đề không tính xuất phát."),quiz("L=5, T=12 có mấy lần chạm?",2,"12//5=2."),quiz("Ví dụ 1 tọa độ cuối?",2,"Chạm chẵn lần, còn 2 giây sang phải.")],
 mistake:{wrong:"Tính thêm một lần chạm tại giây 0.",why:"Chỉ đếm lần chạm sau khi bắt đầu chuyển động.",input:"5 12",wrongOutput:"2 3"},
 challenge:test("4 14","2 3","Chạm 3 lần, từ L=4 đi trái 2."),
 tests:[test("5 12","2 2","Ví dụ 1."),test("6 9","3 1","Ví dụ 2."),test("5 1","1 0","Chưa chạm."),test("5 5","5 1","Chạm vách phải đúng T."),test("5 10","0 2","Chạm vách trái đúng T."),test("1 1","1 1","L nhỏ nhất."),test("1 1000000","0 1000000","Chạm mỗi giây."),test("100000 1000000","0 10","T lớn nhất."),test("100000 99999","99999 0","Ngay trước vách."),test("5 11","1 2","Ngay sau chạm trái.")]
};
const lessons={SH136,CS063,DS014,CK121};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
