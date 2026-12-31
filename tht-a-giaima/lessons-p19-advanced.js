/* GIẢI MÃ Bảng A — Trang 19 · TT085, SH017, CS138. Motion UI 4+; SVG diễn giải trực tiếp trạng thái thật. */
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

function awardScene(v,rows,groupStart){
 let a=shell('SẢNH TUYÊN DƯƠNG · GỘP BÁO CÁO','Duyệt theo mã lớp tăng dần; giữ lớp cũ nếu bằng điểm.',C.gold);
 a+=chip(24,65,190,'XUẤT SẮC ĐÃ CỘNG',v.tong_xs??'…',C.blue)+chip(225,65,190,'TIÊU BIỂU ĐÃ CỘNG',v.tong_tb??'…',C.teal)+chip(426,65,190,'LỚP DẪN ĐẦU',v.ma_lop>0&&v.max_lop>=0?'Lớp '+v.ma_lop:'…',C.gold);
 a+=r(24,125,592,150,C.paper,C.line,12)+t(40,143,'LỚP  ·  SỐ GIẤY KHEN (XANH LAM + XANH LỤC)',11,C.sub);
 const done=v.i??0, start=Math.max(0,done-4);
 if(done===0){a+=t(320,206,'Chưa đọc báo cáo lớp nào.',15,C.sub,'middle')}
 else for(let j=start;j<done;j++){const y=152+(j-start)*29,[x,z]=rows[j],win=j+1===v.ma_lop;a+=r(38,y,564,25,win?C.sand:'#f4f8fb',win?C.gold:'none',5)+t(48,y+17,'L'+(j+1),12,C.ink)+r(115,y+4,x*1.8,16,C.blue,'none',3)+r(115+x*1.8,y+4,z*1.8,16,C.teal,'none',3)+t(488,y+17,x+' + '+z,11,C.ink)+t(590,y+17,x+z,13,win?C.gold:C.ink,'end');}
 let foot=done===0?'Hai tổng khởi đầu bằng 0.':groupStart&&done>groupStart?'Đã gộp lớp '+groupStart+'–'+done+'; hiện 4 lớp cuối.':done>4?'Hiện 4 báo cáo cuối trong '+done+' lớp đã cộng.':done+' / '+v.N+' lớp đã cộng; lớp bằng điểm không thay ngôi.';
 return a+strip(foot,C.gold);
}
const TT085={
 metric:{key:'max_lop',label:'Số giấy khen của lớp dẫn đầu'},hook:'Cộng riêng hai loại giấy khen và giữ đúng lớp đầu tiên đạt tổng cao nhất.',
 concept:[{title:'Hai bộ cộng dồn',text:'Xuất sắc và tiêu biểu là hai loại khác nhau. Mỗi lần đọc một lớp, cộng từng loại vào tổng tương ứng.'},{title:'So tổng của một lớp',text:'Điểm khen thưởng lớp i là a+b. Chỉ cần nhớ lớp tốt nhất đã thấy, không cần lưu toàn trường.'},{title:'Hòa điểm giữ lớp trước',text:'Duyệt mã lớp 1 đến N. Dùng dấu > chặt, không dùng >=, để giữ mã nhỏ nhất khi nhiều lớp bằng điểm.'}],
 strategy:[{title:'Khởi tạo tổng và lớp',formula:'tong_xs=0; tong_tb=0; max_lop=-1; ma_lop=1',text:'Đặt hai tổng bằng 0; mốc -1 nhỏ hơn mọi tổng hợp lệ.'},{title:'Đọc từng lớp',formula:'tong_xs += a; tong_tb += b',text:'Cộng riêng xuất sắc, tiêu biểu; tính hien_tai=a+b rồi so với mốc.'},{title:'Chọn và in',formula:'if hien_tai > max_lop: ...',text:'Gặp tổng lớn hơn mới thay; in hai tổng trên dòng 1 và mã lớp ở dòng 2.'}],
 python:`N = int(input())
tong_xs = 0
tong_tb = 0
max_lop = -1
ma_lop = 1
for i in range(1,N+1):
    a,b = map(int,input().split())
    tong_xs += a
    tong_tb += b
    hien_tai = a+b
    if hien_tai > max_lop:
        max_lop = hien_tai
        ma_lop = i
print(tong_xs,tong_tb)
print(ma_lop)`,
 parse(raw){const lines=normalize(raw).split('\n'),N=read(lines[0],[[2,10000]])[0];if(lines.length!==N+1)throw Error('Cần đúng N dòng báo cáo.');return lines.slice(1).map(s=>read(s,[[1,100],[1,100]]));},
 trace(rows){const N=rows.length,v={N},frames=[],add=(line,title,detail,g=0)=>frames.push(frame(line,title,detail,v,awardScene(v,rows,g)));
 add(1,'Đọc số lớp',N+' lớp, mã 1 đến '+N+'.');Object.assign(v,{tong_xs:0,tong_tb:0,max_lop:-1,ma_lop:1});add(5,'Khởi tạo', 'Hai tổng bằng 0; mốc dẫn đầu ban đầu là -1.');
 const stride=N<=12?1:Math.ceil(N/12);for(let lo=0;lo<N;lo+=stride){const hi=Math.min(N,lo+stride);let updates=0;
 for(let j=lo;j<hi;j++){const [a,b]=rows[j];Object.assign(v,{i:j+1,a,b});v.tong_xs+=a;v.tong_tb+=b;v.hien_tai=a+b;if(stride===1)add(10,'Tính lớp '+v.i,`Cộng hai loại riêng; lớp ${v.i} có ${v.hien_tai} giấy khen.`);if(v.hien_tai>v.max_lop){v.max_lop=v.hien_tai;v.ma_lop=j+1;updates++;}}
 if(stride!==1)add(v.ma_lop===v.i?13:11,'Gộp lớp '+(lo+1)+'–'+hi,`Hai tổng sau lớp ${hi}: ${v.tong_xs} và ${v.tong_tb}. Có ${updates} lần vượt mốc cũ; lớp dẫn đầu hiện là ${v.ma_lop} (${v.max_lop} giấy khen).`,lo+1);
 if(stride===1){const won=v.ma_lop===v.i;add(won?13:11,won?'Lớp mới dẫn đầu':'Giữ lớp đang dẫn',won?`Lớp ${v.i} vượt mốc trước.`:`Lớp ${v.i} không vượt ${v.max_lop}; giữ lớp ${v.ma_lop}.`);}
 }
 add(14,'In hai tổng',v.tong_xs+' '+v.tong_tb);v.output=v.tong_xs+' '+v.tong_tb+'\n'+v.ma_lop;add(15,'In mã lớp',v.output.replace('\n',' · '));return {output:v.output,frames};},
 quiz:[{prompt:'Lớp 1 có 9+8, lớp 2 có 10+7. Lớp nào dẫn đầu?',answer:'1',why:'Cùng 17 giấy khen, giữ mã nhỏ hơn.'},{prompt:'Hai lớp báo 9 xuất sắc và 10 xuất sắc. Tổng là?',answer:'19',why:'9+10=19.'},{prompt:'Muốn giữ lớp cũ khi bằng nhau dùng > hay >=?',answer:'>',why:'Chỉ cập nhật khi vượt mốc.'}],
 mistake:{wrong:'if hien_tai >= max_lop:',why:'Lớp cùng điểm nhưng có mã lớn hơn sẽ thay lớp trước.',input:'2\n9 8\n10 7',wrongOutput:'19 15\n2'},
 challenge:test('4\n1 2\n8 2\n7 4\n9 2','25 10\n3','Hai lớp cuối bằng 11; chọn lớp 3.'),
 tests:[test('3\n12 8\n15 10\n14 11','41 29\n2','Ví dụ gốc.'),test('4\n10 5\n8 9\n13 12\n11 9','42 35\n3','Ví dụ gốc.'),test('2\n1 1\n1 1','2 2\n1','Mọi lớp cùng mức tối thiểu.'),test('2\n100 100\n100 100','200 200\n1','Mọi lớp mức tối đa.'),test('2\n1 1\n2 1','3 2\n2','Lớp sau vượt mốc.'),test('2\n100 1\n1 100','101 101\n1','Hai loại khác nhau, tổng bằng.'),test('3\n2 2\n1 1\n3 3','6 6\n3','Lớp cuối dẫn đầu.'),test('3\n10 20\n20 10\n9 21','39 51\n1','Ba lớp đồng điểm.'),test('3\n7 8\n8 9\n10 7','25 24\n2','Hòa mốc sau khi cập nhật.'),test('4\n1 2\n8 2\n7 4\n9 2','25 10\n3','Chọn mã nhỏ nhất ở đỉnh.')]
};
function normalize(raw){if(typeof raw!=='string')throw Error('Cần nhập văn bản.');return raw.replace(/\r\n/g,'\n').replace(/\r/g,'\n').replace(/\n$/,'');}
function bracketScene(v){
 let a=shell('KHO VỞ · HAI MỐC NGUYÊN THÙNG','Chọn hai bội kẹp sát số lượng cần; 0 thùng cũng là bội.',C.blue);
 const N=v.N,K=v.K,lo=v.du===undefined?null:N-v.du,hi=v.du===undefined?null:v.du===0?N:lo+K;
 a+=chip(24,65,190,'NHU CẦU N',N,C.blue)+chip(225,65,190,'MỖI THÙNG K',K,C.gold)+chip(426,65,190,'SỐ DƯ',v.du??'…',C.teal);
 a+=r(24,125,592,149,C.paper,C.line,12)+t(40,144,'TRỤC BỘI CỤC BỘ · KHOẢNG CÁCH ĐÚNG TỈ LỆ',11,C.sub);
 if(lo===null){a+=t(320,201,'Tính phần dư để xác định hai mốc.',15,C.sub,'middle')}
 else if(lo===hi){a+=ln(77,196,563,196,C.line,3)+circle(320,196,8,C.teal)+t(320,177,'N = '+N,14,C.teal,'middle')+t(320,225,'Bội dưới và trên trùng nhau',13,C.teal,'middle')+t(320,249,'Chia hết cho K',12,C.sub,'middle');}
 else {const x=77,w=486,mid=x+w*v.du/K;a+=ln(x,196,x+w,196,C.line,3)+path(`M ${x} 196 H ${mid}`,C.blue,5)+path(`M ${mid} 196 H ${x+w}`,C.gold,5)+circle(x,196,7,C.blue)+circle(x+w,196,7,C.gold)+ln(mid,165,mid,216,C.teal,1.8,'3 3')+circle(mid,196,5,C.teal)+t(Math.max(103,Math.min(537,mid)),162,'N = '+N,12,C.teal,'middle')+t(x,225,'Dưới: '+(v.duoi??'…'),12,C.blue)+t(x+w,225,'Trên: '+(v.tren===hi?v.tren:'…'),12,C.gold,'end')+t(x,251,'Thiếu '+v.du,12,C.blue)+t(x+w,251,'Thừa '+(K-v.du),12,C.gold,'end');}
 return a+strip(v.du===undefined?'Một thùng có đúng K quyển, không mua lẻ khi chọn bội.':v.du===0?'Hai mốc bằng N vì không còn số dư.':'Chỉ vẽ khoảng giữa hai bội liền nhau; không liệt kê tất cả.',C.blue);
}
const SH017={
 metric:{key:'duoi',label:'Bội dưới sát N'},hook:'Một phép chia lấy dư đủ tìm hai bội gần N, không cần dò đến 10¹⁴.',
 concept:[{title:'Bội và số dư',text:'N = q×K+r, với 0≤r<K. Bội dưới là q×K=N−r; kể cả khi q=0.'},{title:'Bội trên',text:'Nếu r>0, bội liền sau bội dưới lớn hơn N là (q+1)×K. Nếu r=0 hai mốc trùng N.'},{title:'Số lớn không cần lặp',text:'Giới hạn 10¹⁴ rất lớn. Phép chia lấy dư, cộng và trừ cho kết quả trực tiếp trong số bước cố định.'}],
 strategy:[{title:'Lấy số dư',formula:'du = N % K',text:'Đọc N và K trên hai dòng; tìm phần lẻ chưa đủ thùng.'},{title:'Bội dưới',formula:'duoi = N-du',text:'Bỏ phần lẻ. Nếu N<K, kết quả 0.'},{title:'Bội trên',formula:'tren = duoi + K (nếu du > 0)',text:'Nếu chia hết giữ nguyên N, nếu không cộng đúng một thùng; in hai dòng.'}],
 python:`N = int(input())
K = int(input())
du = N % K
duoi = N-du
tren = duoi
if du > 0:
    tren = duoi+K
print(duoi)
print(tren)`,
 parse(raw){const l=normalize(raw).split('\n');if(l.length!==2)throw Error('Cần đúng hai dòng.');return l.map(s=>read(s,[[1,100000000000000]])[0]);},
 trace([N,K]){const v={N,K},frames=[],add=(line,title,detail)=>frames.push(frame(line,title,detail,v,bracketScene(v)));
 add(2,'Đọc N và K',`Cần ${N} quyển; mỗi thùng ${K} quyển.`);v.du=N%K;add(3,'Lấy số dư',`${N} % ${K} = ${v.du}.`);v.duoi=N-v.du;add(4,'Bội dưới',`${N} − ${v.du} = ${v.duoi}.`);v.tren=v.duoi;add(5,'Tạm lấy bội dưới', 'Đặt tren bằng duoi.');if(v.du>0){v.tren=v.duoi+K;add(7,'Thêm đúng một thùng',`${v.duoi} + ${K} = ${v.tren}.`);}else add(6,'Không cần thêm','Dư bằng 0 nên giữ nguyên.');
 add(8,'In bội dưới',String(v.duoi));v.output=v.duoi+'\n'+v.tren;add(9,'In bội trên',String(v.tren));return {output:v.output,frames};},
 quiz:[{prompt:'N=3, K=5: bội dưới là?',answer:'0',why:'0=0×5 và 0≤3.'},{prompt:'N=20, K=5: bội trên?',answer:'20',why:'N đã chia hết.'},{prompt:'N=25,K=6: số dư?',answer:'1',why:'25=4×6+1.'}],
 mistake:{wrong:'tren = duoi+K',why:'Cộng K vô điều kiện khiến bội trên vượt N dù N đã chia hết.',input:'20\n5',wrongOutput:'20\n25'},
 challenge:test('99999999999999\n100000000000000','0\n100000000000000','N<K dù rất lớn.'),
 tests:[test('25\n6','24\n30','Ví dụ gốc.'),test('100\n7','98\n105','Ví dụ gốc.'),test('1\n1','1\n1','Hai mốc trùng.'),test('3\n5','0\n5','N nhỏ hơn K.'),test('20\n5','20\n20','Chia hết.'),test('100000000000000\n100000000000000','100000000000000\n100000000000000','Cả hai tối đa.'),test('100000000000000\n99999999999999','99999999999999\n199999999999998','Bội trên vượt giới hạn đầu vào vẫn hợp lệ.'),test('99999999999999\n100000000000000','0\n100000000000000','Bội dưới 0.'),test('100000000000000\n1','100000000000000\n100000000000000','Mỗi đơn vị là bội.'),test('17\n8','16\n24','Chỉ dư 1.')]
};
function digitScene(v){
 let a=shell('VƯỜN HOA · BẬC CHỮ SỐ','So từng cặp đứng cạnh nhau; bằng nhau cũng không tăng.',C.violet),S=v.S,i=v.i??0,checked=v.checked??0,failed=v.ok===false;
 a+=chip(24,65,190,'ĐỘ DÀI XÂU',S.length,C.blue)+chip(225,65,190,'CẶP ĐÃ XÉT',checked,C.gold)+chip(426,65,190,'TRẠNG THÁI',failed?'NO':checked===S.length-1?'YES':'Đang xét',failed?C.red:C.teal);
 a+=r(24,125,592,149,C.paper,C.line,12)+t(40,144,'SỔ CHỮ SỐ · BẬC CAO THEO GIÁ TRỊ',11,C.sub);
 const display=Math.min(S.length,10),start=display===S.length?0:Math.max(0,Math.min(S.length-display,i-6)),w=52;
 for(let j=start;j<start+display;j++){const k=j-start,d=Number(S[j]),x=50+k*w,y=218-d*5,active=j===i||j===i-1,fill=active?(failed? '#f2dce0':C.mint):C.sky,col=active?(failed?C.red:C.teal):C.blue;
 a+=r(x,y,42,24,fill,col,6)+t(x+21,y+16,S[j],14,col,'middle')+t(x+21,256,j+1,10,C.sub,'middle');if(j>start&&j<=checked){const p=Number(S[j-1]);a+=path(`M ${x-10} ${218-p*5+12} L ${x} ${y+12}`,j===i&&failed?C.red:C.teal,2);}}
 if(S.length>display)a+=t(592,256,'…',13,C.sub,'end');
 return a+strip(failed?`Cặp ${i}–${i+1}: ${S[i-1]} không nhỏ hơn ${S[i]} → dừng.`:checked===S.length-1?'Mọi cặp đều tăng nghiêm ngặt → YES.':S.length>display?`Hiện 10/${S.length} chữ số; phần còn lại chưa xét.`:'Chỉ tăng khi chữ số sau lớn hơn chữ số trước.',failed?C.red:C.violet);
}
const CS138={
 metric:{key:'checked',label:'Số cặp đã kiểm'},hook:'Tìm ngay cặp kề không tăng; nếu không có, in YES.',
 concept:[{title:'Xâu không phải số nguyên',text:'Giữ từng chữ số, kể cả 0 đầu xâu. Trong các ký tự 0–9, thứ tự chữ số cũng là thứ tự ký tự.'},{title:'Cặp kề phải tăng chặt',text:'Từ trái sang phải, mỗi chữ số sau phải lớn hơn chữ số trước. Hai chữ số bằng nhau là sai.'},{title:'Dừng khi gặp lỗi',text:'Một cặp sai đủ kết luận NO. Vì chỉ có 10 chữ số, xâu dài hơn 10 không thể tăng nghiêm ngặt.'}],
 strategy:[{title:'Đọc xâu giữ nguyên',formula:'S = input()',text:'Không đổi S thành int để giữ cả 0 đầu.'},{title:'So sánh từng cặp',formula:'if S[i] <= S[i-1]:',text:'Duyệt i từ 1 đến len(S)−1. Nếu chữ sau nhỏ hơn hoặc bằng, đặt ok=False và break.'},{title:'Kết luận',formula:'if ok: print("YES")',text:'Chỉ in YES khi tất cả đều tăng. Ngược lại in NO.'}],
 python:`S = input()
ok = True
for i in range(1,len(S)):
    if S[i] <= S[i-1]:
        ok = False
        break
if ok:
    print("YES")
else:
    print("NO")`,
 parse(raw){const S=normalize(raw);if(!/^\d{2,100}$/.test(S))throw Error('Cần xâu 2–100 chữ số, không bỏ 0 đầu.');return S;},
 trace(S){const v={S,checked:0},frames=[],add=(line,title,detail)=>frames.push(frame(line,title,detail,v,digitScene(v)));add(1,'Đọc xâu',`Xâu dài ${S.length} chữ số.`);v.ok=true;add(2,'Giả sử tăng','Đặt ok=True, kiểm từ trái sang phải.');
 for(let i=1;i<S.length;i++){v.i=i;v.checked=i;const bad=S[i]<=S[i-1];if(bad)v.ok=false;add(bad?5:4,'Xét cặp '+i+'–'+(i+1),`${S[i-1]} ${bad?'≥':'<'} ${S[i]}.`);if(bad){add(6,'Dừng ngay','Một cặp sai đủ kết luận NO.');break;}}
 v.output=v.ok?'YES':'NO';add(v.ok?8:10,'In kết quả',v.output);return {output:v.output,frames};},
 quiz:[{prompt:'Xâu 0129 có tăng không?',answer:'YES',why:'0<1<2<9.'},{prompt:'Xâu 112 có tăng không?',answer:'NO',why:'1 không nhỏ hơn 1.'},{prompt:'Với 091, cần xét mấy cặp trước khi kết luận?',answer:'2',why:'0<9 đúng, 9<1 sai.'}],
 mistake:{wrong:'if S[i] < S[i-1]:',why:'Bỏ sót trường hợp hai chữ số bằng nhau.',input:'11',wrongOutput:'YES'},
 challenge:test('0123456789','YES','Tăng chặt đủ 10 chữ số.'),
 tests:[test('12','YES','Ví dụ gốc.'),test('21','NO','Ví dụ gốc.'),test('00','NO','Hai số 0 bằng nhau.'),test('01','YES','Giữ số 0 đầu.'),test('10','NO','Giảm ở cuối.'),test('123345','NO','Bằng nhau ở giữa.'),test('0123456789','YES','Tăng đủ mười chữ số.'),test('01234567890','NO','Tăng đủ rồi quay về 0.'),test('1234567899','NO','Bằng ở cuối.'),test('13579','YES','Không cần liên tiếp.'),test('1'.repeat(100),'NO','Độ dài lớn nhất, sai ngay cặp đầu.')]
};
const lessons={TT085,SH017,CS138};if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);})(globalThis);
