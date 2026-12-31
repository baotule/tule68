/* Trang 36: LH063, TU008, TT083, SH008. */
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
function pixels(d,i,row,skip=0,done=false){let[M,N,A]=d,q=shell("TRANH Ô VUÔNG · LẬT NGANG","Mỗi hàng đổi trái–phải, giữ nguyên thứ tự trên–dưới.",P.blue)+chip(24,180,"SỐ HÀNG",M,P.blue)+chip(215,180,"SỐ CỘT",N,P.gold)+chip(406,210,"HÀNG ĐÃ LẬT",i??"—",P.teal)+pane();let current=row??0,cols=N<=5?Array.from({length:N},(_,j)=>j):[0,1,Math.floor(N/2),N-2,N-1].filter((x,j,a)=>a.indexOf(x)===j),w=Math.min(48,242/cols.length);
 [[45,"TRƯỚC",false],[347,"SAU",true]].forEach(([x,lab,rev])=>{q+=t(x+120,152,lab+" · HÀNG "+(current+1),12,rev?P.teal:P.blue,"middle");cols.forEach((j,k)=>{let v=A[current][rev?N-1-j:j],xx=x+5+k*w,show=!rev||i>current;q+=t(xx+w/2,174,j+1,10,P.muted,"middle")+r(xx+1,181,w-2,49,show?["#cfe5f4","#f5dfa9","#d3eadd","#e8dff3"][v%4]:"#e5edf1","#bcd2df",5)+t(xx+w/2,211,show?v:"—",11,P.ink,"middle");});});
 if(i>current)q+=path("M 290 200 H 343 l -8 -5 M 343 200 l -8 5",P.teal,2);
 q+=t(320,252,N>5?"Minh họa một số cột; toàn bộ hàng được lật.":"Mã màu chỉ đổi chỗ, không đổi giá trị.",12,P.muted,"middle");
 return q+foot(done?"Đã in "+M+" hàng, mỗi hàng "+N+" số.":skip?"Đã lật "+skip+" hàng giữa (gộp).":i==null?"Chưa lật hàng nào.":"Đọc đúng hàng, đưa phần tử cuối lên đầu.",P.blue);}
