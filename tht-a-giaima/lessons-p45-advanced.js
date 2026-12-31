(function(root){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const txt=(x,y,v,size=16,color='#234b63',anchor='start',weight=700)=>`<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${color}" font-weight="${weight}">${esc(v)}</text>`;
const rect=(x,y,w,h,fill,stroke='none',r=0)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" fill="${fill}" stroke="${stroke}" rx="${r}"/>`;
const bg=(title,sub)=>rect(0,0,640,320,'#edf5fa','none',20)+txt(24,30,title,20)+txt(24,51,sub,13,'#4c6a83');
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const fix=(input,output,why)=>({input,output,why});
function ints(raw,n){const t=raw.trim().split(/\s+/);if(t.length!==n||t.some(x=>!/^\d+$/.test(x)||!Number.isSafeInteger(Number(x))))throw Error('Cần đúng số lượng số nguyên dương.');return t.map(Number);}
const tuCode=`N = int(input())
for box3 in range(5):
    rest = N-3*box3
    if rest >= 0 and rest%5 == 0:
        box5 = rest//5
        break
total = box3+box5
print(total)`;
function candy(N,box3,rest,box5,total,stage){
 let s=bg('Hộp kẹo 3 viên và 5 viên','Mua đúng N viên, ưu tiên ít hộp bằng cách dùng nhiều hộp năm.');
 for(const [i,q] of [3,5].entries()){const x=24+i*304,n=i===0?box3:box5;s+=rect(x,70,288,137,'#fff','#bed5df',12)+txt(x+12,90,`HỘP ${q} VIÊN`,12,'#52778b');const sx=x+20,sy=102;s+=rect(sx,sy,120,69,i===0?'#e0b6d5':'#d6d2f1','#c8bada',9);
 for(let j=0;j<q;j++){const cx=sx+20+j%3*39,cy=sy+19+Math.floor(j/3)*29;s+=`<circle cx="${cx}" cy="${cy}" r="10" fill="${i===0?'#d37aa0':'#8d87d3'}" stroke="#aa86af"/>`;}
 s+=txt(x+151,127,n===null?'…':n,String(n).length>9?13:20,'#236483')+txt(x+151,149,'hộp',12,'#52778b')+txt(x+12,194,'Hình minh họa một hộp.',11,'#52778b');}
 s+=rect(24,218,288,82,'#dcebf8','none',10)+txt(36,237,'KẸO CÒN SAU HỘP 3',11,'#52778b')+txt(36,269,rest===null?'…':rest,22,'#236483')+txt(36,290,rest===null?'':rest<0?'Không hợp lệ':rest%5===0?'Chia hết cho 5':'Chưa chia hết cho 5',11,'#52778b');
 s+=rect(328,218,288,82,'#dceee6','none',10)+txt(340,237,'TỔNG SỐ HỘP ÍT NHẤT',11,'#52776c')+txt(340,269,total===null?'…':total,22,'#246e61');
 s+=txt(24,316,`Yêu cầu đúng ${N} viên; không mua thừa.`,11,'#52758b');return s;
}
const TU022={
 metric:{key:'total',label:'Tổng hộp ít nhất'},
 hook:'Chỉ cần thử 0 đến 4 hộp ba viên. Chọn số hộp ba ít nhất để phần còn lại chia hết cho 5.',
 concept:[{title:'Đúng N viên',text:'Không được mua dư hoặc thiếu, tức 3×box3 + 5×box5 = N.'},{title:'Ưu tiên hộp 5 viên',text:'Cùng 15 viên, 5 hộp ba viên có thể đổi lấy 3 hộp năm viên, bớt 2 hộp.'},{title:'Chỉ thử năm giá trị',text:'Phương án tối ưu có ít hơn 5 hộp ba viên; vì N≥8 luôn có cách ghép (8..12 đều ghép được, rồi thêm hộp năm).'}],
 strategy:[{title:'Thử hộp ba từ 0 đến 4',text:'Bắt đầu từ số nhỏ nhất, tính số viên còn lại.',formula:'rest=N−3*box3'},{title:'Tìm phần còn lại hợp lệ',text:'rest phải không âm và chia hết 5. Dùng rest//5 hộp năm, dừng ở box3 nhỏ nhất vì thay thêm 5 hộp ba sẽ làm tăng tổng hộp thêm 2.',formula:'if rest>=0 and rest%5==0: box5=rest//5'},{title:'Tổng số hộp',text:'Cộng số hộp ba và hộp năm, in một số.',formula:'total=box3+box5'}],
 python:tuCode,
 parse(raw){const [N]=ints(raw,1);if(N<8||N>1000000000000000)throw Error('N phải từ 8 đến 10^15.');return {N};},
 trace({N}){let box3=null,rest=null,box5=null,total=null,frames=[];const add=(line,title,detail,stage)=>frames.push(frame(line,title,detail,{N,...(box3===null?{}:{box3}),...(rest===null?{}:{rest}),...(box5===null?{}:{box5}),...(total===null?{}:{total})},candy(N,box3,rest,box5,total,stage)));add(1,'Đọc số viên kẹo','Chưa chọn hộp.',0);for(let i=0;i<5;i++){box3=i;rest=N-3*i;add(3,'Thử số hộp ba',`Dùng ${box3} hộp ba, còn ${rest} viên.`,1);if(rest>=0&&rest%5===0){box5=rest/5;add(5,'Tìm được số hộp năm',`Cần ${box5} hộp năm; đủ đúng ${N} viên.`,2);break;}}total=box3+box5;add(7,'Cộng số hộp',`${box3}+${box5}=${total}.`,2);add(8,'In đáp số',`Ít nhất ${total} hộp.`,2);return {output:String(total),frames};},
 quiz:[{prompt:'Ví dụ 1 N=11: thử 0 hộp ba, 11 có chia hết cho 5 không?',answer:'Không',why:'11 chia 5 dư 1.'},{prompt:'Thử 2 hộp ba thì còn bao nhiêu viên?',answer:'5',why:'11−2×3=5.'},{prompt:'Tổng hộp cần dùng là bao nhiêu?',answer:'3',why:'2 hộp ba và 1 hộp năm.'}],
 mistake:{wrong:'Luôn lấy ceil(N/5) hộp năm, cho phép dư kẹo.',why:'Bài yêu cầu mua đúng N. N=17 không thể dùng 4 hộp năm (20 viên).',input:'17',wrongOutput:'4'},
 challenge:fix('999999999999999','200000000000001','Ba hộp 3 và 199999999999998 hộp 5.'),
 tests:[fix('11','3','Ví dụ gốc 1'),fix('17','5','Ví dụ gốc 2'),fix('8','2','3+5'),fix('9','3','Ba hộp 3'),fix('10','2','Hai hộp 5'),fix('12','4','Bốn hộp 3'),fix('13','3','3+5+5'),fix('14','4','3+3+3+5'),fix('15','3','Ba hộp 5'),fix('16','4','3+3+5+5'),fix('1000000000000000','200000000000000','N tối đa'),fix('999999999999999','200000000000001','Cận tối đa dư 4')]
};
const ttCode=`S, N, K, D = map(int, input().split())
extra = K*D
left = S-extra
X = left//N
rem = left%N
print(X, rem)`;
function funds(S,N,K,D,extra,left,X,rem){
 let s=bg('Chia quỹ khuyến học','Trích thưởng thêm cho K người, rồi chia phần còn lại đều cho N người.');
 s+=rect(24,70,592,87,'#fff','#bed5df',12)+txt(36,89,`QUỸ BAN ĐẦU: ${S} đồng`,14,'#52778b');s+=rect(36,103,568,31,'#dcebf8','none',6);
 if(extra!==null){const paidW=568*extra/S;s+=rect(36,103,paidW,31,'#e6b77a','none',6);if(X!==null)s+=rect(36+paidW,103,568*(X*N)/S,31,'#88cdb1','none',4);if(rem!==null&&rem)s+=rect(36+568*(extra+X*N)/S,103,568*rem/S,31,'#a9bbce','none',3);}
 s+=txt(36,150,'Cam: thưởng thêm · Xanh: suất cơ bản · Xám: phần dư',11,'#52778b');
 s+=rect(24,169,292,60,'#f4e5c9','none',10)+txt(36,186,`THƯỞNG THÊM ${K} NGƯỜI`,11,'#916b35')+txt(36,212,extra===null?'…':extra,22,'#916b35');
 s+=rect(328,169,288,60,'#dcebf8','none',10)+txt(340,186,'QUỸ CÒN LẠI',11,'#52778b')+txt(340,212,left===null?'…':left,22,'#236483');
 s+=rect(24,240,292,62,'#dceee6','none',10)+txt(36,258,'MỨC CƠ BẢN MỖI NGƯỜI',11,'#52776c')+txt(36,286,X===null?'…':X,22,'#246e61');
 s+=rect(328,240,288,62,'#fff','#bed5df',10)+txt(340,258,'SỐ TIỀN DƯ',11,'#52778b')+txt(340,286,rem===null?'…':rem,22,'#236483');
 s+=txt(24,316,`N=${N} người · D=${D} đồng thưởng thêm mỗi người đủ điều kiện.`,11,'#52758b');return s;
}
const TT052={
 metric:{key:'X',label:'Mức cơ bản tối đa'},
 hook:'Trích tiền thưởng thêm trước, rồi chia đều quỹ còn lại cho tất cả học sinh.',
 concept:[{title:'Mức cơ bản cho tất cả',text:'Mọi N bạn đều nhận X, kể cả K bạn xuất sắc.'},{title:'Thưởng thêm',text:'K bạn xuất sắc nhận thêm D ngoài X, nên cần trích K×D riêng.'},{title:'Chia nguyên và dư',text:'X nguyên không âm lớn nhất là phần nguyên của quỹ còn lại chia N; số dư nhỏ hơn N.'}],
 strategy:[{title:'Trích phần thêm',text:'K×D không vượt S theo đề, quỹ còn lại không âm.',formula:'extra=K*D; left=S−extra'},{title:'Tính mức cơ bản',text:'Chia đều cho N người, dùng phần nguyên.',formula:'X=left//N'},{title:'Tính số dư và in',text:'Nếu tăng X thêm 1 thì cần N đồng nữa, nhưng số dư < N, nên X đã lớn nhất.',formula:'rem=left%N; print(X,rem)'}],
 python:ttCode,
 parse(raw){const [S,N,K,D]=ints(raw,4);if(S<1||S>1000000000000||N<1||N>1000000||K<1||K>N||D<1||D>1000000||K*D>S)throw Error('Cần 1≤K≤N≤10^6, 1≤D≤10^6, K×D≤S≤10^12.');return {S,N,K,D};},
 trace({S,N,K,D}){let extra=null,left=null,X=null,rem=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{S,N,K,D,...(extra===null?{}:{extra}),...(left===null?{}:{left}),...(X===null?{}:{X}),...(rem===null?{}:{rem})},funds(S,N,K,D,extra,left,X,rem)));add(1,'Đọc quỹ và số người','Chưa trích thưởng.');extra=K*D;add(2,'Tính thưởng thêm',`${K}×${D}=${extra} đồng.`);left=S-extra;add(3,'Quỹ còn lại',`${S}−${extra}=${left} đồng.`);X=Math.floor(left/N);add(4,'Chia đều mức cơ bản',`Mỗi người nhận tối đa ${X} đồng.`);rem=left%N;add(5,'Tính tiền dư',`Dư ${rem} đồng, nhỏ hơn ${N}.`);add(6,'In đáp số',`${X} ${rem}`);return {output:`${X} ${rem}`,frames};},
 quiz:[{prompt:'Ví dụ 1: thưởng thêm 3 bạn mỗi bạn 20000 đồng, cần trích bao nhiêu?',answer:'60000',why:'3×20000=60000.'},{prompt:'Quỹ còn lại sau khi trích là bao nhiêu?',answer:'440000',why:'500000−60000=440000.'},{prompt:'Mức cơ bản tối đa cho mỗi bạn là bao nhiêu?',answer:'44000',why:'440000//10=44000, dư 0.'}],
 mistake:{wrong:'Chia đều cả S trước, rồi cộng thưởng thêm sau.',why:'Vượt tổng quỹ vì tiền thưởng chưa được trích riêng.',input:'500000 10 3 20000',wrongOutput:'50000 0'},
 challenge:fix('1000000000000 1000000 1000000 1000000','0 0','Tất cả tiền dành cho phần thưởng thêm, X được phép bằng 0.'),
 tests:[fix('500000 10 3 20000','44000 0','Ví dụ gốc 1'),fix('400000 7 2 30000','48571 3','Ví dụ gốc 2'),fix('1 1 1 1','0 0','Tối thiểu'),fix('4 3 2 2','0 0','S=K×D'),fix('5 3 2 2','0 1','Quỹ dư chưa đủ một suất'),fix('10 3 2 2','2 0','Chia hết'),fix('12 3 2 2','2 2','Số dư N−1'),fix('9 1 1 4','5 0','Một học sinh'),fix('9 3 3 1','2 0','K=N'),fix('1000000000000 1000000 1000000 1000000','0 0','Max K×D'),fix('1000000000000 1 1 1','999999999999 0','Mức cơ bản gần max')]
};
const lessons={TU022,TT052};
if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
