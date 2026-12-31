/* GIẢI MÃ ĐỀ THI Bảng A · Trang 14. Hai mô hình SVG gốc, trạng thái từ lời giải. */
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
function gridParse(raw){const r=rows(raw);if(r.length!==3)throw Error("Cần đúng ba dòng.");const [[N],[M],[K]]=r.map(x=>nums(x,1));[N,M,K].forEach(x=>valid(x,1,200));return {N,M,K}}
function mergeParse(raw){const r=rows(raw);if(r.length!==2)throw Error("Cần đúng hai dòng.");const [N]=nums(r[0],1);valid(N,2,80);const a=nums(r[1],N);a.forEach(x=>valid(x,1,500));return {N,a}}
const choose=(i,n)=>n<=80||i<=8||i>n-8||i%Math.ceil(n/65)===0;
function gridScene(v,info={}){
 let a=shell("VƯỜN HOA · Ô CHIA HẾT CHO K","Chỉ số hàng và cột bắt đầu từ 1 · mỗi ô xét đúng một lần",P.teal);
 a+=chip(24,66,190,"SỐ CHIA K",v.K??"—",P.blue)+chip(225,66,190,"Ô ĐÃ XÉT",v.xet??0,P.violet)+chip(426,66,190,"Ô THỎA ĐIỀU KIỆN",v.dem??"—",P.teal);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 if(v.K===undefined)return a+bottom("Đọc đủ N, M và K trên ba dòng.");
 const {N,M,K}=v,i=v.i??1,j=v.j??1,rh=Math.min(N,3),cw=Math.min(M,5),r0=Math.max(1,Math.min(i-1,N-rh+1)),c0=Math.max(1,Math.min(j-2,M-cw+1)),w=83,h=29,x0=320-cw*w/2,y0=157;
 for(let c=0;c<cw;c++)a+=t(x0+c*w+w/2,148,"C"+(c0+c),11,P.muted,"middle");
 for(let rr=0;rr<rh;rr++){let row=r0+rr,y=y0+rr*h;a+=t(x0-7,y+17,"H"+row,10,P.muted,"end");
 for(let cc=0;cc<cw;cc++){let col=c0+cc,x=x0+cc*w,done=(row-1)*M+col<=(v.xet??0),match=(row+col)%K===0,active=v.i===row&&v.j===col;
 a+=r(x+3,y,w-6,25,done?(match?"#d5f2e5":"#e8edf3"):"#f1f5fa",active?P.violet:done&&match?P.teal:"#c4dce7",5)+t(x+w/2,y+17,row+col,12,done&&match?P.teal:P.ink,"middle",850);
 if(active)a+=mark(`M ${x+9} ${y+22} H ${x+w-9}`,P.violet,2);
 }}
 a+=t(320,247,"Cửa sổ "+rh+"×"+cw+" · lưới "+N+"×"+M+" · mỗi số là i+j",11,P.muted,"middle");
 a+=t(320,261,"Ô xanh: đã xét và chia hết · ô nhạt: chưa xét hoặc không đạt",10,P.muted,"middle");
 return a+bottom(info.final?"Tổng cộng "+v.dem+" ô chia hết cho "+K+".":v.i!==undefined?"Ô ("+v.i+", "+v.j+"): "+(v.i+v.j)+" % "+K+" = "+((v.i+v.j)%K)+".":"Chuẩn bị duyệt từng ô từ hàng 1, cột 1.",P.teal)
}
const LH195={
 metric:{key:"dem",label:"Số ô chia hết cho K"},hook:"Duyệt từng ô theo đúng chỉ số từ 1; chỉ đếm khi tổng hàng và cột chia hết cho K.",
 concept:[{title:"Hai chỉ số của ô",text:"Lưới có N hàng và M cột. Ô tại hàng i, cột j dùng hai số từ 1, không phải 0. Tổng chỉ số của nó là i+j."},{title:"Duyệt từng ô một lần",text:"Vòng ngoài chạy i từ 1 đến N. Với mỗi i, vòng trong chạy j từ 1 đến M. Nhờ vậy có đúng N×M lượt xét, không trùng vị trí."},{title:"Phần dư bằng 0",text:"Nếu (i+j)%K bằng 0 thì i+j chia hết cho K, cộng 1 vào biến đếm. Nếu dư khác 0, không cộng."}],
 strategy:[{title:"Đọc ba số",text:"N, M và K nằm trên ba dòng riêng; dem ban đầu bằng 0.",formula:"N=int(input()); M=int(input()); K=int(input()); dem=0"},
 {title:"Duyệt hai vòng",text:"Dùng range(1,N+1) và range(1,M+1) để bao gồm hàng, cột cuối.",formula:"for i in range(1,N+1): for j in range(1,M+1):"},
 {title:"Kiểm tra và in",text:"Điều kiện chia hết dùng %. Chỉ tăng dem khi đúng rồi in sau hai vòng.",formula:"if (i+j)%K == 0: dem += 1; print(dem)"}],
 python:"N = int(input())\nM = int(input())\nK = int(input())\ndem = 0\nfor i in range(1, N + 1):\n    for j in range(1, M + 1):\n        if (i + j) % K == 0:\n            dem += 1\nprint(dem)",
 parse:gridParse,
 trace({N,M,K}){[N,M,K].forEach(x=>valid(x,1,200));const v={N},frames=[];const add=(ln,title,detail,info={})=>frames.push(frame(ln,title,detail,v,gridScene(v,info)));
 add(1,"Đọc số hàng",`N = ${N}.`);v.M=M;add(2,"Đọc số cột",`M = ${M}.`);v.K=K;add(3,"Đọc số chia",`K = ${K}.`);v.dem=0;v.xet=0;add(4,"Khởi tạo bộ đếm","Chưa xét ô nào.");let prev=0;
 for(let i=1;i<=N;i++)for(let j=1;j<=M;j++){v.i=i;v.j=j;v.xet++;const rem=(i+j)%K,yes=rem===0;if(yes)v.dem++;
 if(choose(v.xet,N*M)){const gap=v.xet-prev-1;add(yes?8:7,yes?"Đếm ô hợp lệ":"Không đếm ô",(gap?"Đã xét đủ "+gap+" ô giữa các khung; ":"")+`Ô (${i},${j}): (${i}+${j}) % ${K} = ${rem}. `+(yes?"Tăng dem thành "+v.dem+".":"Không tăng dem."));prev=v.xet}}
 const output=String(v.dem);v.output=output;add(9,"In số ô",`Đã xét đủ ${N*M} ô; in ${output}.`,{final:true});return {output,frames};
 },
 quiz:[{prompt:"Ví dụ 1: ô duy nhất có tổng chỉ số bằng bao nhiêu?",answer:"2",why:"1+1=2."},{prompt:"Tổng 2 chia hết cho K=1 không?",answer:"Có",why:"2 % 1 = 0."},{prompt:"Ví dụ 1 cần đếm mấy ô?",answer:"1",why:"Chỉ có ô (1,1) và ô đó hợp lệ."}],
 mistake:{wrong:"for i in range(N):\n    for j in range(M):",why:"Chỉ số bắt đầu từ 0, trái với đề. Lưới 1×1, K=3: ô (1,1) không chia hết cho 3, nhưng (0,0) sai lại được đếm.",input:"1\n1\n3",wrongOutput:"1"},
 challenge:{input:"4\n5\n3",output:"7",why:"Các ô có tổng 3,6,9; đếm lần lượt 2,4,1 ô, tổng 7."},
 tests:[test("1\n1\n1","1","Ví dụ 1."),test("1\n2\n1","2","Ví dụ 2."),test("1\n1\n3","0","Không chia hết."),test("1\n1\n2","1","Tổng chỉ số đúng 2."),test("2\n3\n3","2","Hai ô tổng 3."),test("2\n2\n2","2","Hai ô cùng chẵn tổng."),test("200\n200\n1","40000","Tất cả ô hợp lệ."),test("200\n200\n200","200","Tổng 200 hoặc 400."),test("200\n1\n200","1","Chỉ hàng 199."),test("3\n3\n200","0","Không tổng nào đủ lớn.")]
};
const excerpt=a=>a.length<=10?a.join(", "):a.slice(0,5).join(", ")+" … "+a.slice(-3).join(", ")+" ("+a.length+" đoạn)";
function mergeScene(v,a,info={}){
 let z=shell("THƯ VIỆN · GHÉP TỐN NHIỀU NHẤT","Ghép hai đoạn lớn nhất, tích lũy tổng chi phí lớn nhất",P.violet);
 const remain=v.i===undefined?v.N:v.N-v.i;
 z+=chip(24,66,190,"ĐOẠN CÒN LẠI",remain,P.blue)+chip(225,66,190,"ĐOẠN LỚN NHẤT",v.lon??"—",P.teal)+chip(426,66,190,"TỔNG CHI PHÍ",v.tong??"—",P.violet);
 z+=r(24,126,592,142,"#fff","#c4dce7",15);
 if(info.old!==undefined){
 const merged=info.old+info.next,max=merged,unit=282/max,start=52;
 z+=t(42,147,"TRƯỚC KHI GHÉP",10,P.muted)+t(42,161,info.old+" + "+info.next,13,P.ink);
 z+=r(start,171,unit*info.old,17,"#c8e8dd",P.teal,3)+r(start+unit*info.old,171,unit*info.next,17,"#dbe8fb",P.blue,3);
 z+=t(42,207,"ĐOẠN MỚI",10,P.muted)+r(start,214,282,20,"#e3d7f4",P.violet,4)+t(start+141,229,merged,13,P.violet,"middle",850);
 z+=t(355,149,"CHI PHÍ LẦN GHÉP",11,P.muted)+t(355,171,merged,20,P.violet)+t(355,196,"CÁC ĐOẠN CHƯA GHÉP",11,P.muted);
 const rest=a.length-(v.i+1),tail=a.slice(v.i+1,v.i+4);
 z+=t(355,218,rest?tail.join(", ")+(rest>3?" …":""):"Không còn đoạn rời",12,P.ink)+t(355,238,rest+" đoạn rời còn lại",11,P.muted);
 z+=mark("M 52 191 Q 52 196 62 196 H 324 Q 334 196 334 191",P.violet,2);
 }else if(info.final){z+=t(320,153,"ĐOẠN DUY NHẤT CÒN LẠI",12,P.muted,"middle")+r(82,184,476,35,"#e2d8f3",P.violet,7)+t(320,207,v.lon,18,P.violet,"middle",850)+t(320,244,"Đã ghép đủ "+(v.N-1)+" lần",12,P.teal,"middle");}
 else if(a.length){const show=a.slice(0,Math.min(7,a.length)),dx=Math.min(79,510/Math.max(1,show.length-1)),x0=320-dx*(show.length-1)/2,max=Math.max(...show);show.forEach((n,i)=>{const x=x0+i*dx,h=80*n/max;z+=r(x-20,239-h,40,h,info.sorted?"#d9e9fb":"#e3edf6",P.blue,4)+t(x,250,n,11,P.blue,"middle")});z+=t(320,146,info.sorted?"Sắp xếp giảm dần":"Độ dài theo thứ tự đầu vào",11,P.muted,"middle");}
 else z+=t(320,200,"Đọc danh sách các đoạn.",13,P.ink,"middle");
 return z+bottom(info.final?"Còn một đoạn, tổng chi phí lớn nhất = "+v.tong+".":info.old!==undefined?"Mỗi lần ghép tốn đúng độ dài đoạn mới.":a.length>7?"Chỉ hiện 7 đoạn đầu; thuật toán dùng đủ "+a.length+" đoạn.":"Sắp xếp giảm dần để chọn đoạn dài nhất trước.",P.violet)
}
const TU172={
 metric:{key:"tong",label:"Tổng chi phí ghép"},hook:"Muốn tổng chi phí lớn nhất, hãy ghép hai đoạn dài nhất; đoạn mới tiếp tục ghép với đoạn dài nhất còn lại.",
 concept:[{title:"Chi phí mỗi lần ghép",text:"Ghép hai đoạn dài x và y tốn x+y, rồi thay chúng bằng đoạn mới dài x+y. Để còn một đoạn cần đúng N−1 lần ghép."},{title:"Vì sao chọn lớn nhất tối ưu?",text:"Sau j lần ghép, bất kỳ đoạn mới nào ở lần j cũng gồm tối đa j+1 đoạn gốc. Vì độ dài dương, chi phí lần j không vượt tổng j+1 độ dài lớn nhất. Ghép hai đoạn dài nhất ngay lần đầu đạt mức đó. Đoạn mới luôn dài nhất, nên ghép nó với đoạn dài kế tiếp đạt tổng j+1 độ dài lớn nhất ở mọi lần. Đạt giới hạn từng lần tức là tổng lớn nhất."},{title:"Không nhầm bài ghép ít tốn",text:"Ghép hai đoạn nhỏ nhất phù hợp mục tiêu giảm chi phí. Bài này yêu cầu lớn nhất, nên sắp xếp giảm dần rồi cộng tích lũy vào đoạn lớn nhất và tổng chi phí."}],
 strategy:[{title:"Sắp xếp giảm dần",text:"Đọc N và độ dài, dùng sort(reverse=True) để đưa đoạn dài nhất về đầu.",formula:"a.sort(reverse=True)"},
 {title:"Đoạn lớn nhất tích lũy",text:"Đặt lon=a[0], duyệt các đoạn theo thứ tự giảm dần; mỗi lượt ghép lon với a[i].",formula:"lon += a[i]"},
 {title:"Cộng chi phí",text:"Sau mỗi lần ghép, lon là chi phí lần đó, cộng vào tong. In sau N−1 lần.",formula:"tong += lon; print(tong)"}],
 python:"N = int(input())\na = list(map(int, input().split()))\na.sort(reverse=True)\nlon = a[0]\ntong = 0\nfor i in range(1, N):\n    lon += a[i]\n    tong += lon\nprint(tong)",
 parse:mergeParse,
 trace({N,a}){valid(N,2,80);if(!Array.isArray(a)||a.length!==N)throw Error("Sai N.");a.forEach(x=>valid(x,1,500));const v={N},frames=[];let data=[];const add=(ln,title,detail,info={})=>frames.push(frame(ln,title,detail,v,mergeScene(v,data,info)));
 add(1,"Đọc số đoạn",`N = ${N}.`);data=a.slice();v.a=excerpt(data);add(2,"Đọc độ dài",`Đọc đủ ${N} độ dài.`);
 data.sort((x,y)=>y-x);v.a=excerpt(data);add(3,"Sắp xếp từ lớn đến bé","Đoạn dài nhất đầu danh sách.",{sorted:true});
 v.lon=data[0];add(4,"Chọn đoạn lớn nhất",`lon = ${v.lon}.`,{sorted:true});v.tong=0;add(5,"Khởi tạo chi phí","tong = 0.",{sorted:true});
 for(let i=1;i<N;i++){v.i=i;const old=v.lon,next=data[i];v.lon+=next;add(7,"Ghép hai đoạn lớn nhất",`Ghép ${old} + ${next} = ${v.lon}.`,{old,next});const before=v.tong;v.tong+=v.lon;add(8,"Cộng chi phí lần "+i,`${before} + ${v.lon} = ${v.tong}.`,{old,next});}
 const output=String(v.tong);v.output=output;add(9,"In tổng chi phí lớn nhất",`Sau ${N-1} lần ghép, in ${output}.`,{final:true});return {output,frames};
 },
 quiz:[{prompt:"Ví dụ 1: ghép hai đoạn lớn nhất nào trước?",answer:"3 2",why:"Hai độ dài lớn nhất là 3 và 2."},{prompt:"Chi phí lần ghép đầu tiên?",answer:"5",why:"3+2=5."},{prompt:"Tổng chi phí lớn nhất của ví dụ 1?",answer:"11",why:"Ghép 5 với 1 tốn 6; tổng 5+6=11."}],
 mistake:{wrong:"a.sort()",why:"Sắp tăng dần rồi ghép tích lũy chọn nhỏ trước. Ví dụ 1 tốn 3+6=9, không đạt lớn nhất.",input:"3\n1 2 3",wrongOutput:"9"},
 challenge:{input:"4\n4 3 2 1",output:"26",why:"Chi phí các lần 7,9,10, tổng 26."},
 tests:[test("3\n1 2 3","11","Ví dụ 1."),test("2\n4 1","5","Ví dụ 2."),test("2\n1 1","2","Hai đoạn nhỏ nhất."),test("2\n500 500","1000","Hai đoạn lớn nhất."),test("4\n4 3 2 1","26","Giảm dần."),test("4\n1 2 3 4","26","Đầu vào tăng dần."),test("4\n1 1 1 1","9","Mọi độ dài bằng nhau."),test("3\n500 1 1","1003","Một đoạn rất lớn."),test("5\n2 2 2 2 2","28","Năm đoạn bằng nhau."),test("6\n1 500 1 500 1 500","7006","Nhiều đoạn cực đại.")]
};
const lessons={LH195,TU172};if(typeof module!=="undefined"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS||(root.GMDT_LESSONS={}),lessons);
})(typeof window!=="undefined"?window:globalThis);
