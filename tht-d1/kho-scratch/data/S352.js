sample('S352', {
  positions: [
    [-160, -60],
    [0, -45],
    [156, 48],
  ],
  sizes: [31, 100, 100],
  vars: ['Điểm', 'Đang đi'],
  notes: [
    'Chỉ sang tầng đêm khi đã qua cửa đầu.',
    'Cho An qua khi trời sáng.',
    'Kiểm tra xem An đã qua cửa ngày chưa.',
  ],
  scripts: [
    [
      0,
      ['flag'],
      ['set', 'Điểm', 0],
      ['set', 'Đang đi', 0],
      ['back', 'Ngày'],
      ['go', -160, -60],
      ['wear', 'Một'],
      ['say', 'Tìm cửa mặt trời nhé!'],
    ],
    [1, ['flag'], ['wear', 'Một']],
    [2, ['flag'], ['wear', 'Một']],
    [
      1,
      ['click'],
      [
        'either',
        ['=', ['+', ['var', 'Điểm'], ['var', 'Đang đi']], 0],
        [
          ['set', 'Đang đi', 1],
          ['wear', 'Hai'],
          ['send', 'Qua ngày'],
        ],
        [['tell', 'Đã mở!', 0.4]],
      ],
    ],
    [
      0,
      ['receive', 'Qua ngày'],
      ['glide', 0.7, -84, -46],
      ['back', 'Đêm'],
      ['add', 'Điểm', 1],
      ['set', 'Đang đi', 0],
      ['say', 'Tìm cửa trăng nào!'],
    ],
    [
      2,
      ['click'],
      [
        'either',
        ['=', ['var', 'Điểm'], 1],
        [
          ['add', 'Điểm', 1],
          ['wear', 'Hai'],
          ['send', 'Qua đêm'],
        ],
        [
          [
            'either',
            ['=', ['var', 'Điểm'], 0],
            [['tell', 'Chờ qua cửa mặt trời trước nhé!', 0.5]],
            [['tell', 'Đã qua!', 0.35]],
          ],
        ],
      ],
    ],
    [0, ['receive', 'Qua đêm'], ['glide', 0.8, 66, 38], ['wear', 'Ba'], ['say', 'Đủ hai điểm rồi!']],
  ],
  guide: [
    [0, 'Đưa An về góc trái dưới trời sáng.', 'Điểm về 0, An nhắc tìm mặt trời.'],
    [1, 'Đóng cửa mặt trời khi bấm cờ.', 'Cửa có hình tròn vàng.'],
    [2, 'Đặt cửa trăng về dáng ban đầu.', 'Không cửa nào có dấu đúng.'],
    [3, 'Khi Điểm và Đang đi đều bằng 0, đặt Đang đi thành 1 ngay để khóa cửa ngày.', 'Bấm hai lần vẫn chỉ có một điểm.'],
    [4, 'Đến cửa mới đổi sang đêm, cộng điểm và đặt Đang đi về 0.', 'An nhắc tìm mặt trăng.'],
    [
      5,
      'Kiểm tra điểm trước khi mở cửa trăng. Nhắc người đến sớm hoặc đã đi qua.',
      'Thử cửa trăng trước, điểm vẫn bằng 0.',
    ],
    [6, 'Đưa An lên cao để mừng chiến thắng.', 'Hai cửa đều hiện dấu đúng.'],
  ],
  score: [
    'Bấm cửa trăng trước có lời nhắc',
    'Cửa ngày mở, trời tối và em có 1 điểm',
    'Mỗi cửa chỉ cho điểm một lần',
    'An đến cửa trăng và báo đủ 2 điểm',
  ],
  extra: [
    ['Cầu thang lên tầng đêm', 'Chia lần lướt thứ hai thành ba bậc đi lên.'],
    ['Thưởng đi đúng thứ tự', 'Đếm số lần chọn nhầm, khen riêng lượt không sai.'],
  ],
  bugs: [
    { path: [4, 3], kind: 'omit', fix: 'Trời còn sáng. Đổi phông sang Đêm sau khi An lướt đến cửa ngày.' },
    {
      path: [5, 2, 2, 0],
      kind: 'omit',
      fix: 'Em chỉ được một điểm. Cộng 1 vào Điểm trước khi đổi dáng cửa trăng.',
    },
  ],
});
