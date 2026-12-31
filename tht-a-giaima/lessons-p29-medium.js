/* Trang 29: TU187, TT015, SH127, CS086. */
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
function table(d,i,j,best,seen,skip=0,done=false){
 const[M,N,X]=d;let q=shell("BẢNG NHÂN · CHỌN Ô DƯỚI NGƯỠNG","Mỗi hàng tìm cột xa nhất có tích nhỏ hơn X.",P.blue)+chip(24,180,"NGƯỠNG X",X,P.gold)+chip(215,180,"HÀNG ĐÃ XÉT",seen??"—",P.blue)+chip(406,210,"LỚN NHẤT",best??"—",P.teal)+pane();
 const rows=M<=3?Array.from({length:M},(_,k)=>k+1):[Math.max(1,Math.min(M-2,(i||1)-1)),Math.max(2,Math.min(M-1,i||2)),Math.max(3,Math.min(M,(i||2)+1))];
 const cols=N<=7?Array.from({length:N},(_,k)=>k+1):Array.from({length:7},(_,k)=>Math.min(N-6,Math.max(1,(j||1)-3))+k);
 q+=t(54,153,"Hàng",12,P.muted);
 cols.forEach((c,k)=>q+=t(146+k*65,151,c,12,P.muted,"middle"));
 rows.forEach((a,l)=>{let y=159+l*31;q+=t(63,y+20,a,14,a===i?P.blue:P.muted,"middle");cols.forEach((b,k)=>{let v=a*b,on=a===i&&b===j,x=119+k*65;q+=r(x,y,54,28,on?"#b8e6d5":v<X?"#e3eff5":"#f3dedf",on?P.teal:"#bacfdb",5)+t(x+27,y+19,v,13,v<X?P.ink:P.red,"middle");});});
 return q+foot(done?"Đáp số: "+best+".":skip?"Đã tính "+skip+" hàng giữa (gộp).":i==null?"Ô đỏ có tích ≥ X, không đủ điều kiện.":j===0?"Hàng này không có ô nhỏ hơn X.":"Hàng "+i+": cột "+j+", tích "+i*j+".",P.blue);
}
const TU187={
 metric:{key:"seen",label:"Số hàng đã xét"},hook:"Tích i×j tăng khi cột j tăng. Mỗi hàng chỉ cần kiểm ô hợp lệ xa nhất.",
 concept:[item("Nhỏ hơn, không bằng","Tích bằng X cũng bị loại."),item("Hàng tăng dần","Ở hàng i, tìm cột lớn nhất j sao cho i×j≤X−1."),item("So sánh giữa các hàng","Giữ tích lớn nhất đã gặp, bắt đầu 0.")],
 strategy:[strat("Cột hợp lệ lớn nhất","j = min(n, (x-1)//i)","Nếu j=0 thì hàng không có ô hợp lệ."),strat("Giữ kỷ lục","best = max(best, i*j)","Chỉ một ứng viên ở mỗi hàng, vì ô khác không lớn hơn."),strat("Kết thúc","print(best)","Duyệt M hàng, không cần lưu bảng.")],
 python:"m, n, x = map(int, input().split())\nbest = 0\nfor i in range(1, m+1):\n    j = min(n, (x-1)//i)\n    best = max(best, i*j)\nprint(best)",
 parse(s){return tokens(lines(s,1)[0],3).map((x,i)=>num(x,i===2?2:1,i===2?6400:80));},
 trace(d){let[M,N,X]=d,best=0,old=0,F=[frame(1,"Đọc bảng","Bảng "+M+"×"+N+", ngưỡng "+X+".",{m:M,n:N,x:X},table(d)),frame(2,"Khởi tạo","Chưa xét hàng nào.",{best,seen:0},table(d,null,null,best,0))];for(let i=1;i<=M;i++){let j=Math.min(N,Math.floor((X-1)/i));best=Math.max(best,i*j);if(show(i-1,M)){F.push(frame(5,"Xét hàng "+i,"Cột hợp lệ xa nhất: "+j+". Kỷ lục "+best+".",{i,j,best,seen:i},table(d,i,j,best,i,i-old-1)));old=i;}}let output=String(best);F.push(frame(6,"In đáp số",output,{best,seen:M,output},table(d,null,null,best,M,0,true)));return{output,frames:F};},
 quiz:[quiz("Tích bằng X có được chọn không?","NO","Điều kiện nghiêm ngặt < X."),quiz("Hàng 3, X=10, N=4: cột xa nhất?",3,"3×3=9 < 10."),quiz("Bảng 4×4, X=10: kỷ lục?",9,"Lớn nhất dưới 10.")],
 mistake:{wrong:"Cho phép tích bằng X.",why:"Bảng 3×3, X=4: ô 4 bị loại vì phải nhỏ hơn X, đáp số 3.",input:"3 3 4",wrongOutput:"4"},
 challenge:test("5 7 22","21","Hàng 3 cột 7."),
 tests:[test("4 4 10","9","Ví dụ 1."),test("3 3 5","4","Ví dụ 2."),test("1 1 2","1","Nhỏ nhất."),test("3 3 4","3","Loại tích 4."),test("80 80 6400","6320","Loại 80×80."),test("80 1 2","1","Chỉ hàng 1."),test("1 80 6400","80","Mọi ô hợp lệ."),test("5 7 22","21","Hàng 3 cột 7."),test("2 2 3","2","Loại 4."),test("80 80 2","1","Chỉ 1×1.")]
};
function books(d,i,stock,peak,old=null,skip=0){let[N,S,days]=d,q=shell("THƯ VIỆN · NHẬT KÝ TRÊN KỆ","Sách nhập tăng tồn, sách mượn giảm tồn.",P.teal)+chip(24,180,"NGÀY ĐÃ XÉT",i??"—",P.blue)+chip(215,180,"TỒN KỆ",stock??"—",P.teal)+chip(406,210,"ĐỈNH CUỐI NGÀY",peak??"—",P.gold)+pane();
 let a=i>0?days[i-1][0]:null,b=i>0?days[i-1][1]:null;
 [[44,"TRƯỚC NGÀY",old??(i===0?S:"—"),P.blue],[187,"NHẬP",a??"—",P.teal],[330,"MƯỢN",b??"—",P.red],[473,"CUỐI NGÀY",i>0?stock:"—",P.gold]].forEach(([x,lab,v,c])=>{q+=r(x,153,123,88,"#edf5fa","#bcd4e0",8)+t(x+61.5,175,lab,11,c,"middle")+r(x+19,187,12,22,c,"none",2)+r(x+32,190,12,19,c,"none",2)+t(x+61.5,229,v,17,c,"middle");});
 if(i>0)q+=path("M 70 247 H 568",P.teal,2.5);
 return q+foot(skip?"Đã tính "+skip+" ngày giữa (gộp).":i>0?"Ngày "+i+": "+old+" + "+a+" − "+b+" = "+stock+".":"Tồn ban đầu không phải đỉnh cuối ngày.",P.teal);}
