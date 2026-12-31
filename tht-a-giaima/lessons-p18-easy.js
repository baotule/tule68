/* Trang 18: TT047, SH056, CS113. */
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
function track(T,label=null){let q=shell("CHẠY BỀN 500 M · ĐỒNG HỒ","Bốn ngưỡng xếp loại theo quy ước đề, không phải chuẩn đánh giá chung.",P.teal);q+=chip(24,70,180,"THỜI GIAN (giây)",T,P.blue)+chip(215,70,180,"MỐC CUỐI ĐẠT",160,P.gold)+chip(406,70,210,"XẾP LOẠI",label===null?"—":label,P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 const cats=[["GIOI","1–110","#d9edd7"],["KHA","111–130","#cbe8f6"],["DAT","131–160","#f5e5aa"],["CHUADAT","161–1000","#f4ced5"]];cats.forEach(([v,rr,c],i)=>{let x=36+i*144;q+=r(x,160,136,65,c,label===v?P.teal:"#bfd5e1",10)+t(x+68,184,v,15,P.ink,"middle")+t(x+68,208,rr+" s",11,P.muted,"middle");if(label===v)q+=mark("M "+(x+10)+" 231 H "+(x+126),P.teal,3);});
 return q+footer(label===null?"Chờ so với các mốc tăng dần.":"Thời gian "+T+" giây → "+label+".",P.teal);
}
const TT047={
 metric:{key:"t",label:"Thời gian (giây)"},strictOutput:true,hook:"Thời gian càng nhỏ càng tốt. Kiểm tra các ngưỡng theo thứ tự tăng dần.",
 concept:[{title:"Giây",text:"Đề cho thời gian nguyên tính bằng giây, không cần đổi phút."},{title:"Bốn khoảng",text:"1–110 GIOI; 111–130 KHA; 131–160 DAT; lớn hơn 160 CHUADAT."},{title:"Ngưỡng được tính vào",text:"110, 130, 160 thuộc các mức tương ứng; dùng <= đúng mốc."}],
 strategy:[{title:"Đọc thời gian",formula:"t = int(input())",text:"Một số nguyên dương."},{title:"Rẽ nhánh theo ngưỡng",formula:"if t <= 110: ... elif t <= 130: ...",text:"Xét lần lượt 110,130,160. Khi một nhánh đúng, bỏ các nhánh sau."},{title:"In nhãn",formula:"print(loai)",text:"In chính xác chữ hoa không dấu."}],
 python:"t = int(input())\nif t <= 110:\n    loai = 'GIOI'\nelif t <= 130:\n    loai = 'KHA'\nelif t <= 160:\n    loai = 'DAT'\nelse:\n    loai = 'CHUADAT'\nprint(loai)",
 parse(raw){return int(tokens(lines(raw,1)[0],1)[0],1,1000,"T");},
 trace(t){let [loai,line]=t<=110?["GIOI",3]:t<=130?["KHA",5]:t<=160?["DAT",7]:["CHUADAT",9];return {output:loai,frames:[f(1,"Đọc thời gian","Thời gian "+t+" giây.",{t},track(t)),f(line,"Chọn mức "+loai,"Mức phân loại theo khoảng chứa T.",{t,loai},track(t,loai)),f(10,"In kết quả",loai,{t,loai,output:loai},track(t,loai))]};},
 quiz:[{prompt:"Thời gian ví dụ 1 là bao nhiêu giây?",answer:"105",why:"Đọc T=105."},{prompt:"Mốc trên của GIOI?",answer:"110",why:"Từ 110 trở xuống."},{prompt:"Kết quả ví dụ 1?",answer:"GIOI",why:"105≤110."}],
 mistake:{wrong:"Dùng <110 thay cho <=110.",why:"T=110 vẫn thuộc GIOI.",input:"110",wrongOutput:"KHA"},
 challenge:test("161","CHUADAT","161 vượt 160."),
 tests:[test("105","GIOI","Ví dụ 1."),test("142","DAT","Ví dụ 2."),test("1","GIOI","Biên nhỏ."),test("110","GIOI","Đúng mốc."),test("111","KHA","Sau mốc."),test("130","KHA","Đúng mốc."),test("131","DAT","Sau mốc."),test("160","DAT","Đúng mốc."),test("161","CHUADAT","Sau mốc."),test("1000","CHUADAT","Biên lớn.")]
};
function squares(n,k=null,done=false,skip=0){let q=shell("GẠCH VUÔNG · HAI MỐC KỀ","Tăng cạnh từng đơn vị; chỉ dừng khi mốc tiếp theo lớn hơn N.",P.blue);q+=chip(24,70,180,"SỐ GẠCH N",n,P.blue)+chip(215,70,180,"MẢNG k²",k===null?"—":k*k,P.teal)+chip(406,70,210,"MẢNG (k+1)²",k===null?"—":(k+1)*(k+1),P.gold)+r(24,128,592,137,"#fff","#c7dce5",14);
 if(k!==null){const unit=88/(k+1);for(const [x,m,c,label] of [[195,k,"#a4d9e7","k = "+k],[445,k+1,"#f3d799","k+1 = "+(k+1)]]){let w=m*unit,y=238-w;q+=r(x-w/2,y,w,w,c,P.blue,0);if(m<=12){for(let a=1;a<m;a++){q+=l(x-w/2+a*unit,y,x-w/2+a*unit,238,"#fff",1)+l(x-w/2,y+a*unit,x+w/2,y+a*unit,"#fff",1);}}else q+=t(x,198,m+" × "+m,12,P.ink,"middle");q+=t(x,255,label,12,P.muted,"middle");}q+=t(320,190,"N = "+n,13,P.ink,"middle")+t(320,211,(k+1)*(k+1)<=n?"Còn tăng":"Dừng được",12,(k+1)*(k+1)<=n?P.gold:P.teal,"middle");}
 return q+footer(done?k*k+" ≤ "+n+" < "+(k+1)*(k+1)+" · in hai mốc.":skip?"Đã tăng "+skip+" bước giữa (gộp), không bỏ phép thử.":"Mảng lớn ghi kích thước, không vẽ từng viên.",P.blue);
}
const SH056={
 metric:{key:"k",label:"Cạnh mảng vuông"},hook:"Thử cạnh lớn dần. Mảng nhỏ nhất vượt N chính là mốc trên.",
 concept:[{title:"Số chính phương",text:"Mảng vuông k hàng, k cột cần k×k viên."},{title:"Hai mốc liên tiếp",text:"Cạnh k và k+1, không bỏ qua cạnh nào."},{title:"Dấu bằng đúng phía",text:"k² ≤ N nhưng (k+1)² phải lớn hơn hẳn N. N là số chính phương vẫn thuộc mốc dưới."}],
 strategy:[{title:"Khởi tạo cạnh",formula:"k = 1",text:"N≥2 nên một viên luôn vừa."},{title:"Thử cạnh tiếp theo",formula:"while (k + 1) * (k + 1) <= n: k += 1",text:"Còn đủ gạch thì tăng. N≤1.000.000, nhiều nhất 999 lần tăng."},{title:"In hai mốc",formula:"print(k * k, (k + 1) * (k + 1))",text:"Khi không thể tăng, hai mốc kẹp N đúng."}],
 python:"n = int(input())\nk = 1\nwhile (k + 1) * (k + 1) <= n:\n    k += 1\nprint(k * k, (k + 1) * (k + 1))",
 parse(raw){return int(tokens(lines(raw,1)[0],1)[0],2,1000000,"N");},
 trace(n){let k=1,prev=1,F=[f(1,"Đọc số gạch","Có "+n+" viên.",{n},squares(n)),f(2,"Thử cạnh 1","Một hàng một cột.",{n,k},squares(n,k))];while((k+1)*(k+1)<=n){k++;if(k<=5|| (k+3)*(k+3)>n){let skip=k-prev-1;F.push(f(4,"Tăng cạnh",(skip?"Gộp "+skip+" bước giữa. ":"")+"Cạnh hiện tại "+k+".",{n,k},squares(n,k,false,skip)));prev=k;}}let output=k*k+" "+(k+1)*(k+1);F.push(f(5,"In hai mốc",output,{n,k,output},squares(n,k,true)));return {output,frames:F};},
 quiz:[{prompt:"Ví dụ 1 có N bằng bao nhiêu?",answer:"10",why:"Có 10 viên."},{prompt:"Mảng cạnh 3 cần bao nhiêu viên?",answer:"9",why:"3×3=9."},{prompt:"Mốc trên tiếp theo?",answer:"16",why:"4×4=16>10."}],
 mistake:{wrong:"Dừng khi mảng tiếp theo >= N.",why:"Nếu bằng N vẫn vừa, cần tăng cạnh.",input:"16",wrongOutput:"9 16"},
 challenge:test("99","81 100","9²=81 và 10²=100."),
 tests:[test("10","9 16","Ví dụ 1."),test("16","16 25","Ví dụ 2."),test("2","1 4","Biên dưới."),test("3","1 4","Trước mốc 4."),test("4","4 9","Đúng chính phương."),test("8","4 9","Ngay trước 9."),test("9","9 16","Đúng 9."),test("1000","961 1024","31² và 32²."),test("999999","998001 1000000","Ngay trước mốc triệu."),test("1000000","1000000 1002001","Đúng mốc triệu.")]
};
function signs(s,inc=null,dec=null,eq=null,i=null,out=null){let q=shell("DÁNG ĐIỆU · THẺ CHỮ SỐ","Một cặp sai sẽ loại hẳn khả năng tương ứng.",P.purple);q+=chip(24,70,180,"TĂNG CHẶT",inc===null?"—":inc?"Còn":"Loại",P.blue)+chip(215,70,180,"GIẢM CHẶT",dec===null?"—":dec?"Còn":"Loại",P.gold)+chip(406,70,210,"BẰNG NHAU",eq===null?"—":eq?"Còn":"Loại",P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 let step=Math.min(74,544/s.length),x0=320-(s.length-1)*step/2;for(let j=0;j<s.length;j++){const x=x0+j*step,sel=i!==null&&(j===i||j===i-1);q+=r(x-step*.33,165,step*.66,47,sel?"#dfd7ff":"#e5f0f6",sel?P.purple:"#c7dce5",7)+t(x,197,s[j],25,P.ink,"middle");if(j&&i!==null&&j<=i){const sym=s[j-1]<s[j]?"<":s[j-1]>s[j]?">":"=";q+=t(x-step/2,193,sym,18,P.purple,"middle");if(j===i)q+=mark("M "+(x-step)+" 222 H "+x,P.purple);}}
 return q+footer(out!==null?"In "+out+".":i===null?"Chưa xét cặp; ba khả năng đều còn.":"Đã xét "+i+"/"+(s.length-1)+" cặp.",P.purple);
}
const CS113={
 metric:{key:"i",label:"Số cặp đã xét"},strictOutput:true,hook:"Dùng ba cờ để nhớ còn khả năng tăng chặt, giảm chặt, hay bằng nhau.",
 concept:[{title:"Tăng hoặc giảm chặt",text:"Mọi cặp phải có dấu < hoặc > cùng hướng. Một cặp bằng nhau làm mất cả hai khả năng."},{title:"Bằng nhau",text:"Tất cả cặp phải có cùng chữ số; một cặp khác loại cờ bằng nhau."},{title:"Hỗn hợp",text:"Nếu cả ba cờ đều False, dãy là hỗn hợp."}],
 strategy:[{title:"Đọc số và tạo cờ",formula:"inc = dec = eq = True",text:"Đổi N sang xâu chữ số; ban đầu chưa loại khả năng nào."},{title:"Xét mỗi cặp",formula:"inc = inc and s[i-1] < s[i]",text:"Cập nhật cả ba cờ; cờ đã sai không thể đúng lại."},{title:"Chọn nhãn",formula:"if eq: ... elif inc: ... elif dec: ...",text:"Cuối cùng nếu không còn cờ nào đúng thì HON HOP."}],
 python:"n = int(input())\ns = str(n)\ninc = dec = eq = True\nfor i in range(1, len(s)):\n    inc = inc and s[i - 1] < s[i]\n    dec = dec and s[i - 1] > s[i]\n    eq = eq and s[i - 1] == s[i]\nif eq:\n    loai = 'BANG NHAU'\nelif inc:\n    loai = 'TANG CHAT'\nelif dec:\n    loai = 'GIAM CHAT'\nelse:\n    loai = 'HON HOP'\nprint(loai)",
 parse(raw){return int(tokens(lines(raw,1)[0],1)[0],10,1000000,"N");},
 trace(n){let s=String(n),inc=true,dec=true,eq=true,F=[f(2,"Tách chữ số","Giữ thứ tự từ trái sang phải.",{n,s},signs(s)),f(3,"Khởi tạo ba cờ","Chưa xét cặp nào.",{n,s,inc,dec,eq},signs(s,inc,dec,eq))];for(let i=1;i<s.length;i++){inc=inc&&s[i-1]<s[i];dec=dec&&s[i-1]>s[i];eq=eq&&s[i-1]===s[i];F.push(f(7,"Xét cặp "+i,"So "+s[i-1]+" với "+s[i]+" rồi cập nhật ba cờ.",{n,s,i,inc,dec,eq},signs(s,inc,dec,eq,i)));}let [loai,line]=eq?["BANG NHAU",9]:inc?["TANG CHAT",11]:dec?["GIAM CHAT",13]:["HON HOP",15],vars={n,s,i:s.length-1,inc,dec,eq,loai};F.push(f(line,"Chọn nhãn",loai,vars,signs(s,inc,dec,eq,s.length-1,loai)),f(16,"In kết quả",loai,{...vars,output:loai},signs(s,inc,dec,eq,s.length-1,loai)));return {output:loai,frames:F};},
 quiz:[{prompt:"Ví dụ 1 có bao nhiêu chữ số?",answer:"4",why:"1,3,5,8."},{prompt:"Có bao nhiêu cặp liền kề?",answer:"3",why:"4 chữ số có 3 cặp."},{prompt:"Nhãn cuối của ví dụ 1?",answer:"TANG CHAT",why:"1<3<5<8."}],
 mistake:{wrong:"Dùng <= thay cho < để xét tăng.",why:"Tăng chặt không cho phép cặp bằng nhau.",input:"112",wrongOutput:"TANG CHAT"},
 challenge:test("4322","HON HOP","Có cặp giảm và cặp bằng."),
 tests:[test("1358","TANG CHAT","Ví dụ 1."),test("9741","GIAM CHAT","Ví dụ 2."),test("10","GIAM CHAT","Hai chữ số giảm."),test("12","TANG CHAT","Hai chữ số tăng."),test("11","BANG NHAU","Hai chữ số bằng."),test("111111","BANG NHAU","Đều giống nhau."),test("112","HON HOP","Bằng rồi tăng."),test("121","HON HOP","Tăng rồi giảm."),test("987654","GIAM CHAT","Giảm đều."),test("1000000","HON HOP","Giảm rồi bằng.")]
};
const lessons={TT047,SH056,CS113};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
