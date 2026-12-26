makeLesson('S052', {
  scripts: [
    [0, ['flag'], ['back', 'Ngày'], ['say', 'Chào ngày mới']],
    [0, ['click'], ['back', 'Đêm'], ['wait', 0.5], ['say', 'Ngủ ngon'], ['send', 'Đích']],
    [1, ['flag'], ['hide']],
    [1, ['receive', 'Đích'], ['show']],
  ],
  vars: [],
  lists: {},
  pen: false,
  music: false,
  bugs: [{ path: [1, 2], kind: 'omit' }],
  count: 1,
  tests: { back: '2', say: 'Ngủ_ngon' },
  hint: 'Đón bình minh:Đợi rồi đổi về Ngày.',
  positions: [
    [0, -10],
    [90, -15],
  ],
  sizes: [27, 25],
  layers: [2, 1],
  round: {
    mode: 'click',
    target: 0,
    guide: 'Để Cú chào trong cảnh ngày. Đổi sang đêm rồi mới chúc ngủ ngon.',
    call: 'Đợi tối rồi chào',
    alt: 4,
  },
});
