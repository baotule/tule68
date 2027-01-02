// Bộ đọc QR nội bộ, chỉ nhận kiểu byte, mức L do Bảng A tạo.
// Bảng tọa độ và khối chuẩn QR đối chiếu với qrcode-generator hiện có (MIT).
(function(root){
'use strict';
const align=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]];
const specs=[[1,26,19],[1,44,34],[1,70,55],[1,100,80],[1,134,108],[2,86,68],[2,98,78],[2,121,97],[2,146,116],[2,86,68,2,87,69],[4,101,81],[2,116,92,2,117,93],[4,133,107],[3,145,115,1,146,116],[5,109,87,1,110,88],[5,122,98,1,123,99],[1,135,107,5,136,108],[5,150,120,1,151,121],[3,141,113,4,142,114],[3,135,107,5,136,108],[4,144,116,4,145,117],[2,139,111,7,140,112],[4,151,121,5,152,122],[6,147,117,4,148,118],[8,132,106,4,133,107],[10,142,114,2,143,115],[8,152,122,4,153,123],[3,147,117,10,148,118],[7,146,116,7,147,117],[5,145,115,10,146,116],[13,145,115,3,146,116],[17,145,115],[17,145,115,1,146,116],[13,145,115,6,146,116],[12,151,121,7,152,122],[6,151,121,14,152,122],[17,152,122,4,153,123],[4,152,122,18,153,123],[20,147,117,4,148,118],[19,148,118,6,149,119]];
const fail=()=>{throw Error('Không đọc được QR Bảng A. Hãy chụp thẳng, đủ bốn góc, rõ nét hoặc chọn tệp JSON.');};
const pop=x=>{let n=0;while(x){x&=x-1;n++;}return n;};
function bch(data,shift,poly){
 let n=data<<shift;for(let i=31-Math.clz32(n);i>=shift;i--)if(n&(1<<i))n^=poly<<(i-shift);
 return (data<<shift)|n;
}
function masked(m,y,x){
 switch(m){
 case 0:return (x+y)%2===0;case 1:return y%2===0;case 2:return x%3===0;
 case 3:return (x+y)%3===0;case 4:return (Math.floor(y/2)+Math.floor(x/3))%2===0;
 case 5:return x*y%2+x*y%3===0;case 6:return (x*y%2+x*y%3)%2===0;
 case 7:return ((x+y)%2+x*y%3)%2===0;
 }
}
const exp=new Uint8Array(512),log=new Uint8Array(256);
for(let i=0,x=1;i<255;i++){exp[i]=x;log[x]=i;x<<=1;if(x&256)x^=0x11d;}
for(let i=255;i<512;i++)exp[i]=exp[i-255];
const mul=(a,b)=>a&&b?exp[log[a]+log[b]]:0;
const div=(a,b)=>{if(!b)fail();return a?exp[log[a]+255-log[b]]:0;};
function syndromes(a,n){return Array.from({length:n},(_,i)=>a.reduce((v,c)=>mul(v,exp[i])^c,0));}
// Berlekamp–Massey, rồi giải hệ Vandermonde tại các vị trí lỗi.
function repair(a,ec){
 const s=syndromes(a,ec);if(s.every(v=>!v))return;
 let c=[1],b=[1],L=0,dist=1,last=1;
 for(let k=0;k<ec;k++){
  let d=s[k];for(let j=1;j<=L;j++)d^=mul(c[j]||0,s[k-j]);
  if(!d){dist++;continue;}
  const old=c.slice(),scale=div(d,last);
  for(let j=0;j<b.length;j++)c[j+dist]=(c[j+dist]||0)^mul(scale,b[j]);
  if(2*L<=k){L=k+1-L;b=old;last=d;dist=1;}else dist++;
 }
 if(!L||2*L>ec)fail();
 const locations=[],powers=[];
 for(let j=0;j<a.length;j++){
  const p=a.length-1-j,x=exp[255-p];let v=0;
  for(let i=L;i>=0;i--)v=mul(v,x)^(c[i]||0);
  if(!v){locations.push(j);powers.push(p);}
 }
 if(locations.length!==L)fail();
 const matrix=Array.from({length:L},(_,r)=>[...powers.map(p=>exp[(p*r)%255]),s[r]]);
 for(let i=0;i<L;i++){
  const k=matrix.findIndex((row,j)=>j>=i&&row[i]);if(k<0)fail();
  [matrix[i],matrix[k]]=[matrix[k],matrix[i]];
  const p=matrix[i][i];for(let j=i;j<=L;j++)matrix[i][j]=div(matrix[i][j],p);
  for(let r=0;r<L;r++)if(r!==i){
   const f=matrix[r][i];for(let j=i;j<=L;j++)matrix[r][j]^=mul(f,matrix[i][j]);
  }
 }
 locations.forEach((p,i)=>a[p]^=matrix[i][L]);
 if(syndromes(a,ec).some(Boolean))fail();
}
function decodeMatrix(mat){
 const n=mat.length,v=(n-17)/4;if(!Number.isInteger(v)||v<1||v>40||mat.some(row=>row.length!==n))fail();
 let a=0,b=0;
 for(let i=0;i<15;i++){
  a|=mat[i<6?i:i<8?i+1:n-15+i][8]<<i;
  b|=mat[8][i<8?n-i-1:i===8?7:14-i]<<i;
 }
 const formats=Array.from({length:8},(_,m)=>({m,d:Math.min(pop(a^(bch(8|m,10,0x537)^0x5412)),pop(b^(bch(8|m,10,0x537)^0x5412)))})).sort((x,y)=>x.d-y.d);
 if(formats[0].d>3||formats[0].d===formats[1].d)fail();
 if(v>=7){
  let va=0,vb=0;for(let i=0;i<18;i++){va|=mat[Math.floor(i/3)][n-11+i%3]<<i;vb|=mat[n-11+i%3][Math.floor(i/3)]<<i;}
  const expected=bch(v,12,0x1f25);if(Math.min(pop(va^expected),pop(vb^expected))>3)fail();
 }
 const occupied=Array.from({length:n},()=>new Uint8Array(n));
 const rect=(x,y,w,h)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(j>=0&&j<n&&i>=0&&i<n)occupied[j][i]=1;};
 rect(0,0,9,9);rect(n-8,0,8,9);rect(0,n-8,9,8);
 for(const y of align[v-1])for(const x of align[v-1])if(!occupied[y][x])rect(x-2,y-2,5,5);
 rect(6,0,1,n);rect(0,6,n,1);if(v>=7){rect(n-11,0,3,6);rect(0,n-11,6,3);}
 const blocks=[],row=specs[v-1];for(let i=0;i<row.length;i+=3)for(let j=0;j<row[i];j++)blocks.push({data:row[i+2],bytes:new Uint8Array(row[i+1])});
 const count=blocks.reduce((sum,b)=>sum+b.bytes.length,0),bytes=[];let byte=0,k=0,up=true;
 for(let x=n-1;x>0;x-=2){
  if(x===6)x--;
  for(let j=0;j<n;j++){
   const y=up?n-1-j:j;
   for(let z=x;z>=x-1;z--)if(!occupied[y][z]){
    byte=(byte<<1)|(mat[y][z]^Number(masked(formats[0].m,y,z)));if(++k===8){bytes.push(byte);byte=0;k=0;}
   }
  }
  up=!up;
 }
 if(bytes.length!==count)fail();
 let cursor=0;
 for(let i=0;i<Math.max(...blocks.map(b=>b.data));i++)for(const b of blocks)if(i<b.data)b.bytes[i]=bytes[cursor++];
 for(let i=0;i<Math.max(...blocks.map(b=>b.bytes.length-b.data));i++)for(const b of blocks)if(i<b.bytes.length-b.data)b.bytes[b.data+i]=bytes[cursor++];
 const data=[];for(const b of blocks){repair(b.bytes,b.bytes.length-b.data);data.push(...b.bytes.subarray(0,b.data));}
 let bit=0;const take=n=>{if(bit+n>data.length*8)fail();let x=0;while(n--){x=(x<<1)|((data[bit>>3]>>(7-(bit++&7)))&1);}return x;};
 if(take(4)!==4)fail();const length=take(v<10?8:16);if(length<50||length>2800)fail();
 let out='';for(let i=0;i<length;i++)out+=String.fromCharCode(take(8));
 if(!/^BA1:[a-f0-9]{24}:\d{1,2}:\d{1,2}:[A-Za-z0-9+/=]+:[a-f0-9]{24}$/.test(out))fail();
 return out;
}
function binarize(image){
 const {width:w,height:h,data}=image;
 if(w<40||h<40||w*h>3600000||data.length!==w*h*4)fail();
 const gray=new Uint8Array(w*h),hist=new Uint32Array(256);
 for(let i=0,j=0;i<gray.length;i++,j+=4){const a=data[j+3]/255;gray[i]=Math.round(255*(1-a)+a*(.299*data[j]+.587*data[j+1]+.114*data[j+2]));hist[gray[i]]++;}
 let sum=0;for(let i=0;i<256;i++)sum+=i*hist[i];
 let best=0,threshold=128,lo=0,num=0;for(let i=0;i<255;i++){num+=hist[i];lo+=i*hist[i];if(!num||num===gray.length)continue;
  const variance=num*(gray.length-num)*(lo/num-(sum-lo)/(gray.length-num))**2;
  if(variance>best){best=variance;threshold=i;}
 }
 if(best===0)fail();
 return {w,h,at:(x,y)=>{x=Math.round(x);y=Math.round(y);return x>=0&&y>=0&&x<w&&y<h?Number(gray[y*w+x]<=threshold):0;}};
}
function finderCenters(img){
 const {w,h,at}=img,found=[];
 function check(a){
  const m=a.reduce((s,x)=>s+x,0)/7;
  return m>=1.15&&a.every((x,i)=>Math.abs(x-m*(i===2?3:1))<=m*(i===2?1.25:.75))?m:0;
 }
 // Đối chiếu trục dọc ở tâm mẫu ngang 1:1:3:1:1.
 function vertical(x,y,m){
  if(!at(x,y))return null;
  const counts=[0,0,1,0,0];let y0=y-1,y1=y+1;
  while(y0>=0&&at(x,y0)&&counts[2]<6*m){counts[2]++;y0--;}
  while(y1<h&&at(x,y1)&&counts[2]<6*m){counts[2]++;y1++;}
  const center=(y0+y1)/2;
  for(let i=1;i>=0;i--)while(y0>=0&&at(x,y0)===Number(i===0)&&counts[i]<4*m){counts[i]++;y0--;}
  for(let i=3;i<=4;i++)while(y1<h&&at(x,y1)===Number(i===4)&&counts[i]<4*m){counts[i]++;y1++;}
  const mm=check(counts);return mm&&Math.abs(mm-m)<m*.8?{y:center,m:(m+mm)/2}:null;
 }
 for(let y=0;y<h;y+=Math.max(1,Math.floor(h/1000))){
  const runs=[];let val=0,start=0;
  for(let x=0;x<=w;x++){
   const black=x<w?at(x,y):0;
   if(black===val)continue;
   runs.push({val,len:x-start,start});if(runs.length>5)runs.shift();
   val=black;start=x;
   if(runs.length!==5||runs[0].val!==1)continue;
   const m=check(runs.map(r=>r.len));if(!m)continue;
   const cx=runs[2].start+(runs[2].len-1)/2,v=vertical(Math.round(cx),y,m);if(!v)continue;
   const near=found.find(f=>Math.hypot(f.x-cx,f.y-v.y)<Math.max(f.m,v.m)*2.4&&Math.abs(f.m-v.m)<Math.max(f.m,v.m)*.8);
   if(near){const count=++near.count;near.x+=(cx-near.x)/count;near.y+=(v.y-near.y)/count;near.m+=(v.m-near.m)/count;}
   else if(found.length<500)found.push({x:cx,y:v.y,m:v.m,count:1});
  }
 }
 return found.filter(f=>f.count>=2).sort((a,b)=>b.count-a.count).slice(0,18);
}
// Bốn điểm chuẩn (ba ô định vị và tâm ô căn chỉnh cuối), hiệu chỉnh phối cảnh nhẹ.
// Tìm tâm bằng 25 mẫu đen/trắng; luôn giải mã và kiểm Reed–Solomon trước khi nhận.
function project(a,b,c,p,k){
 const x1=b.x-a.x,y1=b.y-a.y,x2=c.x-a.x,y2=c.y-a.y;
 const a11=k*(b.x-p.x),a12=k*(c.x-p.x),a21=k*(b.y-p.y),a22=k*(c.y-p.y);
 const rx=p.x-a.x-k*(x1+x2),ry=p.y-a.y-k*(y1+y2),det=a11*a22-a12*a21;
 if(Math.abs(det)<1e-7)return null;
 const g=(rx*a22-ry*a12)/det,h=(a11*ry-a21*rx)/det;
 if(Math.abs(g)>.35||Math.abs(h)>.35)return null;
 return (x,y)=>{
  const den=1+g*x+h*y;
  return {x:(a.x+(b.x*(1+g)-a.x)*x+(c.x*(1+h)-a.x)*y)/den,
          y:(a.y+(b.y*(1+g)-a.y)*x+(c.y*(1+h)-a.y)*y)/den};
 };
}
function alignmentCandidates(binary,a,dx,dy,size){
 if(size<25)return [];
 const k=size-10,cx=a.x+k*(dx.x+dy.x),cy=a.y+k*(dx.y+dy.y);
 const m=(Math.hypot(dx.x,dx.y)+Math.hypot(dy.x,dy.y))/2;
 const radius=Math.min(36*m,Math.max(4*m,size*m*.11)),step=Math.max(1,Math.floor(m/2));
 const candidates=[];
 for(let y=Math.round(cy-radius);y<=cy+radius;y+=step)for(let x=Math.round(cx-radius);x<=cx+radius;x+=step){
  if(!binary.at(x,y))continue;
  let err=0;
  for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){
   const want=Number(Math.abs(i)===2||Math.abs(j)===2||(!i&&!j));
   err+=binary.at(x+i*dx.x+j*dy.x,y+i*dx.y+j*dy.y)!==want;
  }
  if(err>3)continue;
  const distance=Math.hypot(x-cx,y-cy);
  candidates.push({x,y,score:err+distance/(radius+1)*.9});
 }
 candidates.sort((x,y)=>x.score-y.score);
 const result=[];for(const p of candidates){if(!result.some(q=>Math.hypot(p.x-q.x,p.y-q.y)<m*2))result.push(p);if(result.length>=6)break;}
 return result;
}
function decodeImageData(image){
 const binary=binarize(image),points=finderCenters(binary),candidates=[];
 const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 for(const a of points)for(const b of points)for(const c of points){
  if(a===b||a===c||b===c)continue;
  const u={x:b.x-a.x,y:b.y-a.y},v={x:c.x-a.x,y:c.y-a.y};
  const cross=u.x*v.y-u.y*v.x;if(cross<=0)continue;
  const d1=dist(a,b),d2=dist(a,c),ratio=d1/d2,cos=Math.abs(u.x*v.x+u.y*v.y)/(d1*d2);
  if(cos>.33||ratio<.65||ratio>1.54||Math.min(d1,d2)<12*Math.min(a.m,b.m,c.m))continue;
  // Mẫu xoay có bề rộng quét lớn hơn kích cỡ module vuông: nhân cos góc.
  const scale=(Math.max(Math.abs(u.x),Math.abs(u.y))/d1+Math.max(Math.abs(v.x),Math.abs(v.y))/d2)/2;
  const est=(d1+d2)/(2*(a.m+b.m+c.m)/3*scale)+7;
  const version=Math.round((est-17)/4);
  if(version<0||version>42)continue;
  candidates.push({a,b,c,u,v,version,score:cos+Math.abs(Math.log(ratio))-.015*Math.min(a.count,b.count,c.count)});
 }
 candidates.sort((a,b)=>a.score-b.score);
 for(const {a,u,v,version} of candidates.slice(0,12)){
  for(const dv of [0,-1,1,-2,2,-3,3]){
   const size=17+4*(version+dv);if(size<21||size>177)continue;
   const dx={x:u.x/(size-7),y:u.y/(size-7)},dy={x:v.x/(size-7),y:v.y/(size-7)};
   const sample=(x,y)=>binary.at(a.x+(x-3)*dx.x+(y-3)*dy.x,a.y+(x-3)*dx.y+(y-3)*dy.y);
   function attempt(read){
    let errors=0;for(let i=8;i<size-8;i++){errors+=read(i,6)!==Number(i%2===0);errors+=read(6,i)!==Number(i%2===0);}
    if(errors>Math.max(2,(size-16)*.25))return null;
    const mat=Array.from({length:size},(_,y)=>Uint8Array.from({length:size},(_,x)=>read(x,y)));
    try{return decodeMatrix(mat);}catch{return null;}
   }
   const straight=attempt(sample);if(straight)return straight;
   // Không thử hiệu chỉnh trên mẫu không giống mã QR: giới hạn CPU của ảnh nhiễu.
   let pre=0;for(let i=8;i<size-8;i++){pre+=sample(i,6)!==Number(i%2===0);pre+=sample(6,i)!==Number(i%2===0);}
   if(pre>(size-16)*.9)continue;
   for(const p of alignmentCandidates(binary,a,dx,dy,size)){
    const transform=project(a,{x:a.x+u.x,y:a.y+u.y},{x:a.x+v.x,y:a.y+v.y},p,(size-10)/(size-7));if(!transform)continue;
    const adjusted=attempt((x,y)=>{const t=transform((x-3)/(size-7),(y-3)/(size-7));return binary.at(t.x,t.y);});
    if(adjusted)return adjusted;
   }
  }
 }
 return fail();
}
async function readFile(file){
 if(!file||file.size>24*1024*1024)throw Error('Ảnh quá lớn. Hãy cắt lấy riêng mã QR hoặc dùng JSON.');
 let img,url;
 try{
  if(typeof root.createImageBitmap==='function')try{img=await root.createImageBitmap(file);}catch{}
  if(!img){
   url=URL.createObjectURL(file);img=new Image();
   await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=reject;img.src=url;});
  }
  const w=img.width,h=img.height;
  if(!w||!h)fail();
  const scale=Math.min(1,1800/Math.max(w,h)),canvas=document.createElement('canvas');
  canvas.width=Math.max(1,Math.round(w*scale));canvas.height=Math.max(1,Math.round(h*scale));
  const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
  return decodeImageData(ctx.getImageData(0,0,canvas.width,canvas.height));
 }finally{img?.close?.();if(url)URL.revokeObjectURL(url);}
}
root.THTQRReader={decodeMatrix,decodeImageData,readFile};
if(typeof module==='object'&&module.exports)module.exports=root.THTQRReader;
})(globalThis);
