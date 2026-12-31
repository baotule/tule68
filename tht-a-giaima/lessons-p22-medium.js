/* Trang 22: TT122, SH135, CS078, DS091. */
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
function rooms(d,i,total,sep,pooled=null,skip=0){const[n,c,a]=d,ix=samples(n,i),step=550/ix.length;let s=shell("PHÒNG THI · XẾP RIÊNG HAY GỘP","Mỗi phòng tối đa C thí sinh; phòng còn thiếu chỗ vẫn cần tính.",P.teal)+chip(24,180,"ĐÃ CÓ THÍ SINH",total,P.blue)+chip(215,180,"PHÒNG RIÊNG",sep,P.gold)+chip(406,210,"PHÒNG GỘP",pooled??"—",P.teal)+pane();
 ix.forEach((j,k)=>{let x=45+step*(k+.5),q=Math.ceil(a[j]/c),cnt=Math.min(q,3),w=Math.min(16,step*.24);s+=t(x,145,"Lớp "+(j+1),10,P.muted,"middle")+t(x,160,a[j]+" HS",10,P.ink,"middle");for(let z=0;z<cnt;z++){let xx=x+(z-(cnt-1)/2)*(w+4);s+=r(xx-w/2,169,w,32,j===i?"#f1d595":"#c9e6ec",j===i?P.gold:P.blue,3)+path("M "+(xx-w/2+3)+" 185 H "+(xx+w/2-3),P.blue,1);}
 s+=t(x,215,q+" phòng",10,P.ink,"middle");if(q>3)s+=t(x,228,"(rút gọn)",9,P.muted,"middle");if(k&&j-ix[k-1]>1)s+=t(x-step/2,230,"…",10,P.muted,"middle");});
 if(pooled!==null)s+=t(320,254,"TIẾT KIỆM "+(sep-pooled)+" PHÒNG",16,P.teal,"middle");else s+=t(320,254,"Mỗi phòng chứa tối đa "+c+" người.",13,P.ink,"middle");
 return s+foot(skip?"Đã tính "+skip+" lớp giữa (gộp).":pooled!==null?"Gộp người trước rồi chia phòng, không bỏ sót ai.":"Số phòng riêng tính tròn lên từng lớp.",P.teal);}
