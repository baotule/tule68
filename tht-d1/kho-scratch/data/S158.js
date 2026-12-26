makeLesson('S158', {
  scripts: [
    [0, ['flag'], ['clear'], ['go', 0, 0], ['dir', 90], ['say', 'Bấm Ong'], ['wear', 'Một'], ['width', 5]],
    [
      0,
      ['click'],
      ['down'],
      [
        'repeat',
        6,
        [
          ['wait', 0.13],
          [
            'repeat',
            3,
            [
              ['move', 80],
              ['turn', 120],
            ],
          ],
          ['turn', 60],
        ],
      ],
      ['up'],
      ['wear', 'Hai'],
      ['say', 'Đã vẽ xong!'],
      ['send', 'Đích'],
    ],
    [1, ['flag'], ['go', -175, -119]],
    [1, ['receive', 'Đích'], ['glide', 0.55, 0, 0]],
    [2, ['flag'], ['show']],
    [2, ['receive', 'Đích'], ['hide']],
  ],
  vars: [],
  lists: {},
  pen: true,
  music: false,
  bugs: [
    { path: [1, 3], kind: 'out' },
    { path: [1, 5], kind: 'omit' },
  ],
  count: 2,
  tests: { lines: '18', dir: '90', wear: '2' },
  hint: 'Hoa tám cánh:Chia đều 360 độ.',
  positions: [
    [0, -10],
    [-175, -119],
    [0, 0],
  ],
  sizes: [27, 25, 100],
  layers: [3, 1, 2],
  round: {
    mode: 'click',
    target: 0,
    guide: 'Vẽ ba cạnh khép một cánh. Xoay 60 độ quanh nhụy trước cánh sau.',
    call: 'Xếp sáu tam giác',
    alt: 4,
  },
});
