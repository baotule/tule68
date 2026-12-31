/* Trang 33: DL055, DT048, MP063, LH224. */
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
function cards(d,A,i,diff,checked,sorted=false,done=null,skip=0){let[n]=d,q=shell("BỘ THẺ · LIỀN KỀ ĐÚNG MỘT","Xếp tăng dần, rồi kiểm từng cặp đứng cạnh nhau.",P.blue)+chip(24,180,"SỐ THẺ",n,P.violet)+chip(215,180,"CẶP ĐÃ XÉT",checked??"—",P.blue)+chip(406,210,"HIỆU HAI THẺ",diff??"—",P.teal)+pane();let ids=samples(n,i??0),w=Math.min(72,550/ids.length),x0=320-w*ids.length/2;
 ids.forEach((j,k)=>{let x=x0+k*w,on=i!=null&&(j===i||j===i+1);q+=t(x+w/2,153,j+1,11,P.muted,"middle")+r(x+3,160,w-6,59,on?(diff===1?"#cdebe0":"#f6dfe0"):"#e7f0f5",on?(diff===1?P.teal:P.red):"#bfd6e1",7)+t(x+w/2,195,A[j],13,P.ink,"middle");});
 q+=t(320,247,sorted?"Đã xếp tăng dần"+(n>7?" · minh họa một số vị trí":""):"Thứ tự ban đầu",13,P.blue,"middle");
 return q+foot(done!=null?"Kết quả: "+done+".":skip?"Đã kiểm "+skip+" cặp giữa (gộp).":i==null?"Không bỏ hoặc thêm thẻ trong lúc xếp.":A[i+1]+" − "+A[i]+" = "+diff+(diff===1?" · Đạt":" · Không đạt"),P.blue);}
