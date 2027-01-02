(function(){
'use strict';
const $=id=>document.getElementById(id), R=window.THTRoom,C=window.THTShortRoom;
const dialog=$('studentRoomDialog'), projector=$('roomProjector'), field=$('roomMode');
let published=null;
const makeKey=()=> 'A-'+Date.now().toString(36)+'-'+Array.from(crypto.getRandomValues(new Uint8Array(6)),x=>x.toString(16).padStart(2,'0')).join('');
function clear(){
 published=null;$('roomResult').hidden=true;$('roomNote').textContent='';
}
const timing=()=>{
 $('roomTiming').hidden=field.value==='practice';
 $('roomMinutes').disabled=$('roomStarts').disabled=field.value==='practice';
 clear();
};
for(const id of ['roomMinutes','roomStarts','contestName','contestClasses'])$(id).addEventListener('input',clear);
field.addEventListener('change',timing);
$('makeStudentRoom').onclick=()=>{
 const exam=window.THTApp?.state?.currentExam;
 $('roomKey').value=makeKey();$('roomMinutes').value=Math.min(240,Math.max(1,Number(exam?.duration)||60));
 $('contestName').value='';$('contestClasses').value='';
 field.value=exam?.source==='sample'?'exam':'practice';$('roomStarts').value='';timing();
 $('roomMakeLink').hidden=location.protocol==='file:';
 dialog.showModal();
};
$('roomNewKey').onclick=()=>{$('roomKey').value=makeKey();clear();};
function qr(svg,text){
 const enc=window.qrcode(0,'M');enc.addData(text);enc.make();
 const n=enc.getModuleCount(), p=document.createElementNS('http://www.w3.org/2000/svg','path');
 let path='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(enc.isDark(y,x))path+='M'+(x+4)+' '+(y+4)+'h1v1h-1z';
 svg.setAttribute('viewBox','0 0 '+(n+8)+' '+(n+8));p.setAttribute('d',path);p.setAttribute('fill','#16244a');svg.replaceChildren(p);
}
async function downloadZip(withExam){
 const status=$(withExam?'zipProgress':'commonProgress');
 const buttons=[$('zipCommon'),$('zipExam')];
 if(buttons.some(b=>b.disabled))return;
 buttons.forEach(b=>b.disabled=true);
 try{
  let room;
  if(withExam){
   const {exam,minutes,mode,starts}=get();
   room=R.fromExam(exam,{minutes,mode,starts,id:$('roomKey').value});
  }
  const entries=[];let bytes=0;
  for(const name of window.THT_OFFLINE_FILES){
   status.textContent='Đang tải '+(entries.length+1)+'/'+window.THT_OFFLINE_FILES.length+' · '+(bytes/1048576).toFixed(1)+' MB';
   const res=await fetch(name,{cache:'no-store'});
   if(!res.ok)throw Error(name);
   let data=new Uint8Array(await res.arrayBuffer());
   if(room&&name==='hocsinh/index.html'){
    const json=JSON.stringify(room).replaceAll('<','\\u003c');
    data=new TextEncoder().encode(new TextDecoder().decode(data).replace('</head>',()=>'<script>window.THT_PACK_ROOM='+json+';</script></head>'));
   }
   bytes+=data.length;entries.push({name,data});
  }
  entries.push({name:'BAT-DAU.txt',data:'Giải nén tất cả. Mở hocsinh/index.html bằng Chrome hoặc Edge.'});
  if(room){entries.push({name:'de.json',data:JSON.stringify(room)});window.THTBatchFormat.register(room);}
  const blob=window.THTUtils.buildZip(entries);
  window.THTUtils.downloadBlob(blob,'Phong-lam-bai-Bang-A-Offline.zip');
  status.textContent='Đã tạo ZIP · '+(blob.size/1048576).toFixed(1)+' MB';
 }catch(e){status.textContent='Chưa tạo được ZIP. Kiểm tra kết nối và thử lại trên trang trực tuyến. '+e.message;}
 finally{buttons.forEach(b=>b.disabled=false);}
}
$('zipExam').onclick=()=>downloadZip(true);
$('zipCommon').onclick=()=>downloadZip(false);
function get(){
 const exam=window.THTApp?.state?.currentExam;
 if(!exam?.items?.length)throw Error('Thầy hãy mở một đề trước.');
 const mode=field.value,minutes=Number($('roomMinutes').value);
 const starts=mode==='exam'&&$('roomStarts').value?new Date($('roomStarts').value+'+07:00').getTime():null;
 if(starts!==null&&(!Number.isFinite(starts)||starts+minutes*60000<=Date.now()))throw Error('Giờ kết thúc phải còn ở tương lai.');
 return {exam,minutes,mode,starts};
}
const externalError='Đề có chỉnh sửa riêng, mã phòng chỉ chứa bài gốc trong ngân hàng. Dùng tệp đề học sinh.';
$('roomMakeLink').onclick=()=>{
 clear();try{
  const {exam,minutes,mode,starts}=get();
  if(exam.source!=='sample'&&!exam.config)throw Error(externalError);
  const original=window.THTExternal.sample(window.THT_SAMPLE_0312);
  const bank=window.THT_GET_DEFAULT_BANK();
  let code,actual;
  for(const v of [1,2]){
   if(v===1&&starts!==null)continue;
   const candidate=v===1?C.encode(exam,minutes,mode):C.encode2(exam,minutes,mode,starts);
   if(!candidate)continue;
   const recipe=C.decode(candidate);
   const expected=window.THTPublicRoom.fromRecipe(recipe,bank,window.THT_META.levels,original);
   actual=R.fromExam(exam,{...recipe,starts});
   if(C.matches(actual,expected)){code=candidate;break;}
  }
  if(!code)throw Error(externalError);
  const short=new URL('hs/',location.href);const direct=new URL(short.href);direct.hash='ma='+code;
  if($('contestName').value.trim()){
   if(starts===null)throw Error('Hội thi cần chế độ Vào thi và giờ mở chung.');
   THTContest.register(actual,$('contestName').value.trim(),$('contestClasses').value);
  }
  published={room:actual,code,short,direct};window.THTBatchFormat?.register(actual);
  $('roomDisplayCode').textContent=code;
  $('roomShort').href=short.href;$('roomShort').textContent=short.host+short.pathname;
  $('roomLink').href=direct.href;qr($('roomQr'),direct.href);$('roomResult').hidden=false;
  $('roomNote').textContent='Đề và ví dụ được mở bằng mã. Mã không chứa tên học sinh, lời giải hay bộ test chấm cuối.';
 }catch(e){$('roomNote').textContent=e.message;}
};
$('roomDownload').onclick=()=>{
 try{
  const {exam,mode,minutes,starts}=get(), r=R.fromExam(exam,{mode,minutes,starts,id:$('roomKey').value});
  const text=JSON.stringify(r,null,2);
  if(new TextEncoder().encode(text).length>R.MAX)throw Error('Tệp đề vượt 100 KB.');
  window.THTBatchFormat?.register(r);
  const a=document.createElement('a'),url=URL.createObjectURL(new Blob([text],{type:'application/json'}));
  a.href=url;a.download='de-hoc-sinh-'+r.id+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
  $('roomNote').textContent='Đã xuất tệp đề. Khi mở tệp, học sinh nhập mã đề hoặc mã phiên trên phiếu.';
 }catch(e){$('roomNote').textContent=e.message;}
};
$('roomProject').onclick=()=>{
 if(!published)return;
 $('projectCode').textContent=published.code;$('projectShort').textContent=published.short.host+published.short.pathname;
 qr($('projectQr'),published.direct.href);projector.showModal();
 projector.requestFullscreen?.().catch(()=>{});
};
projector.addEventListener('close',()=>{if(document.fullscreenElement===projector)document.exitFullscreen().catch(()=>{});});
})();