const TT122={
 metric:{key:"sep",label:"Số phòng xếp riêng"},hook:"Hai lớp có thể cùng dùng một phòng nếu đủ chỗ. Vì sao ghép chung không bao giờ tốn phòng hơn?",
 concept:[item("Phòng riêng","Chia số học sinh mỗi lớp cho sức chứa, nếu còn dư cần thêm một phòng."),item("Phòng gộp","Cộng tất cả thí sinh trước rồi chia tròn lên một lần."),item("Tiết kiệm","Lấy số phòng riêng trừ số phòng gộp. Không âm vì có thể giữ nguyên cách xếp riêng.")],
 strategy:[strat("Tính mỗi lớp","sep += (x + c - 1) // c","Chia nguyên tròn lên."),strat("Tổng thí sinh","total += x","Cộng số người mỗi lớp."),strat("Ghép chung","pooled = (total + c - 1) // c","In riêng, gộp, hiệu.")],
 python:"n, c = map(int, input().split())\na = list(map(int, input().split()))\ntotal = 0\nsep = 0\nfor x in a:\n    total += x\n    sep += (x + c - 1) // c\npooled = (total + c - 1) // c\nprint(sep, pooled, sep - pooled)",
 parse(s){const z=lines(s,2),[n,c]=tokens(z[0],2).map((v,i)=>num(v,1,i===0?50000:1000));return[n,c,tokens(z[1],n).map(x=>num(x,1,10000))];},
 trace(d){const[n,c,a]=d;let total=0,sep=0,prev=0,F=[frame(2,"Đọc sĩ số","Có "+n+" lớp, mỗi phòng tối đa "+c+" người.",{n,c},rooms(d,-1,total,sep)),frame(4,"Khởi tạo","Chưa xếp thí sinh.",{n,c,total,sep},rooms(d,-1,total,sep))];for(let i=0;i<n;i++){let x=a[i],ph=Math.floor((x+c-1)/c);total+=x;sep+=ph;if(show(i,n)){let skip=i-prev;F.push(frame(7,"Xếp lớp "+(i+1),(skip?"Đã xếp "+skip+" lớp giữa. ":"")+x+" người cần "+ph+" phòng.",{n,c,i,x,total,sep},rooms(d,i,total,sep,null,skip)));prev=i+1;}}let pooled=Math.floor((total+c-1)/c),output=sep+" "+pooled+" "+(sep-pooled);F.push(frame(8,"Gộp chung",total+" người cần "+pooled+" phòng.",{n,c,total,sep,pooled},rooms(d,n-1,total,sep,pooled)),frame(9,"In ba số",output,{n,c,total,sep,pooled,output},rooms(d,n-1,total,sep,pooled)));return{output,frames:F};},
 quiz:[quiz("25 thí sinh, phòng tối đa 20, cần mấy phòng?",2,"20 + 5, không bỏ 5 người."),quiz("Ví dụ 1 có tổng bao nhiêu thí sinh?",80,"25+18+22+15."),quiz("Ghép chung tiết kiệm bao nhiêu phòng?",2,"6−4.")],
 mistake:{wrong:"Chia nguyên mà bỏ số thí sinh còn dư.",why:"Nếu còn dư ít nhất 1 thí sinh, cần thêm phòng.",input:"2 10\n11 1",wrongOutput:"1 1 0"},
 challenge:test("3 30\n31 29 30","4 3 1","Xếp riêng 2+1+1; gộp 90/30."),
 tests:[test("4 20\n25 18 22 15","6 4 2","Ví dụ 1."),test("3 10\n12 13 24","7 5 2","Ví dụ 2."),test("1 1\n1","1 1 0","Một người."),test("2 1\n3 4","7 7 0","Mỗi phòng một người."),test("2 10\n1 1","2 1 1","Ghép tiết kiệm."),test("2 10\n10 10","2 2 0","Đủ từng phòng."),test("2 10\n11 1","3 2 1","Dư buộc thêm phòng."),test("3 1000\n10000 10000 9999","30 30 0","Sĩ số lớn."),test("3 2\n1 1 1","3 2 1","Số lẻ."),test("1 1000\n10000","10 10 0","Một lớp lớn.")]
};
function pair(n,a,b,dem,skip=0,final=false){let s=shell("CẶP THẺ · BỘI BA VÀ NĂM","Chọn a là bội 3, b=N−a là bội 5; a≤b.",P.violet)+chip(24,180,"TỔNG N",n,P.blue)+chip(215,180,"CẶP ĐANG THỬ",a==null?"—":a+" + "+b,P.gold)+chip(406,210,"SỐ CẶP ĐẠT",dem,P.teal)+pane()+r(53,145,247,95,"#e5eef9","#c2d8e7",9)+r(340,145,247,95,"#e6f3ec","#bfd9ce",9);
 let ok=a!==null&&b%5===0;s+=t(176,162,"THẺ A · BỘI 3",12,P.blue,"middle")+t(464,162,"THẺ B · BỘI 5",12,P.teal,"middle");
 if(a!==null){s+=t(176,200,a,30,P.blue,"middle")+t(464,200,b,30,ok?P.teal:P.red,"middle")+t(176,225,"Dư khi chia 3: 0",12,P.muted,"middle")+t(464,225,"Dư khi chia 5: "+(b%5),12,P.muted,"middle")+path("M 305 192 H 335",ok?P.teal:P.gold,3);}
 return s+foot(final?"Đã xét hết các bội 3 phù hợp a ≤ b.":skip?"Đã thử "+skip+" bội 3 ở giữa (gộp).":a===null?"Chỉ cần thử a=3,6,9,… không quá N/2.":ok?"Cặp thỏa cả hai điều kiện.":"b không chia hết 5, bỏ cặp.",P.violet);}
