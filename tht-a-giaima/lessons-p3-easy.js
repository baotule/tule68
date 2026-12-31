/* Ba bài gốc trang 3: CS001, DT001, LH001. Đồ họa SVG dựng trực tiếp
   từ trạng thái thuật toán. Không dùng thư viện và không sửa đề gốc. */
(function(root){
"use strict";
const P={ink:"#173b54",muted:"#4b6c7e",blue:"#2d66bb",teal:"#147966",gold:"#a7661e",red:"#a33b50",purple:"#784f9e"};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"})[c]);
const t=(x,y,v,size=16,color=P.ink,anchor="start",weight=700)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${esc(v)}</text>`;
const r=(x,y,w,h,fill,stroke="none",rx=11)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/>`;
const l=(x1,y1,x2,y2,color="#bfdae3",width=2,dash="")=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}" stroke-linecap="round" ${dash?'stroke-dasharray="'+dash+'"':""}/>`;
const mark=(d,color,width=2.5)=>`<path d="${d}" class="cross-highlight" data-draw="true" pathLength="1" fill="none" stroke="${color}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
const f=(line,title,detail,vars,svg)=>({line,title,detail,vars:{...vars},svg});
const test=(input,output,why)=>({input,output,why});
const shell=(header,sub,accent)=>r(1,1,638,318,"#edf6fa","#bdd5e5",24)+r(24,18,7,30,accent,"none",4)+t(44,39,header,19,accent)+t(44,57,sub,12,P.muted);
const chip=(x,y,w,title,value,accent)=>r(x,y,w,46,"#fff","#c5dce8",11)+t(x+10,y+15,title,11,P.muted)+t(x+10,y+36,value,String(value).length>12?15:String(value).length>9?17:21,accent);
const footer=(v,accent=P.teal)=>r(24,277,592,28,"#fff","#c7dce6",9)+t(320,295,v,12,accent,"middle");
function lines(raw,n){if(typeof raw!=="string")throw Error("Dữ liệu phải là văn bản.");let a=raw.trim().split(/\r\n?|\n/).map(v=>v.trim());if(a.length!==n)throw Error("Cần đúng "+n+" dòng dữ liệu.");return a;}
function tokens(s,n){const a=s.trim().split(/\s+/);if(a.length!==n)throw Error("Dòng này cần đúng "+n+" số.");return a;}
function range(x,min,max,label){if(!Number.isSafeInteger(x)||x<min||x>max)throw Error(label+" phải từ "+min+" đến "+max+".");return x;}
function int(v,min,max,label){if(!/^\d+$/.test(v))throw Error(label+" phải là số nguyên.");return range(Number(v),min,max,label);}
function ticketScene(n,{i=-1,cs=null,den4=null,den8=null,dich=null,buoc=null,tong=null,done=[],output=null}={}){
 let s=shell("VÉ MAY MẮN · CHỌN CHỮ SỐ GẦN NHẤT","Mỗi lượt bấm thay đổi đúng một chữ số đi 1 đơn vị",P.purple);
 s+=chip(24,70,180,"ĐẾN SỐ 4",den4===null?"—":den4,P.blue)+chip(215,70,180,"ĐẾN SỐ 8",den8===null?"—":den8,P.teal)+chip(406,70,210,"TỔNG ĐÃ TÍNH",tong===null?"—":tong,P.gold);
 // The ticket records a constructive witness; Python only computes the count.
 s+=r(48,126,544,67,"#fff4d9","#d5b677",13)+l(69,135,69,184,"#c7aa75",2,"3 4")+l(572,135,572,184,"#c7aa75",2,"3 4");
 s+=`<circle cx="48" cy="159" r="9" fill="#edf6fa"/><circle cx="592" cy="159" r="9" fill="#edf6fa"/>`;
 const w=Math.min(70,460/n.length),start=320-(n.length-1)*w/2;
 for(let j=0;j<n.length;j++){
  let x=start+j*w,a=done[j]===undefined?n[j]:done[j],active=i===j;
  s+=r(x-w*.40,138,w*.8,43,done[j]===undefined?"#fff":"#dff3df",active?P.purple:done[j]===undefined?"#dcc99d":"#9ecaa2",8)+t(x,167,a,24,active?P.purple:P.ink,"middle",800);
 }
 if(cs!==null){
   const x=d=>77+d*54;
   s+=l(x(0),239,x(9),239,"#9ebdce",2);
   for(let d=0;d<10;d++){let chosen=dich===d,target=d===4||d===8,at=d===cs;
    s+=`<circle cx="${x(d)}" cy="239" r="${chosen?10:at?9:target?7:4}" fill="${chosen?"#e8ad56":at?"#8a60ab":target?"#69b6a0":"#bed1dc"}" stroke="#fff" stroke-width="1.5"/>`+t(x(d),263,d,13,at?P.purple:target?P.teal:P.muted,"middle");
   }
   if(dich!==null){
    const a=x(cs),b=x(dich);if(a!==b)s+=mark(`M ${a} 227 Q ${(a+b)/2} 196 ${b} 227`,P.gold,3)+t((a+b)/2,210,Math.abs(cs-dich)+" bước",12,P.gold,"middle");
    else s+=mark(`M ${a-12} 226 L ${a-4} 218 L ${a+4} 226`,P.teal,2.7);
   }else{
     if(den4!==null&&cs!==4)s+=mark(`M ${x(cs)} 227 Q ${(x(cs)+x(4))/2} 202 ${x(4)} 227`,P.blue,2.5);
     if(den8!==null&&cs!==8)s+=mark(`M ${x(cs)} 221 Q ${(x(cs)+x(8))/2} 194 ${x(8)} 221`,P.teal,2.5);
   }
 }else s+=t(320,232,"Đọc từng chữ số trên vé, xét hai đích 4 và 8.",16,P.purple,"middle");
 const note=output!==null?"Vé minh họa đã về số may mắn · tối thiểu "+output+" thao tác.":dich!==null?cs+" → "+dich+(cs===dich?" · không cần bấm.":" · "+Math.abs(cs-dich)+" thao tác."):"Vé minh họa · các ô xanh là chữ số đã chọn đích.";
 return s+footer(note,P.purple);
}
const CS001={
 metric:{key:"tong",label:"Số thao tác"},
 hook:"Đưa từng chữ số về 4 hoặc 8 bằng con đường ngắn nhất; cộng số lần bấm.",
 concept:[{title:"Mỗi lượt xử lý một chữ số",text:"Chỉ cộng hoặc trừ 1 cho đúng một chữ số. Một chữ số đã là 4 hoặc 8 thì không phải chỉnh."},{title:"Tính khoảng cách",text:"Độ chênh tuyệt đối từ chữ số hiện tại đến 4 hoặc 8 chính là số bước cần để chọn đích đó."},{title:"Cộng các tối thiểu",text:"Các chữ số độc lập nhau. Chọn khoảng cách nhỏ hơn ở từng chữ số rồi cộng tất cả; nếu bằng nhau, về 4 hay 8 đều tốt."}],
 strategy:[{title:"Duyệt từng chữ số",text:"Đọc N thành xâu số rồi đi qua lần lượt các chữ số.",formula:"n = str(int(input()))"},{title:"Hai khoảng cách",text:"Tính khoảng cách đến 4 và 8, chọn đích gần hơn; nếu hòa, chọn 4 để có một vé minh họa.",formula:"den4 = abs(cs - 4); den8 = abs(cs - 8)"},{title:"Cộng vào tổng",text:"Chọn tối thiểu bằng khoảng cách đến đích đã chọn, cộng vào tổng rồi in.",formula:"buoc = abs(cs - dich); tong += buoc"}],
 python:"n = str(int(input()))\ntong = 0\nfor i in range(len(n)):\n    cs = int(n[i])\n    den4 = abs(cs - 4)\n    den8 = abs(cs - 8)\n    dich = 4 if den4 <= den8 else 8\n    buoc = abs(cs - dich)\n    tong += buoc\nprint(tong)",
 parse(raw){return String(int(lines(raw,1)[0],1,1000000,"N"));},
 trace(n){
  if(typeof n!=="string"||String(range(Number(n),1,1000000,"N"))!==n)throw Error("N phải là số nguyên dương.");
  const frames=[],done=[];let tong=null,i=-1,cs=null,den4=null,den8=null,dich=null,buoc=null;
  const add=(line,title,detail,vars,extra={})=>frames.push(f(line,title,detail,vars,ticketScene(n,{i,cs,den4,den8,dich,buoc,tong,done:[...done],...extra})));
  add(1,"Đọc mã trên vé","Mã "+n+" có "+n.length+" chữ số.",{n});tong=0;add(2,"Khởi tạo tổng","Chưa bấm lần nào, tổng bằng 0.",{tong});
  for(i=0;i<n.length;i++){
   cs=Number(n[i]);den4=den8=dich=buoc=null;add(4,"Đọc chữ số "+(i+1),`Chữ số ở vị trí ${i+1} là ${cs}.`,{i,cs,tong});
   den4=Math.abs(cs-4);add(5,"Đếm bước đến 4",`|${cs} − 4| = ${den4}.`,{i,cs,den4,tong});
   den8=Math.abs(cs-8);add(6,"Đếm bước đến 8",`|${cs} − 8| = ${den8}.`,{i,cs,den4,den8,tong});
   dich=den4<=den8?4:8;add(7,"Chọn đích",den4===den8?"Hai đích cách bằng nhau; chọn 4 để minh họa.":`Đích gần hơn là ${dich}.`,{i,cs,den4,den8,dich,tong});
   buoc=Math.abs(cs-dich);add(8,"Số bước tối thiểu",`|${cs} − ${dich}| = ${buoc} thao tác.`,{i,cs,den4,den8,dich,buoc,tong});
   const before=tong;tong+=buoc;done[i]=dich;add(9,"Cộng vào tổng",`${before} + ${buoc} = ${tong}; ô tương ứng chuyển về đích minh họa.`,{i,cs,dich,buoc,tong});
  }
  const out=String(tong);add(10,"In kết quả","Tổng số thao tác ít nhất là "+out+".",{tong,output:out},{i:-1,cs:null,den4:null,den8:null,dich:null,buoc:null,output:out});
  return {output:out,frames};
 },
 quiz:[{prompt:"Trong ví dụ 259, chữ số 2 đi đến 4 cần bao nhiêu bước?",answer:"2",why:"2 → 3 → 4, đúng 2 lần bấm."},{prompt:"Chữ số 9 về đích gần nhất là chữ số nào?",answer:"8",why:"9 cách 8 một bước nhưng cách 4 năm bước."},{prompt:"Tổng số bước ít nhất cho 259?",answer:"4",why:"2→4 tốn 2, 5→4 tốn 1, 9→8 tốn 1. Tổng 4."}],
 mistake:{wrong:"tong += abs(cs - 4)",why:"Chỉ đưa về 4, bỏ qua đích 8 gần hơn. Chữ số 9 chỉ cần một bước đến 8, không phải năm bước đến 4.",input:"9",wrongOutput:"5"},
 challenge:{input:"6489",output:"3",why:"6 cách 4 và 8 đều 2; 4 và 8 giữ nguyên; 9 về 8 tốn 1. Tổng 2+0+0+1 = 3."},
 tests:[test("259","4","Ví dụ 1."),test("107","8","Ví dụ 2."),test("1","3","Biên nhỏ nhất."),test("4","0","Đã may mắn."),test("8","0","Đích 8."),test("6","2","Hai đích cùng cách 2."),test("9","1","Giảm 1 tới 8."),test("44888","0","Tất cả chữ số đều hợp lệ."),test("111111","18","Sáu chữ số 1."),test("1000000","27","Biên lớn: 3 + 6×4.")]
};
const PAIRS=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],NAMES=["An","Bình","Chi","Dũng"],ACC=["#3071b7","#27877c","#a76b28","#8659ac"],COL=["#e1edf9","#e3f3ec","#faedce","#eee5f7"];
function coin(x,y,color){
 return `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="5" rx="15" ry="7" fill="#bd8b35" stroke="#a47828"/><ellipse rx="15" ry="7" fill="#f9cf72" stroke="#b78b36"/><ellipse rx="9" ry="4" fill="none" stroke="#ffeab3" stroke-width="1.5"/></g>`;
}
function giftIcon(x,y){return `<g transform="translate(${x} ${y})"><rect x="-15" y="-4" width="30" height="21" rx="3" fill="#d68481" stroke="#a55d68"/><rect x="-17" y="-8" width="34" height="7" rx="3" fill="#f1a19b"/><rect x="-3" y="-8" width="6" height="25" fill="#ffe29e"/><path d="M0 -8 Q-18 -22 -14 -10 Q-10 -5 0 -8 Q18 -22 14 -10 Q10 -5 0 -8Z" fill="#e7ad61" stroke="#b8863c"/></g>`;}
function moneyScene(d,{p=null,dem=null,i=-1,j=-1,tong=null,checks=[],output=null}={}){
 const a=d.slice(0,4);let s=shell("GÓP QUÀ · ĐẾM ĐỦ SÁU CẶP","Mỗi cặp gồm hai bạn khác nhau · tổng tiền đạt từ P trở lên",P.teal);
 a.forEach((v,k)=>{const x=24+k*150,active=k===i||k===j;s+=r(x,70,143,65,COL[k],active?ACC[k]:"#c2d7e2",11)+coin(x+22,103)+t(x+43,89,NAMES[k],13,ACC[k])+t(x+43,116,v,String(v).length>6?17:22,ACC[k]);if(active)s+=mark(`M ${x+7} 76 H ${x+136} V 129 H ${x+7} Z`,ACC[k],2)});
 s+=r(24,144,592,41,"#fef7e8","#e3d2ab",12)+giftIcon(48,165)+t(76,169,"Giá: "+(p===null?"—":p)+" nghìn",14,P.gold)+t(412,169,"Cặp đủ: "+(dem===null?"—":dem)+" / 6",14,P.teal);
 PAIRS.forEach(([a1,b1],idx)=>{
   const x=24+(idx%3)*199,y=193+Math.floor(idx/3)*38,checked=checks[idx],active=a1===i&&b1===j;
   const observed=checked!==undefined?checked.tong:active&&tong!==null?tong:null;
   const fill=checked===undefined?(active?"#e2ecfa":"#f4f8fa"):checked.ok?"#d6efdd":"#fae2e5";
   s+=r(x,y,192,33,fill,active?P.blue:"#cadee4",8)+t(x+9,y+13,NAMES[a1]+" + "+NAMES[b1],11,P.ink);
   s+=t(x+9,y+27,observed===null?"—":observed,14,checked===undefined?P.blue:checked.ok?P.teal:P.red);
   s+=t(x+183,y+22,checked===undefined?(active?"Đang xét":"…"):checked.ok?"Đủ":"Thiếu",12,checked===undefined?P.muted:checked.ok?P.teal:P.red,"end");
 });
 const note=output!==null?"Đã xét đủ 6 cặp · không lặp cặp và không ghép một bạn với chính mình.":tong!==null?"So tổng "+tong+" với giá "+p+".":"Chỉ ghép các chỉ số i < j, không đếm hai lần.";
 return s+footer(note,P.teal);
}
const DT001={
 metric:{key:"dem",label:"Số cặp đủ tiền"},
 hook:"Bốn bạn chỉ có sáu cặp khác nhau: xét đúng từng cặp và đếm những cặp góp đủ tiền.",
 concept:[{title:"Đúng hai bạn",text:"Ghép hai người khác nhau, không chọn một bạn hai lần. An + Bình cũng là Bình + An nên chỉ tính một lần."},{title:"Có sáu cặp",text:"An ghép được với 3 bạn, Bình với 2 bạn còn lại, Chi với Dũng. Tổng 3+2+1=6 cặp."},{title:"Đủ tiền",text:"Tổng tiền phải lớn hơn hoặc bằng giá món quà. Bằng đúng giá cũng hợp lệ."}],
 strategy:[{title:"Lập danh sách",text:"Đưa tiền của An, Bình, Chi, Dũng vào danh sách theo thứ tự. Khởi tạo bộ đếm bằng 0.",formula:"tien = [A, B, C, D]; dem = 0"},{title:"Duyệt cặp không trùng",text:"Vòng i duyệt 0..3; vòng j bắt đầu sau i nên không có cặp trùng.",formula:"for i in range(4): for j in range(i+1, 4)"},{title:"Đếm cặp đủ",text:"Tính tổng tiền của hai bạn. Nếu đạt từ P trở lên, tăng bộ đếm.",formula:"if tong >= p: dem += 1"}],
 python:"tien = list(map(int, input().split()))\np = int(input())\ndem = 0\nfor i in range(4):\n    for j in range(i + 1, 4):\n        tong = tien[i] + tien[j]\n        if tong >= p:\n            dem += 1\nprint(dem)",
 parse(raw){const [s,z]=lines(raw,2);return [...tokens(s,4).map((v,i)=>int(v,0,1000000,NAMES[i])),int(z,0,1000000,"P")];},
 trace(d){
  if(!Array.isArray(d)||d.length!==5)throw Error("Cần tiền của 4 bạn và giá P.");d.forEach((x,i)=>range(x,0,1000000,i<4?NAMES[i]:"P"));const a=d.slice(0,4),p=d[4],frames=[],checks=[];
  let dem=null,i=-1,j=-1,tong=null,price=null;
  const add=(line,title,detail,vars,extra={})=>frames.push(f(line,title,detail,vars,moneyScene(d,{p:price,dem,i,j,tong,checks:[...checks],...extra})));
  add(1,"Đọc tiền của bốn bạn","An, Bình, Chi, Dũng có lần lượt "+a.join(", ")+" nghìn.",{tien:a.join(", ")});
  price=p;add(2,"Đọc giá quà","Món quà có giá "+p+" nghìn đồng.",{p});dem=0;add(3,"Bắt đầu đếm","Chưa có cặp nào được ghi nhận.",{dem});
  for(let k=0;k<PAIRS.length;k++){
   [i,j]=PAIRS[k];tong=a[i]+a[j];
   add(6,"Tính tiền cặp "+(k+1),`${NAMES[i]} + ${NAMES[j]}: ${a[i]} + ${a[j]} = ${tong}.`,{i,j,tong,dem});
   const ok=tong>=p;checks[k]={tong,ok};add(7,"So với giá quà",`${tong} ${ok?"≥":"<"} ${p}: cặp ${ok?"đủ tiền":"thiếu tiền"}.`,{i,j,tong,p,dem});
   if(ok){dem++;add(8,"Tăng bộ đếm","Có thêm một cặp đủ tiền. Bộ đếm = "+dem+".",{i,j,tong,p,dem});}
  }
  const out=String(dem);add(9,"In kết quả","Đã kiểm tra sáu cặp khác nhau, có "+out+" cặp đủ tiền.",{dem,output:out},{i:-1,j:-1,tong:null,output:out});
  return {output:out,frames};
 },
 quiz:[{prompt:"An có 20, Bình 35 nghìn: góp chung được bao nhiêu?",answer:"55",why:"20+35 = 55, đúng giá món quà nên hợp lệ."},{prompt:"Có tất cả bao nhiêu cặp hai bạn khác nhau cần kiểm tra?",answer:"6",why:"3 cặp chứa An, 2 cặp mới chứa Bình, 1 cặp Chi và Dũng."},{prompt:"Ví dụ 1 có bao nhiêu cặp góp đủ 55 nghìn?",answer:"4",why:"An–Bình, An–Dũng, Bình–Dũng và Chi–Dũng."}],
 mistake:{wrong:"if tong > p:\n    dem += 1",why:"Loại cả cặp có tổng bằng đúng giá. Ví dụ 1 có hai cặp bằng đúng 55 và phải được tính.",input:"20 35 15 40\n55",wrongOutput:"2"},
 challenge:{input:"10 20 30 40\n50",output:"4",why:"Các cặp đủ tiền: 10+40, 20+30, 20+40, 30+40."},
 tests:[test("20 35 15 40\n55","4","Ví dụ 1."),test("10 25 30 15\n50","1","Ví dụ 2."),test("0 0 0 0\n0","6","Giá 0, mọi cặp đều đủ."),test("0 0 0 0\n1","0","Không cặp nào đủ."),test("1 1 1 1\n2","6","Bằng đúng giá, cả sáu cặp."),test("1 1 1 1\n3","0","Mọi tổng bằng 2."),test("0 0 0 1000000\n1000000","3","Chỉ các cặp chứa Dũng."),test("1000000 1000000 1000000 1000000\n1000000","6","Biên lớn."),test("0 1 2 3\n5","1","Duy nhất Chi–Dũng."),test("1 2 3 4\n4","5","Có 5 cặp đủ tiền: 1+3, 1+4, 2+3, 2+4, 3+4; chỉ 1+2 không đủ.")]
};
function rowBands(h,A){
 if(h<=12)return Array.from({length:h},(_,i)=>({a:i+1,b:i+1,size:1}));
 const cuts=[...new Set([1,2,h,h+1,...(A<h?[A+1]:[])])].sort((a,b)=>a-b);return cuts.slice(0,-1).map((a,i)=>({a,b:cuts[i+1]-1,size:cuts[i+1]-a}));
}
function colBands(b){return rowBands(b,b);}
function gridScene(data,{stage=0,h=null,tong=null,ngang=null,doc=null,vien=null}={}){
 const [a,b,n]=data,rows=stage===0?a:h,rr=rowBands(rows,a),cc=colBands(b),compressed=rows>12||b>12;
 let s=shell("LÁT GẠCH · ĐƯỜNG VIỀN SÂN KHẤU",compressed?`Lưới ${rows} × ${b} · các dải được gộp, không theo tỉ lệ`:`Lưới thật ${rows} × ${b} · mỗi ô là một viên gạch`,P.gold);
 const left=67,top=91,w=344,H=178,cw=w/cc.length,ch=H/rr.length,label=k=>k.a===k.b?k.a:k.a+"–"+k.b;
 s+=t(left,70,"CỘT",11,P.muted)+t(12,86,"HÀNG",10,P.muted);
 cc.forEach((col,i)=>s+=t(left+(i+.5)*cw,84,label(col),cc.length>8?9:10,P.muted,"middle"));
 rr.forEach((row,i)=>s+=t(61,top+(i+.5)*ch+3,label(row),row.a!==row.b?9:rr.length>8?9:11,P.muted,"end"));
 rr.forEach((row,j)=>cc.forEach((col,i)=>{
  const x=left+i*cw,y=top+j*ch;
  const horizontal=row.a===row.b&&(row.a===1||row.a===rows),vertical=col.a===col.b&&(col.a===1||col.a===b);
  const onH=stage>=3&&horizontal,onV=stage>=4&&vertical,corner=onH&&onV,edge=onH||onV,added=row.a>a;
  const fill=stage>=5&&edge?"#f3c36e":corner?"#d18c49":onH?"#f5ce7d":onV?"#8ac0d8":added?"#d1eee1":"#f5f8fb";
  const count=row.size*col.size;
  s+=`<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="${fill}" stroke="#93b7c6" data-row-first="${row.a}" data-row-last="${row.b}" data-col-first="${col.a}" data-col-last="${col.b}" data-cell-count="${count}" data-edge="${horizontal||vertical}" data-corner="${horizontal&&vertical}" data-added="${added}"/>`;
  if(compressed&&(count>1||edge))s+=t(x+cw/2,y+ch/2+3,count,Math.min(10,Math.max(7,(cw-4)/(String(count).length*.65))),"#274a59","middle");
  if(stage>=4&&corner){const d=2;s+=mark(`M ${x+d} ${y+d} H ${x+cw-d} V ${y+ch-d} H ${x+d} Z`,"#fff",2.6);}
 }));
 s+=r(426,64,190,205,"#fff","#c3dbe4",14);
 const pill=(y,title,value,fill,accent)=>r(437,y,168,34,fill,"none",8)+t(445,y+12,title,10,P.muted)+t(597,y+25,value===null?"—":value,String(value).length>8?15:18,accent,"end");
 s+=pill(75,"SỐ HÀNG MỚI",h,"#e7eef8",P.blue)+pill(113,"TỔNG VIÊN",tong,"#e2f3ef",P.teal)+pill(151,"2 CẠNH NGANG",ngang,"#fff0ce",P.gold)+pill(189,"2 CẠNH DỌC",doc,"#d9edf7",P.blue)+pill(227,"SỐ VIÊN VIỀN",vien,"#fff0ce",P.gold);
 let note=stage===0?"Sân khấu ban đầu · chưa lát thêm.":stage===1?"Xanh nhạt = phần hàng lát thêm.":stage===2?"Mỗi hàng có B viên, nhân số hàng mới.":stage===3?"Vàng = hai cạnh ngang, mỗi cạnh B viên.":stage===4?"Tô thêm hai cạnh dọc · 4 ô góc bị tính hai lần.":"Viền vàng tính đúng một lần · trừ 4 ô góc đã đếm lặp.";
 if(compressed&&stage<=2)note+=" Số ghi trong dải = số ô thật.";
 return s+footer(note,P.gold);
}
const LH001={
 metric:{key:"vien",label:"Số viên viền"},
 hook:"Lát thêm hàng cho sân khấu, rồi đếm đường viền sao cho mỗi viên góc chỉ được tính một lần.",
 concept:[{title:"Hàng mới",text:"Có A hàng cũ, lát thêm N hàng; mỗi hàng vẫn gồm B viên. Số hàng mới là A+N."},{title:"Tổng gạch",text:"Mọi hàng đều có B viên. Tổng gạch bằng số hàng nhân số cột."},{title:"Bốn viên góc",text:"Hai cạnh ngang có 2B viên, hai cạnh dọc có 2(A+N) viên. Mỗi trong bốn viên góc nằm ở cả hai cạnh, nên phải trừ 4."}],
 strategy:[{title:"Tính hàng mới",text:"Cộng số hàng ban đầu và số hàng được lát thêm; số cột không đổi.",formula:"h = a + n"},{title:"Tổng gạch",text:"Dùng phép nhân số hàng mới và số viên mỗi hàng, không cần đếm từng viên.",formula:"tong = h * b"},{title:"Đếm viền",text:"Cộng hai cạnh ngang, hai cạnh dọc rồi trừ bốn viên góc bị tính hai lần. Công thức đúng vì h và b đều từ 2 trở lên.",formula:"vien = 2*b + 2*h - 4"}],
 python:"a, b, n = map(int, input().split())\nh = a + n\ntong = h * b\nngang = 2 * b\ndoc = 2 * h\nvien = ngang + doc - 4\nprint(tong, vien)",
 parse(raw){return tokens(lines(raw,1)[0],3).map((v,i)=>int(v,i===2?0:2,10000,["A","B","N"][i]));},
 trace(data){
  if(!Array.isArray(data)||data.length!==3)throw Error("Cần A, B, N.");const [a,b,n]=data;range(a,2,10000,"A");range(b,2,10000,"B");range(n,0,10000,"N");const h=a+n,tong=h*b,ngang=2*b,doc=2*h,vien=ngang+doc-4,out=tong+" "+vien,frames=[];
  frames.push(f(1,"Đọc kích thước",`Sân ban đầu ${a} hàng × ${b} cột, sẽ thêm ${n} hàng.`,{a,b,n},gridScene(data)));
  frames.push(f(2,"Lát thêm hàng",`${a} + ${n} = ${h} hàng; mỗi hàng vẫn ${b} viên.`,{h},gridScene(data,{stage:1,h})));
  frames.push(f(3,"Tính tổng gạch",`${h} × ${b} = ${tong} viên.`,{h,tong},gridScene(data,{stage:2,h,tong})));
  frames.push(f(4,"Đếm hai cạnh ngang",`Mỗi cạnh ngang có ${b} viên. Hai cạnh ngang có ${ngang} viên.`,{h,tong,ngang},gridScene(data,{stage:3,h,tong,ngang})));
  frames.push(f(5,"Đếm hai cạnh dọc",`Mỗi cạnh dọc có ${h} viên. Hai cạnh dọc có ${doc} viên; 4 viên góc đã nằm trong cạnh ngang.`,{h,tong,ngang,doc},gridScene(data,{stage:4,h,tong,ngang,doc})));
  frames.push(f(6,"Trừ phần bị đếm lặp",`${ngang} + ${doc} − 4 = ${vien}. Mỗi viên góc còn đúng một lần.`,{h,tong,ngang,doc,vien},gridScene(data,{stage:5,h,tong,ngang,doc,vien})));
  frames.push(f(7,"In kết quả","In tổng viên gạch và số viên viền: "+out+".",{tong,vien,output:out},gridScene(data,{stage:5,h,tong,ngang,doc,vien})));
  return {output:out,frames};
 },
 quiz:[{prompt:"Ví dụ 3 4 2: sau khi lát thêm, sân có mấy hàng?",answer:"5",why:"3 + 2 = 5 hàng; số cột vẫn là 4."},{prompt:"Tổng số viên gạch của sân mới?",answer:"20",why:"5 hàng, mỗi hàng 4 viên: 5×4=20."},{prompt:"Số gạch viền của ví dụ 1 sau khi trừ 4 góc?",answer:"14",why:"Hai cạnh ngang 8 viên + hai cạnh dọc 10 viên − 4 góc = 14."}],
 mistake:{wrong:"vien = 2 * (h + b)",why:"Cộng cả bốn cạnh nhưng quên trừ bốn viên ở góc. Ví dụ 5×4, kết quả sai là 18 chứ không phải 14.",input:"3 4 2",wrongOutput:"20 18"},
 challenge:{input:"5 6 3",output:"48 24",why:"Sân mới 8×6 = 48 viên, hai cạnh ngang 12 + hai cạnh dọc 16 − 4 = 24."},
 tests:[test("3 4 2","20 14","Ví dụ 1."),test("4 5 1","25 16","Ví dụ 2."),test("2 2 0","4 4","Sân nhỏ nhất, mọi viên ở viền."),test("2 10 0","20 20","Hai hàng, không có ô trong."),test("3 2 1","8 8","Hai cột, mọi viên là viền."),test("3 3 0","9 8","Chỉ 1 ô trong."),test("2 2 3","10 10","Lát thêm, hai cột."),test("50 50 50","5000 296","Biên nhỏ của subtest."),test("10000 10000 10000","200000000 59996","Biên lớn nhất, không vẽ từng viên."),test("10000 2 10000","40000 40000","Biên lớn với hai cột.")]
};
const lessons={CS001,DT001,LH001};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
