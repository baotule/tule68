/* GIẢI MÃ ĐỀ THI Bảng A · Trang 47. Bốn mô hình SVG gốc, trạng thái từ lời giải. */
(function(root){
"use strict";
const P={ink:"#173b54",muted:"#47677b",blue:"#295baf",teal:"#126f63",amber:"#9e6315",red:"#ac3f4c",violet:"#684d9d"};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&apos;"})[c]);
const r=(x,y,w,h,fill,stroke="none",rx=12)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;
const t=(x,y,s,size=16,fill=P.ink,anchor="start",weight=700)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}">${esc(s)}</text>`;
const line=(x,y,x2,y2,c,w=2,dash="")=>`<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${dash?' stroke-dasharray="'+dash+'"':""}/>`;
const mark=(d,color,w=2.5)=>`<path d="${d}" class="cross-highlight" data-draw="true" pathLength="1" fill="none" stroke="${color}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars:{...vars},svg});
const test=(input,output,why)=>({input,output,why});
const shell=(head,sub,acc)=>r(1,1,638,318,"#eef5fa","#bed8e7",24)+r(23,18,7,35,acc,"none",4)+t(44,36,head,19,acc)+t(44,54,sub,12,P.muted);
const chip=(x,y,w,caption,value,acc)=>r(x,y,w,52,"#ffffff","#bfd8e4",11)+t(x+11,y+17,caption,12,P.muted)+t(x+11,y+40,value,String(value).length>11?15:String(value).length>8?18:23,acc);
const bottom=(s,acc=P.teal)=>r(24,276,592,29,"#ffffff","#c3dce7",9)+t(320,295,s,12,acc,"middle");
function rows(raw){if(typeof raw!=="string")throw Error("Cần văn bản.");return raw.replace(/\r\n/g,"\n").replace(/\r/g,"\n").replace(/\n$/,"").split("\n")}
function nums(row,n){const x=row.trim().split(/[ \t]+/);if(x.length!==n||x.some(s=>!/^\d+$/.test(s)))throw Error("Sai số nguyên trên dòng.");return x.map(Number)}
function valid(n,l,h){if(!Number.isSafeInteger(n)||n<l||n>h)throw Error("Số ngoài giới hạn.");return n}
const choose=(i,n)=>n<=80||i<=8||i>n-8||i%Math.ceil(n/65)===0;
const excerpt=a=>a.length<=12?a.join(", "):a.slice(0,6).join(", ")+" … "+a.slice(-3).join(", ")+" ("+a.length+" phần tử)";
function one(raw,n){const a=rows(raw);if(a.length!==1)throw Error("Cần một dòng.");return nums(a[0],n)}
function multipleParse(raw){const [N,K]=one(raw,2);valid(N,1,1000000);valid(K,1,100000);return{N,K}}
function multipleScene(v,final=false){
 let a=shell("KIỆN VỞ · HAI BỘI KẸP SÁT","Trục số theo số quyển vở, chia kiện K quyển",P.teal);
 a+=chip(24,66,190,"BỘI DƯỚI",v.lo??"—",P.blue)+chip(225,66,190,"BỘI TRÊN",v.hi??"—",P.violet)+chip(426,66,190,"KHOẢNG GẦN NHẤT",v.d??"—",P.teal);
 a+=r(24,126,592,142,"#fff","#c4dce7",15)+line(63,205,577,205,P.muted,3);
 if(v.lo!==undefined&&v.hi!==undefined){const x=v.hi===v.lo?320:76+(v.N-v.lo)*488/(v.hi-v.lo);if(v.hi===v.lo){a+=line(320,181,320,225,P.teal,3)+t(320,165,v.N,18,P.teal,"middle")+t(320,245,"N = cả hai bội",14,P.teal,"middle")}else{a+=line(76,187,76,222,P.blue,3)+line(564,187,564,222,P.violet,3)+t(76,240,v.lo,13,P.blue,"middle")+t(564,240,v.hi,13,P.violet,"middle")+line(x,187,x,213,P.teal,3)+t(x,177,v.N,14,P.teal,"middle")+t(320,149,"Bớt "+(v.N-v.lo)+" · Thêm "+(v.hi-v.N),15,P.ink,"middle");if(v.d!==undefined){if(v.N-v.lo===v.d)a+=mark(`M76 215 H${x}`,P.teal);if(v.hi-v.N===v.d)a+=mark(`M${x} 215 H564`,P.teal)}}}
 else a+=t(320,170,"N="+v.N+" · K="+v.K,16,P.ink,"middle");
 return a+bottom(final?"In "+v.output+".":"Bội của K có thể bằng 0; nếu N là bội thì cả hai trùng.",P.teal)
}
const SH111={
 metric:{key:"d",label:"Khoảng cách nhỏ nhất"},hook:"Lấy hai bội kẹp sát N bằng phép chia dư, rồi chọn khoảng cách ngắn hơn.",
 concept:[{title:"Phần dư",text:"N%K là số quyển chưa đủ kiện sau khi chia. Trừ phần dư được bội dưới (có thể là 0)."},{"title":"Bội trên","text":"Nếu dư 0, N đã là bội, trên và dưới đều bằng N. Nếu không, thêm K−r để tới bội kế."},{title:"Khoảng cách",text:"Hai khoảng cách là N−lo và hi−N. Chọn số nhỏ hơn; nếu bằng nhau thì khoảng cách vẫn xác định."}],
 strategy:[{title:"Đọc",text:"Đọc N,K rồi tính r=N%K.",formula:"r=N%K"},{title:"Hai bội",text:"Tính lo=N−r và hi theo r.",formula:"lo=N-r; hi=N nếu r==0, còn lại N+K-r"},{title:"Khoảng cách",text:"Tính min hai hiệu không âm và in.",formula:"d=min(N-lo,hi-N); print(lo,hi,d)"}],
 python:"N, K = map(int, input().split())\nr = N%K\nlo = N-r\nif r == 0:\n    hi = N\nelse:\n    hi = N+K-r\nd = min(N-lo, hi-N)\nprint(lo, hi, d)",
 parse:multipleParse,
 trace({N,K}){multipleParse(N+" "+K);const v={N,K},frames=[];const add=(ln,tt,d,f=false)=>frames.push(frame(ln,tt,d,v,multipleScene(v,f)));add(1,"Đọc dữ liệu","N="+N+", K="+K+".");v.r=N%K;add(2,"Tính phần dư","r="+v.r+".");v.lo=N-v.r;add(3,"Bội dưới","lo="+v.lo+".");v.hi=v.r===0?N:N+K-v.r;add(v.r===0?5:7,"Bội trên","hi="+v.hi+".");v.d=Math.min(N-v.lo,v.hi-N);add(8,"Gần nhất","d="+v.d+".");const output=[v.lo,v.hi,v.d].join(" ");v.output=output;add(9,"In kết quả",output,true);return{output,frames}},
 quiz:[{prompt:"25%6 bằng bao nhiêu?",answer:"1",why:"25=4×6+1."},{prompt:"Hai bội kẹp sát 25?",answer:"24 30",why:"Trừ 1 hoặc thêm 5."},{prompt:"Kết quả?",answer:"24 30 1",why:"Khoảng cách 1 nhỏ hơn 5."}],
 mistake:{wrong:"hi=lo+K",why:"Sai khi N chia hết K vì hi phải bằng N.",input:"24 6",wrongOutput:"24 30 0"},
 challenge:{input:"3 10",output:"0 10 3",why:"Bội dưới là 0, bội trên 10."},
 tests:[test("25 6","24 30 1","Ví dụ 1"),test("28 6","24 30 2","Ví dụ 2"),test("24 6","24 24 0","Chia hết"),test("3 10","0 10 3","Bội dưới 0"),test("7 10","0 10 3","Gần bội trên"),test("5 10","0 10 5","Hai khoảng bằng"),test("1 1","1 1 0","Biên nhỏ"),test("1 100000","0 100000 1","K lớn"),test("1000000 100000","1000000 1000000 0","Biên lớn"),test("1000000 99999","999990 1099989 10","Bội trên vượt N tối đa")]
};
function digitParse(raw){const [N]=one(raw,1);return{N:valid(N,1,1000000)}}
function parityScene(v,final=false){
 let a=shell("THẺ MẬT MÃ · CHẴN LẺ","Đọc chữ số từ trái sang phải: chẵn C, lẻ L",P.violet);
 a+=chip(24,66,190,"SỐ GỐC",v.N,P.blue)+chip(225,66,190,"ĐÃ MÃ HÓA",v.xet??"—",P.teal)+chip(426,66,190,"MÃ TẠM",v.ma??"—",P.violet);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 const ds=String(v.N),k=ds.length,w=54,g=8,x=320-k*(w+g)/2;
 for(let i=0;i<k;i++){let xx=x+i*(w+g),done=i<(v.xet??0),d=Number(ds[i]);a+=r(xx,145,w,43,"#e9f0fa",P.blue,8)+t(xx+w/2,174,d,21,P.blue,"middle")+r(xx,207,w,43,done?(d%2?"#e9dcf2":"#d2ecdf"):"#f0f4f7",done?P.teal:"#b9cdd9",8)+t(xx+w/2,236,done?v.ma[i]:"·",21,done?P.violet:P.muted,"middle");if(done&&i===v.xet-1)a+=mark(`M${xx+w/2} 191 v12 l-4 -4 M${xx+w/2} 203 l4 -4`,P.teal,2)}
 return a+bottom(final?"In "+v.output+".":"0 là chữ số chẵn; không đảo thứ tự.",P.violet)
}
const CS046={
 metric:{key:"xet",label:"Số chữ số đã mã hóa"},hook:"Đọc từng chữ số; đổi C nếu chẵn, L nếu lẻ, giữ nguyên thứ tự.",
 concept:[{title:"Xâu ký tự",text:"Đổi N thành xâu để đọc từ trái sang phải."},{title:"Kiểm tra chẵn lẻ",text:"Chuyển ký tự thành số rồi chia dư 2. Dư 0 là chẵn, gồm cả chữ số 0."},{title:"Ghép đúng vị trí",text:"Mỗi chữ số sinh đúng một ký tự. Nối theo thứ tự đọc."}],
 strategy:[{title:"Đọc",text:"Đọc số N thành xâu và tạo mã rỗng.",formula:"s=str(int(input())); ma=''"},{title:"Duyệt",text:"Từng ký tự c, đổi thành số để kiểm tra %2.",formula:"for c in s: if int(c)%2==0: ma+='C'"},{title:"Ghép và in",text:"Nếu không chẵn thì nối L, cuối cùng in.",formula:"else: ma+='L'; print(ma)"}],
 python:"s = str(int(input()))\nma = ''\nfor c in s:\n    if int(c)%2 == 0:\n        ma += 'C'\n    else:\n        ma += 'L'\nprint(ma)",
 parse:digitParse,
 trace({N}){digitParse(String(N));const v={N,s:String(N)},frames=[];const add=(ln,tt,d,f=false)=>frames.push(frame(ln,tt,d,v,parityScene(v,f)));add(1,"Đọc xâu","s="+v.s+".");v.ma="";v.xet=0;add(2,"Mã rỗng","Chưa ghép ký tự.");for(const c of v.s){v.c=c;const even=Number(c)%2===0;v.ma+=even?"C":"L";v.xet++;add(even?5:7,"Đổi chữ số "+c,c+(even?" chẵn → C":" lẻ → L")+".");}const output=v.ma;v.output=output;add(8,"In kết quả",output,true);return{output,frames}},
 quiz:[{prompt:"2 đổi thành ký tự nào?",answer:"C",why:"2 chẵn."},{prompt:"7 đổi thành gì?",answer:"L",why:"7 lẻ."},{prompt:"247 mã hóa?",answer:"CCL",why:"Đọc theo thứ tự 2,4,7."}],
 mistake:{wrong:"if c in '2468'",why:"Quên chữ số 0 cũng chẵn.",input:"1058",wrongOutput:"LLLC"},
 challenge:{input:"1000000",output:"LCCCCCC",why:"Một chữ số 1 và sáu chữ số 0."},
 tests:[test("247","CCL","Ví dụ 1"),test("1058","LCLC","Ví dụ 2"),test("1","L","Một chữ số lẻ"),test("2","C","Một chữ số chẵn"),test("10","LC","Có 0"),test("24680","CCCCC","Toàn chẵn"),test("13579","LLLLL","Toàn lẻ"),test("123456","LCLCLC","Xen kẽ"),test("999999","LLLLLL","Các chữ số lớn"),test("1000000","LCCCCCC","Biên lớn")]
};
function sequenceParse(raw){const [N]=one(raw,1);return{N:valid(N,1,100000)}}
function sequenceScene(v,final=false){
 let a=shell("ĐIỂM ĐỌC SÁCH · DÃY SỐ","Mỗi ngày k nhận k×(k+1)+1 điểm",P.violet);
 a+=chip(24,66,190,"SỐ NGÀY",v.N,P.blue)+chip(225,66,190,"ĐIỂM NGÀY CUỐI",v.so_hang??"—",P.violet)+chip(426,66,190,"TỔNG ĐIỂM",v.tong??"—",P.teal);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 const N=v.N,ks=N<=5?Array.from({length:N},(_,i)=>i+1):[1,2,3,0,N];const w=108,x=320-ks.length*w/2;
 ks.forEach((k,i)=>{const xx=x+i*w;if(k===0){a+=t(xx+52,199,"…",22,P.muted,"middle");return}const n=k*(k+1)+1;a+=r(xx+3,146,w-6,103,k===N?"#e1f1e5":"#e7eef8",k===N?P.teal:P.blue,10)+t(xx+54,167,"NGÀY "+k,11,P.muted,"middle");let cols=Math.min(5,k+1),rr=Math.min(3,k);for(let h=0;h<rr;h++)for(let c=0;c<cols;c++)a+=r(xx+54-cols*8+c*16,181+h*12,11,8,"#a5c7e5","none",2);a+=t(xx+54,237,n,String(n).length>9?10:13,k===N?P.teal:P.blue,"middle");});
 return a+bottom(final?"In "+v.output+".":"Ô vuông minh họa tích k×(k+1); nhãn là số hạng đầy đủ.",P.violet)
}
const DS083={
 metric:{key:"tong",label:"Tổng N số hạng"},hook:"Tính số hạng cuối trực tiếp, dùng tổng rút gọn tránh vòng lặp lớn.",
 concept:[{title:"Số hạng thứ k",text:"a_k=k×(k+1)+1. Ví dụ a_3=3×4+1=13."},{title:"Tổng tích",text:"Đặt F(k)=k(k+1)(k+2)//3. Khi lấy F(k)−F(k−1), ta được k(k+1). Tích ba số nguyên liên tiếp chia hết cho 3."},{title:"Rút gọn",text:"Cộng các hiệu từ k=1 đến N, mọi F ở giữa triệt tiêu, còn F(N)−F(0)=F(N). Thêm N vì mỗi số hạng có +1."}],
 strategy:[{title:"Đọc",text:"Đọc N, số ngày.",formula:"N=int(input())"},{title:"Số hạng",text:"Tính trực tiếp số hạng ngày N.",formula:"so_hang=N*N+N+1"},{title:"Tổng",text:"Dùng công thức triệt tiêu, chia nguyên chính xác rồi thêm N.",formula:"tong=N*(N+1)*(N+2)//3+N"}],
 python:"N = int(input())\nso_hang = N*N+N+1\ntong = N*(N+1)*(N+2)//3+N\nprint(so_hang, tong)",
 parse:sequenceParse,
 trace({N}){sequenceParse(String(N));const v={N},frames=[];const add=(ln,tt,d,f=false)=>frames.push(frame(ln,tt,d,v,sequenceScene(v,f)));add(1,"Đọc số ngày","N="+N+".");v.so_hang=N*N+N+1;add(2,"Tính số hạng","a_N="+v.so_hang+".");v.tong=Math.floor(N*(N+1)*(N+2)/3)+N;add(3,"Tổng rút gọn","F(N)+N="+v.tong+".");const output=v.so_hang+" "+v.tong;v.output=output;add(4,"In kết quả",output,true);return{output,frames}},
 quiz:[{prompt:"Với N=3, số hạng thứ 3?",answer:"13",why:"3×4+1."},{prompt:"F(3)=3×4×5//3 là bao nhiêu?",answer:"20",why:"60//3=20."},{prompt:"Tổng 3 số hạng?",answer:"23",why:"F(3)+3=23."}],
 mistake:{wrong:"tong=N*(N+1)*(N+2)//3",why:"Quên +1 trong mỗi số hạng, thiếu N.",input:"3",wrongOutput:"13 20"},
 challenge:{input:"10",output:"111 450",why:"10×11+1=111, F(10)+10=450."},
 tests:[test("3","13 23","Ví dụ 1"),test("5","31 75","Ví dụ 2"),test("1","3 3","Biên nhỏ"),test("2","7 10","Hai số hạng"),test("4","21 44","Bốn số hạng"),test("6","43 118","Sáu số hạng"),test("10","111 450","Mười số hạng"),test("100","10101 343500","N=100"),test("1000","1001001 334335000","N=1000"),test("100000","10000100001 333343333500000","Biên lớn")]
};
function cycleParse(raw){const [N,K,R]=one(raw,3);valid(N,1,1000000);valid(K,2,10000);valid(R,0,K-1);return{N,K,R}}
function cycleScene(v,final=false){
 let a=shell("ĐIỂM DANH · CHU KỲ K","Chỉ số dương từ 1 đến N có phần dư đúng R",P.teal);
 a+=chip(24,66,190,"CHU KỲ",v.K,P.blue)+chip(225,66,190,"PHẦN DƯ",v.R,P.violet)+chip(426,66,190,"SỐ BẠN",v.dem??"—",P.teal);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 const first=v.R===0?v.K:v.R,selected=[];let count=first>v.N?0:Math.floor((v.N-first)/v.K)+1;for(let j=0;j<Math.min(5,count);j++)selected.push(first+j*v.K);if(count>5){selected[4]="…";selected.push(first+(count-1)*v.K)}const w=90,x=320-selected.length*w/2;
 if(selected.length){selected.forEach((n,i)=>{const xx=x+i*w;a+=r(xx+4,161,w-8,63,"#def1e6",P.teal,9)+t(xx+w/2,200,n,14,P.teal,"middle");if(i&&n!=="…"&&selected[i-1]!=="…")a+=t(xx+1,154,"+K",10,P.muted,"middle")});a+=t(320,247,"N = "+v.N+" · Các số được gọi (đại diện khi dài)",12,P.muted,"middle")}
 else a+=t(320,205,"Số đầu "+first+" đã vượt N="+v.N+".",16,P.ink,"middle");
 return a+bottom(final?"In "+v.output+".":"Khi R=0, không đếm số 0 vì đề chỉ xét số dương.",P.teal);
}
const CK054={
 metric:{key:"dem",label:"Số vị trí đồng dư"},hook:"Tìm vị trí dương đầu tiên rồi đếm những bước nhảy K.",
 concept:[{title:"R=0",text:"Các vị trí thỏa là K,2K,…; không có 0 vì chỉ xét số dương."},{title:"R>0",text:"Vị trí dương đầu là R. Nếu N<R thì không có vị trí nào."},{title:"Khoảng cách K",text:"Sau R, mỗi lần cộng K cho thêm một vị trí. Số bước đầy là (N−R)//K, cộng một vị trí đầu."}],
 strategy:[{title:"Đọc",text:"Đọc N,K,R.",formula:"N,K,R=map(int,input().split())"},{title:"R bằng 0",text:"Đếm bội dương của K.",formula:"dem=N//K"},{title:"R dương",text:"Nếu N<R thì 0, còn lại đếm bước và vị trí đầu.",formula:"dem=(N-R)//K+1 nếu N>=R; khác thì 0"}],
 python:"N, K, R = map(int, input().split())\nif R == 0:\n    dem = N//K\nelif N < R:\n    dem = 0\nelse:\n    dem = (N-R)//K+1\nprint(dem)",
 parse:cycleParse,
 trace({N,K,R}){cycleParse(N+" "+K+" "+R);const v={N,K,R},frames=[];const add=(ln,tt,d,f=false)=>frames.push(frame(ln,tt,d,v,cycleScene(v,f)));add(1,"Đọc dữ liệu","N="+N+", K="+K+", R="+R+".");add(2,"Xét R","R="+R+".");if(R===0){v.dem=Math.floor(N/K);add(3,"Đếm bội dương","dem="+v.dem+".")}else{add(4,"So sánh N và R",N<R?"Không có vị trí đầu.":"Vị trí đầu nằm trong đoạn.");v.dem=N<R?0:Math.floor((N-R)/K)+1;add(N<R?5:7,"Đếm vị trí","dem="+v.dem+".")}const output=String(v.dem);v.output=output;add(8,"In kết quả",output,true);return{output,frames}},
 quiz:[{prompt:"Ví dụ 1 số dương đầu tiên?",answer:"1",why:"R=1."},{prompt:"Sau 1, nhảy bao nhiêu?",answer:"3",why:"K=3."},{prompt:"Có mấy vị trí?",answer:"4",why:"1,4,7,10."}],
 mistake:{wrong:"dem=(N-R)//K+1 với mọi R",why:"R=0 sẽ đếm thêm số 0 không hợp lệ.",input:"10 3 0",wrongOutput:"4"},
 challenge:{input:"4 10 7",output:"0",why:"Vị trí đầu 7 vượt 4."},
 tests:[test("10 3 1","4","Ví dụ 1"),test("10 3 0","3","Ví dụ 2"),test("4 10 7","0","N<R"),test("7 10 7","1","N=R"),test("1 2 0","0","Không có bội"),test("1 2 1","1","Biên nhỏ"),test("8 3 2","3","Dư dương"),test("9 3 0","3","Chia hết"),test("1000000 2 0","500000","Biên lớn"),test("1000000 10000 9999","100","Chu kỳ lớn")]
};
const lessons={SH111,CS046,DS083,CK054};if(typeof module!=="undefined"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS||(root.GMDT_LESSONS={}),lessons);
})(typeof window!=="undefined"?window:globalThis);
