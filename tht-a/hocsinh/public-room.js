(function(root){
'use strict';
const R=root.THTRoom;
function fromRecipe(recipe,bank,levels,sample){
 const exam=recipe.sample?sample:{code:recipe.code,items:root.THTExam.choose(bank,recipe.cfg,levels,recipe.year,recipe.code)};
 const room=R.fromExam(exam,{mode:recipe.mode,minutes:recipe.minutes,starts:null,id:recipe.id});
 return room;
}
let pending=null,sample=null;
const batches=new Map();
function script(url){
 return new Promise((resolve,reject)=>{
  const s=document.createElement('script');s.src=url;s.onload=resolve;s.onerror=()=>{s.remove();reject(Error('Chưa tải được đề. Kiểm tra mạng hoặc mở tệp đề thầy phát.'));};document.head.append(s);
 });
}
function batch(id){
 if(!batches.has(id))batches.set(id,script('../data/meta/meta_'+id+'.js').catch(e=>{batches.delete(id);throw e;}));
 return batches.get(id);
}
async function load(recipe){
 if(recipe.sample){if(!sample){await script('mau-0312.js');sample=root.THTPublicSample;}return fromRecipe(recipe,null,null,sample);}
 if(!pending)pending=Promise.all([script('../data/bank_loader.js'),script('room-index.js')]).then(()=>root.THT_ROOM_INDEX.map(([id,batch,category,difficulty])=>({id,batch,category,difficulty}))).catch(e=>{pending=null;throw e;});
 const chosen=root.THTExam.choose(await pending,recipe.cfg,root.THT_META.levels,recipe.year,recipe.code);
 await Promise.all([...new Set(chosen.map(x=>x.problem.batch))].map(batch));
 const meta=new Map(root.THT_GET_DEFAULT_BANK().map(x=>[x.id,x]));
 if(chosen.some(x=>!meta.has(x.problem.id)))throw Error('Không tìm được đủ bài của mã này. Hãy hỏi giáo viên.');
 return R.fromExam({code:recipe.code,items:chosen.map(x=>({...x,problem:meta.get(x.problem.id)}))},{...recipe,starts:null});
}
root.THTPublicRoom={fromRecipe,load};
})(window);
