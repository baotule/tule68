(function(root){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const txt=(x,y,v,size=16,color='#234b63',anchor='start',weight=700)=>`<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${color}" font-weight="${weight}">${esc(v)}</text>`;
const rect=(x,y,w,h,fill,stroke='none',r=0)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" fill="${fill}" stroke="${stroke}" rx="${r}"/>`;
const bg=(title,sub)=>rect(0,0,640,320,'#edf5fa','none',20)+txt(24,30,title,20)+txt(24,51,sub,13,'#4c6a83');
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const fix=(input,output,why)=>({input,output,why});
function ints(raw,n){const t=raw.trim().split(/\s+/);if(t.length!==n||t.some(x=>!/^\d+$/.test(x)||!Number.isSafeInteger(Number(x))))throw Error('Cần đúng số lượng số nguyên dương.');return t.map(Number);}
const csCode=`s = input().strip().lstrip("0")
odd_count = odd_sum = 0
even_count = even_sum = 0
for ch in s:
    d = int(ch)
    if d%2 == 1:
        odd_count = odd_count+1
        odd_sum = odd_sum+d
    else:
        even_count = even_count+1
        even_sum = even_sum+d
print(odd_count, odd_sum)
print(even_count, even_sum)`;
function digitScene(s,processed,oddCount,oddSum,evenCount,evenSum){
 let z=bg('Tách chữ số vào hai nhóm','Chữ số 0 thuộc nhóm chẵn; đếm số chữ số và cộng giá trị riêng biệt.');
 z+=rect(24,70,592,77,'#fff','#bed5df',11)+txt(36,89,'DÃY CHỮ SỐ ĐẦU VÀO',11,'#52778b');const u=Math.min(42,568/s.length);
 for(let i=0;i<s.length;i++){const x=36+i*u,done=processed!==null&&i<processed,odd=Number(s[i])%2===1;z+=rect(x,101,u-3,33,done?odd?'#f0cc91':'#a5d9d0':'#e2ecf1','none',5)+txt(x+(u-3)/2,124,s[i],18,'#236483','middle');}
 for(const [i,count,sum,label,fill] of [[0,oddCount,oddSum,'CHỮ SỐ LẺ','#f4e4c7'],[1,evenCount,evenSum,'CHỮ SỐ CHẴN','#dceee6']]){const x=24+i*304;z+=rect(x,159,288,138,fill,'none',11)+txt(x+12,178,label,12,'#52778b')+txt(x+12,200,'Số lượng',11,'#52778b')+txt(x+12,227,count===null?'…':count,24,'#236483')+txt(x+140,200,'Tổng',11,'#52778b')+txt(x+140,227,sum===null?'…':sum,24,'#236483');
 const selected=processed===null?[]:s.slice(0,processed).split('').filter(ch=>Number(ch)%2===(i===0?1:0));z+=txt(x+12,270,selected.length?selected.join(' + '):'Chưa có chữ số',selected.length>12?8:12,'#52778b');}
 z+=txt(24,316,`Đã đọc ${processed===null?'…':processed}/${s.length} chữ số. Cam: lẻ · Xanh: chẵn.`,11,'#52758b');return z;
}
const CS074={
 metric:{key:'odd_count',label:'Số chữ số lẻ đã đếm'},
 hook:'Giữ số lớn dưới dạng xâu; mỗi chữ số chỉ thuộc đúng một nhóm chẵn hoặc lẻ.',
 concept:[{title:'Số lớn và chữ số',text:'10^18 có 19 chữ số, giữ nguyên chữ số đầu vào dưới dạng xâu để không mất chính xác.'},{title:'Số chẵn và lẻ',text:'Chữ số chia 2 dư 1 là lẻ; dư 0 là chẵn, kể cả chữ số 0.'},{title:'Hai thống kê mỗi nhóm',text:'Số lượng đếm số chữ số, tổng cộng giá trị của chúng; hai kết quả không giống nhau.'}],
 strategy:[{title:'Đọc và khởi tạo',text:'Đọc số dưới dạng xâu, bỏ 0 đầu nếu cách viết số nguyên có 0 thừa; đặt 4 biến về 0.',formula:'odd_count=odd_sum=even_count=even_sum=0'},{title:'Phân nhóm từng chữ số',text:'Đổi riêng ký tự ch thành chữ số d; tăng số lượng, cộng d vào tổng của đúng nhóm.',formula:'d%2==1: nhóm lẻ; ngược lại: nhóm chẵn'},{title:'In đúng thứ tự',text:'Dòng đầu nhóm lẻ, dòng sau nhóm chẵn, mỗi dòng số lượng trước tổng sau.',formula:'print(odd_count,odd_sum); print(even_count,even_sum)'}],
 python:csCode,
 parse(raw){const t=raw.trim().split(/\s+/);if(t.length!==1||!/^\d+$/.test(t[0]))throw Error('Cần một số nguyên dương.');const s=t[0].replace(/^0+/,'');if(s.length<3||s.length>19||BigInt(s)>1000000000000000000n)throw Error('N phải từ 100 đến 10^18.');return {s};},
 trace({s}){let oc=null,os=null,ec=null,es=null,processed=null,d=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{s,...(processed===null?{}:{processed}),...(oc===null?{}:{odd_count:oc,odd_sum:os,even_count:ec,even_sum:es}),...(d===null?{}:{d})},digitScene(s,processed,oc,os,ec,es)));add(1,'Đọc số lớn','Giữ nguyên chữ số dưới dạng xâu.');oc=os=ec=es=0;processed=0;add(3,'Khởi tạo bốn biến','Chưa đọc chữ số nào.');for(const ch of s){d=Number(ch);if(d%2){oc++;os+=d;processed++;add(8,'Chữ số '+d+' thuộc nhóm lẻ',`Nhóm lẻ có ${oc} chữ số, tổng ${os}.`);}else{ec++;es+=d;processed++;add(11,'Chữ số '+d+' thuộc nhóm chẵn',`Nhóm chẵn có ${ec} chữ số, tổng ${es}.`);}}add(13,'In hai dòng',`Lẻ: ${oc} ${os}; chẵn: ${ec} ${es}.`);return {output:`${oc} ${os}\n${ec} ${es}`,frames};},
 quiz:[{prompt:'Ví dụ 1: 247519 có mấy chữ số lẻ?',answer:'4',why:'7,5,1,9 là lẻ.'},{prompt:'Tổng chữ số lẻ là bao nhiêu?',answer:'22',why:'7+5+1+9=22.'},{prompt:'Dòng chẵn là gì?',answer:'2 6',why:'Có 2 chữ số 2 và 4, tổng 6.'}],
 mistake:{wrong:'Không đếm chữ số 0 vì cho rằng 0 không chẵn.',why:'0 chia hết cho 2 nên phải tăng số lượng chẵn, dù tổng không đổi.',input:'80356',wrongOutput:'2 8\n2 14'},
 challenge:fix('1000000000000000000','1 1\n18 0','19 chữ số: một chữ số 1, mười tám số 0.'),
 tests:[fix('247519','4 22\n2 6','Ví dụ gốc 1'),fix('80356','2 8\n3 14','Ví dụ gốc 2'),fix('100','1 1\n2 0','N tối thiểu'),fix('111','3 3\n0 0','Tất cả lẻ'),fix('222','0 0\n3 6','Tất cả chẵn'),fix('101010','3 3\n3 0','Số 0 xen kẽ'),fix('1234567890','5 25\n5 20','Đủ 10 chữ số'),fix('999999999999999999','18 162\n0 0','18 số 9'),fix('888888888888888888','0 0\n18 144','18 số 8'),fix('1000000000000000000','1 1\n18 0','N tối đa'),fix('000100','1 1\n2 0','Cách viết số nguyên có 0 đầu thừa')]
};
const dsCode=`N = int(input())
a = list(map(int, input().split()))
count = 0
for x in a:
    r = x%4
    if r == 2:
        count = count+1
print(count)`;
function divide(N,i,x,r,count){
 let s=bg('Đúng một lần chia 2','Chỉ đếm số chẵn mà chia 2 xong thành số lẻ — tương đương chia 4 dư 2.');
 s+=rect(24,70,592,61,'#fff','#bed5df',11)+txt(36,89,'PHẦN TỬ ĐANG XÉT',11,'#52778b')+txt(36,115,i===null?'…':`${i} / ${N}`,20,'#236483')+txt(604,115,x===null?'…':x,20,'#246e61','end');
 s+=rect(24,143,288,83,'#dcebf8','none',10)+txt(36,163,'SỐ DƯ CHIA 4',11,'#52778b')+txt(36,197,r===null?'…':r,26,'#236483');
 s+=rect(328,143,288,83,'#fff','#bed5df',10)+txt(340,163,'CHIA ĐÔI (MINH HỌA)',11,'#52778b')+txt(340,196,x===null?'…':x%2===1?'Đã lẻ':`${x} ÷ 2 = ${x/2}`,20,'#236483');
 s+=rect(24,238,592,64,'#dceee6','none',10)+txt(36,258,'SỐ PHẦN TỬ ĐÃ ĐẾM',11,'#52776c')+txt(36,287,count===null?'…':count,24,'#246e61')+txt(604,286,r===null?'Chưa xét':r===2?'Đúng một lần':r===0?'Cần từ hai lần':'Đã lẻ — không chia',15,'#52778b','end');
 s+=txt(24,316,'Quét từng phần tử; khi gộp khung, bộ đếm vẫn tính đủ dãy thật.',11,'#52758b');return s;}
