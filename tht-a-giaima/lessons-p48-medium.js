/* Trang 48: LH147, TU184, TT113, SH099. */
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
function queen(d,parts,checked,toi,safe){let[n,R,C]=d,q=shell("BÀN CỜ · HẬU TỚI VÀ Ô AN TOÀN","Hậu đi ngang, dọc và hai đường chéo; không tính ô đứng.",P.violet)+chip(24,180,"NHÓM ĐÃ TÍNH",checked??"—",P.blue)+chip(215,180,"Ô HẬU TỚI",toi??"—",P.gold)+chip(406,210,"Ô AN TOÀN",safe??"—",P.teal)+pane();let w=116/n,x0=140,y0=139,xx=c=>x0+(c-.5)*w,yy=r=>y0+(r-.5)*w;
 q+=r(x0,y0,116,116,"#e9f2ee",P.teal,1);if(n<=12)for(let i=1;i<=n;i++)for(let j=1;j<=n;j++){let on=(checked>=1&&i===R)||(checked>=2&&j===C)||(checked>=3&&i-j===R-C)||(checked>=4&&i+j===R+C);q+=r(x0+(j-1)*w,y0+(i-1)*w,w-.6,w-.6,i===R&&j===C?"#c5d6ea":on?"#f2d8ae":(i+j)%2?"#dcece6":"#eef5f3","none",0);}
 if(n>12){let a=R-1,b=n-R,c=C-1,e=n-C;if(checked>=1)q+=path("M "+xx(1)+" "+yy(R)+" H "+xx(n),P.gold,2);if(checked>=2)q+=path("M "+xx(C)+" "+yy(1)+" V "+yy(n),P.gold,2);if(checked>=3)q+=path("M "+xx(C-Math.min(a,c))+" "+yy(R-Math.min(a,c))+" L "+xx(C+Math.min(b,e))+" "+yy(R+Math.min(b,e)),P.gold,2);if(checked>=4)q+=path("M "+xx(C+Math.min(a,e))+" "+yy(R-Math.min(a,e))+" L "+xx(C-Math.min(b,c))+" "+yy(R+Math.min(b,c)),P.gold,2);}
 q+=circ(xx(C),yy(R),Math.max(2.2,Math.min(7,w*.36)),P.violet,P.ink)+t(198,268,"Hậu ("+R+","+C+")",11,P.muted,"middle");
 ["Ngang","Dọc","Chéo ↘","Chéo ↙"].forEach((l,j)=>{let y=151+j*25;q+=t(355,y,l,13,P.muted)+t(565,y,parts?.[j]??"—",15,P.ink,"end");});
 return q+foot(safe!=null?"N² − 1 − ô tới = "+safe+".":n>12?"Bàn cờ thu gọn theo tỉ lệ thật.":"Vàng: hướng đã tính; tím: ô hậu đang đứng.",P.violet);}
