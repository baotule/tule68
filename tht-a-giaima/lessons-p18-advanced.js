(function(root){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const txt=(x,y,v,size=16,color='#234b63',anchor='start',weight=700)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" font-size="${size}" font-weight="${weight}">${esc(v)}</text>`;
const rect=(x,y,w,h,fill,stroke='none',r=0)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
const bg=(title,sub)=>rect(0,0,640,320,'#edf5fa','none',20)+txt(24,30,title,20)+txt(24,51,sub,13,'#4c6a83');
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const fix=(input,output,why)=>({input,output,why});
function numline(s,n){s=s.trim();if(!/^\d+(?:[^\S\r\n]+\d+)*$/.test(s))throw Error('Nhập các số nguyên đúng định dạng.');const a=s.split(/\s+/).map(Number);if(a.length!==n||a.some(v=>!Number.isSafeInteger(v)))throw Error('Số lượng hoặc giá trị không hợp lệ.');return a;}
const tgCode=`N,H,M = map(int,input().split())
a = list(map(int,input().split()))
a.sort()
budget = H*60+M
used = 0
count = 0
for t in a:
    if used+t > budget:
        break
    used += t
    count += 1
print(count,budget-used)`;
function scheduleScene(a,sorted,budget,used,count,i,stage){
 let s=bg('Chọn bài tập ngắn nhất trước','Nhiều bài nhất; khi cùng số bài, chọn tổng phút nhỏ nhất.');
 const arr=stage==='read'?a:sorted,N=arr.length,start=Math.max(0,Math.min(i-4,Math.max(0,N-10))),end=Math.min(N,start+10);
 s+=txt(24,76,stage==='read'?'DANH SÁCH GỐC':`DANH SÁCH ĐÃ XẾP · mốc ${start+1}–${end}/${N}`,12,'#52758b');
 for(let j=start;j<end;j++){const x=24+(j-start)*59,selected=stage!=='read'&&j<count,active=j===i&&stage==='stop';s+=rect(x,85,48,55,selected?'#cdeee0':active?'#f3dad8':'#fff',selected?'#70b49e':active?'#c87970':'#b0ccd9',8)+txt(x+24,103,'#'+(j+1),j>=9999?8:10,'#55788b','middle')+txt(x+24,127,arr[j],arr[j]>9999?10:16,'#26536d','middle',800);}
 s+=rect(24,154,592,93,'#fff','#bfd6df',12)+txt(36,174,'QUỸ PHÚT',11,'#52788a')+txt(604,175,budget,19,'#28647b','end',800);
 s+=rect(36,185,568,20,'#e4edea','none',8)+rect(36,185,568*used/budget,20,'#70c1a5','none',8);
 s+=txt(36,228,`Đã dùng ${used} phút`,14,'#2d7b68')+txt(604,228,`Còn ${budget-used} phút`,14,'#57758b','end');
 s+=rect(24,260,286,43,'#dceee6','none',9)+txt(36,277,'SỐ BÀI ĐÃ CHỌN',11,'#4f786c')+txt(298,293,count,23,'#246f5c','end',800);
 s+=rect(330,260,286,43,stage==='stop'?'#f6dedd':'#f9e9c1','none',9)+txt(342,277,stage==='stop'?'BÀI TIẾP THEO VƯỢT QUỸ':'TRẠNG THÁI',10,'#876d37')+txt(604,292,stage==='stop'?sorted[i]+' phút':stage==='done'?'Hoàn thành tối ưu':'Đang xét',15,'#775e27','end');
 s+=txt(24,315,'Chỉ hiện cửa sổ đại diện; tất cả bài được xét đúng thứ tự đã sắp.',10,'#52758b');
 return s;
}
const TG039={
 metric:{key:'count',label:'Số bài đã chọn'},
 hook:'Xếp bài ngắn trước để làm được nhiều nhất và còn nhiều thời gian nghỉ nhất.',
 concept:[{title:'Đổi giờ ra phút',text:'Quỹ có H giờ M phút, bằng H*60+M phút.'},{title:'Ưu tiên bài ngắn',text:'Với bất kỳ k bài, k bài ngắn nhất có tổng thời gian không lớn hơn k bài nào khác.'},{title:'Dừng đúng lúc',text:'Nếu bài ngắn nhất chưa chọn cũng không vừa quỹ còn lại, mọi bài phía sau đều không vừa.'}],
 strategy:[{title:'Sắp tăng dần',formula:'a.sort(); budget=H*60+M',text:'Duyệt từ thời lượng nhỏ nhất.'},{title:'Chọn khi đủ thời gian',formula:'if used+t > budget: break',text:'Nếu không vượt, cộng t vào used và tăng count.'},{title:'Tối ưu kép',formula:'print(count,budget-used)',text:'Prefix dài nhất khả thi cho nhiều bài nhất. Trong số cách chọn đúng count bài, prefix dùng ít phút nhất.'}],
 python:tgCode,parse(raw){const lines=String(raw).trim().split(/\r?\n/);if(lines.length!==2)throw Error('Dòng 1 nhập N H M, dòng 2 nhập N thời lượng.');const [N,H,M]=numline(lines[0],3);if(N<1||N>100000||H>1000||M>59||H*60+M<1)throw Error('Kiểm tra giới hạn N,H,M.');const a=numline(lines[1],N);if(a.some(t=>t<1||t>100000))throw Error('Mỗi thời lượng từ 1 đến 100000 phút.');return {N,H,M,a};},
 trace({N,H,M,a}){const sorted=a.slice().sort((x,y)=>x-y),budget=H*60+M,stride=Math.max(1,Math.ceil(N/28));let used=0,count=0,frames=[],prev=-1,last=0;
 const mk=(line,title,detail,i,stage,extra={})=>frame(line,title,detail,{N,H,M,budget,used,count,...extra},scheduleScene(a,sorted,budget,used,count,i,stage));
 frames.push(mk(2,'Nhận danh sách gốc','Các bài chưa theo thứ tự độ dài.',0,'read'));
 frames.push(mk(6,'Xếp bài theo thời lượng',`Sắp tăng dần và đổi quỹ thành ${budget} phút.`,0,'sort'));
 for(let i=0;i<N;i++){const t=sorted[i];last=i;if(used+t>budget){frames.push(mk(9,'Dừng trước bài không vừa',`Bài tiếp theo ${t} phút, còn ${budget-used}; không bài phía sau nào ngắn hơn nó.`,i,'stop',{t}));break;}used+=t;count++;
  if(i<10||i===N-1||i%stride===stride-1){const gap=i-prev-1;frames.push(mk(11,'Chọn bài ngắn tiếp theo',(gap>0?`Đã chọn đúng ${gap} bài ở giữa (gộp hiển thị). `:'')+`Thêm ${t} phút; đã dùng ${used}, còn ${budget-used}.`,i,'scan',{t}));prev=i;}
 }
 const output=count+' '+(budget-used);frames.push(mk(12,'In kết quả',`Tối đa ${count} bài, số phút nghỉ lớn nhất ${budget-used}.`,last,'done',{output}));return {output,frames};
 },
 quiz:[{prompt:'Ví dụ 1, 1 giờ bằng bao nhiêu phút?',answer:'60',why:'1×60=60.'},{prompt:'Ba bài ngắn nhất có tổng bao nhiêu phút?',answer:'45',why:'10+15+20=45.'},{prompt:'Số bài tối đa và phút dư (hai số)?',answer:'3 15',why:'Bài thứ tư làm tổng vượt60; dư15.'}],
 mistake:{wrong:'Giữ nguyên thứ tự nhập và dừng khi bài đầu tiên không vừa.',why:'Có thể bỏ lỡ bài ngắn nằm phía sau. Ví dụ quỹ10, các bài11,1 thì dừng ngay sẽ được0 bài, trong khi làm bài1 vẫn được.',input:'2 0 10\n11 1',wrongOutput:'0 10'},
 challenge:{input:'4 0 8\n5 3 1 4',output:'3 0',why:'Chọn 1,3,4 tổng8; ba bài.'},
 tests:[fix('5 1 0\n25 10 30 15 20','3 15','Ví dụ gốc.'),fix('4 0 40\n12 18 10 25','3 0','Ví dụ gốc.'),fix('1 0 1\n1','1 0','Nhỏ nhất vừa khít.'),fix('1 0 1\n2','0 1','Không bài nào vừa.'),fix('2 0 10\n11 1','1 9','Bài ngắn phía sau.'),fix('3 0 20\n2 3 4','3 11','Làm hết.'),fix('4 0 8\n5 3 1 4','3 0','Vừa đủ.'),fix('4 0 6\n3 3 3 3','2 0','Cùng thời lượng.'),fix('100000 1000 59\n'+Array(100000).fill(1).join(' '),'60059 0','Giới hạn, nhiều bài ngắn.'),fix('100000 1000 59\n'+Array(100000).fill(100000).join(' '),'0 60059','Giới hạn, không bài nào vừa.') ]
};
const blockCode=`N,B,K = map(int,input().split())
block = (K-1)//B
start = block*B+1
end = min(N,start+B-1)
if block%2 == 0:
    ans = start+end-K
else:
    ans = K
print(ans)`;
function blockScene(N,B,K,block,start,end,ans,stage){
 let s=bg('Khối lẻ bị lật','Khối đếm từ 1: khối lẻ đảo chiều; khối chẵn giữ nguyên.');
 s+=rect(24,65,286,44,'#dcebf8','none',9)+txt(36,82,'KHỐI CHỨA K',11,'#52778b')+txt(298,96,stage>=1?'Khối '+(block+1):'…',19,'#285f76','end',800);
 s+=rect(330,65,286,44,'#e0eee6','none',9)+txt(342,82,'BIÊN THẬT CỦA KHỐI',11,'#52786e')+txt(604,96,stage>=2?`[${start}, ${end}]`:'…',19,'#246f5b','end',800);
 let idx=[];if(N<=10)idx=Array.from({length:N},(_,i)=>i+1);else{const a=Math.max(1,Math.min(K-4,N-9));idx=Array.from({length:10},(_,i)=>a+i);}
 const row=(y,after)=>{let out='';idx.forEach((p,j)=>{const x=24+j*59,bi=Math.floor((p-1)/B),l=bi*B+1,r=Math.min(N,l+B-1),v=after&&bi%2===0?l+r-p:p,selected=p===K,fill=selected?'#f9e1a8':bi%2===0?'#dceee6':'#dcebf8';
 out+=rect(x,y,48,42,fill,selected?'#c3902e':'#adc9d7',8)+txt(x+24,y+14,'#'+p,10,'#53778b','middle')+txt(x+24,y+32,stage>=3||!after?v:'…',16,'#29546b','middle',800);});return out;};
 s+=txt(24,127,'TRƯỚC LẬT · số ở từng vị trí',11,'#52758b')+row(136,false);
 s+=txt(24,199,'SAU LẬT · cửa sổ vị trí thật',11,'#52758b')+row(208,true);
 if(stage>=3&&block%2===0)s+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M 260 190 Q 320 168 380 190" fill="none" stroke="#31977c" stroke-width="2.5" stroke-linecap="round"/>`;
 s+=rect(24,265,592,39,'#fff','#bed5df',9)+txt(36,288,stage>=3?(block%2===0?'Khối lẻ: lật phần có thật.':'Khối chẵn: giữ nguyên.'):'Đang xác định khối.',14,'#4b7387')+txt(604,291,stage>=3?'Giá trị '+ans:'…',21,'#246a5a','end',800);
 s+=txt(24,315,'Khối cuối thiếu B chỉ lật các phần tử hiện có; không thêm số giả.',10,'#52758b');
 return s;
}
const DL131={
 metric:{key:'ans',label:'Giá trị tại K'},
 hook:'Tìm khối chứa vị trí K, rồi dùng hai đầu thật để đọc đối xứng nếu khối lẻ bị lật.',
 concept:[{title:'Khối từ 1',text:'Khối 1,3,5,… bị lật. Chỉ số khối tính từ 0 sẽ là 0,2,4,… khi bị lật.'},{title:'Khối cuối có thể ngắn',text:'Đầu khối là block*B+1, cuối không vượt N. Không thêm phần tử giả vào khối thiếu.'},{title:'Lật là đối xứng vị trí',text:'Trong khối [start,end], vị trí K sau lật lấy giá trị start+end−K; khối giữ nguyên lấy K.'}],
 strategy:[{title:'Tìm khối',formula:'block = (K-1)//B',text:'Trừ 1 để đưa vị trí về chỉ số 0.'},{title:'Tìm biên thật',formula:'start=block*B+1; end=min(N,start+B-1)',text:'Lấy min để xử lý phần cuối thiếu B.'},{title:'Xét chẵn/lẻ chỉ số',formula:'if block%2==0: ans=start+end-K; else: ans=K',text:'Chỉ số chẵn tương ứng khối lẻ theo cách đánh số 1.'}],
 python:blockCode,parse(raw){const [N,B,K]=numline(String(raw),3);if(/[\r\n]/.test(String(raw).trim())||N<1||N>2000||B<1||B>N||K<1||K>N)throw Error('Cần 1≤B,K≤N≤2000 trên một dòng.');return [N,B,K];},
 trace([N,B,K]){const block=Math.floor((K-1)/B),start=block*B+1,end=Math.min(N,start+B-1),ans=block%2===0?start+end-K:K,output=String(ans);
 const mk=(line,title,detail,stage,vars)=>frame(line,title,detail,{N,B,K,...vars},blockScene(N,B,K,block,start,end,ans,stage));
 return {output,frames:[mk(1,'Nhận dãy và K',`Dãy 1…${N}, mỗi khối dài tối đa ${B}.`,0,{ans:'Chưa tính'}),mk(2,'Tìm khối',`block=(${K}−1)//${B}=${block} (tức khối ${block+1}).`,1,{block,ans:'Chưa tính'}),mk(4,'Tìm hai đầu thật',`Khối [${start},${end}], có ${end-start+1} phần tử.`,2,{block,start,end,ans:'Chưa tính'}),mk(block%2===0?6:8,'Tính giá trị ở K',block%2===0?`${start}+${end}−${K}=${ans}, khối bị lật.`:'Khối chẵn giữ nguyên, giá trị K.',3,{block,start,end,ans}),mk(9,'In kết quả',`Giá trị là ${ans}.`,3,{ans,output})]};
 },
 quiz:[{prompt:'Ví dụ N=10,B=3,K=1 thuộc khối số mấy (đếm từ1)?',answer:'1',why:'Vị trí 1 ở khối đầu.'},{prompt:'Khối đầu có biên cuối mấy?',answer:'3',why:'Khối gồm 1,2,3.'},{prompt:'Sau lật, giá trị tại K=1?',answer:'3',why:'Lật thành 3,2,1.'}],
 mistake:{wrong:'end = start+B-1 (không lấy min(N,...))',why:'Khối cuối có thể ngắn. N=8,B=3, khối 3 chỉ có 7,8; lật thành 8,7, không thêm 9.',input:'8 3 7',wrongOutput:'9'},
 challenge:{input:'8 3 7',output:'8',why:'Khối thứ 3 lẻ có hai phần tử 7,8; lật thành 8,7.'},
 tests:[fix('10 3 1','3','Ví dụ gốc.'),fix('10 3 4','4','Ví dụ gốc.'),fix('1 1 1','1','Nhỏ nhất.'),fix('8 3 7','8','Khối cuối lẻ thiếu B.'),fix('8 3 8','7','Cuối khối lẻ thiếu.'),fix('5 3 4','4','Khối cuối chẵn thiếu B giữ nguyên.'),fix('6 6 1','6','Một khối đầy bị lật.'),fix('6 1 4','4','Mỗi khối một phần tử.'),fix('2000 999 1999','2000','Khối cuối lẻ thiếu 997 phần tử.'),fix('2000 1000 1001','1001','Giới hạn, khối chẵn.') ]
};
const remainderCode=`K = int(input())
N = int(input())
a = list(map(int,input().split()))
seen = [-1]*K
ok = False
for i in range(N):
    r = a[i]%K
    if seen[r] != -1:
        ok = True
        break
    seen[r] = i
print("YES" if ok else "NO")`;
function remScene(K,a,seen,i,r,ok,stage){
 let s=bg('Kiểm tra hai thẻ cùng số dư','Mỗi số dư 0…K−1 là một ngăn; lần thứ hai gặp ngăn đã có là YES.');
 s+=rect(24,65,592,43,'#fff','#bed5df',10)+txt(36,84,'THẺ ĐANG XÉT',11,'#53778b')+txt(220,91,i<0?'…':a[i]+' % '+K+' = '+r,18,'#2b6681')+txt(604,91,`Đã xét ${i+1}/${a.length}`,13,'#55798b','end');
 let bins=Array.from({length:K},(_,j)=>j);if(K>10){const set=new Set([0,K-1]);if(r>=0){set.add(r);if(r>0)set.add(r-1);if(r<K-1)set.add(r+1);}for(let j=0;j<K&&set.size<10;j++)if(seen[j]>=0)set.add(j);bins=[...set].sort((x,y)=>x-y);}
 bins.forEach((v,j)=>{const x=24+(j%5)*119,y=121+Math.floor(j/5)*62,used=seen[v]>=0,active=v===r&&i>=0;
 s+=rect(x,y,113,55,active&&ok?'#f8e0af':used?'#cdeee1':'#fff',active?'#c59336':'#b5cfd9',8)+txt(x+56.5,y+17,'Dư '+v,12,'#53788a','middle')+txt(x+56.5,y+39,used?'Thẻ '+a[seen[v]]:'Trống',15,'#2e6f61','middle',800);});
 s+=rect(24,253,592,50,'#dceee6','none',10)+txt(36,270,'KẾT QUẢ KIỂM TRA',11,'#4f786c');
 s+=txt(36,292,stage==='done'?(ok?'YES: có hai thẻ cùng dư.':'NO: chưa có hai thẻ cùng dư.'):ok?`Cặp ${a[seen[r]]} và ${a[i]} cùng dư ${r}.`:'Đánh dấu ngăn đã gặp.',15,ok?'#237a63':'#497a70');
 if(ok)s+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M 565 271 l 10 10 19 -21" fill="none" stroke="#269579" stroke-width="3.5" stroke-linecap="round"/>`;
 s+=txt(24,315,'Mỗi ngăn giữ thẻ đầu tiên; khi K lớn chỉ hiện ngăn đại diện có số dư thật.',10,'#52758b');
 return s;
}
const DT146={
 metric:{key:'seen_count',label:'Số dư đã gặp'},
 hook:'Chia từng thẻ cho K và đưa vào ngăn số dư; gặp ngăn đã có thì dừng.',
 concept:[{title:'Các số dư có K khả năng',text:'Số dư khi chia K là 0 đến K−1; số dư 0 cũng là nhóm hợp lệ.'},{title:'Ghi lại thẻ đầu tiên',text:'Mỗi ngăn giữ vị trí thẻ đã gặp. Dùng −1 để biểu diễn chưa có thẻ; không nhầm vị trí 0.'},{title:'Hai lần cùng dư',text:'Nếu gặp một số dư đã đánh dấu, có hai vị trí khác nhau cùng dư (kể cả hai giá trị bằng nhau).'}],
 strategy:[{title:'Khởi tạo ngăn',formula:'seen=[-1]*K; ok=False',text:'Tạo K ngăn chưa gặp.'},{title:'Tính dư',formula:'r=a[i]%K',text:'Nếu ngăn đã có seen[r] khác −1, đặt ok=True và dừng; nếu chưa, lưu i.'},{title:'Kết luận',formula:'print("YES" if ok else "NO")',text:'Không tìm được sau khi xét hết thì NO.'}],
 python:remainderCode,parse(raw){const lines=String(raw).trim().split(/\r?\n/);if(lines.length!==3)throw Error('Dòng 1 K, dòng 2 N, dòng 3 N số.');const [K]=numline(lines[0],1),[N]=numline(lines[1],1);if(K<1||K>50||N<1||N>50)throw Error('K,N từ 1 đến 50.');const a=numline(lines[2],N);if(a.some(v=>v>500))throw Error('Mỗi thẻ từ 0 đến 500.');return {K,a};},
 trace({K,a}){const seen=Array(K).fill(-1),frames=[];let ok=false,seen_count=0,last=-1,r=-1;
 const mk=(line,title,detail,stage,vars)=>frame(line,title,detail,{K,N:a.length,seen_count,ok,...vars},remScene(K,a,seen,last,r,ok,stage));
 frames.push(mk(5,'Tạo ngăn số dư','Tất cả K ngăn đều chưa gặp.','start',{}));
 for(let i=0;i<a.length;i++){last=i;r=a[i]%K;if(seen[r]!==-1){ok=true;frames.push(mk(9,'Gặp lại số dư',`Thẻ ${a[i]} và thẻ ${a[seen[r]]} ở hai vị trí khác nhau có cùng dư ${r}.`,'scan',{i,r,'Vị trí đầu':seen[r]+1}));break;}seen[r]=i;seen_count++;frames.push(mk(11,'Đánh dấu ngăn dư '+r,`${a[i]}%${K}=${r}, ngăn chưa gặp; lưu vị trí ${i+1}.`,'scan',{i,r}));}
 const output=ok?'YES':'NO';frames.push(mk(12,'In kết quả',ok?'Tìm thấy hai thẻ cùng dư.':'Đã xét hết, không có số dư lặp.','done',{output}));return {output,frames};},
 quiz:[{prompt:'Ví dụ K=3, số 1 chia cho 3 dư bao nhiêu?',answer:'1',why:'1%3=1.'},{prompt:'Số 4 chia cho 3 dư?',answer:'1',why:'4%3=1, cùng nhóm số 1.'},{prompt:'Ví dụ 1 in gì? (YES/NO)',answer:'YES',why:'Hai thẻ 1 và4 cùng dư1.'}],
 mistake:{wrong:'Chỉ kiểm xem hai giá trị có bằng nhau không.',why:'Hai số khác nhau vẫn có cùng dư khi hiệu chia hết K. Ví dụ 1 và4 cùng dư1 khi chia3.',input:'3\n2\n1 4',wrongOutput:'NO'},
 challenge:{input:'5\n4\n0 1 5 9',output:'YES',why:'0 và5 cùng dư0.'},
 tests:[fix('3\n4\n1 2 4 5','YES','Ví dụ gốc.'),fix('3\n2\n1 2','NO','Ví dụ gốc.'),fix('1\n1\n0','NO','Chỉ một thẻ.'),fix('1\n2\n0 500','YES','K=1 mọi dư đều 0.'),fix('5\n2\n0 5','YES','Trùng dư0.'),fix('5\n2\n2 2','YES','Hai lần xuất hiện giá trị bằng nhau.'),fix('4\n4\n0 1 2 3','NO','Mỗi ngăn đúng một thẻ.'),fix('50\n50\n'+Array.from({length:50},(_,i)=>i).join(' '),'NO','Giới hạn đủ 50 dư khác nhau.'),fix('50\n50\n'+Array.from({length:49},(_,i)=>i).concat(500).join(' '),'YES','Trùng ở cuối.'),fix('7\n3\n1 9 17','NO','Dư 1,2,3.') ]
};
const bacteriaCode=`N = int(input())
x = N
ones = 0
bits = 0
while x > 0:
    ones += x%2
    bits += 1
    x //= 2
y = N
low = 1
while y%2 == 0:
    low *= 2
    y //= 2
print(ones,low,bits)`;
function binaryScene(N,x,ones,bits,rem,y,low,stage){
 let s=bg('Nhân đôi và biểu diễn nhị phân','Một tế bào thả thêm có thể đóng góp một lũy thừa của 2 sau các đêm.');
 const pill=(x,y,w,label,v,color)=>rect(x,y,w,45,color,'none',9)+txt(x+11,y+14,label,10,'#52778b')+txt(x+w-11,y+33,v,String(v).length>13?12:19,'#295e75','end',800);
 s+=pill(24,66,286,'N TẾ BÀO',N,'#dcebf8')+pill(330,66,286,'x CÒN LẠI SAU CHIA 2',x,'#e2eee6');
 const str=rem.slice().reverse().join(''),display=str.length<=16?str:str.slice(0,7)+'…'+str.slice(-8);
 s+=rect(24,124,592,64,'#fff','#bed5df',11)+txt(36,142,'CÁC BIT ĐÃ LẤY · GHÉP NGƯỢC THỨ TỰ CHIA DƯ',10,'#52778b');
 if(display.length){[...display].forEach((ch,j)=>{const xx=36+j*34;s+=rect(xx,149,29,28,ch==='1'?'#8ed0b5':ch==='0'?'#deebf4':'#fff',ch==='1'?'#64aa93':'#b7cbd6',5)+txt(xx+14.5,169,ch,16,'#285b67','middle',800);});}else s+=txt(36,170,'Chưa có bit.',14,'#58798b');
 s+=pill(24,201,286,'SỐ BIT 1',ones,'#dbeee6')+pill(330,201,286,'SỐ BIT ĐÃ LẤY',bits,'#dcebf8');
 s+=pill(24,259,286,'LŨY THỪA 2 CHIA HẾT',stage==='bits'?'…':low,'#f9e8bf')+pill(330,259,286,'y SAU CHIA 2',stage==='bits'?'…':y,'#e3edf3');
 if(stage==='done')s+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M 283 250 l 8 7 15 -15" fill="none" stroke="#2b937b" stroke-width="3" stroke-linecap="round"/>`;
 s+=txt(24,315,'Dãy bit dài được rút gọn có dấu …; bộ đếm và lũy thừa ghi chính xác.',10,'#52758b');
 return s;
}
const MP123={
 metric:{key:'ones',label:'Số bit 1'},
 hook:'Chia nguyên cho 2 để lấy từng bit, rồi dùng vòng lặp tìm lũy thừa 2 lớn nhất chia hết N.',
 concept:[{title:'Tế bào nhân đôi',text:'Một tế bào thả sớm hơn một đêm đóng góp gấp đôi. Mỗi lần thả tương ứng một lũy thừa 2 tại thời điểm đích.'},{title:'Nhị phân và ít tế bào nhất',text:'Hai đóng góp bằng nhau 2^k có thể gộp thành một 2^(k+1), giảm số thả. Dạng nhị phân chỉ còn 0 hoặc 1 ở mỗi bậc, nên số bit 1 là tối thiểu.'},{title:'Lũy thừa 2 chia hết',text:'Chia N cho 2 liên tiếp khi còn chẵn; sau mỗi lần chia, nhân low với 2. Khi số còn lại lẻ thì low lớn nhất.'}],
 strategy:[{title:'Đếm bit bằng chia 2',formula:'ones += x%2; bits+=1; x//=2',text:'Số dư 0 hoặc 1 là bit cuối; chia nguyên bỏ bit đó. Dừng khi x=0.'},{title:'Lấy lũy thừa chia hết',formula:'while y%2==0: low*=2; y//=2',text:'Bắt đầu low=1; mỗi lần N còn chẵn thì nhân thêm một 2.'},{title:'In ba số',formula:'print(ones,low,bits)',text:'Không dùng hàm bit chuyên biệt. Python số nguyên giữ chính xác N tới 10^18.'}],
 python:bacteriaCode,parse(raw){const s=String(raw).trim();if(!/^\d+$/.test(s))throw Error('Nhập một số nguyên N.');const N=BigInt(s);if(N<1n||N>1000000000000000000n)throw Error('N phải từ 1 đến 10^18.');return N;},
 trace(N){let x=N,y=N,ones=0,bits=0,low=1n,rem=[],frames=[];
 const mk=(line,title,detail,stage,vars)=>frame(line,title,detail,Object.fromEntries(Object.entries({N,x,ones,bits,...vars}).map(([k,v])=>[k,typeof v==='bigint'?v.toString():v])),binaryScene(N,x,ones,bits,rem,y,low,stage));
 frames.push(mk(4,'Bắt đầu chia nhị phân','x=N, chưa lấy bit nào.','bits',{}));
 while(x>0n){const old=x,r=Number(x%2n);ones+=r;bits++;rem.push(r);x/=2n;frames.push(mk(8,'Lấy bit thứ '+bits,`${old}%2=${r}; chia nguyên cho 2 còn ${x}. `+(r?'Thêm một bit 1.':'Bit 0.'),'bits',{r}));}
 frames.push(mk(10,'Bắt đầu tìm lũy thừa chia hết','Đặt y=N, low=1.','low',{y,low}));
 while(y%2n===0n){const old=y;low*=2n;y/=2n;frames.push(mk(13,'Chia thêm một thừa số 2',`${old} chẵn; chia còn ${y}, low=${low}.`,'low',{y,low}));}
 const output=ones+' '+low+' '+bits;frames.push(mk(14,'In ba kết quả',`Có ${ones} bit 1; lũy thừa lớn nhất chia hết là ${low}; số bit là ${bits}. y=${y} lẻ, không chia thêm 2.`,'done',{low,y,output}));return {output,frames};},
 quiz:[{prompt:'Ví dụ N=12, 12%2 bằng?',answer:'0',why:'12 chẵn.'},{prompt:'Biểu diễn nhị phân 1100 có mấy bit 1?',answer:'2',why:'Hai chữ số 1.'},{prompt:'Lũy thừa 2 lớn nhất chia hết 12?',answer:'4',why:'12 chia 2 hai lần được 3 lẻ, low=4.'}],
 mistake:{wrong:'Đếm số lần chia chẵn cho 2 rồi dùng luôn làm số bit 1.',why:'Số lần chia chẵn chỉ đếm số 0 ở cuối, không phải số bit1. Với 5=101, không chia chẵn lần nào nhưng có hai bit1.',input:'5',wrongOutput:'0 1 3'},
 challenge:{input:'24',output:'2 8 5',why:'24=11000, hai bit1, 8 là lũy thừa chia hết lớn nhất, 5 bit.'},
 tests:[fix('12','2 4 4','Ví dụ gốc.'),fix('5','2 1 3','Ví dụ gốc.'),fix('1','1 1 1','Nhỏ nhất.'),fix('2','1 2 2','Lũy thừa 2.'),fix('8','1 8 4','Một bit1.'),fix('15','4 1 4','Tất cả bit1.'),fix('24','2 8 5','Nhiều số 0 cuối.'),fix('1024','1 1024 11','Lũy thừa 2 lớn.'),fix('576460752303423488','1 576460752303423488 60','2^59, vượt Number safe.'),fix('1000000000000000000','24 262144 60','Giới hạn 10^18.') ]
};
const lessons={TG039,DL131,DT146,MP123};if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
