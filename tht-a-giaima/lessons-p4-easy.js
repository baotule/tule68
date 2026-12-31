/* Ba bài dễ trang 4: SH006 nguyên tố, XK001 đếm ký tự ASCII, TG001 vòng ngày.
   SVG riêng mỗi bài, mọi khung cập nhật theo biến thật và dòng Python. */
(function(root){
"use strict";
const P={ink:"#173b54",muted:"#4b6a80",teal:"#197768",blue:"#3167bd",gold:"#a56824",red:"#b14251",purple:"#79519f"};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"})[c]);
const t=(x,y,v,size=16,color=P.ink,anchor="start",weight=700)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${esc(v)}</text>`;
const r=(x,y,w,h,fill,stroke="none",rx=11)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/>`;
const l=(x1,y1,x2,y2,color="#bfd6e0",width=2,dash="")=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}" stroke-linecap="round" ${dash?'stroke-dasharray="'+dash+'"':""}/>`;
const mark=(d,color,width=2.5)=>`<path d="${d}" class="cross-highlight" data-draw="true" pathLength="1" fill="none" stroke="${color}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
const f=(line,title,detail,vars,svg)=>({line,title,detail,vars:{...vars},svg});
const test=(input,output,why)=>({input,output,why});
const shell=(header,sub,accent)=>r(1,1,638,318,"#edf6fa","#bdd5e5",24)+r(24,18,7,30,accent,"none",4)+t(44,39,header,19,accent)+t(44,57,sub,12,P.muted);
const chip=(x,y,w,title,value,accent)=>r(x,y,w,47,"#fff","#c5dce8",11)+t(x+10,y+15,title,11,P.muted)+t(x+10,y+36,value,String(value).length>12?15:String(value).length>9?17:21,accent);
const footer=(v,accent=P.teal)=>r(24,277,592,28,"#fff","#c7dce6",9)+t(320,295,v,12,accent,"middle");
function lines(raw,n){if(typeof raw!=="string")throw Error("Dữ liệu phải là văn bản.");let a=raw.trim().split(/\r\n?|\n/).map(v=>v.trim());if(a.length!==n)throw Error("Cần đúng "+n+" dòng dữ liệu.");return a;}
function range(x,min,max,label){if(!Number.isSafeInteger(x)||x<min||x>max)throw Error(label+" phải từ "+min+" đến "+max+".");return x;}
function int(s,min,max,label){if(!/^\d+$/.test(s))throw Error(label+" phải là số nguyên.");return range(Number(s),min,max,label);}
function vault(x,y,mode){
 let open=mode==="YES",bad=mode==="NO",wood=bad?"#d6a392":"#deb77b";
 let v=`<g transform="translate(${x} ${y})">`;
 if(open)v+=r(-43,-50,86,21,"#dbb46a","#ad7c38",7)+mark("M -37 -28 L -44 -50 H 42 L 36 -28",P.gold,3);
 else v+=r(-44,-30,88,27,wood,"#aa8355",8);
 v+=r(-47,-6,94,47,wood,"#a9814e",9)+r(-39,-2,78,38,"#e9ca99","none",6)+l(-31,-5,-31,40,"#b99669",4)+l(31,-5,31,40,"#b99669",4);
 if(open){v+=`<circle cx="0" cy="16" r="13" fill="#eab950" stroke="#b9862c"/><path d="M0 6 L3 13 L11 13 L5 18 L7 25 L0 21 L-7 25 L-5 18 L-11 13 L-3 13Z" fill="#fff1be"/>`;}
 else{v+=r(-9,5,18,20,bad?"#a35b65":"#bfa269","#95744a",4)+`<path d="M -5 6 V 1 A5 5 0 0 1 5 1 V6" fill="none" stroke="#8b7149" stroke-width="3"/><circle cx="0" cy="14" r="2.5" fill="#74583c"/>`;}
 return v+"</g>";
}
function primeScene(n,{hop=null,i=null,du=null,lan=null,output=null,skipped=0,testing=false}={}){
 let s=shell("BIỂN SỐ NGUYÊN TỐ · TÌM ƯỚC THỬ","Chỉ thử khi i × i ≤ N, dừng ngay nếu tìm được ước",P.teal);
 s+=chip(24,70,180,"SỐ ƯỚC ĐÃ THỬ",lan===null?"—":lan,P.blue)+chip(215,70,180,"ƯỚC ĐANG XÉT",i===null?"—":i,P.teal)+chip(406,70,210,"SỐ DƯ",du===null?"—":du,du===0?P.red:P.gold);
 s+=r(24,127,592,138,"#fff","#c7dce5",14);
 s+=r(42,143,190,50,"#f6f4ea","#bdb59e",6)+r(49,150,176,36,"#fff","#d1c6ab",4)+`<circle cx="55" cy="168" r="3" fill="#9a9a8f"/><circle cx="219" cy="168" r="3" fill="#9a9a8f"/>`+t(137,177,n,String(n).length>6?25:30,P.ink,"middle",800);
 s+=t(137,213,"THẺ GỖ",11,P.muted,"middle");
 if(du!==null&&i!==null){
  const q=Math.floor(n/i),eqn=`${n} = ${i} × ${q} + ${du}`;
  s+=r(246,145,220,54,du===0?"#fae2e5":"#e6f1f6","#c4d7e1",8)+t(356,162,du===0?"TÌM ĐƯỢC ƯỚC":"PHÉP CHIA CÓ DƯ",11,du===0?P.red:P.teal,"middle")+t(356,184,eqn,eqn.length>21?13:17,P.ink,"middle");
  s+=mark("M 234 168 H 243",du===0?P.red:P.teal,2.5);
 }else if(i!==null){
  s+=r(246,145,220,54,"#e5eef9","#c4d7e1",9)+t(356,162,"ĐIỀU KIỆN THỬ",11,P.blue,"middle")+t(356,185,`${i} × ${i} ${i*i<=n?"≤":">"} ${n}`,17,P.ink,"middle");
 }else s+=r(246,145,220,54,"#e6f3ed","#bfd8cc",9)+t(356,169,"N > 1?",22,P.teal,"middle")+t(356,187,hop===null?"Chưa kiểm tra":hop?"Đúng":"Sai",11,P.muted,"middle");
 s+=vault(548,198,output)+t(548,255,output===null?"Rương khóa":output==="YES"?"Mở huy hiệu":"Không mở",11,output==="NO"?P.red:P.teal,"middle");
 if(skipped>0)s+=t(349,239,"Gộp "+skipped+" lượt không chia hết",12,P.muted,"middle");
 else s+=t(349,239,output===null?"Dấu dư 0 là một ước thực sự.":output==="YES"?"Không có ước khác 1 và N.":n===1?"1 không phải số nguyên tố.":"Tìm được ước khác 1 và N.",12,P.muted,"middle");
 return s+footer(output===null?"Thử một ước nhỏ mỗi lượt; không cần thử đến N−1.":output==="YES"?"Kết luận YES · số nguyên tố.":"Kết luận NO · không phải số nguyên tố.",output==="NO"?P.red:P.teal);
}
const SH006={
 metric:{key:"lan",label:"Số lượt thử ước"},
 hook:"Tìm xem thẻ gỗ N có đúng hai ước là 1 và chính nó hay không.",
 concept:[{title:"Số nguyên tố",text:"N phải lớn hơn 1. N = 1 không phải nguyên tố; N = 2 là số nguyên tố nhỏ nhất."},{title:"Ước thật sự",text:"Nếu N chia hết cho i và 1 < i < N thì N không phải số nguyên tố."},{title:"Vì sao chỉ thử i×i ≤ N?",text:"Nếu N = a×b với a,b > 1, ít nhất một trong a,b có bình phương không vượt N. Nếu cả hai bình phương đều lớn hơn N thì tích a×b cũng lớn hơn N, vô lý. Vì thế chỉ cần thử các i có i×i ≤ N."}],
 strategy:[{title:"Xử lý N=1",text:"Cờ hop_le chỉ khởi tạo đúng khi N từ 2 trở lên; không được bỏ qua trường hợp này.",formula:"hop_le = n >= 2"},{title:"Thử các ước nhỏ",text:"Bắt đầu từ 2 và tăng dần. Điều kiện i×i≤N đảm bảo bao quát mọi cặp ước cần xét.",formula:"while hop_le and i*i <= n:"},{title:"Dừng nếu chia hết",text:"Tính N%i; khi bằng 0 thì có ước khác 1 và N, đặt cờ sai rồi dừng. Nếu không thấy ước nào, in YES.",formula:"if du == 0: hop_le = False; break"}],
 python:"n = int(input())\nhop_le = n >= 2\ni = 2\nlan = 0\nwhile hop_le and i * i <= n:\n    du = n % i\n    lan += 1\n    if du == 0:\n        hop_le = False\n        break\n    i += 1\nprint('YES' if hop_le else 'NO')",
 parse(raw){return int(lines(raw,1)[0],1,1000000,"N");},
 trace(n){
  range(n,1,1000000,"N");const frames=[];let hop_le=null,i=null,du=null,lan=null;
  const add=(line,title,detail,vars,extra={})=>frames.push(f(line,title,detail,vars,primeScene(n,{hop:hop_le,i,du,lan,...extra})));
  add(1,"Đọc thẻ N","Đọc N = "+n+".",{n});
  hop_le=n>=2;add(2,"Xét trường hợp nhỏ",n===1?"N = 1 không phải số nguyên tố. Cờ sai.":"N ≥ 2, đặt cờ đúng để thử các ước khác.",{n,hop_le});
  i=2;add(3,"Đặt ước thử đầu","Bắt đầu từ i = 2.",{n,i,hop_le});
  lan=0;add(4,"Khởi tạo số lượt","Chưa thử phép chia nào.",{n,i,hop_le,lan});
  let lastShown=1;
  while(hop_le&&i*i<=n){
   du=n%i;const show=i<=6||(i+2)*(i+2)>n||du===0,skipped=show?i-lastShown-1:0;
   if(show){add(6,"Chia lấy dư",(skipped>0?`Đã gộp ${skipped} lượt trước, đều không chia hết. `:"")+`${n} % ${i} = ${du}.`,{n,i,du,hop_le,lan},{skipped});lastShown=i;}
   lan++;
   if(show)add(7,"Ghi nhận lượt thử","Đã thực hiện "+lan+" lượt chia.",{n,i,du,hop_le,lan});
   if(show)add(8,"Kiểm tra phần dư",du===0?"Số dư 0: có ước thực sự.":"Số dư khác 0: ước này không chia hết N.",{n,i,du,hop_le,lan});
   if(du===0){hop_le=false;add(9,"Đặt cờ sai",n+" chia hết cho "+i+", nên không phải số nguyên tố.",{n,i,du,hop_le,lan});add(10,"Dừng vòng lặp","Đã có phản ví dụ, không cần thử thêm ước.",{n,i,du,hop_le,lan});break;}
   i++;du=null;if(show)add(11,"Tăng ước thử","Tăng i lên "+i+(i*i>n?". Bình phương đã vượt N, dừng.":" để thử tiếp."),{n,i,hop_le,lan});
  }
  const out=hop_le?"YES":"NO",finalDetail=hop_le?("Không tìm thấy ước sau "+lan+" lượt thử; i×i đã vượt N."):n===1?"N=1 không có đúng hai ước phân biệt.":"Tìm thấy ước "+i+" trong "+lan+" lượt thử.";
  add(12,"In kết quả",finalDetail+" In "+out+".",{n,i,hop_le,lan,output:out},{output:out});
  return {output:out,frames};
 },
 quiz:[{prompt:"N = 17: ước thử đầu tiên là số nào?",answer:"2",why:"Không thử 1 vì 1 luôn là ước; bắt đầu từ 2."},{prompt:"17 chia 4 dư mấy?",answer:"1",why:"17 = 4×4+1. Ước 4 không chia hết 17."},{prompt:"Với 17, sau khi thử 2, 3, 4 đều không chia hết, in gì?",answer:"YES",why:"5×5>17. Không còn ước nhỏ nào cần xét nên 17 là số nguyên tố."}],
 mistake:{wrong:"hop_le = True",why:"Bỏ điều kiện N≥2. Với N=1 vòng lặp không chạy và in YES sai, vì 1 chỉ có một ước dương.",input:"1",wrongOutput:"YES"},
 challenge:{input:"49",output:"NO",why:"7×7 = 49; phải xét i = 7 vì điều kiện ≤. 49 chia hết cho 7."},
 tests:[test("17","YES","Ví dụ 1."),test("18","NO","Ví dụ 2."),test("1","NO","Không đủ hai ước."),test("2","YES","Số nguyên tố nhỏ nhất."),test("3","YES","Không cần thử i=2."),test("4","NO","2×2=4, phải xét bằng."),test("49","NO","Bình phương 7."),test("97","YES","Không tìm thấy ước đến 9."),test("1000000","NO","Biên lớn, chia hết cho 2."),test("999983","YES","Số nguyên tố sát biên, gộp lượt giữa.")]
};
function group(c){if(c>="A"&&c<="Z")return 0;if(c>="a"&&c<="z")return 1;if(c>="0"&&c<="9")return 2;return 3;}
const GN=["CHỮ HOA","CHỮ THƯỜNG","CHỮ SỐ","KHÁC"],GC=[P.blue,P.teal,P.gold,P.muted],GF=["#e1edfa","#dcefe7","#faebcb","#eef1f4"];
function showChar(c){if(c===" ")return "SP";if(c==="\t")return "TAB";const cp=c.codePointAt(0);if(cp>=33&&cp<=126)return c;return "U+"+cp.toString(16).toUpperCase();}
function asciiScene(chars,{hoa=null,thuong=null,so=null,da_xet=null,pos=-1,cat=null,skipped=0,output=null}={}){
 let s=shell("ĐẾM KÝ TỰ · BA NHÓM ASCII","Ví dụ học tập, không nhập mật khẩu thật",P.blue);
 [hoa,thuong,so].forEach((v,i)=>s+=chip(24+201*i,70,190,GN[i],v===null?"—":v,GC[i]));
 s+=r(24,127,592,139,"#fff","#c6dce7",14)+t(38,145,"DẢI KÝ TỰ · SP = khoảng trắng · TAB = tab",11,P.muted);
 let ix;
 if(chars.length<=12)ix=chars.map((_,i)=>i);
 else {
  const set=new Set([0,1,2,chars.length-3,chars.length-2,chars.length-1]);
  if(pos>=0)for(let k=Math.max(0,pos-2);k<=Math.min(chars.length-1,pos+2);k++)set.add(k);
  ix=[...set].sort((a,b)=>a-b);
 }
 const step=Math.min(64,548/ix.length),start=320-(ix.length-1)*step/2;
 ix.forEach((idx,j)=>{const x=start+j*step,y=158,v=showChar(chars[idx]),done=da_xet!==null&&idx<da_xet,active=idx===pos,g=active&&cat!==null?cat:done?group(chars[idx]):null;
  s+=r(x-step*.43,y,step*.86,44,g===null?"#f3f8fb":GF[g],active?P.blue:"#c4d8e2",8)+t(x,y+27,v,v.length>5?9:v.length>3?10:v.length>1?12:21,g===null?P.ink:GC[g],"middle",800);
  s+=t(x,y+61,"#"+(idx+1),ix.length>9?9:11,P.muted,"middle");
  if(active)s+=mark(`M ${x-step*.40} ${y+2} H ${x+step*.40} V ${y+42} H ${x-step*.40} Z`,P.blue,2);
  if(j&&idx-ix[j-1]>1)s+=t(x-step/2,y+49,"…",11,P.muted,"middle");
 });
 const done=da_xet===null?0:da_xet,other=hoa===null?0:done-hoa-thuong-so;
 let note=output!==null?"Ba số kết quả: "+output+" · không đếm "+other+" ký tự ngoài nhóm.":cat!==null?GN[cat]+(cat===3?" · không tăng ba bộ đếm.":" · thuộc đúng một nhóm."):"Ký tự màu: đã được xét hoặc phân loại ở dòng hiện tại.";
 s+=t(320,247,(skipped>0?"Đã gộp "+skipped+" ký tự trước · ":"")+"Đã xét "+done+"/"+chars.length+(chars.length>12?" · vẽ "+ix.length+"/"+chars.length:""),12,P.muted,"middle");
 return s+footer(note,P.blue);
}
const XK001={
 metric:{key:"da_xet",label:"Ký tự đã xét"},
 preserveRaw:true,
 hook:"Đọc từng ký tự và phân đúng nhóm A–Z, a–z hoặc 0–9; bỏ qua ký tự còn lại.",
 concept:[{title:"Ba nhóm tiếng Anh",text:"Chỉ A..Z, a..z và 0..9. Chữ cái Unicode có dấu và chữ số ngoài ASCII không thuộc nhóm được đề hỏi."},{title:"Ký tự khác",text:"Dấu #, _, khoảng trắng, tab và mọi ký tự khác đều không tăng ba bộ đếm. Vẫn đọc từng ký tự đúng thứ tự."},{title:"Một ký tự chỉ vào một nhóm",text:"Ba khoảng không chồng nhau; dùng if / elif. Sau mỗi ký tự, số lần xét tăng lên 1."}],
 strategy:[{title:"Đọc nguyên xâu",text:"Dùng input() không dùng strip(), để giữ nguyên dấu cách đầu cuối. Chỉ dùng chuỗi minh họa, không nhập mật khẩu thật.",formula:"s = input()"},{title:"Duyệt và phân loại",text:"Với mỗi ký tự c, so với khoảng chữ hoa, chữ thường và chữ số ASCII.",formula:"'A' <= c <= 'Z'; 'a' <= c <= 'z'; '0' <= c <= '9'"},{title:"Cộng đúng nhóm",text:"Tăng đúng một biến đếm nếu thuộc nhóm; không tăng biến nào nếu thuộc nhóm khác. In thứ tự hoa, thường, số.",formula:"print(hoa, thuong, so)"}],
 python:"s = input()\nhoa = thuong = so = 0\nda_xet = 0\nfor c in s:\n    if 'A' <= c <= 'Z':\n        hoa += 1\n    elif 'a' <= c <= 'z':\n        thuong += 1\n    elif '0' <= c <= '9':\n        so += 1\n    da_xet += 1\nprint(hoa, thuong, so)",
 parse(raw){
  if(typeof raw!=="string")throw Error("Cần nhập một dòng xâu ký tự.");
  // Only remove a terminal line delimiter, not spaces or TAB.
  let s=raw.endsWith("\r\n")?raw.slice(0,-2):raw.endsWith("\n")||raw.endsWith("\r")?raw.slice(0,-1):raw;
  if(/[\r\n]/.test(s))throw Error("Cần đúng một dòng xâu ký tự.");
  const chars=Array.from(s);if(chars.length<1||chars.length>10000)throw Error("Độ dài xâu phải từ 1 đến 10 000 ký tự.");
  if(chars.some(c=>c.length===1&&c.charCodeAt(0)>=0xD800&&c.charCodeAt(0)<=0xDFFF))throw Error("Xâu chứa ký tự Unicode không hợp lệ.");
  return s;
 },
 trace(s){
  if(typeof s!=="string"||XK001.parse(s)!==s)throw Error("Xâu không hợp lệ.");
  const chars=Array.from(s),frames=[];let hoa=null,thuong=null,so=null,da_xet=null,pos=-1,cat=null;
  const add=(line,title,detail,vars,extra={})=>frames.push(f(line,title,detail,vars,asciiScene(chars,{hoa,thuong,so,da_xet,pos,cat,...extra})));
  add(1,"Đọc nguyên xâu","Xâu có "+chars.length+" ký tự, giữ nguyên khoảng trắng.",{do_dai:chars.length});
  hoa=thuong=so=0;add(2,"Khởi tạo ba bộ đếm","Cả ba nhóm chưa có ký tự nào.",{hoa,thuong,so});
  da_xet=0;add(3,"Đặt số ký tự đã xét","Chưa đọc ký tự nào.",{hoa,thuong,so,da_xet});
  let lastShown=-1;
  for(pos=0;pos<chars.length;pos++){
   let c=chars[pos],label=showChar(c),show=chars.length<=16||pos<5||pos>=chars.length-3,skipped=show?pos-lastShown-1:0;cat=null;
   if(show){add(4,"Đọc ký tự "+(pos+1),(skipped>0?`Đã gộp ${skipped} ký tự giữa; các bộ đếm cập nhật đầy đủ. `:"")+"Ký tự hiện tại: "+label+".",{hoa,thuong,so,da_xet,c},{skipped});lastShown=pos;}
   cat=group(c);const line=[5,7,9,9][cat];
   if(show)add(line,"Phân loại ký tự",label+(cat===3?" không thuộc 3 khoảng ASCII.":(" thuộc nhóm "+GN[cat]+".")),{hoa,thuong,so,da_xet,c});
   if(cat===0)hoa++;else if(cat===1)thuong++;else if(cat===2)so++;
   if(cat!==3&&show)add([6,8,10][cat],"Tăng bộ đếm "+GN[cat].toLowerCase(),"Tăng đúng một bộ đếm theo nhóm vừa xác định.",{hoa,thuong,so,da_xet,c});
   da_xet++;if(show)add(11,"Ghi nhận đã xét","Đã xử lý "+da_xet+" ký tự.",{hoa,thuong,so,da_xet,c});
  }
  const out=hoa+" "+thuong+" "+so;
  add(12,"In ba số đếm","In "+out+" theo thứ tự chữ hoa, chữ thường, chữ số.",{hoa,thuong,so,da_xet,output:out},{pos:-1,cat:null,output:out});
  return {output:out,frames};
 },
 quiz:[{prompt:"Trong DaNang2026#, có bao nhiêu chữ cái tiếng Anh in hoa?",answer:"2",why:"D và N nằm trong A..Z."},{prompt:"Ký tự # thuộc bao nhiêu trong ba nhóm được đếm?",answer:"0",why:"# không thuộc A..Z, a..z hoặc 0..9, phải bỏ qua."},{prompt:"Gõ ba số đếm của DaNang2026#.",answer:"2 4 4",why:"Hai chữ hoa, bốn chữ thường, bốn chữ số; bỏ #."}],
 mistake:{wrong:"if c.isdigit():\n    so += 1",why:"isdigit() nhận cả một số chữ số Unicode ngoài 0..9. Chữ số ² hoặc ٣ không nằm trong khoảng ASCII đề yêu cầu.",input:"²٣3",wrongOutput:"0 0 3"},
 challenge:{input:"A z9_Đé٣!",output:"1 1 1",why:"Chỉ A, z và 9 thuộc các nhóm ASCII; khoảng trắng, dấu và chữ/chữ số ngoài ASCII bỏ qua."},
 tests:[test("DaNang2026#","2 4 4","Ví dụ 1."),test("THT_A_25A","5 0 2","Ví dụ 2."),test("A","1 0 0","Một chữ hoa."),test("z","0 1 0","Một chữ thường."),test("0","0 0 1","Một chữ số."),test("!_#","0 0 0","Chỉ ký tự đặc biệt."),test("  A z\t9  ","1 1 1","Dấu cách đầu/cuối và tab vẫn là ký tự."),test("  ","0 0 0","Hai khoảng trắng: xâu hợp lệ."),test("Đé²٣🙂","0 0 0","Ngoài ASCII không đếm."),test("AZaz09","2 2 2","Biên các khoảng ASCII.")]
};
const DAY=["Thứ 2","Thứ 3","Thứ 4","Thứ 5","Thứ 6","Thứ 7","Chủ Nhật"],OUT=["THU 2","THU 3","THU 4","THU 5","THU 6","THU 7","CHU NHAT"];
function dayScene(s,n,{idx=null,tuan=null,du=null,moi=null,output=null}={}){
 let v=shell("NGÀY BẾ MẠC · VÒNG TUẦN LỄ","Một tuần 7 ngày; ngày khai mạc là mốc 0",P.teal);
 v+=chip(24,70,180,"SAU N NGÀY",n,P.blue)+chip(215,70,180,"SỐ TUẦN TRỌN",tuan===null?"—":tuan,P.teal)+chip(406,70,210,"NGÀY CÒN DƯ",du===null?"—":du,P.gold);
 v+=r(24,129,592,137,"#fff","#c7dce6",14);
 const x=k=>73+k*82,start=s-2;
 for(let k=0;k<7;k++){let isStart=k===start,isEnd=moi!==null&&k===moi-2;
  v+=r(x(k)-35,155,70,60,isEnd?"#f8e1a9":isStart?"#dceee9":"#f1f6fa",isEnd?"#ca9338":isStart?P.teal:"#c2d7e4",8)+t(x(k),173,DAY[k],k===6?10:12,P.ink,"middle")+t(x(k),198,k+2,23,isEnd?P.gold:isStart?P.teal:P.blue,"middle")+t(x(k),211,idx===null?"":k,9,P.muted,"middle");
  if(isStart)v+=t(x(k),148,"KHAI MẠC",9,P.teal,"middle");
  if(isEnd)v+=mark(`M ${x(k)-30} 161 H ${x(k)+30} V 209 H ${x(k)-30} Z`,P.gold,2);
 }
 if(moi!==null&&du!==null){
   if(du===0)v+=t(x(start),244,"Về đúng ngày",11,P.gold,"middle");
   for(let j=0;j<du;j++){const from=(start+j)%7,to=(from+1)%7;
    if(from===6)v+=mark(`M ${x(from)} 219 V 251 H ${x(0)} V 219`,P.gold,3);
    else v+=mark(`M ${x(from)+6} 229 H ${x(to)-6} l -5 -4 M ${x(to)-6} 229 l -5 4`,P.gold,2.5);
   }
   if(du>0)v+=t(320,263,"Đi "+du+" ngày dư · mũi nối cuối tuần quay lại đầu tuần",11,P.gold,"middle");
 }else v+=t(320,244,idx===null?"Đọc thứ khai mạc.":du===null?"Quay đủ 7 ngày sẽ trở lại cùng thứ.":"Bỏ qua "+tuan+" tuần trọn, chỉ đi thêm "+du+" ngày.",13,P.muted,"middle");
 return v+footer(output===null?"Mã 2…8 tương ứng 7 ngày. Chỉ số bên dưới là 0…6.":"Kết quả: "+output+" · không đếm ngày khai mạc là ngày thứ nhất.",P.teal);
}
const TG001={
 metric:{key:"du",label:"Ngày dư"},
 hook:"Quay trên một vòng 7 ngày; bỏ các tuần trọn rồi tiến đúng số ngày còn dư.",
 concept:[{title:"Mã ngày trong tuần",text:"2 là thứ Hai, 3 là thứ Ba, …, 7 là thứ Bảy; riêng 8 là Chủ Nhật."},{title:"Chu kỳ bảy ngày",text:"Đi thêm đủ 7 ngày sẽ trở về cùng thứ. Chỉ phần dư của N chia 7 làm đổi thứ."},{title:"Ngày khai mạc là mốc 0",text:"Sau một ngày mới là thứ tiếp theo. Không tính ngày khai mạc là ngày thứ nhất. Đưa mã 2..8 về chỉ số 0..6 trước khi lấy dư."}],
 strategy:[{title:"Đưa về chỉ số",text:"Trừ 2 cho mã ngày để chỉ số chạy từ 0 đến 6.",formula:"idx = s - 2"},{title:"Bỏ tuần trọn",text:"N//7 là số tuần đầy đủ, N%7 là ngày dư. Cộng ngày dư vào chỉ số rồi lấy dư 7.",formula:"tuan = n // 7; du = n % 7; moi = (idx + du) % 7 + 2"},{title:"In đúng quy ước",text:"Chỉ số sau lấy dư cộng 2 trở về mã 2..8. Nếu mã 8, in CHU NHAT, ngược lại in THU và số.",formula:"if moi == 8: print('CHU NHAT')"}],
 python:"s = int(input())\nn = int(input())\nidx = s - 2\ntuan = n // 7\ndu = n % 7\nmoi = (idx + du) % 7 + 2\nif moi == 8:\n    print('CHU NHAT')\nelse:\n    print('THU', moi)",
 parse(raw){const [s,n]=lines(raw,2);return [int(s,2,8,"S"),int(n,1,1000000,"N")];},
 trace(d){
  if(!Array.isArray(d)||d.length!==2)throw Error("Cần S và N.");const [s,n]=d;range(s,2,8,"S");range(n,1,1000000,"N");const idx=s-2,tuan=Math.floor(n/7),du=n%7,moi=(idx+du)%7+2,out=OUT[moi-2],frames=[];
  frames.push(f(2,"Đọc ngày khai mạc",`Khai mạc vào ${DAY[idx]}, bế mạc sau đúng ${n} ngày.`,{s,n},dayScene(s,n)));
  frames.push(f(3,"Đổi về chỉ số",`Mã ${s} − 2 = chỉ số ${idx}.`,{s,n,idx},dayScene(s,n,{idx})));
  frames.push(f(4,"Đếm tuần trọn",`${n} // 7 = ${tuan} tuần. Mỗi tuần quay đủ một vòng trở lại ngày cũ.`,{s,n,idx,tuan},dayScene(s,n,{idx,tuan})));
  frames.push(f(5,"Tính ngày dư",`${n} % 7 = ${du} ngày; ${tuan} tuần trọn được gộp.`,{idx,tuan,du},dayScene(s,n,{idx,tuan,du})));
  frames.push(f(6,"Xác định mã ngày mới",`(${idx} + ${du}) % 7 + 2 = ${moi}.`,{idx,tuan,du,moi},dayScene(s,n,{idx,tuan,du,moi})));
  frames.push(f(7,"Chọn cách in",moi===8?"Mã 8 là Chủ Nhật.":"Mã "+moi+" là ngày trong khoảng thứ 2..7.",{moi,du},dayScene(s,n,{idx,tuan,du,moi})));
  frames.push(f(moi===8?8:10,"In kết quả","In "+out+" đúng quy ước.",{moi,du,output:out},dayScene(s,n,{idx,tuan,du,moi,output:out})));
  return {output:out,frames};
 },
 quiz:[{prompt:"Ví dụ S = 2 là thứ Hai. Chỉ số s−2 bằng bao nhiêu?",answer:"0",why:"2−2=0. Thứ Hai là phần tử đầu của vòng."},{prompt:"N = 6, số ngày dư khi chia 7 bằng bao nhiêu?",answer:"6",why:"6<7, chưa đủ một tuần, dư 6 ngày."},{prompt:"Thứ Hai sau 6 ngày là ngày gì? Gõ đúng output.",answer:"CHU NHAT",why:"(0+6)%7+2 = 8, mã Chủ Nhật."}],
 mistake:{wrong:"moi = (idx + n - 1) % 7 + 2",why:"Tính ngày khai mạc là ngày thứ nhất làm lệch đi một ngày. Sau đúng 6 ngày kể từ thứ Hai là Chủ Nhật, không phải thứ Bảy.",input:"2\n6",wrongOutput:"THU 7"},
 challenge:{input:"8\n15",output:"THU 2",why:"Hai tuần trọn là 14 ngày; thêm 1 ngày từ Chủ Nhật đến Thứ Hai."},
 tests:[test("2\n6","CHU NHAT","Ví dụ 1."),test("5\n9","THU 7","Ví dụ 2."),test("2\n1","THU 3","Sau một ngày."),test("8\n1","THU 2","Quay từ cuối tuần về đầu."),test("7\n1","CHU NHAT","Thứ Bảy sang Chủ Nhật."),test("4\n7","THU 4","Đúng một tuần."),test("8\n7","CHU NHAT","Chủ Nhật sau một tuần."),test("2\n14","THU 2","Hai tuần đầy đủ."),test("6\n3","THU 2","Vượt mốc Chủ Nhật."),test("8\n1000000","THU 2","Biên lớn, 1 000 000 dư 1 khi chia 7.")]
};
const lessons={SH006,XK001,TG001};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
