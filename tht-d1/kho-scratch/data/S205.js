makeLesson('S205', {
  scripts: [
    [
      0,
      ['flag'],
      ['set', 'Tổng', 0],
      ['set', 'Số', 0],
      ['say', 'Đến số nào?'],
      ['set', 'Thẻ', 0],
      ['go', -194, -40],
    ],
    [
      0,
      ['receive', 'Đã chọn'],
      [
        'repeat',
        ['var', 'Thẻ'],
        [
          ['add', 'Số', 1],
          ['add', 'Tổng', ['var', 'Số']],
          ['dx', 56],
          ['dy', 14],
          ['say', ['var', 'Tổng']],
          ['wait', 0.35],
        ],
      ],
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
  vars: ['Tổng', 'Số', 'Thẻ'],
  lists: {},
  pen: false,
  music: false,
  bugs: [{ path: [1, 2, 2, 0], kind: 'swap' }],
  count: 1,
  tests: { Số: '6', Tổng: '21' },
  hint: 'Tổng lẻ:Tăng Số hai đơn vị.',
  positions: [
    [0, -10],
    [-82, -122],
    [82, -122],
    [0, -25],
  ],
  sizes: [27, 100, 100, 100],
  layers: [4, 1, 2, 3],
  round: {
    mode: 'cards',
    target: 2,
    guide: 'Cộng số ghi trên bậc vào Tổng. Dịch Rùa sang phải và lên cao khi sang bậc mới.',
    call: 'Cộng từ một',
    alt: 4,
    lock: true,
  },
});
