/* Trang 31: XK006 TG042 DL043 DT005. */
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
function anagram(a,b,as=null,bs=null,ok=null){let q=shell("DẢI CHỮ · CÙNG THÀNH PHẦN","Sắp xếp theo bảng chữ cái, giữ nguyên số lần xuất hiện.",P.purple)+chip(24,70,180,"ĐỘ DÀI S1",a.length,P.blue)+chip(215,70,180,"ĐỘ DÀI S2",b.length,P.gold)+chip(406,70,210,"KẾT QUẢ",ok===null?"—":ok?"YES":"NO",P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 const row=(s,y,lab)=>{const ids=s.length<=12?Array.from({length:s.length},(_,i)=>i):[0,1,2,3,s.length-4,s.length-3,s.length-2,s.length-1],step=Math.min(39,460/ids.length),x0=352-(ids.length-1)*step/2;let z=t(39,y+22,lab,11,P.muted);ids.forEach((j,k)=>{let x=x0+k*step;z+=r(x-step*.42,y,step*.84,32,"#e4eef6","#c4d9e5",5)+t(x,y+22,s[j],17,P.ink,"middle");if(k&&j-ids[k-1]>1)z+=t(x-step/2,y+45,"…",10,P.muted,"middle");});return z;};
 q+=row(as??a,145,as===null?"S1 gốc":"S1 xếp")+row(bs??b,211,bs===null?"S2 gốc":"S2 xếp");
 return q+footer(ok===null?"Các dải dài chỉ hiện đầu/cuối; … là phần gộp.":ok?"YES · hai dải đã xếp giống hệt nhau.":"NO · hai dải đã xếp không giống nhau.",P.purple);
}
const XK006={
 metric:{key:"l1",label:"Độ dài xâu S1"},preserveRaw:true,strictOutput:true,hook:"Đảo chữ chỉ đổi vị trí, không thêm bớt chữ. Sắp xếp cả hai xâu rồi so.",
 concept:[{title:"Thành phần chữ",text:"Hai xâu đảo chữ có cùng số lần xuất hiện của từng chữ cái."},{title:"Sắp xếp",text:"Đưa mỗi xâu về thứ tự a…z. Khi đó thứ tự ban đầu không ảnh hưởng."},{title:"So hai danh sách",text:"Nếu mọi ký tự và độ dài giống nhau thì YES, không thì NO."}],
 strategy:[{title:"Đọc hai xâu",formula:"s1 = input(); s2 = input()",text:"Hai dòng riêng; có thể khác độ dài."},{title:"Sắp xếp",formula:"a = sorted(s1); b = sorted(s2)",text:"Giữ mọi ký tự, kể cả chữ lặp."},{title:"So sánh",formula:"if a == b",text:"Hai danh sách bằng nhau thì YES."}],
 python:"s1 = input()\ns2 = input()\nl1 = len(s1)\na = sorted(s1)\nb = sorted(s2)\nif a == b:\n    ket_qua = 'YES'\nelse:\n    ket_qua = 'NO'\nprint(ket_qua)",
 parse(raw){let z=lines(raw,2);if(z.some(s=>s.length<1||s.length>10000||/[^a-z]/.test(s)))throw Error("Mỗi xâu cần 1–10000 chữ cái thường a–z.");return z;},
 trace(d){let [s1,s2]=d,l1=s1.length,a=Array.from(s1).sort(),b=Array.from(s2).sort(),ok=a.join("")===b.join(""),ket_qua=ok?"YES":"NO";return {output:ket_qua,frames:[f(2,"Đọc hai xâu","S1 dài "+l1+", S2 dài "+s2.length+".",{s1,s2},anagram(s1,s2)),f(4,"Sắp xếp S1","Giữ đủ mọi chữ cái.",{s1,s2,l1,a},anagram(s1,s2,a)),f(5,"Sắp xếp S2","Sắp xếp theo cùng quy tắc.",{s1,s2,l1,a,b},anagram(s1,s2,a,b)),f(ok?7:9,"So hai dải",ket_qua,{s1,s2,l1,a,b,ket_qua},anagram(s1,s2,a,b,ok)),f(10,"In kết quả",ket_qua,{s1,s2,l1,a,b,ket_qua,output:ket_qua},anagram(s1,s2,a,b,ok))]};},
 quiz:[{prompt:"S1 ví dụ 1 có bao nhiêu chữ?",answer:"6",why:"danang có 6 ký tự."},{prompt:"Chữ a xuất hiện mấy lần trong danang?",answer:"2",why:"Hai chữ a."},{prompt:"Hai xâu ví dụ 1 đảo chữ được không?",answer:"YES",why:"Thành phần và số lần xuất hiện bằng nhau."}],
 mistake:{wrong:"Chỉ so tập hợp chữ khác nhau, bỏ số lần lặp.",why:"Tần suất từng chữ phải giống nhau.",input:"aab\nabb",wrongOutput:"YES"},
 challenge:test("aabc\ncbaa","YES","Hai chữ a, một b, một c."),
 tests:[test("danang\nangdan","YES","Ví dụ 1."),test("hoasen\nhoalan","NO","Ví dụ 2."),test("a\na","YES","Một chữ."),test("a\nb","NO","Khác chữ."),test("a\naa","NO","Khác độ dài."),test("aab\naba","YES","Giữ chữ lặp."),test("aab\nabb","NO","Tần suất khác."),test("abc\ncba","YES","Đảo ngược."),test("zzzz\nzzzz","YES","Toàn chữ z."),test("abc\nab","NO","Thiếu một chữ.")]
};
function clockCheck(h,m,s,check=null){let q=shell("ĐỒNG HỒ 24 GIỜ · BA Ô NHẬP","Kiểm mốc đã nhập, không tự chuyển 24:00 thành 00:00.",P.blue)+chip(24,70,180,"GIỜ H",h,P.blue)+chip(215,70,180,"PHÚT M",m,P.gold)+chip(406,70,210,"GIÂY S",s,P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 [h,m,s].forEach((v,i)=>{let lim=i===0?23:59,passed=v<=lim,x=45+i*193;q+=r(x,149,170,78,check===null?"#e5eef6":passed?"#cce9dc":"#f3d4d7",check===null?"#c4d9e5":passed?P.teal:P.red,9)+t(x+85,180,String(v).padStart(2,"0"),27,P.ink,"middle")+t(x+85,208,"0 ≤ "+["H","M","S"][i]+" ≤ "+lim,12,P.muted,"middle");});
 return q+footer(check===null?"Chờ đối chiếu giới hạn của từng ô.":check?"YES · cả ba ô hợp lệ.":"NO · có ít nhất một ô vượt giới hạn.",P.blue);
}
const TG042={
 metric:{key:"h",label:"Giờ đã nhập"},strictOutput:true,hook:"Kiểm riêng giờ, phút và giây, cả ba phải nằm trong giới hạn cho phép.",
 concept:[{title:"Giờ",text:"Đồng hồ 24 giờ chỉ có H từ 0 đến 23."},{title:"Phút và giây",text:"M và S từ 0 đến 59, kể cả 0 và 59."},{title:"Dữ liệu thử nghiệm",text:"Đề cho giá trị 0…100; 24 giờ, 60 phút hay 100 giây vẫn là input hợp lệ nhưng kết quả NO."}],
 strategy:[{title:"Đọc ba số",formula:"h,m,s = map(int, input().split())",text:"Các số không âm 0…100."},{title:"Kiểm giới hạn",formula:"h <= 23 and m <= 59 and s <= 59",text:"Cả ba điều kiện phải đúng."},{title:"In nhãn",formula:"print(ket_qua)",text:"YES hoặc NO; không tự sửa mốc."}],
 python:"h, m, s = map(int, input().split())\nif h <= 23 and m <= 59 and s <= 59:\n    ket_qua = 'YES'\nelse:\n    ket_qua = 'NO'\nprint(ket_qua)",
 parse(raw){return tokens(lines(raw,1)[0],3).map((v,i)=>int(v,0,100,["H","M","S"][i]));},
 trace(d){let [h,m,s]=d,ok=h<=23&&m<=59&&s<=59,ket_qua=ok?"YES":"NO";return {output:ket_qua,frames:[f(1,"Đọc mốc","H="+h+", M="+m+", S="+s+".",{h,m,s},clockCheck(h,m,s)),f(ok?3:5,"Kiểm ba giới hạn",ket_qua,{h,m,s,ket_qua},clockCheck(h,m,s,ok)),f(6,"In kết quả",ket_qua,{h,m,s,ket_qua,output:ket_qua},clockCheck(h,m,s,ok))]};},
 quiz:[{prompt:"Giờ ví dụ 1 là bao nhiêu?",answer:"14",why:"H=14."},{prompt:"Giây lớn nhất hợp lệ?",answer:"59",why:"S từ 0 đến 59."},{prompt:"Ví dụ 1 có hợp lệ?",answer:"YES",why:"Ba giá trị đều trong giới hạn."}],
 mistake:{wrong:"Cho phép H=24.",why:"H lớn nhất là 23.",input:"24 0 0",wrongOutput:"YES"},
 challenge:test("23 59 60","NO","Giây 60 không hợp lệ."),
 tests:[test("14 35 59","YES","Ví dụ 1."),test("24 0 0","NO","Ví dụ 2."),test("0 0 0","YES","Đầu ngày."),test("23 59 59","YES","Cuối ngày."),test("23 60 0","NO","Phút 60."),test("0 0 60","NO","Giây 60."),test("100 0 0","NO","Giờ 100."),test("0 100 0","NO","Phút 100."),test("0 0 100","NO","Giây 100."),test("23 0 59","YES","Giá trị biên.")]
};
function clampScene(d,x=null,y=null,tong=null,dem=null,done=0,skip=0){let [n,t0,h,a]=d;let q=shell("KẸP GIÁ TRỊ · KHUNG [T,H]","Khung là quy ước xử lý số liệu của đề, không phải chuẩn đo thực.",P.teal)+chip(24,70,180,"KHUNG [T,H]",t0+"–"+h,P.blue)+chip(215,70,180,"TỔNG MỚI",tong===null?"—":tong,P.teal)+chip(406,70,210,"SỐ ĐÃ CHỈNH",dem===null?"—":dem,P.gold)+r(24,128,592,137,"#fff","#c7dce5",14);
 if(x!==null){let max=Math.max(1,h,x),px=v=>60+520*v/max;q+=l(60,189,580,189,"#c3d8e5",4)+l(px(t0),189,px(h),189,P.teal,8);q+=t(Math.min(560,Math.max(80,px(t0))),211,"T="+t0,12,P.blue,"middle")+t(Math.min(560,Math.max(80,px(h))),231,"H="+h,12,P.gold,"middle");q+=mark("M "+px(x)+" 164 V 174 H "+px(y)+" V 184",x===y?P.teal:P.red,2.5)+t(Math.min(550,Math.max(90,px(x))),154,"Gốc "+x,12,P.ink,"middle")+t(320,250,"Giá trị sau kẹp: "+y,15,P.teal,"middle");}else q+=t(320,194,"Khung cho phép từ "+t0+" đến "+h,17,P.muted,"middle");
 return q+footer(skip?"Gộp "+skip+" phần tử giữa; cập nhật đủ tổng và số lần chỉnh.":"Đã xét "+done+"/"+n+" phần tử; đúng ngưỡng không đổi.",P.teal);
}
const DL043={
 metric:{key:"tong",label:"Tổng sau kẹp"},hook:"Kẹp về T nếu thấp quá, H nếu cao quá, còn trong đoạn giữ nguyên.",
 concept:[{title:"Ngưỡng dưới",text:"Nếu x<T thì nâng lên đúng T."},{title:"Ngưỡng trên",text:"Nếu x>H thì hạ xuống đúng H."},{title:"Không đổi trong đoạn",text:"T≤x≤H không sửa, kể cả x=T hay x=H. Đếm phần tử đổi chứ không cộng mức chênh."}],
 strategy:[{title:"Đọc và khởi tạo",formula:"tong = dem = 0",text:"Đọc N,T,H, danh sách N số; T≤H."},{title:"Kẹp giá trị",formula:"y = min(h, max(t, x))",text:"Nếu y khác x thì tăng dem."},{title:"Cộng và in",formula:"tong += y",text:"Cộng số đã kẹp, in tổng và số chỉnh."}],
 python:"n, t, h = map(int, input().split())\na = list(map(int, input().split()))\ntong = dem = 0\nfor x in a:\n    y = min(h, max(t, x))\n    if y != x:\n        dem += 1\n    tong += y\nprint(tong, dem)",
 parse(raw){let z=lines(raw,2),p=tokens(z[0],3),n=int(p[0],1,100000,"N"),t0=int(p[1],0,1000000,"T"),h=int(p[2],t0,1000000,"H");return [n,t0,h,tokens(z[1],n).map(s=>int(s,0,1000000,"Số đo"))];},
 trace(d){let [n,t,h,a]=d,tong=0,dem=0,prev=0,y=0,F=[f(2,"Đọc dãy và khung","Khung ["+t+","+h+"].",{n,t,h},clampScene(d)),f(3,"Khởi tạo","Tổng và số đã chỉnh đều 0.",{n,t,h,tong,dem},clampScene(d,null,null,tong,dem))];for(let i=0;i<n;i++){let x=a[i];y=Math.min(h,Math.max(t,x));if(y!==x)dem++;tong+=y;if(n<=12||i<4||i>=n-3){let skip=i-prev;F.push(f(8,"Kẹp phần tử "+(i+1),(skip?"Gộp "+skip+" phần tử giữa. ":"")+x+" → "+y+"; tổng "+tong+".",{n,t,h,x,y,tong,dem},clampScene(d,x,y,tong,dem,i+1,skip)));prev=i+1;}}let output=tong+" "+dem;F.push(f(9,"In hai số",output,{n,t,h,x:a[n-1],y,tong,dem,output},clampScene(d,a[n-1],y,tong,dem,n)));return {output,frames:F};},
 quiz:[{prompt:"Trong ví dụ 1, 5 được kẹp thành bao nhiêu?",answer:"10",why:"5<T=10."},{prompt:"25 được kẹp thành bao nhiêu?",answer:"20",why:"25>H=20."},{prompt:"Có bao nhiêu phần tử bị đổi?",answer:"3",why:"5,25,8."}],
 mistake:{wrong:"Đếm cả số đúng ngưỡng là bị chỉnh.",why:"Nếu giá trị không đổi thì không tăng dem.",input:"3 1 3\n1 2 3",wrongOutput:"6 2"},
 challenge:test("4 5 5\n0 5 8 5","20 2","Khung một điểm; 0 và 8 đổi."),
 tests:[test("5 10 20\n5 12 25 10 8","62 3","Ví dụ 1."),test("4 15 30\n15 20 35 30","95 1","Ví dụ 2."),test("1 0 0\n0","0 0","Biên 0."),test("1 0 0\n1","0 1","Kẹp về 0."),test("1 1000000 1000000\n0","1000000 1","Kẹp về max."),test("3 1 3\n1 2 3","6 0","Không đổi."),test("3 4 4\n0 4 9","12 2","Một ngưỡng."),test("2 0 1000000\n0 1000000","1000000 0","Khung rộng."),test("3 5 10\n1 2 3","15 3","Tất cả dưới."),test("3 5 10\n11 12 13","30 3","Tất cả trên.")]
};
function rectangles(p,half=null,count=null){let q=shell("KHUNG ẢNH · CHU VI CỐ ĐỊNH","Chọn cạnh nhỏ a, cạnh lớn b = P/2 − a; xoay chỉ tính một kiểu.",P.gold)+chip(24,70,180,"CHU VI P",p,P.blue)+chip(215,70,180,"NỬA CHU VI",half===null?"—":half,P.teal)+chip(406,70,210,"SỐ KIỂU",count===null?"—":count,P.gold)+r(24,128,592,137,"#fff","#c7dce5",14);
 if(half!==null){const k=Math.floor(half/2),ids=k<=4?Array.from({length:k},(_,i)=>i+1):[1,2,k-1,k],step=Math.min(143,550/ids.length),x0=320-(ids.length-1)*step/2;ids.forEach((a,i)=>{let b=half-a,x=x0+i*step,w=step*.8,h=w*a/b;q+=r(x-w/2,188-h/2,w,h,"#d9e9f5",P.blue,0)+t(x,243,a+" × "+b,a>9999?9:12,P.ink,"middle");if(i&&a-ids[i-1]>1)q+=t(x-step/2,252,"…",10,P.muted,"middle");});}
 else q+=t(320,197,"Chờ tính tổng hai cạnh.",17,P.muted,"middle");
 return q+footer(count===null?"Các kiểu mẫu giữ đúng tỷ lệ cạnh, nhãn là kích thước thật.":"Có "+count+" kiểu; hình vuông được tính một lần.",P.gold);
}
const DT005={
 metric:{key:"dem",label:"Số kiểu khung"},hook:"Chọn cạnh nhỏ a; khi biết nửa chu vi, cạnh còn lại tự xác định.",
 concept:[{title:"Nửa chu vi",text:"P=2(a+b), nên a+b=P//2."},{title:"Không đếm xoay",text:"Quy ước a≤b để a×b và b×a chỉ xuất hiện một lần."},{title:"Đếm cạnh nhỏ",text:"a dương và a≤(P//2)//2. Mỗi a cho đúng một khung, kể cả hình vuông."}],
 strategy:[{title:"Đọc chu vi",formula:"p = int(input())",text:"P chẵn, từ 4 đến 10⁶."},{title:"Tính tổng hai cạnh",formula:"nua = p // 2",text:"a+b=nua."},{title:"Đếm và in",formula:"dem = nua // 2",text:"Cạnh nhỏ chọn từ 1 đến dem."}],
 python:"p = int(input())\nnua = p // 2\ndem = nua // 2\nprint(dem)",
 parse(raw){let p=int(tokens(lines(raw,1)[0],1)[0],4,1000000,"P");if(p%2)throw Error("P phải là số chẵn.");return p;},
 trace(p){let nua=p/2,dem=Math.floor(nua/2),output=String(dem);return {output,frames:[f(1,"Đọc chu vi","P="+p+".",{p},rectangles(p)),f(2,"Tính nửa chu vi","Tổng hai cạnh "+nua+".",{p,nua},rectangles(p,nua)),f(3,"Đếm cạnh nhỏ","Có "+dem+" giá trị cạnh nhỏ.",{p,nua,dem},rectangles(p,nua,dem)),f(4,"In số kiểu",output,{p,nua,dem,output},rectangles(p,nua,dem))]};},
 quiz:[{prompt:"Nửa chu vi ví dụ 1?",answer:"6",why:"12//2=6."},{prompt:"Cạnh nhỏ lớn nhất?",answer:"3",why:"6//2=3."},{prompt:"Có bao nhiêu kiểu khung?",answer:"3",why:"1×5, 2×4, 3×3."}],
 mistake:{wrong:"Đếm mọi cạnh a từ 1 đến nua−1.",why:"Hai khung xoay 90° bị đếm hai lần.",input:"12",wrongOutput:"5"},
 challenge:test("18","4","Nửa chu vi 9, cạnh nhỏ 1..4."),
 tests:[test("12","3","Ví dụ 1."),test("20","5","Ví dụ 2."),test("4","1","Hình vuông nhỏ."),test("6","1","Một hình 1×2."),test("8","2","Hai kiểu."),test("10","2","Nửa chu vi lẻ."),test("14","3","Nửa chu vi 7."),test("16","4","Có hình vuông."),test("999998","249999","Gần biên."),test("1000000","250000","Biên lớn.")]
};
const lessons={XK006,TG042,DL043,DT005};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