const DL055={
 metric:{key:"checked",label:"Số cặp đã kiểm"},hook:"Xếp tăng dần rồi kiểm hiệu mỗi cặp kề. Một hiệu khác 1 đủ để loại cả bộ.",
 concept:[item("Sắp xếp","Đổi thứ tự, vẫn giữ nguyên mọi thẻ."),item("Hiệu đúng 1","Cặp kề phải tăng 1, không được 0 hoặc lớn hơn 1."),item("Dừng sớm","Gặp cặp sai thì kết quả NO, không cần thử tiếp.")],
 strategy:[strat("Xếp","a.sort()","Tăng dần."),strat("Kiểm hiệu","a[i+1] - a[i] != 1","Duyệt N−1 cặp."),strat("Dừng","ok = False; break","Sai một cặp thì NO; tất cả đúng thì YES.")],
 python:"n = int(input())\na = list(map(int, input().split()))\na.sort()\nok = True\nchecked = 0\nfor i in range(n-1):\n    hieu = a[i+1]-a[i]\n    checked += 1\n    if hieu != 1:\n        ok = False\n        break\nif ok:\n    result = 'YES'\nelse:\n    result = 'NO'\nprint(result)",
 parse(s){return inputList(s,2,100000,1,1000000);},
 trace(d){let[n,a]=d,A=a.slice().sort((x,y)=>x-y),checked=0,last=0,ok=true,finalI=null,finalDiff=null,F=[frame(2,"Đọc các thẻ","Thứ tự ban đầu có thể lộn xộn.",{n},cards(d,a)),frame(3,"Sắp xếp tăng","Đã xếp toàn bộ.",{n},cards(d,A,null,null,null,true)),frame(5,"Chuẩn bị kiểm","Chưa xét cặp.",{checked,ok},cards(d,A,null,null,checked,true))];for(let i=0;i<n-1;i++){let hieu=A[i+1]-A[i];checked++;if(hieu!==1)ok=false;finalI=i;finalDiff=hieu;if(show(i,n-1)||!ok){F.push(frame(ok?9:11,"Cặp "+(i+1)+" và "+(i+2),"Hiệu "+hieu+(ok?" đúng 1.":" khác 1, dừng."),{i,checked,hieu,ok},cards(d,A,i,hieu,checked,true,null,checked-last-1)));last=checked;}if(!ok)break;}let output=ok?"YES":"NO";F.push(frame(16,"In kết quả",output,{checked,ok,output},cards(d,A,finalI,finalDiff,checked,true,output)));return{output,frames:F};},
 quiz:[quiz("Xếp 8,5,7,4,6 được dãy đầu tiên?","4","Sắp tăng."),quiz("Hiệu hai thẻ 4 và 4?",0,"Trùng số, không hợp lệ."),quiz("Dãy 1,2,4 có đạt không?","NO","2 và 4 chênh 2.")],
 mistake:{wrong:"Chỉ kiểm max−min=N−1.",why:"Có thể vẫn trùng và thiếu thẻ ở giữa.",input:"4\n1 2 2 4",wrongOutput:"YES"},
 challenge:test("4\n7 4 6 5","YES","Xếp thành 4,5,6,7."),
 tests:[test("5\n8 5 7 4 6","YES","Ví dụ 1."),test("4\n3 5 4 4","NO","Ví dụ 2."),test("2\n1 2","YES","Hai thẻ liên tiếp."),test("2\n2 1","YES","Đảo thứ tự."),test("2\n1 1","NO","Trùng."),test("2\n1 3","NO","Khuyết."),test("4\n1 2 2 4","NO","Hiệu đầu-cuối đúng nhưng trùng."),test("4\n7 4 6 5","YES","Trộn thứ tự."),test("2\n999999 1000000","YES","Biên giá trị."),test("5\n1 2 3 4 6","NO","Sai cặp cuối.")]
};
function charms(n,z,remain,ways,total,skip=0,done=false){let q=shell("ĐỔI PHIẾU · BA LOẠI MÓC KHÓA","Mỗi loại ít nhất một chiếc; giá 1, 2, 3 điểm.",P.gold)+chip(24,180,"ĐIỂM N",n,P.blue)+chip(215,180,"ĐANG XÉT z",z??"—",P.gold)+chip(406,210,"SỐ CÁCH ĐÃ CÓ",total??"—",P.teal)+pane();
 [[48,"LOẠI 1",1,P.blue],[243,"LOẠI 2",2,P.violet],[438,"LOẠI 3",3,P.gold]].forEach(([x,lab,v,c])=>{q+=r(x,146,158,91,"#eaf2f6","#c2d9e3",8)+circ(x+31,182,11,"none",c)+path("M "+(x+31)+" 194 V 202 H "+(x+48),c,3)+t(x+101,169,lab,12,c,"middle")+t(x+101,198,v+" điểm",16,P.ink,"middle");});
 q+=t(320,256,z==null?"Chưa chọn số lượng.":"Còn "+remain+" điểm; có "+ways+" giá trị y hợp lệ.",13,P.teal,"middle");
 return q+foot(done?"Tổng số bộ ba: "+total+".":skip?"Đã tính "+skip+" giá trị z giữa (gộp).":z==null?"Chọn z từ 1, để lại ít nhất 3 điểm cho x và y.":"Mỗi y xác định duy nhất x = phần còn lại − 2y.",P.gold);}
