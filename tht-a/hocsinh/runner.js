/* Luôn đặt trang này trong iframe sandbox=allow-scripts, không có allow-same-origin. */
window.THT_ROOM_RUNNER_SRC = '(' + (function(){
  'use strict';
  if(window===window.parent||self.origin!=='null')return;
  window.THT_STUDENT_ISOLATED=true;
  const send=msg=>window.parent.postMessage(msg,'*');
  const G=window.THTGrader;
  G.onStatus(s=>{if(s==='loading')send({type:'tht-room-status'});});
  let busy=false;
  window.addEventListener('message',async ev=>{
    if(ev.source!==window.parent||busy)return;
    const {type,id,code,examples,runtime,trial}=ev.data||{};
    if(type!=='tht-room-run'||!Number.isSafeInteger(id)||typeof code!=='string'||code.length>32000||
      !Array.isArray(examples)||examples.length>5||examples.some(e=>typeof e?.input!=='string'||typeof e.output!=='string'||e.input.length>2400||e.output.length>2400))return;
    if(!window.__PYODIDE_OFFLINE_GZ__&&runtime)window.__PYODIDE_OFFLINE_GZ__=runtime;
    if(trial!=null&&(typeof trial!=='string'||trial.length>2400))return;
    busy=true;
    try {
      const results=[];
      send({type:'tht-room-read',id});
      for(const e of trial==null?examples:[{input:trial}]){
        const r=await G.runOne(code,trial===''?'':e.input+'\n',1000), actual=G.normalizeOutput(r.stdout);
        results.push({verdict:trial!=null?r.status:r.status==='OK'?(actual===G.normalizeOutput(e.output)?'AC':'WA'):r.status,
          actual:actual.slice(0,3500),error:String(r.error||r.stderr||'').slice(0,2300)});
        send({type:'tht-room-progress',id,passes:results.map(x=>['OK','AC'].includes(x.verdict)),total:trial==null?examples.length:1});
      }
      send({type:'tht-room-result',id,results});
    }catch{send({type:'tht-room-result',id});}
    finally{busy=false;}
  });
}).toString() + ')();';
