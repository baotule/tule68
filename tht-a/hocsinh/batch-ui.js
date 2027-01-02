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
function validate(data){
 if(!Array.isArray(data))throw Error();
 for(const r of data){
  if(!Array.isArray(r.rows)||typeof r.name!=='string'||typeof r.id!=='string'||r.rows.length>200)throw Error();
  for(const row of r.rows){
   F.parse(JSON.stringify({...row,format:'tht-a-bai-lam',version:1,report:undefined}));
   if(row.report&&(!Array.isArray(row.report)||row.report.length!==row.answers.length||
      row.report.some(x=>!Number.isFinite(x.score)||!Array.isArray(x.results)||x.results.some(v=>!v))))throw Error();
  }
 }
 return data;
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
  if(working)return;
  rounds.unshift(...incoming.map(r=>({...r,id:crypto.randomUUID()})));write();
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
  const points=Array.from({length:count},(_,i)=>row.report?.[i]?.score??'');
  const total=row.report?Math.round(row.report.reduce((n,r)=>n+r.score,0)*100)/100:'';
  return [row.candidate,row.studentName,row.className,row.examCode,row.roomId,...points,format&&total!==''?total+' / '+row.max:total,row.max??'',duration(row),stage(row),[note(row),row.error].filter(Boolean).join(' · ')];
}
function render(){
  $('ledger').disabled=working;
  out.replaceChildren();const has=rows.length>0;
  $('batchRun').disabled=!has||working;$('batchStop').disabled=!working;
  $('batchClear').disabled=!has||working;files.disabled=working;
  $('batchCsv').disabled=!rows.some(r=>r.report);$('batchPrint').disabled=$('batchCsv').disabled;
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
$('batchClear').onclick=()=>{roundId=null;$('roundName').value='';rows=[];loadedRooms.clear();max=0;count=0;say('Đã xóa bài và kết quả khỏi phiên này.');render();};
$('batchStop').onclick=()=>{working=false;save();worker?.close();say('Đã dừng. Các kết quả đã chấm vẫn còn.');};
$('batchRun').onclick=async()=>{
  if(working)return;
  const state=window.THTApp?.state, exam=state?.currentExam;
  working=true;render();say('Đang nạp Python và đối chiếu mã phòng…');
  try{
    const known=F.savedRooms(),cache=new Map();
    worker=window.THTBatchRunner();
    let done=0;
    for(const [ix,row] of rows.entries()){
      if(!working||state.currentExam!==exam)break;
      row.error='';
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
          if(!problem.tests?.length)throw Error('Bài '+(i+1)+' không có bộ test chấm cuối.');
          const result=await window.THTGrader.gradeProblem(problem,a.code,{points,timeLimitMs:Number(state.settings.timeLimitMs)||1500,run:worker.run,
            onTestDone:(passes,total)=>Motion4.progress($('gradePath'),passes.length,total,passes),
            onProgress:(c,t)=>say('Đang chấm '+(ix+1)+'/'+rows.length+' · '+row.candidate+' · Bài '+(i+1)+' · Test '+c+'/'+t)});
          if(!result.total)throw Error('Không nạp được bộ test bài '+(i+1)+'.');
          report.push({score:result.score,results:result.results.map(({label,subtest,verdict,error,actual,expected})=>({label,subtest,verdict,error:verdict==='WA'?window.explainOutput(label,actual,expected):error}))});
        }
        if(working&&report.length===answers.length){row.report=report;done++;}
      }catch(e){if(working)row.error=e.message;}
      Motion4.progress($('classPath'),ix+1,rows.length,rows.slice(0,ix+1).map(r=>!!r.report));
      save();render();
    }
    if(working)say(state.currentExam!==exam?'Đã dừng vì đề đang mở thay đổi.':'Đã chấm '+done+'/'+rows.length+' bài làm. Kiểm tra cột Ghi chú nếu có bài chưa chấm.');
  }catch(e){if(working)say('Không chấm được: '+e.message);}
  finally{working=false;worker?.close();worker=null;render();}
};
$('batchCsv').onclick=()=>{
  const url=URL.createObjectURL(new Blob([F.csv(columns(),rows.map(r=>cells(r)))],{type:'text/csv;charset=utf-8'}));
  const a=node(document.body,'a');a.href=url;a.download='Bang-diem-Phong-lam-bai.csv';a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
};
$('batchPrint').onclick=()=>{
  const f=node(document.body,'iframe');f.title='Bản in bảng điểm';f.style.cssText='position:fixed;width:0;height:0;border:0';
  const doc=f.contentDocument;doc.documentElement.lang='vi';doc.title='Bảng điểm Phòng làm bài';
  node(doc.head,'style','@page{size:A4 landscape;margin:12mm}body{font:11pt Arial,sans-serif}table{width:100%;border-collapse:collapse;overflow-wrap:anywhere}td,th{border:1px solid #666;padding:5px}thead{display:table-header-group}tr{break-inside:avoid}');
  node(doc.body,'h1','Bảng điểm Phòng làm bài · Tin học trẻ Bảng A');node(doc.body,'p','Kết quả chấm theo bộ test của đề, xem cột Thang điểm.');
  const t=node(doc.body,'table');const hr=node(node(t,'thead'),'tr');for(const c of columns())node(hr,'th',c);
  const tb=node(t,'tbody');for(const r of rows){const tr=node(tb,'tr');for(const c of cells(r,true))node(tr,'td',c);}
  f.contentWindow.addEventListener('afterprint',()=>f.remove(),{once:true});f.contentWindow.focus();f.contentWindow.print();
};
render();
})();
