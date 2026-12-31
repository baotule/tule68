/* Trang 43: XK013 TG118 DL111 DT017. */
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
function wordsScene(s,a=null,b=null){let q=shell("BĂNG RÔN · ĐẢO THỨ TỰ TỪ","Không đảo chữ bên trong từ, chỉ chuyển thứ tự các từ.",P.purple)+chip(24,70,180,"ĐỘ DÀI GỐC",s.length,P.blue)+chip(215,70,180,"SỐ TỪ",a===null?"—":a.length,P.teal)+chip(406,70,210,"ĐỘ DÀI MỚI",b===null?"—":b.join(" ").length,P.gold)+r(24,128,592,137,"#fff","#c7dce5",14);
 const clip=x=>x.length<=7?x:x.slice(0,3)+"…"+x.slice(-3);
 function row(words,y,lab){let ids=words.length<=5?Array.from({length:words.length},(_,i)=>i):[0,1,words.length-2,words.length-1],step=Math.min(111,530/ids.length),x0=320-(ids.length-1)*step/2;let z=t(39,y-5,lab,11,P.muted);ids.forEach((j,k)=>{let x=x0+k*step;z+=r(x-step*.43,y,step*.86,34,"#e4eff6","#c4d9e5",7)+t(x,y+22,clip(words[j]),clip(words[j]).length>5?10:15,P.ink,"middle");if(k&&j-ids[k-1]>1)z+=t(x-step/2,y+40,"…",10,P.muted,"middle");});return z;}
 if(a===null){let sample=s.length<=34?s:s.slice(0,16)+"…"+s.slice(-16);q+=t(320,187,sample.replace(/ /g,"·"),13,P.ink,"middle")+t(320,232,"· đại diện dấu cách, kể cả hai đầu",12,P.muted,"middle");}
 else{q+=row(a,148,"THỨ TỰ GỐC");if(b!==null)q+=row(b,217,"THỨ TỰ ĐẢO");}
 return q+footer(b!==null?"Nối mỗi từ với đúng một dấu cách, không thừa hai đầu.":"Tách từ bằng split(); … đại diện phần không hiển thị.",P.purple);
}
const XK013={
 metric:{key:"so_tu",label:"Số từ"},preserveRaw:true,strictOutput:true,hook:"Tách từ bằng split, đảo danh sách, nối lại bằng một dấu cách.",
 concept:[{title:"Tách từ",text:"split() bỏ dấu cách thừa ở đầu/cuối và gộp nhiều dấu cách."},{title:"Đảo thứ tự",text:"reverse() đảo các phần tử của danh sách, không đổi chữ trong từng từ."},{title:"Nối đều",text:"' '.join(...) ghép bằng đúng một dấu cách, giữ hoa/thường."}],
 strategy:[{title:"Đọc nguyên câu",formula:"s = input()",text:"Giữ raw dấu cách, không đổi chữ."},{title:"Tách và đảo",formula:"tu = s.split(); tu.reverse()",text:"Mỗi phần tử là một từ."},{title:"Ghép kết quả",formula:"print(' '.join(tu))",text:"Một dòng, dấu cách đúng theo yêu cầu."}],
 python:"s = input()\ntu = s.split()\nso_tu = len(tu)\ntu.reverse()\nket_qua = ' '.join(tu)\nprint(ket_qua)",
 parse(raw){let s=lines(raw,1)[0];if(s.length<1||s.length>10000||/[^a-zA-Z ]/.test(s)||!/[a-zA-Z]/.test(s))throw Error("S cần 1–10000 ký tự chữ cái Anh/dấu cách và ít nhất một chữ cái.");return s;},
 trace(s){let a=s.trim().split(/ +/),b=a.slice().reverse(),so_tu=a.length,ket_qua=b.join(" ");return {output:ket_qua,frames:[f(1,"Đọc câu","Giữ đầy đủ khoảng trắng và chữ hoa/thường.",{s},wordsScene(s)),f(3,"Tách các từ","Có "+so_tu+" từ.",{s,tu:a,so_tu},wordsScene(s,a)),f(4,"Đảo thứ tự","Đưa từ cuối lên đầu.",{s,tu:b,so_tu},wordsScene(s,a,b)),f(5,"Ghép bằng dấu cách","Nối các từ theo thứ tự mới.",{s,tu:b,so_tu,ket_qua},wordsScene(s,a,b)),f(6,"In câu",ket_qua.length+" ký tự.",{s,tu:b,so_tu,ket_qua,output:ket_qua},wordsScene(s,a,b))]};},
 quiz:[{prompt:"Ví dụ 1 có bao nhiêu từ?",answer:"4",why:"hoc, sinh, da, nang."},{prompt:"Sau đảo, từ nang ở vị trí mấy?",answer:"1",why:"Từ cuối chuyển lên đầu."},{prompt:"Giữa hai từ liên tiếp có mấy dấu cách?",answer:"1",why:"Đúng một dấu cách."}],
 mistake:{wrong:"Đảo ngược từng ký tự trong câu.",why:"Chỉ đảo thứ tự từ, không đảo chữ cái.",input:"ab cd",wrongOutput:"dc ba"},
 challenge:test("  Hello  World  ","World Hello","Giữ hoa/thường, bỏ khoảng trắng thừa."),
 tests:[test("hoc sinh da nang","nang da sinh hoc","Ví dụ 1."),test("cau rong song han","han song rong cau","Ví dụ 2."),test("a","a","Một từ."),test(" a ","a","Dấu cách hai đầu."),test("a  b","b a","Hai dấu cách."),test("Hello World","World Hello","Giữ hoa."),test("  A B  C ","C B A","Nhiều khoảng trắng."),test("abc","abc","Không đảo chữ."),test("a a b","b a a","Giữ từ lặp."),test("a B c","c B a","Giữ case.")]
};
function timeScene(d,cur=null,total=null,days=null,rem=null,clock=null){let [h,m,s,k]=d,q=shell("ĐỒNG HỒ 24 GIỜ · CỘNG GIÂY","Mỗi ngày 86400 giây; đếm số lần qua 00:00:00.",P.blue)+chip(24,70,180,"GIÂY THÊM K",k,P.blue)+chip(215,70,180,"NGÀY QUA",days===null?"—":days,P.gold)+chip(406,70,210,"GIÂY NGÀY MỚI",rem===null?"—":rem,P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 const fmt=x=>String(x).padStart(2,"0");q+=r(42,154,245,70,"#e3eff7",P.blue,9)+t(164,173,"MỐC ĐẦU",11,P.muted,"middle")+t(164,205,[h,m,s].map(fmt).join(":"),27,P.ink,"middle")+r(353,154,245,70,"#d0eadb",P.teal,9)+t(475,173,"MỐC CUỐI",11,P.muted,"middle")+t(475,205,clock===null?"—":clock,27,P.ink,"middle");
 q+=t(320,245,total===null?"Chờ đổi giây":"Tổng giây từ đầu ngày gốc: "+total,12,P.muted,"middle");
 return q+footer(rem===null?"Cộng K giây; chưa quy đổi ngày cuối.":"Qua "+days+" mốc nửa đêm, còn "+rem+" giây của ngày mới.",P.blue);
}
const TG118={
 metric:{key:"days",label:"Số ngày bước qua"},strictOutput:true,hook:"Đổi mốc đầu sang giây, cộng K, chia 86400 để lấy số ngày và số giây còn.",
 concept:[{title:"Ngày 86400 giây",text:"24×60×60=86400; mốc đầu là H×3600+M×60+S."},{title:"Chia ngày",text:"total//86400 là số lần qua nửa đêm kể từ ngày gốc."},{title:"Giờ mới",text:"total%86400 là giây trong ngày kết thúc; tách giờ, phút, giây hai chữ số."}],
 strategy:[{title:"Cộng giây",formula:"total = h*3600 + m*60 + s + k",text:"Tất cả cùng đơn vị giây."},{title:"Tách ngày",formula:"days = total // 86400; rem = total % 86400",text:"Qua bao nhiêu mốc nửa đêm."},{title:"In định dạng",formula:"print(f'{nh:02d}:{nm:02d}:{ns:02d} +{days}')",text:"Dấu + luôn có, kể cả +0."}],
 python:"h, m, s, k = map(int, input().split())\ncur = h * 3600 + m * 60 + s\ntotal = cur + k\ndays = total // 86400\nrem = total % 86400\nnh = rem // 3600\nnm = rem % 3600 // 60\nns = rem % 60\nprint(f'{nh:02d}:{nm:02d}:{ns:02d} +{days}')",
 parse(raw){let z=tokens(lines(raw,1)[0],4);return [int(z[0],0,23,"H"),int(z[1],0,59,"M"),int(z[2],0,59,"S"),int(z[3],0,1000000,"K")];},
 trace(d){let [h,m,s,k]=d,cur=h*3600+m*60+s,total=cur+k,days=Math.floor(total/86400),rem=total%86400,nh=Math.floor(rem/3600),nm=Math.floor(rem%3600/60),ns=rem%60,clock=[nh,nm,ns].map(x=>String(x).padStart(2,"0")).join(":"),output=clock+" +"+days,v={h,m,s,k};return {output,frames:[f(1,"Đọc mốc và K","Thời lượng thêm "+k+" giây.",v,timeScene(d)),f(3,"Cộng giây","Tổng giây "+total+".",{...v,cur,total},timeScene(d,cur,total)),f(5,"Tách ngày và số dư","Qua "+days+" ngày, còn "+rem+" giây.",{...v,cur,total,days,rem},timeScene(d,cur,total,days,rem)),f(8,"Tách giờ phút giây",clock,{...v,cur,total,days,rem,nh,nm,ns},timeScene(d,cur,total,days,rem,clock)),f(9,"In kết quả",output,{...v,cur,total,days,rem,nh,nm,ns,output},timeScene(d,cur,total,days,rem,clock))]};},
 quiz:[{prompt:"Ví dụ 1 cộng bao nhiêu giây?",answer:"900",why:"K=900."},{prompt:"900 giây bằng mấy phút?",answer:"15",why:"900//60."},{prompt:"Qua mấy ngày?",answer:"1",why:"Qua nửa đêm một lần."}],
 mistake:{wrong:"Bỏ số ngày, chỉ lấy số dư.",why:"Phải in số ngày với dấu +.",input:"23 50 30 900",wrongOutput:"00:05:30 +0"},
 challenge:test("23 59 59 1","00:00:00 +1","Đúng nửa đêm."),
 tests:[test("23 50 30 900","00:05:30 +1","Ví dụ 1."),test("8 15 0 3665","09:16:05 +0","Ví dụ 2."),test("0 0 0 0","00:00:00 +0","Không thêm."),test("23 59 59 0","23:59:59 +0","Cuối ngày."),test("23 59 59 1","00:00:00 +1","Đúng nửa đêm."),test("0 0 0 86400","00:00:00 +1","Một ngày."),test("0 0 0 172800","00:00:00 +2","Hai ngày."),test("0 0 0 59","00:00:59 +0","Giây."),test("0 0 59 1","00:01:00 +0","Qua phút."),test("23 59 59 1000000","13:46:39 +12","Biên lớn.")]
};
function unique(a,i=null,count=null,sum=null,dup=null,hit=null,skip=0){let n=a.length,q=shell("DANH SÁCH THẺ · LỌC TRÙNG","Mỗi giá trị chỉ cộng ở lần xuất hiện đầu tiên.",P.teal)+chip(24,70,180,"GIÁ TRỊ PHÂN BIỆT",count===null?"—":count,P.blue)+chip(215,70,180,"TỔNG PHÂN BIỆT",sum===null?"—":sum,P.teal)+chip(406,70,210,"LƯỢT TRÙNG",dup===null?"—":dup,P.gold)+r(24,128,592,137,"#fff","#c7dce5",14);
 let ids=n<=7?Array.from({length:n},(_,j)=>j):[...new Set([0,1,n-1,...(i===null?[]:[Math.max(0,i-1),i])])].sort((a,b)=>a-b),step=Math.min(75,530/ids.length),x0=320-(ids.length-1)*step/2;ids.forEach((j,k)=>{let x=x0+k*step,sel=i===j;q+=r(x-step*.43,157,step*.86,63,sel?hit?"#f3d5da":"#ccebdd":"#e6eff6",sel?P.teal:"#c3d9e5",8)+t(x,177,"Lượt "+(j+1),10,P.muted,"middle")+t(x,202,a[j],a[j]>99999?11:17,P.ink,"middle");if(k&&j-ids[k-1]>1)q+=t(x-step/2,247,"…",11,P.muted,"middle");});q+=t(320,247,i===null?"Chưa đọc mã":hit?"Trùng · không cộng":"Mới · cộng vào tổng",14,hit?P.red:P.teal,"middle");
 return q+footer(skip?"Gộp "+skip+" lượt giữa, thống kê được cập nhật đầy đủ.":"Đã xét "+(i===null?0:i+1)+"/"+n+" lượt thẻ.",P.teal);
}
const DL111={
 metric:{key:"uniq_sum",label:"Tổng mã phân biệt"},hook:"Dùng tập hợp ghi nhớ mã đã gặp. Chỉ cộng mã mới một lần; lượt trùng không cộng.",
 concept:[{title:"Giá trị phân biệt",text:"Mỗi số chỉ được lưu một lần trong tập hợp."},{title:"Tổng phân biệt",text:"Chỉ cộng khi gặp số chưa có trong tập."},{title:"Lượt bị loại",text:"N trừ số giá trị phân biệt là số lượt thừa, không phải số loại bị trùng."}],
 strategy:[{title:"Khởi tạo",formula:"seen = set(); uniq_sum = 0",text:"Tập rỗng, tổng 0."},{title:"Duyệt mã",formula:"if x not in seen",text:"Thêm mã mới và cộng tổng."},{title:"Đếm và in",formula:"print(len(seen), uniq_sum, n - len(seen))",text:"Số loại, tổng loại, lượt trùng."}],
 python:"n = int(input())\na = list(map(int, input().split()))\nseen = set()\nuniq_sum = 0\nfor x in a:\n    if x not in seen:\n        seen.add(x)\n        uniq_sum += x\nso = len(seen)\ntrung = n - so\nprint(so, uniq_sum, trung)",
 parse(raw){let z=lines(raw,2),n=int(tokens(z[0],1)[0],1,50000,"N");return tokens(z[1],n).map(s=>int(s,1,1000000,"Mã"));},
 trace(a){let n=a.length,seen=new Set(),uniq_sum=0,prev=0,x=0,hit=false,F=[f(2,"Đọc lượt thẻ","Có "+n+" lượt.",{n},unique(a)),f(4,"Khởi tạo","Chưa có mã.",{n,uniq_sum},unique(a,null,0,uniq_sum,0))];for(let i=0;i<n;i++){x=a[i];hit=seen.has(x);if(!hit){seen.add(x);uniq_sum+=x;}if(n<=12||i<4||i>=n-3){let skip=i-prev;F.push(f(hit?6:8,"Kiểm lượt "+(i+1),(skip?"Gộp "+skip+" lượt giữa. ":"")+(hit?"Mã đã gặp.":"Mã mới, cộng "+x+"."),{n,x,uniq_sum},unique(a,i,seen.size,uniq_sum,i+1-seen.size,hit,skip)));prev=i+1;}}let so=seen.size,trung=n-so,output=so+" "+uniq_sum+" "+trung;F.push(f(10,"Tính số loại và lượt trùng","Có "+so+" loại, "+trung+" lượt trùng.",{n,x,uniq_sum,so,trung},unique(a,n-1,so,uniq_sum,trung,hit)),f(11,"In ba số",output,{n,x,uniq_sum,so,trung,output},unique(a,n-1,so,uniq_sum,trung,hit)));return {output,frames:F};},
 quiz:[{prompt:"Ví dụ 1 có bao nhiêu mã phân biệt?",answer:"3",why:"10,25,30."},{prompt:"Tổng mã phân biệt?",answer:"65",why:"10+25+30."},{prompt:"Lượt trùng loại bỏ?",answer:"3",why:"6−3."}],
 mistake:{wrong:"Cộng mọi mã dù đã gặp.",why:"Tổng chỉ gồm mỗi giá trị đúng một lần.",input:"6\n10 25 10 30 25 10",wrongOutput:"3 110 3"},
 challenge:test("5\n7 7 9 9 7","2 16 3","Hai loại 7,9; ba lượt trùng."),
 tests:[test("6\n10 25 10 30 25 10","3 65 3","Ví dụ 1."),test("5\n4 8 12 16 20","5 60 0","Ví dụ 2."),test("1\n1","1 1 0","Một mã."),test("2\n1 1","1 1 1","Trùng một."),test("2\n1 2","2 3 0","Không trùng."),test("4\n3 3 3 3","1 3 3","Toàn trùng."),test("3\n1 2 1","2 3 1","Trùng xa."),test("2\n1000000 1000000","1 1000000 1","Mã lớn."),test("3\n999998 999999 1000000","3 2999997 0","Tổng lớn."),test("5\n7 7 9 9 7","2 16 3","Hai loại.")]
};
function triangle(p,a=null,b=null,dem=null,ok=null,skip=0){let q=shell("TAM GIÁC CÂN · CHU VI P","Hai cạnh bên bằng a, đáy b=P−2a; cần b>0 và 2a>b.",P.gold)+chip(24,70,180,"CHU VI",p,P.blue)+chip(215,70,180,"CẠNH BÊN/ĐÁY",a===null?"—":a+" / "+b,P.gold)+chip(406,70,210,"SỐ TAM GIÁC",dem===null?"—":dem,P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 if(a!==null&&ok){let hh=Math.sqrt(a*a-b*b/4),scale=Math.min(240/b,88/hh),w=b*scale,h=hh*scale,x=320,y=247;q+='<path d="M '+(x-w/2)+' '+y+' L '+x+' '+(y-h)+' L '+(x+w/2)+' '+y+' Z" fill="#d5ebdf" stroke="'+P.teal+'" stroke-width="2"/>'+t(190,186,"a="+a,12,P.ink,"end")+t(450,186,"a="+a,12,P.ink)+t(320,261,"b="+b,11,P.muted,"middle");}
 else if(a!==null)q+=t(320,195,b<=0?"Đáy không dương":"Hai cạnh bên không đủ dài",17,P.red,"middle");
 else q+=t(320,195,"Thử các cạnh bên nguyên dương",16,P.muted,"middle");
 return q+footer(skip?"Gộp "+skip+" cạnh bên giữa; số đếm vẫn chính xác.":a===null?"Hình đều cũng là tam giác cân.":ok?"Hợp lệ: b>0 và 2a>b.":"Không vẽ tam giác suy biến/không hợp lệ.",P.gold);
}
const DT017={
 metric:{key:"dem",label:"Số tam giác cân"},hook:"Chọn hai cạnh bên bằng nhau a, đáy b=P−2a. Kiểm có tạo được tam giác hay không.",
 concept:[{title:"Dạng tam giác cân",text:"Hai cạnh bằng a, cạnh còn lại b; tam giác đều cũng tính."},{title:"Chu vi",text:"2a+b=P nên biết a thì b xác định."},{title:"Điều kiện tam giác",text:"b dương, 2a>b; nếu bằng nhau thì chỉ là đường thẳng, không phải tam giác."}],
 strategy:[{title:"Đọc P và khởi tạo",formula:"dem = 0",text:"Chu vi nguyên dương từ 3."},{title:"Thử cạnh bên",formula:"for a in range(1, p // 2 + 1)",text:"Tính b=p−2a."},{title:"Kiểm và đếm",formula:"if b >= 1 and 2 * a > b",text:"Mỗi a hợp lệ tạo một tam giác cân, đếm một lần."}],
 python:"p = int(input())\ndem = 0\nfor a in range(1, p // 2 + 1):\n    b = p - 2 * a\n    if b >= 1 and 2 * a > b:\n        dem += 1\nprint(dem)",
 parse(raw){return int(tokens(lines(raw,1)[0],1)[0],3,10000,"P");},
 trace(p){let dem=0,prev=0,b=0,a=0,ok=false,F=[f(1,"Đọc chu vi","P="+p+".",{p},triangle(p)),f(2,"Khởi tạo","Chưa đếm tam giác.",{p,dem},triangle(p,null,null,dem))];for(let i=1;i<=Math.floor(p/2);i++){a=i;b=p-2*a;ok=b>=1&&2*a>b;if(ok)dem++;if(p<=24||i<=4||i>=Math.floor(p/2)-2||i===Math.floor(p/4)+1){let skip=i-prev-1;F.push(f(ok?6:5,"Thử cạnh bên "+a,(skip?"Gộp "+skip+" lần thử giữa. ":"")+"Đáy "+b+(ok?", hợp lệ.":", không hợp lệ."),{p,a,b,dem},triangle(p,a,b,dem,ok,skip)));prev=i;}}let output=String(dem);F.push(f(7,"In số kiểu",output,{p,a,b,dem,output},triangle(p,a,b,dem,ok)));return {output,frames:F};},
 quiz:[{prompt:"Ví dụ 1 có chu vi bao nhiêu?",answer:"7",why:"P=7."},{prompt:"Nếu a=2 thì đáy b bao nhiêu?",answer:"3",why:"7−4=3."},{prompt:"Có bao nhiêu tam giác cân?",answer:"2",why:"(2,2,3),(3,3,1)."}],
 mistake:{wrong:"Cho phép 2a >= b.",why:"Bằng nhau là tam giác suy biến, không hợp lệ.",input:"8",wrongOutput:"2"},
 challenge:test("12","2","(4,4,4), (5,5,2)."),
 tests:[test("7","2","Ví dụ 1."),test("11","3","Ví dụ 2."),test("3","1","Tam giác đều 1."),test("4","0","Không hợp lệ."),test("5","1","2,2,1."),test("6","1","2,2,2."),test("8","1","3,3,2."),test("9","2","3,3,3 và 4,4,1."),test("12","2","Hai kiểu."),test("10000","2499","Biên lớn.")]
};
const lessons={XK013,TG118,DL111,DT017};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
