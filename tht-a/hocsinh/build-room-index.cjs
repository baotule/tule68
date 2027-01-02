/* Rebuild after a public bank inventory is changed; no solutions or tests included. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.dirname(__dirname), folder=path.join(root,'data/meta');
const x={window:{}};vm.createContext(x);
for(const f of fs.readdirSync(folder).filter(f=>/^meta_\d+\.js$/.test(f)).sort())vm.runInContext(fs.readFileSync(path.join(folder,f),'utf8'),x);
const bank=x.window.THT_BANK_META_BATCHES.flat().map(p=>[p.id,p.batch,p.category,p.difficulty]);
fs.writeFileSync(path.join(__dirname,'room-index.js'),'/* Chỉ ID, đợt, chủ đề và độ khó; dùng khi giải mã phòng. */\nwindow.THT_ROOM_INDEX='+JSON.stringify(bank)+';\n');
const file=path.join(__dirname,'room-ids.js');
const ids=fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8').split('=')[1].split(';')[0]):[];
for(const [id] of bank)if(!ids.includes(id))ids.push(id);
if(ids.length>2048)throw Error('Cần phiên bản mã phòng mới');
fs.writeFileSync(file,'window.THT_ROOM_IDS='+JSON.stringify(ids)+';\n');
