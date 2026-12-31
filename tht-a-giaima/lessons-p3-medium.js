(function(root){
"use strict";
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const t=(x,y,v,size=17,fill="#254c69",anchor="middle",weight=700)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" fill="${fill}" font-weight="${weight}">${esc(v)}</text>`;
const r=(x,y,w,h,fill,stroke="none",rx=13)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>`;
const path=(d,stroke,width=3,extra="")=>`<path class="cross-highlight" data-draw="true" pathLength="1" d="${d}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" fill="none" ${extra}/>`;
const bg=(title,subtitle)=>r(0,0,640,320,"#e8f5f7","#a9cedb",22)+r(15,14,610,53,"#d8eaf4","none",15)+t(320,35,title,21,"#1f486e")+t(320,55,subtitle,13,"#446781");
function ints(s){const a=s.trim().split(/\s+/);if(a.some(x=>!/^\d+$/.test(x)))throw Error("Chỉ nhập số nguyên không âm.");const n=a.map(Number);if(n.some(x=>!Number.isSafeInteger(x)))throw Error("Số vượt giới hạn dữ liệu.");return n}
function exact(raw,count){const lines=String(raw).trim().split(/\r?\n/);if(lines.length!==count)throw Error("Cần đúng "+count+" dòng như định dạng đề.");return lines.map(ints)}
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const test=(input,output,why)=>({input,output,why});
const quiz=(prompt,answer,why)=>({prompt,answer:String(answer),why});
function robotSvg(H,A,B,alt,day,phase,from=null,stop=false){
 let s=bg("Robot mặt trời · leo dốc",phase);
 const point=p=>[48+318*Math.min(H,p)/H,261-144*Math.min(H,p)/H], [x,y]=point(alt);
 s+=r(21,78,380,221,"#fff","#a8c9d4",16)+`<path d="M40 273 L379 103 V287 H40Z" fill="#c2e0cd"/><path d="M48 261L366 117" stroke="#759b8e" stroke-width="9" stroke-linecap="round"/>`;
 if(from!==null){const [fx,fy]=point(from);s+=path(`M${fx} ${fy} L${x} ${y}`,stop?"#1c9c86":"#f5b759",6);}
 s+=`<path d="M366 117V94h-35v13h35" fill="#df9460" stroke="#ae704f" stroke-width="2"/>`;
 s+=t(48,287,"0 m",12,"#466b79")+t(374,137,H+" m",12,"#466b79","end");
 s+=`<g data-alt="${alt}" data-stop="${stop?1:0}" transform="translate(${x-15} ${y-24})"><rect width="30" height="20" rx="5" fill="#6cc8d0" stroke="#2c7484" stroke-width="1.6"/><rect x="4" y="-10" width="22" height="13" rx="4" fill="#a8dfe4" stroke="#347d89" stroke-width="1.5"/><circle cx="11" cy="-4" r="2.5" fill="#234f69"/><circle cx="20" cy="-4" r="2.5" fill="#234f69"/><circle cx="7" cy="21" r="5" fill="#426c85"/><circle cx="23" cy="21" r="5" fill="#426c85"/><path d="M15 -10v-5" stroke="#416d80" stroke-width="2"/></g>`;
 s+=r(415,78,205,221,"#fff","#a8c9d4",16);
 const entries=[["LEO BAN NGÀY",A+" m"],["TRƯỢT BAN ĐÊM",B+" m"],["VỊ TRÍ MINH HỌA",alt+" m"],["NGÀY / MỐC",day],["TRẠM ĐÍCH",stop?"Đã tới · dừng":"Chưa tới"]];
 entries.forEach((e,i)=>{let v=98+i*39;s+=t(428,v,e[0],11,"#628292","start")+t(607,v+18,e[1],i===4?16:19,i===4&&stop?"#138d76":"#234f69","end")});
 return s;
}
const MP001={
 metric:{key:"ngay",label:"Số ngày cần"},
 hook:"Ban ngày leo, ban đêm trượt; chỉ ngày cuối cùng robot chạm đích và dừng, không trượt nữa.",
 concept:[{title:"Một ngày trọn chưa chạm đích",text:"Robot leo A mét rồi trượt B mét, cuối ngày tiến thực tế A − B mét."},{title:"Ngày tới đích khác hẳn",text:"Ngay khi chạm hoặc vượt H, robot bám vào trạm. Không trừ B ở ngày cuối."},{title:"Tìm mốc bắt đầu ngày cuối",text:"Trước ngày cuối robot chỉ cần ở độ cao ít nhất H − A. Số chu kỳ trước ngày cuối phải làm tròn lên."}],
 strategy:[{title:"Kiểm ngày đầu tiên",formula:"A >= H",text:"Nếu leo được tới đích ngay ngày đầu thì in 1."},{title:"Tính bước tiến mỗi chu kỳ",formula:"tien = A - B; can = H - A",text:"Khi chưa tới đích, mỗi ngày và đêm tiến A−B. Cần đạt ít nhất H−A trước ngày cuối."},{title:"Làm tròn lên rồi cộng ngày cuối",formula:"dem = (can + tien - 1) // tien; ngay = dem + 1",text:"Chia làm tròn lên cho số ngày trọn trước ngày tới đích, rồi cộng thêm đúng một ngày leo cuối."}],
 python:`H, A, B = map(int, input().split())
if A >= H:
    ngay = 1
else:
    tien = A - B
    can = H - A
    dem = (can + tien - 1) // tien
    ngay = dem + 1
print(ngay)`,
 parse(raw){const [a]=exact(raw,1);if(a.length!==3)throw Error("Dòng duy nhất gồm H A B.");const [H,A,B]=a;if(H<1||H>1000000||A>1000000||B<1||B>=A)throw Error("1 ≤ H ≤ 1.000.000 và 1 ≤ B < A ≤ 1.000.000.");return [H,A,B]},
 trace([H,A,B]){
  let ngay=null,tien=null,can=null,dem=null,alt=0,day="Bắt đầu",from=null,stop=false,frames=[];
  const add=(line,title,detail)=>frames.push(frame(line,title,detail,{H,A,B,tien:tien??"—",can:can??"—",dem:dem??"—",ngay:ngay??"—",vi_tri_minh_hoa:alt},robotSvg(H,A,B,alt,day,title,from,stop)));
  add(1,"Robot xuất phát","Robot ở chân dốc 0 mét, đích cao "+H+" mét.");
  if(A>=H){ngay=1;from=0;alt=H;day=1;stop=true;add(3,"Chạm đích ngày 1","A = "+A+" ≥ H = "+H+". Chạm đích ngay ngày đầu, không trượt.");}
  else{
   tien=A-B;from=0;alt=tien;day="Sau đêm 1";add(5,"Ngày trọn tiến thực tế","Minh họa chu kỳ đầu: leo "+A+" m rồi trượt "+B+" m, còn "+tien+" m.");
   can=H-A;add(6,"Mốc cần đạt trước ngày cuối","Chỉ cần ít nhất "+can+" m để lần leo thêm "+A+" m có thể chạm đích.");
   dem=Math.floor((can+tien-1)/tien);from=0;alt=dem*tien;day="Sau "+dem+" đêm";add(7,"Gộp "+dem+" chu kỳ ngày–đêm","Tính bằng chia nguyên làm tròn lên; sau "+dem+" chu kỳ trọn, mốc là "+alt+" m. Không cần mô phỏng từng ngày.");
   ngay=dem+1;from=alt;alt=H;day=ngay;stop=true;add(8,"Ngày cuối chạm đích","Từ "+from+" m, robot có thể leo tới "+(from+A)+" m. Chạm "+H+" m thì dừng, không có lần trượt cuối.");
  }
  add(9,"In số ngày","Robot tới đích lần đầu vào ngày "+ngay+".");
  return {output:String(ngay),frames};
 },
 quiz:[quiz("H=10, A=4, B=2: sau ngày–đêm trọn tăng mấy mét?",2,"4 − 2 = 2 m."),quiz("Trước ngày cuối cần ít nhất bao nhiêu mét?",6,"10 − 4 = 6 m."),quiz("Tổng mấy ngày?",4,"Cần 3 chu kỳ trọn, rồi cộng một ngày cuối.")],
 mistake:{wrong:"Lấy H chia cho A−B và làm tròn lên.",why:"Ngày cuối không trượt nên lấy H−A làm mốc cần đạt trước ngày cuối.",input:"10 4 2",wrongOutput:"5"},
 challenge:{input:"12 5 2",output:"4",why:"Tiến 3 m mỗi ngày–đêm, cần ít nhất 7 m trước ngày cuối. ceil(7/3)=3 chu kỳ trọn, cộng ngày cuối = 4."},
 tests:[test("10 4 2","4","Ví dụ 1"),test("11 5 2","3","Ví dụ 2"),test("1 2 1","1","H nhỏ nhất"),test("5 5 4","1","A vừa chạm đích"),test("3 10 1","1","A vượt H"),test("6 5 1","2","Còn đúng một ngày"),test("12 5 2","4","Làm tròn lên"),test("8 3 2","6","Tiến mỗi chu kỳ 1m"),test("1000000 2 1","999999","H lớn, số ngày rất lớn"),test("1000000 1000000 999999","1","A và H lớn nhất")]
};
function formationSvg(N,a,trial,dem,phase,kind){
 let s=bg("Sân tập · xếp hàng hình chữ nhật",phase)+r(19,77,409,223,"#fff","#aacbd6",16)+r(443,77,178,223,"#fff","#aacbd6",16);
 const numeric=trial!==null,b=numeric?Math.floor(N/trial):null,du=numeric?N%trial:null;
 if(numeric){
   const nr=Math.min(trial,6),nc=Math.min(b,13),small=trial<=6&&b<=13;
   const sx=24,sy=25, left=225-(nc-1)*sx/2,top=184-(nr-1)*sy/2;
   const color=kind==="stop"?"#bfa2d9":du===0?"#76c9b0":"#a7c5e0";
   for(let row=0;row<nr;row++)for(let col=0;col<nc;col++){
     const x=left+col*sx,y=top+row*sy;
     s+=`<g data-formation-row="${row+1}" data-formation-col="${col+1}"><circle cx="${x}" cy="${y-4}" r="5" fill="${color}" stroke="#4d7c92" stroke-width="1"/><path d="M${x-8} ${y+9}q0 -8 8 -8t8 8" fill="${color}" stroke="#4d7c92" stroke-width="1.5"/></g>`;
   }
   if(nr&&nc){s+=path(`M${left-10} ${top-15}H${left+(nc-1)*sx+10}`,"#d29747",3)+path(`M${left-17} ${top-7}V${top+(nr-1)*sy+9}`,"#6999ca",3);}
   s+=t(224,97,trial+" hàng × "+b+" cột",19,"#255975");
   s+=t(224,276,small?"Tích = "+(trial*b)+"; còn lẻ "+du:(nr+" × "+nc+" vị trí đại diện; tổng đã xếp "+(trial*b)),13,"#4c7488");
   if(!small&&du>0)s+=t(224,291,"Còn lẻ "+du+" bạn",12,"#bd8246");
 }else{
   s+=t(224,154,"N = "+N+" học sinh",25,"#2b7186")+t(224,181,"Chuẩn bị thử số hàng từ 1.",15,"#547a8e");
 }
 const rows=[["SỐ HÀNG ĐANG XÉT",trial===null?"—":trial],["SỐ CỘT",b??"—"],["SỐ HÀNG KẾ TIẾP",a],["SỐ CÁCH HỢP LỆ",dem]];
 rows.forEach((v,i)=>{const y=101+i*51;s+=t(532,y,v[0],10,"#608396")+t(532,y+25,v[1],22,i===3?"#128a76":"#244f6c")});
 return s;
}
const SH003={
 metric:{key:"dem",label:"Số cách hợp lệ"},
 hook:"Một đội hình phải đủ N bạn, số hàng ít hơn số cột; thử các ước nhỏ, bỏ hình vuông và cặp đảo.",
 concept:[{title:"Một hình chữ nhật đủ chỗ",text:"Nếu có a hàng và b cột thì phải đủ đúng a × b = N, không bạn nào đứng lẻ."},{title:"Hàng phải ít hơn cột",text:"Chỉ xét a < b. Vì vậy hình vuông không hợp lệ, cũng không đếm lại cặp đảo."},{title:"Dừng sớm",text:"Khi a × a đạt hoặc vượt N, b không thể lớn hơn a nữa. Chỉ cần thử các a có a × a < N."}],
 strategy:[{title:"Bắt đầu từ một hàng",formula:"a = 1; dem = 0",text:"Thử lần lượt số hàng 1, 2, 3… cho đến điều kiện dừng."},{title:"Chỉ thử số hàng nhỏ",formula:"while a * a < N:",text:"Do a < b và a × b = N, ta luôn có a × a < N."},{title:"Chia hết mới có đội hình",formula:"if N % a == 0: dem += 1",text:"Khi chia hết, b = N // a là một số nguyên lớn hơn a. Tăng đếm một lần, rồi thử số hàng tiếp theo."}],
 python:`N = int(input())
a = 1
dem = 0
while a * a < N:
    if N % a == 0:
        dem += 1
    a += 1
print(dem)`,
 parse(raw){const [a]=exact(raw,1);if(a.length!==1||a[0]<1||a[0]>1000000)throw Error("Một số nguyên N từ 1 đến 1.000.000.");return a[0]},
 trace(N){
  let a=1,dem=0,trial=null,frames=[],last=0;
  const add=(line,title,detail,kind="trial")=>frames.push(frame(line,title,detail,{N,a,dem,vua_thu:trial??"—",b:trial===null?"—":Math.floor(N/trial),du:trial===null?"—":N%trial},formationSvg(N,a,trial,dem,title,kind)));
  add(3,"Khởi tạo","Chưa tìm được cách xếp, bắt đầu thử a = 1.");
  while((last+1)*(last+1)<N)last++;
  let grouped=0,start=0,oldDem=0;
  while(a*a<N){
    trial=a;const ok=N%a===0;
    if(ok)dem++;
    a++;
    if(trial<=5||trial>=last-3||last<=10){
      add(7,ok?"Đội hình "+trial+" × "+(N/trial)+" hợp lệ":"Thử "+trial+" hàng","N % "+trial+" = "+(N%trial)+(ok?"; b = "+(N/trial)+" > "+trial+" nên tính một cách.": "; còn bạn đứng lẻ, không tính.")+" Tổng đếm hiện tại "+dem+".");
    }else{
      if(!grouped){start=trial;oldDem=dem-Number(ok)} grouped++;
      if(trial===last-4)add(7,"Gộp "+grouped+" lần thử","Đã thực sự duyệt a từ "+start+" tới "+trial+", có thêm "+(dem-oldDem)+" cách hợp lệ; hình minh họa lần thử cuối của nhóm.");
    }
  }
  trial=a;add(8,"Dừng tại a = "+a,a+" × "+a+" ≥ "+N+". "+(a*a===N?"Hình vuông bị loại. ":"")+"Không còn số hàng hợp lệ; in "+dem+".","stop");
  return {output:String(dem),frames};
 },
 quiz:[quiz("Với N=12, thử a=2 thì b bằng bao nhiêu?",6,"12 // 2 = 6, chia hết."),quiz("a=4 có được đếm không? (YES/NO)","NO","4 × 4 = 16 ≥ 12, nên số hàng không nhỏ hơn số cột."),quiz("Có bao nhiêu cách hợp lệ với 12 học sinh?",3,"(1,12), (2,6), (3,4).")],
 mistake:{wrong:"Duyệt khi a*a <= N, đếm cả hình vuông.",why:"Đề yêu cầu a < b; với 16, cặp 4 × 4 không hợp lệ.",input:"16",wrongOutput:"3"},
 challenge:{input:"36",output:"4",why:"Bốn cặp hợp lệ: 1×36, 2×18, 3×12, 4×9; 6×6 không hợp lệ."},
 tests:[test("12","3","Ví dụ 1"),test("16","2","Ví dụ 2"),test("1","0","Một học sinh"),test("2","1","Hai học sinh"),test("13","1","Số nguyên tố"),test("9","1","Loại hình vuông 3×3"),test("36","4","Nhiều cặp, loại hình vuông"),test("24","4","Nhiều ước"),test("100","4","Hình vuông lớn"),test("1000000","24","Giới hạn lớn nhất")]
};
function ringSvg(M,K,now,step,prev,title,cyc=null,lookup=null){
 let s=bg("Vòng tròn · nhảy tiến đúng số ô",title)+r(22,78,280,221,"#fff","#aacbd6",16)+r(315,78,305,221,"#fff","#aacbd6",16);
 const cx=162,cy=181,R=83,pos=i=>[cx+R*Math.cos(-Math.PI/2+2*Math.PI*(i-1)/M),cy+R*Math.sin(-Math.PI/2+2*Math.PI*(i-1)/M)];
 s+=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="#edf7f6" stroke="#b2d3d3" stroke-width="3"/>`;
 if(prev!==null){
  const [x0,y0]=pos(prev),[x1,y1]=pos(now),arc=prev===M?`M${x0} ${y0} A${R} ${R} 0 1 1 ${2*cx-x0} ${2*cy-y0} A${R} ${R} 0 1 1 ${x1} ${y1}`:`M${x0} ${y0} A${R} ${R} 0 ${prev>M/2?1:0} 1 ${x1} ${y1}`;
  s+=path(arc,"#dca047",6);
 }
 let shown=M<=20?Array.from({length:M},(_,i)=>i+1):Array.from({length:12},(_,i)=>1+Math.floor(i*M/12));
 shown=[...new Set([...shown,now,...(prev===null?[]:[prev])])];
 shown.forEach(i=>{const [x,y]=pos(i),active=i===now,old=i===prev;let rr=M<=12?13:M<=20?10:5;s+=`<circle data-ring-cell="${i}" data-active="${active?1:0}" cx="${x}" cy="${y}" r="${active?16:rr}" fill="${active?"#2f9c91":old?"#edc06d":"#d9ebef"}" stroke="${active?"#186d68":"#79a9bb"}" stroke-width="1.4"/>`;if(M<=20||active)s+=t(x,y+4,i,active?13:M<=12?12:10,active?"#fff":"#356a82");});
 s+=t(cx,176,"Ô hiện tại",12,"#497d8d")+t(cx,202,now,27,"#157d75");
 s+=t(cx,289,M>20?"Vòng tỷ lệ · các ô mốc":"Theo chiều kim đồng hồ",12,"#587b8b");
 const rows=[["SỐ Ô M",M],["LẦN NHẢY ĐANG HIỂN THỊ",step+" / "+K],["Ô TRƯỚC",prev===null?"—":prev],["CHU KỲ",cyc===null?"—":cyc+" bước"],["VỊ TRÍ TRA HÀNH TRÌNH",lookup===null?"—":lookup]];
 rows.forEach((v,i)=>{let y=97+i*39;s+=t(331,y,v[0],11,"#658595","start")+t(604,y+18,v[1],20,i===1?"#17877a":"#255370","end")});
 return s;
}
const CK002={
 metric:{key:"o",label:"Ô đang đứng"},
 hook:"Nhảy theo chiều kim đồng hồ; nếu trở lại một ô đã gặp, các lần nhảy sau sẽ lặp lại đúng vòng cũ.",
 concept:[{title:"Ô số 1, không phải 0",text:"Đứng ở ô x, nhảy thêm x bước. Nếu qua M thì quay về 1. Công thức (2x−1) % M + 1 luôn trả ô từ 1 đến M."},{title:"Lưu lần đầu gặp từng ô",text:"Một ô đã gặp thì các bước sau từ ô đó giống hệt nhau, vì luật nhảy luôn phụ thuộc vào số ô hiện tại."},{title:"Bỏ qua chu kỳ trọn",text:"Nếu gặp lại ô ở bước cũ, chiều dài chu kỳ bằng số bước hiện tại trừ bước đầu gặp. Từ đó dùng phép dư tìm ô ở bước K."}],
 strategy:[{title:"Khởi tạo hành trình",formula:"o = 1; buoc = 0; dau = [-1] * (M + 1)",text:"Ghi lần đầu thấy mỗi ô; danh sách lich chứa ô đứng ở từng bước trước khi chuyển."},{title:"Mô phỏng tối đa M ô khác nhau",formula:"o = (o + o - 1) % M + 1",text:"Mỗi lần lưu ô và thời điểm, sau đó nhảy. Dừng khi đủ K hoặc ô hiện tại đã có trong dấu."},{title:"Tra đích khi gặp chu kỳ",formula:"vi_tri = batdau + (K - batdau) % chu_ky",text:"Vòng lặp bắt đầu từ batdau, không nhất thiết từ bước 0. Tra trực tiếp lich[vi_tri]."}],
 python:`M = int(input())
K = int(input())
o = 1
buoc = 0
dau = [-1] * (M + 1)
lich = []
while buoc < K and dau[o] == -1:
    dau[o] = buoc
    lich.append(o)
    o = (o + o - 1) % M + 1
    buoc += 1
if buoc < K:
    batdau = dau[o]
    chu_ky = buoc - batdau
    vi_tri = batdau + (K - batdau) % chu_ky
    o = lich[vi_tri]
print(o)`,
 parse(raw){const a=exact(raw,2);if(a.some(x=>x.length!==1))throw Error("Mỗi dòng có một số.");const [M,K]=a.map(x=>x[0]);if(M<2||M>500||K<1||K>1000000)throw Error("M từ 2 đến 500, K từ 1 đến 1.000.000.");return [M,K]},
 trace([M,K]){
   let o=1,buoc=0,dau=Array(M+1).fill(-1),lich=[],frames=[],batdau=null,cyc=null,lookup=null,prev=null,showStep=0;
   const add=(line,title,detail,lh=lich.length)=>frames.push(frame(line,title,detail,{M,K,o,buoc,da_luu:lh,batdau:batdau??"—",chu_ky:cyc??"—",vi_tri:lookup??"—"},ringSvg(M,K,o,showStep,prev,title,cyc,lookup)));
   add(6,"Bắt đầu ở ô 1","Chưa nhảy lần nào; chuẩn bị lưu hành trình.");
   const history=[];while(buoc<K&&dau[o]===-1){dau[o]=buoc;lich.push(o);let before=o;o=(o+o-1)%M+1;buoc++;history.push({o,buoc,prev:before})}
   for(let q=0;q<history.length;q++){
      const h=history[q],last=history.length;
      if(q<7||q>=last-4||last<=12){o=h.o;buoc=h.buoc;prev=h.prev;showStep=buoc;add(11,"Lần nhảy "+buoc,"Từ ô "+prev+" tiến "+prev+" bước; đến ô "+o+".",buoc);}
      else if(q===last-5){o=h.o;buoc=h.buoc;prev=null;showStep=buoc;add(11,"Gộp "+(q-6)+" lần nhảy","Đã mô phỏng đầy đủ các bước 8 tới "+buoc+"; hiện đang ở ô "+o+". Không vẽ một bước nhảy trực tiếp giả.",buoc);}
   }
   if(buoc<K){
      batdau=dau[o];cyc=buoc-batdau;prev=null;showStep=buoc;
      add(14,"Tìm chu kỳ lặp","Ô "+o+" đã xuất hiện tại bước "+batdau+". Chu kỳ dài "+cyc+" bước.");
      lookup=batdau+(K-batdau)%cyc;add(15,"Tìm chỉ số hành trình","Gộp "+Math.floor((K-batdau)/cyc)+" chu kỳ trọn tính từ bước "+batdau+"; lấy dư để tìm chỉ số "+lookup+".");
      o=lich[lookup];showStep=K;add(16,"Tra ô ở bước "+K,"Lấy ô lich["+lookup+"] = "+o+"; các vòng trọn không làm đổi ô đích.");
   }
   prev=null;showStep=K;add(17,"In ô đích","Sau đúng "+K+" lần nhảy, ô đứng là "+o+".");
   return {output:String(o),frames};
 },
 quiz:[quiz("M=5: bắt đầu ô 1, sau một lần nhảy ở ô nào?",2,"Từ 1 tiến một ô đến ô 2."),quiz("Sau mấy lần nhảy trở về ô 1 lần đầu?",4,"1 → 2 → 4 → 3 → 1, chu kỳ 4."),quiz("Sau đúng 6 lần nhảy đứng ở ô nào?",4,"6 % 4 = 2; hành trình tại bước 2 là ô 4.")],
 mistake:{wrong:"Dùng o = (o + o) % M, để ô bằng 0 khi chia hết.",why:"Ô số 0 không tồn tại. Ô số M là ô cuối vòng, nên phải dùng cách đánh số từ 1.",input:"2\n1",wrongOutput:"0"},
 challenge:{input:"6\n1000000",output:"4",why:"Bước 1 đến 2, bước 2 đến 4; từ bước 1 chu kỳ dài 2. Bước chẵn 1.000.000 đến ô 4."},
 tests:[test("5\n6","4","Ví dụ 1"),test("6\n5","2","Ví dụ 2"),test("2\n1","2","Đến ô M, không phải 0"),test("2\n1000000","2","Vòng lặp tại ô M"),test("5\n1","2","Một bước"),test("5\n4","1","Đúng chu kỳ"),test("6\n2","4","Chưa lặp"),test("6\n1000000","4","Tiền chu kỳ và K lớn"),test("8\n3","8","Đến ô cuối"),test("8\n999999","8","Lặp tại ô cuối"),test("500\n1","2","M lớn nhất")]
};
const lessons={MP001,SH003,CK002};
if(typeof module==="object"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
