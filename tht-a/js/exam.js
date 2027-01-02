/* Sinh đề Bảng A: cùng ngân hàng và cấu hình thì cùng mã cho cùng kết quả. */
(function (root) {
  'use strict';
  const examKey = (year, code) => [
    year.trim().replace(/\s+/g, ' ').toUpperCase(),
    /^\d+$/.test(code.trim()) ? code.trim().replace(/^0+(?=\d)/, '') : code.trim().toUpperCase()
  ];
  const config = c => ({ level: c.level, diff: c.diff, count: Number(c.count), cats: [...new Set(c.cats)].sort() });
  function rng(seed) {
    let h = 0x811c9dc5;
    for (const b of new TextEncoder().encode(seed)) h = Math.imul(h ^ b, 0x01000193);
    let a = h >>> 0;
    return () => {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), a | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function computePoints(level, count) {
    if (count === 4) return level.weights.slice();
    const scale = level.totalPoints;
    if (scale === 10) {
      const each = Math.round(1000 / count) / 100;
      const points = Array(count).fill(each);
      points[count - 1] = Math.round((10 - each * (count - 1)) * 100) / 100;
      return points;
    }
    const raw = Array.from({ length: count }, (_, i) => i < Math.ceil(count / 2) ? 2 : 3);
    const total = raw.reduce((a, b) => a + b);
    const points = raw.map(w => Math.round(100 * w / total));
    points[count - 1] += 100 - points.reduce((a, b) => a + b);
    return points;
  }
  function choose(bank, cfg, levels, year, code) {
    const c = config(cfg), count = Math.max(1, Math.min(6, c.count || 4));
    const random = rng('A|v1|' + examKey(year, code).join('|') + '|' + JSON.stringify(c));
    const level = levels[c.level] || levels.phuong;
    const points = computePoints(level, count), chosen = [], ids = new Set(), cats = new Set();
    const ordered = bank.slice().sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
    for (let i = 0; i < count; i++) {
      const diff = c.diff !== 'mix' ? c.diff : count === 4 ? level.defaultMix[i] : i === 0 ? 'easy' : i === count - 1 ? 'hard' : 'medium';
      const pool = ordered.filter(p => !ids.has(p.id));
      const filtered = pool.filter(p => !c.cats.length || c.cats.includes(p.category));
      const candidates = [
        filtered.filter(p => p.difficulty === diff && !cats.has(p.category)),
        filtered.filter(p => p.difficulty === diff),
        filtered.filter(p => !cats.has(p.category)), filtered, pool
      ].find(group => group.length);
      if (!candidates) break;
      const problem = candidates[Math.floor(random() * candidates.length)];
      ids.add(problem.id); cats.add(problem.category);
      chosen.push({ problem, points: points[i] });
    }
    return chosen;
  }
  const api = { examKey, config, choose, computePoints };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.THTExam = api;
})(globalThis);
