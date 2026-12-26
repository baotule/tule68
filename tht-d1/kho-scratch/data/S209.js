makeLesson('S209', {
  scripts: [
    [0, ['flag'], ['set', 'Tổng', 0], ['say', 'Hàng chục?'], ['set', 'Thẻ', 0], ['set', 'Số', 0]],
    [
      0,
      ['receive', 'Đã chọn'],
      ['send', 'Ghép'],
      ['set', 'Số', ['+', ['×', ['var', 'Thẻ'], 10], 4]],
      [
        'repeat',
        2,
        [
          ['add', 'Tổng', ['mod', ['var', 'Số'], 10]],
          ['set', 'Số', ['math', 'floor', ['/', ['var', 'Số'], 10]]],
          ['say', ['var', 'Số']],
          ['wait', 0.48],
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
          ['set', 'Thẻ', 2],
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
    [1, ['flag'], ['go', -82, -122]],
    [1, ['receive', 'Ghép'], ['if', ['=', ['var', 'Thẻ'], 2], [['glide', 0.55, -50, 25]]]],
    [2, ['flag'], ['go', 82, -122]],
    [2, ['receive', 'Ghép'], ['if', ['=', ['var', 'Thẻ'], 6], [['glide', 0.55, -50, 25]]]],
  ],
  vars: ['Tổng', 'Số', 'Thẻ'],
  lists: {},
  pen: false,
  music: false,
  bugs: [
    { path: [1, 4, 2, 1], kind: 'omit' },
    { path: [1, 5], kind: 'omit' },
  ],
  count: 2,
  tests: { Tổng: '10', Số: '0', say: '10' },
  hint: 'Ba chữ số:Tăng số lượt tách.',
  positions: [
    [158, 20],
    [-82, -122],
    [82, -122],
    [42, 25],
  ],
  sizes: [27, 100, 100, 100],
  layers: [4, 1, 2, 3],
  round: {
    mode: 'cards',
    target: 2,
    guide: 'Đưa chữ số đã chọn sát bên trái 4. Tách hàng đơn vị hai lần và cộng dồn.',
    call: 'Tách hai chữ số',
    alt: 2,
    lock: true,
  },
});
