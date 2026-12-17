/* ===== Nạp ngân hàng bài dạng phân mảnh nạp lười (meta nhẹ + details nạp khi cần) ===== */
(function (global) {
  'use strict';

  const THT_CATEGORIES = [
    { id: 'so-hoc', name: 'Số học và chia hết' },
    { id: 'chu-so', name: 'Chữ số và cấu tạo số' },
    { id: 'day-so', name: 'Dãy số và quy luật' },
    { id: 'chu-ky', name: 'Chu kỳ và vòng tròn' },
    { id: 'xau-ky-tu', name: 'Xâu ký tự và mật mã' },
    { id: 'thoi-gian', name: 'Thời gian và lịch' },
    { id: 'danh-sach', name: 'Dãy phần tử và thống kê' },
    { id: 'dem-to-hop', name: 'Đếm và tổ hợp' },
    { id: 'mo-phong', name: 'Mô phỏng và trò chơi' },
    { id: 'luoi-hinh', name: 'Lưới ô và đo lường' },
    { id: 'toi-uu', name: 'Tối ưu và tham lam' },
    { id: 'thuc-te', name: 'Toán thực tế và tiêu dùng' }
  ];

  const THT_DIFF_META = {
    easy: { label: 'Dễ', cls: 'tag-easy' },
    medium: { label: 'Trung bình', cls: 'tag-med' },
    hard: { label: 'Nâng cao', cls: 'tag-hard' }
  };

  const THT_OUT_META = {
    number: 'Một số',
    yes_no: 'YES / NO',
    string: 'Xâu ký tự',
    multi_num: 'Nhiều số trên 1 dòng',
    multi_line: 'Nhiều dòng'
  };

  const THT_LEVELS = {
    phuong: {
      id: 'phuong',
      label: 'Cấp phường',
      duration: 90,
      scaleDesc: '2,5 × 4 = 10 điểm',
      scaleDescEn: '2.5 × 4 = 10 points',
      totalPoints: 10,
      defaultMix: ['easy', 'easy', 'medium', 'hard'],
      weights: [2.5, 2.5, 2.5, 2.5]
    },
    thanhpho: {
      id: 'thanhpho',
      label: 'Cấp thành phố',
      duration: 100,
      scaleDesc: '2,5 × 4 = 10 điểm',
      scaleDescEn: '2.5 × 4 = 10 points',
      totalPoints: 10,
      defaultMix: ['easy', 'medium', 'medium', 'hard'],
      weights: [2.5, 2.5, 2.5, 2.5]
    },
    tinh: {
      id: 'tinh',
      label: 'Cấp tỉnh',
      duration: 120,
      scaleDesc: '20 + 20 + 30 + 30 = 100 điểm',
      scaleDescEn: '20 + 20 + 30 + 30 = 100 points',
      totalPoints: 100,
      defaultMix: ['easy', 'medium', 'hard', 'hard'],
      weights: [20, 20, 30, 30]
    }
  };

  global.THT_BANK_BATCHES = global.THT_BANK_BATCHES || [];
  global.THT_BANK_META_BATCHES = global.THT_BANK_META_BATCHES || [];
  global.THT_BANK_DETAIL_CHUNKS = global.THT_BANK_DETAIL_CHUNKS || {};

  const loadingPromises = {};

  function loadDetailChunk(batchTag) {
    if (!batchTag) return Promise.resolve({});
    if (global.THT_BANK_DETAIL_CHUNKS[batchTag]) {
      return Promise.resolve(global.THT_BANK_DETAIL_CHUNKS[batchTag]);
    }
    if (loadingPromises[batchTag]) return loadingPromises[batchTag];
    loadingPromises[batchTag] = new Promise(function (resolve, reject) {
      const s = document.createElement('script');
      s.src = 'data/details/detail_' + batchTag + '.js';
      s.async = true;
      s.onload = function () {
        const chunk = global.THT_BANK_DETAIL_CHUNKS[batchTag];
        if (!chunk) {
          delete loadingPromises[batchTag];
          reject(new Error('Tệp chi tiết đợt ' + batchTag + ' không có dữ liệu hợp lệ.'));
          return;
        }
        resolve(chunk);
      };
      s.onerror = function () {
        delete loadingPromises[batchTag];
        reject(new Error('Không nạp được tệp dữ liệu chi tiết data/details/detail_' + batchTag + '.js'));
      };
      document.head.appendChild(s);
    });
    return loadingPromises[batchTag];
  }

  function attachDetail(p, chunk) {
    if (!p || !chunk) return p;
    const det = chunk[p.id];
    if (det) {
      p.solution = det.solution || '';
      p.starterCode = det.starterCode || '';
      p.testGeneratorNote = det.testGeneratorNote || '';
      p.tests = Array.isArray(det.tests) ? det.tests : [];
      p._detailLoaded = true;
    }
    return p;
  }

  global.THT_ENSURE_PROBLEM_DETAIL = async function (p) {
    if (!p) return null;
    if (p._detailLoaded || (p.solution && Array.isArray(p.tests) && p.tests.length > 0)) {
      p._detailLoaded = true;
      return p;
    }
    if (!p.batch) return p;
    const chunk = await loadDetailChunk(p.batch);
    return attachDetail(p, chunk);
  };

  global.THT_ENSURE_PROBLEMS_DETAIL = async function (list) {
    if (!Array.isArray(list) || !list.length) return [];
    const needed = new Set();
    list.forEach(function (p) {
      if (p && !p._detailLoaded && !(p.solution && Array.isArray(p.tests) && p.tests.length > 0) && p.batch) {
        needed.add(p.batch);
      }
    });
    await Promise.all(Array.from(needed).map(loadDetailChunk));
    list.forEach(function (p) {
      if (p && !p._detailLoaded && p.batch && global.THT_BANK_DETAIL_CHUNKS[p.batch]) {
        attachDetail(p, global.THT_BANK_DETAIL_CHUNKS[p.batch]);
      }
    });
    return list;
  };

  global.THT_META = {
    categories: THT_CATEGORIES,
    catMap: Object.fromEntries(THT_CATEGORIES.map(function (c) { return [c.id, c.name]; })),
    diff: THT_DIFF_META,
    out: THT_OUT_META,
    levels: THT_LEVELS,
    supportedLanguages: ['python']
  };

  global.THT_GET_DEFAULT_BANK = function () {
    const seen = new Set();
    const all = [];
    const sources = global.THT_BANK_META_BATCHES.length
      ? global.THT_BANK_META_BATCHES
      : global.THT_BANK_BATCHES;
    for (let i = 0; i < sources.length; i++) {
      const batch = sources[i];
      if (!Array.isArray(batch)) continue;
      for (let j = 0; j < batch.length; j++) {
        const p = batch[j];
        if (!p || !p.id || seen.has(p.id)) continue;
        seen.add(p.id);
        if (!p.language) p.language = 'python';
        if (!Array.isArray(p.steps)) p.steps = [];
        all.push(p);
      }
    }
    return all;
  };
})(window);
