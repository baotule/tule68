makeLesson('S259', {
  scripts: [
    [0, ['flag'], ['go', -150, 60], ['set', 'Thấy', 0], ['say', 'Bấm Bạn nhỏ'], ['wear', 'Một']],
    [
      0,
      ['click'],
      [
        'repeat',
        28,
        [
          ['dx', 10],
          ['if', ['touch', 'Ô hồng'], [['set', 'Thấy', 1]]],
          ['send', 'Báo'],
          ['wait', 0.045],
        ],
      ],
      ['if', ['=', ['var', 'Thấy'], 1], [['wear', 'Hai']]],
      ['say', ['var', 'Thấy']],
    ],
    [1, ['receive', 'Báo'], ['say', ['join', 'Đã qua ô: ', ['var', 'Thấy']]]],
    [1, ['flag'], ['say', 'Đợi bạn đi qua ô']],
    [2, ['receive', 'Báo'], ['if', ['>', ['var', 'Thấy'], 0], [['effect', 'BRIGHTNESS', 30]]]],
  ],
  vars: ['Thấy'],
  lists: {},
  pen: false,
  music: false,
  bugs: [
    { path: [1, 3, 1], kind: 'condition', wrong: ['>', ['var', 'Thấy'], 1] },
    { path: [1, 4], kind: 'omit' },
  ],
  count: 2,
  tests: { x: '130', wear: '2', say: '1' },
  hint: 'Dừng sớm:Dùng lặp đến khi gặp màu.',
  positions: [
    [0, -10],
    [-158, -110],
    [100, 60],
  ],
  sizes: [27, 25, 100],
  layers: [3, 1, 2],
  round: {
    mode: 'click',
    target: 0,
    guide: 'Đi từ trái qua phải, lưu dấu ngay khi chạm ô hồng.',
    call: 'Nhớ nơi đã qua',
    alt: 4,
  },
});
