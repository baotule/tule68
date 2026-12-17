/* ===== Tiện ích dùng chung: ZIP/CRC32, Xuất Word (.docx thật), Tô màu Python ===== */
(function (global) {
  'use strict';

  const THTUtils = {};

  THTUtils.esc = function (s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  };
  THTUtils.description = function (text) {
    return THTUtils.esc(text).replace(/\b([A-Za-z])_(?:\{([A-Za-z0-9+−-]+)\}|([A-Za-z0-9]+))(?![\w{])/g,
      (_, symbol, expr, simple) => '<i>' + symbol + '</i><sub>' + (expr || simple) + '</sub>');
  };


  THTUtils.xmlEsc = function (s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  };

  THTUtils.formatPoints = function (n) {
    const rounded = Math.round(n * 100) / 100;
    return String(rounded).replace('.', ',');
  };

  THTUtils.formatOrgLines = function (orgName) {
    const s = String(orgName || 'TRƯỜNG TIỂU HỌC HUỲNH NGỌC HUỆ').trim();
    const m = s.match(/^(TRƯỜNG TIỂU HỌC)\s+(.+)$/i);
    if (m) return [m[1].toUpperCase(), m[2].toUpperCase()];
    return [s];
  };

  THTUtils.formatOrgHtml = function (orgName) {
    const lines = THTUtils.formatOrgLines(orgName);
    if (lines.length === 2) {
      return '<span class="ep-school-top">' + THTUtils.esc(lines[0]) + '</span><span class="ep-school-name">' + THTUtils.esc(lines[1]) + '</span>';
    }
    return '<span class="ep-school-name">' + THTUtils.esc(lines[0]) + '</span>';
  };

  THTUtils.cleanSubtest = function (s) {
    return String(s || '').replace(/^subtest\s*\d+\s*(\([^)]*\))?\s*:\s*/i, '').trim();
  };

  THTUtils.slugAscii = function (s) {
    return String(s || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[đĐ]/g, 'D')
      .replace(/[^a-zA-Z0-9]+/g, '')
      .toUpperCase();
  };

  /* ===== PYTHON SYNTAX HIGHLIGHTER ===== */
  const PY_KW = new Set([
    'and', 'as', 'assert', 'break', 'class', 'continue', 'def', 'del', 'elif', 'else',
    'except', 'False', 'finally', 'for', 'from', 'global', 'if', 'import', 'in', 'is',
    'lambda', 'None', 'nonlocal', 'not', 'or', 'pass', 'raise', 'return', 'True',
    'try', 'while', 'with', 'yield'
  ]);
  const PY_BI = new Set([
    'input', 'int', 'str', 'print', 'range', 'len', 'min', 'max', 'sum', 'abs',
    'list', 'ord', 'chr', 'sorted', 'reversed', 'enumerate', 'round', 'float', 'bool', 'pow'
  ]);

  THTUtils.highlightPython = function (code) {
    const src = String(code || '');
    const lines = src.split('\n');
    return lines.map(function (line) {
      let out = '';
      let i = 0;
      const n = line.length;
      while (i < n) {
        const ch = line[i];
        if (ch === '#') {
          out += '<span class="syn-cmt">' + THTUtils.esc(line.slice(i)) + '</span>';
          break;
        }
        if (ch === '"' || ch === "'") {
          const q = ch;
          let j = i + 1;
          while (j < n) {
            if (line[j] === '\\' && j + 1 < n) { j += 2; continue; }
            if (line[j] === q) { j++; break; }
            j++;
          }
          out += '<span class="syn-str">' + THTUtils.esc(line.slice(i, j)) + '</span>';
          i = j;
          continue;
        }
        if (/[0-9]/.test(ch) && (i === 0 || !/[A-Za-z0-9_]/.test(line[i - 1]))) {
          let j = i + 1;
          while (j < n && /[0-9._]/.test(line[j])) j++;
          out += '<span class="syn-num">' + THTUtils.esc(line.slice(i, j)) + '</span>';
          i = j;
          continue;
        }
        if (/[A-Za-z_]/.test(ch)) {
          let j = i + 1;
          while (j < n && /[A-Za-z0-9_]/.test(line[j])) j++;
          const word = line.slice(i, j);
          if (PY_KW.has(word)) {
            out += '<span class="syn-kw">' + word + '</span>';
          } else if (PY_BI.has(word)) {
            out += '<span class="syn-fn">' + word + '</span>';
          } else {
            out += THTUtils.esc(word);
          }
          i = j;
          continue;
        }
        out += THTUtils.esc(ch);
        i++;
      }
      return out;
    }).join('\n');
  };

  /* ===== PURE JS ZIP BUILDER (STORE, CRC32) – 100% OFFLINE ===== */
  const CRC_TABLE = (function () {
    const t = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) {
        c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      }
      t[i] = c >>> 0;
    }
    return t;
  })();

  function crc32(bytes) {
    let c = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) {
      c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    }
    return (c ^ 0xffffffff) >>> 0;
  }

  function u16(v) { return [v & 0xff, (v >>> 8) & 0xff]; }
  function u32(v) { return [v & 0xff, (v >>> 8) & 0xff, (v >>> 16) & 0xff, (v >>> 24) & 0xff]; }

  THTUtils.buildZip = function (entries) {
    const enc = new TextEncoder();
    const localParts = [];
    const centralParts = [];
    let offset = 0;
    const now = new Date();
    const dosTime = ((now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1)) & 0xffff;
    const dosDate = (((Math.max(1980, now.getFullYear()) - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate()) & 0xffff;

    for (let i = 0; i < entries.length; i++) {
      const nameBytes = enc.encode(entries[i].name);
      const dataBytes = (entries[i].data instanceof Uint8Array)
        ? entries[i].data
        : enc.encode(String(entries[i].data));
      const crc = crc32(dataBytes);
      const sz = dataBytes.length;

      const localHeader = new Uint8Array([
        0x50, 0x4b, 0x03, 0x04,
        20, 0,
        0, 8, // UTF-8 flag (bit 11)
        0, 0, // store
        ...u16(dosTime), ...u16(dosDate),
        ...u32(crc), ...u32(sz), ...u32(sz),
        ...u16(nameBytes.length), 0, 0
      ]);
      localParts.push(localHeader, nameBytes, dataBytes);

      const centralHeader = new Uint8Array([
        0x50, 0x4b, 0x01, 0x02,
        20, 0, 20, 0,
        0, 8,
        0, 0,
        ...u16(dosTime), ...u16(dosDate),
        ...u32(crc), ...u32(sz), ...u32(sz),
        ...u16(nameBytes.length), 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        ...u32(offset)
      ]);
      centralParts.push(centralHeader, nameBytes);
      offset += localHeader.length + nameBytes.length + sz;
    }

    let centralSize = 0;
    for (let i = 0; i < centralParts.length; i++) centralSize += centralParts[i].length;

    const eocd = new Uint8Array([
      0x50, 0x4b, 0x05, 0x06,
      0, 0, 0, 0,
      ...u16(entries.length), ...u16(entries.length),
      ...u32(centralSize), ...u32(offset),
      0, 0
    ]);

    let totalLen = offset + centralSize + eocd.length;
    const out = new Uint8Array(totalLen);
    let pos = 0;
    for (let i = 0; i < localParts.length; i++) { out.set(localParts[i], pos); pos += localParts[i].length; }
    for (let i = 0; i < centralParts.length; i++) { out.set(centralParts[i], pos); pos += centralParts[i].length; }
    out.set(eocd, pos);
    return new Blob([out], { type: 'application/zip' });
  };

  THTUtils.downloadBlob = function (blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 1500);
  };

  /* ===== REAL OOXML (.DOCX) GENERATOR – TIMES NEW ROMAN ===== */
  function wRun(text, opts) {
    opts = opts || {};
    const font = opts.mono ? 'Consolas' : 'Times New Roman';
    const sz = (opts.pt || 13) * 2;
    let rPr = '<w:rPr><w:rFonts w:ascii="' + font + '" w:hAnsi="' + font + '" w:cs="' + font + '"/>';
    if (opts.bold) rPr += '<w:b/>';
    if (opts.italic) rPr += '<w:i/>';
    if (opts.underline) rPr += '<w:u w:val="single"/>';
    if (opts.color) rPr += '<w:color w:val="' + opts.color + '"/>';
    rPr += '<w:sz w:val="' + sz + '"/><w:szCs w:val="' + sz + '"/>';
    if (opts.subscript) rPr += '<w:vertAlign w:val="subscript"/>';
    rPr += '</w:rPr>';
    const lines = String(text == null ? '' : text).split('\n');
    return lines.map(function (ln, idx) {
      return '<w:r>' + rPr + (idx > 0 ? '<w:br/>' : '') + '<w:t xml:space="preserve">' + THTUtils.xmlEsc(ln) + '</w:t></w:r>';
    }).join('');
  }

  function wPara(runsXml, opts) {
    opts = opts || {};
    // Thứ tự phần tử theo chuẩn OOXML: keepNext, pageBreakBefore, pBdr, shd, spacing, ind, jc
    let pPr = '<w:pPr>';
    if (opts.keepNext) pPr += '<w:keepNext/>';
    if (opts.pageBreakBefore) pPr += '<w:pageBreakBefore/>';
    if (opts.borderBottom) pPr += '<w:pBdr><w:bottom w:val="single" w:sz="6" w:space="' + opts.borderBottom + '" w:color="000000"/></w:pBdr>';
    if (opts.shading) pPr += '<w:shd w:val="clear" w:color="auto" w:fill="' + opts.shading + '"/>';
    const sb = opts.before != null ? opts.before : 40;
    const sa = opts.after != null ? opts.after : 80;
    const line = opts.line != null ? opts.line : 276;
    pPr += '<w:spacing w:before="' + sb + '" w:after="' + sa + '" w:line="' + line + '" w:lineRule="auto"/>';
    if (opts.indent || opts.indentLR != null) {
      pPr += opts.indentLR != null
        ? '<w:ind w:left="' + opts.indentLR + '" w:right="' + opts.indentLR + '"/>'
        : '<w:ind w:left="' + opts.indent + '"/>';
    }
    if (opts.align) pPr += '<w:jc w:val="' + opts.align + '"/>';
    pPr += '</w:pPr>';
    return '<w:p>' + pPr + runsXml + '</w:p>';
  }

  function wTable(rows, colWidths, borderless) {
    const bVal = borderless ? 'none' : 'single';
    const bSz = borderless ? '0' : '6';
    const borders = '<w:tblBorders>' +
      '<w:top w:val="' + bVal + '" w:sz="' + bSz + '" w:space="0" w:color="333333"/>' +
      '<w:left w:val="' + bVal + '" w:sz="' + bSz + '" w:space="0" w:color="333333"/>' +
      '<w:bottom w:val="' + bVal + '" w:sz="' + bSz + '" w:space="0" w:color="333333"/>' +
      '<w:right w:val="' + bVal + '" w:sz="' + bSz + '" w:space="0" w:color="333333"/>' +
      '<w:insideH w:val="' + bVal + '" w:sz="' + bSz + '" w:space="0" w:color="333333"/>' +
      '<w:insideV w:val="' + bVal + '" w:sz="' + bSz + '" w:space="0" w:color="333333"/>' +
      '</w:tblBorders>';
    const grid = '<w:tblGrid>' + colWidths.map(function (w) { return '<w:gridCol w:w="' + w + '"/>'; }).join('') + '</w:tblGrid>';
    const trXml = rows.map(function (row) {
      const cells = row.cells.map(function (cell, ci) {
        const w = colWidths[ci] || 2000;
        const shd = row.header ? '<w:shd w:val="clear" w:color="auto" w:fill="EEF2F9"/>' : '';
        return '<w:tc><w:tcPr><w:tcW w:w="' + w + '" w:type="dxa"/>' + shd +
          '<w:tcMar><w:top w:w="70" w:type="dxa"/><w:bottom w:w="70" w:type="dxa"/><w:left w:w="110" w:type="dxa"/><w:right w:w="110" w:type="dxa"/></w:tcMar>' +
          '</w:tcPr>' + cell + '</w:tc>';
      }).join('');
      return '<w:tr>' + (row.header ? '<w:trPr><w:tblHeader/></w:trPr>' : '') + cells + '</w:tr>';
    }).join('');
    return '<w:tbl><w:tblPr><w:tblW w:w="9638" w:type="dxa"/>' + borders + '</w:tblPr>' + grid + trXml + '</w:tbl>';
  }

  function qrBytes() {
    const b64 = String(global.THT_QR_DATA_URL || '').split(',')[1] || '';
    const bin = atob(b64);
    const u = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    return u;
  }

  // Mã QR tác giả cho Word: ảnh nổi neo vào đoạn "HẾT" (luôn ở trang cuối), đặt ở góc phải chân trang,
  // nằm trong vùng lề dưới (không đè chữ, không đẩy sang trang mới), không kèm chữ.
  const DOCX_QR_CM = 1.9;
  function qrAnchorRun() {
    if (!global.THT_QR_DATA_URL) return '';
    const EMU = 360000; // 1 cm
    const size = Math.round(DOCX_QR_CM * EMU);
    const pageW = Math.round(21.0 * EMU), pageH = Math.round(29.7 * EMU);
    const rightMargin = Math.round(1020 / 567 * EMU);
    const x = pageW - rightMargin - size;
    const y = pageH - Math.round(1.05 * EMU) - size; // nằm trên dòng "Trang X/Y"
    return '<w:r><w:drawing><wp:anchor distT="0" distB="0" distL="0" distR="0" simplePos="0" relativeHeight="251659264" behindDoc="0" locked="1" layoutInCell="1" allowOverlap="1">' +
      '<wp:simplePos x="0" y="0"/>' +
      '<wp:positionH relativeFrom="page"><wp:posOffset>' + x + '</wp:posOffset></wp:positionH>' +
      '<wp:positionV relativeFrom="page"><wp:posOffset>' + y + '</wp:posOffset></wp:positionV>' +
      '<wp:extent cx="' + size + '" cy="' + size + '"/><wp:effectExtent l="0" t="0" r="0" b="0"/><wp:wrapNone/>' +
      '<wp:docPr id="101" name="QR tác giả" descr="QR tác giả"/><wp:cNvGraphicFramePr><a:graphicFrameLocks noChangeAspect="1"/></wp:cNvGraphicFramePr>' +
      '<a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">' +
      '<pic:pic><pic:nvPicPr><pic:cNvPr id="0" name="qr.png"/><pic:cNvPicPr/></pic:nvPicPr>' +
      '<pic:blipFill><a:blip r:embed="rId2"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill>' +
      '<pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="' + size + '" cy="' + size + '"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr>' +
      '</pic:pic></a:graphicData></a:graphic></wp:anchor></w:drawing></w:r>';
  }

  function wrapDocx(bodyXml, wopts) {
    wopts = wopts || {};
    const contentTypes = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
      '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
      '<Default Extension="xml" ContentType="application/xml"/>' +
      '<Default Extension="png" ContentType="image/png"/>' +
      '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>' +
      '<Override PartName="/word/footer1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/>' +
      '</Types>';
    const rels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>' +
      '</Relationships>';
    const hasQr = bodyXml.indexOf('r:embed="rId2"') >= 0 && !!global.THT_QR_DATA_URL;
    const docRels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer" Target="footer1.xml"/>' +
      (hasQr ? '<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/qr.png"/>' : '') +
      '</Relationships>';
    const fld = function (instr) {
      const rp = '<w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/><w:sz w:val="22"/></w:rPr>';
      return '<w:r>' + rp + '<w:fldChar w:fldCharType="begin"/></w:r>' +
        '<w:r>' + rp + '<w:instrText xml:space="preserve"> ' + instr + ' </w:instrText></w:r>' +
        '<w:r>' + rp + '<w:fldChar w:fldCharType="separate"/></w:r>' +
        '<w:r>' + rp + '<w:t>1</w:t></w:r>' +
        '<w:r>' + rp + '<w:fldChar w:fldCharType="end"/></w:r>';
    };
    const footerXml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<w:ftr xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:p><w:pPr><w:jc w:val="right"/>' +
      '</w:pPr>' +
      wRun('Trang ', { pt: 11 }) + fld('PAGE') + wRun('/', { pt: 11 }) + fld('NUMPAGES') + '</w:p></w:ftr>';
    const docXml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">' +
      '<w:body>' + bodyXml +
      '<w:sectPr><w:footerReference w:type="default" r:id="rId1"/><w:pgSz w:w="11906" w:h="16838"/>' +
      (wopts.qrFooter ? '<w:pgMar w:top="1020" w:right="1020" w:bottom="1700" w:left="1248" w:header="567" w:footer="300" w:gutter="0"/>' : '<w:pgMar w:top="1020" w:right="1020" w:bottom="1020" w:left="1248" w:header="567" w:footer="450" w:gutter="0"/>') +
      '</w:sectPr>' +
      '</w:body></w:document>';
    const zipBlob = THTUtils.buildZip([
      { name: '[Content_Types].xml', data: contentTypes },
      { name: '_rels/.rels', data: rels },
      { name: 'word/document.xml', data: docXml },
      { name: 'word/_rels/document.xml.rels', data: docRels },
      { name: 'word/footer1.xml', data: footerXml }
    ].concat(hasQr ? [{ name: 'word/media/qr.png', data: qrBytes() }] : []));
    return new Blob([zipBlob], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
  }

  // Tận dụng cùng bộ OOXML, riêng bố cục đề ngoài và hướng dẫn chấm từng test.
  function originalRuns(text,opts={pt:12}){
    const pattern=/\b([A-Za-z])_(?:\{([A-Za-z0-9+−-]+)\}|([A-Za-z0-9]+))(?![\w{])/g;
    let out='',at=0;
    for(const m of text.matchAll(pattern)){
      out+=wRun(text.slice(at,m.index),opts)+wRun(m[1],{...opts,italic:true})+wRun(m[2]||m[3],{...opts,subscript:true});
      at=m.index+m[0].length;
    }
    return out+wRun(text.slice(at),opts);
  }
  function externalTable(columns,values,widths){
    return wTable([{header:true,cells:columns.map(x=>wPara(wRun(x,{bold:true,pt:11}),{align:'center',after:35}))},
      ...values.map(row=>({header:false,cells:row.map((x,i)=>wPara(x?.prose?originalRuns(x.text):wRun(x,{pt:11}),{align:i===0?'center':undefined,after:35}))}))],widths,false);
  }
  function writeExternal(exam, answer){
    const X=global.THTExternal, p=[];
    const title=(text,opts={})=>wPara(wRun(text,{bold:true,pt:12.5}),{keepNext:true,...opts});
    if(answer){
      p.push(title('ĐÁP ÁN VÀ HƯỚNG DẪN CHẤM',{align:'center'}),title(exam.title,{align:'center'}),
        wPara(wRun('Mã đề: '+exam.code+' · Năm học: '+exam.year,{pt:11}),{align:'center'}));
    }else{
      const header=lines=>lines.map(line=>title(line,{align:'center',after:20})).join('');
      p.push(wTable([{header:false,cells:[header(exam.headerLeft),header(exam.headerRight)]}],[4600,5050],true));
      p.push(title(exam.overviewTitle,{align:'center'}),
        externalTable(exam.overviewColumns,exam.overview.map(r=>[r.no,r.title,r.resultFile,X.formatPoints(r.points)]),[850,4400,2850,1550]),
        title('Thang điểm: '+exam.scaleDesc,{align:'center'}));
      if(exam.generalRequirements.length)p.push(title(exam.generalRequirementsTitle),
        ...exam.generalRequirements.map(x=>wPara(wRun('- '+x,{pt:12}),{indent:180})));
    }
    for(const [i,item] of exam.items.entries()){
      const b=item.problem;
      p.push(title(answer?b.title+' · '+X.formatPoints(item.points)+' điểm':X.heading(item,i)));
      if(answer){
        if(b.solution)p.push(title('Lời giải Python mẫu'),wPara(wRun(b.solution,{mono:true,pt:10.5}),{shading:'F4F6FA'}));
        else p.push(wPara(wRun('Chưa có lời giải mẫu.',{pt:12})));
        if(b.tests.length)p.push(externalTable(['Test','Dữ liệu vào','Kết quả'],b.tests.map((test,j)=>[j+1,test.input,test.output]),[1100,4300,4250]));
        else p.push(wPara(wRun('Chưa có bộ test.',{pt:12})));
      }else{
        const paragraph=(label,value,prose=false)=>{if(value)p.push(wPara((label?wRun(label+' ',{bold:true,pt:12}):'')+(prose?originalRuns(value):wRun(value,{pt:12}))))};
        paragraph('',b.story,true);paragraph('Yêu cầu:',b.requirement,true);
        paragraph('Dữ liệu vào:',b.inputDesc);paragraph('Kết quả:',b.outputDesc);
        if(exam.source!=='sample'&&!X.omitConstraints(b))paragraph('Ràng buộc:',b.constraints,true);
        b.subtests.forEach((row,j)=>paragraph('Subtest '+(j+1)+':',row));
        if(b.examples.length)p.push(title('Ví dụ minh họa:'),externalTable(['DỮ LIỆU VÀO','KẾT QUẢ','GIẢI THÍCH'],
          b.examples.map(x=>[x.input,x.output,{text:x.explanation,prose:true}]),[2050,2250,5350]));
      }
    }
    if(!answer)p.push(title(exam.endLine,{align:'center',keepNext:false}));
    return wrapDocx(p.join(''));
  }

  THTUtils.buildExamDocx = function (exam, settings) {
    if(exam.source==='sample'||exam.source==='external')return writeExternal(exam,false);
    const parts = [];
    const orgLine1 = String(settings.orgName || 'TRƯỜNG TH HUỲNH NGỌC HUỆ').toUpperCase();
    const yearLine = 'NĂM HỌC ' + (settings.schoolYear || '2026-2027');

    const orgCellXml =
      wPara(wRun(orgLine1, { bold: true, pt: 12 }), { align: 'center', before: 0, after: 15 }) +
      wPara(wRun('HỘI THI TIN HỌC TRẺ', { bold: true, pt: 12 }), { align: 'center', before: 0, after: 15 }) +
      // đường kẻ dưới "NĂM HỌC ..." là viền dưới đoạn văn, cách chữ 4 pt, thu hẹp hai bên cho vừa bề rộng chữ
      wPara(wRun(yearLine, { bold: true, pt: 12 }), { align: 'center', before: 0, after: 0, indentLR: 780, borderBottom: 4 });

    // Header table (borderless 2 columns)
    parts.push(wTable([
      {
        header: false,
        cells: [
          orgCellXml,
          wPara('', { before: 0, after: 0 }),
          wPara(wRun('ĐỀ THI BẢNG A - KHỐI TIỂU HỌC', { bold: true, pt: 12.5 }), { align: 'center', before: 20, after: 40 }) +
          wPara(wRun('Thời gian làm bài: ' + exam.duration + ' phút (không kể thời gian giao đề)', { italic: true, pt: 10.5 }), { align: 'center', before: 0, after: 0 }) +
          (exam.code ? wPara(wRun('Mã đề: ' + exam.code, { bold: true, pt: 11 }), { align: 'center', before: 20, after: 0 }) : '')
        ]
      }
    ], [4200, 200, 5238], true));

    parts.push(wPara(wRun('TỔNG QUAN ĐỀ THI', { bold: true, pt: 13 }), { align: 'center', before: 140, after: 80 }));

    // Overview table
    const ovRows = [{
      header: true,
      cells: [
        wPara(wRun('Bài', { bold: true, pt: 12 }), { align: 'center', before: 20, after: 20 }),
        wPara(wRun('Tên bài', { bold: true, pt: 12 }), { align: 'center', before: 20, after: 20 }),
        wPara(wRun('Tên tệp chương trình', { bold: true, pt: 12 }), { align: 'center', before: 20, after: 20 }),
        wPara(wRun('Giới hạn thời gian', { bold: true, pt: 12 }), { align: 'center', before: 20, after: 20 }),
        wPara(wRun('Điểm', { bold: true, pt: 12 }), { align: 'center', before: 20, after: 20 })
      ]
    }];
    exam.items.forEach(function (item, idx) {
      ovRows.push({
        header: false,
        cells: [
          wPara(wRun('Bài ' + (idx + 1), { bold: true, pt: 12 }), { align: 'center', before: 20, after: 20 }),
          wPara(wRun(item.problem.title, { pt: 12 }), { before: 20, after: 20 }),
          wPara(wRun(item.problem.filename, { mono: true, pt: 11 }), { align: 'center', before: 20, after: 20 }),
          wPara(wRun('1 giây/test', { pt: 12 }), { align: 'center', before: 20, after: 20 }),
          wPara(wRun(THTUtils.formatPoints(item.points), { bold: true, pt: 12 }), { align: 'center', before: 20, after: 20 })
        ]
      });
    });
    parts.push(wTable(ovRows, [950, 3250, 2600, 1738, 1100], false));
    parts.push(wPara(wRun('Chú ý: Dữ liệu vào đọc từ bàn phím (stdin), kết quả in ra màn hình (stdout). Thí sinh lập trình bằng ngôn ngữ Python và lưu đúng tên tệp quy định.', { italic: true, pt: 11.5 }), { before: 60, after: 140 }));

    // Each problem
    exam.items.forEach(function (item, idx) {
      const p = item.problem;
      parts.push(wPara(
        wRun('Bài ' + (idx + 1) + '. ' + p.title.toUpperCase(), { bold: true, pt: 13.5 }),
        { before: 180, after: 80, keepNext: true }
      ));
      parts.push(wPara(wRun(p.story, { pt: 13 }), { align: 'both', before: 20, after: 80 }));
      parts.push(wPara(wRun('Yêu cầu: ', { bold: true, pt: 13 }) + wRun(p.requirement, { pt: 13 }), { align: 'both', before: 20, after: 60 }));
      parts.push(wPara(wRun('Dữ liệu vào: ', { bold: true, pt: 13 }) + wRun(p.inputDesc, { pt: 13 }), { align: 'both', before: 20, after: 60 }));
      parts.push(wPara(wRun('Kết quả: ', { bold: true, pt: 13 }) + wRun(p.outputDesc, { pt: 13 }), { align: 'both', before: 20, after: 60 }));
      parts.push(wPara(wRun('Ràng buộc: ', { bold: true, pt: 13 }) + wRun(p.constraints, { pt: 13 }), { align: 'both', before: 20, after: 40 }));
      parts.push(wPara(wRun('• Subtest 1 (40% số điểm): ' + THTUtils.cleanSubtest(p.subtests[0]), { pt: 12.5 }), { indent: 360, before: 10, after: 20 }));
      parts.push(wPara(wRun('• Subtest 2 (60% số điểm): ' + THTUtils.cleanSubtest(p.subtests[1]), { pt: 12.5 }), { indent: 360, before: 10, after: 80 }));
      parts.push(wPara(wRun('Ví dụ:', { bold: true, pt: 13 }), { before: 40, after: 40, keepNext: true }));

      const exRows = [{
        header: true,
        cells: [
          wPara(wRun('Dữ liệu vào', { bold: true, pt: 12 }), { align: 'center', before: 20, after: 20 }),
          wPara(wRun('Kết quả', { bold: true, pt: 12 }), { align: 'center', before: 20, after: 20 }),
          wPara(wRun('Giải thích', { bold: true, pt: 12 }), { align: 'center', before: 20, after: 20 })
        ]
      }];
      p.examples.forEach(function (ex) {
        exRows.push({
          header: false,
          cells: [
            wPara(wRun(ex.input, { mono: true, pt: 11 }), { before: 20, after: 20, line: 240 }),
            wPara(wRun(ex.output, { mono: true, pt: 11 }), { before: 20, after: 20, line: 240 }),
            wPara(wRun(ex.explanation, { pt: 12 }), { before: 20, after: 20, line: 250 })
          ]
        });
      });
      parts.push(wTable(exRows, [2050, 1950, 5638], false));
    });

    parts.push(wPara(wRun('----- HẾT -----', { bold: true, pt: 13 }) + qrAnchorRun(), { align: 'center', before: 240, after: 0 }));

    return wrapDocx(parts.join(''), { qrFooter: true });
  };

  THTUtils.buildAnswerDocx = function (exam, settings) {
    if(exam.source==='sample'||exam.source==='external')return writeExternal(exam,true);
    const parts = [];
    const orgLine1 = settings.orgName || 'TRƯỜNG TIỂU HỌC HUỲNH NGỌC HUỆ';
    parts.push(wPara(wRun(orgLine1, { bold: true, pt: 12.5 }), { align: 'center', before: 0, after: 20 }));
    parts.push(wPara(wRun('ĐÁP ÁN VÀ HƯỚNG DẪN CHẤM – TIN HỌC TRẺ BẢNG A (' + exam.levelLabel.toUpperCase() + ')', { bold: true, pt: 13.5 }), { align: 'center', before: 40, after: 140 }));

    if (exam.code) parts.push(wPara(wRun('Mã đề: ' + exam.code + ' · Năm học: ' + exam.year, { bold: true, pt: 11 }), { align: 'center' }));

    exam.items.forEach(function (item, idx) {
      const p = item.problem;
      const s1Pts = Math.round(item.points * 40) / 100;
      const s2Pts = Math.round((item.points - s1Pts) * 100) / 100;
      parts.push(wPara(
        wRun('Bài ' + (idx + 1) + '. ' + p.title.toUpperCase(), { bold: true, pt: 13.5 }),
        { before: 160, after: 60, keepNext: true }
      ));
      parts.push(wPara(wRun('1. Hướng dẫn chấm theo Subtest:', { bold: true, pt: 12.5 }), { before: 20, after: 30 }));
      parts.push(wPara(wRun('• Subtest 1 (' + THTUtils.formatPoints(s1Pts) + ' điểm – 40%): ' + THTUtils.cleanSubtest(p.subtests[0]) + ' (4 test đầu).', { pt: 12 }), { indent: 360, before: 10, after: 20 }));
      parts.push(wPara(wRun('• Subtest 2 (' + THTUtils.formatPoints(s2Pts) + ' điểm – 60%): ' + THTUtils.cleanSubtest(p.subtests[1]) + ' (6 test sau).', { pt: 12 }), { indent: 360, before: 10, after: 60 }));
      if (Array.isArray(p.steps) && p.steps.length) {
        parts.push(wPara(wRun('2. Lời giải từng bước:', { bold: true, pt: 12.5 }), { before: 20, after: 30, keepNext: true }));
        p.steps.forEach(function (st, si) {
          parts.push(wPara(wRun('Bước ' + (si + 1) + ': ' + st, { pt: 12 }), { indent: 360, before: 10, after: 20 }));
        });
      }
      parts.push(wPara(wRun((Array.isArray(p.steps) && p.steps.length ? '3' : '2') + '. Lời giải Python tham khảo (chuẩn tiểu học):', { bold: true, pt: 12.5 }), { before: 20, after: 40, keepNext: true }));
      parts.push(wPara(wRun(p.solution || '', { mono: true, pt: 10.5 }), { shading: 'F4F6FA', indent: 200, before: 40, after: 100, line: 240 }));

      parts.push(wPara(wRun((Array.isArray(p.steps) && p.steps.length ? '4' : '3') + '. Bảng tóm tắt bộ test (' + (p.tests || []).length + ' test):', { bold: true, pt: 12.5 }), { before: 20, after: 40, keepNext: true }));
      const tRows = [{
        header: true,
        cells: [
          wPara(wRun('Test', { bold: true, pt: 11 }), { align: 'center', before: 15, after: 15 }),
          wPara(wRun('Subtest', { bold: true, pt: 11 }), { align: 'center', before: 15, after: 15 }),
          wPara(wRun('Dữ liệu vào (.inp)', { bold: true, pt: 11 }), { align: 'center', before: 15, after: 15 }),
          wPara(wRun('Kết quả (.out)', { bold: true, pt: 11 }), { align: 'center', before: 15, after: 15 })
        ]
      }];
      (p.tests || []).forEach(function (t, ti) {
        const inpPreview = (global.THTTestGen && global.THTTestGen.previewInput)
          ? global.THTTestGen.previewInput(t.input)
          : (String(t.input).length > 140 ? String(t.input).slice(0, 140) + '...' : String(t.input));
        const outPreview = t.output.length > 120 ? t.output.slice(0, 120) + '...' : t.output;
        tRows.push({
          header: false,
          cells: [
            wPara(wRun('Test ' + String(ti + 1).padStart(2, '0'), { pt: 10.5 }), { align: 'center', before: 15, after: 15 }),
            wPara(wRun('ST ' + (t.subtest || (ti < 4 ? 1 : 2)), { pt: 10.5 }), { align: 'center', before: 15, after: 15 }),
            wPara(wRun(inpPreview, { mono: true, pt: 10 }), { before: 15, after: 15, line: 220 }),
            wPara(wRun(outPreview, { mono: true, pt: 10 }), { before: 15, after: 15, line: 220 })
          ]
        });
      });
      parts.push(wTable(tRows, [1050, 1050, 4200, 3338], false));
    });

    return wrapDocx(parts.join(''));
  };

  THTUtils.buildTestsZip = async function (exam) {
    const entries = [];
    for (let idx = 0; idx < exam.items.length; idx++) {
      const item = exam.items[idx];
      const p = item.problem;
      if (typeof global.THT_ENSURE_PROBLEM_DETAIL === 'function') {
        await global.THT_ENSURE_PROBLEM_DETAIL(p);
      }
      const fromFile=exam.source==='external'||exam.source==='sample';
      const base=fromFile
        ? (p.filename.replace(/\.(?:py|\*)$/i,'').replace(/[^\w-]/g,'_').slice(0,72)||'bai'+(idx+1))
        : p.filename.replace(/\.py$/i, '');
      const sourceName=fromFile?base+'.py':p.filename;
      const folder = 'Bai' + (idx + 1) + '_' + base;
      const rawTests = Array.isArray(p.tests) ? p.tests : [];
      const matTests = (global.THTTestGen && typeof global.THTTestGen.materializeTests === 'function')
        ? await global.THTTestGen.materializeTests(rawTests)
        : rawTests;
      for (let ti = 0; ti < matTests.length; ti++) {
        const t = matTests[ti];
        const num = String(ti + 1).padStart(2, '0');
        entries.push({ name: folder + '/Test' + num + '/' + base + '.inp', data: t.input + '\n' });
        entries.push({ name: folder + '/Test' + num + '/' + base + '.out', data: t.output + '\n' });
      }
      entries.push({ name: folder + '/' + sourceName, data: (p.solution || '') + '\n' });
    }
    return THTUtils.buildZip(entries);
  };

  global.THTUtils = THTUtils;
})(window);
