(function(){
'use strict';
const select=document.querySelector('#graderProblemSelect');if(!select)return;
const normal=s=>String(s).toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/đ/g,'d');
const el=(tag,cls)=>{const e=document.createElement(tag);if(cls)e.className=cls;return e;};
const host=el('div','bank-combobox'),button=el('button','input bank-combo-button');
button.type='button';button.setAttribute('role','combobox');button.setAttribute('aria-haspopup','listbox');button.setAttribute('aria-label','Chọn bài cần chấm');
const box=el('div','bank-combo-panel'), list=el('div','bank-combo-list'), query=el('input','input'), hint=el('small','bank-combo-hint');
query.type='search';query.autocomplete='off';query.placeholder='Tìm mã hoặc tên bài (ví dụ MP103)';query.setAttribute('aria-label','Tìm mã hoặc tên bài');
query.setAttribute('role','combobox');query.setAttribute('aria-autocomplete','list');query.setAttribute('aria-expanded','true');
list.id='bankChooseOptions';list.setAttribute('role','listbox');list.setAttribute('aria-label','Bài trong ngân hàng');
button.setAttribute('aria-controls',list.id);query.setAttribute('aria-controls',list.id);
box.append(query,list,hint);host.append(button,box);select.after(host);select.hidden=true;
const label=document.querySelector('label[for="graderProblemSelect"]');button.id='bankChooseButton';if(label)label.htmlFor=button.id;
let options=[],index=-1,opened=false,last='';
const update=()=>{
 button.textContent=select.selectedOptions[0]?.textContent||'Chọn bài cần chấm';
 if(opened)render();
};
new MutationObserver(update).observe(select,{childList:true,subtree:true,characterData:true});
select.addEventListener('change',update);
function focus(i,scroll=true){
 if(!options.length)return;
 index=Math.max(0,Math.min(options.length-1,i));
 for(const [j,item] of options.entries())item.node.classList.toggle('active',j===index);
 query.setAttribute('aria-activedescendant',options[index].node.id);
 if(scroll)options[index].node.scrollIntoView({block:'nearest'});
}
function choose(value){select.value=value;select.dispatchEvent(new Event('change',{bubbles:true}));close();button.focus();}
function render(){
 const terms=normal(query.value).trim().split(/\s+/).filter(Boolean), groups=new Map(), seen=new Set();
 const opts=[...select.options];
 for(const o of opts){
  if(seen.has(o.value))continue;
  seen.add(o.value);
  const g=o.dataset.topic||o.parentElement.label||'Ngân hàng';
  const line=normal(o.textContent+' '+o.value+' '+g);
  if(!terms.every(t=>line.includes(t)))continue;
  if(!groups.has(g))groups.set(g,[]);groups.get(g).push(o);
 }
 list.replaceChildren();options=[];query.removeAttribute('aria-activedescendant');
 let total=0;for(const os of groups.values())total+=os.length;
 for(const [g,os] of groups){
  if(options.length>=100)break;
  const group=el('div','bank-combo-group'), name=el('div','bank-combo-label');group.setAttribute('role','group');group.setAttribute('aria-label',g);
  name.textContent=g;name.setAttribute('aria-hidden','true');group.append(name);
  for(const o of os){
   if(options.length>=100)break;
   const node=el('div','bank-combo-option');node.id='bc-'+options.length;node.setAttribute('role','option');
   node.setAttribute('aria-selected',String(o.value===select.value));node.textContent=o.textContent.startsWith('['+o.value+']')?o.textContent:'['+o.value+'] '+o.textContent;
   node.addEventListener('pointerdown',ev=>{if(ev.pointerType==='mouse')ev.preventDefault();});
   node.onclick=()=>choose(o.value);
   options.push({value:o.value,node});group.append(node);
  }
  list.append(group);
 }
 hint.textContent=!total?'Không tìm thấy bài.':total>100?'Hiện 100/'+total+' bài. Gõ thêm mã, tên hoặc chủ đề để lọc.':total+' bài';
 focus(Math.max(0,options.findIndex(o=>o.value===select.value)),false);
}
function open(){
 if(opened)return;
 opened=true;box.hidden=false;button.setAttribute('aria-expanded','true');
 query.value=last;render();query.focus();query.select();
}
function close(){
 if(opened)last=query.value;
 opened=false;box.hidden=true;button.setAttribute('aria-expanded','false');query.removeAttribute('aria-activedescendant');
}
button.onclick=()=>opened?close():open();
button.addEventListener('keydown',e=>{if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();open();}else if(e.key.length===1&&e.key!==' '&&!e.ctrlKey&&!e.metaKey){e.preventDefault();last=e.key;open();query.setSelectionRange(1,1);}});
query.addEventListener('input',render);
query.addEventListener('keydown',e=>{
 if(e.key==='Escape'){e.preventDefault();close();button.focus();}
 if(e.key==='Tab'){close();}
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();focus(index+(e.key==='ArrowDown'?1:-1));}
 if(e.key==='Enter'&&options[index]){e.preventDefault();choose(options[index].value);}
});
document.addEventListener('pointerdown',e=>{if(opened&&!host.contains(e.target))close();});
close();update();
})();
