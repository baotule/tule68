/* Trang 19: DT061, MP021, LH228, TU027. */
(function(root){
"use strict";
const P={ink:"#18384e",blue:"#2867af",teal:"#14776c",gold:"#a26922",red:"#a84250",violet:"#72569f",muted:"#547184"};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"})[c]);
const t=(x,y,v,size=16,c=P.ink,anchor="start",weight=700)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${c}" text-anchor="${anchor}" font-weight="${weight}">${esc(v)}</text>`;
const r=(x,y,w,h,fill,stroke="none",rx=10)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="1.2" rx="${rx}"/>`;
const circ=(x,y,d,fill,stroke="none")=>`<circle cx="${x}" cy="${y}" r="${d}" fill="${fill}" stroke="${stroke}"/>`;
const path=(d,c,w=2)=>`<path d="${d}" class="cross-highlight" data-draw="true" pathLength="1" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars:{...vars},svg});
const test=(input,output,why)=>({input,output,why});
const item=(title,text)=>({title,text}),strat=(title,formula,text)=>({title,formula,text}),quiz=(prompt,answer,why)=>({prompt,answer:String(answer),why});
const shell=(title,sub,c)=>r(1,1,638,318,"#edf6fa","#bdd5e5",24)+r(24,18,7,30,c,"none",4)+t(44,39,title,19,c)+t(44,57,sub,12,P.muted);
const chip=(x,w,label,value,c)=>r(x,70,w,46,"#fff","#bfd8e5",11)+t(x+10,86,label,11,P.muted)+t(x+10,106,value,String(value).length>12?14:19,c);
const pane=()=>r(24,127,592,140,"#fff","#c4dce6",14);
const foot=(s,c)=>r(24,278,592,27,"#fff","#c4dce6",9)+t(320,296,s,12,c,"middle");
const lines=(s,n)=>{if(typeof s!=="string")throw Error("Dữ liệu phải là văn bản.");const a=s.replace(/(?:\r\n|\n|\r)$/,"").split(/\r\n|\r|\n/);if(a.length!==n)throw Error("Cần đúng "+n+" dòng.");return a;};
const tokens=(s,n)=>{const a=s.trim().split(/\s+/);if(a.length!==n)throw Error("Cần đúng "+n+" số.");return a;};
const num=(s,min,max)=>{if(!/^\d+$/.test(s)||!Number.isSafeInteger(+s)||+s<min||+s>max)throw Error("Số nguyên phải trong khoảng "+min+" đến "+max+".");return +s;};
const inputList=(s,minN,maxN,minV,maxV)=>{const a=lines(s,2),n=num(tokens(a[0],1)[0],minN,maxN);return [n,tokens(a[1],n).map(x=>num(x,minV,maxV))];};
const show=(i,n)=>n<=10||i<4||i>=n-3;
const samples=(n,i)=>n<=7?Array.from({length:n},(_,j)=>j):[...new Set([0,1,Math.max(0,i-1),i,Math.min(n-1,i+1),n-2,n-1])].filter(j=>j>=0&&j<n).sort((a,b)=>a-b);
function duet(d,cap=null,rest=null,out=null){const [n,m]=d;let s=shell("SÂN KHẤU · BA VAI RIÊNG","Chọn một nam, một nữ song ca, rồi MC từ người còn lại.",P.violet)+chip(24,180,"SỐ CẶP SONG CA",cap??"—",P.blue)+chip(215,180,"MC CHO MỖI CẶP",rest??"—",P.gold)+chip(406,210,"TỔNG PHÂN CÔNG",out??"—",P.teal)+pane();
 const person=(x,y,c,shirt)=>circ(x,y,11,c)+r(x-15,y+13,30,26,shirt,c,6);
 [[n,105,P.blue,"NAM"],[m,320,P.gold,"NỮ"]].forEach(([count,x,c,xl])=>{s+=r(x-68,141,136,109,"#eaf3f8","#c7ddeb",9)+t(x,159,xl+" · "+count,13,c,"middle");for(let j=0;j<Math.min(count,3);j++)s+=person(x-33+j*33,181,c,"#d8e8ee");if(count>3)s+=t(x,240,"… còn các bạn khác",10,P.muted,"middle");});
 s+=r(480,141,112,109,"#f0ebfa","#d7cbea",9)+t(536,159,"NGƯỜI DẪN",12,P.violet,"middle")+person(536,181,P.violet,"#ebe4f5")+t(536,240,rest===null?"Chưa chọn":rest+" lựa chọn",11,P.violet,"middle");
 if(cap!==null)s+=path("M 177 195 H 246",P.violet,2.5);if(rest!==null)s+=path("M 390 195 H 474",P.violet,2.5);
 return s+foot(out===null?"Ba vai phải do ba người khác nhau đảm nhiệm.":"Số cặp × số người còn lại = "+out+".",P.violet);}
