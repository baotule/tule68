/* Bảng A Glass Liquid — hộp Cài đặt, nhớ lựa chọn, FPS<40 tự hạ kính. */
(function(){
var H=document.documentElement;
function get(k,d){try{return localStorage.getItem(k)||d}catch(e){return d}}
function set(k,v){try{localStorage.setItem(k,v)}catch(e){}}
var weak=(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4)||(navigator.deviceMemory&&navigator.deviceMemory<=4);
var glass=get('a.glass','auto'),guide=get('a.guide','on'),sweep=get('a.sweep','on'),autoDown=get('a.autodown','on');
function themePref(){var t=get('tht-a1-theme','auto');return(t==='light'||t==='dark')?t:'auto'}
function applyGlass(){
 var lvl=glass==='auto'?(weak?'light':'full'):glass;
 H.dataset.glass=lvl;H.dataset.guide=guide;H.dataset.sweep=sweep;
 document.querySelectorAll('#segGlass button').forEach(function(b){b.classList.toggle('on',b.dataset.v===glass)});
 document.querySelectorAll('#segTheme button').forEach(function(b){b.classList.toggle('on',b.dataset.v===themePref())});
 var g=document.getElementById('swGuide'),s=document.getElementById('swSweep'),a=document.getElementById('swAuto');
 if(g)g.checked=guide==='on';if(s)s.checked=sweep==='on';if(a)a.checked=autoDown==='on';
}
function fpsWatch(){
 if(autoDown!=='on'||H.dataset.glass==='light')return;
 var frames=0,start=performance.now();
 function tick(now){frames++;if(now-start<2000){requestAnimationFrame(tick);return}
  var fps=frames*1000/(now-start);
  if(fps<40){glass=H.dataset.glass==='full'?'balanced':'light';set('a.glass',glass);applyGlass()}}
 requestAnimationFrame(tick);
}
document.addEventListener('DOMContentLoaded',function(){
 applyGlass();setTimeout(fpsWatch,800);
 var dlg=document.getElementById('setDlg');
 document.querySelectorAll('.set-open').forEach(function(b){b.onclick=function(){applyGlass();if(dlg&&dlg.showModal)dlg.showModal()}});
 var close=document.getElementById('setClose');if(close)close.onclick=function(){dlg.close()};
 document.querySelectorAll('#segGlass button').forEach(function(b){b.onclick=function(){glass=b.dataset.v;set('a.glass',glass);applyGlass()}});
 document.querySelectorAll('#segTheme button').forEach(function(b){b.onclick=function(){
   var v=b.dataset.v;set('tht-a1-theme',v);H.dataset.themePref=v;
   var dark=v==='dark'||(v==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches);
   H.dataset.theme=dark?'dark':'light';
   var tb=document.getElementById('aTheme');if(tb)tb.dataset.mode=v;
   applyGlass()}});
 var tb=document.getElementById('aTheme');
 if(tb)tb.addEventListener('click',function(){setTimeout(applyGlass,60)});
 [['swGuide',function(v){guide=v;set('a.guide',v)}],['swSweep',function(v){sweep=v;set('a.sweep',v)}],['swAuto',function(v){autoDown=v;set('a.autodown',v)}]]
 .forEach(function(pair){var el=document.getElementById(pair[0]);if(el)el.onchange=function(){pair[1](el.checked?'on':'off');applyGlass()}});
});
})();
