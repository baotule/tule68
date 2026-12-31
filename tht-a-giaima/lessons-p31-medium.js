/* Trang 31: MP020, LH211, TU039, TT078. */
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
function lights(d,a,step,count,skip=0,done=false){
 let[N,K]=d,q=shell("HÀNH LANG · ĐẢO TRẠNG THÁI ĐÈN","Lượt i chỉ đảo các bóng có số thứ tự chia hết cho i.",P.gold)+chip(24,180,"LƯỢT ĐÃ XÉT",step??"—",P.blue)+chip(215,180,"BÓNG SÁNG",count??"—",P.teal)+chip(406,210,"TỔNG BÓNG",N,P.violet)+pane();
 let ids=N<=10?Array.from({length:N},(_,j)=>j+1):[...new Set([1,2,3,4,Math.min(N,step||5),N-2,N-1,N])].sort((x,y)=>x-y);let dx=Math.min(56,545/ids.length),x0=320-dx*ids.length/2;
 ids.forEach((j,k)=>{let x=x0+dx*(k+.5),on=!!a[j],hit=step>0&&j%step===0;q+=r(x-dx*.43,147,dx*.83,89,hit?"#fff4d2":"#e8f1f6",hit?P.gold:"#c4dbe5",6)+circ(x,177,15,on?"#ffe17b":"#bdced8",on?P.gold:"#8da9b8")+r(x-7,190,14,8,on?"#b77c2a":"#819aa9","none",2)+t(x,219,j,12,P.ink,"middle");if(hit)q+=path("M "+(x-13)+" 224 H "+(x+13),P.gold,2);});
 q+=t(320,256,N>10?"Hiển thị một số bóng; số đếm bao gồm toàn bộ.":"Vàng: sáng; xám: tắt; viền vàng: bóng vừa đảo.",12,P.muted,"middle");
 return q+foot(done?"Đã xử lý mọi lượt; lượt vượt N không đảo bóng.":skip?"Đã tính "+skip+" lượt ở giữa (gộp).":step==null?"Tất cả bóng ban đầu đều tắt.":step===0?"Chưa đảo bóng nào.":"Lượt "+step+": chỉ đảo bội của "+step+".",P.gold);
}
const MP020={
 metric:{key:"step",label:"Số lượt đã xử lý"},hook:"Dùng 0 và 1 mô tả tắt/sáng. Lượt i đảo đúng các bội i, không cần thử bóng khác.",
 concept:[item("Trạng thái","0 là tắt; 1 là sáng. Đảo bằng 1−trạng thái."),item("Duyệt bội","Ở lượt i, dãy bóng cần đảo là i,2i,3i,… không vượt N."),item("Lượt dư","i>N không có bội nào trong hành lang; chỉ cần min(K,N) lượt.")],
 strategy:[strat("Tạo danh sách","den = [0]*(n+1)","Bỏ ô 0 để số thứ tự trùng chỉ số."),strat("Đảo đúng bội","for j in range(i,n+1,i): den[j]=1-den[j]","Bước nhảy i."),strat("Đếm sau cùng","dem, lon = ...","Duyệt từ 1 đến N, tăng đếm và cập nhật số bóng sáng lớn nhất.")],
 python:"n, k = map(int, input().split())\nden = [0]*(n+1)\nfor i in range(1, min(k,n)+1):\n    for j in range(i, n+1, i):\n        den[j] = 1-den[j]\ndem = 0\nlon = 0\nfor j in range(1, n+1):\n    if den[j] == 1:\n        dem += 1\n        lon = j\nprint(dem)\nprint(lon)",
 parse(s){return tokens(lines(s,1)[0],2).map(x=>num(x,1,1000));},
 trace(d){let[N,K]=d,a=Array(N+1).fill(0),c=0,old=0,stop=Math.min(N,K),F=[frame(1,"Đọc hành lang","N="+N+", K="+K+".",{n:N,k:K},lights(d,a)),frame(2,"Tắt toàn bộ","Mỗi bóng bắt đầu ở 0.",{step:0},lights(d,a,0,0))];for(let i=1;i<=stop;i++){for(let j=i;j<=N;j+=i){a[j]=1-a[j];c+=a[j]?1:-1;}if(show(i-1,stop)){F.push(frame(5,"Lượt "+i,"Đã đảo "+Math.floor(N/i)+" bóng, hiện sáng "+c+".",{step:i,sang:c},lights(d,a,i,c,i-old-1)));old=i;}}let dem=0,lon=0;for(let j=1;j<=N;j++)if(a[j]){dem++;lon=j;}let output=dem+"\n"+lon;F.push(frame(11,"Đếm và tìm số lớn nhất","Sáng "+dem+" bóng, xa nhất "+lon+".",{step:stop,dem,lon},lights(d,a,stop,dem,0,true)),frame(12,"In số bóng sáng",String(dem),{step:stop,dem,lon},lights(d,a,stop,dem,0,true)),frame(13,"In số thứ tự lớn nhất",String(lon),{step:stop,dem,lon,output},lights(d,a,stop,dem,0,true)));return{output,frames:F};},
 quiz:[quiz("Bóng 6 bị đảo ở lượt 2 không?","YES","6 chia hết 2."),quiz("Bóng sáng bị đảo trở thành?","TẮT","1−1=0."),quiz("N=10,K=10 có bóng sáng lớn nhất?",9,"Các bóng 1,4,9.")],
 mistake:{wrong:"Chỉ bật đèn ở mỗi lượt, không đảo.",why:"Bóng sáng phải tắt khi gặp lượt là ước của nó.",input:"6 3",wrongOutput:"6\n6"},
 challenge:test("5 2","3\n5","Bóng 1,3,5 sáng."),
 tests:[test("6 3","3\n6","Ví dụ 1."),test("10 10","3\n9","Ví dụ 2."),test("1 1","1\n1","Một bóng."),test("1 1000","1\n1","Lượt thừa."),test("5 1","5\n5","Tất cả sáng."),test("5 2","3\n5","Đảo bóng chẵn."),test("4 4","2\n4","Số chính phương."),test("9 1000","3\n9","Lượt dư."),test("1000 1","1000\n1000","Biên N."),test("1000 1000","31\n961","31 số chính phương.")]
};
function triangles(d,k1,k2,c1,c2,done=false){let[n1,m1,n2,m2]=d,q=shell("HAI LƯỚI · TAM GIÁC VUÔNG CÂN","Cạnh bị giới hạn bởi chiều ngắn hơn.",P.violet)+chip(24,180,"LƯỚI 1",n1+" × "+m1,P.blue)+chip(215,180,"LƯỚI 2",n2+" × "+m2,P.gold)+chip(406,210,"SO SÁNH",done?(c1===c2?"BANG":c1>c2?"1":"2"):"—",P.teal)+pane();
 [[55,n1,m1,k1,c1,P.blue],[347,n2,m2,k2,c2,P.gold]].forEach(([x,n,m,k,c,col])=>{let K=Math.min(n,m),v=Math.min(5,K),unit=17,xx=x+12,yy=145;q+=t(x+114,151,"Lưới "+n+"×"+m,12,col,"middle");
 for(let i=0;i<v;i++)for(let j=0;j<v;j++)q+=r(xx+j*unit,159+i*unit,unit-1,unit-1,k!=null&&j<=i?"#c4e6dc":"#e8f0f5",k!=null&&j<=i?P.teal:"#c2d6e1",2);
 q+=t(x+168,187,k==null?"K = —":"K = "+k,14,P.ink,"middle")+t(x+168,210,c==null?"Ô = —":"Ô = "+c,13,P.teal,"middle")+t(x+168,231,K>5?"Thu gọn":"Minh họa",10,P.muted,"middle");if(k!=null)q+=path("M "+xx+" 159 V "+(159+v*unit)+" H "+(xx+v*unit),col,2);});
 return q+foot(done?"Lưới có cạnh lớn hơn cũng có số ô lớn hơn.":"Tổng các hàng 1+2+…+K = K(K+1)/2.",P.violet);
}
const LH211={
 metric:{key:"doneCount",label:"Số lưới đã tính"},hook:"Mỗi tam giác lớn nhất có cạnh min(hàng,cột). Dùng tổng 1+2+…+K để so.",
 concept:[item("Chiều ngắn giới hạn","Tam giác vuông cân cần đủ K hàng và K cột."),item("Đếm ô","Hàng 1 có 1 ô, hàng 2 có 2 ô,… K(K+1)//2."),item("Ba kết quả","Lưới 1 lớn hơn in 1; lưới 2 lớn hơn in 2; bằng nhau in BANG.")],
 strategy:[strat("Cạnh","k1=min(n1,m1); k2=min(n2,m2)","Lấy chiều ngắn mỗi lưới."),strat("Số ô","c1=k1*(k1+1)//2","Tính tương tự c2."),strat("So","if c1>c2: ... elif c1<c2: ... else: ...","In đúng một kết quả.")],
 python:"n1, m1, n2, m2 = map(int, input().split())\nk1 = min(n1,m1)\nc1 = k1*(k1+1)//2\nk2 = min(n2,m2)\nc2 = k2*(k2+1)//2\nif c1 > c2:\n    result = 1\nelif c1 < c2:\n    result = 2\nelse:\n    result = 'BANG'\nprint(result)",
 parse(s){return tokens(lines(s,1)[0],4).map(x=>num(x,1,200));},
 trace(d){let[n1,m1,n2,m2]=d,k1=Math.min(n1,m1),k2=Math.min(n2,m2),c1=k1*(k1+1)/2,c2=k2*(k2+1)/2,output=c1===c2?"BANG":c1>c2?"1":"2";return{output,frames:[frame(1,"Đọc hai lưới","Cạnh chưa xác định.",{n1,m1,n2,m2,doneCount:0},triangles(d)),frame(2,"Cạnh lưới 1","Chiều ngắn "+k1+".",{k1,doneCount:0},triangles(d,k1)),frame(3,"Tính ô lưới 1","Có "+c1+" ô.",{k1,c1,doneCount:1},triangles(d,k1,null,c1)),frame(4,"Cạnh lưới 2","Chiều ngắn "+k2+".",{k1,c1,k2,doneCount:1},triangles(d,k1,k2,c1)),frame(5,"Tính ô lưới 2","Có "+c2+" ô.",{k1,k2,c1,c2,doneCount:2},triangles(d,k1,k2,c1,c2)),frame(output==="1"?7:output==="2"?9:11,"Chọn kết quả",output,{k1,k2,c1,c2,doneCount:2,result:output},triangles(d,k1,k2,c1,c2,true)),frame(12,"In kết quả",output,{k1,k2,c1,c2,doneCount:2,output},triangles(d,k1,k2,c1,c2,true))]};},
 quiz:[quiz("Lưới 3×7 có cạnh K?",3,"Chiều ngắn 3."),quiz("Tam giác K=4 có mấy ô?",10,"1+2+3+4."),quiz("Lưới 3×7 và 3×3 in gì?","BANG","Cả hai cạnh 3.")],
 mistake:{wrong:"So diện tích toàn lưới.",why:"Tam giác giới hạn theo chiều ngắn, không theo tổng ô lưới.",input:"1 200 2 2",wrongOutput:"1"},
 challenge:test("3 100 5 4","2","Cạnh 3 so với 4."),
 tests:[test("4 4 2 2","1","Ví dụ 1."),test("2 2 3 3","2","Ví dụ 2."),test("1 1 1 1","BANG","Biên."),test("1 200 2 2","2","So cạnh ngắn."),test("200 1 1 200","BANG","Xoay lưới."),test("200 200 199 200","1","Biên lớn."),test("3 100 5 4","2","Cạnh 3 và 4."),test("3 7 3 3","BANG","Một cạnh giống."),test("8 8 9 7","1","8>7."),test("1 2 2 1","BANG","Cạnh 1.")]
};
function shelves(d,k,left,right,bestK,bestDiff,skip=0,done=false){let[n,A]=d,q=shell("GIÁ SÁCH · CẮT THÀNH HAI PHẦN","Thử vị trí cắt 1…N−1, không để bên nào rỗng.",P.violet)+chip(24,180,"VỊ TRÍ CẮT",k??"—",P.blue)+chip(215,180,"CẮT TỐT NHẤT",bestK??"—",P.gold)+chip(406,210,"LỆCH ÍT NHẤT",bestDiff??"—",P.teal)+pane();let ids=n<=7?Array.from({length:n},(_,j)=>j):[...new Set([0,1,Math.max(0,(k||1)-2),Math.max(0,(k||1)-1),Math.min(n-1,k||1),n-2,n-1])].sort((a,b)=>a-b),w=Math.min(72,550/ids.length),x0=320-w*ids.length/2;
 ids.forEach((j,l)=>{let x=x0+l*w,on=k==null?null:j<k;q+=r(x+3,158,w-6,54,on==null?"#eaf0f6":on?"#dcecf7":"#e6ddf1",on==null?"#c5d8e3":on?P.blue:P.violet,5)+t(x+w/2,175,j+1,10,P.muted,"middle")+t(x+w/2,196,A[j],12,P.ink,"middle");if(k!=null&&j===k-1)q+=path("M "+(x+w)+" 150 V 221",P.gold,3);});
 q+=t(160,244,left==null?"TRÁI: —":"TRÁI: "+left,15,P.blue,"middle")+t(480,244,right==null?"PHẢI: —":"PHẢI: "+right,15,P.violet,"middle");return q+foot(skip?"Đã tính "+skip+" vị trí giữa (gộp).":done?"In vị trí "+bestK+" và độ lệch "+bestDiff+".":left==null?"Hai phần đều phải liên tiếp, không rỗng.":"Độ lệch hiện tại: "+Math.abs(left-right)+".",P.violet);}
