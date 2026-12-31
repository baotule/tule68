/* Trang 7: XK005, CK011, MP006. SVG từ biến thật, gộp minh bạch,
   không dùng dữ liệu cá nhân hoặc mô phỏng chạy phối hợp. */
(function(root){
"use strict";
const P={ink:"#173b54",muted:"#46697d",blue:"#2d67bc",teal:"#13796a",gold:"#a76825",red:"#a43f53",purple:"#76509c"};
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
const clip=(s,max=28)=>s.length<=max?s:s.slice(0,Math.floor(max*0.7))+"…"+s.slice(-Math.floor(max*0.25));
function range(n,min,max,label){if(!Number.isSafeInteger(n)||n<min||n>max)throw Error(label+" phải từ "+min+" đến "+max+".");return n;}
function lineNoEnd(raw){if(typeof raw!=="string")throw Error("Dữ liệu phải là văn bản.");return raw.endsWith("\r\n")?raw.slice(0,-2):raw.endsWith("\n")||raw.endsWith("\r")?raw.slice(0,-1):raw;}
function lines(raw,n){const arr=lineNoEnd(raw).split(/\r\n?|\n/);if(arr.length!==n)throw Error("Nhập đúng "+n+" dòng dữ liệu.");return arr.map(s=>s.trim());}
function tokens(raw,n){const a=raw.trim().split(/\s+/);if(a.length!==n)throw Error("Cần đúng "+n+" số trên dòng.");return a;}
function integer(s,min,max,label){if(!/^\d+$/.test(s))throw Error(label+" phải là số nguyên.");return range(Number(s),min,max,label);}
function nameScene(s,{tu=null,so_tu=null,i=-1,w=null,chuan=null,moi=[],ket_qua=null,skipped=0,output=null}={}){
 let q=shell("CHUẨN HÓA HỌ TÊN · THẺ TÊN MẪU","Tên giả dùng để luyện tập; không nhập danh sách học sinh thật",P.purple);
 q+=chip(24,70,180,"ĐỘ DÀI RAW",s.length,P.blue)+chip(215,70,180,"SỐ TỪ",so_tu===null?"—":so_tu,P.teal)+chip(406,70,210,"TỪ ĐÃ CHUẨN",tu===null?"—":moi.length,P.gold);
 q+=r(24,129,592,137,"#fff","#c7dce5",14);
 let raw=s.replace(/ /g,"·");raw=clip(raw,48);
 q+=r(36,140,568,32,"#f6edf8","#d9c9e3",8)+t(47,153,"RAW · dấu · biểu thị khoảng trắng",10,P.muted)+t(47,166,raw,raw.length>36?10:12,P.purple);
 if(tu===null)q+=t(320,224,"Chưa tách các từ. Dấu cách đầu/cuối vẫn còn.",15,P.muted,"middle");
 else{
  let ix;
  if(tu.length<=5)ix=tu.map((_,j)=>j);
  else{
   const set=new Set([0,1,tu.length-1]);
   if(i>=0){set.add(i);if(i+1<tu.length)set.add(i+1);}
   ix=[...set].sort((a,b)=>a-b);
  }
  const d=Math.min(115,550/ix.length),start=320-(ix.length-1)*d/2;
  ix.forEach((j,k)=>{const x=start+k*d,done=j<moi.length,active=j===i,ww=d*.87;
   q+=r(x-ww/2,180,ww,28,active?"#e0ecf9":"#f4f7fa",active?P.blue:"#cbdae4",7)+t(x,198,clip(tu[j],12),tu[j].length>9?11:14,P.ink,"middle");
   const text=done?moi[j]:active&&chuan!==null?chuan:"—";
   q+=r(x-ww/2,218,ww,27,done?"#ddf0e3":active&&chuan!==null?"#e8f2ed":"#f4f7fa",done?P.teal:"#cbdae4",7)+t(x,235,clip(text,12),text.length>9?11:14,done?P.teal:P.muted,"middle");
   if(active&&chuan!==null)q+=mark(`M ${x} 209 V215`,P.teal,2.4);
   if(k&&j-ix[k-1]>1)q+=t(x-d/2,216,"…",12,P.muted,"middle");
  });
  q+=t(320,260,skipped>0?"Gộp "+skipped+" từ giữa; danh sách kết quả đã cập nhật đủ.":tu.length>5?"Hiển thị "+ix.length+"/"+tu.length+" từ · mỗi từ dài được rút gọn bằng dấu …":"Hàng trên: từ đã tách · hàng dưới: từ đã chuẩn.",10,P.muted,"middle");
 }
 return q+footer(ket_qua!==null?"Kết quả: "+clip(ket_qua,40)+(ket_qua.length>40?" (rút gọn)":""):w!==null&&chuan!==null?"Đổi "+clip(w,20)+" → "+clip(chuan,20)+".": "Tách bằng split(), chuẩn từng từ rồi nối bằng một dấu cách.",P.purple);
}
const XK005={
 metric:{key:"so_tu",label:"Số từ"},
 preserveRaw:true,
 strictOutput:true,
 hook:"Giữ nguyên xâu ban đầu để thấy dấu cách thừa; tách, sửa chữ rồi nối thành thẻ tên gọn gàng.",
 concept:[{title:"Đúng một dòng ASCII",text:"Xâu chỉ gồm chữ cái tiếng Anh và dấu cách thường; không có tab, dấu tiếng Việt hay số. Dùng tên giả để luyện tập, không dùng họ tên thật."},{title:"Bỏ dấu cách thừa",text:"split() tách xâu thành các từ không rỗng, tự bỏ dấu cách đầu, cuối và nhiều dấu cách liên tiếp ở giữa."},{title:"Chuẩn từng từ",text:"Chữ đầu mỗi từ viết hoa, phần còn lại viết thường. Nối các từ bằng đúng một dấu cách."}],
 strategy:[{title:"Tách danh sách từ",text:"Dùng input() đọc nguyên dòng để thấy dấu cách ban đầu, rồi split() tách các từ.",formula:"s = input(); tu = s.split()"},{title:"Đổi từng từ",text:"Chữ đầu w[0] viết hoa và phần còn lại w[1:] viết thường. Lưu từng từ mới.",formula:"chuan = w[0].upper() + w[1:].lower()"},{title:"Nối một dấu cách",text:"Dùng chuỗi một dấu cách nối danh sách từ mới rồi in.",formula:"ket_qua = ' '.join(moi)"}],
 python:"s = input()\ntu = s.split()\nso_tu = len(tu)\nmoi = []\nfor i in range(so_tu):\n    w = tu[i]\n    chuan = w[0].upper() + w[1:].lower()\n    moi.append(chuan)\nket_qua = ' '.join(moi)\nprint(ket_qua)",
 parse(raw){const s=lineNoEnd(raw);if(s.length<1||s.length>1000)throw Error("Độ dài dòng gốc phải từ 1 đến 1000 ký tự.");if(/[^A-Za-z ]/.test(s)||!/[A-Za-z]/.test(s))throw Error("Chỉ dùng chữ cái A–Z, a–z và dấu cách thường; phải có ít nhất một chữ cái.");return s;},
 trace(s){
  if(typeof s!=="string"||XK005.parse(s)!==s)throw Error("Xâu tên mẫu không hợp lệ.");
  const frames=[],moi=[];let tu=null,so_tu=null,i=-1,w=null,chuan=null,ket_qua=null;
  const add=(line,title,detail,vars,extra={})=>frames.push(f(line,title,detail,vars,nameScene(s,{tu,so_tu,i,w,chuan,moi:[...moi],ket_qua,...extra})));
  add(1,"Đọc nguyên dòng","Dòng gốc có "+s.length+" ký tự kể cả dấu cách.",{s});
  tu=s.trim().split(/ +/);add(2,"Tách từ","Tách bằng split(), loại các khoảng trắng thừa.",{tu:[...tu]});
  so_tu=tu.length;add(3,"Đếm số từ","Có "+so_tu+" từ không rỗng.",{tu:[...tu],so_tu});
  add(4,"Tạo danh sách kết quả","Ban đầu danh sách từ chuẩn đang rỗng.",{so_tu,moi:[]});
  let last=-1;
  for(i=0;i<so_tu;i++){
   w=tu[i];chuan=null;const show=so_tu<=12||i<4||i>=so_tu-3,skipped=show?i-last-1:0;
   if(show){add(6,"Đọc từ "+(i+1),(skipped>0?"Đã chuẩn đủ "+skipped+" từ ở giữa (gộp cảnh). ":"")+"Từ đang đọc: "+clip(w,30)+".",{so_tu,i,w,moi:[...moi]},{skipped});last=i;}
   chuan=w[0].toUpperCase()+w.slice(1).toLowerCase();
   if(show)add(7,"Chuẩn hóa chữ cái","Viết hoa chữ đầu, viết thường phần còn lại.",{so_tu,i,w,chuan,moi:[...moi]});
   moi.push(chuan);
   if(show)add(8,"Thêm vào danh sách","Đã chuẩn "+moi.length+"/"+so_tu+" từ.",{so_tu,i,w,chuan,moi:[...moi]});
  }
  ket_qua=moi.join(" ");add(9,"Nối các từ","Nối các từ bằng đúng một dấu cách, không thêm dấu cách đầu/cuối.",{so_tu,moi:[...moi],ket_qua},{i:-1});
  add(10,"In họ tên mẫu","In dòng đã chuẩn hóa.",{so_tu,ket_qua,output:ket_qua},{i:-1,output:ket_qua});
  return {output:ket_qua,frames};
 },
 quiz:[{prompt:"Ví dụ 1 nguyen   minh   QUAN có bao nhiêu từ sau split()?",answer:"3",why:"Các dấu cách thừa không tạo từ rỗng: còn nguyen, minh, QUAN."},{prompt:"Từ QUAN sau khi chuẩn hóa thành gì?",answer:"Quan",why:"Q viết hoa; UAN chuyển thành uan."},{prompt:"Gõ dòng tên mẫu chuẩn của ví dụ 1.",answer:"Nguyen Minh Quan",why:"Mỗi từ viết hoa chữ đầu; nối bằng đúng một dấu cách."}],
 mistake:{wrong:"print(s.title())",why:"title() chỉ sửa chữ, không xóa nhiều dấu cách giữa các từ và dấu cách đầu/cuối.",input:"  aN   bINH  ",wrongOutput:"  An   Binh  "},
 challenge:{input:"  mAI   tHU  ",output:"Mai Thu",why:"Bỏ dấu cách đầu/cuối và giữa, viết chuẩn từng từ; đây là tên mẫu giả."},
 tests:[test("nguyen   minh   QUAN","Nguyen Minh Quan","Ví dụ 1."),test("tRAN   thi  thu   HA","Tran Thi Thu Ha","Ví dụ 2."),test("a","A","Một chữ cái."),test(" a ","A","Dấu cách đầu/cuối."),test("ALICE","Alice","Một từ mẫu viết hoa."),test("bOB   cARL","Bob Carl","Hai tên mẫu giả."),test("  A    b  ","A B","Nhiều dấu cách đầu, giữa và cuối."),test("Eve","Eve","Đã đúng quy cách."),test("a b c d e f","A B C D E F","Nhiều từ một chữ."),test("aBcDeF","Abcdef","Case hỗn hợp.")]
};
const MAU=["DO","VANG","XANH","TIM","CAM"],VN=["Đỏ","Vàng","Xanh","Tím","Cam"],MC=["#d95562","#edc45a","#4eaf8c","#9169bc","#eb964d"],DARK=["#fff","#4e3713","#143f32","#fff","#542d12"];
function wheelScene(s,k,{idx=null,vong=null,du=null,moi=null,output=null,ready=false}={}){
 let q=shell("VÒNG QUAY · NĂM SẮC MÀU","Mỗi nấc tiến 1 ô; từ ô 5 quay về ô 1",P.purple);
 q+=chip(24,70,180,"Ô XUẤT PHÁT",s,P.blue)+chip(215,70,180,"VÒNG TRỌN",vong===null?"—":vong,P.teal)+chip(406,70,210,"NẤC CÒN DƯ",du===null?"—":du,P.gold);
 q+=r(24,129,592,137,"#fff","#c6dce7",14);
 const cx=163,cy=197,R=61,pt=(a,rad=R)=>[cx+rad*Math.cos(a*Math.PI/180),cy+rad*Math.sin(a*Math.PI/180)];
 for(let j=0;j<5;j++){
   const a=-90+j*72,b=a+72,[x1,y1]=pt(a),[x2,y2]=pt(b),[tx,ty]=pt(a+36,39);
   const p=`M ${cx} ${cy} L ${x1} ${y1} A ${R} ${R} 0 0 1 ${x2} ${y2} Z`;
   q+=`<path d="${p}" fill="${ready?MC[j]:"#dfebf2"}" stroke="#fff" stroke-width="2"/>`+t(tx,ty+4,ready?j+1:"?",15,ready?DARK[j]:P.muted,"middle",800);
   if(ready&&(j===s-1||j===moi)){const [ax,ay]=pt(a+36,66),[bx,by]=pt(a+36,77);q+=mark(`M ${bx} ${by} L ${ax} ${ay}`,j===moi?P.gold:P.blue,4);}
 }
 q+=`<circle cx="${cx}" cy="${cy}" r="12" fill="#fff" stroke="#b9cad6"/>`+t(cx,cy+4,"5",12,P.ink,"middle");
 if(ready){
   for(let j=0;j<5;j++){const x=246+j*70,selected=moi===j;
    q+=r(x,142,64,32,MC[j],selected?P.gold:"#fff",7)+t(x+32,155,j+1,10,DARK[j],"middle")+t(x+32,168,VN[j],12,DARK[j],"middle");}
   q+=t(246,191,"K = "+k+" nấc; "+(idx===null?"mã ô từ 1": "chỉ số từ 0: "+idx),12,P.muted);
   if(moi!==null&&du!==null){
    const route=Array.from({length:du+1},(_,j)=>(s-1+j)%5),d=Math.min(64,320/route.length),x0=246+d/2;
    route.forEach((j,a)=>{let x=x0+a*d;q+=r(x-d*.4,205,d*.8,33,MC[j],a===route.length-1?P.gold:"#fff",8)+t(x,226,j+1,19,DARK[j],"middle");
      if(a>0)q+=mark(`M ${x-d*.55} 222 H ${x-d*.42}`,P.teal,2.2);});
    q+=t(246,255,du===0?"Quay đủ vòng, trở về ô xuất phát.":"Đi đúng "+du+" nấc dư theo chiều tăng dần.",11,P.muted);
   }else q+=t(246,229,vong===null?"Chờ tính số nấc dư.":du===null?"Đã đếm "+vong+" vòng trọn.":"Còn "+du+" nấc; chờ xác định ô dừng.",13,P.ink);
 }else q+=t(414,208,"Chưa nhập bảng màu.",16,P.muted,"middle");
 return q+footer(output!==null?"Dừng ở ô "+(moi+1)+" · màu "+VN[moi]+" · in "+output+".":"Mũi xanh = ô xuất phát · mũi vàng = ô dừng (sau khi tính).",P.purple);
}
const CK011={
 metric:{key:"du",label:"Nấc còn dư"},
 hook:"Bỏ các vòng trọn của bánh xe năm màu rồi đi đúng số nấc còn dư.",
 concept:[{title:"Thứ tự vòng tròn",text:"Ô 1 Đỏ, ô 2 Vàng, ô 3 Xanh, ô 4 Tím, ô 5 Cam. Sau ô 5 quay lại ô 1."},{title:"Một vòng năm nấc",text:"Quay 5 nấc trở lại đúng ô ban đầu. Gộp các vòng trọn, chỉ phần dư mới làm đổi ô."},{title:"Chỉ số từ 0",text:"Ô S có chỉ số S−1 trong danh sách. Cộng số nấc còn dư rồi lấy dư 5 để chỉ số luôn từ 0 đến 4."}],
 strategy:[{title:"Đọc và lập vòng",text:"Đọc S, K; lưu năm tên màu đúng thứ tự không dấu.",formula:"mau = ['DO','VANG','XANH','TIM','CAM']; idx = s - 1"},{title:"Bỏ vòng trọn",text:"K//5 là số vòng trọn, K%5 là số nấc dư. Tính chỉ số ô dừng bằng phần dư.",formula:"du = k % 5; moi = (idx + du) % 5"},{title:"Tra tên màu",text:"Mỗi chỉ số 0..4 tương ứng đúng một tên màu. In tên ở chỉ số mới.",formula:"print(mau[moi])"}],
 python:"s = int(input())\nk = int(input())\nmau = ['DO', 'VANG', 'XANH', 'TIM', 'CAM']\nidx = s - 1\nvong = k // 5\ndu = k % 5\nmoi = (idx + du) % 5\nprint(mau[moi])",
 parse(raw){const [s,k]=lines(raw,2);return [integer(s,1,5,"S"),integer(k,1,1000000,"K")];},
 trace(d){
  if(!Array.isArray(d)||d.length!==2)throw Error("Cần S và K.");const [s,k]=d;range(s,1,5,"S");range(k,1,1000000,"K");
  const idx=s-1,vong=Math.floor(k/5),du=k%5,moi=(idx+du)%5,out=MAU[moi];
  const frames=[
   f(2,"Đọc ô đầu và số nấc",`Xuất phát ô ${s}, tiến thêm ${k} nấc.`,{s,k},wheelScene(s,k)),
   f(3,"Lập bảng năm màu","Lưu đúng thứ tự đỏ, vàng, xanh, tím, cam.",{mau:[...MAU]},wheelScene(s,k,{ready:true})),
   f(4,"Đổi ô sang chỉ số",`${s} − 1 = ${idx}.`,{s,k,idx},wheelScene(s,k,{ready:true,idx})),
   f(5,"Đếm vòng trọn",`${k} // 5 = ${vong} vòng, trở về ô xuất phát sau mỗi vòng.`,{idx,vong},wheelScene(s,k,{ready:true,idx,vong})),
   f(6,"Tìm nấc dư",`${k} % 5 = ${du}, chỉ đi thêm ${du} nấc.`,{idx,vong,du},wheelScene(s,k,{ready:true,idx,vong,du})),
   f(7,"Tính chỉ số ô dừng",`(${idx} + ${du}) % 5 = ${moi}. Ô ${moi+1}.`,{idx,vong,du,moi},wheelScene(s,k,{ready:true,idx,vong,du,moi})),
   f(8,"In tên màu","In "+out+".",{moi,du,output:out},wheelScene(s,k,{ready:true,idx,vong,du,moi,output:out}))
  ];return {output:out,frames};
 },
 quiz:[{prompt:"Ví dụ S=2 có chỉ số trong danh sách bằng bao nhiêu?",answer:"1",why:"Danh sách bắt đầu ở 0 nên 2−1=1."},{prompt:"K=4 chia 5 dư bao nhiêu?",answer:"4",why:"Chưa đủ một vòng 5 nấc."},{prompt:"Từ ô 2 tiến 4 nấc dừng màu nào? Gõ theo output.",answer:"DO",why:"2→3→4→5→1, ô 1 màu đỏ."}],
 mistake:{wrong:"moi = (s + k) % 5",why:"Quên chuyển mã S bắt đầu từ 1 sang chỉ số bắt đầu từ 0. S=2, K=4: cách sai trả về VANG chứ không phải DO.",input:"2\n4",wrongOutput:"VANG"},
 challenge:{input:"4\n13",output:"VANG",why:"13 nấc là 2 vòng và 3 nấc; ô 4→5→1→2, dừng Vàng."},
 tests:[test("2\n4","DO","Ví dụ 1."),test("5\n8","XANH","Ví dụ 2."),test("1\n1","VANG","Tiến một nấc."),test("5\n1","DO","Qua cuối vòng."),test("1\n5","DO","Đúng một vòng."),test("3\n5","XANH","Trở lại ô 3."),test("4\n2","DO","Vượt ô 5."),test("3\n1","TIM","Dừng ô 4."),test("2\n1000000","VANG","Một triệu nấc, dư 0."),test("5\n1000000","CAM","Biên lớn và ô 5.")]
};
function runner(x,y,c){
 return `<g transform="translate(${x} ${y})"><circle cy="-11" r="5" fill="#f1cead"/><path d="M -1 -5 L 3 6 M 1 0 L -8 3 M 2 0 L 10 -3 M 3 6 L -6 13 M 3 6 L 11 13" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
}
function runScene(d,{p1=null,p2=null,kc=null,output=null}={}){
 const [x1,x2,v1,v2,k]=d;
 let q=shell("ĐƯỜNG CHẠY · HAI VỊ TRÍ ĐỘC LẬP","Chạy thẳng cùng chiều, mỗi bạn giữ vận tốc riêng",P.teal);
 q+=chip(24,70,180,"VỊ TRÍ KHANG",p1===null?"—":p1,P.blue)+chip(215,70,180,"VỊ TRÍ MINH",p2===null?"—":p2,P.teal)+chip(406,70,210,"KHOẢNG CÁCH (m)",kc===null?"—":kc,P.gold);
 q+=r(24,129,592,137,"#fff","#c6dce7",14);
 const left=133,right=589,min=x1,max=Math.max(x2,p1===null?x1:p1,p2===null?x2:p2),sx=z=>left+(z-min)*(right-left)/(max-min);
 q+=t(37,147,"Mốc đầu "+min+" m",11,P.muted)+t(603,147,"Mốc cuối "+max+" m",11,P.muted,"end")+l(left,155,right,155,"#bdcdd9",1.5);
 [[x1,v1,p1,"Khang",P.blue,184],[x2,v2,p2,"Minh",P.teal,232]].forEach(([a,v,end,name,c,y])=>{
  q+=r(37,y-20,87,39,"#edf4fa","#cfdeea",8)+t(47,y-4,name,13,c)+t(47,y+12,v+" m/phút",10,P.muted);
  q+=l(left,y,right,y,"#cadce5",5)+`<circle cx="${sx(a)}" cy="${y}" r="5" fill="#fff" stroke="${c}" stroke-width="2"/>`;
  if(end!==null){const x=sx(end),start=sx(a);q+=mark(`M ${start} ${y} H ${x}`,c,3);if(x-start>18)q+=mark(`M ${x-6} ${y-4} L ${x} ${y} L ${x-6} ${y+4}`,c,2);q+=runner(x,y-1,c)+t(Math.min(581,Math.max(145,x)),y-15,end,12,c,"middle");}
  else q+=runner(sx(a),y-1,c)+t(Math.min(581,Math.max(145,sx(a))),y-15,a,12,c,"middle");
 });
 if(kc!==null){
   const a=sx(p1),b=sx(p2),lo=Math.min(a,b),hi=Math.max(a,b);
   q+=l(a,197,a,208,P.gold,1.3,"3 3")+l(b,208,b,218,P.gold,1.3,"3 3");
   if(kc===0){q+=mark(`M ${a} 198 V 218`,P.gold,2.5)+t(Math.min(580,Math.max(148,a)),217,"Gặp nhau",11,P.gold,"middle");}
   else if(hi-lo>24){q+=mark(`M ${lo} 209 H ${hi}`,P.gold,3)+t((lo+hi)/2,207,kc+" m",11,P.gold,"middle");}
 }
 const note=output!==null?(p1===p2?"Gặp nhau: khoảng cách 0.":p1>p2?"Khang đã vượt lên · khoảng cách tính bằng trị tuyệt đối.":"Minh vẫn ở trước · khoảng cách tính bằng trị tuyệt đối."):"Hai làn minh họa vị trí độc lập · trục tự co giãn theo mốc đã tính.";
 return q+footer(note,P.teal);
}
const MP006={
 metric:{key:"kc",label:"Khoảng cách (m)"},
 hook:"Tính vị trí của từng người sau K phút, rồi lấy khoảng cách giữa hai tọa độ.",
 concept:[{title:"Hai chuyển động độc lập",text:"Ai cũng chạy về phía trước với vận tốc riêng không đổi. Bạn xuất phát sau có thể vẫn ở sau, đuổi kịp hoặc vượt lên trước."},{title:"Vị trí bằng xuất phát cộng quãng đường",text:"Trong K phút với vận tốc V mét/phút, chạy thêm V×K mét. Cộng với mốc xuất phát X."},{title:"Khoảng cách không âm",text:"Khoảng cách là trị tuyệt đối của hiệu hai vị trí. Nếu hai vị trí bằng nhau thì khoảng cách bằng 0; không cần xét va chạm hay phối hợp."}],
 strategy:[{title:"Tính vị trí Khang",text:"Lấy mốc đầu X1 cộng quãng đường V1×K.",formula:"p1 = x1 + v1 * k"},{title:"Tính vị trí Minh",text:"Lấy mốc đầu X2 cộng quãng đường V2×K, độc lập với bạn kia.",formula:"p2 = x2 + v2 * k"},{title:"Lấy khoảng cách",text:"Dùng abs để đổi hiệu vị trí thành khoảng cách không âm, rồi in p1, p2, kc đúng thứ tự.",formula:"kc = abs(p1 - p2)"}],
 python:"x1, x2 = map(int, input().split())\nv1, v2 = map(int, input().split())\nk = int(input())\np1 = x1 + v1 * k\np2 = x2 + v2 * k\nkc = abs(p1 - p2)\nprint(p1, p2, kc)",
 parse(raw){const [x,v,k]=lines(raw,3),[x1,x2]=tokens(x,2).map((n,i)=>integer(n,0,100000,i?"X2":"X1")),[v1,v2]=tokens(v,2).map((n,i)=>integer(n,1,10000,i?"V2":"V1"));if(x1>=x2)throw Error("Phải có X1 < X2.");return [x1,x2,v1,v2,integer(k,1,10000,"K")];},
 trace(d){
  if(!Array.isArray(d)||d.length!==5)throw Error("Cần X1, X2, V1, V2, K.");
  const [x1,x2,v1,v2,k]=d;range(x1,0,100000,"X1");range(x2,0,100000,"X2");if(x1>=x2)throw Error("Phải có X1 < X2.");range(v1,1,10000,"V1");range(v2,1,10000,"V2");range(k,1,10000,"K");
  const p1=x1+v1*k,p2=x2+v2*k,kc=Math.abs(p1-p2),out=p1+" "+p2+" "+kc;
  const frames=[
   f(3,"Đọc mốc, vận tốc và thời gian",`Khang ở mốc ${x1}, vận tốc ${v1} m/phút; Minh mốc ${x2}, vận tốc ${v2} m/phút. Chạy ${k} phút.`,{x1,x2,v1,v2,k},runScene(d)),
   f(4,"Tính vị trí Khang",`${x1} + ${v1} × ${k} = ${p1} m. Chưa tính vị trí cuối của Minh.`,{x1,v1,k,p1},runScene(d,{p1})),
   f(5,"Tính vị trí Minh",`${x2} + ${v2} × ${k} = ${p2} m. `+(p1===p2?"Hai bạn có cùng vị trí cuối.":p1>p2?"Khang đã vượt lên.":"Minh vẫn ở trước."),{x2,v2,k,p1,p2},runScene(d,{p1,p2})),
   f(6,"Tính khoảng cách",`|${p1} − ${p2}| = ${kc} m.`,{p1,p2,kc},runScene(d,{p1,p2,kc})),
   f(7,"In ba số kết quả","In "+out+" đúng thứ tự, không đổi chỗ hai bạn.",{p1,p2,kc,output:out},runScene(d,{p1,p2,kc,output:out}))
  ];return {output:out,frames};
 },
 quiz:[{prompt:"Ví dụ 1: Khang chạy 12 m/phút trong 5 phút được bao nhiêu mét?",answer:"60",why:"12 × 5 = 60 mét."},{prompt:"Minh xuất phát mốc 50, chạy thêm 8×5 mét. Vị trí cuối là bao nhiêu?",answer:"90",why:"50+40=90 mét."},{prompt:"Gõ ba số kết quả ví dụ 1.",answer:"70 90 20",why:"Khang mốc 70, Minh 90; |70−90|=20."}],
 mistake:{wrong:"kc = p2 - p1",why:"Nếu Khang vượt Minh thì hiệu p2−p1 âm. Khoảng cách phải không âm; cần abs(p1−p2).",input:"0 30\n15 5\n6",wrongOutput:"90 60 -30"},
 challenge:{input:"0 10\n3 1\n5",output:"15 15 0",why:"Khang mốc 15, Minh mốc 15. Hai bạn gặp nhau nên khoảng cách 0."},
 tests:[test("10 50\n12 8\n5","70 90 20","Ví dụ 1."),test("0 30\n15 5\n6","90 60 30","Ví dụ 2, vượt nhau."),test("0 10\n3 1\n5","15 15 0","Gặp nhau."),test("0 5\n2 2\n3","6 11 5","Cùng vận tốc."),test("0 5\n1 3\n2","2 11 9","Minh chạy nhanh hơn."),test("0 1\n1 1\n1","1 2 1","Biên nhỏ."),test("0 1\n3 1\n1","3 2 1","Vượt ngay sau một phút."),test("99999 100000\n10000 10000\n10000","100099999 100100000 1","Biên lớn, cách nhau 1 m."),test("0 100000\n10000 1\n10000","100000000 110000 99890000","Biên lớn, vượt xa."),test("5 10\n10000 1\n1","10005 11 9994","Khác vận tốc lớn.")]
};
const lessons={XK005,CK011,MP006};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
