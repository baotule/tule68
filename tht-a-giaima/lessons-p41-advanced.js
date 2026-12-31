(function(root){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const txt=(x,y,v,size=16,color='#234b63',anchor='start',weight=700)=>`<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${color}" font-weight="${weight}">${esc(v)}</text>`;
const rect=(x,y,w,h,fill,stroke='none',r=0)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" fill="${fill}" stroke="${stroke}" rx="${r}"/>`;
const bg=(title,sub)=>rect(0,0,640,320,'#edf5fa','none',20)+txt(24,30,title,20)+txt(24,51,sub,13,'#4c6a83');
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const fix=(input,output,why)=>({input,output,why});
function ints(raw,n){const t=raw.trim().split(/\s+/);if(t.length!==n||t.some(x=>!/^\d+$/.test(x)||!Number.isSafeInteger(Number(x))))throw Error('Cần đúng số lượng số nguyên dương.');return t.map(Number);}
const dsCode=`N = int(input())
level = 1
size = 1
passed = 0
while passed+size < N:
    passed = passed+size
    size = size*2
    level = level+1
position = N-passed
print(level, position)`;
function tower(N,level,size,passed,position){
 let s=bg('Tháp số nhân đôi — xác định tầng','Mỗi tầng sau có gấp đôi số ô; vị trí trong tầng đếm từ 1.');
 s+=rect(24,69,350,232,'#fff','#bed5df',12);
 if(level===null)s+=txt(42,149,`Tìm thẻ số ${N}`,18);
 else {
 const levels=level<=5?Array.from({length:level},(_,i)=>i+1):[1,2,level-2,level-1,level];
 for(let i=0;i<levels.length;i++){const k=levels[i],q=2**(k-1),start=q,end=2*q-1,y=84+i*41;const active=k===level;s+=txt(36,y+19,`T${k}`,12,'#52778b');
 if(q<=8){const u=27,x=86+(230-q*u)/2;for(let j=0;j<q;j++){const hit=active&&position!==null&&j+1===position;s+=rect(x+j*u,y,u-2,28,hit?'#e7b268':active?'#8ed0b5':'#dcebf8','none',4)+txt(x+j*u+(u-2)/2,y+19,start+j,11,'#236483','middle');}}
 else{s+=rect(86,y,268,28,active?'#8ed0b5':'#dcebf8','none',4)+txt(96,y+19,`${start}…${end}`,q>1e10?10:12,'#236483')+txt(344,y+19,q>1e10?'Gộp':'Gộp',10,'#52778b','end');if(active&&position!==null){const px=86+268*(position-.5)/q;s+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M${px} ${y}v28" stroke="#a46c2e" stroke-width="2.5"/>`;}}
 }
 }
 s+=rect(388,69,228,64,'#dcebf8','none',10)+txt(400,88,'TẦNG ĐANG XÉT',11,'#52778b')+txt(400,116,level===null?'…':level,24,'#236483');
 s+=rect(388,145,228,70,'#fff','#bed5df',10)+txt(400,163,'SỐ Ô ĐÃ QUA',11,'#52778b')+txt(400,192,passed===null?'…':passed,20,'#236483');
 s+=rect(388,227,228,74,'#dceee6','none',10)+txt(400,245,'VỊ TRÍ TRONG TẦNG',11,'#52776c')+txt(400,275,position===null?'…':position,20,'#246e61');
 s+=txt(24,316,level>5?'Hiện 2 tầng đầu và 3 tầng gần nhất; ô lớn gộp theo khoảng thật.':'Tầng đang xét màu xanh; ô đích đánh dấu cam.',11,'#52758b');return s;
}
const DS066={
 metric:{key:'level',label:'Tầng đang xét'},
 hook:'Bỏ các tầng đầy trước đích N, mỗi lần nhân đôi sức chứa; vị trí bằng N trừ số ô đã qua.',
 concept:[{title:'Tầng nhân đôi',text:'Tầng 1 có 1 ô, tầng 2 có 2 ô, tầng 3 có 4 ô, lần lượt tăng gấp đôi.'},{title:'Số ô đã đi qua',text:'Biến passed đếm tổng số ô ở các tầng trước, không gồm tầng đang xét.'},{title:'Vị trí bắt đầu từ 1',text:'Nếu N nằm trong tầng, vị trí là N−passed, không trừ thêm 1.'}],
 strategy:[{title:'Khởi tạo tầng 1',text:'Một ô ở tầng 1, chưa qua ô nào.',formula:'level=1; size=1; passed=0'},{title:'Bỏ tầng đã qua',text:'Nếu passed+size<N thì N nằm sau tầng này. Cộng size, gấp đôi size và tăng level.',formula:'passed+=size; size*=2; level+=1'},{title:'Tìm vị trí',text:'Khi passed+size≥N, số N nằm trong tầng hiện tại.',formula:'position=N−passed'}],
 python:dsCode,
 parse(raw){const [N]=ints(raw,1);if(N<1||N>1000000000000000)throw Error('N phải từ 1 đến 10^15.');return {N};},
 trace({N}){let level=null,size=null,passed=null,position=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N,...(level===null?{}:{level}),...(size===null?{}:{size}),...(passed===null?{}:{passed}),...(position===null?{}:{position})},tower(N,level,size,passed,position)));add(1,'Đọc số thẻ','Chưa chọn tầng.');level=1;size=1;passed=0;add(4,'Khởi tạo tầng 1','Tầng đầu có một ô.');while(passed+size<N){const skipped=size;passed+=size;size*=2;level++;add(8,'Chuyển sang tầng kế',`Bỏ ${skipped} ô, tổng đã qua ${passed}; tầng ${level} có ${size} ô.`);}position=N-passed;add(9,'Xác định vị trí',`N−passed = ${N}−${passed} = ${position}.`);add(10,'In tầng và vị trí',`${level} ${position}`);return {output:`${level} ${position}`,frames};},
 quiz:[{prompt:'Ví dụ 1: trước tầng 3 đã có bao nhiêu ô?',answer:'3',why:'1+2=3.'},{prompt:'Tầng 3 chứa các số nào?',answer:'4 5 6 7',why:'Có 4 ô tiếp theo.'},{prompt:'N=6 ở vị trí nào trong tầng 3?',answer:'3',why:'6−3=3.'}],
 mistake:{wrong:'Dùng vị trí 0-based N−passed−1.',why:'Đề tính vị trí từ 1.',input:'6',wrongOutput:'3 2'},
 challenge:fix('1000000000000000','50 437050046578689','Tầng 50 bắt đầu tại 2^49, vị trí tính từ 1.'),
 tests:[fix('6','3 3','Ví dụ gốc 1'),fix('10','4 3','Ví dụ gốc 2'),fix('1','1 1','Tầng đầu'),fix('2','2 1','Đầu tầng 2'),fix('3','2 2','Cuối tầng 2'),fix('4','3 1','Đầu tầng 3'),fix('7','3 4','Cuối tầng 3'),fix('8','4 1','Đầu tầng 4'),fix('15','4 8','Cuối tầng 4'),fix('562949953421311','49 281474976710656','Cuối tầng 49'),fix('562949953421312','50 1','Đầu tầng 50'),fix('1000000000000000','50 437050046578689','Max N')]
};
const ckCode=`A1, B1 = map(int, input().split())
A2, B2 = map(int, input().split())
T = int(input())
p1 = A1+B1
p2 = A2+B2
cycle = p1
while cycle%p2 != 0:
    cycle = cycle+p1
q = T//cycle
r = T%cycle
both_cycle = one_cycle = 0
both_extra = one_extra = 0
for s in range(cycle):
    on1 = s%p1 < A1
    on2 = s%p2 < A2
    if on1 and on2:
        both_cycle = both_cycle+1
        if s < r:
            both_extra = both_extra+1
    elif on1 or on2:
        one_cycle = one_cycle+1
        if s < r:
            one_extra = one_extra+1
both = q*both_cycle+both_extra
one = q*one_cycle+one_extra
print(both)
print(one)`;
function lights(data,cycle,q,r,s,on1,on2,bc,oc,be,oe,both,one){
 const {A1,B1,A2,B2,T}=data,p1=A1+B1,p2=A2+B2;
 let z=bg('Hai đèn — chu kỳ chung','Đếm các giây 0 đến T−1; chỉ một đèn sáng không gồm cả hai đèn.');
 for(let i=0;i<2;i++){const x=24+i*300,on=i===0?on1:on2,p=i===0?p1:p2,a=i===0?A1:A2;z+=rect(x,70,292,76,'#fff','#bed5df',10)+`<circle cx="${x+30}" cy="107" r="17" fill="${on===null?'#dce8ed':on?i===0?'#73cdb8':'#f5c451':'#adbdc9'}" stroke="#81a5ae"/>`+txt(x+56,91,`ĐÈN ${i+1} · ${a}/${p} giây sáng`,11,'#52778b')+txt(x+56,117,on===null?'Chưa xét':on?'Sáng':'Tắt',18,'#236483');}
 z+=rect(24,156,592,57,'#dcebf8','none',10)+txt(36,174,cycle===null?'CHU KỲ CHUNG':`CHU KỲ CHUNG ${cycle} giây`,11,'#52778b')+txt(36,199,q===null?'…':`${q} vòng + ${r} giây dư`,17,'#236483')+txt(604,199,s===null?'':`Giây ${s}`,14,'#52778b','end');
 if(cycle!==null&&s!==null){const w=568;z+=rect(36,219,w,8,'#dcebf8','none',4)+rect(36,219,w*(s+1)/cycle,8,'#73b9ab','none',4);}
 z+=rect(24,237,292,65,'#dceee6','none',10)+txt(36,255,both===null?'CÙNG SÁNG / CHU KỲ':'TỔNG CÙNG SÁNG',11,'#52776c')+txt(36,286,both===null?(bc===null?'…':bc):both,24,'#246e61');
 z+=rect(324,237,292,65,'#fff','#bed5df',10)+txt(336,255,one===null?'ĐÚNG 1 ĐÈN / CHU KỲ':'TỔNG ĐÚNG MỘT ĐÈN',11,'#52778b')+txt(336,286,one===null?(oc===null?'…':oc):one,24,'#236483');
 z+=txt(24,316,be===null?'Chưa đếm phần dư.':`Phần dư đã xét: cùng sáng ${be} · đúng một đèn ${oe}.`,11,'#52758b');return z;
}
const CK037={
 metric:{key:'both_cycle',label:'Cùng sáng trong chu kỳ'},
 hook:'Tìm lúc hai đèn cùng trở về đầu chu kỳ; đếm một chu kỳ và phần dư, rồi nhân số vòng.',
 concept:[{title:'Chu kỳ mỗi đèn',text:'Đèn 1 có p1=A1+B1 giây, đèn 2 có p2=A2+B2 giây. Đèn sáng khi phần dư s%p nhỏ hơn A.'},{title:'Chu kỳ chung nhỏ nhất',text:'Tìm bội dương nhỏ nhất của p1 chia hết cho p2, tối đa 500 lần thử.'},{title:'Hai nhóm riêng',text:'Cùng sáng và đúng một đèn sáng không trùng nhau. Nếu cả hai tắt thì không cộng nhóm nào.'}],
 strategy:[{title:'Tìm chu kỳ chung',text:'Bắt đầu ở p1, cộng p1 cho tới khi chia hết p2; đây là bội chung nhỏ nhất.',formula:'cycle=p1; while cycle%p2!=0: cycle+=p1'},{title:'Đếm một chu kỳ và phần dư',text:'Duyệt s=0..cycle−1. Đếm cùng sáng bằng AND, đúng một đèn bằng OR sau khi loại cả hai sáng. Nếu s<r cũng cộng vào phần dư.',formula:'q=T//cycle; r=T%cycle'},{title:'Gộp toàn bộ thời gian',text:'Nhân số đếm của chu kỳ với q, cộng đếm của phần dư. In hai dòng.',formula:'both=q*both_cycle+both_extra; one=q*one_cycle+one_extra'}],
 python:ckCode,
 parse(raw){const [A1,B1,A2,B2,T]=ints(raw,5);if(Math.min(A1,B1,A2,B2,T)<1||A1+B1>500||A2+B2>500||T>1000000000000)throw Error('Mỗi thời lượng dương, tổng chu kỳ mỗi đèn ≤500, T≤10^12.');return{A1,B1,A2,B2,T};},
 trace(data){const {A1,B1,A2,B2,T}=data,p1=A1+B1,p2=A2+B2;let cycle=null,q=null,r=null,s=null,on1=null,on2=null,bc=null,oc=null,be=null,oe=null,both=null,one=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{...data,p1,p2,...(cycle===null?{}:{cycle}),...(q===null?{}:{q}),...(r===null?{}:{r}),...(s===null?{}:{s,on1,on2}),...(bc===null?{}:{both_cycle:bc,one_cycle:oc,both_extra:be,one_extra:oe}),...(both===null?{}:{both}),...(one===null?{}:{one})},lights(data,cycle,q,r,s,on1,on2,bc,oc,be,oe,both,one)));add(5,'Đọc chu kỳ riêng',`Đèn 1: ${p1}; đèn 2: ${p2} giây.`);cycle=p1;let tries=0;while(cycle%p2!==0){cycle+=p1;tries++;}add(tries?8:6,'Chu kỳ chung',`Duyệt ${tries+1} bội của ${p1}, gặp ${cycle} chia hết ${p2}.`);q=Math.floor(T/cycle);r=T%cycle;add(10,'Tách thời gian',`${q} chu kỳ trọn và ${r} giây đầu chu kỳ còn dư.`);bc=oc=be=oe=0;add(12,'Khởi tạo bộ đếm','Chưa xét giây nào.');let prev=-1;
 for(let i=0;i<cycle;i++){s=i;on1=s%p1<A1;on2=s%p2<A2;const show=cycle<=18||i<3||i===cycle-1||i%Math.ceil(cycle/10)===0||i===r-1;let line=20;if(on1&&on2){bc++;line=17;if(s<r){be++;line=19;}}else if(on1||on2){oc++;line=21;if(s<r){oe++;line=23;}}
 if(show){add(line,'Xét giây '+s,`${s-prev>1?`Gộp ${s-prev} giây từ mốc trước; `:''}đèn 1 ${on1?'sáng':'tắt'}, đèn 2 ${on2?'sáng':'tắt'}. ${s<r?'Thuộc phần dư.':'Không thuộc phần dư.'}`);prev=s;}}
 both=q*bc+be;add(24,'Gộp cùng sáng',`${q}×${bc}+${be}=${both} giây.`);one=q*oc+oe;add(25,'Gộp đúng một đèn',`${q}×${oc}+${oe}=${one} giây.`);add(27,'In hai dòng',`Cùng sáng ${both}; đúng một đèn ${one}.`);return {output:`${both}\n${one}`,frames};},
 quiz:[{prompt:'Ví dụ 1: chu kỳ chung có bao nhiêu giây?',answer:'4',why:'Cả hai chu kỳ riêng dài 4 giây.'},{prompt:'Trong một vòng, có bao nhiêu giây cùng sáng?',answer:'2',why:'Giây 0 và 1.'},{prompt:'10 giây gồm 2 vòng và 2 giây dư, cùng sáng bao nhiêu?',answer:'6',why:'2×2+2=6.'}],
 mistake:{wrong:'Cộng số giây sáng của hai đèn để đếm đúng một đèn.',why:'Giây cả hai sáng bị tính hai lần; phải loại khỏi nhóm đúng một.',input:'2 2\n3 1\n10',wrongOutput:'6\n14'},
 challenge:fix('1 1\n1 1\n1000000000000','500000000000\n0','Cùng sáng một nửa thời gian, không có giây chỉ một.'),
 tests:[fix('2 2\n3 1\n10','6\n2','Ví dụ gốc 1'),fix('2 3\n1 2\n15','2\n7','Ví dụ gốc 2'),fix('1 1\n1 1\n1','1\n0','Giây 0 cùng sáng'),fix('1 1\n1 1\n2','1\n0','Một vòng'),fix('1 1\n1 1\n3','2\n0','Thêm giây dư'),fix('1 2\n2 1\n3','1\n1','Cùng chu kỳ khác pha sáng'),fix('1 1\n1 2\n6','1\n3','Chu kỳ khác nhau'),fix('1 1\n1 1\n1000000000000','500000000000\n0','Max T'),fix('499 1\n499 1\n500','499\n0','Max chu kỳ riêng'),fix('1 498\n1 499\n249500','1\n997','Max BCNN 499×500'),fix('1 498\n1 499\n1','1\n0','T=1 nhưng BCNN lớn')]
};
const lessons={DS066,CK037};
if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