const LH147={
 metric:{key:"checked",label:"Số nhóm hướng đã tính"},hook:"Đếm bốn nhóm riêng: hàng, cột, hai đường chéo; bỏ ô hậu rồi suy ra ô an toàn.",
 concept:[item("Ngang và dọc","Mỗi hướng tổng N−1 ô vì bỏ ô hậu."),item("Hai đường chéo","Mỗi nhánh dài đến cạnh gần hơn: lấy min số hàng và số cột còn lại."),item("Ô an toàn","Tổng N² trừ ô hậu, trừ số ô hậu tới. Bốn nhóm không trùng nhau ngoài ô hậu.")],
 strategy:[strat("Hàng/cột","ngang=n-1; doc=n-1","Không tính ô đứng."),strat("Chéo","cheo1=min(r-1,c-1)+min(n-r,n-c); cheo2=min(r-1,n-c)+min(n-r,c-1)","Hai cặp nhánh đối nhau."),strat("Kết quả","toi=...; an_toan=n*n-1-toi","In hai số.")],
 python:"n = int(input())\nr = int(input())\nc = int(input())\nngang = n-1\ndoc = n-1\ncheo1 = min(r-1,c-1)+min(n-r,n-c)\ncheo2 = min(r-1,n-c)+min(n-r,c-1)\ntoi = ngang+doc+cheo1+cheo2\nan_toan = n*n-1-toi\nprint(toi,an_toan)",
 parse(s){let[n,r,c]=lines(s,3).map(x=>num(tokens(x,1)[0],1,100));if(r>n||c>n)throw Error("Hàng và cột phải trong bàn cờ.");return[n,r,c];},
 trace(d){let[n,r,c]=d,ngang=n-1,doc=n-1,cheo1=Math.min(r-1,c-1)+Math.min(n-r,n-c),cheo2=Math.min(r-1,n-c)+Math.min(n-r,c-1),toi=ngang+doc+cheo1+cheo2,an_toan=n*n-1-toi,output=toi+" "+an_toan,parts=[ngang,doc,cheo1,cheo2],F=[frame(3,"Đọc bàn cờ","N="+n+", tọa độ "+r+","+c+".",{n,r,c,checked:0},queen(d,[],0))];for(let i=1;i<=4;i++)F.push(frame(i+3,"Tính "+["hàng","cột","chéo xuống phải","chéo xuống trái"][i-1],String(parts[i-1])+" ô.",{checked:i,...Object.fromEntries(["ngang","doc","cheo1","cheo2"].slice(0,i).map((k,j)=>[k,parts[j]]))},queen(d,parts.slice(0,i),i)));F.push(frame(8,"Tổng ô tới",String(toi),{toi,checked:4},queen(d,parts,4,toi)),frame(9,"Ô an toàn",String(an_toan),{toi,an_toan,checked:4},queen(d,parts,4,toi,an_toan)),frame(10,"In hai số",output,{toi,an_toan,checked:4,output},queen(d,parts,4,toi,an_toan)));return{output,frames:F};},
 quiz:[quiz("Ô hậu có tính là ô an toàn không?","NO","Bỏ ô đang đứng."),quiz("Bàn N=5, một hàng có mấy ô tới?",4,"N−1."),quiz("Hậu ở góc bàn 3×3 tới mấy ô?",6,"2 ngang+2 dọc+2 chéo.")],
 mistake:{wrong:"Tính ô hậu là ô an toàn.",why:"Ô đó không phải ô trống.",input:"1\n1\n1",wrongOutput:"0 1"},
 challenge:test("3\n2\n2","8 0","Bốn nhóm bao phủ 8 ô xung quanh."),
 tests:[test("1\n1\n1","0 0","Ví dụ 1."),test("2\n1\n1","3 0","Ví dụ 2."),test("3\n1\n1","6 2","Góc."),test("3\n2\n2","8 0","Tâm."),test("4\n1\n2","9 6","Cạnh."),test("4\n2\n2","11 4","Giữa."),test("5\n3\n3","16 8","Tâm lẻ."),test("5\n1\n1","12 12","Góc."),test("100\n1\n1","297 9702","Biên N."),test("100\n50\n50","395 9604","Gần tâm.")]
};
function multiplication(d,i,rows,dem,skip=0,done=false){let[M,N,K]=d,q=shell("BẢNG NHÂN · Ô CHIA HẾT K","Mỗi ô là i×j, đếm nếu phần dư theo K bằng 0.",P.blue)+chip(24,180,"HÀNG ĐÃ XÉT",rows??"—",P.blue)+chip(215,180,"SỐ CHIA K",K,P.gold)+chip(406,210,"Ô ĐẠT",dem??"—",P.teal)+pane();let rs=M<=3?Array.from({length:M},(_,j)=>j+1):[Math.max(1,Math.min(M-2,(i||1)-1)),Math.max(2,Math.min(M-1,i||2)),Math.max(3,Math.min(M,(i||2)+1))],cs=N<=7?Array.from({length:N},(_,j)=>j+1):[1,2,3,4,5,N-1,N].filter((x,j,a)=>a.indexOf(x)===j);
 cs.forEach((c,j)=>q+=t(146+j*65,150,c,11,P.muted,"middle"));rs.forEach((r0,j)=>{let y=158+j*31;q+=t(64,y+20,r0,12,P.muted,"middle");cs.forEach((c,k)=>{let v=r0*c,x=119+k*65,on=r0<=(rows??0)&&v%K===0;q+=r(x,y,54,28,on?"#cbe9dc":"#e8f0f5",on?P.teal:"#bed4de",5)+t(x+27,y+19,v,13,P.ink,"middle");});});
 return q+foot(done?"Tổng ô chia hết K: "+dem+".":skip?"Đã xét "+skip+" hàng giữa (gộp).":M>3||N>7?"Minh họa một số ô; đã tính toàn hàng.":"Ô xanh: đã xét và chia hết K.",P.blue);}
