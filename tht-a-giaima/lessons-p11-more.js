/* GIẢI MÃ ĐỀ THI Bảng A · Trang 11. Hai mô hình SVG gốc, trạng thái từ lời giải. */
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
function flipParse(raw){const r=rows(raw);if(r.length!==3)throw Error("Cần đúng ba dòng.");const [N]=nums(r[0],1);valid(N,1,1000);const a=nums(r[1],N),[L,R,K]=nums(r[2],3);a.forEach(x=>valid(x,1,1000));valid(L,1,N);valid(R,L,N);valid(K,1,N);return {N,a,L,R,K}}
function boxesParse(raw){const r=rows(raw);if(r.length!==1)throw Error("Cần đúng một dòng.");const [N,K,M]=nums(r[0],3);[N,K,M].forEach(x=>valid(x,1,100000));return {N,K,M}}
const excerpt=a=>a.length<=12?a.join(", "):a.slice(0,6).join(", ")+" … "+a.slice(-3).join(", ")+" ("+a.length+" phần tử)";
function flipScene(v,a,b,after=false,final=false){
 let out=shell("DÃY SỐ · LẬT ĐOẠN TRONG VƯỜN HOA","Đảo đoạn L..R gồm cả hai đầu; ngoài đoạn giữ nguyên",P.teal);
 out+=chip(24,66,190,"ĐOẠN CẦN LẬT",v.L===undefined?"—":v.L+"–"+v.R,P.blue)+chip(225,66,190,"VỊ TRÍ HỎI",v.K??"—",P.violet)+chip(426,66,190,"PHẦN TỬ TẠI K",v.dap??"—",P.teal);
 out+=r(24,126,592,142,"#fff","#c4dce7",15);
 if(!a.length)return out+bottom("Đọc N, sau đó đọc dãy và vị trí L R K.");
 const N=a.length,source=v.K===undefined?null:(v.K>=v.L&&v.K<=v.R?v.L+v.R-v.K:v.K);
 let show;
 if(N<=8)show=Array.from({length:N},(_,i)=>i+1);
 else if(v.K===undefined)show=[1,2,3,4,N-3,N-2,N-1,N];
 else {const chosen=new Set([1,N,v.L,v.R,v.K,source]);for(const i of [v.K-1,v.K+1,source-1,source+1]){if(chosen.size>=8)break;if(i>=1&&i<=N)chosen.add(i)}show=[...chosen].sort((x,y)=>x-y)}
 const dx=Math.min(63,438/Math.max(1,show.length-1)),x0=365-dx*(show.length-1)/2,w=Math.min(52,dx-5);
 out+=t(39,160,"GỐC",11,P.muted)+t(39,215,after?"ĐÃ LẬT":"HIỆN TẠI",11,P.teal);
 for(const [j,i] of show.entries()){const x=x0+j*dx,selected=v.K===i,inRange=v.L!==undefined&&i>=v.L&&i<=v.R,src=source===i;
 out+=t(x,144,"#"+i,10,P.muted,"middle");
 out+=r(x-w/2,150,w,34,src&&after?"#eee3f7":inRange?"#dcebf8":"#edf3f8",src&&after?P.violet:"#bcd4e2",6)+t(x,172,a[i-1],13,P.blue,"middle");
 out+=r(x-w/2,205,w,34,selected?"#d5f1e5":inRange?"#dcebf8":"#edf3f8",selected?P.teal:"#bcd4e2",6)+t(x,227,b[i-1],13,selected?P.teal:P.ink,"middle",850);
 }
 if(after&&source!==null){const j=show.indexOf(source),k=show.indexOf(v.K),sx=x0+j*dx,tx=x0+k*dx;out+=mark(`M ${sx} 184 Q ${sx} 194 ${(sx+tx)/2} 194 T ${tx} 205`,P.violet,2);}
 out+=t(320,260,N>8?"Cửa sổ "+show.length+"/"+N+" vị trí chọn lọc, xem số # để đối chiếu.":"Toàn bộ dãy, chỉ số trên thẻ tính từ 1.",10,P.muted,"middle");
 return out+bottom(final?"Vị trí "+v.K+" sau lật chứa "+v.dap+".":after?"Mũi nối: vị trí gốc "+source+" chuyển đến vị trí "+v.K+".":"Chỉ các vị trí nằm từ L đến R mới đổi thứ tự.");
}
const DL133={
 metric:{key:"dap",label:"Phần tử tại vị trí K"},hook:"Lật vị trí L..R, sau đó đọc đúng vị trí K trong dãy mới.",
 concept:[{title:"L và R đều thuộc đoạn lật",text:"Vị trí trong đề bắt đầu từ 1. Lật đoạn 2..4 nghĩa là đổi thứ tự đúng ba phần tử 2, 3, 4; mọi phần tử ngoài đoạn giữ nguyên."},{title:"Lát cắt của Python",text:"Python bắt đầu chỉ số từ 0. Lát a[L-1:R] lấy từ chỉ số L−1 tới R−1 (không lấy chỉ số R), nên vừa đúng các vị trí L..R. [::-1] đảo thứ tự lát đó."},{title:"Đọc vị trí K sau lật",text:"Gán lát đảo về đúng đoạn cũ, rồi đọc a[K-1]. Nếu K ngoài đoạn, kết quả là phần tử gốc tại K; nếu trong, nó đến từ vị trí L+R−K."}],
 strategy:[{title:"Đọc dữ liệu",text:"Dòng 1 N; dòng 2 N số; dòng 3 L R K.",formula:"N = int(input()); a = list(map(int, input().split()))"},{title:"Lật lát cắt",text:"Lấy a[L-1:R], đảo ngược bằng [::-1], rồi gán trả lại đúng lát.",formula:"a[L-1:R] = a[L-1:R][::-1]"},{title:"Đọc vị trí K",text:"Đổi vị trí K đánh số từ 1 thành chỉ số K−1, lưu và in đáp án.",formula:"dap = a[K - 1]; print(dap)"}],
 python:"N = int(input())\na = list(map(int, input().split()))\nL, R, K = map(int, input().split())\na[L-1:R] = a[L-1:R][::-1]\ndap = a[K - 1]\nprint(dap)",
 parse:flipParse,
 trace({N,a,L,R,K}){valid(N,1,1000);if(!Array.isArray(a)||a.length!==N)throw Error("Sai N.");a.forEach(x=>valid(x,1,1000));valid(L,1,N);valid(R,L,N);valid(K,1,N);
 const v={N},frames=[];let g=[],b=[],after=false;const add=(ln,title,detail,fin=false)=>frames.push(frame(ln,title,detail,v,flipScene(v,g,b,after,fin)));
 add(1,"Đọc số lượng",`N = ${N}.`);g=a.slice();b=a.slice();v.a=excerpt(b);add(2,"Đọc dãy gốc",`Đọc đủ ${N} phần tử.`);Object.assign(v,{L,R,K});add(3,"Đọc L, R, K",`Lật vị trí ${L}..${R}, hỏi K = ${K}.`);
 b.splice(L-1,R-L+1,...b.slice(L-1,R).reverse());v.a=excerpt(b);after=true;add(4,"Lật đoạn",`Đảo đúng ${R-L+1} phần tử, từ vị trí ${L} đến ${R}.`);
 v.dap=b[K-1];add(5,"Đọc phần tử K",`a[${K-1}] = ${v.dap} sau khi lật.`);
 const output=String(v.dap);v.output=output;add(6,"In đáp án",`In ${output}.`,true);return {output,frames};
 },
 quiz:[{prompt:"Ví dụ 1: đoạn lật chứa mấy phần tử?",answer:"3",why:"Từ vị trí 2 tới 4 gồm 2,3,4."},{prompt:"Đoạn 1,7,3 sau đảo thành gì?",answer:"3 7 1",why:"Đảo thứ tự ba phần tử."},{prompt:"Ví dụ 1: a ở vị trí K=1 sau lật?",answer:"4",why:"Vị trí 1 ngoài đoạn nên giữ nguyên."}],
 mistake:{wrong:"a[L:R] = a[L:R][::-1]",why:"Quên đổi L sang chỉ số từ 0 làm bỏ mất phần tử đầu đoạn.",input:"5\n4 1 7 3 9\n2 4 2",wrongOutput:"1"},
 challenge:{input:"6\n1 2 3 4 5 6\n2 6 4",output:"4",why:"Đoạn 2..6 thành 6,5,4,3,2; vị trí 4 chứa 4."},
 tests:[test("5\n4 1 7 3 9\n2 4 1","4","Ví dụ 1."),test("5\n4 1 7 3 9\n2 4 3","7","Ví dụ 2."),test("1\n1000\n1 1 1","1000","Một phần tử."),test("5\n4 1 7 3 9\n2 4 2","3","Hỏi đầu đoạn."),test("5\n4 1 7 3 9\n2 4 4","1","Hỏi cuối đoạn."),test("5\n4 1 7 3 9\n2 4 5","9","Ngoài đoạn bên phải."),test("4\n1 2 3 4\n1 4 1","4","Lật cả dãy."),test("4\n1 2 3 4\n1 4 4","1","Cuối dãy sau lật."),test("4\n1 2 3 4\n2 2 2","2","L=R."),test("6\n5 1 5 1 5 1\n2 5 2","5","Phần tử trùng nhau.")]
};
function boxesScene(v,final=false){
 let a=shell("SÂN KHẤU · CHIA QUẢ VÀO HỘP","Tìm hộp đông nhất ít quả nhất trong cách chia đều",P.violet);
 a+=chip(24,66,190,"TỔNG SỐ QUẢ",v.N,P.blue)+chip(225,66,190,"SỐ HỘP",v.K,P.teal)+chip(426,66,190,"HỘP ĐÔNG NHẤT",v.dong??"—",P.violet);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 if(v.q===undefined)return a+bottom("Đọc N, K và ngưỡng M = "+v.M+" quả.");
 if(v.du===undefined)return a+bottom("Mỗi hộp nhận trước "+v.q+" quả, chuẩn bị xét phần dư.");
 const groups=[{x:42,number:v.du,amount:v.q+1,color:P.teal,fill:"#d9f2e5",caption:"NHÓM NHẬN THÊM 1"},{x:339,number:v.K-v.du,amount:v.q,color:P.blue,fill:"#e0ebfa",caption:"NHÓM NHẬN CƠ BẢN"}];
 for(const g of groups){const {x,number,amount,color,fill,caption}=g;a+=r(x,140,259,111,"#f6f9fb","#c4dce7",12)+t(x+130,158,caption,11,color,"middle");
 a+=`<path d="M${x+20} 186 h80 l-6 42 h-68 Z" fill="${number?fill:"#edf1f5"}" stroke="${number?color:"#b6c3cc"}" stroke-width="2"/><path d="M${x+20} 186 l8 -10 h64 l8 10" fill="none" stroke="${color}" stroke-width="1.5"/>`;
 if(number&&amount>0){for(let i=0;i<Math.min(amount,4);i++){a+=`<circle cx="${x+34+i*17}" cy="197" r="7" fill="#ffd180" stroke="#9e6315"/>`;}}
 a+=t(x+113,187,number+" hộp",17,color)+t(x+113,208,number?amount+" quả/hộp":"Không có hộp",13,P.ink)+t(x+113,227,number&&amount===0?"Hộp rỗng":number?"Số quả ghi bằng số":"",11,P.muted);
 }
 return a+bottom(final?"Hộp đông nhất "+v.dong+" quả "+(v.dong>=v.M?"≥":"<")+" M="+v.M+" → "+v.output+".":"Hai nhóm có tổng "+(v.du*(v.q+1)+(v.K-v.du)*v.q)+" quả trong "+v.K+" hộp.",P.violet)
}
const DT136={
 metric:{key:"dong",label:"Số quả ở hộp đông nhất"},hook:"Chia quả cân bằng nhất, rồi xem hộp nhiều nhất có đạt ngưỡng M hay không.",
 concept:[{title:"Hộp đông nhất phải có ít nhất ceil(N/K)",text:"Nếu mọi hộp chỉ chứa ít hơn số làm tròn lên của N/K, sức chứa của cả K hộp không đủ để chứa N quả. Vì thế hộp đông nhất không thể nhỏ hơn ceil(N/K)."},
 {title:"Chia đều đạt đúng giới hạn",text:"Lấy q=N//K và du=N%K. Chia mỗi hộp q quả, sau đó phát thêm một quả cho đúng du hộp. Nếu du=0, mọi hộp bằng q; nếu du>0, nhiều nhất q+1. Với N<K, q=0 nên có hộp rỗng; đề không cấm hộp rỗng."},
 {title:"So ngưỡng M",text:"Sau khi tối thiểu hóa số quả ở hộp đông nhất, so số đó với M. Đạt bằng M cũng là YES; không đạt là NO."}],
 strategy:[{title:"Đọc ba số",text:"Đọc N quả, K hộp, ngưỡng M trong cùng một dòng.",formula:"N, K, M = map(int, input().split())"},
 {title:"Tính số đông nhất",text:"Tính phần nguyên và phần dư. Nếu có dư, một số hộp nhận thêm một quả.",formula:"q = N // K; du = N % K; dong = q; if du > 0: dong += 1"},
 {title:"So và in",text:"Nếu dong ≥ M thì in YES, ngược lại NO.",formula:'if dong >= M: print("YES")'}],
 python:'N, K, M = map(int, input().split())\nq = N // K\ndu = N % K\ndong = q\nif du > 0:\n    dong += 1\nif dong >= M:\n    print("YES")\nelse:\n    print("NO")',
 parse:boxesParse,
 trace({N,K,M}){[N,K,M].forEach(x=>valid(x,1,100000));const v={N,K,M},frames=[];const add=(ln,title,detail,final=false)=>frames.push(frame(ln,title,detail,v,boxesScene(v,final)));
 add(1,"Đọc N, K, M",`Chia ${N} quả vào ${K} hộp, ngưỡng ${M}.`);
 v.q=Math.floor(N/K);add(2,"Chia phần đều",`Mỗi hộp nhận trước ${v.q} quả.`);
 v.du=N%K;add(3,"Tính số quả dư",`Còn dư ${v.du} quả; thêm một quả cho mỗi hộp trong ${v.du} hộp.`);
 v.dong=v.q;add(4,"Đặt mức cơ bản",`Tạm đặt dong = ${v.q}.`);
 if(v.du>0){v.dong++;add(6,"Có hộp nhận thêm",`Vì dư ${v.du}>0, hộp đông nhất có ${v.dong} quả.`);}
 const yes=v.dong>=M,output=yes?"YES":"NO";v.output=output;add(yes?8:10,"In kết quả",`${v.dong} ${yes?"≥":"<"} ${M}, in ${output}.`,true);return {output,frames};
 },
 quiz:[{prompt:"Ví dụ 1: chia 5 quả vào 2 hộp, mỗi hộp nhận trước mấy quả?",answer:"2",why:"5 // 2 = 2."},{prompt:"Dư bao nhiêu quả?",answer:"1",why:"5 % 2 = 1, thêm vào một hộp."},{prompt:"Hộp đông nhất có 3 quả, M=3, in gì?",answer:"YES",why:"3 ≥ 3, đạt ngưỡng."}],
 mistake:{wrong:"dong = N // K",why:"Chỉ lấy thương bỏ sót hộp nhận thêm khi có dư.",input:"5 2 3",wrongOutput:"NO"},
 challenge:{input:"2 5 1",output:"YES",why:"Hai hộp nhận 1, ba hộp rỗng. Đông nhất tối thiểu 1, bằng M."},
 tests:[test("5 2 3","YES","Ví dụ 1."),test("6 6 2","NO","Ví dụ 2."),test("1 1 1","YES","Biên nhỏ."),test("1 2 1","YES","Một hộp rỗng."),test("2 5 2","NO","N<K, đông nhất 1."),test("10 2 5","YES","Chia hết, bằng ngưỡng."),test("10 2 6","NO","Chia hết, không đủ."),test("11 2 6","YES","Có dư."),test("100000 1 100000","YES","Một hộp tất cả quả."),test("100000 100000 2","NO","Cực đại N,K, mỗi hộp một quả.")]
};
const lessons={DL133,DT136};if(typeof module!=="undefined"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS||(root.GMDT_LESSONS={}),lessons);
})(typeof window!=="undefined"?window:globalThis);
