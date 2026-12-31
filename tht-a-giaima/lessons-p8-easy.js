/* Trang 8: XK007, TG006, DT011. SVG ngữ nghĩa và biến thật;
   trường hợp câu rỗng, mốc giờ trùng, số bộ tới 10^12. */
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
const clip=(s,max=28)=>s.length<=max?s:s.slice(0,Math.floor(max*.7))+"…"+s.slice(-Math.floor(max*.25));
function range(n,min,max,label){if(!Number.isSafeInteger(n)||n<min||n>max)throw Error(label+" phải từ "+min+" đến "+max+".");return n;}
function int(s,min,max,label){if(!/^\d+$/.test(s))throw Error(label+" phải là số nguyên.");return range(Number(s),min,max,label);}
function stripTerm(s){return s.endsWith("\r\n")?s.slice(0,-2):s.endsWith("\n")||s.endsWith("\r")?s.slice(0,-1):s;}
function lines(raw,n){if(typeof raw!=="string")throw Error("Dữ liệu phải là văn bản.");const arr=stripTerm(raw).split(/\r\n?|\n/);if(arr.length!==n)throw Error("Nhập đúng "+n+" dòng.");return arr.map(s=>s.trim());}
function tokens(s,n){const a=s.trim().split(/\s+/);if(a.length!==n)throw Error("Dòng cần đúng "+n+" số.");return a;}
function wordScene(k,s,{tu=null,i=-1,w=null,do_dai=null,dem=null,done=-1,output=null,skipped=0}={}){
 let q=shell("ĐẾM TỪ · NGƯỠNG ĐỘ DÀI","Mỗi từ là một dãy chữ cái; dấu cách không phải ký tự của từ",P.blue);
 q+=chip(24,70,180,"NGƯỠNG K",k,P.blue)+chip(215,70,180,"ĐỘ DÀI TỪ ĐANG XÉT",do_dai===null?"—":do_dai,P.purple)+chip(406,70,210,"SỐ TỪ ĐỦ DÀI",dem===null?"—":dem,P.teal);
 q+=r(24,129,592,137,"#fff","#c8dce6",14);
 if(s===null)q+=t(320,195,"Chờ đọc dòng câu ở dòng 2.",16,P.muted,"middle");
 else{
  const raw=clip(s.replace(/ /g,"·"),50);
  q+=r(36,139,568,31,"#edf1f8","#d1dce9",8)+t(46,151,"RAW "+s.length+" ký tự · dấu · là khoảng trắng",10,P.muted)+t(46,165,s===""?"[dòng rỗng]":raw,raw.length>35?10:12,P.ink);
  if(tu===null)q+=t(320,220,"Chưa dùng split() tách câu thành từ.",15,P.muted,"middle");
  else if(tu.length===0)q+=t(320,220,"Không có từ nào · bộ đếm giữ 0.",17,P.teal,"middle");
  else{
    let ix;
    if(tu.length<=6)ix=tu.map((_,j)=>j);
    else{
      const set=new Set([0,1,tu.length-1]);
      if(i>=0){set.add(i);if(i>0)set.add(i-1);if(i<tu.length-1)set.add(i+1);}
      ix=[...set].sort((a,b)=>a-b);
    }
    const step=Math.min(95,548/ix.length),start=320-(ix.length-1)*step/2;
    // Equal scale for all visible bars. The threshold is positioned on that exact scale.
    const max=Math.max(k,...ix.map(j=>tu[j].length)),top=184,base=244,height=52,thr=base-height*k/max;
    q+=l(34,thr,606,thr,P.gold,1.5,"4 5")+t(606,Math.max(179,thr-3),"K",9,P.gold,"end");
    ix.forEach((j,a)=>{
      const x=start+a*step,len=tu[j].length,h=height*len/max,active=i===j,judged=j<=done,c=judged?(len>=k?"#7bc6ac":"#e6acb2"):active?"#a7c9f0":"#c9dce8";
      q+=r(x-step*.3,base-h,step*.6,Math.max(1,h),c,active?P.blue:"#b8ced9",5)+t(x,Math.max(181,base-h-3),len,12,judged?(len>=k?P.teal:P.red):P.ink,"middle");
      q+=t(x,260,clip(tu[j],10),tu[j].length>7?10:12,P.ink,"middle");
      if(active)q+=mark(`M ${x-step*.32} ${base-h-1} H ${x+step*.32} V ${base+2} H ${x-step*.32} Z`,P.blue,2);
      if(a&&j-ix[a-1]>1)q+=t(x-step/2,260,"…",11,P.muted,"middle");
    });
   }
 }
 let note=output!==null?"Kết quả: "+output+" từ đạt ngưỡng.":skipped>0?"Đã gộp "+skipped+" từ trước (vẫn kiểm đủ).":tu!==null&&tu.length>6?"Hiển thị nhóm từ đại diện; cột dùng cùng thước độ dài.":"Vạch vàng = ngưỡng K · xanh đủ dài, đỏ chưa đủ (sau kiểm tra).";
 return q+footer(note,P.blue);
}
const XK007={
 metric:{key:"dem",label:"Từ đủ dài"},
 preserveRaw:true,
 hook:"Đếm từ có ít nhất K chữ cái, không đếm dấu cách và không bỏ sót từ vừa đủ K.",
 concept:[{title:"Tách từ",text:"Câu gồm chữ cái tiếng Anh và dấu cách. split() tách các từ, bỏ mọi khoảng trắng thừa; câu rỗng hoặc toàn dấu cách có 0 từ."},{title:"Đếm độ dài từng từ",text:"len(w) là số chữ cái của từ w, không tính dấu cách phân cách."},{title:"Từ đủ ngưỡng",text:"Nếu độ dài lớn hơn hoặc bằng K thì tính từ đó. Bằng K cũng được chọn; bộ đếm bắt đầu từ 0."}],
 strategy:[{title:"Đọc đúng hai dòng",text:"Đọc K ở dòng 1; đọc nguyên câu ở dòng 2, kể cả khi dòng 2 rỗng hoặc có nhiều dấu cách.",formula:"k = int(input()); s = input()"},
 {title:"Tách và đo",text:"Tách bằng split(), sau đó lấy len() của từng từ.",formula:"tu = s.split(); do_dai = len(w)"},
 {title:"Tăng bộ đếm",text:"Với mỗi từ, chỉ tăng dem nếu độ dài từ ít nhất K. Cuối vòng lặp in dem.",formula:"if do_dai >= k: dem += 1"}],
 python:"k = int(input())\ns = input()\ntu = s.split()\ndem = 0\nfor i in range(len(tu)):\n    w = tu[i]\n    do_dai = len(w)\n    if do_dai >= k:\n        dem += 1\nprint(dem)",
 parse(raw){
  if(typeof raw!=="string")throw Error("Dữ liệu phải là văn bản.");
  // A delimiter after K is mandatory; a second line may be empty.
  const m=raw.match(/\r\n|\n|\r/);if(!m)throw Error("Cần đúng hai dòng: K và câu (dòng 2 có thể rỗng).");
  const k=int(raw.slice(0,m.index).trim(),1,50,"K"),s=stripTerm(raw.slice(m.index+m[0].length));
  if(s.length>10000)throw Error("Dòng câu gốc không được dài quá 10 000 ký tự.");
  if(/[^A-Za-z ]/.test(s))throw Error("Dòng câu chỉ gồm A–Z, a–z và dấu cách thường; không được thêm dòng.");
  return [k,s];
 },
 trace(d){
  if(!Array.isArray(d)||d.length!==2)throw Error("Cần K và câu.");const [k,s]=d;range(k,1,50,"K");
  if(typeof s!=="string"||s.length>10000||/[^A-Za-z ]/.test(s))throw Error("Dòng câu không hợp lệ.");
  const frames=[];let tu=null,i=-1,w=null,do_dai=null,dem=null,done=-1,ss=null;
  const add=(line,title,detail,vars,extra={})=>frames.push(f(line,title,detail,vars,wordScene(k,ss,{tu,i,w,do_dai,dem,done,...extra})));
  add(1,"Đọc ngưỡng K","Mỗi từ phải dài ít nhất "+k+" chữ cái.",{k});
  ss=s;add(2,"Đọc nguyên câu","Dòng câu có "+s.length+" ký tự kể cả dấu cách.",{k,s});
  tu=s.trim()===""?[]:s.trim().split(/ +/);add(3,"Tách các từ","Tìm được "+tu.length+" từ không rỗng.",{k,tu:[...tu]});
  dem=0;add(4,"Khởi tạo bộ đếm","Chưa xét từ nào, bộ đếm bằng 0.",{k,dem});
  let last=-1;
  for(i=0;i<tu.length;i++){
   w=tu[i];do_dai=null;const show=tu.length<=12||i<4||i>=tu.length-3,skipped=show?i-last-1:0;
   if(show){add(6,"Đọc từ "+(i+1),(skipped>0?"Đã kiểm đầy đủ "+skipped+" từ ở giữa (gộp cảnh). ":"")+"Từ đang xét: "+clip(w,32)+".",{k,i,w,dem},{skipped});last=i;}
   do_dai=w.length;if(show)add(7,"Đo độ dài",`Từ này có ${do_dai} chữ cái.`,{k,i,w,do_dai,dem});
   const ok=do_dai>=k;done=i;if(show)add(8,"So với K",`${do_dai} ${ok?"≥":"<"} ${k}: ${ok?"đủ dài":"chưa đủ dài"}.`,{k,i,w,do_dai,dem});
   if(ok){dem++;if(show)add(9,"Tăng bộ đếm","Đếm thêm một từ, dem = "+dem+".",{k,i,w,do_dai,dem});}
  }
  const out=String(dem);add(10,"In số từ đủ dài","In "+out+".",{k,dem,output:out},{i:-1,w:null,do_dai:null,output:out,done:tu.length-1});
  return {output:out,frames};
 },
 quiz:[{prompt:"Ví dụ 1, từ hoc có bao nhiêu chữ cái?",answer:"3",why:"h, o, c; dài 3 nên chưa đạt K=4."},{prompt:"Từ sinh dài 4 chữ cái, ngưỡng K=4 có được đếm không? Gõ YES hoặc NO.",answer:"YES",why:"4≥4, từ vừa đủ độ dài vẫn được đếm."},{prompt:"Có bao nhiêu từ đủ dài trong ví dụ 1?",answer:"4",why:"sinh, nang, cham, ngoan có độ dài ít nhất 4."}],
 mistake:{wrong:"if do_dai > k:\n    dem += 1",why:"Loại nhầm từ dài đúng K. Ví dụ K=4 chỉ đếm ngoan nếu dùng >; phải đếm cả sinh, nang, cham.",input:"4\nhoc sinh da nang cham ngoan",wrongOutput:"1"},
 challenge:{input:"3\n  a  abc DEFG  xy ",output:"2",why:"abc dài 3, DEFG dài 4; hai từ còn lại chưa đủ 3."},
 tests:[test("4\nhoc sinh da nang cham ngoan","4","Ví dụ 1."),test("5\nthu vien sach thieu nhi thanh pho","2","Ví dụ 2."),test("4\n","0","Dòng câu rỗng."),test("1\n   ","0","Dòng toàn dấu cách."),test("1\n  a  B ","2","Giữ khoảng trắng đầu/cuối."),test("4\nabcd abc ab abcde","2","Tính cả từ vừa đủ K."),test("1\na","1","Biên K nhỏ nhất."),test("50\n"+"A".repeat(50),"1","Đúng ngưỡng lớn nhất."),test("50\nabc def","0","Không có từ đủ dài."),test("3\nAA bbb CcCc Z","2","Chữ hoa/thường đều tính độ dài.")]
};
function clock(cx,cy,h,m,color,known=true){
 const R=43;
 let q=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="#fff" stroke="${color}" stroke-width="2"/>`;
 for(let i=0;i<12;i++){
   const a=(-90+i*30)*Math.PI/180,outer=R-5,inner=i%3===0?R-12:R-9;
   q+=l(cx+Math.cos(a)*inner,cy+Math.sin(a)*inner,cx+Math.cos(a)*outer,cy+Math.sin(a)*outer,color,i%3===0?2.5:1.2);
 }
 if(!known)return q+t(cx,cy+9,"?",26,P.muted,"middle");
 const hourAngle=((h%12)+m/60)*30-90,minuteAngle=m*6-90;
 const pt=(a,dist)=>[cx+Math.cos(a*Math.PI/180)*dist,cy+Math.sin(a*Math.PI/180)*dist];
 const [hx,hy]=pt(hourAngle,23),[mx,my]=pt(minuteAngle,33);
 return q+l(cx,cy,hx,hy,P.ink,4)+l(cx,cy,mx,my,color,2.5)+`<circle cx="${cx}" cy="${cy}" r="3" fill="${color}"/>`;
}
function timeScene(d,{t1=null,t2=null,delta=null,second=false,output=null}={}){
 const [h1,m1,h2,m2]=d,a=h1*60+m1,b=h2*60+m2,fmt=(h,m)=>String(h).padStart(2,"0")+":"+String(m).padStart(2,"0");
 let q=shell("HAI MỐC GIỜ · ĐỔI SANG PHÚT","Cùng một ngày; mốc sau không sớm hơn mốc trước",P.teal);
 q+=chip(24,70,180,"PHÚT TỪ 00:00 · MỐC 1",t1===null?"—":t1,P.blue)+chip(215,70,180,"PHÚT TỪ 00:00 · MỐC 2",t2===null?"—":t2,P.teal)+chip(406,70,210,"CHÊNH LỆCH (phút)",delta===null?"—":delta,P.gold);
 q+=r(24,129,592,137,"#fff","#c7dce5",14);
 q+=clock(106,185,h1,m1,P.blue)+clock(535,185,h2,m2,P.teal,second)+t(106,244,fmt(h1,m1),19,P.blue,"middle")+t(535,244,second?fmt(h2,m2):"—",19,P.teal,"middle");
 const x=v=>176+290*v/1439,y=180;
 q+=l(176,y,466,y,"#b9d0dc",3)+t(176,165,"00:00",10,P.muted)+t(466,165,"23:59",10,P.muted,"end");
 for(const v of [0,360,720,1080,1439])q+=l(x(v),y-4,x(v),y+4,"#92b5c5",1.4);
 if(t1!==null){q+=l(x(a),y-3,x(a),y-24,P.blue,2)+`<circle cx="${x(a)}" cy="${y}" r="4" fill="#fff" stroke="${P.blue}" stroke-width="2"/>`;}
 if(t2!==null){q+=l(x(b),y+3,x(b),y+24,P.teal,2)+`<circle cx="${x(b)}" cy="${y}" r="4" fill="#fff" stroke="${P.teal}" stroke-width="2"/>`;}
 if(delta!==null){
  if(a===b)q+=mark(`M ${x(a)} ${y-6} V ${y+6}`,P.gold,4);
  else q+=mark(`M ${x(a)} 190 H ${x(b)}`,P.gold,4);
  q+=t(321,231,delta===0?"Hai mốc trùng nhau":delta+" phút",19,P.gold,"middle");
 }else q+=t(321,231,t1===null?"Chưa đổi sang phút":t2===null?"Đã đổi mốc thứ nhất":"Chờ lấy hiệu",12,P.muted,"middle");
 return q+footer(output!==null?"Kết quả: "+output+" phút · không chuyển sang ngày khác.":"Đồng hồ minh họa giờ–phút; trục biểu thị 1 439 phút từ 00:00 đến 23:59.",P.teal);
}
const TG006={
 metric:{key:"delta",label:"Số phút chênh"},
 hook:"Đưa cả hai đồng hồ về số phút tính từ đầu ngày, rồi lấy hiệu hai giá trị.",
 concept:[{title:"Một ngày, hai mốc",text:"Mỗi mốc có giờ 0..23 và phút 0..59. Đề đảm bảo mốc sau không sớm hơn mốc trước; không tính qua đêm."},{title:"Đổi giờ thành phút",text:"Một giờ có 60 phút. Mốc h giờ m phút nằm ở h×60+m phút kể từ 00:00."},{title:"Lấy hiệu",text:"Mốc thứ hai trừ mốc thứ nhất là khoảng thời gian, kể cả khi số phút m2 nhỏ hơn m1 hoặc hai mốc trùng nhau."}],
 strategy:[{title:"Đổi mốc trước",text:"Tính số phút của mốc giờ đầu tiên từ 00:00.",formula:"t1 = h1 * 60 + m1"},{title:"Đổi mốc sau",text:"Tính số phút của mốc giờ thứ hai từ 00:00.",formula:"t2 = h2 * 60 + m2"},{title:"Lấy hiệu phút",text:"Vì mốc sau không sớm hơn mốc trước, hiệu không âm. In số phút chênh lệch.",formula:"delta = t2 - t1"}],
 python:"h1, m1 = map(int, input().split())\nh2, m2 = map(int, input().split())\nt1 = h1 * 60 + m1\nt2 = h2 * 60 + m2\ndelta = t2 - t1\nprint(delta)",
 parse(raw){const [a,b]=lines(raw,2),p=tokens(a,2),q=tokens(b,2);const h1=int(p[0],0,23,"h1"),m1=int(p[1],0,59,"m1"),h2=int(q[0],0,23,"h2"),m2=int(q[1],0,59,"m2");if(h2*60+m2<h1*60+m1)throw Error("Mốc thứ hai không được sớm hơn mốc thứ nhất.");return [h1,m1,h2,m2];},
 trace(d){
  if(!Array.isArray(d)||d.length!==4)throw Error("Cần hai mốc giờ phút.");const [h1,m1,h2,m2]=d;range(h1,0,23,"h1");range(m1,0,59,"m1");range(h2,0,23,"h2");range(m2,0,59,"m2");const t1=h1*60+m1,t2=h2*60+m2;if(t2<t1)throw Error("Mốc sau sớm hơn mốc trước.");const delta=t2-t1,out=String(delta);
  const frames=[
   f(1,"Đọc đồng hồ trước",`Mốc trước: ${h1} giờ ${m1} phút.`,{h1,m1},timeScene(d)),
   f(2,"Đọc đồng hồ sau",`Mốc sau: ${h2} giờ ${m2} phút, cùng ngày.`,{h1,m1,h2,m2},timeScene(d,{second:true})),
   f(3,"Đổi mốc trước ra phút",`${h1} × 60 + ${m1} = ${t1} phút tính từ đầu ngày.`,{t1},timeScene(d,{second:true,t1})),
   f(4,"Đổi mốc sau ra phút",`${h2} × 60 + ${m2} = ${t2} phút tính từ đầu ngày.`,{t1,t2},timeScene(d,{second:true,t1,t2})),
   f(5,"Tính khoảng thời gian",`${t2} − ${t1} = ${delta} phút.`,{t1,t2,delta},timeScene(d,{second:true,t1,t2,delta})),
   f(6,"In kết quả","In "+out+".",{delta,output:out},timeScene(d,{second:true,t1,t2,delta,output:out}))
  ];return {output:out,frames};
 },
 quiz:[{prompt:"Ví dụ 7:15, số phút tính từ 00:00 là bao nhiêu?",answer:"435",why:"7×60+15=435."},{prompt:"Ví dụ 8:45, số phút tính từ 00:00 là bao nhiêu?",answer:"525",why:"8×60+45=525."},{prompt:"Hai mốc cách nhau bao nhiêu phút?",answer:"90",why:"525−435=90."}],
 mistake:{wrong:"delta = (h2 - h1)*60 + abs(m2 - m1)",why:"Khi phút sau nhỏ hơn phút trước, trị tuyệt đối làm cộng nhầm. 13:50→16:10 đúng 140 phút, không phải 220.",input:"13 50\n16 10",wrongOutput:"220"},
 challenge:{input:"9 40\n11 15",output:"95",why:"11×60+15=675, 9×60+40=580; 675−580=95."},
 tests:[test("7 15\n8 45","90","Ví dụ 1."),test("13 50\n16 10","140","Ví dụ 2."),test("0 0\n0 0","0","Hai mốc cùng đầu ngày."),test("23 59\n23 59","0","Hai mốc cùng cuối ngày."),test("0 0\n23 59","1439","Khoảng lớn nhất cùng ngày."),test("10 59\n11 0","1","Sang giờ mới."),test("7 15\n7 45","30","Cùng giờ."),test("1 0\n2 0","60","Đúng một giờ."),test("12 0\n12 1","1","Sau một phút."),test("20 55\n23 0","125","Phút sau nhỏ hơn phút trước.")]
};
function outfit(kind,x,y,c){
 const shapes=[
  '<path d="M-8 -15 L-20 -8 L-17 3 L-10 0 V17 H10 V0 L17 3 L20 -8 L8 -15 Q0 -6 -8 -15Z"/>',
  '<path d="M-13 -15 H13 L12 17 H3 L0 -2 L-3 17 H-12Z"/>',
  '<path d="M-19 -7 H-9 L-5 3 H6 Q15 2 20 10 V15 H-20Z"/>'
 ];
 return `<g transform="translate(${x} ${y})" fill="${c}" stroke="#6a8da5" stroke-width="1.3" stroke-linejoin="round">${shapes[kind]}</g>`;
}
function outfitScene(d,{cap=null,hop=null,ans=null}={}){
 const [a,b,c,k]=d;
 let q=shell("PHỐI TRANG PHỤC · ĐẾM THEO NHÓM","Chỉ biết số cặp áo–quần bị loại, không biết cụ thể cặp nào",P.purple);
 const labels=["KIỂU ÁO","KIỂU QUẦN","ĐÔI GIÀY"],fills=["#e1edf9","#def1e7","#f7e9cf"],colors=[P.blue,P.teal,P.gold];
 [a,b,c].forEach((v,i)=>{const x=24+201*i;q+=r(x,70,190,50,fills[i],"#c6dce6",11)+outfit(i,x+32,93,["#81b4e0","#82bda9","#e4b46b"][i])+t(x+63,87,labels[i],11,P.muted)+t(x+63,111,v,21,colors[i]);});
 q+=r(24,130,592,137,"#fff","#c7dce5",14);
 q+=r(39,142,170,45,"#e2eef9","#c0d8e7",9)+t(50,157,"Tổng cặp áo–quần",11,P.muted)+t(50,179,cap===null?"—":cap,20,P.blue);
 q+=t(222,170,"−",27,P.red,"middle");
 q+=r(238,142,168,45,"#fae3e5","#e1b9bc",9)+t(249,157,"Số cặp loại",11,P.muted)+t(249,179,k,20,P.red);
 q+=t(421,170,"=",25,P.muted,"middle");
 q+=r(435,142,167,45,"#e2f2e8","#c0d9cb",9)+t(446,157,"Cặp hợp lệ",11,P.muted)+t(446,179,hop===null?"—":hop,20,P.teal);
 if(hop!==null){
  q+=mark("M 516 190 V 197 H 321 V 207",P.teal,2.4);
  q+=r(112,210,417,45,"#faf0d9","#dfcca5",10)+t(127,225,"Mỗi cặp hợp lệ × "+c+" đôi giày",12,P.muted)+t(127,247,ans===null?"Chờ nhân":ans,ans!==null&&String(ans).length>10?18:24,P.gold);
 }else q+=t(320,229,"Chưa biết cặp hợp lệ; không tự chọn cặp nào bị loại.",14,P.muted,"middle");
 const note=ans!==null?"Số bộ = số cặp hợp lệ × C. Hình chỉ đại diện cho nhóm, không vẽ từng bộ.":"Các biểu tượng đại diện cho nhóm; số lượng thật ghi trên nhãn.";
 return q+footer(note,P.purple);
}
const DT011={
 metric:{key:"ans",label:"Số bộ hợp lệ"},
 hook:"Đếm cặp áo–quần, trừ đúng số cặp bị loại rồi ghép mỗi cặp còn lại với tất cả kiểu giày.",
 concept:[{title:"Đếm cặp không trùng",text:"Mỗi áo có thể ghép với B quần. A áo tạo A×B cặp áo–quần phân biệt."},{title:"Loại theo cặp",text:"Có đúng K cặp áo–quần bị loại. Đề không cho biết cụ thể cặp nào, nhưng biết số cặp còn lại là A×B−K."},{title:"Nhân theo lựa chọn giày",text:"Mỗi cặp hợp lệ ghép với C đôi giày khác nhau. Nhân số cặp còn lại với C; không trừ K sau khi nhân."}],
 strategy:[{title:"Tổng cặp ban đầu",text:"Tính A nhân B. Có thể rất lớn, không cần vẽ hay duyệt tất cả cặp.",formula:"cap = a * b"},{title:"Loại K cặp",text:"Trừ đúng K cặp áo–quần. Điều kiện 0 ≤ K < A×B nên vẫn còn ít nhất một cặp.",formula:"hop = cap - k"},{title:"Ghép với C đôi giày",text:"Mỗi cặp hợp lệ tạo C bộ khác nhau. Nhân rồi in số bộ hợp lệ.",formula:"ans = hop * c"}],
 python:"a, b, c, k = map(int, input().split())\ncap = a * b\nhop = cap - k\nans = hop * c\nprint(ans)",
 parse(raw){const [sa,sb,sc,sk]=tokens(lines(raw,1)[0],4),a=int(sa,1,10000,"A"),b=int(sb,1,10000,"B"),c=int(sc,1,10000,"C"),k=int(sk,0,a*b-1,"K");return [a,b,c,k];},
 trace(d){
  if(!Array.isArray(d)||d.length!==4)throw Error("Cần A, B, C, K.");const [a,b,c,k]=d;range(a,1,10000,"A");range(b,1,10000,"B");range(c,1,10000,"C");range(k,0,a*b-1,"K");const cap=a*b,hop=cap-k,ans=hop*c,out=String(ans);
  const frames=[
   f(1,"Đọc các nhóm trang phục",`Có ${a} áo, ${b} quần, ${c} đôi giày; biết đúng ${k} cặp áo–quần bị loại.`,{a,b,c,k},outfitScene(d)),
   f(2,"Đếm tổng cặp áo–quần",`${a} × ${b} = ${cap} cặp khác nhau.`,{cap},outfitScene(d,{cap})),
   f(3,"Loại cặp không hợp",`${cap} − ${k} = ${hop} cặp hợp lệ; không cần biết cụ thể cặp bị loại.`,{cap,k,hop},outfitScene(d,{cap,hop})),
   f(4,"Ghép với các đôi giày",`${hop} × ${c} = ${ans} bộ trang phục khác nhau.`,{hop,c,ans},outfitScene(d,{cap,hop,ans})),
   f(5,"In tổng số bộ","In "+out+".",{ans,output:out},outfitScene(d,{cap,hop,ans}))
  ];return {output:out,frames};
 },
 quiz:[{prompt:"Ví dụ 3 áo, 4 quần: có bao nhiêu cặp áo–quần ban đầu?",answer:"12",why:"3×4=12."},{prompt:"Loại 2 cặp không hợp còn mấy cặp?",answer:"10",why:"12−2=10."},{prompt:"Mỗi cặp hợp lệ ghép với 2 đôi giày: tổng bao nhiêu bộ?",answer:"20",why:"10×2=20."}],
 mistake:{wrong:"ans = a * b * c - k",why:"Mỗi cặp bị loại làm mất C bộ khác nhau, không chỉ một bộ. Ví dụ 3×4×2−2=22 sai; cần (12−2)×2=20.",input:"3 4 2 2",wrongOutput:"22"},
 challenge:{input:"4 3 5 2",output:"50",why:"Có 12 cặp, bỏ 2 còn 10; mỗi cặp ghép 5 đôi giày: 50 bộ."},
 tests:[test("3 4 2 2","20","Ví dụ 1."),test("5 3 4 3","48","Ví dụ 2."),test("1 1 1 0","1","Biên nhỏ, không loại."),test("1 1 10000 0","10000","Một cặp, nhiều giày."),test("2 3 2 0","12","Không loại cặp."),test("2 3 2 5","2","Chỉ còn một cặp."),test("10000 10000 10000 0","1000000000000","Biên tới 1 000 000 000 000 bộ."),test("10000 10000 10000 99999999","10000","Loại tối đa, còn một cặp."),test("3 3 1 4","5","Một loại giày."),test("10 10 3 99","3","Chỉ còn một cặp.")]
};
const lessons={XK007,TG006,DT011};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
