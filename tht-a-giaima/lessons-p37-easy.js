/* GIẢI MÃ ĐỀ THI Bảng A · Trang 37. Hai mô hình SVG gốc, trạng thái từ lời giải. */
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
function heightParse(raw){const r=rows(raw);if(r.length!==2)throw Error("Cần hai dòng.");const [N]=nums(r[0],1);valid(N,1,50000);const a=nums(r[1],N);a.forEach(x=>valid(x,1,100000));return {N,a}}
function heightScene(v,info={}){
 let a=shell("ĐỘI HÌNH CHỤP ẢNH · TĂNG CHIỀU CAO","Không hạ thấp, chỉ kê tối thiểu để bạn sau cao hơn một cm",P.teal);
 a+=chip(24,66,190,"BẠN ĐÃ XÉT",v.xet??"—",P.blue)+chip(225,66,190,"CHIỀU CAO ĐANG GIỮ",v.prev??"—",P.teal)+chip(426,66,190,"TỔNG CM KÊ",v.add_sum??"—",P.violet);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 const k=info.current,prev=info.old;
 if(k!==undefined){const nh=info.new??k,max=Math.max(nh,prev??0,1),bar=(x,n,col)=>r(x,235-76*n/max,65,76*n/max,col,"none",4);
 bar(129,prev??nh,"#aac8df");bar(284,k,"#b5d8c0");if(nh>k)a+=r(284,235-76*nh/max,65,76*(nh-k)/max,"#dbbee9",P.violet,3);
 a+=t(161,251,prev??nh,12,P.blue,"middle")+t(316,251,nh,12,P.teal,"middle")+t(161,149,"TRƯỚC",11,P.muted,"middle")+t(316,149,"BẠN MỚI",11,P.muted,"middle");
 a+=t(420,169,"Gốc: "+k,13,P.ink)+t(420,193,"Kê: "+(nh-k),14,P.violet)+t(420,217,"Mới: "+nh,14,P.teal);}
 else a+=t(320,200,"Giữ đúng chiều cao cần thiết của từng bạn.",13,P.ink,"middle");
 return a+bottom(info.final?"In "+v.output+".":"Chiều cao mới = max(chiều cao gốc, trước + 1).",P.teal)
}
const TU111={
 metric:{key:"add_sum",label:"Tổng centimet tăng thêm"},hook:"Giữ bạn đầu, mỗi bạn sau chỉ nâng vừa đủ cao hơn bạn trước.",
 concept:[{title:"Chỉ được tăng",text:"Chiều cao mới của mỗi bạn không được nhỏ hơn chiều cao gốc."},{title:"Tăng chặt tối thiểu",text:"Chiều cao mới của bạn sau phải ít nhất prev+1. Chọn max(h[i],prev+1) là giá trị nhỏ nhất thỏa cả hai."},{title:"Tối ưu toàn dãy",text:"Giữ bạn đầu. Mỗi bước chọn giá trị nhỏ nhất hợp lệ; nếu nâng cao hơn thì không giảm tổng kê và còn có thể buộc các bạn sau nâng hơn."}],
 strategy:[{title:"Đọc và giữ đầu",text:"Đọc N,dãy h, đặt prev=h[0], add_sum=0.",formula:"prev=h[0]; add_sum=0"},{"title":"Từng bạn sau","text":"Tìm moi=max(h[i],prev+1), cộng chênh và cập nhật prev.",formula:"moi=max(h[i],prev+1); add_sum+=moi-h[i]; prev=moi"},{"title":"In","text":"In tổng lượng tăng và chiều cao cuối.",formula:"print(add_sum,prev)"}],
 python:"N = int(input())\nh = list(map(int, input().split()))\nprev = h[0]\nadd_sum = 0\nfor i in range(1, N):\n    moi = max(h[i], prev+1)\n    add_sum += moi-h[i]\n    prev = moi\nprint(add_sum, prev)",
 parse:heightParse,
 trace({N,a}){heightParse(N+"\n"+a.join(" "));const v={N},frames=[];const add=(ln,title,detail,info={})=>frames.push(frame(ln,title,detail,v,heightScene(v,info)));add(1,"Đọc N",`Có ${N} bạn.`);v.h=excerpt(a);add(2,"Đọc chiều cao","Đọc đủ N chiều cao.");v.prev=a[0];v.xet=1;add(3,"Giữ bạn đầu",`prev=${v.prev}.`,{current:a[0],new:a[0]});v.add_sum=0;add(4,"Khởi tạo tổng","Chưa nâng thêm cm nào.");
 let last=1;for(let i=1;i<N;i++){const old=v.prev,moi=Math.max(a[i],old+1);Object.assign(v,{i,moi});v.add_sum+=moi-a[i];v.prev=moi;v.xet=i+1;if(choose(i+1,N)){const gap=i-last;add(8,"Xếp bạn "+(i+1),(gap?"Đã xếp đủ "+gap+" bạn giữa các khung; ":"")+`Gốc ${a[i]}, cần ít nhất ${old+1}, chọn ${moi}, thêm ${moi-a[i]} cm.`,{old,current:a[i],new:moi});last=i+1}}
 const output=v.add_sum+" "+v.prev;v.output=output;add(9,"In kết quả",`In ${output}.`,{final:true});return {output,frames};},
 quiz:[{prompt:"Ví dụ 1: bạn đầu cao bao nhiêu?",answer:"1",why:"Giữ nguyên h[0]."},{prompt:"Sau chiều cao 5, bạn cao 2 phải nâng lên bao nhiêu?",answer:"6",why:"Cần cao hơn 5 ít nhất một."},{prompt:"Kết quả cần in?",answer:"14 8",why:"Tăng 14 cm, bạn cuối cao 8."}],
 mistake:{wrong:"moi=max(h[i],prev)",why:"Cho phép chiều cao bằng nhau, trái tăng chặt.",input:"4\n10 10 10 10",wrongOutput:"0 10"},
 challenge:{input:"4\n5 1 9 1",output:"14 10",why:"Dãy mới 5,6,9,10; tăng 0+5+0+9=14."},
 tests:[test("5\n1 5 2 4 1","14 8","Ví dụ 1."),test("4\n10 10 10 10","6 13","Ví dụ 2."),test("1\n1","0 1","Một bạn."),test("1\n100000","0 100000","Biên cao."),test("3\n1 2 3","0 3","Đã tăng chặt."),test("3\n3 2 1","6 5","Giảm dần."),test("3\n1 1 1","3 3","Toàn bằng."),test("4\n5 1 9 1","14 10","Ngắt bởi cao hơn."),test("2\n100000 1","100000 100001","Nâng lớn."),test("3\n100000 100000 100000","3 100002","Tăng qua giới hạn đầu vào.")]
};
function cartParse(raw){const r=rows(raw),[N]=nums(r[0],1);valid(N,1,50000);if(r.length!==N+1)throw Error("Cần N dòng hàng.");const a=r.slice(1).map(x=>nums(x,2));for(const [q,p]of a){valid(q,1,100);valid(p,1,100000)}return {N,a}}
function cartScene(v,info={}){
 let a=shell("NHÀ SÁCH · HÓA ĐƠN CHIẾT KHẤU","Tính tổng gốc trước, giảm theo ngưỡng, làm tròn tiền giảm xuống",P.violet);
 a+=chip(24,66,190,"TỔNG GỐC",v.sub??"—",P.blue)+chip(225,66,190,"TIỀN GIẢM",v.disc??"—",P.teal)+chip(426,66,190,"PHẢI TRẢ",v.pay??"—",P.violet);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 if(v.q!==undefined){a+=r(42,142,249,54,"#e4edf9",P.blue,8)+t(54,158,"MẶT HÀNG "+v.xet,10,P.muted)+t(54,181,v.q+" × "+v.p+" đ",15,P.blue)}else a+=t(54,170,"Chưa đọc mặt hàng.",12,P.muted);
 const choices=[[0,"DƯỚI 200.000"],[5,"200.000–499.999"],[15,"TỪ 500.000"]];
 choices.forEach(([rate,label],i)=>{const y=142+i*37,col=v.rate===rate?P.teal:P.blue;a+=r(313,y,284,32,v.rate===rate?"#d6f1e5":"#eaf1f7",col,6)+t(325,y+21,label,11,P.muted)+t(579,y+21,rate+"%",14,col,"end",850)});
 a+=t(42,221,"Đã cộng "+(v.xet??0)+"/"+v.N+" mặt hàng.",11,P.muted)+t(42,245,"Tiền giảm = tổng × % // 100",11,P.ink);
 return a+bottom(info.final?"In "+v.output+".":"Chỉ chọn đúng một mức giảm trên toàn hóa đơn.",P.violet)
}
const TT119={
 metric:{key:"sub",label:"Tổng tiền gốc đã cộng"},hook:"Cộng giá trị từng dòng hàng, chọn mức giảm theo tổng gốc, chia nguyên tiền giảm.",
 concept:[{title:"Tổng giỏ hàng",text:"Mỗi dòng có q sản phẩm, giá p đồng mỗi sản phẩm, thành tiền q×p. Cộng mọi dòng."},{title:"Ngưỡng chiết khấu",text:"Từ 500000 giảm 15%; nếu chưa đến 500000 nhưng từ 200000 giảm 5%; thấp hơn không giảm."},{title:"Làm tròn xuống tiền giảm",text:"Tính disc=sub×rate//100 bằng số nguyên, rồi pay=sub−disc. Không dùng số thực hoặc làm tròn gần nhất."}],
 strategy:[{title:"Đọc và cộng",text:"Đọc N, mỗi dòng q,p, cộng sub.",formula:"sub += q*p"},{"title":"Chọn tỷ lệ","text":"Xét ngưỡng cao trước, rồi ngưỡng thấp.",formula:"if sub>=500000: rate=15; elif sub>=200000: rate=5; else: rate=0"},{"title":"Tính và in","text":"Tính tiền giảm bằng //100, trừ ra tiền trả.",formula:"disc=sub*rate//100; pay=sub-disc; print(sub,disc,pay)"}],
 python:"N = int(input())\nsub = 0\nfor i in range(N):\n    q, p = map(int, input().split())\n    sub += q*p\nif sub >= 500000:\n    rate = 15\nelif sub >= 200000:\n    rate = 5\nelse:\n    rate = 0\ndisc = sub*rate//100\npay = sub-disc\nprint(sub, disc, pay)",
 parse:cartParse,
 trace({N,a}){cartParse(N+"\n"+a.map(x=>x.join(" ")).join("\n"));const v={N},frames=[];const add=(ln,title,detail,info={})=>frames.push(frame(ln,title,detail,v,cartScene(v,info)));add(1,"Đọc N",`Có ${N} mặt hàng.`);v.sub=0;v.xet=0;add(2,"Khởi tạo tổng","sub=0.");let last=0;
 for(let i=0;i<N;i++){const [q,p]=a[i];Object.assign(v,{i,q,p,xet:i+1});v.sub+=q*p;if(choose(i+1,N)){const gap=i-last;add(5,"Cộng hàng "+(i+1),(gap?"Đã cộng đủ "+gap+" dòng hàng giữa các khung; ":"")+`${q}×${p}=${q*p}, tổng gốc ${v.sub}.`);last=i+1}}
 v.rate=v.sub>=500000?15:v.sub>=200000?5:0;add(v.rate===15?7:v.rate===5?9:11,"Chọn chiết khấu",`Tổng ${v.sub}, giảm ${v.rate}%.`);v.disc=Math.floor(v.sub*v.rate/100);add(12,"Tiền giảm",`${v.sub}×${v.rate}//100=${v.disc}.`);v.pay=v.sub-v.disc;add(13,"Tiền phải trả",`${v.sub}−${v.disc}=${v.pay}.`);const output=[v.sub,v.disc,v.pay].join(" ");v.output=output;add(14,"In ba số",`In ${output}.`,{final:true});return {output,frames};},
 quiz:[{prompt:"Ví dụ 1: dòng đầu thành tiền bao nhiêu?",answer:"120000",why:"2×60000."},{prompt:"Tổng 250000 thuộc mức giảm mấy phần trăm?",answer:"5",why:"200000≤250000<500000."},{prompt:"Ba số cần in?",answer:"250000 12500 237500",why:"Giảm 5% là 12500."}],
 mistake:{wrong:"disc=round(sub*rate/100)",why:"Tiền giảm phải làm tròn xuống. 200019×5%=10000,95 thì lấy 10000.",input:"3\n2 100000\n1 10\n1 9",wrongOutput:"200019 10001 190018"},
 challenge:{input:"3\n2 100000\n1 10\n1 9",output:"200019 10000 190019",why:"5%, lấy phần nguyên tiền giảm."},
 tests:[test("3\n2 60000\n5 20000\n1 30000","250000 12500 237500","Ví dụ 1."),test("2\n10 40000\n4 50000","600000 90000 510000","Ví dụ 2."),test("1\n1 1","1 0 1","Biên nhỏ."),test("2\n1 100000\n1 99999","199999 0 199999","Dưới ngưỡng."),test("1\n2 100000","200000 10000 190000","Đúng ngưỡng 5%."),test("2\n4 100000\n1 99999","499999 24999 475000","Ngay dưới 15%."),test("1\n5 100000","500000 75000 425000","Đúng 15%."),test("3\n2 100000\n1 10\n1 9","200019 10000 190019","Floor chiết khấu."),test("2\n5 100000\n1 7","500007 75001 425006","Floor mức 15%."),test("1\n100 100000","10000000 1500000 8500000","Biên dòng hàng.")]
};
function pairParse(raw){const r=rows(raw);if(r.length!==1)throw Error("Cần một dòng.");const [N,K]=nums(r[0],2);return {N:valid(N,1,5000),K:valid(K,0,5000)}}
function pairScene(v,fin=false){
 let a=shell("GÓC TOÁN VUI · CẶP VƯỢT MỐC","a≤b, a+b=N, cả a và b đều >K",P.teal);
 a+=chip(24,66,190,"MỐC K",v.K,P.blue)+chip(225,66,190,"GIỚI HẠN LỚN NHẤT",v.hi??"—",P.violet)+chip(426,66,190,"SỐ CẶP",v.dem??"—",P.teal);a+=r(24,126,592,142,"#fff","#c4dce7",15);
 a+=t(42,151,"a nhỏ nhất: "+(v.lo??"—"),12,P.blue)+t(42,173,"a lớn nhất: "+(v.hi??"—"),12,P.violet);
 if(v.lo!==undefined&&v.hi!==undefined&&v.lo<=v.hi){const n=Math.min(4,v.hi-v.lo+1),ids=Array.from({length:n},(_,i)=>v.lo+i);const dx=112,x0=400-dx*(n-1)/2;
 ids.forEach((x,i)=>{let xx=x0+i*dx;a+=r(xx-49,185,98,48,"#d6f1e5",P.teal,7)+t(xx,205,x+" + "+(v.N-x),12,P.teal,"middle")+t(xx,223,"= "+v.N,10,P.muted,"middle")});}
 else if(v.hi!==undefined)a+=t(320,210,"Khoảng rỗng: không có cặp.",14,P.red,"middle");
 a+=t(320,257,"Duyệt a tăng dần để mỗi cặp chỉ xuất hiện một lần.",11,P.muted,"middle");
 return a+bottom(fin?"In "+v.dem+" cặp.":"Giới hạn dưới K+1, giới hạn trên min(N//2,N−K−1).",P.teal)
}
const SH137={
 metric:{key:"dem",label:"Số cặp hợp lệ"},hook:"Tìm đoạn nguyên của a thỏa đồng thời ba điều kiện, đếm số phần tử trong đoạn.",
 concept:[{title:"a lớn hơn K",text:"Vì K≥0 và a>K, số a nhỏ nhất là K+1."},{title:"Hai giới hạn trên",text:"a≤N−a nên a≤N//2; b=N−a>K nên a≤N−K−1. Phải thỏa cả hai, lấy min."},{title:"Đếm đoạn",text:"Nếu lo≤hi, có hi−lo+1 số nguyên. Ngược lại không có, in 0."}],
 strategy:[{title:"Đọc N,K",text:"Hai số cùng dòng.",formula:"N,K=map(int,input().split())"},{"title":"Tìm đoạn","text":"lo=K+1, hi=min(N//2,N−K−1).",formula:"lo=K+1; hi=min(N//2,N-K-1)"},{"title":"Đếm và in","text":"Chặn số đếm dưới 0.",formula:"dem=max(0,hi-lo+1); print(dem)"}],
 python:"N, K = map(int, input().split())\nlo = K+1\nhi = min(N//2, N-K-1)\ndem = max(0, hi-lo+1)\nprint(dem)",
 parse:pairParse,
 trace({N,K}){pairParse(N+" "+K);const v={N,K},frames=[];const add=(ln,title,detail,fin=false)=>frames.push(frame(ln,title,detail,v,pairScene(v,fin)));add(1,"Đọc N,K",`N=${N}, K=${K}.`);v.lo=K+1;add(2,"Giới hạn dưới",`a≥${v.lo}.`);v.hi=Math.min(Math.floor(N/2),N-K-1);add(3,"Giới hạn trên",`a≤${v.hi}.`);v.dem=Math.max(0,v.hi-v.lo+1);add(4,"Đếm số nguyên",`max(0,${v.hi}-${v.lo}+1)=${v.dem}.`);const output=String(v.dem);v.output=output;add(5,"In kết quả",`In ${output}.`,true);return {output,frames};},
 quiz:[{prompt:"Ví dụ 1 N=2,K=0: a nhỏ nhất?",answer:"1",why:"K+1=1."},{prompt:"a lớn nhất?",answer:"1",why:"min(1,1)=1."},{prompt:"Số cặp là bao nhiêu?",answer:"1",why:"Chỉ 1+1."}],
 mistake:{wrong:"lo=K",why:"Cần a>K, không phải a≥K. K=1 bỏ a=1.",input:"4 1",wrongOutput:"2"},
 challenge:{input:"11 3",output:"2",why:"a=4 hoặc 5, b=7 hoặc 6."},
 tests:[test("2 0","1","Ví dụ 1."),test("4 0","2","Ví dụ 2."),test("1 0","0","Không hai số dương."),test("4 1","1","Cả hai >1."),test("4 2","0","Không vượt mốc."),test("11 3","2","Hai cặp."),test("5000 0","2500","Biên lớn."),test("5000 2499","1","Cặp giữa."),test("5000 2500","0","Mốc đúng nửa."),test("1 5000","0","K lớn hơn N.")]
};
function digitParse(raw){const r=rows(raw);if(r.length!==1)throw Error("Cần một dòng.");const s=r[0].trim();if(!/^[1-9]\d{0,6}$/.test(s))throw Error("Cần số nguyên dương.");valid(Number(s),1,1000000);return s}
function digitScene(v,fin=false){
 let a=shell("THẺ HỘI TRẠI · ĐỔI 0 THÀNH 5","Đổi toàn bộ, đảo thứ tự, rồi chèn dấu gạch ngang",P.violet);
 a+=chip(24,66,190,"SỐ CHỮ 0",v.dem??"—",P.blue)+chip(225,66,190,"ĐÃ ĐỔI",v.moi??"—",P.teal)+chip(426,66,190,"ĐÃ ĐẢO",v.dao??"—",P.violet);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 const list=[["GỐC",v.s],["ĐÃ ĐỔI",v.moi],["ĐÃ ĐẢO",v.dao]];
 for(let i=0;i<3;i++){const [lab,s]=list[i],y=141+i*40;a+=t(42,y+20,lab,11,P.muted);if(s!==undefined){const dx=56,x0=316-dx*(s.length-1)/2;for(let j=0;j<s.length;j++){const x=x0+j*dx,c=i===1&&v.s[j]==="0"?P.teal:P.blue;a+=r(x-24,y,48,30,"#e5eef9",c,6)+t(x,y+21,s[j],17,c,"middle",850);}}}
 return a+bottom(fin?"In "+v.output+".":"Chỉ chèn dấu gạch giữa ký tự, không có đầu hay cuối.",P.violet)
}
const CS055={
 metric:{key:"dem",label:"Số chữ 0 cần thay"},hook:"Thay toàn bộ 0 trước, đảo ngược chuỗi, rồi nối bằng dấu '-'.",
 concept:[{title:"Đọc dưới dạng xâu",text:"Số N được đọc thành chuỗi chữ số s, để dễ đổi từng ký tự."},{title:"Thay và đảo",text:"s.replace('0','5') thay mọi số 0. Xâu mới dùng [::-1] để đảo toàn bộ thứ tự."},{title:"Chèn dấu phân cách",text:"'-'.join(dao) nối ký tự bằng dấu gạch, không thêm gạch đầu/cuối. Một chữ số thì không có dấu."}],
 strategy:[{title:"Đọc và đếm 0",text:"Đọc xâu s, có thể đếm số chữ 0 để hiểu thao tác.",formula:"s=input().strip(); dem=s.count('0')"},{"title":"Đổi và đảo","text":"Thay 0 thành 5, rồi dùng lát đảo.",formula:"moi=s.replace('0','5'); dao=moi[::-1]"},{"title":"Nối và in","text":"Dùng join với dấu '-', in xâu kết quả.",formula:"kq='-'.join(dao); print(kq)"}],
 python:'s = input().strip()\ndem = s.count("0")\nmoi = s.replace("0", "5")\ndao = moi[::-1]\nkq = "-".join(dao)\nprint(kq)',
 parse:digitParse,
 trace(s){digitParse(s);const v={s},frames=[];const add=(ln,title,detail,fin=false)=>frames.push(frame(ln,title,detail,v,digitScene(v,fin)));add(1,"Đọc xâu số",`s=${s}.`);v.dem=s.split("").filter(c=>c==="0").length;add(2,"Đếm chữ 0",`Có ${v.dem} chữ 0 cần thay.`);v.moi=s.replaceAll("0","5");add(3,"Đổi tất cả 0 thành 5",`${s} → ${v.moi}.`);v.dao=v.moi.split("").reverse().join("");add(4,"Đảo xâu",`${v.moi} → ${v.dao}.`);v.kq=v.dao.split("").join("-");add(5,"Nối dấu gạch",`kq=${v.kq}.`);const output=v.kq;v.output=output;add(6,"In xâu",`In ${output}.`,true);return {output,frames};},
 quiz:[{prompt:"Ví dụ 1: có bao nhiêu chữ 0?",answer:"2",why:"1020 có hai số 0."},{prompt:"Thay xong thành xâu nào?",answer:"1525",why:"Cả hai 0 đổi thành 5."},{prompt:"Bản mã cần in?",answer:"5-2-5-1",why:"Đảo 5251 rồi nối dấu gạch."}],
 mistake:{wrong:'moi=s.replace("0","5",1)',why:"Chỉ thay 0 đầu, còn số 0 khác chưa thay.",input:"1020",wrongOutput:"0-2-5-1"},
 challenge:{input:"100",output:"5-5-1",why:"100→155→551→5-5-1."},
 tests:[test("1020","5-2-5-1","Ví dụ 1."),test("305","5-5-3","Ví dụ 2."),test("1","1","Một chữ số."),test("5","5","Không chữ 0."),test("10","5-1","0 cuối."),test("100","5-5-1","Hai chữ 0."),test("123","3-2-1","Không 0."),test("505","5-5-5","0 giữa."),test("999999","9-9-9-9-9-9","Sát biên."),test("1000000","5-5-5-5-5-5-1","Biên lớn.")]
};
const lessons={TU111,TT119,SH137,CS055};if(typeof module!=="undefined"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS||(root.GMDT_LESSONS={}),lessons);
})(typeof window!=="undefined"?window:globalThis);
