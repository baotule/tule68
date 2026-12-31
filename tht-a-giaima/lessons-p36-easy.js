/* Trang 36: TG104 DL112 DT131 MP119. */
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
function zones(h,m,z,nh=null,trang=null){let q=shell("MÚI GIỜ · SO VỚI UTC+7","Quy đổi theo độ lệch UTC nguyên giờ đã nhập, không tra địa điểm thực.",P.blue)+chip(24,70,180,"GIỜ ĐÀ NẴNG",String(h).padStart(2,"0")+":"+String(m).padStart(2,"0"),P.blue)+chip(215,70,180,"MÚI GIỜ ĐÍCH","UTC"+(z>=0?"+":"")+z,P.gold)+chip(406,70,210,"GIỜ ĐÍCH",nh===null?"—":trang===null?nh+" (thô)":String(nh).padStart(2,"0")+":"+String(m).padStart(2,"0"),P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 let px=x=>48+(x+24)*544/72;for(let [i,v,c] of [[-24,"Hôm trước","#ead6ee"],[0,"Cùng ngày","#d3e9f5"],[24,"Hôm sau","#d8ecdb"]]){q+=r(px(i),175,544/3,35,c,"none",0)+t(px(i+12),197,v,12,P.ink,"middle");}q+=t(px(0),232,"0",11,P.muted,"middle")+t(px(24),232,"24",11,P.muted,"middle");q+=mark("M "+px(h+m/60)+" 148 V 174",P.blue,2);
 if(nh!==null){let raw=h+z-7;q+=mark("M "+px(raw+m/60)+" 212 V 245",P.teal,2)+t(Math.max(85,Math.min(555,px(raw+m/60))),259,"Giờ thô "+raw+":"+String(m).padStart(2,"0"),12,P.teal,"middle");}
 return q+footer(trang===null?"Cộng độ lệch Z−7 giờ, phút giữ nguyên.":"Giờ đã quy đổi: "+String(nh).padStart(2,"0")+":"+String(m).padStart(2,"0")+" "+trang+".",P.blue);
}
const TG104={
 metric:{key:"nh",label:"Giờ quy đổi"},strictOutput:true,hook:"Lấy múi giờ đích trừ 7, cộng vào giờ Đà Nẵng rồi chuẩn hóa qua ngày.",
 concept:[{title:"Độ lệch UTC",text:"Đà Nẵng lấy mốc UTC+7 theo đề; giờ đích thay đổi Z−7 giờ."},{title:"Qua ngày",text:"Giờ thô âm là HOM TRUOC; từ 24 trở lên là HOM SAU; còn lại CUNG NGAY."},{title:"Chuẩn hóa",text:"Cộng hoặc trừ 24 một lần là đủ theo giới hạn; phút M không đổi."}],
 strategy:[{title:"Đọc và cộng lệch",formula:"nh = h + z - 7",text:"Giờ trước chuẩn hóa."},{title:"Chọn trạng thái",formula:"if nh < 0: nh += 24",text:"Nếu >=24 thì trừ 24. Ghi trạng thái ngày tương ứng."},{title:"Định dạng",formula:"print(f'{nh:02d}:{m:02d}', trang)",text:"Hai chữ số giờ/phút, nhãn đúng đề."}],
 python:"h, m, z = map(int, input().split())\nnh = h + z - 7\nif nh < 0:\n    nh += 24\n    trang = 'HOM TRUOC'\nelif nh >= 24:\n    nh -= 24\n    trang = 'HOM SAU'\nelse:\n    trang = 'CUNG NGAY'\nprint(f'{nh:02d}:{m:02d}', trang)",
 parse(raw){let a=tokens(lines(raw,1)[0],3);if(!/^-?\d+$/.test(a[2]))throw Error("Z phải là số nguyên.");return [int(a[0],0,23,"H"),int(a[1],0,59,"M"),range(Number(a[2]),-12,14,"Z")];},
 trace(d){let [h,m,z]=d,raw=h+z-7,nh=raw<0?raw+24:raw>=24?raw-24:raw,trang=raw<0?"HOM TRUOC":raw>=24?"HOM SAU":"CUNG NGAY",output=String(nh).padStart(2,"0")+":"+String(m).padStart(2,"0")+" "+trang;return {output,frames:[f(1,"Đọc giờ và múi","Múi đích UTC"+(z>=0?"+":"")+z+".",{h,m,z},zones(h,m,z)),f(2,"Cộng độ lệch","Giờ thô "+raw+".",{h,m,z,nh:raw},zones(h,m,z,raw)),f(raw<0?5:raw>=24?8:10,"Chuẩn hóa và xác định ngày",trang,{h,m,z,nh,trang},zones(h,m,z,nh,trang)),f(11,"In thông báo",output,{h,m,z,nh,trang,output},zones(h,m,z,nh,trang))]};},
 quiz:[{prompt:"Ví dụ 1 múi đích nhanh hơn bao nhiêu giờ?",answer:"2",why:"9−7=2."},{prompt:"Giờ mới trước chuẩn hóa?",answer:"22",why:"20+2=22."},{prompt:"Trạng thái ngày?",answer:"CUNG NGAY",why:"22 thuộc 0–23."}],
 mistake:{wrong:"Cộng trực tiếp Z vào H.",why:"Phải lấy Z−7 vì giờ gốc thuộc UTC+7.",input:"20 30 9",wrongOutput:"05:30 HOM SAU"},
 challenge:test("0 0 -12","05:00 HOM TRUOC","0−19=−19, cộng 24."),
 tests:[test("20 30 9","22:30 CUNG NGAY","Ví dụ 1."),test("2 15 -5","14:15 HOM TRUOC","Ví dụ 2."),test("0 0 7","00:00 CUNG NGAY","Cùng múi."),test("23 59 14","06:59 HOM SAU","Biên chuyển ngày."),test("0 0 -12","05:00 HOM TRUOC","Biên âm."),test("17 0 14","00:00 HOM SAU","Đúng 24."),test("19 0 -12","00:00 CUNG NGAY","Đúng 0."),test("18 0 -12","23:00 HOM TRUOC","Ngay dưới 0."),test("7 1 0","00:01 CUNG NGAY","UTC+0."),test("23 59 7","23:59 CUNG NGAY","Cuối ngày.")]
};
function peaksScene(a,i=null,phase=0,p=null,v=null,flat=null,skip=0){let n=a.length,q=shell("ĐỊA HÌNH · ĐỈNH, THUNG LŨNG, PHẲNG","Đỉnh/thung lũng cần hai hàng xóm, bước phẳng cần hai cột bằng nhau.",P.teal)+chip(24,70,180,"ĐỈNH",p===null?"—":p,P.blue)+chip(215,70,180,"THUNG LŨNG",v===null?"—":v,P.gold)+chip(406,70,210,"BƯỚC PHẲNG",flat===null?"—":flat,P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 const ids=n<=8?Array.from({length:n},(_,j)=>j):[...new Set([0,1,n-1,...(i===null?[]:[Math.max(0,i-1),i,Math.min(n-1,i+1)])])].sort((a,b)=>a-b),step=540/ids.length,max=Math.max(1,...ids.map(j=>a[j])),pts=[];
 ids.forEach((j,k)=>{let x=50+step*(k+.5),y=237-a[j]/max*70;pts.push([x,y]);if(k&&j===ids[k-1]+1)q+=l(pts[k-1][0],pts[k-1][1],x,y,P.blue,2);if(k&&j-ids[k-1]>1)q+=t(x-step/2,245,"…",10,P.muted,"middle");q+='<circle cx="'+x+'" cy="'+y+'" r="4" fill="'+(j===i?P.gold:P.teal)+'"/>'+t(x,y-9,a[j],11,P.ink,"middle")+t(x,253,j+1,9,P.muted,"middle");});
 if(i!==null){let k=ids.indexOf(i);if(phase===1&&k>0&&k+1<ids.length)q+=mark("M "+pts[k-1].join(" ")+" L "+pts[k].join(" ")+" L "+pts[k+1].join(" "),P.gold,3);if(phase===2&&k+1<ids.length)q+=mark("M "+pts[k].join(" ")+" L "+pts[k+1].join(" "),P.teal,3);}
 return q+footer(skip?"Gộp "+skip+" lần xét giữa; bộ đếm đã cập nhật đủ.":phase===1?"Xét bộ ba, chỉ cột giữa có thể là đỉnh/thung lũng.":phase===2?"Xét cặp kề, bằng nhau mới tính phẳng.":"Biểu diễn độ cao các cột thật; … là vùng gộp.",P.teal);
}
const DL112={
 metric:{key:"peaks",label:"Số đỉnh núi"},hook:"Kiểm đỉnh và thung lũng ở giữa dãy, rồi đếm riêng từng cặp bằng nhau.",
 concept:[{title:"Đỉnh cao chặt",text:"Cột trong dãy phải cao hơn cả hai cột kề."},{title:"Thung lũng thấp chặt",text:"Cột trong dãy phải thấp hơn cả hai cột kề; hai đầu không tính."},{title:"Bước phẳng",text:"Hai cột liền kề bằng nhau tạo một bước. Dãy ba cột bằng nhau có hai bước."}],
 strategy:[{title:"Khởi tạo",formula:"peaks = valleys = flats = 0",text:"Ba bộ đếm riêng."},{title:"Xét bộ ba",formula:"for i in range(1, n - 1)",text:"So với hai hàng xóm bằng dấu > hoặc <, không dùng ≥ hay ≤."},{title:"Xét cặp và in",formula:"for j in range(n - 1)",text:"Nếu a[j]==a[j+1] cộng flats, in ba số."}],
 python:"n = int(input())\na = list(map(int, input().split()))\npeaks = valleys = flats = 0\nfor i in range(1, n - 1):\n    if a[i] > a[i - 1] and a[i] > a[i + 1]:\n        peaks += 1\n    elif a[i] < a[i - 1] and a[i] < a[i + 1]:\n        valleys += 1\nfor j in range(n - 1):\n    if a[j] == a[j + 1]:\n        flats += 1\nprint(peaks, valleys, flats)",
 parse(raw){let z=lines(raw,2),n=int(tokens(z[0],1)[0],3,50000,"N");return tokens(z[1],n).map(s=>int(s,0,1000000,"Độ cao"));},
 trace(a){let n=a.length,peaks=0,valleys=0,flats=0,prev=0,F=[f(2,"Đọc địa hình","Có "+n+" mốc.",{n},peaksScene(a)),f(3,"Khởi tạo","Ba bộ đếm 0.",{n,peaks,valleys,flats},peaksScene(a,null,0,peaks,valleys,flats))];for(let i=1;i<n-1;i++){let pk=a[i]>a[i-1]&&a[i]>a[i+1],vl=a[i]<a[i-1]&&a[i]<a[i+1];if(pk)peaks++;else if(vl)valleys++;if(n<=10||i<=3||i>=n-3){let skip=i-prev-1;F.push(f(pk?6:vl?8:7,"Kiểm mốc "+(i+1),(skip?"Gộp "+skip+" mốc giữa. ":"")+(pk?"Đỉnh.":vl?"Thung lũng.":"Không thuộc hai loại."),{n,i,peaks,valleys,flats},peaksScene(a,i,1,peaks,valleys,flats,skip)));prev=i;}}prev=-1;for(let j=0;j<n-1;j++){let yes=a[j]===a[j+1];if(yes)flats++;if(n<=10||j<3||j>=n-3){let skip=j-prev-1;F.push(f(yes?11:10,"Kiểm bước "+(j+1),(skip?"Gộp "+skip+" bước giữa. ":"")+(yes?"Bằng nhau.":"Khác nhau."),{n,i:n-2,j,peaks,valleys,flats},peaksScene(a,j,2,peaks,valleys,flats,skip)));prev=j;}}let output=peaks+" "+valleys+" "+flats;F.push(f(12,"In ba số",output,{n,i:n-2,j:n-2,peaks,valleys,flats,output},peaksScene(a,n-2,2,peaks,valleys,flats)));return {output,frames:F};},
 quiz:[{prompt:"Ví dụ 1 có mấy đỉnh?",answer:"2",why:"5 và 6."},{prompt:"Có mấy thung lũng?",answer:"1",why:"4 thấp hơn 6 và 8."},{prompt:"Có mấy bước phẳng?",answer:"1",why:"Cặp 3,3."}],
 mistake:{wrong:"Dùng >= cho đỉnh, <= cho thung lũng.",why:"Bằng một hàng xóm không phải cao/thấp chặt.",input:"3\n1 1 1",wrongOutput:"1 0 2"},
 challenge:test("6\n5 1 5 5 1 5","0 2 1","Hai chỗ 1 là thung lũng, cặp 5,5 phẳng."),
 tests:[test("7\n2 5 3 3 6 4 8","2 1 1","Ví dụ 1."),test("5\n1 4 2 5 1","2 1 0","Ví dụ 2."),test("3\n0 0 0","0 0 2","Toàn phẳng."),test("3\n1 2 1","1 0 0","Một đỉnh."),test("3\n2 1 2","0 1 0","Một đáy."),test("3\n1 2 3","0 0 0","Tăng dần."),test("3\n3 2 1","0 0 0","Giảm dần."),test("4\n1 2 2 1","0 0 1","Đỉnh bằng không tính."),test("4\n2 1 1 2","0 0 1","Đáy bằng không tính."),test("3\n0 1000000 0","1 0 0","Biên.")]
};
function colors(k,avoid=null,answer=null){let q=shell("RÚT THẺ · BỐN CÙNG MÀU","Trường hợp xấu nhất: mỗi màu có đúng ba thẻ.",P.gold)+chip(24,70,180,"SỐ MÀU",k,P.blue)+chip(215,70,180,"CHƯA CHẮC ĐỦ",avoid===null?"—":avoid,P.gold)+chip(406,70,210,"CHẮC CHẮN ĐỦ",answer===null?"—":answer,P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 let ids=k<=5?Array.from({length:k},(_,i)=>i+1):[1,2,k-1,k],step=Math.min(110,510/ids.length),x0=320-(ids.length-1)*step/2;ids.forEach((j,i)=>{let x=x0+i*step,c=["#a7d9ee","#f3d39a","#b8e3cb","#dbd2f5","#f0bac4"][i%5];for(let a=0;a<(avoid===null?0:3);a++)q+=r(x-26+a*8,156+a*10,44,38,c,P.blue,4);if(answer!==null&&i===0)q+=r(x+16,186,40,38,c,P.teal,4)+t(x+36,210,"4",15,P.teal,"middle");q+=t(x,243,"Màu "+j,12,P.muted,"middle");if(i&&j-ids[i-1]>1)q+=t(x-step/2,248,"…",12,P.muted,"middle");});
 return q+footer(answer!==null?"Thẻ thứ "+answer+" phải thuộc một màu đã có 3 thẻ (minh họa màu 1).":avoid!==null?"Có thể rút "+avoid+" thẻ mà chưa đủ bốn cùng màu.":"Mỗi nhóm đại diện một màu; chưa rút.",P.gold);
}
const DT131={
 metric:{key:"ans",label:"Số thẻ chắc chắn"},hook:"Để tránh đủ 4 cùng màu, mỗi màu có nhiều nhất 3 thẻ. Thêm một thẻ nữa là chắc chắn.",
 concept:[{title:"Trường hợp xấu nhất",text:"Có thể lấy 3 thẻ của mỗi màu mà chưa có 4 cùng màu."},{title:"Số lớn nhất chưa chắc đủ",text:"K màu, mỗi màu tối đa 3, cộng 3K."},{title:"Thêm một",text:"Thẻ tiếp theo phải rơi vào một màu đã đủ 3, nên có 4 cùng màu. Không thể dùng ít hơn."}],
 strategy:[{title:"Đọc K",formula:"k = int(input())",text:"Số màu, mỗi màu nhiều thẻ."},{title:"Tính mức chưa chắc",formula:"chua = 3 * k",text:"Mỗi màu 3 thẻ."},{title:"Tăng một và in",formula:"ans = chua + 1",text:"Số ít nhất bảo đảm."}],
 python:"k = int(input())\nchua = 3 * k\nans = chua + 1\nprint(ans)",
 parse(raw){return int(tokens(lines(raw,1)[0],1)[0],1,100000,"K");},
 trace(k){let chua=3*k,ans=chua+1,output=String(ans);return {output,frames:[f(1,"Đọc số màu","Có "+k+" màu.",{k},colors(k)),f(2,"Chưa chắc đủ","Mỗi màu 3, tổng "+chua+".",{k,chua},colors(k,chua)),f(3,"Thêm một thẻ","Chắc chắn "+ans+".",{k,chua,ans},colors(k,chua,ans)),f(4,"In số ít nhất",output,{k,chua,ans,output},colors(k,chua,ans))]};},
 quiz:[{prompt:"Ví dụ 1 có mấy màu?",answer:"1",why:"K=1."},{prompt:"Rút mấy thẻ vẫn chưa đủ bốn?",answer:"3",why:"Một màu có thể chỉ có 3."},{prompt:"Số thẻ chắc chắn đủ?",answer:"4",why:"3+1."}],
 mistake:{wrong:"In 3*K, quên thêm một.",why:"3*K vẫn có thể chỉ 3 thẻ mỗi màu.",input:"2",wrongOutput:"6"},
 challenge:test("5","16","3×5+1."),
 tests:[test("1","4","Ví dụ 1."),test("2","7","Ví dụ 2."),test("3","10","Ba màu."),test("4","13","Bốn màu."),test("5","16","Năm màu."),test("10","31","Mười màu."),test("40","121","Biên subtest."),test("100","301","Trăm màu."),test("99999","299998","Gần biên."),test("100000","300001","Biên lớn.")]
};
function robot(d,before=null,cmd=null,cur=null,dist=null,h0=null,hL=null,step=0,skip=0){let [n,L,X,a]=d,q=shell("HÀNH LANG · HAI VÁCH CHẶN","Vị trí luôn trong [0,L]; lệnh khác 0 kết thúc tại vách mới tính chạm.",P.blue)+chip(24,70,180,"QUÃNG ĐƯỜNG",dist===null?"—":dist,P.blue)+chip(215,70,180,"CHẠM VÁCH 0",h0===null?"—":h0,P.gold)+chip(406,70,210,"CHẠM VÁCH L",hL===null?"—":hL,P.teal)+r(24,128,592,137,"#fff","#c7dce5",14);
 let px=z=>62+516*z/L,pos=cur===null?X:cur;q+=r(62,179,516,43,"#ddebf5","#bdd5e5",8)+l(62,168,62,235,P.gold,4)+l(578,168,578,235,P.teal,4)+t(62,251,"0",11,P.muted,"middle")+t(578,251,L,11,P.muted,"middle");
 if(before!==null)q+=mark("M "+px(before)+" 205 H "+px(pos),P.purple,3);q+=r(px(pos)-9,189,18,25,"#78bbd6",P.blue,4)+t(Math.max(85,Math.min(555,px(pos))),165,"Vị trí "+pos,13,P.blue,"middle");if(cmd!==null)q+=t(320,149,"Lệnh "+(cmd>0?"+":"")+cmd+" · đi "+Math.abs(pos-before),12,P.ink,"middle");
 return q+footer(skip?"Gộp "+skip+" lệnh giữa; vị trí và thống kê đã cập nhật đầy đủ.":"Đã xử lý "+step+"/"+n+" lệnh · quãng đường thật, không phải độ dài lệnh.",P.blue);
}
const MP119={
 metric:{key:"dist",label:"Quãng đường thực"},hook:"Sau mỗi lệnh, kẹp vị trí về [0,L]. Đếm quãng thật và số lần lệnh khác 0 dừng ở từng vách.",
 concept:[{title:"Kẹp vị trí",text:"Lệnh d dịch cur+d, nếu vượt vách thì dừng tại 0 hoặc L."},{title:"Quãng thực đi",text:"Cộng abs(nxt−cur); lệnh vượt vách không đi đủ d."},{title:"Đếm vách",text:"Mỗi lệnh khác 0 kết thúc tại vách được đếm, kể cả đang ở vách và lệnh đẩy ra ngoài; d=0 không đếm."}],
 strategy:[{title:"Khởi tạo",formula:"cur = x; dist = hit0 = hitL = 0",text:"Bắt đầu đúng X."},{title:"Kẹp và cộng",formula:"nxt = min(l, max(0, cur + d))",text:"Cộng độ dài đoạn thực đi."},{title:"Kiểm vách và cập nhật",formula:"if d != 0 and nxt == 0: hit0 += 1",text:"Tương tự L; sau đó cur=nxt, in ba thống kê."}],
 python:"n, l, x = map(int, input().split())\na = list(map(int, input().split()))\ncur = x\ndist = hit0 = hitL = 0\nfor d in a:\n    nxt = min(l, max(0, cur + d))\n    dist += abs(nxt - cur)\n    if d != 0 and nxt == 0:\n        hit0 += 1\n    if d != 0 and nxt == l:\n        hitL += 1\n    cur = nxt\nprint(dist, hit0, hitL)",
 parse(raw){let z=lines(raw,2),p=tokens(z[0],3),n=int(p[0],1,50000,"N"),l=int(p[1],1,10000,"L"),x=int(p[2],0,l,"X");return [n,l,x,tokens(z[1],n).map(s=>{if(!/^-?\d+$/.test(s))throw Error("Lệnh phải là số nguyên.");return range(Number(s),-10000,10000,"Lệnh");})];},
 trace(data){let [n,l,x,a]=data,cur=x,dist=0,hit0=0,hitL=0,prev=0,before=x,d=0,nxt=x,F=[f(4,"Khởi tạo rô-bốt","Xuất phát "+x+".",{n,l,x,cur,dist,hit0,hitL},robot(data,null,null,cur,dist,hit0,hitL))];for(let i=0;i<n;i++){d=a[i];before=cur;nxt=Math.min(l,Math.max(0,cur+d));dist+=Math.abs(nxt-cur);if(d!==0&&nxt===0)hit0++;if(d!==0&&nxt===l)hitL++;cur=nxt;if(n<=12||i<4||i>=n-3){let skip=i-prev;F.push(f(12,"Thực hiện lệnh "+(i+1),(skip?"Gộp "+skip+" lệnh giữa. ":"")+before+"→"+cur+"; đi "+Math.abs(cur-before)+".",{n,l,x,d,nxt,cur,dist,hit0,hitL},robot(data,before,d,cur,dist,hit0,hitL,i+1,skip)));prev=i+1;}}let output=dist+" "+hit0+" "+hitL;F.push(f(13,"In ba số",output,{n,l,x,d,nxt,cur,dist,hit0,hitL,output},robot(data,before,d,cur,dist,hit0,hitL,n)));return {output,frames:F};},
 quiz:[{prompt:"Ví dụ 1, lệnh +8 từ 4 kết thúc đâu?",answer:"10",why:"Vách L=10."},{prompt:"Quãng thực đi lệnh đó?",answer:"6",why:"10−4=6."},{prompt:"Tổng quãng đường ví dụ 1?",answer:"29",why:"6+5+5+10+3."}],
 mistake:{wrong:"Chỉ đếm nếu vị trí thay đổi và chạm vách.",why:"Lệnh khác 0 dù bị giữ tại vách vẫn tính.",input:"1 10 0\n-1",wrongOutput:"0 0 0"},
 challenge:test("4 5 0\n0 -1 5 1","5 1 2","0 không đếm; -1 chạm 0; +5 và +1 chạm L."),
 tests:[test("5 10 4\n8 -5 -10 12 -3","29 1 2","Ví dụ 1."),test("4 8 2\n-5 10 -4 -6","18 2 1","Ví dụ 2."),test("1 1 0\n0","0 0 0","Lệnh 0."),test("1 10 0\n-1","0 1 0","Bị giữ vách 0."),test("1 10 10\n1","0 0 1","Bị giữ vách L."),test("1 5 0\n5","5 0 1","Chạm đúng."),test("1 5 5\n-5","5 1 0","Chạm đúng vách 0."),test("3 10 5\n1 -2 1","4 0 0","Trong đoạn."),test("2 1 0\n10000 -10000","2 1 1","Hai lệnh lớn."),test("2 10000 10000\n0 0","0 0 0","Không đếm lệnh 0 ở vách.")]
};
const lessons={TG104,DL112,DT131,MP119};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
