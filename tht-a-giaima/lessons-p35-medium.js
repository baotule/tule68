/* Trang 35: DL143, DT063. */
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
function reversal(d,outside,mid,count,done=false){let[n,L,R]=d,q=shell("LẬT ĐOẠN · VỊ TRÍ GIỮ NGUYÊN","Ngoài đoạn đứng yên; trong đoạn chỉ tâm có thể đứng yên.",P.blue)+chip(24,180,"NGOÀI ĐOẠN",outside??"—",P.blue)+chip(215,180,"TÂM GIỮ NGUYÊN",mid??"—",P.gold)+chip(406,210,"TỔNG ĐỨNG YÊN",count??"—",P.teal)+pane();
 let center=Math.floor((L+R)/2),ids=n<=7?Array.from({length:n},(_,j)=>j+1):[...new Set([1,L-1,L,center,R,R+1,n])].filter(j=>j>=1&&j<=n).sort((a,b)=>a-b),w=Math.min(70,480/ids.length),x0=342-w*ids.length/2;
 q+=t(38,171,"Trước",12,P.muted)+t(38,220,"Sau",12,P.muted);
 ids.forEach((j,k)=>{let xx=x0+k*w,inside=j>=L&&j<=R,v=inside?L+R-j:j,on=j===v,show=inside?mid!=null:outside!=null;
 q+=t(xx+w/2,150,j,11,P.muted,"middle")+r(xx+3,157,w-6,31,inside?"#e2e8f4":"#e8f2f5",inside?P.violet:"#c1d8e3",5)+t(xx+w/2,178,j,13,P.ink,"middle");
 q+=r(xx+3,206,w-6,31,show?(on?"#cceadf":"#f3dedf"):"#e7eff4",show?(on?P.teal:P.red):"#c1d8e3",5)+t(xx+w/2,227,show?v:"—",13,show?(on?P.teal:P.red):P.muted,"middle");if(show&&on)q+=path("M "+(xx+w/2)+" 188 V 205",P.teal,2);});
 q+=t(320,257,n>7?"Minh họa một số vị trí, đếm trên toàn bộ dãy.":"Xanh: giữ nguyên; đỏ: đã đổi.",12,P.muted,"middle");
 return q+foot(done?"Đếm được "+count+" vị trí giữ nguyên.":mid!=null?(mid===1?"Tổng L+R chẵn, có đúng một tâm nguyên.":"Tổng L+R lẻ, không có tâm nguyên."):outside!=null?"Ngoài đoạn có (L−1)+(N−R) vị trí.":"Chỉ lật từ L đến R, không lật ngoài đoạn.",P.blue);}
