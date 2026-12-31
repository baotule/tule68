/* Trang 40: CS012 DS043 CK104. */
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
function product(s,i=null,tich=null){let n=s.length,q=shell("TÍCH CHỮ SỐ · BỎ QUA 0","Giữ vị trí các chữ số; chỉ nhân những chữ số khác 0.",P.purple)+chip(24,70,180,"SỐ CHỮ SỐ",n,P.blue)+chip(215,70,180,"ĐÃ XÉT",i===null?0:i+1,P.gold)+chip(406,70,210,"TÍCH HIỆN TẠI",tich===null?"—":tich,P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 let step=Math.min(75,530/n),x0=320-(n-1)*step/2;for(let j=0;j<n;j++){let x=x0+j*step,seen=i!==null&&j<=i,zero=s[j]==="0";q+=r(x-step*.4,155,step*.8,52,seen?zero?"#e9edf0":"#cbeadd":"#e4eff6",j===i?P.purple:"#c4d9e5",8)+t(x,188,s[j],25,P.ink,"middle")+t(x,229,seen?zero?"Bỏ":"Nhân":"?",11,zero?P.muted:P.teal,"middle");if(seen&&zero)q+=mark("M "+(x-10)+" 162 L "+(x+10)+" 199",P.red,2);}
 return q+footer(i===null?"Khởi tạo tích bằng 1, không phải 0.":s[i]==="0"?"Chữ số 0: bỏ qua, tích không đổi.":"Chữ số "+s[i]+": nhân vào tích.",P.purple);
}
const CS012={
 metric:{key:"tich",label:"Tích chữ số khác 0"},hook:"Bỏ chữ số 0; nhân các chữ số còn lại, bắt đầu từ tích 1.",
 concept:[{title:"Chỉ nhân số khác 0",text:"Một chữ số 0 không được đưa vào phép nhân."},{title:"Khởi tạo tích",text:"Tích bắt đầu bằng 1; nếu đặt 0 thì mọi phép nhân đều ra 0."},{title:"Duyệt đủ chữ số",text:"N nguyên dương nên có ít nhất một chữ số khác 0."}],
 strategy:[{title:"Đọc N",formula:"s = str(int(input()))",text:"Đọc số rồi đổi xâu chữ số."},{title:"Nhân dồn",formula:"if ch != '0': tich *= int(ch)",text:"Duyệt từng chữ số, bỏ 0."},{title:"In tích",formula:"print(tich)",text:"Sau khi đọc mọi chữ số."}],
 python:"n = int(input())\ns = str(n)\ntich = 1\nfor ch in s:\n    if ch != '0':\n        tich *= int(ch)\nprint(tich)",
 parse(raw){return int(tokens(lines(raw,1)[0],1)[0],1,1000000,"N");},
 trace(n){let s=String(n),tich=1,F=[f(2,"Đọc chữ số","Có "+s.length+" chữ số.",{n,s},product(s)),f(3,"Khởi tạo tích","Tích bằng 1.",{n,s,tich},product(s,null,tich))];for(let i=0;i<s.length;i++){let ch=s[i];if(ch!=="0")tich*=Number(ch);F.push(f(ch==="0"?5:6,"Xét chữ số "+(i+1),ch==="0"?"Bỏ qua 0.":"Nhân "+ch+"; tích "+tich+".",{n,s,ch,tich},product(s,i,tich)));}let output=String(tich);F.push(f(7,"In tích",output,{n,s,ch:s.at(-1),tich,output},product(s,s.length-1,tich)));return {output,frames:F};},
 quiz:[{prompt:"Ví dụ 1 có mấy chữ số khác 0?",answer:"3",why:"2,4,5."},{prompt:"Tích bắt đầu bằng bao nhiêu?",answer:"1",why:"1 là phần tử trung hòa phép nhân."},{prompt:"Tích cuối 2045?",answer:"40",why:"2×4×5."}],
 mistake:{wrong:"Nhân cả chữ số 0.",why:"Đề bỏ 0, nhân 0 sẽ làm tích sai.",input:"2045",wrongOutput:"0"},
 challenge:test("102030","6","1×2×3=6."),
 tests:[test("2045","40","Ví dụ 1."),test("307","21","Ví dụ 2."),test("1","1","Biên nhỏ."),test("9","9","Một chữ."),test("10","1","Bỏ 0."),test("9000","9","Nhiều 0."),test("11111","1","Toàn 1."),test("999999","531441","Tích lớn nhất miền."),test("1000000","1","Biên N."),test("90807","504","9×8×7.")]
};
function sprout(A,N,i=null,so=null,tong=null,prev=null){let q=shell("CHỒI LÁ · NHÂN HAI TRỪ MỘT","Dãy giả lập: mỗi tuần 2 lần tuần trước rồi bớt 1.",P.teal)+chip(24,70,180,"TUẦN HIỆN TẠI",i===null?"—":i,P.blue)+chip(215,70,180,"SỐ CHỒI",so===null?"—":so,P.teal)+chip(406,70,210,"TỔNG CHỒI",tong===null?"—":tong,P.gold)+r(24,128,592,137,"#fff","#c7dce5",14);
 if(so!==null){q+=r(45,159,160,78,"#e2f0f7",P.blue,9)+t(125,179,"Tuần trước",12,P.muted,"middle")+t(125,214,prev===null?"—":prev,prev>99999999?15:21,P.ink,"middle")+r(435,159,160,78,"#d0ebdb",P.teal,9)+t(515,179,"Tuần "+i,12,P.muted,"middle")+t(515,214,so,so>99999999?15:21,P.ink,"middle");q+=t(320,193,prev===null?"Số hạng đầu":"×2 rồi −1",16,P.gold,"middle");if(prev!==null)q+=mark("M 207 205 H 430 l -8 -5 M 430 205 l -8 5",P.teal,2.5);}
 else q+=t(320,195,"Tuần đầu "+A+" chồi",17,P.muted,"middle");
 return q+footer("Đã tính "+(i??0)+"/"+N+" tuần. Số liệu theo mô hình đề, không phải sinh trưởng thật.",P.teal);
}
const DS043={
 metric:{key:"tong",label:"Tổng số hạng"},hook:"Khởi tạo số hạng đầu A. Mỗi tuần sau nhân đôi trừ một, rồi cộng vào tổng.",
 concept:[{title:"Số hạng đầu",text:"a1=A; tổng ban đầu cũng A, đã tính một số hạng."},{title:"Công thức truy hồi",text:"Số hạng sau = 2×số hạng trước−1."},{title:"Tổng cả dãy",text:"Cộng mỗi số hạng đúng một lần, kể cả số hạng đầu và cuối."}],
 strategy:[{title:"Khởi tạo",formula:"so_hang = tong = a",text:"Tuần 1 đã có A chồi."},{title:"Lặp tuần 2 đến N",formula:"so_hang = 2 * so_hang - 1",text:"Tạo số hạng tiếp theo rồi cộng vào tong."},{title:"In hai số",formula:"print(so_hang, tong)",text:"Số hạng N trước, tổng sau."}],
 python:"a, n = map(int, input().split())\nso_hang = tong = a\nfor i in range(2, n + 1):\n    so_hang = 2 * so_hang - 1\n    tong += so_hang\nprint(so_hang, tong)",
 parse(raw){let z=tokens(lines(raw,1)[0],2);return [int(z[0],2,100,"A"),int(z[1],2,25,"N")];},
 trace(d){let [a,n]=d,so_hang=a,tong=a,prev=null,F=[f(1,"Đọc A,N","A="+a+", N="+n+".",{a,n},sprout(a,n)),f(2,"Tuần 1","Số hạng đầu và tổng đều bằng "+a+".",{a,n,so_hang,tong},sprout(a,n,1,so_hang,tong))];for(let i=2;i<=n;i++){prev=so_hang;so_hang=2*so_hang-1;tong+=so_hang;F.push(f(5,"Tính tuần "+i,"2×"+prev+"−1="+so_hang+"; tổng "+tong+".",{a,n,i,so_hang,tong},sprout(a,n,i,so_hang,tong,prev)));}let output=so_hang+" "+tong;F.push(f(6,"In hai số",output,{a,n,i:n,so_hang,tong,output},sprout(a,n,n,so_hang,tong,prev)));return {output,frames:F};},
 quiz:[{prompt:"Ví dụ 1, số hạng đầu?",answer:"2",why:"A=2."},{prompt:"Số hạng thứ 2?",answer:"3",why:"2×2−1=3."},{prompt:"Tổng bốn số hạng?",answer:"19",why:"2+3+5+9."}],
 mistake:{wrong:"Quên trừ 1 mỗi lần nhân đôi.",why:"Công thức bắt buộc 2a−1.",input:"2 4",wrongOutput:"16 30"},
 challenge:test("4 3","13 24","4,7,13; tổng 24."),
 tests:[test("2 4","9 19","Ví dụ 1."),test("3 5","33 67","Ví dụ 2."),test("2 2","3 5","Ít tuần nhất."),test("100 2","199 299","A lớn."),test("4 3","13 24","Ba tuần."),test("2 3","5 10","Ba tuần nhỏ."),test("2 5","17 36","Năm tuần."),test("2 25","16777217 33554456","N lớn nhất."),test("100 25","1660944385 3321888694","Biên cả hai."),test("10 2","19 29","Hai số hạng.")]
};
const palette=["#eab0bd","#f3dc9a","#a5d9c9"],names=["Đỏ","Vàng","Xanh"];
function wheel(d,pos=0,count=null,step=0,before=null,s=null,skip=0){let [m,k,a]=d,q=shell("VÒNG QUAY · BA MÀU","Ô 0…M−1; màu lấy theo số ô chia dư 3.",P.purple)+chip(24,70,180,"ĐỎ",count===null?"—":count[0],P.red)+chip(215,70,180,"VÀNG",count===null?"—":count[1],P.gold)+chip(406,70,210,"XANH",count===null?"—":count[2],P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 let cx=320,cy=197,rx=176,ry=47,ids=m<=16?Array.from({length:m},(_,i)=>i):[...new Set([0,1,m-1,pos,(pos+m-1)%m,(pos+1)%m,...(before===null?[]:[before])])].sort((a,b)=>a-b);
 ids.forEach(j=>{let angle=j*2*Math.PI/m-Math.PI/2,x=cx+rx*Math.cos(angle),y=cy+ry*Math.sin(angle);if(m<=16){q+=r(x-11,y-9,22,18,palette[j%3],j===pos?P.purple:"#c4d9e5",5)+t(x,y+4,j,9,P.ink,"middle");}});
 if(m<=16){let angle=pos*2*Math.PI/m-Math.PI/2;q+=mark("M "+cx+" "+cy+" L "+(cx+(rx-20)*Math.cos(angle))+" "+(cy+(ry-12)*Math.sin(angle)),P.purple,2.5);}else{let prev=(pos+m-1)%m,next=(pos+1)%m;[prev,pos,next].forEach((j,i)=>{let x=180+i*140;q+=r(x-46,161,92,58,palette[j%3],j===pos?P.purple:"#c4d9e5",8)+t(x,188,"Ô "+j,17,P.ink,"middle")+t(x,208,names[j%3],12,P.muted,"middle");});}
 q+=t(320,253,s===null?"Kim ở ô 0, chưa đếm":"Lượt "+step+": "+before+" + "+s+" → ô "+pos,11,P.muted,"middle");
 return q+footer(skip?"Gộp "+skip+" lượt giữa, vị trí và bộ đếm vẫn chính xác.":s===null?"Vòng lớn chỉ hiện ba ô quanh kim; chưa bắt đầu.":"Dừng ô "+pos+" màu "+names[pos%3]+" · đếm một lần.",P.purple);
}
const CK104={
 metric:{key:"pos",label:"Ô kim đang dừng"},hook:"Mỗi lượt quay cập nhật vị trí theo modulo M, sau đó mới lấy modulo 3 của ô dừng để biết màu.",
 concept:[{title:"Vòng M ô",text:"Vị trí 0 đến M−1; quá cuối quay lại 0."},{title:"Màu theo số ô",text:"Ô dư 0 Đỏ, dư 1 Vàng, dư 2 Xanh. Nếu M không chia hết cho 3 thì qua điểm nối không thể chỉ dùng s%3."},{title:"Đếm sau mỗi lượt",text:"Kim bắt đầu ô 0 nhưng chưa tính. Mỗi lượt quay kết thúc tại một ô, tăng đúng một bộ đếm."}],
 strategy:[{title:"Khởi tạo",formula:"pos = 0; dem = [0, 0, 0]",text:"Ba bộ đếm theo Đỏ,Vàng,Xanh."},{title:"Cập nhật vị trí",formula:"pos = (pos + s) % m",text:"Sau khi quay, đã về ô hợp lệ."},{title:"Cộng màu",formula:"dem[pos % 3] += 1",text:"In ba số theo đúng thứ tự."}],
 python:"m, k = map(int, input().split())\na = list(map(int, input().split()))\npos = 0\ndem = [0, 0, 0]\nfor s in a:\n    pos = (pos + s) % m\n    dem[pos % 3] += 1\nprint(dem[0], dem[1], dem[2])",
 parse(raw){let z=lines(raw,2),p=tokens(z[0],2),m=int(p[0],3,100,"M"),k=int(p[1],1,50000,"K");return [m,k,tokens(z[1],k).map(s=>int(s,1,100000,"Bước"))];},
 trace(d){let [m,k,a]=d,pos=0,dem=[0,0,0],prev=0,before=0,s=0,F=[f(2,"Đọc vòng quay","M="+m+", K="+k+".",{m,k},wheel(d)),f(4,"Khởi tạo","Kim tại 0, chưa tính lượt nào.",{m,k,pos,dem:dem.slice()},wheel(d,pos,dem))];for(let i=0;i<k;i++){s=a[i];before=pos;pos=(pos+s)%m;dem[pos%3]++;if(k<=12||i<4||i>=k-3){let skip=i-prev;F.push(f(7,"Quay lượt "+(i+1),(skip?"Gộp "+skip+" lượt giữa. ":"")+"Dừng ô "+pos+" màu "+names[pos%3]+".",{m,k,s,pos,dem:dem.slice()},wheel(d,pos,dem,i+1,before,s,skip)));prev=i+1;}}let output=dem.join(" ");F.push(f(8,"In ba số đếm",output,{m,k,s,pos,dem:dem.slice(),output},wheel(d,pos,dem,k,before,s)));return {output,frames:F};},
 quiz:[{prompt:"Kim ví dụ 1 sau lượt quay đầu ở ô mấy?",answer:"1",why:"(0+1)%6=1."},{prompt:"Ô 1 thuộc màu gì? Đỏ=0, Vàng=1, Xanh=2.",answer:"1",why:"1%3=1."},{prompt:"Số lần dừng Xanh trong ví dụ 1?",answer:"3",why:"Ô 2,5,2."}],
 mistake:{wrong:"Dùng tổng bước %3 thay cho pos%3.",why:"Khi M không chia hết cho 3, vòng qua 0 làm đổi màu.",input:"5 4\n2 2 2 2",wrongOutput:"1 1 2"},
 challenge:test("3 3\n3 3 3","3 0 0","Mỗi lượt về ô 0, đếm 3 lần Đỏ."),
 tests:[test("6 5\n1 1 1 2 3","1 1 3","Ví dụ 1."),test("5 4\n2 2 2 2","1 2 1","Ví dụ 2."),test("3 1\n1","0 1 0","Vàng."),test("3 1\n2","0 0 1","Xanh."),test("3 1\n3","1 0 0","Trọn vòng."),test("3 3\n3 3 3","3 0 0","Ba lần Đỏ."),test("4 2\n3 1","2 0 0","Hai ô Đỏ qua nối."),test("5 1\n100000","1 0 0","Bước lớn."),test("100 2\n99 1","2 0 0","99 rồi 0."),test("3 3\n1 1 1","1 1 1","Đủ ba màu.")]
};
const lessons={CS012,DS043,CK104};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