const DS171={
 metric:{key:'count',label:'Số phần tử đúng một lần'},
 hook:'Số cần đúng một lần chia 2 có dạng 4k+2; đếm phần tử chia 4 dư 2.',
 concept:[{title:'Số lẻ đã đạt',text:'Số lẻ không cần chia lần nào, nên không tính.'},{title:'Chẵn chia hết cho 4',text:'Chia 2 một lần vẫn còn chẵn, vì vậy cần nhiều hơn một lần, không tính.'},{title:'Chẵn chia 4 dư 2',text:'Số dạng 4k+2 chia 2 thành 2k+1 lẻ, đúng một lần.'}],
 strategy:[{title:'Khởi tạo bộ đếm',text:'Đọc N và dãy, đặt count=0.',formula:'count=0'},{title:'Xét phần dư chia 4',text:'Duyệt từng x, tính x%4. Chỉ trường hợp dư 2 hợp lệ.',formula:'r=x%4'},{title:'Cộng một khi đúng',text:'Tăng count nếu r==2. In count sau khi duyệt hết.',formula:'if r==2: count+=1'}],
 python:dsCode,
 parse(raw){const t=raw.trim().split(/\s+/),v=ints(raw,t.length),N=v[0],a=v.slice(1);if(N<1||N>100000||a.length!==N||a.some(x=>x<1||x>1000000))throw Error('Kiểm tra N và giới hạn từng phần tử.');return {N,a};},
 trace({N,a}){let count=null,i=null,x=null,r=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N,...(i===null?{}:{i,x,r}),...(count===null?{}:{count})},divide(N,i,x,r,count)));add(2,'Đọc dãy','Chưa xét phần tử nào.');count=0;add(3,'Khởi tạo đếm','Bộ đếm ban đầu bằng 0.');let prev=0;for(let j=0;j<N;j++){i=j+1;x=a[j];r=x%4;const show=N<=14||j<3||j===N-1||j%Math.ceil(N/12)===0;if(show)add(5,'Tính số dư chia 4',`${i-prev>1?`Gộp ${i-prev} mốc xét đến phần tử ${i}; `:''}${x}%4=${r}.`);if(r===2){count++;if(show)add(7,'Đếm phần tử hợp lệ',`Chia 2 được ${x/2} lẻ; tổng đếm ${count}.`);}else if(show)add(6,'Bỏ qua phần tử',r===0?'Chia 2 vẫn chẵn.':'Số đã lẻ, không cần chia.');if(show)prev=i;}add(8,'In số phần tử',`Có đúng ${count} phần tử cần một lần chia 2.`);return {output:String(count),frames};},
 quiz:[{prompt:'Ví dụ 1: số 1 cần mấy lần chia để lẻ?',answer:'0',why:'1 đã lẻ.'},{prompt:'Số 2 chia một lần được gì?',answer:'1',why:'2÷2=1, là lẻ.'},{prompt:'Dãy 1,2,4,8 có bao nhiêu số đúng một lần chia?',answer:'1',why:'Chỉ số 2 chia 4 dư 2.'}],
 mistake:{wrong:'Đếm mọi số chẵn.',why:'4 và 8 chia 2 vẫn chẵn, không chỉ cần một lần.',input:'4\n1 2 4 8',wrongOutput:'3'},
 challenge:fix('100000\n'+Array(100000).fill(999998).join(' '),'100000','Mỗi phần tử chia 4 dư 2, toàn bộ đều hợp lệ.'),
 tests:[fix('4\n1 2 4 8','1','Ví dụ gốc 1'),fix('3\n6 10 14','3','Ví dụ gốc 2'),fix('1\n1','0','Số lẻ nhỏ nhất'),fix('1\n2','1','Số hợp lệ nhỏ nhất'),fix('1\n4','0','Cần hai lần'),fix('1\n999998','1','Gần max, dư 2'),fix('1\n1000000','0','Max, chia hết 4'),fix('5\n1 3 5 7 9','0','Tất cả lẻ'),fix('5\n2 6 10 14 18','5','Tất cả đúng'),fix('5\n4 8 12 16 20','0','Tất cả chia hết 4'),fix('100000\n'+Array(100000).fill(1000000).join(' '),'0','Max N không có phần tử hợp lệ')]
};
const lessons={CS074,DS171};
if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
