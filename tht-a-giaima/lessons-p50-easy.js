/* Trang 50: CK081 XK031 TG054. */
(function(root){
"use strict";
const P={ink:"#173b54",muted:"#46697d",blue:"#2d66bb",teal:"#14796a",gold:"#a76725",red:"#a84151",purple:"#77529d"};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"})[c]);
const t=(x,y,v,size=16,c=P.ink,anchor="start",weight=700)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${c}" text-anchor="${anchor}" font-weight="${weight}">${esc(v)}</text>`;
const r=(x,y,w,h,fill,stroke="none",rx=10)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/>`;
const l=(x1,y1,x2,y2,c,width=2,dash="")=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${width}" stroke-linecap="round" ${dash?'stroke-dasharray="'+dash+'"':""}/>`;
const mark=(d,c,width=2.5)=>`<path d="${d}" class="cross-highlight" data-draw="true" pathLength="1" fill="none" stroke="${c}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
const f=(line,title,detail,vars,svg)=>({line,title,detail,vars:{...vars},svg});
const test=(input,output,why)=>({input,output,why});
const shell=(title,sub,c)=>r(1,1,638,318,"#edf6fa","#bdd5e5",24)+r(24,18,7,30,c,"none",4)+t(44,39,title,19,c)+t(44,57,sub,12,P.muted);
const chip=(x,y,w,title,value,c)=>r(x,y,w,47,"#fff","#c5dce8",11)+t(x+10,y+15,title,11,P.muted)+t(x+10,y+36,value,String(value).length>12?15:String(value).length>9?17:21,c);
const footer=(v,c=P.teal)=>r(24,277,592,28,"#fff","#c7dce6",9)+t(320,295,v,12,c,"middle");
function range(x,min,max,label){if(!Number.isSafeInteger(x)||x<min||x>max)throw Error(label+" phải từ "+min+" đến "+max+".");return x;}
function int(s,min,max,label){if(!/^\d+$/.test(s))throw Error(label+" phải là số nguyên.");return range(Number(s),min,max,label);}
function stripTerm(raw){if(typeof raw!=="string")throw Error("Dữ liệu phải là văn bản.");return raw.endsWith("\r\n")?raw.slice(0,-2):raw.endsWith("\n")||raw.endsWith("\r")?raw.slice(0,-1):raw;}
function lines(raw,n){const a=stripTerm(raw).split(/\r\n?|\n/);if(a.length!==n)throw Error("Cần đúng "+n+" dòng dữ liệu.");return a;}
function tokens(s,n){const a=s.trim().split(/\s+/);if(a.length!==n)throw Error("Cần đúng "+n+" số.");return a;}
function rows(raw){return stripTerm(raw).split(/\r\n?|\n/);}
const names=["DO","CAM","VANG","LUC","LAM","TIM"],clrs=["#f0a8af","#f3bd85","#f6e29d","#a6daba","#9dc8ed","#d0bcf0"];
function lights(n,pos=null,j=null,out=null){let q=shell("ĐÈN SÂN KHẤU · VÒNG 12 GIÂY","Sáu màu, mỗi màu giữ đúng 2 giây; vòng bắt đầu từ giây 1.",P.purple)+chip(24,70,180,"GIÂY N",n,P.blue)+chip(215,70,180,"VỊ TRÍ 0–11",pos===null?"—":pos,P.gold)+chip(406,70,210,"MÀU ĐÈN",out===null?"—":out,P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 names.forEach((v,i)=>{let x=39+i*94,active=j===i;q+=r(x,153,86,73,clrs[i],active?P.purple:"#c4d9e5",10)+t(x+43,176,v,12,P.ink,"middle")+t(x+43,200,(2*i+1)+"–"+(2*i+2)+" s",11,P.muted,"middle");for(let k=0;k<2;k++){let xx=x+10+32*k;q+=r(xx,232,28,17,pos===2*i+k?P.purple:"#e7eff6","none",4)+t(xx+14,244,2*i+k,9,pos===2*i+k?"#fff":P.muted,"middle");}if(active)q+=mark("M "+(x+7)+" 220 H "+(x+79),P.purple,3);});
 return q+footer(out===null?"Chỉ số 0–11; chia nguyên 2 để tìm màu.":"Giây "+(pos+1)+" trong vòng → "+out+".",P.purple);
}
const CK081={
 metric:{key:"pos",label:"Chỉ số giây trong chu kỳ"},strictOutput:true,hook:"Mỗi màu kéo dài hai giây. Trừ 1 trước chia dư 12, rồi chia nguyên 2.",
 concept:[{title:"Vòng 12 giây",text:"6 màu × 2 giây = 12 giây."},{title:"Đếm từ giây 1",text:"N−1 đổi mốc sang 0; lấy dư 12 để chỉ số từ 0 đến 11."},{title:"Hai giây mỗi màu",text:"Chia nguyên pos cho 2 trả chỉ số màu 0…5 theo đúng thứ tự."}],
 strategy:[{title:"Đọc N và bảng màu",formula:"mau = ['DO','CAM','VANG','LUC','LAM','TIM']",text:"Giữ đúng thứ tự."},{title:"Vị trí vòng",formula:"pos = (n - 1) % 12",text:"Giây 12 cho pos=11, không nhầm về đầu."},{title:"Chỉ số màu và in",formula:"i = pos // 2; print(mau[i])",text:"Hai chỉ số liên tiếp thuộc một màu."}],
 python:"n = int(input())\nmau = ['DO', 'CAM', 'VANG', 'LUC', 'LAM', 'TIM']\npos = (n - 1) % 12\ni = pos // 2\nprint(mau[i])",
 parse(raw){return int(tokens(lines(raw,1)[0],1)[0],1,1000000,"N");},
 trace(n){let pos=(n-1)%12,i=Math.floor(pos/2),output=names[i];return {output,frames:[f(2,"Đọc giây và bảng màu","Giây thứ "+n+".",{n},lights(n)),f(3,"Tìm vị trí vòng","Chỉ số pos="+pos+".",{n,pos},lights(n,pos)),f(4,"Tìm chỉ số màu","pos//2="+i+".",{n,pos,i},lights(n,pos,i)),f(5,"In màu đèn",output,{n,pos,i,output},lights(n,pos,i,output))]};},
 quiz:[{prompt:"Mỗi vòng dài mấy giây?",answer:"12",why:"6×2=12."},{prompt:"Ví dụ 1 N=5 có pos bằng bao nhiêu?",answer:"4",why:"(5−1)%12=4."},{prompt:"Chỉ số màu là bao nhiêu?",answer:"2",why:"4//2=2, màu VANG."}],
 mistake:{wrong:"Dùng n%12 thay cho (n−1)%12.",why:"Giây 12 thuộc TIM, chưa về DO.",input:"24",wrongOutput:"DO"},
 challenge:test("1000000","CAM","1000000%12=4, vị trí 3, màu CAM."),
 tests:[test("5","VANG","Ví dụ 1."),test("24","TIM","Ví dụ 2."),test("1","DO","Đầu vòng."),test("2","DO","Giây thứ 2."),test("3","CAM","Sang màu CAM."),test("6","VANG","Giây thứ 6."),test("7","LUC","Sang LUC."),test("9","LAM","Sang LAM."),test("12","TIM","Cuối vòng."),test("13","DO","Vòng mới."),test("1000000","CAM","Biên lớn.")]
};
function camel(s,tu=null,done=[],i=null){let n=s.length,q=shell("TÊN TỆP · VIẾT LIỀN CHỮ HOA ĐẦU TỪ","Bỏ gạch dưới; viết hoa đúng chữ cái đầu của từng từ, kể cả từ đầu.",P.teal)+chip(24,70,180,"ĐỘ DÀI GỐC",n,P.blue)+chip(215,70,180,"SỐ TỪ",tu===null?"—":tu.length,P.gold)+chip(406,70,210,"ĐÃ CHUYỂN",done.length,P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 const clip=w=>w.length<=7?w:w.slice(0,3)+"…"+w.slice(-3);
 if(tu===null){let sample=n<=32?s:s.slice(0,15)+"…"+s.slice(-15);q+=t(320,196,sample,14,P.ink,"middle");}else{let ids=tu.length<=5?Array.from({length:tu.length},(_,j)=>j):[...new Set([0,1,tu.length-1,...(i===null?[]:[i])])].sort((a,b)=>a-b),step=Math.min(102,530/ids.length),x0=320-(ids.length-1)*step/2;ids.forEach((j,k)=>{let x=x0+k*step,sel=j===i;q+=r(x-step*.43,151,step*.86,34,"#e3eef6",sel?P.blue:"#c4d9e5",6)+t(x,174,clip(tu[j]),clip(tu[j]).length>5?11:15,P.ink,"middle");if(j<done.length){q+=mark("M "+x+" 185 V 208",P.teal,2)+r(x-step*.43,211,step*.86,34,"#cdeadc",sel?P.teal:"#c4d9e5",6)+t(x,234,clip(done[j]),clip(done[j]).length>5?11:15,P.ink,"middle");}if(k&&j-ids[k-1]>1)q+=t(x-step/2,258,"…",10,P.muted,"middle");});}
 return q+footer(tu===null?"Giữ nguyên xâu gốc, không có khoảng trắng.":"Các từ dài được gộp bằng …; kết quả ghép liền giữ đủ chữ.",P.teal);
}
const XK031={
 metric:{key:"so_tu",label:"Số từ"},preserveRaw:true,strictOutput:true,hook:"Tách theo '_', viết hoa chữ đầu mỗi từ, rồi ghép liền không gạch dưới.",
 concept:[{title:"Snake_case đúng",text:"Các từ a…z, cách nhau đúng một dấu gạch dưới, không đầu/cuối hoặc hai dấu cạnh nhau."},{title:"Viết hoa chữ đầu",text:"Đề yêu cầu CamelCase viết hoa cả từ đầu tiên, giống PascalCase; giữ các chữ còn lại."},{title:"Ghép liền",text:"Dùng ''.join để không thêm gạch dưới hoặc dấu cách."}],
 strategy:[{title:"Tách các từ",formula:"tu = s.split('_')",text:"Một hoặc nhiều từ không rỗng."},{title:"Viết hoa từng từ",formula:"kq.append(w[0].upper() + w[1:])",text:"Chỉ đổi ký tự đầu tiên."},{title:"Nối và in",formula:"print(''.join(kq))",text:"Kết quả đúng hoa/thường."}],
 python:"s = input()\ntu = s.split('_')\nso_tu = len(tu)\nkq = []\nfor w in tu:\n    kq.append(w[0].upper() + w[1:])\nket_qua = ''.join(kq)\nprint(ket_qua)",
 parse(raw){let s=lines(raw,1)[0];if(s.length<1||s.length>1000||/[^a-z_]/.test(s)||s.startsWith("_")||s.endsWith("_")||s.includes("__"))throw Error("S cần 1–1000 ký tự a–z, các từ nối đúng một dấu _, không có _ đầu/cuối.");return s;},
 trace(s){let tu=s.split("_"),so_tu=tu.length,kq=[],prev=0,F=[f(1,"Đọc xâu","Tên tệp dạng snake_case.",{s},camel(s)),f(4,"Tách từ","Có "+so_tu+" từ.",{s,tu,so_tu},camel(s,tu))];for(let i=0;i<tu.length;i++){let w=tu[i];kq.push(w[0].toUpperCase()+w.slice(1));if(tu.length<=12||i<4||i>=tu.length-3){let skip=i-prev;F.push(f(6,"Đổi từ "+(i+1),(skip?"Gộp "+skip+" từ giữa. ":"")+"Viết hoa chữ đầu từ.",{so_tu,w},camel(s,tu,kq,i)));prev=i+1;}}let ket_qua=kq.join("");F.push(f(7,"Ghép liền","Có "+ket_qua.length+" ký tự.",{so_tu,ket_qua},camel(s,tu,kq,tu.length-1)),f(8,"In kết quả","Không còn dấu gạch dưới.",{so_tu,ket_qua,output:ket_qua},camel(s,tu,kq,tu.length-1)));return {output:ket_qua,frames:F};},
 quiz:[{prompt:"Ví dụ 1 có bao nhiêu từ?",answer:"3",why:"tin,hoc,tre."},{prompt:"Có bao nhiêu chữ đầu được viết hoa?",answer:"3",why:"Mỗi từ một chữ."},{prompt:"Kết quả có bao nhiêu dấu gạch dưới?",answer:"0",why:"Ghép liền bằng chuỗi rỗng."}],
 mistake:{wrong:"Không viết hoa chữ đầu từ đầu tiên.",why:"Đề yêu cầu mọi từ đều viết hoa chữ đầu.",input:"tin_hoc_tre",wrongOutput:"tinHocTre"},
 challenge:test("a_bc_def","ABcDef","Mỗi từ đổi đúng một chữ đầu."),
 tests:[test("tin_hoc_tre","TinHocTre","Ví dụ 1."),test("thanh_pho_da_nang","ThanhPhoDaNang","Ví dụ 2."),test("a","A","Một ký tự."),test("abc","Abc","Một từ."),test("a_b_c","ABC","Ba từ một chữ."),test("abc_def","AbcDef","Hai từ."),test("a_bc_def","ABcDef","Từ đầu một chữ."),test("z_z","ZZ","Từ lặp."),test("aaaa","Aaaa","Chỉ hoa đầu."),test("mot_hai_ba","MotHaiBa","Ba từ.")]
};
function office(h,m,phut=null,ok=null){const fmt=x=>String(x).padStart(2,"0");let q=shell("GIỜ HÀNH CHÍNH · HAI KHUNG GIỜ","Theo khung giờ giả lập của đề, không phải giờ mở cửa thực tế.",P.blue)+chip(24,70,180,"MỐC H:M",fmt(h)+":"+fmt(m),P.blue)+chip(215,70,180,"PHÚT TRONG NGÀY",phut===null?"—":phut,P.gold)+chip(406,70,210,"KẾT QUẢ",ok===null?"—":ok?"YES":"NO",P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 let px=v=>45+550*v/1440;q+=r(45,175,550,22,"#e2ebf4","none",5)+r(px(450),175,px(690)-px(450),22,"#a7d9c4",P.teal,4)+r(px(810),175,px(1020)-px(810),22,"#a7d9c4",P.teal,4)+t(px(450),214,"07:30",10,P.muted,"middle")+t(px(690),230,"11:30",10,P.muted,"middle")+t(px(810),214,"13:30",10,P.muted,"middle")+t(px(1020),230,"17:00",10,P.muted,"middle")+t(45,167,"00:00",10,P.muted)+t(595,167,"24:00",10,P.muted,"end");if(phut!==null)q+=mark("M "+px(phut)+" 150 V 199",ok===false?P.red:P.blue,3)+t(Math.max(86,Math.min(554,px(phut))),145,fmt(h)+":"+fmt(m),12,P.ink,"middle");
 return q+footer(ok===null?"Hai đoạn xanh bao gồm tất cả bốn biên.":ok?"YES · thuộc ít nhất một trong hai khung.":"NO · không thuộc hai khung.",P.blue);
}
const TG054={
 metric:{key:"phut",label:"Phút trong ngày"},strictOutput:true,hook:"Đổi giờ sang phút, kiểm một trong hai khoảng; biên bắt đầu và kết thúc đều được tính.",
 concept:[{title:"Buổi sáng",text:"07:30 đến 11:30, tương ứng 450…690 phút."},{title:"Buổi chiều",text:"13:30 đến 17:00, tương ứng 810…1020 phút."},{title:"Hai khoảng rời",text:"Giờ nghỉ trưa không thuộc khoảng nào. Dùng or giữa hai khoảng, <= cho bốn biên."}],
 strategy:[{title:"Đọc H,M",formula:"h,m = map(int, input().split())",text:"Mốc giờ 24 giờ hợp lệ."},{title:"Đổi phút",formula:"phut = h * 60 + m",text:"Tổng phút từ 00:00."},{title:"Kiểm và in",formula:"if 450 <= phut <= 690 or 810 <= phut <= 1020",text:"YES nếu thuộc một khoảng, ngược lại NO."}],
 python:"h, m = map(int, input().split())\nphut = h * 60 + m\nif 450 <= phut <= 690 or 810 <= phut <= 1020:\n    ket_qua = 'YES'\nelse:\n    ket_qua = 'NO'\nprint(ket_qua)",
 parse(raw){let z=tokens(lines(raw,1)[0],2);return [int(z[0],0,23,"H"),int(z[1],0,59,"M")];},
 trace(d){let [h,m]=d,phut=h*60+m,ok=(450<=phut&&phut<=690)||(810<=phut&&phut<=1020),ket_qua=ok?"YES":"NO";return {output:ket_qua,frames:[f(1,"Đọc giờ",h+":"+m+".",{h,m},office(h,m)),f(2,"Đổi phút","Được "+phut+" phút.",{h,m,phut},office(h,m,phut)),f(ok?4:6,"Kiểm hai khung",ket_qua,{h,m,phut,ket_qua},office(h,m,phut,ok)),f(7,"In đáp án",ket_qua,{h,m,phut,ket_qua,output:ket_qua},office(h,m,phut,ok))]};},
 quiz:[{prompt:"Ví dụ 1, 9:15 bằng bao nhiêu phút?",answer:"555",why:"9×60+15."},{prompt:"Mốc mở buổi sáng bằng bao nhiêu phút?",answer:"450",why:"7×60+30."},{prompt:"Ví dụ 1 có trong khung giờ?",answer:"YES",why:"450≤555≤690."}],
 mistake:{wrong:"Dùng một khoảng từ 07:30 tới 17:00.",why:"Giờ nghỉ trưa không được tính.",input:"12 30",wrongOutput:"YES"},
 challenge:test("13 30","YES","Đúng biên bắt đầu chiều."),
 tests:[test("9 15","YES","Ví dụ 1."),test("12 30","NO","Ví dụ 2."),test("7 29","NO","Trước mở."),test("7 30","YES","Biên mở."),test("11 30","YES","Biên đóng sáng."),test("11 31","NO","Nghỉ trưa."),test("13 29","NO","Trước chiều."),test("13 30","YES","Biên chiều."),test("17 0","YES","Đúng đóng chiều."),test("17 1","NO","Sau đóng."),test("23 59","NO","Cuối ngày.")]
};
const lessons={CK081,XK031,TG054};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
