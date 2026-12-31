/* Trang 46: TT063, SH143, CS100, DS163. */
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
function reward(d,score,base,bonus,total,checked){let[A,B,point]=d,q=shell("ĐỔI SÁCH · ĐIỂM XANH VÀ BÚT THƯỞNG","Truyện 3 điểm, SGK 5 điểm; mỗi P điểm đổi một bộ.",P.teal)+chip(24,180,"ĐIỂM XANH",score??"—",P.blue)+chip(215,180,"BỘ ĐỔI",base??"—",P.teal)+chip(406,210,"BỘ THƯỞNG",bonus??"—",P.gold)+pane();[[53,"TRUYỆN",A,"3 điểm",P.blue],[245,"SGK",B,"5 điểm",P.violet],[437,"BÚT",base??"—","P="+point,P.teal]].forEach(([x,lab,v,sub,c])=>q+=r(x,149,155,98,"#e9f1f5","#bed5e3",9)+t(x+77,169,lab,12,c,"middle")+r(x+17,180,13,26,c,"none",3)+r(x+32,184,11,22,c,"none",2)+t(x+97,203,v,16,P.ink,"middle")+t(x+77,235,sub,12,P.muted,"middle"));
 return q+foot(total!=null?"Tổng nhận "+total+" bộ bút.":bonus!=null?"Thưởng một lần theo số bộ đổi trực tiếp.":"Chỉ cứ 3 bộ đổi trực tiếp mới được 1 bộ thưởng.",P.teal);}
const TT063={
 metric:{key:"checked",label:"Số bước quy đổi đã tính"},hook:"Gộp điểm từ hai loại sách, đổi bộ bút rồi tính thưởng chỉ trên số bộ đổi trực tiếp.",
 concept:[item("Điểm xanh","A truyện được 3A điểm, B sách giáo khoa 5B điểm."),item("Đổi trực tiếp","Đủ P điểm mới nhận một bộ, chia nguyên."),item("Thưởng một lần","Mỗi 3 bộ đổi trực tiếp tặng một bộ; bộ thưởng không tiếp tục tạo thưởng.")],
 strategy:[strat("Tổng điểm","tong=3*a+5*b","Gộp hai loại."),strat("Số bộ đổi","doi=tong//p","Không đổi phần điểm lẻ."),strat("Thưởng và tổng","thuong=doi//3; print(doi+thuong)","Chỉ dùng số bộ đổi để tính thưởng.")],
 python:"a, b, p = map(int,input().split())\ntong = 3*a+5*b\ndoi = tong//p\nthuong = doi//3\nprint(doi+thuong)",
 parse(s){return tokens(lines(s,1)[0],3).map((x,i)=>num(x,1,i===2?1000:100000));},
 trace(d){let[A,B,P]=d,tong=3*A+5*B,doi=Math.floor(tong/P),thuong=Math.floor(doi/3),total=doi+thuong,output=String(total);return{output,frames:[frame(1,"Đọc sách và mức đổi","Mỗi bộ cần "+P+" điểm.",{a:A,b:B,p:P,checked:0},reward(d)),frame(2,"Tính điểm xanh",String(tong),{tong,checked:1},reward(d,tong)),frame(3,"Đổi trực tiếp",String(doi),{tong,doi,checked:2},reward(d,tong,doi)),frame(4,"Tính bộ thưởng",String(thuong),{tong,doi,thuong,checked:3},reward(d,tong,doi,thuong)),frame(5,"In tổng bộ bút",output,{tong,doi,thuong,checked:3,output},reward(d,tong,doi,thuong,total))]};},
 quiz:[quiz("10 truyện được bao nhiêu điểm?",30,"10×3."),quiz("49 điểm, P=12 đổi mấy bộ?",4,"49//12=4."),quiz("6 bộ đổi trực tiếp thưởng mấy?",2,"6//3=2.")],
 mistake:{wrong:"Tính thưởng tiếp từ cả bộ thưởng.",why:"Đề chỉ thưởng theo số bộ đổi trực tiếp.",input:"10 6 10",wrongOutput:"9"},
 challenge:test("1 3 3","8","18 điểm, đổi 6, thưởng 2."),
 tests:[test("10 6 10","8","Ví dụ 1."),test("8 5 12","5","Ví dụ 2."),test("1 1 1000","0","Không đủ điểm."),test("1 1 8","1","Vừa một bộ."),test("1 1 3","2","Đổi 2 bộ."),test("1 3 3","8","Đổi 6 thưởng 2."),test("1 1 1","10","Đổi 8 thưởng 2."),test("100000 100000 1","1066666","Biên lớn."),test("100000 100000 1000","1066","Biên P."),test("1 1 2","5","Đổi 4 thưởng 1.")]
};
function powers(n,a,b,p,checked,ans,hit,skip=0,done=false){let q=shell("LŨY THỪA HAI · TÌM CẶP NHỎ NHẤT","Thử a=1,2,4,…; b=N−a phải là lũy thừa hai.",P.violet)+chip(24,180,"TỔNG N",n,P.blue)+chip(215,180,"ĐÃ THỬ a",checked??"—",P.gold)+chip(406,210,"ĐÁP ÁN",ans??"—",P.teal)+pane();[[53,"a",a,P.blue],[242,"b=N−a",b,P.gold],[431,"MỐC NHÂN ĐÔI",p,P.violet]].forEach(([x,l,v,c])=>q+=r(x,151,157,92,"#e9f0f5","#bfd5e3",9)+t(x+78,175,l,12,c,"middle")+t(x+78,211,v??"—",23,P.ink,"middle"));
 return q+foot(done?"In "+ans+".":skip?"Đã thử "+skip+" lũy thừa giữa (gộp).":a==null?"Bắt đầu từ 1 = 2^0.":hit?"Khớp b, đây là a nhỏ nhất.":"Mốc nhân đôi vượt b: không khớp.",P.violet);}
