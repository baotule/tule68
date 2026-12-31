(function(root){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const txt=(x,y,v,size=16,color='#234b63',anchor='start',weight=700)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" font-size="${size}" font-weight="${weight}">${esc(v)}</text>`;
const rect=(x,y,w,h,fill,stroke='none',r=0)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
const bg=(title,sub)=>rect(0,0,640,320,'#edf5fa','none',20)+txt(24,30,title,20)+txt(24,51,sub,13,'#4c6a83');
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const fix=(input,output,why)=>({input,output,why});
const ledCode=`M,N = map(int,input().split())
hle = (M+1)//2
hchan = M//2
cle = (N+1)//2
cchan = N//2
xanh = hchan*cle + hle*cchan
do = M*N-xanh
print(xanh)
print(do)`;
function color(rowOdd,colEven,stage){return stage===0?'green':stage===1?(rowOdd?'red':'green'):rowOdd!==colEven?'red':'green';}
function ledScene(M,N,hle,hchan,cle,cchan,xanh,red,stage){
 let s=bg('Hai lần đổi màu bảng LED','Minh họa thao tác đổi màu; Python chỉ đếm nhóm chẵn/lẻ.');
 s+=rect(24,66,361,232,'#fff','#bed6df',13)+rect(397,66,219,232,'#fff','#bed6df',13);
 const actual=M<=10n&&N<=10n;
 const fills={green:'#75c8a8',red:'#e18a87'},st={green:'#3e9f86',red:'#c96b6b'};
 if(actual){
  const m=Number(M),n=Number(N),step=Math.min(28,250/n,164/m),left=204-n*step/2,top=181-m*step/2;
  for(let j=0;j<n;j++)s+=txt(left+(j+.5)*step,top-6,j+1,10,'#54788b','middle');
  for(let i=0;i<m;i++){s+=txt(left-8,top+(i+.5)*step+4,i+1,10,'#54788b','end');for(let j=0;j<n;j++){const c=color(i%2===0,j%2===1,stage),x=left+j*step,y=top+i*step;
    s+=`<rect x="${x+1}" y="${y+1}" width="${step-2}" height="${step-2}" rx="5" fill="${fills[c]}" stroke="${st[c]}" data-led-count="1" data-led-color="${c}"/>`;
    if(stage>=3&&c==='green')s+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M ${x+3} ${y+step-3} H ${x+step-3}" stroke="#f7fffa" stroke-width="1.6" stroke-linecap="round"/>`;
  }}
  s+=txt(204,285,'Mỗi ô là một bóng thật; hàng/cột đánh từ 1.',11,'#52778a','middle');
 }else{
  s+=txt(36,87,'NHÓM THEO TÍNH CHẴN/LẺ · KHÔNG LIỀN KỀ',10,'#53768b');
  const rows=[['Hàng lẻ',hle,true],['Hàng chẵn',hchan,false]],cols=[['Cột lẻ',cle,false],['Cột chẵn',cchan,true]];
  cols.forEach((c,j)=>{s+=txt(145+j*148,111,c[0],12,'#456d82','middle')+txt(145+j*148,125,c[1],String(c[1]).length>8?10:13,'#517688','middle');});
  rows.forEach((r,i)=>{let y=137+i*63;s+=txt(35,y+15,r[0],10,'#52758b');s+=txt(35,y+32,r[1],String(r[1]).length>8?8:10,'#52758b');
   cols.forEach((c,j)=>{const count=r[1]*c[1],cc=color(r[2],c[2],stage),x=78+j*148;const fill=count===0n?'#e4eaed':fills[cc];
    s+=`<rect x="${x}" y="${y}" width="135" height="54" rx="8" fill="${fill}" stroke="${count===0n?'#b6c8d0':st[cc]}" data-led-count="${count}" data-led-color="${cc}"/>`;
    s+=txt(x+67.5,y+21,count===0n?'Nhóm rỗng':cc==='green'?'XANH':'ĐỎ',10,'#345c60','middle')+txt(x+67.5,y+41,count,String(count).length>13?10:15,'#274e5b','middle',800);
    if(stage>=3&&cc==='green'&&count>0n)s+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M ${x+6} ${y+48} H ${x+129}" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`;});
  });
  s+=txt(204,285,'Mỗi nhóm ghi đúng số bóng thật; không vẽ M×N ô.',11,'#52788b','middle');
 }
 const pill=(y,label,v,fill)=>rect(408,y,197,42,fill,'none',8)+txt(419,y+14,label,10,'#51778a')+txt(594,y+32,v,String(v).length>13?12:19,'#27617a','end',800);
 s+=pill(77,'HÀNG LẺ / CHẴN',stage>=1?hle+' / '+hchan:'…','#dfedf7');
 s+=pill(127,'CỘT LẺ / CHẴN',stage>=2?cle+' / '+cchan:'…','#e5edf7');
 s+=pill(177,'BÓNG XANH',stage>=3?xanh:'…','#d9eee4');
 s+=pill(227,'BÓNG ĐỎ',stage>=4?red:'…','#f7dddd');
 s+=txt(24,315,stage===0?'Ban đầu tất cả xanh.':stage===1?'Đã đổi hàng lẻ: xanh → đỏ.':stage===2?'Đã lật cột chẵn: xanh ↔ đỏ.':'Xanh khi đổi 0 hoặc 2 lần; đỏ khi đổi 1 lần.',11,'#53778a');
 return s;
}
const LH004={
 metric:{key:'xanh',label:'Số bóng xanh'},
 hook:'Một bóng đổi màu hai lần sẽ trở về xanh. Dùng bốn nhóm hàng/cột chẵn lẻ thay vì lật từng bóng.',
 concept:[{title:'Bước 1: hàng lẻ',text:'Ban đầu tất cả xanh. Bóng ở hàng lẻ đổi thành đỏ, hàng chẵn giữ xanh.'},{title:'Bước 2: cột chẵn',text:'Mọi bóng cột chẵn đổi màu lần nữa. Bóng hàng lẻ/cột chẵn đổi đúng hai lần nên trở lại xanh.'},{title:'Hai nhóm xanh',text:'Hàng chẵn/cột lẻ đổi 0 lần; hàng lẻ/cột chẵn đổi 2 lần. Hai nhóm còn lại đỏ. Đếm bằng tích số hàng và cột.'}],
 strategy:[{title:'Đếm hàng và cột',formula:'hle=(M+1)//2; hchan=M//2; cle=(N+1)//2; cchan=N//2',text:'Chia nguyên đếm số chẵn, cộng 1 trước khi chia để đếm số lẻ.'},{title:'Đếm bóng xanh',formula:'xanh = hchan*cle + hle*cchan',text:'Lấy hai nhóm đổi chẵn số lần (0 hoặc 2). Hai nhóm không trùng.'},{title:'Đếm bóng đỏ',formula:'do = M*N-xanh',text:'Mỗi bóng có đúng một màu. Số bóng có thể tới 10^18, số nguyên Python giữ chính xác.'}],
 python:ledCode,parse(raw){const s=String(raw).trim();if(!/^\d+[^\S\r\n]+\d+$/.test(s))throw Error('Nhập M và N trên một dòng, hai số nguyên dương.');const a=s.split(/\s+/).map(BigInt);if(a.some(x=>x<1n||x>1000000000n))throw Error('M,N phải từ 1 đến 10^9.');return a;},
 trace([M,N]){const hle=(M+1n)/2n,hchan=M/2n,cle=(N+1n)/2n,cchan=N/2n,xanh=hchan*cle+hle*cchan,red=M*N-xanh,output=xanh+'\n'+red;
 const mk=(line,title,detail,stage,vars)=>frame(line,title,detail,Object.fromEntries(Object.entries({M,N,...vars}).map(([k,v])=>[k,typeof v==='bigint'?v.toString():v])),ledScene(M,N,hle,hchan,cle,cchan,xanh,red,stage));
 return {output,frames:[
 mk(1,'Bảng LED ban đầu',`Tất cả ${M*N} bóng đang xanh.`,0,{xanh:'Chưa tính'}),
 mk(3,'Đếm hàng · hình lật hàng lẻ',`Có ${hle} hàng lẻ và ${hchan} hàng chẵn. Minh họa thao tác 1: đổi hàng lẻ sang đỏ.`,1,{hle,hchan,xanh:'Chưa tính'}),
 mk(5,'Đếm cột · hình lật cột chẵn',`Có ${cle} cột lẻ và ${cchan} cột chẵn. Minh họa thao tác 2: lật màu ở cột chẵn, không lật cột lẻ.`,2,{hle,hchan,cle,cchan,xanh:'Chưa tính'}),
 mk(6,'Đếm hai nhóm xanh',`${hchan}×${cle} + ${hle}×${cchan} = ${xanh} bóng xanh.`,3,{hle,hchan,cle,cchan,xanh}),
 mk(7,'Lấy phần còn lại đỏ',`${M*N}−${xanh}=${red} bóng đỏ.`,4,{xanh,do:red}),
 mk(9,'In kết quả',`Dòng 1: ${xanh} bóng xanh. Dòng 2: ${red} bóng đỏ.`,4,{xanh,do:red,output})]};
 },
 quiz:[{prompt:'Ví dụ M=N=3 có bao nhiêu hàng lẻ?',answer:'2',why:'Hàng 1 và hàng 3.'},{prompt:'Bóng giao hàng lẻ/cột chẵn đổi màu bao nhiêu lần?',answer:'2',why:'Đổi ở bước 1 và bước 2 nên trở lại xanh.'},{prompt:'Ví dụ 3×3 có bao nhiêu bóng xanh?',answer:'4',why:'1×2 + 2×1 =4.'}],
 mistake:{wrong:'Xem mọi bóng ở hàng lẻ hoặc cột chẵn là đỏ sau cùng.',why:'Bóng hàng lẻ/cột chẵn thuộc cả hai lần đổi, phải trở lại xanh. Bảng 3×3 nếu coi tất cả ô bị đổi là đỏ sẽ cho 2 xanh,7 đỏ, sai.',input:'3 3',wrongOutput:'2\n7'},
 challenge:{input:'5 2',output:'5\n5',why:'Hàng lẻ 3, chẵn 2; cột lẻ 1, chẵn 1. Xanh=2+3=5.'},
 tests:[fix('3 3','4\n5','Ví dụ gốc.'),fix('4 5','10\n10','Ví dụ gốc.'),fix('1 1','0\n1','Một bóng, chỉ lật hàng lẻ.'),fix('1 2','1\n1','Một hàng, cột chẵn lật lần hai.'),fix('2 1','1\n1','Một cột, hàng chẵn giữ xanh.'),fix('2 2','2\n2','Hai nhóm xanh.'),fix('5 2','5\n5','Nửa xanh nửa đỏ.'),fix('5 5','12\n13','Hai chiều lẻ.'),fix('1000000000 1000000000','500000000000000000\n500000000000000000','Giới hạn, tổng 10^18.'),fix('999999999 999999999','499999999000000000\n499999999000000001','Hai chiều lẻ lớn.') ]
};
const setCode=`A,B,C,X,Y,Z,K = map(int,input().split())
a = X//A
b = Y//B
c = Z//C
max_bo = min(a,b,c)
if max_bo == K:
    print("YES")
else:
    print("NO")`;
function kitScene(required,stock,K,capacities,limit,stage,output){
 let s=bg('Ghép đúng số bộ yêu cầu','Kiểm số bộ nhiều nhất bằng K; được nhiều hơn K vẫn NO.');
 for(let i=0;i<3;i++){const x=24+i*198,accents=['#7bb6dc','#70bda5','#e4b866'],cap=capacities[i],known=stage>=i+1,stop=stage>=4&&cap===limit;
  s+=rect(x,66,190,162,'#fff',stop?'#d49b2e':'#bcd5df',12)+txt(x+12,86,'VẬT '+['A','B','C'][i],12,'#52758b')+txt(x+178,86,`Cần ${required[i]}/bộ`,11,'#54758a','end');
  if(stock[i]<=10){for(let j=0;j<stock[i];j++){const px=x+19+(j%5)*32,py=98+Math.floor(j/5)*23;s+=rect(px,py,23,17,accents[i],'#a6bbc2',4);}}
  else s+=rect(x+12,99,166,40,'#e1edf0','none',7)+txt(x+95,123,stock[i]+' vật',17,'#426b7c','middle',800);
  s+=txt(x+12,152,`Kho: ${stock[i]}`,13,'#51798b')+txt(x+178,152,`Chia cho ${required[i]}`,11,'#51798b','end')+rect(x+12,165,166,35,stop?'#f9e8bd':'#dceee6','none',8)+txt(x+22,179,'GHÉP ĐƯỢC',10,'#527869')+txt(x+166,193,known?cap:'…',20,'#226c5b','end',800);
  s+=txt(x+12,215,stage>=4?`Dư sau max: ${stock[i]-required[i]*limit}`:'Số bộ nguyên từ loại vật này.',10,'#577a85');
  if(stop)s+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M ${x+18} 204 H ${x+172}" stroke="#c39330" stroke-width="2.5" stroke-linecap="round"/>`;
 }
 s+=rect(24,240,592,64,'#dceee6','none',11)+txt(36,258,'MAX BỘ CÓ THỂ GHÉP',11,'#4d786a')+txt(36,290,stage>=4?limit:'…',26,'#226e5a');
 s+=txt(229,258,'YÊU CẦU K',11,'#547786')+txt(229,290,K,26,'#295d75');
 s+=txt(604,258,'MAX = K?',11,'#547786','end')+txt(604,290,stage>=5?output:'…',26,output==='YES'?'#226e5a':'#b15b55','end',800);
 s+=txt(24,315,'Vàng: loại vật hạn chế số bộ; không ghép thêm được một bộ sau mức max.',10,'#55778b');
 return s;
}
const TU149={
 metric:{key:'max_bo',label:'Số bộ nhiều nhất'},
 hook:'Tìm giới hạn thực sự của kho, không chỉ kiểm có thể làm K bộ rồi dừng.',
 concept:[{title:'Mỗi bộ cần đủ ba loại',text:'Loại A cho X//A bộ, B cho Y//B, C cho Z//C. Không được dùng phần vật lẻ để tạo bộ thiếu.'},{title:'Loại ít nhất quyết định',text:'Cần đồng thời cả ba. Số bộ tối đa là min(a,b,c); sau mức đó ít nhất một loại không đủ cho bộ mới.'},{title:'Đúng K, không hơn/kém',text:'Nếu max>K vẫn NO, dù có thể cố tình chỉ ghép K bộ. Đề hỏi số bộ nhiều nhất có bằng đúng K.'}],
 strategy:[{title:'Tính ba giới hạn',formula:'a=X//A; b=Y//B; c=Z//C',text:'Phép chia nguyên cho số bộ đủ của từng loại vật.'},{title:'Lấy nhỏ nhất',formula:'max_bo = min(a,b,c)',text:'Không thể vượt loại khan hiếm nhất, và đủ cả ba loại để ghép đúng max_bo bộ.'},{title:'So bằng',formula:'if max_bo == K: print("YES")',text:'Dùng ==, không dùng >=. Nếu max_bo khác K thì NO.'}],
 python:setCode,parse(raw){const s=String(raw).trim();if(!/^\d+(?:[^\S\r\n]+\d+){6}$/.test(s))throw Error('Nhập bảy số nguyên A B C X Y Z K trên một dòng.');const v=s.split(/\s+/).map(Number);if(v.some(x=>!Number.isSafeInteger(x))||v.slice(0,3).some(x=>x<1||x>40)||v.slice(3,6).some(x=>x<0||x>1000)||v[6]<0||v[6]>200)throw Error('A,B,C từ 1…40; X,Y,Z từ 0…1000; K từ 0…200.');return v;},
 trace([A,B,C,X,Y,Z,K]){const a=Math.floor(X/A),b=Math.floor(Y/B),c=Math.floor(Z/C),max_bo=Math.min(a,b,c),output=max_bo===K?'YES':'NO';const req=[A,B,C],stock=[X,Y,Z],caps=[a,b,c];
 const mk=(line,title,detail,stage,vars)=>frame(line,title,detail,{A,B,C,X,Y,Z,K,...vars},kitScene(req,stock,K,caps,max_bo,stage,output));
 return {output,frames:[
 mk(1,'Nhận nhu cầu và kho',`Mỗi bộ cần (${A},${B},${C}), kho có (${X},${Y},${Z}); yêu cầu max đúng ${K}.`,0,{max_bo:'Chưa tính'}),
 mk(2,'Giới hạn loại A',`${X}//${A}=${a} bộ.`,1,{a,max_bo:'Chưa tính'}),
 mk(3,'Giới hạn loại B',`${Y}//${B}=${b} bộ.`,2,{a,b,max_bo:'Chưa tính'}),
 mk(4,'Giới hạn loại C',`${Z}//${C}=${c} bộ.`,3,{a,b,c,max_bo:'Chưa tính'}),
 mk(5,'Số bộ nhiều nhất',`min(${a},${b},${c})=${max_bo}. Có thể làm đúng ${max_bo} bộ; không đủ vật để làm thêm một bộ.`,4,{a,b,c,max_bo}),
 mk(max_bo===K?7:9,'So max với K',max_bo===K?`Max=${max_bo} đúng bằng K=${K}, in YES.`:`Max=${max_bo} khác K=${K}, in NO. `+(max_bo>K?'Không được chọn bớt để biến max thành K.':'Kho không thể làm đủ K.'),5,{max_bo,output})]};
 },
 quiz:[{prompt:'Ví dụ 1, loại B có thể làm bao nhiêu bộ?',answer:'4',why:'Kho 4, mỗi bộ cần 1: 4//1=4.'},{prompt:'Số bộ nhiều nhất từ cả ba loại?',answer:'4',why:'min(5,4,6)=4.'},{prompt:'K=4 có đúng bằng số bộ tối đa không? (YES/NO)',answer:'YES',why:'Max đúng 4.'}],
 mistake:{wrong:'if max_bo >= K: print("YES")',why:'Đề hỏi max đúng bằng K, không hỏi có thể chọn K bộ. Kho 5,4,6 làm tối đa 4; yêu cầu 3 phải NO dù có thể làm 3 bộ.',input:'1 1 1 5 4 6 3',wrongOutput:'YES'},
 challenge:{input:'2 3 4 8 11 20 3',output:'YES',why:'Giới hạn 4,3,5; max=3 đúng K.'},
 tests:[fix('1 1 1 5 4 6 4','YES','Ví dụ gốc.'),fix('1 1 1 5 4 6 3','NO','Ví dụ gốc.'),fix('1 1 1 5 4 6 5','NO','Không đủ K.'),fix('2 2 2 1 9 9 0','YES','Max bằng 0.'),fix('1 1 1 0 0 0 1','NO','Kho rỗng.'),fix('2 3 4 8 11 20 3','YES','Loại B giới hạn.'),fix('2 3 4 8 12 20 4','YES','Hai loại giới hạn cùng lúc.'),fix('40 40 40 1000 1000 1000 25','YES','Nhu cầu và kho giới hạn.'),fix('1 1 1 1000 1000 1000 200','NO','Max vượt giới hạn K, không chọn bớt.'),fix('5 6 7 1000 1000 1000 142','YES','Các phép chia nguyên khác nhau.') ]
};
const lessons={LH004,TU149};if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
