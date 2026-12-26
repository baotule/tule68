sample('S152', {
  positions: [
    [-96, 65],
    [84, 65],
    [84, -95],
  ],
  sizes: [27, 100, 36],
  layers: [3, 1, 2],
  pen: true,
  notes: ['Vẽ đường qua mốc vàng rồi rẽ đến viên ngọc.'],
  scripts: [
    [0, ['flag'], ['clear'], ['up'], ['go', -96, 65], ['dir', 90], ['say', 'Bấm bút để tìm ngọc!']],
    [
      0,
      ['click'],
      ['width', 6],
      ['down'],
      ['move', 180],
      ['wait', 0.6],
      ['turn', 90],
      ['move', 160],
      ['up'],
      ['say', 'Tìm thấy ngọc rồi!'],
    ],
  ],
  guide: [
    [
      0,
      'Cảnh mẫu đã khai báo Bút vẽ. Nếu chưa thấy nhóm này, bấm Thêm tiện ích và chọn Bút vẽ. Xóa nét cũ rồi nhấc bút.',
      'Bấm cờ không để lại vệt nối.',
      3,
    ],
    [0, 'Đặt bút bên trái mốc, hướng sang phải.', 'Bút và mốc nằm ngang nhau.'],
    [1, 'Bấm bút để vẽ nét ngang. Cho bút dừng một chút trên mốc vàng.', 'Nét đầu dài 180 bước.', 5],
    [1, 'Quay phải một góc vuông rồi vẽ xuống viên ngọc.', 'Bút nhấc lên và báo đã tìm thấy ngọc.'],
  ],
  score: [
    'Cờ xanh xóa sạch đường cũ',
    'Nét ngang đi tới mốc vàng',
    'Nét thứ hai vuông góc với nét đầu',
    'Bút dừng ở viên ngọc và báo tìm thấy',
  ],
  extra: [
    ['Vẽ lối về từ viên ngọc', 'Quay phải hai lần nữa để khép hình chữ nhật.'],
    ['Đường có hai màu', 'Đổi màu bút ngay lúc dừng ở mốc.'],
  ],
  bugs: [{ path: [1, 6], kind: 'omit', fix: 'Nét thứ hai đi thẳng. Thêm xoay phải 90 độ sau khi đợi.' }],
});
