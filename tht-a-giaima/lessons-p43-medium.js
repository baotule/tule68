/* Trang 43: MP062, LH039, TU176, TT070. */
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
function strip(d,pos,i,cmd,edge,old,skip=0,done=false){let[N,S]=d,q=shell("BĂNG Ô SỐ · QUÂN CỜ CHẠM BIÊN","L lùi 1; R tiến 1; J tiến 2; luôn chặn trong 1…N.",P.blue)+chip(24,180,"LỆNH ĐÃ CHẠY",i??"—",P.blue)+chip(215,180,"VỊ TRÍ",pos??"—",P.gold)+chip(406,210,"SỐ LẦN BIÊN",edge??"—",P.teal)+pane();let x0=63,w=514,y=186,at=v=>x0+w*(v-1)/(N-1);q+=r(x0,y-5,w,10,"#d6e5ee","#adc7d8",4);
 let ids=N<=10?Array.from({length:N},(_,j)=>j+1):[1,N];ids.forEach(v=>{let x=at(v);q+=path("M "+x+" "+(y-13)+" V "+(y+13),P.blue,1)+t(x,y+34,v,12,P.muted,"middle");});if(pos!=null){q+=circ(at(pos),y,9,P.teal,P.blue);if(old!=null&&pos!==old)q+=path("M "+at(old)+" "+(y-18)+" H "+at(pos),P.gold,3);}
 q+=t(320,151,cmd?"Lệnh "+cmd:"Sẵn sàng",16,P.ink,"middle")+t(320,258,N>10?"Tỉ lệ vị trí thật · chỉ đánh dấu hai đầu.":"Chấm xanh là vị trí quân cờ.",12,P.muted,"middle");
 return q+foot(done?"Kết quả: "+pos+" "+edge+".":skip?"Đã chạy "+skip+" lệnh giữa (gộp).":i===0?"Không tính vị trí lúc xuất phát.":pos===1||pos===N?"Sau lệnh ở biên: tăng đếm một lần.":"Sau lệnh không ở biên.",P.blue);}