(function(){
 const $=id=>document.getElementById(id);
 const mode=['Sáng / Tối',()=>THTAppearance.paint(document.documentElement.dataset.theme==='dark'?'light':'dark')];
 const zoom=id=>['Phóng chữ',()=>$(id).classList.toggle('zoom4')];
 Motion4.wheel($('roomTools'),[zoom('projectCode'),mode,['Hiện lại QR',()=>{$('projectQr').scrollIntoView({block:'center'})}]]);
 const output=document.createElement('p');output.setAttribute('role','status');$('teachTools').after(output);
 Motion4.wheel($('teachTools'),[zoom('answerKeyContainer'),['Mã mẫu',()=>$('answerKeyContainer').classList.toggle('noCode4')],
  ['Chạy ví dụ',async()=>{
    const p=window.THTApp?.state.currentExam?.items[0]?.problem;
    if(!p?.examples?.length||!p.solution){output.textContent='Hãy mở đề có ví dụ và lời giải.';return}
    const worker=window.THTBatchRunner();
    try{
     output.textContent='Đang chạy ví dụ của bài 1…';
     const r=await worker.run(p.solution,p.examples[0].input+'\n',1500);
     output.textContent='Bài 1 · Ví dụ 1 · '+(r.stdout||r.error||r.status);
    }catch{output.textContent='Không chạy được ví dụ.'}finally{worker.close()}
  }],mode]);
 const tabs=[...document.querySelectorAll('[data-tab]')];let last=0;
 tabs.forEach((b,i)=>b.addEventListener('click',()=>{Motion4.slide($('pane-'+b.dataset.tab),Math.sign(i-last));last=i}));
})();
