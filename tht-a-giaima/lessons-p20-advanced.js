(function(root){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const txt=(x,y,v,size=16,color='#234b63',anchor='start',weight=700)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" font-size="${size}" font-weight="${weight}">${esc(v)}</text>`;
const rect=(x,y,w,h,fill,stroke='none',r=0)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
const bg=(title,sub)=>rect(0,0,640,320,'#edf5fa','none',20)+txt(24,30,title,20)+txt(24,51,sub,13,'#4c6a83');
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const fix=(input,output,why)=>({input,output,why});
const bellCode=`P,N = map(int,input().split())
tong = 7*60+(N-1)*P
ngay = tong//1440+1
con = tong%1440
H = con//60
M = con%60
print(ngay)
print(H,M)`;
function bellScene(P,N,tong,ngay,con,H,M,stage){
 let s=bg('Chuông trường reo lần thứ N','Lần thứ 1 lúc 07:00 ngày 1; chỉ có N−1 khoảng thời gian.');
 const pill=(x,y,w,label,v,color)=>rect(x,y,w,44,color,'none',9)+txt(x+11,y+14,label,10,'#52778b')+txt(x+w-11,y+32,v,String(v).length>13?12:19,'#286077','end',800);
 s+=pill(24,66,286,'CHU KỲ P (PHÚT)',P,'#dcebf8')+pill(330,66,286,'N−1 KHOẢNG THẬT',N-1n,'#dceee6');
 s+=rect(24,122,592,65,'#fff','#bed6df',11)+txt(36,139,'PHÚT TỪ 00:00 NGÀY 1',11,'#52758b')+txt(36,170,stage>=1?tong:'…',String(tong).length>13?15:22,'#28617b', 'start',800);
 s+=txt(604,139,'MỐC GỐC + PHẦN THÊM',10,'#547786','end')+txt(604,169,stage>=1?'420 + '+String((N-1n)*P):'7 giờ = 420 phút',String(tong).length>13?12:15,'#47798a','end');
 s+=rect(24,199,350,105,'#dceee6','none',11)+txt(36,217,'NGÀY ĐÍCH · CHIA 1440',11,'#4f786c')+txt(36,244,stage>=2?ngay:'…',String(ngay).length>10?17:22,'#236e5d');
 const x=36,w=326,p=Number(con)/1440;s+=rect(x,256,w,16,'#edf4ef','none',6)+rect(x,256,stage>=3?w*p:0,16,'#72c2a5','none',6);
 s+=txt(x,290,'00:00',11,'#52778b')+txt(x+w,290,'24:00',11,'#52778b','end');
 if(stage>=3){const xx=x+w*p;s+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M ${xx} 251 V 276" fill="none" stroke="#2c8f75" stroke-width="3" stroke-linecap="round"/>`;}
 s+=rect(386,199,230,105,'#f8e8bf','none',11)+txt(398,217,'PHÚT TRONG NGÀY',11,'#846b35')+txt(604,237,stage>=3?con:'…',17,'#775b23','end');
 const clock=stage>=4?String(H).padStart(2,'0')+':'+String(M).padStart(2,'0'):'––:––';
 s+=txt(501,276,clock,33,'#7d6229','middle',800)+txt(501,295,'Đồng hồ 24 giờ',11,'#8b733f','middle');
 s+=txt(24,315,'Các ngày trọn vẹn được gộp bằng phép chia; không mô phỏng từng lần reo.',10,'#52758b');
 return s;
}
const TG045={
 metric:{key:'tong',label:'Tổng phút từ mốc 0'},
 hook:'Tính phút kể từ đầu ngày 1, chia thành số ngày trọn vẹn rồi đổi phút trong ngày ra giờ và phút.',
 concept:[{title:'Lần đầu là mốc 7 giờ',text:'Lần thứ nhất đã ở 7×60=420 phút sau 00:00 ngày 1. Đến lần thứ N chỉ thêm N−1 khoảng P.'},{title:'Mỗi ngày 1440 phút',text:'Chia tổng phút cho 1440 ra số ngày đã trôi qua. Vì ngày đầu đánh số 1 nên cộng thêm 1.'},{title:'Đồng hồ trong ngày',text:'Phần dư khi chia 1440 nằm trong 0…1439; chia 60 lấy giờ, số dư lấy phút.'}],
 strategy:[{title:'Tổng phút tuyệt đối',formula:'tong=7*60+(N-1)*P',text:'Không nhân N*P vì lần thứ 1 đã reo ở mốc gốc.'},{title:'Số thứ tự ngày',formula:'ngay=tong//1440+1; con=tong%1440',text:'Phân biệt số ngày đã qua và ngày đang đứng; cộng 1 cho chỉ số ngày.'},{title:'Tách giờ/phút',formula:'H=con//60; M=con%60',text:'In ngày ở dòng thứ nhất, H M ở dòng thứ hai. Giữ số nguyên chính xác.'}],
 python:bellCode,parse(raw){const s=String(raw).trim();if(!/^\d+[^\S\r\n]+\d+$/.test(s))throw Error('Nhập P và N trên một dòng, hai số nguyên dương.');const [P,N]=s.split(/\s+/).map(BigInt);if(P<1n||P>10000n||N<1n||N>1000000000000n)throw Error('P từ 1 đến 10^4; N từ 1 đến 10^12.');return [P,N];},
 trace([P,N]){const tong=420n+(N-1n)*P,ngay=tong/1440n+1n,con=tong%1440n,H=con/60n,M=con%60n,output=ngay+'\n'+H+' '+M;
 const mk=(line,title,detail,stage,vars)=>frame(line,title,detail,Object.fromEntries(Object.entries({P,N,...vars}).map(([k,v])=>[k,typeof v==='bigint'?v.toString():v])),bellScene(P,N,tong,ngay,con,H,M,stage));
 return {output,frames:[
 mk(1,'Nhận chu kỳ và lần reo',`Lần 1 lúc 07:00 ngày 1; lần ${N} cách lần đầu ${N-1n} khoảng.`,0,{tong:'Chưa tính'}),
 mk(2,'Tính phút tuyệt đối',`420 + (${N}−1)×${P} = ${tong} phút.`,1,{tong}),
 mk(3,'Tính ngày đang đứng',`${tong}//1440+ 1 = ${ngay}. Cộng 1 vì bắt đầu ngày thứ nhất.`,2,{tong,ngay}),
 mk(4,'Lấy phút trong ngày',`${tong}%1440=${con} phút kể từ 00:00 ngày ${ngay}.`,3,{tong,ngay,con}),
 mk(6,'Tách giờ và phút',`${con}//60=${H} giờ, ${con}%60=${M} phút.`,4,{tong,ngay,con,H,M}),
 mk(8,'In hai dòng',`Ngày ${ngay}, lúc ${H} giờ ${M} phút.`,4,{tong,ngay,H,M,output})]};
 },
 quiz:[{prompt:'Ví dụ N=5 có bao nhiêu khoảng sau lần đầu?',answer:'4',why:'N−1=4.'},{prompt:'P=45, tổng thời gian thêm bao nhiêu phút?',answer:'180',why:'4×45=180.'},{prompt:'Lần thứ 5 reo lúc mấy giờ?',answer:'10',why:'07:00 +3 giờ =10:00.'}],
 mistake:{wrong:'tong = 420+N*P',why:'Lần thứ 1 đã là mốc 07:00. Dùng N thay N−1 cộng thừa một chu kỳ; P=45,N=5 sai thành 10:45.',input:'45 5',wrongOutput:'1\n10 45'},
 challenge:{input:'1020 2',output:'2\n0 0',why:'420+1020=1440; đúng đầu ngày 2.'},
 tests:[fix('45 5','1\n10 0','Ví dụ gốc.'),fix('60 20','2\n2 0','Ví dụ gốc.'),fix('1 1','1\n7 0','Lần đầu không cộng.'),fix('1 2','1\n7 1','Thêm một phút.'),fix('1019 2','1\n23 59','Ngay trước đổi ngày.'),fix('1020 2','2\n0 0','Đúng nửa đêm.'),fix('1440 2','2\n7 0','Một chu kỳ cả ngày.'),fix('10000 2','8\n5 40','Chu kỳ vượt nhiều ngày.'),fix('1 1000000000000','694444445\n17 39','N giới hạn.'),fix('10000 1000000000000','6944444444438\n19 0','Tổng phút gần 10^16.') ]
};
const profitCode=`N = int(input())
a = list(map(int,input().split()))
min_gia = a[0]
lai1 = 0
lai_nhieu = 0
for i in range(1,N):
    lai1 = max(lai1,a[i]-min_gia)
    min_gia = min(min_gia,a[i])
    if a[i] > a[i-1]:
        lai_nhieu += a[i]-a[i-1]
print(lai1,lai_nhieu)`;
function tradeScene(a,i,min_gia,minIdx,lai1,laiMore,buy,sell,stage){
 const N=a.length,start=Math.max(0,Math.min(i-4,Math.max(0,N-10))),end=Math.min(N,start+10),arr=a.slice(start,end),max=Math.max(...arr),min=Math.min(...arr),scale=Math.max(1,max-min),X=j=>36+(j-start)*568/Math.max(1,arr.length-1),Y=v=>178-(v-min)*88/scale;
 let s=bg('Hai kịch bản mua bán một giỏ','Một lượt: mua trước bán sau. Nhiều lượt: chỉ giữ tối đa một giỏ.');
 s+=rect(24,66,592,141,'#fff','#bed6df',12)+txt(36,84,`GIÁ NGÀY ${start+1}–${end}/${N} · tỉ lệ theo cửa sổ`,11,'#52778b')+txt(604,84,`Ngày đang xét ${i+1}`,11,'#52778b','end');
 for(let j=start+1;j<end;j++){const rising=a[j]>a[j-1],col=rising?'#67bda0':'#b0c4d2';s+=`<path d="M ${X(j-1)} ${Y(a[j-1])} L ${X(j)} ${Y(a[j])}" stroke="${col}" stroke-width="2.8" fill="none" stroke-linecap="round"/>`;}
 for(let j=start;j<end;j++){const x=X(j),y=Y(a[j]),active=j===i;s+=`<circle cx="${x}" cy="${y}" r="${active?6:4}" fill="${active?'#e8b451':'#7296a9'}" stroke="${active?'#b4872b':'#fff'}" stroke-width="1.5"/>`+txt(x,197,j+1,10,'#52758b','middle');}
 if(i>=start&&i<end){const x=X(i),y=Y(a[i]);s+=txt(Math.max(70,Math.min(570,x)),Math.max(100,y-9),a[i],String(a[i]).length>7?10:12,'#956a1e','middle',800);}
 if(stage==='done'&&buy!==null&&buy>=start&&sell<end)s+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M ${X(buy)} ${Y(a[buy])} Q ${(X(buy)+X(sell))/2} 91 ${X(sell)} ${Y(a[sell])}" fill="none" stroke="#d49e38" stroke-width="2.4" stroke-linecap="round"/>`;
 s+=rect(24,219,190,54,'#dcebf8','none',9)+txt(35,236,'GIÁ THẤP ĐÃ GẶP',10,'#52778b')+txt(35,260,min_gia,String(min_gia).length>8?13:18,'#2a6481')+txt(204,267,'Ngày '+(minIdx+1),10,'#52778b','end');
 s+=rect(225,219,190,54,'#f9e8bf','none',9)+txt(236,236,'LÃI 1 LƯỢT',10,'#8c6c2b')+txt(236,260,lai1,String(lai1).length>8?13:20,'#806126');
 s+=rect(426,219,190,54,'#dceee6','none',9)+txt(437,236,'LÃI NHIỀU LƯỢT',10,'#4d786b')+txt(437,260,laiMore,String(laiMore).length>10?13:20,'#246e5b');
 s+=txt(24,291,buy===null?'Một lượt: chưa có lãi, có thể không giao dịch.':`Một lượt tốt nhất: mua ngày ${buy+1}, bán ngày ${sell+1}`,12,'#53758a');
 s+=txt(24,312,'Đoạn đi lên màu xanh: phần lãi cộng dồn; cửa sổ hiển thị không bỏ qua dữ liệu.',10,'#52758b');
 return s;
}
const DL103={
 metric:{key:'lai_nhieu',label:'Lãi nhiều lượt'},
 hook:'Duyệt giá một lần: giữ giá mua rẻ nhất đã gặp và cộng riêng mọi bước tăng giá.',
 concept:[{title:'Một lượt duy nhất',text:'Mỗi ngày bán chỉ có thể mua vào ngày trước. Giá mua tốt nhất là giá thấp nhất trước ngày bán.'},{title:'Nhiều lượt không chồng chéo',text:'Lãi một lượt bằng tổng các chênh lệch ngày kề nhau trong đoạn nắm giữ. Chỉ chọn các bước tăng có lợi.'},{title:'Không giữ quá một giỏ',text:'Mua ở đầu dải tăng và bán ở cuối dải tăng, sau đó mới mua tiếp. Có thể ghép các bước tăng liên tục thành một lượt.'}],
 strategy:[{title:'Mốc ban đầu',formula:'min_gia=a[0]; lai1=0; lai_nhieu=0',text:'Nếu không có lãi, không giao dịch nên đáp án 0.'},{title:'Một lượt',formula:'lai1=max(lai1,a[i]-min_gia); min_gia=min(min_gia,a[i])',text:'Tính lãi bán hôm nay với giá mua trước đó trước khi cập nhật giá thấp nhất.'},{title:'Nhiều lượt',formula:'if a[i]>a[i-1]: lai_nhieu += a[i]-a[i-1]',text:'Cộng mọi bước tăng. Mỗi lượt mua/bán không chồng chéo đạt đúng tổng tăng dương.'}],
 python:profitCode,parse(raw){const lines=String(raw).trim().split(/\r?\n/);if(lines.length!==2||!/^\d+$/.test(lines[0].trim()))throw Error('Dòng 1 N, dòng 2 N giá nguyên dương.');const N=Number(lines[0].trim());if(!Number.isSafeInteger(N)||N<2||N>100000)throw Error('N từ 2 đến 100000.');const t=lines[1].trim().split(/\s+/);if(t.length!==N||t.some(x=>!/^\d+$/.test(x)))throw Error('Cần đúng N giá nguyên dương.');const a=t.map(Number);if(a.some(v=>!Number.isSafeInteger(v)||v<1||v>1e9))throw Error('Mỗi giá từ 1 đến 10^9.');return a;},
 trace(a){const N=a.length,stride=Math.max(1,Math.ceil((N-1)/28));let min_gia=a[0],minIdx=0,lai1=0,lai_nhieu=0,buy=null,sell=null,frames=[],prev=0;
 const mk=(line,title,detail,i,stage,vars)=>frame(line,title,detail,{N,i,min_gia,lai1,lai_nhieu,...vars},tradeScene(a,i,min_gia,minIdx,lai1,lai_nhieu,buy,sell,stage));
 frames.push(mk(5,'Mở ngày đầu','Giá thấp nhất ban đầu là giá ngày 1; chưa có ngày bán sau đó.',0,'start',{}));
 for(let i=1;i<N;i++){const priorMin=min_gia,candidate=a[i]-priorMin,delta=a[i]-a[i-1],updated=candidate>lai1;if(updated){lai1=candidate;buy=minIdx;sell=i;}if(a[i]<min_gia){min_gia=a[i];minIdx=i;}if(delta>0)lai_nhieu+=delta;
  if(i<10||i===N-1||i%stride===0||updated&&N<=60){const gap=i-prev-1;frames.push(mk(delta>0?10:9,'Xét ngày '+(i+1),(gap>0?`Đã duyệt chính xác ${gap} ngày ở giữa (gộp hiển thị). `:'')+`Bán hôm nay với giá mua thấp trước đó ${priorMin} cho lãi ${candidate}; giữ max ${lai1}. Bước kề ${delta>0?'tăng '+delta+' → cộng lãi nhiều lượt':'không tăng → không cộng'}.`,i,'scan',{candidate,delta,'Ngày giá thấp':minIdx+1}));prev=i;}
 }
 const output=lai1+' '+lai_nhieu;frames.push(mk(11,'In hai lợi nhuận',`Đã xét đủ ${N} ngày. Một lượt tối đa ${lai1}; nhiều lượt tối đa ${lai_nhieu}.`,N-1,'done',{'Mua tốt nhất':buy===null?'Không giao dịch':buy+1,'Bán tốt nhất':sell===null?'Không giao dịch':sell+1,output}));return {output,frames};},
 quiz:[{prompt:'Ví dụ 1, mua giá 1 rồi bán giá 6 lãi bao nhiêu?',answer:'5',why:'6−1=5.'},{prompt:'Bước tăng từ giá 1 đến 5 đóng góp mấy đồng?',answer:'4',why:'5−1=4.'},{prompt:'Hai mức lãi tối đa của ví dụ 1 (hai số)?',answer:'5 7',why:'Một lượt 5; nhiều lượt 4+3=7.'}],
 mistake:{wrong:'Lãi nhiều lượt = max(a)-min(a) (chỉ chọn một lượt).',why:'Nhiều lượt có thể chốt lãi rồi mua lại khi giá giảm. Ví dụ 1: một lượt lãi5, nhiều lượt lãi4+3=7.',input:'6\n7 1 5 3 6 4',wrongOutput:'5 5'},
 challenge:{input:'5\n1 5 2 6 3',output:'5 8',why:'Một lượt mua 1 bán 6 lãi5. Nhiều lượt mua1 bán5 rồi mua2 bán6, lãi4+4=8.'},
 tests:[fix('6\n7 1 5 3 6 4','5 7','Ví dụ gốc.'),fix('5\n2 4 6 8 10','8 8','Ví dụ gốc.'),fix('2\n1 2','1 1','Hai ngày tăng.'),fix('2\n2 1','0 0','Không có lãi.'),fix('4\n5 5 5 5','0 0','Giá bằng nhau.'),fix('4\n9 1 8 2','7 7','Giá mua thấp ở giữa.'),fix('5\n1 5 2 6 3','5 8','Nhiều lượt có lãi hơn.'),fix('5\n9 8 7 6 5','0 0','Giảm liên tục.'),fix('100000\n'+Array.from({length:100000},(_,i)=>i%2?1000000000:1).join(' '),'999999999 49999999950000','Giới hạn, nhiều lượt xen kẽ.'),fix('100000\n'+Array(100000).fill(1000000000).join(' '),'0 0','Giới hạn, không có lãi.') ]
};
const lessons={TG045,DL103};if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
