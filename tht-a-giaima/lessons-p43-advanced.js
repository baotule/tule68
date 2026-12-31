(function(root){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const txt=(x,y,v,size=16,color='#234b63',anchor='start',weight=700)=>`<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${color}" font-weight="${weight}">${esc(v)}</text>`;
const rect=(x,y,w,h,fill,stroke='none',r=0)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" fill="${fill}" stroke="${stroke}" rx="${r}"/>`;
const bg=(title,sub)=>rect(0,0,640,320,'#edf5fa','none',20)+txt(24,30,title,20)+txt(24,51,sub,13,'#4c6a83');
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const fix=(input,output,why)=>({input,output,why});
const shCode=`N = int(input())
a = int(N**0.5)
while (a+1)*(a+1) <= N:
    a = a+1
while a*a > N:
    a = a-1
while N%a != 0:
    a = a-1
b = N//a
print(a, b)`;
function tileScene(N,a,b,stage){
 let s=bg('Xếp toàn bộ gạch thành hình chữ nhật','Hai cạnh a và b dương, a≤b; hiệu b−a càng nhỏ càng cân đối.');
 s+=rect(24,70,360,231,'#fff','#bed5df',12);
 if(a===null)s+=txt(36,157,`Có ${N} viên gạch.`,19);
 else {
 const q=Math.floor(N/a),rem=N%a,fit=stage===2,cols=fit?b:q;
 if(a<=10&&cols<=14){const u=Math.min(320/cols,180/a),x=24+(360-cols*u)/2,y=82+(180-a*u)/2;for(let i=0;i<a;i++)for(let j=0;j<cols;j++)s+=rect(x+j*u,y+i*u,u-1,u-1,fit?'#92cfb4':'#e9cc99','none',2);s+=txt(204,283,fit?'Lát khít tất cả gạch.':`Còn dư ${rem} viên ngoài hình chữ nhật.`,13,'#52778b','middle');}
 else{s+=rect(46,105,316,116,fit?'#dceee6':'#f3e2c2',fit?'#78bca4':'#d9a965',8)+txt(204,132,'HÌNH CHỮ NHẬT GỘP',12,'#52778b','middle')+txt(204,166,`${a} × ${cols}`,19,'#236483','middle')+txt(204,195,fit?`Đủ ${N} viên`:`Dư ${rem} viên`,16,'#52778b','middle');s+=txt(204,280,'Không vẽ ô giả; kích thước ghi đúng.',12,'#52778b','middle');}}
 s+=rect(398,70,218,70,'#dcebf8','none',10)+txt(410,88,'CẠNH A ĐANG THỬ',11,'#52778b')+txt(410,118,a===null?'…':a,22,'#236483');
 s+=rect(398,151,218,70,'#fff','#bed5df',10)+txt(410,169,'SỐ DƯ N % A',11,'#52778b')+txt(410,199,a===null?'…':N%a,22,'#236483');
 s+=rect(398,232,218,69,'#dceee6','none',10)+txt(410,250,'CẠNH B KHI KHỚP',11,'#52776c')+txt(410,279,b===null?'…':b,22,'#246e61');
 s+=txt(24,317,'Chọn a lớn nhất trong các ước không vượt căn bậc hai N.',11,'#52758b');return s;
}
const SH045={
 metric:{key:'a',label:'Cạnh a đang thử'},
 hook:'Bắt đầu gần cạnh của hình vuông nhất, giảm dần đến ước đầu tiên của N.',
 concept:[{title:'Lát vừa khít',text:'Số hàng a và cột b phải nguyên dương, tích bằng N.'},{title:'Cạnh nhỏ không vượt căn',text:'Nếu a≤b và a×b=N thì a×a≤N. Số lớn nhất có bình phương không vượt N là căn bậc hai nguyên.'},{title:'Càng gần nhau càng tốt',text:'Trong các ước a≤√N, a lớn hơn thì b=N/a nhỏ hơn, hiệu b−a nhỏ đi.'}],
 strategy:[{title:'Xác định cận trên',text:'Tính gần đúng căn bằng N**0.5 rồi điều chỉnh bằng bình phương số nguyên, bảo đảm a*a≤N<(a+1)*(a+1).',formula:'a=int(N**0.5)'},{title:'Tìm ước đầu tiên',text:'Giảm a từng đơn vị nếu N chia a còn dư. Luôn có ước 1.',formula:'while N%a!=0: a=a−1'},{title:'Tìm cạnh còn lại',text:'Khi a chia hết N, b=N//a; in a,b. Không cần thử các ước nhỏ hơn vì b−a sẽ tăng.',formula:'b=N//a'}],
 python:shCode,
 parse(raw){const t=raw.trim().split(/\s+/);if(t.length!==1||!/^\d+$/.test(t[0])||!Number.isSafeInteger(Number(t[0]))||Number(t[0])<2||Number(t[0])>1000000000000)throw Error('N phải từ 2 đến 10^12.');return {N:Number(t[0])};},
 trace({N}){let a=null,b=null,frames=[];const add=(line,title,detail,stage)=>frames.push(frame(line,title,detail,{N,...(a===null?{}:{a}),...(b===null?{}:{b})},tileScene(N,a,b,stage)));add(1,'Đọc số viên gạch','Chưa thử cạnh.',0);a=Math.floor(Math.sqrt(N));add(2,'Ước lượng căn bậc hai',`Bắt đầu thử cạnh ${a}.`,1);while((a+1)*(a+1)<=N){a++;add(4,'Chỉnh căn lên',`Cạnh a=${a}.`,1);}while(a*a>N){a--;add(6,'Chỉnh căn xuống',`Cạnh a=${a}.`,1);}let tries=0,last=0;const gap=Math.max(1,Math.ceil(a/12));while(N%a!==0){a--;tries++;if(tries<=3||tries%gap===0||N%a===0){add(8,'Thử cạnh nhỏ hơn',tries-last>1?`Gộp ${tries-last} lần giảm; hiện a=${a}, số dư ${N%a}.`:`Thử a=${a}, số dư ${N%a}.`,1);last=tries;}}b=Math.floor(N/a);add(9,'Tìm được cặp ước',`a×b = ${a}×${b} = ${N}, hiệu ${b-a}.`,2);add(10,'In hai cạnh',`${a} ${b}`,2);return {output:`${a} ${b}`,frames};},
 quiz:[{prompt:'Ví dụ 1 N=12: căn nguyên là mấy?',answer:'3',why:'3²=9≤12<16=4².'},{prompt:'12 chia 3 có dư không?',answer:'Không',why:'12=3×4.'},{prompt:'Hai cạnh gần nhất là gì?',answer:'3 4',why:'a=3 là ước lớn nhất không vượt căn nguyên; b=4.'}],
 mistake:{wrong:'Luôn chọn a=1,b=N.',why:'Tuy lát khít nhưng hiệu có thể lớn hơn nhiều so với một cặp ước gần nhau.',input:'12',wrongOutput:'1 12'},
 challenge:fix('999999999989','1 999999999989','Số nguyên tố gần 10^12, phải thử tối đa khoảng một triệu ứng viên.'),
 tests:[fix('12','3 4','Ví dụ gốc 1'),fix('25','5 5','Ví dụ gốc 2'),fix('2','1 2','N nhỏ nhất'),fix('3','1 3','Số nguyên tố nhỏ'),fix('4','2 2','Chính phương'),fix('6','2 3','Hai cạnh gần'),fix('15','3 5','Không chính phương'),fix('18','3 6','Giảm từ căn 4'),fix('1000000000000','1000000 1000000','Chính phương max'),fix('999999000000','999999 1000000','Hai cạnh sát nhau lớn'),fix('999999999989','1 999999999989','Nguyên tố gần max')]
};
const csCode=`s = input().strip().lstrip("0")
freq = [0]*10
processed = 0
for ch in s:
    d = int(ch)
    freq[d] = freq[d]+1
    processed = processed+1
for d in range(10):
    if freq[d] > 0:
        print(d, freq[d])`;
function digitsScene(s,freq,processed,outDigit){
 let z=bg('Bảng thống kê chữ số 0–9','Đọc lần lượt từng chữ số, tăng bộ đếm tương ứng. Chỉ in nhóm có số đếm dương.');
 z+=rect(24,70,592,66,'#fff','#bed5df',11)+txt(36,88,'SỐ NGUYÊN ĐẦU VÀO',11,'#52778b');
 const u=Math.min(41,568/s.length),x=36;
 for(let i=0;i<s.length;i++){const done=processed!==null&&i<processed;z+=rect(x+i*u,96,u-3,30,done?'#9bd8c5':'#e1ebf1','none',5)+txt(x+i*u+(u-3)/2,117,s[i],16,'#236483','middle');}
 z+=rect(24,147,592,154,'#fff','#bed5df',11)+txt(36,165,'BỘ ĐẾM THEO CHỮ SỐ',11,'#52778b');
 const max=Math.max(1,...(freq||[])),w=55;
 for(let i=0;i<10;i++){const xx=37+i*57,h=freq?89*freq[i]/max:0;z+=rect(xx+5,178,38,89,'#e4edf0','none',4)+rect(xx+5,267-h,38,h,outDigit===i?'#e6ae66':'#8ecfb8','none',4)+txt(xx+24,174,freq===null?'…':freq[i],13,'#52778b','middle')+txt(xx+24,286,i,14,'#236483','middle');}
 z+=txt(24,316,`Đã đọc: ${processed===null?'…':processed}/${s.length} chữ số.`,11,'#52758b');return z;
}
const CS051={
 metric:{key:'processed',label:'Số chữ số đã đọc'},
 hook:'Đọc số lớn như xâu chữ số; dùng mười ô đếm từ 0 đến 9 để không mất chính xác.',
 concept:[{title:'Số lớn vẫn là dãy chữ số',text:'Không cần tính toán với toàn bộ N. N=10^18 là 1 và 18 số 0, gồm 19 chữ số.'},{title:'Tần suất',text:'Mỗi lần gặp chữ số d, tăng bộ đếm freq[d] lên 1.'},{title:'Thứ tự tăng dần',text:'Khi đọc hết, duyệt d=0 đến 9, chỉ in các bộ đếm lớn hơn 0.'}],
 strategy:[{title:'Đọc xâu và khởi tạo',text:'Xử lý đúng chữ số của số nguyên, bỏ 0 đứng đầu nếu có cách viết thừa 0. Tạo 10 ô đếm bằng 0.',formula:'s=input().strip().lstrip("0"); freq=[0]*10'},{title:'Cộng dồn từng chữ số',text:'Đổi ký tự đơn thành số chỉ mục 0..9 và tăng đúng một ô đếm.',formula:'d=int(ch); freq[d]+=1'},{title:'In nhóm có mặt',text:'Duyệt d tăng từ 0 đến 9, in d và tần suất nếu lớn hơn 0.',formula:'if freq[d]>0: print(d,freq[d])'}],
 python:csCode,
 parse(raw){const t=raw.trim().split(/\s+/);if(t.length!==1||!/^\d+$/.test(t[0]))throw Error('Cần một số nguyên dương.');const s=t[0].replace(/^0+/,'');if(s.length<2||s.length>19||BigInt(s)>1000000000000000000n)throw Error('N từ 10 đến 10^18.');return {s};},
 trace({s}){let freq=null,processed=null,outDigit=null,frames=[],out=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{s,...(freq===null?{}:{freq:freq.slice()}),...(processed===null?{}:{processed}),...(outDigit===null?{}:{d:outDigit})},digitsScene(s,freq,processed,outDigit)));add(1,'Đọc số nguyên','Giữ chữ số chính xác dưới dạng xâu.');freq=Array(10).fill(0);processed=0;add(3,'Khởi tạo 10 ô đếm','Chưa đọc chữ số nào.');for(const ch of s){const d=Number(ch);freq[d]++;processed++;add(7,'Đọc chữ số '+ch,`Tăng ô đếm ${d} lên ${freq[d]}; đã đọc ${processed} chữ số.`);}for(let d=0;d<10;d++)if(freq[d]>0){outDigit=d;out.push(d+' '+freq[d]);add(10,'In chữ số '+d,`In ${d} ${freq[d]}.`);}return {output:out.join('\n'),frames};},
 quiz:[{prompt:'Ví dụ 1 số 2026 có bao nhiêu số 2?',answer:'2',why:'Chữ số đầu và thứ ba đều bằng 2.'},{prompt:'Có cần in chữ số 1 không?',answer:'Không',why:'Chữ số 1 không xuất hiện.'},{prompt:'Dòng đầu tiên in gì?',answer:'0 1',why:'0 là chữ số nhỏ nhất có mặt, xuất hiện 1 lần.'}],
 mistake:{wrong:'In theo thứ tự gặp chữ số đầu tiên, không sắp xếp.',why:'Đề yêu cầu tăng dần chữ số.',input:'2026',wrongOutput:'2 2\n0 1\n6 1'},
 challenge:fix('1000000000000000000','0 18\n1 1','N tối đa là 10^18, gồm 18 số 0 và 1 số 1.'),
 tests:[fix('2026','0 1\n2 2\n6 1','Ví dụ gốc 1'),fix('99115','1 2\n5 1\n9 2','Ví dụ gốc 2'),fix('10','0 1\n1 1','N tối thiểu'),fix('11','1 2','Một loại chữ số'),fix('1000','0 3\n1 1','Ba số 0'),fix('1234567890','0 1\n1 1\n2 1\n3 1\n4 1\n5 1\n6 1\n7 1\n8 1\n9 1','Đủ 10 chữ số'),fix('999999999999999999','9 18','18 chữ số 9'),fix('1000000000000000000','0 18\n1 1','19 chữ số ở max'),fix('999999999999999998','8 1\n9 17','Cận 10^18, khác một số'),fix('00010','0 1\n1 1','Số nguyên có 0 đầu thừa'),fix('10101010','0 4\n1 4','Đếm xen kẽ')]
};
const lessons={SH045,CS051};
if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
