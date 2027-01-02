/* Chỉ chuyển đề công khai, không bao giờ chuyển lời giải hoặc test chấm cuối. */
(function(root){
  'use strict';
  const FORMAT='tht-a-phong-lam-bai', MAX=100000;
  const str=(x,n=14000)=>typeof x==='string'?x.slice(0,n):'';
  const bytes=s=>new TextEncoder().encode(s);
  function normalize(x){
    if(x?.format!==FORMAT||x.version!==1||!/^[A-Za-z0-9_-]{1,64}$/.test(x.id||'')||!str(x.title,160).trim()||
      !['practice','exam'].includes(x.mode)||!Array.isArray(x.tasks)||x.tasks.length<1||x.tasks.length>6)
      throw Error('Tệp không đúng định dạng Phòng làm bài Bảng A.');
    const minutes=x.minutes;
    if(!Number.isInteger(minutes)||minutes<1||minutes>240)throw Error('Thời lượng phải từ 1 đến 240 phút.');
    const starts=x.starts==null?null:x.starts;
    if(starts!==null&&(!Number.isSafeInteger(starts)||starts<0||starts>8640000000000000-minutes*60000))
      throw Error('Giờ mở đề không hợp lệ.');
    const tasks=x.tasks.map((p,i)=>{
      if(!str(p?.title,160).trim()||!str(p.story).trim())throw Error('Bài '+(i+1)+' thiếu tên hoặc nội dung.');
      const example=Array.isArray(p.examples)?p.examples:[], points=Number(p.points);
      const name=str(p.filename,100).replace(/\.\*$/,'').replace(/\.py$/i,'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9_-]+/g,'_').replace(/^_+|_+$/g,'').slice(0,70);
      return {...(typeof p.largeLimit==="boolean"?{largeLimit:p.largeLimit}:{}),title:str(p.title,160),story:str(p.story),requirement:str(p.requirement,4500),inputDesc:str(p.inputDesc,3000),outputDesc:str(p.outputDesc,3000),
        constraints:str(p.constraints,3000),filename:(name||('bai'+(i+1)))+'.py',points:Number.isFinite(points)&&points>=0?points:0,
        examples:example.slice(0,5).map(e=>({input:str(e?.input,2400),output:str(e?.output,2400),explanation:str(e?.explanation,2400)}))};
    });
    return {format:FORMAT,version:1,id:x.id,title:str(x.title,160),code:str(x.code,24),mode:x.mode,minutes,starts: x.mode==='exam'?starts:null,
      notes:(Array.isArray(x.notes)?x.notes:[]).slice(0,12).map(n=>str(n,1000)),tasks};
  }
  function parse(text){
    if(bytes(text).length>MAX)throw Error('Đề vượt quá 100 KB.');
    let r;try{r=JSON.parse(text.replace(/^\uFEFF/,''));}catch{throw Error('Không đọc được tệp JSON này.');}return normalize(r);
  }
  function fromExam(exam,options){
    // Allowlist at serialization; never spread exam, item or problem.
    return normalize({format:FORMAT,version:1,id:options.id,title:exam.title||'Đề luyện Tin học trẻ Bảng A',code:exam.code,
      mode:options.mode,minutes:options.minutes,starts:options.starts,notes:exam.generalRequirements,
      tasks:exam.items.map(({problem:p,points})=>({largeLimit:p.largeLimit,title:p.title,story:p.story,requirement:p.requirement,inputDesc:p.inputDesc,outputDesc:p.outputDesc,
        constraints:p.constraints,filename:p.filename,examples:p.examples,points}))});
  }
  function encode(room){return btoa(Array.from(bytes(JSON.stringify(room)),c=>String.fromCharCode(c)).join('')).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
  function decode(s){
    if(typeof s!=='string'||s.length>140000||!/^[A-Za-z0-9_-]+$/.test(s))throw Error('Liên kết phòng không hợp lệ.');
    return parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))));
  }
  function clock(room, attempt, now){
    if(attempt.closed)return {state:'closed',left:0};
    if(room.mode==='practice')return {state:attempt.started?'active':'ready',left:null};
    if(room.starts!==null){
      if(now<room.starts)return {state:'waiting',left:room.starts-now};
      const left=room.starts+room.minutes*60000-now;
      return {state:left<=0?'closed':attempt.started?'active':'ready',left:Math.max(0,left)};
    }
    if(!attempt.started)return {state:'ready',left:room.minutes*60000};
    const left=attempt.started+room.minutes*60000-now;
    return {state:left<=0?'closed':'active',left:Math.max(0,left)};
  }
  const api={FORMAT,MAX,normalize,parse,fromExam,encode,decode,clock};
  if(typeof module==='object'&&module.exports)module.exports=api;else root.THTRoom=api;
})(globalThis);
