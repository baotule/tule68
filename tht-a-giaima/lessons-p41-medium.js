/* Trang 41: TU100, TT071, SH100, CS008. */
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
function queue(d,A,i,left,add,total,skip=0,done=false){let[n]=d,q=shell("HÀNG CHỜ · VIỆC NGẮN LÀM TRƯỚC","Mỗi giây phục vụ làm mọi bạn đứng sau chờ thêm.",P.blue)+chip(24,180,"ĐÃ XÉT BẠN",i??"—",P.blue)+chip(215,180,"CHỜ TĂNG THÊM",add??"—",P.gold)+chip(406,210,"TỔNG CHỜ",total??"—",P.teal)+pane();let idx=Math.max(0,(i??1)-1),ids=samples(n,idx),w=Math.min(74,550/ids.length),x=320-w*ids.length/2;
 ids.forEach((j,k)=>{let xx=x+k*w,on=i!=null&&i>0&&j===idx;q+=t(xx+w/2,153,j+1,11,P.muted,"middle")+r(xx+3,160,w-6,60,on?"#f5dfa7":"#e4eff5",on?P.gold:"#c1d9e4",7)+t(xx+w/2,194,A[j]+"s",String(A[j]).length>4?12:16,P.ink,"middle")+t(xx+w/2,212,on?"Đang xét":"",10,P.gold,"middle");});
 q+=t(320,252,left==null?"Thời gian mỗi bạn được ghi trên thẻ.":"Có "+left+" bạn phía sau cùng chờ thêm.",13,P.teal,"middle");
 return q+foot(done?"Tổng chờ tối thiểu: "+total+" giây.":skip?"Đã cộng "+skip+" bạn giữa (gộp).":"Không tính thời gian tự chấm bài của chính mình.",P.blue);}
const TU100={
 metric:{key:"checked",label:"Số bạn đã xét"},hook:"Gọi bạn cần ít thời gian trước. Mỗi thời gian chấm góp vào thời gian chờ của tất cả bạn đứng sau.",
 concept:[item("Thời gian chờ","Chỉ thời gian các bạn phía trước, không tính bài mình."),item("Việc ngắn trước","Nếu hai bạn liền nhau có bài dài rồi ngắn, đổi chỗ giảm tổng chờ đúng hiệu thời gian của hai bài; các bạn khác không đổi."),item("Đếm đóng góp","Bạn ở chỉ số i (từ 0) có N−1−i bạn đứng sau.")],
 strategy:[strat("Sắp tăng","t.sort()","Bài ngắn đứng trước."),strat("Đóng góp","them=t[i]*(n-1-i)","Mỗi bạn sau phải chờ thêm t[i]."),strat("Cộng","tong += them","In tổng tối thiểu.")],
 python:"n = int(input())\nt = list(map(int, input().split()))\nt.sort()\ntong = 0\nchecked = 0\nfor i in range(n):\n    sau = n-1-i\n    them = t[i]*sau\n    tong += them\n    checked += 1\nprint(tong)",
 parse(s){return inputList(s,2,100000,1,10000);},
 trace(d){let[n,A]=d,t=A.slice().sort((a,b)=>a-b),tong=0,checked=0,last=0,F=[frame(2,"Đọc thời gian","Có "+n+" bạn.",{n},queue(d,A)),frame(3,"Xếp từ ngắn đến dài","Đổi thứ tự gọi tên.",{n},queue(d,t)),frame(5,"Bắt đầu đếm","Chưa cộng thời gian chờ.",{tong,checked},queue(d,t,0,null,null,tong))];for(let i=0;i<n;i++){let sau=n-1-i,them=t[i]*sau;tong+=them;checked++;if(show(i,n)){F.push(frame(10,"Xét bạn "+checked,"Chấm "+t[i]+" giây, "+sau+" bạn sau cùng chờ.",{i,t_i:t[i],sau,them,tong,checked},queue(d,t,checked,sau,them,tong,checked-last-1)));last=checked;}}let output=String(tong);F.push(frame(11,"In tổng chờ",output,{tong,checked,output},queue(d,t,checked,0,0,tong,0,true)));return{output,frames:F};},
 quiz:[quiz("Bạn đầu tiên chờ bao nhiêu giây?",0,"Không ai trước."),quiz("Hai bài 6 và 2, gọi bài nào trước?",2,"Việc ngắn trước."),quiz("Bài cuối có góp vào thời gian chờ của các bạn khác không?","NO","Không ai phía sau.")],
 mistake:{wrong:"Sắp xếp từ dài đến ngắn.",why:"Các bạn sau chờ lâu hơn.",input:"2\n6 2",wrongOutput:"6"},
 challenge:test("4\n1 4 2 3","10","Thứ tự 1,2,3,4; chờ 0,1,3,6."),
 tests:[test("4\n6 2 5 3","17","Ví dụ 1."),test("3\n10 4 4","12","Ví dụ 2."),test("2\n6 2","2","Hai bài."),test("2\n1 1","1","Thời gian bằng."),test("4\n1 4 2 3","10","Tăng dần."),test("3\n3 2 1","4","Chờ 0,1,3."),test("3\n10000 10000 10000","30000","Biên t."),test("5\n1 1 1 1 1","10","Tổng 0…4."),test("3\n1 1 10000","3","Bài dài cuối."),test("2\n10000 1","1","Bài dài cuối.")]
};
function shifts(d,i,tot,day,best,peak,skip=0,done=false){let[N,A]=d,q=shell("TIỆM BÁNH · BA CA BÁN HÀNG","Cộng doanh thu riêng từng ca; chọn ngày cao điểm sớm nhất.",P.teal)+chip(24,180,"NGÀY ĐÃ XÉT",i??"—",P.blue)+chip(215,180,"NGÀY TỐT NHẤT",best??"—",P.gold)+chip(406,210,"ĐỈNH MỘT NGÀY",peak??"—",P.teal)+pane();
 ["SÁNG","CHIỀU","TỐI"].forEach((lab,j)=>{let x=47+j*193,c=[P.gold,P.blue,P.violet][j];q+=r(x,148,168,99,"#e9f2f5","#c3d7e2",8)+t(x+84,168,lab,12,c,"middle")+t(x+84,190,"Hôm nay: "+(day?day[j]:"—"),13,P.muted,"middle")+t(x+84,226,tot?tot[j]:"—",String(tot?.[j]).length>9?14:18,c,"middle")+t(x+84,240,"Cộng dồn",10,P.muted,"middle");});
 return q+foot(done?"In ba tổng ca ở dòng 1, ngày "+best+" ở dòng 2.":skip?"Đã cộng "+skip+" ngày giữa (gộp).":day?"Tổng hôm nay: "+day.reduce((a,b)=>a+b,0)+" nghìn.":"Ba ca bắt đầu từ 0.",P.teal);}
