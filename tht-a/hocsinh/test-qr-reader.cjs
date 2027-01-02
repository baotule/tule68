const assert=require('node:assert/strict'),qrcode=require('../js/vendor/qrcode-generator.js'),R=require('./qr-reader.js');
const raw='BA1:'+'a'.repeat(24)+':1:1:'+'A'.repeat(16)+':'+'b'.repeat(24);
function make(v,text=raw){const q=qrcode(v,'L');q.addData(text);q.make();return q;}
function matrix(q){const n=q.getModuleCount();return Array.from({length:n},(_,y)=>Uint8Array.from({length:n},(_,x)=>+q.isDark(y,x)));}
function render(q,scale,angle){const n=q.getModuleCount(),w=Math.ceil((n+8)*scale*1.5),d=new Uint8ClampedArray(w*w*4);d.fill(255);const cos=Math.cos(angle),sin=Math.sin(angle);
for(let y=0;y<w;y++)for(let x=0;x<w;x++){const u=Math.floor(((x-w/2)*cos+(y-w/2)*sin)/scale+n/2),v=Math.floor((-(x-w/2)*sin+(y-w/2)*cos)/scale+n/2);if(u>=0&&v>=0&&u<n&&v<n&&q.isDark(v,u)){let i=(y*w+x)*4;d[i]=d[i+1]=d[i+2]=0;}}
return {width:w,height:w,data:d};}
for(let v=4;v<=40;v++){const q=make(v),m=matrix(q);assert.equal(R.decodeMatrix(m),raw,'matrix version '+v);m[m.length-1][m.length-1]^=1;assert.equal(R.decodeMatrix(m),raw,'one bit damaged '+v);}
console.log('74 matrix tests passed (v4–40, undamaged and single bit damage)');
let failed=[];
for(const v of [4,10,20,30,40])for(const angle of [0,.17,.35,.7,Math.PI/2]){
 try{assert.equal(R.decodeImageData(render(make(v),4,angle)),raw);console.log('image pass',v,angle);}catch(e){failed.push([v,angle]);}
}
console.log('image errors',failed);
assert.equal(failed.length,0);
// Ảnh chụp tổng hợp với biến dạng phối cảnh nhẹ, không phải ảnh máy thật.
function perspective(q,scale,g,h){
 const n=q.getModuleCount(),w=Math.ceil((n+8)*scale*1.6),d=new Uint8ClampedArray(w*w*4);d.fill(255);
 const span=(n-7)*scale,off=(w-span)/2;
 // Tâm ba ô định vị cố định; phép chiếu thay đổi điểm đối diện.
 for(let y=0;y<w;y++)for(let x=0;x<w;x++){
  const X=(x-off)/span,Y=(y-off)/span;
  const a=1+g-g*X,b=-h*X,c=-g*Y,e=1+h-h*Y,det=a*e-b*c;
  const u=Math.floor((e*X-b*Y)/det*(n-7)+3.5),v=Math.floor((a*Y-c*X)/det*(n-7)+3.5);
  if(u>=0&&v>=0&&u<n&&v<n&&q.isDark(v,u)){const i=(y*w+x)*4;d[i]=d[i+1]=d[i+2]=12;}
 }
 return {width:w,height:w,data:d};
}
let perspectivePass=0;
for(const v of [5,10,20,30,40])for(const [g,h] of [[.025,.018],[-.025,.02]]) {
 const q=make(v),t=Date.now();
 try{assert.equal(R.decodeImageData(perspective(q,5,g,h)),raw);perspectivePass++;console.log('perspective pass',v,g,h,Date.now()-t);}
 catch(e){assert(v>=30,'Không đọc được phối cảnh nhẹ v'+v);assert.match(e.message,/Không đọc được QR Bảng A/);console.log('perspective safely rejected',v,g,h);}
}
console.log('perspective recovered',perspectivePass,'/10; remaining safely rejected');

let seed=9128;const rng=()=>seed=(Math.imul(seed,1664525)+1013904223)>>>0;
const letters='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
for(const size of [4,16,50,100,256,512,1000,1500,2000,2700]){
 const text='BA1:'+'a'.repeat(24)+':1:1:'+Array.from({length:size},()=>letters[(rng()>>>16)%64]).join('')+':'+'b'.repeat(24);
 const q=make(0,text),n=q.getModuleCount(),m=matrix(q);
 assert.equal(R.decodeMatrix(m),text);
 for(let i=0;i<3;i++)m[n-1-i][n-1]^=1;
 assert.equal(R.decodeMatrix(m),text);
 if(size===2700)for(const scale of [3,4,5])for(const angle of [0,.35,Math.PI/2])assert.equal(R.decodeImageData(render(q,scale,angle)),text);
}
const blank={width:100,height:100,data:new Uint8ClampedArray(100*100*4).fill(255)};
assert.throws(()=>R.decodeImageData(blank),/Không đọc được QR Bảng A/);
assert.throws(()=>R.decodeMatrix(matrix(make(4,'https://example.invalid/'))),/Không đọc được QR Bảng A/);
console.log('PASS 20 matrix cases (payload lengths 4–2700 + damage), 9 max-part images, 2 invalid cases.');
