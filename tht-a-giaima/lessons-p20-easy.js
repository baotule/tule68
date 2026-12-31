/* Trang 20: LH135, TU042, TT062. */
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
function rook(d,ok=null){const [n,r1,c1,r2,c2]=d;let q=shell("HAI QUÂN XE · BÀN CỜ","Cùng hàng hoặc cột, nhưng phải khác ô.",P.purple);q+=chip(24,70,180,"KÍCH THƯỚC",n+" × "+n,P.blue)+chip(215,70,180,"XE 1","("+r1+","+c1+")",P.teal)+chip(406,70,210,"XE 2","("+r2+","+c2+")",P.gold)+r(24,128,592,137,"#fff","#c7dce5",14);
 const size=120,x=260,y=136,u=size/n,pt=(r,c)=>[x+(c-.5)*u,y+(r-.5)*u],a=pt(r1,c1),b=pt(r2,c2);
 q+=r(x,y,size,size,"#eef4fb",P.blue,0);if(n<=12){for(let i=0;i<n;i++)for(let j=0;j<n;j++)if((i+j)%2)q+=r(x+j*u,y+i*u,u,u,"#cadce8","none",0);}else{for(let i=1;i<10;i++){q+=l(x+i*size/10,y,x+i*size/10,y+size,"#cedde5",.7)+l(x,y+i*size/10,x+size,y+i*size/10,"#cedde5",.7);}}
 if(ok===true)q+=mark("M "+a[0]+" "+a[1]+" L "+b[0]+" "+b[1],P.purple,3);
 const same=r1===r2&&c1===c2;
 if(same){q+='<circle cx="'+a[0]+'" cy="'+a[1]+'" r="5" fill="'+P.purple+'"/>';q+=t(320,151,"TRÙNG Ô",10,P.red,"middle");}
 else{[a,b].forEach((p,i)=>q+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+Math.min(5,u*.41)+'" fill="'+(i===0?P.teal:P.gold)+'"/>');}
 q+=t(39,151,"XE 1",11,P.teal)+t(39,177,"Hàng "+r1+" · cột "+c1,13,P.ink)+t(603,151,"XE 2",11,P.gold,"end")+t(603,177,"Hàng "+r2+" · cột "+c2,13,P.ink,"end")+t(39,250,n<=12?"Lưới từng ô":"Lưới gộp theo tỷ lệ",11,P.muted)+t(603,250,ok===null?"Chưa kiểm":ok?"YES":"NO",17,ok===false?P.red:P.teal,"end");
 return q+footer(ok===null?"Tọa độ thật, đánh dấu quân xe theo tỷ lệ.":same?"Cùng ô nên NO.":ok?(r1===r2?"Cùng hàng → YES.":"Cùng cột → YES."):"Không cùng hàng/cột → NO.",P.purple);
}
const LH135={
 metric:{key:"n",label:"Cạnh bàn cờ"},strictOutput:true,hook:"Quân xe chiếu theo hàng hoặc cột, không tính hai xe trùng ô.",
 concept:[{title:"Tọa độ hàng và cột",text:"Mỗi ô là một cặp (R,C), đếm từ 1 tới N."},{title:"Cùng đường thẳng",text:"Hai xe cùng hàng nếu R1=R2, cùng cột nếu C1=C2."},{title:"Loại trùng ô",text:"Nếu cả hàng và cột đều bằng nhau, hai xe ở cùng ô; đề quy định NO."}],
 strategy:[{title:"Đọc năm số",formula:"n, r1, c1, r2, c2 = map(int, input().split())",text:"Kiểm đúng tọa độ 1..N."},{title:"Kiểm trùng trước",formula:"if r1 == r2 and c1 == c2",text:"Nếu trùng ô, đặt kết quả NO."},{title:"Kiểm hàng hoặc cột",formula:"elif r1 == r2 or c1 == c2",text:"Cùng hàng hoặc cột thì YES, còn lại NO."}],
 python:"n, r1, c1, r2, c2 = map(int, input().split())\nif r1 == r2 and c1 == c2:\n    ket_qua = 'NO'\nelif r1 == r2 or c1 == c2:\n    ket_qua = 'YES'\nelse:\n    ket_qua = 'NO'\nprint(ket_qua)",
 parse(raw){const z=tokens(lines(raw,1)[0],5),n=int(z[0],1,100,"N");return [n,...z.slice(1).map((s,i)=>int(s,1,n,["R1","C1","R2","C2"][i]))];},
 trace(d){const [n,r1,c1,r2,c2]=d,same=r1===r2&&c1===c2,ok=!same&&(r1===r2||c1===c2),ket_qua=ok?"YES":"NO",vars={n,r1,c1,r2,c2};return {output:ket_qua,frames:[f(1,"Đọc tọa độ","Hai quân trên bàn "+n+" × "+n+".",vars,rook(d)),f(same?3:ok?5:7,"Kiểm ô và đường chiếu",same?"Trùng ô.":ok?"Khác ô và cùng hàng/cột.":"Khác cả hàng lẫn cột.",{...vars,ket_qua},rook(d,ok)),f(8,"In kết quả",ket_qua,{...vars,ket_qua,output:ket_qua},rook(d,ok))]};},
 quiz:[{prompt:"Xe 1 ở hàng nào trong ví dụ 1?",answer:"1",why:"R1=1."},{prompt:"Xe 2 ở cột nào?",answer:"5",why:"C2=5."},{prompt:"Hai xe có chiếu nhau? Gõ YES hoặc NO.",answer:"YES",why:"Cùng hàng, khác cột."}],
 mistake:{wrong:"Chỉ kiểm cùng hàng hoặc cột mà bỏ trùng ô.",why:"Trùng ô không được chiếu theo đề.",input:"1 1 1 1 1",wrongOutput:"YES"},
 challenge:test("100 1 99 100 99","YES","Cùng cột 99."),
 tests:[test("8 1 1 1 5","YES","Ví dụ 1."),test("8 1 1 2 3","NO","Ví dụ 2."),test("1 1 1 1 1","NO","Trùng ô."),test("2 1 1 2 1","YES","Cùng cột."),test("2 2 2 2 1","YES","Cùng hàng."),test("2 1 1 2 2","NO","Đường chéo."),test("8 4 4 4 4","NO","Trùng giữa bàn."),test("100 100 1 100 100","YES","Biên lớn."),test("100 1 1 100 100","NO","Hai góc chéo."),test("100 50 50 51 50","YES","Hai ô sát nhau.")]
};
function boxes(d,tong=null,muc=null,ok=null){const [a,b,c,k]=d,vals=[a,b,c],max=Math.max(1,a,b,c,muc??0);let q=shell("BA HỘP BI · CHIA HẾT DỰ PHÒNG","Chỉ thêm vào, tuyệt đối không lấy bi khỏi một hộp.",P.teal)+chip(24,70,180,"DỰ PHÒNG K",k,P.gold)+chip(215,70,180,"TỔNG BI",tong===null?"—":tong,P.blue)+chip(406,70,210,"MỨC DỰ KIẾN",muc===null?"—":muc,P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 vals.forEach((v,j)=>{let x=123+j*197,h=v*66/max;q+=r(x-74,151,148,99,"#edf5f8","#b9d3df",9)+r(x-59,235-h,118,h,"#9bd2da","none",3);if(muc!==null){const y=235-muc*66/max;q+=l(x-60,y,x+60,y,P.gold,1.5,"3 3");if(ok)q+=r(x-59,y,118,(muc-v)*66/max,"#f2cc7c","none",1)+t(x,248,"Thêm "+(muc-v),11,P.teal,"middle");else q+=t(x,248,muc<v?"Vượt mức":"Chưa phân bổ",11,muc<v?P.red:P.muted,"middle");}q+=t(x,167,"HỘP "+(j+1),12,P.muted,"middle")+t(x,189,v,18,P.ink,"middle");});
 return q+footer(ok===null?"Chờ kiểm tổng và mức cần đạt.":ok?"YES · phân bổ hết "+k+" viên theo phần vàng.":tong%3?"NO · tổng không chia hết cho 3.":"NO · có hộp đã vượt mức đích.",P.teal);
}
const TU042={
 metric:{key:"tong",label:"Tổng số bi"},strictOutput:true,hook:"Dùng hết K viên nghĩa là tổng cuối cố định. Mức đích phải nguyên và không thấp hơn hộp nào.",
 concept:[{title:"Bảo toàn số bi",text:"Tổng A+B+C+K không thay đổi khi chuyển số bi dự phòng vào hộp."},{title:"Ba hộp bằng nhau",text:"Tổng phải chia hết cho 3; mức mỗi hộp là tổng chia 3."},{title:"Chỉ thêm",text:"Mức đích phải lớn hơn hoặc bằng hộp lớn nhất. Nếu đúng, mỗi hộp nhận đúng phần thiếu."}],
 strategy:[{title:"Tính tổng",formula:"tong = a + b + c + k",text:"Gộp cả số bi dự phòng."},{title:"Tìm đích",formula:"muc = tong // 3",text:"Mức nguyên là ứng viên, chỉ hợp lệ nếu tong%3=0."},{title:"Kiểm hai điều kiện",formula:"tong % 3 == 0 and muc >= max(a,b,c)",text:"Nếu cả hai đúng, chia được và dùng hết K."}],
 python:"a, b, c, k = map(int, input().split())\ntong = a + b + c + k\nmuc = tong // 3\nif tong % 3 == 0 and muc >= max(a, b, c):\n    ket_qua = 'YES'\nelse:\n    ket_qua = 'NO'\nprint(ket_qua)",
 parse(raw){return tokens(lines(raw,1)[0],4).map((s,i)=>int(s,0,1000000,["A","B","C","K"][i]));},
 trace(d){let [a,b,c,k]=d,tong=a+b+c+k,muc=Math.floor(tong/3),ok=tong%3===0&&muc>=Math.max(a,b,c),ket_qua=ok?"YES":"NO",v={a,b,c,k};return {output:ket_qua,frames:[f(1,"Đọc số bi","Ba hộp và dự phòng.",v,boxes(d)),f(2,"Tính tổng","Tổng "+tong+" viên.",{...v,tong},boxes(d,tong)),f(3,"Mức ứng viên","Phần nguyên tổng chia 3 là "+muc+".",{...v,tong,muc},boxes(d,tong,muc)),f(ok?5:7,"Kiểm chia hết và chỉ thêm",ok?"Có thể thêm đủ cho ba hộp.":tong%3?"Tổng không chia hết cho 3.":"Có hộp vượt mức đích.",{...v,tong,muc,ket_qua},boxes(d,tong,muc,ok)),f(8,"In kết quả",ket_qua,{...v,tong,muc,ket_qua,output:ket_qua},boxes(d,tong,muc,ok))]};},
 quiz:[{prompt:"Tổng bi ví dụ 1?",answer:"15",why:"2+5+2+6=15."},{prompt:"Mỗi hộp cần đạt bao nhiêu viên?",answer:"5",why:"15 chia 3."},{prompt:"Hộp thứ nhất cần thêm?",answer:"3",why:"5−2=3."}],
 mistake:{wrong:"Chỉ kiểm tổng chia hết cho 3.",why:"Không được lấy ra bi ở hộp vượt mức đích.",input:"1 2 9 3",wrongOutput:"YES"},
 challenge:test("5 5 5 6","YES","Mỗi hộp thêm 2 viên."),
 tests:[test("2 5 2 6","YES","Ví dụ 1."),test("1 2 9 3","NO","Ví dụ 2."),test("0 0 0 0","YES","Ba hộp rỗng."),test("0 0 0 1","NO","Tổng dư."),test("0 0 0 3","YES","Mỗi hộp một viên."),test("2 2 2 0","YES","Đã bằng."),test("1 1 2 0","NO","Tổng dư."),test("0 0 6 0","NO","Một hộp quá lớn."),test("1000000 1000000 1000000 999999","YES","Thêm 333333 mỗi hộp."),test("1000000 0 0 1000000","NO","Không đủ để cân bằng.")]
};
function lift(d,tong=null,done=0,skip=0,ok=null){let [n,w,a]=d,q=shell("THANG CHỞ KIỆN · KIỂM TỔNG TẢI","Chỉ mô phỏng điều kiện khối lượng của đề, không kiểm an toàn thực tế.",P.blue)+chip(24,70,180,"SỐ KIỆN",n,P.teal)+chip(215,70,180,"GIỚI HẠN W (kg)",w,P.blue)+chip(406,70,210,"ĐÃ CỘNG (kg)",tong===null?"—":tong,P.gold)+r(24,128,592,137,"#fff","#c7dce5",14);
 q+=r(38,144,145,105,"#e4f0f8",P.blue,10)+r(55,155,111,78,"#bfd9e7","#99c4da",3)+l(110,156,110,232,P.blue,1.5)+t(110,246,"Thang hàng",11,P.muted,"middle");
 let ids=n<=5?Array.from({length:n},(_,i)=>i):[...new Set([0,1,n-1,...(done>0?[done-1]:[])])].sort((a,b)=>a-b),step=398/ids.length;
 ids.forEach((i,j)=>{let x=205+step*(j+.5),sel=i<done;q+=r(x-step*.43,147,step*.86,45,sel?"#c5e3c9":"#e7eff7",sel?P.teal:"#c7dce5",5)+t(x,161,"Kiện "+(i+1),10,P.muted,"middle")+t(x,181,a[i],a[i]>99999?11:14,P.ink,"middle");if(j&&i-ids[j-1]>1)q+=t(x-step/2,143,"…",10,P.muted,"middle");});
 q+=r(205,211,398,13,"#e7eff7","none",5);if(tong!==null)q+=r(205,211,398*Math.min(1,tong/w),13,tong>w?P.red:P.teal,"none",5);
 q+=t(205,244,"Đã cộng "+done+"/"+n+" kiện",11,P.muted)+t(603,244,tong===null?"—":tong>w?"Vượt "+(tong-w)+" kg":"Còn "+(w-tong)+" kg",11,tong>w?P.red:P.teal,"end");
 return q+footer(ok!==null?(ok?"YES · tổng ≤ W.":"NO · tổng > W."):skip?"Gộp "+skip+" kiện giữa; tổng đã cộng đầy đủ.":"Thanh tải chặn ở 100%; phần vượt có số kg riêng.",P.blue);
}
const TT062={
 metric:{key:"tong",label:"Tổng khối lượng (kg)"},strictOutput:true,hook:"Cộng khối lượng mọi kiện rồi so với W; bằng đúng giới hạn vẫn YES theo đề.",
 concept:[{title:"Cùng đơn vị",text:"Mọi khối lượng đều tính theo kg."},{title:"Tổng tải",text:"Một chuyến chở cả N kiện nên phải cộng tất cả, không chỉ kiện nặng nhất."},{title:"Điều kiện đề",text:"Tổng ≤ W cho YES; đây là bài toán mô phỏng khối lượng, không thay quy trình an toàn thang máy."}],
 strategy:[{title:"Đọc dữ liệu",formula:"n, w = map(int, input().split())",text:"Đọc danh sách N khối lượng ở dòng 2."},{title:"Cộng dồn",formula:"tong += x",text:"Khởi tạo 0, cộng mỗi kiện một lần."},{title:"So và in",formula:"if tong <= w",text:"Bằng hoặc nhỏ hơn W thì YES, vượt thì NO."}],
 python:"n, w = map(int, input().split())\na = list(map(int, input().split()))\ntong = 0\nfor x in a:\n    tong += x\nif tong <= w:\n    ket_qua = 'YES'\nelse:\n    ket_qua = 'NO'\nprint(ket_qua)",
 parse(raw){const z=lines(raw,2),p=tokens(z[0],2),n=int(p[0],1,1000,"N"),w=int(p[1],1,1000000,"W");return [n,w,tokens(z[1],n).map(s=>int(s,1,1000000,"Khối lượng"))];},
 trace(d){const [n,w,a]=d;let tong=0,prev=0,F=[f(2,"Đọc kiện hàng","Có "+n+" kiện, giới hạn "+w+" kg.",{n,w},lift(d)),f(3,"Khởi tạo tổng","Chưa cộng kiện nào.",{n,w,tong},lift(d,tong))];for(let i=0;i<n;i++){let x=a[i];tong+=x;if(n<=12||i<4||i>=n-3){let skip=i-prev;F.push(f(5,"Cộng kiện "+(i+1),(skip?"Gộp "+skip+" kiện giữa. ":"")+"Tổng "+tong+" kg.",{n,w,x,tong},lift(d,tong,i+1,skip)));prev=i+1;}}const ok=tong<=w,ket_qua=ok?"YES":"NO",vars={n,w,x:a[n-1],tong,ket_qua};F.push(f(ok?7:9,"So với giới hạn",ok?"Tổng không vượt W.":"Tổng vượt W.",vars,lift(d,tong,n,0,ok)),f(10,"In kết quả",ket_qua,{...vars,output:ket_qua},lift(d,tong,n,0,ok)));return {output:ket_qua,frames:F};},
 quiz:[{prompt:"Giới hạn W ví dụ 1?",answer:"100",why:"W=100 kg."},{prompt:"Tổng 20+35+15+30?",answer:"100",why:"Cộng cả bốn kiện."},{prompt:"Tổng bằng W thì in gì?",answer:"YES",why:"Điều kiện ≤ cho phép bằng."}],
 mistake:{wrong:"Dùng < thay cho <=.",why:"Theo đề bằng đúng W vẫn được.",input:"4 100\n20 35 15 30",wrongOutput:"NO"},
 challenge:test("3 10\n3 4 4","NO","Tổng 11 vượt 10."),
 tests:[test("4 100\n20 35 15 30","YES","Ví dụ 1."),test("5 120\n25 30 40 15 20","NO","Ví dụ 2."),test("1 1\n1","YES","Vừa tối thiểu."),test("1 1\n2","NO","Vượt 1."),test("1 1000000\n1000000","YES","Vừa tối đa."),test("2 1000000\n1000000 1","NO","Vượt tải."),test("3 9\n1 2 3","YES","Còn 3 kg."),test("3 6\n1 2 3","YES","Bằng W."),test("3 5\n1 2 3","NO","Vượt 1."),test("4 4\n1 1 1 1","YES","Mỗi kiện 1 kg.")]
};
const lessons={LH135,TU042,TT062};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
