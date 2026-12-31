/* Trang 9: DS012, CK012, MP011. Trạng thái SVG khớp dòng Python,
   gộp các mốc lớn một cách minh bạch, không dựng vật thể giả. */
(function(root){
"use strict";
const P={ink:"#173b54",muted:"#46697d",blue:"#2d66bb",teal:"#14796a",gold:"#a76725",red:"#ad4050",purple:"#77519d"};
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
function lines(raw,n){const a=stripTerm(raw).split(/\r\n?|\n/);if(a.length!==n)throw Error("Cần đúng "+n+" dòng dữ liệu.");return a.map(s=>s.trim());}
function tokens(s,n){const a=s.trim().split(/\s+/);if(a.length!==n)throw Error("Cần đúng "+n+" số trên dòng.");return a;}
function cube(x,y,side,edge=56,grid=false){
 // Isometric exterior only. Interior is solid; visible faces do not count whole cube.
 const w=edge,h=edge,d=edge*.41;
 const top=`M ${x} ${y} L ${x+d} ${y-d} H ${x+w+d} L ${x+w} ${y} Z`;
 const face=`M ${x} ${y} H ${x+w} V ${y+h} H ${x} Z`;
 const right=`M ${x+w} ${y} L ${x+w+d} ${y-d} V ${y+h-d} L ${x+w} ${y+h} Z`;
 let z=`<g data-side="${side}" data-solid-cubes="${side**3}"><path d="${top}" fill="#b7dcf2" stroke="#729ebd"/><path d="${right}" fill="#6ba4ca" stroke="#729ebd"/><path d="${face}" fill="#91c2e4" stroke="#729ebd"/>`;
 if(grid&&side<=6)for(let i=1;i<side;i++){
  const a=i/side;z+=l(x+a*w,y,x+a*w,y+h,"#d9eff9",1)+l(x,y+a*h,x+w,y+a*h,"#d9eff9",1);
  z+=l(x+a*w,y,x+d+a*w,y-d,"#e7f4fa",.9)+l(x+a*d,y-a*d,x+w+a*d,y-a*d,"#e7f4fa",.9);
  z+=l(x+w+a*d,y-a*d,x+w+a*d,y+h-a*d,"#d5eaf6",.9)+l(x+w,y+a*h,x+w+d,y+a*h-d,"#d5eaf6",.9);
 }
 return z+"</g>";
}
function cubesScene(n,{k=null,khoi=null,tong=null,done=0,skipped=0,output=null}={}){
 let q=shell("DÃY KHỐI LẬP PHƯƠNG · CẠNH 1 ĐẾN N","Các khối đặc đặt cạnh nhau; không phải tháp rỗng hoặc diện tích mặt",P.blue);
 q+=chip(24,70,180,"KHỐI CẦN XẾP",n,P.blue)+chip(215,70,180,"GẠCH KHỐI ĐANG XÉT",khoi===null?"—":khoi,P.gold)+chip(406,70,210,"TỔNG GẠCH",tong===null?"—":tong,P.teal);
 q+=r(24,129,300,137,"#fff","#c7dce5",14)+r(334,129,282,137,"#fff","#c7dce5",14);
 q+=t(36,149,"CÁC KHỐI ĐÃ CỘNG",12,P.muted);
 let shown=done<=4?Array.from({length:done},(_,i)=>i+1):[1,2,done-1,done];
 if(done===0)q+=t(174,204,"Chưa cộng khối nào",15,P.muted,"middle");
 else shown.forEach((j,i)=>{const y=156+i*24;q+=cube(39,y+7,j,12+Math.min(i,3)*2,false)+t(80,y+12,"Cạnh "+j,12,P.muted)+t(309,y+12,j**3,16,P.gold,"end");});
 if(done>4)q+=t(174,260,"Gộp "+(done-4)+" khối ở giữa",11,P.muted,"middle");
 q+=t(346,149,k===null?"KHỐI ĐANG XÉT":k>n?"ĐÃ VƯỢT N":"KHỐI CẠNH "+k,12,P.muted);
 if(k!==null&&k<=n){
   q+=cube(372,191,k,60,true)+t(464,188,k+" × "+k+" × "+k,13,P.blue)+t(464,213,khoi===null?"Chờ tính":khoi,String(khoi).length>7?17:23,P.gold)+t(464,232,"viên gạch",10,P.muted);
   q+=t(475,258,k<=6?"Mặt ngoài minh họa; khối đặc.":"Khối gộp, không theo tỷ lệ.",10,P.muted,"middle");
   if(khoi!==null)q+=mark("M 372 191 H 432 V 251 H 372 Z",P.teal,2);
 }else q+=t(475,207,k!==null?"Đã cộng đủ N khối.":"Chưa chọn khối.",15,P.muted,"middle");
 const note=output!==null?"Đã cộng đủ "+n+" khối · tổng "+output+" viên.":skipped>0?"Đã cộng đầy đủ "+skipped+" khối ở giữa; gộp cảnh.":khoi!==null?"Cạnh "+k+" · số gạch = "+khoi+".":"Mỗi khối lập phương đặc có cạnh k và k³ viên gạch.";
 return q+footer(note,P.blue);
}
const DS012={
 metric:{key:"tong",label:"Tổng viên gạch"},
 hook:"Khối đặc cạnh k gồm k lớp, mỗi lớp k×k viên gạch. Cộng đủ từ cạnh 1 đến N.",
 concept:[{title:"Khối lập phương đặc",text:"Khối cạnh k có k hàng, k cột và k lớp viên gạch, nên chứa k×k×k viên. Không chỉ đếm các mặt ngoài."},{title:"Cộng từng khối",text:"Dãy gồm các khối tách biệt đặt cạnh nhau, không phải xếp chồng hay chia sẻ viên gạch. Tổng gồm 1³+2³+…+N³."},{title:"Điều kiện vòng lặp",text:"Bắt đầu k=1, tính khối k rồi tăng k. Lặp khi k≤N để không bỏ khối cạnh N."}],
 strategy:[{title:"Khởi tạo",text:"Đọc N, đặt tổng bằng 0 và k=1.",formula:"tong = 0; k = 1"},{title:"Tính và cộng",text:"Mỗi lượt lấy k×k×k, cộng vào tổng rồi tăng k để chuyển sang khối tiếp theo.",formula:"khoi = k * k * k; tong += khoi; k += 1"},{title:"In tổng",text:"Khi k>N, đã tính đủ tất cả N khối. In tổng gạch cần chuẩn bị.",formula:"print(tong)"}],
 python:"n = int(input())\ntong = 0\nk = 1\nwhile k <= n:\n    khoi = k * k * k\n    tong += khoi\n    k += 1\nprint(tong)",
 parse(raw){return int(lines(raw,1)[0],1,1000,"N");},
 trace(n){
  range(n,1,1000,"N");const frames=[];let k=null,khoi=null,tong=null,done=0;
  const add=(line,title,detail,vars,extra={})=>frames.push(f(line,title,detail,vars,cubesScene(n,{k,khoi,tong,done,...extra})));
  add(1,"Đọc N","Cần "+n+" khối lập phương.",{n});tong=0;add(2,"Khởi tạo tổng","Chưa có gạch nào trong tổng.",{n,tong});k=1;add(3,"Bắt đầu cạnh 1","Khối thứ nhất có cạnh 1.",{n,tong,k});
  let last=0;
  while(k<=n){
   khoi=k*k*k;const show=n<=10||k<=4||k>=n-2,skipped=show?k-last-1:0;
   if(show){add(5,"Tính khối cạnh "+k,(skipped>0?"Đã cộng đủ "+skipped+" khối giữa (gộp cảnh). ":"")+`${k} × ${k} × ${k} = ${khoi} viên.`,{n,tong,k,khoi},{skipped});last=k;}
   const before=tong;tong+=khoi;done=k;if(show)add(6,"Cộng vào tổng",`${before} + ${khoi} = ${tong}.`,{n,tong,k,khoi});
   k++;if(show)add(7,"Tăng cạnh","Chuyển k thành "+k+(k>n?"; đã vượt N.":" để xét khối tiếp theo."),{n,tong,k,khoi},{khoi:null});
  }
  const out=String(tong);add(8,"In tổng","In "+out+" viên gạch.",{n,tong,k,output:out},{khoi:null,output:out});return {output:out,frames};
 },
 quiz:[{prompt:"Khối cạnh 2 chứa bao nhiêu viên gạch?",answer:"8",why:"2×2×2=8."},{prompt:"Khối cạnh 3 chứa bao nhiêu viên gạch?",answer:"27",why:"3 lớp, mỗi lớp 3×3 viên, tổng 27."},{prompt:"Ví dụ N=3 cần tổng bao nhiêu viên gạch?",answer:"36",why:"1+8+27=36."}],
 mistake:{wrong:"while k < n:\n    tong += k * k * k\n    k += 1",why:"Bỏ sót khối cuối cùng có cạnh N. Với N=3 chỉ cộng 1+8=9 thay vì 36.",input:"3",wrongOutput:"9"},
 challenge:{input:"7",output:"784",why:"1+8+27+64+125+216+343=784."},
 tests:[test("3","36","Ví dụ 1."),test("4","100","Ví dụ 2."),test("1","1","Biên nhỏ nhất."),test("2","9","Hai khối."),test("5","225","Năm khối."),test("10","3025","Mười khối."),test("50","1625625","Biên subtest."),test("100","25502500","Một trăm khối."),test("999","249500250000","Sát biên."),test("1000","250500250000","Biên lớn nhất.")]
};
function bulb(x,y,on){
 return `<g transform="translate(${x} ${y})"><path d="M-11 2 Q-16 -4 -10 -12 Q0 -21 10 -12 Q16 -4 11 2 L6 7 H-6Z" fill="${on?"#f9ce69":"#d6e2ec"}" stroke="${on?"#b78a3a":"#8ba8bc"}" stroke-width="1.4"/><rect x="-6" y="7" width="12" height="8" rx="2" fill="#8aa4b4"/><path d="M-5 10 H5 M-5 13 H5" stroke="#5c8098" stroke-width="1.2"/>${on?'<path d="M-18 -7 L-24 -9 M18 -7 L24 -9 M0 -22 V-27" stroke="#e4a84b" stroke-width="2" stroke-linecap="round"/>':""}</g>`;
}
function lightsScene(d,{chu_ky=null,vong=null,du=null,sang_day=null,sang_du=null,tong=null,output=null}={}){
 const [a,b,tt]=d;let q=shell("ĐÈN NHÁY · TỔNG GIÂY SÁNG","Giây thứ 1 bắt đầu sáng; sau A giây mới tắt B giây",P.gold);
 q+=chip(24,70,180,"CHU KỲ A+B",chu_ky===null?"—":chu_ky,P.blue)+chip(215,70,180,"SỐ VÒNG TRỌN",vong===null?"—":vong,P.teal)+chip(406,70,210,"GIÂY CÒN DƯ",du===null?"—":du,P.gold);
 q+=r(24,129,592,137,"#fff","#c7dce5",14);
 q+=r(37,140,174,65,"#fff3d9","#e1cca0",9)+bulb(63,171,true)+t(92,157,"PHA SÁNG",11,P.muted)+t(92,181,a+" giây",18,P.gold);
 q+=r(221,140,174,65,"#e6eef6","#c5d7e3",9)+bulb(247,171,false)+t(276,157,"PHA TẮT",11,P.muted)+t(276,181,b+" giây",18,P.blue);
 q+=t(216,173,"→",19,P.teal,"middle");
 q+=r(405,140,198,65,"#e4f2e9","#c1d9cc",9)+t(418,157,"GIÂY SÁNG VÒNG TRỌN",10,P.muted)+t(418,182,sang_day===null?"—":sang_day,21,P.teal);
 q+=t(39,219,"ĐOẠN DƯ",11,P.muted);
 if(du!==null){
  const lit=sang_du===null?null:sang_du,off=lit===null?null:du-lit;
  if(lit===null)q+=r(109,210,228,42,"#edf3f8","#c8dce5",8)+t(223,236,du+" giây · chờ đếm sáng",14,P.blue,"middle");
  else{
   q+=r(109,210,111,42,"#fff0ce","#e0c89a",8)+t(119,226,"Sáng dư",10,P.muted)+t(210,239,lit,20,P.gold,"end");
   q+=r(226,210,111,42,"#e9f0f7","#cadbe5",8)+t(236,226,"Tắt dư",10,P.muted)+t(327,239,off,20,P.blue,"end");
  }
 }else q+=t(109,241,"Chưa tìm số giây dư",13,P.muted);
 q+=r(349,210,254,42,"#e2f0e8","#bfd8cb",9)+t(361,226,"TỔNG GIÂY SÁNG",11,P.muted)+t(591,241,tong===null?"—":tong,24,P.teal,"end");
 const note=output!==null?"Kết quả "+output+" giây sáng trong "+tt+" giây đầu.":chu_ky===null?"Tổng thời gian T = "+tt+" giây. Các pha là nhóm tượng trưng.": "Các pha và đoạn dư là nhóm tượng trưng, không theo tỷ lệ thời gian.";
 return q+footer(note,P.gold);
}
const CK012={
 metric:{key:"tong",label:"Tổng giây sáng"},
 hook:"Đèn sáng trước, tắt sau. Đếm các vòng trọn rồi lấy phần sáng trong đoạn dư.",
 concept:[{title:"Giây bắt đầu là 1",text:"Từ giây 1 đến giây A đèn sáng; từ A+1 đến A+B đèn tắt; giây A+B+1 quay về sáng. Không có giây 0 được đếm."},{title:"Chu kỳ đầy đủ",text:"Một chu kỳ dài A+B giây và chứa đúng A giây sáng. Chia T cho A+B để tìm số chu kỳ đầy đủ."},{title:"Phần thời gian dư",text:"Sau mỗi chu kỳ đầy đủ, đoạn dư bắt đầu từ pha sáng. Trong du giây dư có min(du,A) giây sáng."}],
 strategy:[{title:"Tính chu kỳ",text:"Đọc A, B, T rồi cộng A+B để có số giây một vòng.",formula:"chu_ky = a + b"},{title:"Tách vòng trọn và đoạn dư",text:"Tính số vòng đầy đủ bằng chia nguyên và đoạn dư bằng chia lấy dư.",formula:"vong = t // chu_ky; du = t % chu_ky"},{title:"Cộng số giây sáng",text:"Mỗi vòng trọn sáng A giây; đoạn dư sáng tối đa A giây. Cộng hai giá trị.",formula:"tong = vong * a + min(du, a)"}],
 python:"a = int(input())\nb = int(input())\nt = int(input())\nchu_ky = a + b\nvong = t // chu_ky\ndu = t % chu_ky\nsang_day = vong * a\nsang_du = min(du, a)\ntong = sang_day + sang_du\nprint(tong)",
 parse(raw){return lines(raw,3).map((s,i)=>int(s,1,1000000,["A","B","T"][i]));},
 trace(d){
  if(!Array.isArray(d)||d.length!==3)throw Error("Cần A, B, T.");d.forEach((v,i)=>range(v,1,1000000,["A","B","T"][i]));const [a,b,t]=d,chu_ky=a+b,vong=Math.floor(t/chu_ky),du=t%chu_ky,sang_day=vong*a,sang_du=Math.min(du,a),tong=sang_day+sang_du,out=String(tong);
  const frames=[
   f(3,"Đọc thời gian đèn",`Sáng ${a} giây, tắt ${b} giây, xét ${t} giây đầu kể từ giây 1.`,{a,b,t},lightsScene(d)),
   f(4,"Tính một chu kỳ",`${a}+${b}=${chu_ky} giây.`,{a,b,t,chu_ky},lightsScene(d,{chu_ky})),
   f(5,"Đếm chu kỳ trọn",`${t} // ${chu_ky} = ${vong} chu kỳ trọn. Gộp không cần mô phỏng từng giây.`,{chu_ky,vong},lightsScene(d,{chu_ky,vong})),
   f(6,"Tìm số giây dư",`${t} % ${chu_ky} = ${du} giây; đoạn dư bắt đầu sáng.`,{chu_ky,vong,du},lightsScene(d,{chu_ky,vong,du})),
   f(7,"Giây sáng của các chu kỳ đầy đủ",`${vong} × ${a} = ${sang_day} giây sáng.`,{vong,du,sang_day},lightsScene(d,{chu_ky,vong,du,sang_day})),
   f(8,"Giây sáng trong đoạn dư",`min(${du},${a}) = ${sang_du}. Còn ${du-sang_du} giây tắt.`,{a,du,sang_day,sang_du},lightsScene(d,{chu_ky,vong,du,sang_day,sang_du})),
   f(9,"Cộng hai phần sáng",`${sang_day} + ${sang_du} = ${tong} giây.`,{sang_day,sang_du,tong},lightsScene(d,{chu_ky,vong,du,sang_day,sang_du,tong})),
   f(10,"In kết quả","In "+out+".",{tong,output:out},lightsScene(d,{chu_ky,vong,du,sang_day,sang_du,tong,output:out}))
  ];return {output:out,frames};
 },
 quiz:[{prompt:"Ví dụ A=3, B=2: độ dài chu kỳ là bao nhiêu giây?",answer:"5",why:"3+2=5 giây."},{prompt:"T=12 chia 5 dư bao nhiêu giây?",answer:"2",why:"Có 2 chu kỳ trọn, dư 2 giây."},{prompt:"Tổng số giây sáng trong ví dụ 1?",answer:"8",why:"Hai vòng đủ sáng 2×3=6, đoạn dư sáng 2; tổng 8."}],
 mistake:{wrong:"tong = vong * a + du",why:"Đoạn dư có thể vượt pha sáng, chứa cả giây tắt. A=3,B=2,T=4 thì sáng 3 giây và tắt 1 giây; không thể cộng tất cả 4 giây dư.",input:"3\n2\n4",wrongOutput:"4"},
 challenge:{input:"2\n3\n14",output:"6",why:"Hai chu kỳ đủ sáng 4 giây; dư 4 giây, trong đó chỉ 2 giây sáng. Tổng 6."},
 tests:[test("3\n2\n12","8","Ví dụ 1."),test("4\n3\n18","12","Ví dụ 2."),test("1\n1\n1","1","Giây thứ nhất sáng."),test("1\n1\n2","1","Giây thứ hai tắt."),test("1\n1\n3","2","Bắt đầu chu kỳ mới."),test("3\n2\n4","3","Đoạn dư có giây tắt."),test("3\n2\n5","3","Đúng một chu kỳ."),test("3\n2\n6","4","Thêm giây sáng đầu vòng mới."),test("1000000\n1000000\n1000000","1000000","Pha sáng bằng cả thời gian."),test("1\n1\n1000000","500000","Biên lớn, 500 000 chu kỳ.")]
};
function card(x,y,value,color,fill){
 return r(x,y,116,83,fill,color,13)+r(x+9,y+9,98,65,"#fff",color,8)+t(x+58,y+50,value===null?"?":value,String(value).length>4?25:34,color,"middle",800);
}
function matchScene(n,{i=null,a=null,b=null,xanh=null,do_=null,phase=null,award=null,skipped=0,done=0,output=null}={}){
 let q=shell("RÚT THẺ · HAI ĐỘI XANH VÀ ĐỎ","Thắng: +3 · Thua: +0 · Hòa: mỗi đội +1",P.teal);
 q+=chip(24,70,180,"LƯỢT CHƠI",i===null?"—":i+" / "+n,P.blue)+chip(215,70,180,"ĐIỂM ĐỘI XANH",xanh===null?"—":xanh,P.teal)+chip(406,70,210,"ĐIỂM ĐỘI ĐỎ",do_===null?"—":do_,P.red);
 q+=r(24,129,592,137,"#fff","#c7dce5",14)+t(139,148,"ĐỘI XANH",13,P.teal,"middle")+t(501,148,"ĐỘI ĐỎ",13,P.red,"middle");
 q+=card(81,157,a,P.teal,"#d5efdf")+card(443,157,b,P.red,"#f8dfe3");
 q+=r(214,162,212,75,"#eaf3f8","#cce0e8",11);
 const comp=a===null||b===null||phase===null?"?":a>b?">":a<b?"<":"=";
 q+=t(320,184,comp,23,P.ink,"middle",800)+t(320,207,phase===null?"Chờ so sánh":a===b?"HÒA":a>b?"XANH THẮNG":"ĐỎ THẮNG",14,a===b?P.gold:a>b?P.teal:P.red,"middle");
 if(award!==null){q+=t(139,258,"+"+award[0]+" điểm",15,P.teal,"middle")+t(501,258,"+"+award[1]+" điểm",15,P.red,"middle");}
 if(phase!==null&&a===b)q+=mark("M 215 201 H 195 M 425 201 H 445",P.gold,2.5);
 let note=output!==null?"Đã hoàn tất "+n+" lượt · in điểm Xanh trước, điểm Đỏ sau.":skipped>0?"Đã gộp "+skipped+" lượt ở giữa; tổng điểm đã cập nhật đầy đủ.":("Đã hoàn tất "+done+"/"+n+" lượt.");
 return q+footer(note,P.teal);
}
const MP011={
 metric:{key:"xanh",label:"Điểm đội Xanh"},
 hook:"So hai lá thẻ ở mỗi lượt: đội thắng được 3 điểm, hòa thì cả hai cùng được 1.",
 concept:[{title:"Hai thẻ một lượt",text:"Đọc đúng một cặp a,b ở mỗi lượt; a là đội Xanh, b là đội Đỏ."},{title:"Ba trường hợp điểm",text:"a>b: đội Xanh +3, Đỏ +0; a<b: đội Đỏ +3, Xanh +0; a=b: mỗi đội +1."},{title:"Tích lũy qua lượt",text:"Tổng hai đội bắt đầu 0. Cập nhật cả hai theo kết quả của từng lượt, đến khi đủ N lượt."}],
 strategy:[{title:"Đọc và khởi tạo",text:"Đọc N, đặt tổng điểm Xanh và Đỏ đều bằng 0.",formula:"xanh = 0; do = 0"},{title:"So sánh từng cặp",text:"Đọc a,b ngay trong vòng lặp. Ba nhánh if/elif/else loại trừ nhau.",formula:"if a > b: xanh += 3; elif a < b: do += 3; else: xanh += 1; do += 1"},{title:"In đúng thứ tự",text:"Sau N lượt in tổng Xanh trước, tổng Đỏ sau; không cần lưu mảng tất cả lượt chơi.",formula:"print(xanh, do)"}],
 python:"n = int(input())\nxanh = 0\ndo = 0\nfor i in range(1, n + 1):\n    a, b = map(int, input().split())\n    if a > b:\n        xanh += 3\n    elif a < b:\n        do += 3\n    else:\n        xanh += 1\n        do += 1\nprint(xanh, do)",
 parse(raw){const rows=stripTerm(raw).split(/\r\n?|\n/),n=int(rows[0].trim(),1,10000,"N");if(rows.length!==n+1)throw Error("Cần đúng "+(n+1)+" dòng: N và "+n+" cặp số.");return rows.slice(1).map((s,i)=>tokens(s,2).map((v,j)=>int(v,0,10000,(j?"b":"a")+" lượt "+(i+1))));},
 trace(pairs){
  if(!Array.isArray(pairs))throw Error("Cần danh sách cặp.");const n=range(pairs.length,1,10000,"N");pairs.forEach((p,j)=>{if(!Array.isArray(p)||p.length!==2)throw Error("Cặp lượt "+(j+1)+" cần 2 số.");p.forEach((v,i)=>range(v,0,10000,i?"b":"a"));});
  const frames=[];let i=null,a=null,b=null,xanh=null,do_=null,phase=null,award=null,done=0;
  const add=(line,title,detail,vars,extra={})=>frames.push(f(line,title,detail,vars,matchScene(n,{i,a,b,xanh,do_,phase,award,done,...extra})));
  add(1,"Đọc số lượt","Có "+n+" lượt rút thẻ.",{n});xanh=0;add(2,"Điểm Xanh ban đầu","Đội Xanh bắt đầu với 0 điểm.",{n,xanh});do_=0;add(3,"Điểm Đỏ ban đầu","Đội Đỏ bắt đầu với 0 điểm.",{n,xanh,do:do_});
  let last=0;
  for(i=1;i<=n;i++){
   [a,b]=pairs[i-1];phase=null;award=null;const show=n<=12||i<=4||i>=n-2,skipped=show?i-last-1:0;
   if(show){add(5,"Rút hai thẻ ở lượt "+i,(skipped>0?"Đã xử lý "+skipped+" lượt giữa (gộp cảnh). ":"")+`Xanh ${a}, Đỏ ${b}.`,{i,a,b,xanh,do:do_},{skipped});last=i;}
   if(a>b){
    phase="xanh";award=[3,0];if(show)add(6,"Xanh thắng",`${a} > ${b}. Xanh được cộng 3.`,{i,a,b,xanh,do:do_});
    xanh+=3;done=i;if(show)add(7,"Cộng điểm Xanh","Tổng Xanh thành "+xanh+", Đỏ giữ nguyên.",{i,a,b,xanh,do:do_});
   }else if(a<b){
    phase="do";award=[0,3];if(show)add(8,"Đỏ thắng",`${a} < ${b}. Đỏ được cộng 3.`,{i,a,b,xanh,do:do_});
    do_+=3;done=i;if(show)add(9,"Cộng điểm Đỏ","Tổng Đỏ thành "+do_+", Xanh giữ nguyên.",{i,a,b,xanh,do:do_});
   }else{
    phase="hoa";award=[1,1];if(show)add(10,"Hòa",`${a} = ${b}. Mỗi đội được cộng 1.`,{i,a,b,xanh,do:do_});
    xanh++;if(show)add(11,"Cộng 1 cho Xanh","Đội Xanh tăng 1; tiếp theo phải tăng điểm Đỏ.",{i,a,b,xanh,do:do_});
    do_++;done=i;if(show)add(12,"Cộng 1 cho Đỏ","Đội Đỏ cũng tăng 1. Đã hoàn tất lượt hòa.",{i,a,b,xanh,do:do_});
   }
  }
  const out=xanh+" "+do_;add(13,"In tổng điểm","In "+out+" đúng thứ tự Xanh, Đỏ.",{xanh,do:do_,output:out},{i:n,a:null,b:null,phase:null,award:null,output:out});return {output:out,frames};
 },
 quiz:[{prompt:"Ví dụ 1 lượt đầu 5 và 2: đội Xanh nhận bao nhiêu điểm?",answer:"3",why:"5>2, Xanh thắng và nhận 3."},{prompt:"Lượt hòa 4 và 4, mỗi đội nhận bao nhiêu điểm?",answer:"1",why:"Hòa thì cả hai cùng nhận 1."},{prompt:"Gõ tổng điểm cuối ví dụ 1.",answer:"4 4",why:"Xanh thắng 1 lượt + hòa 1 lượt = 4; Đỏ cũng vậy."}],
 mistake:{wrong:"else:\n    pass",why:"Bỏ qua lượt hòa. Theo đề, khi hòa mỗi đội được 1 điểm; ví dụ 1 sẽ sai thành 3 3.",input:"3\n5 2\n4 4\n1 9",wrongOutput:"3 3"},
 challenge:{input:"5\n2 1\n4 4\n1 5\n8 3\n0 0",output:"8 5",why:"Xanh thắng 2 lượt (6 điểm), Đỏ thắng 1 lượt (3 điểm), hòa 2 lượt mỗi đội thêm 2: Xanh 8, Đỏ 5."},
 tests:[test("3\n5 2\n4 4\n1 9","4 4","Ví dụ 1."),test("4\n8 3\n7 7\n6 2\n3 5","7 4","Ví dụ 2."),test("1\n5 2","3 0","Một lượt Xanh thắng."),test("1\n2 5","0 3","Một lượt Đỏ thắng."),test("1\n4 4","1 1","Một lượt hòa."),test("1\n0 0","1 1","Hòa ở biên 0."),test("3\n0 0\n2 2\n10000 10000","3 3","Tất cả hòa."),test("3\n10000 0\n2 1\n8 7","9 0","Xanh thắng cả ba."),test("3\n0 10000\n1 2\n7 8","0 9","Đỏ thắng cả ba."),test("2\n10000 0\n0 10000","3 3","Hai đội thắng mỗi bên một lượt.")]
};
const lessons={DS012,CK012,MP011};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
