/* GIẢI MÃ ĐỀ THI Bảng A · Trang 9. Hai mô hình SVG gốc, trạng thái từ lời giải. */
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
function split(raw){if(typeof raw!=="string")throw Error("Cần văn bản.");return raw.replace(/\r\n/g,"\n").replace(/\r/g,"\n").replace(/\n$/,"").split("\n")}
function nums(row,n){const a=row.trim().split(/[ \t]+/);if(a.length!==n||a.some(s=>!/^\d+$/.test(s)))throw Error("Sai số lượng hoặc dạng số.");return a.map(Number)}
function valid(x,l,h){if(!Number.isSafeInteger(x)||x<l||x>h)throw Error("Số ngoài giới hạn.");return x}
function queueParse(raw){const r=split(raw);if(r.length!==2)throw Error("Cần hai dòng.");const [N]=nums(r[0],1);valid(N,1,100000);const a=nums(r[1],N);if(a.some(x=>x!==5&&x!==10))throw Error("Chỉ nhận mệnh giá 5 hoặc 10.");return {N,a}}
function zigParse(raw){const r=split(raw);if(r.length!==2)throw Error("Cần hai dòng.");const [M,N]=nums(r[0],2),[R,C]=nums(r[1],2);valid(M,1,10000);valid(N,1,10000);valid(R,1,M);valid(C,1,N);return {M,N,R,C}}
const choose=(i,n)=>n<=80||i<=8||i>n-8||i%Math.ceil(n/65)===0;
function queueScene(v,a,info={}){
 let out=shell("HỘI CHỢ · QUẦY BÁN VÉ","Giá vé 5 nghìn đồng · phục vụ đúng thứ tự đầu hàng",P.teal);
 out+=chip(24,66,190,"TỜ 5 NGHÌN TRONG QUẦY",v.le??"—",P.blue)+chip(225,66,190,"ĐÃ PHỤC VỤ",(v.dem??0)+" / "+v.N,P.teal)+chip(426,66,190,"TIỀN ĐANG ĐƯA",info.index===undefined?"—":a[info.index]+" nghìn",P.violet);
 out+=r(24,126,592,142,"#fff","#c4dce7",15);
 if(!a.length)return out+bottom("Đọc N và mệnh giá của từng bạn theo đúng thứ tự.");
 const idx=info.index??0, first=Math.max(0,idx-1),count=Math.min(5,a.length-first);
 out+=r(40,148,142,74,info.failed?"#fce4e7":"#dceef8",info.failed?P.red:P.blue,12)+t(111,168,"QUẦY VÉ",12,P.blue,"middle")+t(111,191,v.le??"—",20,P.teal,"middle",850)+t(111,210,"tờ 5 nghìn",11,P.muted,"middle");
 for(let j=0;j<count;j++){const i=first+j,x=218+j*80,active=i===idx,done=i<(v.dem??0),col=active&&info.failed?P.red:done?P.teal:active?P.violet:P.blue;
 out+=`<circle cx="${x+25}" cy="158" r="10" fill="#d9e7ef" stroke="${col}"/><path d="M${x+9} 188 Q${x+9} 169 ${x+25} 169 Q${x+41} 169 ${x+41} 188 Z" fill="#d9e7ef" stroke="${col}"/>`;
 out+=r(x,196,50,27,done?"#d8f1e5":a[i]===5?"#e0ecfb":"#f0e7fa",col,6)+t(x+25,213,a[i]+"k",13,col,"middle")+t(x+25,237,"#"+(i+1),11,col,"middle");
 if(active)out+=mark(`M ${x+5} 244 H ${x+45}`,col,2);
 }
 out+=t(320,259,(info.failed?"DỪNG TẠI BẠN "+(idx+1):"Cửa sổ "+count+"/"+a.length+" bạn")+" · thứ tự gốc",11,info.failed?P.red:P.muted,"middle");
 return out+bottom(info.final?"Kết quả: "+v.dem+" bạn đầu hàng được phục vụ.":info.failed?"Không có tờ 5 nghìn để thối: dừng ngay, không bỏ qua.":info.paid?"Đã xử lý tiền của bạn "+(idx+1)+".":"Các bạn hiện theo đúng thứ tự; cửa sổ không đổi thứ tự hàng.",info.failed?P.red:P.teal)
}
const MP013={
 metric:{key:"le",label:"Số tờ 5 nghìn hiện có"},hook:"Chỉ phục vụ liên tiếp từ đầu hàng. Hết tiền lẻ lúc cần thối thì dừng ngay.",
 concept:[{title:"Tiền lẻ khởi đầu bằng 0",text:"Giá vé 5 nghìn đồng. Một bạn đưa 5 nghìn sẽ giúp thu ngân có thêm một tờ 5 nghìn để thối cho lượt sau."},{title:"Bạn đưa 10 nghìn phải thối",text:"Một bạn đưa 10 nghìn chỉ mua được nếu quầy còn ít nhất một tờ 5 nghìn. Khi thối lại, số tờ 5 nghìn giảm 1."},{title:"Không bỏ qua người đứng trước",text:"Nếu bạn đưa 10 nghìn mà quầy không có tờ 5 nghìn, dừng ngay. Không xử lý các bạn sau, dù họ có tờ 5 nghìn. Kết quả là số bạn liên tiếp đã mua vé."}],
 strategy:[{title:"Đọc và đặt biến",text:"Đọc N rồi danh sách tiền theo thứ tự, đặt le=0 và dem=0.",formula:"le = 0; dem = 0"},{title:"Xử lý tiền",text:"Tờ 5 tăng số tờ lẻ; tờ 10 và le>0 giảm một tờ lẻ. Nếu không thì break.",formula:"if tien == 5: le += 1; elif le > 0: le -= 1; else: break"},{title:"Đếm thành công",text:"Chỉ tăng dem khi giao dịch đã thành công. Sau khi dừng hoặc hết hàng, in dem.",formula:"dem += 1; print(dem)"}],
 python:"N = int(input())\na = list(map(int, input().split()))\nle = 0\ndem = 0\nfor tien in a:\n    if tien == 5:\n        le += 1\n    elif le > 0:\n        le -= 1\n    else:\n        break\n    dem += 1\nprint(dem)",
 parse:queueParse,
 trace({N,a}){valid(N,1,100000);if(!Array.isArray(a)||a.length!==N||a.some(x=>x!==5&&x!==10))throw Error("Danh sách sai.");const v={N},frames=[];let shown=[],failure=null,previous=0;
 const add=(ln,title,detail,info={})=>frames.push(frame(ln,title,detail,v,queueScene(v,shown,info)));
 add(1,"Đọc số bạn",`N = ${N}.`);shown=a;v.a=N<=14?a.join(", "):a.slice(0,7).join(", ")+" … "+a.slice(-3).join(", ")+" ("+N+" bạn)";add(2,"Đọc mệnh giá",`Đọc đủ ${N} bạn theo thứ tự.`);v.le=0;add(3,"Quầy chưa có tiền lẻ","le = 0.");v.dem=0;add(4,"Chưa phục vụ ai","dem = 0.");
 for(let i=0;i<N;i++){const tien=a[i],before=v.le,show=choose(i+1,N);v.tien=tien;v.vitri=i+1;
 if(tien===5){v.le++;if(show&&N<=80)add(7,"Nhận tờ 5 nghìn",`Tiền lẻ tăng từ ${before} thành ${v.le}.`,{index:i,paid:true});}
 else if(v.le>0){v.le--;if(show&&N<=80)add(9,"Thối lại tờ 5 nghìn",`Tiền lẻ giảm từ ${before} thành ${v.le}.`,{index:i,paid:true});}
 else{failure=i;const gap=i-previous;add(11,"Dừng ngay tại bạn "+(i+1),(gap?"Đã xử lý đủ "+gap+" bạn giữa các khung; ":"")+`Bạn ${i+1} đưa 10 nghìn nhưng le = 0, không thể thối. Không xử lý phần hàng sau.`,{index:i,failed:true});break;}
 v.dem++;if(show){const gap=i-previous;add(12,"Phục vụ xong bạn "+(i+1),(gap?"Đã xử lý đủ "+gap+" bạn giữa các khung; ":"")+`Bạn đưa ${tien} nghìn; số tờ lẻ ${before} → ${v.le}, đã phục vụ ${v.dem}/${N}.`,{index:i,paid:true});previous=i+1;}
 }
 const output=String(v.dem);v.output=output;add(13,"In số bạn liên tiếp",`In ${output}.`,{index:failure===null?N-1:failure,failed:failure!==null,final:true});return {output,frames};
 },
 quiz:[{prompt:"Ví dụ 1: sau bạn thứ nhất, quầy có mấy tờ 5 nghìn?",answer:"1",why:"Bạn 1 đưa 5 nghìn nên le tăng 1."},{prompt:"Bạn thứ hai đưa 10 nghìn, sau khi thối le là bao nhiêu?",answer:"0",why:"Dùng hết một tờ 5 nghìn để thối."},{prompt:"Ví dụ 1 phục vụ được mấy bạn?",answer:"4",why:"Bạn 5 đưa 10 nghìn khi quầy không còn tiền lẻ."}],
 mistake:{wrong:"else:\n    continue",why:"Bỏ qua người thiếu tiền thối để phục vụ người sau là trái yêu cầu liên tiếp.",input:"3\n10 5 10",wrongOutput:"2"},
 challenge:{input:"8\n5 5 10 5 10 10 10 5",output:"6",why:"Sau 6 bạn le = 0. Bạn 7 đưa 10 nghìn, dừng ngay."},
 tests:[test("5\n5 10 5 10 10","4","Ví dụ 1."),test("6\n5 5 10 10 5 10","6","Ví dụ 2."),test("1\n5","1","Một bạn trả đủ."),test("1\n10","0","Một bạn không có tiền thối."),test("3\n10 5 10","0","Không được bỏ người đầu."),test("4\n5 5 5 5","4","Toàn tờ 5."),test("4\n10 10 10 10","0","Toàn tờ 10."),test("4\n5 5 10 10","4","Dùng hết tiền lẻ ở cuối."),test("4\n5 10 10 5","2","Bạn 3 dừng, bạn sau không phục vụ."),test("8\n5 10 5 10 5 10 5 10","8","Luân phiên đủ tiền.")]
};
function zigScene(v,stage,fin=false){
 const {M,N,R,C}=v;let a=shell("BẢNG Ô VUÔNG · ĐƯỜNG CHỮ CHI","Hàng lẻ đi xuôi, hàng chẵn đi ngược",P.violet);
 a+=chip(24,66,190,"SỐ NHỎ NHẤT HÀNG",v.dau??"—",P.blue)+chip(225,66,190,"GIÁ TRỊ Ô",v.giatri??"—",P.teal)+chip(426,66,190,"TỔNG HÀNG",v.tong??"—",P.violet);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 if(R===undefined)return a+bottom("Bảng có "+M+" hàng × "+N+" cột. Đọc tiếp R và C.");
 const rh=Math.min(M,3),cw=Math.min(N,5),r0=Math.max(1,Math.min(R-1,M-rh+1)),c0=Math.max(1,Math.min(C-2,N-cw+1)),w=88,h=29,x0=320-cw*w/2,y0=159;
 for(let j=0;j<cw;j++)a+=t(x0+j*w+w/2,149,"C"+(c0+j),11,P.muted,"middle");
 for(let i=0;i<rh;i++){const rr=r0+i,y=y0+i*h,forward=rr%2===1,col=rr===R?P.teal:P.muted;
 a+=t(x0-9,y+17,"H"+rr,10,col,"end");
 for(let j=0;j<cw;j++){const cc=c0+j,num=forward?(rr-1)*N+cc:rr*N-cc+1,selected=rr===R&&cc===C;
 a+=r(x0+j*w+3,y,w-6,25,selected?"#d4f1e6":rr===R?"#e6f4f1":"#e9f1f8",selected?P.teal:"#cbdde7",5)+t(x0+j*w+w/2,y+17,num,String(num).length>6?10:12,selected?P.teal:P.ink,"middle",850);
 if(selected&&v.giatri!==undefined)a+=mark(`M ${x0+j*w+9} ${y+22} H ${x0+j*w+w-9}`,P.teal,2);
 }
 const edge=x0+cw*w+8,sign=forward?1:-1;
 if(edge+40<625)a+=mark(`M ${edge+(forward?0:22)} ${y+13} H ${edge+(forward?22:0)} l ${-sign*5} -4 M ${edge+(forward?22:0)} ${y+13} l ${-sign*5} 4`,col,2);
 }
 a+=t(320,260,"Cửa sổ "+rh+"×"+cw+" · bảng thật "+M+"×"+N+" · hàng "+R+(R%2?" đi xuôi":" đi ngược"),11,P.muted,"middle");
 return a+bottom(fin?"In giá trị "+v.giatri+" và tổng hàng "+v.tong+".":"Ô được hỏi: hàng "+R+", cột "+C+" · số trong mỗi ô theo tọa độ thật.",P.violet);
}
const LH014={
 metric:{key:"tong",label:"Tổng tất cả số trên hàng R"},hook:"Một hàng có N số liên tiếp nhưng thứ tự đổi theo chẵn/lẻ. Tìm đúng ô rồi tính tổng hàng không cần tạo lưới lớn.",
 concept:[{title:"Khoảng số của một hàng",text:"Trước hàng R có (R−1)×N số. Vì vậy số nhỏ nhất hàng R là (R−1)×N+1, số lớn nhất là R×N, bất kể điền xuôi hay ngược."},{title:"Chẵn lẻ quyết định giá trị ô",text:"Hàng lẻ cột C đi qua C−1 bước từ số nhỏ nhất, nên cộng C−1. Hàng chẵn cột C đi ngược qua C−1 bước từ số lớn nhất, nên trừ C−1."},{title:"Tổng không đổi vì đảo thứ tự",text:"Tổng N số liên tiếp bằng (số đầu + số cuối) × N // 2. Đảo thứ tự các số không đổi tổng, kể cả hàng chẵn."}],
 strategy:[{title:"Đọc và tính khoảng",text:"Dòng đầu M N, dòng hai R C; tính dau và cuoi của hàng.",formula:"dau = (R - 1) * N + 1; cuoi = R * N"},{title:"Xác định chiều",text:"Dùng R % 2 để xét hàng lẻ hay chẵn, tính giatri đúng chiều.",formula:"R % 2 == 1: dau + C - 1; nếu không: cuoi - C + 1"},{title:"Tính tổng và in",text:"Tính tổng cấp số cộng bằng chia nguyên, in giatri và tong cùng dòng.",formula:"tong = (dau + cuoi) * N // 2; print(giatri, tong)"}],
 python:"M, N = map(int, input().split())\nR, C = map(int, input().split())\ndau = (R - 1) * N + 1\ncuoi = R * N\nif R % 2 == 1:\n    giatri = dau + C - 1\nelse:\n    giatri = cuoi - C + 1\ntong = (dau + cuoi) * N // 2\nprint(giatri, tong)",
 parse:zigParse,
 trace({M,N,R,C}){valid(M,1,10000);valid(N,1,10000);valid(R,1,M);valid(C,1,N);const frames=[],v={M,N};const add=(ln,title,detail,fin=false)=>frames.push(frame(ln,title,detail,v,zigScene(v,ln,fin)));
 add(1,"Đọc kích thước",`${M} hàng, ${N} cột.`);v.R=R;v.C=C;add(2,"Đọc vị trí ô",`Hàng ${R}, cột ${C}.`);
 v.dau=(R-1)*N+1;add(3,"Số nhỏ nhất trong hàng",`(${R}−1)×${N}+1 = ${v.dau}.`);
 v.cuoi=R*N;add(4,"Số lớn nhất trong hàng",`${R}×${N} = ${v.cuoi}.`);
 if(R%2===1){v.giatri=v.dau+C-1;add(6,"Hàng lẻ đi xuôi",`${v.dau} + ${C} − 1 = ${v.giatri}.`)}
 else{v.giatri=v.cuoi-C+1;add(8,"Hàng chẵn đi ngược",`${v.cuoi} − ${C} + 1 = ${v.giatri}.`);}
 v.tong=(v.dau+v.cuoi)*N/2;add(9,"Tính tổng hàng",`(${v.dau} + ${v.cuoi}) × ${N} // 2 = ${v.tong}.`);
 const output=v.giatri+" "+v.tong;v.output=output;add(10,"In hai kết quả",`In ${output}.`,true);return {output,frames};
 },
 quiz:[{prompt:"Ví dụ 1: hàng 2 chứa những số nhỏ nhất và lớn nhất nào?",answer:"5 8",why:"Hàng 1 chứa 1..4, hàng 2 chứa 5..8."},{prompt:"Hàng 2 đi ngược, cột 2 là số bao nhiêu?",answer:"7",why:"Hàng 2 là 8, 7, 6, 5."},{prompt:"Tổng bốn số trên hàng 2?",answer:"26",why:"(5 + 8) × 4 // 2 = 26."}],
 mistake:{wrong:"giatri = dau + C - 1",why:"Dùng công thức hàng lẻ cho cả hàng chẵn, làm sai chiều.",input:"3 4\n2 2",wrongOutput:"6 26"},
 challenge:{input:"6 7\n6 3",output:"40 273",why:"Hàng 6 chứa 36..42, đi ngược: 42, 41, 40…; tổng (36+42)×7//2=273."},
 tests:[test("3 4\n2 2","7 26","Ví dụ 1."),test("4 5\n3 4","14 65","Ví dụ 2."),test("1 1\n1 1","1 1","Một ô."),test("1 10\n1 10","10 55","Cuối hàng lẻ."),test("2 4\n2 1","8 26","Đầu hàng chẵn."),test("2 4\n2 4","5 26","Cuối hàng chẵn."),test("3 1\n2 1","2 2","Một cột hàng chẵn."),test("3 3\n3 2","8 24","Hàng lẻ 3 cột."),test("10000 10000\n10000 1","100000000 999950005000","Giới hạn lớn nhất, cột đầu."),test("10000 10000\n10000 10000","99990001 999950005000","Giới hạn lớn nhất, cột cuối.")]
};
const lessons={MP013,LH014};if(typeof module!=="undefined"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS||(root.GMDT_LESSONS={}),lessons);
})(typeof window!=="undefined"?window:globalThis);
