(function(root){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const txt=(x,y,v,size=16,color='#234b63',anchor='start',weight=700)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" font-size="${size}" font-weight="${weight}">${esc(v)}</text>`;
const rect=(x,y,w,h,fill,stroke='none',r=0)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
const bg=(title,sub)=>rect(0,0,640,320,'#edf5fa','none',20)+txt(24,30,title,20)+txt(24,51,sub,13,'#4c6a83');
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const fix=(input,output,why)=>({input,output,why});
const rowCode=`A = int(input())
B = int(input())
S = int(input())
rows = A//S
print(rows)`;
function warehouseScene(A,B,S,rows,rest,stage){
 let s=bg('Đếm hàng hộp theo chiều dài','Chỉ xét chiều dài A; chiều rộng B không dùng để tính số hàng.');
 s+=rect(24,65,592,151,'#fff','#bed6df',12)+txt(36,84,'THƯỚC CHIỀU DÀI KHO',11,'#52778b')+txt(604,85,`A = ${A}`,18,'#28647b','end');
 const x=36,y=103,w=568,unit=w/A;
 s+=rect(x,y,w,62,'#e5edf0','#a6c8d7',4);
 if(stage>=1){
  if(rows<=12){for(let i=0;i<rows;i++)s+=`<rect x="${x+i*S*unit}" y="${y}" width="${S*unit}" height="62" fill="#9bd7be" stroke="#73bba3" data-row="true"/>`+txt(x+(i+.5)*S*unit,139,i+1,S*unit<28?9:14,'#2c6d5e','middle',800);}
  else{s+=rect(x,y,rows*S*unit,62,'#9bd7be','#73bba3',4)+txt(x+rows*S*unit/2,139,`${rows} hàng × ${S} (gộp)`,15,'#2e6e61','middle');}
  if(rest>0){s+=rect(x+rows*S*unit,y,rest*unit,62,'#fae8bf','#d4b163',2);}
  const dx=x+rows*S*unit;s+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M ${dx} 98 V 170" stroke="#bf8d37" stroke-width="2.5" stroke-linecap="round"/>`;
 }
 s+=txt(36,185,'0',11,'#52778b')+txt(604,185,A,11,'#52778b','end');
 s+=txt(36,204,stage>=1?`Đủ ${rows} hàng, dư chiều dài ${rest}.`:'Mỗi hàng dùng một cạnh S trên chiều dài.',13,'#4d7782');
 s+=rect(24,228,190,75,'#dcebf8','none',10)+txt(36,246,'CẠNH HỘP S',11,'#52778b')+txt(36,278,S,25,'#29617b');
 s+=rect(225,228,190,75,'#e6edf0','none',10)+txt(237,246,'CHIỀU RỘNG B',11,'#687f88')+txt(237,270,B,22,'#58717e')+txt(237,289,'Không dùng ở câu hỏi này',10,'#657e88');
 s+=rect(426,228,190,75,'#dceee6','none',10)+txt(438,246,'SỐ HÀNG',11,'#4d786b')+txt(438,279,stage>=1?rows:'…',25,'#236e5d');
 s+=txt(24,315,'Đây là sơ đồ theo trục A, chưa xét số cột hoặc số hộp toàn kho.',10,'#52758b');
 return s;
}
const TU167={
 metric:{key:'rows',label:'Số hàng theo chiều dài'},
 hook:'Chỉ đếm số đoạn đủ một cạnh S trên chiều dài A, chưa nhân với chiều rộng.',
 concept:[{title:'Một hàng chiếm một cạnh S',text:'Cắt chiều dài thành các đoạn S liên tiếp; mỗi đoạn đủ dài tính một hàng.'},{title:'Phần dư không tạo hàng',text:'Nếu phần chiều dài còn lại nhỏ hơn S thì không đủ thêm một hàng.'},{title:'Chưa tính cột',text:'Đề chỉ hỏi theo một chiều A. B được đọc đúng định dạng nhưng không đổi số hàng, kể cả khi B<S.'}],
 strategy:[{title:'Đọc đủ ba dòng',formula:'A=int(input()); B=int(input()); S=int(input())',text:'Giữ đúng thứ tự đầu vào.'},{title:'Đếm trực tiếp',formula:'rows = A//S',text:'Tương đương trừ dần S khỏi A đến khi không đủ, số lần trừ là phần nguyên.'},{title:'In số hàng',formula:'print(rows)',text:'Không nhân B//S; nếu A<S thì rows=0.'}],
 python:rowCode,parse(raw){const lines=String(raw).trim().split(/\r?\n/);if(lines.length!==3||lines.some(x=>!/^\d+$/.test(x.trim())))throw Error('Nhập A, B, S trên ba dòng.');const a=lines.map(x=>Number(x.trim()));if(a.some(v=>!Number.isSafeInteger(v)||v<1||v>1000))throw Error('A,B,S phải từ 1 đến 1000.');return a;},
 trace([A,B,S]){const rows=Math.floor(A/S),rest=A%S,output=String(rows);const mk=(line,title,detail,stage,vars)=>frame(line,title,detail,{A,B,S,...vars},warehouseScene(A,B,S,rows,rest,stage));return {output,frames:[
 mk(3,'Nhận kích thước',`Chiều dài ${A}, rộng ${B}, cạnh hộp ${S}. Chỉ xét hàng theo chiều dài.`,0,{rows:'Chưa tính'}),
 mk(4,'Đếm số cạnh đủ',`${A}//${S}=${rows}; còn dư ${rest} < ${S}. `+(rows>0?'Gộp đúng số lần trừ S.':'Không đủ một cạnh.'),1,{rows}),
 mk(5,'In số hàng',`In ${rows}; chưa xét số cột.`,1,{rows,output})]};
 },
 quiz:[{prompt:'Ví dụ 1, chiều dài là bao nhiêu?',answer:'10',why:'A=10, B là chiều rộng.'},{prompt:'Mỗi hàng cần bao nhiêu đơn vị chiều dài?',answer:'3',why:'S=3.'},{prompt:'Số hàng đủ?',answer:'3',why:'10//3=3, dư 1 không đủ thêm hàng.'}],
 mistake:{wrong:'rows = (A//S)*(B//S)',why:'Đó là cách tính số hộp toàn kho khi đủ cả hai chiều, không phải số hàng được hỏi. 10,8,3 cho 6 hộp nhưng chỉ 3 hàng.',input:'10\n8\n3',wrongOutput:'6'},
 challenge:{input:'12\n1\n5',output:'2',why:'12//5=2; chiều rộng không được dùng trong câu hỏi, dù nhỏ hơn S.'},
 tests:[fix('10\n8\n3','3','Ví dụ gốc.'),fix('10\n8\n2','5','Ví dụ gốc.'),fix('1\n1\n1','1','Nhỏ nhất.'),fix('1\n1000\n2','0','Chiều dài không đủ.'),fix('9\n1\n3','3','B<S không quyết định hàng.'),fix('9\n100\n3','3','Đổi B, cùng kết quả.'),fix('12\n1\n5','2','B<S và có phần dư.'),fix('1000\n1000\n1','1000','Nhiều hàng, hiển thị gộp.'),fix('1000\n1\n1000','1','Một hàng đúng đủ.'),fix('999\n1000\n1000','0','Thiếu một đơn vị.') ]
};
const packageCode=`N,A,B = map(int,input().split())
limit = min(A-1,N//B)
x_ans = 0
y_ans = 0
for y in range(limit+1):
    remain = N-B*y
    if remain%A == 0:
        x_ans = remain//A
        y_ans = y
        break
print(x_ans,y_ans)`;
function packageScene(N,A,B,limit,y,remain,x,checked,stage,found){
 let s=bg('Đóng vừa khít bằng hai cỡ thùng','Thử y thùng vừa từ nhỏ nhất; không vượt A−1 hoặc N//B.');
 const pill=(x,y,w,label,v,color)=>rect(x,y,w,45,color,'none',9)+txt(x+11,y+14,label,10,'#52778b')+txt(x+w-11,y+33,v,String(v).length>10?14:19,'#286077','end',800);
 s+=pill(24,66,190,'TỔNG SẢN PHẨM',N,'#dcebf8')+pill(225,66,190,'CỠ LỚN A',A,'#dceee6')+pill(426,66,190,'CỠ VỪA B',B,'#f9e8bf');
 function group(x,label,count,size,color,show){let z=rect(x,124,286,115,'#fff','#bed6df',12)+txt(x+12,142,label,13,'#53778b');
  if(show&&count<=6){for(let j=0;j<count;j++){const xx=x+12+(j%3)*88,yy=153+Math.floor(j/3)*32;z+=rect(xx,yy,77,26,color,'#acc6bd',6)+txt(xx+38.5,yy+17,size+' sp',12,'#416e69','middle');}}
  else if(show)z+=rect(x+12,153,262,58,color,'none',8)+txt(x+143,174,count+' thùng (gộp)',16,'#396f67','middle')+txt(x+143,196,'Mỗi thùng '+size+' sản phẩm',12,'#52778a','middle');
  else z+=txt(x+12,183,'Chưa chia hết / chưa chọn.',14,'#6b8692');
  return z+txt(x+12,229,show?'Tổng '+count*size+' sản phẩm':'',11,'#51798b');
 }
 s+=group(24,stage==='done'&&!found?'THÙNG VỪA · y cuối thử':'THÙNG VỪA · y',y,B,'#f8e8bf',stage>=2||stage==='done')+group(330,'THÙNG LỚN · x',x,A,'#dceee6',found);
 s+=rect(24,251,592,52,'#e1efe8','none',10)+txt(36,268,'KIỂM PHẦN CÒN LẠI N−B*y',10,'#52786d');
 s+=txt(36,291,stage>=2||stage==='done'?`${remain} % ${A} = ${remain%A}`:'Chưa thử y.',16,'#276e60');
 s+=txt(604,267,`Đã thử ${checked}/${limit+1} khả năng`,11,'#52786d','end')+txt(604,291,stage==='done'?(found?'Đóng khít':'Vô nghiệm'):found?'Chia hết → dừng':'',15,found?'#267c65':'#a15b54','end',800);
 if(found)s+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M 281 275 l 8 8 17 -18" fill="none" stroke="#25977b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
 s+=txt(24,315,'Chọn y nhỏ nhất; nếu y≥A, đổi A thùng vừa thành B thùng lớn để giảm số thùng.',10,'#52758b');
 return s;
}
const TT094={
 metric:{key:'checked',label:'Số ứng viên đã thử'},
 hook:'Duyệt số thùng vừa từ 0 lên; dừng ở cách đóng khít đầu tiên để dùng ít thùng nhất.',
 concept:[{title:'Cùng một tổng N sản phẩm',text:'Chọn y thùng vừa, phần còn lại phải không âm và chia hết cho A mới đóng toàn thùng lớn.'},{title:'Ít thùng vừa là tốt nhất',text:'A>B nên thay thùng vừa bằng thùng lớn nếu vẫn khít sẽ giảm tổng số thùng. Trong các nghiệm, y càng nhỏ thì tổng x+y càng nhỏ.'},{title:'Chỉ cần thử y<A',text:'Nếu y≥A, đổi A thùng vừa (A*B sản phẩm) thành B thùng lớn (cùng A*B), giảm số thùng vì B<A. Nghiệm tốt nhất không thể có y≥A.'}],
 strategy:[{title:'Giới hạn hữu hạn',formula:'limit=min(A-1,N//B)',text:'Không thử y≥A và không để số sản phẩm còn lại âm.'},{title:'Kiểm đóng khít',formula:'remain=N-B*y; if remain%A==0:',text:'Nếu phần còn lại chia hết A, x=remain//A, đây là y nhỏ nhất vì đã duyệt tăng.'},{title:'Dừng và in',formula:'print(x_ans,y_ans)',text:'Khởi tạo 0 0, chỉ cập nhật khi gặp nghiệm; hết ứng viên vẫn 0 0 nghĩa là vô nghiệm.'}],
 python:packageCode,parse(raw){const s=String(raw).trim();if(!/^\d+(?:[^\S\r\n]+\d+){2}$/.test(s))throw Error('Nhập N A B trên một dòng, ba số nguyên dương.');const [N,A,B]=s.split(/\s+/).map(Number);if(![N,A,B].every(Number.isSafeInteger)||N<1||N>1e12||B<1||B>=A||A>100000)throw Error('Giới hạn 1≤N≤10^12 và 1≤B<A≤10^5.');return [N,A,B];},
 trace([N,A,B]){const limit=Math.min(A-1,Math.floor(N/B)),stride=Math.max(1,Math.ceil((limit+1)/28));let checked=0,y=0,remain=N,x_ans=0,y_ans=0,found=false,prev=0,frames=[];
 const mk=(line,title,detail,stage,vars)=>frame(line,title,detail,{N,A,B,limit,checked,...vars},packageScene(N,A,B,limit,y,remain,x_ans,checked,stage,found));
 frames.push(mk(2,'Giới hạn số thùng vừa',`Chỉ thử y=0…${limit}. Không cần duyệt đến N/B nếu lớn hơn A−1.`,0,{}));
 for(let i=0;i<=limit;i++){y=i;remain=N-B*y;checked++;found=remain%A===0;if(found){x_ans=remain/A;y_ans=y;}
  if(checked<=10||checked===limit+1||checked%stride===0||found){const gap=checked-prev-1;frames.push(mk(found?9:7,found?'Đóng khít · dừng':'Thử y='+y,(gap>0?`Đã thử chính xác ${gap} ứng viên ở giữa (gộp hiển thị). `:'')+`Còn ${N}−${B}×${y}=${remain}; dư khi chia A là ${remain%A}. `+(found?`x=${x_ans}, đây là y nhỏ nhất.`:'Chưa đóng khít.'),2,{y,remain,...(found?{x_ans,y_ans}:{})}));prev=checked;}
  if(found)break;
 }
 const output=x_ans+' '+y_ans;frames.push(mk(11,'In kết quả',found?`Đóng đúng ${N} sản phẩm bằng ${x_ans} thùng lớn và ${y_ans} thùng vừa, tổng ${x_ans+y_ans} thùng.`:'Đã thử hết y hợp lệ, không có cách đóng vừa khít; in 0 0.','done',{x_ans,y_ans,output}));return {output,frames};},
 quiz:[{prompt:'Ví dụ 29,7,4: thử y=0 còn bao nhiêu sản phẩm?',answer:'29',why:'Chưa dùng thùng vừa.'},{prompt:'Khi y=2, còn bao nhiêu sản phẩm để đóng thùng lớn?',answer:'21',why:'29−4×2=21.'},{prompt:'Số thùng lớn và vừa (hai số)?',answer:'3 2',why:'21//7=3; y=2 là nghiệm đầu tiên.'}],
 mistake:{wrong:'Luôn lấy x=N//A rồi y=(N%A)//B và in, không kiểm đóng khít.',why:'Phần còn lại có thể không chia hết B. Ví dụ 29,7,4, cách lấy tối đa x=4 còn 1 bánh; cần giảm x xuống 3 và dùng y=2.',input:'29 7 4',wrongOutput:'4 0'},
 challenge:{input:'31 9 5',output:'0 0',why:'y từ 0 đến6, các phần còn 31,26,21,16,11,6,1 đều không chia hết9.'},
 tests:[fix('29 7 4','3 2','Ví dụ gốc.'),fix('20 6 4','2 2','Ví dụ gốc.'),fix('1 2 1','0 1','Chỉ một thùng vừa.'),fix('6 6 4','1 0','Chỉ một thùng lớn.'),fix('4 6 4','0 1','Không thùng lớn.'),fix('7 6 4','0 0','Vô nghiệm.'),fix('11 7 4','1 1','Một thùng mỗi cỡ.'),fix('1000000000000 100000 1','10000000 0','Giới hạn, y=0.'),fix('9999800001 100000 99999','0 99999','Nghiệm đầu ở y=A−1.'),fix('999999999999 100000 50000','0 0','Giới hạn vô nghiệm, chỉ thử y<A.') ]
};
const lessons={TU167,TT094};if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
