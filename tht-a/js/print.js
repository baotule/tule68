/* In đề / đáp án theo trang A4 tự dàn (không phụ thuộc lề @page của trình duyệt).
 * - @page { margin: 0 } để trình duyệt không còn chỗ in URL, ngày giờ, tiêu đề (Chrome/Edge, Safari macOS).
 * - Mỗi trang là một khối 210×297mm có lề trong, số trang "Trang X/Y" do ứng dụng tự đánh.
 * - Đề thi: mã QR tác giả nhỏ ở góc phải chân trang của trang cuối (không tạo thêm trang).
 * Tác giả: Lê Bảo Tú – Giáo viên Tin học – Trường Tiểu học Huỳnh Ngọc Huệ
 */
(function (global) {
  'use strict';

  const ROOT_ID = 'ppRoot';
  // iPad/iPhone Safari luôn giữ lề trên/dưới để in URL + ngày giờ (không tắt được bằng CSS),
  // nên trên iOS dùng chế độ in luồng có lề thường; muốn bản in sạch thì dùng nút "Tải PDF".
  const IS_IOS = /iPad|iPhone|iPod/.test(navigator.userAgent || '') ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (IS_IOS) {
    const st = document.createElement('style');
    st.id = 'ppIosPage';
    st.textContent = '@page { size: A4 portrait; margin: 12mm 14mm 12mm 16mm; }';
    document.head.appendChild(st);
    document.documentElement.classList.add('pp-ios');
  }

  function getRoot() {
    let root = document.getElementById(ROOT_ID);
    if (!root) {
      root = document.createElement('div');
      root.id = ROOT_ID;
      root.className = 'pp-root';
      root.setAttribute('aria-hidden', 'true');
      document.body.appendChild(root);
    }
    return root;
  }

  /* ---------- Gom khối nội dung ---------- */
  function blk(el, opts) {
    opts = opts || {};
    return { el: el, keepNext: !!opts.keepNext, split: opts.split || null, wrap: opts.wrap || null };
  }

  function wrapFrag(el, cls) {
    const s = document.createElement('section');
    s.className = cls;
    s.appendChild(el);
    return s;
  }

  // Tách bảng theo hàng (lặp lại tiêu đề bảng ở phần sau)
  function splitTable(node, fitsFn) {
    const table = node.querySelector('table');
    if (!table) return null;
    const rows = Array.prototype.slice.call(table.tBodies[0] ? table.tBodies[0].rows : []);
    if (rows.length < 2) return null;
    const head = node.cloneNode(true);
    const hb = head.querySelector('table').tBodies[0];
    while (hb.rows.length) hb.deleteRow(0);
    let n = 0;
    const placeHead = fitsFn.begin(head);
    for (let i = 0; i < rows.length - 1; i++) {
      hb.appendChild(rows[i].cloneNode(true));
      if (!fitsFn.check()) { hb.removeChild(hb.lastElementChild); break; }
      n++;
    }
    fitsFn.end(placeHead);
    if (n === 0) return null;
    const tail = node.cloneNode(true);
    const tb = tail.querySelector('table').tBodies[0];
    for (let i = 0; i < n; i++) tb.deleteRow(0);
    return [head, tail];
  }

  // Tách khối mã theo dòng
  function splitPre(node, fitsFn) {
    const pre = node.matches('pre') ? node : node.querySelector('pre');
    if (!pre) return null;
    const lines = pre.innerHTML.split('\n');
    if (lines.length < 4) return null;
    const head = node.cloneNode(true);
    const hp = head.matches('pre') ? head : head.querySelector('pre');
    hp.innerHTML = '';
    const placeHead = fitsFn.begin(head);
    let n = 0;
    for (let i = 0; i < lines.length - 1; i++) {
      hp.innerHTML = lines.slice(0, i + 1).join('\n');
      if (!fitsFn.check()) break;
      n = i + 1;
    }
    fitsFn.end(placeHead);
    if (n < 2) return null;
    hp.innerHTML = lines.slice(0, n).join('\n');
    const tail = node.cloneNode(true);
    const tp = tail.matches('pre') ? tail : tail.querySelector('pre');
    tp.innerHTML = lines.slice(n).join('\n');
    return [head, tail];
  }

  // Tách danh sách theo mục (giữ số thứ tự)
  function splitList(node, fitsFn) {
    const list = node.matches('ol,ul') ? node : node.querySelector('ol,ul');
    if (!list) return null;
    const items = Array.prototype.slice.call(list.children);
    if (items.length < 2) return null;
    const start = Number(list.getAttribute('start') || 1);
    const head = node.cloneNode(true);
    const hl = head.matches('ol,ul') ? head : head.querySelector('ol,ul');
    hl.innerHTML = '';
    const placeHead = fitsFn.begin(head);
    let n = 0;
    for (let i = 0; i < items.length - 1; i++) {
      hl.appendChild(items[i].cloneNode(true));
      if (!fitsFn.check()) { hl.removeChild(hl.lastElementChild); break; }
      n++;
    }
    fitsFn.end(placeHead);
    if (n === 0) return null;
    const tail = node.cloneNode(true);
    const tl = tail.matches('ol,ul') ? tail : tail.querySelector('ol,ul');
    for (let i = 0; i < n; i++) tl.removeChild(tl.firstElementChild);
    if (tl.tagName === 'OL') tl.setAttribute('start', String(start + n));
    // phần sau không lặp tiêu đề "Lời giải từng bước"
    const strong = tail.querySelector(':scope > strong');
    if (strong) strong.remove();
    return [head, tail];
  }

  function examBlocks(paper) {
    const out = [];
    Array.prototype.forEach.call(paper.children, function (ch) {
      if (ch.classList.contains('no-print') || ch.classList.contains('ep-qr-screen')) return;
      if (ch.tagName === 'SECTION' && ch.classList.contains('ep-prob')) {
        let first = true;
        Array.prototype.forEach.call(ch.children, function (c) {
          const el = c.cloneNode(true);
          const cls = 'ep-prob pp-frag' + (first ? ' pp-first' : '');
          first = false;
          const isHead = el.classList.contains('ep-prob-h');
          const isVd = el.tagName === 'P' && /^\s*Ví dụ(?: minh họa)?:\s*$/.test(el.textContent);
          const isTable = el.classList.contains('ep-table-wrap');
          const isList = el.tagName === 'UL' || el.tagName === 'OL';
          out.push(blk(wrapFrag(el, cls), {
            keepNext: isHead || isVd,
            split: isTable ? splitTable : (isList ? splitList : null)
          }));
        });
        return;
      }
      const el = ch.cloneNode(true);
      const isOvH = el.tagName === 'H3';
      const isTable = el.classList.contains('ep-table-wrap');
      out.push(blk(el, { keepNext: isOvH || el.classList.contains('ep-header'), split: isTable ? splitTable : null }));
    });
    return out;
  }

  function answerBlocks(container, settings, exam) {
    const out = [];
    const h = document.createElement('div');
    h.className = 'pp-ans-title';
    const original=exam?.source==='external'||exam?.source==='sample';
    h.innerHTML = '<div class="pp-ans-org">' + esc(String((settings && settings.orgName) || 'TRƯỜNG TH HUỲNH NGỌC HUỆ').toUpperCase()) + '</div>' +
      '<div class="pp-ans-h">ĐÁP ÁN VÀ HƯỚNG DẪN CHẤM – TIN HỌC TRẺ BẢNG A' + (exam && exam.levelLabel ? ' (' + esc(String(exam.levelLabel).toUpperCase()) + ')' : '') + '</div>';
    if(original){
      const sub=document.createElement('div');sub.textContent=exam.title;h.append(sub);
    }
    if(exam?.code){
      const info=document.createElement('div');
      info.textContent='Mã đề: '+exam.code+' · Năm học: '+exam.year;
      h.append(info);
    }
    out.push(blk(h, { keepNext: true }));
    Array.prototype.forEach.call(container.querySelectorAll('article.card'), function (card) {
      const t = card.querySelector('.card-title');
      if (t) {
        const hh = document.createElement('h3');
        hh.className = 'pp-ans-prob';
        const c = t.cloneNode(true);
        const fn = c.querySelector('.prob-fname');
        if (fn) fn.textContent = '(' + fn.textContent + ')';
        hh.innerHTML = c.innerHTML;
        out.push(blk(hh, { keepNext: true }));
      }
      const note = card.querySelector(':scope > .sub-note');
      if (note) out.push(blk(note.cloneNode(true)));
      const steps = card.querySelector('.steps-box');
      if (steps) out.push(blk(steps.cloneNode(true), { split: splitList }));
      const code = card.querySelector('.code-box');
      if (code) out.push(blk(code.cloneNode(true), { split: splitPre }));
      if(original){
        const tests=card.querySelector('.a-print-table');
        if(tests)out.push(blk(tests.cloneNode(true),{split:splitTable}));
        const notes=card.querySelectorAll(':scope > .sub-note');
        for(const extra of Array.from(notes).slice(1))out.push(blk(extra.cloneNode(true)));
      }
    });
    return out;
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }

  /* ---------- Dàn trang ---------- */
  function paginate(blocks, opts) {
    const root = getRoot();
    root.innerHTML = '';
    root.className = 'pp-root ' + (opts.kind === 'answer' ? 'pp-kind-answer' : 'pp-kind-exam');
    const pages = [];
    let body = null;
    let placed = [];

    function newPage() {
      const pg = document.createElement('div');
      pg.className = 'pp-page';
      const b = document.createElement('div');
      b.className = 'pp-body ' + (opts.kind === 'answer' ? 'pp-answer' : 'exam-paper pp-paper');
      const f = document.createElement('div');
      f.className = 'pp-foot';
      pg.appendChild(b);
      pg.appendChild(f);
      root.appendChild(pg);
      pages.push(pg);
      body = b;
      placed = [];
    }
    function fits() {
      const last = body.lastElementChild;
      if (!last) return true;
      const lb = last.getBoundingClientRect().bottom;
      return lb <= body.getBoundingClientRect().bottom + 0.5;
    }
    const fitsFn = {
      begin: function (el) { body.appendChild(el); return el; },
      check: function () { return fits(); },
      end: function (el) { if (el.parentNode === body) body.removeChild(el); }
    };

    newPage();
    const queue = blocks.slice();
    let guard = 0;
    while (queue.length && guard++ < 5000) {
      const b = queue.shift();
      body.appendChild(b.el);
      if (fits()) { placed.push(b); continue; }
      body.removeChild(b.el);
      // thử tách khối (bảng theo hàng, mã theo dòng, danh sách theo mục)
      if (b.split) {
        const parts = b.split(b.el, fitsFn);
        if (parts) {
          body.appendChild(parts[0]);
          placed.push(blk(parts[0]));
          queue.unshift(blk(parts[1], { split: b.split, keepNext: b.keepNext }));
          newPage();
          continue;
        }
      }
      // tiêu đề / "Ví dụ:" không bị bỏ lại cuối trang: kéo theo sang trang mới
      const onlyCarried = placed.length && placed.every(function (p) { return p.carried; });
      const carry = [];
      if (!onlyCarried) {
        while (placed.length > 1 && placed[placed.length - 1].keepNext) carry.unshift(placed.pop());
      }
      if (!placed.length && !carry.length) {
        // khối cao hơn cả trang: đặt riêng một trang
        body.appendChild(b.el);
        placed.push(b);
        newPage();
        continue;
      }
      if (onlyCarried && placed.length) {
        // trang mới chỉ có phần kéo theo mà khối vẫn không vừa: đặt luôn để tránh lặp
        body.appendChild(b.el);
        placed.push(b);
        newPage();
        continue;
      }
      carry.forEach(function (c) { body.removeChild(c.el); });
      newPage();
      carry.forEach(function (c) { c.carried = true; body.appendChild(c.el); placed.push(c); });
      queue.unshift(b);
    }
    // bỏ trang trống cuối (nếu có)
    while (pages.length > 1 && !pages[pages.length - 1].querySelector('.pp-body').children.length) {
      root.removeChild(pages.pop());
    }
    const total = pages.length;
    pages.forEach(function (pg, i) {
      const f = pg.querySelector('.pp-foot');
      const last = i === total - 1;
      f.innerHTML = '<span class="pp-num">Trang ' + (i + 1) + '/' + total + '</span>';
      if (last && opts.qr && global.THT_QR_DATA_URL) {
        pg.classList.add('pp-has-qr');
        const img = document.createElement('img');
        img.className = 'pp-qr';
        img.alt = 'QR tác giả';
        img.src = global.THT_QR_DATA_URL;
        f.appendChild(img);
      }
    });
    root.setAttribute('data-pages', String(total));
    return total;
  }

  function build(kind, ctx) {
    ctx = ctx || {};
    if (IS_IOS && !ctx.force) { clear(); return 0; }
    let blocks = [];
    if (kind === 'answer') {
      const c = document.getElementById('answerKeyContainer');
      if (!c || !c.querySelector('article.card')) return 0;
      blocks = answerBlocks(c, ctx.settings, ctx.exam);
    } else {
      const paper = document.querySelector('#examPaperContainer .exam-paper');
      if (!paper) return 0;
      blocks = examBlocks(paper);
    }
    const n = paginate(blocks, { kind: kind, qr: kind !== 'answer' });
    document.documentElement.classList.toggle('pp-ready', n > 0);
    return n;
  }

  function clear() {
    const root = document.getElementById(ROOT_ID);
    if (root) root.innerHTML = '';
    document.documentElement.classList.remove('pp-ready');
  }


  /* ---------- Tải PDF (dành cho iPad/iPhone: in từ tệp PDF thì không có URL/ngày giờ) ---------- */
  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      if (global.html2canvas) return resolve();
      const sc = document.createElement('script');
      sc.src = src;
      sc.onload = function () { resolve(); };
      sc.onerror = function () { reject(new Error('Không nạp được ' + src)); };
      document.head.appendChild(sc);
    });
  }
  function dataUrlBytes(url) {
    const b64 = url.split(',')[1] || '';
    const bin = atob(b64);
    const u = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    return u;
  }
  function jpegOfImage(src, px) {
    return new Promise(function (resolve, reject) {
      const im = new Image();
      im.onload = function () {
        const c = document.createElement('canvas');
        c.width = px; c.height = px;
        const g = c.getContext('2d');
        g.fillStyle = '#ffffff'; g.fillRect(0, 0, px, px);
        g.imageSmoothingQuality = 'high';
        g.drawImage(im, 0, 0, px, px);
        resolve({ bytes: dataUrlBytes(c.toDataURL('image/jpeg', 0.95)), w: px, h: px });
      };
      im.onerror = reject;
      im.src = src;
    });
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

  async function makePdf(kind, ctx, onProgress) {
    const n = build(kind, Object.assign({}, ctx || {}, { force: true }));
    if (!n) throw new Error('Chưa có nội dung để xuất PDF.');
    await loadScript((ctx && ctx.vendorBase || 'js/vendor/') + 'html2canvas.min.js');
    if (document.fonts && document.fonts.ready) { try { await document.fonts.ready; } catch (_) {} }
    const root = getRoot();
    const pagesEl = Array.prototype.slice.call(root.querySelectorAll('.pp-page'));
    const qrJpeg = global.THT_QR_DATA_URL ? await jpegOfImage(global.THT_QR_DATA_URL, 720) : null;
    const saved = root.getAttribute('style') || '';
    root.style.visibility = 'visible';
    const out = [];
    try {
      for (let i = 0; i < pagesEl.length; i++) {
        if (onProgress) onProgress(i + 1, pagesEl.length);
        const pe = pagesEl[i];
        const qrEl = pe.querySelector('.pp-qr');
        let qr = null;
        if (qrEl && qrJpeg) {
          const pr = pe.getBoundingClientRect(), qrr = qrEl.getBoundingClientRect();
          const pt = 72 / 96;
          qr = { x: (qrr.left - pr.left) * pt, y: 841.89 - (qrr.bottom - pr.top) * pt, w: qrr.width * pt, img: qrJpeg };
          qrEl.style.visibility = 'hidden';
        }
        const canvas = await global.html2canvas(pe, { scale: 2.5, backgroundColor: '#ffffff', logging: false, useCORS: true });
        if (qrEl) qrEl.style.visibility = '';
        const url = canvas.toDataURL('image/jpeg', 0.9);
        const pr = pe.getBoundingClientRect();
        out.push({ img: { bytes: dataUrlBytes(url), w: canvas.width, h: canvas.height }, hFrac: (pr.height * 72 / 96) / 841.89, qr: qr });
        canvas.width = canvas.height = 0;
      }
    } finally {
      root.setAttribute('style', saved);
      if (IS_IOS) clear();
    }
    return buildPdf(out);
  }

  global.THTPrint = { build: build, clear: clear, isIOS: IS_IOS, makePdf: makePdf };
})(window);
