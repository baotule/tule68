/*
 * Xưởng Gỡ Lỗi · Giai đoạn 2 — 40 hồ sơ Python tiểu học mới (PY11–PY50).
 * Chia 4 lô (Lô 2: PY11–20, Lô 3: PY21–30, Lô 4: PY31–40, Lô 5: PY41–50).
 * Mỗi lô đúng 4 Dễ · 4 Trung bình · 2 Nâng cao; chỉ dùng cú pháp cơ bản (không import/sys).
 */
(function (global) {
  'use strict';

  function parseSingleInt(min, max, label) {
    return {
      label: label || `Nhập số nguyên n (${min} ≤ n ≤ ${max})`,
      placeholder: `Ví dụ: ${Math.min(max, Math.max(min, 5))}`,
      hint: `Miền hợp lệ: số nguyên từ ${min} đến ${max}.`,
      format: (v) => String(v),
      parse(raw) {
        const s = String(raw ?? '').trim();
        if (!/^-?\d+$/.test(s)) return { ok: false, error: 'Hãy nhập đúng một số nguyên.' };
        const n = parseInt(s, 10);
        if (n < min || n > max) return { ok: false, error: `Số phải nằm trong khoảng từ ${min} đến ${max}.` };
        return { ok: true, value: n };
      }
    };
  }

  function parseTwoInts(minA, maxA, minB, maxB, label, extraCheck) {
    return {
      label: label || 'Nhập hai số nguyên a b cách nhau dấu cách',
      placeholder: `Ví dụ: ${Math.max(minA, 4)} ${Math.max(minB, 3)}`,
      hint: `Miền hợp lệ: ${minA} ≤ a ≤ ${maxA} và ${minB} ≤ b ≤ ${maxB}.`,
      format: (v) => (Array.isArray(v) ? v.join(' ') : String(v)),
      parse(raw) {
        const parts = String(raw ?? '').trim().split(/\s+/).filter(Boolean);
        if (parts.length !== 2 || !parts.every((p) => /^-?\d+$/.test(p))) {
          return { ok: false, error: 'Hãy nhập đúng hai số nguyên cách nhau bởi dấu cách.' };
        }
        const a = parseInt(parts[0], 10);
        const b = parseInt(parts[1], 10);
        if (a < minA || a > maxA) return { ok: false, error: `Số thứ nhất phải từ ${minA} đến ${maxA}.` };
        if (b < minB || b > maxB) return { ok: false, error: `Số thứ hai phải từ ${minB} đến ${maxB}.` };
        if (extraCheck) {
          const msg = extraCheck(a, b);
          if (msg) return { ok: false, error: msg };
        }
        return { ok: true, value: [a, b] };
      }
    };
  }

  function parseThreeInts(minV, maxV, label) {
    return {
      label: label || 'Nhập ba số nguyên a b c cách nhau dấu cách',
      placeholder: 'Ví dụ: 3 7 5',
      hint: `Miền hợp lệ: ba số nguyên từ ${minV} đến ${maxV}.`,
      format: (v) => (Array.isArray(v) ? v.join(' ') : String(v)),
      parse(raw) {
        const parts = String(raw ?? '').trim().split(/\s+/).filter(Boolean);
        if (parts.length !== 3 || !parts.every((p) => /^-?\d+$/.test(p))) {
          return { ok: false, error: 'Hãy nhập đúng ba số nguyên cách nhau bởi dấu cách (ví dụ: 3 7 5).' };
        }
        const vals = parts.map((p) => parseInt(p, 10));
        if (vals.some((x) => x < minV || x > maxV)) {
          return { ok: false, error: `Mỗi số phải nằm trong khoảng từ ${minV} đến ${maxV}.` };
        }
        return { ok: true, value: vals };
      }
    };
  }

  function parseAsciiText(maxLen, allowDigits, placeholder) {
    const re = allowDigits ? /^[A-Za-z0-9 ]+$/ : /^[A-Za-z ]+$/;
    return {
      label: `Nhập xâu ký tự ASCII (1–${maxLen} ký tự)`,
      placeholder: placeholder || 'Ví dụ: hoc tin',
      hint: allowDigits
        ? `Dùng chữ cái không dấu, chữ số 0–9 và khoảng trắng (1–${maxLen} ký tự).`
        : `Dùng chữ cái không dấu (A–Z, a–z) và khoảng trắng (1–${maxLen} ký tự).`,
      format: (v) => String(v),
      parse(raw) {
        const s = String(raw ?? '');
        if (!s.length || s.length > maxLen) return { ok: false, error: `Xâu cần dài từ 1 đến ${maxLen} ký tự.` };
        if (!re.test(s)) return { ok: false, error: allowDigits ? 'Chỉ dùng chữ cái không dấu, chữ số và khoảng trắng.' : 'Chỉ dùng chữ cái không dấu và khoảng trắng.' };
        return { ok: true, value: s };
      }
    };
  }

  const PYTHON_EXTRA = [
    /* ===================== LÔ 2 PYTHON (PY11–PY20: 4 Dễ · 4 Trung bình · 2 Nâng cao) ===================== */
    {
      id: 'PY11', kind: 'Python', level: 'Dễ', vizType: 'rect_perimeter',
      vizConfig: { metricVar: 'dt', metricLabel: 'DIỆN TÍCH (dt)', innerText: 'a × b' },
      title: 'Diện tích hình chữ nhật nhầm cộng',
      goal: 'Tính diện tích hình chữ nhật dài a, rộng b (a × b)',
      desc: 'Nhập hai số nguyên dương a và b trên một dòng, in diện tích hình chữ nhật.',
      tests: [[[4, 5], 20, 'Ca lộ lỗi'], [[2, 2], 4, 'Ca trùng hợp (2+2=2×2)'], [[1, 9], 9, 'Cạnh 1'], [[6, 3], 18, 'Ca mở rộng']],
      inputSpec: parseTwoInts(1, 200, 1, 200, 'Nhập chiều dài a và rộng b (1–200)'),
      oracle: ([a, b]) => a * b,
      suspectLine: 1,
      lineNote: 'Diện tích hình chữ nhật bằng chiều dài nhân chiều rộng.',
      prediction: {
        testIndex: 0,
        question: 'Với a = 4, b = 5, dòng `dt = a + b` sẽ in ra số nào?',
        choices: ['20', '9 (cộng nhầm thay vì nhân!)', '18'],
        correctChoice: 1,
        explain: '4 + 5 = 9 chỉ là nửa chu vi; diện tích phải là 4 × 5 = 20.'
      },
      starterCode: 'a, b = map(int, input().split())\ndt = a + b\nprint(dt)',
      solutionCode: 'a, b = map(int, input().split())\ndt = a * b\nprint(dt)',
      guidedSlot: 1,
      guidedTemplate: (v) => `a, b = map(int, input().split())\ndt = ${v}\nprint(dt)`,
      guidedOpts: ['a + b', 'a * b', '2 * (a + b)'],
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 1 (4 và 5) — kết quả ra 9 thay vì 20.',
        'Tầng 2 (Khoanh vùng): Dòng 2 đang cộng `a + b` thay vì nhân.',
        'Tầng 3 (Cách sửa): Sửa dòng 2 thành `dt = a * b`.'
      ],
      reasons: [
        { text: 'Diện tích hình chữ nhật là tích `a * b`, không phải tổng `a + b`.', correct: true },
        { text: 'Diện tích là `2 * (a + b)`.', correct: false },
        { text: 'Dòng 1 đọc sai thứ tự a và b.', correct: false }
      ],
      why: 'Công thức diện tích hình chữ nhật là dài nhân rộng: a * b.'
    },

    {
      id: 'PY12', kind: 'Python', level: 'Dễ', vizType: 'clock_convert',
      vizConfig: { inVar: 'h', inLabel: 'SỐ GIỜ (h)', outVar: 'phut', outLabel: 'SỐ PHÚT', factor: '×60' },
      title: 'Đổi giờ sang phút nhầm cộng',
      goal: 'In số phút trong h giờ (h × 60)',
      desc: 'Nhập số nguyên không âm h (giờ). Biết 1 giờ = 60 phút, in tổng số phút.',
      tests: [[2, 120, 'Ca lộ lỗi'], [1, 60, '1 giờ'], [0, 0, 'Ca biên (0 giờ)'], [5, 300, 'Ca mở rộng']],
      inputSpec: parseSingleInt(0, 500, 'Nhập số giờ h (0–500)'),
      oracle: (h) => h * 60,
      suspectLine: 1,
      lineNote: 'Mỗi giờ gồm 60 phút nên h giờ phải nhân với 60.',
      prediction: {
        testIndex: 0,
        question: 'Với h = 2 giờ, dòng `phut = h + 60` sẽ in ra mấy phút?',
        choices: ['120 phút', '62 phút (cộng thay vì nhân!)', '30 phút'],
        correctChoice: 1,
        explain: '2 + 60 = 62 phút, sai vì 2 giờ phải bằng 2 × 60 = 120 phút.'
      },
      starterCode: 'h = int(input())\nphut = h + 60\nprint(phut)',
      solutionCode: 'h = int(input())\nphut = h * 60\nprint(phut)',
      guidedSlot: 1,
      guidedTemplate: (v) => `h = int(input())\nphut = h ${v} 60\nprint(phut)`,
      guidedOpts: ['+', '*', '//'],
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 3 (h = 0 giờ) — 0 giờ phải là 0 phút nhưng máy ra 60!',
        'Tầng 2 (Khoanh vùng): Đổi giờ sang phút cần phép nhân `* 60`.',
        'Tầng 3 (Cách sửa): Sửa dòng 2 thành `phut = h * 60`.'
      ],
      reasons: [
        { text: 'Mỗi giờ có 60 phút nên tổng phút là `h * 60`, không phải `h + 60`.', correct: true },
        { text: 'Cần chia `h // 60`.', correct: false },
        { text: 'Cần trừ 60.', correct: false }
      ],
      why: 'Đổi đơn vị lớn (giờ) sang nhỏ hơn (phút) dùng phép nhân với 60.'
    },

    {
      id: 'PY13', kind: 'Python', level: 'Dễ', vizType: 'bars',
      title: 'Hiệu hai số bị đảo ngược',
      goal: 'In hiệu a − b theo đúng thứ tự nhập',
      desc: 'Nhập hai số nguyên a và b trên một dòng. Tính và in ra a − b.',
      tests: [[[10, 3], 7, 'Ca lộ lỗi'], [[4, 4], 0, 'Ca biên (bằng nhau)'], [[2, 9], -7, 'Hiệu âm'], [[15, 0], 15, 'Trừ 0']],
      inputSpec: parseTwoInts(-500, 500, -500, 500, 'Nhập hai số nguyên a và b (−500 đến 500)'),
      oracle: ([a, b]) => a - b,
      suspectLine: 1,
      lineNote: 'Phép trừ không có tính giao hoán: `b - a` trái dấu với `a - b`.',
      prediction: {
        testIndex: 0,
        question: 'Với a = 10, b = 3, dòng `hieu = b - a` sẽ in ra số nào?',
        choices: ['7', '-7 (ngược dấu do đảo b − a!)', '13'],
        correctChoice: 1,
        explain: '3 − 10 = −7, trái dấu hoàn toàn với 10 − 3 = 7.'
      },
      starterCode: 'a, b = map(int, input().split())\nhieu = b - a\nprint(hieu)',
      solutionCode: 'a, b = map(int, input().split())\nhieu = a - b\nprint(hieu)',
      guidedSlot: 1,
      guidedTemplate: (v) => `a, b = map(int, input().split())\nhieu = ${v}\nprint(hieu)`,
      guidedOpts: ['b - a', 'a - b', 'a + b'],
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 1 (10 và 3) — kết quả ra −7 thay vì 7.',
        'Tầng 2 (Khoanh vùng): Dòng 2 đang lấy số sau trừ số trước (`b - a`).',
        'Tầng 3 (Cách sửa): Sửa dòng 2 thành `hieu = a - b`.'
      ],
      reasons: [
        { text: 'Phép trừ phụ thuộc thứ tự: cần `a - b`, còn `b - a` cho kết quả ngược dấu.', correct: true },
        { text: 'Phải dùng `a + b`.', correct: false },
        { text: 'Dòng 1 đọc sai thứ tự biến.', correct: false }
      ],
      why: 'a − b khác b − a khi a ≠ b; phải đặt số bị trừ a đứng trước.'
    },

    {
      id: 'PY14', kind: 'Python', level: 'Dễ', vizType: 'compare_bars',
      vizConfig: { pick: 'min' },
      title: 'Chọn số nhỏ hơn bị ngược dấu',
      goal: 'In số nhỏ hơn trong hai số a và b',
      desc: 'Nhập hai số nguyên a, b trên một dòng. In giá trị nhỏ nhất giữa chúng.',
      tests: [[[3, 7], 3, 'Ca lộ lỗi (a < b)'], [[9, 2], 2, 'Ca lộ lỗi (a > b)'], [[5, 5], 5, 'Ca biên (a = b)'], [[-1, -6], -6, 'Ca số âm']],
      inputSpec: parseTwoInts(-500, 500, -500, 500, 'Nhập hai số nguyên a và b (−500 đến 500)'),
      oracle: ([a, b]) => Math.min(a, b),
      suspectLine: 1,
      lineNote: 'Xem dấu so sánh trong `if a > b:` khi nhánh đúng lại in `a`.',
      prediction: {
        testIndex: 0,
        question: 'Với a = 3, b = 7, dòng `if a > b: print(a) else: print(b)` in số nào?',
        choices: ['3 (số nhỏ hơn)', '7 (in nhầm số lớn hơn!)', '10'],
        correctChoice: 1,
        explain: '3 > 7 là Sai nên nhảy vào else và in 7 (số lớn hơn) thay vì 3.'
      },
      starterCode: 'a, b = map(int, input().split())\nif a > b:\n    print(a)\nelse:\n    print(b)',
      solutionCode: 'a, b = map(int, input().split())\nif a < b:\n    print(a)\nelse:\n    print(b)',
      guidedSlot: 1,
      guidedTemplate: (v) => `a, b = map(int, input().split())\nif a ${v} b:\n    print(a)\nelse:\n    print(b)`,
      guidedOpts: ['>', '<', '=='],
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 1 (3 và 7) và Ca 4 (−1 và −6) — máy luôn in số lớn hơn!',
        'Tầng 2 (Khoanh vùng): Muốn in `a` khi a nhỏ hơn b thì điều kiện phải là `a < b`.',
        'Tầng 3 (Cách sửa): Sửa dòng 2 thành `if a < b:` (hoặc đổi chỗ hai lệnh print).'
      ],
      reasons: [
        { text: 'Điều kiện `a < b` mới chọn in `a` khi a nhỏ hơn; `a > b` đang tìm số lớn hơn.', correct: true },
        { text: 'Cần dùng `if a == b:`.', correct: false },
        { text: 'Không so sánh được hai số âm.', correct: false }
      ],
      why: 'Khi a < b thì a là số nhỏ hơn, ngược lại b nhỏ hơn hoặc bằng a.'
    },

    {
      id: 'PY15', kind: 'Python', level: 'Trung bình', vizType: 'candy_mod',
      vizConfig: { targetVar: 'moi_ban', mode: 'quotient' },
      title: 'Chia kẹo lấy thương bị nhầm dư',
      goal: 'Chia đều a viên kẹo cho b bạn, in số viên mỗi bạn nhận được (a // b)',
      desc: 'Nhập hai số nguyên a ≥ 0 và b > 0. Tính mỗi bạn được tối đa bao nhiêu viên kẹo nguyên.',
      tests: [[[17, 5], 3, 'Ca lộ lỗi'], [[12, 4], 3, 'Chia hết'], [[3, 5], 0, 'Ca biên (a < b)'], [[0, 4], 0, '0 viên kẹo']],
      inputSpec: parseTwoInts(0, 500, 1, 50, 'Nhập số kẹo a (0–500) và số bạn b (1–50)'),
      oracle: ([a, b]) => Math.floor(a / b),
      suspectLine: 1,
      lineNote: 'Phân biệt `//` (thương nguyên — mỗi bạn được) và `%` (phần dư còn thừa).',
      prediction: {
        testIndex: 0,
        question: '17 viên kẹo chia 5 bạn: phép `17 % 5` in ra mấy?',
        choices: ['3 (mỗi bạn 3 viên)', '2 (in nhầm số kẹo dư!)', '12'],
        correctChoice: 1,
        explain: '17 chia 5 được 3 dư 2; toán tử % cho ra phần dư 2 thay vì thương 3.'
      },
      starterCode: 'a, b = map(int, input().split())\nmoi_ban = a % b\nprint(moi_ban)',
      solutionCode: 'a, b = map(int, input().split())\nmoi_ban = a // b\nprint(moi_ban)',
      guidedSlot: 1,
      guidedTemplate: (v) => `a, b = map(int, input().split())\nmoi_ban = a ${v} b\nprint(moi_ban)`,
      guidedOpts: ['%', '//', '-'],
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 2 (12 chia 4) — mỗi bạn được 3 viên nhưng máy in 0!',
        'Tầng 2 (Khoanh vùng): `%` là chia lấy dư, còn thương nguyên dùng `//`.',
        'Tầng 3 (Cách sửa): Sửa dòng 2 thành `moi_ban = a // b`.'
      ],
      reasons: [
        { text: 'Toán tử `//` tính thương nguyên (số kẹo mỗi bạn nhận); `%` chỉ cho phần dư.', correct: true },
        { text: 'Cần dùng `a - b`.', correct: false },
        { text: 'Cần dùng phép chia `/` (ra số thực).', correct: false }
      ],
      why: 'Chia đều lấy số nguyên viên mỗi bạn nhận dùng toán tử chia nguyên `//`.'
    },

    {
      id: 'PY16', kind: 'Python', level: 'Trung bình', vizType: 'number_strip',
      vizConfig: { rule: 'odd', resultVar: 'dem' },
      title: 'Đếm số lẻ bị nhầm sang chẵn',
      goal: 'Đếm các số lẻ từ 1 đến n',
      desc: 'Nhập số nguyên không âm n. Số chia 2 dư 1 là số lẻ. Đếm có bao nhiêu số lẻ trong đoạn 1..n.',
      tests: [[5, 3, 'Ca lộ lỗi (1,3,5)'], [1, 1, 'Ca biên (1)'], [0, 0, 'Ca biên (0)'], [8, 4, 'n chẵn']],
      inputSpec: parseSingleInt(0, 30, 'Nhập số nguyên n (0–30)'),
      oracle: (n) => Math.ceil(n / 2),
      suspectLine: 3,
      lineNote: 'Số lẻ chia cho 2 có phần dư bằng 1 (`i % 2 == 1`).',
      prediction: {
        testIndex: 0,
        question: 'Với n = 5, điều kiện `i % 2 == 0` đang đếm ra bao nhiêu số?',
        choices: ['3 (số lẻ 1, 3, 5)', '2 (đếm nhầm số chẵn 2, 4!)', '5'],
        correctChoice: 1,
        explain: 'i % 2 == 0 đúng với 2 và 4 nên chỉ đếm ra 2 thay vì 3 số lẻ.'
      },
      starterCode: 'n = int(input())\ndem = 0\nfor i in range(1, n + 1):\n    if i % 2 == 0:\n        dem = dem + 1\nprint(dem)',
      solutionCode: 'n = int(input())\ndem = 0\nfor i in range(1, n + 1):\n    if i % 2 == 1:\n        dem = dem + 1\nprint(dem)',
      guidedSlot: 3,
      guidedTemplate: (v) => `n = int(input())\ndem = 0\nfor i in range(1, n + 1):\n    if i % 2 ${v}:\n        dem = dem + 1\nprint(dem)`,
      guidedOpts: ['== 0', '== 1', '> 1'],
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 2 (n = 1) — số 1 là số lẻ nhưng kết quả ra 0!',
        'Tầng 2 (Khoanh vùng): Số lẻ chia 2 dư 1 chứ không dư 0.',
        'Tầng 3 (Cách sửa): Sửa dòng 4 thành `    if i % 2 == 1:`.'
      ],
      reasons: [
        { text: 'Số lẻ chia 2 dư 1 (`i % 2 == 1`); viết `== 0` là đang đếm số chẵn.', correct: true },
        { text: 'Phải kiểm tra `i % 2 > 1`.', correct: false },
        { text: 'Vòng lặp cần bắt đầu từ 0.', correct: false }
      ],
      why: 'Mọi số lẻ dương đều thỏa mãn phần dư khi chia cho 2 bằng 1.'
    },

    {
      id: 'PY17', kind: 'Python', level: 'Trung bình', vizType: 'number_strip',
      vizConfig: { rule: 'even', resultVar: 'tong' },
      title: 'Tổng số chẵn bỏ sót số cuối',
      goal: 'Tính tổng các số chẵn từ 2 đến n (gồm cả n nếu n chẵn)',
      desc: 'Nhập số nguyên không âm n. In tổng 2 + 4 + … ≤ n.',
      tests: [[6, 12, 'Ca lộ lỗi (2+4+6)'], [2, 2, 'Ca biên (2)'], [5, 6, 'n lẻ (2+4)'], [0, 0, 'Ca biên (0)']],
      inputSpec: parseSingleInt(0, 30, 'Nhập số nguyên n (0–30)'),
      oracle: (n) => { const k = Math.floor(n / 2); return k * (k + 1); },
      suspectLine: 2,
      lineNote: 'Xem cận trên của `range(2, ..., 2)` khi n là số chẵn.',
      prediction: {
        testIndex: 0,
        question: 'Với n = 6, `range(2, 6, 2)` chỉ cộng 2 + 4 nên in tổng bao nhiêu?',
        choices: ['12 (2 + 4 + 6)', '6 (bỏ sót số 6!)', '20'],
        correctChoice: 1,
        explain: 'range(2, 6, 2) dừng trước 6 nên chỉ sinh 2 và 4 → tổng bằng 6.'
      },
      starterCode: 'n = int(input())\ntong = 0\nfor i in range(2, n, 2):\n    tong = tong + i\nprint(tong)',
      solutionCode: 'n = int(input())\ntong = 0\nfor i in range(2, n + 1, 2):\n    tong = tong + i\nprint(tong)',
      guidedSlot: 2,
      guidedTemplate: (v) => `n = int(input())\ntong = 0\nfor i in range(2, ${v}, 2):\n    tong = tong + i\nprint(tong)`,
      guidedOpts: ['n', 'n + 1', 'n + 2'],
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 2 (n = 2) — tổng phải là 2 nhưng vòng lặp không chạy lượt nào (ra 0)!',
        'Tầng 2 (Khoanh vùng): Trong Python, `range` không lấy cận trên nên cần viết `n + 1`.',
        'Tầng 3 (Cách sửa): Sửa dòng 3 thành `for i in range(2, n + 1, 2):`.'
      ],
      reasons: [
        { text: '`range(2, n + 1, 2)` mới lấy được số chẵn bằng đúng `n`; `range(2, n, 2)` bỏ sót `n`.', correct: true },
        { text: 'Phải viết `n + 2` mới đủ (sai khi n lẻ vì sẽ lấy thừa n + 1!).', correct: false },
        { text: 'Biến tong phải khởi tạo bằng 2.', correct: false }
      ],
      why: 'Cận trên n + 1 bao gồm chính n nếu n chẵn và dừng ở n − 1 nếu n lẻ.'
    },

    {
      id: 'PY18', kind: 'Python', level: 'Trung bình', vizType: 'digits_split',
      vizConfig: { opLabel: 'Đảo số' },
      title: 'Đảo ngược số 2 chữ số giữ nguyên số cũ',
      goal: 'Đảo vị trí hai chữ số của n (10–99): in donvi × 10 + chuc',
      desc: 'Nhập số có hai chữ số n (10–99). Đổi chỗ hàng chục và hàng đơn vị (ví dụ 47 → 74, 20 → 2).',
      tests: [[47, 74, 'Ca lộ lỗi'], [20, 2, 'Ca biên (đuôi 0)'], [55, 55, 'Ca trùng hợp (5=5)'], [19, 91, 'Ca kiểm chứng']],
      inputSpec: parseSingleInt(10, 99, 'Nhập số có 2 chữ số n (10–99)'),
      oracle: (n) => (n % 10) * 10 + Math.floor(n / 10),
      suspectLine: 3,
      lineNote: 'Sau khi đảo, chữ số `donvi` trở thành hàng chục mới (× 10) còn `chuc` thành hàng đơn vị mới.',
      prediction: {
        testIndex: 0,
        question: 'Với n = 47, dòng `print(chuc * 10 + donvi)` sẽ in số nào?',
        choices: ['74', '47 (in lại đúng số ban đầu!)', '11'],
        correctChoice: 1,
        explain: '4 × 10 + 7 = 47 — chưa hề đổi chỗ hàng chục và hàng đơn vị.'
      },
      starterCode: 'n = int(input())\nchuc = n // 10\ndonvi = n % 10\nprint(chuc * 10 + donvi)',
      solutionCode: 'n = int(input())\nchuc = n // 10\ndonvi = n % 10\nprint(donvi * 10 + chuc)',
      guidedSlot: 3,
      guidedTemplate: (v) => `n = int(input())\nchuc = n // 10\ndonvi = n % 10\nprint(${v})`,
      guidedOpts: ['chuc * 10 + donvi', 'donvi * 10 + chuc', 'chuc + donvi'],
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 1 (47) — `chuc = 4`, `donvi = 7` đã tách đúng nhưng dòng 4 in lại 47.',
        'Tầng 2 (Khoanh vùng): Muốn ghép 7 đứng trước 4 thành 74, phải nhân `donvi * 10 + chuc`.',
        'Tầng 3 (Cách sửa): Sửa dòng 4 thành `print(donvi * 10 + chuc)`.'
      ],
      reasons: [
        { text: 'Số đảo ngược đưa chữ số hàng đơn vị lên hàng chục (`donvi * 10 + chuc`).', correct: true },
        { text: 'Chỉ cần cộng `chuc + donvi`.', correct: false },
        { text: 'Dòng 2 tách sai hàng chục.', correct: false }
      ],
      why: 'Hoán vị hai chữ số của số 2 chữ số là lấy donvi × 10 + chuc.'
    },

    {
      id: 'PY19', kind: 'Python', level: 'Nâng cao', vizType: 'number_strip',
      multiBug: true,
      vizConfig: { rule: 'all', resultVar: 'gt' },
      title: 'Giai thừa n! sai cả khởi tạo lẫn cận lặp',
      goal: 'Tính giai thừa n! = 1 × 2 × … × n (quy ước 0! = 1)',
      desc: 'Nhập số nguyên n (0 ≤ n ≤ 10). Chương trình tính n! đang vướng HAI lỗi ở hai dòng khác nhau: khởi tạo biến tích và cận trên vòng lặp!',
      tests: [[0, 1, 'Bắt Lỗi 1 (0! = 1)'], [4, 24, 'Bắt Lỗi 2 (4! = 24)'], [1, 1, 'Biên 1!'], [5, 120, '5! = 120']],
      inputSpec: parseSingleInt(0, 10, 'Nhập số nguyên n (0–10)'),
      oracle: (n) => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; },
      suspectLine: 1, suspectLines: [1, 2],
      lineNote: 'Kiểm tra cả dòng 2 (`gt = 0` hay `1`) và dòng 3 (`range(1, n)` bỏ sót chính `n`!).',
      prediction: {
        testIndex: 1,
        question: 'Nếu em chỉ sửa `gt = 1` ở dòng 2 mà quên sửa `range(1, n)` ở dòng 3, với n = 4 máy sẽ in ra mấy?',
        choices: ['24 (4!)', '6 (chỉ nhân tới 3! — bỏ sót số 4!)', '0'],
        correctChoice: 1,
        explain: 'Sửa `gt = 1` giúp hết bị 0, nhưng `range(1, 4)` chỉ chạy i = 1, 2, 3 nên ra 6 thay vì 24!'
      },
      starterCode: 'n = int(input())\ngt = 0\nfor i in range(1, n):\n    gt = gt * i\nprint(gt)',
      solutionCode: 'n = int(input())\ngt = 1\nfor i in range(1, n + 1):\n    gt = gt * i\nprint(gt)',
      guidedOpts: ['Mã gốc (2 lỗi)', 'Chỉ sửa Lỗi 1 (gt = 1)', 'Chỉ sửa Lỗi 2 (range n+1)', 'Sửa đủ cả 2 lỗi'],
      bugs: [
        {
          id: 'A',
          label: 'Lỗi 1 · Khởi tạo biến tích (Dòng 2)',
          line: 1,
          catchTests: [0],
          hint: 'Lỗi 1 ở dòng 2: phần tử trung hòa của phép nhân là `1` (`gt = 1`), còn `gt = 0` khiến mọi tích đều bằng 0.',
          applyFix: (code) => code.replace('gt = 0', 'gt = 1'),
          detectFixed: (code, v) => Boolean(v && v.results[0] && v.results[0].pass) && !/\bgt\s*=\s*0\b/.test(code)
        },
        {
          id: 'B',
          label: 'Lỗi 2 · Cận trên vòng lặp (Dòng 3)',
          line: 2,
          catchTests: [1, 3],
          hint: 'Lỗi 2 ở dòng 3: `range(1, n)` dừng ở `n - 1`, phải sửa thành `range(1, n + 1)` để nhân đủ cả `n`.',
          applyFix: (code) => code.replace('range(1, n)', 'range(1, n + 1)'),
          detectFixed: (code) => !/range\s*\(\s*1\s*,\s*n\s*\)/.test(code)
        }
      ],
      hints: [
        'Tầng 1 (Lỗi 1 · Ca 1): Chạy n = 0 — 0! phải bằng 1, nhưng dòng 2 đang đặt `gt = 0`.',
        'Tầng 2 (Lỗi 2 · Ca 2): Sửa `gt = 1` xong chạy n = 4 lại chỉ ra 6 (3!) vì dòng 3 dùng `range(1, n)` bỏ sót số 4.',
        'Tầng 3 (Kết hợp cả 2): Sửa dòng 2 thành `gt = 1` VÀ sửa dòng 3 thành `for i in range(1, n + 1):`.'
      ],
      reasons: [
        { text: 'Phải sửa cả hai: khởi tạo `gt = 1` (không nhân với 0) và `range(1, n + 1)` (không bỏ sót thừa số cuối `n`).', correct: true },
        { text: 'Chỉ cần sửa `gt = 1` là đạt 4/4.', correct: false },
        { text: 'Chỉ cần sửa `range(1, n + 1)` là đạt 4/4.', correct: false }
      ],
      why: 'Tính giai thừa n! đòi hỏi hai điều kiện đúng song song: giá trị khởi đầu của phép nhân là 1 và vòng lặp chạy đủ đến n.'
    },

    {
      id: 'PY20', kind: 'Python', level: 'Nâng cao', vizType: 'string_tape',
      multiBug: true,
      vizConfig: { matchChars: 'aeiouAEIOU' },
      title: 'Đếm nguyên âm thường & hoa sót cả hai nhánh',
      goal: 'Đếm tổng số nguyên âm cả chữ thường (a,e,i,o,u) lẫn chữ hoa (A,E,I,O,U) trong xâu s',
      desc: 'Nhập xâu ASCII s (gồm chữ hoa, chữ thường, khoảng trắng). Chương trình kiểm tra nhánh thường và nhánh hoa đang đều bị thiếu ký tự!',
      tests: [['hoc', 1, 'Bắt Lỗi 1 (chữ o)'], ['OUT', 2, 'Bắt Lỗi 2 (O, U hoa)'], ['TinHoc', 2, 'Thường kết hợp'], ['AOeU', 4, 'Đủ thường & hoa']],
      inputSpec: parseAsciiText(24, false, 'Ví dụ: TinHoc AOeU'),
      oracle: (s) => [...String(s)].filter((c) => 'aeiouAEIOU'.includes(c)).length,
      suspectLine: 3, suspectLines: [3, 5],
      lineNote: 'Kiểm tra cả nhánh chữ thường ở dòng 4 và nhánh chữ hoa ở dòng 6!',
      prediction: {
        testIndex: 1,
        question: 'Với xâu "OUT", nhánh chữ hoa đang chỉ có `\'AEI\'` sẽ đếm ra mấy nguyên âm?',
        choices: ['2 nguyên âm (O và U)', '0 nguyên âm (bỏ sót cả O lẫn U hoa!)', '1 nguyên âm'],
        correctChoice: 1,
        explain: 'Trong "OUT" có O và U hoa nhưng nhánh `elif c in \'AEI\':` không chứa O và U nên đếm ra 0!'
      },
      starterCode: "s = input()\ndem = 0\nfor c in s:\n    if c in 'aeiu':\n        dem = dem + 1\n    elif c in 'AEI':\n        dem = dem + 1\nprint(dem)",
      solutionCode: "s = input()\ndem = 0\nfor c in s:\n    if c in 'aeiou':\n        dem = dem + 1\n    elif c in 'AEIOU':\n        dem = dem + 1\nprint(dem)",
      guidedOpts: ['Mã gốc (2 lỗi)', "Chỉ sửa Lỗi 1 ('aeiou')", "Chỉ sửa Lỗi 2 ('AEIOU')", 'Sửa đủ cả 2 lỗi'],
      bugs: [
        {
          id: 'A',
          label: "Lỗi 1 · Nhánh chữ thường thiếu 'o' (Dòng 4)",
          line: 3,
          catchTests: [0, 2],
          hint: "Lỗi 1 ở dòng 4: tập nguyên âm thường bị thiếu chữ `'o'`, cần sửa `'aeiu'` thành `'aeiou'`.",
          applyFix: (code) => code.replace("'aeiu'", "'aeiou'"),
          detectFixed: (code, v) => Boolean(v && v.results[0] && v.results[0].pass)
        },
        {
          id: 'B',
          label: "Lỗi 2 · Nhánh chữ hoa thiếu 'O', 'U' (Dòng 6)",
          line: 5,
          catchTests: [1],
          hint: "Lỗi 2 ở dòng 6: tập nguyên âm hoa bị thiếu `'O'` và `'U'`, cần sửa `'AEI'` thành `'AEIOU'`.",
          applyFix: (code) => code.replace("'AEI'", "'AEIOU'"),
          detectFixed: (code, v) => Boolean(v && v.results[1] && v.results[1].pass)
        }
      ],
      hints: [
        'Tầng 1 (Lỗi 1 · Ca 1): Chạy "hoc" — chữ "o" thường không được đếm vì dòng 4 chỉ có `\'aeiu\'`.',
        'Tầng 2 (Lỗi 2 · Ca 2): Chạy "OUT" — chữ "O" và "U" hoa bị bỏ sót vì dòng 6 chỉ có `\'AEI\'`.',
        'Tầng 3 (Kết hợp cả 2): Sửa dòng 4 thành `\'aeiou\'` VÀ dòng 6 thành `\'AEIOU\'` (hoặc gộp `if c in \'aeiouAEIOU\':`).'
      ],
      reasons: [
        { text: 'Cần đủ cả 5 nguyên âm thường (`aeiou`) và 5 nguyên âm hoa (`AEIOU`) để không bỏ sót ký tự nào.', correct: true },
        { text: 'Chỉ cần thêm chữ `o` vào dòng 4 là đủ cho cả chữ hoa.', correct: false },
        { text: 'Python không phân biệt chữ hoa và chữ thường khi so sánh `in`.', correct: false }
      ],
      why: 'Trong Python, chữ hoa và chữ thường là các ký tự khác nhau nên phải kiểm tra đủ cả hai tập `aeiou` và `AEIOU`.'
    },

    /* ===================== LÔ 3 PYTHON (PY21–PY30: 4 Dễ · 4 Trung bình · 2 Nâng cao) ===================== */
    {
      id: 'PY21', kind: 'Python', level: 'Dễ', vizType: 'rect_perimeter',
      vizConfig: { metricVar: 'cv', metricLabel: 'CHU VI (cv)', square: true },
      title: 'Chu vi hình vuông nhầm sang diện tích',
      goal: 'Tính chu vi hình vuông cạnh a (4 × a)',
      desc: 'Nhập độ dài cạnh hình vuông a (nguyên dương), in chu vi hình vuông.',
      tests: [[3, 12, 'Ca lộ lỗi'], [4, 16, 'Ca trùng hợp (4×4=4×4)'], [1, 4, 'Cạnh 1'], [7, 28, 'Ca mở rộng']],
      inputSpec: parseSingleInt(1, 200, 'Nhập cạnh hình vuông a (1–200)'),
      oracle: (a) => 4 * a,
      suspectLine: 1,
      lineNote: 'Chu vi hình vuông là tổng 4 cạnh bằng nhau (`4 * a`), không phải `a * a`.',
      prediction: {
        testIndex: 0,
        question: 'Với cạnh a = 3, dòng `cv = a * a` sẽ in ra mấy?',
        choices: ['12 (chu vi)', '9 (diện tích thay vì chu vi!)', '6'],
        correctChoice: 1,
        explain: '3 × 3 = 9 là diện tích; chu vi 4 cạnh phải là 4 × 3 = 12.'
      },
      starterCode: 'a = int(input())\ncv = a * a\nprint(cv)',
      solutionCode: 'a = int(input())\ncv = 4 * a\nprint(cv)',
      guidedSlot: 1,
      guidedTemplate: (v) => `a = int(input())\ncv = ${v}\nprint(cv)`,
      guidedOpts: ['a * a', '4 * a', '2 * a'],
      hints: [
        'Tầng 1 (Quan sát): Ca 2 (a = 4) đúng tình cờ vì 4×4 = 16, nhưng Ca 1 (a = 3) in 9 thay vì 12!',
        'Tầng 2 (Khoanh vùng): `a * a` là diện tích; hình vuông có 4 cạnh bằng a.',
        'Tầng 3 (Cách sửa): Sửa dòng 2 thành `cv = 4 * a`.'
      ],
      reasons: [
        { text: 'Chu vi hình vuông là `4 * a`; `a * a` là công thức diện tích.', correct: true },
        { text: 'Chu vi là `2 * a`.', correct: false },
        { text: 'Cần đọc hai cạnh a, b.', correct: false }
      ],
      why: 'Bốn cạnh bằng a có tổng chu vi là 4 × a.'
    },

    {
      id: 'PY22', kind: 'Python', level: 'Dễ', vizType: 'bars',
      title: 'Tổng ba số bỏ quên số thứ ba',
      goal: 'In tổng ba số nguyên a + b + c',
      desc: 'Nhập ba số nguyên a, b, c trên cùng một dòng. Tính và in tổng của cả ba số.',
      tests: [[[2, 3, 5], 10, 'Ca lộ lỗi'], [[4, 1, 0], 5, 'Ca biên (c = 0)'], [[-2, 5, 3], 6, 'Có số âm'], [[10, 20, 30], 60, 'Ca mở rộng']],
      inputSpec: parseThreeInts(-500, 500, 'Nhập ba số nguyên a b c (−500 đến 500)'),
      oracle: ([a, b, c]) => a + b + c,
      suspectLine: 1,
      lineNote: 'Dòng 1 đã đọc đủ 3 biến `a, b, c` — kiểm tra dòng 2 đã cộng đủ biến `c` chưa.',
      prediction: {
        testIndex: 0,
        question: 'Với 2, 3, 5, dòng `tong = a + b` sẽ in ra số nào?',
        choices: ['10', '5 (quên cộng c = 5!)', '8'],
        correctChoice: 1,
        explain: 'Chỉ cộng a + b = 2 + 3 = 5, bỏ sót hoàn toàn biến c.'
      },
      starterCode: 'a, b, c = map(int, input().split())\ntong = a + b\nprint(tong)',
      solutionCode: 'a, b, c = map(int, input().split())\ntong = a + b + c\nprint(tong)',
      guidedSlot: 1,
      guidedTemplate: (v) => `a, b, c = map(int, input().split())\ntong = ${v}\nprint(tong)`,
      guidedOpts: ['a + b', 'a + b + c', 'a + c'],
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 1 (2, 3, 5) — tổng ra 5 vì biến c chưa được dùng.',
        'Tầng 2 (Khoanh vùng): Dòng 2 thiếu `+ c`.',
        'Tầng 3 (Cách sửa): Sửa dòng 2 thành `tong = a + b + c`.'
      ],
      reasons: [
        { text: 'Cần cộng đủ cả ba biến `a + b + c` thay vì chỉ `a + b`.', correct: true },
        { text: 'Chỉ cần cộng `a + c`.', correct: false },
        { text: 'Cần bỏ biến c ở dòng 1.', correct: false }
      ],
      why: 'Tổng ba số cần xuất hiện đủ cả 3 số hạng a, b, c trong biểu thức.'
    },

    {
      id: 'PY23', kind: 'Python', level: 'Dễ', vizType: 'bars',
      title: 'Giá trị tuyệt đối đổi ngược dấu',
      goal: 'In giá trị tuyệt đối |x| của số nguyên x',
      desc: 'Nhập số nguyên x (âm, dương hoặc 0). Nếu x âm thì đổi dấu để in ra số không âm |x|.',
      tests: [[-7, 7, 'Ca lộ lỗi (âm)'], [5, 5, 'Ca lộ lỗi (dương)'], [0, 0, 'Ca biên (0)'], [-12, 12, 'Âm lớn']],
      inputSpec: parseSingleInt(-500, 500, 'Nhập số nguyên x (−500 đến 500)'),
      oracle: (x) => Math.abs(x),
      suspectLine: 1,
      lineNote: 'Chỉ đổi dấu thành `-x` khi `x < 0` (số âm), không đổi dấu số dương!',
      prediction: {
        testIndex: 0,
        question: 'Với x = −7, điều kiện đang lỗi `if x > 0: x = -x` sẽ in ra số nào?',
        choices: ['7', '-7 (không đổi dấu số âm!)', '0'],
        correctChoice: 1,
        explain: '−7 > 0 là Sai nên x giữ nguyên −7; ngược lại khi x = 5 lại bị biến thành −5!'
      },
      starterCode: 'x = int(input())\nif x > 0:\n    x = -x\nprint(x)',
      solutionCode: 'x = int(input())\nif x < 0:\n    x = -x\nprint(x)',
      guidedSlot: 1,
      guidedTemplate: (v) => `x = int(input())\nif x ${v} 0:\n    x = -x\nprint(x)`,
      guidedOpts: ['>', '<', '=='],
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 1 (−7) và Ca 2 (5) — số âm giữ âm, số dương thành âm!',
        'Tầng 2 (Khoanh vùng): Ta chỉ muốn đổi dấu những số nhỏ hơn 0 (`x < 0`).',
        'Tầng 3 (Cách sửa): Sửa dòng 2 thành `if x < 0:`.'
      ],
      reasons: [
        { text: 'Chỉ đổi dấu khi `x < 0` để biến số âm thành dương; `x > 0` làm ngược lại.', correct: true },
        { text: 'Phải dùng `if x == 0:`.', correct: false },
        { text: 'Phải luôn đổi dấu mọi số.', correct: false }
      ],
      why: 'Định nghĩa |x|: nếu x < 0 thì |x| = −x, ngược lại giữ nguyên x.'
    },

    {
      id: 'PY24', kind: 'Python', level: 'Dễ', vizType: 'clock_convert',
      vizConfig: { inVar: 'd', inLabel: 'SỐ NGÀY (d)', outVar: 'gio', outLabel: 'SỐ GIỜ', factor: '×24' },
      title: 'Đổi ngày sang giờ nhầm 12 giờ',
      goal: 'In số giờ trong d ngày (d × 24)',
      desc: 'Nhập số ngày d (nguyên không âm). Biết một ngày trọn vẹn có 24 giờ, in tổng số giờ.',
      tests: [[3, 72, 'Ca lộ lỗi'], [1, 24, '1 ngày'], [0, 0, 'Ca biên (0)'], [7, 168, '1 tuần']],
      inputSpec: parseSingleInt(0, 365, 'Nhập số ngày d (0–365)'),
      oracle: (d) => d * 24,
      suspectLine: 1,
      lineNote: 'Một ngày đêm có 24 giờ chứ không phải 12 giờ.',
      prediction: {
        testIndex: 0,
        question: 'Với d = 3 ngày, dòng `gio = d * 12` sẽ in ra mấy giờ?',
        choices: ['72 giờ', '36 giờ (nhầm nửa ngày 12 giờ!)', '27 giờ'],
        correctChoice: 1,
        explain: '3 × 12 = 36 giờ, thiếu một nửa so với 3 × 24 = 72 giờ.'
      },
      starterCode: 'd = int(input())\ngio = d * 12\nprint(gio)',
      solutionCode: 'd = int(input())\ngio = d * 24\nprint(gio)',
      guidedSlot: 1,
      guidedTemplate: (v) => `d = int(input())\ngio = d * ${v}\nprint(gio)`,
      guidedOpts: ['12', '24', '60'],
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 2 (1 ngày) — máy in 12 giờ thay vì 24 giờ.',
        'Tầng 2 (Khoanh vùng): Hằng số đổi ngày sang giờ đang là 12 thay vì 24.',
        'Tầng 3 (Cách sửa): Sửa dòng 2 thành `gio = d * 24`.'
      ],
      reasons: [
        { text: 'Một ngày có 24 giờ nên cần nhân `d * 24`, không phải `d * 12`.', correct: true },
        { text: 'Cần nhân `d * 60`.', correct: false },
        { text: 'Cần cộng `d + 24`.', correct: false }
      ],
      why: '1 ngày = 24 giờ, nên d ngày = d × 24 giờ.'
    },

    {
      id: 'PY25', kind: 'Python', level: 'Trung bình', vizType: 'number_strip',
      vizConfig: { rule: 'mod3', resultVar: 'dem' },
      title: 'Đếm bội của 3 bị sai phần dư',
      goal: 'Đếm các số từ 1 đến n chia hết cho 3',
      desc: 'Nhập số nguyên không âm n. Số chia hết cho 3 có phần dư khi chia 3 bằng 0.',
      tests: [[10, 3, 'Ca lộ lỗi (3,6,9)'], [3, 1, 'Ca biên (3)'], [2, 0, 'Dưới 3'], [0, 0, 'Ca biên (0)']],
      inputSpec: parseSingleInt(0, 30, 'Nhập số nguyên n (0–30)'),
      oracle: (n) => Math.floor(n / 3),
      suspectLine: 3,
      lineNote: 'Chia hết cho 3 nghĩa là phần dư `i % 3` bằng 0.',
      prediction: {
        testIndex: 0,
        question: 'Với n = 10, điều kiện `i % 3 == 1` sẽ đếm (1, 4, 7, 10) nên ra mấy?',
        choices: ['3 (chia hết cho 3)', '4 (đếm nhầm số dư 1!)', '0'],
        correctChoice: 1,
        explain: '1, 4, 7, 10 đều chia 3 dư 1 nên máy đếm ra 4 thay vì 3 bội của 3 (3, 6, 9).'
      },
      starterCode: 'n = int(input())\ndem = 0\nfor i in range(1, n + 1):\n    if i % 3 == 1:\n        dem = dem + 1\nprint(dem)',
      solutionCode: 'n = int(input())\ndem = 0\nfor i in range(1, n + 1):\n    if i % 3 == 0:\n        dem = dem + 1\nprint(dem)',
      guidedSlot: 3,
      guidedTemplate: (v) => `n = int(input())\ndem = 0\nfor i in range(1, n + 1):\n    if i % 3 ${v}:\n        dem = dem + 1\nprint(dem)`,
      guidedOpts: ['== 1', '== 0', '== 2'],
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 3 (n = 2) — không có bội nào của 3 nhưng máy vẫn đếm ra 1 (số 1)!',
        'Tầng 2 (Khoanh vùng): Chia hết cho 3 phải có `i % 3 == 0`.',
        'Tầng 3 (Cách sửa): Sửa dòng 4 thành `    if i % 3 == 0:`.'
      ],
      reasons: [
        { text: 'Số chia hết cho 3 có phần dư bằng 0 (`i % 3 == 0`); `== 1` đếm các số chia 3 dư 1.', correct: true },
        { text: 'Phải kiểm tra `i % 3 == 2`.', correct: false },
        { text: 'Vòng lặp cần dừng ở `n`.', correct: false }
      ],
      why: 'Tính chất chia hết cho 3 trong Python là `i % 3 == 0`.'
    },

    {
      id: 'PY26', kind: 'Python', level: 'Trung bình', vizType: 'bars',
      title: 'Tìm số lớn nhất trong 3 số lỗi bước cuối',
      goal: 'In số lớn nhất trong ba số nguyên a, b, c',
      desc: 'Nhập ba số nguyên a, b, c trên một dòng. Dùng biến tạm m để tìm số lớn nhất.',
      tests: [[[3, 7, 9], 9, 'Ca lộ lỗi (c lớn nhất)'], [[8, 2, 5], 8, 'a lớn nhất'], [[4, 9, 1], 9, 'b lớn nhất'], [[-5, -2, -1], -1, 'Cả ba số âm']],
      inputSpec: parseThreeInts(-500, 500, 'Nhập ba số nguyên a b c (−500 đến 500)'),
      oracle: ([a, b, c]) => Math.max(a, b, c),
      suspectLine: 4,
      lineNote: 'Kiểm tra dấu so sánh ở dòng so sánh biến `c` với `m`!',
      prediction: {
        testIndex: 0,
        question: 'Với 3, 7, 9, dòng `if c < m: m = c` sẽ giữ `m` bằng mấy?',
        choices: ['9 (số lớn nhất)', '7 (không cập nhật khi c = 9 lớn hơn 7!)', '3'],
        correctChoice: 1,
        explain: 'Sau khi so sánh b, m = 7. Tới dòng 5, `9 < 7` là Sai nên m vẫn là 7 (còn Ca 3 thì 1 < 9 lại gán m = 1!).'
      },
      starterCode: 'a, b, c = map(int, input().split())\nm = a\nif b > m:\n    m = b\nif c < m:\n    m = c\nprint(m)',
      solutionCode: 'a, b, c = map(int, input().split())\nm = a\nif b > m:\n    m = b\nif c > m:\n    m = c\nprint(m)',
      guidedSlot: 4,
      guidedTemplate: (v) => `a, b, c = map(int, input().split())\nm = a\nif b > m:\n    m = b\nif c ${v} m:\n    m = c\nprint(m)`,
      guidedOpts: ['<', '>', '=='],
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 3 (4, 9, 1) — đang là 9 tự dưng dòng 5 đổi m thành 1!',
        'Tầng 2 (Khoanh vùng): Dòng 5 viết ngược dấu `<` thay vì `>`.',
        'Tầng 3 (Cách sửa): Sửa dòng 5 thành `if c > m:`.'
      ],
      reasons: [
        { text: 'Chỉ cập nhật `m = c` khi `c > m`; dấu `<` lại thay m bằng số nhỏ hơn.', correct: true },
        { text: 'Phải dùng `if c == m:`.', correct: false },
        { text: 'Cần gán `m = 0` ban đầu.', correct: false }
      ],
      why: 'Tìm giá trị lớn nhất lần lượt cập nhật mỗi khi gặp phần tử lớn hơn kỷ lục hiện tại.'
    },

    {
      id: 'PY27', kind: 'Python', level: 'Trung bình', vizType: 'digits_split',
      vizConfig: { opLabel: '×' },
      title: 'Tích hai chữ số bị nhầm dấu cộng',
      goal: 'Tính tích chữ số hàng chục và chữ số hàng đơn vị của n (10–99)',
      desc: 'Nhập số có hai chữ số n (10–99). Tách hàng chục, hàng đơn vị và in tích của chúng.',
      tests: [[47, 28, 'Ca lộ lỗi (4×7)'], [22, 4, 'Ca trùng hợp (2+2=2×2)'], [30, 0, 'Ca biên (đuôi 0)'], [85, 40, 'Ca mở rộng']],
      inputSpec: parseSingleInt(10, 99, 'Nhập số có 2 chữ số n (10–99)'),
      oracle: (n) => Math.floor(n / 10) * (n % 10),
      suspectLine: 3,
      lineNote: 'Hai chữ số `chuc` và `donvi` đã tách đúng — kiểm tra phép tính ở lệnh `print(...)`.',
      prediction: {
        testIndex: 0,
        question: 'Với n = 47, lệnh `print(chuc + donvi)` đang in tổng mấy thay vì tích 28?',
        choices: ['28', '11 (cộng 4 + 7 thay vì nhân!)', '47'],
        correctChoice: 1,
        explain: '4 + 7 = 11 là tổng chữ số; tích hai chữ số phải là 4 × 7 = 28.'
      },
      starterCode: 'n = int(input())\nchuc = n // 10\ndonvi = n % 10\nprint(chuc + donvi)',
      solutionCode: 'n = int(input())\nchuc = n // 10\ndonvi = n % 10\nprint(chuc * donvi)',
      guidedSlot: 3,
      guidedTemplate: (v) => `n = int(input())\nchuc = n // 10\ndonvi = n % 10\nprint(chuc ${v} donvi)`,
      guidedOpts: ['+', '*', '-'],
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 3 (30) — tích 3 × 0 phải là 0 nhưng máy in 3.',
        'Tầng 2 (Khoanh vùng): Dòng 4 dùng dấu `+` thay vì dấu `*`.',
        'Tầng 3 (Cách sửa): Sửa dòng 4 thành `print(chuc * donvi)`.'
      ],
      reasons: [
        { text: 'Tích hai chữ số là `chuc * donvi`, không phải tổng `chuc + donvi`.', correct: true },
        { text: 'Cần sửa dòng 2 thành `n % 10`.', correct: false },
        { text: 'Phải dùng phép trừ `-`.', correct: false }
      ],
      why: 'Sau khi tách chuc = n // 10 và donvi = n % 10, nhân chúng bằng toán tử `*`.'
    },

    {
      id: 'PY28', kind: 'Python', level: 'Trung bình', vizType: 'string_tape',
      vizConfig: { matchChars: ' ' },
      title: 'Đếm khoảng trắng bị ngược điều kiện',
      goal: 'Đếm số dấu cách (khoảng trắng) trong xâu s',
      desc: 'Nhập một dòng văn bản ASCII. Đếm xem có bao nhiêu ký tự khoảng trắng \' \'.',
      tests: [['a b c', 2, 'Ca lộ lỗi'], ['hello', 0, 'Ca biên (không dấu cách)'], ['  ', 2, 'Toàn dấu cách'], ['tin hoc tre', 2, 'Ca mở rộng']],
      inputSpec: parseAsciiText(24, false, 'Ví dụ: tin hoc tre'),
      oracle: (s) => [...String(s)].filter((c) => c === ' ').length,
      suspectLine: 3,
      lineNote: 'Kiểm tra toán tử so sánh `!=` và `==` ở dòng kiểm tra ký tự khoảng trắng.',
      prediction: {
        testIndex: 0,
        question: 'Với xâu "a b c" (5 ký tự), điều kiện `if c != \' \':` đếm ra mấy?',
        choices: ['2 (số khoảng trắng)', '3 (đếm nhầm chữ cái a, b, c!)', '5'],
        correctChoice: 1,
        explain: '`!=` nghĩa là KHÁC khoảng trắng nên máy đếm 3 chữ cái thay vì 2 dấu cách.'
      },
      starterCode: "s = input()\ndem = 0\nfor c in s:\n    if c != ' ':\n        dem = dem + 1\nprint(dem)",
      solutionCode: "s = input()\ndem = 0\nfor c in s:\n    if c == ' ':\n        dem = dem + 1\nprint(dem)",
      guidedSlot: 3,
      guidedTemplate: (v) => `s = input()\ndem = 0\nfor c in s:\n    if c ${v} ' ':\n        dem = dem + 1\nprint(dem)`,
      guidedOpts: ['!=', '==', '>'],
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 2 ("hello") — không có khoảng trắng nào mà máy đếm ra 5!',
        'Tầng 2 (Khoanh vùng): Dòng 4 dùng `!=` (khác dấu cách) bị ngược hoàn toàn.',
        'Tầng 3 (Cách sửa): Sửa dòng 4 thành `    if c == \' \':`.'
      ],
      reasons: [
        { text: 'Muốn đếm khoảng trắng phải kiểm tra `c == \' \'`; `!=` đếm các ký tự không phải khoảng trắng.', correct: true },
        { text: 'Cần dùng `c > \' \'`.', correct: false },
        { text: 'Cần khởi tạo `dem = 1`.', correct: false }
      ],
      why: 'So sánh bằng (`==`) chọn đúng ký tự khoảng trắng cần đếm.'
    },

    {
      id: 'PY29', kind: 'Python', level: 'Nâng cao', vizType: 'bars',
      multiBug: true,
      title: 'Đếm số chữ số sai cả biên 0 lẫn bước chia 10',
      goal: 'Đếm số chữ số của số nguyên không âm n (0–999999; lưu ý n = 0 có 1 chữ số!)',
      desc: 'Nhập số nguyên không âm n. Chương trình xử lý hai trường hợp (n = 0 và n > 0) đang vướng HAI lỗi độc lập ở dòng 3 và dòng 8!',
      tests: [[0, 1, 'Bắt Lỗi 1 (số 0 có 1 chữ số)'], [1234, 4, 'Bắt Lỗi 2 (4 chữ số)'], [7, 1, '1 chữ số'], [90500, 5, '5 chữ số']],
      inputSpec: parseSingleInt(0, 999999, 'Nhập số nguyên không âm n (0–999999)'),
      oracle: (n) => String(n).length,
      suspectLine: 2, suspectLines: [2, 7],
      lineNote: 'Kiểm tra cả nhánh biên `n == 0` (dòng 3) và phép cắt 1 chữ số trong vòng while (dòng 8)!',
      prediction: {
        testIndex: 0,
        question: 'Số 0 viết ra có 1 chữ số ("0"), nhưng nhánh `if n == 0:` ở dòng 3 đang in ra mấy?',
        choices: ['1 chữ số', '0 (sai ca biên n = 0!)', '10'],
        correctChoice: 1,
        explain: 'Dòng 3 đang in 0 cho số 0; chưa hết, dòng 8 lại chia `n // 100` bỏ nhảy 2 chữ số một lúc!'
      },
      starterCode: 'n = int(input())\nif n == 0:\n    print(0)\nelse:\n    dem = 0\n    while n > 0:\n        dem = dem + 1\n        n = n // 100\n    print(dem)',
      solutionCode: 'n = int(input())\nif n == 0:\n    print(1)\nelse:\n    dem = 0\n    while n > 0:\n        dem = dem + 1\n        n = n // 10\n    print(dem)',
      guidedOpts: ['Mã gốc (2 lỗi)', 'Chỉ sửa Lỗi 1 (print(1))', 'Chỉ sửa Lỗi 2 (n // 10)', 'Sửa đủ cả 2 lỗi'],
      bugs: [
        {
          id: 'A',
          label: 'Lỗi 1 · Ca biên n == 0 (Dòng 3)',
          line: 2,
          catchTests: [0],
          hint: 'Lỗi 1 ở dòng 3: số `0` vẫn có 1 chữ số, cần sửa `print(0)` thành `print(1)`.',
          applyFix: (code) => code.replace('print(0)', 'print(1)'),
          detectFixed: (code, v) => Boolean(v && v.results[0] && v.results[0].pass)
        },
        {
          id: 'B',
          label: 'Lỗi 2 · Bước cắt 1 chữ số (Dòng 8)',
          line: 7,
          catchTests: [1, 3],
          hint: 'Lỗi 2 ở dòng 8: trong hệ thập phân, mỗi bước phải chia `n = n // 10` (không phải `// 100`).',
          applyFix: (code) => code.replace('n = n // 100', 'n = n // 10'),
          detectFixed: (code, v) => Boolean(v && v.results[1] && v.results[1].pass)
        }
      ],
      hints: [
        'Tầng 1 (Lỗi 1 · Ca 1): Chạy n = 0 — số 0 có 1 chữ số nhưng dòng 3 đang `print(0)`.',
        'Tầng 2 (Lỗi 2 · Ca 2): Sửa dòng 3 xong chạy n = 1234 vẫn ra 2 vì dòng 8 chia `n // 100` bỏ 2 chữ số một lượt!',
        'Tầng 3 (Kết hợp cả 2): Sửa dòng 3 thành `    print(1)` VÀ dòng 8 thành `        n = n // 10`.'
      ],
      reasons: [
        { text: 'Phải sửa cả ca biên `n == 0` in `1` và bước lặp `n = n // 10` để cắt đúng từng chữ số thập phân.', correct: true },
        { text: 'Chỉ cần đổi `n // 100` thành `n // 10` là đủ cho cả n = 0.', correct: false },
        { text: 'Số 0 có 0 chữ số.', correct: false }
      ],
      why: 'Vòng lặp `while n > 0` không chạy với n = 0 nên phải xử lý riêng `print(1)`, và bên trong phải chia đúng 10.'
    },

    {
      id: 'PY30', kind: 'Python', level: 'Nâng cao', vizType: 'bars',
      multiBug: true,
      title: 'Tổng chữ số chẵn sai cả điều kiện lọc lẫn phép cộng',
      goal: 'Tính tổng các CHỮ SỐ CHẴN của số nguyên dương n (ví dụ 246 → 2+4+6 = 12)',
      desc: 'Nhập số nguyên dương n (1–999999). Lần lượt tách từng chữ số `d = n % 10`, nếu `d` là chữ số chẵn thì cộng `d` vào `tong`. Đang có HAI lỗi thật!',
      tests: [[246, 12, 'Bắt Lỗi 1 & 2 (2+4+6)'], [135, 0, 'Bắt Lỗi 1 (toàn lẻ → 0)'], [4072, 6, 'Chẵn 4, 0, 2'], [812, 10, 'Chẵn 8, 2']],
      inputSpec: parseSingleInt(1, 999999, 'Nhập số nguyên dương n (1–999999)'),
      oracle: (n) => [...String(n)].reduce((acc, ch) => { const d = Number(ch); return d % 2 === 0 ? acc + d : acc; }, 0),
      suspectLine: 4, suspectLines: [4, 5],
      lineNote: 'Kiểm tra cả điều kiện lọc chữ số chẵn ở dòng 5 (`d % 2 == 0`) và biểu thức cộng giá trị `d` ở dòng 6!',
      prediction: {
        testIndex: 0,
        question: 'Nếu chỉ sửa dòng 5 thành `d % 2 == 0` mà quên sửa dòng 6 (`tong = tong + 1`), với n = 246 máy sẽ in mấy?',
        choices: ['12 (2 + 4 + 6)', '3 (chỉ đếm có 3 chữ số chẵn chứ không cộng giá trị!)', '0'],
        correctChoice: 1,
        explain: 'Sửa đúng lọc chẵn giúp chọn 2, 4, 6 nhưng cộng `+ 1` chỉ đếm ra 3 thay vì cộng `2 + 4 + 6 = 12`!'
      },
      starterCode: 'n = int(input())\ntong = 0\nwhile n > 0:\n    d = n % 10\n    if d % 2 == 1:\n        tong = tong + 1\n    n = n // 10\nprint(tong)',
      solutionCode: 'n = int(input())\ntong = 0\nwhile n > 0:\n    d = n % 10\n    if d % 2 == 0:\n        tong = tong + d\n    n = n // 10\nprint(tong)',
      guidedOpts: ['Mã gốc (2 lỗi)', 'Chỉ sửa Lỗi 1 (d % 2 == 0)', 'Chỉ sửa Lỗi 2 (tong + d)', 'Sửa đủ cả 2 lỗi'],
      bugs: [
        {
          id: 'A',
          label: 'Lỗi 1 · Điều kiện lọc chữ số chẵn (Dòng 5)',
          line: 4,
          catchTests: [1],
          hint: 'Lỗi 1 ở dòng 5: chữ số chẵn chia 2 dư 0 (`if d % 2 == 0:`), còn `== 1` đang lọc chữ số lẻ!',
          applyFix: (code) => code.replace('d % 2 == 1', 'd % 2 == 0'),
          detectFixed: (code, v) => Boolean(v && v.results[1] && v.results[1].pass) && !/d\s*%\s*2\s*==\s*1/.test(code)
        },
        {
          id: 'B',
          label: 'Lỗi 2 · Cộng giá trị chữ số d (Dòng 6)',
          line: 5,
          catchTests: [0, 3],
          hint: 'Lỗi 2 ở dòng 6: muốn tính TỔNG phải cộng chính chữ số `d` (`tong = tong + d`), không cộng `1`.',
          applyFix: (code) => code.replace('tong = tong + 1', 'tong = tong + d'),
          detectFixed: (code) => !/tong\s*=\s*tong\s*\+\s*1\b/.test(code) && !/tong\s*\+=\s*1\b/.test(code)
        }
      ],
      hints: [
        'Tầng 1 (Lỗi 1 · Ca 2): Chạy 135 (toàn số lẻ) — tổng chẵn phải bằng 0 nhưng dòng 5 lọc `d % 2 == 1` lại đếm ra 3!',
        'Tầng 2 (Lỗi 2 · Ca 1): Sửa `d % 2 == 0` xong chạy 246 vẫn ra 3 thay vì 12 vì dòng 6 đang cộng `+ 1` thay vì `+ d`!',
        'Tầng 3 (Kết hợp cả 2): Sửa dòng 5 thành `    if d % 2 == 0:` VÀ dòng 6 thành `        tong = tong + d`.'
      ],
      reasons: [
        { text: 'Phải vừa lọc đúng chữ số chẵn (`d % 2 == 0`) vừa cộng giá trị chữ số (`tong + d`) thay vì đếm `+ 1`.', correct: true },
        { text: 'Chỉ cần sửa `d % 2 == 0` là đủ.', correct: false },
        { text: 'Chỉ cần sửa `tong = tong + d` là đủ.', correct: false }
      ],
      why: 'Bài toán lọc-và-tính-tổng luôn tách rõ hai trách nhiệm: điều kiện chọn phần tử (`d % 2 == 0`) và biểu thức tích lũy (`+ d`).'
    },

    /* ===================== LÔ 4 PYTHON (PY31–PY40: 4 Dễ · 4 Trung bình · 2 Nâng cao) ===================== */
    {
      id: 'PY31', kind: 'Python', level: 'Dễ', vizType: 'bars',
      title: 'Diện tích tam giác quên chia đôi',
      goal: 'Tính diện tích tam giác (a × h) // 2 với tích a × h chẵn',
      desc: 'Nhập đáy a và chiều cao h (nguyên dương, a × h chẵn). In diện tích tam giác bằng một nửa tích đáy và chiều cao.',
      tests: [[[6, 4], 12, 'Ca lộ lỗi'], [[2, 1], 1, 'Ca nhỏ'], [[8, 5], 20, 'a chẵn h lẻ'], [[10, 10], 50, 'Ca mở rộng']],
      inputSpec: parseTwoInts(1, 200, 1, 200, 'Nhập đáy a và chiều cao h (a × h chẵn)', (a, b) => ((a * b) % 2 !== 0 ? 'Hãy nhập a và h sao cho tích a × h là số chẵn.' : null)),
      oracle: ([a, h]) => Math.floor((a * h) / 2),
      suspectLine: 1,
      lineNote: 'Diện tích tam giác bằng một nửa hình chữ nhật có cùng đáy và chiều cao.',
      prediction: {
        testIndex: 0,
        question: 'Với đáy a = 6, cao h = 4, dòng `dt = a * h` sẽ in ra số nào?',
        choices: ['12', '24 (gấp đôi diện tích tam giác!)', '10'],
        correctChoice: 1,
        explain: '6 × 4 = 24 là diện tích hình chữ nhật; tam giác phải chia đôi thành 12.'
      },
      starterCode: 'a, h = map(int, input().split())\ndt = a * h\nprint(dt)',
      solutionCode: 'a, h = map(int, input().split())\ndt = (a * h) // 2\nprint(dt)',
      guidedSlot: 1,
      guidedTemplate: (v) => `a, h = map(int, input().split())\ndt = ${v}\nprint(dt)`,
      guidedOpts: ['a * h', '(a * h) // 2', 'a + h'],
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 1 (6 và 4) — máy in 24, đúng gấp đôi mong đợi 12.',
        'Tầng 2 (Khoanh vùng): Công thức diện tích tam giác cần chia nguyên cho 2 (`// 2`).',
        'Tầng 3 (Cách sửa): Sửa dòng 2 thành `dt = (a * h) // 2`.'
      ],
      reasons: [
        { text: 'Diện tích tam giác là `(a * h) // 2`; quên chia 2 cho kết quả gấp đôi.', correct: true },
        { text: 'Diện tích tam giác là `a + h`.', correct: false },
        { text: 'Dùng `(a * h) / 2` sẽ in số nguyên (sai: `/` in ra số thực `.0`).', correct: false }
      ],
      why: 'Chia nguyên `// 2` cho kết quả số nguyên khớp đúng công thức diện tích tam giác.'
    },

    {
      id: 'PY32', kind: 'Python', level: 'Dễ', vizType: 'bars',
      title: 'Tính tiền vở và bút sai đơn giá',
      goal: 'Tính tổng tiền mua a quyển vở (5 nghìn) và b cây bút (3 nghìn)',
      desc: 'Nhập a (số vở) và b (số bút) không âm. Mỗi quyển vở 5 nghìn, mỗi cây bút 3 nghìn. In tổng tiền (nghìn).',
      tests: [[[2, 4], 22, 'Ca lộ lỗi'], [[3, 0], 15, 'Ca biên (0 bút)'], [[0, 5], 15, 'Ca biên (0 vở)'], [[1, 1], 8, 'Mỗi thứ 1']],
      inputSpec: parseTwoInts(0, 100, 0, 100, 'Nhập số vở a và số bút b (0–100)'),
      oracle: ([a, b]) => 5 * a + 3 * b,
      suspectLine: 1,
      lineNote: 'Kiểm tra đơn giá của bút `b` ở dòng 2 (3 nghìn chứ không phải 5 nghìn).',
      prediction: {
        testIndex: 0,
        question: 'Mua 2 vở và 4 bút, dòng `tien = 5 * a + 5 * b` tính ra mấy nghìn?',
        choices: ['22 nghìn', '30 nghìn (tính nhầm bút 5 nghìn!)', '18 nghìn'],
        correctChoice: 1,
        explain: '5 × 2 + 5 × 4 = 30 nghìn, đắt hơn 8 nghìn vì bút chỉ có giá 3 nghìn.'
      },
      starterCode: 'a, b = map(int, input().split())\ntien = 5 * a + 5 * b\nprint(tien)',
      solutionCode: 'a, b = map(int, input().split())\ntien = 5 * a + 3 * b\nprint(tien)',
      guidedSlot: 1,
      guidedTemplate: (v) => `a, b = map(int, input().split())\ntien = ${v}\nprint(tien)`,
      guidedOpts: ['5 * a + 5 * b', '5 * a + 3 * b', '3 * a + 5 * b'],
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 3 (0 vở, 5 bút) — đáng ra 15 nghìn nhưng máy tính 25 nghìn!',
        'Tầng 2 (Khoanh vùng): Hệ số nhân với số bút `b` đang bị viết nhầm là 5.',
        'Tầng 3 (Cách sửa): Sửa dòng 2 thành `tien = 5 * a + 3 * b`.'
      ],
      reasons: [
        { text: 'Mỗi cây bút giá 3 nghìn nên tổng tiền phải là `5 * a + 3 * b`.', correct: true },
        { text: 'Đảo thành `3 * a + 5 * b` là đúng.', correct: false },
        { text: 'Cần nhân `5 * a * 3 * b`.', correct: false }
      ],
      why: 'Mỗi mặt hàng phải nhân đúng đơn giá tương ứng trước khi cộng tổng.'
    },

    {
      id: 'PY33', kind: 'Python', level: 'Dễ', vizType: 'compare_bars',
      title: 'Kiểm tra số chẵn in ngược 1 và 0',
      goal: 'Nếu n là số chẵn in 1, nếu n là số lẻ in 0',
      desc: 'Nhập số nguyên không âm n. In 1 nếu n chia hết cho 2, ngược lại in 0.',
      tests: [[4, 1, 'Ca lộ lỗi (chẵn)'], [5, 0, 'Ca lộ lỗi (lẻ)'], [0, 1, 'Ca biên (0 là chẵn)'], [11, 0, 'Lẻ lớn']],
      inputSpec: parseSingleInt(0, 500, 'Nhập số nguyên không âm n (0–500)'),
      oracle: (n) => (n % 2 === 0 ? 1 : 0),
      suspectLine: 1,
      lineNote: 'Kiểm tra điều kiện rẽ nhánh `if n % 2 ...` ở dòng 2.',
      prediction: {
        testIndex: 0,
        question: 'Với n = 4 (số chẵn), dòng `if n % 2 == 1: print(1)` sẽ in ra mấy?',
        choices: ['1 (chẵn)', '0 (bị đảo ngược chẵn/lẻ!)', '4'],
        correctChoice: 1,
        explain: '4 % 2 = 0 nên `0 == 1` là Sai → nhảy vào else và in 0!'
      },
      starterCode: 'n = int(input())\nif n % 2 == 1:\n    print(1)\nelse:\n    print(0)',
      solutionCode: 'n = int(input())\nif n % 2 == 0:\n    print(1)\nelse:\n    print(0)',
      guidedSlot: 1,
      guidedTemplate: (v) => `n = int(input())\nif n % 2 ${v}:\n    print(1)\nelse:\n    print(0)`,
      guidedOpts: ['== 1', '== 0', '> 1'],
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 1 (4) và Ca 3 (0) — cả hai số chẵn đều bị in 0!',
        'Tầng 2 (Khoanh vùng): Số chẵn chia 2 dư 0 (`n % 2 == 0`).',
        'Tầng 3 (Cách sửa): Sửa dòng 2 thành `if n % 2 == 0:`.'
      ],
      reasons: [
        { text: 'Số chẵn thỏa `n % 2 == 0` mới in 1; viết `== 1` là đang báo 1 cho số lẻ.', correct: true },
        { text: 'Số 0 không phải số chẵn.', correct: false },
        { text: 'Cần dùng `n % 2 > 1`.', correct: false }
      ],
      why: 'Điều kiện số chẵn là chia 2 dư 0 (`n % 2 == 0`), bao gồm cả số 0.'
    },

    {
      id: 'PY34', kind: 'Python', level: 'Dễ', vizType: 'bars',
      title: 'Bình phương số nguyên bị nhân 2',
      goal: 'In bình phương của n (n × n)',
      desc: 'Nhập số nguyên n. Tính và in bình phương n² = n × n.',
      tests: [[5, 25, 'Ca lộ lỗi'], [2, 4, 'Ca trùng hợp (2×2=2×2)'], [0, 0, 'Ca biên (0)'], [-3, 9, 'Số âm']],
      inputSpec: parseSingleInt(-200, 200, 'Nhập số nguyên n (−200 đến 200)'),
      oracle: (n) => n * n,
      suspectLine: 1,
      lineNote: 'Bình phương là lấy chính số đó nhân với chính nó (`n * n` hoặc `n ** 2`), không phải nhân 2!',
      prediction: {
        testIndex: 0,
        question: 'Với n = 5, dòng `bp = n * 2` sẽ in ra bao nhiêu?',
        choices: ['25', '10 (gấp đôi thay vì bình phương!)', '7'],
        correctChoice: 1,
        explain: '5 × 2 = 10 là gấp đôi, còn bình phương phải là 5 × 5 = 25.'
      },
      starterCode: 'n = int(input())\nbp = n * 2\nprint(bp)',
      solutionCode: 'n = int(input())\nbp = n * n\nprint(bp)',
      guidedSlot: 1,
      guidedTemplate: (v) => `n = int(input())\nbp = ${v}\nprint(bp)`,
      guidedOpts: ['n * 2', 'n * n', 'n + n'],
      hints: [
        'Tầng 1 (Quan sát): Ca 2 (n = 2) đúng tình cờ (2×2 = 4), nhưng Ca 1 (5) ra 10 và Ca 4 (−3) ra −6!',
        'Tầng 2 (Khoanh vùng): Bình phương là `n * n` (hoặc `n ** 2`), luôn không âm.',
        'Tầng 3 (Cách sửa): Sửa dòng 2 thành `bp = n * n`.'
      ],
      reasons: [
        { text: 'Bình phương của n là `n * n`; `n * 2` chỉ nhân đôi n.', correct: true },
        { text: 'Bình phương là `n + n`.', correct: false },
        { text: 'Số âm bình phương ra số âm.', correct: false }
      ],
      why: 'Lũy thừa bậc 2 là n × n (cả số âm nhân chính nó cũng ra số dương).'
    },

    {
      id: 'PY35', kind: 'Python', level: 'Trung bình', vizType: 'number_strip',
      vizConfig: { rule: 'odd', resultVar: 'tong' },
      title: 'Tổng các số lẻ lại đi đếm số lượng',
      goal: 'Tính tổng các số lẻ từ 1 đến n',
      desc: 'Nhập số nguyên không âm n. Cộng giá trị của tất cả các số lẻ i trong đoạn 1..n.',
      tests: [[5, 9, 'Ca lộ lỗi (1+3+5)'], [1, 1, 'Ca trùng hợp (1)'], [0, 0, 'Ca biên (0)'], [6, 9, 'n chẵn (1+3+5)']],
      inputSpec: parseSingleInt(0, 25, 'Nhập số nguyên n (0–25)'),
      oracle: (n) => { const k = Math.ceil(n / 2); return k * k; },
      suspectLine: 4,
      lineNote: 'Kiểm tra dòng cộng bên trong `if`: đang cộng `1` (đếm) hay cộng giá trị `i` (tính tổng)?',
      prediction: {
        testIndex: 0,
        question: 'Với n = 5 (các số lẻ 1, 3, 5), dòng `tong = tong + 1` in ra mấy?',
        choices: ['9 (1 + 3 + 5)', '3 (đếm có 3 số lẻ thay vì cộng chúng!)', '15'],
        correctChoice: 1,
        explain: 'Cộng 1 cho mỗi số lẻ chỉ đếm ra 3 số thay vì cộng 1 + 3 + 5 = 9.'
      },
      starterCode: 'n = int(input())\ntong = 0\nfor i in range(1, n + 1):\n    if i % 2 == 1:\n        tong = tong + 1\nprint(tong)',
      solutionCode: 'n = int(input())\ntong = 0\nfor i in range(1, n + 1):\n    if i % 2 == 1:\n        tong = tong + i\nprint(tong)',
      guidedSlot: 4,
      guidedTemplate: (v) => `n = int(input())\ntong = 0\nfor i in range(1, n + 1):\n    if i % 2 == 1:\n        tong = tong + ${v}\nprint(tong)`,
      guidedOpts: ['1', 'i', 'n'],
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 1 (n = 5) từng bước — khi i = 3 và i = 5, `tong` chỉ tăng thêm 1!',
        'Tầng 2 (Khoanh vùng): Đề yêu cầu TỔNG các số lẻ nên phải cộng `+ i`.',
        'Tầng 3 (Cách sửa): Sửa dòng 5 thành `        tong = tong + i`.'
      ],
      reasons: [
        { text: 'Tính tổng phải cộng giá trị `i` (`tong + i`); cộng `1` chỉ đếm số lượng số lẻ.', correct: true },
        { text: 'Phải cộng `tong + n`.', correct: false },
        { text: 'Điều kiện `i % 2 == 1` bị sai.', correct: false }
      ],
      why: 'Phân biệt rõ bài toán đếm (`+ 1`) và bài toán tính tổng (`+ i`).'
    },

    {
      id: 'PY36', kind: 'Python', level: 'Trung bình', vizType: 'candy_mod',
      vizConfig: { targetVar: 'hop', mode: 'ceil' },
      title: 'Số hộp xếp kẹo quên hộp cho kẹo dư',
      goal: 'Có a viên kẹo, mỗi hộp chứa tối đa b viên; in số hộp ít nhất cần dùng',
      desc: 'Nhập a ≥ 0, b > 0. Nếu chia còn dư kẹo thì vẫn cần thêm 1 hộp nữa để đựng số kẹo dư đó.',
      tests: [[[17, 5], 4, 'Ca lộ lỗi (dư 2 → 4 hộp)'], [[12, 4], 3, 'Chia hết (3 hộp)'], [[0, 4], 0, 'Ca biên (0 kẹo)'], [[1, 5], 1, 'Ca biên (1 viên)']],
      inputSpec: parseTwoInts(0, 500, 1, 50, 'Nhập số kẹo a (0–500) và sức chứa hộp b (1–50)'),
      oracle: ([a, b]) => Math.ceil(a / b),
      suspectLine: 1,
      lineNote: 'Phép chia làm tròn lên (ceiling division) với số nguyên không âm: `(a + b - 1) // b`.',
      prediction: {
        testIndex: 0,
        question: '17 viên kẹo, mỗi hộp đựng 5 viên: dòng `hop = a // b` tính ra mấy hộp?',
        choices: ['4 hộp (3 hộp đầy + 1 hộp 2 viên)', '3 hộp (bỏ rơi 2 viên kẹo dư!)', '5 hộp'],
        correctChoice: 1,
        explain: '17 // 5 = 3 hộp chỉ đựng được 15 viên, bỏ sót 2 viên kẹo còn dư.'
      },
      starterCode: 'a, b = map(int, input().split())\nhop = a // b\nprint(hop)',
      solutionCode: 'a, b = map(int, input().split())\nhop = (a + b - 1) // b\nprint(hop)',
      guidedSlot: 1,
      guidedTemplate: (v) => `a, b = map(int, input().split())\nhop = ${v}\nprint(hop)`,
      guidedOpts: ['a // b', '(a + b - 1) // b', 'a // b + 1'],
      hints: [
        'Tầng 1 (Quan sát): Ca 1 (17, 5) cần 4 hộp; nhưng nếu cộng cứng `+ 1` thì Ca 2 (12, 4) lại dư ra 4 hộp!',
        'Tầng 2 (Khoanh vùng): Công thức `(a + b - 1) // b` tự động cộng thêm 1 khi có dư và giữ nguyên khi chia hết (kể cả a = 0!).',
        'Tầng 3 (Cách sửa): Sửa dòng 2 thành `hop = (a + b - 1) // b` (hoặc dùng `if a % b > 0: hop += 1`).'
      ],
      reasons: [
        { text: 'Công thức `(a + b - 1) // b` làm tròn lên đúng cả khi chia hết (0, 12) lẫn khi còn dư (1, 17).', correct: true },
        { text: 'Chỉ cần viết `a // b + 1` là đúng mọi ca.', correct: false },
        { text: 'Phải dùng `a % b`.', correct: false }
      ],
      why: 'Chia làm tròn lên trong số nguyên dùng `(a + b - 1) // b` hoặc cộng thêm 1 nếu `a % b != 0`.'
    },

    {
      id: 'PY37', kind: 'Python', level: 'Trung bình', vizType: 'string_tape',
      vizConfig: { matchChars: 'a' },
      title: 'Cờ tìm chữ a bị xóa mất ở nhánh else',
      goal: 'In 1 nếu xâu s có chứa ít nhất một chữ \'a\' thường, ngược lại in 0',
      desc: 'Nhập xâu ASCII s. Chương trình dùng biến cờ `co = 0`, khi gặp chữ \'a\' thì bật `co = 1`, nhưng nhánh `else` lại xóa mất cờ về 0!',
      tests: [['ban', 1, 'Ca lộ lỗi (a ở giữa)'], ['hoa', 1, 'Ca trùng hợp (a ở cuối)'], ['tin', 0, 'Không có a'], ['an', 1, 'a ở đầu xâu']],
      inputSpec: parseAsciiText(24, false, 'Ví dụ: ban hoc'),
      oracle: (s) => (String(s).includes('a') ? 1 : 0),
      suspectLine: 5,
      lineNote: 'Khi đã thấy chữ \'a\' bật `co = 1`, nếu ký tự kế tiếp không phải \'a\' mà chạy `else: co = 0` thì dấu vết bị xóa sạch!',
      prediction: {
        testIndex: 0,
        question: 'Với xâu "ban" (chữ a nằm ở giữa, cuối là n), vì có `else: co = 0`, chương trình sẽ in mấy?',
        choices: ['1 (tìm thấy chữ a)', '0 (chữ n ở cuối xóa mất cờ về 0!)', '3'],
        correctChoice: 1,
        explain: 'Gặp a bật co = 1, nhưng sang chữ n lại rơi vào nhánh `else` nên co bị xóa về 0!'
      },
      starterCode: "s = input()\nco = 0\nfor c in s:\n    if c == 'a':\n        co = 1\n    else:\n        co = 0\nprint(co)",
      solutionCode: "s = input()\nco = 0\nfor c in s:\n    if c == 'a':\n        co = 1\nprint(co)",
      guidedSlot: 5,
      guidedTemplate: (v) => `s = input()\nco = 0\nfor c in s:\n    if c == 'a':\n        co = 1${v}\nprint(co)`,
      guidedOpts: ['\n    else:\n        co = 0', '', '\n    else:\n        co = 1'],
      hints: [
        'Tầng 1 (Quan sát): Chạy từng bước Ca 1 ("ban") — thấy `co` lên 1 ở chữ \'a\' rồi tụt về 0 ngay ở chữ \'n\'!',
        'Tầng 2 (Khoanh vùng): Biến cờ đã khởi tạo `co = 0` từ đầu, nên khi gặp ký tự khác \'a\' ta KHÔNG được đặt lại `co = 0`.',
        'Tầng 3 (Cách sửa): Xóa hai dòng `else:` và `co = 0` (dòng 6–7) đi.'
      ],
      reasons: [
        { text: 'Biến cờ đánh dấu "đã từng xuất hiện" không được gán lại về 0 ở nhánh `else`, vì ký tự sau sẽ xóa mất kết quả trước.', correct: true },
        { text: 'Phải đổi `else: co = 1`.', correct: false },
        { text: 'Phải khởi tạo `co = 1` từ đầu.', correct: false }
      ],
      why: 'Mẫu chuẩn của biến cờ (flag): khởi tạo `co = 0` trước vòng lặp và chỉ bật `co = 1` khi thỏa điều kiện, không có `else: co = 0`.'
    },

    {
      id: 'PY38', kind: 'Python', level: 'Trung bình', vizType: 'digits_split',
      vizConfig: { opLabel: 'Hàng trăm' },
      title: 'Tách chữ số hàng trăm chia thiếu 10',
      goal: 'In chữ số hàng trăm của số có 3 chữ số n (100–999)',
      desc: 'Nhập số nguyên n có 3 chữ số (100 đến 999). Tách và in chữ số hàng trăm (ví dụ 472 → 4).',
      tests: [[472, 4, 'Ca lộ lỗi'], [100, 1, 'Ca biên (100)'], [999, 9, 'Ca biên (999)'], [508, 5, 'Chữ số chục là 0']],
      inputSpec: parseSingleInt(100, 999, 'Nhập số có 3 chữ số n (100–999)'),
      oracle: (n) => Math.floor(n / 100),
      suspectLine: 1,
      lineNote: 'Để bỏ cả hàng đơn vị và hàng chục, cần chia nguyên cho 100 chứ không phải 10.',
      prediction: {
        testIndex: 0,
        question: 'Với n = 472, dòng `tram = n // 10` sẽ in ra số nào?',
        choices: ['4', '47 (mới bỏ hàng đơn vị!)', '72'],
        correctChoice: 1,
        explain: '472 // 10 = 47 (gồm cả hàng trăm và hàng chục); phải chia `472 // 100` mới ra 4.'
      },
      starterCode: 'n = int(input())\ntram = n // 10\nprint(tram)',
      solutionCode: 'n = int(input())\ntram = n // 100\nprint(tram)',
      guidedSlot: 1,
      guidedTemplate: (v) => `n = int(input())\ntram = n ${v}\nprint(tram)`,
      guidedOpts: ['// 10', '// 100', '% 100'],
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 1 (472) — kết quả ra 47 thay vì 4.',
        'Tầng 2 (Khoanh vùng): 472 chia 100 được thương 4, dư 72.',
        'Tầng 3 (Cách sửa): Sửa dòng 2 thành `tram = n // 100`.'
      ],
      reasons: [
        { text: 'Chữ số hàng trăm của số 3 chữ số là thương nguyên `n // 100`; `n // 10` vẫn giữ hàng chục.', correct: true },
        { text: 'Phải dùng `n % 100`.', correct: false },
        { text: 'Phải dùng `n % 10`.', correct: false }
      ],
      why: 'Giá trị vị trí hàng trăm là 100 nên tách hàng trăm dùng `n // 100`.'
    },

    {
      id: 'PY39', kind: 'Python', level: 'Nâng cao', vizType: 'number_strip',
      multiBug: true,
      vizConfig: { rule: 'mod6', resultVar: 'dem' },
      title: 'Đếm bội chung 2 và 3 sai cả cận lặp lẫn toán tử',
      goal: 'Đếm các số từ 1 đến n (gồm cả n) chia hết cho CẢ 2 VÀ 3',
      desc: 'Nhập số nguyên không âm n. Một số thỏa mãn khi đồng thời chia hết cho 2 và chia hết cho 3. Chương trình đang có HAI lỗi ở dòng 3 và dòng 4!',
      tests: [[6, 1, 'Bắt Lỗi 1 & 2 (số 6)'], [12, 2, 'Bắt Lỗi 1 & 2 (6, 12)'], [5, 0, 'Bắt Lỗi 2 (dưới 6)'], [18, 3, '6, 12, 18']],
      inputSpec: parseSingleInt(0, 30, 'Nhập số nguyên n (0–30)'),
      oracle: (n) => Math.floor(n / 6),
      suspectLine: 2, suspectLines: [2, 3],
      lineNote: 'Kiểm tra cả cận trên vòng lặp ở dòng 3 (`range(1, n)`) và phép nối logic `or`/`and` ở dòng 4!',
      prediction: {
        testIndex: 0,
        question: 'Nếu chỉ sửa `or` thành `and` ở dòng 4 mà quên sửa `range(1, n)` ở dòng 3, với n = 6 máy đếm ra mấy?',
        choices: ['1 số (số 6)', '0 số (vòng lặp dừng ở 5 nên bỏ sót chính số 6!)', '3 số'],
        correctChoice: 1,
        explain: 'Sửa `and` đúng điều kiện nhưng `range(1, 6)` chỉ duyệt 1..5 nên bỏ sót ngay số 6!'
      },
      starterCode: 'n = int(input())\ndem = 0\nfor i in range(1, n):\n    if i % 2 == 0 or i % 3 == 0:\n        dem = dem + 1\nprint(dem)',
      solutionCode: 'n = int(input())\ndem = 0\nfor i in range(1, n + 1):\n    if i % 2 == 0 and i % 3 == 0:\n        dem = dem + 1\nprint(dem)',
      guidedOpts: ['Mã gốc (2 lỗi)', 'Chỉ sửa Lỗi 1 (range n+1)', 'Chỉ sửa Lỗi 2 (dùng and)', 'Sửa đủ cả 2 lỗi'],
      bugs: [
        {
          id: 'A',
          label: 'Lỗi 1 · Vòng lặp bỏ sót chính n (Dòng 3)',
          line: 2,
          catchTests: [0, 1, 3],
          hint: 'Lỗi 1 ở dòng 3: `range(1, n)` dừng trước `n`, cần sửa thành `range(1, n + 1)` để xét cả số `n`.',
          applyFix: (code) => code.replace('range(1, n)', 'range(1, n + 1)'),
          detectFixed: (code) => !/range\s*\(\s*1\s*,\s*n\s*\)/.test(code)
        },
        {
          id: 'B',
          label: 'Lỗi 2 · Phép nối or thay vì and (Dòng 4)',
          line: 3,
          catchTests: [2],
          hint: 'Lỗi 2 ở dòng 4: "chia hết cho CẢ 2 VÀ 3" đòi hỏi toán tử `and` (`i % 2 == 0 and i % 3 == 0`), không phải `or`.',
          applyFix: (code) => code.replace(' or ', ' and '),
          detectFixed: (code, v) => Boolean(v && v.results[2] && v.results[2].pass) && !/\bor\b/.test(code)
        }
      ],
      hints: [
        'Tầng 1 (Lỗi 2 · Ca 3): Chạy n = 5 — không có bội chung 2 và 3 nào nhưng dòng 4 dùng `or` lại đếm ra 2, 3, 4!',
        'Tầng 2 (Lỗi 1 · Ca 1): Đổi sang `and` xong chạy n = 6 lại ra 0 vì dòng 3 dùng `range(1, n)` dừng ở 5!',
        'Tầng 3 (Kết hợp cả 2): Sửa dòng 3 thành `for i in range(1, n + 1):` VÀ dòng 4 thành `    if i % 2 == 0 and i % 3 == 0:`.'
      ],
      reasons: [
        { text: 'Phải sửa cả `range(1, n + 1)` (để xét đủ đến n) và phép nối `and` (đồng thời chia hết cho 2 và 3).', correct: true },
        { text: 'Chỉ cần đổi `or` thành `and` là đạt 4/4.', correct: false },
        { text: 'Chỉ cần sửa `range(1, n + 1)` là đạt 4/4.', correct: false }
      ],
      why: 'Đếm trên đoạn đóng [1, n] theo hai điều kiện đồng thời đòi hỏi cả cận `n + 1` lẫn toán tử logic `and`.'
    },

    {
      id: 'PY40', kind: 'Python', level: 'Nâng cao', vizType: 'bars',
      multiBug: true,
      title: 'Dãy Fibonacci sai cả số bước lặp lẫn trượt biến',
      goal: 'In số Fibonacci thứ n (F1 = 1, F2 = 1, F3 = 2, F4 = 3, F5 = 5, F6 = 8…)',
      desc: 'Nhập n (1 ≤ n ≤ 15). Tính số thứ n bằng hai biến trượt a, b. Chương trình hiện vướng HAI lỗi: cận trên vòng lặp ở dòng 4 và cập nhật biến `a` ở dòng 6!',
      tests: [[3, 2, 'Bắt Lỗi 1 (F3 = 2)'], [6, 8, 'Bắt Lỗi 2 (F6 = 8)'], [1, 1, 'Biên đầu (F1 = 1)'], [7, 13, 'F7 = 13']],
      inputSpec: parseSingleInt(1, 15, 'Nhập vị trí n (1–15)'),
      oracle: (n) => { let a = 1, b = 1; for (let i = 3; i <= n; i++) { const c = a + b; a = b; b = c; } return b; },
      suspectLine: 3, suspectLines: [3, 5],
      lineNote: 'Kiểm tra cả vòng lặp ở dòng 4 (`range(3, n)` không chạy khi n = 3!) và dòng 6 (`a = c` thay vì `a = b`)!',
      prediction: {
        testIndex: 0,
        question: 'Với n = 3 (F3 = 2), vì dòng 4 viết `range(3, n)` (rỗng khi n = 3!), máy sẽ in ra mấy?',
        choices: ['2 (F3 đúng)', '1 (vòng lặp không chạy lượt nào!)', '3'],
        correctChoice: 1,
        explain: 'range(3, 3) rỗng nên n = 3 vẫn in b = 1; chưa hết, dòng 6 viết `a = c` còn biến dãy thành 2, 4, 8, 16!'
      },
      starterCode: 'n = int(input())\na = 1\nb = 1\nfor i in range(3, n):\n    c = a + b\n    a = c\n    b = c\nprint(b)',
      solutionCode: 'n = int(input())\na = 1\nb = 1\nfor i in range(3, n + 1):\n    c = a + b\n    a = b\n    b = c\nprint(b)',
      guidedOpts: ['Mã gốc (2 lỗi)', 'Chỉ sửa Lỗi 1 (range 3..n+1)', 'Chỉ sửa Lỗi 2 (a = b)', 'Sửa đủ cả 2 lỗi'],
      bugs: [
        {
          id: 'A',
          label: 'Lỗi 1 · Vòng lặp thiếu bước thứ n (Dòng 4)',
          line: 3,
          catchTests: [0],
          hint: 'Lỗi 1 ở dòng 4: để tính đến F(n) (kể cả n = 3), vòng lặp phải là `for i in range(3, n + 1):`.',
          applyFix: (code) => code.replace('range(3, n)', 'range(3, n + 1)'),
          detectFixed: (code, v) => Boolean(v && v.results[0] && v.results[0].pass) && !/range\s*\(\s*3\s*,\s*n\s*\)/.test(code)
        },
        {
          id: 'B',
          label: 'Lỗi 2 · Cập nhật nhầm biến trượt a (Dòng 6)',
          line: 5,
          catchTests: [1, 3],
          hint: 'Lỗi 2 ở dòng 6: sau khi tính `c = a + b`, phải trượt `a = b` (không phải `a = c`) trước khi gán `b = c`.',
          applyFix: (code) => code.replace('    a = c', '    a = b'),
          detectFixed: (code) => !/\ba\s*=\s*c\b/.test(code)
        }
      ],
      hints: [
        'Tầng 1 (Lỗi 1 · Ca 1): Chạy n = 3 — F3 phải là 2 nhưng `range(3, 3)` rỗng khiến máy in 1!',
        'Tầng 2 (Lỗi 2 · Ca 2): Sửa `range(3, n + 1)` xong chạy n = 6 lại vọt lên 16 vì dòng 6 gán `a = c` làm hai số luôn bằng nhau!',
        'Tầng 3 (Kết hợp cả 2): Sửa dòng 4 thành `for i in range(3, n + 1):` VÀ dòng 6 thành `    a = b`.'
      ],
      reasons: [
        { text: 'Phải vừa đủ số lượt `range(3, n + 1)` vừa trượt đúng cặp `(a, b) ← (b, c)` bằng `a = b` rồi `b = c`.', correct: true },
        { text: 'Chỉ cần sửa `a = b` ở dòng 6 là đủ.', correct: false },
        { text: 'Chỉ cần sửa `range(3, n + 1)` ở dòng 4 là đủ.', correct: false }
      ],
      why: 'Thuật toán Fibonacci cần cả số lần trượt đúng (`n - 2` lượt từ 3 đến n) lẫn phép trượt chính xác `a = b; b = c`.'
    },

    /* ===================== LÔ 5 PYTHON (PY41–PY50: 4 Dễ · 4 Trung bình · 2 Nâng cao) ===================== */
    {
      id: 'PY41', kind: 'Python', level: 'Dễ', vizType: 'bars',
      title: 'Trung bình cộng thiếu dấu ngoặc',
      goal: 'In trung bình cộng (a + b) // 2 của hai số có tổng chẵn',
      desc: 'Nhập hai số nguyên a, b cùng tính chẵn lẻ (a + b chẵn). Tính và in trung bình cộng của chúng.',
      tests: [[[4, 6], 5, 'Ca lộ lỗi'], [[0, 8], 4, 'Ca biên (a = 0)'], [[10, 2], 6, 'a > b'], [[11, 15], 13, 'Hai số lẻ']],
      inputSpec: parseTwoInts(-500, 500, -500, 500, 'Nhập hai số nguyên có tổng chẵn', (a, b) => ((a + b) % 2 !== 0 ? 'Hãy nhập hai số có tổng chẵn (cùng chẵn hoặc cùng lẻ).' : null)),
      oracle: ([a, b]) => Math.floor((a + b) / 2),
      suspectLine: 1,
      lineNote: 'Phép chia `//` có độ ưu tiên cao hơn phép cộng `+`! Cần ngoặc quanh `a + b`.',
      prediction: {
        testIndex: 0,
        question: 'Với a = 4, b = 6, dòng `tb = a + b // 2` tính `4 + (6 // 2)` nên in ra mấy?',
        choices: ['5', '7 (chỉ chia đôi mỗi b vì thiếu ngoặc!)', '10'],
        correctChoice: 1,
        explain: 'Python tính `6 // 2 = 3` trước rồi mới cộng 4 → ra 7 thay vì (4 + 6) // 2 = 5.'
      },
      starterCode: 'a, b = map(int, input().split())\ntb = a + b // 2\nprint(tb)',
      solutionCode: 'a, b = map(int, input().split())\ntb = (a + b) // 2\nprint(tb)',
      guidedSlot: 1,
      guidedTemplate: (v) => `a, b = map(int, input().split())\ntb = ${v}\nprint(tb)`,
      guidedOpts: ['a + b // 2', '(a + b) // 2', 'a // 2 + b'],
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 1 (4 và 6) — máy ra 7, lớn hơn cả hai số 4 và 6!',
        'Tầng 2 (Khoanh vùng): Phép `//` thực hiện trước `+`, nên thiếu ngoặc làm chỉ có `b` bị chia 2.',
        'Tầng 3 (Cách sửa): Sửa dòng 2 thành `tb = (a + b) // 2`.'
      ],
      reasons: [
        { text: 'Phải bọc ngoặc `(a + b) // 2` để tính tổng trước khi chia đôi, vì `//` ưu tiên hơn `+`.', correct: true },
        { text: 'Viết `a // 2 + b` sẽ sửa được lỗi.', correct: false },
        { text: 'Cần đổi `//` thành `%`.', correct: false }
      ],
      why: 'Thứ tự ưu tiên phép toán: ngoặc `()` được tính trước phép nhân/chia và cộng/trừ.'
    },

    {
      id: 'PY42', kind: 'Python', level: 'Dễ', vizType: 'compare_bars',
      title: 'Khoảng cách trên trục số bị âm',
      goal: 'In khoảng cách không âm |a − b| giữa hai điểm a và b',
      desc: 'Nhập hai số nguyên a, b là tọa độ hai điểm trên trục số. In khoảng cách giữa chúng (luôn ≥ 0).',
      tests: [[[3, 10], 7, 'Ca lộ lỗi (a < b)'], [[9, 4], 5, 'a > b'], [[5, 5], 0, 'Ca biên (trùng nhau)'], [[-4, 2], 6, 'Qua gốc 0']],
      inputSpec: parseTwoInts(-500, 500, -500, 500, 'Nhập hai tọa độ a và b (−500 đến 500)'),
      oracle: ([a, b]) => Math.abs(a - b),
      suspectLine: 1,
      lineNote: 'Khoảng cách giữa hai điểm không bao giờ âm — dùng hàm `abs(...)`!',
      prediction: {
        testIndex: 0,
        question: 'Với a = 3, b = 10, dòng `kc = a - b` sẽ in ra mấy?',
        choices: ['7', '-7 (khoảng cách bị âm!)', '13'],
        correctChoice: 1,
        explain: 'Khi a < b, `a - b = -7` bị âm; khoảng cách thực tế là `abs(a - b) = 7`.'
      },
      starterCode: 'a, b = map(int, input().split())\nkc = a - b\nprint(kc)',
      solutionCode: 'a, b = map(int, input().split())\nkc = abs(a - b)\nprint(kc)',
      guidedSlot: 1,
      guidedTemplate: (v) => `a, b = map(int, input().split())\nkc = ${v}\nprint(kc)`,
      guidedOpts: ['a - b', 'abs(a - b)', 'b - a'],
      hints: [
        'Tầng 1 (Quan sát): Ca 2 (9, 4) ra 5 đúng, nhưng Ca 1 (3, 10) lại ra −7!',
        'Tầng 2 (Khoanh vùng): Nếu đổi thành `b - a` thì Ca 2 lại âm; phải lấy giá trị tuyệt đối `abs(a - b)`.',
        'Tầng 3 (Cách sửa): Sửa dòng 2 thành `kc = abs(a - b)`.'
      ],
      reasons: [
        { text: 'Hàm `abs(a - b)` luôn trả về khoảng cách không âm dù a lớn hơn hay nhỏ hơn b.', correct: true },
        { text: 'Đổi thành `b - a` là đủ.', correct: false },
        { text: 'Dùng `a + b` để ra khoảng cách.', correct: false }
      ],
      why: 'Khoảng cách trên trục số được định nghĩa là giá trị tuyệt đối |a − b|.'
    },

    {
      id: 'PY43', kind: 'Python', level: 'Dễ', vizType: 'clock_convert',
      vizConfig: { inVar: 't', inLabel: 'SỐ TUẦN (t)', outVar: 'tong', outLabel: 'TỔNG NGÀY', factor: '×7 + d' },
      title: 'Đổi tuần và ngày nhân nhầm biến',
      goal: 'Đổi t tuần và d ngày ra tổng số ngày (t × 7 + d)',
      desc: 'Nhập hai số nguyên không âm t (tuần) và d (ngày lẻ). Tính tổng số ngày.',
      tests: [[[2, 3], 17, 'Ca lộ lỗi'], [[0, 5], 5, 'Ca biên (0 tuần)'], [[1, 1], 8, 'Ca trùng hợp (1=1)'], [[4, 0], 28, '0 ngày lẻ']],
      inputSpec: parseTwoInts(0, 100, 0, 6, 'Nhập số tuần t (0–100) và ngày lẻ d (0–6)'),
      oracle: ([t, d]) => t * 7 + d,
      suspectLine: 1,
      lineNote: 'Mỗi TUẦN có 7 ngày nên phải nhân 7 với `t`, không phải với `d`!',
      prediction: {
        testIndex: 0,
        question: 'Với 2 tuần và 3 ngày, dòng `tong = t + d * 7` đang nhân 7 với 3 nên ra mấy?',
        choices: ['17 ngày', '23 ngày (nhân nhầm ngày lẻ với 7!)', '10 ngày'],
        correctChoice: 1,
        explain: '2 + 3 × 7 = 23 ngày, sai vì 2 tuần × 7 + 3 ngày = 17 ngày.'
      },
      starterCode: 't, d = map(int, input().split())\ntong = t + d * 7\nprint(tong)',
      solutionCode: 't, d = map(int, input().split())\ntong = t * 7 + d\nprint(tong)',
      guidedSlot: 1,
      guidedTemplate: (v) => `t, d = map(int, input().split())\ntong = ${v}\nprint(tong)`,
      guidedOpts: ['t + d * 7', 't * 7 + d', '(t + d) * 7'],
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 4 (4 tuần, 0 ngày) — đáng ra 28 ngày nhưng máy chỉ in 4!',
        'Tầng 2 (Khoanh vùng): Biến `t` là số tuần mới cần nhân với 7.',
        'Tầng 3 (Cách sửa): Sửa dòng 2 thành `tong = t * 7 + d`.'
      ],
      reasons: [
        { text: 'Mỗi tuần có 7 ngày nên cần `t * 7 + d`; viết `t + d * 7` đã nhân nhầm biến ngày lẻ.', correct: true },
        { text: 'Cần viết `(t + d) * 7`.', correct: false },
        { text: 'Cần cộng `t + d + 7`.', correct: false }
      ],
      why: 'Đổi t tuần thành 7t ngày rồi cộng thêm d ngày lẻ.'
    },

    {
      id: 'PY44', kind: 'Python', level: 'Dễ', vizType: 'bars',
      title: 'Kẹo còn lại quên nhân 2 viên mỗi bạn',
      goal: 'Có a viên kẹo, chia cho b bạn mỗi bạn 2 viên; in số kẹo còn lại (a − 2 × b)',
      desc: 'Nhập a, b không âm (biết a ≥ 2 × b). Mỗi bạn nhận 2 viên kẹo, hỏi còn lại bao nhiêu viên?',
      tests: [[[15, 4], 7, 'Ca lộ lỗi'], [[10, 0], 10, 'Ca biên (0 bạn)'], [[6, 3], 0, 'Ca biên (hết vừa đủ)'], [[20, 5], 10, 'Ca mở rộng']],
      inputSpec: parseTwoInts(0, 500, 0, 200, 'Nhập kẹo a và số bạn b (a ≥ 2 × b)', (a, b) => (a < 2 * b ? 'Số kẹo a phải lớn hơn hoặc bằng 2 × b.' : null)),
      oracle: ([a, b]) => a - 2 * b,
      suspectLine: 1,
      lineNote: 'Mỗi bạn nhận 2 viên nên tổng số kẹo đã phát đi là `2 * b`.',
      prediction: {
        testIndex: 0,
        question: 'Có 15 viên, chia 4 bạn (mỗi bạn 2 viên): dòng `con = a - b` in mấy viên?',
        choices: ['7 viên', '11 viên (mới trừ 1 viên mỗi bạn!)', '8 viên'],
        correctChoice: 1,
        explain: '15 − 4 = 11 vì chỉ mới trừ mỗi bạn 1 viên thay vì 2 viên (4 × 2 = 8 → còn 7).'
      },
      starterCode: 'a, b = map(int, input().split())\ncon = a - b\nprint(con)',
      solutionCode: 'a, b = map(int, input().split())\ncon = a - 2 * b\nprint(con)',
      guidedSlot: 1,
      guidedTemplate: (v) => `a, b = map(int, input().split())\ncon = ${v}\nprint(con)`,
      guidedOpts: ['a - b', 'a - 2 * b', '2 * a - b'],
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 3 (6 viên, 3 bạn) — chia vừa hết (còn 0) nhưng máy in 3!',
        'Tầng 2 (Khoanh vùng): Số kẹo đã cho đi là `2 * b`, không phải `b`.',
        'Tầng 3 (Cách sửa): Sửa dòng 2 thành `con = a - 2 * b`.'
      ],
      reasons: [
        { text: 'Phát b bạn mỗi bạn 2 viên hết `2 * b` viên nên còn lại `a - 2 * b`.', correct: true },
        { text: 'Phải viết `2 * a - b`.', correct: false },
        { text: 'Cần dùng `a // b`.', correct: false }
      ],
      why: 'Số còn lại = số ban đầu trừ tổng số đã phát (2 × b).'
    },

    {
      id: 'PY45', kind: 'Python', level: 'Trung bình', vizType: 'number_strip',
      vizConfig: { rule: 'divisor', resultVar: 'dem' },
      title: 'Đếm ước của n bỏ sót chính n',
      goal: 'Đếm tất cả các ước nguyên dương của n (từ 1 đến n)',
      desc: 'Nhập số nguyên dương n (1–50). Đếm xem có bao nhiêu số i (1 ≤ i ≤ n) mà n chia hết cho i.',
      tests: [[6, 4, 'Ca lộ lỗi (1,2,3,6)'], [1, 1, 'Ca biên (n = 1)'], [7, 2, 'Số nguyên tố (1,7)'], [12, 6, 'Ca mở rộng']],
      inputSpec: parseSingleInt(1, 50, 'Nhập số nguyên dương n (1–50)'),
      oracle: (n) => { let d = 0; for (let i = 1; i <= n; i++) if (n % i === 0) d++; return d; },
      suspectLine: 2,
      lineNote: 'Mọi số nguyên dương n đều chia hết cho chính nó! Kiểm tra cận trên của `range(...)`.',
      prediction: {
        testIndex: 0,
        question: 'Với n = 6 (các ước 1, 2, 3, 6), `range(1, n)` chỉ xét 1..5 nên đếm mấy ước?',
        choices: ['4 ước', '3 ước (bỏ sót ước 6!)', '2 ước'],
        correctChoice: 1,
        explain: 'range(1, 6) dừng ở 5 nên không bao giờ kiểm tra i = 6, thiếu đúng 1 ước.'
      },
      starterCode: 'n = int(input())\ndem = 0\nfor i in range(1, n):\n    if n % i == 0:\n        dem = dem + 1\nprint(dem)',
      solutionCode: 'n = int(input())\ndem = 0\nfor i in range(1, n + 1):\n    if n % i == 0:\n        dem = dem + 1\nprint(dem)',
      guidedSlot: 2,
      guidedTemplate: (v) => `n = int(input())\ndem = 0\nfor i in range(1, ${v}):\n    if n % i == 0:\n        dem = dem + 1\nprint(dem)`,
      guidedOpts: ['n', 'n + 1', 'n - 1'],
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 2 (n = 1) — số 1 có 1 ước là chính nó nhưng máy in 0!',
        'Tầng 2 (Khoanh vùng): `range(1, n)` không bao gồm `n`.',
        'Tầng 3 (Cách sửa): Sửa dòng 3 thành `for i in range(1, n + 1):`.'
      ],
      reasons: [
        { text: '`range(1, n + 1)` mới duyệt tới chính `n` (ước lớn nhất của n); `range(1, n)` luôn thiếu 1 ước.', correct: true },
        { text: 'Cần đổi thành `range(1, n - 1)`.', correct: false },
        { text: 'Điều kiện `n % i == 0` bị ngược.', correct: false }
      ],
      why: 'Mọi ước dương của n nằm trong đoạn [1, n], tương ứng `range(1, n + 1)`.'
    },

    {
      id: 'PY46', kind: 'Python', level: 'Trung bình', vizType: 'bars',
      title: 'Tổng số chẵn trên đoạn [a, b] cộng nhầm biến a',
      goal: 'Tính tổng các số CHẴN trong đoạn từ a đến b (gồm cả a và b)',
      desc: 'Nhập hai số nguyên a, b (0 ≤ a ≤ b ≤ 30). Duyệt từng số chẵn `i` từ a đến b, nhưng dòng cộng lại cộng nhầm biến đầu đoạn `a` thay vì biến chạy `i`!',
      tests: [[[2, 6], 12, 'Ca lộ lỗi (2+4+6)'], [[4, 4], 4, 'Ca trùng hợp (a = b chẵn)'], [[1, 5], 6, 'a lẻ (2+4)'], [[3, 8], 18, '4+6+8']],
      inputSpec: parseTwoInts(0, 30, 0, 30, 'Nhập a và b (0 ≤ a ≤ b ≤ 30)', (a, b) => (a > b ? 'Số đầu a phải nhỏ hơn hoặc bằng số cuối b.' : null)),
      oracle: ([a, b]) => { let s = 0; for (let i = a; i <= b; i++) if (i % 2 === 0) s += i; return s; },
      suspectLine: 4,
      lineNote: 'Trong vòng lặp `for i in range(a, b + 1):`, biến chạy là `i` chứ không phải hằng đầu đoạn `a`!',
      prediction: {
        testIndex: 0,
        question: 'Với đoạn [2, 6] (3 số chẵn 2, 4, 6), dòng `tong = tong + a` sẽ cộng 2 + 2 + 2 ra mấy?',
        choices: ['12 (2 + 4 + 6)', '6 (cộng lặp lại mỗi số a = 2!)', '18'],
        correctChoice: 1,
        explain: 'Biến `a` luôn giữ nguyên bằng 2 nên 3 lượt chỉ cộng `2 + 2 + 2 = 6` thay vì `2 + 4 + 6 = 12`!'
      },
      starterCode: 'a, b = map(int, input().split())\ntong = 0\nfor i in range(a, b + 1):\n    if i % 2 == 0:\n        tong = tong + a\nprint(tong)',
      solutionCode: 'a, b = map(int, input().split())\ntong = 0\nfor i in range(a, b + 1):\n    if i % 2 == 0:\n        tong = tong + i\nprint(tong)',
      guidedSlot: 4,
      guidedTemplate: (v) => `a, b = map(int, input().split())\ntong = 0\nfor i in range(a, b + 1):\n    if i % 2 == 0:\n        tong = tong + ${v}\nprint(tong)`,
      guidedOpts: ['a', 'i', 'b'],
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 1 (2 và 6) từng bước — khi i lên 4 rồi 6 nhưng `tong` vẫn chỉ cộng thêm 2!',
        'Tầng 2 (Khoanh vùng): Biến thay đổi qua từng bước lặp là `i`, còn `a` cố định ở đầu đoạn.',
        'Tầng 3 (Cách sửa): Sửa dòng 5 thành `        tong = tong + i`.'
      ],
      reasons: [
        { text: 'Phải cộng biến chạy `i` vào `tong`; cộng `a` khiến mọi số chẵn đều bị thay bằng đầu mút `a`.', correct: true },
        { text: 'Cần đổi thành `tong = tong + b`.', correct: false },
        { text: 'Vòng lặp bị dư `b + 1`.', correct: false }
      ],
      why: 'Luôn phân biệt biến đầu vào cố định (`a`, `b`) với biến chạy của vòng lặp (`i`).'
    },

    {
      id: 'PY47', kind: 'Python', level: 'Trung bình', vizType: 'bars',
      title: 'Tính lũy thừa a mũ b bị cộng nhầm',
      goal: 'Tính lũy thừa a^b (b ≥ 0) bằng vòng lặp nhân dồn',
      desc: 'Nhập hai số nguyên không âm a (1–10) và b (0–8). Tính a mũ b (quy ước a^0 = 1).',
      tests: [[[2, 3], 8, 'Ca lộ lỗi (2^3)'], [[5, 0], 1, 'Ca biên (mũ 0)'], [[3, 2], 9, '3^2'], [[2, 5], 32, 'Ca mở rộng']],
      inputSpec: parseTwoInts(1, 10, 0, 8, 'Nhập cơ số a (1–10) và số mũ b (0–8)'),
      oracle: ([a, b]) => a ** b,
      suspectLine: 3,
      lineNote: 'Lũy thừa là nhân `a` lặp lại `b` lần (`kq * a`), không phải cộng `kq + a`!',
      prediction: {
        testIndex: 0,
        question: 'Với 2^3, khởi tạo `kq = 1` rồi lặp 3 lần `kq = kq + a` sẽ ra mấy?',
        choices: ['8 (1×2×2×2)', '7 (1+2+2+2 — cộng nhầm!)', '6'],
        correctChoice: 1,
        explain: '1 + 2 + 2 + 2 = 7 thay vì 1 × 2 × 2 × 2 = 8.'
      },
      starterCode: 'a, b = map(int, input().split())\nkq = 1\nfor i in range(b):\n    kq = kq + a\nprint(kq)',
      solutionCode: 'a, b = map(int, input().split())\nkq = 1\nfor i in range(b):\n    kq = kq * a\nprint(kq)',
      guidedSlot: 3,
      guidedTemplate: (v) => `a, b = map(int, input().split())\nkq = 1\nfor i in range(b):\n    kq = kq ${v} a\nprint(kq)`,
      guidedOpts: ['+', '*', '-'],
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 1 (2 và 3) từng bước — kq tăng 1 → 3 → 5 → 7 thay vì 1 → 2 → 4 → 8.',
        'Tầng 2 (Khoanh vùng): Dòng 4 dùng dấu `+` thay vì dấu `*`.',
        'Tầng 3 (Cách sửa): Sửa dòng 4 thành `    kq = kq * a`.'
      ],
      reasons: [
        { text: 'Lũy thừa `a^b` là nhân `a` lặp lại `b` lần (`kq = kq * a`), không phải cộng.', correct: true },
        { text: 'Phải dùng phép trừ `-`.', correct: false },
        { text: 'Cần khởi tạo `kq = 0`.', correct: false }
      ],
      why: 'Với `kq = 1` và lặp b lần `kq = kq * a`, ta tính đúng a^b (kể cả b = 0 cho kết quả 1).'
    },

    {
      id: 'PY48', kind: 'Python', level: 'Trung bình', vizType: 'string_tape',
      vizConfig: { matchChars: '0123456789' },
      title: 'Đếm chữ số bỏ sót số 0 và số 9',
      goal: 'Đếm tất cả ký tự là chữ số từ \'0\' đến \'9\' trong xâu s',
      desc: 'Nhập xâu ký tự ASCII s (chữ cái, chữ số, khoảng trắng). Đếm xem có bao nhiêu chữ số (0..9).',
      tests: [['a09b', 2, 'Ca biên (chứa 0 và 9)'], ['lop 5A', 1, 'Chữ số giữa'], ['abc', 0, 'Ca biên (0 chữ số)'], ['2027', 4, 'Toàn chữ số']],
      inputSpec: parseAsciiText(24, true, 'Ví dụ: lop 5A 2027'),
      oracle: (s) => [...String(s)].filter((c) => c >= '0' && c <= '9').length,
      suspectLine: 3,
      lineNote: 'Kiểm tra hai dấu so sánh biên với `\'0\'` và `\'9\'` ở dòng `if`!',
      prediction: {
        testIndex: 0,
        question: 'Với xâu "a09b", điều kiện `\'0\' < c < \'9\'` sẽ đếm được mấy chữ số?',
        choices: ['2 chữ số (0 và 9)', '0 chữ số (bỏ sót cả 0 lẫn 9!)', '1 chữ số'],
        correctChoice: 1,
        explain: 'Dấu `<` nghiêm ngặt loại bỏ đúng hai mốc biên \'0\' và \'9\' nên chỉ đếm 1..8!'
      },
      starterCode: "s = input()\ndem = 0\nfor c in s:\n    if '0' < c < '9':\n        dem = dem + 1\nprint(dem)",
      solutionCode: "s = input()\ndem = 0\nfor c in s:\n    if '0' <= c <= '9':\n        dem = dem + 1\nprint(dem)",
      guidedSlot: 3,
      guidedTemplate: (v) => `s = input()\ndem = 0\nfor c in s:\n    if ${v}:\n        dem = dem + 1\nprint(dem)`,
      guidedOpts: ["'0' < c < '9'", "'0' <= c <= '9'", "'0' <= c < '9'"],
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 1 ("a09b") và Ca 4 ("2027") — chữ số 0 và 9 không bao giờ được đếm!',
        'Tầng 2 (Khoanh vùng): Cần dấu `<=` ở cả hai đầu để bao gồm cả `\'0\'` và `\'9\'`.',
        'Tầng 3 (Cách sửa): Sửa dòng 4 thành `    if \'0\' <= c <= \'9\':`.'
      ],
      reasons: [
        { text: 'Điều kiện `\'0\' <= c <= \'9\'` mới bao gồm cả hai chữ số biên 0 và 9.', correct: true },
        { text: 'Chỉ cần sửa một đầu `\'0\' <= c < \'9\'`.', correct: false },
        { text: 'Không thể so sánh ký tự bằng `<=`.', correct: false }
      ],
      why: 'Tập 10 chữ số từ 0 đến 9 phải kiểm tra đoạn đóng `\'0\' <= c <= \'9\'`.'
    },

    {
      id: 'PY49', kind: 'Python', level: 'Nâng cao', vizType: 'number_strip',
      multiBug: true,
      vizConfig: { rule: 'divisor', resultVar: 'tong' },
      title: 'Tổng các ước sai cả cận lặp lẫn biểu thức cộng',
      goal: 'Tính tổng tất cả các ước nguyên dương của n (từ 1 đến n, gồm cả chính n)',
      desc: 'Nhập số nguyên dương n (1–40). Cộng mọi ước dương `i` của n. Chương trình đang vướng HAI lỗi: dòng 3 bỏ sót chính `n` và dòng 5 chỉ cộng `1` thay vì `i`!',
      tests: [[1, 1, 'Bắt Lỗi 1 (ước của 1 là 1)'], [6, 12, 'Bắt Lỗi 1 & 2 (1+2+3+6)'], [4, 7, '1+2+4 = 7'], [10, 18, '1+2+5+10 = 18']],
      inputSpec: parseSingleInt(1, 40, 'Nhập số nguyên dương n (1–40)'),
      oracle: (n) => { let s = 0; for (let i = 1; i <= n; i++) if (n % i === 0) s += i; return s; },
      suspectLine: 2, suspectLines: [2, 4],
      lineNote: 'Kiểm tra cả cận trên vòng lặp ở dòng 3 (`range(1, n)`) và phép cộng vào `tong` ở dòng 5!',
      prediction: {
        testIndex: 1,
        question: 'Với n = 6 (các ước 1, 2, 3, 6), nếu chỉ sửa `tong = tong + i` mà quên `range(1, n + 1)`, máy in mấy?',
        choices: ['12 (1 + 2 + 3 + 6)', '6 (chỉ cộng 1 + 2 + 3 — bỏ sót ước 6!)', '4'],
        correctChoice: 1,
        explain: 'Sửa `+ i` giúp cộng đúng giá trị nhưng `range(1, 6)` dừng ở 5 nên thiếu chính ước `n = 6`!'
      },
      starterCode: 'n = int(input())\ntong = 0\nfor i in range(1, n):\n    if n % i == 0:\n        tong = tong + 1\nprint(tong)',
      solutionCode: 'n = int(input())\ntong = 0\nfor i in range(1, n + 1):\n    if n % i == 0:\n        tong = tong + i\nprint(tong)',
      guidedOpts: ['Mã gốc (2 lỗi)', 'Chỉ sửa Lỗi 1 (range n+1)', 'Chỉ sửa Lỗi 2 (tong + i)', 'Sửa đủ cả 2 lỗi'],
      bugs: [
        {
          id: 'A',
          label: 'Lỗi 1 · Bỏ sót chính ước n (Dòng 3)',
          line: 2,
          catchTests: [0],
          hint: 'Lỗi 1 ở dòng 3: mọi số n đều chia hết cho chính nó, nên phải duyệt `range(1, n + 1)` thay vì `range(1, n)`.',
          applyFix: (code) => code.replace('range(1, n)', 'range(1, n + 1)'),
          detectFixed: (code, v) => Boolean(v && v.results[0] && v.results[0].pass) && !/range\s*\(\s*1\s*,\s*n\s*\)/.test(code)
        },
        {
          id: 'B',
          label: 'Lỗi 2 · Đếm +1 thay vì cộng giá trị ước i (Dòng 5)',
          line: 4,
          catchTests: [1, 3],
          hint: 'Lỗi 2 ở dòng 5: tính TỔNG ước phải cộng `i` (`tong = tong + i`), không cộng `1` (chỉ đếm số ước).',
          applyFix: (code) => code.replace('tong = tong + 1', 'tong = tong + i'),
          detectFixed: (code) => !/tong\s*=\s*tong\s*\+\s*1\b/.test(code) && !/tong\s*\+=\s*1\b/.test(code)
        }
      ],
      hints: [
        'Tầng 1 (Lỗi 1 · Ca 1): Chạy n = 1 — ước của 1 là 1 nhưng `range(1, 1)` rỗng nên máy in 0!',
        'Tầng 2 (Lỗi 2 · Ca 2): Sửa `range(1, n + 1)` xong chạy n = 6 lại chỉ ra 4 (số lượng ước) thay vì 12 vì dòng 5 đang cộng `+ 1`!',
        'Tầng 3 (Kết hợp cả 2): Sửa dòng 3 thành `for i in range(1, n + 1):` VÀ dòng 5 thành `        tong = tong + i`.'
      ],
      reasons: [
        { text: 'Phải vừa duyệt đủ tới `n` (`range(1, n + 1)`) vừa cộng đúng giá trị ước `i` (`tong + i`).', correct: true },
        { text: 'Chỉ cần sửa `tong = tong + i` là đủ.', correct: false },
        { text: 'Chỉ cần sửa `range(1, n + 1)` là đủ.', correct: false }
      ],
      why: 'Tổng ước dương cần cả miền duyệt đóng [1, n] lẫn phép cộng dồn giá trị ước `i`.'
    },

    {
      id: 'PY50', kind: 'Python', level: 'Nâng cao', vizType: 'number_strip',
      multiBug: true,
      vizConfig: { rule: 'mod2or5not10', resultVar: 'tong' },
      title: 'Tổng số chia hết 2 hoặc 5 (trừ bội 10) sai cả hai dòng',
      goal: 'Tính TỔNG các số 1..n chia hết cho 2 hoặc 5 nhưng KHÔNG chia hết cho 10',
      desc: 'Nhập số nguyên không âm n (0–40). Cộng giá trị các số i (1..n) thỏa (i chia hết 2 hoặc 5) VÀ không chia hết 10. Đang có HAI lỗi thật!',
      tests: [[5, 11, 'Bắt Lỗi 2 (2+4+5 = 11)'], [10, 25, 'Bắt Lỗi 1 (loại 10 → 25)'], [12, 37, '25 + 12 = 37'], [1, 0, 'Ca biên (0)']],
      inputSpec: parseSingleInt(0, 40, 'Nhập số nguyên n (0–40)'),
      oracle: (n) => { let s = 0; for (let i = 1; i <= n; i++) if ((i % 2 === 0 || i % 5 === 0) && i % 10 !== 0) s += i; return s; },
      suspectLine: 3, suspectLines: [3, 4],
      lineNote: 'Kiểm tra cả điều kiện loại bội 10 có ngoặc ở dòng 4 VÀ phép cộng giá trị `i` (thay vì `1`) ở dòng 5!',
      prediction: {
        testIndex: 1,
        question: 'Với n = 10, nếu chỉ sửa dòng 5 thành `tong = tong + i` mà quên loại số 10 ở dòng 4, tổng sẽ bị cộng thừa số 10 thành mấy?',
        choices: ['25 (2+4+5+6+8)', '35 (25 + 10 — quên loại bội 10!)', '6'],
        correctChoice: 1,
        explain: 'Sửa `+ i` giúp Ca 1 (n = 5) đúng bằng 11, nhưng tới n = 10 vẫn cộng nhầm số 10 thành 35 thay vì 25!'
      },
      starterCode: 'n = int(input())\ntong = 0\nfor i in range(1, n + 1):\n    if i % 2 == 0 or i % 5 == 0:\n        tong = tong + 1\nprint(tong)',
      solutionCode: 'n = int(input())\ntong = 0\nfor i in range(1, n + 1):\n    if (i % 2 == 0 or i % 5 == 0) and i % 10 != 0:\n        tong = tong + i\nprint(tong)',
      guidedOpts: ['Mã gốc (2 lỗi)', 'Chỉ sửa Lỗi 1 (loại bội 10)', 'Chỉ sửa Lỗi 2 (tong + i)', 'Sửa đủ cả 2 lỗi'],
      bugs: [
        {
          id: 'A',
          label: 'Lỗi 1 · Điều kiện loại bội 10 và dấu ngoặc (Dòng 4)',
          line: 3,
          catchTests: [1, 2],
          hint: 'Lỗi 1 ở dòng 4: cần bọc ngoặc quanh phần `or` rồi nối `and i % 10 != 0`: `if (i % 2 == 0 or i % 5 == 0) and i % 10 != 0:`.',
          applyFix: (code) => code.replace('if i % 2 == 0 or i % 5 == 0:', 'if (i % 2 == 0 or i % 5 == 0) and i % 10 != 0:'),
          detectFixed: (code) => /%\s*10/.test(code) && /\band\b/.test(code)
        },
        {
          id: 'B',
          label: 'Lỗi 2 · Cộng giá trị i thay vì đếm +1 (Dòng 5)',
          line: 4,
          catchTests: [0],
          hint: 'Lỗi 2 ở dòng 5: bài yêu cầu tính TỔNG nên phải cộng `i` (`tong = tong + i`), không phải `+ 1`.',
          applyFix: (code) => code.replace('tong = tong + 1', 'tong = tong + i'),
          detectFixed: (code, v) => Boolean(v && v.results[0] && v.results[0].pass) && !/tong\s*=\s*tong\s*\+\s*1\b/.test(code)
        }
      ],
      hints: [
        'Tầng 1 (Lỗi 2 · Ca 1): Chạy n = 5 (các số thỏa là 2, 4, 5 → tổng 11) — dòng 5 cộng `+ 1` nên chỉ ra 3!',
        'Tầng 2 (Lỗi 1 · Ca 2): Sửa `tong = tong + i` xong chạy n = 10 lại ra 35 (dư số 10!) vì dòng 4 chưa loại bội 10.',
        'Tầng 3 (Kết hợp cả 2): Sửa dòng 4 thành `    if (i % 2 == 0 or i % 5 == 0) and i % 10 != 0:` VÀ dòng 5 thành `        tong = tong + i`.'
      ],
      reasons: [
        { text: 'Phải vừa bọc ngoặc loại bội 10 (`(i % 2 == 0 or i % 5 == 0) and i % 10 != 0`) vừa cộng giá trị `i` vào `tong`.', correct: true },
        { text: 'Chỉ cần sửa `tong = tong + i` là đủ.', correct: false },
        { text: 'Viết `i % 2 == 0 or i % 5 == 0 and i % 10 != 0` không cần ngoặc là đúng (sai vì `and` ưu tiên hơn `or`!).', correct: false }
      ],
      why: 'Bài chốt hạ kết hợp cả thứ tự ưu tiên logic (`(A or B) and C`) lẫn phân biệt tính tổng (`+ i`) với đếm (`+ 1`).'
    }
  ];

  global.ThtLab = global.ThtLab || {};
  if (Array.isArray(global.ThtLab.Cases)) {
    global.ThtLab.Cases.push(...PYTHON_EXTRA);
  }
  global.ThtLab.PythonExtraCases = PYTHON_EXTRA;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = PYTHON_EXTRA;
  }
})(typeof window !== 'undefined' ? window : globalThis);