const LH063={
 metric:{key:"i",label:"Số hàng đã lật"},hook:"Lật từng hàng độc lập; không đổi thứ tự các hàng.",
 concept:[item("Lật ngang","Cột j chuyển đến cột N+1−j nếu đánh số từ 1."),item("Giữ hàng","Hàng trên vẫn là hàng trên, hàng dưới vẫn là hàng dưới."),item("In từng dòng","M dòng, mỗi dòng đủ N số.")],
 strategy:[strat("Đọc kích thước","m,n=map(int,input().split())","Số hàng, số cột."),strat("Lật hàng","hang.reverse()","Đổi thứ tự trong đúng một hàng."),strat("In","print(*hang)","Mỗi lần lặp một dòng kết quả.")],
 python:"m, n = map(int, input().split())\ni = 0\nfor k in range(m):\n    hang = list(map(int, input().split()))\n    hang.reverse()\n    print(*hang)\n    i += 1",
 parse(s){let a=s.replace(/(?:\r\n|\n|\r)$/,"").split(/\r\n|\r|\n/),[m,n]=tokens(a[0],2).map(x=>num(x,2,50));if(a.length!==m+1)throw Error("Cần đúng M hàng.");return[m,n,a.slice(1).map(x=>tokens(x,n).map(v=>num(v,1,100000)))];},
 trace(d){let[M,N,A]=d,out=[],i=0,last=0,F=[frame(1,"Đọc bảng","Bảng "+M+"×"+N+".",{m:M,n:N},pixels(d)),frame(2,"Bắt đầu","Chưa lật hàng.",{i},pixels(d,i))];for(let k=0;k<M;k++){let hang=A[k].slice().reverse();out.push(hang.join(" "));i++;if(show(k,M)){F.push(frame(7,"Lật hàng "+i,"Đã lật và in "+N+" mã màu.",{i,k,hang:hang.slice()},pixels(d,i,k,i-last-1)));last=i;}}let output=out.join("\n");F.push(frame(7,"Hoàn tất bảng","Đủ "+M+" dòng theo đúng thứ tự.",{i,output},pixels(d,i,M-1,0,true)));return{output,frames:F};},
 quiz:[quiz("Hàng 1,2,3 lật thành?","3 2 1","Đảo trái–phải."),quiz("Có đổi thứ tự hai hàng không?","NO","Giữ nguyên trên–dưới."),quiz("Bảng 3×4 in mấy dòng?",3,"M hàng.")],
 mistake:{wrong:"Đảo cả thứ tự hàng.",why:"Lật ngang chỉ đảo các cột trong từng hàng.",input:"2 2\n1 2\n3 4",wrongOutput:"4 3\n2 1"},
 challenge:test("2 3\n9 8 7\n1 4 6","7 8 9\n6 4 1","Lật từng hàng."),
 tests:[test("2 3\n1 2 3\n4 5 6","3 2 1\n6 5 4","Ví dụ 1."),test("3 4\n10 20 30 40\n5 6 7 8\n9 11 13 15","40 30 20 10\n8 7 6 5\n15 13 11 9","Ví dụ 2."),test("2 2\n1 2\n3 4","2 1\n4 3","Biên nhỏ."),test("2 3\n9 8 7\n1 4 6","7 8 9\n6 4 1","Khác hàng."),test("2 2\n1 1\n2 2","1 1\n2 2","Hàng đối xứng."),test("3 2\n1 2\n3 4\n5 6","2 1\n4 3\n6 5","Giữ thứ tự hàng."),test("2 2\n100000 1\n1 100000","1 100000\n100000 1","Biên giá trị."),test("2 4\n1 2 3 4\n5 6 7 8","4 3 2 1\n8 7 6 5","N chẵn."),test("2 3\n1 9 1\n2 8 2","1 9 1\n2 8 2","Tâm giữ nguyên."),test("2 2\n7 3\n2 8","3 7\n8 2","Đúng hai dòng.")]
};
function tower(d,j,s,height,pile,accepted,skip=0,done=false){let[n,A]=d,q=shell("THÁP GẠCH · XÂY TỪ ĐỈNH XUỐNG ĐÁY","Viên mới phải đỡ được toàn bộ số viên đã xếp.",P.violet)+chip(24,180,"ĐÃ XÉT",j??"—",P.blue)+chip(215,180,"CHIỀU CAO",height??"—",P.teal)+chip(406,210,"ĐỘ CỨNG ĐANG XÉT",s??"—",P.gold)+pane();let chosen=pile||[],ids=chosen.length<=5?Array.from({length:chosen.length},(_,k)=>k):[0,1,2,chosen.length-2,chosen.length-1],y0=149;
 ids.forEach((k,l)=>{let y=y0+l*19;q+=r(85,y,175,17,"#c8dce9",P.blue,4)+t(172,y+13,"s="+chosen[k]+" · trên "+k,10,P.ink,"middle");});
 q+=r(369,154,195,89,"#edf3f7","#bad2df",8)+t(466,173,"VIÊN ĐANG XÉT",11,P.muted,"middle")+r(415,185,102,30,accepted==null?"#dae6ee":accepted?"#c3e9d8":"#f2d9dc",accepted==null?P.muted:accepted?P.teal:P.red,5)+t(466,206,s??"—",18,P.ink,"middle")+t(466,234,accepted==null?"Chưa xét":accepted?"Đặt xuống đáy":"Không đủ sức",11,accepted?P.teal:P.red,"middle");if(chosen.length>5)q+=t(173,255,"Minh họa 5 viên",10,P.muted,"middle");
 return q+foot(done?"Cao "+height+", dư "+(n-height)+".":skip?"Đã xét "+skip+" viên giữa (gộp).":accepted==null?"Sắp tăng dần để dùng viên vừa đủ trước.":accepted?"Đủ sức, tăng chiều cao.":"Không đỡ nổi số viên trên, bỏ qua.",P.violet);}
