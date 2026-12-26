makeLesson('S104', {
  scripts: [
    [0, ['flag'], ['tempo', 120], ['say', 'Bấm Rô-bốt'], ['wear', 'Một']],
    [
      0,
      ['click'],
      [
        'repeat',
        2,
        [
          ['send', 'Nhịp'],
          ['play', 'Gõ'],
          ['rest', 1],
          ['play', 'Ting'],
        ],
      ],
      ['wear', 'Hai'],
    ],
    [1, ['receive', 'Nhịp'], ['turn', 180]],
    [1, ['flag'], ['dir', 90]],
  ],
  vars: [],
  lists: {},
  pen: false,
  music: true,
  bugs: [{ path: [1, 2], kind: 'out' }],
  count: 1,
  tests: { sounds: '4', wear: '2' },
  hint: 'Nghỉ dài:Tăng số nhịp nghỉ.',
  positions: [
    [-30, 30],
    [-167, -117],
  ],
  sizes: [27, 25],
  layers: [2, 1],
  round: {
    mode: 'click',
    target: 0,
    guide: 'Gõ tiếng đầu, nghỉ một nhịp rồi phát Ting. Chơi hai lượt.',
    call: 'Đừng bỏ nhịp nghỉ',
    alt: 4,
  },
});
