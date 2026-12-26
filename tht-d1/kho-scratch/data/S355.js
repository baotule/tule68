makeLesson('S355', {
  scripts: [
    [
      0,
      ['flag'],
      ['back', 'Ngày'],
      ['set', 'Điểm', 0],
      ['say', '4+2=?'],
      ['set', 'Thẻ', 0],
      ['go', -130, 10],
    ],
    [
      0,
      ['receive', 'Đã chọn'],
      [
        'either',
        ['=', ['var', 'Thẻ'], 6],
        [
          ['send', 'Đích'],
          ['add', 'Điểm', 1],
          ['glide', 1, 125, 52],
          ['back', 'Đêm'],
          ['wait', 1],
          ['if', ['=', ['sky', 'number'], 2], [['add', 'Điểm', 3]]],
        ],
        [
          ['say', 'Cộng lại 4 và 2 nhé!'],
          ['wait', 1],
        ],
      ],
      ['say', ['var', 'Điểm']],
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
    [3, ['flag'], ['hide']],
    [3, ['receive', 'Đích'], ['show']],
  ],
  vars: ['Điểm', 'Thẻ'],
  lists: {},
  pen: false,
  music: false,
  bugs: [
    { path: [1, 2, 1], kind: 'condition', wrong: ['>', ['var', 'Thẻ'], 6] },
    { path: [1, 3], kind: 'omit' },
  ],
  count: 2,
  tests: { Điểm: '4', back: '2', say: '4' },
  hint: 'Đảo khó:Thay phép cộng bằng phép nhân.',
  positions: [
    [0, -10],
    [-82, -122],
    [82, -122],
    [125, -22],
  ],
  sizes: [27, 100, 100, 100],
  layers: [4, 1, 2, 3],
  round: {
    mode: 'cards',
    target: 2,
    guide: 'Qua màn cộng đúng trước, sang đêm mới cộng phần thưởng.',
    call: 'Tìm tổng bốn và hai',
    alt: 4,
    lock: true,
  },
});
