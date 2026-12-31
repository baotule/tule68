/* GIẢI MÃ ĐỀ THI Bảng A · Trang 39. Bốn mô hình SVG gốc, trạng thái từ lời giải. */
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
function shotParse(raw){const a=rows(raw);if(a.length!==2)throw Error("Cần hai dòng.");const [N]=nums(a[0],1);valid(N,1,10000);const codes=nums(a[1],N);codes.forEach(x=>valid(x,0,2));return {N,codes}}
function shotScene(v,info={}){
 let a=shell("PHI TIÊU XỐP · BẢNG ĐIỂM","Tính từng lượt, không để điểm âm",P.teal);
 a+=chip(24,66,190,"LƯỢT ĐÃ XÉT",v.xet??"—",P.blue)+chip(225,66,190,"ĐIỂM HIỆN TẠI",v.diem??"—",P.teal)+chip(426,66,190,"TRÚNG TÂM",v.trung_tam??"—",P.violet);
 a+=r(24,126,592,142,"#fff","#c4dce7",15)+t(428,149,"MÃ CỦA LƯỢT",12,P.muted,"middle");
 for(const [rad,fill]of [[59,"#e4f1f6"],[42,"#a5c4e8"],[22,"#eaaf6c"]])a+=`<circle cx="145" cy="197" r="${rad}" fill="${fill}" stroke="#567c9c" stroke-width="1.5"/>`;
 if(info.ma!==undefined){const x=info.ma===1?145:info.ma===2?180:233,y=info.ma===0?157:197;a+=mark(`M${x-9} ${y-9} L${x+9} ${y+9} M${x+9} ${y-9} L${x-9} ${y+9}`,P.red,3)+t(428,184,info.ma+" · "+["Trượt","Trúng tâm","Vòng ngoài"][info.ma],18,P.blue,"middle")+t(428,209,info.old+" → "+v.diem+" điểm",18,P.teal,"middle")+t(428,235,"Chênh thực tế: "+(v.diem-info.old),13,P.muted,"middle")}
 else a+=t(428,202,"Chờ xử lý lượt.",15,P.muted,"middle");
 return a+bottom(info.final?"In "+v.output+".":"Mã 1: +10   ·   Mã 2: +5   ·   Mã 0: −2, thấp nhất 0.");
}
const MP075={
 metric:{key:"diem",label:"Điểm hiện tại"},hook:"Điểm có thể lên xuống; mỗi lượt trượt chỉ trừ tới 0.",
 concept:[{title:"Ba mã",text:"1 là trúng tâm +10, 2 là vòng ngoài +5, 0 là trượt −2."},{title:"Chặn ở 0",text:"Không thể để điểm âm ở bất kỳ lượt nào. Dùng max(0,diem-2)."},{"title":"Đếm riêng","text":"Chỉ khi mã 1 thì tăng số lần trúng tâm. Không đếm vòng ngoài."}],
 strategy:[{title:"Đọc",text:"Đọc N và N mã đúng thứ tự.",formula:"a=list(map(int,input().split()))"},{title:"Cập nhật",text:"Mỗi lượt chọn một trong ba nhánh.",formula:"1: +10 và đếm; 2: +5; 0: max(0,diem-2)"},{title:"In",text:"In điểm và số lần trúng tâm.",formula:"print(diem,trung_tam)"}],
 python:"N = int(input())\na = list(map(int, input().split()))\ndiem = 0\ntrung_tam = 0\nfor ma in a:\n    if ma == 1:\n        diem += 10\n        trung_tam += 1\n    elif ma == 2:\n        diem += 5\n    else:\n        diem = max(0, diem-2)\nprint(diem, trung_tam)",
 parse:shotParse,
 trace({N,codes}){shotParse(N+"\n"+codes.join(" "));const v={N},frames=[];const add=(ln,tt,d,i={})=>frames.push(frame(ln,tt,d,v,shotScene(v,i)));add(1,"Đọc N","Có "+N+" lượt.");v.a=excerpt(codes);add(2,"Đọc mã","Đọc đúng thứ tự.");v.diem=0;v.xet=0;add(3,"Điểm ban đầu","diem=0.");v.trung_tam=0;add(4,"Bộ đếm","trung_tam=0.");let last=0;for(let i=0;i<N;i++){const ma=codes[i],old=v.diem;v.ma=ma;v.diem=ma===1?old+10:ma===2?old+5:Math.max(0,old-2);if(ma===1)v.trung_tam++;v.xet=i+1;if(choose(i+1,N)){add(ma===1?8:ma===2?10:12,"Lượt "+(i+1),(i>last?"Đã xử lý thêm "+(i-last)+" lượt giữa các khung; ":"")+"mã "+ma+", điểm "+old+" → "+v.diem+".",{ma,old});last=i+1}}const output=v.diem+" "+v.trung_tam;v.output=output;add(13,"In kết quả",output,{final:true});return{output,frames}},
 quiz:[{prompt:"Lượt đầu trượt, điểm còn bao nhiêu?",answer:"0",why:"Không cho điểm âm."},{prompt:"Sau 3 lượt, điểm bao nhiêu?",answer:"15",why:"0+10+5."},{prompt:"Kết quả ví dụ 1?",answer:"21 2",why:"Hai mã 1, tổng cuối 21."}],
 mistake:{wrong:"diem-=2",why:"Trừ khi điểm dưới 2 gây âm.",input:"2\n0 1",wrongOutput:"8 1"},
 challenge:{input:"5\n2 0 0 0 2",output:"5 0",why:"5→3→1→0→5, không trúng tâm."},
 tests:[test("6\n0 1 2 0 1 0","21 2","Ví dụ 1."),test("5\n2 0 0 0 1","10 1","Ví dụ 2."),test("1\n0","0 0","Một trượt."),test("1\n1","10 1","Một tâm."),test("1\n2","5 0","Một vòng."),test("3\n0 0 0","0 0","Toàn trượt."),test("3\n1 1 1","30 3","Toàn tâm."),test("3\n2 2 2","15 0","Toàn vòng."),test("2\n0 1","10 1","Chặn trước khi cộng."),test("5\n2 0 0 0 2","5 0","Chạm sàn rồi lên.")]
};
function gardenParse(raw){const a=rows(raw);if(a.length!==3)throw Error("Cần ba dòng.");const pts=a.map(x=>nums(x,2));for(const p of pts)p.forEach(x=>valid(x,0,100000));if(new Set(pts.map(x=>x.join(","))).size!==3||new Set(pts.map(p=>p[0])).size!==2||new Set(pts.map(p=>p[1])).size!==2)throw Error("Ba đỉnh hình chữ nhật song song trục, diện tích dương.");return {pts}}
function gardenScene(v,pts,final=false){
 let a=shell("BẢN ĐỒ VƯỜN · GÓC THỨ TƯ","Hình chữ nhật song song hai trục, sơ đồ co giãn",P.teal);
 a+=chip(24,66,286,"HOÀNH ĐỘ THIẾU",v.x4??"—",P.blue)+chip(330,66,286,"TUNG ĐỘ THIẾU",v.y4??"—",P.violet);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 const all=pts.filter(Boolean),xs=[...new Set(all.map(p=>p[0]))].sort((a,b)=>a-b),ys=[...new Set(all.map(p=>p[1]))].sort((a,b)=>a-b);
 if(xs.length===2&&ys.length===2){a+=r(162,157,316,80,"#e6f4df","#95bda1",2);a+=line(162,157,478,157,P.teal,2,"5 5")+line(162,237,478,237,P.teal,2,"5 5");for(let i=0;i<all.length;i++){const [x,y]=all[i],px=x===xs[0]?162:478,py=y===ys[0]?237:157;a+=`<circle cx="${px}" cy="${py}" r="7" fill="${P.blue}"/>`+t(px+(px===162?-12:12),py+4,"("+x+", "+y+")",12,P.blue,px===162?"end":"start")}
 if(v.x4!==undefined&&v.y4!==undefined){const px=v.x4===xs[0]?162:478,py=v.y4===ys[0]?237:157;a+=`<circle cx="${px}" cy="${py}" r="9" fill="#c5e7dc" stroke="${P.teal}" stroke-width="2"/>`+mark(`M${px-4} ${py} l3 4 l7 -8`,P.teal)+t(px+(px===162?-12:12),py+4,"("+v.x4+", "+v.y4+")",12,P.teal,px===162?"end":"start")}}
 else a+=t(320,203,"Đã đọc "+all.length+"/3 đỉnh.",16,P.muted,"middle");
 return a+bottom(final?"In "+v.output+".":"Mỗi hoành độ và mỗi tung độ phải xuất hiện hai lần.");
}
const LH025={
 metric:{key:"x4",label:"Hoành độ còn thiếu"},hook:"Với cạnh song song trục, mỗi tọa độ x và y đều có một cặp.",
 concept:[{title:"Hai hoành độ",text:"Bốn góc có đúng hai giá trị x, mỗi giá trị xuất hiện hai lần."},{title:"Hai tung độ",text:"Tung độ y cũng vậy; xét riêng không phụ thuộc thứ tự nhập."},{title:"Đỉnh thiếu",text:"Trong ba góc, giá trị x và y không lặp là tọa độ còn thiếu; ghép lại là góc thứ tư."}],
 strategy:[{title:"Đọc",text:"Đọc ba dòng tọa độ.",formula:"x1,y1=map(int,input().split())"},{title:"Chọn x",text:"Nếu x1 bằng x2 thì lấy x3; nếu x1 bằng x3 thì lấy x2; còn lại lấy x1.",formula:"if x1==x2: x4=x3; elif x1==x3: x4=x2; else: x4=x1"},{title:"Chọn y",text:"Làm tương tự cho y rồi in.",formula:"print(x4,y4)"}],
 python:"x1, y1 = map(int, input().split())\nx2, y2 = map(int, input().split())\nx3, y3 = map(int, input().split())\nif x1 == x2:\n    x4 = x3\nelif x1 == x3:\n    x4 = x2\nelse:\n    x4 = x1\nif y1 == y2:\n    y4 = y3\nelif y1 == y3:\n    y4 = y2\nelse:\n    y4 = y1\nprint(x4, y4)",
 parse:gardenParse,
 trace({pts}){gardenParse(pts.map(p=>p.join(" ")).join("\n"));const v={},frames=[],p=[];const add=(ln,tt,d,f=false)=>frames.push(frame(ln,tt,d,v,gardenScene(v,p,f)));for(let i=0;i<3;i++){p.push(pts[i]);v["x"+(i+1)]=pts[i][0];v["y"+(i+1)]=pts[i][1];add(i+1,"Đọc góc "+(i+1),pts[i].join(", "))}const {x1,x2,x3,y1,y2,y3}=v;v.x4=x1===x2?x3:x1===x3?x2:x1;add(x1===x2?5:x1===x3?7:9,"Chọn hoành độ","x4="+v.x4+".");v.y4=y1===y2?y3:y1===y3?y2:y1;add(y1===y2?11:y1===y3?13:15,"Chọn tung độ","y4="+v.y4+".");const output=v.x4+" "+v.y4;v.output=output;add(16,"In đỉnh thiếu",output,true);return {output,frames}},
 quiz:[{prompt:"Trong 2,2,7, giá trị nào chỉ có một lần?",answer:"7",why:"2 đã đủ cặp."},{prompt:"Trong 3,8,3, giá trị nào còn thiếu cặp?",answer:"8",why:"3 đã đủ cặp."},{prompt:"Tọa độ cần in?",answer:"7 8",why:"Ghép hai giá trị thiếu cặp."}],
 mistake:{wrong:"x4=max(x1,x2,x3)",why:"Góc thiếu có thể nằm bên trái.",input:"0 0\n1 0\n1 1",wrongOutput:"1 1"},
 challenge:{input:"100000 0\n0 100000\n100000 100000",output:"0 0",why:"Thiếu góc dưới trái."},
 tests:[test("2 3\n2 8\n7 3","7 8","Ví dụ 1."),test("10 5\n4 9\n4 5","10 9","Ví dụ 2."),test("0 0\n1 0\n1 1","0 1","Thiếu trái trên."),test("0 0\n0 1\n1 1","1 0","Thiếu phải dưới."),test("0 1\n1 0\n1 1","0 0","Thiếu trái dưới."),test("1 0\n0 1\n0 0","1 1","Thiếu phải trên."),test("100000 0\n0 100000\n100000 100000","0 0","Biên lớn."),test("99999 99999\n100000 99999\n100000 100000","99999 100000","Độ rộng 1."),test("2 5\n2 8\n0 8","0 5","Trái dưới."),test("3 8\n9 3\n9 8","3 3","Thứ tự khác.")]
};
function marbleParse(raw){const [N,K]=one(raw,2);valid(N,1,1000000);valid(K,1,N);return{N,K}}
function marbleScene(v,final=false){
 let a=shell("TÚI BI · CHIA CÔNG BẰNG","Mỗi túi chênh nhau nhiều nhất một viên",P.violet);
 a+=chip(24,66,190,"MỖI TÚI ÍT NHẤT",v.q??"—",P.blue)+chip(225,66,190,"BI CÒN DƯ",v.du??"—",P.teal)+chip(426,66,190,"TÚI ĐẠT NHIỀU NHẤT",v.dem??"—",P.violet);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 if(v.q!==undefined){const n=v.du??0,rest=v.K-n;const bags=[[rest,v.q,"NHÓM CƠ BẢN",P.blue],[n,v.q+1,"NHÓM THÊM 1",P.teal]];bags.forEach(([count,size,label,col],i)=>{const x=44+i*285;a+=r(x,146,265,105,count?"#e3f0f7":"#f2f5f7",col,10)+mark(`M${x+14} 176 h42 l-8 9 l9 38 h-44 l9 -38 z`,col)+t(x+69,169,label,11,P.muted)+t(x+69,193,count+" túi",19,col)+t(x+69,219,size+" viên/túi",15,col)})}
 else a+=t(320,201,v.N+" viên bi · "+v.K+" túi",20,P.violet,"middle");
 return a+bottom(final?"In "+v.output+".":v.du===undefined?"Chia phần nguyên trước.":"Hai nhóm biểu diễn đủ "+v.K+" túi, không vẽ từng túi.");
}
const TU054={
 metric:{key:"dem",label:"Số túi đạt mức nhiều nhất"},hook:"Chia đều theo thương, rải từng viên dư vào các túi khác nhau.",
 concept:[{title:"Mức nền",text:"N//K viên cho mỗi túi, K túi nhận bằng nhau."},{title:"Phần dư",text:"N%K viên dư, nhỏ hơn K; mỗi viên dư cho một túi khác nhau."},{title:"Trường hợp chia hết",text:"Nếu dư 0, tất cả K túi cùng đạt mức nhiều nhất. Nếu có dư thì chỉ đúng số dư túi đạt mức cao hơn."}],
 strategy:[{title:"Đọc",text:"Đọc N viên, K túi.",formula:"N,K=map(int,input().split())"},{title:"Chia thương và dư",text:"Tính q và du.",formula:"q=N//K; du=N%K"},{title:"Chọn kết quả",text:"Nếu du=0, in q,K; nếu không in q+1,du.",formula:"print(m,dem)"}],
 python:"N, K = map(int, input().split())\nq = N//K\ndu = N%K\nif du == 0:\n    m = q\n    dem = K\nelse:\n    m = q+1\n    dem = du\nprint(m, dem)",
 parse:marbleParse,
 trace({N,K}){marbleParse(N+" "+K);const v={N,K},frames=[];const add=(ln,tt,d,f=false)=>frames.push(frame(ln,tt,d,v,marbleScene(v,f)));add(1,"Đọc dữ liệu",N+" viên vào "+K+" túi.");v.q=Math.floor(N/K);add(2,"Mức nền","q="+v.q+".");v.du=N%K;add(3,"Số dư","du="+v.du+".");v.m=v.du===0?v.q:v.q+1;add(v.du===0?5:8,"Mức nhiều nhất","m="+v.m+".");v.dem=v.du===0?K:v.du;add(v.du===0?6:9,"Đếm túi đạt mức","dem="+v.dem+".");const output=v.m+" "+v.dem;v.output=output;add(10,"In kết quả",output,true);return{output,frames}},
 quiz:[{prompt:"17//5 bằng bao nhiêu?",answer:"3",why:"Mỗi túi trước tiên nhận 3."},{prompt:"17%5 bằng bao nhiêu?",answer:"2",why:"Còn hai viên."},{prompt:"In gì?",answer:"4 2",why:"Hai túi có 4 viên."}],
 mistake:{wrong:"print(q+1,du)",why:"Sai khi chia hết: không có túi q+1, toàn bộ K túi đều đạt q.",input:"24 6",wrongOutput:"5 0"},
 challenge:{input:"101 100",output:"2 1",why:"99 túi 1 viên và 1 túi 2 viên."},
 tests:[test("17 5","4 2","Ví dụ 1."),test("24 6","4 6","Ví dụ 2."),test("1 1","1 1","Một túi."),test("1000000 1","1000000 1","Một túi tối đa."),test("1000000 1000000","1 1000000","Mỗi túi một viên."),test("1000000 999999","2 1","Dư 1."),test("5 3","2 2","Dư K−1."),test("6 3","2 3","Chia hết."),test("9 2","5 1","Hai túi."),test("101 100","2 1","Nhiều túi.")]
};
function budgetParse(raw){const [N,G,M]=one(raw,3);valid(N,1,10000);valid(G,1000,100000);valid(M,1,1000000000);return{N,G,M}}
function budgetScene(v,final=false){
 let a=shell("BẢO TÀNG · NGÂN SÁCH VÉ","Từ 20 bạn, trả 85% giá gốc, lấy phần nguyên",P.teal);
 a+=chip(24,66,190,"SỐ BẠN",v.N,P.blue)+chip(225,66,190,"GIÁ GỐC",v.goc??"—",P.violet)+chip(426,66,190,"PHẢI TRẢ (Đ)",v.tong??"—",P.teal);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 const top=Math.max(v.M,v.tong??0,1);a+=t(42,154,"Quỹ có",12,P.muted)+r(42,162,390,22,"#e5edf4","none",6)+r(42,162,390*v.M/top,22,"#a6cce5","none",6)+t(598,178,v.M+" đ",15,P.blue,"end");
 if(v.tong!==undefined)a+=t(42,208,"Phải trả",12,P.muted)+r(42,215,390,22,"#e5edf4","none",6)+r(42,215,390*v.tong/top,22,"#b4dfce","none",6)+t(598,231,v.tong+" đ",15,P.teal,"end");
 a+=t(320,255,v.N>=20?"Đủ 20 bạn: thuộc diện giảm.":"Chưa đủ 20 bạn: trả giá gốc.",12,P.muted,"middle");
 return a+bottom(final?"In "+v.output+".":"So sánh ngân sách với giá đã áp dụng quy định.");
}
const TT005={
 metric:{key:"tong",label:"Tổng tiền vé phải trả"},hook:"Tính giá đúng trước rồi so sánh quỹ; đủ đúng số tiền vẫn là DU 0.",
 concept:[{title:"Giá gốc",text:"N học sinh, mỗi vé G đồng; tổng N×G."},{title:"Ngưỡng 20",text:"Khi N≥20, đoàn chỉ trả 85% giá gốc, làm tròn xuống bằng phép chia nguyên."},{title:"Dư hoặc thiếu",text:"Nếu M≥tổng thì in DU và M−tổng, nếu không in THIEU và tổng−M."}],
 strategy:[{title:"Đọc",text:"Đọc N,G,M từ một dòng.",formula:"N,G,M=map(int,input().split())"},{title:"Giá vé",text:"Tính tổng gốc; giảm đúng ngưỡng.",formula:"if N>=20: tong=tong*85//100"},{title:"So sánh",text:"Tính hiệu không âm theo nhánh.",formula:"if M>=tong: print('DU',M-tong); else: print('THIEU',tong-M)"}],
 python:"N, G, M = map(int, input().split())\ntong = N*G\nif N >= 20:\n    tong = tong*85//100\nif M >= tong:\n    print('DU', M-tong)\nelse:\n    print('THIEU', tong-M)",
 parse:budgetParse,
 trace({N,G,M}){budgetParse(N+" "+G+" "+M);const v={N,G,M},frames=[];const add=(ln,tt,d,f=false)=>frames.push(frame(ln,tt,d,v,budgetScene(v,f)));add(1,"Đọc dữ liệu","Đọc số bạn, giá vé và quỹ.");v.tong=N*G;v.goc=v.tong;add(2,"Tính giá gốc","N×G="+v.tong+" đồng.");add(3,"Xét ngưỡng",N>=20?"Đủ điều kiện giảm 15%.":"Không giảm.");if(N>=20){v.tong=Math.floor(v.tong*85/100);add(4,"Giá sau giảm","Giá gốc ×85 chia nguyên 100 = "+v.tong+".")}add(5,"So sánh quỹ",M>=v.tong?"Đủ tiền.":"Thiếu tiền.");const output=M>=v.tong?"DU "+(M-v.tong):"THIEU "+(v.tong-M);v.output=output;add(M>=v.tong?6:8,"In kết quả",output,true);return{output,frames}},
 quiz:[{prompt:"Với 20 bạn và 20000 đồng/vé, giá gốc?",answer:"400000",why:"20×20000."},{prompt:"Sau giảm còn bao nhiêu?",answer:"340000",why:"400000×85//100."},{prompt:"Quỹ 400000, in gì?",answer:"DU 60000",why:"Còn dư 60000 đồng."}],
 mistake:{wrong:"if N>20:",why:"Bỏ sót đoàn đúng 20 bạn.",input:"20 20000 400000",wrongOutput:"DU 0"},
 challenge:{input:"21 1001 17867",output:"DU 0",why:"21021×85//100=17867, vừa đủ."},
 tests:[test("20 20000 400000","DU 60000","Ví dụ 1."),test("15 25000 350000","THIEU 25000","Ví dụ 2."),test("1 1000 1","THIEU 999","Biên nhỏ."),test("19 1000 19000","DU 0","Ngay dưới ngưỡng."),test("20 1000 17000","DU 0","Đúng ngưỡng."),test("21 1001 17867","DU 0","Làm tròn xuống."),test("21 1001 17866","THIEU 1","Thiếu một."),test("10000 100000 1000000000","DU 150000000","Biên lớn."),test("10000 100000 1","THIEU 849999999","Thiếu lớn."),test("1 1000 1000000000","DU 999999000","Dư lớn.")]
};
const lessons={MP075,LH025,TU054,TT005};if(typeof module!=="undefined"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS||(root.GMDT_LESSONS={}),lessons);
})(typeof window!=="undefined"?window:globalThis);
