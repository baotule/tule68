/* Lớp xem thử theo URL. Chỉ trình bày, không đổi luồng soạn, dữ liệu hay cài đặt. */
(() => {
 'use strict';
 if (new URLSearchParams(location.search).get('giao-dien') !== 'phien') return;
 const root=document.documentElement, get=id=>document.getElementById(id);
 const compose=get('compose'), rv=get('rv'), a=get('one'), b=get('three');
 const info=compose?.querySelector('.m-exam-info'), topics=compose?.querySelector('.m-allocation');
 if (!rv || !a || !b || !info || !topics) return;
 const css=document.createElement('link');
 css.rel='stylesheet';css.href=new URL('phien-thuoc.css?v=1',document.currentScript.src);
 const badge=document.createElement('span');
 badge.className='phien-beta-label';
 document.querySelector('.welcome .w-title')?.before(badge);
 const figure=document.createElement('div');
 figure.className='phien-figure'; figure.setAttribute('aria-hidden','true');
 figure.innerHTML="<svg viewBox=\"0 0 620 240\" aria-hidden=\"true\"><defs><pattern id=\"phien-grid\" width=\"22\" height=\"22\" patternUnits=\"userSpaceOnUse\"><path d=\"M22 0H0V22\" fill=\"none\" stroke=\"#bcdfcb\" stroke-opacity=\".18\"/></pattern><linearGradient id=\"phien-jade\" x2=\".6\" y2=\"1\"><stop stop-color=\"#a2f1d0\"/><stop offset=\"1\" stop-color=\"#087555\"/></linearGradient><linearGradient id=\"phien-amber\" x2=\".6\" y2=\"1\"><stop stop-color=\"#ffe1a8\"/><stop offset=\"1\" stop-color=\"#a06a28\"/></linearGradient><clipPath id=\"phien-clip\"><path d=\"M50 154 190 77 570 70 556 130 410 205 58 207Z\"/></clipPath></defs>\n<path d=\"M12 0h596v240H12z\" fill=\"url(#phien-grid)\"/><path d=\"M41 117h537M72 25h520M120 224l300-183M230 231l300-183\" fill=\"none\" stroke=\"#b9d4aa\" stroke-dasharray=\"3 5\" opacity=\".32\"/>\n<g clip-path=\"url(#phien-clip)\"><path d=\"M0 0h620v240H0z\" fill=\"url(#phien-amber)\"/><path data-phien-left=\"\" fill=\"url(#phien-jade)\"/><path d=\"M50 154 410 151 570 70 556 130 410 205 58 207Z\" fill=\"#071b17\" opacity=\".26\"/><path d=\"M410 151v54l146-75 14-60z\" fill=\"#091e16\" opacity=\".24\"/><path class=\"glare\" d=\"M80 148 210 76l51-1-133 75zM346 152 491 71l15-1-143 82z\" fill=\"white\" opacity=\".22\"/></g>\n<path d=\"M50 154 190 77 570 70 556 130 410 205 58 207Z M50 154 410 151 570 70 M410 151v54\" stroke=\"#d5f6e8\" fill=\"none\" stroke-width=\"1.4\"/><path data-phien-cut=\"\" stroke=\"#fff4d0\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M48 218h367M50 214v8M410 213v10\" stroke=\"#c5e9da\" opacity=\".62\" fill=\"none\"/></svg>";
 function draw(){
  const count=e=>Math.max(0,Math.trunc(e.valueAsNumber||0));
  const x=count(a), y=count(b), r=x+y?x/(x+y):0;
  const lerp=(p,q)=>p+(q-p)*r, P=lerp(50,410), Q=lerp(190,570), R=lerp(58,410);
  figure.querySelector('[data-phien-left]').setAttribute('d',r===0?'':'M49 68H'+Q+'L'+P+' 154 '+R+' 209H49Z');
  figure.querySelector('[data-phien-cut]').setAttribute('d',r>0&&r<1?'M'+Q+' '+lerp(77,70)+'L'+P+' '+lerp(154,151)+'L'+R+' '+lerp(207,205):'');
  figure.toggleAttribute('data-phien-empty',x+y===0);
 }
 function localize(){badge.textContent=root.lang.startsWith('en')?'Ruler Prism preview':'Đang thử · Phiến Thước M1';}
 css.addEventListener('load',()=>{
  compose.insertBefore(rv,topics);
  rv.querySelector('.rv-top').after(figure);
  root.dataset.phien='';
  localize();draw();
  for(const e of [a,b]) e.addEventListener('input',draw);
  const numbers=new MutationObserver(draw);
  for(const id of ['rv-one','rv-two']) numbers.observe(get(id),{childList:true,characterData:true,subtree:true});
  new MutationObserver(localize).observe(root,{attributes:true,attributeFilter:['lang']});
 },{once:true});
 document.head.append(css);
})();
