/* GIẢI MÃ Bảng A · Trang 37 · DL150 / DT147; Motion UI 4+, SVG trạng thái thật. */
(function(root){
'use strict';
const C={ink:'#173a52',sub:'#476b7b',teal:'#137a69',blue:'#245d9b',gold:'#986719',violet:'#71529f',red:'#a64651',mint:'#d9f2e6',sky:'#e4eef8',sand:'#fff0cd',paper:'#ffffff',line:'#c2dce8'};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
const r=(x,y,w,h,fill=C.paper,stroke='none',rx=10)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/>`;
const t=(x,y,s,size=15,fill=C.ink,anchor='start',weight=700)=>`<text x="${x}" y="${y}" fill="${fill}" font-size="${size}" text-anchor="${anchor}" font-weight="${weight}">${esc(s)}</text>`;
const ln=(x1,y1,x2,y2,col=C.line,w=2,dash='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${dash?' stroke-dasharray="'+dash+'"':''}/>`;
const path=(d,col=C.teal,w=2.5)=>`<path d="${d}" class="cross-highlight" data-draw="true" pathLength="1" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const circle=(x,y,rr,fill,stroke='none')=>`<circle cx="${x}" cy="${y}" r="${rr}" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>`;
const shell=(head,sub,acc=C.teal)=>r(1,1,638,318,'#edf5fa','#bdd8e6',22)+r(23,17,7,35,acc,'none',4)+t(40,34,head,20,acc)+t(40,53,sub,12,C.sub);
const strip=(s,acc=C.teal)=>r(24,281,592,26,C.paper,C.line,8)+t(320,299,s,12,acc,'middle');
const chip=(x,y,w,label,value,col=C.blue)=>r(x,y,w,51,C.paper,C.line,10)+t(x+10,y+17,label,10.5,C.sub)+t(x+10,y+39,value,String(value).length>23?11:String(value).length>14?13:String(value).length>9?16:20,col,'start',800);
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars:{...vars},svg});
const test=(input,output,why)=>({input,output,why});
function read(raw,bounds){if(typeof raw!=='string')throw Error('Cần nhập văn bản.');let s=raw.replace(/\r\n/g,'\n').replace(/\r/g,'\n').replace(/\n$/,'');if(s.includes('\n'))throw Error('Cần đúng một dòng.');const a=s.trim().split(/[ \t]+/);if(a.length!==bounds.length||a.some(x=>!/^\d+$/.test(x)))throw Error('Sai số lượng hoặc định dạng số nguyên.');const nums=a.map(Number);nums.forEach((v,i)=>{if(!Number.isSafeInteger(v)||v<bounds[i][0]||v>bounds[i][1])throw Error('Số ngoài phạm vi đề bài.');});return nums}

function norm(raw){if(typeof raw!=='string')throw Error('Cần nhập văn bản.');return raw.replace(/\r\n/g,'\n').replace(/\r/g,'\n').replace(/\n$/,'');}
function flipScene(v,phase){
 let a=shell('DÃY THẺ · LẬT MỘT ĐOẠN','Chỉ đảo đoạn L…R; các vị trí khác giữ nguyên.',C.blue);
 a+=chip(24,65,190,'ĐOẠN ĐƯỢC LẬT',v.L+'…'+v.R,C.blue)+r(225,65,190,51,C.paper,C.line,10)+t(235,82,'GIÁ TRỊ TẠI K='+v.K,10.5,C.sub)+r(426,65,190,51,C.paper,C.line,10)+t(436,82,'VỊ TRÍ CỦA X='+v.X,10.5,C.sub);
 if(v.gia_tri!==undefined)a+=t(235,104,v.gia_tri,20,C.teal);
 if(v.vi_tri!==undefined)a+=t(436,104,v.vi_tri,20,C.gold);
 a+=r(24,123,592,151,C.paper,C.line,12)+t(39,141,phase===2?'TRA GIÁ TRỊ X · TÌM VỊ TRÍ SAU LẬT':'TRA VỊ TRÍ K · TÌM GIÁ TRỊ SAU LẬT',11,C.sub);
 const focus=phase===2?v.X:v.K,stay=focus<v.L||focus>v.R,reflect=stay?focus:v.L+v.R-focus;
 const inds=v.N<=8?Array.from({length:v.N},(_,i)=>i+1):[...new Set([v.L,v.R,focus,reflect,Math.max(1,focus-1),Math.min(v.N,focus+1),1,v.N])].sort((x,y)=>x-y);
 const count=inds.length,w=Math.min(65,550/count-4),pad=(550-count*w-(count-1)*4)/2,x0=45+pad;
 const at=i=>x0+inds.indexOf(i)*(w+4)+w/2;
 a+=t(39,159,'Vị trí i',10,C.sub)+t(39,205,'Giá trị sau lật',10,C.sub);
 inds.forEach((i,j)=>{const x=x0+j*(w+4),inside=i>=v.L&&i<=v.R,old=i,after=inside?v.L+v.R-i:i;
 const mark=phase===2?phase>0&&(i===v.vi_tri):phase>0&&i===v.K,col=mark?C.teal:inside?C.blue:C.sub;
 a+=r(x,165,w,27,mark?C.mint:inside?C.sky:'#f2f4f6',mark?C.teal:C.line,4)+t(x+w/2,183,i,i>999?11:13,col,'middle');
 a+=r(x,211,w,27,mark?C.mint:inside?C.sky:'#f2f4f6',mark?C.teal:C.line,4)+t(x+w/2,229,phase===0?'?':after,i>999?11:13,col,'middle');
 });
 if(phase>0){const p=phase===2?v.vi_tri:v.K,source=phase===2?v.X:v.gia_tri;if(inds.includes(p)&&inds.includes(source)){const x=at(source),y=at(p);a+=path(`M ${x} 193 Q ${(x+y)/2} 202 ${y} 207`,C.teal,2.4);}}
 a+=t(39,258,phase===0?'Chưa tính giá trị sau lật.':v.N>8?'Chỉ hiện các vị trí liên quan và hai đầu; các vị trí khác gộp.':phase===2?'X được chuyển đến vị trí đã tô.':'Giá trị tại K được tô.',10,C.sub);
 return a+strip(phase===0?'Mỗi vị trí ban đầu mang chính giá trị i.':phase===1?`K=${v.K} → giá trị ${v.gia_tri}.`:`X=${v.X} → vị trí ${v.vi_tri}.`,C.blue);
}
const DL150={
 metric:{key:'gia_tri',label:'Giá trị tại vị trí K'},hook:'Phép lật là đối xứng: trong đoạn đổi i thành L+R−i, ngoài đoạn giữ nguyên. Dùng quy tắc cho K và X theo thứ tự đề.',
 concept:[{title:'Lật đoạn, không lật cả dãy',text:'Ban đầu vị trí i có giá trị i. Chỉ đoạn L…R đảo thứ tự. Ngoài đoạn, giá trị và vị trí đều giữ nguyên.'},{title:'Đối xứng trong đoạn',text:'L đổi với R, L+1 đổi với R−1, tổng hai vị trí là L+R. Vì vậy ảnh của i là L+R−i.'},{title:'Hai câu hỏi khác nhau',text:'Giá trị tại vị trí K là giá trị đi đến K. Vị trí của giá trị X là nơi X đi tới. Vì phép lật tự nghịch đảo, cả hai dùng cùng quy tắc đối xứng; in đúng giá trị trước, vị trí sau.'}],
 strategy:[{title:'Đọc 5 dòng',formula:'N,L,R,K,X',text:'Mọi vị trí/giá trị đều 1-based, L≤R.'},{title:'Tra giá trị tại K',formula:'gia_tri=L+R-K nếu L≤K≤R',text:'Nếu K ngoài đoạn thì gia_tri=K.'},{title:'Tra vị trí của X',formula:'vi_tri=L+R-X nếu L≤X≤R',text:'Nếu X ngoài đoạn giữ X. In gia_tri rồi vi_tri.'}],
 python:`N = int(input())
L = int(input())
R = int(input())
K = int(input())
X = int(input())
if L <= K <= R:
    gia_tri = L+R-K
else:
    gia_tri = K
if L <= X <= R:
    vi_tri = L+R-X
else:
    vi_tri = X
print(gia_tri,vi_tri)`,
 parse(raw){const l=norm(raw).split('\n');if(l.length!==5)throw Error('Cần đúng năm dòng.');const N=read(l[0],[[1,2000]])[0],a=l.slice(1).map(s=>read(s,[[1,N]])[0]);if(a[0]>a[1])throw Error('L không được lớn hơn R.');return [N,...a];},
 trace([N,L,R,K,X]){const v={N,L,R,K,X},frames=[],add=(line,title,detail,phase)=>frames.push(frame(line,title,detail,v,flipScene(v,phase)));add(5,'Đọc đoạn và hai yêu cầu',`N=${N}, L…R=${L}…${R}, K=${K}, X=${X}.`,0);
 if(L<=K&&K<=R){v.gia_tri=L+R-K;add(7,'Giá trị tại K nằm trong đoạn',`${L}+${R}−${K} = ${v.gia_tri}.`,1);}else{v.gia_tri=K;add(9,'K ngoài đoạn',`Giá trị tại K vẫn là ${K}.`,1);}
 if(L<=X&&X<=R){v.vi_tri=L+R-X;add(11,'Vị trí của X nằm trong đoạn',`${L}+${R}−${X} = ${v.vi_tri}.`,2);}else{v.vi_tri=X;add(13,'X ngoài đoạn',`Vị trí của X vẫn là ${X}.`,2);}
 v.output=v.gia_tri+' '+v.vi_tri;add(14,'In hai kết quả',v.output,2);return {output:v.output,frames};},
 quiz:[{prompt:'Một vị trí nằm ngoài đoạn lật có thay đổi không?',answer:'Không',why:'Chỉ đảo L…R.'},{prompt:'Vị trí đối xứng với i trong đoạn là gì?',answer:'L+R-i',why:'Hai vị trí đối xứng có tổng L+R.'},{prompt:'Đề hỏi số thứ nhất là giá trị hay vị trí?',answer:'Giá trị tại K',why:'Sau đó mới in vị trí của X.'}],
 mistake:{wrong:'print(vi_tri,gia_tri)',why:'Đảo thứ tự hai kết quả, dù từng giá trị tính đúng.',input:'10\n1\n10\n2\n3',wrongOutput:'8 9'},
 challenge:test('2000\n100\n1900\n500\n1999','1500 1999','K trong đoạn, X ngoài đoạn.'),
 tests:[test('10\n1\n10\n1\n10','10 1','Ví dụ gốc.'),test('10\n1\n10\n2\n3','9 8','Ví dụ gốc.'),test('1\n1\n1\n1\n1','1 1','Dãy một phần tử.'),test('5\n3\n3\n2\n3','2 3','Lật một vị trí.'),test('6\n2\n5\n1\n6','1 6','Cả hai ngoài đoạn.'),test('6\n2\n5\n2\n6','5 6','Chỉ K trong đoạn.'),test('6\n2\n5\n6\n5','6 2','Chỉ X trong đoạn.'),test('7\n2\n6\n4\n4','4 4','Điểm giữa.'),test('2000\n100\n1900\n500\n1999','1500 1999','Cận N lớn.'),test('2000\n1\n2000\n2000\n1','1 2000','Lật toàn bộ.')]
};
function basketScene(v,arr,done){
 let a=shell('BA RỔ QUẢ · BẢO ĐẢM CÓ CẶP','Xét cách lấy bất lợi nhất: lấy mỗi rổ không rỗng một quả trước.',C.gold);
 a+=chip(24,65,190,'TỔNG SỐ QUẢ',arr.reduce((x,y)=>x+y,0),C.blue)+r(225,65,190,51,C.paper,C.line,10)+t(235,82,'RỔ KHÔNG RỖNG ĐÃ ĐẾM',10.5,C.sub)+r(426,65,190,51,C.paper,C.line,10)+t(436,82,'SỐ QUẢ BẢO ĐẢM',10.5,C.sub);
 if(v.khong_rong!==undefined)a+=t(235,104,v.khong_rong,20,C.teal);
 if(v.ans!==undefined)a+=t(436,104,v.ans,20,C.gold);
 a+=r(24,123,592,150,C.paper,C.line,12);
 const witness=done&&v.ans>0?arr.findIndex(n=>n>=2):-1;
 for(let i=0;i<3;i++){const x=38+i*192,y=143,n=arr[i],seen=i<(v.da_xet??0),picked=seen&&n>0,extra=i===witness;
 a+=r(x,y,180,118,'#f4f8fa',C.line,9)+t(x+90,y+18,'RỔ '+['A','B','C'][i],14,C.blue,'middle')+t(x+90,y+39,n+' quả',15,C.ink,'middle');
 const fruitY=y+65,draw=Math.min(n,4),colors=['#dba75c','#e0bc69','#d18b4d'];
 for(let j=0;j<draw;j++){const xx=x+36+j*28,chosen=picked&&(j===0||extra&&j===1);a+=circle(xx,fruitY,10,chosen?C.teal:colors[i],chosen?'#fff':'#bc8457');if(chosen)a+=path(`M ${xx-4} ${fruitY} l 3 4 l 6 -7`,'#fff',1.7);}
 if(n>4)a+=t(x+157,fruitY+4,'…',11,C.sub,'middle');
 a+=t(x+90,y+92,n===0?'Rổ rỗng':extra?'Ví dụ: rút thêm 1 quả':picked?'Đã lấy 1 quả':seen?'Không lấy':'Chưa xét',10,extra?C.teal:C.sub,'middle')+t(x+90,y+108,n>4?'Hiện 4 quả mẫu; số lượng thật ở trên.':extra?'Cặp cùng rổ này.':'Mỗi rổ tối đa 1 quả ở bước xấu.',8.2,C.sub,'middle');}
 return a+strip(done?(v.ans===0?'Không rổ nào đủ 2 quả: không thể có cặp, in 0.':`Lấy ${v.khong_rong} quả còn có thể khác rổ; quả thứ ${v.ans} buộc trùng rổ.`):'Tô dấu tích trên các quả đã lấy ở tình huống xấu nhất.',C.gold);
}
const DT147={
 metric:{key:'ans',label:'Số quả ít nhất để bảo đảm'},hook:'Nếu có ít nhất một rổ đủ 2 quả, lấy một quả từ mỗi rổ có quả là cách tránh cặp lâu nhất. Lấy thêm một quả chắc chắn có cặp.',
 concept:[{title:'Một cặp là cùng rổ',text:'Không cần biết màu hay loại quả. Hai quả lấy từ cùng một rổ mới tạo thành cặp; không tính hai quả từ rổ khác nhau.'},{title:'Trường hợp xấu nhất',text:'Muốn chưa có cặp thì mỗi rổ chỉ được lấy tối đa một quả. Rổ rỗng không lấy được quả nào. Nếu có m rổ chứa quả, có thể lấy m quả mà vẫn chưa có cặp.'},{title:'Điều kiện có thể bảo đảm',text:'Nếu mọi rổ có 0 hoặc 1 quả, lấy hết cũng không có cặp nên in 0. Nếu một rổ có ít nhất 2 quả, tổng số quả ≥m+1; lấy m+1 quả buộc trùng một rổ.'}],
 strategy:[{title:'Đếm rổ có quả',formula:'if x>0: khong_rong += 1',text:'Xét đúng ba rổ A, B, C.'},{title:'Kiểm tồn tại cặp',formula:'if max(A,B,C)<2: ans=0',text:'Không rổ nào có đủ 2 quả, không thể bảo đảm.'},{title:'Thêm một quả',formula:'ans = khong_rong+1',text:'Nếu có thể, lấy thêm đúng một quả sau trường hợp xấu nhất.'}],
 python:`A,B,C = map(int,input().split())
khong_rong = 0
for x in [A,B,C]:
    if x > 0:
        khong_rong += 1
if max(A,B,C) < 2:
    ans = 0
else:
    ans = khong_rong+1
print(ans)`,
 parse(raw){return read(raw,[[0,1e5],[0,1e5],[0,1e5]]);},
 trace(arr){const [A,B,C]=arr,v={A,B,C},frames=[],add=(line,title,detail,done=false)=>frames.push(frame(line,title,detail,v,basketScene(v,arr,done)));add(1,'Đọc số quả ba rổ',`A=${A}, B=${B}, C=${C}.`);v.khong_rong=0;v.da_xet=0;add(2,'Khởi tạo đếm rổ','Số rổ không rỗng bắt đầu bằng 0.');
 for(let i=0;i<3;i++){v.x=arr[i];v.da_xet=i+1;if(v.x>0){v.khong_rong++;add(5,'Rổ '+['A','B','C'][i]+' có quả',`Lấy được một quả mà chưa tạo cặp. Đếm ${v.khong_rong} rổ.`);}else add(4,'Rổ '+['A','B','C'][i]+' rỗng','Không tính rổ này.');}
 if(Math.max(...arr)<2){v.ans=0;add(7,'Không thể có cặp','Mỗi rổ có nhiều nhất một quả; in 0.',true);}else{v.ans=v.khong_rong+1;add(9,'Thêm một quả buộc cùng rổ',`${v.khong_rong} + 1 = ${v.ans}.`,true);}
 v.output=String(v.ans);add(10,'In số quả',v.output,true);return {output:v.output,frames};},
 quiz:[{prompt:'Rổ rỗng có góp vào số rổ tránh cặp không?',answer:'Không',why:'Không thể lấy quả từ rổ rỗng.'},{prompt:'Nếu mọi rổ chỉ có tối đa một quả thì in gì?',answer:'0',why:'Lấy hết cũng không thể có hai quả cùng rổ.'},{prompt:'Sau khi đã lấy mỗi rổ không rỗng một quả, cần thêm mấy quả để chắc chắn có cặp nếu còn quả?',answer:'1',why:'Quả mới buộc thuộc một rổ đã được lấy.'}],
 mistake:{wrong:'ans = 4',why:'Coi cả ba rổ đều có quả và có thể tạo cặp; sai khi rổ rỗng hoặc chỉ có 1 quả.',input:'2 1 0',wrongOutput:'4'},
 challenge:test('100000 0 100000','3','Hai rổ có quả, lấy 3 sẽ chắc chắn một cặp.'),
 tests:[test('2 2 2','4','Ví dụ gốc.'),test('2 1 0','3','Ví dụ gốc.'),test('0 0 0','0','Không có quả.'),test('1 1 1','0','Lấy hết không có cặp.'),test('0 1 0','0','Chỉ một quả.'),test('0 0 2','2','Một rổ đủ hai quả.'),test('1 2 1','4','Ba rổ không rỗng.'),test('0 2 4','3','Hai rổ có quả.'),test('100000 0 100000','3','Giới hạn lớn.'),test('100000 100000 100000','4','Cả ba rổ tối đa.')]
};
const lessons={DL150,DT147};if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);})(globalThis);
