/* GIẢI MÃ ĐỀ THI Bảng A · Trang 16. Hai mô hình SVG gốc, trạng thái từ lời giải. */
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
function pairParse(raw){const r=rows(raw);if(r.length!==2)throw Error("Cần đúng hai dòng.");const [N]=nums(r[0],1);valid(N,2,100000);const a=nums(r[1],N);a.forEach(x=>valid(x,1,1000000));return {N,a}}
function cupsParse(raw){const r=rows(raw),[N,Q]=nums(r[0],2);valid(N,2,1000);valid(Q,1,2000);if(r.length!==Q+2)throw Error("Cần đúng Q dòng lệnh.");const a=nums(r[1],N),ops=r.slice(2).map(x=>nums(x,3));a.forEach(x=>valid(x,1,10000));for(const [u,v,k]of ops){valid(u,1,N);valid(v,1,N);valid(k,1,10000);if(u===v)throw Error("Hai cốc phải khác nhau.");}return {N,Q,a,ops}}
const choose=(i,n)=>n<=80||i<=8||i>n-8||i%Math.ceil(n/65)===0;
const excerpt=a=>a.length<=12?a.join(", "):a.slice(0,6).join(", ")+" … "+a.slice(-3).join(", ")+" ("+a.length+" phần tử)";
function groupScene(v,info={}){
 let a=shell("SÂN TRƯỜNG · CẶP THẺ CHIA HẾT CHO 10","Mỗi thẻ thuộc đúng một nhóm · đếm cặp chỉ số i<j",P.teal);
 a+=chip(24,66,190,"SỐ THẺ N",v.N,P.blue)+chip(225,66,190,"THẺ ĐÃ PHÂN LOẠI",v.xet??0,P.violet)+chip(426,66,190,"SỐ CẶP HỢP LỆ",v.dap??"—",P.teal);
 const ks=["c10","c2","c5","khac"],names=["CHIA HẾT 10","CHỈ CHIA HẾT 2","CHỈ CHIA HẾT 5","CÒN LẠI"],cols=[P.teal,P.blue,P.violet,P.muted],fills=["#d8f1e5","#e0ebfa","#eee2fa","#edf2f5"];
 for(let i=0;i<4;i++){const x=24+i*151,k=ks[i],n=v[k],selected=info.group===k;a+=r(x,126,143,106,"#fff",selected?cols[i]:"#c4dce7",11)+t(x+71,145,names[i],10,cols[i],"middle");
 a+=r(x+28,159,86,32,fills[i],cols[i],6)+t(x+71,180,n??"—",String(n).length>5?15:20,cols[i],"middle",850)+t(x+71,211,"số thẻ",11,P.muted,"middle");if(selected)a+=mark(`M ${x+15} 222 H ${x+128}`,cols[i],2)}
 if(v.cap10!==undefined)a+=t(39,246,"Có thẻ nhóm c10: "+v.cap10,12,P.teal);
 if(v.cap25!==undefined)a+=t(348,246,"Cặp c2 × c5: "+v.cap25,12,P.violet);
 return a+bottom(info.final?"In tổng "+v.dap+" cặp chỉ số khác nhau.":info.group?"Thẻ "+v.x+" vào nhóm "+info.group+".":"Phân nhóm rời nhau để không đếm cặp trùng.",P.teal)
}
const DT057={
 metric:{key:"dap",label:"Tổng số cặp hợp lệ"},hook:"Tích chia hết cho 10 cần cả thừa số 2 và 5; phân nhóm để đếm, không thử từng cặp.",
 concept:[{title:"Bốn nhóm rời nhau",text:"Nhóm c10 chia hết 10. Nhóm c2 chỉ chẵn (không chia hết 5). Nhóm c5 chỉ chia hết 5 (lẻ). Nhóm còn lại không có 2 hoặc 5. Một số thuộc đúng một nhóm."},{title:"Cặp có ít nhất một số chia hết 10",text:"Mọi số nhóm c10 ghép được với số bất kỳ. Hai số khác vị trí cùng nhóm c10 có c10×(c10−1)//2 cặp; giữa c10 và ngoài nhóm có c10×(N−c10) cặp. Hai phần không trùng nhau."},{title:"Cặp không có số chia hết 10",text:"Để tích có cả 2 và 5, phải ghép một số nhóm c2 với một số nhóm c5, có c2×c5 cặp. Cộng vào số cặp nhóm c10, không đếm cặp theo thứ tự đảo."}],
 strategy:[{title:"Phân loại",text:"Dùng if/elif để một thẻ chỉ được đếm một lần, ưu tiên chia hết 10 trước.",formula:"if x%10 == 0: c10 += 1; elif x%2 == 0: c2 += 1"},
 {title:"Đếm các nhóm cặp",text:"Cặp c10–c10 và c10–ngoài; cặp chẵn–chia hết 5 lẻ.",formula:"cap10 = c10*(c10-1)//2 + c10*(N-c10); cap25 = c2*c5"},
 {title:"Cộng và in",text:"Hai tập cặp rời nhau, cộng rồi in một số.",formula:"dap = cap10 + cap25; print(dap)"}],
 python:"N = int(input())\na = list(map(int, input().split()))\nc10 = 0\nc2 = 0\nc5 = 0\nkhac = 0\nfor x in a:\n    if x % 10 == 0:\n        c10 += 1\n    elif x % 2 == 0:\n        c2 += 1\n    elif x % 5 == 0:\n        c5 += 1\n    else:\n        khac += 1\ncap10 = c10 * (c10 - 1) // 2 + c10 * (N - c10)\ncap25 = c2 * c5\ndap = cap10 + cap25\nprint(dap)",
 parse:pairParse,
 trace({N,a}){valid(N,2,100000);if(!Array.isArray(a)||a.length!==N)throw Error("Sai số lượng.");a.forEach(x=>valid(x,1,1000000));const v={N},frames=[];const add=(ln,title,detail,info={})=>frames.push(frame(ln,title,detail,v,groupScene(v,info)));
 add(1,"Đọc N",`Có ${N} thẻ.`);v.a=excerpt(a);add(2,"Đọc các thẻ","Đọc đủ N số theo vị trí.");
 for(const [i,key]of ["c10","c2","c5","khac"].entries()){v[key]=0;add(i+3,"Khởi tạo "+key,`${key} = 0.`);}
 v.xet=0;let prev=0;
 for(const x of a){v.x=x;let group,ln;if(x%10===0){group="c10";ln=9}else if(x%2===0){group="c2";ln=11}else if(x%5===0){group="c5";ln=13}else{group="khac";ln=15}v[group]++;v.xet++;
 if(choose(v.xet,N)){const gap=v.xet-prev-1;add(ln,"Phân loại thẻ "+v.xet,(gap?"Đã phân loại đủ "+gap+" thẻ giữa các khung; ":"")+`Giá trị ${x} thuộc ${group}; nhóm có ${v[group]} thẻ.`,{group});prev=v.xet}}
 v.cap10=v.c10*(v.c10-1)/2+v.c10*(N-v.c10);add(16,"Cặp có nhóm c10",`Cặp nội bộ và cặp với ngoài nhóm: ${v.cap10}.`);
 v.cap25=v.c2*v.c5;add(17,"Cặp giữa c2 và c5",`${v.c2} × ${v.c5} = ${v.cap25}.`);
 v.dap=v.cap10+v.cap25;add(18,"Tổng số cặp",`${v.cap10} + ${v.cap25} = ${v.dap}.`);
 const output=String(v.dap);v.output=output;add(19,"In đáp án",`In ${output}.`,{final:true});return {output,frames};
 },
 quiz:[{prompt:"Ví dụ 1: thẻ 10 thuộc nhóm nào?",answer:"c10",why:"10 chia hết 10."},{prompt:"Thẻ 10 tạo mấy cặp với các thẻ khác?",answer:"4",why:"Ghép với mỗi vị trí còn lại."},{prompt:"Ví dụ 1 có tổng mấy cặp?",answer:"6",why:"4 cặp với 10 và 2 cặp giữa 5 với 2,4."}],
 mistake:{wrong:"cap10 = c10 * (N - 1)",why:"Hai số thuộc c10 bị đếm hai lần khi tính theo từng số. Ví dụ hai thẻ 10,20 chỉ có một cặp.",input:"2\n10 20",wrongOutput:"2"},
 challenge:{input:"6\n2 4 5 15 10 20",output:"13",why:"c10=2: 1+2×4=9 cặp; c2=2,c5=2 thêm 4, tổng 13."},
 tests:[test("5\n2 5 10 3 4","6","Ví dụ 1."),test("4\n10 15 6 7","4","Ví dụ 2."),test("2\n10 20","1","Hai số nhóm c10."),test("2\n2 5","1","Một chẵn một chia hết 5."),test("2\n2 4","0","Thiếu 5."),test("2\n5 15","0","Thiếu 2."),test("3\n1 3 7","0","Không có thừa số 2,5."),test("4\n10 10 10 10","6","Mỗi cặp hợp lệ."),test("3\n1000000 1 1","2","Giá trị lớn nhất và thẻ trùng."),test("4\n2 2 5 5","4","Đếm theo vị trí, dù giá trị trùng.")]
};
function cupScene(v,b,info={}){
 let a=shell("BÀN THỰC HÀNH · CHUYỂN BI GIỮA CÁC CỐC","Bi chỉ chuyển từ cốc nguồn sang cốc đích, không tự mất đi",P.violet);
 a+=chip(24,66,190,"LỆNH ĐÃ XONG",(v.xong??0)+" / "+v.Q,P.blue)+chip(225,66,190,"LƯỢNG CHUYỂN",v.thuc??"—",P.teal)+chip(426,66,190,"BI TRONG CÁC CỐC",b.length?b.slice(1).reduce((x,y)=>x+y,0):"—",P.violet);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 if(!b.length)return a+bottom("Đọc N cốc và Q lệnh, sau đó đọc số bi ban đầu.");
 const focus=info.scan,source=info.u,target=info.v;
 let show;if(v.N<=7)show=Array.from({length:v.N},(_,i)=>i+1);else{const s=new Set([1,v.N]);for(const n of [source,target,focus,v.imax,v.imin,focus===undefined?2:focus-1,focus===undefined?3:focus+1])if(Number.isInteger(n)&&n>=1&&n<=v.N&&s.size<7)s.add(n);show=[...s].sort((a,b)=>a-b)}
 const dx=Math.min(79,510/Math.max(1,show.length-1)),x0=320-dx*(show.length-1)/2;
 for(const [j,i] of show.entries()){const x=x0+j*dx,n=b[i],col=i===source?P.violet:i===target?P.teal:i===focus?P.amber:P.blue;
 a+=`<path d="M${x-29} 158 H${x+29} L${x+23} 207 Q${x} 213 ${x-23} 207 Z" fill="#e7f1f7" stroke="${col}" stroke-width="2" stroke-linejoin="round"/>`;
 for(let k=0;k<Math.min(n,4);k++)a+=`<circle cx="${x-16+k*11}" cy="193" r="5" fill="#a3d7d1" stroke="#126f63"/>`;
 a+=t(x,229,n,String(n).length>6?10:13,col,"middle",850)+t(x,246,"#"+i,10,P.muted,"middle");
 }
 if(source!==undefined&&target!==undefined&&info.moved){const sx=x0+dx*show.indexOf(source),tx=x0+dx*show.indexOf(target);a+=mark(`M ${sx} 156 Q ${(sx+tx)/2} 127 ${tx} 156`,P.teal,2)}
 a+=t(320,262,v.N>show.length?"Cửa sổ "+show.length+"/"+v.N+" cốc theo số hiệu; bi thật ghi bằng số.":"Một hình viên bi là ký hiệu; số dưới cốc là số bi thật.",10,P.muted,"middle");
 return a+bottom(info.final?"Cốc nhiều nhất #"+v.imax+"; cốc ít nhất #"+v.imin+".":info.transit?"Đang cầm "+v.thuc+" viên; chưa bỏ sang cốc đích.":info.moved?"Đã chuyển "+v.thuc+" viên từ cốc "+source+" sang "+target+".":focus!==undefined?"Đang xét cốc "+focus+"; hòa giữ số hiệu nhỏ hơn.":"Mỗi lệnh lấy min(k, số bi ở cốc nguồn).",P.violet)
}
const MP092={
 metric:{key:"xong",label:"Số lệnh đã hoàn thành"},hook:"Lấy tối đa số bi hiện có, cập nhật đúng hai cốc, rồi tìm cực trị với số hiệu nhỏ nhất khi hòa.",
 concept:[{title:"Chỉ số cốc từ 1",text:"Thêm phần tử 0 giả ở đầu danh sách để a[1] là cốc 1. Không dùng phần tử giả làm cốc thật."},{title:"Chuyển đúng lượng có thể lấy",text:"Tính thuc=min(k,a[u]); nếu cốc nguồn thiếu bi thì lấy hết, nếu rỗng thì chuyển 0. Giảm bi ở u, tăng đúng lượng ấy ở v; sau mỗi lệnh tổng bi không đổi."},{title:"Hòa ưu tiên số hiệu nhỏ",text:"Duyệt cốc từ 1 đến N, bắt đầu imax=imin=1. Chỉ thay imax khi gặp giá trị lớn hơn và thay imin khi nhỏ hơn. Hòa không thay, nên giữ số hiệu đầu tiên nhỏ nhất."}],
 strategy:[{title:"Đọc cốc và lệnh",text:"N Q ở dòng đầu, số bi dòng hai. Thêm 0 ở đầu để đánh chỉ số từ 1.",formula:"a = [0] + list(map(int, input().split()))"},
 {title:"Mô phỏng Q lần",text:"Mỗi dòng đọc u,v,k; lượng chuyển không vượt số bi đang có.",formula:"thuc = min(k,a[u]); a[u] -= thuc; a[v] += thuc"},
 {title:"Duyệt tìm cực trị và in",text:"Chỉ cập nhật khi > hoặc < thật sự. In max ở dòng 1, min ở dòng 2.",formula:"if a[i] > a[imax]: imax=i; if a[i] < a[imin]: imin=i"}],
 python:"N, Q = map(int, input().split())\na = [0] + list(map(int, input().split()))\nfor j in range(Q):\n    u, v, k = map(int, input().split())\n    thuc = min(k, a[u])\n    a[u] -= thuc\n    a[v] += thuc\nimax = 1\nimin = 1\nfor i in range(2, N + 1):\n    if a[i] > a[imax]:\n        imax = i\n    if a[i] < a[imin]:\n        imin = i\nprint(imax, a[imax])\nprint(imin, a[imin])",
 parse:cupsParse,
 trace({N,Q,a,ops}){valid(N,2,1000);valid(Q,1,2000);if(!Array.isArray(a)||a.length!==N||!Array.isArray(ops)||ops.length!==Q)throw Error("Sai số lượng.");a.forEach(x=>valid(x,1,10000));for(const op of ops){if(!Array.isArray(op)||op.length!==3)throw Error("Sai lệnh.");const [u,v,k]=op;valid(u,1,N);valid(v,1,N);valid(k,1,10000);if(u===v)throw Error("Trùng cốc.");}
 const v={N,Q},frames=[];let b=[];const add=(ln,title,detail,info={})=>{if(b.length){v.a=excerpt(b.slice(1));v.tong=b.slice(1).reduce((s,x)=>s+x,0);}frames.push(frame(ln,title,detail,v,cupScene(v,b,info)))};
 add(1,"Đọc N và Q",`N = ${N}; Q = ${Q}.`);b=[0,...a];v.xong=0;add(2,"Đọc bi ban đầu","Thêm phần tử giả 0 ở chỉ số 0.");
 let prev=0;for(let j=0;j<Q;j++){const [u,w,k]=ops[j],show=choose(j+1,Q);Object.assign(v,{j,u,v:w,k});const base={u,v:w};if(show&&Q<=80)add(4,"Đọc lệnh "+(j+1),`Từ cốc ${u} sang ${w}, tối đa ${k} viên.`,base);
 v.thuc=Math.min(k,b[u]);if(show&&Q<=80)add(5,"Tính lượng chuyển",`min(${k}, ${b[u]}) = ${v.thuc}.`,base);
 b[u]-=v.thuc;if(show&&Q<=80)add(6,"Lấy bi khỏi cốc nguồn",`Cốc ${u} còn ${b[u]}; đang cầm ${v.thuc} viên.`,{...base,transit:true});
 b[w]+=v.thuc;v.xong=j+1;
 if(show){const gap=j-prev;add(7,"Xong lệnh "+(j+1),(gap?"Đã thực hiện đủ "+gap+" lệnh giữa các khung; ":"")+`Chuyển ${v.thuc} viên từ ${u} sang ${w}; hai cốc còn ${b[u]} và ${b[w]} viên.`,{...base,moved:true});prev=j+1}}
 v.imax=1;add(8,"Khởi tạo cốc nhiều nhất","Tạm chọn cốc 1.");v.imin=1;add(9,"Khởi tạo cốc ít nhất","Tạm chọn cốc 1.");
 prev=1;
 for(let i=2;i<=N;i++){v.i=i;const show=choose(i,N),larger=b[i]>b[v.imax],smaller=b[i]<b[v.imin];if(larger){v.imax=i;if(show&&N<=80)add(12,"Đổi cốc nhiều nhất",`Cốc ${i} có ${b[i]} viên, lớn hơn giá trị đã giữ.`,{scan:i})}
 if(smaller){v.imin=i;}
 if(show){const gap=i-prev-1;add(smaller?14:13,"Xét xong cốc "+i,(gap?"Đã xét đủ "+gap+" cốc giữa các khung; ":"")+`Cốc ${i}: ${b[i]} viên. imax=${v.imax}, imin=${v.imin}; hòa giữ số hiệu cũ.`,{scan:i});prev=i}}
 v.dong1=v.imax+" "+b[v.imax];add(15,"In cốc nhiều nhất",`Dòng 1: ${v.dong1}.`,{scan:v.imax});const output=v.dong1+"\n"+v.imin+" "+b[v.imin];v.output=output;add(16,"In cốc ít nhất",`Dòng 2: ${v.imin} ${b[v.imin]}.`,{scan:v.imin,final:true});return {output,frames};
 },
 quiz:[{prompt:"Ví dụ 1: lệnh 2 lấy tối đa 10 bi từ cốc 3 chỉ có 3 viên. Chuyển mấy viên?",answer:"3",why:"min(10,3)=3."},{prompt:"Ví dụ 1: cốc nhiều nhất sau cả ba lệnh?",answer:"2 10",why:"Cốc 2 còn 10 viên."},{prompt:"Cốc ít nhất cần in ở dòng 2?",answer:"3 0",why:"Cốc 3 hết bi."}],
 mistake:{wrong:"if a[i] >= a[imax]: imax = i\nif a[i] <= a[imin]: imin = i",why:"Dùng ≥ và ≤ sẽ thay khi hòa, chọn số hiệu lớn hơn. Ví dụ 2 cốc 1 và 2 cùng 5, phải chọn cốc 1.",input:"3 2\n10 10 10\n1 3 5\n2 3 5",wrongOutput:"3 20\n2 5"},
 challenge:{input:"4 3\n1 2 3 4\n1 2 10\n1 3 2\n4 3 1",output:"3 4\n1 0",why:"Sau lệnh 1 [0,3,3,4], từ cốc rỗng chuyển 0, cuối [0,3,4,3]."},
 tests:[test("4 3\n5 8 3 6\n1 2 4\n3 4 10\n2 1 2","2 10\n3 0","Ví dụ 1."),test("3 2\n10 10 10\n1 3 5\n2 3 5","3 20\n1 5","Ví dụ 2."),test("2 1\n1 1\n1 2 1","2 2\n1 0","Biên nhỏ."),test("2 1\n1 10\n1 2 10000","2 11\n1 0","K vượt số bi nguồn."),test("2 2\n1 1\n1 2 1\n1 2 1","2 2\n1 0","Chuyển từ cốc rỗng."),test("2 2\n3 3\n1 2 1\n2 1 1","1 3\n1 3","Hòa cả max và min."),test("3 1\n1 2 3\n1 2 1","2 3\n1 0","Hòa max chọn số hiệu nhỏ."),test("3 1\n5 3 5\n1 2 1","3 5\n1 4","Hòa min chọn số hiệu nhỏ."),test("2 1\n10000 10000\n2 1 10000","1 20000\n2 0","Biên giá trị lớn."),test("4 3\n1 2 3 4\n1 2 10\n1 3 2\n4 3 1","3 4\n1 0","Cốc rỗng và chuyển nhỏ.")]
};
const lessons={DT057,MP092};if(typeof module!=="undefined"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS||(root.GMDT_LESSONS={}),lessons);
})(typeof window!=="undefined"?window:globalThis);
