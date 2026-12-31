(function(root){
"use strict";
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const t=(x,y,v,size=17,fill="#254c69",anchor="middle",weight=700)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" fill="${fill}" font-weight="${weight}">${esc(v)}</text>`;
const r=(x,y,w,h,fill,stroke="none",rx=13)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>`;
const path=(d,stroke,width=3)=>`<path class="cross-highlight" data-draw="true" pathLength="1" d="${d}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
const bg=(title,subtitle)=>r(0,0,640,320,"#e8f5f7","#a9cedb",22)+r(15,14,610,53,"#d8eaf4","none",15)+t(320,35,title,21,"#1f486e")+t(320,55,subtitle,13,"#446781");
function ints(s){const a=s.trim().split(/\s+/);if(a.some(x=>!/^\d+$/.test(x)))throw Error("Chỉ nhập số nguyên không âm.");const n=a.map(Number);if(n.some(x=>!Number.isSafeInteger(x)))throw Error("Số vượt giới hạn dữ liệu.");return n}
function exact(raw,count){const lines=String(raw).trim().split(/\r?\n/);if(lines.length!==count)throw Error("Cần đúng "+count+" dòng như định dạng đề.");return lines.map(ints)}
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const test=(input,output,why)=>({input,output,why});
const quiz=(prompt,answer,why)=>({prompt,answer:String(answer),why});
function listInput(raw,min){const [h,a]=exact(raw,2);if(h.length!==1||h[0]<min||h[0]>100000||a.length!==h[0]||a.some(x=>x<1||x>1000000))throw Error("N từ "+min+" đến 100000; đúng N số từ 1 đến 1000000.");return a}
function lantern(a,i,dai,kq,caption){let s=bg("Dải đèn · chẵn xanh, lẻ vàng",caption)+r(20,78,600,164,"#fff","#afd1dc",15);let start=i===null?0:Math.max(0,Math.min(i-3,a.length-8)),end=Math.min(a.length,start+8);s+=path("M35 111 H605","#6292a6",3);for(let j=start;j<end;j++){let px=39+(j-start)*71,odd=a[j]%2,on=i!==null&&j<=i&&j>=i-dai+1;s+=`<g data-pos="${j+1}" data-value="${a[j]}" data-active="${on?1:0}">`+path("M"+(px+30)+" 111 v15","#6292a6",2)+r(px,126,60,69,odd?"#ffe0a0":"#bce9d9",on?"#238477":"#c6d9dc",14)+t(px+30,151,a[j],String(a[j]).length>5?12:16)+t(px+30,178,odd?"Lẻ":"Chẵn",13)+t(px+30,211,j+1,12)+"</g>"}s+=t(320,232,"Hiện vị trí "+(start+1)+"–"+end+" / "+a.length,12);return s+r(20,253,293,48,"#dceef4","#b1d0dc",12)+t(35,280,"ĐOẠN HIỆN TẠI",13,"#457281","start")+t(297,287,dai??"—",24,"#2b7f82","end")+r(326,253,294,48,"#ddf2e6","#b1d7c0",12)+t(340,280,"DÀI NHẤT",13,"#47776e","start")+t(603,287,kq??"—",24,"#14796a","end")}
const DL078={
 metric:{key:"kq",label:"Dài nhất"},hook:"Theo dõi một đoạn đèn đang sáng xen kẽ; gặp hai màu giống nhau thì bắt đầu đoạn mới.",
 concept:[{title:"Chẵn và lẻ",text:"Phần dư khi chia 2 là 0 hoặc 1; hai số khác phần dư thì khác tính chẵn lẻ."},{title:"Liên tiếp",text:"Không được bỏ đèn ở giữa. Nếu hai đèn kề cùng màu, đoạn cũ phải kết thúc."},{title:"Hai độ dài",text:"dai là đoạn xen kẽ kết thúc tại vị trí đang xét; kq là dài nhất từng gặp."}],
 strategy:[{title:"Đèn đầu tiên",formula:"dai=kq=1",text:"Một đèn tự nó là đoạn hợp lệ."},{title:"So đèn kế bên",formula:"a[i]%2 != a[i-1]%2",text:"Khác thì tăng dai, giống thì đặt lại 1."},{title:"Lưu kỷ lục",formula:"if dai > kq: kq=dai",text:"Sau mỗi vị trí, lưu giá trị lớn nhất rồi in."}],
 python:`N = int(input())
a = list(map(int, input().split()))
dai = 1
kq = 1
for i in range(1, N):
    if a[i] % 2 != a[i-1] % 2:
        dai = dai + 1
    else:
        dai = 1
    if dai > kq:
        kq = dai
print(kq)`,
 parse(raw){return listInput(raw,2)},
 trace(a){let i=null,dai=null,kq=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N:a.length,i:i??"—",dai:dai??"—",kq:kq??"—"},lantern(a,i,dai,kq,title)));add(2,"Đọc hàng đèn","Có "+a.length+" đèn.");i=0;dai=kq=1;add(4,"Đèn đầu tiên","Đoạn dài 1.");let prev=0;for(i=1;i<a.length;i++){let diff=a[i]%2!==a[i-1]%2;dai=diff?dai+1:1;let rec=dai>kq;if(rec)kq=dai;if(i<=5||i>=a.length-3){let skip=i-prev-1;add(rec?11:diff?7:9,skip?"Gộp "+(skip+1)+" đèn":"Xét đèn "+(i+1),(skip?"Đã xử lý đủ đèn "+(prev+2)+" đến "+(i+1)+". ":"")+(diff?"Hai đèn khác tính chẵn lẻ.":"Hai đèn cùng tính chẵn lẻ.")+" Đoạn hiện tại "+dai+"; kỷ lục "+kq+".");prev=i;}}i=a.length-1;add(12,"In dài nhất","Kết quả "+kq+".");return{output:String(kq),frames}},
 quiz:[quiz("Hai đèn 2 và 5 khác tính chẵn lẻ?","Có","2 chẵn, 5 lẻ."),quiz("Gặp cặp 7 và 3 phải đặt dai bằng?",1,"Cùng lẻ nên đoạn mới dài 1."),quiz("Đoạn dài nhất gồm bao nhiêu đèn?",4,"2,5,8,7.")],
 mistake:{wrong:"Chọn cả dãy con không liên tiếp.",why:"Bỏ đèn 3 có thể kéo dài giả, đề yêu cầu liên tiếp.",input:"6\n2 5 8 7 3 4",wrongOutput:"5"},
 challenge:test("8\n8 6 5 4 3 2 7 9","6","Đoạn 6,5,4,3,2,7."),
 tests:[test("6\n2 5 8 7 3 4","4","Ví dụ 1."),test("7\n1 3 4 7 2 9 6","6","Ví dụ 2."),test("2\n1 1","1","Cùng lẻ."),test("2\n2 3","2","Khác."),test("2\n4 8","1","Cùng chẵn."),test("5\n1 2 3 4 5","5","Toàn dãy."),test("5\n1 3 5 7 9","1","Mọi số lẻ."),test("5\n2 1 3 4 5","3","Đoạn cuối."),test("4\n1000000 999999 1000000 2","3","Giá trị sát trần."),test("8\n8 6 5 4 3 2 7 9","6","Đoạn giữa.")]
};
function marble(N,K,R,kq,caption){let s=bg("Ba hộp phân biệt · cấp bi tối thiểu",caption)+r(20,78,600,137,"#fff","#afd3db",15);["Đỏ","Vàng","Xanh"].forEach((name,j)=>{const x=37+j*199,col=["#f7d6d2","#ffe4aa","#c9eadb"][j];s+=r(x,103,170,75,col,"#a8c7ce",9)+t(x+85,127,name,15)+t(x+85,157,R===null?"—":K+" viên",20);if(R!==null)s+=t(x+85,193,"Đã cấp trước",11)});s+=r(20,225,293,75,"#e3eef5","#adcad9",12)+t(36,247,"BI TỰ DO",13,"#477683","start")+t(295,281,R??"—",23,"#2e7c83","end")+r(327,225,293,75,"#dff2e7","#a6d1b9",12)+t(341,247,"SỐ CÁCH",13,"#477c6a","start")+t(604,281,kq??"—",String(kq).length>9?20:26,"#1d796a","end");if(R!==null)s+=t(167,267,"1 + 2 + … + "+(R+1)+" cách",12);return s}
const DT026={
 metric:{key:"kq",label:"Số cách chia"},hook:"Cấp đủ K viên cho mỗi hộp trước, rồi đếm các cách phân bố số bi còn lại theo nhóm.",
 concept:[{title:"Ba hộp phân biệt",text:"Đổi số bi giữa hộp đỏ và xanh có thể sinh cách mới; bi giống nhau, không đếm hoán vị từng viên."},{title:"Định mức",text:"Cấp 3K viên trước. Còn R=N−3K≥0; mỗi cách chia R tương ứng đúng một cách chia ban đầu."},{title:"Nhóm theo hộp đỏ",text:"Nếu đỏ nhận thêm R viên thì còn 1 cách; nhận R−1 thì có 2 cách, … nhận 0 thì có R+1 cách. Hai hộp còn lại chia hết phần dư."}],
 strategy:[{title:"Cấp trước",formula:"R=N-3*K",text:"Chỉ đếm phần tự do."},{title:"Ghép cặp tổng",formula:"1+2+…+(R+1)",text:"Ghép đầu–cuối: (R+1) số hạng, mỗi cặp tổng R+2."},{title:"Chia đôi",formula:"kq=(R+1)*(R+2)//2",text:"Công thức dùng số nguyên; R=0 vẫn đúng 1 cách."}],
 python:`N, K = map(int, input().split())
R = N - 3 * K
kq = (R + 1) * (R + 2) // 2
print(kq)`,
 parse(raw){let a=exact(raw,1)[0];if(a.length!==2||a[1]>300000||a[0]>1000000||a[0]<3*a[1])throw Error("0≤K≤300000 và 3K≤N≤1000000.");return a},
 trace([N,K]){let R=null,kq=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N,K,R:R??"—",kq:kq??"—"},marble(N,K,R,kq,title)));add(1,"Đọc dữ liệu",N+" viên; mỗi hộp ít nhất "+K+".");R=N-3*K;add(2,"Cấp định mức","Cấp "+3*K+" viên, còn "+R+".");kq=(R+1)*(R+2)/2;add(3,"Đếm theo nhóm","Cộng từ 1 đến "+(R+1)+" được "+kq+".");add(4,"In đáp số","Tất cả "+kq+" cách.");return{output:String(kq),frames}},
 quiz:[quiz("Cấp trước bao nhiêu viên với K=1?",3,"Ba hộp, mỗi hộp một."),quiz("Còn lại bao nhiêu viên?",2,"5−3=2."),quiz("Số cách bằng?",6,"1+2+3=6.")],
 mistake:{wrong:"Dùng R=N-K.",why:"Cả ba hộp cần K, tổng 3K.",input:"5 1",wrongOutput:"15"},
 challenge:test("1000000 0","500001500001","Công thức với R=1000000."),
 tests:[test("5 1","6","Ví dụ 1."),test("9 2","10","Ví dụ 2."),test("0 0","1","Ba hộp trống."),test("3 1","1","Đủ định mức."),test("1 0","3","Chọn 1 hộp."),test("2 0","6","R=2."),test("3 0","10","R=3."),test("900000 300000","1","K lớn nhất, không dư."),test("1000000 0","500001500001","N lớn nhất."),test("1000000 300000","5000150001","R=100000."),test("10 3","3","Còn 1.")]
};
function groupsSvg(N,A,B,K,P,g,x,rem,caption){let s=bg("Xếp hàng · ba nhóm không trùng",caption)+r(20,78,600,164,"#fff","#a9cdd9",15),offset=0;g.forEach((group,j)=>{let y=87+j*48,c=["#ccead9","#dcebf8","#f9e5bd"][j];s+=t(35,y+15,["Bội "+A,"Bội "+B+" riêng","Còn lại"][j],12,"#4e7281","start");let marks=group.length<=6?group.map((v,i)=>[v,i]):[[group[0],0],[group[1],1],["…",-1],[group.at(-2),group.length-2],[group.at(-1),group.length-1]];if(x!==null&&K>offset&&K<=offset+group.length&& !marks.some(v=>v[1]===K-offset-1))marks[2]=[x,K-offset-1];marks.forEach(([v,i],h)=>{let px=158+h*69,active=i>=0&&offset+i+1===K&&x!==null;s+=`<g data-group="${j}" data-value="${v}" data-index="${i}">`+r(px,y,63,34,c,active?"#147f6a":"#b7d1d8",7)+t(px+31,y+22,v,16)+ "</g>"});s+=t(603,y+22,group.length+" số",13,"#4e7281","end");offset+=group.length;});return s+r(20,252,600,48,"#e0f2e7","#aed6bf",12)+t(36,279,"K="+K+" · số "+(x??"—")+" · ước "+P,15,"#3d746e","start")+t(604,282,rem===null?"—":"Dư "+rem,24,"#1a826f","end")}
const MP136={
 metric:{key:"x",label:"Số tại vị trí K"},hook:"Xếp mỗi số đúng một nhóm, ghép hàng theo thứ tự rồi kiểm tra số đứng ở vị trí K.",
 concept:[{title:"Ưu tiên A",text:"Mọi bội A thuộc nhóm đầu, kể cả số cũng là bội B."},{title:"Bội B riêng",text:"Nhóm hai chỉ gồm bội B không phải bội A. Nhóm cuối là các số không thuộc hai nhóm."},{title:"Vị trí và chia hết",text:"Hàng dài N; K tính từ 1, Python lấy hang[K−1]. Dư 0 khi chia P thì YES."}],
 strategy:[{title:"Ba danh sách",formula:"g1=[]; g2=[]; g3=[]",text:"Duyệt 1 tới N; append vào đúng nhóm bằng if/elif/else."},{title:"Ghép hàng",formula:"hang=g1+g2+g3",text:"Các nhóm đã tăng dần vì duyệt từ nhỏ đến lớn."},{title:"Kiểm tra",formula:"x=hang[K-1]; x%P==0",text:"Chọn đúng chỉ số rồi in YES hoặc NO."}],
 python:`N = int(input())
A = int(input())
B = int(input())
K = int(input())
P = int(input())
g1 = []
g2 = []
g3 = []
for i in range(1, N+1):
    if i % A == 0:
        g1.append(i)
    elif i % B == 0:
        g2.append(i)
    else:
        g3.append(i)
hang = g1 + g2 + g3
x = hang[K-1]
if x % P == 0:
    print("YES")
else:
    print("NO")`,
 parse(raw){let rows=exact(raw,5);if(rows.some(a=>a.length!==1))throw Error("Mỗi dòng đúng một số.");let [N,A,B,K,P]=rows.flat();if(N<1||N>5000||A<2||A>15||B<2||B>15||K<1||K>N||P<1||P>20)throw Error("Kiểm tra N,A,B,K,P theo giới hạn và K≤N.");return [N,A,B,K,P]},
 trace([N,A,B,K,P]){let g=[[],[],[]],x=null,rem=null,frames=[];const add=(line,title,detail,i)=>frames.push(frame(line,title,detail,{N,A,B,K,P,i:i??"—",so_nhom1:g[0].length,so_nhom2:g[1].length,so_nhom3:g[2].length,x:x??"—",du:rem??"—"},groupsSvg(N,A,B,K,P,g,x,rem,title)));add(5,"Đọc 5 dòng","Vị trí cần tìm "+K+".");add(8,"Tạo ba nhóm","Mỗi nhóm hiện rỗng.");let prev=0;for(let i=1;i<=N;i++){let j=i%A===0?0:i%B===0?1:2;g[j].push(i);if(i<=4||i>=N-2){let skip=i-prev-1;add([11,13,15][j],skip?"Gộp "+(skip+1)+" số":"Xếp số "+i,(skip?"Đã xếp đủ từ "+(prev+1)+" đến "+i+". ":"")+"Số cuối vào nhóm "+(j+1)+".",i);prev=i;}}let hang=g.flat();add(16,"Ghép hàng","Đủ "+N+" số, không trùng.",N);x=hang[K-1];add(17,"Lấy vị trí K","Số tại vị trí "+K+" là "+x+".",N);rem=x%P;let output=rem===0?"YES":"NO";add(rem===0?19:21,"In kết quả",x+" chia "+P+" dư "+rem+".",N);return {output,frames}},
 quiz:[quiz("Bội cả 2 và 3 là 6, vào nhóm nào?",1,"Ưu tiên bội A=2."),quiz("Vị trí 1 có số nào?",2,"Nhóm 1: 2,4,6."),quiz("Số 2 chia hết cho 2?","YES","Dư 0.")],
 mistake:{wrong:"Thêm bội B dù đã là bội A.",why:"Số 6 bị lặp; vị trí sau lệch.",input:"6\n2\n3\n5\n2",wrongOutput:"YES"},
 challenge:test("10\n2\n2\n6\n3","NO","Nhóm hai rỗng; vị trí 6 là 1."),
 tests:[test("6\n2\n3\n1\n2","YES","Ví dụ 1."),test("6\n2\n3\n5\n2","NO","Ví dụ 2."),test("1\n15\n15\n1\n1","YES","Chỉ có số 1."),test("1\n2\n3\n1\n2","NO","Dư 1."),test("6\n2\n3\n4\n3","YES","Số 3."),test("6\n2\n3\n6\n5","YES","Số 5."),test("10\n2\n2\n6\n3","NO","A=B."),test("6\n3\n2\n3\n2","YES","Nhóm 2 bắt đầu 2."),test("2\n15\n14\n2\n2","YES","Hai nhóm đầu rỗng."),test("5000\n2\n2\n5000\n1","YES","P=1 luôn đúng.")]
};
function squares(a,i,p,caption){let s=bg("Đường bao · bỏ cạnh chung",caption)+r(20,78,600,174,"#fff","#a9ceda",15);let start=i===null?0:Math.max(0,Math.min(i-2,a.length-6)),end=Math.min(a.length,start+6),b=a.slice(start,end),total=b.reduce((u,v)=>u+v,0),scale=Math.min(540/total,115/Math.max(...b)),x=50;const base=225;for(let j=start;j<end;j++){let len=a[j]*scale,y=base-len;let fill=j%2?"#bce5d5":"#c9e0f1";s+=`<g data-square="${j+1}" data-side="${a[j]}">`+r(x,y,len,len,fill,"#5a9ca9",0)+"</g>";if(len>=36)s+=t(x+len/2,y+Math.min(23,len/2),a[j],len>80?14:11);if(j===i&&j+1<end){let shared=Math.min(a[j],a[j+1])*scale;s+=path("M"+(x+len)+" "+base+" v-"+shared,"#d47a50",4);}x+=len;}s+=t(320,244,"Hình "+(start+1)+"–"+end+" / "+a.length+" · tỉ lệ theo cạnh",12);return s+r(20,265,600,36,"#def2e6","#a9d6be",10)+t(35,287,i===null?"Tổng chu vi riêng":"Đã trừ cạnh chung đến cặp "+(i+1),13,"#3d756d","start")+t(603,288,p??"—",22,"#167e69","end")}
const LH040={
 metric:{key:"cv",label:"Chu vi đang tính"},hook:"Cộng chu vi các hình vuông rồi bỏ hai bản sao của mỗi đoạn cạnh bị ghép kín.",
 concept:[{title:"Chu vi riêng",text:"Hình cạnh a có chu vi 4a; khi chưa ghép, cộng đủ các hình."},{title:"Cạnh chung",text:"Hai hình cùng đáy, ghép sát nhau nên chiều dài tiếp xúc là cạnh nhỏ hơn: min(a[i],a[i+1])."},{title:"Hai bản sao",text:"Đoạn chung từng nằm trên cả hai chu vi, nhưng khi ghép nằm trong hình nên trừ hai lần."}],
 strategy:[{title:"Cộng trước",formula:"cv=4*sum(a)",text:"Tổng chu vi rời."},{title:"Duyệt cặp kề",formula:"for i in range(N-1)",text:"Mỗi ranh giới đứng chỉ xuất hiện một lần."},{title:"Trừ phần chung",formula:"cv=cv-2*min(a[i],a[i+1])",text:"Sau tất cả cặp, cv là đường bao ngoài."}],
 python:`N = int(input())
a = list(map(int, input().split()))
cv = 4 * sum(a)
for i in range(N-1):
    chung = min(a[i], a[i+1])
    cv = cv - 2 * chung
print(cv)`,
 parse(raw){return listInput(raw,1)},
 trace(a){let i=null,cv=null,chung=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N:a.length,i:i??"—",chung:chung??"—",cv:cv??"—"},squares(a,i,cv,title)));add(2,"Đọc các cạnh","Có "+a.length+" hình.");cv=4*a.reduce((p,x)=>p+x,0);add(3,"Cộng chu vi riêng","Tổng ban đầu "+cv+".");let prev=-1;for(i=0;i<a.length-1;i++){chung=Math.min(a[i],a[i+1]);cv-=2*chung;if(i<4||i>=a.length-3){let skip=i-prev-1;add(6,skip?"Gộp "+(skip+1)+" cặp":"Ghép cặp "+(i+1),(skip?"Đã xử lý đủ cặp "+(prev+2)+" đến "+(i+1)+". ":"")+"Cặp cuối trừ "+2*chung+"; còn "+cv+".");prev=i;}}i=a.length>1?a.length-2:null;add(7,"In chu vi","Đường bao ngoài "+cv+".");return{output:String(cv),frames}},
 quiz:[quiz("Tổng chu vi riêng của 3 và 5?",32,"4×3+4×5."),quiz("Cạnh chung dài bao nhiêu?",3,"Cạnh nhỏ hơn."),quiz("Chu vi ngoài?",26,"32−2×3.")],
 mistake:{wrong:"Chỉ trừ một lần cạnh chung.",why:"Cạnh chung có mặt trong chu vi cả hai hình.",input:"2\n3 5",wrongOutput:"29"},
 challenge:test("4\n1 4 2 5","38","48−2×(1+2+2)=38."),
 tests:[test("2\n3 5","26","Ví dụ 1."),test("3\n4 2 4","32","Ví dụ 2."),test("1\n1","4","Một hình."),test("1\n1000000","4000000","Cạnh lớn."),test("2\n1 1","6","Hình chữ nhật 2×1."),test("3\n2 2 2","16","Hình chữ nhật 6×2."),test("3\n1 2 3","18","Tăng."),test("3\n3 2 1","18","Giảm."),test("3\n1 5 1","24","Đỉnh giữa."),test("4\n1 4 2 5","38","Thay đổi độ cao.")]
};
const lessons={DL078,DT026,MP136,LH040};if(typeof module==="object"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis)
