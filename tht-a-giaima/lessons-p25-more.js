/* Trang 25: XK099, TG159. */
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
function cipher(d,i,buoc,ma,dem,skip=0,done=false){let[s,w]=d,n=s.length,ix=samples(n,i),step=550/ix.length,q=shell("BẢNG MÃ · KHÓA DỊCH VÒNG","Khóa lặp từng chữ: a→1 bước, …, z→26 bước.",P.violet)+chip(24,180,"ĐÃ MÃ HÓA",dem,P.blue)+chip(215,180,"CHỮ KHÓA",i<0?"—":w[i%w.length],P.gold)+chip(406,210,"BƯỚC DỊCH",buoc??"—",P.teal)+pane();
 ix.forEach((j,k)=>{let x=45+step*(k+.5),sel=j===i;q+=r(x-step*.37,144,step*.74,24,sel?"#dfd0f7":"#eaf0f8",sel?P.violet:"#c4d8e4",4)+t(x,161,s[j],15,P.ink,"middle")+t(x,179,w[j%w.length],13,P.gold,"middle")+r(x-step*.37,184,step*.74,25,j<dem?"#d2eee7":"#f0f3f5",sel?P.teal:"#cbdce5",4)+t(x,202,j<dem?ma[j]:"—",15,P.teal,"middle");if(k&&j-ix[k-1]>1)q+=t(x-step/2,200,"…",10,P.muted,"middle");});
 const ox=40,dx=21.4,source=i<0?-1:s.charCodeAt(i)-97,target=i<0?-1:ma.charCodeAt(i)-97;for(let j=0;j<26;j++){let x=ox+j*dx;q+=r(x,228,dx-1.6,24,j===target?"#c5eadd":j===source?"#eadbf5":"#ecf3f6",j===target?P.teal:j===source?P.violet:"#c9dce4",3)+t(x+(dx-1.6)/2,245,String.fromCharCode(97+j),11,P.ink,"middle");}
 if(i>=0){let x=ox+source*dx+8,y=ox+target*dx+8;q+=path("M "+x+" 222 Q "+((x+y)/2)+" 209 "+y+" 222",P.violet,2);}
 return q+foot(skip?"Đã mã hóa thêm "+skip+" ký tự ở giữa (gộp).":done?"Đã mã hóa hết "+n+" ký tự, giữ đúng thứ tự.":i<0?"Mỗi ký tự dùng một chữ của khóa.":s[i]+" + "+buoc+" bước → "+ma[i]+(buoc===26?" (trọn một vòng).":" (theo vòng 26)."),P.violet);}
