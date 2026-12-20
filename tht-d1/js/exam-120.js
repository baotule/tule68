(function () {
  'use strict';
  const bank = Array.isArray(window.D1Exam120) ? window.D1Exam120 : [];
  const base = '../tht-d1-120/';
  const DEFAULT_UNIT = 'Trường Tiểu học Huỳnh Ngọc Huệ';
  const DEFAULT_CONTEST = 'Hội thi Tin học trẻ';
  const $ = id => document.getElementById(id);
  const get = id => $('d120-' + id);
  const copy = {
    min60:['60 phút','60 minutes'], min120:['120 phút','120 minutes'],
    stat120:['Đề 120 phút','120-minute exams'],
    allLevels:['Tất cả mức độ','All levels'], allTopics:['Tất cả chủ đề','All topics'],
    easy:['Dễ','Easy'], medium:['Trung bình','Intermediate'], hard:['Nâng cao','Advanced'],
    detail:['Nội dung kịch bản','Scenario content'],
    rule:['Yêu cầu lập trình','Programming requirements'],
    cases:['Tình huống và điều kiện hoàn thành','Cases and completion criteria'],
    random:['Chọn đề ngẫu nhiên theo mức','Pick a random exam by level'],
    static:['Chọn mẫu, điền năm học rồi xem đề hoặc lưu lịch sử.','Choose a scenario, enter the school year, then preview or save.'],
    loading:['Đang tải nội dung đề…','Loading scenario details…'],
    error:['Chưa tải được nội dung mẫu đề.','Could not load scenario details.'],
    empty:['Không có đề phù hợp.','No matching exams.']
  };
  const t = k => copy[k][document.documentElement.lang === 'en' ? 1 : 0];
  const sources = Array.isArray(window.D1Exam120Sources) ? window.D1Exam120Sources : [];
  const pending = new Map();
  function request(file) {
    if (!file) return Promise.reject(new Error('No data shard'));
    if (!pending.has(file)) {
      pending.set(file, fetch(base + 'data/' + file).then(r => {
        if (!r.ok) throw new Error('Exam data unavailable');
        return r.json();
      }).catch(err => { pending.delete(file); throw err; }));
    }
    return pending.get(file);
  }
  function textNode(el, key) {
    el.removeAttribute('data-i18n');
    el.setAttribute('data-120',key);
    el.textContent = t(key);
  }
  function labelFor(id, key) { textNode(get(id).closest('label').querySelector('span'), key); }
  function op(value, label, lang) {
    const e = new Option(label, value);
    if (lang) e.lang = lang;
    return e;
  }
  function names(xs) { return (xs || []).map(x => x.name).filter(Boolean).join(', '); }
  function set(id, value) { get(id).value = value || ''; }
  function status(key) { textNode(get('status'), key); }
  let active = false, layout, slots, selected, rows = [], token = 0;
  let unitName = DEFAULT_UNIT;
  function setUnit(value) {
    unitName = typeof value === 'string' ? value.trim().replace(/[\p{Cc}\p{Cf}]/gu,'').trim().slice(0,96) : DEFAULT_UNIT;
    if (get('edPrintUnit')) set('edPrintUnit',unitName);
  }
  function choose(row) {
    if (row?.[0] !== selected?.[0]) setUnit(DEFAULT_UNIT);
    selected = row;
  }
  function show() {
    const myToken = ++token;
    const row = selected;
    ['edBackdrops','edSprites','edStory','edPart1','edPart2'].forEach(id => set(id,''));
    get('rubricEditor').replaceChildren();
    set('edCode',row?.[0]); set('edTitle',row?.[1]);
    ['btnApplyCompose','btnSaveHistory'].forEach(id => { get(id).disabled = !row; });
    const note = get('status');
    note.hidden = false;
    if (!row) { status('empty'); return; }
    status('loading');
    request(sources[row[6]]).then(exams => {
      if (token !== myToken) return;
      const ex = exams.find(e => e.code === row[0]);
      if (!ex) throw new Error('Selected exam not found');
      set('edBackdrops',names(ex.backdrops)); set('edSprites',names(ex.sprites));
      set('edStory',ex.context); set('edPart1',(ex.rules || ex.required || []).join('\n'));
      set('edPart2',[...(ex.timedEvents || []),...(ex.exceptions || []),...(ex.extensions || []),ex.measurable].filter(Boolean).join('\n'));
      const vi = document.createElement('div'); vi.lang = 'vi';
      for (const [criterion, points] of ex.rubric || []) {
        const line = document.createElement('p');
        line.className = 'd120-note'; line.textContent = criterion + ' · ' + points;
        vi.append(line);
      }
      get('rubricEditor').append(vi);
      status('static');
    }).catch(() => { if (token === myToken) status('error'); });
  }
  function filter() {
    const level = get('cfgLevel').value, topic = get('cfgTopic').value;
    rows = bank.filter(e => (level === 'all' || e[2] === level) && (topic === 'all' || e[4] === topic));
    const sel = get('cfgScenario');
    sel.replaceChildren(...rows.map(e => op(e[0], '[' + e[0] + ' · ' + e[3] + '] ' + e[1], 'vi')));
    get('btnRandomExam').disabled = sel.disabled = !rows.length;
    const next = rows.find(e => e[0] === selected?.[0]) || rows[0];
    if (next !== selected || token === 0) { choose(next); show(); }
    if (selected) sel.value = selected[0];
  }
  function options() {
    const levels = get('cfgLevel'), topics = get('cfgTopic');
    const oldLevel = levels.value || 'all', oldTopic = topics.value || 'all';
    levels.replaceChildren(op('all', t('allLevels')), ...['easy','medium','hard'].map(k => op(k, t(k))));
    const counts = new Map();
    bank.forEach(e => counts.set(e[4], (counts.get(e[4]) || 0) + 1));
    topics.replaceChildren(op('all', t('allTopics') + ' (' + counts.size + ')'),
      ...Array.from(counts, ([k,n]) => op(k,k + ' (' + n + ')','vi')));
    levels.value = oldLevel; topics.value = oldTopic;
  }
  function render() {
    document.querySelectorAll('[data-120]').forEach(n => { n.textContent = t(n.getAttribute('data-120')); });
    if (active) { options(); filter(); }
  }
  function setMode(is120) {
    if (!layout || active === is120) return;
    const duration = $('edDuration');
    const keepFocus = document.activeElement === duration;
    active = is120;
    $('composeLayout').hidden = is120;
    layout.hidden = !is120;
    const slot = slots[is120 ? 1 : 0];
    slot.before(duration);
    if (keepFocus) duration.focus({preventScroll:true});
    render();
  }
  function snapshot(validate) {
    if (!selected) return null;
    const control = get('edYear');
    const year = (control.value || '').trim().replace(/[–—]/g,'-').replace(/\s*-\s*/g,'-');
    if (validate && !/^\d{4}-\d{4}$/.test(year)) {
      control.reportValidity();
      control.focus();
      return null;
    }
    return {
      kind: 'd1-120',
      code: selected[0], sourceCode: selected[0], title: selected[1], level: selected[2],
      levelLabel: selected[3], topic: selected[4], duration: 120,
      year: /^\d{4}-\d{4}$/.test(year) ? year : '2026-2027', submitFile: 'D1.sb3',
      unitName,
      contestName: get('edContestName').value.trim() || DEFAULT_CONTEST
    };
  }
  async function resolve(saved) {
    const record = saved || snapshot(false);
    const row = record && bank.find(e => e[0] === (record.sourceCode || record.code));
    if (!row) throw new Error('No 120-minute scenario selected');
    const raw = (await request(sources[row[6]])).find(e => e.code === row[0]);
    if (!raw) throw new Error('Could not find the selected scenario');
    return Object.assign({},raw,{
      code: row[0], sourceCode: row[0], duration: 120,
      year: record.year,
      contestName: record.contestName,
      unitName: record.unitName,
      submitFile: 'D1.sb3'
    });
  }
  function restore(record) {
    const code = String(record.sourceCode || record.code || '').toUpperCase();
    const row = bank.find(e => e[0] === code);
    if (!row) return false;
    const lv = get('cfgLevel'), tp = get('cfgTopic');
    if (lv.value !== 'all' && lv.value !== row[2]) lv.value = 'all';
    if (tp.value !== 'all' && tp.value !== row[4]) tp.value = 'all';
    if (record.year) set('edYear',record.year);
    if (record.contestName) set('edContestName',record.contestName);
    choose(row);
    if (record.kind === 'd1-120') setUnit(record.unitName);
    filter();
    show();
    return true;
  }
  function init(actions) {
    const original = $('composeLayout');
    layout = original.cloneNode(true);
    layout.id = 'composeLayout120'; layout.hidden = true;
    layout.querySelectorAll('[id]').forEach(el => { el.id = 'd120-' + el.id; });
    const makeSlot = () => { const s = document.createElement('span'); s.hidden = true; return s; };
    slots = [makeSlot(),makeSlot()];
    $('edDuration').after(slots[0]);
    layout.querySelector('#d120-edDuration').replaceWith(slots[1]);
    original.after(layout);
    layout.querySelectorAll('input, textarea').forEach(el => { el.readOnly = true; el.lang = 'vi'; });
    ['btnShuffleFlavor','btnResetScenario','btnAddRubric','btnBalanceRubric','rubricSumBadge'].forEach(id => { get(id).hidden = true; });
    get('rubricEditor').replaceChildren();
    const year = get('edYear');
    year.readOnly = false; year.required = true;
    year.pattern = '[0-9]{4}(?:-|–|—)[0-9]{4}';
    year.inputMode = 'text';
    year.title = '2026-2027';
    get('edContestName').readOnly = false;
    set('edYear','2026-2027'); set('edSubmitFile','D1.sb3'); set('edContestName',DEFAULT_CONTEST); setUnit(DEFAULT_UNIT);
    textNode(layout.querySelector('[data-i18n="editTitle"]'), 'detail');
    textNode(get('btnRandomExam').querySelector('span'),'random');
    labelFor('edPart1','rule'); labelFor('edPart2','cases');
    const preview = get('btnApplyCompose'), save = get('btnSaveHistory');
    const note = document.createElement('p');
    note.id = 'd120-status'; note.className = 'd120-note'; note.setAttribute('role','status');
    preview.parentElement.after(note);
    preview.addEventListener('click',() => { const record = snapshot(true); if (record) actions.preview(record); });
    save.addEventListener('click',() => { const record = snapshot(true); if (record) actions.save(record); });
    ['cfgLevel','cfgTopic'].forEach(id => get(id).addEventListener('change',filter));
    get('cfgScenario').addEventListener('change', function () { choose(rows.find(e => e[0] === this.value)); show(); });
    get('btnRandomExam').addEventListener('click',() => {
      const pool = rows.length > 1 ? rows.filter(e => e !== selected) : rows;
      if (pool.length) { choose(pool[Math.floor(Math.random() * pool.length)]); get('cfgScenario').value = selected[0]; show(); }
    });
    render();
  }
  window.D1Exam120UI = {init,render,setMode,snapshot,resolve,restore,setUnit};
})();
