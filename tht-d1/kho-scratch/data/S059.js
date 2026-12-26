sample('S059', {
  positions: [
    [-165, 2],
    [158, -45],
    [-127, -24],
  ],
  sizes: [32, 43, 68],
  vars: ['Đã gửi'],
  notes: [
    'Đưa thư đến Mai rồi đợi hồi âm.',
    'Mở thư lúc trời tối và gửi lời cảm ơn.',
    'Đi theo Chim sẻ trong suốt chuyến bay.',
  ],
  scripts: [
    [0, ['flag'], ['go', -165, 2], ['back', 'Ngày'], ['wear', 'Một'], ['say', 'Bấm lá thư nhé!']],
    [2, ['flag'], ['set', 'Đã gửi', 0], ['go', -127, -24], ['wear', 'Một']],
    [
      2,
      ['click'],
      [
        'if',
        ['=', ['var', 'Đã gửi'], 0],
        [
          ['set', 'Đã gửi', 1],
          ['together', 'Giao thư'],
        ],
      ],
    ],
    [
      0,
      ['receive', 'Cất cánh'],
      ['say', ''],
      ['wear', 'Hai'],
      ['glide', 0.9, -35, 91],
      ['glide', 0.9, 75, 4],
      ['wear', 'Một'],
    ],
    [2, ['receive', 'Cất cánh'], ['glide', 0.9, 3, 65], ['glide', 0.9, 113, -22]],
    [1, ['flag'], ['wear', 'Một'], ['say', '']],
    [
      1,
      ['receive', 'Mở thư'],
      ['wear', 'Ba'],
      ['say', 'Cảm ơn bạn, mai mình gặp nhé!'],
      ['wait', 1.4],
      ['say', ''],
      ['send', 'Hồi âm'],
    ],
    [0, ['receive', 'Hồi âm'], ['say', 'Hẹn mai nhé!']],
    [2, ['receive', 'Giao thư'], ['send', 'Cất cánh'], ['back', 'Đêm'], ['wear', 'Hai'], ['send', 'Mở thư']],
  ],
  guide: [
    [0, 'Cho Chim sẻ đứng bên trái lúc ban ngày.', 'Chim mời em bấm thư.'],
    [1, 'Đặt thư sát mỏ chim và đóng nắp thư.', 'Biến Đã gửi trở về 0.'],
    [
      2,
      'Khóa thư ngay lần bấm đầu. Phát tin Giao thư để việc giao thư vẫn tiếp tục nếu em bấm lại.',
      'Bấm thư lần nữa sẽ không gửi lại.',
    ],
    [
      8,
      'Khi nhận Giao thư, phát Cất cánh và đợi. Đến nơi mới đổi trời và mở thư.',
      'Bấm lại giữa đường, thư vẫn tới nơi.',
    ],
    [3, 'Cho chim bay qua một điểm trên cao rồi đáp cạnh Mai.', 'Chim dừng bên trái Mai.'],
    [
      4,
      'Cho thư bay cùng lúc với chim. Từ tâm chim, đặt thư sang phải 38 và xuống 26.',
      'Cả hai chặng đều dài 0,9 giây.',
    ],
    [5, 'Cho Mai trở lại dáng chờ thư.', 'Mai chưa nói gì khi mới bật cờ.'],
    [6, 'Khi thư mở, cho Mai nhảy vui rồi gửi lời hẹn.', 'Mai đáp sau khi trời chuyển tối.'],
    [7, 'Cho chim trả lời Mai khi nhận tin hồi âm.', 'Chim nói sau khi Mai dứt lời.'],
  ],
  score: [
    'Thư nằm sát mỏ chim lúc đầu',
    'Lá thư đi theo Chim sẻ suốt hai chặng',
    'Trời chuyển sang đêm và lá thư mở ra',
    'Mai cảm ơn, Chim sẻ hẹn gặp lại',
  ],
  extra: [
    ['Đường thư về nhà', 'Đóng thư và bay ngược qua điểm cao sau khi Mai hồi âm.'],
    ['Lá thư đến muộn', 'Cho Mai nhìn đồng hồ và đổi lời đáp nếu chuyến bay dài hơn ba giây.'],
  ],
  bugs: [
    {
      path: [4, 2],
      kind: 'omit',
      fix: 'Thư rời mỏ chim. Thêm lượt lướt 0,9 giây đến (3, 65) trước khi thư đến Mai.',
    },
    { path: [8, 3], kind: 'omit', fix: 'Trời vẫn sáng. Đổi sang phông Đêm sau khi đợi tin Cất cánh.' },
  ],
});
