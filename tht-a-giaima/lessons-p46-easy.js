/* Trang 46: DT046 MP025 LH178 TU104. */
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
function classes(d,ab=null,bc=null,ca=null,tong=null){let [a,b,c]=d,q=shell("BA LỚP · CHỌN ĐÔI KHÁC LỚP","Ba trường hợp rời nhau: A–B, B–C, C–A.",P.blue)+chip(24,70,180,"A × B",ab===null?"—":ab,P.blue)+chip(215,70,180,"B × C",bc===null?"—":bc,P.gold)+chip(406,70,210,"C × A",ca===null?"—":ca,P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 let pts=[[120,213],[320,160],[520,213]],vals=[a,b,c];[[0,1,ab,P.blue],[1,2,bc,P.gold],[2,0,ca,P.teal]].forEach(([i,j,v,col])=>{if(v!==null){let [x,y]=pts[i],[u,w]=pts[j];q+=mark("M "+x+" "+y+" L "+u+" "+w,col,2.5)+t((x+u)/2,(y+w)/2+(i===2?17:-6),v,12,col,"middle");}});pts.forEach(([x,y],i)=>{q+=r(x-48,y-24,96,48,"#e7f0f6","#c4d9e5",9)+t(x,y-5,"Lớp "+["A","B","C"][i],12,P.muted,"middle")+t(x,y+16,vals[i],17,P.ink,"middle");});
 return q+footer(tong===null?"Mỗi cặp lớp dùng quy tắc nhân; không đếm thứ tự.":"Tổng "+ab+"+"+bc+"+"+ca+"="+tong+" cách.",P.blue);
}
const DT046={
 metric:{key:"tong",label:"Số cách chọn"},hook:"Chia thành ba trường hợp theo hai lớp khác nhau, nhân sĩ số rồi cộng.",
 concept:[{title:"Không phân biệt thứ tự",text:"Một đôi A–B là cùng đôi B–A, chỉ đếm một lần."},{title:"Quy tắc nhân",text:"Chọn một bạn lớp A và một bạn lớp B có A×B cách."},{title:"Ba trường hợp rời nhau",text:"A–B, B–C, C–A không trùng nhau, cộng ba tích."}],
 strategy:[{title:"Đọc ba sĩ số",formula:"a,b,c = map(int, input().split())",text:"Ba lớp có số học sinh dương."},{title:"Tính từng trường hợp",formula:"ab = a * b; bc = b * c; ca = c * a",text:"Mỗi cặp lớp đúng một lần."},{title:"Cộng và in",formula:"tong = ab + bc + ca",text:"In tổng cách chọn."}],
 python:"a, b, c = map(int, input().split())\nab = a * b\nbc = b * c\nca = c * a\ntong = ab + bc + ca\nprint(tong)",
 parse(raw){return tokens(lines(raw,1)[0],3).map((s,i)=>int(s,1,10000,["A","B","C"][i]));},
 trace(d){let [a,b,c]=d,ab=a*b,bc=b*c,ca=c*a,tong=ab+bc+ca,output=String(tong),v={a,b,c};return {output,frames:[f(1,"Đọc sĩ số","Ba lớp A,B,C.",v,classes(d)),f(2,"Chọn A và B","Số cách "+ab+".",{...v,ab},classes(d,ab)),f(3,"Chọn B và C","Số cách "+bc+".",{...v,ab,bc},classes(d,ab,bc)),f(4,"Chọn C và A","Số cách "+ca+".",{...v,ab,bc,ca},classes(d,ab,bc,ca)),f(5,"Cộng ba nhóm","Tổng "+tong+".",{...v,ab,bc,ca,tong},classes(d,ab,bc,ca,tong)),f(6,"In số cách",output,{...v,ab,bc,ca,tong,output},classes(d,ab,bc,ca,tong))]};},
 quiz:[{prompt:"Ví dụ 1, A×B bằng bao nhiêu?",answer:"6",why:"2×3=6."},{prompt:"B×C bằng bao nhiêu?",answer:"12",why:"3×4."},{prompt:"Tổng số cách?",answer:"26",why:"6+12+8."}],
 mistake:{wrong:"Đếm cả A–B và B–A.",why:"Cặp không phân biệt thứ tự.",input:"2 3 4",wrongOutput:"52"},
 challenge:test("1 2 3","11","2+6+3=11."),
 tests:[test("2 3 4","26","Ví dụ 1."),test("5 6 7","107","Ví dụ 2."),test("1 1 1","3","Biên dưới."),test("1 1 2","5","Một lớp có 2."),test("1 2 3","11","Ba sĩ số khác."),test("3 3 3","27","Bằng nhau."),test("4 2 3","26","Hoán vị."),test("10000 1 1","20001","Một lớp lớn."),test("10000 10000 1","100020000","Hai lớp lớn."),test("10000 10000 10000","300000000","Biên lớn.")]
};
function basket(s,i=null,cur=null,tong=null,best=null,skip=0){let n=s.length,q=shell("NÉM RỔ · CHUỖI TRÚNG LIÊN TIẾP","V cộng theo độ dài chuỗi; T đặt chuỗi về 0.",P.purple)+chip(24,70,180,"CHUỖI HIỆN TẠI",cur===null?"—":cur,P.gold)+chip(215,70,180,"TỔNG ĐIỂM",tong===null?"—":tong,P.teal)+chip(406,70,210,"KỶ LỤC CHUỖI",best===null?"—":best,P.blue)+r(24,128,592,137,"#fff","#c7dce5",14);
 let ids=n<=10?Array.from({length:n},(_,j)=>j):[...new Set([0,1,n-2,n-1,...(i===null?[]:[Math.max(0,i-1),i,Math.min(n-1,i+1)])])].sort((a,b)=>a-b),step=Math.min(50,530/ids.length),x0=320-(ids.length-1)*step/2;ids.forEach((j,k)=>{let x=x0+k*step,seen=i!==null&&j<=i;q+=r(x-step*.42,156,step*.84,51,seen?s[j]==="V"?"#cbe9db":"#f1d5d9":"#e6eff6",i===j?P.purple:"#c3d9e5",7)+t(x,188,s[j],24,P.ink,"middle")+t(x,224,j+1,10,P.muted,"middle");if(k&&j-ids[k-1]>1)q+=t(x-step/2,248,"…",11,P.muted,"middle");});q+=t(320,251,i===null?"Chưa ném":s[i]==="V"?"Cộng "+cur+" điểm":"Trượt · đặt chuỗi 0",14,P.teal,"middle");
 return q+footer(skip?"Gộp "+skip+" lượt giữa; điểm và kỷ lục cập nhật đủ.":"Đã xét "+(i===null?0:i+1)+"/"+n+" lượt.",P.purple);
}
const MP025={
 metric:{key:"tong",label:"Tổng điểm"},preserveRaw:true,hook:"Mỗi V tăng chuỗi rồi cộng độ dài chuỗi vào điểm; T đặt chuỗi về 0.",
 concept:[{title:"Chuỗi hiện tại",text:"V liên tiếp làm chuỗi dài hơn một."},{title:"Điểm thưởng",text:"Cú V thứ k trong chuỗi được k điểm, không cố định 1."},{title:"Kỷ lục và reset",text:"T đặt chuỗi hiện tại về 0 nhưng không xóa tổng điểm hoặc kỷ lục."}],
 strategy:[{title:"Đọc N và xâu",formula:"cur = tong = best = 0",text:"N lượt, ký tự V/T."},{title:"Xử lý V",formula:"cur += 1; tong += cur; best = max(best, cur)",text:"Cập nhật ba biến đúng thứ tự."},{title:"Xử lý T và in",formula:"cur = 0",text:"Reset chuỗi, không cộng điểm; cuối cùng in tong,best."}],
 python:"n = int(input())\ns = input()\ncur = tong = best = 0\nfor ch in s:\n    if ch == 'V':\n        cur += 1\n        tong += cur\n        best = max(best, cur)\n    else:\n        cur = 0\nprint(tong, best)",
 parse(raw){let z=lines(raw,2),n=int(tokens(z[0],1)[0],1,100000,"N");if(z[1].length!==n||/[^VT]/.test(z[1]))throw Error("S phải đúng N ký tự V hoặc T.");return z[1];},
 trace(s){let n=s.length,cur=0,tong=0,best=0,prev=0,F=[f(2,"Đọc lượt ném","Có "+n+" lượt.",{n,s},basket(s)),f(3,"Khởi tạo","Điểm và kỷ lục đều 0.",{n,cur,tong,best},basket(s,null,cur,tong,best))];for(let i=0;i<n;i++){let ch=s[i];if(ch==="V"){cur++;tong+=cur;best=Math.max(best,cur);}else cur=0;if(n<=12||i<4||i>=n-3){let skip=i-prev;F.push(f(ch==="V"?8:10,"Lượt "+(i+1),(skip?"Gộp "+skip+" lượt giữa. ":"")+(ch==="V"?"Vào rổ, cộng "+cur+".":"Trượt, chuỗi về 0."),{n,ch,cur,tong,best},basket(s,i,cur,tong,best,skip)));prev=i+1;}}let output=tong+" "+best;F.push(f(11,"In hai số",output,{n,ch:s.at(-1),cur,tong,best,output},basket(s,n-1,cur,tong,best)));return {output,frames:F};},
 quiz:[{prompt:"Ví dụ 1, cú V thứ hai liên tiếp cộng mấy điểm?",answer:"2",why:"Chuỗi dài 2."},{prompt:"Sau lượt T thứ ba, chuỗi bằng bao nhiêu?",answer:"0",why:"Reset."},{prompt:"Chuỗi dài nhất?",answer:"3",why:"Ba V ở lượt 4,5,6."}],
 mistake:{wrong:"Mỗi cú V chỉ cộng 1 điểm.",why:"Điểm bằng độ dài chuỗi hiện tại.",input:"7\nVVTVVVT",wrongOutput:"5 3"},
 challenge:test("6\nVVTVVV","9 3","Hai chuỗi 2 và 3 cho 3+6 điểm."),
 tests:[test("7\nVVTVVVT","9 3","Ví dụ 1."),test("5\nTVVVV","10 4","Ví dụ 2."),test("1\nV","1 1","Một cú vào."),test("1\nT","0 0","Một cú trượt."),test("4\nTTTT","0 0","Toàn trượt."),test("4\nVVVV","10 4","Toàn trúng."),test("4\nVTVT","2 1","Xen kẽ."),test("3\nVTV","2 1","Hai chuỗi."),test("6\nVVTVVV","9 3","Chuỗi 2 và 3."),test("6\nVVVVVT","15 5","Trượt cuối.")]
};
function grid(n,m,total=null,dem=null){let q=shell("LƯỚI Ô · TỔNG CHỈ SỐ CHẴN","Ô (1,1) chẵn; tô xen kẽ như bàn cờ.",P.teal)+chip(24,70,180,"HÀNG × CỘT",n+" × "+m,P.blue)+chip(215,70,180,"TỔNG Ô",total===null?"—":total,P.gold)+chip(406,70,210,"Ô TỔNG CHẴN",dem===null?"—":dem,P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 let rows=n<=6?Array.from({length:n},(_,i)=>i+1):[1,2,n-1,n],cols=m<=10?Array.from({length:m},(_,i)=>i+1):[1,2,3,m-2,m-1,m],u=Math.min(21,480/cols.length,100/rows.length),x0=320-cols.length*u/2,y0=145;
 rows.forEach((i,j)=>cols.forEach((k,l)=>{let x=x0+l*u,y=y0+j*u;q+=r(x,y,u,u,(i+k)%2===0?"#a9ddc9":"#e8f0f6","#c3d9e5",0);if(u>=13)q+=t(x+u/2,y+u*.68,(i+k)%2===0?"✓":"",10,P.teal,"middle");}));q+=t(320,257,(n>6||m>10?"Mẫu đầu/cuối theo chỉ số thật; lưới lớn đã gộp.":"Ô xanh có i+j chẵn."),11,P.muted,"middle");
 return q+footer(dem===null?"Hai màu xen kẽ; tổng ô lẻ thì màu góc đầu nhiều hơn một.":"Số ô chẵn = "+dem+".",P.teal);
}
const LH178={
 metric:{key:"dem",label:"Số ô tổng chẵn"},hook:"Ô góc (1,1) có tổng chẵn, hai màu xen kẽ. Nửa số ô làm tròn lên là đáp số.",
 concept:[{title:"Chỉ số từ 1",text:"Ô (1,1) có 1+1=2, chẵn."},{title:"Tô xen kẽ",text:"Ô kề ngang/dọc đổi tính chẵn lẻ. Hai màu bằng nhau nếu tổng ô chẵn."},{title:"Tổng ô lẻ",text:"Nếu cả N và M lẻ, nhóm màu xuất phát nhiều hơn một, nên lấy (N×M+1)//2."}],
 strategy:[{title:"Đọc số hàng cột",formula:"n = int(input()); m = int(input())",text:"Hai dòng riêng."},{title:"Tổng ô",formula:"total = n * m",text:"Tổng số ô đơn vị."},{title:"Đếm ô chẵn",formula:"dem = (total + 1) // 2",text:"Làm tròn lên nửa tổng, in dem."}],
 python:"n = int(input())\nm = int(input())\ntotal = n * m\ndem = (total + 1) // 2\nprint(dem)",
 parse(raw){return lines(raw,2).map((s,i)=>int(tokens(s,1)[0],1,200,["N","M"][i]));},
 trace(d){let [n,m]=d,total=n*m,dem=Math.floor((total+1)/2),output=String(dem);return {output,frames:[f(2,"Đọc lưới","N="+n+", M="+m+".",{n,m},grid(n,m)),f(3,"Tổng số ô",String(total),{n,m,total},grid(n,m,total)),f(4,"Đếm ô chẵn",String(dem),{n,m,total,dem},grid(n,m,total,dem)),f(5,"In kết quả",output,{n,m,total,dem,output},grid(n,m,total,dem))]};},
 quiz:[{prompt:"Ví dụ 1 có mấy ô?",answer:"1",why:"1×1."},{prompt:"Tổng chỉ số (1,1)?",answer:"2",why:"1+1."},{prompt:"Số ô tổng chẵn?",answer:"1",why:"2 là chẵn."}],
 mistake:{wrong:"Dùng N*M//2, luôn làm tròn xuống.",why:"Tổng ô lẻ có thêm một ô chẵn.",input:"1\n1",wrongOutput:"0"},
 challenge:test("3\n5","8","15 ô, làm tròn lên 7,5."),
 tests:[test("1\n1","1","Ví dụ 1."),test("2\n2","2","Ví dụ 2."),test("1\n2","1","Một hàng."),test("2\n1","1","Một cột."),test("1\n3","2","Lưới lẻ."),test("3\n3","5","Hai kích thước lẻ."),test("3\n4","6","Cột chẵn."),test("200\n1","100","Biên hàng."),test("199\n199","19801","Hai biên lẻ."),test("200\n200","20000","Biên lớn.")]
};
function carsScene(counts,students=null,cars=null,c1=null,phase=0,empty=null){let q=shell("XE 4 CHỖ · GHÉP NHÓM","Giữ nguyên từng nhóm; ghép tối đa 4 học sinh mỗi xe.",P.blue)+chip(24,70,180,"TỔNG HỌC SINH",students===null?"—":students,P.blue)+chip(215,70,180,"SỐ XE ĐÃ TÍNH",cars===null?"—":cars,P.gold)+chip(406,70,210,"GHẾ TRỐNG",empty===null?"—":empty,P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 counts.forEach((v,i)=>{let x=40+i*142;q+=r(x,153,134,66,["#d5ecdf","#deebf5","#f2e4ba","#e6ddf5"][i],"#c3d9e5",8)+t(x+67,176,"Nhóm "+(i+1)+" em",11,P.muted,"middle")+t(x+67,204,v===null?"—":v,20,P.ink,"middle");});q+=t(320,244,phase===0?"Bảng số nhóm theo sĩ số":phase===1?"Xe nhóm 4 và 3; 3 có thể ghép 1":phase===2?"Ghép đôi nhóm 2; lẻ 2 có thể ghép hai nhóm 1":"Ghép tối đa 4 nhóm 1",13,P.muted,"middle");
 return q+footer(c1===null?"Chỉ dùng số lượng nhóm, không dựng hàng nghìn xe.":"Còn "+c1+" nhóm 1 chưa xếp · "+(empty===null?"chưa tính ghế trống.":"đã tính "+empty+" ghế trống."),P.blue);
}
const TU104={
 metric:{key:"cars",label:"Số xe"},hook:"Xếp nhóm lớn trước; nhóm 4 riêng, nhóm 3 ghép tối đa một nhóm 1, nhóm 2 ghép đôi, cuối cùng nhóm 1.",
 concept:[{title:"Giữ nguyên nhóm",text:"Không được chia một nhóm lên nhiều xe."},{title:"Nhóm lớn bắt buộc xe",text:"Mỗi nhóm 4 hoặc 3 cần một xe riêng; tận dụng chỗ trống nhóm 3 bằng nhóm 1."},{title:"Tối ưu phần còn",text:"Hai nhóm 2 vừa một xe. Tách cặp 2 thành hai xe không thể tiết kiệm hơn vì chỉ tạo thêm 4 chỗ cho nhóm 1, đúng sức chứa một xe. Nếu còn một nhóm 2, ghép tối đa hai nhóm 1; nhóm 1 còn lại ghép bốn."}],
 strategy:[{title:"Đếm nhóm",formula:"c[g] += 1",text:"Đếm nhóm sĩ số 1,2,3,4 và tổng học sinh."},{title:"Xếp nhóm lớn và nhóm 2",formula:"cars = c[4] + c[3]; c1 = max(0,c[1] - c[3])",text:"Ghép cặp nhóm 2; nhóm 2 lẻ có thể ghép 2 nhóm 1."},{title:"Xếp nhóm 1 và in",formula:"cars += (c1 + 3) // 4",text:"Ghế trống = 4*cars−total_students."}],
 python:"n = int(input())\na = list(map(int, input().split()))\nc = [0] * 5\ntotal_students = 0\nfor g in a:\n    c[g] += 1\n    total_students += g\ncars = c[4] + c[3]\nc1 = max(0, c[1] - c[3])\ncars += c[2] // 2\nif c[2] % 2 == 1:\n    cars += 1\n    c1 = max(0, c1 - 2)\ncars += (c1 + 3) // 4\nempty = 4 * cars - total_students\nprint(cars, empty)",
 parse(raw){let z=lines(raw,2),n=int(tokens(z[0],1)[0],1,50000,"N");return tokens(z[1],n).map(s=>int(s,1,4,"Sĩ số nhóm"));},
 trace(a){let n=a.length,c=[0,0,0,0,0],total_students=0;for(let g of a){c[g]++;total_students+=g;}let c1=Math.max(0,c[1]-c[3]),cars=c[4]+c[3],F=[f(2,"Đọc nhóm","Có "+n+" nhóm.",{n},carsScene([null,null,null,null])),f(7,"Đếm nhóm theo sĩ số","Đã thống kê đủ "+n+" nhóm.",{n,c:c.slice(),total_students,g:a.at(-1)},carsScene(c.slice(1),total_students))];const v={n,c:c.slice(),total_students,g:a.at(-1)};F.push(f(9,"Xếp nhóm 4 và 3","Dùng "+cars+" xe; ghép tối đa 1 nhóm nhỏ vào mỗi nhóm 3.",{...v,cars,c1},carsScene(c.slice(1),total_students,cars,c1,1)));cars+=Math.floor(c[2]/2);if(c[2]%2){cars++;c1=Math.max(0,c1-2);}F.push(f(c[2]%2?13:10,"Xếp nhóm 2","Ghép đôi nhóm 2; nếu lẻ ghép thêm tối đa hai nhóm 1.",{...v,cars,c1},carsScene(c.slice(1),total_students,cars,c1,2)));cars+=Math.floor((c1+3)/4);let empty=4*cars-total_students,output=cars+" "+empty;F.push(f(14,"Xếp nhóm 1 còn lại","Thêm "+Math.floor((c1+3)/4)+" xe.",{...v,cars,c1},carsScene(c.slice(1),total_students,cars,c1,3)),f(15,"Tính ghế trống","Ghế trống "+empty+".",{...v,cars,c1,empty},carsScene(c.slice(1),total_students,cars,0,3,empty)),f(16,"In hai số",output,{...v,cars,c1,empty,output},carsScene(c.slice(1),total_students,cars,0,3,empty)));return {output,frames:F};},
 quiz:[{prompt:"Ví dụ 1, nhóm 4 cần mấy xe?",answer:"1",why:"Đầy một xe."},{prompt:"Nhóm 3 còn trống mấy ghế?",answer:"1",why:"4−3=1."},{prompt:"Tổng số ghế trống?",answer:"3",why:"4 xe ×4−13=3."}],
 mistake:{wrong:"Chỉ chia tổng học sinh cho 4 rồi làm tròn lên.",why:"Không được chia nhóm; ba nhóm 3,3,2 không ghép đôi được.",input:"3\n3 3 2",wrongOutput:"2 0"},
 challenge:test("3\n3 3 2","3 4","Ba nhóm không ghép đôi được, 3 xe."),
 tests:[test("5\n1 2 4 3 3","4 3","Ví dụ 1."),test("8\n2 3 4 4 2 1 3 1","5 0","Ví dụ 2."),test("1\n1","1 3","Một nhóm nhỏ."),test("1\n4","1 0","Một nhóm đầy."),test("2\n3 1","1 0","Ghép 3+1."),test("2\n2 2","1 0","Ghép 2+2."),test("3\n2 1 1","1 0","Ghép 2+1+1."),test("5\n1 1 1 1 1","2 3","Bốn nhóm 1, dư một."),test("3\n3 3 2","3 4","Không ghép được."),test("2\n4 3","2 1","Hai nhóm lớn.")]
};
const lessons={DT046,MP025,LH178,TU104};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
