/* GIẢI MÃ ĐỀ THI Bảng A · Trang 32. Hai mô hình SVG gốc, trạng thái từ lời giải. */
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
function matrixParse(raw){const r=rows(raw),[N]=nums(r[0],1);valid(N,2,200);if(r.length!==N+1)throw Error("Cần N dòng.");const a=r.slice(1).map(s=>nums(s,N));for(const row of a)row.forEach(x=>valid(x,1,100000));return {N,a}}
function matrixScene(v,a,info={}){
 let z=shell("THẢM HỌA TIẾT · ĐỐI XỨNG CHÉO CHÍNH","So từng cặp đối xứng (i,j) và (j,i), không cần so hai lần",P.teal);
 z+=chip(24,66,190,"BẬC MA TRẬN",v.N,P.blue)+chip(225,66,190,"CẶP ĐÃ SO",v.xet??"—",P.violet)+chip(426,66,190,"ĐỐI XỨNG",v.doi_xung===undefined?"—":v.doi_xung?"CHƯA LỆCH":"LỆCH",v.doi_xung===false?P.red:P.teal);
 z+=r(24,126,592,142,"#fff","#c4dce7",15);
 let ids;if(v.N<=4)ids=Array.from({length:v.N},(_,i)=>i);else{const s=new Set([0,v.N-1]);for(const i of [v.i,v.j,1,2])if(Number.isInteger(i)&&i>=0&&i<v.N&&s.size<4)s.add(i);ids=[...s].sort((x,y)=>x-y)}
 const d=26,x0=105,y0=150;
 for(let k=0;k<ids.length;k++){z+=t(x0+k*d+d/2,y0-5,ids[k],9,P.muted,"middle")+t(x0-5,y0+k*d+17,ids[k],9,P.muted,"end");}
 for(let r=0;r<ids.length;r++)for(let c=0;c<ids.length;c++){const i=ids[r],j=ids[c],active=(i===v.i&&j===v.j)||(i===v.j&&j===v.i),diag=i===j,read=a[i]!==undefined;
 z+=rRect(x0+c*d,y0+r*d,d-1,d-1,active?(v.doi_xung===false?"#fbe1e5":"#d5f1e5"):diag?"#e5d9f1":"#e8f0f6",active?P.teal:"#b9cdda");
 if(read)z+=t(x0+c*d+d/2,y0+r*d+17,a[i][j],String(a[i][j]).length>4?6:9,P.ink,"middle");}
 function rRect(x,y,w,h,fill,stroke){return r(x,y,w,h,fill,stroke,2)}
 if(v.i!==undefined&&a[v.i]&&a[v.j]){z+=t(305,153,"CẶP ĐANG SO (0-BASED)",11,P.muted)+t(305,182,"a["+v.i+"]["+v.j+"] = "+a[v.i][v.j],15,P.blue)+t(305,207,"a["+v.j+"]["+v.i+"] = "+a[v.j][v.i],15,P.teal)+t(305,238,a[v.i][v.j]===a[v.j][v.i]?"Bằng nhau":"Khác nhau",14,a[v.i][v.j]===a[v.j][v.i]?P.teal:P.red);}
 else z+=t(305,205,"Chuẩn bị so cặp qua đường chéo.",12,P.muted);
 z+=t(166,263,v.N>4?"Trích chỉ số thật":"Toàn bộ ma trận",10,P.muted,"middle");
 return z+bottom(info.final?"In "+v.output+".":v.N>4?"Chỉ hiện tối đa 4 hàng/cột được chọn; không cắt dữ liệu khi kiểm.":"Ô tím thuộc đường chéo chính, luôn bằng chính nó.",P.teal)
}
const LH068={
 metric:{key:"xet",label:"Số cặp đã kiểm tra"},hook:"Đối chiếu từng cặp qua đường chéo chính; chỉ một cặp lệch là NO.",
 concept:[{title:"Đối xứng chéo chính",text:"Ô hàng i, cột j phản chiếu sang hàng j, cột i. Đường chéo chính i=j không cần kiểm vì là cùng một ô."},{title:"Chỉ kiểm nửa trên",text:"So j>i là đủ. Nếu a[i][j]=a[j][i], kiểm lại theo thứ tự ngược chỉ lặp phép so."},{title:"Dừng khi phát hiện lệch",text:"Khởi tạo True; nếu một cặp khác nhau đặt False, dừng cả hai vòng. In YES chỉ khi không có cặp lệch."}],
 strategy:[{title:"Đọc ma trận",text:"Đọc N rồi N dòng, lưu thành danh sách hai chiều.",formula:"bang=[]; bang.append(list(map(int,input().split())))"},{title:"So từng cặp",text:"Vòng i, vòng j từ i+1 đến N−1.",formula:"if bang[i][j] != bang[j][i]: doi_xung=False; break"},{title:"Dừng ngoài và in",text:"Nếu đã False, dừng vòng ngoài; in YES hoặc NO.",formula:"if not doi_xung: break"}],
 python:'N = int(input())\nbang = []\nfor k in range(N):\n    bang.append(list(map(int, input().split())))\ndoi_xung = True\nfor i in range(N):\n    for j in range(i+1, N):\n        if bang[i][j] != bang[j][i]:\n            doi_xung = False\n            break\n    if not doi_xung:\n        break\nif doi_xung:\n    print("YES")\nelse:\n    print("NO")',
 parse:matrixParse,
 trace({N,a}){matrixParse(N+"\n"+a.map(r=>r.join(" ")).join("\n"));const v={N},frames=[];let b=[];const add=(ln,title,detail,info={})=>frames.push(frame(ln,title,detail,v,matrixScene(v,b,info)));add(1,"Đọc N",`Bảng ${N}×${N}.`);v.bang="[]";add(2,"Tạo bảng","Chưa đọc hàng nào.");for(let k=0;k<N;k++){b.push(a[k]);if(choose(k+1,N)){v.k=k;v.bang=(k+1)+" hàng đã đọc";add(4,"Đọc hàng "+(k+1),`Đã đọc đủ ${k+1}/${N} hàng.`);}}
 v.doi_xung=true;v.xet=0;add(5,"Khởi tạo cờ","Chưa phát hiện lệch.");const total=N*(N-1)/2;let prev=0;
 outer:for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){v.i=i;v.j=j;v.xet++;if(a[i][j]!==a[j][i]){v.doi_xung=false;add(9,"Phát hiện lệch",`Cặp (${i},${j}) và (${j},${i}) khác nhau; dừng.`);break outer}
 if(choose(v.xet,total)){const gap=v.xet-prev-1;add(8,"So cặp "+v.xet,(gap?"Đã kiểm đủ "+gap+" cặp giữa các khung; ":"")+`a[${i}][${j}]=a[${j}][${i}]=${a[i][j]}.`);prev=v.xet}}
 const output=v.doi_xung?"YES":"NO";v.output=output;add(v.doi_xung?14:16,"In kết quả",`In ${output}.`,{final:true});return {output,frames};},
 quiz:[{prompt:"Ví dụ 1: a[0][1] và a[1][0] bằng bao nhiêu?",answer:"5",why:"Cùng bằng 5."},{prompt:"Ô a[1][1] cần đối chiếu với ô nào?",answer:"a[1][1]",why:"Nằm trên đường chéo, bằng chính nó."},{prompt:"Ví dụ 1 in gì?",answer:"YES",why:"Cả ba cặp ngoài chéo đều khớp."}],
 mistake:{wrong:"if bang[i][i] == bang[j][j]:",why:"So hai ô trên chéo, không phải cặp đối xứng.",input:"2\n1 2\n3 1",wrongOutput:"YES"},
 challenge:{input:"2\n1 8\n8 2",output:"YES",why:"Hai ô ngoài chéo cùng 8."},
 tests:[test("3\n1 5 9\n5 2 7\n9 7 4","YES","Ví dụ 1."),test("3\n4 2 8\n2 6 3\n8 5 1","NO","Ví dụ 2."),test("2\n1 8\n8 2","YES","Biên N=2."),test("2\n1 2\n3 1","NO","Lệch đầu."),test("2\n1 1\n1 100000","YES","Chéo có thể khác."),test("3\n1 2 3\n2 1 4\n3 4 1","YES","Đối xứng."),test("3\n1 2 3\n2 1 4\n3 5 1","NO","Lệch cuối."),test("2\n100000 100000\n100000 100000","YES","Biên giá trị."),test("2\n1 100000\n1 1","NO","Lệch lớn."),test("3\n1 9 1\n9 1 2\n1 2 1","YES","Chéo chính đúng.")]
};
function bakeParse(raw){const r=rows(raw);if(r.length!==1)throw Error("Cần một dòng.");const [N,P1,P2,P3]=nums(r[0],4);[N,P1,P2,P3].forEach(x=>valid(x,1,100000));if(P1>=6*P2||P2>=5*P3)throw Error("Không thỏa ưu đãi theo đề.");return {N,P1,P2,P3}}
function bakeScene(v,fin=false){
 let a=shell("TIỆM BÁNH · MUA NHIỀU NHẤT","Ưu tiên hộp lớn, dùng tiền dư cho hộp nhỏ và bánh lẻ",P.violet);
 a+=chip(24,66,190,"TIỀN BAN ĐẦU",v.N,P.blue)+chip(225,66,190,"TIỀN DƯ",v.du??"—",P.teal)+chip(426,66,190,"TỔNG BÁNH",v.tong??"—",P.violet);
 const data=[[30,v.P1,v.hop1,P.teal],[5,v.P2,v.hop2,P.blue],[1,v.P3,v.le,P.violet]];
 data.forEach(([n,p,c,col],i)=>{const x=24+i*201;a+=r(x,126,190,142,"#fff","#c4dce7",12)+t(x+95,146,i===0?"HỘP LỚN":i===1?"HỘP NHỎ":"BÁNH LẺ",11,col,"middle")+r(x+40,157,110,44,"#f5e7d6","#bc976e",7);
 for(let j=0;j<Math.min(n,5);j++)a+=`<circle cx="${x+54+j*20}" cy="179" r="7" fill="#f9d190" stroke="#b78346"/>`;
 a+=t(x+95,218,n+" bánh / "+p+" nghìn",11,P.muted,"middle")+t(x+95,240,c??"—",21,col,"middle",850)+t(x+95,258,i===2?"cái đã mua":"hộp đã mua",10,P.muted,"middle")});
 return a+bottom(fin?"In "+v.tong+" chiếc bánh.":v.du!==undefined?"Chỉ dùng tiền còn lại, không vượt ngân sách.":"Mỗi hộp minh họa tượng trưng; số bánh thật ghi trên nhãn.",P.violet)
}
const TU001={
 metric:{key:"tong",label:"Tổng số bánh mua được"},hook:"Ưu tiên hộp lớn và hộp nhỏ vì cùng số bánh thì gói lớn luôn rẻ hơn.",
 concept:[{title:"Đổi cách mua không giảm số bánh",text:"5 bánh lẻ đổi thành 1 hộp nhỏ, giá P2<5P3, tiết kiệm tiền. 6 hộp nhỏ đổi thành 1 hộp lớn, giá P1<6P2, cũng tiết kiệm."},{title:"Vì sao mua hộp lớn tối đa?",text:"Có thể đổi mọi cách mua tối ưu để còn tối đa 5 hộp nhỏ và 4 bánh lẻ (tức ≤29 bánh ngoài hộp lớn), vẫn giữ số bánh và không tăng tiền. Nếu số hộp lớn ít hơn N//P1, cách đó có ít hơn 30×(N//P1) bánh, thua cách mua tối đa hộp lớn."},{title:"Tiếp tục với tiền dư",text:"Khi đã mua tối đa hộp lớn, áp dụng tương tự cho hộp nhỏ: tối đa 4 bánh lẻ ngoài hộp nhỏ. Cuối cùng mua lẻ bằng số tiền dư. Không bắt buộc dùng hết tiền."}],
 strategy:[{title:"Mua hộp lớn",text:"Chia nguyên N cho P1 rồi lấy dư.",formula:"hop1=N//P1; du=N%P1"},{title:"Mua hộp nhỏ",text:"Chia phần dư cho P2 rồi lấy dư tiếp.",formula:"hop2=du//P2; du=du%P2"},{title:"Mua lẻ và in",text:"Mua lẻ bằng du//P3, cộng 30×hop1+5×hop2+le.",formula:"tong=30*hop1+5*hop2+le; print(tong)"}],
 python:"N, P1, P2, P3 = map(int, input().split())\nhop1 = N // P1\ndu = N % P1\nhop2 = du // P2\ndu = du % P2\nle = du // P3\ndu = du % P3\ntong = 30*hop1 + 5*hop2 + le\nprint(tong)",
 parse:bakeParse,
 trace({N,P1,P2,P3}){bakeParse([N,P1,P2,P3].join(" "));const v={N,P1,P2,P3},frames=[];const add=(ln,title,detail,fin=false)=>frames.push(frame(ln,title,detail,v,bakeScene(v,fin)));add(1,"Đọc tiền và giá",`N=${N}; giá ${P1}, ${P2}, ${P3} nghìn.`);v.hop1=Math.floor(N/P1);add(2,"Mua hộp lớn",`${N}//${P1}=${v.hop1} hộp.`);v.du=N%P1;add(3,"Tính tiền dư",`Còn ${v.du} nghìn.`);v.hop2=Math.floor(v.du/P2);add(4,"Mua hộp nhỏ",`Mua ${v.hop2} hộp.`);v.du%=P2;add(5,"Tiền dư sau hộp nhỏ",`Còn ${v.du} nghìn.`);v.le=Math.floor(v.du/P3);add(6,"Mua bánh lẻ",`Mua ${v.le} bánh.`);v.du%=P3;add(7,"Tiền dư cuối",`Còn ${v.du} nghìn, có thể không tiêu hết.`);v.tong=30*v.hop1+5*v.hop2+v.le;add(8,"Cộng tổng bánh",`30×${v.hop1}+5×${v.hop2}+${v.le}=${v.tong}.`);const output=String(v.tong);v.output=output;add(9,"In số bánh",`In ${output}.`,true);return {output,frames};},
 quiz:[{prompt:"Ví dụ 1 mua mấy hộp lớn?",answer:"2",why:"127//50=2."},{prompt:"Tiền còn lại sau hộp lớn?",answer:"27",why:"127%50=27."},{prompt:"Tổng số bánh cần in?",answer:"72",why:"60+10+2=72."}],
 mistake:{wrong:"tong=N//P3",why:"Chỉ mua lẻ mất ưu đãi của hộp.",input:"127 50 10 3",wrongOutput:"42"},
 challenge:{input:"8 5 2 1",output:"36",why:"1 hộp lớn 30, 1 hộp nhỏ 5, 1 lẻ."},
 tests:[test("127 50 10 3","72","Ví dụ 1."),test("85 60 12 4","40","Ví dụ 2."),test("1 5 2 2","0","Không đủ tiền."),test("2 5 2 1","5","Đúng hộp nhỏ."),test("5 5 2 1","30","Đúng hộp lớn."),test("8 5 2 1","36","Cả ba loại."),test("100000 1 1 1","3000000","Biên tiền, giá 1."),test("1 1 100000 100000","30","Hộp lớn rẻ hơn cả lẻ."),test("9 11 2 1","21","Chưa đủ hộp lớn."),test("10 11 2 1","25","Dùng hết cho hộp nhỏ.")]
};
function readingParse(raw){const r=rows(raw);if(r.length!==1)throw Error("Cần một dòng.");const [P,B]=nums(r[0],2);return {P:valid(P,1,5000),B:valid(B,1,50)}}
function readingScene(v,fin=false){
 let a=shell("THƯ VIỆN · XẾP LOẠI ĐỌC SÁCH","Xét từ mức cao xuống thấp; đạt mức đầu tiên thì dừng",P.teal);
 a+=chip(24,66,190,"SỐ TRANG P",v.P,P.blue)+chip(225,66,190,"SỐ QUYỂN B",v.B,P.violet)+chip(426,66,190,"XẾP LOẠI",v.output??"—",P.teal);
 const labels=["XUAT_SAC","KHA","DAT","CAN_CO_GANG"],terms=["P≥500 VÀ B≥5","P≥300 HOẶC B≥3","P≥100","Còn lại"];
 for(let i=0;i<4;i++){const y=130+i*33,col=v.output===labels[i]?P.teal:P.blue;a+=r(24,y,592,29,v.output===labels[i]?"#d3f1e5":"#eaf1f7",col,7)+t(39,y+19,labels[i],12,col)+t(243,y+19,terms[i],12,P.ink)+t(592,y+19,v.output===labels[i]?"CHỌN":"",10,col,"end");}
 return a+bottom(fin?"In "+v.output+".":"Thứ tự kiểm tra chính là thứ tự ưu tiên xếp loại.",P.teal)
}
const TT076={
 metric:{key:"P",label:"Số trang đã đọc"},hook:"Kiểm tra mức cao nhất trước, rồi mới xét các mức tiếp theo.",
 concept:[{title:"Xuất sắc cần cả hai",text:"P≥500 và B≥5: hai điều kiện phải cùng đúng (and). Nếu thiếu một điều kiện thì chưa xuất sắc."},{title:"Khá cần ít nhất một",text:"Nếu không xuất sắc, P≥300 hoặc B≥3 là đủ để khá (or). Có thể đạt cả hai nhưng vẫn chỉ chọn một mức."},{title:"Đạt hoặc cần cố gắng",text:"Nếu chưa đạt hai mức trước, P≥100 thì DAT, còn lại CAN_CO_GANG. Dùng if/elif/else để ưu tiên đúng."}],
 strategy:[{title:"Đọc P,B",text:"Hai số trên một dòng.",formula:"P,B=map(int,input().split())"},{"title":"Hai mức đầu","text":"Xét and trước rồi or.",formula:"if P>=500 and B>=5: ...; elif P>=300 or B>=3: ..."},{"title":"Mức còn lại","text":"Nếu chưa thuộc mức trước, kiểm P≥100, rồi else.",formula:'elif P>=100: print("DAT"); else: print("CAN_CO_GANG")'}],
 python:'P, B = map(int, input().split())\nif P >= 500 and B >= 5:\n    print("XUAT_SAC")\nelif P >= 300 or B >= 3:\n    print("KHA")\nelif P >= 100:\n    print("DAT")\nelse:\n    print("CAN_CO_GANG")',
 parse:readingParse,
 trace({P,B}){readingParse(P+" "+B);const v={P,B},frames=[];const add=(ln,title,detail,fin=false)=>frames.push(frame(ln,title,detail,v,readingScene(v,fin)));add(1,"Đọc số trang và sách",`P=${P}, B=${B}.`);let output,ln;if(P>=500&&B>=5){output="XUAT_SAC";ln=3}else if(P>=300||B>=3){output="KHA";ln=5}else if(P>=100){output="DAT";ln=7}else{output="CAN_CO_GANG";ln=9}v.output=output;add(ln,"Chọn mức đầu tiên đạt",`Kiểm tra từ trên xuống, in ${output}.`,true);return {output,frames};},
 quiz:[{prompt:"Ví dụ 1: P=620 đạt 500 chưa?",answer:"Có",why:"620≥500."},{prompt:"B=6 đạt 5 chưa?",answer:"Có",why:"6≥5."},{prompt:"Mức cần in?",answer:"XUAT_SAC",why:"Cả hai điều kiện cùng đúng."}],
 mistake:{wrong:'if P>=500 or B>=5: print("XUAT_SAC")',why:"Xuất sắc đòi cả hai, không phải một.",input:"500 1",wrongOutput:"XUAT_SAC"},
 challenge:{input:"99 3",output:"KHA",why:"B≥3 đủ khá dù số trang ít."},
 tests:[test("620 6","XUAT_SAC","Ví dụ 1."),test("280 4","KHA","Ví dụ 2."),test("500 5","XUAT_SAC","Đúng hai ngưỡng."),test("500 1","KHA","Chỉ trang cao."),test("499 5","KHA","Thiếu 500."),test("300 1","KHA","Đúng ngưỡng khá."),test("99 3","KHA","Chỉ số sách đủ."),test("100 1","DAT","Đúng 100."),test("99 2","CAN_CO_GANG","Chưa đạt."),test("5000 50","XUAT_SAC","Biên lớn.")]
};
function unitsParse(raw){const r=rows(raw);if(r.length!==1)throw Error("Cần một dòng.");const [N,D]=nums(r[0],2);return {N:valid(N,1,5000),D:valid(D,0,9)}}
function unitsScene(v,hist,fin=false){
 let a=shell("SÂN KHẤU · CẶP CÙNG TỔNG","Chọn a dương, a≤b=N−a và hàng đơn vị bằng D",P.violet);
 a+=chip(24,66,190,"TỔNG N",v.N,P.blue)+chip(225,66,190,"HÀNG ĐƠN VỊ D",v.D,P.teal)+chip(426,66,190,"SỐ CÁCH",v.dem??"—",P.violet);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 a+=t(42,149,"GIỚI HẠN a ≤ "+(v.gioi??"—"),12,P.muted);
 const count=hist.length,dx=Math.min(87,490/Math.max(1,count-1)),x0=320-dx*(count-1)/2;
 for(const [j,x]of hist.entries()){const cx=x0+j*dx;a+=r(cx-38,158,76,31,"#d9f1e5",P.teal,6)+t(cx,179,x,14,P.teal,"middle")+r(cx-38,203,76,31,"#e1ebfa",P.blue,6)+t(cx,224,v.N-x,13,P.blue,"middle");if(j+1<count)a+=t(cx+dx/2,179,"+10",9,P.muted,"middle");}
 a+=t(320,258,count?"Hàng trên a; hàng dưới b=N−a · các cặp vừa đếm.":"Chưa có cặp hợp lệ.",11,P.muted,"middle");
 return a+bottom(fin?"In "+v.dem+" cách.":v.a!==undefined?"a đang xét: "+v.a+"; chỉ đếm nếu a≤N//2.":"D=0: số dương nhỏ nhất là 10, không phải 0.",P.violet)
}
const SH142={
 metric:{key:"dem",label:"Số cặp đã đếm"},hook:"Các số có hàng đơn vị D cách nhau 10; chỉ đếm tới N//2.",
 concept:[{title:"Giới hạn a",text:"b=N−a, yêu cầu a≤b tương đương a≤N//2. Chọn a dương thì b cũng dương."},{title:"Bắt đầu đúng",text:"D khác 0 thì số dương nhỏ nhất tận cùng D là D. D=0 thì bắt đầu 10, không chọn 0."},{title:"Nhảy 10",text:"Mọi số tận cùng D tiếp theo lớn hơn 10. Duyệt nhảy 10 đến khi vượt N//2, mỗi a tạo duy nhất một b."}],
 strategy:[{title:"Đọc N,D và giới hạn",text:"Đọc hai số, đặt gioi=N//2.",formula:"gioi=N//2"},{"title":"Chọn a đầu tiên","text":"Nếu D=0 đặt a=10, nếu khác 0 đặt a=D.",formula:"a=D; if a==0: a=10"},{"title":"Đếm và in","text":"Khi a≤gioi tăng dem, tăng a 10. In dem.",formula:"while a<=gioi: dem+=1; a+=10"}],
 python:"N, D = map(int, input().split())\ngioi = N // 2\na = D\nif a == 0:\n    a = 10\ndem = 0\nwhile a <= gioi:\n    dem += 1\n    a += 10\nprint(dem)",
 parse:unitsParse,
 trace({N,D}){unitsParse(N+" "+D);const v={N,D},frames=[],hist=[];const add=(ln,title,detail,fin=false)=>frames.push(frame(ln,title,detail,v,unitsScene(v,hist,fin)));add(1,"Đọc N,D",`N=${N}, D=${D}.`);v.gioi=Math.floor(N/2);add(2,"Tìm giới hạn",`a≤${v.gioi}.`);v.a=D;add(3,"Đặt theo D",`a=${D}.`);if(v.a===0){v.a=10;add(5,"Chuyển sang số dương","D=0, số dương đầu tiên là 10.");}v.dem=0;add(6,"Khởi tạo đếm","dem=0.");let prev=0;
 while(v.a<=v.gioi){const x=v.a;v.dem++;hist.push(x);if(hist.length>6)hist.shift();if(choose(v.dem,Math.floor(v.gioi/10)+1)){const gap=v.dem-prev-1;add(8,"Đếm cặp",(gap?"Đã đếm đủ "+gap+" cặp giữa các khung; ":"")+`a=${x}, b=${N-x}, đếm ${v.dem}.`);prev=v.dem}v.a+=10;}
 const output=String(v.dem);v.output=output;add(10,"In số cách",`In ${output}.`,true);return {output,frames};},
 quiz:[{prompt:"Ví dụ 1: N=4 thì a≤mấy?",answer:"2",why:"4//2=2."},{prompt:"Số dương đầu tiên tận cùng 2?",answer:"2",why:"D=2."},{prompt:"Có bao nhiêu cách?",answer:"1",why:"Chỉ a=2, b=2."}],
 mistake:{wrong:"a = D",why:"Nếu D=0 thì sẽ đếm a=0, không phải số nguyên dương.",input:"1 0",wrongOutput:"1"},
 challenge:{input:"40 0",output:"2",why:"a=10 hoặc 20, b tương ứng 30 hoặc 20."},
 tests:[test("4 2","1","Ví dụ 1."),test("24 2","2","Ví dụ 2."),test("1 0","0","Không có a dương."),test("2 1","1","Cặp 1,1."),test("20 0","1","a=10."),test("19 0","0","Chưa đến 10."),test("40 0","2","10 và 20."),test("5000 0","250","Biên lớn D=0."),test("5000 9","250","Biên lớn D=9."),test("10 9","0","D vượt giới hạn.")]
};
const lessons={LH068,TU001,TT076,SH142};if(typeof module!=="undefined"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS||(root.GMDT_LESSONS={}),lessons);
})(typeof window!=="undefined"?window:globalThis);
