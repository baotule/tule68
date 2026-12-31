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
function lemonadeSvg(A,B,C,X,Y,duong,chanh,binh,coc,title){
 let s=bg("Gian hàng · pha bình nước chanh",title);
 const blocks=[{x:21,label:"ĐƯỜNG",amount:X+" g",req:A+" g / bình",max:duong,left:binh===null?null:X-binh*A,color:"#d7b88e",limit:binh!==null&&duong===binh},{x:225,label:"CHANH",amount:Y+" quả",req:B+" quả / bình",max:chanh,left:binh===null?null:Y-binh*B,color:"#8dcaa0",limit:binh!==null&&chanh===binh}];
 for(let i=0;i<2;i++){
  const b=blocks[i],x=b.x;
  s+=`<g data-ingredient="${i}" data-max="${b.max??""}" data-left="${b.left??""}" data-limit="${b.limit?1:0}">`+r(x,79,191,158,"#fff",b.limit?"#d3a35f":"#a9c9d9",14)+t(x+95,101,b.label,13,"#527e90");
  if(i===0)s+=`<g><rect x="${x+67}" y="113" width="57" height="37" rx="6" fill="#e8d8c0" stroke="#bfa77f" stroke-width="1.5"/><path d="M${x+72} 113l5 -8h37l5 8" fill="#d6bf9b"/><text x="${x+95}" y="138" font-size="12" text-anchor="middle" fill="#9a805c">g</text></g>`;
  else s+=`<g><ellipse cx="${x+94}" cy="129" rx="27" ry="16" fill="#a9d076" stroke="#789c5b" stroke-width="1.4"/><path d="M${x+97} 113q8 -13 20 -8q-4 10 -20 8" fill="#65ac80"/></g>`;
  s+=t(x+95,168,b.amount,18,"#286b80")+t(x+95,185,b.req,12,"#638596")+t(x+95,207,(b.max===null?"—":b.max)+" bình",19,b.limit?"#b47e38":"#218879");
  s+=t(x+95,229,b.left===null?"Chưa tính phần dư":(b.limit?"Giới hạn · ":"")+"Dư "+b.left,12,b.limit?"#ab7a42":"#628591")+"</g>";
 }
 s+=r(429,79,190,158,"#fff","#a9c9d9",14)+t(524,101,"BÌNH PHA",13,"#5c8392")+`<path d="M498 110h53v36q-1 14 -26 14t-27 -14z" fill="#e6f3b8" stroke="#a7bc73" stroke-width="2"/><path d="M551 116q25 -4 22 16q-3 11 -23 10" fill="none" stroke="#8ea969" stroke-width="3"/><path d="M498 124h53" stroke="#c5d991" stroke-width="3"/>`;
 s+=t(524,184,binh??"—",25,"#178877")+t(524,208,"× "+C+" cốc / bình",14,"#527e91");
 s+=r(21,251,598,49,"#e3f4e9","#a8d4be",13)+t(38,280,"TỔNG CỐC",18,"#4d857b","start")+t(600,284,coc===null?"—":coc+" cốc",27,"#178877","end");
 return s;
}
const TT024={
 metric:{key:"coc",label:"Tổng số cốc tối đa"},
 hook:"Một bình phải đủ cả đường và chanh. Nguyên liệu nào hết sớm hơn sẽ giới hạn số bình hoàn chỉnh.",
 concept:[{title:"Không pha lẻ bình",text:"Mỗi bình dùng đúng A gam đường và B quả chanh. Nguyên liệu thừa không đủ làm trọn bình tiếp theo thì không tính."},{title:"Hai giới hạn riêng",text:"Lượng đường đủ X//A bình; lượng chanh đủ Y//B bình. Có thể một nguyên liệu còn nhiều mà nguyên liệu kia đã hết."},{title:"Lấy giới hạn nhỏ hơn",text:"Chỉ pha được số bình mà cả hai nguyên liệu đều đủ. Mỗi bình pha trọn rót đúng C cốc."}],
 strategy:[{title:"Tính số bình theo đường",formula:"duong = X // A",text:"Chia nguyên vì không pha lẻ. Nếu X=0 thì số bình theo đường bằng 0."},{title:"Tính theo chanh rồi lấy nhỏ nhất",formula:"chanh = Y // B; binh = min(duong, chanh)",text:"Bị giới hạn bởi nguyên liệu đủ cho ít bình hơn."},{title:"Đổi bình thành cốc",formula:"coc = binh * C",text:"Nhân số bình trọn với số cốc mỗi bình. Nếu thiếu nguyên liệu, kết quả có thể bằng 0."}],
 python:`A, B, C = map(int, input().split())
X, Y = map(int, input().split())
duong = X // A
chanh = Y // B
binh = min(duong, chanh)
coc = binh * C
print(coc)`,
 parse(raw){const a=exact(raw,2);if(a[0].length!==3||a[1].length!==2)throw Error("Dòng 1 gồm A B C; dòng 2 gồm X Y.");const [A,B,C]=a[0],[X,Y]=a[1];if([A,B,C].some(v=>v<1||v>1000)||X>1000000||Y>1000000)throw Error("1 ≤ A,B,C ≤ 1.000; 0 ≤ X,Y ≤ 1.000.000.");return [A,B,C,X,Y]},
 trace([A,B,C,X,Y]){let duong=null,chanh=null,binh=null,coc=null,frames=[];
  const add=(line,title,detail)=>frames.push(frame(line,title,detail,{A,B,C,X,Y,duong:duong??"—",chanh:chanh??"—",binh:binh??"—",coc:coc??"—"},lemonadeSvg(A,B,C,X,Y,duong,chanh,binh,coc,title)));
  add(2,"Đọc công thức và kho","Một bình cần "+A+" gam đường, "+B+" quả chanh; mỗi bình được "+C+" cốc. Kho có "+X+" g và "+Y+" quả.");
  duong=Math.floor(X/A);add(3,"Tính theo đường",X+" // "+A+" = "+duong+" bình.");
  chanh=Math.floor(Y/B);add(4,"Tính theo chanh",Y+" // "+B+" = "+chanh+" bình.");
  binh=Math.min(duong,chanh);add(5,"Chọn số bình trọn","min("+duong+", "+chanh+") = "+binh+". "+(duong===chanh?"Cả hai nguyên liệu cùng giới hạn.":duong<chanh?"Đường là giới hạn.":"Chanh là giới hạn.")+" Dư "+(X-binh*A)+" g đường và "+(Y-binh*B)+" quả chanh.");
  coc=binh*C;add(6,"Đổi bình thành cốc",binh+" × "+C+" = "+coc+" cốc.");
  add(7,"In số cốc tối đa","Có thể rót tối đa "+coc+" cốc nước chanh.");
  return {output:String(coc),frames};
 },
 quiz:[quiz("230 g đường, mỗi bình cần 50 g: đủ mấy bình?",4,"230 // 50 = 4."),quiz("10 quả chanh, mỗi bình cần 3 quả: đủ mấy bình?",3,"10 // 3 = 3, nên chanh giới hạn."),quiz("Mỗi bình rót 6 cốc: tổng tối đa bao nhiêu cốc?",18,"min(4,3)×6 = 18.")],
 mistake:{wrong:"Lấy max(duong, chanh) vì muốn pha nhiều bình nhất.",why:"Pha 4 bình cần 12 quả chanh nhưng kho chỉ có 10. Phải lấy min để cả hai nguyên liệu đủ.",input:"50 3 6\n230 10",wrongOutput:"24"},
 challenge:{input:"5 2 8\n100 1",output:"0",why:"Có đường đủ 20 bình nhưng chỉ 1 quả chanh, không đủ 2 quả cho một bình. Vậy 0 cốc."},
 tests:[test("50 3 6\n230 10","18","Ví dụ 1"),test("40 2 5\n150 20","15","Ví dụ 2"),test("1 1 1\n0 0","0","Không có nguyên liệu"),test("1 1 1\n0 10","0","Không có đường"),test("1 1 1\n10 0","0","Không có chanh"),test("5 2 8\n100 1","0","Không đủ một bình"),test("10 2 4\n30 6","12","Hai nguyên liệu đủ bằng nhau"),test("10 2 4\n29 100","8","Đường giới hạn, không pha lẻ"),test("10 2 4\n100 3","4","Chanh giới hạn"),test("1 1 1000\n1000000 1000000","1000000000","Số cốc lớn nhất"),test("1000 1000 1000\n999 1000","0","Thiếu đúng một gam đường")]
};
function freqSvg(original,N,counts,cs,digit,max,scan,title){
 let s=bg("Móc khóa số · đếm tần suất",title)+r(21,79,598,175,"#fff","#a9c9d9",15);
 s+=t(37,102,"N GỐC: "+original+" · CÒN LẠI: "+N,14,"#557f90","start");
 for(let i=0;i<10;i++){const x=38+i*57,w=39,n=counts[i],active=scan===null?i===cs:i===scan,win=scan!==null&&i===digit,fill=win?"#dfb56d":active?"#6abfbd":"#aacfe0";
  s+=`<g data-digit="${i}" data-count="${n}" data-active="${active?1:0}" data-winner="${win?1:0}">`+r(x,126,w,89,"#e8f1f6","none",5);
  if(n)s+=r(x,215-12*n,w,12*n,fill,"none",5);
  s+=t(x+w/2,120,n,17,win?"#a67838":"#357c8f")+t(x+w/2,235,i,16,"#4d788a")+"</g>";
 }
 s+=r(21,266,291,34,"#e4eff9","#adcddd",10)+r(328,266,291,34,"#fff0d9","#e5c894",10)+t(166,288,"ĐÃ ĐẾM "+counts.reduce((a,b)=>a+b,0)+" CHỮ SỐ",16,"#367b92")+t(473,288,scan===null?"CHƯA CHỌN":"CHỌN "+digit+" · "+max+" LẦN",16,"#a06f39");
 return s;
}
const CS021={
 metric:{key:"so_da_dem",label:"Số chữ số đã đếm"},
 hook:"Đếm tần suất cả 10 chữ số; khi hai chữ cùng số lần xuất hiện thì chọn chữ số có giá trị lớn hơn.",
 concept:[{title:"Tách từ phải sang trái",text:"N%10 lấy chữ số hàng đơn vị, N//10 bỏ chữ số đó. Chữ số 0 cũng là một chữ số cần đếm."},{title:"10 ô đếm riêng",text:"Mỗi chữ số từ 0 đến 9 có một ô đếm. Khi gặp chữ số nào thì tăng đúng ô đó một lần."},{title:"Phá hòa bằng chữ số lớn hơn",text:"Duyệt từ 0 tới 9, dùng >= để khi tần suất bằng mốc lớn nhất, ưu tiên chữ số mới (lớn hơn)."}],
 strategy:[{title:"Khởi tạo bộ đếm",formula:"dem = [0] * 10",text:"Các ô 0…9 ban đầu đều bằng 0."},{title:"Tách và đếm từng chữ",formula:"cs = N % 10; dem[cs] += 1; N //= 10",text:"Lặp khi N>0. Tách cả các chữ 0 nằm trong N."},{title:"Tìm chữ số thắng bằng >=" ,formula:"if dem[i] >= max_dem: max_dem = dem[i]; chu_so = i",text:"Duyệt 0 đến 9. Khi hòa, cập nhật vì i là chữ số lớn hơn. In chữ số và tần suất."}],
 python:`N = int(input())
dem = [0] * 10
while N > 0:
    cs = N % 10
    dem[cs] += 1
    N //= 10
max_dem = 0
chu_so = 0
for i in range(10):
    if dem[i] >= max_dem:
        max_dem = dem[i]
        chu_so = i
print(chu_so, max_dem)`,
 parse(raw){const [a]=exact(raw,1);if(a.length!==1||a[0]<1||a[0]>1000000)throw Error("Một số nguyên N từ 1 đến 1.000.000.");return a[0]},
 trace(original){let N=original,counts=Array(10).fill(0),cs=null,max=null,digit=null,scan=null,frames=[];
  const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N,cs:cs??"—",dem:counts.join(" "),so_da_dem:counts.reduce((a,b)=>a+b,0),i:scan??"—",max_dem:max??"—",chu_so:digit??"—"},freqSvg(original,N,counts,cs,digit,max,scan,title)));
  add(2,"Khởi tạo 10 ô đếm","Cả mười chữ số chưa được đếm.");
  while(N>0){const old=N;cs=N%10;counts[cs]++;N=Math.floor(N/10);add(6,"Tách chữ số "+cs,old+" % 10 = "+cs+". Tăng ô "+cs+" thành "+counts[cs]+", bỏ chữ số cuối còn "+N+".");}
  max=0;digit=0;add(8,"Chuẩn bị tìm tần suất lớn nhất","Bắt đầu mốc lớn nhất 0; sẽ xét 10 ô từ 0 đến 9.");
  for(let j=0;j<10;j++){scan=j;const updated=counts[j]>=max,old=max;if(updated){max=counts[j];digit=j;}
   add(updated?12:10,"Xét chữ số "+j,counts[j]+" lần "+(updated?"≥ ":"< ")+old+". "+(updated?"Cập nhật chữ số "+digit+"; nếu hòa vẫn chọn chữ số lớn hơn.":"Giữ chữ số "+digit+"."));
  }
  add(13,"In chữ số và số lần","Chữ số "+digit+" xuất hiện "+max+" lần; đã áp dụng quy tắc ưu tiên chữ số lớn hơn khi hòa.");
  return {output:digit+" "+max,frames};
 },
 quiz:[quiz("Trong 25521, chữ số 2 xuất hiện mấy lần?",2,"Có hai chữ 2."),quiz("Chữ số 5 xuất hiện mấy lần?",2,"Có hai chữ 5."),quiz("Khi hai tần suất cùng bằng 2, in hai số nào?","5 2","5 lớn hơn 2 nên chọn 5; tần suất 2.")],
 mistake:{wrong:"Dùng > thay vì >= khi duyệt từ 0 đến 9.",why:"Nếu hòa, dấu > giữ chữ số nhỏ hơn đã gặp trước. Đề ưu tiên chữ số lớn hơn.",input:"25521",wrongOutput:"2 2"},
 challenge:{input:"909099",output:"9 4",why:"9 có 4 lần, 0 có 2 lần. Chọn chữ số 9, tần suất 4."},
 tests:[test("25521","5 2","Ví dụ 1"),test("103030","0 3","Ví dụ 2"),test("1","1 1","N nhỏ nhất"),test("9","9 1","Một chữ số 9"),test("10","1 1","Hòa 0 và 1"),test("100","0 2","0 thắng"),test("123456","6 1","Tất cả hòa"),test("999999","9 6","Một chữ lặp"),test("112233","3 2","Ba chữ hòa"),test("909099","9 4","Có số 0"),test("1000000","0 6","N lớn nhất")]
};
function recurSvg(N,M,k,priorA,priorB,moi,lastA,lastB,title){
 let s=bg("Dãy truy hồi · giữ hai số gần nhất",title)+r(21,79,598,135,"#fff","#a9c9d9",15);
 const state=moi===null?[["F(1)",lastA],["F(2)",lastB],["F(3)",null]]:[["F("+(k-2)+")",priorA],["F("+(k-1)+")",priorB],["F("+k+")",moi]];
 state.forEach((v,i)=>{const x=37+i*190;s+=`<g data-term-slot="${i}" data-term-value="${v[1]??""}">`+r(x,95,172,81,i===2?"#e3f4e9":"#e6eff8","#b0cdd6",12)+t(x+86,119,v[0],14,"#587f93")+t(x+86,157,v[1]??"—",26,i===2?"#188877":"#2d6b83")+"</g>";if(i<2)s+=path(`M${x+176} 136h10`,"#8ab5bb",2)});
 const formula=moi===null?"Chuẩn bị tính từ số hạng 3":priorB+" + 2 × "+priorA+" = "+(priorB+2*priorA)+"; % "+M+" = "+moi;
 s+=t(320,202,formula,Math.min(17,560/Math.max(1,formula.length)*1.5),"#4e8290");
 s+=r(21,228,291,72,"#e4eff8","#b1ccd9",12)+r(328,228,291,72,"#e3f4e9","#a8d5bf",12);
 s+=t(166,248,"TRẠNG THÁI SAU BƯỚC "+k,12,"#5b8194")+t(166,281,lastA+" · "+lastB,23,"#2d6d87")+t(473,248,"VỊ TRÍ ĐÃ TÍNH",12,"#528779")+t(473,281,k+" / "+N,25,"#188879");
 return s;
}
const DS021={
 metric:{key:"truoc",label:"Số hạng mới nhất"},
 hook:"Chỉ cần nhớ hai số hạng gần nhất; tính số mới, lấy dư M rồi dịch cặp trạng thái tiến lên.",
 concept:[{title:"Hai số đầu đã biết",text:"F(1)=A, F(2)=B. Không tính lại hai số đầu; bắt đầu vòng lặp từ k=3."},{title:"Dùng đúng hai hệ số",text:"Số mới = số ngay trước + 2 lần số đứng trước nữa, rồi lấy dư M. Không quên nhân 2."},{title:"Lấy dư sau mỗi bước",text:"Mọi số mới từ 0 đến M−1. Sau khi tính, dịch cặp trạng thái để lần sau dùng đúng hai số vừa gần nhất."}],
 strategy:[{title:"Giữ cặp gần nhất",formula:"truoc_nua = A; truoc = B",text:"Cặp đang biểu diễn F(1), F(2)."},{"title":"Tính và lấy dư",formula:"moi = (truoc + 2 * truoc_nua) % M",text:"Tính đúng F(k) bằng hai giá trị cũ; giữ kết quả trong biến moi trước khi dịch cặp."},{title:"Dịch cặp rồi in",formula:"truoc_nua = truoc; truoc = moi",text:"Lặp k=3…N, sau vòng cuối truoc chính là F(N)."}],
 python:`A = int(input())
B = int(input())
N = int(input())
M = int(input())
truoc_nua = A
truoc = B
for k in range(3, N + 1):
    moi = (truoc + 2 * truoc_nua) % M
    truoc_nua = truoc
    truoc = moi
print(truoc)`,
 parse(raw){const a=exact(raw,4);if(a.some(x=>x.length!==1))throw Error("Bốn dòng, mỗi dòng một số nguyên.");const [A,B,N,M]=a.map(v=>v[0]);if(M<2||M>1000000||N<3||N>100000||A>=M||B>=M)throw Error("2 ≤ M ≤ 1.000.000; 3 ≤ N ≤ 100.000; 0 ≤ A,B < M.");return [A,B,N,M]},
 trace([A,B,N,M]){let truoc_nua=A,truoc=B,k=2,moi=null,pa=null,pb=null,frames=[];
  const add=(line,title,detail)=>frames.push(frame(line,title,detail,{A,B,N,M,k:k===2?"—":k,da_tinh:k,truoc_nua,truoc,moi:moi??"—",hai_so_cu:pa===null?"—":pa+" "+pb},recurSvg(N,M,k,pa,pb,moi,truoc_nua,truoc,title)));
  add(6,"Khởi tạo cặp hai số","F(1)="+A+", F(2)="+B+". Cặp trạng thái bắt đầu là "+A+", "+B+".");
  let group=0,start=0;
  for(let j=3;j<=N;j++){k=j;pa=truoc_nua;pb=truoc;moi=(pb+2*pa)%M;truoc_nua=pb;truoc=moi;
   if(j<=7||j>=N-3||N<=12)add(10,"Tính F("+k+")","("+pb+" + 2×"+pa+") % "+M+" = "+moi+". Dịch cặp thành "+truoc_nua+", "+truoc+".");
   else{if(!group)start=j;group++;if(j===N-4)add(10,"Gộp "+group+" bước truy hồi","Đã thực sự tính liên tục F("+start+") đến F("+k+"), mỗi bước đều lấy dư "+M+". Hình minh họa phép tính cuối nhóm; cặp mới là "+truoc_nua+", "+truoc+".");}
  }
  add(11,"In số hạng thứ N","Đã tính tới F("+N+"); biến truoc = "+truoc+".");
  return {output:String(truoc),frames};
 },
 quiz:[quiz("A=1, B=2, M=100: F(3) bằng bao nhiêu?",4,"(2 + 2×1) % 100 = 4."),quiz("F(4) bằng bao nhiêu?",8,"(4 + 2×2) % 100 = 8."),quiz("F(5) bằng bao nhiêu?",16,"(8 + 2×4) % 100 = 16.")],
 mistake:{wrong:"Cập nhật truoc_nua = truoc trước khi tính moi.",why:"Lúc tính moi phải còn giữ đủ hai số cũ. Nếu mất F(k−2) thì tính nhầm hệ số.",input:"1\n2\n5\n100",wrongOutput:"54"},
 challenge:{input:"4\n5\n7\n11",output:"6",why:"Dãy 4,5,2,1,5,7,6; cần tính từng bước và lấy dư."},
 tests:[test("1\n2\n5\n100","16","Ví dụ 1"),test("2\n3\n6\n10","3","Ví dụ 2"),test("0\n0\n3\n2","0","Hai số đầu 0"),test("1\n0\n3\n2","0","Lấy dư đúng"),test("0\n1\n3\n2","1","A bằng 0"),test("1\n1\n3\n2","1","M nhỏ nhất"),test("1\n2\n3\n100","4","Chỉ một bước"),test("4\n5\n7\n11","6","Modulo nhiều bước"),test("0\n0\n100000\n1000000","0","N và M lớn nhất"),test("1\n1\n100000\n2","1","N lớn, chu kỳ ổn định")]
};
const lessons={TT024,CS021,DS021};
if(typeof module==="object"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