const MP062={
 metric:{key:"i",label:"Số lệnh đã chạy"},hook:"Sau mỗi lệnh, chặn vị trí trong đoạn rồi mới đếm nếu đang ở biên.",
 concept:[item("Ba lệnh","L trừ 1, R cộng 1, J cộng 2."),item("Chặn","Quá trái thì về 1, quá phải thì về N."),item("Đếm sau lệnh","Đứng yên tại biên do lệnh vẫn được đếm; ban đầu không tính.")],
 strategy:[strat("Khởi tạo","vi_tri=1; dem=0","Xuất phát ở ô 1."),strat("Cập nhật","max(1,vi_tri-1) / min(n,vi_tri+1) / min(n,vi_tri+2)","Chặn đúng mỗi lệnh."),strat("Đếm","if vi_tri==1 or vi_tri==n: dem+=1","Thực hiện sau từng lệnh.")],
 python:"n = int(input())\ns = input().strip()\nvi_tri = 1\ndem = 0\ni = 0\nfor lenh in s:\n    if lenh == 'L':\n        vi_tri = max(1,vi_tri-1)\n    elif lenh == 'R':\n        vi_tri = min(n,vi_tri+1)\n    else:\n        vi_tri = min(n,vi_tri+2)\n    if vi_tri == 1 or vi_tri == n:\n        dem += 1\n    i += 1\nprint(vi_tri,dem)",
 parse(s){let a=lines(s,2),n=num(tokens(a[0],1)[0],3,10000),S=a[1].trim();if(!/^[LRJ]{1,100000}$/.test(S))throw Error("Chuỗi gồm 1 đến 100000 lệnh L/R/J.");return[n,S];},
 trace(d){let[N,S]=d,pos=1,edge=0,i=0,last=0,F=[frame(2,"Đọc băng và lệnh","N="+N+", "+S.length+" lệnh.",{n:N},strip(d)),frame(5,"Xuất phát","Ô 1 chưa tính lần biên.",{vi_tri:pos,dem:edge,i},strip(d,pos,i,null,edge))];for(let cmd of S){let old=pos;pos=Math.max(1,Math.min(N,pos+(cmd==="L"?-1:cmd==="R"?1:2)));if(pos===1||pos===N)edge++;i++;if(show(i-1,S.length)){F.push(frame(15,"Lệnh "+i+": "+cmd,"Từ "+old+" tới "+pos+", biên "+edge+" lần.",{i,lenh:cmd,old,vi_tri:pos,dem:edge},strip(d,pos,i,cmd,edge,old,i-last-1)));last=i;}}let output=pos+" "+edge;F.push(frame(16,"In kết quả",output,{i,vi_tri:pos,dem:edge,output},strip(d,pos,i,null,edge,null,0,true)));return{output,frames:F};},
 quiz:[quiz("N=5, đang ô 4, J tới?",5,"Chặn ở N."),quiz("Đang ô 1, L được tính chạm biên không?","YES","Sau lệnh vẫn ở biên."),quiz("Vị trí xuất phát có tính biên?","NO","Chỉ sau lệnh.")],
 mistake:{wrong:"Chỉ đếm khi đi từ ô trong tới biên.",why:"Lệnh giữ nguyên ở biên vẫn được đếm.",input:"3\nLL",wrongOutput:"1 0"},
 challenge:test("5\nJJRL","4 2","J→3, J→5, R giữ 5, L→4."),
 tests:[test("5\nJRJLL","3 1","Ví dụ 1."),test("4\nLJRRLJ","4 4","Ví dụ 2."),test("3\nL","1 1","Giữ biên trái."),test("3\nJ","3 1","Nhảy tới biên."),test("3\nJJ","3 2","Giữ biên phải."),test("3\nR","2 0","Ô giữa."),test("3\nLL","1 2","Hai lần biên."),test("5\nJJRL","4 2","Biên hai lần."),test("10000\nJ","3 0","Biên N."),test("4\nJJLLL","1 2","Hai biên.")]
};
function rotateGrid(d,B,rows,s1,s2,skip=0,done=false){let[n,A]=d,q=shell("BẢNG VUÔNG · XOAY 90° THUẬN","Ô cũ (r,c) sang ô mới (c,N−1−r), chỉ số từ 0.",P.violet)+chip(24,180,"HÀNG MỚI ĐÃ TẠO",rows??"—",P.blue)+chip(215,180,"TỔNG HÀNG ĐẦU",s1??"—",P.gold)+chip(406,210,"TỔNG CỘT CUỐI",s2??"—",P.teal)+pane();let ids=n<=4?Array.from({length:n},(_,j)=>j):[0,1,n-2,n-1],v=ids.length,w=Math.min(36,100/v);
 [[88,"BAN ĐẦU",A,false],[407,"SAU XOAY",B,true]].forEach(([x,lab,T,after])=>{q+=t(x+50,149,lab,11,P.muted,"middle");ids.forEach((a,i)=>ids.forEach((b,j)=>{let ready=!after||a<(rows??0),val=ready?T[a][b]:"—",on=after?(a===0||b===n-1):(b===0||a===0),xx=x+j*w,yy=155+i*w;q+=r(xx,yy,w-1,w-1,on?"#cbe9dc":"#e8eff4","#b9d0df",2)+t(xx+(w-1)/2,yy+w*.7,val,Math.min(9,(w-2)/(String(val).length*.65)),P.ink,"middle");}));});
 q+=path("M 290 195 H 350 l -7 -5 M 350 195 l -7 5",P.violet,2);
 q+=t(320,258,n>4?"Minh họa 4 hàng/cột đầu-cuối; tổng tính toàn bảng.":"Xanh: hàng/cột liên quan tới hai tổng.",12,P.muted,"middle");
 return q+foot(done?"In hai tổng trên hai dòng.":skip?"Đã tạo "+skip+" hàng giữa (gộp).":rows==null?"Chưa xoay.":"Duyệt ô mới tại hàng r và cột c.",P.violet);}
