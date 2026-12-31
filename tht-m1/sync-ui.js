'use strict';
let syncMessage='',syncWarning=false,syncSession=new AbortController(),syncing=false,repeatSync=false;
// Thu gọn khung Đồng bộ: chỉ lưu một giá trị đúng/sai, không lưu địa chỉ hay mã.
// '1' thu gọn, '0' người dùng đã mở Cài đặt (giữ mở qua lần tải lại), chưa có giá trị: tự thu gọn khi thành công.
let syncCollapsed=pref('syncCollapsed')==='1',syncSettingsOpen=pref('syncCollapsed')==='0',syncEditing=false,syncOk=false,syncFailed=false;
const syncConfigured=()=>!window.THTPreview?.guest&&validSyncUrl(pref('syncUrl'))&&!!pref('syncKey');
function renderSync(){
 if(window.THTPreview?.guest)return;
 const visible=$('syncKey').type==='text';
 labelButton($('syncEye'),t(visible?'Ẩn mã kết nối':'Hiện mã kết nối'));
 const last=Number(pref('syncTime'));
 $('syncStatus').textContent=syncMessage?t(syncMessage):
  !syncConfigured()?t('Chưa cài đồng bộ'):!navigator.onLine?t('Mất mạng'):
  last?t('Đồng bộ lần cuối lúc {0}',historyDate(last)):t('Đã lưu cài đặt');
 $('syncStatus').classList.toggle('warn',syncWarning);
 $('syncOff').disabled=!pref('syncUrl')&&!pref('syncKey');
 $('syncNow').disabled=$('syncTest').disabled=syncing;
 renderSyncCollapse();
}
// Khung thu gọn khi đã lưu cài đặt, lần kiểm tra/đồng bộ gần nhất thành công, người dùng chưa mở Cài đặt và không đang sửa.
function renderSyncCollapse(){
 if(window.THTPreview?.guest)return;
 const card=$('syncCard'),configured=syncConfigured();
 if(!configured){syncCollapsed=false;syncSettingsOpen=false;syncEditing=false}
 const showCompact=configured&&syncCollapsed&&!syncSettingsOpen&&!syncEditing;
 for(const el of card.children)if(el.id!=='syncCompact')el.hidden=showCompact;
 $('syncCompact').hidden=!showCompact;
 card.classList.toggle('sync-is-collapsed',showCompact);
 const last=Number(pref('syncTime'));
 const edited=val('syncUrl')!==(pref('syncUrl')||'')||val('syncKey')!==(pref('syncKey')||'');
 $('syncCollapse').hidden=!(showCompact===false&&configured&&syncSettingsOpen&&(syncOk||!!last)&&!syncFailed&&navigator.onLine&&!edited);
 const failed=syncFailed||!navigator.onLine;
 $('syncCompactTitle').textContent=t(failed?'Đồng bộ Google Drive':'Đã kết nối Google Drive');
 $('syncCompactStatus').textContent=$('syncStatus').textContent;
 $('syncCompactStatus').classList.toggle('warn',failed);
 $('syncCompact').classList.toggle('sync-compact-error',failed);
 $('syncCompactNow').disabled=syncing;
}
function setSyncCollapsed(value){
 if(window.THTPreview?.guest)return;
 syncCollapsed=value;
 try{localStorage.setItem('m1.syncCollapsed',value?'1':'0')}catch{}
 renderSync();
}
function syncStatus(message='',warning=false){
 syncMessage=message;syncWarning=warning;
 if(warning){syncFailed=true;syncOk=false}
 renderSync();
}
function initSync(){
 if(window.THTPreview?.guest)return;
 syncSession.abort();syncSession=new AbortController();
 syncing=repeatSync=false;
 $('syncUrl').value=pref('syncUrl')||'';
 $('syncKey').value=pref('syncKey')||'';
 $('syncKey').type='password';
 syncEditing=false;syncSettingsOpen=pref('syncCollapsed')==='0';syncOk=false;syncFailed=false;
 syncStatus();
}
function checkSettings(){
 if(window.THTPreview?.guest)return false;
 if(validSyncUrl(val('syncUrl'))&&val('syncKey'))return true;
 syncStatus('Nhập địa chỉ ứng dụng Google Apps Script kết thúc bằng /exec và mã kết nối.',true);
 return false;
}
$('syncEye').onclick=()=>{
 if(window.THTPreview?.guest)return;
 $('syncKey').type=$('syncKey').type==='text'?'password':'text';
 renderSync();
};
$('syncSave').onclick=()=>{
 if(window.THTPreview?.guest||!checkSettings())return;
 try{
  localStorage.removeItem('m1.syncKey');
  localStorage.removeItem('m1.syncTime');
  localStorage.setItem('m1.syncUrl',val('syncUrl'));
  localStorage.setItem('m1.syncKey',val('syncKey'));
  initSync();
  try{localStorage.removeItem('m1.syncCollapsed')}catch{}
  syncCollapsed=false;renderSync();
 }catch{syncStatus('Không lưu được cài đặt trên máy này.',true)}
};
$('syncOff').onclick=()=>{
 if(window.THTPreview?.guest)return;
 if(!confirm(t('Xóa địa chỉ và mã kết nối trên máy này? Lịch sử đề sẽ được giữ lại.')))return;
 try{
  for(const name of ['syncKey','syncUrl','syncTime','syncCollapsed'])localStorage.removeItem('m1.'+name);
  initSync();
  syncCollapsed=false;renderSync();
 }catch{syncStatus('Không lưu được cài đặt trên máy này.',true)}
};
$('syncTest').onclick=()=>{if(checkSettings())runSync('ping')};
for(const id of ['syncUrl','syncKey'])$(id).addEventListener('input',()=>{syncEditing=true;renderSync()});
$('syncSettings').onclick=()=>{syncSettingsOpen=true;syncEditing=false;setSyncCollapsed(false);$('syncUrl').focus({preventScroll:true})};
$('syncCollapse').onclick=()=>{syncSettingsOpen=false;syncEditing=false;setSyncCollapsed(true)};
$('syncCompactNow').onclick=()=>{if(syncConfigured())runSync()};
$('syncNow').onclick=()=>{
 if(!checkSettings())return;
 if(val('syncUrl')!==pref('syncUrl')||val('syncKey')!==pref('syncKey')){
  syncStatus('Hãy lưu cài đặt trước khi đồng bộ.',true);return;
 }
 runSync();
};
window.addEventListener('storage',e=>{
 if(!$('app').hidden&&(!e.key||['m1.syncUrl','m1.syncKey'].includes(e.key)))initSync();
});
window.addEventListener('offline',()=>{if(syncConfigured()){syncFailed=true;syncStatus('Mất mạng')}});
window.addEventListener('online',()=>{if(!$('app').hidden)runSync()});

