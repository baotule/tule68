(function(root){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const txt=(x,y,v,size=16,color='#204b63',anchor='start',weight=700)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" font-size="${size}" font-weight="${weight}">${esc(v)}</text>`;
const rect=(x,y,w,h,fill,stroke='none',r=0)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const fix=(input,output,why)=>({input,output,why});
const bg=(title,sub)=>rect(0,0,640,320,'#eef6fb','none',20)+txt(24,30,title,20)+txt(24,52,sub,13,'#4a667f');
function group(n,expanded){if(expanded)return Array.from({length:n},(_,i)=>({lo:i+1,hi:i+1}));return [{lo:1,hi:1},...(n>2?[{lo:2,hi:n-1}]:[]),{lo:n,hi:n}];}
const range=g=>g.lo===g.hi?String(g.lo):g.lo+'–'+g.hi;
function board(M,N,stage,hang,cot,vien,den){
 const exact=M<=12&&N<=12,rows=group(M,exact),cols=group(N,exact),unit=exact?Math.min(335/N,200/M):0,w=exact?N*unit:335,h=exact?M*unit:200,left=83+(335-w)/2,top=91+(200-h)/2,dw=w/cols.length,dh=h/rows.length;
 let s=bg('Khung viền bàn cờ',exact?`Lưới thật ${M} × ${N}; ô (1,1) màu đen.`:'Gộp ba dải mỗi chiều, không theo tỉ lệ; Đ/T là số ô thật.');
 cols.forEach((c,j)=>s+=txt(left+dw*(j+.5),top-7,range(c),range(c).length>12?8:cols.length>8?10:11,'#496c82','middle'));
 rows.forEach((r,i)=>s+=txt(left-6,top+dh*(i+.5)+4,range(r),range(r).length>12?8:rows.length>8?10:11,'#496c82','end'));
 rows.forEach((r,i)=>cols.forEach((c,j)=>{
  const x=left+j*dw,y=top+i*dh,area=BigInt(r.hi-r.lo+1)*BigInt(c.hi-c.lo+1),black=(area+((r.lo+c.lo)%2===0?1n:0n))/2n,white=area-black;
  const horizontal=r.lo===r.hi&&(r.lo===1||r.lo===M),vertical=!horizontal&&c.lo===c.hi&&(c.lo===1||c.lo===N),edge=horizontal||vertical,selected=stage>=1&&horizontal||stage>=2&&vertical;
  const marker=selected?'#16a394':'#aabfce';
  s+=`<g data-r0="${r.lo}" data-r1="${r.hi}" data-c0="${c.lo}" data-c1="${c.hi}" data-area="${area}" data-black="${black}" data-edge="${edge}">`;
  if(exact)s+=rect(x,y,dw,dh,black>0n?'#314c65':'#ffffff',marker);
  else{
   const darkRatio=Number(black)/Number(area);
   s+=rect(x,y,dw,dh,'#ffffff',marker)+rect(x,y,dw*darkRatio,dh,'#314c65','none');
   // Label both exact counts in a light inset, not pretend a condensed region is a single cell.
   s+=rect(x+3,y+dh*.2,dw-6,dh*.6,'#eef6fb',marker,4)+txt(x+dw/2,y+dh*.43,'Đ '+black,String(black).length>11?8.5:11,'#214b63','middle')+txt(x+dw/2,y+dh*.68,'T '+white,String(white).length>11?8.5:11,'#49677d','middle');
  }
  if(selected){const p=1.5;s+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M ${x+p} ${y+p} H ${x+dw-p} V ${y+dh-p} H ${x+p} Z" fill="none" stroke="${stage>=4&&black>0n?'#e8aa3d':'#149b8d'}" stroke-width="${stage>=4&&black>0n?2.5:1.6}" stroke-linejoin="round"/>`;}
  s+='</g>';
 }));
 s+=rect(433,67,190,224,'#fff','#bcd4df',14);
 function pill(y,label,value,color){return rect(444,y,168,44,color,'none',8)+txt(454,y+14,label,10,'#4b6c7e')+txt(601,y+34,value,String(value).length>12?13:19,'#1e526a','end',800);}
 s+=pill(77,'HAI HÀNG ĐỦ',stage>=1?hang:'…','#dbeefd')+pill(129,'HAI CỘT BỎ GÓC',stage>=2?cot:'…','#dcefe6')+pill(181,'TỔNG Ô VIỀN',stage>=3?vien:'…','#e9e2f7')+pill(233,'Ô VIỀN MÀU ĐEN',stage>=4?den:'…','#f9e7bd');
 s+=txt(83,309,stage>=4?'Viền vàng = miền viền có ô đen; mỗi ô chỉ tính một lần.':'Viền xanh = miền đã đếm; bốn góc nằm trong hai hàng.',11,'#42677d');
 return s;
}
const lhCode=`M,N = map(int,input().split())
hang = 2*N
cot = 2*(M-2)
vien = hang+cot
den = vien//2
print(den)`;
const LH009={
 metric:{key:'den',label:'Ô đen trên viền'},
 hook:'Đi một vòng quanh khung, đếm đủ các ô viền nhưng không tính bốn góc hai lần.',
 concept:[{title:'Hai hàng đầy đủ',text:'Hàng trên cùng và hàng dưới cùng có N ô mỗi hàng; cả bốn góc đã được đếm.'},{title:'Hai cột bỏ đầu cuối',text:'Cột trái và cột phải chỉ lấy M−2 ô ở giữa, vì góc thuộc hai hàng đã đếm.'},{title:'Màu xen kẽ quanh viền',text:'Đi theo các ô kề cạnh quanh viền; đen và trắng luân phiên. Số ô viền luôn chẵn nên đúng một nửa là đen.'}],
 strategy:[{title:'Đếm hai hàng',formula:'hang = 2*N',text:'Mỗi hàng có N ô. M≥2 nên hàng trên và dưới không trùng.'},{title:'Đếm hai cột không trùng góc',formula:'cot = 2*(M-2); vien = hang+cot',text:'Nếu M=2, hai cột giữa không có ô. Cách đếm này tương đương lấy cả bảng trừ phần ruột.'},{title:'Lấy một nửa',formula:'den = vien//2',text:'Vòng viền gồm các ô kề cạnh, trở về đầu, luôn xen màu. Ghép các ô thành cặp đen-trắng, số đen bằng nửa tổng ô viền.'}],
 python:lhCode,parse(raw){const s=String(raw).trim();if(!/^\d+[^\S\r\n]+\d+$/.test(s))throw Error('Nhập hai số nguyên M và N trên một dòng.');const a=s.split(/\s+/).map(Number);if(a.some(v=>!Number.isSafeInteger(v)||v<2||v>1e9))throw Error('M, N phải từ 2 đến 10^9.');return a;},
 trace([M,N]){const hang=2*N,cot=2*(M-2),vien=hang+cot,den=vien/2;
 const make=(line,title,detail,stage,vars)=>frame(line,title,detail,vars,board(M,N,stage,hang,cot,vien,den));
 return {output:String(den),frames:[
 make(1,'Nhận kích thước bảng',`Bàn cờ ${M} hàng, ${N} cột, ô góc đầu đen. ${M>12||N>12?'Các dải lớn được gộp và ghi số ô thực, không mô phỏng bằng một ô giả.':''}`,0,{M,N,den:'Chưa tính'}),
 make(2,'Đếm hai hàng đủ',`Hàng trên và dưới mỗi hàng ${N} ô: ${hang} ô. Bốn góc đã thuộc hai hàng này.`,1,{M,N,hang,den:'Chưa tính'}),
 make(3,'Đếm hai cột không kể góc',`Mỗi cột còn ${M-2} ô giữa: tổng ${cot} ô. Không đếm góc lần nữa.`,2,{hang,cot,den:'Chưa tính'}),
 make(4,'Ghép toàn bộ đường viền',`${hang} + ${cot} = ${vien} ô viền. Số này chẵn và không đếm trùng ô nào.`,3,{hang,cot,vien,den:'Chưa tính'}),
 make(5,'Đen trắng luân phiên',`Đi quanh đường viền, mỗi hai ô liên tiếp là một cặp đen–trắng. Có ${vien}//2 = ${den} ô đen.`,4,{vien,den}),
 make(6,'Kết luận',`In số ô đen trên viền: ${den}.`,4,{den,output:String(den)})]};
 },
 quiz:[{prompt:'Bảng 3×3 có bao nhiêu ô ở hai hàng trên/dưới?',answer:'6',why:'2×3=6, kể cả bốn góc.'},{prompt:'Hai cột còn lại, bỏ góc, gồm bao nhiêu ô?',answer:'2',why:'2×(3−2)=2 ô ở hai cạnh bên.'},{prompt:'Trong 8 ô viền, có bao nhiêu ô đen?',answer:'4',why:'Màu xen kẽ, số đen bằng 8//2=4.'}],
 mistake:{wrong:'den = (2*N+2*M)//2',why:'Cộng đủ cả hai hàng và hai cột làm bốn góc bị đếm lặp, kết quả thừa 2 ô đen sau phép chia. Cần bỏ hai đầu mỗi cột.',input:'3 3',wrongOutput:'6'},
 challenge:{input:'9 2',output:'9',why:'Hai hàng đủ 4 ô, hai cột giữa 14 ô, nửa của 18 ô viền là 9.'},
 tests:[fix('3 3','4','Ví dụ gốc.'),fix('4 5','7','Ví dụ gốc.'),fix('2 2','2','Nhỏ nhất.'),fix('2 10','10','M=2 không còn cột giữa.'),fix('10 2','10','N=2 toàn bảng là viền.'),fix('3 4','5','Hàng lẻ cột chẵn.'),fix('4 3','5','Hàng chẵn cột lẻ.'),fix('1000000000 1000000000','1999999998','Hai giới hạn lớn nhất.'),fix('1000000000 2','1000000000','Một chiều cực đại, một chiều 2.'),fix('999999999 999999999','1999999996','Cả hai chiều lẻ lớn.') ]
};
const dlCode=`N = int(input())
a = list(map(int,input().split()))
total = sum(a)
left = 0
pos = 0
side = total
for i in range(N):
    right = total-left-a[i]
    if left == right:
        pos = i+1
        side = left
        break
    left += a[i]
print(pos)
print(side)`;
function balanceScene(a,index,L,R,total,stage,pos,side){
 const n=a.length;
 let s=bg('Tìm vị trí cân bằng đầu tiên','Chỉ xét tổng hai phía; không cộng khối lượng thùng đang chọn.');
 const i=Math.max(0,Math.min(n,index)),start=Math.max(0,Math.min(i-4,Math.max(0,n-9))),end=Math.min(n,start+9);
 s+=txt(24,71,`Cửa sổ vị trí ${start+1}–${end} / ${n}`,13,'#4b6884')+txt(616,71,n>9?'Ngoài cửa sổ vẫn nằm trong tổng thật.':'Hiển thị đủ dãy','12','#4b6884','end');
 for(let j=start;j<end;j++){
  const x=24+(j-start)*66,current=j===i&&index>=0&&index<n,fill=current?'#fbe6b2':j<i?'#d6ebfd':'#d8efe8';
  s+=rect(x,80,60,53,fill,current?'#b67a20':'#b5cddb',9)+txt(x+30,94,'#'+(j+1),11,'#52738a','middle')+txt(x+30,117,a[j],a[j]>=100000000?10:15,'#1b4e69','middle',800);
 }
 s+=rect(24,149,592,97,'#fff','#bfd8e1',12);
 s+=txt(37,168,stage==='no'?'TỔNG ĐÃ DUYỆT':'TỔNG BÊN TRÁI',11,'#456d85')+txt(37,189,L===null?'…':L,String(L).length>10?14:20,'#245b9b');
 s+=txt(603,168,stage==='no'?'PHẦN CÒN LẠI':'TỔNG BÊN PHẢI',11,'#477968','end')+txt(603,189,R===null?'…':R,String(R).length>10?14:20,'#1b7962','end');
 const scale=total||1,bw=250,leftW=L===null?0:bw*L/scale,rightW=R===null?0:bw*R/scale;
 s+=rect(42,202,bw,17,'#d8e9f1','none',7)+rect(292-leftW,202,leftW,17,'#569ce1','none',7)+rect(348,202,bw,17,'#deeee7','none',7)+rect(348,202,rightW,17,'#62b89f','none',7)+rect(304,193,32,35,'#f5dfb6','#cf9d49',7);
 s+=txt(320,215,index<0?'?':index>=n?'–':i+1, i+1>=1000?9:13,'#6e501c','middle',800);
 if(stage==='equal'||stage==='yes')s+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M 293 240 H 347" fill="none" stroke="#12856d" stroke-width="3" stroke-linecap="round"/>`;
 s+=txt(37,241,'Thanh theo cùng tỉ lệ / tổng cả dãy',10,'#4b6884');
 s+=rect(24,258,592,44,'#dfeeea','none',9);
 const result=stage==='yes'?`Vị trí ${pos} · mỗi bên ${side}`:stage==='no'?`Không có vị trí · tổng dãy ${total}`:stage==='equal'?'Hai bên bằng nhau · chọn vị trí này':stage==='compare'?'Hai bên khác nhau · xét tiếp':stage==='advance'?'Đã cộng thùng vừa xét · chờ tính bên phải mới':'Chưa so sánh hai phía';
 s+=txt(37,275,'KẾT QUẢ / TRẠNG THÁI',10,'#49716b')+txt(37,294,result,result.length>50?13:16,'#195d58');
 return s;
}
const DL016={
 metric:{key:'left',label:'Tổng bên trái'},
 hook:'Tìm chiếc thùng mà hai phía nặng bằng nhau; đi từ trái sang phải để lấy vị trí đầu tiên.',
 concept:[{title:'Bỏ chính thùng đang xét',text:'Đứng ở vị trí i, chỉ cộng những phần tử trước và sau i; không cộng a[i] vào bên nào.'},{title:'Không cộng lại cả dãy mỗi lần',text:'Biết tổng dãy và tổng trái, ta suy ra tổng phải bằng một phép trừ.'},{title:'Lấy vị trí nhỏ nhất',text:'Duyệt từ trái sang phải và dừng ngay khi hai tổng bằng nhau. Nếu không có, in 0 và tổng cả dãy.'}],
 strategy:[{title:'Chuẩn bị tổng',formula:'total = sum(a); left = 0',text:'Trước vị trí đầu tiên, bên trái không có phần tử nên tổng trái bằng 0.'},{title:'Tính nhanh bên phải',formula:'right = total-left-a[i]',text:'Lấy tổng cả dãy trừ tổng trái và trừ phần tử ở giữa.'},{title:'Kiểm và dịch',formula:'if left == right: pos = i+1; side = left; break',text:'Nếu chưa bằng nhau, cộng đúng a[i] vào left để đi tới vị trí tiếp theo; chỉ duyệt mỗi phần tử một lần.'}],
 python:dlCode,parse(raw){const lines=String(raw).trim().split(/\r?\n/);if(lines.length!==2||!/^\d+$/.test(lines[0].trim()))throw Error('Dòng đầu là N; dòng thứ hai là N số tự nhiên.');const n=Number(lines[0].trim());if(!Number.isSafeInteger(n)||n<1||n>100000)throw Error('N phải từ 1 đến 100000.');const tokens=lines[1].trim().split(/\s+/);if(tokens.length!==n||tokens.some(t=>!/^\d+$/.test(t)))throw Error('Dòng 2 phải có đúng N số tự nhiên.');const a=tokens.map(Number);if(a.some(v=>!Number.isSafeInteger(v)||v<0||v>1e9))throw Error('Mỗi số phải từ 0 đến 10^9.');return a;},
 trace(a){const total=a.reduce((s,v)=>s+v,0);let left=0,pos=0,side=total,right,frames=[],prev=-1,lastIndex=0,lastLeft=0,lastRight=null;const stride=Math.max(1,Math.ceil(a.length/26));
 frames.push(frame(6,'Chuẩn bị tổng dãy',`Tổng cả dãy là ${total}. Chưa xét vị trí nào, left=0; mặc định pos=0, side=total.`,{total,left,pos,side},balanceScene(a,-1,null,null,total,'start',pos,side)));
 for(let i=0;i<a.length;i++){
  right=total-left-a[i];const equal=left===right,shown=i<10||i===a.length-1||i%stride===stride-1||equal;
  lastIndex=i;lastLeft=left;lastRight=right;
  if(shown){const skipped=i-prev-1;frames.push(frame(8,'Tính tổng phải ở vị trí '+(i+1),(skipped>0?`Đã kiểm ${skipped} vị trí ở giữa (gộp hiển thị); chưa tìm thấy cân bằng. `:'')+`right = ${total} − ${left} − ${a[i]} = ${right}.`,{i,'Vị trí':i+1,'a[i]':a[i],left,right,total,pos,side},balanceScene(a,i,left,right,total,equal?'equal':'compare',pos,side)));prev=i;}
  if(equal){pos=i+1;side=left;frames.push(frame(12,'Dừng ở vị trí đầu tiên',`Hai bên cùng ${left}. Dừng ngay ở vị trí ${pos}; không cần xét các vị trí sau.`,{i,'Vị trí':i+1,left,right,pos,side},balanceScene(a,i,left,right,total,'yes',pos,side)));break;}
  left+=a[i];if(shown&&i+1<a.length)frames.push(frame(13,'Dịch sang vị trí kế tiếp',`Cộng ${a[i]} vào tổng trái, được ${left}. Chờ tính tổng phải ở vị trí ${i+2}.`,{i,left,total,pos,side},balanceScene(a,i+1,left,null,total,'advance',pos,side)));
 }
 const output=pos+'\n'+side;frames.push(frame(15,'In hai dòng kết quả',pos?`Vị trí ${pos}; tổng một bên ${side}.`:`Không có vị trí cân bằng; in 0 và tổng cả dãy là ${total}.`,{left,right,pos,side,total,output},balanceScene(a,pos?lastIndex:a.length,left,pos?lastRight:0,total,pos?'yes':'no',pos,side)));return {output,frames};},
 quiz:[{prompt:'Tổng cả dãy ở ví dụ 1 là bao nhiêu?',answer:'19',why:'2+4+7+1+5=19.'},{prompt:'Tổng phần tử bên phải vị trí 3 là bao nhiêu?',answer:'6',why:'19−6−7=6, không gồm phần tử 7 ở giữa.'},{prompt:'Vị trí cân bằng đầu tiên?',answer:'3',why:'Vị trí 1 và 2 chưa bằng; vị trí 3 có trái và phải đều bằng 6.'}],
 mistake:{wrong:'right = total-left (quên bỏ a[i])',why:'Phần tử ở vị trí i không thuộc bên trái hay bên phải. Quên trừ a[i] làm tổng phải sai và có thể bỏ lỡ vị trí đúng.',input:'1\n5',wrongOutput:'0\n5'},
 challenge:{input:'4\n0 0 0 0',output:'1\n0',why:'Mọi vị trí cân bằng; lấy vị trí nhỏ nhất là 1.'},
 tests:[fix('5\n2 4 7 1 5','3\n6','Ví dụ gốc.'),fix('6\n4 2 3 8 5 4','4\n9','Ví dụ gốc.'),fix('1\n5','1\n0','Một phần tử, hai phía rỗng.'),fix('4\n0 0 0 0','1\n0','Chọn vị trí đầu tiên.'),fix('2\n2 3','0\n5','Không cân bằng.'),fix('2\n5 0','1\n0','Cân bằng ngay đầu.'),fix('3\n0 0 5','3\n0','Cân bằng ở cuối.'),fix('3\n1000000000 999999999 1000000000','2\n1000000000','Khối lượng lớn.'),fix('100000\n'+Array(100000).fill(1000000000).join(' '),'0\n100000000000000','Giới hạn tổng 10^14, không có vị trí do N chẵn.'),fix('99999\n'+Array(99999).fill(1000000000).join(' '),'50000\n49999000000000','Dãy lớn lẻ, cân bằng ở giữa.') ]
};
const lessons={LH009,DL016};if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
