/* GIẢI MÃ ĐỀ THI Bảng A · Trang 13. Hai mô hình SVG gốc, trạng thái từ lời giải. */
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
const ALPHA="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
function shiftParse(raw){const r=rows(raw);if(r.length!==2||!/^[A-Z]{1,30}$/.test(r[0]))throw Error("Cần xâu in hoa A..Z, dài 1..30 và dòng K.");const [K]=nums(r[1],1);valid(K,0,26);return {S:r[0],K}}
function timeParse(raw){const r=rows(raw);if(r.length!==2)throw Error("Cần đúng hai dòng.");const [N]=nums(r[0],1);valid(N,1,10000);const a=nums(r[1],N);a.forEach(x=>valid(x,1,100000));return {N,a}}
function letterScene(v,stage,active=null,fin=false){
 let a=shell("MẬT THƯ · DỊCH NỬA ĐẦU","Bảng chữ cái đi vòng từ Z về A; chỉ đổi phần trước len(S)//2",P.violet);
 a+=chip(24,66,190,"ĐỘ DÀI XÂU",v.S.length,P.blue)+chip(225,66,190,"NỬA ĐẦU",v.nua??"—",P.violet)+chip(426,66,190,"CHỮ ĐÃ DỊCH",v.daDich??0,P.teal);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 const n=v.S.length,step=Math.min(19,530/n),x0=320-n*step/2,top=145;
 for(let i=0;i<n;i++){const x=x0+i*step,half=v.nua!==undefined&&i<v.nua,focus=active&&i===active.i;
 a+=r(x,top,step-1,23,focus?"#eee0fa":half?"#ddeafa":"#e4f4e9",focus?P.violet:half?"#adc6e0":"#c0ded1",3)+t(x+step/2,top+15,v.S[i],Math.min(14,step*.73),half?P.blue:P.teal,"middle",850);
 }
 if(v.nua!==undefined){const boundary=x0+v.nua*step;a+=line(boundary,142,boundary,171,P.amber,2,"3 2")}
 a+=t(320,183,"K = "+(v.K??"—")+" · lam: nửa đầu · lục: giữ nguyên",10,P.muted,"middle");
 if(active){const from=active.p,to=active.to;for(let j=0;j<26;j++){const x=45+j*21,y=191,src=j===from,dst=to!==null&&j===to,col=dst?P.teal:src?P.violet:P.muted;
 a+=r(x,y,19,23,src&&dst?"#dfedea":dst?"#d5f3e3":src?"#e9dafa":"#edf2f6",src||dst?col:"#cbdbe5",4)+t(x+9.5,y+15,ALPHA[j],10,col,"middle",850);
 }
 if(to!==null){const sx=54.5+from*21,tx=54.5+to*21;
 a+=mark(from===to?`M ${sx-8} 218 Q ${sx} 224 ${sx+8} 218`:`M ${sx} 216 Q ${(sx+tx)/2} 233 ${tx} 216`,P.teal,2);
 }
 }
 const result=v.kq??"";a+=t(42,248,"ĐÃ GHÉP",11,P.muted)+t(140,248,result||"—",Math.min(16,440/Math.max(1,result.length)*1.6),P.teal,"start",850);
 return a+bottom(fin?"Xâu kết quả: "+v.output+".":active&&active.to!==null?"Dịch "+ALPHA[active.p]+" tiến "+v.K+" bước → "+ALPHA[active.to]+".":"Giữ nguyên các chữ nằm từ vị trí nua trở đi (chỉ số Python).",P.violet)
}
const XK135={
 metric:{key:"daDich",label:"Số ký tự nửa đầu đã xử lý"},hook:"Dịch đúng nửa đầu, hết Z thì quay lại A; nửa sau không đổi.",
 concept:[{title:"Chia nửa bằng chia nguyên",text:"Lấy nua=len(S)//2. Với độ dài lẻ, nửa đầu ngắn hơn một chữ: ví dụ ABC có nửa đầu A, nửa sau BC. Xâu một chữ có nửa đầu rỗng."},{title:"Vòng 26 chữ cái",text:"Bảng chữ A..Z có chỉ số 0..25. Nếu chữ đang ở p, dịch tiến K bước đến (p+K)%26. Ví dụ Z dịch 1 thành A."},{title:"Ghép kết quả",text:"Chỉ đổi các chữ có chỉ số từ 0 đến nua−1. Sau đó nối nguyên văn phần S[nua:] vào cuối; thứ tự và độ dài giữ nguyên."}],
 strategy:[{title:"Đọc, tính nửa",text:"Hai dòng S, K. Xác định độ dài nửa đầu, tạo bảng 26 chữ.",formula:'nua = len(S) // 2; bang = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"'},{title:"Đổi từng chữ nửa đầu",text:"Tìm chỉ số của S[i] bằng bang.index, cộng K rồi chia lấy dư 26 để quay vòng.",formula:"p = bang.index(S[i]); moi = bang[(p + K) % 26]"},
 {title:"Nối nửa sau",text:"Ghép các chữ mới, cuối cùng nối S[nua:] nguyên văn rồi in.",formula:"kq += moi; kq += S[nua:]; print(kq)"}],
 python:'S = input()\nK = int(input())\nnua = len(S) // 2\nbang = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"\nkq = ""\nfor i in range(nua):\n    p = bang.index(S[i])\n    moi = bang[(p + K) % 26]\n    kq += moi\nkq += S[nua:]\nprint(kq)',
 parse:shiftParse,
 trace({S,K}){shiftParse(S+"\n"+K);const v={S},frames=[];const add=(ln,title,detail,active=null,fin=false)=>frames.push(frame(ln,title,detail,v,letterScene(v,ln,active,fin)));
 add(1,"Đọc xâu",`S = ${S}, dài ${S.length} chữ.`);v.K=K;add(2,"Đọc bước dịch",`K = ${K}.`);v.nua=Math.floor(S.length/2);add(3,"Tính nửa đầu",`len(S)//2 = ${v.nua}.`);v.bang=ALPHA;add(4,"Tạo vòng chữ","Chữ A ở chỉ số 0, Z ở chỉ số 25.");v.kq="";v.daDich=0;add(5,"Khởi tạo xâu mới","kq ban đầu rỗng.");
 for(let i=0;i<v.nua;i++){v.i=i;v.p=ALPHA.indexOf(S[i]);add(7,"Tìm chỉ số chữ",`S[${i}] = ${S[i]}, vị trí ${v.p} trong bảng.`,{i,p:v.p,to:null});
 const to=(v.p+K)%26;v.moi=ALPHA[to];add(8,"Dịch trên vòng",`(${v.p}+${K}) % 26 = ${to}, chữ mới ${v.moi}.`,{i,p:v.p,to});
 v.kq+=v.moi;v.daDich++;add(9,"Ghép chữ đã đổi",`kq hiện là ${v.kq}.`,{i,p:v.p,to});}
 v.kq+=S.slice(v.nua);add(10,"Nối nguyên nửa sau",`Nối ${S.slice(v.nua)} vào cuối, không thay đổi nửa sau.`);
 const output=v.kq;v.output=output;add(11,"In xâu mới",`In ${output}.`,null,true);return {output,frames};
 },
 quiz:[{prompt:"Ví dụ 1: ABC có nửa đầu dài mấy chữ?",answer:"1",why:"3 // 2 = 1."},{prompt:"A dịch tiến 1 bước thành chữ nào?",answer:"B",why:"(0+1)%26=1 ứng với B."},{prompt:"Toàn bộ xâu sau khi dịch trong ví dụ 1?",answer:"BBC",why:"Chỉ A đổi thành B; BC giữ nguyên."}],
 mistake:{wrong:"nua = (len(S) + 1) // 2",why:"Làm tròn lên khiến xâu lẻ dịch thừa một chữ ở nửa sau.",input:"ABC\n1",wrongOutput:"BCC"},
 challenge:{input:"XYZABC\n3",output:"ABCABC",why:"X,Y,Z dịch 3 thành A,B,C; ABC phía sau giữ nguyên."},
 tests:[test("ABC\n1","BBC","Ví dụ 1."),test("ABC\n2","CBC","Ví dụ 2."),test("Z\n1","Z","Nửa đầu rỗng."),test("ZA\n1","AA","Z quay lại A."),test("ABCD\n0","ABCD","Không dịch."),test("ABCD\n26","ABCD","Dịch đủ một vòng."),test("ABCDE\n1","BCCDE","Nửa đầu đúng 2 chữ."),test("ZZZZ\n25","YYZZ","Dịch 25, giữ nửa sau."),test("ABCDEFGHIJKLMNOPQRSTUVWXYZABCD\n1","BCDEFGHIJKLMNOPPQRSTUVWXYZABCD","Độ dài 30, chỉ 15 chữ đầu."),test("AZBY\n2","CBBY","Hai chữ đầu dịch và quay vòng.")]
};
function averageScene(v,a,stage,final=false){
 let z=shell("BAN GIÁM KHẢO · THỜI GIAN TRUNG BÌNH","Lấy phần nguyên của tổng chia N trước khi đổi sang phút và giây",P.teal);
 z+=chip(24,66,190,"TỔNG THỜI GIAN (GIÂY)",v.tong??"—",P.blue)+chip(225,66,190,"TRUNG BÌNH (GIÂY)",v.tb??"—",P.violet)+chip(426,66,190,"SỐ THÍ SINH",v.N,P.teal);
 z+=r(24,126,592,142,"#fff","#c4dce7",15);
 const count=Math.min(a.length,4),sample=a.slice(0,count),max=Math.max(1,...sample);
 z+=t(42,147,"THỜI GIAN CỦA CÁC BẠN (GIÂY)",11,P.muted);
 for(let i=0;i<count;i++){const y=157+i*21;z+=t(42,y+11,"#"+(i+1),10,P.muted)+r(68,y,128,12,"#e5edf4","none",5)+r(68,y,128*sample[i]/max,12,P.blue,"none",5)+t(205,y+10,sample[i],10,P.blue);}
 z+=t(42,259,a.length>4?"Hiện "+count+"/"+a.length+" bạn, tổng dùng đủ tất cả.":a.length?"Hiện đầy đủ "+a.length+" bạn.":"Chưa đọc thời gian.",10,P.muted);
 const cx=355,cy=197;
 z+=`<circle cx="${cx}" cy="${cy}" r="47" fill="#e7f5f0" stroke="#126f63" stroke-width="2"/>`;
 for(let i=0;i<12;i++){const p=i*Math.PI/6,x1=cx+Math.sin(p)*39,y1=cy-Math.cos(p)*39,x2=cx+Math.sin(p)*45,y2=cy-Math.cos(p)*45;z+=line(x1,y1,x2,y2,P.muted,1.5);}
 z+=t(cx,166,"0/60",10,P.muted,"middle")+t(cx+30,201,"15",10,P.muted,"middle")+t(cx,237,"30",10,P.muted,"middle")+t(cx-31,201,"45",10,P.muted,"middle");
 if(v.G!==undefined){const p=v.G*Math.PI/30,x=cx+Math.sin(p)*34,y=cy-Math.cos(p)*34;z+=mark(`M ${cx} ${cy} L ${x} ${y}`,P.violet,3)+`<circle cx="${cx}" cy="${cy}" r="4" fill="${P.violet}"/>`;}
 z+=t(424,159,"SỐ PHÚT",11,P.muted)+t(424,184,v.P??"—",21,P.blue)+t(424,213,"GIÂY DƯ",11,P.muted)+t(424,239,v.G??"—",21,P.violet);
 return z+bottom(final?"In "+v.P+" "+v.G+" · "+v.P+"×60 + "+v.G+" = "+v.tb+" giây.":v.tb!==undefined?"Chia trung bình cho 60 để lấy phút, phần dư 0–59 là giây.":"Mỗi thanh chỉ là thời gian của bạn có số thứ tự ghi bên trái.",P.teal);
}
const TG021={
 metric:{key:"tb",label:"Trung bình nguyên (giây)"},hook:"Cộng đủ thời gian, lấy trung bình phần nguyên rồi đổi sang phút và giây.",
 concept:[{title:"Cộng thời gian",text:"Tất cả dữ liệu là giây. Tính tổng bằng sum(a), không cần đổi phút trước khi cộng."},{title:"Trung bình lấy phần nguyên",text:"Dùng tổng // N để lấy phần nguyên giây, không làm tròn lên. Ví dụ 430//4 = 107, bỏ phần 0,5 giây."},{title:"Đổi đơn vị",text:"Mỗi phút có 60 giây. Chia nguyên tb//60 cho số phút, tb%60 cho số giây còn dư từ 0 đến 59."}],
 strategy:[{title:"Đọc dữ liệu",text:"N trên dòng 1; danh sách N thời gian trên dòng 2.",formula:"N = int(input()); a = list(map(int, input().split()))"},
 {title:"Tính tổng và trung bình",text:"Cộng tất cả a rồi chia nguyên cho N.",formula:"tong = sum(a); tb = tong // N"},
 {title:"Đổi phút, giây",text:"Tính phút bằng //60, giây còn lại bằng %60 và in cùng một dòng.",formula:"P = tb // 60; G = tb % 60; print(P, G)"}],
 python:"N = int(input())\na = list(map(int, input().split()))\ntong = sum(a)\ntb = tong // N\nP = tb // 60\nG = tb % 60\nprint(P, G)",
 parse:timeParse,
 trace({N,a}){valid(N,1,10000);if(!Array.isArray(a)||a.length!==N)throw Error("Sai N.");a.forEach(x=>valid(x,1,100000));const v={N},frames=[];let shown=[];const add=(ln,title,detail,fin=false)=>frames.push(frame(ln,title,detail,v,averageScene(v,shown,ln,fin)));
 add(1,"Đọc số thí sinh",`N = ${N}.`);shown=a;v.a=a.length<=12?a.join(", "):a.slice(0,6).join(", ")+" … "+a.slice(-3).join(", ")+" ("+N+" bạn)";add(2,"Đọc thời gian",`Đọc đúng ${N} số giây.`);
 v.tong=a.reduce((s,x)=>s+x,0);add(3,"Cộng thời gian",`sum(a) = ${v.tong} giây.`);v.tb=Math.floor(v.tong/N);add(4,"Lấy trung bình nguyên",`${v.tong} // ${N} = ${v.tb} giây; chỉ lấy phần nguyên.`);
 v.P=Math.floor(v.tb/60);add(5,"Tính phút",`${v.tb} // 60 = ${v.P} phút.`);v.G=v.tb%60;add(6,"Tính giây dư",`${v.tb} % 60 = ${v.G} giây.`);
 const output=v.P+" "+v.G;v.output=output;add(7,"In kết quả",`In ${output}.`,true);return {output,frames};
 },
 quiz:[{prompt:"Ví dụ 1: tổng thời gian là bao nhiêu giây?",answer:"450",why:"120+150+180=450."},{prompt:"Trung bình nguyên là bao nhiêu giây?",answer:"150",why:"450//3=150."},{prompt:"150 giây đổi thành phút và giây thế nào?",answer:"2 30",why:"150=2×60+30."}],
 mistake:{wrong:"tb = round(tong / N)",why:"Đề chỉ lấy phần nguyên, không làm tròn gần nhất. 119/2=59,5 phải lấy 59 thay vì 60.",input:"2\n59 60",wrongOutput:"1 0"},
 challenge:{input:"5\n59 60 61 62 63",output:"1 1",why:"Tổng 305, trung bình 61 giây, 1 phút 1 giây."},
 tests:[test("3\n120 150 180","2 30","Ví dụ 1."),test("4\n90 100 115 125","1 47","Ví dụ 2."),test("1\n1","0 1","Thời gian nhỏ nhất."),test("1\n59","0 59","Sát 1 phút."),test("1\n60","1 0","Đúng 1 phút."),test("2\n59 60","0 59","Lấy phần nguyên của 59,5."),test("2\n1 2","0 1","Lấy phần nguyên."),test("3\n61 61 61","1 1","Các thời gian bằng nhau."),test("1\n100000","1666 40","Thời gian lớn nhất."),test("4\n119 120 120 120","1 59","Trung bình 119,75, không làm tròn.")]
};
const lessons={XK135,TG021};if(typeof module!=="undefined"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS||(root.GMDT_LESSONS={}),lessons);
})(typeof window!=="undefined"?window:globalThis);
