/* GIẢI MÃ ĐỀ THI Bảng A · Trang 20. Hai mô hình SVG gốc, trạng thái từ lời giải. */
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
function cycleParse(raw){const r=rows(raw);if(r.length!==1)throw Error("Cần đúng một dòng.");const [N]=nums(r[0],1);valid(N,3,100000);if(N%2===0||N%5===0)throw Error("N không được chia hết cho 2 hoặc 5.");return N}
const latin=c=>/^[0-9]$/.test(c)||(/^[\p{Script=Latin}]$/u.test(c)&&/^\p{L}$/u.test(c));
function railParse(raw){const r=rows(raw);if(r.length!==1)throw Error("Cần đúng một dòng.");const chars=Array.from(r[0]);valid(chars.length,2,100000);if(chars.some(c=>!latin(c)))throw Error("Chỉ chữ cái Latinh và chữ số, không khoảng trắng.");return r[0]}
const choose=(i,n)=>n<=80||i<=8||i>n-8||i%Math.ceil(n/65)===0;
const excerpt=a=>a.length<=26?a.join(""):a.slice(0,12).join("")+" … "+a.slice(-8).join("")+" ("+a.length+" ký tự)";
function divisionScene(v,hist,info={}){
 let a=shell("PHÒNG TOÁN · CHIA DÀI PHÂN SỐ 1/N","Chỉ giữ số dư · khi số dư 1 quay lại thì chu kỳ khép kín",P.teal);
 a+=chip(24,66,190,"MẪU SỐ N",v.N,P.blue)+chip(225,66,190,"SỐ DƯ HIỆN TẠI",v.du??"—",P.violet)+chip(426,66,190,"ĐỘ DÀI ĐANG ĐẾM",v.do_dai??"—",P.teal);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 if(!hist.length)return a+bottom("Bắt đầu phép chia 1 cho "+v.N+", số dư trước bước đầu là 1.");
 const q=hist.at(-1);a+=t(40,147,"BƯỚC "+q.k,11,P.muted)+t(40,169,q.old+" × 10",19,P.blue)+t(40,190,"Chữ số thương: "+q.d,12,P.teal)+t(40,214,"Dư mới: "+q.rem,14,P.violet);
 a+=t(262,147,"CÁC CHỮ SỐ THẬP PHÂN GẦN NHẤT",11,P.muted);
 const dx=38,x0=282;for(const [i,z]of hist.entries()){const x=x0+i*dx,col=i===hist.length-1?P.teal:P.blue;
 a+=r(x-17,158,34,37,i===hist.length-1?"#d5f1e5":"#e0ebfa",col,5)+t(x,183,z.d,19,col,"middle",850)+t(x,207,"#"+z.k,9,P.muted,"middle");}
 a+=t(262,235,q.k>hist.length?"Cửa sổ "+hist.length+"/"+q.k+" chữ số đã sinh.":"Hiện toàn bộ "+q.k+" chữ số đã sinh.",11,P.muted);
 if(q.rem===1)a+=mark("M 262 245 H 581",P.teal,2);
 a+=t(320,261,"Dư mới = (dư cũ × 10) % N",11,P.muted,"middle");
 return a+bottom(info.final?"Số dư quay lại 1 đầu tiên sau "+v.do_dai+" bước.":q.rem===1?"Số dư trở lại 1, chu kỳ đã khép kín.":"Lặp số dư, không tạo số 10 mũ lớn.",P.teal)
}
const CK070={
 metric:{key:"do_dai",label:"Số bước chia đã đếm"},hook:"Chia dài từng chữ số, giữ lại số dư. Khi số dư ban đầu 1 quay lại, độ dài chu kỳ đã tìm được.",
 concept:[{title:"Chia dài từ số dư",text:"Với N≥3, 1/N bắt đầu bằng 0 phẩy. Dư ban đầu là 1. Mỗi bước nhân dư với 10, lấy chữ số thương bằng chia nguyên, và dư mới bằng %N."},{title:"Không cần tính 10 mũ lớn",text:"Dư sau k bước bằng 10^k chia N lấy dư. Chỉ cần lưu dư hiện tại trong 0..N−1 rồi nhân 10, tiếp tục lấy dư."},{title:"Vì sao quay trở lại 1?",text:"N không chia hết 2 hoặc 5 nên 10 và N không có ước chung lớn hơn 1. Nhân 10 rồi lấy dư không làm hai dư khác nhau nhập thành một. Có hữu hạn số dư; dãy bắt đầu từ 1 nên cuối cùng quay lại 1. Lần đầu quay lại là chu kỳ ngắn nhất."}],
 strategy:[{title:"Đọc và khởi tạo",text:"Đọc N, thực hiện bước chia đầu bằng 10%N, đặt do_dai=1.",formula:"du = 10 % N; do_dai = 1"},
 {title:"Lặp số dư",text:"Khi du chưa bằng 1, nhân với 10 rồi lấy dư theo N.",formula:"du = (du * 10) % N; do_dai += 1"},
 {title:"Dừng và in",text:"Khi du==1, in số bước. Kết quả là độ dài chu kỳ, không cần in các chữ số thập phân.",formula:"print(do_dai)"}],
 python:"N = int(input())\ndu = 10 % N\ndo_dai = 1\nwhile du != 1:\n    du = (du * 10) % N\n    do_dai += 1\nprint(do_dai)",
 parse:cycleParse,
 trace(N){cycleParse(String(N));const v={N},frames=[],hist=[];const add=(ln,title,detail,info={})=>frames.push(frame(ln,title,detail,v,divisionScene(v,hist,info)));
 add(1,"Đọc mẫu số",`N = ${N}, không chia hết 2 hoặc 5.`);
 v.du=10%N;hist.push({k:1,old:1,d:Math.floor(10/N),rem:v.du});add(2,"Bước chia đầu",`10 % ${N} = ${v.du}.`);v.do_dai=1;add(3,"Đếm bước đầu","Đã sinh một chữ số thập phân, kể cả số 0.");
 let prev=1;while(v.du!==1){const old=v.du,k=v.do_dai+1,prod=old*10;v.du=prod%N;hist.push({k,old,d:Math.floor(prod/N),rem:v.du});if(hist.length>8)hist.shift();const show=N<=80||k<=8||k%Math.ceil(N/65)===0||v.du===1;
 if(show&&N<=80)add(5,"Tạo số dư mới",`${old} × 10 % ${N} = ${v.du}.`);
 v.do_dai=k;if(show){const gap=k-prev-1;add(6,"Đếm bước "+k,(gap?"Đã thực hiện đủ "+gap+" bước chia giữa các khung; ":"")+`Dư mới ${v.du}; độ dài hiện tại ${k}.`);prev=k}
 }
 const output=String(v.do_dai);v.output=output;add(7,"In độ dài chu kỳ",`Dư đã quay lại 1; in ${output}.`,{final:true});return {output,frames};
 },
 quiz:[{prompt:"Ví dụ 1: 10 chia 7 lấy dư bằng bao nhiêu?",answer:"3",why:"10 = 1×7+3."},{prompt:"Bước thứ hai: 3×10 chia 7 lấy dư?",answer:"2",why:"30=4×7+2."},{prompt:"Dư 1 quay lại sau mấy bước?",answer:"6",why:"Chuỗi dư 3,2,6,4,5,1."}],
 mistake:{wrong:"do_dai = 0",why:"Đã thực hiện phép chia đầu du=10%N, nên phải đếm là 1. Đặt 0 thiếu một bước.",input:"7",wrongOutput:"5"},
 challenge:{input:"13",output:"6",why:"Dư lần lượt 10,9,12,3,4,1, chu kỳ 6 chữ số."},
 tests:[test("7","6","Ví dụ 1."),test("11","2","Ví dụ 2."),test("3","1","Một bước."),test("9","1","Một bước."),test("13","6","Mẫu 13."),test("21","6","Mẫu hợp số."),test("27","3","Mẫu 27."),test("37","3","Mẫu 37."),test("101","4","Chu kỳ có số 0 đầu."),test("99999","5","Sát biên, 10^5 chia dư 1.")]
};
function railScene(v,S,up,down,info={}){
 let a=shell("MẬT THƯ · ĐƯỜNG RAY HAI HÀNG","Chỉ số Python chẵn lên hàng trên, chỉ số lẻ xuống hàng dưới",P.violet);
 a+=chip(24,66,190,"KÝ TỰ ĐÃ XÉT",v.xet??0,P.blue)+chip(225,66,190,"HÀNG TRÊN",up.length,P.teal)+chip(426,66,190,"HÀNG DƯỚI",down.length,P.violet);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 const n=S.length,count=Math.min(10,n),start=Math.max(0,Math.min((info.i??0)-5,n-count)),dx=Math.min(47,440/Math.max(1,count-1)),x0=365-dx*(count-1)/2;
 a+=t(40,169,"TRÊN",11,P.teal)+t(40,222,"DƯỚI",11,P.violet);
 const coords=Array.from({length:count},(_,j)=>[x0+j*dx,((start+j)%2===0?150:202)+16]);
 if(coords.length>1){let d=coords.map(([x,y],i)=>(i?"L ":"M ")+x+" "+y).join(" ");a+=`<path d="${d}" fill="none" stroke="#8ca6b8" stroke-width="1.5" stroke-dasharray="3 2" opacity=".7" pointer-events="none"/>`;}
 for(let j=0;j<count;j++){const i=start+j,x=x0+j*dx,y=i%2===0?150:202,col=i%2===0?P.teal:P.violet,active=i===info.i,done=i<(v.xet??0);a+=t(x,y-4,"#"+i,9,P.muted,"middle")+r(x-19,y,38,32,done?(i%2?"#ede1fa":"#d5f1e5"):"#eef3f6",active?P.amber:col,6)+t(x,y+21,S[i],17,col,"middle",850);
 if(active)a+=mark(`M ${x-14} ${y+29} H ${x+14}`,P.amber,2);}

 a+=t(320,258,"Cửa sổ "+count+"/"+n+" ký tự · chỉ số gốc tính từ 0.",11,P.muted,"middle");
 return a+bottom(info.final?"Nối "+up.length+" ký tự hàng trên rồi "+down.length+" ký tự hàng dưới.":info.i!==undefined?"Ký tự chỉ số "+info.i+" → hàng "+(info.i%2?"dưới":"trên")+".":"Mỗi hàng giữ nguyên thứ tự các ký tự nhận được.",P.violet)
}
const XK085={
 metric:{key:"xet",label:"Số ký tự đã phân hàng"},hook:"Đi trên đường ray hai hàng: gom chỉ số chẵn trước, rồi nối chỉ số lẻ.",
 concept:[{title:"Chỉ số Python từ 0",text:"Ký tự đầu có chỉ số 0, tiếp theo 1,2,3… Chỉ số chẵn 0,2,4… vào hàng trên; chỉ số lẻ 1,3,5… vào hàng dưới."},{title:"Giữ thứ tự từng hàng",text:"Duyệt từ trái sang phải, thêm ký tự vào đúng danh sách. Không đảo thứ tự trong mỗi hàng. Xâu lẻ có hàng trên nhiều hơn hàng dưới một ký tự."},{title:"Nối để mã hóa",text:"Dùng ''.join để ghép các ký tự trong từng danh sách thành xâu, rồi cộng xâu hàng trên với xâu hàng dưới. Không chèn dấu cách."}],
 strategy:[{title:"Đọc và tạo hai hàng",text:"Đọc S rồi đặt hai danh sách rỗng.",formula:"hang_tren = []; hang_duoi = []"},
 {title:"Phân chỉ số",text:"Duyệt i từ 0 đến len(S)−1; kiểm tra i%2.",formula:"if i % 2 == 0: hang_tren.append(S[i]); else: hang_duoi.append(S[i])"},
 {title:"Nối và in",text:"Ghép riêng mỗi hàng rồi nối theo thứ tự trên, dưới.",formula:'kq = "".join(hang_tren) + "".join(hang_duoi); print(kq)'}],
 python:'S = input()\nhang_tren = []\nhang_duoi = []\nfor i in range(len(S)):\n    if i % 2 == 0:\n        hang_tren.append(S[i])\n    else:\n        hang_duoi.append(S[i])\nkq = "".join(hang_tren) + "".join(hang_duoi)\nprint(kq)',
 parse:railParse,
 trace(S){railParse(S);const chars=Array.from(S),n=chars.length,v={S:excerpt(chars)},up=[],down=[],frames=[];const add=(ln,title,detail,info={})=>{if(v.hang_tren!==undefined)v.hang_tren=excerpt(up);if(v.hang_duoi!==undefined)v.hang_duoi=excerpt(down);frames.push(frame(ln,title,detail,v,railScene(v,chars,up,down,info)))};
 add(1,"Đọc xâu",`Đọc đủ ${n} ký tự.`);v.hang_tren="";add(2,"Tạo hàng trên","Danh sách hàng trên rỗng.");v.hang_duoi="";v.xet=0;add(3,"Tạo hàng dưới","Danh sách hàng dưới rỗng.");
 let prev=0;for(let i=0;i<n;i++){v.i=i;const c=chars[i];if(i%2===0)up.push(c);else down.push(c);v.xet=i+1;if(choose(i+1,n)){const gap=i-prev;add(i%2===0?6:8,"Đưa ký tự vào ray",(gap?"Đã phân đủ "+gap+" ký tự giữa các khung; ":"")+`S[${i}] = ${c}, chỉ số ${i%2?"lẻ":"chẵn"} → hàng ${i%2?"dưới":"trên"}.`,{i});prev=i+1}}
 const output=up.join("")+down.join("");v.kq=excerpt([...up,...down]);add(9,"Nối hai hàng",`Nối ${up.length} ký tự hàng trên với ${down.length} ký tự hàng dưới.`);
 v.output=output;add(10,"In xâu mã hóa",`In xâu đủ ${n} ký tự, không chèn dấu cách.`,{final:true});return {output,frames};
 },
 quiz:[{prompt:"Ví dụ 1: hàng trên DNN lấy các chỉ số nào?",answer:"0 2 4",why:"Đây là các chỉ số chẵn."},{prompt:"Hàng dưới trong DANANG là gì?",answer:"AAG",why:"Các chỉ số 1,3,5."},{prompt:"Bản mã hoàn chỉnh?",answer:"DNNAAG",why:"Nối DNN rồi AAG."}],
 mistake:{wrong:'kq = "".join(hang_duoi) + "".join(hang_tren)',why:"Nối hàng dưới trước sai thứ tự đề yêu cầu.",input:"DANANG",wrongOutput:"AAGDNN"},
 challenge:{input:"AB123",output:"A13B2",why:"Chỉ số 0,2,4 cho A13; 1,3 cho B2."},
 tests:[test("DANANG","DNNAAG","Ví dụ 1."),test("PYTHON26","PTO2YHN6","Ví dụ 2."),test("AB","AB","Hai ký tự."),test("ABC","ACB","Xâu lẻ."),test("12345","13524","Toàn chữ số."),test("aBcD","acBD","Giữ nguyên hoa thường."),test("AAAA","AAAA","Ký tự trùng."),test("A1B2C3","ABC123","Chữ và số xen kẽ."),test("AB123","A13B2","Xâu lẻ gồm chữ và số."),test("ĐàNẵng","ĐNnàẵg","Ký tự Latinh Unicode.")]
};
const lessons={CK070,XK085};if(typeof module!=="undefined"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS||(root.GMDT_LESSONS={}),lessons);
})(typeof window!=="undefined"?window:globalThis);
