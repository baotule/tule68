(function (global) {
  'use strict';
  const $ = id => document.getElementById(id);
  const filterIds = ['bankLevelFilter','bankFormatFilter','bankTopicFilter'];
  const isEn = () => document.documentElement.lang === 'en';
  const index = () => Array.isArray(global.D1Exam120) ? global.D1Exam120 : [];
  const localeNumber = value => String(value).replace(/\B(?=(\d{3})+(?!\d))/g, isEn() ? ',' : '.');
  const unit = () => isEn() ? 'exams' : 'đề';
  const text = (key, fallback) => global.D1I18n?.t?.(key) || fallback;
  function countText(duration, filtered, current, count60) {
    return localeNumber(count60 + index().length) + ' ' + unit() + ' · ' +
      duration + (isEn() ? ' min' : ' phút') + ' · ' + localeNumber(filtered) + '/' + localeNumber(current);
  }
  function normalize(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
      .replace(/đ/g, 'd').replace(/[‐‑‒–—−]/g, '-').trim();
  }
  let mode = '60', saved60 = null, lang120 = '';
  const state120 = { bankSearch:'', bankLevelFilter:'all', bankFormatFilter:'all', bankTopicFilter:'all' };
  function read60() {
    const input = $('bankSearch');
    return {
      query: input.value, placeholder: input.placeholder,
      filters: filterIds.map(id => {
        const node = $(id);
        return [id, node.innerHTML, node.value];
      })
    };
  }
  function restore60(rebuild) {
    if (!saved60) return;
    const input = $('bankSearch');
    input.value = saved60.query; input.placeholder = text('phBankSearch', saved60.placeholder);
    for (const [id, html, value] of saved60.filters) {
      const node = $(id);
      node.innerHTML = html; node.value = value;
    }
    if (typeof rebuild === 'function') rebuild();
  }
  function options(sel, entries) {
    sel.replaceChildren(...entries.map(([value,label]) => new Option(label,value)));
    if (sel.options[0]) sel.options[0].dataset.d120Option = 'true';
  }
  function setup120(rows) {
    const counts = new Map(), levels = {easy:0, medium:0, hard:0};
    for (const row of rows) {
      counts.set(row[4], (counts.get(row[4]) || 0) + 1);
      if (Object.hasOwn(levels,row[2])) levels[row[2]]++;
    }
    const n = rows.length;
    options($('bankLevelFilter'), [
      ['all', text('allLevels','Tất cả mức độ')],
      ['easy',text('levelEasy','Dễ')+' ('+levels.easy+' '+unit()+')'],
      ['medium',text('levelMedium','Trung bình')+' ('+levels.medium+' '+unit()+')'],
      ['hard',text('levelHard','Nâng cao')+' ('+levels.hard+' '+unit()+')']
    ]);
    options($('bankTopicFilter'), [
      ['all',text('allTopics','Tất cả chủ đề')+' ('+counts.size+')'],
      ...Array.from(counts, ([value,count]) => [value,value+' ('+count+')'])
    ]);
    options($('bankFormatFilter'), [
      ['all',(isEn()?'All formats':'Tất cả dạng đề')+' ('+n+')'],
      ['long',(isEn()?'Long exams (2–4 pages':'Đề dài (2–4 trang')+' · '+n+')']
    ]);
    for (const id of filterIds) {
      const node = $(id);
      node.value = state120[id];
      if (!node.value) node.value = state120[id] = 'all';
    }
    $('bankSearch').placeholder = isEn() ? 'Exam title, code or topic…' : 'Tên đề, mã đề hoặc chủ đề…';
    lang120 = document.documentElement.lang;
  }
  function node(tag, cls, copy) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (copy != null) e.textContent = copy;
    return e;
  }
  function action(copy, act, code, primary) {
    const btn = node('button',primary?'btn-primary btn-sm':'btn-sm',copy);
    btn.type = 'button';
    btn.dataset.act = act; btn.dataset.code = code; btn.dataset.bankDuration = '120';
    return btn;
  }
  function card(row) {
    const [code,title,level,levelLabel,topic,style] = row;
    const item = node('article','bank-item');
    const tags = node('div','row');
    tags.append(node('span','pill pill-code',code),
      node('span','pill pill-' + (['easy','medium','hard'].includes(level)?level:'medium'),levelLabel),
      node('span','pill pill-topic',topic));
    const h3 = node('h3',null,title); h3.lang = 'vi';
    const foot = node('div','bank-item-foot'), buttons = node('div','row');
    buttons.append(action(text('btnViewSample','Xem đề mẫu'),'view-sample',code,false),
      action(text('btnEditCompose','Soạn / Biên tập'),'edit-compose',code,true));
    foot.append(node('span','d120-note',isEn() ? '120 min · 10 points' : '120 phút · 10,0 điểm'),buttons);
    item.append(tags,h3);
    if (style) { const p = node('p','story-snippet',style); p.lang = 'vi'; item.append(p); }
    item.append(foot);
    return item;
  }
  function render(duration, count60, rebuild60Options) {
    const nextMode = String(duration) === '120' ? '120' : '60';
    if (nextMode === '60') {
      if (mode === '120') restore60(rebuild60Options);
      mode = '60';
      return false;
    }
    const list = $('bankList'), input = $('bankSearch');
    if (!list || !input || filterIds.some(id => !$(id))) return false;
    const rows = index();
    if (mode === '60') {
      saved60 = read60();
      input.value = state120.bankSearch;
      setup120(rows);
    } else {
      state120.bankSearch = input.value;
      for (const id of filterIds) {
        const sel = $(id);
        if (sel.options[0]?.dataset.d120Option && sel.value) state120[id] = sel.value;
      }
      if (lang120 !== document.documentElement.lang || filterIds.some(id => !$(id).options[0]?.dataset.d120Option)) setup120(rows);
    }
    mode = '120';
    const q = normalize(state120.bankSearch);
    const filtered = rows.filter(row => (state120.bankLevelFilter === 'all' || row[2] === state120.bankLevelFilter)
      && (state120.bankTopicFilter === 'all' || row[4] === state120.bankTopicFilter)
      && (!q || normalize([row[0],row[1],row[4]].join(' ')).includes(q)));
    const badge = $('bankCountBadge');
    if (badge) badge.textContent = countText(120,filtered.length,rows.length,count60);
    const contents = document.createDocumentFragment();
    for (const row of filtered) contents.append(card(row));
    if (!filtered.length) {
      const empty = node('div','card');
      empty.append(node('p',null,text('bankEmpty','Không có đề phù hợp.')));
      contents.append(empty);
    }
    list.replaceChildren(contents);
    return true;
  }
  global.D1Exam120Bank = { render, countText };
})(window);
