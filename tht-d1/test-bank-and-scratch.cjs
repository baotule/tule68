'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const read = (file) => fs.readFileSync(path.join(__dirname, file), 'utf8');

// 1. Kiểm tra tính ngoại tuyến & nhẹ cho máy phòng Tin (không CDN, không blur, không backdrop-filter)
const html = read('index.html');
const css = read('css/app.css');
assert.ok(!/https?:\/\//i.test(html), 'index.html không được tải tài nguyên từ mạng');
assert.ok(!/https?:\/\//i.test(css), 'css/app.css không được tải tài nguyên từ mạng');
assert.ok(!/backdrop-filter/i.test(css), 'css/app.css không dùng backdrop-filter');
assert.ok(!/blur\s*\(/i.test(css), 'css/app.css không dùng blur()');
assert.ok(html.includes('assets/thay-giao-d1.svg'), 'Màn hình chào phải dùng linh vật thầy giáo tự vẽ');
assert.ok(!html.includes('scratch-cat.svg'), 'Không dùng mèo Scratch làm linh vật trên màn hình chào');
assert.ok(html.includes('Giấy phép và ghi công'), 'Thiếu mục Giấy phép và ghi công');
assert.ok(html.includes('© 2026 Lê Bảo Tú'), 'Thiếu thông báo bản quyền tác giả');
assert.ok(html.includes('Scratch Foundation'), 'Thiếu tuyên bố độc lập với Scratch Foundation');
assert.ok(html.includes('CC BY-SA 2.0'), 'Thiếu ghi công tài nguyên thư viện Scratch theo CC BY-SA 2.0');
assert.ok(html.includes('SIL Open Font License'), 'Thiếu ghi công giấy phép phông chữ SIL OFL');
assert.ok(html.includes('wqText') && html.includes('wqSrc'), 'Thiếu khung câu châm ngôn / ca dao trên màn chào');
assert.ok(html.includes('#FFBF00') && html.includes('#4C97FF') && html.includes('#FF8C1A'), '3 khối lệnh sân khấu phải đúng màu Scratch 3');

// 2. Nạp các mô-đun JS vào ngữ cảnh độc lập
const context = vm.createContext({
  TextEncoder,
  Buffer,
  Uint8Array,
  Uint32Array,
  DataView,
  Date,
  Math,
  JSON,
  Set,
  Array,
  Object,
  String,
  Number,
  Boolean,
  RegExp,
  Error,
  atob: (s) => Buffer.from(s, 'base64').toString('binary')
});
vm.runInContext('var window = globalThis;', context);

for (const file of ['js/pin.js', 'js/zip.js', 'data/scratch-assets.js', 'data/bank.js', 'js/scratch-gen.js']) {
  vm.runInContext(read(file), context);
}

// 3. Kiểm tra thuật toán SHA-256 & MD5 thuần JS (chạy tốt trên file://)
assert.equal(
  context.D1Pin.sha256JsHex('abc'),
  'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'
);
assert.equal(context.D1Pin.PIN_SALT, 'tule68-tht-a1:');
assert.equal(context.D1Pin.PIN_HASH, 'c290030edd0d8dfde33140c685543750438afd80d17f350665c0fd6ac9a66c56');
assert.equal(context.D1Zip.md5Str('abc'), '900150983cd24fb0d6963f7d28e17f72');

// 4. Kiểm tra ngân hàng 500 đề (167 Dễ, 167 Trung bình, 166 Nâng cao; gồm 350 đề dài; 10 chủ đề), 1116 hình minh họa SVG và tổng điểm = 10
const bank = context.D1_BANK;
assert.ok(Array.isArray(bank) && bank.length === 500, 'Ngân hàng phải có đúng 500 đề');
const counts = { easy: 0, medium: 0, hard: 0 };
const longCounts = { easy: 0, medium: 0, hard: 0 };
const byTopicLevel = {};
const titles = new Set();
const codes = new Set();
const forbidden = /\b(game|games|hot|đập|bắn|ném|trộm|lậu)\b/i;
let svgTotal = 0;

for (const ex of bank) {
  counts[ex.level] = (counts[ex.level] || 0) + 1;
  if (ex.format === 'long') longCounts[ex.level] = (longCounts[ex.level] || 0) + 1;
  if (!byTopicLevel[ex.topic]) byTopicLevel[ex.topic] = { easy: 0, medium: 0, hard: 0 };
  byTopicLevel[ex.topic][ex.level]++;
  assert.equal(ex.duration, 60);
  assert.ok(!codes.has(ex.code), 'Trùng mã đề: ' + ex.code);
  codes.add(ex.code);
  const words = ex.title.trim().split(/\s+/);
  assert.ok(words.length >= 2 && words.length <= 5, 'Tên đề 2-5 từ: ' + ex.title);
  assert.equal(ex.title, ex.title.toUpperCase(), 'Tên đề phải IN HOA: ' + ex.title);
  assert.ok(!titles.has(ex.title), 'Trùng tên đề: ' + ex.title);
  titles.add(ex.title);
  const total = ex.rubric.reduce((s, r) => s + Number(r.maxPoints), 0);
  assert.ok(Math.abs(total - 10) < 1e-6, 'Tổng điểm phải = 10 cho ' + ex.code);
  assert.ok(!forbidden.test(JSON.stringify(ex)), 'Chứa từ cấm trong ' + ex.code);
  assert.ok(ex.illustrations && ex.illustrations.start && ex.illustrations.end, 'Thiếu hình minh họa cho ' + ex.code);
  const needKeys = (ex.format === 'long' && ex.level === 'hard') ? ['start', 'mid', 'end'] : ['start', 'end'];
  const svgBodies = new Set();
  for (const k of needKeys) {
    assert.ok(ex.illustrations[k], 'Thiếu hình ' + k + ' cho ' + ex.code);
    const p = path.join(__dirname, ex.illustrations[k]);
    assert.ok(fs.existsSync(p), 'Thiếu tệp SVG: ' + ex.illustrations[k]);
    const body = fs.readFileSync(p, 'utf8');
    assert.ok(body.includes('<svg'), 'Tệp SVG không hợp lệ: ' + ex.illustrations[k]);
    svgBodies.add(body);
    svgTotal++;
  }
  assert.equal(svgBodies.size, needKeys.length, 'Các hình minh họa trong cùng đề không được trùng cảnh: ' + ex.code);
}
assert.ok(counts.easy === 167 && counts.medium === 167 && counts.hard === 166, 'Phân bổ mức độ phải là 167 Dễ / 167 Trung bình / 166 Nâng cao');
assert.ok(longCounts.easy === 117 && longCounts.medium === 117 && longCounts.hard === 116, 'Phải có đúng 350 đề dài (117/117/116)');
assert.equal(Object.keys(byTopicLevel).length, 10, 'Phải có đúng 10 chủ đề (6 cũ + 4 mới)');
const expectedNewTopics = {
  'Nhịp sống trường em': { easy: 17, medium: 17, hard: 16 },
  'Sách & Truyện tương tác': { easy: 17, medium: 16, hard: 17 },
  'Văn hóa & Quê hương Đà Nẵng': { easy: 16, medium: 17, hard: 17 },
  'Thiết kế cho mọi người': { easy: 17, medium: 17, hard: 16 }
};
for (const [topic, exp] of Object.entries(expectedNewTopics)) {
  assert.deepEqual(byTopicLevel[topic], exp, 'Sai phân bổ cho chủ đề mới: ' + topic);
}
assert.equal(svgTotal, 1116, 'Tổng số hình minh họa phải đúng 1116');

// 5. Sinh thử .sb3 khởi đầu, .sprite3 và .sb3 đáp án cho toàn bộ 500 đề
for (const ex of bank) {
  const starter = context.D1ScratchGen.buildStarterSb3Bytes(ex);
  const answer = context.D1ScratchGen.buildAnswerSb3Bytes(ex);
  const sp3 = context.D1ScratchGen.buildSprite3Bytes(ex.sprites[0]);
  assert.equal(starter[0], 0x50); assert.equal(starter[1], 0x4b);
  assert.equal(answer[0], 0x50); assert.equal(answer[1], 0x4b);
  assert.equal(sp3[0], 0x50); assert.equal(sp3[1], 0x4b);
  assert.ok(answer.length > starter.length, 'Đáp án mẫu phải chứa khối lệnh dài hơn tệp khởi đầu: ' + ex.code);
}

console.log('ĐẠT: Kiểm tra offline, PIN, giấy phép, ' + svgTotal + ' hình minh họa, ngân hàng ' + bank.length + ' đề và sinh ' + (bank.length * 3) + ' tệp Scratch (.sb3/.sprite3) không lỗi.');