const XK099={
 metric:{key:"dem",label:"Số ký tự đã mã hóa"},hook:"Mỗi chữ cái được dịch theo một chữ khóa. Khóa ngắn sẽ lặp lại từ đầu.",
 concept:[item("Khóa lặp","Vị trí i dùng chữ W[i % len(W)], kể cả khi bản rõ dài hơn khóa."),item("Bước từ 1 đến 26","a là 1, b là 2, …, z là 26; không dùng 0 cho a."),item("Dịch vòng","Sau z quay về a. Dùng số dư khi chia 26 để tính ký tự đích.")],
 strategy:[strat("Đọc hai xâu","s = input(); w = input()","Bản rõ và khóa chỉ có chữ cái thường."),strat("Lấy bước","buoc = ord(w[i % len(w)]) - ord('a') + 1","Chữ đầu khóa dùng cho ký tự đầu bản rõ."),strat("Mã hóa","chr((ord(s[i]) - ord('a') + buoc) % 26 + ord('a'))","Dịch vòng và nối từng ký tự thành bản mã, in một dòng.")],
 python:"s = input()\nw = input()\nma = []\ndem = 0\nfor i in range(len(s)):\n    buoc = ord(w[i % len(w)]) - ord('a') + 1\n    moi = chr((ord(s[i]) - ord('a') + buoc) % 26 + ord('a'))\n    ma.append(moi)\n    dem += 1\nprint(''.join(ma))",
 parse(s){let[a,b]=lines(s,2);if(!/^[a-z]{1,10000}$/.test(a)||!/^[a-z]{1,50}$/.test(b))throw Error("Bản rõ 1–10.000 chữ, khóa 1–50 chữ, chỉ chữ thường a–z.");return[a,b];},
 trace(d){let[s,w]=d,ma=[],dem=0,prev=-1,F=[frame(2,"Đọc bản rõ và khóa","Bản rõ có "+s.length+" chữ; khóa có "+w.length+" chữ.",{n:s.length,m:w.length},cipher(d,-1,null,"",dem)),frame(4,"Chưa mã hóa","Bắt đầu từ chữ đầu tiên của khóa.",{dem},cipher(d,-1,null,"",dem))];for(let i=0;i<s.length;i++){let buoc=w.charCodeAt(i%w.length)-96,moi=String.fromCharCode((s.charCodeAt(i)-97+buoc)%26+97);ma.push(moi);dem++;if(show(i,s.length)){let skip=i-prev-1;F.push(frame(9,"Mã hóa chữ "+(i+1),(skip?"Đã mã hóa "+skip+" chữ giữa. ":"")+s[i]+" + "+buoc+" → "+moi+".",{i,buoc,moi,dem},cipher(d,i,buoc,ma.join(""),dem,skip)));prev=i;}}let output=ma.join("");F.push(frame(10,"In bản mã","Đã mã hóa "+dem+" chữ.",{dem,output},cipher(d,s.length-1,w.charCodeAt((s.length-1)%w.length)-96,output,dem,0,true)));return{output,frames:F};},
 quiz:[quiz("Chữ khóa a tương ứng mấy bước?",1,"Quy ước bắt đầu từ 1."),quiz("Ví dụ 1 mã hóa b theo khóa b thành chữ?", "d","b+2=d."),quiz("Chữ z dịch một bước thành?", "a","Hết vòng thì quay về a.")],
 mistake:{wrong:"Dùng a→0, b→1.",why:"Đề bắt buộc cộng thêm 1 khi xác định bước khóa.",input:"abcd\nab",wrongOutput:"acbd"},
 challenge:test("zaz\nab","aca","z+1=a, a+2=c, z+1=a."),
 tests:[test("abcd\nab","bddf","Ví dụ 1."),test("xyz\ncba","aaa","Ví dụ 2."),test("a\na","b","Bước nhỏ nhất."),test("z\na","a","Quay vòng."),test("abc\nz","abc","Dịch đủ 26 không đổi."),test("aaa\nabc","bcd","Khóa tăng dần."),test("az\nzz","az","Hai lượt đủ vòng."),test("aaaaa\nab","bcbcb","Khóa lặp 2."),test("x\nabc","y","Khóa dài hơn bản rõ."),test("yzz\nbca","aca","Dịch vòng nhiều lần.")]
};
function clock(d,k,tong,skip=0,done=false){let[a,b,D]=d,h=k<0?Math.floor(a/60):Math.floor(k/60),m=k<0?a%60:k%60,hh=String(h).padStart(2,"0"),mm=String(m).padStart(2,"0"),q=shell("ĐỒNG HỒ · CHỈ ĐẾM PHẦN PHÚT","Hai chữ số của giờ không được tính, kể cả có trùng D.",P.blue)+chip(24,180,"CHỮ SỐ TÌM",D,P.gold)+chip(215,180,"MỐC ĐANG XÉT",k<0?"—":hh+":"+mm,P.blue)+chip(406,210,"TỔNG LẦN XUẤT HIỆN",tong,P.teal)+pane()+r(96,149,448,79,"#18394d","#8fb4c7",12);
 [...hh+mm].forEach((v,i)=>{let x=[141,208,365,432][i],hit=i>=2&&+v===D;q+=r(x,161,55,51,i<2?"#315368":hit?"#b9e9d9":"#eaf3f7",hit?P.teal:"#7ea7b6",8)+t(x+27.5,197,v,31,i<2?"#b2c4d1":hit?P.teal:P.ink,"middle");});q+=t(320,196,":",28,"#fff","middle")+t(202,251,"GIỜ · KHÔNG ĐẾM",12,P.muted,"middle")+t(421,251,"PHÚT · ĐƯỢC ĐẾM",12,P.teal,"middle");q+=path("M 365 233 H 487",P.teal,2);
 let hit=(Math.floor(m/10)===D?1:0)+(m%10===D?1:0);return q+foot(skip?"Đã xét thêm "+skip+" mốc phút giữa (gộp).":done?"Đã xét cả hai đầu mút: "+(b-a+1)+" mốc phút.":k<0?"Chuẩn bị xét lần lượt từng mốc phút.":"Phần phút "+mm+" có "+hit+" chữ số "+D+" trùng.",P.blue);}
