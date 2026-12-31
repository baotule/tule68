/* Trang 45: TG062, DL135, DT078. */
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
const hhmmss=a=>a.map(v=>String(v).padStart(2,"0")).join(":");
function times(d,t1,t2,checked,out){let[a,b]=d,q=shell("HAI ĐỒNG HỒ · MỐC TRONG CÙNG NGÀY","Đổi mỗi giờ:phút:giây thành tổng giây từ nửa đêm.",P.blue)+chip(24,180,"MỐC ĐÃ ĐỔI",checked??"—",P.blue)+chip(215,180,"MỐC 1 (GIÂY)",t1??"—",P.gold)+chip(406,210,"MỐC 2 (GIÂY)",t2??"—",P.teal)+pane();
 [[48,"MỐC 1",a,t1,P.gold],[337,"MỐC 2",b,t2,P.teal]].forEach(([x,l,v,t,c])=>{q+=r(x,147,255,96,"#e6eff5","#bdd5e2",8)+tF(x+127.5,167,l,12,c)+tF(x+127.5,200,hhmmss(v),25,P.ink)+tF(x+127.5,232,t==null?"Chưa đổi":t+" giây",15,c);});
 function tF(x,y,v,size,c){return t(x,y,v,size,c,"middle");}
 q+=t(320,258,out??"Cùng ngày · 0 đến 86.399 giây",13,P.muted,"middle");
 return q+foot(out?"So sánh: "+out+".":"1 giờ = 3600 giây; 1 phút = 60 giây.",P.blue);}
