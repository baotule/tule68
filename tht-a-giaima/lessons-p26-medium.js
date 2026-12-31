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
function colorsSvg(M,K,cap,total,caption){let s=bg("Các màu · chưa nhóm nào đủ M",caption)+r(20,79,600,151,"#fff","#a9cfd8",15);const count=Math.min(K,5),palette=["#b7e6d4","#f8d799","#b9d9ed","#d9c6ec","#f1c2b5"];for(let j=0;j<count;j++){let x=37+j*115;s+=r(x,101,102,80,palette[j],"#b1c8c8",10)+t(x+51,122,"Màu "+(j+1),13)+t(x+51,155,cap??"—",26)+t(x+51,174,"vật",12)}s+=t(320,211,K>5?"Minh họa 5 trong "+K+" màu · mỗi màu cùng giới hạn":K+" màu · mỗi màu cùng giới hạn",13);return s+r(20,242,600,58,"#dff2e7","#add5bf",12)+t(38,264,"NHIỀU NHẤT CHƯA ĐỦ",13,"#47796c","start")+t(602,285,total??"—",28,"#1b7c6c","end")}
const DT143={
 metric:{key:"kq",label:"Số vật tối đa chưa đủ"},hook:"Giữ mỗi màu ở dưới M vật; tổng lớn nhất là khi mọi màu đạt M−1.",
 concept:[{title:"Màu nào cũng dưới M",text:"Muốn vẫn có thể chưa màu nào đủ M thì mỗi màu nhiều nhất M−1."},{title:"Cực đại",text:"Có K màu, mỗi màu đều có rất nhiều vật; có thể chọn đúng M−1 từ từng màu."},{title:"Không cộng thêm một",text:"Đề hỏi số lớn nhất vẫn chưa chắc đủ M, khác với số ít nhất bảo đảm đủ M."}],
 strategy:[{title:"Đọc hai số",formula:"M,K=map(int,input().split())",text:"M là số vật cần đạt cùng màu, K là số màu."},{title:"Giới hạn mỗi màu",formula:"moi_mau=M-1",text:"Nếu M=1 thì mỗi màu phải có 0 vật."},{title:"Nhân số màu",formula:"kq=moi_mau*K",text:"Đây là tổng lớn nhất còn có thể chưa màu nào đủ M."}],
 python:`M, K = map(int,input().split())
moi_mau = M - 1
kq = moi_mau * K
print(kq)`,
 parse(raw){let a=exact(raw,1)[0];if(a.length!==2||a.some(x=>x<1||x>1000))throw Error("M,K từ 1 đến 1000.");return a},
 trace([M,K]){let cap=null,total=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{M,K,...(cap===null?{}:{moi_mau:cap}),...(total===null?{}:{kq:total})},colorsSvg(M,K,cap,total,title)));add(1,"Đọc dữ liệu",K+" màu, mốc "+M+" vật.");cap=M-1;add(2,"Chọn giới hạn","Mỗi màu tối đa "+cap+" vật nếu chưa đủ M.");total=cap*K;add(3,"Cộng các màu",K+" nhóm, mỗi nhóm "+cap+" vật.");add(4,"In kết quả","Nhiều nhất "+total+" vật vẫn chưa chắc đủ M.");return {output:String(total),frames}},
 quiz:[quiz("M=2 thì mỗi màu tối đa bao nhiêu vật mà chưa đủ?",1,"M−1=1."),quiz("Có bao nhiêu màu?",3,"K=3."),quiz("Tổng lớn nhất vẫn chưa chắc?",3,"1×3=3.")],
 mistake:{wrong:"Cộng thêm 1 vào (M−1)×K.",why:"Kết quả khi cộng 1 là mốc chắc chắn có đủ M, không phải mốc còn có thể chưa đủ.",input:"2 3",wrongOutput:"4"},
 challenge:test("1000 1000","999000","999 vật mỗi màu, 1000 màu."),
 tests:[test("2 3","3","Ví dụ 1."),test("3 4","8","Ví dụ 2."),test("1 1","0","M=1."),test("1 1000","0","Không thể lấy vật nào."),test("2 1","1","Một màu."),test("3 1","2","Một màu."),test("1000 1","999","M max."),test("2 1000","1000","K max."),test("10 10","90","M−1=9."),test("1000 1000","999000","Hai cận trên.")]
};
function shelfSvg(a,i,g,caption){let s=bg("Thư viện · hai ngăn giữ thứ tự",caption)+r(20,78,600,163,"#fff","#a9cfd9",15);g.forEach((row,j)=>{let y=91+j*72,fill=j?"#f6e0b0":"#c4e9d9";s+=t(37,y+19,j?"LẺ":"CHẴN",13,"#537e87","start")+t(602,y+19,row.length+" cuốn",13,"#537e87","end")+path("M100 "+(y+60)+" H606","#709dab",3);let start=Math.max(0,row.length-7);row.slice(start).forEach((v,k)=>{let x=100+k*71;s+=`<g data-group="${j}" data-index="${start+k}" data-code="${v}">`+r(x,y+26,63,32,fill,"#a7c9ce",6)+t(x+31,y+47,v,String(v).length>5?12:16)+"</g>"});if(row.length>7)s+=t(38,y+45,"…",22);});return s+r(20,253,600,47,"#dff2e8","#aed4c0",11)+t(35,280,"Đã xếp "+(i===null?0:i+1)+" / "+a.length,15,"#477a6d","start")+t(603,281,i===null?"—":"Mã "+a[i],19,"#1d7c6d","end")}
const MP048={
 metric:{key:"da_xep",label:"Số sách đã xếp"},hook:"Đọc từng mã theo thứ tự, đưa vào ngăn chẵn hoặc ngăn lẻ mà không sắp xếp lại.",
 concept:[{title:"Chia hết cho 2",text:"Mã chẵn có dư 0 khi chia 2; mã lẻ có dư 1."},{title:"Hai danh sách",text:"Mỗi mã vào đúng một ngăn. Mã trùng nếu có vẫn là phần tử riêng, không bỏ."},{title:"Giữ thứ tự",text:"Duyệt từ trái sang phải, thêm vào cuối ngăn; không sort theo giá trị."}],
 strategy:[{title:"Đọc danh sách",formula:"a=list(map(int,input().split()))",text:"Đúng N mã, có cả chẵn và lẻ."},{title:"Phân loại",formula:"if x%2==0: ngan_chan.append(str(x))",text:"Ngược lại thêm vào ngan_le. Không đổi thứ tự."},{title:"In hai dòng",formula:'print(" ".join(ngan_chan)); print(" ".join(ngan_le))',text:"Dòng đầu chẵn, dòng hai lẻ, cách một dấu cách."}],
 python:`N = int(input())
a = list(map(int,input().split()))
ngan_chan = []
ngan_le = []
for x in a:
    if x % 2 == 0:
        ngan_chan.append(str(x))
    else:
        ngan_le.append(str(x))
print(" ".join(ngan_chan))
print(" ".join(ngan_le))`,
 parse(raw){let [h,a]=exact(raw,2);if(h.length!==1||h[0]<2||h[0]>10000||a.length!==h[0]||a.some(x=>x<1||x>1000000)||!a.some(x=>x%2===0)||!a.some(x=>x%2===1))throw Error("N 2–10000; đúng N mã 1–1000000, có cả chẵn và lẻ.");return a},
 trace(a){let i=null,g=[[],[]],frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N:a.length,i:i??"—",x:i===null?"—":a[i],da_xep:g[0].length+g[1].length,so_chan:g[0].length,so_le:g[1].length},shelfSvg(a,i,g,title)));add(2,"Đọc mã sách","Có "+a.length+" mã.");add(4,"Tạo hai ngăn","Hai ngăn rỗng.");let prev=-1;for(i=0;i<a.length;i++){let x=a[i];g[x%2].push(x);if(i<5||i>=a.length-3){let skip=i-prev-1;add(x%2===0?7:9,skip?"Gộp "+(skip+1)+" sách":"Xếp mã "+x,(skip?"Đã xếp đủ vị trí "+(prev+2)+" đến "+(i+1)+". ":"")+"Mã cuối vào ngăn "+(x%2?"lẻ":"chẵn")+".");prev=i;}}i=a.length-1;add(10,"In ngăn chẵn","Dòng một "+g[0].length+" mã.");add(11,"In ngăn lẻ","Dòng hai "+g[1].length+" mã.");return{output:g[0].join(" ")+"\n"+g[1].join(" "),frames}},
 quiz:[quiz("Mã 12 vào ngăn nào?","Chẵn","12 chia hết 2."),quiz("Có bao nhiêu mã chẵn?",3,"12,4,18."),quiz("Mã đầu tiên ở ngăn lẻ?",7,"7 đứng trước 9.")],
 mistake:{wrong:"Sắp xếp tăng dần các mã sau khi lọc.",why:"Phải giữ thứ tự xuất hiện.",input:"5\n12 7 4 9 18",wrongOutput:"4 12 18\n7 9"},
 challenge:test("6\n9 2 9 4 3 2","2 4 2\n9 9 3","Giữ cả mã lặp và thứ tự."),
 tests:[test("5\n12 7 4 9 18","12 4 18\n7 9","Ví dụ 1."),test("6\n3 8 15 20 11 6","8 20 6\n3 15 11","Ví dụ 2."),test("2\n1 2","2\n1","N nhỏ nhất."),test("2\n2 1","2\n1","Đảo vị trí."),test("4\n8 6 4 1","8 6 4\n1","Nhiều chẵn."),test("4\n7 5 3 2","2\n7 5 3","Nhiều lẻ."),test("4\n1000000 999999 2 1","1000000 2\n999999 1","Giá trị max."),test("3\n4 1 4","4 4\n1","Mã trùng."),test("3\n3 2 3","2\n3 3","Mã lẻ trùng."),test("6\n9 2 9 4 3 2","2 4 2\n9 9 3","Thử thách.")]
};
function honeySvg(S,k,tong,caption){let s=bg("Tổ ong · thêm vòng từ tâm",caption)+r(20,78,384,223,"#fff","#a8ccda",15);let show=k===null?0:Math.min(k,4),R=16;for(let q=-(show-1);q<=show-1;q++)for(let r0=-(show-1);r0<=show-1;r0++){let ring=Math.max(Math.abs(q),Math.abs(r0),Math.abs(q+r0))+1;if(ring>show)continue;let x=212+Math.sqrt(3)*R*(q+r0/2),y=176+1.5*R*r0;let pts=Array.from({length:6},(_,j)=>{let ang=(60*j-30)*Math.PI/180;return (x+R*.96*Math.cos(ang)).toFixed(2)+","+(y+R*.96*Math.sin(ang)).toFixed(2)}).join(" ");s+=`<polygon data-ring="${ring}" points="${pts}" fill="${ring===show?"#efcb78":"#f6e5b7"}" stroke="#cba85e" stroke-width="1.0"/>`;}s+=t(212,287,k===null?"Chưa xây":k>4?"Minh họa 4 bậc trong "+k:"Hiện đủ "+k+" bậc",13);s+=r(418,78,202,223,"#e0f3e7","#aad5c0",15)+t(519,105,"MỤC TIÊU",12)+t(519,136,S,24,"#287e73")+t(519,168,"BẬC HIỆN TẠI",12)+t(519,194,k??"—",24)+t(519,226,"TỔNG Ô THẬT",12)+t(519,257,tong??"—",23,"#167e6b")+t(519,284,tong===null?"Chưa tính":tong>=S?"Đủ ngưỡng":"Chưa đủ",14);return s}
const LH240={
 metric:{key:"tong",label:"Tổng số ô đã xây"},hook:"Từ một ô ở tâm, thêm từng vành; dừng ở bậc đầu tiên đủ số ô S.",
 concept:[{title:"Bậc 1",text:"Chỉ một ô ở tâm."},{title:"Mỗi vành",text:"Theo quy tắc đề, bậc k>1 thêm 6(k−1) ô: 6,12,18,… Không nhầm tổng số ô với số ô mới."},{title:"Ngưỡng nhỏ nhất",text:"Tổng tăng dần, nên bậc đầu tiên đạt tổng≥S chính là nhỏ nhất."}],
 strategy:[{title:"Bắt đầu ở tâm",formula:"k=1; tong=1",text:"S=1 dừng ngay."},{title:"Mở vành",formula:"k=k+1; tong=tong+6*(k-1)",text:"Chỉ mở thêm khi tong<S."},{title:"In bậc",formula:"print(k)",text:"Không in tổng ô. S=1000000 cần bậc 578."}],
 python:`S = int(input())
k = 1
tong = 1
while tong < S:
    k = k + 1
    tong = tong + 6 * (k - 1)
print(k)`,
 parse(raw){let a=exact(raw,1)[0];if(a.length!==1||a[0]<1||a[0]>1000000)throw Error("S từ 1 đến 1000000.");return a[0]},
 trace(S){let k=null,tong=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{S,...(k===null?{}:{k}),...(tong===null?{}:{tong})},honeySvg(S,k,tong,title)));add(1,"Đọc ngưỡng","Cần ít nhất "+S+" ô.");k=1;tong=1;add(3,"Ô tâm","Bậc 1 có đúng một ô.");let prev=1;while(tong<S){k++;let inc=6*(k-1);tong+=inc;if(k<=5||tong>=S){let skip=k-prev-1;add(6,skip?"Gộp "+(skip+1)+" vành":"Xây bậc "+k,(skip?"Đã xây đủ các vành từ "+(prev+1)+" đến "+k+". ":"")+"Vành cuối thêm "+inc+" ô; tổng "+tong+".");prev=k;}}add(7,"In bậc nhỏ nhất","Bậc "+k+" đạt ngưỡng; bậc trước chưa đạt nếu có.");return{output:String(k),frames}},
 quiz:[quiz("Bậc 1 có bao nhiêu ô?",1,"Ô tâm duy nhất."),quiz("Với S=1, có cần thêm vành không?","Không","Đã đủ ngưỡng."),quiz("Bậc cần in?",1,"Bậc đầu tiên đủ một ô.")],
 mistake:{wrong:"Dùng while tong<=S.",why:"Khi tổng vừa đủ S thì phải dừng, không xây thêm.",input:"7",wrongOutput:"3"},
 challenge:test("1000000","578","Bậc 577 có 997057 ô; bậc 578 có 1000519 ô."),
 tests:[test("1","1","Ví dụ 1."),test("2","2","Ví dụ 2."),test("7","2","Vừa đủ bậc 2."),test("8","3","Cần bậc 3."),test("19","3","Vừa đủ."),test("20","4","Cần bậc 4."),test("37","4","Vừa đủ."),test("38","5","Cần bậc 5."),test("997057","577","Ngưỡng cận trên bậc 577."),test("997058","578","Thêm vành."),test("1000000","578","S max.")]
};
function roadSvg(g,c,i,start,tank,total,caption){let s=bg("Vòng trạm · ứng viên xuất phát",caption)+r(20,78,600,168,"#fff","#a9cdd9",15);let left=i===null?0:Math.max(0,Math.min(i-3,g.length-7)),end=Math.min(g.length,left+7);s+=path("M35 155 H605","#81a7b4",4);for(let j=left;j<end;j++){let x=35+(j-left)*81,active=j===i,sel=j===start;s+=`<g data-index="${j}" data-gas="${g[j]}" data-cost="${c[j]}">`+r(x,113,72,75,sel?"#addfca":active?"#f7dfae":"#dceaf2",sel?"#1e8a78":"#a7c5d1",9)+t(x+36,133,"Trạm "+(j+1),12)+t(x+36,154,"+"+g[j],String(g[j]).length>4?13:16)+t(x+36,177,"−"+c[j],String(c[j]).length>4?13:16)+t(x+36,210,sel?"Ứng viên":active?"Đang xét":"",11)+"</g>"}s+=t(320,234,"Hiện trạm "+(left+1)+"–"+end+" / "+g.length+" · trạm cuối nối về trạm 1",12);return s+r(20,257,293,43,"#e2f0f5","#a9cbda",10)+t(34,283,"TANK ĐOẠN",12,"#527989","start")+t(297,285,tank??"—",24,"#287e83","end")+r(327,257,293,43,"#dff2e6","#acd3be",10)+t(342,283,"TỔNG CHÊNH LỆCH",12,"#48796d","start")+t(604,285,total??"—",23,"#1d7d6b","end")}
const TU113={
 metric:{key:"tank",label:"Điện tích lũy ứng viên"},hook:"Thử từ trạm nhỏ nhất, nếu điện âm thì loại cả đoạn vừa thất bại và thử trạm kế tiếp.",
 concept:[{title:"Chênh lệch",text:"Đến trạm i nhận gas[i], đi tiếp tốn cost[i]; diff=gas[i]−cost[i]. Điện tích lũy phải không âm."},{title:"Loại cả đoạn",text:"Nếu từ start đến i vừa âm lần đầu, mọi tổng trước i trong đoạn không âm. Bắt đầu muộn hơn trong đoạn chỉ bỏ phần tổng không âm, nên đến i vẫn âm."},{title:"Ứng viên nhỏ nhất",text:"Chỉ loại khi tank<0, không loại tank=0. Tổng cả vòng không âm. Ứng viên cuối ngay sau điểm thấp nhất đầu tiên của tổng tiền tố; đi vòng từ đó không âm, các ứng viên trước đã bị loại."}],
 strategy:[{title:"Tích lũy",formula:"diff=gas[i]-cost[i]; tank+=diff; total+=diff",text:"Duyệt từ trạm đầu đến cuối một lần."},{title:"Đặt lại ứng viên",formula:"if tank<0: start=i+1; tank=0",text:"Loại các trạm start..i, bắt đầu thử từ trạm sau."},{title:"In mã 1-based",formula:"print(start+1,total)",text:"Ứng viên nhỏ nhất hợp lệ và điện dư sau cả vòng là total."}],
 python:`N = int(input())
gas = list(map(int,input().split()))
cost = list(map(int,input().split()))
start = 0
tank = 0
total = 0
for i in range(N):
    diff = gas[i] - cost[i]
    total = total + diff
    tank = tank + diff
    if tank < 0:
        start = i + 1
        tank = 0
print(start + 1, total)`,
 parse(raw){let [h,g,c]=exact(raw,3);if(h.length!==1||h[0]<1||h[0]>50000||g.length!==h[0]||c.length!==h[0]||[...g,...c].some(x=>x>10000)||g.reduce((a,b)=>a+b,0)<c.reduce((a,b)=>a+b,0))throw Error("N 1–50000, đúng N gas/cost 0–10000; tổng gas không nhỏ hơn cost.");return {g,c}},
 trace({g,c}){let i=null,start=null,tank=null,total=null,diff=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N:g.length,i:i??"—",...(start===null?{}:{start,ung_vien:start+1}),...(tank===null?{}:{tank}),...(total===null?{}:{total}),...(diff===null?{}:{diff})},roadSvg(g,c,i,start,tank,total,title)));add(3,"Đọc các trạm","Có "+g.length+" trạm.");start=tank=total=0;add(6,"Thử trạm 1","Bình điện ban đầu 0.");let prev=-1;for(i=0;i<g.length;i++){diff=g[i]-c[i];tank+=diff;total+=diff;let fail=tank<0,old=start,before=tank;let show=i<5||i>=g.length-3,skip=i-prev-1;if(fail){start=i+1;tank=0;}if(show){add(fail?13:10,skip?"Gộp "+(skip+1)+" trạm":"Xét trạm "+(i+1),(skip?"Đã xử lý đủ trạm "+(prev+2)+" đến "+(i+1)+". ":"")+(fail?"Điện "+before+" âm, loại trạm "+(old+1)+" đến "+(i+1)+", thử tiếp từ "+(start+1)+".":"Điện "+tank+" không âm, giữ ứng viên "+(start+1)+".")+" Tổng chênh lệch "+total+".");prev=i;}}i=g.length-1;add(14,"In trạm nhỏ nhất","Trạm "+(start+1)+" hợp lệ, dư "+total+" điện.");return{output:(start+1)+" "+total,frames}},
 quiz:[quiz("Từ trạm 1, nạp 1 và tốn 3, chênh lệch?",-2,"1−3=−2, không thể."),quiz("Trạm xuất phát nhỏ nhất hợp lệ?",4,"Trạm 1,2,3 đều thất bại."),quiz("Điện dư sau cả vòng?",0,"Tổng gas bằng tổng cost.")],
 mistake:{wrong:"Đặt lại ứng viên khi tank<=0.",why:"Điện bằng 0 vẫn đi đến trạm kế tiếp được. Không được loại ứng viên hợp lệ nhỏ nhất.",input:"3\n1 1 1\n1 1 1",wrongOutput:"4 0"},
 challenge:test("4\n0 0 0 6\n1 2 3 0","4 0","Chỉ trạm cuối cung cấp điện; đủ quay vòng."),
 tests:[test("5\n1 2 3 4 5\n3 4 5 1 2","4 0","Ví dụ 1."),test("4\n2 5 1 4\n4 2 3 1","2 2","Ví dụ 2."),test("1\n0\n0","1 0","Một trạm rỗng."),test("1\n5\n2","1 3","Một trạm dư."),test("3\n1 1 1\n1 1 1","1 0","Mọi trạm hợp lệ, chọn nhỏ nhất."),test("2\n0 1\n1 0","2 0","Chỉ trạm cuối."),test("2\n1 0\n0 1","1 0","Trạm đầu."),test("3\n3 0 0\n1 1 1","1 0","Đủ điện đúng."),test("4\n0 0 0 6\n1 2 3 0","4 0","Ứng viên cuối."),test("3\n10000 10000 10000\n0 0 0","1 30000","Dư tối đa.")]
};
const lessons={DT143,MP048,LH240,TU113};if(typeof module==="object"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis)
