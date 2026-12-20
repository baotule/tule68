'use strict';
// FNV-1a trên byte UTF-8. Có thể băm tiếp từng câu mà không ghép cả kho ảnh.
function fnv1a(text,hash=0x811c9dc5){
 const bytes=new TextEncoder().encode(text);
 for(let i=0;i<bytes.length;i++)hash=Math.imul(hash^bytes[i],0x01000193);
 return hash>>>0;
}
const bankHashes=new WeakMap();
function fingerprint(questions){
 if(!bankHashes.has(questions)){
  let hash;
  for(const q of questions){
   hash=fnv1a(JSON.stringify(q),hash);
   for(const ref of [q.hinh,...Object.values(q.phuongAn)]){
    if(Object.hasOwn(M1_IMAGES,ref))hash=fnv1a(M1_IMAGES[ref],hash);
   }
  }
  bankHashes.set(questions,(hash??fnv1a('')).toString(16).padStart(8,'0'));
 }
 return bankHashes.get(questions);
}
function examRandom(year,code,config){
 let state=fnv1a('M1|v1|'+examKey(year,code).join('|')+'|'+JSON.stringify(config));
 // Mulberry32
 function seed(){
  state=(state+0x6D2B79F5)>>>0;
  let x=Math.imul(state^(state>>>15),state|1);
  x^=x+Math.imul(x^(x>>>7),x|61);
  return (x^(x>>>14))>>>0;
 }
 const random=()=>seed()/4294967296;
 function shuffle(arr){
  const a=[...arr];
  for(let i=a.length-1;i>0;i--){
   const j=Math.floor(random()*(i+1));
   [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
 }
 return {seed,random,shuffle};
}
// Cùng bài xuất hiện ở hai nguồn. Giữ cả hai trong kho để đối chiếu.
const family=q=>({'M5-7':'M1-14','M6-III-8':'M2-19'})[q.id]||q.id;
function ready(bank,{focusTopic,difficulty}){
 const seen=new Set(),texts=new Set();
 return bank.filter(q=>{
  if(focusTopic&&focusTopic!==q.chuyenDe)return false;
  if(q.trangThai!==states[0]||difficulty&&q.mucDo!==difficulty||seen.has(family(q)))return false;
  if(texts.has(q.deBai))return false;
  texts.add(q.deBai);seen.add(family(q));return true;
 });
}
function examFailure(...message){
 return Object.assign(new Error(t(...message)),{messageKey:message});
}
function pools(bank,config,{shuffle}){
 if(config.mode==='generate')return keys.map(()=>[[],[]]);
 const a=shuffle(ready(bank,config));
 return keys.map(k=>['I','III'].map(p=>a.filter(q=>q.chuyenDe===k&&q.phan===p)));
}
// Xét lần lượt từng chuyên đề. Với mỗi cặp số câu đã phân bổ, giữ
// phương án có tổng bình phương số câu theo chuyên đề nhỏ nhất.
function allocate(sets,counts,target,{shuffle}){
 const [n,m]=target.map((x,i)=>Math.min(counts[i],Math.max(0,Math.floor(x))));
 const empty=keys.map(()=>0);
 // Giữ thời gian phản hồi ngắn khi nhập kho lớn và chọn hàng trăm câu.
 if((n+1)*(m+1)>12000){
  for(const [p,num] of [n,m].entries()){
   for(let j=0;j<num;j++){
    const i=shuffle(sets.map((_,i)=>i)).filter(i=>sets[i][p].length)
     .sort((a,b)=>empty[a]-empty[b])[0];
    empty[i]++;sets[i][p].shift();
   }
  }
  return empty;
 }
 let best=new Map([[0,{a:0,b:0,cost:0,used:empty}]]);
 for(const i of shuffle(sets.map((_,i)=>i))){
  const next=new Map();
  const [first,second]=sets[i];
  for(const state of best.values()){
   for(let a=0;a<=first.length&&a+state.a<=n;a++){
    for(let b=0;b<=second.length&&b+state.b<=m;b++){
     const cost=state.cost+(a+b)**2;
     const key=(state.a+a)*(m+1)+state.b+b;
     if(next.has(key)&&next.get(key).cost<=cost)continue;
     const used=state.used.slice();used[i]=a+b;
     next.set(key,{a:state.a+a,b:state.b+b,cost,used});
    }
   }
  }
  best=next;
 }
 return best.get(n*(m+1)+m).used;
}

// Phân bổ tự động không phụ thuộc vào các ô số lượng của lần trước.
function distribution(bank,year,code,config){
 const rng=examRandom(year,code,config);
 const sets=pools(bank,config,rng);
 const counts=[0,1].map(p=>sets.reduce((s,pair)=>s+pair[p].length,0));
 function even(){
  if(config.mode==='bank')return allocate(sets,counts,[config.partI,config.partII],rng);
  const order=rng.shuffle(keys.filter(k=>!config.focusTopic||k===config.focusTopic));
  const n=config.partI+config.partII;
  return keys.map(k=>order.includes(k)?Math.floor(n/order.length)+Number(order.indexOf(k)<n%order.length):0);
 }
 return {sets,counts,even};
}
function bankParts(n,m,nums,sets,{shuffle}){
 if([n,m].some((x,p)=>x>sets.reduce((s,t)=>s+t[p].length,0)))throw examFailure('Không đủ câu sẵn sàng. Hãy giảm số câu hoặc chọn mức độ Tất cả.');

 // Mỗi chuyên đề có cận dưới và cận trên cho số câu phần I.
 const take=sets.map(([a,b],i)=>{
  if(nums[i]>a.length+b.length)throw examFailure('Chuyên đề {0} không đủ câu.',keys[i]);
  return Math.max(0,nums[i]-b.length);
 });
 let left=n-take.reduce((s,x)=>s+x,0);

 while(left>0){
  const i=shuffle(keys.map((_,i)=>i)).find(i=>take[i]<Math.min(nums[i],sets[i][0].length));
  if(i===undefined)break;
  take[i]++;left--;
 }
 if(left)throw examFailure('Phân bổ này không đủ câu từng phần. Hãy điều chỉnh hoặc chọn Tự phân bổ đều.');
 return [0,1].map(p=>shuffle(sets.flatMap((pair,i)=>pair[p].slice(0,p?nums[i]-take[i]:take[i]))));
}
function choose(bank,year,code,config){
 const {partI:n,partII:m,quota:nums,mode,difficulty}=config;
 const rng=examRandom(year,code,config),{shuffle}=rng;
 if(![n,m,...nums].every(x=>Number.isInteger(x)&&x>=0)||!n&&!m)throw examFailure('Chọn số câu nguyên không âm và ít nhất một câu.');
 if(nums.reduce((s,x)=>s+x,0)!==n+m)throw examFailure('Tổng số câu theo chuyên đề chưa khớp với hai phần.');
 const sets=pools(bank,config,rng);
 const parts=mode==='bank'?bankParts(n,m,nums,sets,rng):generatedParts(n,m,nums,sets,rng,difficulty);
 const order=shuffle(letters),answers=shuffle(parts[0].map((_,i)=>order[i%4]));
 const longest=q=>!src(q.phuongAn[q.dapAn])&&letters.every(k=>k===q.dapAn||q.phuongAn[k].length<q.phuongAn[q.dapAn].length);
 if(mode==='bank'&&n&&parts[0].every(longest)){
  const q=sets.flatMap(t=>t[0]).find(q=>!longest(q)&&parts[0].some(x=>x.chuyenDe===q.chuyenDe));
  if(!q)throw examFailure('Mọi đáp án đúng đều dài nhất. Hãy đổi phân bổ hoặc bổ sung câu hỏi.');
  parts[0][parts[0].findIndex(x=>x.chuyenDe===q.chuyenDe)]=q;
 }
 parts[0]=parts[0].map((q,i)=>{
  const a=answers[i],other=shuffle(letters.filter(k=>k!==q.dapAn));
  return {...q,dapAn:a,phuongAn:Object.fromEntries(letters.map(k=>[k,q.phuongAn[k===a?q.dapAn:other.pop()]]))};
 });
 return parts;
}
const templateIds=k=>M1_GENERATORS.templates.flatMap((t,i)=>t.topic===k?[i]:[]);
function generatedParts(n,m,nums,sets,{shuffle,seed,random},difficulty){
 const left=[n,m],parts=[[],[]],seen=new Set(),remaining=nums.slice();
 // Dành chỗ cho câu mới ở cả hai phần, không buộc mỗi chuyên đề phải có câu kho.
 for(const p of shuffle([0,1])){
  const wanted=Math.floor(left[p]/2);
  const pool=shuffle(sets.flatMap(pair=>pair[p]));
  for(const q of pool){
   if(parts[p].length===wanted)break;
   const i=keys.indexOf(q.chuyenDe);
   if(!remaining[i]||seen.has(M1_GENERATORS.identity(q)))continue;
   parts[p].push(q);seen.add(M1_GENERATORS.identity(q));remaining[i]--;left[p]--;
  }
 }

 remaining.forEach((size,i)=>{
  const ids=shuffle(templateIds(keys[i]));
  for(let j=0;j<size;j++){
   const p=random()*(left[0]+left[1])<left[0]?0:1;
   left[p]--;
   const level=difficulty||shuffle(levels)[0];
   let q;
   for(let attempt=0;attempt<120;attempt++){
    q=M1_GENERATORS.generate(ids[(j+Math.floor(attempt/10))%ids.length],seed(),level,p?'III':'I');
    if(!seen.has(M1_GENERATORS.identity(q)))break;
   }
   if(seen.has(M1_GENERATORS.identity(q)))throw examFailure('Không còn đủ câu khác nhau. Hãy giảm số câu ở chuyên đề {0}.',keys[i]);
   seen.add(M1_GENERATORS.identity(q));parts[p].push(q);
  }
 });
 return parts.map(shuffle);
}
