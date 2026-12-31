/* Trang 38: DT093, MP084, LH071, TU019. */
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
function triples(d,x,rem,lo,hi,count,dem,skip=0,done=false){let[M,S]=d,q=shell("BA HỘP THẺ · TỔNG MAY MẮN","Cố định x, tìm khoảng y hợp lệ; z được xác định.",P.gold)+chip(24,180,"THẺ TỪ 1 ĐẾN",M,P.blue)+chip(215,180,"TỔNG S",S,P.gold)+chip(406,210,"SỐ BỘ ĐÃ CÓ",dem??"—",P.teal)+pane();
 [[48,"HỘP x",x??"—",P.blue],[243,"HỘP y",lo==null?"—":hi<lo?"Rỗng":lo+"…"+hi,P.violet],[438,"HỘP z",rem==null?"—":"rem − y",P.gold]].forEach(([xx,lab,v,c])=>q+=r(xx,148,155,87,"#eaf2f6","#bdd7e3",8)+t(xx+77,173,lab,12,c,"middle")+t(xx+77,208,v,String(v).length>10?13:17,P.ink,"middle"));
 q+=t(320,257,rem==null?"Chưa cố định thẻ đầu.":"Còn "+rem+" cho y+z · "+count+" cách chọn y.",12,P.teal,"middle");
 return q+foot(done?"Tổng bộ ba có thứ tự: "+dem+".":skip?"Đã cộng "+skip+" giá trị x giữa (gộp).":"Cận y phải đảm bảo cả y và z đều trong 1…M.",P.gold);}
