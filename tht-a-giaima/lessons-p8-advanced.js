(function(root){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const txt=(x,y,v,size=16,color='#234b63',anchor='start',weight=700)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" font-size="${size}" font-weight="${weight}">${esc(v)}</text>`;
const rect=(x,y,w,h,fill,stroke='none',r=0)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
const bg=(title,sub)=>rect(0,0,640,320,'#edf5fa','none',20)+txt(24,30,title,20)+txt(24,51,sub,13,'#4c6a83');
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const fix=(input,output,why)=>({input,output,why});
const short=(s,n=48)=>s.length<=n?s:s.slice(0,n/2|0)+'…'+s.slice(-(n/2|0));
const reverseCode=`s = input().strip()
best = s
n = len(s)
tested = 0
for i in range(n):
    for j in range(i+1,n):
        moi = s[:i] + s[i:j+1][::-1] + s[j+1:]
        tested += 1
        if moi > best:
            best = moi
print(best)`;
function digitScene(s,moi,best,i,j,tested,total,bestI,bestJ,stage){
 const n=s.length,l=Math.max(0,i),r=Math.max(l,j);let indices=[];
 if(n<=10)indices=Array.from({length:n},(_,k)=>k);
 else if(r-l<=8){const start=Math.max(0,Math.min(l-1,n-10));indices=Array.from({length:10},(_,k)=>start+k);}
 else{const a=Math.max(0,Math.min(l-1,n-4)),b=Math.max(a+4,Math.min(r-2,n-4));indices=[...Array.from({length:4},(_,k)=>a+k),-1,...Array.from({length:4},(_,k)=>b+k).filter(k=>k<n)];}
 let z=bg('Lật một đoạn chữ số','Mọi ứng viên có cùng độ dài; so sánh từ trái sang phải.');
 z+=txt(24,74,'GỐC',12,'#4c7388')+txt(616,74,n>10?'Cửa sổ chỉ số thật, … là phần rút gọn.':'Hiện đủ chữ số.',12,'#4c7388','end');
 function row(value,y){let out='';indices.forEach((k,p)=>{const x=24+p*59;if(k<0){out+=txt(x+24,y+29,'…',20,'#7696a7','middle');return;}const active=i>=0&&k>=i&&k<=j;out+=rect(x,y,48,43,active?'#fbe7b2':'#fff',active?'#be8c2c':'#adc8d8',8)+txt(x+24,y+27,value[k],22,'#224b63','middle',800)+txt(x+24,y+56,k+1,11,'#55758a','middle');});return out;}
 z+=row(s,81)+txt(24,155,'ỨNG VIÊN SAU KHI ĐẢO',11,'#4c7388')+row(moi,161);
 if(i>=0&&stage!=='start'&&stage!=='done'){
  const a=indices.indexOf(i),b=indices.indexOf(j);
  if(a>=0&&b>=0){const x=24+a*59+24,y=24+b*59+24;z+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M ${x} 142 Q ${(x+y)/2} 130 ${y} 142" fill="none" stroke="#248b79" stroke-width="2.5" stroke-linecap="round"/>`;}
 }
 z+=rect(24,228,592,70,'#dbeee7','none',11)+txt(36,245,'SỐ ĐANG GIỮ',11,'#547b70')+txt(36,266,short(best),best.length>28?13:20,'#206958')+txt(604,245,`Đã thử ${tested}/${total} đoạn`,12,'#42766b','end');
 const msg=stage==='done'?bestI<0?'Giữ nguyên là lớn nhất.':`Đảo đoạn ${bestI+1}–${bestJ+1} trên số gốc.`:stage==='update'?'Ứng viên lớn hơn → cập nhật.':stage==='keep'?'Không lớn hơn → giữ kỷ lục.':'Chưa đảo đoạn nào.';
 z+=txt(36,287,msg,13,'#346d62');if(best.length>48)z+=txt(604,287,`${best.length} chữ số · rút gọn`,11,'#47776e','end');
 return z;
}
const CS016={
 metric:{key:'tested',label:'Số đoạn đã thử'},
 hook:'Thử đảo từng đoạn liền kề trên số gốc, so từng chữ số; được phép không đảo nếu giữ nguyên tốt nhất.',
 concept:[{title:'Mỗi ứng viên đảo đúng một đoạn',text:'Chọn hai biên i,j, đảo phần giữa trên số gốc, giữ các chữ số ngoài đoạn.'},{title:'Không dùng kiểu số cho 200 chữ số',text:'Hai chuỗi cùng độ dài được so sánh từ trái sang phải. Chữ số khác đầu tiên quyết định chuỗi nào lớn hơn.'},{title:'Giữ cả trường hợp không đảo',text:'Khởi tạo best bằng s. Thử tất cả i<j; ứng viên bắt đầu bằng 0 không thể lớn hơn số gốc.'}],
 strategy:[{title:'Khởi tạo chuỗi',formula:'s = input().strip(); best = s',text:'Không chuyển s thành số, không mất chữ số; đáp án tối thiểu là số gốc.'},{title:'Thử mọi đoạn',formula:'moi = s[:i] + s[i:j+1][::-1] + s[j+1:]',text:'Giữ đầu, đảo riêng đoạn, giữ đuôi. Mỗi ứng viên luôn sinh từ s (không sinh từ best). Duyệt cả trường hợp hai đầu bằng nhau.'},{title:'So sánh và giữ lớn nhất',formula:'if moi > best: best = moi',text:'Cùng độ dài nên so sánh chuỗi đúng thứ tự số. Nếu bằng hoặc nhỏ hơn, không thay.'}],
 python:reverseCode,parse(raw){const s=String(raw).replace(/\r?\n$/,'');if(s.length<1||s.length>200||/[^0-9]/.test(s)||s[0]==='0')throw Error('Nhập số nguyên dương 1–200 chữ số, không bắt đầu bằng 0.');return s;},
 trace(s){const n=s.length,total=n*(n-1)/2,stride=Math.max(1,Math.ceil(total/28));let best=s,bestI=-1,bestJ=-1,tested=0,frames=[],prev=0;
 frames.push(frame(4,'Giữ số gốc','Có thể không đảo, nên khởi tạo best bằng s.',{best,tested,'Số đoạn cần thử':total},digitScene(s,s,best,-1,-1,tested,total,bestI,bestJ,'start')));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  const moi=s.slice(0,i)+[...s.slice(i,j+1)].reverse().join('')+s.slice(j+1);tested++;
  const updated=moi>best;if(updated){best=moi;bestI=i;bestJ=j;}
  if(tested<=10||tested===total||tested%stride===0||updated&&n<=16){let gap=tested-prev-1;frames.push(frame(updated?10:8,updated?'Ứng viên mới lớn hơn':'Thử đoạn '+(i+1)+'–'+(j+1),(gap>0?`Đã thử ${gap} đoạn giữa các mốc (gộp hiển thị). `:'')+`Đảo riêng vị trí ${i+1} đến ${j+1} trên số gốc. `+(updated?'So sánh chuỗi thấy lớn hơn; cập nhật best.':'Không vượt best nên giữ nguyên.'),{i,j,moi,best,tested,'Số đoạn cần thử':total},digitScene(s,moi,best,i,j,tested,total,bestI,bestJ,updated?'update':'keep')));prev=tested;}
 }
 frames.push(frame(11,'In số lớn nhất',`Đã thử đủ ${total} đoạn và cả phương án giữ nguyên. `+(bestI<0?'Số gốc là lớn nhất.':`Đảo đoạn ${bestI+1}–${bestJ+1} trên số gốc là tối ưu.`),{best,tested,output:best},digitScene(s,best,best,bestI,bestJ,tested,total,bestI,bestJ,'done')));return {output:best,frames};},
 quiz:[{prompt:'Ví dụ 1, đảo hai chữ số đầu tạo ra số nào?',answer:'7236',why:'27 thành 72, 36 giữ nguyên.'},{prompt:'Đảo đoạn cuối 36 của số gốc tạo ra số nào?',answer:'2763',why:'Đảo riêng 36 thành 63; không dùng kết quả 7236.'},{prompt:'Số lớn nhất sau khi thử hết?',answer:'7236',why:'Mọi ứng viên khác đều không vượt 7236.'}],
 mistake:{wrong:'print("".join(sorted(s, reverse=True)))',why:'Sắp xếp giảm dần là nhiều phép đổi vị trí tùy ý, không phải đảo một đoạn duy nhất. Với 2736, sắp xếp cho 7632 nhưng không có một đoạn liên tiếp nào đảo ra số đó.',input:'2736',wrongOutput:'7632'},
 challenge:{input:'9876543210',output:'9876543210',why:'Các chữ số đã giảm dần; bất kỳ đảo đoạn nào cũng không lớn hơn số gốc.'},
 tests:[fix('2736','7236','Ví dụ gốc.'),fix('91482','98412','Ví dụ gốc.'),fix('7','7','Một chữ số, không đảo.'),fix('123','321','Đảo toàn bộ.'),fix('987','987','Giữ nguyên.'),fix('1009','9001','Đảo toàn bộ với số 0 giữa.'),fix('1111','1111','Mọi đoạn hòa.'),fix('1929','9291','Nhiều chữ số lớn nhất ở đuôi.'),fix('1'+'9'.repeat(199),'9'.repeat(199)+'1','200 chữ số, không chuyển Number.'),fix('9'.repeat(200),'9'.repeat(200),'200 chữ số giống nhau, tất cả hòa.') ]
};
const cycleCode=`N = int(input())
K = int(input())
a = N
b = K
while b > 0:
    r = a%b
    a = b
    b = r
p = a
ans = N//p
print(ans)`;
function lightsScene(N,K,a,b,r,p,ans,visited,stage,step){
 let s=bg('Vòng đèn và bước nhảy',N<=16?'Vẽ từng bóng thật; bắt đầu tại bóng số 1.':'Vòng ký hiệu; hiện các mốc bóng thật, không vẽ N bóng giả.');
 s+=rect(24,65,345,228,'#fff','#bed6e2',13)+rect(382,65,234,228,'#fff','#bed6e2',13);
 if(N<=16){const cx=196,cy=175,R=88;const pos=j=>[cx+R*Math.sin(2*Math.PI*(j-1)/N),cy-R*Math.cos(2*Math.PI*(j-1)/N)];s+=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#bbd9e4" stroke-width="3"/>`;
  for(let k=1;k<=N;k++){const [x,y]=pos(k),on=visited.includes(k),cur=k===visited.at(-1);s+=`<circle cx="${x}" cy="${y}" r="${N>12?11:15}" fill="${on?'#f8cf67':'#e2ecf1'}" stroke="${cur?'#bc7c19':'#9ab7c7'}" stroke-width="${cur?2.5:1}"/>`+txt(x,y+4,k,12,'#28536d','middle');}
  if(visited.length>1&&(stage==='walk'||stage==='return')){const [x1,y1]=pos(visited.at(-2)),[x2,y2]=pos(visited.at(-1));s+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}" fill="none" stroke="#309f8a" stroke-width="2.5" stroke-linecap="round"/>`;}
  s+=txt(cx,cy-4,'N = '+N,18,'#225d74','middle')+txt(cx,cy+18,'K = '+K,String(K).length>7?12:15,'#42728a','middle');s+=txt(37,283,stage==='return'?'Đã quay lại bóng 1.':stage==='walk'?'Bóng sáng là vị trí đã đi qua.':'Bóng 1 bật đầu tiên.',11,'#527487');
 }else{
  s+=`<circle cx="196" cy="139" r="53" fill="none" stroke="#aaccd8" stroke-width="5"/><circle cx="196" cy="86" r="10" fill="#f6cc64" stroke="#ba8422"/>`;
  s+=txt(196,137,'N = '+N,13,'#225d74','middle')+txt(196,157,'K = '+K,13,'#42728a','middle');
  if(ans!==null&&stage==='result'){const kn=K%N,marks=[0,...(ans>1?[1]:[]),...(ans>2?[2]:[]),...(ans>3?[ans-1]:[])];marks.forEach((t,j)=>{const lamp=Number((BigInt(t)*BigInt(kn))%BigInt(N))+1;s+=txt(37,211+j*16,`Bước ${t}: bóng ${lamp}`,12,'#476f82');});s+=txt(356,283,`Bước ${ans} về bóng 1`,12,'#227b66','end');}
  else s+=txt(37,224,'Bắt đầu ở bóng 1, tính chu kỳ bằng ƯCLN.',12,'#527487');
 }
 const pill=(y,label,value,color)=>rect(394,y,210,43,color,'none',8)+txt(405,y+14,label,10,'#4f7285')+txt(593,y+32,value,String(value).length>12?13:19,'#27627c','end',800);
 s+=pill(76,'EUCLID · a',a,'#deedfa')+pill(126,'EUCLID · b',b,'#e2edf8')+pill(176,'SỐ DƯ / ƯCLN',p!==null?p:r===null?'…':r,'#e3efe7')+pill(226,'SỐ BÓNG KHÁC NHAU',ans===null?'…':ans,'#fae8bf');
 s+=txt(24,310,stage==='walk'||stage==='return'?`Minh họa bước thật ${step}; mã Python không mô phỏng từng bước.`:'Quay về bóng 1 lần đầu thì các bóng trước đó đều khác nhau.',11,'#4a7487');
 return s;
}
const CK015={
 metric:{key:'ans',label:'Số bóng khác nhau'},
 hook:'Tìm lần đầu trở về bóng 1 bằng ƯCLN, không cần đi qua hàng tỉ bóng.',
 concept:[{title:'Vòng tròn có thể quay về đầu',text:'Sau t bước, vị trí là 1+(t*K)%N. Khi t*K chia hết cho N, trở về bóng 1.'},{title:'Ước chung lớn nhất',text:'p là số lớn nhất chia hết cả N và K; Euclid thay (a,b) bằng (b,a%b) tới khi b=0.'},{title:'Độ dài vòng lặp',text:'Chia N và K cho p được hai số nguyên tố cùng nhau. Lần đầu N chia hết t*K là t=N/p; mọi vị trí trước đó không lặp.'}],
 strategy:[{title:'Đọc hai số',formula:'a=N; b=K',text:'K có thể lớn hơn N hoặc chia hết cho N; Euclid không cần điều kiện K≤N.'},{title:'Tìm ƯCLN',formula:'while b>0: r=a%b; a=b; b=r',text:'Mỗi phép lấy dư giữ nguyên tập ước chung. Khi b=0, a là ƯCLN.'},{title:'Tính chu kỳ',formula:'ans = N//p',text:'Số bước để quay về 1 lần đầu cũng là số bóng khác nhau đã đi qua. Nếu p=N thì chỉ bật bóng 1.'}],
 python:cycleCode,parse(raw){const lines=String(raw).trim().split(/\r?\n/);if(lines.length!==2||lines.some(x=>!/^\d+$/.test(x.trim())))throw Error('Nhập N và K trên hai dòng, mỗi dòng một số nguyên dương.');const a=lines.map(x=>Number(x.trim()));if(a.some(v=>!Number.isSafeInteger(v)||v<1||v>1e12))throw Error('N và K phải từ 1 đến 10^12.');return a;},
 trace([N,K]){let a=N,b=K,r=null,p=null,ans=null,frames=[],visited=[1];
 const mk=(line,title,detail,stage='euclid',step=0,extra={})=>frame(line,title,detail,{N,K,a,b,r:r===null?'Chưa tính':r,p:p===null?'Chưa tính':p,ans:ans===null?'Chưa tính':ans,...extra},lightsScene(N,K,a,b,r,p,ans,visited,stage,step));
 frames.push(mk(4,'Bắt đầu ở bóng 1',`Vòng có ${N} bóng, mỗi bước đi ${K}, tương đương ${K%N} vị trí trong vòng.`));
 while(b>0){const oldA=a,oldB=b;r=a%b;a=b;b=r;frames.push(mk(8,'Một bước Euclid',`${oldA} % ${oldB} = ${r}; thay a bằng ${a}, b bằng ${b}.`));}
 p=a;frames.push(mk(9,'Ước chung lớn nhất',`b=0 nên p=a=${p}. Sau khi chia N và K cho p, hai số không còn ước chung nào lớn hơn 1.`));
 ans=N/p;frames.push(mk(10,'Tính số bóng khác nhau',`N//p = ${N}//${p} = ${ans}. Đúng ${ans} bước quay về bóng 1 lần đầu.`,N<=16?'euclid':'result'));
 if(N<=16){let cur=0;for(let t=1;t<=ans;t++){cur=(cur+K%N)%N;visited.push(cur+1);frames.push(mk(10,t===ans?'Minh họa quay lại đầu':'Minh họa bật bóng '+(cur+1),`Bước ${t}: tới bóng ${cur+1}. Đây là minh họa trên vòng nhỏ; chương trình đã tính chu kỳ bằng ƯCLN, không lặp từng bóng.`,t===ans?'return':'walk',t,{'Bước minh họa':t,'Bóng hiện tại':cur+1}));}}
 const output=String(ans);frames.push(mk(11,'In kết quả',`Số bóng khác nhau từng bật ít nhất một lần là ${ans}.`,N<=16?'return':'result',ans,{output}));return {output,frames};
 },
 quiz:[{prompt:'N=6, K=4: phép chia dư đầu tiên 6 % 4 bằng?',answer:'2',why:'6 chia 4 dư 2.'},{prompt:'ƯCLN của 6 và 4 là bao nhiêu?',answer:'2',why:'4 chia 2 dư 0, nên p=2.'},{prompt:'Có bao nhiêu bóng khác nhau?',answer:'3',why:'6//2=3; đi qua 1,5,3 rồi về 1.'}],
 mistake:{wrong:'ans = N//K',why:'K là khoảng nhảy, không phải khoảng giữa các bóng khác nhau duyệt được. Phải dùng ƯCLN; 6//4=1 nhưng thực tế ghé 3 bóng.',input:'6\n4',wrongOutput:'1'},
 challenge:{input:'7\n21',output:'1',why:'21 chia hết cho 7, mỗi bước quay lại vị trí 1, chỉ một bóng.'},
 tests:[fix('6\n4','3','Ví dụ gốc.'),fix('8\n3','8','Ví dụ gốc.'),fix('1\n1','1','Một bóng.'),fix('7\n21','1','K là bội N.'),fix('6\n14','3','K>N, tương đương bước 2.'),fix('12\n8','3','ƯCLN bằng 4.'),fix('10\n1','10','Đi từng bóng.'),fix('1000000000000\n1000000000000','1','Hai số ở giới hạn bằng nhau.'),fix('1000000000000\n999999999999','1000000000000','Hai số nguyên tố cùng nhau gần giới hạn.'),fix('1000000000000\n500000000000','2','Vòng lớn, chỉ hai bóng.') ]
};
const lessons={CS016,CK015};if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
