/* GIẢI MÃ ĐỀ THI Bảng A · Trang 4. Hai mô hình SVG gốc, trạng thái từ lời giải. */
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
const valid=(n,min,max)=>{if(!Number.isSafeInteger(n)||n<min||n>max)throw Error("Số nguyên ngoài giới hạn.");return n};
function parseLines(raw,counts){
 if(typeof raw!=="string")throw Error("Cần dữ liệu văn bản.");
 const lines=raw.replace(/\r\n/g,"\n").replace(/\r/g,"\n").replace(/\n$/,"").split("\n");
 if(lines.length!==counts.length)throw Error("Sai số dòng đầu vào.");
 return lines.map((s,i)=>{const words=s.trim().split(/[ \t]+/);if(words.length!==counts[i]||words.some(w=>!/^\d+$/.test(w)))throw Error("Cần đúng số nguyên trên từng dòng.");return words.map(Number)});
}
function pair(raw){const [[N,K]]=parseLines(raw,[2]);return {N:valid(N,1,200),K:valid(K,1,200)}}
function seats(raw){const [[M,N],[X]]=parseLines(raw,[2,1]);return {M:valid(M,1,100000),N:valid(N,1,100000),X:valid(X,1,M*N)}}
function ringScene(v,ring,focus,first,removed,finished){
 const l=ring.length,chosen=focus===null?null:ring[focus],start=first===null?null:ring[first],full=l<=14;
 let a=shell("SÂN TRƯỜNG · VÒNG TRÒN TRUYỀN CỜ","Chiều đếm theo kim đồng hồ · bắt đầu từ bạn mang cờ",P.teal);
 a+=chip(24,66,190,"CÒN TRONG VÒNG",l||"—",P.blue)+chip(225,66,190,"BƯỚC ĐẾM K",v.K,P.amber)+chip(426,66,190,"ĐÃ RỜI VÒNG",l?v.N-l:"—",P.teal);
 if(!l)return a+bottom("Đã đọc N và K, chuẩn bị tạo danh sách.");
 a+=r(24,126,369,142,"#fff","#c4dce7",15)+r(405,126,211,142,"#fff","#c4dce7",15);
 // Clockwise sequence; a window of up to 14 consecutive participants begins at the focus.
 const base=full?0:(focus===null?(first??0):focus),shown=full?ring:ring.slice(base,base+12).concat(ring.slice(0,Math.max(0,base+12-l)));
 a+='<ellipse cx="209" cy="197" rx="149" ry="49" fill="#e6f5f2" stroke="#badad7" stroke-width="2"/>';
 if(l>1)a+=mark("M 192 146 H 243 L 236 140 M 243 146 L 236 152",P.teal,2);
 shown.forEach((n,i)=>{const ang=-Math.PI/2+i*2*Math.PI/(full?shown.length:15),cx=209+149*Math.cos(ang),cy=197+49*Math.sin(ang),c=(n===chosen?P.red:n===start?P.teal:P.blue),bg=n===chosen?"#fbe5e9":n===start?"#ccefe6":"#e4edf9";
 a+=`<circle cx="${cx}" cy="${cy}" r="13" fill="${bg}" stroke="${c}" stroke-width="2"/>`+t(cx,cy+4,n,10,c,"middle",850);
 });
 a+=t(209,191,finished?"Còn một bạn":full?"Vòng đầy đủ":"Cửa sổ liên tiếp",13,P.ink,"middle")+t(209,212,finished?"Bạn "+ring[0]:full?l+" bạn":shown.length+"/"+l+" bạn đang hiện",12,P.muted,"middle");
 a+=t(423,149,"BẮT ĐẦU ĐẾM",11,P.muted)+t(423,174,start===null?"—":"Bạn "+start,18,P.teal)+t(423,194,"ĐANG CHỌN / VỪA RỜI",11,P.muted)+t(423,218,chosen!==null?"Bạn "+chosen:removed!==null?"Bạn "+removed:"—",18,P.red);
 if(!full)a+=t(423,248,"Ẩn "+(l-shown.length)+" bạn · vẫn tính đủ",11,P.muted);
 return a+bottom(finished?"Kết quả: bạn số "+ring[0]+" ở lại cuối cùng.":removed!==null?"Loại bạn "+removed+" · lượt mới từ bạn kế bên theo chiều đếm.":chosen!==null?"Đã tính vị trí bạn "+chosen+"; chưa xóa khỏi danh sách.":"Mỗi chấm là một bạn; cửa sổ lớn không đổi thứ tự thực tế.");
}
const MP007={
 metric:{key:"con",label:"Số bạn còn trong vòng"},
 hook:"Đếm vòng, quay về đầu danh sách và loại đúng người thứ K.",
 concept:[
 {title:"Vị trí và số thẻ",text:"Danh sách lưu số thẻ từng bạn; chỉ số Python bắt đầu từ 0. Sau khi xóa một bạn, danh sách dồn lại, nhưng số thẻ mỗi bạn giữ nguyên."},
 {title:"Đếm có quay vòng",text:"Từ vị trí bắt đầu vt, bạn đầu tiên được đếm là 1, nên cần tiến K−1 vị trí. Nếu vượt cuối danh sách, chia lấy dư cho độ dài để vòng về đầu."},
 {title:"Bạn phía sau sẽ đếm tiếp",text:"Sau pop(vt), bạn kế tiếp dồn vào đúng vt. Nếu vừa xóa cuối danh sách, phép lấy dư ở lượt sau đưa vị trí về đầu. Dừng ngay khi còn đúng một bạn."}],
 strategy:[
 {title:"Lập vòng tròn",text:"Đọc N, K và tạo danh sách số thẻ từ 1 đến N; vị trí bắt đầu bằng 0.",formula:"vong = list(range(1, N + 1)); vt = 0"},
 {title:"Chọn và loại",text:"Tính chỉ số vị trí bạn thứ K rồi xóa phần tử đó. Lặp lại khi còn hơn một bạn.",formula:"vt = (vt + K - 1) % len(vong); vong.pop(vt)"},
 {title:"Kết thúc",text:"Chỉ còn một phần tử; in số thẻ tại vị trí 0, không phải chỉ số.",formula:"print(vong[0])"}],
 python:"N, K = map(int, input().split())\nvong = list(range(1, N + 1))\nvt = 0\nwhile len(vong) > 1:\n    vt = (vt + K - 1) % len(vong)\n    vong.pop(vt)\nprint(vong[0])",
 parse:pair,
 trace({N,K}){valid(N,1,200);valid(K,1,200);let v={N,K},ring=[],vt=0,removed=null;const frames=[];
 const add=(ln,title,detail,focus=null,first=null,finished=false)=>frames.push(frame(ln,title,detail,{...v,...(ring.length?{con:ring.length,vong:ring.length<=14?ring.join(", "):ring.slice(0,6).join(", ")+" … "+ring.slice(-2).join(", ")+" ("+ring.length+" bạn)"}:{})},ringScene(v,ring,focus,first,removed,finished)));
 add(1,"Đọc số bạn và bước đếm",`N = ${N}, K = ${K}.`);ring=Array.from({length:N},(_,i)=>i+1);add(2,"Lập vòng",`Lập danh sách thẻ từ 1 đến ${N}.`);
 v.vt=0;add(3,"Bắt đầu đếm","Chỉ số bắt đầu vt = 0, tức bạn số 1.",null,0);
 while(ring.length>1){const first=vt%ring.length;const old=vt;vt=(vt+K-1)%ring.length;v.vt=vt;removed=null;
 add(5,"Tìm vị trí loại",`(${old} + ${K} - 1) % ${ring.length} = ${vt}. Đếm được bạn số ${ring[vt]}.`,vt,first);
 removed=ring.splice(vt,1)[0];v.loai=removed;add(6,"Bạn rời vòng",`Bạn ${removed} rời sân; còn ${ring.length} bạn. Lượt sau đếm từ bạn ${ring[vt%ring.length]}.`,null,vt%ring.length);
 }
 const output=String(ring[0]);v.output=output;add(7,"In số thẻ cuối",`Chỉ còn bạn ${output}. In số thẻ đó.`,null,0,true);return {output,frames};
 },
 quiz:[{prompt:"Ví dụ 1: bạn nào rời vòng đầu tiên?",answer:"2",why:"Đếm từ bạn 1 đến bạn 2."},{prompt:"Sau khi bạn 2 rời, bạn nào bắt đầu lượt mới?",answer:"3",why:"Bạn 3 dồn vào vị trí vừa xóa."},{prompt:"Ví dụ 1: ai ở lại cuối cùng?",answer:"3",why:"Thứ tự loại 2, 4, 1, 5."}],
 mistake:{wrong:"vt = (vt + K) % len(vong)",why:"Đếm người đang đứng là 1 nên phải tiến K−1, không phải K. Với N=5, K=2 lỗi loại nhầm bạn 3 đầu tiên.",input:"5 2",wrongOutput:"4"},
 challenge:{input:"8 3",output:"7",why:"Thứ tự loại 3, 6, 1, 5, 2, 8, 4; còn 7."},
 tests:[test("5 2","3","Ví dụ 1."),test("7 3","4","Ví dụ 2."),test("1 1","1","Vòng chỉ một bạn."),test("1 200","1","Không cần đếm."),test("2 1","2","Loại từ đầu."),test("2 2","1","Loại cuối."),test("3 4","2","Bước đếm vượt vòng."),test("200 1","200","Loại từng bạn theo thứ tự."),test("200 200","149","Hai giới hạn lớn nhất."),test("10 2","5","Nhiều lượt quay vòng.")]
};
function seatsScene(v,stage,done){
 const {M,N,X}=v,h=Math.floor((X-1)/N)+1,c=(X-1)%N+1;
 let a=shell("HỘI TRƯỜNG · TỌA ĐỘ GHẾ","Đánh số ghế từ trái sang phải, từ trên xuống dưới",P.violet);
 a+=chip(24,66,190,"SỐ GHẾ TRÊN VÉ",X??"—",P.blue)+chip(225,66,190,"HÀNG",v.hang??"—",P.teal)+chip(426,66,190,"CỘT",v.cot??"—",P.violet);
 a+=r(24,128,592,138,"#fff","#c4dce7",15);
 if(!X)return a+bottom("Đọc kích thước hội trường trước, sau đó đọc số ghế trên vé.");
 const rh=Math.min(M,3),cw=Math.min(N,5),r0=Math.max(1,Math.min(h-1,M-rh+1)),c0=Math.max(1,Math.min(c-2,N-cw+1));
 const w=90,dh=32,x0=320-cw*w/2,y0=162;
 for(let j=0;j<cw;j++)a+=t(x0+j*w+w/2,151,"C"+(c0+j),11,P.muted,"middle");
 for(let i=0;i<rh;i++){let rr=r0+i;let y=y0+i*dh;
 a+=t(x0-7,y+19,"H"+rr,10,P.muted,"end");
 for(let j=0;j<cw;j++){const cc=c0+j,num=(rr-1)*N+cc,selected=num===X;
 a+=r(x0+j*w+3,y,w-6,27,selected?"#ccefe6":"#edf3f8",selected?P.teal:"#d2e0e8",6)+t(x0+j*w+w/2,y+18,num,String(num).length>8?9:11,selected?P.teal:P.ink,"middle",850);
 if(selected&&stage>=3)a+=mark(`M ${x0+j*w+6} ${y+25} H ${x0+j*w+w-6}`,P.teal,2);
 }}
 a+=t(320,258,(M>3||N>5?"Cửa sổ: ":"Toàn bộ: ")+rh+" hàng × "+cw+" cột · hội trường "+M+" × "+N,11,P.muted,"middle");
 return a+bottom(done?"Kết quả: hàng "+v.hang+", cột "+v.cot+".":stage>=2?"Chỉ số từ 0 là "+v.z+"; chia nguyên và chia lấy dư cho "+N+".":"Tìm đúng số ghế trên vé, không đếm ghế từng chiếc.",P.violet);
}
const LH008={
 metric:{key:"hang",label:"Chỉ số hàng đã tính"},
 hook:"Tìm đúng ghế trong cả hội trường bằng hai phép chia, không cần dò từng ghế.",
 concept:[{title:"Đếm từ 0",text:"Ghế đánh số từ 1 nhưng phép chia hoạt động thuận tiện hơn khi ghế đầu mang chỉ số 0. Trừ 1 trước để số ghế cuối một hàng không nhảy sang hàng sau."},{title:"Chia lấy hàng",text:"Mỗi hàng có N ghế. Số nhóm N đầy đủ trước chỉ số X−1 chính là số hàng đứng trước ghế của em. Cộng 1 để thành số hàng đề bài."},{title:"Dư là vị trí trong hàng",text:"Phần dư của X−1 khi chia N là số ghế đứng bên trái ghế đang tìm. Cộng 1 để ra cột; không cần tạo lưới thật dù có 10 tỉ ghế."}],
 strategy:[{title:"Đọc dữ liệu",text:"Dòng một đọc M, N; dòng hai đọc X, rồi đổi thành chỉ số 0.",formula:"z = X - 1"},{title:"Tìm hàng",text:"Chia nguyên z cho số cột N rồi cộng 1.",formula:"hang = z // N + 1"},{title:"Tìm cột và in",text:"Chia lấy dư rồi cộng 1. In hàng và cột trên cùng dòng.",formula:"cot = z % N + 1; print(hang, cot)"}],
 python:"M, N = map(int, input().split())\nX = int(input())\nz = X - 1\nhang = z // N + 1\ncot = z % N + 1\nprint(hang, cot)",
 parse:seats,
 trace({M,N,X}){valid(M,1,100000);valid(N,1,100000);valid(X,1,M*N);let v={M,N};const frames=[];const add=(ln,title,detail,stage=ln,done=false)=>frames.push(frame(ln,title,detail,v,seatsScene(v,stage,done)));
 add(1,"Đọc kích thước",`Hội trường có ${M} hàng, mỗi hàng ${N} ghế.`);
 v.X=X;add(2,"Đọc vé",`Tìm ghế số ${X}.`,1);
 v.z=X-1;add(3,"Đổi chỉ số từ 0",`${X} − 1 = ${v.z}.`,2);
 v.hang=Math.floor(v.z/N)+1;add(4,"Tính hàng",`${v.z} // ${N} + 1 = ${v.hang}.`,3);
 v.cot=v.z%N+1;add(5,"Tính cột",`${v.z} % ${N} + 1 = ${v.cot}.`,4);
 const output=v.hang+" "+v.cot;v.output=output;add(6,"In kết quả",`In hàng và cột: ${output}.`,5,true);return {output,frames};
 },
 quiz:[{prompt:"Ví dụ 1: để tìm ghế 7, chỉ số từ 0 bằng bao nhiêu?",answer:"6",why:"7 − 1 = 6."},{prompt:"Có mấy hàng đầy đủ trước ghế số 7?",answer:"1",why:"6 // 4 = 1."},{prompt:"Ghế số 7 nằm ở hàng và cột nào?",answer:"2 3",why:"6 // 4 + 1 = 2, 6 % 4 + 1 = 3."}],
 mistake:{wrong:"hang = X // N + 1\ncot = X % N + 1",why:"Quên trừ 1 thì ghế cuối một hàng nhảy sang đầu hàng sau.",input:"5 6\n18",wrongOutput:"4 1"},
 challenge:{input:"100000 100000\n9876543210",output:"98766 43210",why:"9876543209 = 98765 × 100000 + 43209, cộng 1 cho cả hai."},
 tests:[test("3 4\n7","2 3","Ví dụ 1."),test("5 6\n18","3 6","Ví dụ 2."),test("1 1\n1","1 1","Hội trường một ghế."),test("3 4\n4","1 4","Cuối hàng đầu."),test("3 4\n5","2 1","Đầu hàng hai."),test("1 100000\n100000","1 100000","Một hàng rất dài."),test("100000 1\n100000","100000 1","Một cột rất dài."),test("100000 100000\n10000000000","100000 100000","Giới hạn lớn nhất."),test("100000 100000\n9999900001","100000 1","Đầu hàng cuối."),test("10 10\n1","1 1","Ghế đầu.")]
};
const lessons={MP007,LH008};if(typeof module!=="undefined"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS||(root.GMDT_LESSONS={}),lessons);
})(typeof window!=="undefined"?window:globalThis);
