/* GIẢI MÃ ĐỀ THI Bảng A · Trang 22. Hai mô hình SVG gốc, trạng thái từ lời giải. */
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
const testCase=test;
const choose=(i,n)=>n<=80||i<=8||i>n-8||i%Math.ceil(n/65)===0;
const excerpt=a=>a.length<=12?a.join(", "):a.slice(0,6).join(", ")+" … "+a.slice(-3).join(", ")+" ("+a.length+" phần tử)";
function codesParse(raw){const r=rows(raw);if(r.length!==1)throw Error("Cần một dòng.");const [A,B,C]=nums(r[0],3);return {A:valid(A,2,26),B:valid(B,2,10),C:valid(C,1,10)}}
function codeScene(v,final=false){
 let a=shell("THƯ VIỆN · ĐẾM MÃ NĂM KÝ TỰ","Hai vị trí chữ, hai vị trí số, một ký hiệu · chỉ đếm mô hình",P.violet);
 a+=chip(24,66,190,"SỐ CHỮ A",v.A,P.blue)+chip(225,66,190,"SỐ CHỮ SỐ B",v.B,P.teal)+chip(426,66,190,"SỐ KÝ HIỆU C",v.C,P.violet);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 for(let j=0;j<5;j++){const x=177+j*83,lab=j<2?"CHỮ":j<4?"SỐ":"KÝ HIỆU";a+=t(x+36,146,lab,9,P.muted,"middle");
 for(let k=0;k<2;k++){const factors=k?[v.A,v.A,v.B,v.B,v.C]:[v.A,v.A-1,v.B,v.B-1,v.C],y=154+k*48,col=k?P.blue:P.teal;a+=r(x,y,72,36,k?"#e1ebfa":"#d7f1e5",col,7)+t(x+36,y+24,factors[j],18,col,"middle",850);}}
 a+=t(40,168,"CHẶT",11,P.teal)+t(40,185,v.chat??"—",15,P.teal)+t(40,216,"MỞ",11,P.blue)+t(40,233,v.mo??"—",15,P.blue);
 return a+bottom(final?"In "+v.output+".":"Mỗi ô ghi số lựa chọn, không phải ký tự/mã khóa thật.",P.violet)
}
const DT104={
 metric:{key:"mo",label:"Số mã theo quy định mở"},hook:"Năm vị trí độc lập; quy định chặt làm giảm lựa chọn ở vị trí thứ hai của mỗi cặp.",
 concept:[{title:"Năm vị trí",text:"Hai chữ đầu lấy từ A chữ, hai chữ số giữa từ B chữ số, vị trí cuối từ C ký hiệu. Các nhóm độc lập."},{title:"Chặt: không lặp trong từng đôi",text:"Chữ đầu có A cách, chữ sau còn A−1 cách; số đầu B cách, số sau B−1 cách; ký hiệu C cách. Nhân cả năm."},{title:"Mở: cho phép lặp",text:"Chữ sau vẫn có A cách, số sau vẫn B cách; số mã là A×A×B×B×C."}],
 strategy:[{title:"Đọc ba số",text:"A, B, C trên cùng một dòng.",formula:"A, B, C = map(int,input().split())"},{title:"Tính cách chặt",text:"Giảm 1 ở lựa chọn thứ hai của hai nhóm.",formula:"chat=A*(A-1)*B*(B-1)*C"},{title:"Tính cách mở",text:"Cho phép lặp, rồi in chặt trước mở sau.",formula:"mo=A*A*B*B*C; print(chat,mo)"}],
 python:"A, B, C = map(int, input().split())\nchat = A * (A - 1) * B * (B - 1) * C\nmo = A * A * B * B * C\nprint(chat, mo)",
 parse:codesParse,
 trace({A,B,C}){codesParse([A,B,C].join(" "));const v={A,B,C},frames=[];const add=(ln,title,detail,fin=false)=>frames.push(frame(ln,title,detail,v,codeScene(v,fin)));
 add(1,"Đọc số lựa chọn",`A=${A}, B=${B}, C=${C}.`);v.chat=A*(A-1)*B*(B-1)*C;add(2,"Quy định chặt",`${A}×${A-1}×${B}×${B-1}×${C}=${v.chat}.`);v.mo=A*A*B*B*C;add(3,"Quy định mở",`${A}×${A}×${B}×${B}×${C}=${v.mo}.`);const output=v.chat+" "+v.mo;v.output=output;add(4,"In hai số",`In ${output}.`,true);return {output,frames};
 },
 quiz:[{prompt:"Ví dụ 1: chữ thứ hai theo cách chặt có bao nhiêu chọn?",answer:"2",why:"3−1=2."},{prompt:"Cách chặt có bao nhiêu mã?",answer:"24",why:"3×2×2×1×2=24."},{prompt:"Cách mở có bao nhiêu mã?",answer:"72",why:"3×3×2×2×2=72."}],
 mistake:{wrong:"chat = A*A*B*B*C",why:"Cho lặp cả khi quy định chặt.",input:"3 2 2",wrongOutput:"72 72"},
 challenge:{input:"5 3 2",output:"240 450",why:"5×4×3×2×2=240; 5×5×3×3×2=450."},
 tests:[testCase("3 2 2","24 72","Ví dụ 1."),testCase("4 5 1","240 400","Ví dụ 2."),testCase("2 2 1","4 16","Biên nhỏ."),testCase("2 2 10","40 160","C lớn."),testCase("26 10 10","585000 676000","Biên lớn nhất."),testCase("26 2 1","1300 2704","A lớn, B nhỏ."),testCase("2 10 1","180 400","A nhỏ, B lớn."),testCase("5 5 3","1200 1875","Biên subtest."),testCase("3 3 1","36 81","C=1."),testCase("10 2 2","360 800","Hai số lựa chọn.")]
};
function gameParse(raw){const r=rows(raw),[N]=nums(r[0],1);valid(N,1,10000);if(r.length!==N+1)throw Error("Cần N dòng ván.");const a=r.slice(1).map(x=>{const w=x.trim().split(/[ \t]+/);if(w.length!==2||w.some(c=>!["K","B","G"].includes(c)))throw Error("Chỉ K/B/G.");return w});return {N,a}}
const names={K:"Kéo",B:"Búa",G:"Giấy"};
function symbol(x,y,c,col){let s="";if(c==="K"){s+=`<circle cx="${x-12}" cy="${y+14}" r="10" fill="none" stroke="${col}" stroke-width="4"/><circle cx="${x+12}" cy="${y+14}" r="10" fill="none" stroke="${col}" stroke-width="4"/>`;s+=line(x-8,y+5,x+19,y-23,col,4)+line(x+8,y+5,x-19,y-23,col,4)}else if(c==="B"){s+=r(x-25,y-20,50,20,"#cedbe5",col,4)+r(x-5,y,10,30,col,"none",3)}else if(c==="G"){s+=r(x-23,y-29,46,56,"#fff",col,5)+line(x-13,y-14,x+13,y-14,col,2)+line(x-13,y-4,x+13,y-4,col,2)+line(x-13,y+6,x+5,y+6,col,2)}return s}
function gameScene(v,info={}){
 let a=shell("SÂN TRƯỜNG · KÉO BÚA BAO","K thắng G · B thắng K · G thắng B",P.teal);
 a+=chip(24,66,190,"VÁN ĐÃ XÉT",v.xet??0,P.blue)+chip(225,66,190,"AN THẮNG",v.an??"—",P.teal)+chip(426,66,190,"BÌNH THẮNG",v.binh??"—",P.violet);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 for(const [i,key]of ["x","y"].entries()){const x=i?457:183,c=v[key],col=i?P.violet:P.teal;a+=t(x,150,i?"BÌNH":"AN",12,col,"middle")+r(x-88,157,176,80,"#edf3f8",col,10);if(c)a+=symbol(x,195,c,col)+t(x,253,names[c]+" ("+c+")",12,col,"middle")}
 a+=t(320,204,info.w??"—",15,P.ink,"middle");
 return a+bottom(info.final?"Kết quả chung cuộc: "+v.output+".":info.w?"Ván này: "+info.w+".":"Đọc từng ván và chỉ cộng thắng, hòa không cộng.",P.teal)
}
const MP012={
 metric:{key:"an",label:"Số ván An thắng"},hook:"Xét từng ván đúng luật K, B, G, cộng thắng riêng rồi so điểm.",
 concept:[{title:"Ba cặp An thắng",text:"Kéo K thắng giấy G, búa B thắng kéo K, giấy G thắng búa B. Nước của An được đọc trước Bình."},{title:"Ván hòa",text:"Hai ký tự giống nhau thì hòa, không tăng điểm thắng bên nào."},{title:"So tổng thắng",text:"Sau đúng N ván, An thắng nhiều hơn in AN, Bình nhiều hơn in BINH, bằng nhau in HOA."}],
 strategy:[{title:"Khởi tạo",text:"Đọc N và đặt hai biến thắng bằng 0.",formula:"an=0; binh=0"},{title:"Đọc từng cặp",text:"Ghép x+y; nếu thuộc KG, BK, GB thì An thắng. Nếu khác nhau mà không thuộc ba cặp, Bình thắng.",formula:'if x+y in ["KG","BK","GB"]: an+=1'},{title:"So và in",text:"Dùng if/elif/else để chọn đúng kết quả.",formula:'if an > binh: print("AN")'}],
 python:'N = int(input())\nan = 0\nbinh = 0\nfor i in range(N):\n    x, y = input().split()\n    if x + y in ["KG", "BK", "GB"]:\n        an += 1\n    elif x != y:\n        binh += 1\nif an > binh:\n    print("AN")\nelif an < binh:\n    print("BINH")\nelse:\n    print("HOA")',
 parse:gameParse,
 trace({N,a}){gameParse(N+"\n"+a.map(x=>x.join(" ")).join("\n"));const v={N},frames=[];const add=(ln,title,detail,info={})=>frames.push(frame(ln,title,detail,v,gameScene(v,info)));
 add(1,"Đọc N",`Có ${N} ván.`);v.an=0;add(2,"Điểm An ban đầu","An chưa thắng.");v.binh=0;v.xet=0;add(3,"Điểm Bình ban đầu","Bình chưa thắng.");
 let prev=0;for(let i=0;i<N;i++){const [x,y]=a[i];Object.assign(v,{x,y,i,xet:i+1});let w,ln;if(["KG","BK","GB"].includes(x+y)){v.an++;w="AN";ln=7}else if(x!==y){v.binh++;w="BÌNH";ln=9}else{w="HÒA";ln=8}if(choose(i+1,N)){const gap=i-prev;add(ln,"Ván "+(i+1),(gap?"Đã xử lý đủ "+gap+" ván giữa các khung; ":"")+`${names[x]} gặp ${names[y]}: ${w}. An=${v.an}, Bình=${v.binh}.`,{w});prev=i+1}}
 const output=v.an>v.binh?"AN":v.an<v.binh?"BINH":"HOA";v.output=output;add(output==="AN"?11:output==="BINH"?13:15,"In kết quả",`In ${output}.`,{final:true});return {output,frames};
 },
 quiz:[{prompt:"Ví dụ 1: K gặp G, ai thắng?",answer:"AN",why:"K thắng G."},{prompt:"Ván G G có cộng điểm không?",answer:"Không",why:"Hai nước giống nhau, hòa."},{prompt:"Ví dụ 1 chung cuộc in gì?",answer:"AN",why:"An 2 thắng, Bình 0."}],
 mistake:{wrong:'if x+y in ["GK","KB","BG"]:',why:"Đảo thứ tự ba cặp thắng khiến tính nhầm người.",input:"1\nK G",wrongOutput:"BINH"},
 challenge:{input:"3\nK G\nK B\nB B",output:"HOA",why:"An 1 thắng, Bình 1 thắng, một hòa."},
 tests:[testCase("3\nK G\nB K\nG G","AN","Ví dụ 1."),testCase("4\nK B\nG K\nB G\nB K","BINH","Ví dụ 2."),...["KG","BK","GB","GK","KB","BG","KK","BB"].map(p=>testCase("1\n"+p.split("").join(" "),["KG","BK","GB"].includes(p)?"AN":p[0]===p[1]?"HOA":"BINH","Một ván "+p+"."))]
};
function matrixParse(raw){const r=rows(raw),[M,N]=nums(r[0],2);valid(M,2,200);valid(N,2,200);if(r.length!==M+1)throw Error("Cần M dòng.");const a=r.slice(1).map(s=>nums(s,N));for(const b of a)b.forEach(x=>valid(x,1,100000));return {M,N,a}}
function matrixScene(v,a,info={}){
 let z=shell("KẾ HOẠCH NHỎ · TỔNG THEO HÀNG","So sánh tổng từng hàng, nếu hòa giữ chỉ số nhỏ hơn",P.violet);
 z+=chip(24,66,190,"TỔNG HÀNG ĐANG XÉT",v.s??"—",P.blue)+chip(225,66,190,"HÀNG LỚN NHẤT",v.imax??"—",P.teal)+chip(426,66,190,"HÀNG NHỎ NHẤT",v.imin??"—",P.violet);
 z+=r(24,126,592,142,"#fff","#c4dce7",15);
 if(info.i!==undefined){const row=a[info.i-1],show=row.slice(0,Math.min(6,row.length)),dx=Math.min(75,450/Math.max(1,show.length-1)),x0=320-dx*(show.length-1)/2;z+=t(42,146,"HÀNG "+info.i,11,P.muted);for(let j=0;j<show.length;j++){z+=r(x0+j*dx-32,155,64,35,"#e2edf8",P.blue,6)+t(x0+j*dx,177,show[j],String(show[j]).length>5?10:13,P.blue,"middle")}
 z+=t(320,205,row.length>show.length?"Hiện "+show.length+"/"+row.length+" ô; tổng tính toàn hàng.":"Hiện đủ các ô của hàng.",11,P.muted,"middle");}
 z+=t(42,231,"LỚN NHẤT: "+(v.maxs===undefined?"—":v.maxs+" ở hàng "+(v.imax??"—")),12,P.teal)+t(341,231,"NHỎ NHẤT: "+(v.mins===undefined?"—":v.mins+" ở hàng "+(v.imin??"—")),12,P.violet);
 return z+bottom(info.final?"In "+v.output+".":"Chỉ đổi chỉ số nếu gặp tổng lớn hơn hoặc nhỏ hơn hẳn.",P.violet)
}
const LH076={
 metric:{key:"s",label:"Tổng hàng đang xét"},hook:"Cộng từng hàng, chỉ thay kỷ lục khi thật sự tốt hơn; hòa giữ hàng đầu.",
 concept:[{title:"Tổng của một hàng",text:"Cộng tất cả N phần tử của hàng, không cộng cả cột hoặc cả bảng."},{title:"Lấy mốc từ hàng 1",text:"Tổng hàng đầu là cả maxs và mins, chỉ số imax=imin=1. Duyệt các hàng sau."},{title:"Hòa giữ hàng nhỏ",text:"Chỉ cập nhật lớn nhất khi s>maxs và nhỏ nhất khi s<mins. Nếu bằng thì hàng trước có số nhỏ hơn nên giữ."}],
 strategy:[{title:"Đọc kích thước và hàng một",text:"Đọc M,N và tổng hàng đầu để đặt hai mốc.",formula:"s=sum(map(int,input().split())); maxs=s; mins=s"},{title:"Duyệt hàng 2..M",text:"Đọc từng hàng, tính s, dùng hai điều kiện nghiêm ngặt.",formula:"if s > maxs: maxs=s; imax=i"},{title:"In chỉ số",text:"In imax trước imin, không in tổng.",formula:"print(imax, imin)"}],
 python:"M, N = map(int, input().split())\ns = sum(map(int, input().split()))\nmaxs = s\nmins = s\nimax = 1\nimin = 1\nfor i in range(2, M + 1):\n    s = sum(map(int, input().split()))\n    if s > maxs:\n        maxs = s\n        imax = i\n    if s < mins:\n        mins = s\n        imin = i\nprint(imax, imin)",
 parse:matrixParse,
 trace({M,N,a}){matrixParse(M+" "+N+"\n"+a.map(x=>x.join(" ")).join("\n"));const v={M,N},frames=[];const add=(ln,title,detail,info={})=>frames.push(frame(ln,title,detail,v,matrixScene(v,a,info)));
 add(1,"Đọc kích thước",`${M} hàng, ${N} cột.`);v.s=a[0].reduce((x,y)=>x+y,0);add(2,"Tổng hàng 1",`s = ${v.s}.`,{i:1});v.maxs=v.s;add(3,"Đặt tổng lớn nhất","Lấy tổng hàng 1.",{i:1});v.mins=v.s;add(4,"Đặt tổng nhỏ nhất","Lấy tổng hàng 1.",{i:1});v.imax=1;add(5,"Đặt imax","imax = 1.",{i:1});v.imin=1;add(6,"Đặt imin","imin = 1.",{i:1});
 for(let i=2;i<=M;i++){v.i=i;v.s=a[i-1].reduce((x,y)=>x+y,0);add(8,"Tổng hàng "+i,`Cộng đủ ${N} ô: ${v.s}.`,{i});if(v.s>v.maxs){v.maxs=v.s;v.imax=i;add(11,"Kỷ lục lớn mới",`Hàng ${i} đạt ${v.s}.`,{i})}if(v.s<v.mins){v.mins=v.s;v.imin=i;add(14,"Kỷ lục nhỏ mới",`Hàng ${i} đạt ${v.s}.`,{i})}else add(12,"Giữ mốc nhỏ",`Tổng không nhỏ hơn mốc nhỏ nhất.`,{i});}
 const output=v.imax+" "+v.imin;v.output=output;add(15,"In hai chỉ số",`In ${output}.`,{final:true});return {output,frames};
 },
 quiz:[{prompt:"Ví dụ 1: hàng 1 có tổng bao nhiêu?",answer:"12",why:"2+5+1+4=12."},{prompt:"Hàng 2 có tổng bao nhiêu?",answer:"19",why:"8+3+6+2=19."},{prompt:"Hai chỉ số cần in?",answer:"2 3",why:"Hàng 2 lớn nhất, hàng 3 nhỏ nhất."}],
 mistake:{wrong:"if s >= maxs: imax = i\nif s <= mins: imin = i",why:"Cập nhật khi hòa, chọn hàng đến sau.",input:"4 3\n5 5 5\n2 3 4\n6 4 5\n1 2 6",wrongOutput:"3 4"},
 challenge:{input:"3 2\n1 2\n4 5\n1 2",output:"2 1",why:"Tổng 3,9,3; nhỏ nhất hòa giữ hàng 1."},
 tests:[testCase("3 4\n2 5 1 4\n8 3 6 2\n1 2 3 1","2 3","Ví dụ 1."),testCase("4 3\n5 5 5\n2 3 4\n6 4 5\n1 2 6","1 2","Ví dụ 2."),testCase("2 2\n1 1\n1 1","1 1","Hòa cả hai."),testCase("2 2\n1 1\n2 2","2 1","Tăng."),testCase("2 2\n2 2\n1 1","1 2","Giảm."),testCase("3 2\n1 2\n4 5\n1 2","2 1","Hòa nhỏ."),testCase("3 2\n4 5\n1 2\n4 5","1 2","Hòa lớn."),testCase("2 2\n100000 100000\n1 1","1 2","Biên giá trị."),testCase("3 3\n1 1 8\n3 3 3\n2 2 2","1 3","Nhiều cột."),testCase("3 2\n2 2\n3 3\n1 1","2 3","Cả hai mốc thay.")]
};
function topParse(raw){const r=rows(raw);if(r.length!==2)throw Error("Cần hai dòng.");const [N]=nums(r[0],1);valid(N,3,100000);const a=nums(r[1],N);a.forEach(x=>valid(x,1,1000000));return {N,a}}
function topScene(v,info={}){
 let z=shell("TRẠM ĐỌC SÁCH · BA ĐIỂM CAO NHẤT","Ba vị trí khác nhau; giá trị có thể bằng nhau",P.teal);
 z+=chip(24,66,190,"ĐIỂM ĐÃ XÉT",v.xet??0,P.blue)+chip(225,66,190,"ĐIỂM ĐANG XÉT",v.x??"—",P.violet)+chip(426,66,190,"TỔNG TOP 3",v.tong??"—",P.teal);
 z+=r(24,126,592,142,"#fff","#c4dce7",15);
 for(let i=0;i<3;i++){const x=42+i*192,k="max"+(i+1),n=v[k],col=[P.teal,P.blue,P.violet][i];z+=r(x,141,171,109,"#eef5fa",col,10)+t(x+85,160,"HẠNG "+(i+1),11,col,"middle")+r(x+32,178,107,36,"#fff",col,7)+t(x+85,201,n===undefined||n===0?"—":n,String(n).length>6?18:23,col,"middle",850)+t(x+85,237,n===0?"Chưa có điểm":n===undefined?"Chưa đặt":"Điểm thật",11,P.muted,"middle");if(info.slot===i+1)z+=mark(`M ${x+24} 242 H ${x+147}`,col,2);}
 return z+bottom(info.final?"In tổng "+v.tong+" điểm.":"Đọc từng vị trí một lần; điểm mới chen vào và đẩy các điểm nhỏ xuống.",P.teal)
}
const TU046={
 metric:{key:"tong",label:"Tổng ba điểm lớn nhất"},hook:"Giữ ba giá trị lớn nhất trong một lượt, không bỏ điểm trùng ở vị trí khác.",
 concept:[{title:"Ba vị trí chứ không phải ba giá trị khác nhau",text:"Mỗi phiếu chỉ chọn một lần nhưng hai phiếu bằng điểm vẫn được chọn cùng."},{title:"Ba ô lớn nhất",text:"max1≥max2≥max3 lưu ba giá trị lớn nhất đã gặp, ban đầu 0 vì mọi điểm dương."},{title:"Chen và đẩy xuống",text:"Nếu x≥max1, đẩy max2 xuống max3, max1 xuống max2 rồi x vào max1. Nếu không, xét max2 rồi max3. Các giá trị bị đẩy khỏi top 3 không thể giúp tăng tổng hơn."}],
 strategy:[{title:"Đọc và khởi tạo",text:"Đọc N và a, đặt ba biến 0.",formula:"max1=0; max2=0; max3=0"},{title:"Duyệt từng điểm",text:"Xét từ hạng cao xuống; dịch các giá trị đúng thứ tự từ dưới lên.",formula:"if x >= max1: max3=max2; max2=max1; max1=x"},{title:"Cộng ba điểm",text:"Kết thúc đủ ba điểm vì N≥3, cộng rồi in.",formula:"tong=max1+max2+max3; print(tong)"}],
 python:"N = int(input())\na = list(map(int, input().split()))\nmax1 = 0\nmax2 = 0\nmax3 = 0\nfor x in a:\n    if x >= max1:\n        max3 = max2\n        max2 = max1\n        max1 = x\n    elif x >= max2:\n        max3 = max2\n        max2 = x\n    elif x >= max3:\n        max3 = x\ntong = max1 + max2 + max3\nprint(tong)",
 parse:topParse,
 trace({N,a}){valid(N,3,100000);if(!Array.isArray(a)||a.length!==N)throw Error("Sai N.");a.forEach(x=>valid(x,1,1000000));const v={N},frames=[];const add=(ln,title,detail,info={})=>frames.push(frame(ln,title,detail,v,topScene(v,info)));
 add(1,"Đọc N",`Có ${N} điểm.`);v.a=excerpt(a);add(2,"Đọc dãy","Đọc đủ N điểm.");for(let i=1;i<=3;i++){v["max"+i]=0;add(i+2,"Khởi tạo max"+i,"Đặt 0 vì chưa có điểm.");}
 v.xet=0;let prev=0;for(const x of a){v.x=x;v.xet++;let ln,slot;if(x>=v.max1){v.max3=v.max2;v.max2=v.max1;v.max1=x;ln=10;slot=1}else if(x>=v.max2){v.max3=v.max2;v.max2=x;ln=13;slot=2}else if(x>=v.max3){v.max3=x;ln=15;slot=3}else{ln=14;slot=0}
 if(choose(v.xet,N)){const gap=v.xet-prev-1;add(ln,"Xét điểm "+v.xet,(gap?"Đã xét đủ "+gap+" điểm giữa các khung; ":"")+(slot?"Chèn "+x+" vào hạng "+slot+".":"Điểm "+x+" không vào top 3.")+` Ba giá trị giữ: ${v.max1}, ${v.max2}, ${v.max3}.`,{slot});prev=v.xet}}
 v.tong=v.max1+v.max2+v.max3;add(16,"Cộng ba giá trị",`${v.max1}+${v.max2}+${v.max3}=${v.tong}.`);const output=String(v.tong);v.output=output;add(17,"In tổng",`In ${output}.`,{final:true});return {output,frames};
 },
 quiz:[{prompt:"Ví dụ 1: điểm lớn nhất?",answer:"9",why:"Lớn hơn 4,2,7,6."},{prompt:"Ba điểm cao nhất là gì?",answer:"9 7 6",why:"Ba giá trị lớn nhất."},{prompt:"Tổng cần in?",answer:"22",why:"9+7+6=22."}],
 mistake:{wrong:"a = list(set(a))",why:"Loại trùng giá trị làm mất phiếu ở vị trí khác nhau. Ví dụ 2 có hai số 10 đều hợp lệ.",input:"6\n10 5 10 3 8 4",wrongOutput:"23"},
 challenge:{input:"5\n6 6 5 1 4",output:"17",why:"Chọn cả hai 6 và 5."},
 tests:[testCase("5\n4 9 2 7 6","22","Ví dụ 1."),testCase("6\n10 5 10 3 8 4","28","Ví dụ 2."),testCase("3\n1 1 1","3","Biên nhỏ."),testCase("3\n1000000 1000000 1000000","3000000","Biên điểm lớn."),testCase("4\n1 2 3 4","9","Tăng dần."),testCase("4\n4 3 2 1","9","Giảm dần."),testCase("5\n6 6 5 1 4","17","Có trùng."),testCase("4\n2 2 2 3","7","Ba điểm bằng."),testCase("4\n1 100 2 100","202","Trùng lớn."),testCase("5\n10 1 2 3 4","17","Lớn nhất đầu dãy.")]
};
const lessons={DT104,MP012,LH076,TU046};if(typeof module!=="undefined"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS||(root.GMDT_LESSONS={}),lessons);
})(typeof window!=="undefined"?window:globalThis);