const TU008={
 metric:{key:"j",label:"Số viên đã xét"},hook:"Xếp từ đỉnh xuống đáy theo độ cứng tăng dần. Chọn viên yếu nhất đủ sức đỡ tháp hiện tại.",
 concept:[item("Số viên phía trên","Đỉnh đỡ 0, viên kế tiếp đỡ 1, …."),item("Chọn vừa đủ","Nếu s≥chiều cao hiện tại thì đặt dưới đáy."),item("Tại sao tối ưu","Viên yếu nhất đủ sức có thể thay viên mạnh hơn tại cùng vị trí, dành viên mạnh cho đáy sâu hơn. Viên quá yếu không đặt được ở đáy hiện tại hoặc sâu hơn.")],
 strategy:[strat("Xếp tăng","a.sort()","Duyệt từ yếu đến mạnh."),strat("Chọn","if s >= cao: cao += 1","Viên mới nằm dưới tất cả viên đã chọn."),strat("Kết quả","print(cao,n-cao)","Số dư là số viên chưa dùng.")],
 python:"n = int(input())\na = list(map(int, input().split()))\na.sort()\ncao = 0\nj = 0\nfor s in a:\n    if s >= cao:\n        cao += 1\n    j += 1\nprint(cao, n-cao)",
 parse(s){return inputList(s,1,10000,0,10000);},
 trace(d){let[n,A]=d,a=A.slice().sort((x,y)=>x-y),cao=0,j=0,last=0,pile=[],F=[frame(3,"Xếp tăng độ cứng","Xét viên yếu trước.",{n},tower(d)),frame(5,"Tháp rỗng","Bắt đầu từ đỉnh.",{j,cao},tower(d,j,null,cao,pile))];for(let s of a){let accepted=s>=cao;if(accepted){pile.push(s);cao++;}j++;if(show(j-1,n)){F.push(frame(9,"Xét viên "+j,(accepted?"Đặt":"Bỏ")+" viên sức "+s+". Cao "+cao+".",{j,s,cao,accepted},tower(d,j,s,cao,pile,accepted,j-last-1)));last=j;}}let output=cao+" "+(n-cao);F.push(frame(10,"In cao và dư",output,{j,cao,du:n-cao,output},tower(d,j,null,cao,pile,null,0,true)));return{output,frames:F};},
 quiz:[quiz("Đỉnh cần đỡ mấy viên?",0,"Không có viên phía trên."),quiz("Tháp cao 2, viên s=1 đặt dưới được không?","NO","Chỉ đỡ 1."),quiz("5 viên đều s=0, cao nhất?",1,"Chỉ đỉnh không đỡ ai.")],
 mistake:{wrong:"Xét theo thứ tự ban đầu không sắp.",why:"Viên mạnh dùng sớm có thể làm mất cơ hội dựng cao.",input:"3\n2 1 0",wrongOutput:"2 1"},
 challenge:test("5\n1 3 0 2 3","4 1","Cao 4 bằng 0,1,2,3."),
 tests:[test("5\n0 0 1 2 2","3 2","Ví dụ 1."),test("6\n3 1 1 0 5 2","5 1","Ví dụ 2."),test("1\n0","1 0","Một viên."),test("3\n2 1 0","3 0","Cần sắp."),test("4\n0 0 0 0","1 3","Chỉ đỉnh."),test("4\n1 1 1 1","2 2","Chịu 1."),test("5\n1 3 0 2 3","4 1","Cao 4."),test("3\n10000 10000 10000","3 0","Biên sức."),test("5\n0 1 2 3 4","5 0","Tất cả đủ sức."),test("5\n0 0 0 10 10","3 2","Hai viên mạnh.")]
};
function plans(d,costs,best,checked,done=false){let[N,P1,P2,P3]=d,q=shell("MUA NƯỚC · BA PHƯƠNG ÁN RIÊNG","Chọn đúng một hình thức, đủ N chai, chi phí nhỏ nhất.",P.blue)+chip(24,180,"SỐ CHAI CẦN",N,P.blue)+chip(215,180,"ĐÃ SO PHƯƠNG ÁN",checked??"—",P.gold)+chip(406,210,"ĐANG TỐT NHẤT",best??"—",P.teal)+pane();
 [[42,"A · MUA LẺ",1,P1],[230,"B · LỐC",6,P2],[418,"C · THÙNG",24,P3]].forEach(([x,lab,size,price],j)=>{let name="ABC"[j],on=best===name,v=costs?.[j];q+=r(x,147,180,103,on?"#cdece1":"#eaf2f5",on?P.teal:"#c1d8e3",8)+t(x+90,165,lab,12,P.ink,"middle")+t(x+90,183,size+" chai / gói",11,P.muted,"middle")+t(x+90,204,"Gói: "+Math.ceil(N/size),13,P.blue,"middle")+t(x+90,238,v==null?"—":v+" nghìn",String(v).length>8?11:14,on?P.teal:P.ink,"middle");});
 return q+foot(done?"Chọn "+best+", đúng thứ tự ưu tiên A → B → C.":"Bằng chi phí: giữ phương án đã xét trước.",P.blue);}
