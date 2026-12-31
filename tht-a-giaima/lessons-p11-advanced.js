(function(root){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const txt=(x,y,v,size=16,color='#234b63',anchor='start',weight=700)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" font-size="${size}" font-weight="${weight}">${esc(v)}</text>`;
const rect=(x,y,w,h,fill,stroke='none',r=0)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
const bg=(title,sub)=>rect(0,0,640,320,'#edf5fa','none',20)+txt(24,30,title,20)+txt(24,51,sub,13,'#4c6a83');
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const fix=(input,output,why)=>({input,output,why});
const rankCode=`N = int(input())
K = int(input())
chan = N//2
le = N-chan
if K <= chan:
    ans = 2*(chan-K+1)
else:
    t = K-chan
    ans = 2*(le-t)+1
print(ans)`;
function rowScene(N,K,chan,le,stage,ans){
 function val(pos){return pos<=chan?2*(chan-pos+1):2*(le-(pos-chan))+1;}
 let s=bg('Xếp hàng chẵn giảm rồi lẻ giảm','Hai nhóm đều giảm dần từng 2 đơn vị; vị trí đánh số từ 1.');
 const show=(x,y,w,title,count,color)=>rect(x,y,w,44,color,'none',10)+txt(x+11,y+16,title,11,'#4d7386')+txt(x+w-12,y+32,count,19,'#295f76','end',800);
 s+=show(24,67,286,'SỐ CHẴN',stage>=1?chan:'…','#d7ebfa')+show(330,67,286,'SỐ LẺ',stage>=2?le:'…','#f9e8bf');
 let idx=[];
 if(N<=10)idx=Array.from({length:N},(_,j)=>j+1);
 else{const used=new Set([1,2,N-1,N,K-1,K,K+1,chan,chan+1]);const all=[...used].filter(x=>x>=1&&x<=N).sort((a,b)=>a-b);for(let j=0;j<all.length;j++){if(j&&all[j]>all[j-1]+1)idx.push(-1);idx.push(all[j]);}
 // At most 13 symbols; use smaller tiles but keep every shown index exact.
 }
 const gap=592/Math.max(1,idx.length),tile=Math.min(51,gap-4),left=24;
 s+=txt(24,134,N>10?'Mốc vị trí thật · … là phần lược bỏ, không thay đổi hàng.':'Toàn bộ hàng được hiển thị.',12,'#55788b');
 idx.forEach((p,j)=>{const x=left+gap*(j+.5);if(p<0){s+=txt(x,177,'…',18,'#7896a8','middle');return;}
  const even=p<=chan,active=p===K&&stage>=3;
  s+=rect(x-tile/2,144,tile,51,active?'#90d8bc':even?'#d6eafa':'#f8e8bd',active?'#259779':even?'#a4c9e1':'#d9b873',7)+txt(x,159,'#'+p,gap<45?8:10,'#5a7b8d','middle')+txt(x,183,stage>=2?val(p):'…',gap<45?11:16,'#254f68','middle',800);
  if(active)s+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M ${x-8} 205 Q ${x} 213 ${x+8} 205" fill="none" stroke="#269477" stroke-width="2.5" stroke-linecap="round"/>`;
 });
 s+=rect(24,226,592,72,'#fff','#bcd5df',12);
 let group=K<=chan?'CHẴN':'LẺ',t=K<=chan?K:K-chan;
 s+=txt(36,244,'VỊ TRÍ K',11,'#54758a')+txt(36,268,K,23,'#245e79')+txt(215,244,'NHÓM / VỊ TRÍ TRONG NHÓM',11,'#54758a')+txt(215,268,stage>=3?group+' / '+t:'…',20,'#236f62')+txt(604,244,'SỐ TÌM ĐƯỢC',11,'#54758a','end')+txt(604,276,stage>=4?ans:'…',26,'#1a785f','end');
 s+=txt(24,314,'Mỗi số trong 1…N xuất hiện đúng một lần.',11,'#52758b');
 return s;
}
const MP144={
 metric:{key:'ans',label:'Số tại vị trí K'},
 hook:'Tách hàng thành chẵn giảm rồi lẻ giảm, tính trực tiếp vị trí trong từng nhóm.',
 concept:[{title:'Chẵn đứng trước',text:'Có N//2 số chẵn trong 1…N. Chẵn lớn nhất là 2*(N//2).'}, {title:'Lẻ đứng sau',text:'Số lẻ có N−N//2 phần tử. Lẻ lớn nhất là 2*le−1.'},{title:'Vị trí trong nhóm',text:'K≤chan thuộc nhóm chẵn, nếu không thì đứng ở vị trí K−chan trong nhóm lẻ. Cả hai giảm mỗi bước 2.'}],
 strategy:[{title:'Đếm nhóm',formula:'chan = N//2; le = N-chan',text:'Mỗi cặp 1,2; 3,4; … có một chẵn và một lẻ.'},{title:'Nếu K thuộc nhóm chẵn',formula:'ans = 2*(chan-K+1)',text:'Số đầu là 2*chan, lùi K−1 bước, mỗi bước giảm 2.'},{title:'Nếu K thuộc nhóm lẻ',formula:'t = K-chan; ans = 2*(le-t)+1',text:'Bỏ qua toàn bộ nhóm chẵn. Số đầu là 2*le−1; lùi t−1 bước.'}],
 python:rankCode,parse(raw){const lines=String(raw).trim().split(/\r?\n/);if(lines.length!==2||lines.some(x=>!/^\d+$/.test(x.trim())))throw Error('Dòng đầu nhập N, dòng sau nhập K.');const [N,K]=lines.map(x=>Number(x.trim()));if(![N,K].every(Number.isSafeInteger)||N<1||N>5000||K<1||K>N)throw Error('Cần 1 ≤ K ≤ N ≤ 5000.');return [N,K];},
 trace([N,K]){const chan=Math.floor(N/2),le=N-chan,isEven=K<=chan,t=isEven?K:K-chan,ans=isEven?2*(chan-K+1):2*(le-t)+1;
 const mk=(line,title,detail,stage,vars)=>frame(line,title,detail,{N,K,...vars},rowScene(N,K,chan,le,stage,ans));
 const frames=[mk(2,'Nhận N và K',`Xếp ${N} số; cần vị trí ${K}.`,0,{ans:'Chưa tính'}),mk(3,'Đếm số chẵn',`${N}//2 = ${chan} số chẵn.`,1,{chan,ans:'Chưa tính'}),mk(4,'Đếm số lẻ',`${N}−${chan} = ${le} số lẻ. Hàng có ${N} số phân biệt.`,2,{chan,le,ans:'Chưa tính'})];
 if(isEven)frames.push(mk(5,'Vị trí thuộc nhóm chẵn',`K=${K} ≤ ${chan}; lùi ${K-1} bước từ số chẵn lớn nhất.`,3,{chan,le,ans:'Chưa tính'}));
 else frames.push(mk(8,'Vị trí thuộc nhóm lẻ',`K=${K} > ${chan}; bỏ qua ${chan} số chẵn, t=K−chan=${t}.`,3,{chan,le,t,ans:'Chưa tính'}));
 frames.push(mk(isEven?6:9,'Tính số tại K',isEven?`2×(${chan}−${K}+1)=${ans}.`:`2×(${le}−${t})+1=${ans}.`,4,{chan,le,...(!isEven?{t}:{}),ans}));
 frames.push(mk(10,'In kết quả',`Số ở vị trí ${K} là ${ans}.`,4,{ans,output:String(ans)}));return {output:String(ans),frames};
 },
 quiz:[{prompt:'Ví dụ N=1 có bao nhiêu số chẵn?',answer:'0',why:'Không có số chẵn dương nào ≤1.'},{prompt:'Ví dụ N=1 có bao nhiêu số lẻ?',answer:'1',why:'Chỉ có số lẻ 1.'},{prompt:'Số ở vị trí K=1?',answer:'1',why:'Nhóm chẵn rỗng, số lẻ đầu tiên là 1.'}],
 mistake:{wrong:'Xếp nhóm lẻ tăng dần từ 1 sau nhóm chẵn.',why:'Đề yêu cầu cả hai nhóm giảm dần. Với N=5, hàng đúng là 4,2,5,3,1; vị trí 3 là 5, không phải 1.',input:'5\n3',wrongOutput:'1'},
 challenge:{input:'8\n7',output:'3',why:'Hàng 8,6,4,2,7,5,3,1; vị trí 7 là 3.'},
 tests:[fix('1\n1','1','Ví dụ gốc.'),fix('2\n1','2','Ví dụ gốc.'),fix('2\n2','1','Vị trí lẻ.'),fix('5\n2','2','Cuối nhóm chẵn.'),fix('5\n3','5','Đầu nhóm lẻ.'),fix('5\n5','1','Cuối hàng.'),fix('6\n4','5','N chẵn, lẻ lớn nhất N−1.'),fix('5000\n1','5000','Giới hạn, số đầu.'),fix('5000\n2501','4999','Giới hạn, đầu nhóm lẻ.'),fix('5000\n5000','1','Giới hạn, cuối hàng.') ]
};
const honeyCode=`T = int(input())
bac = 1
tong = 1
while tong < T:
    bac += 1
    them = 6*(bac-1)
    tong += them
if tong == T:
    print("YES")
else:
    print("NO")`;
function hexPoints(cx,cy,r){return Array.from({length:6},(_,k)=>{const a=(30+60*k)*Math.PI/180;return (cx+r*Math.cos(a)).toFixed(3)+','+(cy+r*Math.sin(a)).toFixed(3);}).join(' ');}
function honeyScene(T,bac,tong,them,stage){
 let s=bg('Tổ ong đủ từng vành','Bậc 1 chỉ có ô tâm; mỗi vành mới thêm 6 × (bậc−1) ô.');
 s+=rect(24,65,350,229,'#fff','#bdd6df',13)+rect(388,65,228,229,'#fff','#bdd6df',13);
 if(bac<=5){
  const R=bac-1,r=Math.min(23,84/(1.5*R+1)),cx=199,cy=170;
  for(let q=-R;q<=R;q++)for(let z=-R;z<=R;z++){const ring=Math.max(Math.abs(q),Math.abs(z),Math.abs(q+z));if(ring>R)continue;const x=cx+r*Math.sqrt(3)*(q+z/2),y=cy+r*1.5*z;const newest=ring===R;
   s+=`<polygon points="${hexPoints(x,y,r*.94)}" fill="${newest?'#f8ce6d':'#a8dbc5'}" stroke="${newest?'#c69431':'#75b2a0'}" stroke-width="1.1" data-cell="true" data-ring="${ring}"/>`;}
  s+=txt(199,284,'Mỗi lục giác là một ô thật; vàng là vành mới.',11,'#507687','middle');
 }else{
  s+=`<polygon points="${hexPoints(198,169,89)}" fill="#f8e1ac" stroke="#cfa850" stroke-width="2"/><polygon points="${hexPoints(198,169,67)}" fill="#c5e7d8" stroke="#85bba9" stroke-width="1.5"/>`;
  s+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M ${hexPoints(198,169,89).split(' ').map(p=>p.replace(',',' ')).join(' L ')} Z" fill="none" stroke="#c38c24" stroke-width="3" stroke-linejoin="round"/>`;
  s+=txt(198,153,`Bậc ${bac-1}: ${tong-them} ô`,15,'#306f61','middle')+txt(198,176,`Vành ${bac}: +${them} ô`,15,'#996c20','middle')+txt(198,197,'Sơ đồ gộp, không theo tỉ lệ',11,'#52798a','middle');
  s+=txt(199,284,'Không vẽ từng ô khi tổ ong lớn.',11,'#507687','middle');
 }
 const pill=(y,label,v,color)=>rect(400,y,204,41,color,'none',9)+txt(411,y+14,label,10,'#4f7587')+txt(592,y+32,v,19,'#286078','end',800);
 s+=pill(76,'BẬC ĐANG XÉT',bac,'#dcebf9')+pill(126,'Ô VÀNH MỚI',them,'#f8e8c0')+pill(176,'TỔNG Ô ĐỦ VÀNH',tong,'#dbeee7')+pill(226,'T CẦN KIỂM',T,'#e6edf4');
 s+=txt(24,314,stage==='done'?(tong===T?'YES: T đúng bằng một tổ ong hoàn chỉnh.':'NO: T nhỏ hơn tổng vành hoàn chỉnh đang xét.'):'Các tổng đủ vành tăng dần: 1, 7, 19, 37, …',11,stage==='done'&&tong!==T?'#a55553':'#4a7585');
 return s;
}
const LH243={
 metric:{key:'tong',label:'Tổng ô đủ vành'},
 hook:'Xây từ ô tâm ra từng vành, kiểm xem số ô T có dừng đúng tại một bậc đầy không.',
 concept:[{title:'Bậc đầu là ô tâm',text:'Bậc 1 có đúng 1 ô. Không cần thêm vành nào.'},{title:'Vành lục giác',text:'Bậc k>1 thêm 6*(k−1) ô: sáu cạnh vành, mỗi cạnh k−1 ô khi đếm không lặp góc.'},{title:'Dừng khi bằng hoặc vượt',text:'Tổng tăng dần. Nếu bằng T là đủ vành; nếu đã vượt T thì không còn bậc nào nhỏ hơn có thể bằng T.'}],
 strategy:[{title:'Khởi tạo',formula:'bac = 1; tong = 1',text:'Có một ô tâm, bậc đầu tiên.'},{title:'Thêm vành',formula:'bac += 1; them = 6*(bac-1); tong += them',text:'Chừng nào tong<T, thêm đúng một vành mới; tổng phải cộng cả phần cũ.'},{title:'Kiểm đủ',formula:'if tong == T: print("YES")',text:'Nếu vòng lặp dừng ở tổng lớn hơn T, in NO. Điều kiện T≥1 giữ bậc đầu luôn hợp lệ.'}],
 python:honeyCode,parse(raw){const s=String(raw).trim();if(!/^\d+$/.test(s))throw Error('Nhập một số nguyên T.');const T=Number(s);if(!Number.isSafeInteger(T)||T<1||T>1000000)throw Error('T phải từ 1 đến 1000000.');return T;},
 trace(T){let bac=1,tong=1,them=0,frames=[],prev=1;const stride=Math.max(1,Math.ceil(Math.sqrt(T/3)/25));
 const mk=(line,title,detail,stage,extra={})=>frame(line,title,detail,{T,bac,tong,them,...extra},honeyScene(T,bac,tong,them,stage));
 frames.push(mk(3,'Bậc 1 có một ô','Ô tâm là tổ ong hoàn chỉnh đầu tiên.','start'));
 while(tong<T){bac++;them=6*(bac-1);tong+=them;if(bac<=5||bac%stride===0||tong>=T){const gap=bac-prev-1;frames.push(mk(7,'Thêm vành bậc '+bac,(gap>0?`Đã cộng đúng ${gap} vành giữa các mốc (gộp hiển thị). `:'')+`Thêm 6×(${bac}−1)=${them} ô, tổng đủ vành bậc ${bac} là ${tong}.`,'ring'));prev=bac;}}
 const output=tong===T?'YES':'NO';frames.push(mk(tong===T?9:11,'Kiểm đủ vành',tong===T?`T=${T} đúng tổng bậc ${bac}, in YES.`:`T=${T} nằm giữa tổng bậc ${bac-1} là ${tong-them} và tổng bậc ${bac} là ${tong}; đã vượt T nên in NO.`,'done',{output}));return {output,frames};},
 quiz:[{prompt:'Bậc 1 của tổ ong có bao nhiêu ô?',answer:'1',why:'Chỉ có ô tâm.'},{prompt:'Vành bậc 2 thêm bao nhiêu ô?',answer:'6',why:'6×(2−1)=6.'},{prompt:'Ví dụ T=1 có đủ một bậc không? (YES/NO)',answer:'YES',why:'T đúng tổng bậc 1.'}],
 mistake:{wrong:'Chỉ kiểm T chia hết cho 6.',why:'Tổng đầy vành gồm cả ô tâm, không chỉ số ô trên một vành. T=6 có 6 ô nhưng thiếu ô tâm cho tổ ong bậc 2 (7 ô).',input:'6',wrongOutput:'YES'},
 challenge:{input:'61',output:'YES',why:'Tổng các bậc là 1,7,19,37,61; bậc 5 đúng 61 ô.'},
 tests:[fix('1','YES','Ví dụ gốc.'),fix('2','NO','Ví dụ gốc.'),fix('6','NO','Thiếu một ô bậc 2.'),fix('7','YES','Đủ bậc 2.'),fix('8','NO','Thừa một ô.'),fix('19','YES','Đủ bậc 3.'),fix('37','YES','Đủ bậc 4.'),fix('61','YES','Đủ bậc 5.'),fix('997057','YES','Một tổng đủ vành lớn, bậc 577.'),fix('1000000','NO','Giới hạn, không đủ vành.') ]
};
const lessons={MP144,LH243};if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
