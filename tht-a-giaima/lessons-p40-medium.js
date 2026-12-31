/* Trang 40: DT027, MP098. */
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
function ascending(d,a,rem,lo,hi,cach,dem,checked,skip=0,done=false){let[N,S]=d,q=shell("BA THẺ TĂNG DẦN · TỔNG CHO TRƯỚC","Cố định a, chọn b sao cho a<b<c≤N.",P.violet)+chip(24,180,"TỔNG S",S,P.gold)+chip(215,180,"ĐÃ THỬ a",checked??"—",P.blue)+chip(406,210,"SỐ BỘ ĐÃ CÓ",dem??"—",P.teal)+pane();
 let valid=cach>0,exampleB=valid?lo:null,exampleC=valid?rem-lo:null;[[55,"THẺ a",a??"—",P.blue],[245,"THẺ b",exampleB??"—",P.violet],[435,"THẺ c",exampleC??"—",P.gold]].forEach(([x,lab,v,col])=>q+=r(x,148,150,85,"#e9f2f6","#c4d9e4",9)+t(x+75,170,lab,12,col,"middle")+t(x+75,210,v,23,P.ink,"middle"));
 if(valid)q+=t(225,196,"<",20,P.gold,"middle")+t(415,196,"<",20,P.gold,"middle");
 q+=t(320,257,lo==null?"Chưa chọn a.":valid?"Khoảng b: "+lo+"…"+hi+" · "+cach+" bộ; minh họa b đầu.":"Khoảng b rỗng: "+lo+"…"+hi+".",12,P.teal,"middle");
 return q+foot(done?"Tổng số bộ tăng dần: "+dem+".":skip?"Đã cộng "+skip+" giá trị a giữa (gộp).":"Mỗi b hợp lệ xác định duy nhất c=S−a−b.",P.violet);}
