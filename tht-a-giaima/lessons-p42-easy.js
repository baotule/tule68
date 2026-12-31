/* GIẢI MÃ ĐỀ THI Bảng A · Trang 42. Bốn mô hình SVG gốc, trạng thái từ lời giải. */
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
function ovenParse(raw){const [N,K,T]=one(raw,3);[N,K,T].forEach(x=>valid(x,1,1000000));return{N,K,T}}
function ovenScene(v,final=false){
 let a=shell("LÒ NƯỚNG · KHAY BÁNH QUY","Mỗi lượt cần đủ thời gian, dù khay chưa đầy",P.amber);
 a+=chip(24,66,190,"LƯỢT ĐẦY",v.q??"—",P.blue)+chip(225,66,190,"LƯỢT CẦN",v.luot??"—",P.teal)+chip(426,66,190,"PHÚT NƯỚNG",v.phut??"—",P.violet);
 a+=r(24,126,592,142,"#fff","#c4dce7",15)+r(44,140,206,113,"#c5d6e4",P.blue,10)+r(58,170,178,70,"#35475d","none",7)+line(68,222,226,222,"#f7d09b",3)+t(147,158,"LÒ · "+v.T+" PHÚT/LƯỢT",11,P.ink,"middle");
 const n=v.du??v.K,count=Math.min(12,n);if(v.q!==undefined){for(let j=0;j<count;j++){const x=78+j%6*27,y=183+Math.floor(j/6)*27;a+=`<circle cx="${x}" cy="${y}" r="9" fill="#e9b366" stroke="#a56520"/>`;}a+=t(147,237,n===0?"Không cần khay thêm":"Minh họa "+n+" bánh",10,"#fff","middle")}
 a+=t(281,159,"Cần: "+v.N+" bánh",16,P.ink)+t(281,181,"Sức chứa: "+v.K+" bánh/khay",13,P.blue);
 if(v.q!==undefined)a+=t(281,206,v.q+" khay đầy",16,P.teal);
 if(v.du!==undefined)a+=t(281,231,v.du?"Khay cuối: "+v.du+" bánh":"Không dư bánh.",15,P.violet);
 return a+bottom(final?"In "+v.output+".":"Chỉ cần thêm một lượt nếu còn bánh.",P.amber)
}
const TT037={
 metric:{key:"luot",label:"Số lượt nướng ít nhất"},hook:"Xếp tối đa K bánh mỗi lượt, khay cuối dù ít vẫn tốn T phút.",
 concept:[{title:"Sức chứa",text:"Mỗi lượt có một khay chứa tối đa K chiếc."},{title:"Làm tròn lên",text:"N//K là số lượt đầy. Nếu còn dư một hay nhiều bánh thì cần thêm đúng một lượt."},{title:"Thời gian",text:"Mọi lượt đều cần T phút, kể cả khay cuối. Số lượt nhân T."}],
 strategy:[{title:"Đọc",text:"Đọc N,K,T.",formula:"N,K,T=map(int,input().split())"},{title:"Đếm lượt",text:"Tính thương và dư, tăng lượt khi dư dương.",formula:"q=N//K; du=N%K; luot=q+1 nếu du>0"},{title:"Tính thời gian",text:"Nhân lượt với T rồi in.",formula:"phut=luot*T; print(luot,phut)"}],
 python:"N, K, T = map(int, input().split())\nq = N//K\ndu = N%K\nluot = q\nif du > 0:\n    luot += 1\nphut = luot*T\nprint(luot, phut)",
 parse:ovenParse,
 trace({N,K,T}){ovenParse(N+" "+K+" "+T);const v={N,K,T},frames=[];const add=(ln,tt,d,f=false)=>frames.push(frame(ln,tt,d,v,ovenScene(v,f)));add(1,"Đọc dữ liệu","Đọc số bánh, sức chứa và thời gian.");v.q=Math.floor(N/K);add(2,"Khay đầy","q="+v.q+".");v.du=N%K;add(3,"Bánh dư","du="+v.du+".");v.luot=v.q;add(4,"Số lượt tạm","luot=q.");if(v.du>0){v.luot++;add(6,"Khay chưa đầy","Thêm một lượt.");}v.phut=v.luot*T;add(7,"Tính phút","luot×T="+v.phut+".");const output=v.luot+" "+v.phut;v.output=output;add(8,"In kết quả",output,true);return{output,frames}},
 quiz:[{prompt:"25//8 bằng bao nhiêu?",answer:"3",why:"Ba lượt đầy."},{prompt:"Còn bao nhiêu bánh?",answer:"1",why:"25%8=1."},{prompt:"Tổng số lượt và phút?",answer:"4 60",why:"Khay cuối vẫn cần 15 phút."}],
 mistake:{wrong:"luot=N//K",why:"Bỏ quên khay cuối nếu còn dư.",input:"25 8 15",wrongOutput:"3 45"},
 challenge:{input:"7 10 13",output:"1 13",why:"Chỉ cần một lượt chưa đầy, vẫn đủ 13 phút."},
 tests:[test("25 8 15","4 60","Ví dụ 1"),test("30 10 12","3 36","Ví dụ 2"),test("1 1 1","1 1","Biên nhỏ"),test("1 1000000 1000000","1 1000000","Khay chưa đầy"),test("1000000 1 1000000","1000000 1000000000000","Biên lớn"),test("1000000 1000000 1000000","1 1000000","Khay đầy lớn"),test("7 10 13","1 13","N<K"),test("9 4 1","3 3","Dư một"),test("8 4 1","2 2","Chia hết"),test("11 4 2","3 6","Dư K−1")]
};
function powerParse(raw){const [N]=one(raw,1);return{N:valid(N,1,1000000)}}
function powerScene(v,final=false){
 let a=shell("THÁP KHỐI GỖ · NHÂN BA","Bắt đầu từ 1, lần lượt nhân 3",P.teal);
 a+=chip(24,66,190,"SỐ KHỐI ĐÍCH",v.N,P.blue)+chip(225,66,190,"LŨY THỪA HIỆN TẠI",v.p??"—",P.teal)+chip(426,66,190,"SỐ MŨ",v.k??"—",P.violet);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 if(v.p!==undefined){const k=v.k??0,vals=k===0?[1]:[Math.pow(3,k-1),v.p];vals.forEach((n,i)=>{const x=vals.length===1?320:145+i*350;const block=Math.min(n,9);for(let j=0;j<block;j++){a+=r(x-36+j%3*24,204-Math.floor(j/3)*20,19,17,i?"#c9e4c8":"#bed6ee",P.blue,3)}a+=t(x,240,n+" khối",14,P.teal,"middle")});if(vals.length>1)a+=mark("M225 198 H408 l-12 -9 M408 198 l-12 9",P.teal)+t(320,187,"×3",18,P.teal,"middle");a+=t(320,150,v.p===v.N?"Vừa đúng":v.p<v.N?"Chưa tới đích":"Đã vượt đích",15,P.ink,"middle")}
 else a+=t(320,201,"Chờ khởi tạo p=1.",15,P.muted,"middle");
 return a+bottom(final?"In "+v.output+".":"Khối vẽ đại diện; nhãn ghi số lượng thật.",P.teal)
}
const SH061={
 metric:{key:"p",label:"Lũy thừa của ba hiện tại"},hook:"Tạo dãy 1,3,9,27,… cho đến khi bằng hoặc vượt N.",
 concept:[{title:"Bắt đầu bằng 1",text:"3 mũ 0 bằng 1; N=1 là YES."},{title:"Nhân ba",text:"Mỗi bước p*=3 tạo đúng một lũy thừa của 3 lớn hơn."},{title:"Dừng an toàn",text:"Khi p>=N, nếu bằng thì YES; nếu lớn hơn thì không thể có lũy thừa giữa giá trị trước và p."}],
 strategy:[{title:"Đọc",text:"Đọc số N rồi đặt p=1.",formula:"p=1"},{title:"Nhân dần",text:"Trong khi p nhỏ hơn N, nhân p với 3.",formula:"while p<N: p*=3"},{title:"Kết luận",text:"Kiểm tra bằng nhau rồi in.",formula:"p==N → YES; khác → NO"}],
 python:"N = int(input())\np = 1\nwhile p < N:\n    p *= 3\nif p == N:\n    print('YES')\nelse:\n    print('NO')",
 parse:powerParse,
 trace({N}){powerParse(String(N));const v={N},frames=[];const add=(ln,tt,d,f=false)=>frames.push(frame(ln,tt,d,v,powerScene(v,f)));add(1,"Đọc N","N="+N+".");v.p=1;v.k=0;add(2,"Lũy thừa đầu","3 mũ 0 = 1.");while(v.p<N){v.p*=3;v.k++;add(4,"Nhân 3","p="+v.p+".");}add(5,"So sánh","p="+v.p+", N="+N+".");const output=v.p===N?"YES":"NO";v.output=output;add(v.p===N?6:8,"In kết quả",output,true);return{output,frames}},
 quiz:[{prompt:"Giá trị p đầu tiên?",answer:"1",why:"3 mũ 0 bằng 1."},{prompt:"Từ 9 nhân ba được gì?",answer:"27",why:"Lũy thừa kế tiếp."},{prompt:"N=27 in gì?",answer:"YES",why:"p gặp đúng 27."}],
 mistake:{wrong:"if N%3==0: print('YES')",why:"Chia hết cho 3 chưa chắc là lũy thừa.",input:"45",wrongOutput:"YES"},
 challenge:{input:"531441",output:"YES",why:"3 mũ 12 bằng 531441."},
 tests:[test("27","YES","Ví dụ 1"),test("45","NO","Ví dụ 2"),test("1","YES","Mũ 0"),test("2","NO","Giữa 1 và 3"),test("3","YES","Mũ 1"),test("4","NO","Vượt đích"),test("9","YES","Mũ 2"),test("531441","YES","Mũ 12"),test("531442","NO","Ngay sau lũy thừa"),test("1000000","NO","Giới hạn")]
};
function reverseScene(v,info={}){
 let a=shell("GƯƠNG CHỮ SỐ · ĐẢO NGƯỢC","Lấy chữ số cuối, đưa vào bên phải số đảo",P.violet);
 a+=chip(24,66,190,"SỐ GỐC",v.N,P.blue)+chip(225,66,190,"PHẦN CHƯA XÉT",v.tmp??"—",P.teal)+chip(426,66,190,"SỐ ĐẢO",v.rev??"—",P.violet);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 const digitRow=(s,y,col)=>{const chars=String(s??"—").split(""),w=40,gap=5,x=320-chars.length*(w+gap)/2;chars.forEach((d,i)=>a+=r(x+i*(w+gap),y,w,35,"#e8edf9",col,8)+t(x+i*(w+gap)+20,y+24,d,19,col,"middle"))};
 if(v.tong!==undefined){a+=t(320,174,"Tổng: "+v.N+" + "+v.rev+" = "+v.tong,19,P.teal,"middle");if(v.hieu!==undefined)a+=t(320,220,"Hiệu tuyệt đối: "+v.hieu,19,P.violet,"middle")}
 else {digitRow(v.tmp,142,P.blue);digitRow(v.rev,218,P.violet);if(info.d!==undefined)a+=mark("M320 181 V211 l-7 -7 M320 211 l7 -7",P.teal)+t(343,199,"Lấy "+info.d,14,P.teal)}
 return a+bottom(info.final?"In "+v.output+".":"Số đảo là số nguyên, không giữ số 0 đầu.",P.violet)
}
const CS111={
 metric:{key:"rev",label:"Số đảo ngược"},hook:"Tách từng chữ số từ phải sang trái, rồi tính tổng và hiệu tuyệt đối.",
 concept:[{title:"Chữ số cuối",text:"tmp%10 là chữ số hàng đơn vị; tmp//10 loại bỏ chữ số này."},{title:"Ghép số",text:"rev*10+d đẩy các chữ số cũ sang trái rồi thêm d. Số 0 đầu tự mất vì rev là số nguyên."},{title:"Hiệu tuyệt đối",text:"abs(N−rev) không âm dù số đảo lớn hơn hay nhỏ hơn N."}],
 strategy:[{title:"Đọc",text:"Giữ N, đặt tmp=N và rev=0.",formula:"tmp=N; rev=0"},{title:"Đảo từng chữ số",text:"Lặp đến khi tmp bằng 0.",formula:"rev=rev*10+tmp%10; tmp//=10"},{title:"Tính",text:"Tính tổng và hiệu tuyệt đối, in ba số.",formula:"print(rev,N+rev,abs(N-rev))"}],
 python:"N = int(input())\ntmp = N\nrev = 0\nwhile tmp > 0:\n    d = tmp%10\n    rev = rev*10+d\n    tmp //= 10\ntong = N+rev\nhieu = abs(N-rev)\nprint(rev, tong, hieu)",
 parse:powerParse,
 trace({N}){powerParse(String(N));const v={N},frames=[];const add=(ln,tt,d,i={})=>frames.push(frame(ln,tt,d,v,reverseScene(v,i)));add(1,"Đọc số","N="+N+".");v.tmp=N;add(2,"Bản sao","tmp=N.");v.rev=0;add(3,"Số đảo ban đầu","rev=0.");while(v.tmp>0){v.d=v.tmp%10;add(5,"Lấy chữ số cuối","d="+v.d+".",{d:v.d});v.rev=v.rev*10+v.d;add(6,"Ghép chữ số","rev="+v.rev+".",{d:v.d});v.tmp=Math.floor(v.tmp/10);add(7,"Bỏ chữ số cuối","tmp="+v.tmp+".",{d:v.d})}v.tong=N+v.rev;add(8,"Tính tổng","tong="+v.tong+".");v.hieu=Math.abs(N-v.rev);add(9,"Hiệu tuyệt đối","hieu="+v.hieu+".");const output=[v.rev,v.tong,v.hieu].join(" ");v.output=output;add(10,"In kết quả",output,{final:true});return{output,frames}},
 quiz:[{prompt:"123%10 bằng bao nhiêu?",answer:"3",why:"Chữ số cuối."},{prompt:"Đảo 123 thu được gì?",answer:"321",why:"Lấy 3,2,1 theo thứ tự."},{prompt:"Ba số cần in?",answer:"321 444 198",why:"Tổng 444, hiệu tuyệt đối 198."}],
 mistake:{wrong:"hieu=N-rev",why:"Có thể âm, đề yêu cầu tuyệt đối.",input:"123",wrongOutput:"321 444 -198"},
 challenge:{input:"10020",output:"2001 12021 8019",why:"Đảo 02001 thành 2001."},
 tests:[test("123","321 444 198","Ví dụ 1"),test("450","54 504 396","Ví dụ 2"),test("1","1 2 0","Một chữ số"),test("10","1 11 9","Bỏ 0"),test("101","101 202 0","Đối xứng"),test("1000000","1 1000001 999999","Biên lớn"),test("999999","999999 1999998 0","Toàn 9"),test("12","21 33 9","Hiệu âm trước abs"),test("10020","2001 12021 8019","Số 0 xen giữa"),test("100001","100001 200002 0","Đối xứng lớn")]
};
function oddParse(raw){const a=rows(raw);if(a.length!==2)throw Error("Cần hai dòng.");const [N]=nums(a[0],1);valid(N,1,100000);const vals=nums(a[1],N);vals.forEach(x=>valid(x,1,1000000));return{N,vals}}
function oddScene(v,info={}){
 let a=shell("KHO ĐỒ DÙNG · TỔNG SỐ LẺ","Chia chẵn tới khi lẻ, rồi mới cộng",P.teal);
 a+=chip(24,66,190,"ĐÃ CỘNG",v.xet??"—",P.blue)+chip(225,66,190,"GIÁ TRỊ HIỆN TẠI",v.x??"—",P.violet)+chip(426,66,190,"TỔNG",v.tong??"—",P.teal);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 if(info.chain){const all=info.chain,parts=all.length<=5?all:[all[0],all[1],"…",all.at(-2),all.at(-1)];parts.forEach((x,i)=>{const k=36+i*114;a+=r(k,170,100,49,i===parts.length-1?"#cfebdb":"#e3edf8",P.teal,8)+t(k+50,200,x,13,P.ink,"middle");if(i<parts.length-1)a+=mark(`M${k+102} 195 h9 l-4 -4 M${k+111} 195 l-4 4`,P.blue,1.6)});a+=t(320,151,"Phần tử "+info.i+" · "+(info.chain.length-1)+" lần chia đã thực hiện",12,P.muted,"middle")+t(320,246,info.done?"Đã lẻ: cộng "+v.x+".":v.x%2===0?"Còn chẵn: tiếp tục chia 2.":"Đã lẻ: chuẩn bị cộng.",15,P.teal,"middle")}
 else a+=t(320,197,"Mỗi phần tử được xét riêng.",15,P.muted,"middle");
 return a+bottom(info.final?"In "+v.output+".":"Khung rút gọn khi nhiều phần tử; vẫn tính đủ.",P.teal)
}
const DS152={
 metric:{key:"tong",label:"Tổng số lẻ đã cộng"},hook:"Mỗi số bị chia đôi đến khi lẻ, chỉ cộng kết quả cuối cùng.",
 concept:[{title:"Kiểm chẵn",text:"x%2==0 nghĩa là x chẵn, còn chia được cho 2; số lẻ thì dừng."},{title:"Chia nhiều lần",text:"Ví dụ 8→4→2→1, cuối cùng là 1. Vì a_i≥1, phép chia luôn kết thúc."},{title:"Cộng sau khi lẻ",text:"Không cộng các thương trung gian; chỉ cộng số lẻ cuối. Tổng có thể đến 99999900000."}],
 strategy:[{title:"Đọc",text:"Đọc N rồi N số, khởi tạo tong=0.",formula:"a=list(map(int,input().split())); tong=0"},{title:"Lặp hai tầng",text:"Với mỗi x, khi còn chẵn thì chia nguyên 2.",formula:"for x in a: while x%2==0: x//=2"},{title:"Cộng và in",text:"Cộng x sau vòng while rồi in tổng sau vòng for.",formula:"tong+=x; print(tong)"}],
 python:"N = int(input())\na = list(map(int, input().split()))\ntong = 0\nfor x in a:\n    while x%2 == 0:\n        x //= 2\n    tong += x\nprint(tong)",
 parse:oddParse,
 trace({N,vals}){oddParse(N+"\n"+vals.join(" "));const v={N},frames=[];const add=(ln,tt,d,i={})=>frames.push(frame(ln,tt,d,v,oddScene(v,i)));add(1,"Đọc N","Có "+N+" số.");v.a=excerpt(vals);add(2,"Đọc dãy","Đọc đúng N số dương.");v.tong=0;v.xet=0;add(3,"Khởi tạo tổng","tong=0.");let last=0;for(let i=0;i<N;i++){v.x=vals[i];const chain=[v.x],show=choose(i+1,N),details=N<=80||i<2||i>=N-2;if(show&&details)add(4,"Xét phần tử "+(i+1),"x="+v.x+".",{i:i+1,chain});while(v.x%2===0){v.x=Math.floor(v.x/2);chain.push(v.x);if(show&&details)add(6,"Chia nguyên 2","x="+v.x+".",{i:i+1,chain})}v.tong+=v.x;v.xet=i+1;if(show){add(7,"Cộng phần tử "+(i+1),(i>last?"Đã cộng "+(i-last)+" phần tử giữa khung; ":"")+"Số lẻ cuối "+v.x+", tổng "+v.tong+".",{i:i+1,chain,done:true});last=i+1}}const output=String(v.tong);v.output=output;add(8,"In tổng",output,{final:true});return{output,frames}},
 quiz:[{prompt:"Số 1 có cần chia không?",answer:"Không",why:"1 là lẻ."},{prompt:"Số 8 sau khi chia đến lẻ?",answer:"1",why:"8→4→2→1."},{prompt:"Ví dụ 1 tổng bao nhiêu?",answer:"4",why:"Cả bốn phần tử đều thu được 1."}],
 mistake:{wrong:"if x%2==0: x//=2",why:"Chỉ chia một lần, số có thể vẫn chẵn.",input:"1\n8",wrongOutput:"4"},
 challenge:{input:"5\n24 7 18 16 10",output:"25",why:"3+7+9+1+5=25."},
 tests:[test("4\n1 2 4 8","4","Ví dụ 1"),test("1\n2","1","Ví dụ 2"),test("1\n1","1","Nhỏ nhất"),test("1\n1000000","15625","Biên lớn"),test("1\n524288","1","19 lần chia"),test("3\n3 5 7","15","Toàn lẻ"),test("5\n24 7 18 16 10","25","Trộn"),test("2\n999999 1000000","1015624","Lẻ lớn và chẵn lớn"),test("3\n6 12 24","9","Cùng số lẻ cuối"),test("2\n10 1","6","Dừng đúng lúc")]
};
const lessons={TT037,SH061,CS111,DS152};if(typeof module!=="undefined"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS||(root.GMDT_LESSONS={}),lessons);
})(typeof window!=="undefined"?window:globalThis);
