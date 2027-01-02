(function(){
  'use strict';
  const $=s=>document.getElementById(s), R=window.THTRoom, Ink=window.THTPythonInk;
  const fromFile=location.protocol==='file:';
  const runtimeUrl=new URL('../pyodide/pyodide-offline.js',location.href);
  const q=new URLSearchParams(location.hash.slice(1));
  let room=null, attempt=null, active=0, runId=0, busy=false, timer=null, engine=null, storeFailed=false, verifyFile=false, noticeLevel=0, lastSaved=0, person=null;
  const newAttempt=()=>({started:0,closed:0,reason:'',candidate:'',drafts:[]});
  const key=()=> 'tht-a-student:v1:'+room.id+(person?':'+person.id:'');
  const resumeKey='tht-a-student:resume:v1';
  const err=m=>{$('message').textContent=m||'';};
  const dt=n=>new Intl.DateTimeFormat('vi-VN',{timeZone:'Asia/Ho_Chi_Minh',dateStyle:'short',timeStyle:'short'}).format(n)+' (giờ Việt Nam)';
  let lastView=0;
  function setView(id){
    const next=['lobby','gate','workspace','finished'].indexOf(id);
    if(next!==lastView)Motion4.slide($(id),Math.sign(next-lastView));lastView=next;
    for(const view of ['lobby','gate','workspace','finished'])$(view).hidden=id!==view;
    const entry=id==='lobby'||id==='gate';
    $('entryStage').hidden=!entry;
    $('schoolNote').hidden=!entry;
    $('insideCredit').hidden=entry;
    $('studentBackdrop').hidden=!entry;
    syncSchoolCycle();
  }
  function stopTimer(){if(timer)clearInterval(timer);timer=null;}
  function persist(){
    try{lastSaved=Date.now();attempt.saved=lastSaved;localStorage.setItem(key(),JSON.stringify(attempt));$('saveStatus').textContent=savedLabel();}
    catch{storeFailed=true;$('saveStatus').textContent='Không lưu được bản nháp. Hãy tải tệp bài.';}
  }
  const savedLabel=()=>lastSaved?'Đã lưu lúc '+new Intl.DateTimeFormat('vi-VN',{timeStyle:'medium'}).format(lastSaved):'Lưu bản nháp trên máy';
  function load(r,checkFile=false,who=null){
    trials.clear();custom=false;pane('read');person=who;
    room=r;verifyFile=checkFile;noticeLevel=0;lastSaved=0;$('clockNotice').hidden=true;$('verifyRoom').value='';$('verifyRoomLabel').hidden=!verifyFile;active=0;busy=false;stopTimer();stopEngine();err('');storeFailed=false;
    attempt=newAttempt();
    try{
      if(!verifyFile){localStorage.setItem(resumeKey,JSON.stringify(r));if(person)localStorage.setItem(resumeKey+':person',JSON.stringify(person));else localStorage.removeItem(resumeKey+':person');}
      const data=JSON.parse(localStorage.getItem(key())||'null');
      if(data&&Array.isArray(data.drafts)){
        lastSaved=Number(data.saved)||0;
        attempt={...attempt,started:Number(data.started)||0,closed:Number(data.closed)||0,reason:data.reason,
          candidate:typeof data.candidate==='string'?data.candidate.slice(0,24):'',
          drafts:data.drafts.slice(0,room.tasks.length).map(s=>typeof s==='string'?s.slice(0,32000):'')};
      }
    }catch{storeFailed=true;}
    const s=R.clock(room,attempt,Date.now());
    if(s.state==='closed'){finish(attempt.reason||'expired');return;}
    if(s.state==='active'){workspace();return;}
    $('gateMode').textContent=r.mode==='practice'?'LUYỆN TẬP · KHÔNG TÍNH GIỜ':'VÀO THI · '+r.minutes+' PHÚT';
    $('gateTitle').textContent=r.title;
    $('gateFacts').replaceChildren();
    for(const label of [r.tasks.length+' bài',r.code?'Mã đề '+r.code:'',r.mode==='exam'?r.minutes+' phút':'Không tính giờ'])if(label)append($('gateFacts'),'span',label,'tag');
    $('gateInfo').textContent=r.starts===null?(r.mode==='exam'?'Đồng hồ bắt đầu chạy khi em bấm Bắt đầu làm bài.':'Bài luyện tập không tính giờ.')
      :'Mở lúc '+dt(r.starts)+'; chốt lúc '+dt(r.starts+r.minutes*60000)+'. Vào muộn không được cộng thêm giờ.';
    $('candidateLabel').hidden=!!person;$('namedCandidate').hidden=!person;
    $('namedCandidate').textContent=person?person.name+' · Lớp '+person.className:'';
    $('candidate').value=person?.id||attempt.candidate;$('gateName').value=$('joinName').value;$('gateClass').value=$('joinClass').value;setView('gate');
    tick();timer=setInterval(tick,250);
  }
  function clockText(ms){
    const s=Math.max(0,Math.ceil(ms/1000));
    return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
  }
  function tick(){
    if(!room||!attempt)return;
    const s=R.clock(room,attempt,Date.now());
    if(s.state==='closed'){finish(attempt.reason||'expired');return;}
    $('start').disabled=s.state==='waiting';
    $('start').textContent=s.state==='waiting'?'Mở sau '+clockText(s.left):'Bắt đầu làm bài';
    $('clock').textContent=s.left===null?'Không tính giờ':clockText(s.left);
    $('clock').classList.toggle('soon',s.left!==null&&s.left<=300000);
    if(s.state==='active'&&s.left!==null){const level=s.left<=60000?2:s.left<=300000?1:0;if(level>noticeLevel){noticeLevel=level;$('clockNotice').textContent=level===2?'Còn 1 phút hoặc ít hơn. Em kiểm tra và chốt bài nhé.':'Còn tối đa 5 phút. Em nhớ kiểm tra bài nhé.';$('clockNotice').hidden=false;}}
  }
  function syncDraft(){
    if(!room||!attempt||$('workspace').hidden||attempt.closed)return;
    attempt.drafts[active]=$('code').value;persist();
  }
  function workspace(){
    $('roomTitle').textContent=room.title;
    $('mode').textContent=room.mode==='exam'?'VÀO THI · '+room.minutes+' PHÚT':'LUYỆN TẬP';
    $('roomMeta').textContent=[room.code&&'Mã đề '+room.code,person?person.name+' · '+person.className:'Học sinh '+attempt.candidate,room.tasks.length+' bài'].filter(Boolean).join(' · ');
    setView('workspace');renderTask();tick();stopTimer();if(!attempt.closed)timer=setInterval(tick,250);
  }
  function append(p,tag,text,cl){const el=document.createElement(tag);if(text!==undefined)el.textContent=text;if(cl)el.className=cl;p.append(el);return el;}
  function card(p,t,txt){if(txt){append(p,'h3',t);append(p,'p',txt);}}
  function renderTask(){
    const p=room.tasks[active], body=$('question');body.replaceChildren();$('tasks').replaceChildren();
    room.tasks.forEach((task,i)=>{
      const b=append($('tasks'),'button','Bài '+(i+1)+(attempt.drafts[i]?.trim()?' · Đã viết':''));
      b.type='button';b.setAttribute('aria-current',String(i===active));b.title=task.title;
      b.onclick=()=>{tick();if(attempt.closed||i===active)return;syncDraft();if(busy)$('halt').click();Motion4.slide(document.querySelector('.work-grid'),Math.sign(i-active));active=i;renderTask();};
    });
    append(body,'h2',p.title);
    if(typeof p.largeLimit==='boolean')append(body,'strong',p.largeLimit?'Đội tuyển nâng cao':'Tiểu học');
    $('path4').replaceChildren();$('trial').value=trials.get(active)||'';$('outcome').textContent='';$('halt').hidden=true;
    const xbar=append(body,'div',undefined,'m5-xfade-bar');xbar.setAttribute('role','tablist');
    const tabDe=append(xbar,'button','Đề bài','m5-xfade-btn');tabDe.type='button';tabDe.setAttribute('role','tab');tabDe.setAttribute('aria-selected','true');
    const tabNote=append(xbar,'button','Gợi ý & Lưu ý','m5-xfade-btn');tabNote.type='button';tabNote.setAttribute('role','tab');tabNote.setAttribute('aria-selected','false');
    const paneDe=append(body,'div',undefined,'m5-xfade-pane');
    const paneNote=append(body,'div',undefined,'m5-xfade-pane');paneNote.hidden=true;
    const setTab=which=>{
      const isDe=which==='de';
      paneDe.hidden=!isDe;paneNote.hidden=isDe;
      tabDe.setAttribute('aria-selected',String(isDe));
      tabNote.setAttribute('aria-selected',String(!isDe));
    };
    tabDe.onclick=()=>setTab('de');tabNote.onclick=()=>setTab('note');
    append(paneDe,'p',p.story);card(paneDe,'Yêu cầu',p.requirement);card(paneDe,'Dữ liệu vào',p.inputDesc);
    card(paneDe,'Kết quả',p.outputDesc);card(paneDe,'Ràng buộc',p.constraints);
    p.examples.forEach((e,i)=>{
      const d=append(paneDe,'details');d.open=i===0;append(d,'summary','Ví dụ '+(i+1));
      const g=append(d,'div',undefined,'example');
      for(const [title,val] of [['Dữ liệu vào',e.input],['Kết quả',e.output]]){const v=append(g,'div');append(v,'strong',title);append(v,'pre',val);}
      if(e.explanation)append(d,'p',e.explanation);
    });
    const noteCard=append(paneNote,'div',undefined,'card');
    append(noteCard,'h3','Lời nhắc làm bài');
    const ul=append(noteCard,'ul');
    append(ul,'li','Đọc kỹ dữ liệu vào và kết quả ví dụ trước khi viết mã.');
    append(ul,'li','Dùng Chạy ví dụ để kiểm tra trước khi chốt bài.');
    if(room.notes.length){room.notes.forEach(n=>append(ul,'li',n));}
    p.examples.forEach((e,i)=>{if(e.explanation)append(ul,'li','Ví dụ '+(i+1)+': '+e.explanation);});
    window.Motion5?.inkMarks(paneDe);
    $('points').textContent=p.points+' điểm';$('filename').textContent=p.filename;
    $('code').value=attempt.drafts[active]||'';updateLines();
    testMode(custom);$('cases').replaceChildren();
    $('result').textContent=p.examples.length?'Chưa chạy. Kết quả chỉ tính trên ví dụ công khai.':'Đề không cung cấp ví dụ để chạy thử.';
    $('saveStatus').textContent=storeFailed?'Không lưu được bản nháp. Hãy tải tệp bài.':savedLabel();
  }
  function syncEditorScroll(){
    const ed=$('code'), ink=$('codeInk');
    $('lines').scrollTop=ed.scrollTop;
    ink.scrollTop=ed.scrollTop;ink.scrollLeft=ed.scrollLeft;
  }
  function updateLines(){
    const ed=$('code'), n=ed.value.split('\n').length;
    $('lines').textContent=Array.from({length:n},(_,i)=>i+1).join('\n');
    if(Ink){Ink.paint($('codeInk'),ed.value,ed.value.endsWith('\n')?' ':'');ed.parentElement.classList.add('ink-ready');}
    syncEditorScroll();
    caretInfo();
  }
  function stopEngine(){
    if(engine){clearTimeout(engine.timer);engine.frame.remove();engine.reject?.(Error('Đã dừng chạy ví dụ.'));engine=null;}
    runId++;busy=false;
  }
  let runtimeLoading=null;
  function loadRuntime(){
    if(window.__PYODIDE_OFFLINE_GZ__)return Promise.resolve(window.__PYODIDE_OFFLINE_GZ__);
    if(!runtimeLoading)runtimeLoading=new Promise((ok,no)=>{
      const script=document.createElement('script');script.src=runtimeUrl.href;
      script.onload=()=>window.__PYODIDE_OFFLINE_GZ__?ok(window.__PYODIDE_OFFLINE_GZ__):no(Error('Gói Python không hợp lệ.'));
      script.onerror=()=>{script.remove();no(Error(fromFile?'Không tìm được gói Python. Hãy dùng bản online hoặc kiểm tra thư mục đã giải nén.':'Không tải được Python từ trang Bảng A. Kiểm tra kết nối rồi bấm Chạy ví dụ lần nữa.'));};
      document.head.append(script);
    }).catch(e=>{runtimeLoading=null;throw e;});
    return runtimeLoading;
  }
  function runPython(code,examples,trial){
    if(!engine){
      const f=document.createElement('iframe');f.hidden=true;
      f.title='Trình thực thi Python cục bộ';f.setAttribute('sandbox','allow-scripts');
      const code=(window.THT_GRADER_SOURCE+window.THT_ROOM_RUNNER_SRC).replace(/<\/script/gi,'<\\/script');
      f.srcdoc=`<meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; worker-src blob:; connect-src 'none'; base-uri 'none'; form-action 'none'"><script>${code}</script>`;
      const ready=new Promise((ok,no)=>{f.onload=ok;f.onerror=()=>no(Error('Không tải được trình chạy Python.'));});
      document.body.append(f);engine={frame:f,ready,timer:null,reject:null};
    }
    const e=engine,id=++runId;
    return new Promise((resolve,reject)=>{
      e.reject=reject;e.id=id;e.resolve=resolve;
      e.timer=setTimeout(()=>{if(engine===e)stopEngine();reject(Error('Trình chạy Python không phản hồi.'));},45000);
      Promise.all([e.ready,e.hasRuntime?null:loadRuntime()]).then(([,runtime])=>{
        if(engine!==e)return;
        e.frame.contentWindow.postMessage({type:'tht-room-run',id,code,examples,runtime,trial},'*');
        e.hasRuntime=true;
      },error=>{if(engine===e){clearTimeout(e.timer);e.reject=null;stopEngine();}reject(error);});
    });
  }
  window.addEventListener('message',ev=>{
    if(!engine||ev.source!==engine.frame.contentWindow||ev.origin!=='null')return;
    const {type,id,results}=ev.data||{};
    if(id===engine.id&&busy&&type==='tht-room-read')Motion4.progress($('path4'),0,1,[],'read');
    if(id===engine.id&&busy&&type==='tht-room-progress'){
      const {passes,total}=ev.data;
      if(Array.isArray(passes)&&Number.isInteger(total)&&total>=1&&total<=5)Motion4.progress($('path4'),passes.length,total,passes);
    }
    if(type==='tht-room-status'){if(busy&&!attempt?.closed)$('result').textContent='Đang nạp Python lần đầu…';return;}
    if(type!=='tht-room-result'||id!==engine.id)return;
    clearTimeout(engine.timer);const yes=engine.resolve,no=engine.reject;engine.reject=null;
    if(!Array.isArray(results)){no(Error('Không chạy được Python trên trình duyệt này. Hãy thử Chrome hoặc Edge.'));return;}
    yes(results);
  });
  function saveBlob(content,name,type){
    const a=document.createElement('a'),url=URL.createObjectURL(new Blob([content],{type}));a.href=url;a.download=name;a.click();
    setTimeout(()=>URL.revokeObjectURL(url),2000);
  }
  const trials=new Map();
  let custom=false;
  function pane(key){
    const names=['read','write','result'],old=names.indexOf($('workspace').dataset.pane);
    $('workspace').dataset.pane=key;
    if(old!==names.indexOf(key)&&innerWidth<900)Motion4.slide(document.querySelector('.work-grid'),Math.sign(names.indexOf(key)-old));
    for(const b of document.querySelectorAll('[data-view]')){
      b.setAttribute('aria-selected',String(b.dataset.view===key));b.tabIndex=b.dataset.view===key?0:-1;
    }
  }
  const viewTabs=[...document.querySelectorAll('[data-view]')];
  const narrow=matchMedia('(max-width:899px)');
  function tabRoles(){
    for(const [i,selector] of ['.question','.editor','.result-section'].entries()){
      const tab=viewTabs[i],panel=document.querySelector(selector);
      panel.id='panel-'+tab.dataset.view;tab.id='tab-'+tab.dataset.view;tab.setAttribute('aria-controls',panel.id);
      if(narrow.matches){panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby',tab.id);}
      else{panel.removeAttribute('role');panel.removeAttribute('aria-labelledby');}
    }
  }
  tabRoles();narrow.addEventListener('change',tabRoles);
  viewTabs.forEach((b,i)=>{
    b.onclick=()=>pane(b.dataset.view);
    b.onkeydown=e=>{
      const dest={Home:0,End:2,ArrowLeft:(i+2)%3,ArrowRight:(i+1)%3}[e.key];
      if(dest===undefined)return;
      e.preventDefault();viewTabs[dest].click();viewTabs[dest].focus();
    };
  });
  function testMode(value){
    custom=value;$('customBox').hidden=!value;
    $('examplesMode').setAttribute('aria-pressed',String(!value));
    $('customMode').setAttribute('aria-pressed',String(value));
    $('run').textContent=value?'Chạy thử':'Chạy ví dụ';
    $('run').disabled=busy||(!value&&!room.tasks[active].examples.length);
  }
  $('examplesMode').onclick=()=>testMode(false);
  $('customMode').onclick=()=>testMode(true);
  $('trial').oninput=()=>trials.set(active,$('trial').value);
  $('copyExample').onclick=()=>{$('trial').value=room.tasks[active].examples[0]?.input||'';$('trial').oninput();};
  $('clearTrial').onclick=()=>{$('trial').value='';$('trial').oninput();};
  $('halt').onclick=()=>{stopEngine();$('path4').replaceChildren();$('result').textContent='Đã dừng chạy.';$('halt').hidden=true;testMode(custom);};
  $('showTitle').onclick=()=>{$('fullTitle').textContent=room.title;$('titleDialog').showModal();};
  $('quickToggle').onclick=()=>{$('quick').hidden=!$('quick').hidden;};
  for(const b of document.querySelectorAll('[data-put]'))b.onclick=()=>{
    const t=$('code'),s=b.dataset.put,k=t.selectionStart;
    t.setRangeText(s,k,t.selectionEnd,'end');
    t.setSelectionRange(k+1,k+1);t.dispatchEvent(new Event('input'));t.focus();
  };
  function size(){document.documentElement.style.setProperty('--viewport',(window.visualViewport?.height||innerHeight)+'px');}
  window.visualViewport?.addEventListener('resize',size);size();
  $('run').onclick=async()=>{
    tick();if(busy||!attempt||attempt.closed)return;
    const code=$('code').value,p=room.tasks[active], selected=active,current=room;
    if(!code.trim()){err('Em hãy viết mã Python trước khi chạy.');return;}
    syncDraft();err('');busy=true;$('run').disabled=true;$('cases').replaceChildren();$('result').textContent='Đang chạy ví dụ…';
    const ticket=runId+1;
    try{
      pane('result');Motion4.progress($('path4'),0,1,[],'load');$('halt').hidden=false;$('outcome').textContent='';
      const solo=custom;
      const results=await runPython(code,p.examples,solo?$('trial').value:null);
      tick();if(room!==current||attempt.closed||selected!==active)return;
      if(ticket!==runId)return;
      document.querySelector('.result-section').scrollTop=0;
      if(solo){
        const x=results[0];$('result').textContent=x.verdict==='OK'?'Kết quả chạy thử · Không tính điểm':x.verdict==='TLE'?'Quá thời gian':Ink.hint(x.error,code);
        append($('cases'),'pre',x.actual||x.error||'(không in gì)');return;
      }
      const passed=results.filter(x=>x.verdict==='AC').length;
      $('result').textContent=passed+'/'+results.length+' ví dụ đúng · Không phải điểm chấm cuối';
      const label={AC:'Đúng',WA:'Chưa đúng',TLE:'Quá thời gian (TLE)',RE:'Lỗi Python'};
      $('outcome').textContent=passed===results.length?'Đúng':'Chưa đúng';
      if(results.length>0&&passed===results.length)window.Motion5?.confetti($('run'));
      results.forEach((x,i)=>{
        const c=append($('cases'),'details',undefined,'case '+(x.verdict==='AC'?'pass':'fail'));
        c.open=i===(passed===results.length?0:results.findIndex(v=>v.verdict!=='AC'));
        const badge=append(append(c,'summary','Ví dụ '+(i+1)+' · '),'span',undefined,'run-badge');
        if(x.verdict==='AC')badge.innerHTML=Ink.check;
        badge.append(label[x.verdict]||'Không xác định');
        const got=String(x.actual??'').slice(0,3500)||'(không có kết quả)';
        if(x.verdict==='WA'){
          append(c,'p',window.explainOutput('Ví dụ '+(i+1),x.actual,p.examples[i].output,p.examples[i].input));
          const row=append(c,'div',undefined,'run-compare');
          for(const [title,data] of [['Kết quả mong đợi',p.examples[i].output],['Kết quả của em',got]]){
            const col=append(row,'div');append(col,'strong',title);append(col,'pre',data);
          }
        }else if(x.verdict==='AC'||x.actual)append(c,'pre',got,'run-output');
        if(x.error){
          if(x.verdict!=='TLE')append(c,'p',Ink.hint(x.error,code),'run-hint');
          const trace=append(c,'details');append(trace,'summary','Chi tiết lỗi');append(trace,'pre',String(x.error).slice(0,2300),'run-hint');
        }
      });
    }catch(e){if(ticket===runId&&room===current&&!attempt.closed){$('path4').replaceChildren();$('result').textContent=e.message;}}
    finally{if(ticket===runId&&room===current){busy=false;$('halt').hidden=true;testMode(custom);}}
  };
  function finish(reason){
    if(!attempt.closed){if(reason!=='expired')syncDraft();attempt.closed=Date.now();attempt.reason=reason;persist();}
    stopTimer();stopEngine();if($('confirmSubmit').open)$('confirmSubmit').close();
    $('finishHeading').textContent=attempt.reason==='expired'?'Đã hết giờ làm bài':'Đã chốt bài';
    $('receipt').textContent=[person?.name,person?.className,'Đề '+room.code,attempt.drafts.filter(x=>x?.trim()).length+'/'+room.tasks.length+' bài đã viết',dt(attempt.closed)].filter(Boolean).join(' · ');
    setView('finished');$('exportFinal').focus();
  }
  async function studentIdentity(name,className,code=''){
    name=name.trim().replace(/\s+/g,' ');className=className.trim();code=code.trim();
    if(!/^[\p{L}\p{M} .'-]{2,60}$/u.test(name)||!/^[\p{L}\p{M}0-9 ._/-]{1,15}$/u.test(className))throw Error('Em kiểm tra lại họ tên và lớp nhé.');
    if(code&&!/^[A-Za-z0-9_-]{1,24}$/.test(code))throw Error('Mã học sinh dùng tối đa 24 chữ không dấu, số, gạch ngang hoặc gạch dưới.');
    const identity=new TextEncoder().encode(name.normalize('NFC').toLocaleLowerCase('vi')+'|'+className.normalize('NFC').toUpperCase());
    const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',identity))).slice(0,8).map(x=>x.toString(16).padStart(2,'0')).join('').toUpperCase();
    return {name,className,id:'HS-'+hash,code:code||'HS-'+hash};
  }
  $('start').onclick=async()=>{
    tick();if(!room||attempt.closed||$('start').disabled)return;
    const current=room;
    if(verifyFile){
      const typed=$('verifyRoom').value.trim().toUpperCase();
      if(!typed||![room.id,room.code].filter(Boolean).some(x=>x.toUpperCase()===typed)){
        err('Mã chưa khớp. Em nhập mã đề hoặc mã phiên thầy đã ghi trên phiếu.');$('verifyRoom').focus();return;
      }
    }
    if(!person){
      try{
        const who=await studentIdentity($('gateName').value,$('gateClass').value,$('candidate').value);
        if(room!==current||!attempt||attempt.started||attempt.closed)return;
        trials.clear();custom=false;pane('read');person=who;
        let prior;try{prior=JSON.parse(localStorage.getItem(key())||'null');}catch{}
        if(prior&&Array.isArray(prior.drafts)){load(room,false,person);if(attempt.started||attempt.closed)return;}
      }catch(e){err(e.message);return;}
    }
    verifyFile=false;
    try{localStorage.setItem(resumeKey,JSON.stringify(room));localStorage.setItem(resumeKey+':person',JSON.stringify(person));}catch{}
    attempt.candidate=person.code||person.id;attempt.started=Date.now();persist();err('');workspace();$('code').focus();
  };
  const goBack=()=>{
    stopTimer();stopEngine();room=null;attempt=null;person=null;
    try{localStorage.removeItem(resumeKey);localStorage.removeItem(resumeKey+':person');}catch{}
    try{history.replaceState(null,'',location.href.split('#')[0]);}catch{}
    setView('lobby');err('');
  };
  $('back').onclick=goBack;$('doneBack').onclick=goBack;
  $('demo').onclick=()=>load(R.normalize({...window.THT_DEMO_ROOM,id:'demo-'+Date.now().toString(36)}));
  $('join').onclick=()=>{
    const on=$('joinPanel').hidden;
    $('joinPanel').hidden=!on;$('join').setAttribute('aria-expanded',String(on));err('');
    if(on)$('joinLink').focus();
  };
  const shortForm=$('shortJoin'), compact=window.THTShortRoom;
  shortForm.hidden=fromFile;
  $('joinCode').addEventListener('input',()=>{
    $('shortJoinError').textContent='';
    if(compact.normalize($('joinCode').value).length>=8)try{compact.decode($('joinCode').value);}catch(e){$('shortJoinError').textContent=e.message;}
  });
  shortForm.onsubmit=async e=>{
    e.preventDefault();$('shortJoinError').textContent='';
    const btn=$('shortJoinButton');btn.disabled=true;
    try{
      const recipe=compact.decode($('joinCode').value);
      const who=await studentIdentity($('joinName').value,$('joinClass').value);
      const r=await window.THTPublicRoom.load(recipe);
      history.replaceState(null,'',location.href.split('#')[0]);
      load(r,false,who);
    }catch(e){$('shortJoinError').textContent=e.message||'Chưa mở được phòng.';}
    finally{btn.disabled=false;}
  };
  $('joinOpen').onclick=()=>{
    try {
      const u=new URL($('joinLink').value.trim(),location.href);
      const here=new URL('./',location.href), other=new URL('./',u);
      const h=new URLSearchParams(u.hash.slice(1)), data=h.get('room'), ma=h.get('ma');
      const valid=[here.pathname,new URL('../student/',location.href).pathname,new URL('../hs/',location.href).pathname].includes(other.pathname);
      if(u.origin===location.origin&&valid&&ma){$('joinCode').value=ma;$('joinName').focus();return;}
      if(u.origin!==location.origin||!valid||!data)throw Error('Dùng đúng link Phòng làm bài Bảng A do giáo viên gửi.');
      const selected=R.decode(data);history.replaceState(null,'',location.pathname+u.search+u.hash);load(selected);
    }catch(e){err(e.message||'Không đọc được link phòng thi.');}
  };
  $('joinLink').addEventListener('keydown',e=>{if(e.key==='Enter')$('joinOpen').click();});

  $('file').onchange=async()=>{
    const f=$('file').files[0];$('file').value='';if(!f)return;
    try{if(f.size>R.MAX)throw Error('Tệp đề vượt 100 KB.');load(R.parse(await f.text()),true);}catch(e){err(e.message);}
  };
  Motion4.hold($('confirmSubmit'));
  $('submit').onclick=()=>{tick();if(!attempt.closed){syncDraft();const missing=room.tasks.filter((_,i)=>!attempt.drafts[i]?.trim()).length;$('submitMissing').textContent=missing?'Em còn '+missing+' bài chưa viết mã.':'Em đã viết mã cho tất cả các bài.';$('confirmSubmit').showModal();}};
  $('confirmSubmit').addEventListener('close',()=>{if($('confirmSubmit').returnValue==='submit'&&attempt&&!attempt.closed)finish('submitted');});
  $('code').addEventListener('input',()=>{tick();if(!attempt.closed){syncDraft();updateLines();}});
  $('code').addEventListener('scroll',syncEditorScroll);
  const editor=$('code'), edit=window.THTCodeEdit.bind(editor);
  function caretInfo(){
    const parts=editor.value.slice(0,editor.selectionStart).split('\n');
    $('cursorPos').textContent=(document.documentElement.lang==='en'?'Line ':'Dòng ')+parts.length+(document.documentElement.lang==='en'?', column ':', cột ')+(parts.at(-1).length+1);
  }
  for(const type of ['keyup','click','select','tht-caret'])editor.addEventListener(type,caretInfo);
  document.addEventListener('selectionchange',()=>{if(document.activeElement===editor)caretInfo();});
  editor.addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();$('run').click();}});
  for(const b of document.querySelectorAll('[data-edit]')){
    b.addEventListener('pointerdown',e=>e.preventDefault());
    b.onclick=()=>{tick();if(!attempt?.closed)edit(b.dataset.edit);};
  }
  let font=16;
  for(const [id,d] of [['fontMinus',-1],['fontPlus',1]])$(id).onclick=()=>{
    font=Math.max(12,Math.min(24,font+d));document.querySelector('.editor').style.setProperty('--editor-font',font+'px');syncEditorScroll();
  };
  $('downloadPy').onclick=()=>{tick();if(attempt.closed)return;syncDraft();saveBlob(attempt.drafts[active]||'',room.tasks[active].filename,'text/x-python');};
  function submission(){
    const data={format:'tht-a-bai-lam',version:1,roomId:room.id,examCode:room.code,candidate:attempt.candidate||'A',
      ...(person?{studentName:person.name,className:person.className}:{}),
      started:attempt.started||null,finished:attempt.closed,reason:attempt.reason,authority:'client',
      answers:room.tasks.map((t,i)=>({task:i+1,filename:t.filename,code:attempt.drafts[i]||''}))};
    return data;
  }
  let qrSession=0;
  $('showTransfer').onclick=async()=>{
    const version=++qrSession,box=$('transferBody');
    box.replaceChildren();$('transferDialog').showModal();
    try{
      const parts=await THTTransfer.encode(submission());
      if(version!==qrSession||!$('transferDialog').open)return;
      let page=0;
      const title=append(box,'p',''),img=append(box,'img');
      img.alt='Mã QR bài làm cho giáo viên';img.style.cssText='width:min(68vh,100%);image-rendering:pixelated';
      const prev=append(box,'button','Phần trước'),next=append(box,'button','Phần sau');
      function draw(){
        const qr=window.qrcode(0,'L');qr.addData(parts[page]);qr.make();
        img.src=qr.createDataURL(4,16);title.textContent='Phần '+(page+1)+' / '+parts.length+' · Chỉ đưa mã cho giáo viên.';
        prev.disabled=!page;next.disabled=page===parts.length-1;
      }
      prev.onclick=()=>{page--;draw()};next.onclick=()=>{page++;draw()};draw();
    }catch{box.textContent='Không tạo được QR hoặc bài quá dài. Em hãy tải tệp JSON.';}
  };
  $('transferDialog').onclose=()=>{qrSession++;$('transferBody').replaceChildren()};
  $('exportFinal').onclick=()=>{
    const data=submission();
    saveBlob(JSON.stringify(data,null,2),'bai-lam-'+room.id.slice(0,30)+'-'+data.candidate+'.json','application/json');
  };
  window.addEventListener('storage',ev=>{
    if(!room||!attempt||attempt.closed||ev.key!==key()||!ev.newValue)return;
    try{const saved=JSON.parse(ev.newValue);if(saved.closed){attempt=saved;finish(saved.reason);}}catch{}
  });
  window.addEventListener('pageshow',tick);document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick();});
  const appTheme=window.THTAppearance, modes=appTheme.modes, names=appTheme.names;
  let appearance=appTheme.load();
  function renderTheme(){
    const i=modes.indexOf(appearance), btn=$('theme');
    appTheme.paint(appearance);
    const glyph=appTheme.glyph(appearance);
    if(btn.dataset.mode!==glyph){btn.dataset.previous=btn.dataset.mode;btn.dataset.mode=glyph;}
    const en=document.documentElement.lang==='en', labels=en?['Auto','Light','Dark']:names;
    const label=(en?'Theme: ':'Giao diện: ')+labels[i];
    btn.setAttribute('aria-label',label);btn.title=label;
  }
  $('theme').addEventListener('click',()=>{
    $('theme').classList.add('theme-moving');
    appearance=appTheme.nextMode(appearance);
    appTheme.save(appearance);
    renderTheme();
  });
  appTheme.menu($('themeMenuBtn'),code=>{
    window.THTStudentWords.setLang(code);
    renderTheme();
  });
  window.Motion5?.classWheel($('joinClass'));
  window.Motion5?.classWheel($('gateClass'));
  appTheme.watch(pref=>{if(appearance!==pref){appearance=pref;renderTheme();}},renderTheme);
  renderTheme();

  const schoolSayings=[
    ['Có công mài sắt, có ngày nên kim.','Tục ngữ Việt Nam'],
    ['Muốn sang thì bắc cầu Kiều,\nMuốn con hay chữ thì yêu lấy thầy.','Ca dao Việt Nam'],
    ['Mỗi lần sửa một lỗi, em lại hiểu bài thêm một chút.','Lời nhắc phòng Tin'],
    ['Công cha như núi Thái Sơn,\nNghĩa mẹ như nước trong nguồn chảy ra.','Ca dao Việt Nam'],
    ['Đi một ngày đàng, học một sàng khôn.','Tục ngữ Việt Nam'],
    ['Tôn sư trọng đạo.','Thành ngữ'],
    ['Học thầy không tày học bạn.','Tục ngữ Việt Nam'],
    ['Bầu ơi thương lấy bí cùng,\nTuy rằng khác giống nhưng chung một giàn.','Ca dao Việt Nam'],
    ['Uống nước nhớ nguồn.','Tục ngữ Việt Nam'],
    ['Ăn quả nhớ kẻ trồng cây.','Tục ngữ Việt Nam'],
    ['Một cây làm chẳng nên non,\nBa cây chụm lại nên hòn núi cao.','Ca dao Việt Nam'],
    ['Học ăn, học nói, học gói, học mở.','Tục ngữ Việt Nam'],
    ['Tiên học lễ, hậu học văn.','Châm ngôn giáo dục'],
    ['Bài khó thì chia nhỏ, làm từng bước.','Lời nhắc phòng Tin'],
    ['Khi bạn gặp khó, hãy gợi ý thay vì làm hộ.','Lời nhắc phòng Tin'],
    ['Một lời cảm ơn nhỏ cũng làm ngày của ai đó vui hơn.','Lời nhắc mỗi ngày']
  ];
  let sayingIndex=Math.floor((Date.now()+7*3600000)/86400000)%schoolSayings.length;
  function renderSchoolSaying(){
    const [line,type]=schoolSayings[sayingIndex];
    $('schoolSaying').textContent=line;
    $('schoolSayingType').textContent=type;
  }
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let schoolTimer=null, quotePaused=false, quoteHover=false;
  function syncSchoolCycle(){
    clearTimeout(schoolTimer);schoolTimer=null;
    const reduced=motion.matches||document.documentElement.hasAttribute('data-still');
    const control=$('pauseSchoolSaying');
    control.hidden=reduced;
    control.dataset.paused=String(quotePaused);
    const label=quotePaused?'Tiếp tục đổi lời hay':'Tạm dừng đổi lời hay';
    control.setAttribute('aria-label',label);control.title=label;
    if($('schoolNote').hidden||document.hidden||reduced||quoteHover||quotePaused)return;
    schoolTimer=setTimeout(()=>{
      sayingIndex=(sayingIndex+1)%schoolSayings.length;
      renderSchoolSaying();syncSchoolCycle();
    },12000);
  }
  $('schoolNote').addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){quoteHover=true;syncSchoolCycle();}});
  $('schoolNote').addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){quoteHover=false;syncSchoolCycle();}});
  $('pauseSchoolSaying').onclick=()=>{quotePaused=!quotePaused;syncSchoolCycle();};
  document.addEventListener('visibilitychange',syncSchoolCycle);
  motion.addEventListener?.('change',syncSchoolCycle);
  new MutationObserver(syncSchoolCycle).observe(document.documentElement,{attributes:true,attributeFilter:['data-still']});
  renderSchoolSaying();syncSchoolCycle();
  const demoCode=['def so_sanh(a, b):','    if a == b:','        print("Hai số bằng nhau")','    else:','        print(max(a, b))','','so_sanh(7, 7)'].join('\n');
  let shown=demoCode.length, stay=0;
  function project(n){
    if(Ink)Ink.paint($('projectionInk'),demoCode.slice(0,n));
    else $('projectionInk').textContent=demoCode.slice(0,n);
    $('projectionResult').classList.toggle('on',n===demoCode.length);
  }
  project(shown);
  motion.addEventListener?.('change',()=>{shown=demoCode.length;stay=0;project(shown);});
  setInterval(()=>{
    if(motion.matches||document.documentElement.hasAttribute('data-still')||document.hidden||$('entryStage').hidden)return;
    if(shown===demoCode.length){if(++stay<76)return;shown=0;stay=0;}
    else shown=Math.min(demoCode.length,shown+2);
    project(shown);
  },78);
  $('teacherLink').hidden=fromFile;
  window.THTStudentWords.setup(null,()=>{caretInfo();renderTheme();});
  if(q.has('ma')&&!fromFile){$('joinCode').value=q.get('ma');$('joinName').focus();}
  else if(q.has('room')){try{load(R.decode(q.get('room')));}catch(e){err(e.message);}}
  else if(window.THT_PACK_ROOM)load(R.normalize(window.THT_PACK_ROOM));
  else {try{const last=localStorage.getItem(resumeKey);if(last)load(R.parse(last),false,JSON.parse(localStorage.getItem(resumeKey+':person')||'null'));}catch{}}
})();
