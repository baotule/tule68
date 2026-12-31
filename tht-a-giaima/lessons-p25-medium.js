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
function digitsSvg(orig,n,d,chan,le,caption){let s=bg("Thẻ số · cân chữ số chẵn và lẻ",caption)+r(20,79,600,145,"#fff","#a9d1dd",15);const a=String(orig),left=320-a.length*38,done=n===null?0:n===0?a.length:a.length-String(n).length;[...a].forEach((c,j)=>{let x=left+j*76,shown=j>=a.length-done;s+=`<g data-digit="${c}" data-done="${shown?1:0}">`+r(x,103,66,70,shown?(+c%2?"#fbe3b4":"#bfe8d9"):"#e1edf4",shown?"#77b5ab":"#aeced8",9)+t(x+33,135,c,27)+t(x+33,159,shown?(+c%2?"Lẻ":"Chẵn"):"Chờ",12)+"</g>"});s+=t(320,205,"Phần chưa tách: "+(n??"—")+" · chữ số vừa tách: "+(d??"—"),14);return s+r(20,239,292,62,"#d8f0e2","#a8d5bf",12)+t(36,261,"CHỮ SỐ CHẴN",13,"#49766c","start")+t(296,287,chan??"—",28,"#187d6a","end")+r(328,239,292,62,"#f9e8c8","#e3cda3",12)+t(344,261,"CHỮ SỐ LẺ",13,"#8d733d","start")+t(604,287,le??"—",28,"#a77526","end")}
const CS031={
 metric:{key:"chan",label:"Số chữ số chẵn"},hook:"Tách từng chữ số từ phải sang trái, đếm hai nhóm rồi so sánh.",
 concept:[{title:"Chữ số chẵn",text:"0,2,4,6,8 là chẵn, kể cả 0 nằm ở giữa hoặc cuối số."},{title:"Tách hàng đơn vị",text:"N%10 lấy chữ số cuối; N//10 bỏ chữ số đó. Khi N=0 thì đã tách hết."},{title:"Cân bằng số lượng",text:"Chỉ xét số chữ số mỗi nhóm, không cộng giá trị các chữ số."}],
 strategy:[{title:"Khởi tạo",formula:"chan=0; le=0",text:"Chưa có chữ số nào được đếm."},{title:"Tách và đếm",formula:"d=N%10; N=N//10",text:"Nếu d%2==0 tăng chan, không thì tăng le. Lặp tới N=0."},{title:"So sánh",formula:"chan==le",text:"Bằng nhau in YES; khác nhau in NO."}],
 python:`N = int(input())
chan = 0
le = 0
while N > 0:
    d = N % 10
    if d % 2 == 0:
        chan = chan + 1
    else:
        le = le + 1
    N = N // 10
if chan == le:
    print("YES")
else:
    print("NO")`,
 parse(raw){let a=exact(raw,1)[0];if(a.length!==1||a[0]<10||a[0]>1000000)throw Error("N từ 10 đến 1000000.");return a[0]},
 trace(orig){let n=orig,d=null,chan=null,le=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N:n,d:d??"—",chan:chan??"—",le:le??"—"},digitsSvg(orig,n,d,chan,le,title)));add(1,"Đọc số","Thẻ mang số "+orig+".");chan=le=0;add(3,"Khởi tạo","Hai bộ đếm bằng 0.");while(n>0){d=n%10;if(d%2===0)chan++;else le++;n=Math.floor(n/10);add(10,"Tách chữ số "+d,"Chữ số "+d+(d%2?" lẻ.":" chẵn.")+" Đã cập nhật bộ đếm và bỏ chữ số cuối.");}const output=chan===le?"YES":"NO";add(output==="YES"?12:14,"In kết quả","Chẵn "+chan+", lẻ "+le+"; "+output+".");return{output,frames}},
 quiz:[quiz("2345 có bao nhiêu chữ số chẵn?",2,"2 và 4."),quiz("Có bao nhiêu chữ số lẻ?",2,"3 và 5."),quiz("Kết quả in?","YES","Số lượng bằng nhau.")],
 mistake:{wrong:"So tổng các chữ số chẵn và lẻ.",why:"Chỉ đếm số lượng. 2345 có 2 và 2 nhưng tổng 6 và 8.",input:"2345",wrongOutput:"NO"},
 challenge:test("100001","NO","Bốn số 0 chẵn, hai số 1 lẻ."),
 tests:[test("2345","YES","Ví dụ 1."),test("12345","NO","Ví dụ 2."),test("10","YES","0 chẵn."),test("11","NO","Cả hai lẻ."),test("12","YES","1 chẵn, 1 lẻ."),test("20","NO","Cả hai chẵn."),test("101","NO","Độ dài lẻ."),test("1001","YES","Hai 0 và hai 1."),test("1000000","NO","Bảy chữ số."),test("100001","NO","4 chẵn, 2 lẻ."),test("123456","YES","Ba chẵn, ba lẻ.")]
};
function multiplesSvg(L,D,K,dau,ds,tong,caption){let s=bg("Cột đèn · bước đều "+D+" mét",caption)+r(20,79,600,147,"#fff","#a9cfda",15)+t(320,103,"Mốc khảo sát L="+L+" · bội đầu "+(dau??"—"),14);let start=Math.max(0,ds.length-7);s+=path("M35 183 H605","#8aaebd",4);for(let j=start;j<ds.length;j++){let x=35+(j-start)*81,v=ds[j];s+=`<g data-index="${j}" data-value="${v}">`+path("M"+(x+36)+" 183 v-48 h15","#5a929e",3)+r(x+45,130,19,13,"#ffdc80","#e2be5d",4)+t(x+37,203,v,String(v).length>6?11:14)+t(x+37,220,j+1,11)+"</g>"}if(!ds.length)s+=t(320,160,"Chưa chọn cột đèn",17);return s+r(20,241,293,60,"#dceef4","#aacdda",12)+t(35,264,"ĐÃ CHỌN",13,"#487683","start")+t(298,286,ds.length+" / "+K,23,"#287d83","end")+r(327,241,293,60,"#ddf2e6","#a8d4bf",12)+t(342,264,"TỔNG MỐC",13,"#42796d","start")+t(602,286,tong??"—",25,"#177f6d","end")}
const DS057={
 metric:{key:"tong",label:"Tổng các mốc đã chọn"},hook:"Chọn cột đèn đầu tiên không nhỏ hơn L, rồi nhảy đúng D mét mỗi lần.",
 concept:[{title:"Bội dương",text:"Các cột ở D,2D,3D,…; không lấy 0."},{title:"Bội đầu",text:"L chia hết D thì bắt đầu ngay L. Nếu còn dư, làm tròn thương lên một đơn vị."},{title:"K mốc liên tiếp",text:"Bội thứ i (tính i từ 0) là dau+i×D. Lấy đúng K mốc, cộng tất cả."}],
 strategy:[{title:"Làm tròn lên",formula:"dau=((L+D-1)//D)*D",text:"Công thức nguyên cho thương làm tròn lên."},{title:"Cộng và lưu",formula:"gia_tri=dau+i*D",text:"Duyệt i từ 0 tới K−1; cộng tong và đưa str(gia_tri) vào ds."},{title:"In hai dòng",formula:'print(tong); print(" ".join(ds))',text:"Dòng một tổng, dòng hai đúng K mốc tăng dần, cách nhau một dấu cách."}],
 python:`L, D, K = map(int,input().split())
dau = ((L + D - 1) // D) * D
tong = 0
ds = []
for i in range(K):
    gia_tri = dau + i * D
    tong = tong + gia_tri
    ds.append(str(gia_tri))
print(tong)
print(" ".join(ds))`,
 parse(raw){let a=exact(raw,1)[0];if(a.length!==3||a[0]<1||a[0]>100000||a[1]<1||a[1]>100000||a[2]<2||a[2]>30)throw Error("L,D từ 1–100000; K từ 2–30.");return a},
 trace([L,D,K]){let dau=null,tong=null,ds=[],i=null,gia_tri=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{L,D,K,dau:dau??"—",i:i??"—",gia_tri:gia_tri??"—",tong:tong??"—",da_chon:ds.length},multiplesSvg(L,D,K,dau,ds,tong,title)));add(1,"Đọc dữ liệu","L="+L+", bước "+D+", cần "+K+" mốc.");dau=Math.floor((L+D-1)/D)*D;add(2,"Bội đầu tiên","Bội đầu là "+dau+".");tong=0;add(4,"Khởi tạo","Tổng 0, chưa lưu mốc.");let prev=-1;for(i=0;i<K;i++){gia_tri=dau+i*D;tong+=gia_tri;ds.push(gia_tri);if(i<5||i>=K-3){let skip=i-prev-1;add(8,skip?"Gộp "+(skip+1)+" mốc":"Chọn mốc "+(i+1),(skip?"Đã chọn đủ mốc "+(prev+2)+" đến "+(i+1)+". ":"")+"Mốc cuối "+gia_tri+"; tổng "+tong+".");prev=i;}}i=K-1;add(9,"In tổng","Dòng đầu "+tong+".");add(10,"In danh sách","Dòng hai có đúng "+K+" mốc.");return{output:tong+"\n"+ds.join(" "),frames}},
 quiz:[quiz("10 chia 4 dư 2; bội đầu ≥10 là?",12,"8 nhỏ hơn 10, 12 là bội sau."),quiz("Bội thứ hai?",16,"12+4."),quiz("Tổng ba bội?",48,"12+16+20.")],
 mistake:{wrong:"Lấy bội đầu bằng (L//D)*D.",why:"Khi L không chia hết D, bội đó nhỏ hơn L.",input:"10 4 3",wrongOutput:"36\n8 12 16"},
 challenge:test("100000 100000 30","46500000\n"+Array.from({length:30},(_,i)=>(i+1)*100000).join(" "),"Tổng 1..30 nhân 100000."),
 tests:[test("10 4 3","48\n12 16 20","Ví dụ 1."),test("15 5 4","90\n15 20 25 30","Ví dụ 2."),test("1 1 2","3\n1 2","Cận dưới."),test("1 5 2","15\n5 10","L nhỏ hơn D."),test("5 5 2","15\n5 10","L=D."),test("6 5 2","25\n10 15","L ngay sau bội."),test("100000 1 2","200001\n100000 100001","L max."),test("99999 100000 2","300000\n100000 200000","D max."),test("17 3 4","90\n18 21 24 27","Bội đầu 18."),test("2 1 3","9\n2 3 4","Bước 1."),test("100000 100000 30","46500000\n"+Array.from({length:30},(_,i)=>(i+1)*100000).join(" "),"K max.")]
};
function flagsSvg(S,P,K,i,j,out,caption){let s=bg("Dây cờ · mẫu lặp vô hạn",caption)+r(20,79,600,146,"#fff","#acd2dd",15);let start=i===null?0:Math.max(0,Math.min(i-3,K-8)),end=Math.min(K,start+8);s+=path("M35 112 H605","#779eaf",3);for(let k=start;k<end;k++){let x=35+(k-start)*71,pos=P+k,idx=(pos-1)%S.length,read=i!==null&&k<=i;let fill=k===i?"#84d6bf":read?"#bfe9db":"#dbeaf3";s+=`<g data-pos="${pos}" data-index="${idx}" data-char="${S[idx]}" data-read="${read?1:0}"><path d="M${x} 114 h64 l-32 61 z" fill="${fill}" stroke="#9fc7ce" stroke-width="1.5"/>`+t(x+32,139,S[idx],23)+t(x+32,193,pos,12)+t(x+32,211,"Mẫu "+(idx+1),11)+"</g>"}return s+r(20,239,600,62,"#dff3e7","#a7d5be",12)+t(37,261,"ĐÃ CHÉP "+out.length+" / "+K+" · "+(j===null?"chưa đọc":"chỉ số mẫu "+j),13,"#48796c","start")+t(37,285,out.length>25?out.slice(0,11)+"…"+out.slice(-11):out||"—",out.length>20?17:23,"#1b7d6c","start")}
const CK003={
 metric:{key:"so_da_chep",label:"Số ký tự đã chép"},hook:"Tìm vị trí trong mẫu bằng phần dư rồi đọc từng lá cờ, không cần dựng dây cờ vô hạn.",
 concept:[{title:"Vị trí đề",text:"Dây đếm từ 1; Python đếm chỉ số mẫu từ 0."},{title:"Quay vòng mẫu",text:"Vị trí p thuộc chỉ số (p−1)%len(S). Sau chữ cuối quay về chữ đầu."},{title:"Đọc đủ K",text:"Bắt đầu đúng P, đọc các vị trí P đến P+K−1, giữ nguyên chữ in hoa."}],
 strategy:[{title:"Đọc mẫu",formula:"S=input(); P=int(input()); K=int(input())",text:"Không dựng tới P lá cờ."},{title:"Lấy chỉ số",formula:"j=(P-1+i)%len(S)",text:"Duyệt i=0..K−1, lấy ký tự S[j]."},{title:"Ghép đoạn",formula:"kq=kq+S[j]",text:"K tối đa 50; nối và in đúng K ký tự."}],
 python:`S = input()
P = int(input())
K = int(input())
kq = ""
for i in range(K):
    j = (P - 1 + i) % len(S)
    kq = kq + S[j]
print(kq)`,
 parse(raw){const r=String(raw).replace(/\r?\n$/,"").split(/\r?\n/);if(r.length!==3)throw Error("Cần đúng 3 dòng.");let S=r[0],p=ints(r[1]),k=ints(r[2]);if(!/^[A-Z]{1,100}$/.test(S)||p.length!==1||k.length!==1||p[0]<1||p[0]>1000000||k[0]<1||k[0]>50)throw Error("S gồm 1–100 chữ A–Z; P 1–1000000; K 1–50.");return [S,p[0],k[0]]},
 trace([S,P,K]){let i=null,j=null,kq="",frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{S,P,K,i:i??"—",j:j??"—",so_da_chep:kq.length,kq:kq||"—"},flagsSvg(S,P,K,i,j,kq,title)));add(3,"Đọc dữ liệu","Mẫu dài "+S.length+".");add(4,"Khởi tạo","Chưa chép chữ nào.");let prev=-1;for(i=0;i<K;i++){j=(P-1+i)%S.length;kq+=S[j];if(i<5||i>=K-3){let skip=i-prev-1;add(7,skip?"Gộp "+(skip+1)+" lá cờ":"Chép lá cờ "+(P+i),(skip?"Đã đọc đủ vị trí "+(P+prev+1)+" đến "+(P+i)+". ":"")+"Chỉ số mẫu "+j+", chữ "+S[j]+".");prev=i;}}i=K-1;add(8,"In đoạn chữ","Đã chép đủ "+K+" ký tự.");return{output:kq,frames}},
 quiz:[quiz("Mẫu DANANG có bao nhiêu chữ cái?",6,"D,A,N,A,N,G."),quiz("Vị trí P=4 tương ứng chỉ số Python nào?",3,"(4−1)%6=3."),quiz("Đọc bao nhiêu chữ từ vị trí 4?",5,"K=5, vị trí 4 tới 8.")],
 mistake:{wrong:"Dùng (P+i)%len(S).",why:"Quên chuyển vị trí 1-based thành chỉ số 0-based; lệch một lá cờ.",input:"DANANG\n4\n5",wrongOutput:"NGDAN"},
 challenge:test("AB\n1000000\n5","BABAB","P chẵn bắt đầu B, lặp vòng."),
 tests:[test("DANANG\n4\n5","ANGDA","Ví dụ 1."),test("VIET\n7\n6","ETVIET","Ví dụ 2."),test("A\n1\n1","A","Mẫu một ký tự."),test("A\n1000000\n50","A".repeat(50),"Tất cả A."),test("ABC\n1\n3","ABC","Đọc cả mẫu."),test("ABC\n3\n4","CABC","Qua vòng."),test("ABC\n4\n1","A","Bắt đầu vòng mới."),test("AB\n1000000\n5","BABAB","P max."),test("ABCDEFGHIJKLMNOPQRSTUVWXYZ\n26\n3","ZAB","Qua cuối bảng."),test("ABCD\n5\n8","ABCDABCD","Hai vòng."),test("A".repeat(99)+"Z\n100\n2","ZA","Mẫu 100 ký tự.")]
};
const lessons={CS031,DS057,CK003};if(typeof module==="object"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis)
