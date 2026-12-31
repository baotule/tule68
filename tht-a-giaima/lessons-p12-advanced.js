(function(root){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const txt=(x,y,v,size=16,color='#234b63',anchor='start',weight=700)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" font-size="${size}" font-weight="${weight}">${esc(v)}</text>`;
const rect=(x,y,w,h,fill,stroke='none',r=0)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
const bg=(title,sub)=>rect(0,0,640,320,'#edf5fa','none',20)+txt(24,30,title,20)+txt(24,51,sub,13,'#4c6a83');
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const fix=(input,output,why)=>({input,output,why});
const digitCode=`S = int(input())
d = (S+8)//9
dau = S-9*(d-1)
print(d,dau)`;
function minDigitScene(S,d,dau,stage){
 let s=bg('Số nhỏ nhất có tổng chữ số S','Ưu tiên ít chữ số trước, rồi đặt chữ số lớn về cuối.');
 const pill=(x,y,w,label,v,color)=>rect(x,y,w,45,color,'none',9)+txt(x+11,y+14,label,10,'#54768a')+txt(x+w-11,y+33,v,String(v).length>10?13:19,'#235f77','end',800);
 s+=pill(24,66,286,'TỔNG CHỮ SỐ S',S,'#dbeafa')+pill(330,66,286,'SỐ CHỮ SỐ ÍT NHẤT',stage>=1?d:'…','#dceee6');
 s+=rect(24,124,592,80,'#fff','#bdd5df',12);
 if(stage===0){s+=txt(36,147,'Mỗi chữ số không vượt 9.',16,'#356b81')+txt(36,176,'Cần ít chữ số nhưng tổng phải chứa đủ S.',14,'#53788a');}
 else{
 const too=9*(d-1),enough=9*d;
 s+=txt(36,143,`Nếu chỉ ${d-1} chữ số`,13,'#56758a')+txt(603,143,`Tối đa ${too} < S`,String(too).length>8?12:14,'#a45d50','end');
 s+=rect(36,151,568,8,'#e9edf0','none',4)+rect(36,151,568*too/enough,8,'#d28f83','none',4);
 s+=txt(36,180,`Dùng ${d} chữ số`,13,'#56758a')+txt(603,180,`Tối đa ${enough} ≥ S`,String(enough).length>8?12:14,'#2e806d','end');
 s+=rect(36,188,568,8,'#dceee8','none',4)+rect(36,188,568,8,'#65b99e','none',4);
 }
 s+=rect(24,216,592,82,'#fff','#bed6df',12)+txt(36,235,'SỐ NHỎ NHẤT (MINH HỌA)',11,'#54768a');
 if(stage>=1){
  if(d<=8){for(let j=0;j<d;j++){const x=36+j*69;s+=rect(x,244,58,40,j===0?'#f9e3ac':'#d9ede6',j===0?'#d2a246':'#95bfae',8)+txt(x+29,270,stage>=2?(j===0?dau:'9'):'?',21,'#2a615f','middle',800);}}
  else{s+=rect(36,244,70,40,'#f9e3ac','#d2a246',8)+txt(71,269,stage>=2?dau:'?',21,'#7e631c','middle',800)+rect(118,244,486,40,'#d9ede6','#98c5b3',8)+txt(130,269,stage>=2?'9  9  …  9':'?  …  ?',17,'#276b60')+txt(592,270,`${d-1} chữ số ${stage>=2?'9':'còn lại'} (gộp)`,String(d).length>9?11:13,'#4f7b70','end');}
  if(stage>=2)s+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M 36 289 H ${d<=8?94:106}" fill="none" stroke="#cea03d" stroke-width="2.5" stroke-linecap="round"/>`;
 }else s+=txt(36,267,'Chưa xác định số chữ số.',14,'#65818d');
 s+=txt(24,315,stage>=2?'Đặt phần dư dương ở đầu, các chữ số còn lại là 9.':'Số dài hơn luôn lớn hơn mọi số có ít chữ số và không có 0 ở đầu.',11,'#52758b');
 return s;
}
const CS103={
 metric:{key:'d',label:'Số chữ số ít nhất'},
 hook:'Không cần dựng số dài hàng tỷ chữ số; chỉ tìm độ dài tối thiểu và chữ số đầu.',
 concept:[{title:'Ít chữ số nhất',text:'Một chữ số nhiều nhất là 9. Số có ít chữ số hơn luôn nhỏ hơn số dài hơn (không bắt đầu 0).'}, {title:'Chữ số đầu nhỏ nhất',text:'Khi đã có d chữ số, muốn chữ số đầu nhỏ thì cho d−1 chữ số sau chứa tối đa 9 mỗi chữ.'},{title:'Phần còn lại dương',text:'Vì d là ít nhất, S−9*(d−1) nằm trong 1…9. Nếu S chia hết cho 9 thì chữ đầu là 9, không phải 0.'}],
 strategy:[{title:'Tính độ dài',formula:'d = (S+8)//9',text:'Chia S cho 9 và làm tròn lên bằng phép chia nguyên.'},{title:'Đặt 9 ở cuối',formula:'dau = S-9*(d-1)',text:'Các chữ số sau đóng góp tối đa 9*(d−1); phần cần còn lại mới đặt ở đầu.'},{title:'Không in cả X',formula:'print(d,dau)',text:'Đề chỉ hỏi hai đặc trưng. Công thức dùng số nhỏ đủ chứa S, không ghép chuỗi khổng lồ.'}],
 python:digitCode,parse(raw){const s=String(raw).trim();if(!/^\d+$/.test(s))throw Error('Nhập một số nguyên S.');const S=Number(s);if(!Number.isSafeInteger(S)||S<1||S>1e12)throw Error('S phải từ 1 đến 10^12.');return S;},
 trace(S){const d=Math.floor((S+8)/9),dau=S-9*(d-1),output=d+' '+dau;const mk=(line,title,detail,stage,vars)=>frame(line,title,detail,{S,...vars},minDigitScene(S,d,dau,stage));
 return {output,frames:[
 mk(1,'Nhận tổng chữ số',`Muốn tổng các chữ số đúng ${S}.`,0,{d:'Chưa tính'}),
 mk(2,'Tìm độ dài nhỏ nhất',`d=(${S}+8)//9=${d}. Với d−1 chữ số chỉ có tối đa ${9*(d-1)} < ${S}; với d chữ số có thể đủ.`,1,{d}),
 mk(3,'Tìm chữ số đầu',`Đặt ${d-1} chữ số 9 về bên phải, còn ${S}−9×(${d}−1)=${dau} ở đầu. ${dau===9?'Trường hợp chia hết cho 9, chữ đầu là 9.':'Chữ đầu dương và nhỏ nhất có thể.'}`,2,{d,dau}),
 mk(4,'In hai số cần tìm',`In độ dài ${d}, chữ số đầu ${dau}; không dựng toàn bộ X.`,2,{d,dau,output})]};
 },
 quiz:[{prompt:'Ví dụ S=20, hai chữ số có tổng tối đa bao nhiêu?',answer:'18',why:'9+9=18, chưa đủ 20.'},{prompt:'Cần ít nhất bao nhiêu chữ số?',answer:'3',why:'Ba chữ số tối đa 27, đủ 20.'},{prompt:'Chữ số đầu của X nhỏ nhất?',answer:'2',why:'Đẩy hai chữ 9 về cuối, còn 20−18=2, số là 299.'}],
 mistake:{wrong:'dau = S%9 (không xử lý trường hợp dư 0)',why:'Khi S chia hết 9 thì cần toàn chữ số 9. Với S=27, dùng 27%9=0 làm chữ đầu 0, không thể là số dương có 3 chữ số.',input:'27',wrongOutput:'3 0'},
 challenge:{input:'35',output:'4 8',why:'Cần 4 chữ số, đặt ba chữ 9 về cuối, còn 8: X=8999.'},
 tests:[fix('20','3 2','Ví dụ gốc.'),fix('27','3 9','Ví dụ gốc.'),fix('1','1 1','Nhỏ nhất.'),fix('9','1 9','Chia hết 9.'),fix('10','2 1','Qua ngưỡng 9.'),fix('18','2 9','Hai chữ số đều 9.'),fix('19','3 1','Qua ngưỡng 18.'),fix('10000','1112 1','Giới hạn subtest 1.'),fix('999999999999','111111111111 9','S lớn chia hết 9.'),fix('1000000000000','111111111112 1','Giới hạn cực đại.') ]
};
const seqCode=`N = int(input())
K = int(input())
so_le = (N+1)//2
chan_max = N-N%2
if K <= so_le:
    gia_tri = 2*K-1
else:
    gia_tri = chan_max-2*(K-so_le-1)
if K%2==1:
    vi_tri = (K+1)//2
else:
    vi_tri = so_le+(chan_max-K)//2+1
print(gia_tri)
print(vi_tri)`;
function sequenceScene(N,K,so_le,chan_max,gia_tri,vi_tri,stage){
 function val(p){return p<=so_le?2*p-1:chan_max-2*(p-so_le-1);}
 function group(x,lo,hi,title,color){
  let out=rect(x,65,288,137,color,'none',12)+txt(x+11,84,title,12,'#4e7386')+txt(x+276,84,stage===0?'… số':Math.max(0,hi-lo+1)+' số',13,'#2c6678','end');
  if(hi<lo)return out+txt(x+12,130,'Nhóm rỗng',15,'#5c7987');
  const set=new Set([lo,hi]);if(K>=lo&&K<=hi)set.add(K);if(stage>=4&&vi_tri>=lo&&vi_tri<=hi)set.add(vi_tri);
  let a=hi-lo+1<=4?Array.from({length:hi-lo+1},(_,j)=>lo+j):[...set].sort((p,q)=>p-q);
  a.forEach((p,j)=>{const px=x+10+(j%2)*134,py=94+Math.floor(j/2)*48,activeA=p===K&&stage>=3,activeB=p===vi_tri&&stage>=4,fill=activeA&&activeB?'#a3ddcb':activeA?'#f9e3ac':activeB?'#c9e8fa':'#fff';
   out+=rect(px,py,128,43,fill,activeA?'#c9a04c':activeB?'#679fc8':'#bcd7e0',7)+txt(px+8,py+13,'Vị trí '+p,String(p).length>9?9:10,'#51748a')+txt(px+120,py+32,stage>=2?val(p):'…',String(val(p)).length>10?11:16,'#235b74','end',800);
   if(activeA||activeB)out+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M ${px+7} ${py+37} h 29" fill="none" stroke="${activeA?'#c3942f':'#4e9bcb'}" stroke-width="2" stroke-linecap="round"/>`;});
  return out;
 }
 let s=bg('Lẻ tăng, chẵn giảm: hai câu hỏi khác nhau','Vị trí K → giá trị; giá trị K → vị trí mới của số K.');
 s+=group(24,1,so_le,'LẺ ↑ TĂNG DẦN','#dbeee7')+group(328,so_le+1,N,'CHẴN ↓ GIẢM DẦN','#dcecf8');
 s+=txt(24,216,'Các ô đại diện có số vị trí thật; nhóm nhỏ hiển thị đủ.',11,'#52758b');
 s+=rect(24,226,592,34,'#f9e7bd','none',9)+txt(36,247,`Từ VỊ TRÍ ${K} → giá trị`,14,'#785c22')+txt(604,248,stage>=3?gia_tri:'…',String(gia_tri).length>10?16:22,'#795b1c','end',800);
 s+=rect(24,270,592,34,'#dceef9','none',9)+txt(36,292,`Từ GIÁ TRỊ ${K} → vị trí mới`,14,'#326b92')+txt(604,292,stage>=4?vi_tri:'…',String(vi_tri).length>10?16:22,'#25567e','end',800);
 s+=txt(24,315,'Vàng: vị trí K · xanh lam: nơi số K đứng · xanh lục: cả hai.',10,'#52758b');
 return s;
}
const DS030={
 metric:{key:'gia_tri',label:'Giá trị tại vị trí K'},
 hook:'Tính hai ánh xạ ngược nhau: vị trí K đang mang số nào và chính số K đã đi tới vị trí nào.',
 concept:[{title:'Nửa lẻ tăng',text:'Có (N+1)//2 số lẻ: 1,3,5,…; vị trí p trong nhóm mang giá trị 2p−1.'},{title:'Nửa chẵn giảm',text:'Bắt đầu từ số chẵn lớn nhất không vượt N. Mỗi vị trí tiếp theo giảm 2.'},{title:'Hai câu hỏi không giống nhau',text:'Một hỏi giá trị tại vị trí K, một hỏi vị trí của chính số K. Phải xét vị trí nhóm và tính chẵn/lẻ của giá trị K riêng.'}],
 strategy:[{title:'Chuẩn bị hai nhóm',formula:'so_le = (N+1)//2; chan_max = N-N%2',text:'Số lẻ đứng trước; số chẵn lớn nhất là N nếu chẵn, N−1 nếu lẻ.'},{title:'Giá trị đứng ở vị trí K',formula:'K<=so_le: 2*K-1; còn lại: chan_max-2*(K-so_le-1)',text:'Nếu K ở nửa sau, vị trí đầu nhóm chẵn là so_le+1. Mỗi bước sau giảm 2.'},{title:'Vị trí mới của số K',formula:'K lẻ: (K+1)//2; K chẵn: so_le+(chan_max-K)//2+1',text:'Nếu K chẵn thì bỏ qua so_le số lẻ, đếm số bước từ chẵn lớn nhất. Không dùng giá trị vừa tìm thay cho K.'}],
 python:seqCode,parse(raw){const lines=String(raw).trim().split(/\r?\n/);if(lines.length!==2||lines.some(x=>!/^\d+$/.test(x.trim())))throw Error('Nhập N và K trên hai dòng.');const [N,K]=lines.map(x=>Number(x.trim()));if(![N,K].every(Number.isSafeInteger)||N<1||N>1e14||K<1||K>N)throw Error('Giới hạn 1 ≤ K ≤ N ≤ 10^14.');return [N,K];},
 trace([N,K]){const so_le=Math.floor((N+1)/2),chan_max=N-N%2,gOdd=K<=so_le,kOdd=K%2===1,gia_tri=gOdd?2*K-1:chan_max-2*(K-so_le-1),vi_tri=kOdd?Math.floor((K+1)/2):so_le+(chan_max-K)/2+1,output=gia_tri+'\n'+vi_tri;
 const mk=(line,title,detail,stage,vars)=>frame(line,title,detail,{N,K,...vars},sequenceScene(N,K,so_le,chan_max,gia_tri,vi_tri,stage));
 return {output,frames:[
 mk(2,'Nhận N và K',`Xếp số 1…${N}. Cần trả lời hai câu hỏi riêng về K=${K}.`,0,{gia_tri:'Chưa tính'}),
 mk(3,'Đếm số lẻ',`so_le=(${N}+1)//2=${so_le}.`,1,{so_le,gia_tri:'Chưa tính'}),
 mk(4,'Tìm chẵn lớn nhất',`chan_max=${N}−${N%2}=${chan_max}. ${chan_max===0?'N=1 nên nhóm chẵn rỗng.':'Nhóm chẵn bắt đầu từ số này.'}`,2,{so_le,chan_max,gia_tri:'Chưa tính'}),
 mk(gOdd?6:8,'Giá trị ở vị trí K',gOdd?`K thuộc nhóm lẻ tăng, 2×${K}−1=${gia_tri}.`:`K thuộc nhóm chẵn giảm, chẵn lớn nhất trừ 2×(${K}−${so_le}−1)=${gia_tri}.`,3,{so_le,chan_max,gia_tri}),
 mk(kOdd?10:12,'Vị trí mới của số K',kOdd?`Giá trị K=${K} là lẻ, vị trí (${K}+1)//2=${vi_tri}.`:`Giá trị K=${K} là chẵn; bỏ ${so_le} số lẻ rồi lùi (${chan_max}−${K})//2 bước và cộng 1: vị trí ${vi_tri}.`,4,{so_le,chan_max,gia_tri,vi_tri}),
 mk(14,'In hai kết quả',`Dòng 1: giá trị ${gia_tri}; dòng 2: vị trí mới ${vi_tri}.`,4,{gia_tri,vi_tri,output})]};
 },
 quiz:[{prompt:'Ví dụ N=6 có bao nhiêu số lẻ đứng trước?',answer:'3',why:'1,3,5.'},{prompt:'Giá trị ở vị trí K=4 bằng bao nhiêu?',answer:'6',why:'Vị trí 4 là số chẵn lớn nhất 6.'},{prompt:'Chính số K=4 đứng ở vị trí nào?',answer:'5',why:'Hàng 1,3,5,6,4,2; số 4 ở vị trí 5.'}],
 mistake:{wrong:'vi_tri = gia_tri (in cùng một kết quả hai lần)',why:'Vị trí và giá trị không phải một. Với N=6,K=4, giá trị ở vị trí 4 là 6, nhưng giá trị 4 đứng tại vị trí 5.',input:'6\n4',wrongOutput:'6\n6'},
 challenge:{input:'8\n7',output:'4\n4',why:'Hàng 1,3,5,7,8,6,4,2; vị trí 7 có 4, số 7 nằm ở vị trí 4.'},
 tests:[fix('6\n4','6\n5','Ví dụ gốc.'),fix('7\n5','6\n3','Ví dụ gốc.'),fix('1\n1','1\n1','Nhóm chẵn rỗng.'),fix('2\n1','1\n1','Đầu nhóm lẻ.'),fix('2\n2','2\n2','Một số chẵn.'),fix('5\n3','5\n2','Cuối nhóm lẻ.'),fix('5\n4','4\n4','Đầu nhóm chẵn.'),fix('8\n8','2\n5','Cuối hàng; vị trí số chẵn lớn nhất.'),fix('100000000000000\n50000000000001','100000000000000\n25000000000001','Giới hạn, K ở đầu nhóm chẵn nhưng giá trị K lẻ.'),fix('100000000000000\n100000000000000','2\n50000000000001','Giới hạn, số cuối và vị trí N.') ]
};
const lessons={CS103,DS030};if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
