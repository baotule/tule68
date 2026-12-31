/* Trang 35: SH031 CS129 DS155. */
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
function tri(d,tong=null,a=null,b=null,c=null){let [x,y,z]=d,q=shell("BA TỔ · TỔNG TỪNG CẶP","Mỗi tổ xuất hiện đúng hai lần trong ba tổng cặp.",P.teal)+chip(24,70,180,"X = A+B",x,P.blue)+chip(215,70,180,"Y = B+C",y,P.gold)+chip(406,70,210,"Z = C+A",z,P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 let pts=[[150,216],[320,152],[490,216]],labs=["A","B","C"],v=[a,b,c];for(let [i,j,sum,col] of [[0,1,x,P.blue],[1,2,y,P.gold],[2,0,z,P.teal]]){let [p,r0]=pts[i],[u,w]=pts[j];q+=l(p,r0,u,w,col,3)+t((p+u)/2,(r0+w)/2+(i===2?17:-8),sum,12,col,"middle");}
 pts.forEach(([px,py],i)=>{q+=r(px-45,py-19,90,38,v[i]===null?"#e7eff6":"#ceeadf","#c4d9e5",9)+t(px,py+4,labs[i]+"="+(v[i]===null?"?":v[i]),v[i]>99999?11:15,P.ink,"middle");});
 return q+footer(tong===null?"Cộng X+Y+Z được hai lần (A+B+C).":"Tổng ba tổ = "+tong+"; trừ tổng của hai tổ còn lại.",P.teal);
}
const SH031={
 metric:{key:"tong_ba",label:"Tổng ba số"},hook:"Cộng ba tổng cặp, chia đôi để có tổng ba số. Trừ đi cặp còn lại để tìm từng số.",
 concept:[{title:"Mỗi số được tính hai lần",text:"(A+B)+(B+C)+(C+A)=2(A+B+C)."},{"title":"Tổng chung",text:"Tổng ba số là (X+Y+Z)//2 vì dữ liệu bảo đảm nghiệm nguyên dương."},{title:"Trừ hai số còn lại",text:"A=tổng−Y, B=tổng−Z, C=tổng−X, giữ đúng thứ tự."}],
 strategy:[{title:"Đọc tổng cặp",formula:"x, y, z = map(int, input().split())",text:"X=A+B, Y=B+C, Z=C+A."},{title:"Tính tổng ba",formula:"tong_ba = (x + y + z) // 2",text:"Mỗi số xuất hiện hai lần nên chia đôi."},{title:"Khôi phục và in",formula:"a = tong_ba - y",text:"Tương tự B,C; in a,b,c."}],
 python:"x, y, z = map(int, input().split())\ntong_ba = (x + y + z) // 2\na = tong_ba - y\nb = tong_ba - z\nc = tong_ba - x\nprint(a, b, c)",
 parse(raw){let v=tokens(lines(raw,1)[0],3).map((s,i)=>int(s,2,2000000,["X","Y","Z"][i])),sum=v.reduce((a,b)=>a+b,0);if(sum%2||v.some(x=>sum/2-x<=0))throw Error("Ba tổng phải cho bộ ba số nguyên dương.");return v;},
 trace(d){let [x,y,z]=d,tong_ba=(x+y+z)/2,a=tong_ba-y,b=tong_ba-z,c=tong_ba-x,output=a+" "+b+" "+c,v={x,y,z,tong_ba};return {output,frames:[f(1,"Đọc ba tổng","X,Y,Z là tổng từng cặp.",{x,y,z},tri(d)),f(2,"Tính tổng ba","Chia đôi X+Y+Z được "+tong_ba+".",v,tri(d,tong_ba)),f(3,"Tìm A",tong_ba+"−"+y+"="+a+".",{...v,a},tri(d,tong_ba,a)),f(4,"Tìm B",tong_ba+"−"+z+"="+b+".",{...v,a,b},tri(d,tong_ba,a,b)),f(5,"Tìm C",tong_ba+"−"+x+"="+c+".",{...v,a,b,c},tri(d,tong_ba,a,b,c)),f(6,"Kiểm và in",a+"+"+b+"="+x+"; "+b+"+"+c+"="+y+"; "+c+"+"+a+"="+z+".",{...v,a,b,c,output},tri(d,tong_ba,a,b,c))]};},
 quiz:[{prompt:"Tổng X+Y+Z ví dụ 1?",answer:"30",why:"8+12+10=30."},{prompt:"Tổng A+B+C?",answer:"15",why:"30//2."},{prompt:"A bằng bao nhiêu?",answer:"3",why:"15−12=3."}],
 mistake:{wrong:"Quên chia đôi ba tổng cặp.",why:"Mỗi số xuất hiện hai lần.",input:"8 12 10",wrongOutput:"18 20 22"},
 challenge:test("5 7 8","3 2 5","3+2=5, 2+5=7, 5+3=8."),
 tests:[test("8 12 10","3 5 7","Ví dụ 1."),test("14 10 16","10 4 6","Ví dụ 2."),test("2 2 2","1 1 1","Biên nhỏ."),test("3 4 3","1 2 2","Hai số bằng."),test("5 7 8","3 2 5","Ba số khác."),test("4 5 3","1 3 2","Đổi thứ tự."),test("2000000 2000000 2000000","1000000 1000000 1000000","Ba tổng cực đại."),test("2000000 2 2000000","1999999 1 1","A lớn."),test("2000000 2000000 2","1 1999999 1","B lớn."),test("2 2000000 2000000","1 1 1999999","C lớn.")]
};
function diffScene(s,i=null,d=null,mx=null,skip=0){let n=s.length,q=shell("DẢI CHỮ SỐ · ĐỘ LỆCH KỀ","So cặp chữ số kề nhau, giữ hiệu tuyệt đối lớn nhất.",P.blue)+chip(24,70,180,"ĐỘ DÀI",n,P.blue)+chip(215,70,180,"HIỆU ĐANG XÉT",d===null?"—":d,P.gold)+chip(406,70,210,"HIỆU LỚN NHẤT",mx===null?"—":mx,P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 let ids=n<=9?Array.from({length:n},(_,j)=>j):[...new Set([0,1,n-2,n-1,...(i===null?[]:[Math.max(0,i-1),i,i+1])])].sort((a,b)=>a-b),step=Math.min(58,530/ids.length),x0=320-(ids.length-1)*step/2;ids.forEach((j,k)=>{let x=x0+k*step,sel=i!==null&&(j===i||j===i+1);q+=r(x-step*.42,156,step*.84,47,sel?"#c9e5f5":"#e5eff6",sel?P.blue:"#c4d9e5",7)+t(x,187,s[j],24,P.ink,"middle")+t(x,217,j,10,P.muted,"middle");if(k&&j-ids[k-1]>1)q+=t(x-step/2,146,"…",10,P.muted,"middle");});if(i!==null){let x=x0+step*ids.indexOf(i);q+=mark("M "+x+" 223 H "+(x+step),P.gold,2.5)+t(320,250,"|"+s[i]+"−"+s[i+1]+"| = "+d,16,P.teal,"middle");}
 return q+footer(skip?"Gộp "+skip+" cặp giữa; max được cập nhật đầy đủ.":"Đã xét "+(i===null?0:i+1)+"/"+(n-1)+" cặp · giữ cả số 0 đầu.",P.blue);
}
const CS129={
 metric:{key:"mx",label:"Độ lệch lớn nhất"},preserveRaw:true,hook:"Giữ nguyên xâu chữ số, so từng cặp kề và lưu hiệu lớn nhất.",
 concept:[{title:"Xâu chữ số",text:"Giữ cả số 0 ở đầu; không đổi cả xâu thành số nguyên."},{title:"Hiệu tuyệt đối",text:"abs(a−b) không âm, nằm trong 0…9."},{title:"Giá trị lớn nhất",text:"Mỗi cặp có thể làm max tăng; không giảm max khi gặp hiệu nhỏ."}],
 strategy:[{title:"Đọc xâu",formula:"s = input()",text:"Độ dài 2–100 chữ số."},{title:"Duyệt cặp",formula:"d = abs(int(s[i]) - int(s[i + 1]))",text:"i từ 0 tới len(s)−2."},{title:"Cập nhật max",formula:"mx = max(mx, d)",text:"In mx cuối vòng lặp."}],
 python:"s = input()\nmx = 0\nfor i in range(len(s) - 1):\n    d = abs(int(s[i]) - int(s[i + 1]))\n    mx = max(mx, d)\nprint(mx)",
 parse(raw){let s=lines(raw,1)[0];if(s.length<2||s.length>100||/[^0-9]/.test(s))throw Error("S cần 2–100 chữ số 0–9.");return s;},
 trace(s){let mx=0,d=0,prev=-1,F=[f(1,"Đọc xâu","Có "+s.length+" chữ số.",{s},diffScene(s)),f(2,"Khởi tạo max","Chưa xét cặp.",{s,mx},diffScene(s,null,null,mx))];for(let i=0;i<s.length-1;i++){d=Math.abs(Number(s[i])-Number(s[i+1]));mx=Math.max(mx,d);if(s.length<=12||i<4||i>=s.length-4){let skip=i-prev-1;F.push(f(5,"So cặp "+(i+1),(skip?"Gộp "+skip+" cặp giữa. ":"")+"Hiệu "+d+", max "+mx+".",{s,i,d,mx},diffScene(s,i,d,mx,skip)));prev=i;}}let output=String(mx);F.push(f(6,"In max",output,{s,i:s.length-2,d,mx,output},diffScene(s,s.length-2,d,mx)));return {output,frames:F};},
 quiz:[{prompt:"Ví dụ 1 có mấy cặp?",answer:"1",why:"Hai chữ số có một cặp."},{prompt:"Hiệu |1−2|?",answer:"1",why:"Khoảng cách 1."},{prompt:"Max ví dụ 1?",answer:"1",why:"Chỉ một cặp."}],
 mistake:{wrong:"Đổi cả xâu thành số nguyên trước khi xét.",why:"Mất số 0 đầu, có thể bỏ cặp có hiệu lớn nhất.",input:"091",wrongOutput:"8"},
 challenge:test("00680","8","Các hiệu 0,6,2,8; max 8."),
 tests:[test("12","1","Ví dụ 1."),test("135","2","Ví dụ 2."),test("00","0","Giữ hai số 0."),test("09","9","Max 9."),test("90","9","Giảm nhưng vẫn dương."),test("111","0","Đều bằng."),test("091","9","Giữ 0 đầu."),test("123456789","1","Tăng đều."),test("9090","9","Xen kẽ."),test("000000","0","Toàn 0.")]
};
function halve(a,i=null,x=null,mx=null,chain=[],ready=false,skip=0){let n=a.length,q=shell("CHIA ĐÔI · GIỮ PHẦN LẺ","Mỗi số chẵn chia 2 đến khi lẻ, rồi mới so max.",P.purple)+chip(24,70,180,"VỊ TRÍ",i===null?"—":i+1,P.blue)+chip(215,70,180,"SỐ ĐANG GIỮ",x===null?"—":x,P.gold)+chip(406,70,210,"MAX LẺ",mx===null?"—":mx,P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 if(i!==null){let ids=chain.length<=7?Array.from({length:chain.length},(_,j)=>j):[0,1,2,chain.length-3,chain.length-2,chain.length-1],step=Math.min(81,530/Math.max(1,ids.length)),x0=320-(ids.length-1)*step/2;ids.forEach((j,k)=>{let z=x0+k*step,cur=j===chain.length-1;q+=r(z-step*.43,165,step*.86,56,cur?chain[j]%2?"#cceadf":"#f2e2b8":"#e6eff6",cur?P.purple:"#c4d9e5",7)+t(z,188,chain[j],chain[j]>9999?11:16,P.ink,"middle")+t(z,209,j===0?"Gốc":"/2 × "+j,10,P.muted,"middle");if(k&&j-ids[k-1]>1)q+=t(z-step/2,245,"…",10,P.muted,"middle");});q+=t(320,248,ready?"Số lẻ cuối: "+x+" · đã so max":"Đang chia số chẵn nếu cần",13,P.teal,"middle");}else q+=t(320,199,"Dãy có "+n+" phần tử",17,P.muted,"middle");
 return q+footer(skip?"Đã xử lý "+skip+" phần tử giữa (gộp), max vẫn đúng.":"Số lẻ dừng ngay; mỗi bước chia là phép chia đúng.",P.purple);
}
const DS155={
 metric:{key:"mx",label:"Số lẻ cuối lớn nhất"},hook:"Biến đổi từng số đến số lẻ rồi tìm số lớn nhất trong kết quả, không chỉ xét các số lẻ sẵn.",
 concept:[{title:"Số chẵn chia 2",text:"Nếu x chia hết cho 2, thay x bằng x//2. x dương, nên cuối cùng sẽ lẻ."},{title:"Dừng ở lẻ",text:"Số lẻ ban đầu giữ nguyên. Chia liên tục, không phải chỉ một lần."},{title:"So kết quả cuối",text:"Chỉ cập nhật max khi x đã lẻ; số chẵn gốc lớn không có nghĩa phần lẻ lớn."}],
 strategy:[{title:"Đọc dãy",formula:"a = list(map(int, input().split()))",text:"N số dương."},{title:"Chia đến lẻ",formula:"while x % 2 == 0: x //= 2",text:"Mỗi số tối đa 19 lần chia (a≤10⁶)."},{"title":"So max",text:"Giữ lớn nhất của các số lẻ cuối, in mx.",formula:"mx = max(mx, x)"}],
 python:"n = int(input())\na = list(map(int, input().split()))\nmx = 0\nfor x in a:\n    while x % 2 == 0:\n        x //= 2\n    mx = max(mx, x)\nprint(mx)",
 parse(raw){let z=lines(raw,2),n=int(tokens(z[0],1)[0],1,100000,"N");return tokens(z[1],n).map(s=>int(s,1,1000000,"Phần tử"));},
 trace(a){let n=a.length,mx=0,prev=0,x=0,chain=[],F=[f(2,"Đọc dãy","Có "+n+" phần tử.",{n},halve(a)),f(3,"Khởi tạo max","Chưa xử lý số nào.",{n,mx},halve(a,null,null,mx))];for(let i=0;i<n;i++){x=a[i];let shown=n<=12||i<4||i>=n-3;chain=[x];while(x%2===0){x/=2;chain.push(x);if(shown&&i===0&&chain.length<=4)F.push(f(6,"Chia đôi phần tử đầu","Số hiện tại "+x+".",{n,x,mx},halve(a,i,x,mx,chain)));}mx=Math.max(mx,x);if(shown){let skip=i-prev;F.push(f(7,"Đưa phần tử "+(i+1)+" về lẻ",(skip?"Gộp "+skip+" phần tử giữa. ":"")+a[i]+" → "+x+"; max "+mx+".",{n,x,mx},halve(a,i,x,mx,chain,true,skip)));prev=i+1;}}let output=String(mx);F.push(f(8,"In số lẻ lớn nhất",output,{n,x,mx,output},halve(a,n-1,x,mx,chain,true)));return {output,frames:F};},
 quiz:[{prompt:"Trong ví dụ 1, 8 chia đôi liên tục đến số lẻ nào?",answer:"1",why:"8→4→2→1."},{prompt:"Số 1 ban đầu cần chia bao nhiêu lần?",answer:"0",why:"Đã lẻ."},{prompt:"Max sau biến đổi ví dụ 1?",answer:"1",why:"Cả bốn về 1."}],
 mistake:{wrong:"Chỉ lấy max các số lẻ sẵn.",why:"Số chẵn có thể cho số lẻ cuối lớn hơn.",input:"2\n3 28",wrongOutput:"3"},
 challenge:test("4\n40 18 7 64","9","5,9,7,1; max 9."),
 tests:[test("4\n1 2 4 8","1","Ví dụ 1."),test("3\n3 5 7","7","Ví dụ 2."),test("1\n1","1","Không chia."),test("1\n2","1","Một lần."),test("1\n524288","1","19 lần chia."),test("2\n3 28","7","Số chẵn cho max."),test("3\n12 18 8","9","3,9,1."),test("2\n1000000 999999","999999","Biên giá trị."),test("4\n2 4 16 32","1","Toàn lũy thừa 2."),test("3\n14 9 30","15","7,9,15.")]
};
const lessons={SH031,CS129,DS155};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
