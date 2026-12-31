/* GIẢI MÃ ĐỀ THI Bảng A · Trang 3. Hai mô hình SVG gốc, trạng thái từ lời giải. */
(function(root){
"use strict";
const P={ink:"#173b54",muted:"#47677b",blue:"#295baf",teal:"#126f63",amber:"#9e6315",red:"#ac3f4c",violet:"#684d9d"};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&apos;"})[c]);
const r=(x,y,w,h,fill,stroke="none",rx=12)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;
const t=(x,y,s,size=16,fill=P.ink,anchor="start",weight=700)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}">${esc(s)}</text>`;
const line=(x,y,x2,y2,c,w=2,dash="")=>`<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${dash?' stroke-dasharray="'+dash+'"':""}/>`;
const mark=(d,color,w=2.5)=>`<path d="${d}" class="cross-highlight" data-draw="true" pathLength="1" fill="none" stroke="${color}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars:{...vars},svg});
const test=(input,output,why)=>({input,output,why});
const shell=(head,sub,acc)=>r(1,1,638,318,"#eef5fa","#bed8e7",24)+r(23,18,7,35,acc,"none",4)+t(44,36,head,19,acc)+t(44,54,sub,12,P.muted);
const chip=(x,y,w,caption,value,acc)=>r(x,y,w,52,"#ffffff","#bfd8e4",11)+t(x+11,y+17,caption,12,P.muted)+t(x+11,y+40,value,String(value).length>11?15:String(value).length>8?18:23,acc);
const bottom=(s,acc=P.teal)=>r(24,276,592,29,"#ffffff","#c3dce7",9)+t(320,295,s,12,acc,"middle");
function number(raw,min,max,multiple=1){
 if(typeof raw!=="string")throw Error("Dữ liệu phải là văn bản.");
 const rows=raw.trim().split(/\r\n|\n|\r/);
 if(rows.length!==1||!/^\d+$/.test(rows[0].trim()))throw Error("Cần đúng một dòng chứa số nguyên dương N.");
 const n=Number(rows[0].trim());
 if(!Number.isSafeInteger(n)||n<min||n>max||n%multiple)throw Error("N phải từ "+min+" đến "+max+(multiple>1?" và chia hết cho "+multiple:"")+".");
 return n;
}
function valid(n,min,max,multiple=1){if(!Number.isSafeInteger(n)||n<min||n>max||n%multiple)throw Error("N không hợp lệ.");return n;}
function ticket(x,y,den,c,bg){
 let s=r(x+2,y+5,126,49,"#dbe7e8","none",9)+r(x,y,126,49,bg,c,9)+r(x+7,y+6,112,37,"none",c,5);
 s+=`<circle cx="${x+16}" cy="${y+24}" r="4" fill="${c}" opacity=".55"/><circle cx="${x+110}" cy="${y+24}" r="4" fill="${c}" opacity=".55"/>`;
 s+=t(x+63,y+27,den,22,c,"middle",850)+t(x+63,y+40,"nghìn đồng",9,c,"middle");
 return s;
}
function moneyScene(n,s,active=-1,final=false){
 let a=shell("QUẦY ĐỔI TIỀN · ÍT TỜ NHẤT","Mệnh giá tính theo nghìn đồng · minh họa, không phải tiền thật",P.teal);
 a+=chip(24,66,190,"SỐ TIỀN BAN ĐẦU",n,P.blue);
 a+=chip(225,66,190,"DƯ ĐÃ CẬP NHẬT",s.du===undefined?"—":s.du,P.amber);
 let total=s.tong===undefined?"—":s.tong;
 a+=chip(426,66,190,"TỔNG SỐ TỜ ĐÃ CHỌN",total,P.teal);
 const dens=[50,20,10],keys=["t50","t20","t10"],colors=[P.blue,P.teal,P.amber],fills=["#dbe8fe","#d6f0e4","#fff0cf"];
 dens.forEach((den,i)=>{
  let x=24+i*201,v=s[keys[i]],chosen=i===active;
  a+=r(x,129,190,136,"#fff",chosen?colors[i]:"#c2d9e4",15);
  a+=ticket(x+32,141,den,colors[i],fills[i]);
  a+=t(x+95,214,v===undefined?"—":v,26,colors[i],"middle",850)+t(x+95,232,"số tờ",12,P.muted,"middle");
  a+=t(x+95,252,v===undefined?"Chưa chọn":"Giá trị: "+(v*den)+" nghìn",11,P.ink,"middle");
  if(chosen)a+=mark(`M ${x+15} 216 V 249 Q ${x+15} 256 ${x+23} 256 H ${x+167}`,colors[i],2);
 });
 return a+bottom(final?"Hoàn tất: đủ "+n+" nghìn, với "+(s.t50+s.t20+s.t10)+" tờ (ít nhất).":"Các hình tờ tiền chỉ là ký hiệu mệnh giá; số lượng ghi trên nhãn.",P.teal);
}
const TU003={
 metric:{key:"du",label:"Dư đã cập nhật (nghìn)"},
 hook:"Đúng số tiền, ít tờ nhất: lấy mệnh giá lớn trước, rồi đổi phần còn lại.",
 concept:[
  {title:"Lấy tờ 50 nghìn trước",text:"Giả sử tiền dùng tờ 20 và 10 đã đạt 50 nghìn. Nếu có ít nhất 3 tờ 20, đổi 60 nghìn thành 50 + 10. Nếu có đúng 2 tờ 20, thêm 1 tờ 10 thành 50. Nếu có đúng 1 tờ 20, thêm 3 tờ 10 thành 50; nếu không có tờ 20 thì 5 tờ 10 thành 50. Mỗi cách đều bớt số tờ."},
  {title:"Phần còn lại dưới 50",text:"Một cách tối ưu không thể để tổng tiền ở hai mệnh giá nhỏ đạt 50 nghìn; nếu có, ta vừa đổi được thành ít tờ hơn. Do đó số tờ 50 phải là N chia nguyên cho 50."},
  {title:"Ưu tiên 20 rồi 10",text:"Hai tờ 10 đổi được một tờ 20, giảm số tờ. Vì tiền chia hết cho 10 nên phần dư cuối bằng 0 hoặc 10 nghìn. Cách này cho số tờ ít nhất."}
 ],
 strategy:[
  {title:"Tờ 50 nghìn",text:"Tính số tờ 50 lấy được, rồi dùng chia lấy dư để ghi phần chưa đổi.",formula:"t50 = N // 50; du = N % 50"},
  {title:"Tờ 20 nghìn",text:"Đổi nhiều tờ 20 nhất trong phần còn lại. Tính lại số tiền dư.",formula:"t20 = du // 20; du = du % 20"},
  {title:"Tờ 10 nghìn",text:"Đổi hết phần dư còn lại, rồi in ba số lượng theo thứ tự 50, 20, 10.",formula:"t10 = du // 10; print(t50, t20, t10)"}
 ],
 python:"N = int(input())\nt50 = N // 50\ndu = N % 50\nt20 = du // 20\ndu = du % 20\nt10 = du // 10\ndu = du % 10\nprint(t50, t20, t10)",
 parse(raw){return number(raw,10,1000000,10)},
 trace(N){
  valid(N,10,1000000,10);
  const frames=[],v={N};let t50,t20,t10,du;
  const add=(ln,title,detail,active=-1,fin=false)=>{
   const state={...v};const total=(v.t50!==undefined?v.t50:0)+(v.t20!==undefined?v.t20:0)+(v.t10!==undefined?v.t10:0);
   frames.push(frame(ln,title,detail,state,moneyScene(N,{...state,tong:ln>=2?total:undefined},active,fin)));
  };
  add(1,"Đọc số tiền",`Cần đổi đúng ${N} nghìn đồng.`);
  t50=Math.floor(N/50);v.t50=t50;add(2,"Chọn tờ 50 nghìn",`${N} // 50 = ${t50} tờ. Chưa cập nhật phần dư.`,0);
  du=N%50;v.du=du;add(3,"Tiền còn lại",`${N} % 50 = ${du} nghìn đồng chưa đổi.`,0);
  t20=Math.floor(du/20);v.t20=t20;add(4,"Chọn tờ 20 nghìn",`${du} // 20 = ${t20} tờ. Bước kế tiếp cập nhật phần dư.`,1);
  const d20=du;du%=20;v.du=du;add(5,"Tính dư sau tờ 20",`${d20} % 20 = ${du} nghìn đồng chưa đổi.`,1);
  t10=Math.floor(du/10);v.t10=t10;add(6,"Đổi nốt bằng tờ 10",`${du} // 10 = ${t10} tờ.`,2);
  du%=10;v.du=du;add(7,"Kiểm tra đổi đủ",`Phần dư mới là ${du}. Tổng giá trị 3 loại = ${50*t50+20*t20+10*t10} nghìn đồng.`,2);
  const out=[t50,t20,t10].join(" ");v.output=out;add(8,"In kết quả",`In lần lượt ${out}. Tổng số tờ: ${t50+t20+t10}.`,-1,true);
  return {output:out,frames};
 },
 quiz:[
  {prompt:"130 nghìn đổi được tối đa bao nhiêu tờ 50 nghìn?",answer:"2",why:"130 // 50 = 2, ứng với 100 nghìn."},
  {prompt:"Sau khi đổi tờ 50, còn lại bao nhiêu nghìn đồng?",answer:"30",why:"130 % 50 = 30."},
  {prompt:"Ghi ba số lượng tờ tiền cho ví dụ 1.",answer:"2 1 1",why:"30 nghìn còn lại gồm 1 tờ 20 và 1 tờ 10. Tổng có 4 tờ."}
 ],
 mistake:{wrong:"t50 = 0\nt20 = N // 20\nt10 = (N % 20) // 10\nprint(t50, t20, t10)",why:"Bỏ qua tờ 50 khiến đổi 130 nghìn thành 6 tờ 20 + 1 tờ 10, tổng 7 tờ; cách tối ưu chỉ 4 tờ.",input:"130",wrongOutput:"0 6 1"},
 challenge:{input:"280",output:"5 1 1",why:"Lấy 5 tờ 50 được 250 nghìn; 30 nghìn còn lại là 1 tờ 20 và 1 tờ 10."},
 tests:[test("130","2 1 1","Ví dụ 1."),test("90","1 2 0","Ví dụ 2."),test("10","0 0 1","Biên nhỏ nhất."),test("20","0 1 0","Một tờ 20."),test("30","0 1 1","Chưa đủ tờ 50."),test("40","0 2 0","Hai tờ 20."),test("50","1 0 0","Đúng một mệnh giá lớn nhất."),test("60","1 0 1","50 + 10 ít tờ hơn 3 tờ 20."),test("1000000","20000 0 0","Biên lớn nhất."),test("999990","19999 2 0","Biên sát lớn nhất và còn 40.") ]
};
function digitScene(state,{roundN=state.N,i=-1,partial=undefined,done=false,afterReplace=false}={}){
 let a=shell("BẢNG CHỮ SỐ · THU GỌN THEO VÒNG","Mỗi lượt cộng hết chữ số chỉ tính là một bước",P.violet);
 a+=chip(24,66,190,"SỐ HIỆN TẠI",state.N,P.blue)+chip(225,66,190,"TỔNG ĐANG CỘNG",partial===undefined?"—":partial,P.violet)+chip(426,66,190,"SỐ BƯỚC ĐÃ XONG",state.buoc===undefined?"—":state.buoc,P.teal);
 a+=r(24,130,592,135,"#fff","#c4dce7",15);
 const ds=String(roundN).split(""),dx=ds.length===1?78:Math.min(79,510/(ds.length-1)),x0=320-(ds.length-1)*dx/2;
 const y=166;
 ds.forEach((d,k)=>{
  const x=x0+k*dx,active=k===i,processed=i>=k&&i>=0;
  const col=active?P.violet:processed?P.teal:P.blue;
  a+=r(x-26,y+4,52,54,"#dbe5ef","none",10)+r(x-26,y,52,54,active?"#eee3fc":processed?"#d9f3e5":"#f0f5fa",active?P.violet:"#c5d9e3",10);
  a+=t(x,y+35,d,28,col,"middle",850)+t(x,y+74,"#"+(k+1),10,P.muted,"middle");
  if(active)a+=mark(`M ${x-18} ${y+58} Q ${x} ${y+64} ${x+18} ${y+58}`,P.violet,3);
  if(k+1<ds.length)a+=t(x+dx/2,y+31,"+",17,P.muted,"middle");
 });
 let message=done?"Chỉ còn đúng một chữ số · dừng!":afterReplace?"Đã thay số · bước kế tiếp tăng bộ đếm.":i>=0?"Đã cộng đến chữ số thứ "+(i+1)+".":"Chuẩn bị xét các chữ số của "+roundN+".";
 a+=t(320,257,message,13,done?P.teal:P.ink,"middle");
 return a+bottom(done?"Kết quả cần in: số lần thay thế số, không phải chữ số cuối.":"Hoàn thành một lượt chỉ khi đã cộng hết các chữ số và thay số mới.",P.violet);
}
const CS005={
 metric:{key:"buoc",label:"Số bước đã hoàn thành"},
 hook:"Cộng các chữ số nhiều lần, nhưng đếm số lượt thay thế, không đếm mỗi lần cộng một chữ số.",
 concept:[
  {title:"Một lượt là gì?",text:"Một lượt lấy tất cả chữ số của số hiện tại và cộng thành một số mới. Ví dụ 58 → 5 + 8 = 13; hết chữ số thì mới thay 58 bằng 13."},
  {title:"Còn nhiều chữ số thì lặp",text:"Nếu tổng mới còn từ 10 trở lên, lặp lại lượt cộng. Số đã có đúng một chữ số thì không cần cộng nữa."},
  {title:"Đếm lượt thay số",text:"Mỗi khi đã cộng hết chữ số và thay số mới, cộng 1 vào biến bước. Không tăng biến bước theo từng chữ số; kết quả là số bước, không phải số cuối."}
 ],
 strategy:[
  {title:"Khởi tạo",text:"Đọc N, đặt biến buoc bằng 0. Điều kiện vòng ngoài N >= 10.",formula:"N = int(input()); buoc = 0"},
  {title:"Cộng hết chữ số",text:"Đặt tong bằng 0, đọc từng chữ số dạng xâu rồi chuyển thành số nguyên để cộng dồn.",formula:"for chu in str(N): tong += int(chu)"},
  {title:"Thay số và tăng bước",text:"Sau khi vòng cộng chữ số kết thúc mới gán N bằng tổng, tăng số bước. In buoc sau khi dừng.",formula:"N = tong; buoc += 1; print(buoc)"}
 ],
 python:"N = int(input())\nbuoc = 0\nwhile N >= 10:\n    tong = 0\n    for chu in str(N):\n        tong += int(chu)\n    N = tong\n    buoc += 1\nprint(buoc)",
 parse(raw){return number(raw,1,1000000)},
 trace(N){
  valid(N,1,1000000);const frames=[],v={N};let buoc=0,tong=0;
  const add=(ln,title,detail,scene={})=>frames.push(frame(ln,title,detail,v,digitScene(v,scene)));
  add(1,"Đọc số",`N = ${N}.`);
  v.buoc=0;add(2,"Đặt bộ đếm","Ban đầu chưa thực hiện lượt cộng nào.",{done:N<10});
  while(N>=10){
   const current=N,s=String(N);tong=0;v.tong=0;delete v.chu;
   add(4,"Bắt đầu một lượt mới",`N = ${N} còn nhiều hơn một chữ số. Đặt tong = 0.`,{roundN:current,partial:tong});
   for(let i=0;i<s.length;i++){
    const chu=s[i],old=tong;v.chu=chu;tong+=Number(chu);v.tong=tong;
    add(6,"Cộng chữ số thứ "+(i+1),`${old} + ${chu} = ${tong}. Chưa tăng số bước vì đang trong lượt này.`,{roundN:current,i,partial:tong});
   }
   N=tong;v.N=N;
   add(7,"Thay số trên bảng",`Thay ${current} bằng tổng các chữ số là ${N}.`,{partial:tong,afterReplace:true});
   buoc++;v.buoc=buoc;
   add(8,"Hoàn tất một lượt",`Tăng biến buoc thành ${buoc}.`+(N<10?" N đã có đúng một chữ số.":" N vẫn còn nhiều chữ số, tiếp tục."),{partial:tong,done:N<10});
  }
  const out=String(buoc);v.output=out;
  add(9,"In số bước",`N = ${N} chỉ còn một chữ số. In ${buoc}, là số lần đã thay số.`,{done:true});
  return {output:out,frames};
 },
 quiz:[
  {prompt:"Lượt đầu của 58 nhận được số nào?",answer:"13",why:"5 + 8 = 13."},
  {prompt:"Lượt thứ hai của 13 nhận được số nào?",answer:"4",why:"1 + 3 = 4, chỉ còn đúng 1 chữ số."},
  {prompt:"Bài yêu cầu in số nào cho 58?",answer:"2",why:"Có hai lượt thay số: 58 → 13 → 4, nên in 2."}
 ],
 mistake:{wrong:"while N >= 10:\n    tong = 0\n    for chu in str(N):\n        tong += int(chu)\n    N = tong\nprint(N)",why:"Đề hỏi số lượt cộng, không hỏi chữ số cuối. 58 thu gọn thành 4 nhưng thực hiện 2 lượt.",input:"58",wrongOutput:"4"},
 challenge:{input:"99999",output:"2",why:"9 + 9 + 9 + 9 + 9 = 45, rồi 4 + 5 = 9. Hai lượt."},
 tests:[test("58","2","Ví dụ 1."),test("9875","3","Ví dụ 2."),test("1","0","Biên nhỏ nhất, chưa cần cộng."),test("9","0","Một chữ số lớn nhất."),test("10","1","1 + 0 = 1."),test("19","2","19 → 10 → 1."),test("99","2","99 → 18 → 9."),test("1000000","1","Biên lớn nhất: 1 và sáu số 0."),test("999999","2","999999 → 54 → 9."),test("199999","3","199999 → 46 → 10 → 1 là ba lượt.")]
};
const lessons={TU003,CS005};
if(typeof module==="object"&&module.exports)module.exports=lessons;
else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
