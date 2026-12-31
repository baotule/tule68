/* Temporary review mode; only the isolated demo workspace is open.
 * ?personal=1 restores the unchanged private login/storage path.
 * Do not apply this to student room links or remote credentials. */
(function (root) {
  'use strict';
  const guest = new URLSearchParams(root.location.search).get('personal') !== '1';
  const prefix = 'tule68-preview-v1:';
  const key = name => guest ? prefix + name : name;
  const access = Object.freeze({guest,key});
  root.THTPreview = access;
  function addNotice(){
    const targetIds=['welcomeScreen','appShell','welcome','app'];
    const href=new URL(root.location.href);
    if(guest)href.searchParams.set('personal','1');else href.searchParams.delete('personal');
    href.hash='';
    for(const id of targetIds){
      const target=document.getElementById(id);
      if(!target||target.querySelector(':scope > .tht-review-mode'))continue;
      const bar=document.createElement('div');bar.className='tht-review-mode';
      bar.style.cssText='position:relative;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:6px 12px;margin:8px auto;padding:8px 12px;max-width:calc(100% - 24px);width:fit-content;box-sizing:border-box;border:1px solid currentColor;border-radius:12px;font-size:13px;line-height:1.4;text-align:center';
      const label=document.createElement('span'),link=document.createElement('a');
      label.textContent=guest?'Bản xem thử · Lưu riêng, không đồng bộ':'Hồ sơ cá nhân · Cổng PIN';
      link.textContent=guest?'Hồ sơ cá nhân (PIN)':'Về bản xem thử';
      link.href=href.href;link.style.cssText='font-weight:700;color:inherit;text-decoration:underline;overflow-wrap:anywhere;min-height:24px;display:inline-flex;align-items:center';
      bar.append(label,link);
      const head=target.querySelector(':scope > header');
      if(head)head.after(bar);else target.prepend(bar);
    }
    if(guest){
      const sync=document.getElementById('syncCard');
      if(sync){sync.hidden=true;sync.inert=true;sync.style.display='none';}
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',addNotice,{once:true});else addNotice();
})(window);