const DT093={
 metric:{key:"checked",label:"Số giá trị x đã thử"},hook:"Với mỗi x, y nằm trong khoảng hợp lệ; mỗi y tạo đúng một z. Không cần thử ba vòng lặp.",
 concept:[item("Có thứ tự","(1,2,3) khác (2,1,3), vì lấy từ các hộp khác nhau."),item("Cố định x","rem=S−x còn lại cho y+z, với cả hai trong 1…M."),item("Khoảng giao","y≥1, y≥rem−M và y≤M, y≤rem−1. Khoảng rỗng cho 0 cách.")],
 strategy:[strat("Duyệt x","for x in range(1,min(m,s-2)+1):","Dành ít nhất 2 cho y và z."),strat("Giới hạn y","lo=max(1,rem-m); hi=min(m,rem-1)","Cùng thỏa cả hai thẻ."),strat("Cộng số cách","dem += max(0,hi-lo+1)","Mỗi y cho một z duy nhất.")],
 python:"m, s = map(int, input().split())\ndem = 0\nchecked = 0\nfor x in range(1,min(m,s-2)+1):\n    rem = s-x\n    lo = max(1,rem-m)\n    hi = min(m,rem-1)\n    cach = max(0,hi-lo+1)\n    dem += cach\n    checked += 1\nprint(dem)",
 parse(s){return tokens(lines(s,1)[0],2).map((x,i)=>num(x,i?3:1,i?30000:10000));},
 trace(d){let[M,S]=d,k=Math.min(M,S-2),dem=0,checked=0,last=0,F=[frame(1,"Đọc M và S","Thẻ từ 1 đến "+M+", tổng "+S+".",{m:M,s:S},triples(d)),frame(3,"Bắt đầu đếm","Chưa thử x.",{dem,checked},triples(d,null,null,null,null,null,dem))];for(let x=1;x<=k;x++){let rem=S-x,lo=Math.max(1,rem-M),hi=Math.min(M,rem-1),cach=Math.max(0,hi-lo+1);dem+=cach;checked++;if(show(x-1,k)){F.push(frame(10,"Cố định x="+x,"Khoảng y "+lo+"…"+hi+", "+cach+" cách.",{x,rem,lo,hi,cach,dem,checked},triples(d,x,rem,lo,hi,cach,dem,checked-last-1)));last=checked;}}let output=String(dem);F.push(frame(11,"In số bộ",output,{dem,checked,output},triples(d,null,null,null,null,null,dem,0,true)));return{output,frames:F};},
 quiz:[quiz("M=3,S=5,x=1: y từ 1 đến mấy?",3,"rem=4, z=4−y."),quiz("Có tính (1,2,2) và (2,1,2) riêng không?","YES","Có thứ tự."),quiz("Nếu hi<lo có mấy cách?",0,"Không có y hợp lệ.")],
 mistake:{wrong:"Đếm bộ không xét thứ tự.",why:"Các hộp có vai trò riêng.",input:"3 5",wrongOutput:"2"},
 challenge:test("2 4","3","Ba hoán vị của 1,1,2."),
 tests:[test("3 5","6","Ví dụ 1."),test("4 9","10","Ví dụ 2."),test("1 3","1","Biên nhỏ."),test("1 4","0","Không thể."),test("2 3","1","Tất cả 1."),test("2 4","3","Ba thứ tự."),test("2 6","1","Tất cả 2."),test("3 10","0","Vượt 3M."),test("10000 30000","1","Biên trên."),test("10000 3","1","Biên dưới.")]
};
const DIR="NESW",DR=[-1,0,1,0],DC=[0,1,0,-1];
function rover(d,rp,cp,dir,i,cmd,blocked,skip=0,done=false){let[M,N,S]=d,q=shell("ROBOT · QUAY HƯỚNG TRÊN LƯỚI","L/R chỉ quay; F tiến nếu ô mới nằm trong sân.",P.teal)+chip(24,180,"LỆNH ĐÃ CHẠY",i??"—",P.blue)+chip(215,180,"VỊ TRÍ",rp==null?"—":rp+" · "+cp,P.teal)+chip(406,210,"HƯỚNG",dir==null?"—":DIR[dir],P.gold)+pane();let w=Math.min(253,113*N/M),h=Math.min(113,253*M/N),x0=180-w/2,y0=193-h/2;
 q+=r(x0,y0,w,h,"#def0e9",P.teal,1);if(M<=12)for(let j=1;j<M;j++)q+=path("M "+x0+" "+(y0+j*h/M)+" H "+(x0+w),"#b4d5cc",.7);if(N<=12)for(let j=1;j<N;j++)q+=path("M "+(x0+j*w/N)+" "+y0+" V "+(y0+h),"#b4d5cc",.7);
 if(rp!=null){let x=x0+(cp-.5)*w/N,y=y0+(rp-.5)*h/M,dx=DC[dir],dy=DR[dir];q+=circ(x,y,5,blocked?P.red:P.blue)+path("M "+x+" "+y+" l "+dx*13+" "+dy*13,P.ink,2.5);}
 q+=t(180,258,M+"×"+N+" · tỉ lệ vị trí thật",12,P.muted,"middle")+r(368,146,215,99,"#e7f1f6","#bed8e3",8)+t(475,165,"LỆNH HIỆN TẠI",11,P.muted,"middle")+t(475,198,cmd??"—",23,P.blue,"middle")+t(475,226,blocked?"Chạm biên":cmd==="F"?"Tiến 1 ô":cmd?"Chỉ quay":"Sẵn sàng",13,blocked?P.red:P.teal,"middle");
 return q+foot(done?"Kết quả: "+rp+" "+cp+" "+DIR[dir]+".":skip?"Đã chạy "+skip+" lệnh giữa (gộp).":blocked?"Chạm biên: vị trí giữ nguyên, hướng không đổi.":"Bắc là hàng giảm; Đông là cột tăng.",P.teal);}
