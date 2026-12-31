/* Trang 30: TT055 SH046 CS083. */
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
function water(p,w,m4=null,m6=null,ok=null){let q=shell("LƯỢNG NƯỚC · HAI NGƯỠNG","Phân loại theo quy ước bài toán, không phải định mức pháp lý/thực tế.",P.teal)+chip(24,70,180,"SỐ NGƯỜI",p,P.blue)+chip(215,70,180,"NƯỚC (m³)",w,P.teal)+chip(406,70,210,"NGƯỠNG 4P / 6P",m4===null||m6===null?"—":m4+" / "+m6,P.gold)+r(24,128,592,137,"#fff","#c7dce5",14);
 if(m4!==null&&m6!==null){const max=Math.max(w,m6+1),x0=46,width=548,px=z=>x0+width*z/max;q+=r(x0,181,px(m4)-x0,30,"#a8ddcb","none",0)+r(px(m4),181,px(m6)-px(m4),30,"#efdb9d","none",0)+r(px(m6),181,px(max)-px(m6),30,"#eeb7c2","none",0)+l(px(m4),175,px(m4),219,P.teal,1.5)+l(px(m6),175,px(m6),219,P.gold,1.5);q+=t(x0,168,"0",10,P.muted)+t(px(m4),233,"4P="+m4,10,P.teal,"middle")+t(px(m6),250,"6P="+m6,10,P.gold,"middle")+mark("M "+px(w)+" 157 V 180",P.blue,3)+t(Math.min(560,Math.max(80,px(w))),150,"W="+w,13,P.blue,"middle");}
 else q+=t(320,198,"Chờ tính hai ngưỡng 4×P và 6×P",16,P.muted,"middle");
 return q+footer(ok===null?"Xanh: ≤4P · vàng: >4P đến 6P · hồng: >6P.":"In "+ok+".",P.teal);
}
const TT055={
 metric:{key:"w",label:"Lượng nước (m³)"},strictOutput:true,hook:"Tính hai ngưỡng theo số người, rồi so lượng nước với 4P và 6P.",
 concept:[{title:"Hai ngưỡng",text:"Bài toán quy ước mức rất tiết kiệm đến 4P và mức bình thường đến 6P."},{title:"Dấu bằng",text:"W=4P thuộc RAT_TIET_KIEM; W=6P thuộc BINH_THUONG."},{title:"Ba nhãn",text:"Nếu vượt 6P thì TIEU_THU_CAO. Đây là cách phân loại giả lập của đề."}],
 strategy:[{title:"Đọc P và W",formula:"p, w = map(int, input().split())",text:"Số người và lượng nước cùng dòng."},{title:"Tính ngưỡng",formula:"m4 = 4 * p; m6 = 6 * p",text:"Nhân theo số người."},{title:"Phân nhánh",formula:"if w <= m4: ... elif w <= m6: ...",text:"Xét từ ngưỡng nhỏ đến lớn, in nhãn đúng chữ hoa."}],
 python:"p, w = map(int, input().split())\nm4 = 4 * p\nm6 = 6 * p\nif w <= m4:\n    loai = 'RAT_TIET_KIEM'\nelif w <= m6:\n    loai = 'BINH_THUONG'\nelse:\n    loai = 'TIEU_THU_CAO'\nprint(loai)",
 parse(raw){let z=tokens(lines(raw,1)[0],2);return [int(z[0],1,20,"P"),int(z[1],1,500,"W")];},
 trace(d){let [p,w]=d,m4=4*p,m6=6*p,[loai,line]=w<=m4?["RAT_TIET_KIEM",5]:w<=m6?["BINH_THUONG",7]:["TIEU_THU_CAO",9];return {output:loai,frames:[f(1,"Đọc số liệu","P="+p+", W="+w+".",{p,w},water(p,w)),f(3,"Tính hai mốc","4P="+m4+", 6P="+m6+".",{p,w,m4,m6},water(p,w,m4,m6)),f(line,"Chọn mức",loai,{p,w,m4,m6,loai},water(p,w,m4,m6,loai)),f(10,"In nhãn",loai,{p,w,m4,m6,loai,output:loai},water(p,w,m4,m6,loai))]};},
 quiz:[{prompt:"Ví dụ 1 có mấy người?",answer:"4",why:"P=4."},{prompt:"Ngưỡng 4P bao nhiêu?",answer:"16",why:"4×4=16."},{prompt:"W=15 nhỏ hơn ngưỡng 16 bao nhiêu?",answer:"1",why:"16−15=1."}],
 mistake:{wrong:"Dùng < thay cho <= khi so ngưỡng 4P.",why:"Bằng ngưỡng vẫn thuộc rất tiết kiệm.",input:"4 16",wrongOutput:"BINH_THUONG"},
 challenge:test("20 120","BINH_THUONG","Bằng ngưỡng 6P."),
 tests:[test("4 15","RAT_TIET_KIEM","Ví dụ 1."),test("5 32","TIEU_THU_CAO","Ví dụ 2."),test("1 1","RAT_TIET_KIEM","Biên nhỏ."),test("1 4","RAT_TIET_KIEM","Đúng 4P."),test("1 5","BINH_THUONG","Sau 4P."),test("1 6","BINH_THUONG","Đúng 6P."),test("1 7","TIEU_THU_CAO","Sau 6P."),test("20 80","RAT_TIET_KIEM","Biên lớn 4P."),test("20 120","BINH_THUONG","Biên lớn 6P."),test("20 500","TIEU_THU_CAO","W lớn nhất.")]
};
function squareLock(n,r0=null,tong=null,x=null,digit=null,ok=null,skip=0){let q=shell("RƯƠNG BÁU · HAI ĐIỀU KIỆN","N phải chính phương và tổng chữ số phải chia hết cho 3.",P.gold)+chip(24,70,180,"SỐ N",n,P.blue)+chip(215,70,180,"CẠNH r",r0===null?"—":r0,P.teal)+chip(406,70,210,"TỔNG CHỮ SỐ",tong===null?"—":tong,P.gold)+r(24,128,592,137,"#fff","#c7dce5",14);
 if(r0!==null){const side=84,unit=side/r0,y=158,x0=85;q+=r(x0,y,side,side,"#c2e6d9",P.teal,0);if(r0<=12){for(let j=1;j<r0;j++){q+=l(x0+j*unit,y,x0+j*unit,y+side,"#fff",1)+l(x0,y+j*unit,x0+side,y+j*unit,"#fff",1);}}else q+=t(x0+42,y+43,r0+"×"+r0,10,P.ink,"middle");q+=t(210,181,r0+"² = "+r0*r0,13,P.ink)+t(210,208,r0*r0===n?"Bằng N":"Chưa bằng N",12,r0*r0===n?P.teal:P.muted);}
 if(x!==null){q+=t(603,154,"SỐ CÒN LẠI",11,P.muted,"end")+t(603,180,x,19,P.blue,"end");if(digit!==null)q+=t(603,207,"Vừa tách "+digit,13,P.ink,"end");}
 return q+footer(ok!==null?(ok?"YES · cả hai điều kiện đúng.":"NO · thiếu ít nhất một điều kiện."):skip?"Gộp "+skip+" bước tăng cạnh; giá trị r là thật.":"Mảng lớn ghi kích thước; tách chữ số từ phải qua trái.",P.gold);
}
const SH046={
 metric:{key:"tong",label:"Tổng chữ số"},strictOutput:true,hook:"Kiểm riêng mảng vuông và tổng chữ số, phải đạt cả hai điều kiện.",
 concept:[{title:"Số chính phương",text:"Có cạnh nguyên r sao cho r×r=N."},{title:"Tìm cạnh bằng phép nhân",text:"Tăng r từ 1 chừng nào (r+1)²≤N; N≤10⁶ nên tối đa 999 lần tăng."},{title:"Tổng chữ số",text:"Lấy dư 10 để tách chữ số cuối rồi chia nguyên 10, cộng các chữ số. Tổng chia hết cho 3 mới đạt."}],
 strategy:[{title:"Tìm cạnh",formula:"while (r + 1) * (r + 1) <= n: r += 1",text:"Không dùng thư viện hay căn gần đúng."},{title:"Tách chữ số",formula:"tong += x % 10; x //= 10",text:"Dùng bản sao x=n để không thay N."},{title:"Kiểm cả hai",formula:"if r*r == n and tong%3 == 0",text:"YES nếu đồng thời đúng, còn lại NO."}],
 python:"n = int(input())\nr = 1\nwhile (r + 1) * (r + 1) <= n:\n    r += 1\nx = n\ntong = 0\nwhile x > 0:\n    digit = x % 10\n    tong += digit\n    x //= 10\nif r * r == n and tong % 3 == 0:\n    ket_qua = 'YES'\nelse:\n    ket_qua = 'NO'\nprint(ket_qua)",
 parse(raw){return int(tokens(lines(raw,1)[0],1)[0],1,1000000,"N");},
 trace(n){let r=1,prev=1,F=[f(1,"Đọc N","Thẻ số "+n+".",{n},squareLock(n)),f(2,"Bắt đầu cạnh 1","Thử cạnh nguyên.",{n,r},squareLock(n,r))];while((r+1)*(r+1)<=n){r++;if(r<=4||(r+3)*(r+3)>n){let skip=r-prev-1;F.push(f(4,"Tăng cạnh",(skip?"Gộp "+skip+" bước giữa. ":"")+"r="+r+".",{n,r},squareLock(n,r,null,null,null,null,skip)));prev=r;}}let x=n,tong=0,digit;F.push(f(6,"Bắt đầu tách chữ số","Giữ N; dùng x để tách.",{n,r,x,tong},squareLock(n,r,tong,x)));while(x>0){digit=x%10;tong+=digit;x=Math.floor(x/10);F.push(f(10,"Tách chữ số "+digit,"Tổng "+tong+", số còn "+x+".",{n,r,x,tong,digit},squareLock(n,r,tong,x,digit)));}const ok=r*r===n&&tong%3===0,ket_qua=ok?"YES":"NO",v={n,r,x,tong,digit,ket_qua};F.push(f(ok?12:14,"Kiểm hai điều kiện",ket_qua,v,squareLock(n,r,tong,x,digit,ok)),f(15,"In kết quả",ket_qua,{...v,output:ket_qua},squareLock(n,r,tong,x,digit,ok)));return {output:ket_qua,frames:F};},
 quiz:[{prompt:"Cạnh vuông ví dụ 1?",answer:"6",why:"6×6=36."},{prompt:"Tổng chữ số 36?",answer:"9",why:"3+6=9."},{prompt:"Kết quả?",answer:"YES",why:"Chính phương và 9 chia hết 3."}],
 mistake:{wrong:"Dùng or thay vì and.",why:"Phải đạt đồng thời hai điều kiện.",input:"25",wrongOutput:"YES"},
 challenge:test("81","YES","9²=81 và 8+1=9."),
 tests:[test("36","YES","Ví dụ 1."),test("25","NO","Ví dụ 2."),test("1","NO","Vuông nhưng tổng 1."),test("3","NO","Chia 3 nhưng không vuông."),test("9","YES","3², tổng 9."),test("16","NO","4², tổng 7."),test("49","NO","7², tổng 13."),test("81","YES","9², tổng 9."),test("999999","NO","Không chính phương."),test("1000000","NO","1000², tổng 1.")]
};
function diffDigits(s,i=null,d=null,parts=[]){let n=s.length,q=shell("CHỮ SỐ · KHOẢNG CÁCH KỀ NHAU","Mỗi cặp cho một hiệu không âm, nối theo thứ tự trái → phải.",P.purple)+chip(24,70,180,"SỐ CHỮ SỐ",n,P.blue)+chip(215,70,180,"HIỆU HIỆN TẠI",d===null?"—":d,P.gold)+chip(406,70,210,"CẶP ĐÃ XÉT",parts.length,P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 const step=Math.min(75,530/n),x0=320-(n-1)*step/2;for(let j=0;j<n;j++){let x=x0+j*step,sel=i!==null&&(j===i||j===i+1);q+=r(x-step*.36,155,step*.72,49,sel?"#dcd4ff":"#e4eff6",sel?P.purple:"#bfd5e5",8)+t(x,188,s[j],24,P.ink,"middle");if(j<parts.length){let z=x+step/2;q+=t(z,225,parts[j],16,P.teal,"middle");if(j===i)q+=mark("M "+x+" 206 V 214 H "+(x+step)+" V 206",P.purple);}}
 q+=t(320,251,parts.length?parts.join("-"):"Chưa có hiệu nào",17,P.teal,"middle");return q+footer(i===null?"Các thẻ là chữ số gốc; hiệu giữa hai thẻ được nối bằng dấu -.":"|"+s[i]+" − "+s[i+1]+"| = "+d+" · giữ thứ tự.",P.purple);
}
const CS083={
 metric:{key:"d",label:"Hiệu tuyệt đối"},strictOutput:true,hook:"Lấy khoảng cách tuyệt đối giữa từng cặp chữ số cạnh nhau, rồi nối bằng dấu gạch ngang.",
 concept:[{title:"Cặp kề nhau",text:"Chỉ xét s[i], s[i+1], từ trái sang phải."},{title:"Hiệu tuyệt đối",text:"abs(a−b) luôn không âm, dù chữ số sau lớn hay nhỏ."},{title:"Nối đúng định dạng",text:"Mỗi cặp tạo một kết quả; join với '-' không thêm dấu đầu/cuối."}],
 strategy:[{title:"Tách chữ số",formula:"s = str(n)",text:"Đọc N là số nguyên rồi đổi xâu."},{title:"Tính hiệu",formula:"d = abs(int(s[i]) - int(s[i+1]))",text:"Duyệt i=0..len(s)−2."},{title:"Ghép và in",formula:"print('-'.join(phan_tu))",text:"Đổi từng hiệu thành xâu và ghép bằng dấu '-'."}],
 python:"n = int(input())\ns = str(n)\nphan_tu = []\nfor i in range(len(s) - 1):\n    d = abs(int(s[i]) - int(s[i + 1]))\n    phan_tu.append(str(d))\nket_qua = '-'.join(phan_tu)\nprint(ket_qua)",
 parse(raw){return int(tokens(lines(raw,1)[0],1)[0],10,1000000,"N");},
 trace(n){let s=String(n),phan_tu=[],d=null,F=[f(2,"Đọc chữ số","Có "+s.length+" chữ số.",{n,s},diffDigits(s)),f(3,"Khởi tạo danh sách","Chưa có hiệu.",{n,s,phan_tu:[]},diffDigits(s))];for(let i=0;i<s.length-1;i++){d=Math.abs(Number(s[i])-Number(s[i+1]));phan_tu.push(String(d));F.push(f(6,"Hiệu cặp "+(i+1),"|"+s[i]+"−"+s[i+1]+"|="+d+".",{n,s,i,d,phan_tu:phan_tu.slice()},diffDigits(s,i,d,phan_tu)));}let ket_qua=phan_tu.join("-"),v={n,s,i:s.length-2,d,phan_tu:phan_tu.slice(),ket_qua};F.push(f(7,"Ghép kết quả",ket_qua,v,diffDigits(s,s.length-2,d,phan_tu)),f(8,"In xâu",ket_qua,{...v,output:ket_qua},diffDigits(s,s.length-2,d,phan_tu)));return {output:ket_qua,frames:F};},
 quiz:[{prompt:"Ví dụ 1 có bao nhiêu cặp kề?",answer:"3",why:"4 chữ số có 3 cặp."},{prompt:"Hiệu |2−7|?",answer:"5",why:"Khoảng cách 5."},{prompt:"Hiệu |7−4|?",answer:"3",why:"Khoảng cách 3."}],
 mistake:{wrong:"Tính a−b mà không lấy abs.",why:"Khi chữ số sau lớn hơn, hiệu bị âm.",input:"2749",wrongOutput:"-5-3--5"},
 challenge:test("1002","1-0-2","|1−0|=1, |0−0|=0, |0−2|=2."),
 tests:[test("2749","5-3-5","Ví dụ 1."),test("8163","7-5-3","Ví dụ 2."),test("10","1","Hai chữ số."),test("11","0","Bằng nhau."),test("19","8","Hiệu dương."),test("90","9","Hiệu lớn nhất."),test("111","0-0","Đều nhau."),test("1010","1-1-1","Xen kẽ."),test("123456","1-1-1-1-1","Tăng liên tiếp."),test("1000000","1-0-0-0-0-0","Biên.")]
};
const lessons={TT055,SH046,CS083};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