const LH039={
 metric:{key:"rows",label:"Số hàng mới đã tạo"},hook:"Xoay thuận 90°: hàng đầu mới lấy cột trái cũ từ dưới lên; cột phải mới lấy hàng trên cũ.",
 concept:[item("Quy tắc tọa độ","Ô mới [r][c] nhận ô cũ [N−1−c][r]."),item("Hàng đầu","Hàng trên mới là cột trái cũ đảo ngược."),item("Cột cuối","Cột phải mới là hàng trên cũ theo thứ tự.")],
 strategy:[strat("Đọc bảng","a.append(list(map(int,input().split())))","N hàng."),strat("Tạo bảng xoay","hang.append(a[n-1-c][r])","Duyệt hàng và cột mới."),strat("Tính tổng","sum(xoay[0]); cot += xoay[r][n-1]","In hai tổng trên hai dòng.")],
 python:"n = int(input())\na = []\nfor r in range(n):\n    a.append(list(map(int,input().split())))\nxoay = []\nrows = 0\nfor r in range(n):\n    hang = []\n    for c in range(n):\n        hang.append(a[n-1-c][r])\n    xoay.append(hang)\n    rows += 1\nhang_dau = sum(xoay[0])\ncot_cuoi = 0\nfor r in range(n):\n    cot_cuoi += xoay[r][n-1]\nprint(hang_dau)\nprint(cot_cuoi)",
 parse(s){let a=s.replace(/(?:\r\n|\n|\r)$/,"").split(/\r\n|\r|\n/),n=num(tokens(a[0],1)[0],2,50);if(a.length!==n+1)throw Error("Cần đúng N hàng.");return[n,a.slice(1).map(x=>tokens(x,n).map(v=>num(v,0,100000)))];},
 trace(d){let[n,A]=d,B=[],rows=0,last=0,F=[frame(4,"Đọc bảng vuông","Bảng "+n+"×"+n+".",{n},rotateGrid(d,B)),frame(6,"Chuẩn bị bảng xoay","Chưa tạo hàng mới.",{rows},rotateGrid(d,B,rows))];for(let r=0;r<n;r++){let hang=[];for(let c=0;c<n;c++)hang.push(A[n-1-c][r]);B.push(hang);rows++;if(show(r,n)){F.push(frame(12,"Tạo hàng "+rows,"Đọc cột cũ từ dưới lên.",{rows,r,hang:hang.slice()},rotateGrid(d,B,rows,null,null,rows-last-1)));last=rows;}}let hang_dau=B[0].reduce((a,b)=>a+b,0),cot_cuoi=B.reduce((s,row)=>s+row[n-1],0),output=hang_dau+"\n"+cot_cuoi;F.push(frame(13,"Tổng hàng đầu",String(hang_dau),{rows,hang_dau},rotateGrid(d,B,rows,hang_dau)),frame(16,"Tổng cột cuối",String(cot_cuoi),{rows,hang_dau,cot_cuoi},rotateGrid(d,B,rows,hang_dau,cot_cuoi)),frame(18,"In hai tổng",output,{rows,hang_dau,cot_cuoi,output},rotateGrid(d,B,rows,hang_dau,cot_cuoi,0,true)));return{output,frames:F};},
 quiz:[quiz("Bảng 1 2 / 3 4, hàng đầu mới?","3 1","Cột trái cũ đọc từ dưới."),quiz("Cột phải mới lấy từ hàng nào cũ?","Hàng đầu","Theo chiều kim đồng hồ."),quiz("Hai tổng in mấy dòng?",2,"Mỗi tổng một dòng.")],
 mistake:{wrong:"Xoay ngược chiều kim đồng hồ.",why:"Hàng đầu trở thành cột phải cũ, sai hướng.",input:"2\n1 2\n3 4",wrongOutput:"6\n7"},
 challenge:test("2\n1 2\n3 4","4\n3","Hàng đầu mới 3,1; cột phải 1,2."),
 tests:[test("3\n1 2 3\n4 5 6\n7 8 9","12\n6","Ví dụ 1."),test("2\n5 10\n3 8","8\n15","Ví dụ 2."),test("2\n0 0\n0 0","0\n0","Toàn 0."),test("2\n1 2\n3 4","4\n3","Hướng xoay."),test("2\n100000 0\n0 100000","100000\n100000","Biên giá trị."),test("3\n1 0 0\n1 0 0\n1 0 0","3\n1","Cột trái."),test("3\n1 1 1\n0 0 0\n0 0 0","1\n3","Hàng đầu."),test("2\n1 1\n1 1","2\n2","Bằng nhau."),test("2\n0 1\n0 1","0\n1","Hàng đầu mới 0."),test("2\n0 0\n5 0","5\n0","Cột cuối mới 0.")]
};
function merge(d,a,i,x,y,tong,skip=0,done=false){let[N,B,A]=d,q=shell("GHÉP ĐOẠN · CHỌN HAI ĐOẠN NGẮN NHẤT","Đoạn mới có độ dài bằng tổng hai đoạn; chi phí cũng vậy.",P.gold)+chip(24,180,"ĐÃ GHÉP",i??"—",P.blue)+chip(215,180,"CHI PHÍ TỔNG",tong??"—",P.teal)+chip(406,210,"NGÂN SÁCH",B,P.gold)+pane();let sorted=(a||[]).slice().sort((p,q)=>p-q),max=Math.max(1,...sorted),ids=sorted.length<=7?Array.from({length:sorted.length},(_,j)=>j):[0,1,2,3,4,sorted.length-2,sorted.length-1],w=Math.min(72,550/Math.max(1,ids.length)),x0=320-w*ids.length/2;
 ids.forEach((j,k)=>{let xx=x0+k*w,h=65*sorted[j]/max;q+=r(xx+8,221-h,w-16,Math.max(2,h),j<2?"#efd386":"#9ccfc5",j<2?P.gold:P.teal,4)+t(xx+w/2,239,sorted[j],12,P.ink,"middle");});
 q+=t(320,155,x==null?"Danh sách các đoạn còn lại":x+" + "+y+" = "+(x+y)+" (lần vừa ghép)",13,P.ink,"middle");
 return q+foot(done?"Chi phí "+tong+(tong<=B?" ≤ ":" > ")+B+".":skip?"Đã ghép "+skip+" lần giữa (gộp).":"Vàng: hai đoạn ngắn nhất hiện còn, nếu còn ít nhất hai.",P.gold);}
