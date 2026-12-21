/* Bản thử chỉ thêm lớp trình bày; không can thiệp cấu trúc biểu mẫu hay dữ liệu. */
(() => {
 'use strict';
 if (new URLSearchParams(location.search).get('giao-dien') !== 'phien') return;
 const script=document.currentScript;
 const root=document.documentElement;
 const css=document.createElement('link');
 css.rel='stylesheet'; css.href=new URL('phien-thuoc.css?v=3',script.src);
 css.addEventListener('load',()=>{
  root.dataset.phien='';
  const badge=document.createElement('span');
  badge.className='phien-beta-label';
  document.querySelector('.welcome .w-title')?.before(badge);
  const localize=()=>{badge.textContent=root.lang.startsWith('en')?'Ruler preview':'Đang thử · Phiến Thước M1';};
  localize();
  new MutationObserver(localize).observe(root,{attributes:true,attributeFilter:['lang']});
 },{once:true});
 document.head.append(css);
})();
