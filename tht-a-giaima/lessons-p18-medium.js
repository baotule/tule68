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
function tailSvg(N,c3,end3,sum3,c7,end7,sum7,total,title){
 let s=bg("Thẻ số · hai dãy đuôi 3 và 7",title)+r(21,79,598,151,"#fff","#a9c9d9",15);
 [[3,c3,end3,sum3],[7,c7,end7,sum7]].forEach((v,j)=>{const [first,count,last,sum]=v,y=91+j*65;
  s+=`<g data-tail="${first}" data-count="${count??""}" data-last="${last??""}" data-sum="${sum??""}">`+t(40,y+18,"ĐUÔI "+first,12,"#5d8190","start");
  if(count===null)s+=t(252,y+30,"Chưa tính",17,"#6c909d");
  else if(count===0)s+=t(252,y+30,"Không có số nào",17,"#6c909d");
  else{
   let marks=count<=5?Array.from({length:count},(_,i)=>first+10*i):[first,first+10,first+20,"…",first+10*(count-1)];
   const w=72,left=115;marks.forEach((n,i)=>{const x=left+i*w;s+=r(x+2,y+4,w-5,38,j===0?"#cce9dd":"#dbe9f5","#aecbd1",7)+t(x+w/2,y+28,n,String(n).length>5?13:17,"#366e82")});
  }
  s+=t(601,y+14,count===null?"—":count+" số",13,"#5d8190","end")+t(601,y+40,sum===null?"—":sum,Math.min(20,115/Math.max(1,String(sum).length)*1.5),"#258879","end")+"</g>";
 });
 s+=t(37,220,"Mỗi nhánh tăng đúng 10 · dấu … chỉ các số ở giữa",12,"#608493","start");
 s+=r(21,244,598,56,"#e2f4e9","#afd4bf",13)+t(39,263,"N = "+N,12,"#588778","start")+t(39,288,"TỔNG HAI NHÁNH",15,"#457f74","start")+t(601,290,total===null?"—":total,29,"#168778","end");
 return s;
}
const DS053={
 metric:{key:"tong",label:"Tổng các số đuôi 3/7"},
 hook:"Tách thành hai dãy tăng cách 10, đếm số hạng và dùng số đầu–số cuối để cộng nhanh.",
 concept:[{title:"Hai nhánh không trùng nhau",text:"Các số đuôi 3 là 3,13,23…; đuôi 7 là 7,17,27… Không số nào thuộc cả hai nhánh."},{title:"Đếm số hạng",text:"Nếu N≥dau, số hạng bằng (N−dau)//10+1; số cuối bằng dau+10×(số hạng−1). Nếu N<7, nhánh 7 rỗng."},{title:"Tổng cấp số cộng",text:"Ghép số đầu với số cuối có tổng bằng nhau cho từng cặp; tổng là số hạng × (đầu+cuối) //2."}],
 strategy:[{title:"Tính nhánh đuôi 3",formula:"c3=(N-3)//10+1; cuoi3=3+10*(c3-1)",text:"N≥3 nên nhánh này luôn có ít nhất một số."},{title:"Tính nhánh đuôi 7",formula:"if N>=7: c7=(N-7)//10+1; ...",text:"Nếu N nhỏ hơn 7 thì c7 và tổng nhánh 7 bằng 0."},{title:"Cộng hai tổng",formula:"tong3=c3*(3+cuoi3)//2; tong=tong3+tong7",text:"Tính từng cấp số cộng rồi cộng kết quả. Không liệt kê tới một triệu số."}],
 python:`N = int(input())
c3 = (N - 3) // 10 + 1
cuoi3 = 3 + 10 * (c3 - 1)
tong3 = c3 * (3 + cuoi3) // 2
c7 = 0
cuoi7 = 0
tong7 = 0
if N >= 7:
    c7 = (N - 7) // 10 + 1
    cuoi7 = 7 + 10 * (c7 - 1)
    tong7 = c7 * (7 + cuoi7) // 2
tong = tong3 + tong7
print(tong)`,
 parse(raw){const [a]=exact(raw,1);if(a.length!==1||a[0]<3||a[0]>1000000)throw Error("N từ 3 đến 1.000.000.");return a[0]},
 trace(N){let c3=null,end3=null,sum3=null,c7=null,end7=null,sum7=null,tong=null,frames=[];
  const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N,c3:c3??"—",cuoi3:end3??"—",tong3:sum3??"—",c7:c7??"—",cuoi7:end7??"—",tong7:sum7??"—",tong:tong??"—"},tailSvg(N,c3,end3,sum3,c7,end7,sum7,tong,title)));
  add(1,"Đọc N","Tìm các số đuôi 3 hoặc 7 không vượt "+N+".");
  c3=Math.floor((N-3)/10)+1;add(2,"Đếm nhánh 3","Có "+c3+" số đuôi 3.");
  end3=3+10*(c3-1);add(3,"Số cuối nhánh 3","Số cuối là "+end3+".");
  sum3=c3*(3+end3)/2;add(4,"Cộng nhánh 3",c3+" × (3+"+end3+") // 2 = "+sum3+".");
  c7=0;end7=0;sum7=0;add(7,"Khởi tạo nhánh 7","Tạm đặt nhánh 7 rỗng.");
  if(N>=7){c7=Math.floor((N-7)/10)+1;add(9,"Đếm nhánh 7","Có "+c7+" số đuôi 7.");end7=7+10*(c7-1);add(10,"Số cuối nhánh 7","Số cuối là "+end7+".");sum7=c7*(7+end7)/2;add(11,"Cộng nhánh 7",c7+" × (7+"+end7+") // 2 = "+sum7+".");}
  else add(8,"Nhánh 7 rỗng","N chưa tới 7 nên nhánh này không góp số nào.");
  tong=sum3+sum7;add(12,"Cộng hai nhánh",sum3+" + "+sum7+" = "+tong+".");
  add(13,"In tổng","In "+tong+".");
  return {output:String(tong),frames};
 },
 quiz:[quiz("N=15, các số đuôi 3 là 3 và 13, có bao nhiêu số?",2,"3,13 đều không vượt 15."),quiz("Các số đuôi 7 không vượt 15 có tổng bao nhiêu?",7,"Chỉ có 7."),quiz("Tổng hai nhánh?",23,"3+13+7=23.")],
 mistake:{wrong:"Luôn cộng số 7 vào tổng nhánh 7 dù N chưa tới 7.",why:"Khi N<7 không có số đuôi 7. Cần nhánh rỗng với tổng 0, không thêm số 7.",input:"3",wrongOutput:"10"},
 challenge:{input:"37",output:"160",why:"Đuôi 3: 3,13,23,33 tổng 72; đuôi 7: 7,17,27,37 tổng 88; cộng 160."},
 tests:[test("15","23","Ví dụ 1"),test("20","40","Ví dụ 2"),test("3","3","Nhỏ nhất"),test("6","3","Nhánh 7 rỗng"),test("7","10","Nhánh 7 bắt đầu"),test("13","23","Đuôi 3 mới"),test("17","40","Đuôi 7 mới"),test("37","160","Bốn số mỗi nhánh"),test("100","1000","Mười số mỗi nhánh"),test("1000000","100000000000","Giới hạn lớn nhất")]
};
function repeatSvg(S,d,eligible,p,bad,ans,title){
 const n=S.length,at=bad===null?0:bad,start=Math.max(0,Math.min(at-5,n-12)),end=Math.min(n,start+12),count=end-start,w=Math.min(44,490/count),left=605-count*w;
 let s=bg("Băng rôn · thử độ dài chu kỳ",title)+r(21,79,598,156,"#fff","#a9c9d9",15);
 s+=t(37,102,"VỊ TRÍ "+(start+1)+"–"+end+" / "+n,12,"#608393","start");
 for(let row=0;row<2;row++){const y=111+row*54;s+=t(37,y+27,row===0?"GỐC":"MẪU",12,"#638394","start");
  for(let j=start;j<end;j++){const x=left+(j-start)*w,expected=eligible&&d!==null?p[j%d]:"",ch=row===0?S[j]:expected,isBad=eligible&&bad===j;
   s+=`<g data-repeat-row="${row}" data-pos="${j}" data-char="${ch}">`+r(x+2,y,w-4,41,isBad?"#f2d4ce":row===1&&eligible?"#ccebdc":"#e5eef5",isBad?"#c59185":"#aecbd2",7)+t(x+w/2,y+27,ch||"—",21,isBad?"#b16e60":"#2d6b84")+"</g>";
  }
 }
 s+=t(37,224,d===null?"Chưa thử chu kỳ":!eligible?"N không chia hết d, bỏ qua":bad===null?"Mẫu lặp trùng toàn xâu":"Khác ở vị trí "+(bad+1),14,"#537f8e","start");
 s+=r(21,247,291,53,"#e4eff8","#b2cdda",12)+r(328,247,291,53,"#e2f4e9","#afd4bf",12)+t(166,266,"CHU KỲ THỬ d",12,"#5b8292")+t(166,291,d??"—",25,"#2c6d84")+t(473,266,"KẾT QUẢ",12,"#588779")+t(473,291,ans??"—",25,ans==="NO"?"#b47b43":"#168778");
 return s;
}
const CK035={
 metric:{key:"d",label:"Độ dài chu kỳ đang thử"},
 hook:"Chỉ thử độ dài d nhỏ hơn N và chia hết N. Mẫu đầu dài d phải lặp nguyên vẹn tới hết xâu.",
 concept:[{title:"Phải lặp ít nhất hai lần",text:"Đoạn lặp phải ngắn hơn xâu. Vì vậy chỉ cần d từ 1 đến N//2."},{title:"Độ dài phải chia hết",text:"Nếu d không chia hết N thì không thể ghép các bản sao nguyên vẹn. Bỏ qua độ dài đó."},{title:"Kiểm trùng từng ký tự",text:"Đoạn đầu S[:d] được lặp N//d lần; nếu đúng toàn xâu thì YES, nếu mọi d đều sai thì NO."}],
 strategy:[{title:"Đọc xâu và độ dài",formula:"N = len(S); ans = 'NO'",text:"Mặc định chưa tìm thấy chu kỳ."},{title:"Thử các ước d",formula:"for d in range(1,N//2+1): if N%d == 0:",text:"Chỉ kiểm mẫu có thể lát đủ xâu."},{title:"So mẫu lặp",formula:"if p*(N//d) == S: ans='YES'; break",text:"Khi gặp một chu kỳ đúng thì dừng; in YES hoặc NO."}],
 python:`S = input()
N = len(S)
ans = "NO"
for d in range(1, N // 2 + 1):
    if N % d == 0:
        p = S[:d]
        if p * (N // d) == S:
            ans = "YES"
            break
print(ans)`,
 parse(raw){const S=String(raw).replace(/\r?\n$/,"");if(S.length<1||S.length>10000||/[^A-Z]/.test(S))throw Error("Một dòng 1–10.000 chữ cái in hoa A–Z.");return S},
 trace(S){const N=S.length;let d=null,p=null,eligible=null,bad=null,ans="NO",frames=[],histo=[];
  const add=(line,title,detail,final=false)=>frames.push(frame(line,title,detail,{N,d:d??"—",chia_het:eligible===null?"—":eligible?"YES":"NO",p:p===null?"—":p.length<=30?p:p.slice(0,14)+"…"+p.slice(-14),vi_tri_sai:eligible?(bad===null?"—":bad+1):"—",ans},repeatSvg(S,d,eligible,eligible?p:"",bad,final?ans:null,title)));
  add(3,"Chuẩn bị thử chu kỳ","N="+N+", chỉ thử d tới "+Math.floor(N/2)+".");
  let lastP=null;
  for(let j=1;j<=Math.floor(N/2);j++){const ok=N%j===0;let mismatch=null;if(ok){lastP=S.slice(0,j);for(let q=0;q<N;q++)if(S[q]!==lastP[q%j]){mismatch=q;break;}}
   const hit=ok&&mismatch===null;histo.push({d:j,eligible:ok,p:lastP,bad:mismatch,hit});if(hit)break;
  }
  histo.forEach((h,j)=>{d=h.d;eligible=h.eligible;p=h.p;bad=h.bad;if(h.hit)ans="YES";const len=histo.length;
   if(j<6||j>=len-4||len<=11){add(h.hit?9:eligible?7:5,h.hit?"Tìm được chu kỳ "+d:"Thử d = "+d,eligible?(h.hit?"Mẫu lặp trùng cả xâu.":"Mẫu lặp khác tại vị trí "+(bad+1)+"."):"N không chia hết d nên không thể ghép nguyên mẫu.",h.hit);}
   else if(j===len-5)add(eligible?7:5,"Gộp "+(j-5)+" độ dài đã thử","Đã thực sự thử mọi d từ "+histo[6].d+" tới "+d+"; các ước đã được kiểm toàn xâu, chưa có chu kỳ đúng. Hình thể hiện d cuối nhóm.");
  });
  add(10,"In kết quả","In "+ans+".",true);
  return {output:ans,frames};
 },
 quiz:[quiz("ABCABCABC có độ dài bao nhiêu?",9,"Có 9 chữ cái."),quiz("Đoạn ABC dài bao nhiêu và lặp được mấy lần? (hai số cách nhau)","3 3","9//3=3, đoạn dài 3."),quiz("Xâu này là xâu lặp chu kỳ không?","YES","Ghép ba bản sao ABC trùng toàn xâu.")],
 mistake:{wrong:"Cho phép d=N, tức lặp đúng một lần toàn xâu.",why:"Đề cần ít nhất hai bản sao của mẫu ngắn hơn N. D=N không hợp lệ.",input:"ABABAC",wrongOutput:"YES"},
 challenge:{input:"ABCDABCD",output:"YES",why:"Mẫu ABCD dài 4, lặp hai lần được đúng xâu."},
 tests:[test("ABCABCABC","YES","Ví dụ 1"),test("ABABAC","NO","Ví dụ 2"),test("A","NO","Một ký tự"),test("AA","YES","Hai ký tự giống"),test("AB","NO","Hai ký tự khác"),test("AAAAA","YES","Độ dài lẻ, mẫu 1"),test("ABABA","NO","Không ghép đủ mẫu AB"),test("ABCDABCD","YES","Chu kỳ 4"),test("AB".repeat(5000),"YES","Độ dài lớn nhất, có chu kỳ"),test("A".repeat(9999)+"B","NO","Độ dài lớn nhất, lệch cuối")]
};
function alternSvg(S,i,sai01,sai10,kq,title){
 const n=S.length,at=i??0,start=Math.max(0,Math.min(at-5,n-12)),end=Math.min(n,start+12),count=end-start,w=Math.min(43,490/count),left=605-count*w;
 let s=bg("Dãy đèn · chọn mẫu xen kẽ ít đổi",title)+r(21,79,598,173,"#fff","#a9c9d9",15);
 for(let row=0;row<3;row++){
  const y=94+row*49;s+=t(36,y+28,["GỐC","0101…","1010…"][row],12,"#5c8291","start");
  for(let j=start;j<end;j++){
   const x=left+(j-start)*w,bit=row===0?S[j]:String((j+(row===2?1:0))%2),read=i!==null&&j<=i,mis=row>0&&read?Number(S[j]!==bit):null;
   s+=`<g data-alt-row="${row}" data-pos="${j}" data-bit="${bit}" data-mismatch="${mis??""}">`+r(x+2,y,w-4,40,mis===1?"#f2d4ce":mis===0?"#cdebdc":row===0?"#e1edf3":"#edf3f5",j===i?"#d1a264":"#b1cdd4",7)+t(x+w/2,y+26,bit,21,mis===1?"#b46e60":"#2c6c83")+"</g>";
  }
 }
 s+=t(37,245,"VỊ TRÍ "+(start+1)+"–"+end+" / "+n+" · đỏ: phải đảo",11,"#668697","start");
 const rows=[["SAI MẪU 01",sai01],["SAI MẪU 10",sai10],["ÍT NHẤT",kq]];
 rows.forEach((v,j)=>{const x=21+j*201;s+=r(x,263,194,37,j===2?"#e2f4e9":"#e4eff8","#b2cdda",10)+t(x+97,278,v[0],10,"#5e8290")+t(x+97,295,v[1]??"—",17,j===2?"#168778":"#2d6b84");});
 return s;
}
const XK086={
 metric:{key:"sai_01",label:"Số vị trí sai mẫu 01"},
 hook:"Chỉ có hai mẫu xen kẽ: bắt đầu bằng 0 hoặc bắt đầu bằng 1. Đếm sai một mẫu, mẫu kia là phần bù, chọn ít hơn.",
 concept:[{title:"Hai mẫu duy nhất",text:"Nếu bắt đầu 0 thì bắt buộc 0101…; nếu bắt đầu 1 thì 1010…. Không còn cách xen kẽ khác."},{title:"Một vị trí chỉ khớp một mẫu",text:"Hai mẫu luôn có bit đối nhau ở cùng vị trí. Nếu bit S khớp mẫu 01 thì lệch mẫu 10, và ngược lại."},{title:"Số đảo bằng số vị trí lệch",text:"Mỗi vị trí lệch cần đúng một lần đảo. Chọn mẫu có ít vị trí lệch hơn."}],
 strategy:[{title:"Duyệt chỉ số từ 0",formula:"mau = str(i % 2)",text:"Chỉ số chẵn cần 0, lẻ cần 1 trong mẫu 01."},{title:"Đếm sai mẫu 01",formula:"if S[i] != mau: sai_01 += 1",text:"Mỗi vị trí khác chuẩn tăng một lần."},{title:"Dùng phần bù",formula:"sai_10 = n - sai_01; print(min(sai_01,sai_10))",text:"Vì hai mẫu đối nhau từng bit, không cần duyệt lần hai."}],
 python:`S = input()
n = len(S)
sai_01 = 0
for i in range(n):
    mau = str(i % 2)
    if S[i] != mau:
        sai_01 += 1
sai_10 = n - sai_01
kq = min(sai_01, sai_10)
print(kq)`,
 parse(raw){const S=String(raw).replace(/\r?\n$/,"");if(S.length<2||S.length>100000||/[^01]/.test(S))throw Error("Một dòng từ 2 đến 100.000 bit 0/1.");return S},
 trace(S){const n=S.length;let i=null,mau=null,sai01=0,sai10=null,kq=null,frames=[];
  const add=(line,title,detail)=>frames.push(frame(line,title,detail,{n,i:i??"—",mau:mau??"—",bit:i===null?"—":S[i],da_xet:i===null?0:i+1,sai_01:sai01,sai_10:sai10??"—",kq:kq??"—"},alternSvg(S,i,sai01,sai10,kq,title)));
  add(3,"Khởi tạo số vị trí sai","Mẫu 01 bắt đầu bằng 0; chưa xét vị trí nào.");
  let group=0,start=0,prior=0;
  for(let j=0;j<n;j++){i=j;mau=String(i%2);const before=sai01,mis=S[i]!==mau;if(mis)sai01++;
   if(j<6||j>=n-4||n<=11)add(mis?7:6,"Xét vị trí "+(i+1),"Bit "+S[i]+" so mẫu "+mau+(mis?": khác, cần đảo.":": giống, không đổi.")+" Tổng sai 01 = "+sai01+".");
   else{if(!group){start=j;prior=before}group++;if(j===n-5)add(mis?7:6,"Gộp "+group+" vị trí","Đã so thật từng bit từ vị trí "+(start+1)+" tới "+(i+1)+", thêm "+(sai01-prior)+" vị trí sai mẫu 01. Hình hiện cửa sổ cuối nhóm.");}
  }
  sai10=n-sai01;add(8,"Tính số sai mẫu 10",n+" − "+sai01+" = "+sai10+".");
  kq=Math.min(sai01,sai10);add(9,"Chọn mẫu cần đổi ít hơn","min("+sai01+", "+sai10+") = "+kq+".");
  add(10,"In số lần đảo","In "+kq+".");
  return {output:String(kq),frames};
 },
 quiz:[quiz("0010 so mẫu 0101 lệch mấy vị trí?",3,"Vị trí thứ 2,3,4 khác."),quiz("Mẫu 1010 lệch mấy vị trí?",1,"Chỉ vị trí đầu; 4−3=1."),quiz("Số lần đảo ít nhất?",1,"Chọn mẫu 1010, chỉ đổi một bit.")],
 mistake:{wrong:"Chỉ xét mẫu 0101, bỏ qua mẫu 1010.",why:"Mẫu bắt đầu 1 có thể cần ít thao tác hơn, như 0010 chỉ cần đổi bit đầu.",input:"0010",wrongOutput:"3"},
 challenge:{input:"00000",output:"2",why:"Mẫu 01010 cần đổi 2 bit, mẫu 10101 cần đổi 3 bit; ít nhất 2."},
 tests:[test("0010","1","Ví dụ 1"),test("11001","2","Ví dụ 2"),test("01","0","Đã xen kẽ 01"),test("10","0","Đã xen kẽ 10"),test("00","1","Hai bit giống"),test("11","1","Hai bit giống 1"),test("00000","2","Độ dài lẻ, tất cả 0"),test("11111","2","Độ dài lẻ, tất cả 1"),test("01".repeat(50000),"0","Độ dài lớn nhất, xen kẽ"),test("0".repeat(100000),"50000","Độ dài lớn nhất, mọi bit 0")]
};
const lessons={DS053,CK035,XK086};
if(typeof module==="object"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
