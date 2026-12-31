(function(root){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const txt=(x,y,v,size=16,color='#234b63',anchor='start',weight=700)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" font-size="${size}" font-weight="${weight}">${esc(v)}</text>`;
const rect=(x,y,w,h,fill,stroke='none',r=0)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
const bg=(title,sub)=>rect(0,0,640,320,'#edf5fa','none',20)+txt(24,30,title,20)+txt(24,51,sub,13,'#4c6a83');
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const fix=(input,output,why)=>({input,output,why});
const setCode=`N,M = map(int,input().split())
A = set(map(int,input().split()))
B = set(map(int,input().split()))
C = A & B
common_count = len(C)
total = sum(C)
print(common_count)
print(total)`;
function cards(x,y,w,label,sample,count,color){
 let out=rect(x,y,w,91,color,'none',11)+txt(x+11,y+16,label,11,'#4c7285')+txt(x+w-10,y+19,count,17,'#376978','end',800);
 sample.slice(0,4).forEach((v,k)=>{const cx=x+10+(k%2)*(w-17)/2,cy=y+29+Math.floor(k/2)*23;out+=rect(cx,cy,(w-27)/2,20,'#fff','#c4dce3',5)+txt(cx+(w-27)/4,cy+14,v,String(v).length>6?10:13,'#30596e','middle');});
 return out;
}
function setScene(data,stage){
 const {N,M,rawA,rawB,Acount,Bcount,AS,BS,common,commonCount,sum,onlyA,onlyB}=data;
 let s=bg('Giao hai tập mã số','Dữ liệu mẫu của bài toán; không nhập danh sách học sinh thật.');
 if(stage<4){
  s+=cards(24,66,286,'DÃY A · còn lặp',rawA,N,'#dbeaf9')+cards(330,66,286,'DÃY B · còn lặp',rawB,M,'#f9e8c4');
  s+=cards(24,174,286,'TẬP A · phân biệt',stage>=2?AS:[],stage>=2?Acount:'…','#d7ecf8')+cards(330,174,286,'TẬP B · phân biệt',stage>=3?BS:[],stage>=3?Bcount:'…','#f4ebcd');
  s+=txt(24,290,'Mỗi khay hiện tối đa 4 mã đại diện; tiêu đề ghi số phần tử thật.',12,'#56768b');
 }else{
  s+=`<ellipse cx="245" cy="158" rx="118" ry="99" fill="#89c8ee" fill-opacity=".62" stroke="#5c9bc8" stroke-width="2"/><ellipse cx="395" cy="158" rx="118" ry="99" fill="#f0c76a" fill-opacity=".65" stroke="#c99b3d" stroke-width="2"/>`;
  const cols=[{x:172,label:'Chỉ A',sample:onlyA,count:Acount-commonCount},{x:320,label:'Giao',sample:common,count:commonCount},{x:468,label:'Chỉ B',sample:onlyB,count:Bcount-commonCount}];
  for(const c of cols){s+=txt(c.x,115,c.label,14,'#245c6a','middle',800);c.sample.slice(0,3).forEach((v,j)=>s+=txt(c.x,139+j*24,v,String(v).length>6?10:15,'#255663','middle',800));s+=rect(c.x-44,211,88,17,'#f8fbfa','none',4)+txt(c.x,222,`Tổng ${c.count} mã`,10,'#4c7486','middle');}
  if(stage>=5)s+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M 284 230 Q 320 253 356 230" fill="none" stroke="#16866c" stroke-width="3" stroke-linecap="round"/>`;
  s+=rect(24,268,286,35,'#dcefe6','none',9)+txt(35,282,'SỐ MÃ CHUNG',10,'#46776b')+txt(298,294,stage>=5?commonCount:'…',19,'#226c59','end',800);
  s+=rect(330,268,286,35,'#f9e8bf','none',9)+txt(341,282,'TỔNG MÃ CHUNG',10,'#85692b')+txt(604,294,stage>=6?sum:'…',String(sum).length>12?13:19,'#77591c','end',800);
  s+=txt(320,255,'Sơ đồ giao chỉ hiện mã đại diện; counts là số phân biệt thật.',11,'#4f7581','middle');
 }
 return s;
}
const DL029={
 metric:{key:'common_count',label:'Mã chung phân biệt'},
 hook:'Loại mã lặp trong từng danh sách trước, rồi tìm các mã thực sự có ở cả hai.',
 concept:[{title:'Dãy và tập khác nhau',text:'Dãy có thể lặp mã số; tập hợp chỉ giữ mỗi giá trị đúng một lần.'},{title:'Tập giao',text:'Mã thuộc tập giao khi có mặt trong cả A lẫn B. Không phải tất cả mã của hai dãy.'},{title:'Hai kết quả',text:'Đếm số mã chung phân biệt và cộng giá trị mỗi mã chung đúng một lần.'}],
 strategy:[{title:'Tạo tập',formula:'A = set(...); B = set(...)',text:'Python set tự loại các phần tử lặp trong từng dãy.'},{title:'Lấy phần chung',formula:'C = A & B',text:'Ký hiệu & giữa hai tập lấy đúng các giá trị xuất hiện ở cả hai.'},{title:'Đếm và tính tổng',formula:'common_count = len(C); total = sum(C)',text:'Tập rỗng có len=0 và sum=0; in hai số trên hai dòng.'}],
 python:setCode,parse(raw){const lines=String(raw).trim().split(/\r?\n/);if(lines.length!==3||!/^\d+[^\S\r\n]+\d+$/.test(lines[0].trim()))throw Error('Dòng 1 nhập N M, dòng 2 nhập N mã A, dòng 3 nhập M mã B.');const [N,M]=lines[0].trim().split(/\s+/).map(Number);if(![N,M].every(Number.isSafeInteger)||N<1||M<1||N>100000||M>100000)throw Error('N, M từ 1 đến 100000.');function row(line,n){const t=line.trim().split(/\s+/);if(t.length!==n||t.some(x=>!/^\d+$/.test(x)))throw Error('Mỗi dòng phải có đúng số mã nguyên dương đã khai báo.');const a=t.map(Number);if(a.some(x=>!Number.isSafeInteger(x)||x<1||x>1e9))throw Error('Mã phải từ 1 đến 10^9.');return a;}return {A:row(lines[1],N),B:row(lines[2],M)};},
 trace({A,B}){const N=A.length,M=B.length,sa=new Set(A),sb=new Set(B),common=[],onlyA=[],onlyB=[],AS=[],BS=[];let commonCount=0,sum=0;
 for(const x of sa){if(AS.length<4)AS.push(x);if(sb.has(x)){commonCount++;sum+=x;if(common.length<3)common.push(x);}else if(onlyA.length<3)onlyA.push(x);}
 for(const x of sb){if(BS.length<4)BS.push(x);if(!sa.has(x)&&onlyB.length<3)onlyB.push(x);}
 const data={N,M,rawA:A.slice(0,4),rawB:B.slice(0,4),Acount:sa.size,Bcount:sb.size,AS,BS,common,commonCount,sum,onlyA,onlyB};const output=commonCount+'\n'+sum;
 const mk=(line,title,detail,stage,vars)=>frame(line,title,detail,{N,M,...vars},setScene(data,stage));
 return {output,frames:[
 mk(1,'Nhận hai dãy mã số',`Dãy A có ${N} mã nhập; dãy B có ${M} mã nhập. Có thể có mã lặp.`,1,{common_count:'Chưa tính'}),
 mk(2,'Đưa A vào tập hợp',`set loại mã lặp: ${N} giá trị nhập → ${sa.size} giá trị phân biệt; bỏ ${N-sa.size} lượt lặp.`,2,{'Số mã A':sa.size,common_count:'Chưa tính'}),
 mk(3,'Đưa B vào tập hợp',`set loại mã lặp: ${M} giá trị nhập → ${sb.size} giá trị phân biệt; bỏ ${M-sb.size} lượt lặp.`,3,{'Số mã A':sa.size,'Số mã B':sb.size,common_count:'Chưa tính'}),
 mk(4,'Lấy tập giao',`Lấy đúng những mã có trong cả hai tập. ${commonCount===0?'Không có mã chung.':`Có ${commonCount} mã chung phân biệt; sơ đồ chỉ hiện tối đa 3 mã đại diện mỗi miền.`}`,4,{'Số mã A':sa.size,'Số mã B':sb.size,'Mẫu giao':common.join(', ')||'Rỗng',common_count:'Chưa đếm'}),
 mk(5,'Đếm mã chung',`len(C) = ${commonCount}. Mỗi mã được tính đúng một lần.`,5,{common_count:commonCount}),
 mk(6,'Cộng các mã chung',`sum(C) = ${sum}; không cộng lại các lượt nhập trùng.`,6,{common_count:commonCount,total:sum}),
 mk(8,'In hai dòng kết quả',`Dòng 1: ${commonCount}; dòng 2: ${sum}.`,6,{common_count:commonCount,total:sum,output})]};
 },
 quiz:[{prompt:'Ví dụ 1, A có bao nhiêu mã phân biệt?',answer:'4',why:'A có 2,5,8,3; mã 2 lặp chỉ giữ một lần.'},{prompt:'Hai danh sách có bao nhiêu mã chung phân biệt?',answer:'2',why:'3 và 8.'},{prompt:'Tổng các mã chung?',answer:'11',why:'3+8=11.'}],
 mistake:{wrong:'Duyệt từng mã trong B, nếu mã in A thì cộng trực tiếp.',why:'Nếu B lặp mã chung, cách này đếm và cộng một mã nhiều lần. Ví dụ 1 mã 8 và 3 đều xuất hiện hai lần trong B, nên cho 4 và 22 thay vì 2 và 11.',input:'5 6\n2 5 2 8 3\n8 3 9 3 1 8',wrongOutput:'4\n22'},
 challenge:{input:'4 5\n7 7 2 5\n5 5 7 9 9',output:'2\n12',why:'Mã chung là 7 và 5, mỗi mã chỉ tính một lần.'},
 tests:[fix('5 6\n2 5 2 8 3\n8 3 9 3 1 8','2\n11','Ví dụ gốc.'),fix('4 5\n10 20 30 40\n20 10 25 40 20','3\n70','Ví dụ gốc.'),fix('1 1\n1\n1','1\n1','Một mã chung.'),fix('1 1\n1\n2','0\n0','Không giao.'),fix('4 4\n5 5 5 5\n5 5 5 5','1\n5','Mọi mã đều lặp.'),fix('3 3\n1 2 3\n4 5 6','0\n0','Hai tập rời nhau.'),fix('3 3\n3 2 1\n1 3 2','3\n6','Thứ tự khác nhau.'),fix('3 4\n1 1000000000 7\n1000000000 1000000000 7 1','3\n1000000008','Mã lớn, có lặp.'),fix('100000 100000\n'+Array.from({length:100000},(_,i)=>999900001+i).join(' ')+'\n'+Array.from({length:100000},(_,i)=>1000000000-i).join(' '),'100000\n99995000050000','100000 mã phân biệt chung, tổng lớn.'),fix('100000 100000\n'+Array(100000).fill(7).join(' ')+'\n'+Array(100000).fill(8).join(' '),'0\n0','Giới hạn, hai mã lặp rời nhau.') ]
};
const intervalCode=`N = int(input())
a = []
for _ in range(N):
    L,R = map(int,input().split())
    a.append((L,R))
a.sort()
L,R = a[0]
total = 0
blocks = 0
for l,r in a[1:]:
    if l <= R:
        R = max(R,r)
    else:
        total += R-L
        blocks += 1
        L,R = l,r
total += R-L
blocks += 1
print(total)
print(blocks)`;
const showRange=p=>p?'['+p[0]+', '+p[1]+']':'…';
function timelineScene(inputCount,completed,current,next,total,blocks,stage,old,preview){
 let s=bg('Gộp khung giờ trong ngày','Trục thời gian tính bằng phút từ 0 giờ; chạm đầu mút vẫn nối liền.');
 const x0=36,w=568,X=v=>x0+w*v/1440;
 s+=rect(24,66,592,90,'#fff','#bed5df',13)+txt(36,84,'TOÀN NGÀY · 0–1440 PHÚT',11,'#51758a')+rect(x0,98,w,20,'#e1ebf1','none',6);
 for(const [l,r] of completed)s+=`<rect x="${X(l)}" y="98" width="${X(r)-X(l)}" height="20" fill="#65bca1" data-covered="${l},${r}"/>`;
 if(current)s+=rect(X(current[0]),98,X(current[1])-X(current[0]),20,'#e9bd66');
 for(let k=0;k<=4;k++)s+=txt(X(k*360),136,k*6===24?'24:00':String(k*6).padStart(2,'0')+':00',11,'#59778c','middle');
 s+=txt(36,149,'Xanh: đã chốt · vàng: khung đang gộp',10,'#4e7584');
 s+=rect(24,166,592,82,'#fff','#bed5df',13);
 if(stage==='sort'){
  s+=txt(36,183,'TRƯỚC SẮP XẾP · tối đa 3 khoảng đầu',10,'#55778b')+txt(36,199,preview.before.map(showRange).join('  '),12,'#466c80');
  s+=txt(36,218,'SAU SẮP XẾP THEO L',10,'#55778b')+txt(36,235,preview.after.map(showRange).join('  '),12,'#466c80');
 }else{
  const first=old||current,second=next||current;
  s+=txt(36,184,stage==='gap'?'KHUNG VỪA CHỐT':'KHUNG ĐANG XÉT',10,'#597788')+txt(36,205,showRange(first),17,'#2e716c');
  s+=txt(36,220,'KHOẢNG MỚI',10,'#597788')+txt(36,239,showRange(next),17,'#9c7529');
  if(first&&second){const mn=Math.min(first[0],second[0]),mx=Math.max(first[1],second[1]),scale=270/Math.max(1,mx-mn),Z=v=>306+(v-mn)*scale;
   s+=rect(Z(first[0]),183,(first[1]-first[0])*scale,15,'#71c5ab','none',3)+rect(Z(second[0]),210,(second[1]-second[0])*scale,15,'#f1c773','none',3);
   if(stage==='merge'||stage==='touch'){const p=Z(next[0]);s+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M ${p} 179 V 229" fill="none" stroke="#258c77" stroke-width="2" stroke-linecap="round"/>`;}
   s+=txt(306,240,'Phóng đại vùng xét · cùng tỉ lệ phút',10,'#547b8c');
  }
 }
 s+=rect(24,264,286,39,'#d9eee6','none',9)+txt(36,280,'TỔNG PHÚT ĐÃ CHỐT',11,'#48776a')+txt(297,293,total,20,'#236d5b','end',800);
 s+=rect(330,264,286,39,'#f9e9c1','none',9)+txt(342,280,'SỐ KHUNG ĐÃ CHỐT',11,'#83672a')+txt(603,293,blocks,20,'#785c1d','end',800);
 s+=txt(24,315,`N=${inputCount}; mỗi đoạn phút [L,R] có độ dài R−L.`,10,'#53718a');
 return s;
}
const TG017={
 metric:{key:'total',label:'Tổng phút đã chốt'},
 hook:'Sắp xếp lịch trước, nối các khoảng giao nhau hoặc chạm đầu mút; chỉ tính mỗi phút một lần.',
 concept:[{title:'Sắp xếp theo giờ bắt đầu',text:'Lịch nhập chưa chắc theo thứ tự. Sắp xếp L tăng dần để gộp từ sớm đến muộn.'},{title:'Giao hoặc nối tiếp',text:'Nếu l≤R của khung đang gộp, hai khoảng liên tục; cập nhật R=max(R,r). Khoảng nằm trong khung cũ không làm tăng R.'},{title:'Chốt một khung',text:'Khi l>R, có khoảng trống; cộng R−L của khung cũ và tăng số khung. Nhớ cộng khung cuối.'}],
 strategy:[{title:'Sắp xếp lịch',formula:'a.sort(); L,R = a[0]',text:'Sắp theo L (nếu bằng L, theo R); lấy khoảng đầu làm khung hiện tại.'},{title:'Gộp nếu chạm hoặc giao',formula:'if l <= R: R = max(R,r)',text:'Dùng <= để gộp cả chạm đầu mút. max giữ đúng đầu phải khi khoảng mới nằm lồng trong khung cũ.'},{title:'Chốt khi có khoảng trống',formula:'total += R-L; blocks += 1',text:'Mỗi khung đã tách rời chỉ chốt một lần, mở khung mới; ngoài vòng lặp chốt nốt khung đang giữ.'}],
 python:intervalCode,parse(raw){const lines=String(raw).trim().split(/\r?\n/);if(!/^\d+$/.test(lines[0].trim()))throw Error('Dòng đầu nhập N.');const n=Number(lines[0].trim());if(!Number.isSafeInteger(n)||n<1||n>10000||lines.length!==n+1)throw Error('N từ 1 đến 10000; sau dòng đầu phải có đúng N dòng thời gian.');return lines.slice(1).map(line=>{const s=line.trim();if(!/^\d+[^\S\r\n]+\d+$/.test(s))throw Error('Mỗi khung cần hai số nguyên L R.');const [l,r]=s.split(/\s+/).map(Number);if(![l,r].every(Number.isSafeInteger)||l<0||r>1440||l>=r)throw Error('Thời gian phải thỏa 0 ≤ L < R ≤ 1440.');return [l,r];});},
 trace(input){const N=input.length,a=input.slice().sort((p,q)=>p[0]-q[0]||p[1]-q[1]),preview={before:input.slice(0,3),after:a.slice(0,3)},completed=[],frames=[],stride=Math.max(1,Math.ceil((N-1)/28));
 let L=a[0][0],R=a[0][1],total=0,blocks=0,prev=0;
 function mk(line,title,detail,stage,next=null,old=null,current=[L,R],extra={}){return frame(line,title,detail,{N,L,R,total,blocks,...extra},timelineScene(N,completed,current,next,total,blocks,stage,old,preview));}
 frames.push(frame(6,'Sắp xếp khung giờ',`Sắp đủ ${N} khoảng theo thời điểm bắt đầu; hình hiện ba khoảng đầu trước và sau để đối chiếu.`,{N,total:'Chưa tính',blocks:'Chưa tính'},timelineScene(N,[],null,null,'…','…','sort',null,preview)));
 frames.push(mk(9,'Mở khung đầu tiên',`Khung đang giữ là [${L}, ${R}], tổng và số khung đã chốt đều bằng 0.`,'start'));
 for(let i=1;i<N;i++){const [l,r]=a[i],old=[L,R],joined=l<=R,touch=l===R,contained=r<=R;let title,detail,stage,line;
  if(joined){R=Math.max(R,r);title=touch?'Chạm đầu mút · gộp':contained?'Khoảng nằm trong · giữ đầu phải':'Giao nhau · mở rộng';detail=`[${l}, ${r}] ${touch?'chạm đúng đầu mút':contained?'nằm trong khung':'giao với khung'} [${old[0]}, ${old[1]}]. R=max(${old[1]},${r})=${R}.`;stage=touch?'touch':'merge';line=12;}
  else{completed.push(old);total+=old[1]-old[0];blocks++;L=l;R=r;title='Có khoảng trống · chốt khung';detail=`[${l}, ${r}] bắt đầu sau ${old[1]}; chốt [${old[0]}, ${old[1]}], cộng ${old[1]-old[0]} phút rồi mở khung mới.`;stage='gap';line=16;}
  if(i<10||i===N-1||i%stride===0){const gap=i-prev-1;frames.push(mk(line,title,(gap>0?`Đã xét chính xác ${gap} khoảng ở giữa (gộp hiển thị). `:'')+detail,stage,[l,r],old,[L,R],{i,l,r}));prev=i;}
 }
 completed.push([L,R]);total+=R-L;blocks++;
 frames.push(mk(18,'Chốt khung cuối',`Cộng nốt ${R-L} phút của [${L}, ${R}] và tăng một khung. Tổng phút ${total}, số khung ${blocks}.`,'done',null,null,null));
 const output=total+'\n'+blocks;frames.push(mk(20,'In hai dòng kết quả',`In ${total} phút và ${blocks} khung liên tục.`,'done',null,null,null,{output}));return {output,frames};
 },
 quiz:[{prompt:'Hai khung đầu ví dụ 1 gộp thành khung từ phút 480 đến phút mấy?',answer:'600',why:'Hai khoảng 480–540 và 510–600 giao nhau; R=max(540,600)=600.'},{prompt:'Khung vừa gộp dài bao nhiêu phút?',answer:'120',why:'600−480=120.'},{prompt:'Tổng thời gian hoạt động ba tiết là bao nhiêu phút?',answer:'180',why:'Khung đầu 120 phút và khung rời 660–720 dài 60 phút.'}],
 mistake:{wrong:'if l < R: (không xét l == R)',why:'Nếu khoảng mới bắt đầu đúng khi khung cũ kết thúc, phòng vẫn hoạt động liên tục, phải gộp. Dùng < làm đếm thừa số khung.',input:'2\n450 510\n510 550',wrongOutput:'100\n2'},
 challenge:{input:'4\n60 90\n10 50\n35 60\n20 30',output:'80\n1',why:'Sắp xếp: 10–50,20–30,35–60,60–90. Gộp thành 10–90, 80 phút trong một khung.'},
 tests:[fix('3\n480 540\n510 600\n660 720','180\n2','Ví dụ gốc.'),fix('4\n450 510\n510 550\n600 660\n700 740','200\n3','Ví dụ gốc.'),fix('1\n0 1440','1440\n1','Cả ngày.'),fix('2\n0 1\n1 2','2\n1','Chạm đầu mút.'),fix('2\n0 1\n2 3','2\n2','Khoảng trống đúng một phút.'),fix('3\n40 50\n10 90\n20 30','80\n1','Đảo thứ tự và lồng trong.'),fix('3\n20 40\n20 40\n20 40','20\n1','Khoảng trùng hệt.'),fix('3\n100 120\n0 20\n20 100','120\n1','Sắp xếp rồi nối liên tiếp.'),fix('10000\n'+Array(10000).fill('0 1440').join('\n'),'1440\n1','Giới hạn, lặp cả ngày.'),fix('720\n'+Array.from({length:720},(_,i)=>(2*i)+' '+(2*i+1)).join('\n'),'720\n720','Tối đa 720 khung tách rời một phút.') ]
};
const lessons={DL029,TG017};if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
