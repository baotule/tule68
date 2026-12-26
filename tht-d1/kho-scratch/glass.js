/* Kho Scratch — Glass Liquid cam vàng đồng bộ tht-d1: bánh răng Cài đặt 6 dòng,
   nhớ lựa chọn từng máy (dùng chung khóa d1.* với tht-d1 cùng nhà).
   Gỡ glass.css + glass.js là về gốc; hộp Cài đặt/nút do tệp này tự dựng. */
(function () {
  var H = document.documentElement;
  function get(k, d) { try { return localStorage.getItem(k) || d; } catch (e) { return d; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  var weak = (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) ||
             (navigator.deviceMemory && navigator.deviceMemory <= 4);
  var glass = get('d1.glass', 'auto'), guide = get('d1.guide', 'on'),
      sweep = get('d1.sweep', 'on'), autoDown = get('d1.autodown', 'on');
  if (['auto', 'full', 'balanced', 'light'].indexOf(glass) < 0) glass = 'auto';
  var GLASS_NAME = { full: 'Đầy đủ', balanced: 'Cân bằng', light: 'Nhẹ (gốc)' };

  function themePref() {
    var p = get('khoTheme', 'auto');
    return (p === 'light' || p === 'dark' || p === 'auto') ? p : 'auto';
  }
  function applyTheme(pref) {
    set('khoTheme', pref); set('tht-d1-theme', pref);
    var dark = pref === 'dark' ||
      (pref === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
    H.setAttribute('data-theme', dark ? 'dark' : 'light');
    H.setAttribute('data-theme-pref', pref);
    var sel = document.getElementById('theme');
    if (sel) sel.value = pref; /* giữ ô chọn gốc khớp, không kích hoạt logic cũ */
    var tb = document.querySelector('.theme-btn');
    if (tb) {
      tb.setAttribute('data-mode', pref);
      tb.querySelectorAll('svg').forEach(function (s) {
        s.style.display = s.getAttribute('data-glyph') === pref ? 'block' : 'none';
      });
    }
  }
  function applyGlass() {
    H.dataset.glass = glass === 'auto' ? (weak ? 'light' : 'full') : glass;
    H.dataset.guide = guide; H.dataset.sweep = sweep;
    document.querySelectorAll('#segGlass button').forEach(function (b) {
      var on = b.dataset.v === glass;
      b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var tv = themePref();
    document.querySelectorAll('#segTheme button').forEach(function (b) {
      var on = b.dataset.v === tv;
      b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var run = document.getElementById('glassRunning');
    if (run) run.innerHTML = 'Đang chạy: <b>' + GLASS_NAME[H.dataset.glass] + '</b>';
    [['swGuide', guide], ['swSweep', sweep], ['swAuto', autoDown]].forEach(function (p) {
      var el = document.getElementById(p[0]);
      if (el) el.checked = p[1] === 'on';
    });
  }
  function fpsWatch() {
    if (autoDown !== 'on' || H.dataset.glass === 'light') return;
    var frames = 0, start = performance.now();
    function tick(now) {
      frames++;
      if (now - start < 2000) { requestAnimationFrame(tick); return; }
      if (frames * 1000 / (now - start) < 40) {
        glass = H.dataset.glass === 'full' ? 'balanced' : 'light';
        set('d1.glass', glass); applyGlass();
      }
    }
    requestAnimationFrame(tick);
  }

  var GEAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/>' +
    '<path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33' +
    ' 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06' +
    'a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09' +
    'A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33' +
    'H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06' +
    'a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09' +
    'a1.65 1.65 0 0 0-1.51 1z"/></svg>';
  var GLYPH = {
    auto: '<svg data-glyph="auto" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path data-fill d="M12 3a9 9 0 0 0 0 18Z"/></svg>',
    light: '<svg data-glyph="light" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5m0 14v2.5M2.5 12H5m14 0h2.5M5.3 5.3l1.8 1.8m9.8 9.8 1.8 1.8M5.3 18.7l1.8-1.8m9.8-9.8 1.8-1.8"/></svg>',
    dark: '<svg data-glyph="dark" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 3a9.1 9.1 0 1 0 11 11A8 8 0 0 1 10 3Z"/></svg>'
  };

  function build() {
    var bar = document.querySelector('header .bar');
    if (bar && !document.querySelector('.g-tools')) {
      var tools = document.createElement('div');
      tools.className = 'g-tools';
      tools.innerHTML =
        '<button type="button" class="theme-btn" aria-label="Chế độ giao diện" title="Chế độ giao diện">' +
          GLYPH.auto + GLYPH.light + GLYPH.dark + '</button>' +
        '<button type="button" class="set-open" aria-label="Cài đặt" title="Cài đặt">' + GEAR + '</button>';
      bar.appendChild(tools);
    }
    if (!document.getElementById('setDlg')) {
      var dlg = document.createElement('dialog');
      dlg.id = 'setDlg'; dlg.setAttribute('aria-labelledby', 'setTitle');
      dlg.innerHTML =
        '<h2 id="setTitle">Cài đặt</h2>' +
        '<div class="set-row"><b>Giao diện</b><div class="seg" id="segTheme">' +
          '<button type="button" data-v="auto">Tự động</button>' +
          '<button type="button" data-v="light">Sáng</button>' +
          '<button type="button" data-v="dark">Tối</button></div></div>' +
        '<div class="set-row"><b>Kính</b><div class="seg" id="segGlass">' +
          '<button type="button" data-v="auto">Tự động</button>' +
          '<button type="button" data-v="full">Đầy đủ</button>' +
          '<button type="button" data-v="balanced">Cân bằng</button>' +
          '<button type="button" data-v="light">Nhẹ (gốc)</button></div>' +
          '<span class="set-running" id="glassRunning"></span></div>' +
        '<div class="set-row"><b>Kính dẫn lối</b><input type="checkbox" class="sw" id="swGuide" aria-label="Kính dẫn lối"></div>' +
        '<div class="set-row"><b>Tia sáng nút</b><input type="checkbox" class="sw" id="swSweep" aria-label="Tia sáng nút"></div>' +
        '<div class="set-row"><b>Tự hạ máy yếu</b><input type="checkbox" class="sw" id="swAuto" aria-label="Tự hạ máy yếu"></div>' +
        '<div class="set-row"><b>Đồng bộ</b><span>Sắp có</span></div>' +
        '<button type="button" id="setClose">Đóng</button>';
      document.body.appendChild(dlg);
    }
  }

  function bind() {
    build();
    applyTheme(themePref());
    applyGlass();
    setTimeout(fpsWatch, 800);
    var dlg = document.getElementById('setDlg');
    document.querySelectorAll('.set-open').forEach(function (b) {
      b.addEventListener('click', function () {
        applyGlass();
        if (dlg && dlg.showModal && !dlg.open) dlg.showModal();
      });
    });
    var close = document.getElementById('setClose');
    if (close && dlg) close.addEventListener('click', function () { dlg.close(); });
    if (dlg) dlg.addEventListener('click', function (e) {
      var r = dlg.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dlg.close();
    });
    var tb = document.querySelector('.theme-btn');
    if (tb) tb.addEventListener('click', function () {
      var order = ['auto', 'light', 'dark'];
      applyTheme(order[(order.indexOf(themePref()) + 1) % 3]);
      applyGlass();
    });
    document.querySelectorAll('#segGlass button').forEach(function (b) {
      b.addEventListener('click', function () { glass = b.dataset.v; set('d1.glass', glass); applyGlass(); });
    });
    document.querySelectorAll('#segTheme button').forEach(function (b) {
      b.addEventListener('click', function () { applyTheme(b.dataset.v); applyGlass(); });
    });
    [['swGuide', function (v) { guide = v; set('d1.guide', v); }],
     ['swSweep', function (v) { sweep = v; set('d1.sweep', v); }],
     ['swAuto', function (v) { autoDown = v; set('d1.autodown', v); }]]
    .forEach(function (pair) {
      var el = document.getElementById(pair[0]);
      if (el) el.addEventListener('change', function () { pair[1](el.checked ? 'on' : 'off'); applyGlass(); });
    });
    if (matchMedia('(prefers-color-scheme: dark)').addEventListener) {
      matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function () {
        if (themePref() === 'auto') applyTheme('auto');
      });
    }
  }
  applyTheme(themePref());
  applyGlass();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
  else bind();
})();