const DL143={
 metric:{key:"dem",label:"Số vị trí giữ nguyên đã đếm"},hook:"Sau khi lật, vị trí i trong đoạn nhận giá trị L+R−i. Chỉ tâm đoạn có thể bằng i.",
 concept:[item("Ngoài đoạn","L−1 vị trí bên trái và N−R bên phải không đổi."),item("Tâm đoạn","Trong đoạn, cần i=L+R−i, tức 2i=L+R."),item("Chẵn/lẻ","L+R chẵn thì có đúng một tâm nguyên nằm trong đoạn; lẻ thì không.")],
 strategy:[strat("Đếm ngoài","ngoai = (l-1)+(n-r)","Các vị trí ngoài chắc chắn giữ nguyên."),strat("Tâm","tam = 1 if (l+r)%2 == 0 else 0","Cũng có thể kiểm độ dài đoạn lẻ."),strat("Cộng","dem = ngoai+tam","In đúng một số.")],
 python:"n, l, r = map(int, input().split())\ndem = 0\nngoai = (l-1)+(n-r)\ndem += ngoai\nif (l+r)%2 == 0:\n    tam = 1\nelse:\n    tam = 0\ndem += tam\nprint(dem)",
 parse(s){let[n,l,r]=tokens(lines(s,1)[0],3).map(x=>num(x,1,2000));if(l>r||r>n)throw Error("Cần L ≤ R ≤ N.");return[n,l,r];},
 trace(d){let[n,l,r]=d,ngoai=(l-1)+(n-r),tam=(l+r)%2===0?1:0,dem=ngoai+tam,output=String(dem);return{output,frames:[frame(1,"Đọc đoạn lật","N="+n+", L="+l+", R="+r+".",{n,l,r},reversal(d)),frame(2,"Chưa đếm","Bắt đầu từ 0.",{dem:0},reversal(d,null,null,0)),frame(4,"Đếm vị trí ngoài","Có "+ngoai+" chỗ ngoài đoạn.",{ngoai,dem:ngoai},reversal(d,ngoai,null,ngoai)),frame(tam?6:8,"Kiểm tra tâm",tam?"Có một tâm nguyên.":"Không có tâm nguyên.",{ngoai,tam,dem:ngoai},reversal(d,ngoai,tam,ngoai)),frame(9,"Cộng hai phần","Có "+dem+" vị trí.",{ngoai,tam,dem},reversal(d,ngoai,tam,dem)),frame(10,"In kết quả",output,{ngoai,tam,dem,output},reversal(d,ngoai,tam,dem,true))]};},
 quiz:[quiz("L=3,R=7, tâm ở vị trí?",5,"(3+7)/2=5."),quiz("L=2,R=5 có tâm nguyên không?","NO","Tổng 7 lẻ."),quiz("L=R thì bản thân vị trí có đổi không?","NO","Lật một phần tử giữ nguyên.")],
 mistake:{wrong:"Bỏ luôn tất cả vị trí trong đoạn.",why:"Nếu độ dài đoạn lẻ, tâm giữ nguyên.",input:"10 3 7",wrongOutput:"5"},
 challenge:test("9 2 8","3","Ngoài là 1 và 9, tâm là 5."),
 tests:[test("10 3 7","6","Ví dụ 1."),test("8 1 7","2","Ví dụ 2."),test("1 1 1","1","Biên nhỏ."),test("2 1 2","0","Lật hết, không tâm."),test("3 1 3","1","Lật hết có tâm."),test("10 4 4","10","Một vị trí."),test("10 3 6","6","Ngoài đoạn chẵn."),test("9 2 8","3","Hai ngoài và tâm."),test("2000 1 2000","0","Biên N chẵn."),test("2000 1000 1000","2000","Biên, lật một vị trí.")]
};
const MOD=1000000007;
function pennants(n,i,a,b,oldA,oldB,total,skip=0,done=false){let q=shell("DÂY CỜ · HAI NHÓM KẾT THÚC","Không nối A sau A; B và C nối được sau mọi xâu.",P.violet)+chip(24,180,"ĐỘ DÀI ĐÃ TÍNH",i??"—",P.blue)+chip(215,180,"KẾT THÚC A",a??"—",P.red)+chip(406,210,"KẾT THÚC B/C",b??"—",P.teal)+pane();
 [[43,"TRƯỚC: A",oldA,P.red],[43,"TRƯỚC: B/C",oldB,P.teal]].forEach(([x,lab,v,c],j)=>{let y=147+j*49;q+=r(x,y,146,44,"#e8f1f5","#bdd5e2",7)+t(x+73,y+15,lab,11,c,"middle")+t(x+73,y+34,v??"—",15,P.ink,"middle");});
 [[452,"MỚI: A",a,P.red],[452,"MỚI: B/C",b,P.teal]].forEach(([x,lab,v,c],j)=>{let y=147+j*49;q+=r(x,y,146,44,"#e8f1f5","#bdd5e2",7)+t(x+73,y+15,lab,11,c,"middle")+t(x+73,y+34,v??"—",15,P.ink,"middle");});
 if(i>1){q+=path("M 190 218 Q 320 218 451 169",P.red,2)+path("M 190 169 Q 320 169 451 218",P.teal,2)+path("M 190 215 H 451",P.teal,2)+t(286,163,"×2",13,P.teal,"middle")+t(359,183,"×1",13,P.red,"middle")+t(322,232,"×2",13,P.teal,"middle");}
 else q+=t(320,187,"A · B · C",19,P.violet,"middle");
 q+=t(320,258,total==null?"Kết quả luôn lấy dư 1.000.000.007.":"Tổng hai nhóm (lấy dư): "+total,12,P.muted,"middle");
 return q+foot(done?"In kết quả: "+total+".":skip?"Đã tính "+skip+" độ dài giữa (gộp).":i===1?"Độ dài 1: A có 1 cách, B/C có 2 cách.":i==null?"Chỉ dùng hai số đếm, không sinh mọi xâu.":"Nhóm mới A nhận từ B/C; B/C nhận từ cả hai nhóm.",P.violet);}
