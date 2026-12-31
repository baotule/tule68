/* GIẢI MÃ ĐỀ THI Bảng A · Trang 10. Hai mô hình SVG gốc, trạng thái từ lời giải. */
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
function vowelParse(raw){const r=rows(raw);if(r.length!==2||!/^[a-z]{1,100000}$/.test(r[0]))throw Error("Cần xâu chữ thường và dòng K.");const [K]=nums(r[1],1);valid(K,1,r[0].length);return {S:r[0],K}}
function diagParse(raw){const r=rows(raw),[N]=nums(r[0],1);valid(N,1,100);if(r.length!==N+1)throw Error("Cần đúng N dòng bảng.");const a=r.slice(1).map(s=>nums(s,N));for(const line of a)line.forEach(x=>valid(x,0,100000));return {N,a}}
const choose=(i,n)=>n<=80||i<=8||i>n-8||i%Math.ceil(n/65)===0;
const isVowel=c=>"aeiou".includes(c);
function vowelScene(v,S,info={}){
 let a=shell("CÂU LẠC BỘ TIẾNG ANH · ĐOẠN NGUYÊN ÂM","Đếm đoạn dài đúng K; các đoạn được phép chồng lên nhau",P.teal);
 a+=chip(24,66,190,"ĐỘ DÀI K",v.K??"—",P.blue)+chip(225,66,190,"CHUỖI ÂM LIÊN TIẾP",v.lien??"—",P.violet)+chip(426,66,190,"SỐ ĐOẠN ĐÃ ĐẾM",v.dem??"—",P.teal);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 const i=info.i??-1,N=S.length,size=Math.min(N,9),start=Math.max(0,Math.min(i-5,N-size)),x0=320-(size-1)*60/2,y=164;
 const match=!!info.counted,lo=match?i-v.K+1:-1;
 for(let j=0;j<size;j++){const p=start+j,x=x0+j*60,c=S[p],vowel=isVowel(c),inside=match&&p>=lo&&p<=i,active=p===i,theme=active?P.violet:inside||vowel?P.teal:P.blue;
 a+=r(x-25,y,50,45,inside?"#ccefe6":vowel?"#e5f5f0":"#e9edf6",active?P.violet:inside?P.teal:"#c4dce7",8)+t(x,y+28,c,22,theme,"middle",850)+t(x,y+62,"#"+(p+1),10,P.muted,"middle");
 if(active)a+=mark(`M ${x-18} ${y-5} H ${x+18}`,P.violet,2);
 }
 a+=t(320,150,match?"ĐOẠN ĐÃ TÍNH: VỊ TRÍ "+(lo+1)+"–"+(i+1):i<0?"NGUYÊN ÂM: a, e, i, o, u":isVowel(S[i])?"ĐANG XÉT NGUYÊN ÂM":"GẶP PHỤ ÂM · NGẮT CHUỖI",12,match?P.teal:P.muted,"middle");
 a+=t(320,251,"Cửa sổ "+size+"/"+N+" ký tự"+(match&&lo<start?" · đầu đoạn nằm ngoài cửa sổ":""),11,P.muted,"middle");
 return a+bottom(info.final?"Có "+v.dem+" đoạn dài đúng "+v.K+" nguyên âm.":match?"Vừa đếm thêm một đoạn dài đúng "+v.K+" kết thúc tại vị trí "+(i+1)+".":"Các ô xanh là nguyên âm; số dưới ô là vị trí thật.",P.teal)
}
const XK021={
 metric:{key:"dem",label:"Số đoạn hợp lệ đã đếm"},hook:"Một chuỗi nguyên âm dài có thể chứa nhiều đoạn dài đúng K chồng lên nhau.",
 concept:[{title:"Nguyên âm liên tiếp",text:"Chỉ a, e, i, o, u là nguyên âm. Biến lien ghi số nguyên âm liền nhau tính đến ký tự hiện tại. Gặp phụ âm thì đặt lien về 0."},{title:"Đếm đoạn kết thúc tại vị trí hiện tại",text:"Nếu lien ≥ K thì đúng K ký tự cuối đều là nguyên âm. Có đúng một đoạn dài K kết thúc ở vị trí ấy; nếu lien < K thì chưa có đoạn."},{title:"Đoạn chồng lấn vẫn tính",text:"Với aoiu và K=2, ba đoạn ao, oi, iu bắt đầu khác vị trí nên tính cả ba. Dùng mỗi ký tự kết thúc một lần, không bỏ sót hay đếm trùng."}],
 strategy:[{title:"Đọc xâu và K",text:"Hai dòng riêng; chuẩn bị chuỗi năm nguyên âm và hai biến đếm.",formula:'S = input(); K = int(input()); lien = 0; dem = 0'},{title:"Duyệt từng ký tự",text:"Nếu ký tự nằm trong aeiou thì tăng lien. Khi đủ ít nhất K nguyên âm liền nhau, tăng dem đúng một lần.",formula:'if c in "aeiou": lien += 1; if lien >= K: dem += 1'},{title:"Gặp phụ âm và in",text:"Nếu không là nguyên âm thì ngắt chuỗi (lien=0). Duyệt hết S, in dem.",formula:"else: lien = 0; print(dem)"}],
 python:'S = input()\nK = int(input())\nlien = 0\ndem = 0\nfor c in S:\n    if c in "aeiou":\n        lien += 1\n        if lien >= K:\n            dem += 1\n    else:\n        lien = 0\nprint(dem)',
 parse:vowelParse,
 trace({S,K}){vowelParse(S+"\n"+K);const n=S.length,frames=[],v={S:n<=28?S:S.slice(0,14)+" … "+S.slice(-8)+" ("+n+" ký tự)"};const add=(ln,title,detail,info={})=>frames.push(frame(ln,title,detail,v,vowelScene(v,S,info)));
 add(1,"Đọc xâu ký tự",`Xâu có ${n} ký tự.`);v.K=K;add(2,"Đọc độ dài đoạn",`K = ${K}.`);v.lien=0;add(3,"Khởi tạo chuỗi âm","lien = 0.");v.dem=0;add(4,"Khởi tạo số đoạn","dem = 0.");let prev=0;
 for(let i=0;i<n;i++){const c=S[i],before=v.lien,show=choose(i+1,n);v.c=c;v.vitri=i+1;let counted=false,ln;
 if(isVowel(c)){v.lien++;ln=7;if(show&&n<=80)add(7,"Gặp nguyên âm",`Ký tự ${i+1} là ${c}; lien tăng từ ${before} lên ${v.lien}.`,{i});if(v.lien>=K){v.dem++;ln=9;counted=true;}}
 else{v.lien=0;ln=11;}
 if(show&&(ln!==7||n>80)){const gap=i-prev;add(ln,counted?"Đếm thêm đoạn":ln===11?"Gặp phụ âm: ngắt chuỗi":"Gặp nguyên âm",(gap?"Đã duyệt đủ "+gap+" ký tự giữa hai khung; ":"")+(counted?`Đoạn từ vị trí ${i-K+2} đến ${i+1} có đúng ${K} nguyên âm; dem = ${v.dem}.`:ln===11?`Ký tự ${c} không phải nguyên âm, lien về 0.`:`lien = ${v.lien} < ${K}, chưa có đoạn mới.`),{i,counted});}if(show)prev=i+1;
 }
 const output=String(v.dem);v.output=output;add(12,"In số đoạn",`In ${output}.`,{i:n-1,final:true});return {output,frames};
 },
 quiz:[{prompt:"Ví dụ 1: cụm aoiu dài bao nhiêu?",answer:"4",why:"Bốn nguyên âm liền nhau."},{prompt:"Trong aoiu có mấy đoạn độ dài 2 toàn nguyên âm?",answer:"3",why:"ao, oi, iu là 3 đoạn chồng lên nhau."},{prompt:"Ví dụ 1 có tổng cộng bao nhiêu đoạn?",answer:"4",why:"3 đoạn từ aoiu, 1 đoạn từ au."}],
 mistake:{wrong:"if lien == K:\n    dem += 1",why:"Chỉ đếm khi bằng K sẽ bỏ các đoạn sau trong một cụm dài hơn K, chẳng hạn bỏ oi và iu trong aoiu.",input:"baoiunau\n2",wrongOutput:"2"},
 challenge:{input:"aeiobuaei\n3",output:"4",why:"Hai cụm a,e,i,o và u,a,e,i đều dài 4; mỗi cụm có 2 đoạn độ dài 3."},
 tests:[test("baoiunau\n2","4","Ví dụ 1."),test("mienguaoi\n3","2","Ví dụ 2."),test("a\n1","1","Một nguyên âm."),test("b\n1","0","Một phụ âm."),test("aaaa\n2","3","Các đoạn chồng lên nhau."),test("aeiou\n5","1","Độ dài K bằng xâu."),test("ab\n2","0","Có phụ âm."),test("aeioub\n1","5","Mỗi nguyên âm một đoạn."),test("abaeio\n3","2","Ngắt bởi b."),test("rhythm\n1","0","Không có nguyên âm đã định nghĩa.")]
};
function diagScene(v,a,info={}){
 const N=v.N,i=info.i,shown=i===undefined?-1:i,main=i===undefined?null:a[i][i],anti=i===undefined?null:a[i][N-1-i];
 let out=shell("BẢNG SỐ VUÔNG · HAI ĐƯỜNG CHÉO","Chính ↘, phụ ↙; ô giữa lẻ thuộc cả hai đường chéo",P.violet);
 out+=chip(24,66,190,"TỔNG CHÉO CHÍNH",v.chinh??"—",P.blue)+chip(225,66,190,"TỔNG CHÉO PHỤ",v.phu??"—",P.teal)+chip(426,66,190,"HÀNG ĐÃ XÉT",info.done??0,P.violet);
 out+=r(24,126,592,142,"#fff","#c4dce7",15);
 const sz=112,gx=105,gy=139,d=sz/N;
 out+=r(gx,gy,sz,sz,"#edf3f8","#a8becd",2);
 if(N<=4){for(let rr=0;rr<N;rr++)for(let cc=0;cc<N;cc++){const isM=rr===cc,isA=cc===N-1-rr,read=rr<=shown,active=rr===i&&(isM||isA),fill=isM&&isA?"#ede1fa":isM?"#dce7fc":isA?"#d3f0e4":"#edf3f8";
 out+=r(gx+cc*d,gy+rr*d,d,d,fill,active?P.red:"#a8becd",0);
 if(read)out+=t(gx+(cc+.5)*d,gy+(rr+.64)*d,a[rr][cc],Math.min(11,String(a[rr][cc]).length>4?6:d/2.4),P.ink,"middle",700);
 }}
 else{
 // Whole matrix is represented geometrically; only actual diagonal cells and selected row.
 out+=line(gx+d/2,gy+d/2,gx+sz-d/2,gy+sz-d/2,P.blue,2)+line(gx+sz-d/2,gy+d/2,gx+d/2,gy+sz-d/2,P.teal,2);
 if(i!==undefined){const yy=gy+(i+.5)*d;out+=line(gx,yy,gx+sz,yy,"#9e6315",1,"3 2")+r(gx+i*d,gy+i*d,d,d,"#dbe8fe",P.blue,0)+r(gx+(N-1-i)*d,gy+i*d,d,d,"#d3f0e4",P.teal,0);
 out+=' <circle cx="'+(gx+(i+.5)*d)+'" cy="'+yy+'" r="3" fill="'+P.blue+'"/><circle cx="'+(gx+(N-i-.5)*d)+'" cy="'+yy+'" r="3" fill="'+P.teal+'"/>';}
 }
 out+=t(gx+sz/2,262,N+"×"+N+(N>4?" · sơ đồ tỷ lệ":" · bảng thật"),10,P.muted,"middle");
 if(i!==undefined){out+=t(253,147,"HÀNG HIỆN TẠI (CHỈ SỐ 0)",11,P.muted)+t(253,165,"i = "+i,15,P.violet);
 out+=r(253,176,166,59,"#e2ebfb",P.blue,8)+t(264,194,"CHÍNH ("+i+", "+i+")",11,P.blue)+t(264,219,main,21,P.blue);
 out+=r(431,176,166,59,"#ddf3e8",P.teal,8)+t(442,194,"PHỤ ("+i+", "+(N-1-i)+")",11,P.teal)+t(442,219,anti,21,P.teal);
 out+=t(425,253,i===N-1-i?"Cùng một ô, cộng riêng vào cả hai tổng.":"Hai ô khác nhau, cộng riêng từng đường.",11,P.muted,"middle");}
 else out+=t(425,198,"Đọc từng hàng và cộng đúng hai ô.",13,P.ink,"middle");
 return out+bottom(info.final?"Hai dòng kết quả: "+v.chinh+" và "+v.phu+".":i!==undefined?"Hàng "+(i+1)+"/"+N+" · chỉ số Python bắt đầu từ 0.":"Mỗi đường chéo có đúng "+N+" ô, kể cả khi giao nhau.",P.violet)
}
const LH027={
 metric:{key:"chinh",label:"Tổng chéo chính đã cộng"},hook:"Hai đường chéo cùng đi qua ô giữa nếu N lẻ, nhưng phải cộng vào hai tổng riêng biệt.",
 concept:[{title:"Chéo chính",text:"Trong hàng có chỉ số i, ô chéo chính có cột cũng bằng i. Từ góc trên trái tới dưới phải."},{title:"Chéo phụ",text:"Trong hàng i, ô chéo phụ có cột N−1−i. Từ góc trên phải tới dưới trái. Hàng đầu lấy cột N−1, hàng cuối lấy cột 0."},{title:"Hai tổng tách riêng",text:"Nếu N lẻ, ở hàng giữa hai cột bằng nhau, đây là cùng một ô. Mỗi đường chéo vẫn cần số đó trong tổng riêng, không trừ bớt."}],
 strategy:[{title:"Đọc N và khởi tạo",text:"Đọc kích thước N rồi đặt hai tổng chinh và phu bằng 0.",formula:"N = int(input()); chinh = 0; phu = 0"},{title:"Duyệt từng hàng",text:"Mỗi lượt i từ 0 đến N−1 đọc đúng một dòng, cộng ô cột i và cột N−1−i vào hai tổng.",formula:"chinh += hang[i]; phu += hang[N - 1 - i]"},{title:"In theo dòng",text:"Dòng đầu là tổng chéo chính, dòng thứ hai tổng chéo phụ. Dùng hai print.",formula:"print(chinh); print(phu)"}],
 python:"N = int(input())\nchinh = 0\nphu = 0\nfor i in range(N):\n    hang = list(map(int, input().split()))\n    chinh += hang[i]\n    phu += hang[N - 1 - i]\nprint(chinh)\nprint(phu)",
 parse:diagParse,
 trace({N,a}){valid(N,1,100);if(!Array.isArray(a)||a.length!==N||a.some(r=>!Array.isArray(r)||r.length!==N))throw Error("Sai kích thước.");for(const r of a)r.forEach(x=>valid(x,0,100000));const v={N},frames=[];const add=(ln,title,detail,info={})=>frames.push(frame(ln,title,detail,v,diagScene(v,a,info)));
 add(1,"Đọc kích thước",`Bảng ${N}×${N}.`);v.chinh=0;add(2,"Đặt tổng chính","chinh = 0.");v.phu=0;add(3,"Đặt tổng phụ","phu = 0.");
 for(let i=0;i<N;i++){const row=a[i];v.i=i;v.hang=N<=12?row.join(", "):row.slice(0,5).join(", ")+" … "+row.slice(-3).join(", ")+" ("+N+" ô)";v.cotChinh=i;v.cotPhu=N-1-i;
 add(5,"Đọc hàng "+(i+1),`Hàng chỉ số ${i}, đang xét hai cột ${i} và ${N-1-i}.`,{i,done:i});
 const before=v.chinh;v.chinh+=row[i];add(6,"Cộng chéo chính",`${before} + ${row[i]} = ${v.chinh}.`,{i,done:i});
 const old=v.phu;v.phu+=row[N-1-i];add(7,"Cộng chéo phụ",`${old} + ${row[N-1-i]} = ${v.phu}.`+(i===N-1-i?" Ô giữa đã được cộng vào cả hai tổng riêng.":""),{i,done:i+1});
 }
 v.dong1=String(v.chinh);add(8,"In tổng chéo chính",`Dòng 1: ${v.dong1}.`,{i:N-1,done:N});
 const output=v.dong1+"\n"+v.phu;v.output=output;add(9,"In tổng chéo phụ",`Dòng 2: ${v.phu}.`,{i:N-1,done:N,final:true});return {output,frames};
 },
 quiz:[{prompt:"Ví dụ 1: ba số của đường chéo chính?",answer:"2 4 9",why:"Ô (0,0), (1,1), (2,2)."}, {prompt:"Ví dụ 1: tổng chéo phụ là bao nhiêu?",answer:"18",why:"8 + 4 + 6 = 18."},{prompt:"Ô giữa số 4 có được tính vào cả hai tổng không?",answer:"Có",why:"Hai tổng riêng, đều đi qua ô (1,1)."}],
 mistake:{wrong:"if i != N - 1 - i:\n    phu += hang[N - 1 - i]",why:"Bỏ ô giữa khỏi tổng chéo phụ làm tổng phụ thiếu, trong ví dụ 1 thiếu 4.",input:"3\n2 5 8\n1 4 7\n6 3 9",wrongOutput:"15\n14"},
 challenge:{input:"3\n1 2 3\n4 9 6\n7 8 2",output:"12\n19",why:"Chéo chính 1+9+2=12, chéo phụ 3+9+7=19."},
 tests:[test("3\n2 5 8\n1 4 7\n6 3 9","15\n18","Ví dụ 1."),test("2\n10 3\n5 12","22\n8","Ví dụ 2."),test("1\n0","0\n0","Một ô 0."),test("1\n100000","100000\n100000","Một ô tính cả hai tổng."),test("2\n0 0\n0 0","0\n0","Tất cả 0."),test("2\n1 2\n3 4","5\n5","Hai đường có cùng tổng."),test("3\n0 0 0\n0 7 0\n0 0 0","7\n7","Chỉ ô giữa khác 0."),test("3\n1 0 5\n0 0 0\n4 0 2","3\n9","Hai đường khác tổng."),test("4\n1 2 3 4\n5 6 7 8\n9 10 11 12\n13 14 15 16","34\n34","Bảng chẵn."),test("2\n100000 0\n0 100000","200000\n0","Giá trị lớn nhất từng ô.")]
};
const lessons={XK021,LH027};if(typeof module!=="undefined"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS||(root.GMDT_LESSONS={}),lessons);
})(typeof window!=="undefined"?window:globalThis);