const DT027={
 metric:{key:"checked",label:"Số giá trị a đã xét"},hook:"Bắt buộc a<b<c, nên mỗi bộ tăng dần đếm đúng một lần. Cố định a rồi tìm khoảng b.",
 concept:[item("Không trùng thẻ","a<b<c, ba số khác nhau."),item("Cận dưới","b≥a+1; vì c=S−a−b≤N nên b≥S−a−N."),item("Cận trên","b<c tức 2b<S−a, nên b≤(S−a−1)//2; đồng thời b≤N−1.")],
 strategy:[strat("Duyệt a","for a in range(1,n-1):","a tối đa N−2."),strat("Khoảng b","lo=max(a+1,rem-n); hi=min(n-1,(rem-1)//2)","Đảm bảo c lớn hơn b và không vượt N."),strat("Cộng","dem += max(0,hi-lo+1)","Khoảng rỗng không có bộ.")],
 python:"n, s = map(int, input().split())\ndem = 0\nchecked = 0\nfor a in range(1,n-1):\n    rem = s-a\n    lo = max(a+1,rem-n)\n    hi = min(n-1,(rem-1)//2)\n    cach = max(0,hi-lo+1)\n    dem += cach\n    checked += 1\nprint(dem)",
 parse(s){let[n,x]=tokens(lines(s,1)[0],2).map((v,i)=>num(v,i?6:3,i?1500:500));if(x>3*n)throw Error("S không vượt 3N.");return[n,x];},
 trace(d){let[N,S]=d,k=N-2,dem=0,checked=0,last=0,F=[frame(1,"Đọc bộ thẻ","N="+N+", S="+S+".",{n:N,s:S},ascending(d)),frame(3,"Chưa có bộ","Bắt đầu đếm 0.",{dem,checked},ascending(d,null,null,null,null,null,dem,checked))];for(let a=1;a<=k;a++){let rem=S-a,lo=Math.max(a+1,rem-N),hi=Math.min(N-1,Math.floor((rem-1)/2)),cach=Math.max(0,hi-lo+1);dem+=cach;checked++;if(show(a-1,k)){F.push(frame(10,"Cố định a="+a,"Khoảng b "+lo+"…"+hi+", thêm "+cach+" bộ.",{a,rem,lo,hi,cach,dem,checked},ascending(d,a,rem,lo,hi,cach,dem,checked,checked-last-1)));last=checked;}}let output=String(dem);F.push(frame(11,"In số bộ",output,{dem,checked,output},ascending(d,null,null,null,null,null,dem,checked,0,true)));return{output,frames:F};},
 quiz:[quiz("Có tính bộ (1,2,2) không?","NO","Cần b<c."),quiz("N=6,S=10,a=1 thì b hợp lệ từ mấy đến mấy?","3 4","c=9−b, c≤6 và b<c."),quiz("Nếu hi<lo có bao nhiêu bộ?",0,"Khoảng rỗng.")],
 mistake:{wrong:"Cho phép b=c.",why:"Ba thẻ phải khác nhau, b<c nghiêm ngặt.",input:"4 7",wrongOutput:"2"},
 challenge:test("5 9","2","(1,3,5) và (2,3,4)."),
 tests:[test("6 10","3","Ví dụ 1."),test("8 15","6","Ví dụ 2."),test("3 6","1","Bộ 1,2,3."),test("3 9","0","Không thể ba số khác nhau."),test("4 7","1","Bộ 1,2,4."),test("5 9","2","Hai bộ."),test("5 12","1","Bộ 3,4,5."),test("500 6","1","Biên S thấp."),test("500 1497","1","Ba số lớn nhất."),test("500 1500","0","Không thể đạt 3N.")]
};
function cashier(d,i,x,five,ten,change,ok,skip=0,done=false){let[N,A]=d,q=shell("QUẦY VÉ · THỐI TIỀN ĐÚNG LƯỢT","Vé 5 nghìn; dùng tờ 10+5 trước khi thối 15.",P.teal)+chip(24,180,"KHÁCH ĐÃ XÉT",i??"—",P.blue)+chip(215,180,"TỜ 5K CÒN",five??"—",P.teal)+chip(406,210,"TỜ 10K CÒN",ten??"—",P.gold)+pane();
 [[53,"TIỀN KHÁCH TRẢ",x==null?"—":x+"K",P.blue],[239,"TIỀN CẦN THỐI",x==null?"—":(x-5)+"K",P.gold],[425,"CÁCH THỐI",change??"—",ok===false?P.red:P.teal]].forEach(([xx,lab,v,c])=>q+=r(xx,148,162,96,"#eaf2f6","#bed8e3",9)+t(xx+81,168,lab,11,c,"middle")+r(xx+24,182,114,34,ok===false?"#f4dedf":"#d6e9df",ok===false?P.red:c,6)+t(xx+81,205,v,15,P.ink,"middle"));
 q+=t(320,258,ok===false?"Thiếu tiền thối · dừng ngay.":x==null?"Ngăn kéo ban đầu rỗng.":"Số tờ hiển thị sau khi xử lý khách.",12,ok===false?P.red:P.muted,"middle");
 return q+foot(done?"Kết quả: "+(ok?"YES":"NO")+".":skip?"Đã xử lý "+skip+" khách giữa (gộp).":ok===false?"Không đủ tiền thối tại khách "+i+".":"Tờ 20K không thể dùng để thối 5K hoặc 15K.",P.teal);}
