const assert=require('node:assert/strict');
global.THTBatchFormat=require('./batch-format.js');
require('./contest.js');require('./qr-transfer.js');
const room={id:'MA-Test',classes:['3','4/2','5/1']};
function row(candidate,className,score,finished){
 return {roomId:room.id,candidate,className,finished,report:[{score}]};
}
const rows=[row('A','3/1',10,1),row('A','3/1',5,2),row('B','4/2',9,1),row('C','5/1',9,1)];
const result=THTContest.rank(rows,room,'','last','count',[1,1,1,2]);
assert.deepEqual(result.map(x=>x.place),[1,1,3]);
assert.deepEqual(result.map(x=>x.award),['Nhất','Nhất','Ba']);
assert.equal(THTContest.rank(rows,room,'3','best','score',[10,9,8,7])[0].score,10);
(async()=>{
 const data={format:'tht-a-bai-lam',version:1,roomId:room.id,examCode:'001',candidate:'A',started:1,finished:2,reason:'submitted',className:'5/1',studentName:'Bạn Mẫu',answers:[{task:1,filename:'A.py',code:'print(42)'}]};
 const read=THTTransfer.collector(),parts=await THTTransfer.encode(data);
 assert.equal(parts.length,1);
 assert.deepEqual(JSON.parse((await read(parts[0])).json),data);
 data.answers[0].code=Array.from({length:1700},(_,i)=>'print('+(i*137%10711)+')').join('\n');
 const many=await THTTransfer.encode(data);assert(many.length>1);
 const last=many.at(-1);assert((await read(last)).missing.includes(1));assert((await read(last)).missing.includes(1));
 await assert.rejects(read(last.slice(0,-1)+(last.endsWith('0')?'1':'0')));
 for(const part of many){
  const qr=require('../js/vendor/qrcode-generator.js')(0,'L');qr.addData(part);qr.make();assert(qr.getModuleCount()<=177);
 }
 let final;for(const part of many.slice(0,-1).reverse())final=await read(part);
 assert.deepEqual(JSON.parse(final.json),data);
 console.log('Đạt 3 lớp, đồng điểm, trùng, QR đơn và '+many.length+' phần, thiếu, đảo thứ tự, sai mã kiểm tra');
})();
