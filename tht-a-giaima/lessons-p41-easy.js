/* Trang 41: DL011 DT142 MP031 LH030. */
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
function mirror(a,lo=null,hi=null,matched=null,ok=null,skip=0){let n=a.length,q=shell("HÀNG ĐÈN · ĐỐI XỨNG","So hai đầu, tiến dần về giữa. Một cặp khác là đủ kết luận NO.",P.purple)+chip(24,70,180,"SỐ ĐÈN N",n,P.blue)+chip(215,70,180,"CẶP KHỚP",matched===null?"—":matched,P.teal)+chip(406,70,210,"KẾT QUẢ",ok===null?"—":ok?"YES":"NO",P.gold)+r(24,128,592,137,"#fff","#c7dce5",14);
 let ids=n<=7?Array.from({length:n},(_,i)=>i):[...new Set([0,1,n-2,n-1,...(lo===null?[]:[lo,hi])])].filter(j=>j>=0&&j<n).sort((a,b)=>a-b),step=Math.min(77,530/ids.length),x0=320-(ids.length-1)*step/2;
 ids.forEach((j,k)=>{let x=x0+k*step,sel=j===lo||j===hi;q+='<circle cx="'+x+'" cy="179" r="17" fill="hsl('+((a[j]%360)*31%360)+', 50%, 74%)" stroke="'+(sel?P.purple:"#bfd5e5")+'" stroke-width="1.4"/>'+r(x-step*.43,203,step*.86,28,"#e5eff6","#c4d9e5",5)+t(x,221,a[j],a[j]>999999?9:13,P.ink,"middle")+t(x,244,j+1,10,P.muted,"middle");if(k&&j-ids[k-1]>1)q+=t(x-step/2,251,"…",11,P.muted,"middle");});
 if(lo!==null&&hi!==null&&lo<hi){let x=x0+ids.indexOf(lo)*step,z=x0+ids.indexOf(hi)*step;q+=mark("M "+x+" 160 V 146 H "+z+" V 160",a[lo]===a[hi]?P.teal:P.red,2.5);}
 return q+footer(skip?"Gộp "+skip+" cặp đã kiểm giữa; không bỏ qua phép so.":ok===false?"NO · một cặp lệch.":ok===true?"YES · tất cả cặp đối xứng khớp.":"Màu minh họa; so giá trị mã thật, không so màu.",P.purple);
}
const DL011={
 metric:{key:"trai",label:"Số cặp đã khớp"},strictOutput:true,hook:"So số đầu với số cuối; nếu khớp, dịch hai con trỏ vào giữa.",
 concept:[{title:"Cặp đối xứng",text:"Vị trí i từ đầu ghép với N−1−i từ cuối."},{title:"Dừng sớm",text:"Một cặp khác nhau làm dãy không đối xứng."},{title:"Giữa dãy",text:"Khi hai con trỏ gặp hoặc vượt nhau, mọi cặp đã khớp; N=1 luôn YES."}],
 strategy:[{title:"Khởi tạo hai con trỏ",formula:"trai = 0; phai = n - 1",text:"Hai đầu dãy."},{title:"So cặp",formula:"while trai < phai",text:"Nếu a[trai] != a[phai] thì NO và dừng."},{title:"Tiến vào giữa",formula:"trai += 1; phai -= 1",text:"Chỉ tiến khi khớp, cuối cùng in nhãn."}],
 python:"n = int(input())\na = list(map(int, input().split()))\ntrai = 0\nphai = n - 1\nket_qua = 'YES'\nwhile trai < phai:\n    if a[trai] != a[phai]:\n        ket_qua = 'NO'\n        break\n    trai += 1\n    phai -= 1\nprint(ket_qua)",
 parse(raw){let z=lines(raw,2),n=int(tokens(z[0],1)[0],1,100000,"N");return tokens(z[1],n).map(s=>int(s,0,1000000000,"Mã"));},
 trace(a){let n=a.length,trai=0,phai=n-1,ket_qua="YES",prev=0,last=null,F=[f(2,"Đọc dãy","Có "+n+" mã.",{n},mirror(a)),f(5,"Chuẩn bị","Hai con trỏ ở hai đầu.",{n,trai,phai,ket_qua},mirror(a,null,null,0))];while(trai<phai){let i=trai,j=phai,bad=a[i]!==a[j];last=[i,j];if(bad)ket_qua="NO";else{trai++;phai--;}if(n<=24||i<4||i>=Math.floor(n/2)-3||bad){let skip=i-prev;F.push(f(bad?8:11,"So cặp "+(i+1),(skip?"Gộp "+skip+" cặp giữa. ":"")+a[i]+(bad?" khác ":" bằng ")+a[j]+".",{n,trai,phai,ket_qua},mirror(a,i,j,trai,bad?false:null,skip)));prev=i+1;}if(bad)break;}F.push(f(12,"In kết quả",ket_qua,{n,trai,phai,ket_qua,output:ket_qua},mirror(a,last?.[0]??null,last?.[1]??null,trai,ket_qua==="YES")));return {output:ket_qua,frames:F};},
 quiz:[{prompt:"Ví dụ 1 có mấy mã?",answer:"5",why:"N=5."},{prompt:"Hai đầu đều mang mã nào?",answer:"3",why:"Cặp ngoài bằng 3."},{prompt:"Dãy đối xứng không?",answer:"YES",why:"Cả hai cặp khớp."}],
 mistake:{wrong:"Chỉ kiểm hai đầu, không kiểm cặp bên trong.",why:"Mọi cặp đều phải bằng nhau.",input:"4\n2 7 9 2",wrongOutput:"YES"},
 challenge:test("6\n1 2 0 0 2 1","YES","Ba cặp khớp."),
 tests:[test("5\n3 8 5 8 3","YES","Ví dụ 1."),test("4\n2 7 9 2","NO","Ví dụ 2."),test("1\n0","YES","Một phần tử."),test("2\n0 0","YES","Bằng nhau."),test("2\n0 1","NO","Khác nhau."),test("3\n1 0 1","YES","Giữa lẻ."),test("3\n1 0 2","NO","Hai đầu lệch."),test("4\n1 2 2 1","YES","Hai cặp."),test("3\n1000000000 0 1000000000","YES","Mã lớn."),test("6\n1 2 0 0 2 1","YES","Ba cặp.")]
};
function group(n,k,q=null,du=null){let z=shell("CHIA NHÓM · SỐ BẠN DƯ","Mỗi nhóm đúng K bạn; phần dư không đủ thêm một nhóm.",P.teal)+chip(24,70,180,"SỐ BẠN",n,P.blue)+chip(215,70,180,"MỖI NHÓM",k,P.gold)+chip(406,70,210,"SỐ DƯ",du===null?"—":du,P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 if(q!==null){let ids=q<=4?Array.from({length:q},(_,i)=>i+1):[1,2,q-1,q],step=Math.min(105,430/Math.max(1,ids.length)),x0=250-(ids.length-1)*step/2;ids.forEach((j,i)=>{let x=x0+i*step;z+=r(x-step*.42,160,step*.84,62,"#cdeada",P.teal,9)+t(x,181,"Nhóm "+j,10,P.muted,"middle")+t(x,208,k+" bạn",k>9999?11:16,P.ink,"middle");if(i&&j-ids[i-1]>1)z+=t(x-step/2,240,"…",11,P.muted,"middle");});z+=r(466,160,130,62,"#f2dfaf",P.gold,9)+t(531,180,"Ngoài nhóm",11,P.muted,"middle")+t(531,207,du===null?"—":du,21,P.ink,"middle");z+=t(250,248,q+" nhóm trọn",12,P.teal,"middle");}
 else z+=t(320,198,"Chờ chia "+n+" bạn vào nhóm "+k+".",17,P.muted,"middle");
 return z+footer(q===null?"Tìm thương nguyên và phần dư.":q+"×"+k+"+"+du+"="+n+" · số dư nhỏ hơn K.",P.teal);
}
const DT142={
 metric:{key:"du",label:"Số bạn dư"},hook:"Chia N cho K; kết quả cần tìm là phần dư, không phải số nhóm.",
 concept:[{title:"Nhóm trọn",text:"N//K nhóm đủ K bạn."},{title:"Phần dư",text:"N%K là số bạn chưa đủ thêm nhóm; có thể bằng 0."},{title:"K lớn hơn N",text:"Không có nhóm trọn, toàn bộ N bạn đứng ngoài."}],
 strategy:[{title:"Đọc N K",formula:"n,k = map(int, input().split())",text:"Hai số dương."},{title:"Lấy thương và dư",formula:"q = n // k; du = n % k",text:"N=q*K+du."},{title:"In phần dư",formula:"print(du)",text:"Chỉ in số bạn còn dư."}],
 python:"n, k = map(int, input().split())\nq = n // k\ndu = n % k\nprint(du)",
 parse(raw){return tokens(lines(raw,1)[0],2).map((s,i)=>int(s,1,100000,["N","K"][i]));},
 trace(d){let [n,k]=d,q=Math.floor(n/k),du=n%k,output=String(du);return {output,frames:[f(1,"Đọc N,K","Có "+n+" bạn, mỗi nhóm "+k+".",{n,k},group(n,k)),f(3,"Chia nhóm","Có "+q+" nhóm trọn, dư "+du+".",{n,k,q,du},group(n,k,q,du)),f(4,"In số dư",output,{n,k,q,du,output},group(n,k,q,du))]};},
 quiz:[{prompt:"Ví dụ 1 có mấy bạn?",answer:"5",why:"N=5."},{prompt:"Có mấy nhóm trọn?",answer:"2",why:"5//2=2."},{prompt:"Số bạn dư?",answer:"1",why:"5%2=1."}],
 mistake:{wrong:"In thương N//K thay cho phần dư.",why:"Đề hỏi số bạn ngoài nhóm.",input:"5 2",wrongOutput:"2"},
 challenge:test("7 10","7","Không đủ nhóm nào."),
 tests:[test("5 2","1","Ví dụ 1."),test("11 3","2","Ví dụ 2."),test("1 1","0","Chia hết."),test("1 2","1","K>N."),test("7 10","7","Không nhóm."),test("8 4","0","Hai nhóm."),test("9 4","1","Chia dư."),test("100000 1","0","Mỗi nhóm một bạn."),test("1 100000","1","K lớn nhất."),test("100000 99999","1","Biên lớn.")]
};
function vessels(c,w,i=null,j=null,moved=null){let q=shell("BA BÌNH · RÓT THEO VÒNG","Nước không tràn; lượng rót là min(nước nguồn, chỗ trống đích).",P.blue)+chip(24,70,180,"BÌNH 1 (ml)",w[0],P.blue)+chip(215,70,180,"BÌNH 2 (ml)",w[1],P.teal)+chip(406,70,210,"BÌNH 3 (ml)",w[2],P.gold)+r(24,128,592,137,"#fff","#c7dce5",14);
 const max=Math.max(...c);for(let k=0;k<3;k++){let x=139+k*181,h=76*c[k]/max,water=76*w[k]/max;q+=r(x-37,230-h,74,h,"#edf5f8",k===i?P.gold:k===j?P.teal:P.blue,2)+r(x-36,230-water,72,water,"#79c3df","none",1)+t(x,149,"C"+(k+1)+"="+c[k],11,P.muted,"middle")+t(x,247,"Bình "+(k+1),11,P.ink,"middle");}
 if(i!==null&&j!==null){let x=139+i*181,z=139+j*181;q+=mark("M "+x+" 154 H "+z+" l "+(x<z?-7:7)+" -4 M "+z+" 154 l "+(x<z?-7:7)+" 4",P.teal,2);q+=t(320,258,"Rót "+moved+" ml",10,P.teal,"middle");}
 return q+footer(i===null?"Mức nước/dung tích cùng tỷ lệ.":"Tổng nước "+w.reduce((a,b)=>a+b,0)+" ml không đổi.",P.blue);
}
const MP031={
 metric:{key:"luong",label:"Lượng nước rót (ml)"},hook:"Rót theo đúng ba lượt 1→2, 2→3, 3→1; không bao giờ vượt dung tích.",
 concept:[{title:"Chỗ trống",text:"Bình đích còn C−W ml."},{title:"Rót được tối đa",text:"Lượng rót là nhỏ hơn của nước nguồn và chỗ trống đích."},{title:"Bảo toàn nước",text:"Giảm nguồn, tăng đích cùng một lượng; thực hiện 3 lượt theo đúng thứ tự."}],
 strategy:[{title:"Đọc ba bình",formula:"c = list(map(int, input().split()))",text:"Dòng sau đọc w, nước mỗi bình."},{title:"Chọn lượng rót",formula:"luong = min(w[i], c[j] - w[j])",text:"j=(i+1)%3 với i lần lượt 0,1,2."},{title:"Cập nhật và in",formula:"w[i] -= luong; w[j] += luong",text:"Sau ba lần, in lượng nước các bình."}],
 python:"c = list(map(int, input().split()))\nw = list(map(int, input().split()))\nfor i in range(3):\n    j = (i + 1) % 3\n    luong = min(w[i], c[j] - w[j])\n    w[i] -= luong\n    w[j] += luong\nprint(w[0], w[1], w[2])",
 parse(raw){let z=lines(raw,2),c=tokens(z[0],3).map(s=>int(s,1,1000000,"Dung tích")),w=tokens(z[1],3).map((s,i)=>int(s,0,c[i],"Nước"));return [c,w];},
 trace(d){let [c,initial]=d,w=initial.slice(),i=0,j=1,luong=0,F=[f(2,"Đọc ba bình","Dung tích và lượng nước ban đầu.",{c:c.slice(),w:w.slice()},vessels(c,w))];for(i=0;i<3;i++){j=(i+1)%3;luong=Math.min(w[i],c[j]-w[j]);w[i]-=luong;w[j]+=luong;F.push(f(7,"Rót lần "+(i+1),"Rót "+luong+" ml từ "+(i+1)+" sang "+(j+1)+".",{c:c.slice(),w:w.slice(),i,j,luong},vessels(c,w,i,j,luong)));}let output=w.join(" ");F.push(f(8,"In lượng nước",output,{c:c.slice(),w:w.slice(),i:2,j,luong,output},vessels(c,w,2,j,luong)));return {output,frames:F};},
 quiz:[{prompt:"Ví dụ 1, bình 2 còn bao nhiêu chỗ trống ban đầu?",answer:"5",why:"10−5=5."},{prompt:"Lượt 1 rót bao nhiêu ml?",answer:"5",why:"min(7,5)=5."},{prompt:"Tổng lượng nước cả ba bình?",answer:"16",why:"7+5+4=16, bảo toàn."}],
 mistake:{wrong:"Dùng lượng nước ban đầu cho cả ba lượt.",why:"Lượt sau phải dùng trạng thái đã cập nhật.",input:"10 10 10\n7 5 4",wrongOutput:"6 5 5"},
 challenge:test("4 5 6\n1 2 3","4 0 2","Lượt 1 chuyển1, lượt2 chuyển3, lượt3 chuyển4."),
 tests:[test("10 10 10\n7 5 4","10 4 2","Ví dụ 1."),test("8 5 12\n6 2 3","8 0 3","Ví dụ 2."),test("1 1 1\n0 0 0","0 0 0","Cả ba rỗng."),test("1 1 1\n1 1 1","1 1 1","Cả ba đầy."),test("1 1 1\n1 0 0","1 0 0","Nước đi trọn vòng."),test("1 1 1\n0 1 0","1 0 0","Nước từ bình 2."),test("1 1 1\n0 0 1","1 0 0","Bình 3 sang 1."),test("4 5 6\n1 2 3","4 0 2","Ba lượt."),test("1000000 1000000 1000000\n1000000 0 0","1000000 0 0","Biên lớn."),test("2 1 1\n2 0 1","2 1 0","Bình 3 đầy ở lượt 2.")]
};
function pointScene(d,bounds=null,ok=null){const [x1,y1,x2,y2,px,py]=d;let q=shell("LƯỚI TỌA ĐỘ · ĐIỂM TRONG KHUNG","Hai góc đối diện có thể nhập đảo; điểm trên cạnh/đỉnh cũng hợp lệ.",P.teal)+chip(24,70,180,"GÓC 1","("+x1+","+y1+")",P.blue)+chip(215,70,180,"GÓC 2","("+x2+","+y2+")",P.gold)+chip(406,70,210,"ĐIỂM P","("+px+","+py+")",P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 let minX=Math.min(x1,x2,px),maxX=Math.max(x1,x2,px),minY=Math.min(y1,y2,py),maxY=Math.max(y1,y2,py),u=Math.min(340/(maxX-minX),90/(maxY-minY)),xx=x=>320+(x-(minX+maxX)/2)*u,yy=y=>197-(y-(minY+maxY)/2)*u;
 let l0=Math.min(x1,x2),r0=Math.max(x1,x2),b=Math.min(y1,y2),top=Math.max(y1,y2);q+=r(xx(l0),yy(top),(r0-l0)*u,(top-b)*u,"#d5ebdf",P.teal,0);
 [[x1,y1,P.blue],[x2,y2,P.gold],[px,py,ok===false?P.red:P.purple]].forEach(([x,y,c])=>{q+='<circle cx="'+xx(x)+'" cy="'+yy(y)+'" r="4" fill="'+c+'"/>';});
 q+=t(39,151,"Y tăng lên",11,P.muted)+t(39,253,"X tăng phải",11,P.muted)+t(602,151,bounds===null?"Hai góc gốc":l0+" ≤ X ≤ "+r0,10,P.muted,"end")+t(602,253,bounds===null?"Tọa độ thật":b+" ≤ Y ≤ "+top,10,P.muted,"end");
 return q+footer(ok===null?"Cùng tỷ lệ hai trục; dấu tím là P.":ok?"YES · P trong hoặc trên biên.":"NO · P nằm ngoài ít nhất một biên.",P.teal);
}
const LH030={
 metric:{key:"px",label:"Hoành độ P"},strictOutput:true,hook:"Tìm biên nhỏ/lớn theo từng trục, rồi kiểm điểm P có trong cả hai đoạn hay không.",
 concept:[{title:"Hai góc bất kỳ",text:"Hai góc đối diện có thể không theo thứ tự trái/phải hoặc dưới/trên."},{title:"Biên độc lập",text:"Trái=min(x1,x2), phải=max(x1,x2); dưới=min(y1,y2), trên=max(y1,y2)."},{"title":"Bao gồm viền",text:"Dùng ≤ ở cả bốn biên; điểm nằm trên cạnh hoặc đỉnh vẫn YES."}],
 strategy:[{title:"Đọc tọa độ",formula:"x1,y1,x2,y2 = map(int, input().split())",text:"Dòng sau đọc px,py."},{title:"Chuẩn hóa biên",formula:"trai = min(x1,x2); phai = max(x1,x2)",text:"Tương tự với Y."},{title:"Kiểm cả hai trục",formula:"trai <= px <= phai and duoi <= py <= tren",text:"Nếu đúng YES, ngược lại NO."}],
 python:"x1, y1, x2, y2 = map(int, input().split())\npx, py = map(int, input().split())\ntrai = min(x1, x2)\nphai = max(x1, x2)\nduoi = min(y1, y2)\ntren = max(y1, y2)\nif trai <= px <= phai and duoi <= py <= tren:\n    ket_qua = 'YES'\nelse:\n    ket_qua = 'NO'\nprint(ket_qua)",
 parse(raw){let z=lines(raw,2),a=[...tokens(z[0],4),...tokens(z[1],2)].map(s=>int(s,0,1000000,"Tọa độ"));if(a[0]===a[2]||a[1]===a[3])throw Error("Hai đỉnh phải khác cả hoành độ và tung độ.");return a;},
 trace(d){let [x1,y1,x2,y2,px,py]=d,trai=Math.min(x1,x2),phai=Math.max(x1,x2),duoi=Math.min(y1,y2),tren=Math.max(y1,y2),ok=trai<=px&&px<=phai&&duoi<=py&&py<=tren,ket_qua=ok?"YES":"NO",v={x1,y1,x2,y2,px,py},b={trai,phai,duoi,tren};return {output:ket_qua,frames:[f(2,"Đọc tọa độ","Hai góc và điểm P.",v,pointScene(d)),f(6,"Chuẩn hóa bốn biên","X từ "+trai+" đến "+phai+", Y từ "+duoi+" đến "+tren+".",{...v,...b},pointScene(d,b)),f(ok?8:10,"Kiểm điểm P",ket_qua,{...v,...b,ket_qua},pointScene(d,b,ok)),f(11,"In kết quả",ket_qua,{...v,...b,ket_qua,output:ket_qua},pointScene(d,b,ok))]};},
 quiz:[{prompt:"Ví dụ 1 biên trái X là bao nhiêu?",answer:"3",why:"min(8,3)=3."},{prompt:"Biên trên Y là bao nhiêu?",answer:"9",why:"max(2,9)=9."},{prompt:"Điểm nằm trên biên có hợp lệ?",answer:"YES",why:"Đề bao gồm cạnh/đỉnh."}],
 mistake:{wrong:"Dùng < thay vì <=.",why:"Điểm ở biên vẫn phải hợp lệ.",input:"8 2 3 9\n5 9",wrongOutput:"NO"},
 challenge:test("1000000 0 0 1000000\n0 0","YES","Đúng một đỉnh."),
 tests:[test("8 2 3 9\n5 9","YES","Ví dụ 1."),test("2 4 7 1\n8 3","NO","Ví dụ 2."),test("0 0 2 2\n1 1","YES","Trong."),test("0 0 2 2\n0 0","YES","Đỉnh."),test("0 0 2 2\n2 1","YES","Biên phải."),test("1 1 2 2\n0 1","NO","Ngoài trái."),test("1 1 2 2\n1 0","NO","Ngoài dưới."),test("1 1 2 2\n1 3","NO","Ngoài trên."),test("1000000 0 0 1000000\n0 0","YES","Biên lớn."),test("1000000 1 999999 0\n0 0","NO","Khung hẹp.")]
};
const lessons={DL011,DT142,MP031,LH030};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
