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
for(const id of ['roomMinutes','roomStarts'])$(id).addEventListener('input',clear);
field.addEventListener('change',timing);
$('makeStudentRoom').onclick=()=>{
 const exam=window.THTApp?.state?.currentExam;
 $('roomKey').value=makeKey();$('roomMinutes').value=Math.min(240,Math.max(1,Number(exam?.duration)||60));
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
function get(){
 const exam=window.THTApp?.state?.currentExam;
 if(!exam?.items?.length)throw Error('Thầy hãy mở một đề trước.');
 const mode=field.value,minutes=Number($('roomMinutes').value);
 const starts=mode==='exam'&&$('roomStarts').value?new Date($('roomStarts').value).getTime():null;
 if(starts!==null&&(!Number.isFinite(starts)||starts+minutes*60000<=Date.now()))throw Error('Giờ kết thúc phải còn ở tương lai.');
 return {exam,minutes,mode,starts};
}
const externalError='Đề có chỉnh sửa riêng, mã phòng chỉ chứa bài gốc trong ngân hàng. Dùng tệp đề học sinh.';
$('roomMakeLink').onclick=()=>{
 clear();try{
  const {exam,minutes,mode,starts}=get();
  if(starts!==null)throw Error('Mã phòng tính giờ từ lúc từng em bấm Bắt đầu. Muốn dùng giờ mở và chốt chung, hãy tải tệp đề học sinh.');
  const code=C.encode(exam,minutes,mode);
  if(!code)throw Error(exam.source==='sample'?'Mã cố định của đề mẫu dùng Vào thi, 60 phút. Muốn đổi thời lượng, hãy tải tệp đề.':exam.config?'Mã ngắn dùng mã đề 3 chữ số, năm học 2024–2032 và tối đa hai chủ đề cụ thể (hoặc tất cả). Dùng tệp đề nếu cấu hình nằm ngoài phạm vi.':externalError);
  const recipe=C.decode(code);
  // Verify exact task order, text, filenames and points before issuing a reproducible code.
  const original=recipe.sample?window.THTExternal.sample(window.THT_SAMPLE_0312):null;
  const expected=window.THTPublicRoom.fromRecipe(recipe,window.THT_GET_DEFAULT_BANK(),window.THT_META.levels,original||exam);
  const actual=R.fromExam(exam,{...recipe,starts:null});
  if(!C.matches(actual,expected))throw Error(externalError);
  const short=new URL('hs/',location.href);const direct=new URL(short.href);direct.hash='ma='+code;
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
