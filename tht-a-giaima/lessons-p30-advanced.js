(function(root){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const txt=(x,y,v,size=16,color='#234b63',anchor='start',weight=700)=>`<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${color}" font-weight="${weight}">${esc(v)}</text>`;
const rect=(x,y,w,h,fill,stroke='none',r=0)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" fill="${fill}" stroke="${stroke}" rx="${r}"/>`;
const bg=(title,sub)=>rect(0,0,640,320,'#edf5fa','none',20)+txt(24,30,title,20)+txt(24,51,sub,13,'#4c6a83');
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const fix=(input,output,why)=>({input,output,why});
function ints(raw,n){const t=raw.trim().split(/\s+/);if(t.length!==n||t.some(x=>!/^\d+$/.test(x)||x.length>25))throw Error('Cần đúng số lượng số nguyên dương.');return t.map(BigInt);}
const dtCode=`N, K = map(int, input().split())
if K >= 2*N:
    count = N*N
elif K <= N+1:
    t = K-1
    count = t*(t+1)//2
else:
    d = 2*N-K
    count = N*N - d*(d+1)//2
print(count)`;
function grid(N,K,count,stage,t,d){
 let s=bg('Lưới năng lượng x + y','Xanh: được vào. Cam: vượt ngưỡng. Hàng x, cột y đánh số từ 1.');
 const x=24,y=70,w=230;const small=N<=12n;
 s+=rect(x,y,w,w,'#fff','#bcd5df',5);
 if(small){const n=Number(N),u=w/n;for(let r=1;r<=n;r++)for(let c=1;c<=n;c++){const ok=BigInt(r+c)<=K;const xx=x+(c-1)*u,yy=y+(r-1)*u;s+=rect(xx,yy,u,u,stage?ok?'#a7dac6':'#f3d3b1':'#e5edf0','#fff');s+=txt(xx+u/2,yy+u*.61,r+c,Math.min(16,u*.5),stage?ok?'#24685c':'#a36232':'#57798a','middle');}}
 else {
  s+=rect(x,y,w,w,stage?'#f3d3b1':'#e5edf0','none',5);
  if(stage){const r=Number(K-1n)/Number(N);let points=r>=2?'0,0 1,0 1,1 0,1':r<=1?`0,0 ${r},0 0,${r}`:`0,0 1,0 1,${r-1} ${r-1},1 0,1`;
  // Continuous region illustrates direction only; counts use exact discrete lattice.
  const p=points.split(' ').map(a=>{const [u,v]=a.split(',').map(Number);return `${x+u*w},${y+v*w}`}).join(' ');
  s+=`<polygon points="${p}" fill="#a7dac6"/>`;}
 }
 s+=txt(277,87,`${N} × ${N} ô`,18)+txt(277,108,`Ngưỡng K = ${K}`,14,'#52778b');
 s+=rect(277,119,339,62,'#fff','#bed5df',10)+txt(289,138,'NHÓM TÍNH',11,'#52778b');
 s+=txt(289,164,stage===0?'Chưa xét':K>=2n*N?'Toàn bộ lưới':K<=N+1n?`Tam giác xanh: t = ${t??K-1n}`:`Tam giác cam: d = ${d??2n*N-K}`,17);
 s+=rect(277,192,339,83,'#dceee6','none',10)+txt(289,211,'SỐ Ô THỎA MÃN',11,'#52776c')+txt(289,246,count===null?'…':count,24,'#246e61');
 s+=txt(277,292,small?'Các số trong ô là năng lượng thật.':'Sơ đồ miền liên tục minh họa; đếm ô rời rạc.',11,'#52758b');
 s+=txt(24,316,small?'Một ô ứng với đúng một cặp có thứ tự (x,y).':'Không dựng N×N ô; công thức dùng số hàng và ô thật.',11,'#52758b');
 return s;
}
const DT102={
 metric:{key:'count',label:'Số ô được phép'},
 hook:'Đếm ô theo tam giác góc trên trái, hoặc lấy cả lưới trừ tam giác góc dưới phải.',
 concept:[{title:'Mỗi cặp là một ô',text:'x là hàng, y là cột; (x,y) khác (y,x) nếu hai số khác nhau.'},{title:'Vùng năng lượng thấp',text:'Theo hàng, số ô được vào giảm dần một ô khi đi xuống. Tổng 1+2+…+t bằng t(t+1)/2 (ghép hai dãy ngược).'}, {title:'Đếm phần bù',text:'K lớn thì vùng không được vào là tam giác ở góc dưới phải; dễ đếm hơn cả vùng xanh.'}],
 strategy:[{title:'Toàn bộ lưới',text:'Năng lượng lớn nhất là 2N. Nếu K≥2N, tất cả ô hợp lệ.',formula:'count=N*N'},{title:'Tam giác phía trên',text:'Nếu K≤N+1, độ dài hàng lần lượt K−1, K−2, …, 1.',formula:'t=K−1; count=t*(t+1)//2'},{title:'Bỏ tam giác phía dưới',text:'Nếu N+1<K<2N, phần bị loại có d=2N−K hàng, độ dài 1,…,d.',formula:'count=N*N−d*(d+1)//2'}],
 python:dtCode,
 parse(raw){const [N,K]=ints(raw,2);if(N<1n||N>1000000000n||K<2n||K>2000000000n)throw Error('N phải 1..10^9, K phải 2..2×10^9.');return {N,K};},
 trace({N,K}){let count=null,t=null,d=null,frames=[];const add=(line,title,detail,stage)=>frames.push(frame(line,title,detail,{N:String(N),K:String(K),...(t===null?{}:{t:String(t)}),...(d===null?{}:{d:String(d)}),...(count===null?{}:{count:String(count)})},grid(N,K,count,stage,t,d)));add(1,'Đọc dữ kiện','Xem giới hạn lưới và ngưỡng.',0);if(K>=2n*N){count=N*N;add(3,'Toàn bộ ô hợp lệ',`Năng lượng lớn nhất ${2n*N} không vượt K.`,1);}else if(K<=N+1n){t=K-1n;add(5,'Tam giác xanh',`Có ${t} hàng, lần lượt từ ${t} đến 1 ô.`,1);count=t*(t+1n)/2n;add(6,'Cộng số ô',`Tổng từ 1 đến ${t} là ${count}.`,1);}else{d=2n*N-K;add(8,'Tam giác cam',`Phần bị loại có ${d} hàng, độ dài từ 1 đến ${d}.`,1);count=N*N-d*(d+1n)/2n;add(9,'Trừ phần bị loại',`${N*N} − ${d*(d+1n)/2n} = ${count}.`,1);}add(10,'In số ô',`Có đúng ${count} ô.`,1);return {output:String(count),frames};},
 quiz:[{prompt:'Ví dụ 1 N=4,K=5: hàng đầu tiên có mấy ô được vào?',answer:'4',why:'x=1 nên y≤4.'},{prompt:'Hàng thứ hai có mấy ô được vào?',answer:'3',why:'x=2 nên y≤3.'},{prompt:'Cả lưới có bao nhiêu ô thỏa mãn?',answer:'10',why:'4+3+2+1=10.'}],
 mistake:{wrong:'Luôn dùng tam giác t=K−1 dù t>N.',why:'Tam giác sẽ vươn ra ngoài lưới; khi K>N+1 cần trừ phần bù.',input:'4 6',wrongOutput:'15'},
 challenge:fix('1000000000 1999999999','999999999999999999','Chỉ ô cuối (N,N) không thỏa mãn.'),
 tests:[fix('4 5','10','Ví dụ gốc 1'),fix('4 6','13','Ví dụ gốc 2'),fix('1 2','1','N=1'),fix('5 2','1','Ngưỡng nhỏ nhất'),fix('5 5','10','Tam giác chưa đến cạnh'),fix('5 6','15','Tam giác vừa cạnh'),fix('5 7','19','Phần bù'),fix('5 9','24','Thiếu đúng ô cuối'),fix('5 10','25','Đủ mọi ô'),fix('5 2000000000','25','K rất lớn'),fix('1000000000 1000000001','500000000500000000','Tam giác lớn nhất'),fix('1000000000 2000000000','1000000000000000000','Cả lưới lớn nhất'),fix('1000000000 1999999999','999999999999999999','Còn thiếu 1 ô')]
};
const mpCode=`A, B = map(int, input().split())
gap = abs(A-B)
if gap == 0:
    print("BINH THANG")
else:
    print("AN THANG", gap)`;
function piles(A,B,gap,stage){let s=bg('Hai đống sỏi — chiến thuật đối xứng','Mỗi lượt chỉ bốc từ một đống; lấy viên cuối là thắng.');
 const big=Math.max(A,B),scale=165/big;
 for(const [i,v] of [A,B].entries()){const x=24+i*300,col=i===0?'#68bda8':'#81a7db';s+=rect(x,69,292,158,'#fff','#bed5df',12)+txt(x+12,91,i===0?'ĐỐNG A':'ĐỐNG B',13,'#52778b');
 if(big<=24){for(let j=0;j<v;j++){const cx=x+30+(j%8)*32,cy=112+Math.floor(j/8)*31;s+=`<ellipse cx="${cx}" cy="${cy}" rx="12" ry="9" fill="${col}" stroke="#658c93"/>`;}}
 else{s+=txt(x+12,122,'Số lượng gộp, không vẽ viên giả.',11,'#52778b');s+=rect(x+15,140,260,23,'#e3eaf0','none',5)+rect(x+15,140,260*v/big,23,col,'none',5);}
 s+=txt(x+14,209,`${v} viên`,20,'#285e77');}
 s+=rect(24,240,592,64,'#dceee6','none',10)+txt(36,258,stage===0?'CHƯA SO SÁNH':'CHÊNH LỆCH HAI ĐỐNG',11,'#52776c')+txt(36,285,stage===0?'…':`${gap} viên`,22,'#246e61');
 if(stage>=2){const msg=gap===0?'BÌNH LUÔN ĐI ĐỐI XỨNG':`AN BỐC ${gap} VIÊN TỪ ĐỐNG ${A>B?'A':'B'}`;s+=txt(604,285,msg,Math.min(16,480/msg.length),'#246e61','end');}
 s+=txt(24,317,stage>=2?gap===0?'Đã cân bằng; người đi sau lấy bù ở đống kia.':`Sau nước mở màn: hai đống đều còn ${Math.min(A,B)} viên.`:'Chưa thực hiện nước đi.',11,'#52758b');
 return s;}
const MP029={
 metric:{key:'gap',label:'Chênh lệch hai đống'},
 hook:'Hai đống bằng nhau: người đi sau có thế đối xứng. Nếu lệch, An bốc đúng phần chênh để giành thế đó.',
 concept:[{title:'Luật đúng một đống',text:'Mỗi lượt chỉ chọn một đống và lấy ít nhất một viên. Không thể lấy ở cả hai đống cùng lúc.'},{title:'Thế cân bằng',text:'Nếu hai đống bằng nhau, người đi sau luôn có đủ số viên trong đống kia để bắt chước lượt trước.'},{title:'Lấy viên cuối',text:'Mỗi lượt bắt chước khôi phục trạng thái bằng nhau. Cuối cùng hai đống trở về 0 sau lượt bắt chước, người bắt chước thắng.'}],
 strategy:[{title:'So chênh lệch',text:'Tính hiệu không âm của hai đống.',formula:'gap=abs(A−B)'},{title:'Nếu cân bằng',text:'An bắt đầu ở thế bằng; Bình có thể bắt chước mọi lượt của An.',formula:'gap=0 → BINH THANG'},{title:'Nếu lệch nhau',text:'An lấy gap từ đống lớn để tạo cân bằng, rồi bắt chước Bình. Đây là cách duy nhất đưa về thế cân bằng.',formula:'gap>0 → AN THANG gap'}],
 python:mpCode,parse(raw){const [A,B]=ints(raw,2);if(A<1n||A>1000000000000000n||B<1n||B>1000000000000000n)throw Error('A và B đều từ 1 đến 10^15.');return {A:Number(A),B:Number(B)};},
 trace({A,B}){let gap=null,frames=[];const add=(line,title,detail,stage)=>frames.push(frame(line,title,detail,{A,B,...(gap===null?{}:{gap})},piles(A,B,gap,stage)));add(1,'Đọc hai đống','Chưa so chênh lệch.',0);gap=Math.abs(A-B);add(2,'Tính chênh lệch',`Hai đống lệch ${gap} viên.`,1);if(gap===0){add(4,'Bình có thế đối xứng','An lấy t viên từ một đống thì Bình lấy t viên ở đống còn lại, cho đến hết.',2);return {output:'BINH THANG',frames};}add(6,'An có nước đi thắng',`An lấy ${gap} viên từ đống ${A>B?'A':'B'}, đưa hai đống về cùng ${Math.min(A,B)} viên. Sau đó bắt chước Bình.`,2);return {output:`AN THANG ${gap}`,frames};},
 quiz:[{prompt:'Ví dụ 1: hai đống lệch bao nhiêu viên?',answer:'4',why:'10−6=4.'},{prompt:'An phải lấy 4 viên từ đống nào?',answer:'A',why:'Đống A lớn hơn, 10−4=6.'},{prompt:'Ai giữ thế bắt chước sau khi cân bằng?',answer:'An',why:'Bình đi tiếp, An bắt chước và luôn lấy viên cuối.'}],
 mistake:{wrong:'An luôn thắng vì được đi trước.',why:'Nếu hai đống bằng nhau, Bình bắt chước An mỗi lượt và lấy viên cuối.',input:'8 8',wrongOutput:'AN THANG 0'},
 challenge:fix('1 1000000000000000','AN THANG 999999999999999','Lấy phần chênh khỏi đống B, còn 1 viên mỗi đống.'),
 tests:[fix('10 6','AN THANG 4','Ví dụ gốc 1'),fix('8 8','BINH THANG','Ví dụ gốc 2'),fix('1 1','BINH THANG','Hai đống nhỏ nhất'),fix('1 2','AN THANG 1','B lớn hơn'),fix('2 1','AN THANG 1','A lớn hơn'),fix('5 7','AN THANG 2','B lớn hơn'),fix('7 5','AN THANG 2','A lớn hơn'),fix('1000000000000000 1000000000000000','BINH THANG','Hai đống cực đại bằng nhau'),fix('1000000000000000 1','AN THANG 999999999999999','Chênh lệch lớn nhất'),fix('1 1000000000000000','AN THANG 999999999999999','Chênh lệch lớn ở đống B'),fix('999999999999999 1000000000000000','AN THANG 1','Chênh nhỏ ở dữ liệu lớn')]
};
const lessons={DT102,MP029};
if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
