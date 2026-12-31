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
function increaseSvg(a,i,len,sum,bestLen,bestSum,caption){let s=bg("Chuỗi ngày đọc sách · tăng chặt",caption)+r(20,79,600,156,"#fff","#a9ced9",15);let n=a.length,start=i===null?0:Math.max(0,Math.min(i-3,n-8)),end=Math.min(n,start+8),max=Math.max(...a.slice(start,end));for(let j=start;j<end;j++){let x=35+(j-start)*71,h=Math.max(3,91*a[j]/max),on=i!==null&&j<=i&&j>=i-len+1;s+=`<g data-pos="${j}" data-val="${a[j]}" data-active="${on?1:0}">`+t(x+32,181-h,a[j],String(a[j]).length>5?12:15)+r(x,191-h,64,h,on?"#9fdec9":"#d3e5f1","#aacbd5",5)+t(x+32,208,j+1,12)+"</g>"}s+=t(320,228,"Hiện vị trí "+(start+1)+"–"+end+" / "+n+" · chiều cao theo giá trị",12);return s+r(20,251,293,49,"#dceef4","#aacdda",11)+t(35,273,"ĐOẠN HIỆN TẠI",12,"#487989","start")+t(298,285,sum===null?"—":sum+" · "+len,20,"#267e82","end")+r(327,251,293,49,"#dff2e7","#aad4bf",11)+t(342,273,"TỐT NHẤT (TỔNG · DÀI)",12,"#48796c","start")+t(604,285,bestSum===null?"—":bestSum+" · "+bestLen,20,"#167d6b","end")}
const DS121={
 metric:{key:"best_sum",label:"Tổng đoạn tốt nhất"},hook:"Giữ đoạn tăng chặt đang chạy, chỉ nối khi số mới lớn hơn số ngay trước; cập nhật kỷ lục theo tổng rồi độ dài.",
 concept:[{title:"Liên tiếp và tăng chặt",text:"Không bỏ phần tử giữa. a[i] phải lớn hơn a[i−1], bằng nhau thì đoạn mới."},{title:"Các số dương",text:"Mọi phần tử dương, nên trong một đoạn tăng tối đại, lấy thêm phần tử hợp lệ luôn tăng tổng."},{title:"Ưu tiên hòa",text:"Nếu tổng bằng nhau, chọn đoạn dài hơn. Nếu cả tổng và độ dài bằng thì đầu ra như nhau."}],
 strategy:[{title:"Khởi tạo",formula:"cur_sum=best_sum=a[0]; cur_len=best_len=1",text:"N≥1."},{title:"Nối hoặc mở mới",formula:"if a[i]>a[i-1]: cur_sum+=a[i]; cur_len+=1",text:"Ngược lại mở đoạn dài 1."},{title:"Cập nhật kỷ lục",formula:"if cur_sum>best_sum or (cur_sum==best_sum and cur_len>best_len)",text:"Ghi cả tổng và độ dài; in hai giá trị."}],
 python:`N = int(input())
a = list(map(int,input().split()))
cur_sum = a[0]
cur_len = 1
best_sum = a[0]
best_len = 1
for i in range(1,N):
    if a[i] > a[i-1]:
        cur_sum = cur_sum + a[i]
        cur_len = cur_len + 1
    else:
        cur_sum = a[i]
        cur_len = 1
    if cur_sum > best_sum or (cur_sum == best_sum and cur_len > best_len):
        best_sum = cur_sum
        best_len = cur_len
print(best_sum,best_len)`,
 parse(raw){let [h,a]=exact(raw,2);if(h.length!==1||h[0]<1||h[0]>50000||a.length!==h[0]||a.some(x=>x<1||x>100000))throw Error("N 1–50000; đúng N số dương 1–100000.");return a},
 trace(a){let i=null,len=null,sum=null,bl=null,bs=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N:a.length,i:i??"—",...(len===null?{}:{cur_len:len,cur_sum:sum,best_len:bl,best_sum:bs})},increaseSvg(a,i,len,sum,bl,bs,title)));add(2,"Đọc dãy","Có "+a.length+" ngày.");i=0;len=bl=1;sum=bs=a[0];add(6,"Ngày đầu","Đoạn một ngày, tổng "+sum+".");let prev=0;for(i=1;i<a.length;i++){let longer=a[i]>a[i-1];if(longer){len++;sum+=a[i];}else{len=1;sum=a[i];}let rec=sum>bs||sum===bs&&len>bl;if(rec){bs=sum;bl=len;}if(i<=4||i>=a.length-3){let skip=i-prev-1;add(rec?16:14,skip?"Gộp "+(skip+1)+" ngày":"Xét ngày "+(i+1),(skip?"Đã xét đủ ngày "+(prev+2)+" đến "+(i+1)+". ":"")+(longer?"Nối tiếp đoạn tăng.":"Bắt đầu đoạn mới.")+" Tổng hiện "+sum+", tốt nhất "+bs+" dài "+bl+".");prev=i;}}i=a.length-1;add(17,"In kết quả","Tổng "+bs+", dài "+bl+" ngày.");return{output:bs+" "+bl,frames}},
 quiz:[quiz("Đoạn 10,20,30 có tổng?",60,"10+20+30."),quiz("Sau 30 gặp 5 thì có nối được?","Không","5 không lớn hơn 30."),quiz("Đoạn tốt nhất trong mẫu dài?",3,"5,10,50 có tổng 65.")],
 mistake:{wrong:"Chỉ cập nhật tổng lớn hơn, không xét độ dài khi hòa.",why:"Đề ưu tiên đoạn dài hơn nếu tổng bằng.",input:"6\n12 12 3 4 5 1",wrongOutput:"12 1"},
 challenge:test("5\n9 2 3 4 1","9 3","9 đơn lẻ và 2+3+4 hòa, chọn dài 3."),
 tests:[test("6\n10 20 30 5 10 50","65 3","Ví dụ 1."),test("6\n12 12 3 4 5 1","12 3","Ví dụ 2."),test("1\n1","1 1","Một phần tử."),test("1\n100000","100000 1","Giá trị max."),test("4\n1 2 3 4","10 4","Tăng cả dãy."),test("4\n4 3 2 1","4 1","Giảm cả dãy."),test("4\n5 5 5 5","5 1","Bằng nhau."),test("5\n9 2 3 4 1","9 3","Hòa tổng."),test("4\n3 1 2 3","6 3","Đoạn cuối."),test("3\n1 2 1","3 2","Đoạn đầu.")]
};
function runnersSvg(L,T,V1,V2,a,b,n1,n2,caption){let s=bg("Đường chạy tròn · chuyển động tương đối",caption);[[1,a,n1],[2,b,n2]].forEach(([j,v,n],k)=>{let x=30+k*310,cx=x+133,cy=166,R=71;s+=r(x,79,280,165,"#fff","#a9ced9",15)+t(cx,103,j===1?"NGƯỢC CHIỀU":"CÙNG CHIỀU",13)+`<ellipse cx="${cx}" cy="${cy}" rx="${R}" ry="48" fill="none" stroke="#adcbd7" stroke-width="12"/>`;let d1=(V1*T%L)/L,d2=((j===1?-V2:V2)*T%L+L)%L/L;[[d1,"#299e8c"],[d2,"#e5ac54"]].forEach(([f,col],idx)=>{let angle=f*Math.PI*2-Math.PI/2;s+=`<circle cx="${cx+R*Math.cos(angle)}" cy="${cy+48*Math.sin(angle)}" r="${idx===0?10:8}" fill="${col}" stroke="#fff" stroke-width="1.5"/>`});s+=t(cx,171,n??"—",25)+t(cx,191,"lần gặp",12)+t(cx,232,v===null?"Chưa tính":v+" m tương đối",13);});return s+r(20,255,600,45,"#e0f2e7","#aad4bf",11)+t(35,283,"L="+L+" m · T="+T+" s",14,"#48796c","start")+t(604,283,"Mốc 0 không tính",14,"#187d6b","end")}
const CK108={
 metric:{key:"nguoc",label:"Lần gặp khi ngược chiều"},hook:"Dùng vận tốc tương đối: ngược chiều cộng vận tốc, cùng chiều lấy hiệu tuyệt đối. Mỗi vòng tương đối cho một lần gặp.",
 concept:[{title:"Ngược chiều",text:"Mỗi giây khoảng cách tương đối tăng V1+V2. Mỗi bội dương của chiều dài L là một lần gặp."},{title:"Cùng chiều",text:"Bạn nhanh đuổi bạn chậm với vận tốc |V1−V2|; mỗi vòng đuổi kịp thêm một lần gặp."},{title:"Thời điểm gặp",text:"Chạy liên tục, có thể gặp ở thời điểm không nguyên giây. Không tính lúc xuất phát 0, có tính đúng T nếu gặp."}],
 strategy:[{title:"Ngược chiều",formula:"d1=(V1+V2)*T; nguoc=d1//L",text:"Tổng quãng đường tương đối."},{title:"Cùng chiều",formula:"d2=abs(V1-V2)*T; cung=d2//L",text:"Hiệu tuyệt đối quãng đường."},{title:"In số lần",formula:"print(nguoc,cung)",text:"In hai số nguyên theo đúng thứ tự."}],
 python:`L, T, V1, V2 = map(int,input().split())
d1 = (V1 + V2) * T
nguoc = d1 // L
d2 = abs(V1 - V2) * T
cung = d2 // L
print(nguoc,cung)`,
 parse(raw){let a=exact(raw,1)[0];if(a.length!==4||a[0]<10||a[0]>100000||a[1]<1||a[1]>100000||a[2]<1||a[2]>1000||a[3]<1||a[3]>1000||a[2]===a[3])throw Error("L 10–100000, T 1–100000, V1,V2 1–1000 và khác nhau.");return a},
 trace([L,T,V1,V2]){let d1=null,d2=null,n1=null,n2=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{L,T,V1,V2,...(d1===null?{}:{d1}),...(n1===null?{}:{nguoc:n1}),...(d2===null?{}:{d2}),...(n2===null?{}:{cung:n2})},runnersSvg(L,T,V1,V2,d1,d2,n1,n2,title)));add(1,"Đọc thông số","Hai bạn cùng xuất phát, không tính mốc đó.");d1=(V1+V2)*T;add(2,"Quãng đường ngược chiều","Tổng tương đối "+d1+" m.");n1=Math.floor(d1/L);add(3,"Đếm gặp ngược chiều","Có "+n1+" bội dương của L.");d2=Math.abs(V1-V2)*T;add(4,"Quãng đường cùng chiều","Hiệu tương đối "+d2+" m.");n2=Math.floor(d2/L);add(5,"Đếm gặp cùng chiều","Có "+n2+" vòng đuổi kịp.");add(6,"In hai số","In "+n1+" "+n2+".");return{output:n1+" "+n2,frames}},
 quiz:[quiz("Vận tốc tương đối ngược chiều mẫu?",8,"5+3=8 m/s."),quiz("Sau 60 giây ngược chiều gặp mấy lần?",4,"480//100=4."),quiz("Cùng chiều gặp mấy lần?",1,"120//100=1.")],
 mistake:{wrong:"Cộng thêm 1 vì hai bạn gặp lúc bắt đầu.",why:"Đề loại thời điểm 0.",input:"100 60 5 3",wrongOutput:"5 2"},
 challenge:test("10 100000 1000 999","19990000 10000","Tổng vận tốc 1999, hiệu 1."),
 tests:[test("100 60 5 3","4 1","Ví dụ 1."),test("400 200 6 4","5 1","Ví dụ 2."),test("10 1 1 2","0 0","Chưa gặp."),test("10 2 4 1","1 0","Gặp đúng T ngược chiều."),test("10 10 1 2","3 1","V1 chậm hơn V2."),test("10 10 2 1","3 1","Đổi thứ tự."),test("10 1 6 5","1 0","Gặp ở thời điểm phân số."),test("100000 1 1000 999","0 0","Vòng lớn."),test("10 100000 1000 999","19990000 10000","Cận max tổng."),test("10 100000 1000 1","10010000 9990000","Cận max hiệu.")]
};
const lowerChar=c=>/\p{Letter}/u.test(c)&&/\p{Lowercase}/u.test(c);
function rleSvg(S,i,ch,cnt,len,caption){let s=bg("Mã RLE · đọc chữ và đủ số lần",caption)+r(20,79,600,161,"#fff","#aaceda",15);let start=i===null?0:Math.max(0,Math.min(i-3,S.length-8)),end=Math.min(S.length,start+8);for(let j=start;j<end;j++){let x=35+(j-start)*71,c=S[j],seen=i!==null&&j<i;s+=`<g data-pos="${j}" data-cp="${c.codePointAt(0)}" data-seen="${seen?1:0}">`+t(x+32,103,j+1,12)+r(x,114,64,54,seen?"#c8e9d9":"#dcebf3","#aacbd5",8)+t(x+32,147,c,25)+"</g>"}let shown=ch===null?"—":cnt<=12?ch.repeat(cnt):ch.repeat(6)+"…"+ch.repeat(6);s+=t(320,195,ch===null?"Chưa có đoạn":ch+" × "+cnt+" → "+shown,17)+t(320,222,"Hiện vị trí "+(start+1)+"–"+end+" / "+S.length,12);return s+r(20,252,600,48,"#dff2e7","#aad4bf",11)+t(35,281,"ĐỘ DÀI ĐÃ GIẢI NÉN",14,"#48796c","start")+t(604,285,len,25,"#177e6b","end")}
const XK113={
 preserveRaw:true,metric:{key:"da_giai",label:"Số ký tự đã giải nén"},hook:"Đọc từng chữ, gom tất cả chữ số đứng ngay sau thành số lần lặp, rồi ghép đoạn tương ứng.",
 concept:[{title:"Một đoạn mã",text:"Một chữ cái thường theo sau bởi số nguyên dương, ví dụ x12 là 12 chữ x."},{title:"Số nhiều chữ số",text:"Đọc tất cả chữ số liền nhau: cnt=cnt×10+c. 12 là mười hai, không phải 1 rồi 2."},{title:"Giới hạn giải nén",text:"Bản nén tối đa 500 ký tự, tổng giải nén ≤2000. Không mở rộng quá giới hạn; không xóa/chuẩn hóa chữ cái."}],
 strategy:[{title:"Đọc chữ",formula:"ch=S[i]; i+=1; cnt=0",text:"Bắt đầu một đoạn."},{title:"Gom số",formula:'while i<len(S) and "0"<=S[i]<="9": ...',text:"Cộng lần lượt các chữ số thành số dương."},{title:"Lặp và ghép",formula:"out.append(ch*cnt)",text:"Sau mọi đoạn, in ''.join(out)."}],
 python:`S = input()
i = 0
out = []
da_giai = 0
while i < len(S):
    ch = S[i]
    i = i + 1
    cnt = 0
    while i < len(S) and "0" <= S[i] <= "9":
        cnt = cnt * 10 + int(S[i])
        i = i + 1
    out.append(ch * cnt)
    da_giai = da_giai + cnt
print("".join(out))`,
 parse(raw){let S=Array.from(String(raw).replace(/\r?\n$/,""));if(S.length<2||S.length>500)throw Error("Bản nén dài 2–500 ký tự.");let i=0,total=0;while(i<S.length){if(!lowerChar(S[i++]))throw Error("Mỗi đoạn bắt đầu bằng chữ cái thường.");let j=i,cnt=0;while(i<S.length&&/^[0-9]$/.test(S[i])){cnt=cnt*10+Number(S[i++]);if(cnt>2000)throw Error("Độ dài sau giải nén không vượt 2000.");}if(i===j||cnt<1)throw Error("Mỗi chữ phải có số lần lặp nguyên dương.");total+=cnt;if(total>2000)throw Error("Độ dài sau giải nén không vượt 2000.");}return S},
 trace(S){let i=null,ch=null,cnt=null,len=0,parts=[],frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N:S.length,i:i??"—",ch:ch??"—",cnt:cnt??"—",da_giai:len},rleSvg(S,i,ch,cnt,len,title)));add(1,"Đọc mã","Có "+S.length+" ký tự nén.");i=0;add(4,"Khởi tạo","Chưa giải nén.");let block=0,prev=0;while(i<S.length){ch=S[i++];cnt=0;while(i<S.length&&/^[0-9]$/.test(S[i]))cnt=cnt*10+Number(S[i++]);parts.push(ch.repeat(cnt));len+=cnt;block++;if(block<=5||i===S.length){let skip=block-prev-1;add(13,skip?"Gộp "+(skip+1)+" đoạn":"Giải đoạn "+block,(skip?"Đã giải đủ đoạn "+(prev+1)+" đến "+block+". ":"")+"Đoạn cuối "+ch+" lặp "+cnt+" lần; tổng "+len+" ký tự.");prev=block;}}add(14,"In xâu gốc","Độ dài "+len+".");return{output:parts.join(""),frames}},
 quiz:[quiz("Đoạn a3 tạo bao nhiêu chữ a?",3,"Số lần lặp là 3."),quiz("Đoạn b2 tạo bao nhiêu chữ b?",2,"Số lần lặp 2."),quiz("Tổng độ dài mẫu a3b2c1?",6,"3+2+1.")],
 mistake:{wrong:"Chỉ đọc một chữ số sau mỗi chữ.",why:"Số lần lặp có thể nhiều chữ số.",input:"x12y3",wrongOutput:"xyyy"},
 challenge:test("a2000","a".repeat(2000),"Giới hạn giải nén đúng 2000."),
 tests:[test("a3b2c1","aaabbc","Ví dụ 1."),test("x12y3","xxxxxxxxxxxxyyy","Ví dụ 2."),test("a1","a","Một đoạn."),test("a01","a","Số lần dương có 0 đầu."),test("b10","bbbbbbbbbb","Hai chữ số."),test("a2a3","aaaaa","Hai đoạn cùng chữ, giải liên tiếp."),test("đ2á1","đđá","Unicode chữ cái thường."),test("a2000","a".repeat(2000),"Độ dài max."),test("a1999b1","a".repeat(1999)+"b","Tổng đúng 2000."),test("a1".repeat(250),"a".repeat(250),"Bản nén dài 500.")]
};
const pad=n=>String(n).padStart(2,"0");
function timeSvg(H,M,K,now,prev,hour,min,caption){let s=bg("Đồng hồ · lùi K phút",caption);[[pad(H)+":"+pad(M),"HIỆN TẠI"],[hour===null?"—":pad(hour)+":"+(min===null?"—":pad(min)),"TRƯỚC ĐÂY"]].forEach(([v,l],j)=>{let x=31+j*337;s+=r(x,88,241,154,"#fff","#aaceda",16)+t(x+120,119,l,15)+r(x+15,136,211,73,j?"#c5ead9":"#dcebf3","#aacbd5",10)+t(x+120,184,v,40,"#287d77");});s+=path("M355 168 H285 m9 -9 -9 9 9 9","#409b90",4)+t(320,260,"Lùi "+K+" phút · mỗi ngày 1440 phút",14)+t(320,283,"Hiện tại "+(now??"—")+" phút · trước "+(prev??"—")+" phút",13);return s}
const TG056={
 metric:{key:"truoc",label:"Phút trong ngày sau khi lùi"},hook:"Đổi giờ hiện tại ra phút, trừ K rồi lấy modulo 1440 để quay về mốc 24 giờ.",
 concept:[{title:"Phút trong ngày",text:"H:M đổi thành H×60+M, từ 0 tới 1439."},{title:"Lùi qua nửa đêm",text:"Trừ K có thể âm; modulo 1440 trong Python trả phần dư từ 0 tới 1439."},{title:"Định dạng HH:MM",text:"Giờ là truoc//60, phút là truoc%60; cả hai in đủ hai chữ số."}],
 strategy:[{title:"Đổi đơn vị",formula:"hien_tai=H*60+M",text:"Tính tổng phút từ đầu ngày."},{title:"Lùi",formula:"truoc=(hien_tai-K)%1440",text:"Gộp cả nhiều ngày, không cần lặp K lần."},{title:"Tách và in",formula:'gio=truoc//60; phut=truoc%60; print(f"{gio:02d}:{phut:02d}")',text:"Mốc hiển thị 24 giờ."}],
 python:`H, M, K = map(int,input().split())
hien_tai = H * 60 + M
truoc = (hien_tai - K) % 1440
gio = truoc // 60
phut = truoc % 60
print(f"{gio:02d}:{phut:02d}")`,
 parse(raw){let a=exact(raw,1)[0];if(a.length!==3||a[0]>23||a[1]>59||a[2]<1||a[2]>100000)throw Error("H 0–23, M 0–59, K 1–100000.");return a},
 trace([H,M,K]){let now=null,prev=null,hour=null,min=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{H,M,K,...(now===null?{}:{hien_tai:now}),...(prev===null?{}:{truoc:prev}),...(hour===null?{}:{gio:hour}),...(min===null?{}:{phut:min})},timeSvg(H,M,K,now,prev,hour,min,title)));add(1,"Đọc thời điểm","Lùi "+K+" phút.");now=H*60+M;add(2,"Đổi ra phút","Hiện tại "+now+" phút.");prev=((now-K)%1440+1440)%1440;add(3,"Lùi và quay vòng","Sau modulo còn "+prev+" phút.");hour=Math.floor(prev/60);add(4,"Tính giờ","Giờ "+hour+".");min=prev%60;add(5,"Tính phút","Phút "+min+".");add(6,"In giờ chuẩn","Kết quả "+pad(hour)+":"+pad(min)+".");return{output:pad(hour)+":"+pad(min),frames}},
 quiz:[quiz("10:15 bằng bao nhiêu phút từ đầu ngày?",615,"10×60+15."),quiz("Lùi 40 phút còn bao nhiêu phút?",575,"615−40."),quiz("Giờ sau lùi là?",9,"575//60=9.")],
 mistake:{wrong:"Chỉ trừ K rồi chia, không modulo ngày.",why:"Có thể tạo giờ âm khi qua nửa đêm.",input:"0 20 50",wrongOutput:"-1:30"},
 challenge:test("0 0 100000","13:20","100000 phút dư 640 khi chia 1440; lùi 640 từ 00:00."),
 tests:[test("10 15 40","09:35","Ví dụ 1."),test("0 20 50","23:30","Ví dụ 2."),test("0 0 1","23:59","Qua nửa đêm."),test("0 0 1440","00:00","Đúng một ngày."),test("12 34 2880","12:34","Hai ngày."),test("23 59 59","23:00","Phút 00."),test("1 0 1","00:59","Giờ 00."),test("0 1 1","00:00","Đúng nửa đêm."),test("0 0 100000","13:20","K max."),test("23 59 1441","23:58","Một ngày và 1 phút.")]
};
const lessons={DS121,CK108,XK113,TG056};if(typeof module==="object"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis)