const DT061={
 metric:{key:"ket_qua",label:"Số cách phân công"},hook:"Chọn cặp song ca trước, rồi chọn MC từ những bạn chưa được chọn.",
 concept:[item("Một nam, một nữ","Mỗi nam có M lựa chọn để ghép với một nữ, tạo N × M cặp."),item("MC khác hai ca sĩ","Sau khi chọn hai ca sĩ, còn đúng N+M−2 người."),item("Quy tắc nhân","Mỗi cặp có cùng số lựa chọn MC. Nhân số cặp với số người còn lại.")],
 strategy:[strat("Chọn cặp","cap = n * m","Một bạn mỗi bên."),strat("Người còn lại","con_lai = n + m - 2","Không chọn lại một trong hai ca sĩ."),strat("Tổng cách","ket_qua = cap * con_lai","Nhân số phương án độc lập.")],
 python:"n, m = map(int, input().split())\ncap = n * m\ncon_lai = n + m - 2\nket_qua = cap * con_lai\nprint(ket_qua)",
 parse(s){return tokens(lines(s,1)[0],2).map(x=>num(x,2,10000));},
 trace(d){const[n,m]=d,cap=n*m,con_lai=n+m-2,ket_qua=cap*con_lai,output=String(ket_qua);return{output,frames:[frame(1,"Đọc số bạn","Nam "+n+", nữ "+m+".",{n,m},duet(d)),frame(2,"Chọn cặp","Có "+cap+" cặp song ca.",{n,m,cap},duet(d,cap)),frame(3,"Chọn MC","Mỗi cặp có "+con_lai+" bạn còn lại.",{n,m,cap,con_lai},duet(d,cap,con_lai)),frame(4,"Nhân số cách",cap+" × "+con_lai+" = "+ket_qua+".",{n,m,cap,con_lai,ket_qua},duet(d,cap,con_lai,ket_qua)),frame(5,"In đáp số",output,{n,m,cap,con_lai,ket_qua,output},duet(d,cap,con_lai,ket_qua))]};},
 quiz:[quiz("2 nam và 3 nữ có mấy cặp song ca?",6,"2 × 3."),quiz("Sau khi chọn cặp, còn mấy bạn?",3,"5−2."),quiz("Có bao nhiêu cách phân công?",18,"6 × 3.")],
 mistake:{wrong:"Chọn MC từ toàn bộ học sinh.",why:"Hai ca sĩ đã chọn không được kiêm MC.",input:"2 3",wrongOutput:"30"},
 challenge:test("3 3","36","9 cặp, mỗi cặp có 4 MC."),
 tests:[test("2 3","18","Ví dụ 1."),test("4 5","140","Ví dụ 2."),test("2 2","8","Giới hạn nhỏ nhất."),test("3 2","18","Đổi vai nam/nữ."),test("3 3","36","Hai nhóm bằng nhau."),test("2 4","32","8 cặp × 4."),test("10 10","1800","100 cặp ×18."),test("2 10000","200000000","Giới hạn lệch."),test("10000 10000","1999800000000","Hai nhóm tối đa."),test("6 7","462","42 cặp ×11.")]
};
const karoLines=[[[0,0],[0,1],[0,2]],[[1,0],[1,1],[1,2]],[[2,0],[2,1],[2,2]],[[0,0],[1,0],[2,0]],[[0,1],[1,1],[2,1]],[[0,2],[1,2],[2,2]],[[0,0],[1,1],[2,2]],[[0,2],[1,1],[2,0]]];
const lineNames=["Hàng 1","Hàng 2","Hàng 3","Cột 1","Cột 2","Cột 3","Chéo chính","Chéo phụ"];
function winners(a){return new Set(karoLines.map(c=>c.map(([x,y])=>a[x][y]).join("")).filter(v=>v==="XXX"||v==="OOO").map(v=>v[0]));}
function board(a,i,dem,ket_qua,match=false){let s=shell("BÀN CARO · TÁM ĐƯỜNG KIỂM","Hàng, cột và hai đường chéo; dấu chấm không thắng.",P.teal)+chip(24,180,"ĐƯỜNG ĐÃ KIỂM",dem,P.blue)+chip(215,180,"ĐANG KIỂM",i<0?"—":lineNames[i],P.gold)+chip(406,210,"KẾT QUẢ",ket_qua,P.teal)+pane(),cell=39,x0=125,y0=137;
 let selected=i<0?[]:karoLines[i];for(let x=0;x<3;x++)for(let y=0;y<3;y++){let xx=x0+y*cell,yy=y0+x*cell,sel=selected.some(([j,k])=>j===x&&k===y);s+=r(xx,yy,cell-2,cell-2,sel?match?"#b9eadd":"#f4e0a6":"#eaf2f8",sel?P.teal:"#bfd7e2",5);if(a[x][y]==="X")s+=path("M "+(xx+10)+" "+(yy+10)+" L "+(xx+27)+" "+(yy+27)+" M "+(xx+27)+" "+(yy+10)+" L "+(xx+10)+" "+(yy+27),P.blue,3);else if(a[x][y]==="O")s+=circ(xx+18.5,yy+18.5,9,"none",P.gold);else s+=circ(xx+18.5,yy+18.5,2,"#aec7d3");}
 if(i>=0){let [[x,y],,[z,w]]=selected;s+=path("M "+(x0+y*cell+18.5)+" "+(y0+x*cell+18.5)+" L "+(x0+w*cell+18.5)+" "+(y0+z*cell+18.5),match?P.teal:P.red,2);}
 s+=t(300,154,"8 ĐƯỜNG CẦN XÉT",13,P.muted);lineNames.forEach((v,j)=>{let x=300+(j%2)*150,y=164+Math.floor(j/2)*23;s+=r(x,y,136,19,j===i?"#d6ebe6":"#eef3f6",j===i?P.teal:"#d7e5eb",6)+t(x+8,y+14,v+(j<i?" · xong":""),10,P.ink);});
 return s+foot(i<0?"Chưa xét đường nào.":lineNames[i]+": "+(match?"ba quân giống nhau, khác dấu chấm.":"không phải đường thắng."),P.teal);}
