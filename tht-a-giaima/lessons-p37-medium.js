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
function collatzSvg(N,hist,steps,peak,caption){let s=bg("Hành trình số · chẵn chia, lẻ nhân",caption)+r(20,78,600,157,"#fff","#aaceda",15);let start=Math.max(0,hist.length-7);hist.slice(start).forEach((n,j)=>{let x=35+j*81,idx=start+j,col=n%2?"#f7e1b3":"#bde8d9";s+=`<g data-step="${idx}" data-value="${n}">`+t(x+36,102,idx,12)+r(x,115,72,61,col,"#aacbd5",8)+t(x+36,143,n,String(n).length>8?10:String(n).length>5?13:21)+t(x+36,164,n===1?"Đích":n%2?"Lẻ":"Chẵn",11)+"</g>"});s+=t(320,213,hist.length?"Hiện bước "+start+"–"+(hist.length-1):"Chờ nhập N",13);return s+r(20,251,293,49,"#dceef4","#aacdda",11)+t(35,280,"SỐ BƯỚC",13,"#4a7987","start")+t(298,284,steps??"—",24,"#257e82","end")+r(327,251,293,49,"#dff2e7","#aad4bf",11)+t(342,280,"ĐỈNH CAO NHẤT",13,"#47796d","start")+t(603,284,peak??"—",String(peak??"").length>8?20:25,"#167d6b","end")}
const DS008={
 metric:{key:"so_buoc",label:"Số bước biến đổi"},hook:"Đi tới 1 theo luật chẵn chia đôi, lẻ nhân 3 cộng 1; ghi số bước và đỉnh cao nhất.",
 concept:[{title:"Luật chuyển số",text:"Nếu x chẵn thì x//2, nếu x lẻ và x>1 thì 3x+1."},{title:"Tính từng bước",text:"Mỗi lần biến đổi tính một bước. Nếu N=1, số bước 0 và lớn nhất 1."},{title:"Miền đề đã kiểm",text:"Các số đầu từ 1 đến 100000 đều về 1 theo kiểm tra đầy đủ; không khẳng định giả thuyết Collatz đã được chứng minh cho mọi số nguyên dương."}],
 strategy:[{title:"Khởi tạo",formula:"x=N; so_buoc=0; lon_nhat=N",text:"Tính N vào đỉnh cao nhất."},{title:"Biến đổi khi x>1",formula:"if x%2==0: x=x//2; else: x=3*x+1",text:"Tăng đúng một bước sau mỗi biến đổi."},{title:"Cập nhật đỉnh",formula:"if x>lon_nhat: lon_nhat=x",text:"Khi x=1, in số bước và lớn nhất."}],
 python:`N = int(input())
x = N
so_buoc = 0
lon_nhat = N
while x > 1:
    if x % 2 == 0:
        x = x // 2
    else:
        x = 3 * x + 1
    so_buoc = so_buoc + 1
    if x > lon_nhat:
        lon_nhat = x
print(so_buoc, lon_nhat)`,
 parse(raw){let a=exact(raw,1)[0];if(a.length!==1||a[0]<1||a[0]>100000)throw Error("N từ 1 đến 100000.");return a[0]},
 trace(N){let probe=N,peakAt=0,peakV=N,pstep=0;while(probe>1){probe=probe%2===0?probe/2:probe*3+1;pstep++;if(probe>peakV){peakV=probe;peakAt=pstep;}}let x=null,steps=null,peak=null,hist=[],frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N,...(x===null?{}:{x,so_buoc:steps,lon_nhat:peak})},collatzSvg(N,hist,steps,peak,title)));add(1,"Đọc N","Bắt đầu từ "+N+".");x=N;steps=0;peak=N;hist.push(x);add(4,"Khởi tạo","Chưa biến đổi; đỉnh là "+N+".");let prev=0;while(x>1){let old=x;x=x%2===0?x/2:x*3+1;steps++;let rec=x>peak;if(rec)peak=x;hist.push(x);if(steps<=5||x===1||steps===peakAt){let skip=steps-prev-1;add(rec?12:10,skip?"Gộp "+(skip+1)+" bước":"Bước "+steps,(skip?"Đã thực hiện đủ bước "+(prev+1)+" đến "+steps+". ":"")+old+(old%2?"×3+1":"//2")+" = "+x+"; đỉnh "+peak+".");prev=steps;}}add(13,"In kết quả","Đã tới 1 sau "+steps+" bước; lớn nhất "+peak+".");return{output:steps+" "+peak,frames}},
 quiz:[quiz("6 chẵn, số tiếp theo?",3,"6//2=3."),quiz("Từ 3, số tiếp theo?",10,"3×3+1=10."),quiz("Đỉnh lớn nhất của hành trình từ 6?",16,"Dãy có 16 là đỉnh cao nhất.")],
 mistake:{wrong:"Đếm N ban đầu là một bước.",why:"Chỉ tính lần biến đổi; N=1 không biến đổi.",input:"1",wrongOutput:"1 1"},
 challenge:test("77031","350 21933016","350 bước là độ dài lớn nhất trong miền đề."),
 tests:[test("6","8 16","Ví dụ 1."),test("7","16 52","Ví dụ 2."),test("1","0 1","Đã về 1."),test("2","1 2","Chia đôi."),test("3","7 16","Số lẻ."),test("4","2 4","Lũy thừa hai."),test("8","3 8","Lũy thừa hai."),test("16","4 16","Lũy thừa hai."),test("27","111 9232","Hành trình dài."),test("77031","350 21933016","Nhiều bước nhất."),test("77671","231 1570824736","Đỉnh cao nhất.")]
};
function periodSvg(a,P,i,j,ok,caption){let s=bg("Dải đèn · so với mẫu đầu",caption)+r(20,78,600,154,"#fff","#aaceda",15);[[j,"MẪU ĐẦU"],[i,"ĐANG XÉT"]].forEach(([p,label],k)=>{let x=42+k*310;s+=t(x+123,104,label,13)+r(x,116,246,76,p===null?"#dae9f2":ok===false?"#f3d6b8":"#c9e9dd","#aacbd4",11)+t(x+123,145,p===null?"—":"Vị trí "+(p+1),15)+t(x+123,177,p===null?"—":a[p],28);});s+=t(320,218,"Chu kỳ P="+P+" · dải có "+a.length+" bóng",13);return s+r(20,246,600,54,"#dff2e7","#acd3bf",12)+t(35,279,"KIỂM TRA",14,"#48786c","start")+t(604,281,ok===null?"—":ok?"ĐÚNG ĐẾN ĐÂY":"SAI",21,ok===false?"#a36b3e":"#167d6b","end")}
const CK071={
 metric:{key:"da_kiem",label:"Số vị trí đã so"},hook:"Dùng P bóng đầu làm mẫu; mỗi bóng sau phải khớp với mẫu tại chỉ số i%P.",
 concept:[{title:"Chu kỳ đã cho",text:"Không tìm chu kỳ nhỏ nhất. Chỉ kiểm chu kỳ P; N không cần chia hết P."},{title:"Mẫu đầu",text:"Mọi vị trí i từ P trở đi phải có a[i]=a[i%P]. Các vị trí đầu tự khớp mẫu."},{title:"Một sai là đủ",text:"Nếu có vị trí sai, cả dãy không tuần hoàn theo P; dừng ngay."}],
 strategy:[{title:"Đọc N,P",formula:"hop_le=True",text:"Chưa tìm thấy vị trí sai."},{title:"So từng vị trí",formula:"for i in range(P,N): if a[i]!=a[i%P]",text:"Đọc mẫu theo phần dư, không tạo bản sao dài."},{title:"Kết luận",formula:"if hop_le: print('YES')",text:"Nếu sai thì NO. Không cần duyệt tiếp sau lỗi."}],
 python:`N, P = map(int,input().split())
a = list(map(int,input().split()))
hop_le = True
for i in range(P,N):
    if a[i] != a[i%P]:
        hop_le = False
        break
if hop_le:
    print("YES")
else:
    print("NO")`,
 parse(raw){let [h,a]=exact(raw,2);if(h.length!==2||h[0]<2||h[0]>100000||h[1]<1||h[1]>=h[0]||a.length!==h[0]||a.some(x=>x<1||x>1000000))throw Error("1≤P<N≤100000; đúng N giá trị từ 1–1000000.");return {a,P:h[1]}},
 trace({a,P}){let i=null,j=null,ok=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N:a.length,P,i:i??"—",j:j??"—",da_kiem:i===null?0:i-P+1,...(ok===null?{}:{hop_le:ok?"YES":"NO"}),...(i===null?{}:{gia_tri:a[i],mau:a[j]})},periodSvg(a,P,i,j,ok,title)));add(2,"Đọc dãy","P bóng đầu làm mẫu.");ok=true;add(3,"Khởi tạo","Chưa phát hiện sai.");let prev=P-1;for(i=P;i<a.length;i++){j=i%P;ok=a[i]===a[j];if(i<P+4||i>=a.length-3||!ok){let skip=i-prev-1;add(ok?5:6,skip?"Gộp "+(skip+1)+" vị trí":"So bóng "+(i+1),(skip?"Đã so đủ vị trí "+(prev+2)+" đến "+(i+1)+". ":"")+"Giá trị "+a[i]+(ok?" khớp ":" khác ")+a[j]+".");prev=i;}if(!ok)break;}if(i===a.length)i=a.length-1;add(ok?9:11,"In kết quả",ok?"Mọi bóng sau mẫu đều khớp.":"Đã phát hiện một vị trí sai.");return{output:ok?"YES":"NO",frames}},
 quiz:[quiz("P của dãy mẫu?",3,"Chu kỳ dài 3."),quiz("Bóng vị trí 4 so với bóng vị trí nào?",1,"Chỉ số 3%3=0, vị trí 1."),quiz("Bóng vị trí cuối (7) khớp mẫu nào?",1,"Chỉ số 6%3=0.")],
 mistake:{wrong:"Bắt buộc N chia hết P.",why:"Mẫu có thể lặp dở ở cuối, vẫn đúng chu kỳ P.",input:"7 3\n4 9 2 4 9 2 4",wrongOutput:"NO"},
 challenge:test("5 4\n1 2 3 4 1","YES","Chỉ một bóng sau mẫu, khớp bóng đầu."),
 tests:[test("7 3\n4 9 2 4 9 2 4","YES","Ví dụ 1."),test("6 2\n5 8 5 8 5 7","NO","Ví dụ 2."),test("2 1\n1 1","YES","P=1."),test("2 1\n1 2","NO","Sai."),test("5 4\n1 2 3 4 1","YES","P=N−1."),test("5 4\n1 2 3 4 2","NO","Sai cuối."),test("5 2\n1 2 1 2 1","YES","N không chia hết P."),test("4 2\n1 1 1 1","YES","P không tối tiểu vẫn hợp lệ."),test("4 3\n1000000 1 2 1000000","YES","Giá trị max."),test("3 2\n1 2 3","NO","Sai ngay.")]
};
const lowerChar=c=>/\p{Letter}/u.test(c)&&/\p{Lowercase}/u.test(c);
function blocksSvg(S,K,block,raw,piece,len,caption){let s=bg("Mật thư · đảo các khối chẵn",caption)+r(20,78,600,152,"#fff","#a9ced9",15);let brief=z=>z.length>20?z.slice(0,9).join("")+"…"+z.slice(-9).join(""):z.join("");s+=t(320,104,block===null?"Chưa cắt khối":"Khối "+block+" · "+(block%2?"giữ nguyên":"đảo ngược"),16);s+=t(320,143,raw===null?"—":brief(raw),22)+path("M320 150 v22 m-8 -8 8 8 8 -8","#489a91",3)+t(320,201,piece===null?"—":brief(piece),22,"#207b70");return s+r(20,245,600,55,"#dff2e7","#acd3bf",11)+t(35,265,"ĐÃ GHÉP "+len+" / "+S.length+" KÝ TỰ",13,"#48786c","start")+t(35,286,"K="+K+" · khối "+(block??"—"),17,"#167e6b","start")}
const XK093={
 preserveRaw:true,metric:{key:"da_ghep",label:"Số ký tự đã ghép"},hook:"Cắt từ trái sang phải thành các khối dài K, giữ khối lẻ, đảo khối chẵn kể cả khối cuối ngắn.",
 concept:[{title:"Khối liên tiếp",text:"Khối 1 gồm K ký tự đầu, khối 2 gồm K ký tự tiếp theo. Khối cuối có thể ít hơn K, vẫn có số thứ tự."},{title:"Chẵn/lẻ theo thứ tự khối",text:"Khối số 1,3,5,… giữ nguyên; khối 2,4,6,… đảo ngược toàn bộ ký tự khối đó."},{title:"Unicode",text:"Xâu chữ cái thường; Python đếm ký tự theo codepoint. Không tự bỏ dấu hay chuẩn hóa ký tự."}],
 strategy:[{title:"Cắt khối",formula:"for i in range(0,len(S),K): manh=S[i:i+K]",text:"K có thể lớn hơn độ dài xâu; có một khối lẻ và giữ nguyên."},{title:"Đảo khối chẵn",formula:"if so_khoi%2==0: manh=manh[::-1]",text:"Khối lẻ giữ nguyên; khối chẵn cuối ngắn vẫn đảo."},{title:"Ghép",formula:"ds.append(manh); so_khoi+=1",text:"Cuối cùng in ''.join(ds)."}],
 python:`K = int(input())
S = input()
so_khoi = 1
ds = []
for i in range(0,len(S),K):
    manh = S[i:i+K]
    if so_khoi % 2 == 0:
        manh = manh[::-1]
    ds.append(manh)
    so_khoi = so_khoi + 1
print("".join(ds))`,
 parse(raw){let rows=String(raw).replace(/\r?\n$/,"").split(/\r?\n/);if(rows.length!==2)throw Error("Cần đúng hai dòng.");let k=ints(rows[0]),S=Array.from(rows[1]);if(k.length!==1||k[0]<2||k[0]>50||S.length<2||S.length>10000||!S.every(lowerChar))throw Error("K 2–50, xâu chữ cái thường dài 2–10000.");return {K:k[0],S}},
 trace({K,S}){let block=null,raw=null,piece=null,len=0,parts=[],i=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{K,N:S.length,i:i??"—",so_khoi:block===null?"—":line===11?block+1:block,khoi_da_ghep:block??"—",da_ghep:len,...(raw===null?{}:{do_dai_khoi:raw.length,da_dao:block%2===0?"Có":"Không"})},blocksSvg(S,K,block,raw,piece,len,title)));add(2,"Đọc K và S","Xâu có "+S.length+" ký tự.");add(4,"Khởi tạo","Khối đầu có số thứ tự 1.");let count=Math.ceil(S.length/K),prev=0;for(let pos=0;pos<S.length;pos+=K){i=pos;block=Math.floor(pos/K)+1;raw=S.slice(pos,pos+K);piece=block%2===0?[...raw].reverse():raw.slice();parts.push(piece.join(""));len+=piece.length;if(block<=5||block>=count-2){let skip=block-prev-1;add(9,skip?"Gộp "+(skip+1)+" khối":"Ghép khối "+block,(skip?"Đã xử lý đủ khối "+(prev+1)+" đến "+block+". ":"")+(block%2?"Khối cuối giữ nguyên.":"Khối cuối đảo ngược.")+" Đã ghép "+len+" ký tự.");prev=block;}}add(11,"In kết quả","Đã ghép đủ mọi khối.");return{output:parts.join(""),frames}},
 quiz:[quiz("K của mẫu đầu?",3,"Khối dài 3 chữ."),quiz("Khối cuối là khối thứ mấy?",4,"abc,fed,ghi,lk."),quiz("Khối cuối có bao nhiêu ký tự?",2,"lk, đảo thành kl.")],
 mistake:{wrong:"Chỉ đảo khối chẵn nếu đủ K ký tự.",why:"Khối cuối ngắn vẫn đảo nếu thứ tự chẵn.",input:"3\nabcfedghilk",wrongOutput:"abcdefghilk"},
 challenge:test("2\nđỏxanh","đỏaxnh","Chữ thường Unicode, khối 2 xa đảo ax."),
 tests:[test("3\nabcfedghilk","abcdefghikl","Ví dụ 1."),test("4\ntinhertcohc","tinhctreohc","Ví dụ 2."),test("2\nab","ab","Một khối."),test("50\nab","ab","K lớn hơn xâu."),test("2\nabc","abc","Khối chẵn một chữ."),test("2\nabcd","abdc","Khối chẵn đủ."),test("3\nabcde","abced","Khối cuối chẵn ngắn."),test("3\nabcdefg","abcfedg","Khối cuối lẻ."),test("2\nđỏxanh","đỏaxnh","Unicode codepoint."),test("2\naaaa","aaaa","Đảo giống nhau.")]
};
const leap=y=>y%400===0||y%4===0&&y%100!==0,days=(m,y)=>[31,leap(y)?29:28,31,30,31,30,31,31,30,31,30,31][m-1],date=(d,m,y)=>String(d).padStart(2,"0")+"-"+String(m).padStart(2,"0")+"-"+String(y).padStart(4,"0");
function calendarSvg(D,M,Y,max,d,m,y,label,caption){let s=bg("Tờ lịch · ngày mai và chuyển kỳ",caption);[[D,M,Y,"HÔM NAY"],[d,m,y,"NGÀY MAI"]].forEach(([dd,mm,yy,l],j)=>{let x=31+j*337;s+=r(x,85,241,163,"#fff","#a9cdd8",14)+r(x,85,241,39,j?"#b0e0cd":"#d6e8f3","none",12)+t(x+120,110,l,14)+t(x+120,179,dd??"—",46,"#277d77")+t(x+120,221,mm===null?"—":"Tháng "+mm+" · "+yy,17);});s+=path("M285 166 H355 m-9 -9 9 9 -9 9","#429c90",4)+t(320,274,"Tháng hiện tại có "+(max??"—")+" ngày · "+(label??"Chưa kết luận"),14);return s}
const TG038={
 metric:{key:"max_d",label:"Số ngày của tháng hiện tại"},hook:"Tính số ngày trong tháng hiện tại, rồi tăng một ngày và chọn nhãn chuyển kỳ chính xác.",
 concept:[{title:"Lịch dương",text:"Năm nhuận chia hết 400 hoặc chia hết 4 nhưng không chia hết 100; tháng 2 có 29 ngày nếu nhuận, 28 nếu thường."},{title:"Ba nhánh",text:"Nếu chưa hết tháng thì tăng ngày; nếu hết tháng chưa hết năm thì sang ngày 1 tháng sau; nếu 31/12 thì sang ngày 1/1 năm sau."},{title:"Đầu ra hai dòng",text:"Ngày/tháng đủ 2 chữ số, năm đủ 4 chữ số. Nhãn là ASCII đúng một trong ba cụm chữ đề cho."}],
 strategy:[{title:"Tìm số ngày tối đa",formula:"ngay=[31,28,...]; if nhuận: ngay[1]=29",text:"Lấy max_d=ngay[M−1]."},{title:"Chọn ngày mai",formula:"if D<max_d: ... elif M<12: ... else: ...",text:"Xác định cả nhãn CUNG THANG, SANG THANG MOI hoặc SANG NAM MOI."},{title:"In đúng định dạng",formula:'print(f"{D:02d}-{M:02d}-{Y:04d}"); print(nhan)',text:"Hai dòng tách riêng."}],
 python:`D, M, Y = map(int,input().split())
ngay = [31,28,31,30,31,30,31,31,30,31,30,31]
if Y % 400 == 0 or (Y % 4 == 0 and Y % 100 != 0):
    ngay[1] = 29
max_d = ngay[M-1]
if D < max_d:
    D = D + 1
    nhan = "CUNG THANG"
elif M < 12:
    D = 1
    M = M + 1
    nhan = "SANG THANG MOI"
else:
    D = 1
    M = 1
    Y = Y + 1
    nhan = "SANG NAM MOI"
print(f"{D:02d}-{M:02d}-{Y:04d}")
print(nhan)`,
 parse(raw){let a=exact(raw,1)[0];if(a.length!==3||a[2]<1000||a[2]>9998||a[1]<1||a[1]>12||a[0]<1||a[0]>days(a[1],a[2]))throw Error("Ngày hợp lệ theo lịch dương; năm từ 1000 đến 9998.");return a},
 trace([D,M,Y]){let max=null,d=null,m=null,y=null,label=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{D,M,Y,...(max===null?{}:{max_d:max}),...(d===null?{}:{ngay_mai:d,thang_mai:m,nam_mai:y,nhan:label})},calendarSvg(D,M,Y,max,d,m,y,label,title)));add(1,"Đọc ngày","Hôm nay "+date(D,M,Y)+".");max=days(M,Y);add(5,"Tìm số ngày tháng","Tháng "+M+" có "+max+" ngày; năm "+(leap(Y)?"nhuận":"thường")+".");if(D<max){d=D+1;m=M;y=Y;label="CUNG THANG";add(8,"Tăng ngày","Vẫn cùng tháng.");}else if(M<12){d=1;m=M+1;y=Y;label="SANG THANG MOI";add(12,"Sang tháng","Ngày 1 của tháng sau.");}else{d=m=1;y=Y+1;label="SANG NAM MOI";add(17,"Sang năm","Ngày đầu năm mới.");}add(18,"In ngày mai","Dòng đầu "+date(d,m,y)+".");add(19,"In nhãn","Dòng hai "+label+".");return{output:date(d,m,y)+"\n"+label,frames}},
 quiz:[quiz("2024 có tháng 2 dài bao nhiêu ngày?",29,"Năm nhuận."),quiz("Sau ngày 28/2/2024 là ngày bao nhiêu?",29,"Chưa hết tháng 2."),quiz("Ngày mai còn cùng tháng?","Có","29/2 vẫn tháng 2.")],
 mistake:{wrong:"Mọi năm chia hết 4 đều nhuận.",why:"Năm tròn thế kỷ cần chia hết 400.",input:"28 2 1900",wrongOutput:"29-02-1900\nCUNG THANG"},
 challenge:test("31 12 9998","01-01-9999\nSANG NAM MOI","Vượt sang năm 9999 vẫn đúng bốn chữ số."),
 tests:[test("28 2 2024","29-02-2024\nCUNG THANG","Ví dụ 1."),test("31 12 2025","01-01-2026\nSANG NAM MOI","Ví dụ 2."),test("28 2 1900","01-03-1900\nSANG THANG MOI","Thế kỷ thường."),test("28 2 2000","29-02-2000\nCUNG THANG","Thế kỷ nhuận."),test("29 2 2000","01-03-2000\nSANG THANG MOI","Hết tháng nhuận."),test("30 4 2024","01-05-2024\nSANG THANG MOI","Tháng 30 ngày."),test("31 1 1000","01-02-1000\nSANG THANG MOI","Năm min."),test("31 12 9998","01-01-9999\nSANG NAM MOI","Năm max."),test("1 1 2024","02-01-2024\nCUNG THANG","Ngày thường."),test("30 12 2024","31-12-2024\nCUNG THANG","Chưa cuối năm.")]
};
const lessons={DS008,CK071,XK093,TG038};if(typeof module==="object"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis)
