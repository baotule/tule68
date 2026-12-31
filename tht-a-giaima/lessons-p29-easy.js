/* GIẢI MÃ ĐỀ THI Bảng A · Trang 29. Hai mô hình SVG gốc, trạng thái từ lời giải. */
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
function reverseParse(raw){const r=rows(raw);if(r.length!==2)throw Error("Cần hai dòng.");const [N]=nums(r[0],1),[X]=nums(r[1],1);valid(N,1,2000);valid(X,1,N);return {N,X}}
function reverseScene(v,fin=false){
 let a=shell("GÓC TOÁN VUI · VỊ TRÍ SAU LẬT","Dãy 1..N đảo toàn bộ; giá trị X không đổi, chỉ đổi vị trí",P.teal);
 a+=chip(24,66,190,"ĐỘ DÀI N",v.N,P.blue)+chip(225,66,190,"GIÁ TRỊ CẦN TÌM",v.X??"—",P.violet)+chip(426,66,190,"VỊ TRÍ SAU LẬT",v.vitri??"—",P.teal);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 let ids;if(v.N<=8)ids=Array.from({length:v.N},(_,i)=>i+1);else{const s=new Set([1,v.N]);if(v.X!==undefined){s.add(v.X);s.add(v.N+1-v.X)}for(let i of [2,3,v.N-1,v.N-2])if(s.size<8)s.add(i);ids=[...s].sort((x,y)=>x-y)}
 const dx=Math.min(62,435/Math.max(1,ids.length-1)),x0=365-dx*(ids.length-1)/2;
 a+=t(42,165,"GỐC",11,P.blue)+t(42,220,"SAU LẬT",11,P.teal);
 for(const [j,i]of ids.entries()){const x=x0+j*dx,src=i===v.X,dst=v.vitri!==undefined&&i===v.vitri;a+=t(x,145,"#"+i,10,P.muted,"middle")+r(x-27,151,54,34,src?"#e8dcf5":"#e3edf9",src?P.violet:P.blue,6)+t(x,173,i,13,src?P.violet:P.ink,"middle");
 a+=r(x-27,207,54,34,dst?"#d2f1e5":"#e7f2f1",dst?P.teal:"#c4dce7",6)+t(x,229,v.N+1-i,13,dst?P.teal:P.ink,"middle");}
 if(v.vitri!==undefined){const x=x0+ids.indexOf(v.X)*dx,y=x0+ids.indexOf(v.vitri)*dx;a+=mark(`M ${x} 185 Q ${(x+y)/2} 199 ${y} 207`,P.violet,2)}
 a+=t(320,259,v.N>8?"Hiện "+ids.length+"/"+v.N+" vị trí chọn lọc, theo số hiệu thật.":"Hiện toàn bộ dãy gốc và dãy sau lật.",10,P.muted,"middle");
 return a+bottom(fin?"Giá trị "+v.X+" ở vị trí "+v.vitri+".":"Số lớn ở đầu, số nhỏ ở cuối; vị trí tính từ 1.",P.teal)
}
const DL129={
 metric:{key:"vitri",label:"Vị trí mới của X"},hook:"Lật ngược toàn bộ: vị trí thứ X từ đầu trở thành thứ X từ cuối.",
 concept:[{title:"Dãy trước và sau",text:"Trước lật: 1,2,…,N. Sau lật: N,N−1,…,1."},{title:"Hai vị trí đối xứng",text:"Giá trị X ban đầu ở vị trí X. Sau lật, nó ở vị trí N+1−X (đánh số từ 1)."},{"title":"Không cần dựng dãy","text":"Tính trực tiếp vị trí bằng phép trừ; giá trị X vẫn không đổi."}],
 strategy:[{title:"Đọc",text:"Hai dòng riêng N và X.",formula:"N=int(input()); X=int(input())"},{title:"Tính vị trí",text:"Lấy N+1 trừ X.",formula:"vitri=N+1-X"},{title:"In",text:"In vị trí, không in lại giá trị X.",formula:"print(vitri)"}],
 python:"N = int(input())\nX = int(input())\nvitri = N + 1 - X\nprint(vitri)",
 parse:reverseParse,
 trace({N,X}){reverseParse(N+"\n"+X);const v={N},frames=[];const add=(ln,title,detail,fin=false)=>frames.push(frame(ln,title,detail,v,reverseScene(v,fin)));add(1,"Đọc N",`Dãy có ${N} giá trị.`);v.X=X;add(2,"Đọc X",`Tìm vị trí của ${X}.`);v.vitri=N+1-X;add(3,"Tính vị trí sau lật",`${N}+1−${X}=${v.vitri}.`);const output=String(v.vitri);v.output=output;add(4,"In vị trí",`In ${output}.`,true);return {output,frames};},
 quiz:[{prompt:"Ví dụ 1: số 1 ban đầu ở vị trí nào?",answer:"1",why:"Dãy bắt đầu 1."},{prompt:"Sau lật số 1 nằm ở đầu hay cuối?",answer:"Cuối",why:"Dãy đảo toàn bộ."},{prompt:"Vị trí mới là bao nhiêu?",answer:"10",why:"10+1−1=10."}],
 mistake:{wrong:"vitri=N-X",why:"Quên cộng 1 cho vị trí đánh số từ 1.",input:"10\n1",wrongOutput:"9"},
 challenge:{input:"9\n5",output:"5",why:"Vị trí giữa không đổi."},
 tests:[test("10\n1","10","Ví dụ 1."),test("10\n10","1","Ví dụ 2."),test("1\n1","1","Một phần tử."),test("2\n1","2","Hai phần tử."),test("2\n2","1","Cuối thành đầu."),test("9\n5","5","Giữa lẻ."),test("10\n5","6","Gần giữa chẵn."),test("2000\n1","2000","Biên lớn."),test("2000\n2000","1","Biên cuối."),test("2000\n1000","1001","Gần giữa.")]
};
function matchParse(raw){const r=rows(raw);if(r.length!==1)throw Error("Cần một dòng.");const [N,K]=nums(r[0],2);return {N:valid(N,2,10000),K:valid(K,0,1000)}}
function matchScene(v,fin=false){
 let a=shell("SÂN CỎ · VÒNG TRÒN HAI LƯỢT","Mỗi cặp đội gặp đúng hai trận, chung kết cộng thêm K",P.violet);
 a+=chip(24,66,190,"SỐ ĐỘI",v.N,P.blue)+chip(225,66,190,"TRẬN VÒNG BẢNG",v.bang??"—",P.teal)+chip(426,66,190,"TỔNG TRẬN",v.tong??"—",P.violet);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 const n=Math.min(v.N,6),pts=Array.from({length:n},(_,i)=>[176+74*Math.sin(2*Math.PI*i/n),195-48*Math.cos(2*Math.PI*i/n)]);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)a+=line(...pts[i],...pts[j],"#b6cbd8",1);
 pts.forEach(([x,y],i)=>{a+=`<circle cx="${x}" cy="${y}" r="13" fill="#d9f2e5" stroke="#126f63" stroke-width="2"/>`+t(x,y+4,i+1,11,P.teal,"middle")});
 a+=t(176,259,v.N>6?"Hiện 6/"+v.N+" đội":"Hiện đủ "+v.N+" đội",10,P.muted,"middle");
 a+=t(328,155,"MỖI CẶP 2 TRẬN",11,P.muted)+t(328,177,"Lượt đi + lượt về",15,P.blue)+t(328,202,"CHUNG KẾT THÊM",11,P.muted)+t(328,228,v.K+" trận",19,P.violet)+t(328,251,"Không có cặp tự đấu.",11,P.muted);
 return a+bottom(fin?"In "+v.tong+" trận cho cả giải.":"Mỗi đường nối là một cặp đội, tương ứng 2 trận.",P.violet)
}
const DT075={
 metric:{key:"tong",label:"Tổng số trận cả giải"},hook:"Mỗi đội gặp N−1 đội khác; hai lượt tương ứng đúng N(N−1) trận.",
 concept:[{title:"Cặp hai đội",text:"Một đội gặp N−1 đội khác. Nếu đếm theo đội sẽ tính mỗi cặp hai lần; số cặp là N(N−1)/2."},{title:"Hai lượt mỗi cặp",text:"Mỗi cặp đá hai trận: lượt đi và lượt về. Vì vậy số trận vòng bảng = N(N−1)."},{"title":"Thêm chung kết","text":"Sau vòng bảng có đúng K trận nữa, cộng K vào, kể cả K=0."}],
 strategy:[{title:"Đọc N,K",text:"Hai số trên cùng một dòng.",formula:"N,K=map(int,input().split())"},{title:"Vòng bảng",text:"Nhân N với N−1.",formula:"bang=N*(N-1)"},{title:"Cộng chung kết",text:"Cộng K rồi in.",formula:"tong=bang+K; print(tong)"}],
 python:"N, K = map(int, input().split())\nbang = N * (N - 1)\ntong = bang + K\nprint(tong)",
 parse:matchParse,
 trace({N,K}){matchParse(N+" "+K);const v={N,K},frames=[];const add=(ln,title,detail,fin=false)=>frames.push(frame(ln,title,detail,v,matchScene(v,fin)));add(1,"Đọc N,K",`Có ${N} đội và ${K} trận chung kết.`);v.bang=N*(N-1);add(2,"Đếm vòng bảng",`${N}×${N-1}=${v.bang} trận.`);v.tong=v.bang+K;add(3,"Cộng chung kết",`${v.bang}+${K}=${v.tong}.`);const output=String(v.tong);v.output=output;add(4,"In kết quả",`In ${output}.`,true);return {output,frames};},
 quiz:[{prompt:"Ví dụ 1: 4 đội có bao nhiêu cặp?",answer:"6",why:"4×3//2=6."},{prompt:"Vòng bảng có bao nhiêu trận?",answer:"12",why:"6 cặp ×2 lượt."},{prompt:"Cả giải có bao nhiêu trận?",answer:"14",why:"12+2."}],
 mistake:{wrong:"tong=N*(N-1)//2+K",why:"Chỉ đếm một lượt mỗi cặp.",input:"4 2",wrongOutput:"8"},
 challenge:{input:"5 3",output:"23",why:"5×4+3=23."},
 tests:[test("4 2","14","Ví dụ 1."),test("6 3","33","Ví dụ 2."),test("2 0","2","Hai đội, không chung kết."),test("2 1","3","Hai đội thêm 1."),test("3 0","6","Ba đội."),test("5 3","23","Năm đội."),test("20 20","400","Biên subtest."),test("10000 0","99990000","N lớn nhất."),test("10000 1000","99991000","Biên lớn nhất."),test("2 1000","1002","K lớn, N nhỏ.")]
};
function robotParse(raw){const r=rows(raw),[N]=nums(r[0],1);valid(N,1,100000);if(r.length!==N+1)throw Error("Cần N lệnh.");const a=r.slice(1).map(x=>{const w=x.trim().split(/[ \t]+/);if(w.length!==2||!["P","T"].includes(w[0])||!/^\d+$/.test(w[1]))throw Error("Lệnh P/T và số nguyên dương.");return [w[0],valid(Number(w[1]),1,1000000)]});return {N,a}}
function robotScene(v,info={}){
 let a=shell("ĐƯỜNG RAY · ROBOT GIAO HÀNG","Vượt vạch 0 một lần là vi phạm, dù sau đó quay lại",P.teal);
 a+=chip(24,66,190,"LỆNH ĐÃ XONG",v.xet??"—",P.blue)+chip(225,66,190,"VỊ TRÍ HIỆN TẠI",v.vitri??"—",P.violet)+chip(426,66,190,"ĐÃ VI PHẠM",v.hople===undefined?"—":v.hople?"CHƯA":"CÓ",v.hople===false?P.red:P.teal);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 if(v.vitri!==undefined){const old=info.old??v.vitri,lo=Math.min(0,old,v.vitri),hi=Math.max(1,old,v.vitri),span=Math.max(1,hi-lo),x=t=>82+(t-lo)*476/span,x0=x(0),xx=x(v.vitri);
 if(x0>82)a+=r(82,159,x0-82,58,"#fbe2e8","none",3);a+=line(82,204,558,204,P.muted,3);a+=line(x0,148,x0,222,P.red,2);a+=t(x0,142,"0",11,P.red,"middle");a+=t(82,234,lo,10,P.muted,"middle")+t(558,234,hi,10,P.muted,"middle");
 if(old!==v.vitri){const ox=x(old);a+=mark(`M ${ox} 190 H ${xx} l ${xx>ox?-7:7} -5 M ${xx} 190 l ${xx>ox?-7:7} 5`,P.teal,2);}
 const cx=Math.max(65,Math.min(576,xx));a+=r(cx-15,170,30,18,"#b8e6dd",P.teal,5)+`<circle cx="${cx-8}" cy="190" r="4" fill="#173b54"/><circle cx="${cx+8}" cy="190" r="4" fill="#173b54"/>`+t(cx,258,v.vitri,14,v.vitri<0?P.red:P.ink,"middle",850);
 }
 return a+bottom(info.final?"In "+v.output+".":v.hople===false?"Vi phạm đã xảy ra; cờ không được đặt lại đúng.":"Cộng hướng P, trừ hướng T; vị trí 0 vẫn an toàn.",P.teal)
}
const MP038={
 metric:{key:"vitri",label:"Vị trí robot sau lệnh"},hook:"Kiểm tra mọi vị trí trung gian, không chỉ điểm cuối.",
 concept:[{title:"Trục số từ 0",text:"Robot khởi đầu ở vị trí 0. Hướng P cộng d, hướng T trừ d."},{title:"Cờ hợp lệ",text:"Ban đầu hople=True. Sau mỗi lệnh, nếu vị trí nhỏ hơn 0 thì đặt False. Vị trí bằng 0 vẫn an toàn."},{title:"Vi phạm không thể xóa",text:"Sau khi từng âm, dù lệnh sau đưa robot trở lại phía dương, toàn hành trình vẫn NO."}],
 strategy:[{title:"Đọc N, đặt biến",text:"Vị trí 0, cờ True.",formula:"vitri=0; hople=True"},{title:"Từng lệnh",text:"Đọc hướng và d; cộng hoặc trừ rồi kiểm tra âm.",formula:"if huong == 'P': vitri += d; else: vitri -= d"},{title:"Kiểm tra và in",text:"Nếu vitri<0, đặt hople=False. Sau N lệnh in YES nếu còn True.",formula:"if vitri<0: hople=False"}],
 python:'N = int(input())\nvitri = 0\nhople = True\nfor i in range(N):\n    huong, buoc = input().split()\n    d = int(buoc)\n    if huong == "P":\n        vitri += d\n    else:\n        vitri -= d\n    if vitri < 0:\n        hople = False\nif hople:\n    print("YES")\nelse:\n    print("NO")',
 parse:robotParse,
 trace({N,a}){robotParse(N+"\n"+a.map(x=>x.join(" ")).join("\n"));const v={N},frames=[];const add=(ln,title,detail,info={})=>frames.push(frame(ln,title,detail,v,robotScene(v,info)));add(1,"Đọc N",`${N} lệnh.`);v.vitri=0;add(2,"Đặt vị trí","Bắt đầu tại 0.");v.hople=true;v.xet=0;add(3,"Đặt cờ","Ban đầu hợp lệ.");
 let prev=0;for(let i=0;i<N;i++){const [huong,d]=a[i],old=v.vitri;Object.assign(v,{i,huong,d,xet:i+1});v.vitri+=huong==="P"?d:-d;if(v.vitri<0)v.hople=false;if(choose(i+1,N)){const gap=i-prev;add(v.vitri<0?12:11,"Lệnh "+(i+1),(gap?"Đã xử lý đủ "+gap+" lệnh giữa các khung; ":"")+`${old} ${huong==="P"?"+":"−"} ${d} = ${v.vitri}.`,{old});prev=i+1}}
 const output=v.hople?"YES":"NO";v.output=output;add(v.hople?14:16,"In kết quả",`In ${output}.`,{final:true});return {output,frames};
 },
 quiz:[{prompt:"Ví dụ 1: sau P 5, robot ở đâu?",answer:"5",why:"0+5=5."},{prompt:"Sau T 3 ở đâu?",answer:"2",why:"5−3=2."},{prompt:"Cuối cùng đúng vạch 0, từng bước không âm, in gì?",answer:"YES",why:"Vạch 0 hợp lệ."}],
 mistake:{wrong:'if vitri >= 0: print("YES")',why:"Chỉ xét cuối. Ví dụ 2 có lúc −2 dù điểm cuối 3.",input:"3\nP 4\nT 6\nP 5",wrongOutput:"YES"},
 challenge:{input:"3\nT 1\nP 2\nT 1",output:"NO",why:"Lệnh đầu −1, đã vi phạm."},
 tests:[test("4\nP 5\nT 3\nP 2\nT 4","YES","Ví dụ 1."),test("3\nP 4\nT 6\nP 5","NO","Ví dụ 2."),test("1\nP 1","YES","Một bước phải."),test("1\nT 1","NO","Một bước trái."),test("2\nP 1\nT 1","YES","Đúng 0."),test("2\nT 1\nP 1","NO","Quay về 0 sau âm."),test("3\nT 1\nP 2\nT 1","NO","Từng âm."),test("2\nP 1000000\nT 1000000","YES","Biên bước."),test("2\nP 1\nT 1000000","NO","Lùi vượt."),test("3\nP 3\nT 2\nP 1","YES","Luôn không âm.")]
};
function cutsParse(raw){const r=rows(raw);if(r.length!==1)throw Error("Cần một dòng.");const [M,N,H,V]=nums(r[0],4);[M,N,H,V].forEach(x=>valid(x,1,100000));return {M,N,H,V}}
function cutsScene(v,fin=false){
 let a=shell("XƯỞNG GỖ · CẮT BẢNG NGANG VÀ DỌC","Các đường cắt phân biệt ở bên trong hình chữ nhật",P.violet);
 a+=chip(24,66,190,"SỐ MẢNH",v.manh??"—",P.blue)+chip(225,66,190,"ĐỘ DÀI CẮT (CM)",v.dai??"—",P.teal)+chip(426,66,190,"SỐ GIAO ĐIỂM",v.giao??"—",P.violet);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 const {M,N,H,V}=v,scale=Math.min(300/N,110/M),w=N*scale,h=M*scale,x=43+(300-w)/2,y=140+(110-h)/2,rh=Math.min(H,6),rv=Math.min(V,6);
 a+=r(x,y,w,h,"#e5edf7",P.blue,0);
 for(let i=1;i<=rh;i++)a+=line(x,y+i*h/(rh+1),x+w,y+i*h/(rh+1),P.teal,1.8,H>6?"2 2":"");
 for(let j=1;j<=rv;j++)a+=line(x+j*w/(rv+1),y,x+j*w/(rv+1),y+h,P.violet,1.8,V>6?"2 2":"");
 if(v.giao!==undefined)for(let i=1;i<=rh;i++)for(let j=1;j<=rv;j++)a+=`<circle cx="${x+j*w/(rv+1)}" cy="${y+i*h/(rh+1)}" r="1.5" fill="#9e6315"/>`;
 a+=t(370,153,"BẢNG "+M+"×"+N+" cm",13,P.ink)+t(370,175,"Ngang: "+H+" đường × "+N+" cm",11,P.teal)+t(370,198,"Dọc: "+V+" đường × "+M+" cm",11,P.violet)+t(370,222,H>6||V>6?"Chỉ vẽ đường đại diện":"Hiện đủ các đường cắt",11,P.muted)+t(370,246,"Vị trí cắt là liên tục.",11,P.muted);
 return a+bottom(fin?"In "+v.output+".":"Không cần đường cắt ở tọa độ nguyên; số đường có thể lớn hơn số cm.",P.violet)
}
const LH119={
 metric:{key:"manh",label:"Số mảnh gỗ tạo thành"},hook:"H đường ngang tạo H+1 dải, V đường dọc tạo V+1 cột; tính ba kết quả.",
 concept:[{title:"Số mảnh",text:"H đường ngang phân biệt bên trong tạo H+1 dải. V đường dọc tạo V+1 cột. Mỗi dải giao mỗi cột thành một mảnh, tổng (H+1)(V+1)."},{"title":"Độ dài cắt","text":"Mỗi đường ngang dài N cm, mỗi đường dọc dài M cm. Tổng H×N+V×M."},{"title":"Giao điểm","text":"Mỗi ngang cắt mỗi dọc đúng một điểm trong tấm bảng, nên H×V giao điểm. Đường cắt nằm liên tục, H,V không bị giới hạn bởi M,N tính theo số cm."}],
 strategy:[{title:"Đọc M,N,H,V",text:"Bốn số trên cùng một dòng.",formula:"M,N,H,V=map(int,input().split())"},{title:"Tính mảnh và độ dài",text:"Nhân số dải/cột; cộng hai tổng chiều dài.",formula:"manh=(H+1)*(V+1); dai=H*N+V*M"},{title:"Tính giao và in",text:"Nhân H,V, in ba số trên một dòng.",formula:"giao=H*V; print(manh,dai,giao)"}],
 python:"M, N, H, V = map(int, input().split())\nmanh = (H+1)*(V+1)\ndai = H*N + V*M\ngiao = H*V\nprint(manh, dai, giao)",
 parse:cutsParse,
 trace({M,N,H,V}){cutsParse([M,N,H,V].join(" "));const v={M,N,H,V},frames=[];const add=(ln,title,detail,fin=false)=>frames.push(frame(ln,title,detail,v,cutsScene(v,fin)));add(1,"Đọc kích thước và số đường",`Bảng ${M}×${N}; ${H} ngang, ${V} dọc.`);v.manh=(H+1)*(V+1);add(2,"Tính số mảnh",`(${H}+1)×(${V}+1)=${v.manh}.`);v.dai=H*N+V*M;add(3,"Tính độ dài",`${H}×${N}+${V}×${M}=${v.dai}.`);v.giao=H*V;add(4,"Tính giao điểm",`${H}×${V}=${v.giao}.`);const output=[v.manh,v.dai,v.giao].join(" ");v.output=output;add(5,"In ba số",`In ${output}.`,true);return {output,frames};},
 quiz:[{prompt:"Ví dụ 1: 2 đường ngang tạo mấy dải?",answer:"3",why:"2+1=3."},{prompt:"3 đường dọc tạo mấy cột?",answer:"4",why:"3+1=4."},{prompt:"Số mảnh, độ dài, giao điểm?",answer:"12 70 6",why:"3×4; 2×20+3×10; 2×3."}],
 mistake:{wrong:"manh=H*V",why:"Đếm giao điểm thay vì số mảnh, quên dải ở hai bên.",input:"10 20 2 3",wrongOutput:"6 70 6"},
 challenge:{input:"1 1 4 5",output:"30 9 20",why:"4,5 đường phân biệt có thể đặt liên tục trong 1cm; 5×6, 4+5, 4×5."},
 tests:[test("10 20 2 3","12 70 6","Ví dụ 1."),test("5 8 1 4","10 28 4","Ví dụ 2."),test("1 1 1 1","4 2 1","Biên nhỏ."),test("1 1 4 5","30 9 20","H,V lớn hơn kích thước."),test("2 3 10 20","231 70 200","Cắt liên tục."),test("100000 100000 100000 100000","10000200001 20000000000 10000000000","Biên lớn nhất."),test("1 100000 1 1","4 100001 1","Bảng rất dài."),test("100000 1 1 1","4 100001 1","Bảng rất rộng."),test("5 7 2 2","9 24 4","Số cắt bằng nhau."),test("1 1 100000 100000","10000200001 200000 10000000000","Cắt cực đại trong kích thước nhỏ.")]
};
const lessons={DL129,DT075,MP038,LH119};if(typeof module!=="undefined"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS||(root.GMDT_LESSONS={}),lessons);
})(typeof window!=="undefined"?window:globalThis);
