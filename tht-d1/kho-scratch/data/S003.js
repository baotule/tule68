makeLesson('S003', {
  scripts: [
    [0, ['flag'], ['dir', 90], ['go', 0, -91], ['say', 'Bấm Thỏ']],
    [0, ['click'], ['move', 130], ['wait', 1], ['turn', 180], ['move', 130], ['say', 'Về nhà rồi!']],
    [1, ['click'], ['tell', 'Quay nửa vòng để về đây!', 2]],
  ],
  vars: [],
  lists: {},
  pen: false,
  music: false,
  bugs: [{ path: [1, 4], kind: 'swap' }],
  count: 1,
  tests: { x: '0', dir: '-90' },
  hint: 'Đi xa hơn:Đổi cả hai quãng đường.',
  positions: [
    [0, -91],
    [-73, -93],
  ],
  upright: true,
  sizes: [27, 100],
  layers: [2, 1],
  round: {
    mode: 'click',
    target: 0,
    guide: 'Mời Thỏ rời nhà, chờ một giây ở cuối đường rồi quay nửa vòng.',
    call: 'Quay về nhà Thỏ nhé!',
    alt: 4,
  },
});
