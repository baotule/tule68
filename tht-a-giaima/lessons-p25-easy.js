/* Trang 25: TU012 TT130 SH145. */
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
function pencils(a,i=null,tong=null,lon=null,chosen=null,sale=null,skip=0){let n=a.length,q=shell("PHIẾU GIẢM GIÁ · CHỌN MỘT BÚT","Chỉ giảm phần nguyên của nửa giá đúng một cây bút.",P.gold)+chip(24,70,180,"TỔNG TIỀN",tong===null?"—":tong,P.blue)+chip(215,70,180,"GIÁ LỚN NHẤT",lon===null?"—":lon,P.teal)+chip(406,70,210,"TIỀN GIẢM",sale===null?"—":sale,P.gold)+r(24,128,592,137,"#fff","#c7dce5",14);
 let ids=n<=7?Array.from({length:n},(_,j)=>j):[...new Set([0,1,n-1,...(i===null?[]:[Math.max(0,i-1),i]),...(chosen===null?[]:[chosen])])].sort((a,b)=>a-b),step=Math.min(84,550/ids.length),x0=320-(ids.length-1)*step/2;
 ids.forEach((j,z)=>{let x=x0+z*step,c=j===chosen?P.gold:"#64a9c4";q+=r(x-10,150,20,56,c,j===i?P.blue:"#bed7e5",4)+'<path d="M '+(x-10)+' 206 L '+x+' 222 L '+(x+10)+' 206 Z" fill="#e5caa0"/>'+t(x,239,a[j],a[j]>99999?10:13,P.ink,"middle")+t(x,253,"Bút "+(j+1),10,P.muted,"middle");if(j===chosen)q+=mark("M "+(x-18)+" 145 H "+(x+18)+" V 226 H "+(x-18)+" Z",P.gold);if(z&&j-ids[z-1]>1)q+=t(x-step/2,244,"…",11,P.muted,"middle");});
 return q+footer(sale!==null?"Tiền ít nhất = "+tong+" − "+sale+" = "+(tong-sale)+".":skip?"Gộp "+skip+" bút giữa; tổng và max đã cập nhật đủ.":"Đã xét "+(i===null?0:i+1)+"/"+n+" bút · … là vùng gộp.",P.gold);
}
const TU012={
 metric:{key:"tong",label:"Tổng giá bút"},hook:"Giảm được nhiều tiền nhất khi dùng phiếu cho một cây bút có giá cao nhất.",
 concept:[{title:"Tổng ban đầu",text:"Cộng giá tất cả các bút; không loại bút được giảm giá."},{title:"Phiếu duy nhất",text:"Giá x giảm x//2; nếu giá lẻ thì số tiền giảm lấy phần nguyên."},{title:"Chọn giá lớn nhất",text:"Giá càng lớn thì phần giảm không nhỏ đi. Vì tổng ban đầu cố định, giảm nhiều nhất cho số phải trả ít nhất."}],
 strategy:[{title:"Đọc giá",formula:"a = list(map(int, input().split()))",text:"Đọc đúng N giá."},{title:"Cộng và tìm max",formula:"tong += x; lon_nhat = max(lon_nhat, x)",text:"Duyệt mỗi bút một lần."},{title:"Dùng phiếu và in",formula:"giam = lon_nhat // 2",text:"In tổng ban đầu và tong−giam."}],
 python:"n = int(input())\na = list(map(int, input().split()))\ntong = 0\nlon_nhat = 0\nfor x in a:\n    tong += x\n    lon_nhat = max(lon_nhat, x)\ngiam = lon_nhat // 2\nprint(tong, tong - giam)",
 parse(raw){const z=lines(raw,2),n=int(tokens(z[0],1)[0],1,10000,"N");return tokens(z[1],n).map(s=>int(s,2,1000000,"Giá"));},
 trace(a){let n=a.length,tong=0,lon_nhat=0,chosen=null,prev=0,F=[f(2,"Đọc giá bút","Có "+n+" bút.",{n},pencils(a)),f(4,"Khởi tạo","Tổng và max ban đầu bằng 0.",{n,tong,lon_nhat},pencils(a,null,tong,lon_nhat))];for(let i=0;i<n;i++){const x=a[i];tong+=x;if(x>lon_nhat){lon_nhat=x;chosen=i;}if(n<=12||i<4||i>=n-3){let skip=i-prev;F.push(f(7,"Xét bút "+(i+1),(skip?"Gộp "+skip+" bút giữa. ":"")+"Tổng "+tong+", giá max "+lon_nhat+".",{n,x,tong,lon_nhat},pencils(a,i,tong,lon_nhat,chosen,null,skip)));prev=i+1;}}let giam=Math.floor(lon_nhat/2),output=tong+" "+(tong-giam),v={n,x:a[n-1],tong,lon_nhat,giam};F.push(f(8,"Áp dụng phiếu","Giảm "+giam+" đồng.",v,pencils(a,n-1,tong,lon_nhat,chosen,giam)),f(9,"In hóa đơn",output,{...v,output},pencils(a,n-1,tong,lon_nhat,chosen,giam)));return {output,frames:F};},
 quiz:[{prompt:"Tổng giá trước giảm trong ví dụ 1?",answer:"50",why:"10+24+16=50."},{prompt:"Giá cây bút nên chọn?",answer:"24",why:"Lớn nhất."},{prompt:"Số tiền cần trả?",answer:"38",why:"50−12=38."}],
 mistake:{wrong:"Giảm một nửa toàn hóa đơn.",why:"Phiếu chỉ áp dụng đúng một bút.",input:"3\n10 24 16",wrongOutput:"50 25"},
 challenge:test("3\n9 5 9","23 19","Giảm floor(9/2)=4 ở một trong hai bút 9."),
 tests:[test("3\n10 24 16","50 38","Ví dụ 1."),test("4\n12 15 9 20","56 46","Ví dụ 2."),test("1\n2","2 1","Bút nhỏ nhất."),test("1\n3","3 2","Giá lẻ."),test("2\n5 4","9 7","Giảm 2."),test("3\n8 8 8","24 20","Chỉ một bút."),test("2\n999999 1000000","1999999 1499999","Giá biên."),test("2\n2 3","5 4","Hai mức giảm bằng nhau."),test("3\n100 2 2","104 54","Max đầu."),test("3\n2 2 100","104 54","Max cuối.")]
};
function packs(d,x=null,remain=null,y=null,ok=null,skip=0){let [n,a,b]=d,q=shell("HAI CỠ GÓI · MUA ĐÚNG","Cho phép không dùng một trong hai cỡ; không mua dư.",P.teal)+chip(24,70,180,"CẦN N QUẢ",n,P.blue)+chip(215,70,180,"SỐ GÓI A",x===null?"—":x,P.gold)+chip(406,70,210,"PHẦN CÒN LẠI",remain===null?"—":remain,P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 q+=r(38,151,178,95,"#f4e3b5",P.gold,11)+t(127,171,"GÓI A · "+a+" quả",12,P.gold,"middle")+t(127,207,x===null?"?":x+" gói",22,P.ink,"middle")+r(424,151,178,95,"#d9efe4",P.teal,11)+t(513,171,"GÓI B · "+b+" quả",12,P.teal,"middle")+t(513,207,y===null?"?":y+" gói",22,P.ink,"middle");
 q+=t(320,166,"Cần "+n+" quả",15,P.ink,"middle");if(remain!==null){q+=t(320,193,n+" − "+x*a+" = "+remain,14,P.ink,"middle")+t(320,219,remain+" % "+b+" = "+remain%b,14,remain%b===0?P.teal:P.red,"middle");}
 return q+footer(ok!==null?(ok?"YES · mua đúng "+n+" quả.":"NO · không có cách mua đúng."):skip?"Gộp "+skip+" lần thử giữa; chưa tìm được nghiệm.":"Thử số gói A từ 0; phần dư phải chia hết cho B.",P.teal);
}
const TT130={
 metric:{key:"x",label:"Số gói A đang thử"},strictOutput:true,hook:"Thử số gói A từ 0 đến N//A. Phần còn lại phải chia hết cho B.",
 concept:[{title:"Mua đúng",text:"Tổng x×A+y×B phải đúng N, không thừa thiếu; x,y là số nguyên không âm."},{title:"Thử gói A",text:"Không thể mua quá N//A gói A; bắt đầu từ 0 để xét trường hợp chỉ mua B."},{title:"Chia phần còn lại",text:"N−xA phải chia hết cho B; phần còn lại bằng 0 cũng hợp lệ."}],
 strategy:[{title:"Đọc ba số",formula:"n, a, b = map(int, input().split())",text:"N cần mua, A và B là hai cỡ gói."},{title:"Thử số gói A",formula:"for x in range(n // a + 1)",text:"Tính con_lai=n−x*a."},{title:"Kiểm phần dư",formula:"if con_lai % b == 0",text:"Tìm được thì YES và dừng, hết vòng lặp thì NO."}],
 python:"n, a, b = map(int, input().split())\nket_qua = 'NO'\nfor x in range(n // a + 1):\n    con_lai = n - x * a\n    if con_lai % b == 0:\n        ket_qua = 'YES'\n        break\nprint(ket_qua)",
 parse(raw){const z=tokens(lines(raw,1)[0],3);return [int(z[0],1,200,"N"),int(z[1],1,40,"A"),int(z[2],1,40,"B")];},
 trace(d){const [n,a,b]=d;let ket_qua="NO",x=0,con_lai=n,prev=-1,F=[f(1,"Đọc số quả","Hai cỡ "+a+" và "+b+".",{n,a,b},packs(d)),f(2,"Chưa có cách","Khởi tạo NO.",{n,a,b,ket_qua},packs(d))];for(let j=0;j<=Math.floor(n/a);j++){x=j;con_lai=n-x*a;let yes=con_lai%b===0;if(yes)ket_qua="YES";if(j<=4||j>=Math.floor(n/a)-2||yes){let skip=j-prev-1;F.push(f(yes?6:5,"Thử "+x+" gói A",(skip?"Gộp "+skip+" lần thử giữa. ":"")+"Còn "+con_lai+" quả; "+(yes?"chia hết cho B.":"không chia hết."),{n,a,b,x,con_lai,ket_qua},packs(d,x,con_lai,yes?con_lai/b:null,null,skip)));prev=j;}if(yes)break;}F.push(f(8,"In kết quả",ket_qua,{n,a,b,x,con_lai,ket_qua,output:ket_qua},packs(d,x,con_lai,ket_qua==="YES"?con_lai/b:null,ket_qua==="YES")));return {output:ket_qua,frames:F};},
 quiz:[{prompt:"Cần mua bao nhiêu quả trong ví dụ 1?",answer:"8",why:"N=8."},{prompt:"Nếu mua 1 gói A=3, còn bao nhiêu quả?",answer:"5",why:"8−3=5."},{prompt:"Cần thêm mấy gói B=5?",answer:"1",why:"5//5=1."}],
 mistake:{wrong:"Chỉ thử số gói A từ 1.",why:"Chỉ mua gói B cũng được.",input:"5 3 5",wrongOutput:"NO"},
 challenge:test("13 4 6","NO","Hai cỡ chẵn không thể có tổng lẻ."),
 tests:[test("8 3 5","YES","Ví dụ 1."),test("7 3 5","NO","Ví dụ 2."),test("1 1 40","YES","Một gói A."),test("1 40 1","YES","Một gói B."),test("1 40 40","NO","Cả hai quá lớn."),test("5 3 5","YES","Chỉ gói B."),test("6 3 5","YES","Chỉ gói A."),test("200 40 40","YES","Hai cỡ bằng nhau."),test("199 40 40","NO","Không chia hết."),test("200 39 40","YES","Biên N.")]
};
function parity(n,dem=null,phase=0){const even=n%2===0,k=Math.floor(n/2);let q=shell("CẶP THẺ · CÙNG CHẴN LẺ","a + b = N, a ≤ b, cả hai dương.",P.purple)+chip(24,70,180,"TỔNG N",n,P.blue)+chip(215,70,180,"GIỚI HẠN a",k,P.gold)+chip(406,70,210,"SỐ CẶP",dem===null?"—":dem,P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 const ids=k<=5?Array.from({length:k},(_,i)=>i+1):[1,2,k-1,k],step=Math.min(115,540/Math.max(1,ids.length)),x0=320-(ids.length-1)*step/2;
 if(k===0)q+=t(320,195,"Không có cặp số dương",16,P.red,"middle");
 ids.forEach((a,j)=>{let x=x0+j*step,b=n-a;q+=r(x-45,154,90,90,"#eef5f8",even?P.teal:P.red,10)+t(x,178,a+" + "+b,14,P.ink,"middle")+t(x,203,(a%2?"Lẻ":"Chẵn")+" / "+(b%2?"Lẻ":"Chẵn"),12,P.muted,"middle")+t(x,226,phase===0?"?":even?"Cùng":"Khác",12,even?P.teal:P.red,"middle");if(j&&a-ids[j-1]>1)q+=t(x-step/2,249,"…",11,P.muted,"middle");});
 return q+footer(phase===0?"Xét a từ 1 đến N//2.":even?"N chẵn: mọi cặp này hợp lệ; số cặp "+k+".":"N lẻ: mọi cặp khác tính chẵn lẻ; số cặp 0.",P.purple);
}
const SH145={
 metric:{key:"dem",label:"Số cặp hợp lệ"},hook:"Tổng hai số cùng chẵn hoặc cùng lẻ luôn chẵn; nếu N chẵn thì mọi cặp dương a≤b đều hợp lệ.",
 concept:[{title:"Hai số cùng tính chẵn lẻ",text:"Chẵn+chẵn và lẻ+lẻ đều chẵn; chẵn+lẻ là lẻ."},{title:"Không đếm ngược",text:"a≤N−a tương đương a≤N//2; chỉ xét a từ 1 đến N//2."},{title:"Đếm nhanh",text:"N lẻ không có cặp; N chẵn có N//2 cặp, kể cả cặp a=b."}],
 strategy:[{title:"Đọc tổng",formula:"n = int(input())",text:"N dương."},{title:"Kiểm chẵn lẻ",formula:"if n % 2 == 0",text:"Nếu chẵn mọi a hợp lệ, nếu lẻ không có."},{title:"Tính và in",formula:"dem = n // 2",text:"Chỉ áp dụng khi N chẵn, ngược lại dem=0."}],
 python:"n = int(input())\nif n % 2 == 0:\n    dem = n // 2\nelse:\n    dem = 0\nprint(dem)",
 parse(raw){return int(tokens(lines(raw,1)[0],1)[0],1,5000,"N");},
 trace(n){let even=n%2===0,dem=even?n/2:0,output=String(dem);return {output,frames:[f(1,"Đọc N","Tổng cần bằng "+n+".",{n},parity(n)),f(even?3:5,"Xét chẵn lẻ",even?"N chẵn nên mọi a từ 1 tới N/2 đều hợp lệ.":"N lẻ nên không có cặp cùng tính.",{n,dem},parity(n,dem,1)),f(6,"In số cặp",output,{n,dem,output},parity(n,dem,1))]};},
 quiz:[{prompt:"N trong ví dụ 1?",answer:"2",why:"Đọc N=2."},{prompt:"a lớn nhất có thể?",answer:"1",why:"a≤N/2."},{prompt:"Số cặp hợp lệ?",answer:"1",why:"Cặp (1,1) cùng lẻ."}],
 mistake:{wrong:"Không kiểm N chẵn, luôn in N//2.",why:"Tổng lẻ không thể có hai số cùng tính.",input:"3",wrongOutput:"1"},
 challenge:test("12","6","Sáu giá trị a từ 1 tới 6."),
 tests:[test("2","1","Ví dụ 1."),test("4","2","Ví dụ 2."),test("1","0","Biên nhỏ."),test("3","0","Lẻ."),test("5","0","Lẻ."),test("6","3","Chẵn."),test("8","4","Chẵn."),test("10","5","Chẵn."),test("4999","0","Lẻ biên."),test("5000","2500","Chẵn biên.")]
};
const lessons={TU012,TT130,SH145};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
