makeLesson('S057', {
  scripts: [
    [0, ['flag'], ['wear', 'Một'], ['go', 0, 0], ['say', '2 đi biển, 6 lên núi'], ['set', 'Thẻ', 0]],
    [
      0,
      ['receive', 'Đã chọn'],
      [
        'either',
        ['>', ['var', 'Thẻ'], 4],
        [
          ['say', 'Lên núi'],
          ['go', -77, 90],
          ['wear', 'Hai'],
        ],
        [
          ['wear', 'Một'],
          ['go', 83, -90],
          ['say', 'Xuống biển'],
        ],
      ],
    ],
    [1, ['click'], ['set', 'Thẻ', 2], ['send', 'Đã chọn']],
    [2, ['click'], ['set', 'Thẻ', 6], ['send', 'Đã chọn']],
  ],
  vars: ['Thẻ'],
  lists: {},
  pen: false,
  music: false,
  bugs: [{ path: [1, 2, 1], kind: 'condition', wrong: ['<', ['var', 'Thẻ'], 4] }],
  count: 1,
  tests: { y: '90', say: 'Lên_núi' },
  hint: 'Ngã ba:Thêm lựa chọn bằng 5.',
  positions: [
    [0, -10],
    [-143, -119],
    [142, -119],
    [-77, 90],
    [83, -53],
  ],
  sizes: [27, 100, 100, 100, 100],
  layers: [5, 1, 2, 3, 4],
  round: {
    mode: 'cards',
    target: 2,
    guide: 'So thẻ với 4. Thẻ lớn hơn đưa bạn lên núi, thẻ còn lại xuống biển.',
    call: 'Chọn lối đi',
    alt: 2,
  },
});
