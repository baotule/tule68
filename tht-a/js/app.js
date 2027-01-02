/* ===== Ứng dụng Soạn đề Tin Học Trẻ Bảng A (Python Tiểu học) ===== */
(function (global) {
  'use strict';

  const U = global.THTUtils;
  const G = global.THTGrader;
  const M = global.THT_META;
  const { t, label, paint: translate, toggle, setLang, locale } = global.THTI18n;
  const X=global.THTExternal, XUI=global.THTExternalUI;
  const sampleExam=X.sample(global.THT_SAMPLE_0312);
  const external=exam=>exam?.source==='sample'||exam?.source==='external';
  let importNotice=null;
  const renderImportNotice=()=>{
    const note=$('externalNotice');
    note.hidden=!importNotice;
    note.dataset.error=String(!!importNotice?.error);
    note.textContent=importNotice?t(importNotice.message,...importNotice.args):'';
  };
  const showImportNotice=(message,error=false,args=[])=>{
    importNotice={message,error,args};renderImportNotice();
  };
  const $ = id => document.getElementById(id);
  let db, duplicateKey, generating = false;
  const sync = global.THTSyncUI;
  const failHistory = () => toast('Lỗi lưu lịch sử đề trên máy này.', true);
  const examProblem = id => (!external(state.currentExam)&&state.currentExam?.items.find(it => it.problem.id === id)?.problem) || state.bankMap[id];

  const appearance = global.THTAppearance;
  const LS_USED = (window.THTPreview?.key('tht-a1-used-ids') || 'tht-a1-used-ids');
  const LS_HIST = (window.THTPreview?.key('tht-a1-history') || 'tht-a1-history');
  const LS_SETTINGS = (window.THTPreview?.key('tht-a1-settings') || 'tht-a1-settings');
  const LS_CUSTOM_BANK = (window.THTPreview?.key('tht-a1-custom-bank') || 'tht-a1-custom-bank');

  const SS_PIN_UNLOCKED = 'tht-a1-pin-unlocked';
  const SS_PIN_FAILS = 'tht-a1-pin-fails';
  const SS_PIN_LOCK_UNTIL = 'tht-a1-pin-lock-until';
  const PIN_SALT = 'tule68-tht-a1:';
  const PIN_HASH = 'c290030edd0d8dfde33140c685543750438afd80d17f350665c0fd6ac9a66c56';
  const PIN_PROTECTED_TABS = {
    compose: true,
    view: true,
    answer: true,
    grade: true,
    bank: true,
    history: true,
    settings: true
  };
  const PIN_MAX_FAILS = 5;
  const PIN_LOCK_MS = 60000;

  let pinMemUnlocked = false;
  let lastPrintPane = null;
  let pinMemFails = 0;
  let pinMemLockUntil = 0;
  let pendingPinAction = null;
  let pinLockTimer = null;

  const DEFAULT_SETTINGS = {
    orgName: 'TRƯỜNG TH HUỲNH NGỌC HUỆ',
    schoolYear: '2026-2027',
    durPhuong: 90,
    durThanhPho: 100,
    durTinh: 120,
    timeLimitMs: 1500
  };

  const ICONS = {
    compose: '<svg class="ic" viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    view: '<svg class="ic" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
    key: '<svg class="ic" viewBox="0 0 24 24"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
    grade: '<svg class="ic" viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    bank: '<svg class="ic" viewBox="0 0 24 24"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',
    history: '<svg class="ic" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 15"/></svg>',
    settings: '<svg class="ic" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    refresh: '<svg class="ic" viewBox="0 0 24 24"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>',
    download: '<svg class="ic" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    print: '<svg class="ic" viewBox="0 0 24 24"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>',
    zip: '<svg class="ic" viewBox="0 0 24 24"><path d="M21 8v13H3V8"/><path d="M1 3h22v5H1z"/><path d="M10 12h4"/></svg>',
    play: '<svg class="ic" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>',
    copy: '<svg class="ic" viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    trash: '<svg class="ic" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>',
    upload: '<svg class="ic" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
    arrow: '<svg class="ic" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>'
  };

  const state = {
    bank: [],
    bankMap: {},
    usedIds: new Set(),
    history: [],
    legacyHistory: [],
    settings: Object.assign({}, DEFAULT_SETTINGS),
    activeTab: 'compose',
    cfg: {
      level: 'phuong',
      diff: 'mix', // easy | medium | hard | mix
      cats: [],    // empty = all mixed
      count: 4
    },
    currentExam: null,
    graderProblemId: null,
    gradingBusy: false,
    bankPage: 1,
    bankFilter: { q: '', diff: 'all', cat: 'all', out: 'all', extra: 'all' }
  };

  /* ===== STORAGE (localStorage cho cấu hình nhẹ, IndexedDB cho ngân hàng JSON cỡ lớn) ===== */
  async function loadStorage() {
    try {
      const s = JSON.parse(localStorage.getItem(LS_SETTINGS) || 'null');
      if (s && typeof s === 'object') {
        // Chuyển giá trị mặc định cũ sang mặc định mới
        if (s.schoolYear === '2026 - 2027') s.schoolYear = DEFAULT_SETTINGS.schoolYear;
        if (s.orgName === 'TRƯỜNG TIỂU HỌC HUỲNH NGỌC HUỆ') s.orgName = DEFAULT_SETTINGS.orgName;
        state.settings = Object.assign({}, DEFAULT_SETTINGS, s);
      }
    } catch (e) {
      toast('Cảnh báo: không đọc được cài đặt đã lưu (' + e.message + ').', true);
    }
    try {
      const u = JSON.parse(localStorage.getItem(LS_USED) || '[]');
      if (Array.isArray(u)) state.usedIds = new Set(u);
    } catch (_) {}
    try {
      const h = JSON.parse(localStorage.getItem(LS_HIST) || '[]');
      if (Array.isArray(h)) state.legacyHistory = h;
    } catch (_) {}

    let bank = global.THT_GET_DEFAULT_BANK();
    setBank(bank);

    // Chuyển dữ liệu cũ (nếu có) từ localStorage sang IndexedDB và tải ngân hàng tùy chỉnh từ IndexedDB
    if (global.THTStorage) {
      try {
        const legacy = localStorage.getItem(LS_CUSTOM_BANK);
        if (legacy) {
          const arr = JSON.parse(legacy);
          if (Array.isArray(arr) && arr.length > 0) {
            await global.THTStorage.saveCustomBank(arr);
            localStorage.removeItem(LS_CUSTOM_BANK);
          }
        }
        const custom = await global.THTStorage.loadCustomBank();
        if (Array.isArray(custom) && custom.length > 0) {
          const map = new Map(state.bank.map(function (p) { return [p.id, p]; }));
          custom.forEach(function (p) {
            if (p && p.id && p.title && p.solution && Array.isArray(p.tests)) {
              p._detailLoaded = true;
              p.testCount = p.tests.length;
              map.set(p.id, p);
            }
          });
          setBank(Array.from(map.values()));
          renderAll();
        }
      } catch (err) {
        toast('Lỗi tải ngân hàng tùy chỉnh từ IndexedDB: ' + (err && err.message ? err.message : String(err)), true);
      }
    }
  }

  function setBank(list) {
    state.bank = list;
    state.bankMap = {};
    list.forEach(function (p) { state.bankMap[p.id] = p; });
    // Prune used IDs that no longer exist
    const validUsed = new Set();
    state.usedIds.forEach(function (id) { if (state.bankMap[id]) validUsed.add(id); });
    state.usedIds = validUsed;
    saveUsed();
  }

  function saveUsed() {
    try { localStorage.setItem(LS_USED, JSON.stringify(Array.from(state.usedIds))); } catch (_) {}
  }
  function saveSettings() {
    try { localStorage.setItem(LS_SETTINGS, JSON.stringify(state.settings)); } catch (_) {}
  }

  /* ===== THEME ===== */
  const THEME_MODES = appearance.modes;
  const THEME_NAMES = appearance.names;
  let themeSwap = null;

  function applyTheme(pref, animateIcon = false, persist = true) {
    pref = appearance.paint(pref);
    if (persist) appearance.save(pref);
    const button = $('aTheme');
    const index = THEME_MODES.indexOf(pref);
    label(button, t('Giao diện') + ': ' + t(THEME_NAMES[index]));
    const glyph = appearance.glyph(pref);
    if (button.dataset.mode !== glyph) {
      button.toggleAttribute('data-animate-glyph', animateIcon);
      button.dataset.previous = button.dataset.mode;
      button.dataset.mode = glyph;
    }
  }

  function switchTheme(pref, persist = true) {
    const root = document.documentElement;
    const canMove = !document.documentElement.hasAttribute('data-still') && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (themeSwap) {
      themeSwap.transition.skipTransition();
      themeSwap = null;
      root.classList.remove('a-theme-crossfade');
    }
    // Chỉ trộn hai ảnh chụp nếu màu thực sự đổi; không chạy chuyển cảnh khi khởi động.
    // Trình duyệt cũ vẫn đổi màu ngay và xoay biểu tượng bằng CSS.
    if (!canMove || root.dataset.theme === appearance.resolve(pref) || !document.startViewTransition || document.hidden) {
      applyTheme(pref, canMove, persist);
      return;
    }
    root.classList.add('a-theme-crossfade');
    const swap = { pref, transition: null };
    themeSwap = swap;
    swap.transition = document.startViewTransition(() => {
      if (themeSwap === swap) applyTheme(pref, false, persist);
    });
    // ready có thể bị từ chối khi người dùng bấm tiếp hoặc chuyển sang tab khác.
    swap.transition.ready.catch(() => {});
    const finish = () => {
      if (themeSwap !== swap) return;
      themeSwap = null;
      root.classList.remove('a-theme-crossfade');
    };
    swap.transition.finished.then(finish, finish);
  }

  // Bám theo hệ thống khi đang ở chế độ Tự động: sự kiện change (kể cả Safari cũ dùng addListener),
  // khi quay lại tab / mở lại từ bộ nhớ đệm (pageshow, visibilitychange, focus) vì iPad có thể đổi sáng/tối lúc trang đang nền.
  function refreshAutoTheme() {
    const root = document.documentElement;
    const pref = themeSwap?.pref || root.dataset.themePref || 'auto';
    if (pref === 'auto' && !themeSwap && root.dataset.theme !== appearance.resolve(pref)) switchTheme(pref);
  }
  function watchSystemTheme() {
    appearance.watch(pref => {
      const current = themeSwap?.pref || document.documentElement.dataset.themePref;
      if (pref !== current) switchTheme(pref, false);
    }, refreshAutoTheme);
    window.addEventListener('pageshow', refreshAutoTheme);
    window.addEventListener('focus', refreshAutoTheme);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) refreshAutoTheme(); });
  }

  /* ===== TOAST (không chồng lặp, báo lỗi rõ) ===== */
  let toastTimer = null;
  function toast(msg, isError) {
    const wrap = document.getElementById('toastWrap');
    if (!wrap) return;
    wrap.innerHTML = '';
    if (toastTimer) { clearTimeout(toastTimer); toastTimer = null; }
    const el = document.createElement('div');
    el.className = 'toast' + (isError ? ' toast-err' : '');
    el.textContent = msg;
    wrap.appendChild(el);
    translate(el);
    toastTimer = setTimeout(function () {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s';
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 280);
    }, isError ? 5200 : 2800);
  }

  /* ===== SCORING & EXAM GENERATION ===== */
  function getLevelDuration(levelId) {
    if (levelId === 'phuong') return Number(state.settings.durPhuong) || 90;
    if (levelId === 'thanhpho') return Number(state.settings.durThanhPho) || 100;
    return Number(state.settings.durTinh) || 120;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function groupMatches(p,id){
    const group=document.getElementById(id).value;
    return group==='all'||Boolean(p.largeLimit)===(group==='advanced');
  }
  function groupLabel(p){
    if(typeof p.largeLimit!=='boolean')return '';
    return '<small><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 8l10-5 10 5-10 5zM6 10v7q6 5 12 0v-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg> '+(p.largeLimit?'Đội tuyển nâng cao':'Tiểu học')+'</small> ';
  }
  function pickOneProblem(opts) {
    const excludeIds = opts.excludeIds || new Set();
    const excludeCats = opts.excludeCats || new Set();
    const wantDiff = opts.diff; // easy | medium | hard | null
    const allowedCats = opts.cats && opts.cats.length ? new Set(opts.cats) : null;

    function filterPool(requireUnused, requireDiff, requireUniqueCat, requireCat) {
      return state.bank.filter(function (p) {
        if (!groupMatches(p,'composeGroup') || excludeIds.has(p.id)) return false;
        if (requireUnused && state.usedIds.has(p.id)) return false;
        if (requireDiff && wantDiff && p.difficulty !== wantDiff) return false;
        if (allowedCats && !allowedCats.has(p.category)) return false;
        if (requireUniqueCat && excludeCats.has(p.category)) return false;
        return true;
      });
    }

    const tiers = [
      [true, true, true, true],
      [true, true, false, true],
      [true, false, true, true],
      [true, false, false, true],
      [false, true, true, true],
      [false, true, false, true],
      [false, false, false, true],
      [false, false, false, false]
    ];

    for (let i = 0; i < tiers.length; i++) {
      const t = tiers[i];
      const pool = filterPool(t[0], t[1], t[2], t[3]);
      if (pool.length > 0) {
        return { problem: shuffle(pool)[0], wrappedUsed: !t[0] };
      }
    }
    return null;
  }

  const openHistory = async () => {
    db ||= await openExamHistory();
    return db;
  };
  const codeAfter = code => /^\d{1,14}$/.test(code) ? String(Number(code) + 1).padStart(Math.max(3, code.length), '0') : '001';
  const examSettings = () => state.currentExam ? { ...state.settings, schoolYear: state.currentExam.year, orgName: state.currentExam.orgName } : state.settings;
  const examFilename = (prefix, ext) => prefix + '_' + U.slugAscii(state.currentExam.year) + '_' + U.slugAscii(state.currentExam.code) + ext;
  const copy = object => JSON.parse(JSON.stringify(object));
  function selectExam(exam, view) {
    state.currentExam = exam;
    state.graderProblemId = external(exam)?null:exam.items[0]?.problem.id||null;
    renderAll();
    if (view) switchTab('view');
  }
  async function reloadHistory() {
    state.history = (await examStore.list(await openHistory())).filter(row => !row.deleted).sort((a,b) => b.createdAt-a.createdAt);
    renderHistory(); renderCounters(); translate();
  }
  async function migrateHistory() {
    if(!state.legacyHistory.length || await examStore.migrated(db))return;
    // Một giao dịch: lưu các mục cũ và dấu đã chuyển cùng lúc, không sửa bản dự phòng.
    const entries=[];
    for(const [i,h] of state.legacyHistory.slice().sort((a,b)=>new Date(a.createdAt)-new Date(b.createdAt)).entries()){
      const level = M.levels[h.level] ? h.level : 'phuong', lv = M.levels[level];
      const year = typeof h.year==='string'&&h.year.trim()?h.year:state.settings.schoolYear;
      const items = (h.problemIds || []).map((id,j)=>({problem:state.bankMap[id],points:h.points?.[j]??2.5})).filter(it=>it.problem);
      const createdAt=new Date(h.createdAt).getTime()||Date.now();
      let code = String(h.code || String(i+1).padStart(3,'0'));
      let serial=i+1;
      while(entries.some(e=>JSON.stringify(e.key)===JSON.stringify(examKey(year,code)))||await examStore.get(db,examKey(year,code))) code=String(++serial).padStart(3,'0');
      const missing=(h.problemIds||[]).filter(id=>!state.bankMap[id]);
      await global.THT_ENSURE_PROBLEMS_DETAIL(items.map(it=>it.problem));
      entries.push({ key:examKey(year,code), year, code, orgName:state.settings.orgName,
        id:String(h.id||'DE-'+createdAt), createdAt, updatedAt:createdAt, level, levelLabel:h.levelLabel||lv.label,
        duration:h.duration||getLevelDuration(level), totalPoints:h.totalPoints||lv.totalPoints, scaleDesc:lv.scaleDesc, items:copy(items), ...(missing.length?{missingIds:missing,legacySource:h}:{}) });
    }
    await examStore.migrate(db,entries);
    if(entries.some(e=>e.missingIds?.length))toast('Một số đề cũ thiếu bài trong ngân hàng. Bản dự phòng vẫn được giữ.',true);
  }
  async function generateExam(initial = false) {
    if (generating || !isPinUnlocked()) return;
    generating = true;
    $('btnGenerateExam').disabled = true;
    $('aDuplicate').hidden = true;
    try {
      await ready;
      await openHistory();
      const cfg = THTExam.config(state.cfg), year = state.settings.schoolYear;
      const code = $('cfgExamCode').value.trim() || '001', key = examKey(year,code);
      if (!/^[A-Za-z0-9_-]{1,24}$/.test(code) || /[|]/.test(year)) {
        toast('Mã đề chỉ gồm chữ, số, gạch ngang hoặc gạch dưới.',true);return;
      }
      // Lỗi mạng không ghi đè đề đã lưu trên Drive: cần tra thành công hoặc chủ động tiếp tục ngoại tuyến.
      if (!(await examStore.get(db,key)) && sync.configured() && navigator.onLine) {
        const looked = await sync.run('get',key);
        if (!looked) { toast('Không kiểm tra được mã đề trên Drive. Hãy thử lại hoặc soạn ngoại tuyến.',true); return; }
      }
      if (!isPinUnlocked()) return;
      const existing = await examStore.get(db,key) || await examStore.get(db,X.internalKey(year,code));
      if(existing){
        if(initial && !state.currentExam && existing.items.length) { selectExam(existing,false); $('cfgExamCode').value=codeAfter(code); }
        else { duplicateKey=existing.key; $('aDuplicate').hidden=false; }
        return;
      }
      const pool=state.bank.filter(p=>groupMatches(p,'composeGroup')&&(!cfg.cats.length||cfg.cats.includes(p.category)));
      if(pool.length<cfg.count){toast('Chỉ còn '+pool.length+' bài. Thầy hãy đổi nhóm hoặc chủ đề.');return;}
      const items = THTExam.choose(pool,cfg,M.levels,year,code);
      const lv=M.levels[cfg.level]||M.levels.phuong;
      if(!items.length){toast('Không tìm thấy bài phù hợp trong ngân hàng.');return}
      await global.THT_ENSURE_PROBLEMS_DETAIL(items.map(it=>it.problem));
      if(!isPinUnlocked())return;
      const now=Date.now();
      const exam={ id:'DE-'+now, key, year, code, orgName:state.settings.orgName,
        createdAt:now, updatedAt:now, level:cfg.level, levelLabel:lv.label, duration:getLevelDuration(cfg.level),
        totalPoints:lv.totalPoints, scaleDesc:lv.scaleDesc, config:cfg, items:copy(items) };
      try{await examStore.add(db,exam)}catch(error){
        const clash=await examStore.get(db,key)||await examStore.get(db,X.internalKey(year,code));
        if(!clash)throw error;
        duplicateKey=clash.key; $('aDuplicate').hidden=false; return;
      }
      items.forEach(it=>state.usedIds.add(it.problem.id)); saveUsed();
      $('cfgExamCode').value=codeAfter(code);
      selectExam(exam,false); await reloadHistory();
      toast(t('Đã soạn xong đề {0} gồm {1} bài.', code, items.length));
      sync.run();
    }catch{failHistory()}finally{
      generating=false; $('btnGenerateExam').disabled=false;
    }
  }

  async function swapProblemAt(index) {
    if(generating || !isPinUnlocked() || external(state.currentExam))return;
    if (!state.currentExam || !state.currentExam.items[index]) return;
    const oldItem = state.currentExam.items[index];
    const excludeIds = new Set(state.currentExam.items.map(function (it) { return it.problem.id; }));
    const excludeCats = new Set(state.currentExam.items
      .filter(function (_, i) { return i !== index; })
      .map(function (it) { return it.problem.category; }));

    const pick = pickOneProblem({
      diff: state.cfg.diff === 'mix' ? oldItem.problem.difficulty : state.cfg.diff,
      cats: state.cfg.cats,
      excludeIds: excludeIds,
      excludeCats: excludeCats
    });
    if (!pick) {
      toast('Không còn bài khác để đổi.');
      return;
    }
    const current=state.currentExam;
    generating=true;
    try{
      await global.THT_ENSURE_PROBLEM_DETAIL(pick.problem);
      if(!isPinUnlocked() || state.currentExam!==current)return;
      const draft=copy(current);
      draft.items[index]={problem:copy(pick.problem),points:oldItem.points};
      await examStore.replace(db,draft,modified(current));
      state.currentExam=draft;
      state.usedIds.add(pick.problem.id); saveUsed(); renderAll(); await reloadHistory();
      toast(t('Đã đổi Bài {0} sang: {1}', index+1,pick.problem.title));
      sync.run();
    }catch{failHistory()}finally{generating=false}
  }

  /* ===== RENDERING ===== */
  function renderCounters() {
    const total = state.bank.length;
    const used = state.usedIds.size;
    const pct = total ? Math.round((used / total) * 100) : 0;

    const topUsed = document.getElementById('topUsedText');
    const topBar = document.getElementById('topUsedBar');
    if (topUsed) topUsed.textContent = t('Đã dùng {0}/{1} bài',used,total);
    if (topBar) topBar.style.width = pct + '%';

    const builderUsed = document.getElementById('builderUsedText');
    if (builderUsed) builderUsed.textContent = t('Đã dùng {0}/{1} bài',used,total);

    const bankCount = document.getElementById('tabBankCnt');
    if (bankCount) bankCount.textContent = String(total);
    const histCount = document.getElementById('tabHistCnt');
    if (histCount) histCount.textContent = String(state.history.length+1);

    const wTotal = document.getElementById('wStatTotal');
    const wHardBig = document.getElementById('wStatHardBig');
    const wCats = document.getElementById('wStatCats');
    if (wTotal) wTotal.textContent = String(total);
    if (wHardBig) {
      const big = state.bank.filter(function (p) { return p.largeLimit; }).length;
      wHardBig.textContent = String(big);
    }
    if (wCats) wCats.textContent = String(M.categories.length);
  }

  function renderBuilderControls() {
    document.querySelectorAll('[data-level-opt]').forEach(function (el) {
      el.classList.toggle('on', el.getAttribute('data-level-opt') === state.cfg.level);
    });
    document.querySelectorAll('[data-diff-opt]').forEach(function (el) {
      el.classList.toggle('on', el.getAttribute('data-diff-opt') === state.cfg.diff);
    });
    const cntSel = document.getElementById('cfgCount');
    if (cntSel) cntSel.value = String(state.cfg.count);

    const catWrap = document.getElementById('cfgCatPills');
    if (catWrap) {
      const allOn = state.cfg.cats.length === 0;
      let html = '<button type="button" class="cat-pill' + (allOn ? ' on' : '') + '" data-cat-pick="ALL">Trộn tất cả</button>';
      M.categories.forEach(function (c) {
        const on = state.cfg.cats.indexOf(c.id) !== -1;
        html += '<button type="button" class="cat-pill' + (on ? ' on' : '') + '" data-cat-pick="' + c.id + '">' + U.esc(c.name) + '</button>';
      });
      // Giữ nguyên nút chủ đề để bảo toàn tiêu điểm, vị trí cuộn và chuyển động.
      const existing = Array.from(catWrap.children);
      const choices = [{id:'ALL',name:'Trộn tất cả',on:allOn}].concat(M.categories.map(function(c){
        return {id:c.id,name:c.name,on:state.cfg.cats.indexOf(c.id)!==-1};
      }));
      const same = existing.length === choices.length && existing.every(function(b,i){
        return b.getAttribute('data-cat-pick') === String(choices[i].id) && b._sourceName === choices[i].name;
      });
      if(same){
        existing.forEach(function(b,i){
          if(b.classList.contains('on') !== choices[i].on)b.classList.toggle('on',choices[i].on);
        });
      }else{
        catWrap.innerHTML = html;
        Array.from(catWrap.children).forEach(function(b,i){b._sourceName=choices[i].name;});
      }
    }
  }

  function renderBuilderPreview() {
    const wrap = document.getElementById('builderExamPreview');
    if (!wrap) return;
    if (!state.currentExam) {
      wrap.innerHTML = '<div class="card"><p class="sub-note">Chưa có đề nào. Hãy bấm "Soạn đề mới" để tạo đề ngay.</p></div>';
      return;
    }
    const ex = state.currentExam;
    if(external(ex)){
      wrap.innerHTML='<div class="card"><strong data-no-i18n>'+U.esc(ex.title)+'</strong>'+
        '<p class="sub-note">'+U.esc(t(ex.source==='sample'?'Đề mẫu chỉ đọc. Tạo bản sao để chỉnh sửa.':'Đề nhập được lưu trên máy.'))+'</p>'+
        '<div class="toolbar-group"><button class="btn btn-sm btn-pri" data-goto-tab="view">'+U.esc(t('Xem tờ đề'))+'</button>'+
        (ex.source==='sample'?'<button class="btn btn-sm" data-sample-copy>'+U.esc(t('Tạo bản sao'))+'</button>':'<button class="btn btn-sm" data-external-current-edit>'+U.esc(t('Sửa đề nhập'))+'</button>')+
        '</div></div>';
      return;
    }
    let html = '<div class="toolbar">' +
      '<div><strong>' + U.esc(t('Mã đề: {0}',ex.code)) + '</strong> · ' + U.esc(t(ex.levelLabel)) + ' · <span class="sub-note">' + U.esc(t('{0} bài · {1} phút · {2}',ex.items.length,ex.duration,(locale().startsWith('en') ? (M.levels[ex.level]?.scaleDesc===ex.scaleDesc ? M.levels[ex.level].scaleDescEn : t(ex.scaleDesc)) : ex.scaleDesc))) + '</span></div>' +
      '<div class="toolbar-group">' +
      '<button class="btn btn-sm btn-pri" data-goto-tab="view">' + ICONS.view + ' Xem tờ đề</button>' +
      '<button class="btn btn-sm" data-act="dl-exam-docx">' + ICONS.download + ' Tải Word</button>' +
      '<button class="btn btn-sm" data-act="dl-tests-zip">' + ICONS.zip + ' Bộ test (.zip)</button>' +
      '</div></div><div class="prob-list">';

    ex.items.forEach(function (it, idx) {
      const p = it.problem;
      const dm = Object.hasOwn(M.diff,p.difficulty) ? M.diff[p.difficulty] : M.diff.easy;
      html += '<article class="prob-card">' +
        '<div class="prob-card-top">' +
        '<div><div class="prob-card-title">' + groupLabel(p) + U.esc(t('Bài {0}.',idx+1)) + ' ' + U.esc(p.title.toUpperCase()) + ' <span class="prob-fname">' + U.esc(p.filename) + '</span></div></div>' +
        '<div class="toolbar-group">' +
        '<span class="tag tag-out">' + U.esc(t('{0} điểm',U.formatPoints(it.points))) + '</span>' +
        '<button class="btn btn-sm" data-swap-idx="' + idx + '">' + ICONS.refresh + ' Đổi bài</button>' +
        '<button class="btn btn-sm btn-mint" data-grade-id="' + U.esc(p.id) + '">' + ICONS.grade + ' Chấm bài</button>' +
        '</div></div>' +
        '<div class="prob-meta">' +
        '<span class="tag ' + dm.cls + '">' + dm.label + '</span>' +
        '<span class="tag tag-cat">' + U.esc(Object.hasOwn(M.catMap,p.category) ? M.catMap[p.category] : p.category) + '</span>' +
        '<span class="tag tag-out">' + U.esc(M.out[p.outputType] || p.outputType) + '</span>' +
        (p.largeLimit ? '<span class="tag tag-big">Giới hạn lớn &gt; 10^6</span>' : '') +
        '<span class="tag tag-out">' + (Number(p.testCount) || p.tests?.length || 10) + ' test</span>' +
        '</div>' +
        '<p class="prob-story" data-no-i18n>' + U.description(p.story) + '</p>' +
        '<div class="prob-mini-grid">' +
        '<div><strong>Yêu cầu:</strong> ' + U.description(p.requirement) + '</div>' +
        '<div><strong>Ràng buộc:</strong> ' + U.description(p.constraints) + '</div>' +
        '</div></article>';
    });
    html += '</div>';
    wrap.innerHTML = html;
    global.Motion5?.inkMarks(wrap);
  }

  function renderExamPaper() {
    const wrap = document.getElementById('examPaperContainer');
    if (!wrap) return;
    if (!state.currentExam) {
      wrap.innerHTML = '<div class="card"><p class="sub-note">Chưa có đề để xem.</p></div>';
      return;
    }
    const ex = state.currentExam;
    if(external(ex)){wrap.innerHTML=XUI.paper(ex);return}
    const st = examSettings();
    let html = '<div class="exam-paper">' +
      '<div class="ep-header">' +
      '<div class="ep-left">' +
      '<div class="ep-l1">' + U.esc(String(st.orgName || '').toUpperCase()) + '</div>' +
      '<div class="ep-l2">HỘI THI TIN HỌC TRẺ</div>' +
      '<div class="ep-l3"><span class="ep-ul">NĂM HỌC ' + U.esc(st.schoolYear) + '</span></div>' +
      '</div>' +
      '<div class="ep-right">' +
      '<div class="ep-exam-title">ĐỀ THI BẢNG A - KHỐI TIỂU HỌC</div>' +
      '<div class="ep-time">Thời gian làm bài: ' + ex.duration + ' phút (không kể thời gian giao đề)</div>' +
      '<div class="ep-time"><strong>Mã đề: ' + U.esc(ex.code) + '</strong></div>' +
      '</div></div>' +
      '<h3 style="text-align:center;margin:8px 0 6px;font-size:13pt">TỔNG QUAN ĐỀ THI</h3>' +
      '<div class="ep-table-wrap"><table class="ep-table ep-overview"><thead><tr>' +
      '<th style="width:11%">Bài</th><th style="width:31%">Tên bài</th><th style="width:28%">Tên tệp</th><th style="width:17%">Thời gian</th><th style="width:13%">Điểm</th>' +
      '</tr></thead><tbody>';

    ex.items.forEach(function (it, idx) {
      html += '<tr>' +
        '<td class="c"><strong>Bài ' + (idx + 1) + '</strong></td>' +
        '<td>' + U.esc(it.problem.title) + '</td>' +
        '<td class="c"><code>' + U.esc(it.problem.filename) + '</code></td>' +
        '<td class="c">1 giây</td>' +
        '<td class="c"><strong>' + U.formatPoints(it.points) + '</strong></td>' +
        '</tr>';
    });
    html += '</tbody></table></div>' +
      '<p style="font-style:italic;font-size:11.5pt;margin:4px 0 12px">Chú ý: Dữ liệu vào đọc từ bàn phím (stdin), kết quả ghi ra màn hình (stdout). Thí sinh lập trình bằng ngôn ngữ Python và lưu bài đúng tên tệp quy định.</p>';

    ex.items.forEach(function (it, idx) {
      const p = it.problem;
      html += '<section class="ep-prob">' +
        '<h3 class="ep-prob-h">Bài ' + (idx + 1) + '. ' + U.esc(p.title.toUpperCase()) + '</h3>' +
        '<p>' + U.description(p.story) + '</p>' +
        '<p><strong>Yêu cầu:</strong> ' + U.description(p.requirement) + '</p>' +
        '<p><strong>Dữ liệu vào:</strong> ' + U.esc(p.inputDesc) + '</p>' +
        '<p><strong>Kết quả:</strong> ' + U.esc(p.outputDesc) + '</p>' +
        '<p><strong>Ràng buộc:</strong> ' + U.description(p.constraints) + '</p>' +
        '<ul>' +
        '<li>Subtest 1 (40% số điểm): ' + U.esc(U.cleanSubtest(p.subtests[0])) + '</li>' +
        '<li>Subtest 2 (60% số điểm): ' + U.esc(U.cleanSubtest(p.subtests[1])) + '</li>' +
        '</ul>' +
        '<p><strong>Ví dụ:</strong></p>' +
        '<div class="ep-table-wrap"><table class="ep-table"><thead><tr><th style="width:22%">Dữ liệu vào</th><th style="width:20%">Kết quả</th><th>Giải thích</th></tr></thead><tbody>';
      p.examples.forEach(function (e) {
        html += '<tr><td><pre>' + U.esc(e.input) + '</pre></td><td><pre>' + U.esc(e.output) + '</pre></td><td>' + U.description(e.explanation) + '</td></tr>';
      });
      html += '</tbody></table></div></section>';
    });

    html += '<div class="ep-end">----- HẾT -----</div>' +
      (global.THT_QR_DATA_URL ? '<div class="ep-qr-screen no-print" title="Khi in, mã QR nằm ở góc phải chân trang cuối"><img alt="QR tác giả" src="' + global.THT_QR_DATA_URL + '"></div>' : '') +
      '</div>';
    wrap.innerHTML = html;
    global.Motion5?.inkMarks(wrap);
  }

  function renderAnswerKey() {
    const wrap = document.getElementById('answerKeyContainer');
    if (!wrap) return;
    if (!state.currentExam) {
      wrap.innerHTML = '<div class="card"><p class="sub-note">Chưa có đề để xem đáp án.</p></div>';
      return;
    }
    const ex = state.currentExam;
    if(external(ex)){wrap.innerHTML=XUI.answers(ex);return}
    const needDetail = ex.items.some(function (it) { return !it.problem._detailLoaded && !it.problem.solution && it.problem.batch; });
    if (needDetail && typeof global.THT_ENSURE_PROBLEMS_DETAIL === 'function') {
      wrap.innerHTML = '<div class="card"><p class="sub-note">Đang nạp lời giải mẫu và bộ test của đề hiện tại...</p></div>';
      global.THT_ENSURE_PROBLEMS_DETAIL(ex.items.map(function (it) { return it.problem; }))
        .then(function () { renderAnswerKey(); })
        .catch(function (err) {
          wrap.innerHTML = '<div class="card"><p style="color:var(--red);margin:0">Lỗi nạp chi tiết bài: ' + U.esc(err.message || String(err)) + '</p></div>';
        });
      return;
    }
    let html = '<div class="prob-list">';
    ex.items.forEach(function (it, idx) {
      const p = it.problem;
      const s1Pts = Math.round(it.points * 40) / 100;
      const s2Pts = Math.round((it.points - s1Pts) * 100) / 100;
      const testsArr = Array.isArray(p.tests) ? p.tests : [];
      const stepsHtml = (Array.isArray(p.steps) && p.steps.length)
        ? '<div class="steps-box"><strong>Lời giải từng bước:</strong><ol>' +
          p.steps.map(function (st) { return '<li>' + U.esc(st) + '</li>'; }).join('') +
          '</ol></div>'
        : '';
      html += '<article class="card">' +
        '<div class="card-head">' +
        '<div class="card-title">Bài ' + (idx + 1) + '. ' + U.esc(p.title.toUpperCase()) + ' <span class="prob-fname">' + U.esc(p.filename) + '</span></div>' +
        '<div class="toolbar-group">' +
        '<span class="tag tag-out">' + U.formatPoints(it.points) + ' điểm</span>' +
        '<button class="btn btn-sm" data-copy-sol="' + U.esc(p.id) + '">' + ICONS.copy + ' ' + U.esc(t('Sao chép mã')) + '</button>' +
        '<button class="btn btn-sm btn-mint" data-grade-id="' + U.esc(p.id) + '">' + ICONS.grade + ' ' + U.esc(t('Mở chấm bài')) + '</button>' +
        '</div></div>' +
        '<p class="sub-note" style="margin:0 0 10px"><strong>Hướng dẫn chấm:</strong> Subtest 1 (' + U.formatPoints(s1Pts) + ' điểm – 40%): ' + U.esc(U.cleanSubtest(p.subtests[0])) + ' (4 test đầu). Subtest 2 (' + U.formatPoints(s2Pts) + ' điểm – 60%): ' + U.esc(U.cleanSubtest(p.subtests[1])) + ' (6 test sau). ' + (p.testGeneratorNote ? '<em>' + U.esc(p.testGeneratorNote) + '</em>' : '') + '</p>' +
        stepsHtml +
        '<div class="code-box">' +
        '<div class="code-box-head"><span>Lời giải Python mẫu (chuẩn tiểu học)</span><span>' + U.esc(p.filename) + '</span></div>' +
        '<pre class="code-pre"><code>' + U.highlightPython(p.solution || '') + '</code></pre>' +
        '</div>' +
        '<details style="margin-top:12px"><summary style="cursor:pointer;font-weight:700;color:var(--pri);font-size:0.9rem">Xem bảng ' + testsArr.length + ' bộ test (.inp / .out)</summary>' +
        '<div class="test-table-wrap" style="margin-top:8px"><table class="data-table"><thead><tr><th>Test</th><th>Subtest</th><th>Dữ liệu vào</th><th>Kết quả mong đợi</th></tr></thead><tbody>' +
        testsArr.map(function (t, ti) {
          const inp = (global.THTTestGen && global.THTTestGen.previewInput)
            ? global.THTTestGen.previewInput(t.input)
            : (String(t.input).length > 180 ? String(t.input).slice(0, 180) + '...' : String(t.input));
          const out = t.output.length > 140 ? t.output.slice(0, 140) + '...' : t.output;
          return '<tr><td>Test ' + String(ti + 1).padStart(2, '0') + '</td><td>Subtest ' + (Number(t.subtest) || (ti < 4 ? 1 : 2)) + '</td><td><pre style="margin:0;font-family:var(--font-mono);font-size:0.8rem">' + U.esc(inp) + '</pre></td><td><pre style="margin:0;font-family:var(--font-mono);font-size:0.8rem">' + U.esc(out) + '</pre></td></tr>';
        }).join('') +
        '</tbody></table></div></details></article>';
    });
    html += '</div>';
    wrap.innerHTML = html;
  }

  /* ===== GRADER TAB ===== */
  function renderGraderSelector() {
    const sel = document.getElementById('graderProblemSelect');
    if (!sel) return;
    const curId = state.graderProblemId || (state.currentExam && !external(state.currentExam) && state.currentExam.items[0] ? state.currentExam.items[0].problem.id : (state.bank[0] ? state.bank[0].id : ''));
    state.graderProblemId = curId;

    let html = '';
    if (state.currentExam && !external(state.currentExam)) {
      html += '<optgroup label="Bài trong đề hiện tại">';
      state.currentExam.items.forEach(function (it, idx) {
        const p = it.problem;
        html += '<option value="' + U.esc(p.id) + '"' + (p.id === curId ? ' selected' : '') + '>' + U.esc(t('Bài {0}: {1}',idx+1,p.title)) + ' (' + U.esc(p.filename) + ')</option>';
      });
      html += '</optgroup>';
    }
    html += '<optgroup label="' + U.esc(t('Toàn bộ ngân hàng ({0} bài)',state.bank.length)) + '">';
    state.bank.forEach(function (p) {
      html += '<option data-topic= + U.esc(M.catMap[p.category]||p.category) +  value="' + U.esc(p.id) + '"' + (p.id === curId ? ' selected' : '') + '>[' + U.esc(p.id) + '] ' + U.esc(p.title) + ' (' + U.esc(p.filename) + ')</option>';
    });
    html += '</optgroup>';
    sel.innerHTML = html;
    translate(sel);
    renderGraderProblemSummary();
  }

  function renderGraderProblemSummary() {
    const box = document.getElementById('graderProblemInfo');
    const p = examProblem(state.graderProblemId);
    if (!box || !p) return;
    const dm = Object.hasOwn(M.diff,p.difficulty) ? M.diff[p.difficulty] : M.diff.easy;
    box.innerHTML = '<div class="prob-meta" style="margin-bottom:6px">' +
      '<span class="tag ' + dm.cls + '">' + dm.label + '</span>' +
      '<span class="tag tag-cat">' + U.esc(Object.hasOwn(M.catMap,p.category) ? M.catMap[p.category] : p.category) + '</span>' +
      '<span class="prob-fname">' + U.esc(p.filename) + '</span>' +
      '<span class="tag tag-out">' + (Number(p.testCount) || p.tests?.length || 10) + ' test (40% / 60%)</span></div>' +
      '<p style="margin:4px 0;font-size:0.9rem"><strong>Yêu cầu:</strong> ' + U.description(p.requirement) + '</p>' +
      '<p style="margin:4px 0;font-size:0.86rem;color:var(--muted)"><strong>Vào:</strong> ' + U.esc(p.inputDesc) + ' · <strong>Ra:</strong> ' + U.esc(p.outputDesc) + '</p>';
  }

  function updateEditorGutter() {
    const ta = document.getElementById('studentCode');
    const gut = document.getElementById('codeGutter');
    if (!ta || !gut) return;
    const lines = Math.max(12, ta.value.split('\n').length);
    let out = '';
    for (let i = 1; i <= lines; i++) out += i + '\n';
    gut.textContent = out;
    const ink = $('teacherInk');
    if (ink && global.THTPythonInk) {
      global.THTPythonInk.paint(ink, ta.value, ta.value.endsWith('\n') ? ' ' : '');
      ta.parentElement.classList.add('ink-ready');
      syncTeacherInk();
    }
  }

  function syncTeacherInk() {
    const ta=$('studentCode'), ink=$('teacherInk');
    if(ink){ink.scrollTop=ta.scrollTop;ink.scrollLeft=ta.scrollLeft;$('codeGutter').scrollTop=ta.scrollTop;}
  }

  async function loadStarterForCurrent() {
    const p = examProblem(state.graderProblemId);
    const ta = document.getElementById('studentCode');
    if (!p || !ta) return;
    try {
      if (typeof global.THT_ENSURE_PROBLEM_DETAIL === 'function') {
        await global.THT_ENSURE_PROBLEM_DETAIL(p);
      }
      ta.value = p.starterCode || '# Nhập dữ liệu theo đề bài và viết lời giải của em\n';
      updateEditorGutter();
      toast('Đã nạp khung bài mẫu (chưa có lời giải sẵn) cho bài ' + p.title);
    } catch (err) {
      toast('Lỗi nạp khung bài mẫu: ' + (err && err.message ? err.message : String(err)), true);
    }
  }

  async function runGrading(onlyExamples) {
    if (state.gradingBusy) return;
    const p = examProblem(state.graderProblemId);
    const ta = document.getElementById('studentCode');
    const resBox = document.getElementById('graderResults');
    if (!p || !ta || !resBox) return;

    const code = ta.value;
    if (!code.trim()) {
      toast('Hãy dán hoặc mở tệp .py của học sinh trước khi chấm.');
      return;
    }

    let pts = 10;
    if (state.currentExam) {
      const found = state.currentExam.items.find(function (it) { return it.problem.id === p.id; });
      if (found) pts = found.points;
    }

    state.gradingBusy = true;
    const btnRun = document.getElementById('btnGradeAll');
    const btnEx = document.getElementById('btnGradeEx');
    if (btnRun) btnRun.disabled = true;
    if (btnEx) btnEx.disabled = true;

    resBox.innerHTML = '<div class="card"><p class="sub-note" id="gradeProgress">Đang chuẩn bị trình chấm Python...</p></div>';
    translate(resBox);
    try {
      const report = await G.gradeProblem(p, code, {
        onlyExamples: onlyExamples,
        points: pts,
        timeLimitMs: Number(state.settings.timeLimitMs) || 1500,
        onTestDone: (passes,total)=>{ Motion4.progress(resBox,passes.length,total,passes); if(total>0&&passes.length===total&&passes.every(Boolean)) global.Motion5?.confetti(resBox); },
        onProgress: function (cur, tot) {
          const el = document.getElementById('gradeProgress');
          if (el) el.textContent = t('Đang chấm {0}/{1} test...',cur,tot);
        }
      });

      let html = '<div class="verdict-summary">' +
        '<div class="v-stat"><b>' + U.formatPoints(report.score) + ' / ' + U.formatPoints(report.maxScore) + '</b><span>Điểm đạt được</span></div>' +
        '<div class="v-stat"><b>' + report.passed + ' / ' + report.total + '</b><span>Test đúng (AC)</span></div>' +
        '<div class="v-stat"><b>ST1: ' + report.s1Pass + '/' + report.s1Total + (onlyExamples ? '' : ' · ST2: ' + report.s2Pass + '/' + report.s2Total) + '</b><span>Theo Subtest</span></div>' +
        '</div>' +
        '<div class="test-table-wrap"><table class="data-table"><thead><tr><th>Test</th><th>ST</th><th>Kết quả</th><th>Thời gian</th><th>Chi tiết đối chiếu</th></tr></thead><tbody>';

      report.results.forEach(function (r) {
        let detail = '';
        if (r.verdict === 'AC') {
          detail = '<code class="run-output">' + U.esc(r.actual || '(không có kết quả)') + '</code>';
        } else if (r.verdict === 'WA') {
          const expShort = r.expected.length > 90 ? r.expected.slice(0, 90) + '...' : r.expected;
          const gotShort = r.actual.length > 90 ? r.actual.slice(0, 90) + '...' : (r.actual || '(rỗng)');
          detail = '<p>'+U.esc(window.explainOutput(r.label,r.actual,r.expected,r.input))+'</p><div class="run-compare"><div><strong>Kết quả mong đợi</strong><pre>' + U.esc(expShort) + '</pre></div><div><strong>Kết quả của em</strong><pre>' + U.esc(gotShort) + '</pre></div></div>';
        } else {
          detail = (r.verdict==='RE'&&global.THTPythonInk ? '<p class="run-hint">'+ U.esc(global.THTPythonInk.hint(r.error,code))+'</p>' : '') +
            '<code class="run-hint">' + U.esc(String(r.error||'').slice(-450)) + '</code>';
        }
        html += '<tr><td><strong>' + U.esc(r.label) + '</strong></td><td>ST' + r.subtest + '</td>' +
          '<td><span class="run-badge st-' + r.verdict + '">' + (r.verdict==='AC'?(global.THTPythonInk?.check||'')+'Đúng':r.verdict==='WA'?'Chưa đúng':r.verdict==='RE'?'Lỗi Python':r.verdict) + '</span></td>' +
          '<td>' + r.ms + ' ms</td><td>' + detail + '</td></tr>';
      });
      html += '</tbody></table></div>';
      resBox.innerHTML = html;
    } catch (err) {
      resBox.innerHTML = '<div class="card"><p style="color:var(--red);margin:0"><strong>Lỗi hệ thống chấm:</strong> ' + U.esc(err && err.message ? err.message : String(err)) + '</p></div>';
    } finally {
      translate(resBox);
      state.gradingBusy = false;
      if (btnRun) btnRun.disabled = false;
      if (btnEx) btnEx.disabled = false;
    }
  }

  /* ===== BANK TAB ===== */
  function getFilteredBank() {
    const f = state.bankFilter;
    const q = f.q.trim().toLowerCase();
    return state.bank.filter(function (p) {
      if (!groupMatches(p,'bankGroup')) return false;
      if (f.diff !== 'all' && p.difficulty !== f.diff) return false;
      if (f.cat !== 'all' && p.category !== f.cat) return false;
      if (f.out !== 'all' && p.outputType !== f.out) return false;
      if (f.extra === 'big' && !p.largeLimit) return false;
      if (f.extra === 'unused' && state.usedIds.has(p.id)) return false;
      if (f.extra === 'used' && !state.usedIds.has(p.id)) return false;
      if (q) {
        const hay = (p.id + ' ' + p.title + ' ' + p.filename + ' ' + p.story + ' ' + p.requirement).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
  }

  function renderBank() {
    const list = getFilteredBank();
    const perPage = 24;
    const totalPages = Math.max(1, Math.ceil(list.length / perPage));
    if (state.bankPage > totalPages) state.bankPage = totalPages;
    const slice = list.slice((state.bankPage - 1) * perPage, state.bankPage * perPage);

    const summary = document.getElementById('bankSummaryText');
    if (summary) summary.textContent = t('Hiển thị {0} / {1} bài phù hợp (tổng ngân hàng: {2} bài).',slice.length,list.length,state.bank.length);

    const grid = document.getElementById('bankGrid');
    if (grid) {
      if (slice.length === 0) {
        grid.innerHTML = '<div class="card"><p class="sub-note">Không có bài nào khớp bộ lọc.</p></div>';
      } else {
        grid.innerHTML = slice.map(function (p) {
          const dm = Object.hasOwn(M.diff,p.difficulty) ? M.diff[p.difficulty] : M.diff.easy;
          const isUsed = state.usedIds.has(p.id);
          return '<article class="prob-card">' +
            '<div class="prob-card-top">' +
            '<div><div class="prob-card-title">' + groupLabel(p) + U.esc(p.title) + '</div><span class="prob-fname">' + U.esc(p.id) + ' · ' + U.esc(p.filename) + '</span></div>' +
            '<span class="tag ' + (isUsed ? 'tag-med' : 'tag-easy') + '">' + (isUsed ? 'Đã ra' : 'Chưa ra') + '</span>' +
            '</div>' +
            '<div class="prob-meta">' +
            '<span class="tag ' + dm.cls + '">' + dm.label + '</span>' +
            '<span class="tag tag-cat">' + U.esc(Object.hasOwn(M.catMap,p.category) ? M.catMap[p.category] : p.category) + '</span>' +
            '<span class="tag tag-out">' + U.esc(M.out[p.outputType] || p.outputType) + '</span>' +
            (p.largeLimit ? '<span class="tag tag-big">&gt; 10^6</span>' : '') +
            '</div>' +
            '<p class="prob-story" style="font-size:0.88rem">' + U.esc(p.story.length > 155 ? p.story.slice(0, 155) + '...' : p.story) + '</p>' +
            '<div class="toolbar-group">' +
            '<button class="btn btn-sm" data-view-prob="' + U.esc(p.id) + '">' + ICONS.view + ' Chi tiết</button>' +
            '<button class="btn btn-sm btn-mint" data-grade-id="' + U.esc(p.id) + '">' + ICONS.grade + ' Chấm</button>' +
            '</div></article>';
        }).join('');
      }
    }

    translate(document.getElementById('bankGrid'));
    const pager = document.getElementById('bankPager');
    if (pager) {
      if (totalPages <= 1) { pager.innerHTML = ''; return; }
      let html = '<button class="btn btn-sm" data-bank-page="' + Math.max(1, state.bankPage - 1) + '"' + (state.bankPage === 1 ? ' disabled' : '') + '>Trang trước</button>';
      html += '<span class="sub-note">Trang ' + U.esc(t('Trang {0} / {1}',state.bankPage,totalPages)) + '</span>';
      html += '<button class="btn btn-sm" data-bank-page="' + Math.min(totalPages, state.bankPage + 1) + '"' + (state.bankPage === totalPages ? ' disabled' : '') + '>Trang sau</button>';
      pager.innerHTML = html;
      translate(pager);
    }
  }

  async function openProblemModal(id) {
    const p = state.bankMap[id];
    const bd = document.getElementById('probModalBackdrop');
    const titleEl = document.getElementById('probModalTitle');
    const bodyEl = document.getElementById('probModalBody');
    if (!p || !bd || !titleEl || !bodyEl) return;

    titleEl.textContent = p.title + ' (' + p.filename + ')';
    bodyEl.innerHTML = '<p class="sub-note">Đang nạp chi tiết lời giải mẫu...</p>';
    bd.classList.remove('hidden');
    translate(bd);
    try {
      if (typeof global.THT_ENSURE_PROBLEM_DETAIL === 'function') {
        await global.THT_ENSURE_PROBLEM_DETAIL(p);
      }
    } catch (err) {
      bodyEl.innerHTML = '<p style="color:var(--red)">Lỗi nạp chi tiết bài: ' + U.esc(err.message || String(err)) + '</p>';
      return;
    }
    const stepsHtml = (Array.isArray(p.steps) && p.steps.length)
      ? '<div class="steps-box"><strong>Lời giải từng bước:</strong><ol>' +
        p.steps.map(function (st) { return '<li>' + U.esc(st) + '</li>'; }).join('') +
        '</ol></div>'
      : '';
    bodyEl.innerHTML = '<div class="prob-meta">' +
      '<span class="tag ' + (M.diff[p.difficulty] || M.diff.easy).cls + '">' + (M.diff[p.difficulty] || M.diff.easy).label + '</span>' +
      '<span class="tag tag-cat">' + U.esc(Object.hasOwn(M.catMap,p.category) ? M.catMap[p.category] : p.category) + '</span>' +
      '<span class="tag tag-out">' + U.esc(M.out[p.outputType] || p.outputType) + '</span>' +
      (p.largeLimit ? '<span class="tag tag-big">Giới hạn lớn &gt; 10^6</span>' : '') +
      '</div>' +
      '<p style="margin:0" data-no-i18n>' + U.description(p.story) + '</p>' +
      '<p style="margin:0"><strong>Yêu cầu:</strong> ' + U.description(p.requirement) + '</p>' +
      '<p style="margin:0"><strong>Dữ liệu vào:</strong> ' + U.esc(p.inputDesc) + '</p>' +
      '<p style="margin:0"><strong>Kết quả:</strong> ' + U.esc(p.outputDesc) + '</p>' +
      '<p style="margin:0"><strong>Ràng buộc:</strong> ' + U.description(p.constraints) + ' · Subtest 1 (40%): ' + U.esc(U.cleanSubtest(p.subtests[0])) + ' · Subtest 2 (60%): ' + U.esc(U.cleanSubtest(p.subtests[1])) + '</p>' +
      '<table class="data-table"><thead><tr><th>Ví dụ vào</th><th>Kết quả</th><th>Giải thích</th></tr></thead><tbody>' +
      p.examples.map(function (e) {
        return '<tr><td><pre style="margin:0;font-family:var(--font-mono)">' + U.esc(e.input) + '</pre></td><td><pre style="margin:0;font-family:var(--font-mono)">' + U.esc(e.output) + '</pre></td><td>' + U.description(e.explanation) + '</td></tr>';
      }).join('') +
      '</tbody></table>' +
      stepsHtml +
      '<div class="code-box"><div class="code-box-head"><span>Lời giải Python mẫu</span><span>' + U.esc(p.filename) + '</span></div>' +
      '<pre class="code-pre"><code>' + U.highlightPython(p.solution || '') + '</code></pre></div>';
  }

  /* ===== HISTORY TAB ===== */
  function renderHistory() {
    const query=$('aHistorySearch').value.trim().toUpperCase();
    const normalized=examKey('',query)[1];
    const matches=h=>!query||h.year.toUpperCase().includes(query)||h.code.toUpperCase().includes(query)||
       examKey('',h.code)[1]===normalized||h.title?.toUpperCase().includes(query);
    const rows=state.history.filter(matches);
    $('btnClearHistory').disabled=!state.history.length;
    const sample=matches(sampleExam)?'<div class="hist-item"><div><span class="a-example-badge">'+U.esc(t('Đề mẫu'))+'</span>'+
      '<strong data-no-i18n>'+U.esc(sampleExam.title)+'</strong><div class="sub-note">'+U.esc(sampleExam.year)+' · '+
      U.esc(t('Mã đề: {0}',sampleExam.code))+' · '+U.esc(sampleExam.scaleDesc)+'</div></div><div class="toolbar-group">'+
      '<button class="btn btn-sm btn-pri" data-open-sample>'+ICONS.view+' '+U.esc(t('Mở đề mẫu'))+'</button>'+
      '<button class="btn btn-sm" data-sample-copy>'+ICONS.copy+' '+U.esc(t('Tạo bản sao'))+'</button></div></div>':'';
    const entries=rows.map(h=>{
      const idx=state.history.indexOf(h), lv=h.localOnly?h.levelLabel:(M.levels[h.level]||M.levels.phuong).label;
      return '<div class="hist-item"><div>'+(h.localOnly?'<span class="a-example-badge">'+U.esc(t('Đề nhập'))+'</span><strong data-no-i18n>'+
        U.esc(h.title)+'</strong> · ':'')+'<strong>'+U.esc(t('Mã đề: {0}',h.code))+'</strong> · '+U.esc(h.year)+' · '+U.esc(t(lv))+
        '<div class="sub-note">'+U.esc(new Date(h.createdAt).toLocaleString(locale()))+'</div>'+
        '<div class="sub-note" data-no-i18n>'+U.esc([...h.titles,...(h.missingIds||[])].join(' · '))+'</div></div><div class="toolbar-group">'+
        '<button class="btn btn-sm btn-pri" data-open-hist="'+idx+'">'+ICONS.view+' '+U.esc(t('Mở đề đã lưu'))+'</button>'+
        (h.localOnly?'<button class="btn btn-sm" data-edit-external="'+idx+'">'+U.esc(t('Sửa đề nhập'))+'</button>':'')+
        '<button class="btn btn-sm btn-red" data-del-hist="'+idx+'">'+ICONS.trash+' '+U.esc(t('Xóa'))+'</button></div></div>';
    }).join('');
    $('historyList').innerHTML=sample+entries||'<div class="card"><p class="sub-note">'+U.esc(t('Không tìm thấy đề phù hợp.'))+'</p></div>';
    renderImportNotice();
  }

  const externalDefaults=()=>({year:state.settings.schoolYear,orgName:state.settings.orgName});
  async function saveExternal(draft,previous=null){
    if(!isPinUnlocked())throw new Error('Mở khóa');
    await ready;
    if(!isPinUnlocked())throw new Error('Mở khóa');
    const now=Date.now();
    draft.id=previous?.id||'NHAP-'+now;
    draft.createdAt=previous?.createdAt||now;
    const result=await examStore.saveExternal(db,draft,previous);
    if(result.state==='duplicate')throw new Error('Mã đề đã tồn tại trong năm học này. Hãy đổi mã đề.');
    if(result.state==='stale')throw new Error('Đề đã thay đổi ở thẻ khác. Hãy mở lại trước khi sửa.');
    const active=previous&&state.currentExam?.id===previous.id;
    if(active)state.currentExam=draft;
    await reloadHistory();
    if(active)renderAll();
    showImportNotice(previous?'Đã lưu thay đổi đề nhập.':'Đã nhập đề vào Lịch sử đề.');
    toast(previous?'Đã lưu thay đổi đề nhập.':'Đã nhập đề vào Lịch sử đề.');
  }
  async function importExternal(file){
    if(!file||!isPinUnlocked())return;
    try{
      if(file.size>X.MAX_BYTES)throw new Error('Tệp quá lớn (tối đa 2 MB).');
      const exam=X.parse(await file.text(),externalDefaults());
      if(!isPinUnlocked())return;
      try{await saveExternal(exam)}
      catch(error){
        if(error.message==='Mã đề đã tồn tại trong năm học này. Hãy đổi mã đề.')XUI.editor(exam,{onSave:saveExternal,initialError:error.message});
        else throw error;
      }
    }catch(error){
      showImportNotice(error.message,true,error.args||[]);
    }
  }
  function copySample(){
    if(!isPinUnlocked())return;
    const draft=X.copy(sampleExam);
    draft.code='0312-SAO';
    XUI.editor(draft,{onSave:saveExternal});
  }
  async function editExternal(row){
    if(!row?.localOnly||!isPinUnlocked())return;
    try{
      const exam=await examStore.get(db,row.key);
      if(exam&&isPinUnlocked())XUI.editor(exam,{existing:exam,onSave:saveExternal});
    }catch{failHistory()}
  }

  async function openSaved(key) {
    if(!key||!isPinUnlocked())return;
    try{
      const exam=await examStore.get(db,key);
      if(!exam){await reloadHistory();return}
      if(!isPinUnlocked())return;
      $('aDuplicate').hidden=true;
      if(exam.missingIds?.length){toast(t('Mã đề {0} thiếu một số bài từ ngân hàng cũ.',exam.code),true);if(!exam.items.length)return}
      selectExam(exam,true); toast('Đã mở lại đề từ lịch sử.');
    }catch{failHistory()}
  }
  async function deleteSaved(key) {
    if(!isPinUnlocked() || !confirm(t(key?'Xóa đề đã lưu này?':'Xóa toàn bộ lịch sử đề đã soạn?')))return;
    try{
      await examStore.remove(db,key);
      if(state.currentExam && state.currentExam.source!=='sample' && (!key || JSON.stringify(state.currentExam.key)===JSON.stringify(key)))state.currentExam=null;
      await reloadHistory();renderAll();sync.run();
    }catch{failHistory()}
  }

  /* ===== SETTINGS TAB ===== */
  function renderSettings() {
    const s = state.settings;
    const setVal = function (id, v) { const el = document.getElementById(id); if (el) el.value = v; };
    setVal('setOrgName', s.orgName);
    setVal('setSchoolYear', s.schoolYear);
    const cy = document.getElementById('cfgSchoolYear');
    if (cy && document.activeElement !== cy) cy.value = s.schoolYear;
    setVal('setDurPhuong', s.durPhuong);
    setVal('setDurThanhPho', s.durThanhPho);
    setVal('setDurTinh', s.durTinh);
    setVal('setTimeLimit', s.timeLimitMs);
  }

  function renderAll() {
    renderCounters();
    renderBuilderControls();
    renderBuilderPreview();
    renderExamPaper();
    if (state.activeTab === 'answer') {
      renderAnswerKey();
    }
    renderGraderSelector();
    renderBank();
    renderHistory();
    renderSettings();
    translate();
  }

  /* ===== SHA-256 & KHÓA MÃ PIN (hỗ trợ cả crypto.subtle lẫn file:// fallback) ===== */
  function utf8Bytes(str) {
    if (typeof TextEncoder !== 'undefined') {
      return new TextEncoder().encode(str);
    }
    const out = [];
    for (let i = 0; i < str.length; i++) {
      let c = str.charCodeAt(i);
      if (c < 128) {
        out.push(c);
      } else if (c < 2048) {
        out.push(192 | (c >> 6), 128 | (c & 63));
      } else if (c >= 0xd800 && c <= 0xdbff && i + 1 < str.length) {
        const c2 = str.charCodeAt(++i);
        const cp = 0x10000 + (((c & 0x3ff) << 10) | (c2 & 0x3ff));
        out.push(
          240 | (cp >> 18),
          128 | ((cp >> 12) & 63),
          128 | ((cp >> 6) & 63),
          128 | (cp & 63)
        );
      } else {
        out.push(224 | (c >> 12), 128 | ((c >> 6) & 63), 128 | (c & 63));
      }
    }
    return new Uint8Array(out);
  }

  function sha256JsHex(str) {
    const K = [
      0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
    ];
    const bytes = utf8Bytes(str);
    const bitLen = bytes.length * 8;
    const padLen = ((bytes.length + 9 + 63) & ~63);
    const buf = new Uint8Array(padLen);
    buf.set(bytes);
    buf[bytes.length] = 0x80;
    const view = new DataView(buf.buffer);
    view.setUint32(padLen - 8, Math.floor(bitLen / 0x100000000), false);
    view.setUint32(padLen - 4, bitLen >>> 0, false);

    let h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a;
    let h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19;
    const w = new Uint32Array(64);

    for (let off = 0; off < padLen; off += 64) {
      for (let i = 0; i < 16; i++) w[i] = view.getUint32(off + i * 4, false);
      for (let i = 16; i < 64; i++) {
        const s0 = ((w[i - 15] >>> 7) | (w[i - 15] << 25)) ^ ((w[i - 15] >>> 18) | (w[i - 15] << 14)) ^ (w[i - 15] >>> 3);
        const s1 = ((w[i - 2] >>> 17) | (w[i - 2] << 15)) ^ ((w[i - 2] >>> 19) | (w[i - 2] << 13)) ^ (w[i - 2] >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
      }
      let a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
      for (let i = 0; i < 64; i++) {
        const S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
        const ch = (e & f) ^ ((~e) & g);
        const t1 = (h + S1 + ch + K[i] + w[i]) >>> 0;
        const S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const t2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + t1) >>> 0;
        d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }
      h0 = (h0 + a) >>> 0; h1 = (h1 + b) >>> 0; h2 = (h2 + c) >>> 0; h3 = (h3 + d) >>> 0;
      h4 = (h4 + e) >>> 0; h5 = (h5 + f) >>> 0; h6 = (h6 + g) >>> 0; h7 = (h7 + h) >>> 0;
    }

    return [h0, h1, h2, h3, h4, h5, h6, h7].map(function (v) {
      return v.toString(16).padStart(8, '0');
    }).join('');
  }

  async function sha256Hex(str) {
    try {
      if (global.crypto && global.crypto.subtle && typeof global.crypto.subtle.digest === 'function') {
        const digest = await global.crypto.subtle.digest('SHA-256', utf8Bytes(str));
        const arr = new Uint8Array(digest);
        let hex = '';
        for (let i = 0; i < arr.length; i++) hex += arr[i].toString(16).padStart(2, '0');
        return hex;
      }
    } catch (_) {}
    return sha256JsHex(str);
  }

  // Mở khóa chỉ lưu trong bộ nhớ của lần tải trang hiện tại: mỗi lần tải lại / mở lại trang đều phải nhập PIN.
  function isPinUnlocked() {
    return pinMemUnlocked;
  }

  function setPinUnlocked(flag) {
    pinMemUnlocked = !!flag;
    if(!global.THTPreview?.guest)try { sessionStorage.removeItem(SS_PIN_UNLOCKED); } catch (_) {}
    updateLockUI();
  }

  function getPinFails() {
    try {
      const v = Number(sessionStorage.getItem(SS_PIN_FAILS) || '0');
      if (!isNaN(v) && v >= 0) return v;
    } catch (_) {}
    return pinMemFails;
  }

  function setPinFails(n) {
    pinMemFails = n;
    try {
      if (n > 0) sessionStorage.setItem(SS_PIN_FAILS, String(n));
      else sessionStorage.removeItem(SS_PIN_FAILS);
    } catch (_) {}
  }

  function getPinLockUntil() {
    try {
      const v = Number(sessionStorage.getItem(SS_PIN_LOCK_UNTIL) || '0');
      if (!isNaN(v) && v > 0) return v;
    } catch (_) {}
    return pinMemLockUntil;
  }

  function setPinLockUntil(ts) {
    pinMemLockUntil = ts;
    try {
      if (ts > 0) sessionStorage.setItem(SS_PIN_LOCK_UNTIL, String(ts));
      else sessionStorage.removeItem(SS_PIN_LOCK_UNTIL);
    } catch (_) {}
  }

  function getPinLockRemainingSec() {
    const rem = Math.ceil((getPinLockUntil() - Date.now()) / 1000);
    if (rem <= 0) {
      if (getPinLockUntil() > 0) setPinLockUntil(0);
      return 0;
    }
    return rem;
  }

  function updateLockUI() {
    const btn = document.getElementById('btnLockPin');
    if (btn) label(btn,global.THTPreview?.guest
      ? (isPinUnlocked()?t('Về màn chào'):(locale().startsWith('en')?'Open preview':'Mở bản xem thử'))
      : t(isPinUnlocked()?'Khóa lại':'Mở khóa'));
    if(!isPinUnlocked())sync.stop();
  }

  function returnToWelcome() {
    const w = document.getElementById('welcomeScreen');
    const a = document.getElementById('appShell');
    w.querySelector('[data-tools-slot]').append($('aTools'));
    if($('externalEditor').open)$('externalEditor').close();
    if (w) w.classList.remove('hidden');
    if (a) a.classList.add('hidden');
  }

  function closePinModal() {
    const bd = document.getElementById('pinModalBackdrop');
    const inp = document.getElementById('pinInput');
    const msg = document.getElementById('pinMsg');
    if (pinLockTimer) { clearInterval(pinLockTimer); pinLockTimer = null; }
    if (inp) inp.value = '';
    if (msg) { msg.textContent = ''; msg.classList.add('hidden'); }
    if (bd) bd.classList.add('hidden');
  }

  function refreshPinLockBanner() {
    const rem = getPinLockRemainingSec();
    const msg = document.getElementById('pinMsg');
    const inp = document.getElementById('pinInput');
    const btn = document.getElementById('btnPinUnlock');
    if (rem > 0) {
      if (msg) {
        msg.textContent = t('Đang tạm khóa do nhập sai 5 lần liên tiếp. Vui lòng thử lại sau {0} giây.',rem);
        msg.classList.remove('hidden');
      }
      if (inp) inp.disabled = true;
      if (btn) btn.disabled = true;
      return true;
    }
    if (inp) inp.disabled = false;
    if (btn) btn.disabled = false;
    if (msg && !msg.classList.contains('hidden')) {
      msg.textContent = '';
      msg.classList.add('hidden');
    }
    if (pinLockTimer) { clearInterval(pinLockTimer); pinLockTimer = null; }
    return false;
  }

  function openPinModal(onSuccess) {
    pendingPinAction = onSuccess || null;
    const bd = document.getElementById('pinModalBackdrop');
    const inp = document.getElementById('pinInput');
    if (inp) inp.value = '';
    if (bd) bd.classList.remove('hidden');
    translate(bd);
    const locked = refreshPinLockBanner();
    if (locked) {
      if (pinLockTimer) clearInterval(pinLockTimer);
      pinLockTimer = setInterval(refreshPinLockBanner, 500);
    } else if (inp) {
      setTimeout(function () { inp.focus(); }, 30);
    }
  }

  function requirePinThen(onSuccess) {
    if(global.THTPreview?.guest){setPinUnlocked(true);if(typeof onSuccess==='function')onSuccess();return;}
    if (isPinUnlocked()) {
      if (typeof onSuccess === 'function') onSuccess();
      return;
    }
    openPinModal(onSuccess);
  }

  function switchTab(tabId) {
    if (!isPinUnlocked()) {
      returnToWelcome();
      requirePinThen(function () { enterApp({ tab: tabId }); });
      return;
    }
    state.activeTab = tabId;
    document.querySelectorAll('.tab-btn').forEach(function (b) {
      b.classList.toggle('on', b.getAttribute('data-tab') === tabId);
    });
    document.querySelectorAll('.tab-pane').forEach(function (p) {
      p.classList.toggle('on', p.id === 'pane-' + tabId);
    });
    if (tabId === 'answer') {
      renderAnswerKey();
    }
    if (tabId === 'history') reloadHistory().catch(failHistory);
    translate();
    if (tabId === 'grade') {
      updateEditorGutter();
    }
    if (window.scrollY > 0) {
      const still = document.documentElement.hasAttribute('data-still') || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
    }
  }

  function enterApp(opts) {
    opts = opts || {};
    const targetTab = opts.tab || 'compose';
    if (!isPinUnlocked()) {
      requirePinThen(function () { enterApp(opts); });
      return;
    }
    const w = document.getElementById('welcomeScreen');
    const a = document.getElementById('appShell');
    a.querySelector('[data-tools-slot]').append($('aTools'));
    if (w) w.classList.add('hidden');
    if (a) a.classList.remove('hidden');
    if (opts.level) {
      state.cfg.level = opts.level;
      generateExam();
    } else if (!state.currentExam) {
      generateExam(true);
    }
    switchTab(targetTab);
    ready.then(()=>sync.run()).catch(failHistory);
    updateLockUI();
    renderAll();
  }

  // In theo trang A4 do ứng dụng tự dàn (js/print.js): không còn URL/ngày giờ của trình duyệt, tự đánh "Trang X/Y"
  function buildPrintFor(paneId) {
    document.querySelectorAll('.tab-pane').forEach(function (p) {
      p.classList.toggle('print-target', p.id === paneId);
    });
    if (!global.THTPrint) return 0;
    if (paneId === 'pane-answer') return global.THTPrint.build('answer', { settings: examSettings(), exam: state.currentExam });
    if (paneId === 'pane-view') return global.THTPrint.build('exam');
    global.THTPrint.clear();
    return 0;
  }

  function printPane(paneId) {
    const go = function () {
      buildPrintFor(paneId);
      lastPrintPane = paneId;
      window.print();
      setTimeout(function () { lastPrintPane = null; }, 1500);
    };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(go, go);
    else go();
  }


  /* ===== INIT & EVENTS ===== */
  function initBankCatFilter() {
    const sel = document.getElementById('bankCatFilter');
    if (!sel) return;
    let html = '<option value="all">Tất cả 12 dạng bài</option>';
    M.categories.forEach(function (c) {
      html += '<option value="' + c.id + '">' + U.esc(c.name) + '</option>';
    });
    sel.innerHTML = html;
  }

  function bindEvents() {
    $('aTheme').addEventListener('click', () => {
      switchTheme(appearance.nextMode(document.documentElement.dataset.themePref));
    });
    appearance.menu($('aPaletteBtn'), (code) => {
      setLang(code);applyTheme(document.documentElement.dataset.themePref);updateLockUI();
      renderAll(); sync.paint();
    });
    $('aHistorySearch').addEventListener('input',()=>{renderHistory();translate()});
    $('aOpenDuplicate').addEventListener('click',()=>openSaved(duplicateKey));
    $('externalExamFile').addEventListener('change',event=>{
      const file=event.target.files[0];event.target.value='';importExternal(file);
    });
    $('externalTemplate').addEventListener('click',()=>{
      if(isPinUnlocked())U.downloadBlob(new Blob([JSON.stringify(global.THT_SAMPLE_0312,null,2)],{type:'application/json'}),'de-mau-0312.json');
    });
    for(const id of ['cfgSchoolYear','cfgExamCode'])$(id).addEventListener('input',()=>{$('aDuplicate').hidden=true});
    document.addEventListener('click', function (ev) {
      const tabBtn = ev.target.closest('.tab-btn');
      if (tabBtn) {
        switchTab(tabBtn.getAttribute('data-tab'));
        return;
      }

      const gotoTab = ev.target.closest('[data-goto-tab]');
      if (gotoTab) {
        switchTab(gotoTab.getAttribute('data-goto-tab'));
        return;
      }

      const lvOpt = ev.target.closest('[data-level-opt]');
      if (lvOpt) {
        state.cfg.level = lvOpt.getAttribute('data-level-opt');
        renderBuilderControls();
        return;
      }

      const diffOpt = ev.target.closest('[data-diff-opt]');
      if (diffOpt) {
        state.cfg.diff = diffOpt.getAttribute('data-diff-opt');
        renderBuilderControls();
        return;
      }

      const catPick = ev.target.closest('[data-cat-pick]');
      if (catPick) {
        const cid = catPick.getAttribute('data-cat-pick');
        if (cid === 'ALL') {
          state.cfg.cats = [];
        } else {
          const i = state.cfg.cats.indexOf(cid);
          if (i === -1) state.cfg.cats.push(cid);
          else state.cfg.cats.splice(i, 1);
        }
        renderBuilderControls();
        return;
      }

      const swapBtn = ev.target.closest('[data-swap-idx]');
      if (swapBtn) {
        swapProblemAt(Number(swapBtn.getAttribute('data-swap-idx')));
        return;
      }

      const gradeBtn = ev.target.closest('[data-grade-id]');
      if (gradeBtn) {
        state.graderProblemId = gradeBtn.getAttribute('data-grade-id');
        renderGraderSelector();
        loadStarterForCurrent();
        switchTab('grade');
        return;
      }

      const copyBtn = ev.target.closest('[data-copy-sol]');
      if (copyBtn) {
        const p = examProblem(copyBtn.getAttribute('data-copy-sol'));
        if (p) {
          Promise.resolve(typeof global.THT_ENSURE_PROBLEM_DETAIL === 'function' ? global.THT_ENSURE_PROBLEM_DETAIL(p) : p)
            .then(function () {
              if (navigator.clipboard) {
                return navigator.clipboard.writeText(p.solution || '').then(function () { toast('Đã sao chép lời giải mẫu.'); });
              }
            })
            .catch(function (err) { toast('Không sao chép được lời giải: ' + (err.message || err), true); });
        }
        return;
      }

      const viewProb = ev.target.closest('[data-view-prob]');
      if (viewProb) {
        openProblemModal(viewProb.getAttribute('data-view-prob'));
        return;
      }

      const bp = ev.target.closest('[data-bank-page]');
      if (bp) {
        state.bankPage = Number(bp.getAttribute('data-bank-page')) || 1;
        renderBank();
        return;
      }

      if(ev.target.closest('[data-open-sample]')){if(isPinUnlocked())selectExam(X.copy(sampleExam),true);return}
      if(ev.target.closest('[data-sample-copy]')){copySample();return}
      const edit=ev.target.closest('[data-edit-external]');
      if(edit){editExternal(state.history[Number(edit.dataset.editExternal)]);return}
      if(ev.target.closest('[data-external-current-edit]')){editExternal(state.currentExam);return}
      const openHist = ev.target.closest('[data-open-hist]');
      if(openHist){openSaved(state.history[Number(openHist.dataset.openHist)]?.key);return}
      const delHist = ev.target.closest('[data-del-hist]');
      if(delHist){const row=state.history[Number(delHist.dataset.delHist)];if(row)deleteSaved(row.key);return}

      const act = ev.target.closest('[data-act]');
      if (act && isPinUnlocked()) {
        const a = act.getAttribute('data-act');
        if (a === 'dl-exam-docx' && state.currentExam) {
          const blob = U.buildExamDocx(state.currentExam, examSettings());
          U.downloadBlob(blob, examFilename('De_THT_BangA','.docx'));
          toast('Đã tạo và tải tệp Word đề thi (.docx).');
        } else if (a === 'dl-ans-docx' && state.currentExam) {
          Promise.resolve(
            typeof global.THT_ENSURE_PROBLEMS_DETAIL === 'function'
              ? global.THT_ENSURE_PROBLEMS_DETAIL(state.currentExam.items.map(function (it) { return it.problem; }))
              : null
          ).then(function () {
            const blob = U.buildAnswerDocx(state.currentExam, examSettings());
            U.downloadBlob(blob, examFilename('DapAn_HDC_THT_BangA','.docx'));
            toast('Đã tạo và tải tệp Word đáp án và hướng dẫn chấm (.docx).');
          }).catch(function (err) {
            toast('Lỗi xuất Word đáp án: ' + (err.message || String(err)), true);
          });
        } else if (a === 'dl-tests-zip' && state.currentExam) {
          toast('Đang tổng hợp và nén bộ test (.zip)...');
          Promise.resolve(U.buildTestsZip(state.currentExam)).then(function (blob) {
            U.downloadBlob(blob, 'BoTest_THT_BangA_' + U.slugAscii(state.currentExam.levelLabel) + '.zip');
            toast('Đã nén và tải bộ test (.zip).');
          }).catch(function (err) {
            toast('Lỗi tạo tệp ZIP bộ test: ' + (err.message || String(err)), true);
          });
        } else if (a === 'pdf-exam' || a === 'pdf-ans') {
          if (!state.currentExam) { toast('Chưa có đề để tải PDF.', true); return; }
          const isAns = a === 'pdf-ans';
          const btnEl = act;
          if (btnEl) btnEl.disabled = true;
          toast('Đang tạo tệp PDF...');
          Promise.resolve(isAns && typeof global.THT_ENSURE_PROBLEMS_DETAIL === 'function'
            ? global.THT_ENSURE_PROBLEMS_DETAIL(state.currentExam.items.map(function (it) { return it.problem; }))
            : null
          ).then(function () {
            if (isAns) renderAnswerKey();
            return global.THTPrint.makePdf(isAns ? 'answer' : 'exam', { settings: examSettings(), exam: state.currentExam }, function (i, n) {
              toast(t('Đang tạo PDF: trang {0}/{1}...',i,n));
            });
          }).then(function (blob) {
            U.downloadBlob(blob, examFilename(isAns?'DapAn_HDC_THT_BangA':'De_THT_BangA','.pdf'));
            toast('Đã tải tệp PDF.');
          }).catch(function (err) {
            toast('Không tạo được PDF: ' + (err && err.message ? err.message : err), true);
          }).then(function () { if (btnEl) btnEl.disabled = false; });
        } else if (a === 'print-exam') {
          printPane('pane-view');
        } else if (a === 'print-ans') {
          printPane('pane-answer');
        }
      }
    });

    // Welcome buttons
    const btnStart = document.getElementById('btnStartApp');
    if (btnStart) btnStart.addEventListener('click', function () { enterApp(); });
    document.querySelectorAll('[data-quick-level]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        enterApp({ level: btn.getAttribute('data-quick-level'), tab: 'compose' });
      });
    });
    const btnQuickGrade = document.getElementById('btnQuickGrade');
    if (btnQuickGrade) btnQuickGrade.addEventListener('click', function () { enterApp({ tab: 'grade' }); });

    const topBrand = document.getElementById('topBrand');
    if (topBrand) {
      topBrand.addEventListener('click', function () {
        returnToWelcome();
      });
    }

    // Nút Khóa lại trên thanh đầu trang & hộp nhập mã PIN
    const btnLockPin = document.getElementById('btnLockPin');
    if (btnLockPin) {
      btnLockPin.addEventListener('click', function () {
        if(!isPinUnlocked()){requirePinThen(()=>enterApp());return}
        setPinUnlocked(false);
        returnToWelcome();
        if(!global.THTPreview?.guest)toast('Đã khóa lại khu vực soạn đề.');
      });
    }
    // Safari/Chrome có thể khôi phục trang từ bộ nhớ đệm (Quay lại/Tiến tới): coi như tải lại, khóa và hỏi PIN lại.
    window.addEventListener('pageshow', function (ev) {
      if (ev && ev.persisted && isPinUnlocked()) {
        setPinUnlocked(false);
        returnToWelcome();
      }
    });

    const pinBd = document.getElementById('pinModalBackdrop');
    const pinForm = document.getElementById('pinForm');
    const pinInput = document.getElementById('pinInput');
    const btnPinCancel = document.getElementById('btnPinCancel');
    if (btnPinCancel) {
      btnPinCancel.addEventListener('click', function () {
        pendingPinAction = null;
        closePinModal();
      });
    }
    if (pinBd) {
      pinBd.addEventListener('click', function (e) {
        if (e.target === pinBd) {
          pendingPinAction = null;
          closePinModal();
        }
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && pinBd && !pinBd.classList.contains('hidden')) {
        pendingPinAction = null;
        closePinModal();
      }
    });
    if (pinInput) {
      pinInput.addEventListener('input', function () {
        const clean = this.value.replace(/\D/g, '').slice(0, 8);
        if (this.value !== clean) this.value = clean;
      });
    }
    if (pinForm) {
      pinForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        if (refreshPinLockBanner()) return;
        const pin = (pinInput ? pinInput.value : '').trim();
        const digest = await sha256Hex(PIN_SALT + pin);
        if (digest === PIN_HASH) {
          setPinFails(0);
          setPinLockUntil(0);
          setPinUnlocked(true);
          const action = pendingPinAction;
          pendingPinAction = null;
          closePinModal();
          toast('Đã mở khóa khu vực soạn đề.');
          if (typeof action === 'function') action();
        } else {
          const fails = getPinFails() + 1;
          pendingPinAction = null;
          closePinModal();
          returnToWelcome();
          if (fails >= PIN_MAX_FAILS) {
            setPinFails(0);
            setPinLockUntil(Date.now() + PIN_LOCK_MS);
            toast('Mã PIN không đúng. Đã sai 5 lần liên tiếp, tạm khóa 60 giây.', true);
          } else {
            setPinFails(fails);
            toast(t('Mã PIN không đúng (sai {0}/{1} lần).',fails,PIN_MAX_FAILS), true);
          }
        }
      });
    }

    // Builder controls
    const cfgCount = document.getElementById('cfgCount');
    if (cfgCount) cfgCount.addEventListener('change', function () { state.cfg.count = Number(this.value) || 4; });

    const btnGen = document.getElementById('btnGenerateExam');
    if (btnGen) btnGen.addEventListener('click', function () { generateExam(); });

    const btnResetUsed = document.getElementById('btnResetUsed');
    if (btnResetUsed) {
      btnResetUsed.addEventListener('click', function () {
        state.usedIds.clear();
        saveUsed();
        renderAll();
        toast('Đã xóa bộ nhớ bài đã dùng. Toàn bộ ngân hàng đã sẵn sàng.');
      });
    }

    // Grader events
    const gSel = document.getElementById('graderProblemSelect');
    if (gSel) {
      gSel.addEventListener('change', function () {
        state.graderProblemId = this.value;
        renderGraderProblemSummary();
      });
    }
    const ta = document.getElementById('studentCode');
    if (ta) {
      ta.addEventListener('input', updateEditorGutter);
      ta.addEventListener('scroll',syncTeacherInk);
      global.THTCodeEdit.bind(ta);
    }
    const btnStarter = document.getElementById('btnLoadStarter');
    if (btnStarter) btnStarter.addEventListener('click', loadStarterForCurrent);
    const btnGradeEx = document.getElementById('btnGradeEx');
    if (btnGradeEx) btnGradeEx.addEventListener('click', function () { runGrading(true); });
    const btnGradeAll = document.getElementById('btnGradeAll');
    if (btnGradeAll) btnGradeAll.addEventListener('click', function () { runGrading(false); });
    const pyFileInput = document.getElementById('studentPyFile');
    if (pyFileInput) {
      pyFileInput.addEventListener('change', function () {
        const f = this.files && this.files[0];
        if (!f) return;
        const r = new FileReader();
        r.onload = function () {
          const codeEl = document.getElementById('studentCode');
          if (codeEl) { codeEl.value = String(r.result || ''); updateEditorGutter(); }
          toast('Đã mở tệp ' + f.name);
        };
        r.readAsText(f, 'utf-8');
        this.value = '';
      });
    }

    // Bank filters + JSON import/export
    ['bankGroup','bankSearch', 'bankDiffFilter', 'bankCatFilter', 'bankOutFilter', 'bankExtraFilter'].forEach(function (id) {
      const el = document.getElementById(id);
      if (!el) return;
      const evName = id === 'bankSearch' ? 'input' : 'change';
      el.addEventListener(evName, function () {
        state.bankFilter.q = (document.getElementById('bankSearch') || {}).value || '';
        state.bankFilter.diff = (document.getElementById('bankDiffFilter') || {}).value || 'all';
        state.bankFilter.cat = (document.getElementById('bankCatFilter') || {}).value || 'all';
        state.bankFilter.out = (document.getElementById('bankOutFilter') || {}).value || 'all';
        state.bankFilter.extra = (document.getElementById('bankExtraFilter') || {}).value || 'all';
        state.bankPage = 1;
        renderBank();
      });
    });

    const btnExpJson = document.getElementById('btnExportBankJson');
    if (btnExpJson) {
      btnExpJson.addEventListener('click', async function () {
        try {
          toast(t('Đang nạp đầy đủ dữ liệu {0} bài để xuất JSON...',state.bank.length));
          if (typeof global.THT_ENSURE_PROBLEMS_DETAIL === 'function') {
            await global.THT_ENSURE_PROBLEMS_DETAIL(state.bank);
          }
          const payload = {
            app: 'THT-BangA-Python',
            formatVersion: 2,
            exportedAt: new Date().toISOString(),
            count: state.bank.length,
            problems: state.bank
          };
          const blob = new Blob([JSON.stringify(payload)], { type: 'application/json;charset=utf-8' });
          U.downloadBlob(blob, 'ngan_hang_tht_bang_a_' + state.bank.length + '_bai.json');
          toast(t('Đã xuất ngân hàng {0} bài (.json).',state.bank.length));
        } catch (err) {
          toast('Lỗi xuất ngân hàng JSON: ' + (err && err.message ? err.message : String(err)), true);
        }
      });
    }
    const impInput = document.getElementById('importBankJsonFile');
    if (impInput) {
      impInput.addEventListener('change', function () {
        const f = this.files && this.files[0];
        if (!f) return;
        const r = new FileReader();
        r.onerror = function () {
          toast('Lỗi đọc tệp JSON từ máy: ' + (r.error ? r.error.message : 'không rõ'), true);
        };
        r.onload = async function () {
          try {
            const parsed = JSON.parse(String(r.result || ''));
            const arr = Array.isArray(parsed) ? parsed : (Array.isArray(parsed.problems) ? parsed.problems : null);
            if (!arr || arr.length === 0) throw new Error('Tệp JSON không có danh sách bài hợp lệ.');
            const valid = arr.filter(function (p) { return p && p.id && p.title && p.solution && Array.isArray(p.tests); });
            if (!valid.length) throw new Error('Không có bài nào đạt định dạng chuẩn.');
            valid.forEach(function (p) {
              p._detailLoaded = true;
              p.testCount = p.tests.length;
            });
            if (!global.THTStorage) {
              throw new Error('Không tìm thấy mô-đun lưu trữ IndexedDB.');
            }
            const existing = await global.THTStorage.loadCustomBank();
            const customMap = new Map(existing.map(function (p) { return [p.id, p]; }));
            valid.forEach(function (p) { customMap.set(p.id, p); });
            await global.THTStorage.saveCustomBank(Array.from(customMap.values()));

            const map = new Map(state.bank.map(function (p) { return [p.id, p]; }));
            valid.forEach(function (p) { map.set(p.id, p); });
            setBank(Array.from(map.values()));
            renderAll();
            toast(t('Đã nhập và lưu bền {0} bài vào IndexedDB.',valid.length));
          } catch (err) {
            toast('Lỗi nhập/lưu JSON: ' + (err && err.message ? err.message : String(err)), true);
          }
        };
        r.readAsText(f, 'utf-8');
        this.value = '';
      });
    }

    // Modal close
    const closeModal = document.getElementById('btnCloseProbModal');
    const modalBd = document.getElementById('probModalBackdrop');
    if (closeModal && modalBd) {
      closeModal.addEventListener('click', function () { modalBd.classList.add('hidden'); });
      modalBd.addEventListener('click', function (e) { if (e.target === modalBd) modalBd.classList.add('hidden'); });
    }

    $('btnClearHistory').addEventListener('click',()=>deleteSaved());

    // Ô Năm học ở tab Soạn đề: sửa một chỗ, lưu localStorage, cập nhật đề đang xem
    const cfgYear = document.getElementById('cfgSchoolYear');
    if (cfgYear) {
      cfgYear.value = state.settings.schoolYear;
      cfgYear.addEventListener('input', function () {
        state.settings.schoolYear = cfgYear.value.trim() || DEFAULT_SETTINGS.schoolYear;
        saveSettings();
        const sy = document.getElementById('setSchoolYear');
        if (sy) sy.value = state.settings.schoolYear;
        renderExamPaper();
      });
    }

    // Settings save & reset
    const btnSaveSet = document.getElementById('btnSaveSettings');
    if (btnSaveSet) {
      btnSaveSet.addEventListener('click', function () {
        state.settings.orgName = (document.getElementById('setOrgName').value || '').trim() || DEFAULT_SETTINGS.orgName;
        state.settings.schoolYear = (document.getElementById('setSchoolYear').value || '').trim() || DEFAULT_SETTINGS.schoolYear;
        state.settings.durPhuong = Number(document.getElementById('setDurPhuong').value) || 90;
        state.settings.durThanhPho = Number(document.getElementById('setDurThanhPho').value) || 100;
        state.settings.durTinh = Number(document.getElementById('setDurTinh').value) || 120;
        state.settings.timeLimitMs = Math.max(500, Number(document.getElementById('setTimeLimit').value) || 1500);
        saveSettings();
        if (state.currentExam) state.currentExam.duration = getLevelDuration(state.currentExam.level);
        renderAll();
        toast('Đã lưu cài đặt.');
      });
    }
    const btnResetSet = document.getElementById('btnResetSettings');
    if (btnResetSet) {
      btnResetSet.addEventListener('click', function () {
        state.settings = Object.assign({}, DEFAULT_SETTINGS);
        saveSettings();
        renderAll();
        toast('Đã khôi phục cài đặt mặc định.');
      });
    }
    const btnSettingsClearUsed = document.getElementById('btnSettingsClearUsed');
    if (btnSettingsClearUsed) {
      btnSettingsClearUsed.addEventListener('click', function () {
        state.usedIds.clear();
        saveUsed();
        renderAll();
        toast('Đã xóa danh sách bài đã dùng.');
      });
    }

    // Chế độ Tự động: theo dõi giao diện hệ thống (sáng/tối) liên tục
    watchSystemTheme();

    // In từ menu trình duyệt (Safari: Chia sẻ > In, Ctrl/Cmd+P): dàn trang ngay trước khi in
    window.addEventListener('beforeprint', function () {
      if (!isPinUnlocked()) return;
      if (lastPrintPane) { lastPrintPane = null; return; }
      const active = document.querySelector('.tab-pane.on');
      const id = active && active.id === 'pane-answer' ? 'pane-answer' : (state.currentExam ? 'pane-view' : null);
      if (id) buildPrintFor(id);
    });

    // Pyodide status listener
    G.onStatus(function (st, msg) {
      const badge = document.getElementById('pyStatusBadge');
      const txt = document.getElementById('pyStatusText');
      if (!badge || !txt) return;
      badge.className = 'py-status' + (st === 'ready' ? ' ready' : (st === 'error' ? ' err' : ''));
      txt.textContent = t(msg);
      translate(txt);
    });
  }

  let ready;
  document.addEventListener('DOMContentLoaded', function () {
    applyTheme(appearance.load(), false, false);
    ready=loadStorage().then(openHistory).then(migrateHistory).then(reloadHistory);
    ready.catch(failHistory);
    sync.init({ db:()=>db, active:isPinUnlocked, update:async()=>{
      await reloadHistory();
      const current=state.currentExam;
      if(!current||external(current))return;
      const saved=await examStore.get(db,current.key);
      if(state.currentExam===current && (!saved || modified(saved)>modified(current))){
        state.currentExam=saved||null; renderAll();
      }
    }});
    initBankCatFilter();
    bindEvents();
    updateLockUI();
    renderAll();
    updateEditorGutter();
  });

  global.THTApp = {
    state: state,
    generateExam: generateExam,
    enterApp: enterApp,
    switchTab: switchTab,
    sha256Hex: sha256Hex,
    sha256JsHex: sha256JsHex
  };
})(window);
