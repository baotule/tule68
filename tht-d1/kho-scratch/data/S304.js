makeLesson('S304', {
  scripts: [
    [0, ['flag'], ['set', 'Điểm', 0], ['wear', 'Một'], ['say', 'Mã số?'], ['set', 'Thẻ', 0]],
    [
      0,
      ['receive', 'Đã chọn'],
      [
        'either',
        ['=', ['mod', ['var', 'Thẻ'], 2], 0],
        [
          ['wear', 'Hai'],
          ['add', 'Điểm', 5],
          ['send', 'Đích'],
          ['say', 'Mở khóa!'],
        ],
        [['say', 'Thử lại']],
      ],
    ],
    [
      1,
      ['click'],
      [
        'if',
        ['=', ['var', 'Thẻ'], 0],
        [
          ['set', 'Thẻ', 5],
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
    [3, ['flag'], ['wear', 'Một']],
    [3, ['receive', 'Đích'], ['wear', 'Hai']],
  ],
  vars: ['Điểm', 'Thẻ'],
  lists: {},
  pen: false,
  music: false,
  bugs: [{ path: [1, 2, 1], kind: 'condition', wrong: ['>', ['mod', ['var', 'Thẻ'], 2], 0] }],
  count: 1,
  tests: { Điểm: '5', wear: '2' },
  hint: 'Mã mới:Chọn số chia hết cho ba.',
  positions: [
    [32, 32],
    [-82, -122],
    [82, -122],
    [-126, 45],
  ],
  sizes: [27, 100, 100, 100],
  layers: [4, 1, 2, 3],
  round: {
    mode: 'cards',
    target: 2,
    guide: 'Lấy phần dư khi chia đôi. Chỉ mã chẵn mới cho năm điểm.',
    call: 'Chọn mã chẵn',
    alt: 5,
    lock: true,
  },
});
