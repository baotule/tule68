/* D1 Glass Liquid — cài đặt kính, nhớ lựa chọn từng máy. Gỡ tệp này là về gốc. */
(function () {
  var H = document.documentElement;
  function get(k, d) { try { return localStorage.getItem(window.THTPreview?.key(k)||k) || d; } catch (e) { return d; } }
  function set(k, v) { try { localStorage.setItem(window.THTPreview?.key(k)||k, v); } catch (e) {} }
  var weak = (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) ||
             (navigator.deviceMemory && navigator.deviceMemory <= 4);
  var glass = get('d1.glass', 'auto'), guide = get('d1.guide', 'on'),
      sweep = get('d1.sweep', 'on'), autoDown = get('d1.autodown', 'on');
  if (['auto', 'full', 'balanced', 'light'].indexOf(glass) < 0) glass = 'auto';

  function themePref() {
    var p = get('tht-d1-theme', H.getAttribute('data-theme-pref') || 'auto');
    return (p === 'light' || p === 'dark') ? p : 'auto';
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
    var g = document.getElementById('swGuide'), s = document.getElementById('swSweep'),
        a = document.getElementById('swAuto');
    if (g) g.checked = guide === 'on';
    if (s) s.checked = sweep === 'on';
    if (a) a.checked = autoDown === 'on';
  }
  function fpsWatch() {
    if (autoDown !== 'on' || H.dataset.glass === 'light') return;
    var frames = 0, start = performance.now();
    function tick(now) {
      frames++;
      if (now - start < 2000) { requestAnimationFrame(tick); return; }
      var fps = frames * 1000 / (now - start);
      if (fps < 40) {
        glass = H.dataset.glass === 'full' ? 'balanced' : 'light';
        set('d1.glass', glass); applyGlass();
      }
    }
    requestAnimationFrame(tick);
  }
  function bind() {
    applyGlass(); setTimeout(fpsWatch, 800);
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
    document.querySelectorAll('#segGlass button').forEach(function (b) {
      b.addEventListener('click', function () { glass = b.dataset.v; set('d1.glass', glass); applyGlass(); });
    });
    document.querySelectorAll('#segTheme button').forEach(function (b) {
      b.addEventListener('click', function () {
        var v = b.dataset.v;
        if (window.D1App && window.D1App.applyTheme) window.D1App.applyTheme(v);
        else {
          set('tht-d1-theme', v);
          var dark = v === 'dark' || (v === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
          H.setAttribute('data-theme', dark ? 'dark' : 'light');
          H.setAttribute('data-theme-pref', v);
          document.querySelectorAll('.theme-btn').forEach(function (t) { t.setAttribute('data-mode', v); });
        }
        applyGlass();
      });
    });
    [['swGuide', function (v) { guide = v; set('d1.guide', v); }],
     ['swSweep', function (v) { sweep = v; set('d1.sweep', v); }],
     ['swAuto', function (v) { autoDown = v; set('d1.autodown', v); }]]
    .forEach(function (pair) {
      var el = document.getElementById(pair[0]);
      if (el) el.addEventListener('change', function () { pair[1](el.checked ? 'on' : 'off'); applyGlass(); });
    });
    if (window.MutationObserver) {
      new MutationObserver(function () { applyGlass(); })
        .observe(H, { attributes: true, attributeFilter: ['data-theme-pref'] });
    }
  }
  applyGlass();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
  else bind();
})();
