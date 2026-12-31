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
function clockSvg(H,A,B,M,d,fin,loops,caption){let s=bg("Mặt đồng hồ · tiến và lùi ròng",caption)+r(20,79,275,223,"#fff","#a9ceda",15);let cx=157,cy=184,R=97;s+=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="#dcebf4" stroke="#a5c6d5" stroke-width="2"/>`;for(let j=1;j<=12;j++){let a=j*Math.PI/6;let x=cx+79*Math.sin(a),y=cy-79*Math.cos(a);s+=t(x,y+5,j,15,j===H?"#33728c":"#4a7182");}function hand(v,col,w){let a=v*Math.PI/6;return path("M"+cx+" "+cy+" L"+(cx+57*Math.sin(a)).toFixed(2)+" "+(cy-57*Math.cos(a)).toFixed(2),col,w)}s+=hand(H,"#7698b0",5);if(fin!==null)s+=hand(fin,"#188b76",7);s+=`<circle cx="${cx}" cy="${cy}" r="6" fill="#457b89"/>`;s+=t(cx,292,"Xám: đầu "+H+" · xanh: "+(fin??"chưa tính"),12);
 s+=r(309,79,311,223,"#e0f2e7","#add4bf",15)+t(464,103,"MỖI NHỊP",13)+t(464,134,"+"+A+" rồi −"+B,23,"#297c70")+t(325,160,"Số nhịp",13,"#47776c","start")+t(602,160,M,18,"#26796f","end")+t(325,191,"Dịch chuyển ròng",13,"#47776c","start")+t(602,191,d===null?"—":(d>0?"+":"")+d,20,"#1e7c6e","end")+t(325,223,"Vòng trọn vẹn ròng",13,"#47776c","start")+t(602,223,loops??"—",20,"#1e7c6e","end")+t(464,254,"Không phải tổng đường đi tiến/lùi",12)+t(464,277,"Kim dừng: "+(fin??"—"),21,"#157e6d");return s}
const CK113={
 metric:{key:"delta",label:"Dịch chuyển ròng (giờ)"},hook:"Mỗi nhịp tiến A rồi lùi B, nên gộp thành A−B; tính vị trí cuối và số vòng ròng.",
 concept:[{title:"Dịch chuyển có dấu",text:"Tiến là dương, lùi là âm. Sau M nhịp, delta=M×(A−B). Có thể âm, dương hoặc 0."},{title:"Mặt 12 giờ",text:"Đổi H về chỉ số H−1 từ 0 tới 11, cộng delta rồi lấy dư 12 và cộng lại 1."},{title:"Vòng ròng",text:"Số vòng trọn vẹn ròng là |delta|//12, không phải số vòng trên toàn đường đi A+B; qua mốc 12 không nhất thiết đủ một vòng."}],
 strategy:[{title:"Gộp nhịp",formula:"delta=(A-B)*M",text:"Không cần lặp M lần."},{title:"Quy đổi chỉ số",formula:"final_h=(H-1+delta)%12+1",text:"Python modulo số âm cho phần dư không âm."},{title:"Vòng trọn vẹn",formula:"vong=abs(delta)//12",text:"In giờ cuối và số vòng ròng."}],
 python:`H, A, B, M = map(int,input().split())
delta = (A - B) * M
h0 = H - 1
final_h = (h0 + delta) % 12 + 1
vong = abs(delta) // 12
print(final_h, vong)`,
 parse(raw){let a=exact(raw,1)[0];if(a.length!==4||a[0]<1||a[0]>12||a[1]>1000||a[2]>1000||a[3]<1||a[3]>100000)throw Error("H 1–12, A,B 0–1000, M 1–100000.");return a},
 trace([H,A,B,M]){let d=null,h0=null,fin=null,loops=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{H,A,B,M,...(d===null?{}:{delta:d}),...(h0===null?{}:{h0}),...(fin===null?{}:{final_h:fin}),...(loops===null?{}:{vong:loops})},clockSvg(H,A,B,M,d,fin,loops,title)));add(1,"Đọc dữ liệu","Kim ban đầu ở "+H+".");d=(A-B)*M;add(2,"Gộp mọi nhịp","Dịch chuyển ròng "+d+" giờ.");h0=H-1;add(3,"Đổi chỉ số","Chỉ số ban đầu "+h0+".");fin=((h0+d)%12+12)%12+1;add(4,"Tìm vị trí cuối","Kim dừng ở "+fin+".");loops=Math.floor(Math.abs(d)/12);add(5,"Đếm vòng ròng","Có "+loops+" vòng trọn vẹn ròng.");add(6,"In kết quả","In "+fin+" "+loops+".");return{output:fin+" "+loops,frames}},
 quiz:[quiz("Mỗi nhịp tiến 5, lùi 2, dịch ròng?",3,"5−2=3."),quiz("Sau 3 nhịp, dịch ròng bao nhiêu giờ?",9,"3×3=9."),quiz("Vòng trọn vẹn ròng?",0,"9//12=0 dù đi qua mốc 12.")],
 mistake:{wrong:"Dùng (A+B)×M để đếm vòng.",why:"Đó là tổng đường đi, không phải độ dịch chuyển ròng.",input:"10 5 2 3",wrongOutput:"7 1"},
 challenge:test("12 0 1000 100000","8 8333333","Lùi 100.000.000 giờ; vị trí 8, vòng ròng 8.333.333."),
 tests:[test("10 5 2 3","7 0","Ví dụ 1."),test("4 2 7 5","3 2","Ví dụ 2."),test("1 0 0 1","1 0","Không dịch."),test("12 1 0 1","1 0","Qua mốc 12."),test("1 0 1 1","12 0","Lùi qua mốc 1."),test("6 3 3 100000","6 0","Tiến lùi cân bằng."),test("5 12 0 1","5 1","Trọn một vòng."),test("5 0 12 1","5 1","Lùi một vòng."),test("12 0 1000 100000","8 8333333","Cận âm."),test("1 1000 0 100000","5 8333333","Cận dương.")]
};
function atbashSvg(S,i,out,caption){let s=bg("Mật mã gương · đọc từ cuối",caption)+r(20,78,600,152,"#fff","#a9ceda",15);let n=S.length,start=i===null?Math.max(0,n-8):Math.max(0,Math.min(i-3,n-8)),end=Math.min(n,start+8);for(let j=start;j<end;j++){let x=35+(j-start)*71,done=i!==null&&j>=i;s+=`<g data-pos="${j}" data-char="${S[j]}" data-done="${done?1:0}">`+t(x+32,102,j+1,12)+r(x,113,64,54,done?"#bee8d8":"#dcebf3",j===i?"#228779":"#aecbd5",8)+t(x+32,146,S[j],26)+"</g>"}s+=path("M590 180 H50 m9 -8 -9 8 9 8","#429a90",3)+t(320,207,"Cửa sổ vị trí "+(start+1)+"–"+end+" / "+n+" · đọc từ phải sang trái",12);let shown=out.length>30?out.slice(0,14).join("")+"…"+out.slice(-14).join(""):out.join("");let mapped=i===null?"—":S[i]+" ↔ "+String.fromCharCode(219-S.charCodeAt(i));return s+r(20,240,600,60,"#dff2e7","#aad4bf",11)+t(35,260,"ĐÃ TẠO "+out.length+" KÝ TỰ · "+mapped,13,"#48776d","start")+t(35,286,shown||"—",shown.length>20?17:23,"#187c6c","start")}
const XK020={
 metric:{key:"da_ma",label:"Số ký tự đã giải mã"},hook:"Đọc xâu từ phải sang trái; mỗi chữ đổi thành chữ đối xứng trong bảng a…z.",
 concept:[{title:"Gương Atbash",text:"a↔z, b↔y, c↔x,… Từng chữ được đổi gương, không thay chữ theo vị trí trong xâu."},{title:"Đảo thứ tự",text:"Ký tự cuối của xâu nguồn là ký tự đầu của xâu kết quả. Đọc ngược trực tiếp làm đủ hai phép."},{title:"Mã ký tự",text:"ord(c) là mã chữ, chr(số) là chữ ứng với mã số. ord(a)+ord(z)=219 cố định."}],
 strategy:[{title:"Đọc xâu",formula:"tong_ma=ord('a')+ord('z')",text:"Chỉ a đến z."},{title:"Duyệt ngược",formula:"for i in range(len(S)-1,-1,-1)",text:"Bắt đầu chữ cuối, giảm tới chỉ số 0."},{title:"Đổi gương và ghép",formula:"kq.append(chr(tong_ma-ord(S[i])))",text:"Danh sách tránh nối xâu dài nhiều lần. In ''.join(kq)."}],
 python:`S = input()
tong_ma = ord("a") + ord("z")
kq = []
for i in range(len(S)-1,-1,-1):
    kq.append(chr(tong_ma - ord(S[i])))
print("".join(kq))`,
 parse(raw){let S=String(raw).replace(/\r?\n$/,"");if(S.length<1||S.length>100000||/[^a-z]/.test(S))throw Error("S gồm 1–100000 chữ thường từ a đến z.");return S},
 trace(S){let i=null,out=[],frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N:S.length,i:i??"—",da_ma:out.length},atbashSvg(S,i,out,title)));add(1,"Đọc mật thư","Có "+S.length+" chữ.");add(3,"Khởi tạo","Đọc từ cuối xâu.");let prev=S.length;for(i=S.length-1;i>=0;i--){let c=String.fromCharCode(219-S.charCodeAt(i));out.push(c);if(i>=S.length-5||i<3){let skip=prev-i-1;add(5,skip?"Gộp "+(skip+1)+" chữ":"Đọc vị trí "+(i+1),(skip?"Đã đọc đầy đủ từ vị trí "+prev+" xuống "+(i+1)+". ":"")+"Chữ cuối "+S[i]+" đổi thành "+c+"; đã tạo "+out.length+" chữ.");prev=i;}}i=0;add(6,"In mật mã","Đã đổi gương và đảo thứ tự cả xâu.");return{output:out.join(""),frames}},
 quiz:[quiz("Mẫu abc có bao nhiêu chữ?",3,"Ba chữ a,b,c."),quiz("Đọc ngược bắt đầu vị trí thứ mấy?",3,"Chữ cuối là c."),quiz("Đã đổi hết bao nhiêu chữ?",3,"Mỗi chữ chỉ đổi một lần.")],
 mistake:{wrong:"Chỉ đổi Atbash, không đảo thứ tự.",why:"Đề yêu cầu cả hai bước.",input:"abc",wrongOutput:"zyx"},
 challenge:test("abcdefghijklmnopqrstuvwxyz","abcdefghijklmnopqrstuvwxyz","Đổi gương rồi đảo, bảng chữ cái trở lại thứ tự cũ."),
 tests:[test("abc","xyz","Ví dụ 1."),test("han","mzs","Ví dụ 2."),test("a","z","Một chữ."),test("z","a","Đầu cuối."),test("aaa","zzz","Ba chữ giống."),test("ab","yz","Hai phép."),test("az","az","Tự đối xứng."),test("abcba","zyxyz","Chuỗi đối xứng."),test("abcdefghijklmnopqrstuvwxyz","abcdefghijklmnopqrstuvwxyz","Toàn bảng."),test("zzab","yzaa","Đổi và đảo.")]
};
const pad=n=>String(n).padStart(2,"0");
function digitalSvg(H,M,cho,hh,mm,ok,caption){let s=bg("Đồng hồ · tìm thời điểm đối xứng kế",caption)+r(20,79,600,149,"#fff","#a9ced9",15)+t(320,103,"Hiện tại "+pad(H)+":"+pad(M)+" · thử sau "+(cho??"—")+" phút",14);if(hh!==null){let digits=pad(hh)+pad(mm),pair=[digits[0]===digits[3],digits[1]===digits[2]];[...digits].forEach((c,j)=>{let x=106+j*111,matched=pair[Math.min(j,3-j)];s+=`<g data-digit="${c}" data-match="${matched?1:0}">`+r(x,120,91,69,matched?"#bde8d9":"#f5d9bb","#aacbd5",10)+t(x+45,161,c,36)+"</g>"});s+=path("M151 193 Q320 222 484 193",pair[0]?"#248e7c":"#d18b62",2)+path("M262 190 Q320 203 373 190",pair[1]?"#248e7c":"#d18b62",2);}else s+=t(320,160,"Chờ thử phút tiếp theo",19);return s+r(20,242,600,58,"#e0f2e7","#acd3bf",11)+t(35,263,"THỜI ĐIỂM THỬ",13,"#46796c","start")+t(35,286,hh===null?"—":pad(hh)+":"+pad(mm),26,"#197d6d","start")+t(604,286,ok?"ĐỐI XỨNG":"",20,"#167d6b","end")}
const TG100={
 metric:{key:"cho",label:"Số phút chờ"},hook:"Thử từng phút bắt đầu từ phút kế tiếp; dừng ngay khi bốn chữ số HHMM đọc xuôi ngược giống nhau.",
 concept:[{title:"Đủ bốn chữ số",text:"02:20 được kiểm tra như 0220; chữ số 0 đầu là một phần của đồng hồ."},{title:"Sau ít nhất một phút",text:"Ngay cả khi hiện tại đối xứng, phải bắt đầu thử sau 1 phút."},{title:"Qua nửa đêm",text:"Một ngày 1440 phút; (t+cho)%1440 đưa đồng hồ về 00:00 sau 23:59."}],
 strategy:[{title:"Đổi ra phút",formula:"t=H*60+M; cho=1",text:"Không tính mốc hiện tại."},{title:"Tìm thời điểm thử",formula:"cur=(t+cho)%1440; hh=cur//60; mm=cur%60",text:"So chữ số hàng chục giờ với hàng đơn vị phút, và ngược lại."},{title:"Dừng ở mốc đầu",formula:"if hh//10==mm%10 and hh%10==mm//10: break",text:"In HH:MM đủ hai chữ số, sau đó số phút chờ."}],
 python:`H, M = map(int,input().split())
t = H * 60 + M
cho = 1
while True:
    cur = (t + cho) % 1440
    hh = cur // 60
    mm = cur % 60
    if hh // 10 == mm % 10 and hh % 10 == mm // 10:
        break
    cho = cho + 1
print(f"{hh:02d}:{mm:02d} {cho}")`,
 parse(raw){let a=exact(raw,1)[0];if(a.length!==2||a[0]>23||a[1]>59)throw Error("H 0–23, M 0–59.");return a},
 trace([H,M]){let t0=H*60+M,cho=null,hh=null,mm=null,ok=false,cur=null,frames=[];const add=(line,title,detail)=>frames.push(frame(line,title,detail,{H,M,t:t0,...(cho===null?{}:{cho}),...(hh===null?{}:{cur,hh,mm})},digitalSvg(H,M,cho,hh,mm,ok,title)));add(2,"Đổi thời gian","Hiện tại là phút "+t0+" trong ngày.");cho=1;add(3,"Thử phút kế tiếp","Không xét thời điểm hiện tại.");let prev=0;for(;;cho++){cur=(t0+cho)%1440;hh=Math.floor(cur/60);mm=cur%60;ok=Math.floor(hh/10)===mm%10&&hh%10===Math.floor(mm/10);if(cho<=5||ok){let skip=cho-prev-1;add(ok?9:8,skip?"Gộp "+(skip+1)+" phút":"Thử phút "+cho,(skip?"Đã kiểm đủ phút chờ "+(prev+1)+" đến "+cho+". ":"")+pad(hh)+":"+pad(mm)+(ok?" đối xứng.":" chưa đối xứng."));prev=cho;}if(ok)break;}add(11,"In kết quả","Mốc đầu tiên sau "+cho+" phút.");return{output:pad(hh)+":"+pad(mm)+" "+cho,frames}},
 quiz:[quiz("12:21 hiện tại có đối xứng?","Có","1221 đọc ngược vẫn như cũ."),quiz("Có được chọn ngay 12:21?","Không","Phải chờ ít nhất một phút."),quiz("Thời gian chờ tới 13:31?",70,"13:31−12:21=70 phút.")],
 mistake:{wrong:"Bắt đầu cho=0.",why:"Nếu hiện tại đối xứng sẽ in ngay thay vì mốc tiếp theo.",input:"12 21",wrongOutput:"12:21 0"},
 challenge:test("23 32","00:00 28","Phải qua ngày mới dù hiện tại đối xứng."),
 tests:[test("12 21","13:31 70","Ví dụ 1."),test("23 40","00:00 20","Ví dụ 2."),test("0 0","01:10 70","Mốc hiện tại không tính."),test("0 1","01:10 69","Đầu ngày."),test("2 19","02:20 1","Chờ một phút."),test("9 59","10:01 2","Đổi giờ."),test("10 1","11:11 70","Hiện tại đối xứng."),test("23 59","00:00 1","Qua nửa đêm."),test("23 32","00:00 28","Mốc cuối ngày."),test("11 10","11:11 1","Phút kế.")]
};
const lessons={CK113,XK020,TG100};if(typeof module==="object"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis)
