'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
global.window = global;
require('./data/bank.js');
require('./data/generators.js');

const {generate,templates} = M1_GENERATORS;
const topics = Object.keys(M1_TOPICS).sort();
const levels = ['Cơ bản','Khá','Nâng cao'];
const weekdays = ['thứ Hai','thứ Ba','thứ Tư','thứ Năm','thứ Sáu','thứ Bảy','Chủ nhật'];
const runs = 200;
const examples = [];
const diversity = [];
const expanded = new Set([23,28,34,37,39,45]);
const groupSize = 20;
let total = 0, figures = 0;

assert.equal(topics.length,15);
assert.equal(new Set(templates.map(t=>t.title)).size,templates.length);
function checkAnswer(s) {
  if(weekdays.includes(s))return;
  assert.match(s,/^(0|[1-9]\d{0,5})$/);
  assert(Number.isSafeInteger(+s) && +s>=0);
}
for(const [i,t] of templates.entries()){
  assert(M1_TOPICS[t.topic].slice(1).includes(t.kind));
  const answers=new Set(), positions=new Set(), texts=new Set();
  const minimums=[];
  let longest=0;
  for(const [d,level] of levels.entries()){
    const group=new Set();
    let minimum=groupSize;
    for(let j=1;j<=runs;j++){
      const seed=d*runs+j;
      const q=generate(i,seed,level,'I',true);
      const short=generate(i,seed,level,'III',true);
      if(i+1===3){
        const [a,b]=[...short.dapAn].map(Number);
        assert(q.loiGiai.startsWith(`Hiệu hai chữ số là ${9*(a-b)} : 9 = ${a-b}. Từ tổng và hiệu tìm được hàng chục là ${a}, hàng đơn vị là ${b}.`));
      }
      if(i+1===13){
        assert.doesNotMatch(q.deBai,/giờ 0 phút/);
        const times=[...q.deBai.matchAll(/lúc (\d+) giờ(?: (\d+) phút)?/g)];
        assert.equal(times.length,2);
        const [start,end]=times.map(([,h,m])=>60*Number(h)+Number(m||0));
        assert.equal(end-start,Number(short.dapAn));
      }
      if(expanded.has(i+1)){
        group.add(short.dapAn);
        if(j%groupSize===0){
          assert(group.size>=6,`${t.title} · ${level} · hạt ${seed-groupSize+1}–${seed} chỉ có ${group.size} đáp án`);
          minimum=Math.min(minimum,group.size);
          group.clear();
        }
      }
      const opts=Object.values(q.phuongAn);
      assert.deepEqual(Object.keys(q.phuongAn),['A','B','C','D']);
      assert.equal(new Set(opts).size,4);
      opts.forEach(checkAnswer);
      assert.equal(q.phuongAn[q.dapAn],short.dapAn);
      assert.equal(short.dapAn.length<=8,true);
      assert.deepEqual(short.phuongAn,{});
      assert.equal(q.deBai,short.deBai);
      assert.equal(q.figure,short.figure);
      assert.equal(q.mucDo,level);
      assert.equal(q.chuyenDe,t.topic);
      assert(q.deBai.length>20 && q.loiGiai.length>15);
      assert(!M1_BANK.some(x=>x.deBai===q.deBai));
      assert.doesNotMatch([q.deBai,q.loiGiai,q.figure,...opts].join(' '),
        /NaN|undefined|Infinity|\bnull\b|(?:^|\s)[−-]\d|game|hot|đập|lậu|ném|trộm|bắn/iu);
      if(q.figure){
        assert.match(q.figure,/^<svg .*<\/svg>$/);
        assert.doesNotMatch(q.figure,/script|href|onload/i);
        figures++;
      }
      if(opts.filter(s=>s.length>=short.dapAn.length).length===1)longest++;
      texts.add(q.deBai);
      answers.add(short.dapAn);
      positions.add(q.dapAn);
      total++;
    }
    minimums.push(minimum);
  }
  if(expanded.has(i+1))diversity.push(`| ${i+1} | ${t.title} | ${minimums.join(' | ')} |`);
  assert(answers.size>=3 && texts.size>=runs/2 && positions.size===4 && longest<runs*levels.length,t.title);
  const example=generate(i,i+1,'Cơ bản','III',true);
  examples.push(`| ${i+1} | ${t.topic} · ${t.title} | ${example.deBai} | ${example.dapAn} |`);
}

const rows=topics.map(k=>{
  const n=templates.filter(t=>t.topic===k).length;
  assert(n>=3);
  return `| ${k} | ${M1_TOPICS[k][0]} | ${n} | ${n*levels.length*runs} |`;
});
const report=`# Kiểm tra bộ sinh đề M1

Chạy \`node tht-m1/test-generators.cjs\` từ thư mục gốc để kiểm tra và tạo lại báo cáo.

**Đạt ${total}/${total} trường hợp** với ${templates.length} mẫu. Mỗi mẫu dùng ${runs} hạt giống khác nhau cho từng mức Cơ bản, Khá và Nâng cao. Mỗi trường hợp sinh cả Phần I và Phần II, tổng cộng ${total*2} lượt sinh. Có ${figures} trường hợp kèm hình SVG.

Mỗi mẫu đối chiếu kết quả với một cách tính thứ hai trong hàm kiểm tra, chẳng hạn thử từng cách ghép thẻ, tính ngược hoặc duyệt các đường đi. Script kiểm tra bốn lựa chọn phân biệt, vị trí đáp án, sự khớp nhau giữa hai phần, độ dài câu trả lời và miền giá trị (số nguyên không âm tối đa sáu chữ số hoặc tên ngày trong tuần). Script cũng kiểm tra lỗi dữ liệu, từ ngữ cần tránh và câu trùng nguyên văn với kho gốc. Các phép kiểm tự động không đánh giá được toàn bộ sắc thái tiếng Việt hay độ khó sư phạm.

## Phân bố theo chuyên đề

| Mã | Chuyên đề | Số mẫu | Trường hợp đạt |
|---|---|---:|---:|
${rows.join('\n')}

## Độ đa dạng của sáu mẫu đã mở rộng

Mỗi ô là **số đáp án khác nhau thấp nhất** trong ${runs/groupSize} nhóm, mỗi nhóm ${groupSize} hạt giống liên tiếp, không chồng lặp. Các mức lần lượt dùng hạt 1–200, 201–400 và 401–600. Cả ${diversity.length*levels.length*runs/groupSize} nhóm đều đạt ít nhất 6 đáp án khác nhau. Phép kiểm đếm giá trị đáp án, không đếm chữ cái A–D.

| STT | Mẫu | Cơ bản | Khá | Nâng cao |
|---:|---|---:|---:|---:|
${diversity.join('\n')}

## Ví dụ từng mẫu

Ví dụ dùng mức Cơ bản, Phần II và hạt giống bằng số thứ tự. Có thể xem hình và thử cả hai phần trong trang **Xem trước mẫu sinh**.

| STT | Mẫu | Đề bài | Đáp án |
|---:|---|---|---|
${examples.join('\n')}
`;
fs.writeFileSync(path.join(__dirname,'BAO_CAO_SINH_DE.md'),report);
console.log(`${templates.length} mẫu, ${total} trường hợp đạt, ${figures} hình.`);
