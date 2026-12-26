sample('S207', {
  positions: [
    [0, 32],
    [-120, -96],
    [0, -96],
    [120, -96],
  ],
  vars: ['Thẻ', 'Lớn'],
  notes: [
    'Tìm số lớn hơn giữa 9 và thẻ được chọn.',
    'Báo cho Cáo biết số trên thẻ trái.',
    'Báo cho Cáo biết số trên thẻ giữa.',
    'Nhắc bạn khi thẻ thiếu số.',
  ],
  scripts: [
    [0, ['flag'], ['set', 'Thẻ', 0], ['set', 'Lớn', 9], ['say', 'So thẻ với 9 nhé!']],
    [1, ['click'], ['set', 'Thẻ', 4], ['send', 'So số']],
    [2, ['click'], ['set', 'Thẻ', 12], ['send', 'So số']],
    [3, ['click'], ['say', 'Thẻ trống! Chọn thẻ có số nhé.'], ['wait', 1], ['say', '']],
    [
      0,
      ['receive', 'So số'],
      ['set', 'Lớn', 9],
      ['if', ['>', ['var', 'Thẻ'], 9], [['set', 'Lớn', ['var', 'Thẻ']]]],
      ['say', ['join', 'Số lớn là ', ['var', 'Lớn']]],
    ],
  ],
  guide: [
    [0, 'Đặt số của Cáo là 9. Cho Cáo hỏi cả lớp.', 'Ô Lớn hiện 9.'],
    [1, 'Bấm thẻ trái để gửi số 4 cho Cáo.', 'Ô Thẻ hiện 4.'],
    [2, 'Gắn cùng tín hiệu cho thẻ 12 nhưng thay giá trị của Thẻ.', 'Ô Thẻ hiện 12.'],
    [3, 'Nhắc người chơi chọn lại nếu thẻ không có số.', 'Thẻ trống không làm đổi kết quả.'],
    [
      4,
      'Mỗi lượt bắt đầu lại từ 9. Chỉ thay số lớn khi số trên thẻ lớn hơn 9.',
      'Bấm lần lượt 12 rồi 4. Cáo nói 12 rồi 9.',
    ],
  ],
  score: [
    'Cáo hỏi so số với 9',
    'Chọn 12 thì Cáo nói 12',
    'Chọn lại 4 thì Cáo nói 9',
    'Thẻ trống nhắc em chọn lại',
  ],
  extra: [
    ['Cáo giữ số mới', 'Dùng số ngẫu nhiên từ 5 đến 11 thay cho 9.'],
    ['Hai thẻ bằng nhau', 'Thêm thẻ 9 và cho Cáo báo hòa khi hai số bằng nhau.'],
  ],
  bugs: [
    {
      path: [4, 3, 1],
      kind: 'condition',
      wrong: ['<', ['var', 'Thẻ'], 9],
      fix: 'Cáo chọn nhầm số bé. Đổi dấu nhỏ hơn thành lớn hơn ở phép so Thẻ với 9.',
    },
  ],
});
