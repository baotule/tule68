makeLesson('S054', {
  scripts: [
    [0, ['flag'], ['say', 'Chào bạn']],
    [0, ['click'], ['say', 'Đi học nhé'], ['wait', 1], ['send', 'Mời']],
    [1, ['receive', 'Mời'], ['say', 'Đi thôi'], ['dx', -40]],
    [1, ['flag'], ['go', 100, 60]],
  ],
  vars: [],
  lists: {},
  pen: false,
  music: false,
  bugs: [{ path: [1, 4], kind: 'message', wrong: ['send', 'Nghỉ'] }],
  count: 1,
  tests: { say: 'Đi_thôi', other: '60' },
  hint: 'Hẹn giờ:Thêm câu hỏi về giờ đi.',
  positions: [
    [-110, 0],
    [115, 35],
  ],
  sizes: [27, 27],
  layers: [2, 1],
  round: {
    mode: 'click',
    target: 0,
    guide: 'Mời bạn đi học rồi chờ lời đáp trước khi hai bạn lại gần.',
    call: 'Rủ bạn đến trường',
    alt: 4,
  },
});
