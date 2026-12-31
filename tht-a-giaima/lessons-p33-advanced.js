(function(root){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const txt=(x,y,v,size=16,color='#234b63',anchor='start',weight=700)=>`<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${color}" font-weight="${weight}">${esc(v)}</text>`;
const rect=(x,y,w,h,fill,stroke='none',r=0)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" fill="${fill}" stroke="${stroke}" rx="${r}"/>`;
const bg=(title,sub)=>rect(0,0,640,320,'#edf5fa','none',20)+txt(24,30,title,20)+txt(24,51,sub,13,'#4c6a83');
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const fix=(input,output,why)=>({input,output,why});
function ints(raw,n){const t=raw.trim().split(/\s+/);if(t.length!==n||t.some(x=>!/^\d+$/.test(x)||x.length>30))throw Error('Cần đúng số lượng số nguyên không âm.');return t.map(BigInt);}
const tuCode=`A, B = map(int, input().split())
steps = 0
while B >= 2*A:
    if B % 2 == 0:
        B = B//2
    else:
        B = B-1
    steps = steps+1
steps = steps + B-A
print(steps)`;
function machine(A,orig,B,steps,old,op,stage){
 let s=bg('Máy biến đổi — đi ngược từ đích','Nút xuôi: +1 và ×2. Đi ngược: −1 và ÷2 nếu chia hết.');
 s+=rect(24,70,592,75,'#fff','#bed5df',12)+txt(36,89,'ĐÍCH GỐC',11,'#52778b')+txt(36,120,orig,22)+txt(604,89,'SỐ CẦN VỀ',11,'#52778b','end')+txt(604,120,A,22,'#246e61','end');
 s+=rect(24,157,242,76,'#dcebf8','none',10)+txt(36,176,'GIÁ TRỊ TRƯỚC',11,'#52778b')+txt(36,212,old===null?B:old,22,'#236483');
 s+=rect(374,157,242,76,'#dceee6','none',10)+txt(386,176,'GIÁ TRỊ ĐANG XÉT',11,'#52776c')+txt(386,212,B,22,'#246e61');
 s+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M 272 196 H 367 l -8 -6 M 367 196 l -8 6" stroke="#2d8c85" stroke-width="3" stroke-linecap="round" fill="none"/>`;
 s+=txt(320,182,op||'…',12,'#42677e','middle');
 s+=rect(24,246,592,58,'#dceee6','none',10)+txt(36,265,stage===2?'TỔNG BƯỚC TỐI THIỂU':'ĐÃ ĐẾM BƯỚC',11,'#52776c')+txt(604,286,steps===null?'…':steps,24,'#246e61','end');
 s+=txt(24,316,stage===2?'Đoạn còn lại được đếm gộp; biến B vẫn giữ giá trị trước đoạn gộp.':'Mỗi lần biến đổi thực hiện đúng một thao tác ngược.',11,'#52758b');
 return s;
}
const TU009={
 metric:{key:'steps',label:'Số lượt bấm'},
 hook:'Bắt đầu ở B, đảo ngược hai nút: số lẻ phải giảm 1, số chẵn đủ lớn ưu tiên chia đôi, rồi gộp đoạn cuối.',
 concept:[{title:'Thao tác ngược',text:'Cộng 1 đảo thành trừ 1, nhân đôi đảo thành chia 2 nếu số chẵn. Đi từ B về A phải luôn giữ số ≥A.'},{title:'Số lẻ và số chẵn',text:'B lẻ không thể là kết quả nhân đôi. Nếu B chẵn và B/2≥A, chọn chia đôi là tối ưu.'},{title:'Đoạn cuối',text:'Khi B<2A không được chia đôi vì sẽ xuống dưới A; chỉ còn B−A lần trừ 1.'}],
 strategy:[{title:'Khởi tạo',text:'Đếm từ 0 và đi ngược từ đích B.',formula:'steps=0'},{title:'Quy tắc chia đôi',text:'Nếu đích chẵn và đủ lớn, một lời giải có thao tác nhân đôi cuối cùng rồi 2m lần cộng 1 có thể chuyển m lần cộng sang trước thao tác nhân đôi, không tăng số bước. Nếu chỉ cộng 1, cũng có thể cộng đến B/2 rồi nhân đôi. Vì vậy chia đôi khi có thể không làm lời giải tệ đi. Số lẻ buộc trừ 1.',formula:'while B>=2*A: B=B//2 nếu chẵn; B=B−1 nếu lẻ'},{title:'Gộp số lượt còn lại',text:'Khi B<2A, mọi lượt còn lại phải là cộng 1 khi đi xuôi; không cần lặp từng lượt.',formula:'steps+=B−A'}],
 python:tuCode,
 parse(raw){const [A,B]=ints(raw,2);if(A<1n||A>=B||B>1000000000000000n)throw Error('Cần 1≤A<B≤10^15.');return{A:Number(A),B:Number(B)};},
 trace({A,B}){const orig=B;let steps=null,old=null,op='',frames=[];const add=(line,title,detail,stage)=>frames.push(frame(line,title,detail,{A,B,originalB:orig,...(steps===null?{}:{steps})},machine(A,orig,B,steps,old,op,stage)));add(1,'Đọc số bắt đầu và đích','Đi từ đích về số ban đầu.',0);steps=0;add(2,'Khởi tạo bộ đếm','Chưa bấm nút nào.',0);while(B>=2*A){old=B;if(B%2===0){B/=2;op='÷ 2';add(5,'Chia đôi',`Số chẵn ${old} → ${B}, vẫn không dưới ${A}. Chưa cộng lượt này.`,0);}else{B--;op='− 1';add(7,'Giảm một',`Số lẻ ${old} → ${B}; không thể chia đôi số lẻ. Chưa cộng lượt này.`,0);}steps++;add(8,'Đếm một lượt',`Đã đếm ${steps} lượt.`,1);}old=B;op='gộp';steps+=B-A;add(9,'Gộp đoạn cuối',`Cần thêm ${B-A} lượt cộng 1 khi đi xuôi; không nhân đôi được mà vẫn không vượt đích của đoạn.`,2);add(10,'In đáp số',`Ít nhất ${steps} lượt.`,2);return {output:String(steps),frames};},
 quiz:[{prompt:'Ví dụ 1: đi ngược từ 14, thao tác nào hợp lệ và tối ưu?',answer:'Chia 2',why:'14 chẵn và 14/2=7≥3.'},{prompt:'Từ 7 đi ngược tiếp bằng phép nào?',answer:'Trừ 1',why:'7 lẻ không chia đôi ra số nguyên.'},{prompt:'Đi từ 14→7→6→3 cần bao nhiêu bước?',answer:'3',why:'Mỗi mũi tên là một lượt.'}],
 mistake:{wrong:'Luôn cộng 1 từ A tới B.',why:'Nhân đôi khi phù hợp giảm mạnh số lượt.',input:'3 14',wrongOutput:'11'},
 challenge:fix('999999999999999 1000000000000000','1','B<2A, chỉ cần thêm 1.'),
 tests:[fix('3 14','3','Ví dụ gốc 1'),fix('5 23','4','Ví dụ gốc 2'),fix('1 2','1','Nhân đôi trực tiếp'),fix('1 3','2','Cộng rồi nhân hoặc ngược lại'),fix('3 5','2','B<2A'),fix('4 8','1','B=2A'),fix('4 9','2','B=2A+1'),fix('5 19','6','Nhiều phép ngược và đoạn cuối'),fix('1000000000 1999999999','999999999','Gộp đoạn dài'),fix('999999999999999 1000000000000000','1','Biên gần nhau'),fix('500000000000000 1000000000000000','1','Biên nhân đôi'),fix('1 1000000000000000','68','Đích cực đại')]
};
const ttCode=`Y, F, G = map(int, input().split())
H, S = map(int, input().split())
energy = Y*(3*H + 9*S)
summer = max(0, H-F)
school = max(0, S-F)
cost = Y*(3*summer + 9*school)*G
print(energy)
print(cost)`;
function power(Y,F,G,H,S,energy,summer,school,cost){
 let s=bg('Điện năng theo tháng và năm','Hạn mức F áp riêng từng tháng, không bù phần miễn phí giữa các tháng.');
 s+=rect(24,70,592,135,'#fff','#bed5df',12)+txt(36,90,'12 THÁNG TRONG MỘT NĂM (3 HÈ + 9 HỌC, THỨ TỰ MINH HỌA)',11,'#52778b');
 const maxX=H>S?H:S;
 for(let i=0;i<12;i++){const x=36+i*47,v=i<3?H:S,over=i<3?summer:school,paid=over===null?0n:over,scale=maxX>0n?64/Number(maxX):0;
 s+=rect(x,106,37,64,'#e5edf0','none',4)+rect(x,170-scale*Number(v),37,scale*Number(v-paid),over===null?'#91b9d0':'#8fd0b6','none',3)+rect(x,170-scale*Number(paid),37,scale*Number(paid),'#e6af69','none',3)+txt(x+18.5,187,i<3?'Hè':'Học',11,'#52778b','middle');}
 s+=txt(36,200,`Hè ${H} · Học ${S} · F=${F} kWh`,11,'#52778b')+txt(604,200,'Xanh: miễn phí · Cam: vượt',10,'#52778b','end');
 s+=rect(24,218,290,82,'#dcebf8','none',10)+txt(36,236,'TỔNG ĐIỆN (kWh)',11,'#52778b')+txt(36,273,energy===null?'…':energy,19,'#236483');
 s+=rect(326,218,290,82,'#dceee6','none',10)+txt(338,236,'TỔNG TIỀN (đồng)',11,'#52776c')+txt(338,273,cost===null?'…':cost,19,'#246e61');
 s+=txt(24,316,`Gộp ${Y} năm · Giá mỗi kWh vượt: ${G} đồng.`,11,'#52758b');
 return s;
}
const TT045={
 metric:{key:'cost',label:'Tổng chi phí (đồng)'},
 hook:'Tách 3 tháng hè và 9 tháng học; chỉ phần vượt hạn mức từng tháng mới trả tiền.',
 concept:[{title:'Điện năng tiêu thụ',text:'Mỗi năm gồm ba tháng H và chín tháng S. Cộng cả phần miễn phí trong tổng điện năng.'},{title:'Phần vượt riêng từng tháng',text:'Nếu tháng dùng ít hơn F thì vượt bằng 0; không chuyển hạn mức dư sang tháng khác.'},{title:'Gộp nhiều năm',text:'Mỗi năm cùng mẫu 12 tháng, nhân một lần với Y; không lặp hàng tỷ năm.'}],
 strategy:[{title:'Tổng điện năng',text:'Cộng 3 tháng hè và 9 tháng học rồi nhân số năm.',formula:'energy=Y*(3*H+9*S)'},{title:'Tính vượt hạn mức',text:'Lấy hiệu với F và chặn tại 0 riêng từng kiểu tháng.',formula:'summer=max(0,H−F); school=max(0,S−F)'},{title:'Tổng tiền',text:'Gộp số kWh vượt mỗi năm, nhân Y và G. In điện năng và tiền ở hai dòng.',formula:'cost=Y*(3*summer+9*school)*G'}],
 python:ttCode,
 parse(raw){const [Y,F,G,H,S]=ints(raw,5);if(Y<1n||Y>1000000000n||F>1000000n||G<1n||G>100000n||H>S||S>1000000n)throw Error('Kiểm tra giới hạn Y, F, G, H, S theo đề.');return {Y,F,G,H,S};},
 trace({Y,F,G,H,S}){let energy=null,summer=null,school=null,cost=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{Y:String(Y),F:String(F),G:String(G),H:String(H),S:String(S),...(energy===null?{}:{energy:String(energy)}),...(summer===null?{}:{summer:String(summer)}),...(school===null?{}:{school:String(school)}),...(cost===null?{}:{cost:String(cost)})},power(Y,F,G,H,S,energy,summer,school,cost)));add(2,'Đọc dữ kiện','Một năm có 3 tháng hè và 9 tháng học.');energy=Y*(3n*H+9n*S);add(3,'Cộng điện năng',`Một năm dùng ${3n*H+9n*S} kWh; gộp ${Y} năm.`);summer=H>F?H-F:0n;add(4,'Phần vượt tháng hè',`Mỗi tháng hè vượt ${summer} kWh.`);school=S>F?S-F:0n;add(5,'Phần vượt tháng học',`Mỗi tháng học vượt ${school} kWh.`);cost=Y*(3n*summer+9n*school)*G;add(6,'Tính tiền gộp',`Một năm vượt ${3n*summer+9n*school} kWh, nhân ${Y} năm và giá ${G}.`);add(8,'In hai dòng',`Dòng 1: ${energy}; dòng 2: ${cost}.`);return {output:`${energy}\n${cost}`,frames};},
 quiz:[{prompt:'Ví dụ 1: mỗi tháng hè vượt hạn mức bao nhiêu kWh?',answer:'0',why:'400<500 nên miễn phí toàn tháng hè.'},{prompt:'Mỗi tháng học vượt bao nhiêu?',answer:'200',why:'700−500=200.'},{prompt:'Trong hai năm tiền điện bao nhiêu đồng?',answer:'7200000',why:'2×9×200×2000=7200000.'}],
 mistake:{wrong:'Trừ cả hạn mức 12 tháng khỏi tổng điện mỗi năm.',why:'Hạn mức dư tháng hè không bù được tháng học.',input:'2 500 2000\n400 700',wrongOutput:'15000\n6000000'},
 challenge:fix('1000000000 0 100000\n1000000 1000000','12000000000000000\n1200000000000000000000','Dùng số nguyên chính xác cho 10^9 năm.'),
 tests:[fix('2 500 2000\n400 700','15000\n7200000','Ví dụ gốc 1'),fix('3 300 1500\n350 600','19350\n12825000','Ví dụ gốc 2'),fix('1 0 1\n0 0','0\n0','Không dùng điện'),fix('1 5 2\n1 5','48\n0','Không vượt hạn mức'),fix('1 5 2\n5 6','69\n18','Chỉ tháng học vượt'),fix('1 5 2\n6 7','81\n42','Cả hai mùa vượt'),fix('2 0 3\n1 2','42\n126','Không có hạn mức'),fix('1 1 1\n0 1','9\n0','H=0 và S=F'),fix('1 1 1\n1 1','12\n0','H=S=F'),fix('1000000000 0 100000\n1000000 1000000','12000000000000000\n1200000000000000000000','Max tổng tiền'),fix('1000000000 1000000 100000\n1000000 1000000','12000000000000000\n0','Max điện nhưng miễn phí')]
};
const lessons={TU009,TT045};
if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