async function runSync(action='list',key){
 if(window.THTPreview?.guest)return false;
 const ping=action==='ping',lookup=action==='get';
 if(!ping&&!syncConfigured())return;
 if(!navigator.onLine){syncFailed=true;syncStatus('Mất mạng');return}
 // Gộp các yêu cầu nền, nhưng không để tra mã phải chờ cả lịch sử.
 if(!lookup&&syncing){repeatSync=true;return}
 const {signal}=syncSession;
 if(!lookup)syncing=true;
 syncStatus(ping||lookup?'Đang kiểm tra…':'Đang đồng bộ…');
 try{
  const client=driveClient(ping?val('syncUrl'):pref('syncUrl'),ping?val('syncKey'):pref('syncKey'),signal);
  if(ping)await client.ping();
  else if(lookup)await lookupExam(client,examStore,db,key);
  else{
   await syncHistory(client,examStore,db);
   if(signal.aborted)return;
   pref('syncTime',Date.now());
   if(exam){
    const current=exam,saved=await examStore.get(db,current.key);
    if(exam===current&&(!saved||modified(saved)>modified(current))){
     exam=saved;
     if(!exam)pref('lastExam','null');
     if(screen===1||screen===2)tab(screen);
    }
   }
  }
  if(!signal.aborted){
   if(!lookup){
    syncOk=true;syncFailed=false;
    // Thành công: tự thu gọn, trừ khi người dùng đang mở Cài đặt hoặc đang sửa.
    if(syncConfigured()&&!syncSettingsOpen&&!syncEditing&&!syncCollapsed)setSyncCollapsed(true);
   }
   syncStatus(ping||lookup?'Đã kết nối':'');
   if(lookup)return true;
  }
 }catch(error){
  if(!signal.aborted)syncStatus(!navigator.onLine?'Mất mạng':error.message==='unauthorized'?'Sai mã kết nối':'Lỗi đồng bộ. Hãy thử lại.',true);
 }finally{
  if(!signal.aborted&&!lookup){
   syncing=false;renderSync();
   if(screen===5&&!ping)loadExamHistory();
   if(repeatSync){repeatSync=false;runSync()}
  }
 }
}