const TG159={
 metric:{key:"tong",label:"Số lần chữ số D xuất hiện"},hook:"Chỉ đọc hai chữ số phút, không tính chữ số giờ. Mốc 00 có hai số 0, không phải một.",
 concept:[item("Tính cả hai mốc","Nếu bắt đầu và kết thúc cùng một phút, vẫn xét đúng phút đó."),item("Chỉ phần phút","Phút luôn viết đủ hai chữ số, ví dụ 01 gồm 0 và 1."),item("Đếm số lần","Mỗi chữ số trùng D đóng góp một, vì vậy phút 00 có thể đóng góp 2.")],
 strategy:[strat("Đổi sang phút","dau = h1*60+m1; cuoi = h2*60+m2","Đánh số các mốc phút từ 0 đến 1439."),strat("Duyệt bao gồm cuối","for t in range(dau, cuoi + 1):","Tối đa 1440 mốc."),strat("Đếm đúng hai chữ số","phut // 10 == d; phut % 10 == d","Hai điều kiện độc lập, mỗi điều kiện đúng cộng một.")],
 python:"h1, m1, h2, m2, d = map(int, input().split())\ndau = h1 * 60 + m1\ncuoi = h2 * 60 + m2\ntong = 0\nfor t in range(dau, cuoi + 1):\n    phut = t % 60\n    if phut // 10 == d:\n        tong += 1\n    if phut % 10 == d:\n        tong += 1\nprint(tong)",
 parse(s){let[h,m,H,M,d]=tokens(lines(s,1)[0],5).map((x,i)=>num(x,0,[23,59,23,59,9][i]));let a=h*60+m,b=H*60+M;if(a>b)throw Error("Mốc cuối không được sớm hơn mốc đầu.");return[a,b,d];},
 trace(d){let[dau,cuoi,D]=d,tong=0,prev=-1,n=cuoi-dau+1,F=[frame(3,"Đổi mốc thành phút","Từ phút "+dau+" đến "+cuoi+".",{dau,cuoi,d:D},clock(d,-1,tong)),frame(4,"Khởi tạo","Chưa xét mốc nào.",{dau,cuoi,tong,d:D},clock(d,-1,tong))];for(let i=0;i<n;i++){let t=dau+i,phut=t%60,chuc=Math.floor(phut/10),donvi=phut%10,hit=(chuc===D?1:0)+(donvi===D?1:0);tong+=hit;if(show(i,n)){let skip=i-prev-1;F.push(frame(donvi===D?10:chuc===D?8:9,"Xét "+String(Math.floor(t/60)).padStart(2,"0")+":"+String(phut).padStart(2,"0"),(skip?"Đã xét "+skip+" phút giữa. ":"")+"Phần phút có "+hit+" chữ số trùng.",{i,t,phut,chuc,donvi,tong,d:D},clock(d,t,tong,skip)));prev=i;}}let output=String(tong);F.push(frame(11,"In tổng số lần",output,{dau,cuoi,d:D,tong,output},clock(d,cuoi,tong,0,true)));return{output,frames:F};},
 quiz:[quiz("01:01 tìm chữ số 1, phần phút có mấy chữ số trùng?",1,"01 chỉ có một số 1."),quiz("00:00 tìm chữ số 0, đếm mấy lần?",2,"Cả hai chữ số phút đều 0."),quiz("Chỉ xét phút hay cả giờ?","PHUT","Đề chỉ xét hai chữ số phần phút.")],
 mistake:{wrong:"Đếm cả chữ số giờ.",why:"Giờ không thuộc phần phút.",input:"1 1 1 1 1",wrongOutput:"2"},
 challenge:test("8 59 9 1 0","3","59 không, 00 có hai, 01 có một."),
 tests:[test("1 1 1 1 1","1","Ví dụ 1."),test("0 0 0 10 0","12","Ví dụ 2."),test("0 0 0 0 0","2","Hai số 0."),test("0 0 0 0 1","0","Không trùng."),test("1 11 1 11 1","2","Hai số 1."),test("1 9 1 9 0","1","Số 0 đứng đầu phần phút."),test("8 59 9 1 0","3","Qua giờ."),test("0 0 0 59 0","16","10 số 0 ở hàng chục và 6 ở hàng đơn vị."),test("0 0 23 59 0","384","24×16."),test("0 0 23 59 9","144","Mỗi giờ có 6 lần xuất hiện số 9.")]
};
const lessons={XK099,TG159};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