const TT083={
 metric:{key:"checked",label:"Số phương án đã so"},hook:"Tính chi phí mua đủ chai theo từng phương án riêng. So theo A,B,C, chỉ thay khi rẻ hơn hẳn.",
 concept:[item("Chỉ một phương án","Không trộn chai lẻ, lốc, thùng."),item("Mua đủ","Số lốc hoặc thùng làm tròn lên, tránh thiếu chai."),item("Ưu tiên đồng hạng","A trước B trước C. Cập nhật khi chi phí nhỏ hơn, không cập nhật khi bằng.")],
 strategy:[strat("Tính tiền","gia_a=n*p1; gia_b=((n+5)//6)*p2; gia_c=((n+23)//24)*p3","Mua đủ N chai."),strat("Khởi đầu","chon='A'; best=gia_a","Duyệt đúng thứ tự ưu tiên."),strat("So lần lượt","if gia_b < best: ...; if gia_c < best: ...","Giữ giá tốt nhất và lựa chọn.")],
 python:"n, p1, p2, p3 = map(int, input().split())\ngia_a = n*p1\ngia_b = ((n+5)//6)*p2\ngia_c = ((n+23)//24)*p3\nchon = 'A'\nbest = gia_a\nif gia_b < best:\n    chon = 'B'\n    best = gia_b\nif gia_c < best:\n    chon = 'C'\n    best = gia_c\nprint(chon)",
 parse(s){return tokens(lines(s,1)[0],4).map(x=>num(x,1,100000));},
 trace(d){let[n,p1,p2,p3]=d,a=n*p1,b=Math.ceil(n/6)*p2,c=Math.ceil(n/24)*p3,best=a,chon="A",F=[frame(1,"Đọc giá ba gói","Mua ít nhất "+n+" chai.",{n,p1,p2,p3,checked:0},plans(d,null,null,0)),frame(6,"So phương án A","Chi phí A "+a+" nghìn.",{gia_a:a,checked:1,best,chon},plans(d,[a],chon,1))];let win=b<best;if(win){best=b;chon="B";}F.push(frame(win?9:7,"So phương án B","Chi phí B "+b+" nghìn.",{gia_a:a,gia_b:b,checked:2,best,chon},plans(d,[a,b],chon,2)));win=c<best;if(win){best=c;chon="C";}F.push(frame(win?12:10,"So phương án C","Chi phí C "+c+" nghìn.",{gia_a:a,gia_b:b,gia_c:c,checked:3,best,chon},plans(d,[a,b,c],chon,3)));let output=chon;F.push(frame(13,"In phương án",output,{checked:3,best,chon,output},plans(d,[a,b,c],chon,3,true)));return{output,frames:F};},
 quiz:[quiz("N=7 cần mấy lốc 6 chai?",2,"Một lốc thiếu."),quiz("A và B bằng giá thấp nhất chọn?","A","Theo ưu tiên."),quiz("Có được kết hợp 1 lốc và 1 chai lẻ?","NO","Chỉ một hình thức.")],
 mistake:{wrong:"Cập nhật khi chi phí <= best.",why:"Nếu bằng thì giữ phương án sớm hơn.",input:"6 2 12 12",wrongOutput:"C"},
 challenge:test("7 5 12 24","B","A35, B24, C24; B ưu tiên."),
 tests:[test("10 5 24 95","B","Ví dụ 1."),test("20 6 30 90","C","Ví dụ 2."),test("1 1 1 1","A","Cả ba bằng."),test("6 2 12 12","A","Đồng hạng."),test("7 5 12 24","B","B=C rẻ nhất."),test("5 1 8 5","A","A=C rẻ nhất."),test("24 1 7 24","A","A=C."),test("24 10 6 24","B","B=C."),test("100000 100000 100000 100000","C","Biên lớn."),test("1 100000 100000 1","C","C rẻ nhất.")]
};
function divisors(n,d,partner,total,checked,hit,skip=0,done=false){let q=shell("MẢNH GHÉP · TỔNG ƯỚC THỰC SỰ","Ghép ước d với N//d, không tính N và không đếm đôi.",P.gold)+chip(24,180,"SỐ N",n,P.blue)+chip(215,180,"ƯỚC ĐANG THỬ",d??"—",P.gold)+chip(406,210,"TỔNG ƯỚC",total??"—",P.teal)+pane()+r(64,151,195,91,"#e7f0f6","#bdd7e3",10)+r(381,151,195,91,"#e7f0f6","#bdd7e3",10)+t(161,174,"ƯỚC d",12,P.muted,"middle")+t(478,174,"ƯỚC ĐỐI XỨNG",12,P.muted,"middle")+t(161,211,d??"—",23,P.gold,"middle")+t(478,211,partner??"—",23,P.blue,"middle");if(hit)q+=path("M 260 196 H 380",P.teal,3)+t(320,185,"×",16,P.teal,"middle");
 return q+foot(done?"Tổng các ước nhỏ hơn N: "+total+".":skip?"Đã thử "+skip+" số giữa (gộp).":d==null?"Ước 1 luôn được tính; N bị loại.":!hit?"N không chia hết cho d.":d===partner?"Hai ước trùng nhau, chỉ cộng một lần.":"Cộng cả hai ước khác nhau.",P.gold);}