const SH135={
 metric:{key:"dem",label:"Số cặp đạt"},hook:"Không cần thử mọi a: chỉ thử bội của 3 không lớn hơn nửa N.",
 concept:[item("Hai số dương","b=N−a. Tránh đếm đảo cặp bằng điều kiện a≤b."),item("Bội của 3","a chỉ có thể là 3,6,9,… không quá N//2."),item("Bội của 5","Kiểm b%5==0; mỗi a hợp lệ xác định duy nhất b.")],
 strategy:[strat("Bắt đầu","for a in range(3, n // 2 + 1, 3):","Nhảy qua tất cả a không phải bội 3."),strat("Tính b","b = n - a","Tổng a+b luôn bằng n."),strat("Đếm","if b % 5 == 0: dem += 1","Chỉ đếm khi b cũng hợp lệ.")],
 python:"n = int(input())\ndem = 0\nfor a in range(3, n // 2 + 1, 3):\n    b = n - a\n    if b % 5 == 0:\n        dem += 1\nprint(dem)",
 parse(s){return num(tokens(lines(s,1)[0],1)[0],1,5000);},
 trace(n){let dem=0,prev=-1,last=null,F=[frame(1,"Đọc N","Tổng hai thẻ phải bằng "+n+".",{n},pair(n,null,null,dem)),frame(2,"Chưa có cặp","Bắt đầu đếm 0.",{n,dem},pair(n,null,null,dem))],len=Math.floor(n/6);for(let i=0;i<len;i++){let a=3*(i+1),b=n-a,ok=b%5===0;if(ok)dem++;last=a;if(show(i,len)){let skip=i-prev-1;F.push(frame(ok?6:5,"Thử a="+a,(skip?"Đã xét "+skip+" bội ở giữa. ":"")+"b="+b+(ok?" chia hết 5.":" không chia hết 5."),{n,a,b,dem,i},pair(n,a,b,dem,skip)));prev=i;}}let output=String(dem);F.push(frame(7,"In số cặp",output,{n,dem,output},pair(n,last,last===null?null:n-last,dem,0,true)));return{output,frames:F};},
 quiz:[quiz("N=8, thử a nhỏ nhất là?",3,"Bội dương đầu tiên của 3."),quiz("a=3 thì b bằng?",5,"8−3."),quiz("Cặp 3,5 có hợp lệ không?","YES","3 chia hết 3; 5 chia hết 5; 3≤5.")],
 mistake:{wrong:"Không kiểm điều kiện a≤b.",why:"Với N=11, cặp a=6,b=5 có a>b nên phải bỏ.",input:"11",wrongOutput:"1"},
 challenge:test("30","1","a=15,b=15 là cặp duy nhất."),
 tests:[test("8","1","Ví dụ 1."),test("38","2","Ví dụ 2."),test("1","0","Không đủ tổng."),test("6","0","Chỉ a=3, b=3 không chia 5."),test("15","0","a=3,6 không cho b chia 5."),test("16","1","a=6,b=10."),test("30","1","a=b=15."),test("31","1","a=6,b=25."),test("33","1","a=3,b=30."),test("5000","166","Bội chung a=15,30,…,2490.")]
};
function bits(n,cur,read,ones,run,best){let s=shell("BIT NHỊ PHÂN · DÃY SỐ 1","Mỗi phép chia 2 đọc bit cuối; các bit thu được từ phải sang trái.",P.blue)+chip(24,180,"SỐ 1 ĐÃ ĐẾM",ones,P.blue)+chip(215,180,"DẢI 1 HIỆN TẠI",run,P.gold)+chip(406,210,"DẢI DÀI NHẤT",best,P.teal)+pane();
 let count=read.length,step=Math.min(50,550/Math.max(1,count));s+=t(39,148,"SỐ CÒN LẠI: "+cur,12,P.muted);for(let j=0;j<count;j++){let x=590-step*(j+1),v=read[j],active=j===count-1;s+=r(x,169,step-2,53,v?"#c5ebe1":"#e4ecf3",active?P.gold:v?P.teal:"#c4d8e4",4)+t(x+(step-2)/2,201,v,18,v?P.teal:P.ink,"middle");}
 if(count>1)s+=path("M 590 231 H "+(590-step*count+3)+" l 7 -5 M "+(590-step*count+3)+" 231 l 7 5",P.blue,2.2);
 return s+foot(cur===0?"Đã đọc hết "+count+" bit, giữ kết quả dài nhất.":"Đọc dư %2 rồi chia nguyên //2; gặp 0 thì đặt dải hiện tại về 0.",P.blue);}
