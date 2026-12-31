/* Trang 45: DS026 CK024 XK018. */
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
function stepsScene(d,k=null,cur=null,tong=null,delta=null,skip=0){let [A,p0,q0,N]=d;let q=shell("NHẢY LUÂN PHIÊN · CỘNG P,Q","Ô 1 có A điểm, bước lẻ +P, bước chẵn +Q.",P.blue)+chip(24,70,180,"Ô ĐANG ĐỨNG",k===null?"—":k+1,P.blue)+chip(215,70,180,"ĐIỂM HIỆN TẠI",cur===null?"—":cur,P.gold)+chip(406,70,210,"TỔNG ĐIỂM",tong===null?"—":tong,P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 if(cur!==null){q+=r(50,163,163,69,"#dcebf5","#bcd8e6",10)+t(131,183,k===0?"Bắt đầu":"Ô "+k,12,P.muted,"middle")+t(131,210,k===0?A:cur-delta,19,P.ink,"middle")+r(427,163,163,69,"#c7eadd",P.teal,10)+t(509,183,"Ô "+(k+1),12,P.muted,"middle")+t(509,210,cur,19,P.ink,"middle");if(k>0)q+=mark("M 213 203 H 420 l -7 -5 M 420 203 l -7 5",P.teal);q+=t(320,190,k===0?"—":"+"+delta+" ("+(k%2?"P":"Q")+")",17,P.gold,"middle");}else q+=t(320,198,"Chờ bắt đầu A="+A,17,P.muted,"middle");
 return q+footer(skip?"Gộp "+skip+" bước giữa; điểm và tổng được tính đầy đủ.":"Đã tới ô "+(k===null?"—":k+1)+"/"+N+".",P.blue);
}
const DS026={
 metric:{key:"tong",label:"Tổng N ô"},hook:"Ô đầu có A điểm; mỗi bước từ ô k đến k+1 cộng P nếu k lẻ, Q nếu k chẵn.",
 concept:[{title:"Số hạng đầu",text:"Ô 1 bằng A; tổng ban đầu là A."},{title:"Luân phiên cộng",text:"Bước 1 cộng P, bước 2 cộng Q rồi lặp."},{title:"N−1 bước",text:"Để đến ô N từ ô 1 cần N−1 bước. Cộng điểm mỗi ô đúng một lần."}],
 strategy:[{title:"Đọc bốn dòng",formula:"cur = tong = a",text:"A,P,Q,N lần lượt trên bốn dòng."},{title:"Duyệt bước",formula:"for k in range(1, n)",text:"Nếu k%2==1 cộng P, ngược lại Q."},{title:"Cộng tổng và in",formula:"tong += cur",text:"In giá trị ô cuối và tổng."}],
 python:"a = int(input())\np = int(input())\nq = int(input())\nn = int(input())\ncur = tong = a\nfor k in range(1, n):\n    if k % 2 == 1:\n        cur += p\n    else:\n        cur += q\n    tong += cur\nprint(cur, tong)",
 parse(raw){let z=lines(raw,4);return z.map((s,i)=>int(tokens(s,1)[0],1,i===3?100000:1000,["A","P","Q","N"][i]));},
 trace(d){let [a,p,q,n]=d,cur=a,tong=a,k=0,delta=0,prev=0,F=[f(4,"Đọc bốn số","A="+a+", P="+p+", Q="+q+", N="+n+".",{a,p,q,n},stepsScene(d)),f(5,"Khởi tạo ô 1","Điểm và tổng bằng A.",{a,p,q,n,cur,tong},stepsScene(d,0,cur,tong))];for(let i=1;i<n;i++){k=i;delta=k%2?p:q;cur+=delta;tong+=cur;if(n<=12||k<=4||k>=n-3){let skip=k-prev-1;F.push(f(11,"Nhảy bước "+k,(skip?"Gộp "+skip+" bước giữa. ":"")+"Cộng "+delta+"; ô "+(k+1)+"="+cur+".",{a,p,q,n,k,cur,tong},stepsScene(d,k,cur,tong,delta,skip)));prev=k;}}let output=cur+" "+tong;F.push(f(12,"In hai số",output,{a,p,q,n,...(n>1?{k}:{}),cur,tong,output},stepsScene(d,k,cur,tong,delta)));return {output,frames:F};},
 quiz:[{prompt:"Ví dụ 1, điểm ô 1?",answer:"3",why:"A=3."},{prompt:"Bước đầu cộng bao nhiêu?",answer:"2",why:"P=2."},{prompt:"Tổng năm ô?",answer:"47",why:"3+5+10+12+17."}],
 mistake:{wrong:"Bước đầu cộng Q, rồi P.",why:"Bước lẻ đầu tiên phải cộng P.",input:"10\n4\n1\n4",wrongOutput:"16 52"},
 challenge:test("1\n2\n3\n3","6 10","Dãy 1,3,6."),
 tests:[test("3\n2\n5\n5","17 47","Ví dụ 1."),test("10\n4\n1\n4","19 58","Ví dụ 2."),test("1\n1\n1\n1","1 1","Một ô."),test("1\n2\n3\n2","3 4","Một bước."),test("1\n2\n3\n3","6 10","Hai bước."),test("1\n2\n3\n4","8 18","Ba bước."),test("10\n1\n1\n5","14 60","P=Q."),test("1000\n1000\n1\n2","2000 3000","P lớn."),test("1\n1\n1\n100000","100000 5000050000","N lớn."),test("1000\n1000\n1000\n100000","100000000 5000050000000","Biên lớn.")]
};
const gifts=["BUT","VO","THUOC","TAY","KEO","SACH","COMPA","HUY HIEU"];
function wheel(s,a,b,pos=null,phase=0,out=null){let q=shell("BÁNH QUAY · TÁM Ô QUÀ","Tiến theo chiều kim đồng hồ, lùi ngược; chỉ số từ 0 đến 7.",P.purple)+chip(24,70,180,"Ô XUẤT PHÁT",s,P.blue)+chip(215,70,180,"TIẾN A / LÙI B",a+" / "+b,P.gold)+chip(406,70,210,"Ô DỪNG",pos===null?"—":pos,P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 let cx=320,cy=197,rx=220,ry=43;gifts.forEach((v,j)=>{let ang=j*Math.PI/4-Math.PI/2,x=cx+rx*Math.cos(ang),y=cy+ry*Math.sin(ang),sel=j===(pos??s);q+=r(x-42,y-12,84,24,sel?"#cdeadd":"#e6eff6",sel?P.purple:"#c3d9e5",7)+t(x,y+4,j+" "+v,10,P.ink,"middle");});let ang=(pos??s)*Math.PI/4-Math.PI/2;q+=mark("M "+cx+" "+cy+" L "+(cx+(rx-50)*Math.cos(ang))+" "+(cy+(ry-15)*Math.sin(ang)),P.purple,2.5);
 return q+footer(out!==null?"In "+out+".":phase===0?"Kim ban đầu ở ô "+s+".":phase===1?"Sau tiến A, kim ở ô "+pos+".":"Sau lùi B, kim ở ô "+pos+".",P.purple);
}
const CK024={
 metric:{key:"pos",label:"Chỉ số ô quà"},strictOutput:true,hook:"Vòng có 8 ô; tiến cộng A, lùi trừ B rồi lấy số dư 8 để tra quà.",
 concept:[{title:"Chỉ số 0–7",text:"Qua ô 7 tiến tới 0; lùi từ 0 về 7."},{title:"Hai lượt quay",text:"Tiến S+A rồi lùi B. A,B có thể bằng 0 hoặc rất lớn."},{title:"Số dư Python",text:"Số âm chia dư 8 vẫn trả 0…7; dùng vị trí cuối tra bảng."}],
 strategy:[{title:"Đọc ba số",formula:"s=int(input()); a=int(input()); b=int(input())",text:"Ba dòng riêng."},{title:"Quay tiến rồi lùi",formula:"pos = (s + a) % 8; pos = (pos - b) % 8",text:"Chuẩn hóa sau mỗi lần quay."},{title:"Tra quà",formula:"print(qua[pos])",text:"Bảng 8 tên đúng thứ tự đề."}],
 python:"s = int(input())\na = int(input())\nb = int(input())\nqua = ['BUT', 'VO', 'THUOC', 'TAY', 'KEO', 'SACH', 'COMPA', 'HUY HIEU']\npos = (s + a) % 8\npos = (pos - b) % 8\nprint(qua[pos])",
 parse(raw){let z=lines(raw,3);return z.map((s,i)=>int(tokens(s,1)[0],0,i===0?7:1000000,["S","A","B"][i]));},
 trace(d){let [s,a,b]=d,p=(s+a)%8,pos=((p-b)%8+8)%8,output=gifts[pos];return {output,frames:[f(4,"Đọc vòng quà","Kim tại ô "+s+".",{s,a,b},wheel(s,a,b)),f(5,"Quay tiến","Tiến "+a+" nấc, dừng ô "+p+".",{s,a,b,pos:p},wheel(s,a,b,p,1)),f(6,"Quay lùi","Lùi "+b+" nấc, dừng ô "+pos+".",{s,a,b,pos},wheel(s,a,b,pos,2)),f(7,"In quà",output,{s,a,b,pos,output},wheel(s,a,b,pos,2,output))]};},
 quiz:[{prompt:"Ví dụ 1 bắt đầu ô mấy?",answer:"2",why:"S=2."},{prompt:"Sau khi tiến A=5 tới ô mấy?",answer:"7",why:"(2+5)%8=7."},{prompt:"Sau khi lùi B=3 tới ô mấy?",answer:"4",why:"(7−3)%8=4."}],
 mistake:{wrong:"Cộng B thay cho trừ B.",why:"B là lượt lùi.",input:"2\n5\n3",wrongOutput:"THUOC"},
 challenge:test("0\n0\n1","HUY HIEU","Lùi 1 từ 0 về 7."),
 tests:[test("2\n5\n3","KEO","Ví dụ 1."),test("1\n2\n6","SACH","Ví dụ 2."),test("0\n0\n0","BUT","Không quay."),test("7\n1\n0","BUT","Qua điểm nối tiến."),test("0\n0\n1","HUY HIEU","Qua điểm nối lùi."),test("1\n0\n0","VO","Ô 1."),test("2\n0\n0","THUOC","Ô 2."),test("3\n0\n0","TAY","Ô 3."),test("6\n0\n0","COMPA","Ô 6."),test("7\n1000000\n1000000","HUY HIEU","Biên lớn, triệt tiêu.")]
};
function pw(n,done=null,hoa=null,thuong=null,so=null,kind=null,ok=null,skip=0){let q=shell("CHUỖI MẪU · BỐN TIÊU CHÍ","Chỉ nhập chuỗi giả. Kết quả theo đề, không bảo đảm mật khẩu thật an toàn.",P.teal)+chip(24,70,180,"SỐ KÝ TỰ",n,P.blue)+chip(215,70,180,"ĐÃ XÉT",done===null?"—":done,P.gold)+chip(406,70,210,"KẾT QUẢ",ok===null?"—":ok?"YES":"NO",P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 [[n>=8,"Dài ≥8"],[hoa,"Có HOA"],[thuong,"Có thường"],[so,"Có số"]].forEach(([b,lab],j)=>{let x=40+j*141;q+=r(x,157,133,67,b===null?"#e6eff6":b?"#d0ecdb":"#f3d8da",b===true?P.teal:"#c3d9e5",8)+t(x+66.5,178,lab,12,P.muted,"middle")+t(x+66.5,205,b===null?"—":b?"Có":"Chưa",20,b===true?P.teal:P.ink,"middle");});
 q+=t(320,250,kind===null?"Không hiển thị ký tự đã nhập":"Loại ký tự vừa xét: "+kind,13,P.muted,"middle");
 return q+footer(skip?"Gộp "+skip+" ký tự giữa; cập nhật đủ các cờ.":"Chỉ kiểm bốn điều kiện bài toán; dấu câu không thay chữ hoa/thường/số.",P.teal);
}
const XK018={
 metric:{key:"n",label:"Độ dài chuỗi mẫu"},preserveRaw:true,strictOutput:true,sensitiveInput:true,hook:"Chỉ nhập chuỗi mật khẩu giả để luyện tập. Bài kiểm bốn điều kiện, không phải thước đo an toàn thật.",
 concept:[{title:"Độ dài tối thiểu",text:"Chuỗi mẫu phải có từ 8 ký tự trở lên."},{title:"Ba loại ký tự",text:"Phải có ít nhất một chữ hoa A–Z, một chữ thường a–z và một chữ số 0–9."},{title:"Phải đủ cả bốn",text:"Dấu câu hợp lệ trong ASCII in được nhưng không thay thế các loại bắt buộc. Đây chỉ là quy tắc đề."}],
 strategy:[{title:"Đọc mẫu giả",formula:"s = input(); n = len(s)",text:"ASCII in được, không có khoảng trắng; không dùng mật khẩu thật."},{title:"Đánh dấu loại",formula:"if ch.isupper(): hoa = True",text:"Tương tự chữ thường và chữ số; cờ đã đúng giữ nguyên."},{title:"Kiểm đồng thời",formula:"if n >= 8 and hoa and thuong and so",text:"In YES nếu đủ; không thì NO."}],
 python:"s = input()\nn = len(s)\nhoa = thuong = so = False\nfor ch in s:\n    if ch.isupper():\n        hoa = True\n    elif ch.islower():\n        thuong = True\n    elif ch.isdigit():\n        so = True\nif n >= 8 and hoa and thuong and so:\n    ket_qua = 'YES'\nelse:\n    ket_qua = 'NO'\nprint(ket_qua)",
 parse(raw){let s=lines(raw,1)[0];if(s.length<1||s.length>1000||/[^!-~]/.test(s))throw Error("S cần 1–1000 ký tự ASCII in được, không có khoảng trắng.");return s;},
 trace(s){let n=s.length,hoa=false,thuong=false,so=false,prev=0,kind=null,F=[f(2,"Đọc chuỗi mẫu","Có "+n+" ký tự, không hiển thị chữ đã nhập.",{n},pw(n)),f(3,"Khởi tạo cờ","Chưa phát hiện loại nào.",{n,hoa,thuong,so},pw(n,0,hoa,thuong,so))];for(let i=0;i<n;i++){let ch=s[i],line=9;if(/[A-Z]/.test(ch)){hoa=true;line=6;kind="Chữ hoa";}else if(/[a-z]/.test(ch)){thuong=true;line=8;kind="Chữ thường";}else if(/[0-9]/.test(ch)){so=true;line=10;kind="Chữ số";}else kind="Dấu câu";if(n<=12||i<4||i>=n-3){let skip=i-prev;F.push(f(line,"Xét ký tự "+(i+1),(skip?"Gộp "+skip+" ký tự giữa. ":"")+"Loại: "+kind+".",{n,hoa,thuong,so},pw(n,i+1,hoa,thuong,so,kind,null,skip)));prev=i+1;}}let ok=n>=8&&hoa&&thuong&&so,ket_qua=ok?"YES":"NO",v={n,hoa,thuong,so,ket_qua};F.push(f(ok?12:14,"Kiểm đủ bốn tiêu chí",ket_qua,v,pw(n,n,hoa,thuong,so,kind,ok)),f(15,"In kết quả",ket_qua,{...v,output:ket_qua},pw(n,n,hoa,thuong,so,kind,ok)));return {output:ket_qua,frames:F};},
 quiz:[{prompt:"Ví dụ 1 dài bao nhiêu ký tự?",answer:"10",why:"Đếm 10 ký tự."},{prompt:"Độ dài tối thiểu theo đề?",answer:"8",why:"Từ 8 trở lên."},{prompt:"Ví dụ 1 đủ bốn điều kiện?",answer:"YES",why:"Có cả hoa/thường/số, dài đủ."}],
 mistake:{wrong:"Chỉ kiểm độ dài ≥8.",why:"Còn cần đủ ba loại ký tự.",input:"abcdefgh",wrongOutput:"YES"},
 challenge:test("Ab1!@#$%","YES","8 ký tự, đủ hoa/thường/số."),
 tests:[test("DaNang2026","YES","Ví dụ 1."),test("danang2026","NO","Ví dụ 2."),test("A","NO","Quá ngắn."),test("Ab12345","NO","7 ký tự."),test("Ab123456","YES","8 ký tự."),test("ABC12345","NO","Thiếu thường."),test("abc12345","NO","Thiếu hoa."),test("Abcdefgh","NO","Thiếu số."),test("Ab1!@#$%","YES","Dấu câu được phép."),test("!!!!!!!!","NO","Chỉ dấu câu.")]
};
const lessons={DS026,CK024,XK018};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
