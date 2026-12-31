/* GIẢI MÃ ĐỀ THI Bảng A · Trang 12. Hai mô hình SVG gốc, trạng thái từ lời giải. */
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
function dataParse(raw){const r=rows(raw);if(r.length!==3)throw Error("Cần đúng ba dòng.");const [U]=nums(r[0],1),[F1,M1,R1]=nums(r[1],3),[F2,M2,R2]=nums(r[2],3);valid(U,0,100000);[M1,M2].forEach(x=>valid(x,0,100000));[F1,R1,F2,R2].forEach(x=>valid(x,1,1000));return {U,F1,M1,R1,F2,M2,R2}}
function squareParse(raw){const r=rows(raw);if(r.length!==1)throw Error("Cần đúng một dòng.");const [L,R]=nums(r[0],2);valid(L,1,1000000);valid(R,L,1000000);let a=1;while(a*a<L)a++;if(a*a>R)throw Error("Đề yêu cầu có ít nhất một số chính phương trong đoạn.");return {L,R}}
const choose=(i,n)=>i<=8||i>n-8||n<=80||i%Math.ceil(n/65)===0;
function tariffScene(v,stage,final=false){
 let a=shell("GÓI DỮ LIỆU · SO SÁNH CHI PHÍ","Một đơn vị tiền = nghìn đồng · vượt mức mới tính phụ phí",P.teal);
 a+=chip(24,66,190,"DUNG LƯỢNG (GB)",v.U,P.blue)+chip(225,66,190,"CHI PHÍ A",v.costA??"—",P.violet)+chip(426,66,190,"CHI PHÍ B",v.costB??"—",P.teal);
 const max=Math.max(v.costA??0,v.costB??0,1);
 for(let j=0;j<2;j++){const x=24+j*300,F=v["F"+(j+1)],M=v["M"+(j+1)],R=v["R"+(j+1)],cost=v[j?"costB":"costA"],du=v[j?"duB":"duA"],col=j?P.teal:P.violet,win=final&&cost===v.re;
 a+=r(x,126,292,142,"#fff",win?col:"#c4dce7",14)+t(x+16,148,j?"GÓI B":"GÓI A",14,col)+t(x+16,166,F===undefined?"Chưa đọc thông số":"Phí cố định: "+F+" nghìn",12,P.ink);
 if(M!==undefined){a+=t(x+16,184,"Kèm "+M+" GB · vượt "+R+" nghìn/GB",11,P.muted)+t(x+16,202,"Vượt mức: "+(du===undefined?"—":du)+" GB",12,col)}
 a+=r(x+16,217,260,12,"#e5edf3","none",6);
 if(cost!==undefined){a+=r(x+16,217,260*cost/max,12,col,"none",6)+t(x+16,249,cost+" nghìn đồng",15,col);if(win)a+=mark(`M ${x+231} 242 l7 8 18 -19`,col,3)}
 else a+=t(x+16,249,"Chưa tính tiền",12,P.muted);
 }
 return a+bottom(final?"In: "+v.output+".":v.costB!==undefined?"Hai thanh tiền dùng chung tỷ lệ. So sánh giá trị thật.":"Phí cố định luôn phải trả, kể cả U bằng 0.",P.teal)
}
const TT100={
 metric:{key:"re",label:"Chi phí thấp nhất (nghìn đồng)"},hook:"Không chỉ so phí cố định: tính cả lượng dữ liệu vượt gói rồi tìm gói rẻ hơn.",
 concept:[{title:"Phí cố định",text:"Mỗi gói có F nghìn đồng luôn phải trả. Đến M GB đã bao gồm trong phí đó; nếu U≤M thì không trả thêm."},{title:"Chỉ tính phần vượt mức",text:"Khi U lớn hơn M, số GB vượt là U−M; nếu U nhỏ hơn M, phần vượt bằng 0, không bao giờ âm. Phụ phí là phần vượt nhân R."},{title:"So chi phí thật",text:"Tính riêng chi phí A và B rồi chọn số nhỏ hơn. Nếu bằng nhau, phải ghi BANG NHAU và chi phí chung."}],
 strategy:[{title:"Đọc hai gói",text:"Dòng 1 U; hai dòng kế đọc F, M, R của từng gói.",formula:"U = int(input()); F1, M1, R1 = map(int, input().split())"},{title:"Tính từng chi phí",text:"Lấy max(0,U−M) cho phần vượt, tính phí cố định cộng phụ phí.",formula:"duA = max(0,U-M1); costA = F1+duA*R1"},{title:"So sánh và in",text:"Dùng if/elif/else cho ba kết quả A, B, bằng nhau, in thêm chi phí tương ứng.",formula:'if costA < costB: print("GOI A", costA)'}],
 python:'U = int(input())\nF1, M1, R1 = map(int, input().split())\nF2, M2, R2 = map(int, input().split())\nduA = max(0, U - M1)\nduB = max(0, U - M2)\ncostA = F1 + duA * R1\ncostB = F2 + duB * R2\nre = min(costA, costB)\nif costA < costB:\n    print("GOI A", re)\nelif costB < costA:\n    print("GOI B", re)\nelse:\n    print("BANG NHAU", re)',
 parse:dataParse,
 trace(p){const {U,F1,M1,R1,F2,M2,R2}=p;dataParse(U+"\n"+[F1,M1,R1].join(" ")+"\n"+[F2,M2,R2].join(" "));const v={U},frames=[];const add=(ln,title,detail,fin=false)=>frames.push(frame(ln,title,detail,v,tariffScene(v,ln,fin)));
 add(1,"Đọc dung lượng",`U = ${U} GB.`);Object.assign(v,{F1,M1,R1});add(2,"Đọc gói A",`F=${F1}, bao gồm ${M1} GB, vượt giá ${R1} nghìn/GB.`);Object.assign(v,{F2,M2,R2});add(3,"Đọc gói B",`F=${F2}, bao gồm ${M2} GB, vượt giá ${R2} nghìn/GB.`);
 v.duA=Math.max(0,U-M1);add(4,"Phần vượt A",`max(0, ${U}−${M1}) = ${v.duA} GB.`);v.duB=Math.max(0,U-M2);add(5,"Phần vượt B",`max(0, ${U}−${M2}) = ${v.duB} GB.`);
 v.costA=F1+v.duA*R1;add(6,"Chi phí gói A",`${F1} + ${v.duA}×${R1} = ${v.costA} nghìn.`);v.costB=F2+v.duB*R2;add(7,"Chi phí gói B",`${F2} + ${v.duB}×${R2} = ${v.costB} nghìn.`);
 v.re=Math.min(v.costA,v.costB);add(8,"Tìm chi phí thấp nhất",`min(${v.costA}, ${v.costB}) = ${v.re}.`);
 const k=v.costA<v.costB?0:v.costB<v.costA?1:2,output=["GOI A","GOI B","BANG NHAU"][k]+" "+v.re;v.output=output;add([10,12,14][k],"In kết quả",`In đúng ${output}.`,true);return {output,frames};
 },
 quiz:[{prompt:"Ví dụ 1: gói A vượt bao nhiêu GB?",answer:"5",why:"25−20 = 5."},{prompt:"Chi phí gói A?",answer:"170",why:"120+5×10 = 170 nghìn."},{prompt:"Ví dụ 1 cần in kết quả nào?",answer:"GOI B 150",why:"B chỉ 150 nghìn, ít hơn 170."}],
 mistake:{wrong:"costA = F1 + (U - M1) * R1\ncostB = F2 + (U - M2) * R2",why:"Quên max(0,...) làm phần vượt âm, trừ sai tiền cố định. Với ví dụ 2 tính A=100 và B=54 thay vì 120,150.",input:"18\n120 20 10\n150 30 8",wrongOutput:"GOI B 54"},
 challenge:{input:"10\n10 5 2\n20 20 1",output:"BANG NHAU 20",why:"A = 10+5×2=20; B=20, bằng nhau."},
 tests:[test("25\n120 20 10\n150 30 8","GOI B 150","Ví dụ 1."),test("18\n120 20 10\n150 30 8","GOI A 120","Ví dụ 2."),test("0\n1 0 1000\n2 100000 1","GOI A 1","Không dùng dữ liệu vẫn phí cố định."),test("20\n120 20 10\n150 30 8","GOI A 120","Đúng mức miễn phí A."),test("10\n10 5 2\n20 20 1","BANG NHAU 20","Bằng nhau."),test("100000\n1000 0 1000\n1 100000 1","GOI B 1","Số tiền cực đại A, B miễn phí dữ liệu."),test("100000\n1000 0 1000\n1000 0 1000","BANG NHAU 100001000","Hai chi phí cực đại."),test("1\n1 0 1\n1 1 1000","GOI B 1","M=0 và M=U."),test("40\n30 10 2\n50 20 3","GOI A 90","Cả hai vượt mức."),test("0\n100 0 1\n100 10 1000","BANG NHAU 100","U=0 và phí bằng nhau.")]
};
function squareScene(v,ls,info={}){
 let a=shell("VƯỜN SINH HỌC · CHẬU SỐ CHÍNH PHƯƠNG","Một số chính phương có dạng k × k · chỉ giữ giá trị trong L..R",P.violet);
 a+=chip(24,66,190,"CẬN DƯỚI L",v.L,P.blue)+chip(225,66,190,"CẬN TRÊN R",v.R,P.violet)+chip(426,66,190,"SỐ ĐÃ LIỆT KÊ",ls.length,P.teal);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 const k=info.k??v.k,side=typeof k==="number"?k:null;
 a+=t(42,148,"CĂN NHỎ NHẤT",10,P.muted)+t(42,168,v.a??"—",17,P.blue)+t(42,190,"CĂN LỚN ĐANG XÉT",10,P.muted)+t(42,210,v.b??"—",17,P.violet);
 if(side!==null){const z=108,xx=219,yy=138;
 a+=r(xx,yy,z,z,"#edf6f1",P.teal,5);
 const grids=Math.min(side,7);for(let i=1;i<grids;i++)a+=line(xx+i*z/grids,yy,xx+i*z/grids,yy+z,"#b6ddd0",1)+line(xx,yy+i*z/grids,xx+z,yy+i*z/grids,"#b6ddd0",1);
 a+=t(xx+54,191,side+" × "+side,16,P.teal,"middle",850)+t(xx+54,215,side*side,18,P.ink,"middle",850)+t(xx+54,260,side<=7?"Lưới "+side+"×"+side:"Hình tượng trưng, số ghi thật",10,P.muted,"middle");
 }
 const excerpt=ls.length<=3?ls:ls.slice(-3);a+=t(366,148,"CÁC SỐ VỪA THU ĐƯỢC",11,P.muted);
 if(!excerpt.length)a+=t(366,184,"Chưa có số nào",12,P.muted);
 excerpt.forEach((n,i)=>{const y=158+i*29;a+=r(366,y,210,25,"#e2f2e9","#badccc",6)+t(378,y+17,n,13,P.teal);});
 if(ls.length>3)a+=t(366,259,"Ẩn "+(ls.length-3)+" số đã tìm · không bỏ sót",11,P.muted);
 return a+bottom(info.final?"In "+ls.length+" số chính phương ở dòng 1; dòng 2 liệt kê tất cả theo thứ tự.":info.note??"Tăng căn từng đơn vị; ô vuông minh họa k×k, không vẽ k² ô khi lớn.",P.violet)
}
const SH058={
 metric:{key:"dem",label:"Số chính phương đã liệt kê"},hook:"Chỉ xét các căn nguyên k, không dò từng số từ L đến R.",
 concept:[{title:"Số chính phương",text:"Số chính phương là bình phương của một số nguyên. Ví dụ 2×2=4, 3×3=9. Vì L≥1, chỉ cần xét căn nguyên dương."},{title:"Tìm căn biên",text:"Từ a=1 tăng a cho tới khi a²≥L. Đề đảm bảo có ít nhất một số chính phương nên a²≤R. Từ a, tăng b tới khi (b+1)²>R. Khi đó b là căn lớn nhất hợp lệ."},{title:"Liệt kê tăng dần",text:"Duyệt mọi k từ a đến b. Bình phương tăng dần khi k dương tăng, nên danh sách đúng thứ tự. In số lượng trước, rồi in danh sách ở dòng sau."}],
 strategy:[{title:"Đọc và tìm a",text:"Đọc L,R. Tăng a đến lúc a*a không còn nhỏ hơn L.",formula:"a = 1; while a*a < L: a += 1"},
 {title:"Tìm b",text:"Đặt b=a, tăng khi bình phương của b+1 còn trong đoạn.",formula:"b = a; while (b+1)*(b+1) <= R: b += 1"},
 {title:"Liệt kê và in",text:"Duyệt k từ a đến b, append(k*k). len(ds) cho số lượng; print(*ds) in mọi phần tử cách nhau dấu cách.",formula:"for k in range(a,b+1): ds.append(k*k)"}],
 python:"L, R = map(int, input().split())\na = 1\nwhile a * a < L:\n    a += 1\nb = a\nwhile (b + 1) * (b + 1) <= R:\n    b += 1\nds = []\nfor k in range(a, b + 1):\n    ds.append(k * k)\ndem = len(ds)\nprint(dem)\nprint(*ds)",
 parse:squareParse,
 trace({L,R}){squareParse(L+" "+R);const v={L,R},frames=[],ls=[];const add=(ln,title,detail,info={})=>frames.push(frame(ln,title,detail,v,squareScene(v,ls,info)));
 add(1,"Đọc hai cận",`Đoạn [${L}, ${R}].`);v.a=1;add(2,"Bắt đầu tìm a","a = 1.",{k:1});
 const finalA=Math.ceil(Math.sqrt(L));let prev=1;
 while(v.a*v.a<L){v.a++;if(choose(v.a,finalA)){const gap=v.a-prev-1;add(4,"Tăng căn a",(gap?"Đã tăng đúng "+gap+" lần giữa các khung; ":"")+`a = ${v.a}, a² = ${v.a*v.a}.`,{k:v.a,note:v.a*v.a<L?"Bình phương còn nhỏ hơn L.":"Bình phương đầu tiên không nhỏ hơn L."});prev=v.a}}
 v.b=v.a;add(5,"Bắt đầu tìm b",`b = a = ${v.a}.`,{k:v.b});const maxB=Math.floor(Math.sqrt(R)),span=maxB-v.a+1;prev=v.b;
 while((v.b+1)*(v.b+1)<=R){v.b++;if(choose(v.b-v.a+1,span)){const gap=v.b-prev-1;add(7,"Tăng căn b",(gap?"Đã xét đúng "+gap+" giá trị giữa các khung; ":"")+`b = ${v.b}, b² = ${v.b*v.b} ≤ R.`,{k:v.b});prev=v.b}}
 v.ds="[]";v.dem=0;add(8,"Tạo danh sách","Chuẩn bị liệt kê các số.",{k:v.a});
 prev=0;for(let k=v.a;k<=v.b;k++){v.k=k;ls.push(k*k);v.dem=ls.length;if(choose(ls.length,span)){const gap=ls.length-prev-1;v.ds=ls.length<=10?ls.join(", "):ls.slice(0,4).join(", ")+" … "+ls.slice(-3).join(", ")+" ("+ls.length+" số)";add(10,"Ghi số chính phương",(gap?"Đã ghi đủ "+gap+" số giữa các khung; ":"")+`${k} × ${k} = ${k*k}, thuộc đoạn.`,{k});prev=ls.length}}
 v.dem=ls.length;add(11,"Đếm số lượng",`len(ds) = ${v.dem}.`,{k:v.b});
 v.dong1=String(v.dem);add(12,"In dòng số lượng",`Dòng 1: ${v.dem}.`,{k:v.b});
 const output=v.dem+"\n"+ls.join(" ");v.output=output;add(13,"In tất cả số theo thứ tự",`Dòng 2 có đủ ${v.dem} số cách nhau dấu cách.`,{k:v.b,final:true});return {output,frames};
 },
 quiz:[{prompt:"Ví dụ 1: căn nhỏ nhất có bình phương ≥4?",answer:"2",why:"2×2=4."},{prompt:"Ví dụ 1: căn lớn nhất có bình phương ≤20?",answer:"4",why:"4×4=16; 5×5=25 vượt 20."},{prompt:"Dòng 2 cần in gì?",answer:"4 9 16",why:"Bình phương của 2,3,4."}],
 mistake:{wrong:"for k in range(a, b):\n    ds.append(k * k)",why:"range(a,b) không chạy tới b, bỏ mất số chính phương cuối đoạn.",input:"4 20",wrongOutput:"2\n4 9"},
 challenge:{input:"80 130",output:"3\n81 100 121",why:"Căn 9, 10, 11; căn 12 cho 144 vượt R."},
 tests:[test("4 20","3\n4 9 16","Ví dụ 1."),test("10 50","4\n16 25 36 49","Ví dụ 2."),test("1 1","1\n1","Biên nhỏ."),test("2 4","1\n4","Số chính phương ở cuối."),test("4 8","1\n4","Số chính phương ở đầu."),test("9 9","1\n9","Hai cận bằng nhau."),test("1 16","4\n1 4 9 16","Cả hai cận là số chính phương."),test("26 36","1\n36","Không lấy 25 ngoài đoạn."),test("998001 1000000","2\n998001 1000000","Hai căn cuối 999,1000."),test("1000000 1000000","1\n1000000","Biên lớn nhất.")]
};
const lessons={TT100,SH058};if(typeof module!=="undefined"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS||(root.GMDT_LESSONS={}),lessons);
})(typeof window!=="undefined"?window:globalThis);
