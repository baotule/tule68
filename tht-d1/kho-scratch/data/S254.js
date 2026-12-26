makeLesson('S254', {
  scripts: [
    [
      0,
      ['flag'],
      ['dir', 90],
      ['go', 0, 0],
      ['say', 'Chạm và giữ mốc vàng'],
      ['wait', 2],
      ['send', 'Bắt đầu'],
    ],
    [
      0,
      ['receive', 'Bắt đầu'],
      [
        'either',
        ['>', ['mx'], 0],
        [
          ['dir', 90],
          ['say', 'Đông'],
        ],
        [
          ['dir', -90],
          ['say', 'Tây'],
        ],
      ],
      ['move', 70],
    ],
  ],
  vars: [],
  lists: {},
  pen: false,
  music: false,
  bugs: [{ path: [1, 2, 1], kind: 'condition', wrong: ['<', ['mx'], 0] }],
  count: 1,
  tests: { x: '70', say: 'Đông' },
  hint: 'Thêm hướng Bắc:Kiểm tra y.',
  positions: [
    [0, 0],
    [100, 60],
  ],
  sizes: [27, 140],
  layers: [2, 1],
  round: {
    mode: 'sensor',
    target: 1,
    guide: 'Dùng dấu của x để chọn hướng đông hoặc tây rồi bay theo.',
    call: 'Gió về phía nào?',
    alt: 4,
  },
});
