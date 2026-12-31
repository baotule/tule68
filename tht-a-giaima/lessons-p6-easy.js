/* Trang 6, ba bài gốc CS007, DS003, TG005. SVG theo biến thật; không
   dùng thư viện, không thay lời giải nguồn hoặc đổi độ khó của đề. */
(function(root){
"use strict";
const P={ink:"#173b54",muted:"#46697d",blue:"#2966bd",teal:"#137a68",gold:"#a76825",red:"#a24151",purple:"#77529d"};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"})[c]);
const t=(x,y,v,size=16,c=P.ink,anchor="start",weight=700)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${c}" text-anchor="${anchor}" font-weight="${weight}">${esc(v)}</text>`;
const r=(x,y,w,h,fill,stroke="none",rx=10)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/>`;
const l=(x1,y1,x2,y2,color,width=2,dash="")=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}" stroke-linecap="round" ${dash?'stroke-dasharray="'+dash+'"':""}/>`;
const mark=(d,color,width=2.5)=>`<path d="${d}" class="cross-highlight" data-draw="true" pathLength="1" fill="none" stroke="${color}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
const f=(line,title,detail,vars,svg)=>({line,title,detail,vars:{...vars},svg});
const test=(input,output,why)=>({input,output,why});
const shell=(title,sub,c)=>r(1,1,638,318,"#edf6fa","#bdd5e5",24)+r(24,18,7,30,c,"none",4)+t(44,39,title,19,c)+t(44,57,sub,12,P.muted);
const chip=(x,y,w,title,value,c)=>r(x,y,w,47,"#fff","#c5dce8",11)+t(x+10,y+15,title,11,P.muted)+t(x+10,y+36,value,String(value).length>12?15:String(value).length>9?17:21,c);
const footer=(v,c=P.teal)=>r(24,277,592,28,"#fff","#c7dce6",9)+t(320,295,v,12,c,"middle");
function range(n,min,max,label){if(!Number.isSafeInteger(n)||n<min||n>max)throw Error(label+" phải từ "+min+" đến "+max+".");return n;}
function integer(raw,min,max,label){
 if(typeof raw!=="string")throw Error("Nhập một dòng số.");
 const z=raw.endsWith("\r\n")?raw.slice(0,-2):raw.endsWith("\n")||raw.endsWith("\r")?raw.slice(0,-1):raw;
 if(/[\r\n]/.test(z)||!/^\d+$/.test(z.trim()))throw Error("Nhập đúng một dòng chứa "+label+" nguyên dương.");
 return range(Number(z.trim()),min,max,label);
}
function extremaScene(s,{i=-1,cs=null,lon=null,nho=null,done=-1,output=null}={}){
 let q=shell("CỰC TRỊ CHỮ SỐ · GIỮ HAI MỐC","Mỗi cột là một chữ số, độ cao biểu thị giá trị 0 đến 9",P.blue);
 q+=chip(24,70,180,"CHỮ SỐ ĐANG XÉT",cs===null?"—":cs,P.blue)+chip(215,70,180,"LỚN NHẤT",lon===null?"—":lon===-1?"−1 (mốc)":lon,P.gold)+chip(406,70,210,"NHỎ NHẤT",nho===null?"—":nho===10?"10 (mốc)":nho,P.teal);
 q+=r(24,128,592,139,"#fff","#c6dce7",13);
 const a=Array.from(s,Number),n=a.length,dx=Math.min(79,500/n),start=320-(n-1)*dx/2,base=240;
 for(const z of [0,3,6,9]){const y=base-z*10;q+=l(38,y,601,y,"#e1eaf0",1,"4 5")+t(42,y-2,z,10,P.muted);}
 for(let j=0;j<n;j++){
  const x=start+j*dx,v=a[j],visited=j<=done,active=j===i,w=dx*.63,h=10*v;
  if(active)q+=r(x-w/2-4,134,w+8,126,"#e8f1fa","#96b7d7",10);
  let color=visited?"#8eb9c3":"#d8e4ed";
  if(visited&&lon===v&&nho===v)color="#bd9cc8";else if(visited&&lon===v)color="#e9bb65";else if(visited&&nho===v)color="#7ac3af";
  if(h>0)q+=r(x-w/2,base-h,w,h,color,active?P.blue:"#c4d5dd",6);
  else q+=l(x-w/2,base,x+w/2,base,active?P.blue:color,4);
  q+=t(x,Math.max(146,base-h-4),v,17,P.ink,"middle",800)+t(x,259,"#"+(j+1),10,P.muted,"middle");
  if(active)q+=mark(`M ${x-w/2-2} 138 H ${x+w/2+2} V 260 H ${x-w/2-2} Z`,P.blue,2);
 }
 const note=output!==null?"Vàng = mốc lớn nhất; xanh = mốc nhỏ nhất; tím = cả hai mốc trùng.":lon===-1||nho===10?"−1 và 10 chỉ là mốc khởi tạo, không phải chữ số kết quả.":"Màu của các cột đã xét theo hai mốc đang giữ.";
 return q+footer(note,P.blue);
}
const CS007={
 metric:{key:"lon_nhat",label:"Mốc lớn nhất"},
 hook:"Duyệt từng chữ số, giữ hai mốc cao nhất và thấp nhất; chữ số 0 cũng được tính.",
 concept:[{title:"Mỗi chữ số là một giá trị",text:"Số N được tạo bởi các chữ số 0..9. Không so cả số N, chỉ đọc từng chữ số."},{title:"Khởi tạo ngoài khoảng chữ số",text:"Mốc lớn nhất ban đầu là −1, nhỏ nhất là 10. Chữ số thật đầu tiên sẽ thay cả hai mốc."},{title:"Cập nhật độc lập",text:"Nếu chữ số mới lớn hơn mốc lớn thì cập nhật mốc lớn. Nếu nhỏ hơn mốc nhỏ thì cập nhật mốc nhỏ. Sau khi xét hết, hai mốc là kết quả."}],
 strategy:[{title:"Tách từng chữ số",text:"Đổi số nguyên dương thành xâu, rồi đổi ký tự ở mỗi vị trí thành một chữ số nguyên.",formula:"s = str(int(input())); cs = int(s[i])"},{title:"Giữ mốc cao và thấp",text:"Mốc cao khởi tạo −1 và mốc thấp 10. Dùng hai câu if riêng vì chữ số đầu tiên sẽ cập nhật cả hai.",formula:"if cs > lon_nhat: lon_nhat = cs; if cs < nho_nhat: nho_nhat = cs"},{title:"In đúng thứ tự",text:"Sau vòng lặp, in chữ số lớn nhất trước, chữ số nhỏ nhất sau.",formula:"print(lon_nhat, nho_nhat)"}],
 python:"s = str(int(input()))\nlon_nhat = -1\nnho_nhat = 10\nfor i in range(len(s)):\n    cs = int(s[i])\n    if cs > lon_nhat:\n        lon_nhat = cs\n    if cs < nho_nhat:\n        nho_nhat = cs\nprint(lon_nhat, nho_nhat)",
 parse(raw){return String(integer(raw,10,1000000,"N"));},
 trace(s){
  if(typeof s!=="string"||String(range(Number(s),10,1000000,"N"))!==s)throw Error("N phải có ít nhất hai chữ số.");
  const frames=[];let lon_nhat=null,nho_nhat=null,i=-1,cs=null,done=-1;
  const add=(line,title,detail,vars,extra={})=>frames.push(f(line,title,detail,vars,extremaScene(s,{i,cs,lon:lon_nhat,nho:nho_nhat,done,...extra})));
  add(1,"Đọc số","Đọc mã "+s+", có "+s.length+" chữ số.",{s});
  lon_nhat=-1;add(2,"Khởi tạo mốc lớn","Mọi chữ số đều lớn hơn −1.",{s,lon_nhat});
  nho_nhat=10;add(3,"Khởi tạo mốc nhỏ","Mọi chữ số đều nhỏ hơn 10.",{s,lon_nhat,nho_nhat});
  for(i=0;i<s.length;i++){
   cs=Number(s[i]);done=i;add(5,"Đọc chữ số "+(i+1),`Chữ số hiện tại là ${cs}.`,{i,cs,lon_nhat,nho_nhat});
   add(6,"So với mốc lớn",`${cs} ${cs>lon_nhat?">":"≤"} ${lon_nhat}.`,{i,cs,lon_nhat,nho_nhat});
   if(cs>lon_nhat){lon_nhat=cs;add(7,"Cập nhật mốc lớn","Mốc lớn mới là "+lon_nhat+".",{i,cs,lon_nhat,nho_nhat},{done:i});}
   add(8,"So với mốc nhỏ",`${cs} ${cs<nho_nhat?"<":"≥"} ${nho_nhat}.`,{i,cs,lon_nhat,nho_nhat});
   if(cs<nho_nhat){nho_nhat=cs;add(9,"Cập nhật mốc nhỏ","Mốc nhỏ mới là "+nho_nhat+".",{i,cs,lon_nhat,nho_nhat},{done:i});}
   done=i;
  }
  const out=lon_nhat+" "+nho_nhat;
  add(10,"In hai mốc","In "+out+": mốc lớn trước, mốc nhỏ sau.",{lon_nhat,nho_nhat,output:out},{i:-1,cs:null,output:out,done:s.length-1});return {output:out,frames};
 },
 quiz:[{prompt:"Trong ví dụ 5827, chữ số 5 được xét đầu tiên. Mốc lớn sau chữ số 5 bằng bao nhiêu?",answer:"5",why:"5 > −1, mốc lớn cập nhật thành 5."},{prompt:"Sau khi xét hết 5827, chữ số nhỏ nhất là gì?",answer:"2",why:"Trong 5, 8, 2, 7, giá trị nhỏ nhất là 2."},{prompt:"Gõ hai chữ số kết quả của ví dụ 1.",answer:"8 2",why:"Chữ số lớn nhất 8, nhỏ nhất 2; in lớn trước, nhỏ sau."}],
 mistake:{wrong:"nho_nhat = 0",why:"Nếu không có chữ số 0, mốc nhỏ vẫn không thể giảm hơn 0, nên trả về giá trị không có trong số. Ví dụ 5827 có nhỏ nhất 2.",input:"5827",wrongOutput:"8 0"},
 challenge:{input:"67022",output:"7 0",why:"Các chữ số là 6,7,0,2,2. Lớn nhất 7 và nhỏ nhất 0."},
 tests:[test("5827","8 2","Ví dụ 1."),test("4091","9 0","Ví dụ 2."),test("10","1 0","Biên nhỏ nhất."),test("11","1 1","Hai mốc bằng nhau."),test("99","9 9","Hai mốc bằng nhau ở 9."),test("999999","9 9","Sáu mốc bằng nhau."),test("1000000","1 0","Biên lớn nhất."),test("555555","5 5","Mọi chữ số cùng giá trị."),test("123456","6 1","Tăng dần."),test("901210","9 0","Có 0 và 9, lặp chữ số.")]
};
function parityScene(n,{so_le=null,tong_le=null,so_chan=null,tong_chan=null,output=null}={}){
 let q=shell("KHỐI LẺ / CHẴN · HAI HÌNH GỘP","Mỗi ô minh họa 1 đơn vị trong tổng số áo, không phải 1 áo",P.teal);
 q+=chip(24,70,180,"SỐ ÁO N",n,P.blue)+chip(215,70,180,"TỔNG SỐ LẺ",tong_le===null?"—":tong_le,P.gold)+chip(406,70,210,"TỔNG SỐ CHẴN",tong_chan===null?"—":tong_chan,P.teal);
 q+=r(24,129,291,137,"#fff9e8","#ddc9a1",13)+r(325,129,291,137,"#eaf7f0","#b8d6ca",13);
 q+=t(36,148,"KHỐI LẺ · các viền vuông",12,P.gold)+t(337,148,"KHỐI CHẴN · hai tam giác bậc thang",11,P.teal);
 function square(k,total){
  if(k===null)return t(169,213,"Chưa tính số lượng",15,P.muted,"middle");
  const x=38,y=158,size=88;let q=t(141,174,k+" số lẻ",16,P.gold)+t(141,197,"1, 3, …, "+(2*k-1),k>10000?11:14,P.muted);
  if(k<=8){
   let z=size/k;for(let row=0;row<k;row++)for(let col=0;col<k;col++){
    const layer=Math.max(row,col)+1;const color=["#f5cc84","#e8b76c","#efcf95","#d3b68d"][layer%4];
    q+=`<rect x="${x+col*z}" y="${y+row*z}" width="${z}" height="${z}" fill="${color}" stroke="#a88b5c" stroke-width=".8" data-parity="odd" data-layer="${layer}" data-count="1"/>`;
   }
   if(total!==null)q+=mark(`M ${x+1} ${y+1} H ${x+size-1} V ${y+size-1} H ${x+1} Z`,"#fff",2.2);
  }else q+=`<rect x="${x}" y="${y}" width="${size}" height="${size}" rx="7" fill="#eac184" stroke="#c09358" data-parity="odd" data-count="${k*k}" data-compressed="true"/>`+t(x+size/2,y+32,"HÌNH GỘP",10,P.muted,"middle")+t(x+size/2,y+57,k+"²",13,P.gold,"middle");
  q+=t(141,224,k+" × "+k,k>10000?12:17,P.ink)+t(141,246,total===null?"Chờ nhân":String(total),String(total).length>9?15:21,P.gold);
  return q;
 }
 function rectangle(k,total){
  if(k===null)return t(470,213,"Chưa tính số lượng",15,P.muted,"middle");
  const x=339,y=158,w=90,h=88;let q=t(445,174,k+" số chẵn",16,P.teal);
  if(k===0){
   return q+r(x,y,w,h,"#fff","#c1d9d0",8)+t(x+w/2,y+35,"0 áo chẵn",11,P.muted,"middle")+t(x+w/2,y+58,"0 khối",14,P.teal,"middle")+t(445,201,"Không có số chẵn",12,P.muted)+t(445,227,total===null?"Chờ nhân":"Tổng 0",21,P.teal);
  }
  q+=t(445,197,"2, 4, …, "+(2*k),k>10000?11:14,P.muted);
  if(k<=8){
   const cw=w/(k+1),ch=h/k;
   for(let row=0;row<k;row++)for(let col=0;col<=k;col++)q+=`<rect x="${x+col*cw}" y="${y+row*ch}" width="${cw}" height="${ch}" fill="${col<=row?"#8fcabb":"#a9c4dd"}" stroke="#7facad" stroke-width=".8" data-parity="even" data-count="1"/>`;
  }else{
   q+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="#cbe5da" stroke="#79ae9e" data-parity="even" data-count="${k*(k+1)}" data-compressed="true"/>`+t(x+w/2,y+30,"HÌNH GỘP",10,P.muted,"middle")+t(x+w/2,y+51,k,12,P.teal,"middle")+t(x+w/2,y+66,"× "+(k+1),12,P.teal,"middle");
  }
  q+=t(445,224,k+" × "+(k+1),k>10000?12:17,P.ink)+t(445,246,total===null?"Chờ nhân":String(total),String(total).length>9?15:21,P.teal);
  return q;
 }
 q+=square(so_le,tong_le)+rectangle(so_chan,tong_chan);
 let note=output!==null?"Tổng lẻ trước, tổng chẵn sau. Hình gộp lớn không theo tỉ lệ.":so_chan!==null?"Hai nửa bậc thang ghép thành hình chữ nhật k × (k+1).":so_le!==null?"Các viền vuông lần lượt 1, 3, 5,… ghép thành hình vuông k × k.":"Đếm số áo của từng nhóm trước, không duyệt tới một triệu áo.";
 return q+footer(note,P.teal);
}
const DS003={
 metric:{key:"tong_le",label:"Tổng số lẻ"},
 hook:"Không cần cộng một triệu số áo: đếm mỗi nhóm, rồi dùng hai hình ghép để tính tổng.",
 concept:[{title:"Đếm áo lẻ và áo chẵn",text:"Từ 1 đến N, áo lẻ có (N+1)//2 số; áo chẵn có N//2 số. Khi N lẻ, nhóm lẻ nhiều hơn một số."},{title:"Tổng số lẻ là hình vuông",text:"Bắt đầu 1 ô. Thêm 3 ô ở viền để được hình 2×2; thêm 5 ô để được 3×3. Có k số lẻ đầu thì tổng là k×k."},{title:"Tổng số chẵn là hình chữ nhật",text:"2+4+…+2m bằng hai lần 1+2+…+m. Ghép hai tam giác bậc thang tạo hình chữ nhật m hàng, mỗi hàng m+1 ô."}],
 strategy:[{title:"Đếm và tính nhóm lẻ",text:"Chia nguyên N+1 cho 2 để đếm số áo lẻ k. Tổng lẻ là diện tích hình vuông cạnh k.",formula:"so_le = (n + 1) // 2; tong_le = so_le * so_le"},{title:"Đếm và tính nhóm chẵn",text:"Chia nguyên N cho 2 để đếm m số chẵn. Tổng chẵn là m×(m+1); m=0 thì tổng bằng 0.",formula:"so_chan = n // 2; tong_chan = so_chan * (so_chan + 1)"},{title:"In kết quả",text:"In tổng các số lẻ trước, rồi tổng các số chẵn. Công thức không cần duyệt từng áo.",formula:"print(tong_le, tong_chan)"}],
 python:"n = int(input())\nso_le = (n + 1) // 2\ntong_le = so_le * so_le\nso_chan = n // 2\ntong_chan = so_chan * (so_chan + 1)\nprint(tong_le, tong_chan)",
 parse(raw){return integer(raw,1,1000000,"N");},
 trace(n){
  range(n,1,1000000,"N");const so_le=Math.floor((n+1)/2),tong_le=so_le*so_le,so_chan=Math.floor(n/2),tong_chan=so_chan*(so_chan+1),out=tong_le+" "+tong_chan;
  const frames=[
   f(1,"Đọc số áo","Có "+n+" áo đánh số từ 1 đến N.",{n},parityScene(n)),
   f(2,"Đếm số áo lẻ",`(${n}+1) // 2 = ${so_le} áo lẻ.`,{n,so_le},parityScene(n,{so_le})),
   f(3,"Tính tổng lẻ",`${so_le} × ${so_le} = ${tong_le}. Các số lẻ đầu tiên ghép thành một hình vuông.`,{n,so_le,tong_le},parityScene(n,{so_le,tong_le})),
   f(4,"Đếm số áo chẵn",`${n} // 2 = ${so_chan} áo chẵn.`,{n,so_le,tong_le,so_chan},parityScene(n,{so_le,tong_le,so_chan})),
   f(5,"Tính tổng chẵn",`${so_chan} × ${so_chan+1} = ${tong_chan}. Hai tam giác bậc thang ghép thành hình chữ nhật.`,{n,so_le,tong_le,so_chan,tong_chan},parityScene(n,{so_le,tong_le,so_chan,tong_chan})),
   f(6,"In kết quả","In tổng lẻ và tổng chẵn: "+out+".",{n,so_le,tong_le,so_chan,tong_chan,output:out},parityScene(n,{so_le,tong_le,so_chan,tong_chan,output:out}))
  ];
  return {output:out,frames};
 },
 quiz:[{prompt:"Ví dụ N=5 có bao nhiêu số lẻ?",answer:"3",why:"Có 1, 3, 5. (5+1)//2=3."},{prompt:"Tổng ba số lẻ đầu tiên bằng bao nhiêu?",answer:"9",why:"1+3+5=9, tạo hình vuông 3×3."},{prompt:"Gõ hai tổng của N=5.",answer:"9 6",why:"Lẻ 1+3+5=9, chẵn 2+4=6."}],
 mistake:{wrong:"so_le = n // 2",why:"Chia nguyên N cho 2 đếm số chẵn. Khi N lẻ, số áo lẻ nhiều hơn một số. N=5 có 3 số lẻ chứ không phải 2.",input:"5",wrongOutput:"4 6"},
 challenge:{input:"7",output:"16 12",why:"1+3+5+7=16; 2+4+6=12."},
 tests:[test("5","9 6","Ví dụ 1."),test("8","16 20","Ví dụ 2."),test("1","1 0","Không có số chẵn."),test("2","1 2","Một số mỗi nhóm."),test("3","4 2","Nhóm lẻ có hai áo."),test("4","4 6","Hai nhóm cùng số lượng."),test("9","25 20","N lẻ."),test("10","25 30","N chẵn."),test("999999","250000000000 249999500000","Sát biên, N lẻ."),test("1000000","250000000000 250000500000","Biên lớn, nửa triệu số mỗi nhóm.")]
};
function leapScene(y,{du400=null,du4=null,du100=null,nhuan=null,output=null}={}){
 let q=shell("NĂM NHUẬN · THÁNG HAI","Kiểm tra ba phép chia dư: 400, 4 và 100",P.purple);
 q+=chip(24,70,180,"DƯ KHI CHIA 400",du400===null?"—":du400,du400===0?P.teal:P.blue)+chip(215,70,180,"DƯ KHI CHIA 4",du4===null?"—":du4,du4===0?P.teal:P.blue)+chip(406,70,210,"DƯ KHI CHIA 100",du100===null?"—":du100,du100===0?P.gold:P.blue);
 q+=r(24,129,339,138,"#fff","#c8dce6",14)+t(36,149,"THÁNG HAI • "+y,15,P.purple)+t(351,149,"Minh họa số ngày",10,P.muted,"end");
 for(let k=1;k<=28;k++){const row=Math.floor((k-1)/7),col=(k-1)%7,x=36+45*col,y0=156+21*row;q+=r(x,y0,39,18,"#e3eef6","#c4d7e1",4)+t(x+19.5,y0+13,k,11,P.ink,"middle");}
 q+=r(36,240,39,18,nhuan===true?"#c7edcf":nhuan===false?"#eef1f4":"#fff7dc",nhuan===true?P.teal:nhuan===false?"#c5d4de":P.gold,4)+t(55.5,253,nhuan===true?"29":nhuan===false?"—":"29?",11,nhuan===true?P.teal:nhuan===false?P.muted:P.gold,"middle");
 if(nhuan===true)q+=mark("M 78 247 H 94 M 88 242 L 94 247 L 88 252",P.teal,2.5);
 q+=t(105,253,nhuan===null?"Chưa kết luận ngày 29.":nhuan?"Có ngày 29 tháng 2.":"Tháng Hai chỉ có 28 ngày.",11,P.muted);
 q+=r(375,129,241,138,"#fff","#c8dce6",14)+t(387,148,"QUY TẮC",12,P.purple);
 const yes400=du400===null?null:du400===0,yes4=du4===null?null:du4===0,not100=du100===null?null:du100!==0;
 function status(x,y,txt,state){return r(x,y,218,25,state===null?"#f1f6fa":state?"#e1f2e7":"#fae3e6","#cadce5",6)+t(x+8,y+16,txt,11,P.muted)+t(x+208,y+16,state===null?"—":state?"Đúng":"Sai",11,state===null?P.muted:state?P.teal:P.red,"end");}
 q+=status(387,156,"Chia hết cho 400",yes400)+status(387,185,"Chia hết cho 4",yes4)+status(387,214,"Không chia hết cho 100",not100);
 q+=t(496,259,nhuan===null?"Chờ đủ phép kiểm":nhuan?"NĂM NHUẬN":"NĂM THƯỜNG",13,nhuan===null?P.muted:nhuan?P.teal:P.red,"middle",800);
 return q+footer(output!==null?"Kết luận "+output+" · "+(output==="YES"?"tháng Hai có 29 ngày.":"tháng Hai có 28 ngày."):"Năm tròn thế kỷ chỉ nhuận nếu chia hết cho 400.",nhuan===false?P.red:P.purple);
}
const TG005={
 metric:{key:"du400",label:"Dư chia 400"},
 hook:"Năm nhuận có ngày 29/2, nhưng năm tròn thế kỷ có một ngoại lệ quan trọng.",
 concept:[{title:"Quy tắc 4 năm",text:"Nếu năm chia hết cho 4 thì thường là năm nhuận, nhưng phải xét thêm quy tắc thế kỷ."},{title:"Năm tròn thế kỷ",text:"Nếu chia hết cho 100 nhưng không chia hết cho 400 thì không nhuận. Ví dụ 1900, 2100."},{title:"Ngoại lệ 400",text:"Nếu chia hết cho 400 thì luôn là năm nhuận. Ví dụ 2000 và 2400. Năm nhuận có tháng Hai 29 ngày."}],
 strategy:[{title:"Ba số dư",text:"Đọc năm Y, lấy dư khi chia 400, 4 và 100. Dư 0 nghĩa là chia hết.",formula:"du400 = y % 400; du4 = y % 4; du100 = y % 100"},{title:"Kết hợp quy tắc",text:"Nhuận nếu chia hết cho 400, hoặc chia hết cho 4 đồng thời không chia hết cho 100.",formula:"nhuan = du400 == 0 or (du4 == 0 and du100 != 0)"},{title:"In YES hoặc NO",text:"Nếu cờ nhuan đúng thì YES, nếu sai thì NO. Không dùng chỉ riêng điều kiện chia hết cho 4.",formula:"print('YES' if nhuan else 'NO')"}],
 python:"y = int(input())\ndu400 = y % 400\ndu4 = y % 4\ndu100 = y % 100\nnhuan = du400 == 0 or (du4 == 0 and du100 != 0)\nprint('YES' if nhuan else 'NO')",
 parse(raw){return integer(raw,1,1000000,"Y");},
 trace(y){
  range(y,1,1000000,"Y");const du400=y%400,du4=y%4,du100=y%100,nhuan=du400===0||(du4===0&&du100!==0),out=nhuan?"YES":"NO";
  const frames=[
   f(1,"Đọc năm","Kiểm tra năm "+y+" theo đúng quy tắc trong đề.",{y},leapScene(y)),
   f(2,"Chia cho 400",`${y} % 400 = ${du400}. ${du400===0?"Chia hết cho 400, đủ điều kiện nhuận.":"Chưa thỏa điều kiện đầu."}`,{y,du400},leapScene(y,{du400})),
   f(3,"Chia cho 4",`${y} % 4 = ${du4}.`,{y,du400,du4},leapScene(y,{du400,du4})),
   f(4,"Chia cho 100",`${y} % 100 = ${du100}. ${du100===0?"Đây là năm tròn thế kỷ.":"Không phải năm tròn thế kỷ."}`,{y,du400,du4,du100},leapScene(y,{du400,du4,du100})),
   f(5,"Kết hợp ba điều kiện",du400===0?"Chia hết cho 400 nên nhuận, bất kể hai điều kiện sau.":du4===0&&du100!==0?"Chia hết cho 4 nhưng không chia hết cho 100, nên nhuận.":"Không thỏa điều kiện 400 hoặc điều kiện kết hợp còn lại; là năm thường.",{y,du400,du4,du100,nhuan},leapScene(y,{du400,du4,du100,nhuan})),
   f(6,"In kết quả","In "+out+".",{y,du400,du4,du100,nhuan,output:out},leapScene(y,{du400,du4,du100,nhuan,output:out}))
  ];return {output:out,frames};
 },
 quiz:[{prompt:"Ví dụ năm 2024 chia cho 400 dư bao nhiêu?",answer:"24",why:"400×5=2000; 2024−2000=24."},{prompt:"2024 chia cho 4 dư bao nhiêu?",answer:"0",why:"2024=4×506 nên chia hết cho 4."},{prompt:"2024 không chia hết cho 100 và chia hết cho 4. In gì?",answer:"YES",why:"Thỏa điều kiện thứ hai của quy tắc năm nhuận."}],
 mistake:{wrong:"print('YES' if y % 4 == 0 else 'NO')",why:"Quên ngoại lệ thế kỷ. Năm 1900 chia hết cho 4 và 100 nhưng không chia hết cho 400, nên không nhuận.",input:"1900",wrongOutput:"YES"},
 challenge:{input:"2400",output:"YES",why:"2400 chia hết cho 400 (6 lần), nên là năm nhuận."},
 tests:[test("2024","YES","Ví dụ 1."),test("1900","NO","Ví dụ 2."),test("2000","YES","Tròn thế kỷ, chia hết 400."),test("2100","NO","Tròn thế kỷ, không chia hết 400."),test("2023","NO","Không chia hết 4."),test("1","NO","Biên nhỏ nhất."),test("4","YES","Chia hết 4, không chia hết 100."),test("100","NO","Ngoại lệ thế kỷ."),test("400","YES","Một chu kỳ đủ 400 năm."),test("1000000","YES","Biên lớn, chia hết 400.")]
};
const lessons={CS007,DS003,TG005};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
