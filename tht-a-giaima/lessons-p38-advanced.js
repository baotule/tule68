(function(root){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const txt=(x,y,v,size=16,color='#234b63',anchor='start',weight=700)=>`<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${color}" font-weight="${weight}">${esc(v)}</text>`;
const rect=(x,y,w,h,fill,stroke='none',r=0)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" fill="${fill}" stroke="${stroke}" rx="${r}"/>`;
const bg=(title,sub)=>rect(0,0,640,320,'#edf5fa','none',20)+txt(24,30,title,20)+txt(24,51,sub,13,'#4c6a83');
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const fix=(input,output,why)=>({input,output,why});
function ints(raw,n){const t=raw.trim().split(/\s+/);if(t.length!==n||t.some(x=>!/^\d+$/.test(x)||x.length>30))throw Error('Cần đúng số lượng số nguyên dương.');return t.map(BigInt);}
const ttCode=`N, W, V, MAX_W, MAX_V = map(int, input().split())
by_w = MAX_W//W
by_v = MAX_V//V
cap = min(by_w, by_v)
containers = (N+cap-1)//cap
rem = N%cap
if rem > 0:
    last_load = rem
else:
    last_load = cap
print(cap, containers, last_load)`;
function dock(N,W,V,MW,MV,bw,bv,cap,containers,rem,last){
 let s=bg('Xếp kiện hàng vào container','Hai giới hạn phải đồng thời thỏa mãn: tải trọng và thể tích.');
 const p=(x,title,lim,unit,qty)=>rect(x,70,288,65,'#fff','#bed5df',12)+txt(x+12,89,title,11,'#52778b')+txt(x+12,114,`${lim} / ${unit} = ${qty===null?'…':qty}`,String(lim).length+String(unit).length+String(qty).length>21?13:17,'#236483');
 s+=p(24,'THEO TẢI TRỌNG (kg)',MW,W,bw)+p(328,'THEO THỂ TÍCH (lít)',MV,V,bv);
 s+=rect(24,145,592,81,'#dcebf8','none',10)+txt(36,164,'SỨC CHỨA TỐI ĐA',11,'#52778b')+txt(36,196,cap===null?'…':`${cap} kiện`,22,'#236483');
 if(cap!==null){let ratio1=cap*W/MW,ratio2=cap*V/MV;for(const [i,r] of [ratio1,ratio2].entries()){const y=163+i*29;s+=rect(332,y,270,14,'#c5dce6','none',4)+rect(332,y,270*r,14,i===0?'#69b5d3':'#70bda2','none',4);s+=txt(602,y-3,i===0?`${cap*W}/${MW} kg`:`${cap*V}/${MV} lít`,10,'#52778b','end');}}
 s+=rect(24,238,288,65,'#fff','#bed5df',10)+txt(36,256,'CONTAINER TỐI THIỂU',11,'#52778b')+txt(36,287,containers===null?'…':containers,23,'#246e61');
 s+=rect(328,238,288,65,'#dceee6','none',10)+txt(340,256,'KIỆN Ở CONTAINER CUỐI',11,'#52776c')+txt(340,287,last===null?'…':last,23,'#246e61');
 s+=txt(24,316,rem===null?`Cần chở ${N} kiện; không dựng container giả.`:`N = ${N} kiện; số dư chia nguyên = ${rem}.`,11,'#52758b');return s;
}
const TT116={
 metric:{key:'containers',label:'Số container tối thiểu'},
 hook:'Tính riêng sức chứa theo cân nặng và thể tích, lấy giới hạn nhỏ hơn rồi chia số kiện.',
 concept:[{title:'Giới hạn kép',text:'Mỗi kiện phải vừa cả tải trọng và thể tích. Cả hai giới hạn cùng bắt buộc.'},{title:'Sức chứa nguyên',text:'Không chở nửa kiện nên lấy phần nguyên khi chia sức chứa cho kích thước mỗi kiện.'},{title:'Container cuối',text:'Nếu chia hết thì container cuối đầy, không phải chở 0 kiện; nếu chia dư thì container cuối chứa phần dư.'}],
 strategy:[{title:'Tính hai giới hạn',text:'Chia tải tối đa cho W và thể tích tối đa cho V, dùng chia nguyên.',formula:'by_w=MAX_W//W; by_v=MAX_V//V'},{title:'Tính sức chứa và số container',text:'Lấy giới hạn nhỏ hơn. Nếu thiếu một kiện cũng phải thêm container.',formula:'cap=min(by_w,by_v); containers=(N+cap−1)//cap'},{title:'Tính kiện cuối',text:'Nếu rem>0, cuối chứa rem; nếu rem=0, cuối chứa đủ cap.',formula:'rem=N%cap; last_load=rem nếu rem>0, ngược lại cap'}],
 python:ttCode,
 parse(raw){const [n,w,v,mw,mv]=ints(raw,5);if(n<1n||n>1000000000000n||w<1n||w>mw||mw>1000000000n||v<1n||v>mv||mv>1000000000n)throw Error('Kiểm tra giới hạn số kiện, tải và thể tích.');return {N:Number(n),W:Number(w),V:Number(v),MW:Number(mw),MV:Number(mv)};},
 trace({N,W,V,MW,MV}){let bw=null,bv=null,cap=null,containers=null,rem=null,last=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N,W,V,MAX_W:MW,MAX_V:MV,...(bw===null?{}:{by_w:bw}),...(bv===null?{}:{by_v:bv}),...(cap===null?{}:{cap}),...(containers===null?{}:{containers}),...(rem===null?{}:{rem}),...(last===null?{}:{last_load:last})},dock(N,W,V,MW,MV,bw,bv,cap,containers,rem,last)));add(1,'Đọc nhu cầu','Chưa tính được sức chứa.');bw=Math.floor(MW/W);add(2,'Giới hạn tải trọng',`Tải trọng cho phép ${bw} kiện.`);bv=Math.floor(MV/V);add(3,'Giới hạn thể tích',`Thể tích cho phép ${bv} kiện.`);cap=Math.min(bw,bv);add(4,'Lấy sức chứa nhỏ hơn',`Cả hai điều kiện thỏa khi có nhiều nhất ${cap} kiện.`);containers=Math.floor((N+cap-1)/cap);add(5,'Số container',`Cần ít nhất ${containers} container.`);rem=N%cap;add(6,'Tính số dư',`N chia cap dư ${rem} kiện.`);last=rem>0?rem:cap;add(rem>0?8:10,'Container cuối',rem>0?`Còn ${last} kiện trong container cuối.`:`Chia hết nên container cuối đầy ${last} kiện.`);add(11,'In ba kết quả',`${cap} ${containers} ${last}`);return {output:`${cap} ${containers} ${last}`,frames};},
 quiz:[{prompt:'Ví dụ 1: theo tải trọng 100 kg, mỗi kiện 15 kg, chứa được bao nhiêu kiện?',answer:'6',why:'100//15=6.'},{prompt:'Theo thể tích nhận 7 kiện, vậy sức chứa thật là bao nhiêu?',answer:'6',why:'Lấy min(6,7)=6.'},{prompt:'50 kiện cần bao nhiêu container và cuối có bao nhiêu kiện?',answer:'9 2',why:'8 container đầy chứa 48 kiện, còn 2 kiện cuối.'}],
 mistake:{wrong:'Nếu N chia hết cap thì container cuối có 0 kiện.',why:'Container cuối đã đầy; không tạo thêm container rỗng.',input:'48 10 30 100 180',wrongOutput:'6 8 0'},
 challenge:fix('1000000000000 1 1 1000000000 1000000000','1000000000 1000 1000000000','Mỗi container 10^9 kiện, cần 1000 container đầy.'),
 tests:[fix('50 15 20 100 150','6 9 2','Ví dụ gốc 1'),fix('48 10 30 100 180','6 8 6','Ví dụ gốc 2'),fix('1 1 1 1 1','1 1 1','Toàn min'),fix('1 1 1 10 10','10 1 1','N nhỏ hơn sức chứa'),fix('7 3 1 10 10','3 3 1','Tải trọng chặn'),fix('7 1 3 10 10','3 3 1','Thể tích chặn'),fix('6 2 2 6 6','3 2 3','Hai giới hạn bằng nhau, chia hết'),fix('7 2 2 6 6','3 3 1','Dư một kiện'),fix('1000000000000 1000000000 1000000000 1000000000 1000000000','1 1000000000000 1','Số container cực đại'),fix('1000000000000 1 1 1000000000 1000000000','1000000000 1000 1000000000','Sức chứa cực đại'),fix('1000000000000 1 1 999999999 999999999','999999999 1001 1000','Biên số dư')]
};
const shCode=`N = int(input())
K = int(input())
m = N//K
total = K*m*(m+1)//2
print(total)`;
function lamps(N,K,m,total){
 let s=bg('Tổng số trên trụ đèn sáng','Chỉ đèn mang số chia hết cho K sáng vàng.');
 s+=rect(24,70,592,124,'#fff','#bed5df',12)+txt(36,89,'CÁC TRỤ ĐÈN DỌC ĐƯỜNG',11,'#52778b');
 if(N<=16n){const n=Number(N),u=568/n;for(let i=1;i<=n;i++){const cx=36+(i-.5)*u,on=BigInt(i)%K===0n&&m!==null;s+=rect(cx-3,132,6,34,on?'#dca355':'#a0b6c6','none',2)+`<circle cx="${cx}" cy="125" r="${Math.min(9,u*.27)}" fill="${on?'#f5c451':'#dbe6ee'}" stroke="${on?'#dca355':'#a0b6c6'}"/>`+txt(cx,181,i,Math.min(12,u*.35),'#52778b','middle');}}
 else if(m!==null){const points=m===1n?[K]:m===2n?[K,2n*K]:m===3n?[K,2n*K,3n*K]:[K,2n*K,3n*K,m*K];for(let i=0;i<points.length;i++){const x=44+i*146;s+=`<circle cx="${x+50}" cy="128" r="13" fill="#f5c451" stroke="#dca355"/>`+rect(x+47,141,6,22,'#dca355','none',2)+txt(x+50,180,points[i],14,'#52778b','middle');}if(m>4n)s+=txt(465,140,'…',18,'#52778b','middle');}
 else s+=txt(36,146,`${N} trụ; chưa đếm số sáng.`,18,'#52778b');
 s+=rect(24,205,286,92,'#dcebf8','none',10)+txt(36,225,'SỐ TRỤ SÁNG',11,'#52778b')+txt(36,258,m===null?'…':m,24,'#236483')+txt(36,283,`Bước cách K = ${K}`,12,'#52778b');
 s+=rect(330,205,286,92,'#dceee6','none',10)+txt(342,225,'TỔNG SỐ THỨ TỰ',11,'#52776c')+txt(604,258,total===null?'…':total,21,'#246e61','end')+txt(342,283,m===null?'':`Ghép m số: ${m}`,12,'#52778b');
 s+=txt(24,316,N>16n?'Chỉ hiện trụ sáng đầu/cuối tiêu biểu; số lượng gộp chính xác.':'Vàng = bội của K; xám = không chia hết.',11,'#52758b');return s;
}
const SH011={
 metric:{key:'total',label:'Tổng các bội'},
 hook:'Các bội của K là K,2K,…,mK. Đếm m rồi nhân K với tổng 1+2+…+m.',
 concept:[{title:'Bội số',text:'Số chia hết cho K có dạng i×K với i nguyên dương.'},{title:'Đếm số bội',text:'Số bội ≤ N là N//K; số cuối chính xác là m×K.'},{title:'Ghép cặp để cộng nhanh',text:'Viết hai lần dãy 1+…+m, một lần xuôi và một lần ngược. Mỗi cột có tổng m+1, có m cột, rồi chia đôi.'}],
 strategy:[{title:'Đọc dữ kiện',text:'N là số trụ, K là khoảng cách giữa các trụ sáng.',formula:'1≤K≤N'},{title:'Đếm số trụ sáng',text:'Lấy phần nguyên N/K để đếm số bội.',formula:'m=N//K'},{title:'Tính tổng gộp',text:'Tổng K+2K+…+mK bằng K nhân tổng 1 đến m.',formula:'total=K*m*(m+1)//2'}],
 python:shCode,
 parse(raw){const [N,K]=ints(raw,2);if(K<1n||K>N||N>1000000000n)throw Error('Cần 1≤K≤N≤10^9.');return{N,K};},
 trace({N,K}){let m=null,total=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N:String(N),K:String(K),...(m===null?{}:{m:String(m)}),...(total===null?{}:{total:String(total)})},lamps(N,K,m,total)));add(2,'Đọc dữ kiện','Chưa đếm số trụ sáng.');m=N/K;add(3,'Đếm bội của K',`Có ${m} số bội; số cuối là ${m*K}.`);total=K*m*(m+1n)/2n;add(4,'Cộng nhanh',`K × ${m} × ${m+1n} // 2 = ${total}.`);add(5,'In đáp số',`Tổng là ${total}.`);return {output:String(total),frames};},
 quiz:[{prompt:'Ví dụ 1 N=15,K=4: có bao nhiêu bội?',answer:'3',why:'15//4=3.'},{prompt:'Bội lớn nhất không vượt 15 là gì?',answer:'12',why:'3×4=12.'},{prompt:'Tổng 4,8,12 bằng bao nhiêu?',answer:'24',why:'4×3×4//2=24.'}],
 mistake:{wrong:'Nhân K với số bội và coi đó là tổng.',why:'K×m là bội cuối, không phải tổng các bội.',input:'15\n4',wrongOutput:'12'},
 challenge:fix('1000000000\n1','500000000500000000','Tổng 1 đến một tỷ; giữ số nguyên chính xác.'),
 tests:[fix('15\n4','24','Ví dụ gốc 1'),fix('20\n5','50','Ví dụ gốc 2'),fix('1\n1','1','Tối thiểu'),fix('7\n7','7','Chỉ một bội'),fix('7\n4','4','Chỉ một bội chưa tới N'),fix('9\n3','18','Chia hết'),fix('10\n3','18','Chia dư'),fix('10\n1','55','Tổng mọi số'),fix('1000000000\n1','500000000500000000','Tổng max'),fix('1000000000\n2','250000000500000000','Tổng bội 2 max'),fix('1000000000\n1000000000','1000000000','Một bội cực đại')]
};
const lessons={TT116,SH011};
if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
