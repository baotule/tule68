/* GIẢI MÃ ĐỀ THI Bảng A · Trang 24. Hai mô hình SVG gốc, trạng thái từ lời giải. */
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
function scheduleParse(raw){const r=rows(raw);if(r.length!==2)throw Error("Cần hai dòng.");const a=nums(r[0],4),b=nums(r[1],4);for(const p of [a,b]){valid(p[0],0,23);valid(p[1],0,59);valid(p[2],0,23);valid(p[3],0,59);if(p[0]*60+p[1]>=p[2]*60+p[3])throw Error("Bắt đầu phải trước kết thúc.");}return {a,b}}
const time=x=>Math.floor(x/60)+":"+String(x%60).padStart(2,"0");
function scheduleScene(v,a,b,fin=false){
 let z=shell("CUNG THIẾU NHI · HAI KHUNG GIỜ","Chồng ít nhất một phút mới trùng; chạm đầu mút vẫn đi được",P.violet);
 z+=chip(24,66,190,"BẮT ĐẦU GIAO",v.bd??"—",P.blue)+chip(225,66,190,"KẾT THÚC GIAO",v.kt??"—",P.teal)+chip(426,66,190,"SỐ PHÚT GIAO",v.giao??"—",P.violet);
 z+=r(24,126,592,142,"#fff","#c4dce7",15);
 const p=[a[0]*60+a[1],a[2]*60+a[3]],q=b?[b[0]*60+b[1],b[2]*60+b[3]]:null,lo=Math.min(p[0],q?q[0]:p[0]),hi=Math.max(p[1],q?q[1]:p[1]),x=t=>140+(t-lo)*430/(hi-lo);
 for(const [i,w]of [p,q].entries())if(w){const y=152+i*51,col=i?P.teal:P.blue;z+=t(42,y+17,i?"LỊCH 2":"LỊCH 1",11,col)+r(x(w[0]),y,x(w[1])-x(w[0]),23,i?"#d6f1e4":"#ddeafa",col,5)+t(x(w[0]),y-4,time(w[0]),10,P.muted)+t(x(w[1]),y+37,time(w[1]),10,P.muted,"end")}
 if(v.giao!==undefined&&v.giao>0){z+=mark(`M ${x(v.bd)} 145 V 242 M ${x(v.kt)} 145 V 242 M ${x(v.bd)} 239 H ${x(v.kt)}`,P.violet,2);}
 z+=t(320,259,"Trục phút cùng tỷ lệ · mốc tính từ 00:00",10,P.muted,"middle");
 return z+bottom(fin?"Giao "+v.giao+" phút → "+v.output+".":"Đổi giờ/phút về phút rồi tìm khoảng thời gian chung.",P.violet)
}
const TG036={
 metric:{key:"giao",label:"Số phút giao nhau"},hook:"Quy đổi về phút; chỉ trùng lịch khi phần giao có độ dài dương.",
 concept:[{title:"Cùng đơn vị phút",text:"Mốc h giờ m phút đổi thành h×60+m phút kể từ 00:00."},{title:"Tìm phần giao",text:"Phần chung bắt đầu ở mốc bắt đầu muộn hơn, kết thúc ở mốc kết thúc sớm hơn. Nếu kết thúc không sau bắt đầu, không có phút chung."},{title:"Chạm không trùng",text:"Nếu hai lịch chạm đúng một mốc thì giao 0 phút. Chỉ YES khi giao ít nhất 1 phút."}],
 strategy:[{title:"Đọc hai lịch",text:"Đọc mỗi dòng bốn số giờ phút đầu/cuối.",formula:"h1,m1,h2,m2=map(int,input().split())"},{title:"Đổi và lấy giao",text:"Đổi 4 mốc; bd=max hai mốc đầu, kt=min hai mốc cuối.",formula:"giao=max(0,kt-bd)"},{title:"In YES/NO",text:"Giao từ 1 phút trở lên thì YES, còn lại NO.",formula:'if giao>=1: print("YES")'}],
 python:'h1, m1, h2, m2 = map(int, input().split())\nh3, m3, h4, m4 = map(int, input().split())\nbd1 = h1*60 + m1\nkt1 = h2*60 + m2\nbd2 = h3*60 + m3\nkt2 = h4*60 + m4\nbd = max(bd1, bd2)\nkt = min(kt1, kt2)\ngiao = max(0, kt-bd)\nif giao >= 1:\n    print("YES")\nelse:\n    print("NO")',
 parse:scheduleParse,
 trace({a,b}){scheduleParse(a.join(" ")+"\n"+b.join(" "));const v={h1:a[0],m1:a[1],h2:a[2],m2:a[3]},frames=[];let bb=null;const add=(ln,title,detail,fin=false)=>frames.push(frame(ln,title,detail,v,scheduleScene(v,a,bb,fin)));
 add(1,"Đọc lịch 1","Đọc giờ/phút đầu và cuối.");bb=b;Object.assign(v,{h3:b[0],m3:b[1],h4:b[2],m4:b[3]});add(2,"Đọc lịch 2","Đọc đủ mốc của hai lịch.");
 for(const [i,k,p]of [[3,"bd1",a.slice(0,2)],[4,"kt1",a.slice(2)],[5,"bd2",b.slice(0,2)],[6,"kt2",b.slice(2)]]){v[k]=p[0]*60+p[1];add(i,"Đổi mốc "+k,`${p[0]}×60+${p[1]}=${v[k]} phút.`)}
 v.bd=Math.max(v.bd1,v.bd2);add(7,"Đầu phần giao",`max = ${v.bd} phút.`);v.kt=Math.min(v.kt1,v.kt2);add(8,"Cuối phần giao",`min = ${v.kt} phút.`);v.giao=Math.max(0,v.kt-v.bd);add(9,"Đếm phút chung",`max(0,${v.kt}-${v.bd}) = ${v.giao}.`);
 const output=v.giao>=1?"YES":"NO";v.output=output;add(output==="YES"?11:13,"In kết quả",`In ${output}.`,true);return {output,frames};
 },
 quiz:[{prompt:"Ví dụ 1: phần giao bắt đầu lúc nào?",answer:"9:45",why:"Bắt đầu muộn hơn là 9:45."},{prompt:"Phần giao kết thúc lúc nào?",answer:"10:30",why:"Kết thúc sớm hơn."},{prompt:"Giao 45 phút, in gì?",answer:"YES",why:"45≥1."}],
 mistake:{wrong:"if kt >= bd:",why:"Hai lịch chạm mốc có kt=bd, không giao phút nào.",input:"7 30 9 0\n9 0 10 30",wrongOutput:"YES"},
 challenge:{input:"8 0 9 0\n8 59 10 0",output:"YES",why:"Giao đúng 1 phút."},
 tests:[test("8 0 10 30\n9 45 11 15","YES","Ví dụ 1."),test("7 30 9 0\n9 0 10 30","NO","Ví dụ 2."),test("8 0 9 0\n8 59 10 0","YES","Giao 1 phút."),test("0 0 0 1\n0 1 0 2","NO","Chạm đầu ngày."),test("0 0 23 59\n23 58 23 59","YES","Khoảng gần hết ngày."),test("8 0 9 0\n7 0 8 0","NO","Chạm đảo thứ tự."),test("8 0 9 0\n10 0 11 0","NO","Rời."),test("8 0 9 0\n8 0 9 0","YES","Trùng hoàn toàn."),test("8 0 10 0\n8 30 9 0","YES","Bao chứa."),test("9 0 10 0\n8 30 9 30","YES","Đảo lịch bắt đầu.")]
};
function distinctParse(raw){const r=rows(raw);if(r.length!==2)throw Error("Cần hai dòng.");const [N]=nums(r[0],1);valid(N,2,100000);const a=nums(r[1],N);a.forEach(x=>valid(x,1,1000000));if(!a.some(x=>x!==a[0]))throw Error("Cần ít nhất hai giá trị phân biệt.");return {N,a}}
function distinctScene(v,info={}){
 let a=shell("ĐIỂM TRANH · MỨC LỚN NHÌ VÀ NHỎ NHÌ","Khác hẳn mức cao nhất/thấp nhất; không đếm giá trị trùng",P.teal);
 a+=chip(24,66,190,"GIÁ TRỊ ĐANG XÉT",v.x??"—",P.blue)+chip(225,66,190,"LỚN NHÌ",v.lon2===0||v.lon2===undefined?"—":v.lon2,P.teal)+chip(426,66,190,"NHỎ NHÌ",v.nho2===1000001||v.nho2===undefined?"—":v.nho2,P.violet);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 const vals=[["NHỎ NHẤT",v.mn,P.violet],["NHỎ NHÌ",v.nho2===1000001?undefined:v.nho2,P.violet],["LỚN NHÌ",v.lon2===0?undefined:v.lon2,P.teal],["LỚN NHẤT",v.mx,P.teal]];
 for(let i=0;i<4;i++){const x=42+i*143,[label,n,col]=vals[i];a+=r(x,147,132,91,"#edf4f8",col,10)+t(x+66,167,label,10,col,"middle")+t(x+66,204,n??"—",String(n).length>6?16:21,col,"middle",850)+t(x+66,226,n===undefined?"Chưa tìm":"Giá trị thật",10,P.muted,"middle")}
 a+=t(320,259,"Đã xét "+(v.xet??0)+"/"+v.N+" vị trí trong lượt tìm mức nhì.",11,P.muted,"middle");
 return a+bottom(info.final?"In "+v.output+".":"Mức nhì phải khác hẳn cực trị; hai mức nhì có thể cùng giá trị.",P.teal)
}
const DL105={
 metric:{key:"lon2",label:"Mức lớn thứ hai đang tìm"},hook:"Tìm cực trị trước, rồi loại các giá trị bằng cực trị khi tìm mức nhì.",
 concept:[{title:"Hai giá trị phân biệt",text:"Lớn thứ hai phải nhỏ hơn hẳn max; nhỏ thứ hai phải lớn hơn hẳn min. Ví dụ 9,9,8: lớn nhì là 8."},{title:"Tìm cực trị",text:"Dùng max(a) và min(a). Đề đảm bảo ít nhất hai giá trị khác nhau, nên luôn có đáp án."},{title:"Duyệt điều kiện chặt",text:"Giữ lon2 lớn nhất trong x<mx và nho2 nhỏ nhất trong x>mn. Mốc 0 và 1000001 nằm ngoài phạm vi giá trị, nên sẽ được thay bằng số thật."}],
 strategy:[{title:"Đọc và tìm max/min",text:"Đọc N và a, tính mx và mn.",formula:"mx=max(a); mn=min(a)"},{title:"Tìm mức nhì",text:"Duyệt x, chỉ cập nhật theo hai bất đẳng thức chặt.",formula:"if x < mx and x > lon2: lon2=x; if x>mn and x<nho2: nho2=x"},{title:"In kết quả",text:"In lớn nhì trước nhỏ nhì sau.",formula:"print(lon2,nho2)"}],
 python:"N = int(input())\na = list(map(int, input().split()))\nmx = max(a)\nmn = min(a)\nlon2 = 0\nnho2 = 1000001\nfor x in a:\n    if x < mx and x > lon2:\n        lon2 = x\n    if x > mn and x < nho2:\n        nho2 = x\nprint(lon2, nho2)",
 parse:distinctParse,
 trace({N,a}){valid(N,2,100000);if(!Array.isArray(a)||a.length!==N||!a.some(x=>x!==a[0]))throw Error("Sai dãy.");a.forEach(x=>valid(x,1,1000000));const v={N},frames=[];const add=(ln,title,detail,info={})=>frames.push(frame(ln,title,detail,v,distinctScene(v,info)));
 add(1,"Đọc N",`Có ${N} số.`);v.a=excerpt(a);add(2,"Đọc dãy","Đọc đủ N phần tử.");v.mx=a.reduce((s,x)=>Math.max(s,x),0);add(3,"Tìm lớn nhất",`mx = ${v.mx}.`);v.mn=a.reduce((s,x)=>Math.min(s,x),1000001);add(4,"Tìm nhỏ nhất",`mn = ${v.mn}.`);v.lon2=0;add(5,"Đặt mốc lớn nhì","0 chưa phải giá trị thật.");v.nho2=1000001;add(6,"Đặt mốc nhỏ nhì","1000001 chưa phải giá trị thật.");v.xet=0;let prev=0;
 for(const x of a){v.x=x;v.xet++;const up=x<v.mx&&x>v.lon2,down=x>v.mn&&x<v.nho2;if(up)v.lon2=x;if(up&&choose(v.xet,N)&&N<=80)add(9,"Cập nhật lớn nhì",`Giữ ${x} vì nhỏ hơn mx và lớn hơn mốc cũ.`);if(down)v.nho2=x;if(choose(v.xet,N)){const gap=v.xet-prev-1;add(down?11:10,"Xét giá trị "+v.xet,(gap?"Đã xét đủ "+gap+" giá trị giữa các khung; ":"")+`x=${x}; cập nhật theo điều kiện chặt.`);prev=v.xet}}
 const output=v.lon2+" "+v.nho2;v.output=output;add(12,"In hai mức nhì",`In ${output}.`,{final:true});return {output,frames};
 },
 quiz:[{prompt:"Ví dụ 1: mx là bao nhiêu?",answer:"9",why:"Lớn nhất là 9."},{prompt:"Lớn nhì phân biệt?",answer:"8",why:"Nhỏ hơn hẳn 9."},{prompt:"Nhỏ nhì phân biệt?",answer:"5",why:"Lớn hơn hẳn 3."}],
 mistake:{wrong:"a.sort(); print(a[-2],a[1])",why:"Nếu cực trị trùng, phần tử ở vị trí thứ hai có thể vẫn bằng cực trị.",input:"4\n7 7 2 2",wrongOutput:"7 2"},
 challenge:{input:"5\n1 4 2 4 1",output:"2 2",why:"Mức nhì của cả hai phía đều là 2."},
 tests:[test("6\n8 5 9 9 3 5","8 5","Ví dụ 1."),test("4\n7 7 2 2","2 7","Ví dụ 2."),test("2\n1 2","1 2","Biên nhỏ."),test("2\n2 1","1 2","Đảo thứ tự."),test("3\n1 2 3","2 2","Cùng mức nhì."),test("5\n1 4 2 4 1","2 2","Trùng cực trị."),test("4\n1 1 2 3","2 2","Trùng min."),test("4\n1 2 3 3","2 2","Trùng max."),test("2\n1 1000000","1 1000000","Biên giá trị."),test("4\n4 3 2 1","3 2","Giảm dần.")]
};
function gridParse(raw){const r=rows(raw);if(r.length!==1)throw Error("Cần một dòng.");const [M,N]=nums(r[0],2);return {M:valid(M,1,1000),N:valid(N,1,1000)}}
function gridScene(v,fin=false){
 let a=shell("LƯỚI MỸ THUẬT · VUÔNG VÀ CHỮ NHẬT","Chọn hai biên hàng và hai biên cột; tách riêng hình vuông",P.violet);
 a+=chip(24,66,190,"TỔNG HÌNH CHỮ NHẬT",v.tong??"—",P.blue)+chip(225,66,190,"SỐ HÌNH VUÔNG",v.vuong??"—",P.teal)+chip(426,66,190,"KHÔNG VUÔNG",v.khong??"—",P.violet);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 const {M,N}=v,scale=Math.min(305/N,112/M),w=N*scale,h=M*scale,x=43+(305-w)/2,y=141+(112-h)/2;
 a+=r(x,y,w,h,"#edf3f8",P.blue,0);
 if(M<=15&&N<=15){for(let i=1;i<M;i++)a+=line(x,y+i*scale,x+w,y+i*scale,"#adc9da",1);for(let j=1;j<N;j++)a+=line(x+j*scale,y,x+j*scale,y+h,"#adc9da",1);}
 if(v.k!==undefined){a+=r(x,y,v.k*scale,v.k*scale,"#bfe9d9",P.teal,0);a+=t(380,172,"KÍCH THƯỚC "+v.k+"×"+v.k,12,P.teal)+t(380,195,"Vị trí đặt: "+((M-v.k+1)*(N-v.k+1)),13,P.blue);}
 a+=t(380,224,"Lưới "+M+"×"+N,13,P.ink)+t(380,247,M>15||N>15?"Sơ đồ tỷ lệ, không vẽ mọi đường":"Hiện đủ đường kẻ",10,P.muted);
 return a+bottom(fin?"In "+v.output+".":"Ô vuông mẫu là một vị trí; phép đếm xét tất cả vị trí đặt.",P.violet)
}
const DT089={
 metric:{key:"vuong",label:"Số hình vuông đã đếm"},hook:"Đếm mọi hình chữ nhật, đếm riêng vuông theo cạnh rồi lấy hiệu.",
 concept:[{title:"Chọn hai đường biên",text:"Có M+1 đường ngang và N+1 đường dọc. Chọn 2 ngang và 2 dọc được một hình chữ nhật, kể cả vuông; số cách là M(M+1)/2 nhân N(N+1)/2."},{title:"Vuông cạnh k",text:"Có M−k+1 vị trí theo hàng và N−k+1 theo cột cho hình vuông k×k. Cộng với k từ 1 đến min(M,N)."},{"title":"Không vuông","text":"Mọi hình vuông đã được tính trong tổng chữ nhật. Trừ số vuông đi để còn đúng chữ nhật không vuông."}],
 strategy:[{title:"Tổng chữ nhật",text:"Dùng hai số tam giác theo M và N.",formula:"tong=(M*(M+1)//2)*(N*(N+1)//2)"},{title:"Đếm vuông",text:"Duyệt k từ 1 đến min(M,N), cộng số chỗ đặt.",formula:"vuong += (M-k+1)*(N-k+1)"},{title:"Lấy hiệu và in",text:"Trừ vuông khỏi tổng, in vuông và không vuông.",formula:"khong=tong-vuong; print(vuong,khong)"}],
 python:"M, N = map(int, input().split())\ntong = (M*(M+1)//2) * (N*(N+1)//2)\nvuong = 0\nfor k in range(1, min(M,N)+1):\n    vuong += (M-k+1)*(N-k+1)\nkhong = tong-vuong\nprint(vuong, khong)",
 parse:gridParse,
 trace({M,N}){gridParse(M+" "+N);const v={M,N},frames=[];const add=(ln,title,detail,fin=false)=>frames.push(frame(ln,title,detail,v,gridScene(v,fin)));
 add(1,"Đọc kích thước",`${M}×${N}.`);v.tong=M*(M+1)/2*(N*(N+1)/2);add(2,"Tổng hình chữ nhật",`Chọn biên được ${v.tong} hình.`);v.vuong=0;add(3,"Khởi tạo vuông","Chưa đếm hình vuông.");
 const n=Math.min(M,N);let prev=0;for(let k=1;k<=n;k++){v.k=k;const x=(M-k+1)*(N-k+1);v.vuong+=x;if(choose(k,n)){const gap=k-prev-1;add(5,"Vuông cạnh "+k,(gap?"Đã đếm đủ "+gap+" kích cỡ giữa các khung; ":"")+`Thêm ${x} hình vuông; tổng ${v.vuong}.`);prev=k}}
 v.khong=v.tong-v.vuong;add(6,"Trừ số vuông",`${v.tong}-${v.vuong}=${v.khong}.`);const output=v.vuong+" "+v.khong;v.output=output;add(7,"In hai số",`In ${output}.`,true);return {output,frames};
 },
 quiz:[{prompt:"Ví dụ 1: số hình vuông 1×1?",answer:"6",why:"2×3=6."},{prompt:"Số vuông 2×2?",answer:"2",why:"(2−2+1)(3−2+1)=2."},{prompt:"Tổng chữ nhật không vuông?",answer:"10",why:"18−8=10."}],
 mistake:{wrong:"print(vuong,tong)",why:"Tổng chữ nhật có cả vuông, phải trừ vuông.",input:"2 3",wrongOutput:"8 18"},
 challenge:{input:"2 4",output:"11 19",why:"Tổng 3×10=30, vuông 8+3=11, không vuông 19."},
 tests:[test("2 3","8 10","Ví dụ 1."),test("3 3","14 22","Ví dụ 2."),test("1 1","1 0","Một ô."),test("1 2","2 1","Một hàng."),test("2 1","2 1","Một cột."),test("2 2","5 4","Lưới vuông."),test("2 4","11 19","Lưới 2×4."),test("4 2","11 19","Đổi hướng."),test("1 1000","1000 499500","Biên dài."),test("1000 1000","333833500 250166416500","Biên lớn.")]
};
function raceParse(raw){const r=rows(raw);if(r.length!==3)throw Error("Cần ba dòng.");const [N]=nums(r[0],1);valid(N,1,10000);const a=nums(r[1],N),b=nums(r[2],N);[...a,...b].forEach(x=>valid(x,1,1000));return {N,a,b}}
function turtle(x,y,c){return `<ellipse cx="${x}" cy="${y}" rx="16" ry="10" fill="${c}" stroke="#365968"/><circle cx="${x+18}" cy="${y}" r="6" fill="${c}"/><circle cx="${x+20}" cy="${y-1}" r="1" fill="#173b54"/><path d="M${x-8} ${y+8} l-4 7 M${x+8} ${y+8} l4 7" stroke="#365968" stroke-width="3" stroke-linecap="round"/>`}
function raceScene(v,info={}){
 let a=shell("ĐƯỜNG ĐUA RÙA · QUÃNG ĐƯỜNG TÍCH LŨY","So vị trí sau mỗi chặng, không so riêng quãng đường chặng đó",P.teal);
 a+=chip(24,66,190,"CHẶNG ĐÃ XÉT",(v.xet??0)+" / "+v.N,P.blue)+chip(225,66,190,"RÙA 1 DẪN",v.dan1??"—",P.teal)+chip(426,66,190,"RÙA 2 DẪN",v.dan2??"—",P.amber);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 const max=Math.max(v.s1??0,v.s2??0,1);
 for(let j=0;j<2;j++){const y=155+j*54,col=j?P.amber:P.teal,n=j?v.s2:v.s1,x=150+350*(n??0)/max;a+=t(42,y+9,j?"RÙA 2":"RÙA 1",11,col)+r(150,y-7,350,19,"#edf3f4","none",9);if(n!==undefined){a+=r(150,y-7,350*n/max,19,col,"none",9)+turtle(x,y+3,j?"#e8bc64":"#70be91")+t(548,y+8,n,13,col,"middle",850)}}
 a+=t(320,258,"Hai đường cùng tỷ lệ · quãng đường tính bằng cm.",11,P.muted,"middle");
 return a+bottom(info.final?"In "+v.output+".":info.w?"Kết thúc chặng: "+info.w+".":"Cộng quãng đường mới vào tổng của từng chú.",P.teal)
}
const MP082={
 metric:{key:"dan1",label:"Số chặng rùa 1 dẫn trước"},hook:"Cộng quãng đường theo từng chặng, rồi so hai tổng sau mỗi chặng; hòa không tính.",
 concept:[{title:"Tổng tích lũy",text:"Mỗi chặng ghi quãng đường đi thêm, không phải tổng từ đầu. Cộng lần lượt vào s1 và s2."},{title:"So cuối chặng",text:"Sau khi đã cộng cả hai, nếu s1>s2 thì rùa 1 dẫn, nếu s2>s1 thì rùa 2 dẫn."},{title:"Hòa không tính",text:"Hai tổng bằng nhau không tăng bên nào. Kết quả là số chặng dẫn trước của mỗi con, không phải tổng quãng đường."}],
 strategy:[{title:"Đọc ba dòng",text:"Đọc N và hai dãy quãng đường; đặt bốn biến 0.",formula:"s1=0; s2=0; dan1=0; dan2=0"},{title:"Cộng và so",text:"Duyệt i từ 0 đến N−1, cộng a[i] và b[i] trước khi so.",formula:"s1 += a[i]; s2 += b[i]"},{"title":"Đếm và in",text:"Chỉ tăng khi lớn hơn chặt; in dan1, dan2.",formula:"if s1>s2: dan1+=1; elif s2>s1: dan2+=1"}],
 python:"N = int(input())\na = list(map(int, input().split()))\nb = list(map(int, input().split()))\ns1 = 0\ns2 = 0\ndan1 = 0\ndan2 = 0\nfor i in range(N):\n    s1 += a[i]\n    s2 += b[i]\n    if s1 > s2:\n        dan1 += 1\n    elif s2 > s1:\n        dan2 += 1\nprint(dan1, dan2)",
 parse:raceParse,
 trace({N,a,b}){raceParse(N+"\n"+a.join(" ")+"\n"+b.join(" "));const v={N},frames=[];const add=(ln,title,detail,info={})=>frames.push(frame(ln,title,detail,v,raceScene(v,info)));
 add(1,"Đọc N",`${N} chặng.`);v.a=excerpt(a);add(2,"Đọc dãy rùa 1","Đọc đủ N quãng đường.");v.b=excerpt(b);add(3,"Đọc dãy rùa 2","Đọc đủ N quãng đường.");for(const [j,k]of ["s1","s2","dan1","dan2"].entries()){v[k]=0;add(j+4,"Khởi tạo "+k,`${k}=0.`);}
 v.xet=0;let prev=0;for(let i=0;i<N;i++){v.i=i;v.s1+=a[i];v.s2+=b[i];v.xet=i+1;let ln,w;if(v.s1>v.s2){v.dan1++;ln=12;w="Rùa 1 dẫn"}else if(v.s2>v.s1){v.dan2++;ln=14;w="Rùa 2 dẫn"}else{ln=13;w="Hòa"}if(choose(i+1,N)){const gap=i-prev;add(ln,"Chặng "+(i+1),(gap?"Đã thực hiện đủ "+gap+" chặng giữa các khung; ":"")+`Tổng ${v.s1} và ${v.s2} cm; ${w}.`,{w});prev=i+1}}
 const output=v.dan1+" "+v.dan2;v.output=output;add(15,"In số chặng dẫn",`In ${output}.`,{final:true});return {output,frames};
 },
 quiz:[{prompt:"Ví dụ 1: sau chặng 1, tổng hai rùa?",answer:"10 8",why:"Từ 0 cộng 10 và 8."},{prompt:"Sau chặng 2 hai tổng thế nào?",answer:"15 15",why:"10+5 và 8+7 bằng nhau."},{prompt:"Kết quả ví dụ 1?",answer:"2 2",why:"Rùa 1 dẫn chặng 1,5; rùa 2 dẫn 3,4."}],
 mistake:{wrong:"if a[i] > b[i]: dan1 += 1",why:"So riêng quãng đường chặng, không so tổng tích lũy.",input:"2\n10 1\n1 2",wrongOutput:"1 1"},
 challenge:{input:"2\n10 1\n1 2",output:"2 0",why:"Tổng sau các chặng 10>1 và 11>3."},
 tests:[test("5\n10 5 8 4 12\n8 7 10 3 6","2 2","Ví dụ 1."),test("4\n6 4 9 5\n9 2 6 8","1 3","Ví dụ 2."),test("1\n1\n1","0 0","Hòa."),test("1\n2\n1","1 0","Rùa 1 dẫn."),test("1\n1\n2","0 1","Rùa 2 dẫn."),test("2\n10 1\n1 2","2 0","Tích lũy khác từng chặng."),test("2\n1 2\n2 1","0 1","Chặng 2 hòa."),test("3\n3 1 1\n1 4 1","1 2","Đổi người dẫn."),test("3\n1000 1000 1000\n1 1 1","3 0","Biên quãng đường."),test("3\n1 2 3\n1 2 3","0 0","Tất cả hòa.")]
};
const lessons={TG036,DL105,DT089,MP082};if(typeof module!=="undefined"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS||(root.GMDT_LESSONS={}),lessons);
})(typeof window!=="undefined"?window:globalThis);
