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
function relaySvg(rows,i,tong,gio,phut,giay,caption){let s=bg("Chạy tiếp sức · nối từng chặng",caption)+r(20,78,600,162,"#fff","#aaceda",15);let left=i===null?0:Math.max(0,Math.min(i-2,rows.length-6)),end=Math.min(rows.length,left+6);s+=path("M35 184 H605","#81a6b5",3);for(let j=left;j<end;j++){let x=34+(j-left)*95,[m,ss]=rows[j],sec=m*60+ss,done=i!==null&&j<=i;s+=`<g data-leg="${j+1}" data-sec="${sec}" data-done="${done?1:0}">`+t(x+42,101,"Chặng "+(j+1),12)+r(x,113,84,53,done?"#c6ead9":"#dfeaf1","#aacbd5",9)+t(x+42,136,m+"p "+ss+"s",16)+t(x+42,156,sec+" s",12)+r(x,181,84,5,done?"#43aa90":"#c1d5dd","none",2)+"</g>"}s+=t(320,218,"Hiện chặng "+(left+1)+"–"+end+" / "+rows.length,13);return s+r(20,252,294,48,"#dceef4","#aacecf",11)+t(35,281,"TỔNG GIÂY",13,"#507988","start")+t(298,285,tong??"—",23,"#238081","end")+r(327,252,293,48,"#dff2e8","#add2bc",11)+t(342,281,"GIỜ : PHÚT : GIÂY",12,"#48786d","start")+t(604,285,gio===null?"—":gio+":"+(phut??"—")+":"+(giay??"—"),22,"#1b7c6b","end")}
const TG008={
 metric:{key:"tong",label:"Tổng số giây"},hook:"Đổi từng chặng ra giây, cộng cả đội rồi quy đổi về giờ, phút, giây.",
 concept:[{title:"Cùng đơn vị",text:"1 phút=60 giây; m phút s giây tương ứng 60m+s giây."},{title:"Cộng dồn",text:"Mỗi chặng góp đúng một lần vào tổng số giây."},{title:"Đổi ngược",text:"1 giờ=3600 giây. Lấy giờ nguyên, phần dư đổi thành phút và giây; phút, giây đều 0..59."}],
 strategy:[{title:"Khởi tạo tổng",formula:"tong=0",text:"Đọc N dòng thời gian."},{title:"Cộng từng chặng",formula:"tong=tong+m*60+s",text:"Không cộng phút và giây như số thập phân."},{title:"Quy đổi",formula:"gio=tong//3600; phut=tong%3600//60; giay=tong%60",text:"In ba số nguyên một dòng."}],
 python:`N = int(input())
tong = 0
for i in range(N):
    m, s = map(int,input().split())
    tong = tong + m * 60 + s
gio = tong // 3600
phut = tong % 3600 // 60
giay = tong % 60
print(gio, phut, giay)`,
 parse(raw){let r=String(raw).trim().split(/\r?\n/).map(ints),h=r.shift();if(h.length!==1||h[0]<1||h[0]>10000||r.length!==h[0]||r.some(a=>a.length!==2||a.some(x=>x>59)))throw Error("N 1–10000; đúng N dòng, phút và giây từ 0–59.");return r},
 trace(rows){let i=null,tong=null,gio=null,phut=null,giay=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N:rows.length,i:i??"—",...(tong===null?{}:{tong}),...(gio===null?{}:{gio}),...(phut===null?{}:{phut}),...(giay===null?{}:{giay}),...(i===null?{}:{m:rows[i][0],s:rows[i][1]})},relaySvg(rows,i,tong,gio,phut,giay,title)));add(1,"Đọc N","Có "+rows.length+" chặng.");tong=0;add(2,"Khởi tạo","Chưa cộng chặng nào.");let prev=-1;for(i=0;i<rows.length;i++){let [m,s]=rows[i];tong+=m*60+s;if(i<4||i>=rows.length-3){let skip=i-prev-1;add(5,skip?"Gộp "+(skip+1)+" chặng":"Cộng chặng "+(i+1),(skip?"Đã cộng đầy đủ chặng "+(prev+2)+" đến "+(i+1)+". ":"")+"Chặng cuối "+(m*60+s)+" giây; tổng "+tong+".");prev=i;}}i=rows.length-1;gio=Math.floor(tong/3600);add(6,"Tính giờ","Số giờ nguyên "+gio+".");phut=Math.floor(tong%3600/60);add(7,"Tính phút dư","Phút dư "+phut+".");giay=tong%60;add(8,"Tính giây dư","Giây dư "+giay+".");add(9,"In kết quả","In ba số cách nhau một dấu cách.");return{output:gio+" "+phut+" "+giay,frames}},
 quiz:[quiz("12 phút 40 giây bằng bao nhiêu giây?",760,"12×60+40."),quiz("Tổng cả đội bao nhiêu giây?",3690,"760+1535+1395."),quiz("Có bao nhiêu phút dư sau giờ nguyên?",1,"3690−3600=90 giây, 1 phút 30 giây.")],
 mistake:{wrong:"Cộng phút và giây riêng rồi không đổi 60 giây thành 1 phút.",why:"Giây phải 0..59, phút phải 0..59.",input:"2\n15 50\n14 25",wrongOutput:"0 29 75"},
 challenge:test("3\n59 59\n59 59\n0 2","2 0 0","Hai chặng 3599 giây và 2 giây."),
 tests:[test("3\n12 40\n25 35\n23 15","1 1 30","Ví dụ 1."),test("2\n15 50\n14 25","0 30 15","Ví dụ 2."),test("1\n0 0","0 0 0","Không có thời gian."),test("1\n0 59","0 0 59","Giây max."),test("1\n59 59","0 59 59","Chặng dài nhất."),test("2\n59 59\n0 1","1 0 0","Đúng 1 giờ."),test("2\n0 30\n0 30","0 1 0","Đúng 1 phút."),test("3\n59 59\n59 59\n0 2","2 0 0","Đúng 2 giờ."),test("3\n1 20\n2 40\n0 1","0 4 1","Qua phút."),test("2\n59 0\n1 0","1 0 0","Đúng 60 phút.")]
};
function missingSvg(M,co,phase,v,dem,lo,hi,caption){let s=bg("Sổ thẻ · đánh dấu mã đã về",caption)+r(20,78,600,165,"#fff","#a9ceda",15);let pos=phase===2?v:phase===1?v:1,start=Math.max(1,Math.min((pos??1)-3,M-11)),end=Math.min(M,start+11);for(let j=start;j<=end;j++){let k=j-start,x=38+(k%6)*94,y=91+Math.floor(k/6)*67,done=co[j]===true,missing=phase===2&&j<=v&&!done;let col=done?"#bee8d8":missing?"#f8d7b7":"#e0ecf2";s+=`<g data-code="${j}" data-seen="${done?1:0}" data-missing="${missing?1:0}">`+r(x,y,85,54,col,v===j?"#238b7c":"#aecbd4",8)+t(x+42,y+23,j,19)+t(x+42,y+42,done?"Đã quét":missing?"Thiếu":"Chưa xét",11)+"</g>"}s+=t(320,232,"Hiện mã "+start+"–"+end+" / "+M,12);return s+r(20,255,600,45,"#deeff3","#b1d1dc",10)+t(35,282,"THIẾU "+(dem??"—")+" mã",15,"#467982","start")+t(603,282,"Nhỏ "+(lo??"—")+" · lớn "+(hi??"—"),17,"#217f73","end")}
const DL093={
 metric:{key:"dem",label:"Số mã thiếu đã đếm"},hook:"Đánh dấu từng mã đã quét một lần, sau đó quét bảng mã từ nhỏ đến lớn để đếm mã thiếu.",
 concept:[{title:"Quét lặp",text:"Một mã có thể xuất hiện nhiều lần; chỉ đánh dấu có mặt, không đếm một mã nhiều lần."},{title:"Bảng đánh dấu",text:"Mảng co có M+1 ô; ô 0 bỏ qua. co[x]=True nghĩa là mã x đã quét."},{title:"Mã thiếu",text:"Duyệt theo thứ tự 1..M. Mã thiếu đầu tiên nhỏ nhất, mã thiếu cuối lớn nhất; đề bảo đảm có ít nhất một."}],
 strategy:[{title:"Đánh dấu đã quét",formula:"co=[False]*(M+1); co[x]=True",text:"Đọc N mã và đặt True ở ô tương ứng."},{title:"Tìm mã thiếu",formula:"if co[v]==False: dem+=1",text:"Nếu dem vừa bằng 1 thì ghi lo=v; luôn cập nhật hi=v."},{title:"In hai dòng",formula:"print(dem); print(lo,hi)",text:"Dòng đầu số lượng thiếu, dòng hai min và max."}],
 python:`N, M = map(int,input().split())
a = list(map(int,input().split()))
co = [False] * (M + 1)
for x in a:
    co[x] = True
dem = 0
lo = 0
hi = 0
for v in range(1, M+1):
    if co[v] == False:
        dem = dem + 1
        if dem == 1:
            lo = v
        hi = v
print(dem)
print(lo, hi)`,
 parse(raw){let [h,a]=exact(raw,2);if(h.length!==2||h[0]<1||h[0]>100000||h[1]<2||h[1]>10000||a.length!==h[0]||a.some(x=>x<1||x>h[1])||new Set(a).size===h[1])throw Error("N 1–100000, M 2–10000; đúng N mã 1..M và còn ít nhất một mã thiếu.");return {a,M:h[1]}},
 trace({a,M}){let co=Array(M+1).fill(false),phase=0,v=null,dem=null,lo=null,hi=null,seen=0,frames=[],i=null;const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N:a.length,M,phase,i:i??"—",v:v??"—",da_danh_dau:seen,...(dem===null?{}:{dem,lo,hi})},missingSvg(M,co,phase,v,dem,lo===0?null:lo,hi===0?null:hi,title)));add(2,"Đọc mã","Có "+a.length+" lượt quét, M="+M+".");phase=1;add(3,"Tạo bảng dấu","Chưa có mã nào được đánh dấu.");let prev=-1;for(i=0;i<a.length;i++){v=a[i];if(!co[v])seen++;co[v]=true;if(i<3||i===a.length-1){let skip=i-prev-1;add(5,skip?"Gộp "+(skip+1)+" lượt quét":"Đánh dấu mã "+v,(skip?"Đã đọc đủ lượt "+(prev+2)+" đến "+(i+1)+". ":"")+"Đã thấy "+seen+" mã khác nhau.");prev=i;}}i=a.length-1;phase=2;v=0;dem=lo=hi=0;add(8,"Khởi tạo mã thiếu","Bắt đầu đếm từ mã 1.");prev=0;for(v=1;v<=M;v++){let miss=!co[v];if(miss){dem++;if(dem===1)lo=v;hi=v;}if(v<=4||v>=M-2){let skip=v-prev-1;add(miss?14:10,skip?"Gộp "+(skip+1)+" mã":"Kiểm mã "+v,(skip?"Đã kiểm đủ mã "+(prev+1)+" đến "+v+". ":"")+(miss?"Mã cuối thiếu.":"Mã cuối đã quét.")+" Thiếu "+dem+" mã.");prev=v;}}v=M;add(15,"In số mã thiếu","Dòng một "+dem+".");add(16,"In mã nhỏ/lớn","Dòng hai "+lo+" "+hi+".");return{output:dem+"\n"+lo+" "+hi,frames}},
 quiz:[quiz("Mã 3 quét hai lần thì tính là mấy mã đã có?",1,"Cùng một ô đánh dấu."),quiz("Có mấy mã thiếu từ 1 tới 8?",4,"2,4,6,7."),quiz("Mã thiếu lớn nhất?",7,"7 là cuối danh sách thiếu.")],
 mistake:{wrong:"Dùng M−N để đếm mã thiếu.",why:"N là lượt quét, có mã trùng. Ví dụ N=6, M=8 nhưng chỉ 4 mã khác nhau.",input:"6 8\n1 3 3 5 8 1",wrongOutput:"2\n2 7"},
 challenge:test("5 4\n2 2 2 2 2","3\n1 4","Chỉ có mã 2; thiếu 1,3,4."),
 tests:[test("6 8\n1 3 3 5 8 1","4\n2 7","Ví dụ 1."),test("4 5\n1 2 4 5","1\n3 3","Ví dụ 2."),test("1 2\n1","1\n2 2","Thiếu mã cuối."),test("1 2\n2","1\n1 1","Thiếu mã đầu."),test("5 4\n2 2 2 2 2","3\n1 4","Quét lặp."),test("3 4\n2 3 4","1\n1 1","Thiếu đầu."),test("3 4\n1 2 3","1\n4 4","Thiếu cuối."),test("2 5\n1 5","3\n2 4","Thiếu giữa."),test("1 10000\n10000","9999\n1 9999","M max."),test("4 6\n1 3 4 6","2\n2 5","Thiếu hai mã.")]
};
function numberSvg(M,S,x,sum,dem,caption){let s=bg("Vé số · tổng chữ số may mắn",caption)+r(20,78,600,157,"#fff","#aaceda",15);if(x!==null){let a=String(x),left=320-a.length*45;[...a].forEach((c,j)=>{let px=left+j*90;s+=`<g data-digit="${c}">`+r(px,102,76,70,"#e0ecf4","#b0cfda",9)+t(px+38,146,c,31)+"</g>"});s+=t(320,199,"Tổng chữ số = "+sum+" · mục tiêu "+S,16)+t(320,221,sum===S?"Vé đạt":"Vé không đạt",14,sum===S?"#1b806b":"#a56b42");}else s+=t(320,165,"Chờ duyệt vé có đúng "+M+" chữ số",18);return s+r(20,248,600,52,"#dff2e7","#acd3bf",11)+t(36,280,"ĐÃ ĐẾM VÉ ĐẠT",14,"#467a6e","start")+t(603,283,dem??"—",26,"#177e6b","end")}
const DT002={
 metric:{key:"dem",label:"Số vé đạt"},hook:"Duyệt mọi vé có đúng M chữ số; cộng chữ số từng vé rồi so với S.",
 concept:[{title:"Đúng M chữ số",text:"Số nhỏ nhất 10^(M−1), số lớn nhất 10^M−1. Không tính 05 là vé 2 chữ số."},{title:"Tổng chữ số",text:"Tách hàng đơn vị bằng %10, bỏ bằng //10. Cộng cho đến khi hết chữ số."},{title:"Đếm vé",text:"Một vé góp một lần nếu tổng chữ số bằng đúng S. M≤4 nên duyệt tối đa 9000 vé."}],
 strategy:[{title:"Khoảng duyệt",formula:"for x in range(10**(M-1),10**M)",text:"Đủ các số M chữ số, không bắt đầu bằng 0."},{title:"Tính tổng",formula:"t=x; tong=0; while t>0: tong+=t%10; t//=10",text:"Giữ x gốc để kiểm vé."},{title:"Tăng bộ đếm",formula:"if tong==S: dem+=1",text:"Sau vòng lặp in dem."}],
 python:`M, S = map(int,input().split())
dem = 0
for x in range(10**(M-1), 10**M):
    t = x
    tong = 0
    while t > 0:
        tong = tong + t % 10
        t = t // 10
    if tong == S:
        dem = dem + 1
print(dem)`,
 parse(raw){let a=exact(raw,1)[0];if(a.length!==2||a[0]<1||a[0]>4||a[1]<1||a[1]>36)throw Error("M 1–4, S 1–36.");return a},
 trace([M,S]){let x=null,tong=null,dem=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{M,S,x:x??"—",tong:tong??"—",...(dem===null?{}:{dem})},numberSvg(M,S,x,tong,dem,title)));add(1,"Đọc dữ liệu",M+" chữ số, tổng mục tiêu "+S+".");dem=0;add(2,"Khởi tạo","Chưa có vé đạt.");let first=10**(M-1),last=10**M-1,prev=first-1;for(x=first;x<=last;x++){let t=x;tong=0;while(t>0){tong+=t%10;t=Math.floor(t/10);}let ok=tong===S;if(ok)dem++;if(x<first+4||x>last-3||(ok&&dem===1)){let skip=x-prev-1;add(ok?10:9,skip?"Gộp "+(skip+1)+" vé":"Kiểm vé "+x,(skip?"Đã kiểm đủ vé "+(prev+1)+" đến "+x+". ":"")+"Vé cuối có tổng "+tong+(ok?", đạt.":", không đạt.")+" Đã đếm "+dem+".");prev=x;}}x=last;add(11,"In kết quả","Có "+dem+" vé đạt.");return{output:String(dem),frames}},
 quiz:[quiz("Số 05 có phải số có đúng 2 chữ số?","Không","Chữ số đầu khác 0."),quiz("Vé 14 có tổng chữ số?",5,"1+4=5."),quiz("Có bao nhiêu vé 2 chữ số tổng 5?",5,"14,23,32,41,50.")],
 mistake:{wrong:"Duyệt cả số 0 tới 99 khi M=2.",why:"Đếm nhầm số một chữ số 5.",input:"2 5",wrongOutput:"6"},
 challenge:test("4 36","1","Chỉ 9999 đạt."),
 tests:[test("2 5","5","Ví dụ 1."),test("3 2","3","Ví dụ 2."),test("1 1","1","Số 1."),test("1 9","1","Số 9."),test("1 10","0","Không thể."),test("2 1","1","10."),test("2 18","1","99."),test("2 19","0","Không thể."),test("3 1","1","100."),test("4 36","1","9999."),test("4 1","1","1000.")]
};
function queueSvg(a,round,swaps,changed,caption){let s=bg("Hàng căn-tin · đổi chỗ đồng thời",caption)+r(20,79,600,159,"#fff","#aaceda",15);let n=a.length;let marks=n<=8?Array.from({length:n},(_,j)=>j):[0,1,2,-1,n-3,n-2,n-1];marks.forEach((j,k)=>{let x=34+k*81;if(j<0){s+=t(x+34,161,"…",24);return;}let isB=a[j]==="B";s+=`<g data-pos="${j+1}" data-char="${a[j]}" data-changed="${changed.has(j)?1:0}"><circle cx="${x+34}" cy="116" r="13" fill="${isB?"#84b8df":"#e6ae88"}"/>`+r(x+12,132,44,57,isB?"#d7e9f6":"#f9e0cb",changed.has(j)?"#208679":"#aac5cd",12)+t(x+34,163,a[j],23)+t(x+34,209,j+1,12)+(changed.has(j)?t(x+34,187,"Đổi",10,"#20786c"):"")+"</g>"});s+=t(320,228,n>8?"Hiện đầu và cuối hàng · tổng "+n+" bạn":"Đầu hàng ở bên trái",12);return s+r(20,253,293,47,"#dcecf4","#afd0dc",11)+t(35,282,"GIÂY ĐÃ QUA",13,"#4d7988","start")+t(298,285,round??"—",24,"#217e82","end")+r(327,253,293,47,"#ddf2e7","#aad3bd",11)+t(342,282,"CẶP VỪA ĐỔI",13,"#48796c","start")+t(603,285,swaps??"—",24,"#167d6b","end")}
const MP033={
 metric:{key:"giay",label:"Số giây đã qua"},hook:"Mỗi giây chỉ đổi các cặp BG có sẵn đầu giây; không để một bạn đổi liên tiếp hai lần trong cùng giây.",
 concept:[{title:"Cặp BG",text:"B đứng ngay trước G thì nhường chỗ, thành GB. Các cặp BG ở đầu giây không chồng lấn."},{title:"Đồng thời",text:"Sau đổi cặp, nhảy qua cả hai vị trí. Cặp mới sinh do đổi chỗ chỉ được xử lý ở giây tiếp theo."},{title:"Lặp đúng T giây",text:"Nếu không có BG thì hàng không đổi, nhưng vẫn tính đủ T giây."}],
 strategy:[{title:"Dãy ký tự",formula:"a=list(input())",text:"Danh sách cho phép đổi vị trí hai ký tự."},{title:"Quét một giây",formula:"if a[i]=='B' and a[i+1]=='G': ...; i=i+2",text:"Đổi cặp và bỏ qua hai vị trí; nếu không đổi, tăng i một."},{title:"Lặp và ghép",formula:"for giay in range(1,T+1): ...; print(''.join(a))",text:"In đúng hàng cuối."}],
 python:`N, T = map(int,input().split())
a = list(input())
for giay in range(1,T+1):
    i = 0
    while i < N-1:
        if a[i] == "B" and a[i+1] == "G":
            a[i], a[i+1] = a[i+1], a[i]
            i = i + 2
        else:
            i = i + 1
print("".join(a))`,
 parse(raw){let rows=String(raw).replace(/\r?\n$/,"").split(/\r?\n/);if(rows.length!==2)throw Error("Cần đúng hai dòng.");let h=ints(rows[0]),S=rows[1];if(h.length!==2||h[0]<1||h[0]>200||h[1]<1||h[1]>200||S.length!==h[0]||!/^[BG]+$/.test(S))throw Error("N,T 1–200; đúng N chữ B/G in hoa.");return {N:h[0],T:h[1],S}},
 trace({N,T,S}){let a=[...S],giay=null,swaps=null,i=null,changed=new Set(),frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N,T,i:i??"—",...(giay===null?{}:{giay}),...(swaps===null?{}:{doi_cho:swaps}),hang:a.join("")},queueSvg(a,giay,swaps,changed,title)));add(2,"Đọc hàng","Có "+N+" bạn.");let prev=0;for(let sec=1;sec<=T;sec++){giay=sec;swaps=0;changed=new Set();i=0;while(i<N-1){if(a[i]==="B"&&a[i+1]==="G"){[a[i],a[i+1]]=[a[i+1],a[i]];changed.add(i);changed.add(i+1);swaps++;i+=2;}else i++;}if(sec<=5||sec>=T-3){let skip=sec-prev-1;add(5,skip?"Gộp "+(skip+1)+" giây":"Hết giây "+sec,(skip?"Đã mô phỏng đủ giây "+(prev+1)+" đến "+sec+". ":"")+"Giây cuối đổi đồng thời "+swaps+" cặp; mỗi bạn tối đa một lần.");prev=sec;}}add(11,"In hàng cuối","Đã đủ "+T+" giây.");return{output:a.join(""),frames}},
 quiz:[quiz("Ban đầu BGGBG có bao nhiêu cặp BG?",2,"Vị trí 1–2 và 4–5."),quiz("Một bạn được đổi tối đa mấy lần mỗi giây?",1,"Hai cặp đổi đồng thời, không cho đổi nối."),quiz("Sau giây 1 bạn đầu hàng là B hay G?","G","Cặp đầu BG chuyển thành GB.")],
 mistake:{wrong:"Sau đổi BG chỉ tăng i một vị trí.",why:"Bạn B vừa lùi có thể tiếp tục đổi ngay trong cùng giây.",input:"3 1\nBGG",wrongOutput:"GGB"},
 challenge:test("4 1\nBBGG","BGBG","Chỉ cặp giữa đổi trong giây thứ nhất."),
 tests:[test("5 1\nBGGBG","GBGGB","Ví dụ 1."),test("5 2\nBGGBG","GGBGB","Ví dụ 2."),test("1 1\nB","B","Một bạn."),test("1 200\nG","G","Một bạn, T max."),test("3 1\nBGG","GBG","Không đổi nối."),test("3 2\nBGG","GGB","Đủ hai giây."),test("4 1\nBBGG","BGBG","Chỉ một cặp."),test("4 2\nBBGG","GBGB","Hai cặp cùng lúc."),test("4 3\nBBGG","GGBB","Ổn định."),test("4 200\nGGBB","GGBB","Không cặp BG."),test("4 1\nBGBG","GBGB","Hai cặp đồng thời.")]
};
const lessons={TG008,DL093,DT002,MP033};if(typeof module==="object"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis)
