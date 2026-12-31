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
function carpetSvg(A,B,C,cot,hang,tong,title){
 const fullA=cot===null?A:cot*C,fullB=hang===null?B:hang*C,scale=Math.min(327/fullA,141/fullB),w=fullA*scale,h=fullB*scale,x=215-w/2,y=179-h/2,roomW=A*scale,roomH=B*scale,side=C*scale;
 let s=bg("Phòng tin học · lát thảm kín sàn",title)+r(21,79,390,221,"#fff","#a9c9d9",15)+r(425,79,194,221,"#fff","#a9c9d9",15);
 s+=`<g data-room-a="${A}" data-room-b="${B}" data-tile-c="${C}" data-cols="${cot??""}" data-rows="${hang??""}" data-full-a="${fullA}" data-full-b="${fullB}">`;
 s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${cot===null?"#e4edf3":"#f3d6a5"}" stroke="#9e8e6e" stroke-width="1.6"/>`;
 if(cot!==null){
  s+=`<rect ${hang===null?'data-column-plan="1"':'data-covered-room="1"'} x="${x}" y="${y}" width="${roomW}" height="${roomH}" fill="${hang===null?"#cadfe9":"#acd9c9"}"/>`;
  if(cot<=14&&side>=3)for(let i=1;i<cot;i++)s+=path(`M${x+i*side} ${y}V${y+h}`,"#669d98",1.5);
  if(hang!==null&&hang<=10&&side>=3&&cot<=14)for(let j=1;j<hang;j++)s+=path(`M${x} ${y+j*side}H${x+w}`,"#669d98",1.5);
  s+=`<rect x="${x}" y="${y}" width="${roomW}" height="${roomH}" fill="none" stroke="#397e76" stroke-width="2" stroke-dasharray="5 4"/>`;
 }
 s+="</g>"+t(216,100,A+" × "+B+" m · cạnh thảm "+C+" m",14,"#527f8e");
 const caption=cot===null?"Sàn phòng trước khi lát":hang===null?"Chia đủ theo chiều dài; chờ tính hàng":cot>14||hang>10||side<3?"Vùng lát gộp "+cot+" × "+hang+" tấm":"Xanh: sàn · vàng: phần thảm nhô dư";
 s+=t(216,270,caption,13,"#477f81");
 const labels=[["TẤM MỖI HÀNG",cot??"—"],["SỐ HÀNG",hang??"—"],["NHÔ DƯ DÀI · RỘNG",cot===null||hang===null?"—":(fullA-A)+" · "+(fullB-B)+" m"],["TỔNG TẤM MUA",tong??"—"]];
 labels.forEach((v,i)=>{let yy=101+i*50;s+=t(522,yy,v[0],11,"#638391")+t(522,yy+25,v[1],i===3?24:String(v[1]).length>12?15:20,i===3?"#198776":"#286781")});
 return s;
}
const LH012={
 metric:{key:"tong",label:"Tổng tấm thảm cần mua"},
 hook:"Trải thảm kín sàn theo lưới song song tường; thiếu một phần cạnh cũng cần mua thêm một tấm nguyên, rồi cắt bỏ phần nhô dư.",
 concept:[{title:"Phủ kín toàn bộ sàn",text:"Không để hở và không chồng thảm. Mỗi tấm có cạnh C; phần thảm nhô ra ở mép phòng được cắt bỏ."},{title:"Làm tròn lên hai chiều",text:"Nếu A không chia hết cho C, phải mua thêm một tấm theo chiều đó. Tương tự với B."},{title:"Nhân hàng và cột",text:"Theo cách lát thẳng hàng song song với tường của đề, số tấm mỗi hàng nhân số hàng là số tấm cần mua; phần dư mép không được tính là một tấm mới."}],
 strategy:[{title:"Đếm tấm dọc chiều dài",formula:"cot = (A + C - 1) // C",text:"Chia nguyên làm tròn lên để phủ hết A mét, kể cả phần lẻ."},{title:"Đếm số hàng",formula:"hang = (B + C - 1) // C",text:"Làm tròn lên tương tự theo chiều rộng. Mỗi chiều ít nhất cần một tấm."},{title:"Tổng số tấm mua",formula:"tong = cot * hang",text:"Nhân hai chiều. Không chỉ lấy diện tích sàn chia diện tích tấm, vì lưới phải phủ đủ từng chiều."}],
 python:`A, B, C = map(int, input().split())
cot = (A + C - 1) // C
hang = (B + C - 1) // C
tong = cot * hang
print(tong)`,
 parse(raw){const [a]=exact(raw,1);if(a.length!==3||a.some(v=>v<1||v>100000))throw Error("Một dòng gồm A B C, mỗi số từ 1 đến 100.000.");return a},
 trace([A,B,C]){let cot=null,hang=null,tong=null,frames=[];
  const add=(line,title,detail)=>frames.push(frame(line,title,detail,{A,B,C,cot:cot??"—",hang:hang??"—",tong:tong??"—"},carpetSvg(A,B,C,cot,hang,tong,title)));
  add(1,"Đọc kích thước phòng","Sàn "+A+" × "+B+" m, cạnh thảm "+C+" m.");
  cot=Math.floor((A+C-1)/C);add(2,"Phủ kín chiều dài","("+A+" + "+C+" − 1) // "+C+" = "+cot+" tấm theo chiều dài, nhô dư "+(cot*C-A)+" m.");
  hang=Math.floor((B+C-1)/C);add(3,"Phủ kín chiều rộng","("+B+" + "+C+" − 1) // "+C+" = "+hang+" hàng, nhô dư "+(hang*C-B)+" m.");
  tong=cot*hang;add(4,"Nhân hàng và cột",cot+" × "+hang+" = "+tong+" tấm nguyên. Phần vàng nhô khỏi phòng có thể cắt bỏ ở mép.");
  add(5,"In số tấm tối thiểu","Cần mua "+tong+" tấm thảm.");
  return {output:String(tong),frames};
 },
 quiz:[quiz("Phòng 6×6 m, cạnh thảm 4 m: cần mấy tấm theo chiều dài?",2,"6/4 dư 2 m, cần hai tấm."),quiz("Cần mấy hàng thảm theo chiều rộng?",2,"Chiều rộng cũng bằng 6, cần hai hàng."),quiz("Tổng số tấm phải mua?",4,"2 × 2 = 4.")],
 mistake:{wrong:"Chia nguyên A//C và B//C không làm tròn lên.",why:"Phòng 6×6 dùng thảm 4×4 còn hở mép nếu chỉ mua 1 tấm. Cần hai tấm mỗi chiều.",input:"6 6 4",wrongOutput:"1"},
 challenge:{input:"1 20 5",output:"4",why:"Chiều 1 m vẫn phải mua một tấm, chiều 20 m cần 4 tấm. Không lấy 1//5 = 0."},
 tests:[test("6 6 4","4","Ví dụ 1"),test("10 7 3","12","Ví dụ 2"),test("1 1 1","1","Nhỏ nhất"),test("1 1 100000","1","Thảm lớn hơn căn phòng"),test("1 20 5","4","Một chiều nhỏ hơn thảm"),test("20 1 5","4","Chiều kia nhỏ hơn thảm"),test("10 10 5","4","Vừa khít"),test("11 10 5","6","Chỉ một chiều dư"),test("100000 100000 1","10000000000","Giới hạn lớn nhất"),test("100000 100000 100000","1","Cả hai chiều vừa một tấm")]
};
function collapseSvg(S,i,kq,prev,kept,title){
 let s=bg("Bàn phím · rút gọn chữ liền kề",title)+r(21,79,598,135,"#fff","#aacbd6",15);
 const n=S.length,at=i===null?0:i,start=Math.max(0,Math.min(at-6,n-12)),end=Math.min(n,start+12),len=end-start,w=Math.min(44,548/len),left=320-len*w/2;
 s+=t(37,102,"XÂU GỐC · "+n+" CHỮ CÁI",13,"#527c90","start");
 for(let j=start;j<end;j++){const x=left+(j-start)*w,done=i!==null&&j<=i,keep=done&&(j===0||S[j]!==S[j-1]),cur=i===j;
  s+=`<g data-char-pos="${j}" data-char="${S[j]}" data-kept="${done?(keep?1:0):""}">`+r(x+2,118,w-4,44,done?keep?"#bde8d6":"#f3d8d3":"#ebf1f5",cur?"#d4a15a":done?keep?"#8abdac":"#cda9a2":"#b9ced9",8)+t(x+w/2,147,S[j],23,done&&!keep?"#a96d66":"#286876")+t(x+w/2,180,j+1,11,"#648495");
  if(done&&!keep)s+=path(`M${x+7} 157L${x+w-7} 123`,"#c18175",2.3);
  s+="</g>";
 }
 if(start>0)s+=t(32,144,"…",17,"#6b93a1");
 if(end<n)s+=t(608,144,"…",17,"#6b93a1");
 s+=t(37,201,i===null?"Chưa xử lý chữ nào":kept?"Giữ chữ "+S[i]+" · bắt đầu cụm mới":"Bỏ chữ "+S[i]+" · trùng chữ ngay trước",13,"#4f807e","start");
 s+=r(21,228,598,72,"#e4f5ed","#a8d4c1",15)+t(37,248,"ĐÃ GIỮ "+kq.length+" CHỮ · ĐÃ XÉT "+(i===null?0:i+1)+" / "+n,12,"#578577","start");
 const preview=kq.length<=26?kq.join(""):kq.slice(0,12).join("")+"…"+kq.slice(-12).join("");
 s+=t(37,280,preview||"Chưa giữ chữ nào",Math.max(15,Math.min(24,510/Math.max(1,preview.length))),"#1f7e71","start");
 return s;
}
const XK014={
 metric:{key:"so_giu",label:"Số ký tự đã giữ"},
 hook:"Mỗi cụm chữ giống nhau liền kề chỉ giữ một chữ; các cụm cùng chữ nhưng cách nhau vẫn giữ riêng.",
 concept:[{title:"Liền kề là điều kiện",text:"aaabbcddaa có hai cụm a khác nhau vì bị ngăn cách bởi bb, c, dd. Không gộp a đầu với a cuối."},{title:"Giữ chữ đầu mỗi cụm",text:"Nếu chữ hiện tại khác chữ liền trước thì bắt đầu cụm mới và giữ lại. Nếu giống thì bỏ."},{title:"Không ghi số lần lặp",text:"Bài này chỉ rút gọn cụm thành một chữ cái, không phải nén thành chữ kèm số lượng."}],
 strategy:[{title:"Khởi tạo ký tự trước",formula:"truoc = ''; kq = []",text:"Chưa đọc chữ nào; danh sách kết quả rỗng."},{title:"Duyệt từng chữ",formula:"if c != truoc: kq.append(c); truoc = c",text:"Giữ chữ khi khác chữ trước; chữ giống chữ trước được bỏ. Chỉ lưu đầu cụm."},{title:"Ghép danh sách thành xâu",formula:"print(''.join(kq))",text:"Giữ thứ tự các cụm gốc. Dùng danh sách và join giúp xử lý xâu 100.000 ký tự hiệu quả."}],
 python:`S = input()
kq = []
truoc = ""
for c in S:
    if c != truoc:
        kq.append(c)
        truoc = c
print("".join(kq))`,
 parse(raw){const s=String(raw).replace(/\r?\n$/,"");if(s.length<1||s.length>100000||/[^a-z]/.test(s))throw Error("Một dòng từ 1 đến 100.000 chữ cái thường a–z, không có dấu cách.");return s},
 trace(S){let kq=[],prev="",i=null,kept=null,frames=[];
  const add=(line,title,detail)=>frames.push(frame(line,title,detail,{n:S.length,c:i===null?"—":S[i],truoc:prev||"—",da_xet:i===null?0:i+1,so_giu:kq.length,kq:kq.length<=24?kq.join(""):kq.slice(0,12).join("")+"…"+kq.slice(-12).join("")},collapseSvg(S,i,kq,prev,kept,title)));
  add(3,"Khởi tạo","Danh sách kết quả rỗng, chưa có ký tự liền trước.");
  let group=0,start=0,oldCount=0;
  for(let q=0;q<S.length;q++){i=q;const c=S[q],before=kq.length;kept=c!==prev;if(kept){kq.push(c);prev=c;}
   if(q<7||q>=S.length-4||S.length<=12)add(kept?7:5,kept?"Giữ ký tự "+c:"Bỏ ký tự trùng "+c,kept?"Bắt đầu cụm mới: thêm '"+c+"' vào kết quả.":"Chữ này trùng chữ liền trước, không thêm.");
   else{if(!group){start=q;oldCount=before}group++;if(q===S.length-5)add(kept?7:5,"Gộp "+group+" lượt xử lý","Đã xử lý thật từ vị trí "+(start+1)+" tới "+(q+1)+", giữ thêm "+(kq.length-oldCount)+" chữ. Hình hiển thị trạng thái cuối nhóm, kết quả vẫn lưu đủ.");}
  }
  add(8,"Ghép xâu rút gọn","Đã xét đủ "+S.length+" chữ, giữ "+kq.length+" chữ đại diện của các cụm.");
  return {output:kq.join(""),frames};
 },
 quiz:[quiz("aaabbcddaa có cụm đầu gồm chữ cái gì?","a","Ba chữ a liên tiếp chỉ giữ một a."),quiz("Hai chữ d liên tiếp rút còn gì?","d","Giữ đúng một chữ d."),quiz("Kết quả rút gọn aaabbcddaa?","abcda","Các cụm là aaa,bb,c,dd,aa, nối đại diện abcda.")],
 mistake:{wrong:"Loại mọi chữ đã gặp ở bất kỳ vị trí nào.",why:"Chỉ loại chữ trùng liền kề. Hai chữ a trong aba không liền nhau nên giữ cả hai.",input:"aba",wrongOutput:"ab"},
 challenge:{input:"aaabbaaacccaa",output:"abaca",why:"Năm cụm aaa,bb,aaa,ccc,aa tạo a,b,a,c,a."},
 tests:[test("aaabbcddaa","abcda","Ví dụ 1"),test("dddaannnaangg","danang","Ví dụ 2"),test("a","a","Một chữ"),test("aaaa","a","Một cụm"),test("abc","abc","Không có chữ liền kề giống"),test("aba","aba","Chữ giống nhưng không liền kề"),test("aabb","ab","Hai cụm"),test("aaabbaaacccaa","abaca","Các cụm lặp lại"),test("a".repeat(100000),"a","Độ dài lớn nhất, cùng chữ"),test("zzzzaaaaaaaz","zaz","Lặp chữ theo cụm")]
};
const pad=n=>String(n).padStart(2,"0"),clockText=(H,M,S)=>pad(H)+":"+pad(M)+":"+pad(S);
function secSvg(original,H,M,S,title){
 const valid=H<24&&M<60&&S<60;
 let s=bg("Đồng hồ điện tử · sau một giây",title)+r(21,79,598,221,"#fff","#aacbd6",15);
 s+=t(38,102,"THỜI ĐIỂM BAN ĐẦU",12,"#608495","start")+t(602,104,clockText(...original),21,"#2f6d85","end");
 s+=path("M150 120H490","#8fbec8",2)+t(320,143,valid?"BỘ ĐẾM HIỆN TẠI":"TRUNG GIAN · CẦN XỬ LÝ NHỚ",13,valid?"#52877f":"#b47947");
 const vals=[H,M,S],labels=["GIỜ","PHÚT","GIÂY"];
 vals.forEach((n,i)=>{const limit=i===0?24:60,x=50+i*192,over=n>=limit;
  s+=`<g data-part="${i}" data-value="${n}" data-over="${over?1:0}">`+r(x,157,156,88,over?"#f5d9ca":"#dceeea",over?"#cf9a76":"#93c8bb",13)+t(x+78,178,labels[i],12,"#5d8792")+t(x+78,225,pad(n),43,over?"#bf794b":"#269588")+"</g>";
  if(i<2)s+=t(x+174,215,":",32,"#78a2ad");
 });
 s+=`<g data-clock-valid="${valid?1:0}">`+t(320,283,valid?"Hiển thị: "+clockText(H,M,S):"Chưa phải giờ hợp lệ · xử lý tràn tiếp",20,valid?"#198678":"#ba784c")+"</g>";
 return s;
}
const TG014={
 metric:{key:"S",label:"Bộ đếm giây"},
 hook:"Cộng đúng một giây; nếu giây, phút hoặc giờ chạm ngưỡng thì quay về 0 và nhớ sang đơn vị kế tiếp.",
 concept:[{title:"Giây 0–59",text:"Sau 59 giây, cộng một giây thành 60 rồi đặt giây về 0, tăng phút thêm 1."},{title:"Phút 0–59, giờ 0–23",text:"Phút 60 phải quay về 0 và tăng giờ; giờ 24 quay về 0 khi sang ngày mới."},{title:"Luôn in đủ hai chữ số",text:"Dùng định dạng :02d để 8 thành 08 và 0 thành 00. Giữa ba phần có dấu hai chấm."}],
 strategy:[{title:"Cộng giây",formula:"S += 1",text:"Có thể sinh giá trị tạm 60; đó chưa phải thời điểm hợp lệ."},{title:"Xử lý nhớ theo thứ tự",formula:"if S == 60: ...; if M == 60: ...; if H == 24: ...",text:"Quay giây về 0 tăng phút, nếu phút tràn tăng giờ, nếu giờ tràn quay về 0. Không dùng elif vì nhiều đơn vị có thể tràn liên tiếp."},{title:"Định dạng đầu ra",formula:"print(f'{H:02d}:{M:02d}:{S:02d}')",text:"In đúng HH:MM:SS, không có khoảng trắng."}],
 python:`H, M, S = map(int, input().split())
S += 1
if S == 60:
    S = 0
    M += 1
if M == 60:
    M = 0
    H += 1
if H == 24:
    H = 0
print(f"{H:02d}:{M:02d}:{S:02d}")`,
 parse(raw){const [a]=exact(raw,1);if(a.length!==3||a[0]>23||a[1]>59||a[2]>59)throw Error("Một dòng H M S; giờ từ 0–23, phút và giây từ 0–59.");return a},
 trace(original){let [H,M,S]=original,frames=[];
  const add=(line,title,detail)=>frames.push(frame(line,title,detail,{H,M,S},secSvg(original,H,M,S,title)));
  add(1,"Đọc đồng hồ","Thời điểm ban đầu "+clockText(H,M,S)+".");
  S++;add(2,"Cộng đúng một giây","Tăng giây lên "+S+(S===60?". Cần xử lý tràn.":". Không cần nhớ sang phút."));
  if(S===60){S=0;M++;add(5,"Nhớ sang phút","Giây quay về 00, phút tăng thành "+M+".");}
  if(M===60){M=0;H++;add(8,"Nhớ sang giờ","Phút quay về 00, giờ tăng thành "+H+".");}
  if(H===24){H=0;add(10,"Sang ngày mới","Giờ 24 quay về 00, bắt đầu ngày mới.");}
  add(11,"In HH:MM:SS","Thời điểm hợp lệ sau một giây: "+clockText(H,M,S)+".");
  return {output:clockText(H,M,S),frames};
 },
 quiz:[quiz("7:59:59 cộng 1 giây thì bộ đếm giây tạm bằng bao nhiêu?",60,"59 + 1 = 60, cần nhớ sang phút."),quiz("Khi phút tăng từ 59 thành 60, giờ tăng lên bao nhiêu?",8,"Quay phút về 0 và tăng giờ từ 7 lên 8."),quiz("In thời điểm đủ hai chữ số sau 1 giây?","08:00:00","Giây và phút đều 00, giờ 08.")],
 mistake:{wrong:"Chỉ tăng giây, không xử lý tràn sang phút và giờ.",why:"7:59:60 không phải thời điểm hợp lệ. Phải quay giây về 0, rồi phút về 0 và tăng giờ.",input:"7 59 59",wrongOutput:"07:59:60"},
 challenge:{input:"23 59 58",output:"23:59:59",why:"Cộng một giây mới tới 59, chưa tràn; chỉ lượt tiếp theo mới sang ngày mới."},
 tests:[test("7 59 59","08:00:00","Ví dụ 1"),test("23 59 59","00:00:00","Ví dụ 2"),test("0 0 0","00:00:01","Bắt đầu ngày"),test("1 2 3","01:02:04","Thêm số 0"),test("0 0 59","00:01:00","Nhớ phút"),test("0 59 59","01:00:00","Nhớ giờ"),test("23 59 58","23:59:59","Chưa sang ngày mới"),test("9 9 9","09:09:10","Giây đạt 10"),test("9 59 59","10:00:00","Giờ đạt 10"),test("23 0 59","23:01:00","Giờ cuối, chỉ nhớ phút")]
};
const lessons={LH012,XK014,TG014};
if(typeof module==="object"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
