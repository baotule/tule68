(function(root){
"use strict";
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const t=(x,y,v,size=17,fill="#254c69",anchor="middle",weight=700)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" fill="${fill}" font-weight="${weight}">${esc(v)}</text>`;
const r=(x,y,w,h,fill,stroke="none",rx=13)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>`;
const path=(d,stroke,width=3)=>`<path class="cross-highlight" data-draw="true" pathLength="1" d="${d}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
const bg=(title,subtitle)=>r(0,0,640,320,"#e8f5f7","#a9cedb",22)+r(15,14,610,53,"#d8eaf4","none",15)+t(320,35,title,21,"#1f486e")+t(320,55,subtitle,13,"#446781");
function ints(s){const a=s.trim().split(/\s+/);if(a.some(x=>!/^\d+$/.test(x)))throw Error("Chỉ nhập số nguyên không âm.");const n=a.map(Number);if(n.some(x=>!Number.isSafeInteger(x)))throw Error("Số vượt giới hạn dữ liệu.");return n}
function exact(raw,count){const lines=String(raw).trim().split(/\r?\n/);if(lines.length!==count)throw Error("Cần đúng "+count+" dòng như định dạng đề.");return lines.map(ints)}
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const test=(input,output,why)=>({input,output,why});
const quiz=(prompt,answer,why)=>({prompt,answer:String(answer),why});
function toyIcon(x,y,kind){
 if(kind===0)return `<g><rect x="${x}" y="${y+8}" width="26" height="23" rx="5" fill="#e8b86d"/><path d="M${x} ${y+8}l13 -8 13 8M${x+13} ${y}v31" stroke="#a98354" fill="none" stroke-width="2"/><rect x="${x+6}" y="${y+15}" width="5" height="6" rx="2" fill="#fff"/></g>`;
 if(kind===1)return `<g><circle cx="${x+13}" cy="${y+15}" r="14" fill="#80bfd0"/><path d="M${x+1} ${y+15}h24m-12 -13q13 13 0 26m0 -26q-13 13 0 26" stroke="#4d8fb0" stroke-width="1.6" fill="none"/></g>`;
 return `<g><rect x="${x+3}" y="${y+7}" width="20" height="23" rx="4" fill="#98c7a5"/><rect x="${x+5}" y="${y}" width="16" height="12" rx="4" fill="#bee4bd"/><circle cx="${x+10}" cy="${y+5}" r="2" fill="#466c6a"/><circle cx="${x+17}" cy="${y+5}" r="2" fill="#466c6a"/><path d="M${x+8} ${y+30}v4m10 -4v4" stroke="#62877e" stroke-width="3"/></g>`;
}
function toySvg(rows,N,K,chosen,tong,sorted,title){
 let s=bg("Cửa hàng đồ chơi · chọn K món rẻ",title)+r(21,79,598,151,"#fff","#a9c9d9",15);
 let ids;if(N<=8)ids=Array.from({length:N},(_,i)=>i);else if(chosen<4)ids=[0,1,2,3,4,5,6,N-1];else if(chosen>=N-3)ids=[0,...Array.from({length:7},(_,i)=>N-7+i)];else ids=[0,Math.max(1,chosen-3),chosen-2,chosen-1,chosen,chosen+1,Math.min(N-1,chosen+2),N-1];
 ids=[...new Set(ids)].filter(i=>i>=0&&i<N).sort((a,b)=>a-b).slice(0,8);
 s+=t(36,101,sorted?"ĐÃ SẮP XẾP · RẺ → ĐẮT":"GIÁ THEO THỨ TỰ GỐC",13,"#557e90","start");
 const w=Math.min(69,560/Math.max(1,ids.length)),left=320-ids.length*w/2;
 ids.forEach((i,q)=>{const item=rows[i],x=left+q*w,active=sorted&&i<chosen;s+=`<g data-toy-id="${item.id}" data-price="${item.price}" data-selected="${active?1:0}" data-index="${i}">`+r(x+2,109,w-4,93,active?"#d6f0e2":"#edf4f8",active?"#6ab59e":"#b5cbd6",9)+toyIcon(x+w/2-13,119,item.id%3)+t(x+w/2,174,item.price,Math.min(16,item.price>99999?13:16),active?"#167f6c":"#316579")+t(x+w/2,194,"#"+item.id,11,"#628395")+"</g>";});
 s+=t(600,218,N>8?"Hiện "+ids.length+" món đại diện / "+N+" món":"Mỗi số # là một món riêng",12,"#5c828d","end");
 s+=r(21,242,291,58,"#e4f7ee","#b0d7c3",13)+r(328,242,291,58,"#fff0d8","#e3c58e",13)+t(166,260,"SỐ MÓN ĐÃ CHỌN",12,"#4b8879")+t(166,291,chosen+" / "+K,26,"#168276")+t(473,260,"TỔNG GIÁ",12,"#9b7540")+t(473,291,tong===null?"—":tong,26,"#9b6529");
 return s;
}
const TU005={
 metric:{key:"tong",label:"Tổng giá đã chọn"},
 hook:"Sắp giá từ rẻ tới đắt, lấy đúng K món đầu tiên. Các món cùng giá vẫn là các món riêng.",
 concept:[{title:"Chọn đúng K món",text:"Mỗi món có một vị trí riêng; mua một lần duy nhất. Hai món cùng giá không bị gộp."},{title:"Chọn món rẻ nhất trước",text:"Nếu chọn món đắt trong khi còn món rẻ chưa chọn, đổi hai món sẽ không tăng chi phí."},{title:"Sắp xếp để chọn nhanh",text:"Sau khi sắp giá tăng dần, K món đầu chắc chắn có tổng giá nhỏ nhất."}],
 strategy:[{title:"Đọc danh sách giá",formula:"N, K = ...; gia = [...]",text:"Giữ đủ N món, không loại giá trùng nhau."},{title:"Sắp giá tăng dần",formula:"gia.sort()",text:"Mỗi món rẻ hơn hoặc bằng các món sau nó."},{title:"Cộng đúng K món đầu",formula:"for i in range(K): tong += gia[i]",text:"Số món đã chọn là i+1; dừng sau K món, in tổng nhỏ nhất."}],
 python:`N, K = map(int, input().split())
gia = list(map(int, input().split()))
gia.sort()
tong = 0
for i in range(K):
    tong += gia[i]
print(tong)`,
 parse(raw){const [first,gia]=exact(raw,2);if(first.length!==2)throw Error("Dòng 1 chứa N và K.");const [N,K]=first;if(N<1||N>10000||K<1||K>N||gia.length!==N||gia.some(x=>x<1||x>1000000))throw Error("1 ≤ K ≤ N ≤ 10.000; đúng N giá từ 1 đến 1.000.000.");return {N,K,gia}},
 trace({N,K,gia}){
  const original=gia.map((price,id)=>({price,id:id+1}));let rows=original,sorted=false,tong=null,chosen=0,i=null,frames=[];
  const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N,K,gia:rows.length<=10?rows.map(v=>v.price).join(" "):rows.slice(0,5).map(v=>v.price).join(" ")+" … "+rows.slice(-3).map(v=>v.price).join(" "),i:i??"—",da_chon:chosen,tong:tong??"—"},toySvg(rows,N,K,chosen,tong,sorted,title)));
  add(2,"Đọc các món đồ chơi","Có "+N+" món, cần chọn đúng "+K+" món khác nhau.");
  rows=original.slice().sort((a,b)=>a.price-b.price||a.id-b.id);sorted=true;tong=0;add(4,"Sắp từ rẻ đến đắt","Đã sắp giá tăng dần; chưa mua món nào, tổng bằng 0.");
  let group=0,begin=0,prior=0;
  for(let q=0;q<K;q++){i=q;const before=tong;tong+=rows[q].price;chosen=q+1;
   if(q<6||q>=K-4||K<=11)add(6,"Chọn món thứ "+chosen,"Món gốc #"+rows[q].id+" giá "+rows[q].price+". Tổng "+before+" + "+rows[q].price+" = "+tong+".");
   else{if(!group){begin=q;prior=before}group++;if(q===K-5)add(6,"Gộp "+group+" món đã chọn","Đã cộng thật các món thứ "+(begin+1)+" đến "+chosen+" trong danh sách đã sắp. Tăng "+(tong-prior)+" tiền; tổng hiện tại "+tong+".")}
  }
  add(7,"In số tiền nhỏ nhất","Đã chọn đúng "+K+" món đầu, tổng nhỏ nhất = "+tong+".");
  return {output:String(tong),frames};
 },
 quiz:[quiz("Giá 25,10,40,15,30: món rẻ nhất giá bao nhiêu?",10,"10 là giá nhỏ nhất."),quiz("Ba món rẻ nhất có giá nào? (ba số cách nhau)","10 15 25","Sắp tăng dần thành 10,15,25,30,40."),quiz("Tổng tiền ba món rẻ nhất?",50,"10 + 15 + 25 = 50.")],
 mistake:{wrong:"Chọn K giá ở đầu danh sách mà chưa sắp xếp.",why:"Ba món đầu chưa chắc là ba món rẻ nhất.",input:"5 3\n25 10 40 15 30",wrongOutput:"75"},
 challenge:{input:"6 4\n8 2 2 9 3 2",output:"9",why:"Ba món giá 2 ở ba vị trí khác nhau đều được chọn, thêm món giá 3; tổng 2+2+2+3=9."},
 tests:[test("5 3\n25 10 40 15 30","50","Ví dụ 1"),test("4 2\n18 7 12 9","16","Ví dụ 2"),test("1 1\n1","1","Nhỏ nhất"),test("4 1\n9 5 1 2","1","Chỉ chọn món rẻ nhất"),test("3 3\n9 5 1","15","Chọn tất cả"),test("4 2\n2 2 5 9","4","Giá trùng"),test("6 4\n8 2 2 9 3 2","9","Ba món cùng giá"),test("3 2\n1 2 3","3","Đã tăng dần"),test("3 2\n3 2 1","3","Giảm dần"),test("10000 10000\n"+Array(10000).fill(1000000).join(" "),"10000000000","Giới hạn lớn nhất")]
};
function fractionSvg(A,B,x,y,div,u,v,phase){
 let s=bg("Phân số · cùng chia cho ước chung",phase)+r(21,79,598,141,"#fff","#a8c9d4",16);
 if(div){
  const {a,b,q,d}=div;
  s+=`<g data-dividend="${a}" data-divisor="${b}" data-quotient="${q}" data-remainder="${d}">`;
  s+=t(40,104,a+" = "+b+" × "+q+" + "+d,20,"#246a80","start");
  const width=550,scale=width/a,wgroup=b*scale;let start=45;
  if(q>0&&q<=12){for(let n=0;n<q;n++)s+=r(start+n*wgroup,122,Math.max(1,wgroup-2),42,"#98cfca","none",4)}
  else if(q>12)s+=r(start,122,q*b*scale,42,"#98cfca","none",5);
  if(d>0)s+=r(start+q*b*scale,122,d*scale,42,"#f4ce7e","none",4);
  if(q)s+=t(45+q*b*scale/2,181,q>12?"Gộp "+q+" nhóm":q+" nhóm đủ",13,"#518e88");
  if(d)s+=t(602,200,"Phần dư = "+d,14,"#ad8549","end");
  if(!d)s+=t(602,200,"Dư 0 · chia hết",14,"#238a76","end");
  s+=path("M45 170H595","#8bb9ca",2)+"</g>";
 }else{
  s+=t(320,123,A+" / "+B,31,"#245b76")+t(320,160,"Tìm ước chung lớn nhất để chia cả hai số.",17,"#55818f");
 }
 const cards=[["X · SỐ THỨ NHẤT",x],["Y · SỐ THỨ HAI",y],["PHÂN SỐ MỚI",u===null?"—":u+" / "+(v??"…")]];
 cards.forEach((c,i)=>{const left=21+i*201;s+=r(left,239,194,61,i===2?"#e2f4e9":"#e4eff8","#b2d1db",12)+t(left+97,258,c[0],11,"#587f91")+t(left+97,288,c[1],23,i===2?"#158576":"#265c78")});
 return s;
}
const SH014={
 metric:{key:"x",label:"X · số đang xét"},
 hook:"Tìm ước chung lớn nhất bằng phép chia lấy dư; chia cả tử và mẫu đúng một số chung.",
 concept:[{title:"Phân số không thay đổi giá trị",text:"Chia cả tử và mẫu cho cùng một số nguyên dương chia hết cả hai thì tỷ lệ vẫn giữ nguyên."},{title:"Ước chung lớn nhất",text:"Ước chung lớn nhất (UCLN) là số lớn nhất chia hết cả A và B. Chia cả hai cho UCLN thì phân số tối giản."},{title:"Chia lấy dư liên tiếp",text:"Nếu x = q×y + dư, mọi ước chung của x và y cũng là ước chung của y và dư. Thay cặp và lặp đến khi y=0."}],
 strategy:[{title:"Giữ A và B, dùng bản sao",formula:"x = A; y = B",text:"Không sửa tử và mẫu gốc vì cuối cùng còn cần chia chúng."},{title:"Tìm UCLN bằng Euclid",formula:"du = x % y; x = y; y = du",text:"Mỗi lượt giảm số thứ hai; khi y=0, x là UCLN. Vòng lặp luôn kết thúc."},{title:"Chia cả tử và mẫu",formula:"u = A // x; v = B // x",text:"In u và v trên một dòng; có thể là phân số lớn hơn 1 nếu tử lớn hơn mẫu."}],
 python:`A = int(input())
B = int(input())
x = A
y = B
while y > 0:
    du = x % y
    x = y
    y = du
u = A // x
v = B // x
print(u, v)`,
 parse(raw){const a=exact(raw,2);if(a.some(x=>x.length!==1||x[0]<1||x[0]>1000000))throw Error("Hai dòng, mỗi dòng một số nguyên từ 1 đến 1.000.000.");return a.map(v=>v[0])},
 trace([A,B]){let x=A,y=B,du=null,div=null,u=null,v=null,frames=[];
  const add=(line,title,detail)=>frames.push(frame(line,title,detail,{A,B,x,y,du:du??"—",u:u??"—",v:v??"—"},fractionSvg(A,B,x,y,div,u,v,title)));
  add(4,"Sao chép hai số","Giữ nguyên A="+A+", B="+B+"; bắt đầu với x=A, y=B.");
  while(y>0){const a=x,b=y;du=a%b;div={a,b,q:Math.floor(a/b),d:du};x=b;y=du;add(8,"Chia lấy dư",a+" chia "+b+" được dư "+du+". Cặp mới ("+x+", "+y+"); các ước chung không đổi.");}
  div=null;u=Math.floor(A/x);add(9,"Tìm được UCLN = "+x,"y=0, x="+x+" là UCLN. Tử mới "+A+" // "+x+" = "+u+".");
  v=Math.floor(B/x);add(10,"Chia mẫu số",B+" // "+x+" = "+v+". Tỷ lệ vẫn bằng phân số gốc.");
  add(11,"In phân số tối giản","Kết quả "+u+"/"+v+"; hai số không còn ước chung lớn hơn 1.");
  return {output:u+" "+v,frames};
 },
 quiz:[quiz("18 và 24 có UCLN bằng bao nhiêu?",6,"24 chia 18 dư 6, 18 chia 6 dư 0."),quiz("Tử số mới của 18/24 là gì?",3,"18 // 6 = 3."),quiz("Phân số tối giản là hai số nào? (cách nhau dấu cách)","3 4","24 // 6 = 4; kết quả 3/4.")],
 mistake:{wrong:"Chỉ chia tử số cho UCLN, giữ nguyên mẫu.",why:"Phải chia cả tử và mẫu cho cùng số để giữ giá trị phân số.",input:"18\n24",wrongOutput:"3 24"},
 challenge:{input:"1000000\n999990",output:"100000 99999",why:"Hiệu hai số là 10, cả hai chia hết cho 10, UCLN bằng 10."},
 tests:[test("18\n24","3 4","Ví dụ 1"),test("35\n14","5 2","Ví dụ 2"),test("1\n1","1 1","Hai số nhỏ nhất"),test("2\n3","2 3","Đã tối giản"),test("100\n100","1 1","Hai số bằng nhau"),test("5\n20","1 4","Tử là ước mẫu"),test("20\n5","4 1","Mẫu là ước tử"),test("1000000\n1000000","1 1","Hai giới hạn"),test("1000000\n1","1000000 1","Tử lớn, mẫu 1"),test("1000000\n999990","100000 99999","Hai số gần giới hạn")]
};
function leap(Y){return Y%400===0||(Y%4===0&&Y%100!==0)}
function days(Y){return [31,leap(Y)?29:28,31,30,31,30,31,31,30,31,30,31]}
function calSvg(D,M,Y,months,nhuan,processed,tong,title){
 let s=bg("Lịch đọc sách · ngày thứ mấy",title);
 for(let j=0;j<12;j++){
  const row=Math.floor(j/6),col=j%6,left=22+col*101,top=79+row*78,counted=j<processed,active=j===M-1;
  s+=`<g data-month="${j+1}" data-days="${months[j]}" data-counted="${counted?1:0}" data-target="${active?1:0}">`+r(left,top,94,72,active?"#fff0d0":counted?"#cce9dc":"#f7fbfd",active?"#d6a667":counted?"#79b5a2":"#b3ced9",9)+t(left+47,top+18,"THÁNG "+(j+1),11,"#5c8291")+t(left+47,top+44,active?(D<=months[j]?D+"/"+months[j]:"Ngày "+D):months[j],22,active?"#b77b32":counted?"#198875":"#347487")+t(left+47,top+63,active?(D>months[j]?"Chờ xét nhuận":"Ngày đã chọn"):counted?"Đã cộng":"Số ngày",10,"#62838f")+"</g>";
 }
 s+=r(22,243,288,57,"#e4eff9","#aecfdb",12)+r(328,243,291,57,"#e2f4e9","#b0d9c5",12)+t(166,260,D+"/"+M+"/"+Y,16,"#2b6a85")+t(166,286,nhuan===null?"Chưa kiểm năm":nhuan?"Năm nhuận":"Năm thường",20,"#437b8c")+t(473,260,"THỨ TỰ NGÀY",12,"#508579")+t(473,289,tong===null?"—":tong,26,"#168678");
 return s;
}
const TG007={
 metric:{key:"tong",label:"Thứ tự ngày đang tính"},
 hook:"Cộng số ngày của tất cả tháng trước, rồi thêm ngày hiện tại; tháng Hai có thể 28 hoặc 29 ngày.",
 concept:[{title:"Ngày 1/1 là ngày thứ 1",text:"Không tính từ số 0; ngày D của tháng hiện tại đóng góp D ngày."},{title:"Đúng quy tắc năm nhuận",text:"Năm chia hết cho 400 là nhuận; hoặc chia hết cho 4 nhưng không chia hết cho 100. Tháng Hai năm nhuận có 29 ngày."},{title:"Không cộng cả tháng đang xét",text:"Chỉ cộng toàn bộ các tháng đã qua. Với tháng đang xét, chỉ cộng D ngày, kể cả ngày D."}],
 strategy:[{title:"Lập bảng 12 tháng",formula:"thang = [31, 28, 31, ...]",text:"Ngày tháng 2 ban đầu là 28."},{title:"Sửa tháng Hai nếu năm nhuận",formula:"Y % 400 == 0 or (Y % 4 == 0 and Y % 100 != 0)",text:"Năm 1900 không nhuận; 2000 nhuận. Nếu nhuận thì thang[1]=29."},{title:"Cộng từ tháng trước",formula:"tong = D; for i in range(M - 1): tong += thang[i]",text:"M là tháng từ 1 đến 12. Danh sách dùng chỉ số từ 0, nên range(M−1) lấy đúng các tháng trước."}],
 python:`D, M, Y = map(int, input().split())
thang = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
nhuan = Y % 400 == 0 or (Y % 4 == 0 and Y % 100 != 0)
if nhuan:
    thang[1] = 29
tong = D
for i in range(M - 1):
    tong += thang[i]
print(tong)`,
 parse(raw){const [a]=exact(raw,1);if(a.length!==3)throw Error("Một dòng gồm D M Y.");const [D,M,Y]=a;if(Y<1||Y>1000000||M<1||M>12||D<1||D>days(Y)[M-1])throw Error("Ngày không hợp lệ hoặc năm ngoài giới hạn 1–1.000.000.");return [D,M,Y]},
 trace([D,M,Y]){let months=[31,28,31,30,31,30,31,31,30,31,30,31],nhuan=null,processed=0,tong=null,i=null,frames=[];
  const add=(line,title,detail)=>frames.push(frame(line,title,detail,{D,M,Y,nhuan:nhuan===null?"—":nhuan?"True":"False",thang:months.join(" "),i:i??"—",thang_da_cong:processed,tong:tong??"—"},calSvg(D,M,Y,months,nhuan,processed,tong,title)));
  add(2,"Lập lịch năm thường","Có 12 tháng; tạm đặt tháng Hai bằng 28 ngày.");
  nhuan=leap(Y);add(3,"Kiểm tra năm "+Y,nhuan?"Năm "+Y+" thỏa quy tắc năm nhuận.":"Năm "+Y+" không thỏa quy tắc năm nhuận.");
  if(nhuan){months[1]=29;add(5,"Tháng Hai có 29 ngày","Cập nhật đúng tháng Hai, các tháng khác giữ nguyên.");}
  tong=D;add(6,"Bắt đầu từ ngày D","Ngày "+D+" của tháng "+M+" đóng góp "+D+" ngày.");
  for(let j=0;j<M-1;j++){i=j;tong+=months[j];processed++;add(8,"Cộng tháng "+(j+1),"Thêm "+months[j]+" ngày của tháng "+(j+1)+"; tổng hiện tại "+tong+".");}
  add(9,"In thứ tự ngày",D+"/"+M+"/"+Y+" là ngày thứ "+tong+" trong năm.");
  return {output:String(tong),frames};
 },
 quiz:[quiz("Năm 2024 nhuận không? (YES/NO)","YES","2024 chia hết cho 4 và không chia hết cho 100."),quiz("Tháng 1 và tháng 2 năm 2024 tổng bao nhiêu ngày?",60,"31 + 29 = 60 ngày."),quiz("Ngày 1/3/2024 là thứ mấy trong năm?",61,"60 + 1 = 61.")],
 mistake:{wrong:"Mọi năm chia hết cho 4 đều là năm nhuận.",why:"Năm tròn thế kỷ phải chia hết cho 400 mới nhuận. 1900 có tháng Hai 28 ngày.",input:"1 3 1900",wrongOutput:"61"},
 challenge:{input:"31 12 1000000",output:"366",why:"1.000.000 chia hết cho 400 nên là năm nhuận; ngày cuối năm là ngày thứ 366."},
 tests:[test("1 3 2024","61","Ví dụ 1"),test("15 2 2025","46","Ví dụ 2"),test("1 1 1","1","Ngày và năm nhỏ nhất"),test("31 12 2025","365","Cuối năm thường"),test("31 12 2024","366","Cuối năm nhuận"),test("29 2 2024","60","Ngày nhuận"),test("1 3 1900","60","Thế kỷ không nhuận"),test("1 3 2000","61","Chia hết 400"),test("28 2 2100","59","Thế kỷ không nhuận"),test("31 12 1000000","366","Năm lớn nhất")]
};
const lessons={TU005,SH014,TG007};
if(typeof module==="object"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
