/* GIẢI MÃ Bảng A · Trang 34 · CK016 / XK110. Motion UI 4+; SVG trạng thái thật, gộp dữ liệu lớn. */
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

function norm(raw){if(typeof raw!=='string')throw Error('Cần nhập văn bản.');return raw.replace(/\r\n/g,'\n').replace(/\r/g,'\n').replace(/\n$/,'');}
function weekScene(v,d){
 let a=shell('LỊCH KHUYẾN HỌC · TUẦN LẶP 7 NGÀY','Ngày 1 là Thứ Hai, ngày 7 là Chủ Nhật; bắt đầu tại S.',C.teal);
 a+=chip(24,65,190,'NGÀY BẮT ĐẦU',v.S,C.blue)+chip(225,65,190,'SỐ NGÀY N',v.N,C.gold)+r(426,65,190,51,C.paper,C.line,10)+t(436,82,'SỐ TUẦN TRỌN',10.5,C.sub);
 if(v.q!==undefined)a+=t(436,104,v.q,String(v.q).length>9?16:20,C.teal);
 a+=r(24,123,592,92,C.paper,C.line,12)+t(39,140,'7 NGÀY · XẾP TỪ NGÀY BẮT ĐẦU',11,C.sub);
 for(let i=0;i<7;i++){const day=(v.S-1+i)%7+1,x=39+i*81,y=149,selected=v.r!==undefined&&i<v.r,done=selected&&i<(v.da_cong??0),col=done?C.teal:selected?C.gold:C.blue;
 a+=r(x,y,75,56,done?C.mint:selected?C.sand:C.sky,col,6)+t(x+37.5,y+14,day===7?'CN':'T'+(day+1),12,col,'middle')+t(x+37.5,y+35,d[day-1],17,C.ink,'middle',800)+t(x+37.5,y+49,done?'Đã cộng':selected?'Dư ngày':'Phiếu/ngày',9,col,'middle');}
 a+=r(24,224,592,50,C.paper,C.line,10)+t(39,240,'PHIẾU ĐÃ CỘNG',10,C.sub);
 if(v.tong!==undefined)a+=t(39,261,v.tong,String(v.tong).length>13?14:19,C.teal);
 a+=t(407,240,'NGÀY KẾT THÚC',10,C.sub);
 if(v.ket!==undefined)a+=t(603,261,v.ket===7?'7 · CN':v.ket+' · Thứ '+(v.ket+1),13,C.blue,'end');
 return a+strip(v.ket!==undefined?'Đã tính đúng '+v.N+' ngày, kể cả ngày khởi đầu.':v.q!==undefined&&v.r!==undefined?`Gộp ${v.q} tuần đủ, cộng riêng ${v.r} ngày lẻ từ S.`:v.q!==undefined?`Có ${v.q} tuần đủ; chưa tách phần ngày lẻ.`:'Mọi tuần đủ có cùng tổng phiếu; không cần đếm từng ngày.',C.teal);
}
const CK016={
 metric:{key:'q',label:'Số tuần trọn vẹn'},hook:'Gộp toàn bộ tuần đầy, cộng tối đa 6 ngày dư, tính ngày cuối kể cả ngày bắt đầu.',
 concept:[{title:'Tuần có 7 ngày',text:'Mọi 7 ngày liên tiếp, từ bất kỳ thứ nào, đều gặp mỗi thứ đúng một lần. Tổng phiếu không đổi.'},{title:'Ngày dư theo vòng',text:'N=q×7+r, với 0≤r<7. Sau q tuần đủ, ngày tiếp theo lại là S; cộng r ngày từ đó, dùng %7 để quay vòng.'},{title:'Tính ngày kết thúc',text:'Ngày đầu là vị trí 0 trong đợt, ngày cuối lệch N−1 ngày. Đổi S về 0-based, cộng N−1, lấy dư 7 rồi cộng 1.'}],
 strategy:[{title:'Tách tuần đủ',formula:'q=N//7; r=N%7',text:'Tính tổng 7 ngày một lần, nhân q.'},{title:'Cộng ngày lẻ',formula:'tong += d[(S-1+i)%7]',text:'Với i từ 0 tới r−1. Tối đa sáu lượt cộng.'},{title:'Ngày cuối và in',formula:'ket=(S-1+N-1)%7+1',text:'In tổng phiếu chính xác và số ngày cuối trên hai dòng.'}],
 python:`d = list(map(int,input().split()))
S = int(input())
N = int(input())
q = N//7
r = N%7
tong = q*sum(d)
for i in range(r):
    tong += d[(S-1+i)%7]
ket = (S-1+N-1)%7+1
print(tong)
print(ket)`,
 parse(raw){const l=norm(raw).split('\n');if(l.length!==3)throw Error('Cần đúng ba dòng.');const d=read(l[0],Array.from({length:7},()=>[1,1e4]));return [d,read(l[1],[[1,7]])[0],read(l[2],[[1,1e12]])[0]];},
 trace([d,S,N]){const v={S,N,d:d.join(' ')},frames=[],add=(line,title,detail)=>frames.push(frame(line,title,detail,v,weekScene(v,d)));add(3,'Đọc lịch tuần',`S=${S}, N=${N} ngày.`);v.q=Math.floor(N/7);add(4,'Tuần đầy',`${N}//7 = ${v.q}.`);v.r=N%7;add(5,'Ngày dư',`${N}%7 = ${v.r}.`);const sum=d.reduce((s,x)=>s+BigInt(x),0n);let total=BigInt(v.q)*sum;v.tong=String(total);v.da_cong=0;add(6,'Cộng tuần đầy',`${v.q}×${sum} = ${total} phiếu.`);for(let i=0;i<v.r;i++){const day=(S-1+i)%7;total+=BigInt(d[day]);v.i=i;v.da_cong=i+1;v.tong=String(total);add(8,'Cộng ngày dư '+(i+1),`Ngày ${day+1}: thêm ${d[day]} phiếu, tổng ${total}.`);}
 v.ket=(S-1+N-1)%7+1;add(9,'Ngày cuối',`(${S}−1+${N}−1)%7+1 = ${v.ket}.`);add(10,'In tổng phiếu',v.tong);v.output=v.tong+'\n'+v.ket;add(11,'In ngày kết thúc',String(v.ket));return {output:v.output,frames};},
 quiz:[{prompt:'Một tuần đầy có bao nhiêu ngày?',answer:'7',why:'Từ Thứ Hai đến Chủ Nhật.'},{prompt:'Nếu chiến dịch dài đúng 7 ngày thì còn mấy ngày dư?',answer:'0',why:'7%7=0.'},{prompt:'Tại sao công thức ngày cuối cộng N−1 thay vì N?',answer:'Ngày đầu đã được tính',why:'Ngày đầu lệch 0 ngày so với S.'}],
 mistake:{wrong:'ket = (S-1+N)%7+1',why:'Lệch thêm một ngày; ngày đầu đã tính.',input:'10 12 8 15 10 20 5\n6\n4',wrongOutput:'47\n3'},
 challenge:test('10000 10000 10000 10000 10000 10000 10000\n7\n1000000000000','10000000000000000\n7','Tổng vượt Number.MAX_SAFE_INTEGER; in nguyên chính xác.'),
 tests:[test('10 12 8 15 10 20 5\n6\n4','47\n2','Ví dụ gốc.'),test('5 6 7 8 9 10 11\n2\n10','77\n4','Ví dụ gốc.'),test('1 2 3 4 5 6 7\n1\n1','1\n1','Một ngày Thứ Hai.'),test('1 2 3 4 5 6 7\n7\n1','7\n7','Một Chủ Nhật.'),test('1 2 3 4 5 6 7\n7\n2','8\n1','Qua đầu tuần.'),test('1 2 3 4 5 6 7\n3\n7','28\n2','Đủ tuần, r=0.'),test('1 2 3 4 5 6 7\n3\n8','31\n3','Một ngày dư.'),test('1 2 3 4 5 6 7\n6\n6','23\n4','Sáu ngày dư quay vòng.'),test('10000 10000 10000 10000 10000 10000 10000\n7\n1000000000000','10000000000000000\n7','Tổng tối đa.'),test('1 1 1 1 1 1 1\n1\n999999999999','999999999999\n7','Mọi ngày một phiếu.')]
};
// Cap count at a bound; scanning all digits still validates a positive decimal count.
function capDigits(s,cap){let n=0;for(const c of s){n=Math.min(cap,n*10+c.charCodeAt(0)-48);}return n;}
function compressedScene(v,tokens,hit){
 let a=shell('BĂNG DỮ LIỆU NÉN · TÌM K', 'Mỗi khối ghi một chữ và số lần lặp; không bung xâu.',C.violet);
 a+=chip(24,65,190,'ĐÍCH K BAN ĐẦU',v.K0,C.blue)+r(225,65,190,51,C.paper,C.line,10)+t(235,82,'VỊ TRÍ CÒN LẠI',10.5,C.sub)+r(426,65,190,51,C.paper,C.line,10)+t(436,82,'SỐ KHỐI ĐÃ XÉT',10.5,C.sub);
 if(v.K!==undefined)a+=t(235,104,v.K,String(v.K).length>9?16:20,C.gold);
 if(v.da_xet!==undefined)a+=t(436,104,v.da_xet,20,C.teal);
 a+=r(24,124,592,104,C.paper,C.line,12)+t(39,141,'KHỐI NÉN · CHỈ HIỆN MỘT CỬA SỔ',11,C.sub);
 const pos=Math.max(0,(v.da_xet??1)-1),start=Math.max(0,Math.min(tokens.length-6,pos-2)),end=Math.min(tokens.length,start+6);
 for(let j=start;j<end;j++){const z=tokens[j],x=39+(j-start)*94,y=150,skipped=j<(v.bo_qua??0),selected=hit&&j===pos,col=selected?C.teal:skipped?C.red:C.blue,c=z.count.replace(/^0+/,'')||'0',short=c.length>9?c.slice(0,4)+'… '+c.length+'cs':c;
  a+=r(x,y,87,57,selected?C.mint:skipped?'#f3e7ea':C.sky,col,7)+t(x+43.5,y+13,'#'+(j+1),9,col,'middle')+t(x+43.5,y+32,z.ch,19,col,'middle')+t(x+43.5,y+46,short,short.length>11?8:10,C.ink,'middle')+t(x+43.5,y+55,selected?'Đích':skipped?'Bỏ qua':'Khối nén',7.8,C.sub,'middle');
  if(selected)a+=path(`M ${x+70} ${y+11} l 4 4 l 7 -8`,C.teal,2);
 }
 a+=t(39,220,tokens.length>6?'Các khối ngoài cửa sổ vẫn được xét, không hiện đầy đủ.':'Mỗi thẻ là số lần lặp, không phải số ký tự được vẽ.',10,C.sub);
 a+=r(24,234,592,40,C.paper,C.line,10);
 if(v.num!==undefined)a+=t(39,249,(v.cap?'Đếm chặn tại K: ':'Số lần lặp: ')+v.num,11,C.violet)+t(39,265,v.cap?'Số thực có thể lớn hơn; đủ để so với K.':hit?'K nằm trong khối này.':'Khối đã bỏ qua hoàn toàn.',10,C.sub);
 else a+=t(39,259,'Tách chữ và phần số từ trái sang phải.',13,C.sub);
 if(hit)a+=t(603,264,'Ký tự: '+v.ch,18,C.teal,'end',800);
 return a+strip(hit?'Đã tìm thấy ký tự cần đọc, không xét các khối sau.':v.da_xet!==undefined?'Nếu khối ngắn hơn K, trừ số lần lặp rồi xét tiếp.':'Giới hạn số đếm tại K để không tạo số khổng lồ.',C.violet);
}
const XK110={
 metric:{key:'da_xet',label:'Số khối nén đã xét'},hook:'Đọc từng khối; bỏ qua khối ngắn hơn K, dừng khi khối đủ chứa vị trí K.',
 concept:[{title:'Xâu nén gồm các khối',text:'a5 nghĩa là 5 chữ a liên tiếp. Một khối gồm chữ thường và số lần lặp dương; số có thể rất nhiều chữ số.'},{title:'Vị trí còn lại',text:'K đánh số từ 1. Nếu khối có num<K ký tự, bỏ cả khối và trừ num khỏi K. Nếu num≥K thì ký tự đích chính là chữ của khối.'},{title:'Đếm chặn, không bung xâu',text:'Chỉ cần biết số lần lặp đạt tới K chưa. Khi đọc chữ số, giữ num=min(K,num×10+d). Giá trị luôn ≤K; nếu chạm K, khối chắc chắn đủ dài.'}],
 strategy:[{title:'Đọc xâu và K',formula:'S=input(); K=int(input())',text:'Dùng chỉ số i để đọc từng chữ và các chữ số tiếp theo.'},{title:'Đếm có chặn',formula:'num = min(K,num*10+int(S[i]))',text:'Tiếp tục đọc đủ các chữ số để kết thúc khối; không chuyển nguyên chuỗi số cực dài.'},{title:'Chọn hoặc bỏ',formula:'if K <= num: break',text:'Nếu chưa tới đích, K-=num rồi chuyển khối kế. In chữ khi vòng lặp dừng.'}],
 python:`S = input()
K = int(input())
i = 0
da_xet = 0
while i < len(S):
    ch = S[i]
    i += 1
    num = 0
    while i < len(S) and '0' <= S[i] <= '9':
        num = min(K,num*10+int(S[i]))
        i += 1
    da_xet += 1
    if K <= num:
        break
    K -= num
print(ch)`,
 parse(raw){const l=norm(raw).split('\n');if(l.length!==2||l[0].length<2||l[0].length>2000||!/^([a-z][0-9]+)+$/.test(l[0]))throw Error('Cần xâu nén 2–2000 ký tự, các khối chữ a–z + số nguyên dương.');const K=read(l[1],[[1,1e12]])[0],tokens=[...l[0].matchAll(/([a-z])([0-9]+)/g)].map(m=>({ch:m[1],count:m[2]}));let total=0;for(const z of tokens){if(!/[1-9]/.test(z.count))throw Error('Mọi số lần lặp phải dương.');total=Math.min(K,total+capDigits(z.count,K));}if(total<K)throw Error('K vượt độ dài giải nén.');return {S:l[0],K,tokens};},
 trace({S,K,tokens}){const v={K0:K,K},frames=[],add=(line,title,detail,hit=false)=>frames.push(frame(line,title,detail,v,compressedScene(v,tokens,hit)));add(2,'Đọc xâu nén',`${S.length} ký tự nén, ${tokens.length} khối; vị trí cần đọc ${K}.`);v.da_xet=0;v.bo_qua=0;add(4,'Khởi tạo số khối','Chưa xét khối nào.');
 const stride=tokens.length<=10?1:Math.ceil(tokens.length/10);let start=0,last=0;
 for(let j=0;j<tokens.length;j++){const z=tokens[j],num=capDigits(z.count,K),cap=capDigits(z.count,K+1)>K;Object.assign(v,{ch:z.ch,num,cap,da_xet:j+1,K});if(stride===1)add(12,'Đọc khối '+(j+1),cap?`Số lần lặp ≥${K}; đã chặn ở ${K}.`:`Khối ${z.ch} có ${num} ký tự.`,false);
 if(K<=num){if(j>start&&stride>1)add(12,`Gộp khối ${start+1}–${j+1}`,`Đã xét đủ ${j+1-start} khối; K còn ${K}, khối cuối đủ chứa K.`,false);add(14,'Dừng tại khối đích',`K=${K} ≤ num=${num}. Ký tự là ${z.ch}.`,true);v.output=z.ch;add(16,'In ký tự',v.output,true);return {output:v.output,frames};}
 K-=num;v.K=K;v.bo_qua=j+1;last=j+1;
 if(stride===1||last-start>=stride){add(15,stride===1?'Bỏ qua khối '+last:`Gộp khối ${start+1}–${last}`,`Sau khi bỏ ${last-start} khối, vị trí còn lại là ${K}.`);start=last;}
 }
 throw Error('K ngoài xâu giải nén.');},
 quiz:[{prompt:'Điều gì xảy ra khi một khối có ít ký tự hơn K?',answer:'Bỏ khối và trừ độ dài khỏi K',why:'K đích chưa nằm trong khối này.'},{prompt:'K đánh số từ mấy?',answer:'1',why:'Vị trí đầu tiên là 1.'},{prompt:'Vì sao có thể chặn số lần lặp tại K?',answer:'Vì chỉ cần biết khối đủ chứa K hay chưa',why:'Mọi số lần lặp lớn hơn K đều cho cùng quyết định.'}],
 mistake:{wrong:'if K < num: break',why:'K bằng đúng num là ký tự cuối của khối hiện tại, không được chuyển khối.',input:'a3b2\n3',wrongOutput:'b'},
 challenge:test('x'+'9'.repeat(1999)+'\n1000000000000','x','Một count dài 1999 chữ số, không bung và không convert cả token.'),
 tests:[test('a5b12c3\n10','b','Ví dụ gốc.'),test('x100y50z20\n151','z','Ví dụ gốc.'),test('a1\n1','a','Khối nhỏ nhất.'),test('a3b2\n3','a','Đúng cuối khối.'),test('a3b2\n4','b','Đầu khối kế.'),test('a0005b2\n5','a','Số lặp dương có 0 đầu.'),test('a999999999999b1\n1000000000000','b','Vượt sang khối cuối ở K max.'),test('z1000000000000\n1000000000000','z','K trùng cuối run lớn.'),test('a1'.repeat(999)+'b1\n1000','b','Tối đa 1000 khối và 2000 ký tự.'),test('x'+'9'.repeat(1999)+'\n1000000000000','x','Token cực dài, chặn tại K.')]
};
const lessons={CK016,XK110};if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);})(globalThis);
