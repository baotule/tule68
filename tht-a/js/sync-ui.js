/* Cấu hình Drive riêng cho Bảng A. Không đọc hay ghi cài đặt M1. */
(function (global) {
 'use strict';
 if(global.THTPreview?.guest){
  global.THTSyncUI={init(){},configured:()=>false,run:async()=>false,stop(){},paint(){}};
  return;
 }
 const $=id=>document.getElementById(id), value=id=>$(id).value.trim();
 const {t,label,locale}=global.THTI18n;
 const prefs={syncUrl:'tht-a1-sync-url',syncKey:'tht-a1-sync-key',syncTime:'tht-a1-sync-time',syncCollapsed:'tht-a1-sync-collapsed'};
 const pref=name=>{try{return localStorage.getItem(prefs[name])||''}catch{return ''}};
 const configured=()=>validSyncUrl(pref('syncUrl'))&&!!pref('syncKey');
 let ctx, controller=new AbortController(), status='', failed=false, busy=false, repeat=false, editing=false, verified=false;
 const paint=()=>{
  const visible=$('syncKey').type==='text', last=Number(pref('syncTime'));
  const offline=!navigator.onLine&&configured();
  const compact=configured()&&pref('syncCollapsed')==='1'&&!editing;
  const message=offline?'Mất mạng':status;
  const text=message?t(message):last?t('Đồng bộ lần cuối lúc {0}',new Date(last).toLocaleString(locale())):
   t(configured()?'Đã lưu cài đặt':'Chưa cài đồng bộ');
  label($('syncEye'),t(visible?'Ẩn mã kết nối':'Hiện mã kết nối'));
  $('syncEye').setAttribute('aria-pressed',String(visible));
  $('syncStatus').textContent=$('syncCompactStatus').textContent=text;
  for(const id of ['syncStatus','syncCompactStatus'])$(id).classList.toggle('warn',failed||offline);
  $('syncCompactTitle').textContent=t(failed||offline?'Đồng bộ Google Drive':'Đã kết nối Google Drive');
  if(compact&&visible){$('syncKey').type='password';label($('syncEye'),t('Hiện mã kết nối'));$('syncEye').setAttribute('aria-pressed','false')}
  for(const el of $('syncCard').children)el.hidden=compact?(el.id!=='syncCompact'):(el.id==='syncCompact');
  $('syncCollapse').hidden=compact||!configured()||!(verified||last)||failed||offline||editing;
  $('syncOff').disabled=!configured();
  $('syncNow').disabled=$('syncTest').disabled=$('syncCompactNow').disabled=busy;
 };
 const say=(msg='',err=false)=>{status=msg;failed=err;paint()};
 const stop=()=>{controller.abort();controller=new AbortController();busy=repeat=false;$('syncKey').type='password';paint()};
 const reset=()=>{
  stop();editing=verified=false;
  $('syncUrl').value=pref('syncUrl');$('syncKey').value=pref('syncKey');
  say();
 };
 const settingsValid=()=>{
  if(validSyncUrl(value('syncUrl'))&&value('syncKey'))return true;
  say('Nhập địa chỉ ứng dụng Google Apps Script kết thúc bằng /exec và mã kết nối.',true);
  return false;
 };
 const same=()=>value('syncUrl')===pref('syncUrl')&&value('syncKey')===pref('syncKey');
 const setCompact=compact=>{try{localStorage.setItem(prefs.syncCollapsed,compact?'1':'0')}catch{}paint()};
 async function run(action='list',key){
  const ping=action==='ping',lookup=action==='get';
  if(!ctx?.active()||(!ping&&(!configured()||!ctx.db())))return false;
  if(!navigator.onLine){say('Mất mạng',true);return false}
  if(!lookup&&busy){if(!ping)repeat=true;return false}
  const {signal}=controller;
  if(!lookup)busy=true;
  say(ping||lookup?'Đang kiểm tra…':'Đang đồng bộ…');
  try{
   const client=driveClient(ping?value('syncUrl'):pref('syncUrl'),ping?value('syncKey'):pref('syncKey'),signal);
   if(ping)await client.ping();
   else if(lookup)await lookupExam(client,examStore,ctx.db(),key,true);
   else await syncHistory(client,examStore,ctx.db());
   if(signal.aborted)return false;
   if(!lookup&&configured()&&(!ping||same())){
    verified=true;editing=false;
    if(!ping)localStorage.setItem(prefs.syncTime,String(Date.now()));
    if(pref('syncCollapsed')!=='0')setCompact(true);
   }
   say(ping||lookup?'Đã kết nối':'');
   if(!ping)await ctx.update();
   return true;
  }catch(e){
   if(!signal.aborted)say(!navigator.onLine?'Mất mạng':e.message==='unauthorized'?'Sai mã kết nối':'Lỗi đồng bộ. Hãy thử lại.',true);
   return false;
  }finally{
   if(!signal.aborted&&!lookup){
    busy=false;paint();
    if(repeat){repeat=false;run()}
   }
  }
 }
 function init(options){
  ctx=options;
  reset();
  $('syncEye').onclick=()=>{$('syncKey').type=$('syncKey').type==='text'?'password':'text';paint()};
  $('syncSave').onclick=()=>{
   if(!settingsValid())return;
   try{
    localStorage.setItem(prefs.syncUrl,value('syncUrl'));
    localStorage.setItem(prefs.syncKey,value('syncKey'));
    localStorage.removeItem(prefs.syncTime);
    localStorage.removeItem(prefs.syncCollapsed);
    reset();
   }catch{say('Không lưu được cài đặt trên máy này.',true)}
  };
  $('syncOff').onclick=()=>{
   if(!confirm(t('Xóa địa chỉ và mã kết nối trên máy này? Lịch sử đề sẽ được giữ lại.')))return;
   try{Object.values(prefs).forEach(k=>localStorage.removeItem(k));reset()}
   catch{say('Không lưu được cài đặt trên máy này.',true)}
  };
  $('syncTest').onclick=()=>{if(settingsValid())run('ping')};
  $('syncCompactNow').onclick=()=>run();
  $('syncSettings').onclick=()=>{editing=false;setCompact(false);$('syncUrl').focus()};
  $('syncCollapse').onclick=()=>{editing=false;$('syncKey').type='password';setCompact(true);$('syncSettings').focus()};
  $('syncNow').onclick=()=>{
   if(!settingsValid())return;
   if(!same()){say('Hãy lưu cài đặt trước khi đồng bộ.',true);return}
   run();
  };
  for(const id of ['syncUrl','syncKey'])$(id).addEventListener('input',()=>{editing=!same();paint()});
  global.addEventListener('storage',e=>{if(!e.key||e.key===prefs.syncUrl||e.key===prefs.syncKey)reset()});
  global.addEventListener('offline',paint);
  global.addEventListener('online',()=>{paint();run()});
 }
 global.THTSyncUI={init,configured,run,stop,paint};
})(window);
