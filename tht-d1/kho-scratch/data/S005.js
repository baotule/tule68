makeLesson('S005', {
  scripts: [
    [0, ['flag'], ['set', 'Bước', 0], ['go', -100, -75], ['say', 'Bấm Rùa']],
    [
      0,
      ['click'],
      [
        'repeat',
        5,
        [
          ['wait', 0.38],
          ['add', 'Bước', 10],
          ['dx', ['var', 'Bước']],
        ],
      ],
      ['say', 'Năm bước dài dần!'],
      ['send', 'Đích'],
    ],
    [1, ['receive', 'Đích'], ['wear', 'Ba']],
    [1, ['flag'], ['wear', 'Một']],
  ],
  vars: ['Bước'],
  lists: {},
  pen: false,
  music: false,
  bugs: [{ path: [1, 2], kind: 'out' }],
  count: 1,
  tests: { Bước: '50', x: '50' },
  hint: 'Giảm tốc:Bắt đầu từ 50 rồi trừ dần.',
  positions: [
    [-100, -75],
    [110, -75],
  ],
  sizes: [27, 25],
  layers: [2, 1],
  round: {
    mode: 'click',
    target: 0,
    guide: 'Tăng Bước trước khi đi để lần đầu đi 10, lần cuối đi 50.',
    call: 'Đếm bước cùng Rùa',
    alt: 4,
  },
});