const MP084={
 metric:{key:"i",label:"Số lệnh đã chạy"},hook:"Hướng N,E,S,W theo vòng kim đồng hồ; quay đổi hướng, tiến chỉ khi ô kế hợp lệ.",
 concept:[item("Hệ tọa độ","Hàng tăng xuống Nam, cột tăng sang Đông, bắt đầu (1,1) hướng E."),item("Quay","R tiến một hướng; L lùi một hướng bằng lấy dư 4."),item("Chạm biên","F không ra ngoài sân, không đổi hướng hay vị trí khi bị chặn.")],
 strategy:[strat("Hướng và bước","huong='NESW'; dr=[-1,0,1,0]; dc=[0,1,0,-1]","Bốn hướng theo vòng."),strat("Quay","d=(d+1)%4 hoặc d=(d+3)%4","Giữ r,c."),strat("Tiến","nr=r+dr[d]; nc=c+dc[d]","Chỉ gán r,c nếu ô trong lưới.")],
 python:"m, n = map(int, input().split())\ns = input().strip()\nhuong = 'NESW'\ndr = [-1,0,1,0]\ndc = [0,1,0,-1]\nr, c, d = 1, 1, 1\ni = 0\nfor lenh in s:\n    if lenh == 'R':\n        d = (d+1)%4\n    elif lenh == 'L':\n        d = (d+3)%4\n    else:\n        nr, nc = r+dr[d], c+dc[d]\n        if 1 <= nr <= m and 1 <= nc <= n:\n            r, c = nr, nc\n    i += 1\nprint(r, c, huong[d])",
 parse(s){let a=lines(s,2),[m,n]=tokens(a[0],2).map(x=>num(x,2,100)),S=a[1].trim();if(!/^[LRF]{1,10000}$/.test(S))throw Error("Chuỗi phải gồm 1 đến 10000 lệnh L/R/F.");return[m,n,S];},
 trace(d){let[M,N,S]=d,rp=1,cp=1,dir=1,i=0,last=0,F=[frame(2,"Đọc lưới và lệnh","Có "+S.length+" lệnh.",{m:M,n:N},rover(d)),frame(7,"Vị trí xuất phát","(1,1), hướng E.",{r:rp,c:cp,d:dir,i},rover(d,rp,cp,dir,i))];for(let cmd of S){let blocked=false;if(cmd==="R")dir=(dir+1)%4;else if(cmd==="L")dir=(dir+3)%4;else{let nr=rp+DR[dir],nc=cp+DC[dir];blocked=nr<1||nr>M||nc<1||nc>N;if(!blocked){rp=nr;cp=nc;}}i++;if(show(i-1,S.length)){F.push(frame(17,"Lệnh "+i+": "+cmd,"Vị trí "+rp+","+cp+" hướng "+DIR[dir]+".",{i,r:rp,c:cp,d:dir,lenh:cmd,blocked},rover(d,rp,cp,dir,i,cmd,blocked,i-last-1)));last=i;}}let output=rp+" "+cp+" "+DIR[dir];F.push(frame(18,"In trạng thái cuối",output,{i,r:rp,c:cp,d:dir,output},rover(d,rp,cp,dir,i,null,false,0,true)));return{output,frames:F};},
 quiz:[quiz("Hướng E quay phải thành?","S","Theo chiều kim đồng hồ."),quiz("Hướng N tiến, hàng tăng hay giảm?","Giảm","Bắc là hàng nhỏ."),quiz("Tiến ra biên có đổi hướng không?","NO","Giữ trạng thái.")],
 mistake:{wrong:"F chạm biên làm robot quay ngược.",why:"Đề yêu cầu giữ nguyên cả hướng và vị trí.",input:"2 2\nLF",wrongOutput:"1 1 S"},
 challenge:test("3 3\nRFFLF","3 2 E","Xuống hai ô, quay sang Đông, tiến một."),
 tests:[test("4 5\nFFRFFLF","3 4 E","Ví dụ 1."),test("3 3\nLFFRFFFRF","2 3 S","Ví dụ 2."),test("2 2\nF","1 2 E","Tiến Đông."),test("2 2\nFFFF","1 2 E","Chạm biên phải."),test("2 2\nLF","1 1 N","Chạm biên Bắc."),test("2 2\nRFF","2 1 S","Chạm biên Nam."),test("2 2\nLLF","1 1 W","Chạm biên Tây."),test("2 2\nRRRR","1 1 E","Quay đủ vòng."),test("3 3\nRFFLF","3 2 E","Hai hướng."),test("100 100\nL","1 1 N","Biên lưới.")]
};
function bounds(d,rows,b,lit,skip=0,done=false){let[M,N,A]=d,q=shell("MÀN LED · KHUNG BAO Ô SÁNG","Vét các ô 1, giữ hàng/cột nhỏ nhất và lớn nhất.",P.violet)+chip(24,180,"HÀNG ĐÃ QUÉT",rows??"—",P.blue)+chip(215,180,"Ô 1 ĐÃ GẶP",lit??"—",P.gold)+chip(406,210,"KHUNG BAO",b?b.join(" "):"—",P.teal)+pane();let w=Math.min(420,113*N/M),h=Math.min(113,420*M/N),x0=320-w/2,y0=190-h/2,ww=w/N,hh=h/M;
 q+=r(x0,y0,w,h,"#e6edf4",P.blue,1);let all=M*N<=200,shown=0;for(let r=0;r<(rows||0);r++)for(let c=0;c<N;c++){if(A[r][c]==="1"&&(all||shown<20)){q+=rct(x0+c*ww,y0+r*hh,ww,hh);shown++;}}function rct(x,y,w,h){return r(x,y,w,h,"#80cbb8","none",0);}
 if(all){for(let j=1;j<M;j++)q+=path("M "+x0+" "+(y0+j*hh)+" H "+(x0+w),"#c2d5df",.6);for(let j=1;j<N;j++)q+=path("M "+(x0+j*ww)+" "+y0+" V "+(y0+h),"#c2d5df",.6);}
 if(b){let[rmin,cmin,rmax,cmax]=b;q+='<rect x="'+(x0+(cmin-1)*ww)+'" y="'+(y0+(rmin-1)*hh)+'" width="'+((cmax-cmin+1)*ww)+'" height="'+((rmax-rmin+1)*hh)+'" fill="none" stroke="'+P.gold+'" stroke-width="2"/>';}
 q+=t(320,258,all?"Ô xanh là đèn sáng đã quét; viền vàng là khung.":"Tỉ lệ khung thật; minh họa tối đa 20 ô sáng.",12,P.muted,"middle");
 return q+foot(done?"Khung nhỏ nhất: "+b.join(" ")+".":skip?"Đã quét "+skip+" hàng giữa (gộp).":b?"Bốn biên đã cập nhật từ các ô 1 gặp được.":"Chưa gặp ô 1, chưa có khung.",P.violet);}