const TU039={
 metric:{key:"k",label:"Vị trí cắt đã xét"},hook:"Tính tổng một lần; thêm từng ngăn vào bên trái để suy ra tổng phải. Giữ vị trí sớm nhất nếu bằng nhau.",
 concept:[item("Cắt một lần","k phải từ 1 đến N−1; hai bên đều có ngăn."),item("Tổng tích lũy","Trái += ngăn mới; phải = tổng−trái."),item("Đồng hạng","Duyệt k tăng dần. Chỉ đổi k khi độ lệch nhỏ hơn hẳn.")],
 strategy:[strat("Tổng","tong = sum(a)","Tính tổng cả giá một lần."),strat("Mỗi vị trí","trai += a[k-1]; phai = tong-trai","Sai số = abs(trai−phai)."),strat("Giữ nhỏ nhất","if lech < best: ...","Không cập nhật nếu bằng nhau.")],
 python:"n = int(input())\na = list(map(int, input().split()))\ntong = sum(a)\ntrai = 0\nbest = tong\nvi_tri = 0\nfor k in range(1,n):\n    trai += a[k-1]\n    phai = tong-trai\n    lech = abs(trai-phai)\n    if lech < best:\n        best = lech\n        vi_tri = k\nprint(vi_tri, best)",
 parse(s){return inputList(s,2,100000,1,1000000);},
 trace(d){let[n,A]=d,tong=A.reduce((a,b)=>a+b,0),trai=0,best=tong,vi_tri=0,old=0,F=[frame(3,"Tổng toàn giá","Có "+tong+" quyển.",{n,tong},shelves(d)),frame(6,"Chuẩn bị","Chưa thử vị trí cắt.",{k:0,trai,best,vi_tri},shelves(d,null,null,null,null,null))];for(let k=1;k<n;k++){trai+=A[k-1];let phai=tong-trai,lech=Math.abs(trai-phai),win=lech<best;if(win){best=lech;vi_tri=k;}if(show(k-1,n-1)){F.push(frame(win?13:11,"Cắt sau ngăn "+k,"Trái "+trai+", phải "+phai+", lệch "+lech+".",{k,trai,phai,lech,best,vi_tri},shelves(d,k,trai,phai,vi_tri,best,k-old-1)));old=k;}}let output=vi_tri+" "+best;F.push(frame(14,"In vị trí và độ lệch",output,{k:n-1,best,vi_tri,output},shelves(d,vi_tri,A.slice(0,vi_tri).reduce((a,b)=>a+b,0),tong-A.slice(0,vi_tri).reduce((a,b)=>a+b,0),vi_tri,best,0,true)));return{output,frames:F};},
 quiz:[quiz("Có được cắt sau ngăn N không?","NO","Bên phải rỗng."),quiz("Tổng 18, trái 9: lệch?",0,"Phải 9."),quiz("Hai vị trí có độ lệch bằng nhau chọn?","Nhỏ nhất","Duyệt tăng dần và không đổi khi bằng.")],
 mistake:{wrong:"Cập nhật nếu lech<=best.",why:"Đồng hạng phải giữ vị trí sớm nhất.",input:"3\n1 1 1",wrongOutput:"2 1"},
 challenge:test("4\n1 2 2 1","2 0","Hai bên đều 3."),
 tests:[test("5\n3 4 2 5 4","3 0","Ví dụ 1."),test("4\n2 6 3 2","2 3","Ví dụ 2."),test("2\n1 1","1 0","Biên nhỏ."),test("2\n1 1000000","1 999999","Lệch lớn."),test("3\n1 1 1","1 1","Đồng hạng."),test("4\n1 2 2 1","2 0","Cân bằng."),test("3\n10 1 1","1 8","Cắt sớm."),test("3\n1 1 10","2 8","Cắt cuối."),test("3\n1000000 1000000 1000000","1 1000000","Biên a, tie."),test("4\n1 1 1 1","2 0","Hai bên 2.")]
};
function water(d,i,total,boxes,left){let[n,A]=d,q=shell("NGÀY HỘI · NƯỚC CHO CẢ TRƯỜNG","Gộp sĩ số rồi mua nguyên thùng 24 chai.",P.blue)+chip(24,180,"LỚP ĐÃ TÍNH",i??"—",P.violet)+chip(215,180,"HỌC SINH",total??"—",P.blue)+chip(406,210,"SỐ THÙNG",boxes??"—",P.teal)+pane();
 if(boxes==null){let k=i>0?i-1:0,ids=n<=7?Array.from({length:n},(_,j)=>j):samples(n,k),dx=Math.min(70,540/ids.length),x0=320-dx*ids.length/2;ids.forEach((j,l)=>{let x=x0+l*dx;q+=r(x+3,153,dx-6,80,j<(i??0)?"#d2ece3":"#e9f1f5","#c3dce3",6)+t(x+dx/2,176,"Lớp "+(j+1),11,P.muted,"middle")+t(x+dx/2,210,A[j],20,P.blue,"middle");});q+=t(320,254,n>7?"Mỗi lớp cộng đúng một lần, minh họa một số lớp.":"Mỗi lớp góp sĩ số vào tổng.",12,P.muted,"middle");}
 else{q+=r(53,148,235,103,"#e3eef4","#bcd6e1",9)+t(170,169,"MỖI THÙNG: 24 CHAI",12,P.muted,"middle");for(let j=0;j<24;j++){let x=77+(j%12)*16,y=182+Math.floor(j/12)*26;q+=r(x,y,10,19,"#9ad8e5",P.blue,3)+r(x+2,y-3,6,4,P.blue,"none",1);}q+=t(170,244,"Mô hình một thùng",11,P.muted,"middle")+r(338,148,246,103,"#d9eee6","#b3d8cc",9)+t(461,174,"TỔNG CHAI MUA",12,P.muted,"middle")+t(461,205,boxes*24,22,P.teal,"middle")+t(461,235,left==null?"Dư: —":"Dư "+left+" chai",15,P.gold,"middle");}
 return q+foot(left!=null?"Dư = số chai mua − số học sinh.":boxes!=null?"Mua tròn lên để không thiếu chai.":"Cộng tất cả sĩ số trước khi chia.",P.blue);}
