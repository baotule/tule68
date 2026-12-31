/* GIẢI MÃ ĐỀ THI Bảng A · Trang 49. Bốn mô hình SVG gốc, trạng thái từ lời giải. */
(function(root){
"use strict";
const P={ink:"#173b54",muted:"#47677b",blue:"#295baf",teal:"#126f63",amber:"#9e6315",red:"#ac3f4c",violet:"#684d9d"};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&apos;"})[c]);
const r=(x,y,w,h,fill,stroke="none",rx=12)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;
const t=(x,y,s,size=16,fill=P.ink,anchor="start",weight=700)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}">${esc(s)}</text>`;
const line=(x,y,x2,y2,c,w=2,dash="")=>`<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${dash?' stroke-dasharray="'+dash+'"':""}/>`;
const mark=(d,color,w=2.5)=>`<path d="${d}" class="cross-highlight" data-draw="true" pathLength="1" fill="none" stroke="${color}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars:{...vars},svg});
const test=(input,output,why)=>({input,output,why});
const shell=(head,sub,acc)=>r(1,1,638,318,"#eef5fa","#bed8e7",24)+r(23,18,7,35,acc,"none",4)+t(44,36,head,19,acc)+t(44,54,sub,12,P.muted);
const chip=(x,y,w,caption,value,acc)=>r(x,y,w,52,"#ffffff","#bfd8e4",11)+t(x+11,y+17,caption,12,P.muted)+t(x+11,y+40,value,String(value).length>11?15:String(value).length>8?18:23,acc);
const bottom=(s,acc=P.teal)=>r(24,276,592,29,"#ffffff","#c3dce7",9)+t(320,295,s,12,acc,"middle");
function rows(raw){if(typeof raw!=="string")throw Error("Cần văn bản.");return raw.replace(/\r\n/g,"\n").replace(/\r/g,"\n").replace(/\n$/,"").split("\n")}
function nums(row,n){const x=row.trim().split(/[ \t]+/);if(x.length!==n||x.some(s=>!/^\d+$/.test(s)))throw Error("Sai số nguyên trên dòng.");return x.map(Number)}
function valid(n,l,h){if(!Number.isSafeInteger(n)||n<l||n>h)throw Error("Số ngoài giới hạn.");return n}
const choose=(i,n)=>n<=80||i<=8||i>n-8||i%Math.ceil(n/65)===0;
const excerpt=a=>a.length<=12?a.join(", "):a.slice(0,6).join(", ")+" … "+a.slice(-3).join(", ")+" ("+a.length+" phần tử)";
function one(raw,n){const a=rows(raw);if(a.length!==1)throw Error("Cần một dòng.");return nums(a[0],n)}
function doubleParse(raw){const a=rows(raw);if(a.length!==2)throw Error("Cần hai dòng.");const[N]=nums(a[0],1);valid(N,2,100000);const A=nums(a[1],N);A.forEach(x=>valid(x,1,1000000));return{N,A}}
function doubleScene(v,info={}){
 let a=shell("THẺ SAO · NHÂN ĐÔI MỘT THẺ","Tổng tăng thêm đúng giá trị chiếc thẻ được chọn",P.violet);
 a+=chip(24,66,190,"TỔNG ĐÃ CỘNG",v.tong??"—",P.blue)+chip(225,66,190,"LỚN NHẤT",v.lon_nhat??"—",P.teal)+chip(426,66,190,"TỔNG TỐI ĐA",v.output??"—",P.violet);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 if(v.x!==undefined){a+=r(56,145,160,103,"#e8eef8",P.blue,10)+t(136,171,"THẺ ĐANG XÉT",11,P.muted,"middle")+t(136,209,v.x,24,P.blue,"middle")+r(425,145,160,103,"#e1f2e3",P.teal,10)+t(505,171,"THẺ LỚN NHẤT",11,P.muted,"middle")+t(505,209,v.lon_nhat,24,P.teal,"middle")+t(320,183,"Đã xét",12,P.muted,"middle")+t(320,206,(v.xet??0)+"/"+v.N,16,P.blue,"middle");if(info.final)a+=mark("M225 229 H414 l-8 -7 M414 229 l-8 7",P.teal)+t(320,245,"×2 thẻ lớn nhất",12,P.teal,"middle")}
 else a+=t(320,196,"Có "+v.N+" chiếc thẻ.",17,P.muted,"middle");
 return a+bottom(info.final?"In "+v.output+".":"Chỉ nhân đôi một thẻ; nếu nhiều thẻ cùng lớn nhất, chọn một.",P.violet)
}
const TU067={
 metric:{key:"tong",label:"Tổng điểm đã cộng"},hook:"Nhân đôi một thẻ làm tổng tăng đúng điểm thẻ đó, nên chọn thẻ lớn nhất.",
 concept:[{title:"Tổng ban đầu",text:"Cộng đủ N phần tử vào tong."},{title:"Mức tăng",text:"Thay a_i bằng 2a_i làm tổng mới bằng tong−a_i+2a_i=tong+a_i."},{title:"Chọn lớn nhất",text:"Giá trị tong cố định, muốn tong+a_i lớn nhất thì chọn a_i lớn nhất. Chọn một thẻ thôi kể cả có nhiều thẻ cùng cao."}],
 strategy:[{title:"Đọc",text:"Đọc N và dãy a.",formula:"a=list(map(int,input().split()))"},{title:"Duyệt",text:"Cộng tổng và cập nhật lớn nhất ở mỗi bước.",formula:"tong+=x; lon_nhat=max(lon_nhat,x)"},{title:"In",text:"Cộng thêm một lần giá trị lớn nhất.",formula:"print(tong+lon_nhat)"}],
 python:"N = int(input())\na = list(map(int, input().split()))\ntong = 0\nlon_nhat = 0\nfor x in a:\n    tong += x\n    lon_nhat = max(lon_nhat, x)\nprint(tong+lon_nhat)",
 parse:doubleParse,
 trace({N,A}){doubleParse(N+"\n"+A.join(" "));const v={N},frames=[];const add=(ln,tt,d,f=false)=>frames.push(frame(ln,tt,d,v,doubleScene(v,{final:f})));add(1,"Đọc N","Có "+N+" thẻ.");v.a=excerpt(A);add(2,"Đọc dãy","Đọc N điểm.");v.tong=0;v.xet=0;add(3,"Khởi tạo tổng","tong=0.");v.lon_nhat=0;add(4,"Khởi tạo lớn nhất","Điểm đều dương.");let last=0;for(let i=0;i<N;i++){v.x=A[i];v.tong+=v.x;v.lon_nhat=Math.max(v.lon_nhat,v.x);v.xet=i+1;if(choose(i+1,N)){add(7,"Xét thẻ "+(i+1),(i>last?"Đã xét "+(i-last)+" thẻ giữa các khung; ":"")+"Tổng "+v.tong+", lớn nhất "+v.lon_nhat+".");last=i+1}}const output=String(v.tong+v.lon_nhat);v.output=output;add(8,"In kết quả",output,true);return{output,frames}},
 quiz:[{prompt:"Tổng ban đầu ví dụ 1?",answer:"17",why:"3+7+2+5."},{prompt:"Chọn thẻ nào?",answer:"7",why:"Điểm lớn nhất."},{prompt:"Tổng tối đa?",answer:"24",why:"17+7=24."}],
 mistake:{wrong:"print(tong+2*lon_nhat)",why:"Tổng ban đầu đã chứa thẻ lớn nhất; chỉ tăng thêm một lần.",input:"4\n3 7 2 5",wrongOutput:"31"},
 challenge:{input:"4\n8 8 1 1",output:"26",why:"Tổng 18, nhân đôi một thẻ 8."},
 tests:[test("4\n3 7 2 5","24","Ví dụ 1"),test("5\n10 4 10 6 1","41","Ví dụ 2"),test("2\n1 1","3","Biên nhỏ"),test("2\n1 1000000","2000001","Lớn cuối"),test("2\n1000000 1","2000001","Lớn đầu"),test("3\n2 2 2","8","Toàn bằng"),test("3\n1 3 2","9","Lớn giữa"),test("4\n8 8 1 1","26","Trùng lớn nhất"),test("2\n1000000 1000000","3000000","Biên giá trị"),test("5\n1 2 3 4 5","20","Tăng dần")]
};
function waterParse(raw){const[V,A,B]=one(raw,3);valid(V,1,1000000);valid(A,2,100000);valid(B,1,A-1);return{V,A,B}}
function waterScene(v,final=false){
 let a=shell("BỒN NƯỚC · ƯU TIÊN BÌNH LỚN","Rót tối đa bình A trước, rồi mới đến bình B",P.teal);
 a+=chip(24,66,190,"BÌNH A ĐẦY",v.a??"—",P.blue)+chip(225,66,190,"BÌNH B ĐẦY",v.b??"—",P.teal)+chip(426,66,190,"NƯỚC THỪA (L)",v.du??"—",P.violet);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 const rem=v.du??v.con??v.V, tankH=75*rem/v.V;
 a+=r(42,144,125,95,"#d9ebf5",P.blue,8)+r(52,229-tankH,105,tankH,"#8bcce7","none",3)+t(104,255,rem+" / "+v.V+" L",12,P.blue,"middle");
 const pair=[[254,v.A,v.a,"BÌNH A",P.blue],[448,v.B,v.b,"BÌNH B",P.teal]];pair.forEach(([x,cap,count,label,col])=>{const h=68*cap/v.A;const minH=Math.max(2,h);a+=r(x+29,223-minH,85,minH,count?"#a7d9eb":"#f0f5f7",col,5)+r(x+52,145,39,12,"#d5e6eb",col,3)+t(x+70,170,label,11,P.muted,"middle")+t(x+70,190,cap+" L/bình",12,col,"middle")+t(x+70,248,count===undefined?"Chưa rót":count+" bình đầy",13,col,"middle")});
 return a+bottom(final?"In "+v.output+".":"Bình vẽ đại diện, nhãn ghi dung tích và số bình thật.",P.teal)
}
const TT043={
 metric:{key:"du",label:"Lít nước thừa cuối cùng"},hook:"Rót bình A trước theo thứ tự bắt buộc, sau đó dùng phần dư để rót B.",
 concept:[{title:"Bình lớn",text:"V//A là số bình A đầy tối đa. Không rót dở."},{title:"Phần còn lại",text:"V%A là nước còn lại sau bước A, nhỏ hơn A."},{title:"Bình nhỏ",text:"Chia phần còn cho B, thương là số bình B đầy và dư là lượng nước cuối cùng."}],
 strategy:[{title:"Đọc",text:"Đọc V,A,B với A>B.",formula:"V,A,B=map(int,input().split())"},{title:"Rót A",text:"Tính số bình A và lượng còn.",formula:"a=V//A; con=V%A"},{title:"Rót B",text:"Chia phần còn cho B và in.",formula:"b=con//B; du=con%B; print(a,b,du)"}],
 python:"V, A, B = map(int, input().split())\na = V//A\ncon = V%A\nb = con//B\ndu = con%B\nprint(a, b, du)",
 parse:waterParse,
 trace({V,A,B}){waterParse(V+" "+A+" "+B);const v={V,A,B},frames=[];const add=(ln,tt,d,f=false)=>frames.push(frame(ln,tt,d,v,waterScene(v,f)));add(1,"Đọc dữ liệu","Bồn "+V+" L.");v.a=Math.floor(V/A);add(2,"Đếm bình lớn","a="+v.a+".");v.con=V%A;add(3,"Nước sau A","con="+v.con+" L.");v.b=Math.floor(v.con/B);add(4,"Đếm bình nhỏ","b="+v.b+".");v.du=v.con%B;add(5,"Nước còn cuối","du="+v.du+" L.");const output=[v.a,v.b,v.du].join(" ");v.output=output;add(6,"In kết quả",output,true);return{output,frames}},
 quiz:[{prompt:"59//10 bằng bao nhiêu?",answer:"5",why:"Đầy 5 bình lớn."},{prompt:"Còn bao nhiêu lít sau A?",answer:"9",why:"59−50."},{prompt:"Ba số cần in?",answer:"5 2 1",why:"9=2×4+1."}],
 mistake:{wrong:"Rót B trước A",why:"Vi phạm ưu tiên bắt buộc.",input:"59 10 4",wrongOutput:"0 14 3"},
 challenge:{input:"9 10 4",output:"0 2 1",why:"Không đủ đầy A, đầy hai B và còn một lít."},
 tests:[test("59 10 4","5 2 1","Ví dụ 1"),test("47 12 5","3 2 1","Ví dụ 2"),test("1 2 1","0 1 0","Biên nhỏ"),test("1 3 2","0 0 1","Không đầy bình nào"),test("10 10 4","1 0 0","Chia hết A"),test("18 10 4","1 2 0","Dư chia hết B"),test("9 10 4","0 2 1","Không đủ A"),test("1000000 100000 99999","10 0 0","Biên lớn"),test("999999 100000 1","9 99999 0","B nhiều nhất"),test("1000000 2 1","500000 0 0","A nhiều")]
};
function deficientParse(raw){const[N]=one(raw,1);return{N:valid(N,2,1000000)}}
function deficientScene(v,info={}){
 let a=shell("GIỎ THẺ · SỐ THIẾU HỤT","Chỉ cộng ước dương nhỏ hơn chính N",P.teal);
 a+=chip(24,66,190,"SỐ N",v.N,P.blue)+chip(225,66,190,"TỔNG ƯỚC",v.tong??"—",P.teal)+chip(426,66,190,"ƯỚC ĐANG THỬ",v.i??"—",P.violet);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 if(info.i!==undefined){const i=info.i;a+=r(45,147,180,100,"#e7eef8",P.blue,10)+t(135,169,"ƯỚC THỬ",11,P.muted,"middle")+t(135,207,i,25,P.blue,"middle");if(info.pair!==undefined){a+=r(415,147,180,100,"#e5f1e7",P.teal,10)+t(505,169,"ƯỚC ĐỐI",11,P.muted,"middle")+t(505,207,info.pair,25,P.teal,"middle")+mark("M237 198 H403",P.teal)+t(320,183,"Tích = N",14,P.teal,"middle")+t(320,230,i===info.pair?"Trùng: chỉ một lần":"Hai ước khác nhau",12,P.ink,"middle")}
 else a+=t(410,197,"Không chia hết.",16,P.muted,"middle")}
 else if(v.tong!==undefined){a+=t(320,176,"Tổng ước: "+v.tong,20,P.teal,"middle")+t(320,226,v.tong<v.N?"Hiện nhỏ hơn N":v.tong===v.N?"Bằng N":"Lớn hơn N",16,P.ink,"middle")}else a+=t(320,199,"Bắt đầu với ước 1.",15,P.muted,"middle");
 return a+bottom(info.final?"In "+v.output+".":"Mỗi cặp có một ước không vượt căn bậc hai; tránh đếm trùng.",P.teal)
}
const SH054={
 metric:{key:"tong",label:"Tổng các ước thực sự"},hook:"Cộng ước 1 và từng cặp ước, không cộng chính N.",
 concept:[{title:"Ước thực sự",text:"Ước dương nhỏ hơn N; 1 luôn là ước thực sự vì N≥2."},{title:"Cặp ước",text:"Nếu i chia hết N thì j=N//i là ước đối. Mọi cặp có ít nhất một ước i với i×i≤N, nên chỉ cần thử đến đó."},{title:"Bình phương",text:"Nếu i=j thì chỉ cộng một lần. Tổng nhỏ hơn N mới là số thiếu hụt; bằng hoặc lớn hơn thì NO."}],
 strategy:[{title:"Khởi tạo",text:"Đọc N, đặt tong=1 và i=2.",formula:"tong=1; i=2"},{title:"Tìm cặp",text:"Trong khi i*i≤N, nếu N%i==0 thì cộng i và j nếu khác.",formula:"j=N//i; tong+=i; if j!=i: tong+=j"},{title:"Kết luận",text:"So sánh tổng các ước với N.",formula:"tong<N → YES; khác → NO"}],
 python:"N = int(input())\ntong = 1\ni = 2\nwhile i*i <= N:\n    if N%i == 0:\n        tong += i\n        j = N//i\n        if j != i:\n            tong += j\n    i += 1\nif tong < N:\n    print('YES')\nelse:\n    print('NO')",
 parse:deficientParse,
 trace({N}){deficientParse(String(N));const v={N},frames=[];const add=(ln,tt,d,i={})=>frames.push(frame(ln,tt,d,v,deficientScene(v,i)));add(1,"Đọc N","N="+N+".");v.tong=1;add(2,"Ước đầu tiên","tong=1.");v.i=2;add(3,"Bắt đầu thử","i=2.");let last=1;const bound=Math.floor(Math.sqrt(N));while(v.i*v.i<=N){const i=v.i,yes=N%i===0;let pair;if(yes){v.tong+=i;v.j=N/i;pair=v.j;if(pair!==i)v.tong+=pair}if(yes||choose(i-1,bound-1)){add(yes?(pair===i?8:9):5,"Thử "+i,(i-last>1?"Đã thử "+(i-last-1)+" số giữa các khung; ":"")+(yes?"Tìm được ước, tổng "+v.tong+".":"Không chia hết."),{i,pair});last=i}v.i++}add(11,"So sánh tổng","tong="+v.tong+", N="+N+".");const output=v.tong<N?"YES":"NO";v.output=output;add(output==="YES"?12:14,"In kết quả",output,{final:true});return{output,frames}},
 quiz:[{prompt:"Ước đối với 2 của 10?",answer:"5",why:"2×5=10."},{prompt:"Tổng ước thực sự của 10?",answer:"8",why:"1+2+5."},{prompt:"10 là số thiếu hụt?",answer:"YES",why:"8<10."}],
 mistake:{wrong:"Cộng cả i và j dù i=j",why:"Ước căn bậc hai bị đếm trùng.",input:"4",wrongOutput:"NO"},
 challenge:{input:"16",output:"YES",why:"Ước 1,2,4,8 tổng 15<16."},
 tests:[test("10","YES","Ví dụ 1"),test("12","NO","Ví dụ 2"),test("2","YES","Biên nhỏ"),test("3","YES","Nguyên tố"),test("4","YES","Bình phương"),test("6","NO","Hoàn hảo"),test("16","YES","Bình phương thiếu hụt"),test("28","NO","Hoàn hảo"),test("36","NO","Bình phương dư thừa"),test("1000000","NO","Biên lớn")]
};
function zigParse(raw){const[N]=one(raw,1);return{N:valid(N,100,1000000)}}
function zigScene(v,info={}){
 let a=shell("VÉ XE · CHỮ SỐ RĂNG CƯA","Các bước tăng và giảm phải đổi chiều luân phiên",P.violet);
 a+=chip(24,66,190,"SỐ GỐC",v.N,P.blue)+chip(225,66,190,"CẶP ĐÃ XÉT",v.xet??"—",P.teal)+chip(426,66,190,"KẾT QUẢ",v.output??"—",P.violet);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 const ds=String(v.N).split("").map(Number),dx=520/(ds.length-1),coords=ds.map((d,i)=>[60+i*dx,242-d*9]);
 for(let i=0;i<coords.length;i++){const [x,y]=coords[i];if(i){const [xx,yy]=coords[i-1];if(i<=(v.xet??0))a+=mark(`M${xx} ${yy} L${x} ${y}`,info.fail===i?P.red:P.teal,3);else a+=line(xx,yy,x,y,"#bccedb",2,"4 4")}a+=`<circle cx="${x}" cy="${y}" r="10" fill="#e1eafa" stroke="${P.blue}"/>`+t(x,y-14,ds[i],13,P.blue,"middle")}
 return a+bottom(info.final?"In "+v.output+".":info.fail?"Dừng: cặp không đổi chiều hoặc có chữ số bằng nhau.":"Độ cao mỗi điểm ứng với giá trị chữ số.",P.violet)
}
const CS089={
 metric:{key:"xet",label:"Số cặp chữ số đã xét"},hook:"So từng cặp kề nhau; hiệu mới phải khác 0 và trái dấu hiệu trước.",
 concept:[{title:"Hai chữ số khác nhau",text:"Hiệu d giữa chữ số tiếp theo và trước phải khác 0."},{title:"Chiều biến đổi",text:"Hiệu dương là tăng, hiệu âm là giảm. Tích hiệu trước và hiệu mới âm khi và chỉ khi trái dấu."},{title:"Răng cưa",text:"Nếu một cặp bằng nhau hoặc hai bước liên tiếp cùng chiều, kết luận NO ngay. Nếu mọi cặp hợp lệ thì YES."}],
 strategy:[{title:"Đọc",text:"Chuyển N thành xâu chữ số, đặt ok=True và truoc=0.",formula:"s=str(int(input())); ok=True; truoc=0"},{title:"So từng cặp",text:"Tính hiệu chữ số mới trừ chữ số cũ.",formula:"d=int(s[i+1])-int(s[i])"},{title:"Đổi chiều",text:"Nếu d=0 hoặc truoc*d>0 thì sai, dừng; nếu không lưu d.",formula:"if d==0 or truoc*d>0: ok=False; break"}],
 python:"s = str(int(input()))\nok = True\ntruoc = 0\nfor i in range(len(s)-1):\n    d = int(s[i+1])-int(s[i])\n    if d == 0 or truoc*d > 0:\n        ok = False\n        break\n    truoc = d\nif ok:\n    print('YES')\nelse:\n    print('NO')",
 parse:zigParse,
 trace({N}){zigParse(String(N));const v={N,s:String(N)},frames=[];let fail=0;const add=(ln,tt,d,f=false)=>frames.push(frame(ln,tt,d,v,zigScene(v,{fail,final:f})));add(1,"Đọc chữ số","s="+v.s+".");v.ok=true;add(2,"Cờ ban đầu","ok=True.");v.truoc=0;v.xet=0;add(3,"Chưa có chiều","truoc=0.");for(let i=0;i<v.s.length-1;i++){v.i=i;v.d=Number(v.s[i+1])-Number(v.s[i]);v.xet=i+1;fail=v.d===0||v.truoc*v.d>0?v.xet:0;add(5,"Tính hiệu "+(i+1),"d="+v.d+".");if(fail){v.ok=false;add(7,"Không hợp lệ","Bằng nhau hoặc cùng chiều.");add(8,"Dừng","Không cần xét tiếp.");break}v.truoc=v.d;add(9,"Lưu chiều",v.d>0?"Tăng.":"Giảm.")}const output=v.ok?"YES":"NO";v.output=output;add(v.ok?11:13,"In kết quả",output,true);return{output,frames}},
 quiz:[{prompt:"1→5 là tăng hay giảm?",answer:"Tăng",why:"5−1>0."},{prompt:"5→2 đổi chiều không?",answer:"Có",why:"Hiệu âm, trái dấu bước trước."},{prompt:"15283 in gì?",answer:"YES",why:"Tăng, giảm, tăng, giảm."}],
 mistake:{wrong:"Chỉ kiểm tra các chữ số kề khác nhau",why:"Khác nhau vẫn có thể tăng hoặc giảm liên tiếp.",input:"73284",wrongOutput:"YES"},
 challenge:{input:"909090",output:"YES",why:"Giảm, tăng, giảm, tăng, giảm."},
 tests:[test("15283","YES","Ví dụ 1"),test("73284","NO","Ví dụ 2"),test("100","NO","Biên nhỏ, bằng nhau"),test("101","YES","Giảm tăng"),test("121","YES","Tăng giảm"),test("123","NO","Tăng tăng"),test("321","NO","Giảm giảm"),test("112","NO","Hai chữ số đầu bằng"),test("909090","YES","Xen kẽ có 0"),test("1000000","NO","Biên lớn")]
};
const lessons={TU067,TT043,SH054,CS089};if(typeof module!=="undefined"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS||(root.GMDT_LESSONS={}),lessons);
})(typeof window!=="undefined"?window:globalThis);