const TU184={
 metric:{key:"rows",label:"Số hàng đã xét"},hook:"Duyệt từng hàng, từng cột. Nếu tích i×j chia hết K thì cộng một.",
 concept:[item("Ô khác vị trí","Hai ô cùng tích vẫn là hai ô riêng."),item("Chia hết","Tích % K bằng 0."),item("Đếm đủ","M hàng × N cột, duyệt trong hai vòng lặp.")],
 strategy:[strat("Duyệt hàng","for i in range(1,m+1):","Hàng đánh số 1…M."),strat("Duyệt cột","for j in range(1,n+1):","Cột 1…N."),strat("Đếm","if (i*j)%k==0: dem+=1","Chỉ cộng 1 mỗi ô đạt.")],
 python:"m, n, k = map(int,input().split())\ndem = 0\nrows = 0\nfor i in range(1,m+1):\n    for j in range(1,n+1):\n        if (i*j)%k == 0:\n            dem += 1\n    rows += 1\nprint(dem)",
 parse(s){return tokens(lines(s,1)[0],3).map((x,i)=>num(x,1,i===2?12:80));},
 trace(d){let[M,N,K]=d,dem=0,rows=0,last=0,F=[frame(1,"Đọc bảng","Bảng "+M+"×"+N+", K="+K+".",{m:M,n:N,k:K},multiplication(d)),frame(3,"Bắt đầu","Chưa xét ô.",{rows,dem},multiplication(d,null,rows,dem))];for(let i=1;i<=M;i++){let added=0;for(let j=1;j<=N;j++)if(i*j%K===0){dem++;added++;}rows++;if(show(i-1,M)){F.push(frame(8,"Xét hàng "+i,"Hàng này có "+added+" ô đạt.",{i,rows,added,dem},multiplication(d,i,rows,dem,rows-last-1)));last=rows;}}let output=String(dem);F.push(frame(9,"In tổng ô",output,{rows,dem,output},multiplication(d,null,rows,dem,0,true)));return{output,frames:F};},
 quiz:[quiz("K=1 thì mọi tích có chia hết không?","YES","Mọi số nguyên chia hết 1."),quiz("Ô (2,3), K=4 có đạt?","NO","Tích 6 không chia hết 4."),quiz("Hai ô cùng tích 6 đều chia hết K, đếm mấy?",2,"Hai ô khác vị trí.")],
 mistake:{wrong:"Đếm số tích khác nhau thay vì số ô.",why:"Mỗi ô là một vị trí riêng.",input:"2 2 2",wrongOutput:"2"},
 challenge:test("3 3 2","5","Ba hàng lần lượt 1,3,1."),
 tests:[test("4 4 1","16","Ví dụ 1."),test("4 4 2","12","Ví dụ 2."),test("1 1 1","1","Biên nhỏ."),test("1 1 2","0","Không đạt."),test("2 2 2","3","Hai ô tích 2 và một ô tích 4."),test("3 3 2","5","Đếm theo hàng."),test("1 80 12","6","Sáu bội 12."),test("80 80 1","6400","Toàn bảng."),test("2 2 12","0","Không đạt."),test("3 4 3","6","Hàng 3 có 4, hai hàng còn mỗi một.")]
};
const DEN=[500,200,100,50,20,10,5,2,1];
function money(S,remaining,i,v,cnt,notes,types,used,done=false){let q=shell("ĐỔI TIỀN · CHÍN MỆNH GIÁ","Lấy tối đa tờ mệnh giá lớn trước, chuyển phần dư xuống.",P.gold)+chip(24,180,"CÒN CẦN ĐỔI",remaining??"—",P.blue)+chip(215,180,"SỐ TỜ",notes??"—",P.teal)+chip(406,210,"SỐ LOẠI",types??"—",P.gold)+pane();
 DEN.forEach((z,j)=>{let x=43+j*61,on=i===j+1;q+=r(x,151,55,86,on?"#f4dfa6":"#e8f1f5",on?P.gold:"#bfd7e1",6)+t(x+27.5,173,z,13,P.ink,"middle")+t(x+27.5,222,used?.[j]??"—",13,P.teal,"middle")+t(x+27.5,195,"nghìn",9,P.muted,"middle");});
 q+=t(320,257,v==null?"Số tiền ban đầu "+S+" nghìn.":"Mệnh giá "+v+" · lấy "+cnt+" tờ.",13,P.muted,"middle");
 return q+foot(done?"Dùng "+notes+" tờ, "+types+" loại.":"Chỉ tăng số loại khi số tờ ở mệnh giá đó >0.",P.gold);}
