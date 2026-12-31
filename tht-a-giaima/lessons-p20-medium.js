(function(root){
"use strict";
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const t=(x,y,v,size=17,fill="#254c69",anchor="middle",weight=700)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" fill="${fill}" font-weight="${weight}">${esc(v)}</text>`;
const r=(x,y,w,h,fill,stroke="none",rx=13)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>`;
const path=(d,stroke,width=3)=>`<path class="cross-highlight" data-draw="true" pathLength="1" d="${d}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
const bg=(title,subtitle)=>r(0,0,640,320,"#e8f5f7","#a9cedb",22)+r(15,14,610,53,"#d8eaf4","none",15)+t(320,35,title,21,"#1f486e")+t(320,55,subtitle,13,"#446781");
function ints(s){const a=s.trim().split(/\s+/);if(a.some(x=>!/^\d+$/.test(x)))throw Error("Chỉ nhập số nguyên không âm.");const n=a.map(Number);if(n.some(x=>!Number.isSafeInteger(x)))throw Error("Số vượt giới hạn dữ liệu.");return n}
function exact(raw,count){const lines=String(raw).trim().split(/\r?\n/);if(lines.length!==count)throw Error("Cần đúng "+count+" dòng như định dạng đề.");return lines.map(ints)}
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const test=(input,output,why)=>({input,output,why});
const quiz=(prompt,answer,why)=>({prompt,answer:String(answer),why});
function powerSvg(N,x,k,result,caption){
 let s=bg("Tháp khối nhựa · chia đôi",caption)+r(22,80,596,148,"#fff","#a9c9d9",15)+t(320,105,"BAN ĐẦU: "+N+" viên",14);
 if(x!==null){const vals=[];for(let j=0;j<=k;j++)vals.push(N/2**j);let shown=vals.length<=7?vals:[...vals.slice(0,3),"…",...vals.slice(-3)];shown.forEach((v,j)=>{const w=78,px=40+j*81;s+=r(px,124,w,54,j===shown.length-1?"#bdeedd":"#e1edf4","#a8cbd5",9)+t(px+w/2,155,v,String(v).length>5?15:19);if(j<shown.length-1)s+=path("M"+(px+w)+" 151 h3","#44958e",2)});}
 s+=t(320,209,x===null?"Chưa khởi tạo":k+" lần chia · còn "+x,16,"#32766f")+r(22,241,596,59,"#e0f3e8","#a9d7be",13)+t(44,277,"KẾT LUẬN",15,"#477568","start")+t(592,278,result||"—",28,result==="NO"?"#a14c2c":"#1c826f","end");
 return s;
}
const SH024={
 metric:{key:"x",label:"Số viên còn lại"},
 hook:"Chia đôi cho đến khi không chia được nữa: chỉ còn một viên mới là lũy thừa của hai.",
 concept:[{title:"Lũy thừa hai",text:"1=2^0; mỗi bước nhân đôi tạo 2,4,8,… Không nhầm với mọi số chẵn."},{title:"Tháo tầng",text:"Nếu số hiện tại chẵn, chia nguyên cho 2 để bỏ đúng một thừa số 2."},{title:"Điểm dừng",text:"Số nguyên dương giảm dần; tới số lẻ thì dừng. Chỉ 1 là dấu hiệu đúng chuẩn."}],
 strategy:[{title:"Giữ số ban đầu",formula:"x=N",text:"Dùng x để thử, không làm mất N."},{title:"Chia khi chẵn",formula:"while x%2==0: x=x//2",text:"Mỗi lượt x giảm một nửa."},{title:"Kết luận",formula:"x==1",text:"YES nếu còn 1, NO nếu còn số lẻ khác."}],
 python:`N = int(input())
x = N
while x % 2 == 0:
    x = x // 2
if x == 1:
    print("YES")
else:
    print("NO")`,
 parse(raw){const [[N]]=exact(raw,1);if(ints(String(raw)).length!==1||N<1||N>1000000)throw Error("N từ 1 đến 1000000.");return N},
 trace(N){let x=null,k=0,result="",frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N,x:x??"—",k,ket_qua:result||"—"},powerSvg(N,x,k,result,title)));
 add(1,"Đọc dữ liệu","Có "+N+" viên.");x=N;add(2,"Khởi tạo","Số viên cần kiểm tra là "+x+".");while(x%2===0){x/=2;k++;if(k<=5||x%2!==0)add(4,k>6?"Gộp "+(k-5)+" lượt chia":"Chia đôi lần "+k,"Sau "+k+" lần chia nguyên cho 2 còn "+x+".");}
 add(3,"Dừng vòng lặp",x+" là số lẻ.");result=x===1?"YES":"NO";add(result==="YES"?6:8,"In kết quả","Còn "+x+" nên in "+result+".");return {output:result,frames}},
 quiz:[quiz("32 chia đôi lần đầu còn bao nhiêu?",16,"32//2=16."),quiz("Sau mấy lần chia, 32 còn 1?",5,"32→16→8→4→2→1."),quiz("Kết quả in ra?","YES","Chỉ còn 1.")],
 mistake:{wrong:"Chỉ kiểm tra N chẵn.",why:"24 chẵn nhưng có thừa số lẻ 3; 1 cũng đạt chuẩn dù lẻ.",input:"24",wrongOutput:"YES"},
 challenge:test("524288","YES","2^19; chia 19 lần mới còn 1."),
 tests:[test("32","YES","Ví dụ 1."),test("24","NO","Ví dụ 2."),test("1","YES","2^0."),test("2","YES","2^1."),test("3","NO","Lẻ khác 1."),test("4","YES","2^2."),test("6","NO","Còn 3."),test("7","NO","Lẻ."),test("64","YES","2^6."),test("1000000","NO","Còn 15625."),test("524288","YES","Lũy thừa lớn nhất trong giới hạn.")]
};
function ticketSvg(N,x,s,dem,caption){
 let z=bg("Vé hội chợ · kiểm chữ số",caption)+r(22,80,596,148,"#fff","#acd1dd",15)+t(320,105,x===null?"Chờ duyệt vé":"VÉ SỐ "+x+" / "+N,17,"#377e85");
 if(s!==null){let seen="";const left=320-s.length*38;[...s].forEach((c,i)=>{const repeated=seen.includes(c);seen+=c;let px=left+i*76;z+=`<g data-digit="${c}" data-repeat="${repeated?1:0}">`+r(px,120,67,69,repeated?"#faddc8":"#cae9dc",repeated?"#d48960":"#9bcdbb",11)+t(px+33.5,154,c,28,repeated?"#a24c32":"#1d7969")+t(px+33.5,177,repeated?"Lặp":"Mới",12)+ "</g>"});z+=t(320,213,"Số chữ số: "+s.length+" · số chữ số khác nhau: "+new Set(s).size,16);}
 return z+r(22,243,596,57,"#e1f3eb","#a8d6bd",13)+t(43,277,"HUY HIỆU ĐÃ ĐẾM",15,"#467568","start")+t(594,280,dem??"—",28,"#1f8273","end");
}
const CS038={
 metric:{key:"dem",label:"Số vé đạt chuẩn"},
 hook:"Mỗi vé chỉ nhận huy hiệu nếu từng chữ số xuất hiện đúng một lần.",
 concept:[{title:"Xâu chữ số",text:"str(x) chuyển số thành các ký tự thập phân, chẳng hạn 120 thành '120'."},{title:"Tập hợp",text:"set(s) giữ mỗi ký tự đúng một lần; len(set(s)) đếm số chữ số phân biệt."},{title:"Dấu hiệu trùng",text:"Nếu độ dài tập nhỏ hơn độ dài xâu, có ít nhất một chữ số lặp. Số 0 bên trong cũng là chữ số."}],
 strategy:[{title:"Duyệt đầy đủ",formula:"for x in range(1,N+1)",text:"Không bỏ N, không tính số 0."},{title:"Xét chữ số",formula:"s=str(x); len(s)==len(set(s))",text:"So sánh số ký tự trước và sau khi gộp trùng."},{title:"Cộng huy hiệu",formula:"dem += 1",text:"Tăng đếm đúng một lần cho vé hợp lệ; in cuối cùng."}],
 python:`N = int(input())
dem = 0
for x in range(1, N + 1):
    s = str(x)
    if len(s) == len(set(s)):
        dem = dem + 1
print(dem)`,
 parse(raw){const a=exact(raw,1)[0];if(a.length!==1||a[0]<1||a[0]>100000)throw Error("N từ 1 đến 100000.");return a[0]},
 trace(N){let x=null,s=null,dem=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N,x:x??"—",s:s??"—",dem:dem??"—"},ticketSvg(N,x,s,dem,title)));
 add(1,"Đọc N","Xét các vé từ 1 đến "+N+".");dem=0;add(2,"Khởi tạo","Chưa vé nào được xét.");let prev=0;for(x=1;x<=N;x++){s=String(x);const ok=s.length===new Set(s).size;if(ok)dem++;if(x<=4||x===11||x===22||x>=N-2){const skip=x-prev-1;add(ok?6:5,skip>0?"Gộp "+(skip+1)+" vé đến "+x:"Vé "+x, (skip>0?"Đã xử lý đủ vé "+(prev+1)+" đến "+x+". ":"")+(ok?"Vé cuối không lặp, cộng 1.":"Vé cuối lặp chữ số, không cộng.")+" Tổng hiện tại "+dem+".");prev=x;}}
 x=N;s=String(N);add(7,"In tổng","Đã xét đủ "+N+" vé.");return{output:String(dem),frames}},
 quiz:[quiz("Vé 11 có được huy hiệu không?","Không","Hai chữ số 1 lặp."),quiz("Có bao nhiêu vé bị loại từ 1 tới 25?",2,"11 và 22."),quiz("Tổng huy hiệu cần chuẩn bị?",23,"25−2=23.")],
 mistake:{wrong:"Chỉ so sánh chữ số đứng cạnh nhau.",why:"101 có hai chữ số 1 cách nhau. Cần kiểm toàn xâu.",input:"101",wrongOutput:"91"},
 challenge:test("1000","738","9 số một chữ số, 81 số hai chữ số, 648 số ba chữ số; 1000 lặp 0."),
 tests:[test("25","23","Ví dụ 1."),test("120","99","Ví dụ 2."),test("1","1","Một vé."),test("9","9","Đều khác."),test("10","10","10 có hai chữ số khác."),test("11","10","11 lặp."),test("99","90","Bỏ 9 vé lặp."),test("100","90","100 lặp 0."),test("102","91","102 đạt."),test("999","738","Đếm theo số chữ số."),test("100000","32490","100000 lặp 0.")]
};
function oddSvg(a,i,x,orig,tong,caption){
 let z=bg("Dãy số · nhặt vị trí lẻ",caption)+r(22,79,596,130,"#fff","#a9cfda",15);
 const marks=a.length<=8?Array.from({length:a.length},(_,j)=>j):[0,1,2,-1,Math.max(3,Math.min(i??3,a.length-3)),a.length-2,a.length-1].filter((v,j,arr)=>arr.indexOf(v)===j);
 marks.forEach((j,h)=>{const px=34+h*80;if(j<0){z+=t(px+36,157,"…",26);return;}const selected=j%2===0,active=j===i;z+=`<g data-pos="${j+1}" data-number="${a[j]}" data-pick="${selected?1:0}">`+t(px+36,103,"Vị trí "+(j+1),11)+r(px,113,72,53,active?"#9bdfcd":selected?"#d8f1e5":"#e8edf1",active?"#218c7a":"#aacbd0",8)+t(px+36,145,a[j],String(a[j]).length>5?13:18)+t(px+36,185,selected?"Chọn":"Bỏ qua",12)+"</g>"});
 z+=r(22,220,385,79,"#eef7eb","#a8d5bf",12)+t(40,241,"ĐƯA VỀ LẺ",12,"#477e71","start")+t(215,277,i===null?"—":orig+" → "+x,24,"#248376")+r(419,220,199,79,"#d2efdf","#a8d5bf",12)+t(519,243,"TỔNG ĐÃ CỘNG",12)+t(519,278,tong??"—",24,"#157868");return z;
}
const DS162={
 metric:{key:"tong",label:"Tổng số lẻ đã cộng"},
 hook:"Chọn vị trí 1,3,5,… rồi chia 2 từng số cho tới khi lẻ, mới cộng vào tổng.",
 concept:[{title:"Vị trí khác giá trị",text:"Vị trí trong đề tính từ 1; Python đánh chỉ số từ 0. Chỉ số 0,2,4,… tương ứng vị trí lẻ."},{title:"Số lẻ cuối",text:"Khi x chẵn, x//2; lặp cho đến khi x%2==1. Nếu x đã lẻ, giữ nguyên."},{title:"Tổng đúng",text:"Mỗi vị trí lẻ góp một số lẻ cuối, kể cả phần tử 1. Vị trí chẵn không góp."}],
 strategy:[{title:"Nhảy từng hai phần tử",formula:"range(0,N,2)",text:"Chỉ xét chỉ số chẵn của Python."},{title:"Chia tới lẻ",formula:"while x%2==0: x=x//2",text:"Biến x tạm để dãy gốc không đổi."},{title:"Cộng từng số lẻ",formula:"tong=tong+x",text:"Cộng sau vòng chia, in kết quả."}],
 python:`N = int(input())
a = list(map(int, input().split()))
tong = 0
for i in range(0, N, 2):
    x = a[i]
    while x % 2 == 0:
        x = x // 2
    tong = tong + x
print(tong)`,
 parse(raw){const [h,a]=exact(raw,2);if(h.length!==1||h[0]<1||h[0]>100000||a.length!==h[0]||a.some(x=>x<1||x>1000000))throw Error("N từ 1 đến 100000; đúng N số từ 1 đến 1000000.");return a},
 trace(a){let i=null,x=null,tong=null,orig=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N:a.length,i:i??"—",vi_tri:i===null?"—":i+1,x:x??"—",tong:tong??"—"},oddSvg(a,i,x,orig,tong,title)));
 add(2,"Đọc dãy","Có "+a.length+" phần tử.");tong=0;add(3,"Khởi tạo","Tổng bằng 0.");let prev=-2;
 for(i=0;i<a.length;i+=2){x=orig=a[i];let k=0,show=i<4||i>=a.length-4;if(show&&i<4)add(5,"Chọn vị trí "+(i+1),"Giá trị gốc "+orig+".");while(x%2===0){x/=2;k++;if(show&&i<4&&k<=3)add(7,"Chia đôi số đang chọn","Lượt "+k+": còn "+x+".");}
 tong+=x;if(show){const skip=(i-prev)/2-1;add(8,skip>0?"Gộp "+(skip+1)+" vị trí lẻ":"Cộng vị trí "+(i+1),(skip>0?"Đã xử lý đầy đủ vị trí lẻ từ "+(prev+3)+" đến "+(i+1)+". ":"")+"Phần tử đang xét: "+orig+" chia "+k+" lần còn "+x+"; tổng "+tong+".");prev=i;}}
 i=2*Math.floor((a.length-1)/2);add(9,"In kết quả","Đã cộng mọi vị trí lẻ.");return{output:String(tong),frames}},
 quiz:[quiz("Chọn những vị trí nào từ dãy 1,2,4,8?","1 và 3","Vị trí tính từ 1."),quiz("Số 4 đưa về lẻ được bao nhiêu?",1,"4→2→1."),quiz("Tổng cuối?",2,"1+1=2.")],
 mistake:{wrong:"Cộng giá trị gốc ở vị trí lẻ.",why:"Phải chia 2 tới lẻ trước khi cộng.",input:"4\n1 2 4 8",wrongOutput:"5"},
 challenge:test("7\n12 99 40 100 7 88 64","16","3+5+7+1=16."),
 tests:[test("4\n1 2 4 8","2","Ví dụ 1."),test("1\n2","1","Ví dụ 2."),test("1\n1","1","Đã lẻ."),test("1\n1000000","15625","Chia 6 lần."),test("2\n3 999999","3","Bỏ vị trí 2."),test("3\n6 8 10","8","3+5."),test("5\n9 2 14 8 16","17","9+7+1."),test("3\n999999 1 999999","1999998","Hai số lẻ lớn."),test("4\n2 2 2 2","2","Hai vị trí."),test("5\n1 1 1 1 1","3","Ba vị trí."),test("7\n12 99 40 100 7 88 64","16","Thử thách.")]
};
const lessons={SH024,CS038,DS162};
if(typeof module==="object"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis)