const TT071={
 metric:{key:"i",label:"Số ngày đã thống kê"},hook:"Mỗi ngày cộng ba doanh thu vào ba biến riêng; chỉ cập nhật ngày tốt nhất khi tổng hôm nay lớn hơn hẳn.",
 concept:[item("Ba tổng riêng","Sáng, chiều, tối được cộng qua mọi ngày."),item("Tổng của ngày","So doanh thu của ba ca cùng ngày, không so từng ca."),item("Ưu tiên sớm","Nếu tổng bằng kỷ lục trước đó, giữ ngày cũ.")],
 strategy:[strat("Khởi tạo","tong_s=tong_c=tong_t=0; max_ngay=-1","Chưa có dữ liệu ngày."),strat("Cộng dồn","tong_s += s; tong_c += c; tong_t += t","Đọc đúng từng hàng."),strat("Ngày cao điểm","if hom_nay > max_ngay: ...","Cập nhật ngày chỉ khi tăng kỷ lục.")],
 python:"n = int(input())\ntong_s, tong_c, tong_t = 0, 0, 0\nmax_ngay = -1\nngay_tot = 1\nfor ngay in range(1,n+1):\n    s, c, t = map(int,input().split())\n    tong_s += s\n    tong_c += c\n    tong_t += t\n    hom_nay = s+c+t\n    if hom_nay > max_ngay:\n        max_ngay = hom_nay\n        ngay_tot = ngay\nprint(tong_s,tong_c,tong_t)\nprint(ngay_tot)",
 parse(s){let a=s.replace(/(?:\r\n|\n|\r)$/,"").split(/\r\n|\r|\n/),n=num(tokens(a[0],1)[0],2,10000);if(a.length!==n+1)throw Error("Cần đúng N dòng doanh thu.");return[n,a.slice(1).map(x=>tokens(x,3).map(v=>num(v,1,100000)))];},
 trace(d){let[N,A]=d,tot=[0,0,0],max_ngay=-1,ngay_tot=1,i=0,last=0,F=[frame(1,"Đọc số ngày","Có "+N+" ngày.",{n:N},shifts(d)),frame(4,"Khởi tạo","Ba tổng từ 0, chưa có kỷ lục.",{i,tong_s:0,tong_c:0,tong_t:0},shifts(d,i,tot))];for(let day of A){i++;for(let j=0;j<3;j++)tot[j]+=day[j];let hom_nay=day.reduce((a,b)=>a+b,0),win=hom_nay>max_ngay;if(win){max_ngay=hom_nay;ngay_tot=i;}if(show(i-1,N)){F.push(frame(win?13:11,"Ngày "+i,(win?"Kỷ lục mới. ":"Giữ ngày cũ. ")+"Tổng hôm nay "+hom_nay+".",{i,ngay:i,s:day[0],c:day[1],t:day[2],tong_s:tot[0],tong_c:tot[1],tong_t:tot[2],hom_nay,max_ngay,ngay_tot},shifts(d,i,tot,day,ngay_tot,max_ngay,i-last-1)));last=i;}}let output=tot.join(" ")+"\n"+ngay_tot;F.push(frame(14,"In ba tổng ca",tot.join(" "),{i,tong_s:tot[0],tong_c:tot[1],tong_t:tot[2],ngay_tot},shifts(d,i,tot,A[N-1],ngay_tot,max_ngay,0,true)),frame(15,"In ngày tốt nhất",String(ngay_tot),{i,tong_s:tot[0],tong_c:tot[1],tong_t:tot[2],ngay_tot,output},shifts(d,i,tot,A[N-1],ngay_tot,max_ngay,0,true)));return{output,frames:F};},
 quiz:[quiz("Ngày 1 tổng 60, ngày 2 cũng 60: chọn?",1,"Ngày sớm nhất."),quiz("Ca sáng hai ngày 10 và 20, tổng?",30,"Cộng cùng ca."),quiz("In ngày cao điểm ở dòng nào?",2,"Dòng 1 là ba tổng ca.")],
 mistake:{wrong:"Cập nhật khi hom_nay >= max_ngay.",why:"Đồng hạng lại chọn ngày muộn.",input:"2\n1 2 3\n3 2 1",wrongOutput:"4 4 4\n2"},
 challenge:test("3\n1 2 3\n4 5 6\n5 5 5","10 12 14\n2","Hai ngày cuối cùng tổng 15, chọn ngày 2."),
 tests:[test("3\n10 20 15\n25 15 20\n20 20 20","55 55 55\n2","Ví dụ 1."),test("2\n40 30 25\n20 15 35","60 45 60\n1","Ví dụ 2."),test("2\n1 1 1\n1 1 1","2 2 2\n1","Đồng hạng."),test("2\n1 2 3\n3 2 1","4 4 4\n1","Đồng tổng."),test("3\n1 2 3\n4 5 6\n5 5 5","10 12 14\n2","Đồng hạng ngày 2,3."),test("2\n1 1 1\n2 2 2","3 3 3\n2","Ngày sau tốt."),test("2\n100000 100000 100000\n1 1 1","100001 100001 100001\n1","Biên."),test("2\n1 2 3\n4 5 6","5 7 9\n2","Từng ca."),test("3\n9 1 1\n1 9 1\n1 1 9","11 11 11\n1","Cả ba bằng tổng."),test("2\n10 1 1\n1 10 10","11 11 11\n2","Tổng ngày, không chỉ sáng.")]
};
function squares(n,a,b,rem,checked,dem,minA,hit,skip=0,done=false){let q=shell("HAI VƯỜN VUÔNG · TỔNG DIỆN TÍCH","Cạnh nguyên dương a≤b, chỉ đếm mỗi cặp một lần.",P.violet)+chip(24,180,"DIỆN TÍCH N",n,P.blue)+chip(215,180,"ĐÃ THỬ a",checked??"—",P.gold)+chip(406,210,"SỐ CẶP",dem??"—",P.teal)+pane();
 let side1=a==null?45:Math.max(16,Math.min(77,77*a/Math.max(a,b||1))),side2=77;
 [[151,a,side1,P.blue],[467,b,side2,P.gold]].forEach(([x,v,s,c])=>{q+=r(x-s/2,150,s,s,hit?"#c7e8dc":"#e4edf3",hit?P.teal:c,5)+t(x,245,v==null?"—":"Cạnh "+v,13,P.ink,"middle");});
 q+=t(320,179,"+",27,P.violet,"middle")+t(320,211,rem==null?"Chưa thử":hit?"Khớp N":"Không khớp",14,hit?P.teal:P.red,"middle")+t(320,248,rem==null?"":"Còn "+rem,12,P.muted,"middle");
 return q+foot(done?"In số cặp và cạnh a nhỏ nhất: "+dem+" "+minA+".":skip?"Đã thử "+skip+" giá trị a giữa (gộp).":rem==null?"Chỉ xét a khi 2a²≤N.":"Kiểm b² = N−a² chính xác, không làm tròn đáp số.",P.violet);}