const TT078={
 metric:{key:"i",label:"Số lớp đã tính"},hook:"Mua chung toàn trường: cộng sĩ số trước, làm tròn lên số thùng, trừ số chai đã phát.",
 concept:[item("Một chai mỗi em","Tổng học sinh bằng số chai cần."),item("Chia nguyên thùng","Nếu dư khi chia 24, cần thêm một thùng."),item("Dư sau khi phát","Thùng×24 − tổng học sinh, luôn 0…23.")],
 strategy:[strat("Cộng sĩ số","tong += s[j]","Duyệt từng lớp."),strat("Làm tròn lên","thung = (tong+23)//24","Nếu tổng chia hết 24 thì không mua thừa."),strat("Tính dư","du = thung*24-tong","In số thùng rồi số chai dư.")],
 python:"n = int(input())\ns = list(map(int, input().split()))\ntong = 0\ni = 0\nfor j in range(n):\n    tong += s[j]\n    i += 1\nthung = (tong+23)//24\ndu = thung*24-tong\nprint(thung, du)",
 parse(s){return inputList(s,1,10000,1,100);},
 trace(d){let[n,A]=d,tong=0,i=0,old=0,F=[frame(2,"Đọc sĩ số","Có "+n+" lớp.",{n},water(d)),frame(4,"Chưa cộng lớp","Tổng bắt đầu từ 0.",{i,tong},water(d,i,tong))];for(let j=0;j<n;j++){tong+=A[j];i++;if(show(j,n)){F.push(frame(7,"Cộng lớp "+i,(i-old>1?"Đã tính "+(i-old-1)+" lớp giữa. ":"")+"Tổng "+tong+".",{i,j,tong},water(d,i,tong)));old=i;}}let thung=Math.floor((tong+23)/24),du=thung*24-tong,output=thung+" "+du;F.push(frame(8,"Số thùng ít nhất",String(thung),{i,tong,thung},water(d,i,tong,thung)),frame(9,"Số chai dư",String(du),{i,tong,thung,du},water(d,i,tong,thung,du)),frame(10,"In hai kết quả",output,{i,tong,thung,du,output},water(d,i,tong,thung,du)));return{output,frames:F};},
 quiz:[quiz("48 học sinh cần mấy thùng?",2,"48 chia hết 24."),quiz("49 học sinh cần mấy thùng?",3,"2 thùng thiếu 1 chai."),quiz("49 học sinh, 3 thùng còn dư?",23,"72−49.")],
 mistake:{wrong:"Dùng tong//24 không làm tròn lên.",why:"Khi có dư sẽ thiếu nước.",input:"1\n25",wrongOutput:"1 -1"},
 challenge:test("2\n12 13","2 23","25 học sinh."),
 tests:[test("3\n30 28 25","4 13","Ví dụ 1."),test("4\n35 32 34 30","6 13","Ví dụ 2."),test("1\n1","1 23","Biên nhỏ."),test("1\n24","1 0","Vừa thùng."),test("1\n25","2 23","Thêm một thùng."),test("1\n100","5 20","Sĩ số biên."),test("2\n12 13","2 23","Cộng trước chia."),test("2\n12 12","1 0","Gộp vừa."),test("3\n23 24 25","3 0","Tổng 72."),test("2\n48 1","3 23","Tổng 49.")]
};
const lessons={MP020,LH211,TU039,TT078};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