const LH071={
 metric:{key:"rows",label:"Số hàng đã quét"},hook:"Khung bao nhỏ nhất được xác định bởi bốn biên cực trị của các ô 1.",
 concept:[item("Hàng và cột từ 1","Không dùng tọa độ 0 trong kết quả."),item("Giữ cực trị","Hàng nhỏ/lớn nhất của ô sáng, cột nhỏ/lớn nhất của ô sáng."),item("Khung nhỏ nhất","Mọi khung chứa tất cả ô 1 buộc phải chạm hoặc vượt bốn biên này.")],
 strategy:[strat("Khởi tạo","rmin=m+1; cmin=n+1; rmax=cmax=0","Chưa có ô sáng."),strat("Quét","if s[c-1]=='1':","Cập nhật min/max khi gặp 1."),strat("In","print(rmin,cmin,rmax,cmax)","Đúng thứ tự trên, trái, dưới, phải.")],
 python:"m, n = map(int, input().split())\nrmin, cmin = m+1, n+1\nrmax, cmax = 0, 0\nrows = 0\nlit = 0\nfor r in range(1,m+1):\n    s = input().strip()\n    for c in range(1,n+1):\n        if s[c-1] == '1':\n            rmin = min(rmin,r)\n            cmin = min(cmin,c)\n            rmax = max(rmax,r)\n            cmax = max(cmax,c)\n            lit += 1\n    rows += 1\nprint(rmin,cmin,rmax,cmax)",
 parse(s){let a=s.replace(/(?:\r\n|\n|\r)$/,"").split(/\r\n|\r|\n/),[m,n]=tokens(a[0],2).map(x=>num(x,2,200));if(a.length!==m+1)throw Error("Cần đúng M hàng.");let A=a.slice(1).map(x=>{let v=x.trim();if(v.length!==n||! /^[01]+$/.test(v))throw Error("Hàng phải có đúng N ký tự 0/1.");return v;});if(!A.some(x=>x.includes("1")))throw Error("Phải có ít nhất một ô 1.");return[m,n,A];},
 trace(d){let[M,N,A]=d,rmin=M+1,cmin=N+1,rmax=0,cmax=0,rows=0,lit=0,last=0,F=[frame(1,"Đọc màn LED","Màn "+M+"×"+N+".",{m:M,n:N},bounds(d)),frame(5,"Chưa quét","Chưa có khung.",{rows,lit,rmin,cmin,rmax,cmax},bounds(d,rows,null,lit))];for(let r=1;r<=M;r++){for(let c=1;c<=N;c++)if(A[r-1][c-1]==="1"){rmin=Math.min(rmin,r);rmax=Math.max(rmax,r);cmin=Math.min(cmin,c);cmax=Math.max(cmax,c);lit++;}rows++;if(show(r-1,M)){let b=lit?[rmin,cmin,rmax,cmax]:null;F.push(frame(15,"Quét hàng "+r,"Đã gặp "+lit+" ô 1.",{rows,lit,rmin,cmin,rmax,cmax},bounds(d,rows,b,lit,rows-last-1)));last=rows;}}let b=[rmin,cmin,rmax,cmax],output=b.join(" ");F.push(frame(16,"In bốn biên",output,{rows,lit,rmin,cmin,rmax,cmax,output},bounds(d,rows,b,lit,0,true)));return{output,frames:F};},
 quiz:[quiz("Ô duy nhất ở (2,3): khung?","2 3 2 3","Bốn biên trùng tọa độ ô."),quiz("Cột nhỏ nhất của các ô 1 là?", "Cột trái nhất","Giữ min c."),quiz("Có cần khung vuông không?","NO","Hình chữ nhật theo trục.")],
 mistake:{wrong:"In tọa độ từ 0.",why:"Đề dùng hàng/cột từ 1.",input:"2 2\n00\n01",wrongOutput:"1 1 1 1"},
 challenge:test("3 3\n100\n000\n001","1 1 3 3","Hai góc xa."),
 tests:[test("4 5\n00000\n01010\n00100\n00000","2 2 3 4","Ví dụ 1."),test("3 4\n0010\n0000\n0001","1 3 3 4","Ví dụ 2."),test("2 2\n00\n01","2 2 2 2","Một ô."),test("2 2\n10\n00","1 1 1 1","Góc đầu."),test("2 2\n11\n11","1 1 2 2","Toàn lưới."),test("3 3\n100\n000\n001","1 1 3 3","Hai góc."),test("3 3\n000\n111\n000","2 1 2 3","Một hàng."),test("3 3\n010\n010\n010","1 2 3 2","Một cột."),test("2 4\n0010\n0100","1 2 2 3","Biên khác."),test("3 4\n0000\n0110\n0000","2 2 2 3","Khung giữa.")]
};
function road(d,pos,count,old,skip=0,done=false){let[L,D,N,A]=d,q=shell("XE ĐIỆN · TRẠM XA NHẤT TRONG TẦM","Mỗi lần sạc đầy, xe đi tối đa D km.",P.teal)+chip(24,180,"VỊ TRÍ XE",pos??"—",P.blue)+chip(215,180,"TẦM CHẠY",D,P.gold)+chip(406,210,"SỐ LẦN SẠC",count??"—",P.teal)+pane();let x0=59,w=522,y=194,coord=v=>x0+w*v/L,cur=pos??0;let inds=N<=12?Array.from({length:N},(_,j)=>j):samples(N,Math.max(0,A.findIndex(x=>x===cur)));q+=r(x0,y-5,w,10,"#d5e3e9","#a8c6d4",4);
 if(pos!=null){let from=old==null?pos:old,to=Math.min(L,from+D);q+=path("M "+coord(from)+" "+(y-18)+" H "+coord(to),P.gold,4);}
 inds.forEach(j=>{let xx=coord(A[j]);q+=circ(xx,y,4,A[j]===cur?P.teal:P.blue);});q+=t(x0,224,"0",12,P.muted,"middle")+t(x0+w,224,L,12,P.muted,"middle")+circ(coord(cur),y,8,P.teal,P.ink)+t(320,252,N>12?"Tỉ lệ đường thật; minh họa một số trạm.":"Chấm xanh là xe; vàng là tầm chạy lượt này.",12,P.muted,"middle");
 return q+foot(done?"Tới đích không cần sạc thêm.":skip?"Đã tính "+skip+" lần sạc giữa (gộp).":old==null?"Xe xuất phát pin đầy ở 0.":"Chọn trạm "+pos+" xa nhất trong tầm từ "+old+".",P.teal);}
