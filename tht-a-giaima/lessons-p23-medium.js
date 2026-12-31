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
const glyph=c=>/[\u0000-\u001f\u007f-\u009f]/u.test(c)?"U+"+c.codePointAt(0).toString(16).toUpperCase().padStart(4,"0"):c;
function charSvg(a,C,i,dau,cuoi,dem,caption){let s=bg("Băng ký tự · đánh dấu vị trí",caption)+r(20,79,600,146,"#fff","#a9d0dc",15);let start=i===null?0:Math.max(0,Math.min(i-3,a.length-8)),end=Math.min(a.length,start+8);for(let j=start;j<end;j++){let x=35+(j-start)*71,found=i!==null&&j<=i&&a[j]===C;s+=`<g data-pos="${j+1}" data-cp="${a[j].codePointAt(0)}" data-match="${found?1:0}">`+t(x+32,107,j+1,13)+r(x,119,64,62,found?"#b9eada":"#e2edf4",j===i?"#21877b":"#b3cfd8",9)+t(x+32,154,glyph(a[j]),glyph(a[j]).length>3?13:24)+t(x+32,198,found?"Khớp":j===i?"Khác":"",12)+"</g>"}s+=t(320,216,"Hiện vị trí "+(start+1)+"–"+end+" / "+a.length+" · tìm "+glyph(C),12);[[dau,"ĐẦU"],[cuoi,"CUỐI"],[dem,"SỐ LẦN"]].forEach(([v,name],j)=>{let x=20+j*202;s+=r(x,241,196,60,"#e0f3e8","#acd3c2",12)+t(x+98,261,name,12)+t(x+98,287,v??"—",25,"#177e6c")});return s}
const XK064={
 preserveRaw:true,metric:{key:"dem",label:"Số lần xuất hiện"},hook:"Quét băng chữ từ trái sang phải: ghi vị trí đầu một lần, cập nhật vị trí cuối mỗi khi gặp lại.",
 concept:[{title:"Vị trí tính từ 1",text:"Python dùng chỉ số 0; vị trí đề đếm từ 1. Một ký tự Unicode được tính một đơn vị theo Python, không đếm byte."},{title:"Dấu mốc đầu",text:"dau=0 nghĩa là chưa thấy C. Khi thấy lần đầu thì ghi vị trí, không thay đổi nữa."},{title:"Đếm và ghi cuối",text:"Mỗi lần gặp C, tăng dem và thay cuoi bằng vị trí vừa gặp."}],
 strategy:[{title:"Đọc nguyên xâu",formula:"S=input(); C=input()",text:"Phân biệt chữ hoa, chữ thường; không sửa xâu."},{title:"Quét từng ký tự",formula:"for i in range(len(S))",text:"Nếu S[i]==C, tăng dem; chỉ đặt dau khi chưa có, luôn cập nhật cuoi=i+1."},{title:"In đúng thứ tự",formula:"print(dau,cuoi,dem)",text:"Ba số ngăn bằng một dấu cách."}],
 python:`S = input()
C = input()
dau = 0
cuoi = 0
dem = 0
for i in range(len(S)):
    if S[i] == C:
        dem = dem + 1
        if dau == 0:
            dau = i + 1
        cuoi = i + 1
print(dau, cuoi, dem)`,
 parse(raw){const lines=String(raw).replace(/\r?\n$/,"").split(/\r?\n/);if(lines.length!==2)throw Error("Cần đúng hai dòng S và C.");const [S,C]=lines,a=Array.from(S);if(a.length<1||a.length>100000||/[\p{White_Space}\u001c-\u001f]/u.test(S)||Array.from(C).length!==1||!a.includes(C))throw Error("S không khoảng trắng, 1–100000 ký tự; C là một ký tự có trong S.");return {a,C}},
 trace({a,C}){let i=null,dau=null,cuoi=null,dem=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N:a.length,C,i:i??"—",dau:dau??"—",cuoi:cuoi??"—",dem:dem??"—"},charSvg(a,C,i,dau,cuoi,dem,title)));add(2,"Đọc xâu","Tìm ký tự "+glyph(C)+".");dau=cuoi=dem=0;add(5,"Khởi tạo","Chưa gặp C.");let prev=-1;for(i=0;i<a.length;i++){let ok=a[i]===C;if(ok){dem++;if(dau===0)dau=i+1;cuoi=i+1;}if(i<5||i>=a.length-3){let skip=i-prev-1;add(ok?11:7,skip?"Gộp "+(skip+1)+" ký tự":"Xét vị trí "+(i+1),(skip?"Đã xét đủ từ "+(prev+2)+" đến "+(i+1)+". ":"")+(ok?"Ký tự cuối khớp C.":"Ký tự cuối không khớp C.")+" Đã gặp "+dem+" lần.");prev=i;}}i=a.length-1;add(12,"In ba số","Đầu "+dau+", cuối "+cuoi+", số lần "+dem+".");return{output:dau+" "+cuoi+" "+dem,frames}},
 quiz:[quiz("Chữ a xuất hiện đầu tiên ở vị trí?",1,"Ký tự đầu là a."),quiz("Vị trí cuối của a?",7,"a cuối ở vị trí 7."),quiz("Có mấy lần a xuất hiện?",4,"1,3,5,7.")],
 mistake:{wrong:"In chỉ số Python thay vì vị trí đề.",why:"Chỉ số Python bắt đầu 0, đề bắt đầu 1.",input:"abacada\na",wrongOutput:"0 6 4"},
 challenge:test("😀a😀b😀\n😀","1 5 3","Python tính mỗi emoji đơn này là một codepoint."),
 tests:[test("abacada\na","1 7 4","Ví dụ 1."),test("tinhoctre\nt","1 7 2","Ví dụ 2."),test("a\na","1 1 1","Một ký tự."),test("aaaa\na","1 4 4","Mọi ký tự."),test("abc\nb","2 2 1","Một lần ở giữa."),test("AaA\na","2 2 1","Phân biệt hoa thường."),test("12321\n1","1 5 2","Chữ số."),test("a&b&\n&","2 4 2","Ký tự đặc biệt."),test("đỏđỏ\nđ","1 3 2","Tiếng Việt."),test("😀a😀b😀\n😀","1 5 3","Unicode."),test("áa\ń","2 2 1","Dấu kết hợp là codepoint riêng.")]
};
const leap=y=>y%400===0||y%4===0&&y%100!==0;
const days=(m,y)=>[31,leap(y)?29:28,31,30,31,30,31,31,30,31,30,31][m-1];
const date=(d,m,y)=>String(d).padStart(2,"0")+"/"+String(m).padStart(2,"0")+"/"+String(y).padStart(4,"0");
function calSvg(D,M,Y,d,m,y,feb,caption){let s=bg("Tờ lịch · lùi một ngày",caption);[[D,M,Y,"HÔM NAY"],[d,m,y,"ĐANG TÍNH"]].forEach(([dd,mm,yy,label],j)=>{let x=35+j*337;s+=r(x,92,232,163,"#fff","#a5cbd7",15)+r(x,92,232,42,j?"#9edbc6":"#c9e0f2","none",12)+t(x+116,119,label,15)+t(x+116,189,dd??"—",49,"#227d7b")+t(x+116,226,mm===null?"—":("Tháng "+mm+" · "+yy),16)});s+=path("M310 170 H284 m9 -9 -9 9 9 9","#439b93",4)+t(320,278,"Tháng 2: "+(feb===null?"chưa xác định":feb+" ngày")+" · năm "+Y,15);return s}
const TG032={
 metric:{key:"d",label:"Ngày đang tính"},hook:"Lùi một ngày, nếu qua đầu tháng thì trở về ngày cuối tháng trước; đầu năm thì về 31/12.",
 concept:[{title:"Ngày thường",text:"D>1: giảm D đúng 1, giữ tháng và năm."},{title:"Đầu tháng",text:"D=1, M>1: giảm tháng M; lấy số ngày của tháng đó."},{title:"Năm nhuận và đầu năm",text:"Chia hết 400 hoặc chia hết 4 nhưng không chia hết 100 là nhuận. 1/1 lùi về 31/12 năm trước; năm in đủ bốn chữ số."}],
 strategy:[{title:"Bảng tháng",formula:"ngay=[31,28,31,30,...]",text:"Cập nhật tháng 2 thành 29 nếu nhuận."},{title:"Lùi ngày",formula:"if D>1: D=D-1",text:"Ngược lại nếu M=1 thì M=12,Y−1,D=31; nếu không thì lùi M và lấy ngay[M−1]."},{title:"Định dạng",formula:'print(f"{D:02d}/{M:02d}/{Y:04d}")',text:"Ngày/tháng 2 chữ số, năm 4 chữ số."}],
 python:`D, M, Y = map(int, input().split())
ngay = [31,28,31,30,31,30,31,31,30,31,30,31]
if Y % 400 == 0 or (Y % 4 == 0 and Y % 100 != 0):
    ngay[1] = 29
if D > 1:
    D = D - 1
elif M == 1:
    D = 31
    M = 12
    Y = Y - 1
else:
    M = M - 1
    D = ngay[M-1]
print(f"{D:02d}/{M:02d}/{Y:04d}")`,
 parse(raw){let a=exact(raw,1)[0];if(a.length!==3)throw Error("Ba số D M Y.");let [D,M,Y]=a;if(Y<1000||Y>9999||M<1||M>12||D<1||D>days(M,Y))throw Error("Ngày không hợp lệ hoặc vượt giới hạn năm.");return a},
 trace([D,M,Y]){let d=null,m=null,y=null,feb=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{d:d??"—",m:m??"—",y:y??"—",thang2:feb??"—"},calSvg(D,M,Y,d,m,y,feb,title)));d=D;m=M;y=Y;add(1,"Đọc ngày","Ngày hiện tại "+date(D,M,Y)+".");feb=28;add(2,"Bảng số ngày","Tháng 2 ban đầu 28.");if(leap(Y)){feb=29;add(4,"Năm nhuận","Tháng 2 có 29 ngày.");}else add(3,"Năm thường","Tháng 2 có 28 ngày.");if(d>1){d--;add(6,"Lùi một ngày","Không đổi tháng.");}else if(m===1){d=31;add(8,"Ngày cuối tháng","Đặt D=31, chuẩn bị đổi năm.");m=12;add(9,"Tháng 12","Lùi về tháng 12.");y--;add(10,"Năm trước","Giảm năm một đơn vị.");}else{m--;add(12,"Lùi tháng","Về tháng "+m+".");d=days(m,y);add(13,"Ngày cuối tháng","Tháng này có "+d+" ngày.");}add(14,"In định dạng","Kết quả "+date(d,m,y)+".");return{output:date(d,m,y),frames}},
 quiz:[quiz("2024 có phải năm nhuận?","Có","Chia hết 4, không chia hết 100."),quiz("Tháng 2 năm 2024 có?",29,"Năm nhuận."),quiz("Ngày hôm qua của 1/3/2024?","29/02/2024","Ngày cuối tháng 2.")],
 mistake:{wrong:"Năm chia hết 4 luôn nhuận.",why:"Năm tròn thế kỷ phải chia hết 400.",input:"1 3 1900",wrongOutput:"29/02/1900"},
 challenge:test("1 1 1000","31/12/0999","Năm kết quả 0999 đủ 4 chữ số."),
 tests:[test("1 3 2024","29/02/2024","Ví dụ 1."),test("1 1 2025","31/12/2024","Ví dụ 2."),test("1 1 1000","31/12/0999","Cận dưới."),test("31 12 9999","30/12/9999","Cận trên."),test("1 3 1900","28/02/1900","Thế kỷ thường."),test("1 3 2000","29/02/2000","Thế kỷ nhuận."),test("1 5 2023","30/04/2023","Tháng 30 ngày."),test("1 2 2023","31/01/2023","Tháng 31 ngày."),test("2 1 2023","01/01/2023","Lùi ngày."),test("29 2 2024","28/02/2024","Ngày nhuận."),test("1 3 2023","28/02/2023","Năm thường.")]
};
function flipSvg(a,M,P,stage,out,caption){let s=bg("Dãy thẻ · hai lần lật chung mốc",caption)+r(20,79,600,157,"#fff","#a9cdd9",15);if(a){let list=a.length<=8?Array.from({length:a.length},(_,j)=>j):[...new Set([0,1,M-1,P-1,a.length-2,a.length-1])].sort((u,v)=>u-v);let marks=[];for(let j of list){if(marks.length&&j-marks.at(-1)>1&&marks.length<7)marks.push(-1);marks.push(j);}if(marks.length>8)marks=list;marks.forEach((j,h)=>{let x=35+h*71;if(j<0){s+=t(x+32,161,"…",26);return;}let sel=(stage===1&&j<M)||(stage===2&&j>=M-1);s+=`<g data-pos="${j+1}" data-val="${a[j]}">`+t(x+32,104,j+1,13)+r(x,118,64,64,sel?"#c9ecdc":"#dfebf3",j===P-1?"#1a8374":"#accbd4",9)+t(x+32,156,a[j],24)+t(x+32,200,j===M-1?"Mốc M":j===P-1?"Vị trí P":"",12)+"</g>"});s+=t(320,225,(a.length>8?"Cửa sổ vị trí · ":"")+"N="+a.length+" · M="+M+" · P="+P,13);}return s+r(20,251,600,49,"#e1f3e9","#a9d5bf",12)+t(36,280,stage===1?"LẬT 1 → M":stage===2?"LẬT M → N":"GIÁ TRỊ TẠI P",14,"#41776c","start")+t(602,282,out??"—",26,"#177c6b","end")}
const DL137={
 metric:{key:"x",label:"Giá trị tại P"},hook:"Lật đoạn đầu tới M, rồi lật tiếp từ M đến cuối; M tham gia cả hai lần.",
 concept:[{title:"Chỉ số và vị trí",text:"Vị trí 1 trong đề tương ứng chỉ số 0 của Python."},{title:"Đảo đoạn đầu",text:"a[:M] chứa M phần tử đầu, đảo ngược nhưng giữ phần còn lại."},{title:"Đảo đoạn cuối",text:"a[M−1:] chứa từ vị trí M đến N. Dùng kết quả lần lật đầu, không lấy lại dãy gốc."}],
 strategy:[{title:"Dãy ban đầu",formula:"a=list(range(1,N+1))",text:"Tạo đủ N số."},{title:"Hai phép lật",formula:"a[:M]=a[:M][::-1]; a[M-1:]=a[M-1:][::-1]",text:"[::-1] tạo đoạn đảo ngược, gán về đúng đoạn."},{title:"Đọc vị trí",formula:"x=a[P-1]",text:"Lấy sau hai lần lật, in x."}],
 python:`N = int(input())
M = int(input())
P = int(input())
a = list(range(1, N+1))
a[:M] = a[:M][::-1]
a[M-1:] = a[M-1:][::-1]
x = a[P-1]
print(x)`,
 parse(raw){let r=exact(raw,3);if(r.some(a=>a.length!==1))throw Error("Mỗi dòng đúng một số.");let [N,M,P]=r.flat();if(N<1||N>300||M<1||M>N||P<1||P>N)throw Error("1≤N≤300, 1≤M,P≤N.");return [N,M,P]},
 trace([N,M,P]){let a=null,stage=0,x=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N,M,P,stage,x:x??"—"},flipSvg(a,M,P,stage,x,title)));add(3,"Đọc ba dòng","Mốc "+M+", đọc vị trí "+P+".");a=Array.from({length:N},(_,i)=>i+1);add(4,"Tạo dãy","Từ 1 đến "+N+".");a.splice(0,M,...a.slice(0,M).reverse());stage=1;add(5,"Lật đoạn đầu","Đảo từ vị trí 1 đến "+M+".");a.splice(M-1,N-M+1,...a.slice(M-1).reverse());stage=2;add(6,"Lật đoạn cuối","Đảo từ vị trí "+M+" đến "+N+".");x=a[P-1];add(7,"Đọc vị trí P","Giá trị tại "+P+" là "+x+".");add(8,"In kết quả","In "+x+".");return {output:String(x),frames}},
 quiz:[quiz("Dãy 1…8 lật đoạn 1 đến 3, số đầu là?",3,"3,2,1,4,…"),quiz("Vị trí 3 sau lần lật thứ hai?",8,"Phần cuối đảo, 8 chuyển đến mốc."),quiz("Vị trí 1 cuối cùng?",3,"Không thuộc đoạn lật thứ hai.")],
 mistake:{wrong:"Lật đoạn cuối từ M+1.",why:"Bỏ mốc M khỏi lần lật thứ hai.",input:"8\n3\n3",wrongOutput:"1"},
 challenge:test("300\n150\n300","1","Số 1 ở mốc sau lần lật đầu, chuyển cuối dãy."),
 tests:[test("8\n3\n1","3","Ví dụ 1."),test("8\n3\n3","8","Ví dụ 2."),test("1\n1\n1","1","Một phần tử."),test("5\n1\n1","5","Đảo cả dãy lần 2."),test("5\n1\n5","1","M=1."),test("5\n5\n1","5","Đảo cả dãy lần 1."),test("5\n5\n5","1","M=N."),test("8\n3\n8","1","Cuối dãy."),test("8\n3\n2","2","Trước M."),test("8\n3\n4","7","Sau M."),test("300\n150\n300","1","N lớn nhất.")]
};
function fruitSvg(A,B,big,kq,caption){let s=bg("Hai rổ · trường hợp xấu nhất",caption)+r(20,79,600,157,"#fff","#a9cdd9",15);[A,B].forEach((n,j)=>{let x=40+j*304,fill=j?"#ffd66d":"#e27466";s+=r(x,102,256,94,j?"#fff0c7":"#fbe0d6","#b5c8ca",14);let count=Math.min(n,10);for(let h=0;h<count;h++)s+=`<circle cx="${x+19+(h%5)*27}" cy="${124+Math.floor(h/5)*29}" r="11" fill="${fill}"/>`;s+=t(x+238,130,n,23,"#355e70","end")+t(x+238,157,j?"quả vàng":"quả đỏ",13,"#557c87","end")+t(x+128,216,n>10?"Minh họa 10 / "+n+" quả":n+" quả",12);});return s+r(20,252,600,48,"#e0f3e7","#a9d4be",12)+t(36,273,big===null?"MÀU CÓ NHIỀU HƠN":"Xấu nhất lấy "+big+" quả cùng màu",13,"#487668","start")+t(601,284,kq??"—",26,"#1c8170","end")}
const DT140={
 metric:{key:"kq",label:"Số quả chắc đủ màu"},hook:"Muốn chắc chắn đủ hai màu khi không biết màu trước lúc lấy, xét lựa chọn bất lợi nhất.",
 concept:[{title:"Chắc chắn khác với may mắn",text:"Lấy 2 quả có thể được hai màu nhưng không đảm bảo. Ta xét mọi cách lấy."},{title:"Xấu nhất",text:"Có thể lấy hết màu có nhiều hơn mà vẫn chưa có màu kia; max(A,B) chưa đủ đảm bảo."},{title:"Thêm một quả",text:"Nếu cả hai màu đều có, lấy max(A,B)+1 phải gặp màu kia. Nếu một màu rỗng, không thể."}],
 strategy:[{title:"Kiểm tra rổ rỗng",formula:"if A==0 or B==0",text:"Kết quả quy ước 0."},{title:"Tìm màu nhiều hơn",formula:"lon=max(A,B)",text:"Số quả cùng màu tối đa."},{title:"Thêm 1",formula:"kq=lon+1",text:"Đảm bảo cả hai màu, nhỏ nhất."}],
 python:`A, B = map(int, input().split())
if A == 0 or B == 0:
    kq = 0
else:
    lon = max(A,B)
    kq = lon + 1
print(kq)`,
 parse(raw){let a=exact(raw,1)[0];if(a.length!==2||a.some(x=>x>100000))throw Error("A,B từ 0 đến 100000.");return a},
 trace([A,B]){let lon=null,kq=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{A,B,lon:lon??"—",kq:kq??"—"},fruitSvg(A,B,lon,kq,title)));add(1,"Đọc số quả","Có "+A+" đỏ, "+B+" vàng.");if(A===0||B===0){kq=0;add(3,"Không thể","Thiếu ít nhất một màu.");}else{lon=Math.max(A,B);add(5,"Trường hợp xấu nhất","Có thể lấy "+lon+" quả cùng màu.");kq=lon+1;add(6,"Thêm một quả","Buộc gặp màu còn lại.");}add(7,"In đáp số","Kết quả "+kq+".");return{output:String(kq),frames}},
 quiz:[quiz("Với 2 đỏ, 3 vàng, màu nhiều hơn có bao nhiêu?",3,"Màu vàng."),quiz("Lấy 3 quả chắc đủ hai màu?","Không","Có thể lấy cả 3 quả vàng."),quiz("Ít nhất cần lấy?",4,"3+1.")],
 mistake:{wrong:"Luôn lấy 2 quả.",why:"Có thể cùng màu.",input:"2 3",wrongOutput:"2"},
 challenge:test("100000 1","100001","Có thể lấy hết 100000 quả đỏ trước."),
 tests:[test("2 3","4","Ví dụ 1."),test("1 1","2","Ví dụ 2."),test("0 0","0","Không có quả."),test("0 5","0","Thiếu đỏ."),test("5 0","0","Thiếu vàng."),test("3 2","4","Đỏ nhiều hơn."),test("5 5","6","Bằng nhau."),test("1 100000","100001","Vàng nhiều hơn."),test("100000 1","100001","Đỏ nhiều hơn."),test("100000 100000","100001","Cận trên.")]
};
const lessons={XK064,TG032,DL137,DT140};if(typeof module==="object"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis)
