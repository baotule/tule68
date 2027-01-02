// QR chuyển cùng tệp JSON v1. Mã kiểm tra chỉ phát hiện lỗi truyền.
(function(root){
'use strict';
const encoder=new TextEncoder(),chunkSize=2700;
async function checksum(text){
 const digest=await crypto.subtle.digest('SHA-256',encoder.encode(text));
 return Array.from(new Uint8Array(digest).slice(0,12),n=>n.toString(16).padStart(2,'0')).join('');
}
async function encode(data){
 const stream=new Blob([JSON.stringify(data)]).stream().pipeThrough(new CompressionStream('gzip'));
 const bytes=new Uint8Array(await new Response(stream).arrayBuffer());
 const parts=[];
 for(let i=0;i<bytes.length;i+=4096)parts.push(String.fromCharCode(...bytes.subarray(i,i+4096)));
 const text=btoa(parts.join('')),id=await checksum(text),total=Math.ceil(text.length/chunkSize);
 if(total>16)throw Error('Hãy tải tệp JSON vì bài dài.');
 return Promise.all(Array.from({length:total},async(_,i)=>{
  const part=text.slice(i*chunkSize,(i+1)*chunkSize),body=['BA1',id,i+1,total,part].join(':');
  return body+':'+await checksum(body);
 }));
}
function collector(){
 const sets=new Map();
 return async raw=>{
  if(typeof raw!=='string'||raw.length>2800||!/^BA1:[a-f0-9]{24}:\d{1,2}:\d{1,2}:[A-Za-z0-9+/=]+:[a-f0-9]{24}$/.test(raw))throw Error('QR không phải bài làm Bảng A.');
  const [,id,num,size,part,check]=raw.split(':'),i=Number(num),total=Number(size);
  if(i<1||i>total||total>16||await checksum(raw.slice(0,-25))!==check)throw Error('QR sai mã kiểm tra.');
  if(!sets.has(id)){
   if(sets.size>=40)throw Error('Quá nhiều bài chưa đủ phần. Hãy dùng tệp JSON.');
   sets.set(id,new Array(total).fill(''));
  }
  const parts=sets.get(id);if(parts.length!==total)throw Error('Số phần không khớp.');
  parts[i-1]=part;
  const missing=parts.flatMap((v,k)=>v?[]:[k+1]);
  if(missing.length)return {missing};
  sets.delete(id);
  const text=parts.join('');
  if(await checksum(text)!==id)throw Error('Các phần QR không cùng bài.');
  const bytes=Uint8Array.from(atob(text),c=>c.charCodeAt(0));
  const reader=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')).getReader();
  const chunks=[];let sum=0;
  while(true){
   const {done,value}=await reader.read();if(done)break;
   if((sum+=value.length)>270000){await reader.cancel();throw Error('Bài vượt 270 KB.')}
   chunks.push(value);
  }
  const json=await new Blob(chunks).text();
  root.THTBatchFormat.parse(json);
  return {json};
 };
}
root.THTTransfer={encode,collector};
})(globalThis);
