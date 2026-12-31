/* Trang 17: năm bài nguyên văn nguồn Bảng A; mã Python tiểu học. */
(function(root){
"use strict";
const P={ink:"#18384e",blue:"#2867af",teal:"#14776c",gold:"#a26922",red:"#a84250",violet:"#72569f",muted:"#547184"};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"})[c]);
const t=(x,y,v,size=16,c=P.ink,anchor="start",weight=700)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${c}" text-anchor="${anchor}" font-weight="${weight}">${esc(v)}</text>`;
const r=(x,y,w,h,fill,stroke="none",rx=10)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="1.2" rx="${rx}"/>`;
const circ=(x,y,d,fill,stroke="none")=>`<circle cx="${x}" cy="${y}" r="${d}" fill="${fill}" stroke="${stroke}"/>`;
const path=(d,c,w=2)=>`<path d="${d}" class="cross-highlight" data-draw="true" pathLength="1" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars:{...vars},svg});
const test=(input,output,why)=>({input,output,why});
const item=(title,text)=>({title,text}),strat=(title,formula,text)=>({title,formula,text}),quiz=(prompt,answer,why)=>({prompt,answer:String(answer),why});
const shell=(title,sub,c)=>r(1,1,638,318,"#edf6fa","#bdd5e5",24)+r(24,18,7,30,c,"none",4)+t(44,39,title,19,c)+t(44,57,sub,12,P.muted);
const chip=(x,w,label,value,c)=>r(x,70,w,46,"#fff","#bfd8e5",11)+t(x+10,86,label,11,P.muted)+t(x+10,106,value,String(value).length>12?14:19,c);
const pane=()=>r(24,127,592,140,"#fff","#c4dce6",14);
const foot=(s,c)=>r(24,278,592,27,"#fff","#c4dce6",9)+t(320,296,s,12,c,"middle");
const lines=(s,n)=>{if(typeof s!=="string")throw Error("Dữ liệu phải là văn bản.");const a=s.replace(/(?:\r\n|\n|\r)$/,"").split(/\r\n|\r|\n/);if(a.length!==n)throw Error("Cần đúng "+n+" dòng.");return a;};
const tokens=(s,n)=>{const a=s.trim().split(/\s+/);if(a.length!==n)throw Error("Cần đúng "+n+" số.");return a;};
const num=(s,min,max)=>{if(!/^\d+$/.test(s)||!Number.isSafeInteger(+s)||+s<min||+s>max)throw Error("Số nguyên phải trong khoảng "+min+" đến "+max+".");return +s;};
const inputList=(s,minN,maxN,minV,maxV)=>{const a=lines(s,2),n=num(tokens(a[0],1)[0],minN,maxN);return [n,tokens(a[1],n).map(x=>num(x,minV,maxV))];};
const show=(i,n)=>n<=10||i<4||i>=n-3;
const samples=(n,i)=>n<=7?Array.from({length:n},(_,j)=>j):[...new Set([0,1,Math.max(0,i-1),i,Math.min(n-1,i+1),n-2,n-1])].filter(j=>j>=0&&j<n).sort((a,b)=>a-b);
function sqScene(d,i,dem,root,found,done,skip=0){
 const [n,a]=d,ix=samples(n,i),step=550/ix.length;let s=shell("THẺ SỐ · XẾP SỎI VUÔNG","Một số chính phương xếp đầy một hình vuông.",P.blue)+chip(24,180,"SỐ THẺ",n,P.blue)+chip(215,180,"ĐANG XÉT",i<0?"—":a[i],P.gold)+chip(406,210,"SỐ THẺ ĐẠT",dem,P.teal)+pane();
 ix.forEach((j,k)=>{let x=45+step*(k+.5);s+=r(x-step*.42,145,step*.84,40,j===i?"#daeafa":"#eaf2f7",j===i?P.blue:"#bfd8e5",7)+t(x,161,"#"+(j+1),9,P.muted,"middle")+t(x,177,a[j],a[j]>=100000?10:13,P.ink,"middle");if(k&&j-ix[k-1]>1)s+=t(x-step/2,192,"…",10,P.muted,"middle");});
 if(root!==null){let z=Math.min(root,9),unit=7.5;for(let y=0;y<z;y++)for(let x=0;x<z;x++)s+=circ(65+x*unit,195+y*unit,2.6,found?P.teal:P.gold);
 s+=t(175,221,root+" × "+root+" = "+root*root,15,P.ink)+t(175,245,found?"XẾP VỪA HÌNH VUÔNG":"KHÔNG XẾP VỪA",13,found?P.teal:P.red);
 if(root>9)s+=t(175,258,"Hình thu gọn; cạnh thật ghi ở trên.",10,P.muted);}
 return s+foot(skip?"Đã kiểm "+skip+" thẻ ở giữa (gộp).":done?"Đã xét "+done+"/"+n+" thẻ.": "Chuẩn bị kiểm từng thẻ.",P.blue);
}
const DL067={
 metric:{key:"dem",label:"Số thẻ chính phương"},hook:"Thẻ 9 xếp thành 3 hàng, mỗi hàng 3 viên; thẻ 7 thì không.",
 concept:[item("Hình vuông","Số chính phương có dạng k × k với k nguyên dương."),item("Bảng tối đa 1000","Kích thước nguồn ≤ 1.000.000 nên 1000 × 1000 là mốc cuối."),item("Đánh dấu","Mỗi thẻ hợp lệ được đếm đúng một lần, kể cả các thẻ trùng số.")],
 strategy:[strat("Tạo bảng","vuong[k * k] = True","Đánh dấu 1000 số chính phương vào bảng đúng/sai."),strat("Kiểm từng thẻ","if vuong[x]:","Tra cứu thẻ x; không cần thử 1000 lần cho mỗi thẻ."),strat("Đếm","dem += 1","Cộng đúng một khi bảng đánh dấu, rồi in kết quả.")],
 python:"n = int(input())\na = list(map(int, input().split()))\nvuong = [False] * 1000001\nfor k in range(1, 1001):\n    vuong[k * k] = True\ndem = 0\nfor x in a:\n    if vuong[x]:\n        dem += 1\nprint(dem)",
 parse(s){return inputList(s,1,100000,1,1000000);},
 trace(d){const[n,a]=d;let sq=new Uint8Array(1000001);for(let k=1;k<=1000;k++)sq[k*k]=1;let dem=0,prev=0,F=[frame(2,"Đọc thẻ","Có "+n+" số.",{n,dem},sqScene(d,-1,dem,null,false,0)),frame(5,"Đánh dấu 1000 hình vuông","Các số k × k với k từ 1 đến 1000.",{n,dem},sqScene(d,-1,dem,null,false,0))];for(let i=0;i<n;i++){let x=a[i],yes=!!sq[x];if(yes)dem++;if(show(i,n)){let k=Math.floor(Math.sqrt(x)),skip=i-prev;F.push(frame(yes?9:8,"Thẻ "+(i+1), (skip?"Đã kiểm "+skip+" thẻ giữa. ":"")+x+(yes?" là":" không là")+" số chính phương.",{n,i,x,dem,k,found:yes},sqScene(d,i,dem,k,yes,i+1,skip)));prev=i+1;}}let output=String(dem);F.push(frame(10,"In số thẻ đạt",output,{n,dem,output},sqScene(d,n-1,dem,null,false,n)));return {output,frames:F};},
 quiz:[quiz("4 có xếp đủ hình vuông không? Gõ YES hoặc NO.","YES","2 × 2 = 4."),quiz("Cạnh hình vuông 16 viên?",4,"4 × 4 =16."),quiz("Ví dụ 1 có bao nhiêu thẻ đạt?",3,"4, 9, 16.")],
 mistake:{wrong:"Chỉ kiểm số chẵn.",why:"9 và 25 là chính phương lẻ; 12 chẵn nhưng không là chính phương.",input:"3\n9 12 25",wrongOutput:"1"},
 challenge:test("5\n1 1 49 50 100","4","Hai thẻ 1, 49 và 100 đều đạt."),
 tests:[test("6\n4 7 9 12 16 20","3","Ví dụ 1."),test("5\n1 2 3 25 30","2","Ví dụ 2."),test("1\n1","1","Hình vuông đơn vị."),test("1\n2","0","Không đủ hình."),test("1\n1000000","1","Cạnh 1000."),test("1\n999999","0","Ngay dưới mốc."),test("3\n49 49 49","3","Đếm lặp."),test("4\n2 3 5 6","0","Không thẻ nào đạt."),test("4\n81 82 100 101","2","Hai thẻ đạt."),test("3\n998001 999000 1000000","2","Cạnh 999 và 1000.")]
};
function handshake(d,i,da_co,tong,skip=0){const[n,a]=d,ix=samples(n,i),step=550/ix.length;let s=shell("GIAO LƯU · BẮT TAY KHÁC ĐỘI","Đội mới bắt tay với tất cả người ở các đội trước.",P.teal)+chip(24,180,"SỐ ĐỘI",n,P.blue)+chip(215,180,"ĐÃ CÓ NGƯỜI",da_co,P.gold)+chip(406,210,"TỔNG BẮT TAY",tong,P.teal)+pane();
 ix.forEach((j,k)=>{let x=45+step*(k+.5);s+=r(x-step*.39,165,step*.78,65,j===i?"#c9eee7":j<i?"#e5eef9":"#f0f2f4",j===i?P.teal:"#b6d3df",8)+t(x,180,"Đội "+(j+1),10,P.muted,"middle")+circ(x,195,6,j===i?P.teal:P.blue)+path("M "+(x-9)+" 213 Q "+x+" 198 "+(x+9)+" 213",j===i?P.teal:P.blue)+t(x,225,a[j],11,P.ink,"middle");if(k&&j-ix[k-1]>1)s+=t(x-step/2,240,"…",10,P.muted,"middle");if(j<i&&i>=0&&ix.includes(i)){let y=45+step*(ix.indexOf(i)+.5);s+=path("M "+x+" 162 Q "+((x+y)/2)+" 132 "+y+" 162","#8eb9c5",1.6);}});
 if(i>=0)s+=t(320,255,"Đội "+(i+1)+": "+a[i]+" × "+(da_co-a[i])+" = "+(a[i]*(da_co-a[i])),13,P.ink,"middle");
 return s+foot(skip?"Đã tính "+skip+" đội ở giữa (gộp).":i>=0?"Đã xử lý "+(i+1)+"/"+n+" đội.":"Đội đầu tiên chưa có ai khác đội để bắt tay.",P.teal);}
