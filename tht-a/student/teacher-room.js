(function(){
  'use strict';
  const $=s=>document.getElementById(s);
  const btn=$('makeStudentRoom'), dialog=$('studentRoomDialog');
  if(!btn||!dialog)return;
  const field=$('roomMode'), timing=$('roomTiming');
  field.addEventListener('change',()=>{timing.hidden=field.value==='practice';$('roomStarts').disabled=timing.hidden});
  const data=async(online)=>{
    const exam=window.THTApp?.state?.currentExam;
    if(!exam?.items?.length)throw Error('Thầy hãy mở một đề trước.');
    for(const {problem} of exam.items){if(window.THT_ENSURE_PROBLEM_DETAIL)await window.THT_ENSURE_PROBLEM_DETAIL(problem);}
    const mode=field.value, starts=mode==='exam'&&$('roomStarts').value ? new Date($('roomStarts').value).getTime() : null;
    if(online&&mode==='exam'&&starts===null)throw Error('Chọn giờ mở để học sinh dùng chung giờ kết thúc.');
    if(starts!==null&&(!Number.isFinite(starts)||starts+Number($('roomMinutes').value)*60000<=Date.now()))throw Error('Giờ kết thúc phải còn ở tương lai.');
    return window.THTRoom.fromExam(exam,{mode,minutes:Number($('roomMinutes').value),starts,
      id:$('roomKey').value});
  };
  function newKey(){return 'A-'+Date.now().toString(36)+'-'+Array.from(crypto.getRandomValues(new Uint8Array(6)),x=>x.toString(16).padStart(2,'0')).join('');}
  btn.addEventListener('click',()=>{
    const exam=window.THTApp?.state?.currentExam;
    $('roomKey').value=newKey();$('roomMinutes').value=Math.min(240,Math.max(1,Number(exam?.duration)||60));
    $('roomMode').value='practice';$('roomMode').dispatchEvent(new Event('change'));$('roomStarts').value='';
    $('roomLink').value='';$('roomNote').textContent='';$('roomMakeLink').hidden=location.protocol==='file:';
    dialog.showModal();
  });
  $('roomNewKey').onclick=()=>{$('roomKey').value=newKey();$('roomLink').value='';};
  async function make(online){
    const note=$('roomNote');note.textContent='Đang chuẩn bị phần đề cho học sinh…';
    try{
      const r=await data(online), text=JSON.stringify(r,null,2);
      if(new TextEncoder().encode(text).length>window.THTRoom.MAX)throw Error('Tệp đề vượt 100 KB.');
      if(online){
        const u=new URL('student/',location.href);u.hash='room='+window.THTRoom.encode(r);
        if(u.href.length>8000)throw Error('Đề dài quá giới hạn link. Dùng tệp JSON để học sinh mở trên trang Phòng làm bài.');
        window.THTBatchFormat?.register(r);
        $('roomLink').value=u.href;$('roomLink').focus();$('roomLink').select();
        note.textContent='Sao chép link bên dưới. Chỉ chia sẻ khi sẵn sàng phát đề; link không chứa lời giải hoặc bộ test chấm cuối.';
      }else{
        window.THTBatchFormat?.register(r);
        const a=document.createElement('a'),url=URL.createObjectURL(new Blob([text],{type:'application/json'}));
        a.href=url;a.download='de-hoc-sinh-'+r.id+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
        note.textContent='Đã xuất tệp đề học sinh. Các em dùng nút Mở tệp đề JSON trong Phòng làm bài.';
      }
    }catch(e){note.textContent=e.message||'Không tạo được đề học sinh.';}
  }
  $('roomDownload').onclick=()=>make(false);$('roomMakeLink').onclick=()=>make(true);
})();
