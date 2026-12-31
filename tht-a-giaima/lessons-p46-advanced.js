(function(root){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const txt=(x,y,v,size=16,color='#234b63',anchor='start',weight=700)=>`<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${color}" font-weight="${weight}">${esc(v)}</text>`;
const rect=(x,y,w,h,fill,stroke='none',r=0)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" fill="${fill}" stroke="${stroke}" rx="${r}"/>`;
const bg=(title,sub)=>rect(0,0,640,320,'#edf5fa','none',20)+txt(24,30,title,20)+txt(24,51,sub,13,'#4c6a83');
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const fix=(input,output,why)=>({input,output,why});
function str(raw,re,min,max){const s=raw.replace(/\r?\n$/,'');if(s.length<min||s.length>max||s.includes('\n')||s.includes('\r')||!re.test(s))throw Error('Xâu không hợp lệ theo giới hạn đề.');return s;}
const ckCode=`S = input()
n = len(S)
checked = 0
ok = True
if n%2 == 1:
    ok = False
else:
    for i in range(n):
        j = (i+1)%n
        checked = checked+1
        if S[i] == S[j]:
            ok = False
            break
if ok:
    print("YES")
else:
    print("NO")`;
function ring(S,i,j,checked,ok,stage){
 const n=S.length,x=175,y=185,r=92;let s=bg('Vòng ghế xen kẽ hai tổ','Hai ghế kề phải khác tổ — cả cặp ghế cuối và ghế đầu.');
 s+=rect(24,70,302,231,'#fff','#bed5df',12)+`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#bfd6df" stroke-width="2"/>`;
 const point=k=>[x+r*Math.sin(2*Math.PI*k/n),y-r*Math.cos(2*Math.PI*k/n)];
 if(i!==null&&j!==null){const [ax,ay]=point(i),[bx,by]=point(j);s+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M${ax} ${ay} L${bx} ${by}" stroke="${S[i]===S[j]?'#c77666':'#2a9a86'}" stroke-width="4" stroke-linecap="round"/>`;}
 for(let k=0;k<n;k++){const [cx,cy]=point(k),rad=n<=12?14:n<=24?9:Math.max(1.3,Math.min(5,230/n));s+=`<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${S[k]==='X'?'#75c8ba':'#e6b270'}" stroke="${k===i||k===j?'#254e67':'#fff'}" stroke-width="${k===i||k===j?2:.5}"/>`;if(n<=24)s+=txt(cx,cy+4,S[k],n<=12?13:9,'#234b63','middle');}
 s+=txt(x,y-7,n+' ghế',21,'#236483','middle')+txt(x,y+15,n>24?'Ẩn nhãn ghế nhỏ':'Vòng khép kín',11,'#52778b','middle');
 s+=rect(340,70,276,65,'#dcebf8','none',10)+txt(352,89,'ĐÃ KIỂM TRA CẶP',11,'#52778b')+txt(352,117,checked===null?'…':checked,23,'#236483');
 s+=rect(340,146,276,78,'#fff','#bed5df',10)+txt(352,164,'CẶP ĐANG XÉT',11,'#52778b')+txt(352,194,i===null?'…':`${i+1} (${S[i]}) & ${j+1} (${S[j]})`,18,'#236483')+txt(352,216,i===null?'':S[i]===S[j]?'Cùng tổ':'Khác tổ',11,'#52778b');
 s+=rect(340,236,276,65,'#dceee6','none',10)+txt(352,255,'KẾT LUẬN',11,'#52776c')+txt(352,284,stage===2?ok?'YES':'NO':'Chưa kết luận',22,'#246e61');
 s+=txt(24,316,'Mỗi chấm là một ghế thật; X màu xanh, Y màu cam.',11,'#52758b');return s;
}
const CK141={
 metric:{key:'checked',label:'Số cặp đã kiểm tra'},
 hook:'Vòng tròn xen kẽ phải có số ghế chẵn, rồi kiểm từng cặp, kể cả ghế cuối nối ghế đầu.',
 concept:[{title:'Vòng tròn khép kín',text:'Ghế cuối và ghế đầu cũng kề nhau, không chỉ các cặp liên tiếp trên xâu.'},{title:'Số ghế lẻ',text:'Xen kẽ hai tổ quanh vòng lẻ sẽ quay về cùng tổ ở chỗ nối. Vì vậy vòng lẻ chắc chắn không hợp lệ.'},{title:'Số ghế chẵn chưa đủ',text:'Chẵn chỉ là điều kiện cần. Phải kiểm từng cặp, dừng khi gặp cùng tổ.'}],
 strategy:[{title:'Đếm ghế',text:'n=len(S). Nếu n lẻ thì đặt ok=False ngay.',formula:'if n%2==1: ok=False'},{title:'So cặp kề',text:'Mỗi chỉ số i có ghế kế là (i+1)%n; modulo làm ghế cuối nối về đầu.',formula:'j=(i+1)%n; S[i]==S[j] thì sai'},{title:'Kết luận',text:'Nếu tất cả cặp khác nhau thì YES, nếu đã gặp cặp giống hoặc số ghế lẻ thì NO.',formula:'print("YES") nếu ok, ngược lại "NO"'}],
 python:ckCode,
 parse(raw){return {S:str(raw,/^[XY]+$/,2,200)};},
 trace({S}){const n=S.length;let checked=null,ok=null,i=null,j=null,frames=[];const add=(line,title,detail,stage)=>frames.push(frame(line,title,detail,{S,n,...(checked===null?{}:{checked}),...(ok===null?{}:{ok}),...(i===null?{}:{i,j})},ring(S,i,j,checked,ok,stage)));add(2,'Đọc số ghế','Chưa kiểm cặp nào.',0);checked=0;ok=true;add(4,'Khởi tạo kiểm tra','Chưa phát hiện sai.',0);if(n%2){ok=false;add(6,'Vòng lẻ không thể xen kẽ','Khi xen kẽ hết vòng, ghế cuối cùng trùng tổ ghế đầu; không cần thử từng cặp.',2);}else{let prev=-1;for(let k=0;k<n;k++){i=k;j=(i+1)%n;checked++;const bad=S[i]===S[j],show=n<=14||i<3||i===n-1||i%Math.ceil(n/10)===0||bad;if(show){add(10,'Kiểm cặp kề',`${i-prev>1?`Gộp ${i-prev} cặp từ mốc trước; `:''}ghế ${i+1} và ${j+1}.`,1);prev=i;}if(bad){ok=false;add(12,'Cùng tổ — không hợp lệ','Dừng ở cặp sai đầu tiên.',2);break;}}}add(ok?15:17,'In kết quả',ok?'Mọi cặp kề khác nhau.':'Vòng không xen kẽ đúng.',2);return {output:ok?'YES':'NO',frames};},
 quiz:[{prompt:'Ví dụ 1 XY có mấy ghế?',answer:'2',why:'X và Y, số ghế chẵn.'},{prompt:'Ghế thứ 2 nối với ghế nào?',answer:'1',why:'Vòng khép kín: (1+1)%2=0, nghĩa là ghế 1.'},{prompt:'XY có hợp lệ không?',answer:'YES',why:'Các cặp kề đều khác tổ.'}],
 mistake:{wrong:'Chỉ kiểm các cặp trong xâu, bỏ nối ghế đầu và cuối.',why:'XYX trông xen kẽ khi đọc xuôi nhưng ghế đầu và cuối cùng là X.',input:'XYX',wrongOutput:'YES'},
 challenge:fix('XY'.repeat(100),'YES','Vòng 200 ghế xen kẽ hoàn chỉnh.'),
 tests:[fix('XY','YES','Ví dụ gốc 1'),fix('XX','NO','Ví dụ gốc 2'),fix('YX','YES','Bắt đầu Y'),fix('YY','NO','Cùng tổ Y'),fix('XYX','NO','Vòng lẻ'),fix('XYXY','YES','Vòng chẵn đúng'),fix('XYYX','NO','Chẵn nhưng có cặp sai'),fix('YXYXYX','YES','Vòng chẵn 6 ghế'),fix('XY'.repeat(100),'YES','N=200'),fix('XY'.repeat(99)+'X','NO','N=199, vòng lẻ'),fix('XY'.repeat(99)+'XX','NO','N=200 có cặp sai cuối')]
};
const xkCode=`S = input()
length = 1
start = 0
best_len = 1
best_start = 0
for i in range(1, len(S)):
    if S[i] == S[i-1]:
        length = length+1
    else:
        length = 1
        start = i
    if length > best_len:
        best_len = length
        best_start = start
print(S[best_start])
print(best_len, best_start+1)`;
function tape(S,i,start,length,bestLen,bestStart,stage){
 let s=bg('Đoạn ký tự giống nhau dài nhất','Đoạn phải liền kề; hòa độ dài giữ đoạn xuất hiện sớm hơn.');
 const n=S.length,visible=n<=16?Array.from({length:n},(_,j)=>j):Array.from({length:Math.min(14,n)},(_,j)=>Math.min(Math.max((i??0)-6,0),n-14)+j);
 s+=rect(24,70,592,107,'#fff','#bed5df',11)+txt(36,89,n<=16?'XÂU KÝ TỰ':'CỬA SỔ KÝ TỰ QUANH VỊ TRÍ XÉT',11,'#52778b');const u=Math.min(38,568/visible.length);
 for(let k=0;k<visible.length;k++){const j=visible[k],x=36+k*u,inCurrent=start!==null&&j>=start&&j<start+length,inBest=bestStart!==null&&j>=bestStart&&j<bestStart+bestLen;s+=rect(x,103,u-3,33,inCurrent?'#e8bc75':inBest?'#95d1b9':'#dcebf8',j===i?'#9d6c2e':'none',4)+txt(x+(u-3)/2,125,S[j],20,'#236483','middle')+txt(x+(u-3)/2,151,n<=16?j+1:'',10,'#52778b','middle');}
 s+=txt(36,169,n>16?`Vị trí cửa sổ: ${visible[0]+1}–${visible.at(-1)+1} / ${n}`:'Cam: đoạn đang xét; xanh: đoạn tốt nhất.',11,'#52778b');
 s+=rect(24,190,288,111,'#f4e4c7','none',11)+txt(36,210,'ĐOẠN HIỆN TẠI',11,'#8a6938')+txt(36,246,length===null?'…':`${S[start]} · ${length} ký tự`,22,'#86622c')+txt(36,282,start===null?'':`Bắt đầu: ${start+1}`,14,'#52778b');
 s+=rect(328,190,288,111,'#dceee6','none',11)+txt(340,210,'ĐOẠN TỐT NHẤT',11,'#52776c')+txt(340,246,bestLen===null?'…':`${S[bestStart]} · ${bestLen} ký tự`,22,'#246e61')+txt(340,282,bestStart===null?'':`Bắt đầu: ${bestStart+1}`,14,'#52778b');
 s+=txt(24,316,n>16?'Chỉ hiện cửa sổ thật, độ dài và vị trí vẫn chính xác.':'Chỉ cập nhật kỷ lục khi dài hơn hẳn.',11,'#52758b');return s;}
const XK042={
 metric:{key:'best_len',label:'Độ dài tốt nhất'},
 hook:'Quét từng ký tự, kéo dài đoạn nếu giống trước; nếu khác thì bắt đầu đoạn mới. Chỉ thay kỷ lục khi dài hơn.',
 concept:[{title:'Đoạn liền kề',text:'Các ký tự giống nhau phải đứng cạnh nhau; không gộp các đoạn cách nhau bởi ký tự khác.'},{title:'Kỷ lục và đoạn hiện tại',text:'Theo dõi riêng độ dài/vị trí của đoạn đang quét và đoạn tốt nhất đã thấy.'},{title:'Hòa chọn sớm',text:'Khi hai đoạn dài bằng nhau, đoạn đến trước có vị trí bắt đầu nhỏ hơn, nên không cập nhật khi bằng.'}],
 strategy:[{title:'Khởi tạo từ ký tự đầu',text:'Đoạn hiện tại và tốt nhất đều dài 1, bắt đầu chỉ số 0 trong Python.',formula:'length=best_len=1; start=best_start=0'},{title:'Quét tiếp',text:'Giống ký tự trước: tăng length. Khác: đặt length=1,start=i.',formula:'if S[i]==S[i−1]: length+=1; else: length=1; start=i'},{title:'Cập nhật bằng dấu >',text:'Nếu length>best_len thì lưu độ dài và chỉ số bắt đầu. In ký tự, độ dài, vị trí 1-based trên hai dòng.',formula:'print(S[best_start]); print(best_len,best_start+1)'}],
 python:xkCode,
 parse(raw){return {S:str(raw,/^[a-z]+$/,1,100000)};},
 trace({S}){const n=S.length;let i=null,length=null,start=null,bestLen=null,bestStart=null,frames=[];const add=(line,title,detail,stage)=>frames.push(frame(line,title,detail,{n,...(i===null?{}:{i}),...(length===null?{}:{length,start}),...(bestLen===null?{}:{best_len:bestLen,best_start:bestStart})},tape(S,i,start,length,bestLen,bestStart,stage)));add(1,'Đọc xâu','Chưa chọn đoạn.',0);length=1;start=0;bestLen=1;bestStart=0;i=0;add(5,'Khởi tạo','Ký tự đầu tiên là đoạn dài 1.',0);let prev=0;for(let k=1;k<n;k++){i=k;const same=S[i]===S[i-1];if(same)length++;else{length=1;start=i;}const show=n<=15||i<3||i===n-1||i%Math.ceil(n/12)===0;if(show){add(same?8:11,same?'Kéo dài đoạn':'Mở đoạn mới',`${i-prev>1?`Gộp ${i-prev} lượt quét từ mốc trước; `:''}vị trí ${i+1}, đoạn hiện dài ${length}.`,0);}if(length>bestLen){bestLen=length;bestStart=start;if(show)add(14,'Đổi kỷ lục',`Đoạn mới dài ${bestLen}, bắt đầu ${bestStart+1}.`,0);}else if(show)add(12,'Giữ kỷ lục',`Đoạn hiện tại không dài hơn ${bestLen}.`,0);if(show)prev=i;}add(16,'In hai dòng',`Ký tự ${S[bestStart]}, độ dài ${bestLen}, bắt đầu ${bestStart+1}.`,0);return {output:`${S[bestStart]}\n${bestLen} ${bestStart+1}`,frames};},
 quiz:[{prompt:'Ví dụ 1: aa dài bao nhiêu?',answer:'2',why:'Hai chữ a liền nhau.'},{prompt:'bbb bắt đầu vị trí bao nhiêu?',answer:'3',why:'Sau hai chữ a.'},{prompt:'Đoạn dài nhất là gì?',answer:'bbb',why:'Dài 3, hơn aa và cc.'}],
 mistake:{wrong:'Cập nhật khi length >= best_len.',why:'Nếu hòa, cập nhật làm chọn đoạn đến sau, sai ưu tiên vị trí sớm.',input:'aabb',wrongOutput:'b\n2 3'},
 challenge:fix('a'.repeat(50000)+'b'.repeat(50000),'a\n50000 1','Hai đoạn cùng dài, giữ đoạn đầu.'),
 tests:[fix('aabbbcc','b\n3 3','Ví dụ gốc 1'),fix('xxyyzzzzw','z\n4 5','Ví dụ gốc 2'),fix('a','a\n1 1','Một ký tự'),fix('aa','a\n2 1','Một đoạn'),fix('ab','a\n1 1','Hòa một ký tự'),fix('aabb','a\n2 1','Hòa hai đoạn'),fix('abba','b\n2 2','Đoạn giữa'),fix('abccc','c\n3 3','Đoạn cuối'),fix('aabaa','a\n2 1','Hai đoạn cùng ký tự không nối'),fix('z'.repeat(100000),'z\n100000 1','N max một đoạn'),fix('a'.repeat(50000)+'b'.repeat(50000),'a\n50000 1','N max hòa')]
};
const lessons={CK141,XK042};
if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