const SH100={
 metric:{key:"checked",label:"Số cạnh a đã xét"},hook:"Chỉ cần thử a đến khi 2a²>N. Kiểm phần diện tích còn lại có phải số chính phương không.",
 concept:[item("Hai cạnh dương","Không tính cạnh 0; cho phép a=b."),item("Không đếm đảo","Chỉ xét a≤b, suy ra 2a²≤N."),item("Kiểm căn nguyên","Tính b gần căn bậc hai rồi kiểm b² đúng phần còn lại; lần gặp đầu có a nhỏ nhất.")],
 strategy:[strat("Duyệt","while 2*a*a <= n:","Bắt đầu a=1."),strat("Thử b","rem=n-a*a; b=int(rem**0.5)","Kiểm b*b==rem chính xác."),strat("Đếm","if dem==0: min_a=a; dem+=1","Chỉ gán cạnh nhỏ nhất ở cặp đầu tiên.")],
 python:"n = int(input())\ndem = 0\nmin_a = 0\na = 1\nchecked = 0\nwhile 2*a*a <= n:\n    rem = n-a*a\n    b = int(rem**0.5)\n    if b*b == rem:\n        if dem == 0:\n            min_a = a\n        dem += 1\n    a += 1\n    checked += 1\nprint(dem,min_a)",
 parse(s){return num(tokens(lines(s,1)[0],1)[0],2,1000000);},
 trace(n){let a=1,dem=0,min_a=0,checked=0,last=0,k=Math.floor(Math.sqrt(n/2)),F=[frame(1,"Đọc diện tích","N="+n+".",{n},squares(n)),frame(5,"Khởi tạo","Chưa xét cạnh nào.",{dem,min_a,checked},squares(n,null,null,null,checked,dem,min_a))];while(2*a*a<=n){let x=a,rem=n-x*x,b=Math.floor(Math.sqrt(rem)),hit=b*b===rem;if(hit){if(dem===0)min_a=x;dem++;}a++;checked++;if(show(x-1,k)){F.push(frame(14,"Thử a="+x,hit?"Tìm được cặp "+x+","+b+".":"Phần còn lại không chính phương.",{a,ung_vien:x,rem,b,hit,dem,min_a,checked},squares(n,x,b,rem,checked,dem,min_a,hit,checked-last-1)));last=checked;}}let output=dem+" "+min_a;F.push(frame(15,"In hai số",output,{dem,min_a,checked,output},squares(n,null,null,null,checked,dem,min_a,null,0,true)));return{output,frames:F};},
 quiz:[quiz("50 có cặp (5,5) được tính không?","YES","a≤b cho phép bằng."),quiz("25 có tính (0,5) không?","NO","Cạnh dương."),quiz("Nếu không có cặp in gì?","0 0","Theo đề.")],
 mistake:{wrong:"Đếm cả (a,b) và (b,a).",why:"Chỉ xét a≤b.",input:"25",wrongOutput:"2 3"},
 challenge:test("65","2 1","1²+8² và 4²+7²."),
 tests:[test("50","2 1","Ví dụ 1."),test("25","1 3","Ví dụ 2."),test("2","1 1","Biên nhỏ."),test("3","0 0","Không có."),test("5","1 1","1²+2²."),test("8","1 2","2²+2²."),test("9","0 0","Không có cạnh dương."),test("65","2 1","Hai cặp."),test("100","1 6","6²+8²."),test("1"+"000000","3 280","Biên N.")]
};
function digitCard(d,x,checked,dem,hit,skip=0,done=false){let[L,R,D]=d,q=shell("THẺ SỐ · CHỮ SỐ MAY MẮN","Mỗi số có D ít nhất một lần chỉ được đếm một thẻ.",P.gold)+chip(24,180,"CHỮ SỐ CẦN",D,P.gold)+chip(215,180,"THẺ ĐÃ XÉT",checked??"—",P.blue)+chip(406,210,"THẺ ĐẠT",dem??"—",P.teal)+pane();
 let s=x==null?"":String(x),w=Math.min(66,500/Math.max(1,s.length)),x0=320-s.length*w/2;[...s].forEach((c,j)=>{let xx=x0+w*j,on=c===String(D);q+=r(xx+3,154,w-6,67,on?"#f7dfa3":"#e3edf3",on?P.gold:"#bfd7e4",8)+t(xx+w/2,195,c,25,on?P.gold:P.ink,"middle");});q+=t(320,255,x==null?"Chưa mở thẻ.":hit?"Có D · đếm đúng một lần.":"Không có D · không đếm.",14,hit?P.teal:P.muted,"middle");
 return q+foot(done?"Tổng số thẻ đạt: "+dem+".":skip?"Đã kiểm "+skip+" thẻ giữa (gộp).":"Không thêm số 0 vào đầu khi viết số.",P.gold);}
