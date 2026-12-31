/* Trang 16: CS131, DS105, CK031. */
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
function pairScene(a,i=null,count=null,done=0,skip=0){let n=a.length,q=shell("THẺ CHỮ SỐ · BƯỚC GIẢM","So từng cặp kề nhau; chữ số phía sau phải nhỏ hơn hẳn.",P.purple);q+=chip(24,70,180,"SỐ CHỮ SỐ",n,P.blue)+chip(215,70,180,"CẶP ĐÃ XÉT",done,P.gold)+chip(406,70,210,"BƯỚC GIẢM",count===null?"—":count,P.teal);q+=r(24,128,592,137,"#fff","#bdd5e5",12);
 let ids=n<=9?Array.from({length:n},(_,j)=>j):[...new Set([0,1,n-2,n-1,...(i===null?[]:[Math.max(i-1,0),i,Math.min(i+1,n-1),Math.max(i-2,0)])])].sort((a,b)=>a-b),step=Math.min(60,554/ids.length),x0=320-(ids.length-1)*step/2;
 ids.forEach((j,k)=>{let x=x0+k*step,sel=i!==null&&(j===i||j===i-1);q+=r(x-step*.4,163,step*.8,48,sel?"#ded6ff":"#e7f1f6",sel?P.purple:"#c5dce5",8)+t(x,193,a[j],24,P.ink,"middle")+t(x,225,j,10,P.muted,"middle");if(k&&j-ids[k-1]>1)q+=t(x-step/2,151,"…",13,P.muted,"middle");});
 if(i!==null){let x=x0+ids.indexOf(i)*step;const yes=a[i]<a[i-1];q+=mark("M "+(x-step)+" 154 H "+x+" l -7 -4 M "+x+" 154 l -7 4",yes?P.teal:P.red);q+=t(320,251,a[i-1]+(yes?" > ":" ≤ ")+a[i]+" · "+(yes?"có bước giảm":"không giảm"),15,yes?P.teal:P.red,"middle");}
 return q+footer(skip?"Đã xét "+skip+" cặp giữa (gộp); số đếm đúng.":"Đã xét "+done+"/"+(n-1)+" cặp · … là vùng gộp.",P.purple);
}
const CS131={
 metric:{key:"dem",label:"Số bước giảm"},preserveRaw:true,hook:"Mỗi cặp liền kề chỉ xét một lần; bằng nhau không được tính.",
 concept:[{title:"Xâu chữ số",text:"Giữ nguyên từng chữ số, kể cả số 0 ở đầu."},{title:"Hai chữ cạnh nhau",text:"Chỉ xét S[i−1] và S[i], không so mọi cặp."},{title:"Giảm nghiêm ngặt",text:"Chữ số sau nhỏ hơn chữ số trước mới tính một bước."}],
 strategy:[{title:"Đọc xâu",formula:"s = input()",text:"Không đổi xâu thành một số nguyên."},{title:"So từng cặp",formula:"for i in range(1, len(s))",text:"Duyệt từ trái sang phải; mỗi vị trí sau có một vị trí trước."},{title:"Đếm và in",formula:"if s[i] < s[i - 1]: dem += 1",text:"Thứ tự ký tự '0' đến '9' trùng thứ tự số."}],
 python:"s = input()\ndem = 0\nfor i in range(1, len(s)):\n    if s[i] < s[i - 1]:\n        dem += 1\nprint(dem)",
 parse(raw){const s=lines(raw,1)[0];if(s.length<2||s.length>100||/[^0-9]/.test(s))throw Error("S cần 2–100 chữ số 0–9.");return s;},
 trace(s){let dem=0,F=[f(1,"Đọc xâu","Giữ nguyên "+s.length+" chữ số.",{s},pairScene(s)),f(2,"Khởi tạo","Chưa xét cặp nào.",{s,dem},pairScene(s,null,dem))],prev=0;for(let i=1;i<s.length;i++){const yes=s[i]<s[i-1];if(yes)dem++;if(s.length<=12||i<=4||i>=s.length-3){let skip=i-prev-1;F.push(f(yes?5:4,"So cặp "+i,(skip?"Gộp "+skip+" cặp giữa. ":"")+s[i-1]+" và "+s[i]+(yes?" giảm.":" không giảm."),{s,i,dem},pairScene(s,i,dem,i,skip)));prev=i;}}let output=String(dem);F.push(f(6,"In số bước giảm",output,{s,i:s.length-1,dem,output},pairScene(s,s.length-1,dem,s.length-1)));return {output,frames:F};},
 quiz:[{prompt:"Ví dụ 1 có bao nhiêu cặp kề nhau?",answer:"1",why:"Hai chữ số có một cặp."},{prompt:"Chữ số đứng sau trong 21 là gì?",answer:"1",why:"1 ở bên phải."},{prompt:"Số bước giảm của 21?",answer:"1",why:"1 nhỏ hơn 2."}],
 mistake:{wrong:"Dùng <= thay cho <.",why:"Hai chữ bằng nhau không giảm.",input:"22",wrongOutput:"1"},
 challenge:test("010210","3","Các cặp 1→0, 2→1, 1→0 giảm."),
 tests:[test("21","1","Ví dụ 1."),test("321","2","Ví dụ 2."),test("12","0","Tăng."),test("22","0","Bằng."),test("00","0","Hai số 0."),test("010","1","Giữ số 0 đầu."),test("9876543210","9","Giảm liên tục."),test("0123456789","0","Tăng liên tục."),test("9090","2","Giảm xen kẽ."),test("1232123","2","Hai lần giảm.")]
};
function diffScene(a,i=null,d=null,mx=null,mn=null,tong=null,done=0,skip=0){const n=a.length;let q=shell("MỰC NƯỚC · CHÊNH LỆCH","Độ chênh là khoảng cách tuyệt đối giữa hai mốc đo.",P.blue);q+=chip(24,70,180,"LỚN NHẤT",mx===null?"—":mx,P.blue)+chip(215,70,180,"NHỎ NHẤT",mn===null?"—":mn,P.teal)+chip(406,70,210,"TỔNG",tong===null?"—":tong,P.gold)+r(24,128,592,137,"#fff","#c7dce5",14);
 let ids=n<=7?Array.from({length:n},(_,j)=>j):[...new Set([0,1,n-2,n-1,...(i===null?[]:[Math.max(0,i-1),i])])].sort((a,b)=>a-b),step=552/ids.length,max=Math.max(1,...ids.map(j=>a[j])),pts=[];
 ids.forEach((j,k)=>{let x=44+step*(k+.5),h=a[j]*65/max,y=242-h;pts.push([x,y]);q+=r(x-step*.26,y,step*.52,h,"#a8d6ea",(i===j||i-1===j)&&i!==null?P.blue:"none",3)+t(x,y-5,a[j],11,P.ink,"middle")+t(x,255,"M"+(j+1),10,P.muted,"middle");if(k&&j===ids[k-1]+1)q+=l(pts[k-1][0],pts[k-1][1],x,y,P.blue,1.5);if(k&&j-ids[k-1]>1)q+=t(x-step/2,248,"…",11,P.muted,"middle");});
 if(i!==null){const p=pts[ids.indexOf(i-1)],z=pts[ids.indexOf(i)];q+=mark("M "+p[0]+" "+p[1]+" L "+z[0]+" "+z[1],P.gold,3);q+=t(320,149,"|"+a[i]+" − "+a[i-1]+"| = "+d,16,P.gold,"middle");}
 return q+footer(skip?"Gộp "+skip+" cặp giữa; cập nhật đủ số liệu.":"Đã xét "+done+"/"+(n-1)+" độ chênh · … là vùng gộp.",P.blue);
}
const DS105={
 metric:{key:"tong",label:"Tổng độ chênh"},hook:"Tính khoảng cách giữa hai lần đo cạnh nhau rồi thống kê lớn nhất, nhỏ nhất và tổng.",
 concept:[{title:"Độ chênh tuyệt đối",text:"abs(b−a) không âm dù mực nước tăng hay giảm."},{title:"Cặp đầu tiên",text:"N≥2, nên dùng độ chênh đầu tiên để khởi tạo cả ba biến. Không đặt nhỏ nhất bằng 0 tùy tiện."},{title:"Ba thống kê",text:"Mỗi cặp cập nhật lớn nhất, nhỏ nhất và cộng vào tổng, kể cả độ chênh bằng 0."}],
 strategy:[{title:"Đọc và khởi tạo",formula:"mx = mn = tong = abs(a[1] - a[0])",text:"Xử lý cặp đầu tiên."},{title:"Duyệt phần còn lại",formula:"d = abs(a[i] - a[i - 1])",text:"Chỉ số i từ 2 tới N−1; cập nhật bằng max, min và cộng."},{title:"In đúng thứ tự",formula:"print(mx, mn, tong)",text:"Lớn nhất, nhỏ nhất, tổng."}],
 python:"n = int(input())\na = list(map(int, input().split()))\nd = abs(a[1] - a[0])\nmx = mn = tong = d\nfor i in range(2, n):\n    d = abs(a[i] - a[i - 1])\n    mx = max(mx, d)\n    mn = min(mn, d)\n    tong += d\nprint(mx, mn, tong)",
 parse(raw){const z=lines(raw,2),n=int(tokens(z[0],1)[0],2,50000,"N");return [n,tokens(z[1],n).map(s=>int(s,0,100000,"Số đo"))];},
 trace(data){const [n,a]=data;let d=Math.abs(a[1]-a[0]),mx=d,mn=d,tong=d,F=[f(2,"Đọc dãy số","Có "+n+" mốc đo.",{n},diffScene(a)),f(4,"Cặp đầu tiên","Cả ba biến ban đầu bằng "+d+".",{n,d,mx,mn,tong},diffScene(a,1,d,mx,mn,tong,1))],prev=1;for(let i=2;i<n;i++){d=Math.abs(a[i]-a[i-1]);mx=Math.max(mx,d);mn=Math.min(mn,d);tong+=d;if(n<=12||i<=4||i>=n-3){let skip=i-prev-1;F.push(f(9,"Cập nhật cặp "+i,(skip?"Đã gộp "+skip+" cặp giữa. ":"")+"Độ chênh "+d+", tổng "+tong+".",{n,i,d,mx,mn,tong},diffScene(a,i,d,mx,mn,tong,i,skip)));prev=i;}}const output=mx+" "+mn+" "+tong;F.push(f(10,"In ba thống kê",output,{n,...(n>2?{i:n-1}:{}),d,mx,mn,tong,output},diffScene(a,n-1,d,mx,mn,tong,n-1)));return {output,frames:F};},
 quiz:[{prompt:"Độ chênh đầu tiên của ví dụ 1?",answer:"4",why:"|14−10|=4."},{prompt:"Độ chênh nhỏ nhất?",answer:"0",why:"Hai số cuối bằng nhau."},{prompt:"Tổng các độ chênh?",answer:"12",why:"4+5+3+0=12."}],
 mistake:{wrong:"Khởi tạo mn bằng 0.",why:"Nếu mọi cặp đều chênh dương, nhỏ nhất phải dương.",input:"4\n3 8 15 20",wrongOutput:"7 0 17"},
 challenge:test("4\n0 7 7 1","7 0 13","Các độ chênh 7,0,6."),
 tests:[test("5\n10 14 9 12 12","5 0 12","Ví dụ 1."),test("4\n3 8 15 20","7 5 17","Ví dụ 2."),test("2\n0 0","0 0 0","Một cặp bằng."),test("2\n0 100000","100000 100000 100000","Một cặp cực đại."),test("2\n9 1","8 8 8","Giảm."),test("3\n5 5 5","0 0 0","Đều bằng."),test("3\n0 9 0","9 9 18","Tăng giảm."),test("4\n1 2 4 7","3 1 6","Tăng dần."),test("4\n8 4 2 1","4 1 7","Giảm dần."),test("4\n0 100000 0 100000","100000 100000 300000","Biên xen kẽ.")]
};
const names=["CHUOT","TRAU","HO","MEO","RONG","RAN","NGUA","DE","KHI","GA","CHO","HEO"],vi=["Chuột","Trâu","Hổ","Mèo","Rồng","Rắn","Ngựa","Dê","Khỉ","Gà","Chó","Heo"];
function zodiac(y,delta=null,j=null,out=null){let q=shell("VÒNG MƯỜI HAI CON GIÁP","Theo quy ước đề: mốc 2020 là CHUOT.",P.teal);q+=chip(24,70,180,"NĂM CẦN TRA",y,P.blue)+chip(215,70,180,"HIỆU SO VỚI MỐC",delta===null?"—":delta,P.gold)+chip(406,70,210,"CHỈ SỐ VÒNG",j===null?"—":j,P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 const cx=320,cy=196,rx=237,ry=45;
 for(let i=0;i<12;i++){let a=i*Math.PI/6-Math.PI/2,x=cx+rx*Math.cos(a),yy=cy+ry*Math.sin(a);q+=r(x-31,yy-13,62,26,j===i?"#a5e0ca":"#e7f0f6",j===i?P.teal:"#bfd8e3",7)+t(x,yy+4,i+" "+vi[i],11,P.ink,"middle");if(j===i)q+=mark("M "+(x-29)+" "+(yy-11)+" H "+(x+29)+" V "+(yy+11)+" H "+(x-29)+" Z",P.teal);}
 q+=t(cx,190,"2020 → 0",12,P.muted,"middle")+t(cx,211,out===null?"Chu kỳ 12":out,21,P.teal,"middle");
 return q+footer(out===null?"Số dư Python luôn từ 0 đến 11, kể cả hiệu âm.":"In "+out+" · tên viết hoa không dấu.",P.teal);
}
const CK031={
 metric:{key:"i",label:"Chỉ số con giáp"},strictOutput:true,hook:"Lấy số năm lệch khỏi 2020, chia dư 12 để tìm đúng vị trí.",
 concept:[{title:"Mốc 2020",text:"Theo đúng quy ước đề, 2020 ứng với CHUOT, chỉ số 0."},{title:"Vòng 12",text:"Sau 12 năm tên con giáp lặp lại. Danh sách có chỉ số 0…11."},{title:"Năm trước 2020",text:"Python dùng số dư không âm khi chia cho 12; 2019 cho số dư 11, HEO."}],
 strategy:[{title:"Đọc và lập bảng",formula:"y = int(input())",text:"Lưu đúng 12 tên theo thứ tự đề."},{title:"Lấy số dư",formula:"i = (y - 2020) % 12",text:"Không dùng trị tuyệt đối; giữ đúng hướng quanh vòng."},{title:"Tra cứu và in",formula:"print(con_giap[i])",text:"Tên viết hoa không dấu như đề."}],
 python:"y = int(input())\ncon_giap = ['CHUOT', 'TRAU', 'HO', 'MEO', 'RONG', 'RAN', 'NGUA', 'DE', 'KHI', 'GA', 'CHO', 'HEO']\nhieu = y - 2020\ni = hieu % 12\nprint(con_giap[i])",
 parse(raw){return int(tokens(lines(raw,1)[0],1)[0],1900,1000000,"Năm");},
 trace(y){let hieu=y-2020,i=((hieu%12)+12)%12,output=names[i];return {output,frames:[f(2,"Lập vòng con giáp","Năm cần tra "+y+".",{y},zodiac(y)),f(3,"Tính hiệu","Lệch "+hieu+" năm so với mốc.",{y,hieu},zodiac(y,hieu)),f(4,"Lấy số dư","Chỉ số là "+i+".",{y,hieu,i},zodiac(y,hieu,i)),f(5,"In tên con giáp",output,{y,hieu,i,output},zodiac(y,hieu,i,output))]};},
 quiz:[{prompt:"Năm mốc của ví dụ 1?",answer:"2020",why:"2020 ứng với CHUOT."},{prompt:"2024 − 2020 bằng bao nhiêu?",answer:"4",why:"Lệch 4 năm."},{prompt:"Tên con giáp chỉ số 4?",answer:"RONG",why:"Đếm từ CHUOT chỉ số 0."}],
 mistake:{wrong:"Dùng abs(y−2020) trước khi chia dư.",why:"Năm trước mốc phải đi ngược vòng.",input:"2019",wrongOutput:"TRAU"},
 challenge:test("2031","HEO","11 năm sau mốc."),
 tests:[test("2024","RONG","Ví dụ 1."),test("2026","NGUA","Ví dụ 2."),test("2020","CHUOT","Mốc."),test("2019","HEO","Năm trước mốc."),test("2018","CHO","Hai năm trước."),test("1900","CHUOT","Lùi 10 chu kỳ."),test("2032","CHUOT","Tiến một chu kỳ."),test("2021","TRAU","Chỉ số 1."),test("2023","MEO","Chỉ số 3."),test("1000000","CHUOT","Năm lớn.")]
};
const lessons={CS131,DS105,CK031};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
