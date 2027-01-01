/* Visual+ Prism · shared palette/mode preferences; original app settings stay authoritative. */
(()=>{'use strict';
const root=document.documentElement,themeMedia=matchMedia('(prefers-color-scheme: dark)'),reduceMedia=matchMedia('(prefers-reduced-motion: reduce)');
const read=k=>{try{return localStorage.getItem(k)}catch{return null}},save=(k,v)=>{try{localStorage.setItem(k,String(v))}catch{}};
let palette=read('gmdt_prism_palette')||'ubuntu';if(palette==='jade')palette='ubuntu';if(!['ubuntu','ocean','violet'].includes(palette))palette='ubuntu';
let mode=read('gmdt_prism_mode')||read('gmdt_release_theme_pref')||(read('gmdt_kho_dark')===null?'auto':read('gmdt_kho_dark')==='true'?'dark':'light');
if(!['auto','light','dark'].includes(mode))mode='auto';
let manual=read('gmdt_kho_reduce')==='true';
const darkWanted=()=>mode==='dark'||mode==='auto'&&themeMedia.matches;
function prepaint(){root.dataset.prismTheme='true';root.dataset.palette=palette;root.dataset.mode=darkWanted()?'dark':'light';root.dataset.theme=root.dataset.mode;root.dataset.prismReduce=String(manual||reduceMedia.matches);root.dataset.reduce=root.dataset.prismReduce;root.dataset.motion=manual||reduceMedia.matches?'reduce':'full';save('gmdt_prism_palette',palette);save('gmdt_prism_mode',mode);save('gmdt_release_theme_pref',mode);save('gmdt_kho_dark',darkWanted());save('gmdt_welcome_last_dark',darkWanted())}
prepaint();
const icons={
 palette:'<path d="M12 3a9 9 0 1 0 0 18h1.4a1.9 1.9 0 0 0 1.5-3.1c-.5-.7 0-1.9 1-1.9h1.7c2 0 3.4-1.5 3.4-3.8A9 9 0 0 0 12 3Z"/><circle cx="7.5" cy="10" r="1"/><circle cx="11" cy="6.8" r="1"/><circle cx="15.5" cy="8" r="1"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.5 1.5m11.2 11.2 1.5 1.5M6.4 17.6l-1.5 1.5M17.6 6.4l1.5-1.5"/>',
 moon:'<path d="M20.5 14.5a8.5 8.5 0 0 1-11-11A9 9 0 1 0 20.5 14.5Z"/>',
 auto:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor" stroke="none"/>',
 check:'<path d="m5 12 4 4L19 6"/>',motion:'<path d="M3 12h5l3-7 3 14 3-7h4"/>'};
const svg=(name,attr='')=>'<svg viewBox="0 0 24 24" aria-hidden="true" '+attr+'>'+icons[name]+'</svg>';
function init(){
 const $=id=>document.getElementById(id),theme=$('theme'),host=$('app')||$('page'),isWelcome=!host,tools=theme?.parentElement;if(!theme||!tools)return;
 let reduce=$('reduce')||$('motion');if(!reduce){reduce=document.createElement('button');reduce.id='motion';reduce.type='button';reduce.textContent='Giảm chuyển động';reduce.setAttribute('aria-pressed',String(manual))}
 let pb=$('prismPalette');if(!pb){pb=document.createElement('button');pb.id='prismPalette';pb.type='button';tools.insertBefore(pb,theme)}pb.classList.add('prism-icon-btn');pb.setAttribute('aria-label','Chủ đề giao diện');pb.setAttribute('title','Chủ đề giao diện');pb.setAttribute('aria-expanded','false');pb.innerHTML=svg('palette');theme.classList.add('prism-icon-btn','prism-mode-btn');theme.type='button';tools.classList.add('prism-tools');
 const panel=document.createElement('div');panel.id='prismThemePanel';panel.className='prism-theme-panel';panel.hidden=true;panel.setAttribute('role','dialog');panel.setAttribute('aria-label','Chủ đề giao diện');pb.setAttribute('aria-controls',panel.id);
 panel.innerHTML='<div class="prism-theme-title"><div><span>GIAO DIỆN CỦA EM</span><h2>Chọn sắc thái</h2></div><button type="button" id="prismCloseTheme" class="prism-close-btn" aria-label="Đóng">×</button></div><div class="prism-theme-options"><button type="button" data-prism-palette="ocean"><span class="prism-swatch ocean"></span><span><strong>Hải Lam</strong><small>Lam biển · thanh thoát</small></span>'+svg('check')+'</button><button type="button" data-prism-palette="ubuntu"><span class="prism-swatch ubuntu"></span><span><strong>Ubuntu</strong><small>Cam ấm · tím mận</small></span>'+svg('check')+'</button><button type="button" data-prism-palette="violet"><span class="prism-swatch violet"></span><span><strong>Tử Lam</strong><small>Lam tím · sâu nhẹ</small></span>'+svg('check')+'</button></div><div class="prism-mode-select" role="group" aria-label="Chế độ màu"><button type="button" data-prism-mode="auto">Tự động</button><button type="button" data-prism-mode="light">Sáng</button><button type="button" data-prism-mode="dark">Tối</button></div><div class="prism-motion-row"></div>';
 document.body.append(panel);panel.querySelector('.prism-motion-row').append(reduce);reduce.classList.add('prism-reduce-button');reduce.setAttribute('type','button');
 const label=()=>({auto:'Tự động',light:'Sáng',dark:'Tối'})[mode];
 function icon(){let use=theme.querySelector('svg[data-prism-icon]');const id=mode==='auto'?'auto':mode==='dark'?'moon':'sun';if(use&&use.dataset.prismIcon===id)return;theme.querySelectorAll('svg').forEach(s=>s.remove());let span=theme.querySelector('#themeText')||theme.querySelector('.prism-mode-label');if(!span){span=document.createElement('span');span.className='prism-mode-label';theme.replaceChildren(span)}span.classList.add('prism-mode-label');span.textContent=label();theme.insertAdjacentHTML('afterbegin',svg(id,'data-prism-icon="'+id+'"'));theme.setAttribute('aria-label','Giao diện '+label());theme.title='Giao diện '+label()}
 function reflect(){prepaint();icon();panel.querySelectorAll('[data-prism-palette]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.prismPalette===palette)));panel.querySelectorAll('[data-prism-mode]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.prismMode===mode)));const used=manual||reduceMedia.matches;root.dataset.prismReduce=String(used);root.dataset.motion=used?'reduce':'full';if(isWelcome){reduce.setAttribute('aria-pressed',String(manual));reduce.setAttribute('aria-checked',String(manual));reduce.textContent=manual?'Bật chuyển động':'Giảm chuyển động'}reduce.setAttribute('aria-label',manual?'Bật chuyển động':'Giảm chuyển động')}
 function syncMode(next){mode=next;const want=darkWanted(),current=host?.classList.contains('dark');prepaint();if(host&&current!==want){const handler=theme.onclick;if(typeof handler==='function')handler.call(theme);else host.classList.toggle('dark',want)}reflect()}
 theme.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();syncMode(({auto:'light',light:'dark',dark:'auto'})[mode])},true);
 reduce.addEventListener('click',()=>{setTimeout(()=>{if(isWelcome){manual=!manual;save('gmdt_kho_reduce',manual)}else manual=read('gmdt_kho_reduce')==='true';reflect()})});
 function close(){panel.hidden=true;pb.setAttribute('aria-expanded','false')}
 pb.onclick=()=>{panel.hidden=!panel.hidden;pb.setAttribute('aria-expanded',String(!panel.hidden))};panel.querySelector('#prismCloseTheme').onclick=close;
 document.addEventListener('click',e=>{if(!panel.hidden&&!panel.contains(e.target)&&!pb.contains(e.target))close()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){close();pb.focus()}});
 panel.querySelectorAll('[data-prism-palette]').forEach(x=>x.onclick=()=>{if(x.dataset.prismPalette===palette)return;palette=x.dataset.prismPalette;reflect();if(root.dataset.prismReduce!=='true')(host||document.querySelector('main'))?.animate([{opacity:.88},{opacity:1}],{duration:250,easing:'ease-out'})});
 panel.querySelectorAll('[data-prism-mode]').forEach(x=>x.onclick=()=>syncMode(x.dataset.prismMode));
 themeMedia.addEventListener?.('change',()=>{if(mode==='auto')syncMode('auto')});reduceMedia.addEventListener?.('change',reflect);
 new MutationObserver(()=>{if(!theme.querySelector('[data-prism-icon]'))icon()}).observe(theme,{childList:true,subtree:false});
 if(host)new MutationObserver(()=>{manual=read('gmdt_kho_reduce')==='true';reflect()}).observe(host,{attributes:true,attributeFilter:['class']});
 window.addEventListener('pageshow',()=>{palette=read('gmdt_prism_palette')||palette;mode=read('gmdt_prism_mode')||mode;manual=read('gmdt_kho_reduce')==='true';syncMode(mode)});
 // The existing category handlers still own filter state; shared indicator simply follows the active button.
 const nav=document.querySelector('.app .filter');if(nav){const pill=document.createElement('span');pill.className='prism-filter-pill';pill.setAttribute('aria-hidden','true');nav.prepend(pill);const place=()=>{const active=nav.querySelector('button.active');if(!active||!active.offsetWidth){pill.hidden=true;return}pill.hidden=false;pill.style.transform='translate('+active.offsetLeft+'px,'+active.offsetTop+'px) scaleX('+(active.offsetWidth/100)+')';pill.style.height=active.offsetHeight+'px'};new MutationObserver(()=>requestAnimationFrame(place)).observe(nav,{subtree:true,attributes:true,attributeFilter:['class']});window.addEventListener('resize',place);requestAnimationFrame(place)}
 syncMode(mode)
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
