makeLesson('S356', {
  scripts: [
    [
      0,
      ['flag'],
      ['go', -150, 0],
      ['back', 'Ngày'],
      ['set', 'Nhịp', 0],
      ['say', 'Chạm và giữ mốc vàng'],
      ['wait', 2],
      ['say', ''],
      ['send', 'Bắt đầu'],
    ],
    [
      0,
      ['receive', 'Bắt đầu'],
      [
        'repeat',
        4,
        [
          ['wait', 0.4],
          [
            'if',
            ['>', ['my'], 0],
            [
              ['send', 'Nối'],
              ['clone', '_myself_'],
              ['dx', 75],
            ],
          ],
        ],
      ],
      ['back', 'Đêm'],
    ],
    [0, ['start'], ['add', 'Nhịp', 1], ['wear', 'Hai']],
    [1, ['flag'], ['go', -150, -48], ['hide']],
    [1, ['receive', 'Nối'], ['show'], ['dx', 75]],
  ],
  vars: ['Nhịp'],
  lists: {},
  pen: false,
  music: false,
  bugs: [
    { path: [1, 2, 2, 1, 1], kind: 'condition', wrong: ['<', ['my'], 0] },
    { path: [1, 3], kind: 'omit' },
  ],
  count: 2,
  tests: { clones: '4', Nhịp: '4', back: '2' },
  hint: 'Cầu dốc:Tăng y sau mỗi bản sao.',
  positions: [
    [0, -10],
    [-150, -48],
    [100, 60],
  ],
  sizes: [27, 100, 140],
  layers: [3, 1, 2],
  round: {
    mode: 'sensor',
    target: 2,
    guide: 'Mỗi lúc tay ở nửa trên, để lại một bạn làm nhịp cầu rồi bước tiếp.',
    call: 'Bắc cầu qua đêm',
    alt: 4,
  },
});