const SH143={
 metric:{key:"checked",label:"Số lũy thừa a đã thử"},hook:"Thử a theo thứ tự các lũy thừa hai tăng dần, dừng ngay khi b=N−a cũng là lũy thừa hai.",
 concept:[item("Có tính 1","1=2⁰ là lũy thừa hợp lệ."),item("a≤b","Chỉ thử a khi 2a≤N."),item("Kiểm b","Bắt đầu p=1, nhân đôi tới khi p≥b; khớp đúng thì b là lũy thừa hai.")],
 strategy:[strat("Duyệt","a=1; while 2*a<=n: ...","Sau mỗi lượt thử nhân đôi a."),strat("Kiểm","p=1; while p<b: p*=2","So p với b."),strat("Dừng","if p==b: ans=a; break","Thử tăng dần nên a đầu tiên nhỏ nhất.")],
 python:"n = int(input())\na = 1\nans = 0\nchecked = 0\nwhile 2*a <= n:\n    b = n-a\n    p = 1\n    while p < b:\n        p *= 2\n    checked += 1\n    if p == b:\n        ans = a\n        break\n    a *= 2\nprint(ans)",
 parse(s){return num(tokens(lines(s,1)[0],1)[0],1,5000);},
 trace(n){let a=1,ans=0,checked=0,states=[],F=[frame(1,"Đọc N","N="+n+".",{n},powers(n)),frame(4,"Chưa thử","Bắt đầu từ 1.",{ans,checked},powers(n,null,null,null,checked,ans))];while(2*a<=n){let b=n-a,p=1;while(p<b)p*=2;checked++;let hit=p===b;if(hit)ans=a;states.push({a,b,p,checked,ans,hit});if(hit)break;a*=2;}let last=0;for(let j=0;j<states.length;j++){let z=states[j];if(show(j,states.length)){F.push(frame(z.hit?13:11,"Thử a="+z.a,z.hit?"Khớp b="+z.b+".":"Không khớp b="+z.b+".",z,powers(n,z.a,z.b,z.p,z.checked,z.ans,z.hit,z.checked-last-1)));last=z.checked;}}let output=String(ans);F.push(frame(15,"In đáp án",output,{ans,checked,output},powers(n,null,null,null,checked,ans,null,0,true)));return{output,frames:F};},
 quiz:[quiz("1 có tính là lũy thừa của 2 không?","YES","2⁰=1."),quiz("N=4, cặp hợp lệ nhỏ nhất?",2,"2+2=4."),quiz("Nếu không có cặp in gì?",0,"Theo đề.")],
 mistake:{wrong:"Bắt đầu từ a=2, bỏ 1.",why:"1 được tính là lũy thừa hai.",input:"3",wrongOutput:"0"},
 challenge:test("9","1","1+8."),
 tests:[test("2","1","Ví dụ 1."),test("4","2","Ví dụ 2."),test("1","0","Không thể hai số dương."),test("3","1","1+2."),test("5","1","1+4."),test("6","2","2+4."),test("7","0","Không có."),test("8","4","4+4."),test("9","1","1+8."),test("5000","0","Biên N.")]
};
function tally(s,cnt,checked,tong,du,removed,out,skip=0,done=false){let q=shell("GHÉP SỐ · BỎ ÍT CHỮ SỐ NHẤT","Chọn cách xóa ít nhất, rồi xóa chữ nhỏ nhất ở nhóm phù hợp.",P.gold)+chip(24,180,"ĐÃ ĐỌC CHỮ SỐ",checked??"—",P.blue)+chip(215,180,"TỔNG CHỮ SỐ",tong??"—",P.violet)+chip(406,210,"DƯ CHIA 3",du??"—",P.teal)+pane();
 for(let j=1;j<=9;j++){let x=44+(j-1)*61,c=[P.teal,P.blue,P.gold][j%3];q+=r(x,149,55,87,"#e9f0f6","#c1d6e1",6)+t(x+27.5,170,j,16,c,"middle")+t(x+27.5,196,"dư "+j%3,10,P.muted,"middle")+t(x+27.5,221,cnt?.[j]??0,12,P.ink,"middle");}
 let preview=out==null?null:out.length>20?out.slice(0,10)+"…"+out.slice(-6):out;
 q+=t(320,258,preview!=null?"Kết quả: "+preview+" ("+out.length+" chữ số)":removed?.length?"Đã xóa: "+removed.join(", "):"Mỗi ô lưu tần suất chữ số.",12,P.muted,"middle");
 return q+foot(done?"Giữ toàn bộ chuỗi kết quả, không đổi sang số.":skip?"Đã đọc "+skip+" chữ số giữa (gộp).":du==null?"Đếm các chữ số 1…9.":du===0?"Tổng đã chia hết 3.":"Ưu tiên xóa một chữ số cùng dư; không có thì xóa hai chữ số nhóm kia.",P.gold);}
