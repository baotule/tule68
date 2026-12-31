/* Trang 14 kho 500: CK120, XK075, TG047. SVG theo dữ liệu,
   khung gộp rõ ràng; giữ mẫu chữ và đầu vào gốc. */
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
function color(c){return "hsl("+((c.charCodeAt(0)-65)*137.508%360)+", 48%, 78%)";}
function representative(n,current,limit=11){
 if(n<=limit)return Array.from({length:n},(_,i)=>i);
 const set=new Set([0,1,2,n-2,n-1]);
 if(current!==null&&current>=0)for(let j=Math.max(0,current-2);j<=Math.min(n-1,current+2);j++)set.add(j);
 return [...set].sort((a,b)=>a-b);
}
function ledScene(d,{t0=null,i=null,j=null,same=null,diff=null,comp=null,done=0,skip=0,output=null}={}){
 const [T,s1,s2]=d;let q=shell("HAI DẢI LED · ĐỐI CHIẾU THEO NHỊP","Nhịp 0…T−1; ký hiệu chữ là màu, sắc minh họa chỉ hỗ trợ",P.purple);
 q+=chip(24,70,180,"NHỊP ĐANG XÉT",t0===null?"—":t0+" / "+(T-1),P.blue)+chip(215,70,180,"NHỊP TRÙNG",same===null?"—":same,P.teal)+chip(406,70,210,"NHỊP KHÁC",diff===null?"—":diff,P.gold);
 q+=r(24,129,592,137,"#fff","#c7dce5",14);
 const strip=(s,idx,y,label)=>{
  const ix=representative(s.length,idx),step=Math.min(42,390/ix.length),start=245-(ix.length-1)*step/2;
  let q=t(36,y+11,label+" · L="+s.length,10,P.muted);
  ix.forEach((k,z)=>{let x=start+z*step;q+=r(x-step*.42,y+16,step*.84,28,color(s[k]),idx===k?P.blue:"#c7d5df",6)+t(x,y+35,s[k],15,P.ink,"middle")+t(x,y+55,k,9,P.muted,"middle");if(idx===k)q+=mark(`M ${x-step*.39} ${y+18} H ${x+step*.39} V ${y+42} H ${x-step*.39} Z`,P.blue,2);if(z&&k-ix[z-1]>1)q+=t(x-step/2,y+48,"…",9,P.muted,"middle");});
  return q;
 };
 q+=strip(s1,i,133,"DẢI 1")+strip(s2,j,198,"DẢI 2");
 q+=r(443,141,160,111,"#e7f0f8","#c9dce8",10)+t(523,157,"ĐỐI CHIẾU",11,P.muted,"middle");
 q+=t(523,187,(i===null?"?":s1[i])+" "+(comp===null?"?":comp?"=":"≠")+" "+(j===null?"?":s2[j]),26,P.ink,"middle",800);
 q+=t(523,213,comp===null?"Chờ so":comp?"TRÙNG":"KHÁC",15,comp===null?P.muted:comp?P.teal:P.red,"middle");
 q+=t(523,238,"Đã xử lý "+done+"/"+T,11,P.muted,"middle");
 return q+footer(output!==null?"In "+output+" · số nhịp trùng và khác.":skip>0?"Đã xử lý "+skip+" nhịp giữa (gộp cảnh).":"Chỉ số mỗi dải quay vòng độc lập; dải dài được gộp bằng ….",P.purple);
}
const CK120={
 metric:{key:"same",label:"Số nhịp trùng"},
 preserveRaw:true,
 hook:"Hai mẫu có thể dài khác nhau. Ở mỗi nhịp, lấy phần dư theo độ dài riêng của từng mẫu rồi so hai chữ.",
 concept:[{title:"Nhịp đếm từ 0",text:"T nhịp là 0,1,…,T−1; nhịp 0 dùng chữ đầu cả hai mẫu."},{title:"Vòng của từng dải",text:"Mẫu S1 dài L1, nên nhịp t dùng vị trí t%L1; S2 tương tự với L2. Hai mẫu có độ dài khác vẫn chạy đúng quy luật riêng."},{title:"Trùng hoặc khác",text:"Mỗi nhịp chỉ thuộc một trong hai loại. Đếm same; số nhịp khác bằng T−same."}],
 strategy:[{title:"Đọc mẫu và độ dài",text:"Đọc T cùng hai mẫu in hoa khác rỗng, lấy độ dài L1,L2.",formula:"l1 = len(s1); l2 = len(s2)"},{title:"Lặp từ nhịp 0",text:"Với mỗi t, lấy chỉ số của từng dải bằng phép chia dư rồi so hai ký hiệu.",formula:"i = t % l1; j = t % l2"},{title:"Đếm và in",text:"Nếu hai ký hiệu bằng nhau tăng same; sau T nhịp, tính diff=T−same.",formula:"diff = T - same; print(same, diff)"}],
 python:"T = int(input())\ns1 = input()\ns2 = input()\nl1 = len(s1)\nl2 = len(s2)\nsame = 0\nfor t in range(T):\n    i = t % l1\n    j = t % l2\n    if s1[i] == s2[j]:\n        same += 1\ndiff = T - same\nprint(same, diff)",
 parse(raw){const [a,s1,s2]=lines(raw,3),T=int(a.trim(),1,50000,"T");for(const [s,lab] of [[s1,"S1"],[s2,"S2"]])if(s.length<1||s.length>500||/[^A-Z]/.test(s))throw Error(lab+" phải gồm 1..500 chữ cái in hoa A–Z.");return [T,s1,s2];},
 trace(d){
  if(!Array.isArray(d)||d.length!==3)throw Error("Cần T,S1,S2.");const [T,s1,s2]=d;range(T,1,50000,"T");for(const s of [s1,s2])if(typeof s!=="string"||s.length<1||s.length>500||/[^A-Z]/.test(s))throw Error("Mẫu màu không hợp lệ.");
  const frames=[];let t0=null,i=null,j=null,same=null,diff=null,comp=null,done=0;
  const add=(line,title,detail,vars,extra={})=>frames.push(f(line,title,detail,vars,ledScene(d,{t0,i,j,same,diff,comp,done,...extra})));
  add(3,"Đọc hai mẫu","Có "+T+" nhịp, mẫu S1 và S2 đã đọc.",{T,s1,s2});const l1=s1.length,l2=s2.length;
  add(4,"Độ dài dải 1","L1="+l1+".",{T,l1});add(5,"Độ dài dải 2","L2="+l2+".",{T,l1,l2});same=0;add(6,"Khởi tạo","Chưa xét nhịp nào, same=0.",{T,same});
  let last=-1;
  for(t0=0;t0<T;t0++){
   i=t0%l1;j=null;comp=null;const show=T<=12||t0<4||t0>=T-3,skip=show?t0-last-1:0;
   if(show){add(8,"Chỉ số dải 1 ở nhịp "+t0,(skip>0?"Đã xử lý "+skip+" nhịp giữa (gộp cảnh). ":"")+`${t0}%${l1}=${i}.`,{t:t0,i,same},{skip});last=t0;}
   j=t0%l2;if(show)add(9,"Chỉ số dải 2",`${t0}%${l2}=${j}.`,{t:t0,i,j,same});
   comp=s1[i]===s2[j];if(show)add(10,"So hai ký hiệu",s1[i]+(comp?" = ":" ≠ ")+s2[j]+".",{t:t0,i,j,same});
   if(comp){same++;done=t0+1;if(show)add(11,"Tăng số nhịp trùng","same="+same+".",{t:t0,i,j,same});}else done=t0+1;
  }
  diff=T-same;add(12,"Tính số nhịp khác",`${T}−${same}=${diff}.`,{T,same,diff},{t0:null,i:null,j:null,comp:null});
  const out=same+" "+diff;add(13,"In kết quả","In "+out+".",{same,diff,output:out},{t0:null,i:null,j:null,comp:null,output:out});return {output:out,frames};
 },
 quiz:[{prompt:"Ví dụ RGB và RG: nhịp 0 dùng chỉ số nào ở cả hai dải?",answer:"0",why:"0%3=0, 0%2=0."},{prompt:"Nhịp 2: chỉ số dải 2 là bao nhiêu?",answer:"0",why:"2%2=0, quay về đầu mẫu RG."},{prompt:"Gõ kết quả trùng và khác của 6 nhịp ví dụ 1.",answer:"2 4",why:"Chỉ nhịp0 và1 trùng; bốn nhịp sau khác."}],
 mistake:{wrong:"for t in range(1, T + 1):",why:"Đánh nhịp từ 1 thay vì 0 làm bỏ nhịp đầu và xét nhịp ngoài. T=1,S1=AB,S2=AA: nhịp0 trùng.",input:"1\nAB\nAA",wrongOutput:"0 1"},
 challenge:{input:"7\nAB\nAAB",output:"4 3",why:"Trùng ở nhịp0,4,5,6; khác ở nhịp1,2,3."},
 tests:[test("6\nRGB\nRG","2 4","Ví dụ 1."),test("8\nAB\nAABB","4 4","Ví dụ 2."),test("1\nA\nA","1 0","Nhịp đầu trùng."),test("1\nA\nB","0 1","Nhịp đầu khác."),test("4\nA\nA","4 0","Mẫu một chữ."),test("5\nAB\nAB","5 0","Hai mẫu giống."),test("5\nAB\nBA","0 5","Hai mẫu lệch."),test("5\nA\nAB","3 2","Một mẫu dài1."),test("7\nABC\nA","3 4","Nhịp cuối trùng."),test("50000\nA\nB","0 50000","Biên T.")]
};
function swapScene(s,ds,{i=null,doi=null,done=-1,skip=0,output=null}={}){
 let q=shell("ĐỔI CHỖ CẶP KÝ TỰ · TỪ TRÁI SANG PHẢI","Cặp (0,1), (2,3),… không chồng nhau; nếu lẻ, giữ ký tự cuối",P.blue);
 q+=chip(24,70,180,"ĐỘ DÀI",s.length,P.blue)+chip(215,70,180,"VỊ TRÍ BẮT CẶP",i===null?"—":i,P.purple)+chip(406,70,210,"CẶP ĐÃ ĐỔI",doi===null?"—":doi,P.teal);
 q+=r(24,129,592,137,"#fff","#c7dce5",14);
 let ix;
 if(s.length<=14)ix=Array.from(s,(_,j)=>j);
 else{
   const set=new Set([0,1,2,3,s.length-3,s.length-2,s.length-1]);
   if(i!==null){for(let j=Math.max(0,i-2);j<=Math.min(s.length-1,i+2);j++)set.add(j);}
   ix=[...set].sort((a,b)=>a-b);
 }
 const step=Math.min(43,500/ix.length),start=340-(ix.length-1)*step/2;
 q+=t(36,155,"GỐC",10,P.muted)+t(36,229,"MỚI",10,P.muted);
 ix.forEach((j,k)=>{
  const x=start+k*step,active=i!==null&&(j===i||j===i+1),swapped=j<=done,tail=s.length%2&&j===s.length-1;
  q+=r(x-step*.41,139,step*.82,31,tail?"#fff2d3":"#edf3f9","#c6d7e2",6)+t(x,160,s[j],18,P.ink,"middle");
  q+=r(x-step*.41,214,step*.82,31,tail?"#fff2d3":swapped?"#dcefe3":"#f0f5f8",active?P.blue:"#c6d7e2",6)+t(x,235,ds===null?"?":ds[j],18,swapped?P.teal:P.ink,"middle");
  q+=t(x,260,j,s.length>999?8:10,P.muted,"middle");
  if(k&&j-ix[k-1]>1)q+=t(x-step/2,206,"…",10,P.muted,"middle");
 });
 if(i!==null&&ix.includes(i)&&ix.includes(i+1)){
  const x1=start+ix.indexOf(i)*step,x2=start+ix.indexOf(i+1)*step;
  q+=mark(`M ${x1} 173 L ${x2} 210 M ${x2} 173 L ${x1} 210`,P.purple,2.3);
 }
 q+=t(320,199,skip>0?"Gộp "+skip+" cặp giữa.":s.length>14?"Hiển thị vị trí đại diện.":"Đổi vị trí trong từng cặp.",10,P.muted,"middle");
 return q+footer(output!==null?"Đã đổi "+Math.floor(s.length/2)+" cặp · "+(s.length%2?"ký tự cuối giữ nguyên.":"không có ký tự lẻ."):s.length%2?"Ô vàng cuối đứng yên; các cặp đổi chỗ riêng.":"Mỗi ký tự thuộc đúng một cặp; không đảo ngược toàn xâu.",P.blue);
}
const XK075={
 metric:{key:"doi",label:"Số cặp đã đổi"},
 preserveRaw:true,
 strictOutput:true,
 hook:"Cứ hai vị trí liền nhau tạo một cặp; đổi chỗ cặp đó rồi đi tiếp hai vị trí, không làm ảnh hưởng các cặp khác.",
 concept:[{title:"Chỉ số bắt đầu từ 0",text:"Cặp đầu (0,1), cặp hai (2,3),… Các cặp không chồng nhau."},{title:"Danh sách ký tự",text:"Xâu không sửa trực tiếp được; chuyển sang list để hoán đổi ds[i] và ds[i+1]."},{title:"Ký tự cuối nếu lẻ",text:"Bước nhảy 2, chỉ lặp khi còn đủ hai vị trí. Nếu độ dài lẻ, vị trí cuối không được đổi."}],
 strategy:[{title:"Tạo danh sách",text:"Đọc nguyên xâu chữ thường, chuyển thành danh sách ds và lấy độ dài n.",formula:"ds = list(s); n = len(ds)"},{title:"Đổi từng cặp",text:"Lặp i=0,2,4,... đến n−2, hoán đổi hai phần tử cạnh nhau.",formula:"for i in range(0, n - 1, 2): ds[i], ds[i+1] = ds[i+1], ds[i]"},
 {title:"Nối kết quả",text:"Nối danh sách sau khi đổi, không chèn thêm dấu cách.",formula:"ket_qua = ''.join(ds); print(ket_qua)"}],
 python:"s = input()\nds = list(s)\nn = len(ds)\ndoi = 0\nfor i in range(0, n - 1, 2):\n    ds[i], ds[i + 1] = ds[i + 1], ds[i]\n    doi += 1\nket_qua = ''.join(ds)\nprint(ket_qua)",
 parse(raw){const s=stripTerm(raw);if(s.length<2||s.length>10000||/[^a-z]/.test(s))throw Error("Xâu cần 2..10 000 chữ cái thường a–z, không dấu cách.");return s;},
 trace(s){
  if(typeof s!=="string"||XK075.parse(s)!==s)throw Error("Xâu không hợp lệ.");
  const frames=[];let ds=null,i=null,doi=null,done=-1;
  const add=(line,title,detail,vars,extra={})=>frames.push(f(line,title,detail,vars,swapScene(s,ds,{i,doi,done,...extra})));
  add(1,"Đọc xâu","Đọc xâu dài "+s.length+" ký tự.",{s});ds=Array.from(s);add(2,"Tạo danh sách","Chuyển xâu thành danh sách để đổi vị trí.",s.length<=40?{ds:[...ds]}:{});
  const n=ds.length;add(3,"Đọc độ dài","n="+n+(n%2?", ký tự cuối sẽ giữ nguyên.":" là số chẵn."),{n});doi=0;add(4,"Khởi tạo số cặp","Chưa đổi bất kỳ cặp nào.",{n,doi});
  let last=-2;
  for(i=0;i<n-1;i+=2){
   const a=ds[i],b=ds[i+1];[ds[i],ds[i+1]]=[b,a];done=i+1;const show=n<=24||i<8||i>=n-7,skip=show?(i-last)/2-1:0;
   if(show){add(6,"Đổi cặp ("+i+","+(i+1)+")",(skip>0?"Đã đổi đầy đủ "+skip+" cặp giữa (gộp cảnh). ":"")+a+b+" → "+b+a+".",n<=40?{i,ds:[...ds],doi}:{i,doi},{skip});last=i;}
   doi++;if(show)add(7,"Ghi số cặp đã đổi","doi="+doi+".",{i,doi});
  }
  const ket_qua=ds.join("");add(8,"Ghép danh sách","Nối toàn bộ danh sách không chèn dấu cách.",{ket_qua,doi},{i:null});
  add(9,"In kết quả","In xâu đã đổi cặp.",{doi,output:ket_qua},{i:null,output:ket_qua});return {output:ket_qua,frames};
 },
 quiz:[{prompt:"Ví dụ danang: cặp đầu da đổi thành gì?",answer:"ad",why:"Chữ a sang trái, d sang phải."},{prompt:"Cặp thứ hai na đổi thành gì?",answer:"an",why:"Đổi thứ tự trong cặp thôi."},{prompt:"Gõ xâu kết quả ví dụ 1.",answer:"adangn",why:"Ghép ad, an, gn thành adangn."}],
 mistake:{wrong:"print(s[::-1])",why:"Đảo ngược cả xâu làm đổi vị trí các cặp, trái yêu cầu. Với abcd, đúng badc chứ không phải dcba.",input:"abcd",wrongOutput:"dcba"},
 challenge:{input:"abcdefg",output:"badcfeg",why:"ab→ba, cd→dc, ef→fe; g đứng yên."},
 tests:[test("danang","adangn","Ví dụ 1."),test("haichau","ahciahu","Ví dụ 2."),test("ab","ba","Độ dài nhỏ nhất."),test("abc","bac","Ký tự cuối đứng yên."),test("aa","aa","Cặp giống nhau."),test("aaaa","aaaa","Hai cặp giống."),test("abcde","badce","Độ dài lẻ."),test("azza","zaaz","Hai cặp đảo khác."),test("zzz","zzz","Lẻ và lặp."),test("abcdef","badcfe","Ba cặp.")]
};
const GROUPS=[{a:0,b:4,name:"KHUYA",fill:"#c3c8e8",icon:"☾"},{a:5,b:10,name:"SANG",fill:"#f3d58a",icon:"☀"},{a:11,b:13,name:"TRUA",fill:"#f0c181",icon:"☀"},{a:14,b:17,name:"CHIEU",fill:"#e7b3a5",icon:"◉"},{a:18,b:21,name:"TOI",fill:"#b0c9e6",icon:"☾"},{a:22,b:23,name:"KHUYA",fill:"#c3c8e8",icon:"☾"}];
function timeOfDay(h,{tested=null,ok=null,buoi=null,output=null}={}){
 let q=shell("BUỔI TRONG NGÀY · GIỜ 0 ĐẾN 23","Nhãn theo đúng khoảng giờ quy ước của đề",P.gold);
 q+=chip(24,70,180,"GIỜ H",h,P.blue)+chip(215,70,180,"KHOẢNG ĐANG THỬ",tested===null?"—":tested,P.purple)+chip(406,70,210,"BUỔI",buoi===null?"—":buoi,P.teal);
 q+=r(24,129,592,137,"#fff","#c7dce5",14);
 const x=hour=>40+(hour+.5)*(560/24),left=40,step=560/24;
 q+=t(40,145,"MỖI Ô = MỘT GIỜ",11,P.muted);
 GROUPS.forEach(g=>{
   const gx=left+g.a*step,w=(g.b-g.a+1)*step,sel=buoi===g.name,checking=tested===g.name;
   q+=r(gx,158,w,40,g.fill,sel?P.teal:checking?P.purple:"#fff",5)+t(gx+w/2,181,g.name,w<65?10:13,P.ink,"middle");
   if(checking)q+=mark(`M ${gx+2} 160 H ${gx+w-2} V 196 H ${gx+2} Z`,ok?P.teal:P.purple,2);
 });
 for(let j=0;j<24;j++)q+=t(x(j),212,j,9,P.muted,"middle");
 q+=mark(`M ${x(h)} 151 V 155 M ${x(h)-5} 150 L ${x(h)} 155 L ${x(h)+5} 150`,P.blue,2.7);
 q+=r(Math.min(556,Math.max(40,x(h)-28)),223,56,29,"#e2eef9","#b9d5e6",7)+t(Math.min(584,Math.max(68,x(h))),243,h+"h",15,P.blue,"middle");
 q+=t(320,259,buoi!==null?"Giờ "+h+" thuộc "+buoi+".":ok===null?"Chưa kiểm điều kiện.":ok?"Điều kiện đúng.":"Điều kiện sai, xét tiếp.",11,P.muted,"middle");
 return q+footer(output!==null?"In "+output+" đúng quy ước.":"KHUYA gồm hai đoạn 22–23 và 0–4 quanh nửa đêm.",P.gold);
}
const TG047={
 metric:{key:"h",label:"Giờ hiện tại"},
 hook:"So giờ H với bốn khoảng được quy định. Các giờ còn lại thuộc KHUYA.",
 concept:[{title:"Đồng hồ 24 giờ",text:"H nguyên từ 0 đến 23. Không dùng quy tắc sáng/tối thông thường ngoài quy ước đề."},{title:"Khoảng chứa cả hai đầu",text:"SANG 5..10, TRUA 11..13, CHIEU 14..17, TOI 18..21. Số ở đầu hoặc cuối khoảng vẫn thuộc buổi đó."},{title:"Khuya gồm hai đoạn",text:"Các giờ 0..4 và 22..23 không nằm trong bốn khoảng trên, nên đều là KHUYA."}],
 strategy:[{title:"Xét buổi sáng và trưa",text:"Kiểm tra H trong khoảng 5..10 trước, rồi 11..13.",formula:"if 5 <= h <= 10: buoi = 'SANG'"},{title:"Xét chiều và tối",text:"Nếu chưa đúng, kiểm tra 14..17 và 18..21.",formula:"elif 14 <= h <= 17: buoi = 'CHIEU'"},{title:"Còn lại là khuya",text:"Dùng else cho những giờ còn lại. In nhãn đúng in hoa.",formula:"else: buoi = 'KHUYA'"}],
 python:"h = int(input())\nif 5 <= h <= 10:\n    buoi = 'SANG'\nelif 11 <= h <= 13:\n    buoi = 'TRUA'\nelif 14 <= h <= 17:\n    buoi = 'CHIEU'\nelif 18 <= h <= 21:\n    buoi = 'TOI'\nelse:\n    buoi = 'KHUYA'\nprint(buoi)",
 parse(raw){return int(lines(raw,1)[0].trim(),0,23,"H");},
 trace(h){
  range(h,0,23,"H");const frames=[];let buoi=null;
  frames.push(f(1,"Đọc giờ","H="+h+" giờ.",{h},timeOfDay(h)));
  const rules=[[5,10,"SANG",2],[11,13,"TRUA",4],[14,17,"CHIEU",6],[18,21,"TOI",8]];
  for(const [a,b,name,line] of rules){
   const ok=a<=h&&h<=b;frames.push(f(line,"Xét "+name,`${a} ≤ ${h} ≤ ${b}: ${ok?"đúng":"sai"}.`,{h},timeOfDay(h,{tested:name,ok})));
   if(ok){buoi=name;frames.push(f(line+1,"Chọn "+name,"Gán buoi='"+name+"'.",{h,buoi},timeOfDay(h,{tested:name,ok,buoi})));break;}
  }
  if(buoi===null){frames.push(f(10,"Nhánh còn lại","H không thuộc bốn khoảng trên.",{h},timeOfDay(h,{tested:"KHUYA",ok:true})));buoi="KHUYA";frames.push(f(11,"Chọn KHUYA","Gán buoi='KHUYA'.",{h,buoi},timeOfDay(h,{tested:"KHUYA",ok:true,buoi})));}
  frames.push(f(12,"In nhãn","In "+buoi+".",{h,buoi,output:buoi},timeOfDay(h,{buoi,output:buoi})));return {output:buoi,frames};
 },
 quiz:[{prompt:"Ví dụ H=8, có thỏa 5≤H≤10 không? Gõ YES hoặc NO.",answer:"YES",why:"8 nằm giữa 5 và10."},{prompt:"Buổi sáng kết thúc tại giờ nào theo đề?",answer:"10",why:"Khoảng SANG gồm 5 đến10, cả hai đầu."},{prompt:"Gõ output của ví dụ H=8.",answer:"SANG",why:"8 thuộc buổi sáng."}],
 mistake:{wrong:"if 5 < h < 10:",why:"Dùng dấu < loại nhầm 5 và10. Ví dụ H=5 phải thuộc SANG.",input:"5",wrongOutput:"KHUYA"},
 challenge:{input:"16",output:"CHIEU",why:"16 thuộc khoảng 14..17."},
 tests:[test("8","SANG","Ví dụ 1."),test("23","KHUYA","Ví dụ 2."),test("0","KHUYA","Đầu ngày."),test("4","KHUYA","Cuối đoạn khuya đầu ngày."),test("5","SANG","Đầu sáng."),test("10","SANG","Cuối sáng."),test("11","TRUA","Đầu trưa."),test("13","TRUA","Cuối trưa."),test("14","CHIEU","Đầu chiều."),test("17","CHIEU","Cuối chiều."),test("18","TOI","Đầu tối."),test("21","TOI","Cuối tối."),test("22","KHUYA","Đầu khuya cuối ngày.")]
};
const lessons={CK120,XK075,TG047};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
