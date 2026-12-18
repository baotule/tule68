/* ===== Quản lý Lịch sử đề đã ra (localStorage + cảnh báo trùng lặp + xuất/nhập JSON) ===== */
(function (global) {
  'use strict';

  const LS_KEY = 'tht-d1-history-v1';

  function loadAll() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (!raw) return [];
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr : [];
    } catch (_) {
      return [];
    }
  }

  function saveAll(list) {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(list));
      return true;
    } catch (_) {
      return false;
    }
  }

  function tokenize(text) {
    const clean = String(text || '')
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]+/gu, ' ')
      .trim();
    if (!clean) return new Set();
    return new Set(clean.split(/\s+/).filter(function (w) { return w.length >= 2; }));
  }

  function jaccard(setA, setB) {
    if (!setA.size || !setB.size) return 0;
    let inter = 0;
    setA.forEach(function (w) { if (setB.has(w)) inter++; });
    const union = setA.size + setB.size - inter;
    return union > 0 ? inter / union : 0;
  }

  function examFingerprintText(exam) {
    return [
      exam.title || '',
      exam.story || '',
      (exam.part1 || []).join(' '),
      (exam.sprites || []).map(function (s) { return s.name; }).join(' ')
    ].join(' ');
  }

  function checkSimilarity(exam) {
    const list = loadAll();
    if (!list.length || !exam) return { similar: false, score: 0, matched: null, reason: '' };
    const normTitle = String(exam.title || '').trim().toUpperCase();
    const tokensNew = tokenize(examFingerprintText(exam));
    let best = { similar: false, score: 0, matched: null, reason: '' };

    for (let i = 0; i < list.length; i++) {
      const item = list[i];
      if (!item || !item.exam) continue;
      const old = item.exam;
      const oldTitle = String(old.title || '').trim().toUpperCase();
      if (normTitle && oldTitle && normTitle === oldTitle) {
        return {
          similar: true,
          score: 1,
          matched: item,
          reason: 'Trùng tên đề với đề đã lưu (' + (old.code || item.id) + ' – ' + old.title + ').'
        };
      }
      if (exam.sourceCode && old.sourceCode && exam.sourceCode === old.sourceCode) {
        const sim = Math.max(0.75, jaccard(tokensNew, tokenize(examFingerprintText(old))));
        if (sim > best.score) {
          best = {
            similar: true,
            score: sim,
            matched: item,
            reason: 'Cùng kịch bản gốc với đề đã ra (' + (old.code || item.id) + ' – ' + old.title + ', độ tương đồng ' + Math.round(sim * 100) + '%).'
          };
        }
        continue;
      }
      const sim = jaccard(tokensNew, tokenize(examFingerprintText(old)));
      if (sim >= 0.55 && sim > best.score) {
        best = {
          similar: true,
          score: sim,
          matched: item,
          reason: 'Nội dung khá giống đề đã ra (' + (old.code || item.id) + ' – ' + old.title + ', độ tương đồng ' + Math.round(sim * 100) + '%).'
        };
      }
    }
    return best;
  }

  function saveExam(exam) {
    const list = loadAll();
    const copy = JSON.parse(JSON.stringify(exam));
    const id = 'hist_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
    const entry = {
      id: id,
      savedAt: new Date().toISOString(),
      code: copy.code || 'D1',
      title: copy.title || '',
      levelLabel: copy.levelLabel || '',
      year: copy.year || '2026-2027',
      exam: copy
    };
    list.unshift(entry);
    saveAll(list.slice(0, 200));
    return entry;
  }

  function removeById(id) {
    const list = loadAll().filter(function (x) { return x.id !== id; });
    saveAll(list);
    return list;
  }

  function clearAll() {
    saveAll([]);
  }

  function exportJson() {
    return JSON.stringify({
      app: 'tht-d1',
      version: 1,
      exportedAt: new Date().toISOString(),
      items: loadAll()
    }, null, 2);
  }

  function importJson(text) {
    const parsed = JSON.parse(String(text || '{}'));
    const incoming = Array.isArray(parsed) ? parsed : (Array.isArray(parsed.items) ? parsed.items : null);
    if (!incoming) throw new Error('Tệp JSON lịch sử không đúng định dạng.');
    const valid = incoming.filter(function (x) { return x && x.exam && x.exam.title; });
    const existing = loadAll();
    const seen = new Set(existing.map(function (x) { return x.id; }));
    let added = 0;
    valid.forEach(function (x) {
      const id = x.id || ('imp_' + Date.now() + '_' + added);
      if (!seen.has(id)) {
        seen.add(id);
        existing.push(Object.assign({}, x, { id: id }));
        added++;
      }
    });
    existing.sort(function (a, b) {
      return String(b.savedAt || '').localeCompare(String(a.savedAt || ''));
    });
    saveAll(existing.slice(0, 200));
    return { added: added, total: existing.length };
  }

  global.D1History = {
    list: loadAll,
    save: saveExam,
    remove: removeById,
    clear: clearAll,
    checkSimilarity: checkSimilarity,
    exportJson: exportJson,
    importJson: importJson
  };
})(typeof window !== 'undefined' ? window : globalThis);
