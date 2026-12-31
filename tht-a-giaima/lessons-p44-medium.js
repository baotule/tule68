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
function mirrorSvg(N,x,s,ok,caption){let z=bg("Tìm số thuận liền sau",caption)+r(20,79,600,156,"#fff","#a9ced9",15);if(s!==null){let left=320-s.length*41;[...s].forEach((c,j)=>{let px=left+j*82,match=c===s[s.length-1-j],repeat=j>0&&c===s[j-1];z+=`<g data-pos="${j}" data-digit="${c}" data-mirror="${match?1:0}" data-repeat="${repeat?1:0}">`+r(px,104,72,65,repeat?"#f7d9bb":match?"#ccebdc":"#e1eaf3","#adccd5",8)+t(px+36,142,c,28)+t(px+36,161,repeat?"Kề trùng":match?"Đối xứng":"Lệch",10)+"</g>"});z+=t(320,201,"Số "+x+" · "+(ok?"Đạt cả hai điều kiện":"Chưa đạt đồng thời hai điều kiện"),15);}else z+=t(320,157,"Chờ xét số lớn hơn N",17);return z+r(20,248,600,52,"#dff2e7","#abd4bf",11)+t(36,279,"N="+N+" · phải lớn hơn hẳn N",15,"#48776e","start")+t(604,283,ok?"ĐÃ TÌM":"",23,"#187b6b","end")}
const CS146={
 metric:{key:"x",label:"Số đang thử"},hook:"Bắt đầu từ N+1, tìm số đầu tiên đối xứng và không có chữ số kề trùng.",
 concept:[{title:"Đối xứng",text:"Đọc xuôi giống đọc ngược, ví dụ 121."},{title:"Không kề trùng",text:"11 và 1221 là số đối xứng nhưng không phải số thuận theo đề vì có chữ số kề bằng nhau."},{title:"Lớn hơn hẳn",text:"Ngay cả N là số thuận, không được in N. Duyệt tăng dần đảm bảo số đầu tiên đạt là nhỏ nhất lớn hơn N."}],
 strategy:[{title:"Khởi đầu",formula:"x=N+1",text:"Không xét N."},{title:"Kiểm hai điều kiện",formula:"ok=s==s[::-1]",text:"Nếu đối xứng thì quét các chữ số kề, gặp cặp trùng đặt ok=False."},{title:"Dừng hoặc tăng",formula:"if ok: break; x=x+1",text:"Duyệt đến số thuận đầu tiên rồi in x."}],
 python:`N = int(input())
x = N + 1
while True:
    s = str(x)
    ok = s == s[::-1]
    if ok:
        for j in range(1,len(s)):
            if s[j] == s[j-1]:
                ok = False
                break
    if ok:
        break
    x = x + 1
print(x)`,
 parse(raw){let a=exact(raw,1)[0];if(a.length!==1||a[0]<1||a[0]>20000)throw Error("N từ 1 đến 20000.");return a[0]},
 trace(N){let x=null,s=null,ok=false,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N,...(x===null?{}:{x}),...(s===null?{}:{s,hop_le:ok?"YES":"NO"})},mirrorSvg(N,x,s,ok,title)));add(1,"Đọc N","Cần lớn hơn "+N+".");x=N+1;add(2,"Bắt đầu thử","Số đầu tiên cần thử "+x+".");let prev=N;for(;;x++){s=String(x);ok=s===[...s].reverse().join("")&&!/(\d)\1/.test(s);if(x<=N+4||ok){let skip=x-prev-1;add(ok?12:11,skip?"Gộp "+(skip+1)+" số":"Xét số "+x,(skip?"Đã xét đủ số từ "+(prev+1)+" đến "+x+". ":"")+(ok?"Số này đạt cả hai điều kiện.":"Số này chưa đạt."));prev=x;}if(ok)break;}add(14,"In số thuận","Số thuận nhỏ nhất lớn hơn "+N+" là "+x+".");return{output:String(x),frames}},
 quiz:[quiz("Với N=1, phải bắt đầu thử số nào?",2,"N+1=2."),quiz("Số 2 đọc xuôi ngược giống nhau?","Có","Một chữ số."),quiz("Kết quả?",2,"Số 2 là số thuận đầu tiên lớn hơn 1.")],
 mistake:{wrong:"Bắt đầu thử từ N.",why:"Đề yêu cầu lớn hơn hẳn N.",input:"1",wrongOutput:"1"},
 challenge:test("20000","20102","Số thuận 5 chữ số gần nhất lớn hơn 20000."),
 tests:[test("1","2","Ví dụ 1."),test("9","101","Ví dụ 2."),test("8","9","Số một chữ số."),test("10","101","Hai chữ số không hợp lệ."),test("99","101","Qua 100."),test("100","101","Số thuận tiếp."),test("101","121","111 kề trùng."),test("121","131","Lớn hơn hẳn."),test("989","10101","Chuyển 5 chữ số."),test("20000","20102","N max.")]
};
function weightsSvg(N,x,tong,caption){let s=bg("Hộp quà · mỗi hộp gấp đôi",caption)+r(20,79,600,157,"#fff","#a9ced9",15);let list=[];for(let y=1;x!==null&&y<x&&y<=N;y*=2)list.push(y);let shown=list.length<=7?list:[...list.slice(0,3),"…",...list.slice(-3)];shown.forEach((v,j)=>{let px=35+j*81;s+=r(px,111,72,72,"#c9eadb","#a9cbd2",8)+t(px+36,145,v,String(v).length>5?13:20)+t(px+36,169,v==="…"?"":"gam",12);});if(!shown.length)s+=t(320,155,"Chưa đặt hộp lên cân",17);s+=t(320,216,"Đã chọn "+list.length+" hộp · giới hạn N="+N,13);return s+r(20,250,600,50,"#dff2e7","#acd3bf",11)+t(35,279,"HỘP TIẾP "+(x??"—")+" g",14,"#48786c","start")+t(604,286,"Tổng "+(tong??"—"),23,"#177d6b","end")}
const DS009={
 metric:{key:"tong",label:"Tổng trọng lượng (g)"},hook:"Bắt đầu từ 1, cộng mỗi lũy thừa của 2 không vượt N rồi nhân đôi.",
 concept:[{title:"Dãy gấp đôi",text:"1,2,4,8,16,… ; số sau gấp đôi số trước. Không bỏ số 1."},{title:"Giới hạn",text:"Chỉ lấy số hạng ≤N, kể cả bằng N. Không cần tổng phải ≤N."},{title:"Tổng",text:"Cộng từng số hạng hợp lệ; khi số tiếp theo vượt N, dừng."}],
 strategy:[{title:"Khởi tạo",formula:"x=1; tong=0",text:"Hộp đầu 1 g."},{title:"Cộng rồi nhân đôi",formula:"while x<=N: tong+=x; x*=2",text:"Mỗi bước chọn một hộp."},{title:"In tổng",formula:"print(tong)",text:"Số lũy thừa chỉ khoảng 20 với N≤1000000."}],
 python:`N = int(input())
x = 1
tong = 0
while x <= N:
    tong = tong + x
    x = x * 2
print(tong)`,
 parse(raw){let a=exact(raw,1)[0];if(a.length!==1||a[0]<1||a[0]>1000000)throw Error("N từ 1 đến 1000000.");return a[0]},
 trace(N){let x=null,tong=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N,...(x===null?{}:{x,tong})},weightsSvg(N,x,tong,title)));add(1,"Đọc giới hạn","Mỗi hộp không vượt "+N+" g.");x=1;tong=0;add(3,"Khởi tạo","Hộp 1 g, tổng 0.");let k=0,prev=0;while(x<=N){let picked=x;tong+=x;x*=2;k++;if(k<=5||x>N){let skip=k-prev-1;add(6,skip?"Gộp "+(skip+1)+" hộp":"Thêm hộp "+picked,(skip?"Đã chọn đủ "+(skip+1)+" lũy thừa kế tiếp. ":"")+"Hộp cuối "+picked+"; tổng "+tong+".");prev=k;}}add(7,"In kết quả","Hộp tiếp vượt N; tổng "+tong+".");return{output:String(tong),frames}},
 quiz:[quiz("N=10, hộp lớn nhất chọn được?",8,"16 vượt 10."),quiz("Có bao nhiêu hộp được chọn?",4,"1,2,4,8."),quiz("Tổng trọng lượng?",15,"1+2+4+8.")],
 mistake:{wrong:"Dừng khi tong+x>N.",why:"Điều kiện áp dụng cho từng hộp, không phải tổng.",input:"10",wrongOutput:"7"},
 challenge:test("1000000","1048575","Từ 1 đến 524288, tổng 2^20−1."),
 tests:[test("10","15","Ví dụ 1."),test("20","31","Ví dụ 2."),test("1","1","Hộp đầu."),test("2","3","Hai hộp."),test("3","3","Chưa thêm 4."),test("4","7","Bằng N vẫn chọn."),test("7","7","Chưa thêm 8."),test("8","15","Thêm 8."),test("524288","1048575","Lũy thừa lớn."),test("1000000","1048575","N max.")]
};
function chairSvg(S,i,dem,caption){let s=bg("Vòng ghế · đếm đầu cụm trống",caption)+r(20,79,600,162,"#fff","#aaceda",15);let n=S.length;if(n<=12){let cx=320,cy=158,R=65;for(let j=0;j<n;j++){let ang=j*2*Math.PI/n,x=cx+R*Math.sin(ang),y=cy-R*Math.cos(ang),start=S[j]==="0"&&S[(j-1+n)%n]==="1",seen=i!==null&&j<=i;s+=`<g data-pos="${j}" data-seat="${S[j]}" data-start="${seen&&start?1:0}"><circle cx="${x}" cy="${y}" r="16" fill="${S[j]==="0"?"#c8e8dc":"#d5e4f0"}" stroke="${seen&&start?"#1f8c78":"#a4c4d1"}" stroke-width="${j===i?3:1.5}"/>`+t(x,y+5,S[j],15)+"</g>"}s+=t(cx,163,"Bàn",15);}else{let start=i===null?0:Math.max(0,Math.min(i-3,n-8)),end=Math.min(n,start+8);for(let j=start;j<end;j++){let x=35+(j-start)*71,first=S[j]==="0"&&S[(j-1+n)%n]==="1",seen=i!==null&&j<=i;s+=`<g data-pos="${j}" data-seat="${S[j]}" data-start="${seen&&first?1:0}">`+t(x+32,106,j+1,12)+r(x,117,64,54,S[j]==="0"?"#c8e8dc":"#d5e4f0",seen&&first?"#1f8c78":"#a4c4d1",9)+t(x+32,147,S[j],22)+"</g>"}s+=t(320,218,"Hiện ghế "+(start+1)+"–"+end+" / "+n+" · cuối nối đầu",13);}return s+r(20,251,600,49,"#dff2e7","#acd3bf",11)+t(35,280,"SỐ CỤM TRỐNG",14,"#48796c","start")+t(604,285,dem??"—",26,"#177d6b","end")}
const CK144={
 metric:{key:"dem",label:"Số cụm ghế trống"},hook:"Trên vòng ghế, mỗi cụm trống bắt đầu ở một ghế 0 ngay sau ghế 1; riêng cả vòng 0 thì một cụm.",
 concept:[{title:"Vòng kín",text:"Ghế cuối kề ghế đầu. Đoạn 0 bắc qua hai đầu là một cụm, không phải hai."},{title:"Đầu cụm",text:"Khi có ít nhất một ghế 1, mỗi cụm 0 có đúng một ghế 0 đứng sau ghế 1."},{title:"Trường hợp đặc biệt",text:"Toàn 0 có một cụm; toàn 1 có 0 cụm. N=1 vẫn đúng."}],
 strategy:[{title:"Kiểm toàn trống",formula:"if '1' not in S: dem=1",text:"Không có đầu cụm 1→0, nhưng cả vòng là một cụm."},{title:"Duyệt vòng",formula:"if S[i]=='0' and S[i-1]=='1': dem+=1",text:"Python chỉ số -1 là ghế cuối, nối đúng vòng."},{title:"In số cụm",formula:"print(dem)",text:"Đếm đầu cụm duy nhất, không đếm số ghế."}],
 python:`N = int(input())
S = input()
dem = 0
if "1" not in S:
    dem = 1
else:
    for i in range(N):
        if S[i] == "0" and S[i-1] == "1":
            dem = dem + 1
print(dem)`,
 parse(raw){let r=String(raw).replace(/\r?\n$/,"").split(/\r?\n/);if(r.length!==2)throw Error("Cần đúng 2 dòng.");let a=ints(r[0]),S=r[1];if(a.length!==1||a[0]<1||a[0]>200||S.length!==a[0]||/[^01]/.test(S))throw Error("N 1–200; đúng N chữ 0/1.");return S},
 trace(S){let i=null,dem=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N:S.length,i:i??"—",...(dem===null?{}:{dem})},chairSvg(S,i,dem,title)));add(2,"Đọc vòng ghế","Có "+S.length+" ghế.");dem=0;add(3,"Khởi tạo","Chưa đếm cụm.");if(!S.includes("1")){dem=1;add(5,"Cả vòng trống","Một cụm trống duy nhất.");}else{let prev=-1;for(i=0;i<S.length;i++){let start=S[i]==="0"&&S[(i-1+S.length)%S.length]==="1";if(start)dem++;if(i<4||i>=S.length-3||(start&&dem===1)){let skip=i-prev-1;add(start?9:8,skip?"Gộp "+(skip+1)+" ghế":"Xét ghế "+(i+1),(skip?"Đã kiểm đủ ghế "+(prev+2)+" đến "+(i+1)+". ":"")+(start?"Bắt đầu cụm trống.":"Không bắt đầu cụm.")+" Có "+dem+" cụm.");prev=i;}}i=S.length-1;}add(10,"In số cụm","Kết quả "+dem+".");return{output:String(dem),frames}},
 quiz:[quiz("Trong 101, ghế giữa trống hay có người?","Trống","Ký tự 0."),quiz("Ghế trước ghế giữa là giá trị nào?",1,"Ghế thứ nhất có người."),quiz("Số cụm trống?",1,"Một đầu cụm 1→0.")],
 mistake:{wrong:"Đếm đoạn 0 trên hàng thẳng, bỏ nối cuối/đầu.",why:"Hai đoạn 0 ở hai đầu thuộc cùng cụm trên vòng.",input:"5\n00100",wrongOutput:"2"},
 challenge:test("5\n00100","1","Cụm bắc qua cuối và đầu."),
 tests:[test("3\n101","1","Ví dụ 1."),test("6\n010101","3","Ví dụ 2."),test("1\n0","1","Một ghế trống."),test("1\n1","0","Một ghế có người."),test("4\n0000","1","Cả vòng trống."),test("4\n1111","0","Cả vòng có người."),test("5\n00100","1","Bắc qua hai đầu."),test("5\n01010","2","Hai cụm."),test("5\n10101","2","Hai cụm."),test("200\n"+"01".repeat(100),"100","N max.")]
};
function depthSvg(S,i,mo,max,thieu,total,caption){let s=bg("Ngoặc đơn · đếm đang mở và cần bù",caption)+r(20,79,600,129,"#fff","#aaceda",15);let start=i===null?0:Math.max(0,Math.min(i-3,S.length-8)),end=Math.min(S.length,start+8);for(let j=start;j<end;j++){let x=35+(j-start)*71;s+=`<g data-pos="${j}" data-char="${S[j]}" data-done="${i!==null&&j<=i?1:0}">`+t(x+32,102,j+1,12)+r(x,113,64,62,i!==null&&j<=i?"#bfe8d7":"#dcebf3","#aacbd5",9)+t(x+32,152,S[j],28)+"</g>"}s+=t(320,195,"Hiện vị trí "+(start+1)+"–"+end+" / "+S.length,12);let labels=[[mo,"ĐANG MỞ"],[max,"SÂU NHẤT"],[thieu,"THIẾU MỞ"],[total,"TỔNG BÙ"]];labels.forEach(([v,l],j)=>{let x=20+j*151;s+=r(x,226,145,74,"#dff2e7","#acd4bf",11)+t(x+72,249,l,12)+t(x+72,281,v??"—",23,"#187e6b")});return s}
const XK101={
 preserveRaw:true,metric:{key:"max_sau",label:"Độ sâu tối đa"},hook:"Quét trái sang phải: ngoặc mở tăng số đang chờ, đóng khớp giảm; đóng dư phải bù một ngoặc mở.",
 concept:[{title:"Độ sâu đang mở",text:"mo là số ngoặc mở chưa được đóng xuất hiện trước vị trí hiện tại. Không để mo âm; ngoặc đóng dư không làm giảm mo."},{title:"Độ sâu lớn nhất",text:"max_sau là giá trị mo lớn nhất trong quá trình quét theo phần hợp lệ đang mở."},{title:"Bổ sung tối thiểu",text:"Mỗi ngoặc đóng dư cần một ngoặc mở đứng trước. Cuối xâu, mỗi ngoặc mở còn dư cần một ngoặc đóng đứng sau; tổng là thieu_mo+mo."}],
 strategy:[{title:"Khởi tạo",formula:"mo=0; max_sau=0; thieu_mo=0",text:"Chưa quét ký tự."},{title:"Xử lý từng ngoặc",formula:"if ch=='(': mo+=1; max_sau=max(max_sau,mo)",text:"Nếu ')': mo>0 thì giảm mo, còn mo=0 tăng thieu_mo."},{title:"In hai số",formula:"print(max_sau,thieu_mo+mo)",text:"Độ sâu tối đa và số ngoặc tối thiểu cần thêm."}],
 python:`S = input()
mo = 0
max_sau = 0
thieu_mo = 0
for ch in S:
    if ch == "(":
        mo = mo + 1
        max_sau = max(max_sau,mo)
    elif mo > 0:
        mo = mo - 1
    else:
        thieu_mo = thieu_mo + 1
tong = thieu_mo + mo
print(max_sau, tong)`,
 parse(raw){let S=String(raw).replace(/\r?\n$/,"");if(S.length<1||S.length>100000||/[^()]/.test(S))throw Error("S dài 1–100000, chỉ gồm ( và ).");return S},
 trace(S){let i=null,mo=null,max=null,thieu=null,total=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N:S.length,i:i??"—",...(mo===null?{}:{mo,max_sau:max,thieu_mo:thieu}),...(total===null?{}:{tong:total})},depthSvg(S,i,mo,max,thieu,total,title)));add(1,"Đọc xâu","Có "+S.length+" ngoặc.");mo=max=thieu=0;add(4,"Khởi tạo","Ba bộ đếm bằng 0.");let prev=-1;for(i=0;i<S.length;i++){let line,desc;if(S[i]==="("){mo++;max=Math.max(max,mo);line=8;desc="Mở một ngoặc; cập nhật độ sâu.";}else if(mo>0){mo--;line=10;desc="Đóng một ngoặc đang mở.";}else{thieu++;line=12;desc="Đóng dư; cần bù một ngoặc mở.";}if(i<5||i>=S.length-3){let skip=i-prev-1;add(line,skip?"Gộp "+(skip+1)+" ngoặc":"Xét ngoặc "+(i+1),(skip?"Đã xử lý đủ vị trí "+(prev+2)+" đến "+(i+1)+". ":"")+desc+" Đang mở "+mo+", thiếu mở "+thieu+".");prev=i;}}i=S.length-1;total=thieu+mo;add(13,"Tính số cần thêm","Bù "+thieu+" ngoặc mở và "+mo+" ngoặc đóng.");add(14,"In kết quả","Sâu nhất "+max+", cần thêm "+total+".");return{output:max+" "+total,frames}},
 quiz:[quiz("Ba ngoặc mở đầu tạo độ sâu?",3,"Chưa có ngoặc nào đóng."),quiz("Cuối xâu mẫu còn mở dư mấy ngoặc?",1,"Còn một ngoặc mở."),quiz("Cần thêm bao nhiêu ngoặc?",1,"Thêm một dấu đóng.")],
 mistake:{wrong:"Cho mo âm khi có ngoặc đóng dư.",why:"Độ sâu đang mở không thể âm; đóng dư phải tăng thieu_mo.",input:"))((",wrongOutput:"0 0"},
 challenge:test(")".repeat(50000)+"(".repeat(50000),"50000 100000","50k đóng dư, 50k mở dư."),
 tests:[test("((())()","3 1","Ví dụ 1."),test("))((","2 4","Ví dụ 2."),test("(","1 1","Mở dư."),test(")","0 1","Đóng dư."),test("()","1 0","Cân bằng."),test("(())","2 0","Lồng 2."),test("()()","1 0","Hai cặp rời."),test(")()(","1 2","Một đóng dư, một mở dư."),test("(((","3 3","Toàn mở."),test(")))","0 3","Toàn đóng."),test(")".repeat(50000)+"(".repeat(50000),"50000 100000","N max.")]
};
const lessons={CS146,DS009,CK144,XK101};if(typeof module==="object"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis)
