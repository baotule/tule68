/*
 * Xưởng Gỡ Lỗi · Giai đoạn 2 — 40 hồ sơ Scratch mới (SC11–SC50).
 * Chia 4 lô (Lô 2: SC11–20, Lô 3: SC21–30, Lô 4: SC31–40, Lô 5: SC41–50).
 * Mỗi lô đúng 4 Dễ · 4 Trung bình · 2 Nâng cao; tổng cộng 16 Dễ · 16 Trung bình · 8 Nâng cao.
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
        if (!/^-?\d+$/.test(s)) return { ok: false, error: 'Hãy nhập đúng một số nguyên (không nhập chữ hay ký tự lạ).' };
        const n = parseInt(s, 10);
        if (n < min || n > max) return { ok: false, error: `Số phải nằm trong khoảng từ ${min} đến ${max}.` };
        return { ok: true, value: n };
      }
    };
  }

  const SCRATCH_EXTRA = [
    /* ===================== LÔ 2 SCRATCH (SC11–SC20: 4 Dễ · 4 Trung bình · 2 Nâng cao) ===================== */
    {
      id: 'SC11', kind: 'Scratch', level: 'Dễ', vizType: 'robot_ray',
      title: 'Robot lùi nhầm chiều',
      goal: 'Đưa robot từ ô n lùi về trái 3 ô (n − 3)',
      desc: 'Robot đang đứng tại ô x = n. Khi bấm nút, robot phải lùi về bên trái đúng 3 ô.',
      tests: [[5, 2, 'Ca lộ lỗi'], [3, 0, 'Ca biên (về 0)'], [0, -3, 'Ca âm'], [9, 6, 'Ca mở rộng']],
      inputSpec: parseSingleInt(-1, 12, 'Nhập vị trí ban đầu n (−1 đến 12)'),
      oracle: (n) => n - 3,
      suspectBlockId: 'b3', suspectLine: 2,
      lineNote: 'Đi sang trái trên trục x nghĩa là thay đổi x một lượng âm.',
      prediction: {
        testIndex: 0,
        question: 'Đang ở ô 5, chương trình ĐANG LỖI sẽ đưa robot tới ô nào?',
        choices: ['Ô 2 (lùi trái 3)', 'Ô 8 (tiến phải nhầm!)', 'Ô 4 (lùi 1)'],
        correctChoice: 1,
        explain: 'Khối đang thay đổi x một lượng +3 nên robot đi sang phải tới 5 + 3 = 8 thay vì lùi về 2.'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm nút' },
        { id: 'b2', type: 'set', var: 'x', expr: { input: 'n' }, note: 'Đặt robot ở vị trí n' },
        { id: 'b3', type: 'change', var: 'x', delta: 3, note: 'Di chuyển robot' },
        { id: 'b4', type: 'say', var: 'x' }
      ],
      palette: [
        { label: 'Thay đổi x một lượng 3', block: { type: 'change', var: 'x', delta: 3 }, tag: 'Khối ban đầu' },
        { label: 'Thay đổi x một lượng -3', block: { type: 'change', var: 'x', delta: -3 }, tag: 'Linh kiện' },
        { label: 'Thay đổi x một lượng -1', block: { type: 'change', var: 'x', delta: -1 }, tag: 'Linh kiện' }
      ],
      guidedValues: [3, -3, -1], guidedField: 'delta',
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 1 (n = 5) và xem robot chạy sang phải tới ô 8.',
        'Tầng 2 (Khoanh vùng): Lùi về bên trái thì tọa độ x phải giảm đi 3.',
        'Tầng 3 (Cách sửa): Chọn khối #3 và đổi thành "Thay đổi x một lượng -3".'
      ],
      reasons: [
        { text: 'Lùi sang trái 3 ô phải cộng lượng âm −3; cộng +3 làm robot đi ngược sang phải.', correct: true },
        { text: 'Phải đặt x ban đầu thành 0 thay vì n.', correct: false },
        { text: 'Chỉ cần lùi −1 ô là đủ.', correct: false }
      ],
      why: 'Trên trục số, lùi sang trái 3 ô tương ứng với thay đổi x một lượng −3.'
    },

    {
      id: 'SC12', kind: 'Scratch', level: 'Dễ', vizType: 'lamp',
      vizConfig: { varName: 'nhiệt', lampVar: 'đèn', threshold: 37, max: 42, label: 'Nhiệt độ (°C)', onText: 'Đèn CẢNH BÁO (1) — Nóng', offText: 'Đèn BÌNH THƯỜNG (0)' },
      title: 'Nhiệt kế báo nóng bỏ mốc',
      goal: 'Nhiệt độ từ 37°C trở lên bật cảnh báo (1), thấp hơn tắt (0)',
      desc: 'Cảm biến đo nhiệt độ n. Đúng 37°C cũng phải bật đèn cảnh báo (1).',
      tests: [[37, 1, 'Ca biên (37)'], [36, 0, 'Dưới ngưỡng'], [39, 1, 'Trên ngưỡng'], [25, 0, 'Mát mẻ']],
      inputSpec: parseSingleInt(0, 45, 'Nhập nhiệt độ n (0–45°C)'),
      oracle: (n) => (n >= 37 ? 1 : 0),
      suspectBlockId: 'b3', suspectLine: 2,
      lineNote: 'Kiểm tra phép so sánh với mốc 37 trong khối "Nếu ...".',
      prediction: {
        testIndex: 0,
        question: 'Khi nhiệt độ đúng 37°C, điều kiện `nhiệt > 37` sẽ bật đèn số mấy?',
        choices: ['1 (cảnh báo)', '0 (bỏ sót mốc 37!)', '37'],
        correctChoice: 1,
        explain: '37 không lớn hơn 37 nên điều kiện Sai, đèn bị tắt (0) dù đã chạm mốc 37°C.'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set', var: 'nhiệt', expr: { input: 'n' }, note: 'Đọc nhiệt độ' },
        {
          id: 'b3', type: 'if_else', left: { var: 'nhiệt' }, op: '>', right: 37,
          body: [{ id: 'b4', type: 'set', var: 'đèn', expr: 1, note: 'Bật đèn cảnh báo (1)' }],
          elseBody: [{ id: 'b5', type: 'set', var: 'đèn', expr: 0, note: 'Tắt đèn (0)' }]
        },
        { id: 'b6', type: 'say', var: 'đèn' }
      ],
      palette: [
        { label: 'Nếu nhiệt > 37', block: { type: 'if_else', left: { var: 'nhiệt' }, op: '>', right: 37 }, tag: 'Khối ban đầu' },
        { label: 'Nếu nhiệt < 37', block: { type: 'if_else', left: { var: 'nhiệt' }, op: '<', right: 37 }, tag: 'Linh kiện' },
        { label: 'Nếu nhiệt ≥ 37', block: { type: 'if_else', left: { var: 'nhiệt' }, op: '≥', right: 37 }, tag: 'Linh kiện' }
      ],
      guidedValues: ['>', '<', '≥'], guidedField: 'op',
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 1 (n = 37) và xem điều kiện báo Đúng hay Sai.',
        'Tầng 2 (Khoanh vùng): "Từ 37 trở lên" bao gồm cả bằng 37, còn dấu ">" loại mất 37.',
        'Tầng 3 (Cách sửa): Chọn khối #3 và thay bằng "Nếu nhiệt ≥ 37".'
      ],
      reasons: [
        { text: 'Phép "≥ 37" nhận cả mốc đúng 37°C; dấu ">" bỏ sót đúng ca biên này.', correct: true },
        { text: 'Cần đổi phép so sánh thành "< 37".', correct: false },
        { text: 'Phải gán đèn bằng 37 thay vì 1.', correct: false }
      ],
      why: 'Mốc "từ 37 trở lên" phải dùng phép so sánh lớn hơn hoặc bằng (≥).'
    },

    {
      id: 'SC13', kind: 'Scratch', level: 'Dễ', vizType: 'stars',
      vizConfig: { varName: 'táo', unit: 'quả táo' },
      title: 'Giỏ táo quên 2 quả sẵn',
      goal: 'Tính tổng số táo: 2 quả có sẵn + n quả nhặt thêm',
      desc: 'Trong giỏ đã có sẵn 2 quả táo. Robot đi n lượt, mỗi lượt nhặt thêm 1 quả vào giỏ.',
      tests: [[3, 5, 'Ca lộ lỗi'], [0, 2, 'Ca biên (0 lượt)'], [1, 3, '1 lượt'], [6, 8, 'Ca mở rộng']],
      inputSpec: parseSingleInt(0, 10, 'Nhập số lượt nhặt n (0–10)'),
      oracle: (n) => 2 + n,
      suspectBlockId: 'b2', suspectLine: 1,
      lineNote: 'Kiểm tra giá trị ban đầu của biến "táo" khi giỏ đã có sẵn 2 quả.',
      prediction: {
        testIndex: 0,
        question: 'Với n = 3 lượt, khởi tạo `táo = 0` sẽ đếm ra mấy quả?',
        choices: ['5 quả', '3 quả (quên 2 quả có sẵn!)', '6 quả'],
        correctChoice: 1,
        explain: 'Bắt đầu từ 0 rồi cộng 3 lần 1 chỉ ra 3, thiếu 2 quả táo đã có trong giỏ.'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set', var: 'táo', expr: 0, note: 'Số táo ban đầu trong giỏ' },
        {
          id: 'b3', type: 'repeat', times: { input: 'n' }, counterVar: 'lượt',
          body: [{ id: 'b4', type: 'change', var: 'táo', delta: 1, note: 'Nhặt thêm 1 quả' }]
        },
        { id: 'b5', type: 'say', var: 'táo' }
      ],
      palette: [
        { label: 'Đặt táo thành 0', block: { type: 'set', var: 'táo', expr: 0 }, tag: 'Khối ban đầu' },
        { label: 'Đặt táo thành 2', block: { type: 'set', var: 'táo', expr: 2 }, tag: 'Linh kiện' },
        { label: 'Đặt táo thành 1', block: { type: 'set', var: 'táo', expr: 1 }, tag: 'Linh kiện' }
      ],
      guidedValues: [0, 2, 1], guidedField: 'expr',
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 2 (n = 0) — chưa nhặt thêm quả nào nhưng giỏ phải có sẵn 2 quả.',
        'Tầng 2 (Khoanh vùng): Biến "táo" đang bị đặt khởi đầu bằng 0 thay vì 2.',
        'Tầng 3 (Cách sửa): Chọn khối #2 và thay bằng "Đặt táo thành 2".'
      ],
      reasons: [
        { text: 'Giỏ đã có sẵn 2 quả nên phải khởi tạo táo = 2 trước khi lặp cộng thêm n quả.', correct: true },
        { text: 'Mỗi lượt phải nhặt 2 quả táo.', correct: false },
        { text: 'Vòng lặp bị thiếu 2 lượt.', correct: false }
      ],
      why: 'Giá trị khởi tạo phải phản ánh đúng số lượng ban đầu có sẵn (2 quả) trước khi cộng dồn.'
    },

    {
      id: 'SC14', kind: 'Scratch', level: 'Dễ', vizType: 'clock',
      vizConfig: { varName: 'giây', unit: 'giây' },
      title: 'Đồng hồ đếm ngược bị cộng',
      goal: 'Giảm thời gian đi 5 giây (n − 5)',
      desc: 'Đồng hồ đang hiển thị n giây. Khi bấm nút Tua lùi, thời gian phải giảm đi đúng 5 giây.',
      tests: [[12, 7, 'Ca lộ lỗi'], [5, 0, 'Ca biên (về 0)'], [20, 15, 'Ca mở rộng'], [8, 3, 'Ca nhỏ']],
      inputSpec: parseSingleInt(5, 60, 'Nhập số giây n (5–60)'),
      oracle: (n) => n - 5,
      suspectBlockId: 'b3', suspectLine: 2,
      lineNote: 'Giảm thời gian đi 5 giây nghĩa là cộng lượng âm −5.',
      prediction: {
        testIndex: 0,
        question: 'Đang ở 12 giây, khối đang lỗi cộng +5 sẽ làm đồng hồ hiện mấy giây?',
        choices: ['7 giây', '17 giây (tăng ngược!)', '5 giây'],
        correctChoice: 1,
        explain: 'Thay đổi +5 làm thời gian tăng thành 12 + 5 = 17 giây thay vì giảm còn 7 giây.'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm nút' },
        { id: 'b2', type: 'set', var: 'giây', expr: { input: 'n' }, note: 'Nạp thời gian ban đầu' },
        { id: 'b3', type: 'change', var: 'giây', delta: 5, note: 'Cập nhật thời gian' },
        { id: 'b4', type: 'say', var: 'giây' }
      ],
      palette: [
        { label: 'Thay đổi giây một lượng 5', block: { type: 'change', var: 'giây', delta: 5 }, tag: 'Khối ban đầu' },
        { label: 'Thay đổi giây một lượng -5', block: { type: 'change', var: 'giây', delta: -5 }, tag: 'Linh kiện' },
        { label: 'Thay đổi giây một lượng -1', block: { type: 'change', var: 'giây', delta: -1 }, tag: 'Linh kiện' }
      ],
      guidedValues: [5, -5, -1], guidedField: 'delta',
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 2 (n = 5) — cần giảm về 0 nhưng đồng hồ nhảy lên 10!',
        'Tầng 2 (Khoanh vùng): Lượng thay đổi đang là số dương (+5) thay vì số âm (−5).',
        'Tầng 3 (Cách sửa): Chọn khối #3 và thay bằng "Thay đổi giây một lượng -5".'
      ],
      reasons: [
        { text: 'Đếm ngược 5 giây cần thay đổi một lượng −5; dùng +5 khiến thời gian tăng thêm.', correct: true },
        { text: 'Cần đặt giây thành 5.', correct: false },
        { text: 'Chỉ cần trừ 1 giây.', correct: false }
      ],
      why: 'Để giảm giá trị biến trong Scratch, ta dùng khối Thay đổi với số âm (−5).'
    },

    {
      id: 'SC15', kind: 'Scratch', level: 'Trung bình', vizType: 'robot_compass',
      title: 'Robot đi lên trục y dương',
      goal: 'Đi n ô lên trên theo trục y dương (Nói y = n)',
      desc: 'Robot ở gốc (0, 0) đang quay mặt sang phải (hướng 90°). Cần xoay để hướng lên trên (0°) rồi đi n ô.',
      tests: [[3, 3, 'Ca lộ lỗi'], [1, 1, 'Ca nhỏ'], [4, 4, 'Ca mở rộng'], [0, 0, 'Ca biên (0)']],
      inputSpec: parseSingleInt(0, 6, 'Nhập số bước n (0–6)'),
      oracle: (n) => n,
      suspectBlockId: 'b3', suspectLine: 2,
      lineNote: 'Đang hướng 90° (sang phải): cộng thêm 90° sẽ thành 180° (đi xuống), trừ 90° mới về 0° (đi lên).',
      prediction: {
        testIndex: 0,
        question: 'Đang hướng 90°, nếu quay thêm +90° thì robot đi 3 ô tới tọa độ y nào?',
        choices: ['y = +3 (lên trên)', 'y = -3 (đi xuống dưới!)', 'y = 0'],
        correctChoice: 1,
        explain: '90° + 90° = 180° (hướng xuống dưới), nên đi 3 ô sẽ xuống y = −3.'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set_pose', x: 0, y: 0, dir: 90, note: 'Robot ở (0, 0), hướng 90° (phải)' },
        { id: 'b3', type: 'turn', angle: 90 },
        { id: 'b4', type: 'move', steps: { input: 'n' } },
        { id: 'b5', type: 'say', var: 'y' }
      ],
      palette: [
        { label: 'Quay 90 độ', block: { type: 'turn', angle: 90 }, tag: 'Khối ban đầu' },
        { label: 'Quay -90 độ', block: { type: 'turn', angle: -90 }, tag: 'Linh kiện' },
        { label: 'Quay 180 độ', block: { type: 'turn', angle: 180 }, tag: 'Linh kiện' }
      ],
      guidedValues: [90, -90, 180], guidedField: 'angle',
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 1 và nhìn hướng mũi tên trên la bàn từ 90° xoay sang 180° (xuống).',
        'Tầng 2 (Khoanh vùng): Muốn từ 90° về 0° (lên trên), ta phải quay ngược chiều kim đồng hồ −90°.',
        'Tầng 3 (Cách sửa): Chọn khối #3 và thay bằng "Quay -90 độ".'
      ],
      reasons: [
        { text: 'Từ 90° quay −90° về đúng 0° (lên trục y dương); quay +90° thành 180° đi xuống y âm.', correct: true },
        { text: 'Quay 180° sẽ giúp robot đi lên trên.', correct: false },
        { text: 'Robot cần đọc tọa độ x thay vì y.', correct: false }
      ],
      why: '90° − 90° = 0° hướng thẳng lên trục y dương nên sau n bước, y tăng đúng n.'
    },

    {
      id: 'SC16', kind: 'Scratch', level: 'Trung bình', vizType: 'lamp',
      vizConfig: { varName: 'nhiệt', lampVar: 'đèn', rangeLow: 18, rangeHigh: 26, max: 40, label: 'Nhiệt độ nhà kính (°C)', onText: 'Đèn XANH (1) — Dễ chịu 18–26°C', offText: 'Đèn ĐỎ (0) — Ngoài vùng chuẩn' },
      title: 'Nhà kính sai phép nối điều kiện',
      goal: 'Bật đèn xanh (1) chỉ khi nhiệt độ từ 18°C đến 26°C (18 ≤ nhiệt ≤ 26)',
      desc: 'Cảm biến nhà kính phải kiểm tra đồng thời hai đầu: không thấp hơn 18°C VÀ không cao hơn 26°C.',
      tests: [[10, 0, 'Quá lạnh (lộ lỗi)'], [22, 1, 'Trong vùng chuẩn'], [35, 0, 'Quá nóng (lộ lỗi)'], [18, 1, 'Biên dưới (18)']],
      inputSpec: parseSingleInt(0, 40, 'Nhập nhiệt độ n (0–40°C)'),
      oracle: (n) => (n >= 18 && n <= 26 ? 1 : 0),
      suspectBlockId: 'b3', suspectLine: 2,
      lineNote: 'So sánh phép nối "và" (cần cả hai vế đúng) với "hoặc" (chỉ cần một vế đúng).',
      prediction: {
        testIndex: 0,
        question: 'Khi nhiệt độ chỉ có 10°C, điều kiện đang dùng "hoặc" (`nhiệt ≥ 18 hoặc nhiệt ≤ 26`) cho ra mấy?',
        choices: ['0 (ngoài vùng chuẩn)', '1 (vẫn bật xanh vì 10 ≤ 26 đúng!)', '18'],
        correctChoice: 1,
        explain: 'Với phép "hoặc", chỉ cần 10 ≤ 26 đúng là cả điều kiện đã Đúng, khiến mọi nhiệt độ đều bật đèn xanh!'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set', var: 'nhiệt', expr: { input: 'n' }, note: 'Đọc nhiệt độ nhà kính' },
        {
          id: 'b3', type: 'if_else', logic: 'hoặc',
          condA: { left: { var: 'nhiệt' }, op: '≥', right: 18 },
          condB: { left: { var: 'nhiệt' }, op: '≤', right: 26 },
          body: [{ id: 'b4', type: 'set', var: 'đèn', expr: 1, note: 'Bật đèn xanh (1)' }],
          elseBody: [{ id: 'b5', type: 'set', var: 'đèn', expr: 0, note: 'Bật đèn đỏ (0)' }]
        },
        { id: 'b6', type: 'say', var: 'đèn' }
      ],
      palette: [
        {
          label: 'Nếu nhiệt ≥ 18 hoặc nhiệt ≤ 26',
          block: { type: 'if_else', logic: 'hoặc', condA: { left: { var: 'nhiệt' }, op: '≥', right: 18 }, condB: { left: { var: 'nhiệt' }, op: '≤', right: 26 } },
          tag: 'Khối ban đầu'
        },
        {
          label: 'Nếu nhiệt ≥ 18 và nhiệt ≤ 26',
          block: { type: 'if_else', logic: 'và', condA: { left: { var: 'nhiệt' }, op: '≥', right: 18 }, condB: { left: { var: 'nhiệt' }, op: '≤', right: 26 } },
          tag: 'Linh kiện'
        },
        {
          label: 'Nếu nhiệt > 18 và nhiệt < 26',
          block: { type: 'if_else', logic: 'và', condA: { left: { var: 'nhiệt' }, op: '>', right: 18 }, condB: { left: { var: 'nhiệt' }, op: '<', right: 26 } },
          tag: 'Linh kiện'
        }
      ],
      guidedBlocks: [
        { type: 'if_else', logic: 'hoặc', condA: { left: { var: 'nhiệt' }, op: '≥', right: 18 }, condB: { left: { var: 'nhiệt' }, op: '≤', right: 26 } },
        { type: 'if_else', logic: 'và', condA: { left: { var: 'nhiệt' }, op: '≥', right: 18 }, condB: { left: { var: 'nhiệt' }, op: '≤', right: 26 } },
        { type: 'if_else', logic: 'và', condA: { left: { var: 'nhiệt' }, op: '>', right: 18 }, condB: { left: { var: 'nhiệt' }, op: '<', right: 26 } }
      ],
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 1 (10°C) và Ca 3 (35°C) — cả hai đều báo đèn xanh (1)!',
        'Tầng 2 (Khoanh vùng): Muốn nằm trong đoạn [18, 26], nhiệt độ phải thỏa ĐỒNG THỜI cả hai vế (phép "và").',
        'Tầng 3 (Cách sửa): Chọn khối #3 và thay bằng "Nếu nhiệt ≥ 18 và nhiệt ≤ 26".'
      ],
      reasons: [
        { text: 'Nằm trong đoạn [18, 26] phải thỏa đồng thời hai vế bằng phép "và", không phải "hoặc".', correct: true },
        { text: 'Dùng ">" và "<" mới đúng cho đoạn từ 18 đến 26.', correct: false },
        { text: 'Cần hoán đổi nhánh đèn = 1 và đèn = 0.', correct: false }
      ],
      why: 'Phép "và" yêu cầu nhiệt độ đồng thời ≥ 18 và ≤ 26; phép "hoặc" khiến mọi số thực đều đúng ít nhất một vế.'
    },

    {
      id: 'SC17', kind: 'Scratch', level: 'Trung bình', vizType: 'door',
      vizConfig: { varName: 'tuổi', doorVar: 'vé', threshold: 12, label: 'TUỔI KHÁCH', ruleText: 'Dưới 12 tuổi (< 12): vé thiếu nhi (1)' },
      title: 'Vé thiếu nhi bị đảo dấu',
      goal: 'Tuổi nhỏ hơn 12: vé thiếu nhi (1), từ 12 trở lên: vé thường (0)',
      desc: 'Rạp chiếu phim áp dụng vé thiếu nhi (1) cho các bạn dưới 12 tuổi (không gồm 12).',
      tests: [[10, 1, 'Ca lộ lỗi'], [12, 0, 'Ca biên (12 tuổi)'], [15, 0, 'Trên ngưỡng'], [6, 1, 'Khách nhỏ']],
      inputSpec: parseSingleInt(1, 30, 'Nhập tuổi n (1–30)'),
      oracle: (n) => (n < 12 ? 1 : 0),
      initialEnv: (n) => ({ 'tuổi': n }),
      suspectBlockId: 'b3', suspectLine: 2,
      lineNote: 'Kiểm tra chiều dấu so sánh tại khối "Nếu tuổi ... 12".',
      prediction: {
        testIndex: 0,
        question: 'Bạn 10 tuổi, điều kiện đang lỗi `tuổi > 12` sẽ cấp vé số mấy?',
        choices: ['1 (vé thiếu nhi)', '0 (vé thường — bị ngược!)', '12'],
        correctChoice: 1,
        explain: '10 > 12 là Sai nên khối đặt vé = 1 bị bỏ qua; ngược lại người 15 tuổi lại nhận vé thiếu nhi!'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set', var: 'vé', expr: 0, note: 'Mặc định vé thường (0)' },
        {
          id: 'b3', type: 'if', left: { var: 'tuổi' }, op: '>', right: 12,
          body: [{ id: 'b4', type: 'set', var: 'vé', expr: 1, note: 'Cấp vé thiếu nhi (1)' }]
        },
        { id: 'b5', type: 'say', var: 'vé' }
      ],
      palette: [
        { label: 'Nếu tuổi > 12', block: { type: 'if', left: { var: 'tuổi' }, op: '>', right: 12 }, tag: 'Khối ban đầu' },
        { label: 'Nếu tuổi < 12', block: { type: 'if', left: { var: 'tuổi' }, op: '<', right: 12 }, tag: 'Linh kiện' },
        { label: 'Nếu tuổi ≤ 12', block: { type: 'if', left: { var: 'tuổi' }, op: '≤', right: 12 }, tag: 'Linh kiện' }
      ],
      guidedValues: ['>', '<', '≤'], guidedField: 'op',
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 1 (10 tuổi) và Ca 2 (12 tuổi) để kiểm tra vé nào được cấp.',
        'Tầng 2 (Khoanh vùng): "Dưới 12 tuổi" là nhỏ hơn hẳn 12 (< 12), không bao gồm 12.',
        'Tầng 3 (Cách sửa): Chọn khối #3 và thay bằng "Nếu tuổi < 12".'
      ],
      reasons: [
        { text: 'Điều kiện "dưới 12 tuổi" là `tuổi < 12` (không gồm 12); dấu `>` đang làm ngược hoàn toàn.', correct: true },
        { text: 'Phải dùng `tuổi ≤ 12` mới đúng.', correct: false },
        { text: 'Phải mặc định vé = 1 ngay từ đầu.', correct: false }
      ],
      why: 'Dưới 12 tuổi là nhỏ hơn nghiêm ngặt (< 12), loại mốc 12 và các tuổi lớn hơn.'
    },

    {
      id: 'SC18', kind: 'Scratch', level: 'Trung bình', vizType: 'robot_ray',
      title: 'Robot nhảy tiến 4 lùi 2 bị lệch',
      goal: 'Sau n lượt (tiến 4, lùi 2), robot ở đúng ô 2 × n',
      desc: 'Mỗi lượt robot nhảy tiến sang phải 4 ô rồi lùi lại 2 ô để tiến ròng 2 ô mỗi lượt.',
      tests: [[3, 6, 'Ca lộ lỗi'], [1, 2, '1 lượt'], [0, 0, 'Ca biên (0)'], [4, 8, 'Ca mở rộng']],
      inputSpec: parseSingleInt(0, 6, 'Nhập số lượt n (0–6)'),
      oracle: (n) => n * 2,
      suspectBlockId: 'b5', suspectLine: 4,
      lineNote: 'Kiểm tra bước lùi thứ hai trong vòng lặp: +4 cộng bao nhiêu thì thành +2?',
      prediction: {
        testIndex: 0,
        question: 'Với n = 3 lượt, bước lùi đang là −1 sẽ đưa robot tới ô nào?',
        choices: ['Ô 6 (mỗi lượt +2)', 'Ô 9 (mỗi lượt +3 — quá đích!)', 'Ô 12'],
        correctChoice: 1,
        explain: 'Mỗi lượt robot đi +4 rồi −1 = +3 ô, nên sau 3 lượt tới ô 9 thay vì ô 6.'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set', var: 'x', expr: 0, note: 'Robot ở gốc 0' },
        {
          id: 'b3', type: 'repeat', times: { input: 'n' }, counterVar: 'lượt',
          body: [
            { id: 'b4', type: 'change', var: 'x', delta: 4, note: 'Nhảy tiến 4 ô' },
            { id: 'b5', type: 'change', var: 'x', delta: -1, note: 'Bước lùi lại' }
          ]
        },
        { id: 'b6', type: 'say', var: 'x' }
      ],
      palette: [
        { label: 'Thay đổi x một lượng -1', block: { type: 'change', var: 'x', delta: -1 }, tag: 'Khối ban đầu' },
        { label: 'Thay đổi x một lượng -2', block: { type: 'change', var: 'x', delta: -2 }, tag: 'Linh kiện' },
        { label: 'Thay đổi x một lượng -3', block: { type: 'change', var: 'x', delta: -3 }, tag: 'Linh kiện' }
      ],
      guidedValues: [-1, -2, -3], guidedField: 'delta',
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 2 (n = 1) — sau 1 lượt robot ở ô 3 thay vì ô 2.',
        'Tầng 2 (Khoanh vùng): Tiến 4 ô mà chỉ lùi 1 ô thì còn dư 3 ô; muốn ròng 2 ô phải lùi 2 ô.',
        'Tầng 3 (Cách sửa): Chọn khối #5 và thay bằng "Thay đổi x một lượng -2".'
      ],
      reasons: [
        { text: 'Tiến +4 rồi lùi −2 tạo bước ròng +2 mỗi lượt; lùi −1 khiến mỗi lượt tiến tới +3.', correct: true },
        { text: 'Phải lùi −3 để đi chậm hơn.', correct: false },
        { text: 'Vòng lặp bị thừa một lượt.', correct: false }
      ],
      why: 'Mỗi lượt tiến 4 và lùi 2 cho tổng dịch chuyển +2, nên sau n lượt robot dừng đúng 2n.'
    },

    {
      id: 'SC19', kind: 'Scratch', level: 'Nâng cao', vizType: 'lamp',
      multiBug: true,
      vizConfig: { varName: 'nhiệt', lampVar: 'mức', rangeLow: 20, rangeHigh: 30, max: 40, threeLevel: true, label: 'Phân loại 3 mức (°C)', onText: 'Mức 1 (20–30°C) · Chuẩn', offText: 'Mức 0 (<20°C) / Mức 2 (>30°C)' },
      title: 'Cảm biến 3 mức lệch cả hai biên',
      goal: 'Phân loại nhiệt độ: < 20°C → mức 0; từ 20°C đến 30°C → mức 1; > 30°C → mức 2',
      desc: 'Trạm thời tiết chia nhiệt độ thành 3 mức không chồng lấn. Chương trình đang vướng HAI lỗi ở hai khối điều kiện khác nhau!',
      tests: [[20, 1, 'Bắt Lỗi 1 (biên 20)'], [30, 1, 'Bắt Lỗi 2 (biên 30)'], [15, 0, 'Vùng lạnh'], [35, 2, 'Vùng nóng']],
      inputSpec: parseSingleInt(0, 45, 'Nhập nhiệt độ n (0–45°C)'),
      oracle: (n) => (n < 20 ? 0 : n <= 30 ? 1 : 2),
      suspectBlockId: 'b4', suspectBlockIds: ['b4', 'b6'], suspectLine: 3,
      lineNote: 'Kiểm tra cả hai khối điều kiện: ranh giới 20 ở khối #4 và ranh giới 30 ở khối #6.',
      prediction: {
        testIndex: 1,
        question: 'Với nhiệt độ đúng 30°C, chương trình ĐANG LỖI sẽ ra mức mấy (dù 30°C phải là mức 1)?',
        choices: ['Mức 0', 'Mức 1 (đúng)', 'Mức 2 (khối thứ hai ghi đè nhầm biên 30!)'],
        correctChoice: 2,
        explain: 'Ở 30°C, khối #4 đặt mức = 1 nhưng khối #6 lại kiểm tra ≥ 30 nên ghi đè mất thành mức 2!'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set', var: 'nhiệt', expr: { input: 'n' }, note: 'Đọc nhiệt độ' },
        { id: 'b3', type: 'set', var: 'mức', expr: 0, note: 'Mặc định mức 0 (< 20°C)' },
        {
          id: 'b4', type: 'if', logic: 'và',
          condA: { left: { var: 'nhiệt' }, op: '>', right: 20 },
          condB: { left: { var: 'nhiệt' }, op: '≤', right: 30 },
          body: [{ id: 'b5', type: 'set', var: 'mức', expr: 1, note: 'Đặt mức chuẩn (1)' }]
        },
        {
          id: 'b6', type: 'if', left: { var: 'nhiệt' }, op: '≥', right: 30,
          body: [{ id: 'b7', type: 'set', var: 'mức', expr: 2, note: 'Đặt mức nóng (2)' }]
        },
        { id: 'b8', type: 'say', var: 'mức' }
      ],
      palette: [
        {
          label: 'Nếu nhiệt > 20 và nhiệt ≤ 30',
          block: { type: 'if', logic: 'và', condA: { left: { var: 'nhiệt' }, op: '>', right: 20 }, condB: { left: { var: 'nhiệt' }, op: '≤', right: 30 } },
          tag: 'Khối ban đầu'
        },
        {
          label: 'Nếu nhiệt ≥ 20 và nhiệt ≤ 30',
          block: { type: 'if', logic: 'và', condA: { left: { var: 'nhiệt' }, op: '≥', right: 20 }, condB: { left: { var: 'nhiệt' }, op: '≤', right: 30 } },
          tag: 'Linh kiện'
        },
        { label: 'Nếu nhiệt ≥ 30', block: { type: 'if', left: { var: 'nhiệt' }, op: '≥', right: 30 }, tag: 'Khối ban đầu' },
        { label: 'Nếu nhiệt > 30', block: { type: 'if', left: { var: 'nhiệt' }, op: '>', right: 30 }, tag: 'Linh kiện' }
      ],
      bugs: [
        {
          id: 'A',
          label: 'Lỗi 1 · Biên dưới 20°C (Khối #4)',
          blockId: 'b4',
          catchTests: [0],
          hint: 'Lỗi 1 ở khối #4: "từ 20°C đến 30°C" phải gồm cả 20, cần đổi `nhiệt > 20` thành `nhiệt ≥ 20`.',
          fixBlock: { type: 'if', logic: 'và', condA: { left: { var: 'nhiệt' }, op: '≥', right: 20 }, condB: { left: { var: 'nhiệt' }, op: '≤', right: 30 } }
        },
        {
          id: 'B',
          label: 'Lỗi 2 · Biên trên 30°C bị ghi đè (Khối #6)',
          blockId: 'b6',
          catchTests: [1],
          hint: 'Lỗi 2 ở khối #6: mức 2 chỉ dành cho `nhiệt > 30`; dùng `≥ 30` làm mức 1 tại 30°C bị ghi đè thành 2.',
          fixBlock: { type: 'if', left: { var: 'nhiệt' }, op: '>', right: 30 }
        }
      ],
      hints: [
        'Tầng 1 (Lỗi 1 · Ca 1): Chạy n = 20 — nhiệt độ 20°C bị bỏ sót ở khối #4 vì đang dùng `>` thay vì `≥`.',
        'Tầng 2 (Lỗi 2 · Ca 2): Chạy n = 30 — khối #6 dùng `≥ 30` nên ghi đè mất mức 1 thành mức 2!',
        'Tầng 3 (Kết hợp cả 2): Sửa khối #4 thành "Nếu nhiệt ≥ 20 và nhiệt ≤ 30" VÀ sửa khối #6 thành "Nếu nhiệt > 30".'
      ],
      reasons: [
        { text: 'Phải sửa cả hai biên: khối #4 nhận mốc 20 (`≥ 20`) và khối #6 chỉ bật mức 2 khi vượt hẳn 30 (`> 30`).', correct: true },
        { text: 'Chỉ cần đổi khối #4 thành `≥ 20` là đủ cho cả 4 ca.', correct: false },
        { text: 'Phải đặt mặc định mức = 1 ngay từ đầu.', correct: false }
      ],
      why: 'Khi phân chia 3 miền liên tiếp, hai đầu mút [20, 30] phải khớp kín (≥ 20 và ≤ 30) và miền tiếp theo bắt đầu sau 30 (> 30) để không ghi đè nhau.'
    },

    {
      id: 'SC20', kind: 'Scratch', level: 'Nâng cao', vizType: 'robot_compass',
      multiBug: true,
      vizConfig: { mode: 'L_path', goalX: 2, showGoalFromInput: true },
      title: 'Robot đi chữ L sai bước và góc rẽ',
      goal: 'Đi thẳng lên n ô (y = n), rẽ phải sang Đông (+x) đi 2 ô (x = 2), rồi nói tổng x + y = n + 2',
      desc: 'Robot xuất phát tại (0, 0) hướng 0°. Em hãy tìm và sửa CẢ HAI lỗi: bước đi mỗi lượt ở chặng 1 và hướng rẽ ở ngã tư!',
      tests: [[0, 2, 'Bắt Lỗi 2 (n=0)'], [3, 5, 'Lệch cả 2 lỗi'], [1, 3, 'Bắt Lỗi 1 & 2'], [4, 6, 'Ca bù trừ (4)']],
      inputSpec: parseSingleInt(0, 6, 'Nhập độ dài chặng lên n (0–6)'),
      oracle: (n) => n + 2,
      suspectBlockId: 'b4', suspectBlockIds: ['b4', 'b5'], suspectLine: 3,
      lineNote: 'Hai lỗi nằm ở hai chặng riêng: khối #4 (bước đi lên trong vòng lặp) và khối #5 (góc rẽ sang Đông).',
      prediction: {
        testIndex: 0,
        question: 'Khi n = 0 (bỏ qua vòng lặp chặng 1), robot rẽ -90° đi 2 ô sẽ báo x + y bằng mấy?',
        choices: ['2 (rẽ phải +x)', '-2 (rẽ nhầm sang trái -x!)', '0'],
        correctChoice: 1,
        explain: 'Ở n = 0, vòng lặp không chạy nên lỗi rẽ trái (-90° sang x = -2) lộ rõ ngay lập tức!'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set_pose', x: 0, y: 0, dir: 0, note: 'Xuất phát (0, 0), hướng lên 0°' },
        {
          id: 'b3', type: 'repeat', times: { input: 'n' }, counterVar: 'lượt',
          body: [{ id: 'b4', type: 'move', steps: 2 }]
        },
        { id: 'b5', type: 'turn', angle: -90 },
        { id: 'b6', type: 'move', steps: 2 },
        { id: 'b7', type: 'set', var: 'tổng', expr: { op: '+', left: { var: 'x' }, right: { var: 'y' } }, note: 'Cộng hai tọa độ x + y' },
        { id: 'b8', type: 'say', var: 'tổng' }
      ],
      palette: [
        { label: 'Di chuyển 2 ô', block: { type: 'move', steps: 2 }, tag: 'Khối ban đầu' },
        { label: 'Di chuyển 1 ô', block: { type: 'move', steps: 1 }, tag: 'Linh kiện' },
        { label: 'Quay -90 độ', block: { type: 'turn', angle: -90 }, tag: 'Khối ban đầu' },
        { label: 'Quay 90 độ', block: { type: 'turn', angle: 90 }, tag: 'Linh kiện' }
      ],
      bugs: [
        {
          id: 'A',
          label: 'Lỗi 1 · Bước đi chặng lên (Khối #4)',
          blockId: 'b4',
          catchTests: [1, 2, 3],
          hint: 'Lỗi 1 ở khối #4: lặp n lần để lên đúng n ô thì mỗi lượt chỉ đi 1 ô (`Di chuyển 1 ô`), không phải 2 ô.',
          fixBlock: { type: 'move', steps: 1 }
        },
        {
          id: 'B',
          label: 'Lỗi 2 · Góc rẽ sang Đông (Khối #5)',
          blockId: 'b5',
          catchTests: [0, 1, 2],
          hint: 'Lỗi 2 ở khối #5: từ hướng 0° muốn rẽ phải sang Đông (+x) phải `Quay 90 độ`, không phải `-90 độ`.',
          fixBlock: { type: 'turn', angle: 90 }
        }
      ],
      hints: [
        'Tầng 1 (Lỗi 2 · Ca 1): Chạy n = 0 — dù không chạy vòng lặp, robot vẫn đi sang x = -2 vì khối #5 quay -90°.',
        'Tầng 2 (Lỗi 1 · Ca 2): Nếu chỉ sửa góc quay 90°, Ca 2 (n = 3) lại ra y = 6, tổng = 8 vì khối #4 đi tới 2 ô/lượt!',
        'Tầng 3 (Kết hợp cả 2): Sửa khối #4 thành "Di chuyển 1 ô" VÀ sửa khối #5 thành "Quay 90 độ".'
      ],
      reasons: [
        { text: 'Phải sửa đủ cả bước đi chặng 1 (1 ô/lượt để y = n) và góc rẽ phải (+90° để x = +2); ở n = 4 hai lỗi cũ tình cờ bù trừ nhau.', correct: true },
        { text: 'Chỉ cần đổi góc quay thành 90° là đủ.', correct: false },
        { text: 'Phải đổi chặng 2 thành Di chuyển 1 ô.', correct: false }
      ],
      why: 'Ở n = 4, hai lỗi (y = 8 và x = -2) tình cờ bù trừ ra 6, nhưng thử ca biên n = 0 và n = 3 sẽ tách rõ từng lỗi cần sửa.'
    },

    /* ===================== LÔ 3 SCRATCH (SC21–SC30: 4 Dễ · 4 Trung bình · 2 Nâng cao) ===================== */
    {
      id: 'SC21', kind: 'Scratch', level: 'Dễ', vizType: 'candies',
      vizConfig: { varName: 'bánh', iterVar: 'hộp', perItem: 4, itemLabel: 'hộp bánh (4 cái/hộp)', unit: 'cái bánh' },
      title: 'Hộp bánh quy cộng thiếu',
      goal: 'Tính tổng bánh quy trong n hộp, mỗi hộp 4 cái',
      desc: 'Lớp mua n hộp bánh quy, mỗi hộp có đúng 4 cái bánh. Hãy sửa lượng cộng mỗi lượt.',
      tests: [[3, 12, 'Ca lộ lỗi'], [1, 4, '1 hộp'], [0, 0, 'Ca biên (0)'], [5, 20, 'Ca mở rộng']],
      inputSpec: parseSingleInt(0, 10, 'Nhập số hộp bánh n (0–10)'),
      oracle: (n) => n * 4,
      suspectBlockId: 'b4', suspectLine: 3,
      lineNote: 'Mỗi hộp có 4 cái bánh, kiểm tra khối cộng bánh trong vòng lặp.',
      prediction: {
        testIndex: 0,
        question: 'Với 3 hộp (mỗi hộp 4 cái), khối đang cộng +2 mỗi hộp sẽ tính ra mấy cái?',
        choices: ['12 cái', '6 cái (thiếu một nửa!)', '4 cái'],
        correctChoice: 1,
        explain: 'Cộng 2 qua 3 hộp chỉ ra 3 × 2 = 6 cái thay vì 12 cái.'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set', var: 'bánh', expr: 0, note: 'Ban đầu 0 cái bánh' },
        {
          id: 'b3', type: 'repeat', times: { input: 'n' }, counterVar: 'hộp',
          body: [{ id: 'b4', type: 'change', var: 'bánh', delta: 2, note: 'Cộng bánh từ hộp' }]
        },
        { id: 'b5', type: 'say', var: 'bánh' }
      ],
      palette: [
        { label: 'Thay đổi bánh một lượng 2', block: { type: 'change', var: 'bánh', delta: 2 }, tag: 'Khối ban đầu' },
        { label: 'Thay đổi bánh một lượng 4', block: { type: 'change', var: 'bánh', delta: 4 }, tag: 'Linh kiện' },
        { label: 'Thay đổi bánh một lượng 3', block: { type: 'change', var: 'bánh', delta: 3 }, tag: 'Linh kiện' }
      ],
      guidedValues: [2, 4, 3], guidedField: 'delta',
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 2 (1 hộp) — 1 hộp phải có 4 cái nhưng máy chỉ đếm 2.',
        'Tầng 2 (Khoanh vùng): Lượng cộng mỗi lượt trong vòng lặp đang là 2 thay vì 4.',
        'Tầng 3 (Cách sửa): Chọn khối #4 và thay bằng "Thay đổi bánh một lượng 4".'
      ],
      reasons: [
        { text: 'Mỗi hộp có 4 cái nên mỗi lượt lặp cần cộng thêm 4 vào biến bánh.', correct: true },
        { text: 'Cần đặt bánh ban đầu thành 4.', correct: false },
        { text: 'Cần đổi thành cộng 3 cái.', correct: false }
      ],
      why: 'Lặp n lần, mỗi lần cộng 4 cho tổng đúng n × 4 cái bánh.'
    },

    {
      id: 'SC22', kind: 'Scratch', level: 'Dễ', vizType: 'door',
      vizConfig: { varName: 'cao', doorVar: 'cổng', threshold: 120, label: 'CHIỀU CAO (cm)', ruleText: 'Từ 120 cm trở lên (≥ 120) mở cổng' },
      title: 'Cổng chiều cao bỏ mốc 120',
      goal: 'Cao từ 120 cm trở lên: mở cổng (1), thấp hơn: đóng (0)',
      desc: 'Trò chơi công viên quy định bạn cao từ 120 cm trở lên được vào (cổng = 1).',
      tests: [[120, 1, 'Ca biên (120)'], [119, 0, 'Dưới ngưỡng'], [135, 1, 'Đủ cao'], [95, 0, 'Nhỏ hơn']],
      inputSpec: parseSingleInt(80, 180, 'Nhập chiều cao n (80–180 cm)'),
      oracle: (n) => (n >= 120 ? 1 : 0),
      initialEnv: (n) => ({ 'cao': n }),
      suspectBlockId: 'b3', suspectLine: 2,
      lineNote: 'Xem dấu so sánh ở khối điều kiện với mốc 120 cm.',
      prediction: {
        testIndex: 0,
        question: 'Bạn cao đúng 120 cm, điều kiện `cao > 120` có mở cổng không?',
        choices: ['Mở cổng (1)', 'Đóng cổng (0 — bỏ sót đúng 120!)', 'Báo lỗi'],
        correctChoice: 1,
        explain: '120 > 120 là Sai nên cổng vẫn đóng (0) dù đã đủ 120 cm.'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set', var: 'cổng', expr: 0, note: 'Cổng mặc định đóng (0)' },
        {
          id: 'b3', type: 'if', left: { var: 'cao' }, op: '>', right: 120,
          body: [{ id: 'b4', type: 'set', var: 'cổng', expr: 1, note: 'Mở cổng (1)' }]
        },
        { id: 'b5', type: 'say', var: 'cổng' }
      ],
      palette: [
        { label: 'Nếu cao > 120', block: { type: 'if', left: { var: 'cao' }, op: '>', right: 120 }, tag: 'Khối ban đầu' },
        { label: 'Nếu cao ≥ 120', block: { type: 'if', left: { var: 'cao' }, op: '≥', right: 120 }, tag: 'Linh kiện' },
        { label: 'Nếu cao ≤ 120', block: { type: 'if', left: { var: 'cao' }, op: '≤', right: 120 }, tag: 'Linh kiện' }
      ],
      guidedValues: ['>', '≥', '≤'], guidedField: 'op',
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 1 (120 cm) và xem cổng trên sa bàn vẫn đóng kín.',
        'Tầng 2 (Khoanh vùng): Dấu ">" đòi hỏi lớn hơn hẳn 120 (từ 121 trở lên).',
        'Tầng 3 (Cách sửa): Chọn khối #3 và thay bằng "Nếu cao ≥ 120".'
      ],
      reasons: [
        { text: 'Phép "≥ 120" bao gồm cả chiều cao bằng đúng 120 cm.', correct: true },
        { text: 'Phải dùng "≤ 120" để mở cổng.', correct: false },
        { text: 'Cần mở cổng sẵn ngay từ đầu.', correct: false }
      ],
      why: 'Cụm từ "từ 120 trở lên" luôn tương ứng phép so sánh ≥ 120.'
    },

    {
      id: 'SC23', kind: 'Scratch', level: 'Dễ', vizType: 'clock',
      vizConfig: { varName: 'nhịp', unit: 'nhịp' },
      title: 'Bộ đếm nhịp cộng thiếu 10',
      goal: 'Tăng bộ đếm nhịp thêm 10 (n + 10)',
      desc: 'Máy gõ nhịp đang ở n. Bấm nút Tăng nhanh phải cộng thêm đúng 10 nhịp.',
      tests: [[15, 25, 'Ca lộ lỗi'], [0, 10, 'Ca biên (0)'], [40, 50, 'Ca mở rộng'], [7, 17, 'Ca nhỏ']],
      inputSpec: parseSingleInt(0, 100, 'Nhập nhịp hiện tại n (0–100)'),
      oracle: (n) => n + 10,
      suspectBlockId: 'b3', suspectLine: 2,
      lineNote: 'Kiểm tra lượng cộng thêm ở khối Thay đổi nhịp.',
      prediction: {
        testIndex: 0,
        question: 'Đang ở 15 nhịp, khối đang cộng +1 sẽ cho ra bao nhiêu?',
        choices: ['25 nhịp', '16 nhịp (chỉ tăng 1!)', '5 nhịp'],
        correctChoice: 1,
        explain: 'Thay đổi lượng 1 chỉ cộng 15 + 1 = 16 thay vì 15 + 10 = 25.'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm nút' },
        { id: 'b2', type: 'set', var: 'nhịp', expr: { input: 'n' }, note: 'Nạp số nhịp ban đầu' },
        { id: 'b3', type: 'change', var: 'nhịp', delta: 1, note: 'Tăng nhịp' },
        { id: 'b4', type: 'say', var: 'nhịp' }
      ],
      palette: [
        { label: 'Thay đổi nhịp một lượng 1', block: { type: 'change', var: 'nhịp', delta: 1 }, tag: 'Khối ban đầu' },
        { label: 'Thay đổi nhịp một lượng 10', block: { type: 'change', var: 'nhịp', delta: 10 }, tag: 'Linh kiện' },
        { label: 'Thay đổi nhịp một lượng -10', block: { type: 'change', var: 'nhịp', delta: -10 }, tag: 'Linh kiện' }
      ],
      guidedValues: [1, 10, -10], guidedField: 'delta',
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 2 (n = 0) — đáng ra lên 10 nhưng máy chỉ lên 1.',
        'Tầng 2 (Khoanh vùng): Tham số lượng cộng ở khối #3 đang là 1 thay vì 10.',
        'Tầng 3 (Cách sửa): Chọn khối #3 và thay bằng "Thay đổi nhịp một lượng 10".'
      ],
      reasons: [
        { text: 'Phải cộng lượng +10 để tăng từ n lên n + 10.', correct: true },
        { text: 'Cần trừ −10 để tăng nhanh hơn.', correct: false },
        { text: 'Cần đặt nhịp thành 10.', correct: false }
      ],
      why: 'Thay đổi một lượng 10 giữ giá trị cũ n và cộng thêm đúng 10.'
    },

    {
      id: 'SC24', kind: 'Scratch', level: 'Dễ', vizType: 'stars',
      vizConfig: { varName: 'đèn', unit: 'đèn lồng' },
      title: 'Đèn lồng khởi tạo dư 2',
      goal: 'Treo n lượt, mỗi lượt 2 đèn lồng (tổng 2 × n)',
      desc: 'Sân trường ban đầu chưa có đèn lồng (0). Lặp n lượt, mỗi lượt treo 2 đèn lồng.',
      tests: [[3, 6, 'Ca lộ lỗi'], [0, 0, 'Ca biên (0)'], [1, 2, '1 lượt'], [5, 10, 'Ca mở rộng']],
      inputSpec: parseSingleInt(0, 8, 'Nhập số lượt treo n (0–8)'),
      oracle: (n) => n * 2,
      suspectBlockId: 'b2', suspectLine: 1,
      lineNote: 'Kiểm tra giá trị khởi đầu của biến "đèn" khi chưa treo lượt nào.',
      prediction: {
        testIndex: 0,
        question: 'Với n = 3 lượt, khởi tạo `đèn = 2` sẽ ra tổng mấy đèn lồng?',
        choices: ['6 đèn', '8 đèn (dư 2 đèn ban đầu!)', '4 đèn'],
        correctChoice: 1,
        explain: 'Khởi đầu đã có 2 rồi cộng 3 × 2 = 6 nên tổng thành 8 thay vì 6.'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set', var: 'đèn', expr: 2, note: 'Số đèn ban đầu' },
        {
          id: 'b3', type: 'repeat', times: { input: 'n' }, counterVar: 'lượt',
          body: [{ id: 'b4', type: 'change', var: 'đèn', delta: 2, note: 'Treo thêm 2 đèn' }]
        },
        { id: 'b5', type: 'say', var: 'đèn' }
      ],
      palette: [
        { label: 'Đặt đèn thành 2', block: { type: 'set', var: 'đèn', expr: 2 }, tag: 'Khối ban đầu' },
        { label: 'Đặt đèn thành 0', block: { type: 'set', var: 'đèn', expr: 0 }, tag: 'Linh kiện' },
        { label: 'Đặt đèn thành 1', block: { type: 'set', var: 'đèn', expr: 1 }, tag: 'Linh kiện' }
      ],
      guidedValues: [2, 0, 1], guidedField: 'expr',
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 2 (n = 0) — chưa treo lượt nào nhưng đã có 2 đèn!',
        'Tầng 2 (Khoanh vùng): Biến đếm "đèn" phải bắt đầu từ 0 trước vòng lặp.',
        'Tầng 3 (Cách sửa): Chọn khối #2 và thay bằng "Đặt đèn thành 0".'
      ],
      reasons: [
        { text: 'Chưa treo đèn thì số đèn ban đầu phải là 0; đặt bằng 2 làm kết quả luôn thừa 2.', correct: true },
        { text: 'Mỗi lượt chỉ nên treo 1 đèn.', correct: false },
        { text: 'Cần đặt ban đầu thành 1.', correct: false }
      ],
      why: 'Bộ đếm không có sẵn phần tử luôn phải khởi tạo bằng 0.'
    },

    {
      id: 'SC25', kind: 'Scratch', level: 'Trung bình', vizType: 'robot_ray',
      title: 'Robot tuần tra lệch vạch 1',
      goal: 'Xuất phát tại x = 1; sau n lượt tiến 5 lùi 5 vẫn dừng tại x = 1',
      desc: 'Robot canh cổng tại vạch x = 1. Mỗi lượt đi tuần sang phải 5 ô rồi quay về đúng vạch 1.',
      tests: [[3, 1, 'Ca lộ lỗi'], [1, 1, '1 lượt'], [0, 1, 'Ca biên (0 lượt)'], [4, 1, 'Ca mở rộng']],
      inputSpec: parseSingleInt(0, 6, 'Nhập số lượt tuần tra n (0–6)'),
      oracle: () => 1,
      suspectBlockId: 'b5', suspectLine: 4,
      lineNote: 'Đi sang phải +5 thì phải lùi bao nhiêu để về lại đúng vạch 1?',
      prediction: {
        testIndex: 0,
        question: 'Sau 3 lượt (tiến +5 rồi lùi −4), robot bị trôi từ x = 1 sang ô nào?',
        choices: ['Ô 1 (về đúng vạch)', 'Ô 4 (mỗi lượt trôi thêm +1!)', 'Ô 0'],
        correctChoice: 1,
        explain: 'Mỗi lượt +5 − 4 = +1 nên sau 3 lượt robot bị trôi tới 1 + 3 = 4.'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set', var: 'x', expr: 1, note: 'Đặt robot ở vạch x = 1' },
        {
          id: 'b3', type: 'repeat', times: { input: 'n' }, counterVar: 'lượt',
          body: [
            { id: 'b4', type: 'change', var: 'x', delta: 5, note: 'Tuần tra sang phải 5 ô' },
            { id: 'b5', type: 'change', var: 'x', delta: -4, note: 'Quay về vạch canh' }
          ]
        },
        { id: 'b6', type: 'say', var: 'x' }
      ],
      palette: [
        { label: 'Thay đổi x một lượng -4', block: { type: 'change', var: 'x', delta: -4 }, tag: 'Khối ban đầu' },
        { label: 'Thay đổi x một lượng -5', block: { type: 'change', var: 'x', delta: -5 }, tag: 'Linh kiện' },
        { label: 'Thay đổi x một lượng 5', block: { type: 'change', var: 'x', delta: 5 }, tag: 'Linh kiện' }
      ],
      guidedValues: [-4, -5, 5], guidedField: 'delta',
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 2 (n = 1) — robot từ 1 tiến tới 6 rồi chỉ về tới 2!',
        'Tầng 2 (Khoanh vùng): Tiến 5 ô mà chỉ lùi 4 ô nên thiếu 1 ô mỗi lượt.',
        'Tầng 3 (Cách sửa): Chọn khối #5 và thay bằng "Thay đổi x một lượng -5".'
      ],
      reasons: [
        { text: 'Tiến +5 và lùi −5 triệt tiêu nhau, giữ robot quay đúng về vạch x = 1 sau mỗi lượt.', correct: true },
        { text: 'Cần đặt x ban đầu bằng 0.', correct: false },
        { text: 'Phải đi tiến thêm +5 nữa.', correct: false }
      ],
      why: 'Hai bước đối nhau +5 và −5 có tổng bằng 0 nên bảo toàn vị trí xuất phát x = 1.'
    },

    {
      id: 'SC26', kind: 'Scratch', level: 'Trung bình', vizType: 'lamp',
      vizConfig: { varName: 'pin', lampVar: 'đèn', threshold: 20, max: 100, label: 'Mức pin (%)', onText: 'Đèn SẠC (1) — Pin yếu ≤ 20%', offText: 'Đèn TẮT (0) — Pin ổn' },
      title: 'Đèn báo pin yếu bỏ mốc 20%',
      goal: 'Pin từ 20% trở xuống (pin ≤ 20): bật báo sạc (1), còn lại: 0',
      desc: 'Máy tính bảng còn 20% pin cũng phải bật đèn báo sạc (1) để kịp cắm nguồn.',
      tests: [[20, 1, 'Ca biên (20%)'], [21, 0, 'Trên mốc'], [10, 1, 'Pin thấp'], [85, 0, 'Pin đầy']],
      inputSpec: parseSingleInt(0, 100, 'Nhập phần trăm pin n (0–100)'),
      oracle: (n) => (n <= 20 ? 1 : 0),
      suspectBlockId: 'b3', suspectLine: 2,
      lineNote: 'Kiểm tra phép so sánh với mốc 20% khi pin bằng đúng 20.',
      prediction: {
        testIndex: 0,
        question: 'Khi pin = 20%, điều kiện đang lỗi `pin < 20` bật đèn số mấy?',
        choices: ['1 (báo sạc)', '0 (tắt — bỏ sót mốc 20%!)', '20'],
        correctChoice: 1,
        explain: '20 < 20 là Sai nên máy không báo sạc ở đúng mốc 20%.'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set', var: 'pin', expr: { input: 'n' }, note: 'Đọc mức pin' },
        {
          id: 'b3', type: 'if_else', left: { var: 'pin' }, op: '<', right: 20,
          body: [{ id: 'b4', type: 'set', var: 'đèn', expr: 1, note: 'Bật báo sạc (1)' }],
          elseBody: [{ id: 'b5', type: 'set', var: 'đèn', expr: 0, note: 'Tắt báo sạc (0)' }]
        },
        { id: 'b6', type: 'say', var: 'đèn' }
      ],
      palette: [
        { label: 'Nếu pin < 20', block: { type: 'if_else', left: { var: 'pin' }, op: '<', right: 20 }, tag: 'Khối ban đầu' },
        { label: 'Nếu pin ≤ 20', block: { type: 'if_else', left: { var: 'pin' }, op: '≤', right: 20 }, tag: 'Linh kiện' },
        { label: 'Nếu pin ≥ 20', block: { type: 'if_else', left: { var: 'pin' }, op: '≥', right: 20 }, tag: 'Linh kiện' }
      ],
      guidedValues: ['<', '≤', '≥'], guidedField: 'op',
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 1 (pin = 20) — máy trả về 0 dù đã chạm mức 20%.',
        'Tầng 2 (Khoanh vùng): "Từ 20% trở xuống" gồm cả bằng 20 (≤ 20).',
        'Tầng 3 (Cách sửa): Chọn khối #3 và thay bằng "Nếu pin ≤ 20".'
      ],
      reasons: [
        { text: 'Phép "≤ 20" mới tính cả mức pin bằng đúng 20%; dấu "<" bỏ sót mốc 20.', correct: true },
        { text: 'Cần dùng "≥ 20" để báo pin yếu.', correct: false },
        { text: 'Cần đổi mốc thành 21.', correct: false }
      ],
      why: 'Mức "từ 20% trở xuống" phải dùng phép so sánh nhỏ hơn hoặc bằng (≤).'
    },

    {
      id: 'SC27', kind: 'Scratch', level: 'Trung bình', vizType: 'robot_compass',
      vizConfig: { mode: 'diag', showGoalFromInput: true },
      title: 'Robot leo bậc chéo lệch trục x',
      goal: 'Đi chéo lên phải n bước (mỗi bước x + 1, y + 1), cuối cùng nói tổng x + y = 2n',
      desc: 'Robot ở gốc (0, 0), mỗi lượt cần tiến sang phải +1 ô (trục x) và lên trên +1 ô (trục y). Khối chỉnh x đang đi ngược sang trái!',
      tests: [[3, 6, 'Ca lộ lỗi'], [1, 2, '1 bước chéo'], [0, 0, 'Ca biên (0)'], [4, 8, 'Ca mở rộng']],
      inputSpec: parseSingleInt(0, 5, 'Nhập số bước chéo n (0–5)'),
      oracle: (n) => 2 * n,
      suspectBlockId: 'b4', suspectLine: 3,
      lineNote: 'Đi sang phải nghĩa là tăng x (+1), còn −1 làm robot đi lùi sang trái khiến x + y triệt tiêu về 0.',
      prediction: {
        testIndex: 0,
        question: 'Với n = 3 bước, khi x giảm −1 còn y tăng +1 mỗi lượt, tổng x + y cuối cùng bằng mấy?',
        choices: ['6 (x = 3, y = 3)', '0 (x = -3, y = 3 triệt tiêu nhau!)', '3'],
        correctChoice: 1,
        explain: 'Mỗi lượt x đi −1 còn y đi +1 nên sau 3 lượt robot ở (−3, 3), tổng x + y = 0 thay vì 6!'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set_pose', x: 0, y: 0, dir: 0, note: 'Đặt robot ở gốc (0, 0)' },
        {
          id: 'b3', type: 'repeat', times: { input: 'n' }, counterVar: 'bước',
          body: [
            { id: 'b4', type: 'change', var: 'x', delta: -1, note: 'Dịch ngang theo trục x' },
            { id: 'b5', type: 'change', var: 'y', delta: 1, note: 'Dịch lên theo trục y' }
          ]
        },
        { id: 'b6', type: 'set', var: 'tổng', expr: { op: '+', left: { var: 'x' }, right: { var: 'y' } }, note: 'Tính tổng tọa độ x + y' },
        { id: 'b7', type: 'say', var: 'tổng' }
      ],
      palette: [
        { label: 'Thay đổi x một lượng -1', block: { type: 'change', var: 'x', delta: -1 }, tag: 'Khối ban đầu' },
        { label: 'Thay đổi x một lượng 1', block: { type: 'change', var: 'x', delta: 1 }, tag: 'Linh kiện' },
        { label: 'Thay đổi x một lượng 2', block: { type: 'change', var: 'x', delta: 2 }, tag: 'Linh kiện' }
      ],
      guidedValues: [-1, 1, 2], guidedField: 'delta',
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 1 (n = 3) và xem robot trên sa bàn đi chéo lên TRÁI về (−3, 3).',
        'Tầng 2 (Khoanh vùng): Muốn đi chéo lên PHẢI, trục x phải tăng +1 cùng lúc y tăng +1.',
        'Tầng 3 (Cách sửa): Chọn khối #4 và thay bằng "Thay đổi x một lượng 1".'
      ],
      reasons: [
        { text: 'Đi lên phải cần x tăng +1 và y tăng +1 mỗi bước; đặt x giảm −1 làm robot đi sang trái khiến x + y = 0.', correct: true },
        { text: 'Phải đổi y thành −1 để cùng dấu với x.', correct: false },
        { text: 'Cần tăng x một lượng 2 mỗi bước.', correct: false }
      ],
      why: 'Trên mặt phẳng tọa độ (x, y), dịch chéo lên phải đồng bộ đòi hỏi cả x và y cùng tăng +1.'
    },

    {
      id: 'SC28', kind: 'Scratch', level: 'Trung bình', vizType: 'bars',
      orderBug: true,
      title: 'Máy nhân đôi thưởng bị đảo trình tự',
      goal: 'Lấy điểm n nhân đôi trước rồi mới cộng thưởng +3 (2 × n + 3)',
      desc: 'Máy tính thưởng theo đúng thứ tự: nhân đôi điểm n trước, sau đó mới cộng thêm 3 điểm. Hai khối lệnh đang bị xếp ngược thứ tự!',
      tests: [[4, 11, 'Ca lộ lỗi'], [0, 3, 'Ca biên (0)'], [1, 5, '1 điểm gốc'], [6, 15, 'Ca mở rộng']],
      inputSpec: parseSingleInt(0, 20, 'Nhập số điểm gốc n (0–20)'),
      oracle: (n) => 2 * n + 3,
      suspectBlockId: 'b3', suspectLine: 2,
      lineNote: 'Chọn khối #3 hoặc #4 rồi dùng nút Đưa lên ↑ / Đưa xuống ↓ để đảo thứ tự nhân trước, cộng sau!',
      prediction: {
        testIndex: 0,
        question: 'Với n = 4, nếu cộng +3 trước rồi mới nhân đôi (như mã đang lỗi), kết quả sẽ ra mấy?',
        choices: ['11 (4 × 2 + 3)', '14 ((4 + 3) × 2 — dư 3 điểm!)', '7'],
        correctChoice: 1,
        explain: 'Cộng 3 trước làm 3 cũng bị nhân đôi thành 6, nên kết quả là 14 thay vì 11!'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set', var: 'điểm', expr: { input: 'n' }, note: 'Nạp điểm ban đầu n' },
        { id: 'b3', type: 'change', var: 'điểm', delta: 3, note: 'Cộng thưởng +3' },
        { id: 'b4', type: 'set', var: 'điểm', expr: { op: '×', left: { var: 'điểm' }, right: 2 }, note: 'Nhân đôi điểm' },
        { id: 'b5', type: 'say', var: 'điểm' }
      ],
      palette: [
        { label: 'Thay đổi điểm một lượng 3', block: { type: 'change', var: 'điểm', delta: 3 }, tag: 'Khối ban đầu' },
        { label: 'Đặt điểm thành điểm × 2', block: { type: 'set', var: 'điểm', expr: { op: '×', left: { var: 'điểm' }, right: 2 } }, tag: 'Khối ban đầu' },
        { label: 'Thay đổi điểm một lượng 6', block: { type: 'change', var: 'điểm', delta: 6 }, tag: 'Linh kiện' }
      ],
      guidedSwaps: [
        { kind: 'none' },
        { kind: 'swap', blockId: 'b3', delta: 1 },
        { kind: 'replace', blockId: 'b3', block: { type: 'change', var: 'điểm', delta: 6 } }
      ],
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 2 (n = 0) — kết quả ra 6 thay vì 3 vì phần cộng +3 bị nhân đôi!',
        'Tầng 2 (Khoanh vùng): Trình tự hai khối #3 (+3) và #4 (×2) đang bị đặt ngược nhau.',
        'Tầng 3 (Cách sửa): Chọn khối #3 và bấm nút "Đưa xuống ↓" (hoặc chọn khối #4 bấm "Đưa lên ↑") để nhân đôi trước rồi mới cộng 3.'
      ],
      reasons: [
        { text: 'Thứ tự lệnh quyết định kết quả: nhân 2 trước rồi mới +3 cho 2n + 3; cộng 3 trước làm 3 cũng bị nhân đôi thành 2n + 6.', correct: true },
        { text: 'Phải đổi phần thưởng từ +3 thành +6.', correct: false },
        { text: 'Phải bỏ khối nhân đôi đi.', correct: false }
      ],
      why: 'Trong lập trình tuần tự, thứ tự thực hiện các lệnh không giao hoán: (n × 2) + 3 khác (n + 3) × 2.'
    },

    {
      id: 'SC29', kind: 'Scratch', level: 'Nâng cao', vizType: 'grid',
      multiBug: true,
      vizConfig: { targetCols: 4, countVar: 'tổng', unit: 'điểm', evenColWeight: true },
      title: 'Lưới trọng số cột chẵn sai cả hai khối',
      goal: 'Duyệt lưới n hàng × 4 cột, chỉ cộng số cột của các cột chẵn (2 + 4 = 6 mỗi hàng → 6 × n)',
      desc: 'Mỗi hàng có 4 cột (1, 2, 3, 4). Chỉ các cột chẵn (cột 2 và cột 4) được cộng trọng số bằng chính số cột. Chương trình đang vướng HAI lỗi thật!',
      tests: [[0, 0, 'Bắt Lỗi 1 (biên 0)'], [1, 6, 'Bắt Lỗi 2 (1 hàng)'], [2, 12, '2 hàng'], [3, 18, 'Ca bù trừ (3)']],
      inputSpec: parseSingleInt(0, 5, 'Nhập số hàng n (0–5)'),
      oracle: (n) => 6 * n,
      suspectBlockId: 'b2', suspectBlockIds: ['b2', 'b5'], suspectLine: 1,
      lineNote: 'Kiểm tra cả khối khởi tạo #2 (tổng ban đầu) và khối điều kiện cột chẵn #5.',
      prediction: {
        testIndex: 0,
        question: 'Khi n = 0 hàng (lưới rỗng), chương trình ĐANG LỖI sẽ báo tổng bằng mấy?',
        choices: ['0', '6 (khởi tạo sai ngay ở khối #2!)', '4'],
        correctChoice: 1,
        explain: 'Khối #2 đặt tổng = 6 sẵn nên dù n = 0 hàng, chương trình vẫn báo 6 thay vì 0!'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set', var: 'tổng', expr: 6, note: 'Khởi tạo tổng' },
        {
          id: 'b3', type: 'repeat', times: { input: 'n' }, counterVar: 'hàng',
          body: [{
            id: 'b4', type: 'repeat', times: 4, counterVar: 'cột',
            body: [{
              id: 'b5', type: 'if', left: { op: '%', left: { var: 'cột' }, right: 2 }, op: '=', right: 1,
              body: [{ id: 'b6', type: 'change', var: 'tổng', delta: { var: 'cột' }, note: 'Cộng trọng số cột' }]
            }]
          }]
        },
        { id: 'b7', type: 'say', var: 'tổng' }
      ],
      palette: [
        { label: 'Đặt tổng thành 6', block: { type: 'set', var: 'tổng', expr: 6 }, tag: 'Khối ban đầu' },
        { label: 'Đặt tổng thành 0', block: { type: 'set', var: 'tổng', expr: 0 }, tag: 'Linh kiện' },
        { label: 'Nếu cột chia dư 2 = 1', block: { type: 'if', left: { op: '%', left: { var: 'cột' }, right: 2 }, op: '=', right: 1 }, tag: 'Khối ban đầu' },
        { label: 'Nếu cột chia dư 2 = 0', block: { type: 'if', left: { op: '%', left: { var: 'cột' }, right: 2 }, op: '=', right: 0 }, tag: 'Linh kiện' }
      ],
      bugs: [
        {
          id: 'A',
          label: 'Lỗi 1 · Khởi tạo tổng ban đầu (Khối #2)',
          blockId: 'b2',
          catchTests: [0],
          hint: 'Lỗi 1 ở khối #2: khi chưa duyệt hàng nào (n = 0), tổng phải là 0 (`Đặt tổng thành 0`), không phải 6.',
          fixBlock: { type: 'set', var: 'tổng', expr: 0 }
        },
        {
          id: 'B',
          label: 'Lỗi 2 · Điều kiện lọc cột chẵn (Khối #5)',
          blockId: 'b5',
          catchTests: [1, 2],
          hint: 'Lỗi 2 ở khối #5: số chẵn chia 2 dư 0 (`cột chia dư 2 = 0`), còn dư 1 đang cộng cột lẻ 1 + 3 = 4!',
          fixBlock: { type: 'if', left: { op: '%', left: { var: 'cột' }, right: 2 }, op: '=', right: 0 }
        }
      ],
      hints: [
        'Tầng 1 (Lỗi 1 · Ca 1): Chạy n = 0 — vòng lặp không chạy nhưng tổng vẫn ra 6 do khối #2 khởi tạo sai.',
        'Tầng 2 (Lỗi 2 · Ca 2): Sau khi sửa tổng = 0, chạy n = 1 lại ra 4 (cột 1 + cột 3) thay vì 6 (cột 2 + cột 4)!',
        'Tầng 3 (Kết hợp cả 2): Sửa khối #2 thành "Đặt tổng thành 0" VÀ sửa khối #5 thành "Nếu cột chia dư 2 = 0".'
      ],
      reasons: [
        { text: 'Cần sửa đủ cả hai lỗi: khởi tạo `tổng = 0` và lọc cột chẵn `cột chia dư 2 = 0` để mỗi hàng cộng 2 + 4 = 6.', correct: true },
        { text: 'Chỉ cần đổi tổng ban đầu thành 0 là đủ.', correct: false },
        { text: 'Chỉ cần đổi vòng lặp trong thành 6 lần.', correct: false }
      ],
      why: 'Ở n = 3, hai lỗi cũ (6 + 3×4 = 18) tình cờ bằng 3×6 = 18, nhưng thử n = 0 và n = 1 sẽ phơi bày rõ từng lỗi độc lập.'
    },

    {
      id: 'SC30', kind: 'Scratch', level: 'Nâng cao', vizType: 'seeds',
      multiBug: true,
      vizConfig: { varName: 'pin', unit: 'mức pin', cap: 20 },
      title: 'Kho pin nhân đôi có trần bảo vệ 20',
      goal: 'Ban đầu pin = 2; qua n trạm mỗi trạm nhân đôi, nhưng nếu vượt 20 thì kẹp trần ở đúng 20',
      desc: 'Pin khởi đầu ở mức 2. Mỗi trạm sạc nhân đôi lượng pin, nhưng mạch bảo vệ phải khóa tối đa ở 20. Hiện có HAI lỗi độc lập!',
      tests: [[0, 2, 'Bắt Lỗi 1 (khởi tạo)'], [2, 8, 'Bắt Lỗi 2 (dưới trần)'], [3, 16, 'Sát trần 20'], [4, 20, 'Chạm trần 20']],
      inputSpec: parseSingleInt(0, 6, 'Nhập số trạm sạc n (0–6)'),
      oracle: (n) => Math.min(20, 2 * (2 ** n)),
      suspectBlockId: 'b2', suspectBlockIds: ['b2', 'b5'], suspectLine: 1,
      lineNote: 'Kiểm tra cả khối khởi tạo pin #2 và chiều so sánh mạch kẹp trần #5.',
      prediction: {
        testIndex: 0,
        question: 'Khi n = 0 trạm sạc, chương trình ĐANG LỖI đặt pin = 0 ngay từ đầu sẽ báo mức pin bằng mấy?',
        choices: ['2 (mức pin ban đầu)', '0 (khởi tạo sai ngay khối #2!)', '20'],
        correctChoice: 1,
        explain: 'Khối #2 đang đặt pin = 0 thay vì 2; chưa hết, khối #5 còn bị đảo dấu thành `pin < 20` khiến pin nhảy vọt quá trần!'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set', var: 'pin', expr: 0, note: 'Mức pin ban đầu' },
        {
          id: 'b3', type: 'repeat', times: { input: 'n' }, counterVar: 'trạm',
          body: [
            { id: 'b4', type: 'set', var: 'pin', expr: { op: '×', left: { var: 'pin' }, right: 2 }, note: 'Nhân đôi mức pin' },
            {
              id: 'b5', type: 'if', left: { var: 'pin' }, op: '<', right: 20,
              body: [{ id: 'b6', type: 'set', var: 'pin', expr: 20, note: 'Kẹp mức trần bảo vệ 20' }]
            }
          ]
        },
        { id: 'b7', type: 'say', var: 'pin' }
      ],
      palette: [
        { label: 'Đặt pin thành 0', block: { type: 'set', var: 'pin', expr: 0 }, tag: 'Khối ban đầu' },
        { label: 'Đặt pin thành 2', block: { type: 'set', var: 'pin', expr: 2 }, tag: 'Linh kiện' },
        { label: 'Nếu pin < 20', block: { type: 'if', left: { var: 'pin' }, op: '<', right: 20 }, tag: 'Khối ban đầu' },
        { label: 'Nếu pin > 20', block: { type: 'if', left: { var: 'pin' }, op: '>', right: 20 }, tag: 'Linh kiện' }
      ],
      bugs: [
        {
          id: 'A',
          label: 'Lỗi 1 · Mức pin ban đầu (Khối #2)',
          blockId: 'b2',
          catchTests: [0],
          hint: 'Lỗi 1 ở khối #2: pin khởi đầu là 2 (`Đặt pin thành 2`); đặt 0 thì nhân đôi mấy lần vẫn bằng 0.',
          fixBlock: { type: 'set', var: 'pin', expr: 2 }
        },
        {
          id: 'B',
          label: 'Lỗi 2 · Điều kiện kẹp trần bảo vệ (Khối #5)',
          blockId: 'b5',
          catchTests: [1, 2, 3],
          hint: 'Lỗi 2 ở khối #5: chỉ khi `pin > 20` mới kẹp lại thành 20; dùng `< 20` làm pin nhỏ bị ép lên 20 rồi nhân vọt lên 40, 80!',
          fixBlock: { type: 'if', left: { var: 'pin' }, op: '>', right: 20 }
        }
      ],
      hints: [
        'Tầng 1 (Lỗi 1 · Ca 1): Chạy n = 0 — pin đang báo 0 thay vì 2 vì khối #2 khởi tạo sai.',
        'Tầng 2 (Lỗi 2 · Ca 2): Sửa pin = 2 xong chạy n = 2, pin nhảy lên 40 vì khối #5 dùng `< 20` ngược hoàn toàn!',
        'Tầng 3 (Kết hợp cả 2): Sửa khối #2 thành "Đặt pin thành 2" VÀ sửa khối #5 thành "Nếu pin > 20".'
      ],
      reasons: [
        { text: 'Phải vừa khởi tạo `pin = 2` (nếu 0 sẽ không nhân đôi được) vừa đảo dấu kẹp trần thành `pin > 20` để không vượt ngưỡng bảo vệ.', correct: true },
        { text: 'Chỉ cần đổi khởi tạo `pin = 2` là đủ.', correct: false },
        { text: 'Chỉ cần bỏ khối `Nếu` đi.', correct: false }
      ],
      why: 'Mạch tăng trưởng có giới hạn trần cần hai điều kiện đúng đồng thời: giá trị khởi đầu hợp lệ (2) và phép kẹp khi vượt ngưỡng (> 20).'
    },

    /* ===================== LÔ 4 SCRATCH (SC31–SC40: 4 Dễ · 4 Trung bình · 2 Nâng cao) ===================== */
    {
      id: 'SC31', kind: 'Scratch', level: 'Dễ', vizType: 'robot_ray',
      title: 'Robot bước đôi đi quá ngắn',
      goal: 'Đi n bước đôi, mỗi bước 2 ô (đích tại 2 × n)',
      desc: 'Robot bật chế độ chạy nhanh: lặp n lượt, mỗi lượt nhảy đúng 2 ô về phía trước.',
      tests: [[4, 8, 'Ca lộ lỗi'], [1, 2, '1 bước'], [0, 0, 'Ca biên (0)'], [5, 10, 'Ca mở rộng']],
      inputSpec: parseSingleInt(0, 6, 'Nhập số bước đôi n (0–6)'),
      oracle: (n) => n * 2,
      suspectBlockId: 'b4', suspectLine: 3,
      lineNote: 'Kiểm tra độ dài mỗi bước di chuyển bên trong vòng lặp.',
      prediction: {
        testIndex: 0,
        question: 'Với n = 4 bước đôi, khối đang đi 1 ô sẽ đưa robot tới ô nào?',
        choices: ['Ô 8', 'Ô 4 (thiếu một nửa quãng đường!)', 'Ô 12'],
        correctChoice: 1,
        explain: 'Lặp 4 lần mà mỗi lần chỉ đi 1 ô nên robot chỉ tới 4 thay vì 8.'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set', var: 'x', expr: 0, note: 'Robot ở gốc 0' },
        {
          id: 'b3', type: 'repeat', times: { input: 'n' }, counterVar: 'lượt',
          body: [{ id: 'b4', type: 'move', axis: 'x', steps: 1 }]
        },
        { id: 'b5', type: 'say', var: 'x' }
      ],
      palette: [
        { label: 'Di chuyển 1 ô', block: { type: 'move', axis: 'x', steps: 1 }, tag: 'Khối ban đầu' },
        { label: 'Di chuyển 2 ô', block: { type: 'move', axis: 'x', steps: 2 }, tag: 'Linh kiện' },
        { label: 'Di chuyển 3 ô', block: { type: 'move', axis: 'x', steps: 3 }, tag: 'Linh kiện' }
      ],
      guidedValues: [1, 2, 3], guidedField: 'steps',
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 1 (n = 4) — robot dừng giữa đường tại ô 4 thay vì ô 8.',
        'Tầng 2 (Khoanh vùng): Mỗi bước đôi cần dài 2 ô chứ không phải 1 ô.',
        'Tầng 3 (Cách sửa): Chọn khối #4 và thay bằng "Di chuyển 2 ô".'
      ],
      reasons: [
        { text: 'Mỗi lượt đi 2 ô qua n lượt sẽ đưa robot tới đúng vị trí 2 × n.', correct: true },
        { text: 'Cần đặt vị trí ban đầu x = 2.', correct: false },
        { text: 'Phải di chuyển 3 ô mỗi lượt.', correct: false }
      ],
      why: 'Độ dài mỗi bước quyết định hệ số nhân: 2 ô × n lượt = 2n.'
    },

    {
      id: 'SC32', kind: 'Scratch', level: 'Dễ', vizType: 'lamp',
      vizConfig: { varName: 'giây', lampVar: 'chuông', threshold: 0, max: 10, label: 'Giây còn lại', onText: 'CHUÔNG RUNG (1) — Hết giờ!', offText: 'CHUÔNG TẮT (0) — Còn giờ' },
      title: 'Chuông hết giờ rung nhầm lúc',
      goal: 'Chỉ rung chuông (1) khi số giây còn lại bằng đúng 0',
      desc: 'Đồng hồ thi đấu chỉ rung chuông (1) đúng lúc hết giờ (giây = 0). Khi còn giây (> 0) phải im lặng (0).',
      tests: [[0, 1, 'Ca biên (hết giờ)'], [5, 0, 'Còn 5 giây'], [1, 0, 'Còn 1 giây'], [10, 0, 'Còn nhiều']],
      inputSpec: parseSingleInt(0, 30, 'Nhập số giây còn lại n (0–30)'),
      oracle: (n) => (n === 0 ? 1 : 0),
      suspectBlockId: 'b3', suspectLine: 2,
      lineNote: 'Kiểm tra phép so sánh với số 0 trong khối "Nếu giây ... 0".',
      prediction: {
        testIndex: 0,
        question: 'Khi giây = 0 (đã hết giờ), điều kiện đang lỗi `giây > 0` cho kết quả mấy?',
        choices: ['1 (rung chuông)', '0 (im lặng — bị ngược hoàn toàn!)', '10'],
        correctChoice: 1,
        explain: '0 > 0 là Sai nên hết giờ lại không rung, còn khi 5 giây lại rung liên tục!'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set', var: 'giây', expr: { input: 'n' }, note: 'Nạp số giây còn lại' },
        {
          id: 'b3', type: 'if_else', left: { var: 'giây' }, op: '>', right: 0,
          body: [{ id: 'b4', type: 'set', var: 'chuông', expr: 1, note: 'Rung chuông (1)' }],
          elseBody: [{ id: 'b5', type: 'set', var: 'chuông', expr: 0, note: 'Tắt chuông (0)' }]
        },
        { id: 'b6', type: 'say', var: 'chuông' }
      ],
      palette: [
        { label: 'Nếu giây > 0', block: { type: 'if_else', left: { var: 'giây' }, op: '>', right: 0 }, tag: 'Khối ban đầu' },
        { label: 'Nếu giây = 0', block: { type: 'if_else', left: { var: 'giây' }, op: '=', right: 0 }, tag: 'Linh kiện' },
        { label: 'Nếu giây ≥ 0', block: { type: 'if_else', left: { var: 'giây' }, op: '≥', right: 0 }, tag: 'Linh kiện' }
      ],
      guidedValues: ['>', '=', '≥'], guidedField: 'op',
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 1 (0 giây) và Ca 2 (5 giây) — chuông đang hoạt động ngược hẳn!',
        'Tầng 2 (Khoanh vùng): Chỉ khi giây bằng đúng 0 mới rung chuông.',
        'Tầng 3 (Cách sửa): Chọn khối #3 và thay bằng "Nếu giây = 0".'
      ],
      reasons: [
        { text: 'Điều kiện `giây = 0` chỉ đúng khi hết giờ; `>` và `≥` làm chuông rung sai lúc.', correct: true },
        { text: 'Phải dùng `giây ≥ 0` mới rung khi hết giờ.', correct: false },
        { text: 'Cần đổi số 0 thành số 1.', correct: false }
      ],
      why: 'Kiểm tra đúng một mốc duy nhất (bằng 0) phải dùng phép bằng (=).'
    },

    {
      id: 'SC33', kind: 'Scratch', level: 'Dễ', vizType: 'stars',
      vizConfig: { varName: 'hạt', unit: 'hạt vòng' },
      title: 'Vòng tay quên 5 hạt đầu',
      goal: 'Tổng số hạt trên vòng tay: 5 hạt sẵn + n hạt xâu thêm',
      desc: 'Dây vòng tay đã xâu sẵn 5 hạt màu. Em xâu thêm n lượt, mỗi lượt 1 hạt nữa.',
      tests: [[4, 9, 'Ca lộ lỗi'], [0, 5, 'Ca biên (0 lượt)'], [1, 6, '1 lượt'], [7, 12, 'Ca mở rộng']],
      inputSpec: parseSingleInt(0, 10, 'Nhập số hạt xâu thêm n (0–10)'),
      oracle: (n) => 5 + n,
      suspectBlockId: 'b2', suspectLine: 1,
      lineNote: 'Kiểm tra số hạt khởi tạo trước khi xâu thêm n lượt.',
      prediction: {
        testIndex: 0,
        question: 'Với n = 4 hạt xâu thêm, khởi tạo `hạt = 0` sẽ báo vòng có mấy hạt?',
        choices: ['9 hạt', '4 hạt (quên 5 hạt có sẵn!)', '5 hạt'],
        correctChoice: 1,
        explain: 'Bắt đầu từ 0 rồi cộng 4 lượt 1 chỉ ra 4 hạt thay vì 5 + 4 = 9 hạt.'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set', var: 'hạt', expr: 0, note: 'Số hạt có sẵn' },
        {
          id: 'b3', type: 'repeat', times: { input: 'n' }, counterVar: 'lượt',
          body: [{ id: 'b4', type: 'change', var: 'hạt', delta: 1, note: 'Xâu thêm 1 hạt' }]
        },
        { id: 'b5', type: 'say', var: 'hạt' }
      ],
      palette: [
        { label: 'Đặt hạt thành 0', block: { type: 'set', var: 'hạt', expr: 0 }, tag: 'Khối ban đầu' },
        { label: 'Đặt hạt thành 5', block: { type: 'set', var: 'hạt', expr: 5 }, tag: 'Linh kiện' },
        { label: 'Đặt hạt thành 3', block: { type: 'set', var: 'hạt', expr: 3 }, tag: 'Linh kiện' }
      ],
      guidedValues: [0, 5, 3], guidedField: 'expr',
      hints: [
        'Tầng 1 (Quan sát): Thử Ca 2 (n = 0) — chưa xâu thêm nhưng trên vòng đã có 5 hạt.',
        'Tầng 2 (Khoanh vùng): Biến "hạt" đang được khởi tạo là 0 thay vì 5.',
        'Tầng 3 (Cách sửa): Chọn khối #2 và thay bằng "Đặt hạt thành 5".'
      ],
      reasons: [
        { text: 'Trên vòng đã có sẵn 5 hạt nên cần đặt khởi tạo `hạt = 5` trước vòng lặp.', correct: true },
        { text: 'Mỗi lượt phải xâu thêm 5 hạt.', correct: false },
        { text: 'Đặt khởi tạo thành 3 là đủ.', correct: false }
      ],
      why: 'Tổng số phần tử sau n lượt = số ban đầu (5) + số thêm vào (n).'
    },

    {
      id: 'SC34', kind: 'Scratch', level: 'Dễ', vizType: 'clock',
      vizConfig: { varName: 'ngày', unit: 'ngày' },
      title: 'Lịch cộng một tuần bị thiếu',
      goal: 'Tính ngày sau đúng 1 tuần kể từ ngày n (n + 7)',
      desc: 'Hôm nay là ngày n trong tháng (giả sử chưa sang tháng mới). Sau đúng 1 tuần (7 ngày) là ngày bao nhiêu?',
      tests: [[10, 17, 'Ca lộ lỗi'], [1, 8, 'Đầu tháng'], [20, 27, 'Cuối tháng'], [5, 12, 'Ca nhỏ']],
      inputSpec: parseSingleInt(1, 24, 'Nhập ngày hiện tại n (1–24)'),
      oracle: (n) => n + 7,
      suspectBlockId: 'b3', suspectLine: 2,
      lineNote: 'Một tuần lễ có 7 ngày — kiểm tra số cộng thêm ở khối #3.',
      prediction: {
        testIndex: 0,
        question: 'Hôm nay ngày 10, khối đang cộng +6 sẽ báo sau 1 tuần là ngày mấy?',
        choices: ['Ngày 17', 'Ngày 16 (thiếu 1 ngày!)', 'Ngày 15'],
        correctChoice: 1,
        explain: 'Cộng 6 chỉ ra 10 + 6 = 16, thiếu 1 ngày vì một tuần có 7 ngày.'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm nút' },
        { id: 'b2', type: 'set', var: 'ngày', expr: { input: 'n' }, note: 'Ngày hôm nay' },
        { id: 'b3', type: 'change', var: 'ngày', delta: 6, note: 'Cộng thêm 1 tuần' },
        { id: 'b4', type: 'say', var: 'ngày' }
      ],
      palette: [
        { label: 'Thay đổi ngày một lượng 6', block: { type: 'change', var: 'ngày', delta: 6 }, tag: 'Khối ban đầu' },
        { label: 'Thay đổi ngày một lượng 7', block: { type: 'change', var: 'ngày', delta: 7 }, tag: 'Linh kiện' },
        { label: 'Thay đổi ngày một lượng 5', block: { type: 'change', var: 'ngày', delta: 5 }, tag: 'Linh kiện' }
      ],
      guidedValues: [6, 7, 5], guidedField: 'delta',
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 2 (ngày 1) — sau 1 tuần phải là ngày 8 nhưng máy ra ngày 7.',
        'Tầng 2 (Khoanh vùng): Một tuần có 7 ngày chứ không phải 6 ngày.',
        'Tầng 3 (Cách sửa): Chọn khối #3 và thay bằng "Thay đổi ngày một lượng 7".'
      ],
      reasons: [
        { text: 'Một tuần có đúng 7 ngày nên cần cộng thêm 7 vào ngày hiện tại.', correct: true },
        { text: 'Chỉ tính 5 ngày đi học.', correct: false },
        { text: 'Cần đặt ngày thành 7.', correct: false }
      ],
      why: 'Cộng đúng 7 ngày cho ngày tương ứng của tuần kế tiếp.'
    },

    {
      id: 'SC35', kind: 'Scratch', level: 'Trung bình', vizType: 'lamp',
      vizConfig: { varName: 'tuổi', lampVar: 'vé', rangeLow: 6, rangeHigh: 60, max: 80, outerMatch: true, label: 'Tuổi khách (miễn phí ≤6 hoặc ≥60)', onText: 'Miễn phí (1) — Đối tượng ưu tiên', offText: 'Vé thường (0) — 7 đến 59 tuổi' },
      title: 'Cổng vé ưu tiên sai phép nối hoặc',
      goal: 'Miễn phí vé (1) nếu khách từ 6 tuổi trở xuống HOẶC từ 60 tuổi trở lên; ngược lại là 0',
      desc: 'Bảo tàng miễn phí vé cho trẻ nhỏ (≤ 6 tuổi) HOẶC người cao tuổi (≥ 60 tuổi). Điều kiện đang nối nhầm bằng chữ "và"!',
      tests: [[5, 1, 'Trẻ nhỏ (lộ lỗi)'], [65, 1, 'Người cao tuổi (lộ lỗi)'], [25, 0, 'Vé thường'], [6, 1, 'Ca biên (6 tuổi)']],
      inputSpec: parseSingleInt(1, 80, 'Nhập tuổi khách n (1–80)'),
      oracle: (n) => (n <= 6 || n >= 60 ? 1 : 0),
      initialEnv: (n) => ({ 'tuổi': n }),
      suspectBlockId: 'b3', suspectLine: 2,
      lineNote: 'Không ai có thể vừa ≤ 6 tuổi VÀ vừa ≥ 60 tuổi cùng lúc! Cần phép nối nào?',
      prediction: {
        testIndex: 0,
        question: 'Bé 5 tuổi đi bảo tàng, điều kiện đang dùng "và" (`tuổi ≤ 6 và tuổi ≥ 60`) sẽ cấp vé mấy?',
        choices: ['1 (miễn phí)', '0 (không ai thỏa cả hai điều kiện cùng lúc!)', '6'],
        correctChoice: 1,
        explain: '5 ≤ 6 đúng nhưng 5 ≥ 60 sai; nối bằng "và" khiến kết quả luôn là Sai với mọi lứa tuổi!'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set', var: 'vé', expr: 0, note: 'Mặc định vé thường (0)' },
        {
          id: 'b3', type: 'if', logic: 'và',
          condA: { left: { var: 'tuổi' }, op: '≤', right: 6 },
          condB: { left: { var: 'tuổi' }, op: '≥', right: 60 },
          body: [{ id: 'b4', type: 'set', var: 'vé', expr: 1, note: 'Cấp vé miễn phí (1)' }]
        },
        { id: 'b5', type: 'say', var: 'vé' }
      ],
      palette: [
        {
          label: 'Nếu tuổi ≤ 6 và tuổi ≥ 60',
          block: { type: 'if', logic: 'và', condA: { left: { var: 'tuổi' }, op: '≤', right: 6 }, condB: { left: { var: 'tuổi' }, op: '≥', right: 60 } },
          tag: 'Khối ban đầu'
        },
        {
          label: 'Nếu tuổi ≤ 6 hoặc tuổi ≥ 60',
          block: { type: 'if', logic: 'hoặc', condA: { left: { var: 'tuổi' }, op: '≤', right: 6 }, condB: { left: { var: 'tuổi' }, op: '≥', right: 60 } },
          tag: 'Linh kiện'
        },
        {
          label: 'Nếu tuổi < 6 hoặc tuổi > 60',
          block: { type: 'if', logic: 'hoặc', condA: { left: { var: 'tuổi' }, op: '<', right: 6 }, condB: { left: { var: 'tuổi' }, op: '>', right: 60 } },
          tag: 'Linh kiện'
        }
      ],
      guidedBlocks: [
        { type: 'if', logic: 'và', condA: { left: { var: 'tuổi' }, op: '≤', right: 6 }, condB: { left: { var: 'tuổi' }, op: '≥', right: 60 } },
        { type: 'if', logic: 'hoặc', condA: { left: { var: 'tuổi' }, op: '≤', right: 6 }, condB: { left: { var: 'tuổi' }, op: '≥', right: 60 } },
        { type: 'if', logic: 'hoặc', condA: { left: { var: 'tuổi' }, op: '<', right: 6 }, condB: { left: { var: 'tuổi' }, op: '>', right: 60 } }
      ],
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 1 (5 tuổi) và Ca 2 (65 tuổi) — cả hai đều bị từ chối vé miễn phí (ra 0)!',
        'Tầng 2 (Khoanh vùng): Chỉ cần thỏa MỘT trong hai nhóm tuổi là được miễn phí nên phải dùng phép nối "hoặc".',
        'Tầng 3 (Cách sửa): Chọn khối #3 và thay bằng "Nếu tuổi ≤ 6 hoặc tuổi ≥ 60".'
      ],
      reasons: [
        { text: 'Hai khoảng rời nhau (≤ 6 và ≥ 60) phải nối bằng phép "hoặc" (chỉ cần đúng 1 vế); dùng "và" luôn Sai.', correct: true },
        { text: 'Phải dùng `< 6` và `> 60` mới đúng.', correct: false },
        { text: 'Cần đặt mặc định vé = 1 ngay từ đầu.', correct: false }
      ],
      why: 'Khi gộp hai nhóm đối tượng rời nhau (trẻ nhỏ hoặc người cao tuổi), phải dùng phép nối logic "hoặc" và giữ dấu ≤, ≥.'
    },

    {
      id: 'SC36', kind: 'Scratch', level: 'Trung bình', vizType: 'bars',
      orderBug: true,
      title: 'Tích lũy bậc chẵn đảo thứ tự trong vòng lặp',
      goal: 'Cộng n số chẵn đầu 2 + 4 + … + 2n bằng cách cộng `bậc` trước rồi mới tăng `bậc` thêm 2',
      desc: 'Biến `bậc` bắt đầu từ 2. Trong vòng lặp, máy lại tăng `bậc` lên +2 TRƯỚC khi cộng vào `tổng` nên bỏ lỡ số 2 và cộng lệch lên 4 + 6 + …!',
      tests: [[3, 12, 'Ca lộ lỗi (2+4+6)'], [1, 2, '1 lượt (2)'], [0, 0, 'Ca biên (0)'], [4, 20, '2+4+6+8']],
      inputSpec: parseSingleInt(0, 8, 'Nhập số lượt n (0–8)'),
      oracle: (n) => n * (n + 1),
      suspectBlockId: 'b5', suspectLine: 4,
      lineNote: 'Chọn khối #5 (Thay đổi bậc) rồi bấm "Đưa xuống ↓" để cộng `bậc` vào `tổng` trước, tăng `bậc` sau!',
      prediction: {
        testIndex: 1,
        question: 'Với n = 1 lượt, khi `bậc = 2` bị tăng +2 TRƯỚC rồi mới cộng vào tổng, kết quả sẽ ra mấy?',
        choices: ['2 (đúng)', '4 (tăng lên 4 trước khi cộng!)', '0'],
        correctChoice: 1,
        explain: 'Vì khối tăng `bậc + 2` chạy trước khối cộng `tổng`, số 2 bị nhảy qua thành 4 ngay lượt đầu!'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set', var: 'tổng', expr: 0, note: 'Tổng ban đầu = 0' },
        { id: 'b3', type: 'set', var: 'bậc', expr: 2, note: 'Số chẵn đầu tiên bậc = 2' },
        {
          id: 'b4', type: 'repeat', times: { input: 'n' }, counterVar: 'lượt',
          body: [
            { id: 'b5', type: 'change', var: 'bậc', delta: 2, note: 'Tăng bậc thêm 2' },
            { id: 'b6', type: 'change', var: 'tổng', delta: { var: 'bậc' }, note: 'Cộng bậc vào tổng' }
          ]
        },
        { id: 'b7', type: 'say', var: 'tổng' }
      ],
      palette: [
        { label: 'Thay đổi bậc một lượng 2', block: { type: 'change', var: 'bậc', delta: 2 }, tag: 'Khối ban đầu' },
        { label: 'Thay đổi tổng một lượng bậc', block: { type: 'change', var: 'tổng', delta: { var: 'bậc' } }, tag: 'Khối ban đầu' },
        { label: 'Thay đổi bậc một lượng 1', block: { type: 'change', var: 'bậc', delta: 1 }, tag: 'Linh kiện' }
      ],
      guidedSwaps: [
        { kind: 'none' },
        { kind: 'swap', blockId: 'b5', delta: 1 },
        { kind: 'replace', blockId: 'b5', block: { type: 'change', var: 'bậc', delta: 1 } }
      ],
      hints: [
        'Tầng 1 (Quan sát): Chạy từng bước Ca 2 (n = 1) — thấy `bậc` nhảy từ 2 thành 4 rồi mới cộng vào `tổng`!',
        'Tầng 2 (Khoanh vùng): Hai khối #5 và #6 trong thân vòng lặp bị đảo trình tự.',
        'Tầng 3 (Cách sửa): Chọn khối #5 ("Thay đổi bậc một lượng 2") và bấm nút "Đưa xuống ↓" để cộng trước rồi mới tăng bậc.'
      ],
      reasons: [
        { text: 'Khi đã khởi tạo `bậc = 2`, phải cộng `bậc` vào `tổng` trước rồi mới tăng `bậc + 2` cho lượt kế tiếp.', correct: true },
        { text: 'Chỉ cần đổi bước tăng thành 1.', correct: false },
        { text: 'Cần xóa khối khởi tạo `bậc = 2`.', correct: false }
      ],
      why: 'Trình tự dùng-trước-cập-nhật-sau trong vòng lặp bảo đảm giá trị khởi tạo `bậc = 2` được cộng đúng ở lượt đầu.'
    },

    {
      id: 'SC37', kind: 'Scratch', level: 'Trung bình', vizType: 'clock',
      vizConfig: { varName: 'nước', unit: 'lít', floor: 0 },
      title: 'Cảm biến bể nước sai điều kiện khóa sàn 0',
      goal: 'Bể có n lít, xả 4 giờ (mỗi giờ −3 lít); mực nước không bao giờ âm (nếu < 0 thì đặt về 0)',
      desc: 'Mỗi giờ van xả 3 lít trong 4 giờ liên tiếp. Khi bể cạn (< 0), cảm biến phải giữ mực nước ở sàn 0 lít, không được hiện số âm!',
      tests: [[5, 0, 'Cạn nước (kẹp sàn 0)'], [15, 3, 'Còn dư 3 lít (lộ lỗi)'], [12, 0, 'Vừa cạn đúng 0'], [20, 8, 'Còn dư 8 lít']],
      inputSpec: parseSingleInt(0, 30, 'Nhập lượng nước ban đầu n (0–30 lít)'),
      oracle: (n) => Math.max(0, n - 12),
      suspectBlockId: 'b5', suspectLine: 4,
      lineNote: 'Kiểm tra dấu so sánh trong khối khóa sàn mực nước: khi nào mới cần đặt `nước = 0`?',
      prediction: {
        testIndex: 1,
        question: 'Bể có 15 lít, sau 4 giờ xả 12 lít đáng lẽ còn 3 lít. Với lỗi `Nếu nước > 0` đặt về 0, kết quả ra mấy?',
        choices: ['3 lít', '0 lít (vừa dương đã bị xóa về 0!)', '-3 lít'],
        correctChoice: 1,
        explain: 'Điều kiện `nước > 0` làm bể vừa còn nước đã bị ép về 0, còn khi tụt xuống âm lại không hề được chặn!'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set', var: 'nước', expr: { input: 'n' }, note: 'Nạp lượng nước ban đầu' },
        {
          id: 'b3', type: 'repeat', times: 4, counterVar: 'giờ',
          body: [
            { id: 'b4', type: 'change', var: 'nước', delta: -3, note: 'Xả 3 lít mỗi giờ' },
            {
              id: 'b5', type: 'if', left: { var: 'nước' }, op: '>', right: 0,
              body: [{ id: 'b6', type: 'set', var: 'nước', expr: 0, note: 'Khóa sàn mực nước 0 lít' }]
            }
          ]
        },
        { id: 'b7', type: 'say', var: 'nước' }
      ],
      palette: [
        { label: 'Nếu nước > 0', block: { type: 'if', left: { var: 'nước' }, op: '>', right: 0 }, tag: 'Khối ban đầu' },
        { label: 'Nếu nước < 0', block: { type: 'if', left: { var: 'nước' }, op: '<', right: 0 }, tag: 'Linh kiện' },
        { label: 'Nếu nước = 0', block: { type: 'if', left: { var: 'nước' }, op: '=', right: 0 }, tag: 'Linh kiện' }
      ],
      guidedValues: ['>', '<', '='], guidedField: 'op',
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 1 (5 lít) — nước tụt xuống số âm, còn Ca 2 (15 lít) lại bị xóa về 0 ngay giờ đầu!',
        'Tầng 2 (Khoanh vùng): Chỉ khi mực nước tụt xuống dưới 0 (`nước < 0`) mới kẹp lại về 0.',
        'Tầng 3 (Cách sửa): Chọn khối #5 và thay bằng "Nếu nước < 0".'
      ],
      reasons: [
        { text: 'Khóa sàn không âm chỉ kích hoạt khi `nước < 0`; dùng `>` lại xóa sạch lượng nước dương đang còn.', correct: true },
        { text: 'Dùng `nước = 0` sẽ chặn được số âm.', correct: false },
        { text: 'Cần đổi van xả thành +3.', correct: false }
      ],
      why: 'Kỹ thuật kẹp sàn (clamping) kiểm tra giá trị vượt dưới ngưỡng (`< 0`) rồi đặt lại đúng mốc sàn 0.'
    },

    {
      id: 'SC38', kind: 'Scratch', level: 'Trung bình', vizType: 'robot_compass',
      title: 'Robot đi xuống nam bị rẽ ngang',
      goal: 'Quay xuống dưới (180°) và đi n ô theo trục y âm (Nói y = −n)',
      desc: 'Robot ở gốc (0, 0), hướng lên 0°. Cần quay ngược 180° để đi xuống phía nam (y giảm n).',
      tests: [[3, -3, 'Ca lộ lỗi'], [1, -1, '1 ô'], [4, -4, 'Ca mở rộng'], [0, 0, 'Ca biên (0)']],
      inputSpec: parseSingleInt(0, 4, 'Nhập số bước n (0–4)'),
      oracle: (n) => -n,
      suspectBlockId: 'b3', suspectLine: 2,
      lineNote: 'Từ 0° hướng lên: quay 90° chỉ đi ngang (y = 0); quay 180° mới hướng thẳng xuống dưới.',
      prediction: {
        testIndex: 0,
        question: 'Đang hướng 0°, quay 90° rồi đi 3 ô thì tọa độ y của robot bằng mấy?',
        choices: ['y = -3 (xuống dưới)', 'y = 0 (đi ngang sang phải!)', 'y = +3'],
        correctChoice: 1,
        explain: 'Quay 90° làm robot đi ngang dọc trục x nên y không hề đổi (y = 0).'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set_pose', x: 0, y: 0, dir: 0, note: 'Ở gốc (0, 0), hướng 0°' },
        { id: 'b3', type: 'turn', angle: 90 },
        { id: 'b4', type: 'move', steps: { input: 'n' } },
        { id: 'b5', type: 'say', var: 'y' }
      ],
      palette: [
        { label: 'Quay 90 độ', block: { type: 'turn', angle: 90 }, tag: 'Khối ban đầu' },
        { label: 'Quay 180 độ', block: { type: 'turn', angle: 180 }, tag: 'Linh kiện' },
        { label: 'Quay -90 độ', block: { type: 'turn', angle: -90 }, tag: 'Linh kiện' }
      ],
      guidedValues: [90, 180, -90], guidedField: 'angle',
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 1 — robot đi ngang sang phải làm y vẫn bằng 0!',
        'Tầng 2 (Khoanh vùng): Từ hướng lên (0°), muốn quay hẳn xuống dưới phải xoay 180°.',
        'Tầng 3 (Cách sửa): Chọn khối #3 và thay bằng "Quay 180 độ".'
      ],
      reasons: [
        { text: 'Quay 180° đổi từ hướng lên 0° thành hướng xuống 180° để đi theo trục y âm.', correct: true },
        { text: 'Quay −90° giúp robot đi xuống dưới.', correct: false },
        { text: 'Cần đọc tọa độ x thay vì y.', correct: false }
      ],
      why: 'Góc 180° hướng thẳng xuống dưới nên di chuyển n ô làm y = −n.'
    },

    {
      id: 'SC39', kind: 'Scratch', level: 'Nâng cao', vizType: 'grid',
      multiBug: true,
      vizConfig: { targetCols: 3, countVar: 'đen', unit: 'ô đen', checkerboard: true },
      title: 'Bàn cờ caro sai công thức và màu ô',
      goal: 'Đếm số ô đen trên bàn cờ n hàng × 3 cột, biết ô (hàng, cột) màu đen khi (hàng + cột) chia hết cho 2',
      desc: 'Bàn cờ caro tô xen kẽ đen – trắng: ô có tổng `hàng + cột` là số chẵn sẽ tô màu đen. Chương trình đang có HAI lỗi độc lập!',
      tests: [[1, 2, 'Bắt Lỗi 1 & 2 (1 hàng)'], [2, 3, 'Bắt Lỗi 1 (2 hàng)'], [3, 5, 'Bắt Lỗi 2 (3 hàng)'], [4, 6, '4 hàng caro']],
      inputSpec: parseSingleInt(0, 5, 'Nhập số hàng bàn cờ n (0–5)'),
      oracle: (n) => { let d = 0; for (let r = 1; r <= n; r++) for (let c = 1; c <= 3; c++) if ((r + c) % 2 === 0) d++; return d; },
      suspectBlockId: 'b5', suspectBlockIds: ['b5', 'b6'], suspectLine: 4,
      lineNote: 'Kiểm tra cả phép tính tọa độ ô ở khối #5 (`hàng + cột` hay `hàng × cột`) và điều kiện chẵn/lẻ ở khối #6!',
      prediction: {
        testIndex: 1,
        question: 'Trên bàn cờ 2 hàng × 3 cột (có 3 ô đen), chương trình ĐANG LỖI tính `hàng × cột` và lọc lẻ sẽ đếm được mấy ô?',
        choices: ['3 ô đen (đúng)', '2 ô (hàng 2 toàn tích chẵn nên bị bỏ sạch!)', '6 ô'],
        correctChoice: 1,
        explain: 'Ở hàng 2, tích 2×1=2, 2×2=4, 2×3=6 đều chẵn nên lọc lẻ đếm 0 ô, làm tổng chỉ ra 2 thay vì 3!'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set', var: 'đen', expr: 0, note: 'Khởi tạo số ô đen = 0' },
        {
          id: 'b3', type: 'repeat', times: { input: 'n' }, counterVar: 'hàng',
          body: [{
            id: 'b4', type: 'repeat', times: 3, counterVar: 'cột',
            body: [
              { id: 'b5', type: 'set', var: 'tổng', expr: { op: '×', left: { var: 'hàng' }, right: { var: 'cột' } }, note: 'Tính chỉ số ô' },
              {
                id: 'b6', type: 'if', left: { op: '%', left: { var: 'tổng' }, right: 2 }, op: '=', right: 1,
                body: [{ id: 'b7', type: 'change', var: 'đen', delta: 1, note: 'Đếm 1 ô đen' }]
              }
            ]
          }]
        },
        { id: 'b8', type: 'say', var: 'đen' }
      ],
      palette: [
        { label: 'Đặt tổng thành hàng × cột', block: { type: 'set', var: 'tổng', expr: { op: '×', left: { var: 'hàng' }, right: { var: 'cột' } } }, tag: 'Khối ban đầu' },
        { label: 'Đặt tổng thành hàng + cột', block: { type: 'set', var: 'tổng', expr: { op: '+', left: { var: 'hàng' }, right: { var: 'cột' } } }, tag: 'Linh kiện' },
        { label: 'Nếu tổng chia dư 2 = 1', block: { type: 'if', left: { op: '%', left: { var: 'tổng' }, right: 2 }, op: '=', right: 1 }, tag: 'Khối ban đầu' },
        { label: 'Nếu tổng chia dư 2 = 0', block: { type: 'if', left: { op: '%', left: { var: 'tổng' }, right: 2 }, op: '=', right: 0 }, tag: 'Linh kiện' }
      ],
      bugs: [
        {
          id: 'A',
          label: 'Lỗi 1 · Công thức tọa độ ô (Khối #5)',
          blockId: 'b5',
          catchTests: [1, 3],
          hint: 'Lỗi 1 ở khối #5: quy luật caro dựa vào TỔNG `hàng + cột`, không phải tích `hàng × cột`.',
          fixBlock: { type: 'set', var: 'tổng', expr: { op: '+', left: { var: 'hàng' }, right: { var: 'cột' } } }
        },
        {
          id: 'B',
          label: 'Lỗi 2 · Điều kiện ô đen chẵn (Khối #6)',
          blockId: 'b6',
          catchTests: [0, 2],
          hint: 'Lỗi 2 ở khối #6: ô đen có tổng CHẴN (`tổng chia dư 2 = 0`), còn dư 1 đang đếm ô trắng!',
          fixBlock: { type: 'if', left: { op: '%', left: { var: 'tổng' }, right: 2 }, op: '=', right: 0 }
        }
      ],
      hints: [
        'Tầng 1 (Lỗi 1 · Ca 2): Với bàn cờ 2 hàng, `hàng × cột` không tạo hình caro xen kẽ; phải dùng `hàng + cột` ở khối #5.',
        'Tầng 2 (Lỗi 2 · Ca 1 & Ca 3): Nếu chỉ sửa thành `hàng + cột`, Ca 1 (1 hàng) chỉ đếm ra 1 ô trắng (1,2) thay vì 2 ô đen (1,1) và (1,3)!',
        'Tầng 3 (Kết hợp cả 2): Sửa khối #5 thành "Đặt tổng thành hàng + cột" VÀ sửa khối #6 thành "Nếu tổng chia dư 2 = 0".'
      ],
      reasons: [
        { text: 'Bàn cờ caro xen kẽ tuân theo tính chẵn lẻ của tổng `hàng + cột`; cần sửa cả phép cộng ở khối #5 lẫn lọc số chẵn `= 0` ở khối #6.', correct: true },
        { text: 'Chỉ cần sửa khối #5 thành `hàng + cột` là đạt.', correct: false },
        { text: 'Chỉ cần đổi vòng lặp trong thành 2 cột.', correct: false }
      ],
      why: 'Ô đen bàn cờ caro thỏa `(hàng + cột) % 2 = 0`: hàng lẻ có 2 ô đen (cột 1, 3), hàng chẵn có 1 ô đen (cột 2).'
    },

    {
      id: 'SC40', kind: 'Scratch', level: 'Nâng cao', vizType: 'stars',
      multiBug: true,
      vizConfig: { varName: 'điểm', unit: 'điểm thưởng' },
      title: 'Điểm bậc thang sai cả khởi đầu lẫn bước cộng',
      goal: 'Tính tổng điểm bậc thang 1 + 2 + … + n qua n màn chơi (n = 0 → 0 điểm)',
      desc: 'Qua mỗi màn chơi thứ 1, 2, …, n, em được cộng số điểm bằng đúng số thứ tự màn (`bước`). Hiện có HAI lỗi ở hai khối khác nhau!',
      tests: [[0, 0, 'Bắt Lỗi 1 (biên 0)'], [4, 10, 'Bắt Lỗi 2 (1+2+3+4)'], [1, 1, '1 màn'], [5, 15, '1+2+3+4+5']],
      inputSpec: parseSingleInt(0, 8, 'Nhập số màn chơi n (0–8)'),
      oracle: (n) => (n * (n + 1)) / 2,
      suspectBlockId: 'b2', suspectBlockIds: ['b2', 'b6'], suspectLine: 1,
      lineNote: 'Kiểm tra cả khối khởi tạo `điểm` #2 (khi chưa chơi màn nào) và khối cộng điểm #6 trong vòng lặp!',
      prediction: {
        testIndex: 0,
        question: 'Khi n = 0 màn chơi, chương trình ĐANG LỖI sẽ báo bao nhiêu điểm?',
        choices: ['0 điểm', '1 điểm (khởi tạo dư 1 ngay từ khối #2!)', '4 điểm'],
        correctChoice: 1,
        explain: 'Khối #2 đặt sẵn điểm = 1 làm mọi ca đều dư 1; chưa hết, khối #6 còn chỉ cộng cứng +1 thay vì cộng biến `bước`!'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set', var: 'điểm', expr: 1, note: 'Khởi tạo tổng điểm' },
        { id: 'b3', type: 'set', var: 'bước', expr: 0, note: 'Số thứ tự màn = 0' },
        {
          id: 'b4', type: 'repeat', times: { input: 'n' }, counterVar: 'lượt',
          body: [
            { id: 'b5', type: 'change', var: 'bước', delta: 1, note: 'Tăng số thứ tự màn' },
            { id: 'b6', type: 'change', var: 'điểm', delta: 1, note: 'Cộng điểm màn này' }
          ]
        },
        { id: 'b7', type: 'say', var: 'điểm' }
      ],
      palette: [
        { label: 'Đặt điểm thành 1', block: { type: 'set', var: 'điểm', expr: 1 }, tag: 'Khối ban đầu' },
        { label: 'Đặt điểm thành 0', block: { type: 'set', var: 'điểm', expr: 0 }, tag: 'Linh kiện' },
        { label: 'Thay đổi điểm một lượng 1', block: { type: 'change', var: 'điểm', delta: 1 }, tag: 'Khối ban đầu' },
        { label: 'Thay đổi điểm một lượng bước', block: { type: 'change', var: 'điểm', delta: { var: 'bước' } }, tag: 'Linh kiện' }
      ],
      bugs: [
        {
          id: 'A',
          label: 'Lỗi 1 · Điểm khởi đầu dư 1 (Khối #2)',
          blockId: 'b2',
          catchTests: [0, 2],
          hint: 'Lỗi 1 ở khối #2: khi chưa chơi màn nào (n = 0) điểm phải là 0 (`Đặt điểm thành 0`), không phải 1.',
          fixBlock: { type: 'set', var: 'điểm', expr: 0 }
        },
        {
          id: 'B',
          label: 'Lỗi 2 · Cộng hằng 1 thay vì biến bước (Khối #6)',
          blockId: 'b6',
          catchTests: [1, 3],
          hint: 'Lỗi 2 ở khối #6: mỗi màn phải cộng đúng biến `bước` (`Thay đổi điểm một lượng bước`), không cộng cứng 1.',
          fixBlock: { type: 'change', var: 'điểm', delta: { var: 'bước' } }
        }
      ],
      hints: [
        'Tầng 1 (Lỗi 1 · Ca 1): Chạy n = 0 — chưa chơi màn nào nhưng điểm đã là 1 do khối #2 khởi tạo sai.',
        'Tầng 2 (Lỗi 2 · Ca 2): Sửa điểm = 0 xong chạy n = 4 lại chỉ ra 4 thay vì 10 vì khối #6 cộng cứng +1 thay vì cộng `bước`!',
        'Tầng 3 (Kết hợp cả 2): Sửa khối #2 thành "Đặt điểm thành 0" VÀ sửa khối #6 thành "Thay đổi điểm một lượng bước".'
      ],
      reasons: [
        { text: 'Phải vừa khởi tạo `điểm = 0` (để n = 0 đúng bằng 0) vừa cộng biến `bước` ở mỗi lượt để tạo tổng 1 + 2 + … + n.', correct: true },
        { text: 'Chỉ cần thay khối #6 thành cộng `bước` là đủ.', correct: false },
        { text: 'Chỉ cần sửa `điểm = 0` ở khối #2 là đủ.', correct: false }
      ],
      why: 'Cộng dồn dãy tăng bậc 1 + 2 + … + n đòi hỏi điểm bắt đầu bằng 0 và mỗi lượt cộng đúng biến đếm `bước`.'
    },

    /* ===================== LÔ 5 SCRATCH (SC41–SC50: 4 Dễ · 4 Trung bình · 2 Nâng cao) ===================== */
    {
      id: 'SC41', kind: 'Scratch', level: 'Dễ', vizType: 'candies',
      vizConfig: { varName: 'cam', iterVar: 'túi', perItem: 5, itemLabel: 'túi cam (5 quả/túi)', unit: 'quả cam' },
      title: 'Giỏ cam đếm thiếu mỗi túi',
      goal: 'Tổng số cam trong n túi, mỗi túi 5 quả (5 × n)',
      desc: 'Bác nông dân đóng n túi cam, mỗi túi có đúng 5 quả. Hãy sửa lượng cộng mỗi túi.',
      tests: [[3, 15, 'Ca lộ lỗi'], [1, 5, '1 túi'], [0, 0, 'Ca biên (0)'], [4, 20, 'Ca mở rộng']],
      inputSpec: parseSingleInt(0, 10, 'Nhập số túi cam n (0–10)'),
      oracle: (n) => n * 5,
      suspectBlockId: 'b4', suspectLine: 3,
      lineNote: 'Mỗi túi có 5 quả cam — kiểm tra số cộng thêm trong vòng lặp.',
      prediction: {
        testIndex: 0,
        question: 'Với 3 túi (mỗi túi 5 quả), khối đang cộng +4 sẽ đếm ra mấy quả?',
        choices: ['15 quả', '12 quả (thiếu 1 quả mỗi túi!)', '9 quả'],
        correctChoice: 1,
        explain: '3 túi × 4 quả = 12 quả, thiếu 3 quả so với 15 quả thực tế.'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set', var: 'cam', expr: 0, note: 'Giỏ ban đầu 0 quả' },
        {
          id: 'b3', type: 'repeat', times: { input: 'n' }, counterVar: 'túi',
          body: [{ id: 'b4', type: 'change', var: 'cam', delta: 4, note: 'Cộng cam từ túi' }]
        },
        { id: 'b5', type: 'say', var: 'cam' }
      ],
      palette: [
        { label: 'Thay đổi cam một lượng 4', block: { type: 'change', var: 'cam', delta: 4 }, tag: 'Khối ban đầu' },
        { label: 'Thay đổi cam một lượng 5', block: { type: 'change', var: 'cam', delta: 5 }, tag: 'Linh kiện' },
        { label: 'Thay đổi cam một lượng 6', block: { type: 'change', var: 'cam', delta: 6 }, tag: 'Linh kiện' }
      ],
      guidedValues: [4, 5, 6], guidedField: 'delta',
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 2 (1 túi) — đáng ra 5 quả nhưng máy ra 4 quả.',
        'Tầng 2 (Khoanh vùng): Lượng cộng mỗi lượt trong vòng lặp đang bị hụt 1.',
        'Tầng 3 (Cách sửa): Chọn khối #4 và thay bằng "Thay đổi cam một lượng 5".'
      ],
      reasons: [
        { text: 'Mỗi túi có 5 quả cam nên cần cộng đúng 5 vào biến cam ở mỗi lượt.', correct: true },
        { text: 'Cần cộng 6 quả mỗi túi.', correct: false },
        { text: 'Cần đặt cam ban đầu thành 1.', correct: false }
      ],
      why: 'Mỗi túi 5 quả lặp n lần cho tổng đúng 5 × n quả cam.'
    },

    {
      id: 'SC42', kind: 'Scratch', level: 'Dễ', vizType: 'door',
      vizConfig: { varName: 'tải', doorVar: 'qua', threshold: 8, label: 'TẢI TRỌNG (tấn)', ruleText: 'Tối đa 8 tấn (≤ 8) được qua cầu' },
      title: 'Cầu chặn nhầm xe đúng 8 tấn',
      goal: 'Xe nặng từ 8 tấn trở xuống (tải ≤ 8): được qua (1), nặng hơn: cấm (0)',
      desc: 'Biển báo cầu ghi tải trọng tối đa 8 tấn. Xe đúng 8 tấn vẫn được phép qua cầu (1).',
      tests: [[8, 1, 'Ca biên (8 tấn)'], [9, 0, 'Quá tải'], [5, 1, 'Nhẹ an toàn'], [12, 0, 'Rất nặng']],
      inputSpec: parseSingleInt(1, 20, 'Nhập tải trọng xe n (1–20 tấn)'),
      oracle: (n) => (n <= 8 ? 1 : 0),
      initialEnv: (n) => ({ 'tải': n }),
      suspectBlockId: 'b3', suspectLine: 2,
      lineNote: 'Kiểm tra phép so sánh với mốc 8 tấn: "tối đa 8" nghĩa là ≤ 8.',
      prediction: {
        testIndex: 0,
        question: 'Xe nặng đúng 8 tấn, điều kiện đang lỗi `tải < 8` có cho qua không?',
        choices: ['Được qua (1)', 'Bị chặn (0 — bỏ sót mốc 8 tấn!)', '8'],
        correctChoice: 1,
        explain: '8 < 8 là Sai nên xe đúng 8 tấn bị chặn oan.'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set', var: 'qua', expr: 0, note: 'Mặc định chưa mở (0)' },
        {
          id: 'b3', type: 'if', left: { var: 'tải' }, op: '<', right: 8,
          body: [{ id: 'b4', type: 'set', var: 'qua', expr: 1, note: 'Cho xe qua (1)' }]
        },
        { id: 'b5', type: 'say', var: 'qua' }
      ],
      palette: [
        { label: 'Nếu tải < 8', block: { type: 'if', left: { var: 'tải' }, op: '<', right: 8 }, tag: 'Khối ban đầu' },
        { label: 'Nếu tải ≤ 8', block: { type: 'if', left: { var: 'tải' }, op: '≤', right: 8 }, tag: 'Linh kiện' },
        { label: 'Nếu tải ≥ 8', block: { type: 'if', left: { var: 'tải' }, op: '≥', right: 8 }, tag: 'Linh kiện' }
      ],
      guidedValues: ['<', '≤', '≥'], guidedField: 'op',
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 1 (8 tấn) — cổng cầu vẫn đóng (0).',
        'Tầng 2 (Khoanh vùng): "Tối đa 8 tấn" gồm cả trường hợp bằng 8 (≤ 8).',
        'Tầng 3 (Cách sửa): Chọn khối #3 và thay bằng "Nếu tải ≤ 8".'
      ],
      reasons: [
        { text: 'Phép `≤ 8` cho phép cả xe nặng đúng 8 tấn qua cầu, còn `< 8` bỏ sót mốc 8.', correct: true },
        { text: 'Phải dùng `≥ 8` mới an toàn.', correct: false },
        { text: 'Cần đặt qua = 1 ngay từ đầu.', correct: false }
      ],
      why: 'Giới hạn "tối đa 8" nghĩa là nhỏ hơn hoặc bằng 8 (≤ 8).'
    },

    {
      id: 'SC43', kind: 'Scratch', level: 'Dễ', vizType: 'clock',
      vizConfig: { varName: 'mốc', unit: 'bậc' },
      title: 'Thang đếm lùi 3 bậc sai',
      goal: 'Từ bậc n lùi xuống đúng 3 bậc (n − 3)',
      desc: 'Nhân vật đang ở bậc thang n. Khi bấm nút Xuống nhanh, phải lùi xuống đúng 3 bậc.',
      tests: [[10, 7, 'Ca lộ lỗi'], [3, 0, 'Ca biên (về 0)'], [15, 12, 'Ca mở rộng'], [6, 3, 'Ca nhỏ']],
      inputSpec: parseSingleInt(3, 40, 'Nhập bậc hiện tại n (3–40)'),
      oracle: (n) => n - 3,
      suspectBlockId: 'b3', suspectLine: 2,
      lineNote: 'Kiểm tra lượng trừ ở khối Thay đổi mốc.',
      prediction: {
        testIndex: 0,
        question: 'Đang ở bậc 10, khối đang trừ −1 sẽ đưa nhân vật xuống bậc mấy?',
        choices: ['Bậc 7', 'Bậc 9 (mới lùi 1 bậc!)', 'Bậc 13'],
        correctChoice: 1,
        explain: 'Thay đổi −1 chỉ giảm 10 xuống 9 thay vì lùi 3 bậc xuống 7.'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm nút' },
        { id: 'b2', type: 'set', var: 'mốc', expr: { input: 'n' }, note: 'Bậc hiện tại' },
        { id: 'b3', type: 'change', var: 'mốc', delta: -1, note: 'Lùi bậc thang' },
        { id: 'b4', type: 'say', var: 'mốc' }
      ],
      palette: [
        { label: 'Thay đổi mốc một lượng -1', block: { type: 'change', var: 'mốc', delta: -1 }, tag: 'Khối ban đầu' },
        { label: 'Thay đổi mốc một lượng -3', block: { type: 'change', var: 'mốc', delta: -3 }, tag: 'Linh kiện' },
        { label: 'Thay đổi mốc một lượng 3', block: { type: 'change', var: 'mốc', delta: 3 }, tag: 'Linh kiện' }
      ],
      guidedValues: [-1, -3, 3], guidedField: 'delta',
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 2 (bậc 3) — đáng ra xuống bậc 0 nhưng mới xuống bậc 2.',
        'Tầng 2 (Khoanh vùng): Lượng giảm phải là −3 chứ không phải −1.',
        'Tầng 3 (Cách sửa): Chọn khối #3 và thay bằng "Thay đổi mốc một lượng -3".'
      ],
      reasons: [
        { text: 'Lùi 3 bậc cần thay đổi một lượng −3; −1 chỉ lùi 1 bậc, còn +3 là đi lên.', correct: true },
        { text: 'Phải dùng lượng +3.', correct: false },
        { text: 'Cần đặt mốc thành 3.', correct: false }
      ],
      why: 'Giảm 3 đơn vị từ giá trị n tương ứng thay đổi một lượng −3.'
    },

    {
      id: 'SC44', kind: 'Scratch', level: 'Dễ', vizType: 'stars',
      vizConfig: { varName: 'điểm', unit: 'điểm' },
      title: 'Bảng điểm cộng sẵn nhầm 3',
      goal: 'Ghi n lượt, mỗi lượt 3 điểm (tổng 3 × n)',
      desc: 'Trò chơi ném bóng bắt đầu từ 0 điểm. Mỗi lần ném trúng (lặp n lượt) được cộng 3 điểm.',
      tests: [[3, 9, 'Ca lộ lỗi'], [0, 0, 'Ca biên (0)'], [1, 3, '1 lượt'], [4, 12, 'Ca mở rộng']],
      inputSpec: parseSingleInt(0, 8, 'Nhập số lần ném trúng n (0–8)'),
      oracle: (n) => n * 3,
      suspectBlockId: 'b2', suspectLine: 1,
      lineNote: 'Kiểm tra điểm khởi đầu trước khi ném bóng.',
      prediction: {
        testIndex: 0,
        question: 'Ném trúng 3 lần, bảng điểm khởi tạo từ 3 sẽ hiện mấy điểm?',
        choices: ['9 điểm', '12 điểm (dư 3 điểm ban đầu!)', '6 điểm'],
        correctChoice: 1,
        explain: 'Chưa ném đã có 3 điểm, cộng thêm 3 × 3 = 9 nên thành 12 điểm.'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set', var: 'điểm', expr: 3, note: 'Điểm ban đầu' },
        {
          id: 'b3', type: 'repeat', times: { input: 'n' }, counterVar: 'lượt',
          body: [{ id: 'b4', type: 'change', var: 'điểm', delta: 3, note: 'Cộng 3 điểm' }]
        },
        { id: 'b5', type: 'say', var: 'điểm' }
      ],
      palette: [
        { label: 'Đặt điểm thành 3', block: { type: 'set', var: 'điểm', expr: 3 }, tag: 'Khối ban đầu' },
        { label: 'Đặt điểm thành 0', block: { type: 'set', var: 'điểm', expr: 0 }, tag: 'Linh kiện' },
        { label: 'Đặt điểm thành 1', block: { type: 'set', var: 'điểm', expr: 1 }, tag: 'Linh kiện' }
      ],
      guidedValues: [3, 0, 1], guidedField: 'expr',
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 2 (n = 0) — chưa ném lần nào mà đã có 3 điểm!',
        'Tầng 2 (Khoanh vùng): Điểm bắt đầu phải đặt về 0 trước vòng lặp.',
        'Tầng 3 (Cách sửa): Chọn khối #2 và thay bằng "Đặt điểm thành 0".'
      ],
      reasons: [
        { text: 'Bảng điểm khi chưa chơi phải khởi tạo bằng 0; đặt bằng 3 làm tổng luôn dư 3.', correct: true },
        { text: 'Mỗi lượt chỉ nên cộng 1 điểm.', correct: false },
        { text: 'Cần đặt điểm ban đầu thành 1.', correct: false }
      ],
      why: 'Tổng điểm bằng 3 × n đòi hỏi giá trị khởi tạo bằng 0.'
    },

    {
      id: 'SC45', kind: 'Scratch', level: 'Trung bình', vizType: 'number_strip',
      vizConfig: { rule: 'ge5', resultVar: 'đếm' },
      title: 'Đếm lượt chạm mốc trong vòng lặp bỏ sót 5',
      goal: 'Lặp n lượt (1..n), đếm xem có bao nhiêu lượt có số thứ tự từ 5 trở lên (lượt ≥ 5)',
      desc: 'Từ lượt thứ 5 trở đi mỗi lượt được tính 1 điểm thưởng. Chương trình lặp n lượt nhưng đang bỏ sót chính lượt số 5!',
      tests: [[5, 1, 'Ca biên (lượt 5)'], [7, 3, '7 lượt (5, 6, 7)'], [4, 0, 'Dưới ngưỡng'], [9, 5, 'Ca mở rộng']],
      inputSpec: parseSingleInt(0, 10, 'Nhập số lượt n (0–10)'),
      oracle: (n) => Math.max(0, n - 4),
      suspectBlockId: 'b4', suspectLine: 3,
      lineNote: 'Kiểm tra dấu so sánh bên trong vòng lặp khi biến `lượt` chạm đúng 5.',
      prediction: {
        testIndex: 0,
        question: 'Với n = 5 lượt, điều kiện đang lỗi `lượt > 5` sẽ đếm được mấy lượt đạt mốc?',
        choices: ['1 lượt (lượt 5)', '0 lượt (bỏ sót chính lượt số 5!)', '5 lượt'],
        correctChoice: 1,
        explain: 'Với 5 lượt (1, 2, 3, 4, 5), không có số nào lớn hơn hẳn 5 nên đếm ra 0 thay vì 1!'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set', var: 'đếm', expr: 0, note: 'Khởi tạo bộ đếm = 0' },
        {
          id: 'b3', type: 'repeat', times: { input: 'n' }, counterVar: 'lượt',
          body: [{
            id: 'b4', type: 'if', left: { var: 'lượt' }, op: '>', right: 5,
            body: [{ id: 'b5', type: 'change', var: 'đếm', delta: 1, note: 'Tăng đếm thêm 1' }]
          }]
        },
        { id: 'b6', type: 'say', var: 'đếm' }
      ],
      palette: [
        { label: 'Nếu lượt > 5', block: { type: 'if', left: { var: 'lượt' }, op: '>', right: 5 }, tag: 'Khối ban đầu' },
        { label: 'Nếu lượt ≥ 5', block: { type: 'if', left: { var: 'lượt' }, op: '≥', right: 5 }, tag: 'Linh kiện' },
        { label: 'Nếu lượt < 5', block: { type: 'if', left: { var: 'lượt' }, op: '<', right: 5 }, tag: 'Linh kiện' }
      ],
      guidedValues: ['>', '≥', '<'], guidedField: 'op',
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 1 (n = 5) từng bước — đến lượt 5 điều kiện `lượt > 5` báo Sai!',
        'Tầng 2 (Khoanh vùng): "Từ lượt 5 trở đi" gồm cả lượt 5 nên phải dùng `≥ 5`.',
        'Tầng 3 (Cách sửa): Chọn khối #4 và thay bằng "Nếu lượt ≥ 5".'
      ],
      reasons: [
        { text: 'Điều kiện bên trong vòng lặp cần `lượt ≥ 5` để tính cả lượt số 5 và các lượt sau đó.', correct: true },
        { text: 'Cần dùng `lượt < 5`.', correct: false },
        { text: 'Phải khởi tạo `đếm = 1`.', correct: false }
      ],
      why: 'Kết hợp vòng lặp và điều kiện lọc mốc biên luôn cần dấu ≥ khi tính "từ mốc trở đi".'
    },

    {
      id: 'SC46', kind: 'Scratch', level: 'Trung bình', vizType: 'bars',
      title: 'Thưởng chuyên cần kiểm tra nhầm biến trạng thái',
      goal: 'Mỗi buổi đi học được 2 điểm; chỉ thưởng thêm +5 điểm nếu số buổi ≥ 5',
      desc: 'Em tham gia n buổi câu lạc bộ (mỗi buổi +2 điểm). Nếu đi từ 5 buổi trở lên mới được thưởng thêm +5 điểm, nhưng khối điều kiện lại đi kiểm tra biến `điểm` thay vì `buổi`!',
      tests: [[3, 6, 'Ca lộ lỗi (3 buổi, 6 điểm)'], [5, 15, 'Ca biên (5 buổi + thưởng)'], [2, 4, 'Dưới ngưỡng'], [6, 17, '6 buổi + thưởng']],
      inputSpec: parseSingleInt(0, 12, 'Nhập số buổi học n (0–12)'),
      oracle: (n) => 2 * n + (n >= 5 ? 5 : 0),
      suspectBlockId: 'b4', suspectLine: 3,
      lineNote: 'So sánh biến đang kiểm tra trong khối `Nếu`: đề yêu cầu kiểm tra số `buổi ≥ 5`, không phải `điểm ≥ 5`!',
      prediction: {
        testIndex: 0,
        question: 'Đi học 3 buổi (được 6 điểm), vì khối kiểm tra nhầm `điểm ≥ 5` nên máy sẽ cộng tổng bao nhiêu điểm?',
        choices: ['6 điểm (chưa đủ 5 buổi)', '11 điểm (thưởng oan +5 vì điểm = 6 ≥ 5!)', '5 điểm'],
        correctChoice: 1,
        explain: 'Mới đi 3 buổi nhưng `điểm = 6 ≥ 5` nên bị thưởng oan thêm 5 thành 11 điểm!'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set', var: 'buổi', expr: { input: 'n' }, note: 'Ghi số buổi đi học' },
        { id: 'b3', type: 'set', var: 'điểm', expr: { op: '×', left: { var: 'buổi' }, right: 2 }, note: 'Mỗi buổi 2 điểm' },
        {
          id: 'b4', type: 'if', left: { var: 'điểm' }, op: '≥', right: 5,
          body: [{ id: 'b5', type: 'change', var: 'điểm', delta: 5, note: 'Cộng thưởng chuyên cần +5' }]
        },
        { id: 'b6', type: 'say', var: 'điểm' }
      ],
      palette: [
        { label: 'Nếu điểm ≥ 5', block: { type: 'if', left: { var: 'điểm' }, op: '≥', right: 5 }, tag: 'Khối ban đầu' },
        { label: 'Nếu buổi ≥ 5', block: { type: 'if', left: { var: 'buổi' }, op: '≥', right: 5 }, tag: 'Linh kiện' },
        { label: 'Nếu buổi > 5', block: { type: 'if', left: { var: 'buổi' }, op: '>', right: 5 }, tag: 'Linh kiện' }
      ],
      guidedBlocks: [
        { type: 'if', left: { var: 'điểm' }, op: '≥', right: 5 },
        { type: 'if', left: { var: 'buổi' }, op: '≥', right: 5 },
        { type: 'if', left: { var: 'buổi' }, op: '>', right: 5 }
      ],
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 1 (3 buổi) — chưa đủ 5 buổi nhưng vẫn vào nhánh thưởng +5!',
        'Tầng 2 (Khoanh vùng): Biến `điểm` đã nhân đôi nên đạt 6 khi mới 3 buổi; điều kiện phải xét biến `buổi`.',
        'Tầng 3 (Cách sửa): Chọn khối #4 và thay bằng "Nếu buổi ≥ 5".'
      ],
      reasons: [
        { text: 'Điều kiện thưởng phụ thuộc số `buổi ≥ 5`; kiểm tra nhầm biến `điểm` khiến 3 buổi (6 điểm) đã bị thưởng sớm.', correct: true },
        { text: 'Cần đổi điều kiện thành `buổi > 5` (sẽ bỏ sót đúng 5 buổi).', correct: false },
        { text: 'Cần bỏ phép nhân 2 ở khối #3.', correct: false }
      ],
      why: 'Khi chương trình có nhiều biến trạng thái (`buổi` và `điểm`), phải kiểm tra đúng biến mang ý nghĩa điều kiện.'
    },

    {
      id: 'SC47', kind: 'Scratch', level: 'Trung bình', vizType: 'robot_compass',
      vizConfig: { mode: 'rect_area', goalY: 2, showGoalFromInput: true },
      title: 'Robot quét hình chữ nhật dịch nhầm trục tọa độ',
      goal: 'Đi ngang x = n ô rồi đi lên y = 2 ô; tính diện tích khung quét x × y = 2n',
      desc: 'Robot xuất phát (0, 0), cần di chuyển sang phải n ô (trục x) rồi đi lên 2 ô (trục y) để tạo khung chữ nhật diện tích x × y. Khối thứ hai lại cộng nhầm vào trục x!',
      tests: [[4, 8, 'Ca lộ lỗi (4 × 2)'], [1, 2, '1 × 2'], [0, 0, 'Ca biên (0)'], [5, 10, '5 × 2']],
      inputSpec: parseSingleInt(0, 5, 'Nhập chiều ngang n (0–5)'),
      oracle: (n) => n * 2,
      suspectBlockId: 'b4', suspectLine: 3,
      lineNote: 'Kiểm tra tên biến tọa độ ở khối #4: cần dịch lên trục `y`, không phải tiếp tục dịch trục `x`!',
      prediction: {
        testIndex: 0,
        question: 'Với n = 4, vì cả hai khối đều cộng vào `x` (nên y = 0), diện tích `s = x × y` sẽ bằng mấy?',
        choices: ['8 (4 × 2)', '0 (vì y vẫn bằng 0 nên 6 × 0 = 0!)', '6'],
        correctChoice: 1,
        explain: 'Cả hai khối đều đổi x nên robot dừng ở (6, 0) với y = 0, kéo theo diện tích x × y = 0!'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set_pose', x: 0, y: 0, dir: 0, note: 'Đặt robot ở gốc (0, 0)' },
        { id: 'b3', type: 'change', var: 'x', delta: { input: 'n' }, note: 'Đi ngang n ô theo trục x' },
        { id: 'b4', type: 'change', var: 'x', delta: 2, note: 'Đi lên 2 ô theo trục y' },
        { id: 'b5', type: 'set', var: 's', expr: { op: '×', left: { var: 'x' }, right: { var: 'y' } }, note: 'Tính diện tích x × y' },
        { id: 'b6', type: 'say', var: 's' }
      ],
      palette: [
        { label: 'Thay đổi x một lượng 2', block: { type: 'change', var: 'x', delta: 2 }, tag: 'Khối ban đầu' },
        { label: 'Thay đổi y một lượng 2', block: { type: 'change', var: 'y', delta: 2 }, tag: 'Linh kiện' },
        { label: 'Thay đổi y một lượng 1', block: { type: 'change', var: 'y', delta: 1 }, tag: 'Linh kiện' }
      ],
      guidedBlocks: [
        { type: 'change', var: 'x', delta: 2 },
        { type: 'change', var: 'y', delta: 2 },
        { type: 'change', var: 'y', delta: 1 }
      ],
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 1 (n = 4) — nhìn sa bàn thấy robot trượt ngang sang (6, 0) mà không hề đi lên!',
        'Tầng 2 (Khoanh vùng): Trục đi lên trên là trục `y`, không phải trục `x`.',
        'Tầng 3 (Cách sửa): Chọn khối #4 và thay bằng "Thay đổi y một lượng 2".'
      ],
      reasons: [
        { text: 'Đi lên 2 ô phải thay đổi trục `y` một lượng 2 để tọa độ là (n, 2) và diện tích x × y = 2n.', correct: true },
        { text: 'Chỉ cần thay đổi `y` một lượng 1.', correct: false },
        { text: 'Phải tính diện tích bằng `x + y`.', correct: false }
      ],
      why: 'Trên hệ trục tọa độ 2D, trục ngang là `x` và trục đứng là `y`; nhầm biến làm mất hẳn một chiều kích thước.'
    },

    {
      id: 'SC48', kind: 'Scratch', level: 'Trung bình', vizType: 'door',
      vizConfig: { varName: 'vé', doorVar: 'quà', label: 'MÃ VÉ SỐ', ruleText: 'Mã số CHẴN (chia dư 2 = 0): Nhận quà (1)' },
      title: 'Hộp quà vé chẵn sai phần dư chia 2',
      goal: 'Mã vé n là số chẵn (n chia dư 2 = 0) thì nhận quà (1), số lẻ thì 0',
      desc: 'Trò chơi bốc thăm tặng quà (1) cho các tấm vé mang số chẵn. Khối kiểm tra phép chia dư đang so sánh nhầm với 1!',
      tests: [[4, 1, 'Vé chẵn (lộ lỗi)'], [7, 0, 'Vé lẻ (lộ lỗi)'], [0, 1, 'Ca biên (0 là chẵn)'], [12, 1, 'Số chẵn lớn']],
      inputSpec: parseSingleInt(0, 99, 'Nhập mã vé n (0–99)'),
      oracle: (n) => (n % 2 === 0 ? 1 : 0),
      initialEnv: (n) => ({ 'vé': n }),
      suspectBlockId: 'b3', suspectLine: 2,
      lineNote: 'Số chẵn khi chia cho 2 có số dư bằng 0 hay bằng 1?',
      prediction: {
        testIndex: 0,
        question: 'Tấm vé số 4 (số chẵn), điều kiện đang lỗi `vé chia dư 2 = 1` sẽ trả kết quả mấy?',
        choices: ['1 (nhận quà)', '0 (bị từ chối vì 4 chia 2 dư 0!)', '2'],
        correctChoice: 1,
        explain: '4 chia 2 dư 0 nên điều kiện `= 1` bị Sai; ngược lại vé lẻ 7 lại nhận quà!'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set', var: 'quà', expr: 0, note: 'Mặc định chưa có quà (0)' },
        {
          id: 'b3', type: 'if', left: { op: '%', left: { var: 'vé' }, right: 2 }, op: '=', right: 1,
          body: [{ id: 'b4', type: 'set', var: 'quà', expr: 1, note: 'Trao quà cho vé hợp lệ (1)' }]
        },
        { id: 'b5', type: 'say', var: 'quà' }
      ],
      palette: [
        { label: 'Nếu vé chia dư 2 = 1', block: { type: 'if', left: { op: '%', left: { var: 'vé' }, right: 2 }, op: '=', right: 1 }, tag: 'Khối ban đầu' },
        { label: 'Nếu vé chia dư 2 = 0', block: { type: 'if', left: { op: '%', left: { var: 'vé' }, right: 2 }, op: '=', right: 0 }, tag: 'Linh kiện' },
        { label: 'Nếu vé chia dư 2 = 2', block: { type: 'if', left: { op: '%', left: { var: 'vé' }, right: 2 }, op: '=', right: 2 }, tag: 'Linh kiện' }
      ],
      guidedValues: [1, 0, 2], guidedField: 'right',
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 1 (vé 4) ra 0 còn Ca 2 (vé 7) lại ra 1 — bị ngược hoàn toàn!',
        'Tầng 2 (Khoanh vùng): Số chia hết cho 2 luôn có phần dư bằng 0.',
        'Tầng 3 (Cách sửa): Chọn khối #3 và thay bằng "Nếu vé chia dư 2 = 0".'
      ],
      reasons: [
        { text: 'Số chẵn chia 2 luôn dư 0 (`vé chia dư 2 = 0`); so với 1 đang chọn nhầm toàn bộ số lẻ.', correct: true },
        { text: 'Phải so với 2 (`vé chia dư 2 = 2`).', correct: false },
        { text: 'Số 0 không phải số chẵn.', correct: false }
      ],
      why: 'Phép chia lấy dư (`chia dư 2 = 0`) là công cụ chuẩn kiểm tra tính chẵn của mọi số nguyên.'
    },

    {
      id: 'SC49', kind: 'Scratch', level: 'Nâng cao', vizType: 'stars',
      multiBug: true,
      vizConfig: { varName: 'tổng', unit: 'tổng chẵn' },
      title: 'Tổng n số chẵn sai cả số đầu lẫn bước nhảy',
      goal: 'Tính tổng n số chẵn dương đầu tiên: 2 + 4 + 6 + … + 2n',
      desc: 'Biến `k` phải bắt đầu từ số chẵn đầu tiên (2) và sau mỗi lượt tăng thêm 2. Hiện chương trình vướng HAI lỗi độc lập ở hai khối!',
      tests: [[1, 2, 'Bắt Lỗi 1 (1 số chẵn)'], [3, 12, 'Bắt Lỗi 2 (2+4+6)'], [0, 0, 'Ca biên (0)'], [4, 20, '2+4+6+8']],
      inputSpec: parseSingleInt(0, 8, 'Nhập số lượng số chẵn n (0–8)'),
      oracle: (n) => n * (n + 1),
      suspectBlockId: 'b3', suspectBlockIds: ['b3', 'b6'], suspectLine: 2,
      lineNote: 'Kiểm tra cả số khởi đầu `k` ở khối #3 (phải là 2) và bước nhảy của `k` ở khối #6 (phải tăng +2)!',
      prediction: {
        testIndex: 1,
        question: 'Nếu chỉ sửa `k = 2` ở khối #3 mà quên sửa khối #6 (vẫn tăng +1), với n = 3 máy sẽ cộng 2 + 3 + 4 ra mấy?',
        choices: ['12 (2 + 4 + 6)', '9 (cộng 2 + 3 + 4 — vẫn thiếu bước nhảy +2!)', '6'],
        correctChoice: 1,
        explain: 'Sửa `k = 2` giúp Ca 1 (n = 1) đúng, nhưng bước nhảy vẫn +1 nên từ lượt 2 tạo 2 + 3 + 4 = 9 thay vì 12!'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set', var: 'tổng', expr: 0, note: 'Tổng ban đầu = 0' },
        { id: 'b3', type: 'set', var: 'k', expr: 1, note: 'Số chẵn đầu tiên k' },
        {
          id: 'b4', type: 'repeat', times: { input: 'n' }, counterVar: 'lượt',
          body: [
            { id: 'b5', type: 'change', var: 'tổng', delta: { var: 'k' }, note: 'Cộng k vào tổng' },
            { id: 'b6', type: 'change', var: 'k', delta: 1, note: 'Chuyển sang số chẵn tiếp' }
          ]
        },
        { id: 'b7', type: 'say', var: 'tổng' }
      ],
      palette: [
        { label: 'Đặt k thành 1', block: { type: 'set', var: 'k', expr: 1 }, tag: 'Khối ban đầu' },
        { label: 'Đặt k thành 2', block: { type: 'set', var: 'k', expr: 2 }, tag: 'Linh kiện' },
        { label: 'Thay đổi k một lượng 1', block: { type: 'change', var: 'k', delta: 1 }, tag: 'Khối ban đầu' },
        { label: 'Thay đổi k một lượng 2', block: { type: 'change', var: 'k', delta: 2 }, tag: 'Linh kiện' }
      ],
      bugs: [
        {
          id: 'A',
          label: 'Lỗi 1 · Số chẵn khởi đầu k (Khối #3)',
          blockId: 'b3',
          catchTests: [0],
          hint: 'Lỗi 1 ở khối #3: số chẵn dương đầu tiên là 2 (`Đặt k thành 2`), đặt 1 khiến lượt đầu cộng số lẻ 1!',
          fixBlock: { type: 'set', var: 'k', expr: 2 }
        },
        {
          id: 'B',
          label: 'Lỗi 2 · Bước nhảy hai số chẵn liên tiếp (Khối #6)',
          blockId: 'b6',
          catchTests: [1, 3],
          hint: 'Lỗi 2 ở khối #6: hai số chẵn liên tiếp cách nhau 2 đơn vị (`Thay đổi k một lượng 2`), tăng 1 sẽ ra 2, 3, 4…',
          fixBlock: { type: 'change', var: 'k', delta: 2 }
        }
      ],
      hints: [
        'Tầng 1 (Lỗi 1 · Ca 1): Chạy n = 1 — số chẵn đầu tiên phải là 2 nhưng khối #3 đặt `k = 1`.',
        'Tầng 2 (Lỗi 2 · Ca 2): Sửa `k = 2` xong chạy n = 3 lại ra 9 (2+3+4) vì khối #6 chỉ tăng `k` thêm 1!',
        'Tầng 3 (Kết hợp cả 2): Sửa khối #3 thành "Đặt k thành 2" VÀ sửa khối #6 thành "Thay đổi k một lượng 2".'
      ],
      reasons: [
        { text: 'Tạo dãy chẵn 2, 4, 6… cần sửa đủ cả hai: bắt đầu từ `k = 2` và mỗi bước tăng `k` thêm 2.', correct: true },
        { text: 'Chỉ cần đổi `k = 2` ở khối #3 là đủ.', correct: false },
        { text: 'Chỉ cần đổi bước tăng `k` thành +2 là đủ (sẽ tạo dãy lẻ 1 + 3 + 5!).', correct: false }
      ],
      why: 'Một cấp số cộng (2, 4, 6, …) được xác định bởi đúng hai yếu tố độc lập: số hạng đầu `k = 2` và công sai `+2`.'
    },

    {
      id: 'SC50', kind: 'Scratch', level: 'Nâng cao', vizType: 'grid',
      multiBug: true,
      vizConfig: { targetCols: 3, layers: 2, countVar: 'gạch', unit: 'viên gạch' },
      title: 'Tường gạch 3 cột × 2 lớp thiếu cả cột lẫn độ dày',
      goal: 'Đếm gạch cho tường n hàng × 3 cột × 2 lớp dày (n × 3 × 2 = 6n viên gạch)',
      desc: 'Bức tường gồm n hàng, mỗi hàng 3 ô và mỗi ô xây dày 2 lớp (2 viên gạch trước–sau). Chương trình đang thiếu CẢ số cột mỗi hàng LẪN lớp gạch thứ 2!',
      tests: [[1, 6, '1 hàng × 3 cột × 2 lớp'], [2, 12, '2 hàng × 3 cột × 2 lớp'], [0, 0, 'Ca biên (0 hàng)'], [3, 18, '3 hàng × 3 cột × 2 lớp']],
      inputSpec: parseSingleInt(0, 5, 'Nhập số hàng tường n (0–5)'),
      oracle: (n) => n * 3 * 2,
      suspectBlockId: 'b4', suspectBlockIds: ['b4', 'b5'], suspectLine: 3,
      lineNote: 'Kiểm tra cả hai khối trong vòng lặp: khối #4 (số cột mỗi hàng = 3) và khối #5 (độ dày mỗi ô = 2 viên gạch)!',
      prediction: {
        testIndex: 0,
        question: 'Tường 1 hàng (3 cột × 2 lớp = 6 viên), chương trình gốc mới chạy 2 cột và đặt 1 viên/ô sẽ đếm được mấy viên?',
        choices: ['6 viên (đủ 3 cột × 2 lớp)', '2 viên (thiếu cả cột thứ 3 lẫn lớp gạch thứ 2!)', '3 viên'],
        correctChoice: 1,
        explain: '1 hàng × 2 cột × 1 lớp = 2 viên; phải sửa đủ 3 cột ở khối #4 VÀ 2 viên/ô ở khối #5 mới ra 1 × 3 × 2 = 6 viên!'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set', var: 'gạch', expr: 0, note: 'Tổng gạch = 0' },
        {
          id: 'b3', type: 'repeat', times: { input: 'n' }, counterVar: 'hàng',
          body: [{
            id: 'b4', type: 'repeat', times: 2, counterVar: 'cột',
            body: [{ id: 'b5', type: 'change', var: 'gạch', delta: 1, note: 'Gắn gạch vào ô (2 lớp)' }]
          }]
        },
        { id: 'b6', type: 'say', var: 'gạch' }
      ],
      palette: [
        { label: 'Lặp lại 2 lần', block: { type: 'repeat', times: 2, counterVar: 'cột' }, tag: 'Khối ban đầu' },
        { label: 'Lặp lại 3 lần', block: { type: 'repeat', times: 3, counterVar: 'cột' }, tag: 'Linh kiện' },
        { label: 'Thay đổi gạch một lượng 1', block: { type: 'change', var: 'gạch', delta: 1 }, tag: 'Khối ban đầu' },
        { label: 'Thay đổi gạch một lượng 2', block: { type: 'change', var: 'gạch', delta: 2 }, tag: 'Linh kiện' }
      ],
      bugs: [
        {
          id: 'A',
          label: 'Lỗi 1 · Số cột mỗi hàng (Khối #4)',
          blockId: 'b4',
          catchTests: [0, 1],
          hint: 'Lỗi 1 ở khối #4: mỗi hàng tường có 3 cột ô nên vòng lặp trong phải là `Lặp lại 3 lần` (hiện mới có 2 cột).',
          fixBlock: { type: 'repeat', times: 3, counterVar: 'cột' }
        },
        {
          id: 'B',
          label: 'Lỗi 2 · Độ dày 2 viên gạch mỗi ô (Khối #5)',
          blockId: 'b5',
          catchTests: [0, 3],
          hint: 'Lỗi 2 ở khối #5: tường dày 2 lớp nên mỗi ô cần cộng 2 viên (`Thay đổi gạch một lượng 2`), hiện mới cộng 1!',
          fixBlock: { type: 'change', var: 'gạch', delta: 2 }
        }
      ],
      hints: [
        'Tầng 1 (Lỗi 1 · Số cột): Nhìn sa bàn Ca 1 (1 hàng) — mới tô sáng 2 cột, thiếu hẳn cột thứ 3 ở khối #4.',
        'Tầng 2 (Lỗi 2 · Lớp thứ 2): Nếu chỉ sửa thành 3 cột, 1 hàng mới ra 3 viên (1 lớp), vẫn thiếu lớp gạch sau (×2) ở khối #5!',
        'Tầng 3 (Kết hợp cả 2): Sửa khối #4 thành "Lặp lại 3 lần" VÀ sửa khối #5 thành "Thay đổi gạch một lượng 2" để đủ n × 3 × 2.'
      ],
      reasons: [
        { text: 'Tổng gạch là `n hàng × 3 cột × 2 lớp`; phải sửa đủ vòng lặp trong thành 3 cột và mỗi ô cộng 2 viên gạch.', correct: true },
        { text: 'Chỉ cần sửa mỗi ô cộng 2 viên gạch là đủ (2 cột × 2 lớp mới ra 4n!).', correct: false },
        { text: 'Chỉ cần sửa vòng lặp trong thành 3 lần là đủ (3 cột × 1 lớp mới ra 3n!).', correct: false }
      ],
      why: 'Cấu trúc 3 chiều (n hàng × 3 cột × 2 lớp dày) đòi hỏi đủ cả số cột vòng trong (3) lẫn số viên gạch trên mỗi ô (2).'
    }
  ];

  global.ThtLab = global.ThtLab || {};
  if (Array.isArray(global.ThtLab.Cases)) {
    global.ThtLab.Cases.push(...SCRATCH_EXTRA);
  }
  global.ThtLab.ScratchExtraCases = SCRATCH_EXTRA;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = SCRATCH_EXTRA;
  }
})(typeof window !== 'undefined' ? window : globalThis);
