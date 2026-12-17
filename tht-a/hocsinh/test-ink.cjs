'use strict';
const assert=require('node:assert/strict');
const test=require('node:test');
const {tokens,hint}=require('./python-ink.js');

test('Python giữ nguyên từng ký tự, nhận diện điều kiện, biến và hàm',()=>{
  const source='def so_sanh(a, b):\n    if a == 7:\n        print("Bằng # bảy") # ghi chú\n';
  const t=tokens(source);
  assert.equal(t.map(x=>x.text).join(''),source);
  for(const [kind,text] of [['keyword','if'],['variable','a'],['function','so_sanh'],['builtin','print'],['number','7'],['string','"Bằng # bảy"'],['comment','# ghi chú']])
    assert(t.some(x=>x.kind===kind&&x.text===text));
});

test('Chuỗi nhiều dòng, chữ có dấu, ký tự HTML và mã đang gõ dở không mất chữ',()=>{
  for(const source of ['tên = """dòng\n# chuỗi"""\nprint(tên)','s = "<span>đề</span>"','if x < 3:\n    print("dở','a = 2e-2\r\n\t#x']) {
    assert.equal(tokens(source).map(x=>x.text).join(''),source);
  }
});

test('Phân biệt từ khóa, hàm dựng sẵn, hàm tự viết và biến cùng tên',()=>{
  const t=tokens(`print = 1
def tong(a):
    return abs(a) + tong(1)
`);
  assert(t.some(x=>x.kind==='variable'&&x.text==='print'));
  assert(t.some(x=>x.kind==='builtin'&&x.text==='abs'));
  assert.equal(t.filter(x=>x.kind==='function'&&x.text==='tong').length,2);
});
test('Gợi ý tiếng Việt trỏ đúng dòng Python',()=>{
  assert.equal(hint(`File "<exec>", line 22
File "<hocsinh.py>", line 2
SyntaxError: expected ':'`,`a=1
if a>0`), 'Dòng 2: thiếu dấu hai chấm ở cuối lệnh if.');
  assert.match(hint('IndentationError',''),/4 dấu cách/);
  assert(!hint('File "<exec>", line 22\nSyntaxError: invalid syntax','pass').includes('22'));
});
