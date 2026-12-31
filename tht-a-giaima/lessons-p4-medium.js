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
function waterSvg(S,G,qty,money,total,phase){
 let s=bg("Hóa đơn tiền nước · tính theo bậc",phase);
 const labels=["0–50 m³","51–100 m³","Trên 100 m³"], colors=["#5abfc8","#649cce","#c8a16a"];
 for(let i=0;i<3;i++){
  const x=22+i*201,n=qty[i],filled=n===null?0:i<2?n/50:n/Math.max(1,S-100);
  s+=`<g data-tier="${i+1}" data-qty="${n??""}" data-money="${money[i]??""}">`+r(x,79,194,137,"#fff","#a9c9d9",15)+t(x+97,101,labels[i],14,"#477b8a")+t(x+97,128,n===null?"—":n+" m³",20,"#255f75");
  s+=r(x+16,141,162,12,"#dcebf0","none",6);if(filled>0)s+=r(x+16,141,162*filled,12,colors[i],"none",6);
  s+=t(x+97,171,G[i]+" đ/m³",13,"#618091")+t(x+97,199,money[i]===null?"—":money[i]+" đ",17,"#256579")+"</g>";
 }
 s+=r(22,228,596,71,"#e5f6ef","#a8d6c3",15)+t(42,252,"TỔNG LƯỢNG: "+S+" m³",14,"#467c71","start")+t(42,279,"TỔNG TIỀN",18,"#226c67","start")+t(598,279,total===null?"—":total+" đ",29,"#15786d","end");
 return s;
}
const TT001={
 metric:{key:"tong",label:"Tổng tiền (đồng)"},
 hook:"Ba bậc giá không áp cùng một mức cho cả hóa đơn; chia lượng nước thành từng phần rồi cộng tiền.",
 concept:[{title:"50 m³ đầu tiên",text:"Tối đa 50 khối được tính theo G1. Nếu dùng ít hơn 50 thì chỉ trả đúng số khối đã dùng."},{title:"50 m³ kế tiếp",text:"Chỉ phần vượt 50 và không quá 100 khối tính G2, tối đa 50 khối."},{title:"Phần vượt 100 m³",text:"Chỉ những khối thứ 101 trở đi tính G3. Đây là bài toán giả định theo dữ liệu đề, không phải biểu giá thực tế."}],
 strategy:[{title:"Tách lượng ở từng bậc",formula:"s1=min(S,50); s2=min(max(S-50,0),50); s3=max(S-100,0)",text:"Mỗi phần không âm. Hai bậc đầu không quá 50; tổng ba phần đúng bằng S."},{title:"Nhân với đúng đơn giá",formula:"t1=s1*G1; t2=s2*G2; t3=s3*G3",text:"Không áp giá cao nhất cho các khối đã thuộc bậc thấp hơn."},{title:"Cộng hóa đơn",formula:"tong = t1 + t2 + t3",text:"Tổng tiền tính bằng đồng; nếu không sử dụng nước, cả ba phần bằng 0."}],
 python:`S = int(input())
G1, G2, G3 = map(int, input().split())
s1 = min(S, 50)
s2 = min(max(S - 50, 0), 50)
s3 = max(S - 100, 0)
t1 = s1 * G1
t2 = s2 * G2
t3 = s3 * G3
tong = t1 + t2 + t3
print(tong)`,
 parse(raw){const [first,G]=exact(raw,2);if(first.length!==1||G.length!==3)throw Error("Dòng 1 gồm S; dòng 2 gồm G1 G2 G3.");const S=first[0];if(S>100000||G[0]<1||G[0]>G[1]||G[1]>G[2]||G[2]>100000)throw Error("0 ≤ S ≤ 100.000; 1 ≤ G1 ≤ G2 ≤ G3 ≤ 100.000.");return {S,G}},
 trace({S,G}){let qty=[null,null,null],money=[null,null,null],total=null,frames=[];
  const add=(line,title,detail)=>frames.push(frame(line,title,detail,{S,G1:G[0],G2:G[1],G3:G[2],s1:qty[0]??"—",s2:qty[1]??"—",s3:qty[2]??"—",t1:money[0]??"—",t2:money[1]??"—",t3:money[2]??"—",tong:total??"—"},waterSvg(S,G,qty,money,total,title)));
  add(2,"Đọc lượng nước và giá","Tiêu thụ "+S+" m³. Ba bậc giá lần lượt "+G.join(", ")+" đồng.");
  qty[0]=Math.min(S,50);add(3,"Tách bậc 1","Bậc đầu có "+qty[0]+" m³.");
  qty[1]=Math.min(Math.max(S-50,0),50);add(4,"Tách bậc 2","Bậc kế có "+qty[1]+" m³.");
  qty[2]=Math.max(S-100,0);add(5,"Tách bậc 3","Phần vượt 100 là "+qty[2]+" m³. Tổng các phần = "+S+".");
  for(let i=0;i<3;i++){money[i]=qty[i]*G[i];add(6+i,"Tính tiền bậc "+(i+1),qty[i]+" × "+G[i]+" = "+money[i]+" đồng.");}
  total=money.reduce((a,b)=>a+b,0);add(9,"Cộng ba khoản",money.join(" + ")+" = "+total+" đồng.");add(10,"In tổng tiền","Hóa đơn theo dữ liệu đề là "+total+" đồng.");
  return {output:String(total),frames};
 },
 quiz:[quiz("S=70, bậc 1 có mấy m³?",50,"Bậc 1 nhận tối đa 50."),quiz("Bậc 2 tính tiền bao nhiêu đồng nếu G2=8000?",160000,"20 × 8000 = 160000."),quiz("Hóa đơn khi S=70, G1=6000, G2=8000, G3=10000?",460000,"50×6000 + 20×8000 = 460000.")],
 mistake:{wrong:"Nếu S>50, lấy toàn bộ S nhân G2.",why:"Chỉ phần vượt 50 được tính G2; 50 khối đầu vẫn tính giá G1.",input:"70\n6000 8000 10000",wrongOutput:"560000"},
 challenge:{input:"101\n2 3 5",output:"255",why:"50×2 + 50×3 + 1×5 = 255."},
 tests:[test("70\n6000 8000 10000","460000","Ví dụ 1"),test("120\n5000 7000 9000","780000","Ví dụ 2"),test("0\n1 2 3","0","Không dùng nước"),test("1\n2 3 5","2","Một khối"),test("50\n2 3 5","100","Đúng 50"),test("51\n2 3 5","103","Qua mốc 50"),test("100\n2 3 5","250","Đúng 100"),test("101\n2 3 5","255","Qua mốc 100"),test("100000\n1 1 1","100000","Cùng đơn giá"),test("100000\n100000 100000 100000","10000000000","S và đơn giá lớn nhất")]
};
function runSvg(S,i,start,dem,kq,phase,closed){
 const at=i===null?0:i, begin=Math.max(0,Math.min(at-6,S.length-12)),end=Math.min(S.length,begin+12),chars=S.slice(begin,end);
 let s=bg("Tín hiệu ký tự · nén đoạn liên tiếp",phase)+r(21,80,598,124,"#fff","#a9c9d9",15);
 s+=t(37,101,"XÂU GỐC · "+S.length+" ký tự",13,"#527c90","start");
 const w=Math.min(44,540/Math.max(1,chars.length)),left=320-chars.length*w/2;
 [...chars].forEach((c,j)=>{const idx=begin+j,x=left+j*w,active=idx>=start&&idx<=at;
   s+=`<g data-xau-index="${idx}" data-active="${active?1:0}">`+r(x+2,117,w-4,42,active?"#a8dfc9":idx<start?"#d9e7f1":"#f4e6c4",active?"#459f90":"#a9c5d0",8)+t(x+w/2,145,c,22,"#285b75")+t(x+w/2,176,idx+1,11,"#688795")+"</g>";
 });
 if(begin>0)s+=t(32,145,"…",17,"#5e8a99");
 if(end<S.length)s+=t(608,145,"…",17,"#5e8a99");
 s+=t(39,194,"Đoạn "+(start+1)+"–"+(at+1)+" · "+dem+" ký tự"+(closed?" (đã lưu)":""),13,"#377f75","start");
 s+=r(21,217,598,82,"#e5f5ef","#a9d1bd",14)+t(38,240,"ĐOẠN ĐÃ NÉN: "+kq.length,13,"#487e76","start");
 const preview=kq.length<=7?kq:kq.slice(0,3).concat(["…"],kq.slice(-3));
 const joined=preview.join(" · ");s+=t(38,270,joined||"Chưa lưu đoạn nào",Math.min(21,Math.max(12,Math.floor(570/Math.max(1,joined.length)*1.5))),"#186d65","start");
 s+=t(600,291,"Mỗi đoạn đều có số đếm",11,"#5a8681","end");
 return s;
}
const XK008={
 metric:{key:"dem",label:"Độ dài đoạn hiện tại"},
 hook:"Chỉ nén các chữ giống nhau đứng cạnh nhau; đổi chữ thì đóng đoạn cũ, bắt đầu đoạn mới.",
 concept:[{title:"Cùng chữ và liền nhau",text:"aaabb gồm đoạn aaa rồi bb. Hai chữ a cách nhau bởi chữ b thuộc hai đoạn khác nhau."},{title:"Ký tự lẻ vẫn ghi số 1",text:"a phải thành a1. Kết quả luôn ghi chữ và số lần lặp, kể cả số 1."},{title:"Đừng quên đoạn cuối",text:"Chỉ khi gặp chữ khác, ta mới lưu đoạn cũ. Đoạn cuối không có chữ tiếp theo nên phải lưu thêm sau vòng lặp."}],
 strategy:[{title:"Đếm từ chữ đầu",formula:"dem = 1; kq = []",text:"Xâu không rỗng; đoạn đầu đã có một ký tự."},{title:"Duyệt ký tự kế tiếp",formula:"if S[i] == S[i-1]: dem += 1",text:"Nếu cùng chữ, tăng độ dài. Nếu khác, lưu chữ trước kèm dem, rồi đặt dem=1."},{title:"Lưu đoạn cuối và ghép",formula:"kq.append(S[-1] + str(dem)); print(''.join(kq))",text:"Ghép mọi đoạn theo đúng thứ tự, không đảo hay gộp các đoạn xa nhau."}],
 python:`S = input()
dem = 1
kq = []
for i in range(1, len(S)):
    if S[i] == S[i - 1]:
        dem += 1
    else:
        kq.append(S[i - 1] + str(dem))
        dem = 1
kq.append(S[-1] + str(dem))
print("".join(kq))`,
 parse(raw){const s=String(raw).replace(/\r?\n$/,"");if(s.length<1||s.length>10000||/[^a-z]/.test(s))throw Error("Nhập đúng một dòng, từ 1 đến 10.000 chữ cái thường a–z, không có dấu cách.");return s},
 trace(S){let dem=1,kq=[],i=null,start=0,frames=[];
  const add=(line,title,detail,closed=false)=>frames.push(frame(line,title,detail,{n:S.length,i:i??"—",dem,bat_dau:start,so_doan:kq.length,kq:kq.length<=10?kq.join(""):kq.slice(0,4).join("")+"…"+kq.slice(-4).join("")},runSvg(S,i,start,dem,kq,title,closed)));
  add(3,"Khởi tạo","Đã xét chữ đầu tiên "+S[0]+"; độ dài đoạn là 1.");
  let grouped=0,groupStart=0;
  for(let q=1;q<S.length;q++){
   i=q;let same=S[q]===S[q-1],out=null;
   if(same)dem++;else{out=S[q-1]+String(dem);kq.push(out);dem=1;start=q;}
   if(q<=6||q>=S.length-4||S.length<=12){add(same?6:9,same?"Hai ký tự giống nhau":"Đóng đoạn "+out,same?"Chữ "+S[q]+" giống chữ trước, tăng dem thành "+dem+".":"Lưu "+out+", bắt đầu đoạn chữ "+S[q]+" có dem=1.");}
   else{if(!grouped)groupStart=q;grouped++;if(q===S.length-5)add(same?6:9,"Gộp "+grouped+" lượt duyệt","Đã duyệt thật các ký tự vị trí "+(groupStart+1)+" tới "+(q+1)+". Minh họa trạng thái ở lượt cuối nhóm; lịch đoạn vẫn lưu đầy đủ.")}
  }
  kq.push(S.at(-1)+String(dem));add(10,"Lưu nốt đoạn cuối","Sau vòng lặp, lưu "+S.at(-1)+dem+".",true);add(11,"Ghép xâu nén","Ghép "+kq.length+" đoạn đã lưu theo thứ tự.",true);
  return {output:kq.join(""),frames};
 },
 quiz:[quiz("aaabbcccc: đoạn đầu gồm mấy chữ a?",3,"Ba chữ a liền nhau."),quiz("Ghi đoạn bb như thế nào?","b2","Chữ b kèm số lần lặp 2."),quiz("Xâu nén của aaabbcccc là gì?","a3b2c4","Ghép lần lượt a3, b2, c4.")],
 mistake:{wrong:"Đếm số lần xuất hiện chữ trong cả xâu rồi gộp chung.",why:"aba có hai đoạn a riêng do ngăn cách bởi b. Không thể gộp hai đoạn lại.",input:"aba",wrongOutput:"a2b1"},
 challenge:{input:"aabaca",output:"a2b1a1c1a1",why:"Các đoạn là aa, b, a, c, a. Mỗi đoạn riêng đều ghi số đếm."},
 tests:[test("aaabbcccc","a3b2c4","Ví dụ 1"),test("abcdd","a1b1c1d2","Ví dụ 2"),test("z","z1","Một ký tự"),test("aaaa","a4","Một đoạn"),test("abc","a1b1c1","Mọi đoạn lẻ"),test("aba","a1b1a1","Cùng chữ không liên tiếp"),test("aabaca","a2b1a1c1a1","Nhiều đoạn tách"),test("aaaaaaaaaa","a10","Số đếm hai chữ số"),test("zzzza","z4a1","Đoạn cuối một chữ"),test("a".repeat(10000),"a10000","Độ dài lớn nhất")]
};
function triangleSvg(N,rows,current,dem,checked,skipped,title){
 let s=bg("Xưởng mộc · ghép ba thanh khác vị trí",title)+r(21,79,598,151,"#fff","#a9c9d9",15);
 if(current===null){s+=t(320,110,N+" thanh gỗ đã sẵn sàng",20,"#28647a")+t(320,139,"Sắp xếp từ ngắn đến dài để dễ so sánh.",15,"#598194");const n=Math.min(N,8),largest=rows[n-1].len;for(let i=0;i<n;i++){s+=r(54,151+i*8,Math.max(2,228*rows[i].len/largest),5,"#b89b75","none",2)}s+=t(599,219,N>8?"8 thanh đầu đại diện":"Toàn bộ các thanh","12","#587d8a","end");}
 else{
  const {i,j,k,ok}=current,a=rows[i],b=rows[j],c=rows[k],arr=[a,b,c],colors=["#d7a76b","#9dc8a7","#7daecf"];
  arr.forEach((v,q)=>{const y=105+q*35,width=Math.max(1,183*v.len/c.len);s+=`<g data-wood-index="${v.id}" data-wood-length="${v.len}">`+t(38,y,"#"+v.id,12,"#527989","start")+r(72,y-11,width,10,colors[q],"none",3)+t(272,y,v.len,13,"#2b607a","end")+"</g>";});
  s+=t(38,218,a.len+" + "+b.len+(ok?" > ":" ≤ ")+c.len,17,ok?"#177d75":"#b66f3a","start");
  if(ok){
   const z=(a.len*a.len+c.len*c.len-b.len*b.len)/(2*c.len),h=Math.sqrt(Math.max(0,a.len*a.len-z*z)),scale=Math.min(205/c.len,86/Math.max(h,1));
   const base=395,by=194,x2=base+c.len*scale,topX=base+z*scale,topY=by-h*scale;
   s+=`<path data-triangle-valid="1" d="M${base} ${by}L${x2} ${by}L${topX} ${topY}Z" fill="#c8e8d6" stroke="#57a98e" stroke-width="1.7"/>`+path(`M${base} ${by}L${topX} ${topY}L${x2} ${by}Z`,"#288e7d",4)+t(501,218,"Khép kín",14,"#168477");
  }else{
   const scale=205/c.len;
   s+=`<g data-triangle-valid="0">`+path(`M389 176h${a.len*scale}m0 0h${b.len*scale}`,"#d9a25d",8)+path("M389 192h205","#78a7cb",7)+t(501,215,"Không khép kín",14,"#b77942")+"</g>";
  }
 }
 const items=[["ĐÃ XÉT",checked,"#e4eff9"],["BỎ QUA CHẮC CHẮN SAI",skipped,"#fff1d8"],["HỢP LỆ",dem,"#def4e9"]];
 items.forEach((v,i)=>{let x=21+i*201;s+=r(x,243,194,57,v[2],"#b4d0d4",12)+t(x+97,262,v[0],11,"#527b89")+t(x+97,290,v[1],25,i===2?"#158674":"#2b6886")});
 return s;
}
const DT003={
 metric:{key:"dem",label:"Bộ ba hợp lệ"},
 hook:"Ba thanh khác vị trí; chỉ ghép được nếu hai cạnh ngắn cộng lại lớn hơn cạnh dài nhất.",
 concept:[{title:"Chọn vị trí, không chọn giá trị",text:"Các thanh bằng nhau nhưng nằm ở vị trí khác nhau vẫn là các thanh khác nhau."},{title:"Kiểm bất đẳng thức tam giác",text:"Sau khi sắp xếp ba cạnh a≤b≤c, chỉ cần a+b>c. Dấu bằng không ghép thành tam giác."},{title:"Dừng sớm trên danh sách đã sắp",text:"Khi c đã lớn hơn hoặc bằng tổng hai cạnh ngắn, thanh dài hơn ở phía sau cũng không thể ghép."}],
 strategy:[{title:"Sắp xếp độ dài",formula:"a.sort()",text:"Việc đổi thứ tự không gộp thanh trùng độ dài; mọi thanh vẫn giữ một vị trí riêng."},{title:"Duyệt ba vị trí tăng",formula:"for i ...; for j in range(i+1,...); for k in range(j+1,...)",text:"Mỗi bộ ba vị trí chỉ xét một lần. Hai vị trí đầu có cạnh ngắn hơn hoặc bằng cạnh cuối."},{title:"Kiểm và đếm",formula:"if a[i] + a[j] > a[k]: dem += 1",text:"Nếu sai thì dừng vòng lặp k; các thanh phía sau còn dài hơn. Khi đúng, tăng đếm một bộ ba."}],
 python:`N = int(input())
a = list(map(int, input().split()))
a.sort()
dem = 0
for i in range(N - 2):
    for j in range(i + 1, N - 1):
        for k in range(j + 1, N):
            if a[i] + a[j] > a[k]:
                dem += 1
            else:
                break
print(dem)`,
 parse(raw){const [first,a]=exact(raw,2);if(first.length!==1)throw Error("Dòng 1 chứa N.");const N=first[0];if(N<3||N>60||a.length!==N||a.some(x=>x<1||x>1000000))throw Error("3 ≤ N ≤ 60; có đúng N độ dài từ 1 đến 1.000.000.");return {N,a}},
 trace({N,a}){
   const rows=a.map((len,i)=>({len,id:i+1})).sort((a,b)=>a.len-b.len||a.id-b.id),sortPreview=rows.length<=12?rows.map(v=>v.len).join(" "):rows.slice(0,6).map(v=>v.len).join(" ")+" … "+rows.slice(-4).map(v=>v.len).join(" ");
   let dem=0,checked=0,skipped=0,curr=null,frames=[],history=[];
   const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N,a:sortPreview,i:curr?.i??"—",j:curr?.j??"—",k:curr?.k??"—",dem,da_xet:checked,bo_qua:skipped},triangleSvg(N,rows,curr,dem,checked,skipped,title)));
   add(4,"Sắp xếp, giữ từng thanh","Đã sắp độ dài từ ngắn đến dài. Các thanh vẫn riêng biệt; hình ghi số # của vị trí gốc.");
   for(let i=0;i<N-2;i++)for(let j=i+1;j<N-1;j++)for(let k=j+1;k<N;k++){
      const ok=rows[i].len+rows[j].len>rows[k].len;checked++;if(ok)dem++;else skipped+=N-k-1;
      history.push({i,j,k,ok,dem,checked,skipped});
      if(!ok)break;
   }
   for(let q=0;q<history.length;q++){
      const h=history[q],last=history.length;
      if(q<6||q>=last-4||last<=11||q===last-5){curr=h;dem=h.dem;checked=h.checked;skipped=h.skipped;
       const a=rows[h.i],b=rows[h.j],c=rows[h.k];
       if(q===last-5&&q>=6){const prior=history[5];add(h.ok?9:11,"Gộp "+(q-5)+" lượt kiểm","Đã xét thật "+(q-5)+" bộ ba trong nhóm và bỏ qua "+(skipped-prior.skipped)+" bộ ba chắc chắn sai. Hình minh họa bộ ba cuối nhóm; đếm tăng "+(dem-prior.dem)+".");}
       else add(h.ok?9:11,h.ok?"Ba thanh khép kín":"Ba thanh không khép kín","Thanh gốc #"+a.id+", #"+b.id+", #"+c.id+": "+a.len+" + "+b.len+(h.ok?" > ":" ≤ ")+c.len+(h.ok?". Tăng đếm một.":". Không đếm; bỏ qua "+(N-h.k-1)+" thanh dài hơn cho cùng cặp."));
      }
   }
   add(12,"In số bộ ba hợp lệ","Đã kiểm "+checked+" bộ ba, bỏ qua "+skipped+" bộ ba chắc chắn sai; số bộ ba hợp lệ = "+dem+".");
   return {output:String(dem),frames};
 },
 quiz:[quiz("Thanh 3,4,5: có khép kín không? (YES/NO)","YES","3 + 4 = 7 > 5."),quiz("Thanh 3,5,8: có khép kín không? (YES/NO)","NO","3 + 5 = 8; dấu bằng không tạo diện tích."),quiz("Với 3,4,5,8 có mấy bộ ba hợp lệ?",2,"(3,4,5) và (4,5,8).")],
 mistake:{wrong:"Dùng dấu >= thay cho > khi kiểm tra.",why:"Tổng hai cạnh nhỏ bằng cạnh lớn thì ba thanh chỉ nằm trên đường thẳng.",input:"4\n3 4 5 8",wrongOutput:"3"},
 challenge:{input:"4\n2 2 2 3",output:"4",why:"Bốn bộ ba vị trí đều ghép được; ba thanh độ dài 2 không bị gộp thành một thanh."},
 tests:[test("4\n3 4 5 8","2","Ví dụ 1"),test("5\n2 3 4 5 6","7","Ví dụ 2"),test("3\n3 4 5","1","Tam giác đúng"),test("3\n1 2 3","0","Dấu bằng bị loại"),test("3\n1 1 3","0","Không đủ"),test("3\n5 3 4","1","Chưa sắp xếp"),test("4\n2 2 2 3","4","Trùng độ dài nhưng khác vị trí"),test("5\n1 1 1 1 1","10","Tất cả bằng nhau"),test("3\n999999 1 1000000","0","Giới hạn và dấu bằng"),test("60\n"+Array(60).fill(1000000).join(" "),"34220","N lớn nhất, mọi bộ ba hợp lệ")]
};
const lessons={TT001,XK008,DT003};
if(typeof module==="object"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
