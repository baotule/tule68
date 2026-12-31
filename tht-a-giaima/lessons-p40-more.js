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
const glyph=c=>c===" "?"␠":c==="\t"?"⇥":/[\u0000-\u001f\u007f-\u009f]/u.test(c)?"U+"+c.codePointAt(0).toString(16).padStart(4,"0"):c;
function caseSvg(S,i,out,caption){let s=bg("Băng chữ · đảo kiểu chữ ASCII",caption)+r(20,78,600,159,"#fff","#a9ced9",15);let start=i===null?0:Math.max(0,Math.min(i-3,S.length-8)),end=Math.min(S.length,start+8);for(let j=start;j<end;j++){let x=35+(j-start)*71,done=i!==null&&j<=i;let src=S[j],dst=done?out[j]:null,changed=done&&src!==dst;s+=`<g data-pos="${j}" data-src="${src.codePointAt(0)}" data-dst="${dst===null?"":dst.codePointAt(0)}">`+t(x+32,100,j+1,12)+r(x,111,64,36,"#dcebf3","#aacbd5",7)+t(x+32,135,glyph(src),glyph(src).length>3?11:22)+r(x,158,64,36,changed?"#bfe8d8":"#e4edf3","#aacbd5",7)+t(x+32,182,dst===null?"—":glyph(dst),dst!==null&&glyph(dst).length>3?11:22)+"</g>"}s+=t(320,221,"Hiện vị trí "+(start+1)+"–"+end+" / "+S.length,13);return s+r(20,251,600,49,"#e0f2e7","#acd3bf",11)+t(35,280,"ĐÃ ĐỔI / GIỮ "+out.length+" / "+S.length,14,"#48796d","start")+t(604,284,i===null?"—":glyph(S[i])+" → "+glyph(out[i]),20,"#177d6b","end")}
function flipAscii(c){let n=c.codePointAt(0);return n>=65&&n<=90?String.fromCodePoint(n+32):n>=97&&n<=122?String.fromCodePoint(n-32):c}
const XK019={
 preserveRaw:true,metric:{key:"da_doc",label:"Số ký tự đã xử lý"},hook:"Chỉ đổi kiểu chữ A–Z/a–z; giữ nguyên chữ số, dấu câu, khoảng trắng và mọi ký tự khác.",
 concept:[{title:"Chữ hoa ASCII",text:"A–Z có mã 65..90. Cộng 32 được chữ thường tương ứng."},{title:"Chữ thường ASCII",text:"a–z có mã 97..122. Trừ 32 được chữ hoa tương ứng."},{title:"Giữ ký tự khác",text:"Không đổi số, dấu câu hoặc khoảng trắng trong dòng. Không tự chuẩn hóa hoặc đổi hoa/thường chữ ngoài hai khoảng ASCII."}],
 strategy:[{title:"Đọc nguyên dòng",formula:"S=input(); ds=[]",text:"Không xóa khoảng trắng ở giữa; đề không có khoảng trắng đầu/cuối."},{title:"Đổi đúng mã",formula:"ma=ord(c)",text:"Nếu 65≤ma≤90 thì chr(ma+32); nếu 97≤ma≤122 thì chr(ma−32); nếu khác giữ c."},{title:"Ghép",formula:'print("".join(ds))',text:"Giữ độ dài và thứ tự ký tự."}],
 python:`S = input()
ds = []
for c in S:
    ma = ord(c)
    if 65 <= ma <= 90:
        ds.append(chr(ma + 32))
    elif 97 <= ma <= 122:
        ds.append(chr(ma - 32))
    else:
        ds.append(c)
print("".join(ds))`,
 parse(raw){let S=String(raw).replace(/\r?\n$/,""),a=Array.from(S);if(a.length<1||a.length>10000||/[\r\n]/.test(S)||/^[\p{White_Space}\u001c-\u001f]|[\p{White_Space}\u001c-\u001f]$/u.test(S))throw Error("Một dòng 1–10000 ký tự, không có khoảng trắng ở đầu hoặc cuối.");return a},
 trace(S){let i=null,out=[],frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N:S.length,i:i??"—",da_doc:out.length,...(i===null?{}:{ky_tu:S[i],ma:S[i].codePointAt(0),ky_tu_moi:out[i]})},caseSvg(S,i,out,title)));add(1,"Đọc dòng chữ","Có "+S.length+" ký tự.");add(2,"Khởi tạo","Chưa xử lý ký tự.");let prev=-1;for(i=0;i<S.length;i++){let c=S[i],v=flipAscii(c),n=c.codePointAt(0);out.push(v);if(i<5||i>=S.length-3){let skip=i-prev-1;add(n>=65&&n<=90?6:n>=97&&n<=122?8:10,skip?"Gộp "+(skip+1)+" ký tự":"Xử lý vị trí "+(i+1),(skip?"Đã xử lý đủ vị trí "+(prev+2)+" đến "+(i+1)+". ":"")+(c===v?"Giữ nguyên ký tự "+glyph(c)+".":"Đổi "+glyph(c)+" thành "+glyph(v)+"."));prev=i;}}i=S.length-1;add(11,"In kết quả","Giữ nguyên thứ tự và độ dài.");return{output:out.join(""),frames}},
 quiz:[quiz("Mã ASCII chữ D là?",68,"D nằm trong A–Z, mã 65..90."),quiz("Chữ hoa đổi sang thường cộng bao nhiêu?",32,"Khoảng mã chênh 32."),quiz("Hai chữ số cuối được thay đổi không?","Không","Chữ số giữ nguyên.")],
 mistake:{wrong:"Dùng upper() cho cả xâu.",why:"Chữ hoa phải đổi xuống thường, không biến tất cả thành hoa.",input:"DaNang-43",wrongOutput:"DANANG-43"},
 challenge:test("a B  1!\tZ","A b  1!\tz","Giữ khoảng trắng kép, tab bên trong và dấu."),
 tests:[test("DaNang-43","dAnANG-43","Ví dụ 1."),test("Lop5A_2026","lOP5a_2026","Ví dụ 2."),test("a","A","Chữ thường."),test("Z","z","Chữ hoa."),test("123!","123!","Không chữ."),test("ABcd","abCD","Hoa thường."),test("Ab  CD","aB  cd","Giữ đúng hai khoảng trắng giữa."),test("a B  1!\tZ","A b  1!\tz","Khoảng trắng trong."),test("a-ñ-Đ","A-ñ-Đ","Chỉ hai khoảng ASCII đổi, ký tự khác giữ."),test("A🙂b","a🙂B","Ký tự khác giữ nguyên."),test("a".repeat(10000),"A".repeat(10000),"Cận độ dài.")]
};
const pad=n=>String(n).padStart(2,"0"),time=t=>pad(Math.floor(t/60))+":"+pad(t%60);
function minuteSvg(t1,t2,cur,dem,caption){let s=bg("Phút đẹp · chỉ xét hai chữ số phút",caption)+r(20,79,600,158,"#fff","#a9ced9",15);s+=t(320,105,time(t1)+" → "+time(t2)+" · tính cả hai đầu",15);if(cur!==null){let hh=pad(Math.floor(cur/60)),mm=pad(cur%60),ok=mm[0]===mm[1];[...hh,...mm].forEach((c,j)=>{let x=102+j*112;s+=r(x,121,91,66,j<2?"#dcebf3":ok?"#bde8d7":"#f7debc","#aacbd5",11)+t(x+45,162,c,36);});s+=t(320,215,ok?"Hai chữ số phút giống nhau":"Hai chữ số phút khác nhau",15,ok?"#177e6b":"#a56c40");}else s+=t(320,160,"Chờ xét phút đầu",18);return s+r(20,251,600,49,"#dff2e7","#aad4bf",11)+t(35,280,"SỐ MỐC ĐẸP ĐÃ ĐẾM",14,"#48796d","start")+t(604,284,dem??"—",27,"#167d6b","end")}
const TG048={
 metric:{key:"dem",label:"Số mốc phút đẹp"},hook:"Duyệt tất cả các phút trong đoạn cùng ngày, kể cả hai đầu mút; chỉ kiểm hai chữ số của phần phút.",
 concept:[{title:"Đổi ra phút",text:"H:M tương ứng H×60+M phút tính từ 00:00."},{title:"Phút đẹp",text:"00,11,22,33,44,55 là các phút có hai chữ số giống nhau. Tương đương phút chia hết cho 11."},{title:"Đoạn đóng",text:"Xét cả t1 và t2. Hai mốc có thể bằng nhau; nếu mốc đó đẹp thì đếm 1."}],
 strategy:[{title:"Hai mốc",formula:"t1=H1*60+M1; t2=H2*60+M2",text:"Cùng ngày, t1≤t2."},{title:"Duyệt từng phút",formula:"for t in range(t1,t2+1)",text:"Tối đa 1440 phút."},{title:"Kiểm phần phút",formula:"if t%60%11==0: dem+=1",text:"In số mốc đẹp tích lũy."}],
 python:`H1, M1 = map(int,input().split())
H2, M2 = map(int,input().split())
t1 = H1 * 60 + M1
t2 = H2 * 60 + M2
dem = 0
for t in range(t1,t2+1):
    phut = t % 60
    if phut % 11 == 0:
        dem = dem + 1
print(dem)`,
 parse(raw){let [a,b]=exact(raw,2);if(a.length!==2||b.length!==2||a[0]>23||b[0]>23||a[1]>59||b[1]>59||a[0]*60+a[1]>b[0]*60+b[1])throw Error("Hai mốc cùng ngày hợp lệ, mốc đầu không sau mốc cuối.");return [a[0]*60+a[1],b[0]*60+b[1]]},
 trace([t1,t2]){let cur=null,dem=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{t1,t2,...(cur===null?{}:{t:cur,phut:cur%60}),...(dem===null?{}:{dem})},minuteSvg(t1,t2,cur,dem,title)));add(4,"Đổi hai mốc","Từ "+time(t1)+" tới "+time(t2)+".");dem=0;add(5,"Khởi tạo","Chưa đếm phút nào.");let prev=t1-1;for(cur=t1;cur<=t2;cur++){let ok=cur%60%11===0;if(ok)dem++;if(cur<t1+4||cur>t2-3||ok&&dem===1){let skip=cur-prev-1;add(ok?9:8,skip?"Gộp "+(skip+1)+" phút":"Xét "+time(cur),(skip?"Đã xét đủ "+(skip+1)+" mốc liên tiếp. ":"")+time(cur)+(ok?" là phút đẹp.":" không đẹp.")+" Đã đếm "+dem+".");prev=cur;}}cur=t2;add(10,"In số mốc","Tổng "+dem+" mốc.");return{output:String(dem),frames}},
 quiz:[quiz("08:11 có phải phút đẹp?","Có","11 có hai chữ số giống nhau."),quiz("09:00 có tính không?","Có","00 là phút đẹp."),quiz("Số mốc đẹp từ 08:10 tới 09:25?",8,"5 mốc giờ 8 và 3 mốc giờ 9.")],
 mistake:{wrong:"Không tính mốc cuối.",why:"Đề tính cả hai đầu mút; 14:55 phải được đếm.",input:"14 20\n14 55",wrongOutput:"3"},
 challenge:test("0 0\n23 59","144","24 giờ × 6 phút đẹp."),
 tests:[test("8 10\n9 25","8","Ví dụ 1."),test("14 20\n14 55","4","Ví dụ 2."),test("0 0\n0 0","1","Một mốc 00."),test("0 1\n0 1","0","Một mốc không đẹp."),test("0 0\n0 59","6","Một giờ đầy đủ."),test("1 55\n2 0","2","Hai đầu đều đẹp."),test("1 56\n1 59","0","Không có."),test("23 55\n23 59","1","Cuối ngày."),test("0 0\n23 59","144","Cả ngày."),test("12 11\n12 22","2","Hai đầu.")]
};
function rotateSvg(a,k,idx,total,shift,out,caption){let s=bg("Dãy số · xoay trái theo phần dư",caption)+r(20,79,600,158,"#fff","#a9ced9",15);let n=a.length,order=out??a,positions=n<=8?Array.from({length:n},(_,j)=>j):[0,1,2,-1,n-3,n-2,n-1];positions.forEach((j,h)=>{let x=35+h*81;if(j<0){s+=t(x+36,159,"…",25);return;}let val=order[j],old=out?(j+shift)%n:j;s+=`<g data-pos="${j}" data-val="${val}" data-old="${old}">`+t(x+36,107,j+1,12)+r(x,120,72,51,out?"#bce8d8":"#dcebf3","#aacbd5",9)+t(x+36,150,val,String(val).length>5?13:20)+t(x+36,192,"Gốc "+(old+1),11)+"</g>"});s+=t(320,222,(out?"Dãy sau xoay":"Dãy gốc")+" · hiện đầu và cuối, N="+n,13);return s+r(20,251,600,49,"#dff2e7","#acd3bf",11)+t(35,280,"TỔNG BƯỚC "+(total??"—"),14,"#48796d","start")+t(604,285,"Dư "+(shift??"—"),23,"#167d6b","end")}
const DL092={
 metric:{key:"shift",label:"Số bước xoay hiệu dụng"},hook:"Gộp mọi lượt xoay trái thành tổng bước, lấy dư theo N rồi ghép hai lát cắt.",
 concept:[{title:"Xoay vòng trái",text:"Phần tử đầu tràn qua cuối. Xoay N bước trả dãy về trạng thái ban đầu."},{title:"Gộp các lượt",text:"Các lượt xoay cùng chiều cộng được. Tổng có thể tới 10^10, không dùng toán tử 32-bit."},{title:"Lát cắt",text:"shift=sum(K)%N. Dãy mới là A[shift:] rồi A[:shift], đúng N số, giữ cả phần tử trùng."}],
 strategy:[{title:"Đọc N,Q,A,K",formula:"N,Q=map(int,input().split())",text:"Hai dòng danh sách riêng."},{title:"Gộp bước",formula:"tot=sum(K); shift=tot%N",text:"Không xoay từng lượt, chỉ cần tổng và dư."},{title:"Ghép và in",formula:"kq=A[shift:]+A[:shift]",text:"In tất cả N số, cách nhau một dấu cách."}],
 python:`N, Q = map(int,input().split())
A = list(map(int,input().split()))
K = list(map(int,input().split()))
tot = sum(K)
shift = tot % N
kq = A[shift:] + A[:shift]
print(" ".join(map(str,kq)))`,
 parse(raw){let [h,a,k]=exact(raw,3);if(h.length!==2||h[0]<2||h[0]>2000||h[1]<1||h[1]>10000||a.length!==h[0]||k.length!==h[1]||[...a,...k].some(x=>x<1||x>1000000))throw Error("N 2–2000, Q 1–10000; đúng N số và Q bước từ 1–1000000.");return {a,k}},
 trace({a,k}){let tot=null,shift=null,out=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N:a.length,Q:k.length,...(tot===null?{}:{tot}),...(shift===null?{}:{shift}),...(out===null?{}:{do_dai_kq:out.length})},rotateSvg(a,k,null,tot,shift,out,title)));add(3,"Đọc dãy","N="+a.length+", Q="+k.length+".");tot=k.reduce((s,v)=>s+v,0);add(4,"Gộp mọi lượt","Cộng đủ "+k.length+" lượt, tổng "+tot+" bước.");shift=tot%a.length;add(5,"Lấy phần dư","Xoay hiệu dụng "+shift+" bước trái.");out=a.slice(shift).concat(a.slice(0,shift));add(6,"Ghép hai lát cắt","Đưa "+shift+" phần tử đầu về cuối.");add(7,"In cả dãy","In đúng "+a.length+" số.");return{output:out.join(" "),frames}},
 quiz:[quiz("Hai lượt 2 và 4 cộng bao nhiêu bước?",6,"2+4=6."),quiz("Dãy 5 số, 6 bước còn dư?",1,"6%5=1."),quiz("Giá trị đầu sau xoay?",20,"Xoay trái 1, số 10 về cuối.")],
 mistake:{wrong:"Xoay phải thay vì xoay trái.",why:"Phần tử đầu phải chuyển về cuối.",input:"5 2\n10 20 30 40 50\n2 4",wrongOutput:"50 10 20 30 40"},
 challenge:test("3 2\n1 2 3\n1000000 1000000","3 1 2","Tổng 2.000.000 dư 2."),
 tests:[test("5 2\n10 20 30 40 50\n2 4","20 30 40 50 10","Ví dụ 1."),test("4 3\n7 8 9 6\n1 2 1","7 8 9 6","Ví dụ 2."),test("2 1\n1 2\n1","2 1","N min."),test("2 1\n1 2\n2","1 2","Đủ vòng."),test("3 1\n1 2 3\n4","2 3 1","N+1 bước."),test("3 2\n1 2 3\n1000000 1000000","3 1 2","Bước max."),test("4 1\n5 5 1 1\n1","5 1 1 5","Giữ phần tử trùng."),test("5 1\n1 2 3 4 5\n4","5 1 2 3 4","N−1 bước."),test("4 2\n1 2 3 4\n3 3","3 4 1 2","Tổng dư 2."),test("3 3\n9 8 7\n1 1 1","9 8 7","Xoay đủ vòng.")]
};
const lessons={XK019,TG048,DL092};if(typeof module==="object"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis)
