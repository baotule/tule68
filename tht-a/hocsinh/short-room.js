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
 const s=normalize(raw);if(s.length!==8)return decode2(s);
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
const letters='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz_-';
function wrap(n){
 let s='';
 while(n){s=ABC[Number(n%31n)]+s;n/=31n;}
 s=s.padStart(10,'2');
 return (s+ABC[checksum(s)]).match(/.{1,4}/g).join('-');
}
function encode2(exam,minutes,mode,starts=null){
 const sample=exam.source==='sample',level=sample?3:levels.indexOf(exam.config?.level);
 if(level<0||!/^[-_A-Za-z0-9]{1,24}$/.test(exam.code)||!['practice','exam'].includes(mode))throw bad();
 let n=2n;
 function put(x,bits){
  if(!Number.isInteger(x)||x<0||x>=2**bits)throw bad();
  n=(n<<BigInt(bits))+BigInt(x);
 }
 if(/^\d{3}$/.test(exam.code))put(+exam.code,10);
 else{
  for(const c of exam.code)put(letters.indexOf(c),6);
  put(999+exam.code.length,10);
 }
 if(starts!==null)put(starts/60000,27);
 put(+(starts!==null),1);put(+(mode==='exam'),1);put(minutes-1,8);put(level,2);
 const ids=sample?[]:exam.items.map(it=>root.THT_ROOM_IDS.indexOf(it.problem.id));
 for(const i of ids)put(i,11);
 put(ids.length,3);
 const code=wrap(n);decode2(normalize(code));return code;
}
function decode2(s){
 if(s.length<11||s.length>61||[...s].some(c=>!ABC.includes(c))||ABC[checksum(s.slice(0,-1))]!==s.at(-1))throw bad();
 let n=[...s.slice(0,-1)].reduce((x,c)=>31n*x+BigInt(ABC.indexOf(c)),0n);
 const display=wrap(n);if(normalize(display)!==s)throw bad();
 function take(bits){const x=BigInt(bits),v=Number(n% (1n<<x));n>>=x;return v;}
 const count=take(3),ids=Array.from({length:count},()=>root.THT_ROOM_IDS[take(11)]).reverse();
 const level=take(2),sample=level===3,minutes=1+take(8),mode=take(1)?'exam':'practice',starts=take(1)?take(27)*60000:null;
 const key=take(10),code=key<1000?String(key).padStart(3,'0'):Array.from({length:key-999},()=>letters[take(6)]).reverse().join('');
 if(n!==2n||minutes>240||(starts!==null&&mode==='practice')||ids.includes(undefined)||new Set(ids).size!==count||
   (sample?count!==0||code!=='0312':count<1||count>6))throw bad();
 return {version:2,id:'MA-'+s,display,sample,ids,code,minutes,mode,starts,level:levels[level]};
}
const api={encode2,encode,decode,normalize,matches,sample:numberToCode(sampleNumber),categories:categorySets};
if(typeof module==='object'&&module.exports)module.exports=api;else root.THTShortRoom=api;
})(globalThis);
