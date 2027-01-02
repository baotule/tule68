const assert=require('node:assert/strict'),{chromium}=require('playwright');
const qrcode=require('../js/vendor/qrcode-generator.js');
require('./qr-transfer.js');
const data={format:'tht-a-bai-lam',version:1,roomId:'MA-TEST',examCode:'001',candidate:'QR01',started:100,finished:60000,reason:'submitted',authority:'client',studentName:'Học Sinh Mẫu',className:'5/1',answers:[{task:1,filename:'A.py',code:'print(42)'}]};
const browserPath=process.env.BROWSER_PATH;
(async()=>{
 const browser=await chromium.launch({executablePath:browserPath});
 try{
  const page=await browser.newPage({viewport:{width:820,height:1180}}),errors=[],outbound=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('https://**/*',r=>{outbound.push(r.request().url());return r.abort();});
  await page.addInitScript(()=>Object.defineProperty(window,'BarcodeDetector',{value:undefined,configurable:true}));
  await page.goto('http://127.0.0.1:8145/tht-a/');
  await page.click('#btnStartApp');await page.waitForFunction(()=>THTApp.state.currentExam);
  await page.click('[data-tab=grade]');
  assert(await page.isEnabled('#scanFiles'));assert(await page.isEnabled('#scanCamera'));
  async function image(raw,rotation=0,jpeg=false){
   const q=qrcode(0,'L');q.addData(raw);q.make();
   if(!jpeg&&!rotation)return {name:'QR.gif',mimeType:'image/gif',buffer:Buffer.from(q.createDataURL(4,16).split(',')[1],'base64')};
   const n=q.getModuleCount(),matrix=Array.from({length:n},(_,y)=>Array.from({length:n},(_,x)=>q.isDark(y,x)));
   const b64=await page.evaluate(({matrix,rotation,jpeg})=>{
    const n=matrix.length,s=5,w=Math.ceil((n+8)*s*1.45),c=document.createElement('canvas');c.width=c.height=w;
    const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,w,w);
    ctx.translate(w/2,w/2);ctx.rotate(rotation);ctx.translate(-n*s/2,-n*s/2);ctx.fillStyle='#121212';
    matrix.forEach((row,y)=>row.forEach((v,x)=>{if(v)ctx.fillRect(x*s,y*s,s,s);}));
    return c.toDataURL(jpeg?'image/jpeg':'image/png',.88).split(',')[1];
   },{matrix,rotation,jpeg});
   return {name:jpeg?'QR.jpg':'QR.png',mimeType:jpeg?'image/jpeg':'image/png',buffer:Buffer.from(b64,'base64')};
  }
  async function upload(files,id='#scanFiles'){
   await page.setInputFiles(id,files);
   await page.waitForFunction(()=>!document.querySelector('#scanFiles').disabled&&document.querySelector('#scanStatus').textContent.length>0,null,{timeout:20000});
   return await page.textContent('#scanStatus');
  }
  const raw=(await THTTransfer.encode(data))[0];
  assert.match(await upload(await image(raw)),/Đã nạp 1/);
  assert.match(await page.textContent('#batchTable'),/QR01.*Học Sinh Mẫu/);
  assert.match(await upload(await image(raw,Math.PI/2,true),'#scanCamera'),/đã được nạp/i);
  assert.equal(await page.locator('#batchTable tbody tr').count(),1);
  const multi=structuredClone(data);multi.candidate='QR02';multi.answers[0].code=Array.from({length:1700},(_,i)=>'print('+(i*137%10711)+')').join('\n');
  const parts=await THTTransfer.encode(multi);assert(parts.length>1);
  const last=await image(parts.at(-1),.17,true);
  assert.match(await upload(last),/Còn thiếu phần/);
  assert.equal(await page.locator('#batchTable tbody tr').count(),1);
  const wrong=parts[0].slice(0,-1)+(parts[0].endsWith('a')?'b':'a');
  assert.match(await upload(await image(wrong)),/sai mã kiểm tra/);
  const others=await Promise.all(parts.slice(0,-1).reverse().map((part,i)=>image(part,i%2?.35:Math.PI/2,true)));
  assert.match(await upload(others),/Đã nạp 1/);
  assert.doesNotMatch(await page.textContent('#scanStatus'),/Còn thiếu phần/);
  assert.equal(await page.locator('#batchTable tbody tr').count(),2);
  await page.getByRole('button',{name:'QR02',exact:true}).click();
  assert.equal(await page.locator('#batchDetailBody pre').textContent(),multi.answers[0].code);
  await page.locator('#batchDetail button').click();
  const junk=await page.evaluate(()=>{const c=document.createElement('canvas');c.width=c.height=200;return c.toDataURL().split(',')[1]});
  assert.match(await upload({name:'blank.png',mimeType:'image/png',buffer:Buffer.from(junk,'base64')}),/JSON/);
  assert.equal(await page.locator('#batchTable tbody tr').count(),2);
  // Fallback cả khi API có mặt nhưng detect() thất bại.
  await page.reload();await page.click('#btnStartApp');await page.click('[data-tab=grade]');
  await page.evaluate(()=>Object.defineProperty(window,'BarcodeDetector',{value:class{static async getSupportedFormats(){return ['qr_code']}async detect(){throw Error('không có bộ đọc') }},configurable:true}));
  assert.match(await upload(await image(raw,.35,true)),/Đã nạp 1/);
  assert.equal(await page.locator('#batchTable tbody tr').count(),1);
  assert.deepEqual(errors,[]);assert.deepEqual(outbound,[]);
  console.log('PASS QR fallback: GIF tự tạo, JPEG xoay qua nút chụp, trùng, '+parts.length+' phần đảo thứ tự/thiếu/sai checksum, toàn bộ mã đối chiếu, ảnh trắng, API lỗi, không mạng ngoài.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