const DT103={
 metric:{key:"tong",label:"Lượt bắt tay"},hook:"Đội mới gặp mọi người ở các đội đã tới, không đếm lại những cái bắt tay cũ.",
 concept:[item("Khác đội","Mỗi học sinh đội mới bắt tay một lần với mỗi người ở các đội trước."),item("Nhân để đếm","Nếu đã có p người và đội mới có x người, thêm p × x lượt."),item("Không trùng","Đếm mỗi cặp khi đội đến sau xuất hiện, không đếm lần nữa.")],
 strategy:[strat("Khởi tạo","da_co = 0; tong = 0","Ban đầu chưa có ai."),strat("Đón đội mới","tong += x * da_co","Cộng lượt của đội mới với người đã có."),strat("Cập nhật","da_co += x","Ghi thêm người đội mới trước khi xử lý đội kế tiếp.")],
 python:"n = int(input())\na = list(map(int, input().split()))\nda_co = 0\ntong = 0\nfor x in a:\n    tong += x * da_co\n    da_co += x\nprint(tong)",
 parse(s){return inputList(s,2,50000,1,1000);},
 trace(d){const[n,a]=d;let da_co=0,tong=0,prev=0,F=[frame(2,"Đọc đội","Có "+n+" đội.",{n,tong,da_co},handshake(d,-1,0,0)),frame(4,"Khởi tạo","Chưa có người, chưa có lượt.",{n,tong,da_co},handshake(d,-1,0,0))];for(let i=0;i<n;i++){let x=a[i],them=x*da_co;tong+=them;da_co+=x;if(show(i,n)){let skip=i-prev;F.push(frame(7,"Đón đội "+(i+1),(skip?"Đã tính "+skip+" đội giữa. ":"")+"Thêm "+them+" lượt, tổng "+tong+".",{n,i,x,them,da_co,tong},handshake(d,i,da_co,tong,skip)));prev=i+1;}}let output=String(tong);F.push(frame(8,"In số lượt",output,{n,da_co,tong,output},handshake(d,n-1,da_co,tong)));return{output,frames:F};},
 quiz:[quiz("Đội đầu 2 người có bắt tay với nhau không?","NO","Chỉ bắt tay khác đội."),quiz("Đội 3 người gặp đội 2 người, thêm bao nhiêu?",6,"3 × 2."),quiz("Ví dụ 1 tổng số lượt?",26,"6 + (2+3)×4.")],
 mistake:{wrong:"Đếm cả hai chiều bắt tay.",why:"Một cặp người chỉ bắt tay đúng một lần.",input:"2\n2 3",wrongOutput:"12"},
 challenge:test("3\n1 2 5","17","1×2 + 1×5 + 2×5."),
 tests:[test("3\n2 3 4","26","Ví dụ 1."),test("4\n5 5 5 5","150","Ví dụ 2."),test("2\n1 1","1","Hai người."),test("2\n1000 1000","1000000","Hai đội lớn."),test("3\n1 1 1","3","Ba cặp."),test("4\n1 2 3 4","35","Khác số người."),test("3\n1000 1 1000","1002000","Đội nhỏ giữa."),test("2\n1 1000","1000","Đội không đều."),test("5\n1 1 1 1 1","10","Năm đội."),test("3\n2 2 2","12","Ba nhóm đều.")]
};
function score(d,aSum,bSum,phase,win="—"){let [a,b]=d,s=shell("CHUNG KẾT · BA VÒNG","So tổng điểm trước; hòa tổng mới xét vòng 3.",P.violet)+chip(24,180,"SAO MAI",aSum??"—",P.blue)+chip(215,180,"BÌNH MINH",bSum??"—",P.gold)+chip(406,210,"KẾT QUẢ",win,P.teal)+pane();let max=Math.max(1,...a,...b);
 for(let i=0;i<3;i++){let x=64+i*185;let ha=55*a[i]/max,hb=55*b[i]/max;s+=r(x,239-ha,50,ha,"#66b3dd",phase===3&&i===2?P.blue:"none",4)+r(x+60,239-hb,50,hb,"#edba66",phase===3&&i===2?P.gold:"none",4)+t(x+25,231-ha,a[i],13,P.blue,"middle")+t(x+85,231-hb,b[i],13,P.gold,"middle")+t(x+55,258,"Vòng "+(i+1),11,P.muted,"middle");if(phase===3&&i===2)s+=path("M "+x+" 151 H "+(x+110),P.violet);}
 return s+foot(phase===3?"Tổng bằng nhau: chỉ so điểm vòng 3.":phase===2?"So hai tổng; không ưu tiên vòng 3 nếu tổng khác nhau.":phase===4?"Kết quả: "+win:"Hai đội có đúng ba vòng.",P.violet);}
