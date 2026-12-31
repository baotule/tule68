/* GIẢI MÃ ĐỀ THI Bảng A · Trang 27. Hai mô hình SVG gốc, trạng thái từ lời giải. */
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
function tempParse(raw){const r=rows(raw);if(r.length!==2)throw Error("Cần hai dòng.");const [N,L,R]=nums(r[0],3);valid(N,1,10000);valid(L,1,100);valid(R,L,100);const a=nums(r[1],N);a.forEach(x=>valid(x,1,100));return {N,L,R,a}}
function tempScene(v,info={}){
 let a=shell("KHO BẢO QUẢN · GIÁM SÁT NHIỆT ĐỘ","Khoảng an toàn [L,R] gồm cả hai biên",P.teal);
 a+=chip(24,66,190,"NGƯỠNG L–R",v.L+"–"+v.R,P.blue)+chip(225,66,190,"LẦN ĐO ĐÃ XÉT",v.xet??"—",P.teal)+chip(426,66,190,"NHIỆT ĐỘ ĐANG XÉT",v.t??"—",P.violet);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 const x=t=>53+(t-1)*534/99;
 a+=r(53,172,534,23,"#e8edf3","none",6);
 if(v.L>1)a+=r(53,172,x(v.L)-53,23,"#d5e6fa","none",5);
 if(v.R<100)a+=r(x(v.R),172,587-x(v.R),23,"#fce5d6","none",5);
 a+=line(x(v.L),183,x(v.R),183,P.teal,16);a+=line(x(v.L),166,x(v.L),201,P.teal,2)+line(x(v.R),166,x(v.R),201,P.teal,2);
 a+=t(53,160,"1",10,P.muted,"middle")+t(587,160,"100",10,P.muted,"middle")+t(x(v.L),150,"L="+v.L,10,P.blue,"middle")+t(x(v.R),213,"R="+v.R,10,P.red,"middle");
 if(v.t!==undefined){const pos=x(v.t),col=v.t<v.L?P.blue:v.t>v.R?P.red:P.teal;a+=`<circle cx="${pos}" cy="183" r="7" fill="#fff" stroke="${col}" stroke-width="3"/>`+t(pos,164,v.t,12,col,"middle",850)}
 a+=t(45,244,"ĐÃ THẤP: "+(v.co_thap===undefined?"—":v.co_thap?"CÓ":"CHƯA"),12,P.blue)+t(358,244,"ĐÃ CAO: "+(v.co_cao===undefined?"—":v.co_cao?"CÓ":"CHƯA"),12,P.red);
 return a+bottom(info.final?"Nhật ký kết luận: "+v.output+".":"Cờ đã bật khi có vi phạm; lần đo sau an toàn không xóa cờ.",P.teal)
}
const MP068={
 metric:{key:"xet",label:"Số lần đo đã xét"},hook:"Giữ hai cờ vi phạm trong suốt nhật ký, không chỉ nhìn lần đo cuối.",
 concept:[{title:"Khoảng an toàn",text:"Từ L đến R, tính cả L và R, đều an toàn. Nhỏ hơn L mới lạnh, lớn hơn R mới nóng."},{title:"Hai cờ độc lập",text:"co_thap bật nếu từng gặp t<L; co_cao bật nếu từng gặp t>R. Cờ đã bật thì giữ đến cuối."},{title:"Bốn trạng thái",text:"Cả hai cờ bật: CANHBAO; chỉ cao: NONG; chỉ thấp: LANH; cả hai tắt: ANTOAN."}],
 strategy:[{title:"Đọc và đặt cờ",text:"Đọc N,L,R rồi N nhiệt độ; đặt hai cờ False.",formula:"co_thap=False; co_cao=False"},{title:"Duyệt từng lần đo",text:"Nếu t<L, bật cờ thấp; nếu t>R, bật cờ cao. Không đặt lại False.",formula:"if t<L: co_thap=True; if t>R: co_cao=True"},
 {title:"Chọn trạng thái",text:"Kiểm tra cả hai trước, rồi từng cờ, cuối cùng an toàn.",formula:'if co_thap and co_cao: print("CANHBAO")'}],
 python:'N, L, R = map(int, input().split())\na = list(map(int, input().split()))\nco_thap = False\nco_cao = False\nfor i in range(N):\n    t = a[i]\n    if t < L:\n        co_thap = True\n    if t > R:\n        co_cao = True\nif co_thap and co_cao:\n    print("CANHBAO")\nelif co_cao:\n    print("NONG")\nelif co_thap:\n    print("LANH")\nelse:\n    print("ANTOAN")',
 parse:tempParse,
 trace({N,L,R,a}){tempParse([N,L,R].join(" ")+"\n"+a.join(" "));const v={N,L,R},frames=[];const add=(ln,title,detail,info={})=>frames.push(frame(ln,title,detail,v,tempScene(v,info)));
 add(1,"Đọc ngưỡng",`N=${N}, L=${L}, R=${R}.`);v.a=excerpt(a);add(2,"Đọc nhiệt độ","Đọc đủ N lần đo.");v.co_thap=false;add(3,"Đặt cờ thấp","Chưa ghi nhận vi phạm thấp.");v.co_cao=false;v.xet=0;add(4,"Đặt cờ cao","Chưa ghi nhận vi phạm cao.");
 let prev=0;for(let i=0;i<N;i++){v.i=i;v.t=a[i];v.xet=i+1;let ln;if(v.t<L){v.co_thap=true;ln=8}else if(v.t>R){v.co_cao=true;ln=10}else ln=9;if(choose(i+1,N)){const gap=i-prev;add(ln,"Lần đo "+(i+1),(gap?"Đã xét đủ "+gap+" lần giữa các khung; ":"")+`t=${v.t}. `+(v.t<L?"Bật cờ thấp.":v.t>R?"Bật cờ cao.":"Trong ngưỡng, giữ cờ."));prev=i+1}}
 const output=v.co_thap&&v.co_cao?"CANHBAO":v.co_cao?"NONG":v.co_thap?"LANH":"ANTOAN";v.output=output;add({CANHBAO:12,NONG:14,LANH:16,ANTOAN:18}[output],"In trạng thái",`In ${output}.`,{final:true});return {output,frames};
 },
 quiz:[{prompt:"Ví dụ 1, 26 so với R=24 thế nào?",answer:"Lớn hơn",why:"Bật co_cao."},{prompt:"Nhiệt độ 24 có vượt ngưỡng không?",answer:"Không",why:"24 bằng R, vẫn an toàn."},{prompt:"Ví dụ 1 kết quả?",answer:"NONG",why:"Chỉ có cờ cao."}],
 mistake:{wrong:"if t < L: co_thap=True\nelse: co_thap=False",why:"Xóa cờ ở lần an toàn sau, làm mất vi phạm đã xảy ra.",input:"2 18 24\n17 20",wrongOutput:"ANTOAN"},
 challenge:{input:"3 20 20\n20 19 21",output:"CANHBAO",why:"L=R=20; có cả 19 và 21 vượt hai phía."},
 tests:[test("5 18 24\n19 22 26 24 20","NONG","Ví dụ 1."),test("6 15 20\n16 14 18 22 19 15","CANHBAO","Ví dụ 2."),test("1 1 100\n1","ANTOAN","Biên thấp."),test("1 1 100\n100","ANTOAN","Biên cao."),test("1 20 20\n20","ANTOAN","L=R."),test("1 20 20\n19","LANH","Chỉ thấp."),test("1 20 20\n21","NONG","Chỉ cao."),test("2 18 24\n17 20","LANH","Cờ không mất."),test("3 20 20\n20 19 21","CANHBAO","Cả hai phía."),test("3 10 20\n10 15 20","ANTOAN","Cả hai đầu mút.")]
};
function squareParse(raw){const r=rows(raw);if(r.length!==1)throw Error("Cần một dòng.");return valid(nums(r[0],1)[0],1,1000)}
function squareScene(v,fin=false){
 let a=shell("THƯ VIỆN · LƯỚI Ô VUÔNG ĐƠN VỊ","N hàng, mỗi hàng N ô; chỉ đếm các ô đơn vị",P.violet);
 a+=chip(24,66,190,"SỐ HÀNG",v.N,P.blue)+chip(225,66,190,"SỐ CỘT",v.N,P.teal)+chip(426,66,190,"SỐ Ô ĐƠN VỊ",v.so_o??"—",P.violet);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 const n=v.N,x=154,y=138,w=110,h=110,col=P.blue; a+=r(x,y,w,h,"#e5eef7",col,0);
 if(n<=12){for(let i=1;i<n;i++)a+=line(x+i*w/n,y,x+i*w/n,y+h,col,1)+line(x,y+i*h/n,x+w,y+i*h/n,col,1);a+=r(x,y,w/n,h/n,"#bde7d8",P.teal,0);}
 else{for(let i=1;i<7;i++)a+=line(x+i*w/7,y,x+i*w/7,y+h,"#adc9d9",1,"3 2")+line(x,y+i*h/7,x+w,y+i*h/7,"#adc9d9",1,"3 2");}
 a+=t(209,259,n<=12?"Lưới đầy đủ":"Sơ đồ tượng trưng",11,P.muted,"middle")+t(315,166,n+" hàng × "+n+" cột",15,P.ink)+t(315,197,"N × N",17,P.violet)+t(315,228,v.so_o===undefined?"Chưa tính":v.so_o+" ô đơn vị",15,P.teal);
 return a+bottom(fin?"In "+v.so_o+" ô đơn vị.":n>12?"Không vẽ từng ô khi N lớn; số hàng/cột thực ghi bằng số.":"Ô tô xanh là một ô đơn vị duy nhất.",P.violet)
}
const LH219={
 metric:{key:"so_o",label:"Số ô vuông đơn vị"},hook:"Mỗi hàng có N ô, có N hàng: nhân N với N.",
 concept:[{title:"Bậc N",text:"Mỗi cạnh chia thành N phần. Lưới có N hàng và N cột ô đơn vị."},{title:"Đếm theo từng hàng",text:"Mỗi hàng có đúng N ô. Có N hàng không trùng, tổng bằng N×N."},{title:"Chỉ ô đơn vị",text:"Không đếm hình vuông lớn tạo bởi nhiều ô; cũng không đếm đường kẻ hay giao điểm."}],
 strategy:[{title:"Đọc bậc",text:"Đọc N trên một dòng.",formula:"N=int(input())"},{title:"Nhân số hàng và cột",text:"Cả hai đều bằng N.",formula:"so_o=N*N"},{title:"In đáp án",text:"In tích vừa tính.",formula:"print(so_o)"}],
 python:"N = int(input())\nso_o = N * N\nprint(so_o)",
 parse:squareParse,
 trace(N){valid(N,1,1000);const v={N},frames=[];const add=(ln,title,detail,fin=false)=>frames.push(frame(ln,title,detail,v,squareScene(v,fin)));add(1,"Đọc bậc lưới",`N = ${N}.`);v.so_o=N*N;add(2,"Đếm ô đơn vị",`${N}×${N}=${v.so_o}.`);const output=String(v.so_o);v.output=output;add(3,"In đáp án",`In ${output}.`,true);return {output,frames};},
 quiz:[{prompt:"Ví dụ 1 có bao nhiêu hàng?",answer:"1",why:"N=1."},{prompt:"Mỗi hàng có bao nhiêu ô?",answer:"1",why:"Có N cột."},{prompt:"Có bao nhiêu ô đơn vị?",answer:"1",why:"1×1=1."}],
 mistake:{wrong:"so_o = (N+1)*(N+1)",why:"Đếm giao điểm đường kẻ, không phải ô đơn vị.",input:"2",wrongOutput:"9"},
 challenge:{input:"7",output:"49",why:"7×7=49."},
 tests:[test("1","1","Ví dụ 1."),test("2","4","Ví dụ 2."),test("3","9","Lưới 3."),test("4","16","Lưới 4."),test("7","49","Lưới 7."),test("10","100","Lưới 10."),test("40","1600","Biên subtest."),test("41","1681","Qua biên subtest."),test("999","998001","Sát biên."),test("1000","1000000","Biên lớn.")]
};
function boxParse(raw){const r=rows(raw);if(r.length!==2)throw Error("Cần hai dòng.");const [N]=nums(r[0],1);valid(N,2,100000);const a=nums(r[1],N);a.forEach(x=>valid(x,1,1000000));return {N,a}}
function scoreParse(raw){const r=rows(raw);if(r.length!==2)throw Error("Cần hai dòng.");const [N]=nums(r[0],1);valid(N,3,50000);const a=nums(r[1],N);a.forEach(x=>valid(x,0,100));return {N,a}}
function boxScene(v,b,fin=false){
 let a=shell("CHUYẾN XE QUÀ · BỎ ĐÚNG MỘT HỘP","Hai phương án độc lập: bỏ hộp nhỏ hoặc hộp lớn",P.teal);
 a+=chip(24,66,190,"TỔNG TẤT CẢ",v.tong??"—",P.blue)+chip(225,66,190,"TỔNG LỚN NHẤT",v.lon??"—",P.teal)+chip(426,66,190,"TỔNG NHỎ NHẤT",v.nho??"—",P.violet);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 for(let i=0;i<2;i++){const x=42+i*296,col=i?P.violet:P.teal,n=i?v.lon_nhat:v.nho_nhat,ans=i?v.nho:v.lon;a+=r(x,139,271,111,"#f2f6fa",col,11)+t(x+12,156,i?"PHƯƠNG ÁN NHỎ NHẤT":"PHƯƠNG ÁN LỚN NHẤT",11,col);a+=r(x+18,172,69,48,"#e2edf6",P.blue,7)+line(x+18,185,x+87,185,P.blue,1)+line(x+52,172,x+52,220,P.blue,1)+t(x+52,206,n??"—",13,col,"middle");if(n!==undefined)a+=mark(`M ${x+22} 175 L ${x+83} 217 M ${x+83} 175 L ${x+22} 217`,P.red,1.5);
 a+=t(x+100,183,"Bỏ 1 hộp "+(i?"lớn":"nhỏ"),11,P.muted)+t(x+100,204,ans??"—",String(ans).length>9?13:17,col)+t(x+100,223,"Giữ "+(v.N-1)+" hộp",11,P.muted);}
 return a+bottom(fin?"In "+v.output+".":"Mỗi phương án chỉ bỏ một hộp, không bỏ đồng thời hai hộp.",P.teal)
}
const TU075={
 metric:{key:"lon",label:"Tổng lớn nhất sau bỏ một hộp"},hook:"Muốn phần còn lại lớn nhất, bỏ hộp nhỏ nhất; muốn nhỏ nhất, bỏ hộp lớn nhất.",
 concept:[{title:"Tổng chung cố định",text:"Tổng tất cả hộp là tong. Bỏ một hộp giá trị x thì tổng còn lại bằng tong−x."},{title:"Hai phương án độc lập",text:"Để tổng còn lại lớn nhất, trừ ít nhất bằng min(a). Để nhỏ nhất, trừ nhiều nhất bằng max(a). Không bỏ đồng thời cả hai."},{title:"Giữ đúng N−1 hộp",text:"Nếu nhiều hộp cùng giá trị cực trị, chỉ bỏ một hộp. Nếu tất cả bằng nhau, hai kết quả bằng nhau."}],
 strategy:[{title:"Đọc dãy",text:"Đọc N rồi N giá trị.",formula:"a=list(map(int,input().split()))"},{title:"Tính tổng và cực trị",text:"Dùng sum, min, max để lấy ba số.",formula:"tong=sum(a); nho_nhat=min(a); lon_nhat=max(a)"},{title:"Trừ và in",text:"Tổng lớn = tong−min, tổng nhỏ = tong−max.",formula:"print(tong-nho_nhat,tong-lon_nhat)"}],
 python:"N = int(input())\na = list(map(int, input().split()))\ntong = sum(a)\nnho_nhat = min(a)\nlon_nhat = max(a)\nlon = tong - nho_nhat\nnho = tong - lon_nhat\nprint(lon, nho)",
 parse:boxParse,
 trace({N,a}){valid(N,2,100000);if(!Array.isArray(a)||a.length!==N)throw Error("Sai N.");a.forEach(x=>valid(x,1,1000000));const v={N},frames=[];const add=(ln,title,detail,fin=false)=>frames.push(frame(ln,title,detail,v,boxScene(v,a,fin)));add(1,"Đọc N",`Có ${N} hộp.`);v.a=excerpt(a);add(2,"Đọc dãy","Đọc đủ N giá trị.");v.tong=a.reduce((s,x)=>s+x,0);add(3,"Tổng tất cả",`tong = ${v.tong}.`);v.nho_nhat=a.reduce((s,x)=>Math.min(s,x),1000001);add(4,"Hộp nhỏ nhất",`min(a) = ${v.nho_nhat}.`);v.lon_nhat=a.reduce((s,x)=>Math.max(s,x),0);add(5,"Hộp lớn nhất",`max(a) = ${v.lon_nhat}.`);v.lon=v.tong-v.nho_nhat;add(6,"Tổng lớn nhất",`${v.tong}−${v.nho_nhat}=${v.lon}.`);v.nho=v.tong-v.lon_nhat;add(7,"Tổng nhỏ nhất",`${v.tong}−${v.lon_nhat}=${v.nho}.`);const output=v.lon+" "+v.nho;v.output=output;add(8,"In hai kết quả",`In ${output}.`,true);return {output,frames};},
 quiz:[{prompt:"Ví dụ 1: tổng cả 5 hộp?",answer:"30",why:"4+10+3+7+6=30."},{prompt:"Bỏ hộp nào để tổng lớn nhất?",answer:"3",why:"Trừ hộp nhỏ nhất."},{prompt:"Hai tổng cần in?",answer:"27 20",why:"30−3 và 30−10."}],
 mistake:{wrong:"lon=tong-lon_nhat; nho=tong-nho_nhat",why:"Đảo hai phương án: trừ nhiều nhất lại cho tổng nhỏ nhất.",input:"5\n4 10 3 7 6",wrongOutput:"20 27"},
 challenge:{input:"3\n2 2 8",output:"10 4",why:"Tổng 12, bỏ một hộp 2 hoặc một hộp 8."},
 tests:[test("5\n4 10 3 7 6","27 20","Ví dụ 1."),test("4\n15 15 8 22","52 38","Ví dụ 2."),test("2\n1 1","1 1","Biên nhỏ."),test("2\n1 2","2 1","Hai hộp khác."),test("3\n2 2 8","10 4","Min trùng."),test("3\n1 8 8","16 9","Max trùng."),test("3\n5 5 5","10 10","Tất cả bằng."),test("2\n1 1000000","1000000 1","Biên giá trị."),test("4\n1 2 3 4","9 6","Tăng dần."),test("4\n4 3 2 1","9 6","Giảm dần.")]
};
function scoreScene(v,a,fin=false){
 let z=shell("GIÁM KHẢO · LOẠI HAI ĐIỂM BIÊN","Loại đúng một điểm thấp, một điểm cao ở hai vị trí khác nhau",P.violet);
 z+=chip(24,66,190,"TỔNG ĐIỂM GỐC",v.total??"—",P.blue)+chip(225,66,190,"TỔNG SAU LOẠI",v.valid_sum??"—",P.teal)+chip(426,66,190,"TRUNG BÌNH NGUYÊN",v.tb??"—",P.violet);
 z+=r(24,126,592,142,"#fff","#c4dce7",15);
 const ready=v.mx!==undefined&&v.mn!==undefined,imin=ready?a.indexOf(v.mn):-1,imax=ready?(v.mx===v.mn?a.lastIndexOf(v.mx):a.indexOf(v.mx)):-1;
 let ids;if(a.length<=8)ids=a.map((_,i)=>i);else{const s=new Set([0,a.length-1,imin,imax].filter(i=>i>=0));for(let i=0;i<a.length&&s.size<8;i++)s.add(i);ids=[...s].sort((x,y)=>x-y)}
 const dx=Math.min(70,510/Math.max(1,ids.length-1)),x0=320-dx*(ids.length-1)/2;
 ids.forEach((i,j)=>{const x=x0+j*dx,cut=ready&&v.valid_sum!==undefined&&(i===imin||i===imax),col=cut?P.red:P.blue;z+=t(x,149,"#"+(i+1),10,P.muted,"middle")+r(x-29,156,58,46,cut?"#fbe4e8":"#e3edf9",col,7)+t(x,184,a[i],17,col,"middle",850);if(cut)z+=mark(`M ${x-23} 161 L ${x+23} 197`,P.red,2);});
 z+=t(320,221,ready?"Thấp: "+v.mn+" · cao: "+v.mx:"Đọc điểm giám khảo.",12,P.muted,"middle");
 z+=t(320,247,v.valid_sum!==undefined?"Giữ "+(v.N-2)+" điểm.":"Chưa loại điểm.",12,P.teal,"middle");z+=t(320,261,a.length>8?"Cửa sổ "+ids.length+"/"+v.N+" phiếu; số hiệu ghi trên từng phiếu.":"Hiện đủ phiếu giám khảo.",10,P.muted,"middle");
 return z+bottom(fin?"In "+v.output+".":"Nếu mọi điểm bằng nhau, vẫn loại hai phiếu khác vị trí.",P.violet)
}
const TT112={
 metric:{key:"tb",label:"Trung bình làm tròn xuống"},hook:"Trừ đúng một điểm cao và một điểm thấp, rồi chia nguyên cho N−2.",
 concept:[{title:"Mỗi đầu loại một lần",text:"Tính tổng tất cả điểm. Trừ đúng một giá trị max và một min, dù có nhiều giám khảo chấm trùng điểm."},{title:"Cùng cao và thấp",text:"Nếu mọi điểm đều bằng nhau, max=min. N≥3 bảo đảm có hai phiếu khác vị trí để loại; vẫn trừ giá trị đó hai lần."},{title:"Trung bình phần nguyên",text:"Còn đúng N−2 phiếu. Dùng tổng sau loại // (N−2), lấy phần nguyên xuống, không làm tròn gần nhất."}],
 strategy:[{title:"Đọc điểm",text:"Đọc N rồi dãy điểm 0..100.",formula:"a=list(map(int,input().split()))"},{title:"Tính tổng sau loại",text:"Dùng sum, max, min rồi trừ hai giá trị.",formula:"valid_sum=total-mx-mn"},{title:"Chia và in",text:"Chia nguyên cho N−2, in tổng và trung bình.",formula:"tb=valid_sum//(N-2); print(valid_sum,tb)"}],
 python:"N = int(input())\na = list(map(int, input().split()))\ntotal = sum(a)\nmx = max(a)\nmn = min(a)\nvalid_sum = total - mx - mn\ntb = valid_sum // (N - 2)\nprint(valid_sum, tb)",
 parse:scoreParse,
 trace({N,a}){valid(N,3,50000);if(!Array.isArray(a)||a.length!==N)throw Error("Sai N.");a.forEach(x=>valid(x,0,100));const v={N},frames=[];let data=[];const add=(ln,title,detail,fin=false)=>frames.push(frame(ln,title,detail,v,scoreScene(v,data,fin)));add(1,"Đọc N",`Có ${N} giám khảo.`);data=a;v.a=excerpt(a);add(2,"Đọc điểm","Đọc đủ N phiếu.");v.total=a.reduce((s,x)=>s+x,0);add(3,"Tổng điểm gốc",`total=${v.total}.`);v.mx=a.reduce((s,x)=>Math.max(s,x),0);add(4,"Điểm cao nhất",`mx=${v.mx}.`);v.mn=a.reduce((s,x)=>Math.min(s,x),100);add(5,"Điểm thấp nhất",`mn=${v.mn}.`);v.valid_sum=v.total-v.mx-v.mn;add(6,"Loại hai phiếu",`${v.total}−${v.mx}−${v.mn}=${v.valid_sum}.`);v.tb=Math.floor(v.valid_sum/(N-2));add(7,"Trung bình nguyên",`${v.valid_sum}//${N-2}=${v.tb}.`);const output=v.valid_sum+" "+v.tb;v.output=output;add(8,"In hai số",`In ${output}.`,true);return {output,frames};},
 quiz:[{prompt:"Ví dụ 1: điểm cao nhất?",answer:"92",why:"Chỉ loại một phiếu 92."},{prompt:"Điểm thấp nhất?",answer:"78",why:"Loại một phiếu 78."},{prompt:"Tổng và trung bình?",answer:"267 89",why:"437−92−78=267, chia 3 được 89."}],
 mistake:{wrong:"tb = round(valid_sum/(N-2))",why:"Đề yêu cầu chia nguyên; 350/4=87,5 phải lấy 87, không lấy 88.",input:"6\n70 80 85 90 95 100",wrongOutput:"350 88"},
 challenge:{input:"4\n5 5 5 5",output:"10 5",why:"Loại hai phiếu khác nhau cùng điểm 5, còn hai phiếu 5."},
 tests:[test("5\n85 92 78 92 90","267 89","Ví dụ 1."),test("6\n70 80 85 90 95 100","350 87","Ví dụ 2."),test("3\n0 0 0","0 0","Toàn 0."),test("3\n1 2 3","2 2","Còn đúng một phiếu."),test("4\n5 5 5 5","10 5","Mọi điểm bằng."),test("4\n0 0 100 100","100 50","Trùng cả min/max."),test("3\n0 50 100","50 50","Biên điểm."),test("4\n1 2 3 4","5 2","Trung bình 2,5 lấy 2."),test("5\n100 100 100 100 100","300 100","Toàn điểm max."),test("4\n0 0 0 100","0 0","Loại một max và một 0.")]
};
const lessons={MP068,LH219,TU075,TT112};if(typeof module!=="undefined"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS||(root.GMDT_LESSONS={}),lessons);
})(typeof window!=="undefined"?window:globalThis);