const CS100={
 metric:{key:"checked",label:"Số chữ số đã đọc"},hook:"Tổng chữ số chia hết 3 thì số ghép cũng chia hết 3. Bỏ ít chữ số nhất; trong cùng số lượng bỏ chữ nhỏ nhất.",
 concept:[item("Ưu tiên độ dài","Chỉ các chữ số 1…9, nên giữ nhiều chữ số hơn luôn tạo số lớn hơn."),item("Điều chỉnh dư","Nếu tổng dư d=1 hoặc 2, bỏ một chữ cùng dư d nếu có; nếu không, bỏ hai chữ nhỏ nhất có dư 3−d."),item("Thứ tự giảm","Trong cùng số lượng chữ bị bỏ, giữ chữ lớn để tạo số lớn nhất. Ghép từ 9 xuống 1 bằng chuỗi, không chuyển số dài thành int.")],
 strategy:[strat("Đếm chữ số","cnt=[0]*10; tong+=x","int chỉ dùng cho từng ký tự."),strat("Xóa tối thiểu","Tìm chữ nhỏ nhất cùng dư; nếu thiếu, bỏ hai chữ nhỏ nhất nhóm kia.","Cập nhật tần suất, xóa tối đa 2."),strat("Ghép chuỗi","for x in range(9,0,-1): ket+=str(x)*cnt[x]","In chuỗi chính xác, dài tới 5000 chữ số.")],
 python:"s = input().strip()\ncnt = [0]*10\ntong = 0\nchecked = 0\nfor ch in s:\n    x = int(ch)\n    cnt[x] += 1\n    tong += x\n    checked += 1\ndu = tong%3\nif du != 0:\n    found = False\n    for x in range(1,10):\n        if x%3 == du and cnt[x]>0:\n            cnt[x] -= 1\n            found = True\n            break\n    if not found:\n        need = 2\n        for x in range(1,10):\n            if x%3 == 3-du:\n                while cnt[x]>0 and need>0:\n                    cnt[x] -= 1\n                    need -= 1\nket = ''\nfor x in range(9,0,-1):\n    ket += str(x)*cnt[x]\nprint(ket)",
 parse(s){let a=lines(s,1)[0].trim();if(!/^[1-9]{3,5000}$/.test(a))throw Error("Cần xâu 3 đến 5000 chữ số từ 1 đến 9.");return a;},
 trace(s){let cnt=Array(10).fill(0),tong=0,checked=0,last=0,removed=[],F=[frame(1,"Đọc xâu chữ số","Có "+s.length+" chữ số.",{},tally(s)),frame(4,"Khởi tạo tần suất","Chưa đọc chữ số.",{checked,tong},tally(s,cnt,checked,tong))];for(let ch of s){let x=Number(ch);cnt[x]++;tong+=x;checked++;if(show(checked-1,s.length)){F.push(frame(9,"Đọc chữ số "+checked,"Đọc "+x+", tổng chữ số "+tong+".",{checked,x,tong,cnt:cnt.slice()},tally(s,cnt,checked,tong,null,null,null,checked-last-1)));last=checked;}}let du=tong%3;F.push(frame(10,"Tính dư",String(du),{checked,tong,du,cnt:cnt.slice()},tally(s,cnt,checked,tong,du)));if(du!==0){let x=1;while(x<=9&&!(x%3===du&&cnt[x]>0))x++;if(x<=9){cnt[x]--;removed.push(x);F.push(frame(16,"Xóa một chữ số","Bỏ "+x+".",{checked,tong,du,cnt:cnt.slice(),removed:removed.slice()},tally(s,cnt,checked,tong,du,removed)));}else{for(let x=1;x<=9;x++)if(x%3===3-du)while(cnt[x]>0&&removed.length<2){cnt[x]--;removed.push(x);}F.push(frame(24,"Xóa hai chữ số","Bỏ "+removed.join(" và ")+".",{checked,tong,du,cnt:cnt.slice(),removed:removed.slice()},tally(s,cnt,checked,tong,du,removed)));}}let output="";for(let x=9;x>=1;x--)output+=String(x).repeat(cnt[x]);F.push(frame(27,"Ghép giảm dần","Đã ghép "+output.length+" chữ số.",{checked,du,cnt:cnt.slice(),removed:removed.slice(),length:output.length},tally(s,cnt,checked,tong,du,removed,output)),frame(28,"In chuỗi kết quả","In đầy đủ "+output.length+" chữ số.",{checked,length:output.length,output},tally(s,cnt,checked,tong,du,removed,output,0,true)));return{output,frames:F};},
 quiz:[quiz("Xâu 8194 tổng dư mấy?",1,"Tổng 22 dư 1."),quiz("Cùng dư 1 có 1 và 4, bỏ số nào?",1,"Giữ chữ số lớn hơn."),quiz("Có cần đổi chuỗi 5000 chữ số sang int?","NO","In chuỗi trực tiếp.")],
 mistake:{wrong:"Xóa chữ số lớn nhất cùng dư.",why:"Vẫn chia hết cho 3 nhưng số ghép không lớn nhất.",input:"8194",wrongOutput:"981"},
 challenge:test("2222","222","Tổng 8 dư 2, bỏ một 2 còn 222."),
 tests:[test("8194","984","Ví dụ 1."),test("5582","855","Ví dụ 2."),test("123","321","Không xóa."),test("111","111","Tổng 3."),test("2222","222","Xóa một chữ 2."),test("112","21","Tổng 4, bỏ 1."),test("113","3","Dư 2, bỏ hai 1."),test("223","3","Dư 1, bỏ hai 2."),test("1473","7431","Tổng 15."),test("789","987","Tổng 24.")]
};
function division(d,i,x,remain,dem,hit,skip=0,done=false){let[n]=d,q=shell("CHIA ĐÔI · NHẬN DIỆN LŨY THỪA","Chia cho 2 khi chẵn; số lẻ cuối là 1 và số gốc >1.",P.blue)+chip(24,180,"ĐÃ XÉT",i??"—",P.blue)+chip(215,180,"SỐ ĐANG XÉT",x??"—",P.gold)+chip(406,210,"SỐ PHẦN TỬ ĐẠT",dem??"—",P.teal)+pane();let seq=[];if(x!=null){let v=x;seq.push(v);while(v%2===0){v/=2;seq.push(v);}}let showSeq=seq.length<=7?seq:[...seq.slice(0,3),"...",...seq.slice(-3)],w=Math.min(75,540/Math.max(1,showSeq.length)),x0=320-w*showSeq.length/2;showSeq.forEach((v,k)=>{let xx=x0+k*w;q+=r(xx+3,165,w-6,51,k===showSeq.length-1?(hit?"#cceadf":"#f5dedf"):"#e6eff4","#bad2e0",7)+t(xx+w/2,196,v,13,P.ink,"middle");if(k<showSeq.length-1)q+=t(xx+w,228,"÷2",10,P.muted,"middle");});
 q+=t(320,257,x==null?"Chưa xét phần tử.":x===1?"Số 1 bị loại theo đề.":"Số lẻ cuối: "+remain+(hit?" · Đạt":" · Không đạt"),13,P.muted,"middle");
 return q+foot(done?"Tổng phần tử là lũy thừa của 2 (từ 2): "+dem+".":skip?"Đã xét "+skip+" phần tử giữa (gộp).":"Chỉ tính số gốc lớn hơn 1, không tính 2^0.",P.blue);}
