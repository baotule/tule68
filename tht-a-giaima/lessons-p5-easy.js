/* Trang 5 — ba bài gốc CS006, DS006, CK005. SVG thuần, biến thật,
   mô phỏng theo dòng Python và chỉ gộp lượt khi ghi rõ. */
(function(root){
"use strict";
const P={ink:"#173b54",muted:"#46697d",blue:"#2d66bb",teal:"#14796a",gold:"#a76725",red:"#a84151",purple:"#77519d"};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"})[c]);
const t=(x,y,v,size=16,color=P.ink,anchor="start",weight=700)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${esc(v)}</text>`;
const r=(x,y,w,h,fill,stroke="none",rx=11)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/>`;
const l=(x1,y1,x2,y2,color,width=2,dash="")=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}" stroke-linecap="round" ${dash?'stroke-dasharray="'+dash+'"':""}/>`;
const mark=(d,color,width=2.5)=>`<path d="${d}" class="cross-highlight" data-draw="true" pathLength="1" fill="none" stroke="${color}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars:{...vars},svg});
const test=(input,output,why)=>({input,output,why});
const shell=(header,sub,accent)=>r(1,1,638,318,"#edf6fa","#bdd5e5",24)+r(24,18,7,30,accent,"none",4)+t(44,39,header,19,accent)+t(44,57,sub,12,P.muted);
const chip=(x,y,w,title,value,accent)=>r(x,y,w,47,"#fff","#c5dce8",11)+t(x+10,y+15,title,11,P.muted)+t(x+10,y+36,value,String(value).length>12?15:String(value).length>9?17:21,accent);
const footer=(v,accent=P.teal)=>r(24,277,592,28,"#fff","#c7dce6",9)+t(320,295,v,12,accent,"middle");
function range(x,min,max,label){if(!Number.isSafeInteger(x)||x<min||x>max)throw Error(label+" phải từ "+min+" đến "+max+".");return x;}
function integer(raw,min,max,label){if(typeof raw!=="string")throw Error("Nhập một dòng số.");const z=raw.endsWith("\r\n")?raw.slice(0,-2):raw.endsWith("\n")||raw.endsWith("\r")?raw.slice(0,-1):raw;if(/[\r\n]/.test(z)||!/^\d+$/.test(z.trim()))throw Error("Nhập đúng một dòng chứa "+label+" nguyên dương.");return range(Number(z.trim()),min,max,label);}
function mirrorScene(s,{do_dai=null,dao=null,hop=null,output=null}={}){
 let v=shell("THẺ SỐ ĐỐI XỨNG · SO ĐỌC XUÔI VÀ NGƯỢC","Giữ nguyên thứ tự chữ số; số 0 ở đầu bản đảo vẫn phải xuất hiện",P.purple);
 v+=chip(24,70,180,"SỐ BAN ĐẦU",s,P.purple)+chip(215,70,180,"ĐỘ DÀI",do_dai===null?"—":do_dai,P.blue)+chip(406,70,210,"KẾT QUẢ SO",hop===null?"—":hop?"Giống nhau":"Khác nhau",hop===false?P.red:P.teal);
 v+=r(24,129,592,137,"#fff","#c6dce7",14)+t(36,154,"XUÔI",11,P.muted)+t(36,235,"NGƯỢC",11,P.muted);
 const dx=Math.min(62,450/s.length),start=338-(s.length-1)*dx/2,x=j=>start+j*dx;
 for(let i=0;i<s.length;i++){
  const ok=hop!==null?s[i]===dao[i]:null,color=ok===null?P.blue:ok?P.teal:P.red,fill=ok===null?"#e4edf8":ok?"#dcefe3":"#fae0e4";
  v+=r(x(i)-dx*.41,139,dx*.82,31,fill,color,7)+t(x(i),161,s[i],21,P.ink,"middle");
  if(dao!==null){
   v+=r(x(i)-dx*.41,221,dx*.82,31,fill,color,7)+t(x(i),243,dao[i],21,P.ink,"middle");
   if(hop===null){
    // The reverse mapping is exactly source index i → n−1−i.
    const dst=x(s.length-1-i);
    v+=mark(`M ${x(i)} 173 L ${dst} 218`,i%2?"#a290ce":"#7baebf",1.6);
   }else{
    v+=mark(`M ${x(i)} 173 V 218`,color,2.4);
    v+=r(x(i)-11,185,22,20,ok?"#d9f0df":"#f9dce2",color,5)+t(x(i),199,ok?"=":"≠",13,color,"middle");
   }
  }else v+=r(x(i)-dx*.41,221,dx*.82,31,"#f2f6fa","#d1e0e9",7)+t(x(i),242,"?",16,P.muted,"middle");
 }
 if(hop===null)v+=l(84,203,592,203,"#b9c9d8",1,"4 5");
 const note=output!==null?"Kết luận "+output+" · "+(output==="YES"?"đọc xuôi và đọc ngược giống hệt.":"có ít nhất một vị trí khác nhau."):dao===null?"Chưa đảo thẻ.":hop===null?"Nét nối biểu thị vị trí chuyển khi đảo ngược.":"So sánh từng vị trí của hai dãy; ô đỏ là cặp lệch.";
 return v+footer(note,hop===false?P.red:P.purple);
}
const CS006={
 metric:{key:"do_dai",label:"Số chữ số"},
 hook:"Nhìn cùng một chiếc thẻ từ hai chiều: mọi chữ số phải khớp đúng vị trí.",
 concept:[{title:"Đọc xuôi và đọc ngược",text:"Số đối xứng là số đọc từ trái qua phải giống hệt đọc từ phải qua trái."},{title:"Chữ số 0 vẫn là chữ số",text:"Khi đảo xâu, giữ đủ các vị trí. Số 1000 đảo thành xâu 0001, không được xóa các chữ số 0 của bản đảo."},{title:"Khớp toàn bộ",text:"Cần so sánh cả dãy, không chỉ chữ số đầu và cuối. Số có một chữ số luôn đối xứng."}],
 strategy:[{title:"Đọc và đổi sang xâu",text:"Đọc số nguyên dương rồi chuyển thành xâu chứa các chữ số đúng thứ tự.",formula:"s = str(int(input()))"},{title:"Đảo ngược",text:"Trong Python, cách viết s[::-1] là lấy xâu theo bước −1, nghĩa là đọc từ cuối về đầu.",formula:"dao = s[::-1]"},
 {title:"So sánh toàn xâu",text:"Cả hai xâu phải giống hệt nhau theo mọi vị trí. Nếu bằng nhau in YES, ngược lại in NO.",formula:"hop_le = s == dao"}],
 python:"s = str(int(input()))\ndo_dai = len(s)\ndao = s[::-1]\nhop_le = s == dao\nprint('YES' if hop_le else 'NO')",
 parse(raw){return String(integer(raw,1,1000000,"N"));},
 trace(s){
  if(typeof s!=="string"||String(range(Number(s),1,1000000,"N"))!==s)throw Error("N phải là số nguyên dương.");
  const frames=[],do_dai=s.length,dao=Array.from(s).reverse().join(""),hop_le=s===dao,out=hop_le?"YES":"NO";
  frames.push(frame(1,"Đọc thẻ số","Đọc số "+s+", giữ các chữ số thành một xâu.",{s},mirrorScene(s)));
  frames.push(frame(2,"Đếm số chữ số","Xâu có "+do_dai+" chữ số.",{s,do_dai},mirrorScene(s,{do_dai})));
  frames.push(frame(3,"Đọc ngược","Đảo từ phải sang trái được "+dao+". Nét nối chỉ nguồn gốc từng chữ số.",{s,do_dai,dao},mirrorScene(s,{do_dai,dao})));
  frames.push(frame(4,"So sánh hai xâu",`So ${s} với ${dao}: ${hop_le?"mọi vị trí đều khớp.":"có ít nhất một vị trí không khớp."}`,{s,do_dai,dao,hop_le},mirrorScene(s,{do_dai,dao,hop:hop_le})));
  frames.push(frame(5,"In kết quả","In "+out+".",{s,do_dai,dao,hop_le,output:out},mirrorScene(s,{do_dai,dao,hop:hop_le,output:out})));
  return {output:out,frames};
 },
 quiz:[{prompt:"Ví dụ 12321 có bao nhiêu chữ số?",answer:"5",why:"Gồm năm vị trí: 1, 2, 3, 2, 1."},{prompt:"Đảo ngược xâu 12321 được gì?",answer:"12321",why:"Đọc từng chữ số theo chiều ngược vẫn nhận lại cùng xâu."},{prompt:"Hai xâu giống nhau thì in gì?",answer:"YES",why:"Khớp mọi vị trí, nên số là đối xứng."}],
 mistake:{wrong:"print('YES' if s[0] == s[-1] else 'NO')",why:"Chỉ so hai đầu. Với 1231, hai đầu đều là 1 nhưng chữ số 2 và 3 không đối xứng.",input:"1231",wrongOutput:"YES"},
 challenge:{input:"456654",output:"YES",why:"Đọc ngược đúng bằng số ban đầu 456654."},
 tests:[test("12321","YES","Ví dụ 1."),test("1234","NO","Ví dụ 2."),test("1","YES","Biên nhỏ, một chữ số."),test("10","NO","Bản đảo là 01."),test("11","YES","Hai chữ số giống."),test("100","NO","Bản đảo 001."),test("1001","YES","Hai số 0 ở giữa."),test("999999","YES","Sáu chữ số giống."),test("123321","YES","Số chẵn chữ số đối xứng."),test("1000000","NO","Biên lớn, bản đảo 0000001.")]
};
function layersScene(n,{i=null,khoi=null,tong=null,done=0,skipped=0,output=null}={}){
 let v=shell("MÔ HÌNH THÁP GỖ · TỔNG BÌNH PHƯƠNG","Tầng i có i hàng, mỗi hàng i khối lập phương",P.gold);
 v+=chip(24,70,180,"SỐ TẦNG CẦN XẾP",n,P.blue)+chip(215,70,180,"KHỐI Ở TẦNG i",khoi===null?"—":khoi,P.gold)+chip(406,70,210,"TỔNG ĐÃ CỘNG",tong===null?"—":tong,P.teal);
 v+=r(24,129,300,137,"#fff","#c7dce5",14)+r(334,129,282,137,"#fff","#c7dce5",14);
 v+=t(36,149,"CÁC TẦNG ĐÃ CỘNG",12,P.muted);
 let rows=done<=4?Array.from({length:done},(_,j)=>j+1):[1,2,done-1,done];
 rows.forEach((j,k)=>{
   const y=158+k*24,w=27+Math.min(48,k*12);
   // Isometric slab icon is symbolic, values in the label are exact.
   v+=`<path d="M 42 ${y+8} L ${42+w} ${y-1} L ${52+w} ${y+5} L 52 ${y+14} Z" fill="#edc78a" stroke="#be935c"/><path d="M 52 ${y+14} L ${52+w} ${y+5} V ${y+10} L 52 ${y+19}Z" fill="#ca9d64" stroke="#be935c"/>`;
   v+=t(130,y+13,"Tầng "+j,12,P.muted)+t(309,y+13,j*j,16,P.gold,"end");
 });
 if(done===0)v+=t(174,207,"Chưa cộng tầng nào",16,P.muted,"middle");
 if(done>4)v+=t(179,259,"Gộp "+(done-4)+" tầng giữa",11,P.muted,"middle");
 v+=t(348,149,i===null?"MẶT TẦNG":"MẶT TẦNG "+i,12,P.muted);
 if(i!==null){
   const gx=421,gy=159,size=94;
   if(i<=8){
    const step=size/i;
    for(let y=0;y<i;y++)for(let x=0;x<i;x++)v+=`<rect x="${gx+x*step}" y="${gy+y*step}" width="${step}" height="${step}" fill="${(x+y)%2?"#f0c98e":"#e8b979"}" stroke="#b78954" stroke-width=".9" data-cell-count="1"/>`;
   }else v+=`<rect x="${gx}" y="${gy}" width="${size}" height="${size}" rx="5" fill="#eac68b" stroke="#b58952" data-cell-count="${i*i}" data-compressed="true"/>`+t(gx+size/2,gy+37,"DẢI GỘP",11,P.muted,"middle")+t(gx+size/2,gy+64,i*i,String(i*i).length>6?14:19,P.gold,"middle");
   v+=mark(`M ${gx} ${gy-5} H ${gx+size} M ${gx-5} ${gy} V ${gy+size}`,P.teal,2);
   v+=t(gx+size/2,gy-8,i+" cột",10,P.teal,"middle")+t(414,gy+size/2+3,i,11,P.teal,"end")+t(525,gy+size/2+3,i<=8?"ô thật":"khối",11,P.muted);
   if(i>8)v+=t(573,250,"không tỉ lệ",10,P.muted,"middle");
 }else v+=t(473,207,"Chưa chọn tầng",16,P.muted,"middle");
 const note=output!==null?"Đã cộng đủ "+n+" tầng: "+output+" khối.":skipped>0?"Đã gộp "+skipped+" lượt giữa, vẫn cộng đầy đủ.":khoi!==null?`Tầng ${i}: ${i} × ${i} = ${khoi} khối.`:"Mỗi tầng được cộng đúng một lần.";
 return v+footer(note,P.gold);
}
const DS006={
 metric:{key:"tong",label:"Tổng khối gỗ"},
 hook:"Từng tầng là hình vuông; đếm i×i khối của tầng i và cộng đủ các tầng.",
 concept:[{title:"Hình vuông của mỗi tầng",text:"Tầng 1 gồm 1×1 khối, tầng 2 gồm 2×2, tầng 3 gồm 3×3. Tầng i có i×i khối."},{title:"Biến tổng",text:"Bắt đầu tổng bằng 0. Mỗi tầng được tính một lần rồi cộng vào tổng."},{title:"Đến cả tầng cuối",text:"Duyệt i từ 1 cho đến N (bao gồm N). Python range(1,n+1) có đúng N lượt."}],
 strategy:[{title:"Khởi tạo",text:"Đọc số tầng cần xếp, đặt tổng khối gỗ bằng 0.",formula:"n = int(input()); tong = 0"},{title:"Tính và cộng tầng",text:"Lặp mỗi i từ 1 tới N, tính số khối i×i rồi cộng vào tổng đang có.",formula:"khoi = i * i; tong += khoi"},{title:"In kết quả",text:"Khi hết vòng lặp, tổng chứa đủ mọi tầng. Đến 10 000 tầng vẫn chỉ cần một vòng lặp đơn.",formula:"print(tong)"}],
 python:"n = int(input())\ntong = 0\nfor i in range(1, n + 1):\n    khoi = i * i\n    tong += khoi\nprint(tong)",
 parse(raw){return integer(raw,1,10000,"N");},
 trace(n){
  range(n,1,10000,"N");const frames=[];let tong=null,i=null,khoi=null,done=0;
  const add=(line,title,detail,vars,extra={})=>frames.push(frame(line,title,detail,vars,layersScene(n,{i,khoi,tong,done,...extra})));
  add(1,"Đọc số tầng",`Mô hình cần ${n} tầng, từ tầng 1 đến tầng ${n}.`,{n});tong=0;add(2,"Khởi tạo tổng","Chưa xếp tầng nào, tổng bằng 0.",{n,tong});
  let lastShown=0;
  for(i=1;i<=n;i++){
   khoi=i*i;const show=n<=10||i<=4||i>=n-2,skipped=show?i-lastShown-1:0;
   if(show){add(4,"Tính khối ở tầng "+i,(skipped>0?`Đã xử lý đầy đủ ${skipped} tầng ở giữa; `:"")+`${i} × ${i} = ${khoi} khối.`,{n,i,khoi,tong},{skipped});lastShown=i;}
   const before=tong;tong+=khoi;done=i;
   if(show)add(5,"Cộng tầng vào tổng",`${before} + ${khoi} = ${tong}.`,{n,i,khoi,tong});
  }
  i=n;const out=String(tong);
  add(6,"In kết quả","Tổng khối gỗ của "+n+" tầng là "+out+".",{n,i,khoi,tong,output:out},{output:out});
  return {output:out,frames};
 },
 quiz:[{prompt:"Tầng 2 có bao nhiêu khối?",answer:"4",why:"2 hàng × 2 khối mỗi hàng = 4."},{prompt:"Tầng 3 có bao nhiêu khối?",answer:"9",why:"3×3 = 9."},{prompt:"Mô hình 3 tầng có tổng bao nhiêu khối?",answer:"14",why:"1+4+9 = 14."}],
 mistake:{wrong:"for i in range(1, n):\n    tong += i * i",why:"range(1,n) dừng trước n, quên tầng cuối. N=3 chỉ cộng 1+4=5, thiếu 9.",input:"3",wrongOutput:"5"},
 challenge:{input:"7",output:"140",why:"1+4+9+16+25+36+49 = 140."},
 tests:[test("3","14","Ví dụ 1."),test("5","55","Ví dụ 2."),test("1","1","Tầng nhỏ nhất."),test("2","5","Hai tầng."),test("4","30","Bốn tầng."),test("6","91","Sáu tầng."),test("10","385","Mười tầng."),test("100","338350","Biên subtest."),test("1000","333833500","Trường hợp 1.000 tầng."),test("10000","333383335000","Biên lớn nhất.")]
};
const NAMES=["AN","BINH","CHI","DUNG"],VN=["An","Bình","Chi","Dũng"],COLOR=[P.blue,P.teal,P.gold,P.purple],FILLS=["#e1edf9","#dff1e7","#faedcf","#eee5f8"];
function person(x,y,i,active){
 return `<g transform="translate(${x} ${y})"><circle cy="-8" r="10" fill="${active?"#fff3ce":"#f7d9b7"}" stroke="#c6a181" stroke-width="1.1"/><path d="M-14 10 Q-14 0 0 0 Q14 0 14 10 V16 H-14Z" fill="${COLOR[i]}"/><path d="M-9 -13 Q-5 -22 5 -17 Q9 -15 10 -9 Q1 -11 -4 -15Z" fill="#38566b"/></g>`;
}
function dutyScene(n,{foundList=false,offset=null,vong=null,vi_tri=null,output=null}={}){
 let v=shell("LỊCH TRỰC NHẬT · VÒNG BỐN NGƯỜI","Ngày 1 là An, sau đó Bình → Chi → Dũng → An",P.teal);
 v+=chip(24,70,180,"NGÀY CẦN TÌM",n,P.blue)+chip(215,70,180,"VÒNG ĐÃ QUA",vong===null?"—":vong,P.teal)+chip(406,70,210,"VỊ TRÍ 0…3",vi_tri===null?"—":vi_tri,P.gold);
 v+=r(24,127,592,139,"#fff","#c7dce5",15);
 // Four cards on a loop: the arrows preserve exact rotation order.
 const pos=[[172,153],[448,153],[448,228],[172,228]];
 if(foundList){
  v+=l(247,155,373,155,"#aac7d4",2,"4 5")+l(448,178,448,199,"#aac7d4",2,"4 5")+l(373,229,247,229,"#aac7d4",2,"4 5")+l(172,199,172,178,"#aac7d4",2,"4 5");
  // Arrowheads show orientation even before the target is found.
  v+=mark("M 364 150 L 373 155 L 364 160 M 443 190 L 448 199 L 453 190 M 256 224 L 247 229 L 256 234 M 167 187 L 172 178 L 177 187","#78a6b8",2);
  if(vi_tri!==null){
   const routes=["M 247 155 H 373","M 448 178 V 199","M 373 229 H 247"];
   for(let k=0;k<vi_tri;k++)v+=mark(routes[k],P.gold,3);
  }
 }
 pos.forEach(([x,y],k)=>{
   const active=vi_tri===k&&foundList;
   v+=r(x-75,y-19,150,40,active?"#f8e2ac":foundList?FILLS[k]:"#f3f7fa",active?"#d29b40":"#c4d8e0",10);
   if(foundList){v+=person(x-46,y-2,k,active)+t(x-22,y+1,VN[k],15,active?P.gold:COLOR[k])+t(x-22,y+15,"vị trí "+k,10,P.muted);if(active)v+=mark(`M ${x-70} ${y-14} H ${x+70} V ${y+16} H ${x-70} Z`,P.gold,2);}
   else v+=t(x,y+5,"?",20,P.muted,"middle");
 });
 v+=r(263,173,116,38,"#edf6fa","#c9dce4",11)+t(321,187,"4 NGÀY",10,P.muted,"middle")+t(321,203,offset===null?"1 vòng":offset+" ngày trước N",offset!==null&&offset>99999?9:11,P.ink,"middle");
 const note=output!==null?"Người trực ngày "+n+": "+VN[NAMES.indexOf(output)]+" · in "+output+".":vi_tri!==null?"Đi thêm "+vi_tri+" vị trí từ An sau khi gộp "+vong+" vòng.":vong!==null?"Gộp "+vong+" chu kỳ 4 ngày đầy đủ trước ngày N.":offset!==null?"Có "+offset+" ngày đứng trước ngày thứ "+n+".":"Mỗi chu kỳ có 4 người theo đúng thứ tự.";
 return v+footer(note,P.teal);
}
const CK005={
 metric:{key:"vi_tri",label:"Vị trí trong vòng"},
 hook:"Ngày thứ N không cần đếm từng ngày: quay về đúng một trong bốn vị trí.",
 concept:[{title:"Thứ tự không đổi",text:"Ngày 1 là An, 2 là Bình, 3 là Chi, 4 là Dũng; ngày 5 lại An."},{title:"Chỉ số từ 0",text:"Danh sách Python bắt đầu từ 0: An ở vị trí 0, Bình 1, Chi 2, Dũng 3. Cần trừ 1 khỏi số thứ tự ngày."},{title:"Chu kỳ bốn ngày",text:"Mỗi 4 ngày lại về vị trí cũ. (N−1)%4 cho biết vị trí của ngày thứ N trong vòng, từ 0 đến 3."}],
 strategy:[{title:"Lưu tên theo thứ tự",text:"Đọc N rồi lưu danh sách tên không dấu in hoa, đúng đề.",formula:"ten = ['AN', 'BINH', 'CHI', 'DUNG']"},{title:"Bỏ ngày hiện tại khỏi phần trước",text:"Có N−1 ngày đứng trước ngày N. Chia cho 4 được số vòng trọn trước ngày hiện tại, lấy dư được vị trí.",formula:"offset = n - 1; vong = offset // 4; vi_tri = offset % 4"},{title:"Tra vị trí và in",text:"Dùng vị trí 0..3 để lấy đúng tên trong danh sách; không cần lặp tới N.",formula:"print(ten[vi_tri])"}],
 python:"n = int(input())\nten = ['AN', 'BINH', 'CHI', 'DUNG']\noffset = n - 1\nvong = offset // 4\nvi_tri = offset % 4\nprint(ten[vi_tri])",
 parse(raw){return integer(raw,1,1000000,"N");},
 trace(n){
  range(n,1,1000000,"N");const frames=[],offset=n-1,vong=Math.floor(offset/4),vi_tri=offset%4,out=NAMES[vi_tri];
  frames.push(frame(1,"Đọc ngày cần tìm","Cần tìm người trực ngày thứ "+n+".",{n},dutyScene(n)));
  frames.push(frame(2,"Lập vòng trực","Lưu thứ tự An, Bình, Chi, Dũng theo đúng bốn vị trí.",{ten:NAMES.join(", ")},dutyScene(n,{foundList:true})));
  frames.push(frame(3,"Đổi ngày sang mốc 0",`${n} − 1 = ${offset} ngày đứng trước ngày cần tìm.`,{n,offset},dutyScene(n,{foundList:true,offset})));
  frames.push(frame(4,"Đếm vòng trọn trước ngày N",`${offset} // 4 = ${vong} vòng trọn. Mỗi vòng quay về An.`,{n,offset,vong},dutyScene(n,{foundList:true,offset,vong})));
  frames.push(frame(5,"Lấy vị trí trong vòng",`${offset} % 4 = ${vi_tri}. Vị trí ${vi_tri} thuộc ${VN[vi_tri]}.`,{n,offset,vong,vi_tri},dutyScene(n,{foundList:true,offset,vong,vi_tri})));
  frames.push(frame(6,"In tên không dấu","In "+out+" theo đúng quy ước.",{n,offset,vong,vi_tri,output:out},dutyScene(n,{foundList:true,offset,vong,vi_tri,output:out})));
  return {output:out,frames};
 },
 quiz:[{prompt:"Ví dụ N=6: trước ngày 6 có bao nhiêu ngày?",answer:"5",why:"6−1=5. Ngày 1 ứng với chỉ số 0."},{prompt:"5 chia 4 dư bao nhiêu?",answer:"1",why:"Đủ một vòng 4 ngày, dư 1 vị trí."},{prompt:"Bạn ở vị trí 1 là ai? Gõ theo output.",answer:"BINH",why:"Danh sách chỉ số 0 là AN, 1 là BINH."}],
 mistake:{wrong:"vi_tri = n % 4\nprint(ten[vi_tri])",why:"Quên chuyển ngày thứ nhất sang chỉ số 0. Với N=4, chia dư 0 sẽ in AN sai; ngày 4 thuộc Dũng.",input:"4",wrongOutput:"AN"},
 challenge:{input:"37",output:"AN",why:"36 ngày trước ngày 37 là 9 vòng đủ; vị trí dư bằng 0, An."},
 tests:[test("6","BINH","Ví dụ 1."),test("12","DUNG","Ví dụ 2."),test("1","AN","Ngày đầu."),test("2","BINH","Vị trí 1."),test("3","CHI","Vị trí 2."),test("4","DUNG","Cuối vòng đầu tiên."),test("5","AN","Về đầu vòng mới."),test("1000","DUNG","Biên subtest."),test("999999","CHI","Sát biên."),test("1000000","DUNG","Biên lớn nhất.")]
};
const lessons={CS006,DS006,CK005};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
