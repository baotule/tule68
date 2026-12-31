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
function clothSvg(a,L,i,x,q,du,co,thua,caption){let s=bg("Cắt vải · mỗi tấm độc lập",caption)+r(20,78,600,162,"#fff","#a9ced9",15);if(i!==null){let used=q*L,w=536,frac=used/x,cutWidth=w*frac,remWidth=w-cutWidth;s+=t(320,102,"Tấm "+(i+1)+" / "+a.length+" · dài "+x+" cm",15);s+=r(52,120,w,63,"#efd6ac","#aac8d5",6);if(used>0){s+=r(52,120,cutWidth,63,"#b5e3d4","#78b4a9",3);let marks=q<=9?q:0;for(let j=1;j<marks;j++)s+=path("M"+(52+cutWidth*j/marks)+" 120 v63","#6baa9e",1.6);}s+=t(320,143,"Cắt "+q+" lá cờ × "+L+" cm",17)+t(320,168,"Vải thừa "+du+" cm",15);s+=t(320,214,q>9?"Vùng xanh gộp "+q+" đoạn, không vẽ từng lá":"Xanh: phần cắt · vàng: phần thừa",13);}else s+=t(320,157,"Chờ cắt từng tấm vải, không nối tấm",18);return s+r(20,251,293,49,"#dceef4","#adcdda",11)+t(35,281,"TỔNG CỜ",13,"#4c7986","start")+t(298,285,co??"—",24,"#237e81","end")+r(327,251,293,49,"#f8e7c6","#d9c7a0",11)+t(342,281,"TỔNG VẢI THỪA (cm)",12,"#846e46","start")+t(604,285,thua??"—",23,"#99732c","end")}
const TT057={
 metric:{key:"tong_co",label:"Tổng số lá cờ"},hook:"Chia từng tấm vải cho L, lấy thương là số lá cờ và số dư là phần thừa; không nối mẩu vụn.",
 concept:[{title:"Cắt liền mảnh",text:"Mỗi lá cờ dùng đúng L cm của cùng một tấm. Phần thừa của hai tấm không được ghép lại."},{title:"Thương nguyên",text:"x//L là số lá cờ nhiều nhất cắt được từ tấm x cm."},{title:"Phần dư",text:"x%L là vải thừa của tấm đó. Cộng riêng số cờ và độ dài vải thừa."}],
 strategy:[{title:"Đọc danh sách",formula:"N,L=map(int,input().split())",text:"Đọc đúng N chiều dài."},{title:"Cộng từng tấm",formula:"tong_co+=x//L; tong_thua+=x%L",text:"Nếu x<L thì 0 cờ, thừa nguyên x. Nếu chia hết thì thừa 0."},{title:"In hai tổng",formula:"print(tong_co,tong_thua)",text:"Đơn vị vải thừa là cm."}],
 python:`N, L = map(int,input().split())
a = list(map(int,input().split()))
tong_co = 0
tong_thua = 0
for x in a:
    tong_co = tong_co + x // L
    tong_thua = tong_thua + x % L
print(tong_co, tong_thua)`,
 parse(raw){let [h,a]=exact(raw,2);if(h.length!==2||h[0]<1||h[0]>10000||h[1]<1||h[1]>10000||a.length!==h[0]||a.some(x=>x<1||x>100000))throw Error("N 1–10000, L 1–10000; đúng N độ dài 1–100000.");return {a,L:h[1]}},
 trace({a,L}){let i=null,x=null,q=null,du=null,co=null,thua=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N:a.length,L,i:i??"—",x:x??"—",...(q===null?{}:{so_co:q,du}),...(co===null?{}:{tong_co:co,tong_thua:thua})},clothSvg(a,L,i,x,q,du,co,thua,title)));add(2,"Đọc các tấm vải","Có "+a.length+" tấm, cần "+L+" cm mỗi cờ.");co=thua=0;add(4,"Khởi tạo","Chưa cắt cờ.");let prev=-1;for(i=0;i<a.length;i++){x=a[i];q=Math.floor(x/L);du=x%L;co+=q;thua+=du;if(i<4||i>=a.length-3){let skip=i-prev-1;add(7,skip?"Gộp "+(skip+1)+" tấm":"Cắt tấm "+(i+1),(skip?"Đã cắt đủ tấm "+(prev+2)+" đến "+(i+1)+". ":"")+"Tấm cuối cắt "+q+" cờ, thừa "+du+" cm.");prev=i;}}i=a.length-1;add(8,"In tổng","Có "+co+" cờ và "+thua+" cm vải thừa.");return{output:co+" "+thua,frames}},
 quiz:[quiz("75 cm cắt cờ 30 cm được mấy lá?",2,"75//30=2."),quiz("Tấm 25 cm cắt được mấy lá?",0,"25<30, không nối tấm."),quiz("Tổng số lá cờ mẫu?",7,"2+3+0+2.")],
 mistake:{wrong:"Gộp chiều dài tất cả tấm rồi chia L.",why:"Không được chắp nối các mẩu thừa.",input:"2 30\n20 20",wrongOutput:"1 10"},
 challenge:test("3 10000\n9999 10000 99999","10 19998","Từng tấm cắt 0,1,9; dư 9999,0,9999."),
 tests:[test("4 30\n75 100 25 60","7 50","Ví dụ 1."),test("3 45\n120 95 190","8 45","Ví dụ 2."),test("1 1\n1","1 0","Cận dưới."),test("1 2\n1","0 1","Không đủ."),test("2 30\n20 20","0 40","Không nối."),test("2 5\n10 15","5 0","Chia hết."),test("1 10000\n100000","10 0","Cận lớn."),test("1 1\n100000","100000 0","Nhiều cờ."),test("3 10000\n9999 10000 99999","10 19998","Biên dư lớn."),test("3 3\n1 2 3","1 3","Hai tấm chưa đủ.")]
};
function pairSvg(N,a,b,goodA,goodB,dem,caption){let s=bg("Cặp thẻ · hai số cùng thuận nghịch",caption)+r(20,78,600,158,"#fff","#aaceda",15);[[a,goodA],[b,goodB]].forEach(([x,g],j)=>{let px=47+j*303;s+=r(px,100,248,98,g===null?"#e1ecf3":g?"#c9ebdc":"#f7dabe","#a9c9d1",12)+t(px+124,127,j?"THẺ b":"THẺ a",13)+t(px+124,160,x??"—",29)+t(px+124,185,g===null?"Chưa xét":g?"Thuận nghịch":"Không thuận nghịch",12)});s+=t(320,222,"Tổng hai thẻ = "+N+" · a không lớn hơn b",13);return s+r(20,251,600,49,"#dff2e7","#acd4bf",11)+t(36,281,"SỐ CẶP ĐẠT",14,"#48786c","start")+t(604,285,dem??"—",27,"#197d6c","end")}
const SH130={
 metric:{key:"dem",label:"Số cặp thuận nghịch"},hook:"Giữ a≤b, lấy b=N−a; đếm cặp khi cả hai số đều đọc xuôi ngược giống nhau.",
 concept:[{title:"Số thuận nghịch",text:"11,121,7 đều thuận nghịch. Bài này cho phép chữ số kề giống nhau."},{title:"Tổng đúng N",text:"Chọn a thì b=N−a, không cần vòng lặp thứ hai."},{title:"Không đếm trùng",text:"a chạy 1..N//2, vậy a≤b. Cho phép a=b, mỗi cặp tính đúng một lần."}],
 strategy:[{title:"Chọn cặp",formula:"for a in range(1,N//2+1): b=N-a",text:"a,b đều dương."},{title:"Đổi thành xâu",formula:"sa=str(a); sb=str(b)",text:"So mỗi xâu với bản đảo [::-1]."},{title:"Đếm cả hai đạt",formula:"if sa==sa[::-1] and sb==sb[::-1]: dem+=1",text:"In số cặp."}],
 python:`N = int(input())
dem = 0
for a in range(1,N//2+1):
    b = N - a
    sa = str(a)
    sb = str(b)
    if sa == sa[::-1] and sb == sb[::-1]:
        dem = dem + 1
print(dem)`,
 parse(raw){let a=exact(raw,1)[0];if(a.length!==1||a[0]<1||a[0]>2000)throw Error("N từ 1 đến 2000.");return a[0]},
 trace(N){let a=null,b=null,ga=null,gb=null,dem=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N,a:a??"—",b:b??"—",...(dem===null?{}:{dem}),...(ga===null?{}:{thuan_a:ga?"YES":"NO",thuan_b:gb?"YES":"NO"})},pairSvg(N,a,b,ga,gb,dem,title)));add(1,"Đọc N","Tổng cần đạt "+N+".");dem=0;add(2,"Khởi tạo","Chưa đếm cặp nào.");let prev=0,limit=Math.floor(N/2);for(let x=1;x<=limit;x++){a=x;b=N-a;let sa=String(a),sb=String(b);ga=sa===[...sa].reverse().join("");gb=sb===[...sb].reverse().join("");let ok=ga&&gb;if(ok)dem++;if(a<=4||a>=limit-2||(ok&&dem===1)){let skip=a-prev-1;add(ok?8:7,skip?"Gộp "+(skip+1)+" cặp":"Xét cặp "+a+" + "+b,(skip?"Đã kiểm đủ a từ "+(prev+1)+" đến "+a+". ":"")+(ok?"Cặp cuối đạt.":"Cặp cuối không đạt.")+" Đã đếm "+dem+".");prev=a;}}add(9,"In kết quả","Có "+dem+" cặp.");return{output:String(dem),frames}},
 quiz:[quiz("Với N=2, a nhỏ nhất là?",1,"a phải dương."),quiz("b bằng bao nhiêu?",1,"2−1=1."),quiz("Đáp số có bao nhiêu cặp?",1,"(1,1) là cặp hợp lệ.")],
 mistake:{wrong:"Không cho phép a=b.",why:"Đề ghi a≤b nên (1,1) hợp lệ.",input:"2",wrongOutput:"0"},
 challenge:test("22","1","Cặp (11,11) hợp lệ."),
 tests:[test("2","1","Ví dụ 1."),test("4","2","Ví dụ 2."),test("1","0","Không có hai số dương."),test("3","1","(1,2)."),test("5","2","(1,4),(2,3)."),test("10","5","Mọi số 1..9."),test("11","4","Cặp 2+9 tới 5+6."),test("12","5","Có (1,11), các cặp một chữ số."),test("22","1","(11,11)."),test("2000","2","Cận max.")]
};
function runSvg(S,i,c,n,groups,caption){let z=bg("Mã vạch · gộp đoạn liên tiếp",caption)+r(20,79,600,113,"#fff","#aaceda",15);let done=groups.reduce((sum,p)=>sum+p[1],0),left=320-S.length*38;[...S].forEach((d,j)=>{let px=left+j*76,closed=j<done,active=i!==null&&j>=done&&j<=i;z+=`<g data-pos="${j}" data-digit="${d}" data-closed="${closed?1:0}" data-active="${active?1:0}">`+r(px,99,66,60,closed?"#bfe8d8":active?"#f8deac":"#dfeaf2","#aacbd5",8)+t(px+33,136,d,27)+t(px+33,153,closed?"Đã chốt":active?"Đang gom":"Chờ",10)+"</g>"});z+=t(320,182,(done===S.length?"Đoạn cuối vừa chốt: ":"Đoạn mở: ")+(c??"—")+" × "+(n??"—"),14);z+=r(20,205,600,95,"#e0f2e7","#abd4bf",12)+t(36,226,"ĐÃ CHỐT "+groups.length+" ĐOẠN",13,"#48776d","start");groups.forEach(([d,len],j)=>{let x=35+j*81;z+=`<g data-run="${j}" data-digit="${d}" data-length="${len}">`+r(x,239,72,43,"#fff","#aacfc0",7)+t(x+36,266,d+" × "+len,16)+"</g>"});return z}
const CS093={
 metric:{key:"so_doan",label:"Số đoạn đã chốt"},hook:"Gom các chữ số giống nhau đứng liền nhau, không gộp hai đoạn bị ngăn bởi chữ số khác.",
 concept:[{title:"Đoạn tối đại",text:"Mỗi đoạn gồm các chữ số giống nhau liên tiếp. Khi gặp chữ số khác, đoạn cũ kết thúc."},{title:"Đoạn đang mở",text:"Lưu chữ số c và độ dài n. Nếu gặp lại c sát bên thì tăng n; nếu khác thì chốt đoạn."},{title:"Đoạn cuối",text:"Sau hết xâu vẫn phải chốt đoạn đang mở. Dòng đầu in số đoạn, rồi mỗi cặp một dòng."}],
 strategy:[{title:"Mở đoạn đầu",formula:"c=s[0]; n=1; ds=[]",text:"N≥10 nên có ít nhất hai chữ số."},{title:"Duyệt phần sau",formula:"if s[i]==c: n+=1",text:"Nếu khác, thêm (c,n) vào ds rồi mở đoạn mới."},{title:"Chốt và in",formula:"ds.append((c,n)); print(len(ds))",text:"Duyệt ds, print(digit,count) riêng từng dòng."}],
 python:`s = str(int(input()))
ds = []
c = s[0]
n = 1
for i in range(1,len(s)):
    if s[i] == c:
        n = n + 1
    else:
        ds.append((c,n))
        c = s[i]
        n = 1
ds.append((c,n))
print(len(ds))
for d, cnt in ds:
    print(d, cnt)`,
 parse(raw){let a=exact(raw,1)[0];if(a.length!==1||a[0]<10||a[0]>1000000)throw Error("N từ 10 đến 1000000.");return String(a[0])},
 trace(S){let i=null,c=null,n=null,ds=[],frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{S,i:i??"—",c:c??"—",n:n??"—",so_doan:ds.length},runSvg(S,i,c,n,ds,title)));add(1,"Đọc số","Xâu chữ số "+S+".");i=0;c=S[0];n=1;add(4,"Mở đoạn đầu","Chữ số "+c+", độ dài 1.");for(i=1;i<S.length;i++){if(S[i]===c){n++;add(7,"Kéo dài đoạn","Gặp "+c+" kề nhau; độ dài "+n+".");}else{ds.push([c,n]);c=S[i];n=1;add(11,"Chốt rồi mở đoạn","Chốt đoạn cũ, mở đoạn "+c+" dài 1.");}}i=S.length-1;ds.push([c,n]);add(12,"Chốt đoạn cuối","Đã đủ "+ds.length+" đoạn.");add(13,"In số đoạn","Dòng đầu "+ds.length+".");add(15,"In các đoạn","Mỗi đoạn một dòng theo thứ tự.");return{output:ds.length+"\n"+ds.map(([d,cnt])=>d+" "+cnt).join("\n"),frames}},
 quiz:[quiz("2251 có mấy đoạn tối đại?",3,"22,5,1."),quiz("Đoạn 22 dài bao nhiêu?",2,"Hai chữ số 2 liền nhau."),quiz("Đoạn cuối dài bao nhiêu?",1,"Chữ số 1 riêng.")],
 mistake:{wrong:"Chỉ chốt đoạn khi gặp chữ số đổi, quên đoạn cuối.",why:"Đoạn cuối vẫn cần in.",input:"2251",wrongOutput:"2\n2 2\n5 1"},
 challenge:test("1000000","2\n1 1\n0 6","Một chữ 1, sáu chữ 0."),
 tests:[test("2251","3\n2 2\n5 1\n1 1","Ví dụ 1."),test("7777","1\n7 4","Ví dụ 2."),test("10","2\n1 1\n0 1","Hai chữ khác."),test("11","1\n1 2","Hai chữ giống."),test("101","3\n1 1\n0 1\n1 1","Không gom 1 cách nhau."),test("1001","3\n1 1\n0 2\n1 1","Đoạn 0."),test("12345","5\n1 1\n2 1\n3 1\n4 1\n5 1","Mỗi chữ một đoạn."),test("999999","1\n9 6","Một đoạn dài."),test("1000000","2\n1 1\n0 6","Cận max."),test("122233","3\n1 1\n2 3\n3 2","Ba đoạn.")]
};
function ringsSvg(X,k,prev,end,pos,caption){let s=bg("Vòng vuông · các khoảng số liên tiếp",caption)+r(20,78,270,222,"#fff","#a9cdd9",15);if(k!==null){let shown=Math.min(k,4);for(let j=shown;j>=1;j--){let d=(2*j-1)*26,px=155-d/2,y=174-d/2;s+=`<rect data-ring="${j}" x="${px}" y="${y}" width="${d}" height="${d}" rx="2" fill="${j===shown?"#afdccc":"#dcebf3"}" stroke="#85b5be" stroke-width="1.8"/>`;if(j===1)s+=t(155,180,"1",13);}s+=t(155,285,k>4?"Minh họa 4 vòng trong "+k:"Hiện "+k+" vòng",12);}else s+=t(155,175,"Chưa xác định",15);s+=r(304,78,316,222,"#e3f2e8","#aed4bf",15)+t(462,104,"ĐANG XÉT VÒNG "+(k??"—"),14)+t(462,132,"X = "+X,25,"#1b7f6d")+t(320,161,"Mốc đầu",13,"#50766c","start")+t(602,161,prev===null?"—":prev+1,19,"#27796d","end")+t(320,190,"Mốc cuối",13,"#50766c","start")+t(602,190,end??"—",19,"#27796d","end")+t(320,219,"Vị trí trong vòng",13,"#50766c","start")+t(602,219,pos??"—",23,"#197d6b","end")+t(462,249,"Theo thứ tự số tăng",13)+t(462,270,"Không quy định góc hay hướng quay",11);return s}
const DS022={
 metric:{key:"vong",label:"Vòng đang xét"},hook:"Tìm vòng có mốc cuối không nhỏ hơn X, rồi lấy X trừ mốc cuối vòng trước.",
 concept:[{title:"Vòng vuông",text:"Vòng 1 có 1 ô; vòng 2 kết thúc 9, vòng 3 kết thúc 25. Sau vòng k là hình vuông cạnh 2k−1."},{title:"Mốc cuối",text:"Mốc cuối vòng k bằng (2k−1)^2, tăng dần."},{title:"Vị trí theo thứ tự số",text:"Vị trí đếm từ 1 trong vòng, không phải tọa độ hàng/cột. Đề không quy định góc bắt đầu hay chiều quay; hình chỉ minh họa vành vuông."}],
 strategy:[{title:"Bắt đầu vòng 1",formula:"vong=1",text:"Tăng tới khi mốc cuối ≥X."},{title:"Tìm vòng",formula:"while (2*vong-1)**2<X: vong+=1",text:"Vòng trước chưa chứa X."},{title:"Tính vị trí",formula:"vi_tri=X-(2*vong-3)**2",text:"Riêng vòng 1 thì vi_tri=1. In vòng và vị trí."}],
 python:`X = int(input())
vong = 1
while (2*vong-1)**2 < X:
    vong = vong + 1
if vong == 1:
    vi_tri = 1
else:
    vi_tri = X - (2*vong-3)**2
print(vong, vi_tri)`,
 parse(raw){let a=exact(raw,1)[0];if(a.length!==1||a[0]<1||a[0]>1000000)throw Error("X từ 1 tới 1000000.");return a[0]},
 trace(X){let k=null,pos=null,frames=[];const add=(line,title,detail)=>{let prev=k===null?null:k===1?0:(2*k-3)**2,end=k===null?null:(2*k-1)**2;frames.push(frame(line,title,detail,{X,...(k===null?{}:{vong:k,cuoi_truoc:prev,cuoi:end}),...(pos===null?{}:{vi_tri:pos})},ringsSvg(X,k,prev,end,pos,title)))};add(1,"Đọc số X","Cần tìm ô số "+X+".");k=1;add(2,"Bắt đầu vòng 1","Mốc cuối là 1.");let prev=1;while((2*k-1)**2<X){k++;if(k<=4||(2*k-1)**2>=X){let skip=k-prev-1;add(4,skip?"Gộp "+(skip+1)+" vòng":"Xét vòng "+k,(skip?"Đã kiểm đủ vòng "+(prev+1)+" đến "+k+". ":"")+"Mốc cuối "+(2*k-1)**2+".");prev=k;}}pos=k===1?1:X-(2*k-3)**2;add(k===1?6:8,"Tính vị trí","Vị trí "+pos+" tính từ đầu vòng.");add(9,"In kết quả","Vòng "+k+", vị trí "+pos+".");return{output:k+" "+pos,frames}},
 quiz:[quiz("Vòng 2 kết thúc ở số nào?",9,"(2×2−1)^2=9."),quiz("X=14 thuộc vòng mấy?",3,"9<14≤25."),quiz("Vị trí trong vòng 3?",5,"14−9=5.")],
 mistake:{wrong:"Lấy X trừ mốc đầu vòng.",why:"Vị trí đếm từ 1, phải trừ mốc cuối vòng trước.",input:"14",wrongOutput:"3 4"},
 challenge:test("1000000","501 1999","Vòng 500 kết thúc 998001, vòng 501 kết thúc 1002001."),
 tests:[test("14","3 5","Ví dụ 1."),test("7","2 6","Ví dụ 2."),test("1","1 1","Ô tâm."),test("2","2 1","Đầu vòng 2."),test("9","2 8","Cuối vòng 2."),test("10","3 1","Đầu vòng 3."),test("25","3 16","Cuối vòng 3."),test("26","4 1","Đầu vòng 4."),test("998001","500 3992","Cuối vòng 500."),test("998002","501 1","Đầu vòng 501."),test("1000000","501 1999","Cận X.")]
};
const lessons={TT057,SH130,CS093,DS022};if(typeof module==="object"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis)
