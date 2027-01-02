(function(root){
'use strict';
const $=id=>document.getElementById(id),key=root.THTPreview?.key('tht-a:v1:contests')||'tht-a:v1:contests';
const prizes=['Nhất','Nhì','Ba','Khuyến khích'];
const fields=['Hạng','Mã học sinh','Họ tên','Lớp','Điểm','Giải'];
const matches=(c,f)=>!f||c.toUpperCase()===f.toUpperCase()||(/^[345]$/.test(f)&&c.startsWith(f));
function rank(rows,room,filter,rule,policy,tiers){
 if(tiers.length!==4||tiers.some((n,i)=>!Number.isFinite(n)||n<0||(policy==='count'?!Number.isInteger(n):i>0&&n>tiers[i-1])))throw Error('Kiểm tra lại bốn mức giải. Ngưỡng điểm cần giảm dần.');
 const groups=new Map();
 for(const row of rows){
  if(row.roomId!==room.id||!row.report||row.error||!room.classes.some(f=>matches(row.className,f))||!matches(row.className,filter))continue;
  const id=row.candidate.toUpperCase(),score=Math.round(row.report.reduce((s,p)=>s+p.score,0)*100)/100;
  if(!groups.has(id))groups.set(id,[]);
  groups.get(id).push({...row,score});
 }
 const selected=[...groups.values()].map(list=>{
  list.sort((a,b)=>(rule==='best'?b.score-a.score:0)||b.finished-a.finished);
  return {...list[0],versions:list};
 }).sort((a,b)=>b.score-a.score||a.candidate.localeCompare(b.candidate));
 let place=0;
 selected.forEach((r,i)=>{
  if(!i||r.score!==selected[i-1].score)place=i+1;
  r.place=place;let sum=0;
  r.award=prizes[tiers.findIndex(t=>policy==='count'?place<=(sum+=t):r.score>=t)]||'';
 });
 return selected;
}
const cells=r=>[r.place,r.candidate,r.studentName,r.className,r.score,r.award];
function node(parent,tag,text,cls){
 const n=parent.ownerDocument.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;parent.append(n);return n;
}
function events(){return JSON.parse(localStorage.getItem(key)||'[]')}
const format='tht-a-hoi-thi';
const className=/^[345](?:\/?[0-9A-Za-z]{1,8})?$/;
function checkedEvents(input){
 if(!Array.isArray(input))throw Error('Danh sách kỳ thi không hợp lệ.');
 const seen=new Set();
 return input.map(e=>{
  if(typeof e?.id!=='string'||!e.id.startsWith('MA-')||e.id.length>64||seen.has(e.id)||
     typeof e.name!=='string'||!e.name.trim()||e.name.length>90||
     !Array.isArray(e.classes)||!e.classes.length||e.classes.some(c=>typeof c!=='string'||!className.test(c)))throw Error('Tên, mã phòng hoặc lớp không hợp lệ.');
  const recipe=root.THTShortRoom.decode(e.id.slice(3));
  if(recipe.version!==2||recipe.mode!=='exam'||recipe.starts==null||recipe.starts!==e.starts||
     recipe.id!==e.id||recipe.code!==e.code)throw Error('Mã đề hoặc giờ mở không khớp mã phòng.');
  seen.add(e.id);
  return {id:e.id,name:e.name,classes:e.classes.slice(),starts:e.starts,code:e.code};
 });
}
function restoreMetadata(data,existing){
 if(data?.format!==format||data.version!==1)throw Error('Cần tệp kỳ thi Bảng A phiên bản 1.');
 const all=checkedEvents(existing),known=new Map(all.map(e=>[e.id,e]));
 const added=[];
 for(const item of checkedEvents(data.events)){
  const old=known.get(item.id);
  if(!old)added.push(item);
  else if(old.name!==item.name||String(old.classes)!==String(item.classes))throw Error('Trùng mã phòng nhưng khác tên hoặc lớp. Sổ hiện tại được giữ nguyên.');
 }
 return [...added,...all];
}
function metadataControls(){
 const status=$('metadataStatus');
 $('exportEvents').onclick=()=>{
  try{
   const data={format,version:1,events:checkedEvents(events())};
   THTUtils.downloadBlob(new Blob([JSON.stringify(data)],{type:'application/json'}),'hoi-thi-v1.json');
   status.textContent='Đã xuất '+data.events.length+' kỳ thi. Hãy sao lưu riêng sổ điểm.';
  }catch{status.textContent='Không đọc được danh sách kỳ thi. Dữ liệu chưa thay đổi.'}
 };
 $('importEvents').onchange=async ev=>{
  try{
   const file=ev.target.files[0];if(!file)return;
   if(file.size>8*1024*1024)throw Error('Tệp quá lớn.');
   const incoming=JSON.parse(await file.text()),current=events();
   const next=restoreMetadata(incoming,current);
   const added=next.length-current.length;
   if(added){
    localStorage.setItem(key,JSON.stringify(next));
    invalidate();list();
   }
   status.textContent='Đã thêm '+added+' kỳ thi. Các phòng trùng khớp được giữ nguyên.';
  }catch(e){
   status.textContent=e.name==='QuotaExceededError'?'Bộ nhớ đầy. Chưa thay đổi kỳ thi.':
    e instanceof SyntaxError?'Tệp JSON không hợp lệ.':e.message;
  }finally{ev.target.value=''}
 };
}
function list(){
 try{$('events').replaceChildren(...events().map(r=>new Option([r.name,r.code,r.classes.join(', '),new Date(r.starts).toLocaleString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh'})].join(' · '),r.id)))}
 catch{$('contestStatus').textContent='Không đọc được kỳ thi trên máy.'}
}
let selected=[],room=null,scanning=false;
function invalidate(){
 selected=[];room=null;$('rankTable').replaceChildren();$('publicRanks').replaceChildren();
 for(const id of ['displayRanks','approve','rankCsv','rankPrint'])$(id).disabled=true;
}
function register(r,name,groups){
 const classes=groups.trim().split(/[,;\s]+/);
 if(classes.some(f=>!/^([345])([/]?[0-9A-Za-z]{1,8})?$/.test(f)))throw Error('Nhập khối hoặc lớp, ví dụ 3, 4/2, 5A.');
 const all=events(),old=all.find(x=>x.id===r.id);
 if(old&&(old.name!==name||String(old.classes)!==String(classes)))throw Error('Phòng đã dùng cho kỳ thi khác. Hãy đổi mã đề hoặc giờ thi.');
 if(!old)localStorage.setItem(key,JSON.stringify([{id:r.id,name,classes,starts:r.starts,code:r.code},...all]));
 list();invalidate();$('events').value=r.id;
}
function table(parent,project=false,actions=false){
 const t=node(parent,'table');t.className='data-table';const tr=node(node(t,'thead'),'tr'),body=node(t,'tbody');
 const columns=project?[0,1,4,5]:[0,1,2,3,4,5];
 for(const i of columns)node(tr,'th',fields[i]);
 if(actions)node(tr,'th','Bản nộp và in');
 for(const r of selected){
  const row=node(body,'tr');row.dataset.flipId=String(r.candidate||r.studentName||'');
  for(const i of columns)node(row,'td',cells(r)[i]);
  if(actions){
   const td=node(row,'td'),d=node(td,'details');node(d,'summary',r.versions.length+' bản nộp');
   for(const v of r.versions){
    const record=node(d,'details');node(record,'summary',new Date(v.finished).toLocaleString('vi-VN')+' · '+v.score+' điểm');
    for(const a of v.answers)node(record,'pre',a.code);
   }
   node(td,'button','Phiếu điểm').onclick=()=>printSheet(r);
   if(r.award){
    const certificate=node(td,'button','Giấy khen');certificate.disabled=$('displayRanks').disabled;certificate.className='certificate';
    certificate.onclick=()=>printSheet(r,true);
   }
  }
 }
}
async function printSheet(row,award=false){
 if(!room||award&&$('displayRanks').disabled)return;
 const frame=node(document.body,'iframe');frame.style.cssText='position:fixed;width:0;height:0;border:0';frame.title='Bản in hội thi';
 const doc=frame.contentDocument;
 node(doc.head,'style','@page{size:A4 '+(award?'landscape':'portrait')+';margin:14mm}body{font:14pt Georgia;text-align:center;color:#16244a;padding:10mm;border:4px double #956524}table{border-collapse:collapse;width:100%}th,td{border:1px solid;padding:4px}tr{break-inside:avoid}');
 const img=node(doc.body,'img');img.width=90;img.src=new URL('assets/logo-truong.png',location.href).href;
 node(doc.body,'p','TRƯỜNG TIỂU HỌC HUỲNH NGỌC HUỆ');
 node(doc.body,'h1',award?'GIẤY KHEN':row?'PHIẾU ĐIỂM':'BẢNG TỔNG HỢP');
 node(doc.body,'h2',room.name);
 if(!row)table(doc.body);
 else{
  node(doc.body,'h2',row.studentName+' · Lớp '+row.className);
  node(doc.body,'p',award?'Đạt giải '+row.award:'Mã học sinh '+row.candidate+' · Đề '+row.examCode);
  if(!award)row.report.forEach((p,i)=>node(doc.body,'p','Bài '+(i+1)+' · '+p.score+' điểm'));
  node(doc.body,'p','Tổng điểm '+row.score+' / '+row.max);
 }
 await img.decode().catch(()=>{});frame.contentWindow.onafterprint=()=>frame.remove();frame.contentWindow.print();
}
function setup(history,add){
 metadataControls();
 list();invalidate();
 for(const id of ['events','classFilter','duplicates','policy','tiers'])$(id).oninput=invalidate;
 $('rank').onclick=()=>{
  invalidate();
  try{
   room=events().find(r=>r.id===$('events').value);if(!room)throw Error('Hãy tạo kỳ thi khi phát mã phòng.');
   selected=rank(history().flatMap(r=>r.rows),room,$('classFilter').value.trim(),$('duplicates').value,$('policy').value,$('tiers').value.trim().split(/\s+/).map(Number));
   if(!selected.length)throw Error('Chưa có bài đã chấm phù hợp.');
   const renderRankSorted=(by)=>{
    const sortFn=by==='time'?(a,b)=>(a.finished-b.finished)||(b.score-a.score):by==='class'?(a,b)=>String(a.className||'').localeCompare(String(b.className||''),'vi')||(b.score-a.score):(a,b)=>(a.place-b.place)||(b.score-a.score);
    const draw=()=>{
     selected=[...selected].sort(sortFn);
     const host=$('rankTable');
     const existingBar=host.querySelector('.m5-rank-sort');
     host.querySelector('table')?.remove();
     if(!existingBar){
      const bar=node(host,'div',null,'m5-rank-sort');bar.setAttribute('role','group');bar.setAttribute('aria-label','Sắp xếp');
      for(const [k,lbl] of [['score','Theo điểm'],['time','Theo thời gian'],['class','Theo lớp']]){
       const b=node(bar,'button',lbl,'m5-sort-btn');b.type='button';b.dataset.rankSort=k;b.setAttribute('aria-pressed',String(k===by));
       b.onclick=()=>{
        bar.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
        renderRankSorted(k);
       };
      }
     }
     table(host,false,true);
    };
    if(root.Motion5?.flip)root.Motion5.flip($('rankTable'),draw); else draw();
   };
   renderRankSorted('score');
   $('contestStatus').textContent=selected.length+' học sinh · Chưa duyệt.';
   for(const id of ['approve','rankCsv','rankPrint'])$(id).disabled=false;
  }catch(e){$('contestStatus').textContent=e.message}
 };
 $('approve').onclick=()=>{
  if(!confirm('Duyệt kết quả hiện tại để trình chiếu và in giấy khen?'))return;
  $('displayRanks').disabled=false;$('contestStatus').textContent='Đã duyệt trên máy này.';
  document.querySelectorAll('.certificate').forEach(b=>b.disabled=false);
 };
 $('displayRanks').onclick=()=>{
  $('publicRanks').replaceChildren();table($('publicRanks'),true);$('rankingDialog').showModal();
 };
 $('rankCsv').onclick=()=>THTUtils.downloadBlob(new Blob([THTBatchFormat.csv(fields,selected.map(cells))],{type:'text/csv;charset=utf-8'}),'ket-qua-hoi-thi.csv');
 $('rankPrint').onclick=()=>printSheet();
 const collect=THTTransfer.collector(),status=$('scanStatus');
 const scanIds=['scanFiles','scanCamera'];
 const supported=!!root.THTQRReader&&typeof root.DecompressionStream==='function'&&!!root.crypto?.subtle;
 let native=null;const pending=new Map();
 function setScanDisabled(disabled){for(const id of scanIds)$(id).disabled=disabled;}
 setScanDisabled(!supported);
 status.textContent=supported?'Chụp thẳng hoặc chọn ảnh rõ nét từng phần QR.':'Máy chưa hỗ trợ đọc QR. Hãy dùng Chọn tệp JSON.';
 async function nativeReader(){
  if(native)return native;
  try{if(root.BarcodeDetector&&(await root.BarcodeDetector.getSupportedFormats()).includes('qr_code'))native=new root.BarcodeDetector({formats:['qr_code']});}catch{}
  return native;
 }
 for(const id of scanIds)$(id).onchange=async e=>{
  const files=[...e.target.files];e.target.value='';
  if(!supported||scanning||!files.length)return;
  if($('batchFiles').disabled){status.textContent='Đang chấm, hãy quét lại sau.';return;}
  scanning=true;setScanDisabled(true);
  status.textContent='Đang đọc ảnh QR…';const notes=[];
  try{
   for(const file of files.slice(0,64)){
    let image;
    try{
     if(file.size>24*1024*1024)throw Error('Ảnh quá lớn. Hãy cắt lấy riêng mã QR.');
     const detector=await nativeReader();
     let raws=[];
     if(detector)try{
      image=await root.createImageBitmap(file);
      raws=(await detector.detect(image)).map(code=>code.rawValue).filter(raw=>raw?.startsWith('BA1:'));
     }catch{}finally{image?.close?.();}
     if(!raws.length)raws=[await root.THTQRReader.readFile(file)];
     if($('batchFiles').disabled)throw Error('Đang chấm, hãy quét lại sau.');
     for(const raw of raws){
      const result=await collect(raw);
      const key=raw.split(':')[1];
      if(result.missing)pending.set(key,result.missing);
      else{
       pending.delete(key);
       if($('batchFiles').disabled)throw Error('Đang chấm, hãy quét lại sau.');
       await add([new File([result.json],'qr.json')]);notes.push($('batchStatus').textContent);
      }
     }
    }catch(err){notes.push(String(err.message||'Không đọc được ảnh QR.')+' Có thể nạp tệp JSON.');}
    const missing=[...pending.values()].map(parts=>'Còn thiếu phần '+parts.join(', '));
    status.textContent=[...missing.slice(0,3),...(missing.length>3?['Còn '+(missing.length-3)+' bài chưa đủ phần.']:[]),...notes.slice(-4),...(files.length>64?['Mỗi lượt đọc tối đa 64 ảnh. Hãy chọn lại '+(files.length-64)+' ảnh còn lại.']:[])].join(' | ');
   }
  }finally{scanning=false;setScanDisabled(!supported);}
 };
}
root.THTContest={restoreMetadata,rank,setup,register,invalidate,isScanning:()=>scanning};
})(globalThis);
