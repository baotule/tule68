/* GIẢI MÃ ĐỀ THI Bảng A · Trang 44. Bốn mô hình SVG gốc, trạng thái từ lời giải. */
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
function queenParse(raw){const a=rows(raw);if(a.length!==3)throw Error("Cần ba dòng.");const [N]=nums(a[0],1);valid(N,2,10000);const [r1,c1]=nums(a[1],2),[r2,c2]=nums(a[2],2);[r1,c1,r2,c2].forEach(x=>valid(x,1,N));if(r1===r2&&c1===c2)throw Error("Hai ô phải khác nhau.");return{N,r1,c1,r2,c2}}
function queenScene(v,final=false){
 let a=shell("BÀN CỜ · HAI QUÂN HẬU","Cùng hàng, cột hoặc đúng đường chéo",P.violet);
 a+=chip(24,66,190,"LỆCH HÀNG",v.dr??"—",P.blue)+chip(225,66,190,"LỆCH CỘT",v.dc??"—",P.teal)+chip(426,66,190,"KẾT QUẢ",v.output??"—",P.violet);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 const N=v.N,x=65,y=140,w=115,S=Math.min(N,10),sz=w/S;for(let i=0;i<S;i++)for(let j=0;j<S;j++)a+=r(x+j*sz,y+i*sz,sz,sz,(i+j)%2?"#b0c8dc":"#e7edf3","none",0);
 const pos=(rr,cc)=>[x+(cc-.5)*w/N,y+(rr-.5)*w/N];
 if(v.r1!==undefined){const [px,py]=pos(v.r1,v.c1);if(v.r2!==undefined){const [qx,qy]=pos(v.r2,v.c2);if(v.dr!==undefined&&v.dc!==undefined)a+=mark(`M${px} ${py} L${qx} ${qy}`,v.dr===0||v.dc===0||v.dr===v.dc?P.teal:P.red,2.4);a+=`<circle cx="${qx}" cy="${qy}" r="${N<=10?Math.min(8,sz/2-1):3}" fill="#ac3f4c" stroke="#fff"/>`}
 a+=`<circle cx="${px}" cy="${py}" r="${N<=10?Math.min(8,sz/2-1):3}" fill="#295baf" stroke="#fff"/>`;a+=t(205,156,"Hậu 1: ("+v.r1+", "+v.c1+")",15,P.blue);}
 if(v.r2!==undefined)a+=t(205,179,"Hậu 2: ("+v.r2+", "+v.c2+")",15,P.red);
 a+=t(205,204,N+" × "+N+" ô"+(N>10?" · Lưới thu gọn":" "),12,P.muted);
 if(v.dr!==undefined&&v.dc!==undefined)a+=t(205,231,v.dr===0?"Cùng hàng":v.dc===0?"Cùng cột":v.dr===v.dc?"Cùng đường chéo":"Không cùng hàng/cột/chéo",16,P.teal);
 return a+bottom(final?"In "+v.output+".":"Chấm màu chỉ vị trí tọa độ; không có quân cản.",P.violet)
}
const LH006={
 metric:{key:"dr",label:"Độ lệch hàng"},hook:"So sánh tọa độ thay vì dựng và duyệt cả bàn cờ.",
 concept:[{title:"Cùng hàng hoặc cột",text:"Hậu đi ngang nếu hai hàng bằng nhau; đi dọc nếu hai cột bằng nhau."},{title:"Đường chéo",text:"Hai ô nằm trên một đường chéo khi độ lệch hàng bằng độ lệch cột. Dùng abs để xét cả hai hướng."},{title:"Bàn cờ trống",text:"Chỉ có hai quân ở ô khác nhau, không có quân cản nên một trong ba điều kiện là đủ."}],
 strategy:[{title:"Đọc",text:"Đọc N rồi tọa độ hai quân theo hai dòng.",formula:"r1,c1=map(int,input().split())"},{title:"Tính độ lệch",text:"Lấy hiệu tuyệt đối theo hàng và cột.",formula:"dr=abs(r1-r2); dc=abs(c1-c2)"},{title:"Kiểm tra",text:"Nếu cùng hàng, cột hoặc lệch bằng nhau in YES, còn lại NO.",formula:"dr==0 or dc==0 or dr==dc"}],
 python:"N = int(input())\nr1, c1 = map(int, input().split())\nr2, c2 = map(int, input().split())\ndr = abs(r1-r2)\ndc = abs(c1-c2)\nif dr == 0 or dc == 0 or dr == dc:\n    print('YES')\nelse:\n    print('NO')",
 parse:queenParse,
 trace(p){const {N,r1,c1,r2,c2}=p;queenParse(N+"\n"+r1+" "+c1+"\n"+r2+" "+c2);const v={N},frames=[];const add=(ln,tt,d,f=false)=>frames.push(frame(ln,tt,d,v,queenScene(v,f)));add(1,"Đọc kích thước","N="+N+".");Object.assign(v,{r1,c1});add(2,"Đặt hậu 1",r1+", "+c1+".");Object.assign(v,{r2,c2});add(3,"Đặt hậu 2",r2+", "+c2+".");v.dr=Math.abs(r1-r2);add(4,"Lệch hàng","dr="+v.dr+".");v.dc=Math.abs(c1-c2);add(5,"Lệch cột","dc="+v.dc+".");add(6,"Kiểm tra","Một trong ba điều kiện là đủ.");const output=v.dr===0||v.dc===0||v.dr===v.dc?"YES":"NO";v.output=output;add(output==="YES"?7:9,"In kết quả",output,true);return{output,frames}},
 quiz:[{prompt:"Ví dụ 1 lệch hàng bao nhiêu?",answer:"3",why:"|2−5|=3."},{prompt:"Lệch cột bao nhiêu?",answer:"3",why:"|3−6|=3."},{prompt:"Hai hậu ăn nhau?",answer:"YES",why:"Hai độ lệch bằng nhau."}],
 mistake:{wrong:"r1-r2==c1-c2",why:"Bỏ sót đường chéo có hiệu trái dấu.",input:"8\n1 8\n8 1",wrongOutput:"NO"},
 challenge:{input:"10000\n1 10000\n10000 1",output:"YES",why:"Hai độ lệch cùng 9999."},
 tests:[test("8\n2 3\n5 6","YES","Ví dụ 1"),test("8\n1 1\n3 4","NO","Ví dụ 2"),test("2\n1 1\n2 2","YES","Đường chéo"),test("2\n1 1\n1 2","YES","Cùng hàng"),test("2\n1 2\n2 2","YES","Cùng cột"),test("8\n1 8\n8 1","YES","Chéo ngược"),test("3\n3 1\n1 2","NO","Lệch khác nhau"),test("10000\n1 10000\n10000 1","YES","Biên lớn"),test("10000\n1 1\n10000 9999","NO","Lệch một"),test("8\n8 8\n1 8","YES","Cột ngược")]
};
function milkParse(raw){const a=rows(raw);if(a.length!==3)throw Error("Cần ba dòng.");const [N]=nums(a[0],1);valid(N,1,10000);const A=nums(a[1],N),B=nums(a[2],N);for(const x of A.concat(B))valid(x,1,1000000);return{N,A,B}}
function milkScene(v,info={}){
 let a=shell("KHAY SỮA · GHÉP CỐC","Ghép từng cặp theo dung tích tăng dần",P.teal);
 a+=chip(24,66,190,"CẶP ĐÃ XÉT",v.xet??"—",P.blue)+chip(225,66,190,"HỘP ĐANG XÉT",v.hop??"—",P.violet)+chip(426,66,190,"CỐC ĐANG XÉT",v.coc??"—",P.teal);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 if(v.hop!==undefined){const H=v.hop,C=v.coc,scale=Math.max(H,C),h1=60*H/scale,h2=60*C/scale;
 a+=r(93,153,100,82,"#e4edf7",P.blue,5)+r(103,225-h1,80,h1,"#a5c6e3","none",3)+t(143,248,"Hộp "+H,13,P.blue,"middle")+r(446,225-h2,100,h2,"#e5f2eb",P.teal,6)+r(456,225-Math.min(h1,h2),80,Math.min(h1,h2),"#abdcc6","none",3)+t(496,248,"Cốc "+C,13,P.teal,"middle")+mark("M208 192 H432 l-12 -9 M432 192 l-12 9",H<=C?P.teal:P.red)+t(320,175,H<=C?"VỪA CỐC":"BỊ TRÀN",17,H<=C?P.teal:P.red,"middle")+t(320,220,H<=C?"Dư "+(C-H):"Thiếu "+(H-C),13,P.muted,"middle")}
 else a+=t(320,194,v.sorted?"Hai dãy đã sắp tăng.":"Đọc "+v.N+" hộp và "+v.N+" cốc.",16,P.muted,"middle");
 return a+bottom(info.final?"In "+v.output+".":"Dung tích hộp ≤ sức chứa cốc thì ghép được.");
}
const TU018={
 metric:{key:"xet",label:"Số cặp đã xét"},hook:"Sắp cả hai dãy tăng rồi ghép nhỏ với nhỏ; một cặp tràn là không thể.",
 concept:[{title:"Ghép một-một",text:"Mỗi hộp phải rót hết vào một cốc riêng. Không chia hộp cho nhiều cốc."},{title:"Sắp tăng",text:"Ghép hộp nhỏ nhất với cốc nhỏ nhất. Nếu một cách ghép hợp lệ dùng hộp nhỏ nhất vào cốc lớn hơn, có thể đổi hộp đang ở cốc nhỏ hơn sang cốc lớn ấy mà vẫn vừa."},{title:"Cặp thất bại",text:"Nếu hộp nhỏ nhất còn lại lớn hơn cốc nhỏ nhất còn lại thì không hộp còn lại nào vừa cốc đó. Không có cách ghép đủ."}],
 strategy:[{title:"Đọc",text:"Đọc N, dãy hộp a, dãy cốc b.",formula:"a=list(map(int,input().split()))"},{title:"Sắp hai dãy",text:"Sắp tăng dần cả a và b.",formula:"a.sort(); b.sort()"},{"title":"Ghép và dừng","text":"Nếu a[i]>b[i] đánh dấu False rồi break. In YES hoặc NO.",formula:"if a[i]>b[i]: ok=False; break"}],
 python:"N = int(input())\na = list(map(int, input().split()))\nb = list(map(int, input().split()))\na.sort()\nb.sort()\nok = True\nfor i in range(N):\n    if a[i] > b[i]:\n        ok = False\n        break\nif ok:\n    print('YES')\nelse:\n    print('NO')",
 parse:milkParse,
 trace({N,A,B}){milkParse(N+"\n"+A.join(" ")+"\n"+B.join(" "));const v={N},frames=[];const add=(ln,tt,d,i={})=>frames.push(frame(ln,tt,d,v,milkScene(v,i)));add(1,"Đọc số cặp","N="+N+".");v.a=excerpt(A);add(2,"Đọc hộp","Đủ N hộp.");v.b=excerpt(B);add(3,"Đọc cốc","Đủ N cốc.");const a=A.slice().sort((x,y)=>x-y);v.a=excerpt(a);add(4,"Sắp hộp","Thứ tự tăng.");const b=B.slice().sort((x,y)=>x-y);v.b=excerpt(b);v.sorted=true;add(5,"Sắp cốc","Thứ tự tăng.");v.ok=true;v.xet=0;add(6,"Cờ khả thi","Chưa phát hiện cặp tràn.");let last=0;for(let i=0;i<N;i++){v.i=i;v.hop=a[i];v.coc=b[i];v.xet=i+1;if(choose(i+1,N)||a[i]>b[i]){add(8,"Xét cặp "+(i+1),(i>last?"Đã xét "+(i-last)+" cặp giữa các khung; ":"")+a[i]+(a[i]<=b[i]?" ≤ ":" > ")+b[i]+".");last=i+1}if(a[i]>b[i]){v.ok=false;add(9,"Cặp tràn","Không còn cách ghép đủ.");add(10,"Dừng","Không xét thêm.");break}}const output=v.ok?"YES":"NO";v.output=output;add(v.ok?12:14,"In kết quả",output,{final:true});return{output,frames}},
 quiz:[{prompt:"Hộp nhỏ nhất ví dụ 1?",answer:"120",why:"Sau sắp tăng."},{prompt:"Cốc nhỏ nhất?",answer:"150",why:"120 vừa 150."},{prompt:"Kết quả?",answer:"YES",why:"Ba cặp đều vừa."}],
 mistake:{wrong:"So sánh tổng a và tổng b",why:"Tổng đủ nhưng một hộp có thể lớn hơn mọi cốc.",input:"2\n1 5\n3 3",wrongOutput:"YES"},
 challenge:{input:"4\n6 2 4 1\n5 3 2 6",output:"YES",why:"Sắp tăng: 1≤2,2≤3,4≤5,6≤6."},
 tests:[test("3\n180 250 120\n200 150 250","YES","Ví dụ 1"),test("3\n200 150 300\n250 180 280","NO","Ví dụ 2"),test("1\n1\n1","YES","Một cặp bằng"),test("1\n2\n1","NO","Một cặp tràn"),test("2\n1 5\n3 3","NO","Tổng bằng vẫn tràn"),test("2\n5 1\n1 5","YES","Đổi thứ tự"),test("3\n2 2 2\n2 2 2","YES","Trùng giá trị"),test("3\n2 2 2\n1 3 3","NO","Cốc nhỏ nhất không vừa"),test("1\n1000000\n1000000","YES","Dung tích lớn"),test("4\n6 2 4 1\n5 3 2 6","YES","Trộn")]
};
function rankParse(raw){const [S]=one(raw,1);return{S:valid(S,0,100)}}
const ranks=[[90,100,"GIAI NHAT","Giải nhất"],[75,89,"GIAI NHI","Giải nhì"],[60,74,"GIAI BA","Giải ba"],[45,59,"KHUYEN KHICH","Khuyến khích"],[0,44,"CHUA DAT GIAI","Chưa đạt giải"]];
function rankScene(v,final=false){
 let a=shell("HỘI THI · BẬC GIẢI THƯỞNG","Bảng điểm giả lập theo đúng quy tắc của bài",P.violet);
 a+=chip(24,66,190,"ĐIỂM TỔNG",v.S,P.blue)+chip(225,66,391,"MỨC GIẢI",v.output??"—",P.violet);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 ranks.forEach(([low,hi,code,label],i)=>{const yy=139+25*i,selected=v.output===code,active=v.nguong===low;a+=r(43,yy,554,22,selected?"#cdebdc":active?"#dce9f4":"#eef3f7",selected?P.teal:active?P.blue:"none",5)+t(56,yy+15,low+"–"+hi,12,P.muted)+t(184,yy+15,label,13,selected?P.teal:P.ink)+t(579,yy+15,selected?"ĐÚNG MỨC":active?"ĐANG XÉT":"",11,P.teal,"end")});
 return a+bottom(final?"In "+v.output+".":"Xét ngưỡng từ cao xuống thấp; chỉ nhận một giải.",P.violet);
}
const TT031={
 metric:{key:"S",label:"Điểm tổng kết"},hook:"Xét ngưỡng cao nhất trước, mỗi điểm thuộc đúng một khoảng.",
 concept:[{title:"Ngưỡng bao gồm",text:"90,75,60,45 đều thuộc mức cao bắt đầu tại chính ngưỡng."},{title:"Rẽ nhánh",text:"if-elif-else chỉ chạy nhánh đầu tiên đúng. Xét giảm dần để không lấy nhầm giải thấp hơn."},{title:"Đúng định dạng",text:"In tên giải chữ hoa, không dấu đúng như đề; quy tắc chỉ dùng cho bài tập này."}],
 strategy:[{title:"Đọc",text:"Đọc S, từ 0 đến 100.",formula:"S=int(input())"},{title:"Xét ngưỡng",text:"So sánh lần lượt S với 90,75,60,45.",formula:"if S>=90 ... elif S>=75 ... elif S>=60 ... elif S>=45 ..."},{title:"In",text:"Nhánh cuối dành cho S<45.",formula:"else: print('CHUA DAT GIAI')"}],
 python:"S = int(input())\nif S >= 90:\n    print('GIAI NHAT')\nelif S >= 75:\n    print('GIAI NHI')\nelif S >= 60:\n    print('GIAI BA')\nelif S >= 45:\n    print('KHUYEN KHICH')\nelse:\n    print('CHUA DAT GIAI')",
 parse:rankParse,
 trace({S}){rankParse(String(S));const v={S},frames=[];const add=(ln,tt,d,f=false)=>frames.push(frame(ln,tt,d,v,rankScene(v,f)));add(1,"Đọc điểm","S="+S+".");let j=0;while(j<4){v.nguong=ranks[j][0];add(2+2*j,"Xét ngưỡng "+v.nguong,S>=v.nguong?"Đạt ngưỡng.":"Chưa đạt ngưỡng.");if(S>=v.nguong)break;j++}const output=ranks[j][2];v.nguong=ranks[j][0];v.output=output;add(3+2*j,"In kết quả",output,true);return{output,frames}},
 quiz:[{prompt:"92 có đạt ngưỡng 90 không?",answer:"Có",why:"92≥90."},{prompt:"Cần xét giải nhì tiếp không?",answer:"Không",why:"Nhánh đầu đã đúng."},{prompt:"In gì?",answer:"GIAI NHAT",why:"Chữ hoa, không dấu."}],
 mistake:{wrong:"if S>90",why:"Bỏ sót điểm đúng 90.",input:"90",wrongOutput:"GIAI NHI"},
 challenge:{input:"45",output:"KHUYEN KHICH",why:"Đúng ngưỡng khuyến khích."},
 tests:[test("92","GIAI NHAT","Ví dụ 1"),test("68","GIAI BA","Ví dụ 2"),test("0","CHUA DAT GIAI","Biên dưới"),test("44","CHUA DAT GIAI","Trước 45"),test("45","KHUYEN KHICH","Mốc"),test("59","KHUYEN KHICH","Trước 60"),test("60","GIAI BA","Mốc"),test("74","GIAI BA","Trước 75"),test("75","GIAI NHI","Mốc"),test("89","GIAI NHI","Trước 90"),test("90","GIAI NHAT","Mốc"),test("100","GIAI NHAT","Biên trên")]
};
function pairParse(raw){const [N]=one(raw,1);return{N:valid(N,2,4000)}}
function pairScene(v,final=false){
 let a=shell("CẶP THẺ · HÀNG ĐƠN VỊ","Chỉ xét a<b, a+b=N, chữ số tận cùng khác nhau",P.blue);
 a+=chip(24,66,190,"TỔNG ĐÍCH",v.N,P.blue)+chip(225,66,190,"CẶP ĐÃ XÉT",v.xet??"—",P.violet)+chip(426,66,190,"CẶP HỢP LỆ",v.dem??"—",P.teal);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 if(v.a!==undefined&&v.b!==undefined){const da=v.a%10,db=v.b%10,col=da!==db?P.teal:P.red;a+=r(66,150,182,88,"#e4edf9",P.blue,10)+r(392,150,182,88,"#e7f3e9",P.teal,10)+t(157,181,"a = "+v.a,20,P.blue,"middle")+t(483,181,"b = "+v.b,20,P.teal,"middle")+t(157,218,"Đơn vị: "+da,15,P.blue,"middle")+t(483,218,"Đơn vị: "+db,15,P.teal,"middle")+t(320,189,da!==db?"≠":"=",30,col,"middle")+t(320,220,da!==db?"Đếm":"Bỏ qua",14,col,"middle")}
 else a+=t(320,201,"Chờ xét cặp số.",15,P.muted,"middle");
 return a+bottom(final?"In "+v.output+".":"Mỗi cặp xét đúng một lần, không đếm a=b.");
}
const SH129={
 metric:{key:"dem",label:"Số cặp hợp lệ"},hook:"Chọn a nhỏ hơn nửa N, tính b=N−a, so hai chữ số cuối.",
 concept:[{title:"Tổng cố định",text:"Khi chọn a, b bắt buộc bằng N−a, không cần thử mọi b."},{title:"Không đếm trùng",text:"a<b tương đương 2a<N, nên a chạy từ 1 đến (N−1)//2, bao gồm cận trên."},{title:"Hàng đơn vị",text:"a%10 và b%10 là chữ số hàng đơn vị. Chỉ đếm nếu khác nhau."}],
 strategy:[{title:"Đọc",text:"Đọc N và đặt dem=0.",formula:"N=int(input()); dem=0"},{title:"Duyệt cặp",text:"Thử a từ 1 đến (N−1)//2; b=N−a.",formula:"for a in range(1,(N-1)//2+1): b=N-a"},{title:"So và đếm",text:"Nếu phần dư chia 10 khác nhau thì tăng dem, sau cùng in.",formula:"if a%10!=b%10: dem+=1"}],
 python:"N = int(input())\ndem = 0\nfor a in range(1, (N-1)//2+1):\n    b = N-a\n    if a%10 != b%10:\n        dem += 1\nprint(dem)",
 parse:pairParse,
 trace({N}){pairParse(String(N));const v={N},frames=[];const add=(ln,tt,d,f=false)=>frames.push(frame(ln,tt,d,v,pairScene(v,f)));add(1,"Đọc N","N="+N+".");v.dem=0;v.xet=0;add(2,"Khởi tạo","dem=0.");let last=0;const n=Math.floor((N-1)/2);for(let a=1;a<=n;a++){const b=N-a,diff=a%10!==b%10;Object.assign(v,{a,b,xet:a});if(diff)v.dem++;if(choose(a,n)){add(diff?6:5,"Xét cặp "+a,(a>last+1?"Đã xét "+(a-last-1)+" cặp giữa khung; ":"")+a+"+"+b+"="+N+", đơn vị "+a%10+(diff?" khác ":" bằng ")+b%10+".");last=a}}const output=String(v.dem);v.output=output;add(7,"In kết quả",output,true);return{output,frames}},
 quiz:[{prompt:"Với N=3, chọn a=1 thì b?",answer:"2",why:"3−1=2."},{prompt:"Hai đơn vị khác nhau không?",answer:"Có",why:"1 khác 2."},{prompt:"Có bao nhiêu cặp?",answer:"1",why:"Chỉ (1,2) thỏa a<b."}],
 mistake:{wrong:"for a in range(1,N):",why:"Đếm cả cặp đảo b,a.",input:"5",wrongOutput:"4"},
 challenge:{input:"12",output:"4",why:"Cặp (1,11) cùng đơn vị; (2,10),(3,9),(4,8),(5,7) khác."},
 tests:[test("3","1","Ví dụ 1"),test("5","2","Ví dụ 2"),test("2","0","Không cặp"),test("4","1","Bỏ a=b"),test("12","4","Loại (1,11)"),test("20","8","Loại (5,15)"),test("21","10","N lẻ không trùng đơn vị"),test("10","4","Tổng 10"),test("22","8","Loại (1,21),(6,16)"),test("4000","1600","Biên lớn")]
};
const lessons={LH006,TU018,TT031,SH129};if(typeof module!=="undefined"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS||(root.GMDT_LESSONS={}),lessons);
})(typeof window!=="undefined"?window:globalThis);
