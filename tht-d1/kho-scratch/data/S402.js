makeLesson('S402', {
  scripts: [
    [0, ['flag'], ['set', 'Giờ', 16], ['back', 'Ngày']],
    [
      0,
      ['click'],
      [
        'repeat',
        2,
        [
          ['wait', 0.5],
          ['add', 'Giờ', 1],
          ['send', 'Giờ'],
        ],
      ],
      ['if', ['>', ['var', 'Giờ'], 17], [['back', 'Đêm']]],
    ],
    [1, ['receive', 'Giờ'], ['turn', 30]],
    [1, ['flag'], ['dir', 90]],
  ],
  vars: ['Giờ'],
  lists: {},
  pen: false,
  music: false,
  bugs: [{ path: [1, 3, 1], kind: 'condition', wrong: ['<', ['var', 'Giờ'], 17] }],
  count: 1,
  tests: { Giờ: '18', back: '2' },
  hint: 'Thêm bình minh:Đặt mốc 6 giờ.',
  positions: [
    [0, -10],
    [85, 14],
  ],
  sizes: [27, 25],
  layers: [2, 1],
  round: {
    mode: 'click',
    target: 0,
    guide: 'Tăng giờ từ 16 và chỉ chuyển cảnh khi tới 18 giờ.',
    call: 'Chờ hoàng hôn',
    alt: 4,
  },
});
