makeLesson('S409', {
  scripts: [
    [0, ['flag'], ['set', 'Mực', 10], ['wipe', 'Dãy'], ['say', 'Bấm Cá'], ['set', 'I', 0], ['go', 0, -20]],
    [
      0,
      ['click'],
      ['push', 3, 'Dãy'],
      ['push', -2, 'Dãy'],
      ['push', 5, 'Dãy'],
      ['set', 'I', 1],
      [
        'repeat',
        3,
        [
          ['add', 'Mực', ['item', ['var', 'I'], 'Dãy']],
          ['dy', ['×', 10, ['item', ['var', 'I'], 'Dãy']]],
          ['wait', 0.43],
          ['add', 'I', 1],
        ],
      ],
      [
        'if',
        ['>', ['var', 'Mực'], 15],
        [
          ['send', 'Cao'],
          ['say', 'Cảnh báo'],
        ],
      ],
    ],
    [1, ['flag'], ['go', -100, 32]],
    [1, ['receive', 'Cao'], ['glide', 0.55, -100, 120]],
  ],
  vars: ['Mực', 'I'],
  lists: { Dãy: [] },
  pen: false,
  music: false,
  bugs: [
    { path: [1, 6], kind: 'out' },
    { path: [1, 7, 1], kind: 'condition', wrong: ['<', ['var', 'Mực'], 15] },
  ],
  count: 2,
  tests: { Mực: '16', I: '4', say: 'Cảnh_báo' },
  hint: 'Theo dõi đỉnh:Lưu mức cao nhất.',
  positions: [
    [0, -20],
    [-167, -117],
    [60, 0],
  ],
  sizes: [27, 25, 100],
  layers: [3, 1, 2],
  round: {
    mode: 'click',
    target: 0,
    guide:
      'Cộng cả số âm khi nước rút. Sau ba lần mới kiểm tra ngưỡng. Cá nổi lên hoặc lặn xuống theo vạch. Ếch tránh nước khi có cảnh báo.',
    call: 'Theo dõi nước lên xuống',
    alt: 4,
  },
});
