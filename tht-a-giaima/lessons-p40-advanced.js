(function(root){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const txt=(x,y,v,size=16,color='#234b63',anchor='start',weight=700)=>`<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${color}" font-weight="${weight}">${esc(v)}</text>`;
const rect=(x,y,w,h,fill,stroke='none',r=0)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" fill="${fill}" stroke="${stroke}" rx="${r}"/>`;
const bg=(title,sub)=>rect(0,0,640,320,'#edf5fa','none',20)+txt(24,30,title,20)+txt(24,51,sub,13,'#4c6a83');
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const fix=(input,output,why)=>({input,output,why});
function ints(raw,n){const t=raw.trim().split(/\s+/);if(t.length!==n||t.some(x=>!/^\d+$/.test(x)||!Number.isSafeInteger(Number(x))))throw Error('Cần đúng số lượng số nguyên dương.');return t.map(Number);}
const lhCode=`N = int(input())
points = 4*N
print(points)`;
function perimeter(N,points){
 let s=bg('Đếm giao điểm trên chu vi','Mỗi cạnh N khoảng đơn vị, có N+1 điểm kể cả hai đầu.');
 const x=31,y=73,w=228,u=w/N;
 s+=rect(x,y,w,w,'#fff','#bed5df',3);
 if(N<=24){let path='';for(let i=0;i<=N;i++)path+=`M${x+i*u} ${y}v${w} M${x} ${y+i*u}h${w} `;s+=`<path d="${path}" stroke="#c8dce4" stroke-width="1" fill="none"/>`;for(let i=0;i<=N;i++)for(let j=0;j<=N;j++)if(i===0||j===0||i===N||j===N)s+=`<circle cx="${x+j*u}" cy="${y+i*u}" r="${N<10?5:2.8}" fill="${points!==null?'#2b9d82':'#a8c3d3'}"/>`;}
 else {s+=txt(x+w/2,y+w/2-4,`${N} × ${N} ô`,18,'#52778b','middle')+txt(x+w/2,y+w/2+16,'Gộp lưới lớn',12,'#52778b','middle');for(const [cx,cy] of [[x,y],[x+w,y],[x,y+w],[x+w,y+w]])s+=`<circle cx="${cx}" cy="${cy}" r="5" fill="#2b9d82"/>`;}
 if(points!==null)s+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M ${x} ${y} H ${x+w} V ${y+w} H ${x} Z" fill="none" stroke="#2b9d82" stroke-width="2"/>`;
 s+=rect(281,73,335,64,'#fff','#bed5df',11)+txt(293,92,'MỖI CẠNH KỂ CẢ GÓC',11,'#52778b')+txt(293,120,points===null?'…':`${N+1} điểm`,22,'#236483');
 s+=rect(281,148,335,65,'#dcebf8','none',11)+txt(293,167,'TRỪ 4 GÓC BỊ ĐẾM HAI LẦN',11,'#52778b')+txt(293,195,points===null?'…':`4 × ${N+1} − 4`,21,'#236483');
 s+=rect(281,224,335,77,'#dceee6','none',11)+txt(293,244,'SỐ GIAO ĐIỂM BIÊN',11,'#52776c')+txt(293,275,points===null?'…':points,26,'#246e61');
 s+=txt(24,317,N<=24?'Chấm xanh là điểm biên, không phải ô trên biên.':'Lưới gộp: mỗi cạnh có đúng N khoảng; không tạo điểm giả.',11,'#52758b');return s;
}
const LH229={
 metric:{key:'points',label:'Số điểm biên'},
 hook:'Một cạnh N khoảng có N+1 điểm; bốn góc bị tính hai lần nên phải trừ 4.',
 concept:[{title:'Khoảng và điểm',text:'Một cạnh có N khoảng đơn vị thì có N+1 giao điểm kể cả hai đầu.'},{title:'Bốn cạnh',text:'Đếm cả hai đầu của từng cạnh sẽ đếm mỗi góc hai lần.'},{title:'Chỉ điểm trên biên',text:'Đếm giao điểm chu vi, không đếm các ô vuông hay điểm ở bên trong.'}],
 strategy:[{title:'Đếm từng cạnh',text:'Mỗi cạnh có N+1 điểm, nếu cộng 4 cạnh có 4(N+1).',formula:'4*(N+1)'},{title:'Bỏ trùng góc',text:'Có đúng bốn góc mỗi góc bị thừa một lần.',formula:'4*(N+1)−4'},{title:'Rút gọn và in',text:'Rút gọn biểu thức cho 4N, hoặc đi một vòng mỗi cạnh tính đầu, bỏ điểm cuối.',formula:'points=4*N'}],
 python:lhCode,
 parse(raw){const [N]=ints(raw,1);if(N<1||N>1000)throw Error('N phải từ 1 đến 1000.');return {N};},
 trace({N}){let points=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N,...(points===null?{}:{points})},perimeter(N,points)));add(1,'Đọc bậc N','Lưới có N khoảng trên mỗi cạnh.');points=4*N;add(2,'Đếm không trùng góc',`4 × ${N+1} − 4 = ${points} giao điểm.`);add(3,'In số điểm',`Có đúng ${points} điểm trên biên.`);return {output:String(points),frames};},
 quiz:[{prompt:'Ví dụ 1 N=1: một cạnh có mấy điểm kể cả góc?',answer:'2',why:'Một khoảng có hai đầu.'},{prompt:'Bốn cạnh cộng lại sẽ đếm thừa mấy góc?',answer:'4',why:'Mỗi góc nằm ở hai cạnh.'},{prompt:'Số điểm biên thực sự là bao nhiêu?',answer:'4',why:'4×2−4=4.'}],
 mistake:{wrong:'Cộng 4(N+1) không trừ góc trùng.',why:'Mỗi góc đã được đếm hai lần.',input:'2',wrongOutput:'12'},
 challenge:fix('1000','4000','Một nghìn khoảng mỗi cạnh; 4×1000 điểm biên.'),
 tests:[fix('1','4','Ví dụ gốc 1'),fix('2','8','Ví dụ gốc 2'),fix('3','12','Ba khoảng'),fix('4','16','Bốn khoảng'),fix('5','20','N lẻ'),fix('10','40','N=10'),fix('24','96','Biên hình lưới chi tiết'),fix('25','100','Lưới gộp'),fix('999','3996','Gần max'),fix('1000','4000','Max N')]
};
const tuCode=`A, B, C = map(int, input().split())
b_new = min(B, C-1)
a_new = min(A, b_new-1)
removed = (A-a_new) + (B-b_new)
print(removed)`;
function warehouses(A,B,C,bNew,aNew,removed){
 let s=bg('Giữ nhiều nhất, lấy bớt ít nhất','Chỉ lấy bớt; không chuyển bao qua lại. Cuối cùng A′ < B′ < C′.');
 const base=[A,B,C],ret=[aNew,bNew,C],max=Math.max(...base);
 for(let i=0;i<3;i++){const x=24+i*200,v=base[i],n=ret[i];s+=rect(x,71,192,164,'#fff','#bed5df',11)+txt(x+12,91,`KHO ${['A','B','C'][i]}`,12,'#52778b')+txt(x+12,115,`Ban đầu ${v}`,String(v).length>10?12:16,'#236483');
 s+=rect(x+12,128,168,30,'#e5edf0','none',4)+rect(x+12,128,168*v/max,30,n===null?'#9bb9cd':'#e5b77d','none',4);
 if(n!==null){s+=rect(x+12,128,168*n/max,30,'#86caa8','none',4);s+=txt(x+12,180,`Giữ ${n}`,String(n).length>10?12:16,'#246e61')+txt(x+12,207,`Lấy ${v-n}`,String(v-n).length>10?12:16,'#9c6b34');}
 else s+=txt(x+12,195,'Chưa chọn số giữ',12,'#52778b');}
 s+=rect(24,246,592,55,'#dceee6','none',10)+txt(36,264,'TỔNG BAO LẤY ÍT NHẤT',11,'#52776c')+txt(604,286,removed===null?'…':removed,24,'#246e61','end');
 s+=txt(24,316,'Thanh tỉ lệ gộp theo số bao thật. Xanh: giữ · Cam: lấy.',11,'#52758b');return s;}
