/* GIẢI MÃ Bảng A · Trang 47 · MP004 / LH102. Motion UI 4+, SVG trạng thái thật. */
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

const a2=[3,6,9,12],a3=[1,2,4,7,8,11,13,14];
function lineScene(v){
 let a=shell('SÂN ĐỒNG DIỄN · BA NHÓM','Đọc từ trái sang: nhóm 1 tăng, nhóm 2 giảm, nhóm 3 tăng.',C.teal);
 a+=chip(24,65,190,'SỐ HỌC SINH N',v.N,C.blue)+chip(225,65,190,'VỊ TRÍ K',v.K,C.gold)+r(426,65,190,51,C.paper,C.line,10)+t(436,82,'SỐ BÁO DANH',10,C.sub);
 if(v.kq!==undefined)a+=t(436,104,v.kq,String(v.kq).length>9?15:20,C.teal);
 const gs=[v.g1,v.g2,v.g3],names=['1 · BỘI 5 ↑','2 · BỘI 3 KHÔNG BỘI 5 ↓','3 · CÒN LẠI ↑'],colors=[C.blue,C.violet,C.teal];
 for(let i=0;i<3;i++){let y=122+i*36,col=colors[i],sel=v.nhom===i+1;a+=r(24,y,592,32,sel?C.sand:C.paper,sel?col:C.line,7)+t(36,y+20,names[i],11,col);if(gs[i]!==undefined)a+=t(600,y+20,gs[i]+' bạn',11,col,'end');}
 a+=r(24,233,592,41,C.paper,C.line,7);
 if(v.nhom===1)a+=t(36,249,'Nhóm 1: hạng '+v.K+' × 5',12,C.blue);
 else if(v.nhom>1){const arr=v.nhom===2?a2:a3;a+=t(36,246,'MẪU MỘT KHỐI 15',9.5,C.sub);arr.forEach((z,i)=>{let x=36+i*38,active=v.du===i;a+=r(x,251,34,18,active?C.sand:C.sky,active?C.gold:C.line,4)+t(x+17,264,z,10,C.ink,'middle')});if(v.m!==undefined)a+=t(600,247,'Hạng tăng dần: '+v.m,10.5,C.teal,'end');if(v.q!==undefined)a+=t(600,264,'Khối đủ: '+v.q,10.5,C.teal,'end');}
 else a+=t(36,257,'Chờ xác định nhóm chứa vị trí K.',12,C.sub);
 return a+strip(v.output!==undefined?'Số báo danh tại vị trí '+v.K+': '+v.output:v.nhom!==undefined?'Đang xác định số báo danh trong nhóm '+v.nhom:v.g3!==undefined?'Ba nhóm có tổng đúng N bạn.':'Không cần dựng hàng dài tới 10¹² bạn.',C.teal);
}
const MP004={
 metric:{key:'kq',label:'Số báo danh tại vị trí K'},hook:'Ba nhóm tạo thành ba đoạn; xác định đúng đoạn rồi giải mã hạng bằng chu kỳ 15.',
 concept:[{title:'Nhóm không chồng nhau',text:'Ưu tiên mọi bội 5 vào nhóm 1. Nhóm 2 có bội 3 trừ bội 15; nhóm 3 là tất cả còn lại. Số lượng lần lượt N//5, N//3−N//15 và N−g1−g2.'},{title:'Mẫu 15 vị trí',text:'Trong mỗi khối 15 số, nhóm 2 có dư 3,6,9,12; nhóm 3 có dư 1,2,4,7,8,11,13,14. Sau mỗi khối quy luật lặp lại.'},{title:'Đổi chiều nhóm 2',text:'Hạng t trong nhóm giảm dần tương đương hạng g2−t+1 trong dãy tăng dần. Dùng m−1 khi chia thành khối vì hạng bắt đầu từ 1.'}],
 strategy:[{title:'Đếm đoạn',formula:'g1=N//5; g2=N//3-N//15',text:'So K với g1 và g1+g2.'},{title:'Nhóm 1 hoặc nhóm 2',formula:'K*5 hoặc m=g2-(K-g1)+1',text:'Nhóm 2 quy về tăng dần, rồi tìm theo 4 số mỗi khối.'},{title:'Nhóm 3',formula:'m=K-g1-g2; q=(m-1)//8',text:'Chọn số dư thứ (m−1)%8, cộng 15q. Chỉ in đáp án.'}],
 python:`N,K = map(int,input().split())
g1 = N//5
g2 = N//3-N//15
g3 = N-g1-g2
if K <= g1:
    kq = K*5
elif K <= g1+g2:
    m = g2-(K-g1)+1
    q = (m-1)//4
    du = (m-1)%4
    kq = 15*q+[3,6,9,12][du]
else:
    m = K-g1-g2
    q = (m-1)//8
    du = (m-1)%8
    kq = 15*q+[1,2,4,7,8,11,13,14][du]
print(kq)`,
 parse(raw){const a=read(raw,[[1,1e12],[1,1e12]]);if(a[1]>a[0])throw Error('K không được lớn hơn N.');return a;},
 trace([N,K]){const v={N,K},frames=[],add=(line,title,detail)=>frames.push(frame(line,title,detail,v,lineScene(v)));add(1,'Đọc N và K',`N=${N}, K=${K}.`);v.g1=Math.floor(N/5);add(2,'Đếm nhóm bội 5',`g1=${v.g1}.`);v.g2=Math.floor(N/3)-Math.floor(N/15);add(3,'Đếm bội 3 trừ bội 15',`g2=${v.g2}.`);v.g3=N-v.g1-v.g2;add(4,'Đếm số còn lại',`g3=${v.g3}.`);add(5,'Kiểm tra nhóm 1',K<=v.g1?'K nằm trong đoạn đầu.':'K nằm sau nhóm 1.');if(K<=v.g1){v.nhom=1;v.kq=K*5;add(6,'Số báo danh bội 5',`${K}×5=${v.kq}.`);}else {add(7,'Kiểm tra nhóm 2',K<=v.g1+v.g2?'K nằm trong đoạn giảm dần.':'K nằm sau hai nhóm đầu.');let s,arr,ln0;if(K<=v.g1+v.g2){v.nhom=2;v.m=v.g2-(K-v.g1)+1;s=4;arr=a2;ln0=8;}else{v.nhom=3;add(12,'Chọn nhóm còn lại','Tìm hạng tăng dần.');v.m=K-v.g1-v.g2;s=8;arr=a3;ln0=13;}add(ln0,'Hạng tăng dần',`m=${v.m}.`);v.q=Math.floor((v.m-1)/s);add(ln0+1,'Số khối 15 đã qua',`q=${v.q}.`);v.du=(v.m-1)%s;add(ln0+2,'Chỉ số trong mẫu',`du=${v.du} (đếm từ 0).`);v.kq=15*v.q+arr[v.du];add(ln0+3,'Đọc số báo danh',`15×${v.q}+${arr[v.du]}=${v.kq}.`);}v.output=String(v.kq);add(17,'In đáp án',v.output);return{output:v.output,frames};},
 quiz:[{prompt:'Số 30 vào nhóm nào?',answer:'Nhóm 1',why:'Chia hết cho 5 nên không được đếm vào nhóm 2.'},{prompt:'Vì sao dùng m−1 khi chia khối?',answer:'Hạng bắt đầu từ 1',why:'Hạng đầu thuộc khối số 0, chỉ số 0.'},{prompt:'Nhóm 2 có 9 bạn, bạn thứ 2 giảm dần là hạng mấy tăng dần?',answer:'8',why:'9−2+1=8.'}],
 mistake:{wrong:'m = K-g1',why:'Quên nhóm 2 giảm dần, lại đọc từ đầu dãy tăng dần.',input:'10 3',wrongOutput:'3'},
 challenge:test('16 7','3','Nhóm 2 có bốn bội 3 giảm dần; vị trí 7 là cuối nhóm.'),
 tests:[test('10 4','6','Ví dụ gốc.'),test('10 8','4','Ví dụ gốc.'),test('1 1','1','Không có nhóm 1,2.'),test('3 1','3','Không có nhóm 1.'),test('5 1','5','Nhóm 1.'),test('10 3','9','Đầu nhóm 2.'),test('15 7','3','Cuối nhóm 2.'),test('15 8','1','Đầu nhóm 3.'),test('1000000000000 200000000000','1000000000000','Cuối nhóm 1, N tối đa.'),test('1000000000000 1000000000000','999999999998','Cuối nhóm 3.')]
};
function tileScene(v){
 let a=shell('QUẢNG TRƯỜNG · LƯỚI GẠCH','Mỗi ô mép cần một viên mới; không dùng lại phần cắt thừa.',C.gold);
 a+=chip(24,65,190,'DÀI M (m)',v.M,C.blue)+chip(225,65,190,'RỘNG N (m)',v.N,C.blue)+chip(426,65,190,'CẠNH A (m)',v.A,C.gold);
 a+=r(24,123,348,151,C.paper,C.line,12)+r(382,123,234,151,C.paper,C.line,12)+t(36,141,'SƠ ĐỒ Ô LƯỚI',10,C.sub)+t(394,141,'SỐ VIÊN CHÍNH XÁC',10,C.sub);
 if(v.rn!==undefined){const rm=v.rm,rn=v.rn,cm=v.M%v.A!==0,cn=v.N%v.A!==0,nx=Math.min(rm,6),ny=Math.min(rn,4),xCount=nx+Number(cm),yCount=ny+Number(cn),size=Math.min(43,Math.floor(284/Math.max(xCount,1)),Math.floor(92/Math.max(yCount,1))),x0=36,y0=151;
 for(let y=0;y<yCount;y++)for(let x=0;x<xCount;x++){const cut=x===nx&&cm||y===ny&&cn,w=x===nx&&cm?Math.max(3,size*(v.M%v.A/v.A)):size,h=y===ny&&cn?Math.max(3,size*(v.N%v.A/v.A)):size;a+=r(x0+x*size,y0+y*size,Math.max(1,w-1),Math.max(1,h-1),cut?C.sand:C.mint,cut?C.gold:C.teal,2);}
 a+=t(36,257,(rm>6||rn>4?'Sơ đồ gộp · ':'')+rm+' hàng × '+rn+' cột nguyên',9.5,C.sub);
 }else a+=t(36,201,'Chờ tính hai chiều nguyên.',12,C.sub);
 const labs=['Nguyên vẹn','Tổng viên','Phải cắt'],vals=[v.nguyen,v.tong,v.cat];for(let i=0;i<3;i++){let y=158+i*38;a+=t(394,y,labs[i],10,C.sub);if(vals[i]!==undefined)a+=t(394,y+19,vals[i],String(vals[i]).length>15?12:16,i===2?C.gold:C.teal);}
 return a+strip(v.cat!==undefined?'Tổng = nguyên vẹn + phải cắt':v.tm!==undefined&&v.tn!==undefined?'Toàn bộ lưới: '+v.tm+' × '+v.tn:v.rn!==undefined?'Xanh: viên nguyên · vàng: viên cắt ở mép':'Đếm từng chiều bằng phép chia.',C.gold);
}
const LH102={
 metric:{key:'tm',label:'Số hàng gạch cần chuẩn bị'},hook:'Hình chữ nhật có lưới viên nguyên và các dải mép; đếm theo từng chiều thay vì lát từng viên.',
 concept:[{title:'Viên nguyên',text:'Theo chiều M đặt được M//A viên nguyên, chiều N đặt được N//A viên nguyên. Nhân hai số để đếm các viên không cắt.'},{title:'Làm tròn lên',text:'Nếu còn phần dư ở một chiều, cần thêm một hàng hoặc cột. Công thức (M+A−1)//A cho số hàng đầy đủ kể cả mép.'},{title:'Không tái sử dụng mảnh thừa',text:'Mỗi ô mép cần một viên riêng. Số cắt bằng tổng số ô lưới trừ số nguyên; ô góc chỉ được tính một lần.'}],
 strategy:[{title:'Tính viên nguyên',formula:'rm=M//A; rn=N//A; nguyen=rm*rn',text:'Đếm hình chữ nhật bên trong.'},{title:'Tính toàn bộ lưới',formula:'tm=(M+A-1)//A; tn=(N+A-1)//A',text:'Nhân hai chiều đã làm tròn lên.'},{title:'Đếm viên cắt',formula:'cat=tong-nguyen',text:'In tổng, nguyên, cắt theo đúng thứ tự.'}],
 python:`M,N,A = map(int,input().split())
rm = M//A
rn = N//A
nguyen = rm*rn
tm = (M+A-1)//A
tn = (N+A-1)//A
tong = tm*tn
cat = tong-nguyen
print(tong,nguyen,cat)`,
 parse(raw){return read(raw,[[1,1e9],[1,1e9],[1,1e9]]);},
 trace([M,N,A]){const v={M,N,A},frames=[],add=(line,title,detail)=>frames.push(frame(line,title,detail,v,tileScene(v)));add(1,'Đọc kích thước',`M=${M}, N=${N}, A=${A}.`);v.rm=Math.floor(M/A);add(2,'Hàng nguyên',`rm=${v.rm}.`);v.rn=Math.floor(N/A);add(3,'Cột nguyên',`rn=${v.rn}.`);const ng=BigInt(v.rm)*BigInt(v.rn);v.nguyen=String(ng);add(4,'Nhân số viên nguyên',v.nguyen);v.tm=Math.floor((M+A-1)/A);add(5,'Hàng kể cả mép',`tm=${v.tm}.`);v.tn=Math.floor((N+A-1)/A);add(6,'Cột kể cả mép',`tn=${v.tn}.`);const tong=BigInt(v.tm)*BigInt(v.tn);v.tong=String(tong);add(7,'Nhân số viên cả lưới',v.tong);v.cat=String(tong-ng);add(8,'Trừ số nguyên',v.cat);v.output=v.tong+' '+v.nguyen+' '+v.cat;add(9,'In ba số chính xác',v.output);return{output:v.output,frames};},
 quiz:[{prompt:'Hai chiều cùng chia hết A thì số viên phải cắt?',answer:'0',why:'Toàn bộ lưới đều nguyên.'},{prompt:'Sân nhỏ hơn một viên theo cả hai chiều cần mấy viên?',answer:'1 viên cắt',why:'Chỉ một ô lưới giao với sân.'},{prompt:'Có tính ô góc mép hai lần không?',answer:'Không',why:'Tổng lưới trừ viên nguyên đếm mỗi ô đúng một lần.'}],
 mistake:{wrong:'tong = (M//A)*(N//A)',why:'Bỏ qua dải mép còn thừa.',input:'7 5 3',wrongOutput:'2 2 0'},
 challenge:test('999999999 1000000000 2','250000000000000000 249999999500000000 500000000','Một chiều lẻ, tích vượt giới hạn số nguyên an toàn JS.'),
 tests:[test('10 7 3','12 6 6','Ví dụ gốc.'),test('12 8 4','6 6 0','Ví dụ gốc.'),test('1 1 1','1 1 0','Một viên nguyên.'),test('1 1 2','1 0 1','Một viên phải cắt.'),test('5 6 3','4 2 2','Một dải mép.'),test('7 5 3','6 2 4','Hai mép và góc.'),test('2 8 4','2 0 2','Không có viên nguyên.'),test('1000000000 1000000000 1','1000000000000000000 1000000000000000000 0','Tích 10^18 chính xác.'),test('1000000000 1 1000000000','1 0 1','Cạnh rất lớn.'),test('999999999 999999999 2','250000000000000000 249999999000000001 999999999','Hai mép cực lớn.')]
};
const lessons={MP004,LH102};if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);})(globalThis);
