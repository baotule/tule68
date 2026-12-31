/* Trang 15: MP153, LH082, TU031. */
(function(root){
"use strict";
const P={ink:"#173b54",muted:"#46697d",blue:"#2d66bb",teal:"#14796a",gold:"#a76725",red:"#a84151",purple:"#77529d"};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"})[c]);
const t=(x,y,v,size=16,c=P.ink,anchor="start",weight=700)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${c}" text-anchor="${anchor}" font-weight="${weight}">${esc(v)}</text>`;
const r=(x,y,w,h,fill,stroke="none",rx=10)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/>`;
const l=(x1,y1,x2,y2,c,width=2,dash="")=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${width}" stroke-linecap="round" ${dash?'stroke-dasharray="'+dash+'"':""}/>`;
const mark=(d,c,width=2.5)=>`<path d="${d}" class="cross-highlight" data-draw="true" pathLength="1" fill="none" stroke="${c}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
const f=(line,title,detail,vars,svg)=>({line,title,detail,vars:{...vars},svg});
const test=(input,output,why)=>({input,output,why});
const shell=(title,sub,c)=>r(1,1,638,318,"#edf6fa","#bdd5e5",24)+r(24,18,7,30,c,"none",4)+t(44,39,title,19,c)+t(44,57,sub,12,P.muted);
const chip=(x,y,w,title,value,c)=>r(x,y,w,47,"#fff","#c5dce8",11)+t(x+10,y+15,title,11,P.muted)+t(x+10,y+36,value,String(value).length>12?15:String(value).length>9?17:21,c);
const footer=(v,c=P.teal)=>r(24,277,592,28,"#fff","#c7dce6",9)+t(320,295,v,12,c,"middle");
function range(x,min,max,label){if(!Number.isSafeInteger(x)||x<min||x>max)throw Error(label+" phải từ "+min+" đến "+max+".");return x;}
function int(s,min,max,label){if(!/^\d+$/.test(s))throw Error(label+" phải là số nguyên.");return range(Number(s),min,max,label);}
function stripTerm(raw){if(typeof raw!=="string")throw Error("Dữ liệu phải là văn bản.");return raw.endsWith("\r\n")?raw.slice(0,-2):raw.endsWith("\n")||raw.endsWith("\r")?raw.slice(0,-1):raw;}
function lines(raw,n){const a=stripTerm(raw).split(/\r\n?|\n/);if(a.length!==n)throw Error("Cần đúng "+n+" dòng dữ liệu.");return a;}
function tokens(s,n){const a=s.trim().split(/\s+/);if(a.length!==n)throw Error("Cần đúng "+n+" số.");return a;}
function rows(raw){return stripTerm(raw).split(/\r\n?|\n/);}
function station(d,i,x,before,ended=false){
 const [k,y,a]=d;let q=shell("TRẠM PHẢN CHIẾU","Đọc đường đi từ phải về trái; A − x đảo lại bằng chính A − x.",P.purple);
 q+=chip(24,70,180,"SỐ SAU TRẠM CUỐI",y,P.blue)+chip(215,70,180,"SỐ ĐANG GIỮ",x===null?"—":x,x<0?P.red:P.teal)+chip(406,70,210,"TRẠM NGƯỢC",i===null?"—":i+1,P.purple);
 q+=r(24,128,592,137,"#fff","#c7dce5",14);
 const step=560/k;
 a.forEach((v,j)=>{const xx=40+step*(j+.5),active=j===i;q+=r(xx-step*.43,161,step*.86,55,active?"#e5d9ff":"#e7f0f8",active?P.purple:"#bed5e3",8)+t(xx,178,"T"+(j+1),11,P.muted,"middle")+t(xx,201,"A="+v,13,P.ink,"middle");if(j>0)q+=l(xx-step*.52,188,xx-step*.49,188,P.purple);});
 if(i!==null){const xx=40+step*(i+.5);q+=mark("M "+(xx+20)+" 149 H "+(xx-20)+" l 7 -5 M "+(xx-20)+" 149 l 7 5",P.purple);if(before!==null)q+=t(320,246,a[i]+" − "+before+" = "+(a[i]-before),18,(a[i]-before)<0?P.red:P.teal,"middle");}
 return q+footer(ended?"In "+x+" · dừng đúng quy tắc.":i===null?"Chưa áp dụng phép đảo.":x<0?"Số âm: phải dừng, không đi tiếp.":"Đi ngược từng trạm; không bỏ qua bước âm.",P.purple);
}
const MP153={
 metric:{key:"x",label:"Số đang giữ"},hook:"Đi ngược qua mỗi trạm, lấy hệ số trừ số đang giữ. Nếu gặp số âm, dừng ngay!",
 concept:[{title:"Phép phản chiếu",text:"Trạm biến x thành A−x. Lấy A trừ kết quả một lần nữa sẽ trả về x."},{title:"Đảo thứ tự",text:"Phải qua trạm cuối trước, rồi mới đến các trạm phía trước."},{title:"Quy tắc dừng",text:"Số âm ở bất kỳ bước nào làm kết quả bằng 0; số 0 vẫn được tiếp tục."}],
 strategy:[{title:"Đọc phiếu",formula:"x = Y",text:"Lưu K hệ số theo đúng thứ tự các dòng."},{title:"Quay về đầu",formula:"x = a[i] - x",text:"Duyệt chỉ số K−1 tới 0, tính lại số."},{title:"Kiểm âm và in",formula:"if x < 0: x = 0; break",text:"Nếu âm đặt x bằng 0 và thoát vòng lặp. Sau đó in x."}],
 python:"k, y = map(int, input().split())\na = []\nfor i in range(k):\n    a.append(int(input()))\nx = y\nfor i in range(k - 1, -1, -1):\n    x = a[i] - x\n    if x < 0:\n        x = 0\n        break\nprint(x)",
 parse(raw){const z=rows(raw),p=tokens(z[0],2),k=int(p[0],1,8,"K"),y=int(p[1],0,1000000,"Y");if(z.length!==k+1)throw Error("Cần K dòng hệ số.");return [k,y,z.slice(1).map(s=>int(tokens(s,1)[0],0,100,"A"))];},
 trace(d){const [k,y,a]=d;let x=y,F=[f(4,"Đọc đủ hệ số","Giữ đúng thứ tự trên phiếu.",{k,y,a},station(d,null,null,null)),f(5,"Bắt đầu từ Y","Số hiện tại là "+y+".",{k,y,a,x},station(d,null,x,null))],last=null,before=null;for(let i=k-1;i>=0;i--){before=x;x=a[i]-x;last=i;F.push(f(7,"Qua trạm "+(i+1),a[i]+" trừ "+before+" bằng "+x+".",{k,y,a,i,x},station(d,i,x,before)));if(x<0){x=0;F.push(f(9,"Dừng vì số âm","Gặp bước âm nên kết quả bắt buộc là 0.",{k,y,a,i,x},station(d,i,x,before,true)));break;}}const output=String(x);F.push(f(11,"In số gốc","Kết quả "+output+".",{k,y,a,i:last,x,output},station(d,last,x,before,true)));return {output,frames:F};},
 quiz:[{prompt:"Trạm nào phải đảo trước trong ví dụ 1?",answer:"1",why:"Chỉ có một trạm."},{prompt:"Số đang giữ trước phép trừ?",answer:"8",why:"Đó là Y."},{prompt:"10 − 8 bằng bao nhiêu?",answer:"2",why:"Không âm, in 2."}],
 mistake:{wrong:"Đi qua các trạm theo thứ tự thuận.",why:"Đảo phải từ cuối về đầu; A−x không giao hoán giữa các trạm.",input:"2 3\n7\n9",wrongOutput:"5"},
 challenge:test("3 4\n8\n10\n12","6","12−4=8, 10−8=2, 8−2=6."),
 tests:[test("1 8\n10","2","Ví dụ 1."),test("1 4\n9","5","Ví dụ 2."),test("1 0\n0","0","Số 0 hợp lệ."),test("1 1000000\n100","0","Gặp âm."),test("2 3\n7\n9","1","9−3=6; 7−6=1."),test("2 0\n0\n1","0","Bước cuối âm."),test("2 0\n5\n0","5","0 vẫn tiếp tục."),test("2 9\n100\n8","0","Dừng tại trạm cuối, dù trạm trước lớn."),test("8 50\n100\n100\n100\n100\n100\n100\n100\n100","50","Tám lần phản chiếu."),test("1 100\n100","0","Chạm đúng 0."),test("1 0\n100","100","Số lớn nhất của một bước.")]
};
function disk(d,diam=null,ok=null){const [R,A,B]=d;const D=2*R,max=Math.max(D,A,B),s=Math.min(328/max,126/max);const w=A*s,h=B*s,rr=R*s,cx=320,cy=197;let q=shell("ĐĨA TRÒN · KHUNG HỘP","Tâm đặt giữa hộp để kiểm tra hai kích thước.",P.teal);
 q+=chip(24,70,180,"BÁN KÍNH (mm)",R,P.blue)+chip(215,70,180,"ĐƯỜNG KÍNH (mm)",diam===null?"—":diam,P.teal)+chip(406,70,210,"KHUNG A × B",A+" × "+B,P.gold);
 q+=r(24,128,592,137,"#fff","#c7dce5",14);
 q+=r(cx-w/2,cy-h/2,w,h,"#c6e8f4",P.blue,0);
 q+='<circle cx="'+cx+'" cy="'+cy+'" r="'+rr+'" stroke="'+(ok===false?P.red:P.teal)+'" stroke-width="1.2" fill="#f8dd9d" fill-opacity=".7"/>';
 if(diam!==null)q+=mark("M "+(cx-rr)+" "+cy+" H "+(cx+rr),P.ink,2);
 q+=t(39,148,"Khung "+A+" × "+B,11,P.blue)+t(39,254,"Hình theo cùng tỷ lệ",10,P.muted)+t(603,148,ok===null?"Chưa so":ok?"LỌT":"KHÔNG LỌT",13,ok===false?P.red:P.teal,"end");
 return q+footer(ok===null?"Cần đường kính và cả hai cạnh.":(D<=A?"D ≤ A":"D > A")+" · "+(D<=B?"D ≤ B":"D > B")+" → "+(ok?"YES":"NO"),ok===false?P.red:P.teal);
}
const LH082={
 metric:{key:"duong_kinh",label:"Đường kính (mm)"},hook:"Mặt tròn cần đủ chỗ theo cả hai hướng. Dùng đường kính, không dùng bán kính!",
 concept:[{title:"Đường kính",text:"Khoảng cách qua tâm giữa hai mép tròn bằng 2R."},{title:"Hai cạnh cùng đủ",text:"Hình tròn có bề rộng và bề dài cùng bằng đường kính; cả A và B phải đủ."},{title:"Được chạm cạnh",text:"D bằng A hoặc B vẫn vừa; nếu D lớn hơn bất kỳ cạnh nào, không lọt."}],
 strategy:[{title:"Đọc hình",formula:"r, a, b = map(int, input().split())",text:"Ba kích thước cùng đơn vị mm."},{title:"Tính đường kính",formula:"duong_kinh = 2 * r",text:"Gấp đôi bán kính."},{title:"Kiểm hai cạnh",formula:"duong_kinh <= a and duong_kinh <= b",text:"Cả hai điều kiện đúng thì YES, còn lại NO."}],
 python:"r, a, b = map(int, input().split())\nduong_kinh = 2 * r\nif duong_kinh <= a and duong_kinh <= b:\n    ket_qua = 'YES'\nelse:\n    ket_qua = 'NO'\nprint(ket_qua)",
 parse(raw){const z=lines(raw,1);return tokens(z[0],3).map((s,i)=>int(s,1,100000,["R","A","B"][i]));},
 trace(d){const [r,a,b]=d,duong_kinh=2*r,ok=duong_kinh<=a&&duong_kinh<=b,ket_qua=ok?"YES":"NO";return {output:ket_qua,frames:[f(1,"Đọc kích thước","Bán kính "+r+", khung "+a+" × "+b+".",{r,a,b},disk(d)),f(2,"Đường kính","Gấp đôi bán kính được "+duong_kinh+".",{r,a,b,duong_kinh},disk(d,duong_kinh)),f(ok?4:6,"Kiểm tra hai cạnh",ok?"Cả hai cạnh đều đủ.":"Ít nhất một cạnh không đủ.",{r,a,b,duong_kinh,ket_qua},disk(d,duong_kinh,ok)),f(7,"In kết quả",ket_qua,{r,a,b,duong_kinh,ket_qua,output:ket_qua},disk(d,duong_kinh,ok))]};},
 quiz:[{prompt:"Đường kính hình tròn ví dụ 1?",answer:"10",why:"2 × 5 = 10."},{prompt:"Cạnh ngắn hơn của hộp là bao nhiêu?",answer:"10",why:"min(10,14)=10."},{prompt:"Hình tròn chạm cạnh có được phép? Gõ YES hoặc NO.",answer:"YES",why:"Đề cho phép chạm."}],
 mistake:{wrong:"So bán kính thay vì đường kính với hai cạnh.",why:"Cần đủ toàn bộ bề rộng hình tròn.",input:"6 15 11",wrongOutput:"YES"},
 challenge:test("7 14 13","NO","Đường kính 14 vượt cạnh 13."),
 tests:[test("5 10 14","YES","Ví dụ 1."),test("6 15 11","NO","Ví dụ 2."),test("1 1 1","NO","Đường kính 2."),test("1 2 2","YES","Vừa cả hai cạnh."),test("10 19 100","NO","Thiếu một hướng."),test("10 100 19","NO","Đổi hai cạnh không đổi kết quả."),test("10 20 21","YES","Chạm cạnh."),test("50000 100000 100000","YES","Vừa giới hạn."),test("50001 100000 100000","NO","Vượt cả hai."),test("100000 1 100000","NO","Tỷ lệ rất lệch."),test("1 100000 100000","YES","Đĩa nhỏ trong khung lớn.")]
};
function balance(d,i,max=null,total=null,done=0,skip=0,output=null){const [n,a]=d;let q=shell("SAN BẰNG ĐIỂM · MỨC ĐÍCH","Mỗi cột thiếu đúng phần chênh đến mức cao nhất.",P.gold);
 q+=chip(24,70,180,"SỐ TỔ",n,P.blue)+chip(215,70,180,"MỨC CAO NHẤT",max===null?"—":max,P.teal)+chip(406,70,210,"TỔNG CẦN THÊM",total===null?"—":total,P.gold);
 q+=r(24,128,592,137,"#fff","#c7dce5",14);
 let ix=n<=7?Array.from({length:n},(_,j)=>j):[...new Set([0,1,...(i===null?[]:[Math.max(0,i-1),i,Math.min(n-1,i+1)]),n-2,n-1])].sort((a,b)=>a-b),scale=Math.max(1,max===null?Math.max(...ix.map(j=>a[j])):max),step=560/ix.length;
 if(max!==null)q+=mark("M 35 156 H 605",P.teal,1.6);
 ix.forEach((j,k)=>{let xx=40+step*(k+.5),h=84*a[j]/scale,filled=max!==null&&j<done,active=j===i;q+=r(xx-step*.28,240-h,step*.56,h,"#65b5c9",active?P.blue:"none",2);if(filled&&max>a[j])q+=r(xx-step*.28,156,step*.56,84-h,"#f4d18a",active?P.gold:"none",2);q+=t(xx,253,"T"+(j+1),10,P.muted,"middle")+t(xx,active?143:153,a[j],a[j]>999999?9:11,P.ink,"middle");if(k&&j-ix[k-1]>1)q+=t(xx-step/2,248,"…",11,P.muted,"middle");});
 return q+footer(output!==null?"In "+output+" · mức đích và tổng tăng tối thiểu.":skip?"Đã cộng "+skip+" tổ giữa (gộp); tổng là thật.":max===null?"Xem các cột mẫu; chưa tìm mức cao nhất.":"Đã tính "+done+"/"+n+" tổ · màu vàng là phần thiếu.",P.gold);
}
const TU031={
 metric:{key:"tong",label:"Tổng cần tăng"},hook:"Giữ nguyên mức dẫn đầu; mỗi tổ còn thiếu bao nhiêu thì cộng đúng bấy nhiêu.",
 concept:[{title:"Mức đích cố định",text:"Mức lớn nhất ban đầu là đích, không cần tăng các tổ đã đạt đích."},{title:"Phần thiếu",text:"Tổ có x điểm phải tăng chính xác lon_nhat−x đơn vị."},{title:"Tối thiểu",text:"Mỗi thao tác chỉ tăng một điểm của một tổ. Tổng chênh lệch là ít nhất và có thể đạt được."}],
 strategy:[{title:"Lấy lớn nhất",formula:"lon_nhat = max(a)",text:"Tìm mức điểm cao nhất ban đầu một lần."},{title:"Cộng phần thiếu",formula:"tong += lon_nhat - x",text:"Duyệt mỗi tổ một lần; tổ bằng mức đích cộng 0."},{title:"In hai số",formula:"print(lon_nhat, tong)",text:"In mức lớn nhất rồi tổng cần tăng; O(N), không tăng từng điểm."}],
 python:"n = int(input())\na = list(map(int, input().split()))\nlon_nhat = max(a)\ntong = 0\nfor x in a:\n    tong += lon_nhat - x\nprint(lon_nhat, tong)",
 parse(raw){const z=lines(raw,2),n=int(tokens(z[0],1)[0],1,100000,"N");return [n,tokens(z[1],n).map(s=>int(s,0,1000000000,"Điểm"))];},
 trace(d){const [n,a]=d;let lon_nhat=0;for(const x of a)if(x>lon_nhat)lon_nhat=x;let tong=0,prev=0,F=[f(2,"Đọc điểm","Danh sách có "+n+" tổ.",{n},balance(d,null)),f(3,"Giữ mức cao nhất","Mức đích là "+lon_nhat+".",{n,lon_nhat},balance(d,null,lon_nhat)),f(4,"Khởi tạo tổng","Chưa cộng phần thiếu.",{n,lon_nhat,tong},balance(d,null,lon_nhat,tong))];for(let i=0;i<n;i++){const x=a[i];tong+=lon_nhat-x;if(n<=12||i<4||i>=n-3){const skip=i-prev;F.push(f(6,"Cộng tổ "+(i+1),(skip?"Đã cộng "+skip+" tổ giữa. ":"")+"Tổ này thiếu "+(lon_nhat-x)+"; tổng "+tong+".",{n,lon_nhat,x,tong},balance(d,i,lon_nhat,tong,i+1,skip)));prev=i+1;}}const output=lon_nhat+" "+tong;F.push(f(7,"In hai số",output,{n,lon_nhat,x:a[n-1],tong,output},balance(d,n-1,lon_nhat,tong,n,0,output)));return {output,frames:F};},
 quiz:[{prompt:"Mức cao nhất ví dụ 1?",answer:"7",why:"Hai tổ đã đạt 7."},{prompt:"Tổ điểm 3 cần tăng bao nhiêu?",answer:"4",why:"7−3=4."},{prompt:"Tổng ít nhất cần tăng?",answer:"6",why:"4+0+2+0=6."}],
 mistake:{wrong:"Tăng tất cả các tổ cùng số điểm.",why:"Các tổ đã đạt đích không cần tăng; mỗi tổ thiếu khác nhau.",input:"4\n3 7 5 7",wrongOutput:"7 16"},
 challenge:test("4\n0 9 0 9","9 18","Hai tổ 0 mỗi tổ thiếu 9."),
 tests:[test("4\n3 7 5 7","7 6","Ví dụ 1."),test("5\n10 4 6 8 2","10 20","Ví dụ 2."),test("1\n0","0 0","Một tổ 0."),test("1\n1000000000","1000000000 0","Một tổ cực đại."),test("3\n5 5 5","5 0","Đều bằng đích."),test("2\n0 1","1 1","Một đơn vị."),test("2\n9 0","9 9","Đích đầu dãy."),test("4\n0 0 0 1000000000","1000000000 3000000000","Tổng vượt 32 bit."),test("3\n1 3 2","3 3","Đích ở giữa."),test("6\n0 0 0 0 0 0","0 0","Tất cả bằng 0.")]
};
const lessons={MP153,LH082,TU031};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
