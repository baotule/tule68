/* Cùng lựa chọn giao diện cho trang soạn đề và Phòng làm bài Bảng A. */
(function(root){
  'use strict';
  const key=root.THTPreview?.key('tht-a1-theme')||'tht-a1-theme', legacyKey=root.THTPreview?.key('tht-a-student:theme')||'tht-a-student:theme';
  const modes=Object.freeze(['auto','light','dark']);
  const names=Object.freeze(['Tự động','Sáng','Tối']);
  const glyph=value=>['auto','light','dark'].includes(value)?value:'auto';
  const media=root.matchMedia?.('(prefers-color-scheme: dark)');
  const normalize=value=>modes.includes(value)?value:'auto';
  const resolve=value=>normalize(value)==='auto'?(media?.matches?'dark':'light'):normalize(value);
  function load(){
    const fallback='auto';
    try{return normalize(root.localStorage.getItem(key)??root.localStorage.getItem(legacyKey)??fallback);}
    catch{return fallback;}
  }
  // Hai trang có không gian lưu trữ khác nhau trong chế độ xem thử.
  // Chỉ gửi lựa chọn giao diện, không đọc kho dữ liệu của trang kia.
  const channel=typeof root.BroadcastChannel==='function'?new root.BroadcastChannel('tht-a:appearance'):null;
  function save(value){channel?.postMessage({mode:normalize(value)});try{root.localStorage.setItem(key,normalize(value));}catch{/* Theme still works for this page. */}}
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
  const paperKey=root.THTPreview?.key('tht-a-paper-v1')||'tht-a-paper-v1';
  const papers=[['circuit','Bảng mạch','Circuit'],['notebook','Vở ô li','Notebook'],['blueprint','Bản thiết kế','Blueprint'],['pixels','Điểm ảnh','Pixels']];
  const paper=id=>papers.some(p=>p[0]===id)?id:'circuit';
  function paintPaper(id){document.documentElement.dataset.paper=paper(id);}
  function loadPaper(){try{return paper(localStorage.getItem(paperKey));}catch{return 'circuit';}}
  function menu(button,changeMode){
    const panel=document.createElement('div');
    panel.id='appearancePanel';panel.className='a-appearance';panel.hidden=true;
    panel.setAttribute('role','group');
    button.after(panel);
    button.setAttribute('aria-controls',panel.id);
    button.setAttribute('aria-expanded','false');
    const close=(focus=false)=>{
      panel.hidden=true;button.setAttribute('aria-expanded','false');if(focus)button.focus();
    };
    function render(){
      const en=document.documentElement.lang==='en';
      panel.setAttribute('aria-label',en?'Appearance settings':'Cài đặt giao diện');
      panel.replaceChildren();
      for(const [label,items,type,current] of [
        [en?'Background':'Chủ đề nền',papers,'paper',document.documentElement.dataset.paper],
        [en?'Color mode':'Chế độ',modes.map((m,i)=>[m,names[i],['Auto','Light','Dark'][i]]),'mode',document.documentElement.dataset.themePref]
      ]){
        const title=document.createElement('b');title.textContent=label;panel.append(title);
        const row=document.createElement('div');row.className='a-appearance-'+type;panel.append(row);
        for(const [id,vi,eng] of items){
          const item=document.createElement('button');item.type='button';item.dataset[type+'Choice']=id;
          item.setAttribute('aria-pressed',String(id===current));
          if(type==='paper'){const swatch=document.createElement('span');swatch.dataset.swatch=id;item.append(swatch);}
          item.append(en?eng:vi);
          item.onclick=()=>{
            if(type==='paper'){
              paintPaper(id);channel?.postMessage({paper:id});try{localStorage.setItem(paperKey,id);}catch{}
              row.querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',String(el===item)));
            }else{changeMode(id);close(true);}
          };
          row.append(item);
        }
      }
      root.Motion4?.options(panel);
    }
    button.addEventListener('click',()=>{
      if(!panel.hidden){close();return;}
      render();panel.hidden=false;button.setAttribute('aria-expanded','true');

    });
    document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!panel.contains(e.target)&&!button.contains(e.target))close();});
    document.addEventListener('keydown',e=>{if(!panel.hidden&&e.key==='Escape'){e.preventDefault();close(true);}});
    document.addEventListener('focusin',e=>{if(!panel.hidden&&!panel.contains(e.target)&&e.target!==button)close();});
    channel?.addEventListener('message',e=>{if(papers.some(p=>p[0]===e.data?.paper))paintPaper(e.data.paper)});
    window.addEventListener('storage',e=>{if(e.key===paperKey||e.key===null){paintPaper(e.newValue);if(!panel.hidden)close();}});
    window.addEventListener('resize',()=>{if(!panel.hidden)close();});
    window.addEventListener('pageshow',()=>paintPaper(loadPaper()));
  }
  const scrollLine=()=>document.querySelectorAll('.a-head').forEach(el=>el.toggleAttribute('data-scrolled',window.scrollY>2));
  window.addEventListener('scroll',scrollLine,{passive:true});
  window.addEventListener('pageshow',scrollLine);
  paintPaper(loadPaper());
  root.THTAppearance=Object.freeze({key,modes,names,glyph,normalize,resolve,load,save,paint,watch,menu});
  paint(load()); // Before CSS: no flash of the other palette.
})(window);
