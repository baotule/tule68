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
function prefixSvg(N,L,R,K,i,best,caption){let s=bg("Lật đoạn · đọc phần đầu",caption)+r(20,78,600,158,"#fff","#aaceda",15);let start=i===null?0:Math.max(0,Math.min(i-3,N-8)),end=Math.min(N,start+8);for(let j=start;j<end;j++){let p=j+1,x=35+(j-start)*71,v=p>=L&&p<=R?L+R-p:p,selected=p<=K,read=i!==null&&j<=i,active=j===i;s+=`<g data-pos="${p}" data-value="${v}" data-selected="${selected?1:0}" data-read="${read?1:0}">`+t(x+32,102,p,12)+r(x,115,64,61,selected?read?"#a9dfca":"#d3e9e1":"#dcebf3",active?"#218a78":"#aacbd5",8)+t(x+32,149,v,22)+t(x+32,169,selected?"Xét":"Ngoài",11)+"</g>"}s+=t(320,218,"Hiện vị trí "+(start+1)+"–"+end+" / "+N+" · lật "+L+"–"+R+" · K="+K,12);return s+r(20,250,600,50,"#dff2e7","#aad4bf",11)+t(35,280,"LỚN NHẤT ĐÃ XÉT",14,"#48796c","start")+t(604,285,best??"—",27,"#177d6b","end")}
const DL144={
 metric:{key:"lon_nhat",label:"Giá trị lớn nhất phần đầu"},hook:"Không cần đảo cả dãy: tính giá trị tại từng vị trí trong K vị trí đầu sau lật rồi giữ giá trị lớn nhất.",
 concept:[{title:"Dãy gốc",text:"Trước lật, vị trí p chứa giá trị p."},{title:"Đối xứng trong đoạn",text:"Nếu L≤p≤R, giá trị sau lật là L+R−p. Ngoài đoạn, giá trị vẫn p."},{title:"Phần đầu",text:"Chỉ xét vị trí 1 tới K, kể cả phần của đoạn lật nằm ngoài K; không xét K số nhỏ nhất."}],
 strategy:[{title:"Đọc N,L,R,K",formula:"lon_nhat=0",text:"Mọi giá trị dương."},{title:"Tính từng vị trí",formula:"if L<=p<=R: v=L+R-p; else: v=p",text:"Duyệt p=1..K."},{title:"Giữ kỷ lục",formula:"if v>lon_nhat: lon_nhat=v",text:"In số lớn nhất đã thấy."}],
 python:`N = int(input())
L = int(input())
R = int(input())
K = int(input())
lon_nhat = 0
for p in range(1,K+1):
    if L <= p <= R:
        v = L + R - p
    else:
        v = p
    if v > lon_nhat:
        lon_nhat = v
print(lon_nhat)`,
 parse(raw){let rows=exact(raw,4);if(rows.some(a=>a.length!==1))throw Error("Mỗi dòng một số.");let [N,L,R,K]=rows.flat();if(N<1||N>2000||L<1||R<L||R>N||K<1||K>N)throw Error("N 1–2000; 1≤L≤R≤N, 1≤K≤N.");return [N,L,R,K]},
 trace([N,L,R,K]){let i=null,best=null,v=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N,L,R,K,i:i??"—",...(v===null?{}:{p:i+1,v}),...(best===null?{}:{lon_nhat:best})},prefixSvg(N,L,R,K,i,best,title)));add(4,"Đọc dữ liệu","Lật từ "+L+" đến "+R+"; xét "+K+" vị trí đầu.");best=0;add(5,"Khởi tạo","Chưa xét phần tử nào.");let prev=-1;for(i=0;i<K;i++){let p=i+1;v=p>=L&&p<=R?L+R-p:p;let rec=v>best;if(rec)best=v;if(i<4||i>=K-3){let skip=i-prev-1;add(rec?12:11,skip?"Gộp "+(skip+1)+" vị trí":"Xét vị trí "+p,(skip?"Đã xét đủ vị trí "+(prev+2)+" đến "+p+". ":"")+"Giá trị sau lật "+v+"; lớn nhất "+best+".");prev=i;}}i=K-1;add(13,"In kết quả","Giá trị lớn nhất "+best+".");return{output:String(best),frames}},
 quiz:[quiz("L=1, R=8, sau lật vị trí đầu có giá trị?",8,"1+8−1=8."),quiz("Xét bao nhiêu vị trí đầu?",3,"K=3."),quiz("Giá trị lớn nhất?",8,"Ba vị trí đầu là 8,7,6.")],
 mistake:{wrong:"Lấy giá trị lớn nhất là K vì dãy ban đầu tăng.",why:"Đảo đoạn có thể đưa số lớn hơn K vào phần đầu.",input:"8\n1\n8\n3",wrongOutput:"3"},
 challenge:test("2000\n1000\n2000\n1000","2000","Vị trí 1000 nhận giá trị 2000."),
 tests:[test("8\n1\n8\n3","8","Ví dụ 1."),test("8\n1\n1\n3","3","Ví dụ 2."),test("1\n1\n1\n1","1","N min."),test("5\n4\n5\n3","3","Đoạn ngoài phần đầu."),test("5\n2\n4\n2","4","Phần đầu giao đoạn."),test("5\n2\n4\n5","5","Xét cả dãy."),test("5\n1\n5\n1","5","Xét một vị trí."),test("5\n3\n3\n4","4","L=R."),test("2000\n1000\n2000\n1000","2000","N max."),test("2000\n2000\n2000\n1999","1999","Ngoài đoạn.")]
};
function budgetSvg(A,B,C,x,du,y,dem,caption){let s=bg("Mua móc khóa · dùng vừa khít C",caption)+r(20,79,600,155,"#fff","#aaceda",15);if(x!==null){let used=A*x,ratio=used/C,w=536;s+=r(52,112,w,53,"#f6dfb9","#b5c9ce",7);s+=r(52,112,w*ratio,53,"#bce8d8","#aac9d3",3);s+=t(320,136,"Loại A: "+x+" × "+A+" = "+used,17)+t(320,156,"Còn "+du+" nghìn đồng",14)+t(320,199,y===null?"Chưa có y dương nguyên":("Loại B: "+y+" × "+B+" = "+du),17,y===null?"#a46c40":"#167d6b");}else s+=t(320,157,"Chờ thử số móc khóa loại A",18);s+=t(320,222,"Ngân sách "+C+" nghìn đồng · bắt buộc mỗi loại ≥1",13);return s+r(20,250,600,50,"#dff2e7","#aad4bf",11)+t(35,280,"SỐ PHƯƠNG ÁN ĐẠT",14,"#48796c","start")+t(604,285,dem??"—",27,"#177d6b","end")}
const DT013={
 metric:{key:"dem",label:"Số nghiệm nguyên dương"},hook:"Thử số móc khóa x loại A, dùng tiền còn lại để xác định y loại B; chỉ đếm nếu y nguyên dương.",
 concept:[{title:"Hai loại phải có",text:"x≥1, y≥1; không cho mua 0 chiếc một loại."},{title:"Tiền còn lại",text:"Khi chọn x, số tiền đã dùng Ax; phần dư C−Ax phải dương và chia hết cho B."},{title:"Một x, tối đa một y",text:"Với mỗi x, y=(C−Ax)//B nếu thỏa điều kiện. Cặp có thứ tự theo hai loại; không đếm trùng."}],
 strategy:[{title:"Duyệt x",formula:"for x in range(1,C//A+1)",text:"Không dùng hơn ngân sách cho loại A."},{title:"Kiểm phần dư",formula:"du=C-A*x; if du>0 and du%B==0",text:"Nếu đúng thì y=du//B là nguyên dương."},{title:"Cộng nghiệm",formula:"dem=dem+1",text:"Cuối cùng in số cặp, không in từng cặp."}],
 python:`A, B, C = map(int,input().split())
dem = 0
for x in range(1,C//A+1):
    du = C - A*x
    if du > 0 and du % B == 0:
        dem = dem + 1
print(dem)`,
 parse(raw){let a=exact(raw,1)[0];if(a.length!==3||a[0]<1||a[0]>1000||a[1]<1||a[1]>1000||a[2]<1||a[2]>100000)throw Error("A,B 1–1000; C 1–100000.");return a},
 trace([A,B,C]){let x=null,du=null,y=null,dem=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{A,B,C,...(x===null?{}:{x,du,y:y??"—"}),...(dem===null?{}:{dem})},budgetSvg(A,B,C,x,du,y,dem,title)));add(1,"Đọc giá và ngân sách","A="+A+", B="+B+", C="+C+".");dem=0;add(2,"Khởi tạo","Chưa có nghiệm.");let max=Math.floor(C/A),prev=0;for(let i=1;i<=max;i++){x=i;du=C-A*x;let ok=du>0&&du%B===0;y=ok?du/B:null;if(ok)dem++;if(x<=4||x>=max-2||(ok&&dem===1)){let skip=x-prev-1;add(ok?6:5,skip?"Gộp "+(skip+1)+" giá trị x":"Thử x="+x,(skip?"Đã thử đủ x từ "+(prev+1)+" đến "+x+". ":"")+(ok?"Cặp cuối y="+y+" hợp lệ.":"Cặp cuối không có y nguyên dương.")+" Đã đếm "+dem+".");prev=x;}}add(7,"In số nghiệm","Có "+dem+" cặp.");return{output:String(dem),frames}},
 quiz:[quiz("A=2, x=3 dùng bao nhiêu nghìn?",6,"2×3=6."),quiz("Còn lại 12 nghìn mua loại B=3 được mấy chiếc?",4,"12//3=4."),quiz("Số nghiệm trong mẫu?",2,"(3,4) và (6,2).")],
 mistake:{wrong:"Chấp nhận y=0.",why:"Phải mua ít nhất một chiếc mỗi loại.",input:"2 3 18",wrongOutput:"3"},
 challenge:test("1 1 100000","99999","Mọi x=1..99999 cho y dương."),
 tests:[test("2 3 18","2","Ví dụ 1."),test("3 5 55","3","Ví dụ 2."),test("1 1 1","0","Không đủ hai loại."),test("1 1 2","1","(1,1)."),test("1 1 3","2","(1,2),(2,1)."),test("5 5 10","1","Giá bằng nhau."),test("2 4 7","0","Tổng không chia hết 2."),test("1000 1000 1","0","C quá nhỏ."),test("1000 1000 100000","99","x+y=100."),test("1 1 100000","99999","C max.")]
};
function editorSvg(ops,i,buf,cmd,caption){let s=bg("Bàn phím · thêm chữ và xóa lùi",caption)+r(20,79,600,159,"#fff","#aaceda",15);s+=t(320,105,i===null?"Chờ thao tác":"Thao tác "+(i+1)+" / "+ops.length+" · "+cmd,16);let start=Math.max(0,buf.length-8),end=buf.length;for(let j=start;j<end;j++){let x=35+(j-start)*71;s+=`<g data-pos="${j}" data-cp="${buf[j].codePointAt(0)}">`+r(x,124,64,64,"#bfe8d8","#aacbd5",8)+t(x+32,163,buf[j],28)+t(x+32,203,j+1,12)+"</g>"}if(!buf.length)s+=t(320,159,"Dòng chữ rỗng",18);s+=t(320,222,buf.length>8?"Hiện 8 ký tự cuối · tổng "+buf.length:"Hiện toàn bộ dòng chữ",13);return s+r(20,252,600,48,"#dff2e7","#aad4bf",11)+t(35,280,"ĐỘ DÀI DÒNG CHỮ",14,"#48796c","start")+t(604,285,buf.length,27,"#177d6b","end")}
const letter=c=>/\p{Letter}/u.test(c)&&(/[\p{Lowercase}\p{Uppercase}]/u.test(c));
const MP076={
 preserveRaw:true,metric:{key:"do_dai",label:"Độ dài dòng chữ"},hook:"Dùng danh sách làm bộ đệm: A thêm một chữ vào cuối, B xóa chữ cuối nếu còn.",
 concept:[{title:"Bộ đệm rỗng",text:"Ban đầu chưa có ký tự nào."},{title:"Lệnh theo thứ tự",text:"A c thêm đúng chữ c vào cuối; B xóa chữ cuối, không phải chữ đầu."},{title:"Xóa khi rỗng",text:"Nếu không còn ký tự thì bỏ qua lệnh B, không gọi pop() trên danh sách rỗng. Đề bảo đảm kết quả cuối không rỗng."}],
 strategy:[{title:"Khởi tạo",formula:"ky_tu=[]",text:"Đọc N thao tác theo từng dòng."},{title:"Đọc lệnh",formula:"lenh=input().split(); if lenh[0]=='A': ky_tu.append(lenh[1])",text:"Giữ đúng hoa/thường của ký tự."},{title:"Xóa và ghép",formula:'elif ky_tu: ky_tu.pop(); print("".join(ky_tu))',text:"Chỉ xóa khi có chữ; in dòng cuối."}],
 python:`N = int(input())
ky_tu = []
do_dai = 0
for i in range(N):
    lenh = input().split()
    if lenh[0] == "A":
        ky_tu.append(lenh[1])
    elif len(ky_tu) > 0:
        ky_tu.pop()
    do_dai = len(ky_tu)
print("".join(ky_tu))`,
 parse(raw){let rows=String(raw).replace(/\r?\n$/,"").split(/\r?\n/),h=ints(rows.shift()??"");if(h.length!==1||h[0]<1||h[0]>10000||rows.length!==h[0])throw Error("N 1–10000, đúng N dòng lệnh.");let ops=[],len=0;for(let line of rows){let r=line.trim().split(/\s+/u);if(r.length===1&&r[0]==="B"){ops.push(r);len=Math.max(0,len-1);}else if(r.length===2&&r[0]==="A"&&Array.from(r[1]).length===1&&letter(r[1])){ops.push(r);len++;}else throw Error("Lệnh phải là A c (một chữ hoa/thường) hoặc B.");}if(len===0)throw Error("Theo đề, xâu kết quả cuối không rỗng.");return ops},
 trace(ops){let i=null,buf=[],cmd=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N:ops.length,i:i??"—",lenh:cmd??"—",do_dai:buf.length},editorSvg(ops,i,buf,cmd,title)));add(1,"Đọc số lệnh","Có "+ops.length+" thao tác.");add(3,"Khởi tạo","Dòng chữ rỗng.");let prev=-1;for(i=0;i<ops.length;i++){let [op,c]=ops[i],desc;cmd=ops[i].join(" ");if(op==="A"){buf.push(c);desc="Thêm chữ "+c+" vào cuối.";}else if(buf.length){let removed=buf.pop();desc="Xóa chữ cuối "+removed+".";}else desc="Dòng rỗng, bỏ qua B.";if(i<5||i>=ops.length-3){let skip=i-prev-1;add(10,skip?"Gộp "+(skip+1)+" lệnh":"Xử lý lệnh "+(i+1),(skip?"Đã xử lý đủ lệnh "+(prev+2)+" đến "+(i+1)+". ":"")+desc+" Còn "+buf.length+" chữ.");prev=i;}}i=ops.length-1;add(11,"In kết quả","Dòng cuối có "+buf.length+" ký tự.");return{output:buf.join(""),frames}},
 quiz:[quiz("Sau A d và A a có bao nhiêu chữ?",2,"da."),quiz("Lệnh B thứ ba xóa bao nhiêu chữ?",1,"Xóa đúng chữ a ở cuối dòng."),quiz("Kết quả cuối dài bao nhiêu chữ?",4,"dnag có bốn chữ.")],
 mistake:{wrong:"B luôn xóa ký tự, kể cả khi rỗng.",why:"pop trên danh sách rỗng gây lỗi. Phải bỏ qua.",input:"2\nB\nA T",wrongOutput:"Lỗi"},
 challenge:test("6\nA Đ\nA á\nB\nA T\nA a\nA B","ĐTaB","Giữ chữ Unicode và hoa/thường."),
 tests:[test("6\nA d\nA a\nB\nA n\nA a\nA g","dnag","Ví dụ 1."),test("7\nB\nA T\nA H\nA X\nB\nA T\nA A","THTA","Ví dụ 2."),test("1\nA a","a","Một lệnh."),test("1\nA T","T","Giữ hoa."),test("2\nB\nA T","T","B khi rỗng."),test("4\nA a\nB\nB\nA b","b","B khi rỗng sau xóa."),test("3\nA A\nA a\nB","A","Xóa cuối."),test("3\nA a\nA b\nA c","abc","Chỉ thêm."),test("6\nA Đ\nA á\nB\nA T\nA a\nA B","ĐTaB","Unicode."),test("5\nA a\nA b\nB\nA c\nB","a","Xóa đúng cuối.")]
};
const lessons={DL144,DT013,MP076};if(typeof module==="object"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis)
