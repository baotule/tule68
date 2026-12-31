/* Trang 50: LH049, TU026. */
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
function transpose(d,rows,j,done=false,skip=0){let[M,N,A]=d,q=shell("BẢNG CHUYỂN VỊ · CỘT THÀNH HÀNG","Giữ nguyên giá trị; đổi vị trí (i,j) thành (j,i).",P.violet)+chip(24,180,"BẢNG BAN ĐẦU",M+" × "+N,P.blue)+chip(215,180,"BẢNG CHUYỂN VỊ",N+" × "+M,P.gold)+chip(406,210,"HÀNG ĐÃ TẠO",rows??"—",P.teal)+pane();let ri=M<=5?Array.from({length:M},(_,k)=>k):[0,1,M-2,M-1],jj=j??0,ci=N<=5?Array.from({length:N},(_,k)=>k):[...new Set([0,jj,N-1,Math.min(N-1,jj+1),Math.max(0,jj-1)])].sort((a,b)=>a-b),w=Math.min(28,103/Math.max(ri.length,ci.length));
 [[90,"BAN ĐẦU",ri,ci,false],[415,"CHUYỂN VỊ",ci,ri,true]].forEach(([x,label,rr,cc,back])=>{q+=t(x+51,146,label,11,P.muted,"middle");rr.forEach((a,k)=>cc.forEach((b,l)=>{let xx=x+l*w,yy=151+k*w,on=j!=null&&(back?a===j:b===j),ready=!back||a<(rows??0),val=ready?(back?A[b][a]:A[a][b]):"—",size=Math.min(10,(w-2)/(String(val).length*.66));q+=r(xx,yy,w-1,w-1,on?"#cbe9db":"#e7eff4",on?P.teal:"#bfd4df",2)+t(xx+(w-1)/2,yy+w*.7,val,size,P.ink,"middle");}));});
 if(j!=null)q+=path("M 281 195 H 356 l -7 -5 M 356 195 l -7 5",P.teal,3);
 q+=t(320,258,M>5||N>5?"Minh họa một số hàng/cột; kết quả đủ mọi phần tử.":"Xanh: cột đang đọc và hàng mới tương ứng.",12,P.muted,"middle");
 return q+foot(done?"Đã in "+N+" hàng, mỗi hàng "+M+" số.":skip?"Đã chuyển "+skip+" cột giữa (gộp).":j==null?"Bảng M×N thành N×M.":"Cột "+(j+1)+" chuyển thành hàng "+(j+1)+".",P.violet);}
