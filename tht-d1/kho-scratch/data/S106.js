makeLesson('S106', {
  scripts: [
    [
      0,
      ['flag'],
      ['tempo', 75],
      ['say', 'Chạm và giữ mốc vàng'],
      ['wait', 2],
      ['say', ''],
      ['send', 'Bắt đầu'],
    ],
    [
      0,
      ['receive', 'Bắt đầu'],
      [
        'either',
        ['pressed'],
        [
          ['play', 'Sáo'],
          ['say', 'Sáo'],
        ],
        [
          ['play', 'Gõ'],
          ['say', 'Gõ'],
        ],
      ],
      ['note', 72, 1],
      ['send', 'Đích'],
    ],
    [1, ['receive', 'Đích'], ['effect', 'BRIGHTNESS', 25]],
  ],
  vars: [],
  lists: {},
  pen: false,
  music: true,
  bugs: [{ path: [1, 2, 2, 1], kind: 'omit' }],
  count: 1,
  tests: { sounds: '1', say: 'Sáo', tempo: '75' },
  hint: 'Hợp tấu:Phát thêm âm kết.',
  positions: [
    [0, -10],
    [100, 60],
  ],
  sizes: [27, 140],
  layers: [2, 1],
  round: {
    mode: 'sensor',
    target: 1,
    guide: 'Giữ tay để chọn Sáo hoặc thả tay nghe Gõ. Kết bằng cùng một nốt.',
    call: 'Chọn tiếng mở đầu',
    alt: 4,
  },
});
