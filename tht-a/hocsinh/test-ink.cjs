'use strict';
const assert=require('node:assert/strict');
const test=require('node:test');
const {tokens}=require('./python-ink.js');

test('Python giữ nguyên từng ký tự, nhận diện điều kiện, biến và hàm',()=>{
  const source='def so_sanh(a, b):\n    if a == 7:\n        print("Bằng # bảy") # ghi chú\n';
  const t=tokens(source);
  assert.equal(t.map(x=>x.text).join(''),source);
  for(const [kind,text] of [['keyword','if'],['variable','a'],['function','so_sanh'],['function','print'],['number','7'],['string','"Bằng # bảy"'],['comment','# ghi chú']])
    assert(t.some(x=>x.kind===kind&&x.text===text));
});

test('Chuỗi nhiều dòng, chữ có dấu, ký tự HTML và mã đang gõ dở không mất chữ',()=>{
  for(const source of ['tên = """dòng\n# chuỗi"""\nprint(tên)','s = "<span>đề</span>"','if x < 3:\n    print("dở','a = 2e-2\r\n\t#x']) {
    assert.equal(tokens(source).map(x=>x.text).join(''),source);
  }
});
