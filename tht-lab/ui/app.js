/*
 * Xưởng Gỡ Lỗi — Điều phối giao diện Giai đoạn 2 (Visual+ Signal · Motion UI 12.3).
 * Tách biệt hoàn toàn khỏi lõi thực thi (PythonVM, ScratchVM), dữ liệu (Cases) và bộ kiểm (Verifier).
 */
(function () {
  'use strict';

  const { Cases, Verifier, ScratchVM, Covers, Visualizers } = window.ThtLab;
  const $ = (s) => document.querySelector(s);
  const all = (s) => [...document.querySelectorAll(s)];
  const root = document.documentElement;
  const VALID_IDS = new Set(Cases.map((c) => c.id));

  /* Đọc/ghi localStorage có tương thích ngược với M0.2 (debuglab-v1:*) trên cùng origin, không tạo dữ liệu giả */
  const store = {
    getRaw(prefix, k) {
      try {
        const raw = localStorage.getItem(prefix + k);
        return raw === null ? undefined : JSON.parse(raw);
      } catch {
        return undefined;
      }
    },
    get(k, fallback) {
      const v1 = this.getRaw('thtlab-v1:', k);
      if (v1 !== undefined) return v1;
      const legacy = this.getRaw('debuglab-v1:', k);
      return legacy !== undefined ? legacy : fallback;
    },
    loadSolved() {
      const merged = {};
      const legacy = this.getRaw('debuglab-v1:', 'solved');
      const current = this.getRaw('thtlab-v1:', 'solved');
      [legacy, current].forEach((src) => {
        if (src && typeof src === 'object' && !Array.isArray(src)) {
          Object.keys(src).forEach((id) => {
            if (VALID_IDS.has(id) && src[id] === true) {
              merged[id] = true;
            }
          });
        }
      });
      return merged;
    },
    set(k, v) {
      try {
        localStorage.setItem('thtlab-v1:' + k, JSON.stringify(v));
      } catch {
        // Ignore storage quota errors in private mode
      }
    }
  };

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = (v) => (Array.isArray(v) ? v.join(' · ') : String(v));
  const fmtOut = (r) => {
    if (!r || !r.ok) return 'Lỗi';
    if (r.extraLines && Array.isArray(r.stdout)) return `${r.stdout.join(' | ')} (thừa dòng)`;
    return String(r.out);
  };
  const icon = (name) => `<svg aria-hidden="true"><use href="#i-${name}"/></svg>`;

  /* Trạng thái ứng dụng */
  let progress = store.loadSolved();
  let notes = store.get('notes', {});
  let theme = store.get('theme', 'petrol');
  let mode = store.get('mode', 'auto');
  let manualReduce = Boolean(store.get('reduce', false));

  let kind = 'all';
  let page = 0;
  let catalogY = 0;
  let lastCard = '';

  let caseId = 'SC01';
  let currentProgram = null; // string (Python) hoặc blocks AST (Scratch)
  let selectedBlockId = null; // khối Scratch người học tự chọn (KHÔNG fallback về đáp án)
  let suspectPickedLine = -1;
  let foundSuspects = new Set(); // hỗ trợ đánh dấu nhiều vị trí nghi sai cho bài Boss 2 lỗi
  let openedBugHints = new Set();
  let prevBugFixedMap = {};
  let predictedDone = false;
  let locatedDone = false;
  let editedDone = false;

  let fixture = 0;
  let customRunActive = false;
  let lastCustomRaw = '';
  let runResult = null;
  let stepIdx = 0;
  let timer = null;
  let playing = false;
  let hintTier = 0;
  let verifySummary = null;
  let previousVars = {};

  const mediaReduce = matchMedia('(prefers-reduced-motion: reduce)');
  const mediaDark = matchMedia('(prefers-color-scheme: dark)');

  if (!['petrol', 'fern', 'copper'].includes(theme)) theme = 'petrol';
  if (!['auto', 'light', 'dark'].includes(mode)) mode = 'auto';

  function applyAppearance() {
    root.dataset.theme = theme;
    root.dataset.mode = mode === 'auto' ? (mediaDark.matches ? 'dark' : 'light') : mode;
    const isReduced = manualReduce || mediaReduce.matches;
    root.dataset.reduce = isReduced ? 'yes' : 'no';

    const modeLabels = { auto: 'Giao diện tự động', light: 'Giao diện sáng', dark: 'Giao diện tối' };
    $('#mode').setAttribute('aria-label', modeLabels[mode]);
    $('#mode').title = modeLabels[mode];

    all('[data-theme-choice]').forEach((b) =>
      b.setAttribute('aria-pressed', String(b.dataset.themeChoice === theme))
    );
    $('#reduce').setAttribute('aria-pressed', String(manualReduce));
    $('#reduceState').textContent = manualReduce ? 'Bật' : 'Tắt';
  }

  applyAppearance();

  /* Header controls: chủ đề, sáng/tối/tự động, giảm chuyển động */
  $('#palette').addEventListener('click', () => {
    const willOpen = $('#settings').hidden;
    $('#settings').hidden = !willOpen;
    $('#palette').setAttribute('aria-expanded', String(willOpen));
  });

  all('[data-theme-choice]').forEach((btn) => {
    btn.addEventListener('click', () => {
      theme = btn.dataset.themeChoice;
      store.set('theme', theme);
      applyAppearance();
    });
  });

  $('#mode').addEventListener('click', () => {
    const order = ['auto', 'light', 'dark'];
    mode = order[(order.indexOf(mode) + 1) % order.length];
    store.set('mode', mode);
    applyAppearance();
    if (root.dataset.reduce !== 'yes') {
      $('#mode').classList.add('spin');
      setTimeout(() => $('#mode').classList.remove('spin'), 380);
    }
  });

  $('#reduce').addEventListener('click', () => {
    manualReduce = !manualReduce;
    store.set('reduce', manualReduce);
    applyAppearance();
  });

  mediaReduce.addEventListener('change', applyAppearance);
  mediaDark.addEventListener('change', applyAppearance);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!$('#settings').hidden) {
        $('#settings').hidden = true;
        $('#palette').setAttribute('aria-expanded', 'false');
        $('#palette').focus();
      } else if (playing) {
        stopPlayback();
      }
    }
  });

  document.addEventListener('click', (e) => {
    if (!$('#settings').hidden && !$('#settings').contains(e.target) && !$('#palette').contains(e.target)) {
      $('#settings').hidden = true;
      $('#palette').setAttribute('aria-expanded', 'false');
    }
  });

  /* Thanh tiến độ cuộn & nút về đầu trang */
  function onScroll() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    $('#scrollBar').style.transform = `scaleX(${ratio})`;
    $('#toTop').hidden = window.scrollY < 520;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  $('#toTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: root.dataset.reduce === 'yes' ? 'instant' : 'smooth' });
  });

  /* Ripple chạm cho nút chính màn chào */
  function attachRipple(btn) {
    btn.addEventListener('pointerdown', (e) => {
      if (root.dataset.reduce === 'yes') return;
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const wave = document.createElement('span');
      wave.className = 'ripple';
      wave.style.width = wave.style.height = size + 'px';
      wave.style.left = e.clientX - rect.left - size / 2 + 'px';
      wave.style.top = e.clientY - rect.top - size / 2 + 'px';
      btn.appendChild(wave);
      setTimeout(() => wave.remove(), 580);
    });
  }
  attachRipple($('#enter'));

  /* Khởi tạo ma trận hạt trạng thái biến hình (Orb) */
  (function buildOrbParticles() {
    const dots = [];
    for (let y = 0; y < 7; y++) {
      for (let x = 0; x < 7; x++) {
        if ((x - 3) ** 2 + (y - 3) ** 2 > 11) continue;
        const r = (2.7 + ((x + y) % 3) * 0.4).toFixed(1);
        const delay = ((x + y) * 0.06).toFixed(2);
        dots.push(`<circle cx="${17 + x * 11}" cy="${17 + y * 11}" r="${r}" style="--j:${delay}s"/>`);
      }
    }
    $('#orbDots').innerHTML = dots.join('');
  })();

  function setStatus(state, text, sub) {
    $('#status').dataset.state = state;
    $('#statusText').textContent = text;
    $('#statusSub').textContent = sub;
  }

  function currentCase() {
    return Verifier.getCaseById(caseId);
  }

  function updateProgressChip() {
    const solvedCount = Cases.filter((c) => progress[c.id] === true).length;
    $('#doneCount').textContent = `${solvedCount}/${Cases.length}`;
    $('#doneBar').style.transform = `scaleX(${Cases.length ? solvedCount / Cases.length : 0})`;
  }

  function renderSavedBadge() {
    const badge = $('#savedBadge');
    if (progress[caseId] === true) {
      badge.hidden = false;
      badge.innerHTML = `${icon('check')}<span>Đã đạt trước đây</span>`;
    } else {
      badge.hidden = true;
      badge.innerHTML = '';
    }
  }

  /* =====================================================================
     MÀN 2: KHO BÀI — 10 bài/trang (4-4-2 kho riêng; 5+5 = 2-2-1 mục Tất cả)
     ===================================================================== */
  const LEVELS = ['Dễ', 'Trung bình', 'Nâng cao'];
  const LEVEL_KEYS = ['easy', 'medium', 'hard'];
  const LEVEL_SUBS = ['Khởi động quan sát', 'Tìm quy luật lỗi', 'Thử thách kỹ sư'];
  const GROUPS = ['all', 'Scratch', 'Python'];

  function syncLanguageIndicator() {
    const rail = $('#kindFilter');
    const ind = $('#languageIndicator');
    if (!rail || !ind) return;
    const idx = Math.max(0, GROUPS.indexOf(kind));
    rail.style.setProperty('--index', idx);
    const activeBtn = rail.querySelector(`[data-kind="${kind}"]`);
    if (activeBtn && rail.offsetWidth > 0 && activeBtn.offsetWidth > 0) {
      const padLeft = parseFloat(getComputedStyle(rail).paddingLeft) || 6;
      ind.style.width = activeBtn.offsetWidth + 'px';
      ind.style.transform = `translateX(${activeBtn.offsetLeft - padLeft}px)`;
    }
  }
  window.addEventListener('resize', () => {
    if (!$('#catalogView').hidden) syncLanguageIndicator();
  });

  const pageCache = new Map();
  function buildPages(selectedKind) {
    if (pageCache.has(selectedKind)) return pageCache.get(selectedKind);
    const quota = selectedKind === 'all' ? [2, 2, 1] : [4, 4, 2];
    const langs = selectedKind === 'all' ? ['Scratch', 'Python'] : [selectedKind];
    const pageCount = Math.max(
      1,
      ...langs.flatMap((lang) =>
        LEVELS.map((lv, j) => Math.ceil(Cases.filter((c) => c.kind === lang && c.level === lv).length / quota[j]))
      )
    );
    const result = Array.from({ length: pageCount }, (_, p) =>
      LEVELS.map((lv, j) => {
        const lists = langs.map((lang) =>
          Cases.filter((c) => c.kind === lang && c.level === lv).slice(p * quota[j], (p + 1) * quota[j])
        );
        const out = [];
        for (let i = 0; i < quota[j]; i++) {
          lists.forEach((list) => {
            if (list[i]) out.push(list[i]);
          });
        }
        return out;
      })
    );
    pageCache.set(selectedKind, result);
    return result;
  }

  function renderCatalog(direction = 0) {
    const pages = buildPages(kind);
    page = Math.min(Math.max(0, page), pages.length - 1);
    const rows = pages[page];
    const items = rows.flat();

    const countOf = (k) => (k === 'all' ? Cases.length : Cases.filter((c) => c.kind === k).length);
    GROUPS.forEach((k) => {
      $('#count-' + k).textContent = countOf(k) + ' bài';
    });
    all('[data-lcount]').forEach((el) => {
      el.textContent = countOf(el.dataset.lcount) + ' hồ sơ';
    });

    all('[data-kind]').forEach((btn) => btn.setAttribute('aria-pressed', String(btn.dataset.kind === kind)));
    syncLanguageIndicator();

    const scCount = items.filter((c) => c.kind === 'Scratch').length;
    const pyCount = items.filter((c) => c.kind === 'Python').length;
    $('#mixInfo').textContent =
      kind === 'all'
        ? `Trang ${page + 1}: ${scCount} Scratch · ${pyCount} Python  |  Mỗi kho 2 Dễ · 2 Trung bình · 1 Nâng cao`
        : `Kho ${kind}: ${rows[0].length} Dễ · ${rows[1].length} Trung bình · ${rows[2].length} Nâng cao`;

    let enterIndex = 0;
    $('#caseGrid').innerHTML = rows
      .map(
        (row, j) => `<section class="catalog-row ${LEVEL_KEYS[j]}" data-level="${LEVELS[j]}">
          <div class="row-head">
            <span class="row-index">0${j + 1}</span>
            <div>
              <h2>${LEVELS[j]}</h2>
              <small>${LEVEL_SUBS[j]}</small>
            </div>
            <span class="row-count">${row.length} hồ sơ</span>
          </div>
          <div class="card-grid">
            ${row
              .map((c) => {
                const isDone = progress[c.id] === true;
                const langIcon = c.kind === 'Scratch' ? 'blocks' : 'code';
                return `<button type="button" class="case-tile" data-case="${c.id}" data-kind-card="${c.kind}" style="--enter:${enterIndex++}" aria-label="${esc(c.id + ' ' + c.title + ' · ' + c.kind + ' · ' + c.level + (isDone ? ' · Đã kiểm chứng' : ''))}">
                  <div class="tile-cover">
                    <span class="tile-id">${c.id}</span>
                    <span class="tile-language">${icon(langIcon)}${c.kind}</span>
                    ${Covers.art(c.id)}
                  </div>
                  <div class="tile-content">
                    <h3>${esc(c.title)}</h3>
                    <div class="tile-bottom">
                      <span>${c.level}${c.multiBug ? '<em class="tile-multi">2 lỗi</em>' : ''}</span>
                      <b class="tile-status ${isDone ? 'done' : ''}">${isDone ? icon('check') + 'Đã kiểm chứng' : 'Tìm lỗi'}</b>
                    </div>
                  </div>
                </button>`;
              })
              .join('')}
          </div>
        </section>`
      )
      .join('');

    const grid = $('#caseGrid');
    grid.classList.remove('grid-slide');
    void grid.offsetWidth;
    if (direction) {
      grid.style.setProperty('--slide', direction > 0 ? '24px' : '-24px');
      grid.classList.add('grid-slide');
    }

    all('[data-case]').forEach((btn) => {
      btn.addEventListener('click', () => {
        catalogY = window.scrollY;
        lastCard = btn.dataset.case;
        openCase(btn.dataset.case);
      });
    });

    $('#pageInfo').textContent = `Trang ${page + 1}/${pages.length}`;
    $('#pageRange').textContent = `${items.length} bài trên trang · Tổng ${countOf(kind)} hồ sơ`;
    $('#pageNumbers').innerHTML = pages
      .map(
        (_, n) =>
          `<button type="button" data-page="${n}" ${n === page ? 'aria-current="page"' : ''}>${n + 1}</button>`
      )
      .join('');
    $('#pagePrevious').disabled = page === 0;
    $('#pageFollowing').disabled = page === pages.length - 1;

    all('[data-page]').forEach((btn) => btn.addEventListener('click', () => goPage(Number(btn.dataset.page))));
    const activePageBtn = $('#pageNumbers [aria-current="page"]');
    if (activePageBtn && $('#pageNumbers').scrollWidth > $('#pageNumbers').clientWidth) {
      const box = $('#pageNumbers');
      box.scrollLeft = Math.max(0, activePageBtn.offsetLeft - box.clientWidth / 2 + activePageBtn.clientWidth / 2);
    }
    updateProgressChip();
  }

  function goPage(nextPage) {
    const pages = buildPages(kind);
    if (nextPage === page || nextPage < 0 || nextPage >= pages.length) return;
    const dir = nextPage > page ? 1 : -1;
    page = nextPage;
    renderCatalog(dir);
    $('#caseGrid').scrollIntoView({ block: 'start', behavior: root.dataset.reduce === 'yes' ? 'instant' : 'smooth' });
  }

  $('#pagePrevious').addEventListener('click', () => goPage(page - 1));
  $('#pageFollowing').addEventListener('click', () => goPage(page + 1));

  all('[data-kind]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextKind = btn.dataset.kind;
      if (nextKind === kind) return;
      const dir = GROUPS.indexOf(nextKind) > GROUPS.indexOf(kind) ? 1 : -1;
      kind = nextKind;
      page = 0;
      renderCatalog(dir);
    });
  });

  function enterCatalog(initialKind = 'all') {
    stopPlayback();
    kind = initialKind;
    page = 0;
    catalogY = 0;
    $('#welcome').hidden = true;
    $('#lab').hidden = true;
    $('#catalogView').hidden = false;
    renderCatalog(1);
    requestAnimationFrame(syncLanguageIndicator);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  $('#enter').addEventListener('click', () => enterCatalog('all'));
  all('[data-start]').forEach((btn) => btn.addEventListener('click', () => enterCatalog(btn.dataset.start)));

  $('#home').addEventListener('click', () => {
    stopPlayback();
    $('#lab').hidden = true;
    $('#catalogView').hidden = true;
    $('#welcome').hidden = false;
    window.scrollTo({ top: 0, behavior: 'instant' });
  });

  /* =====================================================================
     MÀN 3: PHÒNG GỠ LỖI
     ===================================================================== */
  function openCase(nextId) {
    stopPlayback();
    $('#catalogView').hidden = true;
    $('#lab').hidden = false;
    loadCase(nextId);
    window.scrollTo({ top: 0, behavior: 'instant' });

    const pages = buildPages(kind);
    const list = pages[page].flat();
    $('#nextCase').disabled = list.findIndex((c) => c.id === caseId) === list.length - 1 && page === pages.length - 1;
  }

  $('#backCatalog').addEventListener('click', () => {
    stopPlayback();
    $('#lab').hidden = true;
    $('#catalogView').hidden = false;
    renderCatalog(0);
    requestAnimationFrame(() => {
      syncLanguageIndicator();
      window.scrollTo({ top: catalogY, behavior: 'instant' });
      const card = $(`[data-case="${lastCard}"]`);
      if (card) card.focus({ preventScroll: true });
    });
  });

  $('#nextCase').addEventListener('click', () => {
    const pages = buildPages(kind);
    const list = pages[page].flat();
    const curIdx = list.findIndex((c) => c.id === caseId);
    let nextObj = list[curIdx + 1];
    if (!nextObj && page + 1 < pages.length) {
      page++;
      nextObj = pages[page].flat()[0];
      catalogY = 0;
    }
    if (nextObj) {
      lastCard = nextObj.id;
      openCase(nextObj.id);
    }
  });

  /* Phân biệt tiến độ cũ (renderSavedBadge) với trạng thái mã đang chạy (labSteps bước 4) */
  function updateStepBadges() {
    const steps = {
      predict: predictedDone,
      locate: locatedDone,
      edit: editedDone,
      verify: Boolean(verifySummary && verifySummary.allPass)
    };
    all('#labSteps li').forEach((li) => {
      li.classList.toggle('done', Boolean(steps[li.dataset.step]));
    });
    renderSavedBadge();
  }

  function loadCase(nextId) {
    stopPlayback();
    caseId = nextId;
    const c = currentCase();
    currentProgram = Verifier.getStarterProgram(c);
    selectedBlockId = null;
    suspectPickedLine = -1;
    foundSuspects = new Set();
    openedBugHints = new Set();
    prevBugFixedMap = {};
    predictedDone = false;
    locatedDone = false;
    editedDone = false;
    fixture = 0;
    customRunActive = false;
    lastCustomRaw = '';
    verifySummary = null;
    hintTier = 0;

    $('#benchName').textContent = `${c.id} · ${c.kind} · ${c.level}${c.multiBug ? ' · 2 lỗi' : ''}`;
    $('#caseId').textContent = c.id;
    $('#caseKindTag').innerHTML = `${icon(c.kind === 'Scratch' ? 'blocks' : 'code')}<span>${c.kind}</span>`;
    $('#level').textContent = c.level;
    $('#multiBugTag').hidden = !c.multiBug;
    $('#caseTitle').textContent = c.title;
    $('#caseDesc').textContent = c.multiBug
      ? 'Chương trình có hai lỗi độc lập. Hãy quan sát dữ kiện, dự đoán kết quả, tự chọn từng chỗ nghi sai rồi kiểm chứng.'
      : c.desc;
    $('#goal').textContent = c.goal;
    $('#langTag').textContent = c.kind === 'Scratch' ? 'MÔ PHỎNG KHỐI SCRATCH' : 'PYTHON TIỂU HỌC';
    $('#editorNote').textContent =
      c.kind === 'Scratch'
        ? c.orderBug
          ? 'Bước 2: Chọn một khối nghi sai rồi dùng nút Đưa lên ↑ / Đưa xuống ↓ (hoặc thay linh kiện) để sửa trình tự.'
          : c.multiBug
          ? 'Bước 2 (Bài 2 lỗi): Chọn lần lượt từng khối nghi sai rồi lắp linh kiện thay thế cho cả hai vị trí lỗi.'
          : 'Bước 2: Chọn một khối cụ thể nghi sai rồi bấm hoặc kéo thả linh kiện từ khay để thay thế.'
        : c.multiBug
        ? 'Bước 2 (Bài 2 lỗi): Đánh dấu cả 2 dòng nghi sai ở khung trên, sau đó sửa đủ cả hai lỗi trong khung Python bên dưới.'
        : 'Bước 2: Bấm dòng nghi sai ở khung trên, sau đó sửa trực tiếp mã Python nhiều dòng bên dưới.';

    $('#suspectBanner').className = 'suspect-banner';
    $('#suspectText').textContent = c.multiBug
      ? 'Bài có 2 lỗi độc lập — bấm vào từng dòng/khối em nghi sai để đánh dấu (0/2).'
      : 'Bấm vào dòng hoặc khối em nghi đang gây lỗi để đánh dấu.';

    renderPrediction(c);

    $('#pythonWorkspace').hidden = c.kind !== 'Python';
    $('#scratchWorkspace').hidden = c.kind !== 'Scratch';

    if (c.kind === 'Python') {
      $('#pyTextarea').value = currentProgram;
      $('#pyError').hidden = true;
      $('#pyDirtyHint').hidden = true;
      renderPythonGuidedOptions(c);
    } else {
      $('#scratchNotice').hidden = true;
      $('#scratchStack').classList.remove('need-pick');
      $('#scratchMoveBar').classList.toggle('order-focus', Boolean(c.orderBug));
      renderScratchPalette(c);
    }

    $('#hintList').hidden = true;
    $('#hintList').innerHTML = '';
    $('#hintBtn').disabled = false;
    $('#hintBtnLabel').textContent = `Mở gợi ý (Tầng 1/${c.hints.length})`;

    $('#customHint').textContent = c.inputSpec.hint;
    $('#customLabel').textContent = c.inputSpec.label;
    $('#customInput').placeholder = c.inputSpec.placeholder;
    $('#customInput').value = '';
    $('#customFeedback').hidden = true;

    $('#explainText').textContent = c.why;
    $('#reasonBox').hidden = true;
    $('#counterexampleBox').hidden = true;
    $('#studentNote').value = notes[c.id] || '';
    renderReasonChoices(c);

    updateStepBadges();
    executeCurrent(true);
    renderMultiBugPanel(c, null);

    const bench = $('.bench');
    bench.classList.remove('arrive');
    void bench.offsetWidth;
    bench.classList.add('arrive');
  }

  /* Bảng trạng thái đa lỗi (Motion UI 12.3) — chỉ hiện với 16 bài Boss 2 lỗi */
  function renderMultiBugPanel(c, bugStatus) {
    const panel = $('#multiBugPanel');
    if (!c.multiBug || !Array.isArray(c.bugs)) {
      panel.hidden = true;
      return;
    }
    panel.hidden = false;

    const status = bugStatus || Verifier.inspectBugs(c, currentProgram, verifySummary);
    const fixedCount = status.fixedCount || 0;
    const total = status.total || c.bugs.length;

    $('#multiBugBadge').textContent = `${fixedCount}/${total} lỗi đã sửa`;
    $('#multiBugBar').style.transform = `scaleX(${total ? fixedCount / total : 0})`;

    const newFixedMap = {};
    $('#multiBugList').innerHTML = status.items
      .map((it) => {
        newFixedMap[it.id] = it.fixed;
        const justFixed = it.fixed && prevBugFixedMap[it.id] === false;
        const hintOpen = openedBugHints.has(it.id);
        const reveal = it.fixed || foundSuspects.has(it.target) || hintOpen;
        const label = reveal ? it.label : 'Lỗi ' + it.id + ' · Chưa xác định vị trí';
        const firstTestIdx = Array.isArray(it.catchTests) && it.catchTests.length ? it.catchTests[0] : 0;
        const cls = ['bug-card', it.fixed ? 'fixed' : 'pending'];
        if (justFixed) cls.push('just-fixed');
        return `<div class="${cls.join(' ')}" data-bug-card="${esc(it.id)}">
          <div class="bug-card-top">
            <span class="bug-card-name">${esc(label)}</span>
            <span class="bug-chip-state">${
              it.fixed
                ? '<svg class="bug-tick" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5 8.2 14.5 16 6"/></svg>Đã sửa'
                : 'Cần sửa'
            }</span>
          </div>
          <div class="bug-card-actions">
            <button type="button" class="mini-btn" data-bug-test="${firstTestIdx}">Mở Ca ${firstTestIdx + 1} bắt lỗi</button>
            <button type="button" class="mini-btn" data-bug-hint="${esc(it.id)}" aria-expanded="${hintOpen}">${hintOpen ? 'Ẩn gợi ý' : 'Gợi ý lỗi ' + esc(it.id)}</button>
          </div>
          <p class="bug-card-hint" ${hintOpen ? '' : 'hidden'}>${esc(it.hint)}</p>
        </div>`;
      })
      .join('');

    prevBugFixedMap = newFixedMap;

    all('[data-bug-test]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const changed = syncPythonFromEditor();
        fixture = Number(btn.dataset.bugTest);
        executeCurrent(changed, null, false);
      });
    });

    all('[data-bug-hint]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const bid = btn.dataset.bugHint;
        if (openedBugHints.has(bid)) openedBugHints.delete(bid);
        else openedBugHints.add(bid);
        renderMultiBugPanel(c, verifySummary ? verifySummary.bugStatus : null);
      });
    });
  }

  /* Bước 1: Dự đoán trước khi chạy */
  function renderPrediction(c) {
    $('#predictBody').hidden = false;
    $('#togglePredict').setAttribute('aria-expanded', 'true');
    $('#togglePredict').textContent = 'Thu gọn';
    const guide = $('#bossPredictGuide');
    guide.hidden = !c.multiBug;
    guide.open = false;
    $('#bossGuideFeedback').hidden = true;
    let prediction = c.prediction;
    if (c.multiBug) {
      // Chặng tự dò luôn hỏi về chương trình gốc; tình huống chi tiết của An
      // (có vị trí lỗi/cách sửa) chỉ xuất hiện khi học sinh chủ động mở.
      const starter = Verifier.getStarterProgram(c);
      const initial = Verifier.verifyAll(c, starter);
      const failing = initial.counterexample;
      if (failing) {
        fixture = failing.fixtureIndex;
        const actual = fmtOut(failing), wanted = fmt(failing.expected);
        const choices = Number(c.id.slice(2)) % 2 ? [actual, wanted] : [wanted, actual];
        prediction = {
          question: `Với dữ liệu Ca ${fixture + 1}: ${fmt(failing.input)}, em dự đoán chương trình gốc sẽ cho kết quả nào?`,
          choices, correctChoice: choices.indexOf(actual),
          explain: 'Hãy chạy từng bước và đối chiếu giá trị trước khi chọn vị trí nghi sai.'
        };
      }
      $('#bossGuideContext').textContent = c.desc;
      $('#bossGuideQuestion').textContent = c.prediction.question;
      $('#bossGuideChoices').innerHTML = c.prediction.choices.map((label, idx) => `<button type="button" data-boss-guide-choice="${idx}">${esc(label)}</button>`).join('');
      all('[data-boss-guide-choice]').forEach(btn => btn.addEventListener('click', () => {
        const picked = Number(btn.dataset.bossGuideChoice);
        all('[data-boss-guide-choice]').forEach(b => {
          const idx = Number(b.dataset.bossGuideChoice);
          b.dataset.picked = String(idx === picked);
          b.dataset.correct = String(idx === c.prediction.correctChoice);
        });
        $('#bossGuideFeedback').hidden = false;
        $('#bossGuideFeedback').textContent = (picked === c.prediction.correctChoice ? 'Dự đoán đúng! ' : 'Cùng đối chiếu nhé! ') + c.prediction.explain;
      }));
    }
    $('#predictQuestion').textContent = prediction.question;
    $('#predictFeedback').hidden = true;

    $('#predictChoices').innerHTML = prediction.choices
      .map((label, idx) => `<button type="button" data-pred="${idx}">${esc(label)}</button>`)
      .join('');

    all('[data-pred]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const picked = Number(btn.dataset.pred);
        predictedDone = true;
        updateStepBadges();
        all('[data-pred]').forEach((b) => {
          const idx = Number(b.dataset.pred);
          b.dataset.picked = String(idx === picked);
          b.dataset.correct = String(idx === prediction.correctChoice);
        });
        const isRight = picked === prediction.correctChoice;
        $('#predictFeedback').hidden = false;
        $('#predictFeedback').textContent =
          (isRight ? 'Dự đoán rất chuẩn! ' : 'Thú vị đấy! Bấm Chạy để kiểm tra ngay: ') + prediction.explain;
      });
    });
  }

  $('#togglePredict').addEventListener('click', () => {
    const willHide = !$('#predictBody').hidden;
    $('#predictBody').hidden = willHide;
    $('#togglePredict').setAttribute('aria-expanded', String(!willHide));
    $('#togglePredict').textContent = willHide ? 'Mở dự đoán' : 'Thu gọn';
  });

  /* Bước 2: Đánh dấu dòng/khối nghi sai (hỗ trợ cả đơn lỗi 20 bài cũ và 2 lỗi Boss) */
  function pickSuspect(lineIdx, blockId = null) {
    const c = currentCase();
    suspectPickedLine = lineIdx;
    if (blockId) {
      selectedBlockId = blockId;
      $('#scratchNotice').hidden = true;
      $('#scratchStack').classList.remove('need-pick');
    }

    const targets = Verifier.getSuspectTargets(c);
    const key = c.kind === 'Python' ? lineIdx : blockId;
    const isRightTarget = targets.includes(key);

    if (isRightTarget) {
      foundSuspects.add(key);
      if (foundSuspects.size >= targets.length) {
        locatedDone = true;
        updateStepBadges();
        $('#suspectBanner').className = 'suspect-banner found';
        $('#suspectText').textContent = c.multiBug
          ? `Đã phát hiện đủ ${targets.length}/${targets.length} vị trí nghi sai! ${c.lineNote}`
          : c.kind === 'Scratch'
          ? `Đã chọn khối #${lineIdx + 1} — đúng vùng cần kiểm tra! ${c.lineNote}`
          : `Đã đánh dấu dòng ${lineIdx + 1} — đúng vùng cần kiểm tra! ${c.lineNote}`;
      } else {
        $('#suspectBanner').className = 'suspect-banner found';
        $('#suspectText').textContent = `Đúng vị trí thứ ${foundSuspects.size}/${targets.length}! Còn ${targets.length - foundSuspects.size} vị trí lỗi nữa cần tìm.`;
      }
    } else {
      $('#suspectBanner').className = 'suspect-banner';
      $('#suspectText').textContent =
        c.kind === 'Scratch'
          ? `Đang chọn khối #${lineIdx + 1}. Em có thể chạy thử để kiểm tra xem khối này hay khối khác đang làm lệch kết quả.`
          : `Đang đánh dấu dòng ${lineIdx + 1}. Em hãy chạy từng bước và để ý dòng thay đổi kết quả nhé!`;
    }

    if (c.kind === 'Python') renderPythonTraceCode();
    else renderScratchStack();
    if (c.multiBug) renderMultiBugPanel(c, verifySummary ? verifySummary.bugStatus : null);
  }

  /* ======================== KHU PYTHON (ĐỒNG BỘ MÃ + KHÔNG BẪY TAB) ======================== */
  function syncPythonFromEditor() {
    const c = currentCase();
    if (c.kind !== 'Python') return false;
    const raw = $('#pyTextarea').value;
    const changed = raw !== currentProgram;
    if (changed) {
      currentProgram = raw;
      editedDone = true;
      updateStepBadges();
    }
    $('#pyDirtyHint').hidden = true;
    return changed;
  }

  function renderPythonTraceCode() {
    const lines = String(currentProgram || '').split('\n');
    const activeLine = runResult && runResult.trace[stepIdx] ? runResult.trace[stepIdx].line : -1;
    const errLine = runResult && !runResult.ok ? runResult.errorLine : -1;

    $('#codeTrace').innerHTML = lines
      .map((lineText, idx) => {
        const cls = ['code-line'];
        const isPicked = idx === suspectPickedLine || foundSuspects.has(idx);
        if (isPicked) cls.push('suspect');
        if (idx === activeLine) cls.push('active');
        if (idx === errLine) cls.push('error-highlight');
        const flag = isPicked ? '<span class="line-flag">Nghi sai</span>' : '';
        return `<button type="button" role="listitem" class="${cls.join(' ')}" data-py-line="${idx}" ${idx === activeLine ? 'aria-current="step"' : ''}>
          <span class="lineno">${idx + 1}</span>
          <code>${esc(lineText || ' ')}</code>
          ${flag}
        </button>`;
      })
      .join('');

    all('[data-py-line]').forEach((btn) => {
      btn.addEventListener('click', () => pickSuspect(Number(btn.dataset.pyLine)));
    });
  }

  function renderPythonGuidedOptions(c) {
    $('#pyGuidedBox').open = false;
    const sum = $('#pyGuidedSummary');
    if (sum) {
      sum.textContent = c.multiBug
        ? 'Trợ giúp so sánh (thử mã gốc, sửa thiếu 1 lỗi, sửa đủ 2 lỗi)'
        : `Trợ giúp sửa nhanh (thử ${c.guidedOpts.length} phương án mẫu)`;
    }
    $('#pyGuidedOptions').innerHTML = c.guidedOpts
      .map((opt, idx) => `<button type="button" data-py-guided="${idx}">${c.multiBug ? esc(opt) : `Mẫu ${idx + 1}: ${esc(opt)}`}</button>`)
      .join('');

    all('[data-py-guided]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const optIdx = Number(btn.dataset.pyGuided);
        currentProgram = Verifier.getGuidedProgram(c, optIdx);
        $('#pyTextarea').value = currentProgram;
        $('#pyDirtyHint').hidden = true;
        editedDone = true;
        updateStepBadges();
        executeCurrent(true);
        renderMultiBugPanel(c, null);
        setStatus('ready', 'Đã nạp mã mẫu', 'Bấm Chạy hoặc Kiểm thử tất cả');
      });
    });
  }

  /* Chỉnh thụt lề dòng hiện tại/vùng chọn mà không bẫy Tab/Shift+Tab */
  function adjustIndent(deltaSpaces) {
    const ta = $('#pyTextarea');
    const val = ta.value;
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    const lineStart = val.lastIndexOf('\n', start - 1) + 1;
    const blockEndIdx = val.indexOf('\n', end);
    const lineEnd = blockEndIdx === -1 ? val.length : blockEndIdx;
    const selectedBlock = val.slice(lineStart, lineEnd);
    const lines = selectedBlock.split('\n');

    let firstDelta = 0;
    let totalDelta = 0;
    const updated = lines.map((ln, idx) => {
      if (deltaSpaces > 0) {
        const pad = ' '.repeat(deltaSpaces);
        if (idx === 0) firstDelta = deltaSpaces;
        totalDelta += deltaSpaces;
        return pad + ln;
      }
      const match = ln.match(/^ {1,4}/);
      const cut = match ? Math.min(match[0].length, Math.abs(deltaSpaces)) : 0;
      if (idx === 0) firstDelta = -cut;
      totalDelta -= cut;
      return ln.slice(cut);
    });

    ta.value = val.slice(0, lineStart) + updated.join('\n') + val.slice(lineEnd);
    ta.selectionStart = Math.max(lineStart, start + firstDelta);
    ta.selectionEnd = Math.max(ta.selectionStart, end + totalDelta);
    ta.focus();
    ta.dispatchEvent(new Event('input'));
  }

  $('#indentBtn').addEventListener('click', () => adjustIndent(4));
  $('#outdentBtn').addEventListener('click', () => adjustIndent(-4));

  $('#pyTextarea').addEventListener('input', () => {
    const c = currentCase();
    if (c.kind !== 'Python') return;
    const dirty = $('#pyTextarea').value !== currentProgram;
    $('#pyDirtyHint').hidden = !dirty;
    if (dirty) {
      // Không giữ kết quả kiểm thử cũ của phiên bản mã trước
      verifySummary = null;
      $('#verdict').textContent = '';
      $('#verdict').className = 'verdict';
      $('#counterexampleBox').hidden = true;
      $('#reasonBox').hidden = true;
      $('#customFeedback').hidden = true;
      renderTests();
      updateStepBadges();
      setStatus('ready', 'Mã vừa chỉnh sửa', 'Bấm Nạp mã hoặc Kiểm thử tất cả');
    }
  });

  /* WCAG 2.1.2: Tab và Shift+Tab thoát textarea bình thường; Enter tự thụt lề; Ctrl+]/Ctrl+[ chỉnh lề */
  $('#pyTextarea').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      $('#applyPy').click();
      return;
    }
    if (e.key === ']' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      adjustIndent(4);
      return;
    }
    if (e.key === '[' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      adjustIndent(-4);
      return;
    }
    if (e.key === 'Enter' && !e.shiftKey && !e.altKey) {
      const ta = e.target;
      const pos = ta.selectionStart;
      if (pos === ta.selectionEnd) {
        const lineStart = ta.value.lastIndexOf('\n', pos - 1) + 1;
        const curLine = ta.value.slice(lineStart, pos);
        const curIndent = (curLine.match(/^ */) || [''])[0];
        const extra = curLine.trimEnd().endsWith(':') ? '    ' : '';
        if (curIndent || extra) {
          e.preventDefault();
          const insert = '\n' + curIndent + extra;
          ta.value = ta.value.slice(0, pos) + insert + ta.value.slice(pos);
          ta.selectionStart = ta.selectionEnd = pos + insert.length;
          ta.dispatchEvent(new Event('input'));
        }
      }
    }
  });

  $('#applyPy').addEventListener('click', () => {
    const c = currentCase();
    if (c.kind !== 'Python') return;
    currentProgram = $('#pyTextarea').value;
    $('#pyDirtyHint').hidden = true;
    editedDone = true;
    updateStepBadges();
    executeCurrent(true);
    renderMultiBugPanel(c, null);
    if (runResult && runResult.ok) {
      setStatus('ready', 'Đã nạp mã mới', 'Bấm Chạy hoặc Kiểm thử tất cả');
    }
  });

  $('#resetPy').addEventListener('click', () => {
    const c = currentCase();
    if (c.kind !== 'Python') return;
    currentProgram = Verifier.getStarterProgram(c);
    $('#pyTextarea').value = currentProgram;
    $('#pyDirtyHint').hidden = true;
    executeCurrent(true);
    renderMultiBugPanel(c, null);
    setStatus('ready', 'Đã khôi phục mã gốc', 'Mời em dò lỗi lại');
  });

  /* ======================== KHU SCRATCH (BẮT BUỘC CHỌN HOẶC KÉO THẢ VÀO KHỐI CỤ THỂ) ======================== */
  function showScratchNotice(msg) {
    const box = $('#scratchNotice');
    box.textContent = msg;
    box.hidden = false;
    $('#scratchStack').classList.add('need-pick');
  }

  function updateScratchMoveButtons() {
    const upBtn = $('#moveBlockUp');
    const downBtn = $('#moveBlockDown');
    if (!upBtn || !downBtn) return;
    if (!selectedBlockId || !Array.isArray(currentProgram)) {
      upBtn.disabled = true;
      downBtn.disabled = true;
      return;
    }
    const rows = ScratchVM.flattenBlocks(currentProgram);
    const row = rows.find((r) => r.id === selectedBlockId);
    if (!row || row.block.type === 'hat' || row.isElseHeader) {
      upBtn.disabled = true;
      downBtn.disabled = true;
      return;
    }
    const canUp = row.siblingIndex > 0 && !(row.depth === 0 && row.siblingIndex === 1 && rows[0] && rows[0].block.type === 'hat');
    const canDown = row.siblingIndex >= 0 && row.siblingIndex < row.siblingCount - 1;
    upBtn.disabled = !canUp;
    downBtn.disabled = !canDown;
  }

  function moveSelectedScratchBlock(delta) {
    const c = currentCase();
    if (c.kind !== 'Scratch') return;
    if (!selectedBlockId) {
      showScratchNotice('Hãy bấm chọn một khối ở chồng khối phía trên trước khi đổi thứ tự.');
      return;
    }
    const res = ScratchVM.moveBlockInList(currentProgram, selectedBlockId, delta);
    if (!res.moved) return;
    currentProgram = res.blocks;
    editedDone = true;
    const targets = Verifier.getSuspectTargets(c);
    if (targets.includes(selectedBlockId)) {
      foundSuspects.add(selectedBlockId);
      if (foundSuspects.size >= targets.length) locatedDone = true;
    }
    updateStepBadges();
    executeCurrent(true);
    renderMultiBugPanel(c, null);
    setStatus('ready', 'Đã đổi thứ tự khối', 'Bấm Chạy hoặc Kiểm thử tất cả');

    const el = $(`[data-sc-block="${selectedBlockId}"]`);
    if (el && root.dataset.reduce !== 'yes') {
      el.style.setProperty('--swap-dir', delta < 0 ? '12px' : '-12px');
      el.classList.remove('just-swapped');
      void el.offsetWidth;
      el.classList.add('just-swapped');
    }
  }

  $('#moveBlockUp').addEventListener('click', () => moveSelectedScratchBlock(-1));
  $('#moveBlockDown').addEventListener('click', () => moveSelectedScratchBlock(1));

  function applyScratchReplacement(targetBlockId, paletteIdx) {
    const c = currentCase();
    const item = c.palette[paletteIdx];
    if (!item) return;

    // BỎ fallback tự nhắm vào khối đáp án: bắt buộc phải có khối đích cụ thể!
    if (!targetBlockId) {
      showScratchNotice('Hãy bấm chọn một khối cụ thể ở chồng khối phía trên trước, hoặc kéo thả linh kiện trực tiếp vào khối em muốn thay.');
      return;
    }

    const rows = ScratchVM.flattenBlocks(currentProgram);
    const targetRow = rows.find((r) => r.id === targetBlockId);
    if (!targetRow) {
      showScratchNotice('Không tìm thấy khối đang chọn. Em hãy chọn lại một khối lệnh trong chồng khối.');
      return;
    }
    if (targetRow.block.type === 'hat') {
      showScratchNotice('Khối mũ sự kiện là điểm bắt đầu chương trình — hãy chọn một khối lệnh bên dưới để thay thế.');
      return;
    }

    const res = ScratchVM.replaceBlockById(currentProgram, targetBlockId, item.block);
    if (!res.replaced) return;

    $('#scratchNotice').hidden = true;
    $('#scratchStack').classList.remove('need-pick');

    currentProgram = res.blocks;
    selectedBlockId = targetBlockId;
    editedDone = true;
    const targets = Verifier.getSuspectTargets(c);
    if (targets.includes(targetBlockId)) {
      foundSuspects.add(targetBlockId);
      if (foundSuspects.size >= targets.length) locatedDone = true;
    }
    updateStepBadges();

    executeCurrent(true);
    renderMultiBugPanel(c, null);
    setStatus('ready', 'Đã lắp khối mới', 'Bấm Chạy hoặc Kiểm thử tất cả');

    const el = $(`[data-sc-block="${targetBlockId}"]`);
    if (el && root.dataset.reduce !== 'yes') {
      el.classList.remove('just-snapped');
      void el.offsetWidth;
      el.classList.add('just-snapped');
    }
  }

  function renderScratchStack() {
    const c = currentCase();
    const rows = ScratchVM.flattenBlocks(currentProgram);
    const curInput = customRunActive && runResult ? runResult.input : c.tests[fixture][0];
    const activeLine = runResult && runResult.trace[stepIdx] ? runResult.trace[stepIdx].line : -1;

    $('#scratchStack').innerHTML = rows
      .map((r) => {
        const isSelected = r.id === selectedBlockId;
        const isActive = r.line === activeLine;
        const cls = ['sc-block'];
        if (isSelected) cls.push('selected');
        if (isActive) cls.push('active');
        const label = ScratchVM.formatBlockText(r.block, curInput);
        if (r.isElseHeader) {
          return `<div class="${cls.join(' ')}" data-cat="control" style="--depth:${r.depth}" aria-hidden="true"><span>${esc(label)}</span></div>`;
        }
        return `<button type="button" role="listitem" class="${cls.join(' ')}" data-sc-block="${r.id}" data-sc-line="${r.line}" data-cat="${r.category}" style="--depth:${r.depth}" aria-pressed="${isSelected}" ${isActive ? 'aria-current="step"' : ''}>
          <span>${esc(label)}</span>
          ${isSelected ? '<span class="sc-block-badge">Đang chọn</span>' : ''}
        </button>`;
      })
      .join('');

    all('[data-sc-block]').forEach((btn) => {
      const bId = btn.dataset.scBlock;
      const bLine = Number(btn.dataset.scLine);
      btn.addEventListener('click', () => pickSuspect(bLine, bId));

      btn.addEventListener('dragover', (e) => {
        e.preventDefault();
        btn.classList.add('drop-over');
      });
      btn.addEventListener('dragleave', () => btn.classList.remove('drop-over'));
      btn.addEventListener('drop', (e) => {
        e.preventDefault();
        btn.classList.remove('drop-over');
        const pIdx = Number(e.dataTransfer.getData('text/plain'));
        if (!Number.isNaN(pIdx)) {
          applyScratchReplacement(bId, pIdx);
        }
      });
    });

    updateScratchMoveButtons();
  }

  function renderScratchPalette(c) {
    $('#scratchPalette').innerHTML = c.palette
      .map(
        (item, idx) => `<button type="button" class="palette-item" draggable="true" data-palette-idx="${idx}" aria-label="Linh kiện: ${esc(item.label)}">
          ${icon('grip')}
          <span>${esc(item.label)}</span>
          <span class="p-tag">${esc(item.tag)}</span>
        </button>`
      )
      .join('');

    all('[data-palette-idx]').forEach((btn) => {
      const idx = Number(btn.dataset.paletteIdx);

      // Click / Tap / Enter / Space: chỉ thay khối đang được chọn (KHÔNG tự fallback sang khối đáp án)
      btn.addEventListener('click', () => {
        applyScratchReplacement(selectedBlockId, idx);
      });

      btn.addEventListener('dragstart', (e) => {
        btn.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'copy';
        e.dataTransfer.setData('text/plain', String(idx));
      });

      btn.addEventListener('dragend', () => {
        btn.classList.remove('dragging');
        all('.drop-over').forEach((el) => el.classList.remove('drop-over'));
      });
    });
  }

  $('#resetScratch').addEventListener('click', () => {
    const c = currentCase();
    if (c.kind !== 'Scratch') return;
    currentProgram = Verifier.getStarterProgram(c);
    selectedBlockId = null;
    $('#scratchNotice').hidden = true;
    $('#scratchStack').classList.remove('need-pick');
    executeCurrent(true);
    renderMultiBugPanel(c, null);
    setStatus('ready', 'Đã khôi phục khối gốc', 'Mời em dò lỗi lại');
  });

  /* ======================== CHẠY & SA BÀN ======================== */
  function executeCurrent(clearVerify, customInputOverride = null, jumpToEnd = false) {
    stopPlayback();
    const c = currentCase();
    previousVars = {};
    $('#viz').dataset.vizId = '';

    if (clearVerify) {
      verifySummary = null;
      $('#verdict').textContent = '';
      $('#verdict').className = 'verdict';
      $('#counterexampleBox').hidden = true;
      $('#reasonBox').hidden = true;
      $('#customFeedback').hidden = true;
      updateStepBadges();
    }

    if (customInputOverride !== null) {
      customRunActive = true;
      runResult = Verifier.runSingle(c, currentProgram, customInputOverride);
    } else {
      customRunActive = false;
      runResult = Verifier.runFixture(c, currentProgram, fixture);
    }

    stepIdx = jumpToEnd && runResult.ok && runResult.trace.length ? runResult.trace.length - 1 : 0;

    if (c.kind === 'Python') {
      if (!runResult.ok) {
        $('#pyError').hidden = false;
        $('#pyError').textContent = runResult.error;
      } else {
        $('#pyError').hidden = true;
      }
      renderPythonTraceCode();
    } else {
      renderScratchStack();
    }

    renderTests();
    if (!runResult.ok) {
      setStatus('fail', 'Lỗi lệnh', 'Xem thông báo màu đỏ');
      $('#stepMeter').textContent = '0/0 bước';
      $('#scrub').max = 0;
      $('#scrub').value = 0;
      $('#traceNote').textContent = runResult.error;
      $('#variables').innerHTML = '';
      $('#prev').disabled = true;
      $('#next').disabled = true;
      $('#play').disabled = true;
      return;
    }

    if (!jumpToEnd) {
      setStatus('ready', 'Sẵn sàng', 'Bấm Chạy hoặc Tiếp để dò từng bước');
    }
    renderFrame();
  }

  function renderTests() {
    const c = currentCase();
    $('#testCountBadge').textContent = `${c.tests.length} ca kiểm gốc`;
    $('#testGrid').innerHTML = c.tests
      .map((t, i) => {
        const res = verifySummary ? verifySummary.results[i] : null;
        const isSelected = !customRunActive && fixture === i;
        return `<button type="button" data-fixture="${i}" aria-pressed="${isSelected}" class="test" ${res ? `data-pass="${res.pass}"` : ''}>
          <div class="test-top"><span>CA ${i + 1}</span><span class="test-tag">${esc(t[2] || '')}</span></div>
          <b>${esc(fmt(t[0]))}</b>
          <span class="test-exp">Mong đợi: ${esc(t[1])}</span>
          <span class="test-result">${res ? (res.pass ? '✓ Đạt' : '✕ Lệch') + ' · ra ' + esc(fmtOut(res)) : 'Chưa kiểm'}</span>
        </button>`;
      })
      .join('');

    all('[data-fixture]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const changed = syncPythonFromEditor();
        fixture = Number(btn.dataset.fixture);
        executeCurrent(changed);
      });
    });
  }

  function renderFrame() {
    if (!runResult || !runResult.trace.length) return;
    const c = currentCase();
    const frame = runResult.trace[stepIdx];
    const lastIdx = runResult.trace.length - 1;

    if (c.kind === 'Python') {
      all('[data-py-line]').forEach((el) => {
        const active = Number(el.dataset.pyLine) === frame.line;
        el.classList.toggle('active', active);
        if (active) el.setAttribute('aria-current', 'step');
        else el.removeAttribute('aria-current');
      });
    } else {
      all('[data-sc-block]').forEach((el) => {
        const active = Number(el.dataset.scLine) === frame.line;
        el.classList.toggle('active', active);
        if (active) el.setAttribute('aria-current', 'step');
        else el.removeAttribute('aria-current');
      });
    }

    $('#stepMeter').textContent = `${stepIdx}/${lastIdx} bước`;
    $('#scrub').max = lastIdx;
    $('#scrub').value = stepIdx;

    const state = frame.state || {};
    const entries = Object.entries(state);
    $('#variables').innerHTML = entries.length
      ? entries
          .map(([k, v]) => {
            const changed = previousVars[k] !== v;
            return `<div class="var ${changed ? 'changed' : ''}"><small>${esc(k)}${changed ? ' • đổi' : ''}</small><b>${esc(v)}</b></div>`;
          })
          .join('')
      : `<div class="var"><small>Dữ liệu vào</small><b>${esc(fmt(runResult.input))}</b></div>`;

    Visualizers.render($('#viz'), c, frame, runResult);
    previousVars = Object.assign({}, state);

    const endSuffix =
      stepIdx === lastIdx
        ? runResult.extraLines
          ? ` · ${runResult.mismatchReason}`
          : ` · Chương trình ra: ${runResult.out} · Mong đợi: ${runResult.expected}`
        : '';
    $('#traceNote').textContent = frame.note + endSuffix;

    $('#prev').disabled = stepIdx === 0;
    $('#next').disabled = stepIdx === lastIdx;
    $('#play').disabled = stepIdx === lastIdx;

    if (stepIdx === lastIdx) {
      stopPlayback();
      setStatus(
        runResult.pass ? 'match' : 'fail',
        runResult.pass ? 'Khớp ca này' : runResult.extraLines ? 'Thừa dòng in' : 'Phát hiện lệch',
        runResult.pass ? 'Hãy bấm Kiểm thử tất cả' : `${fmtOut(runResult)} ≠ ${runResult.expected}`
      );
    } else if (!playing) {
      setStatus('ready', stepIdx ? `Đang dừng ở bước ${stepIdx}` : 'Sẵn sàng', stepIdx ? 'Có thể Lùi hoặc Tiếp' : 'Mời em chạy thử');
    }
  }

  function stopPlayback() {
    if (timer !== null) clearInterval(timer);
    timer = null;
    playing = false;
    const playBtn = $('#play');
    if (playBtn) playBtn.innerHTML = `${icon('play')}<span>Chạy</span>`;
  }

  function stepForward() {
    if (!runResult || !runResult.ok || stepIdx >= runResult.trace.length - 1) {
      stopPlayback();
      return;
    }
    stepIdx++;
    renderFrame();
  }

  function startPlayback() {
    if (syncPythonFromEditor()) {
      executeCurrent(true);
    }
    if (!runResult || !runResult.ok || stepIdx >= runResult.trace.length - 1) return;
    playing = true;
    setStatus('running', 'Đang chạy', 'Quan sát dòng tín hiệu và biến');
    $('#play').innerHTML = `${icon('pause')}<span>Dừng</span>`;
    timer = setInterval(stepForward, Number($('#speed').value));
  }

  $('#play').addEventListener('click', () => {
    if (playing) {
      stopPlayback();
      setStatus('ready', 'Đã tạm dừng', 'Xem lại trạng thái biến');
    } else {
      startPlayback();
    }
  });
  $('#next').addEventListener('click', () => {
    stopPlayback();
    if (syncPythonFromEditor()) {
      executeCurrent(true);
      if (!runResult || !runResult.ok) return;
    }
    stepForward();
  });
  $('#prev').addEventListener('click', () => {
    stopPlayback();
    stepIdx = Math.max(0, stepIdx - 1);
    renderFrame();
  });
  $('#reset').addEventListener('click', () => {
    stopPlayback();
    if (syncPythonFromEditor()) {
      executeCurrent(true);
      return;
    }
    stepIdx = 0;
    previousVars = {};
    renderFrame();
  });
  $('#speed').addEventListener('change', () => {
    if (playing) {
      stopPlayback();
      startPlayback();
    }
  });
  $('#scrub').addEventListener('input', (e) => {
    stopPlayback();
    stepIdx = Number(e.target.value);
    renderFrame();
  });

  /* ======================== GỢI Ý 3 TẦNG ======================== */
  $('#hintBtn').addEventListener('click', () => {
    const c = currentCase();
    if (hintTier >= c.hints.length) return;
    hintTier++;
    $('#hintList').hidden = false;
    const item = document.createElement('div');
    item.className = 'hint-item';
    item.textContent = c.hints[hintTier - 1];
    $('#hintList').appendChild(item);

    if (hintTier >= c.hints.length) {
      $('#hintBtnLabel').textContent = 'Đã mở hết 3 tầng gợi ý';
      $('#hintBtn').disabled = true;
    } else {
      $('#hintBtnLabel').textContent = `Mở gợi ý tiếp (Tầng ${hintTier + 1}/${c.hints.length})`;
    }
  });

  /* ======================== KIỂM THỬ TẤT CẢ & ĐỒNG BỘ SA BÀN ======================== */
  function refreshCustomFeedbackIfNeeded() {
    const c = currentCase();
    if (!customRunActive || !lastCustomRaw) return;
    const res = Verifier.runCustom(c, currentProgram, lastCustomRaw);
    const fb = $('#customFeedback');
    if (!res.valid) {
      fb.hidden = true;
      return;
    }
    fb.hidden = false;
    if (!res.result.ok) {
      fb.className = 'custom-feedback err';
      fb.textContent = `Dữ liệu "${res.formattedInput}": gặp lỗi — ${res.result.error}`;
    } else if (res.result.pass) {
      fb.className = 'custom-feedback ok';
      fb.textContent = `✓ Với "${res.formattedInput}": ra ${res.result.out} (khớp mong đợi ${res.result.expected}).`;
    } else {
      fb.className = 'custom-feedback err';
      fb.textContent = res.result.extraLines
        ? `✕ Với "${res.formattedInput}": ${res.result.mismatchReason}`
        : `✕ Với "${res.formattedInput}": chương trình ra ${res.result.out}, nhưng mong đợi là ${res.result.expected}.`;
    }
  }

  $('#verify').addEventListener('click', () => {
    stopPlayback();
    const c = currentCase();
    syncPythonFromEditor();

    verifySummary = Verifier.verifyAll(c, currentProgram);

    // Luôn chạy lại sa bàn từ CHÍNH mã mới nhất trong trình soạn và hiển thị ngay kết quả cuối!
    if (customRunActive && lastCustomRaw) {
      const parsed = c.inputSpec.parse(lastCustomRaw);
      if (parsed.ok) {
        executeCurrent(false, parsed.value, true);
        refreshCustomFeedbackIfNeeded();
      } else {
        executeCurrent(false, null, true);
      }
    } else {
      executeCurrent(false, null, true);
    }

    const ok = verifySummary.passedCount;
    const total = verifySummary.totalCount;
    const hadSolvedBefore = progress[c.id] === true;
    const bugStatus = verifySummary.bugStatus;

    renderMultiBugPanel(c, bugStatus);

    if (verifySummary.allPass) {
      progress[c.id] = true;
      store.set('solved', progress);
      updateProgressChip();
      updateStepBadges();

      $('#verdict').className = 'verdict pass';
      $('#verdict').textContent = c.multiBug
        ? `Đủ 2/2 lỗi đã khắc phục · ${ok}/${total} ca đạt! Chương trình đã vượt qua toàn bộ bộ kiểm.`
        : `${ok}/${total} ca đạt! Chương trình đã vượt qua toàn bộ bộ kiểm.`;
      $('#counterexampleBox').hidden = true;
      $('#reasonBox').hidden = false;
      setStatus('pass', 'Đã kiểm chứng', c.multiBug ? `2/2 lỗi · ${ok}/${total} ca` : `${ok}/${total} ca đạt`);
    } else {
      updateStepBadges();
      const firstCe = verifySummary.counterexample;
      const hasExtraLines = Boolean(firstCe && firstCe.extraLines);
      const isPartial = Boolean(bugStatus && bugStatus.isMultiBug && bugStatus.partial && !hasExtraLines);
      const extraNote = hasExtraLines ? ' Chương trình đang in thừa dòng!' : '';
      const savedNote = hadSolvedBefore ? ' (Thành tích đã đạt trước đây vẫn được giữ ở kho bài.)' : '';

      $('#verdict').className = isPartial ? 'verdict partial' : 'verdict fail';
      $('#verdict').textContent = isPartial
        ? `Mới khắc phục ${bugStatus.fixedCount}/${bugStatus.total} lỗi (${ok}/${total} ca đạt). Còn ${bugStatus.total - bugStatus.fixedCount} lỗi nữa — hãy xem thẻ lỗi còn lại và phản ví dụ bên dưới!${savedNote}`
        : `Mã hiện tại đạt ${ok}/${total} ca.${extraNote} Chưa đạt ở lần chạy này — hãy xem phản ví dụ bên dưới.${savedNote}`;
      $('#reasonBox').hidden = true;

      if (isPartial) {
        setStatus('partial', `Sửa ${bugStatus.fixedCount}/${bugStatus.total} lỗi`, `Còn ${bugStatus.total - bugStatus.fixedCount} lỗi (${ok}/${total} ca)`);
      } else {
        setStatus('fail', hasExtraLines ? 'Thừa dòng in' : 'Còn lỗi', `${ok}/${total} ca đạt`);
      }

      if (firstCe) {
        $('#counterexampleBox').hidden = false;
        $('#counterexampleText').textContent = !firstCe.ok
          ? `Ca ${firstCe.fixtureIndex + 1} (dữ liệu: ${fmt(firstCe.input)}): Chương trình gặp lỗi — ${firstCe.error}`
          : firstCe.extraLines
          ? `Ca ${firstCe.fixtureIndex + 1} (dữ liệu: ${fmt(firstCe.input)}): ${firstCe.mismatchReason}`
          : `Ca ${firstCe.fixtureIndex + 1} (dữ liệu: ${fmt(firstCe.input)}): Chương trình ra ${firstCe.out}, nhưng mong đợi là ${firstCe.expected}.`;
        $('#openCounterexample').onclick = () => {
          const changed = syncPythonFromEditor();
          fixture = firstCe.fixtureIndex;
          executeCurrent(changed, null, false);
        };
      }
    }
  });

  /* ======================== DỮ LIỆU TỰ NHẬP ======================== */
  $('#runCustomBtn').addEventListener('click', () => {
    const c = currentCase();
    const changed = syncPythonFromEditor();
    const rawVal = $('#customInput').value;
    const res = Verifier.runCustom(c, currentProgram, rawVal);
    const fb = $('#customFeedback');
    fb.hidden = false;

    if (!res.valid) {
      fb.className = 'custom-feedback err';
      fb.textContent = res.error;
      return;
    }

    lastCustomRaw = rawVal;
    executeCurrent(changed, res.input, true);
    fb.hidden = false;
    if (!res.result.ok) {
      fb.className = 'custom-feedback err';
      fb.textContent = `Dữ liệu "${res.formattedInput}": gặp lỗi — ${res.result.error}`;
    } else if (res.result.pass) {
      fb.className = 'custom-feedback ok';
      fb.textContent = `✓ Với "${res.formattedInput}": ra ${res.result.out} (khớp mong đợi ${res.result.expected}). Đã nạp lên sa bàn!`;
    } else {
      fb.className = 'custom-feedback err';
      fb.textContent = res.result.extraLines
        ? `✕ Với "${res.formattedInput}": ${res.result.mismatchReason}`
        : `✕ Với "${res.formattedInput}": chương trình ra ${res.result.out}, nhưng mong đợi là ${res.result.expected}. Bấm Đầu/Tiếp trên sa bàn để soi!`;
    }
  });

  /* ======================== NÊU LÝ DO SỬA ======================== */
  function renderReasonChoices(c) {
    $('#reasonFeedback').hidden = true;
    $('#reasonChoices').innerHTML = c.reasons
      .map((r, idx) => `<button type="button" data-reason="${idx}">${esc(r.text)}</button>`)
      .join('');

    all('[data-reason]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.reason);
        const picked = c.reasons[idx];
        all('[data-reason]').forEach((b, i) => {
          b.dataset.state = c.reasons[i].correct ? 'correct' : i === idx ? 'wrong' : '';
        });
        $('#reasonFeedback').hidden = false;
        $('#reasonFeedback').textContent = picked.correct
          ? 'Tuyệt vời! Em đã hiểu đúng bản chất nguyên nhân gây lỗi.'
          : 'Chưa đúng lắm — em hãy đọc kỹ đáp án viền xanh nhé!';
      });
    });
  }

  $('#studentNote').addEventListener('input', (e) => {
    notes[caseId] = e.target.value;
    store.set('notes', notes);
  });

  /* Khởi chạy lần đầu */
  renderCatalog(0);
  onScroll();
})();
