/* Lightweight Python indentation; shared by the two native textareas. */
(function(root){
'use strict';
const step='    ';
function uncomment(s){
  let q='', escaped=false;
  for(let i=0;i<s.length;i++){
    const c=s[i];
    if(q){if(escaped)escaped=false;else if(c==='\\')escaped=true;else if(c===q)q='';}
    else if(c==='"'||c==="'")q=c;
    else if(c==='#')return s.slice(0,i).trimEnd();
  }
  return q ? '' : s.trimEnd();
}
function change(v,a,b,key){
  const left=(a?v.lastIndexOf('\n',a-1)+1:0), prev=v.slice(left,a), indent=prev.match(/^ */)[0];
  const put=(start,end,text,s=start+text.length,e=s)=>({start,end,text,s,e});
  if(key==='enter'){
    const clean=uncomment(prev);
    const open={'(':')','[':']','{':'}'};
    const paired=a===b&&open[clean.at(-1)]&&v[b]===open[clean.at(-1)]&&prev.at(-1)===clean.at(-1);
    const next='\n'+indent+(/:$/.test(clean)||paired?step:'');
    return put(a,b,next+(paired?'\n'+indent:''),a+next.length);
  }
  if(key==='backspace'){
    if(a!==b||!prev||prev!==indent)return null;
    const n=prev.length%4||4;return put(a-n,a,'');
  }
  if(key==='colon')return put(a,b,':');
  const group=v.slice(a,b).includes('\n');
  if(key==='indent'&&!group)return put(a,b,step);
  if(key==='indent'||key==='outdent'){
    const lim=group&&v[b-1]==='\n'?b-1:b;
    const last=v.indexOf('\n',lim), end=last<0?v.length:last;
    const parts=v.slice(left,end).split('\n');
    const deltas=parts.map(s=>key==='indent'?4:-Math.min(4,s.match(/^ */)[0].length));
    const out=parts.map((s,i)=>key==='indent'?step+s:s.slice(-deltas[i])).join('\n');
    if(!group){const d=deltas[0];if(!d)return null;return put(left,end,out,Math.max(left,a+d),Math.max(left,b+d));}
    const ds=deltas.reduce((x,y)=>x+y,0);
    return put(left,end,out,Math.max(left,a+deltas[0]),Math.max(left,b+ds));
  }
  return null;
}
function bind(ta){
  let escapeTab=false,fromKey=false;
  function act(kind){
    if(ta.disabled||ta.readOnly)return false;
    const p=change(ta.value,ta.selectionStart,ta.selectionEnd,kind);
    if(!p)return false;
    ta.focus();const direction=ta.selectionDirection;
    ta.setSelectionRange(p.start,p.end);
    let native=false;
    if(p.text){try{native=document.execCommand('insertText',false,p.text);}catch(_){}}
    else if(p.end>p.start){try{native=document.execCommand('delete');}catch(_){}}
    if(!native){ta.setRangeText(p.text,p.start,p.end,'end');ta.dispatchEvent(new Event('input',{bubbles:true}));}
    ta.setSelectionRange(p.s,p.e,direction);ta.dispatchEvent(new Event('tht-caret'));
    return true;
  }
  ta.addEventListener('keydown',e=>{
    if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.metaKey||e.altKey)return;
    if(e.key==='Escape'){escapeTab=true;return;}
    if(e.key==='Tab'&&escapeTab){escapeTab=false;return;}
    escapeTab=false;
    if(e.key==='Tab'){e.preventDefault();act(e.shiftKey?'outdent':'indent');}
    if(e.key==='Backspace'&&act('backspace'))e.preventDefault();
    if(e.key==='Enter'){e.preventDefault();fromKey=true;act('enter');queueMicrotask(()=>{fromKey=false;});}
  });
  ta.addEventListener('beforeinput',e=>{
    if(!e.isComposing&&!fromKey&&e.cancelable&&['insertParagraph','insertLineBreak'].includes(e.inputType)){
      e.preventDefault();act('enter');
    }
  });
  return act;
}
const api={change,bind};
if(typeof module==='object'&&module.exports)module.exports=api;else root.THTCodeEdit=api;
})(globalThis);
