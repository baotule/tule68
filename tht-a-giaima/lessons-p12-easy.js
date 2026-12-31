/* Trang 12 kho 500: TG119, DL118, DT088. Các phép tính nguyên,
   mô phỏng trạng thái thật có gộp mốc; không dùng thư viện. */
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
function lines(raw,n){const a=stripTerm(raw).split(/\r\n?|\n/);if(a.length!==n)throw Error("Cần đúng "+n+" dòng dữ liệu.");return a.map(s=>s.trim());}
function tokens(s,n){const a=s.trim().split(/\s+/);if(a.length!==n)throw Error("Cần đúng "+n+" số trên dòng.");return a;}
const fmt=t0=>String(Math.floor(t0/3600)).padStart(2,"0")+":"+String(Math.floor(t0%3600/60)).padStart(2,"0")+":"+String(t0%60).padStart(2,"0");
function timeScene(n,{i=null,h=null,m=null,s=null,sec=null,mn=null,mx=null,delta=null,skip=0,output=null}={}){
 let q=shell("MỐC TRONG NGÀY · TÌM SỚM VÀ MUỘN","Mọi mốc đều quy về giây kể từ 00:00:00",P.teal);
 q+=chip(24,70,180,"GIÂY SỚM NHẤT",mn===null?"—":mn===86400?"86400 (mốc)":mn,P.blue)+chip(215,70,180,"GIÂY MUỘN NHẤT",mx===null?"—":mx===-1?"−1 (mốc)":mx,P.teal)+chip(406,70,210,"BIÊN ĐỘ (GIÂY)",delta===null?"—":delta,P.gold);
 q+=r(24,129,592,137,"#fff","#c7dce5",14);
 q+=t(37,148,i===null?"CHƯA ĐỌC MỐC":"MỐC "+i+"/"+n,11,P.muted)+t(603,148,h===null?"—":String(h).padStart(2,"0")+":"+String(m).padStart(2,"0")+":"+String(s).padStart(2,"0"),15,P.blue,"end");
 const left=46,right=592,axis=199,x=v=>left+(right-left)*v/86399;
 q+=l(left,axis,right,axis,"#bfd3df",3);
 for(const z of [0,21600,43200,64800,86399]){q+=l(x(z),axis-4,x(z),axis+4,"#96b5c5",1.5)+t(x(z),224,z===0?"00:00":z===86399?"23:59:59":String(z/3600).padStart(2,"0")+":00",10,P.muted,z===0?"start":z===86399?"end":"middle");}
 if(sec!==null)q+=l(x(sec),axis-2,x(sec),axis-21,P.purple,2.4)+t(Math.max(80,Math.min(560,x(sec))),axis-26,sec+"s",12,P.purple,"middle");
 if(mn!==null&&mn!==86400)q+=`<circle cx="${x(mn)}" cy="${axis}" r="5" fill="#fff" stroke="${P.blue}" stroke-width="2.5"/>`;
 if(mx!==null&&mx!==-1)q+=`<circle cx="${x(mx)}" cy="${axis}" r="3.1" fill="${P.teal}" stroke="#fff" stroke-width="1"/>`;
 if(delta!==null){
   if(mn===mx)q+=mark(`M ${x(mn)} 207 V 214`,P.gold,3.5);
   else q+=mark(`M ${x(mn)} 208 H ${x(mx)}`,P.gold,3.5);
 }
 q+=t(320,253,skip>0?"Đã gộp "+skip+" mốc giữa; mn/mx đã cập nhật đủ.":mn===86400||mx===-1?"86400 và −1 là mốc khởi tạo ngoài ngày.":delta!==null?"Biên độ = mốc muộn trừ mốc sớm.":"Tím: mốc vừa đổi · xanh lam: sớm · xanh lá: muộn.",11,P.muted,"middle");
 return q+footer(output!==null?"In mốc sớm, mốc muộn và hiệu giữa hai mốc.":"Trục biểu thị 0…86399 giây trong cùng một ngày.",P.teal);
}
const TG119={
 metric:{key:"delta",label:"Biên độ (giây)"},
 hook:"Quy mọi giờ-phút-giây về cùng một trục giây, giữ mốc nhỏ nhất và lớn nhất.",
 concept:[{title:"Quy cùng đơn vị",text:"Một giờ = 3600 giây, một phút = 60 giây. Mốc H:M:S tương ứng t=H×3600+M×60+S."},{title:"Mốc sớm và muộn",text:"Tất cả mốc nằm 0..86399. Khởi tạo mn=86400 và mx=−1 để mốc thực đầu tiên thay cả hai."},{title:"Biên độ thời gian",text:"Sau khi đọc đủ N mốc, hiệu mx−mn là khoảng cách thời gian từ sớm nhất đến muộn nhất, bất kể thứ tự nhập."}],
 strategy:[{title:"Đọc N và hai mốc",text:"Khởi tạo mốc nhỏ nhất ngoài khoảng ở trên và mốc lớn nhất ngoài khoảng ở dưới.",formula:"mn = 86400; mx = -1"},{title:"Đổi từng mốc",text:"Đọc một bộ h,m,s rồi đổi thành số giây. Cập nhật hai mốc riêng nếu cần.",formula:"t = h * 3600 + m * 60 + s"},{title:"Tính hiệu và in",text:"Tìm hiệu mốc lớn nhất và nhỏ nhất. In ba số theo thứ tự đề.",formula:"delta = mx - mn; print(mn, mx, delta)"}],
 python:"n = int(input())\nmn = 86400\nmx = -1\nfor i in range(1, n + 1):\n    h, m, s = map(int, input().split())\n    t = h * 3600 + m * 60 + s\n    if t < mn:\n        mn = t\n    if t > mx:\n        mx = t\ndelta = mx - mn\nprint(mn, mx, delta)",
 parse(raw){const a=stripTerm(raw).split(/\r\n?|\n/),n=int(a[0].trim(),2,10000,"N");if(a.length!==n+1)throw Error("Cần đúng "+(n+1)+" dòng.");return a.slice(1).map((s,i)=>tokens(s,3).map((v,j)=>int(v,0,j===0?23:59,["H","M","S"][j]+" mốc "+(i+1))));},
 trace(a){
  if(!Array.isArray(a))throw Error("Cần danh sách mốc.");const n=range(a.length,2,10000,"N");a.forEach((row,i)=>{if(!Array.isArray(row)||row.length!==3)throw Error("Mốc "+(i+1)+" cần 3 số.");row.forEach((v,j)=>range(v,0,j===0?23:59,["H","M","S"][j]));});
  const frames=[];let i=null,h=null,m=null,s=null,sec=null,mn=null,mx=null,delta=null;
  const add=(line,title,detail,vars,extra={})=>frames.push(f(line,title,detail,vars,timeScene(n,{i,h,m,s,sec,mn,mx,delta,...extra})));
  add(1,"Đọc số mốc","Có "+n+" mốc trong cùng ngày.",{n});mn=86400;add(2,"Khởi tạo mốc sớm","86400 lớn hơn mọi giây trong ngày.",{n,mn});mx=-1;add(3,"Khởi tạo mốc muộn","−1 nhỏ hơn mọi giây trong ngày.",{n,mn,mx});
  let last=0;
  for(i=1;i<=n;i++){
   [h,m,s]=a[i-1];sec=null;const show=n<=8||i<=4||i>=n-2,skip=show?i-last-1:0;
   if(show){add(5,"Đọc mốc "+i,(skip>0?"Đã xử lý "+skip+" mốc giữa (gộp cảnh). ":"")+"Mốc vừa đọc: "+h+":"+m+":"+s+".",{i,h,m,s,mn,mx},{skip});last=i;}
   sec=h*3600+m*60+s;if(show)add(6,"Đổi sang giây",`${h}×3600+${m}×60+${s} = ${sec} giây.`,{i,t:sec,mn,mx});
   if(show)add(7,"So với mốc sớm",`${sec} ${sec<mn?"<":"≥"} ${mn}.`,{i,t:sec,mn,mx});
   if(sec<mn){mn=sec;if(show)add(8,"Cập nhật mốc sớm","Mốc sớm mới bằng "+mn+" giây.",{i,t:sec,mn,mx});}
   if(show)add(9,"So với mốc muộn",`${sec} ${sec>mx?">":"≤"} ${mx}.`,{i,t:sec,mn,mx});
   if(sec>mx){mx=sec;if(show)add(10,"Cập nhật mốc muộn","Mốc muộn mới bằng "+mx+" giây.",{i,t:sec,mn,mx});}
  }
  delta=mx-mn;add(11,"Tính hiệu hai mốc",`${mx}−${mn}=${delta} giây.`,{mn,mx,delta},{i:n,h:null,m:null,s:null,sec:null});
  const out=mn+" "+mx+" "+delta;add(12,"In kết quả","In "+out+".",{mn,mx,delta,output:out},{i:n,h:null,m:null,s:null,sec:null,output:out});return {output:out,frames};
 },
 quiz:[{prompt:"Ví dụ 1, mốc 07:30:00 đổi ra bao nhiêu giây?",answer:"27000",why:"7×3600+30×60=27000."},{prompt:"Mốc nhỏ nhất trong 27000,24310,61200 là gì?",answer:"24310",why:"24310 nhỏ hơn hai số còn lại."},{prompt:"Gõ ba số kết quả ví dụ 1.",answer:"24310 61200 36890",why:"Mốc muộn 61200, hiệu 61200−24310=36890."}],
 mistake:{wrong:"mn = 0",why:"Nếu mọi mốc đều sau 00:00, mn không bao giờ giảm dưới 0 nên sai. Ví dụ hai mốc 8:00, 9:00 có mn=28800 chứ không phải 0.",input:"2\n8 0 0\n9 0 0",wrongOutput:"0 32400 32400"},
 challenge:{input:"4\n23 59 59\n0 0 1\n12 0 0\n0 0 0",output:"0 86399 86399",why:"Sớm nhất 0, muộn nhất 86399; hiệu 86399."},
 tests:[test("3\n7 30 0\n6 45 10\n17 0 0","24310 61200 36890","Ví dụ 1."),test("2\n8 0 0\n9 0 0","28800 32400 3600","Ví dụ 2."),test("2\n0 0 0\n0 0 0","0 0 0","Hai mốc trùng đầu ngày."),test("2\n23 59 59\n23 59 59","86399 86399 0","Hai mốc trùng cuối ngày."),test("2\n23 59 59\n0 0 0","0 86399 86399","Thứ tự nhập ngược."),test("2\n0 0 1\n0 0 0","0 1 1","Chênh một giây."),test("2\n10 59 59\n11 0 0","39599 39600 1","Sang giờ."),test("3\n5 0 0\n4 0 0\n6 0 0","14400 21600 7200","Mốc nhỏ giữa."),test("3\n12 0 0\n12 0 0\n12 0 0","43200 43200 0","Ba mốc trùng."),test("2\n1 2 3\n1 2 4","3723 3724 1","So đến từng giây.")]
};
function averageScene(n,{total=null,i=null,xval=null,lhs=null,above=null,above_sum=null,below=null,below_sum=null,skip=0,output=null}={}){
 let q=shell("ĐIỂM TRÊN / DƯỚI TRUNG BÌNH","So sánh nguyên x×N với total, không cần số thực",P.blue);
 q+=chip(24,70,180,"TỔNG CẢ LỚP",total===null?"—":total,P.blue)+chip(215,70,180,"ĐIỂM ĐANG XÉT",xval===null?"—":xval,P.purple)+chip(406,70,210,"ĐIỂM × N",lhs===null?"—":lhs,P.gold);
 q+=r(24,129,592,137,"#fff","#c7dce5",14);
 q+=r(36,141,176,58,"#edf2fa","#c9dae7",9)+t(48,156,i===null?"CHỜ XÉT":"PHẦN TỬ "+(i+1)+"/"+n,11,P.muted)+t(48,182,"TB = "+(total===null?"—":total+"/"+n),String(total).length>6?13:16,P.ink);
 q+=r(36,207,176,47,"#f4f8fa","#c9dae7",8)+t(124,225,lhs===null?"Chờ so":lhs>total?"TRÊN TB":lhs<total?"DƯỚI TB":"BẰNG TB",14,lhs===null?P.muted:lhs>total?P.teal:lhs<total?P.red:P.gold,"middle")+t(124,244,lhs===null?"":lhs>total?"x×N > tổng":lhs<total?"x×N < tổng":"Không tính",10,P.muted,"middle");
 q+=r(224,141,183,113,"#e1f2e8","#bcd9cb",11)+t(236,158,"TRÊN TRUNG BÌNH",11,P.teal)+t(236,181,"Số lượng",11,P.muted)+t(395,183,above===null?"—":above,19,P.teal,"end")+t(236,212,"Tổng điểm",11,P.muted)+t(395,238,above_sum===null?"—":above_sum,String(above_sum).length>8?15:21,P.teal,"end");
 q+=r(420,141,183,113,"#fae3e6","#dfc2c8",11)+t(432,158,"DƯỚI TRUNG BÌNH",11,P.red)+t(432,181,"Số lượng",11,P.muted)+t(591,183,below===null?"—":below,19,P.red,"end")+t(432,212,"Tổng điểm",11,P.muted)+t(591,238,below_sum===null?"—":below_sum,String(below_sum).length>8?15:21,P.red,"end");
 if(lhs!==null&&lhs!==total)q+=mark(lhs>total?"M 216 222 H 222":"M 216 229 V 259 H 510 V 255",lhs>total?P.teal:P.red,2.1);
 const note=output!==null?"In: số lượng trên, tổng trên, số lượng dưới, tổng dưới.":skip>0?"Đã xử lý "+skip+" điểm giữa (gộp cảnh); bốn thống kê cập nhật đủ.":"Bằng trung bình: không tính vào hai nhóm.";
 return q+footer(note,P.blue);
}
const DL118={
 metric:{key:"above",label:"Số phần tử trên TB"},
 hook:"Dùng x×N so với tổng điểm để phân biệt trên, dưới hoặc bằng trung bình mà không sai số.",
 concept:[{title:"Trung bình là total/N",text:"Tổng điểm total và số phần tử N đều nguyên. So x với total/N tương đương so x×N với total, vì N>0."},{title:"Hai nhóm nghiêm ngặt",text:"Chỉ tính phần tử lớn hơn hẳn vào nhóm trên, nhỏ hơn hẳn vào nhóm dưới. Bằng trung bình không thuộc nhóm nào."},{title:"Bốn thống kê",text:"Mỗi nhóm cần số lượng và tổng điểm. Theo yêu cầu và ví dụ, in đủ bốn số: trên/ tổng trên, dưới/ tổng dưới."}],
 strategy:[{title:"Tính tổng",text:"Đọc N và dãy, tính total=sum(a), khởi tạo bốn biến đếm/tổng bằng 0.",formula:"total = sum(a)"},{title:"So sánh nguyên",text:"Với mỗi điểm x, tính lhs=x×N. Nếu lhs>total thì vào nhóm trên; nếu lhs<total thì nhóm dưới.",formula:"lhs = x * n"},{title:"Cập nhật và in bốn số",text:"Tăng đếm và cộng giá trị vào đúng nhóm; bỏ qua bằng trung bình. In đúng thứ tự.",formula:"print(above, above_sum, below, below_sum)"}],
 python:"n = int(input())\na = list(map(int, input().split()))\ntotal = sum(a)\nabove = above_sum = below = below_sum = 0\nfor i in range(n):\n    x = a[i]\n    lhs = x * n\n    if lhs > total:\n        above += 1\n        above_sum += x\n    elif lhs < total:\n        below += 1\n        below_sum += x\nprint(above, above_sum, below, below_sum)",
 parse(raw){const [a,b]=lines(raw,2),n=int(a,1,50000,"N");return tokens(b,n).map((s,i)=>int(s,0,100000,"a"+(i+1)));},
 trace(a){
  if(!Array.isArray(a))throw Error("Cần dãy điểm.");const n=range(a.length,1,50000,"N");a.forEach((v,i)=>range(v,0,100000,"a"+(i+1)));
  const frames=[];let total=null,i=null,xval=null,lhs=null,above=null,above_sum=null,below=null,below_sum=null;
  const add=(line,title,detail,vars,extra={})=>frames.push(f(line,title,detail,vars,averageScene(n,{total,i,xval,lhs,above,above_sum,below,below_sum,...extra})));
  add(1,"Đọc N","Có "+n+" điểm.",{n});add(2,"Đọc dãy","Đọc đủ N số, không sao chép cả dãy vào mỗi khung.",{n});
  total=a.reduce((p,c)=>p+c,0);add(3,"Tính tổng","Tổng toàn bộ điểm bằng "+total+"; TB biểu diễn chính xác "+total+"/"+n+".",{n,total});
  above=above_sum=below=below_sum=0;add(4,"Khởi tạo bốn thống kê","Mỗi nhóm có số lượng và tổng điểm, đều bắt đầu 0.",{n,total,above,above_sum,below,below_sum});
  const vars=()=>({i,x:xval,lhs,total,above,above_sum,below,below_sum});
  let last=-1;
  for(i=0;i<n;i++){
   xval=a[i];lhs=null;const show=n<=8||i<4||i>=n-3,skip=show?i-last-1:0;
   if(show){add(6,"Đọc điểm "+(i+1),(skip>0?"Đã xét đủ "+skip+" điểm giữa (gộp cảnh). ":"")+"Điểm x="+xval+".",{i,x:xval,total,above,above_sum,below,below_sum},{skip});last=i;}
   lhs=xval*n;if(show)add(7,"Tính tích so sánh",`${xval}×${n}=${lhs}.`,vars());
   if(show)add(8,"Thử điều kiện trên TB",`${lhs} ${lhs>total?">":"≤"} ${total}.`,vars());
   if(lhs>total){
    above++;if(show)add(9,"Đếm nhóm trên","Số lượng trên TB tăng thành "+above+".",vars());
    above_sum+=xval;if(show)add(10,"Cộng điểm nhóm trên","Tổng nhóm trên thành "+above_sum+".",vars());
   }else{
    if(show)add(11,"Thử điều kiện dưới TB",lhs<total?`${lhs}<${total}, thuộc nhóm dưới.`:`${lhs}=${total}, bỏ qua điểm bằng TB.`,vars());
    if(lhs<total){below++;if(show)add(12,"Đếm nhóm dưới","Số lượng dưới TB tăng thành "+below+".",vars());below_sum+=xval;if(show)add(13,"Cộng điểm nhóm dưới","Tổng nhóm dưới thành "+below_sum+".",vars());}
   }
  }
  const out=[above,above_sum,below,below_sum].join(" ");add(14,"In bốn thống kê","In "+out+" đúng thứ tự đề.",{above,above_sum,below,below_sum,output:out},{i:null,xval:null,lhs:null,output:out});return {output:out,frames};
 },
 quiz:[{prompt:"Ví dụ 1 dãy 4 6 8 6 11 có tổng điểm bao nhiêu?",answer:"35",why:"4+6+8+6+11=35."},{prompt:"Điểm 8 nhân N=5 được bao nhiêu?",answer:"40",why:"8×5=40>35, nên thuộc nhóm trên."},{prompt:"Gõ bốn số kết quả ví dụ 1.",answer:"2 19 3 16",why:"Trên gồm 8,11 tổng19; dưới gồm 4,6,6 tổng16."}],
 mistake:{wrong:"if lhs >= total:",why:"Điểm bằng trung bình không được tính vào nhóm trên. Ví dụ 10,20,30,20 có hai điểm bằng 20 và chỉ điểm 30 thuộc nhóm trên.",input:"4\n10 20 30 20",wrongOutput:"3 70 1 10"},
 challenge:{input:"4\n1 4 4 7",output:"1 7 1 1",why:"Tổng16, TB4. Trên chỉ 7, dưới chỉ 1; hai điểm 4 bị bỏ qua."},
 tests:[test("5\n4 6 8 6 11","2 19 3 16","Ví dụ 1."),test("4\n10 20 30 20","1 30 1 10","Ví dụ 2."),test("1\n0","0 0 0 0","Một điểm."),test("1\n100000","0 0 0 0","Một điểm ở biên."),test("4\n5 5 5 5","0 0 0 0","Tất cả bằng TB."),test("2\n0 1","1 1 1 0","TB phân số."),test("3\n0 0 1","1 1 2 0","Hai điểm dưới bằng 0."),test("3\n1 2 3","1 3 1 1","Có một điểm bằng TB."),test("5\n0 2 2 2 4","1 4 1 0","Ba điểm bằng TB."),test("2\n100000 0","1 100000 1 0","Biên giá trị.")]
};
function person(cx,cy,color){
 return `<g transform="translate(${cx} ${cy})"><circle cy="-12" r="8" fill="#f1cdaa" stroke="#cba57e"/><path d="M-11 8 Q-11 -2 0 -2 Q11 -2 11 8 V18 H-11Z" fill="${color}" stroke="#66899e" stroke-width="1"/></g>`;
}
function trioScene(a,b,{cap_nam=null,cap_nu=null,loai1=null,loai2=null,ans=null,output=null}={}){
 let q=shell("LẬP ĐỘI TAM CA · HAI KIỂU NHÓM","Mỗi người chỉ chọn một lần; đổi thứ tự không tạo đội mới",P.purple);
 q+=chip(24,70,180,"SỐ BẠN NAM",a,P.blue)+chip(215,70,180,"SỐ BẠN NỮ",b,P.teal)+chip(406,70,210,"TỔNG CÁCH",ans===null?"—":ans,P.gold);
 q+=r(24,129,592,137,"#fff","#c7dce5",14);
 q+=r(36,141,278,112,"#e4eef8","#c6d9e6",11)+r(326,141,278,112,"#e3f2e9","#bfd9cb",11);
 q+=t(175,157,"2 NAM + 1 NỮ",12,P.blue,"middle")+t(465,157,"1 NAM + 2 NỮ",12,P.teal,"middle");
 q+=person(146,176,"#76a4d1")+person(176,176,"#76a4d1")+person(206,176,"#8dbda9");
 q+=person(436,176,"#76a4d1")+person(466,176,"#8dbda9")+person(496,176,"#8dbda9");
 if(cap_nam!==null){q+=t(175,209,cap_nam+" cặp nam × "+b,cap_nam>999999?11:14,P.blue,"middle");}
 if(cap_nu!==null){q+=t(465,209,a+" × "+cap_nu+" cặp nữ",cap_nu>999999?11:14,P.teal,"middle");}
 q+=t(175,239,loai1===null?"—":loai1,String(loai1).length>9?18:25,P.blue,"middle")+t(465,239,loai2===null?"—":loai2,String(loai2).length>9?18:25,P.teal,"middle");
 if(ans!==null)q+=mark("M 175 254 V 261 H 465 V 254",P.gold,2);
 return q+footer(output!==null?"Cộng hai kiểu nhóm khác nhau. In "+output+" cách.":"Biểu tượng chỉ mô tả thành phần đội, không đại diện từng người.",P.purple);
}
const DT088={
 metric:{key:"ans",label:"Số cách lập đội"},
 hook:"Có hai cách phân loại tam ca: 2 nam 1 nữ hoặc 1 nam 2 nữ. Đếm riêng rồi cộng.",
 concept:[{title:"Chọn hai bạn không thứ tự",text:"Trong A người, chọn người thứ nhất có A cách, người thứ hai A−1 cách; mỗi cặp bị tính hai lần do đổi thứ tự, nên chia 2."},{title:"Hai cấu hình thành phần",text:"Tam ca có đủ nam và nữ gồm đúng một trong hai kiểu 2 nam 1 nữ hoặc 1 nam 2 nữ, không có kiểu nào khác."},{title:"Nhân rồi cộng",text:"Mỗi cặp nam ghép với B lựa chọn nữ; mỗi cặp nữ ghép với A lựa chọn nam. Hai nhóm cách chọn không trùng, nên cộng."}],
 strategy:[{title:"Đếm cặp cùng nhóm",text:"Cặp hai nam có A(A−1)//2 cách; cặp hai nữ có B(B−1)//2 cách. Nếu chỉ có một người thì số cặp bằng 0.",formula:"cap_nam = a * (a - 1) // 2; cap_nu = b * (b - 1) // 2"},{title:"Ghép người còn lại",text:"Nhân số cặp nam với số nữ và số cặp nữ với số nam.",formula:"loai1 = cap_nam * b; loai2 = a * cap_nu"},{title:"Cộng hai nhóm",text:"Hai kiểu đội không trùng nhau vì số nam khác nhau. Cộng rồi in.",formula:"ans = loai1 + loai2"}],
 python:"a, b = map(int, input().split())\ncap_nam = a * (a - 1) // 2\ncap_nu = b * (b - 1) // 2\nloai1 = cap_nam * b\nloai2 = a * cap_nu\nans = loai1 + loai2\nprint(ans)",
 parse(raw){const [sa,sb]=tokens(lines(raw,1)[0],2),a=int(sa,1,10000,"A"),b=int(sb,1,10000,"B");if(a+b<3)throw Error("Tổng A+B phải ít nhất 3.");return [a,b];},
 trace(d){
  if(!Array.isArray(d)||d.length!==2)throw Error("Cần A, B.");const [a,b]=d;range(a,1,10000,"A");range(b,1,10000,"B");if(a+b<3)throw Error("Tổng A+B phải ít nhất 3.");
  const cap_nam=a*(a-1)/2,cap_nu=b*(b-1)/2,loai1=cap_nam*b,loai2=a*cap_nu,ans=loai1+loai2,out=String(ans);
  const frames=[
   f(1,"Đọc số bạn","Có "+a+" nam, "+b+" nữ; cần chọn đội 3 có đủ cả hai.",{a,b},trioScene(a,b)),
   f(2,"Đếm cặp hai nam",`${a}×(${a}−1)//2=${cap_nam} cặp.`,{a,cap_nam},trioScene(a,b,{cap_nam})),
   f(3,"Đếm cặp hai nữ",`${b}×(${b}−1)//2=${cap_nu} cặp.`,{b,cap_nam,cap_nu},trioScene(a,b,{cap_nam,cap_nu})),
   f(4,"Đội 2 nam + 1 nữ",`${cap_nam}×${b}=${loai1} đội.`,{cap_nam,b,loai1},trioScene(a,b,{cap_nam,cap_nu,loai1})),
   f(5,"Đội 1 nam + 2 nữ",`${a}×${cap_nu}=${loai2} đội.`,{a,cap_nu,loai1,loai2},trioScene(a,b,{cap_nam,cap_nu,loai1,loai2})),
   f(6,"Cộng hai kiểu",`${loai1}+${loai2}=${ans} cách.`,{loai1,loai2,ans},trioScene(a,b,{cap_nam,cap_nu,loai1,loai2,ans})),
   f(7,"In số cách","In "+out+".",{ans,output:out},trioScene(a,b,{cap_nam,cap_nu,loai1,loai2,ans,output:out}))
  ];return {output:out,frames};
 },
 quiz:[{prompt:"Ví dụ 3 nam: chọn hai nam không thứ tự có bao nhiêu cách?",answer:"3",why:"3×2//2=3 cặp."},{prompt:"Ghép 3 cặp nam với 2 nữ có bao nhiêu đội kiểu đầu?",answer:"6",why:"3×2=6."},{prompt:"Ví dụ 3 nam 2 nữ, tổng cả hai kiểu?",answer:"9",why:"6 đội kiểu đầu + 3 đội kiểu sau = 9."}],
 mistake:{wrong:"cap_nam = a * (a - 1)\ncap_nu = b * (b - 1)",why:"Không chia 2 khiến cặp được đếm hai thứ tự. Ví dụ 3 nam,2 nữ sẽ cho gấp đôi 18 thay vì 9.",input:"3 2",wrongOutput:"18"},
 challenge:{input:"5 2",output:"25",why:"Chọn 2 nam 1 nữ có 10×2=20; chọn 1 nam 2 nữ có 5×1=5; tổng25."},
 tests:[test("3 2","9","Ví dụ 1."),test("4 4","48","Ví dụ 2."),test("1 2","1","Một nam, hai nữ."),test("2 1","1","Hai nam, một nữ."),test("1 3","3","Chỉ loại 1 nam 2 nữ."),test("3 1","3","Chỉ loại 2 nam 1 nữ."),test("2 2","4","Hai cấu hình bằng nhau."),test("2 3","9","Đảo A,B."),test("50 50","122500","Biên subtest."),test("10000 10000","999900000000","Biên lớn nhất.")]
};
const lessons={TG119,DL118,DT088};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
