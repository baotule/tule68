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
function triSvg(x,y,z,valid,kq,title){
 let s=bg("Xưởng STEM · phân loại tam giác",title)+r(21,79,278,221,"#fff","#a9c9d9",15)+r(313,79,306,221,"#fff","#a9c9d9",15);
 const lengths=[x,y,z],colors=["#d7a56a","#9bc6ac","#83b4d1"];
 lengths.forEach((v,i)=>{const yy=108+i*45;s+=`<g data-rod="${i}" data-length="${v}">`+t(38,yy,["x","y","z"][i],15,"#618394","start")+r(61,yy-11,Math.max(1,165*v/z),13,colors[i],"none",4)+t(283,yy,v,16,"#2d6d83","end")+"</g>";});
 s+=t(38,246,"x + y = "+(valid===null?"—":x+y),17,"#42778a","start")+t(38,275,valid===null?"Chưa kiểm hình":valid?"x + y > z":"x + y ≤ z",19,valid===false?"#bd7950":"#238b79","start");
 s+=`<g data-triangle-valid="${valid===null?"":valid?1:0}" data-kind="${kq??""}">`;
 if(valid){
   const projection=(x*x+z*z-y*y)/(2*z),height=Math.sqrt(Math.max(0,x*x-projection*projection));
   const sc=Math.min(225/z,128/Math.max(height,1)),L=[466-z*sc/2,235],R=[466+z*sc/2,235],P=[L[0]+projection*sc,235-height*sc];
   s+=`<path data-side-scale="${sc}" data-points="${[...L,...R,...P].join(" ")}" d="M${L.join(" ")} L${R.join(" ")} L${P.join(" ")}Z" fill="#d8eee1" stroke="#5eab99" stroke-width="1.6"/>`+path(`M${L.join(" ")}L${P.join(" ")}`,"#d7a56a",4)+path(`M${P.join(" ")}L${R.join(" ")}`,"#80bca0",4)+path(`M${L.join(" ")}L${R.join(" ")}`,"#83b4d1",4);
   if(kq==="VUONG"){const norm=(A,B)=>{const u=[A[0]-B[0],A[1]-B[1]],n=Math.hypot(...u);return u.map(c=>c/n)};const q=norm(L,P),w=norm(R,P),size=Math.min(15,Math.min(x,y)*sc/3),a=P.map((v,i)=>v+q[i]*size),c=P.map((v,i)=>v+w[i]*size),b=P.map((v,i)=>v+(q[i]+w[i])*size);s+=path(`M${a.join(" ")}L${b.join(" ")}L${c.join(" ")}`,"#d09844",2.5);}
   s+=t(466,268,kq===null?"Khép kín · đang phân loại":kq,23,"#228775");
 }else if(valid===false){
   const sc=224/z;
   s+=path(`M353 175h${x*sc}m0 0h${y*sc}`,"#d6a466",8)+path("M353 197h224","#85b3cf",8)+t(466,235,"Không khép kín",19,"#ba7850")+t(466,267,kq??"Đang kiểm",22,"#ba7850");
 }else{s+=t(466,156,"Ba thanh đã sắp",20,"#4d7889")+t(466,188,"Chờ kiểm x + y > z.",17,"#648596");}
 s+="</g>";
 return s;
}
const LH011={
 metric:{key:"tong_hai_canh",label:"Tổng hai cạnh ngắn"},
 hook:"Sắp ba cạnh từ ngắn đến dài, kiểm đóng được tam giác trước rồi mới phân loại đều, vuông, cân hay thường.",
 concept:[{title:"Tam giác phải khép kín",text:"Sau khi sắp x≤y≤z, cần x+y>z. Nếu bằng nhau thì chỉ tạo đường thẳng, không phải tam giác."},{title:"Đều, vuông, cân",text:"Đều có ba cạnh bằng nhau. Vuông khi x²+y²=z². Cân có đúng hai cạnh bằng nhau sau khi loại đều."},{title:"Đúng thứ tự ưu tiên",text:"Kiểm KHONG trước, rồi DEU, VUONG, CAN, cuối cùng THUONG. Chỉ in đúng một từ."}],
 strategy:[{title:"Sắp ba độ dài",formula:"x, y, z = sorted(...)",text:"x≤y≤z. Chỉ cần kiểm tổng hai cạnh nhỏ với cạnh lớn nhất."},{title:"Kiểm tam giác",formula:"if x + y <= z: kq = 'KHONG'",text:"Dấu bằng cũng bị loại vì không có tam giác thật."},{title:"Phân loại",formula:"DEU → VUONG → CAN → THUONG",text:"Kiểm ba cạnh bằng nhau, rồi định lý Pytago, rồi hai cạnh bằng nhau."}],
 python:`x, y, z = sorted(map(int, input().split()))
if x + y <= z:
    kq = "KHONG"
elif x == y == z:
    kq = "DEU"
elif x * x + y * y == z * z:
    kq = "VUONG"
elif x == y or y == z:
    kq = "CAN"
else:
    kq = "THUONG"
print(kq)`,
 parse(raw){const [a]=exact(raw,1);if(a.length!==3||a.some(v=>v<1||v>10000))throw Error("Một dòng ba độ dài từ 1 đến 10.000.");return a},
 trace(a){const [x,y,z]=a.slice().sort((a,b)=>a-b);let valid=null,kq=null,frames=[];
  const add=(line,title,detail)=>frames.push(frame(line,title,detail,{x,y,z,lap_duoc:valid===null?"—":valid?"YES":"NO",tong_hai_canh:valid===null?"—":x+y,kq:kq??"—"},triSvg(x,y,z,valid,kq,title)));
  add(1,"Sắp các cạnh","Ba cạnh tăng dần là "+x+", "+y+", "+z+".");
  valid=x+y>z;add(2,"Kiểm có tam giác",x+" + "+y+" = "+(x+y)+(valid?" > ":" ≤ ")+z+(valid?". Khép kín.":". Không thể ghép."));
  if(!valid){kq="KHONG";add(3,"Không thành tam giác","Không xét phân loại nữa.");}
  else {
   const deu=x===y&&y===z;add(4,"Kiểm tam giác đều",deu?"Ba cạnh bằng nhau.":"Không phải cả ba cạnh đều bằng nhau.");
   if(deu){kq="DEU";add(5,"Tam giác đều","Ba cạnh bằng nhau.");}
   else{
    const vuong=x*x+y*y===z*z;add(6,"Kiểm tam giác vuông",x*x+" + "+y*y+" = "+(x*x+y*y)+(vuong?" = ":" ≠ ")+(z*z)+".");
    if(vuong){kq="VUONG";add(7,"Tam giác vuông","Thỏa định lý Pytago.");}
    else{
     const can=x===y||y===z;add(8,"Kiểm tam giác cân",can?"Có hai cạnh bằng nhau.":"Ba cạnh không bằng nhau.");
     if(can){kq="CAN";add(9,"Tam giác cân","Có đúng hai cạnh bằng nhau.");}
     else{kq="THUONG";add(11,"Tam giác thường","Lập được tam giác nhưng không đều, vuông hay cân.");}
    }
   }
  }
  add(12,"In phân loại","In đúng từ "+kq+".");
  return {output:kq,frames};
 },
 quiz:[quiz("Với 3,4,5: tổng hai cạnh ngắn là bao nhiêu?",7,"3 + 4 = 7 > 5 nên lập được tam giác."),quiz("3² + 4² bằng bao nhiêu?",25,"9 + 16 = 25, bằng 5²."),quiz("Kết quả phân loại là từ nào?","VUONG","Tam giác thỏa định lý Pytago.")],
 mistake:{wrong:"Dùng x+y >= z để kiểm có tam giác.",why:"Nếu tổng hai cạnh bằng cạnh lớn nhất, ba thanh chỉ tạo đường thẳng. 1,2,3 không lập được tam giác.",input:"1 2 3",wrongOutput:"THUONG"},
 challenge:{input:"7 4 7",output:"CAN",why:"Sắp 4,7,7: 4+7>7, không đều, 4²+7²≠7², có hai cạnh 7 bằng nhau."},
 tests:[test("3 4 5","VUONG","Ví dụ 1"),test("5 5 8","CAN","Ví dụ 2"),test("1 1 1","DEU","Nhỏ nhất"),test("1 2 3","KHONG","Dấu bằng"),test("1 2 4","KHONG","Hai cạnh quá ngắn"),test("5 3 4","VUONG","Chưa sắp xếp"),test("4 5 6","THUONG","Tam giác thường"),test("7 4 7","CAN","Cạnh trùng ở vị trí sau"),test("6000 8000 10000","VUONG","Giới hạn cạnh lớn"),test("10000 10000 10000","DEU","Ba cạnh lớn nhất"),test("1 10000 10000","CAN","Tam giác rất mảnh")]
};
const alphabet="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
function alphaSvg(C,S,K,p,tong,du,q,kq,title){
 let s=bg("Vòng quay · 26 chữ cái",title)+r(22,79,278,220,"#fff","#a9c9d9",15)+r(315,79,304,220,"#fff","#a9c9d9",15);
 const cx=160,cy=187,R=86,pos=j=>[cx+R*Math.cos(-Math.PI/2+j*Math.PI/13),cy+R*Math.sin(-Math.PI/2+j*Math.PI/13)],init=C.charCodeAt(0)-65,active=q===null?init:q;
 s+=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="#e6f2f1" stroke="#a0c5c6" stroke-width="3"/>`;
 if(q!==null&&du>0){const [a,b]=pos(init),[c,d]=pos(q);s+=path(`M${a} ${b} A${R} ${R} 0 ${du>13?1:0} 1 ${c} ${d}`,"#dba84f",6);}
 for(let j=0;j<26;j++){const [x,y]=pos(j),on=j===active;s+=`<g data-letter="${alphabet[j]}" data-active="${on?1:0}"><circle cx="${x}" cy="${y}" r="${on?12:8}" fill="${on?"#399e92":j===init?"#efd084":"#d8e9ef"}" stroke="${on?"#23796d":"#95b9c9"}" stroke-width="1.1"/>`+t(x,y+3,alphabet[j],on?13:10,on?"#fff":"#417083")+"</g>";}
 const [ax,ay]=pos(active);
 s+=path(`M${cx} ${cy}L${cx+(ax-cx)*0.74} ${cy+(ay-cy)*0.74}`,"#399e92",3)+`<circle cx="${cx}" cy="${cy}" r="5" fill="#349b90"/>`;
 s+=t(cx,285,q===null?"Mũi tên xuất phát":"Đích sau số bước dư",13,"#537f89");
 const rows=[["XUẤT PHÁT",C+(p===null?"":" · chỉ số "+p)],["S × K",S+" × "+K],["TỔNG BƯỚC",tong??"—"],["VÒNG TRỌN / DƯ",du===null?"—":Math.floor(tong/26)+" / "+du],["ĐÍCH",kq??(q===null?"—":alphabet[q])]];
 rows.forEach((v,i)=>{const y=98+i*39;s+=t(329,y,v[0],11,"#638495","start")+t(606,y+18,v[1],String(v[1]).length>15?15:19,i===4?"#198776":"#286781","end")});
 return s;
}
const CK008={
 metric:{key:"du",label:"Số bước còn sau gộp vòng"},
 hook:"Mỗi vòng có 26 chữ; gộp toàn bộ K lần nhảy, bỏ các vòng trọn rồi tiến đúng số bước dư.",
 concept:[{title:"Vị trí theo chu kỳ 26",text:"Đánh chỉ số A=0, B=1,..., Z=25. Qua Z quay về A."},{title:"Tổng bước bằng S×K",text:"Mỗi lượt tiến S bước nên K lượt tiến S×K bước. Không cần chạy lần lượt đến hàng triệu lượt."},{title:"Bỏ vòng trọn",text:"Mỗi 26 bước quay lại đúng vị trí ban đầu. Lấy dư modulo 26 giữ đúng vị trí đích."}],
 strategy:[{title:"Đổi chữ thành chỉ số",formula:"p = ord(C) - ord('A')",text:"Chỉ số từ 0 đến 25."},{title:"Gộp vòng trọn",formula:"du = ((S % 26) * (K % 26)) % 26",text:"Bỏ vòng 26 bước ở mỗi thừa số rồi lấy dư tích. Kết quả bằng (S×K)%26."},{title:"Đổi lại thành chữ",formula:"q = (p + du) % 26; kq = chr(ord('A') + q)",text:"Cộng số bước dư vào chỉ số xuất phát, lấy dư nếu qua Z, rồi đổi thành chữ in hoa."}],
 python:`C = input()
S = int(input())
K = int(input())
p = ord(C) - ord("A")
tong = S * K
du = ((S % 26) * (K % 26)) % 26
q = (p + du) % 26
kq = chr(ord("A") + q)
print(kq)`,
 parse(raw){const a=String(raw).replace(/\r?\n$/,"").split(/\r?\n/);if(a.length!==3||!/^[A-Z]$/.test(a[0]))throw Error("Ba dòng gồm một chữ cái in hoa, S và K.");const values=a.slice(1).map(ints);if(values.some(v=>v.length!==1||v[0]<1||v[0]>1000000))throw Error("S và K từ 1 đến 1.000.000.");return [a[0],values[0][0],values[1][0]]},
 trace([C,S,K]){let p=null,tong=null,du=null,q=null,kq=null,frames=[];
  const add=(line,title,detail)=>frames.push(frame(line,title,detail,{C,S,K,p:p??"—",tong:tong??"—",du:du??"—",q:q??"—",kq:kq??"—"},alphaSvg(C,S,K,p,tong,du,q,kq,title)));
  add(3,"Đọc chữ và số lượt","Xuất phát từ "+C+", "+K+" lần, mỗi lần tiến "+S+" bước.");
  p=C.charCodeAt(0)-65;add(4,"Đổi sang chỉ số",C+" có chỉ số "+p+" từ 0.");
  tong=S*K;add(5,"Gộp "+K+" lượt thành tổng bước",S+" × "+K+" = "+tong+" bước.");
  du=((S%26)*(K%26))%26;add(6,"Bỏ các vòng trọn","Tổng "+tong+" bước gồm "+Math.floor(tong/26)+" vòng trọn và dư "+du+" bước. Chỉ mô phỏng phần dư, không vẽ các vòng đã bỏ.");
  q=(p+du)%26;add(7,"Tiến phần bước dư",p+" + "+du+" lấy dư 26 = "+q+". "+(du===0?"Không đổi vị trí.":"Mũi tên tiến đúng "+du+" bước trên vòng."));
  kq=alphabet[q];add(8,"Đổi lại thành chữ","Chỉ số "+q+" là "+kq+".");
  add(9,"In chữ cái đích","Kết quả "+kq+".");
  return {output:kq,frames};
 },
 quiz:[quiz("A có chỉ số bằng bao nhiêu?",0,"Bắt đầu từ A=0."),quiz("3 bước mỗi lượt, 4 lượt: tổng bước là bao nhiêu?",12,"3×4=12 bước."),quiz("Từ A tiến 12 bước dừng ở chữ nào?","M","A=0, M=12.")],
 mistake:{wrong:"Cộng p + S*K mà không lấy dư 26.",why:"Khi vượt Z phải trở về A. Từ Y tiến 10 bước tới I chứ không ra ký tự ngoài bảng chữ cái.",input:"Y\n5\n2",wrongOutput:"c"},
 challenge:{input:"Z\n1000000\n1000000",output:"N",why:"Tổng 10^12 bước dư 14 khi chia 26. Từ Z (25), (25+14)%26=13 là N."},
 tests:[test("A\n3\n4","M","Ví dụ 1"),test("Y\n5\n2","I","Ví dụ 2"),test("Z\n1\n1","A","Qua Z"),test("A\n26\n1","A","Một vòng trọn"),test("B\n1\n26","B","K vòng đủ"),test("C\n13\n2","C","Hai nửa vòng"),test("D\n2\n14","F","Dư 2"),test("A\n1000000\n1","O","S lớn nhất"),test("A\n1\n1000000","O","K lớn nhất"),test("Z\n1000000\n1000000","N","Tổng bước 10^12")]
};
function cardsSvg(s,a,lon,nho,i,title){
 let v=bg("Xưởng thẻ số · ghép lớn nhất và nhỏ nhất",title);
 const rows=[["THẺ BAN ĐẦU",s,null],["GIẢM DẦN · SỐ LỚN NHẤT",lon??"",null],["TĂNG DẦN · ĐƯA SỐ KHÁC 0 LÊN ĐẦU",a??"",i]];
 rows.forEach((row,j)=>{const top=76+j*67;v+=r(21,top,598,62,"#fff","#aacbd6",13)+t(37,top+20,row[0],11,"#5d8293","start");
 const chars=[...row[1]],w=Math.min(43,330/Math.max(1,chars.length)),left=605-chars.length*w;
 chars.forEach((c,k)=>{const current=j===2&&i===k,lead=j===2&&k===0&&c!=="0",x=left+k*w;
  v+=`<g data-row="${j+1}" data-pos="${k}" data-digit="${c}">`+r(x+2,top+13,w-4,34,current?"#f4ce82":lead?"#aee0cc":j===1?"#d5e7f5":"#e5f0ee",current?"#c99b52":"#accbd0",7)+t(x+w/2,top+36,c,22,current?"#9a6b32":"#2d687d")+"</g>";
 });
 if(!chars.length)v+=t(592,top+42,"—",22,"#739499","end");
 });
 const result=lon===null||nho===null?"—":lon+"-"+nho;s+=r(21,301-22,598,36,"#e4f4e8","#add5bd",10)+t(320,303,result,Math.min(23,400/Math.max(1,result.length)),"#198576");
 return v;
}
const CS014={
 metric:{key:"lon",label:"Số lớn nhất"},
 hook:"Dùng đủ mọi thẻ: giảm dần cho số lớn nhất, tăng dần nhưng đưa chữ số khác 0 nhỏ nhất lên đầu cho số nhỏ nhất.",
 concept:[{title:"Cùng số chữ số, vị trí đầu quan trọng nhất",text:"Đổi một chữ lớn hơn lên trước làm số lớn hơn. Vì vậy xếp giảm dần cho số lớn nhất."},{title:"Không cho 0 đứng đầu",text:"Dãy tăng dần có thể bắt đầu bằng 0. Chọn chữ số khác 0 nhỏ nhất lên đầu rồi để các chữ số còn lại tăng dần."},{title:"Không mất thẻ trùng lặp",text:"Mỗi chữ số xuất hiện bao nhiêu lần phải dùng đủ bấy nhiêu lần, kể cả các chữ số 0."}],
 strategy:[{title:"Sắp chữ số tăng dần",formula:"a = sorted(s); lon = ''.join(a[::-1])",text:"Đảo danh sách tăng dần để tạo số lớn."},{title:"Sửa vị trí đầu nếu là 0",formula:"while a[i] == '0': i += 1",text:"Tìm chữ khác 0 nhỏ nhất. Hoán đổi nó với vị trí đầu, các số 0 còn lại nằm ngay sau."},{title:"Ghép số nhỏ và in",formula:"nho = ''.join(a); print(lon + '-' + nho)",text:"In đúng định dạng LON-NHO, không có khoảng trắng."}],
 python:`s = str(int(input()))
a = sorted(s)
lon = "".join(a[::-1])
if a[0] == "0":
    i = 0
    while a[i] == "0":
        i += 1
    a[0], a[i] = a[i], a[0]
nho = "".join(a)
print(lon + "-" + nho)`,
 parse(raw){const [a]=exact(raw,1);if(a.length!==1||a[0]<10||a[0]>1000000)throw Error("Một số nguyên N từ 10 đến 1.000.000.");return String(a[0])},
 trace(s){let a=null,lon=null,nho=null,i=null,frames=[];
  const add=(line,title,detail)=>frames.push(frame(line,title,detail,{s,a:a===null?"—":a.join(" "),lon:lon??"—",i:i??"—",nho:nho??"—"},cardsSvg(s,a===null?null:a.join(""),lon,nho,i,title)));
  add(1,"Đọc bộ thẻ","Có "+s.length+" thẻ chữ số, mỗi thẻ được dùng đúng một lần.");
  a=[...s].sort();add(2,"Sắp tăng dần","Thứ tự tăng dần: "+a.join("")+".");
  lon=a.slice().reverse().join("");add(3,"Ghép số lớn nhất","Đảo thứ tự thành "+lon+".");
  if(a[0]==="0"){
   i=0;add(5,"Đầu dãy là 0","Cần tìm chữ khác 0 đầu tiên; bắt đầu i=0.");
   while(a[i]==="0"){i++;add(7,"Dịch tới vị trí "+(i+1),"Đã đi qua một chữ 0; "+(a[i]==="0"?"chữ tiếp theo vẫn là 0.":"gặp chữ khác 0 nhỏ nhất là "+a[i]+"."));
   }
   [a[0],a[i]]=[a[i],a[0]];add(8,"Hoán đổi chữ đầu","Đưa chữ khác 0 nhỏ nhất lên đầu. Các số 0 và chữ số khác còn đủ.");
  }else add(4,"Không cần sửa chữ đầu","Chữ đầu đã khác 0; dãy tăng dần hợp lệ.");
  nho=a.join("");add(9,"Ghép số nhỏ nhất","Xếp được "+nho+".");
  add(10,"In LON-NHO","Nối hai số bằng đúng một dấu gạch ngang: "+lon+"-"+nho+".");
  return {output:lon+"-"+nho,frames};
 },
 quiz:[quiz("305, xếp giảm dần được số nào?",530,"5,3,0 tạo số 530."),quiz("Xếp tăng dần 035 chưa hợp lệ. Chữ khác 0 nhỏ nhất là gì?",3,"Đưa chữ 3 lên đầu."),quiz("Kết quả LON-NHO của 305?","530-305","Số lớn 530, số nhỏ hợp lệ 305.")],
 mistake:{wrong:"Dùng nguyên dãy tăng dần làm số nhỏ, để 0 đứng đầu.",why:"035 không phải cách ghép số có đủ ba chữ số hợp lệ. Phải đưa 3 lên đầu, giữ chữ 0 phía sau.",input:"305",wrongOutput:"530-035"},
 challenge:{input:"90100",output:"91000-10009",why:"Số lớn nhất 91000; đưa 1 lên đầu rồi xếp ba chữ 0, sau là 9 để có 10009."},
 tests:[test("305","530-305","Ví dụ 1"),test("4201","4210-1024","Ví dụ 2"),test("10","10-10","Giới hạn nhỏ nhất"),test("11","11-11","Chữ trùng"),test("321","321-123","Không có 0"),test("100","100-100","Hai số 0"),test("1010","1100-1001","Chữ 1 và 0 lặp"),test("90100","91000-10009","Ba số 0"),test("999999","999999-999999","Mọi chữ giống nhau"),test("1000000","1000000-1000000","Giới hạn lớn nhất")]
};
const lessons={LH011,CK008,CS014};
if(typeof module==="object"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
