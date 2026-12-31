(function(root){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const txt=(x,y,v,size=16,color='#234b63',anchor='start',weight=700)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" font-size="${size}" font-weight="${weight}">${esc(v)}</text>`;
const rect=(x,y,w,h,fill,stroke='none',r=0)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const fix=(input,output,why)=>({input,output,why});
const bg=(title,sub)=>rect(0,0,640,320,'#edf5fa','none',20)+txt(24,30,title,20)+txt(24,51,sub,13,'#4c6a83');
const leap=y=>y%400===0||y%4===0&&y%100!==0;
const dayCount=(m,y)=>m===2?(leap(y)?29:28):[31,0,31,30,31,30,31,31,30,31,30,31][m-1];
function monthStart(m,y){let a=y-1,v=a*365+Math.floor(a/4)-Math.floor(a/100)+Math.floor(a/400);for(let k=1;k<m;k++)v+=dayCount(k,y);return v%7;}
const tgCode=`D,M,Y = map(int,input().split())
K = int(input())
days = [31,28,31,30,31,30,31,31,30,31,30,31]
while K > 0:
    so_ngay = days[M-1]
    if M == 2 and (Y%400==0 or (Y%4==0 and Y%100!=0)):
        so_ngay = 29
    con_lai = so_ngay-D
    if K <= con_lai:
        D += K
        K = 0
    else:
        K -= con_lai+1
        D = 1
        M += 1
        if M == 13:
            M = 1
            Y += 1
print(D,M,Y)`;
function calendar(D,M,Y,K,totalK,stage){
 const days=dayCount(M,Y),start=monthStart(M,Y);
 let s=bg('Lịch chăm sóc vườn cây','Dương lịch · ngày đầu tiên của năm 1 tính theo lịch Gregory.');
 s+=rect(24,66,355,226,'#fff','#bed5df',14)+txt(43,88,`THÁNG ${M} / ${Y}`,18,'#2a6178');
 const names=['T2','T3','T4','T5','T6','T7','CN'];names.forEach((n,i)=>s+=txt(51+i*46,111,n,10,'#5b7891','middle'));
 for(let d=1;d<=days;d++){const pos=start+d-1,col=pos%7,row=Math.floor(pos/7),x=31+46*col,y=121+27*row,sel=d===D,fill=sel?'#66b99e':stage==='measure'&&d>D?'#dbeafa':'#f0f5f8';s+=rect(x,y,40,24,fill,sel?'#2e8c74':'none',6)+txt(x+20,y+16,d,12,sel?'#15483b':'#36586e','middle');}
 s+=rect(396,66,220,226,'#fff','#bed5df',13);
 const pill=(y,label,val,color)=>rect(407,y,198,42,color,'none',9)+txt(419,y+13,label,11,'#54768b')+txt(594,y+32,val,18,'#225775','end',800);
 s+=pill(77,'NGÀY ĐANG ĐỨNG',D+'/'+M+'/'+Y,'#dbeee8');
 s+=pill(128,'SỐ NGÀY CỦA THÁNG',days,'#e1ebfb');
 s+=pill(179,'K CÒN LẠI',K,'#fae8bd');
 s+=pill(230,'ĐÃ ĐI QUA',totalK-K,'#e2efe5');
 if(stage==='done')s+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M 571 276 l 8 8 17 -17" fill="none" stroke="#21886f" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`;
 s+=txt(24,310,stage==='done'?'K = 0: đã tới đúng ngày đích.':stage==='measure'?`Từ ngày ${D} đến cuối tháng còn ${days-D} ngày; qua ngày 1 cần thêm 1 ngày.`:'Mỗi mốc chuyển tháng giữ đúng ngày còn lại.',11,'#507185');
 return s;
}
const TG010={
 metric:{key:'K',label:'Số ngày còn lại'},
 hook:'Đi theo từng tháng, tính tháng Hai theo năm nhuận, rồi dừng đúng ngày K đã cho.',
 concept:[{title:'Ngày bắt đầu chưa cộng',text:'Sau K ngày nghĩa là ngày bắt đầu tính như mốc 0. Từ ngày 27 đến 29 là 2 ngày.'},{title:'Tháng Hai đặc biệt',text:'Năm chia hết cho 400 hoặc chia hết cho 4 mà không chia hết cho 100 là năm nhuận; tháng Hai có 29 ngày.'},{title:'Qua tháng và qua năm',text:'Từ ngày D đến cuối tháng có số_ngày−D ngày; sang ngày 1 tháng sau cần thêm đúng một ngày. Sau tháng 12 là tháng 1 năm sau.'}],
 strategy:[{title:'Số ngày tháng hiện tại',formula:'so_ngay = days[M-1]',text:'Điều chỉnh thành 29 nếu tháng 2 của năm nhuận.'},{title:'Nếu vẫn trong tháng',formula:'if K <= con_lai: D += K; K = 0',text:'Đặt con_lai = so_ngay−D. Còn đủ chỗ trong tháng thì cộng thẳng và kết thúc.'},{title:'Nếu sang tháng sau',formula:'K -= con_lai+1; D=1; M+=1',text:'Trừ đúng số ngày từ mốc hiện tại tới ngày 1 tháng tiếp theo. M=13 thì đổi thành 1, tăng Y một năm.'}],
 python:tgCode,parse(raw){const lines=String(raw).trim().split(/\r?\n/);if(lines.length!==2||!/^\d+[^\S\r\n]+\d+[^\S\r\n]+\d+$/.test(lines[0].trim())||!/^\d+$/.test(lines[1].trim()))throw Error('Dòng 1 nhập D M Y; dòng 2 nhập K.');const [D,M,Y]=lines[0].trim().split(/\s+/).map(Number),K=Number(lines[1].trim());if(![D,M,Y,K].every(Number.isSafeInteger)||Y<1||Y>100000||M<1||M>12||D<1||D>dayCount(M,Y)||K<1||K>100000)throw Error('Ngày phải hợp lệ; Y và K từ 1 đến 100000.');return [D,M,Y,K];},
 trace([D,M,Y,K]){const totalK=K,frames=[],stride=Math.max(1,Math.ceil(totalK/750));let moves=0,lastShown=0;
 const mk=(line,title,detail,stage,extra={})=>frame(line,title,detail,{D,M,Y,K,'Đã qua':totalK-K,...extra},calendar(D,M,Y,K,totalK,stage));
 frames.push(mk(3,'Xác định ngày bắt đầu',`Mốc ${D}/${M}/${Y}, còn ${K} ngày cần cộng.`,'start'));
 while(K>0){const so_ngay=dayCount(M,Y),con_lai=so_ngay-D,inside=K<=con_lai,show=moves<3||moves%stride===0||inside;
  if(show){const gap=moves-lastShown;frames.push(mk(8,'Đo số ngày còn lại',(gap>0?`Đã nhảy chính xác ${gap} tháng giữa các mốc (gộp hiển thị). `:'')+`Tháng ${M} năm ${Y} có ${so_ngay} ngày${M===2?(leap(Y)?' (năm nhuận)':' (không nhuận)'):''}; còn ${con_lai} ngày đến cuối tháng.`,'measure',{so_ngay,con_lai}));lastShown=moves;}
  if(inside){const spend=K;D+=K;K=0;frames.push(mk(11,'Cộng trong tháng',`Cộng ${spend} ngày, không cần qua tháng mới.`,'done',{so_ngay,con_lai}));break;}
  const spend=con_lai+1;K-=spend;D=1;M++;const crossYear=M===13;if(crossYear){M=1;Y++;}moves++;
  if(show||K===0){frames.push(mk(crossYear?18:15,crossYear?'Qua năm mới':'Nhảy sang ngày 1',`Đi ${spend} ngày tới ${D}/${M}/${Y}, còn ${K} ngày.`,'step'));lastShown=moves;}
 }
 const output=D+' '+M+' '+Y;frames.push(mk(19,'In ngày đích',`Đã cộng đúng ${totalK} ngày, qua ${moves} lần chuyển tháng. Kết quả ${D}/${M}/${Y}.`,'done',{output,'Số lần qua tháng':moves}));return {output,frames};},
 quiz:[{prompt:'Tháng 2 năm 2024 có bao nhiêu ngày?',answer:'29',why:'2024 chia hết cho 4 và không chia hết cho 100.'},{prompt:'Từ 27/2 đến hết tháng còn bao nhiêu ngày?',answer:'2',why:'29−27=2.'},{prompt:'Sau 5 ngày kể từ 27/2/2024, ngày trong tháng 3 là ngày mấy?',answer:'3',why:'Đi 3 ngày đến 1/3, còn 2 ngày → 3/3.'}],
 mistake:{wrong:'K -= con_lai (quên +1 khi sang tháng mới)',why:'Để tới ngày 1 tháng sau phải đi thêm một ngày kể từ cuối tháng. Quên +1 làm kết quả muộn một ngày.',input:'27 2 2024\n5',wrongOutput:'4 3 2024'},
 challenge:{input:'28 2 1900\n1',output:'1 3 1900',why:'1900 chia hết cho 100 nhưng không chia hết 400, không nhuận.'},
 tests:[fix('27 2 2024\n5','3 3 2024','Ví dụ gốc.'),fix('25 12 2025\n10','4 1 2026','Ví dụ gốc.'),fix('28 2 1900\n1','1 3 1900','Thế kỷ không nhuận.'),fix('28 2 2000\n1','29 2 2000','Thế kỷ nhuận.'),fix('29 2 2000\n1','1 3 2000','Qua ngày nhuận.'),fix('31 12 1\n1','1 1 2','Qua năm rất nhỏ.'),fix('1 1 1\n1','2 1 1','Năm 1, một ngày.'),fix('30 4 2025\n1','1 5 2025','Tháng có 30 ngày.'),fix('1 1 1\n100000','17 10 274','K giới hạn.'),fix('31 12 100000\n100000','16 10 100274','Vượt Y đầu vào 100000, vẫn hợp lệ ở đầu ra.') ]
};
const dlCode=`N,K = map(int,input().split())
a = list(map(int,input().split()))
tong = sum(a[:K])
lon_nhat = tong
for i in range(K,N):
    tong += a[i]-a[i-K]
    if tong > lon_nhat:
        lon_nhat = tong
print(lon_nhat)`;
function windowScene(a,K,start,bestStart,tong,best,leave,enter,stage){
 const n=a.length,end=start+K-1;let indices=[];
 if(n<=10)indices=Array.from({length:n},(_,j)=>j);
 else{const l=Math.max(0,start-1),r=enter===null?end:enter;
  if(r-l<=8){const lo=Math.max(0,Math.min(l,n-10));indices=Array.from({length:10},(_,j)=>lo+j);}
  else{const lo=Math.max(0,Math.min(l,n-4)),hi=Math.max(lo+4,Math.min(r-2,n-4));indices=[...Array.from({length:4},(_,j)=>lo+j),-1,...Array.from({length:4},(_,j)=>hi+j).filter(v=>v<n)];}}
 let s=bg('Cửa sổ K gian hàng liên tiếp',stage==='done'?'Xem lại đoạn kỷ lục; tổng lần xét cuối ghi riêng.':'Dịch sang phải: bỏ một gian cũ, nhận một gian mới.');
 s+=txt(24,76,`Vị trí cửa sổ: ${start+1}–${end+1} / ${n}`,13,'#4c6e86')+txt(616,76,n>10?'Cửa sổ hiển thị · phần ngoài vẫn được tính':'Hiển thị đủ dãy',12,'#4c6e86','end');
 indices.forEach((j,k)=>{const x=24+k*59;if(j<0){s+=txt(x+24,112,'…',22,'#7898a9','middle');return;}
  const inside=j>=start&&j<=end,bestInside=j>=bestStart&&j<bestStart+K,fill=j===leave?'#f5dcdc':j===enter?'#fae8ad':inside?'#cbeee2':'#fff',stroke=bestInside?'#518fbb':j===leave?'#bd7272':j===enter?'#ba8527':'#b0c8d6';
  s+=rect(x,86,48,47,fill,stroke,7)+txt(x+24,104,'#'+(j+1),j>=999?9:11,'#4d728a','middle')+txt(x+24,124,a[j],String(a[j]).length>7?8:14,'#244c65','middle',800);
 });
 s+=rect(24,145,592,36,'#fff','#bfd5df',9);
 s+=txt(36,160,'BỎ',10,'#9c5255')+txt(36,175,leave===null?'…':a[leave],String(a[leave]).length>8?10:14,'#974f4e');
 s+=txt(240,160,'THÊM',10,'#996a22')+txt(240,175,enter===null?'…':a[enter],String(a[enter]).length>8?10:14,'#865b18');
 s+=txt(604,169,'Giữ đúng '+K+' gian',12,'#4c7889','end');
 s+=rect(24,192,592,82,'#fff','#c0d8e2',12);
 const scale=Math.max(1,tong,best),w=356;
 s+=txt(36,208,stage==='done'?'TỔNG LẦN XÉT CUỐI':'TỔNG CỬA SỔ',11,'#4c7586')+txt(36,230,tong,String(tong).length>10?13:18,'#28658a');
 s+=rect(247,202,w,25,'#e2edf7','none',7)+rect(247,202,w*tong/scale,25,'#70afd9','none',7);
 s+=txt(36,246,'TỔNG KỶ LỤC',11,'#537d70')+txt(36,267,best,String(best).length>10?13:18,'#19715e');
 s+=rect(247,239,w,25,'#e1efe7','none',7)+rect(247,239,w*best/scale,25,'#65bba0','none',7);
 s+=txt(24,295,`Kỷ lục ở vị trí ${bestStart+1}–${bestStart+K}`,13,'#4f7485');
 if(stage==='update')s+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M 568 281 l 8 8 20 -17" fill="none" stroke="#21866f" stroke-width="3" stroke-linecap="round"/>`;
 s+=txt(616,311,'Đỏ bỏ · vàng thêm · xanh cửa sổ · viền xanh kỷ lục',10,'#55798d','end');
 return s;
}
const DL009={
 metric:{key:'lon_nhat',label:'Tổng kỷ lục'},
 hook:'Không cần cộng lại tất cả K số ở mỗi bước: giữ tổng, bỏ số rời và thêm số mới.',
 concept:[{title:'Đúng K và liên tiếp',text:'Chọn các phần tử đứng sát cạnh. Không được sắp xếp hay chọn K số xa nhau.'},{title:'Cửa sổ trượt',text:'Hai cửa sổ liền nhau có chung K−1 phần tử. Chỉ thay hai số ở đầu và cuối.'},{title:'Giữ tổng lớn nhất',text:'Sau mỗi lần dịch, so tổng mới với kỷ lục. Duyệt đủ N−K+1 cửa sổ.'}],
 strategy:[{title:'Cửa sổ đầu',formula:'tong = sum(a[:K]); lon_nhat = tong',text:'Cộng K số đầu tiên; đây là tổng hợp lệ đầu tiên.'},{title:'Dịch một bước',formula:'tong += a[i]-a[i-K]',text:'a[i] vừa vào cửa sổ, a[i-K] vừa rời. Giữ đúng K số liên tiếp.'},{title:'Giữ kỷ lục',formula:'if tong > lon_nhat: lon_nhat = tong',text:'Nếu tổng mới lớn hơn, cập nhật. Cuối cùng in tổng lớn nhất.'}],
 python:dlCode,parse(raw){const lines=String(raw).trim().split(/\r?\n/);if(lines.length!==2||!/^\d+[^\S\r\n]+\d+$/.test(lines[0].trim()))throw Error('Dòng 1 nhập N K, dòng 2 nhập đúng N số.');const [n,K]=lines[0].trim().split(/\s+/).map(Number);if(![n,K].every(Number.isSafeInteger)||K<1||n<K||n>100000)throw Error('Giới hạn 1 ≤ K ≤ N ≤ 100000.');const tokens=lines[1].trim().split(/\s+/);if(tokens.length!==n||tokens.some(t=>!/^\d+$/.test(t)))throw Error('Cần đúng N số tự nhiên ở dòng 2.');const a=tokens.map(Number);if(a.some(v=>!Number.isSafeInteger(v)||v<0||v>1e9))throw Error('Mỗi số phải từ 0 đến 10^9.');return {a,K};},
 trace({a,K}){const N=a.length;let tong=a.slice(0,K).reduce((s,v)=>s+v,0),lon_nhat=tong,bestStart=0,frames=[],prev=0,stride=Math.max(1,Math.ceil((N-K)/28));
 frames.push(frame(4,'Tính cửa sổ đầu',`K=${K}, cộng ${K} số đầu được ${tong}. Đây là kỷ lục ban đầu.`,{N,K,tong,lon_nhat,'Vị trí đầu':1},windowScene(a,K,0,0,tong,lon_nhat,null,null,'start')));
 for(let i=K;i<N;i++){const leave=i-K,enter=i,start=i-K+1,previous=tong;tong+=a[enter]-a[leave];const updated=tong>lon_nhat;if(updated){lon_nhat=tong;bestStart=start;}
  if(start<10||start===N-K||start%stride===0||(updated&&N<=60)){const gap=start-prev-1;frames.push(frame(updated?8:6,updated?'Tổng mới lập kỷ lục':'Dịch cửa sổ',(gap>0?`Đã xét ${gap} cửa sổ ở giữa (gộp hiển thị). `:'')+`Bỏ ${a[leave]}, thêm ${a[enter]}: ${previous} − ${a[leave]} + ${a[enter]} = ${tong}.`+(updated?' Cập nhật kỷ lục.':' Giữ kỷ lục.'),{i,tong,lon_nhat,'Vị trí đầu':start+1,'Vị trí kỷ lục':bestStart+1,leave:a[leave],enter:a[enter]},windowScene(a,K,start,bestStart,tong,lon_nhat,leave,enter,updated?'update':'slide')));prev=start;}
 }
 const output=String(lon_nhat);frames.push(frame(9,'In tổng lớn nhất',`Đã xét đúng ${N-K+1} cửa sổ. Tổng lớn nhất ${lon_nhat} ở đoạn vị trí ${bestStart+1}–${bestStart+K}.`,{N,K,tong,lon_nhat,'Vị trí kỷ lục':bestStart+1,output},windowScene(a,K,bestStart,bestStart,tong,lon_nhat,null,null,'done')));return {output,frames};},
 quiz:[{prompt:'Tổng cửa sổ đầu tiên của ví dụ 1 là bao nhiêu?',answer:'8',why:'2+5+1=8.'},{prompt:'Dịch một bước, bỏ 2 và thêm 8: tổng mới?',answer:'14',why:'8−2+8=14.'},{prompt:'Tổng lớn nhất sau khi xét hết?',answer:'15',why:'Đoạn 8,3,4 có tổng 15.'}],
 mistake:{wrong:'tong += a[i] (quên trừ a[i-K])',why:'Cửa sổ phải có đúng K phần tử. Chỉ thêm mà không bỏ làm tổng của nhiều hơn K phần tử, kết quả sai.',input:'6 3\n2 5 1 8 3 4',wrongOutput:'23'},
 challenge:{input:'5 2\n10 0 10 1 1',output:'11',why:'Tổng các cặp là 10,10,11,2; không chọn hai số 10 không kề nhau.'},
 tests:[fix('6 3\n2 5 1 8 3 4','15','Ví dụ gốc.'),fix('5 2\n7 4 9 8 2','17','Ví dụ gốc.'),fix('1 1\n0','0','N nhỏ nhất.'),fix('4 1\n2 9 4 8','9','K=1.'),fix('4 4\n2 9 4 8','23','K=N.'),fix('5 2\n10 0 10 1 1','11','Không chọn phần tử xa nhau.'),fix('4 2\n0 0 0 0','0','Tổng đều 0.'),fix('4 2\n9 8 7 6','17','Kỷ lục ở đầu.'),fix('100000 100000\n'+Array(100000).fill(1000000000).join(' '),'100000000000000','Đạt tổng 10^14.'),fix('100000 50000\n'+Array(50000).fill(0).concat(Array(50000).fill(1000000000)).join(' '),'50000000000000','50.001 cửa sổ, kỷ lục ở cuối.') ]
};
const lessons={TG010,DL009};if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
