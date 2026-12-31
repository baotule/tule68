/* Ba bài gốc Bảng A · SH002, DL001, TT002. 
   Mỗi khung hình là ảnh chụp trạng thái thuật toán sau dòng Python tương ứng.
   Không cần thư viện, không dùng ảnh mạng. */
(function(root){
"use strict";
const lessons={};
const palette={ink:"#16354f",muted:"#4d6781",paper:"#f6fbff",line:"#b7d2e4",blue:"#3168d3",teal:"#087d73",gold:"#be701e",green:"#1c865e",red:"#bd4246"};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"})[c]);
const txt=(x,y,t,{size=20,color=palette.ink,weight=700,align="start"}={})=>
  '<text x="'+x+'" y="'+y+'" text-anchor="'+align+'" fill="'+color+'" font-family="Montserrat, Baloo 2, Arial, sans-serif" font-size="'+size+'" font-weight="'+weight+'">'+esc(t)+'</text>';
const box=(x,y,w,h,fill,stroke="none",r=16,extra="")=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2" '+extra+'/>';
const line=(x1,y1,x2,y2,c,w=2,d="")=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" '+(d?'stroke-dasharray="'+d+'"':"")+'/>';
const bg=(sub,accent)=>{
  let r=box(1,1,638,318,"#edf7fc","#bed8e5",24);
  for(let x=18;x<640;x+=24)r+=line(x,76,x,301,"#dcebf3",0.8);
  for(let y=80;y<301;y+=24)r+=line(12,y,628,y,"#dcebf3",0.8);
  return r+box(24,20,8,28,accent)+txt(44,42,sub,{size:17,color:accent});
};
const chip=(x,y,w,label,value,accent)=>box(x,y,w,54,"#fff","#c8dce9",12)+txt(x+12,y+18,label,{size:12,color:palette.muted})+txt(x+12,y+43,value,{size:String(value).length>10?15:22,color:accent});
const note=(message,accent=palette.blue)=>box(24,268,592,35,"#ffffff","#c8dce9",12)+txt(320,291,message,{align:"middle",size:14,color:accent});
function inputTokens(raw,count){
 if(typeof raw!=="string")throw Error("Dữ liệu phải là văn bản.");
 const t=raw.trim().split(/\s+/);
 if(t.length!==count||t.some(v=>!/^\d+$/.test(v)))throw Error("Cần đúng "+count+" số tự nhiên, cách nhau bằng khoảng trắng.");
 return t.map(Number);
}
function range(x,min,max,label){if(!Number.isSafeInteger(x)||x<min||x>max)throw Error(label+" phải là số nguyên từ "+min+" đến "+max+".");return x;}
function frame(line,title,detail,vars,svg){return {line,title,detail,vars:{...vars},svg};}
const sampleList=a=>a.length<=12?a.join(", "):a.slice(0,6).join(", ")+" … "+a.slice(-3).join(", ");
function oddVisual(n,p,pass){
 let r=bg("GHÉP THẺ SỐ · ĐIỀU KIỆN",palette.blue);
 r+=chip(24,59,180,"Tổng cần tìm",n,palette.blue);
 r+=chip(216,59,180,"N chia hết cho 2?",p===null?"—":p?"Có":"Không",palette.blue);
 r+=chip(408,59,208,"N từ 4 trở lên?",pass===null?"—":n>=4?"Có":"Không",palette.teal);
 let pair=null,message="Chưa kiểm tra điều kiện.";
 if(pass===true){pair=[1,n-1]; message="Hai số lẻ khác nhau, tổng đúng bằng N.";}
 else if(pass===false && n===2){pair=[1,1];message="Tổng đúng nhưng hai thẻ giống nhau.";}
 else if(pass===false && n%2!==0)message="Hai số lẻ chỉ có thể tạo tổng chẵn.";
 else if(pass===false)message="Tổng nhỏ nhất của hai số lẻ khác nhau là 4.";
 else if(p!==null)message=p?"N chẵn; còn phải kiểm tra tổng tối thiểu.":"N lẻ: điều kiện chia hết cho 2 sai.";
 const fills=pass===true?["#c8eedf","#d6e9fb"]:pass===false?["#f8dddd","#f8dddd"]:["#e9f0f5","#e9f0f5"];
 r+=box(136,130,142,104,fills[0],"#90adc5",20)+box(362,130,142,104,fills[1],"#90adc5",20);
 r+=txt(207,180,pair?pair[0]:"?",{align:"middle",size:29})+txt(433,180,pair?pair[1]:"?",{align:"middle",size:pair&&String(pair[1]).length>5?21:29});
 r+=txt(207,215,"Thẻ số lẻ 1",{align:"middle",size:13,color:palette.muted})+txt(433,215,"Thẻ số lẻ 2",{align:"middle",size:13,color:palette.muted})+txt(320,184,"+",{align:"middle",size:37,color:palette.blue});
 return r+note(message,pass===false?palette.red:palette.teal);
}
const SH_TEST=[
 ["8","YES","Chọn 1 + 7 hoặc 3 + 5."],["2","NO","Chỉ có 1 + 1, hai số không khác nhau."],
 ["0","NO","Không có hai số lẻ dương có tổng 0."],["1","NO","N lẻ, nhỏ hơn tổng tối thiểu."],
 ["3","NO","N lẻ."],["4","YES","1 + 3 là cặp nhỏ nhất hợp lệ."],["5","NO","N lẻ."],
 ["6","YES","1 + 5."],["999999","NO","N lẻ ở sát giới hạn."],["1000000","YES","1 + 999999."],
 ["100","YES","1 + 99."]
];
lessons.SH002={
 hook:"Một cặp thẻ chỉ hợp lệ khi cả hai đều lẻ, khác nhau và ghép đúng tổng.",
 concept:[
  {title:"Hai thẻ lẻ",text:"Các số tự nhiên lẻ: 1, 3, 5, 7,… Hai số được chọn phải khác nhau."},
  {title:"Tổng chẵn",text:"Ghép hai số lẻ luôn được số chẵn. Vì vậy N lẻ chắc chắn không làm được."},
  {title:"Ngưỡng nhỏ nhất",text:"1 và 3 là hai số lẻ nhỏ nhất khác nhau. Tổng nhỏ nhất là 4."}
 ],
 strategy:[
  {title:"Kiểm tra chẵn",text:"Số dư khi chia N cho 2 phải bằng 0.",formula:"chan = N % 2 == 0"},
  {title:"Kiểm tra tổng tối thiểu",text:"N cũng phải từ 4 trở lên, nếu không hai thẻ lẻ khác nhau không thể đủ điều kiện.",formula:"N >= 4"},
  {title:"Kết luận",text:"Hai điều kiện phải đúng đồng thời. Với N chẵn và từ 4, luôn có cặp 1 và N−1.",formula:"chan and N >= 4"}
 ],
 python:"n = int(input())\nchan = n % 2 == 0\nhop_le = chan and n >= 4\nprint('YES' if hop_le else 'NO')",
 parse(raw){return range(inputTokens(raw,1)[0],0,1000000,"N");},
 trace(n){
  range(n,0,1000000,"N");const f=[],p=n%2===0,pass=p&&n>=4,out=pass?"YES":"NO";
  f.push(frame(1,"Nhập tổng","Đọc N = "+n+". Chưa ghép thẻ.",{n},oddVisual(n,null,null)));
  f.push(frame(2,"Kiểm tra chẵn",n+" % 2 = "+n%2+"; điều kiện chẵn "+(p?"đúng.":"sai."),{n,chan:p},oddVisual(n,p,null)));
  f.push(frame(3,"Kết hợp điều kiện","N "+(n>=4?"từ 4 trở lên":"nhỏ hơn 4")+". "+(pass?"Cặp chứng minh: 1 + "+(n-1)+" = "+n+".":"Không thể ghép hai số lẻ khác nhau."),{n,chan:p,hop_le:pass},oddVisual(n,p,pass)));
  f.push(frame(4,"In kết quả","In "+out+" đúng như đề yêu cầu.",{n,chan:p,hop_le:pass,output:out},oddVisual(n,p,pass)));
  return {output:out,frames:f};
 },
 quiz:[
  {prompt:"Với N = 8, số dư 8 % 2 bằng bao nhiêu?",answer:"0",why:"8 chia 2 được 4, dư 0, nên 8 là số chẵn."},
  {prompt:"Hai số lẻ nhỏ nhất khác nhau có tổng bằng bao nhiêu?",answer:"4",why:"1 + 3 = 4. Không thể chọn 1 và 1 vì chúng giống nhau."},
  {prompt:"N = 8 có thỏa cả hai điều kiện không? Gõ YES hoặc NO.",answer:"YES",why:"8 là số chẵn và 8 ≥ 4. Chọn 1 + 7 được tổng 8."}
 ],
 mistake:{wrong:"print('YES' if n % 2 == 0 else 'NO')",why:"Chỉ kiểm tra chẵn, bỏ sót điều kiện khác nhau của hai thẻ; N = 2 chỉ có cặp 1 + 1.",input:"2",wrongOutput:"YES"},
 challenge:{input:"14",output:"YES",why:"14 là số chẵn ≥ 4: có cặp 1 + 13, ngoài ra còn 3 + 11 hoặc 5 + 9."},
 tests:SH_TEST.map(([input,output,why])=>({input,output,why}))
};
function scoresVisual(a,{cursor=-1,phase="input",hi=null,lo=null,count=null,scanned=-1}={}){
 let r=bg("BẢNG ĐIỂM MẪU · CỰC TRỊ",palette.teal);
 r+=chip(24,59,180,"Điểm cao nhất",hi===null?"—":hi,palette.blue);
 r+=chip(216,59,180,"Điểm thấp nhất",lo===null?"—":lo,palette.teal);
 r+=chip(408,59,208,"Số điểm lớn nhất",count===null?"—":count,palette.gold);
 const maxAll=Math.max(1,...a);
 // Chỉ vẽ tối đa 12 cột; các điểm thực sự bị lược ghi rõ khoảng chỉ số.
 let inds;
 if(a.length<=12)inds=a.map((_,i)=>i);
 else {
   const seen=new Set([...Array(5).keys(),...Array(3).keys()].slice(0,5));
   for(let j=Math.max(0,cursor-1);j<=Math.min(a.length-1,cursor+1);j++)seen.add(j);
   for(let j=a.length-3;j<a.length;j++)seen.add(j);
   inds=[...seen].sort((a,b)=>a-b);
 }
 const w=Math.min(43,Math.floor(555/inds.length)-6),gap=Math.min(58,570/inds.length),x0=320-(inds.length-1)*gap/2;
 r+=line(35,239,604,239,"#8fb5c8",2);
 inds.forEach((i,j)=>{
   let x=x0+j*gap,bh=a[i]===0?0:Math.max(3,97*a[i]/maxAll),shown=phase==="input"||i<=scanned,active=i===cursor;
   let color=active?"#2c77d1":shown&&hi!==null&&a[i]===hi&&(phase==="count"||phase==="done")?"#e4a94e":shown?"#83c8ba":"#bcceda";
   if(active)r+=box(x-w/2-5,124,w+10,139,"#dcebfb","#669beb",9);
   r+=bh?box(x-w/2,239-bh,w,bh,color,"none",5):line(x-w/2,239,x+w/2,239,color,4);
   r+=txt(x,Math.max(128,231-bh),a[i],{align:"middle",size:String(a[i]).length>3?12:15,color:palette.ink});
   r+=txt(x,258,"#"+(i+1),{align:"middle",size:String(i+1).length>3?10:12,color:palette.muted});
   if(j&&i-inds[j-1]>1)r+=txt(x-gap/2,252,"…",{align:"middle",size:13,color:palette.muted});
 });
 let message=phase==="input"?"Biểu đồ điểm: dữ liệu giả lập.":phase==="scan"?"Đang cập nhật điểm cao nhất và thấp nhất.":phase==="count"?"Đang đếm những điểm bằng điểm cao nhất.":"Ba số kết quả ở đúng thứ tự của đề.";
 if(a.length>12)message+=" Chỉ vẽ "+inds.length+"/"+a.length+" cột.";
 return r+note(message,palette.teal);
}
const DL_TEST=[
 ["5\n8 10 7 10 9","10 7 2","Hai bạn đạt điểm 10."],
 ["4\n6 6 6 6","6 6 4","Tất cả điểm giống nhau; cả bốn đạt điểm cao nhất."],
 ["1\n0","0 0 1","Chỉ một điểm bằng 0."],
 ["1\n1000","1000 1000 1","Chỉ một điểm ở giới hạn trên."],
 ["5\n0 1 2 3 4","4 0 1","Điểm min ở đầu, max ở cuối."],
 ["5\n4 3 2 1 0","4 0 1","Điểm max ở đầu, min ở cuối."],
 ["6\n8 2 8 0 8 4","8 0 3","Ba điểm cao nhất xen kẽ."],
 ["3\n0 0 0","0 0 3","Tất cả bằng 0."],
 ["3\n1000 0 1000","1000 0 2","Biên trên và dưới."],
 ["5\n21 24 25 25 25","25 21 3","Ba điểm max ở cuối."],
 ["10\n9 9 8 9 7 8 9 9 1 0","9 0 5","Năm điểm max không liên tiếp."]
];
lessons.DL001={
 hook:"Từ một dãy điểm, tìm đỉnh cao nhất, thấp nhất và đếm số lần chạm đỉnh.",
 concept:[
  {title:"Điểm mốc đầu tiên",text:"Khởi tạo điểm cao nhất và thấp nhất bằng chính điểm đầu tiên. Không mặc định thấp nhất bằng 0."},
  {title:"Duyệt tìm hai cực trị",text:"Mỗi khi đọc một điểm, cập nhật mốc cao nhất hoặc thấp nhất nếu điểm mới vượt mốc."},
  {title:"Duyệt đếm",text:"Sau khi biết mức điểm cao nhất của cả danh sách, đếm các điểm bằng đúng giá trị ấy."}
 ],
 strategy:[
  {title:"Khởi tạo hai mốc",text:"Lấy điểm đầu tiên làm điểm mốc. Hai mốc có thể thay đổi trong lần duyệt đầu.",formula:"lon = nho = diem[0]"},
  {title:"Cập nhật cao và thấp",text:"Duyệt các điểm. Nếu điểm mới cao hơn lon thì thay lon; nếu nhỏ hơn nho thì thay nho.",formula:"lon = max(lon, d); nho = min(nho, d)"},
  {title:"Đếm và in",text:"Duyệt lần thứ hai, đếm mỗi điểm bằng lon. In đúng ba số cao nhất, thấp nhất, số lần cao nhất.",formula:"if d == lon: dem += 1"}
 ],
 python:"n = int(input())\ndiem = list(map(int, input().split()))\nlon = nho = diem[0]\nfor i, d in enumerate(diem, 1):\n    lon = max(lon, d)\n    nho = min(nho, d)\ndem = 0\nfor i, d in enumerate(diem, 1):\n    if d == lon:\n        dem += 1\nprint(lon, nho, dem)",
 parse(raw){
   if(typeof raw!=="string")throw Error("Dữ liệu phải là văn bản.");
   const lines=raw.trim().split(/\r\n?|\n/);
   if(lines.length!==2)throw Error("Cần đúng 2 dòng: N ở dòng 1, dãy điểm ở dòng 2.");
   const n=range(inputTokens(lines[0],1)[0],1,10000,"N");
   const nums=inputTokens(lines[1],n);
   nums.forEach((x,i)=>range(x,0,1000,"Điểm thứ "+(i+1)));return nums;
 },
 trace(a){
  if(!Array.isArray(a))throw Error("Phải nhập danh sách điểm.");
  range(a.length,1,10000,"N");a.forEach((x,i)=>range(x,0,1000,"Điểm thứ "+(i+1)));
  const n=a.length,f=[];
  f.push(frame(1,"Đọc số học sinh","Có "+n+" điểm cần thống kê.",{n},bg("BẢNG ĐIỂM MẪU · CỰC TRỊ",palette.teal)+chip(24,59,200,"Số lượng điểm",n,palette.blue)+note("Chưa đọc dãy điểm.")));
  f.push(frame(2,"Đọc dãy điểm","Đọc lần lượt "+n+" điểm.",{n,diem:sampleList(a)},scoresVisual(a)));
  let hi=a[0],lo=a[0],dem=0;
  f.push(frame(3,"Khởi tạo mốc","Cả hai mốc đều bằng điểm đầu tiên: "+a[0]+".",{n,lon:hi,nho:lo},scoresVisual(a,{phase:"scan",cursor:0,hi,lo,scanned:0})));
  const show=i=>n<=12||i<5||i>=n-3;
  for(let i=0;i<n;i++){
   let oldHi=hi,oldLo=lo;
   if(show(i))f.push(frame(4,"Đọc điểm số "+(i+1),(n>12&&i===n-3?"Đã xử lý đầy đủ "+(n-8)+" lượt giữa (không vẽ riêng từng lượt); ":"")+"Đọc d = "+a[i]+". Hai mốc vẫn là "+hi+" và "+lo+".",{lon:hi,nho:lo,d:a[i],i:i+1},scoresVisual(a,{phase:"scan",cursor:i,hi,lo,scanned:i-1})));
   hi=Math.max(hi,a[i]);
   if(show(i))f.push(frame(5,"Cập nhật mốc cao","max("+oldHi+", "+a[i]+") = "+hi+".",{lon:hi,nho:lo,d:a[i],i:i+1},scoresVisual(a,{phase:"scan",cursor:i,hi,lo,scanned:i})));
   lo=Math.min(lo,a[i]);
   if(show(i))f.push(frame(6,"Cập nhật mốc thấp","min("+oldLo+", "+a[i]+") = "+lo+".",{lon:hi,nho:lo,d:a[i],i:i+1},scoresVisual(a,{phase:"scan",cursor:i,hi,lo,scanned:i})));
  }
  f.push(frame(7,"Bắt đầu đếm","Đã biết max = "+hi+" và min = "+lo+". Đặt bộ đếm bằng 0.",{lon:hi,nho:lo,dem},scoresVisual(a,{phase:"count",hi,lo,count:dem,scanned:-1})));
  for(let i=0;i<n;i++){
   let match=a[i]===hi;
   if(show(i))f.push(frame(8,"Xét điểm số "+(i+1),(n>12&&i===n-3?"Đã xử lý đầy đủ "+(n-8)+" lượt giữa (không vẽ riêng từng lượt); ":"")+"Đọc d = "+a[i]+", bộ đếm hiện có "+dem+".",{lon:hi,nho:lo,d:a[i],dem,i:i+1},scoresVisual(a,{phase:"count",cursor:i,hi,lo,count:dem,scanned:i-1})));
   if(show(i))f.push(frame(9,"So sánh với đỉnh","Điểm "+a[i]+(match?" bằng ":" khác ")+hi+". "+(match?"Chạy dòng 10.":"Bỏ qua dòng 10."),{lon:hi,nho:lo,d:a[i],dem,i:i+1},scoresVisual(a,{phase:"count",cursor:i,hi,lo,count:dem,scanned:match?i-1:i})));
   if(match){dem++;if(show(i))f.push(frame(10,"Tăng bộ đếm","Đã đếm thêm 1 điểm ở mức cao nhất. Bộ đếm = "+dem+".",{lon:hi,nho:lo,d:a[i],dem,i:i+1},scoresVisual(a,{phase:"count",cursor:i,hi,lo,count:dem,scanned:i})));}
  }
  const out=hi+" "+lo+" "+dem;
  f.push(frame(11,"In kết quả","In cao nhất, thấp nhất, số điểm cao nhất: "+out+".",{lon:hi,nho:lo,dem,output:out},scoresVisual(a,{phase:"done",hi,lo,count:dem,scanned:n-1})));
  return {output:out,frames:f};
 },
 quiz:[
  {prompt:"Dãy 8 10 7 10 9 có bao nhiêu điểm?",answer:"5",why:"Dãy có 5 phần tử, tương ứng 5 bạn."},
  {prompt:"Điểm cao nhất trong dãy là bao nhiêu?",answer:"10",why:"Sau khi duyệt hết dãy, mốc cao nhất là 10."},
  {prompt:"Gõ ba số cao nhất, thấp nhất, số điểm cao nhất theo đúng thứ tự.",answer:"10 7 2",why:"Điểm 10 xuất hiện 2 lần; mốc thấp nhất là 7."}
 ],
 mistake:{wrong:"nho = 0\nfor d in diem:\n    nho = min(nho, d)",why:"Điểm đều không âm; nếu khởi tạo nho = 0 thì không bao giờ cập nhật được min dương. Với dãy 8 10 7 10 9, min thật là 7.",input:"5\n8 10 7 10 9",wrongOutput:"10 0 2"},
 challenge:{input:"6\n12 9 12 0 8 12",output:"12 0 3",why:"Có 3 điểm 12 (vị trí 1, 3, 6); thấp nhất bằng 0."},
 tests:DL_TEST.map(([input,output,why])=>({input,output,why}))
};
function book(x,y,w,h,free=false){
 const c=free?"#efba57":"#6d9adf",stroke=free?"#c28a27":"#3e6fb9";
 return box(x+3,y+3,w,h,"#d1dce4","none",6)+box(x,y,w,h,c,stroke,6)+line(x+7,y+4,x+7,y+h-4,free?"#f9e4a9":"#d7e8ff",3)+line(x+12,y+9,x+w-6,y+9,free?"#fae6b7":"#d5e8ff",2);
}
function notebookVisual(n,k,{group=null,gift=null,rem=null,paid=null}={}){
 let r=bg("GÓI VỞ · CHIA THÀNH NHÓM",palette.gold);
 r+=chip(24,59,180,"Vở cần mang về",n,palette.blue)+chip(216,59,180,"Mỗi gói đủ",group===null?"—":group,palette.teal)+chip(408,59,208,"Số quyển được tặng",gift===null?"—":gift,palette.gold);
 const reps=gift===null?1:Math.min(3,gift);
 if(group===null){
   r+=box(80,132,480,118,"#fff9e8","#e6cf99",20)+txt(320,175,"Mua "+k+" · Tặng 1",{align:"middle",size:24,color:palette.gold})+txt(320,209,"Tính số quyển trong một gói.",{align:"middle",size:15,color:palette.muted});
 }else{
   const left=gift===null?245:34,stride=gift===null?0:145;
   for(let j=0;j<reps;j++){
    let x=left+j*stride;
    r+=box(x,132,134,110,"#fffaf0","#dec995",15);
    if(k<=4){
     let bw=Math.min(22,Math.floor(113/(k+1))-3);
     let xB=x+67-(k+1)*(bw+3)/2;
     for(let i=0;i<k+1;i++)r+=book(xB+i*(bw+3),150,bw,48,i===k);
    }else{
     r+=book(x+13,151,65,46)+book(x+88,151,30,46,true);
     r+=txt(x+45,180,k,{align:"middle",size:String(k).length>4?13:17,color:"#fff"});
     r+=txt(x+103,180,"1",{align:"middle",size:16,color:palette.ink});
    }
    r+=txt(x+67,220,gift===null?"Một gói đủ":"Gói "+(j+1),{align:"middle",size:14,color:palette.muted});
   }
   if(gift!==null){
    if(gift>3)r+=txt(477,186,"…",{align:"middle",size:25,color:palette.gold});
    if(gift===0)r+=box(34,132,410,110,"#fff9e9","#dfcda0",15)+txt(239,175,"Chưa đủ một nhóm",{align:"middle",size:23,color:palette.gold})+txt(239,208,"N nhỏ hơn số quyển của một gói.",{align:"middle",size:14,color:palette.muted});
    if(rem!==null){r+=box(492,132,124,110,"#e5f3fc","#b9d7e7",15)+txt(554,155,"Vở lẻ",{align:"middle",size:13,color:palette.muted})+txt(554,192,rem,{align:"middle",size:String(rem).length>5?20:29,color:palette.blue})+txt(554,218,"Trả tiền",{align:"middle",size:13,color:palette.muted});}
   }
 }
 let msg=group===null?"Gói khuyến mãi gồm vở mua và một vở tặng.":gift===null?"Mỗi gói có "+k+" quyển trả tiền và 1 quyển tặng.":gift>3?"Vẽ 3/"+gift+" gói đủ (các gói còn lại được gộp).":"Có "+gift+" gói trọn vẹn.";
 if(paid!==null)msg="Trả tiền "+paid+" · Tặng "+gift+" · Tổng "+n;
 return r+note(msg,palette.gold);
}
const TT_TEST=[
 ["10 3","8 2","Có 2 gói 4 quyển, dư 2 quyển phải mua."],
 ["17 4","14 3","Có 3 gói 5 quyển, dư 2 quyển trả tiền."],
 ["1 1","1 0","Không đủ nhóm 2 quyển."],["2 1","1 1","Một nhóm mua một tặng một."],
 ["3 3","3 0","Chưa đủ nhóm 4 quyển."],["4 3","3 1","Vừa đủ một nhóm 4 quyển."],
 ["8 3","6 2","Vừa đủ hai nhóm, không dư."],["7 3","6 1","Một nhóm đủ, dư 3 quyển."],
 ["1000000 1","500000 500000","Biên lớn, mỗi nhóm 2 quyển."],
 ["1000000 1000000","1000000 0","Không đủ nhóm 1000001 quyển."],
 ["1000000 499999","999998 2","Hai nhóm 500000 quyển, không dư."]
];
lessons.TT002={
 hook:"Tìm số gói khuyến mãi đủ trước, rồi tính số vở phải trả tiền và vở được tặng.",
 concept:[
  {title:"Một gói đủ",text:"Mỗi nhóm K + 1 quyển mang về gồm K quyển trả tiền và đúng 1 quyển được tặng."},
  {title:"Gói trọn và vở lẻ",text:"Chia N cho K + 1. Mỗi thương nguyên ứng với một gói; phần dư là vở lẻ phải trả tiền."},
  {title:"Tổng không đổi",text:"Tổng số vở trả tiền và vở được tặng luôn phải đúng N, không mua dư."}
 ],
 strategy:[
  {title:"Số quyển trong gói",text:"Cần trả tiền K quyển để nhận thêm một quyển tặng.",formula:"bo = K + 1"},
  {title:"Đếm gói trọn",text:"Mỗi gói trọn tạo đúng một quyển tặng. Phần vở lẻ không được tặng.",formula:"tang = N // bo; le = N % bo"},
  {title:"Số vở trả tiền",text:"Để có đúng N quyển và nhận tối đa số tặng, cần trả tiền số còn lại.",formula:"tra = N - tang"}
 ],
 python:"n, k = map(int, input().split())\nbo = k + 1\ntang = n // bo\nle = n % bo\ntra = n - tang\nprint(tra, tang)",
 parse(raw){if(typeof raw!=="string"||/[\r\n]/.test(raw.trim()))throw Error("Cần đúng một dòng gồm N và K.");const [n,k]=inputTokens(raw,2);return [range(n,1,1000000,"N"),range(k,1,1000000,"K")];},
 trace(d){
  if(!Array.isArray(d)||d.length!==2)throw Error("Cần nhập N, K.");
  const [n,k]=d;range(n,1,1000000,"N");range(k,1,1000000,"K");
  const f=[],bo=k+1,tang=Math.floor(n/bo),le=n%bo,tra=n-tang,out=tra+" "+tang;
  f.push(frame(1,"Nhập dữ liệu","Cần mang về "+n+" quyển; mua "+k+" tặng 1.",{n,k},notebookVisual(n,k)));
  f.push(frame(2,"Tạo một nhóm","Mỗi gói đủ có "+k+" + 1 = "+bo+" quyển.",{n,k,bo},notebookVisual(n,k,{group:bo})));
  f.push(frame(3,"Đếm số gói đủ",n+" // "+bo+" = "+tang+". Mỗi gói tặng 1 quyển nên được tặng "+tang+" quyển.",{n,k,bo,tang},notebookVisual(n,k,{group:bo,gift:tang})));
  f.push(frame(4,"Tìm vở lẻ",n+" % "+bo+" = "+le+" quyển lẻ. Phần này phải trả tiền hoàn toàn.",{n,k,bo,tang,le},notebookVisual(n,k,{group:bo,gift:tang,rem:le})));
  f.push(frame(5,"Tính vở phải mua",n+" − "+tang+" = "+tra+" quyển phải trả tiền. Tổng vẫn là "+n+".",{n,k,bo,tang,le,tra},notebookVisual(n,k,{group:bo,gift:tang,rem:le,paid:tra})));
  f.push(frame(6,"In kết quả","In "+out+": số trả tiền trước, số được tặng sau.",{n,k,bo,tang,le,tra,output:out},notebookVisual(n,k,{group:bo,gift:tang,rem:le,paid:tra})));
  return {output:out,frames:f};
 },
 quiz:[
  {prompt:"Với N = 10, K = 3, một gói đủ có bao nhiêu quyển?",answer:"4",why:"Mua 3 quyển và có 1 quyển tặng; 3 + 1 = 4."},
  {prompt:"Có bao nhiêu gói đủ trong 10 quyển?",answer:"2",why:"10 // 4 = 2, còn 2 quyển lẻ."},
  {prompt:"Gõ hai số: vở trả tiền, vở được tặng.",answer:"8 2",why:"2 gói được tặng 2 quyển. Cần trả tiền 10 − 2 = 8 quyển."}
 ],
 mistake:{wrong:"tang = n % (k + 1)\ntra = n - tang",why:"Số dư là số quyển lẻ phải trả tiền, không phải số gói. Với 7 quyển, mua 3 tặng 1, 7 % 4 = 3 nhưng chỉ một gói đủ.",input:"7 3",wrongOutput:"4 3"},
 challenge:{input:"23 5",output:"20 3",why:"Mỗi gói 6 quyển. Có 3 gói đủ với 3 quyển tặng; dư 5 quyển trả tiền. Tổng trả tiền 23 − 3 = 20."},
 tests:TT_TEST.map(([input,output,why])=>({input,output,why}))
};
if(typeof module==="object"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
