function dataUrlBytes(url) {
    const b64 = url.split(',')[1] || '';
    const bin = atob(b64);
    const u = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    return u;
  }
  // Ghép PDF tối giản: mỗi trang là ảnh JPEG khổ A4 (+ ảnh QR nét cao đặt đúng vị trí)
  function buildPdf(pages) {
    const enc = new TextEncoder();
    const chunks = [];
    let len = 0;
    const offs = [];
    function push(x) { const b = typeof x === 'string' ? enc.encode(x) : x; chunks.push(b); len += b.length; }
    function obj(n, body, stream) {
      offs[n] = len;
      push(n + ' 0 obj\n' + body);
      if (stream) { push('\nstream\n'); push(stream); push('\nendstream'); }
      push('\nendobj\n');
    }
    const W = 595.28, H = 841.89;
    push('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
    let n = 3;
    const kids = [];
    const pageObjs = [];
    pages.forEach(function (pg) {
      const ids = { page: n++, content: n++, img: n++, qr: pg.qr ? n++ : 0 };
      kids.push(ids.page + ' 0 R');
      pageObjs.push({ pg: pg, ids: ids });
    });
    obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
    obj(2, '<< /Type /Pages /Kids [' + kids.join(' ') + '] /Count ' + kids.length + ' >>');
    pageObjs.forEach(function (o) {
      const pg = o.pg, ids = o.ids;
      const ih = H * pg.hFrac;
      let cs = 'q ' + W.toFixed(2) + ' 0 0 ' + ih.toFixed(2) + ' 0 ' + (H - ih).toFixed(2) + ' cm /Im0 Do Q\n';
      let xo = '/Im0 ' + ids.img + ' 0 R';
      if (pg.qr) {
        cs += 'q ' + pg.qr.w.toFixed(2) + ' 0 0 ' + pg.qr.w.toFixed(2) + ' ' + pg.qr.x.toFixed(2) + ' ' + pg.qr.y.toFixed(2) + ' cm /Im1 Do Q\n';
        xo += ' /Im1 ' + ids.qr + ' 0 R';
      }
      obj(ids.page, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + W + ' ' + H + '] /Resources << /XObject << ' + xo + ' >> >> /Contents ' + ids.content + ' 0 R >>');
      obj(ids.content, '<< /Length ' + enc.encode(cs).length + ' >>', enc.encode(cs));
      obj(ids.img, '<< /Type /XObject /Subtype /Image /Width ' + pg.img.w + ' /Height ' + pg.img.h + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + pg.img.bytes.length + ' >>', pg.img.bytes);
      if (pg.qr) obj(ids.qr, '<< /Type /XObject /Subtype /Image /Width ' + pg.qr.img.w + ' /Height ' + pg.qr.img.h + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + pg.qr.img.bytes.length + ' >>', pg.qr.img.bytes);
    });
    const xref = len;
    let x = 'xref\n0 ' + n + '\n0000000000 65535 f \n';
    for (let i = 1; i < n; i++) x += String(offs[i]).padStart(10, '0') + ' 00000 n \n';
    push(x + 'trailer\n<< /Size ' + n + ' /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF');
    return new Blob(chunks, { type: 'application/pdf' });
  }
