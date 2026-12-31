(function(root){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const txt=(x,y,v,size=16,color='#234b63',anchor='start',weight=700)=>`<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${color}" font-weight="${weight}">${esc(v)}</text>`;
const rect=(x,y,w,h,fill,stroke='none',r=0)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" fill="${fill}" stroke="${stroke}" rx="${r}"/>`;
const bg=(title,sub)=>rect(0,0,640,320,'#edf5fa','none',20)+txt(24,30,title,20)+txt(24,51,sub,13,'#4c6a83');
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const fix=(input,output,why)=>({input,output,why});
function ints(raw,n){const t=raw.trim().split(/\s+/);if(t.length!==n||t.some(x=>!/^\d+$/.test(x)||!Number.isSafeInteger(Number(x))))throw Error('Cần đúng số lượng số nguyên dương.');return t.map(Number);}
const csCode=`K = int(input())
d = 1
start = 2
count = 4
while K > d*count:
    K = K-d*count
    d = d+1
    start = 10**(d-1)
    count = 45*10**(d-2)
offset = K-1
num = start + 2*(offset//d)
index = offset%d
print(str(num)[index])`;
function tape(K0,K,d,start,count,offset,num,index,stage){
 let s=bg('Băng số chẵn — định vị theo nhóm','Không sinh cả băng; nhóm theo số chữ số, rồi chọn đúng số và chữ số.');
 s+=rect(24,70,592,58,'#fff','#bed5df',12)+txt(36,88,'VỊ TRÍ GỐC',11,'#52778b')+txt(36,113,K0,22)+txt(604,88,'VỊ TRÍ TRONG NHÓM CÒN LẠI',11,'#52778b','end')+txt(604,113,K,22,'#246e61','end');
 s+=rect(24,141,592,62,'#dcebf8','none',10)+txt(36,159,'NHÓM ĐANG XÉT',11,'#52778b')+txt(36,185,d===null?'…':`${d} chữ số · đầu nhóm ${start}`,16,'#236483')+txt(604,185,count===null?'…':`${count} số`,16,'#236483','end');
 s+=rect(24,216,592,83,'#fff','#bed5df',10)+txt(36,234,num===null?'SỐ CHỨA VỊ TRÍ CẦN TÌM':'CHỮ SỐ TRONG SỐ CHẴN ĐÍCH',11,'#52778b');
 if(num!==null){const digits=String(num).split(''),u=Math.min(43,550/digits.length),x=36;for(let i=0;i<digits.length;i++){s+=rect(x+i*u,243,u-4,36,i===index?'#e9bd76':'#dceee6','none',5)+txt(x+i*u+(u-4)/2,267,digits[i],20,i===index?'#94652c':'#246e61','middle');}s+=txt(36,294,index===null?`Số ${num}`:`Chữ số thứ ${index+1} trong số ${num}`,11,'#52778b');}
 else s+=txt(36,269,offset===null?'Chưa xác định số.':`Độ lệch 0-based = ${offset}`,15,'#52778b');
 s+=txt(24,316,'Mỗi ô chữ số hiển thị dữ liệu thật, không tạo số giả.',11,'#52758b');return s;
}
const CS087={
 metric:{key:'K',label:'Vị trí còn lại'},
 hook:'Bỏ từng nhóm số chẵn cùng độ dài cho tới nhóm chứa K. Chia độ lệch để biết số và chữ số.',
 concept:[{title:'Dãy số chẵn dương',text:'Băng bắt đầu 2468, không gồm số 0. Các số được nối không có dấu cách.'},{title:'Nhóm độ dài',text:'Nhóm một chữ số có 4 số. Nhóm d≥2 bắt đầu ở 10^(d−1), có 45×10^(d−2) số chẵn.'},{title:'Độ lệch trong nhóm',text:'Đổi K về chỉ số 0 rồi chia cho d; thương tìm số chẵn, dư tìm chữ số bên trong số ấy.'}],
 strategy:[{title:'Khởi đầu nhóm một chữ số',text:'d=1, start=2, count=4; số chữ số nhóm là d×count.',formula:'d=1; start=2; count=4'},{title:'Bỏ nhóm đã qua',text:'Nếu K lớn hơn số chữ số nhóm, trừ đi nhóm và chuyển sang nhóm dài thêm một chữ số. Nếu K đúng bằng độ dài nhóm thì vẫn thuộc nhóm này.',formula:'K-=d*count; d+=1; start=10^(d−1); count=45*10^(d−2)'},{title:'Tìm số và chữ số',text:'Đổi K thành offset=K−1. Mỗi số dài d ký tự nên số thứ offset//d từ đầu nhóm là start+2×(offset//d).',formula:'num=start+2*(offset//d); index=offset%d; str(num)[index]'}],
 python:csCode,
 parse(raw){const [K]=ints(raw,1);if(K<1||K>1000000000000000)throw Error('K phải từ 1 đến 10^15.');return {K};},
 trace({K}){const K0=K;let k=BigInt(K),d=null,start=null,count=null,offset=null,num=null,index=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{K:String(k),originalK:String(K0),...(d===null?{}:{d,digits:d}),...(start===null?{}:{start:String(start)}),...(count===null?{}:{count:String(count)}),...(offset===null?{}:{offset:String(offset)}),...(num===null?{}:{num:String(num)}),...(index===null?{}:{index})},tape(K0,k,d,start,count,offset,num,index)));add(1,'Đọc vị trí','K đánh số từ 1.');d=1;start=2n;count=4n;add(4,'Nhóm đầu tiên','2,4,6,8 có đúng 4 chữ số.');while(k>BigInt(d)*count){const skip=BigInt(d)*count;k-=skip;add(6,'Bỏ qua nhóm',`Trừ ${skip} chữ số; vị trí còn lại ${k}.`);d++;start=10n**BigInt(d-1);count=45n*10n**BigInt(d-2);add(9,'Chuyển sang nhóm mới',`Nhóm ${d} chữ số, có ${count} số chẵn.`);}offset=k-1n;add(10,'Đổi sang chỉ số 0',`offset=${offset}.`);num=start+2n*(offset/BigInt(d));add(11,'Tìm số chẵn đích',`Số chứa chữ số cần tìm là ${num}.`);index=Number(offset%BigInt(d));add(12,'Tìm ô chữ số',`Chữ số ở vị trí ${index+1} của số ${num}.`);add(13,'In chữ số',`Kết quả ${String(num)[index]}.`);return {output:String(num)[index],frames};},
 quiz:[{prompt:'Ví dụ 1 K=10: nhóm 1 chữ số có bao nhiêu ký tự?',answer:'4',why:'Băng 2468 gồm bốn ký tự.'},{prompt:'Sau khi bỏ nhóm đầu, vị trí trong nhóm 2 chữ số là bao nhiêu?',answer:'6',why:'10−4=6.'},{prompt:'Nhóm 2 chữ số bắt đầu 10; ký tự thứ 6 thuộc số nào?',answer:'14',why:'101214; ký tự cuối là 4.'}],
 mistake:{wrong:'Đếm cả 0 là một số chẵn dương ở đầu băng.',why:'Dãy bắt đầu ở 2, không phải 0.',input:'1',wrongOutput:'0'},
 challenge:fix('1000000000000000','0','Tìm vị trí bằng nhóm, không sinh băng dài.'),
 tests:[fix('10','4','Ví dụ gốc 1'),fix('14','8','Ví dụ gốc 2'),fix('1','2','Đầu băng'),fix('4','8','Cuối nhóm 1 chữ số'),fix('5','1','Đầu nhóm 2 chữ số'),fix('6','0','Chữ số thứ hai của 10'),fix('94','8','Cuối nhóm 2 chữ số là 98'),fix('95','1','Đầu nhóm 3 chữ số là 100'),fix('96','0','Chữ số thứ hai của 100'),fix('1444','8','Cuối nhóm 3 chữ số'),fix('1445','1','Đầu nhóm 4 chữ số'),fix('1000000000000000','0','K cực đại')]
};
const dsCode=`N = int(input())
a = list(map(int, input().split()))
total = 0
for x in a:
    while x % 2 == 0:
        x = x//2
    digit = x%10
    total = total+digit
print(total)`;
function oddScene(original,x,index,N,digit,total,stage){
 let s=bg('Mỗi số về lẻ rồi lấy hàng đơn vị','Chia 2 khi còn chẵn; gặp số lẻ thì dừng ngay.');
 s+=rect(24,70,592,58,'#fff','#bed5df',12)+txt(36,89,'PHẦN TỬ ĐANG XÉT',11,'#52778b')+txt(36,114,index===null?'…':`${index} / ${N}`,22)+txt(604,89,'SỐ BAN ĐẦU',11,'#52778b','end')+txt(604,114,original===null?'…':original,22,'#246e61','end');
 s+=rect(24,141,592,72,'#dcebf8','none',10)+txt(36,160,'GIÁ TRỊ HIỆN TẠI',11,'#52778b');s+=txt(36,192,x===null?'…':x,24,'#236483');s+=txt(604,192,x===null?'':x%2===0?'Còn chẵn → chia 2':'Đã lẻ → dừng',15,'#52778b','end');
 s+=rect(24,225,292,76,'#fff','#bed5df',10)+txt(36,244,'CHỮ SỐ HÀNG ĐƠN VỊ',11,'#52778b')+txt(36,282,digit===null?'…':digit,24,'#236483');
 s+=rect(324,225,292,76,'#dceee6','none',10)+txt(336,244,'TỔNG ĐÃ CỘNG',11,'#52776c')+txt(336,282,total===null?'…':total,24,'#246e61');
 s+=txt(24,316,stage===2?'Đã gộp các lượt bị ẩn, tổng vẫn theo mọi phần tử thật.':'Mỗi lần chia và mỗi chữ số đều từ dữ liệu thật.',11,'#52758b');return s;
}
const DS168={
 metric:{key:'total',label:'Tổng hàng đơn vị'},
 hook:'Duyệt từng số; cứ chia 2 khi chẵn, rồi lấy chữ số cuối của số lẻ vừa thu được.',
 concept:[{title:'Chẵn chia hết cho 2',text:'Dùng x%2 để nhận ra số chẵn; x//2 không sinh số lẻ thập phân.'},{title:'Dừng ở số lẻ',text:'Không chia tiếp nếu số đã lẻ. Số nguyên dương cuối cùng luôn ít nhất là 1.'},{title:'Chỉ lấy chữ số cuối',text:'Hàng đơn vị của số lẻ là x%10, không phải toàn bộ x.'}],
 strategy:[{title:'Khởi tạo tổng',text:'Đọc N và dãy, đặt tổng bằng 0.',formula:'total=0'},{title:'Chia từng số tới lẻ',text:'Trong vòng lặp, chia 2 khi x còn chẵn. Số ban đầu lẻ giữ nguyên.',formula:'while x%2==0: x=x//2'},{title:'Lấy hàng đơn vị và cộng',text:'Lấy x%10 sau khi đã về số lẻ, cộng vào tổng, rồi in cuối cùng.',formula:'digit=x%10; total+=digit'}],
 python:dsCode,
 parse(raw){const t=raw.trim().split(/\s+/);const a=ints(raw,t.length);const N=a[0];if(N<1||N>100000||a.length!==N+1||a.slice(1).some(x=>x<1||x>1000000))throw Error('Kiểm tra N và số liệu dãy theo đề.');return {N,a:a.slice(1)};},
 trace({N,a}){let total=null,x=null,original=null,index=null,digit=null,frames=[];const add=(line,title,detail,stage)=>frames.push(frame(line,title,detail,{N,original,x,index,digit,...(total===null?{}:{total})},oddScene(original,x,index,N,digit,total,stage)));add(2,'Đọc dãy','Chưa xử lý phần tử nào.',0);total=0;add(3,'Khởi tạo tổng','Tổng ban đầu bằng 0.',0);let prev=0;for(let i=0;i<N;i++){index=i+1;original=x=a[i];digit=null;const show=N<=8||i<3||i===N-1||i%Math.ceil(N/10)===0;if(show)add(4,'Chọn phần tử',index-prev>1?`Đã xử lý ${index-prev-1} phần tử giữa hai mốc; đây là phần tử ${index}.`:`Đọc giá trị ${x}.`,index-prev>1?2:0);let divisions=0;while(x%2===0){x/=2;divisions++;if(show&&(divisions<=3||x%2===1))add(6,'Chia đôi',`Sau ${divisions} lần chia, x=${x}.`,0);}digit=x%10;if(show)add(7,'Lấy hàng đơn vị',`Số lẻ cuối ${x}, lấy ${digit}.`,0);total+=digit;if(show){add(8,'Cộng vào tổng',`Cộng ${digit}, tổng tới phần tử ${index} bằng ${total}.`,index-prev>1?2:0);prev=index;}}
 add(9,'In tổng',`Tổng hàng đơn vị của mọi số lẻ cuối là ${total}.`,2);return {output:String(total),frames};},
 quiz:[{prompt:'Ví dụ 1: 8 chia 2 mấy lần mới lẻ?',answer:'3',why:'8→4→2→1.'},{prompt:'Số 1 vốn lẻ cần chia mấy lần?',answer:'0',why:'Dừng ngay.'},{prompt:'Dãy 1,2,4,8 cho tổng nào?',answer:'4',why:'Mỗi số về 1; tổng 4.'}],
 mistake:{wrong:'Lấy hàng đơn vị ngay từ số ban đầu.',why:'Cần chia tới lẻ trước; 2 phải chuyển thành 1.',input:'4\n1 2 4 8',wrongOutput:'15'},
 challenge:fix('3\n1000000 524288 999999','15','1000000→15625 lấy 5, 524288→1 lấy 1, 999999 lấy 9.'),
 tests:[fix('4\n1 2 4 8','4','Ví dụ gốc 1'),fix('1\n2','1','Ví dụ gốc 2'),fix('1\n1','1','Nhỏ nhất'),fix('1\n19','9','Số lẻ sẵn'),fix('1\n18','9','Chia một lần'),fix('1\n40','5','Chia nhiều lần'),fix('1\n524288','1','19 lần chia'),fix('1\n1000000','5','Max số'),fix('3\n15 30 60','15','Cùng phần lẻ 15'),fix('4\n9 11 14 22','18','Tổng các hàng đơn vị'),fix('5\n1 3 5 7 9','25','Tất cả lẻ')]
};
const lessons={CS087,DS168};
if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
