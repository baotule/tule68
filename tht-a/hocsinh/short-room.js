/* Version 1 compact, self-contained room recipes. Never stores student data. */
(function(root){
'use strict';
const ABC='23456789ABCDEFGHJKMNPQRSTUVWXYZ', BASE=ABC.length, CAP=BASE**7;
const cats=['so-hoc','chu-so','day-so','chu-ky','xau-ky-tu','thoi-gian','danh-sach','dem-to-hop','mo-phong','luoi-hinh','toi-uu','thuc-te'];
const categorySets=[[],...cats.map(x=>[x])];
for(let i=0;i<cats.length;i++)for(let j=i+1;j<cats.length;j++)categorySets.push([cats[i],cats[j]].sort());
categorySets.push(cats.slice().sort());
const levels=['phuong','thanhpho','tinh'], diffs=['mix','easy','medium','hard'];
const dims=[1000,4,3,6,8,80,240,2], sampleNumber=CAP-1650801846;
const bad=()=>Error('Mã chưa đúng, em kiểm tra lại nhé.');
const normalize=s=>String(s??'').toUpperCase().replace(/[\s-]/g,'');
const format=s=>s.slice(0,4)+'-'+s.slice(4);
function checksum(chars){return (13+[...chars].reduce((s,c,i)=>s+(i+2)*ABC.indexOf(c),0))%BASE;}
function numberToCode(n){
 if(!Number.isSafeInteger(n)||n<0||n>=CAP)throw bad();
 let s='';for(let i=0;i<7;i++){s=ABC[n%BASE]+s;n=Math.floor(n/BASE);}
 return format(s+ABC[checksum(s)]);
}
function encode(exam,minutes,mode){
 if(exam.source==='sample'&&exam.code==='0312'&&minutes===60&&mode==='exam')return numberToCode(sampleNumber);
 const cfg=exam.config, y=String(exam.year||'').match(/^(\d{4})-(\d{4})$/);
 if(!cfg||!y||Number(y[2])!==Number(y[1])+1||!/^\d{3}$/.test(exam.code))return null;
 const category=JSON.stringify(cfg.cats.slice().sort());
 const nums=[Number(exam.code),diffs.indexOf(cfg.diff),levels.indexOf(cfg.level),cfg.count-1,Number(y[1])-2024,categorySets.findIndex(xs=>JSON.stringify(xs)===category),minutes-1,['practice','exam'].indexOf(mode)];
 if(nums.some((n,i)=>!Number.isInteger(n)||n<0||n>=dims[i]))return null;
 return numberToCode(nums.reduce((n,v,i)=>n*dims[i]+v,0));
}
function decode(raw){
 const s=normalize(raw);
 if(s.length!==8||Array.from(s).some(c=>!ABC.includes(c))||ABC[checksum(s.slice(0,7))]!==s[7])throw bad();
 let n=[...s.slice(0,7)].reduce((r,c)=>r*BASE+ABC.indexOf(c),0);
 const id='MA-'+s;
 if(n===sampleNumber)return {id,code:'0312',mode:'exam',minutes:60,sample:true,display:format(s)};
 if(n>=dims.reduce((a,b)=>a*b,1))throw bad();
 const v=[];for(const d of [...dims].reverse()){v.unshift(n%d);n=Math.floor(n/d);}
 const [num,diff,level,count,y,category,minutes,mode]=v;
 return {id,display:format(s),year:(2024+y)+'-'+(2025+y),code:String(num).padStart(3,'0'),minutes:minutes+1,mode:['practice','exam'][mode],cfg:{diff:diffs[diff],level:levels[level],count:count+1,cats:categorySets[category].slice()}};
}
function matches(given,expected){return given.code===expected.code&&JSON.stringify(given.tasks)===JSON.stringify(expected.tasks)&&JSON.stringify(given.notes)===JSON.stringify(expected.notes);}
const api={encode,decode,normalize,matches,sample:numberToCode(sampleNumber),categories:categorySets};
if(typeof module==='object'&&module.exports)module.exports=api;else root.THTShortRoom=api;
})(globalThis);
