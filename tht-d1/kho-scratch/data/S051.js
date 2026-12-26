sample('S051', {
  vars: ['Nước'],
  positions: [
    [0, -50],
    [137, 58],
    [-139, 40],
  ],
  hints: ['size', 'send', 'either'],
  notes: [
    'Hỏi xem đất đã có nước khi nắng lên.',
    'Gọi mầm thức giấc.',
    'Tưới cho mầm và ghi lại lượng nước.',
  ],
  scripts: [
    [0, ['flag'], ['size', 50], ['set', 'Nước', 0], ['say', 'Đất còn khô!']],
    [2, ['click'], ['set', 'Nước', 1]],
    [1, ['click'], ['say', 'Nắng lên rồi!'], ['send', 'Nắng']],
    [
      0,
      ['receive', 'Nắng'],
      [
        'either',
        ['=', ['var', 'Nước'], 1],
        [
          ['size', 150],
          ['say', 'Mình đã lớn!'],
        ],
        [['say', 'Mình cần nước!']],
      ],
    ],
  ],
  guide: [
    [0, 'Cho mầm nhỏ bằng nửa ban đầu. Đặt Nước về 0 để đất khô mỗi khi bấm cờ.', 'Mầm nhỏ, ô Nước hiện 0.'],
    [1, 'Chọn Giọt nước. Dùng 1 để ghi nhớ đất đã đủ ẩm.', 'Bấm hai lần vào giọt nước, ô Nước vẫn là 1.'],
    [2, 'Chọn Mặt Trời. Tạo tin Nắng để đánh thức cây sau lời chào.', 'Mặt Trời lên tiếng khi em bấm.'],
    [
      3,
      'Chọn Mầm. Khi nhận nắng, kiểm tra nước trước khi lớn. Dùng đặt kích thước để mầm không lớn mãi.',
      'Bấm cờ rồi gọi nắng, mầm xin nước. Tưới và gọi lại nắng, mầm lớn.',
    ],
  ],
  bugs: [
    {
      path: [3, 2, 1, 2],
      wrong: 0,
      fix: 'Khi nhận Nắng, kiểm tra Nước bằng 1 thay vì 0. Đất khô chưa nuôi được mầm.',
    },
  ],
  extra: [
    ['Mầm cần hai giọt', 'Tăng Nước từng giọt và kiểm tra lớn hơn 1.'],
    ['Nắng làm khô đất', 'Sau khi mầm lớn, đặt lại Nước và hỏi xem lần nắng kế tiếp cần gì.'],
  ],
  score: [
    'Mầm nhỏ và đất khô lúc đầu',
    'Thiếu nước thì mầm xin tưới',
    'Có nước và nắng mới lớn',
    'Gọi nắng lại vẫn ở 150%',
  ],
});
