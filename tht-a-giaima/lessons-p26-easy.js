/* Trang 26: CK132 XK061 TG082 DL061. */
(function(root){
"use strict";
const P={ink:"#173b54",muted:"#46697d",blue:"#2d66bb",teal:"#14796a",gold:"#a76725",red:"#a84151",purple:"#77529d"};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"})[c]);
const t=(x,y,v,size=16,c=P.ink,anchor="start",weight=700)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${c}" text-anchor="${anchor}" font-weight="${weight}">${esc(v)}</text>`;
const r=(x,y,w,h,fill,stroke="none",rx=10)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/>`;
const l=(x1,y1,x2,y2,c,width=2,dash="")=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${width}" stroke-linecap="round" ${dash?'stroke-dasharray="'+dash+'"':""}/>`;
const mark=(d,c,width=2.5)=>`<path d="${d}" class="cross-highlight" data-draw="true" pathLength="1" fill="none" stroke="${c}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
const f=(line,title,detail,vars,svg)=>({line,title,detail,vars:{...vars},svg});
const test=(input,output,why)=>({input,output,why});
const shell=(title,sub,c)=>r(1,1,638,318,"#edf6fa","#bdd5e5",24)+r(24,18,7,30,c,"none",4)+t(44,39,title,19,c)+t(44,57,sub,12,P.muted);
const chip=(x,y,w,title,value,c)=>r(x,y,w,47,"#fff","#c5dce8",11)+t(x+10,y+15,title,11,P.muted)+t(x+10,y+36,value,String(value).length>12?15:String(value).length>9?17:21,c);
const footer=(v,c=P.teal)=>r(24,277,592,28,"#fff","#c7dce6",9)+t(320,295,v,12,c,"middle");
function range(x,min,max,label){if(!Number.isSafeInteger(x)||x<min||x>max)throw Error(label+" phải từ "+min+" đến "+max+".");return x;}
function int(s,min,max,label){if(!/^\d+$/.test(s))throw Error(label+" phải là số nguyên.");return range(Number(s),min,max,label);}
function stripTerm(raw){if(typeof raw!=="string")throw Error("Dữ liệu phải là văn bản.");return raw.endsWith("\r\n")?raw.slice(0,-2):raw.endsWith("\n")||raw.endsWith("\r")?raw.slice(0,-1):raw;}
function lines(raw,n){const a=stripTerm(raw).split(/\r\n?|\n/);if(a.length!==n)throw Error("Cần đúng "+n+" dòng dữ liệu.");return a;}
function tokens(s,n){const a=s.trim().split(/\s+/);if(a.length!==n)throw Error("Cần đúng "+n+" số.");return a;}
function rows(raw){return stripTerm(raw).split(/\r\n?|\n/);}
function circleSeats(n,k,need=null,ok=null){let q=shell("GHẾ VÒNG TRÒN · NGỒI CÁCH","Hai bạn khác nhau ngồi kế nhau trên vòng cần một ghế trống.",P.purple)+chip(24,70,180,"SỐ GHẾ N",n,P.blue)+chip(215,70,180,"SỐ BẠN K",k,P.gold)+chip(406,70,210,"GHẾ CẦN ÍT NHẤT",need===null?"—":need,P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 if(n<=18){let cx=320,cy=197,rx=180,ry=46;for(let i=0;i<n;i++){let a=i*2*Math.PI/n-Math.PI/2,x=cx+rx*Math.cos(a),y=cy+ry*Math.sin(a),occupied=ok===true&&(k===1?i===0:i%2===0&&i/2<k);q+=r(x-13,y-10,26,20,occupied?"#9bd9c7":"#e4edf5",occupied?P.teal:"#bed5e3",5)+t(x,y+4,i+1,10,P.ink,"middle");}q+=t(320,201,ok===true?"Một cách xếp":ok===false?"Không đủ":"Vòng ghế",12,P.muted,"middle");}
 else{let total=need===null?n:Math.max(n,need),w=520;q+=r(60,171,w*n/total,23,"#bdd7e8","none",5)+t(60,162,"Số ghế hiện có: "+n,12,P.blue);if(need!==null){q+=r(60,218,w*k/total,21,"#9bd9c7","none",4);if(need>k)q+=r(60+w*k/total,218,w*(need-k)/total,21,"#f3d9a5","none",4);q+=t(60,211,"Cần "+k+" ghế ngồi"+(need>k?" + "+(need-k)+" ghế trống":""),12,P.ink);}}
 return q+footer(ok===null?"Kiểm số ghế; vòng lớn dùng thanh số lượng.":k===1?"YES · một bạn không có cặp hai bạn khác nhau.":ok?"YES · xen kẽ người và ghế trống.":"NO · không đủ một ghế trống cho mỗi bạn.",P.purple);
}
const CK132={
 metric:{key:"can",label:"Số ghế tối thiểu"},strictOutput:true,hook:"Với từ hai bạn trở lên, mỗi bạn cần một ghế trống theo vòng; riêng một bạn chỉ cần một ghế.",
 concept:[{title:"Vòng khép kín",text:"Ghế cuối và ghế đầu cũng kề nhau; không thể giải như hàng thẳng."},{title:"Ghế trống xen kẽ",text:"K≥2 thì cần ít nhất K ghế ngồi và K ghế trống."},{title:"Trường hợp một bạn",text:"Không có hai bạn khác nhau phải cách nhau; chỉ cần một ghế."}],
 strategy:[{title:"Đọc N,K",formula:"n = int(input()); k = int(input())",text:"Hai dòng riêng."},{title:"Tính số ghế cần",formula:"can = 1 if k == 1 else 2 * k",text:"Một bạn là trường hợp đặc biệt."},{title:"So và in",formula:"if n >= can",text:"Đủ ghế thì YES; nếu không NO."}],
 python:"n = int(input())\nk = int(input())\nif k == 1:\n    can = 1\nelse:\n    can = 2 * k\nif n >= can:\n    ket_qua = 'YES'\nelse:\n    ket_qua = 'NO'\nprint(ket_qua)",
 parse(raw){const z=lines(raw,2);return z.map((s,i)=>int(tokens(s,1)[0],1,1000,["N","K"][i]));},
 trace(d){let [n,k]=d,can=k===1?1:2*k,ok=n>=can,ket_qua=ok?"YES":"NO";return {output:ket_qua,frames:[f(2,"Đọc ghế và bạn","Có "+n+" ghế, "+k+" bạn.",{n,k},circleSeats(n,k)),f(k===1?4:6,"Số ghế cần","Ít nhất "+can+" ghế.",{n,k,can},circleSeats(n,k,can)),f(ok?8:10,"So với số ghế",ket_qua,{n,k,can,ket_qua},circleSeats(n,k,can,ok)),f(11,"In kết quả",ket_qua,{n,k,can,ket_qua,output:ket_qua},circleSeats(n,k,can,ok))]};},
 quiz:[{prompt:"Ví dụ 1 có mấy ghế?",answer:"1",why:"N=1."},{prompt:"Cần xếp mấy bạn?",answer:"1",why:"K=1."},{prompt:"Có xếp được không?",answer:"YES",why:"Một bạn chỉ cần một ghế."}],
 mistake:{wrong:"Luôn yêu cầu N≥2K.",why:"Một bạn không cần ghế trống để tách khỏi bạn khác.",input:"1\n1",wrongOutput:"NO"},
 challenge:test("5\n3","NO","Ba bạn cần 6 ghế theo vòng."),
 tests:[test("1\n1","YES","Ví dụ 1."),test("1\n2","NO","Ví dụ 2."),test("2\n1","YES","Một bạn."),test("2\n2","NO","Không trống."),test("3\n2","NO","Vòng lẻ."),test("4\n2","YES","Xen kẽ."),test("5\n2","YES","Dư ghế."),test("6\n3","YES","Vừa đủ."),test("1000\n500","YES","Biên lớn."),test("1000\n501","NO","Thiếu hai ghế.")]
};
const glyph=c=>{const v=c.codePointAt(0);return v<32||v>=127&&v<=159||v===0xfffe||v===0xffff||/\p{Mark}|\p{Cf}/u.test(c)?"U+"+v.toString(16).toUpperCase():c;};
function charsScene(a,i=null,dem=null,skip=0){let n=a.length,q=shell("KÝ TỰ KỀ NHAU · CẶP TRÙNG","Đếm cặp liền nhau, cho phép chồng vị trí như bbb có 2 cặp.",P.blue)+chip(24,70,180,"ĐỘ DÀI XÂU",n,P.blue)+chip(215,70,180,"CẶP ĐÃ XÉT",i===null?0:i+1,P.gold)+chip(406,70,210,"CẶP GIỐNG",dem===null?"—":dem,P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 const ix=n<=9?Array.from({length:n},(_,j)=>j):[...new Set([0,1,n-2,n-1,...(i===null?[]:[Math.max(0,i-1),i,i+1])])].sort((a,b)=>a-b),step=Math.min(64,540/ix.length),x0=320-(ix.length-1)*step/2;
 ix.forEach((j,z)=>{let x=x0+z*step,sel=i!==null&&(j===i||j===i+1),g=glyph(a[j]);q+=r(x-step*.43,160,step*.86,48,sel?"#cbe5f4":"#e8f0f6",sel?P.blue:"#c1d8e5",7)+t(x,191,g,g.length>3?9:22,P.ink,"middle")+t(x,223,j,10,P.muted,"middle");if(z&&j-ix[z-1]>1)q+=t(x-step/2,151,"…",11,P.muted,"middle");});
 if(i!==null){let x=x0+ix.indexOf(i)*step,yes=a[i]===a[i+1];q+=mark("M "+x+" 233 H "+(x+step),yes?P.teal:P.red,3)+t(320,252,yes?"Giống nhau · cộng 1":"Khác nhau · không cộng",13,yes?P.teal:P.red,"middle");}
 return q+footer(skip?"Gộp "+skip+" cặp giữa; số đếm đúng.":"Ký tự đặc biệt có thể ghi U+…; không đổi nội dung.",P.blue);
}
const XK061={
 metric:{key:"dem",label:"Số cặp giống nhau"},preserveRaw:true,hook:"So từng ký tự với ký tự kế bên, không bỏ qua cặp chồng nhau.",
 concept:[{title:"Chỉ số liền kề",text:"Cặp i và i+1, i từ 0 tới độ dài−2."},{title:"So đúng ký tự",text:"Phân biệt chữ hoa/thường và ký tự Unicode, không tự chuẩn hóa."},{title:"Chồng nhau",text:"Trong bbb, xét cả cặp 0–1 và 1–2; được 2."}],
 strategy:[{title:"Đọc xâu",formula:"s = input()",text:"Xâu không chứa khoảng trắng; độ dài ít nhất 2."},{title:"Duyệt cặp",formula:"for i in range(len(s) - 1)",text:"Mỗi cặp một lần."},{title:"Cộng và in",formula:"if s[i] == s[i + 1]: dem += 1",text:"Đếm mọi cặp giống nhau."}],
 python:"s = input()\ndem = 0\nfor i in range(len(s) - 1):\n    if s[i] == s[i + 1]:\n        dem += 1\nprint(dem)",
 parse(raw){let s=lines(raw,1)[0],a=Array.from(s);if(a.length<2||a.length>100000||/[\p{White_Space}\x1c-\x1f]/u.test(s))throw Error("S cần 2–100000 ký tự và không chứa khoảng trắng.");return s;},
 trace(s){let a=Array.from(s),dem=0,prev=-1,F=[f(1,"Đọc xâu","Có "+a.length+" ký tự.",{s},charsScene(a)),f(2,"Khởi tạo","Chưa đếm cặp.",{dem},charsScene(a,null,dem))];for(let i=0;i<a.length-1;i++){let yes=a[i]===a[i+1];if(yes)dem++;if(a.length<=12||i<4||i>=a.length-4){let skip=i-prev-1;F.push(f(yes?5:4,"So cặp "+i,(skip?"Gộp "+skip+" cặp giữa. ":"")+(yes?"Hai ký tự giống nhau.":"Hai ký tự khác nhau."),{i,dem},charsScene(a,i,dem,skip)));prev=i;}}let output=String(dem);F.push(f(6,"In số cặp",output,{i:a.length-2,dem,output},charsScene(a,a.length-2,dem)));return {output,frames:F};},
 quiz:[{prompt:"Ví dụ 1 có mấy ký tự?",answer:"6",why:"aabbba gồm 6."},{prompt:"Trong đoạn bbb có mấy cặp bb?",answer:"2",why:"Hai cặp chồng nhau."},{prompt:"Tổng cặp giống trong ví dụ 1?",answer:"3",why:"aa,bb,bb."}],
 mistake:{wrong:"Sau khi gặp cặp giống thì nhảy 2.",why:"Sẽ bỏ cặp chồng nhau.",input:"bbb",wrongOutput:"1"},
 challenge:test("aAAaa","2","AA và aa, a khác A."),
 tests:[test("aabbba","3","Ví dụ 1."),test("xxyyz","2","Ví dụ 2."),test("aa","1","Một cặp."),test("ab","0","Khác nhau."),test("bbb","2","Chồng nhau."),test("aA","0","Phân biệt hoa."),test("111","2","Chữ số."),test("éé","1","Unicode."),test("😀😀a","1","Hai code point emoji bằng nhau."),test("éé","0","Không tự chuẩn hóa ký tự tổ hợp.")]
};
function clips(s,k,so=null,cuoi=null){let q=shell("DẢI PHIM · CẮT CLIP","Các clip nối tiếp nhau, clip cuối không rỗng.",P.teal)+chip(24,70,180,"PHIM (giây)",s,P.blue)+chip(215,70,180,"SỐ CLIP",so===null?"—":so,P.gold)+chip(406,70,210,"CLIP CUỐI (giây)",cuoi===null?"—":cuoi,P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 q+=r(39,156,562,18,"#bcd8e8","none",4)+t(39,148,"0",11,P.muted)+t(601,148,s+" s",11,P.muted,"end");
 if(so!==null){let ids=so<=7?Array.from({length:so},(_,j)=>j+1):[1,2,so-1,so],step=550/ids.length;ids.forEach((j,z)=>{let x=45+z*step,len=Math.min(k,s-(j-1)*k);q+=r(x,192,step*.87,48,j===so?"#a6d9c6":"#e1ebf5",j===so?P.teal:"#bed5e5",7)+t(x+step*.435,209,"Clip "+j,10,P.muted,"middle")+t(x+step*.435,228,j===so&&cuoi===null?"?":len+" s",14,P.ink,"middle");if(z&&j-ids[z-1]>1)q+=t(x-5,245,"…",11,P.muted,"middle");});}
 return q+footer(cuoi===null?"Các ô là nhãn clip; dải trên biểu thị toàn thời lượng.":"Clip cuối dài "+cuoi+" giây; tổng mọi clip là "+s+" giây.",P.teal);
}
const TG082={
 metric:{key:"so_clip",label:"Số clip"},hook:"Chia lấy thương, phần dư tạo thêm một clip; chia hết thì clip cuối dài đủ K.",
 concept:[{title:"Clip nối tiếp",text:"Mỗi clip dài tối đa K giây, các đoạn không chồng nhau."},{title:"Chia làm tròn lên",text:"S//K clip đủ, nếu S%K>0 thêm một clip."},{title:"Clip cuối không rỗng",text:"Nếu dư 0 thì clip cuối vẫn dài K; nếu S<K thì chỉ một clip dài S."}],
 strategy:[{title:"Đọc thời lượng",formula:"s, k = map(int, input().split())",text:"Cùng đơn vị giây."},{title:"Đếm clip",formula:"so_clip = (s + k - 1) // k",text:"Làm tròn lên."},{title:"Tìm clip cuối",formula:"cuoi = s % k; if cuoi == 0: cuoi = k",text:"In số clip và độ dài clip cuối."}],
 python:"s, k = map(int, input().split())\nso_clip = (s + k - 1) // k\ncuoi = s % k\nif cuoi == 0:\n    cuoi = k\nprint(so_clip, cuoi)",
 parse(raw){let z=tokens(lines(raw,1)[0],2);return [int(z[0],10,100000,"S"),int(z[1],1,1000,"K")];},
 trace(d){let [s,k]=d,so_clip=Math.floor((s+k-1)/k),du=s%k,cuoi=du||k,output=so_clip+" "+cuoi;return {output,frames:[f(1,"Đọc thời lượng","Phim "+s+" giây, mỗi clip "+k+".",{s,k},clips(s,k)),f(2,"Đếm clip","Có "+so_clip+" clip.",{s,k,so_clip},clips(s,k,so_clip)),f(du===0?5:3,"Tìm clip cuối",du===0?"Chia hết, clip cuối dài K.":"Còn "+du+" giây.",{s,k,so_clip,cuoi},clips(s,k,so_clip,cuoi)),f(6,"In kết quả",output,{s,k,so_clip,cuoi,output},clips(s,k,so_clip,cuoi))]};},
 quiz:[{prompt:"Phim dài bao nhiêu giây trong ví dụ 1?",answer:"100",why:"S=100."},{prompt:"Có mấy clip đủ 30 giây?",answer:"3",why:"100//30=3."},{prompt:"Clip cuối dài bao nhiêu giây?",answer:"10",why:"100%30=10."}],
 mistake:{wrong:"Khi chia hết, in độ dài clip cuối bằng 0.",why:"Không tạo clip rỗng; clip cuối dài K.",input:"120 40",wrongOutput:"3 0"},
 challenge:test("10 1000","1 10","Phim ngắn hơn một clip."),
 tests:[test("100 30","4 10","Ví dụ 1."),test("120 40","3 40","Ví dụ 2."),test("10 1","10 1","Clip 1 giây."),test("10 10","1 10","Một clip đủ."),test("10 11","1 10","Một clip ngắn."),test("11 10","2 1","Clip cuối 1."),test("99 20","5 19","Phần dư."),test("100000 1","100000 1","Nhiều clip nhất."),test("100000 1000","100 1000","Chia hết biên."),test("99999 1000","100 999","Gần biên.")]
};
function cards(a,i=null,seen=null,dup=null,skip=0){let n=a.length,q=shell("PHIẾU MÃ · BẢNG ĐÃ GẶP","Mỗi mã mới được ghi một lần; mã gặp lại nghĩa là trùng.",P.purple)+chip(24,70,180,"N MÃ",n,P.blue)+chip(215,70,180,"SỐ MÃ KHÁC NHAU",seen===null?"—":seen,P.teal)+chip(406,70,210,"MÃ TRÙNG",dup===null?"—":dup,P.gold)+r(24,128,592,137,"#fff","#c7dce5",14);
 let ix=n<=7?Array.from({length:n},(_,j)=>j):[...new Set([0,1,n-1,...(i===null?[]:[Math.max(0,i-1),i])])].sort((a,b)=>a-b),step=Math.min(76,540/ix.length),x0=320-(ix.length-1)*step/2;ix.forEach((j,z)=>{let x=x0+z*step,sel=j===i;q+=r(x-step*.43,159,step*.86,60,sel&&dup!==null?"#f0d0d4":i!==null&&j<=i?"#d4ebe3":"#e7f0f7",sel?P.purple:"#c3d8e5",9)+t(x,181,"Phiếu "+(j+1),9,P.muted,"middle")+t(x,202,a[j],a[j]>99999?11:16,P.ink,"middle");if(z&&j-ix[z-1]>1)q+=t(x-step/2,233,"…",11,P.muted,"middle");});q+=t(320,247,dup!==null?"Phát hiện mã "+dup+" đã gặp":i===null?"Chờ kiểm":"Đã kiểm "+(i+1)+" mã",13,dup!==null?P.red:P.teal,"middle");
 return q+footer(skip?"Gộp "+skip+" mã giữa, bảng đã gặp vẫn cập nhật đủ.":"Màu xanh: đã kiểm; đỏ: mã trùng; … là phần gộp.",P.purple);
}
const DL061={
 metric:{key:"so_ma",label:"Số mã khác nhau"},strictOutput:true,hook:"Ghi nhớ những mã đã gặp. Nếu gặp lại một mã thì dừng và in YES.",
 concept:[{title:"Bảng ghi nhớ",text:"Tập hợp set chỉ lưu mỗi giá trị một lần, tra cứu nhanh."},{title:"Mã lặp",text:"Nếu x đã nằm trong tập thì từng có một phiếu giống x."},{title:"Dừng sớm",text:"Chỉ hỏi có hay không, nên tìm thấy một mã trùng là đủ."}],
 strategy:[{title:"Chuẩn bị",formula:"da_gap = set(); so_ma = 0",text:"Tập hợp rỗng và biến đếm số mã đã ghi."},{title:"Duyệt từng mã",formula:"if x in da_gap: ...",text:"Nếu gặp lại, đặt YES rồi dừng; nếu mới, thêm vào tập."},{title:"In kết quả",formula:"print(ket_qua)",text:"Không gặp trùng thì NO."}],
 python:"n = int(input())\na = list(map(int, input().split()))\nda_gap = set()\nso_ma = 0\nket_qua = 'NO'\nfor x in a:\n    if x in da_gap:\n        ket_qua = 'YES'\n        break\n    da_gap.add(x)\n    so_ma += 1\nprint(ket_qua)",
 parse(raw){let z=lines(raw,2),n=int(tokens(z[0],1)[0],2,100000,"N");return tokens(z[1],n).map(s=>int(s,1,1000000,"Mã"));},
 trace(a){let n=a.length,da_gap=new Set(),so_ma=0,ket_qua="NO",i=0,dup=null,prev=-1,F=[f(2,"Đọc mã","Có "+n+" phiếu.",{n},cards(a)),f(5,"Khởi tạo","Bảng đã gặp rỗng.",{n,so_ma,ket_qua},cards(a,null,0))];for(let j=0;j<n;j++){i=j;const x=a[j],hit=da_gap.has(x);if(hit){ket_qua="YES";dup=x;}else{da_gap.add(x);so_ma++;}if(n<=12||j<4||j>=n-3||hit){let skip=j-prev-1;F.push(f(hit?8:11,"Kiểm mã "+(j+1),(skip?"Gộp "+skip+" mã giữa. ":"")+(hit?"Mã "+x+" đã gặp.":"Ghi mã mới "+x+"."),{n,x,so_ma,ket_qua},cards(a,j,so_ma,dup,skip)));prev=j;}if(hit)break;}F.push(f(12,"In kết quả",ket_qua,{n,x:a[i],so_ma,ket_qua,output:ket_qua},cards(a,i,so_ma,dup)));return {output:ket_qua,frames:F};},
 quiz:[{prompt:"Ví dụ 1 có mấy phiếu?",answer:"5",why:"N=5."},{prompt:"Mã nào bị lặp?",answer:"9",why:"Mã 9 ở vị trí 2,4."},{prompt:"Kết quả?",answer:"YES",why:"Có ít nhất một mã trùng."}],
 mistake:{wrong:"Chỉ so hai phần tử liền kề.",why:"Mã trùng có thể cách xa nhau.",input:"5\n4 9 2 9 7",wrongOutput:"NO"},
 challenge:test("5\n1 2 3 4 1","YES","Mã đầu cũng xuất hiện ở cuối."),
 tests:[test("5\n4 9 2 9 7","YES","Ví dụ 1."),test("4\n3 8 1 5","NO","Ví dụ 2."),test("2\n1 1","YES","Trùng ngay."),test("2\n1 2","NO","Khác nhau."),test("3\n1 2 1","YES","Không kề."),test("3\n1 2 3","NO","Đều khác."),test("4\n4 4 4 4","YES","Toàn trùng."),test("2\n1000000 1000000","YES","Mã biên."),test("4\n1000000 999999 1 2","NO","Biên khác."),test("5\n8 3 2 1 8","YES","Trùng cuối.")]
};
const lessons={CK132,XK061,TG082,DL061};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