const MP021={
 metric:{key:"dem",label:"Số đường đã kiểm"},hook:"Caro 3×3 có đúng tám đường có thể thắng. Kiểm từng đường, không bỏ sót đường chéo.",
 concept:[item("Tám đường","3 hàng, 3 cột, 2 đường chéo."),item("Quân giống nhau","Một đường thắng phải có ba X hoặc ba O, không phải ba dấu chấm."),item("Dữ liệu đảm bảo","Không thể có cả hai bên thắng; không suy đoán lượt chơi.")],
 strategy:[strat("Tạo danh sách đường","duong = a[:]; ...","Gom ba hàng, ba cột và hai đường chéo thành tám xâu."),strat("Kiểm từng đường","if s == 'XXX': ...","Đọc từng đường; phân biệt XXX, OOO với ..."),strat("In kết quả","print(ket_qua)","Mặc định CHUA AI THANG; cập nhật nếu tìm thấy đường thắng.")],
 python:"a = []\nfor i in range(3):\n    a.append(input())\nduong = a[:]\nfor i in range(3):\n    duong.append(a[0][i] + a[1][i] + a[2][i])\nduong.append(a[0][0] + a[1][1] + a[2][2])\nduong.append(a[0][2] + a[1][1] + a[2][0])\nket_qua = 'CHUA AI THANG'\ndem = 0\nfor s in duong:\n    dem += 1\n    if s == 'XXX':\n        ket_qua = 'X THANG'\n    elif s == 'OOO':\n        ket_qua = 'O THANG'\nprint(ket_qua)",
 parse(s){const a=lines(s,3);if(a.some(x=>!/^[XO.]{3}$/.test(x)))throw Error("Mỗi dòng gồm 3 ký tự X, O, hoặc dấu chấm.");if(winners(a).size>1)throw Error("Đề không cho phép hai bên cùng thắng.");return a;},
 trace(a){let dem=0,ket_qua="CHUA AI THANG",F=[frame(3,"Đọc bàn cờ","Đúng 3 hàng, 3 cột.",{dem},board(a,-1,dem,ket_qua)),frame(10,"Tạo tám đường","Chuẩn bị xét đủ 8 đường.",{dem,ket_qua},board(a,-1,dem,ket_qua))];karoLines.forEach((c,i)=>{let s=c.map(([x,y])=>a[x][y]).join(""),match=s==="XXX"||s==="OOO";dem++;if(match)ket_qua=s[0]+" THANG";F.push(frame(match?(s[0]==="X"?14:16):12,lineNames[i],s+(match?" là đường thắng.":" chưa phải đường thắng."),{i,dem,s,ket_qua},board(a,i,dem,ket_qua,match)));});F.push(frame(17,"In kết quả",ket_qua,{dem,ket_qua,output:ket_qua},board(a,7,dem,ket_qua,karoLines[7].map(([x,y])=>a[x][y]).join("")===ket_qua[0].repeat(3))));return{output:ket_qua,frames:F};},
 quiz:[quiz("Bàn 3×3 có bao nhiêu đường cần xét?",8,"3 hàng + 3 cột + 2 chéo."),quiz("Ba dấu chấm có thắng không?","NO","Dấu chấm là ô trống."),quiz("Ví dụ 1 thắng ở đường nào?","CHEO CHINH","X ở (1,1), (2,2), (3,3).")],
 mistake:{wrong:"Chỉ kiểm hàng ngang.",why:"X hoặc O có thể thắng ở cột hoặc đường chéo.",input:"XOX\n.XO\nO.X",wrongOutput:"CHUA AI THANG"},
 challenge:test("..O\n.OX\nOX.","O THANG","O thắng chéo phụ."),
 tests:[test("XOX\n.XO\nO.X","X THANG","Ví dụ 1."),test("XO.\nXO.\nOX.","CHUA AI THANG","Ví dụ 2."),test("...\n...\n...","CHUA AI THANG","Bàn trống."),test("XXX\nOO.\n...","X THANG","Hàng."),test("OOO\nXX.\n...","O THANG","Hàng O."),test("X..\nX.O\nX.O","X THANG","Cột X."),test("..O\nX.O\nX.O","O THANG","Cột O."),test("O..\n.O.\n..O","O THANG","Chéo chính."),test("..X\n.X.\nX..","X THANG","Chéo phụ."),test("XXX\nXOO\nXOO","X THANG","X có hai đường thắng, không có O thắng.")]
};
function grid(s,k){let q=shell("LƯỚI Ô · TĂNG BẬC","Tăng cạnh nguyên cho đến khi K × K đủ số ô.",P.gold)+chip(24,180,"Ô CẦN CÓ",s,P.blue)+chip(215,180,"BẬC ĐANG THỬ",k,P.gold)+chip(406,210,"SỐ Ô THỰC",k*k,P.teal)+pane();let d=115/k,ox=143,oy=137;for(let i=0;i<k;i++)for(let j=0;j<k;j++)q+=r(ox+j*d,oy+i*d,Math.max(0.5,d-1),Math.max(0.5,d-1),i*k+j<s?"#7fc4d7":"#e2bd71","#d5e3e8",Math.min(2,d/4));q+=t(300,167,k+" × "+k+" = "+k*k,19,P.ink)+t(300,193,k*k>=s?"ĐÃ ĐỦ Ô":"CÒN THIẾU "+(s-k*k)+" Ô",15,k*k>=s?P.teal:P.red)+t(300,220,k*k>=s?"Dư "+(k*k-s)+" ô":"Tăng bậc lên 1",12,P.muted);q+=path("M 135 138 V 252",P.gold,2);return q+foot(k*k>=s?"Bậc đầu tiên đáp ứng yêu cầu.":"Chưa đủ, cần thử hình vuông lớn hơn.",P.gold);}
const LH228={
 metric:{key:"k",label:"Bậc lưới"},hook:"Bậc lưới là cạnh hình vuông. Tìm cạnh nhỏ nhất có đủ số ô.",
 concept:[item("Ô đơn vị","Lưới cạnh K có K hàng, mỗi hàng K ô."),item("Đủ số ô","Cần K × K ≥ S, không bắt buộc bằng S."),item("Nhỏ nhất","Thử bậc từ 1, dừng ngay khi đủ; mọi bậc trước đều thiếu.")],
 strategy:[strat("Bắt đầu","k = 1","Bậc nhỏ nhất có một ô."),strat("Tăng bậc","while k * k < s: k += 1","Còn thiếu thì thêm 1 vào cạnh."),strat("In bậc","print(k)","Đủ ô thì dừng.")],
 python:"s = int(input())\nk = 1\nwhile k * k < s:\n    k += 1\nprint(k)",
 parse(s){return num(tokens(lines(s,1)[0],1)[0],1,1000);},
 trace(s){let k=1,F=[frame(1,"Đọc số ô","Cần ít nhất "+s+" ô.",{s},grid(s,1)),frame(2,"Thử bậc 1","Có 1 ô.",{s,k},grid(s,k))],last=1;while(k*k<s){k++;if(k<=5||k*k>=s||k+2>=Math.sqrt(s)){let skip=k-last-1;F.push(frame(4,"Tăng lên bậc "+k,(skip?"Đã thử "+skip+" bậc ở giữa (gộp). ":"")+"Có "+k*k+" ô.",{s,k},grid(s,k)));last=k;}}let output=String(k);F.push(frame(5,"In bậc nhỏ nhất",output,{s,k,output},grid(s,k)));return{output,frames:F};},
 quiz:[quiz("Bậc 1 có bao nhiêu ô?",1,"1×1."),quiz("S=2, bậc 1 có đủ không?","NO","1 < 2."),quiz("Bậc nhỏ nhất đủ 2 ô?",2,"2×2=4.")],
 mistake:{wrong:"Dừng ở bậc có số ô nhỏ hơn S gần nhất.",why:"Số ô không được nhỏ hơn yêu cầu.",input:"5",wrongOutput:"2"},
 challenge:test("26","6","5×5=25 thiếu; 6×6=36 đủ."),
 tests:[test("1","1","Ví dụ 1."),test("2","2","Ví dụ 2."),test("3","2","Lưới 4 ô."),test("4","2","Vừa đủ."),test("5","3","Qua mốc 4."),test("9","3","Chính phương."),test("10","4","Qua mốc 9."),test("961","31","31×31."),test("962","32","Vượt 961."),test("1000","32","Giới hạn.")]
};
function jump(d,i,xa,done=false,ok=null,skip=0){let[n,a]=d,ix=samples(n,i),step=550/ix.length,q=shell("ĐƯỜNG NHẢY · MỞ RỘNG TẦM VỚI","Mỗi ô có thể nhảy tối đa đúng số ghi trên ô.",P.blue)+chip(24,180,"Ô ĐANG XÉT",i<0?"—":i,P.blue)+chip(215,180,"TẦM XA NHẤT",xa,P.teal)+chip(406,210,"ĐÍCH",n-1,P.gold)+pane();
 ix.forEach((j,k)=>{let xx=45+step*(k+.5);q+=r(xx-step*.40,171,step*.8,56,j===i?"#f3d99c":j<=xa?"#c6e9df":"#e6edf4",j===i?P.gold:"#bdd5e2",6)+t(xx,185,"Ô "+j,10,P.muted,"middle")+t(xx,211,a[j],a[j]>=10000?12:16,P.ink,"middle");if(k&&j-ix[k-1]>1)q+=t(xx-step/2,240,"…",10,P.muted,"middle");});
 if(i>=0&&i<=xa){let x=45+step*(ix.indexOf(i)+.5),last=ix.reduce((z,j,k)=>j<=xa?k:z,-1);if(last>=0){let y=45+step*(last+.5);if(y>x)q+=path("M "+x+" 165 Q "+((x+y)/2)+" 132 "+y+" 165",P.teal,2.5);}}
 q+=t(320,255,"Vùng đã tới được: 0 đến "+Math.min(xa,n-1),13,P.teal,"middle");return q+foot(done?(ok?"ĐÃ TỚI ĐÍCH":"BỊ CHẶN · không thể đi tiếp."):skip?"Đã xét "+skip+" ô ở giữa (gộp).":"Ô xanh: vùng tới được; ô vàng: đang xét.",P.blue);}
