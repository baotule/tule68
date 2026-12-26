sample('S102', {
  positions: [
    [-92, -24],
    [90, -54],
  ],
  music: true,
  notes: ['Gọi bạn bằng ba âm cao dần.', 'Chờ dứt tiếng gọi rồi nhảy lên.'],
  scripts: [
    [0, ['flag'], ['say', 'Bấm chuông gọi bạn!']],
    [1, ['flag'], ['go', 90, -54]],
    [0, ['click'], ['say', ''], ['play', 'Gõ'], ['play', 'Sáo'], ['play', 'Ting'], ['send', 'Đủ ba']],
    [1, ['receive', 'Đủ ba'], ['glide', 0.45, 90, 50], ['say', 'Mình nghe đủ rồi!']],
  ],
  guide: [
    [0, 'Viết lời mời cho Chuông.', 'Chuông lên tiếng ngay khi bấm cờ.'],
    [1, 'Đưa Nốt nhạc về phía dưới bên phải.', 'Nốt nhạc đứng thấp hơn Chuông.'],
    [2, 'Cho từng âm phát đến hết theo thứ tự thấp, vừa, cao.', 'Em nghe rõ ba âm khác nhau.'],
    [3, 'Để Nốt nhạc chờ tin rồi nhảy lên đáp lời.', 'Bạn chỉ nhảy khi âm cao nhất đã dứt.'],
  ],
  score: [
    'Chuông mời em bấm',
    'Có đủ tiếng Gõ, Sáo và Ting',
    'Ba tiếng cao dần và không chồng nhau',
    'Nốt nhạc nhảy lên và đáp lời',
  ],
  extra: [
    ['Tiếng gọi từ xa', 'Hạ âm lượng mỗi lần phát.'],
    ['Nốt nhạc gọi lại', 'Chép ba âm sang Nốt nhạc và phát theo thứ tự ngược.'],
  ],
  bugs: [{ path: [2, 4], kind: 'omit', fix: 'Thiếu âm giữa. Thêm phát Sáo đến hết giữa Gõ và Ting.' }],
});
