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
function commuteSvg(A,B,ab,ba,same,caption){let s=bg("Dải hoa văn · ghép AB và BA",caption)+r(20,79,600,155,"#fff","#aaceda",15);let mismatch=same===false?[...ab].findIndex((c,i)=>c!==ba[i]):-1;let n=A.length+B.length,left=mismatch<0?0:Math.max(0,Math.min(mismatch-3,n-8)),end=Math.min(n,left+8);[[ab,A.length,"AB"],[ba,B.length,"BA"]].forEach(([row,boundary,label],j)=>{let y=105+j*61;s+=t(34,y+23,label,16,"#4d7888","start");if(row===null){s+=t(320,y+28,"Chưa ghép",15);return;}for(let i=left;i<end;i++){let x=57+(i-left)*69,fromA=j===0?i<boundary:i>=boundary,col=fromA?"#c7e9dc":"#dcebf3";s+=`<g data-row="${j}" data-pos="${i}" data-char="${row[i]}" data-a="${fromA?1:0}">`+r(x,y,59,43,col,i===mismatch?"#d47d54":"#aacbd4",7)+t(x+29,y+28,row[i],23)+"</g>"}});s+=t(320,228,"Xanh lá: mẫu A · xanh lam: mẫu B · vị trí "+(left+1)+"–"+end+" / "+n,11);return s+r(20,247,600,53,"#dff2e7","#acd3bf",12)+t(35,279,"SO SÁNH HAI XÂU GHÉP",14,"#46796c","start")+t(604,283,same===null?"—":same?"KHỚP":"KHÁC",23,same===false?"#a36c40":"#187e6b","end")}
const CK078={
 metric:{key:"do_dai",label:"Độ dài xâu ghép"},hook:"Không lặp mãi: chỉ so hai xâu ghép A+B và B+A.",
 concept:[{title:"Lặp vô hạn",text:"Hai mẫu khác độ dài vẫn có thể tạo cùng một dải vô hạn. Ví dụ ab và abab."},{title:"Vì sao ghép đúng",text:"Nếu dải vô hạn giống nhau, tiền tố dài |A|+|B| vừa là A rồi B (vì dải lặp A), vừa là B rồi A. Nên AB=BA."},{title:"Vì sao đủ",text:"Giả sử A ngắn hơn B. AB=BA buộc B bắt đầu bằng A, tức B=A+C. Bỏ tiền tố A ở hai vế được AC=CA. Lặp cách rút ngắn tới hai mẫu bằng nhau hoặc phần thừa rỗng: hai mẫu ban đầu đều là lặp một mẫu chung. Vì vậy dải vô hạn khớp."}],
 strategy:[{title:"Đọc hai mẫu",formula:"A=input(); B=input()",text:"Hai xâu khác rỗng và chỉ chữ thường a–z."},{title:"Ghép hai thứ tự",formula:"ghep1=A+B; ghep2=B+A",text:"Cả hai có độ dài |A|+|B|, tối đa 20000."},{title:"So trực tiếp",formula:"if ghep1==ghep2: print('YES')",text:"Nếu khác in NO; không dựng chu kỳ vô hạn."}],
 python:`A = input()
B = input()
ghep1 = A + B
ghep2 = B + A
do_dai = len(ghep1)
if ghep1 == ghep2:
    print("YES")
else:
    print("NO")`,
 parse(raw){let rows=String(raw).replace(/\r?\n$/,"").split(/\r?\n/);if(rows.length!==2||rows.some(x=>x.length<1||x.length>10000||/[^a-z]/.test(x)))throw Error("Hai dòng, mỗi xâu 1–10000 chữ thường a–z.");return rows},
 trace([A,B]){let ab=null,ba=null,n=null,same=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{do_dai_A:A.length,do_dai_B:B.length,...(ab===null?{}:{da_ghep_AB:ab.length}),...(ba===null?{}:{da_ghep_BA:ba.length}),...(n===null?{}:{do_dai:n}),...(same===null?{}:{ket_qua:same?"YES":"NO"})},commuteSvg(A,B,ab,ba,same,title)));add(2,"Đọc hai mẫu","A dài "+A.length+", B dài "+B.length+".");ab=A+B;add(3,"Ghép A rồi B","Xâu ghép đầu dài "+ab.length+".");ba=B+A;add(4,"Ghép B rồi A","Xâu ghép sau dài "+ba.length+".");n=ab.length;add(5,"Độ dài hữu hạn","Chỉ cần "+n+" ký tự mỗi xâu.");same=ab===ba;add(same?7:9,"In kết luận",same?"Hai thứ tự khớp hoàn toàn.":"Hai xâu ghép khác nhau; không thể cùng dải vô hạn.");return{output:same?"YES":"NO",frames}},
 quiz:[quiz("A=abab dài bao nhiêu?",4,"Bốn chữ."),quiz("B=ababab dài bao nhiêu?",6,"Sáu chữ."),quiz("A+B dài bao nhiêu?",10,"4+6=10.")],
 mistake:{wrong:"Chỉ so A==B.",why:"Hai mẫu khác độ dài có thể lặp cùng một mẫu gốc.",input:"ab\nabab",wrongOutput:"NO"},
 challenge:test("abcabc\nabc","YES","Cùng mẫu cơ sở abc."),
 tests:[test("abab\nababab","YES","Ví dụ 1."),test("aba\nab","NO","Ví dụ 2."),test("a\na","YES","Một chữ."),test("a\nb","NO","Khác chữ."),test("a\naaaa","YES","Khác độ dài."),test("abcabc\nabc","YES","Mẫu gốc."),test("ab\nba","NO","Khác pha."),test("aba\naba","YES","Hai xâu bằng nhau."),test("abc\nabca","NO","Lệch sau một mẫu."),test("a".repeat(10000)+"\n"+"a".repeat(9999),"YES","Cận dài.")]
};
const glyph=c=>c===" "?"␠":c;
function caesarSvg(S,K,buoc,i,out,caption){let s=bg("Bảng chữ cái · dịch vòng tiến",caption)+r(20,79,600,157,"#fff","#aaceda",15);let start=i===null?0:Math.max(0,Math.min(i-3,S.length-8)),end=Math.min(S.length,start+8);for(let j=start;j<end;j++){let x=35+(j-start)*71,done=i!==null&&j<=i,c=S[j],dst=done?out[j]:null;s+=`<g data-pos="${j}" data-src="${c.codePointAt(0)}" data-dst="${dst===null?"":dst.codePointAt(0)}">`+t(x+32,102,j+1,12)+r(x,111,64,36,"#dcebf3","#aacbd5",7)+t(x+32,135,glyph(c),22)+r(x,160,64,36,done?"#bee8d8":"#e4edf3","#aacbd5",7)+t(x+32,184,dst===null?"—":glyph(dst),22)+"</g>"}s+=t(320,221,"K="+K+" · bước dư "+(buoc??"—")+" · vị trí "+(start+1)+"–"+end,13);return s+r(20,249,600,51,"#dff2e7","#aad4bf",11)+t(35,280,"ĐÃ XỬ LÝ "+out.length+" / "+S.length,14,"#48796c","start")+t(604,284,i===null?"—":glyph(S[i])+" → "+glyph(out[i]),22,"#177d6b","end")}
const XK003={
 preserveRaw:true,metric:{key:"da_ma",label:"Số ký tự đã mã hóa"},hook:"Rút gọn K theo 26, dịch từng chữ A–Z và giữ đúng mọi dấu cách.",
 concept:[{title:"Vòng 26 chữ",text:"Sau Z quay về A. Dịch 26 bước không đổi chữ, 27 tương đương 1."},{title:"Chỉ số từ 0",text:"A là 0, B là 1,…, Z là 25. Cộng bước rồi lấy dư 26."},{title:"Dấu cách",text:"Không mã hóa dấu cách. Giữ đúng vị trí, kể cả nhiều dấu cách liên tiếp."}],
 strategy:[{title:"Rút gọn khóa",formula:"buoc=K%26",text:"K có thể tới một triệu."},{title:"Dịch chữ",formula:'chr((ord(c)-ord("A")+buoc)%26+ord("A"))',text:"Chỉ áp dụng cho A–Z. Với dấu cách, giữ c."},{title:"Ghép",formula:'print("".join(ds))',text:"Kết quả cùng độ dài, đúng thứ tự."}],
 python:`K = int(input())
S = input()
buoc = K % 26
ds = []
for c in S:
    if "A" <= c <= "Z":
        ds.append(chr((ord(c)-ord("A")+buoc)%26+ord("A")))
    else:
        ds.append(c)
print("".join(ds))`,
 parse(raw){let r=String(raw).replace(/\r?\n$/,"").split(/\r?\n/);if(r.length!==2)throw Error("Cần đúng 2 dòng.");let k=ints(r[0]),S=r[1];if(k.length!==1||k[0]<1||k[0]>1000000||S.length<1||S.length>1000||/[^A-Z ]/.test(S))throw Error("K 1–1000000; S 1–1000 ký tự A–Z hoặc dấu cách.");return {K:k[0],S}},
 trace({K,S}){let buoc=null,i=null,out=[],frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{K,N:S.length,i:i??"—",...(buoc===null?{}:{buoc}),da_ma:out.length,...(i===null?{}:{ky_tu:S[i],ky_tu_moi:out[i]})},caesarSvg(S,K,buoc,i,out,title)));add(2,"Đọc khóa và xâu","K="+K+".");buoc=K%26;add(3,"Rút gọn khóa","Dịch thực tế "+buoc+" bước.");add(4,"Khởi tạo","Chưa xử lý ký tự.");let prev=-1;for(i=0;i<S.length;i++){let c=S[i],v=c===" "?" ":String.fromCharCode((c.charCodeAt(0)-65+buoc)%26+65);out.push(v);if(i<5||i>=S.length-3){let skip=i-prev-1;add(c===" "?9:7,skip?"Gộp "+(skip+1)+" ký tự":"Xét vị trí "+(i+1),(skip?"Đã xử lý đủ vị trí "+(prev+2)+" đến "+(i+1)+". ":"")+(c===" "?"Giữ dấu cách.":"Dịch "+c+" thành "+v+"."));prev=i;}}i=S.length-1;add(10,"In mật mã","Đã mã hóa đủ "+S.length+" ký tự.");return{output:out.join(""),frames}},
 quiz:[quiz("Khóa 3 thì bước dư bằng bao nhiêu?",3,"3%26=3."),quiz("Bảng chữ cái có bao nhiêu chữ?",26,"A tới Z."),quiz("Dấu cách có bị dịch không?","Không","Giữ nguyên.")],
 mistake:{wrong:"Không lấy dư 26 khi dịch vượt Z.",why:"Sau Z phải quay lại A.",input:"1\nZ",wrongOutput:"["},
 challenge:test("1000000\n A  Z "," O  N ","Khóa dư 14, giữ mọi dấu cách."),
 tests:[test("3\nDA NANG","GD QDQJ","Ví dụ 1."),test("27\nXYZ","YZA","Ví dụ 2."),test("1\nZ","A","Quay vòng."),test("26\nABC","ABC","Trọn vòng."),test("52\nZ","Z","Hai vòng."),test("1\nA  B","B  C","Khoảng trắng kép."),test("1\n A "," B ","Dấu cách đầu/cuối."),test("1\n   ","   ","Toàn dấu cách hợp lệ."),test("1000000\n A  Z "," O  N ","Khóa max."),test("1\n"+"Z".repeat(1000),"A".repeat(1000),"Độ dài max.")]
};
const pad=n=>String(n).padStart(2,"0");
function twelveSvg(H,M,AP,gio,caption){let s=bg("Đồng hồ · 12 giờ sang 24 giờ",caption);[[pad(H)+":"+pad(M),AP,"ĐỒNG HỒ 12 GIỜ"],[gio===null?"—":pad(gio)+":"+pad(M),"","ĐỒNG HỒ 24 GIỜ"]].forEach(([v,l,name],j)=>{let x=31+j*337;s+=r(x,88,241,160,"#fff","#aaceda",16)+t(x+120,119,name,13)+r(x+16,135,209,70,j?"#d1eade":"#dcebf3","#aacbd5",10)+t(x+120,180,v,40,"#287b77")+t(x+120,229,l,18);});s+=path("M285 166 H355 m-9 -9 9 9 -9 9","#429b90",4)+t(320,278,AP==="AM"?"AM: 12 giờ là nửa đêm":"PM: 12 giờ là buổi trưa",14);return s}
const TG083={
 metric:{key:"gio",label:"Giờ 24 giờ"},hook:"Giữ nguyên phút; xử lý riêng 12 AM là 00, 12 PM là 12.",
 concept:[{title:"AM",text:"Từ 12:xx AM là 00:xx; 1..11 AM giữ giờ."},{title:"PM",text:"12:xx PM giữ 12; 1..11 PM cộng thêm 12."},{title:"Định dạng",text:"Giờ 0..23 và phút 0..59, luôn hai chữ số mỗi phần. Dấu : ở giữa."}],
 strategy:[{title:"Đọc ba giá trị",formula:"h,m,AP=input().split(); H=int(h); M=int(m)",text:"AP đúng AM hoặc PM."},{title:"Tính giờ",formula:"gio=H; if AP=='AM' and H==12: gio=0",text:"Nếu PM và H!=12 thì gio=H+12; còn lại giữ nguyên."},{title:"In đúng định dạng",formula:'print(f"{gio:02d}:{M:02d}")',text:"Đúng 5 ký tự."}],
 python:`h, m, AP = input().split()
H = int(h)
M = int(m)
gio = H
if AP == "AM" and H == 12:
    gio = 0
elif AP == "PM" and H != 12:
    gio = H + 12
print(f"{gio:02d}:{M:02d}")`,
 parse(raw){let rows=String(raw).trim().split(/\r?\n/);if(rows.length!==1)throw Error("Một dòng H M AP.");let r=rows[0].trim().split(/\s+/);if(r.length!==3||!/^[0-9]+$/.test(r[0])||!/^[0-9]+$/.test(r[1])||!["AM","PM"].includes(r[2]))throw Error("Giờ phút là số nguyên, AP AM hoặc PM.");let H=Number(r[0]),M=Number(r[1]);if(H<1||H>12||M<0||M>59)throw Error("H 1–12; M 0–59.");return [H,M,r[2]]},
 trace([H,M,AP]){let gio=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{H,M,AP,...(gio===null?{}:{gio})},twelveSvg(H,M,AP,gio,title)));add(3,"Đọc thời điểm",pad(H)+":"+pad(M)+" "+AP+".");gio=H;add(4,"Giữ giờ tạm","Giờ ban đầu "+H+".");if(AP==="AM"&&H===12){gio=0;add(6,"Nửa đêm","12 AM thành 00 giờ.");}else if(AP==="PM"&&H!==12){gio=H+12;add(8,"Buổi chiều","Cộng 12 giờ thành "+gio+".");}else add(7,"Giữ giờ","Không cần đổi giờ.");add(9,"In định dạng","Kết quả "+pad(gio)+":"+pad(M)+".");return{output:pad(gio)+":"+pad(M),frames}},
 quiz:[quiz("PM và H=7 cần cộng bao nhiêu giờ?",12,"PM từ 1..11 cộng 12."),quiz("Giờ 24 giờ của 7 PM?",19,"7+12=19."),quiz("Phút 5 in có bao nhiêu chữ số?",2,"In 05.")],
 mistake:{wrong:"Mọi PM đều cộng 12.",why:"12 PM là buổi trưa, giữ 12.",input:"12 0 PM",wrongOutput:"24:00"},
 challenge:test("12 59 AM","00:59","Nửa đêm, phút giữ nguyên."),
 tests:[test("7 5 PM","19:05","Ví dụ 1."),test("12 15 AM","00:15","Ví dụ 2."),test("12 0 PM","12:00","Trưa."),test("12 0 AM","00:00","Nửa đêm."),test("1 0 AM","01:00","Giờ một chữ số."),test("1 0 PM","13:00","Buổi chiều."),test("11 59 PM","23:59","Cuối ngày."),test("11 59 AM","11:59","Trước trưa."),test("12 59 AM","00:59","Giờ 00."),test("12 59 PM","12:59","Sau trưa.")]
};
function rleSvg(a,i,cur,cnt,out,closedCount,caption){let s=bg("Nén dãy · chốt từng đoạn liên tiếp",caption)+r(20,79,600,120,"#fff","#aaceda",15);let start=i===null?0:Math.max(0,Math.min(i-3,a.length-8)),end=Math.min(a.length,start+8);for(let j=start;j<end;j++){let x=35+(j-start)*71,closed=j<closedCount,active=i!==null&&j>=closedCount&&j<=i;s+=`<g data-pos="${j}" data-v="${a[j]}" data-closed="${closed?1:0}" data-active="${active?1:0}">`+t(x+32,101,j+1,12)+r(x,112,64,53,closed?"#bce8d8":active?"#f8e0b1":"#dcebf3","#aacbd5",8)+t(x+32,143,a[j],String(a[j]).length>5?12:21)+"</g>"}s+=t(320,188,"Hiện vị trí "+(start+1)+"–"+end+" / "+a.length,12);s+=r(20,212,600,88,"#e0f2e7","#aad4bf",12)+t(35,234,"Đã chốt "+out.length+" đoạn · Đoạn "+(closedCount===a.length?"cuối":"mở")+": "+(cur??"—")+" × "+(cnt??"—"),13,"#48796c","start");let st=Math.max(0,out.length-7);out.slice(st).forEach(([v,n],j)=>{let x=35+j*81;s+=`<g data-run="${st+j}" data-value="${v}" data-count="${n}">`+r(x,246,72,42,"#fff","#aacfc0",6)+t(x+36,261,v,String(v).length>5?12:17)+t(x+36,280,"× "+n,12)+"</g>"});return s}
const DL056={
 metric:{key:"so_doan",label:"Số đoạn đã chốt"},hook:"Gom số giống nhau đứng sát nhau; nếu một số xuất hiện lại sau đoạn khác thì phải mở đoạn mới.",
 concept:[{title:"Đoạn liên tiếp",text:"Các số giống nhau chỉ được gom nếu đứng liền nhau. 4,4,2,4 có ba đoạn."},{title:"Đoạn đang mở",text:"cur là giá trị đoạn, cnt là số lần lặp liên tiếp. Gặp khác thì chốt đoạn cũ."},{title:"Đoạn cuối",text:"Khi hết dãy vẫn cần lưu đoạn đang mở. Đề bảo đảm có ít nhất hai đoạn; không in số lượng đoạn ở đầu."}],
 strategy:[{title:"Mở đoạn đầu",formula:"cur=a[0]; cnt=1; out=[]",text:"Bắt đầu ở phần tử đầu."},{title:"Duyệt phần sau",formula:"if a[i]==cur: cnt+=1",text:"Nếu khác, lưu (cur,cnt), mở đoạn mới."},{title:"In từng đoạn",formula:"out.append((cur,cnt)); for v,n in out: print(v,n)",text:"Chốt cuối rồi mỗi đoạn một dòng, không có dòng đếm."}],
 python:`N = int(input())
a = list(map(int,input().split()))
cur = a[0]
cnt = 1
out = []
for i in range(1,N):
    if a[i] == cur:
        cnt = cnt + 1
    else:
        out.append((cur,cnt))
        cur = a[i]
        cnt = 1
out.append((cur,cnt))
for v, n in out:
    print(v, n)`,
 parse(raw){let [h,a]=exact(raw,2);if(h.length!==1||h[0]<2||h[0]>10000||a.length!==h[0]||a.some(v=>v<1||v>1000000)||a.every(v=>v===a[0]))throw Error("N 2–10000; đúng N số 1–1000000 và ít nhất hai đoạn.");return a},
 trace(a){let i=null,cur=null,cnt=null,out=[],closed=0,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N:a.length,i:i??"—",cur:cur??"—",cnt:cnt??"—",so_doan:out.length,da_chot:closed},rleSvg(a,i,cur,cnt,out,closed,title)));add(2,"Đọc dãy","Có "+a.length+" phần tử.");i=0;cur=a[0];cnt=1;add(5,"Mở đoạn đầu","Giá trị "+cur+", dài 1.");let prev=0;for(i=1;i<a.length;i++){let same=a[i]===cur;if(same)cnt++;else{out.push([cur,cnt]);closed+=cnt;cur=a[i];cnt=1;}if(i<=4||i>=a.length-3){let skip=i-prev-1;add(same?8:12,skip?"Gộp "+(skip+1)+" phần tử":"Đọc vị trí "+(i+1),(skip?"Đã xử lý đủ vị trí "+(prev+2)+" đến "+(i+1)+". ":"")+(same?"Nối tiếp đoạn đang mở.":"Chốt đoạn cũ và mở đoạn mới.")+" Đã chốt "+out.length+" đoạn.");prev=i;}}i=a.length-1;out.push([cur,cnt]);closed+=cnt;add(13,"Chốt đoạn cuối","Đã chốt đủ "+out.length+" đoạn.");add(15,"In từng dòng","Mỗi đoạn một dòng, không in số đoạn ở đầu.");return{output:out.map(x=>x.join(" ")).join("\n"),frames}},
 quiz:[quiz("Đoạn đầu gồm số 4 lặp mấy lần?",3,"Ba phần tử đầu."),quiz("Đoạn số 2 dài bao nhiêu?",2,"Hai số 2 liên tiếp."),quiz("Có bao nhiêu đoạn trong mẫu?",4,"4,2,9,4 là bốn đoạn.")],
 mistake:{wrong:"Gộp cả hai đoạn số 4 dù cách nhau.",why:"Chỉ gom các số đứng liền nhau.",input:"8\n4 4 4 2 2 9 4 4",wrongOutput:"4 5\n2 2\n9 1"},
 challenge:test("5\n1 2 1 2 1","1 1\n2 1\n1 1\n2 1\n1 1","Mỗi phần tử một đoạn."),
 tests:[test("8\n4 4 4 2 2 9 4 4","4 3\n2 2\n9 1\n4 2","Ví dụ 1."),test("6\n7 7 5 5 5 1","7 2\n5 3\n1 1","Ví dụ 2."),test("2\n1 2","1 1\n2 1","N min."),test("3\n1 1 2","1 2\n2 1","Đoạn đầu dài."),test("3\n1 2 2","1 1\n2 2","Đoạn cuối dài."),test("3\n1 2 1","1 1\n2 1\n1 1","Không gộp rời."),test("4\n1000000 1000000 1 1","1000000 2\n1 2","Giá trị max."),test("4\n1 2 3 4","1 1\n2 1\n3 1\n4 1","Bốn đoạn."),test("5\n1 2 1 2 1","1 1\n2 1\n1 1\n2 1\n1 1","Xen kẽ."),test("6\n3 3 3 2 2 2","3 3\n2 3","Hai đoạn.")]
};
const lessons={CK078,XK003,TG083,DL056};if(typeof module==="object"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis)
