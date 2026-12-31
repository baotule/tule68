(function(){
"use strict";
const $=id=>document.getElementById(id),root=$("page"),body=$("lessonBody"),loading=$("lessonLoading"),missing=$("missing"),id=new URLSearchParams(location.search).get("id"),registry=window.GMDT_LESSON_REGISTRY||{},ready=window.GMDT_READY||[];
window.GMDT_PAGE_READY_STATE="loading";
const finish=()=>{root.removeAttribute("data-loading");if(loading)loading.hidden=true;window.GMDT_PAGE_READY_STATE="ready"};
const fail=()=>{body.hidden=true;missing.hidden=false;missing.textContent="Không nạp được bài học. Hãy mở lại từ kho đề.";const a=document.createElement("a");a.href="atlas.html";a.textContent=" Về kho đề";missing.append(a);root.removeAttribute("data-loading");if(loading)loading.hidden=true;window.GMDT_PAGE_READY_STATE="error"};
if(!Object.hasOwn(registry,id)||!ready.includes(id)){body.hidden=true;missing.hidden=false;finish();return}
const file=registry[id];if(!/^lessons-[a-z0-9-]+\.js$/.test(file)){fail();return}
// Classic scripts, ordered and local-file compatible. No fetch, import or external library.
function add(src,callback){const script=document.createElement("script");script.src=src;script.async=false;script.onload=callback;script.onerror=fail;document.head.append(script)}
add(file,()=>{if(!window.GMDT_LESSONS?.[id]){fail();return}body.hidden=false;add("lesson.js",()=>add("p2-motion.js",finish))});
})();