const MP043={
 metric:{key:"sa",label:"Tổng điểm Sao Mai"},hook:"Ai có tổng cao hơn thắng; vòng cuối chỉ phá hòa khi hai tổng bằng nhau.",
 concept:[item("Tổng ba vòng","Cộng đúng ba điểm mỗi đội."),item("Phá hòa","Chỉ xét vòng thứ ba nếu hai tổng bằng nhau."),item("Hòa hoàn toàn","Tổng và điểm vòng ba cùng bằng thì in HOA.")],
 strategy:[strat("Cộng","sa = sum(a); sb = sum(b)","Tính tổng mỗi đội."),strat("So sánh","sa > sb or (sa == sb and a[2] > b[2])","Sao Mai thắng nếu tổng cao hơn hoặc hòa tổng nhưng vòng cuối cao hơn."),strat("In kết quả","print(ket_qua)","Tương tự Bình Minh; nếu không bên nào hơn thì hòa.")],
 python:"a = list(map(int, input().split()))\nb = list(map(int, input().split()))\nsa = sum(a)\nsb = sum(b)\nif sa > sb or (sa == sb and a[2] > b[2]):\n    ket_qua = 'SAO MAI'\nelif sb > sa or (sa == sb and b[2] > a[2]):\n    ket_qua = 'BINH MINH'\nelse:\n    ket_qua = 'HOA'\nprint(ket_qua)",
 parse(s){return lines(s,2).map(x=>tokens(x,3).map(v=>num(v,0,10000)));},
 trace(d){let[a,b]=d,sa=a.reduce((x,y)=>x+y,0),sb=b.reduce((x,y)=>x+y,0),ket_qua=sa>sb||(sa===sb&&a[2]>b[2])?"SAO MAI":sb>sa||(sa===sb&&b[2]>a[2])?"BINH MINH":"HOA";let F=[frame(2,"Đọc ba vòng","Ghi điểm từng đội.",{},score(d,null,null,0)),frame(4,"Cộng điểm","Sao Mai "+sa+", Bình Minh "+sb+".",{sa,sb},score(d,sa,sb,2))];if(sa===sb)F.push(frame(5,"Xét vòng ba","Tổng hòa, so "+a[2]+" với "+b[2]+".",{sa,sb,a3:a[2],b3:b[2]},score(d,sa,sb,3)));F.push(frame(ket_qua==="SAO MAI"?6:ket_qua==="BINH MINH"?8:10,"Chọn kết quả",ket_qua,{sa,sb,ket_qua},score(d,sa,sb,4,ket_qua)),frame(11,"In kết quả",ket_qua,{sa,sb,ket_qua,output:ket_qua},score(d,sa,sb,4,ket_qua)));return{output:ket_qua,frames:F};},
 quiz:[quiz("Ví dụ 1, tổng Sao Mai?",53,"15+20+18."),quiz("Tổng Bình Minh?",53,"12+22+19."),quiz("Ví dụ 1 đội nào thắng?","BINH MINH","Vòng ba 19 > 18.")],
 mistake:{wrong:"Luôn chọn đội có điểm vòng ba lớn hơn.",why:"Tổng điểm là ưu tiên thứ nhất.",input:"10 10 0\n0 0 9",wrongOutput:"BINH MINH"},
 challenge:test("6 5 8\n4 5 10","BINH MINH","Tổng 19 hòa, 10 > 8."),
 tests:[test("15 20 18\n12 22 19","BINH MINH","Ví dụ 1."),test("25 14 16\n18 17 15","SAO MAI","Ví dụ 2."),test("0 0 0\n0 0 0","HOA","Không điểm."),test("1 1 1\n1 1 1","HOA","Bằng hết."),test("3 2 1\n2 3 1","HOA","Tổng và vòng cuối bằng."),test("0 0 3\n1 1 1","SAO MAI","Hòa tổng, Sao Mai cao vòng cuối."),test("1 1 1\n0 0 3","BINH MINH","Hòa tổng, Bình Minh cao vòng cuối."),test("10 10 0\n0 0 9","SAO MAI","Tổng quyết định."),test("0 0 5\n10 10 0","BINH MINH","Tổng quyết định."),test("10000 10000 10000\n10000 10000 9999","SAO MAI","Điểm tối đa.")]
};
function triangles(d,aCount,bCount,hieu){let[a,b]=d,s=shell("HAI TAM GIÁC · ĐẾM Ô","Mỗi tam giác có các hàng dài 1, 2, …, K.",P.gold)+chip(24,180,"Ô TAM GIÁC A",aCount??"—",P.blue)+chip(215,180,"Ô TAM GIÁC B",bCount??"—",P.gold)+chip(406,210,"HIỆU KHÔNG ÂM",hieu??"—",P.teal)+pane();
 [[a,55,P.blue,"A"],[b,354,P.gold,"B"]].forEach(([n,x,c,lab])=>{let k=Math.min(n,9),u=10;for(let i=0;i<k;i++)for(let j=0;j<=i;j++)s+=r(x+j*u,153+i*u,u-1,u-1,c,"none",1.5);s+=t(x+108,178,"Cạnh "+lab+" = "+n,15,c)+t(x+108,201,n>9?"Hình rút gọn":"Đủ mọi ô",11,P.muted)+t(x+108,225,"1 + … + "+n,12,P.ink);});
 return s+foot(hieu==null?"Cộng các hàng, rồi lấy số lớn trừ số nhỏ.":"Hiệu số ô bằng "+hieu+".",P.gold);}
