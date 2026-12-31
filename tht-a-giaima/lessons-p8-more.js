/* GIẢI MÃ ĐỀ THI Bảng A · Trang 8. Hai mô hình SVG gốc, trạng thái từ lời giải. */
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
function split(raw){if(typeof raw!=="string")throw Error("Cần văn bản.");return raw.replace(/\r\n/g,"\n").replace(/\r/g,"\n").replace(/\n$/,"").split("\n")}
function nums(row,n){const w=row.trim().split(/[ \t]+/);if(w.length!==n||w.some(v=>!/^\d+$/.test(v)))throw Error("Sai số nguyên trên một dòng.");return w.map(Number)}
function valid(n,l,h){if(!Number.isSafeInteger(n)||n<l||n>h)throw Error("Số ngoài giới hạn.");return n}
function lostParse(raw){const rows=split(raw);if(rows.length!==2)throw Error("Cần đúng hai dòng.");const [N]=nums(rows[0],1);valid(N,1,100000);const a=nums(rows[1],N),seen=new Set();for(const x of a){valid(x,1,N+1);if(seen.has(x))throw Error("Các số phải khác nhau.");seen.add(x)}return {N,a}}
function scheduleParse(raw){const rows=split(raw);const [N]=nums(rows[0],1);valid(N,1,10000);if(rows.length!==N+1)throw Error("Cần đúng N dòng tiết mục.");const a=rows.slice(1).map(row=>{const [s,e]=nums(row,2);valid(s,0,1000000);valid(e,0,1000000);if(s>=e)throw Error("Thời điểm bắt đầu phải nhỏ hơn kết thúc.");return [s,e]});return {N,a}}
const choose=(i,n)=>n<=80||i<=8||i>n-8||i%Math.ceil(n/65)===0;
const excerpt=a=>a.length<=12?a.join(", "):a.slice(0,7).join(", ")+" … "+a.slice(-3).join(", ")+" ("+a.length+" số)";
function missingScene(v,a,stage){
 let out=shell("THƯ VIỆN · THẺ BỊ MẤT","Tổng đủ trừ tổng đang có bằng số duy nhất còn thiếu",P.teal);
 out+=chip(24,66,190,"TỔNG ĐỦ",v.du??"—",P.blue)+chip(225,66,190,"TỔNG HIỆN CÓ",v.co??"—",P.violet)+chip(426,66,190,"SỐ BỊ MẤT",v.mat??"—",P.teal);
 out+=r(24,126,592,142,"#fff","#c4dce7",15);
 const N=v.N;
 if(!a.length)return out+bottom("Cần đọc đủ "+N+" thẻ số khác nhau.");
 const seen=v.mat!==undefined,small=N<=9;
 let top=small?Array.from({length:N+1},(_,i)=>i+1):seen?Array.from({length:Math.min(8,N+1)},(_,i)=>Math.max(1,Math.min(v.mat-3,N-6))+i):[1,2,3,-1,N-1,N,N+1];
 let lower=small?a:a.slice(0,3).concat([-1],a.slice(-3));
 const row=(arr,y,expected)=>{let dx=Math.min(62,420/(Math.max(1,arr.length-1))),x0=367-(arr.length-1)*dx/2;
 arr.forEach((n,i)=>{let x=x0+i*dx;if(n===-1){out+=t(x,y+25,"…",20,P.muted,"middle");return}
 const missing=expected&&seen&&n===v.mat,c=missing?P.red:expected?P.blue:P.teal;
 const width=Math.min(50,dx-4);out+=r(x-width/2,y,width,33,missing?"#fbe6e8":expected?"#e3eef9":"#d9f2e7",c,7)+t(x,y+21,n,String(n).length>5?10:13,c,"middle",850);if(missing)out+=mark(`M ${x-width/2+4} ${y+28} H ${x+width/2-4}`,P.red,2);});
 };
 out+=t(40,148,"DÃY ĐỦ",11,P.muted)+t(40,164,N+1+" thẻ",12,P.blue);
 row(top,137,true);
 out+=t(40,199,"ĐANG CÓ",11,P.muted)+t(40,215,N+" thẻ",12,P.teal);
 row(lower,188,false);
 out+=t(320,251,small?"Hiện đầy đủ các thẻ.":seen?"Hàng trên: cửa sổ gần số mất; hàng dưới: trích đầu/cuối dãy gốc.":"Chỉ trích đầu/cuối; phép tổng vẫn tính đủ "+N+" thẻ.",11,P.muted,"middle");
 return out+bottom(seen?"Tổng đủ − tổng hiện có = "+v.mat+".":"Cả hai tổng đều là giá trị thật, không phụ thuộc số thẻ minh họa.");
}
const DL013={
 metric:{key:"co",label:"Tổng các số hiện có"},hook:"Không cần sắp xếp hay dò từng số: lấy tổng đầy đủ trừ tổng hiện có.",
 concept:[{title:"Dãy có đúng một số mất",text:"N số đã cho khác nhau, nằm trong 1..N+1. Vì có N+1 số trong dãy đầy đủ mà chỉ còn N số, đúng một số chưa có."},{title:"Tổng 1 đến N+1",text:"Ghép đầu với cuối của dãy đầy đủ: mỗi cặp có tổng N+2. Nhân số lượng N+1 với N+2 rồi chia 2, tính cả số giữa nếu số lượng lẻ."},{title:"Lấy hiệu hai tổng",text:"Tổng hiện có bằng tổng đầy đủ trừ số mất, vì không có số trùng hay ngoài khoảng. Lấy tổng đủ trừ tổng hiện có sẽ ra chính số mất."}],
 strategy:[{title:"Đọc dãy",text:"Dòng 1 đọc N; dòng 2 đọc danh sách N số nguyên.",formula:"N = int(input()); a = list(map(int, input().split()))"},{title:"Tính hai tổng",text:"Dùng công thức tổng số liên tiếp, và sum(a) để cộng toàn bộ danh sách.",formula:"du = (N + 1) * (N + 2) // 2; co = sum(a)"},{title:"Tìm hiệu",text:"Lấy tổng đủ trừ tổng dãy đã cho và in kết quả.",formula:"mat = du - co; print(mat)"}],
 python:"N = int(input())\na = list(map(int, input().split()))\ndu = (N + 1) * (N + 2) // 2\nco = sum(a)\nmat = du - co\nprint(mat)",
 parse:lostParse,
 trace({N,a}){valid(N,1,100000);if(!Array.isArray(a)||a.length!==N)throw Error("Sai số lượng.");const seen=new Set();for(const x of a){valid(x,1,N+1);if(seen.has(x))throw Error("Số trùng.");seen.add(x)}const v={N},frames=[];let shown=[];
 const add=(ln,title,detail)=>frames.push(frame(ln,title,detail,v,missingScene(v,shown,ln)));
 add(1,"Đọc số N",`N = ${N}, dãy đủ có ${N+1} số.`);shown=a;v.a=excerpt(a);add(2,"Đọc thẻ hiện có",`Đọc đủ ${N} số khác nhau.`);
 v.du=(N+1)*(N+2)/2;add(3,"Tính tổng dãy đầy đủ",`(${N+1} × ${N+2}) // 2 = ${v.du}.`);
 v.co=a.reduce((s,x)=>s+x,0);add(4,"Cộng tất cả số đã đọc",`sum(a) = ${v.co}.`);
 v.mat=v.du-v.co;add(5,"Số còn thiếu",`${v.du} − ${v.co} = ${v.mat}.`);
 const output=String(v.mat);v.output=output;add(6,"In số bị mất",`In ${output}.`);return {output,frames};
 },
 quiz:[{prompt:"Ví dụ 1: dãy đủ có bao nhiêu số?",answer:"5",why:"N = 4, đủ N+1 = 5."},{prompt:"Tổng của bốn số hiện có?",answer:"11",why:"3 + 1 + 5 + 2 = 11."},{prompt:"Số bị mất là bao nhiêu?",answer:"4",why:"15 − 11 = 4."}],
 mistake:{wrong:"du = N * (N + 1) // 2",why:"Công thức chỉ cộng đến N, trong khi dãy đủ đến N+1.",input:"4\n3 1 5 2",wrongOutput:"-1"},
 challenge:{input:"7\n8 2 7 1 3 5 6",output:"4",why:"Tổng 1..8 là 36, tổng hiện có 32, hiệu 4."},
 tests:[test("4\n3 1 5 2","4","Ví dụ 1."),test("5\n6 2 4 1 5","3","Ví dụ 2."),test("1\n1","2","Mất số cuối."),test("1\n2","1","Mất số đầu."),test("2\n1 3","2","Mất số giữa."),test("4\n5 4 3 2","1","Đảo thứ tự, mất đầu."),test("4\n1 2 3 4","5","Mất cuối."),test("6\n7 1 2 4 5 6","3","Mất giữa dãy lộn xộn."),test("8\n9 3 2 4 8 6 7 1","5","Mất giữa."),test("10\n11 10 9 8 7 6 5 4 3 2","1","Dãy giảm dần.")]
};
function scheduleScene(v,info={}){
 let a=shell("SÂN KHẤU · CHỌN LỊCH BIỂU DIỄN","Ưu tiên kết thúc sớm, cho phép nối ngay lúc tiết mục trước dứt",P.violet);
 a+=chip(24,66,190,"TIẾT MỤC ĐÃ XÉT",(v.xet??0)+" / "+v.N,P.blue)+chip(225,66,190,"KẾT THÚC GẦN NHẤT",v.ket??"—",P.violet)+chip(426,66,190,"TIẾT MỤC ĐÃ CHỌN",v.dem??"—",P.teal);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 if(!info.candidate){const subset=info.window||[];if(subset.length){const dx=Math.min(104,480/(Math.max(1,subset.length-1))),x0=320-(subset.length-1)*dx/2;subset.forEach(([s,e],i)=>{const x=x0+i*dx;a+=r(x-47,157,94,48,"#e7eff7",P.blue,8)+t(x,174,"Bắt đầu "+s,10,P.blue,"middle")+t(x,191,"Kết thúc "+e,10,P.violet,"middle")});a+=t(320,242,info.sorted?"Các tiết mục đầu sau khi xếp theo kết thúc.":"Các tiết mục đầu theo thứ tự đăng ký.",12,P.muted,"middle");}
 else a+=t(320,201,info.final?"Đã xét hết các đăng ký.":"Chuẩn bị đọc và sắp xếp lịch.",14,P.ink,"middle");
 return a+bottom(info.final?"Chọn được tối đa "+v.dem+" tiết mục không trùng lịch.":"Các thẻ chỉ là phần đầu của danh sách, vẫn xử lý toàn bộ "+v.N+" tiết mục.",P.violet)}
 const [start,end]=info.candidate,prev=info.previous,prevEnd=info.prevEnd??0;
 const min=Math.min(start,prev?prev[0]:prevEnd),max=Math.max(end,prevEnd,prev?prev[1]:0),scale=380/(max-min),x=t=>169+(t-min)*scale;
 const bar=(ab,y,c,bg)=>r(x(ab[0]),y,(ab[1]-ab[0])*scale,26,bg,c,4);
 a+=t(42,157,"TIẾT MỤC TRƯỚC",10,P.muted)+t(42,173,prev?prev[0]+" → "+prev[1]:"Chưa chọn",11,P.teal);
 if(prev)a+=bar(prev,144,P.teal,"#d0f1e3");
 a+=t(42,205,"ĐANG XÉT",10,P.muted)+t(42,222,start+" → "+end,11,info.take?P.teal:P.red);
 a+=bar([start,end],191,info.take?P.teal:P.red,info.take?"#d0f1e3":"#fbe1e5");
 if(prev)a+=line(x(prevEnd),137,x(prevEnd),225,P.violet,1,"4 3");
 a+=t(169,243,min,11,P.muted,"start")+t(549,243,max,11,P.muted,"end")+t(359,260,"Trục phút · cùng một tỷ lệ",11,P.muted,"middle");
 return a+bottom(info.take?"Bắt đầu "+start+" ≥ "+prevEnd+" · chọn.":"Bắt đầu "+start+" < "+prevEnd+" · trùng lịch, bỏ qua.",P.violet)
}
const TU013={
 metric:{key:"dem",label:"Số tiết mục đã chọn"},hook:"Luôn ưu tiên tiết mục kết thúc sớm nhất, để sân khấu còn nhiều thời gian cho các tiết mục tiếp theo.",
 concept:[{title:"Chọn theo lúc kết thúc",text:"Không phải bắt đầu sớm hay có thời lượng ngắn nhất. Tiết mục kết thúc sớm nhất để lại khoảng thời gian còn lại lớn nhất."},{title:"Vì sao chọn tham lam đúng?",text:"Giả sử lịch tối ưu đầu tiên chọn B thay vì A, với A kết thúc sớm nhất. Đổi B thành A không làm trùng những tiết mục sau, vì A kết thúc không muộn hơn B. Số tiết mục không giảm. Áp dụng lập luận tương tự cho phần lịch còn lại sau mỗi lựa chọn."},{title:"Nối nhau không trùng",text:"Nếu một tiết mục bắt đầu đúng lúc tiết mục trước kết thúc, vẫn hợp lệ. Do đó dùng ≥ chứ không phải >."}],
 strategy:[{title:"Lưu theo kết thúc",text:"Đọc N dòng, mỗi cặp nhập s, e; lưu theo (e, s), rồi sắp xếp để xét kết thúc tăng dần.",formula:"a.append((e, s)); a.sort()"},
 {title:"Chọn nếu sân khấu rảnh",text:"Đặt ket=0 vì mọi thời điểm bắt đầu không âm. Xét từng (e,s): nếu s≥ket thì chọn.",formula:"if s >= ket:"},
 {title:"Cập nhật và in",text:"Mỗi lần chọn tăng dem, đặt ket=e. Sau hết danh sách in dem.",formula:"dem += 1; ket = e; print(dem)"}],
 python:"N = int(input())\na = []\nfor i in range(N):\n    s, e = map(int, input().split())\n    a.append((e, s))\na.sort()\ndem = 0\nket = 0\nfor e, s in a:\n    if s >= ket:\n        dem += 1\n        ket = e\nprint(dem)",
 parse:scheduleParse,
 trace({N,a}){valid(N,1,10000);if(!Array.isArray(a)||a.length!==N)throw Error("Sai số lượng.");for(const pair of a){if(!Array.isArray(pair)||pair.length!==2)throw Error("Sai cặp.");valid(pair[0],0,1000000);valid(pair[1],0,1000000);if(pair[0]>=pair[1])throw Error("Sai khoảng.");}
 const v={N},frames=[],list=[],add=(ln,title,detail,info={})=>frames.push(frame(ln,title,detail,v,scheduleScene(v,info)));const summary=ls=>ls.slice(0,4).map(([e,s])=>"("+e+", "+s+")").join(", ")+(ls.length>4?" … ("+ls.length+" tiết mục)":"");
 add(1,"Đọc số tiết mục",`N = ${N}.`);v.a="[]";add(2,"Tạo danh sách","Danh sách cặp kết thúc, bắt đầu.");
 let prevRead=0;
 for(let i=0;i<N;i++){const [s,e]=a[i];list.push([e,s]);if(choose(i+1,N)){v.i=i;v.s=s;v.e=e;v.a=summary(list);const gap=i-prevRead;add(5,"Lưu tiết mục "+(i+1),(gap?"Đã đọc đủ "+gap+" dòng xen giữa; ":"")+`Lưu (${e}, ${s}) theo thứ tự kết thúc, bắt đầu.`,{window:list.slice(0,5).map(([e,s])=>[s,e])});prevRead=i+1}}
 list.sort((x,y)=>x[0]-y[0]||x[1]-y[1]);v.a=summary(list);add(6,"Sắp xếp theo kết thúc","Kết thúc tăng dần; nếu trùng kết thúc, bắt đầu tăng dần.",{window:list.slice(0,5).map(([e,s])=>[s,e]),sorted:true});
 v.dem=0;v.xet=0;add(7,"Đặt số đã chọn","Chưa chọn tiết mục nào.");v.ket=0;add(8,"Mốc bắt đầu","Sân khấu rảnh từ phút 0.");
 let previous=null,prior=0;
 for(let i=0;i<N;i++){const [e,s]=list[i],prevEnd=v.ket,old=previous,take=s>=prevEnd,show=choose(i+1,N),base={candidate:[s,e],previous:old,prevEnd,take};v.e=e;v.s=s;v.xet=i+1;
 if(take){v.dem++;if(show&&N<=80)add(11,"Chọn tiết mục",`Bắt đầu ${s} ≥ ${prevEnd}. Tăng số đã chọn thành ${v.dem}.`,base);v.ket=e;previous=[s,e]}
 if(show){const gap=i-prior;add(take?12:10,take?"Cập nhật kết thúc":"Bỏ qua tiết mục",(gap?"Đã xét đủ "+gap+" tiết mục giữa các khung; ":"")+(take?`Chọn (${s}, ${e}), kết thúc mới ${e}.`:`Bắt đầu ${s} < ${prevEnd}, bị trùng lịch.`)+` Đã xét ${i+1}/${N}.`,base);prior=i+1}
 }
 const output=String(v.dem);v.output=output;add(13,"In số tiết mục tối đa",`Chọn được ${output} tiết mục.`,{final:true});return {output,frames};
 },
 quiz:[{prompt:"Ví dụ 1: tiết mục kết thúc sớm nhất kết thúc phút nào?",answer:"3",why:"Các mốc kết thúc là 3, 5, 7, 9."},{prompt:"Sau tiết mục 1–3, tiết mục 2–5 có chọn được không?",answer:"Không",why:"2 < 3, bị trùng lịch."},{prompt:"Ví dụ 1 chọn tối đa bao nhiêu tiết mục?",answer:"2",why:"Chọn 1–3 và 4–7."}],
 mistake:{wrong:"a.append((s, e))\na.sort()",why:"Sắp theo bắt đầu dễ chọn tiết mục dài chiếm cả sân khấu, không tối ưu.",input:"3\n0 10\n1 2\n2 3",wrongOutput:"1"},
 challenge:{input:"6\n0 10\n1 3\n3 5\n5 6\n2 4\n6 7",output:"4",why:"Chọn 1–3, 3–5, 5–6, 6–7; nối nhau đúng mốc."},
 tests:[test("4\n1 3\n2 5\n4 7\n6 9","2","Ví dụ 1."),test("5\n0 2\n1 4\n2 5\n5 8\n6 7","3","Ví dụ 2."),test("1\n0 1","1","Một tiết mục."),test("3\n0 1\n1 2\n2 3","3","Nối đúng mốc."),test("3\n0 5\n1 4\n2 3","1","Lồng nhau."),test("3\n0 10\n1 2\n2 3","2","Bắt đầu sớm không tối ưu."),test("3\n2 3\n2 3\n2 3","1","Ba đăng ký trùng."),test("4\n5 7\n0 2\n2 5\n1 7","3","Thứ tự đầu vào lộn xộn."),test("2\n0 500000\n500000 1000000","2","Biên lớn."),test("4\n0 4\n2 4\n4 6\n6 8","3","Cùng thời điểm kết thúc.")]
};
const lessons={DL013,TU013};if(typeof module!=="undefined"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS||(root.GMDT_LESSONS={}),lessons);
})(typeof window!=="undefined"?window:globalThis);
