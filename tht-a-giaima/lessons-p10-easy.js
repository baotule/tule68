/* Trang 10: XK012, TG012, LH024. SVG theo dữ liệu thật, mọi đoạn gộp
   ghi rõ; không dùng thư viện, không sửa nội dung đề gốc. */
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
const VOWELS="aeiou";
function range(x,min,max,label){if(!Number.isSafeInteger(x)||x<min||x>max)throw Error(label+" phải từ "+min+" đến "+max+".");return x;}
function int(s,min,max,label){if(!/^\d+$/.test(s))throw Error(label+" phải là số nguyên.");return range(Number(s),min,max,label);}
function stripTerm(raw){if(typeof raw!=="string")throw Error("Dữ liệu phải là văn bản.");return raw.endsWith("\r\n")?raw.slice(0,-2):raw.endsWith("\n")||raw.endsWith("\r")?raw.slice(0,-1):raw;}
function lines(raw,n){const a=stripTerm(raw).split(/\r\n?|\n/);if(a.length!==n)throw Error("Cần đúng "+n+" dòng dữ liệu.");return a.map(s=>s.trim());}
function tokens(s,n){const a=s.trim().split(/\s+/);if(a.length!==n)throw Error("Cần đúng "+n+" số trên dòng.");return a;}
function vowelScene(s,{nguyen_am=null,dem=null,i=-1,c=null,done=-1,judged=null,output=null,skipped=0}={}){
 let q=shell("ĐẾM NGUYÊN ÂM · NĂM CHỮ CÁI","Chỉ a, e, i, o, u được tính; y không nằm trong tập của đề",P.blue);
 q+=chip(24,70,180,"ĐỘ DÀI DẢI CHỮ",s.length,P.blue)+chip(215,70,180,"KÝ TỰ ĐANG XÉT",c===null?"—":c,P.purple)+chip(406,70,210,"SỐ NGUYÊN ÂM",dem===null?"—":dem,P.teal);
 q+=r(24,129,592,137,"#fff","#c7dce5",14)+t(36,147,"TẬP NGUYÊN ÂM",12,P.muted);
 (nguyen_am===null?"?????":nguyen_am).split("").forEach((ch,j)=>q+=r(158+j*58,136,50,26,"#dff0e3","#bedaca",6)+t(183+j*58,155,ch,17,P.teal,"middle"));
 let ix;
 if(s.length<=13)ix=Array.from(s,(_,j)=>j);
 else{
  const set=new Set([0,1,2,s.length-3,s.length-2,s.length-1]);
  if(i>=0)for(let j=Math.max(0,i-2);j<=Math.min(s.length-1,i+2);j++)set.add(j);
  ix=[...set].sort((a,b)=>a-b);
 }
 const d=Math.min(47,548/ix.length),start=320-(ix.length-1)*d/2;
 ix.forEach((j,k)=>{
  const x=start+k*d,active=j===i,known=j<=done||active&&judged!==null,on=known&&VOWELS.includes(s[j]);
  q+=r(x-d*.42,177,d*.84,42,on?"#d9efdf":known?"#e9eff4":"#f4f8fb",active?P.blue:on?"#92c8aa":"#c6d7e1",8)+t(x,204,s[j],20,on?P.teal:P.ink,"middle");
  q+=t(x,235,"#"+(j+1),s.length>999?9:10,P.muted,"middle");
  if(active)q+=mark(`M ${x-d*.4} 179 H ${x+d*.4} V 217 H ${x-d*.4} Z`,P.blue,2.3);
  if(k&&j-ix[k-1]>1)q+=t(x-d/2,229,"…",10,P.muted,"middle");
 });
 q+=t(320,258,s.length>13?"Hiển thị "+ix.length+"/"+s.length+" ký tự đại diện; vị trí ghi dưới ô.":"Ô xanh = nguyên âm đã xét, ô xám = ký tự khác.",11,P.muted,"middle");
 return q+footer(output!==null?"Kết quả: "+output+" nguyên âm.":skipped>0?"Đã xử lý đầy đủ "+skipped+" ký tự ở giữa (gộp cảnh).": "Đã hoàn tất "+Math.max(0,done+1)+"/"+s.length+" ký tự.",P.blue);
}
const XK012={
 metric:{key:"dem",label:"Số nguyên âm"},
 preserveRaw:true,
 hook:"Đọc từng chữ cái và chỉ đếm khi nó thuộc đúng tập a, e, i, o, u.",
 concept:[{title:"Nguồn chữ cái",text:"Đề chỉ cho phép chữ cái tiếng Anh thường a..z, không có khoảng trắng, chữ hoa hay ký tự khác."},{title:"Năm nguyên âm được đếm",text:"a, e, i, o, u. Chữ y không nằm trong danh sách nguyên âm mà đề cho."},{title:"Đếm số lần xuất hiện",text:"Mỗi lần gặp nguyên âm tăng bộ đếm 1, kể cả khi cùng một chữ lặp lại nhiều lần. Đếm lần xuất hiện, không phải số loại nguyên âm."}],
 strategy:[{title:"Chuẩn bị tập và bộ đếm",text:"Đọc xâu nguyên vẹn, đặt nguyen_am='aeiou' và dem=0.",formula:"s = input(); nguyen_am = 'aeiou'; dem = 0"},{title:"Xét từng chữ cái",text:"Duyệt từ vị trí 0 đến len(s)-1. Kiểm tra c có nằm trong xâu năm nguyên âm không.",formula:"c = s[i]; if c in nguyen_am:"},{title:"Cộng và in",text:"Ký tự thuộc tập thì tăng dem; nếu không thì giữ nguyên. In dem sau khi xét đủ xâu.",formula:"dem += 1; print(dem)"}],
 python:"s = input()\nnguyen_am = 'aeiou'\ndem = 0\nfor i in range(len(s)):\n    c = s[i]\n    if c in nguyen_am:\n        dem += 1\nprint(dem)",
 parse(raw){const s=stripTerm(raw);if(s.length<1||s.length>10000||/[^a-z]/.test(s))throw Error("Xâu cần từ 1 đến 10 000 chữ cái thường a..z.");return s;},
 trace(s){
  if(typeof s!=="string"||XK012.parse(s)!==s)throw Error("Xâu không hợp lệ.");
  const frames=[];let nguyen_am=null,dem=null,i=-1,c=null,done=-1,judged=null;
  const add=(line,title,detail,vars,extra={})=>frames.push(f(line,title,detail,vars,vowelScene(s,{nguyen_am,dem,i,c,done,judged,...extra})));
  add(1,"Đọc dải chữ","Dải có "+s.length+" ký tự.",{s});nguyen_am=VOWELS;add(2,"Chuẩn bị tập nguyên âm","Chỉ dùng năm chữ a, e, i, o, u.",{nguyen_am});dem=0;add(3,"Khởi tạo số đếm","Chưa xét ký tự nào, dem=0.",{dem});
  let last=-1;
  for(i=0;i<s.length;i++){
   c=s[i];judged=null;const show=s.length<=16||i<5||i>=s.length-3,skipped=show?i-last-1:0;
   if(show){add(5,"Đọc ký tự "+(i+1),(skipped>0?"Đã xét đầy đủ "+skipped+" ký tự giữa (gộp cảnh). ":"")+"Ký tự hiện tại là "+c+".",{i,c,dem},{skipped});last=i;}
   judged=VOWELS.includes(c);if(show)add(6,"Kiểm tra trong tập",c+(judged?" thuộc tập nguyên âm.":" không thuộc tập nguyên âm."),{i,c,nguyen_am,dem});
   if(judged){dem++;done=i;if(show)add(7,"Tăng bộ đếm","Thêm 1 nguyên âm, dem="+dem+".",{i,c,dem});}else done=i;
  }
  const out=String(dem);add(8,"In kết quả","In "+out+".",{dem,output:out},{i:-1,c:null,done:s.length-1,judged:null,output:out});return {output:out,frames};
 },
 quiz:[{prompt:"Ví dụ danang có bao nhiêu ký tự a?",answer:"2",why:"Chữ a xuất hiện ở vị trí 2 và 4."},{prompt:"Có tính chữ d trong nguyên âm không? Gõ YES hoặc NO.",answer:"NO",why:"d không nằm trong a, e, i, o, u."},{prompt:"Tổng số nguyên âm của danang?",answer:"2",why:"Chỉ hai chữ a là nguyên âm, cả hai lần xuất hiện đều được đếm."}],
 mistake:{wrong:"if c in nguyen_am:\n    dem = 1",why:"Gán bộ đếm thành 1 mỗi khi gặp nguyên âm thay vì tăng thêm 1, nên bỏ các lần xuất hiện tiếp theo. Dải danang có hai lần a, không phải một.",input:"danang",wrongOutput:"1"},
 challenge:{input:"computational",output:"6",why:"Các nguyên âm theo thứ tự o, u, a, i, o, a; tổng 6."},
 tests:[test("danang","2","Ví dụ 1."),test("hoabinh","3","Ví dụ 2."),test("a","1","Một nguyên âm."),test("y","0","y không thuộc tập đề."),test("aeiou","5","Đủ năm loại."),test("bcdfgh","0","Không có nguyên âm."),test("aeiou".repeat(10),"50","Biên subtest."),test("aaaa","4","Đếm tất cả lần lặp."),test("yyyy","0","Chỉ chữ y."),test("abcdefghijklmnopqrstuvwxyz","5","Toàn bảng chữ cái.")]
};
function filmScene(d,{phim=null,nghi=null,tong=null,bat_dau=null,ket_thuc=null,ngay=null,p=null,gio=null,phut=null,output=null}={}){
 const [h,m,k,L,R]=d,total=k*L+(k-1)*R,fmt=(hh,mm)=>String(hh).padStart(2,"0")+":"+String(mm).padStart(2,"0");
 let q=shell("GIỜ KẾT THÚC PHIM · K TẬP VÀ K−1 NGHỈ","Không có khoảng nghỉ sau tập cuối · đồng hồ 24 giờ",P.purple);
 q+=chip(24,70,180,"TỔNG PHÚT PHIM",phim===null?"—":phim,P.blue)+chip(215,70,180,"TỔNG PHÚT NGHỈ",nghi===null?"—":nghi,P.gold)+chip(406,70,210,"THỜI LƯỢNG CẢ BUỔI",tong===null?"—":tong,P.teal);
 q+=r(24,129,592,137,"#fff","#c7dce5",14);
 q+=t(37,145,"LỊCH CHIẾU",11,P.muted)+t(600,145,k+" tập × "+L+"p · "+(k-1)+" nghỉ × "+R+"p",11,P.muted,"end");
 const seg=[];
 if(k<=4){for(let i=1;i<=k;i++){seg.push({label:"T"+i,d:L,kind:"film"});if(i<k)seg.push({label:"N"+i,d:R,kind:"rest"});}}
 else{seg.push({label:"T1",d:L,kind:"film"},{label:"N1",d:R,kind:"rest"},{label:"GỘP "+(k-2)+" T + "+(k-2)+" N",d:(k-2)*(L+R),kind:"group"},{label:"T"+k,d:L,kind:"film"});}
 // Small schedules show a true proportional duration strip; huge schedules
 // instead show ordered abstract groups with their exact duration labels.
 const left=39,width=562,y=158;
 if(k<=4){
  let elapsed=0;seg.forEach(z=>{let x=left+width*elapsed/total,w=width*z.d/total;
   if(z.d>0){q+=`<rect x="${x}" y="${y}" width="${w}" height="27" fill="${z.kind==="film"?"#99bddf":"#f3cb79"}" stroke="#fff" data-duration="${z.d}" data-kind="${z.kind}"/>`;if(w>33)q+=t(x+w/2,y+18,z.label,11,P.ink,"middle");}
   else q+=l(x,y,x,y+27,P.gold,1.5);
   elapsed+=z.d;
  });
  q+=t(39,199,"Xanh: phim · vàng: nghỉ · dải theo tỷ lệ thời lượng",10,P.muted);
 }else{
  const widths=[116,99,210,137];let x=left;
  seg.forEach((z,j)=>{const w=widths[j];q+=`<rect x="${x}" y="${y}" width="${w-3}" height="27" rx="5" fill="${z.kind==="film"?"#99bddf":z.kind==="rest"?"#f3cb79":"#afc9bf"}" stroke="#fff" data-duration="${z.d}" data-kind="${z.kind}"/>`+t(x+(w-3)/2,y+11,z.label,10,P.ink,"middle")+t(x+(w-3)/2,y+23,z.d+"p",10,P.ink,"middle");x+=w;});
  q+=t(39,199,"Nhóm giữa gộp đúng thời lượng; dải này không theo tỷ lệ.",10,P.muted);
 }
 q+=r(37,207,174,49,"#e2eef9","#c1d9e6",9)+t(49,221,"BẮT ĐẦU",10,P.muted)+t(49,245,fmt(h,m),22,P.blue);
 q+=r(222,207,184,49,"#fff1d5","#e0cba4",9)+t(234,221,"QUA MỐC NỬA ĐÊM",10,P.muted)+t(234,244,ngay===null?"—":ngay+" lần",20,P.gold);
 q+=r(417,207,186,49,"#e1f0e7","#bfd9ca",9)+t(429,221,"KẾT THÚC",10,P.muted)+t(429,245,gio===null||phut===null?"—":fmt(gio,phut),22,P.teal);
 if(p!==null)q+=t(592,246,p+"p",10,P.teal,"end");
 const note=output!==null?"In "+output+" theo đồng hồ 24 giờ, sau khi bỏ các ngày trọn.":ket_thuc!==null?"Số phút đến mốc kết thúc trước lấy dư: "+ket_thuc+".":"Mỗi nghỉ chỉ nằm giữa hai tập; tập cuối không có nghỉ sau.";
 return q+footer(note,P.purple);
}
const TG012={
 metric:{key:"tong",label:"Tổng phút buổi chiếu"},
 hook:"Đổi buổi chiếu thành tổng số phút rồi đưa mốc kết thúc trở về vòng 24 giờ.",
 concept:[{title:"K tập, chỉ K−1 khoảng nghỉ",text:"Nếu chiếu một tập thì không có nghỉ; nếu hai tập có đúng một lần nghỉ giữa hai tập. Không nghỉ sau tập cuối."},{title:"Đổi sang phút",text:"Đổi H giờ M phút thành H×60+M phút. Cộng tổng phút phim và nghỉ để được mốc kết thúc."},{title:"Đồng hồ 24 giờ",text:"Mỗi ngày có 1440 phút. Chia lấy dư 1440 để bỏ các ngày đầy đủ, rồi đổi số phút dư trở lại giờ và phút."}],
 strategy:[{title:"Tính thời lượng",text:"K tập phim, K−1 lần nghỉ. Cộng số phút của hai phần.",formula:"phim = k * l; nghi = (k - 1) * r; tong = phim + nghi"},{title:"Tìm mốc kết thúc",text:"Đổi thời điểm bắt đầu sang phút, cộng tổng thời lượng. Có thể qua nhiều mốc nửa đêm.",formula:"ket_thuc = h * 60 + m + tong"},{title:"Quay về 24 giờ",text:"Lấy phần dư 1440 rồi chia 60 để tìm giờ và phút. In giờ trước, phút sau.",formula:"p = ket_thuc % 1440; gio = p // 60; phut = p % 60"}],
 python:"h, m, k, l, r = map(int, input().split())\nphim = k * l\nnghi = (k - 1) * r\ntong = phim + nghi\nbat_dau = h * 60 + m\nket_thuc = bat_dau + tong\nngay = ket_thuc // 1440\np = ket_thuc % 1440\ngio = p // 60\nphut = p % 60\nprint(gio, phut)",
 parse(raw){const a=tokens(lines(raw,1)[0],5),min=[0,0,1,1,0],max=[23,59,1000,300,60],lab=["H","M","K","L","R"];return a.map((v,i)=>int(v,min[i],max[i],lab[i]));},
 trace(d){
  if(!Array.isArray(d)||d.length!==5)throw Error("Cần H, M, K, L, R.");const min=[0,0,1,1,0],max=[23,59,1000,300,60],lab=["H","M","K","L","R"];d.forEach((v,i)=>range(v,min[i],max[i],lab[i]));
  const [h,m,k,L,R]=d,phim=k*L,nghi=(k-1)*R,tong=phim+nghi,bat_dau=h*60+m,ket_thuc=bat_dau+tong,ngay=Math.floor(ket_thuc/1440),p=ket_thuc%1440,gio=Math.floor(p/60),phut=p%60,out=gio+" "+phut;
  const frames=[
   f(1,"Đọc lịch chiếu",`Bắt đầu ${h} giờ ${m} phút, ${k} tập dài ${L} phút, nghỉ giữa tập ${R} phút.`,{h,m,k,l:L,r:R},filmScene(d)),
   f(2,"Tính tổng phút phim",`${k} × ${L} = ${phim} phút.`,{phim},filmScene(d,{phim})),
   f(3,"Tính tổng phút nghỉ",`(${k}−1) × ${R} = ${nghi}. Không nghỉ sau tập cuối.`,{phim,nghi},filmScene(d,{phim,nghi})),
   f(4,"Cộng thời lượng",`${phim}+${nghi}=${tong} phút.`,{phim,nghi,tong},filmScene(d,{phim,nghi,tong})),
   f(5,"Đổi mốc bắt đầu",`${h}×60+${m}=${bat_dau} phút tính từ đầu ngày.`,{tong,bat_dau},filmScene(d,{phim,nghi,tong,bat_dau})),
   f(6,"Cộng vào thời điểm kết thúc",`${bat_dau}+${tong}=${ket_thuc} phút tính từ 00:00 ngày bắt đầu.`,{bat_dau,tong,ket_thuc},filmScene(d,{phim,nghi,tong,bat_dau,ket_thuc})),
   f(7,"Đếm mốc nửa đêm",`${ket_thuc}//1440=${ngay} ngày đầy đủ đã trôi qua tính từ 00:00 ban đầu.`,{ket_thuc,ngay},filmScene(d,{phim,nghi,tong,bat_dau,ket_thuc,ngay})),
   f(8,"Đổi về đồng hồ 24 giờ",`${ket_thuc}%1440=${p} phút trong ngày kết thúc.`,{ket_thuc,ngay,p},filmScene(d,{phim,nghi,tong,bat_dau,ket_thuc,ngay,p})),
   f(9,"Tính giờ",`${p}//60=${gio} giờ.`,{ngay,p,gio},filmScene(d,{phim,nghi,tong,bat_dau,ket_thuc,ngay,p,gio})),
   f(10,"Tính phút",`${p}%60=${phut} phút.`,{ngay,p,gio,phut},filmScene(d,{phim,nghi,tong,bat_dau,ket_thuc,ngay,p,gio,phut})),
   f(11,"In kết quả","In "+out+".",{gio,phut,output:out},filmScene(d,{phim,nghi,tong,bat_dau,ket_thuc,ngay,p,gio,phut,output:out}))
  ];return {output:out,frames};
 },
 quiz:[{prompt:"Ví dụ 1 có 2 tập 45 phút. Tổng phút phim?",answer:"90",why:"2×45=90."},{prompt:"Hai tập chỉ nghỉ một lần 10 phút. Cả buổi dài bao nhiêu phút?",answer:"100",why:"90+10=100 phút."},{prompt:"19:30 cộng 100 phút kết thúc mấy giờ mấy phút? Gõ theo output.",answer:"21 10",why:"19:30 thêm 1 giờ 40 phút đến 21:10."}],
 mistake:{wrong:"tong = k * l + k * r",why:"Tính thêm một khoảng nghỉ sau tập cuối, trái đề bài. Ví dụ 1 sai thêm 10 phút, thành 21:20 thay vì 21:10.",input:"19 30 2 45 10",wrongOutput:"21 20"},
 challenge:{input:"18 20 3 40 10",output:"20 40",why:"3×40+2×10=140 phút; từ 18:20 thêm 2 giờ 20 phút đến 20:40."},
 tests:[test("19 30 2 45 10","21 10","Ví dụ 1."),test("22 40 3 35 5","0 35","Ví dụ 2."),test("10 0 1 45 60","10 45","Một tập, không nghỉ."),test("23 59 1 1 0","0 0","Đúng nửa đêm."),test("0 0 2 30 0","1 0","Không nghỉ."),test("0 0 5 288 0","0 0","Đúng một ngày."),test("0 0 4 300 60","23 0","Gần một ngày."),test("1 2 2 1 0","1 4","Thời lượng rất ngắn."),test("0 0 1000 300 60","23 0","Biên lớn, rất nhiều ngày."),test("23 59 1000 300 60","22 59","Biên lớn, bắt đầu cuối ngày.")]
};
function gardenScene(d,{dai=null,rong=null,ngoai=null,trong=null,loi_di=null,output=null}={}){
 const [a,b,w]=d,D=a+2*w,R=b+2*w,scale=Math.min(328/D,99/R);
 const actual=scale*w>=5&&scale*a>=35&&scale*b>=25&&scale*D>=80&&scale*R>=55;
 const W=actual?scale*D:320,H=actual?scale*R:99,x=210-W/2,y=206-H/2;
 const padX=actual?scale*w:34,padY=actual?scale*w:23,iw=W-2*padX,ih=H-2*padY;
 let q=shell("LỐI ĐI QUANH VƯỜN · BỐN PHÍA","Lối đi lát bên ngoài cả bốn cạnh; không tính phần vườn bên trong",P.teal);
 q+=chip(24,70,180,"DÀI BAO NGOÀI (m)",dai===null?"—":dai,P.blue)+chip(215,70,180,"RỘNG BAO NGOÀI (m)",rong===null?"—":rong,P.teal)+chip(406,70,210,"LỐI ĐI (m²)",loi_di===null?"—":loi_di,P.gold);
 q+=r(24,129,592,137,"#fff","#c7dce5",14)+t(37,144,actual?"Hình đúng tỷ lệ kích thước":"Hình minh họa không theo tỷ lệ",11,P.muted);
 q+=`<rect x="${x}" y="${y}" width="${W}" height="${H}" fill="#efcf91" stroke="#b18d4e" data-outer-a="${D}" data-outer-b="${R}" data-path-width="${w}"/>`;
 q+=`<rect x="${x+padX}" y="${y+padY}" width="${iw}" height="${ih}" fill="#9bc5a1" stroke="#6f9e79" data-inner-a="${a}" data-inner-b="${b}"/>`;
 // Arrow marks on all four sides depict the same width W. No invented cells.
 q+=mark(`M ${x+W/2} ${y+2} V ${y+padY-2} M ${x+W/2} ${y+H-padY+2} V ${y+H-2}`,"#fff",2);
 q+=mark(`M ${x+2} ${y+H/2} H ${x+padX-2} M ${x+W-padX+2} ${y+H/2} H ${x+W-2}`,"#fff",2);
 if(iw>=70&&ih>=40){q+=t(x+W/2,y+H/2-2,"VƯỜN",12,"#254f3e","middle")+t(x+W/2,y+H/2+14,a+" × "+b,iw<115?10:12,"#254f3e","middle");}
 if(loi_di!==null)q+=mark(`M ${x+2} ${y+2} H ${x+W-2} V ${y+H-2} H ${x+2} Z`,"#fff",2.5);
 q+=r(390,139,212,116,"#f5f9f8","#c8dce5",10);
 q+=t(403,155,"Vườn: "+a+" × "+b+" m",11,P.muted)+t(403,171,"Lối đi rộng đều "+w+" m",11,P.gold);
 q+=t(403,188,"S bao ngoài",11,P.muted)+t(590,190,ngoai===null?"—":ngoai,15,P.blue,"end");
 q+=t(403,212,"S vườn",11,P.muted)+t(590,214,trong===null?"—":trong,15,P.teal,"end");
 q+=t(403,236,"S lối đi",11,P.muted)+t(590,239,loi_di===null?"—":loi_di,18,P.gold,"end");
 const note=output!==null?"Lối đi vàng = diện tích bao ngoài trừ diện tích vườn xanh.": "Mỗi chiều tăng thêm 2W vì lối đi nằm ở hai phía đối diện.";
 return q+footer(note,P.teal);
}
const LH024={
 metric:{key:"loi_di",label:"Diện tích lối đi (m²)"},
 hook:"Tính khung chữ nhật ngoài cả vườn và lối đi, sau đó trừ phần vườn nằm giữa.",
 concept:[{title:"Bao quanh bốn phía",text:"Lối đi rộng W ở trái, phải, trên và dưới mảnh vườn. Chiều dài và chiều rộng bao ngoài đều tăng 2W, không phải W."},{title:"Hai hình chữ nhật",text:"Vườn bên trong có kích thước A×B. Cả vườn và lối đi tạo hình ngoài (A+2W)×(B+2W)."}, {title:"Diện tích hình khung",text:"Lấy diện tích toàn hình ngoài trừ diện tích vườn. Cách này tính cả bốn góc lối đi đúng một lần."}],
 strategy:[{title:"Tìm hai kích thước ngoài",text:"Cộng thêm W ở mỗi đầu của mỗi chiều.",formula:"dai = a + 2 * w; rong = b + 2 * w"},{title:"Tính hai diện tích",text:"Nhân chiều dài và rộng của hình ngoài; diện tích vườn bằng A×B.",formula:"ngoai = dai * rong; trong = a * b"},{title:"Trừ diện tích vườn",text:"Diện tích còn lại chính là phần lối đi, đơn vị mét vuông.",formula:"loi_di = ngoai - trong"}],
 python:"a, b, w = map(int, input().split())\ndai = a + 2 * w\nrong = b + 2 * w\nngoai = dai * rong\ntrong = a * b\nloi_di = ngoai - trong\nprint(loi_di)",
 parse(raw){return tokens(lines(raw,1)[0],3).map((v,i)=>int(v,1,10000,["A","B","W"][i]));},
 trace(d){
  if(!Array.isArray(d)||d.length!==3)throw Error("Cần A, B và W.");d.forEach((v,i)=>range(v,1,10000,["A","B","W"][i]));const [a,b,w]=d,dai=a+2*w,rong=b+2*w,ngoai=dai*rong,trong=a*b,loi_di=ngoai-trong,out=String(loi_di);
  const frames=[
   f(1,"Đọc kích thước vườn",`Vườn dài ${a} m, rộng ${b} m. Lối đi rộng ${w} m đều quanh cả bốn phía.`,{a,b,w},gardenScene(d)),
   f(2,"Tính chiều dài bao ngoài",`${a} + 2×${w} = ${dai} m.`,{a,b,w,dai},gardenScene(d,{dai})),
   f(3,"Tính chiều rộng bao ngoài",`${b} + 2×${w} = ${rong} m.`,{a,b,w,dai,rong},gardenScene(d,{dai,rong})),
   f(4,"Tính diện tích ngoài",`${dai}×${rong}=${ngoai} m².`,{dai,rong,ngoai},gardenScene(d,{dai,rong,ngoai})),
   f(5,"Tính diện tích vườn",`${a}×${b}=${trong} m².`,{a,b,ngoai,trong},gardenScene(d,{dai,rong,ngoai,trong})),
   f(6,"Trừ diện tích vườn",`${ngoai}−${trong}=${loi_di} m² lối đi.`,{ngoai,trong,loi_di},gardenScene(d,{dai,rong,ngoai,trong,loi_di})),
   f(7,"In diện tích lối đi","In "+out+".",{loi_di,output:out},gardenScene(d,{dai,rong,ngoai,trong,loi_di,output:out}))
  ];return {output:out,frames};
 },
 quiz:[{prompt:"Ví dụ 1 A=10, W=2: chiều dài bao ngoài là bao nhiêu mét?",answer:"14",why:"10+2×2=14 vì tăng thêm lối đi ở cả hai phía."},{prompt:"Chiều rộng bao ngoài trong ví dụ 1 là bao nhiêu mét?",answer:"10",why:"6+2×2=10."},{prompt:"Diện tích lối đi của ví dụ 1?",answer:"80",why:"Hình ngoài 14×10=140; vườn 10×6=60; hiệu 80 m²."}],
 mistake:{wrong:"loi_di = 2 * (a + b) * w",why:"Chỉ tính bốn dải theo các cạnh cũ, thiếu bốn ô vuông góc rộng W×W. Ví dụ 10 6 2: sai thành 64; đúng 80.",input:"10 6 2",wrongOutput:"64"},
 challenge:{input:"8 5 3",output:"114",why:"Hình ngoài 14×11=154, vườn 8×5=40; hiệu 114 m²."},
 tests:[test("10 6 2","80","Ví dụ 1."),test("5 4 1","22","Ví dụ 2."),test("1 1 1","8","Biên nhỏ."),test("1 10 1","26","Vườn rất hẹp."),test("10 1 1","26","Vườn rất thấp."),test("10000 10000 10000","800000000","Biên lớn nhất."),test("10000 10000 1","40004","Lối đi rất hẹp."),test("1 1 10000","400040000","Lối đi rất rộng."),test("10000 1 1","20006","Vườn dài, rất hẹp."),test("100 50 2","616","Kích thước trung bình.")]
};
const lessons={XK012,TG012,LH024};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