const DT048={
 metric:{key:"z",label:"Số lượng loại 3 đang xét"},hook:"Cố định z, đếm y dương mà vẫn để lại ít nhất 1 điểm cho x.",
 concept:[item("Cả ba dương","Ít nhất 1+2+3=6 điểm."),item("Cố định loại 3","z tối đa (N−3)//3 vì phải dành 3 điểm cho x và y."),item("Mỗi y cho một x","x=N−3z−2y; cần x≥1, nên có (N−3z−1)//2 cách chọn y.")],
 strategy:[strat("Giới hạn z","for z in range(1,(n-3)//3+1):","Không thử z=0."),strat("Phần còn lại","con_lai = n-3*z","Đếm y tối đa (con_lai−1)//2."),strat("Cộng dồn","dem += (con_lai-1)//2","Mỗi z là một nhóm không trùng.")],
 python:"n = int(input())\ndem = 0\nfor z in range(1,(n-3)//3+1):\n    con_lai = n-3*z\n    cach = (con_lai-1)//2\n    dem += cach\nprint(dem)",
 parse(s){return num(tokens(lines(s,1)[0],1)[0],6,1000);},
 trace(n){let limit=Math.floor((n-3)/3),dem=0,last=0,F=[frame(1,"Đọc số điểm","N="+n+".",{n},charms(n)),frame(2,"Bắt đầu đếm","Chưa thử z.",{z:0,dem},charms(n,null,null,null,dem))];for(let z=1;z<=limit;z++){let con_lai=n-3*z,cach=Math.floor((con_lai-1)/2);dem+=cach;if(show(z-1,limit)){F.push(frame(6,"Chọn z="+z,"Còn "+con_lai+" điểm, thêm "+cach+" bộ.",{z,con_lai,cach,dem},charms(n,z,con_lai,cach,dem,z-last-1)));last=z;}}let output=String(dem),con_lai=n-3*limit,cach=Math.floor((con_lai-1)/2);F.push(frame(7,"In số bộ",output,{z:limit,dem,output},charms(n,limit,con_lai,cach,dem,0,true)));return{output,frames:F};},
 quiz:[quiz("N=6, chỉ có bộ nào?","1 1 1","Mỗi loại một chiếc."),quiz("N=9,z=1 còn bao nhiêu điểm?",6,"9−3=6."),quiz("Còn 6 điểm, y lớn nhất?",2,"2y≤5.")],
 mistake:{wrong:"Tính y tối đa là con_lai//2.",why:"Khi con_lai chẵn sẽ tính cả x=0.",input:"9",wrongOutput:"4"},
 challenge:test("10","4","z=1 có 3 cách; z=2 có 1 cách."),
 tests:[test("9","3","Ví dụ 1."),test("12","7","Ví dụ 2."),test("6","1","Biên nhỏ."),test("7","1","Chỉ z=1."),test("8","2","z=1 có hai y."),test("10","4","Hai z."),test("11","5","Hai z."),test("13","8","Ba z."),test("15","12","Bốn z."),test("18","19","Năm z.")]
};
function boxes(d,loads,i,w,chosen,skip=0,done=false){let[N,C,W]=d,q=shell("ĐÓNG KIỆN · THÙNG MỞ SỚM NHẤT","Duyệt thùng theo thứ tự mở, dừng ở thùng đầu tiên còn đủ chỗ.",P.teal)+chip(24,180,"KIỆN ĐÃ XẾP",i??"—",P.blue)+chip(215,180,"KIỆN ĐANG XẾP",w??"—",P.gold)+chip(406,210,"SỐ THÙNG",loads==null?"—":loads.length,P.teal)+pane();
 let a=loads||[],ids=a.length<=6?Array.from({length:a.length},(_,j)=>j):samples(a.length,chosen??0),dx=Math.min(77,540/Math.max(1,ids.length)),x0=320-dx*ids.length/2;
 ids.forEach((j,k)=>{let x=x0+k*dx,on=j===chosen,h=56*a[j]/C;q+=r(x+5,152,dx-10,61,"#edf3f6",on?P.gold:"#97b4c4",6)+r(x+9,209-h,dx-18,h,on?"#efcc78":"#94d4c3","none",4)+t(x+dx/2,170,"#"+(j+1),11,P.ink,"middle")+t(x+dx/2,230,a[j],12,P.ink,"middle");});
 q+=t(320,254,a.length>6?"Minh họa một số thùng; dữ liệu đủ mọi thùng.":"Sức chứa mỗi thùng: "+C+" gam.",12,P.muted,"middle");
 return q+foot(done?"Giữ nguyên thứ tự mở của mọi thùng.":skip?"Đã tính "+skip+" kiện giữa (gộp).":chosen==null?"Chưa có kiện trong thùng.":"Kiện "+w+" g vào thùng số "+(chosen+1)+".",P.teal);}
