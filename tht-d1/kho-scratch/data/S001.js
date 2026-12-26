sample('S001', {
  positions: [
    [-160, -80],
    [174, 100],
  ],
  sizes: [100, 90],
  layers: [2, 1],
  hints: ['glide', 'pos', 'either'],
  notes: ['Lái tàu qua đảo và lắng nghe tín hiệu từ bến.', 'Gọi tàu khi hành khách chọn bến.'],
  scripts: [
    [0, ['flag'], ['go', -160, -80], ['say', 'Bấm tàu trước nhé!']],
    [0, ['click'], ['glide', 1, 140, ['height']]],
    [1, ['click'], ['send', 'Gọi tàu']],
    [
      0,
      ['receive', 'Gọi tàu'],
      [
        'either',
        ['=', ['pos'], 140],
        [
          ['glide', 1, 140, 80],
          ['say', 'Đã cập bến!'],
        ],
        [['say', 'Hãy đi ngang trước!']],
      ],
    ],
  ],
  guide: [
    [0, 'Đặt tàu bên trái, thấp hơn đảo. Cho tàu nhắc việc cần làm.', 'Bấm cờ. Tàu ở (−160, −80).'],
    [
      1,
      'Giữ tọa độ y hiện tại để tàu đi ngang. Nếu bấm sau khi đến nơi, tàu vẫn ở trên bến.',
      'Bấm tàu. Sau một giây, tàu ở (140, −80).',
    ],
    [
      2,
      'Chọn Bến. Tạo tin Gọi tàu để bến liên lạc với tàu khi được bấm.',
      'Bấm bến. Tàu chưa rẽ vì chưa có lệnh nhận tin.',
    ],
    [
      3,
      'Trở lại Tàu. Chỉ rẽ lên khi đã đi hết chặng ngang. Đặt lời nhắc sai thứ tự vào nhánh nếu không.',
      'Thử bến trước. Sau đó bấm tàu, chờ tàu dừng rồi bấm bến.',
    ],
  ],
  bugs: [
    { path: [3, 2, 2, 0, 3], wrong: 0, fix: 'Ở nhánh rẽ lên, đổi y của lệnh lướt từ 0 thành 80 để đến bến.' },
  ],
  extra: [
    ['Ghé phao giữa đường', 'Dừng ở (0, −80) nửa giây trước khi đi tiếp.'],
    ['Chuyến về qua đảo', 'Tạo tin trở về để đi xuống trước rồi mới rẽ trái.'],
  ],
  score: [
    'Tàu bắt đầu ở góc trái dưới',
    'Chọn bến sớm có lời nhắc',
    'Đi ngang rồi rẽ lên ở x = 140',
    'Dừng ở (140, 80) và báo cập bến',
  ],
});
