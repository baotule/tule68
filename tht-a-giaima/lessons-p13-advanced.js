(function(root){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const txt=(x,y,v,size=16,color='#234b63',anchor='start',weight=700)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" font-size="${size}" font-weight="${weight}">${esc(v)}</text>`;
const rect=(x,y,w,h,fill,stroke='none',r=0)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
const bg=(title,sub)=>rect(0,0,640,320,'#edf5fa','none',20)+txt(24,30,title,20)+txt(24,51,sub,13,'#4c6a83');
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const fix=(input,output,why)=>({input,output,why});
const cutCode=`N = int(input())
a = list(map(int,input().split()))
total = sum(a)
left_sum = 0
best_diff = total+1
best_k = 1
for k in range(1,N):
    left_sum += a[k-1]
    right_sum = total-left_sum
    diff = abs(left_sum-right_sum)
    if diff < best_diff:
        best_diff = diff
        best_k = k
print(best_diff,best_k)`;
function cutScene(a,total,k,left,right,diff,best,bestK,stage){
 const N=a.length;
 let s=bg('Điểm cắt chia hai phần',stage==='done'?'Xem lại điểm cắt tối ưu sớm nhất, không phải lần xét cuối.':'Cắt sau thùng thứ k; mỗi thùng chỉ thuộc một bên.');
 let indices=[];
 if(N<=10)indices=Array.from({length:N},(_,i)=>i);
 else{const start=Math.max(0,Math.min(k-5,N-10));indices=Array.from({length:10},(_,i)=>start+i);}
 s+=txt(24,75,`Mốc thùng ${indices[0]+1}–${indices.at(-1)+1} / ${N}`,12,'#52758b')+txt(616,75,N>10?'Ngoài cửa sổ vẫn được cộng đúng.':'Hiển thị đủ dãy.',12,'#52758b','end');
 for(let j=0;j<indices.length;j++){const i=indices[j],x=24+j*59,fill=k===0?'#fff':i<k?'#d4eafb':'#d6eee5';
  s+=rect(x,84,48,51,fill,'#afc9d8',8)+txt(x+24,102,'#'+(i+1),i>=999?9:11,'#55798a','middle')+txt(x+24,126,a[i],String(a[i]).length>7?8:14,'#26506a','middle',800);}
 if(k>0&&indices.includes(k-1)&&indices.includes(k)){const x=24+indices.indexOf(k)*59-5;s+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M ${x} 79 V 142" fill="none" stroke="#d38f32" stroke-width="3.5" stroke-linecap="round"/>`;}
 s+=rect(24,149,592,96,'#fff','#bed6df',12);
 s+=txt(36,167,'TỔNG TRÁI',11,'#4f7691')+txt(36,189,k===0?'…':left,String(left).length>10?14:20,'#28679c')+txt(604,167,'TỔNG PHẢI',11,'#4e786b','end')+txt(604,189,k===0?'…':right,String(right).length>10?14:20,'#237663','end');
 const scale=Math.max(1,total),bar=261;s+=rect(36,199,bar,19,'#deedf7','none',7)+rect(297-bar*left/scale,199,bar*left/scale,19,'#70acd8','none',7)+rect(343,199,bar,19,'#deeee6','none',7)+rect(343,199,k===0?0:bar*right/scale,19,'#68bb9d','none',7);
 s+=txt(36,235,'Hai thanh cùng tỉ lệ theo tổng cả dãy '+total,11,'#55778a');
 s+=rect(24,258,286,43,'#f8e8c0','none',9)+txt(36,273,'CHÊNH LỆCH TẠI ĐIỂM XÉT',10,'#8b6c2b')+txt(298,292,k===0?'…':diff,String(diff).length>10?13:19,'#795a20','end',800);
 s+=rect(330,258,286,43,'#d9eee5','none',9)+txt(342,273,'KỶ LỤC · K SỚM NHẤT',10,'#47776a')+txt(604,292,bestK===0?'…':best+' · k='+bestK,String(best).length>8?12:17,'#216b5b','end',800);
 s+=txt(24,315,'Chỉ đổi kỷ lục khi chênh lệch giảm hẳn; bằng nhau giữ k cũ.',10,'#52758b');
 return s;
}
const DL117={
 metric:{key:'best_diff',label:'Chênh lệch nhỏ nhất'},
 hook:'Dịch vách ngăn từ trái sang phải, tính tổng hai bên và giữ điểm cắt sớm nhất có độ lệch nhỏ nhất.',
 concept:[{title:'Cắt giữa hai thùng',text:'k từ 1 đến N−1, đảm bảo cả hai phần đều có thùng.'},{title:'Biết tổng toàn dãy',text:'Khi chuyển vách sang phải một thùng, cộng đúng khối lượng đó vào tổng trái; tổng phải bằng tổng dãy trừ tổng trái.'},{title:'Giữ điểm cắt sớm nhất',text:'Duyệt k tăng dần. Chỉ thay kỷ lục khi độ lệch nhỏ hơn hẳn (dấu <), không thay khi bằng nhau.'}],
 strategy:[{title:'Tổng và mốc ban đầu',formula:'total = sum(a); left_sum = 0; best_diff = total+1',text:'best_diff ban đầu là mốc lớn hơn mọi độ lệch có thể, chưa phải độ lệch thật.'},{title:'Xét từng điểm cắt',formula:'left_sum += a[k-1]; right_sum = total-left_sum; diff=abs(left_sum-right_sum)',text:'Mỗi k chỉ cần cập nhật một lần; không cộng lại hai phần.'},{title:'Chọn tối ưu',formula:'if diff < best_diff: best_diff=diff; best_k=k',text:'Dấu < giữ k nhỏ nhất khi hòa. In hai số trên một dòng.'}],
 python:cutCode,parse(raw){const lines=String(raw).trim().split(/\r?\n/);if(lines.length!==2||!/^\d+$/.test(lines[0].trim()))throw Error('Dòng 1 nhập N, dòng 2 nhập N số nguyên dương.');const N=Number(lines[0].trim());if(!Number.isSafeInteger(N)||N<2||N>100000)throw Error('N từ 2 đến 100000.');const t=lines[1].trim().split(/\s+/);if(t.length!==N||t.some(v=>!/^\d+$/.test(v)))throw Error('Cần đúng N số nguyên dương.');const a=t.map(Number);if(a.some(v=>!Number.isSafeInteger(v)||v<1||v>1e9))throw Error('Mỗi khối lượng từ 1 đến 10^9.');return a;},
 trace(a){const N=a.length,total=a.reduce((s,v)=>s+v,0),stride=Math.max(1,Math.ceil((N-1)/28));let left_sum=0,best_diff=total+1,best_k=1,bestLeft=0,frames=[],prev=0;
 frames.push(frame(6,'Chuẩn bị tổng dãy',`Tổng ${total}, tổng trái ban đầu 0. Đặt best_diff=${total+1} làm mốc, chưa xét điểm cắt.`,{N,total,left_sum,best_diff:'Chưa xét',best_k:'Chưa xét'},cutScene(a,total,0,0,total,0,0,0,'start')));
 for(let k=1;k<N;k++){left_sum+=a[k-1];const right_sum=total-left_sum,diff=Math.abs(left_sum-right_sum),updated=diff<best_diff;if(updated){best_diff=diff;best_k=k;bestLeft=left_sum;}
  if(k<10||k===N-1||k%stride===0||updated&&N<=60){const gap=k-prev-1;frames.push(frame(updated?13:10,updated?'Điểm cắt tốt hơn':'Xét điểm cắt '+k,(gap>0?`Đã xét chính xác ${gap} điểm cắt ở giữa (gộp hiển thị). `:'')+`Cắt sau thùng ${k}: trái ${left_sum}, phải ${right_sum}, lệch ${diff}.`+(updated?' Cập nhật kỷ lục.':diff===best_diff?' Bằng kỷ lục, giữ k sớm hơn.':' Không cải thiện.'),{k,left_sum,right_sum,diff,best_diff,best_k},cutScene(a,total,k,left_sum,right_sum,diff,best_diff,best_k,'scan')));prev=k;}
 }
 const output=best_diff+' '+best_k;
 frames.push(frame(14,'In điểm cắt tối ưu',`Đã xét đủ ${N-1} điểm cắt; tối ưu lệch ${best_diff} ở vị trí ${best_k} sớm nhất. Hình xem lại điểm cắt đã chọn.`,{best_diff,best_k,output},cutScene(a,total,best_k,bestLeft,total-bestLeft,best_diff,best_diff,best_k,'done')));return {output,frames};
 },
 quiz:[{prompt:'Ví dụ 1, tổng cả dãy bằng bao nhiêu?',answer:'13',why:'3+1+2+4+3=13.'},{prompt:'Cắt sau k=3, tổng trái bằng bao nhiêu?',answer:'6',why:'3+1+2=6, tổng phải bằng 7.'},{prompt:'Độ lệch nhỏ nhất và điểm cắt sớm nhất (hai số)?',answer:'1 3',why:'Chênh lệch 1 ở k=3; các điểm cắt khác lớn hơn.'}],
 mistake:{wrong:'if diff <= best_diff:',why:'Khi hòa, điều kiện <= cập nhật điểm cắt đến sau, sai yêu cầu k nhỏ nhất. Dãy 1,1,1 có k=1 và k=2 cùng lệch 1, cần k=1.',input:'3\n1 1 1',wrongOutput:'1 2'},
 challenge:{input:'4\n3 3 3 3',output:'0 2',why:'Cắt sau thùng thứ 2 có tổng hai bên 6 và 6.'},
 tests:[fix('5\n3 1 2 4 3','1 3','Ví dụ gốc.'),fix('4\n10 5 5 10','0 2','Ví dụ gốc.'),fix('2\n1 2','1 1','N nhỏ nhất.'),fix('3\n1 1 1','1 1','Hòa, giữ điểm sớm nhất.'),fix('3\n100 1 1','98 1','Điểm đầu tối ưu.'),fix('3\n1 1 100','98 2','Điểm cuối tối ưu.'),fix('4\n3 3 3 3','0 2','Hai bên đúng bằng.'),fix('4\n2 2 1 4','1 2','Điểm hòa gần giữa.'),fix('100000\n'+Array(100000).fill(1000000000).join(' '),'0 50000','Giới hạn, tổng 10^14.'),fix('99999\n'+Array(99999).fill(1000000000).join(' '),'1000000000 49999','Dãy lẻ lớn, hai điểm hòa.') ]
};
const basketCode=`M,K = map(int,input().split())
a = list(map(int,input().split()))
worst = 0
possible = False
for x in a:
    worst += min(x,M-1)
    if x >= M:
        possible = True
if possible:
    print(worst+1)
else:
    print(0)`;
function basketScene(M,a,i,worst,possible,stage,output){
 const K=a.length,start=Math.max(0,Math.min(i-2,Math.max(0,K-5))),end=Math.min(K,start+5);
 let s=bg('Lấy đủ M quả từ cùng một rổ','Xét tình huống xấu nhất trước khi chắc chắn một rổ đủ.');
 s+=txt(24,74,`Mục tiêu ${M} quả cùng rổ · mốc rổ ${start+1}–${end}/${K}`,13,'#52758b');
 for(let j=start;j<end;j++){const x=24+(j-start)*119,n=a[j],done=j<=i,cap=Math.min(n,M-1),active=j===i&&stage==='scan';
  s+=rect(x,83,113,132,n>=M?'#e3f1e9':'#f2ebd9',active?'#d19a35':'#b8cdd8',10)+txt(x+56.5,100,'RỔ '+(j+1),12,'#52758b','middle')+txt(x+56.5,120,'Có '+n,15,'#245c72','middle',800);
  if(n<=8){for(let k=0;k<n;k++){const cx=x+20+(k%4)*24,cy=137+Math.floor(k/4)*22;s+=`<circle cx="${cx}" cy="${cy}" r="7" fill="${done&&k<cap?'#e0ac51':'#83c5a5'}" stroke="#87a98f"/>`;}}
  else s+=rect(x+9,134,95,35,'#fff','none',6)+txt(x+56.5,155,n+' quả',17,'#476d6b','middle',800);
  s+=txt(x+56.5,188,done?'Đã lấy '+cap:'Chưa xét',12,'#997322','middle')+txt(x+56.5,204,n>=M?'Có thể đủ M':'Không đủ M',11,n>=M?'#367b67':'#956c28','middle');
 }
 s+=rect(24,226,286,73,'#f9e8c0','none',11)+txt(36,244,'SỐ LẤY MÀ VẪN CHƯA ĐỦ',11,'#886a28')+txt(36,275,worst,25,'#765a1d')+txt(36,289,'Tổng min(aᵢ, M−1) đã xét.',11,'#856d36');
 s+=rect(330,226,286,73,'#dbeee6','none',11)+txt(342,244,'CÓ RỔ ĐỦ M?',11,'#4f786b')+txt(342,272,possible?'Có':stage==='done'?'Không':'Chưa thấy',17,'#236b5a')+txt(604,244,'ĐÁP ÁN',11,'#4f786b','end')+txt(604,278,stage==='done'?output:'…',25,'#216e59','end',800);
 if(stage==='done'&&possible)s+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M 470 268 l 7 7 15 -15" fill="none" stroke="#258b72" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`;
 s+=txt(24,315,'Vàng là số quả đã lấy trong tình huống tránh đủ M; không vẽ từng quả ở rổ lớn.',10,'#52758b');
 return s;
}
const DT151={
 metric:{key:'worst',label:'Số lấy mà vẫn chưa đủ'},
 hook:'Tính số quả nhiều nhất có thể lấy mà vẫn chưa có M quả cùng rổ; thêm một quả để chắc chắn.',
 concept:[{title:'Tình huống xấu nhất',text:'Có thể lấy M−1 quả từ mỗi rổ có đủ nhiều mà chưa đạt M ở rổ nào.'},{title:'Rổ nhỏ không thể nhả thêm',text:'Nếu rổ chỉ có aᵢ<M−1 quả, lấy hết rổ vẫn chưa đạt M. Số lấy an toàn là min(aᵢ,M−1).'}, {title:'Chắc chắn hoặc không thể',text:'Nếu ít nhất một rổ có ≥M quả, sau mức tối đa chưa đạt, thêm đúng 1 quả là bắt buộc có một rổ đủ. Nếu mọi rổ đều ít hơn M, không bao giờ đạt, in 0.'}],
 strategy:[{title:'Đọc dữ liệu',formula:'worst = 0; possible = False',text:'Chưa lấy quả nào và chưa thấy rổ nào đủ.'},{title:'Cộng mức còn tránh được',formula:'worst += min(x,M-1); if x>=M: possible=True',text:'Tính riêng giới hạn từng rổ. Ghi nhận có khả năng đạt M từ ít nhất một rổ.'},{title:'Thêm một nếu có thể',formula:'if possible: print(worst+1); else: print(0)',text:'Mức worst có thể đạt mà vẫn chưa đủ. Bất kỳ thêm quả nào đều làm một rổ đạt M; không thể nếu mọi rổ thiếu.'}],
 python:basketCode,parse(raw){const lines=String(raw).trim().split(/\r?\n/);if(lines.length!==2||!/^\d+[^\S\r\n]+\d+$/.test(lines[0].trim()))throw Error('Dòng 1 nhập M K; dòng 2 nhập K số lượng quả.');const [M,K]=lines[0].trim().split(/\s+/).map(Number);if(![M,K].every(Number.isSafeInteger)||M<1||M>20||K<1||K>50)throw Error('M từ 1 đến 20, K từ 1 đến 50.');const t=lines[1].trim().split(/\s+/);if(t.length!==K||t.some(v=>!/^\d+$/.test(v)))throw Error('Cần đúng K số nguyên không âm.');const a=t.map(Number);if(a.some(v=>!Number.isSafeInteger(v)||v<0||v>100))throw Error('Mỗi rổ có từ 0 đến 100 quả.');return {M,a};},
 trace({M,a}){let worst=0,possible=false,frames=[];
 const mk=(line,title,detail,i,stage,extra={})=>frame(line,title,detail,{M,K:a.length,worst,possible,...extra},basketScene(M,a,i,worst,possible,stage,extra.output));
 frames.push(mk(4,'Mở tình huống xấu nhất','Chưa lấy quả nào; sẽ tính số tối đa vẫn tránh đạt M.',-1,'start'));
 for(let i=0;i<a.length;i++){const x=a[i],cap=Math.min(x,M-1);worst+=cap;if(x>=M)possible=true;frames.push(mk(x>=M?8:6,'Xét rổ '+(i+1),`Rổ có ${x} quả: lấy tối đa ${cap} mà chưa đủ M. Tổng đã xét ${worst}. `+(x>=M?'Rổ này có khả năng đủ M.':'Rổ này không đủ M.'),i,'scan',{x,cap}));}
 const output=String(possible?worst+1:0);frames.push(mk(possible?10:12,'In số cần lấy',possible?`Đã có ít nhất một rổ đủ M. ${worst} quả vẫn có thể chưa đủ; quả thứ ${worst+1} làm chắc chắn đạt M.`:'Mọi rổ đều ít hơn M, lấy hết vẫn không đạt, in 0.',a.length-1,'done',{output}));return {output,frames};},
 quiz:[{prompt:'Ví dụ 1, M=2: mỗi rổ có thể nhả tối đa mấy quả mà vẫn chưa đủ?',answer:'1',why:'M−1=1, mỗi rổ có 2 quả.'},{prompt:'Ba rổ có thể lấy tổng cộng bao nhiêu quả mà vẫn tránh đủ M?',answer:'3',why:'Mỗi rổ lấy một, 1+1+1=3.'},{prompt:'Cần ít nhất bao nhiêu quả để chắc chắn?',answer:'4',why:'Sau 3 quả tránh được, lấy thêm 1 quả buộc có 2 quả từ cùng rổ.'}],
 mistake:{wrong:'worst = K*(M-1) (không xét số quả từng rổ)',why:'Rổ nhỏ không có đủ M−1 quả để lấy. Ví dụ M=3, rổ 3,1,4; tránh đủ chỉ lấy 2+1+2=5, cần 6; công thức sai cho 7.',input:'3 3\n3 1 4',wrongOutput:'7'},
 challenge:{input:'4 4\n0 2 4 6',output:'9',why:'Tránh đủ M lấy 0+2+3+3=8; có rổ đủ, thêm 1 =9.'},
 tests:[fix('2 3\n2 2 2','4','Ví dụ gốc.'),fix('3 3\n3 1 4','6','Ví dụ gốc.'),fix('1 1\n0','0','Không có quả.'),fix('1 3\n0 1 5','1','M=1, lấy 1 quả là đủ.'),fix('4 3\n3 3 0','0','Không rổ nào đủ.'),fix('4 1\n4','4','Một rổ đúng đủ M.'),fix('4 4\n0 2 4 6','9','Rổ rỗng, nhỏ, đủ và lớn.'),fix('20 50\n'+Array(50).fill(100).join(' '),'951','Giới hạn K, M, số quả.'),fix('20 50\n'+Array(50).fill(19).join(' '),'0','Giới hạn, mọi rổ thiếu một quả.'),fix('20 2\n19 20','39','Một rổ đủ, một rổ thiếu.') ]
};
const lessons={DL117,DT151};if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
