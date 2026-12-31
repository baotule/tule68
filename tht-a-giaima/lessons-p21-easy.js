/* Trang 21: DS019, CK017, XK053, TG111. */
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
function boards(n,i=null,s=null,skip=0){let q=shell("BẢNG GỖ · TỔNG SỐ Ô","Bảng thứ i gồm i hàng và i+1 cột.",P.blue)+chip(24,70,180,"SỐ BẢNG N",n,P.blue)+chip(215,70,180,"Ô BẢNG ĐANG XÉT",i===null?"—":i*(i+1),P.gold)+chip(406,70,210,"TỔNG Ô",s===null?"—":s,P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);const ids=i===null?[1]:[...new Set([Math.max(1,i-2),Math.max(1,i-1),i])],u=80/(ids.at(-1)+1);
 ids.forEach((k,j)=>{let x=320+(j-(ids.length-1)/2)*170,w=(k+1)*u,h=k*u,y=236-h;q+=r(x-w/2,y,w,h,k===i?"#c5eadc":"#dcebf5",P.blue,0);if(k<=10){for(let a=1;a<k;a++)q+=l(x-w/2,y+a*u,x+w/2,y+a*u,"#fff",1);for(let a=1;a<=k;a++)q+=l(x-w/2+a*u,y,x-w/2+a*u,236,"#fff",1);}else q+=t(x,195,k+" × "+(k+1),12,P.ink,"middle");q+=t(x,254,"Bảng "+k,11,P.muted,"middle");});
 return q+footer(skip?"Gộp "+skip+" bảng giữa; tổng vẫn tính từng bảng.":i===null?"Chưa cộng bảng nào.":"Đã tính "+i+"/"+n+" bảng · mảng lớn ghi kích thước.",P.blue);
}
const DS019={
 metric:{key:"s",label:"Tổng số ô"},hook:"Mỗi bảng có tích hai số liên tiếp; cộng lần lượt từng tích.",
 concept:[{title:"Hàng nhân cột",text:"Bảng i có i hàng và i+1 cột, cần i×(i+1) ô."},{title:"Tổng cộng dồn",text:"Bắt đầu S=0 rồi cộng số ô mỗi bảng."},{title:"Số lớn",text:"N≤100000, một vòng lặp N lần đủ nhanh; Python lưu được số nguyên lớn."}],
 strategy:[{title:"Khởi tạo",formula:"s = 0",text:"Chưa tính bảng nào."},{title:"Duyệt các bảng",formula:"for i in range(1, n + 1)",text:"Bắt đầu từ 1 đến N, không bỏ bảng cuối."},{title:"Cộng và in",formula:"s += i * (i + 1)",text:"Sau vòng lặp in S."}],
 python:"n = int(input())\ns = 0\nfor i in range(1, n + 1):\n    s += i * (i + 1)\nprint(s)",
 parse(raw){return int(tokens(lines(raw,1)[0],1)[0],1,100000,"N");},
 trace(n){let s=0,prev=0,F=[f(1,"Đọc N","Có "+n+" bảng.",{n},boards(n)),f(2,"Khởi tạo","Tổng ban đầu 0.",{n,s},boards(n,null,s))];for(let i=1;i<=n;i++){s+=i*(i+1);if(n<=12||i<=4||i>=n-2){let skip=i-prev-1;F.push(f(4,"Cộng bảng "+i,(skip?"Gộp "+skip+" bảng giữa. ":"")+i+"×"+(i+1)+" = "+i*(i+1)+"; tổng "+s+".",{n,i,s},boards(n,i,s,skip)));prev=i;}}let output=String(s);F.push(f(5,"In tổng",output,{n,i:n,s,output},boards(n,n,s)));return {output,frames:F};},
 quiz:[{prompt:"Bảng 1 có bao nhiêu ô?",answer:"2",why:"1×2."},{prompt:"Bảng 3 có bao nhiêu ô?",answer:"12",why:"3×4."},{prompt:"Tổng ví dụ 1?",answer:"20",why:"2+6+12."}],
 mistake:{wrong:"Duyệt range(1,n), bỏ bảng cuối.",why:"Phải cộng cả N×(N+1).",input:"3",wrongOutput:"8"},
 challenge:test("6","112","70+6×7=112."),
 tests:[test("3","20","Ví dụ 1."),test("5","70","Ví dụ 2."),test("1","2","Một bảng."),test("2","8","Hai bảng."),test("4","40","Bốn bảng."),test("6","112","Sáu bảng."),test("7","168","Bảy bảng."),test("8","240","Tám bảng."),test("10","440","Mười bảng."),test("100000","333343333400000","Biên lớn.")]
};
function duty(n,i=null,cl=null){let q=shell("LỊCH TRỰC NHẬT · VÒNG 5 NGÀY","Ngày 1–2: 5A · 3–4: 5B · 5: 5C.",P.teal)+chip(24,70,180,"NGÀY N",n,P.blue)+chip(215,70,180,"VỊ TRÍ CHU KỲ",i===null?"—":i,P.gold)+chip(406,70,210,"LỚP TRỰC",cl===null?"—":cl,P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 ["5A","5A","5B","5B","5C"].forEach((c,j)=>{let x=37+114*j,y=158;q+=r(x,y,108,72,["#d9ede4","#d9ede4","#dce9f8","#dce9f8","#f5e2ac"][j],i===j+1?P.teal:"#bdd5e5",10)+t(x+54,y+22,"Ngày "+(j+1),12,P.muted,"middle")+t(x+54,y+52,c,25,P.ink,"middle");if(i===j+1)q+=mark("M "+(x+8)+" 239 H "+(x+100),P.teal,3);});
 return q+footer(cl!==null?"In "+cl+".":i!==null?"Đã tìm vị trí "+i+" trong vòng 5 ngày.":"Sau ngày 5 trở lại ngày 1.",P.teal);
}
const CK017={
 metric:{key:"vi_tri",label:"Ngày trong chu kỳ"},strictOutput:true,hook:"Ngày thứ N nằm ở một trong năm vị trí lặp lại; tìm vị trí rồi tra lớp.",
 concept:[{title:"Chu kỳ 5 ngày",text:"Lịch 5A,5A,5B,5B,5C lặp lại."},{title:"Đếm từ 1",text:"Dùng (N−1)%5+1 để ngày cuối vòng là 5, không phải 0."},{title:"Tra lớp",text:"Vị trí 1–2 là 5A, 3–4 là 5B, vị trí 5 là 5C."}],
 strategy:[{title:"Đọc ngày",formula:"n = int(input())",text:"N≥1."},{title:"Quy đổi",formula:"vi_tri = (n - 1) % 5 + 1",text:"Trừ 1 trước chia dư rồi cộng lại."},{title:"Chọn lớp",formula:"if vi_tri <= 2: ... elif vi_tri <= 4: ...",text:"In đúng tên lớp."}],
 python:"n = int(input())\nvi_tri = (n - 1) % 5 + 1\nif vi_tri <= 2:\n    lop = '5A'\nelif vi_tri <= 4:\n    lop = '5B'\nelse:\n    lop = '5C'\nprint(lop)",
 parse(raw){return int(tokens(lines(raw,1)[0],1)[0],1,1000000,"N");},
 trace(n){let vi_tri=(n-1)%5+1,[lop,line]=vi_tri<=2?["5A",4]:vi_tri<=4?["5B",6]:["5C",8];return {output:lop,frames:[f(1,"Đọc ngày","Ngày thứ "+n+".",{n},duty(n)),f(2,"Lấy vị trí","Vị trí "+vi_tri+".",{n,vi_tri},duty(n,vi_tri)),f(line,"Tra lớp",lop,{n,vi_tri,lop},duty(n,vi_tri,lop)),f(9,"In tên lớp",lop,{n,vi_tri,lop,output:lop},duty(n,vi_tri,lop))]};},
 quiz:[{prompt:"Chu kỳ có mấy ngày?",answer:"5",why:"Lịch lặp 5 ngày."},{prompt:"Ngày 8 ở vị trí mấy?",answer:"3",why:"(8−1)%5+1=3."},{prompt:"Lớp trực ngày 8?",answer:"5B",why:"Vị trí 3 thuộc 5B."}],
 mistake:{wrong:"Dùng n%5 làm vị trí rồi xét <=2.",why:"Ngày chia hết cho 5 có số dư 0 nhưng thuộc lớp 5C.",input:"15",wrongOutput:"5A"},
 challenge:test("1000000","5C","Bội của 5."),
 tests:[test("8","5B","Ví dụ 1."),test("15","5C","Ví dụ 2."),test("1","5A","Vị trí 1."),test("2","5A","Vị trí 2."),test("3","5B","Vị trí 3."),test("4","5B","Vị trí 4."),test("5","5C","Vị trí 5."),test("6","5A","Vòng mới."),test("999999","5B","Vị trí 4."),test("1000000","5C","Biên lớn.")]
};
const vow="aeiouAEIOU";
function filterScene(s,i=null,kq=[],dem=null,skip=0){let n=s.length,done=i===null?0:i+1,q=shell("BĂNG CHỮ · LỌC NGUYÊN ÂM","Giữ cả chữ hoa và thường của phụ âm theo thứ tự gốc.",P.purple)+chip(24,70,180,"KÝ TỰ GỐC",n,P.blue)+chip(215,70,180,"ĐÃ BỎ",dem===null?"—":dem,P.gold)+chip(406,70,210,"ĐÃ GIỮ",kq.length,P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 const ix=n<=11?Array.from({length:n},(_,j)=>j):[...new Set([0,1,n-2,n-1,...(i===null?[]:[Math.max(0,i-1),i,Math.min(n-1,i+1)])])].sort((a,b)=>a-b),step=Math.min(48,550/ix.length),x0=320-(ix.length-1)*step/2;
 ix.forEach((j,k)=>{let x=x0+k*step,removed=j<done&&vow.includes(s[j]);q+=r(x-step*.4,154,step*.8,38,removed?"#f1d2d4":j<done?"#d2eadf":"#e4eff7",j===i?P.purple:"#c7dce5",6)+t(x,180,s[j],22,P.ink,"middle");if(removed)q+=mark("M "+(x-10)+" 160 L "+(x+10)+" 186",P.red,2);if(k&&j-ix[k-1]>1)q+=t(x-step/2,147,"…",11,P.muted,"middle");});
 let sample=kq.length<=25?kq.join(""):kq.slice(0,10).join("")+"…"+kq.slice(-10).join("");q+=t(320,222,"PHẦN GIỮ LẠI",11,P.muted,"middle")+t(320,247,sample||"—",17,P.teal,"middle");
 return q+footer(skip?"Gộp "+skip+" ký tự giữa; giữ đúng thứ tự và số lượng.":"Đã xét "+done+"/"+n+" ký tự · … là phần gộp.",P.purple);
}
const XK053={
 metric:{key:"dem",label:"Số nguyên âm đã bỏ"},preserveRaw:true,strictOutput:true,hook:"Bỏ đúng 10 ký hiệu nguyên âm, giữ nguyên chữ hoa/thường và thứ tự phụ âm.",
 concept:[{title:"Nguyên âm đề quy định",text:"a,e,i,o,u và A,E,I,O,U; y và Y vẫn được giữ."},{title:"Duyệt từng chữ",text:"Nếu ký tự không thuộc chuỗi nguyên âm, thêm vào danh sách kết quả."},{title:"Ghép đúng thứ tự",text:"Join ghép danh sách, không sắp xếp hay đổi chữ hoa/thường."}],
 strategy:[{title:"Chuẩn bị danh sách",formula:"ds = []",text:"Danh sách phụ âm ban đầu rỗng."},{title:"Lọc chữ",formula:"if ch not in nguyen_am: ds.append(ch)",text:"Nguyên âm bỏ và tăng biến dem để quan sát."},{title:"Ghép và in",formula:"print(''.join(ds))",text:"Ghép không có dấu cách."}],
 python:"s = input()\nnguyen_am = 'aeiouAEIOU'\nds = []\ndem = 0\nfor ch in s:\n    if ch not in nguyen_am:\n        ds.append(ch)\n    else:\n        dem += 1\nket_qua = ''.join(ds)\nprint(ket_qua)",
 parse(raw){let s=lines(raw,1)[0];if(s.length<1||s.length>10000||/[^a-zA-Z]/.test(s)||!/[b-df-hj-np-tv-z]/i.test(s))throw Error("S cần 1–10000 chữ cái Latinh không dấu và ít nhất 1 phụ âm.");return s;},
 trace(s){let ds=[],dem=0,prev=0,F=[f(1,"Đọc xâu","Có "+s.length+" ký tự.",{s},filterScene(s)),f(4,"Chuẩn bị lọc","Danh sách rỗng, chưa bỏ chữ nào.",{dem},filterScene(s,null,ds,dem))];for(let i=0;i<s.length;i++){let ch=s[i],remove=vow.includes(ch);if(remove)dem++;else ds.push(ch);if(s.length<=12||i<4||i>=s.length-3){let skip=i-prev;F.push(f(remove?9:7,"Xét ký tự "+(i+1),(skip?"Gộp "+skip+" ký tự giữa. ":"")+ch+(remove?" là nguyên âm, bỏ.":" là phụ âm, giữ."),{ch,dem},filterScene(s,i,ds,dem,skip)));prev=i+1;}}let ket_qua=ds.join("");F.push(f(10,"Ghép phụ âm","Ghép đúng thứ tự còn lại.",{dem,ket_qua},filterScene(s,s.length-1,ds,dem)),f(11,"In xâu","In "+ds.length+" phụ âm.",{dem,ket_qua,output:ket_qua},filterScene(s,s.length-1,ds,dem)));return {output:ket_qua,frames:F};},
 quiz:[{prompt:"Ký tự đầu tiên của ví dụ 1?",answer:"D",why:"D là phụ âm."},{prompt:"Có bao nhiêu nguyên âm bị bỏ?",answer:"3",why:"a,a,i."},{prompt:"Xâu sau khi lọc còn bao nhiêu ký tự?",answer:"7",why:"Giữ D,N,n,g,C,t,y theo đúng chữ hoa/thường và thứ tự."}],
 mistake:{wrong:"Chỉ loại nguyên âm chữ thường.",why:"Phải bỏ cả chữ hoa.",input:"bAcE",wrongOutput:"bAcE"},
 challenge:test("AeIoUYz","Yz","Y không thuộc danh sách nguyên âm."),
 tests:[test("DaNangCity","DNngCty","Ví dụ 1."),test("TinHocTreA","TnHcTr","Ví dụ 2."),test("b","b","Một phụ âm."),test("Y","Y","Y được giữ."),test("Ab","b","Bỏ A đầu."),test("bE","b","Bỏ E cuối."),test("XYZ","XYZ","Giữ chữ hoa."),test("aBcDeF","BcDF","Phân biệt hoa thường."),test("aeiouAEIOUq","q","Bỏ đủ 10 nguyên âm."),test("zAza","zz","Giữ thứ tự.")]
};
function mirror(h,m,t0=null,mt=null,delta=null){let q=shell("GƯƠNG ĐỒNG HỒ · VÒNG 12 GIỜ","Mỗi kim phản chiếu qua trục đứng; thời gian tính theo vòng 720 phút.",P.blue)+chip(24,70,180,"GIỜ THẬT",String(h).padStart(2,"0")+":"+String(m).padStart(2,"0"),P.blue)+chip(215,70,180,"PHÚT TRONG GƯƠNG",mt===null?"—":mt,P.teal)+chip(406,70,210,"LỆCH NGẮN (phút)",delta===null?"—":delta,P.gold)+r(24,128,592,137,"#fff","#c7dce5",14);
 function face(cx,cy,t,label){let w='<circle cx="'+cx+'" cy="'+cy+'" r="47" fill="#eaf5fa" stroke="'+P.blue+'" stroke-width="1.5"/>';for(let j=0;j<12;j++){let a=j*Math.PI/6-Math.PI/2;w+=l(cx+40*Math.cos(a),cy+40*Math.sin(a),cx+45*Math.cos(a),cy+45*Math.sin(a),P.muted,1.5);}if(t!==null){for(const [v,rr,c] of [[t/720,25,P.ink],[(t%60)/60,38,P.teal]]){let a=v*2*Math.PI-Math.PI/2;w+=mark("M "+cx+" "+cy+" L "+(cx+rr*Math.cos(a))+" "+(cy+rr*Math.sin(a)),c,3);}w+='<circle cx="'+cx+'" cy="'+cy+'" r="3" fill="'+P.ink+'"/>';}return w+tText(cx,cy+60,label);}
 function tText(x,y,v){return t(x,y,v,11,P.muted,"middle");}
 q+=face(180,194,(h%12)*60+m,"Đồng hồ thật")+l(320,141,320,252,P.purple,2,"5 4")+face(460,194,mt,"Ảnh phản chiếu");
 return q+footer(delta===null?"Đổi giờ thành phút từ 12:00, rồi phản chiếu.":"Chọn cung ngắn hơn: "+delta+" phút.",P.blue);
}
const TG111={
 metric:{key:"lech",label:"Khoảng lệch (phút)"},strictOutput:true,hook:"Đổi về phút trên vòng 720, lấy ảnh phản chiếu rồi chọn đường ngắn hơn.",
 concept:[{title:"Vòng 12 giờ",text:"12:00 là mốc 0. Mỗi giờ 60 phút, vòng đủ 720 phút."},{title:"Ảnh qua gương",text:"Vị trí t phút biến thành (720−t)%720. Kim giờ và kim phút phản chiếu đồng thời."},{title:"Khoảng ngắn nhất",text:"Hai mốc có hai cung, dài d và 720−d. Chọn min."}],
 strategy:[{title:"Đổi phút",formula:"t = (h % 12) * 60 + m",text:"Giờ 12 được quy về 0."},{title:"Phản chiếu",formula:"mt = (720 - t) % 720",text:"Đổi mt thành giờ/phút, giờ 0 in 12."},{title:"Tính lệch và định dạng",formula:"lech = min(d, 720 - d)",text:"In giờ, phút hai chữ số bằng f-string và khoảng lệch."}],
 python:"h, m = map(int, input().split())\nt = (h % 12) * 60 + m\nmt = (720 - t) % 720\nmh = mt // 60\nmm = mt % 60\nif mh == 0:\n    mh = 12\nd = abs(t - mt)\nlech = min(d, 720 - d)\nprint(f'{mh:02d}:{mm:02d}', lech)",
 parse(raw){let a=tokens(lines(raw,1)[0],2);return [int(a[0],1,12,"H"),int(a[1],0,59,"M")];},
 trace(a){let [h,m]=a,t=(h%12)*60+m,mt=(720-t)%720,mh=Math.floor(mt/60)||12,mm=mt%60,d=Math.abs(t-mt),lech=Math.min(d,720-d),output=String(mh).padStart(2,"0")+":"+String(mm).padStart(2,"0")+" "+lech;return {output,frames:[f(1,"Đọc đồng hồ","Giờ "+h+":"+m+".",{h,m},mirror(h,m)),f(2,"Đổi phút","Tính từ 12:00 được "+t+" phút.",{h,m,t},mirror(h,m,t)),f(3,"Phản chiếu","Ảnh ở phút "+mt+".",{h,m,t,mt},mirror(h,m,t,mt)),f(mt<60?7:5,"Đổi về giờ phút","Ảnh "+mh+" giờ "+mm+" phút.",{h,m,t,mt,mh,mm},mirror(h,m,t,mt)),f(9,"Chọn cung ngắn","min("+d+", "+(720-d)+") = "+lech+".",{h,m,t,mt,mh,mm,d,lech},mirror(h,m,t,mt,lech)),f(10,"In kết quả",output,{h,m,t,mt,mh,mm,d,lech,output},mirror(h,m,t,mt,lech))]};},
 quiz:[{prompt:"03:15 tương ứng bao nhiêu phút?",answer:"195",why:"3×60+15."},{prompt:"Phút phản chiếu?",answer:"525",why:"720−195."},{prompt:"Khoảng lệch ngắn nhất?",answer:"330",why:"min(330,390)=330."}],
 mistake:{wrong:"Chỉ lấy hiệu tuyệt đối, không xét vòng.",why:"Cung qua 12:00 có thể ngắn hơn.",input:"11 20",wrongOutput:"12:40 640"},
 challenge:test("12 1","11:59 2","Qua mốc 12 chỉ cách 2 phút."),
 tests:[test("3 15","08:45 330","Ví dụ 1."),test("11 20","12:40 80","Ví dụ 2."),test("12 0","12:00 0","Mốc."),test("6 0","06:00 0","Hai kim đối xứng."),test("3 0","09:00 360","Hai cung bằng."),test("9 0","03:00 360","Hai cung bằng."),test("1 0","11:00 120","Qua mốc."),test("11 59","12:01 2","Sát mốc."),test("12 59","11:01 118","Qua mốc."),test("1 5","10:55 130","Định dạng phút.")]
};
const lessons={DS019,CK017,XK053,TG111};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
