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
function mirrorSvg(K,x,s,dem,ok,caption){let z=bg("Thẻ thuận · hai điều kiện",caption)+r(20,79,600,156,"#fff","#a9ced9",15);if(s!==null){let left=320-s.length*41;[...s].forEach((c,j)=>{let px=left+j*82,match=c===s[s.length-1-j],repeat=j>0&&c===s[j-1];z+=`<g data-pos="${j}" data-digit="${c}" data-mirror="${match?1:0}" data-repeat="${repeat?1:0}">`+r(px,104,72,65,repeat?"#f7d9bb":match?"#ccebdc":"#e1eaf3","#adccd5",8)+t(px+36,142,c,28)+t(px+36,161,repeat?"Kề trùng":match?"Đối xứng":"Lệch",10)+"</g>"});z+=t(320,201,"Số "+x+" · "+(ok?"Đạt cả hai điều kiện":"Chưa đạt đồng thời hai điều kiện"),15);}else z+=t(320,157,"Chờ xét số nguyên dương",17);return z+r(20,248,600,52,"#dff2e7","#abd4bf",11)+t(36,279,"ĐÃ TÌM "+(dem??"—")+" / "+K,15,"#48776e","start")+t(604,283,dem===K?"ĐỦ":"",23,"#187b6b","end")}
const CS141={
 metric:{key:"dem",label:"Số thuận đã tìm"},hook:"Xét số nguyên dương theo thứ tự tăng dần; chỉ đếm số vừa đọc xuôi ngược như nhau, vừa không có chữ số kề trùng.",
 concept:[{title:"Đọc xuôi ngược",text:"Ví dụ 121 đối xứng; 123 không đối xứng."},{title:"Không kề trùng",text:"11 và 1221 đọc xuôi ngược giống nhau nhưng có hai chữ ở cạnh nhau bằng nhau nên loại."},{title:"Thứ tự",text:"Duyệt tăng dần từ 1, mỗi số đạt điều kiện góp một lần. Khi đếm tới K, số đang xét chính là số thuận thứ K."}],
 strategy:[{title:"Bắt đầu từ 0",formula:"x=0; dem=0",text:"Mỗi lượt tăng x thêm 1 để bắt đầu từ 1."},{title:"Kiểm tra hai điều kiện",formula:"ok=s==s[::-1]",text:"Nếu đối xứng, duyệt cặp kề; hễ trùng thì loại. Không chỉ kiểm tra đối xứng."},{title:"Đếm và dừng",formula:"if ok: dem+=1",text:"Vòng while tới dem=K; in x."}],
 python:`K = int(input())
x = 0
dem = 0
while dem < K:
    x = x + 1
    s = str(x)
    ok = s == s[::-1]
    if ok:
        for j in range(1,len(s)):
            if s[j] == s[j-1]:
                ok = False
                break
    if ok:
        dem = dem + 1
print(x)`,
 parse(raw){let a=exact(raw,1)[0];if(a.length!==1||a[0]<1||a[0]>400)throw Error("K từ 1 tới 400.");return a[0]},
 trace(K){let x=null,s=null,dem=null,ok=false,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{K,x:x??"—",s:s??"—",...(dem===null?{}:{dem}),...(s===null?{}:{hop_le:ok?"YES":"NO"})},mirrorSvg(K,x,s,dem,ok,title)));add(1,"Đọc K","Tìm số thuận thứ "+K+".");x=0;dem=0;add(3,"Khởi tạo","Chưa có số thuận.");let prev=0;while(dem<K){x++;s=String(x);ok=s===[...s].reverse().join("")&&!/(\d)\1/.test(s);if(ok)dem++;if(x<=4||dem===K||(x===11||x===101||x===111)){let skip=x-prev-1;add(ok?14:13,skip?"Gộp "+(skip+1)+" số":"Xét số "+x,(skip?"Đã xét đủ số từ "+(prev+1)+" đến "+x+". ":"")+(ok?"Số cuối đạt.":"Số cuối không đạt.")+" Đã tìm "+dem+" số.");prev=x;}}add(15,"In số thuận thứ K","Số thứ "+K+" là "+x+".");return{output:String(x),frames}},
 quiz:[quiz("Số 1 đọc xuôi ngược giống nhau?","Có","Chỉ một chữ số."),quiz("Số 1 có hai chữ số kề trùng không?","Không","Chỉ một chữ số."),quiz("Số thuận thứ nhất?",1,"1 là số nguyên dương nhỏ nhất.")],
 mistake:{wrong:"Chỉ kiểm tra số đối xứng.",why:"11 đối xứng nhưng kề trùng, không tính.",input:"10",wrongOutput:"11"},
 challenge:test("400","48384","Duyệt tới số thuận thứ 400."),
 tests:[test("1","1","Ví dụ 1."),test("2","2","Ví dụ 2."),test("9","9","Tất cả số một chữ số."),test("10","101","Không có số hai chữ số hợp lệ."),test("11","121","111 bị loại."),test("12","131","Tiếp theo."),test("18","191","Nhóm bắt đầu 1."),test("19","202","Đầu nhóm 2."),test("90","989","Cuối nhóm ba chữ số."),test("91","10101","Không có số bốn chữ số hợp lệ."),test("400","48384","Cận lớn nhất.")]
};
function staircaseSvg(N,k,base,rem,witness,caption){let s=bg("Bậc thang · tìm độ dài",caption)+r(20,79,600,157,"#fff","#aaceda",15);if(k!==null){let min=k*(k+1)/2,show=Math.min(k,8),start=witness??1,marks=k<=8?Array.from({length:k},(_,i)=>i):[0,1,2,-1,k-3,k-2,k-1],top=Math.max(1,start+k-1),height=92;marks.forEach((j,h)=>{let x=36+h*81;if(j<0){s+=t(x+35,155,"…",24);return;}let value=start+j,hh=Math.max(1,height*value/top);s+=`<g data-step="${j+1}" data-value="${value}">`+r(x,197-hh,65,hh,witness!==null?"#a9dfcf":"#c8dfef","#a3c9d5",4)+t(x+32,190-hh,value,String(value).length>5?12:15)+"</g>"});s+=t(320,215,witness!==null?"Bậc thật có tổng "+N:"Bậc tối thiểu 1…"+k+" · tổng "+min,13);s+=t(320,230,k>8?"Hiện các bậc đầu/cuối, không vẽ toàn bộ":"",11);}else s+=t(320,160,"Chờ thử ít nhất hai bậc",18);
 return s+r(20,250,600,50,"#dff2e7","#acd4bf",11)+t(36,280,"K="+(k??"—")+" · N="+N,15,"#46776c","start")+t(604,282,base===null?"—":"Dư "+rem,24,"#167d6b","end")}
