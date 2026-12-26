makeLesson('S208', {
  scripts: [
    [
      0,
      ['flag'],
      ['set', 'Ước', 0],
      ['set', 'I', 1],
      ['say', 'Số nguyên dương?'],
      ['set', 'Thẻ', 0],
      ['go', -152, 24],
    ],
    [
      0,
      ['receive', 'Đã chọn'],
      [
        'repeat',
        ['var', 'Thẻ'],
        [
          [
            'if',
            ['=', ['mod', ['var', 'Thẻ'], ['var', 'I']], 0],
            [
              ['add', 'Ước', 1],
              ['say', ['var', 'I']],
              ['dy', 35],
              ['wait', 0.36],
              ['dy', -35],
            ],
          ],
          ['add', 'I', 1],
          ['dx', 51],
          ['wait', 0.18],
        ],
      ],
      ['say', ['var', 'Ước']],
    ],
    [
      1,
      ['click'],
      [
        'if',
        ['=', ['var', 'Thẻ'], 0],
        [
          ['set', 'Thẻ', 7],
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
  vars: ['Ước', 'I', 'Thẻ'],
  lists: {},
  pen: false,
  music: false,
  bugs: [
    { path: [1, 2, 2, 0, 1], kind: 'condition', wrong: ['>', ['mod', ['var', 'Thẻ'], ['var', 'I']], 0] },
    { path: [1, 3], kind: 'omit' },
  ],
  count: 2,
  tests: { Ước: '4', I: '7', say: '4' },
  hint: 'Số nguyên tố:Kiểm tra đúng hai ước.',
  positions: [
    [0, -10],
    [-82, -122],
    [82, -122],
    [0, -34],
  ],
  sizes: [27, 100, 100, 100],
  layers: [4, 1, 2, 3],
  round: {
    mode: 'cards',
    target: 2,
    guide: 'Thử chia cho từng số trong hàng. Chỉ khi dư 0 mới đếm và bay lên.',
    call: 'Đếm cả một và chính nó',
    alt: 7,
    lock: true,
  },
});
