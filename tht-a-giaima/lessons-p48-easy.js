/* Trang 48: TG120 DL076 DT037 MP046. */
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
function dateScene(a,b,years=null,months=null,stage=0){const fmt=d=>d.map((s,i)=>i===2?String(s):String(s).padStart(2,"0")).join("/");let q=shell("TUỔI TRÒN · SO NGÀY THÁNG","Theo quy tắc đề: thiếu ngày thì trừ tháng, thiếu tháng vay năm.",P.blue)+chip(24,70,180,"NGÀY SINH",fmt(a),P.blue)+chip(215,70,180,"NĂM TRÒN",years===null?"—":years,P.teal)+chip(406,70,210,"THÁNG LẺ",months===null?"—":months,P.gold)+r(24,128,592,137,"#fff","#c7dce5",14);
 q+=r(45,154,215,74,"#e2edf6","#c3d9e5",10)+t(152,177,"NGÀY SINH",12,P.muted,"middle")+t(152,209,fmt(a),19,P.ink,"middle")+r(380,154,215,74,"#d2eadf","#c3d9e5",10)+t(488,177,"NGÀY KHÁM",12,P.muted,"middle")+t(488,209,fmt(b),19,P.ink,"middle")+mark("M 263 191 H 377 l -8 -5 M 377 191 l -8 5",P.teal);
 q+=t(320,252,stage===0?"Đọc hai ngày hợp lệ":stage===1?"Hiệu năm và tháng thô":stage===2?b[0]<a[0]?"Chưa đủ ngày: trừ 1 tháng":"Đủ ngày, không trừ tháng":"Nếu tháng âm, vay 1 năm +12 tháng",13,P.muted,"middle");
 return q+footer("Không dồn ngày cuối tháng; dùng quy tắc so ngày d2<d1 của đề.",P.blue);
}
function isDate(d,m,y){let days=[31,(y%400===0||y%4===0&&y%100!==0)?29:28,31,30,31,30,31,31,30,31,30,31];return d>=1&&d<=days[m-1];}
const TG120={
 metric:{key:"years",label:"Số năm tròn"},hook:"Tính hiệu năm/tháng, nếu ngày khám chưa đủ ngày sinh thì giảm một tháng; tháng âm vay một năm.",
 concept:[{title:"Ngày thật hợp lệ",text:"Tháng có số ngày khác nhau, năm nhuận theo Gregory. Ngày khám sau ngày sinh."},{title:"Tháng tròn",text:"Theo đề nếu ngày khám d2<d1 thì chưa trọn tháng; trừ một tháng, không dùng quy ước ngày cuối tháng."},{title:"Vay năm",text:"Nếu tháng âm, giảm tuổi năm một và cộng 12 vào tháng."}],
 strategy:[{title:"Tính hiệu",formula:"years = y2 - y1; months = m2 - m1",text:"Chưa xét ngày."},{title:"So ngày",formula:"if d2 < d1: months -= 1",text:"Thiếu ngày thì giảm tháng."},{title:"Vay và in",formula:"if months < 0: years -= 1; months += 12",text:"Sau đó in years,months."}],
 python:"d1, m1, y1 = map(int, input().split())\nd2, m2, y2 = map(int, input().split())\nyears = y2 - y1\nmonths = m2 - m1\nif d2 < d1:\n    months -= 1\nif months < 0:\n    years -= 1\n    months += 12\nprint(years, months)",
 parse(raw){let z=lines(raw,2).map(row=>tokens(row,3).map((s,i)=>int(s,i===2?1900:1,i===0?31:i===1?12:2100,["Ngày","Tháng","Năm"][i])));if(z.some(d=>!isDate(...d)))throw Error("Ngày tháng không hợp lệ theo lịch Gregory.");let a=z[0],b=z[1],key=d=>d[2]*10000+d[1]*100+d[0];if(key(b)<=key(a))throw Error("Ngày khám phải sau ngày sinh.");return z;},
 trace(data){let [a,b]=data,[d1,m1,y1]=a,[d2,m2,y2]=b,years=y2-y1,months=m2-m1,v={d1,m1,y1,d2,m2,y2},F=[f(2,"Đọc hai ngày","Ngày khám sau ngày sinh.",v,dateScene(a,b)),f(4,"Hiệu năm và tháng","Hiệu thô "+years+" năm, "+months+" tháng.",{...v,years,months},dateScene(a,b,years,months,1))];if(d2<d1){months--;F.push(f(6,"Thiếu ngày","Giảm một tháng.",{...v,years,months},dateScene(a,b,years,months,2)));}if(months<0){years--;months+=12;F.push(f(9,"Vay một năm","Giảm năm, cộng 12 tháng.",{...v,years,months},dateScene(a,b,years,months,3)));}let output=years+" "+months;F.push(f(10,"In tuổi theo quy tắc đề",output,{...v,years,months,output},dateScene(a,b,years,months,3)));return {output,frames:F};},
 quiz:[{prompt:"Ví dụ 1, hiệu năm là bao nhiêu?",answer:"11",why:"2026−2015."},{prompt:"Hiệu tháng là bao nhiêu?",answer:"3",why:"8−5."},{prompt:"Ngày 20 đã đủ qua ngày 10 chưa? Gõ YES/NO.",answer:"YES",why:"20≥10 nên không giảm tháng."}],
 mistake:{wrong:"Chỉ lấy hiệu năm và tháng, không so ngày.",why:"Nếu d2<d1 phải trừ tháng.",input:"25 10 2016\n10 3 2026",wrongOutput:"9 5"},
 challenge:test("31 1 2024\n29 2 2024","0 0","Theo đề chưa đến ngày 31 tháng 2, chưa tròn tháng."),
 tests:[test("10 5 2015\n20 8 2026","11 3","Ví dụ 1."),test("25 10 2016\n10 3 2026","9 4","Ví dụ 2."),test("1 1 2000\n2 1 2000","0 0","Một ngày sau."),test("1 1 2000\n1 2 2000","0 1","Đúng tháng."),test("1 1 2000\n1 1 2001","1 0","Đúng sinh nhật."),test("29 2 2000\n28 2 2001","0 11","Thiếu ngày theo đề."),test("31 1 2024\n29 2 2024","0 0","Thiếu ngày."),test("31 12 2000\n1 1 2001","0 0","Vay năm."),test("1 1 1900\n1 1 2100","200 0","Biên năm."),test("31 12 2099\n31 12 2100","1 0","Đúng ngày.")]
};
function divisible(a,i=null,d2=null,d3=null,d6=null,skip=0){let n=a.length,q=shell("BA BỘ ĐẾM · CHIA HẾT 2,3,6","Cùng một phần tử có thể thuộc cả ba nhóm.",P.teal)+chip(24,70,180,"CHIA HẾT 2",d2===null?"—":d2,P.blue)+chip(215,70,180,"CHIA HẾT 3",d3===null?"—":d3,P.gold)+chip(406,70,210,"CHIA HẾT 6",d6===null?"—":d6,P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 [2,3,6].forEach((k,j)=>{let x=42+j*194,yes=i!==null&&a[i]%k===0;q+=r(x,153,168,69,i===null?"#e6eef6":yes?"#ccebdd":"#f3d8da","#c3d9e5",8)+t(x+84,175,"Chia "+k,13,P.muted,"middle")+t(x+84,204,i===null?"—":a[i]+" % "+k+" = "+a[i]%k,14,yes?P.teal:P.ink,"middle");});
 q+=t(320,248,i===null?"Chờ xét phần tử":"Phần tử "+(i+1)+": "+a[i],14,P.muted,"middle");
 return q+footer(skip?"Gộp "+skip+" phần tử giữa; ba bộ đếm đã cập nhật đầy đủ.":"Đã xét "+(i===null?0:i+1)+"/"+n+" phần tử.",P.teal);
}
const DL076={
 metric:{key:"d6",label:"Số phần tử chia hết 6"},hook:"Dùng ba phép kiểm độc lập; một số chia hết cho 6 phải được tính vào cả ba nhóm.",
 concept:[{title:"Chia hết",text:"x%k==0 nghĩa là x chia hết cho k."},{title:"Ba bộ đếm",text:"D2 đếm chia 2, D3 đếm chia 3, D6 đếm chia cả 2 và 3."},{title:"Không loại trừ",text:"Một số chia hết cho 6 thỏa cả ba điều kiện. Đếm từng vị trí, kể cả giá trị lặp."}],
 strategy:[{title:"Đọc và khởi tạo",formula:"d2 = d3 = d6 = 0",text:"Dãy N số dương."},{title:"Kiểm độc lập",formula:"if x % 2 == 0: d2 += 1",text:"Tương tự if chia 3 và if chia 6, không dùng elif."},{title:"In ba số",formula:"print(d2, d3, d6)",text:"Thứ tự 2,3,6."}],
 python:"n = int(input())\na = list(map(int, input().split()))\nd2 = d3 = d6 = 0\nfor x in a:\n    if x % 2 == 0:\n        d2 += 1\n    if x % 3 == 0:\n        d3 += 1\n    if x % 6 == 0:\n        d6 += 1\nprint(d2, d3, d6)",
 parse(raw){let z=lines(raw,2),n=int(tokens(z[0],1)[0],1,100000,"N");return tokens(z[1],n).map(s=>int(s,1,1000000,"Phần tử"));},
 trace(a){let n=a.length,d2=0,d3=0,d6=0,prev=0,F=[f(2,"Đọc dãy","Có "+n+" phần tử.",{n},divisible(a)),f(3,"Khởi tạo ba đếm","Chưa xét số nào.",{n,d2,d3,d6},divisible(a,null,d2,d3,d6))];for(let i=0;i<n;i++){let x=a[i];if(x%2===0)d2++;if(x%3===0)d3++;if(x%6===0)d6++;if(n<=12||i<4||i>=n-3){let skip=i-prev;F.push(f(x%6===0?10:9,"Xét phần tử "+(i+1),(skip?"Gộp "+skip+" số giữa. ":"")+"Ba phép chia dư của "+x+".",{n,x,d2,d3,d6},divisible(a,i,d2,d3,d6,skip)));prev=i+1;}}let output=d2+" "+d3+" "+d6;F.push(f(11,"In ba số",output,{n,x:a.at(-1),d2,d3,d6,output},divisible(a,n-1,d2,d3,d6)));return {output,frames:F};},
 quiz:[{prompt:"Ví dụ 1 có mấy số chia hết 2?",answer:"3",why:"2,6,12."},{prompt:"Có mấy số chia hết 3?",answer:"4",why:"3,6,9,12."},{prompt:"Có mấy số chia hết cả 2 và 3?",answer:"2",why:"6,12."}],
 mistake:{wrong:"Dùng if/elif để chỉ cộng vào một nhóm.",why:"Số 6 phải vào cả ba nhóm.",input:"1\n6",wrongOutput:"1 0 0"},
 challenge:test("4\n6 6 2 3","3 3 2","Hai số 6 tính hai lượt ở mọi nhóm."),
 tests:[test("6\n2 3 6 9 12 7","3 4 2","Ví dụ 1."),test("5\n4 6 10 15 18","4 3 2","Ví dụ 2."),test("1\n1","0 0 0","Không chia hết."),test("1\n2","1 0 0","Chỉ 2."),test("1\n3","0 1 0","Chỉ 3."),test("1\n6","1 1 1","Cả ba."),test("4\n6 6 2 3","3 3 2","Có lặp."),test("3\n5 7 11","0 0 0","Không nhóm."),test("2\n999999 1000000","1 1 0","Biên."),test("3\n12 18 24","3 3 3","Đều chia 6.")]
};
function oddProduct(l0,r0,x=null,prod=null,dem=null,skip=0){let q=shell("THẺ BA CHỮ SỐ · TÍCH LẺ","Tích lẻ khi và chỉ khi cả ba chữ số đều lẻ.",P.purple)+chip(24,70,180,"ĐOẠN [L,R]",l0+"–"+r0,P.blue)+chip(215,70,180,"SỐ ĐANG XÉT",x===null?"—":x,P.gold)+chip(406,70,210,"SỐ HỢP LỆ",dem===null?"—":dem,P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 if(x!==null){let s=String(x);for(let i=0;i<3;i++){let xx=160+i*160,v=+s[i];q+=r(xx-48,158,96,66,v%2?"#cbeadc":"#f2d7db","#c3d9e5",8)+t(xx,178,["Hàng trăm","Hàng chục","Hàng đơn vị"][i],10,P.muted,"middle")+t(xx,207,v,25,P.ink,"middle");}q+=t(320,251,s.split("").join(" × ")+" = "+prod,17,prod%2?P.teal:P.red,"middle");}else q+=t(320,198,"Chờ thử từng số ba chữ số",16,P.muted,"middle");
 return q+footer(skip?"Gộp "+skip+" số giữa; đếm đầy đủ từng số.":prod===null?"Chỉ số lẻ được tính.":prod%2?"Tích lẻ · cộng một.":"Tích chẵn · không cộng.",P.purple);
}
const DT037={
 metric:{key:"dem",label:"Số thẻ tích lẻ"},hook:"Tách ba chữ số, nhân rồi kiểm lẻ; duyệt đủ từ L đến R, kể cả hai đầu.",
 concept:[{title:"Ba chữ số",text:"Số x có đúng ba chữ số: trăm, chục, đơn vị."},{title:"Tích lẻ",text:"Chỉ khi cả ba chữ số lẻ thì tích lẻ; chữ số 0 cho tích 0 chẵn."},{title:"Đoạn đóng",text:"Xét L và R cùng mọi số ở giữa, mỗi số một lần."}],
 strategy:[{title:"Đọc hai cận",formula:"l,r = map(int, input().split())",text:"100≤L≤R≤999."},{title:"Tách chữ số",formula:"tich = (x // 100) * (x // 10 % 10) * (x % 10)",text:"Tính tích cả ba."},{title:"Đếm",formula:"if tich % 2 == 1: dem += 1",text:"In tổng số thẻ hợp lệ."}],
 python:"l, r = map(int, input().split())\ndem = 0\nfor x in range(l, r + 1):\n    tich = (x // 100) * (x // 10 % 10) * (x % 10)\n    if tich % 2 == 1:\n        dem += 1\nprint(dem)",
 parse(raw){let z=tokens(lines(raw,1)[0],2),l0=int(z[0],100,999,"L");return [l0,int(z[1],l0,999,"R")];},
 trace(d){let [l,r]=d,dem=0,tich=0,prev=l-1,F=[f(1,"Đọc đoạn","Xét "+l+" đến "+r+".",{l,r},oddProduct(l,r)),f(2,"Khởi tạo","Chưa đếm thẻ.",{l,r,dem},oddProduct(l,r,null,null,dem))];for(let x=l;x<=r;x++){tich=Math.floor(x/100)*(Math.floor(x/10)%10)*(x%10);let yes=tich%2===1;if(yes)dem++;if(r-l<12||x<l+4||x>r-3){let skip=x-prev-1;F.push(f(yes?6:5,"Xét số "+x,(skip?"Gộp "+skip+" số giữa. ":"")+"Tích "+tich+(yes?" lẻ.":" chẵn."),{l,r,x,tich,dem},oddProduct(l,r,x,tich,dem,skip)));prev=x;}}let output=String(dem);F.push(f(7,"In số thẻ",output,{l,r,x:r,tich,dem,output},oddProduct(l,r,r,tich,dem)));return {output,frames:F};},
 quiz:[{prompt:"Số 111 có tích bằng bao nhiêu?",answer:"1",why:"1×1×1."},{prompt:"Số 110 có tích bằng bao nhiêu?",answer:"0",why:"Có chữ số 0."},{prompt:"Ví dụ 1 có mấy số hợp lệ?",answer:"5",why:"111,113,115,117,119."}],
 mistake:{wrong:"Chỉ kiểm số x lẻ thay vì tích chữ số.",why:"Số lẻ có thể chứa chữ số chẵn.",input:"201 201",wrongOutput:"1"},
 challenge:test("100 999","125","Mỗi vị trí có 5 chữ số lẻ, 5³=125."),
 tests:[test("110 120","5","Ví dụ 1."),test("110 135","8","Ví dụ 2."),test("100 100","0","Có 0."),test("111 111","1","Toàn lẻ."),test("201 201","0","Có 2."),test("999 999","1","Toàn lẻ."),test("100 109","0","Chữ hàng chục 0."),test("111 119","5","Năm đơn vị lẻ."),test("200 299","0","Hàng trăm chẵn."),test("100 999","125","Toàn miền.")]
};
function bus(n,i=null,d=null,u=null,cur=null,max=null,skip=0){let q=shell("XE BUÝT · XUỐNG TRƯỚC, LÊN SAU","Chỉ mô phỏng số người theo đề, không phải giới hạn tải xe thật.",P.blue)+chip(24,70,180,"TRẠM",i===null?"—":i+1,P.blue)+chip(215,70,180,"ĐANG CÓ",cur===null?"—":cur,P.teal)+chip(406,70,210,"ĐÔNG NHẤT",max===null?"—":max,P.gold)+r(24,128,592,137,"#fff","#c7dce5",14);
 q+=r(215,154,210,80,"#d1e8f2",P.blue,14)+r(233,170,174,31,"#e7f0f6","#c3d9e5",6)+t(320,192,cur===null?"—":cur+" khách",17,P.ink,"middle")+'<circle cx="255" cy="236" r="9" fill="#46697d"/><circle cx="385" cy="236" r="9" fill="#46697d"/>';
 if(i!==null){q+=t(106,175,"Xuống "+d,14,P.gold,"middle")+mark("M 210 194 H 78 l 8 -5 M 78 194 l 8 5",P.gold)+t(534,175,"Lên "+u,14,P.teal,"middle")+mark("M 563 194 H 430 l 8 -5 M 430 194 l 8 5",P.teal);}
 return q+footer(skip?"Gộp "+skip+" trạm giữa, số khách/max đã cập nhật đủ.":"Sau "+(i===null?0:i+1)+"/"+n+" trạm; khách xuống trước.",P.blue);
}
const MP046={
 metric:{key:"dang_co",label:"Khách đang có"},hook:"Mỗi trạm khách xuống trước, lên sau. Cập nhật số đông nhất và số đang có.",
 concept:[{title:"Xe ban đầu trống",text:"dang_co=0, lon_nhat=0."},{title:"Thứ tự lên xuống",text:"Trừ d trước rồi cộng u; không thể có nhiều hơn số trước khi xuống hoặc sau khi lên."},{title:"Kỷ lục",text:"Sau mỗi trạm, so dang_co với lon_nhat. In kỷ lục và số khách cuối."}],
 strategy:[{title:"Đọc số trạm",formula:"dang_co = lon_nhat = 0",text:"Xe trống."},{title:"Cập nhật từng trạm",formula:"dang_co = dang_co - d + u",text:"Đọc d,u từng dòng; xuống trước lên sau."},{title:"Cập nhật và in",formula:"lon_nhat = max(lon_nhat, dang_co)",text:"In lon_nhat,dang_co."}],
 python:"n = int(input())\ndang_co = lon_nhat = 0\nfor i in range(n):\n    d, u = map(int, input().split())\n    dang_co = dang_co - d + u\n    lon_nhat = max(lon_nhat, dang_co)\nprint(lon_nhat, dang_co)",
 parse(raw){let z=rows(raw),n=int(tokens(z[0],1)[0],1,100000,"N");if(z.length!==n+1)throw Error("Cần đúng N dòng trạm.");let cur=0;return z.slice(1).map(s=>{let [d,u]=tokens(s,2).map((s,i)=>int(s,0,1000,["Xuống","Lên"][i]));if(d>cur)throw Error("Số khách xuống vượt số khách đang trên xe.");cur+=u-d;return [d,u];});},
 trace(a){let n=a.length,dang_co=0,lon_nhat=0,prev=0,F=[f(1,"Đọc số trạm","Có "+n+" trạm.",{n},bus(n)),f(2,"Xe trống","Ban đầu có 0 khách.",{n,dang_co,lon_nhat},bus(n,null,null,null,dang_co,lon_nhat))];for(let i=0;i<n;i++){let [d,u]=a[i];dang_co+=u-d;lon_nhat=Math.max(lon_nhat,dang_co);if(n<=12||i<4||i>=n-3){let skip=i-prev;F.push(f(6,"Xử lý trạm "+(i+1),(skip?"Gộp "+skip+" trạm giữa. ":"")+"Xuống "+d+", lên "+u+", còn "+dang_co+".",{n,i,d,u,dang_co,lon_nhat},bus(n,i,d,u,dang_co,lon_nhat,skip)));prev=i+1;}}let [d,u]=a[n-1],output=lon_nhat+" "+dang_co;F.push(f(7,"In hai số",output,{n,i:n-1,d,u,dang_co,lon_nhat,output},bus(n,n-1,d,u,dang_co,lon_nhat)));return {output,frames:F};},
 quiz:[{prompt:"Ví dụ 1, sau trạm 1 có mấy khách?",answer:"10",why:"0−0+10."},{prompt:"Trạm 2 sau xuống và lên có mấy khách?",answer:"12",why:"10−4+6."},{prompt:"Khách cuối cùng?",answer:"9",why:"12−5+2."}],
 mistake:{wrong:"Chỉ in số khách cuối cho cả hai kết quả.",why:"Kỷ lục có thể đạt ở trạm trước.",input:"3\n0 10\n4 6\n5 2",wrongOutput:"9 9"},
 challenge:test("3\n0 5\n5 0\n0 2","5 2","Đông nhất 5, cuối 2."),
 tests:[test("3\n0 10\n4 6\n5 2","12 9","Ví dụ 1."),test("4\n0 8\n3 5\n6 1\n2 4","10 7","Ví dụ 2."),test("1\n0 0","0 0","Xe luôn trống."),test("1\n0 1000","1000 1000","Một trạm cực đại."),test("2\n0 5\n5 0","5 0","Xuống hết."),test("2\n0 5\n0 5","10 10","Chỉ lên."),test("2\n0 5\n5 5","5 5","Thay tất cả."),test("3\n0 5\n5 0\n0 2","5 2","Đỉnh trước."),test("3\n0 2\n1 3\n4 0","4 0","Trống cuối."),test("2\n0 1000\n0 1000","2000 2000","Hai trạm lớn.")]
};
const lessons={TG120,DL076,DT037,MP046};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
