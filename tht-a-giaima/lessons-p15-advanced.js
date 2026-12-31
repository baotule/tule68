(function(root){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const txt=(x,y,v,size=16,color='#234b63',anchor='start',weight=700)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" font-size="${size}" font-weight="${weight}">${esc(v)}</text>`;
const rect=(x,y,w,h,fill,stroke='none',r=0)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
const bg=(title,sub)=>rect(0,0,640,320,'#edf5fa','none',20)+txt(24,30,title,20)+txt(24,51,sub,13,'#4c6a83');
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const fix=(input,output,why)=>({input,output,why});
const deleteCode=`S1 = input().strip()
S2 = input().strip()
dem1 = [0]*26
dem2 = [0]*26
for ch in S1:
    dem1[ord(ch)-ord('a')] += 1
for ch in S2:
    dem2[ord(ch)-ord('a')] += 1
ans = 0
for i in range(26):
    ans += abs(dem1[i]-dem2[i])
print(ans)`;
function freqScene(n1,n2,p1,p2,dem1,dem2,active,phase,ans){
 let s=bg('Cân bằng tần suất hai dải chữ','Đảo chữ chỉ cần cùng số lần xuất hiện mỗi chữ, không cần cùng thứ tự.');
 s+=rect(24,65,286,34,'#dbeafa','none',8)+txt(36,86,`ĐÃ ĐẾM S1: ${p1}/${n1}`,13,'#286a96');
 s+=rect(330,65,286,34,'#fae8bc','none',8)+txt(342,86,`ĐÃ ĐẾM S2: ${p2}/${n2}`,13,'#896720');
 const w=42;for(let i=0;i<26;i++){const x=24+(i%13)*46,y=111+Math.floor(i/13)*61,ch=String.fromCharCode(97+i),hl=i===active;
  s+=`<g data-letter="${i}" data-count1="${dem1[i]}" data-count2="${dem2[i]}">`+rect(x,y,w,55,hl?'#e5f3e8':'#fff',hl?'#68a88d':'#b9cfda',7)+txt(x+w/2,y+14,ch,13,'#426d80','middle',800);
  s+=rect(x+3,y+19,w-6,15,'#d8e9f8','none',4)+txt(x+w/2,y+30,dem1[i],String(dem1[i]).length>4?8.5:11,'#30668e','middle',800);
  s+=rect(x+3,y+36,w-6,15,'#f7e6be','none',4)+txt(x+w/2,y+47,dem2[i],String(dem2[i]).length>4?8.5:11,'#8a6828','middle',800)+'</g>';
 }
 s+=rect(24,241,592,61,'#fff','#bfd7df',11);
 const current=active<0?'…':String.fromCharCode(97+active),delta=active<0?0:Math.abs(dem1[active]-dem2[active]);
 s+=txt(36,258,phase==='compare'?'CHỮ ĐANG SO':'TẦN SUẤT THẬT',11,'#52768a')+txt(36,287,phase==='compare'?`${current}: | ${dem1[active]} − ${dem2[active]} | = ${delta}`:phase==='done'?'Đã so hết 26 chữ.':'Cộng 1 vào đúng ô chữ cái.',17,'#326d7d');
 s+=txt(604,258,'SỐ PHÉP XÓA ÍT NHẤT ĐÃ TÍNH',10,'#4f7a6c','end')+txt(604,289,ans===null?'…':ans,24,'#226d59','end',800);
 if(phase==='compare')s+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M 288 282 Q 321 299 354 282" fill="none" stroke="#31977d" stroke-width="2.5" stroke-linecap="round"/>`;
 s+=txt(24,315,'Xanh lam = tần suất S1 · vàng = S2; mọi ô là số lần thật.',10,'#52758b');
 return s;
}
const XK028={
 metric:{key:'ans',label:'Tổng phép xóa ít nhất'},
 hook:'Đếm từng loại chữ ở hai dải, giữ phần xuất hiện chung và xóa đúng số dư của mỗi chữ.',
 concept:[{title:'Đảo chữ không xét thứ tự',text:'Hai xâu có thể khác thứ tự nhưng là đảo chữ nếu mỗi chữ cái xuất hiện đúng số lần như nhau.'},{title:'Giữ phần chung lớn nhất',text:'Với một chữ, giữ tối đa min(dem1[i],dem2[i]) ở mỗi xâu. Phần dư thuộc xâu có nhiều hơn phải xóa.'},{title:'Cộng số dư từng chữ',text:'Cần xóa |dem1[i]−dem2[i]| cho mỗi chữ. Các chữ khác không thể bù cho nhau; cộng 26 độ lệch là ít nhất.'}],
 strategy:[{title:'Bảng 26 ô',formula:'dem1=[0]*26; dem2=[0]*26',text:"Mỗi ô ứng với a…z. ord(ch)-ord('a') đổi chữ cái thành vị trí 0…25."},{title:'Đếm từng xâu',formula:"dem1[ord(ch)-ord('a')] += 1",text:'Duyệt từng ký tự ở mỗi xâu, tăng đúng ô (tương tự dem2). Không cần sắp xếp xâu.'},{title:'Cộng độ lệch',formula:'ans += abs(dem1[i]-dem2[i])',text:'So từng ô tần suất; chữ nào nhiều hơn thì xóa phần dư đúng bằng độ lệch. In ans.'}],
 python:deleteCode,parse(raw){const s=String(raw).replace(/\r?\n$/,''),lines=s.split(/\r?\n/);if(lines.length!==2||lines.some(x=>x.length<1||x.length>100000||/[^a-z]/.test(x)))throw Error('Nhập hai xâu trên hai dòng, mỗi xâu 1–100000 chữ cái thường a–z.');return lines;},
 trace([S1,S2]){const a=Array(26).fill(0),b=Array(26).fill(0),frames=[];let p1=0,p2=0,ans=null;
 const mk=(line,title,detail,active,phase,vars)=>frame(line,title,detail,{p1,p2,ans:ans===null?'Chưa tính':ans,...vars},freqScene(S1.length,S2.length,p1,p2,a,b,active,phase,ans));
 frames.push(mk(4,'Khởi tạo hai bảng','Hai mảng 26 ô đều bằng 0.',-1,'count',{}));
 for(const [S,arr,which,line] of [[S1,a,1,6],[S2,b,2,8]]){
  let prev=-1;const stride=Math.max(1,Math.ceil(S.length/16));
  for(let j=0;j<S.length;j++){const ch=S[j],i=ch.charCodeAt(0)-97;arr[i]++;if(which===1)p1=j+1;else p2=j+1;
   if(S.length<=12||j<6||j===S.length-1||j%stride===stride-1){const gap=j-prev-1;frames.push(mk(line,`Tăng ô ${ch} của S${which}`,(gap>0?`Đã đếm chính xác ${gap} ký tự giữa các mốc (gộp hiển thị). `:'')+`Đọc chữ ${ch}, tần suất S${which} tại ô ${i} tăng thành ${arr[i]}.`,i,'count',{ch,i,'Tần suất chữ':arr[i]}));prev=j;}
  }
 }
 ans=0;frames.push(mk(9,'Chuẩn bị tính độ lệch','Cả hai bảng đã đếm xong. Bắt đầu ans=0.',-1,'count',{}));
 for(let i=0;i<26;i++){const diff=Math.abs(a[i]-b[i]);ans+=diff;frames.push(mk(11,'So chữ '+String.fromCharCode(97+i),`Tần suất ${a[i]} và ${b[i]}; chênh lệch ${diff}. `+(a[i]>b[i]?`Xóa ${diff} chữ ở S1.`:b[i]>a[i]?`Xóa ${diff} chữ ở S2.`:'Không cần xóa chữ này.'),i,'compare',{i,ch:String.fromCharCode(97+i),'dem1[i]':a[i],'dem2[i]':b[i],diff}));}
 const output=String(ans);frames.push(mk(12,'In số phép xóa',`Đã so đủ 26 chữ, tổng phép xóa ít nhất ${ans}. Hai phần cố giữ có cùng tần suất.`,-1,'done',{output}));return {output,frames};
 },
 quiz:[{prompt:'Ví dụ 1, chữ a xuất hiện bao nhiêu lần trong S1?',answer:'2',why:'danang có hai chữ a.'},{prompt:'Chữ n có tần suất 2 và 0; phải xóa bao nhiêu chữ n?',answer:'2',why:'Giữ phần chung 0, xóa 2 chữ n ở S1.'},{prompt:'Tổng số phép xóa ít nhất của ví dụ 1?',answer:'5',why:'Xóa n,n,g từ S1 và l,t từ S2.'}],
 mistake:{wrong:'Chỉ lấy abs(len(S1)-len(S2)).',why:'Cùng độ dài vẫn có thể khác chữ. Xâu ab và cd đều dài 2 nhưng không có chữ chung; phải xóa hết 4 chữ.',input:'ab\ncd',wrongOutput:'0'},
 challenge:{input:'abbaa\nbbccc',output:'6',why:'Giữ hai chữ b ở mỗi xâu, xóa ba chữ a và ba chữ c.'},
 tests:[fix('danang\ndalat','5','Ví dụ gốc.'),fix('sontra\ntran','2','Ví dụ gốc.'),fix('a\na','0','Cùng một chữ.'),fix('a\nb','2','Không có chữ chung.'),fix('abc\ncba','0','Thứ tự khác, cùng tần suất.'),fix('aaaa\naa','2','Chỉ xóa phần dư.'),fix('ab\ncd','4','Cùng độ dài, khác mọi chữ.'),fix('abbaa\nbbccc','6','Nhiều chữ dư.'),fix('a'.repeat(100000)+'\n'+'a'.repeat(100000),'0','Giới hạn, cùng toàn chữ a.'),fix('a'.repeat(100000)+'\n'+'b'.repeat(100000),'200000','Giới hạn hai xâu rời nhau.') ]
};
const cycleCode=`A,B,T = map(int,input().split())
C = A+B
q = T//C
r = T%C
chay = q*A+min(r,A)
nghi = T-chay
print(chay,nghi)`;
function timeScene(A,B,T,C,q,r,chay,nghi,stage){
 let s=bg('Máy bơm chạy và nghỉ theo chu kỳ','Bắt đầu ở giây 1 bằng pha chạy; mỗi giây thuộc đúng một pha.');
 const x=36,width=568,aW=width*A/C,bW=width*B/C;
 s+=rect(24,65,592,89,'#fff','#bed6df',12)+txt(36,83,`CHU KỲ CHUẨN · ${C} giây`,12,'#52768a')+rect(x,94,aW,28,'#69bfa9','none',4)+rect(x+aW,94,bW,28,'#e9bc60','none',4);
 s+=txt(36,140,`Chạy A=${A} giây`,13,'#227b67')+txt(604,140,`Nghỉ B=${B} giây`,13,'#997025','end');
 s+=rect(24,166,286,85,'#dbeee7','none',11)+txt(36,184,'CHU KỲ TRỌN VẸN',11,'#4f786d')+txt(36,210,stage>=1?q:'…',String(q).length>10?15:21,'#256e5c', 'start',800);
 s+=txt(36,235,stage>=1?`Chạy ${q*A} · nghỉ ${q*B}`:'Chưa chia T cho C.',String(q*A).length+String(q*B).length>18?11:13,'#487a6f');
 s+=rect(330,166,286,85,'#f9e8bf','none',11)+txt(342,184,'PHẦN DƯ CỦA CHU KỲ',11,'#886b2b')+txt(342,210,stage>=2?r:'…',String(r).length>10?15:21,'#87661e','start',800);
 if(stage>=2){const x2=342,w2=261,run=Math.min(r,A),rest=r-run;s+=rect(x2,217,w2,12,'#eeeade','none',6)+rect(x2,217,w2*run/C,12,'#69bfa9','none',6)+rect(x2+w2*run/C,217,w2*rest/C,12,'#e9bc60','none',3)+txt(342,243,`Chạy ${run} · nghỉ ${rest}`,String(run).length+String(rest).length>18?11:13,'#816d34');}
 s+=rect(24,264,592,41,'#fff','#bdd6df',10)+txt(36,279,'TỔNG GIÂY CHẠY',10,'#4d786b')+txt(36,296,stage>=3?chay:'…',String(chay).length>10?14:20,'#226e5b')+txt(604,279,'TỔNG GIÂY NGHỈ',10,'#8a6b2a','end')+txt(604,296,stage>=4?nghi:'…',String(nghi).length>10?14:20,'#88651d','end',800);
 if(stage>=4)s+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M 305 281 l 8 8 18 -19" fill="none" stroke="#31977d" stroke-width="3.2" stroke-linecap="round"/>`;
 s+=txt(24,315,'Mỗi khối là khoảng thời gian gộp có số giây thật; không vẽ từng giây.',10,'#52758b');
 return s;
}
const TG102={
 metric:{key:'chay',label:'Tổng giây chạy'},
 hook:'Gộp các chu kỳ đầy đủ, rồi tính phần dư bắt đầu từ pha chạy.',
 concept:[{title:'Một chu kỳ hoàn chỉnh',text:'A giây chạy rồi B giây nghỉ, chu kỳ dài C=A+B giây.'},{title:'Gộp phần trọn',text:'T//C chu kỳ hoàn chỉnh đóng góp q*A giây chạy và q*B giây nghỉ, không cần mô phỏng từng giây.'},{title:'Phần dư luôn bắt đầu chạy',text:'r=T%C. Có min(r,A) giây chạy trong phần dư, phần còn lại nghỉ nếu r>A.'}],
 strategy:[{title:'Chia chu kỳ',formula:'C=A+B; q=T//C; r=T%C',text:'Lấy số lần lặp đủ và số giây dư.'},{title:'Cộng giây chạy',formula:'chay=q*A+min(r,A)',text:'Phần dư có tối đa A giây chạy. Nếu r=0 không cộng thêm gì.'},{title:'Lấy thời gian nghỉ',formula:'nghi=T-chay',text:'Mỗi giây thuộc đúng một pha, nên chạy + nghỉ = T. In hai số cùng dòng.'}],
 python:cycleCode,parse(raw){const s=String(raw).trim();if(!/^\d+(?:[^\S\r\n]+\d+){2}$/.test(s))throw Error('Nhập A B T trên một dòng, ba số nguyên dương.');const [A,B,T]=s.split(/\s+/).map(Number);if(![A,B,T].every(Number.isSafeInteger)||A<1||B<1||A>1e9||B>1e9||T<1||T>1e12)throw Error('A,B từ 1 đến 10^9; T từ 1 đến 10^12.');return [A,B,T];},
 trace([A,B,T]){const C=A+B,q=Math.floor(T/C),r=T%C,chay=q*A+Math.min(r,A),nghi=T-chay,output=chay+' '+nghi;const mk=(line,title,detail,stage,vars)=>frame(line,title,detail,{A,B,T,C,...vars},timeScene(A,B,T,C,q,r,chay,nghi,stage));
 return {output,frames:[
 mk(2,'Tính độ dài chu kỳ',`Một chu kỳ ${A}+${B}=${C} giây.`,0,{chay:'Chưa tính'}),
 mk(3,'Gộp chu kỳ trọn vẹn',`T//C=${T}//${C}=${q} chu kỳ. Gộp thành ${q*A} giây chạy, ${q*B} giây nghỉ.`,1,{q,chay:'Chưa tính'}),
 mk(4,'Tính phần dư',`T%C=${r} giây. `+(r===0?'Không có phần dư.':r<=A?'Phần dư hoàn toàn trong pha chạy.':'Phần dư qua hết pha chạy và sang pha nghỉ.'),2,{q,r,chay:'Chưa tính'}),
 mk(5,'Cộng giây chạy',`${q}×${A}+min(${r},${A})=${chay}.`,3,{q,r,chay}),
 mk(6,'Tính giây nghỉ',`${T}−${chay}=${nghi}. Tổng chạy và nghỉ bằng đúng ${T}.`,4,{q,r,chay,nghi}),
 mk(7,'In kết quả',`In ${chay} giây chạy và ${nghi} giây nghỉ.`,4,{chay,nghi,output})]};
 },
 quiz:[{prompt:'Ví dụ A=10, B=5: chu kỳ dài bao nhiêu giây?',answer:'15',why:'10+5=15.'},{prompt:'T=38 có mấy chu kỳ trọn vẹn?',answer:'2',why:'38//15=2, dư 8.'},{prompt:'Tổng giây chạy và nghỉ (hai số)?',answer:'28 10',why:'Hai chu kỳ chạy 20 và nghỉ 10, 8 giây dư đều chạy.'}],
 mistake:{wrong:'chay=q*A+r (coi toàn bộ phần dư là chạy)',why:'Nếu r>A, một phần dư thuộc pha nghỉ. Ví dụ 6,4,28 dư 8; chỉ 6 giây chạy. Công thức sai cho 20 chạy,8 nghỉ.',input:'6 4 28',wrongOutput:'20 8'},
 challenge:{input:'3 2 14',output:'9 5',why:'Hai chu kỳ đủ có 6 chạy,4 nghỉ; dư 4 có 3 chạy,1 nghỉ.'},
 tests:[fix('10 5 38','28 10','Ví dụ gốc.'),fix('6 4 28','18 10','Ví dụ gốc.'),fix('1 1 1','1 0','Giây đầu chạy.'),fix('3 2 3','3 0','Đúng hết pha chạy.'),fix('3 2 4','3 1','Sang pha nghỉ.'),fix('3 2 5','3 2','Đúng chu kỳ đầy đủ.'),fix('3 2 14','9 5','Phần dư vượt A.'),fix('1000000000 1000000000 1','1 0','Chu kỳ lớn, T nhỏ.'),fix('1 1 1000000000000','500000000000 500000000000','T cực đại, chu kỳ ngắn nhất.'),fix('1000000000 1000000000 1000000000000','500000000000 500000000000','Mọi giới hạn lớn.') ]
};
const lessons={XK028,TG102};if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
