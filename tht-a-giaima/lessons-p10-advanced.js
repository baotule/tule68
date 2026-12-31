(function(root){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const txt=(x,y,v,size=16,color='#234b63',anchor='start',weight=700)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" font-size="${size}" font-weight="${weight}">${esc(v)}</text>`;
const rect=(x,y,w,h,fill,stroke='none',r=0)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
const bg=(title,sub)=>rect(0,0,640,320,'#edf5fa','none',20)+txt(24,30,title,20)+txt(24,51,sub,13,'#4c6a83');
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const fix=(input,output,why)=>({input,output,why});
const short=(s,n=45)=>s.length<=n?s:s.slice(0,n/2|0)+'…'+s.slice(-(n/2|0));
const removeCode=`S = input().strip()
stack = []
pairs = 0
for ch in S:
    if stack and stack[-1]==ch:
        stack.pop()
        pairs += 1
    else:
        stack.append(ch)
if stack:
    print("".join(stack))
else:
    print("RONG")`;
function removeScene(S,i,stack,pairs,processed,stage,ch,output){
 const n=S.length,start=Math.max(0,Math.min(i-4,Math.max(0,n-10))),end=Math.min(start+10,n);
 let s=bg('Xóa cặp ký tự liền kề','Đọc từng ký tự; phần đã xử lý luôn được thu gọn bằng ngăn xếp.');
 s+=txt(24,75,`Cửa sổ xâu gốc ${start+1}–${end} / ${n}`,12,'#52738a')+txt(616,75,`Đã xét ${processed} / ${n}`,12,'#52738a','end');
 for(let j=start;j<end;j++){const x=24+(j-start)*59,active=j===i&&stage!=='start',fill=active?(stage==='pop'?'#f3d3d4':'#f9e5ad'):j<processed?'#dcece6':'#fff';s+=rect(x,85,48,43,fill,active?(stage==='pop'?'#ba656a':'#b88a2b'):'#b1c9d7',8)+txt(x+24,113,S[j],22,'#28516a','middle',800)+txt(x+24,143,j+1,j>=9999?9:11,'#56788a','middle');}
 s+=rect(24,158,592,93,'#fff','#c1d7e2',12)+txt(36,176,'PHẦN ĐÃ XỬ LÝ CÒN GIỮ · ĐỈNH BÊN PHẢI',11,'#52768a')+txt(603,176,`${stack.length} chữ`,15,'#286b66','end');
 const sample=stack.slice(-8);
 if(stack.length>8)s+=txt(36,226,`… +${stack.length-8}`,11,'#567b84');
 else if(stack.length===0)s+=txt(36,221,'Rỗng',19,'#66818d');
 sample.forEach((v,k)=>{const x=112+k*60,top=k===sample.length-1;s+=rect(x,190,48,38,top?'#8fd1b6':'#dceee6',top?'#2e967a':'#a6cbbd',8)+txt(x+24,216,v,22,'#245d54','middle',800);if(top)s+=txt(x+24,241,'ĐỈNH',10,'#346d5f','middle');});
 s+=rect(24,266,592,37,'#dbeee6','none',10)+txt(36,280,`SỐ CẶP ĐÃ XÓA: ${pairs}`,12,'#4d7a6e');
 const label=stage==='pop'?`Xóa cặp ${ch}${ch}; hai phần xích lại gần`:stage==='push'?`Giữ chữ ${ch} ở đỉnh`:stage==='done'?('Kết quả: '+short(output,40)+(output.length>40?' (rút gọn)':'')):'Chưa xử lý chữ nào.';
 s+=txt(36,296,label,label.length>42?12:15,'#246e60', 'start',800);
 if(stage==='pop')s+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M 578 185 l 15 15 M 593 185 l -15 15" fill="none" stroke="#c15e65" stroke-width="3.5" stroke-linecap="round"/>`;
 s+=txt(616,315,'Chỉ hiện tối đa 8 chữ cuối của phần đã rút gọn.',10,'#54788b','end');
 return s;
}
const XK035={
 metric:{key:'pairs',label:'Số cặp đã xóa'},
 hook:'Khi hai chữ kề nhau giống hệt, xóa cả cặp; hai phần còn lại có thể tạo cặp mới.',
 concept:[{title:'Không chỉ xóa một lượt',text:'Xóa bb trong abbaca làm hai chữ a mới đứng cạnh nhau; phải tiếp tục xóa.'},{title:'Ngăn xếp lưu phần đã thu gọn',text:'Đọc từ trái sang phải; phần đã giữ không còn cặp giống nhau kề nhau.'},{title:'So với đỉnh',text:'Nếu chữ mới giống chữ cuối đang giữ, xóa chữ cuối và bỏ chữ mới (xóa một cặp). Nếu khác, giữ chữ mới. Nếu không còn chữ nào thì in RONG.'}],
 strategy:[{title:'Khởi tạo ngăn xếp',formula:'stack = []; pairs = 0',text:'Chưa xét ký tự nào, chưa xóa cặp nào.'},{title:'Ghép hoặc giữ',formula:'if stack and stack[-1]==ch: stack.pop()',text:'Đỉnh giống chữ mới thì xóa cả hai, tăng pairs. Nếu không, append(ch) lên đỉnh.'},{title:'Ghép kết quả',formula:'print("".join(stack))',text:'Nếu ngăn xếp còn chữ thì ghép đúng thứ tự. Nếu rỗng in RONG.'}],
 python:removeCode,parse(raw){const S=String(raw).replace(/\r?\n$/,'');if(S.length<1||S.length>100000||/[^a-z]/.test(S))throw Error('Xâu phải gồm 1–100000 chữ cái thường a–z, không có dấu cách.');return S;},
 trace(S){const stack=[],frames=[],stride=Math.max(1,Math.ceil(S.length/30));let pairs=0,processed=0,prev=-1;
 const mk=(line,title,detail,i,stage,ch,extra={})=>frame(line,title,detail,{ch:ch||'Chưa xét',pairs,processed,'Số chữ giữ':stack.length,'Chữ cuối':stack.at(-1)||'Rỗng','Mẫu đuôi':stack.slice(-8).join('')||'Rỗng',...extra},removeScene(S,i,stack,pairs,processed,stage,ch,extra._output||''));
 frames.push(mk(3,'Ngăn xếp rỗng','Chưa đọc ký tự nào; chưa xóa cặp nào.',0,'start'));
 for(let i=0;i<S.length;i++){const ch=S[i],same=stack.length>0&&stack.at(-1)===ch;processed=i+1;if(same){stack.pop();pairs++;}else stack.push(ch);
  if(S.length<=30||i<12||i===S.length-1||i%stride===stride-1){const gap=i-prev-1;frames.push(mk(same?7:9,same?'Xóa hai chữ kề nhau':'Giữ chữ mới',(gap>0?`Đã xử lý chính xác ${gap} ký tự giữa các mốc (gộp hiển thị). `:'')+(same?`Chữ mới ${ch} giống đỉnh, xóa cả cặp ${ch}${ch}. Đỉnh mới có thể ghép với chữ tiếp theo.`:`Chữ ${ch} không ghép với đỉnh (hoặc ngăn xếp rỗng), giữ lại.`),i,same?'pop':'push',ch));prev=i;}
 }
 const output=stack.length?stack.join(''):'RONG';
 // Full answer stays in trace.output; frame vars only include bounded sample and lengths.
 const final=mk(stack.length?11:13,'In kết quả',`Đã xét ${processed} chữ, xóa ${pairs} cặp; còn ${stack.length} chữ.`,S.length-1,'done',null,{'Độ dài còn lại':stack.length,'Mẫu kết quả':short(output),_output:output});delete final.vars._output;frames.push(final);
 return {output,frames};
 },
 quiz:[{prompt:'Ví dụ abbaca, cặp liền kề giống nhau đầu tiên là gì?',answer:'bb',why:'Hai chữ b ở vị trí 2,3 kề nhau.'},{prompt:'Sau khi xóa bb, cặp nào mới xuất hiện?',answer:'aa',why:'Xâu thành aaca, hai chữ a đầu đứng cạnh nhau.'},{prompt:'Xâu còn lại cuối cùng?',answer:'ca',why:'Xóa aa tiếp, còn ca không có cặp giống nhau.'}],
 mistake:{wrong:'Chỉ xóa các cặp giống nhau có sẵn trong xâu gốc một lượt.',why:'Sau xóa một cặp, hai chữ ở hai phía có thể ghép cặp mới. Với abbaca, chỉ xóa bb sẽ để lại aaca, vẫn có aa.',input:'abbaca',wrongOutput:'aaca'},
 challenge:{input:'abccba',output:'RONG',why:'Xóa cc thành abba; xóa bb thành aa; xóa aa, hết chữ.'},
 tests:[fix('abbaca','ca','Ví dụ gốc.'),fix('azxxzya','aya','Ví dụ gốc.'),fix('a','a','Một chữ.'),fix('aa','RONG','Xóa hết một cặp.'),fix('aaa','a','Ba chữ giống nhau.'),fix('abccba','RONG','Xóa dây chuyền qua nhiều lớp.'),fix('abbaac','ac','Xóa bb rồi aa, còn ac.'),fix('abc','abc','Không có cặp.'),fix('a'.repeat(100000),'RONG','100000 chữ giống nhau.'),fix('ab'.repeat(50000),'ab'.repeat(50000),'100000 chữ không có cặp, giữ nguyên toàn bộ.') ]
};
const saveCode=`M,D,E = map(int,input().split())
tien_tuan = 5*D+2*E
tuan = M//tien_tuan
con_thieu = M%tien_tuan
tong_ngay = tuan*7
for i in range(7):
    if con_thieu <= 0:
        break
    if i < 5:
        them = D
    else:
        them = E
    con_thieu -= them
    tong_ngay += 1
print(tong_ngay//7)
print(tong_ngay)`;
function savingScene(M,D,E,week,q,days,remain,stage,partial){
 const saved=days===null?0:M-remain;
 let s=bg('Ống heo và lịch tiết kiệm','Một tuần bắt đầu thứ Hai: 5 ngày thường, 2 ngày cuối tuần.');
 const labels=['T2','T3','T4','T5','T6','T7','CN'];
 labels.forEach((lab,j)=>{const x=24+j*85,paid=j<partial,fill=paid?'#96d5bb':j<5?'#e0edf8':'#f9e8be';s+=rect(x,67,79,67,fill,paid?'#4b9e80':'#b2ccda',10)+txt(x+39.5,86,lab,14,'#446b81','middle')+txt(x+39.5,108,j<5?D:E,String(j<5?D:E).length>7?11:16,'#225a72','middle',800)+txt(x+39.5,125,paid?'Đã góp':'đ/ngày',10,'#507e82','middle');});
 s+=txt(24,149,'Lịch tuần chuẩn; màu xanh lá là ngày đã góp trong tuần đang xét.',11,'#55748b');
 const pill=(x,y,w,label,val,color)=>rect(x,y,w,46,color,'none',9)+txt(x+11,y+14,label,10,'#4f7486')+txt(x+w-11,y+34,val,String(val).length>10?13:18,'#255f75','end',800);
 s+=pill(24,161,286,'TIỀN MỘT TUẦN',week,'#dcecf8')+pill(330,161,286,'TUẦN ĐÃ GỘP BAN ĐẦU',q===null?'…':q,'#fae8bf');
 s+=rect(24,217,592,46,'#fff','#bfd7e1',10)+txt(36,234,'ĐÃ TIẾT KIỆM',10,'#54788b')+txt(604,234,`${saved} / ${M}`,String(saved).length+String(M).length>24?11:14,'#176c58','end',800);
 s+=rect(36,242,568,13,'#e0eced','none',6)+rect(36,242,568*Math.min(1,saved/M),13,'#5bb59a','none',6);
 s+=rect(24,274,286,32,'#dceee6','none',8)+txt(36,294,'TỔNG NGÀY',11,'#4f7869')+txt(298,296,days===null?'…':days,String(days).length>10?13:19,'#226a59','end',800);
 s+=rect(330,274,286,32,'#f9e8c0','none',8)+txt(342,294,'CÒN THIẾU',11,'#87692c')+txt(604,296,days===null?'…':Math.max(0,remain),String(remain).length>10?13:19,'#77591f','end',800);
 if(stage==='done')s+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M 587 209 l 7 7 17 -19" fill="none" stroke="#21866f" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`;
 s+=txt(24,316,stage==='done'?'Đã đạt đích; không tiết kiệm thêm ngày nào.':stage==='group'?(`Gộp đúng ${q} tuần trọn vẹn, không vẽ từng tuần.`):'Tiền tích lũy có thể vượt mục tiêu vào ngày cuối.',10,'#53738a');
 return s;
}
const TT023={
 metric:{key:'tong_ngay',label:'Tổng số ngày'},
 hook:'Gộp các tuần tiết kiệm giống nhau, rồi xét tối đa 7 ngày để tìm đúng mốc đầu tiên đạt mục tiêu.',
 concept:[{title:'Bắt đầu vào thứ Hai',text:'Mỗi tuần có 5 ngày góp D đồng, rồi 2 ngày góp E đồng.'},{title:'Gộp tuần trọn vẹn',text:'Một tuần góp 5D+2E. Chia mục tiêu cho số tiền tuần để lấy các tuần nguyên; nếu chia vừa hết, dừng ngay.'},{title:'Ngày cuối cùng',text:'Khi còn thiếu, cộng theo thứ tự T2 đến CN, dừng ngày đầu tiên đã đủ. Số tuần trọn vẹn cuối cùng là tổng ngày chia nguyên cho 7.'}],
 strategy:[{title:'Tính tuần chuẩn',formula:'tien_tuan = 5*D+2*E',text:'Lịch tiết kiệm lặp lại đều mỗi 7 ngày.'},{title:'Bỏ qua tuần nguyên',formula:'tuan = M//tien_tuan; con_thieu = M%tien_tuan; tong_ngay = tuan*7',text:'Nếu còn thiếu 0, đã đạt đúng mục tiêu tại cuối tuần. Nếu còn thiếu, sẽ tìm trong tuần kế tiếp.'},{title:'Xét từng ngày còn thiếu',formula:'if i<5: them=D; else: them=E',text:'Trừ khoản góp khỏi con_thieu và tăng tổng ngày. Dừng khi con_thieu≤0; in tong_ngay//7 và tong_ngay.'}],
 python:saveCode,parse(raw){const s=String(raw).trim();if(!/^\d+[^\S\r\n]+\d+[^\S\r\n]+\d+$/.test(s))throw Error('Nhập M D E trên một dòng, đều là số nguyên dương.');const [M,D,E]=s.split(/\s+/).map(Number);if(![M,D,E].every(Number.isSafeInteger)||M<1||M>1e14||D<1||D>E||E>1e9)throw Error('Giới hạn 1 ≤ M ≤ 10^14 và 1 ≤ D ≤ E ≤ 10^9.');return [M,D,E];},
 trace([M,D,E]){const week=5*D+2*E,q=Math.floor(M/week);let con_thieu=M%week,tong_ngay=q*7,partial=0;const frames=[];
 const mk=(line,title,detail,stage,extra={})=>frame(line,title,detail,{M,D,E,tien_tuan:week,tuan:q,con_thieu,tong_ngay,...extra},savingScene(M,D,E,week,q,tong_ngay,con_thieu,stage,partial));
 frames.push(frame(2,'Tính khoản góp mỗi tuần',`5×${D} + 2×${E} = ${week} đồng.`,{M,D,E,tien_tuan:week,tong_ngay:'Chưa tính'},savingScene(M,D,E,week,null,null,M,'start',0)));
 frames.push(mk(5,'Gộp các tuần trọn vẹn',`${M}//${week} = ${q} tuần, tương ứng ${tong_ngay} ngày; còn thiếu ${con_thieu} đồng.`+(con_thieu===0?' Chia vừa hết, dừng ngay.':''),'group'));
 for(let i=0;i<7;i++){
  if(con_thieu<=0)break;
  const them=i<5?D:E;con_thieu-=them;tong_ngay++;partial++;
  frames.push(mk(14,'Góp tiền ngày '+['thứ Hai','thứ Ba','thứ Tư','thứ Năm','thứ Sáu','thứ Bảy','Chủ Nhật'][i],`Góp thêm ${them} đồng, đã có ${M-con_thieu}. `+(con_thieu<=0?'Đạt mục tiêu lần đầu; dừng.':`Còn thiếu ${con_thieu} đồng.`),'partial',{i,them,'Đã tiết kiệm':M-con_thieu}));
 }
 const weeks=Math.floor(tong_ngay/7),output=weeks+'\n'+tong_ngay;
 frames.push(mk(16,'In tuần và ngày',`Tổng ${tong_ngay} ngày; có ${weeks} tuần trọn vẹn. `+(partial===7?'Đã góp đủ cả tuần bổ sung nên số tuần tăng thêm 1.':'Dừng đúng ngày đầu tiên đạt ít nhất mục tiêu.'),'done',{'Tuần trọn vẹn':weeks,output}));
 return {output,frames};
 },
 quiz:[{prompt:'Ví dụ M=100, D=10, E=20: một tuần góp bao nhiêu tiền?',answer:'90',why:'5×10+2×20=90.'},{prompt:'Sau một tuần còn thiếu bao nhiêu tiền?',answer:'10',why:'100−90=10.'},{prompt:'Tổng số ngày đầu tiên đạt mục tiêu?',answer:'8',why:'7 ngày tuần trước + ngày thứ Hai tiếp theo góp thêm 10.'}],
 mistake:{wrong:'In tuan (số tuần gộp ban đầu) ở dòng đầu thay vì tong_ngay//7.',why:'Có thể còn thiếu gần một tuần tiền, cần đủ cả Chủ Nhật cuối tuần bổ sung. Ví dụ M=89, D=10, E=20: gộp ban đầu 0 tuần nhưng cuối cùng cần 7 ngày, tức 1 tuần.',input:'89 10 20',wrongOutput:'0\n7'},
 challenge:{input:'90 10 20',output:'1\n7',why:'Đúng tiền một tuần, không thêm ngày nào.'},
 tests:[fix('100 10 20','1\n8','Ví dụ gốc.'),fix('250 10 25','2\n19','Ví dụ gốc.'),fix('1 10 20','0\n1','Đạt ngay thứ Hai.'),fix('90 10 20','1\n7','M chia vừa hết tiền tuần.'),fix('89 10 20','1\n7','Tuần bổ sung cần đủ 7 ngày.'),fix('51 10 20','0\n6','Đạt trong thứ Bảy.'),fix('50 10 20','0\n5','Đạt đúng thứ Sáu.'),fix('100 5 5','2\n20','D=E, lịch đồng đều.'),fix('100000000000000 1 1','14285714285714\n100000000000000','M cực đại, D=E nhỏ nhất.'),fix('100000000000000 1000000000 1000000000','14285\n100000','M, D, E lớn nhất.') ]
};
const lessons={XK035,TT023};if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
