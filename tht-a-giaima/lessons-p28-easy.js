/* Trang 28: CS047 DS068 CK055 XK098. */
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
function symmetry(s,muc=null,i=null,ok=null){const n=s.length;let q=shell("CẶP ĐỐI XỨNG · CÙNG TỔNG","Ghép hai đầu tiến vào giữa, bỏ chữ giữa nếu độ dài lẻ.",P.purple)+chip(24,70,180,"SỐ CHỮ SỐ",n,P.blue)+chip(215,70,180,"TỔNG CHUẨN",muc===null?"—":muc,P.gold)+chip(406,70,210,"KẾT LUẬN",ok===null?"—":ok?"YES":"NO",P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 const step=Math.min(74,530/n),x0=320-(n-1)*step/2;
 for(let j=0;j<n;j++){let x=x0+j*step,sel=i!==null&&(j===i||j===n-1-i),middle=n%2&&j===Math.floor(n/2);q+=r(x-step*.4,170,step*.8,46,sel?"#dfd7ff":middle?"#f3ead4":"#e4eff6",sel?P.purple:"#bfd5e5",7)+t(x,200,s[j],25,P.ink,"middle")+t(x,230,middle?"Bỏ giữa":j,10,P.muted,"middle");}
 if(i!==null){let x=x0+i*step,z=x0+(n-1-i)*step,sum=Number(s[i])+Number(s[n-1-i]);q+=mark("M "+x+" 169 V 154 H "+z+" V 169",sum===muc?P.teal:P.red,2.5)+t(320,250,s[i]+" + "+s[n-1-i]+" = "+sum,16,sum===muc?P.teal:P.red,"middle");}
 return q+footer(ok===null?"Một cặp duy nhất luôn có tổng bằng chính nó.":ok?"YES · mọi cặp có cùng tổng.":"NO · có cặp khác tổng chuẩn.",P.purple);
}
const CS047={
 metric:{key:"muc",label:"Tổng chuẩn"},strictOutput:true,hook:"Lấy tổng cặp ngoài cùng làm chuẩn, các cặp đối xứng còn lại phải có cùng tổng.",
 concept:[{title:"Cặp đối xứng",text:"Chỉ số i ghép với L−1−i, từ ngoài vào."},{title:"Tổng chuẩn",text:"Cặp đầu–cuối luôn có; tính tổng để làm mốc."},{title:"Chữ giữa",text:"Nếu độ dài lẻ, chữ chính giữa không có cặp và bị bỏ qua. Hai chữ số chỉ có một cặp, luôn YES."}],
 strategy:[{title:"Tách chữ số",formula:"s = str(n); l = len(s)",text:"Đọc N là số nguyên rồi đổi xâu."},{title:"Lấy chuẩn",formula:"muc = int(s[0]) + int(s[l - 1])",text:"Tổng cặp ngoài."},{title:"Kiểm các cặp còn lại",formula:"for i in range(1, l // 2)",text:"Nếu tổng khác muc đặt NO, dừng; nếu không thì YES."}],
 python:"n = int(input())\ns = str(n)\nl = len(s)\nmuc = int(s[0]) + int(s[l - 1])\nket_qua = 'YES'\nfor i in range(1, l // 2):\n    tong = int(s[i]) + int(s[l - 1 - i])\n    if tong != muc:\n        ket_qua = 'NO'\n        break\nprint(ket_qua)",
 parse(raw){return int(tokens(lines(raw,1)[0],1)[0],10,1000000,"N");},
 trace(n){let s=String(n),l=s.length,muc=Number(s[0])+Number(s[l-1]),ket_qua="YES",iLast=0,tong=null,F=[f(3,"Tách chữ số","Có "+l+" chữ số.",{n,s,l},symmetry(s)),f(4,"Tổng chuẩn","Cặp ngoài tổng "+muc+".",{n,s,l,muc},symmetry(s,muc,0))];for(let i=1;i<Math.floor(l/2);i++){iLast=i;tong=Number(s[i])+Number(s[l-1-i]);if(tong!==muc)ket_qua="NO";F.push(f(tong!==muc?9:7,"So cặp số "+(i+1),"Tổng "+tong+(tong===muc?" bằng":" khác")+" chuẩn "+muc+".",{n,s,l,muc,i,tong,ket_qua},symmetry(s,muc,i)));if(ket_qua==="NO")break;}F.push(f(11,"In kết quả",ket_qua,{n,s,l,muc,...(tong===null?{}:{i:iLast,tong}),ket_qua,output:ket_qua},symmetry(s,muc,iLast,ket_qua==="YES")));return {output:ket_qua,frames:F};},
 quiz:[{prompt:"Cặp ngoài ví dụ 1 gồm 2 và 7, tổng?",answer:"9",why:"2+7=9."},{prompt:"Cặp trong 5 và 4, tổng?",answer:"9",why:"5+4=9."},{prompt:"Kết quả?",answer:"YES",why:"Cùng tổng 9."}],
 mistake:{wrong:"Ghép cả chữ số giữa với chính nó.",why:"Chữ giữa lẻ phải bỏ qua.",input:"193",wrongOutput:"NO"},
 challenge:test("12978","YES","1+8=2+7=9; bỏ 9 ở giữa."),
 tests:[test("2547","YES","Ví dụ 1."),test("1354","NO","Ví dụ 2."),test("10","YES","Một cặp."),test("99","YES","Một cặp."),test("123","YES","Bỏ chữ giữa."),test("1001","NO","1+1 khác 0+0."),test("1234","YES","1+4=2+3."),test("12003","NO","1+3 khác 2+0."),test("111111","YES","Cùng tổng."),test("1000000","NO","1 khác 0.")]
};
function multiple(n,c3=null,t3=null,c7=null,t7=null){let q=shell("HAI DÃY BỘI · CỘNG RIÊNG","Bội chung được tính trong cả hai tổng, không loại trùng giữa hai nhóm.",P.teal)+chip(24,70,180,"GIỚI HẠN N",n,P.blue)+chip(215,70,180,"TỔNG BỘI 3",t3===null?"—":t3,P.teal)+chip(406,70,210,"TỔNG BỘI 7",t7===null?"—":t7,P.gold)+r(24,128,592,137,"#fff","#c7dce5",14);
 for(const [b,c,y,col] of [[3,c3,143,P.teal],[7,c7,207,P.gold]]){let count=c??0;q+=t(36,y+13,"Bội "+b,12,col);let ids=count<=7?Array.from({length:count},(_,j)=>j+1):[1,2,3,count-1,count],step=Math.min(80,420/Math.max(1,ids.length)),x0=355-(ids.length-1)*step/2;ids.forEach((j,z)=>{let x=x0+z*step;q+=r(x-step*.42,y,step*.84,34,"#e1edf3",col,7)+t(x,y+22,b*j,14,P.ink,"middle");if(z&&j-ids[z-1]>1)q+=t(x-step/2,y+44,"…",11,P.muted,"middle");});q+=t(602,y+50,c===null?"Chưa tính":count+" bội",10,P.muted,"end");}
 return q+footer("Tổng dãy đều = (số đầu + số cuối) × số lượng ÷ 2.",P.teal);
}
const DS068={
 metric:{key:"tong3",label:"Tổng bội 3"},hook:"Hai dãy bội số là dãy cách đều; tính số lượng và số cuối để cộng nhanh.",
 concept:[{title:"Bội dương",text:"Bội 3 là 3,6,9…; bội 7 là 7,14,21… không vượt N."},{title:"Số lượng và số cuối",text:"N//b là số bội của b; b×(N//b) là số cuối."},{title:"Cộng theo cặp",text:"Ghép đầu và cuối có tổng bằng nhau, tổng dãy = (đầu+cuối)×số lượng/2."}],
 strategy:[{title:"Tổng bội 3",formula:"so3=n//3; cuoi3=3*so3",text:"Tổng = (3+cuoi3)*so3//2."},{title:"Tổng bội 7",formula:"so7=n//7; cuoi7=7*so7",text:"Tương tự; bội chung vẫn tính ở cả hai."},{title:"In hai số",formula:"print(tong3, tong7)",text:"Đúng thứ tự bội 3 rồi bội 7."}],
 python:"n = int(input())\nso3 = n // 3\ncuoi3 = 3 * so3\ntong3 = (3 + cuoi3) * so3 // 2\nso7 = n // 7\ncuoi7 = 7 * so7\ntong7 = (7 + cuoi7) * so7 // 2\nprint(tong3, tong7)",
 parse(raw){return int(tokens(lines(raw,1)[0],1)[0],7,100000,"N");},
 trace(n){let so3=Math.floor(n/3),cuoi3=3*so3,tong3=(3+cuoi3)*so3/2,so7=Math.floor(n/7),cuoi7=7*so7,tong7=(7+cuoi7)*so7/2,output=tong3+" "+tong7;return {output,frames:[f(1,"Đọc N","Giới hạn "+n+".",{n},multiple(n)),f(3,"Dãy bội 3","Có "+so3+" bội, cuối "+cuoi3+".",{n,so3,cuoi3},multiple(n,so3)),f(4,"Cộng bội 3","Tổng "+tong3+".",{n,so3,cuoi3,tong3},multiple(n,so3,tong3)),f(6,"Dãy bội 7","Có "+so7+" bội, cuối "+cuoi7+".",{n,so3,cuoi3,tong3,so7,cuoi7},multiple(n,so3,tong3,so7)),f(7,"Cộng bội 7","Tổng "+tong7+".",{n,so3,cuoi3,tong3,so7,cuoi7,tong7},multiple(n,so3,tong3,so7,tong7)),f(8,"In hai tổng",output,{n,so3,cuoi3,tong3,so7,cuoi7,tong7,output},multiple(n,so3,tong3,so7,tong7))]};},
 quiz:[{prompt:"N=10 có mấy bội của 3?",answer:"3",why:"3,6,9."},{prompt:"Tổng các bội 3?",answer:"18",why:"3+6+9."},{prompt:"Tổng các bội 7?",answer:"7",why:"Chỉ có 7."}],
 mistake:{wrong:"Không tính bội chung vào tổng thứ hai.",why:"Hai tổng độc lập, 21 phải tính vào cả hai.",input:"21",wrongOutput:"84 21"},
 challenge:test("21","84 42","Bội 3: 3..21, bội 7: 7+14+21."),
 tests:[test("10","18 7","Ví dụ 1."),test("15","45 21","Ví dụ 2."),test("7","9 7","Biên dưới."),test("8","9 7","Giữa hai mốc."),test("9","18 7","Bội 3."),test("14","30 21","Bội 7."),test("20","63 21","Trước bội chung."),test("21","84 42","Bội chung."),test("22","84 42","Sau bội chung."),test("100000","1666683333 714264285","Biên lớn.")]
};
function zig(n,q=null,r0=null,x=null,y=null,part=0){let z=shell("ROBOT ZÍC ZẮC · 4 BƯỚC","Một vòng dịch (2,1); gộp chu kỳ hoàn chỉnh rồi đi bước lẻ.",P.blue)+chip(24,70,180,"SỐ BƯỚC N",n,P.blue)+chip(215,70,180,"CHU KỲ TRỌN",q===null?"—":q,P.gold)+chip(406,70,210,"TỌA ĐỘ",x===null?"—":"("+x+","+y+")",P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 let pts=[[0,0],[1,0],[1,2],[2,2],[2,1]],px=110,py=235,unit=36;
 z+=t(126,146,"MẪU 1 CHU KỲ",11,P.muted,"middle");for(let i=1;i<=4;i++){let a=pts[i-1],b=pts[i];z+=mark("M "+(px+a[0]*unit)+" "+(py-a[1]*unit)+" L "+(px+b[0]*unit)+" "+(py-b[1]*unit),P.blue,3);z+=t(px+b[0]*unit+8,py-b[1]*unit-5,i,10,P.muted);}
 z+=t(270,176,q===null?"Chưa tách":"× "+q+" vòng",16,P.gold,"middle")+t(270,199,q===null?"—":"Dư "+r0+" bước",12,P.muted,"middle");
 let baseX=435,baseY=235;z+=t(472,146,"BƯỚC LẺ",11,P.muted,"middle");for(let i=1;i<=part;i++){let a=pts[i-1],b=pts[i];z+=mark("M "+(baseX+a[0]*unit)+" "+(baseY-a[1]*unit)+" L "+(baseX+b[0]*unit)+" "+(baseY-b[1]*unit),P.teal,3);}z+='<circle cx="'+(baseX+pts[part][0]*unit)+'" cy="'+(baseY-pts[part][1]*unit)+'" r="5" fill="'+P.teal+'"/>';
 return z+footer(q===null?"Bước 1 phải, 2 lên, 3 phải, 4 xuống.":"Gộp "+q+" chu kỳ trọn; đã đi "+part+" bước lẻ (vẽ mẫu cục bộ).",P.blue);
}
const CK055={
 metric:{key:"x",label:"Tọa độ x"},hook:"Mỗi bốn bước robot dịch phải 2 và lên ròng 1. Tách vòng trọn và bước dư.",
 concept:[{title:"Chu kỳ 4",text:"Phải 1, lên 2, phải 1, xuống 1; tổng dịch (2,1)."},{"title":"Vòng hoàn chỉnh",text:"N//4 vòng hoàn chỉnh, N%4 bước dư."},{title:"Bước dư",text:"Dư 1 thêm x=1; dư 2 thêm y=2; dư 3 thêm x=1 nữa."}],
 strategy:[{title:"Tách N",formula:"q = n // 4; r = n % 4",text:"Số vòng và bước còn."},{title:"Tọa độ sau vòng trọn",formula:"x = 2 * q; y = q",text:"Nhân số vòng theo dịch chuyển."},{title:"Cộng bước lẻ",formula:"if r >= 1: x += 1",text:"Tiếp tục kiểm r>=2 và r==3, cuối cùng in x,y."}],
 python:"n = int(input())\nq = n // 4\nr = n % 4\nx = 2 * q\ny = q\nif r >= 1:\n    x += 1\nif r >= 2:\n    y += 2\nif r == 3:\n    x += 1\nprint(x, y)",
 parse(raw){return int(tokens(lines(raw,1)[0],1)[0],1,1000000,"N");},
 trace(n){let q=Math.floor(n/4),r=n%4,x=2*q,y=q,part=0,F=[f(1,"Đọc số bước","Robot đi "+n+" bước.",{n},zig(n)),f(3,"Tách vòng","Có "+q+" vòng trọn và "+r+" bước dư.",{n,q,r},zig(n,q,r)),f(5,"Tọa độ sau vòng trọn","("+x+","+y+").",{n,q,r,x,y},zig(n,q,r,x,y))];if(r>=1){x++;part=1;F.push(f(7,"Bước dư thứ nhất","Sang phải 1.",{n,q,r,x,y},zig(n,q,r,x,y,part)));}if(r>=2){y+=2;part=2;F.push(f(9,"Bước dư thứ hai","Đi lên 2.",{n,q,r,x,y},zig(n,q,r,x,y,part)));}if(r===3){x++;part=3;F.push(f(11,"Bước dư thứ ba","Sang phải 1.",{n,q,r,x,y},zig(n,q,r,x,y,part)));}let output=x+" "+y;F.push(f(12,"In tọa độ",output,{n,q,r,x,y,output},zig(n,q,r,x,y,part)));return {output,frames:F};},
 quiz:[{prompt:"Sau 4 bước, x tăng bao nhiêu?",answer:"2",why:"Hai lần sang phải 1."},{prompt:"Sau 4 bước, y tăng ròng bao nhiêu?",answer:"1",why:"2−1."},{prompt:"Với N=5, x cuối là bao nhiêu?",answer:"3",why:"2+1."}],
 mistake:{wrong:"Quên bước xuống trong chu kỳ.",why:"Mỗi vòng y chỉ tăng 1, không phải 2.",input:"4",wrongOutput:"2 2"},
 challenge:test("7","4 3","Một vòng (2,1), thêm phải, lên, phải."),
 tests:[test("5","3 1","Ví dụ 1."),test("6","3 3","Ví dụ 2."),test("1","1 0","Phải."),test("2","1 2","Lên."),test("3","2 2","Phải."),test("4","2 1","Xuống."),test("7","4 3","Dư 3."),test("8","4 2","Hai chu kỳ."),test("999999","500000 250001","Gần biên."),test("1000000","500000 250000","Biên.")]
};
function rotation(a,b,kep=null,pos=null,result=null){let n=a.length,q=shell("VÒNG CHỮ · CỬA SỔ XOAY","Nối A+A, mỗi vị trí bắt đầu 0…L−1 biểu diễn một phép xoay.",P.purple)+chip(24,70,180,"ĐỘ DÀI L",n,P.blue)+chip(215,70,180,"XÂU KÉP",kep===null?"—":kep.length,P.gold)+chip(406,70,210,"VỊ TRÍ TÌM",pos===null?"—":pos,P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 let source=kep??a,len=source.length,ix=len<=12?Array.from({length:len},(_,j)=>j):[...new Set([0,1,n-1,...(kep!==null?[n,2*n-1]:[]),...(pos!==null&&pos>=0?[pos,Math.min(len-1,pos+1),pos+n-1]:[])])].sort((a,b)=>a-b),step=Math.min(44,510/ix.length),x0=320-(ix.length-1)*step/2;
 ix.forEach((j,z)=>{let x=x0+z*step,sel=pos!==null&&pos>=0&&j>=pos&&j<pos+n;q+=r(x-step*.42,151,step*.84,32,sel?"#c8eadc":"#e1edf5",sel?P.teal:"#bdd5e5",5)+t(x,172,source[j],17,P.ink,"middle")+t(x,195,j,9,P.muted,"middle");if(z&&j-ix[z-1]>1)q+=t(x-step/2,144,"…",10,P.muted,"middle");});
 let display=b.length<=25?b:b.slice(0,10)+"…"+b.slice(-10);q+=t(320,220,"MỤC TIÊU B",11,P.muted,"middle")+t(320,246,display,17,P.purple,"middle");
 return q+footer(result!==null?"In "+result+".":pos===-1?"Không có B trong xâu kép.":pos!==null?"Cửa sổ trùng B bắt đầu ở vị trí "+pos+".":"Các ô là xâu gốc/kép thật; … là vùng gộp.",P.purple);
}
const XK098={
 metric:{key:"pos",label:"Vị trí xoay nhỏ nhất"},preserveRaw:true,strictOutput:true,hook:"Nối A với chính A. Mọi cách xoay trái nằm trong xâu kép; vị trí xuất hiện đầu tiên là số bước ít nhất.",
 concept:[{title:"Xoay trái",text:"Đưa chữ đầu xuống cuối; k lần chuyển k chữ đầu về cuối."},{title:"Xâu kép",text:"A+A chứa mọi xâu xoay dài L bắt đầu ở vị trí 0..L−1."},{title:"Tìm lần đầu",text:"find(B) trả vị trí đầu tiên hoặc −1 nếu không thấy. Nếu A=B thì vị trí 0."}],
 strategy:[{title:"Đọc hai xâu",formula:"a = input(); b = input()",text:"Hai dòng cùng độ dài, chữ thường."},{title:"Nối đôi và tìm",formula:"kep = a + a; pos = kep.find(b)",text:"Tìm B trong xâu kép, không tạo mọi xâu xoay."},{title:"In kết quả",formula:"if pos == -1: ...",text:"Nếu không thấy in KHONG, nếu thấy in vị trí."}],
 python:"a = input()\nb = input()\nkep = a + a\npos = kep.find(b)\nif pos == -1:\n    ket_qua = 'KHONG'\nelse:\n    ket_qua = str(pos)\nprint(ket_qua)",
 parse(raw){let z=lines(raw,2);if(z[0].length<2||z[0].length>10000||z[0].length!==z[1].length||z.some(s=>/[^a-z]/.test(s)))throw Error("Hai xâu cần cùng độ dài 2–10000, chỉ chữ thường a–z.");return z;},
 trace(d){let [a,b]=d,kep=a+a,pos=kep.indexOf(b),ket_qua=pos===-1?"KHONG":String(pos);return {output:ket_qua,frames:[f(2,"Đọc hai xâu","Mỗi xâu dài "+a.length+".",{a,b},rotation(a,b)),f(3,"Nối đôi A","Xâu kép có "+kep.length+" ký tự.",{a,b,kep},rotation(a,b,kep)),f(4,"Tìm B","find trả "+pos+". Đây là kết quả của phép tìm, không giả lập thuật toán nội bộ.",{a,b,kep,pos},rotation(a,b,kep,pos)),f(pos===-1?6:8,"Chọn kết quả",ket_qua,{a,b,kep,pos,ket_qua},rotation(a,b,kep,pos,ket_qua)),f(9,"In kết quả",ket_qua,{a,b,kep,pos,ket_qua,output:ket_qua},rotation(a,b,kep,pos,ket_qua))]};},
 quiz:[{prompt:"Ví dụ 1 có độ dài bao nhiêu?",answer:"6",why:"danang dài 6."},{prompt:"Xâu kép dài bao nhiêu?",answer:"12",why:"2×6."},{prompt:"Cần xoay trái ít nhất mấy bước?",answer:"2",why:"Chuyển da về cuối."}],
 mistake:{wrong:"Chỉ tìm B trong A, không nối đôi.",why:"Một xâu xoay có thể đi qua điểm nối.",input:"danang\nnangda",wrongOutput:"KHONG"},
 challenge:test("abab\nbaba","1","Xoay 1 hoặc 3, lấy 1."),
 tests:[test("danang\nnangda","2","Ví dụ 1."),test("abcde\nabced","KHONG","Ví dụ 2."),test("ab\nab","0","Giống nhau."),test("ab\nba","1","Xoay một."),test("aa\naa","0","Trùng nhiều vị trí."),test("ab\nac","KHONG","Khác chữ."),test("abab\nbaba","1","Nhiều nghiệm."),test("abcd\ndabc","3","Xoay L−1."),test("abc\nbca","1","Xoay 1."),test("aaaa\naaab","KHONG","Không tìm thấy.")]
};
const lessons={CS047,DS068,CK055,XK098};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
