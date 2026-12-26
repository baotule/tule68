makeLesson('S255', {
  scripts: [
    [
      0,
      ['flag'],
      ['dir', 90],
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
        5,
        [
          ['wait', 0.2],
          [
            'if',
            ['pressed'],
            [
              ['add', 'Nhịp', 1],
              ['turn', 24],
            ],
          ],
        ],
      ],
      ['say', ['var', 'Nhịp']],
      ['send', 'Đích'],
    ],
    [1, ['click'], ['tell', 'Giữ đủ năm nhịp', 1.3]],
    [1, ['receive', 'Đích'], ['effect', 'COLOR', 45]],
  ],
  vars: ['Nhịp'],
  lists: {},
  pen: false,
  music: false,
  bugs: [{ path: [1, 2], kind: 'out' }],
  count: 1,
  tests: { Nhịp: '5', say: '5' },
  hint: 'Tính tỉ lệ:Chia số lần giữ cho 5.',
  positions: [
    [0, -10],
    [100, 60],
  ],
  sizes: [27, 140],
  layers: [2, 1],
  round: {
    mode: 'sensor',
    target: 1,
    guide: 'Kiểm tra tay năm lần, chỉ cộng Nhịp ở những lần còn giữ.',
    call: 'Giữ đủ năm nhịp',
    alt: 4,
  },
});
