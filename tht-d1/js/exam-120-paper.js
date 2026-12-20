(function (global) {
  'use strict';
  const base = '../tht-d1-120/';
  const SCHOOL = 'Trường Tiểu học Huỳnh Ngọc Huệ';
  const COUNTRY = 'CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM';
  const MOTTO = 'Độc lập - Tự do - Hạnh phúc';
  const CONTEST = 'Hội thi Tin học trẻ';
  const TITLE = 'ĐỀ THI TIN HỌC TRẺ BẢNG D1 – KHỐI TIỂU HỌC';
  const mime = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
  const esc = value => String(value ?? '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,'').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
  const pts = n => Number(n).toLocaleString('vi-VN',{minimumFractionDigits:1,maximumFractionDigits:2});
  const names = data => (data || []).map(d => d?.name || d).filter(Boolean).join(', ');
  const clean = input => (Array.isArray(input) ? input : String(input ?? '').split(/\r?\n/)).map(s=>String(s).trim()).filter(Boolean);
  const cap = [
    ['Sơ đồ sân khấu và trạng thái khởi đầu','Trạng thái xử lý luật vận hành và điều kiện giữa bài','Kết quả đo được mong đợi khi hoàn thành'],
    ['Màn hình chào và nút điều hướng','Chức năng chính kèm nút Quay lại màn chào','Kết quả mong đợi và phần mở rộng']
  ];
  function model(ex) {
    if (!ex || typeof ex !== 'object') throw new Error('Chưa chọn đề 120 phút.');
    const source = String(ex.sourceCode || ex.code || '');
    if (!/^D1-120-[EMH]\d{3}$/.test(source)) throw new Error('Mã đề nguồn 120 phút không hợp lệ.');
    const code = String(ex.code || source), year = String(ex.year || '2026-2027'), contest = String(ex.contestName || CONTEST);
    const unit = String(ex.unitName ?? SCHOOL).trim();
    const city = ex.style === 'da_nang', topic = ex.track || ex.topic || '', file = String(ex.submitFile || 'D1.sb3');
    const meta = 'Mã đề: ' + code + (topic ? ' · Chủ đề: ' + topic : '');
    const person = 'Thành viên 1 (Bạn A): …………………………… Lớp: ………  |  Thành viên 2 (Bạn B): …………………………… Lớp: ………';
    const room = 'Tên đội / Phòng thi: …………………………  |  Ngày thi: ……/……/………  ·  Thời gian làm bài: 120 phút';
    const figs = cap[Number(city)].map((s,i)=>({number:i+1, caption:'Hình '+(i+1)+'. '+s, url:base+'assets/minh-hoa/'+source+'-'+(i+1)+'.svg'}));
    const blocks = [];
    const p = (text,style) => { if (String(text ?? '').trim()) blocks.push({type:'p',text:String(text),style}); };
    const h = text => p(text,'heading');
    const sub = text => p(text,'bold');
    const list = (items, numbered=false) => clean(items).forEach((x,i)=>p((numbered ? (i+1)+'. ' : '• ')+x));
    const table = (header, rows, widths) => blocks.push({type:'table',header,rows,widths});
    const figures = (...ids) => blocks.push({type:'figures',entries:ids.map(i=>figs[i-1])});
    const criteria = (ex.rubric || []).map(row=>Array.isArray(row) ? row : [row.criteria,row.maxPoints]);
    const total = criteria.reduce((sum,row)=>sum+Number(row[1] || 0),0);
    table(['TT','Tên sản phẩm','Tệp nộp chung','Dòng nội dung','Thang điểm'],[[1,ex.title,file,topic,pts(total)]],[7,39,18,24,12]);
    h(city ? 'I. MÀN HÌNH CHÀO, BỐI CẢNH VÀ TÀI NGUYÊN' : 'I. BỐI CẢNH VÀ SƠ ĐỒ SÂN KHẤU');
    p(ex.context || ex.story); figures(1);
    sub('1. Danh sách nhân vật, phông nền và dữ liệu dùng chung');
    p('Biến số khởi tạo: '+((ex.variables || []).map(v => v.name+' = '+v.init).join(', ')||'Không dùng')+' · Danh sách: '+(names(ex.lists)||'Không dùng'));
    if (names(ex.broadcasts)) p('Thông điệp: '+names(ex.broadcasts));
    if (ex.diagramNote) p(ex.diagramNote);
    const art = [];
    for (const sp of ex.sprites || []) art.push([art.length+1, sp.name+' (Nhân vật'+(sp.assetKey?' · '+sp.assetKey+'.svg':'')+')',sp.role || 'Nhân vật', 'x = '+(sp.x ?? 0)+', y = '+(sp.y ?? 0)+' · cỡ '+(sp.size ?? 100)+'%']);
    for (const bg of ex.backdrops || []) art.push([art.length+1, bg.name+' (Phông nền'+(bg.assetKey?' · '+bg.assetKey+'.svg':'')+')',bg.role || 'Phông nền sân khấu','Hiển thị theo tiến trình kịch bản']);
    table(['TT','Nhân vật / Phông nền','Vai trò trong kịch bản','Vị trí khởi đầu'],art,[8,27,42,23]);
    const required = ex.rules || ex.required || ex.part1;
    h(city ? 'II. YÊU CẦU BẮT BUỘC (CHỨC NĂNG CHÍNH & ĐƯỜNG QUAY LẠI)' : 'II. LUẬT VẬN HÀNH VÀ SỰ KIỆN THEO THỜI GIAN');
    if (!city) sub('1. Luật vận hành chính');
    list(required,true);
    if (!city && clean(ex.timedEvents).length) {sub('2. Sự kiện theo thời gian / nhịp chuyển trạng thái');list(ex.timedEvents);}
    figures(2,3);
    h(city ? 'III. YÊU CẦU MỞ RỘNG' : 'III. TÌNH HUỐNG NGOẠI LỆ VÀ KẾT QUẢ ĐO ĐƯỢC');
    if (city) {
      list([...clean(ex.timedEvents),...clean(ex.exceptions),...clean(ex.extensions || ex.part2)]);
      p(ex.measurable);
    } else {
      sub('1. Các tình huống ngoại lệ bắt buộc xử lý');
      list([...clean(ex.exceptions),...clean(ex.extensions || ex.part2)]);
      if (ex.measurable) {sub('2. Kết quả đo được trên sân khấu'); p(ex.measurable);}
    }
    h('IV. PHÂN CÔNG VÀ QUY TRÌNH RÁP BÀI');
    const split = ex.teamSplit || {};
    if (split.A) p('• Gợi ý Bạn A (Máy 1): '+split.A);
    if (split.B) p('• Gợi ý Bạn B (Máy 2): '+split.B);
    if (split.merge) p('• Ráp và kiểm thử chung: '+split.merge);
    h('V. BẢNG THANG ĐIỂM CHI TIẾT ('+pts(total)+' ĐIỂM) VÀ LƯU Ý NỘP BÀI');
    table(['TT','Nội dung tiêu chí đánh giá','Điểm'],criteria.map((pair,i)=>[i+1,pair[0],pts(pair[1])]).concat([['','TỔNG CỘNG',pts(total)]]),[8,79,13]);
    p('Tài nguyên cấp kèm trong gói học sinh: tệp khởi đầu '+source+'_KhoiDau.sb3, các nhân vật rời .sprite3 và tệp SVG gốc dùng ngoại tuyến.');
    p('Nộp đúng một tệp '+file+'. Kiểm thử luồng bình thường, các tình huống biên và khởi động lại trước khi kết thúc giờ.');
    p('Lưu bài vào đúng thư mục quy định trên máy thi (D:\\BaiThi_D1\\'+file+'). Học sinh không tự chép bài ra USB, thầy chép giúp.');
    p('----- HẾT -----','end');
    return {unit:unit.toLocaleUpperCase('vi-VN'),contest:contest.toLocaleUpperCase('vi-VN'),year,meta,person,room,figs,blocks,code};
  }
  function htmlBlock(b) {
    if (b.type==='p') {
      if (b.style==='heading') return '<div class="ep-sec-title">'+esc(b.text)+'</div>';
      if (b.style==='end') return '<div class="ep-end">'+esc(b.text)+'</div>';
      return '<p class="ep-p">'+(b.style==='bold'?'<b>'+esc(b.text)+'</b>':esc(b.text))+'</p>';
    }
    if (b.type==='table') return '<table class="ep-table"><thead><tr>'+b.header.map((v,i)=>'<th style="width:'+b.widths[i]+'%">'+esc(v)+'</th>').join('')+'</tr></thead><tbody>'+b.rows.map(r=>'<tr>'+r.map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
    return '<div class="ep-illust-grid" style="display:grid;grid-template-columns:repeat('+b.entries.length+', minmax(0,1fr)); max-width:'+ (b.entries.length===1 ? '75%' : '100%')+';margin-inline:auto">'+b.entries.map(f=>'<figure class="ep-illust-fig"><div class="ep-illust-frame"><img src="'+esc(f.url)+'" alt="'+esc(f.caption)+'" style="display:block;width:100%;height:auto"></div><figcaption>'+esc(f.caption)+'</figcaption></figure>').join('')+'</div>';
  }
  function html(m) {
    return '<div class="ep-long-sheet" lang="vi"><div class="ep-top"><div class="ep-top-left">'+(m.unit ? '<b>'+esc(m.unit)+'</b>' : '')+'<b>'+esc(m.contest)+'</b><b>NĂM HỌC '+esc(m.year)+'</b><div class="ep-top-line"></div></div><div class="ep-top-right"><b>'+esc(COUNTRY)+'</b><b>'+esc(MOTTO)+'</b><div class="ep-top-line"></div></div></div><div class="ep-exam-title">'+esc(TITLE)+'</div><div class="ep-exam-sub">'+esc(m.meta)+'</div><div class="ep-student-box">'+esc(m.person)+'<br>'+esc(m.room)+'</div>'+m.blocks.map(htmlBlock).join('')+'<div class="ep-foot-note"><span>Hội thi Tin học trẻ Bảng D1 · 120 phút</span><span>Mã đề: '+esc(m.code)+'</span></div></div>';
  }
  async function render(exam, container) {
    container.innerHTML=html(model(exam));
    await Promise.all([...container.querySelectorAll('img')].map(async img=>{
      try { if (img.decode) await img.decode(); else await new Promise((res,rej)=>{ if(img.complete) img.naturalWidth?res():rej();else {img.onload=res; img.onerror=rej;} }); }
      catch { throw new Error('Không tải được '+img.alt+'. Chưa thể xuất đề đủ hình.'); }
    }));
  }
  async function exportPdf(exam, container) {
    const el = document.createElement('article');
    el.className = 'paper-sheet d120-export-sheet';
    Object.assign(el.style,{position:'fixed',left:'-10000px',top:'0',width:'794px',minWidth:'794px',maxWidth:'794px',minHeight:'0',padding:'24px',boxSizing:'border-box'});
    document.body.append(el);
    try {
      await render(exam,el);
      return await global.D1Export.renderElementToPdfBlob(el);
    } finally {
      el.remove();
    }
  }
  const para = (s, opts={}) => '<w:p><w:pPr>'+(opts.keep?'<w:keepNext/>':'')+'<w:spacing w:after="'+(opts.tight?50:85)+'" w:line="250" w:lineRule="auto"/>'+(opts.center?'<w:jc w:val="center"/>':'')+'</w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/>'+(opts.bold?'<w:b/>':'')+(opts.italic?'<w:i/>':'')+'<w:sz w:val="'+(opts.size||22)+'"/><w:lang w:val="vi-VN"/></w:rPr><w:t xml:space="preserve">'+esc(s)+'</w:t></w:r></w:p>';
  const fullWidth = 10470;
  function wordTable(header, rows, widths, media=false) {
    const colWidths = widths.map(v=>Math.round(fullWidth*v/100));
    const tblBorders = media ? '' : '<w:tblBorders>'+['top','left','bottom','right','insideH','insideV'].map(b=>'<w:'+b+' w:val="single" w:sz="5" w:color="7B8491"/>').join('')+'</w:tblBorders>';
    const row = (values, head) => '<w:tr><w:trPr><w:cantSplit/>'+(head?'<w:tblHeader/>':'')+'</w:trPr>'+values.map((v,i)=>'<w:tc><w:tcPr><w:tcW w:w="'+colWidths[i]+'" w:type="dxa"/>'+(head?'<w:shd w:val="clear" w:fill="EDF1F7"/>':'')+'</w:tcPr>'+(media?v:para(v,{bold:head,tight:true,size:21}))+'</w:tc>').join('')+'</w:tr>';
    return '<w:tbl><w:tblPr><w:tblW w:w="'+fullWidth+'" w:type="dxa"/>'+tblBorders+'<w:tblLayout w:type="fixed"/><w:tblCellMar><w:top w:w="45" w:type="dxa"/><w:left w:w="90" w:type="dxa"/><w:bottom w:w="30" w:type="dxa"/><w:right w:w="90" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>'+colWidths.map(w=>'<w:gridCol w:w="'+w+'"/>').join('')+'</w:tblGrid>'+(header?row(header,true):'')+rows.map(r=>row(r,false)).join('')+'</w:tbl>';
  }
  function drawing(f, maxW, maxH) {
    const cx=Math.round(Math.min(maxW,maxH*f.ratio)), cy=Math.round(cx/f.ratio), id=f.number;
    return '<w:p><w:pPr><w:keepNext/><w:jc w:val="center"/></w:pPr><w:r><w:drawing><wp:inline distL="0" distT="0" distR="0" distB="0"><wp:extent cx="'+cx+'" cy="'+cy+'"/><wp:docPr id="'+id+'" name="Figure '+id+'" descr="'+esc(f.caption)+'"/><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="'+id+'" name="hinh-'+id+'.png"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="rId'+id+'"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="'+cx+'" cy="'+cy+'"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r></w:p>'+para(f.caption,{center:true,italic:true,size:19,tight:true});
  }
  async function figureBytes(f) {
    try {
      const r=await fetch(f.url);
      if(!r.ok) throw Error(r.status);
      const svg=await r.text();
      const root=new DOMParser().parseFromString(svg,'image/svg+xml').documentElement;
      if(root.localName!=='svg') throw Error('not SVG');
      const box=(root.getAttribute('viewBox')||'').trim().split(/[\s,]+/).map(Number);
      const w=(box.length===4&&box[2]) || parseFloat(root.getAttribute('width')), h=(box.length===4&&box[3]) || parseFloat(root.getAttribute('height'));
      if(!(w>0&&h>0&&Number.isFinite(w/h))) throw Error('invalid size');
      const scale=Math.min(1200/w,900/h);
      const data=await global.D1Illust.svgToPngBytes(svg,Math.round(w*scale),Math.round(h*scale));
      if(!(data instanceof Uint8Array)||data.length<32||data[0]!==137||data[1]!==80) throw Error('not PNG');
      return {...f,ratio:w/h,data};
    } catch { throw new Error('Không tải được '+f.caption+'. Chưa thể xuất Word đủ hình.'); }
  }
  async function exportDocx(exam) {
    const m=model(exam), imgs=await Promise.all(m.figs.map(figureBytes));
    const head=wordTable(null,[[(m.unit ? para(m.unit,{center:true,bold:true,tight:true,size:20}) : '')+para(m.contest,{center:true,bold:true,tight:true,size:20})+para('NĂM HỌC '+m.year,{center:true,bold:true,tight:true,size:20}),para(COUNTRY,{center:true,bold:true,tight:true,size:20})+para(MOTTO,{center:true,bold:true,tight:true,size:20})]],[50,50],true);
    const body=[head,para(TITLE,{center:true,bold:true,keep:true,size:27}),para(m.meta,{center:true,italic:true,keep:true,size:20}),para(m.person,{tight:true,size:21}),para(m.room,{size:21})];
    for(const b of m.blocks){
      if(b.type==='p') body.push(para(b.text,{bold:!!b.style,keep:b.style==='heading'||b.style==='bold',center:b.style==='end',size:b.style==='heading'?24:22}));
      else if(b.type==='table') body.push(wordTable(b.header,b.rows,b.widths));
      else {
        const f=b.entries.map(e=>imgs[e.number-1]);
        body.push(f.length===1?drawing(f[0],4550000,2800000):wordTable(null,[f.map(img=>drawing(img,3090000,1850000))],[50,50],true));
      }
    }
    const pre='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
    const rel='http://schemas.openxmlformats.org/officeDocument/2006/relationships';
    const relns='http://schemas.openxmlformats.org/package/2006/relationships';
    const ns={w:'http://schemas.openxmlformats.org/wordprocessingml/2006/main',r:rel,wp:'http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing',a:'http://schemas.openxmlformats.org/drawingml/2006/main',pic:'http://schemas.openxmlformats.org/drawingml/2006/picture'};
    const sect='<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="675" w:right="718" w:bottom="675" w:left="718" w:header="300" w:footer="300" w:gutter="0"/></w:sectPr>';
    const files=[
      {name:'[Content_Types].xml',data:pre+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'},
      {name:'_rels/.rels',data:pre+'<Relationships xmlns="'+relns+'"><Relationship Id="rId1" Type="'+rel+'/officeDocument" Target="word/document.xml"/></Relationships>'},
      {name:'word/_rels/document.xml.rels',data:pre+'<Relationships xmlns="'+relns+'">'+imgs.map(f=>'<Relationship Id="rId'+f.number+'" Type="'+rel+'/image" Target="media/hinh-'+f.number+'.png"/>').join('')+'</Relationships>'},
      {name:'word/document.xml',data:pre+'<w:document '+Object.entries(ns).map(([p,u])=>'xmlns:'+p+'="'+u+'"').join(' ')+'><w:body>'+body.join('')+sect+'</w:body></w:document>'},
      ...imgs.map(f=>({name:'word/media/hinh-'+f.number+'.png',data:f.data}))
    ];
    return new Blob([global.D1Zip.buildZipBytes(files)],{type:mime});
  }
  global.D1Paper120={render,exportPdf,exportDocx};
})(typeof window!=='undefined'?window:globalThis);
