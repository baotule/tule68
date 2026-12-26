makeLesson('S107', {
  scripts: [
    [0, ['flag'], ['tempo', 100], ['say', 'Bấm Bạn nhỏ'], ['wear', 'Một']],
    [0, ['click'], ['wear', 'Hai'], ['play', 'Gõ'], ['send', 'Đáp'], ['say', 'Hết câu nhạc!']],
    [1, ['receive', 'Đáp'], ['note', 65, 1], ['note', 60, 1], ['dx', -80]],
    [1, ['flag'], ['go', 100, 60]],
  ],
  vars: [],
  lists: {},
  pen: false,
  music: true,
  bugs: [{ path: [1, 4], kind: 'message', wrong: ['send', 'Nghỉ'] }],
  count: 1,
  tests: { sounds: '1', other: '20' },
  hint: 'Đổi câu đáp:Chọn cặp nốt khác.',
  positions: [
    [-110, 0],
    [115, 35],
  ],
  sizes: [27, 27],
  layers: [2, 1],
  round: {
    mode: 'click',
    target: 0,
    guide: 'Phát hết tiếng gọi mới gửi tin cho bạn đáp bằng hai nốt.',
    call: 'Nghe hai bạn đáp',
    alt: 4,
  },
});