const TT015={
 metric:{key:"i",label:"Số ngày đã tính"},hook:"Cập nhật tồn cuối từng ngày; đỉnh chỉ xét sau mỗi ngày, không xét ban đầu.",
 concept:[item("Tồn kho","Tồn mới = tồn cũ + nhập − mượn."),item("Mốc cuối ngày","Không tính lúc vừa nhập hoặc tồn ban đầu vào kỷ lục."),item("Kỷ lục","Ban đầu đặt −1 vì mọi tồn cuối ngày đều không âm.")],
 strategy:[strat("Đọc dữ liệu","n, s = map(int, input().split())","N ngày, tồn ban đầu S."),strat("Cập nhật","s += a - b","Đọc đúng một cặp nhập/mượn mỗi ngày."),strat("Giữ đỉnh","peak = max(peak, s)","In tồn cuối và đỉnh trên hai dòng.")],
 python:"n, s = map(int, input().split())\npeak = -1\nfor i in range(1, n+1):\n    a, b = map(int, input().split())\n    s += a - b\n    peak = max(peak, s)\nprint(s)\nprint(peak)",
 parse(s){let raw=s.replace(/(?:\r\n|\n|\r)$/,"").split(/\r\n|\r|\n/),[N,S]=tokens(raw[0],2).map((x,i)=>num(x,i?0:1,i?100000:10000));if(raw.length!==N+1)throw Error("Cần đúng N dòng nhật ký.");let curr=S,days=raw.slice(1).map(x=>{let [a,b]=tokens(x,2).map(v=>num(v,0,100000));curr+=a-b;if(curr<0)throw Error("Tồn cuối ngày không được âm.");return[a,b];});return[N,S,days];},
 trace(d){let[N,S,days]=d,stock=S,peak=-1,last=0,old=S,F=[frame(1,"Đọc kho","Có "+N+" ngày theo dõi.",{n:N,s:S},books(d,null,null,null)),frame(2,"Chưa có ngày kết thúc","Không tính tồn ban đầu vào đỉnh.",{i:0,stock,peak},books(d,0,stock,null))];for(let j=0;j<N;j++){old=stock;let[a,b]=days[j];stock+=a-b;peak=Math.max(peak,stock);let i=j+1;if(show(j,N)){F.push(frame(6,"Cuối ngày "+i,"Tồn "+stock+" cuốn, đỉnh "+peak+".",{i,a,b,old,stock,peak,s:stock},books(d,i,stock,peak,old,i-last-1)));last=i;}}let output=stock+"\n"+peak;F.push(frame(7,"In tồn cuối",String(stock),{i:N,stock,peak,s:stock},books(d,N,stock,peak,old)),frame(8,"In đỉnh",String(peak),{i:N,stock,peak,s:stock,output},books(d,N,stock,peak,old)));return{output,frames:F};},
 quiz:[quiz("S=100, cuối ngày đầu còn 80: đỉnh?",80,"Không tính S."),quiz("Tồn 50, nhập 20, mượn 10?",60,"50+20−10."),quiz("Tồn cuối các ngày là 60,70,50: đỉnh?",70,"Lớn nhất sau các ngày.")],
 mistake:{wrong:"Gán peak=S ban đầu.",why:"Nếu mọi ngày đều giảm, đỉnh sẽ sai.",input:"1 100\n0 100",wrongOutput:"0\n100"},
 challenge:test("3 10\n5 0\n0 7\n1 0","9\n15","Cuối ngày 15,8,9."),
 tests:[test("3 50\n20 10\n15 5\n5 25","50\n70","Ví dụ 1."),test("4 100\n10 30\n25 5\n0 15\n5 10","80\n100","Ví dụ 2."),test("1 0\n0 0","0\n0","Tồn 0."),test("1 100\n0 100","0\n0","Không tính ban đầu."),test("1 100000\n100000 0","200000\n200000","Biên ngày."),test("2 0\n2 0\n0 2","0\n2","Đỉnh trước cuối."),test("2 10\n5 10\n0 5","0\n5","Giảm cả hai ngày."),test("3 10\n5 0\n0 7\n1 0","9\n15","Đỉnh ngày đầu."),test("2 5\n0 0\n0 0","5\n5","Bằng nhau."),test("2 0\n100000 100000\n100000 100000","0\n0","Chỉ xét cuối ngày.")]
};
function duo(d,a,dem,vis,skip=0,done=false){let[N,K]=d,b=a==null?null:N-a,valid=a!=null&&b%K===0,q=shell("THẺ CÙNG BỘI · GHÉP ĐÚNG TỔNG","a là bội của K, không vượt quá N/2.",P.violet)+chip(24,180,"TỔNG N",N,P.blue)+chip(215,180,"BỘI K",K,P.gold)+chip(406,210,"SỐ CẶP",dem??"—",P.teal)+pane();
 [[62,"THẺ a",a],[375,"THẺ b",b]].forEach(([x,lab,v])=>{q+=r(x,150,203,98,"#e9f1f6","#c2d9e4",12)+t(x+101.5,175,lab,13,P.muted,"middle")+t(x+101.5,208,v??"—",25,P.ink,"middle")+t(x+101.5,232,v==null?"Chưa xét":v%K===0?"Chia hết cho K":"Không chia hết",12,v==null?P.muted:v%K===0?P.teal:P.red,"middle");});
 if(a!=null)q+=t(320,207,"+",26,P.gold,"middle")+path("M 266 245 H 373",valid?P.teal:P.red,2);
 return q+foot(done?"Đã xét đủ "+vis+" bội không vượt N/2.":skip?"Đã xét "+skip+" bội giữa (gộp).":a==null?"Không đếm cặp đảo thứ tự.":valid?"Cặp hợp lệ.":"Loại cặp vì b không chia hết cho K.",P.violet);}
