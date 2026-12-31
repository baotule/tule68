(function(root){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const txt=(x,y,v,size=16,color='#1c4762',anchor='start',weight=700)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" font-size="${size}" font-weight="${weight}">${esc(v)}</text>`;
const rect=(x,y,w,h,fill,stroke='none',r=0)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const fix=(input,output,why)=>({input,output,why});
const bg=(title,sub)=>rect(0,0,640,320,'#edf5fa','none',20)+txt(24,30,title,20)+txt(24,51,sub,13,'#4e6e85');
const short=(s,n=28)=>s.length<=n?s:s.slice(0,Math.floor(n/2))+'…'+s.slice(-Math.floor(n/2));
const wordCode=`S = input()
words = S.split()
best = words[0]
max_len = len(best)
for word in words:
    length = len(word)
    if length > max_len:
        best = word
        max_len = length
print(best)
print(max_len,len(words))`;
function wordScene(words,index,bestIndex,best,maxLen,currentLen,stage){
 const total=words.length,from=Math.max(0,Math.min(index-2,Math.max(0,total-6))),end=Math.min(total,from+6);
 let s=bg('Đo độ dài từng từ','Từ đầu tiên giữ ưu tiên nếu độ dài bằng nhau.');
 s+=txt(24,76,`Cửa sổ từ ${from+1}–${end} / ${total}`,13,'#4b6985')+txt(616,76,total>6?'Các từ ngoài cửa sổ vẫn được xét.':'Hiển thị đủ các từ.',12,'#4b6985','end');
 for(let j=from;j<end;j++){const x=24+(j-from)*99,w=words[j],cur=j===index,b=j===bestIndex;const fill=b?'#d0efe5':cur?'#fbe9b9':'#fff';
 s+=rect(x,85,94,67,fill,cur?'#bd892a':b?'#328d77':'#b2cbd8',9)+txt(x+47,101,'Từ '+(j+1),11,'#527489','middle')+txt(x+47,122,short(w,13),Math.min(15,79/Math.max(1,short(w,13).length)),'#1b4a64','middle',800)+txt(x+47,142,`${w.length} chữ${w.length>13?' · …':''}`,10,'#4b6985','middle');}
 s+=rect(24,166,592,87,'#fff','#bed4df',12);
 const current=words[Math.max(0,index)]||'',scale=Math.max(1,maxLen,currentLen||0),bar=377;
 s+=txt(37,184,'ĐANG XÉT',11,'#8b661a')+txt(37,202,short(current,18),Math.min(14,170/Math.max(1,short(current,18).length)),'#5e571c');
 s+=rect(220,176,bar,25,'#f4eacb','none',7)+rect(220,176,bar*(currentLen||0)/scale,25,'#e8b85b','none',7)+txt(601,193,currentLen===null?'…':currentLen,14,'#583f10','end',800);
 s+=txt(37,221,'ĐANG GIỮ',11,'#367966')+txt(37,239,short(best,18),Math.min(14,170/Math.max(1,short(best,18).length)),'#216c5d');
 s+=rect(220,213,bar,25,'#e4efe9','none',7)+rect(220,213,bar*maxLen/scale,25,'#65ba9e','none',7)+txt(601,230,maxLen,14,'#125b4c','end',800);
 s+=rect(24,264,592,39,'#dbece6','none',9)+txt(36,280,'TRẠNG THÁI',10,'#477367');
 const status=stage==='done'?`Đã chọn từ số ${bestIndex+1}; ${maxLen} chữ · tổng ${total} từ`:stage==='update'?'Từ mới dài hơn hẳn → thay kỷ lục':stage==='tie'?'Bằng độ dài → giữ từ đến trước':stage==='short'?'Ngắn hơn → giữ kỷ lục':'Giữ từ đầu tiên làm mốc';
 s+=txt(36,296,status,14,'#1b6457');
 return s;
}
const XK017={
 metric:{key:'max_len',label:'Độ dài kỷ lục'},
 hook:'Đếm các từ, đo chiều dài từng từ và giữ lại từ đầu tiên đạt độ dài lớn nhất.',
 concept:[{title:'Tách từ bằng split()',text:'Nhiều dấu cách, kể cả ở đầu/cuối câu, không tạo thêm từ rỗng.'},{title:'Độ dài là số chữ cái',text:'len(word) đếm ký tự; chữ thường và chữ hoa đều được giữ nguyên khi in.'},{title:'Ưu tiên từ đến trước',text:'Nếu hai từ dài bằng nhau, giữ từ đã ghi nhận. Chỉ thay khi gặp từ dài hơn hẳn.'}],
 strategy:[{title:'Tách câu',formula:'words = S.split()',text:'Tạo danh sách các từ theo đúng thứ tự; câu có ít nhất một từ.'},{title:'Lấy mốc',formula:'best = words[0]; max_len = len(best)',text:'Khởi tạo bằng từ đầu tiên, không cần giả định độ dài nào khác.'},{title:'So và cập nhật',formula:'if length > max_len: best = word',text:'So sánh dấu > (không dùng >=); chỉ cập nhật kỷ lục khi độ dài tăng.'}],
 python:wordCode,
 parse(raw){const s=String(raw).replace(/\r?\n$/,'');if(s.length<1||s.length>100000||/[^a-zA-Z ]/.test(s)||!/[a-zA-Z]/.test(s))throw Error('Câu có ít nhất một từ, tối đa 100000 ký tự; chỉ chữ a–z/A–Z và dấu cách.');return s.trim().split(/ +/);},
 trace(words){let best=words[0],max_len=best.length,bestIndex=0,frames=[],prev=-1;const stride=Math.max(1,Math.ceil(words.length/24));
 frames.push(frame(4,'Tách từ rồi lấy mốc',`split() tạo đúng ${words.length} từ; từ đầu tiên có ${max_len} chữ.`,{best,max_len,'Số từ':words.length,'Vị trí từ giữ':1},wordScene(words,0,bestIndex,best,max_len,null,'start')));
 for(let i=0;i<words.length;i++){
  const word=words[i],length=word.length,old=max_len,updated=length>old;
  if(updated){best=word;max_len=length;bestIndex=i;}
  if(i<10||i===words.length-1||i%stride===stride-1||(updated&&words.length<=60)){
   const gap=i-prev-1,detail=(gap>0?`Đã xét chính xác ${gap} từ ở giữa (gộp hiển thị). `:'')+(updated?`Từ số ${i+1} dài ${length} > ${old}; thay kỷ lục.`:length===old?`Từ số ${i+1} dài bằng kỷ lục ${old}; không thay từ đến trước.`:`Từ số ${i+1} dài ${length} < ${old}; giữ kỷ lục.`);
   frames.push(frame(updated?9:7,updated?'Cập nhật kỷ lục':length===old?'Giữ từ đến trước':'Giữ kỷ lục',detail,{word,length,best,max_len,'Vị trí từ giữ':bestIndex+1,'Số từ':words.length},wordScene(words,i,bestIndex,best,max_len,length,updated?'update':length===old?'tie':'short')));prev=i;
  }
 }
 const output=best+'\n'+max_len+' '+words.length;frames.push(frame(11,'In kết quả',`Từ dài nhất đầu tiên nằm ở vị trí ${bestIndex+1}, dài ${max_len} chữ. Câu có ${words.length} từ.`,{best,max_len,'Vị trí từ giữ':bestIndex+1,'Số từ':words.length,output},wordScene(words,bestIndex,bestIndex,best,max_len,max_len,'done')));return {output,frames};},
 quiz:[{prompt:'Ví dụ 1 có bao nhiêu từ?',answer:'6',why:'split() tạo truong, tieu, hoc, huynh, ngoc, hue.'},{prompt:'Độ dài từ truong là bao nhiêu?',answer:'6',why:'truong có 6 chữ.'},{prompt:'Từ dài nhất đầu tiên là?',answer:'truong',why:'Không từ nào dài hơn 6 chữ.'}],
 mistake:{wrong:'if length >= max_len:',why:'Nếu từ dài bằng kỷ lục, dấu >= thay cả từ đang giữ. Đề yêu cầu giữ từ đầu tiên, do đó chỉ dùng >.',input:'nang song',wrongOutput:'song\n4 2'},
 challenge:{input:'   Lan    Hue   Mai  ',output:'Lan\n3 3',why:'Ba từ đều dài 3 chữ; nhiều dấu cách không tạo từ rỗng, giữ Lan đầu tiên.'},
 tests:[fix('truong tieu hoc huynh ngoc hue','truong\n6 6','Ví dụ gốc.'),fix('da nang thanh pho dang song','thanh\n5 6','Ví dụ gốc.'),fix('A','A\n1 1','Một từ một chữ.'),fix('nang song','nang\n4 2','Đồng hạng, giữ đầu.'),fix('  Lan   Hue  ','Lan\n3 2','Đầu/cuối và nhiều dấu cách.'),fix('a AbCd BcDE','AbCd\n4 3','Giữ nguyên chữ hoa.'),fix('a bb ccc dddd','dddd\n4 4','Kỷ lục liên tục tăng.'),fix('long a b','long\n4 3','Kỷ lục ngay đầu.'),fix('x'.repeat(100000),'x'.repeat(100000)+'\n100000 1','Giới hạn một từ dài 100000 ký tự.'),fix('a '.repeat(49999)+'B','a\n1 50000','Giới hạn gần 100000 ký tự, 50000 từ.') ]
};
const stampCode=`B,P,M = map(int,input().split())
mua = B//P
if mua == 0:
    print(0)
else:
    doi_them = (mua-1)//(M-1)
    tong = mua+doi_them
    print(tong)`;
function stampScene(B,P,M,n,extra,stamps,stage,plan){
 let s=bg('Đổi tem nhận thêm bút sáp','Mỗi lần đổi M tem lấy một sản phẩm; nhận lại một tem mới.');
 function pill(x,y,w,label,val,color){return rect(x,y,w,49,color,'none',10)+txt(x+11,y+15,label,11,'#476b7f')+txt(x+w-10,y+37,val,String(val).length>10?13:19,'#1a506a','end',800);}
 s+=pill(24,65,190,'NGÂN SÁCH B',B,'#dcecf8')+pill(225,65,190,'GIÁ P',P,'#e4edf8')+pill(426,65,190,'M TEM / 1 SẢN PHẨM',M,'#f8e9bd');
 s+=rect(24,125,275,107,'#fff','#bcd5df',12)+txt(36,145,'TÚI TEM ĐANG CÒN',12,'#52738b')+txt(286,145,stamps===null?'…':stamps,String(stamps).length>10?13:19,'#155d6f','end',800);
 if(stamps!==null){if(stamps<=10){for(let i=0;i<stamps;i++){const x=37+i%5*48,y=156+Math.floor(i/5)*33;s+=rect(x,y,34,24,'#f7d990','#b8842d',5)+txt(x+17,y+17,'TEM',9,'#805913','middle');}}
 else{s+=rect(37,157,247,45,'#e1eee7','none',8)+txt(160.5,176,stamps,16,'#226e5d','middle',800)+txt(160.5,193,'Số tem thật · không vẽ từng tem',10,'#4f7b70','middle');}}
 s+=rect(330,125,286,107,'#fff','#bcd5df',12)+txt(342,145,'QUẦY ĐỔI',12,'#52738b')+txt(343,174,'Giao '+M+' tem',M>=1e8?12:16,'#906822')+txt(343,197,'Nhận 1 bút + 1 tem',16,'#176d5b');
 if(stage==='plan'&&plan>0||stage==='exchange')s+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M 285 168 Q 310 154 331 168 M 331 206 Q 310 219 285 206" fill="none" stroke="#d99226" stroke-width="2.5" stroke-linecap="round"/>`;
 s+=txt(343,218,`Tem giảm ròng: ${M-1}`,12,'#875d17');
 s+=pill(24,244,190,'MUA BAN ĐẦU',n===null?'…':n,'#d9ebfc')+pill(225,244,190,stage==='plan'?'SẼ ĐỔI':'ĐÃ ĐỔI',extra===null?'…':extra,'#e3f0e7')+pill(426,244,190,stage==='plan'?'DỰ KIẾN SẢN PHẨM':'TỔNG SẢN PHẨM',stage==='done'?n+extra:stage==='initial'||extra===null?'…':n+extra,'#fae9bf');
 s+=txt(24,311,stage==='done'?(stamps===0?'Không mua được sản phẩm nào.':`Còn ${stamps} tem, không đủ ${M} tem để đổi tiếp.`):stage==='plan'?`Mỗi lượt mất ròng ${M-1} tem; phải còn ít nhất 1 tem sau đổi.`:stage==='exchange'?`Đã gộp ${plan} lượt đổi thật theo công thức.`:'Số tem và số sản phẩm là hai đại lượng khác nhau.',11,'#45687f');
 return s;
}
const TT022={
 metric:{key:'doi_them',label:'Sản phẩm đổi thêm'},
 hook:'Mua bằng tiền trước, rồi tận dụng tem nhận lại để đổi thêm nhiều sản phẩm nhất.',
 concept:[{title:'Mua và nhận tem',text:'Số tiền B chỉ mua được B//P sản phẩm, mỗi sản phẩm có một tem.'},{title:'Một lượt đổi không mất trọn M tem',text:'Đưa M tem nhưng nhận lại 1 tem mới, nên số tem thực tế giảm M−1.'},{title:'Không thể đổi đến 0 tem',text:'Mỗi lượt hợp lệ luôn nhận lại ít nhất 1 tem. Nếu n>0, giữ lại tối thiểu một tem để tính số lượt đổi tối đa.'}],
 strategy:[{title:'Mua ban đầu',formula:'mua = B//P',text:'Dùng phép chia nguyên. Nếu mua=0 thì không có tem, tổng bằng 0.'},{title:'Tính số lượt đổi',formula:'doi_them = (mua-1)//(M-1)',text:'Giữ lại ít nhất 1 tem. Mỗi lượt mất ròng M−1 tem; thương là số lượt thực hiện được. Sau các lượt ấy, tem còn từ 1 đến M−1.'},{title:'Cộng số sản phẩm',formula:'tong = mua + doi_them',text:'Mỗi lượt đổi mang thêm đúng một sản phẩm miễn phí.'}],
 python:stampCode,parse(raw){const s=String(raw).trim();if(!/^\d+[^\S\r\n]+\d+[^\S\r\n]+\d+$/.test(s))throw Error('Nhập đúng ba số nguyên B, P, M trên một dòng.');const a=s.split(/\s+/).map(Number);if(a.some(v=>!Number.isSafeInteger(v))||a[0]<1||a[0]>1e14||a[1]<1||a[1]>1e12||a[2]<2||a[2]>1e9)throw Error('Giới hạn: B từ 1 đến 10^14, P từ 1 đến 10^12, M từ 2 đến 10^9.');return a;},
 trace([B,P,M]){
 const n=Math.floor(B/P),q=n===0?0:Math.floor((n-1)/(M-1)),tong=n+q;
 const make=(line,title,detail,extra,stamps,stage,plan,vars)=>frame(line,title,detail,{B,P,M,mua:n,doi_them:extra===null?'Chưa tính':extra,...vars},stampScene(B,P,M,n,extra,stamps,stage,plan));
 const frames=[make(2,'Mua bằng ngân sách',`${B}//${P} = ${n} sản phẩm. Nhận cùng lúc ${n} tem.`,null,n,'initial',0,{mua:n,tem:n})];
 if(!n){frames.push(make(4,'Không đủ tiền mua','Mua bằng 0, không có tem để đổi. In 0.',0,0,'done',0,{tong:0,output:'0'}));return {output:'0',frames};}
 frames.push(make(6,'Tính số lượt đổi tối đa',`Giao M tem và nhận lại 1, mỗi lượt giảm ròng ${M-1}. Vì mỗi lần đổi luôn nhận lại một tem, chỉ có thể giảm đến còn ít nhất 1. (${n}−1)//(${M}−1) = ${q} lượt.`,q,n,'plan',q,{tem_ban_dau:n,doi_them:q}));
 // One formula, illustrated by the actual exchange groups. For large q we never loop q times.
 let done=0,tem=n;
 const groups=q<=8?Array(q).fill(1):[q];
 for(const count of groups){done+=count;tem-=count*(M-1);frames.push(make(6,'Minh chứng đổi tem',`Minh họa ${count} lượt đổi thật (không phải vòng lặp trong Python): giao tổng ${count*M} tem theo lượt, nhận ${count} tem mới; còn ${tem} tem và đã nhận thêm ${done} sản phẩm.`,done,tem,'exchange',count,{doi_them:q,'Đã đổi (minh họa)':done,tem,'Sản phẩm hiện có':n+done}));}
 frames.push(make(7,'Cộng số sản phẩm',`${n} mua bằng tiền + ${q} đổi thêm = ${tong}. Còn ${tem} tem, nhỏ hơn M; không thể đổi thêm.`,q,tem,'done',0,{tong,tem}));
 frames.push(make(8,'In kết quả',`Tổng số sản phẩm tối đa là ${tong}.`,q,tem,'done',0,{tong,output:String(tong),tem}));
 return {output:String(tong),frames};
 },
 quiz:[{prompt:'Ví dụ 1 mua được bao nhiêu sản phẩm bằng tiền?',answer:'5',why:'50//10=5, có 5 tem.'},{prompt:'Mỗi lượt đổi 2 tem, nhận lại 1 tem: mất ròng mấy tem?',answer:'1',why:'2−1=1 tem.'},{prompt:'Tổng sản phẩm nhận được?',answer:'9',why:'Đổi thêm (5−1)//1=4; tổng 5+4=9.'}],
 mistake:{wrong:'doi_them = mua//(M-1)',why:'Không trừ 1 sẽ có thể cho đổi đến 0 tem, nhưng mỗi lần đổi xong luôn nhận lại một tem. 5 tem với M=2 chỉ đổi 4 lượt.',input:'50 10 2',wrongOutput:'10'},
 challenge:{input:'120 10 4',output:'15',why:'Mua 12, mỗi lượt giảm ròng 3; đổi (12−1)//3=3, còn 3 tem; tổng 15.'},
 tests:[fix('50 10 2','9','Ví dụ gốc.'),fix('105 10 3','14','Ví dụ gốc.'),fix('1 2 2','0','Không đủ tiền mua.'),fix('10 10 2','1','Có 1 tem nhưng không đổi.'),fix('20 10 2','3','Đủ một lượt đổi.'),fix('50 10 5','6','Tem ban đầu đúng M.'),fix('40 10 5','4','Thiếu một tem.'),fix('100000000000000 1 2','199999999999999','Giới hạn, gộp 99999999999999 lượt.'),fix('100000000000000 1000000000000 1000000000','100','M cực lớn, không đủ đổi.'),fix('100000000000000 1 1000000000','100000000100000','Giới hạn B và M, đổi 100000 lượt.') ]
};
const lessons={XK017,TT022};if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
