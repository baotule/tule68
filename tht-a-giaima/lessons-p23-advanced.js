(function(root){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const txt=(x,y,v,size=16,color='#234b63',anchor='start',weight=700)=>`<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${color}" font-weight="${weight}">${esc(v)}</text>`;
const rect=(x,y,w,h,fill,stroke='none',r=0)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" fill="${fill}" stroke="${stroke}" rx="${r}"/>`;
const bg=(title,sub)=>rect(0,0,640,320,'#edf5fa','none',20)+txt(24,30,title,20)+txt(24,51,sub,13,'#4c6a83');
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const fix=(input,output,why)=>({input,output,why});
const min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
function tokens(raw,n){const t=raw.trim().split(/\s+/);if(t.length!==n||t.some(x=>!/^\d+$/.test(x)))throw Error('Cần đúng số lượng số nguyên không âm.');return t.map(BigInt);}
const waterCode=`C, V, A, B, K = map(int, input().split())
cur = max(0, min(C, V + A) - B)
limit = max(0, C - B)
if A > B:
    cur = min(limit, cur + (K - 1) * (A - B))
elif A < B:
    cur = max(0, cur - (K - 1) * (B - A))
print(cur)`;
function waterScene(C,V,A,B,K,cur,stage,first,filled,cap,raw){
 const w=bg('Bể chứa: nạp rồi xả','Mực nước hiển thị theo đúng dung tích và trạng thái đã tính.');
 const level=stage===0?V:cur, ratio=C===0n?0:Number(level)/Number(C);let s=w;
 s+=rect(36,81,248,181,'#fff','#b4d0dd',12)+rect(64,100,192,132,'#dce5ec','#8daebf',6);
 s+=rect(65,231-130*ratio,190,130*ratio,'#3ca5d9','none',2);
 s+=txt(160,253,`${level} / ${C} lít`,13,'#235e7b','middle');
 s+=txt(43,76,`Nạp +${A} lít`,13,'#227c76')+txt(280,283,`Xả −${B} lít`,13,'#b27238','end');
 s+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M 42 91 H 154 V 100" fill="none" stroke="#2b9f9d" stroke-width="5" stroke-linecap="round"/><path d="M 245 232 V 270 H 278" fill="none" stroke="#d9955f" stroke-width="5"/>`;
 s+=rect(306,75,310,69,'#fff','#bed3e0',10)+txt(320,94,'SAU GIỜ ĐẦU',11,'#52778b')+txt(320,115,stage?first+' lít':'Chưa tính',22);
 if(stage)s+=txt(320,132,`Sau nạp: ${filled} lít`,11,'#537b88');
 s+=rect(306,154,310,68,'#fff','#bed3e0',10)+txt(320,173,'MỨC TỐI ĐA SAU XẢ',11,'#52778b')+txt(320,202,stage>=2?cap+' lít':'Chưa tính',22);
 s+=rect(306,232,310,69,'#dceee6','none',10)+txt(320,251,stage>=3?`SAU ${K} GIỜ (GỘP)`:'GIỜ ĐẦU: NẠP → XẢ',11,'#436e68')+txt(320,278,stage>=3?cur+' lít':stage===0?'Bắt đầu':cur+' lít',22,'#206d61');
 if(stage>=3&&K>1n)s+=txt(24,311,`Gộp ${K-1n} giờ còn lại; chặn tại mức 0 hoặc mức tối đa.`,12,'#41647c');
 return s;
}
const MP050={
 metric:{key:'cur',label:'Nước còn lại (lít)'},
 hook:'Bơm nước trước, xả sau; tính giờ đầu rồi tìm quy luật của các giờ còn lại.',
 concept:[{title:'Nạp có giới hạn',text:'Bơm A lít, nước dư tràn ra nên chỉ còn min(C, cur + A).'}, {title:'Xả có giới hạn',text:'Xả B lít, nếu thiếu thì bể cạn. Không bao giờ có lượng âm.'},{title:'Quy luật sau giờ đầu',text:'Sau khi xả, nước không vượt max(0,C−B); nhờ vậy có thể gộp các giờ sau.'}],
 strategy:[{title:'Thực hiện giờ đầu',text:'Nạp rồi xả theo đúng thứ tự.',formula:'cur = max(0, min(C,V+A)−B)'},{title:'Tìm trần sau xả',text:'Nếu B≥C, bể luôn cạn sau xả. Nếu B<C, trần là C−B.',formula:'limit = max(0,C−B)'},{title:'Gộp K−1 giờ',text:'Nếu A>B, nước tăng tối đa đến limit; A<B, giảm tới 0; A=B, giữ nguyên. Từ giờ thứ hai không thể vượt trần sau xả.',formula:'A>B: min(limit,cur+(K−1)(A−B)); A<B: max(0,cur−(K−1)(B−A))'}],
 python:waterCode,
 parse(raw){const [C,V,A,B,K]=tokens(raw,5);if(V>C||C>1000000000000n||A<1n||A>1000000000n||B<1n||B>1000000000n||K<1n||K>1000000000000n)throw Error('Dữ liệu vượt giới hạn đề.');return {C,V,A,B,K};},
 trace({C,V,A,B,K}){const filled=min(C,V+A),first=max(0n,filled-B),cap=max(0n,C-B);let cur=V;const frames=[];const add=(line,title,detail,stage)=>frames.push(frame(line,title,detail,{C:String(C),V:String(V),A:String(A),B:String(B),K:String(K),cur:String(cur),...(stage>=2?{limit:String(cap)}:{})},waterScene(C,V,A,B,K,cur,stage,first,filled,cap)));add(1,'Đọc dữ kiện','Mực nước ban đầu V lít.',0);cur=first;add(2,'Giờ đầu tiên',`Nạp đến ${filled}; xả xong còn ${cur}.`,1);add(3,'Mức trần sau xả',`Không thể còn quá ${cap} lít sau xả.`,2);if(A>B){cur=min(cap,cur+(K-1n)*(A-B));add(5,'Gộp các giờ tăng',`Cộng mức tăng ${A-B} mỗi giờ rồi chặn ở trần.`,3);}else if(A<B){cur=max(0n,cur-(K-1n)*(B-A));add(7,'Gộp các giờ giảm',`Trừ mức giảm ${B-A} mỗi giờ, không xuống dưới 0.`,3);}else add(6,'Hai lượng bằng nhau','Sau giờ đầu lượng nước không đổi.',3);add(8,'In đáp số',`Còn đúng ${cur} lít.`,3);return {output:String(cur),frames};},
 quiz:[{prompt:'Ví dụ 1: sau giờ đầu bơm đến bao nhiêu?',answer:'13',why:'5 + 8 = 13, chưa tràn.'},{prompt:'Sau giờ đầu xả xong còn bao nhiêu?',answer:'10',why:'13 − 3 = 10.'},{prompt:'Mức trần sau xả mỗi giờ?',answer:'17',why:'20 − 3 = 17.'}],
 mistake:{wrong:'Cộng A rồi trừ B mà không xét tràn.',why:'Nước vượt C bị mất trước lúc xả; không giữ lại làm nước dư.',input:'20 5 8 3 4',wrongOutput:'25'},
 challenge:fix('9 9 2 2 100','7','Giờ đầu tràn rồi xả còn 7; A=B giữ nguyên.'),
 tests:[fix('20 5 8 3 4','17','Ví dụ gốc 1'),fix('30 22 4 7 3','13','Ví dụ gốc 2'),fix('0 0 1 1 1','0','Bể dung tích 0'),fix('10 8 1 20 1','0','Xả hết bể'),fix('10 10 1 1 3','9','Bằng nhau nhưng tràn giờ đầu'),fix('10 4 2 2 3','4','Bằng nhau không tràn'),fix('10 0 9 1 1','8','Chỉ giờ đầu'),fix('10 0 1 9 5','0','Giảm đến 0'),fix('1000000000000 0 1000000000 1 1000000000000','999999999999','Tăng đến trần, tích rất lớn'),fix('1000000000000 1000000000000 1 1000000000 1000000000000','0','Giảm đến 0, tích rất lớn'),fix('1000000000000 999999999999 10 12 1','999999999988','Tràn trước khi xả')]
};
const gridCode=`N = int(input())
M = int(input())
a = [[0]*M for i in range(N)]
r, c = N-1, M-1
dr = [0, -1, 0, 1]
dc = [-1, 0, 1, 0]
d = 0
for k in range(1, N*M+1):
    a[r][c] = k
    if k == N*M:
        break
    nr, nc = r+dr[d], c+dc[d]
    if not (0 <= nr < N and 0 <= nc < M) or a[nr][nc] != 0:
        d = (d+1)%4
        nr, nc = r+dr[d], c+dc[d]
    r, c = nr, nc
print(r+1, c+1)`;
function gridScene(N,M,a,r,c,k,d,stage){
 const u=Math.min(360/M,223/N),x=23+(360-M*u)/2,y=67+(225-N*u)/2;
 let s=bg('Đường xoắn thuận chiều kim đồng hồ','Bắt đầu góc dưới phải; trái → lên → phải → xuống.');
 s+=rect(x,y,M*u,N*u,'#fff','#96bed1');
 if(stage&&N*M<=100){for(let i=0;i<N;i++)for(let j=0;j<M;j++){const n=a[i][j];s+=rect(x+j*u,y+i*u,u,u,n?'#a8dce0':'#fff','#bed2dc');if(n)s+=txt(x+(j+.5)*u,y+(i+.63)*u,n,Math.min(17,u*.46),'#216c78','middle');}}
 else if(stage){for(let i=0;i<N;i++){let j=0;while(j<M){if(!a[i][j]){j++;continue;}const start=j;while(j<M&&a[i][j])j++;s+=rect(x+start*u,y+i*u,(j-start)*u,u,'#a8dce0');}}}
 if(N*M>100||!stage){let path='';for(let i=0;i<=N;i++)path+=`M${x} ${y+i*u}h${M*u} `;for(let j=0;j<=M;j++)path+=`M${x+j*u} ${y}v${N*u} `;s+=`<path d="${path}" stroke="#b4cdd8" stroke-width=".35" fill="none"/>`;}
 s+=rect(x+c*u,y+r*u,u,u,'none','#e19937',Math.max(0,u*.09));
 s+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M ${x+c*u} ${y+r*u} h ${u} v ${u} h ${-u} Z" fill="none" stroke="#d78920" stroke-width="2"/>`;
 s+=rect(401,70,215,64,'#fff','#bcd2df',10)+txt(413,89,'ĐÃ ĐIỀN',11,'#56778c')+txt(413,117,`${k} / ${N*M}`,23);
 s+=rect(401,145,215,64,'#fff','#bcd2df',10)+txt(413,164,'VỊ TRÍ ĐANG XÉT',11,'#56778c')+txt(413,192,`Hàng ${r+1} · Cột ${c+1}`,19);
 s+=rect(401,220,215,66,'#dceee6','none',10)+txt(413,239,k===N*M?'HOÀN THÀNH':'HƯỚNG',11,'#4c766a')+txt(413,268,k===N*M?'Ô cuối':['← Trái','↑ Lên','→ Phải','↓ Xuống'][d],22,'#246e61');
 s+=txt(24,312,N*M>100?'Lưới đúng kích thước; tô vùng đã điền, ẩn nhãn số từng ô.':'Các số trên lưới là thứ tự điền thật.',12,'#4e758b');
 return s;
}
const LH172={
 metric:{key:'k',label:'Số ô đã điền'},
 hook:'Đi từ góc dưới phải sang trái, quay phải khi gặp biên hoặc ô đã điền; tìm hàng và cột cuối.',
 concept:[{title:'Ô và chỉ số',text:'Hàng 1 ở trên, cột 1 ở trái; Python dùng chỉ số bắt đầu từ 0.'},{title:'Quay phải',text:'Theo thứ tự trái, lên, phải, xuống; gặp biên hoặc ô đã đánh dấu thì đổi hướng.'},{title:'Dừng đúng lúc',text:'Có N×M ô, điền đủ số đó thì vị trí hiện tại là ô cuối.'}],
 strategy:[{title:'Tạo lưới trống',text:'Dùng 0 để đánh dấu chưa điền, bắt đầu góc dưới phải.',formula:'r=N−1, c=M−1'},{title:'Điền và rẽ',text:'Điền k. Nếu chưa đến ô cuối, thử bước; nếu bị chặn thì quay phải. Lưới còn lại luôn là một hình chữ nhật hoặc phần cạnh đang đi, nên chỉ cần quay một lần.',formula:'d=(d+1)%4'},{title:'In tọa độ',text:'Đổi chỉ số từ 0 sang cách đếm từ 1 của đề.',formula:'print(r+1,c+1)'}],
 python:gridCode,
 parse(raw){const [n,m]=tokens(raw,2);if(n<1n||n>50n||m<1n||m>50n)throw Error('N và M đều từ 1 đến 50.');return {N:Number(n),M:Number(m)};},
 trace({N,M}){const a=Array.from({length:N},()=>Array(M).fill(0)),dr=[0,-1,0,1],dc=[-1,0,1,0];let r=N-1,c=M-1,d=0,k=0,prev=0;const frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N,M,r,c,d,k,row:r+1,col:c+1},gridScene(N,M,a,r,c,k,d,k>0)));add(7,'Chọn vị trí xuất phát','Góc dưới phải, hướng trái.');for(k=1;k<=N*M;k++){a[r][c]=k;const show=N*M<=12||k<=3||k===N*M||k%Math.ceil(N*M/8)===0;if(show){add(9,'Điền ô '+k,k-prev>1?`Đã thực hiện ${k-prev} lần điền kể từ mốc trước; đây là trạng thái thật.`:`Điền ô hàng ${r+1}, cột ${c+1}.`);prev=k;}if(k===N*M)break;let nr=r+dr[d],nc=c+dc[d];if(nr<0||nr>=N||nc<0||nc>=M||a[nr][nc]!==0){d=(d+1)%4;nr=r+dr[d];nc=c+dc[d];if(show)add(15,'Quay phải',`Hướng mới: ${['trái','lên','phải','xuống'][d]}.`);}r=nr;c=nc;}add(17,'In hàng và cột',`Ô cuối ở hàng ${r+1}, cột ${c+1}.`);return {output:`${r+1} ${c+1}`,frames};},
 quiz:[{prompt:'Ví dụ 1: góc dưới phải của lưới 1×1 ở hàng nào?',answer:'1',why:'Chỉ có một hàng.'},{prompt:'Có bao nhiêu ô phải điền?',answer:'1',why:'1 × 1 = 1.'},{prompt:'Hàng và cột cuối?',answer:'1 1',why:'Điền ô đầu cũng là ô cuối.'}],
 mistake:{wrong:'Bắt đầu góc trên trái như bài xoắn ốc quen thuộc.',why:'Đề này xuất phát dưới phải, đi trái trước. Đổi góc xuất phát có thể làm đổi tọa độ đích.',input:'2\n2',wrongOutput:'2 1'},
 challenge:fix('2\n3','1 3','Đi ba ô hàng dưới từ phải sang trái rồi ba ô hàng trên từ trái sang phải.'),
 tests:[fix('1\n1','1 1','Ví dụ gốc 1'),fix('2\n2','1 2','Ví dụ gốc 2'),fix('1\n5','1 1','Một hàng'),fix('5\n1','1 1','Một cột'),fix('2\n3','1 3','Hai hàng'),fix('3\n2','2 2','Hai cột'),fix('3\n3','2 2','Lẻ vuông'),fix('4\n4','2 3','Chẵn vuông'),fix('50\n50','25 26','Kích thước tối đa'),fix('1\n50','1 1','Hàng dài tối đa'),fix('50\n1','1 1','Cột dài tối đa')]
};
const lessons={MP050,LH172};
if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
