(function(root){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const txt=(x,y,v,size=16,color='#234b63',anchor='start',weight=700)=>`<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${color}" font-weight="${weight}">${esc(v)}</text>`;
const rect=(x,y,w,h,fill,stroke='none',r=0)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" fill="${fill}" stroke="${stroke}" rx="${r}"/>`;
const bg=(title,sub)=>rect(0,0,640,320,'#edf5fa','none',20)+txt(24,30,title,20)+txt(24,51,sub,13,'#4c6a83');
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const fix=(input,output,why)=>({input,output,why});
function integer(raw,max){const t=raw.trim().split(/\s+/);if(t.length!==1||!/^\d+$/.test(t[0])||!Number.isSafeInteger(Number(t[0]))||Number(t[0])<1||Number(t[0])>max)throw Error('Cần một số nguyên từ 1 đến '+max+'.');return Number(t[0]);}
const shCode=`N = int(input())
squares = []
i = 1
while i*i <= N:
    squares.append(i*i)
    i = i+1
checked = 0
found = False
i = 1
while i*i <= N//2 and not found:
    a = i*i
    b = N-a
    checked = checked+1
    if b in squares:
        found = True
    i = i+1
if found:
    print("YES")
else:
    print("NO")`;
function tile(x,y,value,label){
 let s=rect(x,y,282,181,'#fff','#bed5df',12)+txt(x+12,y+20,label,12,'#52778b');
 if(value===null)return s+txt(x+141,y+100,'…',28,'#52778b','middle');
 const k=Math.floor(Math.sqrt(value)),rem=value-k*k,u=108/Math.max(1,k),sx=x+24,sy=y+33;
 s+=rect(sx,sy,108,108,rem?'#f3d3b1':'#a6dbc7','#8fbdaf');
 let path='';for(let i=1;i<k;i++)path+=`M${sx+i*u} ${sy}v108 M${sx} ${sy+i*u}h108 `;
 s+=`<path d="${path}" stroke="#fff" stroke-width="${k>30?.35:1}" fill="none"/>`+txt(sx+54,sy+122,`${k} × ${k}`,13,'#52778b','middle');
 s+=txt(x+153,y+60,value,24,'#246483')+txt(x+153,y+86,rem?`Dư ${rem} ô`:'Vuông khít',14,rem?'#a36c31':'#246e61')+txt(x+153,y+111,rem?'Không chính phương':'Chính phương',11,'#52778b');
 if(rem)s+=txt(x+153,y+135,`${k*k}+ ${rem}`,12,'#52778b');
 s+=txt(x+12,y+171,k>15?'Ô nhỏ theo lưới, nhãn gộp đúng kích thước.':'Phần dư chỉ ghi số, không vẽ thành ô vuông.',10,'#52758b');return s;
}
function squaresScene(N,a,b,checked,found,stage){let s=bg('Hai thẻ số chính phương','Số chính phương dương là số ô lát kín một hình vuông k×k.');
 s+=tile(24,68,a,'THẺ A')+tile(334,68,b,'THẺ B')+txt(320,151,'+',25,'#52778b','middle');
 s+=rect(24,260,592,44,'#dceee6','none',10)+txt(36,286,`N = ${N} · Đã thử: ${checked===null?'…':checked}`,15,'#246e61')+txt(604,287,stage===2?found?'YES':'NO':stage===1&&a!==null?'Đang dò':'Chưa kết luận',20,'#246e61','end');
 return s;}
const SH147={
 metric:{key:'checked',label:'Số cặp đã thử'},
 hook:'Lập danh sách số chính phương dương, thử thẻ trái không vượt N/2 và xem thẻ phải có trong danh sách.',
 concept:[{title:'Số chính phương dương',text:'Một số bằng k×k với k nguyên dương, chẳng hạn 1,4,9,16.'},{title:'Hai thẻ cộng N',text:'Khi chọn a, b xác định duy nhất là N−a.'},{title:'Đổi thứ tự không tạo cặp mới',text:'Chỉ thử a≤b; trường hợp a=b vẫn hợp lệ nếu cả hai chính phương.'}],
 strategy:[{title:'Sinh các hình vuông',text:'Bắt đầu i=1, thêm i*i vào danh sách đến khi vượt N.',formula:'while i*i<=N: squares.append(i*i)'},{title:'Thử thẻ nhỏ',text:'Sinh a=i*i khi a≤N//2 và chưa tìm thấy cặp. Tính b=N−a.',formula:'a≤b; b=N−a'},{title:'Kiểm và dừng',text:'Nếu b trong danh sách thì found=True và không thử cặp tiếp theo. Không có cặp nào thì NO.',formula:'if b in squares: found=True'}],
 python:shCode,
 parse(raw){return{N:integer(raw,5000)};},
 trace({N}){let a=null,b=null,checked=null,found=null,frames=[],squares=[];const add=(line,title,detail,stage)=>frames.push(frame(line,title,detail,{N,a,b,...(checked===null?{}:{checked}),...(found===null?{}:{found})},squaresScene(N,a,b,checked,found,stage)));add(1,'Đọc N','Chưa thử cặp.',0);for(let i=1;i*i<=N;i++)squares.push(i*i);checked=0;found=false;add(9,'Lập danh sách chính phương',`Có ${squares.length} số chính phương dương ≤ N; chưa thử cặp.`,0);let prev=0;for(const v of squares){if(v>N-v)break;a=v;b=N-v;checked++;const ok=squares.includes(b),show=squares.length<=16||checked<=3||checked%6===0||ok||squares[checked]===undefined||squares[checked]>N-squares[checked];if(show){add(13,'Thử cặp',checked-prev>1?`Gộp ${checked-prev} lượt thử từ mốc trước; cặp hiện tại là ${a} và ${b}.`:`Thử ${a} và ${b}.`,1);prev=checked;}if(ok){found=true;add(15,'Đã tìm thấy','Cả hai thẻ đều là số chính phương dương.',2);break;}}add(found?18:20,'In kết quả',found?'Có ít nhất một cặp nên YES.':'Đã thử hết các thẻ nhỏ hợp lệ nên NO.',2);return {output:found?'YES':'NO',frames};},
 quiz:[{prompt:'Ví dụ 1 N=1: có thể chọn hai số nguyên dương cộng bằng 1 không?',answer:'Không',why:'Hai số dương nhỏ nhất là 1 và 1, tổng 2.'},{prompt:'Số 0 có được dùng làm một thẻ không?',answer:'Không',why:'Đề đòi cả hai số dương.'},{prompt:'Ví dụ 1 phải in gì?',answer:'NO',why:'Không có cặp dương nào.'}],
 mistake:{wrong:'Cho phép dùng số chính phương 0.',why:'Cặp (0,1) không hợp lệ vì a phải dương.',input:'1',wrongOutput:'YES'},
 challenge:fix('65','YES','16+49=65; cả hai là số chính phương.'),
 tests:[fix('1','NO','Ví dụ gốc 1'),fix('2','YES','Ví dụ gốc 2'),fix('3','NO','Không có cặp'),fix('4','NO','Không được dùng 0'),fix('5','YES','1+4'),fix('8','YES','4+4'),fix('9','NO','Không được dùng 0'),fix('10','YES','1+9'),fix('25','YES','9+16'),fix('5000','YES','2500+2500'),fix('4999','NO','Biên lớn gần 5000')]
};
const csCode=`N = int(input())
ten = N//10
hundred = N//100
one = ten-hundred
print(one, hundred)`;
function tickets(N,ten,hundred,one,stage){let s=bg('Phân nhóm mã vé theo đuôi số 0','Bội 100 nằm trong bội 10; tách hai nhóm không trùng nhau.');
 const x=24,y=72,w=592;const all=N<=300;let labelCount=0;
 if(all){const n=Math.floor(N/10),u=Math.min(36,Math.floor(552/Math.max(1,Math.min(15,n))));for(let i=1;i<=n;i++){const xx=40+((i-1)%15)*u,yy=87+Math.floor((i-1)/15)*45,v=i*10,kind=v%100===0;s+=rect(xx,yy,u-3,32,stage<2?'#cbdde5':kind?'#e7bb79':'#9bd8c5','none',5)+txt(xx+(u-3)/2,yy+20,v,Math.min(12,(u-3)/2.1),'#24576a','middle');}if(n===0)s+=txt(40,116,'Không có bội 10 trong đoạn.',16);labelCount=n;}
 else{s+=rect(x,y,w,119,'#fff','#bed5df',11)+txt(36,92,'NHÓM BỘI 10 (GỘP)',12,'#52778b');const n=Math.floor(N/10),h=Math.floor(N/100);s+=rect(36,108,568,51,'#cbdde5','none',5);if(stage>=2){s+=rect(36,108,568*(n-h)/n,51,'#9bd8c5','none',5)+rect(36+568*(n-h)/n,108,568*h/n,51,'#e7bb79','none',5);}s+=txt(36,179,'Bề rộng theo số lượng thật; không vẽ vé giả.',11,'#52758b');}
 const cards=[['BỘI 10',ten,'#dcebf8'],['ÍT NHẤT HAI SỐ 0',hundred,'#f3dfbd'],['ĐÚNG MỘT SỐ 0',one,'#dceee6']];
 for(let i=0;i<3;i++){const [label,value,fill]=cards[i],xx=24+i*200;s+=rect(xx,214,192,74,fill,'none',10)+txt(xx+12,232,label,11,'#52778b')+txt(xx+12,263,value===null?'…':value,21,'#246e61');}
 s+=txt(24,312,all?`${labelCount} vé bội 10 thực trong đoạn 1..${N}.`:'Đếm nhóm theo phép chia nguyên, không liệt kê hàng tỷ vé.',11,'#52758b');return s;}
const CS035={
 metric:{key:'one',label:'Vé đúng một số 0'},
 hook:'Đếm bội 10, đếm bội 100, rồi trừ nhóm có ít nhất hai số 0 để được nhóm đúng một số 0.',
 concept:[{title:'Chữ số 0 ở tận cùng',text:'Chỉ xét số 0 liên tiếp từ cuối số, không xét số 0 ở giữa.'},{title:'Bội 10 và bội 100',text:'Tận cùng ít nhất một số 0 là bội 10; ít nhất hai số 0 là bội 100.'},{title:'Tách nhóm',text:'Bội 100 cũng là bội 10; bỏ nhóm này khỏi bội 10 thì còn đúng một số 0.'}],
 strategy:[{title:'Đếm bội 10',text:'Mỗi mười số có một bội 10. Dùng chia nguyên.',formula:'ten=N//10'},{title:'Đếm bội 100',text:'Mỗi một trăm số có một bội 100 (kể cả 1000,10000,…).',formula:'hundred=N//100'},{title:'Trừ phần trùng',text:'Bội 10 trừ bội 100; in số đúng một và ít nhất hai.',formula:'one=ten−hundred; print(one,hundred)'}],
 python:csCode,
 parse(raw){return{N:integer(raw,1000000000000)};},
 trace({N}){let ten=null,hundred=null,one=null,frames=[];const add=(line,title,detail,stage)=>frames.push(frame(line,title,detail,{N,...(ten===null?{}:{ten}),...(hundred===null?{}:{hundred}),...(one===null?{}:{one})},tickets(N,ten,hundred,one,stage)));add(1,'Đọc số vé','Chưa đếm nhóm nào.',0);ten=Math.floor(N/10);add(2,'Đếm bội 10',`Có ${ten} số tận cùng ít nhất một số 0.`,1);hundred=Math.floor(N/100);add(3,'Đếm bội 100',`Trong nhóm trên có ${hundred} số tận cùng ít nhất hai số 0.`,2);one=ten-hundred;add(4,'Trừ phần trùng',`${ten} − ${hundred} = ${one} số đúng một số 0.`,2);add(5,'In hai kết quả',`${one} ${hundred}`,2);return {output:`${one} ${hundred}`,frames};},
 quiz:[{prompt:'Ví dụ 1 N=120: có bao nhiêu bội 10?',answer:'12',why:'120//10=12.'},{prompt:'Có bao nhiêu bội 100?',answer:'1',why:'Chỉ số 100.'},{prompt:'Có bao nhiêu số có đúng một số 0 tận cùng?',answer:'11',why:'12−1=11.'}],
 mistake:{wrong:'In N//10 và N//100, không trừ phần trùng.',why:'Bội 100 đã nằm trong bội 10, nên nhóm đúng một số 0 bị đếm thừa.',input:'120',wrongOutput:'12 1'},
 challenge:fix('1000000000000','90000000000 10000000000','10^11 bội 10, trừ 10^10 bội 100.'),
 tests:[fix('120','11 1','Ví dụ gốc 1'),fix('250','23 2','Ví dụ gốc 2'),fix('1','0 0','N nhỏ nhất'),fix('9','0 0','Trước bội 10'),fix('10','1 0','Bội 10 đầu tiên'),fix('99','9 0','Trước bội 100'),fix('100','9 1','Bội 100 đầu tiên'),fix('101','9 1','Số 0 ở giữa không tính'),fix('110','10 1','Thêm một bội 10'),fix('1000','90 10','1000 thuộc ít nhất hai'),fix('999999999999','90000000000 9999999999','Ngay trước max'),fix('1000000000000','90000000000 10000000000','N tối đa')]
};
const lessons={SH147,CS035};
if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
