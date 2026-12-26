makeLesson('S105', {
  scripts: [
    [0, ['flag'], ['set', 'Nốt', 60], ['say', 'Bấm Chim sẻ']],
    [
      0,
      ['click'],
      [
        'repeat',
        4,
        [
          ['send', 'Cao độ'],
          ['note', ['var', 'Nốt'], 0.5],
          ['add', 'Nốt', 2],
        ],
      ],
      ['say', ['var', 'Nốt']],
      ['send', 'Đích'],
    ],
    [1, ['flag'], ['go', -133, -68], ['wear', 'Một']],
    [1, ['receive', 'Cao độ'], ['dy', 36]],
    [1, ['receive', 'Đích'], ['wear', 'Hai']],
  ],
  vars: ['Nốt'],
  lists: {},
  pen: false,
  music: true,
  bugs: [{ path: [1, 2, 2, 2], kind: 'omit' }],
  count: 1,
  tests: { Nốt: '68', say: '68' },
  hint: 'Đi xuống:Trừ hai sau mỗi nốt.',
  positions: [
    [-30, 30],
    [-133, -68],
  ],
  sizes: [27, 25],
  layers: [2, 1],
  round: {
    mode: 'click',
    target: 0,
    guide: 'Chơi cao độ hiện tại rồi cộng 2 để nốt sau cao hơn.',
    call: 'Nghe bốn nốt lên',
    alt: 4,
  },
});
