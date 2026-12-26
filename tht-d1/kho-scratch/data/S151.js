sample('S151', {
  pen: true,
  upright: false,
  vars: ['Góc'],
  positions: [
    [-80, 80],
    [-165, -108],
    [165, -108],
    [-80, 80],
  ],
  sizes: [65, 102, 102, 40],
  layers: [4, 2, 3, 1],
  hints: ['down', 'repeat', 'turn'],
  notes: [
    'Kiểm tra góc trước khi đặt bút. Về vạch thì nhấc bút.',
    'Gửi góc nhọn cho xe thử.',
    'Gửi góc vuông cho xe.',
    'Đánh dấu chỗ xuất phát và về đích.',
  ],
  scripts: [
    [
      0,
      ['flag'],
      ['up'],
      ['clear'],
      ['go', -80, 80],
      ['dir', 90],
      ['set', 'Góc', 0],
      ['say', 'Chọn góc vuông!'],
    ],
    [
      1,
      ['click'],
      [
        'if',
        ['<', ['var', 'Góc'], 90],
        [
          ['set', 'Góc', 60],
          ['tell', '60 độ chưa vuông!', 1],
        ],
      ],
    ],
    [
      2,
      ['click'],
      [
        'if',
        ['<', ['var', 'Góc'], 90],
        [
          ['set', 'Góc', 90],
          ['send', 'Thử góc'],
        ],
      ],
    ],
    [
      0,
      ['receive', 'Thử góc'],
      ['say', ''],
      ['width', 5],
      ['down'],
      [
        'repeat',
        4,
        [
          ['move', 160],
          ['turn', ['var', 'Góc']],
          ['wait', 0.25],
        ],
      ],
      ['up'],
      ['say', 'Đã về vạch!'],
    ],
  ],
  guide: [
    [
      0,
      'Bút vẽ đã có trong cảnh. Nhấc bút trước khi xóa và đưa xe về giữa vạch. Chưa chọn góc.',
      'Bấm cờ, xe ở (−80, 80) và không có nét.',
      4,
    ],
    [0, 'Cho xe nhìn sang phải và mở lại hai nút bằng cách đặt Góc về 0.', 'Ô Góc hiện 0.'],
    [1, 'Chọn Góc 60. Nếu xe chưa nhận góc vuông, ghi 60 và nhắc chọn lại.', 'Bấm 60°, ô Góc hiện 60.'],
    [
      2,
      'Chọn Góc 90. Ghi 90 trước khi phát tin Thử góc để khóa hai nút trong lúc vẽ.',
      'Bấm 90° rồi bấm 60°, giá trị vẫn là 90.',
    ],
    [
      3,
      'Chọn Xe. Chỉ đặt bút khi góc đúng. Lặp bốn lần đi và rẽ phải. Chờ sau mỗi lần rẽ để thấy từng cạnh. Nhấc bút khi về vạch.',
      'Thử 60° trước rồi 90°. Sau bốn góc, xe về vạch. Bấm cờ để xóa nét.',
    ],
  ],
  bugs: [
    {
      path: [3, 5, 2, 1, 1],
      wrong: 60,
      fix: 'Trong vòng lặp, thay góc quay 60 bằng biến Góc để xe rẽ đúng 90 độ.',
    },
  ],
  extra: [
    ['Thu nhỏ đường đua', 'Đổi cạnh thành 100 bước. Giữ nguyên vạch xuất phát.'],
    ['Đua hình chữ nhật', 'Lặp hai lần một cặp cạnh dài 160, ngắn 100, mỗi cạnh đều rẽ phải.'],
  ],
  score: [
    'Cờ xóa nét và đưa xe về vạch',
    'Góc 60 không tạo nét',
    'Bốn cạnh dài 160 bước và bốn góc vuông',
    'Xe về vạch, nhấc bút và báo xong',
  ],
});
