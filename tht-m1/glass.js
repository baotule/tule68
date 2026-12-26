(function(){
var H=document.documentElement;
function get(k,d){try{return localStorage.getItem(k)||d}catch(e){return d}}
function set(k,v){try{localStorage.setItem(k,v)}catch(e){}}
var weak=(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4)||(navigator.deviceMemory&&navigator.deviceMemory<=4);
var glass=get('m1.glass','auto'), guide=get('m1.guide','on'), sweep=get('m1.sweep','on'), autoDown=get('m1.autodown','on');
function applyGlass(){
 var lvl=glass==='auto'?(weak?'light':'full'):glass;
 H.dataset.glass=lvl;H.dataset.guide=guide;H.dataset.sweep=sweep;
 document.querySelectorAll('#segGlass button').forEach(function(b){b.classList.toggle('on',b.dataset.v===glass)});
 var t=get('m1.theme','Tự động'),tv=t==='Tối'?'dark':t==='Sáng'?'light':'auto';
 document.querySelectorAll('#segTheme button').forEach(function(b){b.classList.toggle('on',b.dataset.v===tv)});
 var g=document.getElementById('swGuide'),s=document.getElementById('swSweep'),a=document.getElementById('swAuto');
 if(g)g.checked=guide==='on';if(s)s.checked=sweep==='on';if(a)a.checked=autoDown==='on';
}
function fpsWatch(){
 if(autoDown!=='on'||H.dataset.glass==='light')return;
 var frames=0,start=performance.now();
 function tick(now){frames++;if(now-start<2000){requestAnimationFrame(tick);return}
  var fps=frames*1000/(now-start);
  if(fps<40){glass=H.dataset.glass==='full'?'balanced':'light';set('m1.glass',glass);applyGlass()}}
 requestAnimationFrame(tick);
}
document.addEventListener('DOMContentLoaded',function(){
 applyGlass();setTimeout(fpsWatch,800);
 var dlg=document.getElementById('setDlg');
 document.querySelectorAll('.set-open').forEach(function(b){b.onclick=function(){applyGlass();if(dlg.showModal)dlg.showModal()}});
 var close=document.getElementById('setClose');if(close)close.onclick=function(){dlg.close()};
 document.querySelectorAll('#segGlass button').forEach(function(b){b.onclick=function(){glass=b.dataset.v;set('m1.glass',glass);applyGlass()}});
 document.querySelectorAll('#segTheme button').forEach(function(b){b.onclick=function(){
   var v=b.dataset.v;set('m1.theme',v==='dark'?'Tối':v==='light'?'Sáng':'Tự động');
   var dark=v==='dark'||(v==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches);
   H.dataset.theme=dark?'dark':'light';applyGlass()}});
 [['swGuide',function(v){guide=v;set('m1.guide',v)}],['swSweep',function(v){sweep=v;set('m1.sweep',v)}],['swAuto',function(v){autoDown=v;set('m1.autodown',v)}]]
 .forEach(function(pair){var el=document.getElementById(pair[0]);if(el)el.onchange=function(){pair[1](el.checked?'on':'off');applyGlass()}});
});
})();
