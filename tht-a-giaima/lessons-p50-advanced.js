(function(root){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const txt=(x,y,v,size=16,color='#234b63',anchor='start',weight=700)=>`<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${color}" font-weight="${weight}">${esc(v)}</text>`;
const rect=(x,y,w,h,fill,stroke='none',r=0)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" fill="${fill}" stroke="${stroke}" rx="${r}"/>`;
const bg=(title,sub)=>rect(0,0,640,320,'#edf5fa','none',20)+txt(24,30,title,20)+txt(24,51,sub,13,'#4c6a83');
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const fix=(input,output,why)=>({input,output,why});
function ints(raw,n){const t=raw.trim().split(/\s+/);if(t.length!==n||t.some(x=>!/^\d+$/.test(x)||x.length>30))throw Error('Cần đúng số lượng số nguyên dương.');return t.map(BigInt);}
const ttCode=`A, B, C, D, N = map(int, input().split())
rate = A+B
run = (N+rate-1)//rate
rests = (run-1)//C
time = run+rests*D
boxes = run*rate
print(time)
print(boxes)`;
function factory(A,B,C,D,N,rate,run,rests,time,boxes){
 let s=bg('Dây chuyền chạy và nghỉ bảo trì','Hai dây chuyền chạy đồng thời; chỉ tính nghỉ đã xảy ra trước khi hoàn thành.');
 s+=rect(24,70,592,67,'#fff','#bed5df',11)+txt(36,89,`DÂY CHUYỀN 1: ${A} hộp/phút`,12,'#52778b')+txt(36,115,`DÂY CHUYỀN 2: ${B} hộp/phút`,12,'#52778b')+txt(604,93,'TỔNG NĂNG SUẤT',11,'#52778b','end')+txt(604,119,rate===null?'…':rate+' hộp/phút',20,'#236483','end');
 s+=rect(24,149,592,77,'#dcebf8','none',10)+txt(36,167,'THỜI GIAN VẬN HÀNH (GỘP)',11,'#52778b');
 const left=36,w=568;
 if(run!==null&&rests!==null){const pause=rests*D,t=run+pause;const wr=w*Number(run)/Number(t);s+=rect(left,179,w,24,'#e7bd80','none',5)+rect(left,179,wr,24,'#89cdb0','none',5);
 s+=txt(left,219,`Chạy ${run} phút`,11,'#246e61')+txt(604,219,`Nghỉ ${rests} lần × ${D} phút`,11,'#916a35','end');}
 else s+=txt(36,202,run===null?'Chưa tính phút chạy':`Cần ${run} phút chạy trọn vẹn.`,16,'#52778b');
 s+=rect(24,238,292,64,'#dceee6','none',10)+txt(36,257,'TỔNG PHÚT',11,'#52776c')+txt(36,285,time===null?'…':time,String(time).length>15?20:24,'#246e61');
 s+=rect(328,238,288,64,'#fff','#bed5df',10)+txt(340,257,'TỔNG HỘP THỰC TẾ',11,'#52778b')+txt(340,285,boxes===null?'…':boxes,23,'#236483');
 s+=txt(24,316,`N=${N} hộp · Mỗi đợt chạy tối đa C=${C} phút; hai phần thời gian gộp.`,11,'#52758b');return s;
}
const TT035={
 metric:{key:'time',label:'Tổng phút ít nhất'},
 hook:'Tính số phút chạy trọn vẹn cần thiết, rồi đếm nghỉ bảo trì trước phút chạy cuối.',
 concept:[{title:'Hai dây chuyền đồng thời',text:'Mỗi phút chạy đóng A+B hộp. Không tính riêng thời gian của hai dây chuyền.'},{title:'Chạy trọn từng phút',text:'Muốn ít nhất N hộp, lấy số phút chạy làm tròn lên; hộp thực tế có thể dư.'},{title:'Không nghỉ sau khi đạt mục tiêu',text:'Chỉ nghỉ sau đợt C phút nếu vẫn còn phút chạy tiếp theo. Đạt ngay cuối đợt thì không nghỉ nữa.'}],
 strategy:[{title:'Tính phút chạy tối thiểu',text:'Năng suất rate=A+B; chia làm tròn lên số phút.',formula:'run=(N+rate−1)//rate'},{title:'Đếm lần nghỉ trước phút cuối',text:'Xét run−1 phút chạy đầu tiên. Cứ đủ C phút ở đây có một lần bảo trì trước phút sau.',formula:'rests=(run−1)//C; time=run+rests*D'},{title:'Tổng hộp thực tế',text:'Chỉ phút chạy sản xuất hộp; phút nghỉ không tạo hộp. In thời gian và số hộp trên hai dòng.',formula:'boxes=run*rate'}],
 python:ttCode,
 parse(raw){const [A,B,C,D,N]=ints(raw,5);if([A,B,C,D].some(x=>x<1n||x>1000000n)||N<1n||N>100000000000000n)throw Error('A,B,C,D từ 1 đến 10^6; N từ 1 đến 10^14.');return{A,B,C,D,N};},
 trace({A,B,C,D,N}){let rate=null,run=null,rests=null,time=null,boxes=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{A:String(A),B:String(B),C:String(C),D:String(D),N:String(N),...(rate===null?{}:{rate:String(rate)}),...(run===null?{}:{run:String(run)}),...(rests===null?{}:{rests:String(rests)}),...(time===null?{}:{time:String(time)}),...(boxes===null?{}:{boxes:String(boxes)})},factory(A,B,C,D,N,rate,run,rests,time,boxes)));add(1,'Đọc thông số sản xuất','Chưa xác định thời gian.');rate=A+B;add(2,'Gộp năng suất',`Mỗi phút chạy được ${rate} hộp.`);run=(N+rate-1n)/rate;add(3,'Làm tròn phút chạy',`Cần ${run} phút vận hành trọn vẹn.`);rests=(run-1n)/C;add(4,'Đếm lần nghỉ trước phút cuối',`Có ${rests} lần nghỉ bảo trì. Không nghỉ sau khi hoàn thành.`);time=run+rests*D;add(5,'Tính thời gian thực tế',`${run}+${rests}×${D}=${time} phút.`);boxes=run*rate;add(6,'Tổng hộp đã đóng',`${run}×${rate}=${boxes} hộp.`);add(8,'In hai dòng',`Thời gian ${time} phút; thực tế ${boxes} hộp.`);return{output:`${time}\n${boxes}`,frames};},
 quiz:[{prompt:'Ví dụ 1: mỗi phút chạy đóng bao nhiêu hộp?',answer:'5',why:'3+2=5.'},{prompt:'Để đạt ít nhất 21 hộp cần bao nhiêu phút chạy?',answer:'5',why:'4 phút được 20 chưa đủ, 5 phút được 25.'},{prompt:'Trước phút chạy cuối nghỉ một lần 2 phút. Tổng thời gian?',answer:'7',why:'5+2=7.'}],
 mistake:{wrong:'Tính số lần nghỉ bằng run//C, kể cả khi đã đạt mục tiêu.',why:'Nếu đạt ngay cuối chu kỳ, không nghỉ bảo trì sau đó.',input:'4 6 3 5 30',wrongOutput:'8\n30'},
 challenge:fix('1 1 1 1000000 100000000000000','50000049999999000000\n100000000000000','Thời gian rất lớn: mỗi phút chạy trừ phút cuối đều có nghỉ.'),
 tests:[fix('3 2 4 2 21','7\n25','Ví dụ gốc 1'),fix('4 6 3 5 30','3\n30','Ví dụ gốc 2'),fix('1 1 1 1 1','1\n2','N nhỏ nhất, chạy đủ phút'),fix('1 1 1 1 2','1\n2','Đạt ngay phút đầu'),fix('1 1 1 1 3','3\n4','Một lần nghỉ'),fix('1 1 3 2 6','3\n6','Đúng cuối đợt'),fix('1 1 3 2 7','6\n8','Thêm phút sau bảo trì'),fix('1 1 3 2 12','8\n12','Cuối đợt thứ hai'),fix('1000000 1000000 1000000 1000000 1','1\n2000000','Năng suất lớn nhất'),fix('1 1 1 1000000 100000000000000','50000049999999000000\n100000000000000','Thời gian cực đại'),fix('1000000 1000000 1000000 1000000 100000000000000','99000000\n100000000000000','N cực đại, đúng nhiều đợt')]
};
const shCode=`N = int(input())
def digit_sum(x):
    total = 0
    while x > 0:
        total = total+x%10
        x = x//10
    return total
answer = 0
checked = 0
for a in range(1, N//2+1):
    b = N-a
    sa = digit_sum(a)
    sb = digit_sum(b)
    checked = checked+1
    if sa == sb:
        answer = a
        break
print(answer)`;
const sum=x=>String(x).split('').reduce((s,v)=>s+Number(v),0);
function cards(N,a,b,sa,sb,checked,answer,stage){
 let s=bg('Hai thẻ có tổng chữ số cân nhau','Thử a từ nhỏ tới lớn; b=N−a. Dừng ở cặp hợp lệ đầu tiên.');
 for(const [i,v,p] of [[0,a,sa],[1,b,sb]]){const x=24+i*310;s+=rect(x,70,282,167,'#fff','#bed5df',12)+txt(x+12,90,i===0?'THẺ A':'THẺ B',12,'#52778b');
 if(v!==null){const digits=String(v).split(''),u=Math.min(50,240/digits.length),sx=x+(282-u*digits.length)/2;for(let j=0;j<digits.length;j++)s+=rect(sx+j*u+3,105,u-6,42,'#dcebf8','none',6)+txt(sx+(j+.5)*u,133,digits[j],22,'#236483','middle');s+=txt(x+141,171,digits.join(' + '),17,'#52778b','middle')+txt(x+141,208,p===null?'…':`Tổng = ${p}`,22,'#246e61','middle');}else s+=txt(x+141,160,'…',25,'#52778b','middle');}
 s+=txt(320,151,'+',24,'#52778b','middle');
 s+=rect(24,248,592,53,'#dceee6','none',10)+txt(36,266,`N = ${N} · Đã thử: ${checked===null?'…':checked}`,14,'#52778b')+txt(604,285,stage===2?answer>0?`a = ${answer}`:'Không có cặp (0)':stage===1?sa===sb?'Cân nhau':'Chưa cân':'Chưa xét',19,'#246e61','end');
 s+=txt(24,316,'Không so a với b; so tổng từng chữ số của hai thẻ.',11,'#52758b');return s;
}
const SH146={
 metric:{key:'checked',label:'Số cặp đã thử'},
 hook:'Duyệt a tăng dần đến N//2, tính tổng chữ số của a và b=N−a; cặp cân đầu tiên là đáp án.',
 concept:[{title:'Tổng chữ số',text:'Tổng chữ số của 21 là 2+1=3, không phải 21.'},{title:'Hai thẻ có tổng N',text:'Với mỗi a, b xác định duy nhất bằng N−a; a≤b để tránh thử trùng.'},{title:'Nhỏ nhất',text:'Thử a tăng dần từ 1, gặp cặp cân đầu tiên thì dừng. Nếu không có thì in 0.'}],
 strategy:[{title:'Hàm tổng chữ số',text:'Lấy chữ số cuối bằng x%10, cộng vào tổng, bỏ chữ số cuối bằng x//10 tới khi hết.',formula:'total+=x%10; x//=10'},{title:'Thử cặp theo thứ tự',text:'Duyệt a=1..N//2; tính b=N−a và hai tổng chữ số.',formula:'sa=digit_sum(a); sb=digit_sum(b)'},{title:'Dừng cặp đầu tiên',text:'Khi sa==sb thì lưu a và break. Nếu không tìm được, answer vẫn 0.',formula:'answer=0; if sa==sb: answer=a; break'}],
 python:shCode,
 parse(raw){const [N]=ints(raw,1);if(N<1n||N>3000n)throw Error('N phải từ 1 đến 3000.');return{N:Number(N)};},
 trace({N}){let a=null,b=null,sa=null,sb=null,checked=null,answer=null,frames=[];const add=(line,title,detail,stage)=>frames.push(frame(line,title,detail,{N,...(a===null?{}:{a,b,sa,sb}),...(checked===null?{}:{checked}),...(answer===null?{}:{answer})},cards(N,a,b,sa,sb,checked,answer,stage)));add(1,'Đọc tổng N','Chưa thử cặp.',0);answer=0;checked=0;add(9,'Khởi tạo','Chưa tìm được thẻ cân.',0);let prev=0;for(let i=1;i<=Math.floor(N/2);i++){a=i;b=N-i;sa=sum(a);sb=sum(b);checked++;const ok=sa===sb,show=N<=24||i<=3||i===Math.floor(N/2)||i%Math.ceil(N/24)===0||ok;if(show){add(14,'So tổng chữ số',`${i-prev>1?`Gộp ${i-prev} lượt từ mốc trước; `:''}thẻ ${a} có tổng ${sa}, thẻ ${b} có tổng ${sb}.`,1);prev=i;}if(ok){answer=a;add(16,'Tìm cặp nhỏ nhất',`Cặp ${a}, ${b} có hai tổng bằng nhau; dừng.`,2);break;}}add(18,'In đáp số',answer>0?`Thẻ a nhỏ nhất là ${answer}.`:'Không có cặp cân, in 0.',2);return{output:String(answer),frames};},
 quiz:[{prompt:'Ví dụ 1 N=2: a thử đầu tiên là bao nhiêu?',answer:'1',why:'Đề yêu cầu a dương nhỏ nhất.'},{prompt:'b bằng bao nhiêu khi a=1?',answer:'1',why:'2−1=1.'},{prompt:'Hai tổng chữ số bằng nhau không, và đáp số là gì?',answer:'1',why:'Cả hai tổng bằng 1, a nhỏ nhất bằng 1.'}],
 mistake:{wrong:'Chỉ kiểm a=b, không so tổng chữ số.',why:'Hai số khác nhau vẫn có thể có cùng tổng chữ số, như 1 và 10.',input:'11',wrongOutput:'0'},
 challenge:fix('3000','69','Tìm thẻ nhỏ nhất ở cận 3000.'),
 tests:[fix('2','1','Ví dụ gốc 1'),fix('4','2','Ví dụ gốc 2'),fix('1','0','Không có cặp dương'),fix('3','0','Không có tổng cân'),fix('10','5','Cặp 5+5'),fix('11','1','1+10 có cùng tổng chữ số'),fix('12','6','Cặp cân'),fix('13','2','2+11'),fix('99','9','9+90 có cùng tổng chữ số'),fix('100','50','Cặp nhỏ nhất'),fix('3000','69','Max N')]
};
const lessons={TT035,SH146};
if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