const TG062={
 metric:{key:"checked",label:"Số mốc đã đổi"},hook:"Hai mốc cùng ngày: đổi thành giây từ 00:00:00, rồi so sánh.",
 concept:[item("Giờ 24h","Giờ 0…23, phút/giây 0…59."),item("Đổi đơn vị","1 giờ=3600 giây, 1 phút=60 giây."),item("Ba kết quả","Mốc 1 nhỏ hơn in TRUOC, lớn hơn in SAU, bằng in BANG.")],
 strategy:[strat("Đọc","h1,m1,s1=map(int,input().split())","Đọc mốc 2 tương tự."),strat("Đổi giây","t1=h1*3600+m1*60+s1","Tính t2 tương tự."),strat("So sánh","if t1<t2: ... elif t1>t2: ... else: ...","In đúng xâu đề yêu cầu.")],
 python:"h1, m1, s1 = map(int,input().split())\nh2, m2, s2 = map(int,input().split())\nt1 = h1*3600+m1*60+s1\nt2 = h2*3600+m2*60+s2\nif t1 < t2:\n    result = 'TRUOC'\nelif t1 > t2:\n    result = 'SAU'\nelse:\n    result = 'BANG'\nprint(result)",
 parse(s){return lines(s,2).map(x=>tokens(x,3).map((v,i)=>num(v,0,i?59:23)));},
 trace(d){let[a,b]=d,t1=a[0]*3600+a[1]*60+a[2],t2=b[0]*3600+b[1]*60+b[2],output=t1<t2?"TRUOC":t1>t2?"SAU":"BANG";return{output,frames:[frame(2,"Đọc hai mốc",hhmmss(a)+" và "+hhmmss(b)+".",{checked:0},times(d,null,null,0)),frame(3,"Đổi mốc 1",String(t1)+" giây.",{t1,checked:1},times(d,t1,null,1)),frame(4,"Đổi mốc 2",String(t2)+" giây.",{t1,t2,checked:2},times(d,t1,t2,2)),frame(output==="TRUOC"?6:output==="SAU"?8:10,"So hai mốc",output,{t1,t2,result:output,checked:2},times(d,t1,t2,2,output)),frame(11,"In kết quả",output,{t1,t2,checked:2,output},times(d,t1,t2,2,output))]};},
 quiz:[quiz("1 giờ bằng bao nhiêu giây?",3600,"60×60."),quiz("23:59:59 và 00:00:00 cùng ngày, mốc 1?","SAU","23 giờ muộn hơn 0 giờ."),quiz("Hai mốc giống hệt nhau in gì?","BANG","Tổng giây bằng nhau.")],
 mistake:{wrong:"Chỉ so phút mà bỏ giờ.",why:"Giờ lớn hơn thường làm mốc muộn hơn kể cả phút nhỏ.",input:"14 5 10\n13 55 45",wrongOutput:"TRUOC"},
 challenge:test("12 30 1\n12 30 2","TRUOC","Khác 1 giây."),
 tests:[test("7 15 30\n7 20 0","TRUOC","Ví dụ 1."),test("14 5 10\n13 55 45","SAU","Ví dụ 2."),test("0 0 0\n0 0 0","BANG","Biên thấp."),test("23 59 59\n0 0 0","SAU","Cùng ngày."),test("0 0 0\n23 59 59","TRUOC","Hai đầu ngày."),test("12 30 1\n12 30 2","TRUOC","So giây."),test("12 30 2\n12 30 1","SAU","So giây."),test("1 0 0\n0 59 59","SAU","So giờ."),test("0 1 0\n0 0 59","SAU","Qua phút."),test("23 59 59\n23 59 59","BANG","Biên cao.")]
};
function afterFlip(d,i,v,tong,checked,skip=0,done=false){let[N,L,R,A,B]=d,q=shell("LẬT DÃY · TỔNG MỘT ĐOẠN","Chỉ đổi giá trị ở L…R; chỉ cộng vị trí A…B.",P.violet)+chip(24,180,"VỊ TRÍ ĐÃ CỘNG",checked??"—",P.blue)+chip(215,180,"GIÁ TRỊ ĐANG CỘNG",v??"—",P.gold)+chip(406,210,"TỔNG",tong??"—",P.teal)+pane();let ids=N<=7?Array.from({length:N},(_,j)=>j+1):[...new Set([1,L,R,A,B,i??A,N])].sort((a,b)=>a-b),w=Math.min(70,480/ids.length),x0=346-w*ids.length/2;
 q+=t(38,170,"Trước",12,P.muted)+t(38,220,"Sau",12,P.muted);ids.forEach((j,k)=>{let x=x0+k*w,inside=j>=L&&j<=R,selected=j>=A&&j<=B,now=i===j,p=inside?L+R-j:j;q+=t(x+w/2,150,j,11,P.muted,"middle")+r(x+3,157,w-6,31,inside?"#dfd8ee":"#e7eff3","#c1d5df",5)+t(x+w/2,178,j,13,P.ink,"middle")+r(x+3,207,w-6,31,now?"#f6dfa5":selected?"#cdebe0":"#e7eff3",now?P.gold:selected?P.teal:"#c1d5df",5)+t(x+w/2,227,p,13,P.ink,"middle");});q+=t(320,258,N>7?"Minh họa một số vị trí; tổng tính đủ A…B.":"Tím: đoạn lật; xanh: đoạn cộng; vàng: đang cộng.",12,P.muted,"middle");
 return q+foot(done?"Tổng cần tìm là "+tong+".":skip?"Đã cộng "+skip+" vị trí giữa (gộp).":i==null?"Giá trị sau lật là L+R−i nếu i nằm trong đoạn.":"Cộng giá trị tại vị trí "+i+": "+v+".",P.violet);}
