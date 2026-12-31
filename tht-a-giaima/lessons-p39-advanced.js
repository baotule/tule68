/* GIẢI MÃ Bảng A · Trang 39 · XK029 / TG003. Motion UI 4+, SVG trạng thái thật. */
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
function letterScene(v,runs,phase){
 let a=shell('MẬT THƯ · TÁCH CỤM CHỮ SỐ','Một cụm là mọi chữ số liền nhau; bỏ 0 đầu khi tính giá trị.',C.violet);
 a+=chip(24,65,190,'SỐ CỤM TRONG XÂU',runs.length,C.blue)+r(225,65,190,51,C.paper,C.line,10)+t(235,82,'LỚN NHẤT ĐÃ ĐỌC',10.5,C.sub)+r(426,65,190,51,C.paper,C.line,10)+t(436,82,'SỐ CỤM CHẴN',10.5,C.sub);
 if(v.lon_nhat!==undefined)a+=t(235,104,v.lon_nhat,String(v.lon_nhat).length>10?14:20,C.teal);
 if(v.dem_chan!==undefined)a+=t(436,104,v.dem_chan,20,C.gold);
 a+=r(24,123,592,101,C.paper,C.line,12)+t(39,140,'CÁC CỤM SỐ · XẾP THEO THỨ TỰ GỐC',11,C.sub);
 const idx=v.run_idx??0,start=Math.max(0,Math.min(runs.length-5,idx-2)),end=Math.min(runs.length,start+5);
 for(let j=start;j<end;j++){const z=runs[j],x=39+(j-start)*115,y=149,done=j<(v.da_chot??0),active=j===idx&&phase>0,col=active?C.teal:done?C.blue:C.sub,raw=z.raw.length>10?z.raw.slice(0,5)+'…'+z.raw.slice(-3):z.raw;
 a+=r(x,y,108,54,active?C.mint:done?C.sky:'#f2f4f6',active?C.teal:C.line,6)+t(x+54,y+14,'#'+(j+1),9,col,'middle')+t(x+54,y+34,raw,raw.length>8?10:16,C.ink,'middle')+t(x+54,y+48,done?'Đã chốt':active?'Đang đọc':'Chờ',10,col,'middle');}
 a+=t(39,217,runs.length>5?'Gộp các cụm ngoài cửa sổ; vẫn duyệt toàn bộ xâu.':'Chữ cái ngăn hai cụm chữ số.',10,C.sub);
 a+=r(24,231,592,44,C.paper,C.line,9);
 if(v.raw_run!==undefined){a+=t(39,246,'CỤM GỐC: '+v.raw_run,11,C.sub)+t(39,265,'Giá trị: '+v.run_value,13,C.violet);if(phase>=2)a+=t(603,265,v.run_value%2===0?'CHẴN':'LẺ',15,v.run_value%2===0?C.teal:C.gold,'end');}
 else a+=t(39,260,'Chưa đọc cụm số nào.',14,C.sub);
 return a+strip(v.output!==undefined?'Đã chốt đủ '+runs.length+' cụm; in max và số cụm chẵn.':phase>=2?`Đã chốt ${v.da_chot}/${runs.length} cụm. ${v.run_value===0?'Giá trị 0 là số chẵn.':'Đếm từng lần xuất hiện.'}`:'Không ghép các cụm ở hai bên chữ cái.',C.violet);
}
const XK029={
 metric:{key:'dem_chan',label:'Số tự nhiên chẵn đã gặp'},hook:'Tách các cụm chữ số liên tiếp, tích lũy giá trị số, chốt mỗi cụm một lần để cập nhật max và số chẵn.',
 concept:[{title:'Cụm chữ số liên tiếp',text:'Một chữ cái kết thúc cụm. Hai cụm giống nhau ở vị trí khác nhau vẫn là hai lần xuất hiện.'},{title:'Giá trị số và 0 đầu',text:'num=num×10+d khi đọc chữ số d; 007 thành 7 và 00 thành 0. Số 0 là chẵn.'},{title:'Chốt cả cụm cuối',text:'Thêm chữ a làm dấu kết thúc giả vào cuối xâu khi xử lý, để vòng lặp luôn chốt cụm cuối. Không sinh thêm số hay thay dữ liệu đầu vào.'}],
 strategy:[{title:'Đọc và ghép số',formula:'num = num*10+int(ch)',text:'Dùng dang_doc để phân biệt đang đọc cụm số với đang đọc chữ.'},{title:'Gặp chữ cái sau số',formula:'if num > lon_nhat: ...; if num%2==0: ...',text:'Chốt đúng một cụm, cập nhật cả hai bộ kết quả rồi reset.'},{title:'In hai dòng',formula:'print(lon_nhat); print(dem_chan)',text:'Dấu a cuối bảo đảm không bỏ sót cụm cuối; in max trước, số chẵn sau.'}],
 python:`S = input() + 'a'
lon_nhat = 0
dem_chan = 0
num = 0
dang_doc = False
for ch in S:
    if '0' <= ch <= '9':
        num = num*10+int(ch)
        dang_doc = True
    elif dang_doc:
        if num > lon_nhat:
            lon_nhat = num
        if num % 2 == 0:
            dem_chan += 1
        num = 0
        dang_doc = False
print(lon_nhat)
print(dem_chan)`,
 parse(raw){const S=norm(raw);if(S.includes('\n')||!/^[a-z0-9]{1,100000}$/.test(S)||!/[0-9]/.test(S)||/[0-9]{16}/.test(S))throw Error('Cần xâu 1–100.000 ký tự a–z/0–9, có số, mỗi cụm tối đa 15 chữ số.');return S;},
 trace(S){const runs=[...S.matchAll(/[0-9]+/g)].map(m=>({raw:m[0],at:m.index})),v={do_dai:S.length},frames=[],add=(line,title,detail,p)=>frames.push(frame(line,title,detail,v,letterScene(v,runs,p)));add(1,'Đọc mật thư','Xâu dài '+S.length+' ký tự; thêm một dấu a để chốt cuối.',0);
 let num=0,dang=false,max=0,even=0,count=0,rawRun='',groupStart=0;Object.assign(v,{lon_nhat:0,dem_chan:0,num:0,dang_doc:false,da_chot:0});add(5,'Khởi tạo','Hai kết quả ban đầu bằng 0; chưa đọc số.',0);
 const stride=runs.length<=9?1:Math.ceil(runs.length/12);
 for(const ch of S+'a'){if(ch>='0'&&ch<='9'){num=num*10+Number(ch);dang=true;rawRun+=ch;}else if(dang){Object.assign(v,{run_idx:count,raw_run:rawRun,num,dang_doc:true,run_value:num});if(stride===1)add(9,'Ghép cụm '+(count+1),`Cụm “${rawRun}” có giá trị ${num}.`,1);if(num>max)max=num;if(num%2===0)even++;count++;Object.assign(v,{lon_nhat:max,dem_chan:even,da_chot:count,num:0,dang_doc:false});num=0;dang=false;rawRun='';
 if(stride===1||count-groupStart>=stride||count===runs.length){add(16,stride===1?'Chốt cụm '+count:`Gộp cụm ${groupStart+1}–${count}`,`Đã chốt thật ${count-groupStart} cụm; lớn nhất ${max}, tổng số chẵn ${even}.`,2);groupStart=count;}
 }}
 add(17,'In số lớn nhất',String(max),2);v.output=max+'\n'+even;add(18,'In số lượng chẵn',String(even),2);return {output:v.output,frames};},
 quiz:[{prompt:'Chữ cái nằm giữa hai cụm số có được bỏ để nối thành một số không?',answer:'Không',why:'Chữ cái phân cách hai cụm độc lập.'},{prompt:'Số 000 có giá trị và tính chẵn lẻ thế nào?',answer:'0, chẵn',why:'Các số 0 đầu không đổi giá trị; 0 chia hết cho 2.'},{prompt:'Tại sao thêm dấu a cuối xâu trong chương trình?',answer:'Để chốt cụm số cuối',why:'Dấu kết thúc giả không tạo số mới.'}],
 mistake:{wrong:'Ghép tất cả chữ số trong xâu thành một số.',why:'Mất ranh giới các cụm, không thể đếm từng số chẵn.',input:'dn12a45b8c0',wrongOutput:'124580\n1'},
 challenge:test('a999999999999999b000000000000000c999999999999998','999999999999999\n2','Ba cụm 15 chữ, giữ giá trị lớn chính xác.'),
 tests:[test('dn12a45b8c0','45\n3','Ví dụ gốc.'),test('lop5a100va37va204','204\n2','Ví dụ gốc.'),test('0','0\n1','Một số 0.'),test('a007b002c00','7\n2','Nhiều số 0 đầu.'),test('a12','12\n1','Cụm cuối xâu.'),test('9a9b9','9\n0','Ba cụm lẻ trùng giá trị.'),test('12abc34d56e','56\n3','Cụm chẵn.'),test('999999999999999','999999999999999\n0','Cụm tối đa 15 chữ.'),test('a999999999999999b000000000000000c999999999999998','999999999999999\n2','Giá trị cực lớn.'),test('aa12x000b3c08z','12\n3','Nhiều cụm, có số 0.') ]
};
function timeScene(v,line){
 let a=shell('TÀU ROBOT · ĐỔI ĐƠN VỊ THỜI GIAN','Tách đơn vị lớn trước, truyền phần dư sang đơn vị nhỏ hơn.',C.blue);
 a+=chip(24,65,190,'TỔNG GIÂY T',v.T,C.blue)+r(225,65,391,51,C.paper,C.line,10)+t(235,82,v.giay!==undefined?'GIÂY LẺ CUỐI':line>=5?'PHẦN DƯ SAU GIỜ':'PHẦN DƯ SAU NGÀY',10.5,C.sub);
 if(v.du!==undefined){const rem=v.giay??v.du;a+=t(235,104,rem+' giây',String(rem).length>9?16:20,C.gold);}
 a+=r(24,123,592,112,C.paper,C.line,12)+t(39,140,'4 ĐƠN VỊ BÁO CÁO',11,C.sub);
 const cards=[['ngay','NGÀY','86400 giây',C.blue],['gio','GIỜ','3600 giây',C.violet],['phut','PHÚT','60 giây',C.teal],['giay','GIÂY','Phần dư cuối',C.gold]];
 cards.forEach(([k,label,sub,col],i)=>{const x=39+i*143,y=149,ready=v[k]!==undefined;a+=r(x,y,136,74,ready?C.sky:'#f2f4f6',ready?col:C.line,7)+t(x+68,y+16,label,11,col,'middle')+t(x+68,y+43,ready?v[k]:'—',String(v[k]??'').length>8?17:23,ready?col:C.sub,'middle',800)+t(x+68,y+62,sub,10,C.sub,'middle');if(ready)a+=path(`M ${x+110} ${y+12} l 4 4 l 8 -9`,col,1.8);});
 a+=r(24,243,592,36,C.paper,C.line,9);
 if(v.ngay!==undefined){const done=v.ngay*86400+(v.gio??0)*3600+(v.phut??0)*60+(v.giay??0),w=558*done/v.T;a+=r(40,253,558,7,'#e0ebf3','none',4)+r(40,253,w,7,C.teal,'none',4)+t(40,273,'Đã quy đổi '+done+' / '+v.T+' giây',10,C.sub);}
 else a+=t(39,266,'Chờ tách số ngày.',13,C.sub);
 return a+strip(v.giay!==undefined?'Tổng lại: ngày×86400 + giờ×3600 + phút×60 + giây = T.':'Chỉ chuyển phần dư; không tính giờ/phút của những ngày đã tách.',C.blue);
}
const TG003={
 metric:{key:'ngay',label:'Số ngày trọn vẹn'},hook:'Chia nguyên lấy ngày; lấy số giây dư rồi tách giờ, phút, giây.',
 concept:[{title:'Ngày, giờ, phút',text:'Một ngày là 86400 giây; một giờ là 3600 giây; một phút là 60 giây.'},{title:'Chia nguyên và dư',text:'Chia nguyên cho đơn vị lớn cho số lượng nguyên; phần dư chuyển sang đơn vị nhỏ hơn. Không chia T ban đầu lại cho mỗi đơn vị.'},{title:'Kiểm bằng tổng ngược',text:'Giờ dư từ 0 đến 23, phút và giây dư từ 0 đến 59. Nhân các đơn vị rồi cộng phải đúng T.'}],
 strategy:[{title:'Tách ngày',formula:'ngay=T//86400; du=T%86400',text:'Tách toàn bộ ngày đủ.'},{title:'Tách giờ, phút',formula:'gio=du//3600; du%=3600; phut=du//60',text:'Dùng phần dư mới cho phép chia sau.'},{title:'Giây cuối, in',formula:'giay=du%60',text:'In bốn kết quả lần lượt trên bốn dòng.'}],
 python:`T = int(input())
ngay = T//86400
du = T%86400
gio = du//3600
du = du%3600
phut = du//60
giay = du%60
print(ngay)
print(gio)
print(phut)
print(giay)`,
 parse(raw){return read(raw,[[1,1e12]])[0];},
 trace(T){const v={T},frames=[],add=(line,title,detail)=>frames.push(frame(line,title,detail,v,timeScene(v,line)));add(1,'Đọc tổng giây',String(T));v.ngay=Math.floor(T/86400);add(2,'Tách ngày đầy',`${T}//86400 = ${v.ngay}.`);v.du=T%86400;add(3,'Giây dư sau ngày',`${T}%86400 = ${v.du}.`);v.gio=Math.floor(v.du/3600);add(4,'Tách giờ',`${v.du}//3600 = ${v.gio}.`);v.du=v.du%3600;add(5,'Giây dư sau giờ',String(v.du));v.phut=Math.floor(v.du/60);add(6,'Tách phút',`${v.du}//60 = ${v.phut}.`);v.giay=v.du%60;add(7,'Giây lẻ cuối',String(v.giay));add(8,'In ngày',String(v.ngay));add(9,'In giờ',String(v.gio));add(10,'In phút',String(v.phut));v.output=[v.ngay,v.gio,v.phut,v.giay].join('\n');add(11,'In giây',String(v.giay));return {output:v.output,frames};},
 quiz:[{prompt:'Một giờ có bao nhiêu giây?',answer:'3600',why:'60 phút ×60 giây.'},{prompt:'Giờ dư tối đa là bao nhiêu?',answer:'23',why:'24 giờ đã thành một ngày.'},{prompt:'Phút dư có thể bằng 60 không?',answer:'Không',why:'60 phút đã thành một giờ.'}],
 mistake:{wrong:'gio = T//3600',why:'Giờ này tính cả các ngày đã tách; giờ còn dư phải lấy từ du.',input:'90061',wrongOutput:'1\n25\n1\n1'},
 challenge:test('1000000000000','11574074\n1\n46\n40','T tối đa, chia theo từng phần dư.'),
 tests:[test('90061','1\n1\n1\n1','Ví dụ gốc.'),test('185000','2\n3\n23\n20','Ví dụ gốc.'),test('1','0\n0\n0\n1','Một giây.'),test('59','0\n0\n0\n59','Trước một phút.'),test('60','0\n0\n1\n0','Đúng một phút.'),test('3599','0\n0\n59\n59','Trước một giờ.'),test('3600','0\n1\n0\n0','Đúng một giờ.'),test('86399','0\n23\n59\n59','Trước một ngày.'),test('86400','1\n0\n0\n0','Đúng một ngày.'),test('1000000000000','11574074\n1\n46\n40','Giới hạn T.')]
};
const lessons={XK029,TG003};if(typeof module==='object')module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);})(globalThis);
