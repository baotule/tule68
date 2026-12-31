(function(root){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const txt=(x,y,v,size=16,color='#234b63',anchor='start',weight=700)=>`<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${color}" font-weight="${weight}">${esc(v)}</text>`;
const rect=(x,y,w,h,fill,stroke='none',r=0)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" fill="${fill}" stroke="${stroke}" rx="${r}"/>`;
const bg=(title,sub)=>rect(0,0,640,320,'#edf5fa','none',20)+txt(24,30,title,20)+txt(24,51,sub,13,'#4c6a83');
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const fix=(input,output,why)=>({input,output,why});
function ints(raw,n){const t=raw.trim().split(/\s+/);if(t.length!==n||t.some(x=>!/^\d+$/.test(x)||!Number.isSafeInteger(Number(x))))throw Error('Cần đúng số lượng số nguyên dương.');return t.map(Number);}
const mpCode=`A, B = map(int, input().split())
full = min(A//3, B//3)
A = A-3*full
B = B-3*full
if A >= 2:
    A = A-2
if B >= 2:
    B = B-2
if A >= 1 and B >= 1:
    A = A-1
    B = B-1
A = A%2
B = B%2
print(full)
print(A, B)`;
function marbles(A,B,full,phase,initial){
 let s=bg('Hộp rút bi theo chu kỳ','Thứ tự: 2 xanh → 2 đỏ → 1 xanh + 1 đỏ; thiếu thì bỏ qua.');
 const scale=Math.max(initial[0],initial[1],1);
 for(const [i,v] of [A,B].entries()){const x=24+i*304,fill=i===0?'#68b9df':'#e88a88';s+=rect(x,70,288,154,'#fff','#bed5df',12)+txt(x+12,90,i===0?'BI XANH':'BI ĐỎ',12,'#52778b');
 if(scale<=30){for(let j=0;j<v;j++){const cx=x+30+j%10*25,cy=117+Math.floor(j/10)*26;s+=`<circle cx="${cx}" cy="${cy}" r="10" fill="${fill}" stroke="#839ba6"/><circle cx="${cx-3}" cy="${cy-4}" r="2" fill="#fff" opacity=".7"/>`;}}
 else{s+=txt(x+12,119,'Số bi gộp theo dung lượng ban đầu',11,'#52778b')+rect(x+12,138,264,23,'#e5edf0','none',5)+rect(x+12,138,264*v/scale,23,fill,'none',5);}
 s+=txt(x+12,206,`${v} viên`,22,i===0?'#236483':'#a85455');}
 s+=rect(24,238,592,64,'#dceee6','none',10)+txt(36,256,'CHU KỲ ĐẦY ĐỦ',11,'#52776c')+txt(36,283,full===null?'…':full,24,'#246e61')+txt(604,282,phase,12,'#52778b','end');
 s+=txt(24,316,'Bi gộp bằng thanh tỷ lệ; số bi dư hiển thị chính xác.',11,'#52758b');
 return s;
}
const MP042={
 metric:{key:'full',label:'Số chu kỳ đầy đủ'},
 hook:'Gộp các chu kỳ đủ 3 bước, xử lý một chu kỳ theo đúng thứ tự, rồi rút đôi phần còn lại.',
 concept:[{title:'Chu kỳ đầy đủ',text:'Cả 3 bước cùng thực hiện thì mất đúng 3 bi xanh và 3 bi đỏ.'},{title:'Chu kỳ thiếu bước',text:'Sau gộp, ít nhất một màu còn 0,1 hoặc 2 viên. Cần thử theo thứ tự vì bước rút đôi có thể làm bước cuối không đủ bi.'},{title:'Khi một màu hết',text:'Chỉ còn rút từng đôi màu kia. Cuối cùng mỗi màu còn tối đa một viên và không còn cả hai màu dương.'}],
 strategy:[{title:'Gộp chu kỳ đầy đủ',text:'Màu ít nhóm 3 hơn quyết định số chu kỳ đủ. Trừ 3×full ở cả hai màu.',formula:'full=min(A//3,B//3)'},{title:'Thử đúng ba bước',text:'Nếu đủ 2 xanh thì rút; tiếp theo nếu đủ 2 đỏ thì rút; cuối cùng nếu cả hai màu còn thì rút mỗi màu 1. Ít nhất một màu ban đầu còn ≤2; nếu màu đó còn 2 thì rút hết, nếu 1 thì hoặc màu kia hết sau rút đôi hoặc bước cuối lấy hết màu đó.',formula:'A>=2 → A−=2; B>=2 → B−=2; A>=1 và B>=1 → mỗi màu −1'},{title:'Rút đôi gộp',text:'Lúc này ít nhất một màu đã hết, nên lấy dư chia 2 cho hai màu chính là trạng thái cuối; in số chu kỳ đầy đủ trước.',formula:'A=A%2; B=B%2'}],
 python:mpCode,
 parse(raw){const [A,B]=ints(raw,2);if(A<1||A>1000000000000||B<1||B>1000000000000)throw Error('A, B đều từ 1 đến 10^12.');return {A,B};},
 trace({A,B}){const initial=[A,B];let full=null,frames=[];const add=(line,title,detail,phase)=>frames.push(frame(line,title,detail,{A,B,...(full===null?{}:{full})},marbles(A,B,full,phase,initial)));add(1,'Đọc số bi','Hai màu ban đầu.','Bắt đầu');full=Math.min(Math.floor(A/3),Math.floor(B/3));add(2,'Đếm chu kỳ đủ',`Có ${full} chu kỳ đủ, mỗi chu kỳ dùng 3 bi mỗi màu.`,'Gộp chu kỳ đủ');A-=3*full;add(3,'Trừ bi xanh đã gộp',`Trừ ${3*full} bi xanh.`,'Trừ xanh');B-=3*full;add(4,'Trừ bi đỏ đã gộp',`Trừ ${3*full} bi đỏ.`,'Trừ đỏ');if(A>=2){A-=2;add(6,'Bước 1: rút 2 xanh','Đủ xanh, rút đúng 2 viên.','Rút xanh');}else add(5,'Bước 1: bỏ qua','Không đủ 2 bi xanh.','Bỏ qua xanh');if(B>=2){B-=2;add(8,'Bước 2: rút 2 đỏ','Đủ đỏ, rút đúng 2 viên.','Rút đỏ');}else add(7,'Bước 2: bỏ qua','Không đủ 2 bi đỏ.','Bỏ qua đỏ');if(A>=1&&B>=1){A--;B--;add(11,'Bước 3: rút hai màu','Rút đúng 1 xanh và 1 đỏ.','Rút hai màu');}else add(9,'Bước 3: bỏ qua','Không còn đủ mỗi màu 1 viên.','Bỏ qua bước 3');const oldA=A,oldB=B;A%=2;add(12,'Gộp rút đôi xanh',`Rút gộp ${oldA-A} bi xanh, còn ${A}.`,'Gộp xanh');B%=2;add(13,'Gộp rút đôi đỏ',`Rút gộp ${oldB-B} bi đỏ, còn ${B}.`,'Gộp đỏ');add(15,'In kết quả',`Trọn chu kỳ tiếp theo không rút được viên nào. Dòng 1: ${full}; dòng 2: ${A} ${B}.`,'Dừng máy');return {output:`${full}\n${A} ${B}`,frames};},
 quiz:[{prompt:'Ví dụ 1: một chu kỳ đủ dùng bao nhiêu bi xanh?',answer:'3',why:'2 ở bước 1 và 1 ở bước 3.'},{prompt:'7 xanh, 8 đỏ chạy được bao nhiêu chu kỳ đủ?',answer:'2',why:'min(7//3,8//3)=2.'},{prompt:'Còn 1 xanh, 2 đỏ; bước 2 rút đỏ xong còn bao nhiêu?',answer:'0',why:'Rút 2 đỏ, bước 3 không thể rút hỗn hợp.'}],
 mistake:{wrong:'Gộp chu kỳ đủ rồi lấy A%2,B%2 ngay, không chạy bước hỗn hợp.',why:'Nếu còn 1 xanh và 1 đỏ, bước 3 sẽ rút cả hai.',input:'4 10',wrongOutput:'1\n1 1'},
 challenge:fix('1000000000000 1','0\n1 0','Sau bước 1 xanh còn dương, bước 3 rút 1 mỗi màu, rồi xanh rút đôi còn 1.'),
 tests:[fix('7 8','2\n1 0','Ví dụ gốc 1'),fix('4 10','1\n0 0','Ví dụ gốc 2'),fix('1 1','0\n0 0','Bước 3 rút hết'),fix('1 2','0\n1 0','Đỏ rút đôi trước'),fix('2 1','0\n0 1','Xanh rút đôi trước'),fix('2 2','0\n0 0','Hai bước đôi'),fix('3 3','1\n0 0','Một chu kỳ đủ'),fix('3 4','1\n0 1','Dư đỏ một viên'),fix('4 4','1\n0 0','Dư 1+1 rồi rút hỗn hợp'),fix('1000000000000 1000000000000','333333333333\n0 0','Cả hai max'),fix('1 1000000000000','0\n0 1','Gộp đỏ lớn'),fix('1000000000000 1','0\n1 0','Gộp xanh lớn')]
};
const lhCode=`N = int(input())
odd = (N+1)//2
count = odd*odd
print(count)`;
function grid(N,odd,count,stage){let s=bg('Giao điểm hàng lẻ và cột lẻ','Chỉ tô ô có số hàng lẻ VÀ số cột lẻ.');
 const x=24,y=68,w=236,u=w/N;
 s+=rect(x,y,w,w,'#e4edf0','#b3cbd5');
 if(stage){const path=[];for(let r=0;r<N;r+=2)for(let c=0;c<N;c+=2)path.push(`M${x+c*u} ${y+r*u}h${u}v${u}h${-u}Z`);s+=`<path d="${path.join(' ')}" fill="#8bd1aa"/>`;}
 let path='';for(let i=0;i<=N;i++){path+=`M${x+i*u} ${y}v${w} M${x} ${y+i*u}h${w} `;}s+=`<path d="${path}" fill="none" stroke="#fff" stroke-width="${N>25?.35:1}"/>`;
 if(N<=10)for(let r=0;r<N;r++)for(let c=0;c<N;c++)s+=txt(x+(c+.5)*u,y+(r+.62)*u,`${r+1},${c+1}`,Math.min(12,u*.3),'#315b67','middle');
 s+=rect(278,70,338,65,'#fff','#bed5df',10)+txt(290,90,'SỐ HÀNG LẺ',11,'#52778b')+txt(290,116,odd===null?'…':odd,23,'#236483');
 s+=rect(278,145,338,65,'#fff','#bed5df',10)+txt(290,165,'SỐ CỘT LẺ',11,'#52778b')+txt(290,191,odd===null?'…':odd,23,'#236483');
 s+=rect(278,220,338,73,'#dceee6','none',10)+txt(290,240,'SỐ Ô THỎA CẢ HAI',11,'#52776c')+txt(290,271,count===null?'…':count,25,'#246e61');
 s+=txt(24,317,N>10?'Đúng lưới N×N, ẩn nhãn tọa độ riêng khi kích thước lớn.':'Ô xanh là giao điểm hàng lẻ và cột lẻ, không phải tổng lẻ.',11,'#52758b');return s;}
const LH150={
 metric:{key:'count',label:'Số ô có hàng và cột lẻ'},
 hook:'Đếm số hàng lẻ và số cột lẻ, rồi nhân hai số: mỗi giao điểm là một ô.',
 concept:[{title:'Chỉ số từ 1',text:'Hàng và cột được đánh số 1 đến N, không bắt đầu từ 0.'},{title:'Hai điều kiện đồng thời',text:'Một ô được tính nếu cả hàng lẫn cột đều lẻ, không phải nếu chỉ một điều kiện đúng.'},{title:'Đếm theo giao điểm',text:'Mỗi hàng lẻ gặp mỗi cột lẻ tạo một ô duy nhất.'}],
 strategy:[{title:'Đếm số lẻ',text:'Ghép cặp 1,2 rồi 3,4…; mỗi cặp có một số lẻ, nếu N lẻ còn thêm 1.',formula:'odd=(N+1)//2'},{title:'Ghép hàng và cột',text:'Có odd hàng lẻ, mỗi hàng có odd ô thuộc cột lẻ.',formula:'count=odd*odd'},{title:'In số ô',text:'In đúng một số nguyên; không cần duyệt cả bảng.',formula:'print(count)'}],
 python:lhCode,
 parse(raw){const [N]=ints(raw,1);if(N<1||N>100)throw Error('N từ 1 đến 100.');return {N};},
 trace({N}){let odd=null,count=null,frames=[];const add=(line,title,detail,stage)=>frames.push(frame(line,title,detail,{N,...(odd===null?{}:{odd}),...(count===null?{}:{count})},grid(N,odd,count,stage)));add(1,'Đọc kích thước','Bảng đánh số từ 1.',0);odd=Math.floor((N+1)/2);add(2,'Đếm hàng và cột lẻ',`Có ${odd} hàng lẻ và ${odd} cột lẻ.`,1);count=odd*odd;add(3,'Đếm giao điểm',`${odd} × ${odd} = ${count} ô.`,1);add(4,'In kết quả',`Có đúng ${count} ô.`,1);return {output:String(count),frames};},
 quiz:[{prompt:'Ví dụ 1: số hàng lẻ là bao nhiêu?',answer:'1',why:'Chỉ có hàng 1.'},{prompt:'Số cột lẻ là bao nhiêu?',answer:'1',why:'Chỉ có cột 1.'},{prompt:'Có bao nhiêu ô vừa hàng lẻ vừa cột lẻ?',answer:'1',why:'1×1=1.'}],
 mistake:{wrong:'Đếm ô có tổng hàng và cột lẻ.',why:'Hai số lẻ cộng nhau thành chẵn; đó là điều kiện khác bài.',input:'4',wrongOutput:'8'},
 challenge:fix('99','2500','50 hàng lẻ, 50 cột lẻ.'),
 tests:[fix('1','1','Ví dụ gốc 1'),fix('3','4','Ví dụ gốc 2'),fix('2','1','N chẵn nhỏ nhất'),fix('4','4','N chẵn'),fix('5','9','N lẻ'),fix('6','9','Lặp cùng bình phương'),fix('10','25','N chẵn 10'),fix('11','36','N lẻ 11'),fix('99','2500','N lẻ gần max'),fix('100','2500','N max')]
};
const lessons={MP042,LH150};
if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
