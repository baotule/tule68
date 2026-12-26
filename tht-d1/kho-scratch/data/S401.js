sample('S401', {
  vars: ['Giờ', 'Góc'],
  positions: [
    [-170, -30],
    [94, 65],
    [0, -102],
  ],
  sizes: [86, 99, 130],
  layers: [3, 2, 1],
  hints: ['back', 'math', 'size'],
  notes: [
    'Tăng giờ và đi theo cung tròn.',
    'Cho thấy trời thay đổi vào trưa và chiều.',
    'Ngắn nhất giữa trưa, dài hơn khi nắng xiên.',
  ],
  scripts: [
    [
      0,
      ['flag'],
      ['set', 'Giờ', 6],
      ['set', 'Góc', 0],
      ['go', -170, -30],
      ['back', 'Sáng'],
      ['say', '6 giờ. Bấm để đổi giờ!'],
    ],
    [
      0,
      ['click'],
      [
        'if',
        ['<', ['var', 'Giờ'], 18],
        [
          ['add', 'Giờ', 1],
          ['add', 'Góc', 15],
          ['send', 'Đổi giờ'],
        ],
      ],
    ],
    [
      0,
      ['receive', 'Đổi giờ'],
      [
        'go',
        ['×', -170, ['math', 'cos', ['var', 'Góc']]],
        ['-', ['×', 150, ['math', 'sin', ['var', 'Góc']]], 30],
      ],
      ['say', ['join', ['var', 'Giờ'], ' giờ']],
      ['if', ['=', ['var', 'Giờ'], 18], [['say', '18 giờ. Hết ngày!']]],
    ],
    [1, ['flag'], ['go', 94, 65]],
    [
      1,
      ['receive', 'Đổi giờ'],
      ['dx', -9],
      ['if', ['=', ['var', 'Giờ'], 12], [['back', 'Trưa']]],
      ['if', ['=', ['var', 'Giờ'], 15], [['back', 'Chiều']]],
    ],
    [2, ['flag'], ['size', 130]],
    [2, ['receive', 'Đổi giờ'], ['size', ['+', 40, ['×', 15, ['math', 'abs', ['-', ['var', 'Giờ'], 12]]]]]],
  ],
  guide: [
    [
      0,
      'Chọn Mặt Trời. Đặt giờ đầu là 6, góc là 0 và chọn phông Sáng.',
      'Mặt Trời ở bên trái tại (−170, −30).',
    ],
    [
      1,
      'Từ 6 đến 18 có 12 khoảng. Chia nửa vòng 180 độ thành 12 phần nên mỗi giờ tăng 15 độ. Chỉ gửi tin khi chưa đến 18.',
      'Bấm một lần, Giờ là 7 và Góc là 15.',
    ],
    [
      2,
      'Trong nhóm Phép toán, chọn cos để tính x và sin để tính y. Ghép giờ vào lời nói, báo hết ngày khi tới bờ phải.',
      'Sau sáu lần bấm, Mặt Trời ở (0, 120).',
    ],
    [3, 'Đưa Mây về bên phải lúc bình minh.', 'Bấm cờ, mây trở về x = 94.'],
    [
      4,
      'Cho mây trôi sang trái mỗi giờ. Lúc 12 giờ chuyển sáng hơn, 15 giờ chuyển màu chiều.',
      'Đối chiếu nền ở 11, 12, 14 và 15 giờ.',
    ],
    [5, 'Chọn Bóng. Đặt kích thước lớn lúc sáng sớm.', 'Bóng ban đầu dài bằng lúc hoàng hôn.'],
    [
      6,
      'Lấy giá trị tuyệt đối của hiệu giữa giờ hiện tại và 12 để tính số giờ cách trưa. Mỗi giờ cách trưa làm bóng dài thêm.',
      'Bóng ngắn nhất lúc 12 giờ. Bấm thêm sau 18 giờ, cả ba vật đứng yên.',
    ],
  ],
  bugs: [
    { path: [1, 2, 2, 1, 2], wrong: 10, fix: 'Đổi bước tăng Góc từ 10 thành 15 để hết ngày đi đủ 180 độ.' },
    { path: [4, 4, 1, 2], wrong: 17, fix: 'Chọn phông Chiều lúc 15 giờ thay vì 17 giờ.' },
  ],
  extra: [
    ['Mây đến bờ trái', 'Điều chỉnh bước ngang để mây ở x = −50 lúc 18 giờ.'],
    ['Đồng hồ nửa giờ', 'Mỗi lần tăng 0,5 giờ và 7,5 độ. Đếm lại số lần chạm.'],
  ],
  score: [
    'Bắt đầu ở 6 giờ bên trái',
    'Mỗi lần chạm tăng đúng một giờ',
    'Nền đổi lúc 12 và 15 giờ, bóng ngắn nhất lúc trưa',
    'Dừng hẳn ở 18 giờ',
  ],
});