const SH127={
 metric:{key:"vis",label:"Số bội đã xét"},hook:"Chỉ thử a=K,2K,…≤N/2; nếu b=N−a cũng chia hết K thì đếm một cặp.",
 concept:[item("Hai số đều dương","Không thử a=0."),item("Không đếm trùng","a≤b, nên a≤N//2."),item("Điều kiện chia hết","a là bội K, b=N−a chia hết K đúng khi N chia hết K.")],
 strategy:[strat("Đọc","n = int(input()); k = int(input())","Hai dòng theo đề."),strat("Duyệt bội","for a in range(k, n//2+1, k):","Từ K đến nửa N."),strat("Kiểm b","if (n-a)%k == 0: dem += 1","Đếm, rồi in dem.")],
 python:"n = int(input())\nk = int(input())\ndem = 0\nfor a in range(k, n//2+1, k):\n    b = n-a\n    if b % k == 0:\n        dem += 1\nprint(dem)",
 parse(s){return lines(s,2).map((x,i)=>num(tokens(x,1)[0],1,i?100:5000));},
 trace(d){let[N,K]=d,c=Math.floor(N/(2*K)),dem=0,vis=0,last=0,F=[frame(2,"Đọc N và K","Hai vế đều phải chia hết K.",{n:N,k:K},duo(d,null,null,null)),frame(3,"Bắt đầu đếm","Chưa xét cặp.",{dem,vis},duo(d,null,dem,vis))];for(let j=1;j<=c;j++){let a=j*K,b=N-a;vis++;if(b%K===0)dem++;if(show(j-1,c)){F.push(frame(b%K===0?7:6,"Thử a="+a,"b="+b+(b%K===0?". Đếm cặp.":". Bỏ cặp."),{a,b,dem,vis},duo(d,a,dem,vis,j-last-1)));last=j;}}let output=String(dem);F.push(frame(8,"In số cặp",output,{dem,vis,output},duo(d,null,dem,vis,0,true)));return{output,frames:F};},
 quiz:[quiz("N=8,K=2 có mấy cặp?",2,"(2,6),(4,4)."),quiz("N=9,K=2 có cặp không?","NO","Tổng hai bội 2 luôn chẵn."),quiz("a=b được tính không?","YES","a≤b cho phép bằng nhau.")],
 mistake:{wrong:"Thử cả a từ K đến N−K.",why:"Cặp đảo thứ tự bị đếm hai lần.",input:"8\n2",wrongOutput:"3"},
 challenge:test("24\n4","3","(4,20),(8,16),(12,12)."),
 tests:[test("2\n1","1","Ví dụ 1."),test("4\n1","2","Ví dụ 2."),test("1\n1","0","Không có cặp."),test("8\n2","2","Không đếm đảo."),test("9\n2","0","N không chia K."),test("2\n2","0","Cần hai số dương."),test("200\n100","1","Hai thẻ 100."),test("5000\n1","2500","Biên N."),test("5000\n100","25","Biên K."),test("24\n4","3","Ba cặp.")]
};
function rotate(s,k,best,step,value,done=false){let q=shell("VÒNG XOAY · CHỮ SỐ ĐẦU RA CUỐI","Giữ mọi chữ số của vòng, đọc giá trị nguyên khi so sánh.",P.gold)+chip(24,180,"BƯỚC XOAY",k??"—",P.blue)+chip(215,180,"GIÁ TRỊ",value??"—",P.violet)+chip(406,210,"KỶ LỤC",best??"—",P.teal)+pane();let n=s.length,dx=Math.min(65,485/n),start=320-dx*n/2;
 [...s].forEach((c,i)=>{let x=start+dx*i;q+=r(x,169,dx-6,48,i===0?"#f5dfae":"#dbeef3",i===0?P.gold:P.blue,8)+t(x+(dx-6)/2,199,c,23,P.ink,"middle");});
 if(k>0)q+=path("M "+(start+dx/2)+" 161 Q 320 126 "+(start+dx*(n-.5))+" 161 l -8 -3",P.gold,2.5);
 q+=t(320,241,step==null?"Chưa xét":"Kỷ lục đạt lần đầu ở bước "+step,13,P.teal,"middle");
 return q+foot(done?"In "+best+" và "+step+".":k==null?"Vòng giữ nguyên độ dài, kể cả chữ số 0.":"Đọc "+s+" thành "+value+".",P.gold);}
