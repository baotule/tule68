(function(){
"use strict";
const shell=()=>document.querySelector(".app,.page,.lab");
const system=window.matchMedia("(prefers-reduced-motion: reduce)");
const reduced=()=>system.matches||!!shell()?.classList.contains("reduce");
let ghost=null,toast=null,toastTimer=null,pressed=null,frame=0,tilted=null,tiltXY=null;
function clearPress(){pressed?.classList.remove("motion-pressed");pressed=null}
function clearTilt(){tilted?.style.removeProperty("--rx");tilted?.style.removeProperty("--ry");tilted=null;tiltXY=null}
function ripple(e,b){if(reduced()||b.disabled)return;const r=document.createElement("span");r.className="m4-ripple";r.setAttribute("aria-hidden","true");const box=b.getBoundingClientRect();r.style.setProperty("--px",(e.clientX-box.left)+"px");r.style.setProperty("--py",(e.clientY-box.top)+"px");b.querySelector(".m4-ripple")?.remove();b.append(r);setTimeout(()=>r.remove(),650)}
document.addEventListener("pointerdown",e=>{let b=e.target.closest("button");if(!b||b.disabled||reduced())return;clearPress();pressed=b;b.classList.add("motion-pressed");if(!b.matches(".book,.pageNumbers button,.pager-arrow,#pageJump,#jumpGo"))ripple(e,b)},{passive:true});
window.addEventListener("pointerup",clearPress,{passive:true});window.addEventListener("pointercancel",clearPress,{passive:true});window.addEventListener("blur",()=>{clearPress();clearTilt()});
document.addEventListener("pointermove",e=>{if(reduced()||e.pointerType!=="mouse")return;let t=e.target.closest(".book");if(!t){clearTilt();return}if(tilted!==t){clearTilt();tilted=t}tiltXY=[e.clientX,e.clientY];if(frame)return;frame=requestAnimationFrame(()=>{frame=0;if(!tilted||!tiltXY)return;const q=tilted.getBoundingClientRect(),[x,y]=tiltXY;tilted.style.setProperty("--rx",Math.max(-4,Math.min(4,(q.top+q.height/2-y)/q.height*8))+"deg");tilted.style.setProperty("--ry",Math.max(-4,Math.min(4,(x-q.left-q.width/2)/q.width*8))+"deg")})},{passive:true});
document.addEventListener("pointerout",e=>{if(tilted&&!tilted.contains(e.relatedTarget))clearTilt()},{passive:true});
// Do not clone the departing panel over the next one. The incoming real panel
// already has a directional entry animation, so rapid taps never stack overlays.
function clearTransitionGhosts(){ghost?.remove();ghost=null;document.querySelectorAll(".m4-exit-ghost,.m4-card-ghost,.m4-route-ghost").forEach(x=>x.remove())}
function exitPanel(panel,dir){clearTransitionGhosts();clearPress();clearTilt()}
function notify(message){if(toast)toast.remove();clearTimeout(toastTimer);toast=document.createElement("div");toast.className="m4-toast";toast.setAttribute("role","status");toast.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4 10-10"/></svg>';const s=document.createElement("span");s.textContent=message;toast.append(s);const panel=document.querySelector("section.panel:not([hidden])");const anchor=panel?.querySelector("#practiceMsg")||panel?.querySelector("#result")||panel?.querySelector("#prediction");if(anchor){toast.classList.add("inline");anchor.insertAdjacentElement("afterend",toast)}else if(panel){toast.classList.add("inline");panel.append(toast)}else{shell().append(toast)}toastTimer=setTimeout(()=>{toast?.remove();toast=null},2200)}
function pop(node,cls="popped"){if(!node||reduced())return;node.classList.remove(cls);void node.offsetWidth;node.classList.add(cls)}
const bar=document.createElement("div");bar.className="m4-viewport-progress";bar.setAttribute("aria-hidden","true");const top=document.createElement("button");top.className="m4-top";top.setAttribute("aria-label","Về đầu trang");top.innerHTML='<svg viewBox="0 0 24 24"><path d="m6 14 6-6 6 6M12 8v11"/></svg>';
function install(){const app=shell();if(!app)return;app.append(bar,top);top.onclick=()=>window.scrollTo({top:0,behavior:reduced()?"instant":"smooth"});let scheduled=false;const scroll=()=>{if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;const h=document.documentElement.scrollHeight-innerHeight;bar.style.transform="scaleX("+(h>0?Math.min(1,Math.max(0,scrollY/h)):0)+")";const footer=document.querySelector(".chapterfoot");const foot=footer?.getBoundingClientRect();const show=scrollY>520&&!(foot&&foot.top<innerHeight&&foot.bottom>0);top.classList.toggle("visible",show);top.tabIndex=show?0:-1})};window.addEventListener("scroll",scroll,{passive:true});window.addEventListener("resize",scroll,{passive:true});scroll();new MutationObserver(()=>{if(reduced()){clearPress();clearTilt();clearTransitionGhosts()}}).observe(app,{attributes:true,attributeFilter:["class"]});system.addEventListener?.("change",()=>{if(reduced()){clearPress();clearTilt();clearTransitionGhosts()}})}
function exitCards(grid,dir=1){clearTransitionGhosts();clearPress();clearTilt();grid?.querySelectorAll(".m4-ripple").forEach(x=>x.remove())}
let navigating=false;
window.addEventListener("pageshow",()=>{navigating=false;clearTransitionGhosts()});
function navigate(url,from,reverse=false){
 if(navigating)return;navigating=true;clearTransitionGhosts();clearPress();clearTilt();
 if(reduced()||!from||!from.animate){location.href=url;return}
 // Only the clicked element responds. No fixed or cloned card floats across the viewport.
 from.querySelectorAll(".m4-ripple").forEach(x=>x.remove());
 let finished=false;const done=()=>{if(finished)return;finished=true;location.href=url};
 try{from.animate([{transform:"scale(1)",opacity:1},{transform:"scale(.98)",opacity:.94}],{duration:95,easing:"ease-out"}).finished.then(done,done)}catch{done()}
 setTimeout(done,140)
}
window.Motion4={exitPanel,exitCards,notify,pop,reduced,navigate};if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",install,{once:true});else install();
})();
