(function(root){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const txt=(x,y,v,size=16,color='#234b63',anchor='start',weight=700)=>`<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${color}" font-weight="${weight}">${esc(v)}</text>`;
const rect=(x,y,w,h,fill,stroke='none',r=0)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" fill="${fill}" stroke="${stroke}" rx="${r}"/>`;
const bg=(title,sub)=>rect(0,0,640,320,'#edf5fa','none',20)+txt(24,30,title,20)+txt(24,51,sub,13,'#4c6a83');
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const fix=(input,output,why)=>({input,output,why});
function ints(raw,n){const parts=raw.trim().split(/\s+/);if(parts.length!==n||parts.some(x=>!/^\d+$/.test(x)||!Number.isSafeInteger(Number(x))))throw Error('Cần đúng số lượng số nguyên không âm.');return parts.map(Number);}
const dlCode=`N, K = map(int, input().split())
a = list(map(int, input().split()))
left_max = a[0]
best = a[0] + a[K]
for j in range(K, N):
    left_max = max(left_max, a[j-K])
    total = left_max + a[j]
    best = max(best, total)
max_all = max(a)
print(best)
print(max_all)`;
function lightScene(a,K,j,leftI,best,stage,maxAll,current,bestPair){
 const N=a.length;let s=bg('Chọn hai trụ đèn đủ cách xa','Trụ trái phải ở vùng đủ xa; trụ phải đang được xét.');
 const x=24,y=80,w=592,h=124;
 s+=rect(x,y,w,h,'#fff','#bdd5df',10);
 if(j>=K){const u=(w-24)/N;s+=rect(36,95,(j-K+1)*u,91,'#d8eee4','none',4);}
 if(N<=12){
  const u=(w-24)/N;
  for(let i=0;i<N;i++){const cx=36+(i+.5)*u;let fill=i===j?'#e9aa45':i===leftI?'#35a488':j>=K&&i<=j-K?'#80c6b8':'#aabcc9';const bar=25+Math.min(52,a[i]/Math.max(...a)*52);s+=rect(cx-5,176-bar,10,bar,fill,'none',4)+`<circle cx="${cx}" cy="${176-bar}" r="7" fill="${fill}"/>`+txt(cx,190,i+1,11,'#56778b','middle')+txt(cx,171-bar,a[i],Math.min(13,u*.25),'#235b72','middle');}
  if(j>=K&&leftI!==null){const p=36+(leftI+.5)*u,q=36+(j+.5)*u;s+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M${p} 198 H${q}" stroke="#af8337" stroke-width="2.5" stroke-linecap="round"/>`;}
 } else {
  s+=txt(36,115,'TRỤ ĐÈN THEO CHỈ SỐ',11,'#56778b');
  if(j>=K){const u=(w-24)/N;let p=36+(leftI+.5)*u,q=36+(j+.5)*u;s+=`<line x1="36" y1="149" x2="604" y2="149" stroke="#9cbccc" stroke-width="3"/><circle cx="${p}" cy="149" r="6" fill="#35a488"/><circle cx="${q}" cy="149" r="6" fill="#e9aa45"/><path class="cross-highlight" data-draw="true" pathLength="1" d="M ${p} 160 H ${q}" stroke="#af8337" stroke-width="2.5"/>`;s+=txt(36,180,`Vùng đủ xa: vị trí 1–${j-K+1}`,13,'#266b63')+txt(604,180,`Đang xét: ${j+1}`,13,'#805c2d','end');}
  else s+=txt(36,162,`${N} vị trí (gộp trên trục)`,16);
  s+=txt(36,199,'Mỗi điểm biểu diễn chỉ số thật; không dựng thêm trụ giả.',11,'#537b88');
 }
 const left=leftI===null?'…':`${a[leftI]} (vị trí ${leftI+1})`;
 s+=rect(24,217,190,82,'#dceee6','none',10)+txt(36,237,'LỚN NHẤT BÊN TRÁI',11,'#52776b')+txt(36,268,left,Math.min(19,220/left.length),'#246e61');
 s+=rect(225,217,190,82,'#fff','#bed3e0',10)+txt(237,237,'TỔNG CẶP ĐANG XÉT',11,'#52778b')+txt(237,268,current===null?'…':current,24);
 s+=rect(426,217,190,82,'#dcebf8','none',10)+txt(438,237,'TỔNG TỐT NHẤT',11,'#52778b')+txt(438,263,best===null?'…':best,24,'#236483');
 if(bestPair)s+=txt(438,286,`Vị trí ${bestPair[0]+1} & ${bestPair[1]+1}`,11,'#52778b');
 s+=txt(24,314,stage>=3?`Lớn nhất cả dãy: ${maxAll}`:`Khoảng cách yêu cầu ≥ ${K} vị trí.`,12,'#52758b');
 return s;
}
const DL045={
 metric:{key:'best',label:'Tổng cặp tốt nhất'},
 hook:'Khi xét trụ phải j, chỉ chọn trụ trái ở vị trí không vượt j−K; ghi nhớ trụ sáng nhất đủ xa.',
 concept:[{title:'Khoảng cách hợp lệ',text:'Hai vị trí i<j cách nhau ít nhất K bước nghĩa là i≤j−K, không phải có K ô chen giữa.'},{title:'Vùng trái mở rộng',text:'Khi j tăng một, vùng đủ xa thêm đúng một trụ mới. Giữ giá trị lớn nhất từ các trụ đủ xa.'},{title:'Hai kết quả khác nhau',text:'Tổng cặp lớn nhất và độ sáng lớn nhất của một trụ là hai yêu cầu riêng.'}],
 strategy:[{title:'Khởi đầu cặp hợp lệ',text:'Cặp đầu là phần tử thứ nhất và thứ K+1.',formula:'best=a[0]+a[K] (chỉ số Python)'},{title:'Quét và chọn lớn nhất',text:'Thêm a[j−K] vào vùng trái; cặp tối ưu có đuôi j là left_max cộng a[j]. Không cần thử lại tất cả i.',formula:'left_max=max(left_max,a[j−K]); best=max(best,left_max+a[j])'},{title:'In hai dòng',text:'Quét cả dãy để tìm lớn nhất của một trụ rồi in sau tổng cặp tốt nhất.',formula:'print(best); print(max(a))'}],
 python:dlCode,
 parse(raw){const t=raw.trim().split(/\s+/);if(t.length<2)throw Error('Thiếu N và K.');const a=ints(raw,t.length);const [N,K]=a;if(N<3||N>100000||K<1||K>=N||a.length!==N+2||a.slice(2).some(v=>v<1||v>1000000))throw Error('Dữ liệu vượt giới hạn đề hoặc thiếu số.');return {N,K,a:a.slice(2)};},
 trace({N,K,a}){let j=-1,leftI=null,best=null,bestPair=null,current=null,maxAll=null,frames=[],stage=0;
 const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N,K,j:j+1,leftI:leftI===null?null:leftI+1,left_max:leftI===null?null:a[leftI],total:current,...(best===null?{}:{best}),bestPair:bestPair&&bestPair.map(i=>i+1),max_all:maxAll},lightScene(a,K,j,leftI,best,stage,maxAll,current,bestPair)));
 add(2,'Đọc các trụ đèn','Mỗi số là độ sáng của một trụ.');leftI=0;add(3,'Ghi nhận trụ đầu','Khởi tạo trái với trụ thứ nhất.');best=a[0]+a[K];bestPair=[0,K];add(4,'Tổng hợp lệ đầu tiên',`Cặp vị trí 1 và ${K+1} có tổng ${best}.`);
 let prev=K-1;for(j=K;j<N;j++){if(a[j-K]>a[leftI])leftI=j-K;const show=N-K<=15||j<K+3||j===N-1||(j-K)%Math.ceil((N-K)/8)===0;if(show){current=null;add(6,'Vùng trái đủ xa',j-prev>1?`Gộp ${j-prev} lượt từ mốc trước; giá trị trái lớn nhất đã tính đúng, cập nhật đến vị trí ${j-K+1}.`:`Vị trí trái mới được phép: ${j-K+1}.`);}current=a[leftI]+a[j];if(show)add(7,'Ghép trụ phải',`${a[leftI]} + ${a[j]} = ${current}.`);if(current>best){best=current;bestPair=[leftI,j];}if(show){add(8,'So với kỷ lục',`Tổng tốt nhất hiện tại: ${best}.`);prev=j;}}
 j=N-1;stage=3;maxAll=a.reduce((m,v)=>Math.max(m,v),0);add(9,'Lớn nhất của một trụ',`Cả dãy có độ sáng lớn nhất ${maxAll}.`);add(11,'In hai kết quả',`Dòng 1: ${best}; dòng 2: ${maxAll}.`);return {output:`${best}\n${maxAll}`,frames};},
 quiz:[{prompt:'Ví dụ 1: K=2, khi j=5, vị trí trái xa nhất có thể chọn đến vị trí nào?',answer:'3',why:'5−2=3; vị trí 1,2,3 đều được phép.'},{prompt:'Trong 4,9,3, giá trị trái lớn nhất là gì?',answer:'9',why:'9 ở vị trí 2, có khoảng cách đến vị trí 5 là 3.'},{prompt:'Ghép 9 với trụ 5 có giá trị 8 được tổng nào?',answer:'17',why:'9+8=17, đạt tổng cặp tốt nhất.'}],
 mistake:{wrong:'Cộng hai số lớn nhất mà không kiểm tra khoảng cách.',why:'Hai trụ sáng nhất có thể đứng sát nhau, không được ghép nếu j−i<K.',input:'4 2\n9 10 1 1',wrongOutput:'19\n10'},
 challenge:fix('5 4\n2 100 99 98 3','5\n100','Chỉ cặp vị trí 1 và 5 đủ xa; lớn nhất một trụ vẫn là 100.'),
 tests:[fix('6 2\n4 9 3 7 8 5','17\n9','Ví dụ gốc 1'),fix('5 3\n10 20 15 6 12','32\n20','Ví dụ gốc 2'),fix('3 1\n1 2 3','5\n3','K=1 cho phép kề nhau'),fix('3 2\n1 100 2','3\n100','Chỉ hai đầu đủ xa'),fix('4 2\n9 10 1 1','11\n10','Hai trụ sáng nhất quá gần'),fix('4 1\n7 7 7 7','14\n7','Mọi trụ bằng nhau'),fix('5 2\n10 1 2 3 4','14\n10','Trụ đầu vẫn là kỷ lục'),fix('5 2\n1 2 3 4 5','8\n5','Trụ trái kỷ lục tăng'),fix('4 3\n1000000 2 3 1000000','2000000\n1000000','Giá trị lớn nhất theo giới hạn'),fix('7 3\n5 4 1 9 2 1 8','17\n9','Kỷ lục cặp xuất hiện cuối')]
};
const dtCode=`N = int(input())
count = 0
start = 1
while start <= N:
    end = min(N, start*10 - 1)
    count = count + end - start + 1
    start = start*100
print(count)`;
function digitScene(N,start,end,count,stage){
 let s=bg('Đếm theo nhóm chữ số lẻ','Chỉ xét 1, 3, 5, 7, 9 chữ số; không duyệt từng số.');
 const groups=[1,100,10000,1000000,100000000];
 for(let i=0;i<groups.length;i++){
  const g=groups[i],h=g*10-1,active=g===start&&stage>=1&&stage<4,done=stage===4&&g<=N||stage>=2&&g<=start&&g<=N&&(g<start||stage>=3),inside=g<=N,qty=inside?Math.min(h,N)-g+1:0;
  const x=24,y=65+i*40;
  s+=rect(x,y,592,34,active?'#fff0c8':done?'#dceee6':inside?'#fff':'#e6edf0',active?'#d49a39':'#c6d8df',7);
  s+=txt(x+12,y+21,`${2*i+1} chữ số`,12,'#245b71')+txt(x+112,y+21,`${g} – ${h}`,13,'#42677e')+txt(605,y+21,done?`+${qty}`:active?(stage===3?`+${qty}`:stage===2?'Tiếp theo':'Đang xét'):inside?'Chờ xét':'Ngoài N',13,done?'#237865':'#526e83','end');
 }
 s+=rect(24,274,290,34,'#dcebf8','none',9)+txt(36,295,`N = ${N}`,15,'#265c7c');
 s+=rect(325,274,291,34,'#dceee6','none',9)+txt(337,295,`Đã đếm: ${count}`,17,'#246e61');
 return s;
}
const DT022={
 metric:{key:'count',label:'Số vé đã đếm'},
 hook:'Chia các số thành nhóm theo số lượng chữ số, cộng nhóm lẻ bằng độ dài đoạn.',
 concept:[{title:'Số chữ số không phải số lẻ',text:'120 có ba chữ số nên được tính dù bản thân là số chẵn.'},{title:'Các đoạn liên tiếp',text:'1–9 có một chữ số, 100–999 có ba chữ số, 10000–99999 có năm chữ số.'},{title:'Cắt đoạn cuối',text:'Nếu N nằm giữa một nhóm thì chỉ đếm từ đầu nhóm đến N.'}],
 strategy:[{title:'Mốc nhóm đầu tiên',text:'Bắt đầu nhóm 1 chữ số tại 1, số đếm ban đầu 0.',formula:'start=1; count=0'},{title:'Cắt theo N rồi đếm',text:'Nhóm bắt đầu ở start và kết thúc tại 10×start−1; không vượt N.',formula:'end=min(N,start*10−1); count+=end−start+1'},{title:'Bỏ nhóm chẵn',text:'Nhân start với 100 để sang nhóm lẻ tiếp theo. Tối đa năm lượt.',formula:'start=start*100'}],
 python:dtCode,
 parse(raw){const [N]=ints(raw,1);if(N<1||N>1000000000)throw Error('N phải từ 1 đến 10^9.');return {N};},
 trace({N}){let count=0,start=1,end=null,frames=[];const add=(line,title,detail,stage)=>frames.push(frame(line,title,detail,{N,start,end,count},digitScene(N,start,end,count,stage)));add(3,'Khởi tạo','Bắt đầu ở nhóm 1 chữ số.',0);while(start<=N){end=Math.min(N,start*10-1);add(5,'Xác định nhóm',`Nhóm được cắt từ ${start} đến ${end}.`,1);count+=end-start+1;add(6,'Cộng số trong nhóm',`Cộng ${end-start+1} số, được tổng ${count}.`,3);start*=100;add(7,'Nhảy hai chữ số',`Mốc tiếp theo là ${start}; bỏ nhóm có số chữ số chẵn.`,2);}add(8,'In kết quả',`Có đúng ${count} số.`,4);return {output:String(count),frames};},
 quiz:[{prompt:'Ví dụ 1: nhóm 1 chữ số có bao nhiêu số?',answer:'9',why:'Từ 1 đến 9.'},{prompt:'Nhóm 3 chữ số đến 120 có bao nhiêu số?',answer:'21',why:'120−100+1=21.'},{prompt:'Tổng hai nhóm bằng bao nhiêu?',answer:'30',why:'9+21=30; không đếm nhóm 10–99.'}],
 mistake:{wrong:'Đếm số lẻ 1,3,5,… thay vì số có số chữ số lẻ.',why:'Chẵn/lẻ của giá trị không quyết định số chữ số. 120 có ba chữ số và được tính.',input:'120',wrongOutput:'60'},
 challenge:fix('10000','910','Thêm đúng số 10000 vào 909 số của các nhóm trước.'),
 tests:[fix('120','30','Ví dụ gốc 1'),fix('1005','909','Ví dụ gốc 2'),fix('1','1','N nhỏ nhất'),fix('9','9','Cuối nhóm một chữ số'),fix('10','9','Đầu nhóm chẵn'),fix('99','9','Cuối nhóm chẵn'),fix('100','10','Đầu nhóm ba chữ số'),fix('999','909','Cuối nhóm ba chữ số'),fix('1000','909','Đầu nhóm bốn chữ số'),fix('100000000','9090910','Đầu nhóm chín chữ số'),fix('1000000000','909090909','N tối đa, nhóm mười chữ số không tính')]
};
const lessons={DL045,DT022};
if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
