(function(root){
"use strict";
const esc = v => String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const t = (x,y,v,size=16,fill="#23445e",anchor="middle",weight=700)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" fill="${fill}" font-weight="${weight}">${esc(v)}</text>`;
const r=(x,y,w,h,fill,stroke="none",rx=12)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1.8"/>`;
const bg=(title,subtitle)=>r(0,0,640,320,"#eaf5f8","#b9d4df",22)+r(15,14,610,54,"#d6e9f3","none",15)+t(320,36,title,20,"#244775")+t(320,55,subtitle,13,"#446781");
function nums(raw,count,maxs){
  const parts=String(raw).trim().split(/\s+/);
  if(parts.length!==count || parts.some(s=>!/^\d+$/.test(s))) throw Error("Nhập đúng "+count+" số nguyên dương.");
  const a=parts.map(Number);
  if(a.some((n,i)=>!Number.isSafeInteger(n)||n<1||n>maxs[i])) throw Error("Dữ liệu nằm ngoài giới hạn của đề.");
  return a;
}
const frame=(line,title,detail,vars,svg)=>({line,title,detail,vars,svg});
const test=(input,output,why)=>({input,output,why});
const quiz=(prompt,answer,why)=>({prompt,answer:String(answer),why});
function csSvg(n,d,e,o,phase,seen){
  let svg=bg("Mã sách · tách chữ số",phase);
  const chars=String(n).split("");const ww=42, start=320-chars.length*ww/2;
  svg+=t(20,91,"Số còn lại",15,"#446781","start");
  chars.forEach((c,i)=>{const x=start+i*ww;svg+=r(x,98,36,42,i===chars.length-1&&n>0?"#f5ce72":"#fff","#9bbbd0",9)+t(x+18,126,c,23,"#244775");});
  svg+=t(320,164,d===null?"Chưa tách":("Chữ số vừa tách: "+d),18,"#244775");
  const buckets=[{x:23,title:"KHAY CHẴN",sum:e,color:"#258b94",items:seen.filter(v=>v%2===0)},{x:328,title:"KHAY LẺ",sum:o,color:"#bd6a3b",items:seen.filter(v=>v%2!==0)}];
  buckets.forEach(b=>{
    svg+=r(b.x,181,289,108,"#fff",b.color,15)+t(b.x+144,203,b.title,15,b.color);
    b.items.forEach((v,i)=>{svg+=r(b.x+12+i*32,214,25,31,b.color,"none",7)+t(b.x+24.5+i*32,235,v,15,"#fff")});
    svg+=t(b.x+145,274,"Tổng = "+b.sum,21,b.color);
  });
  return svg;
}
const CS003={
  hook:"Tách từng chữ số vào hai khay, tổng tăng đúng lúc chữ số được đưa vào khay.",
  concept:[{title:"Chữ số chẵn",text:"0, 2, 4, 6, 8 thuộc nhóm chẵn. Chữ số 0 vẫn chẵn, nhưng cộng 0 không đổi tổng."},{title:"Tách hàng đơn vị",text:"Lấy phần dư khi chia 10 để thấy chữ số cuối. Chia nguyên cho 10 để bỏ chữ số đó."},{title:"Hai khay độc lập",text:"Mỗi chữ số thuộc đúng một khay. Cộng giá trị chữ số, không đếm số lượng chữ số."}],
  strategy:[{title:"Chuẩn bị hai tổng",formula:"tong_chan = tong_le = 0",text:"Cả hai tổng ban đầu đều bằng 0."},{title:"Tách một chữ số",formula:"cs = N % 10; N //= 10",text:"Mỗi vòng làm số còn lại ngắn hơn."},{title:"Cộng đúng khay",formula:"cs % 2 == 0",text:"Cộng chữ số vào tổng chẵn nếu chia hết cho 2, ngược lại cộng vào tổng lẻ. Dừng khi N = 0."}],
  python:`N = int(input())
tong_chan = tong_le = 0
while N > 0:
    cs = N % 10
    N //= 10
    if cs % 2 == 0:
        tong_chan += cs
    else:
        tong_le += cs
print(tong_chan, tong_le)`,
  parse(raw){return nums(raw,1,[1000000])[0];},
  trace(parsed){
    let n=parsed,e=0,o=0,d=null,seen=[],frames=[];
    const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N:n,cs:d===null?"—":d,tong_chan:e,tong_le:o},csSvg(n,d,e,o,title,seen)));
    add(2,"Khởi tạo","Chưa đọc chữ số nào nên cả hai tổng bằng 0.");
    while(n>0){
      d=n%10;add(4,"Lấy chữ số cuối",n+" % 10 = "+d+".");n=Math.floor(n/10);
      add(5,"Bỏ chữ số cuối","Sau chia nguyên cho 10, số còn lại là "+n+".");
      seen.push(d);
      if(d%2===0){e+=d;add(7,"Đưa vào khay chẵn","Cộng "+d+" vào tổng chẵn, được "+e+".");}
      else{o+=d;add(9,"Đưa vào khay lẻ","Cộng "+d+" vào tổng lẻ, được "+o+".");}
    }
    add(10,"In hai tổng","Đã xét hết chữ số; kết quả theo thứ tự chẵn, lẻ.");
    return {output:e+" "+o,frames};
  },
  quiz:[quiz("Với N = 4725, chữ số tách đầu tiên là gì?",5,"4725 % 10 = 5."),quiz("Sau bước bỏ chữ số cuối, N còn bao nhiêu?",472,"4725 // 10 = 472."),quiz("Tổng chẵn và tổng lẻ của 4725? (nhập hai số cách nhau bởi dấu cách)","6 12","2 + 4 = 6; 5 + 7 = 12.")],
  mistake:{wrong:"Đếm số chữ số thay vì cộng giá trị (tong += 1).",why:"Đề hỏi tổng giá trị từng chữ số. Số 4 phải đóng góp 4, không phải 1.",input:"4725",wrongOutput:"2 2"},
  challenge:{input:"90876",output:"14 16",why:"0 + 8 + 6 = 14; 9 + 7 = 16."},
  tests:[test("4725","6 12","Ví dụ 1"),test("81369","14 13","Ví dụ 2"),test("1","0 1","Số nhỏ nhất"),test("2","2 0","Một chữ số chẵn"),test("10","0 1","0 là chẵn"),test("2468","20 0","Toàn chẵn"),test("13579","0 25","Toàn lẻ"),test("999999","0 54","Lặp chữ số"),test("1000000","0 1","Giới hạn lớn nhất"),test("90876","14 16","Có chữ số 0 giữa số")]
};
function dsSvg(a,idx,last,delta,from,phase,trail){
  let svg=bg("Dãy số · cộng chữ số tận cùng",phase);
  svg+=t(320,93,"Số hạng thứ "+idx,16);
  const label=String(a);
  const boxW=Math.min(390,Math.max(100,label.length*31+30)),left=(640-boxW)/2;
  svg+=r(left,105,boxW,65,"#fff","#92b1db",14)+t(320,148,label,Math.min(39,Math.floor(350/label.length)),"#244775");
  svg+=r(245,180,150,41,"#f7d889","#c8a34e",13)+t(320,207,"Tận cùng = "+last,19,"#79561b");
  if(from!==null) svg+=t(320,243,"Từ "+from+"; tăng "+delta,15,"#24677a");
  const recent=trail.slice(-4), w=148;
  recent.forEach((p,i)=>{const x=24+i*w;svg+=r(x,253,140,48,i===recent.length-1?"#b4e8d7":"#fff","#a5c8d0",9)+t(x+70,271,"#"+p[0],14)+t(x+70,291,p[1],19,"#174c67")});
  return svg;
}
const DS002={
  hook:"Số hiện tại tự cho biết mình sẽ tăng bao nhiêu. Sau vài bước, quy luật chữ số cuối lặp lại.",
  concept:[{title:"Số đầu là số thứ nhất",text:"Vị trí 1 chính là A; đến vị trí N cần N−1 lần cập nhật."},{title:"Chữ số tận cùng quyết định bước",text:"Nếu tận cùng 0, số đứng yên. Tận cùng khác 0 thì lấy chữ số đó cộng vào số hiện tại."},{title:"Nhìn thấy chu kỳ",text:"Từ tận cùng 2, bốn chữ số cuối tiếp theo lần lượt là 4, 8, 6, 2. Tổng cộng tăng 2 + 4 + 8 + 6 = 20, và có thể gộp nhiều vòng."}],
  strategy:[{title:"Đếm số bước còn lại",formula:"con_lai = N - 1",text:"Mỗi phép cộng đưa ta sang số hạng kế tiếp."},{title:"Đến mốc dễ tính",formula:"A += A % 10",text:"Lặp đến khi hết bước, hoặc tận cùng là 0 (đứng yên) hay 2 (bắt đầu chu kỳ bốn bước)."},{"title":"Gộp chu kỳ rồi xử lý dư",formula:"A += 20 * (con_lai // 4)",text:"Chỉ áp dụng khi tận cùng 2. Còn nhiều nhất ba bước lẻ; tận cùng 0 thì giữ nguyên."}],
  python:`A = int(input())
N = int(input())
con_lai = N - 1
while con_lai > 0 and A % 10 not in (0, 2):
    A += A % 10
    con_lai -= 1
if A % 10 == 2:
    A += 20 * (con_lai // 4)
    con_lai %= 4
    while con_lai > 0:
        A += A % 10
        con_lai -= 1
print(A)`,
  parse(raw){const a=String(raw).trim().split(/\r\n?|\n/);if(a.length!==2)throw Error("Nhập A trên dòng đầu, N trên dòng thứ hai.");return a.map(row=>nums(row,1,[1000000])[0]);},
  trace(parsed){
    let [a,N]=parsed,idx=1,left=N-1,frames=[],trail=[[idx,a]],from=null,delta=0;
    const add=(line,title,detail)=>frames.push(frame(line,title,detail,{A:a,N,con_lai:left,vi_tri:idx,tan_cung:a%10},dsSvg(a,idx,a%10,delta,from,title,trail)));
    add(3,"Khởi tạo","Đang ở số hạng thứ 1. Còn "+left+" bước.");
    function advance(line){
      from=a;delta=a%10;a+=delta;idx++;left--;trail.push([idx,a]);add(line,"Cộng chữ số cuối",from+" + "+delta+" = "+a+"; còn "+left+" bước.");
    }
    while(left>0&&a%10!==0&&a%10!==2) advance(6);
    if(a%10===2){
      const cycles=Math.floor(left/4);
      if(cycles){from=a;delta=cycles*20;a+=delta;idx+=cycles*4;left%=4;trail.push([idx,a]);add(9,"Gộp "+cycles+" chu kỳ",cycles+" chu kỳ × 4 bước; mỗi chu kỳ tăng 20, tổng tăng "+delta+".");}
      else add(9,"Không có chu kỳ trọn","Còn "+left+" bước lẻ; tính trực tiếp.");
      while(left>0) advance(12);
    }else if(left>0){
      from=a;delta=0;const skip=left;idx=N;trail.push([idx,a]);add(13,"Đứng yên "+skip+" bước","Chữ số cuối bằng 0: mọi số hạng còn lại giống nhau, bỏ qua "+skip+" bước cộng 0.");
    }
    add(13,"Kết quả","Số hạng thứ "+N+" là "+a+".");
    return {output:String(a),frames};
  },
  quiz:[quiz("Với A = 13 và N = 5 cần bao nhiêu lần cộng?",4,"Vì số 13 đã là số hạng thứ nhất."),quiz("13 + chữ số tận cùng bằng bao nhiêu?",16,"13 + 3 = 16."),quiz("Số hạng thứ 5 bắt đầu từ 13 là gì?",28,"13 → 16 → 22 → 24 → 28.")],
  mistake:{wrong:"Cộng N lần thay vì N−1 lần.",why:"Số hạng đầu tiên đã có sẵn. Cộng 5 lần sẽ đi tới số hạng thứ 6.",input:"13\n5",wrongOutput:"36"},
  challenge:{input:"22\n9",output:"62",why:"Có 8 bước, đúng hai chu kỳ tăng 20; 22 + 40 = 62."},
  tests:[test("13\n5","28","Ví dụ 1"),test("15\n4","20","Ví dụ 2"),test("7\n1","7","Không có bước"),test("10\n9","10","Tận cùng 0"),test("2\n5","22","Một chu kỳ"),test("4\n4","22","Đến tận cùng 2"),test("9\n2","18","Một bước"),test("5\n1000000","10","Dừng mọi bước dư"),test("22\n9","62","Hai chu kỳ"),test("1000000\n1000000","1000000","Hai giới hạn"),test("2\n1000000","4999996","Gộp 249999 chu kỳ và ba bước lẻ")]
};
function candySvg(k,counts,left,turn,active,phase){
  let svg=bg("Vòng bạn nhỏ · chia kẹo",phase);
  const centerX=210,centerY=192,radX=154,radY=104;
  svg+=`<ellipse cx="${centerX}" cy="${centerY}" rx="${radX}" ry="${radY}" fill="#d5eee5" stroke="#89c9b8" stroke-width="2" stroke-dasharray="5 5"/>`;
  for(let i=0;i<k;i++){
    const a=2*Math.PI*i/k-Math.PI/2,x=centerX+radX*Math.cos(a),y=centerY+radY*Math.sin(a),rr=k>12?15:k>8?20:26;
    svg+=`<circle cx="${x}" cy="${y}" r="${rr}" fill="${i===active?"#ffcc6d":"#fff"}" stroke="${i===active?"#c07b24":"#85c4bc"}" stroke-width="${i===active?3:1.8}"/>`+t(x,y+4,i+1,k>12?11:15,"#245c68");
  }
  svg+=r(148,159,124,68,"#fff","#64ad9f",15)+t(210,181,"Túi kẹo còn",15)+t(210,205,left,20,"#177968");
  svg+=r(390,75,230,226,"#fff","#a2c1d8",14)+t(505,97,active>=0?"Vừa phát lượt "+(turn-1):"Lượt kế: "+turn,15,"#244775");
  const cols=k>10?2:1, rows=Math.ceil(k/cols), rowH=Math.min(35,188/Math.max(rows,1)), font=rows<=6?18:rows<=9?15:13;
  counts.forEach((count,i)=>{const col=Math.floor(i/rows),row=i%rows,x=405+col*106,y=124+row*rowH; if(i===active)svg+=r(x-4,y-font,cols===1?200:99,rowH-1,"#fbe7ad","none",4);svg+=t(x,y,"Bạn "+(i+1),font,"#4f7181","start")+t(x+(cols===1?198:96),y,count,font,"#18566d","end")});
  return svg;
}
const MP002={
  hook:"Mỗi lượt chiếc túi vơi đi đúng số kẹo phát, còn số kẹo của từng bạn cộng dồn.",
  concept:[{title:"Số lượt tăng liên tục",text:"Lượt 1 phát 1 viên, lượt 2 phát 2 viên... Số lượt không quay lại 1."},{title:"Vị trí người nhận quay vòng",text:"Qua bạn K thì tới bạn 1. Dùng phép chia lấy dư để tìm vị trí trong danh sách."},{title:"Không đủ thì dừng",text:"Không phát một phần. Sau mỗi lượt, tổng kẹo các bạn nhận cộng kẹo trong túi luôn bằng N."}],
  strategy:[{title:"Dùng danh sách K ô",formula:"keo = [0] * K",text:"Mỗi ô đếm số kẹo một bạn nhận được."},{title:"Lặp khi đủ kẹo",formula:"while N >= luot",text:"Xác định vị trí từ 0 bằng (luot−1) % K, cộng đúng số viên rồi trừ khỏi túi."},{title:"Dừng và in",formula:"print(*keo); print(N)",text:"Khi túi không đủ số kẹo của lượt kế tiếp, in cả danh sách, xuống dòng rồi in phần còn lại."}],
  python:`N, K = map(int, input().split())
keo = [0] * K
luot = 1
while N >= luot:
    i = (luot - 1) % K
    keo[i] += luot
    N -= luot
    luot += 1
print(*keo)
print(N)`,
  parse(raw){if(/[\r\n]/.test(String(raw).trim()))throw Error("Nhập N và K cùng một dòng.");return nums(raw,2,[1000000,20]);},
  trace(parsed){
    const [total,k]=parsed,counts=Array(k).fill(0);let left=total,turn=1,active=-1,lastI=null,frames=[];
    const add=(line,title,detail)=>frames.push(frame(line,title,detail,{N:left,K:k,luot:turn,i:lastI===null?"—":lastI,keo:counts.join(" "),da_phat:total-left},candySvg(k,counts,left,turn,active,title)));
    add(3,"Khởi tạo","K bạn chưa nhận kẹo; túi còn "+left+" viên.");
    // Tổng t lượt là t(t+1)/2. Mốc cuối được tìm để hiện các lượt cuối.
    const last=Math.floor((Math.sqrt(8*total+1)-1)/2);
    let grouped=0,groupStart=0;
    while(left>=turn){
      const current=turn;active=(current-1)%k;lastI=active;counts[active]+=current;left-=current;turn++;
      if(current<=8||current>=last-3){
        if(grouped){ // previous group was already emitted at boundary
          grouped=0;
        }
        add(8,"Phát lượt "+current,"Bạn "+(active+1)+" nhận thêm "+current+" viên, túi còn "+left+" viên.");
      }else{
        if(!grouped)groupStart=current;
        grouped++;
        if(current===last-4){
          add(8,"Gộp "+grouped+" lượt","Đã chạy thật các lượt "+groupStart+" đến "+current+"; trạng thái hiện tại sau khi phát hết các lượt này.");
        }
      }
    }
    active=-1;add(9,"Dừng đúng lúc","Lượt "+turn+" cần "+turn+" viên, nhưng túi chỉ còn "+left+". Không chia phần lẻ.");
    add(10,"Kết quả","Tổng đã phát "+(total-left)+"; còn "+left+"; tổng hai phần bằng "+total+".");
    return {output:counts.join(" ")+"\n"+left,frames};
  },
  quiz:[quiz("N = 12, K = 3: lượt 4 phát cho bạn số mấy?",1,"(4−1) % 3 = 0; ô 0 là bạn số 1."),quiz("Sau 4 lượt, túi còn bao nhiêu viên?",2,"12 − (1 + 2 + 3 + 4) = 2."),quiz("Bạn số 1 nhận tổng bao nhiêu viên?",5,"Bạn 1 nhận 1 viên rồi 4 viên.")],
  mistake:{wrong:"Khi không đủ kẹo, phát nốt số kẹo còn lại cho bạn kế tiếp.",why:"Đề yêu cầu dừng ngay, không phát phần lẻ. 2 viên còn lại vẫn ở trong túi.",input:"12 3",wrongOutput:"5 4 3\n0"},
  challenge:{input:"19 3",output:"5 7 3\n4",why:"Phát 1,2,3,4,5 viên theo vòng; lượt 6 cần 6 nhưng chỉ còn 4."},
  tests:[test("12 3","5 2 3\n2","Ví dụ 1"),test("20 4","6 2 3 4\n5","Ví dụ 2"),test("1 1","1\n0","Một viên một bạn"),test("1 3","1 0 0\n0","Nhiều bạn không nhận"),test("2 2","1 0\n1","Dừng trước lượt 2"),test("3 2","1 2\n0","Đủ chính xác"),test("6 1","6\n0","Cùng một bạn nhận"),test("10 3","5 2 3\n0","Quay vòng"),test("19 3","5 7 3\n4","Phần dư"),test("2 20","1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0\n1","K lớn nhất")]
};
const lessons={CS003,DS002,MP002};
if(typeof module==="object"&&module.exports)module.exports=lessons;else Object.assign(root.GMDT_LESSONS ||= {},lessons);
})(globalThis);
