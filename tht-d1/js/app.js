/* ===== Bộ điều khiển chính ứng dụng Soạn đề Tin học trẻ Bảng D1 =====
 * Tác giả: Lê Bảo Tú – Giáo viên Tin học – Trường Tiểu học Huỳnh Ngọc Huệ
 */
(function (global) {
  'use strict';

  const LS_THEME = global.THTPreview?.key('tht-d1-theme')||'tht-d1-theme';
  const $ = function (id) { return document.getElementById(id); };
  const T = function (key) { return global.D1I18n ? global.D1I18n.t.apply(null, arguments) : key; };
  const isEn = function () { return !!(global.D1I18n && global.D1I18n.getLang() === 'en'); };

  const ALT_BACKDROPS = [
    { name: 'Khu vườn hoa lá', assetKey: 'garden' },
    { name: 'Bầu trời xanh', assetKey: 'bluesky' },
    { name: 'Sân trường nắng sớm', assetKey: 'school' },
    { name: 'Đồng cỏ xanh mát', assetKey: 'meadow' },
    { name: 'Công viên cây xanh', assetKey: 'park' },
    { name: 'Bờ cát nắng vàng', assetKey: 'beach' },
    { name: 'Bầu trời sao đêm', assetKey: 'space' },
    { name: 'Phòng học vui vẻ', assetKey: 'classroom' },
    { name: 'Sân khấu hội diễn', assetKey: 'stage' }
  ];

  const ALT_PLAYERS = [
    { name: 'Mèo Scratch', assetKey: 'cat' },
    { name: 'Chú ong', assetKey: 'bee' },
    { name: 'Chim cánh cụt', assetKey: 'penguin' },
    { name: 'Rô-bốt trợ lý', assetKey: 'robot' },
    { name: 'Cánh bướm', assetKey: 'butterfly' },
    { name: 'Chú cua đỏ', assetKey: 'crab' },
    { name: 'Chú cá nhỏ', assetKey: 'fish' }
  ];

  const DEFAULT_UNIT = 'Trường Tiểu học Huỳnh Ngọc Huệ';
  const DEFAULT_CONTEST = 'Hội thi Tin học trẻ';
  function safeUnit(raw) {
    return typeof raw === 'string' ? raw.trim().replace(/[\p{Cc}\p{Cf}]/gu, '').trim().slice(0, 96) : DEFAULT_UNIT;
  }
  function contestValue(raw) {
    const val = String(raw || '').trim();
    return val || DEFAULT_CONTEST;
  }

  const state = {
    themePref: 'auto',
    activeTab: 'bank',
    duration: 60,
    currentExam: null,
    pendingPinAction: null
  };

  function bank() {
    return Array.isArray(global.D1_BANK) ? global.D1_BANK : [];
  }

  function cloneExam(src) {
    const c = JSON.parse(JSON.stringify(src));
    c.sourceCode = c.sourceCode || c.code;
    c.year = c.year || '2026-2027';
    c.contestName = contestValue(c.contestName);
    c.unitName = safeUnit(c.unitName);
    return c;
  }

  /* ===== TOAST ===== */
  let toastTimer = null;
  function showToast(msg) {
    const el = $('toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.hidden = true; }, 3200);
  }

  const QUOTES = [
    ['Thầy cô là người thắp sáng ước mơ cho học trò.', 'Châm ngôn'],
    ['Muốn sang thì bắc cầu Kiều, muốn con hay chữ thì yêu lấy thầy.', 'Ca dao'],
    ['Nhất tự vi sư, bán tự vi sư.', 'Châm ngôn'],
    ['Một chữ cũng là thầy, nửa chữ cũng là thầy.', 'Tục ngữ'],
    ['Tiên học lễ, hậu học văn.', 'Châm ngôn'],
    ['Uống nước nhớ nguồn.', 'Tục ngữ'],
    ['Ăn quả nhớ kẻ trồng cây.', 'Tục ngữ'],
    ['Học, học nữa, học mãi.', 'V. I. Lê-nin'],
    ['Vì lợi ích mười năm thì phải trồng cây, vì lợi ích trăm năm thì phải trồng người.', 'Chủ tịch Hồ Chí Minh'],
    ['Non sông Việt Nam có trở nên tươi đẹp hay không, dân tộc Việt Nam có bước tới đài vinh quang để sánh vai với các cường quốc năm châu được hay không, chính là nhờ một phần lớn ở công học tập của các em.', 'Chủ tịch Hồ Chí Minh, Thư gửi học sinh (1945)'],
    ['Không có việc gì khó, chỉ sợ lòng không bền; đào núi và lấp biển, quyết chí ắt làm nên.', 'Chủ tịch Hồ Chí Minh'],
    ['Hiền tài là nguyên khí của quốc gia.', 'Thân Nhân Trung'],
    ['Học thầy không tày học bạn.', 'Tục ngữ'],
    ['Có công mài sắt, có ngày nên kim.', 'Tục ngữ'],
    ['Mồng một Tết cha, mồng hai Tết mẹ, mồng ba Tết thầy.', 'Tục ngữ'],
    ['Kính thầy mới được làm thầy.', 'Tục ngữ'],
    ['Cơm cha, áo mẹ, chữ thầy; gắng công mà học có ngày thành danh.', 'Ca dao'],
    ['Ngọc không mài không sáng, người không học không biết đạo.', 'Châm ngôn'],
    ['Người không học như ngọc không mài.', 'Châm ngôn'],
    ['Học ăn, học nói, học gói, học mở.', 'Tục ngữ'],
    ['Đi một ngày đàng, học một sàng khôn.', 'Tục ngữ'],
    ['Muốn biết phải hỏi, muốn giỏi phải học.', 'Tục ngữ'],
    ['Chăm học mỗi ngày, tiến bộ từng ngày.', 'Châm ngôn'],
    ['Gần mực thì đen, gần đèn thì rạng.', 'Tục ngữ'],
    ['Một kho vàng không bằng một nang chữ.', 'Tục ngữ'],
    ['Ăn vóc, học hay.', 'Thành ngữ'],
    ['Học một biết mười.', 'Thành ngữ']
  ];

  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function startQuotes() {
    const box = $('wqBody');
    const tx = $('wqText');
    const src = $('wqSrc');
    if (!box || !tx || !src) return;
    const order = QUOTES.map(function (_, i) { return i; });
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = order[i];
      order[i] = order[j];
      order[j] = tmp;
    }
    let k = 0;
    function show(n) {
      const q = QUOTES[order[n % order.length]];
      tx.textContent = q[0];
      src.textContent = q[1];
    }
    show(k);
    setInterval(function () {
      const w = $('welcomeScreen');
      if (!w || w.hidden || document.hidden) return;
      k++;
      if (prefersReducedMotion()) { show(k); return; }
      box.classList.add('fade');
      setTimeout(function () {
        show(k);
        box.classList.remove('fade');
      }, 600);
    }, 20000);
  }

  /* ===== THEME ===== */
  function applyTheme(pref) {
    if (pref !== 'light' && pref !== 'dark') pref = 'auto';
    const prev = state.themePref;
    state.themePref = pref;
    try { localStorage.setItem(LS_THEME, pref); } catch (_) {}
    const dark = pref === 'dark' || (pref === 'auto' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme-pref', pref);
    const titleKey = pref === 'auto' ? 'themeAuto' : (pref === 'light' ? 'themeLight' : 'themeDark');
    const titleText = global.D1I18n ? global.D1I18n.t(titleKey) : titleKey;
    document.querySelectorAll('.theme-btn').forEach(function (btn) {
      if (prev && prev !== pref) btn.setAttribute('data-previous', prev);
      btn.setAttribute('data-mode', pref);
      btn.setAttribute('title', titleText);
      btn.setAttribute('aria-label', titleText);
    });
  }

  function cycleTheme() {
    const order = ['auto', 'light', 'dark'];
    applyTheme(order[(order.indexOf(state.themePref) + 1) % order.length]);
  }

  /* ===== PIN & BẢO VỆ TOÀN BỘ LỐI VÀO ===== */
  let previewUnlocked=false;
  function isUnlocked() {
    return global.THTPreview?.guest ? previewUnlocked : !!(global.D1Pin && global.D1Pin.isUnlocked());
  }

  function shakeLockButtons() {
    if (prefersReducedMotion()) return;
    document.querySelectorAll('.btn-lock').forEach(function (btn) {
      btn.classList.remove('is-shaking');
      void btn.offsetWidth;
      btn.classList.add('is-shaking');
      setTimeout(function () { btn.classList.remove('is-shaking'); }, 300);
    });
  }

  function updateLockUI() {
    const unlocked = isUnlocked();
    const tip = global.THTPreview?.guest
      ? (unlocked ? uiText('Về màn hình chào','Back to welcome') : uiText('Mở bản xem thử','Open preview'))
      : (global.D1I18n ? global.D1I18n.t(unlocked ? 'lockUnlocked' : 'lockLocked') : '');
    document.querySelectorAll('.btn-lock').forEach(function (btn) {
      btn.classList.toggle('unlocked', unlocked);
      btn.setAttribute('title', tip);
      btn.setAttribute('aria-label', tip);
    });
  }

  function requirePin(onSuccess, freshUnitPin) {
    if(global.THTPreview?.guest){previewUnlocked=true;onSuccess();return;}
    if (isUnlocked() && !freshUnitPin) {
      onSuccess();
      return;
    }
    state.pendingPinAction = onSuccess;
    const dlg = $('pinDialog');
    const inp = $('pinInput');
    const notice = $('pinNotice');
    $('pinSubDefault').hidden = !!freshUnitPin;
    $('pinSubUnit').hidden = !freshUnitPin;
    if (notice) notice.textContent = '';
    if (inp) inp.value = '';
    if (dlg && !dlg.open && typeof dlg.showModal === 'function') {
      dlg.showModal();
      if (inp) setTimeout(function () { inp.focus(); }, 40);
    } else if (inp) {
      inp.focus();
    }
  }

  function openApp(tabName) {
    const target = tabName || 'bank';
    if (!isUnlocked()) {
      showWelcome();
      requirePin(function () {
        updateLockUI();
        openApp(target);
      });
      return;
    }
    const w = $('welcomeScreen');
    const a = $('appShell');
    if (w) w.hidden = true;
    if (a) a.hidden = false;
    switchTab(target);
  }

  function showWelcome() {
    const w = $('welcomeScreen');
    const a = $('appShell');
    if (a) a.hidden = true;
    if (w) w.hidden = false;
  }

  const VALID_TABS = { compose: true, bank: true, preview: true, answer: true, history: true, about: true };

  function switchTab(tab) {
    const target = VALID_TABS[tab] ? tab : 'bank';
    if (!isUnlocked()) {
      showWelcome();
      requirePin(function () {
        updateLockUI();
        openApp(target);
      });
      return;
    }
    if (target === 'preview' && state.activeTab === 'compose') {
      if (state.duration === 60) syncFormToCurrentExam();
      else if (!global.D1Exam120UI.snapshot(true)) return;
    }
    state.activeTab = target;
    document.querySelectorAll('#navTabs button[data-tab]').forEach(function (b) {
      b.classList.toggle('on', b.getAttribute('data-tab') === target);
    });
    document.querySelectorAll('.tab-pane').forEach(function (pane) {
      pane.hidden = pane.id !== 'pane-' + target;
    });
    try {
      if (window.history && typeof window.history.replaceState === 'function') {
        window.history.replaceState({ tab: target }, '', '#' + target);
      }
    } catch (_) {}
    renderTab(target);
  }

  function parseProtectedRouteFromUrl() {
    const rawHash = String(window.location.hash || '').replace(/^#\/?/, '').trim().toLowerCase();
    const params = new URLSearchParams(window.location.search || '');
    const qTab = String(params.get('tab') || params.get('view') || params.get('open') || '').trim().toLowerCase();
    const qCode = String(params.get('exam') || params.get('code') || '').trim();
    const qLevel = String(params.get('level') || '').trim().toLowerCase();
    if (rawHash && rawHash !== 'welcome') {
      return { tab: VALID_TABS[rawHash] ? rawHash : 'compose', code: qCode, level: qLevel, duration120: rawHash === 'de-120' };
    }
    if (qTab || qCode || qLevel) {
      return { tab: VALID_TABS[qTab] ? qTab : 'compose', code: qCode, level: qLevel, duration120: qTab === 'de-120' };
    }
    return null;
  }

  function enforceRouteGuard() {
    const route = parseProtectedRouteFromUrl();
    if (!route) {
      if (!isUnlocked()) showWelcome();
      return;
    }
    function followRoute() {
      updateLockUI();
      if (route.duration120 || /^D1-120-[EMH][0-9]{3}$/i.test(route.code)) {
        setComposeDuration(120);
        if (route.code) global.D1Exam120UI.restore({code: route.code});
      } else if (route.code) {
        const found = bank().find(function (x) { return x.code.toLowerCase() === route.code.toLowerCase(); });
        if (found) loadExamIntoForm(found);
      } else if (route.level && ['easy', 'medium', 'hard', 'all'].indexOf(route.level) >= 0) {
        loadExamIntoForm(pickRandomExam(route.level, 'all'));
      }
      openApp(route.tab);
    }
    if (isUnlocked()) followRoute();
    else { showWelcome(); requirePin(followRoute); }
  }

  /* ===== NGÂN HÀNG ĐỀ (CÔNG KHAI) ===== */
  const TOPIC_ORDER = [
    'Học tập & Đố vui',
    'Môi trường & Thiên nhiên',
    'An toàn & Kỹ năng sống',
    'Khoa học & Vũ trụ',
    'Nghệ thuật & Âm nhạc',
    'Thể thao & Khám phá',
    'Nhịp sống trường em',
    'Sách & Truyện tương tác',
    'Văn hóa & Quê hương Đà Nẵng',
    'Thiết kế cho mọi người'
  ];

  function uniqueTopics() {
    const present = new Set();
    bank().forEach(function (item) { if (item.topic) present.add(item.topic); });
    const ordered = TOPIC_ORDER.filter(function (tp) { return present.has(tp); });
    present.forEach(function (tp) {
      if (ordered.indexOf(tp) < 0) ordered.push(tp);
    });
    return ordered;
  }

  function populateTopicSelects() {
    const topics = uniqueTopics();
    const isEn = !!(global.D1I18n && global.D1I18n.getLang() === 'en');
    const allTopicsTxt = global.D1I18n ? global.D1I18n.t('allTopics') : 'Tất cả chủ đề';
    const countsByTopic = {};
    let nEasy = 0, nMed = 0, nHard = 0, nLong = 0;
    bank().forEach(function (item) {
      countsByTopic[item.topic] = (countsByTopic[item.topic] || 0) + 1;
      if (item.level === 'easy') nEasy++;
      else if (item.level === 'medium') nMed++;
      else if (item.level === 'hard') nHard++;
      if (item.format === 'long') nLong++;
    });
    const nStd = bank().length - nLong;

    ['cfgTopic', 'bankTopicFilter'].forEach(function (id) {
      const sel = $(id);
      if (!sel) return;
      const prev = sel.value || 'all';
      sel.innerHTML = '<option value="all">' + allTopicsTxt + ' (' + topics.length + ')</option>' +
        topics.map(function (tp) {
          const lbl = global.D1I18n && global.D1I18n.topicLabel ? global.D1I18n.topicLabel(tp) : tp;
          return '<option value="' + tp.replace(/"/g, '&quot;') + '">' + lbl + ' (' + (countsByTopic[tp] || 0) + ')</option>';
        }).join('');
      sel.value = (prev === 'all' || topics.indexOf(prev) >= 0) ? prev : 'all';
    });

    const lvSel = $('bankLevelFilter');
    if (lvSel) {
      const prevLv = lvSel.value || 'all';
      const allLvTxt = global.D1I18n ? global.D1I18n.t('allLevels') : 'Tất cả mức độ';
      const eLbl = global.D1I18n ? global.D1I18n.t('levelEasy') : 'Dễ';
      const mLbl = global.D1I18n ? global.D1I18n.t('levelMedium') : 'Trung bình';
      const hLbl = global.D1I18n ? global.D1I18n.t('levelHard') : 'Nâng cao';
      const unit = isEn ? 'exams' : 'đề';
      lvSel.innerHTML =
        '<option value="all">' + allLvTxt + '</option>' +
        '<option value="easy">' + eLbl + ' (' + nEasy + ' ' + unit + ')</option>' +
        '<option value="medium">' + mLbl + ' (' + nMed + ' ' + unit + ')</option>' +
        '<option value="hard">' + hLbl + ' (' + nHard + ' ' + unit + ')</option>';
      lvSel.value = prevLv;
    }

    const cfgLvSel = $('cfgLevel');
    if (cfgLvSel) {
      const prevCfg = cfgLvSel.value || 'all';
      cfgLvSel.innerHTML =
        '<option value="all">' + T('allLevels') + '</option>' +
        '<option value="easy">' + T('levelEasy') + '</option>' +
        '<option value="medium">' + T('levelMedium') + '</option>' +
        '<option value="hard">' + T('levelHard') + '</option>';
      cfgLvSel.value = prevCfg;
    }

    const fmtSel = $('bankFormatFilter');
    if (fmtSel) {
      const prevFmt = fmtSel.value || 'all';
      fmtSel.innerHTML = isEn
        ? '<option value="all">All formats (' + bank().length + ')</option>' +
          '<option value="long">Long exams (2–4 pages · ' + nLong + ')</option>' +
          '<option value="standard">Standard exams (' + nStd + ')</option>'
        : '<option value="all">Tất cả dạng đề (' + bank().length + ')</option>' +
          '<option value="long">Đề dài (2 đến 4 trang · ' + nLong + ')</option>' +
          '<option value="standard">Đề chuẩn gọn (' + nStd + ')</option>';
      fmtSel.value = prevFmt;
    }
  }

  function levelBadgeClass(level) {
    if (level === 'easy') return 'pill-easy';
    if (level === 'medium') return 'pill-medium';
    return 'pill-hard';
  }

  function renderBankList() {
    const listEl = $('bankList');
    if (!listEl) return;
    const modeBank = global.D1Exam120Bank;
    if (modeBank && modeBank.render(state.duration, bank().length, populateTopicSelects)) return;
    const q = ($('bankSearch') ? $('bankSearch').value : '').trim().toLowerCase();
    const lv = $('bankLevelFilter') ? $('bankLevelFilter').value : 'all';
    const fmt = $('bankFormatFilter') ? $('bankFormatFilter').value : 'all';
    const tp = $('bankTopicFilter') ? $('bankTopicFilter').value : 'all';

    const items = bank().filter(function (item) {
      if (lv !== 'all' && item.level !== lv) return false;
      if (fmt === 'long' && item.format !== 'long') return false;
      if (fmt === 'standard' && item.format === 'long') return false;
      if (tp !== 'all' && item.topic !== tp) return false;
      if (q) {
        const hay = (item.code + ' ' + item.title + ' ' + item.topic + ' ' + item.story + ' ' +
          (item.sprites || []).map(function (s) { return s.name; }).join(' ')).toLowerCase();
        if (hay.indexOf(q) < 0) return false;
      }
      return true;
    });

    const badge = $('bankCountBadge');
    if (badge) badge.textContent = modeBank ? modeBank.countText(60, items.length, bank().length, bank().length) : items.length + ' / ' + bank().length + ' ' + T('bankUnit');

    if (!items.length) {
      listEl.innerHTML = '<div class="card"><p style="margin:0;color:var(--muted)">' + T('bankEmpty') + '</p></div>';
      return;
    }

    listEl.innerHTML = items.map(function (item) {
      const spNames = (item.sprites || []).map(function (s) { return s.name; }).join(', ');
      const longBadge = item.format === 'long' ? '<span class="pill pill-long">' + T('longBadge') + '</span>' : '';
      const topicTxt = global.D1I18n && global.D1I18n.topicLabel ? global.D1I18n.topicLabel(item.topic) : item.topic;
      const lvTxt = global.D1I18n && global.D1I18n.levelLabel ? global.D1I18n.levelLabel(item.level) : item.levelLabel;
      return '<article class="bank-item">' +
        '<div class="row">' +
          '<span class="pill pill-code">' + item.code + '</span>' +
          '<span class="pill ' + levelBadgeClass(item.level) + '">' + lvTxt + '</span>' +
          longBadge +
          '<span class="pill pill-topic">' + topicTxt + '</span>' +
        '</div>' +
        '<h3>' + item.title + '</h3>' +
        '<p class="story-snippet">' + item.story + '</p>' +
        '<div style="font-size:0.8rem;color:var(--muted)"><b>Nhân vật:</b> ' + spNames + '</div>' +
        '<div class="bank-item-foot">' +
          '<span style="font-size:0.8rem;color:var(--muted)"">' + T('bankMeta') + '</span>' +
          '<div class="row">' +
            '<button type="button" class="btn-sm" data-act="view-sample" data-code="' + item.code + '"">' + T('btnViewSample') + '</button>' +
            '<button type="button" class="btn-primary btn-sm" data-act="edit-compose" data-code="' + item.code + '"">' + T('btnEditCompose') + '</button>' +
          '</div>' +
        '</div>' +
      '</article>';
    }).join('');
  }

  /* ===== SOẠN ĐỀ & BIÊN TẬP (CẦN PIN) ===== */
  function refreshScenarioSelect() {
    const sel = $('cfgScenario');
    if (!sel) return;
    const lv = $('cfgLevel') ? $('cfgLevel').value : 'all';
    const tp = $('cfgTopic') ? $('cfgTopic').value : 'all';
    const filtered = bank().filter(function (x) {
      return (lv === 'all' || x.level === lv) && (tp === 'all' || x.topic === tp);
    });
    sel.innerHTML = filtered.map(function (x) {
      return '<option value="' + x.code + '">[' + x.code + ' · ' + x.levelLabel + '] ' + x.title + '</option>';
    }).join('');
    if (state.currentExam && filtered.some(function (x) { return x.code === state.currentExam.sourceCode; })) {
      sel.value = state.currentExam.sourceCode;
    }
  }

  function renderRubricEditor() {
    const box = $('rubricEditor');
    if (!box || !state.currentExam) return;
    const rows = state.currentExam.rubric || [];
    box.innerHTML = rows.map(function (r, idx) {
      return '<div class="rubric-editor-row" data-ridx="' + idx + '">' +
        '<input type="text" class="rub-text" value="' + String(r.criteria || '').replace(/"/g, '&quot;') + '">' +
        '<input type="number" class="rub-pts" min="0.25" max="10" step="0.25" value="' + Number(r.maxPoints || 0) + '">' +
        '<button type="button" class="btn-danger btn-sm rub-del" title="' + T('rubricDeleteTitle') + '" style="padding:6px 0">×</button>' +
      '</div>';
    }).join('');
    updateRubricSum();
  }

  function updateRubricSum() {
    const badge = $('rubricSumBadge');
    if (!badge || !state.currentExam) return;
    const total = global.D1Export.sumRubric(state.currentExam);
    const ok = Math.abs(total - 10) < 1e-6;
    badge.className = 'sum-badge ' + (ok ? 'sum-ok' : 'sum-bad');
    badge.textContent = T(ok ? 'rubricSum' : 'rubricSumBad', global.D1Export.fmtPt(total));
  }

  function updateSimilarityBanner() {
    const el = $('similarityWarning');
    if (!el || !state.currentExam || !global.D1History) return;
    const res = global.D1History.checkSimilarity(state.currentExam);
    if (res.similar) {
      el.hidden = false;
      el.innerHTML = T('similarityWarn', res.reason);
    } else {
      el.hidden = true;
      el.textContent = '';
    }
  }

  function loadExamIntoForm(exam) {
    state.currentExam = cloneExam(exam);
    if ($('edCode')) $('edCode').value = state.currentExam.code || 'D1-001';
    if ($('edYear')) $('edYear').value = state.currentExam.year || '2026-2027';
    setComposeDuration('60');
    if ($('edSubmitFile')) $('edSubmitFile').value = state.currentExam.submitFile || 'D1.sb3';
    if ($('edContestName')) $('edContestName').value = state.currentExam.contestName;
    if ($('edPrintUnit')) $('edPrintUnit').value = state.currentExam.unitName;
    if ($('edTitle')) $('edTitle').value = state.currentExam.title || '';
    if ($('edBackdrops')) $('edBackdrops').value = (state.currentExam.backdrops || []).map(function (b) { return b.name; }).join(', ');
    if ($('edSprites')) $('edSprites').value = (state.currentExam.sprites || []).map(function (s) { return s.name; }).join(', ');
    if ($('edStory')) $('edStory').value = state.currentExam.story || '';
    if ($('edPart1')) $('edPart1').value = (state.currentExam.part1 || []).join('\n');
    if ($('edPart2')) $('edPart2').value = (state.currentExam.part2 || []).join('\n');
    renderRubricEditor();
    updateSimilarityBanner();
  }

  function syncFormToCurrentExam() {
    if (!state.currentExam) return;
    const ex = state.currentExam;
    ex.code = ($('edCode').value || ex.code || 'D1-001').trim();
    ex.year = ($('edYear').value || '2026-2027').trim();
    // Selector chooses a bank, not the saved duration of an existing exam.
    ex.duration = Math.max(30, Number(ex.duration) || 60);
    ex.submitFile = ($('edSubmitFile').value || 'D1.sb3').trim();
    ex.contestName = $('edContestName').value.trim() || DEFAULT_CONTEST;
    ex.title = ($('edTitle').value || ex.title || '').trim().toUpperCase();
    ex.story = ($('edStory').value || '').trim();
    ex.part1 = ($('edPart1').value || '').split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
    ex.part2 = ($('edPart2').value || '').split('\n').map(function (s) { return s.trim(); }).filter(Boolean);

    const bdNames = ($('edBackdrops').value || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
    if (bdNames.length) {
      ex.backdrops = bdNames.map(function (nm, idx) {
        const prev = (ex.backdrops && ex.backdrops[idx]) || { assetKey: 'bluesky' };
        return { name: nm, assetKey: prev.assetKey || 'bluesky' };
      });
    }

    const spNames = ($('edSprites').value || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
    if (spNames.length) {
      ex.sprites = spNames.map(function (nm, idx) {
        const prev = (ex.sprites && ex.sprites[idx]) || { assetKey: 'cat', role: 'Nhân vật', x: -120 + idx * 90, y: 0, size: 75, needSprite3: idx > 0 };
        return Object.assign({}, prev, { name: nm });
      });
    }

    const rubRows = [];
    document.querySelectorAll('#rubricEditor .rubric-editor-row').forEach(function (row) {
      const c = row.querySelector('.rub-text').value.trim();
      const p = Number(row.querySelector('.rub-pts').value) || 0;
      if (c) rubRows.push({ criteria: c, maxPoints: Math.round(p * 100) / 100 });
    });
    if (rubRows.length) ex.rubric = rubRows;
    updateRubricSum();
    updateSimilarityBanner();
  }

  function pickRandomExam(levelFilter, topicFilter) {
    const lv = levelFilter || 'all';
    const tp = topicFilter || 'all';
    const pool = bank().filter(function (x) {
      return (lv === 'all' || x.level === lv) && (tp === 'all' || x.topic === tp);
    });
    if (!pool.length) return bank()[0];
    const used = new Set((global.D1History ? global.D1History.list() : []).map(function (h) {
      return h.exam && (h.exam.sourceCode || h.exam.code);
    }));
    const fresh = pool.filter(function (x) { return !used.has(x.code); });
    const srcPool = fresh.length ? fresh : pool;
    const picked = srcPool[Math.floor(Math.random() * srcPool.length)];
    return cloneExam(picked);
  }

  function balanceRubricTo10() {
    if (!state.currentExam || !state.currentExam.rubric || !state.currentExam.rubric.length) return;
    syncFormToCurrentExam();
    const list = state.currentExam.rubric;
    const total = global.D1Export.sumRubric(state.currentExam);
    const diff = Math.round((10 - total) * 4) / 4;
    if (Math.abs(diff) < 1e-6) {
      showToast(T('toastRubricOk'));
      return;
    }
    const target = list[0];
    const nextVal = Math.max(0.25, Math.round((Number(target.maxPoints || 0) + diff) * 4) / 4);
    target.maxPoints = nextVal;
    const remain = Math.round((10 - global.D1Export.sumRubric(state.currentExam)) * 4) / 4;
    if (Math.abs(remain) > 1e-6 && list.length > 1) {
      list[list.length - 1].maxPoints = Math.max(0.25, Math.round((list[list.length - 1].maxPoints + remain) * 4) / 4);
    }
    renderRubricEditor();
    showToast(T('toastRubricBalanced'));
  }

  function shuffleFlavor() {
    if (!state.currentExam) return;
    syncFormToCurrentExam();
    const ex = state.currentExam;
    if (ex.templateType !== 'draw_stage' && ex.backdrops && ex.backdrops.length) {
      const altBd = ALT_BACKDROPS[Math.floor(Math.random() * ALT_BACKDROPS.length)];
      ex.backdrops[0] = { name: altBd.name, assetKey: altBd.assetKey };
    }
    if (ex.templateType !== 'draw_stage' && ex.sprites && ex.sprites.length) {
      const altPl = ALT_PLAYERS[Math.floor(Math.random() * ALT_PLAYERS.length)];
      const oldName = ex.sprites[0].name;
      ex.sprites[0].name = altPl.name;
      ex.sprites[0].assetKey = altPl.assetKey;
      if (oldName && oldName !== altPl.name) {
        ex.story = ex.story.split(oldName).join(altPl.name);
        ex.part1 = ex.part1.map(function (ln) { return ln.split(oldName).join(altPl.name); });
      }
    }
    loadExamIntoForm(ex);
    showToast(T('toastShuffle'));
  }

  /* ===== XEM ĐỀ & ĐÁP ÁN ===== */
  const uiText = (vi,en) => isEn() ? en : vi;
  const htmlText = value => String(value ?? '').replace(/[&<>"']/g,ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  let paper120 = null;

  function renderPreviewPaper() {
    const sheet = $('examPaperSheet'), hdr = $('previewHeaderTitle');
    setStatus('exportStatusBar', '');
    paper120 = null;
    if (state.duration === 120) {
      const record = global.D1Exam120UI.snapshot(false);
      hdr.textContent = record ? T('previewHeader', record.title, record.code) : T('previewTitle');
      const surface = document.createElement('div');
      surface.className = 'd120-preview';
      const info = document.createElement('p');
      info.className = 'd120-paper-load';
      info.textContent = record ? uiText('Đang tải đề 120 phút…','Loading the 120-minute exam…') : uiText('Chưa chọn đề.','No exam selected.');
      surface.append(info); sheet.replaceChildren(surface);
      if (!record) return;
      const run = {record, surface};
      paper120 = run;
      run.ready = global.D1Exam120UI.resolve(record).then(async exam => {
        if (paper120 !== run || !isUnlocked()) throw new Error('Cancelled');
        await global.D1Paper120.render(exam, surface);
        return exam;
      });
      run.ready.catch(() => {
        if (paper120 === run) {
          setStatus('exportStatusBar', uiText('Chưa tải đủ nội dung đề. Thử mở lại Xem đề thi.','Could not load the full exam. Reopen Exam Paper to retry.'), true);
        }
      });
      return;
    }
    if (!state.currentExam && bank().length) state.currentExam = cloneExam(bank()[0]);
    if (sheet && state.currentExam) sheet.innerHTML = global.D1Export.renderExamPaperHtml(state.currentExam);
    if (hdr && state.currentExam) hdr.textContent = T('previewHeader', state.currentExam.title, state.currentExam.code);
  }

  function renderAnswerPaper() {
    const sheet = $('answerPaperSheet'), actions = $('answer120Actions'), btn = $('btnDlTeacher120');
    const is120 = state.duration === 120;
    actions.hidden = !is120;
    $('btnPrintAnswer').parentElement.hidden = is120;
    btn.textContent = uiText('Tải ZIP giáo viên','Download teacher ZIP');
    if (is120) {
      const record = global.D1Exam120UI.snapshot(false);
      sheet.textContent = record ? record.code + ' · ' + record.title : uiText('Chưa chọn đề.','No exam selected.');
      setStatus('answerStatusBar', uiText('Đáp án Scratch, hướng dẫn chấm và bảng thử nằm trong ZIP giáo viên của đề đang chọn.','The teacher ZIP contains the selected exam’s Scratch answer, grading guide and test cases.'));
      return;
    }
    setStatus('answerStatusBar', '');
    if (!state.currentExam && bank().length) state.currentExam = cloneExam(bank()[0]);
    if (sheet && state.currentExam) sheet.innerHTML = global.D1Export.renderAnswerPaperHtml(state.currentExam);
  }

  async function do120Export(type) {
    const run = paper120;
    if (!run) return;
    const messages = {word:'statusWordMaking', pdf:'statusPdfMaking', zip:'statusZipMaking'};
    if (messages[type]) setStatus('exportStatusBar', T(messages[type]) + T('examContentNote'));
    try {
      const exam = await run.ready;
      if (!isUnlocked() || paper120 !== run) return;
      if (type === 'print') { printPane('pane-preview'); return; }
      const slug = global.D1Export.slugFile(exam.code);
      let blob, filename;
      const files = global.D1Exam120Pack;
      const getPdf = () => run.pdf ||= global.D1Paper120.exportPdf(exam, run.surface).catch(err => { run.pdf = null; throw err; });
      const getWord = () => run.word ||= global.D1Paper120.exportDocx(exam).catch(err => { run.word = null; throw err; });
      if (type === 'word') {
        blob = await getWord();
        filename = 'De-thi-' + slug + '.docx';
      } else if (type === 'pdf') {
        blob = await getPdf();
        filename = 'De-thi-' + slug + '.pdf';
      } else if (type === 'starter') {
        blob = await files.starter(exam.sourceCode);
        filename = slug + '_khoi_dau.sb3';
      } else if (type === 'sprites') {
        blob = await files.sprites(exam.sourceCode);
        filename = slug + '_nhan_vat_sprite3.zip';
      } else if (type === 'zip') {
        const [pdf, word] = await Promise.all([getPdf(), getWord()]);
        blob = await files.student(exam.sourceCode, {pdf, word});
        filename = slug + '_HocSinh.zip';
      }
      if (!isUnlocked() || paper120 !== run || !blob) return;
      global.D1Zip.downloadBlob(blob, filename);
      setStatus('exportStatusBar', uiText('Đã xuất: ','Exported: ') + filename);
    } catch (err) {
      if (paper120 === run) setStatus('exportStatusBar', uiText('Chưa xuất được tệp. Kiểm tra kết nối và thử lại.','Could not export the file. Check the connection and try again.'), true);
    }
  }

  /* ===== LỊCH SỬ ===== */
  function renderHistoryList() {
    const box = $('historyList');
    if (!box || !global.D1History) return;
    const q = ($('historySearch') ? $('historySearch').value : '').trim().toLowerCase();
    const list = global.D1History.list().filter(function (item) {
      if (!q) return true;
      const hay = (item.code + ' ' + item.title + ' ' + item.year + ' ' + item.levelLabel + ' ' + (item.exam?.duration || 60)).toLowerCase();
      return hay.indexOf(q) >= 0;
    });
    if (!list.length) {
      box.innerHTML = '<div class="notice-box">' + T('historyEmpty') + '</div>';
      return;
    }
    box.innerHTML = list.map(function (item) {
      const dt = item.savedAt ? new Date(item.savedAt).toLocaleString(isEn() ? 'en-GB' : 'vi-VN') : '';
      const lvMap = { 'Dễ': T('levelEasy'), 'Trung bình': T('levelMedium'), 'Nâng cao': T('levelHard') };
      const lvTxt = lvMap[item.levelLabel] || item.levelLabel;
      return '<div class="history-row">' +
        '<div>' +
          '<strong>' + htmlText(item.code) + ' · ' + htmlText(item.title) + '</strong>' +
          '<div style="font-size:0.82rem;color:var(--muted)">' + htmlText(T('historyMeta', lvTxt, item.year, dt)) + ' · ' + htmlText(item.exam?.duration || 60) + ' ' + uiText('phút','min') + '</div>' +
        '</div>' +
        '<div class="row">' +
          '<button type="button" class="btn-sm" data-hact="open-preview" data-hid="' + htmlText(item.id) + '"">' + T('btnViewExam') + '</button>' +
          '<button type="button" class="btn-primary btn-sm" data-hact="open-compose" data-hid="' + htmlText(item.id) + '"">' + T('btnOpenEdit') + '</button>' +
          '<button type="button" class="btn-danger btn-sm" data-hact="delete" data-hid="' + htmlText(item.id) + '"">' + T('btnDelete') + '</button>' +
        '</div>' +
      '</div>';
    }).join('');
  }

  function setComposeDuration(value) {
    const control = $('edDuration');
    if (!control) return;
    const is120 = String(value) === '120';
    state.duration = is120 ? 120 : 60;
    control.value = is120 ? '120' : '60';
    if (global.D1Exam120UI) global.D1Exam120UI.setMode(is120 && isUnlocked());
  }

  function renderTab(tab) {
    if (tab === 'bank') renderBankList();
    else if (tab === 'compose') {
      if (!state.currentExam && bank().length) loadExamIntoForm(bank()[0]);
      refreshScenarioSelect();
      updateSimilarityBanner();
      setComposeDuration($('edDuration').value);
    } else if (tab === 'preview') renderPreviewPaper();
    else if (tab === 'answer') renderAnswerPaper();
    else if (tab === 'history') renderHistoryList();
  }

  function updateTotalBankCount() {
    const countEl = $('statBankCount');
    const extra = Array.isArray(global.D1Exam120) ? global.D1Exam120.length : 0;
    if (countEl && bank().length) countEl.textContent = (bank().length + extra).toLocaleString(isEn() ? 'en-US' : 'vi-VN');
  }

  function printPane(paneId) {
    document.querySelectorAll('.tab-pane').forEach(function (p) {
      p.classList.toggle('print-active', p.id === paneId);
    });
    window.print();
  }

  function setStatus(id, msg, isErr) {
    const el = $(id);
    if (!el) return;
    if (!msg) { el.hidden = true; el.textContent = ''; return; }
    el.hidden = false;
    el.className = 'notice-box ' + (isErr ? 'notice-err' : 'notice-ok');
    el.textContent = msg;
  }

  /* ===== KHỞI TẠO SỰ KIỆN ===== */
  function initApp() {
    let savedTheme = 'auto';
    try { savedTheme = localStorage.getItem(LS_THEME) || 'auto'; } catch (_) {}
    applyTheme(savedTheme);
    if (window.matchMedia) {
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      if (mq.addEventListener) {
        mq.addEventListener('change', function () {
          if (state.themePref === 'auto') applyTheme('auto');
        });
      }
    }
    if (global.D1I18n) global.D1I18n.applyDom();
    updateLockUI();

    updateTotalBankCount();
    const illCountEl = $('statIllustCount');
    if (illCountEl && bank().length) {
      const totalIll = bank().reduce(function (acc, item) {
        return acc + ((item.illustrations && item.illustrations.mid) ? 3 : 2);
      }, 0);
      illCountEl.textContent = totalIll.toLocaleString(isEn() ? 'en-US' : 'vi-VN');
    }

    startQuotes();

    // Hộp thoại Giấy phép và ghi công
    document.querySelectorAll('.btn-open-license').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const dlg = $('licenseDialog');
        if (dlg && typeof dlg.showModal === 'function') dlg.showModal();
      });
    });
    if ($('licenseClose')) {
      $('licenseClose').addEventListener('click', function () {
        if ($('licenseDialog')) $('licenseDialog').close();
      });
    }

    populateTopicSelects();
    if (bank().length) loadExamIntoForm(bank()[0]);
    refreshScenarioSelect();

    // Theme, Lang (lật nhẹ trục ngang 260ms), Lock (rung nhẹ + bật quai khóa 280ms)
    document.querySelectorAll('.theme-btn').forEach(function (btn) { btn.addEventListener('click', cycleTheme); });
    document.querySelectorAll('.btn-lang').forEach(function (btn) {
      btn.addEventListener('click', function () {
        function afterToggle() {
          applyTheme(state.themePref);
          updateLockUI();
          populateTopicSelects();
          refreshScenarioSelect();
          renderBankList();
          renderHistoryList();
          renderRubricEditor();
          updateSimilarityBanner();
          const illEl = $('statIllustCount');
          if (illEl && bank().length) {
            const totIll = bank().reduce(function (acc, item) { return acc + ((item.illustrations && item.illustrations.mid) ? 3 : 2); }, 0);
            illEl.textContent = totIll.toLocaleString(isEn() ? 'en-US' : 'vi-VN');
          }
          if (state.activeTab === 'preview') renderPreviewPaper();
          if (state.activeTab === 'answer') renderAnswerPaper();
          updateTotalBankCount();
          if (global.D1Exam120UI) global.D1Exam120UI.render();
        }
        if (prefersReducedMotion()) {
          if (global.D1I18n) global.D1I18n.toggleLang();
          afterToggle();
          return;
        }
        const btns = document.querySelectorAll('.btn-lang');
        btns.forEach(function (b) { b.classList.add('is-flipping'); });
        setTimeout(function () {
          if (global.D1I18n) global.D1I18n.toggleLang();
          afterToggle();
          btns.forEach(function (b) { b.classList.remove('is-flipping'); });
        }, 135);
      });
    });
    document.querySelectorAll('.btn-lock').forEach(function (btn) {
      btn.addEventListener('click', function () {
        shakeLockButtons();
        if (isUnlocked()) {
          if(global.THTPreview?.guest)previewUnlocked=false;else global.D1Pin.setUnlocked(false);
          updateLockUI();
          showWelcome();
          try {
            if (window.history && typeof window.history.replaceState === 'function') {
              window.history.replaceState(null, '', '#welcome');
            }
          } catch (_) {}
          if(!global.THTPreview?.guest)showToast(T('toastLocked'));
        } else {
          requirePin(function () {
            updateLockUI();
            if(!global.THTPreview?.guest)showToast(T('toastUnlocked'));
          });
        }
      });
    });

    // Welcome CTA — MỌI lối vào (kể cả Xem đề mẫu công khai & Soạn nhanh) đều qua mã PIN
    if ($('btnStartApp')) {
      $('btnStartApp').addEventListener('click', function () {
        requirePin(function () { updateLockUI(); setComposeDuration('60'); openApp('compose'); });
      });
    }
    if ($('edDuration')) {
      $('edDuration').addEventListener('change', function () {
        if (isUnlocked()) setComposeDuration(this.value);
      });
    }
    if (global.D1Exam120UI) global.D1Exam120UI.init({
      preview: function () { requirePin(function () { switchTab('preview'); }); },
      save: function (record) {
        requirePin(function () {
          if (global.D1History.save(record)) showToast(T('toastSavedHistory', record.code));
          else showToast(uiText('Không lưu được lịch sử trên trình duyệt này.','Could not save history in this browser.'));
        });
      }
    });
    if ($('btnPublicBank')) {
      $('btnPublicBank').addEventListener('click', function () {
        requirePin(function () { updateLockUI(); openApp('bank'); });
      });
    }
    document.querySelectorAll('.w-quick-btn[data-quick-level]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const lv = btn.getAttribute('data-quick-level');
        requirePin(function () {
          updateLockUI();
          if ($('cfgLevel')) $('cfgLevel').value = lv;
          loadExamIntoForm(pickRandomExam(lv, 'all'));
          openApp('compose');
          showToast(T('toastRandomPicked', state.currentExam.title));
        });
      });
    });

    if ($('btnBackWelcome')) {
      $('btnBackWelcome').addEventListener('click', function (e) {
        e.preventDefault();
        showWelcome();
        try {
          if (window.history && typeof window.history.replaceState === 'function') {
            window.history.replaceState(null, '', '#welcome');
          }
        } catch (_) {}
      });
    }

    // Chặn toàn bộ lối vào qua URL hash, query param, nút Back/Forward trình duyệt và phím tắt khi chưa mở khóa
    window.addEventListener('hashchange', enforceRouteGuard);
    window.addEventListener('popstate', enforceRouteGuard);
    document.addEventListener('keydown', function (e) {
      if (isUnlocked()) return;
      const k = String(e.key || '').toLowerCase();
      if ((e.ctrlKey || e.metaKey) && k === 'p') {
        e.preventDefault();
        requirePin(function () { updateLockUI(); openApp('preview'); });
      } else if (e.altKey && ['1', '2', '3', '4', '5', '6'].indexOf(k) >= 0) {
        e.preventDefault();
        const tabs = ['compose', 'bank', 'preview', 'answer', 'history', 'about'];
        const t = tabs[Number(k) - 1] || 'compose';
        requirePin(function () { updateLockUI(); openApp(t); });
      }
    });
    enforceRouteGuard();

    // Navigation tabs
    document.querySelectorAll('#navTabs button[data-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () { switchTab(btn.getAttribute('data-tab')); });
    });
    document.querySelectorAll('#navTabs button[data-href]').forEach(function (btn) {
      btn.addEventListener('click', function () { window.location.href = btn.getAttribute('data-href'); });
    });

    // Reuse the same teacher verifier, but require a fresh PIN for each unit edit.
    const unitDialog = $('unitDialog'), unitInput = $('unitInput');
    let unitEdit = null;
    function targetStillOpen(target) {
      return isUnlocked() && state.activeTab === 'compose' && state.duration === target.duration &&
        (target.duration === 60 ? state.currentExam === target.draft :
         global.D1Exam120UI.snapshot(false)?.code === target.code);
    }
    document.querySelectorAll('[data-unit-edit]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const draft = state.duration === 120 ? global.D1Exam120UI.snapshot(false) : state.currentExam;
        if (!draft || state.activeTab !== 'compose') return;
        const target = {duration: state.duration, code: draft.code, draft};
        requirePin(function () {
          if (!targetStillOpen(target)) return;
          unitEdit = target;
          unitInput.value = safeUnit(draft.unitName);
          unitInput.setCustomValidity('');
          unitDialog.showModal();
          unitInput.focus();
        }, true);
      });
    });
    function commitUnit(raw) {
      const target = unitEdit;
      if (!target || !unitDialog.open || !targetStillOpen(target)) return;
      const value = safeUnit(raw);
      if (target.duration === 120) {
        global.D1Exam120UI.setUnit(value);
      } else {
        state.currentExam.unitName = value;
        $('edPrintUnit').value = value;
      }
      unitEdit = null;
      unitDialog.close();
    }
    $('unitForm').addEventListener('submit', function (e) {
      e.preventDefault();
      if (safeUnit(unitInput.value)) commitUnit(unitInput.value);
      else {
        unitInput.setCustomValidity(T('unitName'));
        unitInput.reportValidity();
      }
    });
    unitInput.addEventListener('input', () => unitInput.setCustomValidity(''));
    $('unitHide').addEventListener('click', () => commitUnit(''));
    $('unitReset').addEventListener('click', () => commitUnit(DEFAULT_UNIT));
    $('unitCancel').addEventListener('click', () => { unitEdit = null; unitDialog.close(); });
    unitDialog.addEventListener('cancel', () => { unitEdit = null; });

    // PIN dialog
    $('pinDialog').addEventListener('cancel', () => { state.pendingPinAction = null; });
    let pinSubmitting = false;
    if ($('pinClose')) {
      $('pinClose').addEventListener('click', function () {
        state.pendingPinAction = null;
        if ($('pinDialog')) $('pinDialog').close();
      });
    }
    if ($('pinForm')) {
      $('pinForm').addEventListener('submit', async function (e) {
        e.preventDefault();
        const inp = $('pinInput');
        const notice = $('pinNotice');
        const act = state.pendingPinAction;
        if (!act || pinSubmitting) return;
        pinSubmitting = true;
        let res;
        try {
          res = await global.D1Pin.verify(inp ? inp.value : '');
        } catch (_) {
          if (notice) notice.textContent = uiText('Chưa xác nhận được mã PIN. Thử lại.', 'Could not verify the PIN. Try again.');
          return;
        } finally {
          pinSubmitting = false;
          if (inp) inp.value = '';
        }
        if (act !== state.pendingPinAction) return;
        if (res.ok) {
          if ($('pinDialog')) $('pinDialog').close();
          updateLockUI();
          state.pendingPinAction = null;
          if (typeof act === 'function') act();
        } else if (res.lockedSec) {
          if (notice) notice.textContent = global.D1I18n.t('pinLocked', res.lockedSec);
        } else {
          if (notice) notice.textContent = global.D1I18n.t('pinWrong', res.left);
          if (inp) { inp.value = ''; inp.focus(); }
        }
      });
    }

    // Bank filters & delegation
    ['bankSearch', 'bankLevelFilter', 'bankFormatFilter', 'bankTopicFilter'].forEach(function (id) {
      const el = $(id);
      if (el) el.addEventListener(id === 'bankSearch' ? 'input' : 'change', renderBankList);
    });
    if ($('bankList')) {
      $('bankList').addEventListener('click', function (e) {
        const btn = e.target.closest('button[data-act]');
        if (!btn) return;
        const code = btn.getAttribute('data-code');
        if (btn.dataset.bankDuration === '120') {
          requirePin(function () {
            setComposeDuration(120);
            if (global.D1Exam120UI.restore({code})) switchTab(btn.dataset.act === 'view-sample' ? 'preview' : 'compose');
          });
          return;
        }
        const found = bank().find(function (x) { return x.code === code; });
        if (!found) return;
        if (btn.getAttribute('data-act') === 'view-sample') {
          loadExamIntoForm(found);
          switchTab('preview');
        } else if (btn.getAttribute('data-act') === 'edit-compose') {
          requirePin(function () {
            updateLockUI();
            loadExamIntoForm(found);
            switchTab('compose');
          });
        }
      });
    }

    // Compose controls
    ['cfgLevel', 'cfgTopic'].forEach(function (id) {
      if ($(id)) $(id).addEventListener('change', refreshScenarioSelect);
    });
    if ($('cfgScenario')) {
      $('cfgScenario').addEventListener('change', function () {
        const code = $('cfgScenario').value;
        const found = bank().find(function (x) { return x.code === code; });
        if (found) loadExamIntoForm(found);
      });
    }
    if ($('btnRandomExam')) {
      $('btnRandomExam').addEventListener('click', function () {
        const lv = $('cfgLevel') ? $('cfgLevel').value : 'all';
        const tp = $('cfgTopic') ? $('cfgTopic').value : 'all';
        const picked = pickRandomExam(lv, tp);
        loadExamIntoForm(picked);
        refreshScenarioSelect();
        showToast(T('toastRandomCreated', picked.title));
      });
    }
    if ($('btnShuffleFlavor')) $('btnShuffleFlavor').addEventListener('click', shuffleFlavor);
    if ($('btnResetScenario')) {
      $('btnResetScenario').addEventListener('click', function () {
        const sc = state.currentExam && state.currentExam.sourceCode;
        const orig = bank().find(function (x) { return x.code === sc; }) || bank()[0];
        if (orig) { loadExamIntoForm(Object.assign({}, orig, {unitName: state.currentExam.unitName})); showToast(T('toastReset')); }
      });
    }

    // Live rubric editor events
    if ($('rubricEditor')) {
      $('rubricEditor').addEventListener('input', syncFormToCurrentExam);
      $('rubricEditor').addEventListener('click', function (e) {
        const del = e.target.closest('.rub-del');
        if (!del) return;
        const row = del.closest('.rubric-editor-row');
        const idx = Number(row.getAttribute('data-ridx'));
        if (state.currentExam.rubric.length <= 1) {
          showToast(T('toastKeepRubric'));
          return;
        }
        state.currentExam.rubric.splice(idx, 1);
        renderRubricEditor();
      });
    }
    if ($('btnAddRubric')) {
      $('btnAddRubric').addEventListener('click', function () {
        syncFormToCurrentExam();
        state.currentExam.rubric.push({ criteria: T('newRubricCriteria'), maxPoints: 0.5 });
        renderRubricEditor();
      });
    }
    if ($('btnBalanceRubric')) $('btnBalanceRubric').addEventListener('click', balanceRubricTo10);

    ['edCode', 'edTitle', 'edStory', 'edPart1'].forEach(function (id) {
      if ($(id)) $(id).addEventListener('input', syncFormToCurrentExam);
    });

    if ($('btnApplyCompose')) {
      $('btnApplyCompose').addEventListener('click', function () {
        syncFormToCurrentExam();
        const total = global.D1Export.sumRubric(state.currentExam);
        if (Math.abs(total - 10) > 1e-6) {
          showToast(T('toastRubricMust10', global.D1Export.fmtPt(total)));
          return;
        }
        switchTab('preview');
      });
    }
    if ($('btnSaveHistory')) {
      $('btnSaveHistory').addEventListener('click', function () {
        syncFormToCurrentExam();
        const total = global.D1Export.sumRubric(state.currentExam);
        if (Math.abs(total - 10) > 1e-6) {
          showToast(T('toastBalanceBeforeSave'));
          return;
        }
        if (!global.D1History.save(state.currentExam)) {
          showToast(uiText('Không lưu được lịch sử trên trình duyệt này.','Could not save history in this browser.'));
          return;
        }
        updateSimilarityBanner();
        showToast(T('toastSavedHistory', state.currentExam.code));
      });
    }

    // Export Exam actions (đều kiểm tra PIN trước khi thực thi)
    if ($('btnPrintExam')) $('btnPrintExam').addEventListener('click', function () { requirePin(function () { if (state.duration === 120) return do120Export('print'); printPane('pane-preview'); }); });
    if ($('btnDlExamDocx')) {
      $('btnDlExamDocx').addEventListener('click', function () {
        requirePin(async function () {
          if (state.duration === 120) return do120Export('word');
          const slug = global.D1Export.slugFile(state.currentExam.code);
          setStatus('exportStatusBar', T('statusWordMaking') + T('examContentNote'));
          const blob = await global.D1Export.buildExamDocxAsync(state.currentExam);
          global.D1Zip.downloadBlob(blob, 'De-thi-D1-' + slug + '.docx');
          setStatus('exportStatusBar', T('statusWordDone', 'De-thi-D1-' + slug + '.docx') + T('examContentNote'));
        });
      });
    }
    if ($('btnDlExamPdf')) {
      $('btnDlExamPdf').addEventListener('click', function () {
        requirePin(async function () {
          if (state.duration === 120) return do120Export('pdf');
          try {
            setStatus('exportStatusBar', T('statusPdfMaking') + T('examContentNote'));
            const slug = global.D1Export.slugFile(state.currentExam.code);
            const blob = await global.D1Export.renderElementToPdfBlob($('examPaperSheet'));
            global.D1Zip.downloadBlob(blob, 'De-thi-D1-' + slug + '.pdf');
            setStatus('exportStatusBar', T('statusPdfDone', 'De-thi-D1-' + slug + '.pdf') + T('examContentNote'));
          } catch (err) {
            setStatus('exportStatusBar', T('statusPdfFail'), true);
          }
        });
      });
    }
    if ($('btnDlStarterSb3')) {
      $('btnDlStarterSb3').addEventListener('click', function () {
        requirePin(function () {
          if (state.duration === 120) return do120Export('starter');
          const slug = global.D1Export.slugFile(state.currentExam.code);
          global.D1Zip.downloadBlob(global.D1ScratchGen.buildStarterSb3(state.currentExam), slug + '_khoi_dau.sb3');
          setStatus('exportStatusBar', T('statusSb3Done', slug + '_khoi_dau.sb3') + T('examContentNote'));
        });
      });
    }
    if ($('btnDlSprites')) {
      $('btnDlSprites').addEventListener('click', function () {
        requirePin(function () {
          if (state.duration === 120) return do120Export('sprites');
          const slug = global.D1Export.slugFile(state.currentExam.code);
          const sp3List = (state.currentExam.sprites || []).filter(function (s) { return s.needSprite3; });
          if (sp3List.length === 1) {
            const sp = sp3List[0];
            const fn = global.D1Export.slugFile(sp.name) + '.sprite3';
            global.D1Zip.downloadBlob(global.D1ScratchGen.buildSprite3(sp), fn);
            setStatus('exportStatusBar', T('statusSpriteDone', fn) + T('examContentNote'));
          } else {
            const bytes = global.D1Export.buildSpritesZipBytes(state.currentExam);
            global.D1Zip.downloadBlob(new Blob([bytes], { type: 'application/zip' }), slug + '_nhan_vat_sprite3.zip');
            setStatus('exportStatusBar', T('statusSpritesDone', slug + '_nhan_vat_sprite3.zip') + T('examContentNote'));
          }
        });
      });
    }
    if ($('btnDlFullZip')) {
      $('btnDlFullZip').addEventListener('click', function () {
        requirePin(async function () {
          if (state.duration === 120) return do120Export('zip');
          const unlocked = isUnlocked();
          const slug = global.D1Export.slugFile(state.currentExam.code);
          setStatus('exportStatusBar', T('statusZipMaking') + T('examContentNote'));
          const blob = await global.D1Export.buildFullPackageZipAsync(state.currentExam, unlocked);
          const fn = 'Tron-bo-D1-' + slug + (unlocked ? '-GV' : '-HS') + '.zip';
          global.D1Zip.downloadBlob(blob, fn);
          setStatus('exportStatusBar', T('statusZipDone', fn) + T('examContentNote'));
        });
      });
    }

    if ($('btnDlTeacher120')) $('btnDlTeacher120').addEventListener('click', function () {
      requirePin(async function () {
        const record = global.D1Exam120UI.snapshot(false);
        if (!record || state.duration !== 120) return;
        try {
          const file = await global.D1Exam120Pack.teacher(record.sourceCode);
          if (isUnlocked()) global.D1Zip.downloadBlob(file, record.sourceCode + '_GiaoVien.zip');
        } catch (_) {
          setStatus('answerStatusBar', uiText('Chưa tải được ZIP giáo viên.','Could not download the teacher ZIP.'), true);
        }
      });
    });

    // Export Answer actions (PIN protected tab)
    if ($('btnPrintAnswer')) $('btnPrintAnswer').addEventListener('click', function () { requirePin(function () { printPane('pane-answer'); }); });
    if ($('btnDlAnsDocx')) {
      $('btnDlAnsDocx').addEventListener('click', function () {
        requirePin(function () {
          const slug = global.D1Export.slugFile(state.currentExam.code);
          global.D1Zip.downloadBlob(global.D1Export.buildAnswerDocx(state.currentExam), 'Dap-an-D1-' + slug + '.docx');
          setStatus('answerStatusBar', T('statusAnsWordDone', 'Dap-an-D1-' + slug + '.docx') + T('examContentNote'));
        });
      });
    }
    if ($('btnDlAnsPdf')) {
      $('btnDlAnsPdf').addEventListener('click', function () {
        requirePin(async function () {
          try {
            setStatus('answerStatusBar', T('statusAnsPdfMaking') + T('examContentNote'));
            const slug = global.D1Export.slugFile(state.currentExam.code);
            const blob = await global.D1Export.renderElementToPdfBlob($('answerPaperSheet'));
            global.D1Zip.downloadBlob(blob, 'Dap-an-D1-' + slug + '.pdf');
            setStatus('answerStatusBar', T('statusAnsPdfDone', 'Dap-an-D1-' + slug + '.pdf') + T('examContentNote'));
          } catch (err) {
            setStatus('answerStatusBar', T('statusAnsPdfFail'), true);
          }
        });
      });
    }
    if ($('btnDlAnswerSb3')) {
      $('btnDlAnswerSb3').addEventListener('click', function () {
        requirePin(function () {
          const slug = global.D1Export.slugFile(state.currentExam.code);
          global.D1Zip.downloadBlob(global.D1ScratchGen.buildAnswerSb3(state.currentExam), slug + '_dap_an.sb3');
          setStatus('answerStatusBar', T('statusAnsSb3Done', slug + '_dap_an.sb3') + T('examContentNote'));
        });
      });
    }

    // History controls
    if ($('historySearch')) $('historySearch').addEventListener('input', renderHistoryList);
    if ($('historyList')) {
      $('historyList').addEventListener('click', function (e) {
        const btn = e.target.closest('button[data-hact]');
        if (!btn) return;
        const act = btn.getAttribute('data-hact');
        const id = btn.getAttribute('data-hid');
        const found = global.D1History.list().find(function (x) { return x.id === id; });
        if (act === 'delete') {
          global.D1History.remove(id);
          renderHistoryList();
          showToast(T('toastHistoryDeleted'));
        } else if (found && (act === 'open-preview' || act === 'open-compose')) {
          if (found.exam.kind === 'd1-120') {
            setComposeDuration(120);
            if (!global.D1Exam120UI.restore(found.exam)) {
              showToast(uiText('Không tìm thấy mẫu 120 phút đã lưu.','Could not locate the saved 120-minute scenario.'));
              return;
            }
          } else loadExamIntoForm(found.exam);
          switchTab(act === 'open-preview' ? 'preview' : 'compose');
        }
      });
    }
    if ($('btnExportHistory')) {
      $('btnExportHistory').addEventListener('click', function () {
        const json = global.D1History.exportJson();
        global.D1Zip.downloadBlob(new Blob([json], { type: 'application/json' }), 'lich-su-de-D1.json');
        showToast(T('toastHistoryExported'));
      });
    }
    if ($('btnImportHistory') && $('importHistoryFile')) {
      $('btnImportHistory').addEventListener('click', function () { $('importHistoryFile').click(); });
      $('importHistoryFile').addEventListener('change', function () {
        const file = $('importHistoryFile').files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function () {
          try {
            const res = global.D1History.importJson(reader.result);
            renderHistoryList();
            showToast(T('toastHistoryImported', res.added, res.total));
          } catch (err) {
            showToast(T('toastHistoryInvalid', err.message));
          }
          $('importHistoryFile').value = '';
        };
        reader.readAsText(file, 'utf-8');
      });
    }
    if ($('btnClearHistory')) {
      $('btnClearHistory').addEventListener('click', function () {
        global.D1History.clear();
        renderHistoryList();
        showToast(T('toastHistoryCleared'));
      });
    }
  }

  global.D1App = {
    state: state,
    showToast: showToast,
    applyTheme: applyTheme,
    requirePin: requirePin,
    openApp: openApp,
    switchTab: switchTab,
    updateLockUI: updateLockUI,
    loadExamIntoForm: loadExamIntoForm,
    syncFormToCurrentExam: syncFormToCurrentExam,
    pickRandomExam: pickRandomExam,
    balanceRubricTo10: balanceRubricTo10
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})(window);