const DS163={
 metric:{key:"i",label:"Số phần tử đã xét"},hook:"Chia một số cho 2 cho tới khi lẻ. Nếu số gốc >1 và phần lẻ cuối là 1 thì đạt.",
 concept:[item("Lũy thừa của 2","2,4,8,16,…"),item("Bóc thừa số 2","Chia liên tiếp khi số hiện tại chẵn, dừng khi lẻ."),item("Loại số 1","Đề yêu cầu lớn hơn 1, nên số 1 ban đầu không được tính.")],
 strategy:[strat("Duyệt dãy","for x in a: y=x","Giữ x gốc."),strat("Chia đôi","while y%2==0: y//=2","Dừng khi y lẻ."),strat("Đếm","if x>1 and y==1: dem+=1","Mỗi phần tử đúng tối đa một lần.")],
 python:"n = int(input())\na = list(map(int,input().split()))\ndem = 0\ni = 0\nfor x in a:\n    y = x\n    while y%2 == 0:\n        y //= 2\n    if x>1 and y==1:\n        dem += 1\n    i += 1\nprint(dem)",
 parse(s){return inputList(s,1,100000,1,1000000);},
 trace(d){let[N,A]=d,dem=0,i=0,last=0,F=[frame(2,"Đọc dãy","Có "+N+" phần tử.",{n:N},division(d)),frame(4,"Khởi tạo","Chưa xét số nào.",{i,dem},division(d,i,null,null,dem))];for(let x of A){let y=x;while(y%2===0)y/=2;let hit=x>1&&y===1;if(hit)dem++;i++;if(show(i-1,N)){F.push(frame(11,"Xét phần tử "+i,"Số "+x+", phần lẻ "+y+".",{i,x,y,dem,hit},division(d,i,x,y,dem,hit,i-last-1)));last=i;}}let output=String(dem);F.push(frame(12,"In số đếm",output,{i,dem,output},division(d,i,null,null,dem,null,0,true)));return{output,frames:F};},
 quiz:[quiz("8 chia liên tiếp cho 2 đến số lẻ nào?",1,"8→4→2→1."),quiz("6 chia đôi đến số lẻ nào?",3,"6→3."),quiz("Số 1 có được đếm trong bài này?","NO","Đề chỉ tính lớn hơn 1.")],
 mistake:{wrong:"Đếm cả số 1.",why:"Đề loại 1 dù 1=2⁰.",input:"4\n1 2 4 8",wrongOutput:"4"},
 challenge:test("5\n16 12 1 32 3","2","16 và 32."),
 tests:[test("4\n1 2 4 8","3","Ví dụ 1."),test("1\n2","1","Ví dụ 2."),test("1\n1","0","Loại 1."),test("1\n3","0","Số lẻ khác 1."),test("3\n6 12 24","0","Phần lẻ 3."),test("5\n16 12 1 32 3","2","Hai số đạt."),test("2\n524288 1000000","1","Biên giá trị."),test("3\n2 2 2","3","Đếm từng phần tử."),test("3\n4 8 16","3","Toàn lũy thừa."),test("4\n1 1 1 1","0","Toàn 1.")]
};
const lessons={TT063,SH143,CS100,DS163};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
