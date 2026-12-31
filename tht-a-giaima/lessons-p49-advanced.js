/* GIẢI MÃ Bảng A · Trang 49 · DL095 / DT045. Motion UI 4+, SVG trạng thái thật. */
(function(root){
'use strict';
const C={ink:'#173a52',sub:'#476b7b',teal:'#137a69',blue:'#245d9b',gold:'#986719',violet:'#71529f',red:'#a64651',mint:'#d9f2e6',sky:'#e4eef8',sand:'#fff0cd',paper:'#ffffff',line:'#c2dce8'};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
const r=(x,y,w,h,fill=C.paper,stroke='none',rx=10)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/>`;
const t=(x,y,s,size=15,fill=C.ink,anchor='start',weight=700)=>`<text x="${x}" y="${y}" fill="${fill}" font-size="${size}" text-anchor="${anchor}" font-weight="${weight}">${esc(s)}</text>`;
const ln=(x1,y1,x2,y2,col=C.line,w=2,dash='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${dash?' stroke-dasharray="'+dash+'"':''}/>`;
const path=(d,col=C.teal,w=2.5)=>`<path d="${d}" class="cross-highlight" data-draw="true" pathLength="1" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const circle=(x,y,rr,fill,stroke='none')=>`<circle cx="${x}" cy="${y}" r="${rr}" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>`;
const shell=(head,sub,acc=C.teal)=>r(1,1,638,318,'#edf5fa','#bdd8e6',22)+r(23,17,7,35,acc,'none',4)+t(40,34,head,20,acc)+t(40,53,sub,12,C.sub);
const strip=(s,acc=C.teal)=>r(24,281,592,26,C.paper,C.line,8)+t(320,299,s,12,acc,'middle');
const chip=(x,y,w,label,value,col=C.blue)=>r(x,y,w,51,C.paper,C.line,10)+t(x+10,y+17,label,10.5,C.sub)+t(x+10,y+39,value,String(value).length>23?11:String(value).length>14?13:String(value).length>9?16:20,col,'start',800);
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars:{...vars},svg});
const test=(input,output,why)=>({input,output,why});
function read(raw,bounds){if(typeof raw!=='string')throw Error('Cần nhập văn bản.');let s=raw.replace(/\r\n/g,'\n').replace(/\r/g,'\n').replace(/\n$/,'');if(s.includes('\n'))throw Error('Cần đúng một dòng.');const a=s.trim().split(/[ \t]+/);if(a.length!==bounds.length||a.some(x=>!/^\d+$/.test(x)))throw Error('Sai số lượng hoặc định dạng số nguyên.');const nums=a.map(Number);nums.forEach((v,i)=>{if(!Number.isSafeInteger(v)||v<bounds[i][0]||v>bounds[i][1])throw Error('Số ngoài phạm vi đề bài.');});return nums}

function batteryScene(v){
 let a=shell('THÁP NĂNG LƯỢNG · CHỌN BA PIN','Chọn ba vị trí khác nhau, theo thứ tự từ trái sang.',C.teal);
 a+=chip(24,65,190,'SỐ VIÊN PIN N',v.N,C.blue)+r(225,65,190,51,C.paper,C.line,10)+t(235,82,'VỊ TRÍ ĐANG XÉT',10,C.sub)+r(426,65,190,51,C.paper,C.line,10)+t(436,82,'NĂNG LƯỢNG PIN',10,C.sub);
 if(v.t!==undefined)a+=t(235,104,v.t+1,18,C.gold);if(v.x!==undefined)a+=t(436,104,v.x,17,C.blue);
 a+=r(24,123,592,52,C.paper,C.line,10)+t(36,138,'DÃY PIN · TRÍCH ĐOẠN HIỆN TẠI',10,C.sub);
 if(v.sample!==undefined){const ar=v.sample,w=Math.min(84,Math.floor(568/ar.length)-4);ar.forEach(([i,x],j)=>{const xp=36+j*(w+4),col=i===v.t+1?C.gold:C.blue;a+=r(xp,143,w,26,i===v.t+1?C.sand:C.sky,col,5)+t(xp+w/2,153,'#'+i,8,col,'middle')+t(xp+w/2,165,x,String(x).length>7?9:12,C.ink,'middle');});}
 a+=r(24,183,592,91,C.paper,C.line,10)+t(36,199,'BA TRẠNG THÁI · CẬP NHẬT TỪ 3 → 2 → 1',10,C.sub);
 const labels=['1 PIN · m1','2 PIN · m2','3 PIN · m3'],cols=[C.blue,C.gold,C.teal];
 for(let i=0;i<3;i++){const x=36+i*190,key='m'+(i+1),col=cols[i];a+=r(x,207,178,54,i===0?C.sky:i===1?C.sand:C.mint,col,8)+t(x+10,223,labels[i],10,col);if(v[key]!==undefined)a+=t(x+10,246,key==='m3'&&v[key]===0?'Chưa có bộ ba':v[key],key==='m3'&&v[key]===0?11:17,col,'start',800);}
 if(v.t!==undefined)a+=path('M 585 204 Q 550 194 515 204 M 395 204 Q 360 194 325 204',C.teal,1.5);
 return a+strip(v.output!==undefined?'Điểm lớn nhất: '+v.output:v.t!==undefined?'Đang xét pin '+(v.t+1)+': không dùng hai lần cùng một pin.':'Khởi tạo trạng thái trước khi xét pin thứ ba.',C.teal);
}
const DL095={
 metric:{key:'best',label:'Điểm ba tầng lớn nhất'},hook:'Giữ ba điểm tốt nhất của các lựa chọn đã đi qua; mỗi pin mới chỉ được dùng ở một tầng.',
 concept:[{title:'Thứ tự là điều kiện',text:'Không sắp xếp lại dãy. Chỉ chọn i<j<k, hệ số 1,2,3 tương ứng đúng tầng.'},{title:'Trạng thái tốt nhất',text:'m1 là điểm lớn nhất của một pin đã xét, m2 là điểm tốt nhất khi chọn hai pin theo thứ tự, m3 là điểm tốt nhất khi chọn ba. Khi bắt đầu, m2 chỉ dùng hai pin đầu nhưng m1 phải lấy lớn nhất cả hai pin đầu. m3 chưa có bộ ba nên đặt 0 làm mốc (mọi pin dương).'}, {title:'Cập nhật từ tầng cao xuống',text:'Dùng m2 cũ để tạo m3 với pin mới; sau đó dùng m1 cũ tạo m2; cuối cùng mới cập nhật m1. Cách này không dùng một pin ở hai tầng. Khởi tạo m1 chỉ bằng pin đầu rồi bắt đầu từ pin thứ ba sẽ bỏ sót pin thứ hai khi nó lớn hơn pin đầu.'}],
 strategy:[{title:'Khởi tạo đúng',formula:'m2=A[0]+2*A[1]; m1=max(A[0],A[1]); m3=0',text:'Hai pin đầu đủ làm một hay hai tầng, chưa có ba tầng.'},{title:'Xét pin thứ ba trở đi',formula:'m3=max(m3,m2+3*x)',text:'Tạo bộ ba từ cặp tốt nhất trước vị trí mới.'},{title:'Cập nhật cặp rồi đơn',formula:'m2=max(m2,m1+2*x); m1=max(m1,x)',text:'Sau khi duyệt hết dãy, in m3. O(N), không liệt kê mọi bộ ba.'}],
 python:`N = int(input())
A = list(map(int,input().split()))
m1 = max(A[0],A[1])
m2 = A[0]+2*A[1]
m3 = 0
for t in range(2,N):
    x = A[t]
    m3 = max(m3,m2+3*x)
    m2 = max(m2,m1+2*x)
    m1 = max(m1,x)
print(m3)`,
 parse(raw){if(typeof raw!=='string')throw Error('Cần văn bản.');const s=raw.replace(/\r\n/g,'\n').replace(/\r/g,'\n').replace(/\n$/,'').split('\n');if(s.length!==2)throw Error('Cần đúng hai dòng.');const N=read(s[0],[[3,1e5]])[0];const a=s[1].trim().split(/[ \t]+/);if(a.length!==N||a.some(x=>!/^\d+$/.test(x)))throw Error('Dãy không đúng N số nguyên.');const A=a.map(Number);if(A.some(x=>!Number.isSafeInteger(x)||x<1||x>1e9))throw Error('Năng lượng ngoài phạm vi.');return[N,A];},
 trace([N,A]){const v={N},frames=[],add=(line,title,detail)=>frames.push(frame(line,title,detail,v,batteryScene(v))),sample=t=>{let lo=Math.max(0,Math.min(N-6,t-2));return A.slice(lo,lo+6).map((x,i)=>[lo+i+1,x]);};add(1,'Đọc số pin',`N=${N}.`);v.sample=sample(0);add(2,'Đọc dãy pin',`Đã đọc đúng ${N} viên.`);v.m1=Math.max(A[0],A[1]);add(3,'Điểm một pin tốt nhất',`m1=max(${A[0]},${A[1]})=${v.m1}.`);v.m2=A[0]+2*A[1];add(4,'Cặp đầu tiên',`m2=${v.m2}.`);v.m3=0;add(5,'Chưa có bộ ba','Dùng mốc 0 vì mọi điểm hợp lệ đều dương.');const step=Math.max(1,Math.ceil((N-2)/12));let last=1;
 for(let t=2;t<N;t++){const x=A[t],show=(t===N-1||(t-2)%step===0);if(show){v.t=t;delete v.x;v.sample=sample(t);add(6,'Đến vị trí '+(t+1),t-last>1?`Đã xử lý gộp ${t-last-1} vị trí xen giữa; các điểm hiện tại tính đầy đủ.`:'Xét pin mới.');v.x=x;add(7,'Đọc năng lượng',`x=${x}.`);}const old1=v.m1,old2=v.m2;v.m3=Math.max(v.m3,old2+3*x);v.best=v.m3;if(show)add(8,'Cập nhật ba tầng',`m3=max(điểm cũ,${old2}+3×${x})=${v.m3}.`);v.m2=Math.max(v.m2,old1+2*x);if(show)add(9,'Cập nhật hai tầng',`m2=max(điểm cũ,${old1}+2×${x})=${v.m2}.`);v.m1=Math.max(v.m1,x);if(show){add(10,'Cập nhật một tầng',`m1=max(${old1},${x})=${v.m1}.`);last=t;}}
 v.output=String(v.m3);add(11,'In điểm lớn nhất',v.output);return{output:v.output,frames};},
 quiz:[{prompt:'Có được dùng một pin ở cả tầng giữa và tầng đỉnh không?',answer:'Không',why:'Ba vị trí phải khác nhau và tăng dần.'},{prompt:'Vì sao m1 lúc đầu là max(A[0],A[1])?',answer:'Cả hai pin đầu đều có thể làm đáy',why:'Khi xét pin thứ ba, mọi vị trí trước nó phải được tính.'},{prompt:'Nếu cập nhật m1 trước m2, điều gì có thể xảy ra?',answer:'Pin mới bị dùng hai lần',why:'m2 lấy m1 cùng vị trí hiện tại.'}],
 mistake:{wrong:'m1 = A[0] rồi bắt đầu xét từ pin thứ ba',why:'Bỏ khả năng chọn pin thứ hai làm đáy của bộ ba sau đó; [1,10,100,200] phải đạt 10+200+600=810.',input:'4\n1 10 100 200',wrongOutput:'801'},
 challenge:test('5\n3 100 2 90 5','473','Tầng đáy chọn pin 3, giữa 100, đỉnh 90; kiểm thứ tự và mọi bộ ba.'),
 tests:[test('5\n4 2 8 3 5','35','Ví dụ gốc.'),test('4\n10 9 8 7','52','Ví dụ gốc.'),test('3\n1 2 3','14','Dãy ngắn nhất.'),test('4\n1 10 100 200','810','Phản ví dụ khởi tạo m1 sai.'),test('4\n100 1 2 3','113','Giữ đáy tốt nhất.'),test('4\n1 1 1 1','6','Tất cả bằng nhau.'),test('3\n1000000000 1000000000 1000000000','6000000000','Giá trị pin lớn nhất.'),test('4\n1 100 1 100','501','Không dùng cùng pin hai lần.'),test('5\n9 1 8 1 7','46','Chọn vị trí không liền nhau.'),test('5\n1 5 2 10 3','41','Giữ đúng thứ tự.')]
};
function parityScene(v){
 let a=shell('RƯƠNG KHO BÁU · BA VÒNG SỐ','Tích chẵn khi ít nhất một vòng chọn số chẵn.',C.violet);
 const Ns=[v.N,v.M,v.P],keys=['leN','leM','leP'],labs=['VÒNG 1 · N','VÒNG 2 · M','VÒNG 3 · P'];
 for(let i=0;i<3;i++){let x=24+i*201,col=[C.blue,C.teal,C.gold][i];a+=r(x,65,190,112,C.paper,C.line,11)+t(x+10,81,labs[i],10,col)+t(x+10,102,Ns[i],16,C.ink);let l=v[keys[i]];if(l!==undefined){const even=Ns[i]-l;let w=166*l/Ns[i];a+=r(x+12,112,w,11,C.sand,'none',3)+r(x+12+w,112,166-w,11,C.mint,'none',3)+t(x+10,141,'Lẻ: '+l,10,C.gold)+t(x+10,159,'Chẵn: '+even,10,C.teal);}}
 a+=r(24,184,592,90,C.paper,C.line,10)+t(36,200,'TẤT CẢ − TOÀN LẺ = TÍCH CHẴN',10,C.sub);
 for(const [i,key,label,col] of [[0,'tong','Tổng bộ ba',C.blue],[1,'le','Bộ ba toàn lẻ',C.gold],[2,'chan','Tích chẵn',C.teal]]){let y=218+i*22;a+=t(36,y,label,11,C.sub);if(v[key]!==undefined)a+=t(600,y,v[key],String(v[key]).length>20?12:15,col,'end');}
 return a+strip(v.output!==undefined?'Phần dư chia 1000000007: '+v.output:v.chan!==undefined?'Chỉ lấy phần dư ở bước cuối.':'Không liệt kê mọi mật mã; đếm theo chẵn/lẻ.',C.violet);
}
const DT045={
 metric:{key:'kq',label:'Phần dư số bộ ba tích chẵn'},hook:'Thay vì đếm bảy kiểu tích chẵn, loại đúng một kiểu tích lẻ: cả ba số đều lẻ.',
 concept:[{title:'Ba vòng độc lập',text:'Mỗi vòng có N, M, P lựa chọn, nên số bộ ba có thứ tự là N×M×P.'},{title:'Tích lẻ và phần bù',text:'Tích chỉ lẻ khi cả ba thừa số đều lẻ. Từ 1 đến X có (X+1)//2 số lẻ. Nhân ba lượng đó rồi trừ khỏi tổng.'},{title:'Chia lấy dư',text:'Tổng có thể lớn đến 10^27. Python dùng số nguyên chính xác; kết quả cuối chỉ là phần dư khi chia 1000000007.'}],
 strategy:[{title:'Đếm tổng',formula:'tong=N*M*P',text:'Ba lựa chọn độc lập.'},{title:'Đếm toàn lẻ',formula:'le=((N+1)//2)*((M+1)//2)*((P+1)//2)',text:'Mỗi vòng đều chọn số lẻ.'},{title:'Lấy hiệu và chia dư',formula:'kq=(tong-le)%1000000007',text:'In phần dư, không in thương hoặc số bộ ba chưa lấy dư.'}],
 python:`N,M,P = map(int,input().split())
mod = 1000000007
tong = N*M*P
leN = (N+1)//2
leM = (M+1)//2
leP = (P+1)//2
le = leN*leM*leP
chan = tong-le
kq = chan%mod
print(kq)`,
 parse(raw){return read(raw,[[1,1e9],[1,1e9],[1,1e9]]);},
 trace([N,M,P]){const v={N,M,P},frames=[],add=(line,title,detail)=>frames.push(frame(line,title,detail,v,parityScene(v)));add(1,'Đọc ba vòng số',`N=${N}, M=${M}, P=${P}.`);v.mod=1000000007;add(2,'Đặt số chia dư','mod=1000000007.');const tong=BigInt(N)*BigInt(M)*BigInt(P);v.tong=String(tong);add(3,'Đếm toàn bộ mật mã',v.tong);v.leN=Math.floor((N+1)/2);add(4,'Số lẻ vòng 1',String(v.leN));v.leM=Math.floor((M+1)/2);add(5,'Số lẻ vòng 2',String(v.leM));v.leP=Math.floor((P+1)/2);add(6,'Số lẻ vòng 3',String(v.leP));const le=BigInt(v.leN)*BigInt(v.leM)*BigInt(v.leP);v.le=String(le);add(7,'Đếm bộ toàn lẻ',v.le);const chan=tong-le;v.chan=String(chan);add(8,'Loại bỏ tích lẻ',v.chan);v.kq=Number(chan%1000000007n);add(9,'Tính phần dư',String(v.kq));v.output=String(v.kq);add(10,'In phần dư',v.output);return{output:v.output,frames};},
 quiz:[{prompt:'Tích 3×4×5 là chẵn hay lẻ?',answer:'Chẵn',why:'Có ít nhất một thừa số chẵn.'},{prompt:'Từ 1 đến 9 có mấy số lẻ?',answer:'5',why:'(9+1)//2=5.'},{prompt:'Tại sao trừ bộ ba toàn lẻ?',answer:'Đó là những bộ duy nhất không đạt',why:'Mọi bộ còn lại có ít nhất một số chẵn.'}],
 mistake:{wrong:'kq = (N//2)*(M//2)*(P//2)',why:'Chỉ đếm cả ba chẵn, bỏ các bộ có một hoặc hai số chẵn.',input:'2 2 2',wrongOutput:'1'},
 challenge:test('999999999 1000000000 1000000000',String((999999999n*1000000000n*1000000000n-500000000n**3n)%1000000007n),'Tích gần 10^27, kết quả chia dư phải chính xác.'),
 tests:[test('2 2 2','7','Ví dụ gốc.'),test('3 4 5','48','Ví dụ gốc.'),test('1 1 1','0','Toàn số lẻ.'),test('1 1 2','1','Chỉ vòng 3 có số chẵn.'),test('2 1 2','3','Hai vòng có lựa chọn chẵn.'),test('3 3 3','19','Ba vòng độ dài lẻ.'),test('4 4 4','56','Ba vòng độ dài chẵn.'),test('1 1 1000000000','500000000','Một vòng lớn.'),test('1000000000 1000000000 1000000000',String((1000000000n**3n-500000000n**3n)%1000000007n),'Giới hạn tối đa.'),test('999999999 999999999 999999999',String((999999999n**3n-500000000n**3n)%1000000007n),'Ba vòng lẻ gần tối đa.')]
};
const lessons={DL095,DT045};if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);})(globalThis);