const CS078={
 metric:{key:"tong_1",label:"Tổng số bit 1"},hook:"Đọc bit cuối bằng phần dư khi chia 2. Đếm tổng số 1 và dải 1 liên tiếp dài nhất.",
 concept:[item("Chia lấy dư","N%2 là bit cuối, N//2 bỏ bit cuối."),item("Đếm dải 1","Nếu bit 1 thì tăng dải hiện tại; bit 0 ngắt dải."),item("Đảo hướng không đổi độ dài","Đọc từ phải sang trái không làm thay đổi số 1 hay độ dài dải 1 dài nhất.")],
 strategy:[strat("Bắt đầu","tong_1 = hien_tai = max_lien = 0","Khởi tạo các biến đếm 0."),strat("Lấy bit","bit = n % 2; n //= 2","Giảm n đến 0."),strat("Cập nhật","max_lien = max(max_lien, hien_tai)","Khi gặp 1 tăng đếm, khi gặp 0 ngắt dải; in hai số.")],
 python:"n = int(input())\ntong_1 = 0\nhien_tai = 0\nmax_lien = 0\nwhile n > 0:\n    bit = n % 2\n    n //= 2\n    if bit == 1:\n        tong_1 += 1\n        hien_tai += 1\n        max_lien = max(max_lien, hien_tai)\n    else:\n        hien_tai = 0\nprint(tong_1, max_lien)",
 parse(s){return num(tokens(lines(s,1)[0],1)[0],1,1000000);},
 trace(N){let n=N,tong_1=0,hien_tai=0,max_lien=0,read=[],prev=0,nbits=0,z=N;while(z>0){nbits++;z=Math.floor(z/2);}let F=[frame(1,"Đọc số",String(N),{n},bits(N,n,read,0,0,0)),frame(4,"Khởi tạo","Chưa đọc bit nào.",{n,tong_1,hien_tai,max_lien},bits(N,n,read,0,0,0))];while(n>0){let bit=n%2;n=Math.floor(n/2);read.push(bit);if(bit){tong_1++;hien_tai++;max_lien=Math.max(max_lien,hien_tai);}else hien_tai=0;if(nbits<=16||read.length<=5||read.length>nbits-5){let skip=read.length-prev-1;F.push(frame(bit?11:13,"Đọc bit "+bit,(skip?"Đã đọc "+skip+" bit giữa (gộp). ":"")+"Còn "+n+"; "+(bit?"nối dải 1.":"ngắt dải 1."),{n,bit,tong_1,hien_tai,max_lien,da_doc:read.length},bits(N,n,read,tong_1,hien_tai,max_lien)));prev=read.length;}}let output=tong_1+" "+max_lien;F.push(frame(14,"In hai số",output,{n,tong_1,hien_tai,max_lien,output},bits(N,n,read,tong_1,hien_tai,max_lien)));return{output,frames:F};},
 quiz:[quiz("29 chia 2 dư?",1,"Bit cuối là 1."),quiz("Nhị phân của 29?","11101","Chia 2 liên tiếp rồi đọc ngược."),quiz("Dải 1 dài nhất của 11101?",3,"Ba chữ 1 ở bên trái.")],
 mistake:{wrong:"Không đặt dải hiện tại về 0 khi gặp bit 0.",why:"Bit 0 ngăn hai dải 1 thành hai nhóm riêng.",input:"29",wrongOutput:"4 4"},
 challenge:test("55","5 3","110111 có 5 bit 1, dải dài nhất 3."),
 tests:[test("29","4 3","Ví dụ 1."),test("43","4 2","Ví dụ 2."),test("1","1 1","Một bit."),test("2","1 1","Một số 0."),test("3","2 2","Hai bit 1."),test("7","3 3","Toàn bit 1."),test("8","1 1","Một 1, ba 0."),test("10","2 1","Xen kẽ."),test("524287","19 19","19 bit 1."),test("1000000","7 4","Giới hạn.")]
};
function group(d,k,tong,skip=0,done=false){let[l,hi]=d,ix=[...new Set([l,Math.min(hi,l+1),Math.max(l,k-1),k,Math.min(hi,k+1),hi])].filter(j=>j!==null&&j>=l&&j<=hi).sort((a,b)=>a-b),step=550/ix.length,s=shell("NHÓM BẬC THANG · SỐ CUỐI","Nhóm k có k số; số cuối là tổng 1 + 2 + … + k.",P.gold)+chip(24,180,"NHÓM ĐANG XÉT",k??"—",P.blue)+chip(215,180,"SỐ CUỐI NHÓM",k==null?"—":k*(k+1)/2,P.gold)+chip(406,210,"TỔNG ĐÃ CỘNG",tong,P.teal)+pane();
 ix.forEach((j,i)=>{let x=45+step*(i+.5),m=Math.min(j,6),u=Math.min(11,(step-12)/m);for(let h=0;h<m;h++)s+=r(x-m*u/2+h*u,171,u-1,40,j===k?"#f3d99c":"#cde7ef",j===k?P.gold:P.blue,2);s+=t(x,158,"Nhóm "+j,10,P.muted,"middle")+t(x,226,j*(j+1)/2, String(j*(j+1)/2).length>=10?9:12,P.ink,"middle");if(j>6)s+=t(x,241,"rút gọn",9,P.muted,"middle");if(i&&j-ix[i-1]>1)s+=t(x-step/2,245,"…",10,P.muted,"middle");});
 return s+foot(skip?"Đã cộng "+skip+" nhóm ở giữa (gộp).":done?"Đã cộng đủ nhóm "+l+" đến "+hi+".":"Mỗi nhóm chỉ cộng số cuối, không cộng mọi số trong nhóm.",P.gold);}
