/* GIẢI MÃ ĐỀ THI Bảng A · Trang 34. Hai mô hình SVG gốc, trạng thái từ lời giải. */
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
function monthParse(raw){const r=rows(raw);if(r.length!==1)throw Error("Cần một dòng.");return valid(nums(r[0],1)[0],1,5000)}
function monthScene(v,fin=false){
 let a=shell("GIAN HÀNG TẾT · TRÙNG THÁNG SINH","12 tháng · xét cách xếp tránh trùng lâu nhất",P.teal);
 a+=chip(24,66,190,"SỐ BẠN",v.N,P.blue)+chip(225,66,190,"SỐ THÁNG",12,P.violet)+chip(426,66,190,"SỐ BẠN VƯỢT 12",v.vuot??"—",P.teal);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 for(let i=0;i<12;i++){const x=43+(i%6)*91,y=140+Math.floor(i/6)*54,filled=i<v.N;a+=r(x,y,80,46,filled?"#d8f2e5":"#eef3f6",filled?P.teal:"#c4dce7",7)+t(x+40,y+15,"THÁNG "+(i+1),10,P.muted,"middle");
 if(filled)a+=`<circle cx="${x+40}" cy="${y+26}" r="6" fill="#73b6a9"/><path d="M${x+28} ${y+41} Q${x+28} ${y+31} ${x+40} ${y+31} Q${x+52} ${y+31} ${x+52} ${y+41} Z" fill="#73b6a9"/>`;
 }
 a+=t(320,257,v.N>12?"Còn "+(v.N-12)+" bạn phải vào tháng đã có người.":"Có thể xếp mỗi bạn vào một tháng riêng.",11,v.N>12?P.red:P.muted,"middle");
 return a+bottom(fin?"In "+v.output+".":"Đây là cách xếp minh họa tránh trùng, không phải tháng sinh thật.",P.teal)
}
const DT129={
 metric:{key:"vuot",label:"Số bạn vượt 12 tháng riêng"},hook:"Có 12 tháng; bạn thứ 13 buộc phải trùng ít nhất một tháng.",
 concept:[{title:"12 ngăn tháng",text:"Mỗi bạn có một tháng sinh trong 12 tháng của năm."},{title:"Chưa chắc khi N≤12",text:"Có thể xếp mỗi bạn vào một tháng khác nhau, nên chưa bảo đảm trùng. NO không có nghĩa là chắc chắn không trùng."},{title:"Chắc chắn khi N>12",text:"Tối đa 12 bạn có thể đứng ở 12 tháng riêng. Thêm bạn thứ 13 buộc một tháng chứa ít nhất hai bạn."}],
 strategy:[{title:"Đọc số bạn",text:"Đọc N trên một dòng.",formula:"N=int(input())"},{title:"Tính số vượt 12",text:"Nếu N≤12, số vượt là 0; ngược lại N−12.",formula:"vuot=max(0,N-12)"},{title:"In kết luận",text:"Nếu vuot>0 in YES, nếu không in NO.",formula:'if vuot>0: print("YES")'}],
 python:'N = int(input())\nvuot = max(0, N-12)\nif vuot > 0:\n    print("YES")\nelse:\n    print("NO")',
 parse:monthParse,
 trace(N){valid(N,1,5000);const v={N},frames=[];const add=(ln,title,detail,fin=false)=>frames.push(frame(ln,title,detail,v,monthScene(v,fin)));add(1,"Đọc N",`Có ${N} bạn.`);v.vuot=Math.max(0,N-12);add(2,"Số bạn vượt 12",`max(0,${N}−12)=${v.vuot}.`);const output=v.vuot>0?"YES":"NO";v.output=output;add(v.vuot>0?4:6,"In kết luận",`In ${output}.`,true);return {output,frames};},
 quiz:[{prompt:"Một năm có bao nhiêu tháng?",answer:"12",why:"Từ tháng 1 đến 12."},{prompt:"Ví dụ 1 có một bạn, chắc chắn trùng không?",answer:"Không",why:"Không có hai bạn."},{prompt:"Ví dụ 1 in gì?",answer:"NO",why:"N=1≤12."}],
 mistake:{wrong:'if N>=12: print("YES")',why:"Với đúng 12 bạn có thể mỗi bạn ở một tháng khác nhau.",input:"12",wrongOutput:"YES"},
 challenge:{input:"14",output:"YES",why:"N>12, chắc chắn trùng."},
 tests:[test("1","NO","Ví dụ 1."),test("13","YES","Ví dụ 2."),test("2","NO","Hai bạn có thể khác tháng."),test("6","NO","Chưa chắc."),test("11","NO","Sát ngưỡng."),test("12","NO","Đúng 12."),test("14","YES","Sau ngưỡng."),test("40","YES","Biên subtest."),test("4999","YES","Sát lớn."),test("5000","YES","Biên lớn.")]
};
function coinParse(raw){const r=rows(raw),[N,S]=nums(r[0],2);valid(N,1,50000);valid(S,0,100000);if(r.length!==N+1)throw Error("Cần N dòng máy.");const a=r.slice(1).map(x=>nums(x,2));for(const [c,b]of a){valid(c,0,100000);valid(b,0,100000)}return {N,S,a}}
function coinScene(v,info={}){
 let a=shell("KHU TRÒ CHƠI · TÍCH ĐIỂM ĐỔI XU","Đủ phí thì chơi và nhận thưởng ngay, thiếu thì đi tiếp",P.violet);
 a+=chip(24,66,190,"MÁY ĐÃ XÉT",v.xet??"—",P.blue)+chip(225,66,190,"MÁY ĐÃ CHƠI",v.played??"—",P.teal)+chip(426,66,190,"XU HIỆN CÓ",v.S,P.violet);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 a+=r(48,145,192,102,"#e6edf6",P.blue,12)+t(144,161,"VÍ XU",11,P.muted,"middle")+r(84,169,120,49,"#dce8f7",P.blue,8)+t(144,200,v.S, String(v.S).length>9?15:23,P.blue,"middle",850)+t(144,237,"Số xu thật",11,P.muted,"middle");
 if(v.c!==undefined){const col=info.play?P.teal:info.play===false?P.red:P.blue;a+=r(278,143,299,106,"#f1f6fa",col,12)+t(294,160,"MÁY "+v.xet,11,col)+t(294,181,"Phí: "+v.c+" xu",13,P.ink)+t(294,202,"Thưởng: "+v.r+" xu",13,P.ink)+t(294,225,info.play?"ĐÃ CHƠI":info.play===false?"BỎ QUA":"ĐANG XÉT",12,col)}
 return a+bottom(info.final?"In "+v.output+".":info.play?"Trả phí trước, nhận thưởng ngay sau đó.":info.play===false?"Thiếu xu, không trừ/không thưởng, vẫn đi tiếp.":"Xu ban đầu có thể bằng 0.",P.violet)
}
const MP104={
 metric:{key:"S",label:"Số xu đang có"},hook:"Đi lần lượt từng máy; đủ xu mới chơi, thiếu xu chỉ bỏ qua và không dừng.",
 concept:[{title:"So phí với số xu hiện tại",text:"Máy i có phí c và thưởng r. Chỉ chơi nếu S≥c, kể cả bằng đúng hoặc c=0."},{title:"Trả rồi nhận ngay",text:"Nếu chơi, số xu mới là S−c+r, tăng số máy đã chơi thêm một. Phần thưởng có thể dùng ở máy tiếp theo."},{title:"Bỏ qua không đổi ví",text:"Nếu thiếu xu, không trả, không nhận thưởng, không tăng played. Vẫn xét tất cả các máy còn lại theo thứ tự."}],
 strategy:[{title:"Đọc N,S",text:"N máy, S xu ban đầu; played=0.",formula:"N,S=map(int,input().split()); played=0"},
 {title:"Duyệt máy",text:"Mỗi máy đọc c,r rồi kiểm S≥c.",formula:"if S>=c: S=S-c+r; played+=1"},
 {title:"In hai số",text:"Sau khi xét đủ N máy in played và S.",formula:"print(played,S)"}],
 python:"N, S = map(int, input().split())\nplayed = 0\nfor i in range(N):\n    c, r = map(int, input().split())\n    if S >= c:\n        S = S - c + r\n        played += 1\nprint(played, S)",
 parse:coinParse,
 trace({N,S,a}){coinParse(N+" "+S+"\n"+a.map(x=>x.join(" ")).join("\n"));const v={N,S},frames=[];const add=(ln,title,detail,info={})=>frames.push(frame(ln,title,detail,v,coinScene(v,info)));add(1,"Đọc N,S",`Có ${N} máy và ${S} xu.`);v.played=0;v.xet=0;add(2,"Đặt bộ đếm","Chưa chơi máy nào.");let prev=0;
 for(let i=0;i<N;i++){const [c,r]=a[i],before=v.S,play=before>=c;Object.assign(v,{i,c,r,xet:i+1});if(play){v.S=before-c+r;v.played++}if(choose(i+1,N)){const gap=i-prev;add(play?7:5,"Máy "+(i+1),(gap?"Đã xét đủ "+gap+" máy giữa các khung; ":"")+(play?`${before}−${c}+${r}=${v.S} xu.`:`${before}<${c}, bỏ qua máy.`),{play});prev=i+1}}
 const output=v.played+" "+v.S;v.output=output;add(8,"In kết quả",`In ${output}.`,{final:true});return {output,frames};},
 quiz:[{prompt:"Ví dụ 1: sau máy 1 còn mấy xu?",answer:"7",why:"10−6+3=7."},{prompt:"Máy 2 phí 8, có chơi được không?",answer:"Không",why:"7<8."},{prompt:"Ví dụ 1 in gì?",answer:"3 2",why:"Chơi 3 máy, còn 2 xu."}],
 mistake:{wrong:"if S>c:",why:"Bằng đúng phí vẫn được chơi, dùng > sẽ bỏ sai.",input:"1 5\n5 2",wrongOutput:"0 5"},
 challenge:{input:"3 0\n1 9\n0 2\n2 5",output:"2 5",why:"Máy đầu bỏ qua, máy 2 chơi miễn phí tăng 2, máy 3 trả 2 nhận 5."},
 tests:[test("4 10\n6 3\n8 5\n5 4\n6 2","3 2","Ví dụ 1."),test("3 5\n5 2\n3 1\n2 4","2 4","Ví dụ 2."),test("1 0\n0 0","1 0","Miễn phí, không thưởng."),test("1 0\n1 100","0 0","Thiếu xu."),test("1 5\n5 2","1 2","Bằng phí."),test("3 0\n1 9\n0 2\n2 5","2 5","Bỏ rồi chơi tiếp."),test("2 100000\n0 100000\n0 100000","2 300000","Thưởng lớn."),test("2 5\n5 0\n1 10","1 0","Hết xu."),test("2 1\n2 0\n3 1","0 1","Bỏ hết."),test("2 0\n0 1\n1 0","2 0","Thưởng dùng ngay.")]
};
function fieldParse(raw){const r=rows(raw);if(r.length!==1)throw Error("Cần một dòng.");const [D,R]=nums(r[0],2);valid(D,4,1000000);valid(R,2,D-1);if(D%2)throw Error("D phải chẵn.");return {D,R}}
function fieldScene(v,fin=false){
 let a=shell("SÂN BÓNG MINI · VẠCH SƠN VÀ DIỆN TÍCH","Bốn biên và một vạch giữa dài đúng R",P.teal);
 a+=chip(24,66,190,"DÀI D (M)",v.D,P.blue)+chip(225,66,190,"VẠCH SƠN (M)",v.son??"—",P.teal)+chip(426,66,190,"NỬA SÂN (M²)",v.nua??"—",P.violet);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 const w=310,h=Math.max(30,Math.min(102,w*v.R/v.D)),x=52,y=143+(102-h)/2;a+=r(x,y,w,h,"#99d6b3",P.teal,2)+r(x+2,y+2,w/2-2,h-4,"#b9e4c8","none",1);
 a+=mark(`M ${x} ${y} H ${x+w} V ${y+h} H ${x} Z M ${x+w/2} ${y} V ${y+h}`,"#fff",3)+t(x+w/2,y-5,"D = "+v.D+" m",11,P.blue,"middle")+t(x+w/4,y+h/2+4,"Nửa sân",11,P.teal,"middle");
 a+=t(385,160,"CHIỀU RỘNG",11,P.muted)+t(385,183,v.R+" m",17,P.teal)+t(385,211,"VẠCH GIỮA",11,P.muted)+t(385,233,v.R+" m",17,P.violet)+t(385,254,w*v.R/v.D<30||w*v.R/v.D>102?"Sơ đồ minh họa":"Sơ đồ tỷ lệ",10,P.muted);
 return a+bottom(fin?"In "+v.output+".":"Vạch trắng gồm hai cạnh D và ba đoạn R.",P.teal)
}
const LH037={
 metric:{key:"son",label:"Tổng chiều dài vạch sơn"},hook:"Đếm hai cạnh dài, ba cạnh rộng (gồm vạch giữa), rồi tính diện tích một nửa.",
 concept:[{title:"Bốn biên",text:"Chu vi hình chữ nhật là 2D+2R."},{title:"Vạch giữa",text:"Vạch chia sân theo chiều dài, song song cạnh rộng và dài đúng R. Tổng sơn 2D+3R."},{title:"Nửa sân",text:"D chẵn nên mỗi nửa dài D//2 và vẫn rộng R; diện tích (D//2)×R."}],
 strategy:[{title:"Đọc D,R",text:"D chẵn và D>R.",formula:"D,R=map(int,input().split())"},{title:"Tính vạch",text:"Hai cạnh dài, ba đoạn rộng.",formula:"son=2*D+3*R"},{title:"Tính diện tích, in",text:"Nửa sân dài D//2 rộng R, in hai số.",formula:"nua=(D//2)*R; print(son,nua)"}],
 python:"D, R = map(int, input().split())\nson = 2*D + 3*R\nnua = (D//2)*R\nprint(son, nua)",
 parse:fieldParse,
 trace({D,R}){fieldParse(D+" "+R);const v={D,R},frames=[];const add=(ln,title,detail,fin=false)=>frames.push(frame(ln,title,detail,v,fieldScene(v,fin)));add(1,"Đọc kích thước",`D=${D} m, R=${R} m.`);v.son=2*D+3*R;add(2,"Tính chiều dài sơn",`2×${D}+3×${R}=${v.son} m.`);v.nua=D/2*R;add(3,"Diện tích nửa sân",`${D/2}×${R}=${v.nua} m².`);const output=v.son+" "+v.nua;v.output=output;add(4,"In hai số",`In ${output}.`,true);return {output,frames};},
 quiz:[{prompt:"Ví dụ 1: chu vi biên ngoài?",answer:"64",why:"2×(20+12)=64."},{prompt:"Vạch giữa dài mấy mét?",answer:"12",why:"Bằng chiều rộng."},{prompt:"Diện tích nửa sân?",answer:"120",why:"10×12=120."}],
 mistake:{wrong:"son=2*(D+R)",why:"Quên vạch giữa dài R.",input:"20 12",wrongOutput:"64 120"},
 challenge:{input:"10 4",output:"32 20",why:"2×10+3×4=32; 5×4=20."},
 tests:[test("20 12","76 120","Ví dụ 1."),test("40 25","155 500","Ví dụ 2."),test("4 2","14 4","Biên nhỏ."),test("4 3","17 6","R sát D."),test("10 4","32 20","Sân 10×4."),test("1000 999","4997 499500","Biên subtest."),test("1000000 999999","4999997 499999500000","Biên lớn nhất."),test("1000000 2","2000006 1000000","Sân rất dài."),test("8 5","31 20","R lẻ được."),test("12 6","42 36","D gấp đôi R.")]
};
function acParse(raw){const r=rows(raw);if(r.length!==2)throw Error("Cần hai dòng.");const [N,C]=nums(r[0],2);valid(N,1,10000);valid(C,1,1000000);const a=nums(r[1],N);a.forEach(x=>valid(x,1,1000000));return {N,C,a}}
function acScene(v,info={}){
 let a=shell("PHÒNG HỌC · LẮP ĐIỀU HÒA","Mỗi phòng phải đủ công suất riêng, máy không dùng chung",P.violet);
 a+=chip(24,66,190,"CÔNG SUẤT MỖI MÁY",v.C,P.blue)+chip(225,66,190,"PHÒNG ĐÃ XÉT",v.xet??"—",P.teal)+chip(426,66,190,"TỔNG MÁY",v.tong??"—",P.violet);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 a+=r(44,145,244,100,"#e9edf7",P.blue,12)+t(166,165,v.xet?"PHÒNG "+v.xet:"PHÒNG HỌC",11,P.muted,"middle");
 a+=r(111,177,110,42,"#fff",P.blue,7)+line(122,204,209,204,P.blue,3)+line(152,217,146,231,P.teal,2)+line(175,217,181,231,P.teal,2);
 a+=t(316,155,"CÔNG SUẤT CẦN",11,P.muted)+t(316,177,v.p??"—",17,P.blue)+t(316,198,"MÁY CẦN LẮP",11,P.muted)+t(316,221,v.may??"—",19,P.teal)+t(316,244,v.may!==undefined?"Công suất đủ: "+v.may*v.C:"Chưa tính phòng",11,P.muted);
 return a+bottom(info.final?"In tổng "+v.tong+" máy.":"Hình điều hòa là ký hiệu; số máy thực ghi bằng số.",P.violet)
}
const TU011={
 metric:{key:"tong",label:"Tổng máy đã tính"},hook:"Làm tròn lên nhu cầu từng phòng rồi cộng, không chia chung một máy.",
 concept:[{title:"Một máy công suất C",text:"Nếu phòng cần p, phải chọn số máy nguyên k sao cho k×C≥p."},{title:"Chia làm tròn lên",text:"Nếu p chia hết C thì p//C máy là đủ; nếu còn dư phải thêm một. Công thức (p+C−1)//C cho đúng cả hai."},{title:"Mỗi phòng độc lập",text:"Không dùng chung máy, nên tính đủ từng phòng rồi cộng. Không cộng công suất cả dãy trước khi làm tròn."}],
 strategy:[{title:"Đọc N,C và nhu cầu",text:"N,C cùng dòng, N nhu cầu dòng sau.",formula:"N,C=map(int,input().split()); a=list(map(int,input().split()))"},{"title":"Tính máy mỗi phòng","text":"Duyệt p, chia làm tròn lên.",formula:"may=(p+C-1)//C"},{"title":"Cộng và in","text":"Cộng may vào tong; in sau N phòng.",formula:"tong+=may; print(tong)"}],
 python:"N, C = map(int, input().split())\na = list(map(int, input().split()))\ntong = 0\nfor p in a:\n    may = (p+C-1)//C\n    tong += may\nprint(tong)",
 parse:acParse,
 trace({N,C,a}){acParse(N+" "+C+"\n"+a.join(" "));const v={N,C},frames=[];const add=(ln,title,detail,info={})=>frames.push(frame(ln,title,detail,v,acScene(v,info)));add(1,"Đọc N,C",`${N} phòng; công suất mỗi máy ${C}.`);v.a=excerpt(a);add(2,"Đọc nhu cầu","Đọc đủ N phòng.");v.tong=0;v.xet=0;add(3,"Khởi tạo tổng","tong=0.");let prev=0;
 for(const p of a){v.p=p;v.may=Math.floor((p+C-1)/C);v.tong+=v.may;v.xet++;if(choose(v.xet,N)){const gap=v.xet-prev-1;add(6,"Phòng "+v.xet,(gap?"Đã tính đủ "+gap+" phòng giữa các khung; ":"")+`Cần ${p}; lắp ${v.may} máy. Tổng ${v.tong}.`);prev=v.xet}}
 const output=String(v.tong);v.output=output;add(7,"In tổng số máy",`In ${output}.`,{final:true});return {output,frames};},
 quiz:[{prompt:"Ví dụ 1: phòng 15, máy công suất 10 cần bao nhiêu?",answer:"2",why:"Một máy thiếu, hai máy đủ."},{prompt:"Phòng 20 cần mấy máy?",answer:"2",why:"20 chia hết 10."},{prompt:"Tổng số máy cần mua?",answer:"5",why:"2+2+1=5."}],
 mistake:{wrong:"tong=(sum(a)+C-1)//C",why:"Chia làm tròn sau khi cộng công suất sẽ ngầm dùng chung máy.",input:"2 10\n1 1",wrongOutput:"1"},
 challenge:{input:"3 10\n10 11 1",output:"4",why:"1+2+1=4."},
 tests:[test("3 10\n15 20 7","5","Ví dụ 1."),test("4 6\n12 13 5 18","9","Ví dụ 2."),test("1 1\n1","1","Biên nhỏ."),test("2 10\n1 1","2","Không dùng chung."),test("1 10\n10","1","Chia hết."),test("1 10\n11","2","Dư 1."),test("3 10\n10 11 1","4","Challenge."),test("1 1000000\n1","1","Máy rất lớn."),test("1 1\n1000000","1000000","Nhu cầu lớn nhất."),test("2 3\n4 6","4","Dư và chia hết.")]
};
const lessons={DT129,MP104,LH037,TU011};if(typeof module!=="undefined"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS||(root.GMDT_LESSONS={}),lessons);
})(typeof window!=="undefined"?window:globalThis);
