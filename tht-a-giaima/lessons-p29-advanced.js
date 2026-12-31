/* GIẢI MÃ Bảng A · Trang 29 · DS010 / CK004; Motion UI 4+ · SVG trạng thái thật */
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

function readTwo(raw,lo1,hi1,lo2,hi2){if(typeof raw!=='string')throw Error('Cần nhập văn bản.');const l=raw.replace(/\r\n/g,'\n').replace(/\r/g,'\n').replace(/\n$/,'').split('\n');if(l.length!==2)throw Error('Cần đúng hai dòng.');return [read(l[0],[[lo1,hi1]])[0],read(l[1],[[lo2,hi2]])[0]];}
function gardenScene(v){
 let a=shell('VƯỜN HƯỚNG DƯƠNG · GIỮ CHẬU KHÔNG CHIA HẾT 3','Tổng của cả luống trừ tổng những chậu số là bội của 3.',C.gold);
 const L=BigInt(v.L),R=BigInt(v.R),n=R-L+1n,filter=v.b!==undefined;
 a+=chip(24,65,190,'CHẬU ĐẦU L',v.L,C.blue)+chip(225,65,190,'CHẬU CUỐI R',v.R,C.gold)+r(426,65,190,51,C.paper,C.line,10)+t(436,82,'SỐ CHẬU GIỮ',10.5,C.sub);
 if(v.count!==undefined)a+=t(436,104,v.count,String(v.count).length>9?16:20,C.teal);
 a+=r(24,123,592,94,C.paper,C.line,12)+t(39,141,'LUỐNG HOA · MẪU CHẬU TỪ ĐẦU ĐẾN CUỐI',11,C.sub);
 const list=n<=6n?Array.from({length:Number(n)},(_,i)=>L+BigInt(i)):[L,L+1n,L+2n,null,R-1n,R];
 list.forEach((val,i)=>{const x=39+i*94,y=150;if(val===null){a+=r(x,y,87,50,'#f2f6fa',C.line,6)+t(x+43.5,y+20,'…',20,C.sub,'middle')+t(x+43.5,y+40,'gộp',10,C.sub,'middle');return;}
 const drop=filter&&val%3n===0n,col=drop?C.red:filter?C.teal:C.blue,fill=drop?'#f4dce2':filter?C.mint:C.sky,s=String(val);
 a+=r(x,y,87,50,fill,col,6)+circle(x+43.5,y+9,4,C.gold)+t(x+43.5,y+27,s,s.length>8?10:14,col,'middle')+t(x+43.5,y+42,filter?(drop?'Bỏ':'Giữ'):'Chậu',10,C.sub,'middle');
 if(drop)a+=path(`M ${x+10} ${y+19} L ${x+77} ${y+30}`,C.red,1.7);
 });
 a+=r(24,224,592,50,C.paper,C.line,10)+t(39,241,'TỔNG MỌI CHẬU',10,C.sub)+t(39,261,v.tat_ca??'…',String(v.tat_ca??'').length>15?13:17,C.blue)+t(321,241,'TỔNG CHẬU BỘI 3',10,C.sub)+t(321,261,v.boi3??'…',String(v.boi3??'').length>15?13:17,C.red);
 return a+strip(v.tong!==undefined?'Hiệu chính xác: '+v.tong:filter?`Có ${BigInt(v.b)-BigInt(v.a)} chậu bội 3 cần bỏ. ${n>6n?'Gộp chậu giữa.':''}`:'Mỗi số chậu chỉ xuất hiện một lần trong đoạn.',C.gold);
}
const DS010={
 metric:{key:'count',label:'Số chậu cần tưới'},hook:'Cộng cả đoạn rồi trừ các bội 3; tính trực tiếp dù đoạn có tới một tỷ số.',
 concept:[{title:'Tổng cả đoạn',text:'Đoạn L…R có R−L+1 số. Ghép số đầu và cuối, tổng bằng (L+R)×(R−L+1)//2.'},{title:'Các bội 3 trong đoạn',text:'Bội 3 lớn nhất không vượt R có chỉ số b=R//3. Bội 3 cuối trước L có chỉ số a=(L−1)//3. Bội cần bỏ có chỉ số a+1 đến b.'},{title:'Lấy hiệu hai tổng',text:'Bội 3 có tổng 3×(a+1+b)×(b−a)//2. Trừ tổng đó khỏi tổng cả đoạn; số chậu giữ là số chậu toàn đoạn trừ b−a.'}],
 strategy:[{title:'Cộng đoạn',formula:'tat_ca=(L+R)*(R-L+1)//2',text:'Đọc L, R trên hai dòng. Tính tổng đầy đủ.'},{title:'Đếm và cộng bội 3',formula:'a=(L-1)//3; b=R//3',text:'Từ a+1 tới b có b−a bội, cộng theo cấp số cộng rồi nhân 3.'},{title:'In hiệu',formula:'tong=tat_ca-boi3',text:'Không sinh danh sách lớn; in số nguyên chính xác.'}],
 python:`L = int(input())
R = int(input())
tat_ca = (L+R)*(R-L+1)//2
a = (L-1)//3
b = R//3
boi3 = 3*(a+1+b)*(b-a)//2
count = R-L+1-(b-a)
tong = tat_ca-boi3
print(tong)`,
 parse(raw){const [L,R]=readTwo(raw,1,1e9,1,1e9);if(L>R)throw Error('L không được lớn hơn R.');return [L,R];},
 trace([L,R]){const l=BigInt(L),r0=BigInt(R),v={L:String(l),R:String(r0)},frames=[],add=(line,title,detail)=>frames.push(frame(line,title,detail,v,gardenScene(v)));add(2,'Đọc luống hoa',`Chậu ${l}…${r0}, cả hai đầu đều tính.`);
 const all=(l+r0)*(r0-l+1n)/2n;v.tat_ca=String(all);add(3,'Cộng cả đoạn',`(${l}+${r0})×(${r0-l+1n})//2 = ${all}.`);const a=(l-1n)/3n,b=r0/3n;v.a=String(a);add(4,'Mốc bội trước L',`(${l}−1)//3 = ${a}.`);v.b=String(b);add(5,'Mốc bội đến R',`${r0}//3 = ${b}; có ${b-a} bội trong đoạn.`);const sum3=3n*(a+1n+b)*(b-a)/2n;v.boi3=String(sum3);add(6,'Cộng bội cần bỏ',`3×(${a+1n}+${b})×${b-a}//2 = ${sum3}.`);v.count=Number(r0-l+1n-(b-a));add(7,'Đếm chậu cần tưới',`${r0-l+1n}−${b-a} = ${v.count} chậu.`);v.tong=String(all-sum3);add(8,'Lấy hiệu',`${all}−${sum3} = ${v.tong}.`);v.output=v.tong;add(9,'In số nguyên chính xác',v.output);return {output:v.output,frames};},
 quiz:[{prompt:'Muốn loại số chia hết cho 3, kiểm phần dư bằng bao nhiêu?',answer:'0',why:'Bội của 3 chia 3 dư 0.'},{prompt:'Đoạn [L,R] tính cả hai đầu có bao nhiêu số?',answer:'R-L+1',why:'Hiệu R−L thiếu đúng một đầu mút.'},{prompt:'Nếu đoạn chỉ có số 15 thì tổng cần tưới là bao nhiêu?',answer:'0',why:'15 chia hết cho 3, phải bỏ.'}],
 mistake:{wrong:'tong = tat_ca',why:'Chưa loại những chậu chia hết cho 3.',input:'1\n5',wrongOutput:'15'},
 challenge:test('999999990\n1000000000','6999999967','Giữ 7 chậu không chia hết cho 3.'),
 tests:[test('1\n5','12','Ví dụ gốc.'),test('4\n10','34','Ví dụ gốc.'),test('1\n1','1','Một số không chia hết 3.'),test('3\n3','0','Một số cần bỏ.'),test('2\n3','2','Bội 3 ở cuối.'),test('3\n4','4','Bội 3 ở đầu.'),test('1\n1000000000','333333333666666667','Đoạn tối đa.'),test('1000000000\n1000000000','1000000000','Cận trên một số.'),test('999999999\n1000000000','1000000000','Cận cuối một bội.'),test('999999990\n1000000000','6999999967','Đoạn sát cận lớn.')]
};
function pendScene(v){
 let a=shell('ĐỒNG HỒ BÀ NÀ · CON LẮC QUA LẠI','Bước 1 chỉ vạch 1; hai đầu không bị tính lặp khi đổi chiều.',C.blue);
 a+=chip(24,65,190,'SỐ VẠCH M',v.M,C.blue)+chip(225,65,190,'BƯỚC N',v.N,C.gold)+r(426,65,190,51,C.paper,C.line,10)+t(436,82,'VẠCH KẾT QUẢ',10.5,C.sub);
 if(v.x!==undefined)a+=t(436,104,v.x,20,C.teal);
 a+=r(24,123,592,149,C.paper,C.line,12)+t(39,141,'CHU KỲ · LÊN TỚI M, XUỐNG TỚI 1',11,C.sub);
 const left=58,right=582,mid=(left+right)/2,bottom=230,top=158,w=right-left;
 a+=ln(left,bottom,right,bottom,C.line,2)+path(`M ${left} ${bottom} L ${mid} ${top} L ${right} ${bottom}`,C.blue,3)+circle(left,bottom,5,C.blue)+circle(mid,top,5,C.gold)+circle(right,bottom,5,C.blue)+t(left,bottom+17,'1',11,C.sub)+t(mid,top-6,'M = '+v.M,12,C.gold,'middle')+t(right,bottom+17,'1',11,C.sub,'end');
 if(v.P!==undefined){a+=t(left,bottom+32,'Dư 0',10,C.sub)+t(mid,bottom+32,'Dư '+(v.M-1),10,C.sub,'middle')+t(right,bottom+32,'Hết '+v.P+' bước',10,C.sub,'end');}
 if(v.du!==undefined){const px=left+w*v.du/v.P,y=v.du<=v.M-1?bottom-(bottom-top)*v.du/(v.M-1):top+(bottom-top)*(v.du-(v.M-1))/(v.M-1);a+=ln(px,y,px,bottom,C.teal,1.5,'3 3')+circle(px,y,8,C.teal,'#fff');const lab='Dư '+v.du;const lx=Math.max(105,Math.min(535,px));a+=t(lx,211,lab,12,C.teal,'middle');}
 return a+strip(v.x!==undefined?(v.du===v.M-1?'Đúng đỉnh M, bước kế tiếp sẽ quay lại.':v.du===0?'Đúng vạch 1, bắt đầu chu kỳ mới.':v.du<v.M?'Nhánh đi lên: vạch = dư+1.':'Nhánh đi xuống: vạch = 2M−1−dư.'):v.P!==undefined?'Gộp các chu kỳ đầy; chỉ dùng phần dư để tìm vạch.':'Dãy bắt đầu 1, 2, …, M, M−1, …, 2 rồi lặp.',C.blue);
}
const CK004={
 metric:{key:'x',label:'Vạch con lắc chỉ tới'},hook:'Chu kỳ có 2(M−1) bước; dùng N−1 để tìm vị trí trong chu kỳ, rồi chọn nhánh lên/xuống.',
 concept:[{title:'Bước bắt đầu từ 1',text:'Bước thứ 1 chỉ vạch 1, không phải vạch 0. Đổi N sang chỉ số N−1 trước khi lấy dư.'},{title:'Chu kỳ không lặp đỉnh',text:'Các vạch 1,2,…,M,M−1,…,2 tạo chu kỳ 2M−2. Vạch 1 sau đó thuộc chu kỳ kế, vạch M cũng không đếm hai lần.'},{title:'Hai nhánh',text:'Nếu dư u<M, vạch = u+1; nếu u≥M, vạch = 2M−1−u. Tính trực tiếp mà không đếm 10¹⁵ bước.'}],
 strategy:[{title:'Độ dài chu kỳ',formula:'P = 2*(M-1)',text:'Đọc số vạch M≥2 và bước N trên hai dòng.'},{title:'Phần dư trong chu kỳ',formula:'du = (N-1)%P',text:'Bỏ các vòng đầy, giữ chỉ số 0-based.'},{title:'Tìm đúng nhánh',formula:'x=du+1 nếu du<M; nếu không x=2*M-1-du',text:'Tính vạch rồi in đúng một số.'}],
 python:`M = int(input())
N = int(input())
P = 2*(M-1)
du = (N-1)%P
if du < M:
    x = du+1
else:
    x = 2*M-1-du
print(x)`,
 parse(raw){return readTwo(raw,2,1e9,1,1e15);},
 trace([M,N]){const v={M,N},frames=[],add=(line,title,detail)=>frames.push(frame(line,title,detail,v,pendScene(v)));add(2,'Đọc vạch và bước',`M=${M}, N=${N}.`);v.P=2*(M-1);add(3,'Độ dài một chu kỳ',`2×(${M}−1) = ${v.P}.`);v.du=(N-1)%v.P;add(4,'Vị trí trong chu kỳ',`(${N}−1) % ${v.P} = ${v.du}.`);if(v.du<M){v.x=v.du+1;add(6,'Nhánh đi lên',`${v.du}+1 = ${v.x}.`);}else{v.x=2*M-1-v.du;add(8,'Nhánh đi xuống',`2×${M}−1−${v.du} = ${v.x}.`);}v.output=String(v.x);add(9,'In số vạch',v.output);return {output:v.output,frames};},
 quiz:[{prompt:'Bước 1 luôn chỉ vạch nào?',answer:'1',why:'Đề đánh số vạch từ 1.'},{prompt:'Chu kỳ có bao nhiêu bước nếu M=7?',answer:'12',why:'2×(7−1)=12.'},{prompt:'Khi dư bằng M−1, quả lắc ở vạch nào?',answer:'M',why:'Dư+1=M, ở đúng đỉnh trước khi đảo chiều.'}],
 mistake:{wrong:'du = N%P',why:'Quên đổi từ bước 1-based sang chỉ số 0-based, lệch một bước.',input:'4\n6',wrongOutput:'1'},
 challenge:test('1000000000\n1000000000000000','1000000','Dùng chu kỳ, không mô phỏng từng bước.'),
 tests:[test('4\n6','2','Ví dụ gốc.'),test('5\n12','4','Ví dụ gốc.'),test('2\n1','1','Hai vạch, bước đầu.'),test('2\n2','2','Hai vạch, bước sau.'),test('2\n1000000000000000','2','N lớn nhất, chu kỳ 2.'),test('9\n9','9','Đúng đỉnh.'),test('9\n10','8','Bước ngay sau đỉnh.'),test('9\n17','1','Chu kỳ mới.'),test('1000000000\n1','1','M tối đa.'),test('1000000000\n1000000000000000','1000000','M,N lớn.')]
};
const lessons={DS010,CK004};if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);})(globalThis);