const DS091={
 metric:{key:"tong",label:"Tổng số cuối các nhóm"},hook:"Tìm số cuối mỗi nhóm bằng tổng bậc thang, rồi chỉ cộng các nhóm được hỏi.",
 concept:[item("Các nhóm liên tiếp","Nhóm 1 có 1 số; nhóm 2 có 2 số; nhóm k có k số."),item("Số cuối","Số cuối nhóm k bằng k(k+1)/2; ghép hai dãy 1…k và k…1."),item("Đoạn nhóm","Chỉ cộng số cuối từ nhóm L tới nhóm R, kể cả hai đầu.")],
 strategy:[strat("Khởi tạo","tong = 0","Chưa cộng nhóm nào."),strat("Tính số cuối","cuoi = k * (k + 1) // 2","Không tạo danh sách có hàng tỷ số."),strat("Cộng dồn","tong += cuoi","Duyệt các nhóm từ L đến R; tối đa 100.000 lượt.")],
 python:"l, r = map(int, input().split())\ntong = 0\nfor k in range(l, r + 1):\n    cuoi = k * (k + 1) // 2\n    tong += cuoi\nprint(tong)",
 parse(s){let[l,r]=tokens(lines(s,1)[0],2).map(x=>num(x,1,100000));if(l>r)throw Error("L không vượt R.");return[l,r];},
 trace(d){const[l,r]=d,n=r-l+1;let tong=0,prev=-1,F=[frame(1,"Đọc đoạn nhóm","Từ nhóm "+l+" đến "+r+".",{l,r},group(d,null,0)),frame(2,"Khởi tạo","Chưa cộng nhóm.",{l,r,tong},group(d,null,0))];for(let i=0;i<n;i++){let k=l+i,cuoi=k*(k+1)/2;tong+=cuoi;if(show(i,n)){let skip=i-prev-1;F.push(frame(5,"Nhóm "+k,(skip?"Đã cộng "+skip+" nhóm giữa. ":"")+"Số cuối "+cuoi+", tổng "+tong+".",{l,r,k,cuoi,tong},group(d,k,tong,skip)));prev=i;}}let output=String(tong);F.push(frame(6,"In tổng",output,{l,r,tong,output},group(d,r,tong,0,true)));return{output,frames:F};},
 quiz:[quiz("Nhóm 3 có số cuối là?",6,"1+2+3."),quiz("Nhóm 4 có số cuối là?",10,"1+2+3+4."),quiz("Tổng số cuối nhóm 3 tới 5?",31,"6+10+15.")],
 mistake:{wrong:"Cộng toàn bộ số trong các nhóm.",why:"Đề chỉ cộng số lớn nhất, tức số cuối mỗi nhóm.",input:"1 3",wrongOutput:"21"},
 challenge:test("2 4","19","3+6+10."),
 tests:[test("1 4","20","Ví dụ 1."),test("3 5","31","Ví dụ 2."),test("1 1","1","Nhóm đầu."),test("2 2","3","Một nhóm."),test("2 4","19","Một đoạn."),test("5 5","15","Nhóm 5."),test("9 10","100","45+55."),test("100000 100000","5000050000","Một nhóm cực đại."),test("1 100000","166671666700000","Tổng 100000 nhóm."),test("99999 100000","10000000000","Hai nhóm cuối.")]
};
const lessons={TT122,SH135,CS078,DS091};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
