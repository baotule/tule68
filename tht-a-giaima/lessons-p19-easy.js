/* GIẢI MÃ ĐỀ THI Bảng A · Trang 19. Hai mô hình SVG gốc, trạng thái từ lời giải. */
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
function twinParse(raw){const r=rows(raw);if(r.length!==1||!/^[a-z]{2,100000}$/.test(r[0]))throw Error("Cần một xâu chữ thường a-z dài 2..100000.");return r[0]}
const maxDay=[0,31,29,31,30,31,30,31,31,30,31,30,31];
function dateParse(raw){const r=rows(raw);if(r.length!==1)throw Error("Cần đúng một dòng.");const [M,D]=nums(r[0],2);valid(M,1,12);valid(D,1,maxDay[M]);return {M,D}}
function zeroParse(raw){const r=rows(raw);if(r.length!==2)throw Error("Cần đúng hai dòng.");const [N]=nums(r[0],1);valid(N,1,50000);const a=nums(r[1],N);a.forEach(x=>valid(x,0,100000));return {N,a}}
const choose=(i,n)=>n<=80||i<=8||i>n-8||i%Math.ceil(n/65)===0;
const excerpt=a=>a.length<=12?a.join(", "):a.slice(0,6).join(", ")+" … "+a.slice(-3).join(", ")+" ("+a.length+" phần tử)";
const stringExcerpt=s=>s.length<=32?s:s.slice(0,15)+" … "+s.slice(-10)+" ("+s.length+" ký tự)";
function twinScene(v,S,info={}){
 let a=shell("CỔNG TRẠI · HAI NỬA XÂU","Độ dài phải chẵn và từng chữ tương ứng phải giống nhau",P.teal);
 a+=chip(24,66,190,"ĐỘ DÀI XÂU",v.n??"—",P.blue)+chip(225,66,190,"ĐỘ DÀI MỖI NỬA",v.nua??"—",P.violet)+chip(426,66,190,"KẾT QUẢ",v.output??"—",P.teal);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 const n=S.length;
 if(v.nua!==undefined){const h=v.nua,miss=info.miss??-1,c=Math.min(h,9),start=h<=9?0:Math.max(0,Math.min(miss<0?0:miss-4,h-c)),dx=Math.min(48,420/Math.max(1,c-1)),x0=365-dx*(c-1)/2;
 a+=t(42,157,"NỬA ĐẦU",11,P.muted)+t(42,211,"NỬA SAU",11,P.muted);
 for(let j=0;j<c;j++){const i=start+j,x=x0+j*dx,diff=miss===i,known=info.compared;
 a+=t(x,144,"#"+(i+1),10,P.muted,"middle")+r(x-21,150,42,31,diff?"#fbe2e6":"#e2edf9",diff?P.red:P.blue,6)+t(x,171,S[i],18,P.blue,"middle");
 if(v.phai!==undefined){a+=r(x-21,203,42,31,diff?"#fbe2e6":"#d9f1e5",diff?P.red:P.teal,6)+t(x,224,S[h+i],18,P.teal,"middle");
 if(known)a+=line(x,182,x,202,diff?P.red:P.teal,1.5,diff?"3 2":"");}
 }
 a+=t(320,258,h>9?"Cửa sổ "+c+"/"+h+" cặp vị trí; so sánh toàn bộ hai nửa.":"Hiện đủ mọi cặp vị trí tương ứng.",11,P.muted,"middle");
 }else{const c=Math.min(n,11),dx=Math.min(48,510/Math.max(1,c-1)),x0=320-dx*(c-1)/2;for(let i=0;i<c;i++){a+=r(x0+i*dx-20,171,40,36,"#e4edf7",P.blue,7)+t(x0+i*dx,196,S[i],18,P.blue,"middle")}a+=t(320,240,n>c?"Hiện "+c+"/"+n+" chữ đầu.":"Xâu gốc đủ "+n+" chữ.",11,P.muted,"middle");}
 return a+bottom(info.final?(n%2?"Độ dài lẻ, không thể ghép hai nửa bằng nhau.":v.output==="YES"?"Hai nửa giống nhau hoàn toàn: YES.":"Khác tại vị trí tương ứng "+(info.miss+1)+": NO."):"Nếu n chẵn, lấy đúng n/2 chữ ở mỗi nửa.",P.teal)
}
const XK077={
 metric:{key:"n",label:"Độ dài xâu"},hook:"Muốn S=T+T thì độ dài phải chẵn, và hai nửa phải giống hệt nhau.",
 concept:[{title:"Hai nửa cùng độ dài",text:"Nếu S được ghép từ hai bản sao của T, độ dài S phải bằng 2×len(T), tức số chẵn. Xâu lẻ chắc chắn NO."},{title:"Cắt xâu đúng giữa",text:"Với n chẵn, nua=n//2. S[:nua] lấy nửa đầu trước vị trí nua, S[nua:] lấy nửa sau từ vị trí nua trở đi."},{title:"So sánh toàn bộ",text:"Dùng == so sánh hai xâu: phải có đúng cùng ký tự ở mọi vị trí, không chỉ số chữ giống hay chữ đầu/cuối giống."}],
 strategy:[{title:"Đọc và đếm",text:"Đọc S, lấy độ dài n bằng len(S).",formula:"S = input(); n = len(S)"},
 {title:"Kiểm tra chẵn/lẻ",text:"Nếu n%2 khác 0, in NO luôn. Nếu chẵn, cắt hai nửa.",formula:"nua = n // 2; trai=S[:nua]; phai=S[nua:]"},
 {title:"So và in",text:"In YES nếu trai == phai; nếu không in NO.",formula:'if trai == phai: print("YES")'}],
 python:'S = input()\nn = len(S)\nif n % 2 != 0:\n    print("NO")\nelse:\n    nua = n // 2\n    trai = S[:nua]\n    phai = S[nua:]\n    if trai == phai:\n        print("YES")\n    else:\n        print("NO")',
 parse:twinParse,
 trace(S){twinParse(S);const n=S.length,v={S:stringExcerpt(S)},frames=[];const add=(ln,title,detail,info={})=>frames.push(frame(ln,title,detail,v,twinScene(v,S,info)));
 add(1,"Đọc xâu",`Đọc đủ ${n} ký tự.`);v.n=n;add(2,"Tính độ dài",`len(S) = ${n}.`);
 if(n%2){v.output="NO";add(4,"Độ dài lẻ",`${n} % 2 = 1, không thể tách thành hai phần cùng độ dài. In NO.`,{final:true});return {output:"NO",frames}}
 const h=n/2;v.nua=h;add(6,"Tính vị trí cắt",`${n} // 2 = ${h}.`);const left=S.slice(0,h),right=S.slice(h);v.trai=stringExcerpt(left);add(7,"Cắt nửa đầu",`Nửa đầu có ${h} ký tự.`);v.phai=stringExcerpt(right);add(8,"Cắt nửa sau",`Nửa sau có ${h} ký tự.`);
 let miss=-1;for(let i=0;i<h;i++)if(left[i]!==right[i]){miss=i;break}
 const output=left===right?"YES":"NO";v.output=output;add(output==="YES"?10:12,"So sánh và in",miss<0?"Hai nửa trùng toàn bộ, in YES.":`Cặp tương ứng ${miss+1}: ${left[miss]} khác ${right[miss]}, in NO.`,{compared:true,miss,final:true});return {output,frames};
 },
 quiz:[{prompt:"Ví dụ 1: abcabc dài bao nhiêu?",answer:"6",why:"Có 6 ký tự."},{prompt:"Nửa đầu dài bao nhiêu?",answer:"3",why:"6//2=3."},{prompt:"abc và abc giống nhau, in gì?",answer:"YES",why:"Hai nửa trùng hoàn toàn."}],
 mistake:{wrong:"if n % 2 == 0:\n    print('YES')",why:"Chẵn chỉ là điều kiện cần, hai nửa có thể khác nhau.",input:"ab",wrongOutput:"YES"},
 challenge:{input:"abcdabce",output:"NO",why:"abcd và abce khác nhau ở chữ cuối."},
 tests:[test("abcabc","YES","Ví dụ 1."),test("ababa","NO","Ví dụ 2."),test("aa","YES","Hai chữ giống."),test("ab","NO","Hai chữ khác."),test("aaa","NO","Lẻ."),test("abab","YES","Lặp ab."),test("aabb","NO","aa khác bb."),test("aaaa","YES","Tất cả giống."),test("abcabd","NO","Khác cuối."),test("xyxyzxyz","NO","Chẵn nhưng khác.")]
};
function dateScene(v,fin=false){
 let a=shell("THƯ VIỆN · PHIẾU MƯỢN THEO QUÝ","Mỗi quý ba tháng · ngày 15 vẫn thuộc nửa đầu tháng",P.violet);
 a+=chip(24,66,190,"THÁNG M",v.M,P.blue)+chip(225,66,190,"NGÀY D",v.D,P.teal)+chip(426,66,190,"QUÝ",v.quy??"—",P.violet);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 for(let q=1;q<=4;q++){const x=40+(q-1)*142,col=q===v.quy?P.teal:P.blue;a+=r(x,138,134,44,q===v.quy?"#d5f1e4":"#e9f1f7",col,7)+t(x+67,151,"QUÝ "+q,10,col,"middle");for(let k=0;k<3;k++){const m=3*(q-1)+k+1,xx=x+8+40*k;a+=r(xx,155,35,22,m===v.M?"#c8e6da":"#fff",m===v.M?P.teal:"#c4dce7",4)+t(xx+17,170,m,12,m===v.M?P.teal:P.blue,"middle",850);}}
 const dmax=maxDay[v.M],w=546/dmax,x0=47,y=197;
 for(let i=1;i<=dmax;i++){const xx=x0+(i-1)*w,col=i<=15?P.blue:P.violet;a+=r(xx,y,w-1,23,i===v.D?"#d3f1e4":i<=15?"#e2ebfa":"#eee3fa",i===v.D?P.teal:"#c4dce7",3)+t(xx+w/2,y+15,i,Math.min(10,w*.64),i===v.D?P.teal:col,"middle",700);}
 a+=t(x0,241,"1–15: ĐẦU THÁNG",11,P.blue)+t(593,241,"16–"+dmax+": CUỐI THÁNG",11,P.violet,"end");
 a+=t(320,259,v.M===2?"Tháng 2: có thể có ngày 29 nếu năm nhuận; đề không cho năm.":"Mỗi ô là một ngày có thể có của tháng đã chọn.",10,P.muted,"middle");
 return a+bottom(fin?"In "+v.output+".":"Ngày được chọn tô xanh; nhóm quý là ba tháng liên tiếp.",P.violet)
}
const TG025={
 metric:{key:"quy",label:"Quý của tháng M"},hook:"Nhóm ba tháng thành một quý, và chia tháng tại mốc ngày 15.",
 concept:[{title:"Bốn quý",text:"Quý 1 gồm tháng 1–3; quý 2 tháng 4–6; quý 3 tháng 7–9; quý 4 tháng 10–12."},{title:"Công thức quý",text:"Trừ 1 để tháng 1 trở thành 0, chia nguyên cho 3 để tìm nhóm 0..3, rồi cộng 1."},{title:"Nửa tháng",text:"Ngày từ 1 đến 15 thuộc DAU THANG. Ngày 16 trở đi thuộc CUOI THANG. Đề cho ngày hợp lệ; không có năm nên 29/2 có thể hợp lệ năm nhuận."}],
 strategy:[{title:"Đọc ngày và tháng",text:"Đọc M và D trên cùng một dòng, theo thứ tự tháng rồi ngày.",formula:"M, D = map(int, input().split())"},
 {title:"Tính quý",text:"Dùng chia nguyên (M−1)//3+1.",formula:"quy = (M - 1) // 3 + 1"},
 {title:"Chọn nhãn và in",text:"D≤15 chọn DAU THANG, còn lại CUOI THANG; in đúng chữ và dấu gạch.",formula:'print("QUY", quy, "-", trangthai)'}],
 python:'M, D = map(int, input().split())\nquy = (M - 1) // 3 + 1\nif D <= 15:\n    trangthai = "DAU THANG"\nelse:\n    trangthai = "CUOI THANG"\nprint("QUY", quy, "-", trangthai)',
 parse:dateParse,
 trace({M,D}){dateParse(M+" "+D);const v={M,D},frames=[];const add=(ln,title,detail,fin=false)=>frames.push(frame(ln,title,detail,v,dateScene(v,fin)));
 add(1,"Đọc ngày tháng",`Tháng ${M}, ngày ${D}.`);v.quy=Math.floor((M-1)/3)+1;add(2,"Tính số quý",`(${M}−1) // 3 + 1 = ${v.quy}.`);
 v.trangthai=D<=15?"DAU THANG":"CUOI THANG";add(D<=15?4:6,"Chọn nửa tháng",`Ngày ${D} ${D<=15?"≤":">"} 15, chọn ${v.trangthai}.`);
 const output="QUY "+v.quy+" - "+v.trangthai;v.output=output;add(7,"In nhãn",`In ${output}.`,true);return {output,frames};
 },
 quiz:[{prompt:"Ví dụ 1: tháng 5 thuộc quý nào?",answer:"2",why:"Tháng 4–6 thuộc quý 2."},{prompt:"Ngày 10 thuộc nửa đầu hay cuối?",answer:"DAU THANG",why:"10≤15."},{prompt:"Nhãn đầy đủ ví dụ 1?",answer:"QUY 2 - DAU THANG",why:"Ghép hai kết quả đúng mẫu."}],
 mistake:{wrong:"if D < 15:",why:"Ngày 15 vẫn thuộc nửa đầu. Dùng < khiến ngày 15 bị xếp sai.",input:"3 15",wrongOutput:"QUY 1 - CUOI THANG"},
 challenge:{input:"12 31",output:"QUY 4 - CUOI THANG",why:"Tháng 12 thuộc quý 4, ngày 31>15."},
 tests:[test("5 10","QUY 2 - DAU THANG","Ví dụ 1."),test("11 20","QUY 4 - CUOI THANG","Ví dụ 2."),test("1 1","QUY 1 - DAU THANG","Đầu năm."),test("3 15","QUY 1 - DAU THANG","Mốc 15."),test("4 16","QUY 2 - CUOI THANG","Mốc 16 và đầu quý 2."),test("6 30","QUY 2 - CUOI THANG","Cuối quý 2."),test("7 1","QUY 3 - DAU THANG","Đầu quý 3."),test("9 30","QUY 3 - CUOI THANG","Cuối quý 3."),test("10 15","QUY 4 - DAU THANG","Đầu quý 4."),test("2 29","QUY 1 - CUOI THANG","Ngày có thể có của tháng 2.")]
};
function zeroScene(v,a,nz,info={}){
 let z=shell("KỆ TRƯNG BÀY · DỒN SỐ 0 VỀ CUỐI","Giữ nguyên thứ tự sản phẩm khác 0 · vị trí lẻ tính từ 1",P.teal);
 z+=chip(24,66,190,"SỐ KHÁC 0",nz.length,P.blue)+chip(225,66,190,"SỐ 0 ĐÃ GẶP",v.zeros??"—",P.violet)+chip(426,66,190,"TỔNG VỊ TRÍ LẺ",v.tong??"—",P.teal);
 z+=r(24,126,592,142,"#fff","#c4dce7",15);
 if(!a.length)return z+bottom("Đọc số lượng và các mã sản phẩm trên kệ.");
 const count=Math.min(7,a.length),start=Math.max(0,Math.min((info.src??0)-3,a.length-count)),dx=Math.min(66,435/Math.max(1,count-1)),x0=365-dx*(count-1)/2;
 z+=t(37,156,"DÃY GỐC",11,P.muted)+t(37,211,info.summing?"DÃY MỚI":"ĐANG GOM",11,P.teal);
 for(let j=0;j<count;j++){const i=start+j,x=x0+j*dx,n=a[i],active=info.src===i,col=active?P.violet:n===0?P.muted:P.blue;
 z+=t(x,143,"#"+(i+1),9,P.muted,"middle")+r(x-30,149,60,30,n===0?"#edf1f5":"#e2edf9",col,5)+t(x,168,n,String(n).length>5?10:12,col,"middle");
 }
 const zeros=v.zeros??0,done=info.summing? v.N:nz.length+zeros,arrN=info.summing?v.N:done;
 const take=Math.min(7,arrN),p0=Math.max(0,Math.min((info.odd??(nz.length-1))-3,arrN-take)),xx0=365-Math.min(66,435/Math.max(1,take-1))*(take-1)/2,dd=Math.min(66,435/Math.max(1,take-1));
 for(let j=0;j<take;j++){const i=p0+j,x=xx0+j*dd,n=i<nz.length?nz[i]:0,active=info.odd===i,odd=info.summing&&i%2===0;
 z+=t(x,197,"#"+(i+1),9,P.muted,"middle")+r(x-30,203,60,30,odd?"#d5f2e5":n===0?"#edf1f5":"#e2edf9",active?P.teal:"#c4dce7",5)+t(x,222,n,String(n).length>5?10:12,odd?P.teal:P.blue,"middle");
 if(active)z+=mark(`M ${x-23} 230 H ${x+23}`,P.teal,2);
 }
 z+=t(320,259,"Cửa sổ tối đa 7/"+v.N+" vị trí · số 0 gom riêng, không đổi thứ tự mã.",10,P.muted,"middle");
 return z+bottom(info.final?"In "+v.output+".":info.summing?"Cộng vị trí "+((info.odd??0)+1)+" khi là vị trí lẻ; các số 0 cuối không góp tổng.":"Chỉ đưa mã khác 0 vào danh sách nz theo thứ tự đọc.",P.teal)
}
const DL119={
 metric:{key:"tong",label:"Tổng các vị trí lẻ mới"},hook:"Gom số khác 0 theo thứ tự gốc, dồn 0 về cuối, rồi chỉ cộng vị trí lẻ trong danh sách mới.",
 concept:[{title:"Giữ thứ tự tương đối",text:"Duyệt từ trái sang phải. Gặp số khác 0 thì thêm vào nz, gặp 0 thì chỉ đếm zeros. Không sắp xếp các mã khác 0."},{title:"Số 0 ở cuối không góp tổng",text:"Mảng mới là nz nối zeros số 0. Vị trí lẻ trong đề (1,3,5…) ứng với chỉ số chẵn 0,2,4… trong Python. Các số 0 cuối dù nằm ở vị trí nào cũng không đổi tổng."},{title:"Ba kết quả",text:"In len(nz), zeros và tổng các nz[0],nz[2],nz[4]… theo thứ tự trên một dòng."}],
 strategy:[{title:"Đọc và lọc",text:"Đọc N và mảng. Tạo nz rỗng, đếm zeros khi gặp 0, nếu không append vào nz.",formula:"if x == 0: zeros += 1; else: nz.append(x)"},
 {title:"Cộng chỉ số chẵn",text:"range(0,len(nz),2) tạo chỉ số 0,2,4…; cộng các giá trị tương ứng.",formula:"for i in range(0,len(nz),2): tong += nz[i]"},
 {title:"In ba số",text:"Số khác 0 là len(nz), số 0 là zeros, tổng là tong.",formula:"print(len(nz), zeros, tong)"}],
 python:"N = int(input())\na = list(map(int, input().split()))\nnz = []\nzeros = 0\nfor x in a:\n    if x == 0:\n        zeros += 1\n    else:\n        nz.append(x)\ntong = 0\nfor i in range(0, len(nz), 2):\n    tong += nz[i]\nprint(len(nz), zeros, tong)",
 parse:zeroParse,
 trace({N,a}){valid(N,1,50000);if(!Array.isArray(a)||a.length!==N)throw Error("Sai N.");a.forEach(x=>valid(x,0,100000));const v={N},nz=[],frames=[];let b=[];const add=(ln,title,detail,info={})=>{if(v.nz!==undefined)v.nz=excerpt(nz);frames.push(frame(ln,title,detail,v,zeroScene(v,b,nz,info)))};
 add(1,"Đọc N",`Có ${N} ô.`);b=a;v.a=excerpt(a);add(2,"Đọc dãy gốc",`Đọc đủ ${N} số.`);v.nz="";add(3,"Tạo danh sách khác 0","nz rỗng.");v.zeros=0;add(4,"Khởi tạo số 0","zeros = 0.");
 let prev=0;for(let i=0;i<N;i++){const x=a[i];v.x=x;v.xet=i+1;if(x===0)v.zeros++;else nz.push(x);if(choose(i+1,N)){const gap=i-prev;add(x===0?7:9,x===0?"Gom số 0":"Giữ mã khác 0",(gap?"Đã xử lý đủ "+gap+" phần tử giữa các khung; ":"")+`Vị trí gốc ${i+1}: ${x}; nz có ${nz.length} số, zeros=${v.zeros}.`,{src:i});prev=i+1}}
 v.tong=0;add(10,"Khởi tạo tổng","Mảng mới gồm nz trước, các số 0 sau.",{summing:true});
 const steps=Math.ceil(nz.length/2);prev=0;for(let i=0;i<nz.length;i+=2){v.i=i;const old=v.tong;v.tong+=nz[i];const done=i/2+1;if(choose(done,steps)){const gap=done-prev-1;add(12,"Cộng vị trí lẻ",(gap?"Đã cộng đủ "+gap+" vị trí lẻ giữa các khung; ":"")+`Vị trí mới ${i+1}: ${old}+${nz[i]}=${v.tong}.`,{summing:true,odd:i});prev=done}}
 const output=[nz.length,v.zeros,v.tong].join(" ");v.output=output;add(13,"In ba kết quả",`In ${output}.`,{summing:true,final:true});return {output,frames};
 },
 quiz:[{prompt:"Ví dụ 1: danh sách nz theo thứ tự là gì?",answer:"5 3 8 2",why:"Bỏ hai số 0, giữ thứ tự."},{prompt:"Có bao nhiêu số 0?",answer:"2",why:"Ở hai vị trí gốc 1 và 3."},{prompt:"Tổng vị trí lẻ mới bằng bao nhiêu?",answer:"13",why:"5+8+0=13."}],
 mistake:{wrong:"tong = sum(a[::2])",why:"Tính trên mảng gốc trước khi dồn 0, sai vị trí mới.",input:"6\n0 5 0 3 8 2",wrongOutput:"4 2 8"},
 challenge:{input:"7\n0 3 0 4 9 0 6",output:"4 3 12",why:"Mảng mới [3,4,9,6,0,0,0], vị trí lẻ có 3+9+0+0=12."},
 tests:[test("6\n0 5 0 3 8 2","4 2 13","Ví dụ 1."),test("5\n4 0 0 7 11","3 2 15","Ví dụ 2."),test("1\n0","0 1 0","Một số 0."),test("1\n100000","1 0 100000","Một mã lớn."),test("4\n0 0 0 0","0 4 0","Toàn số 0."),test("4\n1 2 3 4","4 0 4","Không có 0."),test("4\n0 1 0 2","2 2 1","Các số 0 xen kẽ."),test("5\n3 3 0 3 0","3 2 6","Mã trùng vẫn giữ thứ tự."),test("5\n0 0 5 4 0","2 3 5","Nhiều số 0 đầu cuối."),test("4\n100000 0 100000 100000","3 1 200000","Mã lớn.")]
};
const lessons={XK077,TG025,DL119};if(typeof module!=="undefined"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS||(root.GMDT_LESSONS={}),lessons);
})(typeof window!=="undefined"?window:globalThis);