const MP098={
 metric:{key:"i",label:"Số khách đã xét"},hook:"Giữ hai số đếm tờ 5 và 10. Khi thối 15, ưu tiên 10+5 để dành tờ 5 linh hoạt hơn.",
 concept:[item("Thối tiền ngay","Không đợi khách sau. Trả 5 không thối, trả 10 thối 5, trả 20 thối 15."),item("Vai trò tiền lẻ","Tờ 5 dùng cho thối 5 hoặc 15; tờ 10 chỉ hữu ích khi thối 15; tờ 20 không dùng thối."),item("Tại sao ưu tiên 10+5","So với dùng 3 tờ 5, dùng 10+5 giữ lại thêm 2 tờ 5 thay cho 1 tờ 10. Hai tờ 5 có thể thay vai trò của 1 tờ 10 khi cần, còn tờ 10 không thối được 5.")],
 strategy:[strat("Trả 5","so5 += 1","Không cần thối."),strat("Trả 10","if so5==0: ...; so5-=1; so10+=1","Thiếu tờ 5 là thất bại."),strat("Trả 20","if so10>0 and so5>0: ... elif so5>=3: ...","Ưu tiên 10+5, nếu không thì 3×5; thiếu cả hai dừng.")],
 python:"n = int(input())\na = list(map(int, input().split()))\nso5 = 0\nso10 = 0\nok = True\ni = 0\nfor x in a:\n    i += 1\n    if x == 5:\n        so5 += 1\n    elif x == 10:\n        if so5 == 0:\n            ok = False\n            break\n        so5 -= 1\n        so10 += 1\n    else:\n        if so10 > 0 and so5 > 0:\n            so10 -= 1\n            so5 -= 1\n        elif so5 >= 3:\n            so5 -= 3\n        else:\n            ok = False\n            break\nif ok:\n    result = 'YES'\nelse:\n    result = 'NO'\nprint(result)",
 parse(s){let[n,A]=inputList(s,1,100000,5,20);if(A.some(x=>x!==5&&x!==10&&x!==20))throw Error("Chỉ nhận tờ tiền 5, 10 hoặc 20.");return[n,A];},
 trace(d){let[N,A]=d,so5=0,so10=0,ok=true,i=0,last=0,F=[frame(2,"Đọc hàng chờ","Có "+N+" khách.",{n:N},cashier(d)),frame(6,"Ngăn kéo rỗng","Chưa thu tiền.",{i,so5,so10,ok},cashier(d,i,null,so5,so10,null,ok))];for(let x of A){let change="0K",line=10;i++;let old5=so5,old10=so10;if(x===5){so5++;}else if(x===10){if(so5===0){ok=false;line=14;change="Thiếu";}else{so5--;so10++;line=16;change="5K";}}else if(so10>0&&so5>0){so10--;so5--;line=20;change="10+5K";}else if(so5>=3){so5-=3;line=22;change="5+5+5K";}else{ok=false;line=25;change="Thiếu";}if(show(i-1,N)||!ok){F.push(frame(line,"Khách "+i+" trả "+x+"K",ok?"Thối "+change+".":"Không đủ tiền thối.",{i,x,old5,old10,so5,so10,ok,change},cashier(d,i,x,so5,so10,change,ok,i-last-1)));last=i;}if(!ok)break;}let output=ok?"YES":"NO";F.push(frame(30,"In kết quả",output,{i,so5,so10,ok,output},cashier(d,i,null,so5,so10,null,ok,0,true)));return{output,frames:F};},
 quiz:[quiz("Khách trả 10K phải thối mấy?",5,"5 nghìn."),quiz("Khách trả 20K, có tờ 10 và đủ tờ 5, chọn gì?","10+5","Giữ tờ 5 linh hoạt."),quiz("Không đủ thối một khách, có được chờ khách sau?","NO","Phải thối ngay.")],
 mistake:{wrong:"Khi trả 20K, ưu tiên dùng 3 tờ 5.",why:"Có thể mất tờ 5 cần cho khách 10K sau đó; dùng 10+5 tốt hơn.",input:"7\n5 5 5 5 10 20 10",wrongOutput:"NO"},
 challenge:test("7\n5 5 5 5 10 20 10","YES","Ưu tiên 10+5, còn tờ 5 cho khách cuối."),
 tests:[test("5\n5 5 5 10 20","YES","Ví dụ 1."),test("4\n5 10 10 20","NO","Ví dụ 2."),test("1\n5","YES","Một khách trả đúng."),test("1\n10","NO","Chưa có tiền lẻ."),test("1\n20","NO","Chưa có tiền lẻ."),test("4\n5 5 5 20","YES","Thối 3 tờ 5."),test("3\n5 10 20","NO","Thiếu tờ 5."),test("7\n5 5 5 5 10 20 10","YES","Giữ lại tờ 5."),test("6\n5 5 5 10 20 20","NO","Thiếu sau khách 5."),test("4\n5 5 10 20","YES","Thối 10+5.")]
};
const lessons={DT027,MP098};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
