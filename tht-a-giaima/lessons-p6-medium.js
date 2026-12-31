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
function paperSvg(A,B,K,cot,hang,tong,title){
 let s=bg("Xưởng thủ công · cắt thẻ vuông",title)+r(22,79,387,221,"#fff","#a9c9d9",15)+r(422,79,197,221,"#fff","#a9c9d9",15);
 const scale=Math.min(327/A,143/B),w=A*scale,h=B*scale,x=215-w/2,y=179-h/2,side=K*scale;
 const a=cot===null?null:cot*K,b=hang===null?null:hang*K;
 s+=`<g data-paper-a="${A}" data-paper-b="${B}" data-card-k="${K}" data-cols="${cot??""}" data-rows="${hang??""}">`+`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="0" fill="#f0d6b0" stroke="#987b53" stroke-width="1.6"/>`;
 if(a!==null&&b!==null){
   if(a>0&&b>0){
    s+=`<rect data-cut-area="1" x="${x}" y="${y}" width="${a*scale}" height="${b*scale}" fill="#a5d9c7" stroke="#4d9d8c" stroke-width="1.2"/>`;
    if(cot<=14&&hang<=10&&side>=3){
     for(let i=1;i<cot;i++)s+=path(`M${x+i*side} ${y}V${y+b*scale}`,"#5eaa98",1.5);
     for(let j=1;j<hang;j++)s+=path(`M${x} ${y+j*side}H${x+a*scale}`,"#5eaa98",1.5);
    }
   }
 }else if(a!==null&&a>0){s+=`<rect x="${x}" y="${y}" width="${a*scale}" height="${h}" fill="#a7cbd9" opacity=".7"/>`;if(cot<=14&&side>=3)for(let i=1;i<cot;i++)s+=path(`M${x+i*side} ${y}V${y+h}`,"#6c9eb6",1.5);}
 s+="</g>"+t(215,101,A+" × "+B+" cm · cạnh thẻ "+K+" cm",14,"#537c8c");
 s+=t(215,275,cot===null?"Tấm bìa ban đầu":hang===null?"Chia theo chiều dài":cot===0||hang===0?"Không đủ cạnh để cắt thẻ":cot>14||hang>10||side<3?"Vùng xanh gộp "+cot+" × "+hang+" thẻ":"Xanh: thẻ trọn · vàng: phần thừa",13,"#477c80");
 const labels=[["THẺ MỖI HÀNG",cot??"—"],["SỐ HÀNG",hang??"—"],["THỪA DÀI · RỘNG",cot===null||hang===null?"—":(A%K)+" · "+(B%K)+" cm"],["TỔNG THẺ",tong??"—"]];
 labels.forEach((v,i)=>{const yy=101+i*50;s+=t(521,yy,v[0],11,"#668693")+t(521,yy+26,v[1],i===3?24:20,i===3?"#168678":"#275f78")});
 return s;
}
const LH005={
 metric:{key:"tong",label:"Tổng thẻ vuông"},
 hook:"Cắt theo lưới đường thẳng song song mép bìa như đề bài; chỉ tính ô vuông đủ cạnh K, không ghép phần thừa.",
 concept:[{title:"Mỗi thẻ là hình vuông trọn",text:"Thẻ có cạnh K cm. Nếu tấm bìa ngắn hơn K theo một chiều thì không thể có thẻ trọn."},{title:"Chia nguyên hai chiều",text:"A // K cho số thẻ theo chiều dài, B // K cho số hàng. Phần dư ở mép phải hoặc mép dưới không làm được thẻ nữa."},{title:"Nhân số hàng với số thẻ mỗi hàng",text:"Theo cách cắt hàng/cột song song mép bìa của đề, mỗi hàng chứa cùng số thẻ; đặt các hàng sát nhau đạt số thẻ theo lưới tối đa."}],
 strategy:[{title:"Đếm thẻ mỗi hàng",formula:"cot = A // K",text:"Chia chiều dài A cho cạnh K, bỏ phần dư."},{title:"Đếm số hàng",formula:"hang = B // K",text:"Chia chiều rộng B cho cạnh K, bỏ phần dư. Nếu một kết quả bằng 0 thì không đủ cắt thẻ."},{title:"Tổng số thẻ",formula:"tong = cot * hang",text:"Nhân hai số nguyên. Không lấy diện tích tổng chia diện tích thẻ vì hai mép thừa không được ghép."}],
 python:`A, B, K = map(int, input().split())
cot = A // K
hang = B // K
tong = cot * hang
print(tong)`,
 parse(raw){const [a]=exact(raw,1);if(a.length!==3||a.some(v=>v<1||v>100000))throw Error("Một dòng gồm A B K, mỗi số từ 1 đến 100.000.");return a},
 trace([A,B,K]){let cot=null,hang=null,tong=null,frames=[];
  const add=(line,title,detail)=>frames.push(frame(line,title,detail,{A,B,K,cot:cot??"—",hang:hang??"—",tong:tong??"—"},paperSvg(A,B,K,cot,hang,tong,title)));
  add(1,"Đọc kích thước","Tấm bìa "+A+" × "+B+" cm, cạnh thẻ "+K+" cm.");
  cot=Math.floor(A/K);add(2,"Chia theo chiều dài",A+" // "+K+" = "+cot+" thẻ mỗi hàng; dư "+(A%K)+" cm.");
  hang=Math.floor(B/K);add(3,"Chia theo chiều rộng",B+" // "+K+" = "+hang+" hàng; dư "+(B%K)+" cm.");
  tong=cot*hang;add(4,"Nhân hai chiều",cot+" × "+hang+" = "+tong+". "+(tong===0?"Không đủ một cạnh K.":"Phần thừa không ghép, mỗi ô xanh là một thẻ (hoặc vùng gộp đúng số thẻ)."));
  add(5,"In số thẻ tối đa","Cắt được "+tong+" thẻ vuông trọn.");
  return {output:String(tong),frames};
 },
 quiz:[quiz("Tấm 10×7 cm, thẻ cạnh 3 cm: mỗi hàng có mấy thẻ?",3,"10 // 3 = 3, dư 1."),quiz("Xếp được mấy hàng?",2,"7 // 3 = 2, dư 1."),quiz("Có tối đa mấy thẻ?",6,"3 × 2 = 6.")],
 mistake:{wrong:"Lấy diện tích A×B chia K×K rồi bỏ phần dư.",why:"Hai mép thừa không được dán ghép. 10×7 chia 9 được 7 nhưng chỉ đặt trọn 3×2 = 6 hình vuông.",input:"10 7 3",wrongOutput:"7"},
 challenge:{input:"4 20 5",output:"0",why:"Tấm bìa chỉ rộng 4 cm theo một chiều, không đủ cạnh 5; dù chiều kia rất dài vẫn không cắt được thẻ."},
 tests:[test("10 7 3","6","Ví dụ 1"),test("15 12 4","9","Ví dụ 2"),test("1 1 1","1","Tối thiểu"),test("4 20 5","0","Chiều dài không đủ"),test("20 4 5","0","Chiều rộng không đủ"),test("4 4 5","0","Cả hai chiều không đủ"),test("10 10 5","4","Vừa khít"),test("7 11 2","15","Dư hai mép"),test("100000 100000 1","10000000000","Giới hạn lớn nhất"),test("100000 1 100000","0","Tấm rất hẹp")]
};
function digitSvg(s,i,so,best,title){
 let v=bg("Thẻ chữ số · bỏ đúng một thẻ",title)+r(21,79,598,120,"#fff","#aacbd6",15);
 v+=t(38,100,"SỐ BAN ĐẦU · "+s.length+" THẺ",13,"#577e91","start");
 const w=60,left=320-s.length*w/2;
 [...s].forEach((c,j)=>{const x=left+j*w,del=j===i;
  v+=`<g data-digit-index="${j}" data-digit="${c}" data-deleted="${del?1:0}">`+r(x+3,111,w-6,55,del?"#f6d2d0":"#dcefeb",del?"#cf827c":"#88bdac",9)+t(x+w/2,146,c,29,del?"#b66f68":"#285f72")+t(x+w/2,182,j+1,12,"#668491");
  if(del)v+=path(`M${x+9} 159L${x+w-9} 119`,"#b96460",3);
  v+="</g>";
 });
 v+=r(21,211,291,88,"#e5f0fa","#b0ccde",14)+r(328,211,291,88,"#e3f4e9","#a8d4bd",14);
 v+=t(166,233,"BỎ THẺ NÀY → SỐ MỚI",12,"#588398")+t(166,264,so===null?"—":so,26,"#286785")+t(166,288,i===null?"Chưa thử":"Ghép: "+s.slice(0,i)+s.slice(i+1),13,"#527d93");
 v+=t(473,233,"LỚN NHẤT ĐÃ TÌM",12,"#57877b")+t(473,275,best<0?"—":best,29,"#138779");
 return v;
}
const CS009={
 metric:{key:"lon_nhat",label:"Số lớn nhất đã tìm"},
 hook:"Thử bỏ lần lượt từng vị trí rồi so sánh giá trị; thứ tự các thẻ còn lại phải giữ nguyên.",
 concept:[{title:"Bỏ đúng một chữ số",text:"Mỗi cách thử bỏ đúng một vị trí. Các chữ số khác ghép lại theo trật tự cũ."},{title:"So sánh bằng giá trị số",text:"Nếu sau khi bỏ chữ số đầu có chữ số 0 đứng đầu, đổi chuỗi sang số nguyên: 001 thành 1, 00 thành 0."},{title:"Chọn lớn nhất trong mọi cách thử",text:"N có tối đa 7 chữ số nên thử hết các vị trí rất nhanh, không cần mẹo phức tạp."}],
 strategy:[{title:"Đọc số dưới dạng chuỗi chuẩn",formula:"s = str(int(input())); lon_nhat = -1",text:"Biểu diễn số tự nhiên bằng các chữ số, khởi tạo mốc nhỏ hơn mọi kết quả có thể."},{title:"Bỏ một vị trí",formula:"so = int(s[:i] + s[i+1:])",text:"Ghép phần trước và sau vị trí i; còn ít nhất một chữ số."},{title:"Giữ giá trị lớn nhất",formula:"lon_nhat = max(lon_nhat, so)",text:"Tiếp tục thử đến hết mọi vị trí rồi in số lớn nhất."}],
 python:`s = str(int(input()))
lon_nhat = -1
for i in range(len(s)):
    so = int(s[:i] + s[i + 1:])
    lon_nhat = max(lon_nhat, so)
print(lon_nhat)`,
 parse(raw){const [a]=exact(raw,1);if(a.length!==1||a[0]<10||a[0]>1000000)throw Error("Một số nguyên N từ 10 đến 1.000.000.");return String(a[0])},
 trace(s){let i=null,so=null,best=-1,frames=[];
  const add=(line,title,detail)=>frames.push(frame(line,title,detail,{s,i:i??"—",so:so??"—",lon_nhat:best},digitSvg(s,i,so,best,title)));
  add(2,"Chuẩn bị thử mọi vị trí","Số có "+s.length+" chữ số; mốc lớn nhất ban đầu = -1.");
  for(let q=0;q<s.length;q++){i=q;const joined=s.slice(0,i)+s.slice(i+1);so=Number(joined);const old=best;best=Math.max(best,so);add(5,"Bỏ chữ số ở vị trí "+(q+1),"Bỏ '"+s[q]+"', ghép '"+joined+"' thành số "+so+". "+(so>old?"Cập nhật lớn nhất thành ":"Giữ lớn nhất bằng ")+best+".");}
  add(6,"In số lớn nhất","Đã thử hết "+s.length+" vị trí; số lớn nhất là "+best+".");
  return {output:String(best),frames};
 },
 quiz:[quiz("4275, xóa chữ số ở vị trí thứ nhất thì còn số nào?",275,"Bỏ 4, giữ 275."),quiz("Xóa chữ số 2 trong 4275 thì còn số nào?",475,"Giữ 4,7,5 đúng thứ tự."),quiz("Số lớn nhất khi xóa một chữ số khỏi 4275?",475,"Các cách là 275,475,425,427; lớn nhất 475.")],
 mistake:{wrong:"Xóa chữ số nhỏ nhất, không xét vị trí.",why:"Số lớn hay nhỏ phụ thuộc chữ số đứng trước. 2817 bỏ chữ 1 nhỏ nhất chỉ được 287, nhưng bỏ chữ 2 đầu tiên được 817. Cần thử mọi vị trí.",input:"2817",wrongOutput:"287"},
 challenge:{input:"1000",output:"100",why:"Bỏ chữ số 1 được 000, giá trị 0. Bỏ bất kỳ chữ 0 nào được 100, lớn hơn 0."},
 tests:[test("4275","475","Ví dụ 1"),test("9518","958","Ví dụ 2"),test("10","1","Giới hạn nhỏ nhất"),test("11","1","Hai chữ giống nhau"),test("19","9","Xóa đầu"),test("90","9","Xóa cuối"),test("12345","2345","Tăng dần"),test("54321","5432","Giảm dần"),test("2131","231","Chữ nhỏ trùng nhưng vị trí khác"),test("2817","817","Không chỉ bỏ chữ nhỏ nhất"),test("1000","100","Nhiều chữ 0"),test("1000000","100000","Giới hạn lớn nhất")]
};
function countSvg(a,tram,chuc,don,dem,title){
 let s=bg("Bộ thẻ chữ số · lập số có ba chữ",title)+r(21,79,598,97,"#fff","#a9c9d9",15);
 const w=Math.min(53,548/a.length),left=320-a.length*w/2;
 s+=t(38,101,"CÁC THẺ ĐƯỢC PHÁT · "+a.length+" THẺ",12,"#5a7d90","start");
 a.forEach((d,i)=>{let x=left+i*w,leading=d!==0;
  s+=`<g data-card-digit="${d}" data-leading-ok="${leading?1:0}">`+r(x+2,112,w-4,43,leading?"#dcefeb":"#f5d8d4",leading?"#8cbfac":"#cb9990",9)+t(x+w/2,141,d,23,leading?"#286574":"#af655f")+"</g>";
 });
 s+=t(600,169,"0 chỉ được đứng ở hàng chục hoặc hàng đơn vị",12,"#8d7068","end");
 const slots=[["HÀNG TRĂM",tram,"Khác 0"],["HÀNG CHỤC",chuc,"Bỏ thẻ vừa chọn"],["HÀNG ĐƠN VỊ",don,"Bỏ hai thẻ đã chọn"]];
 slots.forEach((v,i)=>{const x=21+i*201;s+=`<g data-slot="${i+1}" data-ways="${v[1]??""}">`+r(x,187,194,75,i===0?"#e2f3e9":i===1?"#e6f0fa":"#fff0d6","#aeced3",13)+t(x+97,204,v[0],12,"#5c7d8b")+t(x+97,231,v[1]??"—",26,"#2e7180")+t(x+97,251,v[2],11,"#64848a")+"</g>";if(i<2)s+=t(x+198,229,"×",15,"#7b9da2");});
 s+=r(21,273,598,27,"#e0f3e9","#a9d2c0",8)+t(320,293,"TỔNG SỐ CÁCH: "+(dem??"—"),19,"#158376");
 return s;
}
const DT008={
 metric:{key:"dem",label:"Tổng số hợp lệ"},
 hook:"Ba vị trí phải dùng ba thẻ khác nhau. Chữ số hàng trăm không được là 0, nhưng hai vị trí sau có thể dùng 0.",
 concept:[{title:"Hàng trăm khác 0",text:"Nếu thẻ 0 có trong bộ thì loại nó khỏi lựa chọn đầu tiên; số được lập phải có đúng ba chữ số."},{title:"Hàng chục không trùng",text:"Sau khi chọn một thẻ hàng trăm, còn K−1 thẻ bất kể hàng trăm là chữ số nào. Thẻ 0 nếu có vẫn dùng được."},{title:"Hàng đơn vị còn K−2 thẻ",text:"Sau khi chọn hai vị trí đầu, còn K−2 thẻ. Nhân số cách ở ba vị trí để đếm toàn bộ."}],
 strategy:[{title:"Kiểm có chữ số 0",formula:"if 0 in a: tram = K - 1; else: tram = K",text:"Số lựa chọn hàng trăm giảm một nếu có thẻ 0."},{title:"Số lựa chọn còn lại",formula:"chuc = K - 1; don_vi = K - 2",text:"Không dùng lại các thẻ đã chọn."},{title:"Áp dụng quy tắc nhân",formula:"dem = tram * chuc * don_vi",text:"Mỗi bộ lựa chọn tạo một số ba chữ số khác nhau; in số lượng, không cần liệt kê."}],
 python:`K = int(input())
a = list(map(int, input().split()))
if 0 in a:
    tram = K - 1
else:
    tram = K
chuc = K - 1
don_vi = K - 2
dem = tram * chuc * don_vi
print(dem)`,
 parse(raw){const [first,a]=exact(raw,2);if(first.length!==1)throw Error("Dòng 1 chứa K.");const K=first[0];if(K<3||K>10||a.length!==K||a.some(x=>x<0||x>9)||new Set(a).size!==K)throw Error("3 ≤ K ≤ 10; phải có đúng K chữ số khác nhau từ 0 đến 9.");return {K,a}},
 trace({K,a}){let tram=null,chuc=null,don=null,dem=null,frames=[];
  const zero=a.includes(0),add=(line,title,detail)=>frames.push(frame(line,title,detail,{K,a:a.join(" "),co_so_0:zero?"True":"False",tram:tram??"—",chuc:chuc??"—",don_vi:don??"—",dem:dem??"—"},countSvg(a,tram,chuc,don,dem,title)));
  add(2,"Đọc bộ thẻ","Có "+K+" thẻ khác nhau: "+a.join(", ")+".");
  tram=zero?K-1:K;add(zero?4:6,"Chọn hàng trăm",(zero?"Có 0 nên loại 0 khỏi vị trí đầu.":"Không có 0; mọi thẻ đều được đứng đầu.")+" Có "+tram+" cách.");
  chuc=K-1;add(7,"Chọn hàng chục","Đã dùng một thẻ, còn "+chuc+" cách, kể cả thẻ 0 nếu có.");
  don=K-2;add(8,"Chọn hàng đơn vị","Đã dùng hai thẻ khác nhau, còn "+don+" cách.");
  dem=tram*chuc*don;add(9,"Nhân số cách",tram+" × "+chuc+" × "+don+" = "+dem+".");
  add(10,"In số hợp lệ","Lập được "+dem+" số có đúng ba chữ số khác nhau.");
  return {output:String(dem),frames};
 },
 quiz:[quiz("Với 0,2,5: hàng trăm có mấy lựa chọn?",2,"Chỉ 2 và 5; 0 không đứng đầu."),quiz("Sau khi chọn hàng trăm, còn mấy lựa chọn hàng chục?",2,"Còn 3−1 = 2 thẻ."),quiz("Tổng có bao nhiêu số ba chữ số?",4,"2 × 2 × 1 = 4: 205,250,502,520.")],
 mistake:{wrong:"Cho phép 0 đứng ở hàng trăm, tính K×(K−1)×(K−2).",why:"025 và 052 thực ra chỉ có hai chữ số. Với 0,2,5 chỉ có 4 số hợp lệ.",input:"3\n0 2 5",wrongOutput:"6"},
 challenge:{input:"5\n0 1 3 6 9",output:"48",why:"Hàng trăm có 4 cách, hàng chục còn 4 cách, hàng đơn vị còn 3 cách: 4×4×3=48."},
 tests:[test("3\n0 2 5","4","Ví dụ 1"),test("4\n1 3 5 7","24","Ví dụ 2"),test("3\n1 2 3","6","Ba chữ khác 0"),test("3\n9 0 1","4","0 ở giữa danh sách"),test("4\n0 2 3 9","18","Bốn thẻ có 0"),test("5\n0 1 3 6 9","48","Năm thẻ có 0"),test("5\n1 2 3 4 5","60","Năm thẻ không 0"),test("9\n1 2 3 4 5 6 7 8 9","504","Chín thẻ không 0"),test("9\n0 1 2 3 4 5 6 7 8","448","Chín thẻ có 0"),test("10\n0 1 2 3 4 5 6 7 8 9","648","K lớn nhất")]
};
const lessons={LH005,CS009,DT008};
if(typeof module==="object"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
