(function(root){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const txt=(x,y,v,size=16,color='#234b63',anchor='start',weight=700)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" font-size="${size}" font-weight="${weight}">${esc(v)}</text>`;
const rect=(x,y,w,h,fill,stroke='none',r=0)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const fix=(input,output,why)=>({input,output,why});
const bg=(title,sub)=>rect(0,0,640,320,'#edf5fa','none',20)+txt(24,30,title,20)+txt(24,51,sub,13,'#4c6a83');
const brCode=`S = input().strip()
stack = []
ok = True
for ch in S:
    if ch == "(" or ch == "[":
        stack.append(ch)
    else:
        if not stack:
            ok = False
            break
        top = stack[-1]
        if (top=="(" and ch==")") or (top=="[" and ch=="]"):
            stack.pop()
        else:
            ok = False
            break
print("YES" if ok and not stack else "NO")`;
const matches=(a,b)=>a==='('&&b===')'||a==='['&&b===']';
function bracketScene(S,i,stack,stage,ch,oldTop,processed,output){
 const n=S.length,start=Math.max(0,Math.min(i-4,Math.max(0,n-10))),end=Math.min(start+10,n);
 let s=bg('Khung ngoặc và ngăn xếp','Dấu mở gần nhất phải được đóng trước; cùng loại, đúng thứ tự.');
 s+=txt(24,75,`Cửa sổ ký tự ${start+1}–${end} / ${n}`,12,'#52738a')+txt(616,75,`Đã xét ${processed} ký tự`,12,'#52738a','end');
 for(let j=start;j<end;j++){const x=24+(j-start)*59,active=j===i&&stage!=='start',fill=active?(stage==='error'?'#f6d8d8':'#f9e3a7'):j<processed?'#dbeee7':'#fff';
  s+=rect(x,85,48,44,fill,active?(stage==='error'?'#bc6565':'#b28a2d'):'#aec7d5',8)+txt(x+24,113,S[j],25,stage==='error'&&active?'#9b4141':'#224c65','middle',800)+txt(x+24,144,j+1,j>=99999?9:11,'#52768c','middle');}
 s+=rect(24,158,275,139,'#fff','#bfd7e1',12)+txt(37,176,'NGĂN XẾP · ĐỈNH Ở TRÊN',11,'#54768b')+txt(286,176,'Độ sâu '+stack.length,13,'#246e65','end',800);
 const top=stack.slice(-4).reverse();
 if(!top.length)s+=txt(37,225,'Rỗng',19,'#66828c');
 else{top.forEach((c,j)=>{let y=183+j*22;s+=rect(37,y,196,19,j===0?'#83c9af':'#d9efe7','none',5)+txt(49,y+14,c,17,'#265c57')+txt(219,y+13,j===0?'ĐỈNH':'Mở trước đó',10,'#346b61','end');});if(stack.length>4)s+=txt(37,286,`+${stack.length-4} dấu mở nằm sâu hơn`,11,'#527c70');}
 s+=rect(315,158,301,139,'#fff','#bfd7e1',12)+txt(328,178,'THAO TÁC',11,'#54768b');
 const label=stage==='push'?'Đẩy dấu mở':stage==='pop'?'Lấy đỉnh đã khớp':stage==='error'?'DỪNG · SAI NGOẶC':stage==='done'?(output==='YES'?'YES · cân bằng':'NO · không cân bằng'):'Bắt đầu';
 s+=txt(328,202,label,19,stage==='error'||output==='NO'?'#ae5654':'#1d7869');
 if(stage==='push')s+=txt(328,226,`Ngăn xếp thêm ${ch}`,16,'#466d81');
 else if(stage==='pop')s+=txt(328,226,`Vừa ghép ${oldTop} với ${ch}`,16,'#466d81');
 else if(stage==='error')s+=txt(328,226,oldTop?`Đỉnh ${oldTop} không khớp dấu ${ch}`:'Không còn ngoặc mở để đóng',14,'#a45252');
 else if(stage==='done')s+=txt(328,226,output==='YES'?'Đã hết dấu mở chờ ghép.':oldTop?'Dừng tại lỗi ghép cặp.':stack.length?'Vẫn còn dấu mở.':'Có dấu đóng thừa.',14,'#466d81');
 if(stage==='pop'||stage==='done'&&output==='YES')s+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M 568 249 l 9 9 19 -20" fill="none" stroke="#279c85" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`;
 else if(stage==='error')s+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M 569 246 l 20 20 M 589 246 l -20 20" fill="none" stroke="#c25b58" stroke-width="3.5" stroke-linecap="round"/>`;
 s+=txt(24,311,'Chỉ hiện tối đa 4 dấu trên đỉnh; độ sâu ghi số thật.',11,'#52738b');
 return s;
}
const XK022={
 metric:{key:'depth',label:'Độ sâu ngăn xếp'},
 hook:'Xếp dấu mở vào chồng; dấu đóng phải lấy đúng dấu mở trên cùng.',
 concept:[{title:'Ngăn xếp như chồng đĩa',text:'Đặt vào trên cùng và lấy ra trên cùng. Dấu mở sau phải được đóng trước.'},{title:'Phải cùng loại',text:'Dấu ) khớp với (, dấu ] khớp với [. Có đủ số lượng vẫn có thể sai thứ tự, ví dụ ([)].'},{title:'Hai điều kiện kết thúc',text:'Không gặp lỗi khi duyệt và ngăn xếp phải rỗng. Nếu thừa dấu mở hoặc dấu đóng đều là NO.'}],
 strategy:[{title:'Dấu mở',formula:'stack.append(ch)',text:'Đẩy dấu ( hoặc [ lên đỉnh ngăn xếp.'},{title:'Dấu đóng',formula:'if not stack: ok = False',text:'Nếu rỗng thì không thể đóng. Nếu không rỗng, kiểm tra stack[-1] cùng loại rồi pop; sai loại thì dừng.'},{title:'Kết luận',formula:'print("YES" if ok and not stack else "NO")',text:'Chỉ YES khi không gặp lỗi và hết dấu mở.'}],
 python:brCode,parse(raw){const S=String(raw).replace(/\r?\n$/,'');if(S.length<1||S.length>100000||/[^()[\]]/.test(S))throw Error('Xâu phải từ 1 đến 100000 ký tự, chỉ có (, ), [ và ].');return S;},
 trace(S){const stack=[],frames=[],stride=Math.max(1,Math.ceil(S.length/30));let ok=true,processed=0,lastShown=-1,errorTop=null,errorChar=null,errorReason='';
 const make=(line,title,detail,i,stage,ch,oldTop,extra={})=>frame(line,title,detail,{ch:ch||'Chưa xét',depth:stack.length,'Đỉnh':stack.at(-1)||'Rỗng','Bốn dấu đỉnh':stack.slice(-4).reverse().join(' ')||'Rỗng',processed,ok,...extra},bracketScene(S,i,stack,stage,ch,oldTop,processed,extra.output));
 frames.push(make(3,'Ngăn xếp rỗng','Chưa gặp dấu ngoặc nào.',0,'start'));
 for(let i=0;i<S.length;i++){
  const ch=S[i],oldTop=stack.at(-1),opening=ch==='('||ch==='[';processed=i+1;
  if(opening)stack.push(ch);
  else if(!oldTop||!matches(oldTop,ch)){
   ok=false;errorTop=oldTop||null;errorChar=ch;errorReason=oldTop?'Sai loại ngoặc':'Dấu đóng thừa';
   const gap=i-lastShown-1;frames.push(make(oldTop?15:9,'Dừng tại ký tự '+(i+1),(gap>0?`Đã xử lý ${gap} ký tự ở giữa (gộp hiển thị). `:'')+(oldTop?`Đỉnh ${oldTop} không khớp ${ch}; không lấy ra.`:`Gặp ${ch} khi ngăn xếp rỗng.`),i,'error',ch,oldTop,{errorReason}));lastShown=i;break;
  }else stack.pop();
  if(i<12||i===S.length-1||i%stride===stride-1){const gap=i-lastShown-1;frames.push(make(opening?6:13,opening?'Đẩy dấu mở':'Ghép và bỏ đỉnh',(gap>0?`Đã xử lý chính xác ${gap} ký tự ở giữa (gộp hiển thị). `:'')+(opening?`Đẩy ${ch} vào ngăn xếp, sâu ${stack.length}.`:`Ghép ${oldTop} với ${ch} rồi bỏ dấu mở trên đỉnh. Còn ${stack.length} dấu mở.`),i,opening?'push':'pop',ch,oldTop));lastShown=i;}
 }
 const output=ok&&stack.length===0?'YES':'NO',reason=!ok?errorReason:stack.length?'Còn dấu mở chưa đóng':'Mọi dấu ngoặc đã khớp';
 frames.push(make(17,'In kết quả',`${reason}. Đã xét ${processed}/${S.length} ký tự. Kết quả ${output}.`,Math.max(0,processed-1),'done',errorChar,errorTop,{output,reason}));return {output,frames};
 },
 quiz:[{prompt:'Sau hai dấu mở đầu tiên của ví dụ 1, độ sâu ngăn xếp?',answer:'2',why:'Đã đẩy ( rồi [.'},{prompt:'Dấu thứ ba ] khớp dấu nào trên đỉnh?',answer:'[',why:'[ là dấu mở gần nhất.'},{prompt:'Khi duyệt hết ví dụ 1, ngăn xếp còn mấy dấu?',answer:'0',why:'Mọi dấu mở đều được đóng đúng loại và thứ tự.'}],
 mistake:{wrong:'Chỉ đếm số ngoặc mở/đóng mỗi loại bằng nhau, không dùng thứ tự ngăn xếp.',why:'([)] có đúng số lượng nhưng dấu ) đóng trước [ bên trong. Phải kiểm tra đỉnh ngăn xếp.',input:'([)]',wrongOutput:'YES'},
 challenge:{input:'[([])()]',output:'YES',why:'Mỗi dấu đóng ghép đúng dấu mở trên đỉnh; cuối cùng ngăn xếp rỗng.'},
 tests:[fix('([][()])','YES','Ví dụ gốc.'),fix('([)]','NO','Ví dụ gốc.'),fix('(','NO','Còn dấu mở.'),fix(']','NO','Dấu đóng thừa.'),fix('[]()','YES','Hai cặp nối nhau.'),fix('[[()]]','YES','Lồng nhiều tầng.'),fix('(()','NO','Thiếu dấu đóng.'),fix('())','NO','Thừa dấu đóng.'),fix('('.repeat(50000)+')'.repeat(50000),'YES','Giới hạn độ sâu 50000, gộp hiển thị.'),fix('['.repeat(99999)+')','NO','Giới hạn, sai loại ở ký tự cuối.') ]
};
const pairCode=`N = int(input())
so_chan = N//2
so_le = N-so_chan
cap_chan = so_chan*(so_chan+1)//2
cap_le = so_le*(so_le+1)//2
tong = cap_chan+cap_le
print(tong)`;
function pairPanel(x,label,m,parity,stage,count){
 const w=289,y=69;
 let s=rect(x,y,w,193,'#fff','#bed5df',13)+txt(x+13,y+22,label,16,parity===0?'#2d6791':'#267e69');
 s+=txt(x+w-13,y+22,m===null?'…':m,17,'#365d73','end',800);
 if(m===null)s+=txt(x+13,y+96,'Chưa phân nhóm',15,'#72919d');
 else if(m===0)s+=txt(x+13,y+96,'Không có số thuộc nhóm này.',14,'#72919d');
 else if(m<=6){
  const span=106/m,left=x+35,top=y+52,vals=Array.from({length:m},(_,j)=>parity===0?2*(j+1):2*j+1);
  for(let j=0;j<m;j++){s+=txt(left+span*(j+.5),top-7,vals[j],11,'#506f83','middle')+txt(left-6,top+span*(j+.5)+4,vals[j],11,'#506f83','end');}
  for(let i=0;i<m;i++)for(let j=0;j<m;j++){const active=i<=j,xx=left+j*span,yy=top+i*span;s+=`<rect x="${xx}" y="${yy}" width="${span}" height="${span}" fill="${i===j?'#f7dba0':active?'#cceadf':'#f1f5f7'}" stroke="#afcbd6" data-pair="${active?'yes':'no'}" data-parity="${parity}"/>`;}
  s+=txt(x+155,top+26,'a ≤ b',14,'#306d69')+txt(x+155,top+48,'Vàng: a = b',12,'#9e752a')+txt(x+155,top+70,'Xanh: a < b',12,'#38796b')+txt(x+155,top+92,'Xám: bỏ',12,'#60788a');
 }else{
  const a=x+27,b=y+52,z=103,off=3;
  s+=rect(a,b,z,z,'#eef4f7','#afcbd7',2);
  s+=`<path d="M ${a} ${b} H ${a+z} V ${b+z} Z" fill="#cceadf" stroke="#91c9b7"/><path class="cross-highlight" data-draw="true" pathLength="1" d="M ${a+off} ${b+off} L ${a+z-off} ${b+z-off}" stroke="#e4b65f" stroke-width="5" stroke-linecap="round"/>`;
  s+=txt(x+144,y+66,`Khung ${m} × ${m}`,m>9999999?9:13,'#437289');
  s+=txt(x+144,y+86,'Tam giác giữ a ≤ b',12,'#347b69')+txt(x+144,y+106,'Đường chéo: a = b',12,'#987327')+txt(x+144,y+126,'Sơ đồ gộp, không theo tỉ lệ',10,'#5d7787');
 }
 s+=rect(x+12,y+165,w-24,22,'#e6f0eb','none',7)+txt(x+20,y+180,'SỐ CẶP',10,'#50796e')+txt(x+w-20,y+181,stage?count:'…',String(count).length>12?13:17,'#1c6b5a','end',800);
 return s;
}
function pairScene(N,ev,od,ce,co,sum,stage){
 let s=bg('Khóa bí mật: ghép cặp tổng chẵn','Hai số cùng tính chẵn/lẻ có tổng chẵn. Giữ a ≤ b, kể cả a = b.');
 s+=pairPanel(24,'NHÓM CHẴN',stage>=1?ev:null,0,stage>=3,ce)+pairPanel(327,'NHÓM LẺ',stage>=2?od:null,1,stage>=4,co);
 s+=rect(24,274,592,32,'#fae8bf','none',9)+txt(36,294,'TỔNG CẶP THỎA MÃN',12,'#826129')+txt(603,296,stage>=5?sum:'…',String(sum).length>13?17:20,'#705019','end',800);
 return s;
}
const DT028={
 metric:{key:'so_chan',label:'Số lượng số chẵn'},
 hook:'Chia số thành hai nhóm chẵn/lẻ, rồi đếm cặp cùng nhóm; không bỏ cặp hai số bằng nhau.',
 concept:[{title:'Hai số cùng tính chẵn/lẻ',text:'Chẵn + chẵn và lẻ + lẻ đều chẵn; ghép chẵn với lẻ thì tổng lẻ.'},{title:'Giữ a ≤ b',text:'Cặp (a,b) chỉ lấy một lần, không lấy thêm (b,a) khi a khác b. Cặp (a,a) vẫn hợp lệ.'},{title:'Đếm bằng tam giác',text:'Nhóm có m số. Số nhỏ nhất ghép với m số; số thứ hai ghép với m−1 số; …; cuối cùng ghép với chính nó. Tổng m+(m−1)+…+1.'}],
 strategy:[{title:'Chia thành hai nhóm',formula:'so_chan = N//2; so_le = N-so_chan',text:'Trong mỗi cặp số liên tiếp có một số chẵn và một số lẻ.'},{title:'Đếm tam giác có đường chéo',formula:'cap = m*(m+1)//2',text:'Đếm từ 1 đến m (mỗi hàng giảm 1 cặp). Ghép hai dãy ngược nhau để có m hàng, mỗi hàng m+1; chia 2.'},{title:'Cộng nhóm',formula:'tong = cap_chan + cap_le',text:'Hai nhóm không trùng, cộng lại thành tất cả các cặp tổng chẵn.'}],
 python:pairCode,parse(raw){const s=String(raw).trim();if(!/^\d+$/.test(s))throw Error('Nhập một số nguyên N.');const N=Number(s);if(!Number.isSafeInteger(N)||N<1||N>1e9)throw Error('N phải từ 1 đến 10^9.');return N;},
 trace(N){const so_chan=Math.floor(N/2),so_le=N-so_chan,a=BigInt(so_chan),b=BigInt(so_le),ce=(a*(a+1n)/2n).toString(),co=(b*(b+1n)/2n).toString(),sum=(BigInt(ce)+BigInt(co)).toString();
 const mk=(line,title,detail,stage,vars)=>frame(line,title,detail,{N,...vars},pairScene(N,so_chan,so_le,ce,co,sum,stage));
 return {output:sum,frames:[
 mk(1,'Nhận N số',`Chọn cặp a ≤ b từ 1 đến ${N}; không bỏ trường hợp a=b.`,0,{so_chan:'Chưa tính'}),
 mk(2,'Đếm số chẵn',`N//2 = ${so_chan} số chẵn.`,1,{so_chan}),
 mk(3,'Đếm số lẻ',`${N}−${so_chan} = ${so_le} số lẻ.`,2,{so_chan,so_le}),
 mk(4,'Đếm cặp cùng chẵn',`Dùng tam giác có đường chéo: ${so_chan}×(${so_chan}+1)//2 = ${ce} cặp.`,3,{so_chan,so_le,cap_chan:ce}),
 mk(5,'Đếm cặp cùng lẻ',`${so_le}×(${so_le}+1)//2 = ${co} cặp.`,4,{so_chan,so_le,cap_chan:ce,cap_le:co}),
 mk(6,'Cộng hai nhóm',`${ce} + ${co} = ${sum} cặp tổng chẵn.`,5,{so_chan,so_le,cap_chan:ce,cap_le:co,tong:sum}),
 mk(7,'In kết quả',`Số cặp thỏa mãn là ${sum}.`,5,{so_chan,so_le,tong:sum,output:sum})]};
 },
 quiz:[{prompt:'Với N=4, có bao nhiêu số chẵn?',answer:'2',why:'2 và 4.'},{prompt:'Hai số chẵn tạo bao nhiêu cặp a≤b?',answer:'3',why:'(2,2), (2,4), (4,4). Cặp bằng nhau được tính.'},{prompt:'Tổng cặp cùng chẵn và cùng lẻ?',answer:'6',why:'3 cặp chẵn + 3 cặp lẻ = 6.'}],
 mistake:{wrong:'cap = m*(m-1)//2',why:'Chỉ đếm cặp hai số khác nhau, bỏ các cặp (a,a). Đề yêu cầu a≤b, phải giữ đường chéo.',input:'4',wrongOutput:'2'},
 challenge:{input:'6',output:'12',why:'Ba số chẵn và ba số lẻ, mỗi nhóm 3×4//2=6 cặp.'},
 tests:[fix('4','6','Ví dụ gốc.'),fix('5','9','Ví dụ gốc.'),fix('1','1','Chỉ cặp (1,1).'),fix('2','2','Hai cặp bằng nhau.'),fix('3','4','Hai lẻ, một chẵn.'),fix('6','12','Hai nhóm bằng nhau.'),fix('10','30','Hai nhóm có 5 số.'),fix('1000','250500','Giới hạn subtest 1.'),fix('1000000000','250000000500000000','Giới hạn lớn nhất, vượt 2^53.'),fix('999999999','250000000000000000','N lớn lẻ, số kết quả chính xác.') ]
};
const lessons={XK022,DT028};if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