const TU019={
 metric:{key:"dem",label:"Số lần sạc"},hook:"Nếu chưa đến đích được, đi tới trạm xa nhất còn trong tầm. Mỗi lượt như vậy tiết kiệm tối đa.",
 concept:[item("Xuất phát đầy pin","Không tính sạc ở vị trí 0 hay tại đích."),item("Trạm xa nhất","Trong các trạm đi tới được, trạm xa nhất không làm giảm khả năng đi tiếp về phía đích khi sạc đầy."),item("Dừng khi đủ pin","Nếu vị trí + D ≥ L thì đi thẳng tới đích; không chọn trạm thừa.")],
 strategy:[strat("Duyệt trạm","while i<n and a[i]<=vi_tri+d: i+=1","Con trỏ chỉ tăng, không quét lại."),strat("Chọn xa nhất","vi_tri=a[i-1]","Trạm vừa qua cuối cùng trong tầm."),strat("Đếm","dem+=1","Lặp khi chưa đủ tầm tới L.")],
 python:"l, d, n = map(int, input().split())\na = list(map(int, input().split()))\nvi_tri = 0\ni = 0\ndem = 0\nwhile vi_tri+d < l:\n    while i<n and a[i]<=vi_tri+d:\n        i += 1\n    vi_tri = a[i-1]\n    dem += 1\nprint(dem)",
 parse(s){let a=lines(s,2),[l,d,n]=tokens(a[0],3).map((x,i)=>num(x,1,i===2?10000:1000000)),A=tokens(a[1],n).map(x=>num(x,1,l-1)),old=0;for(let x of A){if(x<=old||x-old>d)throw Error("Trạm phải tăng dần và không có khoảng vượt tầm.");old=x;}if(l-old>d)throw Error("Đích không tới được.");return[l,d,n,A];},
 trace(d){let[L,D,N,A]=d,pos=0,i=0,dem=0,steps=[],F=[frame(2,"Đọc tuyến đường","L="+L+", D="+D+".",{l:L,d:D,n:N},road(d)),frame(5,"Xe pin đầy","Bắt đầu ở 0.",{vi_tri:0,i,dem},road(d,0,dem))];while(pos+D<L){let old=pos;while(i<N&&A[i]<=pos+D)i++;pos=A[i-1];dem++;steps.push({old,pos,i,dem});}let prev=0;for(let k=0;k<steps.length;k++){let z=steps[k];if(show(k,steps.length)){F.push(frame(10,"Sạc lần "+z.dem,"Từ "+z.old+" tới trạm "+z.pos+".",{vi_tri:z.pos,i:z.i,dem:z.dem,old:z.old},road(d,z.pos,z.dem,z.old,z.dem-prev-1)));prev=z.dem;}}let output=String(dem);F.push(frame(11,"Đi thẳng tới đích",output,{vi_tri:pos,i,dem,output},road(d,L,dem,pos,0,true)));return{output,frames:F};},
 quiz:[quiz("L=10,D=4, từ 0 trạm 2 và 4 chọn?",4,"Xa nhất trong tầm."),quiz("Từ vị trí 8, đích 10, D=4 cần sạc nữa?","NO","Còn 2 km."),quiz("Có tính sạc tại 0 không?","NO","Pin đã đầy.")],
 mistake:{wrong:"Dừng ở trạm gần nhất trong tầm mỗi lượt.",why:"Tốn nhiều lượt không cần thiết.",input:"10 4 4\n2 4 6 8",wrongOutput:"3"},
 challenge:test("12 5 4\n2 5 7 10","2","Sạc 5,10 rồi tới 12."),
 tests:[test("10 4 4\n2 4 6 8","2","Ví dụ 1."),test("25 8 5\n5 8 14 16 21","3","Ví dụ 2."),test("2 2 1\n1","0","Tới thẳng."),test("2 1 1\n1","1","Một trạm."),test("10 5 1\n5","1","Vừa tầm."),test("12 5 4\n2 5 7 10","2","Sạc xa nhất."),test("7 3 3\n1 3 6","2","Chọn 3 rồi 6."),test("1000000 1000000 1\n1","0","Biên L,D."),test("1000000 500000 1\n500000","1","Biên L."),test("9 3 2\n3 6","2","Đúng tầm từng đoạn.")]
};
const lessons={DT093,MP084,LH071,TU019};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