const DT063={
 metric:{key:"i",label:"Độ dài xâu đã tính"},hook:"Chỉ nhớ hai nhóm xâu hợp lệ: kết thúc A và kết thúc B/C. Không cần tạo từng xâu.",
 concept:[item("Hai nhóm","Mỗi xâu hợp lệ kết thúc A hoặc B/C, không trùng nhóm."),item("Nối A","Chỉ thêm A sau xâu kết thúc B hoặc C."),item("Nối B/C","Cả hai ký tự B và C đều nối được sau mọi xâu; nhân 2. Lấy dư để giữ số nhỏ.")],
 strategy:[strat("Độ dài 1","ket_a=1; ket_khac=2","Ba xâu A, B, C."),strat("Tạo nhóm mới","moi_a=ket_khac; moi_khac=2*(ket_a+ket_khac)%mod","Tính cả hai bằng số cũ rồi cập nhật."),strat("Kết quả","(ket_a+ket_khac)%mod","Duyệt đến đúng N, không tạo danh sách xâu.")],
 python:"n = int(input())\nmod = 1000000007\nket_a = 1\nket_khac = 2\ni = 1\nwhile i < n:\n    moi_a = ket_khac\n    moi_khac = 2*(ket_a+ket_khac)%mod\n    ket_a = moi_a\n    ket_khac = moi_khac\n    i += 1\nprint((ket_a+ket_khac)%mod)",
 parse(s){return num(tokens(lines(s,1)[0],1)[0],1,100000);},
 trace(n){let a=1,b=2,i=1,last=1,pa=null,pb=null,F=[frame(2,"Đọc độ dài","N="+n+".",{n,mod:MOD},pennants(n)),frame(5,"Độ dài 1","Có A, B, C.",{i,ket_a:a,ket_khac:b},pennants(n,i,a,b,null,null,3))];while(i<n){pa=a;pb=b;a=pb;b=2*(pa+pb)%MOD;i++;if(show(i-2,n-1)){let total=(a+b)%MOD;F.push(frame(11,"Nối đến độ dài "+i,"Nhóm A "+a+", nhóm B/C "+b+" (lấy dư).",{i,ket_a:a,ket_khac:b,moi_a:a,moi_khac:b,oldA:pa,oldB:pb},pennants(n,i,a,b,pa,pb,total,i-last-1)));last=i;}}let total=(a+b)%MOD,output=String(total);F.push(frame(12,"In phần dư",output,{i,ket_a:a,ket_khac:b,output},pennants(n,i,a,b,pa,pb,total,0,true)));return{output,frames:F};},
 quiz:[quiz("Nối A sau A có hợp lệ không?","NO","Cặp AA bị cấm."),quiz("Một xâu hợp lệ nối B hoặc C có mấy cách?",2,"Hai chữ đều được."),quiz("Độ dài 2 có bao nhiêu xâu?",8,"3² trừ AA.")],
 mistake:{wrong:"Cho A nối sau mọi xâu.",why:"Tạo ra AA.",input:"2",wrongOutput:"9"},
 challenge:test("4","60","Kết thúc A: 16, B/C: 44."),
 tests:[test("2","8","Ví dụ 1."),test("3","22","Ví dụ 2."),test("1","3","Biên nhỏ."),test("4","60","Thêm một chữ."),test("5","164","Hai nhóm."),test("6","448","Hai nhóm."),test("7","1224","Hai nhóm."),test("8","3344","Hai nhóm."),test("9","9136","Hai nhóm."),test("10","24960","Hai nhóm.")]
};
const lessons={DL143,DT063};if(typeof module==="object")module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
