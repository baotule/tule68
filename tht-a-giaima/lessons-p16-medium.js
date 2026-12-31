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
const clip=(s,k)=>s.length>k?s.slice(0,k-1)+"…":s;
function headSvg(words,i,mau,ans,title){
 const n=words.length,at=i??0,start=Math.max(0,Math.min(at-2,n-6)),end=Math.min(n,start+6),num=end-start,w=Math.min(94,554/num),left=320-num*w/2;
 let s=bg("Câu chữ · so chữ cái mở đầu",title)+r(21,79,598,157,"#fff","#a9c9d9",15);
 s+=t(37,102,"TỪ "+(start+1)+"–"+end+" / "+n+" · không phân biệt hoa/thường",13,"#5b8190","start");
 for(let j=start;j<end;j++){const word=words[j],head=word[0].toLowerCase(),x=left+(j-start)*w,read=i!==null&&j<=i,ok=read?head===mau:null,active=i===j;
  s+=`<g data-word-index="${j}" data-head="${head}" data-match="${ok===null?"":ok?1:0}">`+r(x+2,112,w-4,93,ok===null?"#e8f0f6":ok?"#cdebdc":"#f3d6ce",active?"#d1a064":"#b4ced4",10)+t(x+w/2,132,clip(word,9),13,"#537d8e")+t(x+w/2,170,read?head:"—",28,ok===false?"#b56f60":"#258b7b")+t(x+w/2,194,j+1,11,"#6b8993")+"</g>";
 }
 s+=t(320,226,mau===null?"Chưa lấy chữ mẫu":"Chữ mẫu: "+mau,16,"#4e8190");
 s+=r(21,250,291,50,"#e4eff8","#b1cdd9",11)+r(328,250,291,50,"#e2f4e9","#afd3c0",11)+t(166,281,"ĐÃ XÉT "+(i===null?0:i+1)+" / "+n,17,"#2d7089")+t(473,281,ans??"CHƯA KẾT LUẬN",19,ans==="NO"?"#b4794b":"#168778");
 return s;
}
const XK069={
 metric:{key:"so_da_kiem",label:"Số từ đã kiểm"},
 hook:"Tách câu thành từ, lấy chữ đầu viết thường làm mẫu; mọi từ còn lại phải có cùng chữ đầu.",
 concept:[{title:"Tách từ bằng dấu cách",text:"split() gom các từ chữ cái, bỏ qua khoảng cách thừa. Phải có ít nhất hai từ."},{title:"Không phân biệt hoa thường",text:"M, m cùng một chữ cái khi đổi về chữ thường bằng lower(). Chỉ xét ký tự đầu của từng từ."},{title:"Một từ khác là đủ kết luận NO",text:"Nếu gặp chữ đầu khác chữ mẫu, dừng ngay. Nếu duyệt hết mà đều trùng thì YES."}],
 strategy:[{title:"Tách câu",formula:"tu = S.split()",text:"Lấy danh sách từ theo thứ tự, không cần xét các chữ phía sau."},{title:"Lấy chữ mẫu",formula:"ch_mau = tu[0][0].lower()",text:"Chữ đầu từ đầu tiên là mẫu đối chiếu."},{title:"So từng từ còn lại",formula:"if tu[i][0].lower() != ch_mau: ans='NO'; break",text:"Bắt đầu ans YES. Duyệt hết hoặc dừng ở khác biệt đầu tiên rồi in ans."}],
 python:`S = input()
tu = S.split()
ch_mau = tu[0][0].lower()
ans = "YES"
for i in range(1, len(tu)):
    if tu[i][0].lower() != ch_mau:
        ans = "NO"
        break
print(ans)`,
 parse(raw){const S=String(raw).replace(/\r?\n$/,"");if(S.length<1||S.length>10000||/[^A-Za-z ]/.test(S)||S.trim().split(/ +/).length<2||!S.trim())throw Error("Một dòng không quá 10.000 ký tự Latinh không dấu và dấu cách, ít nhất hai từ.");return S},
 trace(S){const words=S.trim().split(/ +/);let i=null,mau=null,ans=null,frames=[];
  const add=(line,title,detail,final=false)=>frames.push(frame(line,title,detail,{so_tu:words.length,i:i??"—",ch_mau:mau??"—",tu_hien_tai:i===null?"—":clip(words[i],60),ch_dau:i===null?"—":words[i][0].toLowerCase(),so_da_kiem:i===null?0:i+1,ans:ans??"—"},headSvg(words,i,mau,final?ans:null,title)));
  add(2,"Tách câu thành từ","Có "+words.length+" từ.");
  mau=words[0][0].toLowerCase();i=0;add(3,"Lấy chữ mẫu","Chữ đầu từ thứ nhất đổi về thường là "+mau+".");
  ans="YES";const histo=[];for(let j=1;j<words.length;j++){let ok=words[j][0].toLowerCase()===mau;histo.push({i:j,ok});if(!ok)break;}
  histo.forEach((h,q)=>{i=h.i;const len=histo.length;if(!h.ok)ans="NO";
   if(q<5||q>=len-3||len<=9||!h.ok)add(h.ok?6:8,h.ok?"So từ "+(i+1):"Gặp từ khác mẫu","Từ "+clip(words[i],32)+" bắt đầu bằng "+words[i][0].toLowerCase()+(h.ok?", trùng mẫu.":", khác mẫu "+mau+", dừng ngay."),!h.ok);
   else if(q===len-4){const first=histo[5].i;add(6,"Gộp "+(q-4)+" từ đã so","Đã so thật mọi từ "+(first+1)+" tới "+(i+1)+", đều trùng chữ mẫu "+mau+".");}
  });
  add(9,"In kết quả","In "+ans+".",true);
  return {output:ans,frames};
 },
 quiz:[quiz("Mua đổi chữ đầu về thường được gì?","m","M và m cùng chữ cái."),quiz("mang, mai, moi có chữ đầu giống nhau không?","YES","Cả ba đều bắt đầu m."),quiz("Câu Mua mang mai moi in gì?","YES","Mọi từ có cùng chữ đầu.")],
 mistake:{wrong:"So ký tự hoa/thường nguyên dạng, không lower().",why:"M và m được coi như nhau theo đề.",input:"Mua mang mai moi",wrongOutput:"NO"},
 challenge:{input:"A  an Anh  ao",output:"YES",why:"split() lấy bốn từ, cả bốn chữ đầu đổi thường thành a."},
 tests:[test("Mua mang mai moi","YES","Ví dụ 1"),test("Bien xanh cat trang","NO","Ví dụ 2"),test("A a","YES","Hoa/thường"),test("A B","NO","Khác ngay từ 2"),test("abc abd aef","YES","Chữ sau khác không ảnh hưởng"),test("abc abc bcd","NO","Khác ở từ cuối"),test("A  an Anh  ao","YES","Nhiều dấu cách"),test(" Z z ","YES","Dấu cách đầu cuối"),test("a".repeat(9998)+" a","YES","Độ dài lớn nhất"),test("a ".repeat(4999)+"b","NO","Nhiều từ khác ở cuối")]
};
const hm=v=>String(Math.floor(v/60)).padStart(2,"0")+":"+String(v%60).padStart(2,"0");
function shiftTimeSvg(s1,e1,s2,e2,d1,d2,inter,union,only,title){
 const lo=Math.min(s1,s2),hi=Math.max(e1,e2),scale=v=>93+(v-lo)*494/Math.max(1,hi-lo),left=Math.max(s1,s2),right=Math.min(e1,e2);
 let s=bg("Lịch trực · giao, hợp, trực một mình",title)+r(21,79,598,150,"#fff","#a9c9d9",15);
 const rows=[[s1,e1,d1],[s2,e2,d2]];
 rows.forEach((v,j)=>{const yy=118+j*56,x=scale(v[0]),x2=scale(v[1]);s+=`<g data-shift="${j+1}" data-start="${v[0]}" data-end="${v[1]}" data-duration="${v[2]??""}">`+t(39,yy+5,"CA "+(j+1),12,"#628393","start")+r(x,yy-10,x2-x,20,j===0?"#a9cde2":"#abdac9","none",5)+t(603,yy-13,hm(v[0])+" – "+hm(v[1]),12,"#4b798e","end")+"</g>";});
 if(inter!==null&&inter>0){const x=scale(left),x2=scale(right);s+=`<rect data-overlap-start="${left}" data-overlap-end="${right}" x="${x}" y="107" width="${x2-x}" height="78" fill="#e6bc6b" opacity=".35" stroke="#d1a254" stroke-dasharray="4 3"/>`+t((x+x2)/2,154,"Giao",12,"#a17138");}
 s+=t(320,216,inter===null?"Hai khoảng cùng ngày":inter>0?"Vùng vàng: thời gian trực chung":"Không có giao dương",13,"#628596");
 const labels=[["TRÙNG NHAU",inter],["HỢP",union],["MỘT NGƯỜI",only]];
 labels.forEach((v,j)=>{const x=21+j*201;s+=`<g data-duration-kind="${j}" data-value="${v[1]??""}">`+r(x,243,194,57,j===0?"#fff0d8":j===1?"#e4eff9":"#e1f4e9","#b3cdd4",12)+t(x+97,262,v[0],12,"#57818f")+t(x+97,290,v[1]??"—",25,j===0?"#b17c3e":"#238878")+"</g>";});
 return s;
}
const TG123={
 metric:{key:"union",label:"Số phút có người trực"},
 hook:"Đổi các mốc cùng ngày thành phút. Trùng nhau là phần giao, hợp là tổng có ít nhất một người, trực một mình là hợp trừ giao.",
 concept:[{title:"Thời gian là độ dài khoảng",text:"Đổi h:m thành h×60+m. Ca có kết thúc lớn hơn bắt đầu và dài e−s phút; không cộng thêm một phút ở mốc cuối."},{title:"Giao của hai ca",text:"Phần trùng bắt đầu ở max(s1,s2), kết thúc ở min(e1,e2). Nếu không có độ dài dương thì giao bằng 0; mốc tiếp giáp không tạo một phút."},{title:"Hợp và chỉ một người",text:"Cộng hai độ dài sẽ đếm phần giao hai lần. Trừ giao một lần để lấy hợp, trừ giao thêm lần nữa để lấy thời gian chỉ một người."}],
 strategy:[{title:"Đổi bốn mốc thành phút",formula:"s1=h1*60+m1; e1=h2*60+m2; s2=h3*60+m3; e2=h4*60+m4",text:"Cùng ngày, mỗi ca kết thúc sau khi bắt đầu."},{title:"Tính phần giao",formula:"inter=max(0,min(e1,e2)-max(s1,s2))",text:"Tính độ dài, không đếm cả hai mốc như danh sách rời rạc."},{title:"Tính hợp và trực một mình",formula:"union=d1+d2-inter; only_one=union-inter",text:"In inter union only_one theo đúng thứ tự."}],
 python:`h1, m1, h2, m2 = map(int, input().split())
h3, m3, h4, m4 = map(int, input().split())
s1 = h1 * 60 + m1
e1 = h2 * 60 + m2
s2 = h3 * 60 + m3
e2 = h4 * 60 + m4
d1 = e1 - s1
d2 = e2 - s2
inter = max(0, min(e1, e2) - max(s1, s2))
union = d1 + d2 - inter
only_one = union - inter
print(inter, union, only_one)`,
 parse(raw){const a=exact(raw,2);if(a.some(v=>v.length!==4||v[0]>23||v[2]>23||v[1]>59||v[3]>59||v[0]*60+v[1]>=v[2]*60+v[3]))throw Error("Hai dòng h m h m; giờ 0–23, phút 0–59, mỗi ca kết thúc sau bắt đầu cùng ngày.");return a.flat()},
 trace([h1,m1,h2,m2,h3,m3,h4,m4]){const s1=h1*60+m1,e1=h2*60+m2,s2=h3*60+m3,e2=h4*60+m4;let d1=null,d2=null,inter=null,union=null,only=null,frames=[];
  const add=(line,title,detail)=>frames.push(frame(line,title,detail,{s1,e1,s2,e2,d1:d1??"—",d2:d2??"—",inter:inter??"—",union:union??"—",only_one:only??"—"},shiftTimeSvg(s1,e1,s2,e2,d1,d2,inter,union,only,title)));
  add(6,"Đổi sang tổng phút","Ca 1 từ "+s1+" tới "+e1+"; ca 2 từ "+s2+" tới "+e2+".");
  d1=e1-s1;add(7,"Độ dài ca 1",e1+" − "+s1+" = "+d1+" phút.");
  d2=e2-s2;add(8,"Độ dài ca 2",e2+" − "+s2+" = "+d2+" phút.");
  inter=Math.max(0,Math.min(e1,e2)-Math.max(s1,s2));add(9,"Tính giao","Giao = max(0, "+Math.min(e1,e2)+" − "+Math.max(s1,s2)+") = "+inter+" phút.");
  union=d1+d2-inter;add(10,"Tính hợp",d1+" + "+d2+" − "+inter+" = "+union+" phút.");
  only=union-inter;add(11,"Chỉ một người trực",union+" − "+inter+" = "+only+" phút.");
  add(12,"In ba số phút","In "+inter+" "+union+" "+only+".");
  return {output:inter+" "+union+" "+only,frames};
 },
 quiz:[quiz("Ca 8:00–11:30 dài bao nhiêu phút?",210,"690−480=210."),quiz("Hai ca 8:00–11:30 và 10:00–13:00 giao bao nhiêu phút?",90,"Từ 10:00 đến 11:30, 90 phút."),quiz("In ba giá trị cho hai ca trên?","90 300 210","Hợp 210+180−90=300, một người 300−90=210.")],
 mistake:{wrong:"Cộng hai độ dài ca làm hợp, không trừ giao.",why:"Phần trực chung đã tính hai lần. Hợp phải trừ giao một lần.",input:"8 0 11 30\n10 0 13 0",wrongOutput:"90 390 300"},
 challenge:{input:"8 0 9 0\n9 0 10 0",output:"0 120 120",why:"Hai ca chỉ tiếp giáp tại 9:00, không có độ dài giao. Mỗi ca 60 phút, hợp 120 phút."},
 tests:[test("8 0 11 30\n10 0 13 0","90 300 210","Ví dụ 1"),test("7 30 9 0\n10 0 12 0","0 210 210","Ví dụ 2"),test("8 0 9 0\n9 0 10 0","0 120 120","Tiếp giáp"),test("8 0 10 0\n8 0 10 0","120 120 0","Hai ca trùng hoàn toàn"),test("8 0 12 0\n9 0 10 0","60 240 180","Ca 2 nằm trong ca 1"),test("9 0 10 0\n8 0 12 0","60 240 180","Ca 1 nằm trong ca 2"),test("0 0 0 1\n0 1 0 2","0 2 2","Ca một phút"),test("0 0 23 59\n0 0 23 59","1439 1439 0","Khoảng cùng ngày dài nhất"),test("10 0 11 0\n8 0 9 0","0 120 120","Ca 2 đứng trước"),test("9 0 10 0\n9 30 10 30","30 90 60","Giao nửa giờ")]
};
function flipped(N,L,R,K){return K<=L?L+1-K:K>=R?N+R-K:K}
function flipSvg(N,L,R,K,ans,stage,title){
 let s=bg("Lật hai đầu dãy · đọc vị trí K",title)+r(21,79,598,94,"#fff","#a9c9d9",15);
 const start=38,width=564,split=[{len:L,label:"1…"+L,fill:"#c5e6d9",rev:true},{len:R-L-1,label:(L+1)+"…"+(R-1),fill:"#dcecf5",rev:false},{len:N-R+1,label:R+"…"+N,fill:"#f2dbac",rev:true}];let x=start;
 split.forEach((v,j)=>{if(v.len){const w=width*v.len/N;s+=r(x,99,w,31,v.fill,"#a8c8c8",4);if(w>65)s+=t(x+w/2,119,v.label,Math.min(14,w/7),"#426f80");if(v.rev&&w>40)s+=path(`M${x+w-8} 140H${x+8}l8 -6m-8 6 8 6`,"#6e9c9b",2);x+=w;}});
 s+=t(320,163,"Đầu và đuôi lật ngược · đoạn giữa giữ nguyên",13,"#618393");
 s+=r(21,184,598,79,"#fff","#aacbd6",12);
 const first=Math.max(1,Math.min(K-4,N-9)),last=Math.min(N,first+9),count=last-first+1,w=Math.min(54,540/count),left=320-count*w/2;
 for(let p=first;p<=last;p++){const x0=left+(p-first)*w,v=stage?flipped(N,L,R,p):p,active=p===K;
  s+=`<g data-position="${p}" data-value="${v}" data-target="${active?1:0}">`+r(x0+2,196,w-4,42,active?"#f5d89b":"#e4eff5",active?"#d0a45e":"#b2ccd5",7)+t(x0+w/2,209,p,10,"#688595")+t(x0+w/2,231,v,18,active?"#99703c":"#326d83")+"</g>";
 }
 s+=t(320,258,(stage?"Sau khi lật":"Dãy gốc")+" · vị trí "+first+"–"+last,11,"#5b8190")+r(21,274,598,26,"#e3f4e9","#afd3bf",8)+t(320,293,"K = "+K+" · GIÁ TRỊ = "+(ans??"—"),18,"#168778");
 return s;
}
const DL142={
 metric:{key:"kq",label:"Giá trị tại vị trí K"},
 hook:"Hai đoạn đầu và đuôi không chồng nhau. Tìm K nằm đoạn nào rồi dùng công thức đối xứng; không cần tạo cả dãy.",
 concept:[{title:"Đầu dãy 1…L",text:"Lật đầu dãy làm vị trí 1 nhận L, vị trí 2 nhận L−1… Giá trị tại K≤L là L+1−K."},{title:"Đuôi dãy R…N",text:"Lật đuôi làm vị trí R nhận N, vị trí N nhận R. Giá trị tại K≥R là R+N−K."},{title:"Đoạn giữa giữ nguyên",text:"Nếu L<K<R thì không bị lật, giá trị vẫn là K. Vì L<R, hai đoạn tách biệt."}],
 strategy:[{title:"Kiểm K ở đầu",formula:"if K <= L: kq = L + 1 - K",text:"Dùng hai đầu mốc 1 và L để phản chiếu vị trí."},{title:"Kiểm K ở đuôi",formula:"elif K >= R: kq = R + N - K",text:"Dùng hai đầu mốc R và N."},{title:"Giữa không đổi",formula:"else: kq = K; print(kq)",text:"Chỉ tính một giá trị tại vị trí K, đúng yêu cầu."}],
 python:`N = int(input())
L = int(input())
R = int(input())
K = int(input())
if K <= L:
    kq = L + 1 - K
elif K >= R:
    kq = R + N - K
else:
    kq = K
print(kq)`,
 parse(raw){const a=exact(raw,4);if(a.some(v=>v.length!==1))throw Error("Bốn dòng, mỗi dòng một số.");const [N,L,R,K]=a.map(v=>v[0]);if(N<1||N>2000||L<1||L>=R||R>N||K<1||K>N)throw Error("1 ≤ N ≤ 2000; 1 ≤ L < R ≤ N; 1 ≤ K ≤ N.");return [N,L,R,K]},
 trace([N,L,R,K]){let kq=null,stage=false,frames=[];
  const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N,L,R,K,kq:kq??"—"},flipSvg(N,L,R,K,kq,stage,title)));
  add(4,"Đọc vị trí cần tìm","Lật đoạn 1…"+L+" và "+R+"…"+N+", đọc vị trí "+K+".");
  if(K<=L){kq=L+1-K;stage=true;add(6,"K nằm đoạn đầu",L+" + 1 − "+K+" = "+kq+".");}
  else if(K>=R){kq=R+N-K;stage=true;add(8,"K nằm đoạn đuôi",R+" + "+N+" − "+K+" = "+kq+".");}
  else{kq=K;stage=true;add(10,"K nằm đoạn giữa","Vị trí "+K+" giữ nguyên giá trị.");}
  add(11,"In giá trị tại K","In "+kq+".");
  return {output:String(kq),frames};
 },
 quiz:[quiz("Dãy 1…10, lật đoạn 1…3 thì đoạn đầu thành gì? (ba số cách nhau)","3 2 1","Đảo thứ tự 1,2,3 thành 3,2,1."),quiz("K=1 nằm đầu hay giữa hay đuôi? (đầu/giữa/đuôi)","đầu","K≤L=3 nên thuộc đoạn đầu."),quiz("Giá trị ở K=1 sau khi lật?",3,"3+1−1=3.")],
 mistake:{wrong:"Dùng L−K thay vì L+1−K.",why:"Vị trí đếm từ 1; ở K=L phải nhận giá trị 1, không phải 0.",input:"10\n3\n8\n3",wrongOutput:"0"},
 challenge:{input:"10\n3\n8\n9",output:"9",why:"K ở đuôi; R+N−K=8+10−9=9."},
 tests:[test("10\n3\n8\n1","3","Ví dụ 1"),test("10\n3\n8\n2","2","Ví dụ 2"),test("10\n3\n8\n3","1","Mốc L"),test("10\n3\n8\n4","4","Ngay sau L"),test("10\n3\n8\n7","7","Ngay trước R"),test("10\n3\n8\n8","10","Mốc R"),test("10\n3\n8\n9","9","Giữa đoạn đuôi"),test("10\n3\n8\n10","8","Mốc cuối N"),test("2\n1\n2\n2","2","Hai đoạn chỉ một phần tử"),test("2000\n999\n1000\n1000","2000","N lớn nhất, hai đoạn kề nhau")]
};
const lessons={XK069,TG123,DL142};
if(typeof module==="object"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
