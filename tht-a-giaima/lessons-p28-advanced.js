(function(root){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const txt=(x,y,v,size=16,color='#234b63',anchor='start',weight=700)=>`<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${color}" font-weight="${weight}">${esc(v)}</text>`;
const rect=(x,y,w,h,fill,stroke='none',r=0)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" fill="${fill}" stroke="${stroke}" rx="${r}"/>`;
const bg=(title,sub)=>rect(0,0,640,320,'#edf5fa','none',20)+txt(24,30,title,20)+txt(24,51,sub,13,'#4c6a83');
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const fix=(input,output,why)=>({input,output,why});
const min=(a,b)=>a<b?a:b;
function ints(raw,n){const t=raw.trim().split(/\s+/);if(t.length!==n||t.some(x=>!/^\d+$/.test(x)||x.length>30))throw Error('Cần đúng số lượng số nguyên dương.');const b=t.map(BigInt);if(b.some(x=>x<1n||x>1000000000n))throw Error('Mỗi số nguyên phải trong khoảng 1 đến 10^9.');return b;}
const lhCode=`M, N, K = map(int, input().split())
if K == 1:
    total = M*N
else:
    horizontal = M*max(0, N-K+1)
    vertical = N*max(0, M-K+1)
    total = horizontal + vertical
print(total)`;
function lawn(M,N,K,h,v,total,stage){
 let s=bg('Thanh gỗ trên sân lưới','Mỗi cách đặt là một tập ô khác nhau; không đếm hướng xoay riêng.');
 const small=M<=12n&&N<=12n;
 const panel=(x,vertical,count)=>{let t=rect(x,70,288,177,'#fff','#bed5df',11)+txt(x+14,91,vertical?'ĐẶT DỌC':'ĐẶT NGANG',12,'#52778b');const fits=vertical?M>=K:N>=K;
 if(small){const m=Number(M),n=Number(N),u=Math.min(230/n,104/m),sx=x+(288-n*u)/2,sy=104+(104-m*u)/2;
 for(let r=0;r<m;r++)for(let c=0;c<n;c++)t+=rect(sx+c*u,sy+r*u,u,u,'#e5edec','#bbd0d5');
 if(fits&&stage>0&&(!vertical||K!==1n)){const ww=(vertical?1:Number(K))*u,hh=(vertical?Number(K):1)*u;t+=rect(sx,sy,ww,hh,'#e7b268','#b98539',Math.min(5,u/5));t+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M${sx} ${sy}h${ww}v${hh}h${-ww}Z" stroke="#9f6925" fill="none" stroke-width="2"/>`;}
 }else{t+=txt(x+14,128,`${M} hàng × ${N} cột`,16)+txt(x+14,149,`Thanh dài ${K} ô`,15);t+=txt(x+14,172,'Lưới lớn — không dựng ô giả.',12,'#53788a');if(stage>0)t+=txt(x+14,194,vertical?M>=K?`${M-K+1n} vị trí/cột`:'Không vừa':N>=K?`${N-K+1n} vị trí/hàng`:'Không vừa',13,'#347a72');}
 t+=txt(x+14,234,K===1n&&vertical?'Trùng ô, không cộng lại':count===null?'Chưa tính':`${count} cách`,count!==null&&String(count).length>13?17:18,vertical?'#266782':'#88632d');return t;};
 s+=panel(24,false,K===1n?total:h)+panel(328,true,v);
 s+=rect(24,260,592,44,'#dceee6','none',10)+txt(36,287,'TỔNG',12,'#52776c')+txt(604,289,total===null?'…':total,24,'#246e61','end');
 s+=txt(24,317,small?'Minh họa một vị trí hợp lệ trong từng hướng, không phải mọi vị trí.':'Đếm theo nhóm vị trí bắt đầu thực, không tạo lưới tỷ ô.',11,'#52758b');
 return s;
}
const LH034={
 metric:{key:'total',label:'Tổng cách đặt'},
 hook:'Đếm vị trí bắt đầu của thanh theo từng hàng và cột. Thanh 1 ô chỉ đếm mỗi ô một lần.',
 concept:[{title:'Một vị trí bắt đầu',text:'Thanh ngang dài K ô phải bắt đầu đủ sớm để nằm gọn trong N cột.'},{title:'Hai hướng',text:'Với K>1, tập ô của thanh ngang khác tập ô của thanh dọc. Có thể cộng hai số cách.'},{title:'Thanh đúng 1 ô',text:'Hai cách gọi ngang và dọc che cùng một ô, nên chỉ có M×N cách.'}],
 strategy:[{title:'Xét K=1',text:'Mỗi ô là một cách; đếm đúng một lần.',formula:'total=M*N'},{title:'Tính hai hướng nếu K>1',text:'Ngang có N−K+1 vị trí trên từng hàng nếu vừa, dọc có M−K+1 vị trí trên từng cột nếu vừa. Không vừa thì 0.',formula:'horizontal=M*max(0,N−K+1); vertical=N*max(0,M−K+1)'},{title:'Cộng tổng',text:'Hai loại tập ô không trùng khi K>1.',formula:'total=horizontal+vertical'}],
 python:lhCode,
 parse(raw){const [M,N,K]=ints(raw,3);return {M,N,K};},
 trace({M,N,K}){let h=null,v=null,total=null,frames=[];const add=(line,title,detail,stage)=>frames.push(frame(line,title,detail,{M:String(M),N:String(N),K:String(K),...(h!==null?{horizontal:String(h)}:{}),...(v!==null?{vertical:String(v)}:{}),...(total!==null?{total:String(total)}:{})},lawn(M,N,K,h,v,total,stage)));add(1,'Đọc kích thước','Chưa tính số cách.',0);if(K===1n){total=M*N;add(3,'Thanh che một ô',`Mỗi ô là một cách: ${M} × ${N}.`,1);}else{h=N<K?0n:M*(N-K+1n);add(5,'Đếm các vị trí ngang',N<K?'Thanh không vừa chiều ngang.':`${M} hàng × ${N-K+1n} vị trí mỗi hàng.`,1);v=M<K?0n:N*(M-K+1n);add(6,'Đếm các vị trí dọc',M<K?'Thanh không vừa chiều dọc.':`${N} cột × ${M-K+1n} vị trí mỗi cột.`,1);total=h+v;add(7,'Cộng hai nhóm',`${h} + ${v} = ${total} cách.`,1);}add(8,'In đáp số',`Có đúng ${total} cách đặt.`,1);return {output:String(total),frames};},
 quiz:[{prompt:'Ví dụ 1: mỗi hàng có bao nhiêu vị trí đặt ngang thanh dài 2?',answer:'3',why:'4−2+1=3.'},{prompt:'Có bao nhiêu cách ngang trên 3 hàng?',answer:'9',why:'3×3=9.'},{prompt:'Tổng cả hai hướng bằng bao nhiêu?',answer:'17',why:'Ngang 9, dọc 4×(3−2+1)=8; tổng 17.'}],
 mistake:{wrong:'Luôn cộng hai hướng, ngay cả K=1.',why:'Cùng một ô không tạo hai cách khác nhau.',input:'2 3 1',wrongOutput:'12'},
 challenge:fix('1000000000 1000000000 2','1999999998000000000','Mỗi hướng có 10^9 hàng/cột × 999999999 vị trí; giữ chính xác số nguyên.'),
 tests:[fix('3 4 2','17','Ví dụ gốc 1'),fix('2 5 3','6','Ví dụ gốc 2'),fix('2 3 1','6','K=1'),fix('1 1 1','1','Sân một ô'),fix('1 3 2','2','Chỉ ngang'),fix('3 1 2','2','Chỉ dọc'),fix('2 2 3','0','Không vừa cả hai hướng'),fix('3 3 3','6','Thanh bằng kích thước sân'),fix('1000000000 1000000000 1','1000000000000000000','K=1 max'),fix('1000000000 1000000000 2','1999999998000000000','Hai tích lớn'),fix('1000000000 1000000000 1000000000','2000000000','Một vị trí mỗi hàng/cột')]
};
const tuCode=`N, K = map(int, input().split())
P1, P2 = map(int, input().split())
q = N//K
r = N%K
single = N*P1
mixed = q*P2 + r*P1
packs = ((N+K-1)//K)*P2
best = min(single, mixed, packs)
print(best)`;
function milk(N,K,P1,P2,q,r,values,best){
 let s=bg('Ba phương án mua sữa','Mua ít nhất N gói; được mua dư nếu trả ít tiền hơn.');
 const cards=[['Chỉ mua lẻ',N,0n,N],['Lốc và gói lẻ',N,q,r],['Chỉ mua lốc',((N+K-1n)/K)*K,(N+K-1n)/K,0n]];
 for(let i=0;i<3;i++){const [label,qty,pack,loose]=cards[i],x=24+i*200,selected=best!==null&&values[i]===best;
 s+=rect(x,70,192,166,selected?'#dceee6':'#fff',selected?'#45a58b':'#bed5df',12)+txt(x+12,91,label,15,'#28637c');
 if(values[i]!==null){
 s+=`<g transform="translate(${x+12},101)"><rect width="25" height="29" rx="4" fill="#82bfd7"/><path d="M1 0 L12 -6 L24 0" fill="#5c9eb9"/><rect x="33" width="25" height="29" rx="4" fill="#e7bc74"/><path d="M34 0 L45 -6 L57 0" fill="#be8f45"/></g>`;
 s+=txt(x+12,149,`${pack} lốc + ${loose} lẻ`,String(pack).length+String(loose).length>11?10:12,'#52778b')+txt(x+12,169,`Nhận ${qty} gói`,12,'#52778b')+txt(x+12,194,values[i],String(values[i]).length>12?15:20,'#246e61');
 s+=txt(x+12,221,selected?'✓ Rẻ nhất':`Dư ${qty-N} gói`,12,selected?'#246e61':'#52778b');
 }else s+=txt(x+12,143,'Chưa tính',15,'#52778b');
 }
 s+=rect(24,249,592,55,'#dcebf8','none',10)+txt(36,267,'TIỀN ÍT NHẤT',11,'#52778b')+txt(604,286,best===null?'…':best,24,'#236483','end');
 s+=txt(24,316,`Cần ${N} gói · Mỗi lốc ${K} gói · Biểu tượng chỉ minh họa.`,12,'#52758b');
 return s;
}
const TU010={
 metric:{key:'best',label:'Chi phí nhỏ nhất (đồng)'},
 hook:'So tiền mua lẻ hết, mua đủ lốc rồi bù lẻ và mua tròn lốc. Giá rẻ hơn có thể đi cùng số gói dư.',
 concept:[{title:'Mua đủ, không bắt buộc mua đúng',text:'Ít nhất N gói nghĩa là mua dư được phép.'},{title:'Tách thành lốc và phần dư',text:'Chia N cho K, thương là số lốc đầy đủ, dư là số gói còn thiếu.'},{title:'Ba lựa chọn',text:'Nếu lốc đắt hơn K gói lẻ thì mua lẻ hết. Nếu lốc không đắt hơn, thay K gói lẻ bằng lốc giúp không tăng tiền; chỉ còn cân nhắc phần dư.'}],
 strategy:[{title:'Mua lẻ hết',text:'Nhân số gói cần với giá mỗi gói.',formula:'single=N*P1'},{title:'Lốc + lẻ, hoặc tròn lốc',text:'q=N//K, r=N%K; mua q lốc và r gói, hoặc đủ số lốc làm tròn lên. Nếu r=0 thì không thêm lốc.',formula:'mixed=q*P2+r*P1; packs=((N+K−1)//K)*P2'},{title:'So giá',text:'Chọn số tiền nhỏ nhất; không cần vét tất cả cách mua.',formula:'best=min(single,mixed,packs)'}],
 python:tuCode,
 parse(raw){const [N,K,P1,P2]=ints(raw,4);return {N,K,P1,P2};},
 trace({N,K,P1,P2}){let q=null,r=null,values=[null,null,null],best=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N:String(N),K:String(K),P1:String(P1),P2:String(P2),...(q===null?{}:{q:String(q)}),...(r===null?{}:{r:String(r)}),...(values[0]===null?{}:{single:String(values[0])}),...(values[1]===null?{}:{mixed:String(values[1])}),...(values[2]===null?{}:{packs:String(values[2])}),...(best===null?{}:{best:String(best)})},milk(N,K,P1,P2,q,r,values,best)));add(2,'Đọc giá và nhu cầu','Chưa tính tiền.');q=N/K;r=N%K;add(4,'Chia nhu cầu cho K',`${q} lốc đầy đủ, thiếu ${r} gói.`);values[0]=N*P1;add(5,'Phương án mua lẻ',`${N} × ${P1} = ${values[0]} đồng.`);values[1]=q*P2+r*P1;add(6,'Phương án kết hợp',`${q} × ${P2} + ${r} × ${P1} = ${values[1]} đồng.`);values[2]=((N+K-1n)/K)*P2;add(7,'Phương án mua tròn lốc',`${(N+K-1n)/K} lốc, giá ${values[2]} đồng.`);best=min(values[0],min(values[1],values[2]));add(8,'Chọn ít tiền nhất',`Chi phí nhỏ nhất là ${best} đồng.`);add(9,'In đáp số',`${best} đồng.`);return {output:String(best),frames};},
 quiz:[{prompt:'Ví dụ 1: 10 gói, lốc 4 gói, có bao nhiêu lốc đầy đủ?',answer:'2',why:'10//4=2.'},{prompt:'Còn thiếu bao nhiêu gói sau 2 lốc?',answer:'2',why:'10%4=2.'},{prompt:'Mua 2 lốc và 2 gói lẻ tốn bao nhiêu?',answer:'52000',why:'2×20000+2×6000=52000, rẻ nhất.'}],
 mistake:{wrong:'Chỉ mua đúng N gói, không thử mua dư.',why:'Mua thêm lốc có thể rẻ hơn phần gói lẻ thiếu.',input:'11 4\n6000 15000',wrongOutput:'48000'},
 challenge:fix('1000000000 1\n1000000000 1000000000','1000000000000000000','Mỗi gói đúng 10^9 đồng, mọi cách đều giá 10^18.'),
 tests:[fix('10 4\n6000 20000','52000','Ví dụ gốc 1'),fix('11 4\n6000 15000','45000','Ví dụ gốc 2'),fix('8 4\n5 10','20','Chia hết không mua dư'),fix('3 5\n7 8','8','N<K, mua dư lốc rẻ'),fix('3 5\n2 20','6','N<K, mua lẻ rẻ'),fix('10 3\n1 4','10','Lốc đắt hơn K gói lẻ'),fix('10 3\n2 6','20','Cùng đơn giá'),fix('1 1\n5 2','2','Một gói một lốc'),fix('1000000000 1\n1000000000 1000000000','1000000000000000000','Chi phí cực đại'),fix('1000000000 1000000000\n1000000000 1','1','Một lốc rẻ'),fix('1000000000 2\n1000000000 999999999','499999999500000000','Tích lớn hơn 2^53')]
};
const lessons={LH034,TU010};
if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