const TU176={
 metric:{key:"i",label:"Số lần ghép"},hook:"Luôn ghép hai đoạn ngắn nhất, đưa đoạn mới vào danh sách, lặp đến khi còn một đoạn.",
 concept:[item("Chi phí mỗi lượt","Ghép x,y tạo đoạn x+y, tốn x+y."),item("Vì sao ngắn nhất","Trong cây ghép, đoạn được ghép càng nhiều lần càng góp chi phí nhiều. Hai lá sâu nhất là anh em; có thể đổi chúng với hai đoạn ngắn nhất mà không tăng tổng. Ghép hai đoạn ấy trước rồi lặp lại."),item("So ngân sách","Chỉ kết luận YES nếu tổng chi phí tối thiểu ≤B, không chỉ so chiều dài cuối.")],
 strategy:[strat("Xếp tăng","a.sort()","Hai đoạn đầu ngắn nhất."),strat("Ghép","x=a.pop(0); y=a.pop(0); z=x+y; a.append(z)","Cộng z vào chi phí."),strat("Lặp","while len(a)>1: ...","Còn một đoạn rồi so B.")],
 python:"n, b = map(int,input().split())\na = list(map(int,input().split()))\ntong = 0\ni = 0\nwhile len(a)>1:\n    a.sort()\n    x = a.pop(0)\n    y = a.pop(0)\n    z = x+y\n    tong += z\n    a.append(z)\n    i += 1\nif tong <= b:\n    result = 'YES'\nelse:\n    result = 'NO'\nprint(result)",
 parse(s){let a=lines(s,2),[n,b]=tokens(a[0],2).map((x,i)=>num(x,i?1:2,i?5000:80));return[n,b,tokens(a[1],n).map(v=>num(v,1,200))];},
 trace(d){let[N,B,A]=d,a=A.slice(),tong=0,i=0,last=0,F=[frame(2,"Đọc đoạn và tiền","Có "+N+" đoạn, ngân sách "+B+".",{n:N,b:B},merge(d,a)),frame(4,"Chưa ghép","Chi phí 0.",{tong,i},merge(d,a,i,null,null,tong))];while(a.length>1){a.sort((p,q)=>p-q);let x=a.shift(),y=a.shift(),z=x+y;tong+=z;a.push(z);i++;if(show(i-1,N-1)){F.push(frame(12,"Ghép lần "+i,"Ghép "+x+" và "+y+", tốn "+z+".",{i,x,y,z,tong,a:a.slice()},merge(d,a,i,x,y,tong,i-last-1)));last=i;}}let output=tong<=B?"YES":"NO";F.push(frame(17,"In kết quả",output,{i,tong,b:B,output},merge(d,a,i,null,null,tong,0,true)));return{output,frames:F};},
 quiz:[quiz("Đoạn 1 và 2 ghép tốn?",3,"Tổng hai đoạn."),quiz("Sau ghép 1 và 2, đoạn mới có được đưa lại danh sách?","YES","Tiếp tục ghép."),quiz("Tổng đúng bằng ngân sách có đủ?","YES","Điều kiện ≤.")],
 mistake:{wrong:"Chỉ so ngân sách với chiều dài đoạn cuối.",why:"Một đoạn có thể phải ghép nhiều lượt, mỗi lượt tốn tiền.",input:"3 8\n1 2 3",wrongOutput:"YES"},
 challenge:test("4 19\n1 2 3 4","YES","Ghép 1+2=3,3+3=6,4+6=10; tổng 19."),
 tests:[test("3 9\n1 2 3","YES","Ví dụ 1."),test("3 8\n1 2 3","NO","Ví dụ 2."),test("2 2\n1 1","YES","Một lần ghép."),test("2 1\n1 1","NO","Thiếu tiền."),test("4 19\n1 2 3 4","YES","Ghép tối ưu 19."),test("4 18\n1 2 3 4","NO","Thiếu 1."),test("3 5\n1 1 1","YES","2+3=5."),test("3 4\n1 1 1","NO","Thiếu 1."),test("2 400\n200 200","YES","Biên a."),test("2 399\n200 200","NO","Thiếu 1.")]
};
function gifts(d,t1,t2,lon,giam,total,checked){let[A,P1,B,P2,G]=d,q=shell("HAI LOẠI QUÀ · MỘT PHIẾU GIẢM GIÁ","Tính thành tiền trước; giảm đúng khoản lớn hơn, làm tròn xuống.",P.teal)+chip(24,180,"ĐÃ TÍNH KHOẢN",checked??"—",P.blue)+chip(215,180,"MỨC GIẢM",G+"%",P.gold)+chip(406,210,"GIẢM ĐƯỢC",giam??"—",P.teal)+pane();
 [[50,"LOẠI 1",A,P1,t1],[337,"LOẠI 2",B,P2,t2]].forEach(([x,lab,n,p,v])=>{let on=lon!=null&&v===lon&&(lab==="LOẠI 1"||t1!==t2);q+=r(x,148,253,102,on?"#ceeadf":"#e8eff5",on?P.teal:"#bad1df",9)+t(x+126.5,168,lab,12,P.muted,"middle")+t(x+126.5,194,n+" × "+p,15,P.ink,"middle")+t(x+126.5,220,v??"—",20,on?P.teal:P.ink,"middle")+t(x+126.5,239,on?"Áp phiếu giảm":"Không giảm",11,on?P.teal:P.muted,"middle");});
 return q+foot(total!=null?"Thanh toán: "+total+" đồng.":giam!=null?"Giảm đã làm tròn xuống: "+giam+" đồng.":"Áp dụng phiếu cho đúng một loại, kể cả bằng nhau.",P.teal);}
