'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const context = vm.createContext({Intl, console});
for (const file of ['data/bank.js','js/export.js','js/exam-120-paper.js']) {
  vm.runInContext(fs.readFileSync(path.join(__dirname,file),'utf8'),context);
}
const school = 'Trường Tiểu học Huỳnh Ngọc Huệ';
const names = [undefined, '', 'Trường Tiểu học Sao Mai & Bạn'];
const year = '2028-2029';
const check = (html, exam, unit) => {
  const plain = s => s.replace(/<[^>]+>/g,'').replace(/&amp;/g,'&');
  const section = html.match(/class="ep-top-left">([\s\S]*?)<div class="ep-top-line"/);
  assert.ok(section,exam.code);
  const lines = Array.from(section[1].matchAll(/<b>(.*?)<\/b>/g), m=>plain(m[1]));
  const expected = [unit === undefined ? school : unit,'Hội thi Tin học trẻ','NĂM HỌC '+year].filter(Boolean).map(line=>line.toLocaleUpperCase('vi-VN'));
  assert.deepEqual(lines,expected,exam.code);
  const meta = html.match(/class="ep-exam-sub">([\s\S]*?)<\/div>/);
  assert.ok(meta,exam.code);
  assert.equal(plain(meta[1]),'Mã đề: '+exam.code+' · Chủ đề: '+(exam.track||exam.topic));
  assert.match(html,/class="ep-exam-title">ĐỀ THI TIN HỌC TRẺ/);
  if (unit !== undefined) {
    const footer = html.match(/class="ep-foot-note">([\s\S]*?)<\/div>/);
    assert.ok(!footer || !plain(footer[1]).includes(school),exam.code);
  }
};
(async()=>{
  const short = context.D1_BANK;
  assert.equal(short.length,750);
  for (const exam of short) for (const unit of names) {
    check(context.D1Export.renderExamPaperHtml({...exam,year,unitName:unit}),exam,unit);
  }
  const datadir = path.join(__dirname,'../tht-d1-120/data');
  const long = fs.readdirSync(datadir).filter(f=>/^exams_.*\.json$/.test(f))
    .flatMap(f=>JSON.parse(fs.readFileSync(path.join(datadir,f),'utf8')));
  assert.equal(long.length,1250);
  for (const exam of long) for (const unit of names) {
    const sheet={innerHTML:'',querySelectorAll:()=>[]};
    await context.D1Paper120.render({...exam,year,unitName:unit},sheet);
    check(sheet.innerHTML,exam,unit);
  }
  console.log('PASS: 2,000 exam headers × 3 unit modes, title, metadata, and footer.');
})().catch(e=>{console.error(e);process.exitCode=1;});
