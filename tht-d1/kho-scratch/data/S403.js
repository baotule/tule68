makeLesson('S403', {
  scripts: [
    [0, ['flag'], ['set', 'Nước', 10], ['say', 'Bấm Mầm cây'], ['set', 'Ngày', 0], ['go', 0, -8]],
    [
      0,
      ['click'],
      [
        'repeat',
        3,
        [
          ['add', 'Ngày', 1],
          ['wait', 0.3],
          ['dy', -18],
          ['add', 'Nước', -2],
        ],
      ],
      ['say', ['var', 'Nước']],
    ],
  ],
  vars: ['Nước', 'Ngày'],
  lists: {},
  pen: false,
  music: false,
  bugs: [{ path: [1, 2], kind: 'out' }],
  count: 1,
  tests: { Ngày: '3', Nước: '4' },
  hint: 'Báo cạn:Dừng khi nước bằng 0.',
  positions: [
    [0, -8],
    [-70, 10],
  ],
  sizes: [27, 88],
  layers: [2, 1],
  round: {
    mode: 'click',
    target: 0,
    guide: 'Trừ hai lít mỗi ngày. Hạ mầm một vạch sau mỗi lần tưới.',
    call: 'Tưới cây ba ngày',
    alt: 4,
  },
});
