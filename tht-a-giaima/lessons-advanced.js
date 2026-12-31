(function(root){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const txt=(x,y,value,size=16,color='#163e57',anchor='start',weight=700)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" font-size="${size}" font-weight="${weight}">${esc(value)}</text>`;
const rect=(x,y,w,h,fill,stroke='none',r=0)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
const line=(x1,y1,x2,y2,color='#7596a8',width=2,dash='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}" ${dash?'stroke-dasharray="'+dash+'"':''}/>`;
const bg=(title,sub)=>rect(0,0,640,320,'#f2f8fc','none',22)+txt(24,30,title,20)+txt(24,51,sub,13,'#53718a');
const words=raw=>String(raw).trim().split(/\s+/);
function ints(raw,count,lo,hi){const a=words(raw);if(a.length!==count||a.some(t=>!/^\d+$/.test(t)))throw Error('Nhập đúng '+count+' số nguyên theo đề bài.');const n=a.map(Number);if(n.some(x=>!Number.isSafeInteger(x)||x<lo||x>hi))throw Error('Giá trị phải từ '+lo+' đến '+hi+'.');return n;}
function frame(line,title,detail,vars,svg){return {line,title,detail,vars,svg};}
const fixture=(input,output,why)=>({input,output,why});

const lhCode=`x1, y1, x2, y2 = map(int, input().split())
x3, y3, x4, y4 = map(int, input().split())
left = max(x1,x3)
right = min(x2,x4)
bottom = max(y1,y3)
top = min(y2,y4)
w = right-left
h = top-bottom
print("YES" if w>0 and h>0 else "NO")`;
function carpet(a,stage,w,h){
 const [x1,y1,x2,y2,x3,y3,x4,y4]=a;
 const left=Math.max(x1,x3),right=Math.min(x2,x4),bottom=Math.max(y1,y3),top=Math.min(y2,y4);
 // Preserve true aspect ratio; translate to local bounding box, not fake minimum widths.
 const minX=Math.min(x1,x3),maxX=Math.max(x2,x4),minY=Math.min(y1,y3),maxY=Math.max(y2,y4);
 const scale=Math.min(350/(maxX-minX),202/(maxY-minY));
 const gx=42+(350-(maxX-minX)*scale)/2, gy=274-(202-(maxY-minY)*scale)/2;
 const X=x=>gx+(x-minX)*scale,Y=y=>gy-(y-minY)*scale;
 let s=bg('Hai tấm thảm trên mặt lưới','Tọa độ thật · cùng tỉ lệ theo cả hai trục');
 s+=rect(24,62,384,232,'#e9f3ed','#d0e4de',14);
 for(let i=0;i<=5;i++){let xx=48+i*67,yy=73+i*39;s+=line(xx,73,xx,268,'#c4ddd8',1,'3 4')+line(48,yy,383,yy,'#c4ddd8',1,'3 4');}
 s+=rect(X(x1),Y(y2),(x2-x1)*scale,(y2-y1)*scale,'#428adc66','#1b5eac',0)+rect(X(x3),Y(y4),(x4-x3)*scale,(y4-y3)*scale,'#f6a64870','#9c5a12',0);
 s+=txt(34,290,`x: ${minX} → ${maxX}  |  y: ${minY} → ${maxY}`,11,'#345b72');
 if(stage>=3&&w>0&&h>0)s+=rect(X(left),Y(top),w*scale,h*scale,'#1ba68eaa','#096b58',0);
 if(stage>=1&&right>=left)s+=line(X(left),Y(maxY),X(right),Y(maxY),'#245aaf',4);
 if(stage>=2&&top>=bottom)s+=line(X(minX),Y(top),X(minX),Y(bottom),'#854cc9',4);
 s+=rect(425,65,191,224,'#fff','#c8e0e8',16);
 s+=rect(442,82,15,15,'#428adc66','#1b5eac',3)+txt(467,95,'Thảm A',14)+rect(442,107,15,15,'#f6a64870','#9c5a12',3)+txt(467,120,'Thảm B',14);
 s+=txt(442,151,'Ngang',13,'#496f91')+txt(442,175,stage>=1?(''+w):'…',25,'#175ba5');
 s+=txt(442,200,'Dọc',13,'#6b56a5')+txt(442,224,stage>=2?(''+h):'…',25,'#6946ad');
 s+=txt(442,264,stage>=3?(w>0&&h>0?'CÓ PHẦN CHUNG':'KHÔNG CHỒNG'):'Đang xét…',15,stage>=3?(w>0&&h>0?'#096b58':'#a36016'):'#53718a');
 return s;
}
const LH003={
 hook:'Hai tấm thảm chạm cạnh có phần diện tích chung không? Em hãy tìm phần giao bằng hai phép so sánh.',
 concept:[{title:'Hai hướng',text:'Tách bài toán thành phần giao theo chiều ngang và chiều dọc.'},{title:'Chỉ chạm cạnh',text:'Một chiều bằng 0 tức không có diện tích chung; chạm góc cũng vậy.'},{title:'Không cần đếm ô',text:'Tọa độ có thể rất lớn. Tìm biên chung bằng min và max, không quét lưới.'}],
 strategy:[{title:'Chọn biên ngang',formula:'left=max(x1,x3); right=min(x2,x4)',text:'Lấy điểm bắt đầu lớn hơn và điểm kết thúc nhỏ hơn.'},{title:'Chọn biên dọc',formula:'bottom=max(y1,y3); top=min(y2,y4)',text:'Áp dụng cùng quy tắc cho chiều dọc.'},{title:'Kiểm tra hai độ dài',formula:'w=right-left; h=top-bottom; w>0 and h>0',text:'Độ dài dương ở cả hai chiều mới có diện tích chung dương.'}],
 python:lhCode,parse(raw){const rows=String(raw).trim().split(/\r\n?|\n/);if(rows.length!==2)throw Error("Nhập đúng 2 dòng, mỗi dòng 4 tọa độ.");const a=rows.flatMap(row=>ints(row,4,0,1000000));if(!(a[0]<a[2]&&a[1]<a[3]&&a[4]<a[6]&&a[5]<a[7]))throw Error('Mỗi thảm phải có góc dưới trái nhỏ hơn góc trên phải theo cả x và y.');return a;},
 trace(a){const [x1,y1,x2,y2,x3,y3,x4,y4]=a,left=Math.max(x1,x3),right=Math.min(x2,x4),bottom=Math.max(y1,y3),top=Math.min(y2,y4),w=right-left,h=top-bottom,output=w>0&&h>0?'YES':'NO';
 const frames=[
 frame(2,'Đặt hai tấm thảm','Hai hình ở đúng tọa độ. Chưa kết luận phần chung.',{A:a.slice(0,4).join(' '),B:a.slice(4).join(' ')},carpet(a,0)),
 frame(7,'Đo phần giao ngang',`Biên trái ${left}, biên phải ${right}. Hiệu bằng ${w}.`,{left,right,w},carpet(a,1,w,h)),
 frame(8,'Đo phần giao dọc',`Biên dưới ${bottom}, biên trên ${top}. Hiệu bằng ${h}.`,{left,right,bottom,top,w,h},carpet(a,2,w,h)),
 frame(9,'Kết luận',w>0&&h>0?`Cả hai hiệu dương; diện tích chung là ${w*h}.`:'Ít nhất một hiệu không dương; không có phần giao diện tích dương.',{w,h,output},carpet(a,3,w,h))];return {output,frames};},
 quiz:[{prompt:'Phần giao ngang rộng bao nhiêu?',answer:'2',why:'min(5,7) − max(1,3) = 2.'},{prompt:'Phần giao dọc cao bao nhiêu?',answer:'2',why:'min(4,6) − max(1,2) = 2.'},{prompt:'Kết quả cần in?',answer:'YES',why:'Cả hai chiều đều dương.'}],
 mistake:{wrong:'w >= 0 and h >= 0',why:'Dấu >= chấp nhận hai thảm chỉ chạm cạnh hoặc góc, nhưng diện tích chung lúc ấy bằng 0.',input:'0 0 4 4\n4 1 8 5',wrongOutput:'YES'},
 challenge:{input:'1 1 6 7\n2 3 4 5',output:'YES',why:'Một thảm nằm trong thảm kia; phần giao có rộng 2 và cao 2.'},
 tests:[fixture('1 1 5 4\n3 2 7 6','YES','Chồng một phần.'),fixture('0 0 4 4\n4 1 8 5','NO','Chỉ chạm cạnh.'),fixture('0 0 1 1\n1 1 2 2','NO','Chạm góc.'),fixture('0 0 3 3\n1 1 2 2','YES','Nằm trong.'),fixture('3 3 4 4\n0 0 2 2','NO','Rời nhau.'),fixture('0 0 2 2\n0 0 2 2','YES','Trùng khít.'),fixture('0 0 2 2\n0 4 2 5','NO','Tách dọc.'),fixture('0 0 999999 999999\n999998 999998 1000000 1000000','YES','Giao một ô cạnh giới hạn.'),fixture('0 0 1000000 1\n1 1 2 2','NO','Rất dài nhưng chạm cạnh.'),fixture('100 100 200 200\n0 99 101 199','YES','Giao hẹp.') ]
};
const xkCode=`A = input()
B = input()
i = 0
for ch in B:
    if i < len(A) and ch == A[i]:
        i += 1
print("YES" if i == len(A) else "NO")`;
function stringScene(A,B,i,j,prev,stage){
 let s=bg('Tìm từ khóa theo đúng thứ tự','Mỗi lần khớp chỉ tiến một ký tự cần tìm');
 const aStart=Math.min(Math.max(0,i-4),Math.max(0,A.length-10));
 const bStart=Math.min(Math.max(0,j-5),Math.max(0,B.length-10));
 function row(str,start,y,label,current,target){
   s+=txt(24,y-10,label+': '+str.length+' ký tự',13,'#4c6882');
   for(let q=start;q<Math.min(start+10,str.length);q++){
     const n=q-start,x=26+n*58,matched=target?q<i:q===j&&i>prev,selected=q===current;
     s+=rect(x,y,47,47,matched?'#b2efe0':selected?'#fbe7b0':'#ffffff',selected?'#ab7420':matched?'#147d6e':'#b5cfdf',10);
     s+=txt(x+23.5,y+31,str[q],24,matched?'#145746':'#234363','middle',800);
     s+=txt(x+23.5,y+63,q+1,12,'#506d86','middle');
   }
   if(start>0||start+10<str.length)s+=txt(609,y-10,`vị trí ${start+1}–${Math.min(start+10,str.length)}`,12,'#4c6882','end');
 }
 row(A,aStart,80,'A · cần tìm',i,true);row(B,bStart,176,'B · bức điện',j,false);
 s+=rect(24,265,592,34,'#dcebf5','none',12);
 s+=txt(36,287,`Khớp ${i}/${A.length}   •   ${stage==='end'?(i===A.length?'YES':'NO'):j<0?'Chưa duyệt':'Đã xét B ở vị trí '+(j+1)}`,15,'#175575');
 return s;
}
const XK016={
 hook:'Có thể bỏ qua chữ cái, nhưng không thể đổi chỗ. Hãy ghép từ khóa từng ký tự từ trái sang phải.',
 concept:[{title:'Giữ đúng thứ tự',text:'Dãy con có thể bỏ bớt ký tự, không cần nằm liền nhau.'},{title:'Một con trỏ',text:'i chỉ vào chữ tiếp theo của A cần tìm. Một ký tự B chỉ được dùng một lần.'},{title:'Nhiều ký tự',text:'Chỉ duyệt B một lượt. Không sinh mọi cách bỏ ký tự.'}],
 strategy:[{title:'Bắt đầu',formula:'i = 0',text:'Chưa ghép được chữ nào trong A.'},{title:'Đọc từng chữ',formula:'if i < len(A) and ch == A[i]: i += 1',text:'Nếu khớp thì tiến một vị trí của A; nếu không, bỏ qua chữ B. Điều kiện đầu ngăn đọc vượt cuối A.'},{title:'Kết luận',formula:'i == len(A)',text:'Đủ tất cả ký tự theo đúng thứ tự thì YES. Chưa đủ thì NO.'}],
 python:xkCode,parse(raw){const a=String(raw).trim().split(/\r\n?|\n/);if(a.length!==2||a.some(t=>!(/^[a-z]+$/).test(t)||t.length>100000))throw Error('Nhập đúng hai xâu chữ thường a–z, mỗi xâu dài 1–100000.');return a;},
 trace([A,B]){let i=0;const frames=[frame(3,'Đặt con trỏ','i = 0 nghĩa là chưa lấy chữ nào từ A.',{i,'Chữ cần':A[0]},stringScene(A,B,i,-1,i))]; const stride=Math.max(1,Math.ceil(B.length/36));let prevJ=-1;
 for(let j=0;j<B.length;j++){const prev=i,ch=B[j];if(i<A.length&&ch===A[i])i++;
 if(j<12||j===B.length-1||j%stride===stride-1){const gap=j-prevJ-1;frames.push(frame(i>prev?6:5,i>prev?'Khớp một chữ':'Không tiến con trỏ',(gap>0?`Đã thực hiện chính xác ${gap} lượt ở giữa (gộp hiển thị). `:'')+(i>prev?`B[${j+1}] = ${ch}, tăng i từ ${prev} lên ${i}.`:i===A.length?'Đã ghép đủ A; không tăng i nữa.':`B[${j+1}] = ${ch}, chưa khớp chữ ${A[i]}.`),{i,'Vị trí B':j+1,'Chữ vừa xét':ch,'Chữ cần':A[i]||'Đã đủ'},stringScene(A,B,i,j,prev)));prevJ=j;}
 }
 const output=i===A.length?'YES':'NO';frames.push(frame(7,'Kết luận',i===A.length?'Đã ghép đủ A.':'Đã duyệt hết B nhưng vẫn thiếu chữ của A.',{i,'Độ dài A':A.length,output},stringScene(A,B,i,B.length-1,i,'end')));return {output,frames};},
 quiz:[{prompt:'Sau khi đọc chữ d đầu tiên của B, i bằng bao nhiêu?',answer:'1',why:'Chữ d khớp A[0], tăng i từ 0 lên 1.'},{prompt:'Chữ x ở vị trí thứ hai B có làm tăng i không? (YES/NO)',answer:'NO',why:'A đang cần chữ a, x không khớp.'},{prompt:'Duyệt hết bức điện ví dụ 1, i bằng bao nhiêu?',answer:'6',why:'Khớp đủ 6 chữ d,a,n,a,n,g theo đúng thứ tự.'}],
 mistake:{wrong:'print("YES" if all(ch in B for ch in A) else "NO")',why:'Kiểm tra có mặt từng chữ không kiểm tra thứ tự cũng như số lần dùng. Trong B=ba không thể ghép A=ab.',input:'ab\nba',wrongOutput:'YES'},
 challenge:{input:'book\nbxooyk',output:'YES',why:'Hai chữ o xuất hiện riêng biệt, ghép b,o,o,k theo thứ tự.'},
 tests:[fixture('danang\ndxaenbang','YES','Có thể bỏ qua ký tự.'),fixture('songhan\nsongnha','NO','Thứ tự cuối không đúng.'),fixture('a\na','YES','Một ký tự.'),fixture('aa\na','NO','Không dùng một chữ hai lần.'),fixture('ab\nba','NO','Đủ chữ nhưng sai thứ tự.'),fixture('abc\nabc','YES','Hai xâu bằng nhau.'),fixture('z\naaaa','NO','Không gặp chữ cần.'),fixture('aaa\nbanana','YES','Ba chữ a theo thứ tự.'),fixture('aba\naabb','NO','Không còn a sau b.'),fixture('ac\nabcxyz','YES','Không cần liên tục.') ]
};
const tuCode=`a = sorted(map(int,input().split()))
total = sum(a)
q,r = divmod(total,3)
target = [q]*(3-r) + [q+1]*r
distance = sum(abs(x-y) for x,y in zip(a,target))
print(distance//2)`;
function booksScene(a,target,current,moved,stage){
 let s=bg('Xếp lại ba chồng sách','Chồng đã sắp theo chiều cao · tổng số sách giữ nguyên');
 const max=Math.max(...a,...target,1),small=max<=14;
 for(let i=0;i<3;i++){
  const x=36+i*198,v=current[i],t=target[i],height=Math.max(0,v/max*142);
  s+=rect(x,67,172,200,'#fff','#ccdee8',14);
  s+=txt(x+86,89,'Chồng '+(i+1),14,'#345b72','middle');
  if(small){for(let k=0;k<v;k++)s+=rect(x+36,225-(k+1)*9,100,7,['#669cde','#6bbca5','#e8b25d'][i],'#54768a',2);}
  else s+=rect(x+36,225-height,100,height,['#669cde','#6bbca5','#e8b25d'][i],'#54768a',3);
  if(stage>=1){const ty=small?225-t*9:225-t/max*142;s+=line(x+23,ty,x+149,ty,'#096b58',2,'5 4');}
  s+=txt(x+86,249,String(v),v>9999999999?14:v>999999?17:22,'#18496a','middle',800);
  if(stage>=1)s+=txt(x+86,262,'Đích '+t,t>9999999999?11:12,'#14745f','middle');
 }
 s+=rect(24,279,592,27,'#e3efe9','none',10)+txt(36,298,stage===0?'Vạch đích xuất hiện sau khi chia đều':`Đã chuyển ${moved} quyển · ${small?'mỗi vạch là một quyển':'độ cao biểu diễn theo tỉ lệ'}`,13,'#165c4c');
 return s;
}
const TU004={
 hook:'Chuyển ít nhất bao nhiêu quyển để ba chồng gần bằng nhau? Không cần di chuyển hàng nghìn tỉ lần.',
 concept:[{title:'Chia đều',text:'Nếu tổng chia cho 3 được thương q và dư r thì có r chồng q+1 quyển; còn lại q quyển.'},{title:'Đặt đích đúng',text:'Cho các chồng lớn hơn nhận mức đích cao hơn. Không cần giữ thứ tự tên chồng khi đề chỉ hỏi số bước.'},{title:'Một bước hai thay đổi',text:'Chuyển một sách giảm một đơn vị thừa ở nơi cho, đồng thời tăng một đơn vị thiếu ở nơi nhận.'}],
 strategy:[{title:'Sắp và chia',formula:'a=sorted(...); q,r=divmod(sum(a),3)',text:'Đích của mỗi chồng chỉ có thể là q hoặc q+1.'},{title:'Chọn đích',formula:'target=[q]*(3-r)+[q+1]*r',text:'Đặt q+1 ở chồng lớn: đổi đích cao từ chồng nhỏ sang chồng lớn không làm tăng tổng khoảng cách.'},{title:'Đếm lượng chuyển',formula:'sum(abs(x-y) for x,y in zip(a,target)) // 2',text:'Mỗi sách chuyển làm giảm tổng độ lệch đúng 2 nếu đi từ chồng thừa sang chồng thiếu. Đó là cận dưới và có thể đạt được.'}],
 python:tuCode,parse(raw){if(/[\r\n]/.test(String(raw).trim()))throw Error('Nhập ba số trên cùng một dòng.');return ints(raw,3,1,1000000000000);},
 trace(input){const a=input.slice().sort((a,b)=>a-b),total=a.reduce((s,x)=>s+x,0),q=Math.floor(total/3),r=total%3,target=Array.from({length:3},(_,i)=>i<3-r?q:q+1),distance=a.reduce((s,x,i)=>s+Math.abs(x-target[i]),0),output=String(distance/2);
 const frames=[frame(1,'Sắp chồng thấp đến cao','Đề chỉ hỏi số bước, nên có thể đổi thứ tự để đặt đích hợp lý.',{a:a.join(' ')},booksScene(a,target,a,0,0)),frame(4,'Chia đều tổng số sách',`Tổng ${total}; thương ${q}; dư ${r}. Chọn ${r} chồng có thêm một quyển.`,{total,q,r,target:target.join(' ')},booksScene(a,target,a,0,1)),frame(5,'Đếm độ lệch',`Tổng độ lệch ${distance}; mỗi lần chuyển giảm 2. Hình sau minh chứng đạt được số bước này, không phải vòng lặp của chương trình.`,{distance,'Cận dưới':distance/2},booksScene(a,target,a,0,1))];
 let c=a.slice(),moved=0;
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){let n=Math.min(c[i]-target[i],target[j]-c[j]);if(i===j||n<=0)continue;c[i]-=n;c[j]+=n;moved+=n;frames.push(frame(5,'Minh chứng chuyển sách',`Chuyển ${n} quyển từ chồng ${i+1} sang chồng ${j+1} (gộp ${n} lượt thật). Tổng sách không đổi; đây là minh chứng cho phép đếm, không chạy vòng lặp chuyển trong Python.`,{'Đã chuyển':moved,'Tổng sách':total,'Các chồng':c.join(' ')},booksScene(a,target,c,moved,2)));}
 frames.push(frame(6,'Số bước ít nhất',`Cận dưới ${distance/2} đạt được bằng cách chuyển từ thừa sang thiếu. Mọi chồng chỉ lệch tối đa 1.`,{distance,output},booksScene(a,target,c,moved,2)));return {output,frames};},
 quiz:[{prompt:'Tổng số sách ở ví dụ 1 bằng bao nhiêu?',answer:'10',why:'1+1+8=10.'},{prompt:'Chồng lớn nhất ở đích có bao nhiêu quyển?',answer:'4',why:'10 chia 3 được 3 dư 1; đích 3,3,4.'},{prompt:'Ít nhất cần chuyển bao nhiêu quyển?',answer:'4',why:'Chồng 8 phải giảm xuống 4, chuyển 2 sang mỗi chồng còn lại.'}],
 mistake:{wrong:'print(sum(abs(x-q) for x in a)//2)',why:'Khi tổng còn dư, không thể bắt mọi chồng cùng q quyển. Phải giữ đúng tổng số sách; gán q+1 cho r chồng.',input:'2 3 3',wrongOutput:'1'},
 challenge:{input:'1 7 9',output:'4',why:'Tổng 17; đích 5,6,6. Chồng nhỏ thiếu 4, hai chồng kia thừa 1 và 3.'},
 tests:[fixture('1 1 8','4','Ví dụ dư 1.'),fixture('2 4 5','1','Ví dụ dư 2.'),fixture('1 1 1','0','Đã cân bằng.'),fixture('1 1 2','0','Lệch đúng 1.'),fixture('1 1 3','1','Dư 2, cần một bước.'),fixture('3 1 8','4','Thứ tự bất kỳ.'),fixture('5 5 2','2','Thiếu ở một chồng.'),fixture('3 9 3','4','Tổng chia hết.'),fixture('1 1 1000000000000','666666666666','Giới hạn rất lớn.'),fixture('1000000000000 1000000000000 1000000000000','0','Cực đại cân bằng.')]
};
const lessons={LH003,XK016,TU004};
if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
