/* Hiển thị đề ngoài và trình sửa, không đổi bộ dựng đề sinh tự động. */
(function (root) {
  'use strict';
  const X=root.THTExternal,U=root.THTUtils;
  const {t,paint}=root.THTI18n;
  const $=id=>document.getElementById(id);
  const e=U.esc, desc=U.description;
  const para=(label,text,prose=false)=>text?'<p class="a-original-line">'+(label?'<strong>'+e(label)+'</strong> ':'')+(prose?desc(text):e(text))+'</p>':'';
  const cell=(tag,text)=>'<'+tag+'>'+e(text)+'</'+tag+'>';
  const table=(columns,rows,cls='')=>'<div class="ep-table-wrap a-print-table"><table class="ep-table '+cls+'"><thead><tr>'+
    columns.map(x=>cell('th',x)).join('')+'</tr></thead><tbody>'+rows.join('')+'</tbody></table></div>';
  function paper(exam){
    const headings='<div class="ep-header"><div class="ep-left a-original-head">'+e(exam.headerLeft.join('\n'))+'</div><div class="ep-right a-original-head">'+e(exam.headerRight.join('\n'))+'</div></div>';
    const overview=table(exam.overviewColumns,exam.overview.map(r=>'<tr>'+
      [r.no,r.title,r.resultFile,X.formatPoints(r.points)].map(text=>cell('td',text)).join('')+'</tr>'),'a-external-overview');
    const general=exam.generalRequirements.length?'<p><strong>'+e(exam.generalRequirementsTitle)+'</strong></p><ul>'+exam.generalRequirements.map(x=>'<li class="a-original-line">'+e(x)+'</li>').join('')+'</ul>':'';
    const problems=exam.items.map((item,i)=>{
      const p=item.problem;
      const examples=p.examples.length?'<p><strong>Ví dụ minh họa:</strong></p>'+table(['DỮ LIỆU VÀO','KẾT QUẢ','GIẢI THÍCH'],p.examples.map(x=>'<tr><td><pre>'+e(x.input)+'</pre></td><td><pre>'+e(x.output)+'</pre></td><td class="a-original-line">'+desc(x.explanation)+'</td></tr>')):'';
      return '<section class="ep-prob"><h3 class="ep-prob-h">'+e(X.heading(item,i))+'</h3>'+
        para('',p.story,true)+para('Yêu cầu:',p.requirement,true)+para('Dữ liệu vào:',p.inputDesc)+para('Kết quả:',p.outputDesc)+
        (exam.source==='sample'||X.omitConstraints(p)?'':para('Ràng buộc:',p.constraints,true))+
        p.subtests.map((sub,j)=>para('Subtest '+(j+1)+':',sub)).join('')+examples+'</section>';
    }).join('');
    return '<div class="exam-paper" data-no-i18n>'+headings+'<h3 class="a-original-head">'+e(exam.overviewTitle)+'</h3>'+overview+
      '<p class="a-original-head"><strong>Thang điểm: '+e(exam.scaleDesc)+'</strong></p>'+general+problems+'<div class="a-external-end">'+e(exam.endLine)+'</div></div>';
  }
  function answers(exam){
    return '<div class="prob-list a-external-answer" data-no-i18n>'+exam.items.map((item,i)=>{
      const p=item.problem;
      return '<article class="card"><h3 class="card-title">'+e(p.title)+' · '+e(X.formatPoints(item.points))+' điểm</h3>'+
        (p.solution?'<div class="code-box"><div class="code-box-head">Lời giải Python mẫu</div><pre class="code-pre"><code>'+U.highlightPython(p.solution)+'</code></pre></div>':
          '<p class="sub-note">'+e(t('Chưa có lời giải mẫu.'))+'</p>')+
        (p.tests.length?table(['Test','Dữ liệu vào','Kết quả'],p.tests.map((x,j)=>'<tr><td>'+String(j+1)+'</td><td><pre>'+e(x.input)+'</pre></td><td><pre>'+e(x.output)+'</pre></td></tr>')):
          '<p class="sub-note">'+e(t('Chưa có bộ test.'))+'</p>')+'</article>';
    }).join('')+'</div>';
  }
  function node(tag,txt,attrs={}){
    const elem=document.createElement(tag);
    if(txt!==null)elem.textContent=txt;
    for(const [key,value] of Object.entries(attrs))elem.setAttribute(key,value);
    return elem;
  }
  function field(parent,label,value,{multiline=false,type='text',required=false,...attrs}={}){
    const wrapper=node('label',label);
    const input=node(multiline?'textarea':'input',null,{class:'input',...(multiline?{}:{type}),...attrs});
    input.value=value??''; input.required=required;
    wrapper.append(input);parent.append(wrapper);return input;
  }
  function editor(draft,{existing=null,onSave,initialError}){
    const dialog=$('externalEditor'),fields=$('externalEditorFields'),form=$('externalForm'),error=$('externalEditorError');
    if(dialog.open)dialog.close();
    fields.replaceChildren();
    $('externalEditorTitle').textContent=existing?'Sửa đề nhập':'Lưu đề nhập';
    const title=field(fields,'Tên đề',draft.title,{required:true,maxlength:240});
    const grid=node('div',null,{class:'a-editor-grid'});fields.append(grid);
    const year=field(grid,'Năm học',draft.year,{required:true,maxlength:20});
    const code=field(grid,'Mã đề',draft.code,{required:true,maxlength:24});
    const duration=field(grid,'Thời gian làm bài (phút)',draft.duration,{type:'number',required:true,min:1,max:999,step:1});
    const itemFields=draft.items.map((item,i)=>{
      const p=item.problem,b=node('details',null);
      b.append(node('summary',t('Bài {0}: {1}',i+1,p.title)));fields.append(b);
      const text={};
      for(const [key,label,required] of [['title','Tên bài',true],['story','Nội dung bài',true],['requirement','Yêu cầu:',false],
        ['inputDesc','Dữ liệu vào:',false],['outputDesc','Kết quả:',false],['constraints','Ràng buộc:',false]]){
        text[key]=field(b,label,p[key],{multiline:key!=='title',required});
      }
      const points=field(b,'Điểm',item.points,{type:'number',required:true,min:0,step:'any'});
      const examples=node('div',null);b.append(examples);
      function addExample(x={}){
        const frame=node('fieldset',null);frame.append(node('legend','Ví dụ'));
        const input=field(frame,'Dữ liệu vào:',x.input,{multiline:true});
        const output=field(frame,'Kết quả:',x.output,{multiline:true});
        const explanation=field(frame,'Giải thích',x.explanation,{multiline:true});
        frame.readExample=()=>({input:input.value,output:output.value,explanation:explanation.value});
        const remove=node('button','Xóa ví dụ',{type:'button',class:'btn btn-sm'});
        remove.onclick=()=>frame.remove();frame.append(remove);examples.append(frame);paint(frame);
      }
      p.examples.forEach(addExample);
      const add=node('button','Thêm ví dụ',{type:'button',class:'btn btn-sm'});
      add.onclick=()=>addExample();b.append(add);
      return {text,points,examples};
    });
    const showError=(message,...args)=>{error.hidden=!message;error.textContent=message?t(message,...args):''};
    showError(initialError);
    $('externalCancel').onclick=()=>dialog.close();
    // Dùng một handler cho mỗi lần mở, không tích lũy listeners.
    form.oninvalid=event=>{const block=event.target.closest('details');if(block)block.open=true};
    form.noValidate=true;
    form.onsubmit=async ev=>{
      ev.preventDefault(); const button=$('externalSave');
      if(button.disabled)return;
      button.disabled=true;
      try{
        for(const control of form.elements){
          if(control.willValidate&&!control.validity.valid){
            const block=control.closest('details');if(block)block.open=true;
            control.reportValidity();return;
          }
        }
        const raw=X.copy(draft);
        const newTitle=title.value.trim(),newYear=year.value.trim(),newDuration=Number(duration.value);
        // Cập nhật chính các biến đã đổi, giữ nguyên hàng và dấu câu còn lại.
        const years=[draft.year,draft.year.replace(/\s*-\s*/g,' - ')];
        raw.headerRight=raw.headerRight.map(line=>{
          if(newTitle!==draft.title&&line===draft.title)line=newTitle;
          if(newYear!==draft.year&&/NĂM HỌC/i.test(line))for(const old of years){
            if(line.includes(old)){line=line.replace(old,()=>newYear);break}
          }
          if(newDuration!==draft.duration&&/thời gian làm bài/i.test(line))line=line.replace(/\b\d+\s+phút/i,()=>newDuration+' phút');
          return line;
        });
        raw.title=newTitle;raw.year=newYear;raw.code=code.value.trim();raw.duration=newDuration;
        let scoreChanged=false;
        raw.items.forEach((item,i)=>{
          const fields=itemFields[i],prev=item.problem.title,pointsBefore=item.points;
          item.points=Number(fields.points.value);
          for(const [k,input] of Object.entries(fields.text))item.problem[k]=input.value;
          item.problem.examples=Array.from(fields.examples.children,x=>x.readExample());
          if(prev!==item.problem.title||pointsBefore!==item.points)item.problem.originalHeading='';
          if(pointsBefore!==item.points)scoreChanged=true;
        });
        if(scoreChanged)delete raw.scaleDesc;
        const updated=X.normalize({format:X.FORMAT,version:X.VERSION,exam:raw});
        await onSave(updated,existing);
        dialog.close();
      }catch(err){showError(err.message,...(err.args||[]))}
      finally{button.disabled=false}
    };
    paint(dialog);
    dialog.showModal();
    if(initialError)code.focus();
  }
  root.THTExternalUI={paper,answers,editor};
})(globalThis);