const TU016={
 metric:{key:'removed',label:'Số bao lấy ít nhất'},
 hook:'Giữ nguyên kho C, làm lớn nhất có thể kho B nhỏ hơn C, rồi làm lớn nhất có thể kho A nhỏ hơn B.',
 concept:[{title:'Không chuyển hoặc thêm',text:'Mỗi kho sau cùng không thể có nhiều hơn số ban đầu.'},{title:'Tăng dần chặt',text:'A′ nhỏ hơn B′ ít nhất 1, B′ nhỏ hơn C′ ít nhất 1. Mỗi kho giữ ít nhất 1 bao.'},{title:'Giữ lớn nhất để lấy ít nhất',text:'C′ tăng tới C chỉ mở rộng lựa chọn kho trước, không làm mất tính hợp lệ. Khi C′=C, B′ tối đa là min(B,C−1), và A′ tối đa là min(A,B′−1).'}],
 strategy:[{title:'Giữ C nguyên',text:'Nếu bớt C thì giới hạn cho B càng chặt, không thể giúp giữ thêm gạo ở hai kho trước.',formula:"C′=C"},{title:'Chọn B rồi A',text:'Chọn số lớn nhất còn cho phép; vì B≥2 và C≥3 nên B′≥2 và A′≥1.',formula:"B′=min(B,C−1); A′=min(A,B′−1)"},{title:'Cộng lượng lấy bớt',text:'Tất cả phương án đều có C′≤C, B′≤b_new và A′≤a_new; phương án này đạt cả ba cận nên giữ tổng lớn nhất, tức lấy ít nhất.',formula:'removed=(A−a_new)+(B−b_new)'}],
 python:tuCode,
 parse(raw){const [A,B,C]=ints(raw,3);if(A<1||B<2||C<3||A>1000000000000||B>1000000000000||C>1000000000000)throw Error('A≥1, B≥2, C≥3 và cả ba ≤10^12.');return {A,B,C};},
 trace({A,B,C}){let bNew=null,aNew=null,removed=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{A,B,C,...(bNew===null?{}:{b_new:bNew}),...(aNew===null?{}:{a_new:aNew}),...(removed===null?{}:{removed})},warehouses(A,B,C,bNew,aNew,removed)));add(1,'Đọc ba kho','Giữ C nguyên vì giảm C không giúp hai kho trước.');bNew=Math.min(B,C-1);add(2,'Chọn kho B',`Kho B giữ tối đa ${bNew}, vẫn nhỏ hơn ${C}.`);aNew=Math.min(A,bNew-1);add(3,'Chọn kho A',`Kho A giữ tối đa ${aNew}, vẫn nhỏ hơn ${bNew}.`);removed=A-aNew+B-bNew;add(4,'Cộng lượng lấy bớt',`(${A}−${aNew}) + (${B}−${bNew}) = ${removed} bao.`);add(5,'In đáp số',`Ít nhất ${removed} bao.`);return {output:String(removed),frames};},
 quiz:[{prompt:'Ví dụ 1: kho C nên giữ bao nhiêu?',answer:'6',why:'Giữ nguyên kho cuối giúp giữ nhiều nhất ở kho trước.'},{prompt:'Kho B giữ tối đa bao nhiêu?',answer:'5',why:'min(8,6−1)=5.'},{prompt:'Tổng lấy ra là bao nhiêu?',answer:'9',why:'B lấy 3, A giữ 4 nên lấy 6; cộng 9.'}],
 mistake:{wrong:'Sắp xếp lại giá trị ba kho, coi như có thể đổi kho.',why:'Đề không cho chuyển bao giữa kho; với 10,8,6 phải lấy bớt chứ không đổi thứ tự.',input:'10 8 6',wrongOutput:'0'},
 challenge:fix('1000000000000 1000000000000 3','1999999999997','Kho C=3, B giữ 2, A giữ 1.'),
 tests:[fix('10 8 6','9','Ví dụ gốc 1'),fix('7 4 5','4','Ví dụ gốc 2'),fix('1 2 3','0','Đã tăng dần'),fix('3 2 3','2','B giữ 2, A giữ 1'),fix('1 3 3','1','Chỉ giảm B'),fix('8 9 10','0','Đã hợp lệ'),fix('5 5 5','3','Ba kho bằng nhau'),fix('8 2 10','7','B nhỏ, giảm A'),fix('1 1000000000000 3','999999999998','B giảm mạnh'),fix('1000000000000 1000000000000 1000000000000','3','Ba kho max'),fix('1000000000000 1000000000000 3','1999999999997','Max lấy bớt')]
};
const lessons={LH229,TU016};
if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
