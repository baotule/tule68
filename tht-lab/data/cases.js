/*
 * Xưởng Gỡ Lỗi — Danh mục 20 hồ sơ chuẩn Giai đoạn 1 (10 Scratch + 10 Python).
 * Giữ nguyên toàn bộ 20 mã ID, cấp độ (4 Dễ · 4 Trung bình · 2 Nâng cao mỗi kho) và 4 ca kiểm gốc từ M0.2.
 * Bổ sung chiều sâu: dự đoán trước khi chạy, chọn dòng/khối nghi sai, gợi ý 3 tầng,
 * phạm vi đầu vào tự nhập hợp lệ + oracle độc lập, lý do nguyên nhân lỗi và sa bàn chuyên biệt.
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

  function parseTwoInts(minA, maxA, minB, maxB, label) {
    return {
      label: label || `Nhập hai số nguyên a b cách nhau dấu cách`,
      placeholder: `Ví dụ: ${Math.max(minA, 4)} ${Math.max(minB, 3)}`,
      hint: `Miền hợp lệ: ${minA} ≤ a ≤ ${maxA} và ${minB} ≤ b ≤ ${maxB}.`,
      format: (v) => (Array.isArray(v) ? v.join(' ') : String(v)),
      parse(raw) {
        const parts = String(raw ?? '').trim().split(/\s+/).filter(Boolean);
        if (parts.length !== 2 || !parts.every((p) => /^-?\d+$/.test(p))) {
          return { ok: false, error: 'Hãy nhập đúng hai số nguyên cách nhau bởi dấu cách (ví dụ: 4 5).' };
        }
        const a = parseInt(parts[0], 10);
        const b = parseInt(parts[1], 10);
        if (a < minA || a > maxA) return { ok: false, error: `Số thứ nhất (a) phải từ ${minA} đến ${maxA}.` };
        if (b < minB || b > maxB) return { ok: false, error: `Số thứ hai (b) phải từ ${minB} đến ${maxB}.` };
        return { ok: true, value: [a, b] };
      }
    };
  }

  function parseAsciiString(maxLen) {
    return {
      label: `Nhập xâu chữ cái ASCII và khoảng trắng (1–${maxLen} ký tự)`,
      placeholder: 'Ví dụ: An va Ba',
      hint: `Chỉ dùng chữ cái tiếng Anh (A–Z, a–z) và khoảng trắng, tối đa ${maxLen} ký tự.`,
      format: (v) => String(v),
      parse(raw) {
        const s = String(raw ?? '');
        if (!s.length || s.length > maxLen) {
          return { ok: false, error: `Xâu cần dài từ 1 đến ${maxLen} ký tự.` };
        }
        if (!/^[A-Za-z ]+$/.test(s)) {
          return { ok: false, error: 'Hãy chỉ dùng chữ cái không dấu (A–Z, a–z) và khoảng trắng.' };
        }
        return { ok: true, value: s };
      }
    };
  }

  const CASES = [
    /* ======================== SCRATCH (10 BÀI: 4 DỄ · 4 TRUNG BÌNH · 2 NÂNG CAO) ======================== */
    {
      id: 'SC01',
      kind: 'Scratch',
      level: 'Dễ',
      vizType: 'robot_ray',
      title: 'Robot trượt quá đích',
      goal: 'Đưa robot đến đúng ô n',
      desc: 'Robot đi thẳng trên đường ray; mỗi lần di chuyển 1 ô. Hãy tìm khối sai và sửa để robot dừng đúng vị trí n.',
      tests: [
        [4, 4, 'Ca lộ lỗi'],
        [1, 1, 'Ca nhỏ nhất'],
        [0, 0, 'Ca biên (0)'],
        [6, 6, 'Ca mở rộng']
      ],
      inputSpec: parseSingleInt(0, 12, 'Nhập vị trí đích n (0–12)'),
      oracle: (n) => n,
      suspectBlockId: 'b4',
      suspectLine: 3,
      lineNote: 'Kiểm tra số ô robot đi ở mỗi lượt bên trong vòng lặp.',
      prediction: {
        testIndex: 0,
        question: 'Với n = 4, chương trình ĐANG LỖI sẽ đưa robot tới ô nào?',
        choices: ['Ô 4 (đúng đích)', 'Ô 8 (vượt gấp đôi)', 'Ô 2 (thiếu bước)'],
        correctChoice: 1,
        explain: 'Vòng lặp chạy 4 lần, mỗi lần đi 2 ô nên robot đi tới 4 × 2 = 8 (quá đích 4).'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set', var: 'x', expr: 0, note: 'Robot ở gốc x = 0' },
        {
          id: 'b3',
          type: 'repeat',
          times: { input: 'n' },
          counterVar: 'lượt',
          body: [
            { id: 'b4', type: 'move', axis: 'x', steps: 2 }
          ]
        },
        { id: 'b5', type: 'say', var: 'x' }
      ],
      palette: [
        { label: 'Di chuyển 2 ô', block: { type: 'move', axis: 'x', steps: 2 }, tag: 'Khối ban đầu' },
        { label: 'Di chuyển 1 ô', block: { type: 'move', axis: 'x', steps: 1 }, tag: 'Linh kiện' },
        { label: 'Di chuyển 3 ô', block: { type: 'move', axis: 'x', steps: 3 }, tag: 'Linh kiện' }
      ],
      guidedValues: [2, 1, 3],
      guidedField: 'steps',
      hints: [
        'Tầng 1 (Quan sát): Bấm Chạy với n = 4 và xem vị trí x của robot sau lượt đầu tiên.',
        'Tầng 2 (Khoanh vùng): Vòng lặp chạy đúng 4 lượt, nhưng mỗi lượt robot nhảy tới 2 ô!',
        'Tầng 3 (Cách sửa): Kéo hoặc thay khối "Di chuyển 2 ô" thành "Di chuyển 1 ô".'
      ],
      reasons: [
        { text: 'Mỗi lượt robot đi 2 ô nên sau n lượt sẽ đi tới 2 × n ô; cần đổi thành 1 ô.', correct: true },
        { text: 'Robot cần xuất phát từ ô x = 1 thay vì x = 0.', correct: false },
        { text: 'Vòng lặp bị thiếu một lượt so với n.', correct: false }
      ],
      why: 'Lặp n lần mà mỗi lượt đi 2 ô sẽ tới 2n. Đổi bước thành 1 ô khiến x tăng đúng n.'
    },

    {
      id: 'SC02',
      kind: 'Scratch',
      level: 'Dễ',
      vizType: 'lamp',
      title: 'Đèn báo nhầm màu',
      goal: 'Điểm từ 5 trở lên: 1, còn lại: 0',
      desc: 'Mỗi bạn có một điểm. Đèn xanh là 1, đèn đỏ là 0. Điểm bằng 5 cũng phải bật đèn xanh.',
      tests: [
        [5, 1, 'Ca biên (5)'],
        [4, 0, 'Dưới mốc'],
        [7, 1, 'Trên mốc'],
        [0, 0, 'Ca biên (0)']
      ],
      inputSpec: parseSingleInt(0, 10, 'Nhập điểm kiểm tra (0–10)'),
      oracle: (n) => (n >= 5 ? 1 : 0),
      suspectBlockId: 'b3',
      suspectLine: 2,
      lineNote: 'Hãy chú ý phép so sánh với mốc 5 tại khối điều kiện "Nếu ...".',
      prediction: {
        testIndex: 0,
        question: 'Khi điểm = 5, chương trình ĐANG LỖI sẽ bật đèn số mấy?',
        choices: ['1 (đèn xanh)', '0 (đèn đỏ — sai!)', '5 (bằng điểm)'],
        correctChoice: 1,
        explain: 'Phép so sánh "5 > 5" là Sai, nên chương trình nhảy sang nhánh "Nếu không thì" và bật đèn 0.'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set', var: 'điểm', expr: { input: 'n' }, note: 'Nạp điểm kiểm tra' },
        {
          id: 'b3',
          type: 'if_else',
          left: { var: 'điểm' },
          op: '>',
          right: 5,
          body: [{ id: 'b4', type: 'set', var: 'đèn', expr: 1, note: 'Bật đèn xanh (1)' }],
          elseBody: [{ id: 'b5', type: 'set', var: 'đèn', expr: 0, note: 'Bật đèn đỏ (0)' }]
        },
        { id: 'b6', type: 'say', var: 'đèn' }
      ],
      palette: [
        { label: 'Nếu điểm > 5', block: { type: 'if_else', left: { var: 'điểm' }, op: '>', right: 5 }, tag: 'Khối ban đầu' },
        { label: 'Nếu điểm < 5', block: { type: 'if_else', left: { var: 'điểm' }, op: '<', right: 5 }, tag: 'Linh kiện' },
        { label: 'Nếu điểm ≥ 5', block: { type: 'if_else', left: { var: 'điểm' }, op: '≥', right: 5 }, tag: 'Linh kiện' }
      ],
      guidedValues: ['>', '<', '≥'],
      guidedField: 'op',
      hints: [
        'Tầng 1 (Quan sát): Thử chạy Ca 1 với điểm = 5 xem điều kiện trả về Đúng hay Sai.',
        'Tầng 2 (Khoanh vùng): 5 không lớn hơn 5 nên dấu ">" bỏ sót đúng mốc biên 5.',
        'Tầng 3 (Cách sửa): Thay phép so sánh ">" bằng "≥" (lớn hơn hoặc bằng 5).'
      ],
      reasons: [
        { text: 'Dấu ">" bỏ sót trường hợp điểm bằng đúng 5; cần dùng "≥".', correct: true },
        { text: 'Nhánh đèn xanh (1) và đèn đỏ (0) bị đảo chỗ cho nhau.', correct: false },
        { text: 'Cần đổi mốc so sánh thành 4 thay vì 5.', correct: false }
      ],
      why: 'Dấu > bỏ mất điểm bằng 5. Phép ≥ bao gồm đúng mốc cần xét.'
    },

    {
      id: 'SC03',
      kind: 'Scratch',
      level: 'Dễ',
      vizType: 'stars',
      title: 'Máy đếm sao từ số 1',
      goal: 'Đếm đúng n ngôi sao',
      desc: 'Mỗi lượt đếm một ngôi sao; lúc chưa bắt đầu đếm phải có 0 ngôi sao.',
      tests: [
        [3, 3, 'Ca lộ lỗi'],
        [0, 0, 'Ca biên (0)'],
        [1, 1, 'Ca nhỏ'],
        [6, 6, 'Ca mở rộng']
      ],
      inputSpec: parseSingleInt(0, 12, 'Nhập số ngôi sao n (0–12)'),
      oracle: (n) => n,
      suspectBlockId: 'b2',
      suspectLine: 1,
      lineNote: 'Xem giá trị khởi tạo ban đầu của biến "sao" trước khi vào vòng lặp.',
      prediction: {
        testIndex: 0,
        question: 'Với n = 3, chương trình ĐANG LỖI sẽ đếm ra bao nhiêu sao?',
        choices: ['3 sao', '4 sao (dư 1)', '2 sao (thiếu 1)'],
        correctChoice: 1,
        explain: 'Biến sao bắt đầu từ 1 rồi cộng thêm 3 lượt nữa nên thành 1 + 3 = 4 sao.'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set', var: 'sao', expr: 1, note: 'Khởi tạo biến sao' },
        {
          id: 'b3',
          type: 'repeat',
          times: { input: 'n' },
          counterVar: 'lượt',
          body: [{ id: 'b4', type: 'change', var: 'sao', delta: 1, note: 'Đếm thêm 1 ngôi sao' }]
        },
        { id: 'b5', type: 'say', var: 'sao' }
      ],
      palette: [
        { label: 'Đặt sao thành 1', block: { type: 'set', var: 'sao', expr: 1 }, tag: 'Khối ban đầu' },
        { label: 'Đặt sao thành 0', block: { type: 'set', var: 'sao', expr: 0 }, tag: 'Linh kiện' },
        { label: 'Đặt sao thành 2', block: { type: 'set', var: 'sao', expr: 2 }, tag: 'Linh kiện' }
      ],
      guidedValues: [1, 0, 2],
      guidedField: 'expr',
      hints: [
        'Tầng 1 (Quan sát): Chọn Ca 2 (n = 0) rồi chạy thử — chưa đếm lượt nào mà máy đã có 1 sao!',
        'Tầng 2 (Khoanh vùng): Lỗi nằm ở khối khởi tạo "Đặt sao thành ..." ngay trước vòng lặp.',
        'Tầng 3 (Cách sửa): Thay khối thành "Đặt sao thành 0" để bắt đầu từ rỗng.'
      ],
      reasons: [
        { text: 'Khởi tạo biến sao bằng 1 khiến kết quả luôn thừa 1 (kể cả khi n = 0).', correct: true },
        { text: 'Khối lặp chạy thừa 1 lượt.', correct: false },
        { text: 'Mỗi lượt phải cộng thêm 2 sao.', correct: false }
      ],
      why: 'Khởi tạo sao bằng 0; nếu bắt đầu 1 thì kết quả luôn thừa một.'
    },

    {
      id: 'SC04',
      kind: 'Scratch',
      level: 'Trung bình',
      vizType: 'robot_compass',
      title: 'Robot quay sai hướng',
      goal: 'Đi n ô theo trục x dương',
      desc: 'Robot ban đầu hướng lên trên (0°). Quay phải 90° để robot đi về phía trục x dương.',
      tests: [
        [3, 3, 'Ca lộ lỗi'],
        [1, 1, 'Ca nhỏ'],
        [4, 4, 'Ca mở rộng'],
        [0, 0, 'Ca biên (0)']
      ],
      inputSpec: parseSingleInt(0, 8, 'Nhập số bước n (0–8)'),
      oracle: (n) => n,
      suspectBlockId: 'b3',
      suspectLine: 2,
      lineNote: 'Quan sát góc quay trên la bàn: 0° là lên trên, +90° là sang phải, -90° là sang trái.',
      prediction: {
        testIndex: 0,
        question: 'Với n = 3, góc quay -90° đang làm robot đi đến tọa độ x nào?',
        choices: ['x = +3 (sang phải)', 'x = -3 (sang trái — ngược chiều!)', 'x = 0 (đi xuống dưới)'],
        correctChoice: 1,
        explain: 'Quay -90° làm robot hướng sang trái nên đi 3 ô sẽ tới x = -3.'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set_pose', x: 0, y: 0, dir: 0, note: 'Đặt robot ở gốc (0, 0), hướng 0°' },
        { id: 'b3', type: 'turn', angle: -90 },
        { id: 'b4', type: 'move', steps: { input: 'n' } },
        { id: 'b5', type: 'say', var: 'x' }
      ],
      palette: [
        { label: 'Quay -90 độ', block: { type: 'turn', angle: -90 }, tag: 'Khối ban đầu' },
        { label: 'Quay 90 độ', block: { type: 'turn', angle: 90 }, tag: 'Linh kiện' },
        { label: 'Quay 180 độ', block: { type: 'turn', angle: 180 }, tag: 'Linh kiện' }
      ],
      guidedValues: [-90, 90, 180],
      guidedField: 'angle',
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 1 và nhìn hướng mũi tên robot xoay trên sa bàn tọa độ.',
        'Tầng 2 (Khoanh vùng): Trong Scratch, 0° hướng lên trên; quay -90° là sang trái (x âm).',
        'Tầng 3 (Cách sửa): Đổi khối "Quay -90 độ" thành "Quay 90 độ" để đi theo chiều x dương.'
      ],
      reasons: [
        { text: 'Quay -90° làm robot đi sang trái (x âm); phải quay phải +90° để x tăng.', correct: true },
        { text: 'Cần quay 180° để đi sang phải.', correct: false },
        { text: 'Robot đi sai số ô n.', correct: false }
      ],
      why: 'Quay 90° sang phải làm x tăng. Quay trái làm x giảm, quay 180° chỉ đổi y.'
    },

    {
      id: 'SC05',
      kind: 'Scratch',
      level: 'Trung bình',
      vizType: 'candies',
      title: 'Kho kẹo bị ghi đè',
      goal: 'Tổng số kẹo trong n túi, mỗi túi 3 viên',
      desc: 'Robot gom kẹo từ từng túi vào kho. Kho phải cộng dồn số kẹo đã có chứ không xóa kẹo cũ.',
      tests: [
        [3, 9, 'Ca lộ lỗi'],
        [1, 3, 'Ca trùng hợp (1)'],
        [0, 0, 'Ca biên (0)'],
        [5, 15, 'Ca mở rộng']
      ],
      inputSpec: parseSingleInt(0, 10, 'Nhập số túi kẹo n (0–10)'),
      oracle: (n) => n * 3,
      suspectBlockId: 'b4',
      suspectLine: 3,
      lineNote: 'Phân biệt khối "Đặt tổng thành ..." (ghi đè) với khối "Thay đổi tổng một lượng ..." (cộng dồn).',
      prediction: {
        testIndex: 0,
        question: 'Với n = 3 túi, chương trình ĐANG LỖI trả về tổng mấy viên kẹo?',
        choices: ['9 viên', '3 viên (bị ghi đè!)', '6 viên'],
        correctChoice: 1,
        explain: 'Khối "Đặt tổng thành 3" xóa số cũ mỗi lượt nên dù mở 3 túi tổng vẫn chỉ là 3.'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set', var: 'tổng', expr: 0, note: 'Kho ban đầu trống (0 viên)' },
        {
          id: 'b3',
          type: 'repeat',
          times: { input: 'n' },
          counterVar: 'túi',
          body: [{ id: 'b4', type: 'set', var: 'tổng', expr: 3, note: 'Cập nhật kho kẹo' }]
        },
        { id: 'b5', type: 'say', var: 'tổng' }
      ],
      palette: [
        { label: 'Đặt tổng thành 3', block: { type: 'set', var: 'tổng', expr: 3 }, tag: 'Khối ban đầu' },
        { label: 'Thay đổi tổng một lượng 3', block: { type: 'change', var: 'tổng', delta: 3 }, tag: 'Linh kiện' },
        { label: 'Thay đổi tổng một lượng 1', block: { type: 'change', var: 'tổng', delta: 1 }, tag: 'Linh kiện' }
      ],
      guidedBlocks: [
        { type: 'set', var: 'tổng', expr: 3 },
        { type: 'change', var: 'tổng', delta: 3 },
        { type: 'change', var: 'tổng', delta: 1 }
      ],
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 1 (n = 3) từng bước và để ý biến "tổng" ở túi 1 và túi 2.',
        'Tầng 2 (Khoanh vùng): Ở túi 2, tổng không lên 6 mà vẫn bị đặt lại bằng 3!',
        'Tầng 3 (Cách sửa): Thay khối "Đặt tổng thành 3" bằng "Thay đổi tổng một lượng 3".'
      ],
      reasons: [
        { text: 'Khối "Đặt tổng thành 3" ghi đè số cũ; phải dùng "Thay đổi tổng một lượng 3" để cộng dồn.', correct: true },
        { text: 'Kho kẹo phải đặt ban đầu bằng 3.', correct: false },
        { text: 'Mỗi túi chỉ có 1 viên kẹo.', correct: false }
      ],
      why: 'Khối thay đổi tổng cộng vào giá trị đang có; khối đặt tổng thay thế toàn bộ số trước.'
    },

    {
      id: 'SC06',
      kind: 'Scratch',
      level: 'Dễ',
      vizType: 'clock',
      title: 'Đồng hồ chạy chậm',
      goal: 'Tăng thời gian thêm 2 giây',
      desc: 'Đồng hồ đang ở n giây. Mỗi lần bấm nút phải tăng thêm đúng 2 giây.',
      tests: [
        [3, 5, 'Ca lộ lỗi'],
        [0, 2, 'Ca biên (0)'],
        [9, 11, 'Ca mở rộng'],
        [1, 3, 'Ca nhỏ']
      ],
      inputSpec: parseSingleInt(0, 50, 'Nhập số giây hiện tại n (0–50)'),
      oracle: (n) => n + 2,
      suspectBlockId: 'b3',
      suspectLine: 2,
      lineNote: 'Kiểm tra lượng giây cộng thêm ở khối "Thay đổi thời gian một lượng ...".',
      prediction: {
        testIndex: 0,
        question: 'Đang ở 3 giây, bấm nút với chương trình ĐANG LỖI thì đồng hồ thành mấy giây?',
        choices: ['5 giây', '4 giây (chỉ tăng 1)', '1 giây (bị trừ)'],
        correctChoice: 1,
        explain: 'Khối đang cộng thêm 1 giây nên 3 + 1 = 4 giây thay vì 5 giây.'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm nút' },
        { id: 'b2', type: 'set', var: 'giây', expr: { input: 'n' }, note: 'Đồng hồ bắt đầu tại n giây' },
        { id: 'b3', type: 'change', var: 'giây', delta: 1, note: 'Cập nhật đồng hồ' },
        { id: 'b4', type: 'say', var: 'giây' }
      ],
      palette: [
        { label: 'Thay đổi giây một lượng 1', block: { type: 'change', var: 'giây', delta: 1 }, tag: 'Khối ban đầu' },
        { label: 'Thay đổi giây một lượng 2', block: { type: 'change', var: 'giây', delta: 2 }, tag: 'Linh kiện' },
        { label: 'Thay đổi giây một lượng -2', block: { type: 'change', var: 'giây', delta: -2 }, tag: 'Linh kiện' }
      ],
      guidedValues: [1, 2, -2],
      guidedField: 'delta',
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 2 khi đồng hồ là 0 giây, xem sau khi bấm nút nó nhảy tới mấy.',
        'Tầng 2 (Khoanh vùng): Đồng hồ chỉ tăng thêm 1 thay vì 2 giây.',
        'Tầng 3 (Cách sửa): Sửa khối thay đổi từ lượng 1 thành lượng 2.'
      ],
      reasons: [
        { text: 'Khối đang cộng 1 giây thay vì cộng 2 giây như yêu cầu.', correct: true },
        { text: 'Cần đặt lại đồng hồ về 0 trước khi bấm nút.', correct: false },
        { text: 'Cần trừ 2 giây để đồng hồ chạy nhanh hơn.', correct: false }
      ],
      why: 'Thay đổi một lượng 2 giữ thời gian ban đầu và tăng thêm 2.'
    },

    {
      id: 'SC07',
      kind: 'Scratch',
      level: 'Trung bình',
      vizType: 'robot_ray',
      title: 'Robot đi rồi quên quay về',
      goal: 'Robot về gốc sau mỗi lượt',
      desc: 'Robot đi sang phải 3 ô rồi phải đi ngược về 3 ô, lặp n lượt. Vị trí cuối phải về đúng gốc 0.',
      tests: [
        [3, 0, 'Ca lộ lỗi'],
        [1, 0, 'Ca 1 lượt'],
        [0, 0, 'Ca biên (0)'],
        [4, 0, 'Ca mở rộng']
      ],
      inputSpec: parseSingleInt(0, 8, 'Nhập số lượt đi-về n (0–8)'),
      oracle: () => 0,
      suspectBlockId: 'b5',
      suspectLine: 4,
      lineNote: 'Kiểm tra bước thứ hai trong vòng lặp: để quay về trái cần thay đổi x dương hay âm?',
      prediction: {
        testIndex: 0,
        question: 'Sau 1 lượt (n = 1), chương trình ĐANG LỖI đưa robot tới ô x nào?',
        choices: ['x = 0 (về gốc)', 'x = 6 (đi tiến thêm 3 nữa!)', 'x = -3'],
        correctChoice: 1,
        explain: 'Cả hai khối đều cộng +3 nên sau 1 lượt robot đi tới 3 + 3 = 6 thay vì về 0.'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set', var: 'x', expr: 0, note: 'Đặt robot ở gốc x = 0' },
        {
          id: 'b3',
          type: 'repeat',
          times: { input: 'n' },
          counterVar: 'lượt',
          body: [
            { id: 'b4', type: 'change', var: 'x', delta: 3, note: 'Đi sang phải 3 ô' },
            { id: 'b5', type: 'change', var: 'x', delta: 3, note: 'Bước quay về' }
          ]
        },
        { id: 'b6', type: 'say', var: 'x' }
      ],
      palette: [
        { label: 'Thay đổi x một lượng 3', block: { type: 'change', var: 'x', delta: 3 }, tag: 'Khối ban đầu' },
        { label: 'Thay đổi x một lượng -3', block: { type: 'change', var: 'x', delta: -3 }, tag: 'Linh kiện' },
        { label: 'Thay đổi x một lượng -2', block: { type: 'change', var: 'x', delta: -2 }, tag: 'Linh kiện' }
      ],
      guidedValues: [3, -3, -2],
      guidedField: 'delta',
      hints: [
        'Tầng 1 (Quan sát): Chạy từng bước Ca 2 (n = 1) để xem robot đi về đâu sau bước thứ 2.',
        'Tầng 2 (Khoanh vùng): Bước quay về lại cộng thêm +3 khiến robot đi xa hơn nữa.',
        'Tầng 3 (Cách sửa): Đổi khối thứ 2 trong vòng lặp thành "Thay đổi x một lượng -3".'
      ],
      reasons: [
        { text: 'Đi phải +3 thì phải về trái -3 để triệt tiêu về đúng gốc 0.', correct: true },
        { text: 'Cần giảm về -2 để robot dừng gần gốc.', correct: false },
        { text: 'Không cần lặp n lần mà chỉ chạy 1 lần.', correct: false }
      ],
      why: 'Cộng 3 rồi trừ 3 triệt tiêu, nên mỗi lượt trở lại gốc.'
    },

    {
      id: 'SC08',
      kind: 'Scratch',
      level: 'Trung bình',
      vizType: 'door',
      title: 'Cửa chỉ mở khi đủ điểm',
      goal: 'Điểm từ 10 trở lên: cửa mở (1)',
      desc: 'Cho điểm n; cửa mặc định đóng (0). Khi đạt từ 10 điểm trở lên, cửa phải mở (1).',
      tests: [
        [10, 1, 'Ca biên (10)'],
        [9, 0, 'Dưới mốc'],
        [17, 1, 'Trên mốc'],
        [0, 0, 'Ca biên (0)']
      ],
      inputSpec: parseSingleInt(0, 30, 'Nhập điểm n (0–30)'),
      oracle: (n) => (n >= 10 ? 1 : 0),
      initialEnv: (n) => ({ 'điểm': n }),
      suspectBlockId: 'b3',
      suspectLine: 2,
      lineNote: 'Xem kỹ dấu so sánh tại khối "Nếu điểm ... 10".',
      prediction: {
        testIndex: 0,
        question: 'Khi điểm = 10, chương trình ĐANG LỖI để cửa đóng (0) hay mở (1)?',
        choices: ['Mở (1)', 'Đóng (0 — bỏ sót mốc 10!)', 'Báo lỗi'],
        correctChoice: 1,
        explain: 'Điều kiện "10 > 10" cho kết quả Sai nên khối mở cửa bị bỏ qua.'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set', var: 'cửa', expr: 0, note: 'Cửa mặc định đóng (0)' },
        {
          id: 'b3',
          type: 'if',
          left: { var: 'điểm' },
          op: '>',
          right: 10,
          body: [{ id: 'b4', type: 'set', var: 'cửa', expr: 1, note: 'Mở cửa (1)' }]
        },
        { id: 'b5', type: 'say', var: 'cửa' }
      ],
      palette: [
        { label: 'Nếu điểm > 10', block: { type: 'if', left: { var: 'điểm' }, op: '>', right: 10 }, tag: 'Khối ban đầu' },
        { label: 'Nếu điểm < 10', block: { type: 'if', left: { var: 'điểm' }, op: '<', right: 10 }, tag: 'Linh kiện' },
        { label: 'Nếu điểm ≥ 10', block: { type: 'if', left: { var: 'điểm' }, op: '≥', right: 10 }, tag: 'Linh kiện' }
      ],
      guidedValues: ['>', '<', '≥'],
      guidedField: 'op',
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 1 (điểm = 10) xem cánh cửa trên sa bàn có mở không.',
        'Tầng 2 (Khoanh vùng): 10 điểm là đủ điều kiện "từ 10 trở lên", nhưng phép ">" chỉ nhận từ 11.',
        'Tầng 3 (Cách sửa): Thay phép so sánh ">" thành "≥".'
      ],
      reasons: [
        { text: 'Phép "≥ 10" mới bao gồm đúng mốc bằng 10; dấu ">" bỏ sót điểm 10.', correct: true },
        { text: 'Cửa phải mặc định mở (1) ngay từ đầu.', correct: false },
        { text: 'Cần đổi thành phép "< 10".', correct: false }
      ],
      why: 'Dấu ≥ nhận cả điểm bằng 10; dưới mốc vẫn đóng.'
    },

    {
      id: 'SC09',
      kind: 'Scratch',
      level: 'Nâng cao',
      vizType: 'seeds',
      title: 'Hộp hạt nhân đôi sai',
      goal: 'Nhân đôi 1 hạt sau mỗi lượt',
      desc: 'Ban đầu hộp có 1 hạt. Lặp n lượt, sau mỗi lượt số hạt trong hộp phải tăng gấp đôi.',
      tests: [
        [3, 8, 'Ca lộ lỗi'],
        [0, 1, 'Ca biên (0)'],
        [1, 2, 'Ca 1 lượt'],
        [5, 32, 'Ca tăng trưởng']
      ],
      inputSpec: parseSingleInt(0, 7, 'Nhập số lượt nhân đôi n (0–7)'),
      oracle: (n) => 2 ** n,
      suspectBlockId: 'b4',
      suspectLine: 3,
      lineNote: 'So sánh "cộng thêm 2" với "gấp đôi (nhân 2)" từ lượt thứ 2 trở đi.',
      prediction: {
        testIndex: 0,
        question: 'Sau 3 lượt (n = 3), khối "Thay đổi hạt một lượng 2" tạo ra mấy hạt?',
        choices: ['8 hạt (1→2→4→8)', '7 hạt (1→3→5→7 — sai!)', '6 hạt'],
        correctChoice: 1,
        explain: 'Cộng thêm 2 mỗi lượt tạo dãy 1 → 3 → 5 → 7, không phải nhân đôi 1 → 2 → 4 → 8.'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set', var: 'hạt', expr: 1, note: 'Bắt đầu với 1 hạt' },
        {
          id: 'b3',
          type: 'repeat',
          times: { input: 'n' },
          counterVar: 'lượt',
          body: [{ id: 'b4', type: 'change', var: 'hạt', delta: 2, note: 'Cập nhật số hạt' }]
        },
        { id: 'b5', type: 'say', var: 'hạt' }
      ],
      palette: [
        { label: 'Thay đổi hạt một lượng 2', block: { type: 'change', var: 'hạt', delta: 2 }, tag: 'Khối ban đầu' },
        { label: 'Đặt hạt thành hạt × 2', block: { type: 'set', var: 'hạt', expr: { op: '×', left: { var: 'hạt' }, right: 2 } }, tag: 'Linh kiện' },
        { label: 'Đặt hạt thành 2', block: { type: 'set', var: 'hạt', expr: 2 }, tag: 'Linh kiện' }
      ],
      guidedBlocks: [
        { type: 'change', var: 'hạt', delta: 2 },
        { type: 'set', var: 'hạt', expr: { op: '×', left: { var: 'hạt' }, right: 2 } },
        { type: 'set', var: 'hạt', expr: 2 }
      ],
      hints: [
        'Tầng 1 (Quan sát): Chạy từng bước Ca 1 (n = 3) và đếm số hạt sau lượt 1 và lượt 2.',
        'Tầng 2 (Khoanh vùng): 1 cộng 2 ra 3 (đã sai ngay lượt 1 — nhân đôi phải là 2!).',
        'Tầng 3 (Cách sửa): Thay bằng khối "Đặt hạt thành hạt × 2".'
      ],
      reasons: [
        { text: 'Nhân đôi là lấy số hạt hiện tại × 2; cộng 2 chỉ tăng đều thêm 2 mỗi lượt.', correct: true },
        { text: 'Cần đặt số hạt ban đầu bằng 2 thay vì 1.', correct: false },
        { text: 'Đặt hạt thành 2 mỗi lượt là đủ.', correct: false }
      ],
      why: 'Nhân đôi là lấy giá trị hiện tại nhân 2; cộng 2 chỉ tăng đều.'
    },

    {
      id: 'SC10',
      kind: 'Scratch',
      level: 'Nâng cao',
      vizType: 'grid',
      title: 'Lưới ô bị đếm thiếu cột',
      goal: 'Đếm ô trong lưới n hàng, mỗi hàng 4 ô',
      desc: 'Robot quét từng hàng của lưới. Mỗi hàng có đúng 4 cột, hãy sửa vòng lặp lồng nhau để đếm đủ toàn bộ ô.',
      tests: [
        [2, 8, 'Ca lộ lỗi'],
        [1, 4, '1 hàng'],
        [0, 0, 'Ca biên (0)'],
        [3, 12, 'Ca mở rộng']
      ],
      inputSpec: parseSingleInt(0, 6, 'Nhập số hàng n (0–6)'),
      oracle: (n) => n * 4,
      suspectBlockId: 'b4',
      suspectLine: 3,
      lineNote: 'Kiểm tra vòng lặp bên trong đang đếm bao nhiêu cột cho mỗi hàng.',
      prediction: {
        testIndex: 0,
        question: 'Với lưới 2 hàng (n = 2), chương trình ĐANG LỖI đếm được mấy ô?',
        choices: ['8 ô (2 × 4)', '6 ô (2 × 3 — thiếu cột 4!)', '4 ô'],
        correctChoice: 1,
        explain: 'Vòng lặp bên trong chỉ lặp 3 lần nên mỗi hàng bỏ sót cột thứ 4, tổng chỉ còn 2 × 3 = 6 ô.'
      },
      starterBlocks: [
        { id: 'b1', type: 'hat', label: 'Khi bấm cờ xanh' },
        { id: 'b2', type: 'set', var: 'đếm', expr: 0, note: 'Khởi tạo bộ đếm = 0' },
        {
          id: 'b3',
          type: 'repeat',
          times: { input: 'n' },
          counterVar: 'hàng',
          body: [
            {
              id: 'b4',
              type: 'repeat',
              times: 3,
              counterVar: 'cột',
              body: [{ id: 'b5', type: 'change', var: 'đếm', delta: 1, note: 'Đếm thêm 1 ô' }]
            }
          ]
        },
        { id: 'b6', type: 'say', var: 'đếm' }
      ],
      palette: [
        { label: 'Lặp lại 3 lần', block: { type: 'repeat', times: 3, counterVar: 'cột' }, tag: 'Khối ban đầu' },
        { label: 'Lặp lại 4 lần', block: { type: 'repeat', times: 4, counterVar: 'cột' }, tag: 'Linh kiện' },
        { label: 'Lặp lại 5 lần', block: { type: 'repeat', times: 5, counterVar: 'cột' }, tag: 'Linh kiện' }
      ],
      guidedValues: [3, 4, 5],
      guidedField: 'times',
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 2 (1 hàng) và nhìn lưới ô trên sa bàn sáng lên mấy cột.',
        'Tầng 2 (Khoanh vùng): Cột thứ 4 của mỗi hàng không bao giờ được tô sáng vì vòng lặp trong chỉ lặp 3 lần.',
        'Tầng 3 (Cách sửa): Thay khối vòng lặp trong thành "Lặp lại 4 lần".'
      ],
      reasons: [
        { text: 'Mỗi hàng có 4 cột nên vòng lặp bên trong phải lặp 4 lần để tổng là n × 4.', correct: true },
        { text: 'Mỗi ô phải tăng biến đếm thêm 4.', correct: false },
        { text: 'Cần bỏ vòng lặp ngoài chỉ giữ vòng lặp trong.', correct: false }
      ],
      why: 'Mỗi hàng có 4 ô, nên vòng trong phải lặp 4 lần; tổng n × 4.'
    },

    /* ======================== PYTHON (10 BÀI: 4 DỄ · 4 TRUNG BÌNH · 2 NÂNG CAO) ======================== */
    {
      id: 'PY01',
      kind: 'Python',
      level: 'Dễ',
      vizType: 'bars',
      title: 'Tổng hai số nhầm phép tính',
      goal: 'In tổng a + b',
      desc: 'Nhập hai số nguyên không âm trên một dòng, tính và in ra tổng của chúng.',
      tests: [
        [[3, 5], 8, 'Ca lộ lỗi'],
        [[0, 7], 7, 'Ca biên (0)'],
        [[2, 2], 4, 'Ca trùng hợp (2+2=2×2)'],
        [[9, 1], 10, 'Ca kiểm chứng']
      ],
      inputSpec: parseTwoInts(0, 1000, 0, 1000, 'Nhập hai số a và b (0–1000)'),
      oracle: ([a, b]) => a + b,
      suspectLine: 1,
      lineNote: 'Xem kỹ toán tử giữa a và b ở dòng tính tong.',
      prediction: {
        testIndex: 0,
        question: 'Với a = 3, b = 5, mã Python ĐANG LỖI sẽ in ra số nào?',
        choices: ['8', '15 (nhân thay vì cộng!)', '-2'],
        correctChoice: 1,
        explain: 'Dòng 2 viết a * b nên tính 3 × 5 = 15 thay vì 3 + 5 = 8.'
      },
      starterCode: 'a, b = map(int, input().split())\ntong = a * b\nprint(tong)',
      solutionCode: 'a, b = map(int, input().split())\ntong = a + b\nprint(tong)',
      guidedSlot: 1,
      guidedTemplate: (v) => `a, b = map(int, input().split())\ntong = a ${v} b\nprint(tong)`,
      guidedOpts: ['*', '-', '+'],
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 1 (3 và 5) — kết quả in ra 15, lớn hơn 8 rất nhiều.',
        'Tầng 2 (Khoanh vùng): Dòng 2 đang dùng dấu "*" (phép nhân) thay vì phép cộng.',
        'Tầng 3 (Cách sửa): Sửa dòng 2 thành `tong = a + b`.'
      ],
      reasons: [
        { text: 'Dấu "*" là phép nhân (3 × 5 = 15); cần đổi thành dấu "+" để tính tổng.', correct: true },
        { text: 'Dòng 1 đọc sai hai số a và b.', correct: false },
        { text: 'Lệnh print(tong) cần đổi thành print(a, b).', correct: false }
      ],
      why: 'Dấu + là phép cộng. Dấu * là phép nhân, dấu - là phép trừ.'
    },

    {
      id: 'PY02',
      kind: 'Python',
      level: 'Trung bình',
      vizType: 'number_strip',
      title: 'Vòng lặp bỏ mất số cuối',
      goal: 'Tính tổng từ 1 đến n, gồm cả n',
      desc: 'Nhập n nguyên không âm, in tổng 1 + 2 + … + n.',
      tests: [
        [4, 10, 'Ca lộ lỗi'],
        [1, 1, 'Ca biên (1)'],
        [0, 0, 'Ca biên (0)'],
        [6, 21, 'Ca mở rộng']
      ],
      inputSpec: parseSingleInt(0, 25, 'Nhập số nguyên n (0–25)'),
      oracle: (n) => (n * (n + 1)) / 2,
      suspectLine: 2,
      lineNote: 'Kiểm tra giá trị cuối cùng mà biến i nhận được trong hàm range(...).',
      prediction: {
        testIndex: 0,
        question: 'Với n = 4, range(1, 4) chỉ cộng 1 + 2 + 3 nên ra tổng bao nhiêu?',
        choices: ['10 (đủ cả 4)', '6 (bỏ sót số 4!)', '15 (cộng thừa số 5)'],
        correctChoice: 1,
        explain: 'Trong Python, range(1, 4) dừng trước 4 nên chỉ sinh 1, 2, 3 → tổng bằng 6.'
      },
      starterCode: 'n = int(input())\ntong = 0\nfor i in range(1, n):\n    tong = tong + i\nprint(tong)',
      solutionCode: 'n = int(input())\ntong = 0\nfor i in range(1, n + 1):\n    tong = tong + i\nprint(tong)',
      guidedSlot: 2,
      guidedTemplate: (v) => `n = int(input())\ntong = 0\nfor i in range(1, ${v}):\n    tong = tong + i\nprint(tong)`,
      guidedOpts: ['n', 'n + 1', 'n + 2'],
      hints: [
        'Tầng 1 (Quan sát): Chạy từng bước Ca 1 (n = 4) và nhìn dải số xem số 4 có được cộng vào không.',
        'Tầng 2 (Khoanh vùng): Trong Python, `range(1, n)` dừng ở `n - 1` nên luôn bỏ mất số `n`.',
        'Tầng 3 (Cách sửa): Sửa dòng 3 thành `for i in range(1, n + 1):`.'
      ],
      reasons: [
        { text: 'Hàm range(1, n) dừng trước cận trên n nên bỏ sót số n; phải viết range(1, n + 1).', correct: true },
        { text: 'Biến tong phải khởi tạo bằng 1 thay vì 0.', correct: false },
        { text: 'Cần viết range(0, n) để đủ số cuối.', correct: false }
      ],
      why: 'range(1, n + 1) gồm cả n vì Python không lấy cận trên.'
    },

    {
      id: 'PY03',
      kind: 'Python',
      level: 'Trung bình',
      vizType: 'number_strip',
      title: 'Đếm số chẵn bị ngược',
      goal: 'Đếm số chẵn từ 1 đến n',
      desc: 'Nhập n nguyên không âm. Số chia cho 2 dư 0 là số chẵn.',
      tests: [
        [5, 2, 'Ca lộ lỗi'],
        [1, 0, 'Ca biên (1)'],
        [2, 1, 'Ca nhỏ'],
        [8, 4, 'Ca mở rộng']
      ],
      inputSpec: parseSingleInt(0, 30, 'Nhập số nguyên n (0–30)'),
      oracle: (n) => Math.floor(n / 2),
      suspectLine: 3,
      lineNote: 'Kiểm tra phép chia lấy dư i % 2 ở dòng điều kiện if.',
      prediction: {
        testIndex: 0,
        question: 'Với n = 5 (các số 1, 2, 3, 4, 5), điều kiện `i % 2 == 1` sẽ đếm ra bao nhiêu?',
        choices: ['2 (đếm số chẵn)', '3 (đếm nhầm các số lẻ 1, 3, 5!)', '0'],
        correctChoice: 1,
        explain: 'i % 2 == 1 đúng với số lẻ (1, 3, 5), nên kết quả là 3 thay vì 2 số chẵn (2, 4).'
      },
      starterCode: 'n = int(input())\ndem = 0\nfor i in range(1, n + 1):\n    if i % 2 == 1:\n        dem = dem + 1\nprint(dem)',
      solutionCode: 'n = int(input())\ndem = 0\nfor i in range(1, n + 1):\n    if i % 2 == 0:\n        dem = dem + 1\nprint(dem)',
      guidedSlot: 3,
      guidedTemplate: (v) => `n = int(input())\ndem = 0\nfor i in range(1, n + 1):\n    if i % 2 ${v}:\n        dem = dem + 1\nprint(dem)`,
      guidedOpts: ['== 1', '> 1', '== 0'],
      hints: [
        'Tầng 1 (Quan sát): Chạy từng bước Ca 1 (n = 5) và xem những số nào làm biến dem tăng lên.',
        'Tầng 2 (Khoanh vùng): Số 1, 3, 5 có phần dư khi chia 2 bằng 1 (số lẻ), còn số chẵn phải dư 0.',
        'Tầng 3 (Cách sửa): Sửa dòng 4 thành `    if i % 2 == 0:`.'
      ],
      reasons: [
        { text: 'Số chẵn chia 2 dư 0 (`i % 2 == 0`); viết `== 1` là đang đếm số lẻ.', correct: true },
        { text: 'Vòng lặp range(1, n + 1) bị thừa 1 số.', correct: false },
        { text: 'Phải kiểm tra `i % 2 > 1` mới ra số chẵn.', correct: false }
      ],
      why: 'Điều kiện i % 2 == 0 mới đếm đúng các số chẵn.'
    },

    {
      id: 'PY04',
      kind: 'Python',
      level: 'Nâng cao',
      vizType: 'string_tape',
      title: 'Máy đọc chữ bỏ mất chữ A',
      goal: 'Đếm cả chữ a và A trong xâu',
      desc: 'Nhập một dòng gồm chữ cái ASCII và khoảng trắng; đếm tổng số ký tự "a" thường hoặc "A" hoa.',
      tests: [
        ['Aa ba', 3, 'Ca lộ lỗi'],
        ['BAN', 1, 'Chỉ có A hoa'],
        ['bbb', 0, 'Ca biên (0)'],
        ['aA A', 3, 'Nhiều chữ hoa']
      ],
      inputSpec: parseAsciiString(24),
      oracle: (s) => [...String(s)].filter((c) => c === 'a' || c === 'A').length,
      suspectLine: 3,
      lineNote: 'Chú ý phân biệt chữ thường "a" và chữ hoa "A" ở dòng điều kiện if.',
      prediction: {
        testIndex: 0,
        question: 'Với xâu "Aa ba", điều kiện `c == \'a\'` chỉ đếm được mấy chữ?',
        choices: ['3 chữ', '2 chữ (bỏ sót chữ A hoa!)', '1 chữ'],
        correctChoice: 1,
        explain: 'Python phân biệt chữ hoa và chữ thường nên ký tự đầu "A" bị bỏ qua, chỉ đếm 2 chữ "a".'
      },
      starterCode: "s = input()\ndem = 0\nfor c in s:\n    if c == 'a':\n        dem = dem + 1\nprint(dem)",
      solutionCode: "s = input()\ndem = 0\nfor c in s:\n    if c == 'a' or c == 'A':\n        dem = dem + 1\nprint(dem)",
      guidedSlot: 3,
      guidedTemplate: (v) => `s = input()\ndem = 0\nfor c in s:\n    if ${v}:\n        dem = dem + 1\nprint(dem)`,
      guidedOpts: ["c == 'a'", "c == 'a' or c == 'A'", "c == 'A'"],
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 2 ("BAN") — có một chữ A hoa nhưng kết quả in ra 0.',
        'Tầng 2 (Khoanh vùng): Trong Python, `\'A\'` khác `\'a\'`. Dòng 4 chỉ kiểm tra mỗi chữ `\'a\'` thường.',
        'Tầng 3 (Cách sửa): Nối hai điều kiện bằng `or`: `    if c == \'a\' or c == \'A\':`.'
      ],
      reasons: [
        { text: 'Python phân biệt hoa/thường nên cần nối hai điều kiện bằng `or` (`c == \'a\' or c == \'A\'`).', correct: true },
        { text: 'Vòng lặp `for c in s:` bỏ qua ký tự đầu tiên.', correct: false },
        { text: 'Chỉ cần đổi thành `c == \'A\'` là đủ.', correct: false }
      ],
      why: 'Dùng or để nhận cả hai ký tự, không chỉ chữ thường hay chữ hoa.'
    },

    {
      id: 'PY05',
      kind: 'Python',
      level: 'Nâng cao',
      vizType: 'candy_mod',
      title: 'Kẹo chia dư thành mất hết',
      goal: 'Tính số kẹo còn dư sau khi chia',
      desc: 'Nhập a, b nguyên (a ≥ 0, b > 0). Chia đều a viên kẹo cho b bạn; in số kẹo còn dư.',
      tests: [
        [[17, 5], 2, 'Ca lộ lỗi'],
        [[12, 4], 0, 'Chia hết (dư 0)'],
        [[3, 5], 3, 'Ca biên (a < b)'],
        [[0, 4], 0, 'Ca biên (0 kẹo)']
      ],
      inputSpec: parseTwoInts(0, 500, 1, 50, 'Nhập số kẹo a (0–500) và số bạn b (1–50)'),
      oracle: ([a, b]) => a % b,
      suspectLine: 1,
      lineNote: 'Phân biệt toán tử chia lấy thương nguyên `//` và chia lấy phần dư `%`.',
      prediction: {
        testIndex: 0,
        question: '17 viên kẹo chia 5 bạn: phép `17 // 5` đang in ra thương hay dư?',
        choices: ['2 (số dư)', '3 (thương — mỗi bạn được 3 viên!)', '12 (phép trừ)'],
        correctChoice: 1,
        explain: '17 chia 5 được 3 dư 2. Toán tử // cho thương là 3 chứ không phải phần dư 2.'
      },
      starterCode: 'a, b = map(int, input().split())\ndu = a // b\nprint(du)',
      solutionCode: 'a, b = map(int, input().split())\ndu = a % b\nprint(du)',
      guidedSlot: 1,
      guidedTemplate: (v) => `a, b = map(int, input().split())\ndu = a ${v} b\nprint(du)`,
      guidedOpts: ['//', '%', '-'],
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 2 (12 chia 4) — chia hết đáng ra dư 0, nhưng máy in ra 3!',
        'Tầng 2 (Khoanh vùng): Toán tử `//` là chia lấy thương nguyên, không phải lấy số dư.',
        'Tầng 3 (Cách sửa): Sửa dòng 2 thành `du = a % b`.'
      ],
      reasons: [
        { text: 'Toán tử `%` lấy phần dư, còn `//` lấy thương nguyên.', correct: true },
        { text: 'Phải lấy `a - b` để ra số kẹo còn dư.', correct: false },
        { text: 'Phải đảo vị trí `b // a`.', correct: false }
      ],
      why: '% cho phần dư; // cho thương nguyên. Số dư luôn nhỏ hơn số bạn.'
    },

    {
      id: 'PY06',
      kind: 'Python',
      level: 'Dễ',
      vizType: 'rect_perimeter',
      title: 'Chu vi hình chữ nhật thiếu cạnh',
      goal: 'Tính chu vi hình chữ nhật dài a, rộng b',
      desc: 'Nhập hai số nguyên dương trên một dòng, in chu vi 2 × (a + b).',
      tests: [
        [[3, 5], 16, 'Ca lộ lỗi'],
        [[1, 1], 4, 'Hình vuông nhỏ'],
        [[2, 6], 16, 'Ca mở rộng'],
        [[5, 5], 20, 'Hình vuông']
      ],
      inputSpec: parseTwoInts(1, 200, 1, 200, 'Nhập chiều dài a và rộng b (1–200)'),
      oracle: ([a, b]) => 2 * (a + b),
      suspectLine: 1,
      lineNote: 'Hình chữ nhật có 4 cạnh (2 chiều dài + 2 chiều rộng). Kiểm tra công thức dòng 2.',
      prediction: {
        testIndex: 0,
        question: 'Hình chữ nhật dài 3, rộng 5: dòng `cv = a + b` mới tính được bao nhiêu?',
        choices: ['16 (đủ 4 cạnh)', '8 (mới được nửa chu vi!)', '15 (diện tích)'],
        correctChoice: 1,
        explain: 'a + b = 8 mới là tổng của 1 chiều dài và 1 chiều rộng (nửa chu vi).'
      },
      starterCode: 'a, b = map(int, input().split())\ncv = a + b\nprint(cv)',
      solutionCode: 'a, b = map(int, input().split())\ncv = 2 * (a + b)\nprint(cv)',
      guidedSlot: 1,
      guidedTemplate: (v) => `a, b = map(int, input().split())\ncv = ${v}\nprint(cv)`,
      guidedOpts: ['a + b', 'a * b', '2 * (a + b)'],
      hints: [
        'Tầng 1 (Quan sát): Với a = 3, b = 5, hình có 4 cạnh 3 + 5 + 3 + 5 = 16, nhưng máy chỉ in 8.',
        'Tầng 2 (Khoanh vùng): Công thức `a + b` mới tính nửa chu vi (2 cạnh).',
        'Tầng 3 (Cách sửa): Sửa dòng 2 thành `cv = 2 * (a + b)`.'
      ],
      reasons: [
        { text: 'Chu vi hình chữ nhật gồm 4 cạnh nên phải nhân đôi tổng `(a + b)`: `2 * (a + b)`.', correct: true },
        { text: 'Chu vi tính bằng `a * b`.', correct: false },
        { text: 'Chỉ cần cộng thêm 2 vào `a + b`.', correct: false }
      ],
      why: 'Cộng a+b rồi nhân 2 mới đủ bốn cạnh.'
    },

    {
      id: 'PY07',
      kind: 'Python',
      level: 'Dễ',
      vizType: 'compare_bars',
      title: 'Chọn số lớn bị ngược',
      goal: 'In số lớn hơn giữa a và b',
      desc: 'Nhập hai số nguyên trên một dòng, in ra giá trị lớn nhất trong hai số.',
      tests: [
        [[3, 7], 7, 'Ca lộ lỗi (a < b)'],
        [[8, 2], 8, 'Ca lộ lỗi (a > b)'],
        [[4, 4], 4, 'Ca biên (a = b)'],
        [[-2, -5], -2, 'Ca biên (số âm)']
      ],
      inputSpec: parseTwoInts(-500, 500, -500, 500, 'Nhập hai số nguyên a và b (-500 đến 500)'),
      oracle: ([a, b]) => Math.max(a, b),
      suspectLine: 1,
      lineNote: 'Xem dấu so sánh ở dòng `if a < b:`: khi a nhỏ hơn b thì chương trình đang in số nào?',
      prediction: {
        testIndex: 0,
        question: 'Với a = 3, b = 7, dòng `if a < b: print(a)` sẽ in ra số nào?',
        choices: ['7 (số lớn)', '3 (in nhầm số bé!)', '10'],
        correctChoice: 1,
        explain: '3 < 7 là Đúng nên chương trình chạy `print(a)` và in số bé hơn là 3.'
      },
      starterCode: 'a, b = map(int, input().split())\nif a < b:\n    print(a)\nelse:\n    print(b)',
      solutionCode: 'a, b = map(int, input().split())\nif a > b:\n    print(a)\nelse:\n    print(b)',
      guidedSlot: 1,
      guidedTemplate: (v) => `a, b = map(int, input().split())\nif a ${v} b:\n    print(a)\nelse:\n    print(b)`,
      guidedOpts: ['<', '>', '=='],
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 1 (3 và 7) và Ca 4 (-2 và -5) — chương trình luôn in số bé hơn!',
        'Tầng 2 (Khoanh vùng): Nếu muốn `print(a)` khi a lớn hơn b thì điều kiện phải là `a > b`.',
        'Tầng 3 (Cách sửa): Sửa dòng 2 thành `if a > b:` (hoặc đổi chỗ hai lệnh print).'
      ],
      reasons: [
        { text: 'Điều kiện `a < b` rồi in `a` là đang tìm số nhỏ hơn; cần sửa thành `if a > b:`.', correct: true },
        { text: 'Cần dùng `if a == b:` để tìm số lớn hơn.', correct: false },
        { text: 'Không thể so sánh được hai số âm.', correct: false }
      ],
      why: 'So sánh >, nếu sai in b; hai số bằng nhau thì in số nào cũng đúng.'
    },

    {
      id: 'PY08',
      kind: 'Python',
      level: 'Dễ',
      vizType: 'clock_convert',
      title: 'Đổi phút nhầm đơn vị',
      goal: 'In số giây trong n phút',
      desc: 'Nhập n phút nguyên không âm. Biết 1 phút = 60 giây, hãy in tổng số giây.',
      tests: [
        [3, 180, 'Ca lộ lỗi'],
        [1, 60, '1 phút'],
        [0, 0, 'Ca biên (0 phút)'],
        [12, 720, 'Ca mở rộng']
      ],
      inputSpec: parseSingleInt(0, 600, 'Nhập số phút n (0–600)'),
      oracle: (n) => n * 60,
      suspectLine: 1,
      lineNote: 'Kiểm tra phép toán đổi từ phút sang giây ở dòng 2.',
      prediction: {
        testIndex: 0,
        question: 'Với n = 3 phút, dòng `giay = n + 60` sẽ in ra bao nhiêu giây?',
        choices: ['180 giây', '63 giây (cộng thay vì nhân!)', '0 giây'],
        correctChoice: 1,
        explain: 'Cộng 3 + 60 ra 63 giây, sai vì mỗi phút có 60 giây nên 3 phút phải là 3 × 60 = 180.'
      },
      starterCode: 'n = int(input())\ngiay = n + 60\nprint(giay)',
      solutionCode: 'n = int(input())\ngiay = n * 60\nprint(giay)',
      guidedSlot: 1,
      guidedTemplate: (v) => `n = int(input())\ngiay = n ${v} 60\nprint(giay)`,
      guidedOpts: ['+', '*', '//'],
      hints: [
        'Tầng 1 (Quan sát): Thử Ca 3 (n = 0 phút) — đáng ra là 0 giây nhưng máy lại in 60!',
        'Tầng 2 (Khoanh vùng): 1 phút bằng 60 giây, nên n phút phải nhân với 60 chứ không cộng 60.',
        'Tầng 3 (Cách sửa): Sửa dòng 2 thành `giay = n * 60`.'
      ],
      reasons: [
        { text: 'Mỗi phút có 60 giây nên cần phép nhân `n * 60`, không phải phép cộng `n + 60`.', correct: true },
        { text: 'Cần chia `n // 60` để đổi phút sang giây.', correct: false },
        { text: 'Cần trừ 60 đi.', correct: false }
      ],
      why: 'Nhân số phút với 60 để đổi sang giây.'
    },

    {
      id: 'PY09',
      kind: 'Python',
      level: 'Trung bình',
      vizType: 'digits_split',
      title: 'Tách hàng chục bị nhầm',
      goal: 'Tính tổng hai chữ số của n',
      desc: 'Nhập số nguyên n có 2 chữ số (10 đến 99). In tổng chữ số hàng chục và chữ số hàng đơn vị.',
      tests: [
        [47, 11, 'Ca lộ lỗi'],
        [10, 1, 'Ca biên (10)'],
        [99, 18, 'Ca trùng hợp (9=9)'],
        [82, 10, 'Ca kiểm chứng']
      ],
      inputSpec: parseSingleInt(10, 99, 'Nhập số có 2 chữ số n (10–99)'),
      oracle: (n) => Math.floor(n / 10) + (n % 10),
      suspectLine: 1,
      lineNote: 'Xem cách tách chữ số hàng chục ở dòng 2: dùng chia lấy dư `%` hay chia lấy thương `//`?',
      prediction: {
        testIndex: 0,
        question: 'Với n = 47, cả hai dòng đều dùng `n % 10` nên tổng in ra là mấy?',
        choices: ['11 (4 + 7)', '14 (7 + 7 — tách nhầm đơn vị hai lần!)', '477'],
        correctChoice: 1,
        explain: '47 % 10 = 7 (hàng đơn vị). Dùng % cho cả chuc và donvi sẽ tính 7 + 7 = 14.'
      },
      starterCode: 'n = int(input())\nchuc = n % 10\ndonvi = n % 10\nprint(chuc + donvi)',
      solutionCode: 'n = int(input())\nchuc = n // 10\ndonvi = n % 10\nprint(chuc + donvi)',
      guidedSlot: 1,
      guidedTemplate: (v) => `n = int(input())\nchuc = n ${v} 10\ndonvi = n % 10\nprint(chuc + donvi)`,
      guidedOpts: ['%', '//', '*'],
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 1 (47) và xem giá trị hai biến `chuc` và `donvi` — cả hai đều bằng 7!',
        'Tầng 2 (Khoanh vùng): 47 chia 10 được thương 4 (hàng chục), dư 7 (hàng đơn vị).',
        'Tầng 3 (Cách sửa): Sửa dòng 2 thành `chuc = n // 10`.'
      ],
      reasons: [
        { text: 'Chia lấy thương nguyên `n // 10` cho chữ số hàng chục; `n % 10` là hàng đơn vị.', correct: true },
        { text: 'Phải nhân `n * 10` để lấy hàng chục.', correct: false },
        { text: 'Cần sửa dòng 3 thành `donvi = n // 10`.', correct: false }
      ],
      why: 'Dùng // để tách hàng chục, % tách hàng đơn vị.'
    },

    {
      id: 'PY10',
      kind: 'Python',
      level: 'Trung bình',
      vizType: 'number_strip',
      title: 'Bộ đếm ngưỡng bỏ sót mốc',
      goal: 'Đếm các số từ 1 đến n không nhỏ hơn 5',
      desc: 'Nhập n nguyên không âm. Đếm xem có bao nhiêu số i từ 1 đến n thỏa mãn i ≥ 5.',
      tests: [
        [5, 1, 'Ca biên (5)'],
        [4, 0, 'Dưới ngưỡng'],
        [9, 5, 'Ca mở rộng'],
        [0, 0, 'Ca biên (0)']
      ],
      inputSpec: parseSingleInt(0, 25, 'Nhập số nguyên n (0–25)'),
      oracle: (n) => Math.max(0, n - 4),
      suspectLine: 3,
      lineNote: 'Kiểm tra phép so sánh với mốc 5 ở dòng `if i > 5:`.',
      prediction: {
        testIndex: 0,
        question: 'Với n = 5, điều kiện `if i > 5:` sẽ đếm ra bao nhiêu số?',
        choices: ['1 (gồm số 5)', '0 (bỏ sót số 5!)', '4 (đếm các số nhỏ hơn 5)'],
        correctChoice: 1,
        explain: 'Với n = 5, khi i = 5 thì `5 > 5` là Sai, nên không số nào được đếm (ra 0).'
      },
      starterCode: 'n = int(input())\ndem = 0\nfor i in range(1, n + 1):\n    if i > 5:\n        dem = dem + 1\nprint(dem)',
      solutionCode: 'n = int(input())\ndem = 0\nfor i in range(1, n + 1):\n    if i >= 5:\n        dem = dem + 1\nprint(dem)',
      guidedSlot: 3,
      guidedTemplate: (v) => `n = int(input())\ndem = 0\nfor i in range(1, n + 1):\n    if i ${v} 5:\n        dem = dem + 1\nprint(dem)`,
      guidedOpts: ['>', '<', '>='],
      hints: [
        'Tầng 1 (Quan sát): Chạy Ca 1 (n = 5) — khi con trỏ đến số 5, điều kiện báo Sai!',
        'Tầng 2 (Khoanh vùng): "Không nhỏ hơn 5" nghĩa là lớn hơn HOẶC BẰNG 5 (`>= 5`).',
        'Tầng 3 (Cách sửa): Sửa dòng 4 thành `    if i >= 5:`.'
      ],
      reasons: [
        { text: 'Điều kiện `>= 5` mới tính cả mốc 5; dấu `>` bỏ sót số 5.', correct: true },
        { text: 'Vòng lặp thiếu `n + 1`.', correct: false },
        { text: 'Phải đổi thành `i < 5`.', correct: false }
      ],
      why: 'Điều kiện >= 5 đếm cả số 5, còn > bỏ mất mốc.'
    }
  ];

  global.ThtLab = global.ThtLab || {};
  global.ThtLab.Cases = CASES;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CASES;
  }
})(typeof window !== 'undefined' ? window : globalThis);
