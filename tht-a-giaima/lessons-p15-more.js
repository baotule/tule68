/* GIẢI MÃ ĐỀ THI Bảng A · Trang 15. Hai mô hình SVG gốc, trạng thái từ lời giải. */
(function(root){
"use strict";
const P={ink:"#173b54",muted:"#47677b",blue:"#295baf",teal:"#126f63",amber:"#9e6315",red:"#ac3f4c",violet:"#684d9d"};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&apos;"})[c]);
const r=(x,y,w,h,fill,stroke="none",rx=12)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;
const t=(x,y,s,size=16,fill=P.ink,anchor="start",weight=700)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}">${esc(s)}</text>`;
const line=(x,y,x2,y2,c,w=2,dash="")=>`<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${dash?' stroke-dasharray="'+dash+'"':""}/>`;
const mark=(d,color,w=2.5)=>`<path d="${d}" class="cross-highlight" data-draw="true" pathLength="1" fill="none" stroke="${color}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars:{...vars},svg});
const test=(input,output,why)=>({input,output,why});
const shell=(head,sub,acc)=>r(1,1,638,318,"#eef5fa","#bed8e7",24)+r(23,18,7,35,acc,"none",4)+t(44,36,head,19,acc)+t(44,54,sub,12,P.muted);
const chip=(x,y,w,caption,value,acc)=>r(x,y,w,52,"#ffffff","#bfd8e4",11)+t(x+11,y+17,caption,12,P.muted)+t(x+11,y+40,value,String(value).length>11?15:String(value).length>8?18:23,acc);
const bottom=(s,acc=P.teal)=>r(24,276,592,29,"#ffffff","#c3dce7",9)+t(320,295,s,12,acc,"middle");
function rows(raw){if(typeof raw!=="string")throw Error("Cần văn bản.");return raw.replace(/\r\n/g,"\n").replace(/\r/g,"\n").replace(/\n$/,"").split("\n")}
function nums(row,n){const x=row.trim().split(/[ \t]+/);if(x.length!==n||x.some(s=>!/^\d+$/.test(s)))throw Error("Sai số nguyên trên dòng.");return x.map(Number)}
function valid(n,l,h){if(!Number.isSafeInteger(n)||n<l||n>h)throw Error("Số ngoài giới hạn.");return n}
function fibParse(raw){const r=rows(raw);if(r.length!==1)throw Error("Cần đúng một dòng.");const [X]=nums(r[0],1);return valid(X,1,1000000)}
function unitsParse(raw){const r=rows(raw);if(r.length!==1)throw Error("Cần đúng một dòng.");const [A,N,B,M]=nums(r[0],4);[A,N,B,M].forEach(x=>valid(x,1,1000000));return {A,N,B,M}}
function fibScene(v,seq,info={}){
 let a=shell("VƯỜN HƯỚNG DƯƠNG · DÃY FIBONACCI","Mỗi số hạng tiếp theo bằng tổng hai số liền trước",P.teal);
 a+=chip(24,66,190,"SỐ CẦN TÌM X",v.X,P.blue)+chip(225,66,190,"SỐ LIỀN TRƯỚC",v.f1??"—",P.violet)+chip(426,66,190,"SỐ ĐANG SO SÁNH",v.f2??"—",P.teal);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 const shown=seq.slice(-7),dx=Math.min(79,510/Math.max(1,shown.length-1)),x0=320-dx*(shown.length-1)/2;
 a+=t(42,147,"DÃY VỪA SINH",11,P.muted);
 shown.forEach((n,i)=>{const x=x0+i*dx,j=seq.length-shown.length+i+1,col=n===v.X?P.teal:n>v.X?P.amber:P.blue;
 a+=r(x-34,158,68,40,n===v.X?"#d2f1e5":n>v.X?"#fff1cb":"#e3edf8",col,9)+t(x,180,n,String(n).length>6?10:14,col,"middle",850)+t(x,209,"#"+j,10,P.muted,"middle");
 if(n===v.X)a+=mark(`M ${x-26} 193 H ${x+26}`,P.teal,2);});
 if(info.add){const [p,q]=info.add;a+=t(320,236,p+" + "+q+" = "+(p+q),16,P.violet,"middle",850);}
 else a+=t(320,236,v.f2!==undefined?"So sánh "+v.f2+" với X = "+v.X:"Đọc X và khởi tạo hai số đầu.",14,P.ink,"middle");
 a+=t(320,258,seq.length>shown.length?"Hiện "+shown.length+"/"+seq.length+" số hạng gần nhất.":"Hiện toàn bộ "+seq.length+" số hạng đã sinh.",10,P.muted,"middle");
 return a+bottom(info.final?(v.output==="YES"?"Tìm thấy X trong dãy: YES.":"Số đang xét đã vượt X: NO."):"Hai số đầu đều là 1; từ số thứ ba dãy mới tăng nghiêm ngặt.")
}
const DS027={
 metric:{key:"f2",label:"Số Fibonacci đang so sánh"},hook:"Sinh lần lượt đến số đầu tiên không nhỏ hơn X, rồi kiểm tra bằng X hay đã vượt qua.",
 concept:[{title:"Quy luật Fibonacci",text:"Hai số đầu đều bằng 1. Từ số thứ ba, mỗi số bằng tổng hai số liền trước: 1,1,2,3,5,8,13,…"},{title:"Chỉ giữ hai số liền nhau",text:"Đặt f1=1, f2=1. Tính t=f1+f2, chuyển f2 cũ vào f1 và t vào f2. Dùng biến t để không mất giá trị cũ khi cập nhật."},{title:"Dừng đúng lúc",text:"Sau hai số 1, dãy tăng dần vì mỗi số mới là tổng hai số dương. Khi f2≥X, nếu f2=X thì tìm thấy; nếu vượt X thì không còn cơ hội xuất hiện ở các số sau. X=1 được tìm thấy ngay."}],
 strategy:[{title:"Đọc và đặt biến",text:"Đọc X, khởi tạo f1 và f2 bằng 1.",formula:"X = int(input()); f1 = 1; f2 = 1"},
 {title:"Sinh số tiếp theo",text:"Khi f2<X, tính tổng hai số cũ qua t rồi dịch hai biến để có cặp mới.",formula:"t = f1 + f2; f1 = f2; f2 = t"},
 {title:"Kiểm tra và in",text:"Dừng khi f2≥X. In YES nếu bằng, NO nếu lớn hơn.",formula:'if f2 == X: print("YES")'}],
 python:'X = int(input())\nf1 = 1\nf2 = 1\nwhile f2 < X:\n    t = f1 + f2\n    f1 = f2\n    f2 = t\nif f2 == X:\n    print("YES")\nelse:\n    print("NO")',
 parse:fibParse,
 trace(X){valid(X,1,1000000);const v={X},seq=[],frames=[];const add=(ln,title,detail,info={})=>frames.push(frame(ln,title,detail,v,fibScene(v,seq,info)));
 add(1,"Đọc số cần tìm",`X = ${X}.`);v.f1=1;seq.push(1);add(2,"Số Fibonacci đầu","f1 = 1.");v.f2=1;seq.push(1);add(3,"Số Fibonacci thứ hai","f2 = 1.");
 while(v.f2<X){const p=v.f1,q=v.f2;v.t=p+q;add(5,"Tính số tiếp theo",`${p} + ${q} = ${v.t}.`,{add:[p,q]});v.f1=q;add(6,"Dịch f1","Đưa số f2 cũ vào f1.",{add:[p,q]});v.f2=v.t;seq.push(v.f2);add(7,"Cập nhật f2",`f2 = ${v.f2}. So lại với X.`,{add:[p,q]});}
 const output=v.f2===X?"YES":"NO";v.output=output;add(output==="YES"?9:11,"In kết quả",`f2 = ${v.f2}, X = ${X}. In ${output}.`,{final:true});return {output,frames};
 },
 quiz:[{prompt:"Ví dụ 1: sau 8 và 13 là số nào?",answer:"21",why:"8+13=21."},{prompt:"Đến f2=21 với X=21, vòng lặp dừng không?",answer:"Có",why:"21 không nhỏ hơn 21."},{prompt:"Ví dụ 1 in gì?",answer:"YES",why:"f2 bằng X."}],
 mistake:{wrong:"while f2 <= X:",why:"Dùng ≤ sẽ sinh thêm một số khi vừa tìm thấy X, rồi kiểm tra sai vì đã vượt X.",input:"21",wrongOutput:"NO"},
 challenge:{input:"34",output:"YES",why:"13+21=34, là số Fibonacci."},
 tests:[test("21","YES","Ví dụ 1."),test("20","NO","Ví dụ 2."),test("1","YES","Hai số đầu bằng 1."),test("2","YES","Số hạng thứ ba."),test("4","NO","Giữa 3 và 5."),test("8","YES","Số Fibonacci."),test("13","YES","Số Fibonacci."),test("832040","YES","Số Fibonacci lớn nhất trong giới hạn."),test("832041","NO","Ngay sau số Fibonacci."),test("1000000","NO","Biên lớn nhất.")]
};
function cycleScene(v,fin=false){
 let a=shell("VÒNG CHỮ SỐ · TẬN CÙNG LŨY THỪA","Chu kỳ dài 1, 2 hoặc 4 · chỉ giữ chữ số hàng đơn vị",P.violet);
 a+=chip(24,66,190,"TẬN CÙNG A^N",v.d1??"—",P.blue)+chip(225,66,190,"TẬN CÙNG B^M",v.d2??"—",P.teal)+chip(426,66,190,"TẬN CÙNG TỔNG",v.d3??"—",P.violet);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 for(let k=0;k<2;k++){const x=45,y=142+k*59,base=k?v.b:v.a,mu=k?v.mu2:v.mu1,col=k?P.teal:P.blue,exp=k?v.M:v.N,name=k?"B":"A";
 a+=t(x,y+14,name+" · số mũ "+exp,12,col)+t(x,y+31,"Tận cùng cơ số: "+(base??"—"),11,P.muted);
 if(base!==undefined){for(let i=1;i<=4;i++){const xx=260+(i-1)*81,d=(base**i)%10,sel=i===mu;
 a+=r(xx,y,70,43,sel?"#d9f2e6":"#e9eff7",sel?P.teal:"#c4dce7",7)+t(xx+35,y+13,"mũ "+i,10,P.muted,"middle")+t(xx+35,y+33,d,18,sel?P.teal:col,"middle",850);
 if(sel)a+=mark(`M ${xx+8} ${y+39} H ${xx+62}`,P.teal,2);}
 }else a+=t(260,y+28,"Chưa lấy chữ số tận cùng cơ số",12,P.muted);
 }
 a+=t(320,263,"Ô chọn là số mũ rút gọn trong 1..4, không phải mũ ban đầu.",10,P.muted,"middle");
 return a+bottom(fin?"In "+v.output+" · ("+v.d1+" + "+v.d2+") % 10 = "+v.d3+".":"Chỉ cần thử bốn mũ nhỏ cho mỗi chữ số hàng đơn vị.",P.violet)
}
const CK048={
 metric:{key:"d3",label:"Chữ số tận cùng của tổng"},hook:"Tính hai chữ số cuối bằng chu kỳ 4, rồi cộng hai chữ số và lấy phần dư 10.",
 concept:[{title:"Chỉ cần chữ số cuối của cơ số",text:"Chữ số hàng đơn vị của tích chỉ phụ thuộc vào hai chữ số hàng đơn vị. Vì vậy A^N có chữ số cuối như (A%10)^N."},{title:"Mọi chữ số lặp sau 4 mũ",text:"Các chu kỳ khi mũ dương tăng là: 0→0; 1→1; 2→2,4,8,6; 3→3,9,7,1; 4→4,6; 5→5; 6→6; 7→7,9,3,1; 8→8,4,2,6; 9→9,1. Mọi chu kỳ đều có độ dài chia hết 4, nên có thể rút mũ về 1..4. Mũ chia hết cho 4 dùng 4, không dùng 0."},{title:"Tận cùng tổng",text:"Sau khi tìm d1 và d2, cộng hai số rồi lấy phần dư 10 để giữ đúng hàng đơn vị, vì cộng hàng chục không ảnh hưởng hàng đơn vị."}],
 strategy:[{title:"Đọc và rút cơ số",text:"Đọc A,N,B,M; lấy chữ số cuối của A,B bằng %10.",formula:"a = A % 10; b = B % 10"},
 {title:"Rút mũ và tính hai chữ số",text:"Dùng (N−1)%4+1 để đưa mũ về 1..4; ** là phép lũy thừa trong Python.",formula:"mu1=(N-1)%4+1; d1=a**mu1%10"},
 {title:"Tính tổng và in",text:"Tương tự cho B; cộng d1,d2 rồi lấy dư 10, in ba chữ số.",formula:"d3 = (d1+d2)%10; print(d1,d2,d3)"}],
 python:"A, N, B, M = map(int, input().split())\na = A % 10\nb = B % 10\nmu1 = (N - 1) % 4 + 1\nmu2 = (M - 1) % 4 + 1\nd1 = (a ** mu1) % 10\nd2 = (b ** mu2) % 10\nd3 = (d1 + d2) % 10\nprint(d1, d2, d3)",
 parse:unitsParse,
 trace({A,N,B,M}){[A,N,B,M].forEach(x=>valid(x,1,1000000));const v={A,N,B,M},frames=[];const add=(ln,title,detail,fin=false)=>frames.push(frame(ln,title,detail,v,cycleScene(v,fin)));
 add(1,"Đọc bốn số",`A=${A}, N=${N}, B=${B}, M=${M}.`);
 v.a=A%10;add(2,"Tận cùng của cơ số A",`${A} % 10 = ${v.a}.`);v.b=B%10;add(3,"Tận cùng của cơ số B",`${B} % 10 = ${v.b}.`);
 v.mu1=(N-1)%4+1;add(4,"Rút mũ N",`(${N}-1) % 4 + 1 = ${v.mu1}.`);v.mu2=(M-1)%4+1;add(5,"Rút mũ M",`(${M}-1) % 4 + 1 = ${v.mu2}.`);
 v.d1=v.a**v.mu1%10;add(6,"Tính chữ số cuối A^N",`(${v.a} ** ${v.mu1}) % 10 = ${v.d1}.`);
 v.d2=v.b**v.mu2%10;add(7,"Tính chữ số cuối B^M",`(${v.b} ** ${v.mu2}) % 10 = ${v.d2}.`);
 v.d3=(v.d1+v.d2)%10;add(8,"Tính chữ số cuối tổng",`(${v.d1}+${v.d2}) % 10 = ${v.d3}.`);
 const output=[v.d1,v.d2,v.d3].join(" ");v.output=output;add(9,"In ba chữ số",`In ${output}.`,true);return {output,frames};
 },
 quiz:[{prompt:"Ví dụ 1: rút mũ N=5 được mấy?",answer:"1",why:"(5−1)%4+1 = 1."},{prompt:"Chữ số tận cùng của 3^4 là gì?",answer:"1",why:"3^4=81, tận cùng 1."},{prompt:"Ví dụ 1 in ba chữ số nào?",answer:"2 1 3",why:"Tận cùng 2^5 là 2, 3^4 là 1, tổng là 3."}],
 mistake:{wrong:"mu1 = N % 4\nmu2 = M % 4",why:"Mũ chia hết 4 thành 0, có thể sai với cơ số tận cùng 0,2,4,5,6,8. Ví dụ 2^4 tận cùng 6 nhưng 2^0 là 1.",input:"2 4 5 4",wrongOutput:"1 1 2"},
 challenge:{input:"9 1000000 6 999999",output:"1 6 7",why:"9 có chu kỳ 9,1; mũ chẵn cho 1. Mọi mũ dương của 6 tận cùng 6; tổng 7."},
 tests:[test("2 5 3 4","2 1 3","Ví dụ 1."),test("7 6 8 3","9 2 1","Ví dụ 2."),test("1 1 1 1","1 1 2","Biên nhỏ."),test("10 1 20 3","0 0 0","Hai cơ số tận cùng 0."),test("2 4 5 4","6 5 1","Mũ chia hết 4, cộng có nhớ."),test("3 1 7 1","3 7 0","Tổng đúng 10."),test("4 2 9 2","6 1 7","Chu kỳ hai."),test("6 1000000 5 1000000","6 5 1","Mũ lớn, chu kỳ một."),test("1000000 1000000 1000000 1000000","0 0 0","Tất cả cực đại."),test("8 1000000 7 999999","6 3 9","Mũ lớn và chu kỳ bốn.")]
};
const lessons={DS027,CK048};if(typeof module!=="undefined"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS||(root.GMDT_LESSONS={}),lessons);
})(typeof window!=="undefined"?window:globalThis);