const DL135={
 metric:{key:"checked",label:"Số vị trí đã cộng"},hook:"Không cần lưu cả dãy. Giá trị sau lật của vị trí i trong đoạn là L+R−i, ngoài đoạn vẫn là i.",
 concept:[item("Đoạn lật L…R","Đổi thứ tự các số trong đoạn này, không đổi ngoài đoạn."),item("Vị trí sau lật","Nếu L≤i≤R thì giá trị là L+R−i."),item("Đoạn cần cộng A…B","Duyệt đúng những vị trí cần cộng sau khi lật, có thể giao một phần với đoạn lật.")],
 strategy:[strat("Đọc năm dòng","n,l,r,a,b = ...","Hai đoạn đều nằm trong 1…N."),strat("Giá trị","v = l+r-i nếu l<=i<=r, ngược lại v=i","Vị trí không đổi, giá trị có thể đổi."),strat("Cộng","tong += v","Duyệt từ a đến b kể cả hai đầu.")],
 python:"n = int(input())\nl = int(input())\nr = int(input())\na = int(input())\nb = int(input())\ntong = 0\nchecked = 0\nfor i in range(a,b+1):\n    if l <= i <= r:\n        v = l+r-i\n    else:\n        v = i\n    tong += v\n    checked += 1\nprint(tong)",
 parse(s){let[n,l,r,a,b]=lines(s,5).map(x=>num(tokens(x,1)[0],1,2000));if(l>r||r>n||a>b||b>n)throw Error("Cần L≤R≤N và A≤B≤N.");return[n,l,r,a,b];},
 trace(d){let[N,L,R,A,B]=d,tong=0,checked=0,last=0,F=[frame(5,"Đọc hai đoạn","Lật "+L+"…"+R+", cộng "+A+"…"+B+".",{n:N,l:L,r:R,a:A,b:B},afterFlip(d)),frame(7,"Chưa cộng","Tổng 0.",{tong,checked},afterFlip(d,null,null,tong,checked))];for(let i=A;i<=B;i++){let v=i>=L&&i<=R?L+R-i:i;tong+=v;checked++;if(show(i-A,B-A+1)){F.push(frame(14,"Cộng vị trí "+i,"Giá trị sau lật "+v+", tổng "+tong+".",{i,v,tong,checked},afterFlip(d,i,v,tong,checked,checked-last-1)));last=checked;}}let output=String(tong);F.push(frame(15,"In tổng",output,{tong,checked,output},afterFlip(d,null,null,tong,checked,0,true)));return{output,frames:F};},
 quiz:[quiz("L=2,R=6, vị trí 2 nhận giá trị?",6,"2+6−2=6."),quiz("Vị trí ngoài đoạn lật nhận gì?","Giữ nguyên","Giá trị bằng vị trí."),quiz("Lật toàn dãy rồi cộng toàn dãy có đổi tổng?","NO","Chỉ đổi thứ tự.")],
 mistake:{wrong:"Cộng trực tiếp i, bỏ qua lật.",why:"Giá trị trong đoạn đã đổi.",input:"10\n1\n10\n1\n3",wrongOutput:"6"},
 challenge:test("8\n3\n6\n2\n5","17","2+6+5+4."),
 tests:[test("10\n1\n10\n1\n3","27","Ví dụ 1."),test("10\n1\n10\n1\n10","55","Ví dụ 2."),test("1\n1\n1\n1\n1","1","Biên nhỏ."),test("8\n3\n6\n2\n5","17","Giao một phần."),test("8\n3\n6\n1\n2","3","Ngoài đoạn."),test("8\n3\n6\n3\n6","18","Trọn đoạn lật."),test("8\n3\n6\n3\n3","6"," Một ô."),test("8\n3\n6\n6\n8","18","Giao bên phải."),test("2000\n1\n2000\n1\n2000","2001000","Biên N."),test("2000\n1\n2000\n1\n1","2000","Biên giá trị.")]
};
function groups(d,x,digit,counts,checked,dem,add,skip=0,done=false){let[N,A]=d,q=shell("THẺ CÙNG ĐUÔI · MƯỜI NHÓM","Mỗi số mới ghép được với mọi số cùng đuôi đã gặp.",P.teal)+chip(24,180,"THẺ ĐÃ XÉT",checked??"—",P.blue)+chip(215,180,"CẶP THÊM",add??"—",P.gold)+chip(406,210,"TỔNG CẶP",dem??"—",P.teal)+pane();let max=Math.max(1,...(counts||[]));for(let j=0;j<10;j++){let xx=45+j*55,h=53*(counts?.[j]||0)/max,on=digit===j;q+=r(xx,150,50,91,on?"#f6e2af":"#e7f0f5",on?P.gold:"#c1d7e3",6)+r(xx+6,216-h,38,Math.max(1,h),on?"#e4b94d":"#86cbb7","none",3)+t(xx+25,164,counts?.[j]??0,11,P.ink,"middle")+t(xx+25,235,j,12,P.muted,"middle");}
 q+=t(320,258,x==null?"Mười ô đếm cho đuôi 0…9.":"Thẻ "+x+" có đuôi "+digit+".",12,P.muted,"middle");
 return q+foot(done?"Tổng cặp i<j: "+dem+".":skip?"Đã xử lý "+skip+" số giữa (gộp).":"Ghép thẻ mới với các thẻ cũ cùng đuôi; không đếm lại.",P.teal);}
