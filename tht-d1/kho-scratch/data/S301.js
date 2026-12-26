sample('S301', {
  vars: ['Điểm', 'Lượt', 'Vị trí giỏ'],
  hiddenVars: ['Vị trí giỏ'],
  positions: [
    [0, -120],
    [-140, 123],
    [196, 50],
  ],
  sizes: [108, 64, 66],
  hints: ['mx', 'repeat', 'dy'],
  notes: [
    'Theo tay đến khi hết ba lượt.',
    'Rơi đúng ba lần. Chỉ chấm khi sao chạm miệng giỏ.',
    'Báo màu sau mỗi lần hứng.',
  ],
  scripts: [
    [
      1,
      ['flag'],
      ['set', 'Điểm', 0],
      ['set', 'Lượt', 0],
      ['go', -140, 123],
      ['show'],
      ['wait', 1],
      [
        'repeat',
        3,
        [
          ['go', ['-', ['×', 140, ['var', 'Lượt']], 140], 123],
          [
            'repeat',
            21,
            [
              ['dy', -10],
              ['wait', 0.06],
            ],
          ],
          [
            'either',
            ['<', ['math', 'abs', ['-', ['pos'], ['var', 'Vị trí giỏ']]], 40],
            [
              ['add', 'Điểm', 1],
              ['send', 'Trúng'],
            ],
            [['send', 'Lỡ']],
          ],
          ['add', 'Lượt', 1],
        ],
      ],
      ['hide'],
      ['send', 'Kết quả'],
    ],
    [
      0,
      ['flag'],
      ['say', 'Hứng sao nhé!'],
      ['wait', 0.1],
      [
        'until',
        ['=', ['var', 'Lượt'], 3],
        [
          ['go', ['mx'], -120],
          ['set', 'Vị trí giỏ', ['pos']],
        ],
      ],
    ],
    [2, ['flag'], ['effect', 'COLOR', 0]],
    [2, ['receive', 'Trúng'], ['effect', 'COLOR', 65], ['say', 'Trúng!']],
    [2, ['receive', 'Lỡ'], ['effect', 'COLOR', 0], ['say', 'Lỡ rồi!']],
    [0, ['receive', 'Kết quả'], ['say', ['join', 'Bạn hứng được ', ['join', ['var', 'Điểm'], ' sao!']]]],
  ],
  guide: [
    [
      0,
      'Chọn Sao. Xóa điểm và lượt cũ, hiện sao rồi dành một giây cho bạn đặt giỏ.',
      'Bấm cờ, thấy sao và hai số 0.',
      6,
    ],
    [
      1,
      'Chọn Giỏ. Sau khi sao đặt lại lượt, đi theo x của tay và lưu vị trí ngang. Giữ y ở −120.',
      'Rê sang trái rồi phải. Giỏ không đi lên.',
    ],
    [2, 'Đặt đèn về màu ban đầu và xóa lời báo cũ.', 'Cờ xanh làm đèn trở về màu đỏ.'],
    [
      3,
      'Tạo tin Trúng. Đổi đèn sang xanh để người chơi thấy vừa có điểm.',
      'Nháy chồng lệnh, đèn báo trúng.',
    ],
    [4, 'Tạo tin Lỡ và trả đèn về đỏ để phân biệt với lần hứng thành công.', 'Nháy thử, đèn báo lỡ.'],
    [
      0,
      'Nối vòng lặp vào Sao. Lượt 0, 1, 2 cho ba đường rơi. Sau 21 bước mới so khoảng cách ngang với 40, chấm đúng một lần rồi tăng lượt.',
      'Đón bên trái, tránh ở giữa rồi đón bên phải. Điểm là 2 khi sao biến mất.',
    ],
    [
      5,
      'Chọn Giỏ. Ghép điểm với lời kết khi nhận Kết quả.',
      'Giỏ dừng và báo đúng số sao dù em còn rê chuột.',
    ],
  ],
  bugs: [
    { path: [0, 7, 2, 2, 2, 0, 2], wrong: 2, fix: 'Tăng Điểm đúng 1 thay vì 2 khi hứng trúng.' },
    { path: [0, 8], kind: 'omit', fix: 'Thêm ẩn sau vòng lặp ba lượt để sao cuối không còn trên sân.' },
  ],
  extra: [
    ['Tăng tốc rơi', 'Giảm thời gian đợi của từng bước ở lượt cuối.'],
    ['Thưởng chuỗi trúng', 'Đếm liên tiếp, đặt lại khi lỡ và thưởng khi đủ ba lần.'],
  ],
  score: [
    'Giỏ chỉ di chuyển ngang',
    'Mỗi lần trúng được một điểm',
    'Bỏ lỡ không tăng điểm',
    'Hết ba sao thì giỏ dừng và báo tổng',
  ],
});
