sample('S251', {
  vars: ['Độ C'],
  positions: [
    [120, 0],
    [-78, 0],
  ],
  sizes: [128, 95],
  hints: ['pressed', 'my', 'round'],
  notes: ['Đổi màu và báo nóng khi vượt ngưỡng.', 'Bám theo độ cao của tay khi nhấn giữ.'],
  scripts: [
    [
      1,
      ['flag'],
      ['go', -78, 0],
      ['set', 'Độ C', 30],
      [
        'loop',
        [
          [
            'if',
            ['pressed'],
            [
              ['go', -78, ['my']],
              ['set', 'Độ C', ['+', 30, ['round', ['/', ['height'], 5]]]],
            ],
          ],
          ['wait', 0.04],
        ],
      ],
    ],
    [
      0,
      ['flag'],
      ['say', 'Kéo nhiệt kế nhé!'],
      ['wait', 0.35],
      [
        'loop',
        [
          [
            'either',
            ['>', ['var', 'Độ C'], 30],
            [
              ['effect', 'COLOR', 0],
              ['say', 'Nóng!'],
            ],
            [
              ['effect', 'COLOR', 65],
              ['say', 'Mát!'],
            ],
          ],
          ['wait', 0.05],
        ],
      ],
    ],
  ],
  guide: [
    [0, 'Đưa nhiệt kế về vạch giữa, lấy 30 độ làm mốc.', 'Bấm cờ, ô Độ C hiện 30.', 3],
    [
      0,
      'Khi giữ chuột, chỉ thay đổi độ cao. Cứ 5 bước là một độ. Làm tròn phần thay đổi rồi cộng với 30.',
      'Kéo lên y = 50 được 40 độ. Thả ra, số đo giữ nguyên.',
    ],
    [1, 'Cho Đèn nhắc cách đo và chờ nhiệt kế chuẩn bị xong.', 'Bấm cờ, thấy lời mời kéo.', 3],
    [
      1,
      'So số đo với 30 trong vòng lặp. Chọn màu và lời báo cho từng trường hợp. Chờ một chút trước lần đọc sau.',
      'Thử 31, 30, 29 rồi 31 độ. Đèn lần lượt báo nóng, mát, mát, nóng.',
    ],
  ],
  bugs: [
    {
      path: [1, 4, 1, 0, 1, 2],
      wrong: 40,
      fix: 'Hạ ngưỡng ở Đèn từ 40 xuống 30. Đúng 30 vẫn thuộc nhánh mát.',
    },
  ],
  extra: [
    ['Nước ấm hay lạnh', 'Thêm lời báo lạnh khi nhiệt độ dưới 20 độ.'],
    ['Kỷ lục trong ngày', 'Dùng biến Cao nhất, chỉ thay khi vừa đo được số lớn hơn.'],
  ],
  score: [
    'Cờ đặt nhiệt kế ở 30 độ',
    'Trên 30 độ thì báo nóng',
    'Về đúng 30 độ thì báo mát',
    'Thả tay giữ số, kéo lại vẫn đo được',
  ],
});
