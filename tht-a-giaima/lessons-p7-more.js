/* GIẢI MÃ ĐỀ THI Bảng A · Trang 7. Hai mô hình SVG gốc, trạng thái từ lời giải. */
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
function readRows(raw,counts){if(typeof raw!=="string")throw Error("Cần văn bản.");const rows=raw.replace(/\r\n/g,"\n").replace(/\r/g,"\n").replace(/\n$/,"").split("\n");if(rows.length!==counts.length)throw Error("Sai số dòng.");return rows.map((row,i)=>{const w=row.trim().split(/[ \t]+/);if(counts[i]!==null&&w.length!==counts[i]||w.some(s=>!/^\d+$/.test(s)))throw Error("Sai số nguyên trong dòng.");return w.map(Number)})}
function valid(n,l,h){if(!Number.isSafeInteger(n)||n<l||n>h)throw Error("Số ngoài giới hạn.");return n}
function elevatorParse(raw){const [[N],f]=readRows(raw,[1,null]);valid(N,1,10000);if(f.length!==N)throw Error("Phải có đúng N yêu cầu.");f.forEach(x=>valid(x,1,100));return {N,f}}
function printParse(raw){const [[N,P]]=readRows(raw,[2]);return {N:valid(N,1,10000),P:valid(P,1,1000)}}
const choose=(i,n)=>n<=80||i<=8||i>n-8||i%Math.ceil(n/65)===0;
function liftScene(v,info={}){
 let a=shell("THƯ VIỆN · HÀNH TRÌNH THANG MÁY","Mỗi yêu cầu dừng đều mở cửa đúng 5 giây",P.teal);
 a+=chip(24,66,190,"TẦNG ĐÃ DI CHUYỂN",v.tong??"—",P.blue)+chip(225,66,190,"THỜI GIAN (GIÂY)",v.giay??"—",P.violet)+chip(426,66,190,"YÊU CẦU ĐÃ XONG",(v.xong??0)+" / "+v.N,P.teal);
 a+=r(24,126,592,142,"#fff","#c2dbe4",15);
 if(v.hientai===undefined)return a+bottom("Đọc các yêu cầu, thang sẽ khởi hành ở tầng 1.");
 const cur=info.arrived?(info.target??v.hientai):v.hientai,target=info.target??cur,from=info.from??cur,lo=Math.max(1,Math.min(96,cur-2)),hi=lo+4;
 a+=r(70,134,175,126,"#e9eff5","#bcd4e1",12)+r(125,136,64,122,"#d5e3ed","#abc0d0",8);
 const yy=f=>246-(f-lo)*26;
 for(let f=lo;f<=hi;f++){let y=yy(f);a+=line(79,y+10,236,y+10,"#a7c4d5",1)+t(89,y+3,f,11,P.muted);if(f===target)a+=r(194,y-10,43,18,"#fff0cf",P.amber,5)+t(215,y+2,"Đích",9,P.amber,"middle");}
 let cy=yy(cur);a+=r(137,cy-11,40,21,info.door?"#d3f2e4":"#cce3f5",info.door?P.teal:P.blue,4);
 a+=line(157,cy-9,157,cy+8,info.door?"#9cd7ba":P.blue,1);
 if(info.moved&&from!==target&&from>=lo&&from<=hi&&target>=lo&&target<=hi){let q=yy(from),d=yy(target),sign=d<q?1:-1;a+=mark(`M 112 ${q} V ${d} l -4 ${sign*6} M 112 ${d} l 4 ${sign*6}`,P.teal,2)}
 a+=t(266,150,"VỊ TRÍ CABIN",11,P.muted)+t(266,170,cur,18,P.blue)+t(266,193,"YÊU CẦU HIỆN TẠI",11,P.muted)+t(266,212,info.target===undefined?"—":from+" → "+target,18,P.teal)+t(266,237,"Cửa sổ tầng "+lo+"–"+hi,11,P.muted)+t(266,252,info.target!==undefined&&(target<lo||target>hi)?"Đích ngoài cửa sổ":"Mỗi vạch đúng một tầng",10,P.muted);
 a+=t(452,151,"CHẶNG NÀY",11,P.muted)+t(452,171,info.delta===undefined?"—":info.delta+" tầng",16,P.blue)+t(452,193,info.moveTime===undefined?"—":"Đi: "+info.moveTime+" giây",12,P.violet)+t(452,215,info.door?"Mở cửa: 5 giây":"Cửa chưa cộng giờ",11,P.teal);
 return a+bottom(info.final?"Đã phục vụ đủ "+v.N+" yêu cầu.":info.door?"Yêu cầu này mở cửa đúng 5 giây, kể cả không đổi tầng.":"Cửa sổ tòa nhà chỉ hiện 5 tầng gần vị trí thật.");
}
const MP014={
 metric:{key:"giay",label:"Tổng số giây đã cộng"},hook:"Đếm quãng đường và thời gian theo chiều đi, nhưng không quên 5 giây mở cửa ở mọi yêu cầu.",
 concept:[{title:"Chênh lệch tầng",text:"Thang bắt đầu tầng 1. Chênh lệch giữa tầng đích và tầng đang đứng cho biết số tầng phải đi. Dùng abs để bỏ dấu."},{title:"Chiều đi quyết định thời gian",text:"Nếu tầng đích cao hơn, mỗi tầng mất 2 giây; nếu thấp hơn, mỗi tầng mất 1 giây. Đích giống tầng hiện tại thì không đi tầng nào."},{title:"Mọi yêu cầu có 5 giây mở cửa",text:"Dù thang không di chuyển, mỗi yêu cầu vẫn mở cửa 5 giây. Cộng thời gian này rồi cập nhật tầng hiện tại trước chặng tiếp theo."}],
 strategy:[{title:"Đọc và đặt biến",text:"N ở dòng 1; danh sách f ở dòng 2. Tầng hiện tại là 1, hai tổng đều bằng 0.",formula:"hientai = 1; tong = 0; giay = 0"},{title:"Duyệt các tầng đích",text:"Mỗi chặng cộng số tầng chênh lệch và thời gian theo chiều đi.",formula:"d = abs(f - hientai); tong += d"},{title:"Mở cửa rồi cập nhật",text:"Luôn cộng 5 giây, cập nhật hientai = f, kết thúc in hai tổng trên một dòng.",formula:"giay += 5; hientai = f; print(tong, giay)"}],
 python:"N = int(input())\na = list(map(int, input().split()))\nhientai = 1\ntong = 0\ngiay = 0\nfor f in a:\n    d = abs(f - hientai)\n    tong += d\n    if f > hientai:\n        giay += 2 * d\n    else:\n        giay += d\n    giay += 5\n    hientai = f\nprint(tong, giay)",
 parse:elevatorParse,
 trace({N,f}){valid(N,1,10000);if(!Array.isArray(f)||f.length!==N)throw Error("Sai N.");f.forEach(k=>valid(k,1,100));const frames=[],v={N};const add=(ln,title,detail,info={})=>frames.push(frame(ln,title,detail,v,liftScene(v,info)));
 add(1,"Đọc số yêu cầu",`N = ${N}.`);v.a=f.length<=12?f.join(", "):f.slice(0,7).join(", ")+" … "+f.slice(-3).join(", ")+" ("+N+" yêu cầu)";add(2,"Đọc tầng đích",`Đã đọc đủ ${N} yêu cầu.`);
 v.hientai=1;add(3,"Tầng xuất phát","Bắt đầu ở tầng 1.");v.tong=0;add(4,"Khởi tạo tổng tầng","Chưa di chuyển tầng nào.");v.giay=0;v.xong=0;add(5,"Khởi tạo tổng thời gian","Bắt đầu từ 0 giây.");let previous=0;
 for(let i=1;i<=N;i++){const target=f[i-1],from=v.hientai,delta=Math.abs(target-from),mt=target>from?2*delta:delta,show=choose(i,N);v.f=target;v.d=delta;const base={target,from,delta};
 if(show&&N<=80)add(7,"Tính chênh lệch",`|${target} − ${from}| = ${delta} tầng.`,base);
 v.tong+=delta;if(show&&N<=80)add(8,"Cộng quãng đường",`Tổng tầng đã tính: ${v.tong}.`,base);
 v.giay+=mt;if(show&&N<=80)add(target>from?10:12,"Cộng thời gian đi",`Chặng này mất ${mt} giây di chuyển.`,{...base,moveTime:mt,arrived:true,moved:true});
 v.giay+=5;if(show&&N<=80)add(13,"Cộng 5 giây mở cửa",`Tổng thời gian hiện tại = ${v.giay} giây.`,{...base,moveTime:mt,door:true,arrived:true,moved:true});
 v.hientai=target;v.xong=i;
 if(show){const gap=i-previous-1;add(14,"Xong yêu cầu "+i,(gap?"Đã thực hiện đủ "+gap+" yêu cầu giữa hai khung; ":"")+`Đi từ tầng ${from} đến ${target}: ${delta} tầng, ${mt} giây đi và 5 giây mở cửa. Tổng ${v.tong} tầng, ${v.giay} giây.`,{...base,moveTime:mt,door:true,moved:true});previous=i}
 }
 const output=v.tong+" "+v.giay;v.output=output;add(15,"In kết quả",`In ${output} trên một dòng.`,{final:true});return {output,frames};
 },
 quiz:[{prompt:"Ví dụ 1, chặng 1 di chuyển bao nhiêu tầng?",answer:"3",why:"Từ 1 lên 4, chênh 3."},{prompt:"Chặng đầu, kể cả mở cửa mất bao nhiêu giây?",answer:"11",why:"3 × 2 + 5 = 11."},{prompt:"Tổng tầng và thời gian ở ví dụ 1?",answer:"8 29",why:"3+2+3 tầng, 6+2+6 giây đi và 15 giây mở cửa."}],
 mistake:{wrong:"if f != hientai:\n    giay += 5",why:"Bỏ mất 5 giây ở yêu cầu trùng tầng; ví dụ 2 giảm sai 5 giây.",input:"4\n3 3 1 6",wrongOutput:"9 31"},
 challenge:{input:"5\n1 100 100 1 1",output:"198 322",why:"Lên 99, xuống 99, ba yêu cầu trùng. 198 + 99 + 25 = 322 giây."},
 tests:[test("3\n4 2 5","8 29","Ví dụ 1."),test("4\n3 3 1 6","9 36","Ví dụ 2."),test("1\n1","0 5","Không di chuyển vẫn mở cửa."),test("1\n100","99 203","Đi lên lớn nhất."),test("2\n100 1","198 307","Lên rồi xuống."),test("3\n1 1 1","0 15","Ba yêu cầu trùng."),test("3\n2 3 4","3 21","Liên tiếp lên."),test("3\n4 3 2","5 23","Lên rồi xuống."),test("4\n100 100 100 1","198 317","Hai yêu cầu trùng ở tầng 100."),test("2\n2 1","2 13","Hai chiều mỗi tầng.")]
};
function paperScene(v,active=0,final=false){
 let a=shell("TIỆM PHOTO · GIÁ THEO BẬC","Chia tổng số trang của cả đơn hàng, không chia theo từng học sinh",P.violet);
 a+=chip(24,66,190,"TỔNG TRANG",v.tong_trang??"—",P.blue)+chip(225,66,190,"TIỀN ĐÃ TÍNH (Đ)",v.tien??"—",P.teal)+chip(426,66,190,"SỐ HỌC SINH",v.N,P.violet);
 const names=["100 TRANG ĐẦU","TRANG 101–500","TỪ TRANG 501"],prices=[400,350,300],keys=["bac1","bac2","bac3"],colors=[P.blue,P.teal,P.violet];
 for(let j=0;j<3;j++){let x=24+j*201,n=v[keys[j]],col=colors[j];a+=r(x,129,190,136,"#fff",active===j+1?col:"#c4dce7",15)+t(x+95,147,names[j],11,col,"middle");
 for(let k=0;k<3;k++)a+=r(x+64+k*3,156+k*3,56,27,"#e8f0f7",col,3);a+=line(x+79,167,x+107,167,col,1)+line(x+79,174,x+105,174,col,1);
 a+=t(x+95,206,n??"—",String(n).length>6?17:22,col,"middle",850)+t(x+95,224,prices[j]+" đ/trang",11,P.muted,"middle");
 a+=t(x+95,247,n===undefined?"Chưa chia":n*prices[j]+" đồng",String(n*prices[j]).length>9?13:15,col,"middle");
 if(active===j+1)a+=mark(`M ${x+15} 254 H ${x+175}`,col,2);
 }
 return a+bottom(final?"Hai dòng kết quả: "+v.tong_trang+" trang; "+v.tien+" đồng.":"Ba chồng giấy là ký hiệu bậc giá; số trang thực ghi bằng số.",P.violet);
}
const TT009={
 metric:{key:"tien",label:"Tiền photo đã tính (đồng)"},hook:"Tính tổng số trang cả đơn hàng, rồi chia đúng ba bậc giá và cộng tiền mỗi bậc.",
 concept:[{title:"Tổng số trang",text:"Mỗi học sinh có P trang, N học sinh cần N × P trang. Giá áp dụng cho cả đơn hàng, không tính lại bậc đầu riêng từng người."},{title:"Giá lũy tiến",text:"Tối đa 100 trang đầu giá 400 đồng; tối đa 400 trang tiếp theo giá 350 đồng; số trang vượt 500 mới được giá 300 đồng."},{title:"Hai dòng kết quả",text:"Cộng tiền ba bậc. In tổng trang ở dòng đầu và tổng tiền ở dòng thứ hai, không in chữ hay dấu phân cách tiền."}],
 strategy:[{title:"Tính tổng trang",text:"Đọc N và P cùng một dòng, nhân để tính tổng trang.",formula:"tong_trang = N * P"},{title:"Chia ba bậc",text:"min giới hạn số trang mỗi bậc; max tránh âm nếu chưa tới bậc đó.",formula:"bac1 = min(tong_trang, 100); bac2 = min(max(tong_trang - 100, 0), 400); bac3 = max(tong_trang - 500, 0)"},{title:"Tính tiền và in",text:"Nhân số trang từng bậc với đơn giá rồi cộng. Dùng hai print riêng.",formula:"tien = bac1*400 + bac2*350 + bac3*300"}],
 python:"N, P = map(int, input().split())\ntong_trang = N * P\nbac1 = min(tong_trang, 100)\nbac2 = min(max(tong_trang - 100, 0), 400)\nbac3 = max(tong_trang - 500, 0)\ntien = bac1 * 400 + bac2 * 350 + bac3 * 300\nprint(tong_trang)\nprint(tien)",
 parse:printParse,
 trace({N,P}){valid(N,1,10000);valid(P,1,1000);const v={N,P},frames=[];const add=(ln,title,detail,active=0,final=false)=>frames.push(frame(ln,title,detail,v,paperScene(v,active,final)));
 add(1,"Đọc số học sinh và số trang",`N = ${N}, P = ${P}.`);
 v.tong_trang=N*P;add(2,"Tính tổng trang",`${N} × ${P} = ${v.tong_trang}.`);
 v.bac1=Math.min(v.tong_trang,100);add(3,"Chia bậc đầu",`Có ${v.bac1} trang giá 400 đồng/trang.`,1);
 v.bac2=Math.min(Math.max(v.tong_trang-100,0),400);add(4,"Chia bậc hai",`Có ${v.bac2} trang giá 350 đồng/trang.`,2);
 v.bac3=Math.max(v.tong_trang-500,0);add(5,"Chia bậc ba",`Có ${v.bac3} trang giá 300 đồng/trang.`,3);
 v.tien=v.bac1*400+v.bac2*350+v.bac3*300;add(6,"Cộng tiền từng bậc",`${v.bac1*400} + ${v.bac2*350} + ${v.bac3*300} = ${v.tien} đồng.`);
 v.dong1=String(v.tong_trang);add(7,"In dòng 1",`In tổng số trang: ${v.dong1}.`);
 const output=v.dong1+"\n"+v.tien;v.output=output;add(8,"In dòng 2",`In tổng số tiền: ${v.tien}.`,0,true);return {output,frames};
 },
 quiz:[{prompt:"Ví dụ 1 có bao nhiêu trang?",answer:"240",why:"30 × 8 = 240."},{prompt:"Bao nhiêu trang được tính 350 đồng?",answer:"140",why:"240 − 100 = 140."},{prompt:"Số tiền cần trả ở ví dụ 1?",answer:"89000",why:"100 × 400 + 140 × 350 = 89000."}],
 mistake:{wrong:"tien = tong_trang * 350",why:"Không áp cùng một giá cho toàn bộ đơn; 100 trang đầu vẫn giá 400.",input:"30 8",wrongOutput:"240\n84000"},
 challenge:{input:"70 10",output:"700\n240000",why:"100×400 + 400×350 + 200×300 = 240000."},
 tests:[test("30 8","240\n89000","Ví dụ 1."),test("40 15","600\n210000","Ví dụ 2."),test("1 1","1\n400","Biên nhỏ."),test("99 1","99\n39600","Sát bậc đầu."),test("100 1","100\n40000","Đúng 100."),test("101 1","101\n40350","Bắt đầu bậc hai."),test("499 1","499\n179650","Sát bậc hai."),test("500 1","500\n180000","Đúng 500."),test("501 1","501\n180300","Bắt đầu bậc ba."),test("10000 1000","10000000\n3000030000","10 triệu trang; tiền vượt 2^31.")]
};
const lessons={MP014,TT009};if(typeof module!=="undefined"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS||(root.GMDT_LESSONS={}),lessons);
})(typeof window!=="undefined"?window:globalThis);