const CS086={
 metric:{key:"k",label:"Số bước xoay đã thử"},hook:"So sánh đủ m trạng thái vòng xoay; chỉ cập nhật khi lớn hơn hẳn để giữ bước nhỏ nhất.",
 concept:[item("Xoay trái","Chữ số đầu chuyển xuống cuối."),item("Giữ số 0","Giữ xâu đầy đủ để xoay tiếp; int(s) bỏ số 0 đầu khi so sánh."),item("Kỷ lục đầu tiên","Nếu giá trị bằng kỷ lục, không đổi bước.")],
 strategy:[strat("Bắt đầu","s = str(int(input())); best = int(s)","Giá trị tại bước 0, bước tốt nhất 0."),strat("Xoay","s = s[1:] + s[0]","Lặp từ 1 đến m−1."),strat("So sánh","if v > best: ...","Cập nhật cả hai khi lớn hơn hẳn.")],
 python:"s = str(int(input()))\nm = len(s)\nbest = int(s)\nbuoc = 0\nfor k in range(1, m):\n    s = s[1:] + s[0]\n    v = int(s)\n    if v > best:\n        best = v\n        buoc = k\nprint(best, buoc)",
 parse(s){return String(num(tokens(lines(s,1)[0],1)[0],10,1000000));},
 trace(orig){let s=orig,best=Number(s),buoc=0,F=[frame(2,"Đọc dãy chữ số","Có "+s.length+" chữ số.",{s,m:s.length},rotate(s)),frame(4,"Bước 0","Giá trị ban đầu "+best+".",{s,k:0,v:best,best,buoc},rotate(s,0,best,buoc,best))];for(let k=1;k<orig.length;k++){s=s.slice(1)+s[0];let v=Number(s),improved=v>best;if(improved){best=v;buoc=k;}F.push(frame(improved?10:8,"Xoay "+k,"Đọc được "+v+". "+(improved?"Kỷ lục mới.":"Giữ kỷ lục cũ."),{s,k,v,best,buoc},rotate(s,k,best,buoc,v)));}let output=best+" "+buoc;F.push(frame(11,"In kỷ lục và bước",output,{s,k:orig.length-1,best,buoc,output},rotate(s,orig.length-1,best,buoc,Number(s),true)));return{output,frames:F};},
 quiz:[quiz("192 xoay trái một bước?",921,"Chuyển 1 xuống cuối."),quiz("101 xoay một bước được xâu nào?","011","Giữ 0 đầu trong xâu."),quiz("111 đạt lớn nhất ở bước nào?",0,"Mọi giá trị bằng nhau, giữ bước đầu.")],
 mistake:{wrong:"Cập nhật khi v>=best.",why:"Bằng kỷ lục không phải bước nhỏ hơn.",input:"111",wrongOutput:"111 2"},
 challenge:test("1010","1010 0","Xoay 2 bước bằng kỷ lục nhưng bước 0 ít hơn."),
 tests:[test("192","921 1","Ví dụ 1."),test("348","834 2","Ví dụ 2."),test("10","10 0","Hai chữ số."),test("11","11 0","Đồng hạng."),test("1010","1010 0","Lặp chu kỳ."),test("109","910 2","Giữ số 0 khi xoay."),test("1000000","1000000 0","Biên trên."),test("91","91 0","Trạng thái ban đầu tốt."),test("1212","2121 1","Đạt cùng giá trị ở bước 1 và 3."),test("123","312 2","Tốt nhất bước cuối.")]
};
const lessons={TU187,TT015,SH127,CS086};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
