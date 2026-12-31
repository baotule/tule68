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
const ABC="abcdefghijklmnopqrstuvwxyz";
function alphabetSvg(co,i,S,caption){let s=bg("Bảng chữ cái · tìm chữ chưa có",caption)+r(20,79,600,162,"#fff","#a9ced9",15);for(let j=0;j<26;j++){let x=31+j%13*45,y=103+Math.floor(j/13)*62,yes=co[j];s+=`<g data-letter="${ABC[j]}" data-seen="${yes?1:0}">`+r(x,y,40,52,yes?"#bde8d8":"#f7dfbc","#aacbd5",7)+t(x+20,y+25,ABC[j],22)+t(x+20,y+44,yes?"Có":"—",11)+"</g>"}s+=t(320,231,i===null?"Chưa đọc":"Ký tự "+(i+1)+" / "+S.length,13);return s+r(20,252,600,48,"#dff2e7","#acd3bf",11)+t(35,281,"ĐÃ CÓ "+co.filter(Boolean).length+" / 26 CHỮ",14,"#47796c","start")+t(604,285,"Thiếu "+(26-co.filter(Boolean).length),23,"#177d6b","end")}
const XK107={
 metric:{key:"da_co",label:"Số chữ cái đã có"},hook:"Đánh dấu từng chữ xuất hiện, rồi quét bảng chữ cái a–z để liệt kê các chữ còn thiếu.",
 concept:[{title:"Pangram",text:"Có đủ 26 chữ cái, mỗi chữ xuất hiện ít nhất một lần."},{title:"Bảng đánh dấu",text:"Mỗi chữ có một ô; gặp lại chỉ bật True, không đếm thêm."},{title:"Thứ tự thiếu",text:"Quét ô a tới z, gom chữ chưa có. Nếu không thiếu chữ nào, in đúng DU 26."}],
 strategy:[{title:"Khởi tạo",formula:"co=[False]*26",text:"26 ô ban đầu đều chưa có."},{title:"Đánh dấu",formula:"co[ord(ch)-ord('a')]=True",text:"Tính chỉ số a=0…z=25."},{title:"Gom chữ thiếu",formula:"for i in range(26): if not co[i]: thieu.append(chr(97+i))",text:"Nếu thieu rỗng in DU 26, không phải xâu rỗng."}],
 python:`S = input()
co = [False] * 26
for ch in S:
    co[ord(ch)-ord("a")] = True
thieu = []
for i in range(26):
    if co[i] == False:
        thieu.append(chr(ord("a")+i))
if len(thieu) == 0:
    print("DU 26")
else:
    print("".join(thieu))`,
 parse(raw){let S=String(raw).replace(/\r?\n$/,"");if(S.length<1||S.length>100000||/[^a-z]/.test(S))throw Error("Xâu dài 1–100000, chỉ chữ thường a–z.");return S},
 trace(S){let co=Array(26).fill(false),i=null,thieu=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N:S.length,i:i??"—",da_co:co.filter(Boolean).length,...(thieu===null?{}:{thieu:thieu.join("")||"—"})},alphabetSvg(co,i,S,title)));add(1,"Đọc xâu","Có "+S.length+" ký tự.");add(2,"Tạo bảng dấu","26 ô chưa bật.");let prev=-1;for(i=0;i<S.length;i++){let j=S.charCodeAt(i)-97,already=co[j];co[j]=true;if(i<5||i>=S.length-3){let skip=i-prev-1;add(4,skip?"Gộp "+(skip+1)+" ký tự":"Đánh dấu chữ "+S[i],(skip?"Đã quét đủ vị trí "+(prev+2)+" đến "+(i+1)+". ":"")+(already?"Chữ cuối đã có.":"Bật ô chữ "+S[i]+".")+" Tổng chữ có "+co.filter(Boolean).length+".");prev=i;}}i=S.length-1;thieu=[...ABC].filter((_,j)=>!co[j]);add(8,"Gom chữ còn thiếu","Quét đủ a–z; thiếu "+thieu.length+" chữ.");let output=thieu.length?thieu.join(""):"DU 26";add(thieu.length?12:10,"In kết quả",thieu.length?"In các chữ thiếu theo thứ tự.":"Đã đủ 26 chữ.");return{output,frames}},
 quiz:[quiz("Mẫu a tới y đã có bao nhiêu chữ khác nhau?",25,"Có đủ a–y."),quiz("Bảng alphabet có bao nhiêu chữ?",26,"a tới z."),quiz("Còn thiếu bao nhiêu chữ?",1,"Chỉ z.")],
 mistake:{wrong:"Nếu đủ chữ, in xâu rỗng.",why:"Đề quy định phải in DU 26.",input:"abcdefghijklmnopqrstuvwxyz",wrongOutput:""},
 challenge:test("zyxwvutsrqponmlkjihgfedcba","DU 26","Đủ chữ dù thứ tự ngược."),
 tests:[test("abcdefghijklmnopqrstuvwxy","z","Ví dụ 1."),test("thequickbrownfoxjumpsoverthelazydog","DU 26","Ví dụ 2."),test("a","bcdefghijklmnopqrstuvwxyz","Chỉ a."),test("z","abcdefghijklmnopqrstuvwxy","Chỉ z."),test("aaa","bcdefghijklmnopqrstuvwxyz","Lặp không tăng loại chữ."),test("ace","bdfghijklmnopqrstuvwxyz","Thiếu theo thứ tự."),test("abcdefghijklmnopqrstuvwxyz","DU 26","Đủ."),test("zyxwvutsrqponmlkjihgfedcba","DU 26","Đảo thứ tự."),test("b".repeat(100000),"acdefghijklmnopqrstuvwxyz","Cận |S|."),test("abcabc","defghijklmnopqrstuvwxyz","Ba chữ khác nhau.")]
};
const leap=y=>y%400===0||y%4===0&&y%100!==0,days=(m,y)=>[31,leap(y)?29:28,31,30,31,30,31,31,30,31,30,31][m-1];
function dateSvg(D,M,Y,max,ok,caption){let s=bg("Phiếu lịch · kiểm tháng và ngày",caption)+r(20,79,600,159,"#fff","#aaceda",15);[[D,"NGÀY"],[M,"THÁNG"],[Y,"NĂM"]].forEach(([v,label],j)=>{let x=38+j*194;s+=r(x,102,180,98,j===1&&M>12?"#f7d9bb":"#dcebf3","#aacbd5",11)+t(x+90,128,label,13)+t(x+90,171,v,30);});s+=t(320,222,M>12?"Tháng ngoài 1–12":max===null?"Chờ xác định số ngày":("Tháng "+M+" có "+max+" ngày"),15);return s+r(20,250,600,50,"#dff2e7","#acd3bf",11)+t(35,280,"NĂM "+(leap(Y)?"NHUẬN":"THƯỜNG"),14,"#47796c","start")+t(604,285,ok===null?"—":ok?"HỢP LỆ":"KHÔNG HỢP LỆ",20,ok===false?"#a46c40":"#187d6b","end")}
const TG015={
 metric:{key:"max_d",label:"Số ngày tối đa của tháng"},hook:"Kiểm tra tháng trước, tính số ngày đúng theo năm nhuận, rồi xem ngày D có nằm trong tháng.",
 concept:[{title:"Miền đề khác lịch hợp lệ",text:"D và M từ 1 đến 100 là đầu vào cho phép. Tháng 13 hoặc ngày 31 tháng 4 cần cho NO, không từ chối dữ liệu."},{title:"Tháng đúng",text:"Chỉ 1..12. Tháng 1,3,5,7,8,10,12 có 31 ngày; tháng 4,6,9,11 có 30."},{title:"Năm nhuận",text:"Chia hết 400, hoặc chia hết 4 nhưng không chia hết 100 thì tháng 2 có 29 ngày; ngược lại 28."}],
 strategy:[{title:"Khởi tạo",formula:"ok=False",text:"Kiểm tháng 1≤M≤12 trước."},{title:"Tính số ngày",formula:"max_d=ngay[M-1]",text:"Bảng ngày tháng, tháng 2 đổi 29 nếu nhuận."},{title:"Kiểm ngày",formula:"ok=D<=max_d",text:"D≥1 theo miền đề. In YES nếu đúng, NO nếu sai."}],
 python:`D, M, Y = map(int,input().split())
ok = False
max_d = 0
if 1 <= M <= 12:
    ngay = [31,28,31,30,31,30,31,31,30,31,30,31]
    if Y % 400 == 0 or (Y % 4 == 0 and Y % 100 != 0):
        ngay[1] = 29
    max_d = ngay[M-1]
    if D <= max_d:
        ok = True
if ok:
    print("YES")
else:
    print("NO")`,
 parse(raw){let a=exact(raw,1)[0];if(a.length!==3||a[0]<1||a[0]>100||a[1]<1||a[1]>100||a[2]<1||a[2]>100000)throw Error("D,M 1–100; Y 1–100000.");return a},
 trace([D,M,Y]){let max=null,ok=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{D,M,Y,...(max===null?{}:{max_d:max}),...(ok===null?{}:{hop_le:ok?"YES":"NO"})},dateSvg(D,M,Y,max,ok,title)));add(1,"Đọc phiếu","Ngày "+D+", tháng "+M+", năm "+Y+".");max=0;ok=false;add(3,"Khởi tạo","Chưa xác định ngày hợp lệ.");if(M<=12){max=days(M,Y);add(8,"Tính số ngày tối đa","Tháng "+M+" có "+max+" ngày.");ok=D<=max;add(ok?10:9,"Kiểm ngày",ok?"Ngày nằm trong tháng.":"Ngày vượt số ngày của tháng.");}else add(4,"Tháng không hợp lệ","Tháng "+M+" ngoài đoạn 1–12.");add(ok?12:14,"In kết quả","In "+(ok?"YES":"NO")+".");return{output:ok?"YES":"NO",frames}},
 quiz:[quiz("2024 có chia hết cho 4?","Có","2024/4=506."),quiz("Tháng 2 năm nhuận có?",29,"29 ngày."),quiz("Ngày 29/2/2024 hợp lệ?","Có","29 không vượt số ngày tháng.")],
 mistake:{wrong:"Mọi năm chia hết 4 đều nhuận.",why:"Năm chia hết 100 phải chia hết 400 mới nhuận.",input:"29 2 1900",wrongOutput:"YES"},
 challenge:test("100 100 100000","NO","Trong miền đầu vào nhưng tháng ngoài 1–12."),
 tests:[test("29 2 2024","YES","Ví dụ 1."),test("31 4 2025","NO","Ví dụ 2."),test("29 2 1900","NO","Thế kỷ thường."),test("29 2 2000","YES","Thế kỷ nhuận."),test("29 2 100000","YES","Năm max chia hết 400."),test("1 13 2024","NO","Tháng sai."),test("100 100 100000","NO","Trong miền, sai lịch."),test("1 1 1","YES","Cận dưới."),test("31 12 9999","YES","Tháng 31 ngày."),test("30 2 2024","NO","Quá ngày.")]
};
function medianSvg(a,b,i,dem,mid,caption){let s=bg("Cân giấy · sắp xếp và tìm giữa",caption)+r(20,79,600,157,"#fff","#aaceda",15);let row=b??a,n=row.length,center=Math.floor(n/2),focus=i===null?center:i,start=Math.max(0,Math.min(focus-3,n-8)),end=Math.min(n,start+8);for(let j=start;j<end;j++){let x=35+(j-start)*71,isMid=b!==null&&(j===center||n%2===0&&j===center-1),seen=i!==null&&j<=i;s+=`<g data-pos="${j}" data-val="${row[j]}" data-mid="${isMid?1:0}">`+t(x+32,102,j+1,12)+r(x,114,64,61,isMid?"#a9dfca":seen?"#cce9db":"#dcebf3","#aacbd5",8)+t(x+32,147,row[j],String(row[j]).length>8?10:String(row[j]).length>5?13:20)+t(x+32,167,isMid?"Giữa":"",11)+"</g>"}s+=t(320,217,(b?"Dãy tăng dần":"Dãy ban đầu")+" · hiện vị trí "+(start+1)+"–"+end+" / "+n,13);return s+r(20,251,293,49,"#dff2e7","#acd3bf",11)+t(35,280,"GIÁ TRỊ PHÂN BIỆT",13,"#48796c","start")+t(298,285,dem??"—",25,"#177d6b","end")+r(327,251,293,49,"#dceef4","#aacdda",11)+t(342,280,"TRUNG VỊ",13,"#487989","start")+t(604,285,mid??"—",23,"#267e82","end")}
const DL020={
 metric:{key:"dem",label:"Số giá trị phân biệt"},hook:"Sắp xếp dãy, đếm lần đổi giá trị giữa các phần tử kề nhau, rồi lấy phần tử giữa hoặc trung bình nguyên hai phần tử giữa.",
 concept:[{title:"Phân biệt",text:"Sau khi sắp xếp, mọi giá trị trùng nằm kề nhau; mỗi khi giá trị đổi thì thêm một loại."},{title:"Trung vị lẻ",text:"Nếu N lẻ, vị trí giữa trong Python là N//2."},{title:"Trung vị chẵn",text:"Nếu N chẵn, lấy hai phần tử ở N//2−1 và N//2. Dùng //2 để lấy phần nguyên trung bình."}],
 strategy:[{title:"Sắp xếp",formula:"b=sorted(a)",text:"Giữ dãy đầy đủ, không bỏ phần tử lặp."},{title:"Đếm phân biệt",formula:"dem=1; if b[i]!=b[i-1]: dem+=1",text:"N≥1 nên có ít nhất một loại."},{title:"Tính trung vị",formula:"if N%2==1: mid=b[N//2]",text:"Nếu chẵn, mid=(b[N//2−1]+b[N//2])//2. In hai dòng."}],
 python:`N = int(input())
a = list(map(int,input().split()))
b = sorted(a)
dem = 1
for i in range(1,N):
    if b[i] != b[i-1]:
        dem = dem + 1
if N % 2 == 1:
    mid = b[N//2]
else:
    mid = (b[N//2-1] + b[N//2]) // 2
print(dem)
print(mid)`,
 parse(raw){let [h,a]=exact(raw,2);if(h.length!==1||h[0]<1||h[0]>100000||a.length!==h[0]||a.some(x=>x>1000000000))throw Error("N 1–100000; đúng N số tự nhiên 0–1000000000.");return a},
 trace(a){let b=null,i=null,dem=null,mid=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N:a.length,i:i??"—",...(dem===null?{}:{dem}),...(mid===null?{}:{mid})},medianSvg(a,b,i,dem,mid,title)));add(2,"Đọc dãy","Có "+a.length+" số.");b=a.slice().sort((u,v)=>u-v);add(3,"Sắp xếp tăng","Giữ nguyên số lượng và cả giá trị lặp.");i=0;dem=1;add(4,"Đếm loại đầu","Giá trị đầu tạo một loại.");let prev=0;for(i=1;i<b.length;i++){let diff=b[i]!==b[i-1];if(diff)dem++;if(i<=4||i>=b.length-3){let skip=i-prev-1;add(diff?7:6,skip?"Gộp "+(skip+1)+" phần tử":"Xét vị trí "+(i+1),(skip?"Đã xét đủ "+(skip+1)+" phần tử. ":"")+(diff?"Giá trị cuối khác phần trước.":"Giá trị cuối trùng phần trước.")+" Có "+dem+" loại.");prev=i;}}i=b.length-1;let c=Math.floor(b.length/2);mid=b.length%2?b[c]:Math.floor((b[c-1]+b[c])/2);i=c;add(b.length%2?9:11,"Tính trung vị",b.length%2?"Phần tử giữa là "+mid+".":"Hai phần tử giữa "+b[c-1]+" và "+b[c]+"; trung bình nguyên "+mid+".");add(12,"In số loại","Dòng đầu "+dem+".");add(13,"In trung vị","Dòng hai "+mid+".");return{output:dem+"\n"+mid,frames}},
 quiz:[quiz("Dãy 7 2 5 2 9 có bao nhiêu giá trị phân biệt?",4,"2,5,7,9."),quiz("Sau sắp xếp, phần tử giữa là?",5,"2,2,5,7,9."),quiz("Trung vị mẫu?",5,"N lẻ, chọn phần tử giữa.")],
 mistake:{wrong:"Xóa các phần tử trùng trước khi lấy trung vị.",why:"Trung vị phải lấy trên dãy đủ N phần tử.",input:"5\n7 2 5 2 9",wrongOutput:"4\n6"},
 challenge:test("2\n0 999999999","2\n499999999","Trung bình nguyên, không làm tròn lên."),
 tests:[test("5\n7 2 5 2 9","4\n5","Ví dụ 1."),test("6\n4 10 4 8 6 10","4\n7","Ví dụ 2."),test("1\n0","1\n0","Một số 0."),test("1\n1000000000","1\n1000000000","Một giá trị max."),test("2\n1 2","2\n1","Trung bình nguyên."),test("2\n0 999999999","2\n499999999","Lẻ tổng."),test("4\n5 5 5 5","1\n5","Toàn trùng."),test("3\n3 1 2","3\n2","Toàn khác."),test("4\n9 1 1 2","3\n1","Trung vị có trùng."),test("4\n1000000000 1000000000 0 0","2\n500000000","Giá trị max.")]
};
function boxSvg(N,K,q,r0,ans,caption){let s=bg("Chia quả · hộp đông nhất ít nhất",caption)+r(20,79,600,159,"#fff","#a9ced9",15);let shown=Math.min(K,6);for(let j=0;j<shown;j++){let x=35+j*95,v=q===null?null:q+(r0!==null&&j<r0?1:0);s+=`<g data-box="${j+1}" data-load="${v??""}">`+r(x,109,84,94,r0!==null&&j<r0?"#bfe8d8":"#dcebf3","#aacbd5",9)+t(x+42,135,"Hộp "+(j+1),13)+t(x+42,171,v??"—",23)+t(x+42,192,"quả",12)+"</g>"}s+=t(320,222,K>6?"Minh họa 6 hộp đầu trong "+K:"Hiện đủ "+K+" hộp",13);return s+r(20,250,600,50,"#dff2e7","#aad4bf",11)+t(35,280,"THƯƠNG "+(q??"—")+" · DƯ "+(r0??"—"),14,"#48796c","start")+t(604,285,"Đông "+(ans??"—"),23,"#177d6b","end")}
const DT134={
 metric:{key:"kq",label:"Tải hộp đông nhất tối thiểu"},hook:"Chia đều mọi hộp, phân phần dư mỗi hộp thêm một quả; hộp đông nhất là thương làm tròn lên.",
 concept:[{title:"Chia đều",text:"N//K quả mỗi hộp; N%K là số quả còn dư."},{title:"Hộp đông nhất",text:"Nếu dư>0, đúng số hộp bằng phần dư nhận thêm một quả, nên đông nhất q+1; nếu chia hết là q."},{title:"Vì sao tối thiểu",text:"Nếu mọi hộp có ít hơn ceil(N/K) quả thì tổng chứa nhỏ hơn N. Cách chia đều đạt đúng giới hạn, kể cả K>N và có hộp trống."}],
 strategy:[{title:"Chia nguyên",formula:"q=N//K; r=N%K",text:"K≥1."},{title:"Rải phần dư",formula:"kq=q; if r>0: kq=q+1",text:"Mỗi hộp nhận thêm tối đa 1."},{title:"In giá trị",formula:"print(kq)",text:"In số quả trong hộp đông nhất, không in số hộp."}],
 python:`N, K = map(int,input().split())
q = N // K
r = N % K
kq = q
if r > 0:
    kq = kq + 1
print(kq)`,
 parse(raw){let a=exact(raw,1)[0];if(a.length!==2||a.some(x=>x<1||x>100000))throw Error("N,K từ 1–100000.");return a},
 trace([N,K]){let q=null,r=null,kq=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N,K,...(q===null?{}:{q}),...(r===null?{}:{r}),...(kq===null?{}:{kq})},boxSvg(N,K,q,r,kq,title)));add(1,"Đọc N,K","Chia "+N+" quả vào "+K+" hộp.");q=Math.floor(N/K);add(2,"Chia đều","Mỗi hộp nhận "+q+" quả.");r=N%K;add(3,"Tính phần dư","Còn "+r+" quả, mỗi hộp nhận thêm tối đa 1.");kq=q;add(4,"Lấy thương","Tải cơ sở "+q+".");if(r>0){kq++;add(6,"Rải dư","Có "+r+" hộp nhận thêm 1, đông nhất "+kq+".");}add(7,"In số quả","Đông nhất tối thiểu "+kq+".");return{output:String(kq),frames}},
 quiz:[quiz("5 chia 2 được thương?",2,"Mỗi hộp 2 quả."),quiz("Còn dư bao nhiêu?",1,"5%2=1."),quiz("Hộp đông nhất?",3,"Một hộp nhận thêm 1.")],
 mistake:{wrong:"Chỉ in N//K.",why:"Nếu còn dư, không thể chứa hết N nếu mỗi hộp chỉ có q quả.",input:"5 2",wrongOutput:"2"},
 challenge:test("1 100000","1","Một hộp có 1 quả, còn lại trống."),
 tests:[test("5 2","3","Ví dụ 1."),test("10 3","4","Ví dụ 2."),test("1 1","1","Cận dưới."),test("1 100000","1","K>N."),test("100000 1","100000","Một hộp."),test("100000 100000","1","Chia hết."),test("4 2","2","Chia hết."),test("3 2","2","Dư 1."),test("2 3","1","Có hộp rỗng."),test("99999 100000","1","K lớn.")]
};
const lessons={XK107,TG015,DL020,DT134};if(typeof module==="object"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis)
