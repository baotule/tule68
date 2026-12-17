/* Cùng lựa chọn giao diện cho trang soạn đề và Phòng làm bài Bảng A. */
(function(root){
  'use strict';
  const key='tht-a1-theme', legacyKey='tht-a-student:theme';
  const modes=Object.freeze(['auto','light','dark']);
  const names=Object.freeze(['Tự động','Sáng','Tối']);
  const glyph=value=>['auto','light','dark'].includes(value)?value:'auto';
  const media=root.matchMedia?.('(prefers-color-scheme: dark)');
  const normalize=value=>modes.includes(value)?value:'auto';
  const resolve=value=>normalize(value)==='auto'?(media?.matches?'dark':'light'):normalize(value);
  function load(){
    const fallback=document.documentElement.hasAttribute('data-tht-student')?'light':'auto';
    try{return normalize(root.localStorage.getItem(key)??root.localStorage.getItem(legacyKey)??fallback);}
    catch{return fallback;}
  }
  function save(value){try{root.localStorage.setItem(key,normalize(value));}catch{/* Theme still works for this page. */}}
  function paint(value){
    value=normalize(value);
    document.documentElement.dataset.theme=resolve(value);
    document.documentElement.dataset.themePref=value;
    return value;
  }
  function watch(onPreference,onSystem){
    root.addEventListener('storage',e=>{if(e.key===key||e.key===null)onPreference(normalize(e.newValue));});
    if(typeof media?.addEventListener==='function')media.addEventListener('change',onSystem);
    else media?.addListener?.(onSystem);
  }
  root.THTAppearance=Object.freeze({key,modes,names,glyph,normalize,resolve,load,save,paint,watch});
  paint(load()); // Before CSS: no flash of the other palette.
})(window);
