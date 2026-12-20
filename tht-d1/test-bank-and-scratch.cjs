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

// 4. Kiểm tra ngân hàng 750 đề (251 Dễ, 250 Trung bình, 249 Nâng cao; gồm 600 đề dài; 10 chủ đề), 1699 hình minh họa SVG và tổng điểm = 10
const bank = context.D1_BANK;
assert.ok(Array.isArray(bank) && bank.length === 750, 'Ngân hàng phải có đúng 750 đề');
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
  for (const r of ex.rubric) {
    assert.ok(String(r.criteria || '').trim().length > 0, 'Thiếu nội dung criteria thang điểm cho ' + ex.code);
  }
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
assert.ok(counts.easy === 251 && counts.medium === 250 && counts.hard === 249, 'Phân bổ mức độ phải là 251 Dễ / 250 Trung bình / 249 Nâng cao');
assert.ok(longCounts.easy === 201 && longCounts.medium === 200 && longCounts.hard === 199, 'Phải có đúng 600 đề dài (201/200/199)');
assert.equal(Object.keys(byTopicLevel).length, 10, 'Phải có đúng 10 chủ đề');
assert.equal(svgTotal, 1699, 'Tổng số hình minh họa phải đúng 1699');

// 5. Sinh thử .sb3 khởi đầu, .sprite3 và .sb3 đáp án cho toàn bộ 750 đề
for (const ex of bank) {
  const starter = context.D1ScratchGen.buildStarterSb3Bytes(ex);
  const answer = context.D1ScratchGen.buildAnswerSb3Bytes(ex);
  const sp3 = context.D1ScratchGen.buildSprite3Bytes(ex.sprites[0]);
  assert.equal(starter[0], 0x50); assert.equal(starter[1], 0x4b);
  assert.equal(answer[0], 0x50); assert.equal(answer[1], 0x4b);
  assert.equal(sp3[0], 0x50); assert.equal(sp3[1], 0x4b);
  assert.ok(answer.length > starter.length, 'Đáp án mẫu phải chứa khối lệnh dài hơn tệp khởi đầu: ' + ex.code);
}

// Hai đề có ngã rẽ phải chờ phím, không đi chung một tuyến tự chuyển cảnh.
for (const [code, choices, endings] of [
  ['D1-M118', ['1', '2'], ['Cùng bạn tới thung lũng', 'Tìm lại đường về trạm']],
  ['D1-H153', ['1', '2', '3'], ['Người kể bằng chữ', 'Người kể có phụ đề', 'Người chỉ lối tiếp cận']]
]) {
  const example = bank.find(ex => ex.code === code);
  const project = context.D1ScratchGen.buildBaseProject(example, true);
  const blocks = project.targets.flatMap(target => Object.values(target.blocks));
  const keys = blocks.filter(block => block.opcode === 'event_whenkeypressed').map(block => block.fields.KEY_OPTION[0]);
  assert.deepEqual(Array.from(keys).sort(), ['space', ...choices].sort(), code + ': thiếu phím bắt đầu hoặc phím chọn');
  const outcomeBlocks = blocks.filter(block => block.opcode === 'data_setvariableto' &&
    block.fields.VARIABLE[0] === 'Kết thúc đã chọn');
  for (const ending of endings) {
    assert.ok(outcomeBlocks.some(block => block.inputs.VALUE[1][1] === ending), code + ': thiếu nhánh ' + ending);
  }
  assert.ok(blocks.some(block => block.opcode === 'control_repeat_until'), code + ': phải chờ người chơi chọn');
}

// 6. Kiểm tra 2 hình minh họa đặc thù của D1-M189 (xe cấp cứu, đường hai làn, bệnh viện)
const m189 = bank.find(ex => ex.code === 'D1-M189');
assert.ok(m189, 'Thiếu đề D1-M189');
const m189StartSvg = fs.readFileSync(path.join(__dirname, m189.illustrations.start), 'utf8');
const m189EndSvg = fs.readFileSync(path.join(__dirname, m189.illustrations.end), 'utf8');
assert.ok(m189StartSvg.includes('115') && m189StartSvg.includes('LÀN 1') && m189StartSvg.includes('LÀN 2'), 'Hình 1 D1-M189 phải có xe cấp cứu 115 và đường hai làn');
assert.ok(m189EndSvg.includes('BỆNH VIỆN') && m189EndSvg.includes('115'), 'Hình 2 D1-M189 phải thể hiện xe cấp cứu tới bệnh viện');

// 7. Kiểm tra rẽ nhánh thực cho toàn bộ 25 đề mới Sách & Truyện tương tác (D1-E216..E223, D1-M214..M222, D1-H213..H220)
const newStoryCodes = [
  ...Array.from({ length: 8 }, (_, i) => 'D1-E' + (216 + i)),
  ...Array.from({ length: 9 }, (_, i) => 'D1-M' + (214 + i)),
  ...Array.from({ length: 8 }, (_, i) => 'D1-H' + (213 + i))
];
const seenStoryEndings = new Set();
for (const code of newStoryCodes) {
  const ex = bank.find(item => item.code === code);
  assert.ok(ex && ex.topic === 'Sách & Truyện tương tác', 'Thiếu đề Sách & Truyện tương tác: ' + code);
  const proj = context.D1ScratchGen.buildBaseProject(ex, true);
  const blocks = proj.targets.flatMap(t => Object.values(t.blocks));
  const keys = Array.from(new Set(blocks.filter(b => b.opcode === 'event_whenkeypressed').map(b => b.fields.KEY_OPTION[0]))).sort();
  const expKeys = ex.level === 'easy' ? ['1', '2', 'r'] : (ex.level === 'medium' ? ['1', '2', 'space'] : ['1', '2', '3', 'space']);
  assert.deepEqual(keys, expKeys, code + ': bộ phím chọn chưa khớp');
  assert.ok(blocks.some(b => b.opcode === 'control_repeat_until'), code + ': phải chờ người chơi chọn');
  assert.ok(blocks.some(b => b.opcode === 'control_if_else'), code + ': phải có rẽ nhánh điều kiện kết quả');
  const endings = Array.from(new Set(
    blocks.filter(b => b.opcode === 'data_setvariableto' && b.fields.VARIABLE[0] === 'Kết thúc đã chọn')
      .map(b => b.inputs.VALUE[1][1])
      .filter(v => v && !v.includes('Hết thời gian'))
  ));
  const minEndings = ex.level === 'hard' ? 3 : 2;
  assert.ok(endings.length >= minEndings, code + ': cần tối thiểu ' + minEndings + ' kết thúc khác nhau, hiện có ' + endings.length);
  for (const e of endings) {
    assert.ok(!seenStoryEndings.has(e), code + ': trùng kết thúc giữa các đề: ' + e);
    seenStoryEndings.add(e);
  }
}

console.log('ĐẠT: Kiểm tra offline, PIN, giấy phép, ' + svgTotal + ' hình minh họa, ngân hàng ' + bank.length + ' đề, 25 đề Sách & Truyện tương tác (' + seenStoryEndings.size + ' kết thúc riêng) và sinh ' + (bank.length * 3) + ' tệp Scratch (.sb3/.sprite3) không lỗi.');
