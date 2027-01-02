/*
 * Xưởng Gỡ Lỗi — 20 bìa minh họa SVG riêng cho 20 hồ sơ (10 Scratch + 10 Python).
 * Thuần SVG nhẹ, sắc nét trên cả 3 chủ đề sáng/tối, không méo tỉ lệ, không phụ thuộc mạng.
 */
(function (global) {
  'use strict';

  const C = {
    teal: '#7ee0c6',
    tealDark: '#1b474d',
    gold: '#f7c57c',
    blue: '#8ec4ed',
    violet: '#d8b4f4',
    cream: '#effaf4',
    coral: '#f59c84',
    slate: '#203b45',
    ink: '#132c34'
  };

  const rect = (x, y, w, h, fill, rx = 9, extra = '') =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${extra}/>`;
  const box = (x, y, w, h, fill, txt = '', color = C.ink, fs = 19) =>
    rect(x, y, w, h, fill, 9) +
    (txt !== '' ? `<text x="${x + w / 2}" y="${y + h / 2 + fs * 0.34}" text-anchor="middle" fill="${color}" font-size="${fs}" font-weight="800">${txt}</text>` : '');
  const circ = (x, y, r, fill, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
  const txt = (x, y, s, size = 14, fill = C.cream, weight = 700) =>
    `<text x="${x}" y="${y}" text-anchor="middle" fill="${fill}" font-size="${size}" font-weight="${weight}">${s}</text>`;
  const p = (d, stroke = '#a5dcd0', w = 3, extra = '') =>
    `<path d="${d}" stroke="${stroke}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

  const robot = (x, y, scale = 1) =>
    `<g transform="translate(${x} ${y}) scale(${scale})">
      <line x1="0" y1="-18" x2="0" y2="-27" stroke="${C.gold}" stroke-width="3" stroke-linecap="round"/>
      <circle cx="0" cy="-29" r="4" fill="${C.gold}"/>
      <rect x="-20" y="-18" width="40" height="34" rx="11" fill="${C.teal}" stroke="${C.cream}" stroke-width="1.5"/>
      <rect x="-13" y="-10" width="26" height="14" rx="6" fill="${C.ink}"/>
      <circle cx="-6" cy="-3" r="3" fill="${C.gold}"/>
      <circle cx="6" cy="-3" r="3" fill="${C.gold}"/>
      <path d="M-7 9h14" stroke="${C.ink}" stroke-width="2.5" stroke-linecap="round"/>
    </g>`;

  const SCENES = {
    SC01: () =>
      p('M26 98H294', '#79b5b2', 3) +
      [44, 92, 140, 188, 236, 284].map((x, idx) =>
        p(`M${x} 90v16`, '#8ec4c2', 1.8) + txt(x, 122, String(idx), 11, '#b8e0d8')
      ).join('') +
      robot(92, 58, 0.95) +
      p('M116 54Q176 28 230 54', C.gold, 3, 'stroke-dasharray="7 6"') +
      p('M224 44l10 10-12 6', C.gold, 3) +
      circ(236, 98, 9, C.gold) +
      txt(236, 140, 'Đích n', 13, C.gold, 800),

    SC02: () =>
      rect(52, 20, 68, 108, C.slate, 16, `stroke="#79b4b3" stroke-width="2"`) +
      circ(86, 52, 18, C.coral) +
      circ(86, 96, 18, C.teal) +
      p('M124 74h36', C.cream, 3, 'stroke-dasharray="5 5"') +
      box(166, 44, 88, 56, C.gold, '≥ 5', C.ink, 24) +
      txt(210, 124, 'Mốc đèn xanh', 13, C.cream),

    SC03: () =>
      [0, 1, 2, 3].map((i) => {
        const cx = 56 + i * 68;
        return `<path d="M${cx} 28l7 15 17 2-12 11 3 17-15-9-15 9 3-17-12-11 17-2Z" fill="${i === 0 ? C.coral : C.gold}" opacity="${i === 0 ? 0.55 : 1}"/>`;
      }).join('') +
      box(88, 98, 144, 36, C.teal, 'sao = 0 → n', C.ink, 16),

    SC04: () =>
      p('M48 84H272M160 18v124', '#86b9be', 2) +
      txt(280, 88, '+x', 13, C.teal, 800) +
      txt(160, 15, '0°', 12, C.cream) +
      p('M160 32A52 52 0 0 1 212 84', C.gold, 3.5) +
      p('M204 74l8 11 9-10', C.gold, 3) +
      robot(160, 84, 0.85) +
      txt(218, 42, '+90°', 16, C.gold, 800),

    SC05: () =>
      [48, 124, 200].map((x, i) =>
        `<g>
          <path d="M${x} 54l11-18h36l11 18v48h-58Z" fill="${[C.gold, C.teal, C.blue][i]}" stroke="${C.ink}" stroke-width="1.5"/>
          ${[0, 1, 2].map((j) => circ(x + 15 + j * 14, 78, 5, C.ink)).join('')}
        </g>`
      ).join('') +
      txt(160, 130, 'Cộng dồn +3 mỗi túi', 14, C.cream, 800),

    SC06: () =>
      circ(112, 74, 46, C.cream) +
      circ(112, 74, 38, C.slate) +
      p('M112 45v29l21 13', C.teal, 4.5) +
      circ(112, 74, 4, C.gold) +
      p('M168 74h22', C.gold, 3) +
      box(196, 48, 82, 52, C.gold, '+2s', C.ink, 22) +
      txt(237, 122, 'Mỗi lượt bấm', 13, C.cream),

    SC07: () =>
      p('M34 86H286', '#8ec4c2', 3) +
      circ(68, 86, 7, C.cream) +
      robot(68, 52, 0.88) +
      p('M96 42H238l-14-9m14 9-14 9', C.teal, 3.5) +
      txt(167, 32, '+3 ô', 13, C.teal, 800) +
      p('M238 112H96l14-9m-14 9 14 9', C.gold, 3.5) +
      txt(167, 136, 'Quay về −3 ô', 13, C.gold, 800),

    SC08: () =>
      rect(52, 20, 96, 114, C.teal, 12) +
      rect(62, 30, 36, 94, C.slate, 6) +
      rect(102, 30, 36, 94, C.slate, 6) +
      circ(92, 78, 4, C.gold) +
      circ(108, 78, 4, C.gold) +
      box(176, 44, 92, 52, C.gold, '≥ 10', C.ink, 22) +
      txt(222, 120, 'Đủ điểm mở cửa', 13, C.cream),

    SC09: () =>
      circ(54, 72, 16, C.gold) +
      p('M78 72h62l-10-8m10 8-10 8', C.cream, 3) +
      txt(109, 56, '× 2', 16, C.gold, 800) +
      [0, 1, 2, 3, 4, 5, 6, 7].map((i) =>
        circ(172 + (i % 4) * 28, 54 + Math.floor(i / 4) * 32, 9, C.teal)
      ).join('') +
      txt(214, 124, '1 → 2 → 4 → 8', 14, C.cream, 800),

    SC10: () =>
      Array.from({ length: 12 }, (_, i) => {
        const col = i % 4;
        const row = Math.floor(i / 4);
        return rect(88 + col * 38, 22 + row * 31, 31, 24, col === 3 ? C.gold : C.teal, 6);
      }).join('') +
      txt(58, 66, 'n', 22, C.cream, 800) +
      txt(58, 84, 'hàng', 12, '#b8e0d8') +
      txt(162, 134, 'Đủ 4 cột mỗi hàng', 13, C.gold, 800),

    PY01: () =>
      box(26, 44, 62, 54, C.teal, '3', C.ink, 22) +
      txt(112, 79, '+', 30, C.gold, 800) +
      box(134, 44, 62, 54, C.blue, '5', C.ink, 22) +
      txt(218, 79, '=', 28, C.cream, 800) +
      box(238, 44, 56, 54, C.gold, '8', C.ink, 22) +
      txt(160, 126, 'Tổng a + b', 14, C.cream),

    PY02: () =>
      [1, 2, 3, 4].map((n, i) =>
        box(32 + i * 66, 40, 54, 52, i === 3 ? C.gold : C.teal, String(n), C.ink, 21)
      ).join('') +
      p('M38 108H282', C.cream, 2.2) +
      txt(160, 134, 'range(1, n + 1)', 14, C.gold, 800),

    PY03: () =>
      [1, 2, 3, 4, 5].map((n, i) => {
        const even = n % 2 === 0;
        return circ(46 + i * 57, 66, 21, even ? C.teal : C.slate, even ? '' : `stroke="#69979e" stroke-width="1.5"`) +
          txt(46 + i * 57, 73, String(n), 18, even ? C.ink : C.cream, 800);
      }).join('') +
      txt(160, 122, 'i % 2 == 0 · Số chẵn', 14, C.cream, 800),

    PY04: () =>
      ['A', 'a', 'b', 'A'].map((ch, i) => {
        const match = ch === 'a' || ch === 'A';
        return box(34 + i * 66, 36, 54, 58, match ? C.violet : C.slate, ch, match ? C.ink : C.cream, 24);
      }).join('') +
      p('M38 106h48M104 106h48M236 106h48', C.gold, 3.5) +
      txt(160, 134, "c == 'a' or c == 'A'", 14, C.cream, 800),

    PY05: () =>
      [0, 1, 2, 3, 4].map((i) =>
        circ(48 + i * 56, 46, 11, C.teal) + circ(48 + i * 56, 74, 11, C.teal)
      ).join('') +
      circ(116, 114, 10, C.gold) +
      circ(146, 114, 10, C.gold) +
      txt(222, 120, 'a % b · Dư 2', 15, C.gold, 800),

    PY06: () =>
      rect(84, 34, 152, 74, C.blue, 10, `stroke="${C.gold}" stroke-width="3"`) +
      txt(160, 24, 'a', 16, C.gold, 800) +
      txt(66, 76, 'b', 16, C.gold, 800) +
      txt(160, 77, '4 cạnh', 15, C.ink, 800) +
      txt(160, 134, '2 × (a + b)', 15, C.cream, 800),

    PY07: () =>
      box(50, 76, 74, 42, C.blue, '3', C.ink, 21) +
      box(196, 36, 74, 82, C.teal, '7', C.ink, 22) +
      txt(160, 78, '?', 30, C.gold, 800) +
      p('M196 26h74', C.gold, 3.5) +
      txt(233, 138, 'Số lớn hơn', 13, C.cream, 800),

    PY08: () =>
      circ(96, 72, 43, C.cream) +
      circ(96, 72, 35, C.slate) +
      p('M96 44v28h22', C.gold, 4) +
      p('M152 72h38l-10-8m10 8-10 8', C.teal, 3) +
      box(202, 46, 78, 52, C.teal, '× 60', C.ink, 21) +
      txt(96, 134, '1 phút', 13, C.cream) +
      txt(241, 122, 'giây', 13, C.gold, 800),

    PY09: () =>
      box(64, 34, 80, 62, C.blue, '4', C.ink, 28) +
      box(176, 34, 80, 62, C.teal, '7', C.ink, 28) +
      txt(160, 73, '+', 26, C.gold, 800) +
      txt(104, 118, 'n // 10 (chục)', 12, C.cream, 800) +
      txt(216, 118, 'n % 10 (đơn vị)', 12, C.cream, 800),

    PY10: () =>
      [3, 4, 5, 6].map((n, i) => {
        const pass = n >= 5;
        return box(32 + i * 66, 42, 54, 50, pass ? C.teal : C.slate, String(n), pass ? C.ink : C.cream, 20);
      }).join('') +
      p('M162 104H286', C.gold, 3.5) +
      txt(224, 130, 'Ngưỡng i ≥ 5', 14, C.gold, 800)
  };

  function register(extraScenes) {
    Object.assign(SCENES, extraScenes);
  }

  function hasScene(id) {
    return Object.prototype.hasOwnProperty.call(SCENES, id);
  }

  function art(id) {
    const fn = SCENES[id] || SCENES.SC01;
    return `<svg viewBox="0 0 320 156" preserveAspectRatio="xMidYMid meet" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><g class="cover-objects">${fn()}</g></svg>`;
  }

  global.ThtLab = global.ThtLab || {};
  global.ThtLab.Covers = { art, register, hasScene, C, rect, box, circ, txt, p, robot };
})(typeof window !== 'undefined' ? window : globalThis);
