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
function seriesSvg(N,S,P,Q,M,i,history,c,l,total,caption){let s=bg("Dãy sinh · mỗi số tạo số kế",caption)+r(20,79,600,152,"#fff","#aacdd9",15);s+=t(320,103,"Số đầu "+S+" · công thức ("+P+"×x+"+Q+") % "+M,14);let start=Math.max(0,history.length-7);history.slice(start).forEach((v,j)=>{let x=36+j*81,odd=v%2;s+=`<g data-index="${start+j}" data-value="${v}">`+r(x,123,72,65,odd?"#f8e2b5":"#bde7d9","#a9cad0",9)+t(x+36,151,v,21)+t(x+36,173,odd?"Lẻ":"Chẵn",11)+t(x+36,210,start+j+1,12)+"</g>"});if(!history.length)s+=t(320,159,"Chưa cộng số hạng nào",17);[[c,"CHẴN"],[l,"LẺ"],[total,"TỔNG"]].forEach(([v,name],j)=>{let x=20+j*202;s+=r(x,244,196,57,"#e0f2e7","#abd4bf",12)+t(x+98,264,name,12)+t(x+98,287,v??"—",23,"#1c7d6d")});return s}
const DS113={
 metric:{key:"total",label:"Tổng số hạng"},hook:"Bắt đầu đúng S, cộng và phân loại số đang có trước khi sinh số tiếp theo.",
 concept:[{title:"Số đầu tiên",text:"a₁=S; không áp dụng công thức trước khi tính số đầu."},{title:"Công thức truy hồi",text:"Số sau = (số trước×P+Q)%M, luôn nằm từ 0 tới M−1."},{title:"Ba đại lượng",text:"Mỗi số hạng góp một lần vào tổng, và đúng một nhóm chẵn/lẻ. 0 là số chẵn."}],
 strategy:[{title:"Khởi tạo",formula:"cur=S; even_cnt=odd_cnt=total=0",text:"Chưa tính số hạng nào."},{title:"Cộng và đếm",formula:"total+=cur; if cur%2==0: even_cnt+=1",text:"Nếu không chẵn thì tăng odd_cnt."},{title:"Sinh tiếp",formula:"cur=(cur*P+Q)%M",text:"Lặp N lần. In chẵn, lẻ, tổng."}],
 python:`N, S, P, Q, M = map(int,input().split())
cur = S
even_cnt = 0
odd_cnt = 0
total = 0
for i in range(N):
    total = total + cur
    if cur % 2 == 0:
        even_cnt = even_cnt + 1
    else:
        odd_cnt = odd_cnt + 1
    cur = (cur * P + Q) % M
print(even_cnt, odd_cnt, total)`,
 parse(raw){let a=exact(raw,1)[0];if(a.length!==5||a[0]<1||a[0]>50000||a[4]<2||a[4]>10000||a.slice(1,4).some(x=>x>=a[4]))throw Error("N 1–50000; M 2–10000; 0≤S,P,Q<M.");return a},
 trace([N,S,P,Q,M]){let cur=S,c=null,l=null,total=null,i=null,history=[],frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N,S,P,Q,M,i:i??"—",cur,...(c===null?{}:{even_cnt:c,odd_cnt:l,total})},seriesSvg(N,S,P,Q,M,i,history,c,l,total,title)));add(1,"Đọc tham số","Số đầu "+S+".");c=l=total=0;add(5,"Khởi tạo","Tổng và hai bộ đếm bằng 0.");let prev=-1;for(i=0;i<N;i++){let value=cur;history.push(value);total+=value;if(value%2===0)c++;else l++;cur=(value*P+Q)%M;if(i<5||i>=N-3){let skip=i-prev-1;add(12,skip?"Gộp "+(skip+1)+" số hạng":"Cộng số hạng "+(i+1),(skip?"Đã tính đủ số hạng "+(prev+2)+" đến "+(i+1)+". ":"")+"Số cuối đã cộng "+value+"; số tiếp theo "+cur+".");prev=i;}}i=N-1;add(13,"In thống kê","Chẵn "+c+", lẻ "+l+", tổng "+total+".");return{output:c+" "+l+" "+total,frames}},
 quiz:[quiz("Số đầu của dãy mẫu?",1,"a₁=S=1."),quiz("Số hạng thứ hai?",5,"(1×2+3)%10=5."),quiz("Có bao nhiêu số lẻ?",5,"1,5,3,9,1 đều lẻ.")],
 mistake:{wrong:"Sinh số mới rồi mới cộng ở lượt đầu.",why:"Bỏ mất a₁=S, đếm thừa số N+1.",input:"1 2 3 1 10",wrongOutput:"0 1 7"},
 challenge:test("50000 9999 1 0 10000","0 50000 499950000","Dãy không đổi, số hạng 9999 lẻ."),
 tests:[test("5 1 2 3 10","0 5 19","Ví dụ 1."),test("6 2 3 1 10","3 3 27","Ví dụ 2."),test("1 0 0 0 2","1 0 0","0 chẵn."),test("1 2 3 1 10","1 0 2","N=1."),test("4 0 0 1 2","1 3 3","Dãy 0,1,1,1."),test("5 1 1 1 2","2 3 3","Xen 1,0."),test("3 2 0 0 5","3 0 2","Dãy 2,0,0."),test("4 3 1 0 5","0 4 12","Dãy cố định."),test("3 4 4 4 5","3 0 8","Dãy 4,0,4."),test("50000 9999 1 0 10000","0 50000 499950000","Max tổng.")]
};
function clocksSvg(A,B,T,na,nb,wa,wb,total,wait,caption){let s=bg("Đồng hồ cát · hai chu kỳ",caption);[[A,na,wa],[B,nb,wb]].forEach(([d,n,w],j)=>{let x=28+j*310;let frac=(T%d)/d,topH=38*Math.sqrt(1-frac),topW=32*Math.sqrt(1-frac),botH=38*(1-Math.sqrt(1-frac)),botW=32*(1-botH/38);s+=r(x,79,274,168,"#fff","#a9ceda",15)+t(x+137,100,"Đồng hồ "+(j+1)+" · "+d+" phút",14)+path("M"+(x+40)+" 119 h70 m-70 83 h70 M"+(x+40)+" 119 L"+(x+110)+" 202 M"+(x+110)+" 119 L"+(x+40)+" 202","#7ea6b4",3)+`<polygon points="${x+75-topW},${160-topH} ${x+75+topW},${160-topH} ${x+75},160" fill="#efca7c"/><polygon points="${x+43},199 ${x+107},199 ${x+75+botW},${199-botH} ${x+75-botW},${199-botH}" fill="#efca7c"/>`+t(x+190,137,"Lật "+(n??"—")+" lần",15)+t(x+190,163,"Chờ "+(w??"—")+" phút",15)+t(x+137,231,"T="+T+" · dư "+T%d,12);});return s+r(20,258,600,42,"#dff2e7","#aad3bd",11)+t(36,284,"Tổng lật "+(total??"—"),15,"#40766d","start")+t(604,286,"Chờ "+(wait??"—")+" phút",21,"#167d6b","end")}
const CK026={
 metric:{key:"total",label:"Tổng số lần lật"},hook:"Đếm số chu kỳ đã hoàn tất của từng đồng hồ, rồi chọn lần chảy hết tiếp theo sớm nhất.",
 concept:[{title:"Không tính phút 0",text:"Chỉ đếm mốc d,2d,…≤T. Đồng hồ chảy hết cùng lúc thì tính hai lần lật."},{title:"Số lượt đã lật",text:"T//A và T//B là số chu kỳ trọn vẹn."},{title:"Chờ mốc lớn hơn T",text:"A−T%A là thời gian tới lần lật sau của A. Nếu dư 0 thì chờ trọn A, không phải 0."}],
 strategy:[{title:"Đếm hai đồng hồ",formula:"na=T//A; nb=T//B",text:"Cộng thành total."},{title:"Tính hai thời gian chờ",formula:"wa=A-T%A; wb=B-T%B",text:"Luôn dương vì mốc tiếp theo phải lớn hơn T."},{title:"Chọn sớm nhất",formula:"wait=min(wa,wb)",text:"In total và wait cách một dấu cách."}],
 python:`A = int(input())
B = int(input())
T = int(input())
na = T // A
nb = T // B
total = na + nb
wa = A - T % A
wb = B - T % B
wait = min(wa,wb)
print(total, wait)`,
 parse(raw){let r=exact(raw,3);if(r.some(a=>a.length!==1))throw Error("Mỗi dòng đúng một số.");let [A,B,T]=r.flat();if(A<1||A>100000||B<1||B>100000||T<1||T>1000000)throw Error("A,B 1–100000; T 1–1000000.");return [A,B,T]},
 trace([A,B,T]){let na=null,nb=null,total=null,wa=null,wb=null,wait=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{A,B,T,...(na===null?{}:{na}),...(nb===null?{}:{nb}),...(total===null?{}:{total}),...(wa===null?{}:{wa}),...(wb===null?{}:{wb}),...(wait===null?{}:{wait})},clocksSvg(A,B,T,na,nb,wa,wb,total,wait,title)));add(3,"Đọc chu kỳ","Quan sát "+T+" phút.");na=Math.floor(T/A);add(4,"Đếm đồng hồ A","Lật "+na+" lần.");nb=Math.floor(T/B);add(5,"Đếm đồng hồ B","Lật "+nb+" lần.");total=na+nb;add(6,"Cộng lượt lật","Tổng "+total+".");wa=A-T%A;add(7,"Chờ đồng hồ A","Còn "+wa+" phút.");wb=B-T%B;add(8,"Chờ đồng hồ B","Còn "+wb+" phút.");wait=Math.min(wa,wb);add(9,"Chọn mốc sớm","Chờ "+wait+" phút.");add(10,"In kết quả","In "+total+" "+wait+".");return{output:total+" "+wait,frames}},
 quiz:[quiz("Đồng hồ 4 phút lật bao nhiêu lần tới phút 10?",2,"Mốc 4,8."),quiz("Tổng hai đồng hồ đã lật?",3,"2+1."),quiz("Chờ bao nhiêu phút nữa?",2,"Cùng chảy hết tiếp ở phút 12.")],
 mistake:{wrong:"Nếu T chia hết A, lấy thời gian chờ là 0.",why:"Mốc tiếp theo phải lớn hơn T; cần chờ đủ chu kỳ.",input:"4\n6\n12",wrongOutput:"5 0"},
 challenge:test("1\n1\n1000000","2000000 1","Cả hai lật mỗi phút."),
 tests:[test("4\n6\n10","3 2","Ví dụ 1."),test("3\n5\n11","5 1","Ví dụ 2."),test("4\n6\n12","5 4","Cùng lật ở T; chờ A."),test("4\n6\n1","0 3","Chưa lật."),test("1\n1\n1","2 1","Hai lượt đồng thời."),test("2\n2\n3","2 1","Cùng chu kỳ."),test("7\n10\n7","1 3","A vừa lật, B sớm hơn."),test("100000\n100000\n1","0 99999","Chờ lớn."),test("100000\n100000\n1000000","20 100000","Cả hai đúng mốc."),test("1\n1\n1000000","2000000 1","Max lượt.")]
};
function compareSvg(A,B,i,khac,ans,pair,caption){let s=bg("Hai băng chữ · tìm vị trí khác",caption)+r(20,79,600,151,"#fff","#a9ced9",15);let n=A.length,start=i===null?0:Math.max(0,Math.min(i-3,n-8)),end=Math.min(n,start+8);s+=t(35,130,"A",14,"#4d7987","start")+t(35,177,"B",14,"#4d7987","start");for(let j=start;j<end;j++){let x=55+(j-start)*69,seen=i!==null&&j<=i,diff=seen&&A[j]!==B[j],fill=diff?"#f8d7b5":"#dcecf4";s+=`<g data-pos="${j+1}" data-a="${A[j].codePointAt(0)}" data-b="${B[j].codePointAt(0)}" data-diff="${diff?1:0}">`+t(x+30,100,j+1,11)+r(x,109,58,34,fill,diff?"#d18b64":"#aac9d8",6)+t(x+29,132,A[j],21)+r(x,155,58,34,fill,diff?"#d18b64":"#aac9d8",6)+t(x+29,178,B[j],21)+"</g>"}s+=t(320,211,"Hiện vị trí "+(start+1)+"–"+end+" / "+n,12);if(pair)s+=t(320,226,"Ví dụ đổi "+(pair[0]+1)+" ↔ "+(pair[1]+1)+" · "+A[pair[0]]+" ↔ "+A[pair[1]],12,"#257e73");return s+r(20,244,600,56,"#e0f3e7","#abd4bf",12)+t(36,277,"SỐ VỊ TRÍ KHÁC "+(khac??"—"),15,"#467a6e","start")+t(604,282,ans??"—",26,"#167d6b","end")}
const XK092={
 preserveRaw:true,metric:{key:"so_khac",label:"Số vị trí khác nhau"},hook:"Đúng một phép đổi chỗ chỉ sửa được hai vị trí, hoặc không đổi xâu nếu hai chữ giống nhau.",
 concept:[{title:"Hai vị trí khác nhau",text:"Phải thật sự chọn hai vị trí phân biệt. Không cho bỏ qua phép đổi."},{title:"Đúng hai chỗ lệch",text:"Nếu A và B lệch ở p,q, đổi hai chỗ đó chỉ thành công khi A[p]=B[q] và A[q]=B[p]."},{title:"Hai xâu giống nhau",text:"Vẫn có thể đổi đúng một lần nếu có hai ký tự bằng nhau. Nếu mọi ký tự phân biệt thì NO."}],
 strategy:[{title:"Tìm vị trí lệch",formula:"if A[i]!=B[i]: khac.append(i)",text:"Duyệt hết xâu, giữ chỉ số từ 0."},{title:"Xét hai chỗ",formula:"len(khac)==2",text:"So hai cặp chéo A[p] với B[q] và A[q] với B[p]."},{title:"Xét giống nhau",formula:"len(khac)==0 and len(set(A))<len(A)",text:"Chỉ YES nếu có ký tự lặp; mọi số vị trí lệch khác đều NO."}],
 python:`A = input()
B = input()
khac = []
for i in range(len(A)):
    if A[i] != B[i]:
        khac.append(i)
if len(khac) == 2:
    p, q = khac
    ok = A[p] == B[q] and A[q] == B[p]
elif len(khac) == 0:
    ok = len(set(A)) < len(A)
else:
    ok = False
if ok:
    print("YES")
else:
    print("NO")`,
 parse(raw){let r=String(raw).replace(/\r?\n$/,"").split(/\r?\n/);if(r.length!==2)throw Error("Cần đúng hai dòng.");let A=Array.from(r[0]),B=Array.from(r[1]),lower=c=>/\p{Letter}/u.test(c)&&/\p{Lowercase}/u.test(c);if(A.length<2||A.length>100000||B.length!==A.length||!A.every(lower)||!B.every(lower))throw Error("Hai xâu chữ cái thường, cùng độ dài 2–100000.");return {A,B}},
 trace({A,B}){let i=null,khac=null,ans=null,pair=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N:A.length,i:i??"—",...(khac===null?{}:{so_khac:khac.length,vi_tri_1:khac[0]===undefined?"—":khac[0]+1,vi_tri_2:khac[1]===undefined?"—":khac[1]+1}),...(ans===null?{}:{ket_qua:ans})},compareSvg(A,B,i,khac===null?null:khac.length,ans,pair,title)));add(2,"Đọc hai xâu","Cùng độ dài "+A.length+".");khac=[];add(3,"Khởi tạo","Chưa thấy chỗ khác nhau.");let prev=-1;for(i=0;i<A.length;i++){let diff=A[i]!==B[i];if(diff)khac.push(i);if(i<4||i>=A.length-3||(diff&&khac.length<=2)){let skip=i-prev-1;add(diff?6:5,skip?"Gộp "+(skip+1)+" vị trí":"So vị trí "+(i+1),(skip?"Đã so đủ vị trí "+(prev+2)+" đến "+(i+1)+". ":"")+(diff?"Vị trí cuối khác nhau.":"Vị trí cuối giống nhau.")+" Có "+khac.length+" chỗ khác.");prev=i;}}i=A.length-1;let ok=false;if(khac.length===2){let [p,q]=khac;ok=A[p]===B[q]&&A[q]===B[p];ans=ok?"YES":"NO";if(ok)pair=[p,q];add(9,"Kiểm hai chỗ lệch","Vị trí "+(p+1)+" và "+(q+1)+(ok?" đổi chéo khớp.":" không đổi chéo khớp."));}else if(khac.length===0){ok=new Set(A).size<A.length;ans=ok?"YES":"NO";if(ok){let seen=new Map();for(let j=0;j<A.length;j++){if(seen.has(A[j])){pair=[seen.get(A[j]),j];break;}seen.set(A[j],j);}}add(11,"Kiểm chữ trùng",ok?"Có hai chữ bằng nhau, đổi không thay xâu.":"Không có chữ trùng, bắt buộc đổi sẽ thay xâu.");}else{ans="NO";add(13,"Không thể đổi một lần","Số chỗ lệch không phải 0 hoặc 2.");}add(ok?15:17,"In kết quả","In "+ans+".");return{output:ans,frames}},
 quiz:[quiz("Hai xâu mẫu khác nhau ở bao nhiêu vị trí?",2,"Vị trí 4 và 6."),quiz("Vị trí lệch đầu tiên?",4,"A[3]=a, B[3]=g."),quiz("Đổi vị trí 4 và 6 có khớp?","Có","Hai cặp chữ đổi chéo đúng.")],
 mistake:{wrong:"Nếu A==B thì luôn YES.",why:"Bắt buộc đổi đúng hai vị trí khác nhau; ab có hai chữ phân biệt.",input:"ab\nab",wrongOutput:"YES"},
 challenge:test("abcaa\nabcaa","YES","Đổi hai chữ a giống nhau ở hai vị trí."),
 tests:[test("danang\ndangna","YES","Ví dụ 1."),test("ab\nab","NO","Ví dụ 2."),test("aa\naa","YES","Đổi hai chữ giống."),test("ab\nba","YES","Đổi chéo."),test("ab\nac","NO","Một vị trí lệch."),test("ab\ncd","NO","Hai vị trí không đổi chéo."),test("abc\nbca","NO","Ba vị trí lệch."),test("abcaa\nabcaa","YES","Trùng chữ."),test("abcd\nacbd","YES","Lệch giữa."),test("áđ\nđá","YES","Chữ thường Unicode."),test("abc\nabc","NO","Không có chữ trùng.")]
};
const lessons={DS113,CK026,XK092};if(typeof module==="object"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis)