const TT113={
 metric:{key:"i",label:"Số mệnh giá đã xét"},hook:"Đi từ 500 xuống 1, lấy nhiều nhất có thể ở mỗi mệnh giá rồi đổi phần dư.",
 concept:[item("Bộ mệnh giá cố định","500,200,100,50,20,10,5,2,1 nghìn đồng."),item("Tại sao tham lam đúng ở đây","Trong mỗi nhóm 1,2,5 theo thập phân, nhiều tờ nhỏ có thể thay bằng ít tờ lớn hơn (2×1→2, 2×2+1→5, 2×5→10,…). Bộ này có tính đổi gọn; không áp dụng bừa cho bộ mệnh giá khác."),item("Hai số đếm","Tổng số tờ là cộng thương; số loại là số mệnh giá dùng ít nhất một tờ.")],
 strategy:[strat("Danh sách","menh=[500,200,100,50,20,10,5,2,1]","Giảm dần."),strat("Lấy thương","cnt=s//v; s%=v","Còn lại nhỏ hơn v."),strat("Đếm","if cnt>0: notes+=cnt; types+=1","In hai kết quả.")],
 python:"s = int(input())\nmenh = [500,200,100,50,20,10,5,2,1]\nnotes = 0\ntypes = 0\ni = 0\nfor v in menh:\n    cnt = s//v\n    s %= v\n    if cnt > 0:\n        notes += cnt\n        types += 1\n    i += 1\nprint(notes,types)",
 parse(s){return num(tokens(lines(s,1)[0],1)[0],1,1000000);},
 trace(S){let s=S,notes=0,types=0,i=0,used=[],F=[frame(2,"Đọc số tiền và mệnh giá","Cần đổi "+S+" nghìn.",{s},money(S)),frame(5,"Chưa đổi","Không có tờ nào.",{s,notes,types,i},money(S,s,i,null,null,notes,types,used))];for(let v of DEN){let cnt=Math.floor(s/v);s%=v;used.push(cnt);if(cnt>0){notes+=cnt;types++;}i++;F.push(frame(12,"Mệnh giá "+v,"Lấy "+cnt+" tờ, còn "+s+".",{s,v,cnt,notes,types,i,used:used.slice()},money(S,s,i,v,cnt,notes,types,used)));}let output=notes+" "+types;F.push(frame(13,"In hai số",output,{s,notes,types,i,output},money(S,s,i,null,null,notes,types,used,true)));return{output,frames:F};},
 quiz:[quiz("S=1240, đầu tiên lấy mấy tờ 500?",2,"1240//500=2."),quiz("Mệnh giá có 0 tờ có tính loại không?","NO","Chỉ cnt>0."),quiz("S=7 nghìn cần mấy tờ?",2,"5+2.")],
 mistake:{wrong:"Tăng types cho cả mệnh giá không dùng.",why:"Chỉ đếm loại có cnt>0.",input:"500",wrongOutput:"1 9"},
 challenge:test("777","6 6","500+200+50+20+5+2."),
 tests:[test("875","6 6","Ví dụ 1."),test("1240","5 3","Ví dụ 2."),test("1","1 1","Biên nhỏ."),test("2","1 1","Một mệnh giá."),test("4","2 1","Hai tờ 2."),test("7","2 2","5+2."),test("500","1 1","Một tờ 500."),test("777","6 6","Sáu loại."),test("1000000","2000 1","Biên lớn."),test("999","9 6","500+200+200+50+20+20+5+2+2.")]
};
const MOD=1000000007;
function area(n,u,v,checked,tong,hit,skip=0,done=false){let q=shell("CẶP ƯỚC · TỔNG BÌNH PHƯƠNG","Mỗi cặp u,v có u×v=N; nếu u=v chỉ cộng một lần.",P.violet)+chip(24,180,"SỐ N",n,P.blue)+chip(215,180,"ỨNG VIÊN ĐÃ THỬ",checked??"—",P.gold)+chip(406,210,"TỔNG LẤY DƯ",tong??"—",P.teal)+pane();[[74,u,P.blue],[414,v,P.gold]].forEach(([x,a,c])=>q+=r(x,151,151,83,"#e9f0f5","#bed4df",8)+r(x+8,168,37,37,hit?"#c8e7d8":"#cddde7",c,3)+t(x+99,176,a??"—",16,P.ink,"middle")+t(x+99,212,a==null?"—":String(a*a),String(a*a).length>9?10:12,c,"middle"));
 q+=t(320,198,hit?u===v?"Một lần":"+":u==null?"Chưa thử":"Bỏ qua",16,hit?P.teal:P.muted,"middle")+t(320,258,"Mô hình hình vuông, số diện tích tính chính xác.",12,P.muted,"middle");
 return q+foot(done?"In phần dư: "+tong+".":skip?"Đã thử "+skip+" ứng viên giữa (gộp).":"Lấy dư 1.000.000.007 khi cộng bình phương.",P.violet);}
