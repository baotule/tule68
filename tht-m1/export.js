'use strict';
function download(blob,name){
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
}
const pad=n=>String(n).padStart(2,'0');
const school=['TRƯỜNG TH HUỲNH NGỌC HUỆ','HỘI THI TIN HỌC TRẺ'];
// No unitName on an archived exam means use its original heading; empty means hidden.
const paperHeading=e=>{
 const unit=typeof e.unitName==='string'?cleanM1Unit(e.unitName).toLocaleUpperCase('vi'):school[0];
 return [unit,school[1]].filter(Boolean).join('\n');
};
const heading='ĐỀ THI BẢNG M1 - KHỐI TIỂU HỌC',mark='HƯỚNG DẪN CHẤM';
const nameLine='Họ và tên thí sinh: ...........................................................................   Số báo danh: ........................';
const timeText=e=>'Thời gian làm bài: '+e.time+' phút (không kể thời gian giao đề)';
const foot=e=>'Mã đề '+e.code+' - Đề Tin học trẻ Bảng M1';
const section=(p,n)=>p?'PHẦN II. Câu trắc nghiệm trả lời ngắn (Học sinh viết kết quả vào chỗ chấm).':'PHẦN I. Học sinh trả lời từ câu 1 đến câu '+n+'. Mỗi câu hỏi, học sinh chỉ chọn một phương án.';
function blocks(e,grading){
 const out=[];
 if(grading){
  for(const [p,qs] of e.parts.entries()){
   for(let i=0;i<qs.length;i+=6){
    const slice=qs.slice(i,i+6);
    out.push({title:i?'':'ĐÁP ÁN NHANH · PHẦN '+(p?'II':'I'),rows:[slice.map((_,j)=>'Câu '+(j+i+1)),slice.map(q=>q.dapAn)]});
   }
  }
 }
 for(const [p,qs] of e.parts.entries())qs.forEach((q,i)=>{
  const title=i?'':grading?'LỜI GIẢI · PHẦN '+(p?'II':'I'):section(p,qs.length);
  out.push({title,label:'Câu '+(i+1)+'. ',text:grading?q.dapAn+'. '+(q.loiGiai||'Chưa có lời giải đã kiểm chứng.'):q.deBai,explanation:grading,q:grading?null:q});
 });
 return out;
}
const largeFigure=q=>['M1-5','M2-9','M5-18','M2-15','M5-20'].includes(q.id);
function blockHtml(b){
 const start=b.title?'<b>'+esc(b.title)+'</b><br>':'';
 if(b.rows)return start+'<table>'+b.rows.map((r,i)=>'<tr>'+r.map(s=>i?'<td>'+esc(s)+'</td>':'<th>'+esc(s)+'</th>').join('')+'</tr>').join('')+'</table>';
 const q=b.q;
 return start+'<b>'+b.label+'</b>'+(b.explanation?'<span class="paper-solution">'+esc(b.text)+'</span>':esc(b.text))+(q?
 (q.hinh?'<img class="art" src="'+src(q.hinh)+'" alt="Hình câu '+b.label+'">':'')+
 (q.phan==='I'?options(q):'<br>Đáp số: ..................................................................................'):'');
}
let pages=[],revision=0;
function fit(){
 if(!pages.length||$('preview').hidden)return;
 const ratio=$('viewer').clientWidth/$('pages').offsetWidth;
 $('zoom').hidden=ratio>=1;
 const zoomed=ratio<1&&$('zoom').getAttribute('aria-pressed')==='true';
 $('viewer').classList.toggle('zoomed',zoomed);
 const s=zoomed?1:Math.min(1,ratio);
 $('pages').style.transform='scale('+s+')';$('viewer').style.height=Math.ceil($('pages').offsetHeight*s)+'px';
}
$('zoom').onclick=()=>{
 const zoomed=$('zoom').getAttribute('aria-pressed')!=='true';
 $('zoom').setAttribute('aria-pressed',zoomed);
 $('zoom').textContent=zoomed?t('Thu nhỏ'):t('Phóng to');
 $('viewer').scrollLeft=0;
 fit();
};
window.addEventListener('resize',fit);
async function renderPages(e,grading){
 const id=++revision,root=$('pages');
 function message(key){
  root.dataset.message=key;
  root.textContent=t(key);
 }
 $('tools').hidden=true;message('Đang dàn trang…');
 const nodes=blocks(e,grading).map(b=>{
  const div=document.createElement('div');div.className='block';div.innerHTML=blockHtml(b);div.detail=b;return div;
 });
 try{
  await Promise.all(nodes.flatMap(d=>Array.from(d.querySelectorAll('img'),im=>im.decode())));
  await document.fonts.ready;
 }catch{if(id===revision)message('Không đọc được hình. Hãy kiểm tra ảnh trong kho.');return}
 if(id!==revision)return;
 delete root.dataset.message;root.innerHTML='';pages=[];
 function next(){
  const node=document.createElement('div');node.className='page';root.append(node);
  const page={node,items:[]};pages.push(page);return page;
 }
 let page=next();
 page.node.innerHTML='<div class="head"><b>'+esc(paperHeading(e)).replace(/\n/g,'<br>')+'<br><u>NĂM HỌC '+esc(e.year)+'</u></b><div><b>'+(grading?mark:heading)+'</b><br><i>'+timeText(e)+'</i><br>('+(grading?'Hướng dẫn chấm':'Đề thi')+' gồm có <span id="totalPages">00</span> trang)<br><b>Mã đề: '+esc(e.code)+'</b></div></div>'+(grading?'':'<div style="margin-bottom:12px">'+nameLine+'</div>');
 for(const div of nodes){
  page.node.append(div);
  const art=div.querySelector('.art');
  if(art){
   const size=largeFigure(div.detail.q)?360:218;
   art.style.maxHeight=size+'px';
   art.style.width=Math.min(640,size*art.naturalWidth/art.naturalHeight,Math.max(160,art.naturalWidth*.56))+'px';
  }
  const over=()=>div.offsetTop+div.offsetHeight>page.node.clientHeight-100;
  if(over()){page=next();page.node.append(div)}
  if(over()){message('Câu quá dài cho một trang A4. Vui lòng rút gọn nội dung.');return}
  page.items.push(div.detail);
 }
 $('totalPages').textContent=pad(pages.length);
 pages.forEach(({node},i)=>node.insertAdjacentHTML('beforeend','<footer><span>'+esc(foot(e))+'</span><span>Trang '+(i+1)+'/'+pages.length+'</span></footer>'));
 page.node.insertAdjacentHTML('beforeend','<img class="qr" alt="" src="'+src('img/qr.png')+'">');
 fit();$('tools').hidden=false;
}
$('print').onclick=()=>window.print();
function filename(ext){
 const safe=s=>String(s).replace(/[^\p{L}\p{N}._-]/gu,'_');
 return (screen===2?'Huong-dan-cham':'De-thi')+'-M1-'+safe(exam.year)+'-'+safe(exam.code)+'-'+examStamp(exam.createdAt)+'.'+ext;
}
let pdfJob=0,pdfFile=null,pdfUrl=null,pdfMessage=[],pdfBusy=false;
function localizePdf(){
 $('pdfStatus').textContent=pdfMessage.length?t(...pdfMessage):'';
 if(!pdfBusy)$('pdf').textContent=t('Tải PDF');
}
function pdfStatus(...message){
 pdfMessage=message;localizePdf();$('pdfResult').hidden=false;
}
function resetPdf(){
 pdfJob++;pdfBusy=false;pdfFile=null;
 if(pdfUrl)URL.revokeObjectURL(pdfUrl);
 pdfUrl=null;pdfMessage=[];
 $('pdfResult').hidden=$('savePdf').hidden=$('sharePdf').hidden=true;
 $('savePdf').removeAttribute('href');
 $('pdf').disabled=false;localizePdf();
}
$('pdf').onclick=async()=>{
 resetPdf();
 const job=pdfJob,selectedPages=pages.slice(),name=filename('pdf'),btn=$('pdf');
 pdfBusy=true;btn.disabled=true;
 pdfStatus('Đang tạo PDF…');
 try{
  const output=[];
  for(const [i,page] of selectedPages.entries()){
   pdfStatus('Đang tạo PDF · Trang {0}/{1}',i+1,selectedPages.length);
   const canvas=await html2canvas(page.node,{scale:2.5,backgroundColor:'#fff',logging:false,windowWidth:1150,
    onclone:d=>{d.getElementById('pages').style.transform='none';d.getElementById('viewer').style.overflow='visible'}});
   if(job!==pdfJob){canvas.width=canvas.height=0;return}
   output.push({hFrac:1,img:{w:canvas.width,h:canvas.height,bytes:dataUrlBytes(canvas.toDataURL('image/jpeg',.96))}});
   canvas.width=canvas.height=0;
  }
  pdfFile=new File([buildPdf(output)],name,{type:'application/pdf'});
  pdfUrl=URL.createObjectURL(pdfFile);
  $('savePdf').href=pdfUrl;$('savePdf').download=name;$('savePdf').hidden=false;
  $('sharePdf').hidden=!(navigator.share&&navigator.canShare?.({files:[pdfFile]}));
  pdfStatus('PDF đã sẵn sàng: {0}. Nếu iPhone mở bản xem trước, chọn Chia sẻ → Lưu vào Tệp.',name);
 }catch{if(job===pdfJob)pdfStatus('Không tạo được PDF. Có thể dùng In và chọn lưu PDF.')}
 finally{if(job===pdfJob){pdfBusy=false;btn.disabled=false;localizePdf()}}
};
$('sharePdf').onclick=async()=>{
 if(!pdfFile)return;
 try{await navigator.share({files:[pdfFile]})}
 catch(e){if(e.name!=='AbortError'&&pdfFile)pdfStatus('Không chia sẻ được. Hãy thử Lưu tệp PDF.')}
};
// Gói ZIP lưu trực tiếp các phần XML và hình của tài liệu Word.
function zip(files){
 const local=[],central=[],enc=new TextEncoder();let size=0,dir=0;
 const num=(n,len=4)=>Array.from({length:len},(_,j)=>(n>>>(8*j))&255);
 const u=n=>num(n,2);
 const crcTable=Array.from({length:256},(_,n)=>{for(let i=0;i<8;i++)n=n&1?(n>>>1)^0xedb88320:n>>>1;return n});
 for(const [path,v] of Object.entries(files)){
  const name=enc.encode(path),data=typeof v==='string'?enc.encode(v):v;
  let crc=-1;for(const b of data)crc=crcTable[(crc^b)&255]^(crc>>>8);
  const fields=[...u(20),...u(0),...u(0),...u(0),...u(33),...num(~crc),...num(data.length),...num(data.length),...u(name.length),...u(0)];
  const head=new Uint8Array([...num(0x04034b50),...fields,...name]);
  const entry=new Uint8Array([...num(0x02014b50),...u(20),...fields,...num(0),...u(0),...num(0),...num(size),...name]);
  local.push(head,data);central.push(entry);size+=head.length+data.length;dir+=entry.length;
 }
 return new Blob([...local,...central,new Uint8Array([...num(0x06054b50),...num(0),...u(central.length),...u(central.length),...num(dir),...num(size),...u(0)])],{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'});
}
function wordFile(e,grading){
 const files={},ns='http://schemas.openxmlformats.org/',w=ns+'wordprocessingml/2006/main',r=ns+'officeDocument/2006/relationships';
 const rel=(id,type,path)=>'<Relationship Id="'+id+'" Type="'+r+'/'+type+'" Target="'+path+'"/>';
 const rels=s=>'<Relationships xmlns="'+ns+'package/2006/relationships">'+s+'</Relationships>';
 files['_rels/.rels']=rels(rel('doc','officeDocument','word/document.xml'));
 let links=rel('footer','footer','footer1.xml'),count=0;
 const run=(s,b=false,size=24,u=false)=>'<w:r><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman"/>'+(b?'<w:b/>':'')+'<w:sz w:val="'+size+'"/>'+(u?'<w:u w:val="single"/>':'')+'</w:rPr><w:t xml:space="preserve">'+esc(s).replace(/\n/g,'</w:t><w:br/><w:t xml:space="preserve">')+'</w:t></w:r>';
 const para=(s,center=false,keep=false,extra='')=>'<w:p><w:pPr>'+(keep?'<w:keepNext/>':'')+'<w:keepLines/>'+extra+'<w:spacing w:after="65" w:line="245" w:lineRule="auto"/>'+(center?'<w:jc w:val="center"/>':'')+'</w:pPr>'+s+'</w:p>';
 const br='<w:r><w:br/></w:r>';
 function img(url,maxW=460,maxH=144,qr=false){
  const el=Array.from($('pages').querySelectorAll('img')).find(x=>x.src===url);
  const ratio=el.naturalWidth/el.naturalHeight;
  const width=Math.round(Math.min(maxW,maxH*ratio,Math.max(115,el.naturalWidth*.42))*12700),height=Math.round(width/ratio);
  const id='im'+(++count),path='media/'+id+'.'+(url.startsWith('data:image/jpeg')?'jpeg':'png');
  files['word/'+path]=dataUrlBytes(url);links+=rel(id,'image',path);
  const dim=' cx="'+width+'" cy="'+height+'"';
  const start=qr?'<wp:anchor distT="0" distB="0" distL="0" distR="0" simplePos="0" relativeHeight="1" behindDoc="0" locked="0" layoutInCell="1" allowOverlap="1"><wp:simplePos x="0" y="0"/><wp:positionH relativeFrom="page"><wp:posOffset>6420000</wp:posOffset></wp:positionH><wp:positionV relativeFrom="page"><wp:posOffset>9700000</wp:posOffset></wp:positionV>':'<wp:inline>';
  return '<w:r><w:drawing>'+start+'<wp:extent'+dim+'/>'+(qr?'<wp:wrapNone/>':'')+'<wp:docPr id="'+count+'" name="'+id+'"/><a:graphic><a:graphicData uri="'+ns+'drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="'+count+'" name="'+id+'"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="'+id+'"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext'+dim+'/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic>'+(qr?'</wp:anchor>':'</wp:inline>')+'</w:drawing></w:r>';
 }
 function table(rows,widths,border=false){
  return '<w:tbl><w:tblPr><w:tblW w:w="10180" w:type="dxa"/>'+(border?'<w:tblBorders>'+['top','left','bottom','right','insideH','insideV'].map(k=>'<w:'+k+' w:val="single" w:sz="5"/>').join('')+'</w:tblBorders>':'')+'<w:tblLayout w:type="fixed"/></w:tblPr><w:tblGrid>'+widths.map(x=>'<w:gridCol w:w="'+x+'"/>').join('')+'</w:tblGrid>'+rows.map(row=>'<w:tr><w:trPr><w:cantSplit/></w:trPr>'+row.map((s,i)=>'<w:tc><w:tcPr><w:tcW w:w="'+widths[i]+'" w:type="dxa"/></w:tcPr>'+para(s,true)+'</w:tc>').join('')+'</w:tr>').join('')+'</w:tbl>';
 }
 const field=k=>'<w:fldSimple w:instr="'+k+'"><w:r><w:t>1</w:t></w:r></w:fldSimple>';
 files['word/footer1.xml']='<w:ftr xmlns:w="'+w+'">'+para(run(foot(e)+'                Trang ',false,20)+field('PAGE')+run('/')+field('NUMPAGES'))+'</w:ftr>';
 let body=table([[run(paperHeading(e),true,21)+br+run('NĂM HỌC '+e.year,true,21,true),run(grading?mark:heading,true,21)+br+run(timeText(e),false,19)+br+run('('+(grading?'Hướng dẫn chấm':'Đề thi')+' gồm có '+pad(pages.length)+' trang)',false,21)+br+run('Mã đề: '+e.code,true,22)]],[4270,5910]);
 if(!grading)body+=para(run(nameLine,true,22));
 pages.forEach(({items},i)=>{
  if(i)body+=para('<w:r><w:br w:type="page"/></w:r>');
  for(const b of items){
   if(b.title)body+=para(run(b.title,true),false,true);
   if(b.rows){body+=table(b.rows.map((row,j)=>row.map(t=>run(t,!j,21))),b.rows[0].map(()=>Math.floor(10180/b.rows[0].length)),true);continue}
   const q=b.q;
   body+=para(run(b.label,true)+run(b.text),false,!!q);
   if(!q)continue;
   if(q.hinh)body+=para(img(src(q.hinh),460,largeFigure(q)?250:144),true,true);
   if(q.phan==='I'){
    const opts=letters.map(k=>run(k+'. ',true,22)+(src(q.phuongAn[k])?img(src(q.phuongAn[k]),88,78):run(q.phuongAn[k],false,22)));
    body+=table(Object.values(q.phuongAn).some(v=>!src(v)&&v.length>14)?[opts.slice(0,2),opts.slice(2)]:[opts],Object.values(q.phuongAn).some(v=>!src(v)&&v.length>14)?[5090,5090]:[2545,2545,2545,2545]);
   }else body+=para(run('Đáp số: ..................................................................................',false,22));
  }
 });
 body+=para(img(src('img/qr.png'),55,55,true));
 files['word/document.xml']='<w:document xmlns:w="'+w+'" xmlns:r="'+r+'" xmlns:wp="'+ns+'drawingml/2006/wordprocessingDrawing" xmlns:a="'+ns+'drawingml/2006/main" xmlns:pic="'+ns+'drawingml/2006/picture"><w:body>'+body+'<w:sectPr><w:footerReference w:type="default" r:id="footer"/><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="730" w:right="850" w:bottom="1360" w:left="850" w:header="400" w:footer="550" w:gutter="0"/></w:sectPr></w:body></w:document>';
 files['word/_rels/document.xml.rels']=rels(links);
 files['[Content_Types].xml']='<Types xmlns="'+ns+'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Default Extension="jpeg" ContentType="image/jpeg"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/footer1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/></Types>';
 return zip(files);
}
$('word').onclick=()=>download(wordFile(exam,screen===2),filename('docx'));
