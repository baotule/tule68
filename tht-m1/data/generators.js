'use strict';
window.M1_GENERATORS = (() => {
  const templates = [];
  const levels = ['Cơ bản', 'Khá', 'Nâng cao'];
  const names = 'An Bình Chi Dũng Hà Hạnh Khoa Lan Linh Mai Minh Nam Ngọc Phúc Quân Thảo Trang Tú Vy Yến'.split(' ');
  const range = n => Array.from({length:n}, (_,i)=>i);
  const sum = a => a.reduce((x,y)=>x+y,0);
  const count = (n,test) => range(n).filter(test).length;
  const add = (topic,kind,title,build) => templates.push({
    topic, kind:M1_TOPICS[topic][kind], title, build
  });

  function random(seed) {
    return (lo,hi) => {
      let x = seed += 0x6D2B79F5;
      x = Math.imul(x ^ x>>>15, x|1);
      x ^= x + Math.imul(x ^ x>>>7, x|61);
      return lo + Math.floor(((x ^ x>>>14)>>>0)/4294967296*(hi-lo+1));
    };
  }
  function shuffle(values,r) {
    const a = [...values];
    for(let i=a.length-1;i>0;i--){
      const j=r(0,i);
      [a[i],a[j]]=[a[j],a[i]];
    }
    return a;
  }
  function svg(w,h,body) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="100%" height="100%" fill="white"/><g stroke="#183f43" stroke-width="1.6" fill="none">${body}</g></svg>`;
  }
  const label = (x,y,t)=>`<text x="${x}" y="${y+6}" stroke="none" fill="#112d31" text-anchor="middle" font-family="sans-serif" font-size="17">${t}</text>`;
  function grid(w,h,cell=()=>'',shade=()=>false){
    return svg(36*w+8,36*h+8,range(h).map(y=>range(w).map(x=>
      `<rect x="${4+36*x}" y="${4+36*y}" width="36" height="36" fill="${shade(x,y)?'#9cdccd':'white'}"/>`+
      label(22+36*x,22+36*y,cell(x,y))).join('')).join(''));
  }
  // Mỗi mẫu trả về đề, kết quả, cách giải, hàm kiểm tra độc lập, hình và gợi ý nhiễu.
  add('01',2,'Vị trí trong hàng',(r,d,n)=>{
    const a=r(2,6+5*d), b=r(1,5+4*d), c=r(2,7+3*d);
    return [`Trong hàng vào thư viện, ${n} đứng thứ ${a} từ đầu. Bạn đứng thứ ${c} từ cuối ở sau ${n}. Giữa hai bạn có ${b} bạn khác. Hàng có bao nhiêu bạn?`,
      a+b+c,`Từ đầu đến ${n} có ${a} bạn, ở giữa có ${b} bạn, đoạn cuối có ${c} bạn.`,
      ()=>range(100).find(x=>x-c+1-a-1===b)];
  });
  add('01',3,'Hai lời dự đoán',(r,d,n)=>{
    const a=r(2,5+d*3), b=2*r(1,3+d*2)+1, k=a*b;
    return [`${n} chọn một số từ ${k-a} đến ${k+a}. Một bạn nói số đó chia hết cho ${a}, bạn khác nói số đó chia hết cho ${2*a}. Chỉ một bạn nói đúng. Số đã chọn là bao nhiêu?`,
      k,`Các bội của ${a} là ${k-a}, ${k} và ${k+a}. Hai số ngoài cùng còn chia hết cho ${2*a} nên bị loại.`,
      ()=>range(2*a+1).map(i=>k-a+i).find(x=>Number(x%a===0)+Number(x%(2*a)===0)===1),
      '',[k-a,k+a,k+r(1,a-1)]];
  });
  add('01',5,'Mã tủ sách',(r,d,n)=>{
    const a=r(2+d,9), b=r(1,a-1);
    return [`Mã tủ sách của ${n} có hai chữ số tổng bằng ${a+b}. Đổi chỗ hai chữ số thì số giảm ${9*(a-b)} đơn vị. Mã ban đầu là bao nhiêu?`,
      10*a+b,`Hiệu hai chữ số là ${9*(a-b)} : 9 = ${a-b}. Từ tổng và hiệu tìm được hàng chục là ${a}, hàng đơn vị là ${b}.`,
      ()=>range(100).find(x=>Math.floor(x/10)+x%10===a+b && x-Number([...String(x)].reverse().join(''))===9*(a-b))];
  });

  add('02',2,'Chia quýt ngày Tết',(r,d,n)=>{
    const a=r(3,8+3*d), k=r(2,4+d), rest=r(1,5+d);
    if(d===2){
      const move=r(1,a-1),total=a*(k+1);
      return [`${n} chia ${total} quả quýt vào hai giỏ. Sau khi chuyển ${move} quả từ giỏ lớn sang giỏ nhỏ thì giỏ lớn còn số quả gấp ${k} lần giỏ nhỏ. Lúc đầu giỏ nhỏ có mấy quả?`,
        a-move,`Sau khi chuyển, giỏ nhỏ có ${total} : ${k+1} = ${a} quả. Trừ đi ${move} quả vừa nhận.`,
        ()=>range(total).find(x=>total-x-move===k*(x+move)),'',[a,a+move,a-move+1,a+1]];
    }
    return [`${n} để riêng ${rest} quả quýt trong ${a*(k+1)+rest} quả ngày Tết, rồi chia hết phần còn lại vào hai giỏ. Giỏ lớn có số quả gấp ${k} lần giỏ nhỏ. Giỏ nhỏ có mấy quả?`,
      a,`Bớt ${rest} quả rồi chia số còn lại cho ${k+1} phần bằng nhau.`,
      ()=>range(50).find(x=>x+k*x+rest===a*(k+1)+rest)];
  });
  add('02',4,'Tính ngược số nhãn vở',(r,d,n)=>{
    const a=r(2,10+d*5), b=r(2,6+d), c=r(2,3+d);
    return [`${n} tặng bạn ${b} nhãn vở rồi chia đều số còn lại vào ${c} túi. Sau khi thêm 2 nhãn vào mỗi túi thì mỗi túi có ${a+2} nhãn. Ban đầu ${n} có bao nhiêu nhãn?`,
      a*c+b,`Tính ngược được (${a+2} − 2) × ${c} + ${b}.`,
      ()=>range(200).find(x=>(x-b)/c+2===a+2)];
  });
  add('02',5,'Hai loại vé hội chợ',(r,d,n)=>{
    const a=r(2,7+d*4), b=r(2,6+d*3), p=r(2,5), q=p+r(1,3+d), t=a*p+b*q;
    return [`Nhóm ${n} mua ${a+b} vé hội chợ gồm hai loại giá ${p} và ${q} nghìn đồng, hết ${t} nghìn đồng. Có mấy vé loại ${q} nghìn đồng?`,
      b,`Nếu mua toàn vé rẻ thì còn dư ${t-(a+b)*p} nghìn đồng. Chia số dư cho ${q-p} để tìm số vé đắt.`,
      ()=>range(a+b+1).find(x=>x*q+(a+b-x)*p===t)];
  });

  add('03',1,'Đánh số trang',(r,d,n)=>{
    const a=r([12,100,300][d],[95,299,650][d]);
    return [`${n} đánh số các trang sổ từ 1 đến ${a}. Bạn viết tất cả bao nhiêu chữ số?`,
      9+2*(Math.min(99,a)-9)+3*Math.max(0,a-99),`Có 9 số một chữ số, ${Math.min(99,a)-9} số hai chữ số và ${Math.max(0,a-99)} số ba chữ số. Nhân từng lượng với độ dài rồi cộng.`,
      ()=>range(a).map(i=>i+1).join('').length];
  });
  add('03',3,'Bội chung trên thẻ',(r,d,n)=>{
    const a=r(2,5+d), b=a+1, t=r(Math.max(30,a*b),80+65*d);
    return [`Trong các thẻ đánh số từ 1 đến ${t}, ${n} chọn tất cả thẻ có số chia hết cho cả ${a} và ${b}. Có mấy thẻ được chọn?`,
      Math.floor(t/(a*b)),`Hai số liên tiếp không có ước chung lớn hơn 1. Đếm các bội của ${a*b} không quá ${t}.`,
      ()=>count(t,i=>(i+1)%a===0&&(i+1)%b===0)];
  });
  add('03',4,'Gói hạt giống',(r,d,n)=>{
    const k=r(4,7+3*d), a=r(4,12+d*5), b=r(1,k-1), c=r(2,6+d);
    return [`${n} có ${a} túi, mỗi túi ${k+c} hạt sen và thêm ${b} hạt rời. Gói lại thành từng gói ${k} hạt đến khi không đủ một gói thì còn dư mấy hạt?`,
      (a*c+b)%k,`Mỗi túi lấy ra một gói, rồi tìm số dư của (${a} × ${c} + ${b}) chia cho ${k}.`,
      ()=>{let t=a*(k+c)+b;while(t>=k)t-=k;return t},'',range(k)];
  });

  add('04',1,'Hàng ghế tăng đều',(r,d,n)=>{
    const a=r(4,10), b=r(1,3+d), k=r(5,9+4*d);
    return [`${n} xếp ghế cho ngày hội. Hàng đầu có ${a} ghế, mỗi hàng sau nhiều hơn hàng trước ${b} ghế. Tổng cộng ${k} hàng có mấy ghế?`,
      k*(2*a+(k-1)*b)/2,`Cộng số ghế hàng đầu và hàng cuối (${a+(k-1)*b}), nhân ${k} rồi chia đôi.`,
      ()=>sum(range(k).map(i=>a+i*b))];
  });
  add('04',2,'Bước nhảy tăng dần',(r,d,n)=>{
    const a=r(1,12), k=r(5,8+d*5), b=r(1,2+d);
    return [`${n} viết số đầu là ${a}. Để được số kế tiếp, bạn lần lượt cộng ${b}, ${2*b}, ${3*b}, … (mỗi lần tăng số cộng thêm ${b}). Số thứ ${k} là bao nhiêu?`,
      a+b*k*(k-1)/2,`Có ${k-1} lần cộng. Tổng phần tăng là ${b} × (1 + 2 + … + ${k-1}).`,
      ()=>{let x=a;for(let i=1;i<k;i++)x+=i*b;return x}];
  });
  add('04',3,'Dây cờ ngày hội',(r,d,n)=>{
    const a=r(1,4), b=r(2,4+d), k=r(15,45+d*55);
    if(d===2){
      const skip=r(4,12),yellow=t=>Math.floor(t/(a+b))*a+Math.min(t%(a+b),a);
      return [`${n} treo cờ theo nhóm lặp lại gồm ${a} lá vàng rồi ${b} lá xanh. Từ lá thứ ${skip+1} đến hết lá thứ ${k} có mấy lá vàng?`,
        yellow(k)-yellow(skip),`Đếm theo nhóm ${a+b} lá. Trong ${k} lá đầu có ${yellow(k)} lá vàng, bỏ ${yellow(skip)} lá vàng trong ${skip} lá đầu.`,
        ()=>count(k,i=>i>=skip&&i%(a+b)<a)];
    }
    return [`${n} treo cờ theo nhóm lặp lại gồm ${a} lá vàng rồi ${b} lá xanh. Trong ${k} lá đầu có mấy lá vàng?`,
      Math.floor(k/(a+b))*a+Math.min(k%(a+b),a),`Mỗi nhóm ${a+b} lá có ${a} lá vàng. Tính thêm phần vàng trong ${k%(a+b)} lá lẻ.`,
      ()=>('V'.repeat(a)+'X'.repeat(b)).repeat(k).slice(0,k).split('V').length-1];
  });

  add('05',1,'Đọc giờ vào thư viện',(r,d,n)=>{
    const h=r(7,10), m=r(0,11)*5, t=r(3,9+d*6)*5;
    const hand=(angle,len)=>`<path d="M80 80V${80-len}" stroke-width="4" transform="rotate(${angle} 80 80)"/>`;
    const clock=svg(160,160,'<circle cx="80" cy="80" r="77"/>'+range(12).map(i=>
      label(80+61*Math.sin(i*Math.PI/6),80-61*Math.cos(i*Math.PI/6),i||12)).join('')+hand(30*h+m/2,34)+hand(6*m,50));
    const start=h*60+m,end=start+t;
    const time=minutes=>Math.floor(minutes/60)+' giờ'+(minutes%60?' '+minutes%60+' phút':'');
    return [`Buổi sáng ${n} vào thư viện lúc ${time(start)} như hình. Bạn ra về lúc ${time(end)} cùng ngày. Bạn ở thư viện bao nhiêu phút?`,
      t,`Đổi cả hai thời điểm ra phút kể từ đầu ngày, lấy ${end} − ${start}.`,
      ()=>{let x=0;for(let i=start;i<end;i++)x++;return x},clock,[t+5,t+10,t-5,t-10]];
  });
  add('05',2,'Ngày sinh hoạt tiếp theo',(r,d,n)=>{
    const days=['thứ Hai','thứ Ba','thứ Tư','thứ Năm','thứ Sáu','thứ Bảy','Chủ nhật'];
    const a=r(0,6), t=r(8,20+d*50);
    return [`Hôm nay là ${days[a]}. Đúng ${t} ngày nữa nhóm ${n} sinh hoạt đọc sách. Hôm đó là ngày nào trong tuần?`,
      days[(a+t)%7],`Bỏ qua ${Math.floor(t/7)} tuần tròn rồi đếm tiếp ${t%7} ngày.`,
      ()=>days.concat(...range(18).map(()=>days))[a+t],'',days];
  });
  add('05',5,'Đồng hồ chạy chậm',(r,d,n)=>{
    const a=r(2,6+d*2), b=r(1,4+d), h=r(6,9);
    return [`Lúc ${h} giờ sáng, ${n} chỉnh đồng hồ đúng giờ. Cứ sau 1 giờ thực, đồng hồ chỉ chạy được ${60-b} phút. Sau ${a} giờ thực, đồng hồ chậm bao nhiêu phút?`,
      a*b,`Mỗi giờ chậm ${b} phút, nhân với ${a} giờ.`,()=>60*a-sum(range(a).map(()=>60-b))];
  });

  add('06',1,'Ô đáy tháp số',(r,d,n)=>{
    const [a,b,c]=range(3).map(()=>r(2,9+d*10)), top=a+2*b+c;
    const tower=svg(180,140,[[top],['?','?'],[a,'X',c]].map((row,i)=>row.map((v,j)=>{
      const x=90+(2*j-i)*28,y=24+46*i;
      return `<rect x="${x-27}" y="${y-22}" width="54" height="44"/>`+label(x,y,v);
    }).join('')).join(''));
    return [`${n} xây tháp số. Mỗi ô phía trên là tổng hai ô ngay dưới. Đỉnh là ${top}, đáy từ trái sang phải là ${a}, X, ${c}. Tìm X.`,
      b,`Đỉnh gồm ${a}, ${c} và hai lần X. Vậy X = (${top} − ${a} − ${c}) : 2.`,
      ()=>range(40).find(x=>(a+x)+(x+c)===top),tower];
  });
  add('06',2,'Hai hàng cùng tổng',(r,d,n)=>{
    const a=r(2,9+d*6), b=r(3,12+d*5), c=r(1,b-1), e=r(1,a);
    const rows=[[a,b,e],[c,e,'X']];
    return [`${n} điền bảng có hai hàng cùng tổng. Hàng trên là ${a}, ${b}, ${e}. Hàng dưới là ${c}, ${e}, X. Tìm X.`,
      a+b-c,`Bỏ số ${e} ở cả hai hàng, còn X = ${a} + ${b} − ${c}.`,
      ()=>range(60).find(x=>sum(rows[0])===c+e+x),grid(3,2,(x,y)=>rows[y][x])];
  });
  add('06',5,'Giá trị của ngôi sao',(r,d,n)=>{
    const a=r(1,10+6*d), b=r(2,12+5*d), k=2+d;
    return [`Trong sổ của ${n}, một sao và một hoa có tổng ${a+b} điểm. ${k} sao và một hoa có tổng ${k*a+b} điểm. Mỗi hình cùng loại có giá trị như nhau. Một sao được mấy điểm?`,
      a,`Trừ hai tổng rồi chia cho ${k-1}, là số sao tăng thêm.`,
      ()=>range(a+b).find(x=>k*x+(a+b-x)===k*a+b)];
  });

  add('07',1,'Ghép số chẵn lớn nhất',(r,d,n)=>{
    const digits=shuffle([1,2,3,4,5,6,7,8,9],r).slice(0,4+d);
    if(digits.every(x=>x%2))digits[0]=2;
    const even=Math.min(...digits.filter(x=>x%2===0));
    const best=Number(digits.filter(x=>x!==even).sort((a,b)=>b-a).join('')+even);
    function search(left,x){
      if(!left.length)return x%2?0:x;
      return Math.max(...left.map(i=>search(left.filter(j=>j!==i),10*x+i)));
    }
    const values=digits.filter(x=>x%2===0).flatMap(x=>{
      const rest=digits.filter(y=>y!==x);
      return [rest,[...rest].reverse()].flatMap(row=>range(row.length).map(i=>Number([...row.slice(i),...row.slice(0,i),x].join(''))));
    });
    return [`${n} có các thẻ ${digits.join(', ')}. Dùng mỗi thẻ đúng một lần để ghép số chẵn lớn nhất. Số đó là bao nhiêu?`,
      best,`Đặt chữ số chẵn nhỏ nhất (${even}) ở cuối để giữ các chữ số lớn phía trước. Xếp phần còn lại giảm dần.`,
      ()=>search(digits,0),'',values];
  });
  add('07',4,'Mua vở theo gói',(r,d,n)=>{
    const k=r(3,5+d), p=r(4,7+d), price=k*p-r(1,p-1), t=r(8,18+d*15);
    return [`${n} cần mua đúng ${t} quyển vở. Một gói ${k} quyển giá ${price} nghìn đồng, mỗi quyển lẻ giá ${p} nghìn đồng. Cần trả ít nhất mấy nghìn đồng?`,
      Math.floor(t/k)*price+t%k*p,`Gói rẻ hơn ${k} quyển lẻ nên mua ${Math.floor(t/k)} gói và ${t%k} quyển lẻ.`,
      ()=>Math.min(...range(Math.floor(t/k)+1).map(i=>i*price+(t-k*i)*p))];
  });
  add('07',5,'Luống rau rộng nhất',(r,d,n)=>{
    const s=r(7,14+9*d);
    return [`${n} dùng vừa hết ${2*s} m dây viền một luống rau hình chữ nhật (có thể là hình vuông). Hai cạnh tính bằng mét là số nguyên dương. Diện tích lớn nhất là bao nhiêu mét vuông?`,
      Math.floor(s/2)*Math.ceil(s/2),`Tổng hai cạnh kề là ${s}. Tích lớn nhất khi hai cạnh gần bằng nhau nhất, tức ${Math.floor(s/2)} và ${Math.ceil(s/2)}.`,
      ()=>Math.max(...range(s).map(x=>x*(s-x)))];
  });

  add('08',2,'Máy biến đổi số',(r,d,n)=>{
    const a=r(4,24+20*d), k=r(3,5+d), b=2*d+1;
    const next=x=>x%2?x+b:x/2;
    let x=a;
    for(let i=0;i<k;i++)x=next(x);
    function reverse(y,i){
      if(!i)return y===a;
      return reverse(2*y,i-1)||(y>b&&y%2===0&&reverse(y-b,i-1));
    }
    return [`${n} nhập ${a} vào máy. Mỗi lượt, nếu số hiện tại chẵn thì chia đôi, nếu lẻ thì cộng ${b}. Sau ${k} lượt được số nào?`,
      x,`Các số sau từng lượt là ${range(k).map((_,i)=>range(i+1).reduce(next,a)).join(', ')}.`,
      ()=>range(a+k*b+1).find(y=>reverse(y,k))];
  });
  add('08',3,'Ít lần bấm nhất',(r,d,n)=>{
    const base=2**r(1+d,5+d), t=r(base,2*base-1);
    let x=t,k=0;
    while(x>1){x=x%2?x-1:x/2;k++}
    return [`Máy của ${n} hiện số 1, có hai nút cộng 1 và nhân 2. Cần ít nhất mấy lần bấm để được ${t}?`,
      k,`Đi ngược từ ${t} về 1. Số lẻ buộc phải trừ 1, số chẵn nên chia đôi vì gộp hai lần cộng trước đó thành một lần cộng trước khi nhân đôi sẽ tiết kiệm bước.`,
      ()=>{const dist=[0,0];for(let i=2;i<=t;i++)dist[i]=1+Math.min(dist[i-1],dist[i/2]??Infinity);return dist[t]}];
  });
  add('08',5,'Chuyển đầu hàng xuống cuối',(r,d,n)=>{
    const k=r(4,8+2*d), t=r(k+1,20+30*d);
    return [`${n} xếp ${k} thẻ theo thứ tự 1 đến ${k}. Mỗi lượt chuyển thẻ đầu xuống cuối hàng. Sau ${t} lượt, thẻ nào ở đầu?`,
      t%k+1,`Sau ${k} lượt hàng trở lại như cũ. Dịch thêm ${t%k} vị trí từ thẻ 1.`,
      ()=>{const q=range(k).map(i=>i+1);for(let i=0;i<t;i++)q.push(q.shift());return q[0]},'',range(k).map(i=>i+1)];
  });

  add('09',2,'Điểm của chữ cái',(r,d,n)=>{
    const s=range(3+d).map(()=>r(1,6+3*d)), alphabet='ABCDEFGHIJKL';
    const word=s.map(i=>alphabet[i-1]).join('');
    return [`${n} quy ước A = 1, B = 2, … theo thứ tự ${alphabet}. Mã của một dãy chữ bằng tổng giá trị các chữ. Mã của ${word} là bao nhiêu?`,
      sum(s),`Cộng các giá trị ${s.join(' + ')}.`,()=>sum([...word].map(c=>c.charCodeAt(0)-64))];
  });
  add('09',4,'Nén dãy hạt màu',(r,d,n)=>{
    const groups=range(4+d*2).map(()=>r(1,5+d*2)), code=groups.map((v,i)=>v+(i%2?'X':'V')).join('');
    return [`${n} ghi gọn vòng hạt bằng số lượng rồi đến màu (V là vàng, X là xanh). Chẳng hạn 2V là hai hạt vàng. Dãy ${code} có bao nhiêu hạt xanh?`,
      sum(groups.filter((_,i)=>i%2)),`Cộng số đứng trước mỗi chữ X là ${groups.filter((_,i)=>i%2).join(' + ')}.`,
      ()=>code.replace(/(\d)([XV])/g,(_,k,c)=>c.repeat(k)).split('X').length-1];
  });
  add('09',6,'Chữ số kiểm tra',(r,d,n)=>{
    const digits=range(3+2*d).map(()=>r(1,9)), s=sum(digits);
    return [`${n} thêm một chữ số vào cuối mã ${digits.join('')} sao cho tổng các chữ số mới chia hết cho 10. Cần thêm chữ số nào?`,
      (10-s%10)%10,`Tổng hiện tại là ${s}. Tìm khoảng cách từ tổng đó tới bội của 10 gần nhất không nhỏ hơn nó.`,
      ()=>range(10).find(i=>Number.isInteger((s+i)/10)),'',range(10)];
  });

  function routes(w,h){
    let ways=1;
    for(let i=1;i<=h;i++)ways=ways*(w+i)/i;
    return ways;
  }
  add('10',2,'Đường đi trên lưới',(r,d,n)=>{
    const w=r(1+d,5+d), h=r(1+d,4+d);
    const walk=(x,y)=>x&&y?walk(x-1,y)+walk(x,y-1):1;
    if(d===2){
      const u=r(1,w-1),v=r(1,h-1),blocked=(x,y)=>x===u&&y===v;
      const visit=(x,y)=>blocked(x,y)?0:x&&y?visit(x-1,y)+visit(x,y-1):1;
      const first=routes(u,v),last=routes(w-u,h-v);
      return [`${n} đi từ ô trên trái A tới ô dưới phải B của lưới ${h+1} hàng và ${w+1} cột. Mỗi bước sang phải hoặc xuống dưới một ô. Không đi qua ô X ở hàng ${v+1} từ trên, cột ${u+1} từ trái. Có mấy đường đi?`,
        routes(w,h)-first*last,`Cộng số cách đến từ trên và từ trái ở mỗi ô. Khi chưa loại X có ${routes(w,h)} đường. Trừ ${first} × ${last} đường qua X (từ A tới X rồi từ X đến B).`,
        ()=>visit(w,h),grid(w+1,h+1,(x,y)=>blocked(x,y)?'X':!x&&!y?'A':x===w&&y===h?'B':'',blocked),
        [routes(w,h),first*last,first+last,routes(w,h)-1]];
    }
    return [`${n} đi từ tâm ô A ở góc trên trái đến tâm ô B ở góc dưới phải của bảng ${h+1} hàng, ${w+1} cột. Mỗi bước sang ô bên phải hoặc xuống ô dưới. Có mấy đường đi?`,
      routes(w,h),`Trong ${w+h} bước chọn ${h} vị trí để đi xuống. Số cách là ${range(h).map(i=>w+h-i).join(' × ')} : (${range(h).map(i=>i+1).join(' × ')}).`,
      ()=>walk(w,h),grid(w+1,h+1,(x,y)=>!x&&!y?'A':x===w&&y===h?'B':'')];
  });
  add('10',1,'Lối ngắn qua vườn',(r,d,n)=>{
    const [a,b,c,e,f]=range(5).map(()=>r(2,9+d*8));
    const edges=[[0,1,a],[1,3,b],[0,2,c],[2,3,e],[1,2,f]];
    const points=[[24,80],[150,20],[150,140],[276,80]];
    const map=svg(300,160,edges.map(([i,j,v])=>{
      const [x,y]=points[i], [u,z]=points[j];
      return `<path d="M${x} ${y}L${u} ${z}"/>`+label((x+u)/2+ (i===1&&j===2?18:0),(y+z)/2+(i===2||j===2?15:-15),v);
    }).join('')+points.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="15" fill="white"/>`+label(x,y,'ABCD'[i])).join(''));
    const costs=[a+b,c+e,a+f+e,c+f+b];
    return [`Vườn trường có các lối hai chiều dài tính bằng mét gồm AB ${a}, BD ${b}, AC ${c}, CD ${e}, BC ${f}. Đường ngắn nhất để ${n} đi từ A đến D dài mấy mét?`,
      Math.min(...costs),`So sánh độ dài các đường ABD, ACD, ABCD và ACBD lần lượt là ${costs.join(', ')} m.`,
      ()=>{const dist=[0,Infinity,Infinity,Infinity];for(let i=0;i<3;i++)for(const [x,y,v] of edges){
        dist[x]=Math.min(dist[x],dist[y]+v);dist[y]=Math.min(dist[y],dist[x]+v);
      }return dist[3]},map];
  });
  add('10',6,'Nối các điểm quanh hồ',(r,d,n)=>{
    const costs=range(4+d).map(()=>r(2,10+d*5)), k=costs.length;
    const xy=i=>[125+93*Math.cos(2*Math.PI*i/k),125+93*Math.sin(2*Math.PI*i/k)];
    const ring=svg(250,250,costs.map((v,i)=>{
      const [x,y]=xy(i),[a,b]=xy(i+1);
      return `<path d="M${x} ${y}L${a} ${b}"/><circle cx="${x}" cy="${y}" r="4" fill="black"/>`+label(125+(x+a-250)*.36,125+(y+b-250)*.36,v);
    }).join(''));
    return [`${n} nối ${k} đèn quanh hồ bằng dây theo các cạnh của một vòng kín, độ dài lần lượt là ${costs.join(', ')} m. Chỉ cần mọi đèn nối được với nhau qua dây. Cần ít nhất mấy mét dây?`,
      sum(costs)-Math.max(...costs),`Bỏ một cạnh thì vẫn nối đủ, bỏ hai cạnh sẽ tách vòng. Bỏ cạnh dài nhất là ${Math.max(...costs)} m.`,
      ()=>Math.min(...range(k).map(i=>sum(costs.filter((_,j)=>j!==i)))),ring];
  });

  add('11',2,'Chọn màu trang trí',(r,d,n)=>{
    const a=r(3,6+d), b=r(2,4+d);
    return [`${n} có ${a} màu giấy và ${b} kiểu hoa. Mỗi tấm thiệp có nền và viền khác màu nhau, cùng chọn từ các màu giấy, và một kiểu hoa. Có mấy kiểu thiệp?`,
      a*(a-1)*b,`Có ${a} cách chọn nền, ${a-1} cách chọn viền và ${b} cách chọn hoa. Nhân ba số đó.`,
      ()=>range(a).flatMap(i=>range(a).filter(j=>j!==i).flatMap(()=>range(b))).length];
  });
  add('11',3,'Đổi thiệp theo cặp',(r,d,n)=>{
    const a=r(4,10+d*9);
    return [`Nhóm ${n} gồm ${a} bạn. Mỗi cặp bạn đổi thiệp với nhau đúng một lần. Có tất cả bao nhiêu lượt đổi thiệp?`,
      a*(a-1)/2,`Mỗi bạn gặp ${a-1} bạn khác. Nhân ${a} rồi chia 2 vì mỗi cặp được tính hai lần.`,
      ()=>sum(range(a).map(i=>count(a,j=>j>i)))];
  });
  add('11',5,'Hai câu lạc bộ',(r,d,n)=>{
    const a=r(3,8+d*3), b=r(2,7+d*2), c=r(1,5+d*2);
    if(d===2){
      const neither=r(2,6),total=a+b+c+neither;
      return [`Lớp ${n} có ${total} bạn. Có ${a+c} bạn thích cờ vua, ${b+c} bạn thích vẽ, ${neither} bạn không thích hoạt động nào trong hai hoạt động này. Có mấy bạn chỉ thích một trong hai?`,
        a+b,`Có ${total-neither} bạn thích ít nhất một hoạt động. Cộng hai nhóm rồi trừ ${total-neither} được ${c} bạn thích cả hai. Loại tiếp nhóm này.`,
        ()=>range(total).map(both=>[a+c-both,b+c-both,both]).filter(groups=>sum(groups)+neither===total).map(([x,y])=>x+y)[0],'',[a+b+c,a+b+2*c,total-neither-1,total]];
    }
    return [`Lớp ${n} có ${a+c} bạn thích cờ vua, ${b+c} bạn thích vẽ, ${c} bạn thích cả hai. Có mấy bạn thích ít nhất một trong hai hoạt động?`,
      (a+c)+(b+c)-c,`Cộng hai số bạn rồi trừ ${c} bạn được đếm hai lần.`,
      ()=>new Set([...range(a+c),...range(b+c).map(i=>a+i)]).size];
  });

  add('12',1,'Chu vi bậc thềm',(r,d,n)=>{
    const w=r(3,8+d), h=r(2,6+d), a=r(1,w-1), b=r(1,h-1);
    const inside=(x,y)=>x>=0&&x<w&&y>=0&&y<h&&(x<w-a||y>=b);
    return [`${n} tô một hình chữ nhật rộng ${w} ô, cao ${h} ô rồi bỏ phần góc trên phải rộng ${a} ô, cao ${b} ô. Mỗi ô vuông cạnh 1 cm. Chu vi phần tô còn lại là bao nhiêu cm?`,
      2*(w+h),`Hai cạnh bị mất ở góc được thay bằng hai đoạn dài bằng chúng. Chu vi vẫn là 2 × (${w} + ${h}).`,
      ()=>sum(range(w*h).map(i=>{
        const x=i%w,y=Math.floor(i/w);
        return inside(x,y)?[[1,0],[0,1],[-1,0],[0,-1]].filter(([u,v])=>!inside(x+u,y+v)).length:0;
      })),grid(w,h,()=>'',inside),[2,4,-2,-4].map(i=>2*(w+h)+i)];
  });
  add('12',2,'Diện tích khung ảnh',(r,d,n)=>{
    const w=r(4,6+d), h=r(4,6+d), k=d===2&&Math.min(w,h)>4?2:1;
    const border=(x,y)=>Math.min(x,y,w-x-1,h-y-1)<k;
    return [`${n} tô viền phía trong một bảng ${h} hàng, ${w} cột, mỗi ô vuông cạnh 1 cm. Viền rộng ${k} ô dọc cả bốn cạnh. Phần tô rộng bao nhiêu xăng-ti-mét vuông?`,
      w*h-(w-2*k)*(h-2*k),`Lấy diện tích cả bảng trừ phần giữa rộng ${w-2*k} ô, cao ${h-2*k} ô.`,
      ()=>count(w*h,i=>border(i%w,Math.floor(i/w))),grid(w,h,()=>'',border)];
  });
  add('12',4,'Cắt giấy thành ô vuông',(r,d,n)=>{
    const a=r(2,5+d), b=r(2,6+d), k=r(2,4+d);
    return [`${n} cắt hết tờ giấy ${a*k} cm × ${b*k} cm thành các hình vuông cạnh ${k} cm. Mỗi nhát cắt thẳng chỉ chia một mảnh thành hai, không xếp chồng. Cần mấy nhát cắt?`,
      a*b-1,`Có ${a*b} hình vuông. Từ một mảnh ban đầu, mỗi lần cắt tăng một mảnh.`,
      ()=>a-1+sum(range(a).map(()=>b-1))];
  });

  add('13',1,'Chồng khối theo tầng',(r,d,n)=>{
    const k=r(3+d,10+2*d);
    return [`${n} xếp ${k} tầng khối gỗ đặc. Tầng trên cùng có 1 khối, tầng thứ hai từ trên có 2 × 2 khối, cứ thế đến tầng dưới cùng có ${k} × ${k} khối. Có tất cả mấy khối?`,
      sum(range(k).map(i=>(i+1)**2)),`Cộng số khối từng tầng là ${range(k).map(i=>(i+1)**2).join(' + ')}.`,
      ()=>k*(k+1)*(2*k+1)/6];
  });
  add('13',2,'Nhìn kệ từ phía trước',(r,d,n)=>{
    const w=r(3,4+d), h=2+d, a=range(w*h).map(()=>r(1,4+d));
    const height=(x,y)=>a[y*w+x], peaks=range(w).map(x=>Math.max(...range(h).map(y=>height(x,y))));
    return [`${n} xếp các cột khối lập phương bằng nhau trên bảng. Chiều cao từng hàng từ trước ra sau là ${range(h).map(y=>a.slice(y*w,y*w+w).join(', ')).join(' / ')}. Nhìn thẳng từ phía trước (mép dưới hình), thấy bao nhiêu mặt vuông?`,
      sum(peaks),`Mỗi cột trên hình chiếu cao bằng chồng cao nhất theo chiều sâu. Cộng ${peaks.join(' + ')}.`,
      ()=>new Set(a.flatMap((v,i)=>range(v).map(z=>10*(i%w)+z))).size,grid(w,h,(x,y)=>height(x,h-1-y))];
  });
  add('13',4,'Sơn hai mặt',(r,d,n)=>{
    const k=r(3+d,10+2*d);
    if(d===2){
      return [`${n} ghép kín một khối lập phương lớn từ các khối nhỏ bằng nhau, mỗi cạnh có ${k} khối. Bạn sơn mặt trên và bốn mặt bên, để nguyên mặt đáy. Có mấy khối nhỏ được sơn đúng hai mặt?`,
        4*(k-2)+4*(k-1),`Trên bốn cạnh trên bỏ cả hai góc. Trên bốn cạnh đứng chỉ bỏ góc trên vì đáy không sơn. Cộng 4 × ${k-2} và 4 × ${k-1}.`,
        ()=>count(k**3,i=>{
          const x=i%k,y=Math.floor(i/k)%k,z=Math.floor(i/k**2);
          return [x===0,x===k-1,y===0,y===k-1,z===k-1].filter(Boolean).length===2;
        }),'',[8*(k-2),8*(k-1),12*(k-2),8*k]];
    }
    return [`${n} sơn cả sáu mặt ngoài một khối lập phương lớn ghép kín từ các khối nhỏ giống nhau, mỗi cạnh có ${k} khối. Có mấy khối nhỏ được sơn đúng hai mặt?`,
      12*(k-2),`Trên mỗi cạnh bỏ hai góc, còn ${k-2} khối. Có 12 cạnh.`,
      ()=>count(k**3,i=>[i%k,Math.floor(i/k)%k,Math.floor(i/k**2)].filter(x=>x===0||x===k-1).length===2)];
  });

  add('14',1,'Nước đi đầu tiên',(r,d,n)=>{
    const k=r(4,5+d), a=r(2,5+d*3), b=r(1,k), t=a*(k+1)+b;
    return [`Có ${t} viên sỏi. ${n} và bạn lần lượt lấy từ 1 đến ${k} viên mỗi lượt. Ai lấy viên cuối thì thắng. ${n} đi trước, cần lấy mấy viên đầu tiên để chắc thắng?`,
      t%(k+1),`Để lại ${a*(k+1)} viên, sau đó luôn lấy bù để mỗi cặp lượt có tổng ${k+1} viên.`,
      ()=>{const win=[false];for(let i=1;i<=t;i++)win[i]=win.slice(-k).includes(false);
        return range(k).map(i=>i+1).find(x=>!win[t-x])},'',range(k).map(i=>i+1)];
  });
  add('14',3,'Đổi phiếu lấy hoa',(r,d,n)=>{
    const k=r(3,5+d), t=r(12,30+d*35);
    return [`${n} có ${t} phiếu. Cứ ${k} phiếu đổi được một bông hoa kèm một phiếu mới có thể dùng tiếp. Bạn đổi được nhiều nhất mấy bông hoa?`,
      Math.floor((t-1)/(k-1)),`Mỗi lần đổi giảm ${k-1} phiếu và luôn còn ít nhất một phiếu. Lấy ${t-1} chia ${k-1}, lấy phần nguyên.`,
      ()=>{let p=t,x=0;while(p>=k){p=p-k+1;x++}return x}];
  });
  add('14',4,'Lật thẻ theo lượt',(r,d,n)=>{
    const t=r(10,20+d*20), a=r(2,5+d), b=a+r(1,4+d);
    return [`${n} đặt ${t} thẻ đánh số từ 1 đến ${t}, mặt trắng ở trên, mặt xanh ở dưới. Bạn lật một lần các thẻ có số chia hết cho ${a}, sau đó lật một lần các thẻ có số chia hết cho ${b}. Có mấy thẻ hiện mặt xanh?`,
      count(t,i=>((i+1)%a===0)!==((i+1)%b===0)),`Chỉ thẻ được lật một lần hiện màu xanh. Cộng ${Math.floor(t/a)} và ${Math.floor(t/b)}, trừ hai lần số bội chung (${count(t,i=>(i+1)%a===0&&(i+1)%b===0)}).`,
      ()=>{const arr=range(t+1).fill(false);for(const k of [a,b])for(let i=k;i<=t;i+=k)arr[i]=!arr[i];return arr.filter(Boolean).length}];
  });

  add('15',1,'Tìm bút màu trong túi',(r,d,n)=>{
    const a=r(4,9+d*3), b=r(2,8+d*3), c=r(2,7+d*3), k=r(1,a);
    return [`Túi có ${a} bút xanh, ${b} bút vàng và ${c} bút đỏ. Không nhìn và không trả lại bút, ${n} phải lấy ít nhất mấy bút để chắc chắn có ${k} bút xanh?`,
      b+c+k,`Xấu nhất là lấy hết ${b+c} bút màu khác trước, sau đó lấy ${k} bút xanh.`,
      ()=>1+Math.max(...range(k).flatMap(i=>range(b+1).flatMap(j=>range(c+1).map(l=>i+j+l))))];
  });
  add('15',2,'Chia sách vào ngăn',(r,d,n)=>{
    const k=r(3,6+d*2), t=r(15,40+d*40);
    return [`${n} xếp ${t} quyển sách vào ${k} ngăn, mỗi ngăn đều đủ rộng. Dù xếp thế nào cũng có một ngăn chứa ít nhất bao nhiêu quyển? Tìm số lớn nhất chắc chắn đúng.`,
      Math.ceil(t/k),`Chia đều nhất có thể. Lấy ${t} chia ${k}, nếu còn dư thì tăng thương nguyên thêm 1.`,
      ()=>range(t+1).find(x=>sum(range(k).map(()=>x))>=t)];
  });
  add('15',5,'Đoán số bằng câu hỏi',(r,d,n)=>{
    // Chọn đều các khoảng giữa hai lũy thừa của 2 để tránh thiên về số câu hỏi lớn.
    const lower=2**r(1+d,8+d), t=r(lower+1,2*lower);
    const depth=x=>x===1?0:1+Math.max(depth(Math.floor(x/2)),depth(Math.ceil(x/2)));
    return [`${n} nghĩ một số nguyên từ 1 đến ${t}. Mỗi câu hỏi chỉ được trả lời có hoặc không và luôn đúng sự thật. Cần chuẩn bị ít nhất mấy câu hỏi để chắc chắn xác định được số đó?`,
      Math.ceil(Math.log2(t)),`Mỗi câu hỏi chia đôi các khả năng. Cần nhân đôi từ 1 đến khi đạt ít nhất ${t}, tức ${2**Math.ceil(Math.log2(t))} khả năng.`,
      ()=>depth(t)];
  });

  function generate(index,seed,mucDo,phan,verify=false){
    const {topic,kind,build}=templates[index], d=levels.indexOf(mucDo), r=random(seed);
    if(d<0 || !['I','III'].includes(phan))throw Error('Mức độ hoặc phần không hợp lệ.');
    const [deBai,value,reason,check,figure='',hints=[]]=build(r,d,names[r(0,names.length-1)]);
    if(verify && check()!==value)throw Error(`Sai đáp án mẫu ${index+1}, hạt ${seed}: ${value} / ${check()}`);
    const answer=String(value), phuongAn={};
    let dapAn=answer;
    if(phan==='I'){
      const near=typeof value==='string'?[]:[1,-1,2,-2,3,-3,4].map(i=>value+i).filter(x=>x>0);
      const other=[...new Set([...shuffle(hints,r),...shuffle(near,r)].map(String))].filter(x=>x!==answer);
      // Ưu tiên một lựa chọn dài ít nhất bằng đáp án nếu có.
      if(other.slice(0,3).every(x=>x.length<answer.length)){
        const i=other.findIndex(x=>x.length>=answer.length);
        if(i>=3)other[2]=other[i];
      }
      const values=shuffle([answer,...other.slice(0,3)],r);
      values.forEach((v,i)=>phuongAn['ABCD'[i]]=v);
      dapAn='ABCD'[values.indexOf(answer)];
    }
    return {id:`M1S-${index+1}-${d}-${seed}-${phan}`,chuyenDe:topic,dangBai:kind,phan,mucDo,
      deBai,phuongAn,dapAn,loiGiai:`${reason} Kết quả là ${answer}.`,hinh:'',figure,
      nguon:'Sinh tự động · '+templates[index].title,trangThai:'Sẵn sàng'};
  }
  const namePattern=new RegExp('(^| )('+names.join('|')+')(?=[ ,.]|$)','g');
  const identity=q=>q.deBai.replace(namePattern,'$1…');
  return {templates,generate,identity};
})();
