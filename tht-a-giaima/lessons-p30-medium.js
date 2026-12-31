/* Trang 30: TG152, DL070. */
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
const fmt=m=>String(Math.floor(m/60)).padStart(2,"0")+":"+String(m%60).padStart(2,"0");
const digits=m=>fmt(m).replace(":","");
const repeated=s=>new Set(s).size<4;
function digital(d,m,k,hit,skip=0){let[h,min]=d,start=h*60+min,display=digits(m??start),q=shell("ĐỒNG HỒ · MỐC CÓ CHỮ LẶP","Đủ bốn chữ số HHMM, kể cả số 0 ở đầu.",P.blue)+chip(24,180,"MỐC BAN ĐẦU",fmt(start),P.violet)+chip(215,180,"ĐÃ TIẾN (PHÚT)",k??"—",P.blue)+chip(406,210,"MỐC ĐANG XÉT",m==null?"—":fmt(m),P.teal)+pane();
 const xs=[167,233,367,433];[...display].forEach((c,i)=>{let on=k>0&&[...display].filter(v=>v===c).length>1;q+=r(xs[i]-28,146,56,66,on?"#bce8d7":"#e6eff6",on?P.teal:"#bfd7e4",8)+t(xs[i],191,c,34,on?P.teal:P.ink,"middle");});
 q+=circ(300,165,4,P.blue)+circ(300,190,4,P.blue);
 if(k>0){let pairs=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(display[i]===display[j])pairs.push([i,j]);if(pairs.length){let [a,b]=pairs[0];q+=path("M "+xs[a]+" 219 Q "+(xs[a]+xs[b])/2+" 252 "+xs[b]+" 219",P.teal,2.5);}q+=t(320,257,hit?"Có ít nhất hai chữ số giống nhau":"Bốn chữ số khác nhau",13,hit?P.teal:P.red,"middle");}
 return q+foot(skip?"Đã thử "+skip+" phút giữa (gộp).":k==null?"Mốc đang đứng không được tính.":k===0?"Tiến một phút trước khi kiểm tra.":m<start?"Đã qua nửa đêm: quay về đầu ngày.":hit?"Dừng ngay tại mốc đạt đầu tiên.":"Chưa đạt: tiến đúng một phút.",P.blue);
}
const TG152={
 metric:{key:"k",label:"Số phút đã tiến"},hook:"Bắt đầu ở phút kế tiếp, giữ đủ HHMM và dừng lần đầu khi có hai chữ số giống nhau.",
 concept:[item("Đủ bốn chữ số","00:01 là 0001, có chữ số 0 lặp."),item("Không tính hiện tại","Dù mốc hiện tại đẹp, vẫn phải tiến ít nhất một phút."),item("Quay vòng ngày","Mỗi ngày 1440 phút; sau 23:59 là 00:00.")],
 strategy:[strat("Đổi sang phút","p = h*60 + m","Dễ tăng một phút và quay vòng 1440."),strat("Tách bốn chữ số","a=h//10; b=h%10; c=m//10; d=m%10","Phải tính cả số 0 đầu."),strat("Dừng khi có cặp","if a==b or a==c or ...: break","So sáu cặp vị trí; dừng mốc đầu tiên.")],
 python:"h = int(input())\nm = int(input())\np = h*60 + m\nk = 0\nwhile True:\n    p = (p+1) % 1440\n    k += 1\n    h = p // 60\n    m = p % 60\n    a = h // 10\n    b = h % 10\n    c = m // 10\n    d = m % 10\n    if a==b or a==c or a==d or b==c or b==d or c==d:\n        break\nprint(h, m)",
 parse(s){return lines(s,2).map((x,i)=>num(tokens(x,1)[0],0,i?59:23));},
 trace(d){let[h,min]=d,start=h*60+min,p=start,k=0,F=[frame(3,"Đổi giờ phút","Mốc "+fmt(start)+" tương ứng "+start+" phút.",{h,m:min,p},digital(d)),frame(4,"Chưa tiến","Không tính mốc hiện tại.",{h,m:min,p,k},digital(d,start,k,false))],seen=[];while(true){p=(p+1)%1440;k++;let s=digits(p),[a,b,c,e]=[...s].map(Number),hit=repeated(s);seen.push({p,k,hit,a,b,c,e});if(hit)break;}let old=0;for(let i=0;i<seen.length;i++){let z=seen[i];if(show(i,seen.length)){F.push(frame(z.hit?15:14,"Thử "+fmt(z.p),z.hit?"Có chữ số lặp: dừng.":"Bốn chữ số đều khác nhau.",{p:z.p,k:z.k,h:Math.floor(z.p/60),m:z.p%60,a:z.a,b:z.b,c:z.c,d:z.e},digital(d,z.p,z.k,z.hit,z.k-old-1)));old=z.k;}}let output=Math.floor(p/60)+" "+p%60;F.push(frame(16,"In giờ và phút",output,{h:Math.floor(p/60),m:p%60,k,p,output},digital(d,p,k,true)));return{output,frames:F};},
 quiz:[quiz("00:01 có chữ số lặp không?","YES","0001 có ba chữ số 0."),quiz("Sau 23:59 là mốc nào?","0 0","Quay về đầu ngày."),quiz("Đang 11:11 có in 11:11 không?","NO","Mốc hiện tại bị loại.")],
 mistake:{wrong:"Kiểm mốc hiện tại trước khi tăng phút.",why:"Đề tìm mốc kế tiếp, phải tiến trước.",input:"0\n0",wrongOutput:"0 0"},
 challenge:test("12\n34","12 41","Các phút 35…40 có 4 chữ khác nhau, đến 41 lặp 1."),
 tests:[test("0\n0","0 1","Ví dụ 1."),test("0\n1","0 2","Ví dụ 2."),test("23\n59","0 0","Qua đêm."),test("11\n11","11 12","Giờ đã lặp 1."),test("0\n59","1 0","Qua giờ."),test("12\n34","12 41","Bỏ các phút khác nhau."),test("12\n59","13 0","Qua giờ: 1300 lặp 0."),test("23\n58","0 0","23:59 không có lặp."),test("19\n0","19 1","1901 lặp 1."),test("8\n59","9 0","0900 lặp 0.")]
};
// DL070: choose a longest even-sum contiguous segment by first/last odd positions.
function flowers(d,i,total,first,last,lenLeft,lenRight,best,skip=0){let[n,A]=d,q=shell("HÀNG GIỎ HOA · GIỮ TỔNG CHẴN","Nếu tổng lẻ, bỏ đầu đến số lẻ đầu hoặc bỏ đuôi từ số lẻ cuối.",P.teal)+chip(24,180,"ĐÃ XÉT GIỎ",i??"—",P.blue)+chip(215,180,"TỔNG ĐÃ XÉT",total??"—",P.violet)+chip(406,210,"DÀI NHẤT",best??"—",P.teal)+pane();
 let indices=n<=7?Array.from({length:n},(_,k)=>k):[...new Set([0,Math.max(0,Math.min(n-1,(i??1)-1)),first,last,n-1].filter(k=>k!=null&&k>=0))].sort((a,b)=>a-b);
 let w=Math.min(76,520/indices.length),x=320-w*indices.length/2;
 indices.forEach((j,k)=>{let xx=x+k*w,done=j<(i??0),odd=A[j]%2!==0,sel=done&&(j===first||j===last);q+=t(xx+w/2,151,j+1,12,P.muted,"middle")+r(xx+3,158,w-6,49,sel?"#f6dfaa":done?odd?"#e9dff4":"#d5eee3":"#eaf0f4",sel?P.gold:"#c7d9e1",8)+t(xx+w/2,180,A[j],13,P.ink,"middle")+t(xx+w/2,197,done?(odd?"Lẻ":"Chẵn"):"Chưa xét",10,odd?P.violet:P.teal,"middle");});
 if(lenLeft!=null){q+=t(161,226,"Bỏ đuôi: "+lenLeft,15,P.blue,"middle")+t(479,226,"Bỏ đầu: "+lenRight,15,P.gold,"middle");q+=path("M 47 235 H "+(47+228*lenLeft/n),P.blue,4)+path("M "+(593-228*lenRight/n)+" 235 H 593",P.gold,4);}
 else if(total!=null)q+=t(320,243,"Tổng hiện tại "+(total%2===0?"chẵn":"lẻ")+(n>7?" · minh họa một số vị trí":"") ,14,P.teal,"middle");
 return q+foot(skip?"Đã tính "+skip+" giỏ giữa (gộp).":best!=null?"Độ dài tối đa chính xác: "+best+".":i==null?"Đọc N giỏ theo thứ tự.":"Theo dõi vị trí số lẻ đầu tiên và cuối cùng.",P.teal);
}
const DL070={
 metric:{key:"i",label:"Số giỏ đã xét"},hook:"Nếu tổng cả dãy chẵn, chọn hết. Nếu lẻ, so hai đoạn còn lại sau khi bỏ số lẻ ở đầu hoặc đuôi.",
 concept:[item("Tổng chẵn","Chẵn + chẵn, lẻ + lẻ đều ra chẵn."),item("Không xáo trộn","Đoạn phải liên tiếp. Không được bỏ một giỏ ở giữa để nối hai đầu."),item("Bỏ ít nhất ở một đầu","Tổng lẻ cần bỏ tổng lẻ; ít nhất phải chứa số lẻ. Bỏ đến số lẻ gần đầu hoặc từ số lẻ gần cuối là ngắn nhất.")],
 strategy:[strat("Duyệt một lượt","tong += a[j]","Ghi vị trí lẻ đầu và cuối khi gặp số lẻ."),strat("Nếu tổng chẵn","best = n","Không đoạn nào dài hơn cả dãy."),strat("Nếu tổng lẻ","best = max(cuoi, n-1-dau)","So độ dài khi bỏ đuôi và bỏ đầu, chỉ số bắt đầu từ 0.")],
 python:"n = int(input())\na = list(map(int, input().split()))\ntong = 0\ndau = -1\ncuoi = -1\ni = 0\nfor j in range(n):\n    tong += a[j]\n    if a[j] % 2 == 1:\n        if dau == -1:\n            dau = j\n        cuoi = j\n    i += 1\nif tong % 2 == 0:\n    best = n\nelse:\n    best = max(cuoi, n-1-dau)\nprint(best)",
 parse(s){return inputList(s,2,100000,1,1000000);},
 trace(d){let[n,A]=d,tong=0,dau=-1,cuoi=-1,i=0,old=0,F=[frame(2,"Đọc hàng giỏ","Có "+n+" giỏ.",{n},flowers(d)),frame(6,"Khởi tạo","Chưa xét giỏ, chưa thấy số lẻ.",{tong,dau,cuoi,i},flowers(d,0,tong))];for(let j=0;j<n;j++){tong+=A[j];if(A[j]%2===1){if(dau===-1)dau=j;cuoi=j;}i++;if(show(j,n)){F.push(frame(13,"Xét giỏ "+i,"Thêm "+A[j]+", tổng "+tong+".",{j,i,tong,dau,cuoi},flowers(d,i,tong,dau,cuoi,null,null,null,i-old-1)));old=i;}}let all=tong%2===0,left=all?null:cuoi,right=all?null:n-1-dau,best=all?n:Math.max(left,right);F.push(frame(all?15:17,all?"Giữ cả dãy":"So hai cách bỏ đầu mút",all?"Tổng chẵn, lấy toàn bộ.":"Bỏ đuôi còn "+left+", bỏ đầu còn "+right+".",{i,tong,dau,cuoi,best},flowers(d,i,tong,dau,cuoi,left,right,best)));let output=String(best);F.push(frame(18,"In độ dài",output,{i,tong,dau,cuoi,best,output},flowers(d,i,tong,dau,cuoi,left,right,best)));return{output,frames:F};},
 quiz:[quiz("Tổng cả dãy chẵn, chọn bao nhiêu giỏ?","N","Chọn cả dãy."),quiz("Dãy 2 3 4, bỏ đầu đến 3 còn mấy giỏ?",1,"Chỉ còn giỏ 4."),quiz("Có được bỏ giỏ giữa và nối hai đầu?","NO","Đoạn phải liên tiếp.")],
 mistake:{wrong:"Bỏ một số lẻ bất kỳ ở giữa rồi ghép hai đầu.",why:"Không phải đoạn liên tiếp.",input:"3\n2 3 4",wrongOutput:"2"},
 challenge:test("5\n1 2 4 6 8","4","Bỏ giỏ đầu 1, giữ bốn giỏ."),
 tests:[test("5\n2 3 4 5 6","5","Ví dụ 1."),test("6\n2 3 4 6 8 10","4","Ví dụ 2."),test("2\n1 1","2","Tổng chẵn."),test("2\n1 2","1","Bỏ đầu."),test("2\n2 1","1","Bỏ đuôi."),test("3\n2 3 4","1","Không nối hai đầu."),test("3\n1 3 5","2","Ba số lẻ."),test("5\n1 2 4 6 8","4","Bỏ đầu."),test("5\n2 4 6 8 1","4","Bỏ đuôi."),test("3\n1000000 1 1000000","1","Giá trị biên.")]
};
const lessons={TG152,DL070};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
