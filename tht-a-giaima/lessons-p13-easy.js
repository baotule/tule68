/* Trang 13 kho 500: TU185, TT089, SH007. SVG theo nghĩa,
   số lượng thật ghi trên nhãn; gộp dải rõ ràng khi lớn. */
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
function lines(raw,n){const a=stripTerm(raw).split(/\r\n?|\n/);if(a.length!==n)throw Error("Cần đúng "+n+" dòng dữ liệu.");return a.map(s=>s.trim());}
function tokens(s,n){const a=s.trim().split(/\s+/);if(a.length!==n)throw Error("Cần đúng "+n+" số trên dòng.");return a;}
function bands(m,i,done){
 if(m<=8)return Array.from({length:m},(_,k)=>[k+1,k+1]);
 const cuts=new Set([1,2,3,m-1,m,m+1]);
 if(i!==null){cuts.add(i);cuts.add(i+1);}
 if(done>0&&done<m)cuts.add(done+1);
 const c=[...cuts].filter(z=>z>=1&&z<=m+1).sort((a,b)=>a-b);
 return c.slice(0,-1).map((a,j)=>[a,c[j+1]-1]);
}
function diagScene(m,{i=null,gia_tri=null,tong=null,done=0,skip=0,output=null}={}){
 let q=shell("TỔNG ĐƯỜNG CHÉO · BẢNG NHÂN VUÔNG","Ô hàng i, cột i có giá trị i×i; chỉ cộng đường chéo",P.teal);
 q+=chip(24,70,180,"CẠNH M",m,P.blue)+chip(215,70,180,"GIÁ TRỊ Ô CHÉO",gia_tri===null?"—":gia_tri,P.gold)+chip(406,70,210,"TỔNG ĐÃ CỘNG",tong===null?"—":tong,P.teal);
 q+=r(24,129,592,137,"#fff","#c7dce5",14);
 const b=bands(m,i,done),n=b.length,x0=78,y0=153,w=283,h=103,cw=w/n,ch=h/n;
 const label=z=>z[0]===z[1]?String(z[0]):z[0]+"–"+z[1];
 q+=t(38,145,m<=8?"Bảng theo từng ô":"Gộp dải hàng/cột (không tỷ lệ)",10,P.muted);
 b.forEach((z,j)=>{q+=t(x0+(j+.5)*cw,150,label(z),9,P.muted,"middle")+t(72,y0+(j+.5)*ch+3,label(z),9,P.muted,"end");});
 b.forEach((rr,row)=>b.forEach((cc,col)=>{
  const x=x0+col*cw,y=y0+row*ch,di=row===col,completed=di&&rr[1]<=done,single=rr[0]===rr[1]&&cc[0]===cc[1],active=di&&rr[0]===rr[1]&&rr[0]===i;
  q+=`<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="${completed?"#8fcbb6":active?"#f3d18a":di?"#deebf4":"#f1f6f9"}" stroke="#b8cfdb" stroke-width=".8" data-r0="${rr[0]}" data-r1="${rr[1]}" data-c0="${cc[0]}" data-c1="${cc[1]}" data-diagonal-count="${di?rr[1]-rr[0]+1:0}" data-completed-count="${completed?rr[1]-rr[0]+1:0}"/>`;
  if(single&&(m<=5||di))q+=t(x+cw/2,y+ch/2+3,rr[0]*cc[0],Math.min(10,Math.max(8,ch*.65)),P.ink,"middle");
  else if(di)q+=t(x+cw/2,y+ch/2+3,(rr[1]-rr[0]+1)+" ô",9,P.teal,"middle");
  if(active)q+=mark(`M ${x+1} ${y+1} H ${x+cw-1} V ${y+ch-1} H ${x+1} Z`,P.gold,2);
 }));
 q+=r(379,141,225,113,"#e4f1e9","#c4dcd1",10)+t(391,157,"Ô ĐANG XÉT",11,P.teal)+t(391,181,i===null?"—":"("+i+", "+i+")",20,P.ink)+t(391,213,i===null?"i chưa được chọn":i+" × "+i,16,P.muted)+t(391,239,gia_tri===null?"—":gia_tri,24,P.gold);
 const note=output!==null?"Đã cộng đúng "+m+" ô chéo. In "+output+".":skip>0?"Đã gộp "+skip+" ô chéo giữa; tổng vẫn chính xác.":"Xanh = ô chéo đã cộng; vàng = ô đang tính.";
 return q+footer(note,P.teal);
}
const TU185={
 metric:{key:"tong",label:"Tổng đường chéo"},
 hook:"Chỉ cộng M ô có số hàng bằng số cột, không cần dựng toàn bộ M×M bảng.",
 concept:[{title:"Bảng nhân vuông",text:"Ô hàng i cột j mang giá trị i×j. Cả hàng và cột chạy từ 1 đến M."},{title:"Đường chéo chính",text:"Đường chéo đi qua các ô (1,1), (2,2), …, (M,M). Giá trị lần lượt là 1×1, 2×2, …, M×M."},{title:"Cộng đúng một lần",text:"Duyệt i=1..M, tính i×i và cộng vào tổng. Không cần tính các ô lệch đường chéo."}],
 strategy:[{title:"Khởi tạo tổng",text:"Đọc M, đặt tổng bằng 0.",formula:"m = int(input()); tong = 0"},{title:"Duyệt đường chéo",text:"Lặp đúng M lượt từ i=1 đến M, mỗi lần tính giá trị một ô.",formula:"gia_tri = i * i"},{title:"Cộng và in",text:"Cộng mỗi giá trị vào tổng, in kết quả sau vòng lặp.",formula:"tong += gia_tri; print(tong)"}],
 python:"m = int(input())\ntong = 0\nfor i in range(1, m + 1):\n    gia_tri = i * i\n    tong += gia_tri\nprint(tong)",
 parse(raw){return int(lines(raw,1)[0],1,80,"M");},
 trace(m){
  range(m,1,80,"M");const frames=[];let i=null,gia_tri=null,tong=null,done=0;
  const add=(line,title,detail,vars,extra={})=>frames.push(f(line,title,detail,vars,diagScene(m,{i,gia_tri,tong,done,...extra})));
  add(1,"Đọc cạnh M","Bảng có "+m+" hàng, "+m+" cột.",{m});tong=0;add(2,"Khởi tạo tổng","Chưa cộng ô nào.",{m,tong});let last=0;
  for(i=1;i<=m;i++){
   gia_tri=i*i;const show=m<=10||i<=4||i>=m-2,skip=show?i-last-1:0;
   if(show){add(4,"Tính ô ("+i+","+i+")",(skip>0?"Đã cộng đủ "+skip+" ô giữa (gộp cảnh). ":"")+i+"×"+i+"="+gia_tri+".",{i,gia_tri,tong},{skip});last=i;}
   const before=tong;tong+=gia_tri;done=i;if(show)add(5,"Cộng ô chéo",`${before}+${gia_tri}=${tong}.`,{i,gia_tri,tong});
  }
  const out=String(tong);add(6,"In tổng đường chéo","In "+out+".",{tong,output:out},{i:null,gia_tri:null,output:out});return {output:out,frames};
 },
 quiz:[{prompt:"Ví dụ M=1, tọa độ ô chéo duy nhất là (1,1). Giá trị?",answer:"1",why:"1×1=1."},{prompt:"M=1 có bao nhiêu ô trên đường chéo?",answer:"1",why:"Chỉ ô hàng 1 cột 1."},{prompt:"Tổng đường chéo của M=1?",answer:"1",why:"Chỉ cộng giá trị 1."}],
 mistake:{wrong:"tong += i",why:"Đường chéo chứa tích i×i, không phải chỉ i. M=2, cách sai cộng 1+2=3 thay vì 1+4=5.",input:"2",wrongOutput:"3"},
 challenge:{input:"6",output:"91",why:"1+4+9+16+25+36=91."},
 tests:[test("1","1","Ví dụ 1."),test("2","5","Ví dụ 2."),test("3","14","Ba ô."),test("4","30","Bốn ô."),test("5","55","Năm ô."),test("8","204","Biên subtest."),test("10","385","Mười ô."),test("20","2870","Gộp cảnh."),test("79","167480","Sát biên."),test("80","173880","Biên lớn nhất.")]
};
function stamp(cx,cy){
 return `<g transform="translate(${cx} ${cy})"><rect x="-15" y="-14" width="30" height="28" rx="3" fill="#f7d981" stroke="#c29845" stroke-width="1.3" stroke-dasharray="2 2"/><circle r="7" fill="#fff0c5" stroke="#d1a247"/><path d="M0 -5 L2 -1 L6 -1 L3 2 L4 6 L0 4 L-4 6 L-3 2 L-6 -1 L-2 -1Z" fill="#d6a13c"/></g>`;
}
function notebook(cx,cy){
 return `<g transform="translate(${cx} ${cy})"><rect x="-17" y="-21" width="34" height="42" rx="5" fill="#8abdd9" stroke="#6c9aba"/><path d="M-10 -20 V20 M-5 -10 H11 M-5 -2 H11 M-5 6 H11 M-5 14 H11" stroke="#e1f1f8" stroke-width="2"/><rect x="-7" y="-17" width="19" height="7" rx="2" fill="#fff3c9"/></g>`;
}
function temScene(d,{tem=null,tien_le=null,vo=null,du=null,output=null}={}){
 const [s,k,m]=d;let q=shell("TÍCH TEM · ĐỔI VỞ THƯỞNG","Chỉ tiền trọn mốc K được tem, chỉ tem trọn nhóm M được vở",P.gold);
 q+=chip(24,70,180,"TỔNG TEM",tem===null?"—":tem,P.blue)+chip(215,70,180,"VỞ ĐỔI ĐƯỢC",vo===null?"—":vo,P.teal)+chip(406,70,210,"TEM CÒN DƯ",du===null?"—":du,P.gold);
 q+=r(24,129,592,137,"#fff","#c7dce5",14);
 q+=r(36,141,172,111,"#eef3f8","#cadce7",10)+t(48,158,"HÓA ĐƠN",11,P.muted)+t(48,179,s+" nghìn",String(s).length>6?16:20,P.blue)+t(48,200,k+" nghìn / tem",12,P.muted)+t(48,225,"Tiền lẻ: "+(tien_le===null?"—":tien_le),12,P.gold)+t(48,241,"(không được tem)",10,P.muted);
 q+=mark("M 211 195 H 224 M 218 190 L 224 195 L 218 200",P.teal,2.2);
 q+=r(226,141,171,111,"#fff3d9","#e1cca0",10)+stamp(250,176)+t(273,158,"TEM NHẬN",11,P.muted)+t(273,185,tem===null?"—":tem,String(tem).length>6?17:22,P.gold)+t(238,218,m+" tem / 1 vở",13,P.muted)+t(238,237,"Gom từng nhóm đủ M",10,P.muted);
 q+=mark("M 400 195 H 413 M 407 190 L 413 195 L 407 200",P.teal,2.2);
 q+=r(415,141,188,111,"#e3f2e9","#bfd9cb",10)+notebook(443,180)+t(472,159,"VỞ THƯỞNG",11,P.muted)+t(472,190,vo===null?"—":vo,22,P.teal)+t(427,220,"Tem giữ lại: "+(du===null?"—":du),13,P.gold)+t(427,237,"Dư nhỏ hơn M",10,P.muted);
 return q+footer(output!==null?"In "+output+" · số vở trước, số tem dư sau.":"Biểu tượng đại diện nhóm, số lượng thật ghi bên cạnh.",P.gold);
}
const TT089={
 metric:{key:"vo",label:"Số vở thưởng"},
 hook:"Đổi tiền thành tem bằng chia nguyên, rồi đổi tem thành vở bằng chia nguyên lần nữa.",
 concept:[{title:"Mỗi mốc tiền đủ K",text:"S nghìn chia cho K nghìn. Mỗi nhóm trọn K nhận một tem, phần tiền lẻ nhỏ hơn K không được tính."},{title:"Mỗi nhóm M tem",text:"Một quyển vở cần đúng M tem. Tính số nhóm tem đầy đủ bằng tem//M."},{title:"Tem dư giữ lại",text:"Phần tem chưa đủ M là tem%M. Không phải số dư của hóa đơn tiền."}],
 strategy:[{title:"Tính số tem",text:"Chia nguyên S cho K, lấy thương là số tem. Phần tiền lẻ không nhận tem.",formula:"tem = s // k; tien_le = s % k"},{title:"Tính số vở",text:"Chia số tem cho M, lấy thương là số vở.",formula:"vo = tem // m"},{title:"Tính tem dư",text:"Lấy số dư khi chia tem cho M, rồi in vo,du.",formula:"du = tem % m; print(vo, du)"}],
 python:"s, k, m = map(int, input().split())\ntem = s // k\ntien_le = s % k\nvo = tem // m\ndu = tem % m\nprint(vo, du)",
 parse(raw){const [a,b,c]=tokens(lines(raw,1)[0],3);return [int(a,1,1000000,"S"),int(b,1,1000,"K"),int(c,2,100,"M")];},
 trace(d){
  if(!Array.isArray(d)||d.length!==3)throw Error("Cần S, K, M.");const [s,k,m]=d;range(s,1,1000000,"S");range(k,1,1000,"K");range(m,2,100,"M");
  const tem=Math.floor(s/k),tien_le=s%k,vo=Math.floor(tem/m),du=tem%m,out=vo+" "+du;
  const frames=[
   f(1,"Đọc dữ liệu",`Hóa đơn ${s} nghìn, mỗi ${k} nghìn được tem; ${m} tem đổi một vở.`,{s,k,m},temScene(d)),
   f(2,"Đếm tem",`${s}//${k}=${tem} tem.`,{s,k,tem},temScene(d,{tem})),
   f(3,"Xét tiền lẻ",`${s}%${k}=${tien_le} nghìn không được tính tem.`,{s,k,tem,tien_le},temScene(d,{tem,tien_le})),
   f(4,"Đổi vở",`${tem}//${m}=${vo} quyển vở.`,{tem,m,vo},temScene(d,{tem,tien_le,vo})),
   f(5,"Tính tem giữ lại",`${tem}%${m}=${du} tem.`,{tem,m,vo,du},temScene(d,{tem,tien_le,vo,du})),
   f(6,"In kết quả","In "+out+".",{vo,du,output:out},temScene(d,{tem,tien_le,vo,du,output:out}))
  ];return {output:out,frames};
 },
 quiz:[{prompt:"Ví dụ hóa đơn 265 nghìn, K=20: được bao nhiêu tem?",answer:"13",why:"265//20=13; tiền dư5 không được tem."},{prompt:"13 tem, 4 tem đổi một vở: đổi được mấy vở?",answer:"3",why:"13//4=3."},{prompt:"Gõ hai số kết quả ví dụ 1.",answer:"3 1",why:"Đổi3 vở tốn12 tem, còn1 tem."}],
 mistake:{wrong:"du = s % m",why:"Dư tem phải chia tổng tem, không dùng tiền S. Hóa đơn100,K30,M4 có 3 tem; chưa đổi được vở, còn3 tem.",input:"100 30 4",wrongOutput:"0 0"},
 challenge:{input:"375 30 5",output:"2 2",why:"375//30=12 tem, 12//5=2 vở và dư2 tem."},
 tests:[test("265 20 4","3 1","Ví dụ 1."),test("150 25 3","2 0","Ví dụ 2."),test("1 1000 2","0 0","Chưa đủ mốc tiền."),test("20 20 2","0 1","Có một tem."),test("4 1 2","2 0","Đổi hết tem."),test("1000000 1 2","500000 0","Biên lớn."),test("999999 1 100","9999 99","Dư 99 tem."),test("100 30 4","0 3","Chưa đủ tem đổi vở."),test("99 25 2","1 1","Tiền lẻ không nhận tem."),test("100 25 2","2 0","Chia hết.")]
};
function cookie(cx,cy){
 return `<g transform="translate(${cx} ${cy})"><circle r="12" fill="#e8bf83" stroke="#b38d56" stroke-width="1.3"/><g fill="#93643c"><circle cx="-5" cy="-4" r="2"/><circle cx="4" cy="3" r="2"/><circle cx="2" cy="-6" r="1.8"/><circle cx="-5" cy="5" r="1.6"/></g></g>`;
}
function cakesScene(d,{tong=null,thuong=null,so_du=null,them=null,output=null}={}){
 const [a,b,c]=d;let q=shell("GỘP BÁNH CHIA TỔ · THƯƠNG VÀ DƯ","Chia đều nhiều nhất, nếu đã chia hết thì không mua thêm",P.gold);
 q+=chip(24,70,180,"TỔNG BÁNH",tong===null?"—":tong,P.blue)+chip(215,70,180,"BÁNH MỖI ĐỘI",thuong===null?"—":thuong,P.teal)+chip(406,70,210,"BÁNH CÒN DƯ",so_du===null?"—":so_du,P.gold);
 q+=r(24,129,592,137,"#fff","#c7dce5",14);
 q+=r(36,141,177,112,"#fff3de","#dfc99d",10)+cookie(59,177)+t(83,157,"LỚP 4A",11,P.muted)+t(83,182,a,21,P.gold)+cookie(59,224)+t(83,205,"LỚP 4B",11,P.muted)+t(83,229,b,21,P.gold);
 q+=mark("M 215 194 H 232 M 226 189 L 232 194 L 226 199",P.teal,2.1);
 q+=r(235,141,174,112,"#e3f2e9","#c4daca",10)+t(247,157,c+" đội",15,P.teal);
 q+=r(250,171,143,34,"#fff","#c3d9ca",8)+cookie(271,188)+t(292,192,"× "+(thuong===null?"—":thuong),String(thuong).length>6?15:18,P.ink);
 q+=t(247,221,"Mỗi đội nhận",11,P.muted)+t(247,239,"Dư: "+(so_du===null?"—":so_du),14,P.gold);
 q+=mark("M 411 194 H 428 M 422 189 L 428 194 L 422 199",P.teal,2.1);
 q+=r(431,141,172,112,"#e5eef7","#c8dbe7",10)+t(443,157,"CẦN BỔ SUNG",11,P.muted)+t(443,191,them===null?"—":them,27,P.blue)+t(443,217,them===0?"Đã chia vừa":them===null?"Chờ xét dư":"Để đến bội C kế tiếp",12,P.muted)+t(443,238,"Không mua thừa",10,P.muted);
 return q+footer(output!==null?"In "+output+" · bánh mỗi đội, bánh dư, bánh thêm ít nhất.":"Mỗi biểu tượng đại diện nhóm bánh; số lượng thật ghi trên nhãn.",P.gold);
}
const SH007={
 metric:{key:"them",label:"Bánh cần thêm"},
 hook:"Gộp bánh, chia đều lấy thương và dư; thêm ít nhất để tổng mới chia hết cho C.",
 concept:[{title:"Gộp hai lớp",text:"Tổng bánh ban đầu là A+B."},{title:"Chia đều nguyên",text:"Thương là số bánh tối đa mỗi đội nhận đều nhau; dư là số bánh không đủ chia cho tất cả C đội."},{title:"Bổ sung ít nhất",text:"Dư bằng 0 thì không mua thêm. Nếu dư r>0, cần C−r để hoàn thành nhóm C tiếp theo. Số bổ sung nhỏ hơn C."}],
 strategy:[{title:"Gộp tổng",text:"Đọc A, B, C và tính tong=A+B.",formula:"tong = a + b"},{title:"Tìm thương và dư",text:"Dùng chia nguyên và chia dư cho số đội C.",formula:"thuong = tong // c; so_du = tong % c"},{title:"Tìm phần thêm",text:"Khởi tạo thêm=0. Chỉ khi dư khác0 mới bổ sung C−dư. In cả ba số.",formula:"them = 0; if so_du != 0: them = c - so_du"}],
 python:"a = int(input())\nb = int(input())\nc = int(input())\ntong = a + b\nthuong = tong // c\nso_du = tong % c\nthem = 0\nif so_du != 0:\n    them = c - so_du\nprint(thuong, so_du, them)",
 parse(raw){return lines(raw,3).map((s,i)=>int(s,1,1000000,["A","B","C"][i]));},
 trace(d){
  if(!Array.isArray(d)||d.length!==3)throw Error("Cần A,B,C.");d.forEach((v,i)=>range(v,1,1000000,["A","B","C"][i]));const [a,b,c]=d,tong=a+b,thuong=Math.floor(tong/c),so_du=tong%c,them=so_du===0?0:c-so_du,out=thuong+" "+so_du+" "+them;
  const frames=[
   f(3,"Đọc hai lớp và số đội",`Có ${a} bánh và ${b} bánh, chia cho ${c} đội.`,{a,b,c},cakesScene(d)),
   f(4,"Gộp bánh",`${a}+${b}=${tong} bánh.`,{tong},cakesScene(d,{tong})),
   f(5,"Tính thương",`${tong}//${c}=${thuong} bánh mỗi đội.`,{tong,c,thuong},cakesScene(d,{tong,thuong})),
   f(6,"Tính số dư",`${tong}%${c}=${so_du} bánh còn dư.`,{tong,c,thuong,so_du},cakesScene(d,{tong,thuong,so_du})),
   f(7,"Khởi tạo phần thêm","Ban đầu them=0.",{thuong,so_du,them:0},cakesScene(d,{tong,thuong,so_du,them:0})),
   f(8,"Kiểm tra dư",so_du===0?"Dư0, không bổ sung.":"Còn dư, cần hoàn thành nhóm C tiếp theo.",{thuong,so_du,them:0},cakesScene(d,{tong,thuong,so_du,them:so_du===0?0:null}))
  ];
  if(so_du!==0)frames.push(f(9,"Tính số cần thêm",`${c}−${so_du}=${them} bánh.`,{c,thuong,so_du,them},cakesScene(d,{tong,thuong,so_du,them})));
  frames.push(f(10,"In ba số","In "+out+".",{thuong,so_du,them,output:out},cakesScene(d,{tong,thuong,so_du,them,output:out})));return {output:out,frames};
 },
 quiz:[{prompt:"Ví dụ 1: 14+11 bằng bao nhiêu bánh?",answer:"25",why:"Gộp hai lớp được25 bánh."},{prompt:"25 chia 6 dư bao nhiêu?",answer:"1",why:"6×4=24, dư1."},{prompt:"Gõ ba số kết quả của ví dụ 1.",answer:"4 1 5",why:"Mỗi đội4, dư1, bổ sung6−1=5."}],
 mistake:{wrong:"them = c - so_du",why:"Dư 0 thì tổng đã chia hết, không cần mua thêm C bánh. Ví dụ 30 chia5 dư0, them phải0.",input:"12\n18\n5",wrongOutput:"6 0 5"},
 challenge:{input:"18\n13\n7",output:"4 3 4",why:"31 chia7 được4, dư3. Cần thêm7−3=4."},
 tests:[test("14\n11\n6","4 1 5","Ví dụ 1."),test("12\n18\n5","6 0 0","Ví dụ 2."),test("1\n1\n1","2 0 0","Một đội."),test("1\n1\n3","0 2 1","Chưa đủ mỗi đội 1."),test("1\n1\n2","1 0 0","Chia hết."),test("1000000\n1000000\n1","2000000 0 0","Tổng lớn nhất, một đội."),test("1000000\n1000000\n1000000","2 0 0","Biên lớn cả ba."),test("999999\n1000000\n1000000","1 999999 1","Dư lớn nhất, chỉ thêm1."),test("1\n1\n1000000","0 2 999998","Rất nhiều đội."),test("3\n3\n4","1 2 2","Dư2, thêm2.")]
};
const lessons={TU185,TT089,SH007};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
