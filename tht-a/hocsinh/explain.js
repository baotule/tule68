window.explainOutput=function(label,actual,expected,input=''){
 const a=String(actual??''),b=String(expected??'');
 if(!a)return label+': Em chưa in kết quả. Hãy kiểm tra print().';
 const x=a.split('\n'),y=b.split('\n');
 const i=x.findIndex((s,k)=>s!==y[k]);
 const clip=s=>String(s??'(thiếu dòng)').slice(0,70);
 let hint='';
 if(a.replace(/\s/g,'')===b.replace(/\s/g,''))hint='Kiểm tra khoảng trắng và xuống dòng.';
 else if(a.toLowerCase()===b.toLowerCase())hint='Kiểm tra chữ hoa và chữ thường.';
 else if(x.length!==y.length)hint=x.length>y.length?'Em in thừa dòng.':'Em in thiếu dòng.';
 else if([...x].sort().join('\n')===[...y].sort().join('\n'))hint='Kiểm tra thứ tự dòng.';
 else if(a.endsWith(b)&&/[a-z]/i.test(a.slice(0,-b.length)))hint='Chỉ in đáp án, bỏ lời dẫn.';
 else if(/^\d+\s+\d+$/.test(input.trim())&&input.trim().split(/\s+/).join('')===a&&input.trim().split(/\s+/).reduce((n,v)=>n+Number(v),0)===Number(b))hint='Có thể em đang nối chữ số. Kiểm tra int() trước khi cộng.';
 const k=i<0?Math.min(x.length,y.length):i;
 return label+(Math.max(x.length,y.length)>1?', dòng '+(k+1):'')+' ra “'+clip(x[k])+'” nhưng đúng phải là “'+clip(y[k])+'”. '+hint;
};