const TT070={
 metric:{key:"checked",label:"Số khoản thành tiền đã tính"},hook:"Không giảm toàn bộ hóa đơn. Tính hai thành tiền, giảm một khoản lớn nhất, lấy phần nguyên.",
 concept:[item("Thành tiền","Số lượng nhân đơn giá, không so riêng đơn giá."),item("Phiếu duy nhất","Chọn max(tiền 1, tiền 2). Nếu bằng, áp một khoản."),item("Làm tròn xuống","Giảm = khoản lớn × G // 100, không làm tròn gần nhất.")],
 strategy:[strat("Tính thành tiền","tien1=a*p1; tien2=b*p2","Hai khoản riêng."),strat("Giảm","lon=max(tien1,tien2); giam=lon*g//100","Dùng chia nguyên."),strat("Thanh toán","tien1+tien2-giam","In đúng số tiền.")],
 python:"a, p1 = map(int,input().split())\nb, p2 = map(int,input().split())\ng = int(input())\ntien1 = a*p1\ntien2 = b*p2\nlon = max(tien1,tien2)\ngiam = lon*g//100\nprint(tien1+tien2-giam)",
 parse(s){let a=lines(s,3);return [...tokens(a[0],2).map(x=>num(x,1,10000)),...tokens(a[1],2).map(x=>num(x,1,10000)),num(tokens(a[2],1)[0],1,50)];},
 trace(d){let[A,P1,B,P2,G]=d,tien1=A*P1,tien2=B*P2,lon=Math.max(tien1,tien2),giam=Math.floor(lon*G/100),total=tien1+tien2-giam,output=String(total);return{output,frames:[frame(3,"Đọc hai loại quà","Mức giảm "+G+"%.",{a:A,p1:P1,b:B,p2:P2,g:G,checked:0},gifts(d,null,null,null,null,null,0)),frame(4,"Thành tiền loại 1",String(tien1),{tien1,checked:1},gifts(d,tien1,null,null,null,null,1)),frame(5,"Thành tiền loại 2",String(tien2),{tien1,tien2,checked:2},gifts(d,tien1,tien2,null,null,null,2)),frame(6,"Chọn khoản lớn",String(lon),{tien1,tien2,lon,checked:2},gifts(d,tien1,tien2,lon,null,null,2)),frame(7,"Tính số giảm",String(giam),{tien1,tien2,lon,giam,checked:2},gifts(d,tien1,tien2,lon,giam,null,2)),frame(8,"In thanh toán",output,{tien1,tien2,lon,giam,checked:2,output},gifts(d,tien1,tien2,lon,giam,total,2))]};},
 quiz:[quiz("175 giảm 15% thì giảm mấy đồng?",26,"2625//100=26."),quiz("Hai khoản bằng nhau có giảm cả hai không?","NO","Phiếu duy nhất."),quiz("So đơn giá hay thành tiền?","Thành tiền","Số lượng cũng ảnh hưởng.")],
 mistake:{wrong:"Giảm trên toàn hóa đơn.",why:"Chỉ một khoản được giảm.",input:"4 25\n3 40\n10",wrongOutput:"198"},
 challenge:test("2 10\n4 5\n25","35","Hai khoản bằng 20, giảm một khoản 5."),
 tests:[test("4 25\n3 40\n10","208","Ví dụ 1."),test("5 35\n2 50\n15","249","Ví dụ 2."),test("1 1\n1 1\n1","2","Giảm làm tròn 0."),test("1 1\n1 1\n50","2","0 đồng giảm."),test("2 10\n4 5\n25","35","Bằng nhau."),test("1 99\n1 1\n1","100","0 đồng giảm."),test("1 100\n1 1\n1","100","Giảm 1."),test("10000 10000\n10000 10000\n50","150000000","Biên."),test("2 8\n1 10\n50","18","So thành tiền."),test("1 3\n1 2\n50","4","Làm tròn xuống.")]
};
const lessons={MP062,LH039,TU176,TT070};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