const LH210={
 metric:{key:"hieu",label:"Hiệu số ô"},hook:"Hai hình tam giác bậc thang có số ô khác nhau; lấy hiệu không âm.",
 concept:[item("Các hàng","Hình cạnh K có hàng 1 ô, hàng 2 ô, …, hàng K ô."),item("Ghép đôi","Hai hình cùng cạnh K ghép thành hình chữ nhật K × (K+1), nên một hình có nửa số ô."),item("Hiệu không âm","Lấy số lớn trừ số bé, không phụ thuộc thứ tự nhập.")],
 strategy:[strat("Đếm hình A","a * (a + 1) // 2","Số ô của tam giác A."),strat("Đếm hình B","b * (b + 1) // 2","Tương tự tam giác B."),strat("Lấy hiệu","abs(sa - sb)","Trị tuyệt đối cho hiệu không âm.")],
 python:"a = int(input())\nb = int(input())\nsa = a * (a + 1) // 2\nsb = b * (b + 1) // 2\nhieu = abs(sa - sb)\nprint(hieu)",
 parse(s){return lines(s,2).map(x=>num(tokens(x,1)[0],1,500));},
 trace(d){let[a,b]=d,sa=a*(a+1)/2,sb=b*(b+1)/2,hieu=Math.abs(sa-sb),output=String(hieu);return{output,frames:[frame(2,"Đọc hai cạnh","A="+a+", B="+b,{},triangles(d,null,null,null)),frame(3,"Đếm tam giác A","Có "+sa+" ô.",{sa},triangles(d,sa,null,null)),frame(4,"Đếm tam giác B","Có "+sb+" ô.",{sa,sb},triangles(d,sa,sb,null)),frame(5,"Hiệu không âm",String(hieu),{sa,sb,hieu},triangles(d,sa,sb,hieu)),frame(6,"In hiệu",output,{sa,sb,hieu,output},triangles(d,sa,sb,hieu))]};},
 quiz:[quiz("Cạnh 1 có bao nhiêu ô?",1,"Hàng duy nhất 1 ô."),quiz("Cạnh 2 có bao nhiêu ô?",3,"1+2."),quiz("Hiệu hai hình đó?",2,"3−1.")],
 mistake:{wrong:"Lấy A trừ B rồi mới tính tam giác.",why:"Phải đếm ô riêng từng hình rồi lấy hiệu.",input:"3\n1",wrongOutput:"3"},
 challenge:test("4\n2","7","10−3=7."),
 tests:[test("1\n2","2","Ví dụ 1."),test("3\n1","5","Ví dụ 2."),test("1\n1","0","Bằng nhau."),test("2\n1","2","Đổi thứ tự."),test("3\n2","3","6−3."),test("5\n4","5","15−10."),test("500\n500","0","Hai hình tối đa."),test("500\n1","125249","125250−1."),test("1\n500","125249","Đảo thứ tự."),test("499\n500","500","Chênh hàng cuối.")]
};
function cash(d,count,remaining,i=-1,output=null){let s=shell("QUẦY ĐỔI PHIẾU · ÍT TỜ NHẤT","Đổi từ mệnh giá lớn đến nhỏ, giữ phần dư.",P.teal)+chip(24,180,"ĐIỂM BAN ĐẦU",d,P.blue)+chip(215,180,"ĐIỂM CÒN LẠI",remaining,P.gold)+chip(406,210,"SỐ TỜ ĐÃ LẤY",count.reduce((x,y)=>x+y,0),P.teal)+pane();[50,20,10,1].forEach((v,j)=>{let x=39+j*144,c=[P.teal,P.blue,P.gold,P.violet][j];s+=r(x,151,131,78,j===i?"#d6efeb":"#edf3f8",j===i?c:"#b5d2de",8)+r(x+7,157,117,65,"none",c,7)+circ(x+65,185,17,"#fff",c)+t(x+65,190,v,15,c,"middle")+t(x+65,246,"Số tờ: "+count[j],12,c,"middle");if(j===i)s+=path("M "+(x+16)+" 217 H "+(x+115),c);});return s+foot(output?"Đã đủ "+d+" điểm; in tổng và số tờ từng loại.":i<0?"Bốn loại phiếu: 50, 20, 10, 1.":"Chọn tờ "+[50,20,10,1][i]+" điểm, còn dư "+remaining+".",P.teal);}
const TU091={
 metric:{key:"tong",label:"Tổng số tờ"},hook:"Dùng phiếu lớn trước để giảm số tờ; phần lẻ cuối cùng dùng phiếu 1.",
 concept:[item("Đổi đủ S","Mỗi mệnh giá có số lượng không hạn chế."),item("Vì sao tối ưu","Mười tờ 1 đổi lấy một tờ 10; hai tờ 10 đổi lấy 20; ba tờ 20 đổi thành 50+10; hai tờ 20 và một tờ 10 đổi lấy 50. Sau các đổi này, phần dưới 50 luôn nhỏ hơn 50."),item("Phần dư","Chia nguyên cho mệnh giá để lấy số tờ, rồi giữ dư.")],
 strategy:[strat("Lấy 50","c50 = s // 50; s %= 50","Giảm số điểm theo từng nhóm 50."),strat("Lấy 20, 10","c20 = s // 20; c10 = s // 10","Sau mỗi lần chia phải cập nhật phần dư."),strat("Lấy 1, in","c1 = s","Tổng các tờ, rồi in 4 số theo thứ tự 50 20 10 1.")],
 python:"s = int(input())\nc50 = s // 50\ns %= 50\nc20 = s // 20\ns %= 20\nc10 = s // 10\ns %= 10\nc1 = s\ntong = c50 + c20 + c10 + c1\nprint(tong)\nprint(c50, c20, c10, c1)",
 parse(s){return num(tokens(lines(s,1)[0],1)[0],1,1000000);},
 trace(d){let rem=d,counts=[0,0,0,0],F=[frame(1,"Đọc điểm",String(d),{s:rem,tong:0},cash(d,counts,rem))];[50,20,10,1].forEach((v,i)=>{counts[i]=Math.floor(rem/v);if(i<3)rem%=v;let tong=counts.reduce((a,b)=>a+b,0),st={s:rem,c50:counts[0],c20:counts[1],c10:counts[2],c1:counts[3],tong,i};F.push(frame([3,5,7,8][i],"Lấy phiếu "+v,"Lấy "+counts[i]+" tờ."+ (i<3?" Còn "+rem+" điểm.":" Phần dư chính là số tờ 1."),st,cash(d,counts,i===3?0:rem,i)));});let tong=counts.reduce((a,b)=>a+b,0),output=tong+"\n"+counts.join(" ");F.push(frame(11,"In hai dòng",output,{s:rem,c50:counts[0],c20:counts[1],c10:counts[2],c1:counts[3],tong,output},cash(d,counts,0,3,output)));return{output,frames:F};},
 quiz:[quiz("137 điểm lấy mấy tờ 50?",2,"137 // 50 = 2."),quiz("Sau 50, 20, 10 còn bao nhiêu điểm?",7,"137−100−20−10=7."),quiz("Ví dụ 1 tổng số tờ?",11,"2+1+1+7.")],
 mistake:{wrong:"Chỉ dùng phiếu 10 và 1.",why:"Phiếu 50 và 20 giảm số tờ.",input:"80",wrongOutput:"8\n0 0 8 0"},
 challenge:test("99","12\n1 2 0 9","50+40+9 = 99, tổng 12 tờ."),
 tests:[test("137","11\n2 1 1 7","Ví dụ 1."),test("80","3\n1 1 1 0","Ví dụ 2."),test("1","1\n0 0 0 1","Nhỏ nhất."),test("9","9\n0 0 0 9","Chín phiếu lẻ."),test("10","1\n0 0 1 0","Một tờ 10."),test("20","1\n0 1 0 0","Một tờ 20."),test("49","11\n0 2 0 9","Sát mốc 50."),test("50","1\n1 0 0 0","Một tờ 50."),test("60","2\n1 0 1 0","50+10."),test("1000000","20000\n20000 0 0 0","Giới hạn.")]
};
const lessons={DL067,DT103,MP043,LH210,TU091};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
