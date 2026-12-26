makeLesson('S459', {
  scripts: [
    [0, ['flag'], ['wipe', 'Dãy'], ['set', 'Tổng', 0], ['set', 'Đạt', 0], ['say', 'Chấm lần lượt 7, 8, 9']],
    [
      0,
      ['receive', 'Chấm điểm'],
      [
        'either',
        ['=', ['length', 'Dãy'], 0],
        [['use', 'Chấm', 7]],
        [['either', ['=', ['length', 'Dãy'], 1], [['use', 'Chấm', 8]], [['use', 'Chấm', 9]]]],
      ],
      ['if', ['=', ['length', 'Dãy'], 3], [['send', 'Kết']]],
    ],
    [
      0,
      ['def', 'Chấm', 'Đ'],
      ['push', ['param', 'Đ'], 'Dãy'],
      ['add', 'Tổng', ['param', 'Đ']],
      ['if', ['>', ['param', 'Đ'], 7], [['add', 'Đạt', 1]]],
    ],
    [1, ['receive', 'Kết'], ['say', ['/', ['var', 'Tổng'], ['length', 'Dãy']]]],
    [2, ['flag'], ['wear', 'Một'], ['go', -110, 8]],
    [
      2,
      ['click'],
      [
        'either',
        ['=', ['length', 'Dãy'], 0],
        [
          ['wear', 'Hai'],
          ['glide', 0.4, -110, -113],
          ['send', 'Chấm điểm'],
        ],
        [['tell', 'Xem lại thứ tự!', 0.7]],
      ],
    ],
    [3, ['flag'], ['wear', 'Một'], ['go', 0, 8]],
    [
      3,
      ['click'],
      [
        'either',
        ['=', ['length', 'Dãy'], 1],
        [
          ['wear', 'Hai'],
          ['glide', 0.4, 0, -77],
          ['send', 'Chấm điểm'],
        ],
        [['tell', 'Xem lại thứ tự!', 0.7]],
      ],
    ],
    [4, ['flag'], ['wear', 'Một'], ['go', 110, 8]],
    [
      4,
      ['click'],
      [
        'either',
        ['=', ['length', 'Dãy'], 2],
        [
          ['wear', 'Hai'],
          ['glide', 0.4, 110, -77],
          ['send', 'Chấm điểm'],
        ],
        [['tell', 'Xem lại thứ tự!', 0.7]],
      ],
    ],
  ],
  vars: ['Tổng', 'Đạt'],
  lists: { Dãy: [] },
  pen: false,
  music: false,
  bugs: [
    { path: [1, 3, 2, 0], kind: 'message', wrong: ['send', 'Nghỉ'] },
    { path: [2, 4, 1], kind: 'condition', wrong: ['<', ['param', 'Đ'], 7] },
  ],
  count: 2,
  tests: { Tổng: '24', Đạt: '2', say: '8' },
  hint: 'Thêm điểm:Gọi Chấm với điểm 10.',
  positions: [
    [-115, 111],
    [121, 105],
    [-110, 8],
    [0, 8],
    [110, 8],
  ],
  sizes: [27, 27, 100, 100, 100],
  layers: [5, 1, 2, 3, 4],
  round: {
    mode: 'click',
    target: 2,
    guide:
      'Xét điểm theo thứ tự thẻ. Thêm từng điểm vào Dãy và Tổng. Từ 8 trở lên mới tăng Đạt. Đủ ba thẻ thì chia lấy trung bình.',
    call: 'Chấm điểm cả tổ',
    alt: 4,
    actions: [2, 3, 4],
    wrong: 4,
  },
});
