(function(root){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const txt=(x,y,value,size=16,fill='#173f58',anchor='start',weight=700)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${fill}" font-size="${size}" font-weight="${weight}">${esc(value)}</text>`;
const rect=(x,y,w,h,fill,stroke='none',r=0)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
const lne=(x1,y1,x2,y2,color='#7998a8',width=2)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}"/>`;
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const fix=(input,output,why)=>({input,output,why});
const short=(v,n=30)=>{v=String(v);return v.length<=n?v:v.slice(0,Math.floor(n/2))+'…'+v.slice(-Math.floor(n/2));};
const bg=(title,sub)=>rect(0,0,640,320,'#eff6fb','none',20)+txt(24,30,title,20)+txt(24,51,sub,13,'#4d6983');
function strip(str,index,y,label,match){
 let from=Math.max(0,Math.min(index-4,Math.max(0,str.length-10))),end=Math.min(str.length,from+10);
 let s=txt(24,y-10,label,13,'#48677f')+txt(616,y-10,`Vị trí ${from+1}–${end} / ${str.length}`,12,'#48677f','end');
 for(let j=from;j<end;j++){const x=24+(j-from)*59,a=j===index,m=match?.(j,str[j]);s+=rect(x,y,48,39,m?'#b4ecdc':a?'#fbdf9a':'#fff',a?'#9c6a18':m?'#398c79':'#acc9d9',9)+txt(x+24,y+25,str[j],21,'#214b63','middle',800)+txt(x+24,y+54,j+1,10,'#5b7687','middle');}
 return s;
}
const xk2Code=`S = input().strip()
ghep = ""
tong = 0
cum = 0
for ch in S:
    if '0' <= ch <= '9':
        ghep += ch
        cum = cum*10 + int(ch)
    else:
        tong += cum
        cum = 0
tong += cum
duoi = ""
for i in range(len(ghep)-1,-1,-1):
    if ghep[i] in "05":
        duoi = ghep[:i+1]
        break
print(ghep)
print(duoi if duoi else "KHONG")
print(tong)`;
function cipherScene(S,j,ghep,cum,tong,scan,duoi,phase){
 let s=bg('Giải mã mật thư số','Dòng trên là mật thư gốc; các ngăn dưới giữ dữ liệu thật.');
 s+=strip(phase==='suffix'?ghep:S,phase==='suffix'?scan:j,80,phase==='suffix'?'Duyệt số ghép từ cuối':'Mật thư',(_,ch)=>phase==='suffix'?ch==='0'||ch==='5':/\d/.test(ch));
 const item=(y,k,v,color)=>rect(24,y,592,35,color,'none',9)+txt(36,y+14,k,11,'#426578')+txt(36,y+30,short(v,54),String(v).length>33?11:17,'#173e55', 'start',800)+txt(603,y+14,String(v).length>33?String(v).length+' chữ số':'',10,'#426578','end');
 s+=item(148,'SỐ GHÉP',ghep||'Chưa có','#deeffd');
 s+=item(190,'CỤM ĐANG ĐỌC',cum,'#fff1d6');
 s+=item(232,'TỔNG CỤM ĐÃ CHỐT',tong,'#d9efe8');
 s+=txt(25,288,'Số chia hết cho 5:',13,'#506c81')+txt(25,307,phase==='done'?short(duoi||'KHONG',54):duoi?short(duoi,54):'Chưa chốt',String(duoi).length>33?11:17,'#126e60');if(duoi.length>54)s+=txt(614,288,duoi.length+' chữ số · rút gọn',10,'#506c81','end');
 return s;
}
const XK002={
 metric:{key:'tong',label:'Tổng các cụm đã cộng'},hook:'Tách ba manh mối từ một mật thư: giữ thứ tự chữ số, tìm điểm cắt cuối và cộng các cụm số.',
 concept:[{title:'Ghép không phải cộng',text:'Mọi chữ số được nối thành một chuỗi mới, giữ nguyên thứ tự; chữ cái bị bỏ.'},{title:'Cụm số ngăn bởi chữ',text:'Các chữ số liền nhau làm thành một số. Khi gặp chữ cái thì chốt cụm đang đọc.'},{title:'Cắt từ cuối',text:'Số chia hết cho 5 tận cùng bằng 0 hoặc 5. Giữ tiền tố dài nhất có tận cùng như thế.'}],
 strategy:[{title:'Duyệt mật thư',formula:'ghep += ch; cum = cum*10 + int(ch)',text:'Với chữ số, nối vào chuỗi ghép và cộng chữ số mới vào cuối cụm đang hình thành.'},{title:'Chốt từng cụm',formula:'tong += cum; cum = 0',text:'Gặp chữ cái thì cộng cụm và đặt lại về 0. Sau vòng lặp cần cộng nốt cụm cuối.'},{title:'Cắt đuôi hợp lệ',formula:'for i in range(len(ghep)-1,-1,-1)',text:'Tìm từ cuối về trước chữ số 0 hoặc 5 đầu tiên gặp. Vì số ghép bắt đầu khác 0, tiền tố dài nhất cũng lớn nhất.'}],
 python:xk2Code,parse(raw){const s=String(raw).trim();if(!/^[a-z0-9]{1,500}$/.test(s))throw Error('Xâu chỉ gồm chữ thường a–z và chữ số, dài 1–500.');const d=s.match(/[0-9]/);if(!d||d[0]==='0')throw Error('Mật thư phải có chữ số và chữ số đầu tiên khác 0.');return s;},
 trace(S){let ghep='',cum=0n,tong=0n,duoi='',frames=[],stride=Math.max(1,Math.ceil(S.length/22)),prev=-1;
 const make=(line,title,detail,j,scan=-1,phase='read')=>frame(line,title,detail,{ghep,cum:String(cum),tong:String(tong),duoi,'Vị trí':phase==='suffix'?scan+1:j+1},cipherScene(S,j,ghep,cum.toString(),tong.toString(),scan,duoi,phase));
 frames.push(make(4,'Bắt đầu','Chuỗi ghép rỗng, tổng và cụm đang đọc đều bằng 0.',0));
 for(let j=0;j<S.length;j++){const ch=S[j],isDigit=/[0-9]/.test(ch);if(isDigit){ghep+=ch;cum=cum*10n+BigInt(ch);}else{tong+=cum;cum=0n;}
 if(j<10||j===S.length-1||j%stride===stride-1){const gap=j-prev-1;frames.push(make(isDigit?8:11,isDigit?'Nối chữ số':'Chốt cụm',(gap>0?`Đã thực hiện ${gap} ký tự giữa (gộp hiển thị). `:'')+(isDigit?`Gặp chữ số ${ch}; nối vào số ghép và cập nhật cụm hiện tại.`:`Gặp chữ ${ch}; cộng cụm đang đọc vào tổng rồi đặt cụm về 0.`),j));prev=j;}}
 tong+=cum;frames.push(make(12,'Chốt cụm cuối','Nếu cuối xâu là chữ số, cụm cuối chưa được cộng. Cộng nốt ngay cả khi cum bằng 0.',S.length-1));
 const rs=Math.max(1,Math.ceil(ghep.length/18));let count=0,last=ghep.length;
 for(let i=ghep.length-1;i>=0;i--){count++;const found='05'.includes(ghep[i]);if(found)duoi=ghep.slice(0,i+1);
 if(found||count<=6||i===0||count%rs===0){let gap=last-i-1;frames.push(make(found?16:15,found?'Tìm được điểm cắt':'Tiếp tục tìm từ cuối',(gap>0?`Đã kiểm ${gap} chữ số ở giữa (gộp hiển thị). `:'')+(found?`Chữ số ${ghep[i]} hợp lệ; giữ đến vị trí ${i+1}.`:`Chữ số ${ghep[i]} không là 0 hoặc 5.`),S.length-1,i,'suffix'));last=i;}if(found)break;}
 const output=ghep+'\n'+(duoi||'KHONG')+'\n'+tong;frames.push(make(20,'Ba manh mối','In chuỗi ghép, tiền tố chia hết cho 5 (nếu không có in KHONG), rồi tổng cụm.',S.length-1,-1,'done'));return {output,frames};},
 quiz:[{prompt:'Chuỗi ghép mọi chữ số là gì?',answer:'12503',why:'Nối 12, 50 rồi 3 giữ đúng thứ tự.'},{prompt:'Tiền tố chia hết cho 5 lớn nhất?',answer:'1250',why:'Chữ 0 cuối cùng ở vị trí 4, bỏ đuôi 3.'},{prompt:'Tổng các cụm số?',answer:'65',why:'12+50+3=65.'}],
 mistake:{wrong:'Chỉ cộng tổng khi gặp chữ cái, bỏ dòng tong += cum sau vòng lặp.',why:'Nếu xâu kết thúc bằng chữ số, cụm cuối chưa được cộng. Với ab12c50d3 sẽ thiếu 3.',input:'ab12c50d3',wrongOutput:'12503\n1250\n62'},
 challenge:{input:'g17a005b20z9',output:'17005209\n1700520\n51',why:'Ghép cả số 0 trong cụm 005; tổng cụm là 17+5+20+9=51.'},
 tests:[fix('ab12c50d3','12503\n1250\n65','Ví dụ gốc.'),fix('x7y24z9','7249\nKHONG\n40','Không có 0 hoặc 5.'),fix('5','5\n5\n5','Một ký tự.'),fix('1','1\nKHONG\n1','Không cắt được.'),fix('a10','10\n10\n10','Giữ cả số ghép.'),fix('8a00b5','8005\n8005\n13','Cụm số 00 có giá trị 0.'),fix('1a2b3c','123\nKHONG\n6','Kết thúc chữ cái.'),fix('12345x67','1234567\n12345\n12412','Cắt phần đuôi 67.'),fix('9'.repeat(500),'9'.repeat(500)+'\nKHONG\n'+'9'.repeat(500),'Giới hạn 500 chữ số, không làm mất độ chính xác.'),fix('1'+'0'.repeat(499),'1'+'0'.repeat(499)+'\n'+'1'+'0'.repeat(499)+'\n'+'1'+'0'.repeat(499),'Giới hạn 500 chữ số, tiền tố bằng số ghép.') ]
};
const xk11Code=`S = input().strip()
dem = [0]*26
for ch in S:
    dem[ord(ch)-ord('a')] += 1
loai = 0
for v in dem:
    if v > 0:
        loai += 1
kq = "KHONG"
for ch in S:
    if dem[ord(ch)-ord('a')] == 1:
        kq = ch
        break
print(loai)
print(kq)`;
function countScene(S,j,dem,loai,kq,phase){let s=bg('Bảng tần suất chữ cái','Không xếp lại xâu gốc khi tìm chữ đầu tiên.');
 s+=strip(S,Math.max(0,j),77,phase==='search'?'Duyệt lại từ trái sang phải':'Xâu gốc',(_,ch)=>phase!=='count'&&dem[ch.charCodeAt(0)-97]===1);
 for(let i=0;i<26;i++){const x=24+(i%13)*46,y=143+Math.floor(i/13)*52,ch=String.fromCharCode(97+i),v=dem[i],cur=j>=0&&S[j]===ch;const fill=phase!=='count'&&v===1?'#aee8d7':v>0?'#d6eafd':'#fff';s+=rect(x,y,42,44,fill,cur?'#a87320':'#adc9d9',6)+txt(x+21,y+16,ch,14,'#294d64','middle')+txt(x+21,y+34,v,v>=10000?9:12,'#264f69','middle',800);}
 s+=rect(24,258,285,44,'#e1edf8','none',10)+txt(37,273,'SỐ LOẠI',11,'#53718a')+txt(37,293,loai===null?'…':loai,19,'#234f72');
 s+=rect(323,258,293,44,'#d9efe8','none',10)+txt(336,273,'CHỮ ĐẦU TIÊN XUẤT HIỆN MỘT LẦN',10,'#53718a')+txt(336,293,phase==='done'?kq:phase==='search'&&kq!=='KHONG'?kq:'Chưa chốt',18,'#176c5f');
 return s;}
const XK011={
 metric:{key:'loai',label:'Số loại chữ đã đếm'},hook:'Đếm toàn bộ rồi mới tìm chữ xuất hiện đúng một lần đầu tiên; không vội chọn khi mới đọc một lượt.',
 concept:[{title:'26 ngăn chữ',text:'Mỗi chữ từ a đến z có một ngăn đếm. Đọc một chữ thì tăng đúng ngăn đó.'},{title:'Đếm loại khác nhau',text:'Ngăn có số lớn hơn 0 là một loại chữ đã có mặt.'},{title:'Giữ thứ tự',text:'Duyệt lại xâu gốc từ đầu, chỉ dừng ở chữ có tổng tần suất bằng 1.'}],
 strategy:[{title:'Lập bảng tần suất',formula:"dem[ord(ch)-ord('a')] += 1",text:'ord(a) là mã của a. Lấy hiệu để chuyển a..z về chỉ số 0..25.'},{title:'Đếm loại',formula:'for v in dem: if v > 0, loai += 1',text:'Mỗi ngăn khác 0 góp đúng một vào số loại.'},{title:'Tìm chữ đầu tiên',formula:'if dem[ord(ch)-ord("a")] == 1',text:'Duyệt xâu gốc, chọn chữ đầu tiên có tần suất 1 rồi break; không có thì KHONG.'}],
 python:xk11Code,parse(raw){const s=String(raw).trim();if(!/^[a-z]{1,100000}$/.test(s))throw Error('Xâu phải gồm 1–100000 chữ cái thường từ a đến z.');return s;},
 trace(S){let dem=Array(26).fill(0),loai=null,kq='KHONG',frames=[],prev=-1,step=Math.max(1,Math.ceil(S.length/22));
 const make=(line,title,detail,j,phase)=>frame(line,title,detail,{'Vị trí':j+1,'Tần suất':dem.join(' '),loai:loai===null?'Chưa tính':loai,kq:phase==='count'?'Chưa tìm':kq},countScene(S,j,dem,loai,kq,phase));
 frames.push(make(2,'Mở bảng 26 ô','Tất cả các bộ đếm bằng 0.',-1,'count'));
 for(let i=0;i<S.length;i++){const ch=S[i],n=ch.charCodeAt(0)-97;dem[n]++;if(i<10||i===S.length-1||i%step===step-1){const gap=i-prev-1;frames.push(make(4,'Đếm chữ '+ch,(gap>0?`Đã cập nhật ${gap} ký tự ở giữa (gộp hiển thị). `:'')+`Tăng ngăn ${ch} lên ${dem[n]}.`,i,'count'));prev=i;}}
 loai=0;frames.push(make(5,'Bắt đầu đếm loại chữ','Đặt biến loai = 0, sau đó duyệt 26 ngăn.',S.length-1,'count'));for(const v of dem)if(v>0)loai++;frames.push(make(8,'Đếm xong 26 ngăn','Duyệt đủ 26 ngăn (gộp hiển thị), mỗi ngăn có giá trị dương góp 1 vào số loại.',S.length-1,'count'));
 prev=-1;
 for(let i=0;i<S.length;i++){const ch=S[i],n=dem[ch.charCodeAt(0)-97],found=n===1;if(found)kq=ch;
 if(found||i<8||i===S.length-1||i%step===step-1){let gap=i-prev-1;frames.push(make(found?12:11,found?'Đã tìm thấy chữ đầu tiên':'Bỏ qua chữ lặp',(gap>0?`Đã kiểm ${gap} ký tự trước đó (gộp hiển thị). `:'')+(found?`Chữ ${ch} chỉ xuất hiện 1 lần; dừng ngay.`:`Chữ ${ch} xuất hiện ${n} lần nên bỏ qua.`),i,'search'));prev=i;}if(found)break;}
 const output=loai+'\n'+kq;frames.push(make(15,'Kết luận','In số loại và chữ duy nhất đầu tiên (nếu không có thì KHONG).',S.length-1,'done'));return {output,frames};},
 quiz:[{prompt:'Xâu danang gồm bao nhiêu loại chữ?',answer:'4',why:'d, a, n, g là 4 loại.'},{prompt:'Chữ a xuất hiện bao nhiêu lần?',answer:'2',why:'a ở vị trí 2 và 4.'},{prompt:'Chữ đầu tiên chỉ xuất hiện một lần?',answer:'d',why:'d có tần suất 1 và xuất hiện trước g.'}],
 mistake:{wrong:'Duyệt các chữ theo a, b, c… thay vì duyệt xâu gốc để tìm tần suất 1.',why:'Thứ tự bảng chữ cái không nhất thiết là thứ tự xuất hiện. Với zaab, cả z và b chỉ xuất hiện một lần; z đứng trước b.',input:'zaab',wrongOutput:'3\nb'},
 challenge:{input:'aazbbccy',output:'5\nz',why:'5 loại a,z,b,c,y. z và y duy nhất; z ở trước.'},
 tests:[fix('danang','4\nd','Ví dụ gốc.'),fix('aabbcc','3\nKHONG','Ví dụ gốc.'),fix('a','1\na','Một ký tự.'),fix('aaaa','1\nKHONG','Chỉ một loại lặp.'),fix('zaab','3\nz','Thứ tự gốc khác thứ tự chữ cái.'),fix('abac','3\nb','Bỏ qua ký tự đầu do lặp ở sau.'),fix('abcdefghijklmnopqrstuvwxyz','26\na','Đủ 26 loại.'),fix('z'.repeat(99999)+'a','2\na','Chữ duy nhất ở cuối xâu giới hạn.'),fix('a'.repeat(100000),'1\nKHONG','Không có chữ duy nhất, giới hạn lớn.'),fix('bbaaccd','4\nd','Chữ duy nhất ở cuối.') ]
};
const mpCode=`A,B = map(int,input().split())
steps = 0
while A != B:
    if A > B:
        q = (A-1)//B
        A -= q*B
    else:
        q = (B-1)//A
        B -= q*A
    steps += q
print(steps)`;
function candyScene(A,B,steps,q,which,phase,max){
 let s=bg('Cân bằng hai hộp kẹo',max<=12?'Mỗi chấm là một viên kẹo; hộp lớn bị giảm.':'Độ cao theo tỉ lệ ban đầu; số ghi là số viên thật.');
 function box(x,v,name,highlight,color){const w=177,h=130,bottom=218;
  let k=rect(x-8,76,w+16,160,'#fff',highlight?'#b98322':'#b2cdd9',13)+txt(x+w/2,97,name,15,'#3c6782','middle');
  if(max<=12){for(let i=0;i<v;i++){const cx=x+26+i%4*40,cy=198-Math.floor(i/4)*29;k+=`<circle cx="${cx}" cy="${cy}" r="12" fill="${color}" stroke="#6b8d9d"/>`;}}
  else{const z=v/max*104;k+=rect(x+12,bottom-104,w-24,104,'#e5eef2','none',6)+rect(x+12,bottom-z,w-24,z,color,'none',4);}
  k+=txt(x+w/2,251,v,v>=100000000?16:24,'#20536e','middle',800);return k;
 }
 s+=box(35,A,'HỘP A',which==='A','#91c5eb')+box(428,B,'HỘP B',which==='B','#edbd70');
 s+=rect(250,84,140,65,'#dbeee7','none',12)+txt(320,104,'TỔNG LƯỢT TRỪ',10,'#486b66','middle')+txt(320,130,steps,steps>=100000000?13:23,'#136653','middle',800);
 s+=rect(250,159,140,65,'#fff0d1','none',12)+txt(320,177,phase==='plan'?'SẼ GỘP':phase==='done'?'CÂN BẰNG':'VỪA GỘP',10,'#7b661e','middle')+txt(320,201,phase==='done'?'A = B':q===null?'…':q,q>=100000000?13:21,'#80571a','middle',800);
 if(phase==='plan'){const x=which==='A'?130:510; s+=`<path class="cross-highlight" data-draw="true" pathLength="1" d="M ${x} 262 Q ${x} 280 320 280" fill="none" stroke="#b88225" stroke-width="3" stroke-linecap="round"/>`;}
 s+=txt(320,302,phase==='done'?'Dừng ngay khi bằng nhau':phase==='plan'?`Giảm hộp ${which}; không bao giờ giảm về 0.`:phase==='group'?'Đã lấy đúng số kẹo theo nhóm phép trừ.':'Chưa lấy bớt kẹo.',13,'#42687c','middle');
 return s;
}
const MP016={
 metric:{key:'steps',label:'Số lượt đã tính'},hook:'Lấy bớt kẹo từng lượt theo luật; với số rất lớn, gộp các lượt giống nhau để tính nhanh.',
 concept:[{title:'Chỉ hộp lớn bị giảm',text:'Mỗi lượt lấy khỏi hộp lớn đúng bằng số đang có ở hộp nhỏ.'},{title:'Dừng ở bằng nhau',text:'Không thực hiện thêm một lượt khi hai hộp đã bằng; không được giảm hộp về 0.'},{title:'Gộp phép trừ',text:'Khi một hộp còn lớn hơn hộp kia, có thể tính trước số lần liên tiếp giảm cùng lượng.'}],
 strategy:[{title:'So sánh',formula:'while A != B:',text:'Hai hộp bằng nhau là đã xong, kể cả ban đầu.'},{title:'Gộp các lượt',formula:'q = (hộp_lớn-1)//hộp_nhỏ',text:'Gộp nhiều lượt cùng giảm một lượng. Trừ 1 trước phép chia bảo đảm hộp còn dương: chia hết thì dừng tại bằng nhau, không phải 0.'},{title:'Cộng số lượt thật',formula:'hộp_lớn -= q*hộp_nhỏ; steps += q',text:'Một vòng lặp nhanh tương ứng chính xác q lượt thật của đề. Tiếp tục nếu hai hộp chưa bằng.'}],
 python:mpCode,parse(raw){const s=String(raw).trim();if(!/^\d+[^\S\r\n]+\d+$/.test(s))throw Error('Nhập đúng hai số nguyên trên một dòng.');const a=s.split(/\s+/).map(Number);if(a.some(v=>!Number.isSafeInteger(v)||v<1||v>100000000000000))throw Error('A và B phải từ 1 đến 10^14.');return a;},
 trace([A,B]){const max=Math.max(A,B);let steps=0,frames=[];
 const make=(line,title,detail,q,which,phase)=>frame(line,title,detail,{A,B,steps,q:q===null?'Chưa tính':q,...(which?{'Hộp giảm':which}:{})},candyScene(A,B,steps,q,which,phase,max));
 frames.push(make(2,'Đếm từ 0','Mọi viên kẹo ban đầu còn nguyên; chưa thực hiện lượt nào.',null,null,'start'));
 while(A!==B){const which=A>B?'A':'B',big=Math.max(A,B),small=Math.min(A,B),q=Math.floor((big-1)/small);
 frames.push(make(which==='A'?5:8,'Gộp các lượt cùng loại',`Hộp ${which} nhiều hơn. (${big}−1)//${small} = ${q}; mỗi lượt lấy ${small} viên. ${big%small===0?'Chia hết nên dừng ở bằng nhau, không lấy về 0.':'Sau nhóm lượt này, hộp lớn sẽ nhỏ hơn hộp kia.'}`,q,which,'plan'));
 if(which==='A')A-=q*B;else B-=q*A;steps+=q;
 frames.push(make(10,'Ghi số lượt thực',`Đã lấy ${q*small} viên qua ${q} lượt của đề. Hai hộp còn ${A}, ${B}. Tổng lượt thật: ${steps}.`,q,which,'group'));
 }
 frames.push(make(11,'Đã cân bằng',`A = B = ${A}; quá trình dừng. In ${steps} lượt.`,null,null,'done'));return {output:String(steps),frames};},
 quiz:[{prompt:'7 và 2: có thể gộp mấy lượt giảm hộp 7?',answer:'3',why:'(7−1)//2 = 3; 7 giảm về 1.'},{prompt:'Hộp lớn còn 1, hộp kia có 2: giảm hộp 2 thêm mấy lượt?',answer:'1',why:'(2−1)//1=1, dừng ở (1,1).'}, {prompt:'Tổng số lượt?',answer:'4',why:'3+1=4.'}],
 mistake:{wrong:'q = hộp_lớn // hộp_nhỏ (không trừ 1)',why:'Nếu hộp lớn chia hết cho hộp nhỏ thì sẽ giảm về 0, trong khi quy tắc dừng khi bằng nhau. 8 và 4 chỉ cần giảm 1 lượt, không phải 2.',input:'8 4',wrongOutput:'2'},
 challenge:{input:'21 6',output:'4',why:'Giảm 21 ba lượt 6 còn 3; giảm 6 một lượt 3 còn 3: tổng 4 lượt.'}, 
 tests:[fix('7 2','4','Ví dụ gốc.'),fix('10 4','3','Ví dụ gốc.'),fix('1 1','0','Bằng nhau ban đầu.'),fix('8 4','1','Chia hết, dừng bằng nhau.'),fix('4 8','1','Hộp B giảm.'),fix('1 100000000000000','99999999999999','Số lượt rất lớn, một nhóm.'),fix('100000000000000 100000000000000','0','Bằng nhau ở giới hạn.'),fix('100000000000000 50000000000000','1','Chia hết ở giới hạn.'),fix('12 8','2','Lấy 8 rồi lấy 4.'),fix('5 3','3','5→2, 3→1, 2→1.') ]
};
const lessons={XK002,XK011,MP016};if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
