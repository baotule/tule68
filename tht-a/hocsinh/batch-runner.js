(function(root){
'use strict';
let runtime;
function payload(){
  if(!runtime)runtime=new Promise((yes,no)=>{
    const s=document.createElement('script');
    s.src=new URL('pyodide/pyodide-offline.js',location.href).href;
    s.onload=()=>root.__PYODIDE_OFFLINE_GZ__?yes(root.__PYODIDE_OFFLINE_GZ__):no(Error('Gói Python không hợp lệ.'));
    s.onerror=()=>{s.remove();no(Error('Không tải được gói Python cục bộ.'));};
    document.head.append(s);
  }).catch(e=>{runtime=null;throw e;});
  return runtime;
}
function inside(){
  if(window===window.parent||self.origin!=='null')return;
  window.THT_STUDENT_ISOLATED=true;
  let busy=false;
  window.addEventListener('message',async e=>{
    if(e.source!==parent||busy||e.data?.type!=='tht-batch-run')return;
    const {id,code,input,limit,data}=e.data;
    if(!Number.isSafeInteger(id)||typeof code!=='string'||code.length>32000||typeof input!=='string')return;
    if(data)window.__PYODIDE_OFFLINE_GZ__=data;
    busy=true;let result;
    try{
      const r=await window.THTGrader.runOne(code,input,limit);
      result={status:r.status,stdout:String(r.stdout||''),ms:r.ms,error:String(r.error||r.stderr||'').slice(0,1500)};
    }catch(_){}
    busy=false;parent.postMessage({type:'tht-batch-result',id,result},'*');
  });
}
function engine(){
  let active=true,seq=0,pending=null,sentRuntime=false;
  const f=document.createElement('iframe');f.hidden=true;f.title='Trình chấm Python cô lập';f.setAttribute('sandbox','allow-scripts');
  const code=(root.THT_GRADER_SOURCE+'('+inside.toString()+')();').replace(/<\/script/gi,'<\\/script');
  const ready=new Promise((ok,no)=>{f.onload=ok;f.onerror=()=>no(Error('Không mở được trình chấm Python.'));});
  f.srcdoc=`<meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; worker-src blob:; connect-src 'none'; base-uri 'none'; form-action 'none'"><script>${code}</script>`;
  function receive(e){
    if(e.origin!=='null'||e.source!==f.contentWindow||e.data?.type!=='tht-batch-result'||!pending||e.data.id!==pending.id)return;
    const {yes,no,tid}=pending;clearTimeout(tid);pending=null;
    if(e.data.result)yes(e.data.result);else no(Error('Trình chấm Python không chạy được. Thử Chrome hoặc Edge.'));
  }
  root.addEventListener('message',receive);document.body.append(f);
  function close(){
    if(!active)return;active=false;root.removeEventListener('message',receive);f.remove();
    if(pending){clearTimeout(pending.tid);pending.no(Error('Đã dừng chấm.'));pending=null;}
  }
  function run(code,input,limit){
    if(!active||pending)return Promise.reject(Error('Trình chấm không sẵn sàng.'));
    return new Promise((yes,no)=>{
      const id=++seq;
      const tid=setTimeout(()=>{pending=null;close();no(Error('Trình chấm Python không phản hồi.'));},45000);
      pending={id,tid,yes,no};
      Promise.all([ready,sentRuntime?null:payload()]).then(([,data])=>{
        if(!active)return;f.contentWindow.postMessage({type:'tht-batch-run',id,code,input,limit,data},'*');sentRuntime=true;
      },e=>{clearTimeout(tid);pending=null;no(e);});
    });
  }
  return {run,close};
}
root.THTBatchRunner=engine;
})(window);
