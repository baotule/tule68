/* Trang 38: CK032 XK030 TG097 DL047. */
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
function broadcast(d,q=null,r0=null,tong=null,done=0){let [n,a,b,c]=d;let z=shell("TRẠM PHÁT · NHỊP 3 GIÂY","Mỗi vòng gửi lần lượt A,B,C byte, bắt đầu từ giây 1.",P.blue)+chip(24,70,180,"SỐ GIÂY N",n,P.blue)+chip(215,70,180,"CHU KỲ TRỌN",q===null?"—":q,P.gold)+chip(406,70,210,"TỔNG BYTE",tong===null?"—":tong,P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 [a,b,c].forEach((v,i)=>{let x=42+i*195;z+=r(x,155,168,79,["#d2e7f4","#d9ecdf","#f4e2bb"][i],i<done?P.teal:"#c4d9e5",10)+t(x+84,175,"Giây "+(i+1),12,P.muted,"middle")+t(x+84,207,v+" byte",22,P.ink,"middle");if(i<done)z+=mark("M "+(x+12)+" 240 H "+(x+156),P.teal,3);});
 return z+footer(q===null?"Một chu kỳ gồm ba lượng dữ liệu đã biết.":"Gộp "+q+" chu kỳ trọn; dư "+r0+" giây, đã cộng "+done+" giây lẻ.",P.blue);
}
const CK032={
 metric:{key:"tong",label:"Tổng byte đã gửi"},hook:"Gộp mỗi ba giây thành một vòng, rồi cộng dữ liệu của một hoặc hai giây dư.",
 concept:[{title:"Một vòng 3",text:"Giây 1 gửi A, giây 2 gửi B, giây 3 gửi C. Tổng một vòng A+B+C."},{title:"Chia nguyên và dư",text:"N//3 là số vòng trọn, N%3 là 0,1 hoặc 2."},{title:"Cộng dư theo thứ tự",text:"Dư ít nhất 1 cộng A; dư 2 cộng B nữa. Không cộng C khi vòng chưa trọn."}],
 strategy:[{title:"Tách số giây",formula:"q = n // 3; r = n % 3",text:"Tìm vòng và giây dư."},{title:"Cộng vòng trọn",formula:"tong = q * (a + b + c)",text:"Nhân số vòng với tổng mỗi vòng."},{title:"Cộng phần lẻ",formula:"if r >= 1: tong += a",text:"Nếu r==2 cộng b, sau đó in tổng."}],
 python:"n, a, b, c = map(int, input().split())\nq = n // 3\nr = n % 3\ntong = q * (a + b + c)\nif r >= 1:\n    tong += a\nif r == 2:\n    tong += b\nprint(tong)",
 parse(raw){let z=tokens(lines(raw,1)[0],4);return [int(z[0],1,1000000,"N"),...z.slice(1).map((s,i)=>int(s,1,10000,["A","B","C"][i]))];},
 trace(d){let [n,a,b,c]=d,q=Math.floor(n/3),r=n%3,tong=q*(a+b+c),done=0,F=[f(1,"Đọc dữ liệu","Một vòng ba giây.",{n,a,b,c},broadcast(d)),f(3,"Tách vòng","Có "+q+" vòng, dư "+r+" giây.",{n,a,b,c,q,r},broadcast(d,q,r)),f(4,"Cộng vòng trọn","Tổng "+tong+" byte.",{n,a,b,c,q,r,tong},broadcast(d,q,r,tong))];if(r>=1){tong+=a;done=1;F.push(f(6,"Cộng giây dư 1","Thêm "+a+" byte.",{n,a,b,c,q,r,tong},broadcast(d,q,r,tong,done)));}if(r===2){tong+=b;done=2;F.push(f(8,"Cộng giây dư 2","Thêm "+b+" byte.",{n,a,b,c,q,r,tong},broadcast(d,q,r,tong,done)));}let output=String(tong);F.push(f(9,"In tổng",output,{n,a,b,c,q,r,tong,output},broadcast(d,q,r,tong,done)));return {output,frames:F};},
 quiz:[{prompt:"Ví dụ 1 có mấy vòng trọn?",answer:"1",why:"5//3=1."},{prompt:"Dư mấy giây?",answer:"2",why:"5%3=2."},{prompt:"Tổng byte đã gửi?",answer:"90",why:"60+10+20."}],
 mistake:{wrong:"Cộng C thay vì A cho giây dư đầu.",why:"Vòng mới bắt đầu lại ở A.",input:"7 4 5 6",wrongOutput:"36"},
 challenge:test("8 2 3 5","25","2 vòng 10 byte và dư 2+3."),
 tests:[test("5 10 20 30","90","Ví dụ 1."),test("7 4 5 6","34","Ví dụ 2."),test("1 1 2 3","1","Giây đầu."),test("2 1 2 3","3","Hai giây."),test("3 1 2 3","6","Một vòng."),test("4 1 2 3","7","Dư một."),test("6 1 2 3","12","Hai vòng."),test("8 2 3 5","25","Dư hai."),test("1000000 10000 10000 10000","10000000000","Biên lớn."),test("999999 1 1 1","999999","Chia hết.")]
};
const abc="abcdefghijklmnopqrstuvwxyz";
function alphabet(s,i=null,seen=null,dem=null,skip=0,ok=null){let n=s.length,q=shell("BẢNG CHỮ CÁI · 26 Ô","Đánh dấu mỗi chữ một lần, bỏ qua dấu cách.",P.purple)+chip(24,70,180,"ĐỘ DÀI CÂU",n,P.blue)+chip(215,70,180,"ĐÃ GẶP",dem===null?"—":dem,P.teal)+chip(406,70,210,"KẾT QUẢ",ok===null?"—":ok?"YES":"NO",P.gold)+r(24,128,592,137,"#fff","#c7dce5",14);
 for(let j=0;j<26;j++){let x=40+(j%13)*43,y=144+Math.floor(j/13)*37,hit=seen?.[j],active=i!==null&&s[i]===abc[j];q+=r(x,y,38,31,hit?"#cdeada":"#e8f0f6",active?P.purple:"#bad4e5",6)+t(x+19,y+21,abc[j],17,P.ink,"middle");}
 q+=t(320,244,i===null?"Chưa đọc ký tự":s[i]===" "?"Vị trí "+(i+1)+" · dấu cách (bỏ qua)":"Vị trí "+(i+1)+" · chữ "+s[i],13,P.muted,"middle");
 return q+footer(skip?"Gộp "+skip+" ký tự giữa; bảng đánh dấu vẫn đầy đủ.":ok!==null?"Đã gặp "+dem+"/26 chữ cái.":"Xanh lục = đã gặp; ô nhạt = chưa gặp.",P.purple);
}
const XK030={
 metric:{key:"dem",label:"Số chữ cái phân biệt"},preserveRaw:true,strictOutput:true,hook:"Đánh dấu 26 chữ cái, chỉ tăng đếm khi lần đầu gặp một chữ; dấu cách bỏ qua.",
 concept:[{title:"Pangram",text:"Câu phải chứa đủ mọi chữ a…z, không yêu cầu thứ tự hay số lần lặp."},{title:"Dấu cách",text:"Giữ nguyên input, dấu cách không phải chữ cái nên không đếm. Câu toàn dấu cách vẫn hợp lệ nhưng NO."},{title:"Bảng 26 ô",text:"Chữ a có chỉ số 0, z là 25; mỗi ô ghi đã gặp hay chưa."}],
 strategy:[{title:"Chuẩn bị",formula:"co = [False] * 26",text:"26 cờ, ban đầu chưa gặp chữ nào."},{title:"Duyệt ký tự",formula:"j = ord(ch) - ord('a')",text:"Bỏ dấu cách. Chỉ đánh dấu và tăng đếm nếu chưa gặp."},{title:"Kiểm đủ",formula:"if dem == 26",text:"Đủ thì YES, nếu còn thiếu NO."}],
 python:"s = input()\nco = [False] * 26\ndem = 0\nfor ch in s:\n    if ch != ' ':\n        j = ord(ch) - ord('a')\n        if not co[j]:\n            co[j] = True\n            dem += 1\nif dem == 26:\n    ket_qua = 'YES'\nelse:\n    ket_qua = 'NO'\nprint(ket_qua)",
 parse(raw){let s=lines(raw,1)[0];if(s.length<1||s.length>10000||/[^a-z ]/.test(s))throw Error("S cần 1–10000 ký tự a–z hoặc dấu cách.");return s;},
 trace(s){let co=Array(26).fill(false),dem=0,j=null,prev=0,F=[f(1,"Đọc câu","Có "+s.length+" ký tự, gồm cả dấu cách.",{s},alphabet(s)),f(3,"Khởi tạo bảng","Chưa gặp chữ cái.",{co:co.slice(),dem},alphabet(s,null,co,dem))];for(let i=0;i<s.length;i++){let ch=s[i],fresh=false;if(ch!==" "){j=ch.charCodeAt(0)-97;if(!co[j]){co[j]=true;dem++;fresh=true;}}if(s.length<=12||i<4||i>=s.length-3){let skip=i-prev;F.push(f(ch===" "?5:fresh?9:7,"Xét ký tự "+(i+1),(skip?"Gộp "+skip+" ký tự giữa. ":"")+(ch===" "?"Dấu cách, bỏ qua.":fresh?"Chữ mới "+ch+".":"Chữ "+ch+" đã gặp."),{ch,...(j===null?{}:{j}),co:co.slice(),dem},alphabet(s,i,co,dem,skip)));prev=i+1;}}let ok=dem===26,ket_qua=ok?"YES":"NO",v={ch:s.at(-1),...(j===null?{}:{j}),co:co.slice(),dem,ket_qua};F.push(f(ok?11:13,"Kiểm đủ 26",ket_qua,v,alphabet(s,s.length-1,co,dem,0,ok)),f(14,"In kết quả",ket_qua,{...v,output:ket_qua},alphabet(s,s.length-1,co,dem,0,ok)));return {output:ket_qua,frames:F};},
 quiz:[{prompt:"Bảng chữ cái có mấy ô?",answer:"26",why:"a đến z."},{prompt:"Dấu cách có được đếm là chữ cái? Gõ NO hoặc YES.",answer:"NO",why:"Bỏ qua."},{prompt:"Ví dụ 1 có đủ bảng chữ cái?",answer:"YES",why:"Đủ cả 26."}],
 mistake:{wrong:"Chỉ kiểm câu có ít nhất 26 ký tự.",why:"Nhiều ký tự lặp vẫn thiếu chữ cái khác.",input:"aaaaaaaaaaaaaaaaaaaaaaaaaa",wrongOutput:"YES"},
 challenge:test(" abcdefghijklmnopqrstuvwxyz ","YES","Đủ 26 chữ, dấu cách đầu/cuối giữ nguyên."),
 tests:[test("the quick brown fox jumps over the lazy dog","YES","Ví dụ 1."),test("hoc sinh da nang yeu tin hoc tre","NO","Ví dụ 2."),test(" ","NO","Một dấu cách."),test("   ","NO","Toàn dấu cách."),test("a","NO","Một chữ."),test("abcdefghijklmnopqrstuvwxyz","YES","Đủ bảng."),test("abcdefghijklmnopqrstuvwxy","NO","Thiếu z."),test("zyxwvutsrqponmlkjihgfedcba","YES","Ngược thứ tự."),test(" abcdefghijklmnopqrstuvwxyz ","YES","Giữ khoảng trắng."),test("aaaaaaaaaaaaaaaaaaaaaaaaaa","NO","Lặp một chữ.")]
};
function calendar(k,week=null,r0=null,ngay=null,thu=null){let q=shell("LỊCH HỌC · BA BUỔI MỖI TUẦN","Buổi 1 ở ngày 1, Thứ Hai; học các thứ 2,4,6.",P.teal)+chip(24,70,180,"BUỔI K",k,P.blue)+chip(215,70,180,"TUẦN TRỌN TRƯỚC",week===null?"—":week,P.gold)+chip(406,70,210,"NGÀY",ngay===null?"—":ngay,P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 for(let j=0;j<7;j++){let x=38+j*81,learn=j%2===0&&j<5,sel=r0!==null&&j===r0*2;q+=r(x,158,75,64,sel?"#addec7":learn?"#dcebf5":"#edf1f3",sel?P.teal:"#c3d9e5",8)+t(x+37.5,178,j===6?"CN":"Thứ "+(j+2),12,P.ink,"middle")+t(x+37.5,204,learn?"Học":"Nghỉ",11,P.muted,"middle");if(sel)q+=mark("M "+(x+5)+" 233 H "+(x+70),P.teal,2);}
 return q+footer(week===null?"Minh họa một tuần 7 ngày, 3 buổi học.":ngay===null?"Gộp "+week+" tuần trước; vị trí buổi trong tuần "+(r0+1)+".":"Ngày "+ngay+" · Thứ "+thu+".",P.teal);
}
const TG097={
 metric:{key:"ngay",label:"Ngày kể từ khai giảng"},hook:"Mỗi tuần 3 buổi. Đếm từ buổi 1, tách số tuần trọn và vị trí buổi trong tuần.",
 concept:[{title:"Lịch 7 ngày",text:"Thứ Hai, Tư, Sáu là các độ lệch 0,2,4 ngày tính từ đầu tuần."},{title:"Đếm từ 1",text:"K−1 là số buổi đã qua trước buổi K; dùng chia 3."},{title:"Tính ngày và thứ",text:"Ngày=7×tuần+1+2r; thứ=2+2r."}],
 strategy:[{title:"Tách tuần",formula:"tuan = (k - 1) // 3; r = (k - 1) % 3",text:"r từ 0 đến 2."},{title:"Tính ngày",formula:"ngay = 7 * tuan + 1 + 2 * r",text:"Ngày khai giảng là 1."},{title:"Tính thứ và in",formula:"thu = 2 + 2 * r",text:"In ngày và mã thứ."}],
 python:"k = int(input())\ntuan = (k - 1) // 3\nr = (k - 1) % 3\nngay = 7 * tuan + 1 + 2 * r\nthu = 2 + 2 * r\nprint(ngay, thu)",
 parse(raw){return int(tokens(lines(raw,1)[0],1)[0],1,100000,"K");},
 trace(k){let tuan=Math.floor((k-1)/3),r=(k-1)%3,ngay=7*tuan+1+2*r,thu=2+2*r,output=ngay+" "+thu;return {output,frames:[f(1,"Đọc buổi K","Buổi "+k+".",{k},calendar(k)),f(3,"Tách tuần và vị trí","Có "+tuan+" tuần trước, vị trí "+(r+1)+".",{k,tuan,r},calendar(k,tuan,r)),f(5,"Tính ngày và thứ","Ngày "+ngay+", thứ "+thu+".",{k,tuan,r,ngay,thu},calendar(k,tuan,r,ngay,thu)),f(6,"In hai số",output,{k,tuan,r,ngay,thu,output},calendar(k,tuan,r,ngay,thu))]};},
 quiz:[{prompt:"Một tuần có mấy buổi?",answer:"3",why:"Thứ Hai,Tư,Sáu."},{prompt:"Ví dụ 1 nằm trong tuần thứ mấy (đếm từ 1)?",answer:"2",why:"Buổi 5 ở tuần 2."},{prompt:"Ngày của buổi 5?",answer:"10",why:"Ngày 8,10,12 thuộc tuần thứ hai."}],
 mistake:{wrong:"Dùng k//3 và k%3 thay vì k−1.",why:"Buổi đầu đếm từ 1, buổi 3 vẫn ở tuần đầu.",input:"3",wrongOutput:"8 2"},
 challenge:test("100000","233332 2","33333 tuần trước, r=0."),
 tests:[test("5","10 4","Ví dụ 1."),test("3","5 6","Ví dụ 2."),test("1","1 2","Khai giảng."),test("2","3 4","Buổi thứ hai."),test("4","8 2","Tuần mới."),test("6","12 6","Cuối tuần 2."),test("7","15 2","Tuần 3."),test("9","19 6","Cuối tuần 3."),test("99999","233329 6","Gần biên."),test("100000","233332 2","Biên.")]
};
function parity(a,i=null,ok=null,skip=0){let n=a.length,q=shell("ĐỘI HÌNH · XEN KẼ CHẴN LẺ","Mỗi cặp liền nhau phải khác tính chẵn/lẻ; hàng không khép vòng.",P.blue)+chip(24,70,180,"SỐ PHẦN TỬ",n,P.blue)+chip(215,70,180,"CẶP ĐÃ XÉT",i===null?0:i+1,P.gold)+chip(406,70,210,"KẾT QUẢ",ok===null?"—":ok?"YES":"NO",P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 let ix=n<=7?Array.from({length:n},(_,j)=>j):[...new Set([0,1,n-1,...(i===null?[]:[Math.max(0,i-1),i,i+1])])].sort((a,b)=>a-b),step=Math.min(75,530/ix.length),x0=320-(ix.length-1)*step/2;ix.forEach((j,k)=>{let x=x0+k*step,even=a[j]%2===0;q+='<circle cx="'+x+'" cy="161" r="8" fill="#d5ba9c"/>'+r(x-22,173,44,40,even?"#9cd7c6":"#ecf3f8",j===i||j===i+1?P.blue:"#bbd5e4",7)+t(x,198,a[j],a[j]>99999?9:13,P.ink,"middle")+t(x,232,even?"Chẵn":"Lẻ",11,P.muted,"middle");if(k&&j-ix[k-1]>1)q+=t(x-step/2,246,"…",10,P.muted,"middle");});if(i!==null){let x=x0+ix.indexOf(i)*step;q+=mark("M "+x+" 237 H "+(x+step),a[i]%2!==a[i+1]%2?P.teal:P.red,2.5);}
 return q+footer(skip?"Gộp "+skip+" cặp giữa; tất cả đã được kiểm.":ok===false?"NO · gặp một cặp cùng tính chẵn/lẻ.":ok===true?"YES · mọi cặp kề khác tính chẵn/lẻ.":"Áo xanh = chẵn; áo nhạt = lẻ.",P.blue);
}
const DL047={
 metric:{key:"i",label:"Chỉ số cặp đang xét"},strictOutput:true,hook:"So tính chẵn lẻ của hai phần tử kề nhau; cùng tính là sai, dừng ngay.",
 concept:[{title:"Chẵn và lẻ",text:"Số chia 2 dư 0 là chẵn, dư 1 là lẻ."},{title:"Xen kẽ",text:"Mỗi cặp liền nhau phải có một số chẵn và một số lẻ; có thể bắt đầu bằng cả hai loại."},{title:"Chỉ cần một lỗi",text:"Một cặp cùng tính làm cả dãy không xen kẽ. Không so cặp đầu-cuối."}],
 strategy:[{title:"Đọc dãy",formula:"a = list(map(int, input().split()))",text:"Đúng N số dương."},{title:"So cặp kề",formula:"if a[i] % 2 == a[i + 1] % 2",text:"Nếu bằng nhau thì NO và dừng."},{title:"In kết quả",formula:"print(ket_qua)",text:"Nếu không gặp lỗi, vẫn YES."}],
 python:"n = int(input())\na = list(map(int, input().split()))\nket_qua = 'YES'\nfor i in range(n - 1):\n    if a[i] % 2 == a[i + 1] % 2:\n        ket_qua = 'NO'\n        break\nprint(ket_qua)",
 parse(raw){let z=lines(raw,2),n=int(tokens(z[0],1)[0],2,100000,"N");return tokens(z[1],n).map(s=>int(s,1,1000000,"Số"));},
 trace(a){let n=a.length,ket_qua="YES",iLast=0,prev=0,F=[f(2,"Đọc đội hình","Có "+n+" số báo danh.",{n},parity(a)),f(3,"Khởi tạo","Chưa gặp cặp lỗi.",{n,ket_qua},parity(a))];for(let i=0;i<n-1;i++){iLast=i;let bad=a[i]%2===a[i+1]%2;if(bad)ket_qua="NO";if(n<=12||i<4||i>=n-4||bad){let skip=i-prev;F.push(f(bad?6:5,"Kiểm cặp "+(i+1),(skip?"Gộp "+skip+" cặp giữa. ":"")+a[i]+" và "+a[i+1]+(bad?" cùng tính.":" khác tính."),{n,i,ket_qua},parity(a,i,bad?false:null,skip)));prev=i+1;}if(bad)break;}F.push(f(8,"In kết quả",ket_qua,{n,i:iLast,ket_qua,output:ket_qua},parity(a,iLast,ket_qua==="YES")));return {output:ket_qua,frames:F};},
 quiz:[{prompt:"Số 2 trong ví dụ 1 là chẵn hay lẻ? Nhập 0 nếu chẵn, 1 nếu lẻ.",answer:"0",why:"2%2=0."},{prompt:"Số 7 có số dư khi chia 2?",answer:"1",why:"7%2=1."},{prompt:"Ví dụ 1 xen kẽ không?",answer:"YES",why:"Chẵn,lẻ,chẵn,lẻ,chẵn."}],
 mistake:{wrong:"Chỉ kiểm số lượng chẵn và lẻ gần bằng nhau.",why:"Thứ tự các cặp kề mới quyết định.",input:"4\n2 4 1 3",wrongOutput:"YES"},
 challenge:test("5\n1 2 3 4 5","YES","Bắt đầu và kết thúc lẻ vẫn hợp lệ."),
 tests:[test("5\n2 7 4 9 6","YES","Ví dụ 1."),test("4\n3 8 6 5","NO","Ví dụ 2."),test("2\n1 2","YES","Lẻ chẵn."),test("2\n2 1","YES","Chẵn lẻ."),test("2\n2 4","NO","Cùng chẵn."),test("2\n1 3","NO","Cùng lẻ."),test("3\n1 2 3","YES","Hai đầu lẻ."),test("4\n1 2 4 3","NO","Lỗi giữa."),test("2\n999999 1000000","YES","Giá trị biên."),test("5\n2 1 4 3 5","NO","Lỗi cuối.")]
};
const lessons={CK032,XK030,TG097,DL047};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
