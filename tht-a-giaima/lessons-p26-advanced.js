(function(root){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const txt=(x,y,v,size=16,color='#234b63',anchor='start',weight=700)=>`<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${color}" font-weight="${weight}">${esc(v)}</text>`;
const rect=(x,y,w,h,fill,stroke='none',r=0)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" fill="${fill}" stroke="${stroke}" rx="${r}"/>`;
const bg=(title,sub)=>rect(0,0,640,320,'#edf5fa','none',20)+txt(24,30,title,20)+txt(24,51,sub,13,'#4c6a83');
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const fix=(input,output,why)=>({input,output,why});
function ints(raw,n){const t=raw.trim().split(/\s+/);if(t.length!==n||t.some(x=>!/^\d+$/.test(x)||x.length>30))throw Error('Cần đúng số lượng số nguyên không âm.');return t.map(BigInt);}
const ttCode=`N, A, M = map(int, input().split())
total = 0
left = N
cur = A
while left > 0 and cur < M:
    total = total + cur
    left = left - 1
    cur = min(M, cur*2)
total = total + left*M
print(total)
print(left)`;
function trees(N,A,M,cur,left,total,history,stage){
 let s=bg('Kế hoạch trồng cây hằng năm','Mỗi thanh biểu diễn đúng số cây; cây tượng trưng không phải từng cây thật.');
 const y=72,items=history.length>4?[history[0],...history.slice(-3)]:history;
 s+=rect(24,y,592,167,'#fff','#bed5de',11)+txt(38,91,'NĂM ĐÃ TÍNH',11,'#57778b')+txt(602,91,`M = ${M}`,12,'#537c69','end');
 if(items.length===0)s+=txt(38,149,'Chưa cộng năm nào.',17,'#52758b');
 else for(let i=0;i<items.length;i++){const [year,v]=items[i],yy=102+i*28;const w=255*Number(v)/Number(M);s+=txt(38,yy+17,`Năm ${year}`,12,'#52758b')+rect(123,yy,255,21,'#e4eced','none',5)+rect(123,yy,w,21,'#70bd9e','none',5)+txt(390,yy+15,v,14,'#276d59');}
 if(history.length>4)s+=txt(38,230,`Hiện năm đầu và 3 năm gần nhất; đã tính ${history.length} năm dưới trần.`,10,'#52758b');
 if(stage>=2)s+=rect(24,245,180,57,'#dceee6','none',10)+txt(36,262,'NĂM CHẠM TRẦN',10,'#547866')+txt(36,287,left,18,'#236a57');
 else s+=rect(24,245,180,57,'#dcebf8','none',10)+txt(36,262,'NĂM CÒN LẠI',10,'#52778b')+txt(36,287,left===null?'…':left,18,'#265d78');
 s+=rect(215,245,401,57,'#dceee6','none',10)+txt(228,262,'TỔNG CÂY ĐÃ CỘNG',11,'#52776c')+txt(228,288,total===null?'…':total,24,'#246e61');
 if(stage>=2)s+=txt(24,316,`Gộp ${left} năm × ${M} cây/năm.`,11,'#52758b');else s+=txt(24,316,cur===null?`Năm đầu dự kiến ${A} cây.`:`Số cây đang xét: ${cur}`,11,'#52758b');
 return s;
}
const TT041={
 metric:{key:'total',label:'Tổng cây đã cộng'},
 hook:'Chỉ nhân đôi trong các năm chưa đạt trần, sau đó gộp tất cả các năm còn lại bằng một phép nhân.',
 concept:[{title:'Mỗi năm gấp đôi',text:'Năm đầu A, năm sau gấp đôi nhưng không được vượt M.'},{title:'Đạt trần thì giữ nguyên',text:'Khi một năm đã trồng M, tất cả những năm sau cũng trồng đúng M.'},{title:'Hai kết quả',text:'Tổng cây chứa cả năm dưới trần và năm đạt trần; đếm riêng số năm đạt trần.'}],
 strategy:[{title:'Khởi tạo',text:'Chưa cộng cây, còn N năm, năm đầu trồng A.',formula:'total=0; left=N; cur=A'},{title:'Cộng từng năm dưới trần',text:'Chỉ lặp khi còn năm và cur<M. Cộng cur, giảm left, rồi nhân đôi chặn ở M.',formula:'total+=cur; left−=1; cur=min(M,cur*2)'},{title:'Gộp phần còn lại',text:'Khi thoát vòng, mọi năm còn lại đều trồng đúng M (hoặc left=0).',formula:'total+=left*M; print(total); print(left)'}],
 python:ttCode,
 parse(raw){const [N,A,M]=ints(raw,3);if(N<1n||N>1000000000000n||A<1n||A>M||M>1000000000n)throw Error('Cần 1≤N≤10^12 và 1≤A≤M≤10^9.');return {N,A,M};},
 trace({N,A,M}){let total=null,left=null,cur=null,history=[],frames=[];const add=(line,title,detail,stage=0)=>frames.push(frame(line,title,detail,{N:String(N),A:String(A),M:String(M),...(total===null?{}:{total:String(total)}),...(left===null?{}:{left:String(left)}),...(cur===null?{}:{cur:String(cur)})},trees(N,A,M,cur,left,total,history,stage)));add(1,'Đọc kế hoạch','N năm, năm đầu A cây, trần M cây.');total=0n;left=N;cur=A;add(4,'Khởi tạo','Còn đủ N năm, tổng 0.',1);while(left>0n&&cur<M){total+=cur;history.push([N-left+1n,cur]);add(6,'Cộng một năm dưới trần',`Năm ${N-left+1n}: thêm ${cur} cây.`,1);left--;cur=cur*2n>M?M:cur*2n;add(8,'Chuẩn bị năm sau',`Còn ${left} năm; chỉ tiêu mới ${cur} cây.`,1);}total+=left*M;add(9,'Gộp các năm đạt trần',left===0n?'Đã hết năm; không cộng thêm.':`Thêm ${left} × ${M} = ${left*M} cây.`,2);add(11,'In hai kết quả',`Tổng ${total} cây; có ${left} năm đạt trần.`,2);return {output:`${total}\n${left}`,frames};},
 quiz:[{prompt:'Ví dụ 1: năm thứ hai trồng bao nhiêu cây?',answer:'6',why:'3×2=6, chưa vượt 10.'},{prompt:'Năm thứ ba trồng bao nhiêu cây?',answer:'10',why:'6×2=12 vượt 10, chặn ở 10.'},{prompt:'Sau hai năm dưới trần, còn bao nhiêu năm đạt trần?',answer:'3',why:'5−2=3 năm.'}],
 mistake:{wrong:'Cứ nhân đôi mà không chặn tại M.',why:'Số cây mỗi năm không vượt M; tổng 3+6+12+24+48 sai.',input:'5 3 10',wrongOutput:'93\n0'},
 challenge:fix('1000000000000 1 1','1000000000000\n1000000000000','Ngay năm đầu đạt trần, gộp tất cả các năm.'),
 tests:[fix('5 3 10','39\n3','Ví dụ gốc 1'),fix('4 2 8','22\n2','Ví dụ gốc 2'),fix('1 1 2','1\n0','N=1 dưới trần'),fix('1 2 2','2\n1','N=1 đạt trần'),fix('3 2 10','14\n0','Chưa chạm trần'),fix('3 2 8','14\n1','Chạm trần năm cuối'),fix('3 3 10','19\n1','Vượt trần năm cuối'),fix('5 5 5','25\n5','Mọi năm đạt trần'),fix('1000000000000 1000000000 1000000000','1000000000000000000000\n1000000000000','Tổng 10^21 chính xác'),fix('1000000000000 1 1000000000','999999999971073741823\n999999999970','30 năm dưới trần rồi gộp'),fix('2 5 6','11\n1','Tăng vượt trần ngay năm 2')]
};
const shCode=`N = int(input())
def product(x):
    p = 1
    while x > 0:
        p = p * (x % 10)
        x = x // 10
    return p
count = 0
for a in range(1, N//2 + 1):
    b = N - a
    p1 = product(a)
    p2 = product(b)
    if p1 > 0 and p1 == p2:
        count = count + 1
print(count)`;
function cards(N,a,b,p1,p2,count,stage){
 let s=bg('Kiểm tra hai thẻ số','Cặp chỉ xét một lần với a ≤ b; tích 0 nghĩa là có chữ số 0.');
 s+=rect(24,69,282,151,'#fff','#bfd4df',12)+rect(334,69,282,151,'#fff','#bfd4df',12);
 const one=(x,num,p,label)=>{let r=txt(x+12,90,label,12,'#55778a');if(num===null)return r+txt(x+141,143,'…',30,'#52778b','middle');const d=String(num).split(''),u=Math.min(48,240/d.length),left=x+(282-u*d.length)/2;
 for(let i=0;i<d.length;i++){r+=rect(left+i*u+3,103,u-6,46,d[i]==='0'?'#f8d5be':'#dcebf8','none',6)+txt(left+(i+.5)*u,133,d[i],22,d[i]==='0'?'#a35c37':'#236483','middle');}
 r+=txt(x+141,172,`${num}`,14,'#53778b','middle')+txt(x+141,199,p===null?'Tích: …':`${d.join(' × ')} = ${p}`,17,'#236483','middle');return r};
 s+=one(24,a,p1,'THẺ A')+one(334,b,p2,'THẺ B');
 s+=txt(320,152,'+',25,'#4c788a','middle')+txt(320,239,`N = ${N}`,18,'#286e7a','middle');
 s+=rect(24,250,592,52,stage>=3&&p1>0&&p1===p2?'#dceee6':'#e2ebf2','none',10);
 const verdict=stage<3?'Chưa kết luận':p1===0||p2===0?'Loại: chứa chữ số 0':p1===p2?'Hợp lệ: hai tích bằng nhau':'Loại: hai tích khác nhau';
 s+=txt(36,272,verdict,15,'#345f72')+txt(604,287,count===null?'…':`Đếm: ${count}`,20,'#246d61','end');
 return s;
}
const prod=x=>String(x).split('').reduce((p,d)=>p*Number(d),1);
const SH141={
 metric:{key:'count',label:'Số cặp hợp lệ'},
 hook:'Thử thẻ a từ 1 đến N//2; thẻ b=N−a. Chỉ đếm khi cả hai tích chữ số bằng nhau và khác 0.',
 concept:[{title:'Mỗi cặp chỉ thử một lần',text:'Vì a≤b, nếu thử a>N//2 thì sẽ lặp lại cặp theo thứ tự ngược.'},{title:'Tích chữ số',text:'Nhân các chữ số, không phải nhân hai thẻ. 21 có tích 2×1=2.'},{title:'Cấm chữ số 0',text:'Tích chữ số bằng 0 khi có ít nhất một chữ số 0. Hai tích bằng 0 vẫn bị loại.'}],
 strategy:[{title:'Duyệt thẻ trái',text:'Duyệt a nguyên dương tới N//2, cả a=b cũng tính một lần.',formula:'b=N−a'},{title:'Tính tích hai thẻ',text:'Lấy hàng đơn vị x%10, nhân vào p, bỏ chữ số cuối bằng x//10; lặp tới hết.',formula:'p=1; p*=x%10; x//=10'},{title:'Kiểm điều kiện',text:'Chỉ tăng đếm nếu tích thứ nhất dương và bằng tích thứ hai.',formula:'if p1>0 and p1==p2: count+=1'}],
 python:shCode,
 parse(raw){const [N]=ints(raw,1);if(N<1n||N>1500n)throw Error('N phải từ 1 đến 1500.');return {N:Number(N)};},
 trace({N}){let count=null,a=null,b=null,p1=null,p2=null,frames=[];const add=(line,title,detail,stage)=>frames.push(frame(line,title,detail,{N,a,b,p1,p2,...(count===null?{}:{count})},cards(N,a,b,p1,p2,count,stage)));add(1,'Đọc tổng N','Hai thẻ phải có tổng đúng N.',0);count=0;add(8,'Khởi tạo đếm','Chưa có cặp nào được xác nhận.',0);let prev=0;
 for(let i=1;i<=Math.floor(N/2);i++){a=i;b=N-i;p1=prod(a);p2=prod(b);const show=Math.floor(N/2)<=12||i<=3||i===Math.floor(N/2)||i%Math.ceil(Math.floor(N/2)/12)===0;if(show){add(12,'Nhân chữ số hai thẻ',i-prev>1?`Gộp ${i-prev} lượt từ mốc trước, đây là tích thật của cặp đang xét.`:`Thử ${a} và ${b}.`,2);}
 const ok=p1>0&&p1===p2;if(ok)count++;if(show){add(ok?14:13,ok?'Đếm cặp hợp lệ':'Không đếm cặp',ok?`Cộng 1, tổng ${count}.`:p1===0||p2===0?'Có chữ số 0.':'Hai tích khác nhau.',3);prev=i;}}
 add(15,'In số cặp',`Có đúng ${count} cặp.`,a===null?0:3);return {output:String(count),frames};},
 quiz:[{prompt:'Ví dụ 1 N=2: chỉ cần thử a đến bao nhiêu?',answer:'1',why:'2//2=1.'},{prompt:'Nếu a=1 thì b bằng bao nhiêu?',answer:'1',why:'2−1=1.'},{prompt:'Cặp (1,1) được đếm mấy lần?',answer:'1',why:'Hai tích là 1, đều không có số 0; a=b vẫn hợp lệ một lần.'}],
 mistake:{wrong:'Không kiểm tra chữ số 0, chỉ so hai tích.',why:'Cặp (10,10) có hai tích bằng 0 nhưng bị loại.',input:'20',wrongOutput:'2'},
 challenge:fix('11','0','Cặp (1,10) bị loại do chữ số 0, các cặp còn lại có tích khác nhau.'),
 tests:[fix('2','1','Ví dụ gốc 1'),fix('12','2','Ví dụ gốc 2'),fix('1','0','Không có cặp dương'),fix('3','0','Không có cặp bằng tích'),fix('4','1','Cặp bằng nhau'),fix('10','1','5+5'),fix('20','1','10+10 bị loại; 5+15 hợp lệ'),fix('22','2','6+16 và 11+11'),fix('30','1','15+15 hợp lệ'),fix('1500','3','N tối đa')]
};
const lessons={TT041,SH141};
if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