const SH008={
 metric:{key:"checked",label:"Số ứng viên đã thử"},hook:"Ước thường đi đôi d và N//d. Chỉ thử d đến khi d²>N, cộng mỗi ước đúng một lần.",
 concept:[item("Ước thực sự","1 luôn là ước của N≥2; N không được tính."),item("Cặp ước","Nếu N chia hết d thì N//d cũng là ước."),item("Chính phương","Nếu d=N//d, hai ước giống nhau, chỉ cộng một.")],
 strategy:[strat("Khởi tạo","tong=1; d=2","Không thử d=1 để tránh cộng N."),strat("Duyệt","while d*d <= n:","Không cần căn bậc hai hoặc import."),strat("Cộng cặp","if n%d==0: tong+=d; ...","Chỉ cộng ước đối xứng nếu khác d.")],
 python:"n = int(input())\ntong = 1\nd = 2\nchecked = 0\nwhile d*d <= n:\n    if n%d == 0:\n        tong += d\n        doi = n//d\n        if doi != d:\n            tong += doi\n    d += 1\n    checked += 1\nprint(tong)",
 parse(s){return num(tokens(lines(s,1)[0],1)[0],2,1000000);},
 trace(n){let tong=1,d=2,checked=0,last=0,limit=Math.floor(Math.sqrt(n)),F=[frame(1,"Đọc N","N="+n+".",{n},divisors(n)),frame(4,"Tính ước 1 trước","N không được cộng.",{tong,checked},divisors(n,null,null,tong,checked))];while(d*d<=n){let x=d,hit=n%d===0,doi=hit?n/d:null;if(hit){tong+=d;if(doi!==d)tong+=doi;}d++;checked++;if(show(x-2,limit-1)){F.push(frame(12,"Thử "+x,hit?"Chia hết, cộng "+x+(doi===x?" một lần.":" và "+doi+"."):"Không chia hết.",{ung_vien:x,d,doi,hit,tong,checked},divisors(n,x,doi,tong,checked,hit,checked-last-1)));last=checked;}}let output=String(tong);F.push(frame(13,"In tổng ước",output,{tong,checked,output},divisors(n,null,null,tong,checked,null,0,true)));return{output,frames:F};},
 quiz:[quiz("N=12, d=2 có ước đối xứng?",6,"12//2."),quiz("N=25, d=5 cộng mấy lần?",1,"5×5, hai ước trùng nhau."),quiz("N=13 nguyên tố, tổng ước thực sự?",1,"Chỉ có 1.")],
 mistake:{wrong:"Cộng hai lần nếu d=N//d.",why:"Ước trùng của chính phương chỉ tính một.",input:"25",wrongOutput:"11"},
 challenge:test("36","55","1+2+3+4+6+9+12+18."),
 tests:[test("12","16","Ví dụ 1."),test("25","6","Ví dụ 2."),test("2","1","Biên thấp."),test("3","1","Nguyên tố."),test("4","3","Chính phương."),test("6","6","Số hoàn hảo."),test("13","1","Nguyên tố."),test("16","15","Chính phương."),test("36","55","Cặp ước."),test("1000000","1480437","Biên lớn.")]
};
const lessons={LH063,TU008,TT083,SH008};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
