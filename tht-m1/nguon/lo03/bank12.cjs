// Chỉ đọc kho đang phát hành. Kiểm riêng nhóm 12 trong bộ nhớ, không ghi vào kho.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname,'../..');
const read = file => fs.readFileSync(path.join(root,file),'utf8');
const ctx = vm.createContext({TextEncoder});
const run = code => vm.runInContext(code, ctx);
run('window=globalThis; window.M1_LO03=[]');
for (const file of ['bank', 'lo01', 'lo02', 'images', 'generators']) run(read('data/'+file+'.js'));
run(read('history.js'));
run(read('exam.js'));
const app = read('app.js');
run(app.split('const pic=')[0]+'\nconst t=x=>x;\n'+
    app.slice(app.indexOf('function restoreM1Question'),app.indexOf('let bank=')));
const base = run('ready(M1_PACKAGED_BANK,{})');
assert.equal(base.length,700);
if (process.argv.includes('--base')) {
    process.stdout.write(JSON.stringify(base.map(({id, chuyenDe, dangBai, deBai, loiGiai})=>
        ({id, chuyenDe, dangBai, deBai, loiGiai}))));
    return;
}
const rows=JSON.parse(read('nguon/lo03/12.json'));
const known=new Set(base.map(q=>q.id));
assert.equal(rows.length,52);
ctx.group=rows.map(q=>{
    assert(!known.has(q.id) && ctx.M1_TOPICS['12'].slice(1).includes(q.dangBai),q.id);
    return {...q, hinh:'',nguon:'M1 · Tự soạn lô 03',trangThai:'Sẵn sàng'};
});
assert.equal(run('ready(group,{}).length'),52);
assert.equal(run('ready([...M1_PACKAGED_BANK,...group],{}).length'),752);
const seen=new Map(rows.map(q=>[q.id,q]));
for (const [difficulty,partI,partII] of [['Cơ bản',11,8],['Khá',9,5],['Nâng cao',11,8]]) {
    ctx.config={mode:'bank',difficulty,focusTopic:'12',partI,partII};
    for(const code of ['121','122','123']) {
        ctx.code=code;
        const parts=run(`choose(group,'2026-2027',code,{...config,
            quota:keys.map(k=>k==='12'?config.partI+config.partII:0)})`);
        assert.equal(parts[0].length,partI);
        assert.equal(parts[1].length,partII);
        assert.equal(new Set(parts.flat().map(q=>q.id)).size,partI+partII);
        for(const q of parts.flat()){
            const src=seen.get(q.id);
            assert.equal(src.mucDo,difficulty);
            assert.equal(q.phuongAn[q.dapAn]??q.dapAn,src.phuongAn[src.dapAn]??src.dapAn);
            assert.deepEqual(Object.values(q.phuongAn).sort(),Object.values(src.phuongAn).sort());
        }
    }
}
console.log('Kho gốc 700. Thử riêng trong bộ nhớ 700 + 52 = 752. Đạt 9 đề sau đảo.');