const LH049={
 metric:{key:"rows",label:"Số hàng chuyển vị đã tạo"},hook:"Đọc từng cột cũ từ trên xuống dưới để tạo một hàng mới; không đảo thứ tự trong cột.",
 concept:[item("Chuyển vị, không xoay","Đổi hàng thành cột, cột thành hàng; không đảo thứ tự."),item("Kích thước mới","M hàng, N cột thành N hàng, M cột."),item("Giữ tọa độ tương ứng","Ô cũ [i][j] sang ô mới [j][i].")],
 strategy:[strat("Đọc","bang.append(list(map(int,input().split())))","Lưu đủ M hàng."),strat("Tạo hàng mới","for j in range(n): ... for i in range(m): hang.append(bang[i][j])","Cột j cũ từ trên xuống dưới."),strat("In","print(*hang)","In mỗi hàng mới thành một dòng.")],
 python:"m, n = map(int,input().split())\nbang = []\nfor i in range(m):\n    bang.append(list(map(int,input().split())))\nrows = 0\nfor j in range(n):\n    hang = []\n    for i in range(m):\n        hang.append(bang[i][j])\n    print(*hang)\n    rows += 1",
 parse(s){let a=s.replace(/(?:\r\n|\n|\r)$/,"").split(/\r\n|\r|\n/),[m,n]=tokens(a[0],2).map(x=>num(x,2,50));if(a.length!==m+1)throw Error("Cần đúng M hàng.");return[m,n,a.slice(1).map(x=>tokens(x,n).map(v=>num(v,1,100000)))];},
 trace(d){let[M,N,A]=d,rows=0,last=0,out=[],F=[frame(4,"Đọc bảng điểm","Bảng "+M+"×"+N+".",{m:M,n:N},transpose(d)),frame(5,"Chưa chuyển","Bảng mới có "+N+" hàng, "+M+" cột.",{rows},transpose(d,rows))];for(let j=0;j<N;j++){let hang=[];for(let i=0;i<M;i++)hang.push(A[i][j]);out.push(hang.join(" "));rows++;if(show(j,N)){F.push(frame(11,"Chuyển cột "+(j+1),"Tạo hàng mới gồm "+M+" giá trị.",{j,rows,hang:hang.slice()},transpose(d,rows,j,false,rows-last-1)));last=rows;}}let output=out.join("\n");F.push(frame(11,"Hoàn tất chuyển vị","Đã in đủ "+N+" dòng.",{rows,output},transpose(d,rows,N-1,true)));return{output,frames:F};},
 quiz:[quiz("Bảng 2×3 chuyển vị thành?", "3×2","Đổi hai kích thước."),quiz("Cột cũ 1,4 chuyển thành hàng mới nào?","1 4","Giữ thứ tự từ trên xuống."),quiz("Ô cũ hàng 3 cột 2 chuyển tới?", "Hàng 2 cột 3","Đổi hai chỉ số.")],
 mistake:{wrong:"Xoay 90° thay vì chuyển vị.",why:"Xoay đảo thứ tự cột đọc, chuyển vị giữ thứ tự.",input:"2 3\n1 2 3\n4 5 6",wrongOutput:"4 1\n5 2\n6 3"},
 challenge:test("2 4\n1 3 5 7\n2 4 6 8","1 2\n3 4\n5 6\n7 8","Bốn hàng mới."),
 tests:[test("2 3\n1 2 3\n4 5 6","1 4\n2 5\n3 6","Ví dụ 1."),test("3 2\n10 20\n30 40\n50 60","10 30 50\n20 40 60","Ví dụ 2."),test("2 2\n1 2\n3 4","1 3\n2 4","Biên nhỏ."),test("2 2\n100000 1\n1 100000","100000 1\n1 100000","Biên giá trị."),test("2 4\n1 3 5 7\n2 4 6 8","1 2\n3 4\n5 6\n7 8","N khác M."),test("3 2\n1 1\n2 2\n3 3","1 2 3\n1 2 3","Cột giống."),test("2 2\n7 7\n7 7","7 7\n7 7","Toàn bằng."),test("2 3\n1 1 1\n2 2 2","1 2\n1 2\n1 2","Các hàng đồng nhất."),test("3 3\n1 2 3\n4 5 6\n7 8 9","1 4 7\n2 5 8\n3 6 9","Bảng vuông."),test("2 2\n9 8\n7 6","9 7\n8 6","Giữ số.")]
};
function flower(x,y,col){return path("M "+x+" "+(y+30)+" V "+(y+5),P.teal,2)+path("M "+x+" "+(y+22)+" q -13 -12 -15 -4 q 4 10 15 4 M "+x+" "+(y+17)+" q 12 -11 14 -4 q -3 10 -14 4",P.teal,1.6)+circ(x,y-6,6,col)+circ(x-8,y,6,col)+circ(x+8,y,6,col)+circ(x,y+7,6,col)+circ(x,y,5,"#ecc46f",P.gold);}
function bed(d,A,i,checked,dem,placed,skip=0,done=false){let[N,orig]=d,q=shell("LUỐNG HOA · TRỒNG THÊM KHÔNG KỀ NHAU","Duyệt từ trái sang phải; chỉ trồng khi hai bên đều trống.",P.teal)+chip(24,180,"Ô ĐÃ XÉT",checked??"—",P.blue)+chip(215,180,"Ô ĐANG XÉT",i==null?"—":i+1,P.gold)+chip(406,210,"HOA TRỒNG THÊM",dem??"—",P.teal)+pane();let ids=samples(N,i??0),w=Math.min(77,550/Math.max(1,ids.length)),x0=320-w*ids.length/2;
 ids.forEach((j,k)=>{let x=x0+k*w,on=j===i,old=orig[j]===1,newFlower=A[j]===1&&!old;q+=r(x+2,150,w-4,92,on?"#fae9b9":"#e9f1e8",on?P.gold:"#bfd8c9",7)+r(x+6,202,w-12,27,"#b99771","none",4)+t(x+w/2,167,j+1,11,P.muted,"middle");if(A[j])q+=flower(x+w/2,184,old?"#9e83ca":"#ed9c9e");else q+=t(x+w/2,196,"Trống",11,P.muted,"middle");});
 q+=t(320,258,N>7?"Minh họa một số ô; đã xét đủ luống theo thứ tự.":"Tím: hoa cũ; hồng: hoa mới; vàng: ô đang xét.",12,P.muted,"middle");
 return q+foot(done?"Tối đa trồng thêm "+dem+" khóm.":skip?"Đã xét "+skip+" ô giữa (gộp).":i==null?"Chưa trồng thêm.":placed?"Hai bên trống: trồng ngay.":"Ô đã có hoa hoặc sát hoa: không trồng.",P.teal);}
