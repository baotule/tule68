'use strict';
const {test}=require('node:test'), a=require('node:assert/strict');
const {change}=require('../js/code-edit.js');
const B=require('./batch-format.js'), R=require('./room.js');
function edit(s,x,y,k){const n=change(s,x,y,k);return n?[s.slice(0,n.start)+n.text+s.slice(n.end),n.s,n.e]:null;}
test('Enter keeps indentation, interprets an ending colon, skips comments and strings',()=>{
 for(const [s,expected] of [['if x:  # comment','if x:  # comment\n    '],['    pass','    pass\n    '],['    return x','    return x\n    '],['    print(x)','    print(x)\n    '],['x="a:"','x="a:"\n'],['    # note:','    # note:\n    '],['    if x:','    if x:\n        ']]){
  a.equal(edit(s,s.length,s.length,'enter')[0],expected);
 }
 a.equal(edit('\nabc',0,0,'enter')[0],'\n\nabc');
});
test('paired parentheses and brackets keep the closing delimiter aligned',()=>{
 a.deepEqual(edit('    x = ()',9,9,'enter'),['    x = (\n        \n    )',18,18]);
 a.equal(edit('x = []',5,5,'enter')[0],'x = [\n    \n]');
});
test('Tab indents selected lines; Shift+Tab removes up to four spaces; Backspace stops at tab stops',()=>{
 a.equal(edit('a\n  b\nc',0,6,'indent')[0],'    a\n      b\nc');
 a.equal(edit('    a\n  b\nc',1,9,'outdent')[0],'a\nb\nc');
 a.equal(edit('      a',6,6,'backspace')[0],'    a');
 a.equal(edit('a',1,1,'indent')[0],'a    ');
 a.equal(edit('   a',4,4,'backspace'),null);
});
test('batch format pairs order and filename, rejects mismatched rooms and duplicate tasks',()=>{
 const exam={code:'001',title:'Đề mẫu',items:[{points:10,problem:{title:'Tổng',story:'Hai số',filename:'tong.py'}}]};
 const room=R.fromExam(exam,{id:'room1',mode:'exam',minutes:3,starts:null});
 const data={format:'tht-a-bai-lam',version:1,roomId:'room1',examCode:'001',candidate:'A01',started:10,finished:100,reason:'submitted',answers:[{task:1,filename:'tong.py',code:'print(3)'}]};
 const row=B.parse(JSON.stringify(data));
 a.deepEqual(B.answersFor(row,room),data.answers);
 a.equal(B.roomMatch(room,exam,R),true);
 a.equal(B.roomMatch(room,{...exam,code:'002'},R),false);
 a.throws(()=>B.answersFor({...row,roomId:'room2'},room),/không trùng/);
 a.throws(()=>B.parse(JSON.stringify({...data,answers:[data.answers[0],data.answers[0]]})),/không hợp lệ/);
 a.throws(()=>B.parse('x'.repeat(271000)),/270 KB/);
 a.match(B.csv(['Mã'],[['=x']]),/^\uFEFF.*\r\n"'=x"/);
});