const MP063={
 metric:{key:"i",label:"Số kiện đã xếp"},hook:"Không sắp lại kiện. Mỗi kiện tìm từ thùng mở đầu tiên; vừa thì cho vào ngay.",
 concept:[item("Thứ tự kiện","Xử lý từ w₁ tới wₙ, không đổi thứ tự."),item("First-Fit","Thùng sớm nhất đủ chỗ, không phải thùng có nhiều chỗ nhất hay vừa khít nhất."),item("Mở mới","Nếu mọi thùng đều thiếu chỗ, mở thùng mới cuối danh sách.")],
 strategy:[strat("Tạo danh sách","thung = []","Lưu khối lượng từng thùng theo thứ tự mở."),strat("Tìm sớm nhất","if thung[j]+w <= c: ... break","Dừng ngay khi vừa."),strat("Không tìm được","thung.append(w)","Thêm thùng rồi in số lượng và các khối lượng.")],
 python:"n, c = map(int, input().split())\na = list(map(int, input().split()))\nthung = []\ni = 0\nfor w in a:\n    found = False\n    for j in range(len(thung)):\n        if thung[j]+w <= c:\n            thung[j] += w\n            found = True\n            break\n    if not found:\n        thung.append(w)\n    i += 1\nprint(len(thung))\nprint(*thung)",
 parse(s){let a=lines(s,2),[n,c]=tokens(a[0],2).map((x,i)=>num(x,i?1:2,i?100000:500));return[n,c,tokens(a[1],n).map(x=>num(x,1,c))];},
 trace(d){let[N,C,W]=d,a=[],i=0,old=0,F=[frame(2,"Đọc kiện và sức chứa","N="+N+", C="+C+".",{n:N,c:C},boxes(d)),frame(4,"Chưa có thùng","Danh sách rỗng.",{i,so_thung:0},boxes(d,a,i))];for(let w of W){let j=0;while(j<a.length&&a[j]+w>C)j++;let found=j<a.length;if(found)a[j]+=w;else a.push(w);i++;if(show(i-1,N)){F.push(frame(14,"Xếp kiện "+i,(found?"Thùng đầu tiên đủ chỗ: ":"Mở thùng mới: ")+(j+1)+".",{i,w,j,found,so_thung:a.length,thung:a.slice()},boxes(d,a,i,w,j,i-old-1)));old=i;}}let output=a.length+"\n"+a.join(" ");F.push(frame(15,"In số thùng",String(a.length),{i,so_thung:a.length},boxes(d,a,i,null,null,0,true)),frame(16,"In khối lượng từng thùng","Đã in đủ "+a.length+" khối lượng theo thứ tự mở.",{i,so_thung:a.length,thung:a.slice(),output},boxes(d,a,i,null,null,0,true)));return{output,frames:F};},
 quiz:[quiz("C=10, thùng 1 có 4g, thùng 2 có 3g, kiện 5g chọn?",1,"Thùng 1 đủ chỗ và mở trước."),quiz("Có được xếp lại kiện theo cân nặng?","NO","Đúng thứ tự đề."),quiz("Không thùng nào đủ chỗ thì?","Mở thùng mới","Thêm vào cuối.")],
 mistake:{wrong:"Chọn thùng có chỗ dư ít nhất thay cho sớm nhất.",why:"Hai quy tắc có thể cho khối lượng theo thứ tự khác nhau.",input:"3 10\n4 7 2",wrongOutput:"2\n4 9"},
 challenge:test("4 10\n4 7 2 3","2\n9 7","Hai kiện cuối đều vừa thùng 1."),
 tests:[test("6 10\n4 8 5 1 7 2","3\n10 10 7","Ví dụ 1."),test("5 12\n7 6 5 4 3","3\n12 10 3","Ví dụ 2."),test("2 1\n1 1","2\n1 1","C nhỏ nhất."),test("2 10\n4 6","1\n10","Vừa khít."),test("2 10\n10 10","2\n10 10","Mở mới."),test("3 10\n4 7 2","2\n6 7","Sớm nhất, không best-fit."),test("4 10\n4 7 2 3","2\n9 7","Đúng thứ tự."),test("2 100000\n1 99999","1\n100000","Biên C."),test("4 10\n6 6 4 4","2\n10 10","Ghép vào từng thùng."),test("5 5\n1 1 1 1 1","1\n5","Nhiều kiện một thùng.")]
};
function grid(d,pn,pm,diff){let[N,M]=d,q=shell("HAI BẬC LƯỚI · GIAO ĐIỂM TĂNG THÊM","Bậc K có K+1 đường ngang và K+1 đường dọc.",P.violet)+chip(24,180,"ĐIỂM BẬC N",pn??"—",P.blue)+chip(215,180,"ĐIỂM BẬC M",pm??"—",P.gold)+chip(406,210,"ĐIỂM TĂNG",diff??"—",P.teal)+pane();
 [[68,N,pn,P.blue],[356,M,pm,P.gold]].forEach(([x,K,p,c])=>{let v=Math.min(6,K+1),step=17,xx=x+8,yy=151;q+=t(x+176,158,"Bậc "+K,13,c,"middle");
 for(let i=0;i<v;i++){q+=path("M "+xx+" "+(yy+step*i)+" H "+(xx+step*(v-1)),c,1)+path("M "+(xx+step*i)+" "+yy+" V "+(yy+step*(v-1)),c,1);}
 for(let i=0;i<v;i++)for(let j=0;j<v;j++)q+=circ(xx+step*i,yy+step*j,2.3,c);
 q+=t(x+176,185,(K+1)+" × "+(K+1),14,P.ink,"middle")+t(x+176,210,p??"—",19,c,"middle")+t(x+176,235,K+1>v?"Thu gọn":"Đủ giao điểm",10,P.muted,"middle");});
 return q+foot(diff==null?"Mỗi đường ngang gặp mọi đường dọc đúng một lần.":"Hiệu giao điểm = "+pn+" − "+pm+" = "+diff+".",P.violet);}