const CS008={
 metric:{key:"checked",label:"Số thẻ đã xét"},hook:"Duyệt từng số L…R, kiểm ký tự D có trong cách viết số không; mỗi số chỉ cộng 1.",
 concept:[item("Đoạn đóng","Xét cả L và R."),item("Chữ số 0","Chỉ số 0 thật sự xuất hiện, không thêm 0 đầu."),item("Đếm số, không đếm chữ số","22 chứa 2 hai lần nhưng chỉ là một thẻ.")],
 strategy:[strat("Đọc","d=str(int(input()))","D là một ký tự 0…9."),strat("Duyệt","for x in range(l,r+1):","Xét đủ cả hai đầu."),strat("Nếu chứa","if d in str(x): dem += 1","Không đếm thêm lần xuất hiện khác.")],
 python:"l = int(input())\nr = int(input())\nd = str(int(input()))\ndem = 0\nchecked = 0\nfor x in range(l,r+1):\n    if d in str(x):\n        dem += 1\n    checked += 1\nprint(dem)",
 parse(s){let[l,r,d]=lines(s,3).map((x,i)=>num(tokens(x,1)[0],i===2?0:1,i===2?9:100000));if(l>r)throw Error("L phải không vượt R.");return[l,r,d];},
 trace(d){let[L,R,D]=d,dem=0,checked=0,last=0,F=[frame(3,"Đọc đoạn và chữ số","Tìm chữ số "+D+".",{l:L,r:R,d:String(D)},digitCard(d)),frame(5,"Bắt đầu kiểm","Chưa xét thẻ.",{dem,checked},digitCard(d,null,checked,dem))];for(let x=L;x<=R;x++){let hit=String(x).includes(String(D));if(hit)dem++;checked++;if(show(x-L,R-L+1)){F.push(frame(9,"Kiểm thẻ "+x,hit?"Có "+D+", đếm 1.":"Không có "+D+".",{x,hit,dem,checked},digitCard(d,x,checked,dem,hit,checked-last-1)));last=checked;}}let output=String(dem);F.push(frame(10,"In số thẻ",output,{dem,checked,output},digitCard(d,null,checked,dem,null,0,true)));return{output,frames:F};},
 quiz:[quiz("Thẻ 22 tìm D=2 đếm mấy?",1,"Chỉ đếm số."),quiz("Số 7 có chứa 0 không?","NO","Không thêm 0 đầu."),quiz("L=R=10,D=0 đếm?",1,"Xét cả hai đầu.")],
 mistake:{wrong:"Cộng theo số lần xuất hiện D.",why:"Thẻ nhiều chữ số giống vẫn chỉ tính một.",input:"22\n22\n2",wrongOutput:"2"},
 challenge:test("99\n101\n0","2","100 và 101."),
 tests:[test("10\n25\n2","7","Ví dụ 1."),test("1\n30\n0","3","Ví dụ 2."),test("1\n1\n1","1","Một thẻ."),test("1\n1\n0","0","Không thêm 0."),test("22\n22\n2","1","Lặp chữ số."),test("99\n101\n0","2","Qua hàng trăm."),test("100000\n100000\n0","1","Biên R."),test("100000\n100000\n9","0","Không có."),test("1\n9\n0","0","Số một chữ số."),test("1\n9\n5","1","Một thẻ đạt.")]
};
const lessons={TU100,TT071,SH100,CS008};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
