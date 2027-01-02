(function(root){
'use strict';
const R=root.THTRoom;
function rebuild(recipe,bank,levels,sample){
 if(recipe.sample)return sample;
 if(recipe.version!==2)return {code:recipe.code,items:root.THTExam.choose(bank,recipe.cfg,levels,recipe.year,recipe.code)};
 const points=root.THTExam.computePoints(levels[recipe.level],recipe.ids.length);
 const byId=new Map(bank.map(p=>[p.id,p]));
 return {code:recipe.code,items:recipe.ids.map((id,i)=>{
  if(!byId.has(id))throw Error('Không tìm thấy bài trong ngân hàng.');
  return {problem:byId.get(id),points:points[i]};
 })};
}
function fromRecipe(recipe,bank,levels,sample){
 return R.fromExam(rebuild(recipe,bank,levels,sample),{...recipe,starts:recipe.starts??null});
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
 const chosen=rebuild(recipe,await pending,root.THT_META.levels).items;
 await Promise.all([...new Set(chosen.map(x=>x.problem.batch))].map(batch));
 const meta=new Map(root.THT_GET_DEFAULT_BANK().map(x=>[x.id,x]));
 if(chosen.some(x=>!meta.has(x.problem.id)))throw Error('Không tìm được đủ bài của mã này. Hãy hỏi giáo viên.');
 return R.fromExam({code:recipe.code,items:chosen.map(x=>({...x,problem:meta.get(x.problem.id)}))},{...recipe,starts:recipe.starts??null});
}
root.THTPublicRoom={rebuild,fromRecipe,load};
})(window);
