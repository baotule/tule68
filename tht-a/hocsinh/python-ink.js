/* Màu cú pháp phục vụ đọc; textarea vẫn là nguồn mã duy nhất. */
(function(root){
  'use strict';
  const keyword=new Set('and as assert async await break case class continue def del elif else except False finally for from global if import in is lambda match None nonlocal not or pass raise return True try while with yield'.split(' '));
  const builtin=new Set('abs all any bool chr dict enumerate filter float input int len list map max min ord print range reversed round set sorted str sum tuple zip'.split(' '));
  const pattern=/"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:\\[^\n]|[^"\\\n])*"?|'(?:\\[^\n]|[^'\\\n])*'?|#[^\n]*|\b(?:0[xX][0-9a-fA-F_]+|0[bB][01_]+|0[oO][0-7_]+|\d[\d_]*(?:\.[\d_]*)?(?:[eE][+-]?[\d_]+)?)|[\p{L}_][\p{L}\p{M}\p{N}_]*|[+*/%&|^~<>=!:@.,()[\]{}-]/gu;
  function tokens(source){
    const out=[];let offset=0;
    for(const m of source.matchAll(pattern)){
      const t=m[0], index=m.index;
      if(index>offset)out.push({kind:'plain',text:source.slice(offset,index)});
      const next=index+t.length;
      let kind='operator';
      if(t[0]==='#')kind='comment';
      else if(t[0]==='"'||t[0]==="'")kind='string';
      else if(/^\d/.test(t))kind='number';
      else if(keyword.has(t))kind='keyword';
      else if(builtin.has(t)||/^[\p{L}_]/u.test(t)&&/^[ \t]*\(/.test(source.slice(next,next+80)))kind='function';
      else if(/^[\p{L}_]/u.test(t))kind='variable';
      out.push({kind,text:t});offset=next;
    }
    if(offset<source.length)out.push({kind:'plain',text:source.slice(offset)});
    return out;
  }
  function paint(target,source,tail=''){
    const doc=target.ownerDocument, fragment=doc.createDocumentFragment();
    for(const {kind,text} of tokens(source)){
      if(kind==='plain'){fragment.append(doc.createTextNode(text));continue;}
      const span=doc.createElement('span');span.className='py-'+kind;span.textContent=text;fragment.append(span);
    }
    if(tail)fragment.append(doc.createTextNode(tail));
    target.replaceChildren(fragment);
  }
  const api={tokens,paint};
  if(typeof module==='object'&&module.exports)module.exports=api;else root.THTPythonInk=api;
})(globalThis);
