/* GIẢI MÃ ĐỀ THI Bảng A · Trang 6. Hai mô hình SVG gốc, trạng thái từ lời giải. */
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
function rows(raw,counts){
 if(typeof raw!=="string")throw Error("Cần đầu vào văn bản.");
 const rs=raw.replace(/\r\n/g,"\n").replace(/\r/g,"\n").replace(/\n$/,"").split("\n");if(rs.length!==counts.length)throw Error("Sai số dòng.");
 return rs.map((s,i)=>{const w=s.trim().split(/[ \t]+/);if((counts[i]!==null&&w.length!==counts[i])||w.some(t=>!/^\d+$/.test(t)))throw Error("Sai số lượng hoặc dạng số.");return w.map(Number)});
}
function valid(n,min,max){if(!Number.isSafeInteger(n)||n<min||n>max)throw Error("Số ngoài giới hạn.");return n}
function boatParse(raw){const [[N,W],a]=rows(raw,[2,null]);valid(N,1,100000);valid(W,1,1000000);if(a.length!==N)throw Error("Cần đúng N cân nặng.");a.forEach(x=>valid(x,1,W));return {N,W,a}}
function rectParse(raw){const [a,b]=rows(raw,[4,4]);for(const c of [a,b]){c.forEach(x=>valid(x,0,10000));if(c[0]>=c[2]||c[1]>=c[3])throw Error("Góc dưới trái phải nhỏ hơn góc trên phải.");}return {a,b}}
const pick=(n,total)=>total<=80||n<=7||n>total-7||n%Math.ceil(total/65)===0;
function boatScene(v,weights,info={}){
 let a=shell("SÔNG HÀN · XẾP THUYỀN","Mỗi thuyền tối đa 2 bạn · không vượt tải trọng",P.teal);
 const left=v.trai??0,right=v.phai??(weights.length-1),remain=weights.length?Math.max(0,right-left+1):0;
 a+=chip(24,66,190,"TẢI TRỌNG W",v.W,P.blue)+chip(225,66,190,"BẠN CHƯA XẾP",weights.length?remain:"—",P.violet)+chip(426,66,190,"THUYỀN ĐÃ XẾP",v.thuyen??"—",P.teal);
 a+=r(24,126,592,142,"#fff","#c4dce7",15);
 if(!weights.length)return a+bottom("Đọc N và W; chuẩn bị đọc danh sách cân nặng.");
 const visible=[];
 if(remain<=8){for(let j=left;j<=right;j++)visible.push(j)}else{for(let j=0;j<3;j++)visible.push(left+j);visible.push(-1);for(let j=2;j>=0;j--)visible.push(right-j)}
 const gap=70,x0=320-(visible.length-1)*gap/2;
 visible.forEach((i,j)=>{const x=x0+j*gap;if(i===-1){a+=t(x,152,"…",20,P.muted,"middle")+t(x,173,"ẩn "+(remain-6),10,P.muted,"middle");return}
 const isEnd=i===left||i===right,c=i===left?P.teal:i===right?P.violet:P.blue;
 a+=r(x-31,137,62,42,isEnd?"#e5f5f0":"#edf3f8",isEnd?c:"#d5e4eb",9)+t(x,154,weights[i],String(weights[i]).length>6?9:11,c,"middle",850)+t(x,171,"#"+(i+1),9,P.muted,"middle");
 });
 if(info.placed){const [heavy,light]=info.placed,load=heavy+(light??0);
 a+='<path d="M50 231 Q80 259 151 249 H230 Q251 246 270 231 Z" fill="#aed8e4" stroke="#126f63" stroke-width="2"/><path d="M36 258 Q70 253 104 258 T172 258 T240 258 T290 258" stroke="#83c4d8" stroke-width="3" fill="none"/>';
 a+=r(87,199,61,27,"#dcebf9",P.blue,8)+t(117,217,heavy,11,P.blue,"middle")+ (light!==undefined?r(166,199,61,27,"#d6f0e4",P.teal,8)+t(196,217,light,11,P.teal,"middle"):"");
 a+=t(302,206,"THUYỀN VỪA XẾP",11,P.muted)+t(302,228,"Tải: "+load+" / "+v.W,14,P.teal)+t(302,249,light===undefined?"1 bạn đi riêng":"2 bạn ghép cặp",12,P.ink);
 }else{
 a+=t(320,214,info.sorted?"Danh sách đã sắp xếp tăng dần":info.loaded?"Danh sách vừa đọc, chưa sắp xếp":"Hai đầu: nhẹ nhất và nặng nhất",13,P.ink,"middle");
 if(remain>8)a+=t(320,238,"Chỉ hiện 3 bạn mỗi đầu; vẫn tính đủ "+remain+" bạn.",12,P.muted,"middle");
 }
 return a+bottom(info.final?"Cần ít nhất "+v.thuyen+" thuyền.":info.placed?"Những bạn vừa xuống thuyền đã được bỏ khỏi phần cần xếp.":"Xét hai con trỏ ở hai đầu của phần danh sách chưa xếp.");
}
const TU002={
 metric:{key:"thuyen",label:"Số thuyền đã xếp"},hook:"Ghép bạn nhẹ nhất với bạn nặng nhất khi đủ tải; nếu không thì bạn nặng nhất buộc phải đi riêng.",
 concept:[{title:"Sắp xếp theo cân nặng",text:"Sắp tăng dần để tìm được bạn nhẹ nhất và nặng nhất còn chưa xếp. Mỗi thuyền tối đa 2 bạn."},{title:"Vì sao ghép hai đầu?",text:"Nếu bạn nặng nhất cộng bạn nhẹ nhất vượt W, mọi cặp có bạn nặng nhất đều vượt tải nên buộc đi riêng. Nếu ghép được hai bạn, luôn có một cách tối ưu ghép họ: nếu bạn nặng nhất và nhẹ nhất đang ghép với hai người khác, đổi thành một cặp nhẹ nhất–nặng nhất và cặp hai người còn lại. Người còn lại ghép với bạn nặng nhất trước đó vẫn ghép được với người không nặng hơn bạn nặng nhất. Nếu một trong hai đi riêng, đổi bạn ghép của người kia thành cặp này không tăng số thuyền."},{title:"Mỗi lượt giảm số bạn còn lại",text:"Luôn đưa bạn nặng nhất xuống thuyền. Nếu ghép thành công thì đưa thêm bạn nhẹ nhất, rồi tăng số thuyền đúng 1. Dừng khi hai con trỏ vượt nhau."}],
 strategy:[{title:"Chuẩn bị",text:"Đọc N, W, các cân nặng, sắp xếp a rồi đặt con trỏ trái bằng 0, phải bằng N−1.",formula:"a.sort(); trai = 0; phai = N - 1"},{title:"Xét hai đầu",text:"Nếu còn hai bạn khác nhau và tổng cân nặng không vượt tải, tăng trai để bỏ bạn nhẹ nhất khỏi hàng.",formula:"if trai < phai and a[trai] + a[phai] <= W: trai += 1"},{title:"Xếp thuyền",text:"Luôn giảm phai sau khi đưa bạn nặng nhất xuống thuyền, tăng thuyen, rồi in khi hết bạn.",formula:"phai -= 1; thuyen += 1; print(thuyen)"}],
 python:"N, W = map(int, input().split())\na = list(map(int, input().split()))\na.sort()\ntrai = 0\nphai = N - 1\nthuyen = 0\nwhile trai <= phai:\n    if trai < phai and a[trai] + a[phai] <= W:\n        trai += 1\n    phai -= 1\n    thuyen += 1\nprint(thuyen)",
 parse:boatParse,
 trace({N,W,a}){valid(N,1,100000);valid(W,1,1000000);if(!Array.isArray(a)||a.length!==N)throw Error("Sai danh sách.");a.forEach(w=>valid(w,1,W));let weights=[],v={N,W},frames=[],prev=0;const arrText=a=>a.length<=12?a.join(", "):a.slice(0,5).join(", ")+" … "+a.slice(-3).join(", ")+" ("+a.length+" bạn)";
 const add=(ln,title,detail,info={})=>frames.push(frame(ln,title,detail,v,boatScene(v,weights,info)));
 add(1,"Đọc số bạn và tải",`N = ${N}, W = ${W}.`);weights=a.slice();v.a=arrText(weights);add(2,"Đọc cân nặng",`Đã đọc đủ ${N} cân nặng.`,{loaded:true});
 weights.sort((a,b)=>a-b);v.a=arrText(weights);add(3,"Sắp xếp tăng dần","Đưa bạn nhẹ về đầu, nặng về cuối.",{sorted:true});
 v.trai=0;add(4,"Đặt con trỏ trái","trai = 0.");
 v.phai=N-1;add(5,"Đặt con trỏ phải",`phai = ${N-1}.`);
 v.thuyen=0;v.daXep=0;add(6,"Đặt số thuyền","Chưa xếp ai, số thuyền bằng 0.");
 while(v.trai<=v.phai){const oldLeft=v.trai,oldRight=v.phai,heavy=weights[oldRight],can=oldLeft<oldRight&&weights[oldLeft]+heavy<=W,light=can?weights[oldLeft]:undefined,shown=pick(v.thuyen+1,N)||N-v.daXep<=15;
 if(can){v.trai++;if(shown&&N<=80)add(9,"Chọn thêm bạn nhẹ",`Hai bạn ${light} + ${heavy} ≤ ${W}. Tăng trai thành ${v.trai}.`);}
 v.phai--;if(shown&&N<=80)add(10,"Đưa bạn nặng xuống thuyền",`Bạn nặng ${heavy} đã được chọn; giảm phai thành ${v.phai}.`);
 v.thuyen++;v.daXep+=can?2:1;v.tai=heavy+(light??0);v.soBan=can?2:1;
 if(shown){const gap=v.thuyen-prev-1;add(11,"Xếp xong thuyền "+v.thuyen,(gap?"Đã xếp đủ "+gap+" thuyền giữa các khung; ":"")+(can?`Ghép ${light} + ${heavy} = ${v.tai} ≤ ${W}.`:`Bạn ${heavy} đi riêng.`)+` Đã xếp ${v.daXep}/${N} bạn.`,{placed:can?[heavy,light]:[heavy]});prev=v.thuyen;}
 }
 const output=String(v.thuyen);v.output=output;add(12,"In số thuyền tối thiểu",`Hết ${N} bạn; cần ${output} thuyền.`,{final:true});return {output,frames};
 },
 quiz:[{prompt:"Ví dụ 1: bạn nhẹ nhất cân nặng bao nhiêu?",answer:"20",why:"Sau khi sắp tăng dần, đầu danh sách là 20."},{prompt:"Ghép 20 và 40 được không? Tổng là bao nhiêu?",answer:"60",why:"Vừa đúng tải trọng 60."},{prompt:"Ví dụ 1 cần ít nhất mấy thuyền?",answer:"3",why:"Hai cặp 20+40, 25+35 và bạn 30 đi riêng."}],
 mistake:{wrong:"if trai < phai and a[trai] + a[phai] < W:",why:"Dùng < bỏ mất cặp vừa đúng tải trọng. Hai bạn 5 và 5 vừa đúng W = 10, vẫn được phép ghép.",input:"2 10\n5 5",wrongOutput:"2"},
 challenge:{input:"7 10\n9 1 2 8 5 5 6",output:"4",why:"Ghép 1+9, 2+8, 5+5; bạn 6 đi riêng. Ít nhất 4 thuyền do mỗi thuyền tối đa 2 bạn."},
 tests:[test("5 60\n30 35 25 40 20","3","Ví dụ 1."),test("4 50\n30 35 40 25","4","Ví dụ 2."),test("1 1\n1","1","Một bạn."),test("2 10\n5 5","1","Vừa đúng tải."),test("2 10\n6 5","2","Vượt tải."),test("3 10\n9 8 7","3","Tất cả đi riêng."),test("4 10\n1 2 3 4","2","Tất cả ghép được."),test("5 10\n5 5 5 5 5","3","Số bạn lẻ."),test("4 1000000\n1000000 1 999999 1","3","Tải tối đa."),test("6 10\n1 9 2 8 3 7","3","Ba cặp vừa đúng tải.")]
};
function rectScene(v,a,b,stage){
 let out=shell("SÂN TRƯỜNG · HAI TẤM BẠT","Hai hình chung một tỷ lệ theo cả trục x và y",P.violet);
 out+=chip(24,66,190,"DIỆN TÍCH BẠT A",v.s1??"—",P.blue)+chip(225,66,190,"DIỆN TÍCH BẠT B",v.s2??"—",P.teal)+chip(426,66,190,"DIỆN TÍCH GIAO",v.giao??"—",P.violet);
 out+=r(24,126,592,142,"#fff","#c4dce7",15);
 if(!a)return out+bottom("Đọc tọa độ tấm bạt A và B.");
 const known=b?[a,b]:[a],minX=Math.min(...known.map(c=>c[0])),minY=Math.min(...known.map(c=>c[1])),maxX=Math.max(...known.map(c=>c[2])),maxY=Math.max(...known.map(c=>c[3]));
 const scale=Math.min(322/(maxX-minX),102/(maxY-minY)),ox=47+(322-(maxX-minX)*scale)/2,oy=243-(102-(maxY-minY)*scale)/2;
 const px=x=>ox+(x-minX)*scale,py=y=>oy-(y-minY)*scale;
 for(let i=0;i<=4;i++){let x=minX+(maxX-minX)*i/4,y=minY+(maxY-minY)*i/4;out+=line(px(x),py(minY),px(x),py(maxY),"#dce8f0",1)+line(px(minX),py(y),px(maxX),py(y),"#dce8f0",1)}
 const draw=(q,col)=>`<rect x="${px(q[0])}" y="${py(q[3])}" width="${(q[2]-q[0])*scale}" height="${(q[3]-q[1])*scale}" fill="${col}" fill-opacity=".35" stroke="${col}" stroke-width="1"/>`;
 out+=draw(a,P.blue);if(b){out+=draw(b,P.teal);const g=[Math.max(a[0],b[0]),Math.max(a[1],b[1]),Math.min(a[2],b[2]),Math.min(a[3],b[3])];
 if(g[0]<g[2]&&g[1]<g[3]&&stage>=5){out+=draw(g,P.violet);const x1=px(g[0]),x2=px(g[2]),y1=py(g[3]),y2=py(g[1]);out+=mark(`M ${x1} ${y1} H ${x2} V ${y2} H ${x1} Z`,P.violet,1.5)}}
 out+=t(208,260,"("+minX+", "+minY+") → ("+maxX+", "+maxY+")",11,P.muted,"middle");
 const coords=q=>"("+q[0]+", "+q[1]+") · ("+q[2]+", "+q[3]+")";
 out+=t(391,145,"BẠT A",11,P.blue)+t(391,161,coords(a),10,P.blue);
 if(b)out+=t(391,183,"BẠT B",11,P.teal)+t(391,199,coords(b),10,P.teal);
 out+=t(391,220,"RỘNG GIAO: "+(v.rong??"—"),10,P.violet)+t(391,237,"CAO GIAO: "+(v.cao??"—"),10,P.violet)+t(391,254,stage>=7?(v.giao?"Phần tím chỉ tính một lần":v.rong>0&&v.cao>0?"Đang kiểm điều kiện giao":"Không chồng diện tích"):"Cùng tỷ lệ x và y",11,P.ink);
 return out+bottom(v.output?"Phủ tổng cộng "+v.output+" đơn vị diện tích.":"Cộng diện tích hai tấm rồi trừ phần bị đếm hai lần.",P.violet)
}
const LH007={
 metric:{key:"giao",label:"Diện tích chồng lên nhau"},hook:"Cộng hai diện tích rồi trừ phần giao bị tính hai lần, kể cả trường hợp chạm cạnh.",
 concept:[{title:"Diện tích riêng",text:"Mỗi tấm bạt có chiều rộng = x phải trừ x trái, chiều cao = y trên trừ y dưới. Nhân hai chiều để tính diện tích."},{title:"Tìm phần giao",text:"Mé trái phần giao là x trái lớn hơn; mé phải là x phải nhỏ hơn. Tương tự với y. Hiệu mé phải trừ mé trái phải dương và chiều cao cũng phải dương thì mới có phần giao. Chạm cạnh hoặc góc có diện tích giao 0."},{title:"Chỉ đếm một lần",text:"Cộng diện tích A và B đếm phần giao hai lần. Trừ diện tích giao một lần. Nếu một tấm nằm hẳn trong tấm kia, phần giao là tấm nhỏ và hợp là tấm lớn."}],
 strategy:[{title:"Đọc và tính riêng",text:"Hai dòng nhập tọa độ; lấy chiều rộng nhân chiều cao mỗi tấm.",formula:"s1 = (x2 - x1) * (y2 - y1); s2 = (x4 - x3) * (y4 - y3)"},{title:"Rộng và cao giao",text:"Tìm phần trùng trên mỗi trục. Nếu hiệu âm hoặc bằng 0, giao không có diện tích.",formula:"rong = min(x2,x4) - max(x1,x3); cao = min(y2,y4) - max(y1,y3)"},{title:"Diện tích hợp",text:"Chỉ nhân rong và cao nếu cả hai dương; nếu không giao bằng 0. In s1 + s2 − giao.",formula:"print(s1 + s2 - giao)"}],
 python:"x1, y1, x2, y2 = map(int, input().split())\nx3, y3, x4, y4 = map(int, input().split())\ns1 = (x2 - x1) * (y2 - y1)\ns2 = (x4 - x3) * (y4 - y3)\nrong = min(x2, x4) - max(x1, x3)\ncao = min(y2, y4) - max(y1, y3)\ngiao = 0\nif rong > 0 and cao > 0:\n    giao = rong * cao\nprint(s1 + s2 - giao)",
 parse:rectParse,
 trace({a,b}){rectParse(a.join(" ")+"\n"+b.join(" "));const [x1,y1,x2,y2]=a,[x3,y3,x4,y4]=b,v={x1,y1,x2,y2},frames=[];
 const add=(ln,title,detail)=>frames.push(frame(ln,title,detail,v,rectScene(v,a,ln>=2?b:null,ln)));
 add(1,"Đọc tấm A",`A: (${x1}, ${y1}) đến (${x2}, ${y2}).`);Object.assign(v,{x3,y3,x4,y4});add(2,"Đọc tấm B",`B: (${x3}, ${y3}) đến (${x4}, ${y4}).`);
 v.s1=(x2-x1)*(y2-y1);add(3,"Diện tích tấm A",`(${x2} - ${x1}) × (${y2} - ${y1}) = ${v.s1}.`);
 v.s2=(x4-x3)*(y4-y3);add(4,"Diện tích tấm B",`(${x4} - ${x3}) × (${y4} - ${y3}) = ${v.s2}.`);
 v.rong=Math.min(x2,x4)-Math.max(x1,x3);add(5,"Tìm chiều rộng giao",`Mé phải nhỏ nhất trừ mé trái lớn nhất = ${v.rong}.`);
 v.cao=Math.min(y2,y4)-Math.max(y1,y3);add(6,"Tìm chiều cao giao",`Mé trên nhỏ nhất trừ mé dưới lớn nhất = ${v.cao}.`);
 v.giao=0;add(7,"Khởi tạo giao","Đặt diện tích giao = 0 trước khi kiểm tra.");
 if(v.rong>0&&v.cao>0){v.giao=v.rong*v.cao;add(9,"Tính phần giao",`Cả hai chiều đều dương; ${v.rong} × ${v.cao} = ${v.giao}.`);}
 const output=String(v.s1+v.s2-v.giao);v.output=output;add(10,"In diện tích hợp",`${v.s1} + ${v.s2} − ${v.giao} = ${output}.`);return {output,frames};
 },
 quiz:[{prompt:"Ví dụ 1: diện tích tấm A là bao nhiêu?",answer:"24",why:"6 × 4 = 24."},{prompt:"Diện tích phần giao của hai tấm?",answer:"6",why:"Rộng 3, cao 2, diện tích 6."},{prompt:"Diện tích phủ chung cần in?",answer:"38",why:"24 + 20 − 6 = 38."}],
 mistake:{wrong:"print(s1 + s2)",why:"Quên trừ phần giao khiến vùng chồng lên nhau bị tính hai lần.",input:"0 0 6 4\n3 2 8 6",wrongOutput:"44"},
 challenge:{input:"0 0 8 8\n2 2 6 6",output:"64",why:"B diện tích 16 nằm trọn trong A diện tích 64. Hợp 64+16−16=64."},
 tests:[test("0 0 6 4\n3 2 8 6","38","Ví dụ 1."),test("1 1 4 5\n5 2 9 6","28","Ví dụ 2."),test("0 0 1 1\n1 0 2 1","2","Chạm cạnh."),test("0 0 1 1\n1 1 2 2","2","Chạm góc."),test("0 0 3 3\n1 1 2 2","9","Bao hoàn toàn."),test("0 0 3 3\n0 0 3 3","9","Trùng hoàn toàn."),test("0 0 1 2\n2 3 3 4","3","Rời cả hai chiều."),test("0 1 5 3\n2 0 4 4","14","Giao chữ thập."),test("0 0 10000 10000\n9999 9999 10000 10000","100000000","Biên lớn nhất."),test("0 0 10000 5000\n0 5000 10000 10000","100000000","Chạm cạnh dài.")]
};
const lessons={TU002,LH007};if(typeof module!=="undefined"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS||(root.GMDT_LESSONS={}),lessons);
})(typeof window!=="undefined"?window:globalThis);
