makeLesson('S357', {
  scripts: [
    [
      0,
      ['flag'],
      ['go', -120, -40],
      ['back', 'Ngày'],
      ['set', 'Thẻ', -1],
      ['wear', 'Một'],
      ['set', 'Tổng', 0],
      ['set', 'Nốt', 1],
      ['say', 'Nhớ tổng ba nốt'],
      [
        'repeat',
        3,
        [
          ['dx', 60],
          ['dy', 29],
          [
            'if',
            ['>', ['var', 'Nốt'], 0],
            [
              ['say', ['var', 'Nốt']],
              ['add', 'Tổng', ['var', 'Nốt']],
            ],
          ],
          ['add', 'Nốt', 1],
          ['wait', 0.3],
        ],
      ],
      ['back', 'Đêm'],
      ['say', 'Tổng?'],
      ['set', 'Thẻ', 0],
    ],
    [
      0,
      ['receive', 'Đã chọn'],
      [
        'either',
        ['=', ['var', 'Thẻ'], ['var', 'Tổng']],
        [['wear', 'Hai']],
        [
          ['say', 'Thử cộng 1, 2 và 3!'],
          ['wait', 1],
        ],
      ],
      ['say', ['var', 'Tổng']],
    ],
    [
      1,
      ['click'],
      [
        'if',
        ['=', ['var', 'Thẻ'], 0],
        [
          ['set', 'Thẻ', 4],
          ['send', 'Đã chọn'],
        ],
      ],
    ],
    [
      2,
      ['click'],
      [
        'if',
        ['=', ['var', 'Thẻ'], 0],
        [
          ['set', 'Thẻ', 6],
          ['send', 'Đã chọn'],
        ],
      ],
    ],
  ],
  vars: ['Tổng', 'Nốt', 'Thẻ'],
  lists: {},
  pen: false,
  music: false,
  bugs: [
    { path: [0, 9, 2, 2, 1], kind: 'condition', wrong: ['<', ['mx'], 0] },
    { path: [1, 3], kind: 'omit' },
  ],
  count: 2,
  tests: { Tổng: '6', wear: '2', say: '6' },
  hint: 'Đổi dãy:Tăng nốt cách hai đơn vị.',
  positions: [
    [0, -10],
    [-82, -122],
    [82, -122],
    [0, -18],
  ],
  sizes: [27, 100, 100, 100],
  layers: [4, 1, 2, 3],
  round: {
    mode: 'cards',
    target: 2,
    guide: 'Leo ba bậc, cộng mỗi nốt một lần. Chỉ cho chọn sau nốt cuối.',
    call: 'Nhớ tổng ba nốt',
    alt: 4,
    lock: true,
  },
});
