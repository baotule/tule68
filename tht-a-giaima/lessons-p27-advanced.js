/* GIẢI MÃ Bảng A · Trang 27 · XK139 / TG029; Motion UI 4+ · SVG trạng thái thật */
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
function shiftScene(v){
 let a=shell('VÒNG CHỮ · CÙNG MỘT BƯỚC DỊCH','Mỗi chữ tiến vòng theo thứ tự A…Z; sau Z quay lại A.',C.violet);
 a+=r(24,65,283,208,C.paper,C.line,12)+r(318,65,298,208,C.paper,C.line,12)+t(39,83,'BẢNG CHỮ CÁI VÒNG',11,C.sub)+t(333,83,'ĐỐI CHIẾU CẶP CHỮ',11,C.sub);
 const cx=167,cy=177,rad=77,idx=v.i??0,from=v.S.charCodeAt(idx)-65,to=v.T.charCodeAt(idx)-65,pt=(i,R=rad)=>[cx+R*Math.cos(2*Math.PI*i/26-Math.PI/2),cy+R*Math.sin(2*Math.PI*i/26-Math.PI/2)];
 a+=circle(cx,cy,rad,'#f4f5fb',C.line)+t(cx,172,v.buoc===undefined?'?':v.buoc+' bước',21,C.violet,'middle')+t(cx,191,'Tiến trên vòng',10,C.sub,'middle');
 if(v.buoc!==undefined&&v.buoc>0){const p=pt(from,rad-15),q=pt(to,rad-15);a+=path(`M ${p[0]} ${p[1]} A ${rad-15} ${rad-15} 0 ${v.buoc>13?1:0} 1 ${q[0]} ${q[1]}`,C.teal,4);}
 for(let i=0;i<26;i++){const[x,y]=pt(i),both=i===from&&i===to,selected=i===from||i===to,col=both?C.teal:i===from?C.blue:i===to?C.gold:C.sky;a+=circle(x,y,8,col,selected?'#fff':C.line)+t(x,y+3.1,String.fromCharCode(65+i),9.5,selected?'#fff':C.ink,'middle');}
 const begin=Math.min(Math.max(0,idx-3),Math.max(0,v.S.length-6)),end=Math.min(v.S.length,begin+6);
 for(let j=begin;j<end;j++){const x=333+(j-begin)*45,y=101,checked=j<(v.checked??0),is=j===idx;a+=t(x+19,y-4,j+1,10,C.sub,'middle')+r(x,y,38,30,is?C.blue:C.sky,is?C.blue:C.line,6)+t(x+19,y+20,v.S[j],17,is?'#fff':C.blue,'middle')+ln(x+19,y+31,x+19,y+48,checked?C.teal:C.line,2,checked?'':'2 3')+r(x,y+49,38,30,is?C.gold:C.sand,is?C.gold:C.line,6)+t(x+19,y+69,v.T[j],17,is?'#fff':C.gold,'middle');if(checked)a+=path(`M ${x+13} ${y+87} l 4 4 l 8 -9`,C.teal,2);}
 a+=t(333,205,'Đã kiểm: '+(v.checked??0)+' / '+v.S.length,13,C.teal)+t(333,229,'Cặp đang xét: '+v.S[idx]+' → '+v.T[idx],13,C.ink)+t(333,250,v.buoc===undefined?'Chưa tính bước.':v.S.length>6?'Hiện tối đa 6 cặp; phần dài được gộp.':'Các cặp đã kiểm cùng bước dịch.',10,C.sub);
 return a+strip(v.checked===v.S.length?'Tất cả cặp chữ đều cùng bước dịch: '+v.buoc+'.':v.buoc!==undefined?'Lấy bước từ cặp đầu rồi kiểm các cặp còn lại.':'Màu xanh lam là chữ gốc; vàng là chữ đích.',C.violet);
}
const XK139={
 metric:{key:'buoc',label:'Bước dịch tiến'},hook:'Đổi chữ A đến Z thành 0 đến 25, lấy hiệu vòng của cặp đầu và kiểm toàn bộ xâu.',
 concept:[{title:'Vòng 26 chữ',text:'A có chỉ số 0, Z có chỉ số 25. Tiến sau Z sẽ trở lại A; vì vậy Z→A là tiến 1 bước.'},{title:'Hiệu vòng',text:'Chỉ số chữ đích trừ chỉ số chữ gốc, cộng 26 rồi lấy dư cho 26. Kết quả luôn từ 0 đến 25.'},{title:'Cùng một bước',text:'Đề bảo đảm mọi cặp có cùng bước dịch. Chỉ cần cặp đầu để xác định; kiểm các cặp khác để hiểu quy tắc và xác nhận dữ liệu.'}],
 strategy:[{title:'Đọc hai xâu',formula:'S=input(); T=input()',text:'Hai xâu in hoa, bằng độ dài, không có khoảng trắng.'},{title:'Tính bước',formula:'buoc = (ord(T[0])-ord(S[0])+26)%26',text:'Mã chữ cái tăng liên tiếp; cộng 26 để hiệu không âm rồi chia lấy dư.'},{title:'Xác nhận và in',formula:'if ok: print(buoc)',text:'Kiểm mỗi cặp có cùng bước. Đề chỉ cho dữ liệu đúng nên luôn có kết quả.'}],
 python:`S = input()
T = input()
buoc = (ord(T[0])-ord(S[0])+26)%26
ok = True
for i in range(1,len(S)):
    if (ord(T[i])-ord(S[i])+26)%26 != buoc:
        ok = False
if ok:
    print(buoc)`,
 parse(raw){const l=norm(raw).split('\n');if(l.length!==2||l.some(s=>!/^[A-Z]{1,30}$/.test(s))||l[0].length!==l[1].length)throw Error('Cần hai dòng chữ hoa A–Z, cùng độ dài 1–30.');const [S,T]=l,d=(T.charCodeAt(0)-S.charCodeAt(0)+26)%26;if([...S].some((c,i)=>(T.charCodeAt(i)-S.charCodeAt(i)+26)%26!==d))throw Error('Hai xâu không dùng cùng một bước dịch như đề bảo đảm.');return [S,T];},
 trace([S,T]){const v={S,T,checked:0},frames=[],add=(line,title,detail)=>frames.push(frame(line,title,detail,v,shiftScene(v)));add(2,'Đọc hai xâu',`Độ dài ${S.length}; các chữ hoa A…Z.`);v.i=0;v.buoc=(T.charCodeAt(0)-S.charCodeAt(0)+26)%26;v.checked=1;add(3,'Tính bước từ cặp đầu',`${S[0]} → ${T[0]}: ${v.buoc} bước tiến.`);v.ok=true;add(4,'Bắt đầu xác nhận','Cặp đầu xác định bước; kiểm lần lượt các cặp còn lại.');
 const stride=S.length<=9?1:Math.ceil((S.length-1)/9);for(let lo=1;lo<S.length;lo+=stride){const hi=Math.min(S.length,lo+stride);for(let j=lo;j<hi;j++){v.i=j;v.ok=v.ok&&(T.charCodeAt(j)-S.charCodeAt(j)+26)%26===v.buoc;}v.checked=hi;add(6,stride===1?'Xét cặp '+hi:`Gộp cặp ${lo+1}–${hi}`,`Cặp cuối ${S[hi-1]}→${T[hi-1]}; ${hi-lo} cặp đều có bước ${v.buoc}.`);}
 v.output=String(v.buoc);add(9,'In số bước',v.output);return {output:v.output,frames};},
 quiz:[{prompt:'Nếu chữ gốc và chữ đích giống nhau thì tiến mấy bước?',answer:'0',why:'Chữ đang ở đúng vị trí.'},{prompt:'Phép chia lấy dư cho bao nhiêu để quay vòng A…Z?',answer:'26',why:'Có đúng 26 chữ cái.'},{prompt:'Nếu Y tiến 4 bước trên vòng thì tới chữ gì?',answer:'C',why:'Y→Z→A→B→C.'}],
 mistake:{wrong:'buoc = ord(T[0])-ord(S[0])',why:'Không xử lý việc quay vòng từ Z về A nên có thể ra số âm.',input:'Z\nA',wrongOutput:'-25'},
 challenge:test('XYZABC\nCDEFGH','5','Qua Z quay về A, cùng bước 5.'),
 tests:[test('ABC\nBCD','1','Ví dụ gốc.'),test('ABC\nDEF','3','Ví dụ gốc.'),test('A\nA','0','Không dịch.'),test('Z\nA','1','Quay vòng.'),test('A\nZ','25','Bước lớn nhất.'),test('ZZZ\nAAA','1','Cùng chữ nhiều lần.'),test('HELLO\nHELLO','0','Hai xâu nguyên nhau.'),test('XYZABC\nCDEFGH','5','Qua điểm nối.'),test('ABCDEFGHIJKLMNOPQRSTUVWXYZABCD\nABCDEFGHIJKLMNOPQRSTUVWXYZABCD','0','Độ dài tối đa 30.'),test('ZAB\nYZA','25','Dịch tiến 25 tương đương lùi 1.')]
};
function recordScene(v){
 let a=shell('TRẠM CẢM BIẾN · CÁC MỐC GHI','Ghi tại giây 0, rồi mỗi K giây; không vượt thời gian hoạt động.',C.blue);
 a+=chip(24,65,190,'THỜI GIAN (GIÂY)',v.tong_giay??'…',C.blue)+chip(225,65,190,'CHU KỲ K (GIÂY)',v.K,C.gold)+chip(426,65,190,'BẢN GHI',v.so_ban??'…',C.teal);
 a+=r(24,123,592,86,C.paper,C.line,12)+t(39,140,'TRỤC THỜI GIAN TỪ KHỞI ĐỘNG ĐẾN KẾT THÚC',11,C.sub);
 const x=42,w=556,y=170;a+=ln(x,y,x+w,y,C.line,3)+circle(x,y,6,C.blue)+t(x,192,'0 · Ghi đầu',11,C.blue)+t(x+w,192,v.tong_giay===undefined?'Hết D ngày':String(v.tong_giay)+' giây',11,C.sub,'end');
 if(v.q!==undefined){const max=v.tong_giay,last=v.q*v.K,pos=x+w*last/max;a+=path(`M ${x} ${y} H ${pos}`,C.teal,4);if(v.q<=10){for(let j=1;j<=v.q;j++)a+=circle(x+w*j*v.K/max,y,4,C.teal);}else{for(const j of [1,2,v.q-1,v.q])a+=circle(x+w*j*v.K/max,y,4,C.teal);a+=t(320,160,'… gộp '+(v.q-4)+' mốc ở giữa …',10,C.sub,'middle');}a+=circle(pos,y,6,C.teal);if(v.du!==undefined&&v.du>0)a+=path(`M ${pos} ${y} H ${x+w}`,C.gold,4);}
 a+=r(24,216,592,58,C.paper,C.line,12)+t(39,233,'PHÓNG ĐẠI ĐOẠN DƯ SAU MỐC CUỐI',11,C.sub);
 if(v.du!==undefined){const bx=40,bw=558,part=bw*v.du/v.K;a+=ln(bx,249,bx+bw,249,C.line,3)+path(`M ${bx} 249 H ${bx+part}`,C.gold,4)+circle(bx+part,249,5,C.gold)+t(bx,266,'Dư '+v.du+' giây',11,C.gold)+t(bx+bw,266,'Một chu kỳ '+v.K+' giây',11,C.sub,'end');}
 else a+=t(320,259,'Chưa xác định số giây dư.',13,C.sub,'middle');
 return a+strip(v.so_ban===undefined?'Mốc 0 luôn được ghi đúng một lần.':v.du===undefined?`${v.q} khoảng thời gian đầy + bản ghi tại 0.`:v.du===0?'Mốc ghi cuối trùng thời điểm kết thúc; số dư bằng 0.':`Mốc ghi cuối ở giây ${v.q*v.K}; còn dư ${v.du} giây.`,C.blue);
}
const TG029={
 metric:{key:'so_ban',label:'Số bản ghi nhật ký'},hook:'Đếm số khoảng đầy K giây, cộng bản ghi lúc 0; phần dư là thời gian sau mốc cuối.',
 concept:[{title:'Đổi ngày sang giây',text:'Mỗi ngày có 86400 giây. D ngày có tổng D×86400 giây.'},{title:'Ghi cả lúc khởi động',text:'Nếu q khoảng K giây trọn vẹn, có q+1 mốc ghi: 0,K,…,qK. Khi chưa đủ K vẫn có một bản ghi tại 0.'},{title:'Phần thời gian lẻ',text:'Mốc cuối là qK, số giây dư bằng tổng giây trừ qK, tức tổng giây % K.'}],
 strategy:[{title:'Tính thời lượng',formula:'tong_giay = D*86400',text:'Dùng đơn vị giây cho toàn bộ phép tính.'},{title:'Đếm mốc',formula:'q = tong_giay//K; so_ban=q+1',text:'Chia lấy nguyên để đếm khoảng đầy, cộng 1 cho mốc 0.'},{title:'Tính dư và in',formula:'du = tong_giay%K',text:'In số bản ghi và số giây dư trên hai dòng.'}],
 python:`D,K = map(int,input().split())
tong_giay = D*86400
q = tong_giay//K
so_ban = q+1
du = tong_giay%K
print(so_ban)
print(du)`,
 parse(raw){return read(raw,[[1,1e9],[1,1e6]]);},
 trace([D,K]){const v={D,K},frames=[],add=(line,title,detail)=>frames.push(frame(line,title,detail,v,recordScene(v)));add(1,'Đọc ngày và chu kỳ',`${D} ngày, ghi mỗi ${K} giây.`);v.tong_giay=D*86400;add(2,'Đổi ra giây',`${D} × 86400 = ${v.tong_giay}.`);v.q=Math.floor(v.tong_giay/K);add(3,'Đếm khoảng đầy',`${v.tong_giay} // ${K} = ${v.q}.`);v.so_ban=v.q+1;add(4,'Tính cả bản ghi 0',`${v.q} + 1 = ${v.so_ban}.`);v.du=v.tong_giay%K;add(5,'Tính giây dư',`${v.tong_giay} % ${K} = ${v.du}.`);add(6,'In số bản ghi',String(v.so_ban));v.output=v.so_ban+'\n'+v.du;add(7,'In số giây dư',String(v.du));return {output:v.output,frames};},
 quiz:[{prompt:'Một ngày bằng bao nhiêu giây?',answer:'86400',why:'24×60×60.'},{prompt:'Tại sao số bản ghi bằng số khoảng đầy cộng 1?',answer:'Vì có bản ghi ở giây 0',why:'Ngay lúc khởi động cảm biến đã ghi.'},{prompt:'Nếu bản ghi cuối trùng giờ kết thúc thì giây dư bằng bao nhiêu?',answer:'0',why:'Không còn thời gian lẻ.'}],
 mistake:{wrong:'so_ban = tong_giay//K',why:'Quên bản ghi tại giây 0.',input:'1 5000',wrongOutput:'17\n1400'},
 challenge:test('1000000000 1000000','86400001\n0','Chia hết ở giới hạn lớn.'),
 tests:[test('1 5000','18\n1400','Ví dụ gốc.'),test('2 3600','49\n0','Ví dụ gốc.'),test('1 86400','2\n0','Mốc 0 và mốc kết thúc.'),test('1 86401','1\n86400','Chỉ mốc 0.'),test('1 1000000','1\n86400','K tối đa lớn hơn thời lượng.'),test('1 1','86401\n0','Mỗi giây một bản ghi.'),test('1 86399','2\n1','Còn dư một giây.'),test('1000000000 1','86400000000001\n0','Số bản ghi lớn nhất.'),test('1000000000 1000000','86400001\n0','D,K tối đa.'),test('1 7','12343\n6','Chu kỳ 7 giây.')]
};
const lessons={XK139,TG029};if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);})(globalThis);
