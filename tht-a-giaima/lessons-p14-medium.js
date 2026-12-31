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
function mountainSvg(a,i,p,ans,title){
 const n=a.length,start=Math.max(0,Math.min(i-5,n-10)),end=Math.min(n,start+10),vals=a.slice(start,end),low=Math.min(...vals),high=Math.max(...vals),w=530/Math.max(1,vals.length-1),point=j=>[55+(j-start)*w,211-(a[j]-low)*103/Math.max(1,high-low)];
 let s=bg("Đường mòn · tăng rồi giảm nghiêm ngặt",title)+r(21,79,598,165,"#fff","#a9c9d9",15);
 s+=t(38,101,"ĐIỂM "+(start+1)+"–"+end+" / "+n+(n>10?" · cửa sổ liền kề":""),12,"#628393","start");
 for(let j=start+1;j<end;j++){const [x1,y1]=point(j-1),[x2,y2]=point(j),color=j<=i?(p!==null&&j>p?"#d3a15e":"#5caf9e"):"#b9d0d6";
  s+=j<=i?path(`M${x1} ${y1}L${x2} ${y2}`,color,3):`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${color}" stroke-width="2.5"/>`;
 }
 for(let j=start;j<end;j++){
  const [x,y]=point(j),active=j===i,peak=j===p;
  s+=`<g data-height-pos="${j}" data-height="${a[j]}" data-visited="${j<=i?1:0}">`+`<circle cx="${x}" cy="${y}" r="${active?8:5.5}" fill="${active?"#e1b463":peak?"#d7a976":"#75b8c4"}" stroke="#5b909f" stroke-width="1.4"/>`+t(x,y-10,a[j],String(a[j]).length>5?10:12,"#416f81")+t(x,233,j+1,11,"#6a8b97")+"</g>";
 }
 s+=r(21,257,291,43,"#e4f0f8","#b4ced8",11)+r(328,257,291,43,"#e2f3e9","#acd1bf",11)+t(166,284,"ĐIỂM "+(i+1)+" · ĐỈNH "+(p===null?"—":p+1),18,"#367b91")+t(473,284,ans??(p===null?"ĐANG LEO":"ĐANG KIỂM XUỐNG"),17,"#168576");
 return s;
}
const DL090={
 metric:{key:"i",label:"Chỉ số đang xét"},
 hook:"Đi lên đúng một lần rồi đi xuống đúng một lần. Đỉnh phải nằm giữa, hai điểm kề nhau không được bằng độ cao.",
 concept:[{title:"Leo dốc tăng nghiêm ngặt",text:"Từ đầu, cứ sang điểm kế nếu điểm sau cao hơn điểm trước. Không chấp nhận bằng nhau."},{title:"Đỉnh không được ở đầu hay cuối",text:"Phải có ít nhất một bước tăng và ít nhất một bước giảm. Dãy chỉ tăng hoặc chỉ giảm không phải ngọn núi."},{title:"Xuống dốc tới tận cuối",text:"Từ đỉnh chỉ được giảm nghiêm ngặt. Nếu gặp bằng nhau hoặc tăng lại thì dãy sai."}],
 strategy:[{title:"Tìm điểm dừng leo",formula:"while i+1 < N and a[i] < a[i+1]: i += 1",text:"Bắt đầu i=0, đi theo cặp kề nhau."},{title:"Kiểm đỉnh ở giữa",formula:"p = i; if p==0 or p==N-1: ans='NO'",text:"Đỉnh phải khác đầu và cuối."},{title:"Kiểm dốc xuống",formula:"while i+1 < N and a[i] > a[i+1]: i += 1",text:"Chỉ in YES nếu đi tới đúng N−1; nếu dừng sớm vì bằng nhau hoặc tăng lại thì NO."}],
 python:`N = int(input())
a = list(map(int, input().split()))
i = 0
while i + 1 < N and a[i] < a[i + 1]:
    i += 1
p = i
if p == 0 or p == N - 1:
    ans = "NO"
else:
    while i + 1 < N and a[i] > a[i + 1]:
        i += 1
    if i == N - 1:
        ans = "YES"
    else:
        ans = "NO"
print(ans)`,
 parse(raw){const [first,a]=exact(raw,2);if(first.length!==1)throw Error("Dòng 1 chứa N.");const N=first[0];if(N<3||N>10000||a.length!==N||a.some(v=>v<1||v>1000000))throw Error("3 ≤ N ≤ 10.000, đúng N độ cao từ 1 đến 1.000.000.");return {N,a}},
 trace({N,a}){let i=0,p=null,ans=null,frames=[];
  const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N,i,p:p??"—",a_i:a[i],a_ke:i+1<N?a[i+1]:"—",ans:ans??"—"},mountainSvg(a,i,p,ans,title)));
  add(3,"Bắt đầu điểm đầu","Độ cao đầu "+a[0]+", chỉ số i=0.");
  let histo=[];while(i+1<N&&a[i]<a[i+1]){i++;histo.push(i)}
  function show(steps,up){steps.forEach((v,q)=>{i=v;const line=up?5:11,len=steps.length;
    if(q<5||q>=len-3||len<=9)add(line,up?"Leo đến điểm "+(i+1):"Xuống đến điểm "+(i+1),a[i-1]+(up?" < ":" > ")+a[i]+". Duyệt đúng một cạnh liền kề.");
    else if(q===len-4)add(line,"Gộp "+(q-4)+" bước "+(up?"leo":"xuống"),"Đã kiểm thật mọi cặp liền kề từ điểm "+steps[5]+" tới "+(i+1)+", đều "+(up?"tăng":"giảm")+" nghiêm ngặt. Hình hiện cửa sổ cuối nhóm.");
  });}
  show(histo,true);p=i;add(6,"Dừng leo tại điểm "+(p+1),"Đỉnh ứng viên chỉ số "+p+".");
  if(p===0||p===N-1){ans="NO";add(8,"Đỉnh không ở giữa",p===0?"Không có bước tăng.":"Chỉ tăng, không có bước giảm.");}
  else{histo=[];while(i+1<N&&a[i]>a[i+1]){i++;histo.push(i)}show(histo,false);
   ans=i===N-1?"YES":"NO";add(ans==="YES"?13:15,ans==="YES"?"Xuống tới điểm cuối":"Dừng sớm",ans==="YES"?"Đã tăng nghiêm ngặt đến đỉnh và giảm nghiêm ngặt tới cuối.":"Tại cặp "+a[i]+", "+a[i+1]+" không giảm nghiêm ngặt.");
  }
  add(16,"In kết quả","In "+ans+".");
  return {output:ans,frames};
 },
 quiz:[quiz("2,5,9,14,10,3: độ cao đỉnh là gì?",14,"Tăng đến 14 rồi giảm."),quiz("Đỉnh nằm vị trí thứ mấy (đếm từ 1)?",4,"14 nằm ở điểm thứ tư, khác đầu và cuối."),quiz("Dãy này có là ngọn núi chuẩn không?","YES","Tăng nghiêm ngặt rồi giảm nghiêm ngặt.")],
 mistake:{wrong:"Cho phép hai độ cao bằng nhau bằng dấu <= hoặc >=.",why:"Dãy phải tăng và giảm nghiêm ngặt; hai số 4 liền nhau làm dãy sai.",input:"5\n1 4 4 3 2",wrongOutput:"YES"},
 challenge:{input:"5\n2 7 5 8 1",output:"NO",why:"Sau đỉnh ứng viên 7 giảm tới 5 rồi tăng lại 8, không giảm đến cuối."},
 tests:[test("6\n2 5 9 14 10 3","YES","Ví dụ 1"),test("5\n1 4 4 3 2","NO","Ví dụ 2"),test("3\n1 2 1","YES","Ngọn núi nhỏ nhất"),test("3\n1 2 3","NO","Chỉ tăng"),test("3\n3 2 1","NO","Chỉ giảm"),test("3\n1 1 1","NO","Bằng nhau"),test("5\n2 7 5 8 1","NO","Tăng lại sau giảm"),test("4\n1 3 2 2","NO","Bằng nhau cuối"),test("3\n1 1000000 1","YES","Đỉnh cao nhất"),test("10000\n"+Array.from({length:10000},(_,i)=>i<5000?i+2:10000-i).join(" "),"YES","N lớn nhất")]
};
function pairSvg(g,x,v2,v3,code,u,w,them,tong,title){
 let s=bg("Ghép cặp · đủ hai thừa số 2 và một 3",title)+r(21,79,598,132,"#fff","#a9c9d9",15);
 for(let j=0;j<6;j++){const x0=30+j*97,active=(u===null&&code===j)||(u!==null&&(u===j||w===j));
  s+=`<g data-group="${j}" data-count="${g[j]}" data-active="${active?1:0}">`+r(x0,95,91,93,active?"#f6db9f":"#e5eff6",active?"#d0a45f":"#b1cdd5",10)+t(x0+45.5,115,"MÃ "+j,12,"#5c8293")+t(x0+45.5,138,"2^"+Math.floor(j/2)+" · 3^"+(j%2),13,"#4f798e")+t(x0+45.5,176,g[j],String(g[j]).length>5?18:24,active?"#a16e36":"#2b6b84")+"</g>";
 }
 s+=t(37,202,u===null?(x===null?"Chưa phân nhóm":"Số "+x+" → v2="+v2+", v3="+v3+", mã "+code):"Thử nhóm "+u+" với "+w,13,"#578192","start");
 s+=r(21,224,291,76,"#e4eff8","#b1ccd9",13)+r(328,224,291,76,"#e2f3e9","#acd2bf",13)+t(166,245,"SỐ CẶP MỚI",12,"#588294")+t(166,281,them??"—",String(them??"").length>8?20:27,"#2b6d84")+t(473,245,"TỔNG CẶP",12,"#56877b")+t(473,281,tong??"—",String(tong??"").length>8?20:27,"#168778");
 return s;
}
const DT098={
 metric:{key:"tong",label:"Tổng số cặp hợp lệ"},
 hook:"Tích chia hết 12 cần ít nhất hai thừa số 2 và một thừa số 3. Chia dãy vào sáu nhóm để không thử từng cặp chỉ số.",
 concept:[{title:"12 = 2×2×3",text:"Chỉ cần biết mỗi số có 0,1,hay ít nhất 2 thừa số 2, và có hay không thừa số 3. Số thừa số vượt mức cần có thể gộp."},{title:"Sáu nhóm trạng thái",text:"v2 ∈ {0,1,2}, v3 ∈ {0,1}. Mã v2×2+v3 từ 0 đến 5; đếm số phần tử mỗi nhóm."},{title:"Đếm cặp nhóm không lặp",text:"Hai nhóm ghép hợp lệ nếu tổng v2≥2 và tổng v3≥1. Khác nhóm có g[u]×g[w] cặp; cùng nhóm có g[u]×(g[u]−1)//2 cặp chỉ số."}],
 strategy:[{title:"Tìm số thừa số cần thiết",formula:"v2 = 2 nếu x%4==0, 1 nếu x%2==0, else 0",text:"v3=1 nếu x chia hết cho 3. Mã nhóm = v2×2+v3."},{title:"Đếm sáu nhóm",formula:"g[code] += 1",text:"Thêm mỗi phần tử đúng một lần vào nhóm của nó."},{title:"Duyệt 21 cặp nhóm",formula:"if u//2+w//2>=2 and u%2+w%2>=1:",text:"Duyệt u≤w để không đếm ngược. Tính cặp cùng/khác nhóm, cộng tổng."}],
 python:`N = int(input())
a = list(map(int, input().split()))
g = [0] * 6
for x in a:
    if x % 4 == 0:
        v2 = 2
    elif x % 2 == 0:
        v2 = 1
    else:
        v2 = 0
    v3 = int(x % 3 == 0)
    code = v2 * 2 + v3
    g[code] += 1
tong = 0
for u in range(6):
    for w in range(u, 6):
        them = 0
        if u // 2 + w // 2 >= 2 and u % 2 + w % 2 >= 1:
            if u == w:
                them = g[u] * (g[u] - 1) // 2
            else:
                them = g[u] * g[w]
        tong += them
print(tong)`,
 parse(raw){const [first,a]=exact(raw,2);if(first.length!==1)throw Error("Dòng 1 chứa N.");const N=first[0];if(N<2||N>100000||a.length!==N||a.some(v=>v<1||v>1000000))throw Error("2 ≤ N ≤ 100.000, đúng N số từ 1 đến 1.000.000.");return {N,a}},
 trace({N,a}){let g=Array(6).fill(0),x=null,v2=null,v3=null,code=null,u=null,w=null,them=null,tong=null,read=0,frames=[];
  const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N,x:x??"—",v2:v2??"—",v3:v3??"—",code:code??"—",da_phan:read,g:g.join(" "),u:u??"—",w:w??"—",them:them??"—",tong:tong??"—"},pairSvg(g,x,v2,v3,code,u,w,them,tong,title)));
  add(3,"Khởi tạo sáu nhóm","Mỗi nhóm bắt đầu từ tần suất 0.");
  let group=0,start=0;
  for(let j=0;j<N;j++){x=a[j];v2=x%4===0?2:x%2===0?1:0;v3=Number(x%3===0);code=v2*2+v3;g[code]++;read=j+1;
   if(j<6||j>=N-4||N<=11)add(13,"Phân nhóm phần tử "+(j+1),x+" có v2="+v2+", v3="+v3+"; mã "+code+" tăng lên "+g[code]+".");
   else{if(!group)start=j;group++;if(j===N-5)add(13,"Gộp "+group+" phần tử","Đã phân nhóm thật các phần tử "+(start+1)+" tới "+(j+1)+". Hình ghi đúng tần suất sáu nhóm tại cuối nhóm.");}
  }
  tong=0;add(14,"Bắt đầu đếm cặp nhóm","Có đủ "+N+" phần tử trong sáu nhóm; bắt đầu xét u≤w.");
  for(let i=0;i<6;i++)for(let j=i;j<6;j++){u=i;w=j;const ok=Math.floor(u/2)+Math.floor(w/2)>=2&&u%2+w%2>=1;them=ok?(u===w?g[u]*(g[u]-1)/2:g[u]*g[w]):0;tong+=them;add(23,"Xét nhóm "+u+" và "+w,(ok?"Đủ thừa số 2 và 3.":"Thiếu thừa số cần.")+" Thêm "+them+" cặp, tổng "+tong+".");}
  add(24,"In tổng số cặp","Tổng số cặp chỉ số hợp lệ = "+tong+".");
  return {output:String(tong),frames};
 },
 quiz:[quiz("4 có v2 tối đa là bao nhiêu?",2,"4=2×2; có đủ hai thừa số 2."),quiz("3 có v3 bằng bao nhiêu?",1,"3 có một thừa số 3."),quiz("Dãy 4 3 6 2 12 có mấy cặp hợp lệ?",7,"Các cặp đúng được mô tả trong ví dụ: 7.")],
 mistake:{wrong:"Chỉ yêu cầu tích chia hết 6 thay vì 12.",why:"12 cần hai thừa số 2. Tích 2×3=6 không chia hết 12.",input:"2\n2 3",wrongOutput:"1"},
 challenge:{input:"4\n12 12 12 12",output:"6",why:"Mọi cặp chỉ số đều hợp lệ: 4×3//2 = 6."},
 tests:[test("5\n4 3 6 2 12","7","Ví dụ 1"),test("4\n2 6 6 5","3","Ví dụ 2"),test("2\n2 3","0","Chia 6 chưa đủ 12"),test("2\n4 3","1","Hai thừa số 2 và một 3"),test("2\n6 6","1","Cùng nhóm"),test("2\n1 12","1","Mỗi cặp chỉ số khác nhau"),test("4\n1 1 1 1","0","Không có cặp"),test("4\n12 12 12 12","6","Cặp cùng nhóm"),test("100000\n"+Array(100000).fill(12).join(" "),"4999950000","N lớn nhất, tất cả hợp lệ"),test("2\n1000000 3","1","Giá trị lớn nhất")]
};
function scannerSvg(N,i,arrival,d,old1,old2,chosen,start,free1,free2,c1,c2,title){
 let s=bg("Bưu cục · hai máy quét song song",title)+r(21,79,598,148,"#fff","#aacbd6",15);
 const maxT=Math.max(1,free1,free2,arrival??0),scale=v=>116+v/maxT*474;
 for(let q=1;q<=2;q++){const yy=126+(q-1)*64,free=q===1?free1:free2,old=q===1?old1:old2,on=chosen===q;
  s+=`<g data-machine="${q}" data-free="${free}" data-count="${q===1?c1:c2}" data-selected="${on?1:0}">`+t(39,yy+5,"M"+q,16,"#537f91","start")+path(`M116 ${yy}H590`,"#aacad8",2);
  if(on&&start!==null){const x=scale(start),x2=scale(free);s+=`<rect data-job-start="${start}" data-job-end="${free}" x="${x}" y="${yy-10}" width="${Math.max(0.7,x2-x)}" height="20" rx="5" fill="#89cdb6" stroke="#5aab97" stroke-width="1.2"/>`;}
  s+=`<circle cx="${scale(free)}" cy="${yy}" r="6.5" fill="${on?"#288e7d":"#689eb6"}"/>`+t(590,yy-14,"rảnh "+free,14,"#3d7689","end")+"</g>";
 }
 s+=t(37,218,"Chỉ vẽ khoảng xử lý kiện mới nhất · các chấm là mốc rảnh",11,"#658392","start");
 s+=r(21,244,291,56,"#e4eff8","#b1cdd9",12)+r(328,244,291,56,"#e3f4e9","#add3bf",12)+t(166,262,"KIỆN ĐÃ XỬ LÝ",12,"#588294")+t(166,289,(i===null?0:i+1)+" / "+N,23,"#2b6e84")+t(473,262,"SỐ KIỆN M1 · M2",12,"#568779")+t(473,289,c1+" · "+c2,25,"#168778");
 return s;
}
const MP108={
 metric:{key:"da_xet",label:"Số kiện đã phân bổ"},
 hook:"Mỗi kiện vào máy có mốc rảnh sớm hơn; bằng nhau chọn máy 1. Kiện bắt đầu sau cả lúc tới và lúc máy rảnh.",
 concept:[{title:"Hai mốc rảnh độc lập",text:"free1 và free2 ban đầu bằng 0. Mỗi máy chỉ quét một kiện tại một thời điểm."},{title:"Chọn theo mốc rảnh",text:"Nếu free1≤free2 thì chọn máy 1; ngược lại máy 2. Kể cả khi cả hai đã rảnh trước lúc kiện đến, vẫn chọn mốc rảnh sớm hơn như đề."},{title:"Bắt đầu và hoàn tất",text:"Kiện bắt đầu tại max(t, free_i), hoàn tất sau d giây. Cập nhật máy đã chọn, tăng đếm. Toàn bộ xong tại max(free1,free2)."}],
 strategy:[{title:"Khởi tạo máy",formula:"free1=free2=0; c1=c2=0",text:"Hai máy chưa nhận kiện."},{title:"Chọn máy rảnh sớm hơn",formula:"if free1 <= free2: ... else: ...",text:"Nếu bằng nhau ưu tiên máy 1. Duyệt kiện theo thứ tự nguồn."},{title:"Cập nhật mốc rảnh",formula:"bat_dau=max(t, free_i); free_i=bat_dau+d",text:"Tăng bộ đếm máy đã xử lý; in thời điểm hoàn tất và số kiện mỗi máy."}],
 python:`N = int(input())
free1 = free2 = 0
c1 = c2 = 0
for i in range(N):
    t, d = map(int, input().split())
    if free1 <= free2:
        bat_dau = max(t, free1)
        free1 = bat_dau + d
        c1 += 1
    else:
        bat_dau = max(t, free2)
        free2 = bat_dau + d
        c2 += 1
print(max(free1, free2), c1, c2)`,
 parse(raw){const lines=String(raw).trim().split(/\r?\n/);const first=ints(lines[0]||"");if(first.length!==1||first[0]<1||first[0]>50000||lines.length!==first[0]+1)throw Error("N từ 1 đến 50.000; phải có đúng N dòng t d sau dòng đầu.");const N=first[0],jobs=lines.slice(1).map(ints);if(jobs.some((v,i)=>v.length!==2||v[0]>1000000||v[1]<1||v[1]>10000||(i>0&&v[0]<jobs[i-1][0])))throw Error("0 ≤ t ≤ 1.000.000; 1 ≤ d ≤ 10.000; các t không giảm.");return {N,jobs}},
 trace({N,jobs}){let free1=0,free2=0,c1=0,c2=0,i=null,arrival=null,d=null,old1=null,old2=null,chosen=null,start=null,frames=[];
  const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N,i:i??"—",t:arrival??"—",d:d??"—",free1,free2,c1,c2,da_xet:i===null?0:i+1,may:chosen??"—",cu1:old1??"—",cu2:old2??"—",bat_dau:start??"—",hoan_tat:Math.max(free1,free2)},scannerSvg(N,i,arrival,d,old1,old2,chosen,start,free1,free2,c1,c2,title)));
  add(3,"Khởi tạo hai máy","Cả hai rảnh lúc 0, chưa xử lý kiện nào.");
  let group=0,begin=0;
  for(let j=0;j<N;j++){i=j;[arrival,d]=jobs[j];old1=free1;old2=free2;chosen=free1<=free2?1:2;start=Math.max(arrival,chosen===1?free1:free2);if(chosen===1){free1=start+d;c1++;}else{free2=start+d;c2++;}
   if(j<6||j>=N-4||N<=11)add(chosen===1?9:13,"Kiện "+(j+1)+" → máy "+chosen,"Mốc rảnh cũ "+old1+", "+old2+". Kiện đến "+arrival+", bắt đầu "+start+", xong "+(start+d)+".");
   else{if(!group)begin=j;group++;if(j===N-5)add(chosen===1?9:13,"Gộp "+group+" kiện","Đã thực sự xử lý kiện "+(begin+1)+" tới "+(j+1)+" theo đúng thứ tự. Hình vẽ kiện cuối nhóm; số kiện hiện M1="+c1+", M2="+c2+".");}
  }
  add(14,"In thời điểm và số kiện","Hoàn tất lúc "+Math.max(free1,free2)+", máy 1 có "+c1+" kiện, máy 2 "+c2+" kiện.");
  return {output:Math.max(free1,free2)+" "+c1+" "+c2,frames};
 },
 quiz:[quiz("Kiện đầu t=0,d=5 vào máy nào?",1,"Hai máy cùng rảnh 0 nên ưu tiên máy 1."),quiz("Kiện 2 thời điểm 1, mất 3 giây, vào máy 2 xong lúc nào?",4,"Máy 2 rảnh 0; bắt đầu 1, xong 4."),quiz("Kết quả mẫu bốn kiện?","8 2 2","Hoàn tất 8 giây, mỗi máy 2 kiện.")],
 mistake:{wrong:"Cộng thời gian quét vào lúc máy rảnh mà quên lúc kiện tới.",why:"Kiện đến sau khi máy rảnh thì phải đợi tới lúc đến. Kiện t=10,d=2 không thể xong lúc 2.",input:"1\n10 2",wrongOutput:"2 1 0"},
 challenge:{input:"3\n0 2\n0 2\n0 1",output:"3 2 1",why:"Hai kiện đầu mỗi máy một kiện, cả hai rảnh lúc 2. Kiện 3 chọn máy 1 do hòa, xong lúc 3."},
 tests:[test("4\n0 5\n1 3\n2 4\n6 2","8 2 2","Ví dụ 1"),test("3\n0 10\n2 2\n5 2","10 1 2","Ví dụ 2"),test("1\n0 1","1 1 0","Một kiện"),test("1\n10 2","12 1 0","Đến sau lúc rảnh"),test("3\n0 2\n0 2\n0 1","3 2 1","Hòa chọn máy 1"),test("2\n100 3\n200 4","204 1 1","Cả hai rảnh, chọn mốc nhỏ hơn"),test("2\n0 10000\n0 10000","10000 1 1","Hai thời lượng lớn"),test("3\n0 1\n0 100\n0 1","100 2 1","Một máy xử lý nhanh"),test("1\n1000000 10000","1010000 1 0","Thời điểm đến lớn nhất"),test("50000\n"+Array(50000).fill("0 10000").join("\n"),"250000000 25000 25000","N lớn nhất")]
};
const lessons={DL090,DT098,MP108};
if(typeof module==="object"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
