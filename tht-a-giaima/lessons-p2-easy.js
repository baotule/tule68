/* GIẢI MÃ ĐỀ THI Bảng A, trang 2: mô phỏng SH001, CS002, DS001.
   SVG thuần: trạng thái chỉ cập nhật theo dòng Python tương ứng. */
(function(root){
"use strict";
const P={ink:"#173b54",muted:"#496a80",blue:"#3167bd",teal:"#127c72",gold:"#ad651e",red:"#a83b4a",green:"#167357"};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"})[c]);
const t=(x,y,v,size=16,color=P.ink,anchor="start",weight=700)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${esc(v)}</text>`;
const r=(x,y,w,h,fill,stroke="none",rx=12)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;
const l=(x1,y1,x2,y2,c,width=1.5,dash="")=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${width}" stroke-linecap="round" ${dash?'stroke-dasharray="'+dash+'"':""}/>`;
const mark=(d,stroke,width=2.5)=>`<path d="${d}" class="cross-highlight" data-draw="true" pathLength="1" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
const f=(line,title,detail,vars,svg)=>({line,title,detail,vars:{...vars},svg});
const test=(input,output,why)=>({input,output,why});
const shell=(header,sub,accent)=>r(1,1,638,318,"#eef6fb","#bdd6e6",24)+r(24,18,7,30,accent,"none",4)+t(44,39,header,19,accent)+t(44,57,sub,12,P.muted);
const chip=(x,y,w,title,value,accent)=>r(x,y,w,48,"#fff","#c6dce7",10)+t(x+10,y+15,title,12,P.muted)+t(x+10,y+36,value,String(value).length>12?15:String(value).length>9?17:20,accent);
const footer=(s,accent=P.teal)=>r(24,276,592,28,"#fff","#c7dce8",9)+t(320,294,s,12,accent,"middle");
function intToken(s,min,max,label){if(!/^\d+$/.test(s))throw Error(label+" phải là số nguyên.");const n=Number(s);if(!Number.isSafeInteger(n)||n<min||n>max)throw Error(label+" phải từ "+min+" đến "+max+".");return n;}
function lines(raw,n){if(typeof raw!=="string")throw Error("Dữ liệu phải là văn bản.");let a=raw.trim().split(/\r\n?|\n/).map(s=>s.trim());if(a.length!==n)throw Error("Cần đúng "+n+" dòng dữ liệu.");return a;}
function range(n,min,max,label){if(!Number.isSafeInteger(n)||n<min||n>max)throw Error(label+" không hợp lệ.");return n;}
function fruit(kind,x,y,scale=1){
 const mango='<path d="M1 0 C-17 -12 -27 4 -19 19 C-13 35 8 36 20 18 C29 4 11 -5 1 0Z" fill="#f5b649" stroke="#b98726" stroke-width="1.5"/><path d="M-2 0 Q-3 -12 10 -17 Q19 -14 13 -7 Q8 -1 -2 0Z" fill="#2e996d"/><path d="M-13 7 Q-17 17 -7 24" fill="none" stroke="#ffe297" stroke-width="3" stroke-linecap="round"/>';
 const guava='<circle cy="14" r="22" fill="#92be80" stroke="#5d9668" stroke-width="1.5"/><circle cy="14" r="15" fill="#f6d3d1" stroke="#fff2db" stroke-width="2"/><g fill="#f4e7bb"><circle cx="-7" cy="11" r="2"/><circle cx="4" cy="7" r="2"/><circle cx="7" cy="17" r="2"/><circle cx="-3" cy="20" r="2"/></g><path d="M0 -8 Q1 -15 14 -17 Q11 -8 0 -8Z" fill="#32855e"/>';
 const plum='<ellipse cx="-11" cy="14" rx="15" ry="20" fill="#9164b1" stroke="#674f96" stroke-width="1.4"/><ellipse cx="10" cy="14" rx="15" ry="20" fill="#a781c4" stroke="#76559d" stroke-width="1.4"/><path d="M0 -7 Q5 -18 18 -15 Q14 -5 1 -7Z" fill="#40936c"/><path d="M-18 8 Q-16 0 -8 1 M5 6 Q9 -1 16 4" stroke="#d8c1e9" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
 return `<g transform="translate(${x} ${y}) scale(${scale})">${[mango,guava,plum][kind]}</g>`;
}
function giftScene(data,{mode="input",a=null,b=null,du=null,prev=null,u=null,tui=null,xoai=null,oi=null,man=null,step=0}={}){
 const [A,B,C]=data,colors=[P.gold,P.teal,"#7445a5"],names=["XOÀI","ỔI","MẬN"];
 let s=shell("CHIA TÚI QUÀ · ƯỚC CHUNG LỚN NHẤT", "Ba loại trái cây · mọi túi giống nhau · không dư",P.teal);
 [A,B,C].forEach((v,i)=>{
   const x=24+i*201;s+=r(x,70,190,65,["#fff1d2","#e3f6e7","#f1e8fb"][i],"#b7d3dc",13)+fruit(i,x+32,92,.62)+t(x+65,89,names[i],12,colors[i])+t(x+65,118,v,25,colors[i]);
 });
 if(mode==="input"){
   s+=r(24,146,592,119,"#fff","#c5dce6",16)+t(320,175,"Mỗi túi có cùng số quả từng loại",18,P.ink,"middle");
   for(let i=0;i<3;i++){let x=130+i*190;s+=r(x-47,194,94,55,"#f5e2cb","#c5a57b",9)+l(x-23,193,x-15,184,"#8c6745",3)+l(x+23,193,x+15,184,"#8c6745",3)+t(x,226,"?",25,P.muted,"middle");}
   s+=footer("Tìm một số lớn nhất chia hết cả A, B và C.");
 }else if(mode==="euclid"){
   s+=r(24,146,592,119,"#fff","#c5dce6",16)+t(40,165,"PHÉP CHIA LẤY DƯ "+(step===1?"· LẦN 1 (A, B)":"· LẦN 2 (U, C)"),12,P.teal);
   const vals=prev||[a,b],cur=prev?[a,b]:null;
   const k=[["Số bị chia",vals[0]],["Số chia",vals[1]],["Số dư",du===null?"—":du]];
   k.forEach(([title,val],i)=>s+=chip(40+195*i,174,171,title,val,i===2?P.gold:P.blue));
   if(du!==null&&!prev)s+=mark("M 213 198 H 231 M 408 198 H 426",P.gold,3);
   if(cur)s+=t(320,247,"Đổi (a, b) = ("+cur[0]+", "+cur[1]+")",16,P.teal,"middle");
   else if(b===0)s+=t(320,247,"Số chia đã bằng 0",16,P.teal,"middle");
   else s+=t(320,247,du!==null?vals[0]+" = "+vals[1]+" × "+Math.floor(vals[0]/vals[1])+" + "+du:"Chuẩn bị phép chia, chưa lấy dư",15,P.ink,"middle");
   s+=footer(u!==null?"U = "+u+" · tiếp tục với loại thứ ba.":b===0?"Dừng vòng lặp khi số chia bằng 0.":"Giữ số chia và số dư cho lượt tiếp theo.");
 }else{
   s+=r(24,146,592,119,"#fff","#c5dce6",16);
   s+=r(41,181,118,63,"#f4e1c6","#c2a27c",12)+l(73,179,84,166,"#8d6748",5)+l(127,179,116,166,"#8d6748",5)+t(100,205,"× "+tui,String(tui).length>=6?15:21,P.ink,"middle")+t(100,229,"túi giống nhau",11,P.muted,"middle");
   [xoai,oi,man].forEach((v,i)=>{let x=178+i*139;s+=r(x,171,127,77,["#fff3db","#e5f5e8","#f3eafa"][i],"#c9dce1",9)+fruit(i,x+28,196,.46)+t(x+54,190,names[i],10,colors[i])+t(x+54,221,v===null?"—":v,String(v).length>5?15:21,colors[i]);if(v!==null)s+=t(x+63,239,"quả / túi",10,P.muted,"middle")});
   s+=footer("Mẫu một túi: số quả được ghi trên nhãn, không vẽ theo tỉ lệ.");
 }
 return s;
}
const SH001={
 metric:{key:"r",label:"Số dư"},
 hook:"Chia đều tất cả trái cây mà không bỏ dư: tìm số túi lớn nhất có thể.",
 concept:[{title:"Túi phải giống hệt",text:"Nếu có t túi, cả A, B, C đều phải chia hết cho t. Số túi là một ước chung của ba số."},{title:"Tìm ước chung lớn nhất",text:"Tìm U của A và B trước, rồi tìm ước chung lớn nhất của U và C. Dùng phép chia lấy dư, không phải thử từng số đến một triệu."},{title:"Vì sao phép lấy dư đúng?",text:"Nếu d chia hết a và b thì d cũng chia hết phần dư của a chia b; ngược lại d chia hết b và phần dư thì cũng chia hết a. Hai cặp có cùng ước chung."}],
 strategy:[{title:"Giảm cặp số",text:"Lấy số dư r rồi dùng cặp (b, r). Lặp khi số chia b khác 0.",formula:"r = a % b; a, b = b, r"},{title:"Tìm số túi nhiều nhất",text:"Khi b bằng 0, ước chung lớn nhất là a. Tìm U cho A, B rồi lặp lại với U, C.",formula:"U = UCLN(A, B); tui = UCLN(U, C)"},{title:"Chia đều",text:"Chia nguyên số quả từng loại cho số túi lớn nhất; in đúng thứ tự.",formula:"A // tui, B // tui, C // tui"}],
 python:"A = int(input())\nB = int(input())\nC = int(input())\na, b = A, B\nwhile b != 0:\n    r = a % b\n    a, b = b, r\nU = a\na, b = U, C\nwhile b != 0:\n    r = a % b\n    a, b = b, r\ntui = a\nxoai = A // tui\noi = B // tui\nman = C // tui\nprint(tui, xoai, oi, man)",
 parse(raw){return lines(raw,3).map((v,i)=>intToken(v,1,1000000,["A","B","C"][i]));},
 trace(data){
  if(!Array.isArray(data)||data.length!==3)throw Error("Cần A, B, C.");data.forEach((v,i)=>range(v,1,1000000,["A","B","C"][i]));
  const [A,B,C]=data,frames=[],svg=s=>giftScene(data,s);let a=A,b=B,U=null,du=null;
  frames.push(f(3,"Nhập ba loại trái cây",`Đọc A = ${A}, B = ${B}, C = ${C}. Mỗi loại phải chia hết cho số túi.`,{A,B,C},svg({mode:"input"})));
  frames.push(f(4,"Tìm ước chung của A và B","Bắt đầu bằng cặp (a, b) = ("+a+", "+b+").",{a,b},svg({mode:"euclid",a,b,step:1})));
  while(b!==0){
   du=a%b;frames.push(f(6,"Lấy dư",`${a} chia ${b} được dư ${du}. Hai cặp (a, b) và (b, r) có cùng các ước chung.`,{a,b,r:du},svg({mode:"euclid",a,b,du,step:1})));
   const prev=[a,b];[a,b]=[b,du];frames.push(f(7,"Đổi cặp",`Đổi (a, b) thành (${a}, ${b})`+(b===0?". Số chia 0 nên dừng.":" để tiếp tục."),{a,b,r:du},svg({mode:"euclid",a,b,du,prev,step:1})));
  }
  U=a;frames.push(f(8,"Giữ kết quả của A và B","Số U = "+U+" là ước chung lớn nhất của A và B; chưa xét C.",{U,a,b},svg({mode:"euclid",a,b,u:U,step:1})));
  [a,b]=[U,C];frames.push(f(9,"Xét thêm C","Bắt đầu cặp thứ hai (U, C) = ("+a+", "+b+").",{U,a,b},svg({mode:"euclid",a,b,u:U,step:2})));
  while(b!==0){
   du=a%b;frames.push(f(11,"Lấy dư với loại thứ ba",`${a} % ${b} = ${du}.`,{U,a,b,r:du},svg({mode:"euclid",a,b,du,step:2})));
   const prev=[a,b];[a,b]=[b,du];frames.push(f(12,"Đổi cặp lần nữa",`Đổi (a, b) thành (${a}, ${b})`+(b===0?". Dừng.":" để tiếp tục."),{U,a,b,r:du},svg({mode:"euclid",a,b,du,prev,step:2})));
  }
  const tui=a,xoai=A/tui,oi=B/tui,man=C/tui,out=[tui,xoai,oi,man].join(" ");
  frames.push(f(13,"Số túi lớn nhất",`Số túi nhiều nhất là ${tui}. Đây là ước chung lớn nhất của cả ba số.`,{tui},svg({mode:"bag",tui})));
  frames.push(f(14,"Chia xoài",`${A} // ${tui} = ${xoai} quả xoài mỗi túi.`,{tui,xoai},svg({mode:"bag",tui,xoai})));
  frames.push(f(15,"Chia ổi",`${B} // ${tui} = ${oi} quả ổi mỗi túi.`,{tui,xoai,oi},svg({mode:"bag",tui,xoai,oi})));
  frames.push(f(16,"Chia mận",`${C} // ${tui} = ${man} quả mận mỗi túi.`,{tui,xoai,oi,man},svg({mode:"bag",tui,xoai,oi,man})));
  frames.push(f(17,"In kết quả","In số túi, xoài, ổi, mận: "+out+".",{tui,xoai,oi,man,output:out},svg({mode:"bag",tui,xoai,oi,man})));
  return {output:out,frames};
 },
 quiz:[{prompt:"12 chia 18 dư bao nhiêu?",answer:"12",why:"12 nhỏ hơn 18 nên thương 0 và dư 12. Tiếp tục với cặp (18, 12)."},
 {prompt:"Ước chung lớn nhất của 12 và 18 bằng bao nhiêu?",answer:"6",why:"18 % 12 = 6, 12 % 6 = 0. Vậy U = 6."},
 {prompt:"Từ U = 6 và C = 24, ghi bốn số kết quả của ví dụ 1.",answer:"6 2 3 4",why:"6 chia hết cả 12, 18, 24 và là UCLN của cả ba. Mỗi túi có 2 xoài, 3 ổi, 4 mận."}],
 mistake:{wrong:"tui = min(A, B, C)\nprint(tui, A // tui, B // tui, C // tui)",why:"Số nhỏ nhất chưa chắc là ước của hai số lớn hơn. Với 12, 18, 24, chia thành 12 túi để lại 6 quả ổi; vi phạm không dư.",input:"12\n18\n24",wrongOutput:"12 1 1 2"},
 challenge:{input:"18\n30\n42",output:"6 3 5 7",why:"UCLN của 18 và 30 bằng 6; 42 chia hết cho 6. Mỗi túi có 3, 5, 7 quả."},
 tests:[test("12\n18\n24","6 2 3 4","Ví dụ 1."),test("15\n25\n30","5 3 5 6","Ví dụ 2."),test("1\n1\n1","1 1 1 1","Biên nhỏ nhất."),test("6\n10\n15","1 6 10 15","Mỗi cặp có thể chung ước nhưng ba số chỉ chung 1."),test("8\n8\n8","8 1 1 1","Cả ba bằng nhau."),test("9\n6\n3","3 3 2 1","Các số giảm dần."),test("1000000\n1000000\n1000000","1000000 1 1 1","Biên lớn nhất."),test("1000000\n999999\n999998","1 1000000 999999 999998","Cặp liên tiếp nguyên tố cùng nhau."),test("832040\n514229\n317811","1 832040 514229 317811","Nhiều lượt Euclid (Fibonacci)."),test("25\n100\n75","25 1 4 3","Số nhỏ nhất thực sự là UCLN.")]
};
function digitScene(s,{i=-1,a=null,b=null,diff=null,checked=[],hop=null,output=null}={}){
 let q=shell("SỐ BẬC THANG · KIỂM TRA TỪNG CẶP","Mỗi bước đi lên hoặc xuống đúng 1 đơn vị",P.blue);
 q+=chip(24,70,210,"MÃ SỐ",s,P.blue)+chip(245,70,175,"HIỆU TUYỆT ĐỐI",diff===null?"—":diff,diff===null?P.muted:diff===1?P.teal:P.red)+chip(431,70,185,"CỜ HỢP LỆ",hop===null?"—":hop?"Đúng":"Sai",hop===false?P.red:P.teal);
 q+=r(24,128,592,137,"#fff","#c6dce7",15);
 const digits=s.split("").map(Number),n=digits.length,dx=Math.min(86,510/(n-1)),x0=320-(n-1)*dx/2,py=d=>233-9.8*d;
 for(const d of [0,3,6,9])q+=l(35,py(d),605,py(d),"#e0ebf0",1,"4 6")+t(43,py(d)-2,d,9,P.muted);
 digits.forEach((d,j)=>{const x=x0+j*dx,y=py(d),active=i===j||i+1===j&&i>=0;
   if(j){let prev=checked[j-1],current=i===j-1&&diff!==null;const c=prev===true?P.teal:prev===false?P.red:current?P.gold:"#b8cada";
      q+=current?mark(`M ${x-dx} ${py(digits[j-1])} L ${x} ${y}`,c,3):l(x-dx,py(digits[j-1]),x,y,c,3,prev===undefined?"5 4":"");
   }
 });
 digits.forEach((d,j)=>{const x=x0+j*dx,y=py(d),active=i>=0&&(j===i||j===i+1);
   q+=r(x-20,y-16,40,33,active?"#cfe4fa":"#edf4f7",active?P.blue:"#b7cfdd",9)+t(x,y+7,d,21,P.ink,"middle");
   q+=t(x,258,"#"+(j+1),10,P.muted,"middle");
 });
 let m=output?"Kết luận: "+output+(output==="YES"?" · tất cả các bước đúng 1.":" · có một bước không đúng 1."):diff!==null?`|${a} − ${b}| = ${diff}`+(checked[i]===undefined?" · chưa xét điều kiện.":diff===1?" · cặp hợp lệ.":" · cặp không hợp lệ."):i>=0?"Đang đọc cặp chữ số ở vị trí "+(i+1)+" và "+(i+2)+".":"Đường nét đứt: các cặp chưa kiểm tra.";
 return q+footer(m,hop===false?P.red:P.blue);
}
const CS002={
 metric:{key:"hieu",label:"Độ chênh"},
 hook:"Một mã số như bậc thang chỉ được đi lên hoặc xuống đúng một đơn vị giữa hai chữ số kề nhau.",
 concept:[{title:"Cặp đứng cạnh",text:"Ví dụ 3454 có ba cặp: 3–4, 4–5 và 5–4. Không so các chữ số không đứng cạnh nhau."},{title:"Độ chênh lệch",text:"Dùng hiệu tuyệt đối, vì bước có thể lên hoặc xuống. 3→4 và 5→4 đều có độ chênh 1."},{title:"Chỉ một cặp sai là đủ",text:"Tất cả cặp phải đúng. Nếu một độ chênh khác 1, kết luận NO và dừng, không cần xem tiếp."}],
 strategy:[{title:"Tách chữ số",text:"Chuyển số thành xâu để đọc từng chữ số theo đúng thứ tự.",formula:"n = str(int(input()))"},{title:"Tính chênh lệch",text:"Duyệt i từ 0 đến len(n)−2, xét hai chữ số liền kề.",formula:"hieu = abs(int(n[i]) - int(n[i+1]))"},{title:"Cờ hợp lệ",text:"Mặc định đúng. Nếu một cặp sai, đặt cờ False rồi dừng. Sau cùng in YES hoặc NO.",formula:"if hieu != 1: hop_le = False; break"}],
 python:"n = str(int(input()))\nhop_le = True\nfor i in range(len(n)-1):\n    a = int(n[i])\n    b = int(n[i+1])\n    hieu = abs(a - b)\n    if hieu != 1:\n        hop_le = False\n        break\nprint('YES' if hop_le else 'NO')",
 parse(raw){return String(intToken(lines(raw,1)[0],10,1000000,"N"));},
 trace(s){
  if(typeof s!=="string"||String(range(Number(s),10,1000000,"N"))!==s)throw Error("N phải có ít nhất hai chữ số.");
  const frames=[],checked=[];let hop_le=null,a=null,b=null,hieu=null,i=-1;
  const add=(line,title,detail,vars,extra={})=>frames.push(f(line,title,detail,vars,digitScene(s,{i,a,b,diff:hieu,checked:[...checked],hop:hop_le,...extra})));
  add(1,"Đọc mã số",`Mã ${s} có ${s.length} chữ số; cần kiểm tra ${s.length-1} cặp liền kề.`,{n:s});
  hop_le=true;add(2,"Đặt cờ ban đầu","Khởi tạo hợp lệ là True; chưa có cặp nào bị phát hiện sai.",{hop_le});
  for(i=0;i<s.length-1;i++){
   a=Number(s[i]);b=null;hieu=null;add(4,"Đọc chữ số đầu",`Chữ số tại vị trí ${i+1} là ${a}.`,{i,a});
   b=Number(s[i+1]);add(5,"Đọc chữ số cạnh bên",`Chữ số ngay cạnh ở vị trí ${i+2} là ${b}.`,{i,a,b});
   hieu=Math.abs(a-b);add(6,"Tính độ chênh",`|${a} − ${b}| = ${hieu}.`,{i,a,b,hieu});
   checked[i]=hieu===1;
   add(7,"Kiểm tra điều kiện",hieu===1?"Độ chênh bằng 1: chuyển sang cặp kế tiếp.":"Độ chênh khác 1: cần đặt cờ sai.",{i,a,b,hieu,hop_le});
   if(hieu!==1){hop_le=false;add(8,"Đặt cờ sai","Một cặp không đạt nên cả mã số không hợp lệ.",{i,a,b,hieu,hop_le});add(9,"Dừng vòng lặp","Không cần kiểm tra các cặp còn lại.",{i,a,b,hieu,hop_le});break;}
  }
  const out=hop_le?"YES":"NO";add(10,"In kết quả","In "+out+".",{hop_le,output:out},{i:-1,diff:null,output:out});
  return {output:out,frames};
 },
 quiz:[{prompt:"Trong ví dụ 3454, có bao nhiêu cặp chữ số liền kề?",answer:"3",why:"Mỗi chữ số (trừ chữ số cuối) tạo một cặp với chữ số kế tiếp."},
 {prompt:"Độ chênh giữa 5 và 4 bằng bao nhiêu?",answer:"1",why:"|5 − 4| = 1. Đi xuống một bậc vẫn hợp lệ."},
 {prompt:"3454 có phải số bậc thang không? Gõ YES hoặc NO.",answer:"YES",why:"Cả ba cặp 3–4, 4–5, 5–4 đều chênh tuyệt đối bằng 1."}],
 mistake:{wrong:"hieu = b - a\nif hieu != 1:\n    hop_le = False",why:"Chỉ chấp nhận bước tăng. Mã 21 đi xuống đúng một bậc, vẫn là bậc thang.",input:"21",wrongOutput:"NO"},
 challenge:{input:"987878",output:"YES",why:"Mọi bước 9→8→7→8→7→8 đều có độ chênh tuyệt đối đúng 1."},
 tests:[test("3454","YES","Ví dụ 1."),test("3543","NO","Ví dụ 2."),test("10","YES","Biên nhỏ nhất, bước giảm."),test("11","NO","Hai chữ số bằng nhau."),test("12","YES","Bước tăng."),test("21","YES","Bước giảm."),test("121212","YES","Lên xuống xen kẽ."),test("123568","NO","Cặp giữa chênh 2."),test("999999","NO","Các chữ số bằng nhau."),test("1000000","NO","Biên lớn, có cặp 0–0.")]
};
function pebble(x,y,radius=4,i=0){return `<ellipse cx="${x}" cy="${y}" rx="${radius}" ry="${radius*.79}" fill="${["#85a9ba","#92bfb7","#beaa91","#b5a5c0"][i%4]}" stroke="#698c9e" stroke-width=".6"/>`;}
function stoneScene(n,{stage=0,tong_cap=null,gap_doi=null,so_soi=null}={}){
 let s=shell("XẾP SỎI BẬC THANG · TỔNG CÁC SỐ LIÊN TIẾP","Hàng sau lấy hàng trước và thêm số viên tăng dần",P.teal);
 s+=chip(24,70,180,"HÀNG CẦN TÌM",n,P.blue)+chip(215,70,180,"TỔNG MỘT CẶP",tong_cap===null?"—":tong_cap,P.teal)+chip(406,70,210,"SỐ SỎI HÀNG N",so_soi===null?"—":so_soi,P.gold);
 s+=r(24,128,592,137,"#fff","#c6dce7",15);
 if(stage===0){
   let rows=n<=5?Array.from({length:n},(_,i)=>i+1):[1,2,3,4];
   rows.forEach((i,j)=>{const value=i*(i+3)/2,y=153+j*26;
     s+=t(45,y+4,"Hàng "+i,12,P.muted)+t(118,y+4,value,13,P.teal);
     for(let k=0;k<value;k++)s+=pebble(172+k*12,y,5,k+j);
   });
   if(n>5)s+=r(403,140,194,106,"#e6f1f6","#c7dce7",8)+t(500,167,"… đến hàng "+n,12,P.blue,"middle")+t(500,195,"Còn "+(n-4)+" hàng",16,P.ink,"middle")+t(500,222,"Chưa tính hàng cuối",11,P.muted,"middle");
 }else{
   const idx=n<=5?Array.from({length:n},(_,i)=>i+1):[1,2,null,n-1,n],dx=Math.min(112,540/idx.length),start=320-(idx.length-1)*dx/2;
   s+=t(42,145,"Xuôi",11,P.muted)+t(42,189,"Ngược",11,P.muted);
   idx.forEach((i,j)=>{
    const x=start+j*dx;
    if(i===null){s+=t(x,161,"…",22,P.muted,"middle")+t(x,205,"…",22,P.muted,"middle")+t(x,244,(n-4)+" cặp",11,P.muted,"middle");return}
    const a=i+1,b=n+2-i;
    s+=r(x-42,148,84,27,"#e0eff8","#bbd6e6",8)+t(x,167,a,String(a).length>5?13:18,P.blue,"middle");
    s+=r(x-42,192,84,27,"#e6f5ef","#b9d8cc",8)+t(x,211,b,String(b).length>5?13:18,P.teal,"middle");
    s+=mark(`M ${x} 178 V 189`,P.gold,2);
    s+=t(x,243,tong_cap,String(tong_cap).length>5?13:18,P.gold,"middle");
   });
   if(stage===2&&gap_doi!==null)s+=t(320,260,`${n} × ${tong_cap} = ${gap_doi}`,12,P.ink,"middle");
   if(stage>=3)s+=t(320,260,`Tổng hai dãy ÷ 2 = ${so_soi}`,12,P.ink,"middle");
 }
 const foot=stage===0?"Mẫu từng hàng đầu, mỗi chấm là một viên sỏi.":stage===1?"Ghép dãy xuôi và ngược: mỗi cặp có tổng N + 3.":stage===2?"Có N cặp bằng nhau. Đây là tổng của hai bản sao.":"Chia đôi để trở lại đúng một dãy từ 2 đến N + 1.";
 return s+footer(foot,P.teal);
}
const DS001={
 metric:{key:"so_soi",label:"Số sỏi"},
 hook:"Đếm sỏi của hàng thứ N bằng cách ghép hai bản sao của dãy tăng, không cần xếp từng viên.",
 concept:[{title:"Nhìn phần tăng thêm",text:"Hàng 1 có 2 viên. Hàng 2 thêm 3, hàng 3 thêm 4, hàng 4 thêm 5. Hàng N gồm tổng 2 + 3 + … + (N+1)."},
 {title:"Một dãy xuôi, một dãy ngược",text:"Xếp 2, 3, …, N+1 ở trên và N+1, N, …, 2 ở dưới. Mỗi cặp có tổng N+3, có đúng N cặp."},
 {title:"Chia đôi",text:"Tổng N cặp là hai lần số sỏi hàng N. Chia cho 2 để trở về số sỏi cần tìm."}],
 strategy:[{title:"Tính tổng một cặp",text:"Số đầu của phần cộng là 2 và số cuối là N+1. Cộng lại được N+3.",formula:"tong_cap = N + 3"},
 {title:"Tính gấp đôi",text:"Có N cặp bằng nhau sau khi ghép dãy xuôi và dãy ngược.",formula:"gap_doi = N * tong_cap"},
 {title:"Chia hai",text:"Vì gấp đôi số sỏi, dùng phép chia nguyên cho 2. Tích N×(N+3) luôn chẵn.",formula:"so_soi = gap_doi // 2"}],
 python:"n = int(input())\ntong_cap = n + 3\ngap_doi = n * tong_cap\nso_soi = gap_doi // 2\nprint(so_soi)",
 parse(raw){return intToken(lines(raw,1)[0],1,1000000,"N");},
 trace(n){
  range(n,1,1000000,"N");const frames=[],tong_cap=n+3,gap_doi=n*tong_cap,so_soi=gap_doi/2,out=String(so_soi);
  frames.push(f(1,"Đọc hàng cần tìm",`Cần số sỏi ở hàng ${n}. Hàng N là tổng của N số từ 2 đến N+1.`,{n},stoneScene(n)));
  frames.push(f(2,"Ghép hai dãy",`Cặp đầu 2 + ${n+1} = ${tong_cap}; các cặp tiếp theo đều bằng ${tong_cap}.`,{n,tong_cap},stoneScene(n,{stage:1,tong_cap})));
  frames.push(f(3,"Đếm tổng của hai bản sao",`Có ${n} cặp bằng nhau: ${n} × ${tong_cap} = ${gap_doi}.`,{n,tong_cap,gap_doi},stoneScene(n,{stage:2,tong_cap,gap_doi})));
  frames.push(f(4,"Lấy một bản sao",`${gap_doi} // 2 = ${so_soi}. Đây là số sỏi của hàng cần tìm.`,{n,tong_cap,gap_doi,so_soi},stoneScene(n,{stage:3,tong_cap,gap_doi,so_soi})));
  frames.push(f(5,"In kết quả","In "+out+".",{n,tong_cap,gap_doi,so_soi,output:out},stoneScene(n,{stage:3,tong_cap,gap_doi,so_soi})));
  return {output:out,frames};
 },
 quiz:[{prompt:"Ví dụ N = 4: số cuối trong tổng 2 + 3 + … bằng bao nhiêu?",answer:"5",why:"Số hạng cuối của phần tăng thêm là N+1 = 5."},
 {prompt:"Ghép 2 + 5, mỗi cặp được tổng bao nhiêu?",answer:"7",why:"2+5 = 7; 3+4, 4+3 và 5+2 đều có tổng 7."},
 {prompt:"Có 4 cặp, tổng hai bản sao là 28. Một bản sao có bao nhiêu sỏi?",answer:"14",why:"28 // 2 = 14; đúng số sỏi hàng thứ 4."}],
 mistake:{wrong:"print(n * (n + 1) // 2)",why:"Đây là tổng 1 + 2 + … + N, không phải tổng từ 2 đến N+1. Với N = 4, công thức sai cho 10 thay vì 14.",input:"4",wrongOutput:"10"},
 challenge:{input:"8",output:"44",why:"N=8, mỗi cặp xuôi/ngược bằng 11, có 8 cặp. 8×11//2 = 44."},
 tests:[test("4","14","Ví dụ 1."),test("6","27","Ví dụ 2."),test("1","2","Hàng đầu tiên."),test("2","5","Thêm 3."),test("3","9","Thêm 4."),test("5","20","Thêm 6."),test("8","44","Hàng 8."),test("10","65","Hàng 10."),test("1000","501500","Giới hạn phụ."),test("1000000","500001500000","Biên tối đa; số nguyên lớn.")]
};
const lessons={SH001,CS002,DS001};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