const LH224={
 metric:{key:"count",label:"Số lưới đã tính"},hook:"Bậc K có K+1 đường mỗi chiều. Đếm giao điểm bằng bình phương rồi lấy hiệu.",
 concept:[item("Không đếm ô","Bậc 1 có 1 ô vuông nhưng 4 giao điểm."),item("Số đường","K ô trên một cạnh tạo K+1 đường ở mỗi chiều."),item("Lấy hiệu","N>M, trừ điểm bậc M khỏi điểm bậc N.")],
 strategy:[strat("Điểm N","pn = (n+1)*(n+1)","Đếm số đường ngang nhân số đường dọc."),strat("Điểm M","pm = (m+1)*(m+1)","Tương tự với M."),strat("Hiệu","print(pn-pm)","Không cần vẽ lưới lớn.")],
 python:"n = int(input())\nm = int(input())\npn = (n+1)*(n+1)\npm = (m+1)*(m+1)\nhieu = pn-pm\nprint(hieu)",
 parse(s){let[n,m]=lines(s,2).map(x=>num(tokens(x,1)[0],1,1000));if(m>=n)throw Error("Cần M nhỏ hơn N.");return[n,m];},
 trace(d){let[n,m]=d,pn=(n+1)**2,pm=(m+1)**2,hieu=pn-pm,output=String(hieu);return{output,frames:[frame(2,"Đọc hai bậc","N="+n+", M="+m+".",{n,m,count:0},grid(d)),frame(3,"Tính giao điểm bậc N",String(pn),{n,m,pn,count:1},grid(d,pn)),frame(4,"Tính giao điểm bậc M",String(pm),{n,m,pn,pm,count:2},grid(d,pn,pm)),frame(5,"Tính phần tăng thêm",String(hieu),{pn,pm,hieu,count:2},grid(d,pn,pm,hieu)),frame(6,"In hiệu",output,{pn,pm,hieu,count:2,output},grid(d,pn,pm,hieu))]};},
 quiz:[quiz("Bậc 2 có mấy đường dọc?",3,"2+1."),quiz("Bậc 2 có mấy giao điểm?",9,"3×3."),quiz("Bậc 3 trừ bậc 2 được?",7,"16−9.")],
 mistake:{wrong:"Dùng N²−M² (đếm ô).",why:"Đề yêu cầu giao điểm, mỗi chiều có K+1 đường.",input:"2\n1",wrongOutput:"3"},
 challenge:test("4\n1","21","25−4."),
 tests:[test("2\n1","5","Ví dụ 1."),test("3\n2","7","Ví dụ 2."),test("3\n1","12","16−4."),test("4\n1","21","25−4."),test("4\n3","9","25−16."),test("10\n9","21","121−100."),test("10\n1","117","121−4."),test("1000\n999","2001","1002001−1000000."),test("1000\n1","1001997","Biên lớn."),test("25\n24","51","676−625.")]
};
const lessons={DL055,DT048,MP063,LH224};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
