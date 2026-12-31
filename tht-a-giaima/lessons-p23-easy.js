/* Trang 23: SH083 CS069 DS120 CK044. */
(function(root){
"use strict";
const P={ink:"#173b54",muted:"#46697d",blue:"#2d66bb",teal:"#14796a",gold:"#a76725",red:"#a84151",purple:"#77529d"};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"})[c]);
const t=(x,y,v,size=16,c=P.ink,anchor="start",weight=700)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${c}" text-anchor="${anchor}" font-weight="${weight}">${esc(v)}</text>`;
const r=(x,y,w,h,fill,stroke="none",rx=10)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/>`;
const l=(x1,y1,x2,y2,c,width=2,dash="")=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${width}" stroke-linecap="round" ${dash?'stroke-dasharray="'+dash+'"':""}/>`;
const mark=(d,c,width=2.5)=>`<path d="${d}" class="cross-highlight" data-draw="true" pathLength="1" fill="none" stroke="${c}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
const f=(line,title,detail,vars,svg)=>({line,title,detail,vars:{...vars},svg});
const test=(input,output,why)=>({input,output,why});
const shell=(title,sub,c)=>r(1,1,638,318,"#edf6fa","#bdd5e5",24)+r(24,18,7,30,c,"none",4)+t(44,39,title,19,c)+t(44,57,sub,12,P.muted);
const chip=(x,y,w,title,value,c)=>r(x,y,w,47,"#fff","#c5dce8",11)+t(x+10,y+15,title,11,P.muted)+t(x+10,y+36,value,String(value).length>12?15:String(value).length>9?17:21,c);
const footer=(v,c=P.teal)=>r(24,277,592,28,"#fff","#c7dce6",9)+t(320,295,v,12,c,"middle");
function range(x,min,max,label){if(!Number.isSafeInteger(x)||x<min||x>max)throw Error(label+" phải từ "+min+" đến "+max+".");return x;}
function int(s,min,max,label){if(!/^\d+$/.test(s))throw Error(label+" phải là số nguyên.");return range(Number(s),min,max,label);}
function stripTerm(raw){if(typeof raw!=="string")throw Error("Dữ liệu phải là văn bản.");return raw.endsWith("\r\n")?raw.slice(0,-2):raw.endsWith("\n")||raw.endsWith("\r")?raw.slice(0,-1):raw;}
function lines(raw,n){const a=stripTerm(raw).split(/\r\n?|\n/);if(a.length!==n)throw Error("Cần đúng "+n+" dòng dữ liệu.");return a;}
function tokens(s,n){const a=s.trim().split(/\s+/);if(a.length!==n)throw Error("Cần đúng "+n+" số.");return a;}
function rows(raw){return stripTerm(raw).split(/\r\n?|\n/);}
function divisors(n,d=null,k=null,chan=null,le=null,skip=0){let q=shell("ƯỚC SỐ · HAI GIỎ","Ghép cặp d × k = N; mỗi ước chỉ cộng một lần.",P.teal)+chip(24,70,180,"N",n,P.blue)+chip(215,70,180,"TỔNG ƯỚC CHẴN",chan===null?"—":chan,P.teal)+chip(406,70,210,"TỔNG ƯỚC LẺ",le===null?"—":le,P.gold)+r(24,128,592,137,"#fff","#c7dce5",14);
 q+=r(40,166,175,76,"#d6ede7",P.teal,9)+t(127,188,"GIỎ CHẴN",13,P.teal,"middle")+t(127,219,chan===null?"—":chan,24,P.ink,"middle")+r(425,166,175,76,"#f5e5b8",P.gold,9)+t(512,188,"GIỎ LẺ",13,P.gold,"middle")+t(512,219,le===null?"—":le,24,P.ink,"middle");
 q+=t(320,149,d===null?"Chưa thử":"Thử d = "+d,13,P.muted,"middle");
 if(k!==null){q+=t(320,178,d+" × "+k,17,P.ink,"middle");const a=[d,...(k===d?[]:[k])];a.forEach((v,j)=>{let y=198+j*29,x=v%2?425:215;q+=r(278,y-15,84,24,"#e7f0f8","#c7dce5",7)+t(320,y+2,v,13,P.ink,"middle")+mark("M "+(v%2?362:278)+" "+(y-3)+" H "+x,v%2?P.gold:P.teal,2);});}else if(d!==null)q+=t(320,203,"Không chia hết",13,P.red,"middle");
 return q+footer(skip?"Gộp "+skip+" lần thử giữa; hai tổng vẫn đúng.":k!==null&&k===d?"Hai ước trùng nhau: chỉ cộng một lần.":"Duyệt tới d² ≤ N; đường nối là nhóm của ước.",P.teal);
}
const SH083={
 metric:{key:"tong_chan",label:"Tổng ước chẵn"},hook:"Tìm ước theo cặp, rồi chia vào giỏ chẵn hoặc lẻ. Ước giữa của số chính phương chỉ tính một lần.",
 concept:[{title:"Hai ước đi đôi",text:"Nếu N chia hết cho d thì k=N//d cũng là ước; d×k=N."},{title:"Chỉ thử đến căn",text:"Ít nhất một ước trong cặp không vượt căn N; duyệt khi d²≤N."},{title:"Chẵn và lẻ",text:"Ước chia hết cho 2 thuộc tổng chẵn; còn lại thuộc tổng lẻ. d=k chỉ cộng một lần."}],
 strategy:[{title:"Khởi tạo",formula:"tong_chan = tong_le = 0",text:"Hai tổng rỗng, bắt đầu d=1."},{title:"Tìm cặp ước",formula:"if n % d == 0: k = n // d",text:"Xét d và nếu k khác d thì xét k."},{title:"Cộng vào nhóm",formula:"if x % 2 == 0: ...",text:"Cộng giá trị ước, không đếm số ước; cuối cùng in hai tổng."}],
 python:"n = int(input())\ntong_chan = tong_le = 0\nd = 1\nwhile d * d <= n:\n    if n % d == 0:\n        k = n // d\n        if d % 2 == 0:\n            tong_chan += d\n        else:\n            tong_le += d\n        if k != d:\n            if k % 2 == 0:\n                tong_chan += k\n            else:\n                tong_le += k\n    d += 1\nprint(tong_chan, tong_le)",
 parse(raw){return int(tokens(lines(raw,1)[0],1)[0],2,1000000,"N");},
 trace(n){let tong_chan=0,tong_le=0,d=1,k=null,prev=0,F=[f(1,"Đọc N","Tìm các ước của "+n+".",{n},divisors(n)),f(3,"Khởi tạo","Hai giỏ chưa có ước.",{n,d,tong_chan,tong_le},divisors(n,null,null,0,0))];while(d*d<=n){let hit=n%d===0,kk=hit?n/d:null;if(hit){k=kk;if(d%2===0)tong_chan+=d;else tong_le+=d;if(k!==d){if(k%2===0)tong_chan+=k;else tong_le+=k;}}
 if(d<=4||(d+3)*(d+3)>n||hit&&F.length<17){let skip=d-prev-1;F.push(f(hit?(k===d?d%2===0?8:10:k%2===0?13:15):5,"Thử ước "+d,(skip?"Gộp "+skip+" lần thử giữa. ":"")+(hit?"Cặp "+d+" và "+k+(k===d?", chỉ cộng một lần.":"."):"Không chia hết."),{n,d,...(k===null?{}:{k}),tong_chan,tong_le},divisors(n,d,kk,tong_chan,tong_le,skip)));prev=d;}d++;}const output=tong_chan+" "+tong_le;F.push(f(17,"In hai tổng",output,{n,d,...(k===null?{}:{k}),tong_chan,tong_le,output},divisors(n,null,null,tong_chan,tong_le)));return {output,frames:F};},
 quiz:[{prompt:"Ước đôi với 2 của N=12?",answer:"6",why:"12//2=6."},{prompt:"Tổng các ước chẵn ví dụ 1?",answer:"24",why:"2+4+6+12=24."},{prompt:"Tổng các ước lẻ?",answer:"4",why:"1+3=4."}],
 mistake:{wrong:"Luôn cộng cả d và k, dù d=k.",why:"Ước căn của chính phương chỉ xuất hiện một lần.",input:"4",wrongOutput:"8 1"},
 challenge:test("36","78 13","Các ước chẵn 2,4,6,12,18,36; lẻ 1,3,9."),
 tests:[test("12","24 4","Ví dụ 1."),test("18","26 13","Ví dụ 2."),test("2","2 1","Số nhỏ."),test("3","0 4","Nguyên tố lẻ."),test("4","6 1","Chính phương."),test("9","0 13","Chính phương lẻ."),test("8","14 1","Lũy thừa 2."),test("10","12 6","Hai nhóm."),test("16","30 1","Chính phương chẵn."),test("1000000","2460906 19531","Biên lớn.")]
};
function train(s,i=null,dau=null,tong=null,ok=null){let q=shell("ĐẦU TÀU · TỔNG CÁC TOA","Đầu tàu phải lớn hơn hẳn tổng phía sau.",P.purple)+chip(24,70,180,"CHỮ SỐ ĐẦU",dau===null?"—":dau,P.blue)+chip(215,70,180,"TỔNG PHÍA SAU",tong===null?"—":tong,P.gold)+chip(406,70,210,"KẾT QUẢ",ok===null?"—":ok?"YES":"NO",P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 let step=Math.min(83,540/s.length),x0=320-(s.length-1)*step/2;for(let j=0;j<s.length;j++){let x=x0+j*step;q+=r(x-step*.42,163,step*.84,45,j===0?"#b8dce9":i!==null&&j<=i?"#f5dbad":"#e7f0f7",j===i?P.purple:"#bad4e1",8)+t(x,194,s[j],25,P.ink,"middle")+'<circle cx="'+(x-step*.24)+'" cy="214" r="5" fill="#46697d"/><circle cx="'+(x+step*.24)+'" cy="214" r="5" fill="#46697d"/>';if(j)q+=l(x-step*.58,191,x-step*.42,191,P.muted,2);}
 if(ok!==null)q+=t(320,246,dau+(dau>tong?" > ":dau===tong?" = ":" < ")+tong,20,ok?P.teal:P.red,"middle");
 return q+footer(ok===null?"Đầu tàu không được cộng vào tổng các toa.":ok?"YES · đầu lớn hơn tổng phía sau.":"NO · đầu không lớn hơn hẳn.",P.purple);
}
const CS069={
 metric:{key:"tong_sau",label:"Tổng chữ số phía sau"},strictOutput:true,hook:"Giữ chữ số đầu riêng. Cộng tất cả chữ phía sau rồi so sánh bằng dấu >.",
 concept:[{title:"Đầu số",text:"Đổi N thành xâu để lấy s[0], chữ số ngoài cùng bên trái."},{title:"Tổng phần sau",text:"Chỉ cộng các chữ số ở chỉ số 1 đến hết."},{title:"Lớn hơn chặt",text:"Dấu >, không phải >=; bằng nhau vẫn NO."}],
 strategy:[{title:"Đọc và tách đầu",formula:"dau = int(s[0])",text:"Đổi chữ đầu thành số."},{title:"Cộng các chữ còn lại",formula:"tong_sau += int(s[i])",text:"Duyệt i từ 1 tới len(s)−1."},{title:"Kiểm và in",formula:"if dau > tong_sau",text:"Nếu đúng YES, còn lại NO."}],
 python:"n = int(input())\ns = str(n)\ndau = int(s[0])\ntong_sau = 0\nfor i in range(1, len(s)):\n    tong_sau += int(s[i])\nif dau > tong_sau:\n    ket_qua = 'YES'\nelse:\n    ket_qua = 'NO'\nprint(ket_qua)",
 parse(raw){return int(tokens(lines(raw,1)[0],1)[0],10,1000000,"N");},
 trace(n){let s=String(n),dau=Number(s[0]),tong_sau=0,F=[f(2,"Đọc chữ số","N gồm "+s.length+" chữ số.",{n,s},train(s)),f(4,"Tách chữ đầu","Đầu "+dau+", tổng sau 0.",{n,s,dau,tong_sau},train(s,null,dau,tong_sau))];for(let i=1;i<s.length;i++){tong_sau+=Number(s[i]);F.push(f(6,"Cộng toa "+i,"Cộng "+s[i]+", tổng "+tong_sau+".",{n,s,dau,i,tong_sau},train(s,i,dau,tong_sau)));}const ok=dau>tong_sau,ket_qua=ok?"YES":"NO",v={n,s,dau,i:s.length-1,tong_sau,ket_qua};F.push(f(ok?8:10,"So sánh",ket_qua,v,train(s,s.length-1,dau,tong_sau,ok)),f(11,"In kết quả",ket_qua,{...v,output:ket_qua},train(s,s.length-1,dau,tong_sau,ok)));return {output:ket_qua,frames:F};},
 quiz:[{prompt:"Chữ số đầu ví dụ 1?",answer:"8",why:"Chữ đầu của 8231."},{prompt:"Tổng 2+3+1?",answer:"6",why:"Tổng phía sau."},{prompt:"Kết quả ví dụ 1?",answer:"YES",why:"8>6."}],
 mistake:{wrong:"Dùng >= thay vì >.",why:"Bằng nhau không phải đầu nặng.",input:"642",wrongOutput:"YES"},
 challenge:test("7007","NO","7 bằng 7."),
 tests:[test("8231","YES","Ví dụ 1."),test("642","NO","Ví dụ 2."),test("10","YES","1>0."),test("11","NO","Bằng nhau."),test("12","NO","1<2."),test("90","YES","9>0."),test("9000","YES","9>0."),test("999","NO","9<18."),test("1000000","YES","Biên lớn."),test("12345","NO","1<14.")]
};
function blocksScene(data,i=null,ss=null,b=null,mx=null,mn=null,skip=0){const [n,k,a]=data;let q=shell("DÃY MƯA · KHỐI LIÊN TIẾP","Mỗi khối K ngày; khối cuối có thể ngắn hơn.",P.blue)+chip(24,70,180,"SỐ KHỐI ĐÃ TÍNH",b===null?"—":b,P.blue)+chip(215,70,180,"TỔNG LỚN NHẤT",mx===null?"—":mx,P.gold)+chip(406,70,210,"TỔNG NHỎ NHẤT",mn===null?"—":mn,P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 const beg=i??0,end=Math.min(n,beg+k),len=end-beg,ix=len<=9?Array.from({length:len},(_,j)=>beg+j):[beg,beg+1,beg+2,end-2,end-1],step=Math.min(60,540/ix.length),x0=320-(ix.length-1)*step/2;
 q+=t(320,149,"Khối "+(Math.floor(beg/k)+1)+" · ngày "+(beg+1)+"–"+end+" / "+n,13,P.muted,"middle");
 ix.forEach((j,z)=>{let x=x0+z*step;q+=r(x-step*.43,163,step*.86,48,"#dceef8","#b9d4e5",7)+t(x,192,a[j],a[j]>9999?14:19,P.ink,"middle")+t(x,224,j+1,10,P.muted,"middle");if(z&&j-ix[z-1]>1)q+=t(x-step/2,155,"…",12,P.muted,"middle");});q+=t(320,251,ss===null?"Chưa cộng khối":"Tổng khối = "+ss,16,P.teal,"middle");
 return q+footer(skip?"Gộp "+skip+" khối giữa; đã tính đủ mọi phần tử.":"Khối hiện tại có "+len+" ngày · … là phần gộp.",P.blue);
}
const DS120={
 metric:{key:"blocks",label:"Số khối đã tính"},hook:"Cắt dãy thành các đoạn không chồng lên nhau; khối cuối được phép ít hơn K.",
 concept:[{title:"Mỗi khối K phần tử",text:"Chỉ số bắt đầu 0,K,2K,…; đến hết dãy."},{title:"Khối cuối ngắn",text:"Lấy a[i:i+k], Python tự dừng ở cuối dãy; không bỏ khối lẻ."},{title:"Cực trị tổng",text:"Tính tổng khối, cập nhật lớn nhất và nhỏ nhất theo từng khối."}],
 strategy:[{title:"Khởi tạo",formula:"blocks = 0; mx = 0; mn = 10000 * n",text:"Các phần tử không âm, tổng bất kỳ không vượt 10000×N."},{title:"Duyệt khối",formula:"for i in range(0, n, k)",text:"Bước nhảy K; tính sum(a[i:i+k])."},{title:"Cập nhật và in",formula:"print(blocks, mx, mn)",text:"Tăng số khối, cập nhật hai cực trị, in theo thứ tự."}],
 python:"n, k = map(int, input().split())\na = list(map(int, input().split()))\nblocks = 0\nmx = 0\nmn = 10000 * n\nfor i in range(0, n, k):\n    seg_sum = sum(a[i:i + k])\n    blocks += 1\n    mx = max(mx, seg_sum)\n    mn = min(mn, seg_sum)\nprint(blocks, mx, mn)",
 parse(raw){let z=lines(raw,2),p=tokens(z[0],2),n=int(p[0],1,50000,"N"),k=int(p[1],1,n,"K");return [n,k,tokens(z[1],n).map(s=>int(s,0,10000,"Số đo"))];},
 trace(d){let [n,k,a]=d,blocks=0,mx=0,mn=10000*n,seg_sum=0,last=0,prev=0,nb=Math.ceil(n/k),F=[f(2,"Đọc dãy","N="+n+", K="+k+".",{n,k},blocksScene(d)),f(5,"Khởi tạo","Chưa xét khối; mn là cận trên tạm thời.",{n,k,blocks,mx,mn},blocksScene(d,null,null,0))];for(let i=0;i<n;i+=k){seg_sum=0;for(let j=i;j<Math.min(n,i+k);j++)seg_sum+=a[j];blocks++;mx=Math.max(mx,seg_sum);mn=Math.min(mn,seg_sum);last=i;if(nb<=12||blocks<=4||blocks>nb-3){let skip=blocks-prev-1;F.push(f(10,"Cộng khối "+blocks,(skip?"Gộp "+skip+" khối giữa. ":"")+"Tổng khối "+seg_sum+".",{n,k,i,seg_sum,blocks,mx,mn},blocksScene(d,i,seg_sum,blocks,mx,mn,skip)));prev=blocks;}}let output=blocks+" "+mx+" "+mn;F.push(f(11,"In ba số",output,{n,k,i:last,seg_sum,blocks,mx,mn,output},blocksScene(d,last,seg_sum,blocks,mx,mn)));return {output,frames:F};},
 quiz:[{prompt:"Ví dụ 1 có bao nhiêu khối?",answer:"3",why:"7 ngày chia K=3 được 3,3,1."},{prompt:"Tổng lớn nhất?",answer:"12",why:"8+1+3=12."},{prompt:"Tổng khối cuối?",answer:"6",why:"Chỉ còn ngày cuối 6."}],
 mistake:{wrong:"Bỏ khối cuối nếu thiếu K phần tử.",why:"Khối cuối vẫn phải được tính.",input:"7 3\n4 2 5 8 1 3 6",wrongOutput:"2 12 11"},
 challenge:test("5 2\n1 2 3 4 0","3 7 0","Ba khối tổng 3,7,0."),
 tests:[test("7 3\n4 2 5 8 1 3 6","3 12 6","Ví dụ 1."),test("6 2\n5 5 3 9 7 4","3 12 10","Ví dụ 2."),test("1 1\n0","1 0 0","Một phần tử."),test("1 1\n10000","1 10000 10000","Biên số đo."),test("3 1\n0 1 2","3 2 0","Mỗi khối 1."),test("3 3\n1 2 3","1 6 6","Một khối."),test("4 3\n1 2 3 9","2 9 6","Khối cuối lớn."),test("4 2\n0 0 0 0","2 0 0","Đều 0."),test("5 2\n5 5 5 5 5","3 10 5","Khối cuối ngắn."),test("2 2\n10000 10000","1 20000 20000","Tổng lớn.")]
};
function beacon(tt,i=null,cl=null){let q=shell("HẢI ĐĂNG · CHU KỲ 6 GIÂY","Theo quy ước tín hiệu của đề.",P.gold)+chip(24,70,180,"GIÂY T",tt,P.blue)+chip(215,70,180,"VỊ TRÍ CHU KỲ",i===null?"—":i,P.gold)+chip(406,70,210,"TRẠNG THÁI",cl===null?"—":cl,P.teal)+r(24,128,592,137,"#e2eff5","#bfd5e5",14);
 const colors=["#ffffff","#ffffff","#41b284","#e67b7d","#e67b7d","#6b7883"],labels=["TRANG","TRANG","XANH","DO","DO","TAT"];for(let j=0;j<6;j++){let x=43+94*j;q+=r(x,159,84,70,j===i-1?"#d6e8f1":"#eef5f9",j===i-1?P.blue:"#bfd5e5",8)+'<circle cx="'+(x+42)+'" cy="181" r="11" fill="'+colors[j]+'" stroke="#476d84" stroke-width="1.3"/>'+t(x+42,209,labels[j],10,P.ink,"middle")+t(x+42,243,j+1,11,P.muted,"middle");if(j===i-1)q+=mark("M "+(x+8)+" 251 H "+(x+76),P.gold);}
 return q+footer(cl===null?"Đèn tắt ở giây 6, rồi lặp từ giây 1.":"In "+cl+" · trạng thái tại đúng giây T.",P.gold);
}
const CK044={
 metric:{key:"vi_tri",label:"Giây trong chu kỳ"},strictOutput:true,hook:"Đếm vị trí từ 1 tới 6. Giây chia hết cho 6 là đèn tắt.",
 concept:[{title:"Vòng sáu giây",text:"TRANG,TRANG,XANH,DO,DO,TAT rồi lặp."},{title:"Bắt đầu giây 1",text:"(T−1)%6+1 cho vị trí 1–6, không có vị trí 0."},{title:"Tra tín hiệu",text:"1–2 TRANG; 3 XANH; 4–5 DO; 6 TAT."}],
 strategy:[{title:"Đọc giây",formula:"t = int(input())",text:"T≥1."},{title:"Quy đổi",formula:"vi_tri = (t - 1) % 6 + 1",text:"Tìm vị trí trong chu kỳ."},{title:"Tra và in",formula:"print(mau[vi_tri - 1])",text:"Danh sách đánh chỉ số từ 0."}],
 python:"t = int(input())\nvi_tri = (t - 1) % 6 + 1\nmau = ['TRANG', 'TRANG', 'XANH', 'DO', 'DO', 'TAT']\nprint(mau[vi_tri - 1])",
 parse(raw){return int(tokens(lines(raw,1)[0],1)[0],1,1000000,"T");},
 trace(t){let vi_tri=(t-1)%6+1,output=["TRANG","TRANG","XANH","DO","DO","TAT"][vi_tri-1];return {output,frames:[f(1,"Đọc giây T","Giây "+t+".",{t},beacon(t)),f(2,"Tìm vị trí","Giây thứ "+vi_tri+" của vòng.",{t,vi_tri},beacon(t,vi_tri)),f(4,"Tra và in",output,{t,vi_tri,output},beacon(t,vi_tri,output))]};},
 quiz:[{prompt:"Chu kỳ dài mấy giây?",answer:"6",why:"Lặp sau 6 giây."},{prompt:"Giây 9 thuộc vị trí mấy?",answer:"3",why:"(9−1)%6+1=3."},{prompt:"Màu ví dụ 1?",answer:"XANH",why:"Vị trí 3."}],
 mistake:{wrong:"Dùng t%6 làm vị trí, rồi truy cập mau[vi_tri−1] nhưng xét vị trí 0 là TRANG.",why:"Giây chia hết cho 6 phải TAT.",input:"6",wrongOutput:"TRANG"},
 challenge:test("1000000","DO","Vị trí 4."),
 tests:[test("9","XANH","Ví dụ 1."),test("11","DO","Ví dụ 2."),test("1","TRANG","Đầu vòng."),test("2","TRANG","Giây 2."),test("3","XANH","Giây 3."),test("4","DO","Giây 4."),test("5","DO","Giây 5."),test("6","TAT","Cuối vòng."),test("7","TRANG","Vòng mới."),test("1000000","DO","Biên lớn.")]
};
const lessons={SH083,CS069,DS120,CK044};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