const SH099={
 metric:{key:"checked",label:"Số ứng viên ước đã thử"},hook:"Duyệt u từ 1 khi u²≤N. Nếu chia hết, cộng bình phương của cả cặp ước, không đếm trùng căn.",
 concept:[item("Tính mọi ước","Gồm 1 và N, khác bài chỉ tính ước thực sự."),item("Cặp ước","Nếu u chia N thì v=N//u; cặp có tích N."),item("Chính phương và dư","u=v chỉ cộng một lần. Tổng lấy dư MOD sau mỗi lần cộng.")],
 strategy:[strat("Khởi tạo","u=1; tong=0; mod=1000000007","Không bỏ cặp 1,N."),strat("Duyệt","while u*u<=n: ...","Nếu n%u==0, cộng u² và v² khi v khác u."),strat("Lấy dư","tong=(tong+... )%mod","Giữ tổng nhỏ, in phần dư cuối.")],
 python:"n = int(input())\nmod = 1000000007\ntong = 0\nu = 1\nchecked = 0\nwhile u*u <= n:\n    if n%u == 0:\n        v = n//u\n        tong = (tong+u*u)%mod\n        if v != u:\n            tong = (tong+v*v)%mod\n    u += 1\n    checked += 1\nprint(tong)",
 parse(s){return num(tokens(lines(s,1)[0],1)[0],1,1000000);},
 trace(n){let u=1,tong=0,checked=0,last=0,k=Math.floor(Math.sqrt(n)),F=[frame(1,"Đọc N","N="+n+".",{n},area(n)),frame(5,"Khởi tạo","Chưa xét ước.",{tong,checked},area(n,null,null,checked,tong))];while(u*u<=n){let old=u,hit=n%u===0,v=hit?n/u:null;if(hit){tong=(tong+u*u)%MOD;if(v!==u)tong=(tong+v*v)%MOD;}u++;checked++;if(show(old-1,k)){F.push(frame(13,"Thử ước "+old,hit?"Có cặp "+old+","+v+".":"Không chia hết.",{ung_vien:old,u,v,hit,tong,checked},area(n,old,v,checked,tong,hit,checked-last-1)));last=checked;}}let output=String(tong);F.push(frame(14,"In phần dư",output,{tong,checked,output},area(n,null,null,checked,tong,null,0,true)));return{output,frames:F};},
 quiz:[quiz("N=6, u=1 thì v=?",6,"6//1."),quiz("N=9, u=v=3 cộng 3² mấy lần?",1,"Không đếm trùng."),quiz("Có cộng N² không?","YES","N là ước nguyên dương.")],
 mistake:{wrong:"Bỏ cặp 1,N.",why:"Mọi ước đều phải tính.",input:"6",wrongOutput:"13"},
 challenge:test("16","341","1+4+16+64+256."),
 tests:[test("6","50","Ví dụ 1."),test("9","91","Ví dụ 2."),test("1","1","Biên nhỏ."),test("2","5","1²+2²."),test("3","10","Nguyên tố."),test("4","21","Căn 2 chỉ một lần."),test("16","341","Chính phương."),test("25","651","1+25+625."),test("10","130","1+4+25+100."),test("1000000","804107895","Biên lớn.")]
};
const lessons={LH147,TU184,TT113,SH099};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
