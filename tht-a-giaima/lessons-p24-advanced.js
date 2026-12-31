/* GIẢI MÃ Bảng A · Trang 24 · CS080/DS079. Motion UI 4+; phép tính và SVG đúng trạng thái, gộp dữ liệu lớn. */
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

function tensScene(v){
 let a=shell('XƯỞNG GỐM · CHU KỲ HÀNG CHỤC','Mỗi nhóm 100 số lặp lại đúng 10 lần mỗi chữ số hàng chục.',C.violet);
 a+=chip(24,65,190,'MỐC ĐẦU L',v.L,C.blue)+chip(225,65,190,'MỐC CUỐI R',v.R,C.gold)+chip(426,65,190,'TỔNG ĐOẠN',v.tong??'…',C.teal);
 a+=r(24,123,592,94,C.paper,C.line,12)+t(39,140,'CHU KỲ 100 SỐ · 10 NHÓM',11,C.sub);
 for(let d=0;d<10;d++){const x=40+d*56.1,y=165,w=50;const take=v.r===undefined?0:Math.max(0,Math.min(10,v.r-10*d));a+=r(x,y,w,30,C.sky,C.line,5)+r(x,y,w*take/10,30,C.mint,C.teal,4)+t(x+w/2,y+13,d,14,C.ink,'middle')+t(x+w/2,y+25,take+'/10',9,C.sub,'middle');}
 a+=t(40,208,v.r===undefined?'Một chu kỳ trọn vẹn có tổng 450.':'Tô xanh: phần dư đã lấy trong chu kỳ lẻ.',11,C.sub);
 a+=r(24,222,592,54,C.paper,C.line,10);
 if(v.mode){a+=t(37,240,v.mode+' · '+v.n+' số',12,C.violet)+t(37,261, v.q===undefined?'Chia n thành các chu kỳ 100.':v.r===undefined?`${v.q} chu kỳ đầy`:`${v.q} chu kỳ đầy · dư ${v.r} số`,12,C.ink);if(v.f!==undefined)a+=t(603,260,'Tổng: '+v.f,13,C.teal,'end')}
 else a+=t(40,255,'Tính tổng trước hai mốc, rồi lấy hiệu.',15,C.sub);
 return a+strip(v.tong!==undefined?`Tổng đến R − tổng trước L = ${v.tong}`:'Gộp chu kỳ đầy, đếm thêm phần dư; không duyệt từng số.',C.violet);
}
const CS080={
 metric:{key:'tong',label:'Tổng chữ số hàng chục'},hook:'Mỗi khối 100 số góp 450; lấy tổng tiền tố đến R trừ tổng trước L.',
 concept:[{title:'Chu kỳ 100',text:'Chữ số hàng chục của x là (x//10)%10. Từ 0 đến 99, mỗi giá trị 0–9 lặp đúng 10 lần.'},{title:'Cộng phần dư',text:'Sau các chu kỳ đầy, chia phần dư thành t nhóm 10 số đầy. Tổng t nhóm đầu là 5×t×(t−1), còn số lẻ mang chữ số t.'},{title:'Tiền tố đầu-cuối',text:'Gọi F(n) là tổng từ 0 đến n−1. Tổng đoạn L…R bằng F(R+1)−F(L), vì các số trước L bị trừ đúng một lần.'}],
 strategy:[{title:'Tách chu kỳ',formula:'q = n//100; r = n%100',text:'Dùng n=R+1 hoặc L để đếm số lượng, không phải giá trị cuối.'},{title:'Tính F(n)',formula:'450*q+5*t*(t-1)+t*(r%10)',text:'t=r//10. Chu kỳ đầy, nhóm chục đầy và phần lẻ là ba phần không giao nhau.'},{title:'Hiệu tiền tố',formula:'tong = F(R+1)-F(L)',text:'Tính hai mốc, trừ và in tổng.'}],
 python:`def F(n):
    q = n//100
    r = n%100
    t = r//10
    return 450*q + 5*t*(t-1) + t*(r%10)
L,R = map(int,input().split())
cuoi = F(R+1)
truoc = F(L)
tong = cuoi-truoc
print(tong)`,
 parse(raw){const [L,R]=read(raw,[[10,1e12],[10,1e12]]);if(L>R)throw Error('L không được lớn hơn R.');return [L,R];},
 trace([L,R]){const v={L,R},frames=[],add=(line,title,detail)=>frames.push(frame(line,title,detail,v,tensScene(v)));add(6,'Đọc đoạn',`L=${L}, R=${R}.`);
 const F=(n,mode)=>{Object.assign(v,{n,mode});for(const k of ['q','r','t','f'])delete v[k];v.q=Math.floor(n/100);add(2,mode+': chu kỳ đủ',`${n} // 100 = ${v.q}.`);v.r=n%100;add(3,'Phần dư',`${n} % 100 = ${v.r}.`);v.t=Math.floor(v.r/10);add(4,'Nhóm chục đủ',`${v.r} // 10 = ${v.t}; còn ${v.r%10} số.`);v.f=450*v.q+5*v.t*(v.t-1)+v.t*(v.r%10);add(5,'Tổng tiền tố',`450×${v.q} + 5×${v.t}×(${v.t}−1) + ${v.t}×${v.r%10} = ${v.f}.`);return v.f;};
 v.cuoi=F(R+1,'Đến R');add(7,'Lưu tổng đến R',String(v.cuoi));v.truoc=F(L,'Trước L');add(8,'Lưu tổng trước L',String(v.truoc));v.tong=v.cuoi-v.truoc;add(9,'Lấy hiệu',`${v.cuoi} − ${v.truoc} = ${v.tong}.`);v.output=String(v.tong);add(10,'In kết quả',v.output);return {output:v.output,frames};},
 quiz:[{prompt:'Một chu kỳ 100 số đóng góp bao nhiêu?',answer:'450',why:'Mỗi chữ số 0–9 xuất hiện 10 lần; tổng 10×45.'},{prompt:'Số 107 có hàng chục bằng bao nhiêu?',answer:'0',why:'(107//10)%10=0.'},{prompt:'Để lấy đoạn L…R dùng F(R+1) trừ F nào?',answer:'F(L)',why:'F(L) gồm 0…L−1.'}],
 mistake:{wrong:'tong = F(R)-F(L)',why:'Bỏ sót R, vì F(n) không bao gồm n.',input:'18 23',wrongOutput:'8'},
 challenge:test('999999999990 1000000000000','90','Mười số hàng chục 9 và số 10¹² có hàng chục 0.'),
 tests:[test('18 23','10','Ví dụ gốc.'),test('95 112','48','Ví dụ gốc.'),test('10 10','1','Một số đầu.'),test('100 109','0','Hàng chục 0.'),test('99 100','9','Qua chu kỳ.'),test('10 99','450','Bỏ 10 số có đóng góp 0.'),test('10 1000000000000','4500000000000','Giới hạn lớn.'),test('1000000000000 1000000000000','0','Một số tối đa.'),test('999999999990 1000000000000','90','Cận trên.'),test('123 159','134','7 số hàng chục 2 và 10 số mỗi nhóm 3,4,5.')]
};
function multipleScene(v){
 let a=shell('VÉ DỰ THƯỞNG · GIỮ BỘI K, BỎ BỘI K²','Bội K² là tập con của bội K; lấy hiệu hai tổng cấp số cộng.',C.gold);
 const N=BigInt(v.N),K=BigInt(v.K),c1=BigInt(v.c1??'0'),c2=BigInt(v.c2??'0'),has=v.c1!==undefined,remove=v.c2!==undefined;
 a+=chip(24,65,190,'MÃ LỚN NHẤT N',v.N,C.blue)+chip(225,65,190,'BỘI CƠ SỞ K',v.K,C.gold)+chip(426,65,190,'SỐ VÉ HỢP LỆ',v.count??'…',C.teal);
 a+=r(24,123,592,90,C.paper,C.line,12)+t(39,140,'BỘI K TĂNG DẦN · MẪU VÉ TỪ ĐẦU ĐẾN CUỐI',11,C.sub);
 if(!has)a+=t(320,177,'Chưa tính số bội.',14,C.sub,'middle');
 else if(c1===0n)a+=t(320,177,'Không có bội dương K trong giới hạn N.',14,C.sub,'middle');
 else {
 const positions=c1<=6n?Array.from({length:Number(c1)},(_,i)=>BigInt(i+1)):[1n,2n,3n,null,c1-1n,c1];
 positions.forEach((p,i)=>{const x=39+i*94,y=150;if(p===null){a+=r(x,y,87,48,'#f3f7fa',C.line,6)+t(x+43.5,y+20,'…',20,C.sub,'middle')+t(x+43.5,y+38,'gộp',10,C.sub,'middle');return;}
 const val=K*p,excluded=remove&&p%K===0n,s=String(val),size=s.length>9?9.2:s.length>6?11:14;
 a+=r(x,y,87,48,excluded?'#f4dce0':C.mint,excluded?C.red:C.teal,6)+t(x+43.5,y+19,s,size,excluded?C.red:C.teal,'middle')+t(x+43.5,y+38,excluded?'Bỏ':remove?'Giữ':'Bội K',10,excluded?C.red:C.sub,'middle');if(excluded)a+=path(`M ${x+9} ${y+8} L ${x+78} ${y+27}`,C.red,1.5);});
 }
 a+=r(24,220,592,56,C.paper,C.line,10)+t(38,239,'TỔNG BỘI K',10,C.sub)+t(38,260,v.s1??'…',String(v.s1??'').length>18?12:15,C.blue)+t(320,239,'TRỪ TỔNG BỘI K²',10,C.sub)+t(320,260,v.s2??'…',String(v.s2??'').length>18?12:15,C.red);
 return a+strip(v.tong!==undefined?'Hiệu chính xác: '+v.tong:remove?`Bỏ ${c2} bội K² trong ${c1} bội K.`:has?`Có ${c1} bội K. ${c1>6n?'Gộp các vé giữa, không bỏ phép tính.':''}`:'Mã vé dương, không vượt N.',C.gold);
}
const DS079={
 metric:{key:'count',label:'Số vé thỏa điều kiện'},hook:'Tính tổng mọi bội K rồi trừ tổng mọi bội K², không duyệt một nghìn tỷ vé.',
 concept:[{title:'Bội K và bội K²',text:'Các bội K có dạng K,2K,…; mọi bội K² đều nằm trong tập đó, vì vậy có thể trừ chúng một lần.'},{title:'Tổng cấp số cộng',text:'Có c=N//K bội dương. Tổng K×(1+2+…+c)=K×c×(c+1)//2, ghép số đầu với số cuối để thấy công thức.'},{title:'Hiệu hai tổng',text:'Tổng hợp lệ = tổng bội K − tổng bội K². Số vé hợp lệ cũng bằng c1−c2; không dùng số thập phân vì tổng có thể vượt 10²³.'}],
 strategy:[{title:'Tính tổng bội K',formula:'c1=N//K; s1=K*c1*(c1+1)//2',text:'Tách số lượng bội và tổng chính xác.'},{title:'Tính phần loại',formula:'k2=K*K; c2=N//k2; s2=k2*c2*(c2+1)//2',text:'Đếm và cộng các bội của K bình phương.'},{title:'Lấy hiệu và in',formula:'tong=s1-s2',text:'Số vé là c1−c2; chỉ in tổng mã vé.'}],
 python:`N,K = map(int,input().split())
c1 = N//K
s1 = K*c1*(c1+1)//2
k2 = K*K
c2 = N//k2
s2 = k2*c2*(c2+1)//2
count = c1-c2
tong = s1-s2
print(tong)`,
 parse(raw){return read(raw,[[1,1e12],[2,1e5]]);},
 trace([N,K]){const n=BigInt(N),k=BigInt(K),v={N:String(n),K:String(k)},frames=[],add=(line,title,detail)=>frames.push(frame(line,title,detail,v,multipleScene(v)));add(1,'Đọc giới hạn',`N=${n}, K=${k}.`);const c1=n/k;v.c1=String(c1);add(2,'Đếm bội K',`${n} // ${k} = ${c1}.`);const s1=k*c1*(c1+1n)/2n;v.s1=String(s1);add(3,'Tổng mọi bội K',`${k}×${c1}×(${c1}+1)//2 = ${s1}.`);const k2=k*k;v.k2=String(k2);add(4,'Bình phương K',`${k}×${k} = ${k2}.`);const c2=n/k2;v.c2=String(c2);add(5,'Đếm bội K² cần bỏ',`${n} // ${k2} = ${c2}.`);const s2=k2*c2*(c2+1n)/2n;v.s2=String(s2);add(6,'Tổng những bội cần bỏ',`${k2}×${c2}×(${c2}+1)//2 = ${s2}.`);v.count=Number(c1-c2);add(7,'Số vé hợp lệ',`${c1} − ${c2} = ${v.count}.`);v.tong=String(s1-s2);add(8,'Tổng hợp lệ',`${s1} − ${s2} = ${v.tong}.`);v.output=v.tong;add(9,'In nguyên chính xác',v.output);return {output:v.output,frames};},
 quiz:[{prompt:'N=10,K=2 loại các bội nào?',answer:'4 và 8',why:'Chia hết cho 4=2².'},{prompt:'N<K có bao nhiêu vé hợp lệ?',answer:'0',why:'Không có bội dương nào.'},{prompt:'Tại sao phải trừ tổng bội K²?',answer:'Vì đó là các vé bị loại',why:'Mọi bội K² đều nằm trong tập bội K.'}],
 mistake:{wrong:'tong = s1',why:'Chưa loại các số chia hết cho K².',input:'10 2',wrongOutput:'30'},
 challenge:test('1000000000000 2','125000000000000000000000','Giới hạn lớn, chỉ giữ các số 2,6,10,…; dùng số nguyên chính xác.'),
 tests:[test('10 2','18','Ví dụ gốc.'),test('30 3','111','Ví dụ gốc.'),test('1 2','0','Không có bội.'),test('2 2','2','Đúng bội đầu.'),test('4 2','2','Loại bội K².'),test('5 3','3','K² chưa tới.'),test('9 3','9','Bỏ 9, giữ 3 và 6.'),test('1000000000000 2','125000000000000000000000','Giới hạn tổng vượt số an toàn JS.'),test('99999 100000','0','N<K, K lớn.'),test('100000 100000','100000','K lớn và chỉ một bội.')]
};
const lessons={CS080,DS079};if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);})(globalThis);
