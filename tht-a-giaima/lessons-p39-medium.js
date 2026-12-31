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
function squarePairSvg(N,a,b,root,ok,dem,caption){let s=bg("Cặp chính phương · tổng N",caption)+r(20,78,600,159,"#fff","#aaceda",15);[[a,a===null?null:root,true],[b,b===null||!ok?null:Math.sqrt(b),false]].forEach(([x,k,first],j)=>{let px=48+j*303;s+=r(px,98,247,107,k===null?"#e1ebf3":"#c7e9da","#aacbd4",12)+t(px+123,120,first?"SỐ a":"SỐ b",13)+t(px+123,156,x??"—",28)+t(px+123,188,x===null?"Chưa xét":k===null?"Không chính phương":k+" × "+k,14);});s+=t(320,224,"a≤b · tổng "+N+" · cả hai số dương",13);return s+r(20,251,600,49,"#e0f2e7","#acd3bf",11)+t(35,281,"SỐ CẶP ĐẠT",14,"#47796d","start")+t(604,285,dem??"—",27,"#177d6b","end")}
const SH132={
 metric:{key:"dem",label:"Số cặp chính phương"},hook:"Chỉ xét a là bình phương dương không vượt N/2; b=N−a cũng phải là bình phương dương.",
 concept:[{title:"Chính phương dương",text:"1,4,9,16,… là k² với k nguyên dương. 0 không tính."},{title:"Tổng và thứ tự",text:"Từ a xác định b=N−a. Chỉ xét a≤b để không đếm cặp hai lần."},{title:"Cặp bằng nhau",text:"a=b được phép nếu cả hai chính phương. Ví dụ N=2 có (1,1)."}],
 strategy:[{title:"Tạo bảng số chính phương",formula:"while k*k<=N: cp.append(k*k)",text:"Tạo hữu hạn các bình phương dương đến N, không cần import."},{title:"Thử a nhỏ hơn",formula:"while 2*k*k<=N: a=k*k",text:"Tính b=N−a; nếu b có trong cp thì đạt."},{title:"Đếm và in",formula:"if b in cp: dem+=1",text:"Mỗi cặp chỉ đếm một lần."}],
 python:`N = int(input())
cp = []
k = 1
while k*k <= N:
    cp.append(k*k)
    k = k + 1
dem = 0
k = 1
while 2*k*k <= N:
    a = k*k
    b = N - a
    if b in cp:
        dem = dem + 1
    k = k + 1
print(dem)`,
 parse(raw){let a=exact(raw,1)[0];if(a.length!==1||a[0]<1||a[0]>5000)throw Error("N từ 1 đến 5000.");return a[0]},
 trace(N){let a=null,b=null,root=null,ok=false,dem=null,cp=[],frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N,so_cp:cp.length,a:a??"—",b:b??"—",...(root===null?{}:{can_a:root,hop_le:ok?"YES":"NO"}),...(dem===null?{}:{dem})},squarePairSvg(N,a,b,root,ok,dem,title)));add(1,"Đọc tổng N","Tìm hai bình phương có tổng "+N+".");for(let k=1;k*k<=N;k++)cp.push(k*k);add(6,"Tạo bảng chính phương","Có "+cp.length+" bình phương dương không vượt N.");dem=0;add(8,"Khởi tạo","Chưa có cặp đạt.");let candidates=cp.filter(v=>v<=N-v),prev=-1;for(let j=0;j<candidates.length;j++){a=candidates[j];b=N-a;root=Math.sqrt(a);ok=cp.includes(b);if(ok)dem++;if(j<4||j>=candidates.length-3||(ok&&dem===1)){let skip=j-prev-1;add(ok?13:12,skip?"Gộp "+(skip+1)+" ứng viên":"Xét "+a+" + "+b,(skip?"Đã kiểm đủ "+(skip+1)+" bình phương kế tiếp. ":"")+"Cặp cuối "+(ok?"đạt.":"không đạt.")+" Tổng cặp "+dem+".");prev=j;}}add(15,"In số cặp","Có "+dem+" cặp chính phương.");return{output:String(dem),frames}},
 quiz:[quiz("1 có phải chính phương dương?","Có","1=1×1."),quiz("Với N=2 và a=1, b=?",1,"2−1=1."),quiz("Có bao nhiêu cặp?",1,"(1,1) được phép.")],
 mistake:{wrong:"Cho phép chỉ a<b.",why:"Đề cho phép a=b; N=2 có (1,1).",input:"2",wrongOutput:"0"},
 challenge:test("5000","3","(100,4900), (1156,3844), (2500,2500)."),
 tests:[test("2","1","Ví dụ 1."),test("50","2","Ví dụ 2."),test("1","0","Không có hai số dương."),test("3","0","Không có."),test("4","0","Không tính 0²."),test("5","1","1+4."),test("8","1","4+4."),test("10","1","1+9."),test("25","1","9+16."),test("65","2","1+64,16+49."),test("5000","3","Cận max.")]
};
function bitsSvg(S,i,old,val,caption){let s=bg("Tín hiệu nhị phân · nhân đôi rồi cộng bit",caption)+r(20,79,600,150,"#fff","#a9ced9",15);let start=i===null?0:Math.max(0,Math.min(i-3,S.length-8)),end=Math.min(S.length,start+8);for(let j=start;j<end;j++){let x=35+(j-start)*71,done=i!==null&&j<=i,active=j===i;s+=`<g data-pos="${j}" data-bit="${S[j]}" data-done="${done?1:0}">`+t(x+32,100,j+1,12)+r(x,111,64,58,active?"#91ddc4":done?"#cbeadd":"#dfeaf3",active?"#268e7d":"#aecbd5",9)+t(x+32,147,S[j],28)+"</g>"}s+=t(320,207,"Hiện bit "+(start+1)+"–"+end+" / "+S.length+" · trái sang phải",13);return s+r(20,242,600,58,"#e0f2e7","#aad4bf",11)+t(35,263,i===null?"GIÁ TRỊ HIỆN TẠI":old+" × 2 + "+S[i],String(old).length>9?12:15,"#47796c","start")+t(604,286,val??"—",String(val??"").length>10?21:27,"#157d6b","end")}
const CS020={
 preserveRaw:true,metric:{key:"gia_tri",label:"Giá trị thập phân"},hook:"Đọc bit từ trái sang phải, nhân đôi giá trị đang có rồi cộng bit mới.",
 concept:[{title:"Xâu nhị phân",text:"Chỉ ký tự 0 và 1, kể cả các số 0 ở đầu. Không đọc thành số thập phân trước khi đổi."},{title:"Dịch một hàng",text:"Trong hệ hai, thêm một chữ số bên phải nghĩa là nhân giá trị cũ với 2 rồi cộng chữ số mới."},{title:"Số lớn",text:"40 bit tối đa 2^40−1 = 1099511627775, vẫn tính chính xác bằng số nguyên; không dùng phép dịch 32-bit JavaScript."}],
 strategy:[{title:"Khởi tạo",formula:"gia_tri=0",text:"Đọc nguyên xâu S."},{title:"Quét bit",formula:"gia_tri=gia_tri*2+int(bit)",text:"Nhân đôi rồi cộng 0 hoặc 1."},{title:"In kết quả",formula:"print(gia_tri)",text:"Một số nguyên, bỏ các số 0 đầu theo giá trị thập phân."}],
 python:`S = input()
gia_tri = 0
for bit in S:
    gia_tri = gia_tri * 2 + int(bit)
print(gia_tri)`,
 parse(raw){let S=String(raw).replace(/\r?\n$/,"");if(S.length<1||S.length>40||/[^01]/.test(S))throw Error("S gồm 1–40 ký tự 0 hoặc 1.");return S},
 trace(S){let i=null,old=null,val=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{S,i:i??"—",...(val===null?{}:{gia_tri:val}),...(i===null?{}:{bit:S[i],truoc:old})},bitsSvg(S,i,old,val,title)));add(1,"Đọc xâu","Có "+S.length+" bit.");val=0;add(2,"Khởi tạo","Giá trị ban đầu 0.");let prev=-1;for(i=0;i<S.length;i++){old=val;val=val*2+Number(S[i]);if(i<5||i>=S.length-3){let skip=i-prev-1;add(4,skip?"Gộp "+(skip+1)+" bit":"Đọc bit "+(i+1),(skip?"Đã tính đủ bit "+(prev+2)+" đến "+(i+1)+". ":"")+old+"×2+"+S[i]+"="+val+".");prev=i;}}i=S.length-1;add(5,"In giá trị","Kết quả thập phân "+val+".");return{output:String(val),frames}},
 quiz:[quiz("Bit đầu của 1011?",1,"Chữ số đầu tiên."),quiz("Sau đọc 10, giá trị bằng?",2,"1×2+0."),quiz("Giá trị cuối của 1011?",11,"Nhân đôi và cộng lần lượt.")],
 mistake:{wrong:"Cộng các bit thay vì nhân đôi rồi cộng.",why:"Các vị trí có trọng số khác nhau.",input:"1011",wrongOutput:"3"},
 challenge:test("1".repeat(40),"1099511627775","40 bit 1, giá trị tối đa."),
 tests:[test("1011","11","Ví dụ 1."),test("11010","26","Ví dụ 2."),test("0","0","Một bit 0."),test("1","1","Một bit 1."),test("0000","0","Toàn 0."),test("00101","5","Giữ số 0 đầu."),test("10","2","Hai bit."),test("100000000000000000000000000000000","4294967296","Vượt 32 bit."),test("1".repeat(40),"1099511627775","Max 40 bit."),test("0".repeat(39)+"1","1","40 bit, chỉ cuối 1.")]
};
function lostSvg(a,i,x,odd,lost,total,caption){let s=bg("Tách đôi · phần giá trị đã mất",caption)+r(20,78,600,153,"#fff","#a9ced9",15);if(i!==null){let pathVals=[x],v=x;while(v%2===0){v/=2;pathVals.push(v)}let shown=pathVals.length<=7?pathVals:[...pathVals.slice(0,3),"…",...pathVals.slice(-3)];shown.forEach((d,j)=>{let px=35+j*81;s+=r(px,116,72,56,d===odd?"#a9dfca":"#dcebf3","#aacbd5",8)+t(px+36,149,d,String(d).length>5?14:21);});s+=t(320,101,"Phần tử "+(i+1)+" / "+a.length+" · "+x,14)+t(320,208,"Giá trị gốc − số lẻ cuối = "+lost,16);}else s+=t(320,159,"Chờ xử lý phần tử đầu",18);return s+r(20,243,600,57,"#dff2e7","#acd3bf",11)+t(35,276,"TỔNG PHẦN ĐÃ MẤT",14,"#48786c","start")+t(604,286,total??"—",String(total??"").length>9?22:27,"#187d6b","end")}
const DS157={
 metric:{key:"tong",label:"Tổng phần đã mất"},hook:"Giữ số ban đầu, chia bản sao cho 2 tới khi lẻ, rồi cộng hiệu số ban đầu trừ số lẻ cuối.",
 concept:[{title:"Đưa về lẻ",text:"Nếu y chẵn, y//2; lặp tới khi y lẻ. Số đã lẻ không đổi."},{title:"Giữ số gốc",text:"Không làm mất x. Hiệu x−y là phần giá trị đã mất, không phải số lần chia."},{title:"Cộng mọi phần tử",text:"Mỗi số góp đúng một hiệu. Tổng có thể lớn nhưng vẫn dưới 10^11."}],
 strategy:[{title:"Sao chép",formula:"for x in a: y=x",text:"x giữ nguyên."},{title:"Chia đến lẻ",formula:"while y%2==0: y=y//2",text:"Tất cả đầu vào dương nên dừng được."},{title:"Cộng hiệu",formula:"tong=tong+x-y",text:"Hiệu không âm. Cuối cùng in tong."}],
 python:`N = int(input())
a = list(map(int,input().split()))
tong = 0
for x in a:
    y = x
    while y % 2 == 0:
        y = y // 2
    tong = tong + x - y
print(tong)`,
 parse(raw){let [h,a]=exact(raw,2);if(h.length!==1||h[0]<1||h[0]>100000||a.length!==h[0]||a.some(x=>x<1||x>1000000))throw Error("N 1–100000; đúng N số dương từ 1–1000000.");return a},
 trace(a){let i=null,x=null,y=null,tong=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N:a.length,i:i??"—",...(x===null?{}:{x,y,phan_mat:x-y}),...(tong===null?{}:{tong})},lostSvg(a,i,x,y,x===null?null:x-y,tong,title)));add(2,"Đọc dãy","Có "+a.length+" phần tử.");tong=0;add(3,"Khởi tạo","Tổng mất bằng 0.");let prev=-1;for(i=0;i<a.length;i++){x=a[i];y=x;let k=0;while(y%2===0){y/=2;k++;}tong+=x-y;if(i<4||i>=a.length-3){let skip=i-prev-1;add(8,skip?"Gộp "+(skip+1)+" phần tử":"Xét số thứ "+(i+1),(skip?"Đã xử lý đủ vị trí "+(prev+2)+" đến "+(i+1)+". ":"")+"Số "+x+" chia "+k+" lần còn "+y+"; mất "+(x-y)+".");prev=i;}}i=a.length-1;add(9,"In tổng","Tổng phần mất "+tong+".");return{output:String(tong),frames}},
 quiz:[quiz("Số 1 đã lẻ, mất bao nhiêu?",0,"1−1=0."),quiz("Số 8 chia đến lẻ còn?",1,"8→4→2→1."),quiz("Tổng phần mất của 1,2,4,8?",11,"0+1+3+7.")],
 mistake:{wrong:"Cộng số lần chia cho 2.",why:"Đề hỏi chênh lệch giá trị, không phải số bước.",input:"4\n1 2 4 8",wrongOutput:"6"},
 challenge:test("3\n1000000 524288 999999","1508662","984375+524287+0."),
 tests:[test("4\n1 2 4 8","11","Ví dụ 1."),test("1\n2","1","Ví dụ 2."),test("1\n1","0","Số lẻ."),test("1\n3","0","Đã lẻ."),test("1\n6","3","6→3."),test("1\n12","9","12→6→3."),test("1\n1000000","984375","Lẻ cuối 15625."),test("3\n1 3 5","0","Toàn lẻ."),test("3\n1000000 524288 999999","1508662","Cận lớn."),test("2\n10 14","12","5+7.")]
};
function ringSvg(S,T,chan,le,steps,fin,caption){let s=bg("Vòng sáu bóng · dịch 1 rồi 2",caption)+r(20,79,274,222,"#fff","#aaceda",15),cx=157,cy=183,R=78;s+=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#9abecb" stroke-width="3"/>`;for(let j=1;j<=6;j++){let ang=(j-1)*Math.PI/3,x=cx+R*Math.sin(ang),y=cy-R*Math.cos(ang),active=j===(fin??S);s+=`<g data-bong="${j}" data-lit="${active?1:0}"><circle cx="${x}" cy="${y}" r="23" fill="${active?"#ffd76e":"#c7dce9"}" stroke="${active?"#d7ab4d":"#9abac9"}" stroke-width="2"/>`+t(x,y+6,j,19)+"</g>"}s+=t(cx,183,fin===null?"Ban đầu":"Sau T giây",14)+t(cx,202,fin??S,24,"#1b7c6b");s+=r(308,79,312,222,"#e0f3e7","#acd3bf",15)+t(464,106,"T = "+T+" giây",15)+t(325,135,"Giây lẻ",13,"#48796c","start")+t(602,135,le??"—",22,"#1a7e6b","end")+t(325,168,"Giây chẵn",13,"#48796c","start")+t(602,168,chan??"—",22,"#1a7e6b","end")+t(325,202,"Tổng bước",13,"#48796c","start")+t(602,202,steps??"—",22,"#1a7e6b","end")+t(464,240,"Giây lẻ +1 · giây chẵn +2",13)+t(464,272,fin===null?"Chưa tìm":"BONG "+fin,25,"#187e6b");return s}
const CK020={
 metric:{key:"tong_buoc",label:"Tổng bước dịch"},hook:"Đếm số giây lẻ và chẵn, gộp tổng bước dịch rồi lấy modulo 6 để tìm bóng sáng.",
 concept:[{title:"Giây thứ nhất",text:"Giây 1 lẻ, dịch 1 bóng. Giây 2 chẵn, dịch 2 bóng. Mỗi cặp hai giây dịch 3 bóng."},{title:"Đếm bước",text:"Số giây chẵn T//2, số giây lẻ T−T//2. Tổng bước bằng lẻ+2×chẵn."},{title:"Quay vòng sáu bóng",text:"Bóng tính từ 1 tới 6. Chuyển về chỉ số 0..5 bằng S−1, cộng bước, lấy dư 6, cộng 1."}],
 strategy:[{title:"Đọc S,T",formula:"chan=T//2; le=T-chan",text:"Không cần chạy từng giây."},{title:"Tổng bước",formula:"tong_buoc=le+2*chan",text:"Giây lẻ một bước, giây chẵn hai bước."},{title:"Tìm bóng sáng",formula:"bong=(S-1+tong_buoc)%6+1",text:"In BONG X đúng chữ in hoa."}],
 python:`S = int(input())
T = int(input())
chan = T // 2
le = T - chan
tong_buoc = le + 2 * chan
bong = (S - 1 + tong_buoc) % 6 + 1
print("BONG", bong)`,
 parse(raw){let rows=exact(raw,2);if(rows.some(r=>r.length!==1))throw Error("Mỗi dòng đúng một số.");let [S,T]=rows.flat();if(S<1||S>6||T<1||T>1000000)throw Error("S từ 1–6; T từ 1–1000000.");return [S,T]},
 trace([S,T]){let chan=null,le=null,steps=null,fin=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{S,T,...(chan===null?{}:{chan}),...(le===null?{}:{le}),...(steps===null?{}:{tong_buoc:steps}),...(fin===null?{}:{bong:fin})},ringSvg(S,T,chan,le,steps,fin,title)));add(2,"Đọc vị trí và thời gian","Bóng đầu "+S+".");chan=Math.floor(T/2);add(3,"Đếm giây chẵn","Có "+chan+" giây chẵn.");le=T-chan;add(4,"Đếm giây lẻ","Có "+le+" giây lẻ.");steps=le+2*chan;add(5,"Gộp bước dịch","Tổng "+steps+" bước quanh vòng.");fin=(S-1+steps)%6+1;add(6,"Tìm bóng sáng","Bóng "+fin+" đang sáng.");add(7,"In kết quả","In BONG "+fin+".");return{output:"BONG "+fin,frames}},
 quiz:[quiz("T=3 có bao nhiêu giây lẻ?",2,"Giây 1 và 3."),quiz("Tổng bước dịch của 3 giây?",4,"1+2+1=4."),quiz("Từ bóng 1 tiến 4 bước đến bóng?",5,"1→2→3→4→5.")],
 mistake:{wrong:"Dùng (S+tong_buoc)%6.",why:"Có thể in bóng 0; phải chuyển chỉ số 0-based rồi cộng lại 1.",input:"3\n2",wrongOutput:"BONG 0"},
 challenge:test("6\n1000000","BONG 6","Mỗi 4 giây đủ 6 bước, T chia hết 4."),
 tests:[test("1\n3","BONG 5","Ví dụ 1."),test("4\n4","BONG 4","Ví dụ 2."),test("1\n1","BONG 2","Giây lẻ."),test("6\n1","BONG 1","Qua vòng."),test("3\n2","BONG 6","Không in 0."),test("6\n2","BONG 3","Qua vòng."),test("2\n3","BONG 6","T lẻ."),test("5\n4","BONG 5","Đủ vòng."),test("6\n1000000","BONG 6","T max."),test("1\n999999","BONG 5","T lẻ gần max.")]
};
const lessons={SH132,CS020,DS157,CK020};if(typeof module==="object"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis)
