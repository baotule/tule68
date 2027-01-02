/* Motion UI 5: 7 hiệu ứng chuẩn cho Giao diện E (Vở ô li × Bàn soạn đề) */
(function (root) {
  'use strict';
  const doc = document, html = doc.documentElement;
  const reduced = () => html.hasAttribute('data-still') || (root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches);

  // 1. Nét khoanh đỏ (ràng buộc) & gạch chân vàng (từ khóa hành động) tự vẽ
  const CONSTRAINT_RE = /(?:[01]\s*(?:≤|<=)\s*)?[nNmMkKsSaAbB|\|]{1,4}\s*(?:≤|<=|<)\s*(?:10\s*(?:\^\s*\d+|[⁰¹²³⁴⁵⁶⁷⁸⁹]+)|\d[\d\s.,]{2,})|\|[A-Za-z]\|\s*(?:≤|<=)\s*\d+/;
  const PHRASE_RE = /(tổng các số[^.,;:\n]{0,18}|đếm số[^.,;:\n]{0,20}|tính tổng[^.,;:\n]{0,18}|tìm giá trị lớn nhất|tìm giá trị nhỏ nhất|số lớn nhất|số nhỏ nhất|số nguyên tố|chia hết cho\s*[A-Za-z0-9]+)/i;

  function makeSvg(kind) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = doc.createElementNS(ns, 'svg');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('class', 'm5-kw-svg');
    svg.setAttribute('preserveAspectRatio', 'none');
    const path = doc.createElementNS(ns, 'path');
    if (kind === 'circle') {
      svg.setAttribute('viewBox', '0 0 100 40');
      path.setAttribute('d', 'M 14 7 C 38 1, 88 2, 96 19 C 100 34, 58 39, 18 35 C 2 32, 1 11, 24 6');
    } else {
      svg.setAttribute('viewBox', '0 0 100 12');
      path.setAttribute('d', 'M 2 9 Q 35 3, 68 7 T 98 6');
    }
    svg.appendChild(path);
    return svg;
  }

  function wrapMatch(node, match, kind) {
    const text = node.nodeValue;
    const idx = match.index;
    const hit = match[0];
    const frag = doc.createDocumentFragment();
    if (idx > 0) frag.appendChild(doc.createTextNode(text.slice(0, idx)));
    const span = doc.createElement('span');
    span.className = 'm5-kw ' + (kind === 'circle' ? 'm5-kw-circle' : 'm5-kw-under');
    span.textContent = hit;
    span.appendChild(makeSvg(kind));
    frag.appendChild(span);
    const rest = text.slice(idx + hit.length);
    if (rest) frag.appendChild(doc.createTextNode(rest));
    node.parentNode.replaceChild(frag, node);
  }

  function inkMarks(container) {
    if (!container) return;
    let circled = false, underlined = false;
    const skip = 'script, style, pre, code, svg, textarea, input, button, summary, .m5-kw';
    const walker = doc.createTreeWalker(container, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) {
      const n = walker.currentNode;
      if (!n.nodeValue || !n.nodeValue.trim()) continue;
      if (n.parentElement && n.parentElement.closest(skip)) continue;
      nodes.push(n);
    }
    for (const n of nodes) {
      if (!n.parentNode) continue;
      if (!circled) {
        const mc = CONSTRAINT_RE.exec(n.nodeValue);
        if (mc) {
          wrapMatch(n, mc, 'circle');
          circled = true;
          continue;
        }
      }
      if (!underlined) {
        const mp = PHRASE_RE.exec(n.nodeValue);
        if (mp) {
          wrapMatch(n, mp, 'under');
          underlined = true;
        }
      }
      if (circled && underlined) break;
    }
    if (!reduced() && (circled || underlined)) {
      container.classList.remove('m5-ink-play');
      void container.offsetWidth;
      container.classList.add('m5-ink-play');
    }
  }

  // 4. Lò xo mở cho <details> (Subtest, Ví dụ, Ghi chú)
  doc.addEventListener('toggle', function (ev) {
    const det = ev.target;
    if (!(det instanceof HTMLDetailsElement) || !det.open || reduced()) return;
    for (const ch of det.children) {
      if (ch.tagName === 'SUMMARY') continue;
      ch.classList.remove('m5-acc-open');
      void ch.offsetWidth;
      ch.classList.add('m5-acc-open');
    }
  }, true);

  // 6. Bánh xe chọn nhanh Lớp (giữ nguyên nhập tay tự do)
  const CLASSES = ['3/1', '3/2', '4/1', '4/3', '5/1', '5/2', '5/4'];
  function classWheel(inputEl) {
    if (!inputEl || inputEl.dataset.m5WheelReady) return;
    inputEl.dataset.m5WheelReady = '1';
    const labelEl = inputEl.closest('label');
    const host = labelEl ? labelEl.parentElement : inputEl.parentElement;
    if (!host) return;
    const wrap = doc.createElement('div');
    wrap.className = 'm5-wheel-wrap';
    const cap = doc.createElement('span');
    cap.className = 'm5-wheel-label';
    cap.textContent = 'Chọn nhanh lớp (hoặc tự gõ bên dưới)';
    const rail = doc.createElement('div');
    rail.className = 'm5-wheel';
    rail.setAttribute('role', 'group');
    rail.setAttribute('aria-label', 'Chọn nhanh lớp');
    const sync = () => {
      const val = (inputEl.value || '').trim();
      for (const b of rail.children) {
        b.setAttribute('aria-pressed', String(b.dataset.cls === val));
      }
    };
    CLASSES.forEach(cls => {
      const b = doc.createElement('button');
      b.type = 'button';
      b.className = 'm5-wheel-item';
      b.dataset.cls = cls;
      b.textContent = cls;
      b.setAttribute('aria-pressed', 'false');
      b.onclick = () => {
        inputEl.value = cls;
        inputEl.dispatchEvent(new Event('input', { bubbles: true }));
        sync();
      };
      rail.appendChild(b);
    });
    wrap.append(cap, rail);
    host.insertAdjacentElement('afterend', wrap);
    inputEl.addEventListener('input', sync);
    sync();
  }

  // 7a. Sắp xếp bảng xếp hạng bằng FLIP
  function flip(container, updateFn) {
    if (!container || typeof updateFn !== 'function') return;
    const first = new Map();
    container.querySelectorAll('[data-flip-id]').forEach(el => {
      first.set(el.dataset.flipId, el.getBoundingClientRect().top);
    });
    updateFn();
    if (reduced() || !first.size) return;
    container.querySelectorAll('[data-flip-id]').forEach(el => {
      const oldTop = first.get(el.dataset.flipId);
      if (oldTop === undefined) return;
      const dy = oldTop - el.getBoundingClientRect().top;
      if (Math.abs(dy) < 1) return;
      el.style.transition = 'none';
      el.style.transform = 'translateY(' + dy + 'px)';
      requestAnimationFrame(() => {
        el.style.transition = 'transform 300ms cubic-bezier(0.22, 1, 0.36, 1)';
        el.style.transform = 'translateY(0)';
      });
    });
  }

  // 7b. Pháo giấy giới hạn <= 24 hạt — chỉ bắn khi đạt 100% test thật
  let confettiLayer = null;
  function confetti(originEl) {
    if (reduced() || doc.hidden) return;
    if (!confettiLayer || !confettiLayer.isConnected) {
      confettiLayer = doc.createElement('div');
      confettiLayer.className = 'm5-confetti-layer';
      confettiLayer.setAttribute('aria-hidden', 'true');
      doc.body.appendChild(confettiLayer);
    }
    const rect = originEl && originEl.getBoundingClientRect ? originEl.getBoundingClientRect() : { left: root.innerWidth / 2, top: root.innerHeight / 2, width: 0, height: 0 };
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const colors = ['#19449e', '#c9860e', '#0e8e6c', '#c63147', '#2659bf'];
    const count = 20;
    for (let i = 0; i < count; i++) {
      const dot = doc.createElement('span');
      dot.className = 'm5-conf-dot';
      const ang = (Math.PI * 2 * i) / count + (i % 3) * 0.08;
      const dist = 56 + (i % 4) * 24;
      dot.style.left = cx + 'px';
      dot.style.top = cy + 'px';
      dot.style.backgroundColor = colors[i % colors.length];
      dot.style.setProperty('--dx', Math.round(Math.cos(ang) * dist) + 'px');
      dot.style.setProperty('--dy', Math.round(Math.sin(ang) * dist - 32) + 'px');
      dot.style.setProperty('--rot', ((i % 2 ? 1 : -1) * (120 + i * 11)) + 'deg');
      confettiLayer.appendChild(dot);
      setTimeout(() => dot.remove(), 950);
    }
  }

  root.Motion5 = Object.freeze({ inkMarks, classWheel, flip, confetti });
})(window);
