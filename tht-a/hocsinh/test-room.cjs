'use strict';
const assert=require('node:assert/strict');
const test=require('node:test');
const R=require('./room.js');
const exam={title:'Đề bồi dưỡng',code:'001',generalRequirements:['Đọc stdin'],items:[
  {points:5,problem:{title:'Bài một',story:'Mô tả',filename:'bai1.*',solution:'PRIVATE',tests:[{input:'hidden',output:'hidden'}],examples:[{input:'1',output:'2'}]}}
]};
const options={id:'test-001',mode:'exam',minutes:35,starts:1800000000000};
const room=R.fromExam(exam,options);
test('chỉ lấy phần công khai; mã hóa link giữ tiếng Việt',()=>{
 assert.equal(room.tasks[0].filename,'bai1.py');
 assert(!JSON.stringify(room).includes('PRIVATE'));assert(!JSON.stringify(room).includes('hidden'));
 assert.deepEqual(R.decode(R.encode(room)),room);
 assert.throws(()=>R.parse('{'));
 assert.throws(()=>R.parse('x'.repeat(R.MAX+1)));
 assert.throws(()=>R.normalize({...room,minutes:0}));
});
test('hai máy vào chậm vẫn dùng cùng hạn nếu thầy đặt giờ mở',()=>{
 const start=options.starts, end=start+35*60000;
 assert.equal(R.clock(room,{},start-1).state,'waiting');
 assert.equal(R.clock(room,{started:start+12000},end-100).left,100);
 assert.equal(R.clock(room,{},end).state,'closed');
 assert.equal(R.clock(room,{closed:start+9000},start+10000).state,'closed');
});
test('offline từ lúc bắt đầu, luyện không có giới hạn',()=>{
 const offline={...room,starts:null};
 assert.equal(R.clock(offline,{},1234).state,'ready');
 assert.equal(R.clock(offline,{started:1234},1234+35*60000).state,'closed');
 assert.equal(R.clock({...offline,mode:'practice'},{started:1234},Date.now()).left,null);
});
