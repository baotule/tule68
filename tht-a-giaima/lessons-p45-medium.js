(function(root){
"use strict";
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const t=(x,y,v,size=17,fill="#254c69",anchor="middle",weight=700)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" fill="${fill}" font-weight="${weight}">${esc(v)}</text>`;
const r=(x,y,w,h,fill,stroke="none",rx=13)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>`;
const path=(d,stroke,width=3)=>`<path class="cross-highlight" data-draw="true" pathLength="1" d="${d}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
const bg=(title,subtitle)=>r(0,0,640,320,"#e8f5f7","#a9cedb",22)+r(15,14,610,53,"#d8eaf4","none",15)+t(320,35,title,21,"#1f486e")+t(320,55,subtitle,13,"#446781");
function ints(s){const a=s.trim().split(/\s+/);if(a.some(x=>!/^\d+$/.test(x)))throw Error("Chỉ nhập số nguyên không âm.");const n=a.map(Number);if(n.some(x=>!Number.isSafeInteger(x)))throw Error("Số vượt giới hạn dữ liệu.");return n}
function exact(raw,count){const lines=String(raw).trim().split(/\r?\n/);if(lines.length!==count)throw Error("Cần đúng "+count+" dòng như định dạng đề.");return lines.map(ints)}
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const test=(input,output,why)=>({input,output,why});
const quiz=(prompt,answer,why)=>({prompt,answer:String(answer),why});
function trainSvg(toa,L,R,trai,phai,done,total,caption){let s=bg("Đoàn tàu · đảo đoạn tại vị trí",caption)+r(20,79,600,161,"#fff","#abcdda",15);let n=toa.length;if(n){let selected=n<=8?Array.from({length:n},(_,j)=>j):[...new Set([0,1,L===null?2:L-1,R===null?n-3:R-1,n-2,n-1])].sort((a,b)=>a-b),marks=[];for(const j of selected){if(marks.length&&j-marks.at(-1)>1&&marks.length<7)marks.push(-1);marks.push(j);}if(marks.length>8)marks=selected;marks.forEach((j,h)=>{let x=35+h*71;if(j<0){s+=t(x+32,151,"…",26);return;}let selected=L!==null&&j>=L-1&&j<=R-1,edge=j===trai||j===phai;s+=`<g data-pos="${j+1}" data-toa="${toa[j]}" data-segment="${selected?1:0}">`+t(x+32,102,j+1,12)+r(x,116,64,54,selected?"#bfe8d8":"#dcebf3",edge?"#228979":"#aacbd5",8)+t(x+32,148,toa[j],22)+`<circle cx="${x+14}" cy="174" r="5" fill="#7b9caa"/><circle cx="${x+50}" cy="174" r="5" fill="#7b9caa"/>`+"</g>"});s+=t(320,213,"Vị trí ghi trên toa · N="+n+" · "+(L===null?"chưa có lệnh":"đoạn "+L+"–"+R),13);}else s+=t(320,160,"Chờ tạo đoàn tàu",17);return s+r(20,250,600,50,"#dff2e7","#aad4bf",11)+t(35,281,"ĐÃ THỰC HIỆN "+done+" / "+total+" LỆNH",14,"#48796c","start")+t(604,283,L===null?"—":L+" ↔ "+R,23,"#187d6b","end")}
const MP070={
 metric:{key:"da_lam",label:"Số lệnh đã hoàn tất"},hook:"Mỗi lệnh đảo đúng đoạn hiện tại bằng cách đổi từng cặp đối xứng hai đầu, rồi xử lý lệnh tiếp.",
 concept:[{title:"Vị trí và số hiệu",text:"Lệnh l,r là vị trí trong đoàn tàu hiện tại, không phải số hiệu toa. Đoạn gồm cả l và r."},{title:"Đổi đối xứng",text:"Đổi toa ở hai đầu đoạn, dịch con trỏ trái vào phải một bước, con trỏ phải vào trái một bước. Khi gặp hoặc vượt nhau thì đảo xong."},{title:"Nhiều lệnh",text:"Mỗi lệnh dùng dãy kết quả lệnh trước. L=r không thay đổi nhưng vẫn tính một lệnh."}],
 strategy:[{title:"Tạo dãy gốc",formula:"toa=list(range(1,N+1))",text:"Đủ toa từ 1 tới N."},{title:"Đảo đoạn",formula:"trai=l-1; phai=r-1; while trai<phai",text:"Python chỉ số 0-based. Đổi hai phần tử, dịch hai con trỏ."},{title:"In đầy đủ",formula:'print(" ".join(map(str,toa)))',text:"Sau đúng Q lệnh, in N số một dòng."}],
 python:`N, Q = map(int,input().split())
toa = list(range(1,N+1))
da_lam = 0
for j in range(Q):
    l, r = map(int,input().split())
    trai = l - 1
    phai = r - 1
    while trai < phai:
        toa[trai], toa[phai] = toa[phai], toa[trai]
        trai = trai + 1
        phai = phai - 1
    da_lam = da_lam + 1
print(" ".join(map(str,toa)))`,
 parse(raw){let rows=String(raw).trim().split(/\r?\n/).map(ints),h=rows.shift();if(h.length!==2||h[0]<2||h[0]>1000||h[1]<1||h[1]>1000||rows.length!==h[1]||rows.some(r=>r.length!==2||r[0]<1||r[1]<r[0]||r[1]>h[0]))throw Error("N 2–1000, Q 1–1000; đúng Q dòng 1≤l≤r≤N.");return {N:h[0],ops:rows}},
 trace({N,ops}){let toa=[],L=null,R=null,trai=null,phai=null,done=0,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N,Q:ops.length,da_lam:done,...(L===null?{}:{l:L,r:R,trai,phai})},trainSvg(toa,L,R,trai,phai,done,ops.length,title)));add(1,"Đọc N,Q","Có "+N+" toa, "+ops.length+" lệnh.");toa=Array.from({length:N},(_,i)=>i+1);add(3,"Tạo đoàn tàu","Số hiệu 1 tới "+N+".");let prev=0;for(let j=0;j<ops.length;j++){[L,R]=ops[j];trai=L-1;phai=R-1;let pairs=0;if(j===0)add(7,"Đặt hai con trỏ","Trái chỉ vị trí "+L+", phải chỉ "+R+".");while(trai<phai){[toa[trai],toa[phai]]=[toa[phai],toa[trai]];pairs++;trai++;phai--;if(j===0&&pairs<=3)add(11,"Đổi cặp đối xứng "+pairs,"Hai toa đổi chỗ; con trỏ tiến vào giữa.");}done++;if(j<4||j>=ops.length-3){let skip=done-prev-1;add(12,skip?"Gộp "+(skip+1)+" lệnh":"Xong lệnh "+done,(skip?"Đã thực hiện mọi lệnh "+(prev+1)+" đến "+done+". ":"")+"Lệnh cuối đảo đoạn "+L+"–"+R+", đổi "+pairs+" cặp.");prev=done;}}add(13,"In cả đoàn tàu","Đã thực hiện đủ "+done+" lệnh; in "+N+" số.");return{output:toa.join(" "),frames}},
 quiz:[quiz("Lệnh đầu đảo vị trí nào tới nào?","2 đến 4","Đoạn 2,3,4."),quiz("Sau lệnh đầu, toa thứ 2 có số hiệu?",4,"Đổi toa vị trí 2 với 4."),quiz("Sau lệnh cuối, toa đầu có số hiệu?",3,"Đảo đoạn 1–3 trên dãy đã đổi.")],
 mistake:{wrong:"Mỗi lệnh lại đảo trên dãy gốc.",why:"Lệnh sau phải dùng kết quả lệnh trước.",input:"5 2\n2 4\n1 3",wrongOutput:"3 2 1 4 5"},
 challenge:test("6 3\n1 6\n2 5\n3 3","6 2 3 4 5 1","Đảo cả đoàn, đảo đoạn trong, một toa giữ nguyên."),
 tests:[test("5 2\n2 4\n1 3","3 4 1 2 5","Ví dụ 1."),test("4 2\n1 4\n2 3","4 2 3 1","Ví dụ 2."),test("2 1\n1 2","2 1","N min."),test("2 1\n2 2","1 2","L=R."),test("3 1\n1 3","3 2 1","Đoạn lẻ."),test("4 1\n2 3","1 3 2 4","Đoạn chẵn."),test("4 2\n1 4\n1 4","1 2 3 4","Đảo hai lần."),test("6 3\n1 6\n2 5\n3 3","6 2 3 4 5 1","Lệnh kết hợp."),test("5 1\n4 5","1 2 3 5 4","Đoạn cuối."),test("5 1\n1 2","2 1 3 4 5","Đoạn đầu.")]
};
function matrixSvg(a,i,cols,bestR,bestRS,bestC,bestCS,scan,caption){let s=bg("Bảng đọc sách · tổng hàng và cột",caption)+r(20,78,600,164,"#fff","#aaceda",15);let M=a.length,N=a[0].length,rs=i===null?0:Math.max(0,Math.min(i-2,M-4)),re=Math.min(M,rs+4),cs=scan===null?0:Math.max(0,Math.min(scan-2,N-6)),ce=Math.min(N,cs+6);for(let j=cs;j<ce;j++){let x=89+(j-cs)*82;s+=t(x+39,103,"C"+(j+1)+": "+cols[j],String(cols[j]).length>5?9:10);}for(let r0=rs;r0<re;r0++){let y=111+(r0-rs)*29;s+=t(82,y+19,"H"+(r0+1)+(i!==null&&r0<=i?": "+a[r0].reduce((p,v)=>p+v,0):""),9,"#4f7987","end");for(let j=cs;j<ce;j++){let x=89+(j-cs)*82,read=i!==null&&r0<=i;s+=`<g data-row="${r0}" data-col="${j}" data-val="${a[r0][j]}" data-read="${read?1:0}">`+r(x,y,72,25,read?"#c9eadd":"#e0ebf3",bestR===r0&&bestRS>0||bestC===j&&bestCS>0?"#238c7c":"#aacbd5",4)+t(x+36,y+17,a[r0][j],13)+"</g>"}}s+=t(320,235,"Hiện hàng "+(rs+1)+"–"+re+" / "+M+" · cột "+(cs+1)+"–"+ce+" / "+N,12);return s+r(20,252,293,48,"#dff2e7","#aad4bf",11)+t(35,274,"HÀNG TỐT NHẤT",12,"#48796c","start")+t(298,285,!bestRS?"—":(bestR+1)+" · "+bestRS,19,"#197d6b","end")+r(327,252,293,48,"#dceef4","#aacdda",11)+t(342,274,"CỘT TỐT NHẤT",12,"#48798a","start")+t(604,285,!bestCS?"—":(bestC+1)+" · "+bestCS,19,"#247e84","end")}
const LH092={
 metric:{key:"best_row_sum",label:"Tổng hàng lớn nhất"},hook:"Cộng tổng mỗi hàng và cột, giữ hàng/cột đầu tiên đạt tổng lớn nhất bằng điều kiện lớn hơn nghiêm ngặt.",
 concept:[{title:"Tổng hàng và cột",text:"Tổng hàng là cộng ngang các ô; tổng cột là cộng dọc. Hai hạng mục riêng biệt."},{title:"Ưu tiên chỉ số nhỏ hơn",text:"Khi hai tổng bằng nhau, giữ chỉ số gặp trước (số nhỏ hơn). Chỉ thay kỷ lục khi tổng mới lớn hơn, không dùng ≥."},{title:"Chỉ số đề",text:"Mảng Python bắt đầu từ 0, nhưng in hàng/cột bắt đầu từ 1."}],
 strategy:[{title:"Đọc từng hàng",formula:"tong_cot=[0]*N",text:"Mỗi hàng đọc, tính s=sum(row), đồng thời cập nhật tổng cột từng ô."},{title:"Chọn hàng",formula:"if s>best_row_sum: ...",text:"Duyệt i từ 0 tới M−1, giữ hàng có tổng lớn nhất đầu tiên."},{title:"Chọn cột",formula:"if tong_cot[j]>best_col_sum: ...",text:"Duyệt j tăng dần; in hàng và cột trên hai dòng."}],
 python:`M, N = map(int,input().split())
tong_cot = [0] * N
best_row = 0
best_row_sum = 0
for i in range(M):
    row = list(map(int,input().split()))
    s = sum(row)
    if s > best_row_sum:
        best_row = i
        best_row_sum = s
    for j in range(N):
        tong_cot[j] = tong_cot[j] + row[j]
best_col = 0
best_col_sum = 0
for j in range(N):
    if tong_cot[j] > best_col_sum:
        best_col = j
        best_col_sum = tong_cot[j]
print(best_row+1, best_row_sum)
print(best_col+1, best_col_sum)`,
 parse(raw){let rows=String(raw).trim().split(/\r?\n/).map(ints),h=rows.shift();if(h.length!==2||h.some(n=>n<2||n>200)||rows.length!==h[0]||rows.some(r=>r.length!==h[1]||r.some(x=>x<1||x>10000)))throw Error("M,N 2–200; đúng M dòng, mỗi dòng N số 1–10000.");return rows},
 trace(a){let M=a.length,N=a[0].length,i=null,cols=Array(N).fill(0),br=null,brs=null,bc=null,bcs=null,scan=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{M,N,i:i??"—",j:scan??"—",...(br===null?{}:{best_row:br,best_row_sum:brs}),...(bc===null?{}:{best_col:bc,best_col_sum:bcs})},matrixSvg(a,i,cols,br,brs,bc,bcs,scan,title)));add(1,"Đọc kích thước","Bảng "+M+" × "+N+".");br=0;brs=0;add(4,"Khởi tạo","Tổng cột 0; chưa tìm hàng có sách.");let prev=-1;for(i=0;i<M;i++){let s=a[i].reduce((p,v)=>p+v,0);if(s>brs){br=i;brs=s;}for(let j=0;j<N;j++)cols[j]+=a[i][j];if(i<4||i>=M-3){let skip=i-prev-1;add(12,skip?"Gộp "+(skip+1)+" hàng":"Tính hàng "+(i+1),(skip?"Đã cộng đầy đủ hàng "+(prev+2)+" đến "+(i+1)+". ":"")+"Tổng hàng cuối "+s+"; hàng tốt nhất "+(br+1)+" tổng "+brs+".");prev=i;}}i=M-1;bc=0;bcs=0;add(14,"Khởi tạo chọn cột","Đã có tổng tất cả cột.");prev=-1;for(scan=0;scan<N;scan++){let rec=cols[scan]>bcs;if(rec){bc=scan;bcs=cols[scan];}if(scan<4||scan>=N-3){let skip=scan-prev-1;add(rec?18:16,skip?"Gộp "+(skip+1)+" cột":"Xét cột "+(scan+1),(skip?"Đã xét đủ cột "+(prev+2)+" đến "+(scan+1)+". ":"")+"Cột cuối tổng "+cols[scan]+"; cột tốt nhất "+(bc+1)+" tổng "+bcs+".");prev=scan;}}scan=N-1;add(19,"In hàng tốt nhất","Dòng một "+(br+1)+" "+brs+".");add(20,"In cột tốt nhất","Dòng hai "+(bc+1)+" "+bcs+".");return{output:(br+1)+" "+brs+"\n"+(bc+1)+" "+bcs,frames}},
 quiz:[quiz("Hai hàng 2 và 3 cùng tổng bao nhiêu?",19,"Cộng từng hàng."),quiz("Hàng nào được chọn khi hòa?",2,"Chỉ số nhỏ hơn."),quiz("Cột tốt nhất có tổng bao nhiêu?",15,"Cột 2: 5+3+7.")],
 mistake:{wrong:"Dùng >= để đổi hàng hoặc cột tốt nhất.",why:"Khi hòa sẽ chọn chỉ số cuối, sai ưu tiên nhỏ nhất.",input:"3 4\n2 5 1 4\n6 3 8 2\n4 7 3 5",wrongOutput:"3 19\n2 15"},
 challenge:test("2 2\n1 3\n3 1","1 4\n1 4","Mọi tổng hàng và cột đều hòa, chọn 1."),
 tests:[test("3 4\n2 5 1 4\n6 3 8 2\n4 7 3 5","2 19\n2 15","Ví dụ 1."),test("2 3\n10 4 6\n5 12 8","2 25\n2 16","Ví dụ 2."),test("2 2\n1 1\n1 1","1 2\n1 2","Hòa cả hai."),test("2 2\n1 3\n3 1","1 4\n1 4","Hòa."),test("2 2\n1 2\n3 4","2 7\n2 6","Hàng/cột cuối."),test("2 2\n4 3\n2 1","1 7\n1 6","Hàng/cột đầu."),test("3 2\n1 2\n3 1\n2 3","3 5\n1 6","Cột hòa, hàng cuối."),test("2 3\n1 5 1\n2 1 4","1 7\n2 6","Hàng hòa."),test("2 2\n10000 10000\n10000 10000","1 20000\n1 20000","Giá trị max."),test("3 3\n1 2 3\n2 3 1\n3 1 2","1 6\n1 6","Ma trận tổng hòa.")]
};
const lessons={MP070,LH092};if(typeof module==="object"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis)
