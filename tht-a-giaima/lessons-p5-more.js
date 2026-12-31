/* GIẢI MÃ ĐỀ THI Bảng A · Trang 5. Hai mô hình SVG gốc, trạng thái từ lời giải. */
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
const valid=(x)=>{if(!Number.isSafeInteger(x)||x<1||x>100000)throw Error("Cần số nguyên trong 1..100000.");return x};
const single=raw=>{if(typeof raw!=="string")throw Error("Cần văn bản.");const s=raw.replace(/\r\n/g,"\n").replace(/\r/g,"\n").replace(/\n$/,"");if(s.includes("\n"))throw Error("Cần đúng một dòng.");return s};
const robotParse=raw=>{const s=single(raw);if(!/^[UDLR]{1,100000}$/.test(s))throw Error("Chuỗi 1..100000 chữ U/D/L/R, không dấu cách.");return s};
const pigParse=raw=>{const x=single(raw).trim().split(/[ \t]+/);if(x.length!==4||x.some(v=>!/^\d+$/.test(v)))throw Error("Cần đúng bốn số nguyên K S D T.");const [K,S,D,T]=x.map(v=>valid(Number(v)));return {K,S,D,T}};
const choose=(i,n)=>n<=80||i<=8||i>n-8||i%Math.ceil(n/80)===0;
function botScene(n,v,history,fin=false){
 const x=v.x??0,y=v.y??0,steps=v.buoc??0,validxy=v.y!==undefined;
 let a=shell("PHÒNG STEM · ROBOT VỀ TRẠM","Mỗi lệnh dịch đúng một ô trên lưới",P.teal);
 a+=chip(24,66,190,"TỌA ĐỘ X",v.x??"—",P.blue)+chip(225,66,190,"TỌA ĐỘ Y",v.y??"—",P.violet)+chip(426,66,190,"LỆNH ĐÃ CHẠY",steps+" / "+n,P.teal);
 a+=r(24,128,592,138,"#fff","#c4dce7",15);
 if(!validxy)return a+bottom("Đọc chuỗi lệnh và đặt tọa độ ban đầu.");
 // Local grid contains only the last actual eight steps; the origin is shown if inside grid.
 const xs=history.map(p=>p[0]),ys=history.map(p=>p[1]),minX=Math.min(...xs,x),maxX=Math.max(...xs,x),minY=Math.min(...ys,y),maxY=Math.max(...ys,y);
 const centerX=Math.round((minX+maxX)/2),centerY=Math.round((minY+maxY)/2);
 const sx=30,sy=15,gx=212,gy=198;
 const px=z=>gx+(z-centerX)*sx,py=z=>gy-(z-centerY)*sy;
 const loX=centerX-5,hiX=centerX+5,loY=centerY-4,hiY=centerY+4;
 for(let i=loX;i<=hiX;i++)a+=line(px(i),py(hiY),px(i),py(loY),i===0?"#91aaca":"#e0eaf1",i===0?2:1);
 for(let j=loY;j<=hiY;j++)a+=line(px(loX),py(j),px(hiX),py(j),j===0?"#91aaca":"#e0eaf1",j===0?2:1);
 if(loX<=0&&hiX>=0&&loY<=0&&hiY>=0)a+=r(px(0)-7,py(0)-7,14,14,"#ffe8ad",P.amber,4);
 if(history.length>1){const d=history.map((p,i)=>(i?"L ":"M ")+px(p[0])+" "+py(p[1])).join(" ");a+=mark(d,P.teal,3)}
 const cx=px(x),cy=py(y);
 a+=r(cx-7,cy-8,14,14,"#a9d9f2",P.blue,3)+r(cx-4,cy-4,8,4,"#173b54","none",2);
 a+=t(398,151,"TRẠM SẠC",12,P.muted)+t(398,168,"(0, 0)",16,P.amber)+t(398,189,"ROBOT HIỆN TẠI",12,P.muted)+t(398,209,"("+x+", "+y+")",16,P.blue)+t(398,230,history.length>1?"Vệt "+(history.length-1)+" bước gần nhất":"Robot đứng yên",11,P.teal)+t(398,247,loX<=0&&hiX>=0&&loY<=0&&hiY>=0?"Trạm vàng trong lưới":"Trạm nằm ngoài cửa sổ",11,P.muted);
 return a+bottom(fin?(x===0&&y===0?"Robot đã về đúng trạm: QUAY VE.":"Robot chưa về đúng trạm: KHONG VE."):"Mũi lệnh: "+(v.lenh??"—")+" · cửa sổ lưới theo vị trí thật, không nối bước bị bỏ khung.",P.teal)
}
const MP008={
 metric:{key:"buoc",label:"Số lệnh đã thực hiện"},hook:"Mỗi chữ thay đổi một tọa độ; sau cùng chỉ cần kiểm tra cả x và y bằng 0.",
 concept:[{title:"Hai hướng tọa độ",text:"Robot bắt đầu (0, 0). L/R làm x giảm/tăng. D/U làm y giảm/tăng. Mỗi lệnh chỉ đổi một tọa độ đúng 1."},{title:"Thực hiện theo thứ tự",text:"Duyệt từng chữ trong S, cập nhật vị trí và tiếp tục từ vị trí mới, không trở lại gốc giữa các lệnh."},{title:"Cả hai tọa độ bằng 0",text:"Chỉ khi x và y cùng bằng 0 robot mới về trạm. Một tọa độ bằng 0 chưa đủ."}],
 strategy:[{title:"Đọc lệnh",text:"Đọc chuỗi S đúng một dòng, đặt x và y bằng 0.",formula:"S = input(); x = 0; y = 0"},{title:"Đi từng bước",text:"Dùng if/elif/else để nhận biết chữ và đổi đúng một tọa độ.",formula:"U: y += 1; D: y -= 1; L: x -= 1; R: x += 1"},{title:"Kiểm tra sau cùng",text:"Dùng and để yêu cầu đồng thời hai tọa độ đều bằng 0, in đúng chữ theo đề.",formula:'if x == 0 and y == 0: print("QUAY VE")'}],
 python:'S = input()\nx = 0\ny = 0\nfor lenh in S:\n    if lenh == "U":\n        y += 1\n    elif lenh == "D":\n        y -= 1\n    elif lenh == "L":\n        x -= 1\n    else:\n        x += 1\nif x == 0 and y == 0:\n    print("QUAY VE")\nelse:\n    print("KHONG VE")',
 parse:robotParse,
 trace(S){robotParse(S);const frames=[],n=S.length,v={S:n<=30?S:S.slice(0,14)+" … "+S.slice(-8)+" ("+n+" lệnh)"},hist=[[0,0]];
 const add=(ln,title,detail,fin=false)=>frames.push(frame(ln,title,detail,v,botScene(n,v,hist,fin)));
 add(1,"Đọc chuỗi lệnh",`Có ${n} lệnh.`);v.x=0;add(2,"Đặt x bằng 0","Khởi tạo hoành độ.");v.y=0;v.buoc=0;add(3,"Đặt y bằng 0","Robot ở trạm (0, 0).");
 let previous=0;
 for(let i=1;i<=n;i++){const c=S[i-1],ox=v.x,oy=v.y;let ln;
 if(c==="U"){v.y++;ln=6}else if(c==="D"){v.y--;ln=8}else if(c==="L"){v.x--;ln=10}else{v.x++;ln=12}
 v.lenh=c;v.buoc=i;hist.push([v.x,v.y]);if(hist.length>9)hist.shift();
 if(choose(i,n)){const skipped=i-previous-1;add(ln,"Lệnh "+i+": "+c,(skipped?"Đã chạy đủ "+skipped+" lệnh giữa hai khung; ":"")+`Lệnh ${c} đổi (${ox}, ${oy}) thành (${v.x}, ${v.y}). Đã chạy ${i}/${n}.`);previous=i}
 }
 const home=v.x===0&&v.y===0,output=home?"QUAY VE":"KHONG VE";v.output=output;add(home?14:16,"In kết quả",`Tọa độ cuối (${v.x}, ${v.y}); in ${output}.`,true);return {output,frames};
 },
 quiz:[{prompt:"Ví dụ 1: sau hai lệnh U, y bằng bao nhiêu?",answer:"2",why:"Tăng y hai lần từ 0."},{prompt:"Sau lệnh R thứ ba, x bằng bao nhiêu?",answer:"1",why:"Đi phải một ô."},{prompt:"Ví dụ 1: kết quả cần in?",answer:"QUAY VE",why:"Tọa độ cuối là (0, 0)."}],
 mistake:{wrong:'if x == 0 or y == 0:\n    print("QUAY VE")',why:"Dùng or chỉ cần một tọa độ bằng 0. Ví dụ 2 còn x=1 nhưng y=0, sai.",input:"URRDL",wrongOutput:"QUAY VE"},
 challenge:{input:"ULLDRR",output:"QUAY VE",why:"1 lên và 1 xuống triệt tiêu, 2 trái và 2 phải triệt tiêu."},
 tests:[test("UURDDL","QUAY VE","Ví dụ 1."),test("URRDL","KHONG VE","Ví dụ 2."),test("U","KHONG VE","Một bước."),test("L","KHONG VE","Tọa độ âm."),test("UD","QUAY VE","Hai bước dọc."),test("LR","QUAY VE","Hai bước ngang."),test("RRLL","QUAY VE","Không về giữa chừng nhưng về cuối."),test("UDR","KHONG VE","Về giữa chừng nhưng rời trạm cuối."),test("UUUDDD","QUAY VE","Nhiều bước dọc."),test("UDLL","KHONG VE","x âm, y = 0.")]
};
function pigScene(v,info={},fin=false){
 const {K,S,D,T}=v,week=v.tuan??0,total=v.tong,amount=info.amount,bonus=info.bonus;
 let a=shell("GÓC TIẾT KIỆM · NUÔI HEO ĐẤT","Tăng đều tiền tự bỏ · thêm thưởng mỗi tuần thứ tư",P.violet);
 a+=chip(24,66,190,"TUẦN ĐÃ XONG",info.done??0,P.blue)+chip(225,66,190,"TỔNG TRONG HEO",total??"—",P.teal)+chip(426,66,190,"TIỀN TUẦN HIỆN TẠI",v.tien??"—",P.violet);
 a+=r(24,128,592,138,"#fff","#c4dce7",15);
 // Stylized ceramic pig and coin slot. Calendar uses true consecutive weeks near current.
 a+='<ellipse cx="106" cy="202" rx="54" ry="34" fill="#f8c6ce" stroke="#ac3f4c" stroke-width="2"/><circle cx="147" cy="192" r="24" fill="#f8c6ce" stroke="#ac3f4c" stroke-width="2"/><path d="M127 173 132 153 146 172" fill="#f8c6ce" stroke="#ac3f4c" stroke-width="2"/><rect x="157" y="192" width="21" height="13" rx="6" fill="#f3aabb" stroke="#ac3f4c"/><circle cx="148" cy="185" r="2.5" fill="#173b54"/><path d="M55 194 Q37 180 40 199 Q45 205 49 197" fill="none" stroke="#ac3f4c" stroke-width="2"/><rect x="78" y="228" width="13" height="15" rx="4" fill="#ac3f4c"/><rect x="126" y="228" width="13" height="15" rx="4" fill="#ac3f4c"/><line x1="91" x2="121" y1="172" y2="172" stroke="#ac3f4c" stroke-width="3"/>';
 if(amount!==undefined)a+='<circle cx="106" cy="152" r="11" fill="#ffde89" stroke="#9e6315" stroke-width="2"/>'+t(106,156,"+",13,P.amber,"middle");
 a+=t(106,257,"Heo đất",11,P.muted,"middle");
 const count=Math.min(K,5),first=Math.max(1,Math.min(Math.max(1,week)-2,K-count+1));
 for(let j=0;j<count;j++){const w=first+j,x=210+j*76,active=w===week,awarded=w%4===0;
 a+=r(x,145,70,49,active?"#eee3fc":awarded?"#fff0cf":"#e9f3f8",active?P.violet:awarded?P.amber:"#c4dce7",7)+t(x+35,162,w,13,P.ink,"middle")+t(x+35,181,awarded?"Có thưởng":"Tự bỏ",9,awarded?P.amber:P.muted,"middle");
 if(active)a+=mark("M "+(x+7)+" 189 H "+(x+63),P.violet,2);
 }
 a+=t(210,214,amount===undefined?"Chưa cộng tuần mới":"Tiền tự bỏ: "+amount+" đồng",12,P.ink);
 a+=t(210,234,bonus===undefined?"Thưởng: chưa xét":"Thưởng tuần này: "+bonus+" đồng",12,P.amber);
 a+=t(210,252,"Cửa sổ "+count+"/"+K+" tuần · thưởng mỗi 4 tuần",11,P.muted);
 return a+bottom(fin?"Kết quả: "+total+" đồng sau "+K+" tuần.":info.bonusAdded?"Đã cộng tiền thưởng vào tổng.":info.done===week&&week>0?"Hoàn thành tuần "+week+"; tăng tiền cho tuần sau.":"Tiền thưởng không làm tăng khoản tự bỏ của tuần sau.",P.violet)
}
const TT008={
 metric:{key:"tong",label:"Tổng tiền đã tích lũy"},hook:"Mỗi tuần bỏ thêm một khoản tăng đều, riêng tuần 4, 8, 12… nhận thêm thưởng.",
 concept:[{title:"Tiền tự bỏ tăng D",text:"Tuần đầu bỏ S. Mỗi tuần sau tiền tự bỏ tăng D đồng so với tuần ngay trước, không tính thưởng vào khoản tự bỏ."},{title:"Nhận thưởng đúng tuần",text:"Tuần có số thứ tự chia hết cho 4 được thưởng T. Dùng phép % để biết khi nào phần dư là 0."},{title:"Tổng lũy kế",text:"Cộng tiền tự bỏ mỗi tuần rồi cộng thưởng nếu có. Sau đó mới tăng khoản tiền tự bỏ cho tuần tiếp theo."}],
 strategy:[{title:"Khởi tạo",text:"Đọc K S D T, tổng ban đầu 0; tiền tuần đầu bằng S.",formula:"tong = 0; tien = S"},{title:"Mỗi tuần",text:"Duyệt từ 1 đến K, cộng tiền tuần hiện tại và cộng thêm T nếu tuần chia hết cho 4.",formula:"tong += tien; if tuan % 4 == 0: tong += T"},{title:"Tăng khoản tuần sau",text:"Tăng tien thêm D sau khi xử lý xong tuần hiện tại. Khi hết K tuần, in tong.",formula:"tien += D; print(tong)"}],
 python:"K, S, D, T = map(int, input().split())\ntong = 0\ntien = S\nfor tuan in range(1, K + 1):\n    tong += tien\n    if tuan % 4 == 0:\n        tong += T\n    tien += D\nprint(tong)",
 parse:pigParse,
 trace({K,S,D,T}){[K,S,D,T].forEach(valid);const v={K,S,D,T},frames=[];const add=(ln,title,detail,info={},fin=false)=>frames.push(frame(ln,title,detail,v,pigScene(v,info,fin)));
 add(1,"Đọc kế hoạch",`K = ${K}, S = ${S}, D = ${D}, T = ${T}.`);v.tong=0;add(2,"Heo đất ban đầu","Tổng = 0 đồng.");v.tien=S;add(3,"Tiền tuần đầu",`Tuần 1 tự bỏ ${S} đồng.`);let previous=0;
 for(let w=1;w<=K;w++){const amount=v.tien,show=choose(w,K),reward=w%4===0?T:0,skipped=w-previous-1;v.tuan=w;v.tong+=amount;
 if(show)add(5,"Cộng tiền tuần "+w,(skipped?"Đã xử lý đủ "+skipped+" tuần giữa các khung; ":"")+`Cộng ${amount} đồng; tổng hiện tại ${v.tong}.`,{amount,done:w-1});
 if(reward){v.tong+=reward;if(show)add(7,"Thưởng tuần "+w,`Tuần ${w} chia hết cho 4: thêm ${T} đồng, tổng ${v.tong}.`,{amount,bonus:reward,bonusAdded:true,done:w-1});}
 v.tien+=D;if(show){add(8,"Chuẩn bị tuần sau",`Tuần ${w} xong, thưởng ${reward} đồng. Khoản tự bỏ kế tiếp = ${amount} + ${D} = ${v.tien}.`,{amount,bonus:reward,done:w});previous=w;}
 }
 const output=String(v.tong);v.output=output;add(9,"In tổng tiền",`Sau ${K} tuần, heo đất có ${output} đồng.`,{done:K},true);return {output,frames};
 },
 quiz:[{prompt:"Ví dụ 1: tuần 3 Thảo tự bỏ bao nhiêu?",answer:"14000",why:"10000 + 2 × 2000."},{prompt:"Trong 5 tuần, được thưởng bao nhiêu lần?",answer:"1",why:"Chỉ tuần 4 chia hết cho 4."},{prompt:"Ví dụ 1: tổng tiền sau 5 tuần?",answer:"85000",why:"70000 tiền tự bỏ + 15000 tiền thưởng."}],
 mistake:{wrong:"if tuan % 4 == 0:\n    tien += T",why:"Thưởng cộng vào khoản tự bỏ khiến tiền tuần sau tăng sai; phải cộng T vào tong của tuần này.",input:"4 10000 2000 15000",wrongOutput:"52000"},
 challenge:{input:"10 1000 500 2000",output:"36500",why:"Tổng tự bỏ 32500, thưởng 2 × 2000."},
 tests:[test("5 10000 2000 15000","85000","Ví dụ 1."),test("8 5000 1000 10000","88000","Ví dụ 2."),test("1 1 1 1","1","Chỉ tuần đầu."),test("3 1 1 1","6","Chưa thưởng."),test("4 1 1 1","11","Thưởng lần đầu."),test("5 1 1 1","16","Sau thưởng tiền tự bỏ tăng đúng 1."),test("8 1 1 1","38","Hai lần thưởng."),test("9 1 1 1","47","Sau hai lần thưởng."),test("100000 100000 100000 100000","500007500000000","Tất cả giới hạn lớn nhất."),test("100000 1 1 1","5000075000","K lớn, khoản nhỏ.")]
};
const lessons={MP008,TT008};if(typeof module!=="undefined"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS||(root.GMDT_LESSONS={}),lessons);
})(typeof window!=="undefined"?window:globalThis);
