(function(root){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const txt=(x,y,v,size=16,color='#234b63',anchor='start',weight=700)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" font-size="${size}" font-weight="${weight}">${esc(v)}</text>`;
const rect=(x,y,w,h,fill,stroke='none',r=0)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
const bg=(title,sub)=>rect(0,0,640,320,'#edf5fa','none',20)+txt(24,30,title,20)+txt(24,51,sub,13,'#4c6a83');
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const fix=(input,output,why)=>({input,output,why});
const tileCode=`L,W,A,B = map(int,input().split())
x1 = (L+A-1)//A
y1 = (W+B-1)//B
c1 = x1*y1
x2 = (L+B-1)//B
y2 = (W+A-1)//A
c2 = x2*y2
best = min(c1,c2)
saved = abs(c1-c2)
print(best,saved)`;
const ceil=(a,b)=>(a+b-1n)/b;
function tilePanel(x,L,W,u,v,nx,ny,count,stage,showCount,label,chosen){
 let s=rect(x,65,288,201,'#fff',chosen?'#319d81':'#bcd5df',13)+txt(x+12,86,label,15,'#286b7b');
 s+=txt(x+276,86,`${u}×${v} m`,String(u).length+String(v).length>9?10:13,'#51738b','end');
 if(stage===0){s+=txt(x+12,153,'Chưa tính số hàng và cột.',13,'#6d8793');}
 else{
  const extentX=nx*u,extentY=ny*v,ratio=Number(extentX)/Number(extentY),small=nx<=7n&&ny<=7n&&ratio>=.08&&ratio<=12;
  if(small){const U=Number(u),V=Number(v),scale=Math.min(245/Number(extentX),109/Number(extentY)),ww=U*scale,hh=V*scale,ox=x+(288-Number(extentX)*scale)/2,oy=100+(109-Number(extentY)*scale)/2;
   for(let i=0;i<Number(ny);i++)for(let j=0;j<Number(nx);j++)s+=`<rect x="${ox+j*ww}" y="${oy+i*hh}" width="${ww}" height="${hh}" fill="${(i+j)%2===0?'#b8ddeb':'#cce8e5'}" stroke="#7fb5b9" stroke-width="0.8" data-tile="true"/>`;
   const gx=Number(L)*scale,gy=Number(W)*scale;
   s+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M ${ox} ${oy} H ${ox+gx} V ${oy+gy} H ${ox} Z" fill="none" stroke="#c58d2d" stroke-width="2.4" stroke-linejoin="round"/>`;
   s+=txt(x+144,221,'Viền vàng: quảng trường · ngoài viền là mép thừa',9,'#587889','middle');
  }else{
   s+=rect(x+36,105,216,92,'#c7e3e7','#86b9bd',7)+rect(x+50,118,188,66,'none','#c38d2e',3);
   s+=txt(x+144,141,'Lưới phiến đá được gộp',15,'#2c6a74','middle')+txt(x+144,164,`${nx} cột × ${ny} hàng`,String(nx).length+String(ny).length>12?11:15,'#2e686b','middle')+txt(x+144,185,'Không vẽ từng phiến / không theo tỉ lệ',9,'#537d84','middle');
   s+=txt(x+144,221,'Viền vàng: khu đất · sơ đồ gộp theo số thật',10,'#587889','middle');
  }
  s+=rect(x+10,230,268,27,'#e4efe9','none',7)+txt(x+20,248,'SỐ PHIẾN',10,'#50786e')+txt(x+268,249,showCount?String(count):'…',String(count).length>13?12:17,'#266b5d','end',800);
 }
 return s;
}
function tileScene(L,W,A,B,x1,y1,c1,x2,y2,c2,best,saved,stage){
 let s=bg('So sánh hai chiều lát quảng trường',`Quảng trường ${L} × ${W} m · không cắt phiến; cho phép thừa mép.`);
 s+=tilePanel(24,L,W,A,B,x1,y1,c1,stage>=1?1:0,stage>=2,'CHIỀU 1',stage>=5&&c1===best);
 s+=tilePanel(328,L,W,B,A,x2,y2,c2,stage>=3?1:0,stage>=4,'CHIỀU 2 · XOAY 90°',stage>=5&&c2===best);
 s+=rect(24,277,592,31,'#f8e8c1','none',8)+txt(36,296,'ÍT NHẤT',11,'#826829')+txt(270,297,stage>=5?String(best):'…',String(best).length>12?13:18,'#775c22','end',800)+txt(319,296,'TIẾT KIỆM',11,'#826829')+txt(604,297,stage>=6?String(saved):'…',String(saved).length>12?13:18,'#775c22','end',800);
 s+=txt(24,316,'Chỉ xét hai chiều lát đồng nhất; không trộn các phiến xoay khác nhau.',10,'#54778a');
 return s;
}
const TT124={
 metric:{key:'best',label:'Số phiến ít nhất'},
 hook:'Tính số phiến phủ kín theo hai chiều riêng biệt, chọn chiều ít hơn; không cần lát thử hàng tỷ phiến.',
 concept:[{title:'Làm tròn lên theo cả hai chiều',text:'Nếu còn một phần mét chưa phủ kín, phải dùng thêm một phiến. Không cắt phiến, được thừa mép.'},{title:'Chỉ hai cách cùng chiều',text:'Chiều 1 đặt A dọc L và B dọc W; chiều 2 xoay toàn bộ 90 độ, B dọc L và A dọc W.'},{title:'So số phiến, không so diện tích gần đúng',text:'Nhân số cột với số hàng mỗi cách. Chọn min và lấy chênh lệch tuyệt đối giữa hai số.'}],
 strategy:[{title:'Cách 1',formula:'x1=(L+A-1)//A; y1=(W+B-1)//B; c1=x1*y1',text:'Làm tròn lên độc lập theo L và W; mỗi hàng có x1 phiến, có y1 hàng.'},{title:'Cách 2',formula:'x2=(L+B-1)//B; y2=(W+A-1)//A; c2=x2*y2',text:'Đổi A và B khi xoay 90 độ. Kích thước quảng trường không thay đổi.'},{title:'Chọn ít nhất',formula:'best=min(c1,c2); saved=abs(c1-c2)',text:'Nếu hai cách bằng nhau, tiết kiệm 0. Số phiến có thể tới 10^18, giữ số nguyên chính xác.'}],
 python:tileCode,parse(raw){const s=String(raw).trim();if(!/^\d+(?:[^\S\r\n]+\d+){3}$/.test(s))throw Error('Nhập bốn số nguyên dương L W A B trên một dòng.');const a=s.split(/\s+/).map(BigInt);if(a.some(x=>x<1n)||a[0]>1000000000n||a[1]>1000000000n||a[2]>1000000n||a[3]>1000000n)throw Error('L,W từ 1 đến 10^9; A,B từ 1 đến 10^6.');return a;},
 trace([L,W,A,B]){const x1=ceil(L,A),y1=ceil(W,B),c1=x1*y1,x2=ceil(L,B),y2=ceil(W,A),c2=x2*y2,best=c1<c2?c1:c2,saved=c1>=c2?c1-c2:c2-c1,output=best+' '+saved;
 const mk=(line,title,detail,stage,vars)=>frame(line,title,detail,Object.fromEntries(Object.entries({L,W,A,B,...vars}).map(([k,v])=>[k,typeof v==='bigint'?v.toString():v])),tileScene(L,W,A,B,x1,y1,c1,x2,y2,c2,best,saved,stage));
 return {output,frames:[
 mk(1,'Nhận kích thước',`Đất ${L}×${W}, phiến ${A}×${B} m. Cho thừa mép và không cắt.`,0,{best:'Chưa tính'}),
 mk(3,'Tính lưới chiều 1',`Làm tròn lên được ${x1} cột và ${y1} hàng.`,1,{x1,y1,best:'Chưa tính'}),
 mk(4,'Số phiến chiều 1',`${x1}×${y1}=${c1} phiến.`,2,{x1,y1,c1,best:'Chưa tính'}),
 mk(6,'Xoay 90 độ',`Đổi hai cạnh phiến: ${x2} cột và ${y2} hàng.`,3,{c1,x2,y2,best:'Chưa tính'}),
 mk(7,'Số phiến chiều 2',`${x2}×${y2}=${c2} phiến.`,4,{c1,c2,x2,y2,best:'Chưa tính'}),
 mk(8,'Chọn ít nhất',c1===c2?`Hai cách cùng ${best} phiến.`:`Chiều ${c1<c2?1:2} ít hơn, cần ${best} phiến.`,5,{c1,c2,best}),
 mk(10,'In số phiến và tiết kiệm',`Chênh lệch |${c1}−${c2}|=${saved}. In ${output}.`,6,{c1,c2,best,saved,output})]};
 },
 quiz:[{prompt:'Ví dụ 1, chiều 1 có bao nhiêu cột theo L=10,A=4?',answer:'3',why:'2 phiến chỉ phủ 8 m; cần 3 phiến.'},{prompt:'Chiều 1 cần bao nhiêu phiến?',answer:'6',why:'3 cột ×2 hàng=6.'},{prompt:'Số phiến ít nhất và số tiết kiệm (hai số)?',answer:'6 2',why:'Hai chiều cần 6 và 8, chọn 6 tiết kiệm 2.'}],
 mistake:{wrong:'Dùng chia nguyên L//A và W//B mà không làm tròn lên.',why:'Phần thừa nhỏ hơn một phiến vẫn phải được phủ. Ví dụ 10×6 và phiến 4×3, chia xuống chiều 1 được 2×2=4, chiều 2 được 3×1=3; cả hai đều bỏ phần chưa phủ.',input:'10 6 4 3',wrongOutput:'3 1'},
 challenge:{input:'5 5 8 3',output:'2 0',why:'Mỗi chiều xoay có một phiến phủ một cạnh và hai phiến theo cạnh còn lại; cùng 2 phiến.'},
 tests:[fix('10 6 4 3','6 2','Ví dụ gốc.'),fix('12 10 5 2','12 3','Ví dụ gốc.'),fix('1 1 1 1','1 0','Nhỏ nhất.'),fix('1 1 1000000 1000000','1 0','Phiến lớn hơn cả khu đất.'),fix('5 5 8 3','2 0','Hai cách bằng nhau.'),fix('6 8 2 4','6 2','Chiều 1 tốt hơn.'),fix('8 6 2 4','6 2','Chiều 2 tốt hơn.'),fix('1000 1000 100 100','100 0','Giới hạn subtest 1.'),fix('1000000000 1000000000 1 1','1000000000000000000 0','Số phiến vượt 2^53.'),fix('999999999 1000000000 1 2','499999999500000000 500000000','Giới hạn lớn và hai chiều khác nhau.') ]
};
const pairCode=`N = int(input())
count = 0
for a in range(4,N//2+1,4):
    b = N-a
    if b%6 == 0:
        count += 1
print(count)`;
function fourSixScene(N,a,b,count,matches,checked,total,stage,good){
 let s=bg('Ghép thẻ bội 4 và bội 6','Chọn a là bội 4, b=N−a; chỉ xét a≤b.');
 s+=rect(24,66,286,111,'#dcebf9','none',12)+txt(36,86,'THẺ a · BỘI CỦA 4',12,'#4e7490')+txt(167,132,a===null?'…':a,34,'#28679c','middle',800)+txt(167,158,a===null?'Chưa chọn':'a % 4 = 0',13,'#507b95','middle');
 s+=rect(330,66,286,111,'#f9e8bf','none',12)+txt(342,86,'THẺ b = N−a',12,'#8a6c2a')+txt(473,132,b===null?'…':b,34,'#89641e','middle',800)+txt(473,158,b===null?'Chưa tính':`b % 6 = ${b%6}`,13,b!==null&&b%6===0?'#2e7d64':'#9b6e2a','middle');
 s+=rect(24,190,592,40,'#fff','#bed7df',10)+txt(36,214,`N=${N} · ${a===null?'a≤b':a+' + '+b+' = '+N}`,15,'#3f6d7e')+txt(604,214,stage==='done'?'Đã xét hết':a===null?'Chưa xét':good?'✓ Hợp lệ':'Chưa chia hết cho 6',15,good?'#237d66':'#957227','end');
 if(good&&stage==='scan')s+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M 287 133 l 10 10 22 -24" fill="none" stroke="#26977b" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`;
 s+=rect(24,243,592,61,'#dbeee6','none',11)+txt(36,260,'SỐ CẶP HỢP LỆ',11,'#4d786c')+txt(36,292,count,26,'#246d5c')+txt(604,260,`Đã xét ${checked}/${total} bội của 4`,12,'#4d786d','end');
 s+=txt(157,291,matches.length?'Mốc cặp: '+matches.map(p=>'('+p.join(',')+')').join('  '):'Chưa có cặp nào.',11,'#39756a');
 s+=txt(24,315,'Hiện tối đa 4 cặp hợp lệ gần nhất; tổng đếm là số thật.',10,'#52758b');
 return s;
}
const SH149={
 metric:{key:'count',label:'Số cặp hợp lệ'},
 hook:'Thử các bội của 4 trong nửa đầu, tính phần bù b=N−a rồi kiểm b chia hết 6.',
 concept:[{title:'Một lựa chọn xác định một cặp',text:'Khi chọn a, b đã bắt buộc bằng N−a. Không cần thử thêm b.'},{title:'Giới hạn a≤b',text:'a≤N−a tương đương a≤N//2. Thử các số dương 4,8,12,… đến giới hạn đó.'},{title:'Kiểm bội của 6',text:'Nếu b chia hết cho 6 thì nhận một cặp. Cặp a=b vẫn hợp lệ khi thỏa cả điều kiện.'}],
 strategy:[{title:'Đặt bộ đếm',formula:'count=0',text:'Chưa có cặp hợp lệ.'},{title:'Duyệt bội của 4',formula:'for a in range(4,N//2+1,4): b=N-a',text:'Chỉ thử a dương chia hết 4 và a≤b. Vì a≥4 nên b cũng dương.'},{title:'Kiểm b',formula:'if b%6==0: count+=1',text:'Tăng đúng một khi b chia hết 6, in tổng số cách chọn a.'}],
 python:pairCode,parse(raw){const s=String(raw).trim();if(!/^\d+$/.test(s))throw Error('Nhập một số nguyên N.');const N=Number(s);if(!Number.isSafeInteger(N)||N<1||N>5000)throw Error('N phải từ 1 đến 5000.');return N;},
 trace(N){const total=Math.floor(Math.floor(N/2)/4),stride=Math.max(1,Math.ceil(total/30));let count=0,checked=0,frames=[],matches=[],prev=0,lastA=null,lastB=null,lastGood=false;
 const mk=(line,title,detail,a,b,stage,good,vars)=>frame(line,title,detail,{N,count,checked,...vars},fourSixScene(N,a,b,count,matches,checked,total,stage,good));
 frames.push(mk(2,'Bắt đầu đếm',`Chỉ thử bội 4 dương không vượt ${Math.floor(N/2)}; có ${total} ứng viên.`,null,null,'start',false,{}));
 for(let a=4;a<=Math.floor(N/2);a+=4){const b=N-a,good=b%6===0;checked++;lastA=a;lastB=b;lastGood=good;if(good){count++;matches.push([a,b]);if(matches.length>4)matches.shift();}
  if(total<=30||checked<=10||checked===total||checked%stride===0){const gap=checked-prev-1;frames.push(mk(good?6:4,good?'Ghép được cặp':'Không hợp lệ',(gap>0?`Đã xét đúng ${gap} bội ở giữa (gộp hiển thị). `:'')+`a=${a}, b=${b}; b%6=${b%6}. `+(good?'Tăng bộ đếm.':'Không tăng.'),a,b,'scan',good,{a,b}));prev=checked;}
 }
 const output=String(count);frames.push(mk(7,'In số cách chọn a',`Đã xét hết ${checked} ứng viên, có ${count} cặp hợp lệ.`,lastA,lastB,'done',lastGood,{output}));return {output,frames};
 },
 quiz:[{prompt:'Ví dụ N=10, a không vượt quá bao nhiêu?',answer:'5',why:'a≤b nên a≤10//2=5.'},{prompt:'Bội của 4 dương không vượt 5 là số nào?',answer:'4',why:'4 là ứng viên duy nhất.'},{prompt:'Số cặp hợp lệ?',answer:'1',why:'a=4, b=6 chia hết 6.'}],
 mistake:{wrong:'Duyệt a đến N thay vì N//2 (không kiểm a≤b).',why:'Sẽ nhận cả cặp a>b. Với N=14, a=8,b=6 chia đúng các bội nhưng a lớn hơn b nên phải loại.',input:'14',wrongOutput:'1'},
 challenge:{input:'24',output:'1',why:'a=12,b=12 thỏa a≤b, cả hai đúng bội; các a=4,8 không hợp lệ.'},
 tests:[fix('10','1','Ví dụ gốc.'),fix('34','2','Ví dụ gốc.'),fix('1','0','Không có bội 4 trong nửa đầu.'),fix('8','0','a=4, b=4 không chia hết 6.'),fix('14','0','Loại a>b.'),fix('24','1','Cho phép a=b.'),fix('21','0','N lẻ, không thể là tổng hai số chẵn.'),fix('40','2','Nhiều ứng viên.'),fix('5000','208','Giới hạn cực đại.'),fix('4998','208','Giới hạn gần cực đại.') ]
};
const lessons={TT124,SH149};if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
