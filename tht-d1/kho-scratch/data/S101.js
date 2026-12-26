sample('S101', {
  vars: ['Nhịp'],
  bell: true,
  positions: [
    [-100, 0],
    [94, 0],
  ],
  sizes: [135, 125],
  hints: ['play', 'timer', '<'],
  notes: ['Gõ tiếng mở đầu và nghe bạn yêu cầu gõ lại.', 'Canh một giây rồi nhắc chuông gõ lại.'],
  scripts: [
    [0, ['flag'], ['set', 'Nhịp', 1], ['play', 'Chuông']],
    [
      1,
      ['click'],
      [
        'if',
        ['=', ['var', 'Nhịp'], 1],
        [
          [
            'either',
            ['<', ['timer'], 1],
            [['tell', 'Sớm quá!', 0.5]],
            [
              ['set', 'Nhịp', 2],
              ['send', 'Gõ lại'],
            ],
          ],
        ],
      ],
    ],
    [0, ['receive', 'Gõ lại'], ['play', 'Chuông'], ['say', 'Hết một ô nhịp!']],
  ],
  guide: [
    [
      0,
      'Ghi số thứ tự tiếng đầu. Cờ xanh tự đặt lại đồng hồ để em canh khoảng cách.',
      'Bấm cờ. Nhịp là 1 và đồng hồ bắt đầu chạy.',
      2,
    ],
    [
      0,
      'Dùng âm Chuông có sẵn trong thẻ Âm thanh. Chọn phát đến hết để nghe đủ tiếng đầu.',
      'Khởi động lại, nghe một tiếng.',
      3,
    ],
    [
      1,
      'Chọn Bạn máy. Tạo tin Gõ lại. Chỉ nhận yêu cầu khi Nhịp còn là 1. Bấm sớm thì nhắc chờ, đủ một giây mới đổi nhịp và gửi tin.',
      'Thử bấm ngay lúc nghe chuông. Nhịp vẫn là 1. Đợi rồi bấm lại, Nhịp thành 2.',
    ],
    [
      2,
      'Chọn Chuông. Khi bạn gửi tin, gõ tiếng đáp rồi báo hết ô nhịp.',
      'Bấm lại nhiều lần, không có tiếng thứ ba.',
    ],
  ],
  bugs: [
    {
      path: [1, 2, 2, 0, 1, 2],
      wrong: 3,
      fix: 'Đổi mốc chờ 3 giây thành 1 giây trong điều kiện của Bạn máy.',
    },
  ],
  extra: [
    ['Đổi nhịp chờ', 'Cho bạn đợi hai giây và nhắc mốc mới bằng lời.'],
    ['Nhịp thứ ba', 'Sau tiếng thứ hai, đặt lại đồng hồ và cho phép gõ thêm đúng một lần.'],
  ],
  score: [
    'Cờ xanh phát tiếng đầu',
    'Bấm trước một giây có lời nhắc',
    'Đợi đủ rồi bấm được tiếng thứ hai',
    'Sau hai tiếng, bấm thêm không phát âm',
  ],
});