const DT078={
 metric:{key:"checked",label:"Số thẻ đã xét"},hook:"Đi qua mỗi số một lần. Nếu đã có c số cùng chữ số hàng đơn vị, số mới tạo thêm c cặp.",
 concept:[item("Chữ số cuối","x%10 cho chữ số hàng đơn vị, kể cả 0."),item("Cặp chỉ số","Hai thẻ giống số vẫn là hai vị trí riêng. Mỗi cặp chỉ tính khi gặp thẻ đến sau."),item("Đếm theo nhóm","Nhóm c số tạo c(c−1)/2 cặp. Cộng lần lượt 0+1+…+(c−1) cho cùng kết quả.")],
 strategy:[strat("Mười nhóm","cnt=[0]*10","Mỗi đuôi có bộ đếm riêng."),strat("Cặp mới","d=x%10; dem+=cnt[d]","Ghép với những số cùng đuôi đã gặp."),strat("Thêm thẻ","cnt[d]+=1","Cập nhật sau khi đếm, tránh tự ghép.")],
 python:"n = int(input())\na = list(map(int,input().split()))\ncnt = [0]*10\ndem = 0\nchecked = 0\nfor x in a:\n    d = x%10\n    them = cnt[d]\n    dem += them\n    cnt[d] += 1\n    checked += 1\nprint(dem)",
 parse(s){return inputList(s,2,100000,1,1000000);},
 trace(d){let[N,A]=d,cnt=Array(10).fill(0),dem=0,checked=0,last=0,F=[frame(2,"Đọc thẻ số","Có "+N+" thẻ.",{n:N},groups(d)),frame(5,"Mười nhóm rỗng","Chưa có cặp.",{dem,checked},groups(d,null,null,cnt,checked,dem))];for(let x of A){let digit=x%10,them=cnt[digit];dem+=them;cnt[digit]++;checked++;if(show(checked-1,N)){F.push(frame(11,"Thẻ "+checked,"Đuôi "+digit+", thêm "+them+" cặp.",{x,d:digit,them,dem,checked,cnt:cnt.slice()},groups(d,x,digit,cnt,checked,dem,them,checked-last-1)));last=checked;}}let output=String(dem);F.push(frame(12,"In số cặp",output,{dem,checked,cnt:cnt.slice(),output},groups(d,null,null,cnt,checked,dem,null,0,true)));return{output,frames:F};},
 quiz:[quiz("Số 120 có chữ số hàng đơn vị?",0,"120%10=0."),quiz("Nhóm đã có 3 thẻ, thêm một thẻ tạo mấy cặp mới?",3,"Ghép với từng thẻ cũ."),quiz("Hai số 11 ở hai vị trí khác nhau có ghép được không?","YES","Cặp chỉ số khác nhau.")],
 mistake:{wrong:"Tăng cnt trước khi cộng vào dem.",why:"Đếm cả cặp của thẻ với chính nó.",input:"2\n11 21",wrongOutput:"3"},
 challenge:test("4\n10 20 31 41","2","Nhóm 0 một cặp, nhóm 1 một cặp."),
 tests:[test("5\n12 25 32 45 52","4","Ví dụ 1."),test("6\n11 21 31 41 19 29","7","Ví dụ 2."),test("2\n1 2","0","Khác đuôi."),test("2\n11 21","1","Cùng đuôi."),test("2\n11 11","1","Hai vị trí."),test("4\n10 20 31 41","2","Hai nhóm."),test("3\n10 20 30","3","Đuôi 0."),test("4\n9 19 29 39","6","Bốn thẻ."),test("2\n1000000 10","1","Biên giá trị."),test("5\n1 2 3 4 5","0","Mỗi đuôi một thẻ.")]
};
const lessons={TG062,DL135,DT078};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