const DS034={
 metric:{key:"k",label:"Số bậc đang thử"},hook:"Thử số bậc k, tách tổng phần tăng 0+1+…+(k−1), rồi kiểm phần còn lại chia hết cho k.",
 concept:[{title:"Ít nhất hai số",text:"Nếu k bậc bắt đầu từ a≥1, tổng là k×a + k(k−1)/2."},{title:"Giới hạn k",text:"Bậc thấp nhất 1,2,…,k có tổng k(k+1)/2. Khi vượt N thì mọi độ dài lớn hơn đều không thể."},{title:"Số đầu nguyên dương",text:"Trong miền k hợp lệ, N−k(k−1)/2≥k, nên chỉ cần chia hết cho k để nhận a≥1."}],
 strategy:[{title:"Thử k từ 2",formula:"while k*(k+1)//2<=N",text:"Không duyệt từng cách xếp."},{title:"Trừ phần tăng",formula:"base=N-k*(k-1)//2",text:"Nếu base%k==0, có a=base//k nguyên dương."},{title:"Dừng khi tìm thấy",formula:"if base%k==0: ok=True; break",text:"Nếu không, tăng k; in YES hoặc NO."}],
 python:`N = int(input())
k = 2
ok = False
while k * (k + 1) // 2 <= N:
    base = N - k * (k - 1) // 2
    if base % k == 0:
        ok = True
        break
    k = k + 1
if ok:
    print("YES")
else:
    print("NO")`,
 parse(raw){let a=exact(raw,1)[0];if(a.length!==1||a[0]<1||a[0]>1000000)throw Error("N từ 1 tới 1000000.");return a[0]},
 trace(N){let k=null,base=null,rem=null,witness=null,ok=false,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N,...(k===null?{}:{k}),...(base===null?{}:{base,du:rem}),...(witness===null?{}:{so_dau:witness}),ket_qua:ok?"YES":"—"},staircaseSvg(N,k,base,rem,witness,title)));add(1,"Đọc số khối","Có "+N+" khối.");k=2;add(3,"Bắt đầu thử","Thử ít nhất hai bậc.");let prev=1;while(k*(k+1)/2<=N){base=N-k*(k-1)/2;rem=base%k;ok=rem===0;if(ok)witness=base/k;if(k<=5||ok||(k+1)*(k+2)/2>N){let skip=k-prev-1;add(ok?7:6,skip?"Gộp "+(skip+1)+" độ dài":"Thử "+k+" bậc",(skip?"Đã kiểm đầy đủ độ dài "+(prev+1)+" đến "+k+". ":"")+"Phần còn lại "+base+" chia "+k+" dư "+rem+(ok?"; số đầu "+witness+".":"."));prev=k;}if(ok)break;k++;}if(!ok){base=rem=null;add(4,"Dừng thử","Tổng nhỏ nhất của "+k+" bậc đã lớn hơn N.");}add(ok?11:13,"In kết quả",ok?"Có cách xếp hợp lệ.":"Không có cách xếp.");return{output:ok?"YES":"NO",frames}},
 quiz:[quiz("Thử hai bậc, tổng phần tăng bằng?",1,"0+1."),quiz("N=9 trừ phần tăng còn?",8,"9−1=8."),quiz("Số đầu của hai bậc?",4,"8//2=4; 4+5=9.")],
 mistake:{wrong:"Cho phép bắt đầu bằng số 0.",why:"Đề yêu cầu số nguyên dương; 1=0+1 không hợp lệ.",input:"1",wrongOutput:"YES"},
 challenge:test("524288","NO","Lũy thừa hai, không có dãy dương liên tiếp dài ít nhất hai."),
 tests:[test("9","YES","Ví dụ 1."),test("8","NO","Ví dụ 2."),test("1","NO","Không đủ hai bậc."),test("2","NO","Tổng nhỏ nhất 3."),test("3","YES","1+2."),test("4","NO","Không có."),test("5","YES","2+3."),test("6","YES","1+2+3."),test("16","NO","Không có."),test("524288","NO","Biên lũy thừa hai."),test("1000000","YES","N max.")]
};
function lightsSvg(S,T1,T2,i1,i2,v1,v2,caption){let s=bg("Hai thời điểm · cùng một mẫu",caption);[[T1,i1,v1],[T2,i2,v2]].forEach(([T,i,v],j)=>{let x=26+j*309;s+=r(x,78,286,167,"#fff","#a9ced9",15)+t(x+143,103,"Giây "+T,15)+`<circle cx="${x+143}" cy="151" r="29" fill="${v==="1"?"#f6d467":v==="0"?"#a9c2d4":"#e6edf0"}" stroke="${v==="1"?"#dca63d":"#8faebb"}" stroke-width="2"/>`+t(x+143,156,v===null?"—":v,22)+t(x+143,202,i===null?"Chưa lấy chỉ số":"Vị trí mẫu "+(i+1)+" / "+S.length,14)+t(x+143,225,v===null?"Chưa xác định":v==="1"?"SÁNG":"TẮT",14);});return s+r(20,258,600,43,"#e0f2e7","#aad3bf",11)+t(320,284,"Mẫu có "+S.length+" trạng thái · quay vòng theo chu kỳ",14,"#437b70")}
const CK028={
 metric:{key:"i2",label:"Chỉ số mẫu tại T2"},hook:"Hai thời điểm dù rất xa chỉ cần tìm chỉ số của chúng trong mẫu lặp.",
 concept:[{title:"Giây đầu tiên",text:"Giây 1 ứng với ký tự đầu tiên S[0]; không phải S[1]."},{title:"Quay vòng",text:"Chỉ số của giây T là (T−1)%m. Lấy một ký tự 1 hoặc 0 từ mẫu."},{title:"Ba kết luận",text:"Cả hai 1 là CUNG SANG; cả hai 0 là CUNG TAT; 1 và 0 là KHAC NHAU."}],
 strategy:[{title:"Đọc mẫu",formula:"m=len(S)",text:"Không dựng xâu khổng lồ tới giây lớn nhất."},{title:"Hai chỉ số",formula:"i1=(T1-1)%m; i2=(T2-1)%m",text:"Lấy v1=S[i1], v2=S[i2]."},{title:"So sánh",formula:'if v1==v2=="1": ...',text:"In đúng một trong ba xâu ASCII theo đề."}],
 python:`S = input()
T1 = int(input())
T2 = int(input())
m = len(S)
i1 = (T1 - 1) % m
i2 = (T2 - 1) % m
v1 = S[i1]
v2 = S[i2]
if v1 == "1" and v2 == "1":
    print("CUNG SANG")
elif v1 == "0" and v2 == "0":
    print("CUNG TAT")
else:
    print("KHAC NHAU")`,
 parse(raw){let rows=String(raw).replace(/\r?\n$/,"").split(/\r?\n/);if(rows.length!==3)throw Error("Cần đúng ba dòng.");let S=rows[0],a=ints(rows[1]),b=ints(rows[2]);if(!/^[01]{1,1000}$/.test(S)||a.length!==1||b.length!==1||a[0]<1||a[0]>1000000||b[0]<1||b[0]>1000000)throw Error("S 1–1000 ký tự 0/1; T1,T2 1–1000000.");return [S,a[0],b[0]]},
 trace([S,T1,T2]){let i1=null,i2=null,v1=null,v2=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{m:S.length,T1,T2,...(i1===null?{}:{i1}),...(i2===null?{}:{i2}),...(v1===null?{}:{v1}),...(v2===null?{}:{v2})},lightsSvg(S,T1,T2,i1,i2,v1,v2,title)));add(4,"Đọc mẫu và thời điểm","Độ dài mẫu "+S.length+".");i1=(T1-1)%S.length;add(5,"Chỉ số giây T1","Chỉ số "+i1+" (vị trí "+(i1+1)+").");i2=(T2-1)%S.length;add(6,"Chỉ số giây T2","Chỉ số "+i2+" (vị trí "+(i2+1)+").");v1=S[i1];add(7,"Trạng thái T1",v1==="1"?"Đèn sáng.":"Đèn tắt.");v2=S[i2];add(8,"Trạng thái T2",v2==="1"?"Đèn sáng.":"Đèn tắt.");let output=v1===v2?v1==="1"?"CUNG SANG":"CUNG TAT":"KHAC NHAU";add(v1===v2?v1==="1"?10:12:14,"In kết quả","In "+output+".");return{output,frames}},
 quiz:[quiz("Mẫu 10110 dài bao nhiêu?",5,"Có 5 ký tự."),quiz("Giây 3 lấy vị trí mẫu thứ?",3,"(3−1)%5=2, vị trí 3."),quiz("Giây 9 lấy vị trí mẫu thứ?",4,"(9−1)%5=3, vị trí 4.")],
 mistake:{wrong:"Dùng T%m thay vì (T−1)%m.",why:"Lệch một ký tự trong mẫu.",input:"10110\n3\n9",wrongOutput:"KHAC NHAU"},
 challenge:test("10\n1000000\n999999","KHAC NHAU","Giây chẵn tắt, lẻ sáng."),
 tests:[test("10110\n3\n9","CUNG SANG","Ví dụ 1."),test("10110\n2\n6","KHAC NHAU","Ví dụ 2."),test("0\n1\n1000000","CUNG TAT","Một trạng thái tắt."),test("1\n1\n1000000","CUNG SANG","Một trạng thái sáng."),test("01\n1\n1","CUNG TAT","Hai thời điểm giống."),test("01\n2\n2","CUNG SANG","Hai thời điểm giống."),test("10\n2\n4","CUNG TAT","Hai chu kỳ."),test("10\n1000000\n999999","KHAC NHAU","T max."),test("101\n3\n4","CUNG SANG","Cuối và đầu mẫu."),test("0".repeat(999)+"1\n1000\n1000000","CUNG SANG","Mẫu 1000.")]
};
const showChar=c=>c===" "?"␠":c==="\t"?"⇥":/[\u0000-\u001f\u007f-\u009f]/u.test(c)?"U+"+c.codePointAt(0).toString(16).toUpperCase().padStart(4,"0"):c;
function bracketSvg(a,i,inside,buf,kq,caption){let s=bg("Mật thư · giữ ngoài, đảo trong ngoặc",caption)+r(20,78,600,110,"#fff","#abcdda",15);let start=i===null?0:Math.max(0,Math.min(i-3,a.length-8)),end=Math.min(a.length,start+8);for(let j=start;j<end;j++){let x=35+(j-start)*71,c=a[j],col=i===j?"#b8e5d5":c==="("||c===")"?"#f8e1b2":"#ddebf3";s+=`<g data-pos="${j}" data-cp="${c.codePointAt(0)}">`+t(x+32,100,j+1,12)+r(x,110,64,55,col,"#accad5",8)+t(x+32,144,showChar(c),showChar(c).length>3?12:25)+"</g>"}s+=t(320,181,"Hiện ký tự "+(start+1)+"–"+end+" / "+a.length,11);const brief=z=>z.length>20?[...z.slice(0,9),"…",...z.slice(-9)].map(showChar).join(""):z.map(showChar).join("");return s+r(20,199,600,47,inside?"#f7e7bf":"#e4edf2","#afccd5",11)+t(35,217,"ĐỆM TRONG NGOẶC · "+buf.length+" ký tự",12,"#567b86","start")+t(35,237,brief(buf)||"—",17,"#366f79","start")+r(20,253,600,47,"#dff2e7","#acd4bf",11)+t(35,271,"KẾT QUẢ ĐÃ GHÉP · "+kq.length+" ký tự",12,"#46786d","start")+t(35,291,brief(kq)||"—",17,"#167d6b","start")}
const XK049={
 preserveRaw:true,metric:{key:"da_doc",label:"Số ký tự đã đọc"},hook:"Giữ nguyên mọi ký tự ngoài ngoặc; gom ký tự trong ngoặc vào đệm, đóng ngoặc thì đảo và ghép.",
 concept:[{title:"Cờ trong ngoặc",text:"Gặp '(' thì vào ngoặc, gặp ')' thì ra ngoặc. Đề bảo đảm cặp hợp lệ, không lồng nhau."},{title:"Đệm",text:"Trong ngoặc, chưa ghép ngay mà lưu vào bộ đệm; ')' là tín hiệu đảo ngược đệm rồi nối."},{title:"Giữ nguyên dữ liệu",text:"Ngoài ngoặc giữ nguyên thứ tự và cả khoảng trắng. Cặp () không chứa ký tự, nên không thêm gì; kết quả có thể rỗng."}],
 strategy:[{title:"Khởi tạo",formula:"kq=[]; dem=[]; trong=False",text:"Danh sách kết quả và danh sách đệm."},{title:"Quét từng ký tự",formula:"if c=='(': ... elif c==')': ...",text:"Mở ngoặc tạo đệm; đóng ngoặc extend(dem[::-1]); ký tự thường append vào đúng nơi."},{title:"Ghép kết quả",formula:'print("".join(kq))',text:"Không in dấu ngoặc, giữ nguyên ký tự khác và khoảng trắng. Nếu kết quả rỗng, in dòng rỗng."}],
 python:`S = input()
kq = []
dem = []
trong = False
for c in S:
    if c == "(":
        trong = True
        dem = []
    elif c == ")":
        kq.extend(dem[::-1])
        dem = []
        trong = False
    elif trong:
        dem.append(c)
    else:
        kq.append(c)
print("".join(kq))`,
 parse(raw){let S=String(raw).replace(/\r?\n$/,"");if(/[\r\n]/.test(S))throw Error("Cần đúng một dòng.");let a=Array.from(S),inside=false;if(a.length<1||a.length>100000)throw Error("Độ dài S từ 1–100000 ký tự.");for(const c of a){if(c==="("){if(inside)throw Error("Ngoặc không lồng nhau.");inside=true;}else if(c===")"){if(!inside)throw Error("Ngoặc không hợp lệ.");inside=false;}}if(inside)throw Error("Thiếu dấu đóng ngoặc.");return a},
 trace(a){let i=null,inside=false,buf=[],kq=[],frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N:a.length,i:i??"—",trong:inside?"Có":"Không",da_doc:i===null?0:i+1,do_dai_dem:buf.length,do_dai_kq:kq.length},bracketSvg(a,i,inside,buf,kq,title)));add(1,"Đọc mật thư","Có "+a.length+" ký tự.");add(4,"Khởi tạo","Đệm và kết quả rỗng.");let prev=-1;for(i=0;i<a.length;i++){let c=a[i],line,desc;if(c==="("){inside=true;buf=[];line=8;desc="Mở ngoặc, tạo đệm mới.";}else if(c===")"){let n=buf.length;for(let j=n-1;j>=0;j--)kq.push(buf[j]);buf=[];inside=false;line=12;desc="Đóng ngoặc, đảo và ghép "+n+" ký tự.";}else if(inside){buf.push(c);line=14;desc="Đưa ký tự vào đệm.";}else{kq.push(c);line=16;desc="Giữ ký tự ngoài ngoặc.";}if(i<5||i>=a.length-3){let skip=i-prev-1;add(line,skip?"Gộp "+(skip+1)+" ký tự":"Đọc ký tự "+(i+1),(skip?"Đã xử lý đầy đủ vị trí "+(prev+2)+" đến "+(i+1)+". ":"")+desc+" Kết quả hiện "+kq.length+" ký tự.");prev=i;}}i=a.length-1;add(17,"In kết quả",kq.length?"Đã giải mã, giữ đủ ký tự ngoài ngoặc.":"Kết quả rỗng: in dòng rỗng.");return{output:kq.join(""),frames}},
 quiz:[quiz("Hai chữ đầu ngoài ngoặc có được đảo không?","Không","Ngoài ngoặc giữ nguyên."),quiz("Đoạn gnan có bao nhiêu ký tự?",4,"Đệm chứa g,n,a,n."),quiz("Xóa bao nhiêu dấu ngoặc trong mẫu?",2,"Một cặp ngoặc mở/đóng.")],
 mistake:{wrong:"Đảo toàn bộ xâu sau khi xóa ngoặc.",why:"Chỉ đảo đoạn bên trong từng cặp ngoặc.",input:"a(bc)d",wrongOutput:"dcba"},
 challenge:test(" a(😀đ )() b "," a đ😀 b ","Giữ khoảng trắng đầu/cuối; đảo codepoint; bỏ ngoặc rỗng."),
 tests:[test("da(gnan)2026","danang2026","Ví dụ 1."),test("(gnos)han(ohp)co","songhanphoco","Ví dụ 2."),test("()","","Ngoặc rỗng."),test("( )"," ","Một khoảng trắng trong ngoặc."),test("  (a b)  ","  b a  ","Giữ hai khoảng trắng ở hai đầu."),test("(á🙂)","🙂á","Đảo đúng codepoint Unicode."),test("()()","","Hai cặp rỗng."),test("a","a","Không ngoặc."),test("(abc)","cba","Chỉ trong ngoặc."),test("a(bc)d","acbd","Đảo giữa."),test("(ab)(cd)","badc","Hai cặp liền."),test(" ( a ) ","  a  ","Giữ khoảng trắng."),test(" a(😀đ )() b "," a đ😀 b ","Unicode và khoảng trắng."),test("   ","   ","Toàn khoảng trắng.")]
};
const lessons={CS141,DS034,CK028,XK049};if(typeof module==="object"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis)
