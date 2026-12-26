sample('S201', {
  vars: ['Số quả', 'Giá', 'Tiền'],
  positions: [
    [0, 66],
    [-136, -12],
    [136, -12],
    [0, -93],
  ],
  sizes: [115, 110, 110, 150],
  hints: ['add', '×', '>'],
  notes: [
    'Báo giá và tính lại tiền theo số quả.',
    'Bán thêm từng quả.',
    'Không lấy cam ra khi giỏ rỗng.',
    'Cho biết trong giỏ có bao nhiêu quả.',
  ],
  scripts: [
    [
      0,
      ['flag'],
      ['set', 'Số quả', 0],
      ['set', 'Giá', 3],
      ['set', 'Tiền', 0],
      ['say', 'Mỗi quả 3 nghìn đồng'],
    ],
    [1, ['click'], ['add', 'Số quả', 1], ['send', 'Tính lại']],
    [
      2,
      ['click'],
      [
        'either',
        ['>', ['var', 'Số quả'], 0],
        [
          ['add', 'Số quả', -1],
          ['send', 'Tính lại'],
        ],
        [['tell', 'Giỏ trống rồi!', 0.6]],
      ],
    ],
    [
      0,
      ['receive', 'Tính lại'],
      ['set', 'Tiền', ['×', ['var', 'Số quả'], ['var', 'Giá']]],
      ['say', ['join', ['var', 'Tiền'], ' nghìn đồng']],
    ],
    [3, ['receive', 'Tính lại'], ['say', ['join', ['var', 'Số quả'], ' quả']]],
    [3, ['flag'], ['say', 'Giỏ trống']],
  ],
  guide: [
    [
      0,
      'Chọn Cam. Đặt số quả và tiền về 0. Ghi đơn giá theo nghìn đồng để cả quầy dùng chung.',
      'Bấm cờ, Giá là 3, các ô còn lại là 0.',
    ],
    [5, 'Cho Giỏ báo trống để xóa số quả của lượt trước.', 'Giỏ chưa có cam.'],
    [1, 'Ở nút Thêm, tăng một quả rồi phát tin Tính lại.', 'Bấm cộng hai lần, được hai quả.'],
    [
      2,
      'Ở nút Bớt, chỉ trừ khi vẫn còn quả. Nếu giỏ trống, nhắc người mua.',
      'Bấm trừ ba lần. Số quả dừng ở 0.',
    ],
    [
      3,
      'Khi Cam nghe tin, nhân số quả với giá. Ghép đơn vị vào sau số tiền.',
      'Bốn quả giá 12 nghìn đồng. Bớt một còn 9.',
    ],
    [4, 'Để Giỏ nghe cùng tin và đọc số quả mới cho người mua.', 'Bớt đến hết. Giỏ báo 0 quả và tiền về 0.'],
  ],
  bugs: [
    {
      path: [3, 2, 2, 0],
      wrong: '+',
      fix: 'Đổi cộng thành nhân trong phép tính Tiền. Bốn quả phải có giá 12 nghìn đồng.',
    },
    { path: [2, 2, 1, 2], wrong: -1, fix: 'Chỉ cho bớt khi Số quả lớn hơn 0, không dùng mốc −1.' },
  ],
  extra: [
    ['Bán cam theo cặp', 'Tạo nút thêm hai quả rồi phát cùng tin Tính lại.'],
    ['Giảm giá cho giỏ lớn', 'Từ năm quả trở lên, trừ 2 nghìn đồng trên cả giỏ.'],
  ],
  score: [
    'Giỏ rỗng khi bấm cờ',
    'Không thể bớt quá số cam đang có',
    'Tiền bằng số quả nhân với giá 3',
    'Lời báo đúng số quả và đơn vị tiền',
  ],
});