const TU027={
 metric:{key:"xa_nhat",label:"Ô xa nhất có thể tới"},hook:"Không cần thử tất cả đường nhảy. Giữ ô xa nhất chắc chắn có thể đến.",
 concept:[item("Tầm nhảy","Từ ô i tới bất kỳ ô i+1,…,i+a[i] trong dãy."),item("Vùng tới được","Nếu đã tới được các ô 0…R, một ô trong vùng có thể mở rộng vùng này đến i+a[i]."),item("Bị chặn","Nếu i lớn hơn R thì không thể tới i hay vượt qua nó; đến N−1 là thành công.")],
 strategy:[strat("Khởi tạo","xa_nhat = 0","Ban đầu chỉ ô 0 tới được."),strat("Quét các ô","if i > xa_nhat: ...","Ô nằm ngoài vùng có thể tới là dấu hiệu bế tắc."),strat("Mở rộng","xa_nhat = min(n-1, max(xa_nhat, i+a[i]))","Giới hạn tầm tới trong dãy, kết luận khi tới đích.")],
 python:"n = int(input())\na = list(map(int, input().split()))\nxa_nhat = 0\nket_qua = 'NO'\nfor i in range(n):\n    if i > xa_nhat:\n        break\n    xa_nhat = min(n - 1, max(xa_nhat, i + a[i]))\n    if xa_nhat == n - 1:\n        ket_qua = 'YES'\n        break\nprint(ket_qua)",
 parse(s){return inputList(s,2,100000,0,100000);},
 trace(d){let[n,a]=d,xa_nhat=0,ket_qua="NO",prev=0,last=-1,F=[frame(2,"Đọc các ô","Đích ở ô "+(n-1)+".",{n},jump(d,-1,xa_nhat)),frame(4,"Ban đầu","Chỉ tới được ô 0.",{n,xa_nhat,ket_qua},jump(d,-1,xa_nhat))];for(let i=0;i<n;i++){last=i;if(i>xa_nhat){F.push(frame(7,"Gặp ô không thể tới","Ô "+i+" vượt tầm "+xa_nhat+".",{n,i,xa_nhat,ket_qua},jump(d,i,xa_nhat,true,false,i-prev)));break;}let before=xa_nhat;xa_nhat=Math.min(n-1,Math.max(xa_nhat,i+a[i]));let yes=xa_nhat===n-1;if(show(i,n)||yes){let skip=i-prev;F.push(frame(8,"Xét ô "+i,(skip?"Đã xét "+skip+" ô ở giữa (gộp). ":"")+"Tầm từ "+before+" thành "+xa_nhat+".",{n,i,x:a[i],xa_nhat,ket_qua},jump(d,i,xa_nhat,false,null,skip)));prev=i+1;}if(yes){ket_qua="YES";F.push(frame(10,"Đích đã tới được","Tầm xa nhất bằng ô đích.",{n,i,xa_nhat,ket_qua},jump(d,i,xa_nhat,true,true)));break;}}F.push(frame(12,"In kết luận",ket_qua,{n,xa_nhat,ket_qua,output:ket_qua},jump(d,last,xa_nhat,true,ket_qua==="YES")));return{output:ket_qua,frames:F};},
 quiz:[quiz("Ví dụ 1 ở ô 0 nhảy xa nhất đến ô nào?",2,"a[0]=2."),quiz("Ô 1 có thể tới ô nào xa nhất?",4,"1+3=4, là đích."),quiz("Ví dụ 1 có tới đích không?","YES","Đường 0→1→4.")],
 mistake:{wrong:"Luôn nhảy đúng độ dài tối đa ở mỗi ô.",why:"Có thể cần chọn bước ngắn hơn để mở rộng được vùng.",input:"4\n2 2 0 0",wrongOutput:"NO"},
 challenge:test("6\n1 2 0 2 0 0","YES","Đường 0→1→3→5."),
 tests:[test("5\n2 3 1 1 4","YES","Ví dụ 1."),test("5\n3 2 1 0 4","NO","Ví dụ 2."),test("2\n0 1","NO","Ô đầu bị chặn."),test("2\n1 0","YES","Nhảy đúng đích."),test("2\n100000 0","YES","Nhảy tối đa nhưng có thể chọn tới đích."),test("4\n2 2 0 0","YES","Phải chọn bước ngắn."),test("4\n1 1 1 0","YES","Đi đều."),test("4\n1 0 5 0","NO","Không tới được ô có bước dài."),test("5\n0 4 4 4 4","NO","Không rời ô đầu."),test("5\n4 0 0 0 0","YES","Nhảy thẳng đích.")]
};
const lessons={DT061,MP021,LH228,TU027};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
