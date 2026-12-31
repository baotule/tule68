/* Trang 33: DS158 CK135 XK068 TG090. */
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
function odds(a,i=null,dem=null,skip=0){let n=a.length,q=shell("THẺ SỐ · ĐÃ LẺ","Chỉ đếm số lẻ ngay trong dãy gốc; không chia các số chẵn.",P.blue)+chip(24,70,180,"SỐ PHẦN TỬ",n,P.blue)+chip(215,70,180,"ĐÃ XÉT",i===null?0:i+1,P.gold)+chip(406,70,210,"SỐ ĐÃ LẺ",dem===null?"—":dem,P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 let ix=n<=7?Array.from({length:n},(_,j)=>j):[...new Set([0,1,n-1,...(i===null?[]:[Math.max(0,i-1),i])])].sort((a,b)=>a-b),step=Math.min(77,530/ix.length),x0=320-(ix.length-1)*step/2;ix.forEach((j,k)=>{let x=x0+k*step,sel=i!==null&&j<=i,odd=a[j]%2===1;q+=r(x-step*.43,155,step*.86,64,sel?odd?"#c9eadc":"#e5edf6":"#f0f5f8",j===i?P.blue:"#c4d9e5",8)+t(x,181,a[j],a[j]>99999?11:16,P.ink,"middle")+t(x,205,sel?odd?"Lẻ":"Chẵn":"?",12,odd?P.teal:P.muted,"middle")+t(x,233,j+1,10,P.muted,"middle");if(k&&j-ix[k-1]>1)q+=t(x-step/2,247,"…",11,P.muted,"middle");});
 return q+footer(skip?"Gộp "+skip+" phần tử giữa, số đếm cập nhật đủ.":"Màu xanh lục: lẻ sẵn, cộng 1. Chẵn không cộng.",P.blue);
}
const DS158={
 metric:{key:"dem",label:"Số phần tử lẻ sẵn"},hook:"Chỉ đếm số lẻ ngay từ đầu. Không cần thực hiện phép chia nào.",
 concept:[{title:"Số lẻ",text:"Số chia 2 dư 1 là số lẻ."},{title:"Không chia chẵn",text:"Đề chỉ hỏi phần tử lẻ sẵn, nên không biến đổi số chẵn."},{title:"Đếm phần tử",text:"Nếu một giá trị lẻ xuất hiện nhiều lần, đếm mỗi vị trí."}],
 strategy:[{title:"Đọc dữ liệu",formula:"a = list(map(int, input().split()))",text:"Đúng N số dương."},{title:"Duyệt và kiểm",formula:"if x % 2 == 1: dem += 1",text:"Chỉ tăng đếm khi x lẻ."},{title:"In số đếm",formula:"print(dem)",text:"Sau khi xét mọi phần tử."}],
 python:"n = int(input())\na = list(map(int, input().split()))\ndem = 0\nfor x in a:\n    if x % 2 == 1:\n        dem += 1\nprint(dem)",
 parse(raw){let z=lines(raw,2),n=int(tokens(z[0],1)[0],1,100000,"N");return tokens(z[1],n).map(s=>int(s,1,1000000,"Phần tử"));},
 trace(a){let n=a.length,dem=0,prev=0,F=[f(2,"Đọc dãy","Có "+n+" phần tử.",{n},odds(a)),f(3,"Khởi tạo đếm","Chưa xét số nào.",{n,dem},odds(a,null,dem))];for(let i=0;i<n;i++){let x=a[i],odd=x%2===1;if(odd)dem++;if(n<=12||i<4||i>=n-3){let skip=i-prev;F.push(f(odd?6:5,"Xét phần tử "+(i+1),(skip?"Gộp "+skip+" phần tử giữa. ":"")+x+(odd?" lẻ, cộng 1.":" chẵn, không cộng."),{n,x,dem},odds(a,i,dem,skip)));prev=i+1;}}let output=String(dem);F.push(f(7,"In số đếm",output,{n,x:a[n-1],dem,output},odds(a,n-1,dem)));return {output,frames:F};},
 quiz:[{prompt:"Ví dụ 1 có mấy phần tử?",answer:"4",why:"N=4."},{prompt:"Có mấy số lẻ sẵn?",answer:"1",why:"Chỉ 1 lẻ."},{prompt:"Số 8 có được đếm không? Gõ NO hoặc YES.",answer:"NO",why:"8 là số chẵn."}],
 mistake:{wrong:"Chia số chẵn thành lẻ rồi đếm tất cả.",why:"Đề chỉ đếm phần tử lẻ ban đầu.",input:"4\n1 2 4 8",wrongOutput:"4"},
 challenge:test("5\n9 8 9 1 2","3","Đếm ba vị trí có 9,9,1."),
 tests:[test("4\n1 2 4 8","1","Ví dụ 1."),test("3\n3 5 7","3","Ví dụ 2."),test("1\n1","1","Một số lẻ."),test("1\n2","0","Một số chẵn."),test("4\n2 4 6 8","0","Tất cả chẵn."),test("4\n1 3 5 7","4","Tất cả lẻ."),test("3\n9 9 9","3","Tính mọi vị trí."),test("2\n999999 1000000","1","Biên giá trị."),test("5\n1 2 3 4 5","3","Xen kẽ."),test("3\n1000000 2 6","0","Toàn chẵn.")]
};
function ring(n,s,left=null,right=null,tong=null){let q=shell("BÀN VÒNG · HAI GHẾ KỀ","Ghế đầu và ghế cuối liên tiếp; hai phía tính riêng dù trùng ghế.",P.purple)+chip(24,70,180,"GHẾ S",s,P.blue)+chip(215,70,180,"GHẾ LIỀN TRƯỚC",left===null?"—":left,P.gold)+chip(406,70,210,"GHẾ LIỀN SAU",right===null?"—":right,P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 if(n<=12){let cx=320,cy=198,rx=166,ry=45,pt=j=>[cx+rx*Math.cos((j-1)*2*Math.PI/n-Math.PI/2),cy+ry*Math.sin((j-1)*2*Math.PI/n-Math.PI/2)];for(let j=1;j<=n;j++){let [x,y]=pt(j),sel=j===s,near=j===left||j===right;q+=r(x-15,y-10,30,20,sel?"#dcd5ff":near?"#ccebdc":"#e4eff6",sel?P.purple:near?P.teal:"#bfd5e5",5)+t(x,y+4,j,11,P.ink,"middle");}if(left!==null&&right!==null){let [x,y]=pt(s),[u,v]=pt(left),[z,w]=pt(right);q+=mark("M "+x+" "+y+" Q "+(cx-90)+" "+cy+" "+u+" "+v,P.gold,2)+mark("M "+x+" "+y+" Q "+(cx+90)+" "+cy+" "+z+" "+w,P.teal,2);}}
 else{let prev=s===1?n:s-1,next=s===n?1:s+1;q+=t(320,150,"Vòng "+n+" ghế · chỉ hiện ba vị trí liên quan",11,P.muted,"middle");for(let [i,v] of [[0,prev],[1,s],[2,next]]){let x=180+i*140;q+=r(x-42,169,84,55,i===1?"#dcd5ff":"#e4eff6",i===1?P.purple:"#bfd5e5",8)+t(x,202,i===1||i===0&&left!==null||i===2&&right!==null?v:"?",24,P.ink,"middle");}}
 return q+footer(tong!==null?"In "+left+" + "+right+" = "+tong+".":n===2?"Hai hướng dẫn tới cùng ghế bên kia; vẫn cộng hai lần.":"Trước 1 là N; sau N là 1.",P.purple);
}
const CK135={
 metric:{key:"tong",label:"Tổng hai số ghế"},hook:"Tìm ghế ngay trước và ngay sau trên vòng, rồi cộng nhãn số ghế.",
 concept:[{title:"Vòng khép kín",text:"Ghế 1 liền trước là N; ghế N liền sau là 1."},{title:"Hai hướng",text:"Ghế liền trước thường S−1, ghế liền sau thường S+1."},{title:"N=2",text:"Hai hướng cùng chỉ đến ghế còn lại, nhưng đề hỏi tổng hai hướng nên cộng hai lần."}],
 strategy:[{title:"Đọc N và S",formula:"n = int(input()); s = int(input())",text:"Hai dòng riêng, 2≤N và S trong 1..N."},{title:"Ghế trước",formula:"truoc = s - 1; if s == 1: truoc = n",text:"Quay về N nếu cần."},{title:"Ghế sau và in",formula:"sau = s + 1; if s == n: sau = 1",text:"Tổng trước+sau, in đúng một số."}],
 python:"n = int(input())\ns = int(input())\ntruoc = s - 1\nif s == 1:\n    truoc = n\nsau = s + 1\nif s == n:\n    sau = 1\ntong = truoc + sau\nprint(tong)",
 parse(raw){let z=lines(raw,2),n=int(tokens(z[0],1)[0],2,1000,"N");return [n,int(tokens(z[1],1)[0],1,n,"S")];},
 trace(d){let [n,s]=d,truoc=s===1?n:s-1,sau=s===n?1:s+1,tong=truoc+sau,output=String(tong);return {output,frames:[f(2,"Đọc ghế","Vòng "+n+" ghế, chọn "+s+".",{n,s},ring(n,s)),f(s===1?5:3,"Tìm ghế trước","Ghế trước là "+truoc+".",{n,s,truoc},ring(n,s,truoc)),f(s===n?8:6,"Tìm ghế sau","Ghế sau là "+sau+".",{n,s,truoc,sau},ring(n,s,truoc,sau)),f(9,"Cộng hai ghế",truoc+"+"+sau+"="+tong+".",{n,s,truoc,sau,tong},ring(n,s,truoc,sau,tong)),f(10,"In tổng",output,{n,s,truoc,sau,tong,output},ring(n,s,truoc,sau,tong))]};},
 quiz:[{prompt:"Ví dụ 1 có mấy ghế?",answer:"2",why:"N=2."},{prompt:"Ghế trước ghế 1 là mấy?",answer:"2",why:"Quay về cuối."},{prompt:"Tổng ghế trước và sau?",answer:"4",why:"Cùng là 2 nhưng cộng hai lần."}],
 mistake:{wrong:"Chỉ cộng mỗi ghế khác nhau một lần.",why:"N=2 thì hai hướng cùng ghế; phải cộng hai lần.",input:"2\n1",wrongOutput:"2"},
 challenge:test("1000\n1","1002","Ghế trước 1000, sau 2."),
 tests:[test("2\n1","4","Ví dụ 1."),test("2\n2","2","Ví dụ 2."),test("3\n1","5","3+2."),test("3\n2","4","1+3."),test("3\n3","3","2+1."),test("4\n2","4","1+3."),test("8\n8","8","7+1."),test("1000\n1","1002","Qua đầu."),test("1000\n1000","1000","Qua cuối."),test("1000\n500","1000","Trong vòng.")]
};
const vowels="aeiouAEIOU";
function echoScene(a,i=null,out=[],dem=null,skip=0){let n=a.length,q=shell("THẺ CHỮ · NGÂN DÀI NGUYÊN ÂM","Chỉ nhân đôi 10 ký hiệu a,e,i,o,u và chữ hoa tương ứng.",P.teal)+chip(24,70,180,"KÝ TỰ GỐC",n,P.blue)+chip(215,70,180,"ĐÃ NHÂN ĐÔI",dem===null?"—":dem,P.gold)+chip(406,70,210,"ĐỘ DÀI MỚI",out.length,P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 let ids=n<=11?Array.from({length:n},(_,j)=>j):[...new Set([0,1,n-2,n-1,...(i===null?[]:[Math.max(0,i-1),i,Math.min(n-1,i+1)])])].sort((a,b)=>a-b),step=Math.min(42,520/ids.length),x0=320-(ids.length-1)*step/2;ids.forEach((j,k)=>{let x=x0+k*step,active=i!==null&&j===i;q+=r(x-step*.42,151,step*.84,38,active?"#c6e8db":"#e5eef5",active?P.teal:"#c3d9e5",7)+t(x,176,a[j],20,P.ink,"middle");if(k&&j-ids[k-1]>1)q+=t(x-step/2,145,"…",11,P.muted,"middle");});
 let s=out.length<=24?out.join(""):out.slice(0,10).join("")+"…"+out.slice(-10).join("");q+=t(320,214,"KẾT QUẢ ĐÃ GHÉP",11,P.muted,"middle")+t(320,247,s||"—",17,P.teal,"middle");
 return q+footer(skip?"Gộp "+skip+" ký tự giữa; kết quả vẫn đúng thứ tự.":"Giữ nguyên chữ hoa/thường; … là vùng gộp.",P.teal);
}
const XK068={
 metric:{key:"dem",label:"Số nguyên âm đã nhân đôi"},preserveRaw:true,strictOutput:true,hook:"Luôn giữ chữ gốc; gặp một trong 10 ký hiệu nguyên âm thì thêm đúng chữ đó lần nữa.",
 concept:[{title:"Nguyên âm theo đề",text:"a,e,i,o,u và A,E,I,O,U. Chỉ nhân đôi những ký hiệu được liệt kê."},{title:"Giữ chữ gốc",text:"Không đổi chữ hoa/thường, không thay đổi thứ tự chữ."},{title:"Độ dài tăng",text:"Mỗi nguyên âm thêm một ký tự; mỗi phụ âm giữ một."}],
 strategy:[{title:"Đọc và chuẩn bị",formula:"mau = 'aeiouAEIOU'; kq = []",text:"Chuẩn bị danh sách để ghép xâu."},{title:"Duyệt ký tự",formula:"kq.append(ch)",text:"Luôn thêm ch; nếu ch trong mau thì thêm lần hai."},{title:"Ghép",formula:"print(''.join(kq))",text:"Ghép không có dấu cách phụ."}],
 python:"s = input()\nmau = 'aeiouAEIOU'\nkq = []\ndem = 0\nfor ch in s:\n    kq.append(ch)\n    if ch in mau:\n        kq.append(ch)\n        dem += 1\nket_qua = ''.join(kq)\nprint(ket_qua)",
 parse(raw){let s=lines(raw,1)[0],a=Array.from(s);if(a.length<1||a.length>10000||a.some(c=>!/^\p{Script=Latin}$/u.test(c)||!/^\p{L}$/u.test(c)))throw Error("S cần 1–10000 chữ cái Latinh, không có khoảng trắng hoặc ký hiệu khác.");return s;},
 trace(s){let a=Array.from(s),kq=[],dem=0,prev=0,F=[f(1,"Đọc xâu","Có "+a.length+" ký tự.",{s},echoScene(a)),f(4,"Khởi tạo","Chưa xử lý chữ nào.",{dem},echoScene(a,null,kq,dem))];for(let i=0;i<a.length;i++){let ch=a[i],yes=vowels.includes(ch);kq.push(ch);if(yes){kq.push(ch);dem++;}if(a.length<=12||i<4||i>=a.length-3){let skip=i-prev;F.push(f(yes?9:6,"Xét chữ "+(i+1),(skip?"Gộp "+skip+" chữ giữa. ":"")+ch+(yes?" là nguyên âm trong danh sách, nhân đôi.":" giữ nguyên."),{ch,dem},echoScene(a,i,kq,dem,skip)));prev=i+1;}}let ket_qua=kq.join("");F.push(f(10,"Ghép xâu","Kết quả dài "+kq.length+" ký tự.",{dem,ket_qua},echoScene(a,a.length-1,kq,dem)),f(11,"In xâu","Giữ nguyên hoa/thường và thứ tự.",{dem,ket_qua,output:ket_qua},echoScene(a,a.length-1,kq,dem)));return {output:ket_qua,frames:F};},
 quiz:[{prompt:"DaNang có mấy nguyên âm a?",answer:"2",why:"Hai chữ a."},{prompt:"Xâu gốc dài mấy ký tự?",answer:"6",why:"D,a,N,a,n,g."},{prompt:"Kết quả dài bao nhiêu?",answer:"8",why:"6+2=8."}],
 mistake:{wrong:"Chỉ nhân đôi chữ thường, bỏ qua chữ hoa.",why:"A,E,I,O,U cũng phải nhân đôi.",input:"Ab",wrongOutput:"Ab"},
 challenge:test("AeY","AAeeY","Y giữ nguyên."),
 tests:[test("DaNang","DaaNaang","Ví dụ 1."),test("HaiChau","HaaiiChaauu","Ví dụ 2."),test("a","aa","Một nguyên âm."),test("A","AA","Nguyên âm hoa."),test("b","b","Phụ âm."),test("Y","Y","Y không nằm trong danh sách."),test("AEIOU","AAEEIIOOUU","Đủ 5 nguyên âm hoa."),test("aeiou","aaeeiioouu","Đủ 5 nguyên âm thường."),test("aA","aaAA","Giữ hoa thường."),test("abc","aabc","Nhân đôi a.")]
};
function shifts(d,h,m,t0=null,ca=null,kt=null,con=null){let q=shell("CA TRỰC · DÒNG THỜI GIAN 24 GIỜ","Ca cuối chặn tại 24:00, không kéo sang ngày sau.",P.blue)+chip(24,70,180,"GIỜ HIỆN TẠI",String(h).padStart(2,"0")+":"+String(m).padStart(2,"0"),P.blue)+chip(215,70,180,"CA HIỆN TẠI",ca===null?"—":ca,P.gold)+chip(406,70,210,"CÒN (phút)",con===null?"—":con,P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 let px=z=>48+544*z/1440;q+=r(48,168,544,15,"#dceaf3","none",5)+t(48,158,"00:00",10,P.muted)+t(592,158,"24:00",10,P.muted,"end");
 if(ca!==null){let start=(ca-1)*d,end=kt===null?Math.min(ca*d,1440):kt;q+=r(px(start),168,px(end)-px(start),15,"#9bd9c5","none",3);let x0=48,w=544,range=end-start,local=v=>x0+w*(v-start)/range;q+=l(x0,222,x0+w,222,"#c3d9e5",5)+l(local(t0),222,x0+w,222,P.teal,5)+mark("M "+local(t0)+" 200 V 225",P.blue,2)+t(Math.min(550,Math.max(90,local(t0))),195,"t="+t0,11,P.blue,"middle")+t(x0,247,"Bắt đầu "+start,11,P.muted)+t(x0+w,247,"Kết thúc "+end,11,P.muted,"end");}else if(t0!==null)q+=mark("M "+px(t0)+" 147 V 184",P.blue,2);
 return q+footer(con===null?"Dải trên là toàn ngày; dải dưới phóng lớn ca hiện tại.":"Còn "+con+" phút trong ca "+ca+".",P.blue);
}
const TG090={
 metric:{key:"con",label:"Phút còn lại"},strictOutput:true,hook:"Đổi giờ ra phút, xác định ca theo thương nguyên, kết thúc ca không vượt phút 1440.",
 concept:[{title:"Ngày 1440 phút",text:"H×60+M là phút kể từ 00:00, từ 0 đến 1439."},{title:"Ca bắt đầu tại mốc",text:"Ca số t//D+1. Đúng điểm chia ca thì đã sang ca mới."},{title:"Chặn cuối ngày",text:"Ca cuối có thể ngắn; mốc kết thúc min(ca×D,1440)."}],
 strategy:[{title:"Đổi phút",formula:"t = h * 60 + m",text:"Cùng đơn vị với D."},{title:"Tính ca và mốc",formula:"ca = t // d + 1; kt = min(ca * d, 1440)",text:"Đánh số ca từ 1."},{title:"Thời gian còn và in",formula:"con = kt - t",text:"In đúng mẫu Ca X - con Y phut."}],
 python:"d, h, m = map(int, input().split())\nt = h * 60 + m\nca = t // d + 1\nkt = min(ca * d, 1440)\ncon = kt - t\nprint(f'Ca {ca} - con {con} phut')",
 parse(raw){let z=tokens(lines(raw,1)[0],3);return [int(z[0],15,240,"D"),int(z[1],0,23,"H"),int(z[2],0,59,"M")];},
 trace(data){let [d,h,m]=data,t=h*60+m,ca=Math.floor(t/d)+1,kt=Math.min(ca*d,1440),con=kt-t,output="Ca "+ca+" - con "+con+" phut";return {output,frames:[f(1,"Đọc thời gian","Ca dài "+d+" phút.",{d,h,m},shifts(d,h,m)),f(2,"Đổi phút","t="+t+".",{d,h,m,t},shifts(d,h,m,t)),f(3,"Xác định ca","Ca "+ca+".",{d,h,m,t,ca},shifts(d,h,m,t,ca)),f(4,"Chặn cuối ngày","Mốc kết thúc "+kt+".",{d,h,m,t,ca,kt},shifts(d,h,m,t,ca,kt)),f(5,"Tính phút còn","Còn "+con+" phút.",{d,h,m,t,ca,kt,con},shifts(d,h,m,t,ca,kt,con)),f(6,"In thông báo",output,{d,h,m,t,ca,kt,con,output},shifts(d,h,m,t,ca,kt,con))]};},
 quiz:[{prompt:"Ví dụ 1 tương ứng bao nhiêu phút từ đầu ngày?",answer:"505",why:"8×60+25."},{prompt:"Ca số mấy?",answer:"9",why:"505//60+1=9."},{prompt:"Còn bao nhiêu phút?",answer:"35",why:"540−505=35."}],
 mistake:{wrong:"Không chặn mốc kết thúc ở 1440.",why:"Ca cuối kết thúc cuối ngày dù chưa đủ D.",input:"100 23 30",wrongOutput:"Ca 15 - con 90 phut"},
 challenge:test("17 23 59","Ca 85 - con 1 phut","Ca 85 từ 1428 đến 1440."),
 tests:[test("60 8 25","Ca 9 - con 35 phut","Ví dụ 1."),test("100 23 30","Ca 15 - con 30 phut","Ví dụ 2."),test("15 0 0","Ca 1 - con 15 phut","Đầu ngày."),test("15 0 14","Ca 1 - con 1 phut","Ngay trước mốc."),test("15 0 15","Ca 2 - con 15 phut","Đúng mốc."),test("240 4 0","Ca 2 - con 240 phut","Ca lớn."),test("240 23 59","Ca 6 - con 1 phut","Cuối ngày."),test("239 23 59","Ca 7 - con 1 phut","Ca cuối ngắn."),test("100 23 20","Ca 15 - con 40 phut","Bắt đầu ca cuối."),test("15 23 59","Ca 96 - con 1 phut","Số ca lớn nhất.")]
};
const lessons={DS158,CK135,XK068,TG090};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
