/* Cùng lựa chọn giao diện cho trang soạn đề và Phòng làm bài Bảng A. */
(function(root){
  'use strict';
  const key=root.THTPreview?.key('tht-a1-theme')||'tht-a1-theme', legacyKey=root.THTPreview?.key('tht-a-student:theme')||'tht-a-student:theme';
  const langKey=root.THTPreview?.key('tht-a1-language')||'tht-a1-language';
  const modes=Object.freeze(['auto','light','dark']);
  const names=Object.freeze(['Tự động','Sáng','Tối']);
  const glyph=value=>['auto','light','dark'].includes(value)?value:'auto';
  const nextMode=value=>modes[(modes.indexOf(normalize(value))+1)%modes.length];
  const media=root.matchMedia?.('(prefers-color-scheme: dark)');
  const normalize=value=>modes.includes(value)?value:'auto';
  const resolve=value=>normalize(value)==='auto'?(media?.matches?'dark':'light'):normalize(value);
  function load(){
    const fallback='auto';
    try{return normalize(root.localStorage.getItem(key)??root.localStorage.getItem(legacyKey)??fallback);}
    catch{return fallback;}
  }
  const channel=typeof root.BroadcastChannel==='function'?new root.BroadcastChannel('tht-a:appearance'):null;
  function save(value){channel?.postMessage({mode:normalize(value)});try{root.localStorage.setItem(key,normalize(value));}catch{}}
  function paint(value){
    value=normalize(value);
    document.documentElement.dataset.theme=resolve(value);
    document.documentElement.dataset.themePref=value;
    return value;
  }
  function watch(onPreference,onSystem){
    channel?.addEventListener('message',e=>{if(modes.includes(e.data?.mode))onPreference(e.data.mode)});
    root.addEventListener('storage',e=>{if(e.key===key||e.key===null)onPreference(normalize(e.newValue));});
    if(typeof media?.addEventListener==='function')media.addEventListener('change',onSystem);
    else media?.addListener?.(onSystem);
  }
  function currentLang(){
    try{return root.localStorage.getItem(langKey)==='en'?'en':'vi';}
    catch{return document.documentElement.lang==='en'?'en':'vi';}
  }
  function menu(button,onLangChange){
    if(!button)return;
    const panel=document.createElement('div');
    panel.id='appearancePanel';panel.className='a-appearance';panel.hidden=true;
    panel.setAttribute('role','dialog');
    button.after(panel);
    button.setAttribute('aria-controls',panel.id);
    button.setAttribute('aria-expanded','false');
    const close=(focus=false)=>{
      panel.hidden=true;button.setAttribute('aria-expanded','false');if(focus)button.focus({preventScroll:true});
    };
    function render(){
      const lang=currentLang(), en=lang==='en';
      panel.setAttribute('aria-label',en?'Appearance & language':'Giao diện & ngôn ngữ');
      panel.replaceChildren();

      const head=document.createElement('div');head.className='a-appearance-head';
      const title=document.createElement('strong');title.textContent=en?'Appearance & 4 themes':'Giao diện & 4 chủ đề';
      const closeBtn=document.createElement('button');closeBtn.type='button';closeBtn.className='a-appearance-close';
      const closeLbl=en?'Close theme panel':'Đóng bảng chủ đề';
      closeBtn.setAttribute('aria-label',closeLbl);closeBtn.title=closeLbl;
      closeBtn.innerHTML='<svg class="ic a-ui-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" d="M18 6 6 18"/><path fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" d="m6 6 12 12"/></svg>';
      closeBtn.onclick=()=>close(true);
      head.append(title,closeBtn);
      panel.append(head);

      // Bộ chọn ngôn ngữ VI / EN thay cho vị trí Tự động / Sáng / Tối trùng lặp
      const langSec=document.createElement('div');langSec.className='a-appearance-sec';
      const langTitle=document.createElement('b');
      langTitle.innerHTML='<svg class="ic a-ui-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" cx="12" cy="12" r="9"/><path fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" d="M3 12h18"/><path fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18Z"/></svg><span>'+(en?'Language':'Ngôn ngữ')+'</span>';
      const langRow=document.createElement('div');langRow.className='a-lang-row';langRow.setAttribute('role','group');langRow.setAttribute('aria-label',en?'Language':'Ngôn ngữ');
      for(const [code,badge,label] of [['vi','VI','Tiếng Việt'],['en','EN','English']]){
        const btn=document.createElement('button');btn.type='button';btn.className='a-opt-btn';btn.dataset.lang=code;
        btn.setAttribute('lang',code);btn.setAttribute('aria-pressed',String(lang===code));
        btn.setAttribute('data-no-i18n','');
        btn.innerHTML='<span class="a-lang-code">'+badge+'</span><span>'+label+'</span>';
        btn.onclick=()=>{
          if(typeof onLangChange==='function')onLangChange(code);
          render();
        };
        langRow.append(btn);
      }
      langSec.append(langTitle,langRow);
      panel.append(langSec);

      // 4 chủ đề tùy chọn + Mặc định + Giảm chuyển động
      const palSec=document.createElement('div');palSec.className='a-appearance-sec';
      root.Motion4?.options(palSec);
      panel.append(palSec);
    }
    button.addEventListener('click',e=>{
      if(!panel.hidden){close();return;}
      render();panel.hidden=false;button.setAttribute('aria-expanded','true');
      if(e.detail===0){
        const first=panel.querySelector('[data-lang][aria-pressed="true"]')||panel.querySelector('button');
        first?.focus({preventScroll:true});
      }
    });
    document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!panel.contains(e.target)&&!button.contains(e.target))close();});
    document.addEventListener('keydown',e=>{if(!panel.hidden&&e.key==='Escape'){e.preventDefault();close(true);}});
    window.addEventListener('storage',e=>{if(e.key===langKey&&!panel.hidden)render();});
  }
  // Thanh chức năng bám ngay dưới đầu trang, kể cả khi đầu trang xuống dòng.
  function trackTeacherHeader(){
    const app=document.getElementById('appShell');
    const header=app&&app.querySelector(':scope > .topbar');
    const nav=app&&app.querySelector(':scope > .nav-wrap');
    if(!header||!nav)return;
    let last='';
    const measure=()=>{
      const h=header.getBoundingClientRect().height,nh=nav.getBoundingClientRect().height;
      if(!h||!nh)return;
      const key=h+':'+nh;
      if(key===last)return;
      last=key;
      document.documentElement.style.setProperty('--teacher-header-h',h+'px');
      document.documentElement.style.setProperty('--teacher-nav-h',nh+'px');
    };
    measure();
    if(root.ResizeObserver){const ro=new root.ResizeObserver(measure);ro.observe(header);ro.observe(nav);}
    root.addEventListener('resize',measure,{passive:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',trackTeacherHeader,{once:true});
  else trackTeacherHeader();

  const scrollLine=()=>document.querySelectorAll('.a-head').forEach(el=>el.toggleAttribute('data-scrolled',window.scrollY>2));
  window.addEventListener('scroll',scrollLine,{passive:true});
  window.addEventListener('pageshow',scrollLine);
  root.THTAppearance=Object.freeze({key,modes,names,glyph,nextMode,normalize,resolve,load,save,paint,watch,menu});
  paint(load());
})(window);
