/* Màu cú pháp phục vụ đọc; textarea vẫn là nguồn mã duy nhất. */
(function(root){
  'use strict';
  const keyword=new Set('and as assert async await break case class continue def del elif else except False finally for from global if import in is lambda match None nonlocal not or pass raise return True try while with yield'.split(' '));
  const builtin=new Set('abs all any bool chr dict enumerate filter float input int len list map max min ord print range reversed round set sorted str sum tuple zip'.split(' '));
  const pattern=/"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:\\[^\n]|[^"\\\n])*"?|'(?:\\[^\n]|[^'\\\n])*'?|#[^\n]*|\b(?:0[xX][0-9a-fA-F_]+|0[bB][01_]+|0[oO][0-7_]+|\d[\d_]*(?:\.[\d_]*)?(?:[eE][+-]?[\d_]+)?)|[\p{L}_][\p{L}\p{M}\p{N}_]*|[+*/%&|^~<>=!:@.,()[\]{}-]/gu;
  function tokens(source){
    const out=[];let offset=0, afterDef=false;
    for(const m of source.matchAll(pattern)){
      const t=m[0], index=m.index;
      if(index>offset)out.push({kind:'plain',text:source.slice(offset,index)});
      const next=index+t.length;
      let kind='operator';
      if(t[0]==='#')kind='comment';
      else if(t[0]==='"'||t[0]==="'")kind='string';
      else if(/^\d/.test(t))kind='number';
      else if(keyword.has(t))kind='keyword';
      else if(/^[\p{L}_]/u.test(t) && afterDef)kind='function';
      else if(builtin.has(t) && /^[ \t]*\(/.test(source.slice(next,next+80)))kind='builtin';
      else if(/^[\p{L}_]/u.test(t) && /^[ \t]*\(/.test(source.slice(next,next+80)))kind='function';
      else if(/^[\p{L}_]/u.test(t))kind='variable';
      afterDef=t==='def'&&kind==='keyword';out.push({kind,text:t});offset=next;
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
  function hint(error,source){
    const text=String(error||'');
    const sourceLines=String(source).split('\n');
    // Tracebacks also contain Pyodide's wrapper (<exec>). Only report the pupil's source line.
    const line=Array.from(text.matchAll(/File ["']<hocsinh\.py>["'], line (\d+)/g)).at(-1)?.[1];
    const validLine=line&&+line<=sourceLines.length;
    const prefix=validLine?'Dòng '+line+': ':'';
    const code=validLine?sourceLines[+line-1].trim():'';
    if(/expected ':'/.test(text)){
      const word=/^(if|elif|else|for|while|def|with|try|except|finally|class)\b/.exec(code)?.[1];
      return prefix+'thiếu dấu hai chấm ở cuối lệnh'+(word?' '+word:'')+'.';
    }
    if(/(?:IndentationError|TabError)/.test(text))return prefix+'kiểm tra thụt lề, dùng 4 dấu cách cho mỗi cấp.';
    if(/NameError/.test(text))return prefix+'kiểm tra tên biến hoặc hàm đã được khai báo chưa.';
    if(/ZeroDivisionError/.test(text))return prefix+'không thể chia cho 0. Em kiểm tra số chia nhé.';
    if(/(?:TypeError|ValueError)/.test(text))return prefix+'kiểm tra kiểu và giá trị dữ liệu của phép tính.';
    if(/IndexError/.test(text))return prefix+'vị trí này không có trong danh sách hoặc chuỗi.';
    if(/SyntaxError/.test(text))return prefix+'kiểm tra dấu ngoặc, dấu nháy và cách viết câu lệnh.';
    if(/EOFError/.test(text))return prefix+'chương trình đang đọc nhiều dữ liệu hơn ví dụ cung cấp.';
    return prefix+'đọc dòng báo lỗi bên dưới và kiểm tra lại mã của em.';
  }
  const check='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>';
  const api={tokens,paint,hint,check};
  if(typeof module==='object'&&module.exports)module.exports=api;else root.THTPythonInk=api;
})(globalThis);
