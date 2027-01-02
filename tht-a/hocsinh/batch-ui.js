(function(){
'use strict';
const $=id=>document.getElementById(id), F=window.THTBatchFormat,R=window.THTRoom;
const area=$('batchGrader');if(!area)return;
const files=$('batchFiles'), drop=$('batchDrop'), notice=$('batchStatus'), out=$('batchTable');
let rows=[],loadedRooms=new Map(),worker=null,working=false,max=0, count=0;
const say=s=>{notice.textContent=s;};
function node(p,t,s){const n=document.createElement(t);if(s!=null)n.textContent=s;p.append(n);return n;}
const journalKey=window.THTPreview?.key('tht-a:v1:grade-history')||'tht-a:v1:grade-history';
let rounds=[],roundId=null,unreadable=false;
const warn=()=>$('ledgerWarning').textContent='Chưa lưu được trên máy. Hãy sao lưu JSON hoặc xuất CSV.';
// Tệp sao lưu chỉ khôi phục kết quả cục bộ. Bài nộp luôn đi qua F.parse.
function validate(data){
 if(!Array.isArray(data))throw Error();
 const ids=new Set();
 return data.map(r=>{
  if(!Array.isArray(r?.rows)||!r.rows.length||r.rows.length>200||
    typeof r.name!=='string'||!r.name.trim()||r.name.length>180||
    typeof r.id!=='string'||!r.id||ids.has(r.id)||!Number.isSafeInteger(r.date)||r.date<0)throw Error();
  ids.add(r.id);
  const restored=r.rows.map(raw=>{
   const row=F.parse(JSON.stringify({...raw,format:'tht-a-bai-lam',version:1,report:undefined}));
   if(typeof raw.className!=='string'||typeof raw.studentName!=='string'||row.className!==raw.className||
      row.studentName!==raw.studentName||raw.error!=null&&typeof raw.error!=='string')throw Error();
   row.error=raw.error||'';
   if(raw.report==null)return row;
   if(!Array.isArray(raw.report)||raw.report.length!==row.answers.length||
      !Number.isFinite(raw.max)||raw.max<0||raw.max>Number.MAX_SAFE_INTEGER)throw Error();
   let total=0;
   const report=raw.report.map(part=>{
    if(!Number.isFinite(part?.score)||part.score<0||!Array.isArray(part.results)||
       part.score>0&&!part.results.length)throw Error();
    total+=part.score;
    const results=part.results.map(test=>{
     if(!['AC','WA','RE','TLE','MLE','CE','IE'].includes(test?.verdict)||
        ![1,2].includes(Number(test.subtest))||!['string','number'].includes(typeof test.label)||
        test.error!=null&&typeof test.error!=='string')throw Error();
     return {label:test.label,subtest:Number(test.subtest),verdict:test.verdict,error:test.error||''};
    });
    return {score:part.score,results};
   });
   if(total>raw.max+1e-8)throw Error();
   // Bản cũ có thể ghi cả lỗi và điểm trước đó. Không tính điểm ấy vào đợt lỗi.
   row.report=report;row.max=raw.max;
   if(row.error)row.error='Điểm lịch sử trước lỗi · '+row.error.replace(/^Điểm lịch sử trước lỗi · /,'');
   return row;
  });
  return {id:r.id,name:r.name,date:r.date,rows:restored};
 });
}
try{rounds=validate(JSON.parse(localStorage.getItem(journalKey)||'[]'));}catch{unreadable=true;warn();}
function refresh(){
 $('roundList').replaceChildren(...rounds.map(r=>new Option(r.name,r.id)));
 if(roundId)$('roundList').value=roundId;
}
function write(){
 window.THTContest.invalidate();
 refresh();
 try{
  if(unreadable)throw Error();
  localStorage.setItem(journalKey,JSON.stringify(rounds));$('ledgerWarning').textContent='';
 }catch{warn();}
}
function save(){
 if(!rows.length)return;
 roundId??=crypto.randomUUID();
 const name=$('roundName').value.trim()||new Date().toLocaleString('vi-VN');
 $('roundName').value=name;
 rounds=[{id:roundId,name,date:Date.now(),rows},...rounds.filter(r=>r.id!==roundId)];
 write();
}
$('roundName').onchange=save;
$('restoreRound').onclick=()=>{
 const r=rounds.find(x=>x.id===$('roundList').value);if(!r)return;
 roundId=r.id;rows=r.rows;$('roundName').value=r.name;
 count=Math.max(0,...rows.map(x=>x.answers.length));render();
};
$('removeRound').onclick=()=>{
 const id=$('roundList').value;
 if(!id||!confirm('Xóa hẳn đợt chấm đã chọn khỏi máy?'))return;
 if(id===roundId)$('batchClear').click();
 rounds=rounds.filter(r=>r.id!==id);write();
};
$('backupRounds').onclick=()=>window.THTUtils.downloadBlob(new Blob([JSON.stringify(rounds)],{type:'application/json'}),'so-diem.json');
$('importRounds').onchange=async e=>{
 try{
  const incoming=validate(JSON.parse(await e.target.files[0].text()));
  if(working||unreadable)throw Error();
  rounds=[...incoming.map(r=>({...r,id:crypto.randomUUID()})),...rounds];write();say('Đã nhập '+incoming.length+' đợt vào sổ hiện tại.');
 }catch{say('Tệp sổ điểm không hợp lệ.');}
 e.target.value='';
};
refresh();
window.THTContest.setup(()=>rounds,add);
function duration(row){return row.started?String(Math.floor((row.finished-row.started)/60000))+' phút '+Math.floor((row.finished-row.started)%60000/1000)+' giây':'Chưa bắt đầu';}
const note=row=>rows.filter(r=>r.roomId===row.roomId&&r.candidate.toUpperCase()===row.candidate.toUpperCase()).length>1?'Trùng mã học sinh':'';
const stage=row=>row.reason==='submitted'?'Đã chốt':'Hết giờ';
function columns(){return ['Mã học sinh','Họ tên','Lớp','Mã đề','Mã phiên',...Array.from({length:count},(_,i)=>'Bài '+(i+1)),'Tổng','Thang điểm','Thời gian','Trạng thái','Ghi chú'];}
function cells(row,format=false){
  const current=row.error?null:row.report;
  const points=Array.from({length:count},(_,i)=>current?.[i]?.score??'');
  const total=current?Math.round(current.reduce((n,r)=>n+r.score,0)*100)/100:'';
  return [row.candidate,row.studentName,row.className,row.examCode,row.roomId,...points,format&&total!==''?total+' / '+row.max:total,current?row.max:'',duration(row),stage(row),[note(row),row.error].filter(Boolean).join(' · ')];
}
function render(){
  $('ledger').disabled=working;
  out.replaceChildren();const has=rows.length>0;
  if(!working){
    $('gradePath').replaceChildren();$('classPath').replaceChildren();
    const complete=rows.filter(r=>r.report&&!r.error);
    if(complete.length)Motion4.progress($('classPath'),complete.length,rows.length,complete.map(r=>r.report.every(x=>x.results.length&&x.results.every(v=>v.verdict==='AC'))));
  }else $('classChart').replaceChildren();
  $('batchRun').disabled=!has||working;$('batchStop').disabled=!working;
  $('batchClear').disabled=!has||working;files.disabled=working;
  $('batchCsv').disabled=working||!has;$('batchPrint').disabled=$('batchCsv').disabled;
  if(!working){
    const groups=Map.groupBy?Map.groupBy(rows,r=>r.roomId):rows.reduce((m,r)=>m.set(r.roomId,[...(m.get(r.roomId)||[]),r]),new Map());
    const box=$('classChart');box.replaceChildren();
    if(!groups.size)Motion4.chart(box,[]);
    for(const [id,data] of groups){
      const section=node(box,'section');node(section,'b',id);Motion4.chart(node(section,'div'),data);
    }
  }
  if(!has)return;
  const t=node(out,'table');t.className='data-table';const head=node(node(t,'thead'),'tr');
  for(const c of columns()){const th=node(head,'th',c);th.scope='col';}
  const body=node(t,'tbody');
  for(const row of rows){
    const tr=node(body,'tr');cells(row,true).forEach((v,i)=>{
      const td=node(tr,'td');if(i!==0){td.textContent=v;return;}
      const b=node(td,'button',v);b.type='button';b.className='btn btn-sm';b.onclick=()=>show(row,b);
    });
  }
}
function show(row,opener){
  const dlg=$('batchDetail'), d=$('batchDetailBody');d.replaceChildren();
  $('batchDetailTitle').textContent='Bài làm của '+row.candidate;
  if(row.error)node(d,'p',row.error);
  for(const [i,a] of row.answers.entries()){
    const part=node(d,'details');part.open=i===0;
    node(part,'summary','Bài '+a.task+' · '+a.filename+(row.report?' · '+row.report[i].score+' điểm':''));
    const pre=node(part,'pre',a.code||'Chưa viết mã.');pre.className='batch-code';
    if(row.report?.[i]?.results?.length){
      const li=node(part,'ul');
      for(const result of row.report[i].results)node(li,'li',result.label+' · Subtest '+result.subtest+' · '+result.verdict+(result.error?' · '+result.error:''));
    }
  }
  dlg.showModal();dlg.addEventListener('close',()=>opener.focus(),{once:true});
}
async function add(list){
  if(working)return;
  const errors=[],accepted=[];
  for(const f of Array.from(list).slice(0,200)){
    try{
      if(f.size>F.MAX)throw Error('Tệp vượt 270 KB.');
      const text=await f.text();
      let meta;try{meta=JSON.parse(text.replace(/^\uFEFF/,''));}catch{}
      if(meta?.format===R.FORMAT){
        const room=R.parse(text);loadedRooms.set(room.id,room);accepted.push('đề '+room.code);continue;
      }
      if(rows.length>=200)throw Error('Mỗi lượt tối đa 200 bài làm.');
      const row=F.parse(text);
      if(rows.some(r=>r.candidate===row.candidate&&r.roomId===row.roomId&&r.finished===row.finished&&JSON.stringify(r.answers)===JSON.stringify(row.answers)))throw Error('Tệp này đã được nạp.');
      rows.push(row);accepted.push(row.candidate);
    }catch(e){errors.push(f.name+': '+e.message);}
  }
  count=Math.max(0,...rows.map(r=>r.answers.length),count);
  say((accepted.length?'Đã nạp '+accepted.length+' tệp. ':'')+errors.join(' | '));
  rows.sort((a,b)=>a.roomId.localeCompare(b.roomId));save();
  render();
}
files.addEventListener('change',()=>{add([...files.files]);files.value='';});
drop.addEventListener('dragover',e=>{e.preventDefault();if(!working)e.dataTransfer.dropEffect='copy';});
drop.addEventListener('drop',e=>{e.preventDefault();add([...e.dataTransfer.files]);});
$('batchHistory').onclick=()=>document.querySelector('[data-tab="history"]').click();
$('batchClear').onclick=()=>{if(window.THTContest.isScanning()){say('Đang đọc QR. Hãy chờ đọc xong.');return;}roundId=null;$('roundName').value='';rows=[];loadedRooms.clear();max=0;count=0;say('Đã xóa bài và kết quả khỏi phiên này.');render();};
$('batchStop').onclick=()=>{working=false;worker?.close();say('Đã dừng. Các kết quả đã chấm vẫn còn.');};
$('batchRun').onclick=async()=>{
  if(working)return;
  if(window.THTContest.isScanning()){say('Đang đọc QR. Hãy chờ đọc xong rồi chấm.');return;}
  const state=window.THTApp?.state, exam=state?.currentExam;
  // Giữ nguyên đợt có kết quả, kể cả khi lần mới bị dừng giữa bài.
  if(rows.some(r=>r.report)){
    roundId=null;
    $('roundName').value='Chấm lại · '+new Date().toLocaleString('vi-VN');
  }
  rows=rows.map(({report,max,error,...submission})=>({...submission,error:'Chưa chấm'}));
  $('classPath').replaceChildren();Motion4.progress($('gradePath'),0,1,[],'load');
  working=true;save();render();say('Đang nạp Python và đối chiếu mã phòng…');
  try{
    const known=F.savedRooms(),cache=new Map();
    worker=window.THTBatchRunner();
    let done=0;
    for(const [ix,row] of rows.entries()){
      if(!working||state.currentExam!==exam)break;
      row.error='Đang chấm';
      try{
        let room=loadedRooms.get(row.roomId)||known[row.roomId],target=exam;
        if(row.roomId.startsWith('MA-')){
          if(!cache.has(row.roomId)){
            const recipe=window.THTShortRoom.decode(row.roomId.slice(3));
            const sample=recipe.sample?window.THTExternal.sample(window.THT_SAMPLE_0312):null;
            const rebuilt=window.THTPublicRoom.rebuild(recipe,window.THT_GET_DEFAULT_BANK(),window.THT_META.levels,sample);
            cache.set(row.roomId,{target:rebuilt,room:R.fromExam(rebuilt,{...recipe,starts:recipe.starts??null})});
          }
          const decoded=cache.get(row.roomId);target=decoded.target;room ||= decoded.room;
        }
        if(!room)throw Error('Nạp thêm tệp đề học sinh đúng mã phiên.');
        if(!F.roomMatch(room,target,R))throw Error('Không khớp đề đang mở. Chọn đúng đề trong Lịch sử.');
        row.max=target.items.reduce((n,it)=>n+it.points,0);
        const answers=F.answersFor(row,room), report=[];
        for(const [i,a] of answers.entries()){
          if(!working||state.currentExam!==exam)break;
          const {problem,points}=target.items[i];
          if(!a.code.trim()){report.push({score:0,results:[]});continue;}
          if(!problem.tests?.length)await window.THT_ENSURE_PROBLEM_DETAIL(problem);
          if(!working||state.currentExam!==exam)break;
          if(!problem.tests?.length)throw Error('Bài '+(i+1)+' không có bộ test chấm cuối.');
          const result=await window.THTGrader.gradeProblem(problem,a.code,{points,timeLimitMs:Number(state.settings.timeLimitMs)||1500,run:worker.run,
            onTestDone:(passes,total)=>Motion4.progress($('gradePath'),passes.length,total,passes),
            onProgress:(c,t)=>{
             if(c===1)Motion4.progress($('gradePath'),0,t,[],'read');
             say('Đang chấm '+(ix+1)+'/'+rows.length+' · '+row.candidate+' · Bài '+(i+1)+' · Test '+c+'/'+t);}});
          if(!result.total)throw Error('Không nạp được bộ test bài '+(i+1)+'.');
          report.push({score:result.score,results:result.results.map(({label,subtest,verdict,error,actual,expected})=>({label,subtest,verdict,error:verdict==='WA'?window.explainOutput(label,actual,expected):error}))});
        }
        if(working&&state.currentExam===exam&&report.length===answers.length){row.report=report;row.error='';done++;}
      }catch(e){if(working)row.error=e.message;}
      Motion4.progress($('classPath'),ix+1,rows.length,rows.slice(0,ix+1).map(r=>!!r.report));
      save();render();
    }
    if(working)say(state.currentExam!==exam?'Đã dừng vì đề đang mở thay đổi.':'Đã chấm '+done+'/'+rows.length+' bài làm. Kiểm tra cột Ghi chú nếu có bài chưa chấm.');
  }catch(e){if(working)say('Không chấm được: '+e.message);}
  finally{
    working=false;worker?.close();worker=null;
    for(const r of rows)if(!r.report&&['Đang chấm','Chưa chấm'].includes(r.error))r.error='Đã dừng · chưa có điểm';
    save();render();
  }
};
$('batchCsv').onclick=()=>{
  const url=URL.createObjectURL(new Blob([F.csv(columns(),rows.map(r=>cells(r)))],{type:'text/csv;charset=utf-8'}));
  const a=node(document.body,'a');a.href=url;a.download='Bang-diem-Phong-lam-bai.csv';a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
};
$('batchPrint').onclick=async()=>{
  const f=node(document.body,'iframe');f.title='Bản in bảng điểm';f.style.cssText='position:fixed;width:0;height:0;border:0';
  const doc=f.contentDocument;doc.documentElement.lang='vi';doc.title='Bảng điểm Phòng làm bài';
  node(doc.head,'style','@page{size:A4 landscape;margin:12mm}body{font:11pt Arial,sans-serif}table{width:100%;border-collapse:collapse;overflow-wrap:anywhere}td,th{border:1px solid #666;padding:5px}thead{display:table-header-group}tr{break-inside:avoid}');
  node(doc.body,'h1','Bảng điểm Phòng làm bài · Tin học trẻ Bảng A');node(doc.body,'p','Kết quả chấm theo bộ test của đề, xem cột Thang điểm.');
  const t=node(doc.body,'table');const hr=node(node(t,'thead'),'tr');for(const c of columns())node(hr,'th',c);
  const tb=node(t,'tbody');for(const r of rows){const tr=node(tb,'tr');for(const c of cells(r,true))node(tr,'td',c);}
  f.contentWindow.addEventListener('afterprint',()=>f.remove(),{once:true});await doc.fonts.ready;f.contentWindow.focus();f.contentWindow.print();
};
render();
})();