const TU026={
 metric:{key:"checked",label:"Số ô đã xét"},hook:"Đi từ trái sang phải, trồng ngay vào ô trống nếu không sát hoa. Đánh dấu để các lượt sau tôn trọng hoa mới.",
 concept:[item("Không trồng cạnh nhau","Một ô hợp lệ phải trống và cả hàng xóm hiện có đều trống."),item("Hai mép luống","Ô đầu không có hàng xóm trái, ô cuối không có hàng xóm phải."),item("Tại sao trồng sớm tối ưu","Xét ô hợp lệ trái nhất. Nếu phương án tốt nhất trồng ở ô bên phải sát nó, chuyển khóm đó sang ô trái không làm giảm số hoa và không gây xung đột ở phía đã duyệt. Nếu không trồng ô nào trong hai ô này, có thể thêm hoa ở ô trái. Lặp lập luận với phần còn lại.")],
 strategy:[strat("Duyệt","for i in range(n):","Từ trái sang phải."),strat("Kiểm","a[i]==0 and (i==0 or a[i-1]==0) and (i==n-1 or a[i+1]==0)","Kiểm cả hoa cũ và hoa vừa trồng."),strat("Đánh dấu","a[i]=1; dem+=1","Chỉ đếm khóm mới.")],
 python:"n = int(input())\na = list(map(int,input().split()))\ndem = 0\nchecked = 0\nfor i in range(n):\n    if a[i]==0 and (i==0 or a[i-1]==0) and (i==n-1 or a[i+1]==0):\n        a[i] = 1\n        dem += 1\n    checked += 1\nprint(dem)",
 parse(s){let[n,A]=inputList(s,1,100000,0,1);for(let j=1;j<n;j++)if(A[j-1]===1&&A[j]===1)throw Error("Ban đầu không được có hai ô kề cùng trồng hoa.");return[n,A];},
 trace(d){let[N,orig]=d,A=orig.slice(),dem=0,checked=0,last=0,F=[frame(2,"Đọc luống","Có "+N+" ô.",{n:N},bed(d,A)),frame(4,"Chưa trồng thêm","Chưa xét ô nào.",{dem,checked},bed(d,A,null,checked,dem))];for(let i=0;i<N;i++){let before=A[i],left=i===0?null:A[i-1],right=i===N-1?null:A[i+1],placed=before===0&&(left==null||left===0)&&(right==null||right===0);if(placed){A[i]=1;dem++;}checked++;if(show(i,N)){F.push(frame(9,"Xét ô "+(i+1),placed?"Đủ điều kiện, trồng mới.":"Không đủ điều kiện.",{i,before,left,right,placed,dem,checked},bed(d,A,i,checked,dem,placed,checked-last-1)));last=checked;}}let output=String(dem);F.push(frame(10,"In số khóm mới",output,{dem,checked,output},bed(d,A,null,checked,dem,null,0,true)));return{output,frames:F};},
 quiz:[quiz("Ô trống nhưng cạnh ô đã có hoa, trồng được không?","NO","Không cho hai hoa kề nhau."),quiz("Luống chỉ có một ô trống, trồng bao nhiêu?",1,"Không có hàng xóm."),quiz("Hai ô trống liền nhau, có thể trồng cả hai không?","NO","Chỉ một khóm.")],
 mistake:{wrong:"Không đánh dấu hoa vừa trồng.",why:"Có thể trồng hai ô kề nhau.",input:"2\n0 0",wrongOutput:"2"},
 challenge:test("6\n0 0 0 0 0 0","3","Xen kẽ 1,3,5."),
 tests:[test("7\n1 0 0 0 1 0 0","2","Ví dụ 1."),test("8\n0 0 0 0 0 0 0 1","3","Ví dụ 2."),test("1\n0","1","Một ô trống."),test("1\n1","0","Một ô có hoa."),test("2\n0 0","1","Không trồng sát nhau."),test("2\n1 0","0","Sát hoa cũ."),test("3\n0 1 0","0","Hai ô bị chặn."),test("3\n0 0 0","2","Hai đầu."),test("6\n0 0 0 0 0 0","3","Xen kẽ."),test("5\n1 0 1 0 1","0","Đã kín hợp lệ.")]
};
const lessons={LH049,TU026};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
