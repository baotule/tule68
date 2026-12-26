# D tiếp quản Kho Scratch — đợt 2B, checkpoint 1
Ngày 24/12/2026. Tú giao D tiếp tục đủ 500, chia từng lô 50, M làm đồ họa. Không tự gộp. Nền PR #60 `4d1de2d2b8ff535c51d0fac12a040d47995b93c1`, đã đưa bản sửa 5 bài từ PR #61 `1141166fba77ab5453ae146933d04bff03a5719c` vào bản làm việc bằng cherry-pick. Main giữ nguyên 100 bài chính thức.

## Đã sửa và kiểm 10/50 bài 2B (nhóm 1,2)
| Mã | Cơ chế đã sửa | Khối |
|---|---|---:|
| S012 | Kéo ngang Chim sẻ; Bướm đối xứng qua trục, cùng độ cao | 15 |
| S018 | Bấm đúng cổng; hai bạn ra hai mép, bạn cuối ra mới khép | 24 |
| S025 | Chọn trái/phải, bóng chạy chéo, chạm tường đổi chiều ngang, đón bóng | 41 |
| S034 | Chọn 3 phố cấm, xe lùi tới ngã trước, lướt đường vòng | 54 |
| S044 | Kéo riêng ba đỉnh, lấy tọa độ thật, vẽ hai tam giác đối xứng tâm | 109 |
| S062 | Bấm sách, hiện hai chữ theo thứ tự, có khoảng chờ | 13 |
| S068 | Chọn hai lời, gửi lời, chỉ nhận trách nhiệm mới đổi dáng làm hòa | 25 |
| S075 | Kéo đèn hai chiều, mảng tranh chỉ hiện trong bán kính, Cú tới đúng tâm | 29 |
| S084 | Chọn 3 khách, tra giờ, ghép tên và giờ, thư đến người nhận xác nhận | 58 |
| S094 | Chọn nhân vật/kết truyện độc lập; lọc hai lần, lọc lại không cộng dồn | 80 |

## Kiểm chứng độc lập
- Generator tái tạo, vật thể `node vat-the.cjs --check` đạt. Không sửa 40 bài 2B còn lại, 45 bài 2A đã ổn, 100 bài main hoặc kế hoạch mã/đồ họa.
- 10 bài/254 điều kiện VM, bản hoàn chỉnh, bản tìm lỗi và bản sửa lại đạt; 10 lỗi cài sẵn lộ. Hồi quy 200/200 VM, 248 lỗi cài sẵn lộ, `weak/repeated/quiet/failed` rỗng.
- Scratch GUI 5.3.0/Chromium: 10/10 bài thật, mỗi bài các tình huống theo `round.gestures` và bản lỗi. S062 kiểm lời “Tin” xuất hiện trước “Tin học”; S044 điều khiển 3 đỉnh bằng chuột, không gán tọa độ trực tiếp. Ảnh đầu/giữa/kết quả/lỗi đã lưu trên máy kiểm. Chưa thử thiết bị chạm vật lý.
- Phiếu Chromium nhóm 1–2 sáng/tối: 80 trang A4 lô cũ + 80 trang A4 đợt 2 (2A/2B) đạt số trang, nội dung, mép chữ và độ đen. S044, S094 có bố cục phiếu GV gọn riêng để giữ 1 trang A4, không thay phiếu khác. Chưa thử WebKitGTK hoặc máy in thật.
- Hồi quy không giảm giới hạn 5 mức; giữ 3 bản SB3. Chưa coi 50 bài 2B hoàn chỉnh, chưa kiểm 3 ca ráp từ cảnh mẫu toàn lô (làm khi hoàn tất 50). Chưa nghiệm thu đồ họa M.

## Tiếp tục
Nhóm 3–4: S112 S118 S125 S134 S144 S162 S169 S175 S184 S194. Rà đúng KE_HOACH_500.md, giữ các chuỗi âm thanh có sẵn (không tạo nhạc mới), làm điều khiển chọn/thử thật và các bài vẽ/drag thực sự. Tiếp theo nhóm 5–6,7–8,9–10. Mỗi 10 bài commit/push nhánh D; đủ 50 mới mở PR sẵn sàng sau kiểm thử đầy đủ. Main chưa đổi. Không tự gộp.

## Checkpoint 2 — 20/50, nhóm 3–4 (24/12/2026)
Nền checkpoint 1: `f307c44f0fd2d7a3739a0a968cffbf539861ba58`. 10 bài bổ sung:
| Mã | Cơ chế đã sửa | Khối |
|---|---|---:|
| S112 | Bấm đúng trống; hai nốt gốc giữ cao độ/thời lượng, âm lượng 100/35; cúi sau tiếng nhẹ | 14 |
| S118 | Chọn mã 1/2 bằng Chuông, thuyền đi hoặc quay lại sau đúng số tiếng gốc | 23 |
| S125 | Chọn nốt kết từ ba nốt có sẵn; thử với câu gốc, phân biệt đúng/sai | 40 |
| S134 | Chọn độc lập ba còi cao/thấp; xe thực hiện từng hiệu lệnh, chỉ hai cao/ một thấp tới trạm | 57 |
| S144 | Chọn hai hàng, điền từng ô gõ/nghỉ, hai bè phát cùng nhịp, bảng hiện hai hàng và các ô trùng | 82 |
| S162 | Kéo chuột vẽ đường trên/dưới, thả để tự khép ở gốc; xóa và thử lại | 15 |
| S169 | Chọn cạnh 30/60; vẽ ba cạnh bằng nhau, quay 120 độ, khép gốc | 24 |
| S175 | Chọn góc 10/20; mỗi lần chạm Bướm tạo đúng một nét mới, bút tránh che hình | 32 |
| S184 | Chọn ô đầu/đích riêng; vẽ đoạn chéo trước, phần còn lại đi thẳng, đếm đúng | 57 |
| S194 | Chọn 1–3 tầng; vẽ 5 cánh khép mỗi tầng, bán kính 56/42/28, lệch 36 độ; dời bút khỏi hình | 61 |

- 229 điều kiện VM ở 10 bài, 10/10 lỗi chủ đích lộ; hồi quy 200/200 bài, 248 lỗi chủ đích lộ, `weak/repeated/quiet/failed` rỗng. 3 bản SB3, không đổi mã/tệp đồ họa. Âm thanh dùng các cao độ và thời lượng hiện có trong bản gốc, bài nhận biết/chọn nốt và các ô gõ/nghỉ do người học nhập; không thêm nhạc nền/tạo bài nhạc mới.
- Scratch GUI 5.3.0/Chromium: 10/10 bài, 3 ca đúng hoặc đối chứng và 1 ca lỗi mỗi bài. S112 kiểm nguyên hai sự kiện nốt 48/72 và âm lượng 100/35; S144 kiểm hai sự kiện nốt tại cùng nhịp (sai số ≤34ms), bảng Bè/Bạn/Dãy nhìn thấy; S162 kéo qua hai phía rồi về gốc; S169 đo độ dài ba cạnh; S194 các cánh đều khép ở tâm. Kiểm ảnh thật, dời bút và các điều khiển khỏi vùng hình/monitor. Ảnh bắt đầu/giữa/kết quả/lỗi lưu trên máy kiểm. Chưa kiểm loa hoặc máy lớp học thật.
- Chromium 160 trang A4 (80 cũ + 80 đợt 2 của nhóm 3–4, 2 theme) đạt. Kiểm trang riêng từng mã, phiếu HS/GV; S144, S194 dùng bố cục GV gọn riêng. Chưa kiểm WebKitGTK, máy in, tablet thật.
- 30 bài 2B còn lại chưa sửa, chưa hoàn tất 3 ca dựng từ cảnh mẫu của toàn lô. Không mở PR trước khi đủ 50; không gộp; main vẫn 100 bài chính thức.

### Tiếp theo
Nhóm 5–6: S212 S219 S225 S234 S244 S262 S269 S275 S284 S294. Sau đó nhóm 7–8 và 9–10; đọc kế hoạch, giữ nguyên chất lượng.

## Checkpoint 3 — 30/50, nhóm 5–6 (24/12/2026)
Nền checkpoint 2: `a54947c5bf56caa007db3489030a74563efda953`. Theo định hướng mới của thầy Tú, 10 bài này không phụ thuộc âm thanh; ưu tiên thuật toán và phản hồi trực quan.

| Mã | Cơ chế đã sửa | Khối |
|---|---|---:|
| S212 | Chọn 2/4/6 bạn, chia 12 miếng và hiện phần mỗi bạn | 14 |
| S219 | Đổi từng thẻ, cộng chấm; Cáo nâng/hạ theo độ lệch, ngang nhau khi cân | 27 |
| S225 | Chọn trang 5–8, kiểm chẵn/lẻ và trang đối diện có thực, sách mở/đóng theo kết quả | 40 |
| S234 | Chọn màu đầu và đoạn 5/7/9, danh sách xen màu, hai bộ đếm | 50 |
| S244 | Chọn cỡ giỏ, thử phần dư thật; đổi cặp lô, duyệt 8 ứng viên để tìm cỡ chung lớn nhất | 78 |
| S262 | Chạm số 3/4 rồi thử tổng với mã 9; đổi dáng khóa mở/đóng | 15 |
| S269 | Kéo điểm ngang thật, Cáo phân biệt x âm, dương hay đúng 0 | 26 |
| S275 | Giữ giọt nước để rót theo thời gian, thả ở 3/5/7/9/11; phân biệt non/vừa/tràn | 45 |
| S284 | Đếm từng giây, nháy trước hạn; bấm đúng lúc nối 3 giây (chỉ một lần), tự tắt | 61 |
| S294 | Chọn giờ hẹn/giờ hiện tại độc lập, lập khoảng 4 giờ modulo 24, cửa mở/đóng và đếm giờ chờ | 77 |

- 226 điều kiện VM ở 10 bài, các lỗi chủ đích đều lộ. Hồi quy 200/200 bài, 248 lỗi cài sẵn, không có `weak/repeated/quiet/failed`. Giữ đúng năm mức, 3 bản SB3, tệp đồ họa không đổi.
- Scratch GUI 5.3.0/Chromium: chọn/kéo/giữ bằng chuột thật; kiểm đúng, đối chứng, bản lỗi và kết quả trung gian. S275 thử đúng hai biên 5 và 9; S284 kiểm bấm sớm, bấm lúc cảnh báo, không bấm, bấm thêm lần nữa; thời gian quan sát GUI (gồm thao tác) 10,20/6,25/6,43/9,47 giây, trạng thái tắt đúng nhịp 9/6/6/9; S294 kiểm 20h trước hẹn, 0h qua nửa đêm, 3h hết hạn, hẹn đúng 0h. Kiểm trạng thái dáng sách/bình, độ sáng đèn và tọa độ cửa; ảnh thật lưu trên máy kiểm; không tuyên bố kiểm trên thiết bị lớp học.
- Chromium 160 trang A4 (80 cũ + 80 đợt 2 nhóm 5–6, 2 theme) đạt. Đọc phiếu từng mã, kiểm hai trang HS/GV; S244, S294 có bố cục GV gọn riêng. Chưa kiểm WebKitGTK/máy in thật.
- Phát hiện khi kiểm liên tiếp: Scratch GUI có thể tái sử dụng vị trí monitor cùng ID từ dự án trước. Bổ sung khởi tạo editor mới giữa các dự án D; kiểm mở từng dự án và quan sát bảng biến/danh sách thật, không thay hình của M. S294 dời khóa/cửa và bỏ lời chọn giờ trùng vùng bấm; kiểm riêng cả bốn trường hợp và bản lỗi sau sửa.

### Tiếp theo
Nhóm 7–8: S312 S322 S329 S338 S344 S362 S372 S380 S388 S394. Sau đó nhóm 9–10. Giữ nguyên 100 bài main, chưa gộp. 20 bài 2B còn lại và 3 ca dựng lại cảnh mẫu toàn lô chưa hoàn tất.

## Checkpoint 4 — 40/50, nhóm 7–8 (24/12/2026)
Nền checkpoint 3: `d586cf211605a31c8e24f6e41d35ab85a70c54bb`. 10 bài mới ưu tiên thao tác, trạng thái và luật chơi trực quan, không thêm nhạc/âm thanh; S338 dùng mã tín hiệu thị giác.

| Mã | Cơ chế đã sửa | Khối |
|---|---|---:|
| S312 | Kéo giỏ ngang thật, cảm biến chạm quả; mã chín/xanh ngẫu nhiên, chỉ chín được nhận | 15 |
| S322 | Hai lần nhìn và che cảnh, bản sao bông cũ mờ (ghost 55), chọn vị trí bông mới ngẫu nhiên | 28 |
| S329 | Vuốt theo sức người chơi, phản xạ chính xác tại thành ±120, đếm số va chạm, về ô khi đúng một lần | 45 |
| S338 | Từng tín hiệu 70/40, cửa sổ phản hồi tối đa 3 giây; chốt khi bấm, ong di chuyển và hoa nháy khi đúng | 57 |
| S344 | Quả rơi theo thời gian, xoay ngăn theo lựa chọn, sức chứa hai ngăn, đếm lẫn riêng mỗi ngăn | 77 |
| S362 | Chọn hai lời chào theo hai buổi, đúng mới qua tầng tiếp, cửa nói lời chào bằng chữ | 14 |
| S372 | Chạm hai bông theo hai thứ tự, tính chênh thời gian thật, chờ bông kia khi chỉ mới chạm một | 28 |
| S380 | Chọn bông 2/3 mật, thưởng ngẫu nhiên cho lượt kế, nhân đôi đúng một lượt và tách phần thêm | 31 |
| S388 | Chạm luân phiên hai bông, ngưỡng nghỉ 1/2 giây, không tính bấm lặp, giữ kỷ lục chuỗi | 44 |
| S394 | Tự chọn từng ngã, ghi ngã sai; lượt về chỉ hiện cờ tại ngã sai, thu bằng cú bấm trước khi lùi | 93 |

- 171 điều kiện VM ở 10 bài; 10 lỗi chủ đích lộ. VM mô phỏng hình học cảm biến chạm riêng cho S312 vì không có bộ render; Scratch GUI đã kiểm vùng chạm thực. Random S312/S322/S380 kiểm bằng cờ xanh/vòng lượt thật đến khi có kết quả cần thử, không gán biến trò chơi hay ép RNG. Hồi quy toàn bộ 200/200, 248 lỗi chủ đích, đúng giới hạn từng mức; 3 bản SB3; không đổi mã/tệp đồ họa.
- Scratch GUI 5.3.0/Chromium: 10/10 bài thật, đúng/sai/đối chứng. S322 kiểm hai bông hiện, clone cũ ghost 55; S329 ba sức vuốt: một lần về đúng ô, hai lần, một lần nhưng sai ô; S338 thử đúng hết, sai một, bỏ lỡ hết; S344 3 chiến lược và quả thừa; S372 thử nhanh/chậm/đảo thứ tự/chờ; S380 thử hai mức thưởng và lượt sau hết hiệu lực; S388 khoảng nghỉ, ngưỡng, bấm lặp; S394 đường đúng, đường sai, chặn khi chưa nhặt cờ. Chỉnh điểm điều khiển/list tránh che khuất; lấy ảnh thực tế mỗi dự án. Với ca thời gian, tìm điểm bấm trước khi chạy, không chụp giữa nhịp làm trễ lượt; không thay đổi trạng thái trò chơi trong test. Chưa kiểm thiết bị thật.
- Chromium 160 trang A4 (80 bài cũ + 80 trang đợt 2 nhóm 7–8, 2 theme) đạt. Phiếu riêng HS/GV từng mã; S344, S394 dùng bố cục GV gọn. Chưa thử WebKitGTK hoặc máy in thật.
- 10 bài 2B còn lại chưa sửa, 3 ca dựng lại cảnh mẫu chưa kiểm. Chưa hoàn thành 50 bài; chưa mở PR, main vẫn 100, không tự gộp.

### Tiếp theo
Nhóm 9–10: S412 S419 S426 S434 S444 S462 S472 S482 S491 S498. Sau sửa đủ 50, chạy VM/GUI/phiếu sáng tối toàn lô, dựng lại 3 cảnh mẫu tương ứng S012/S062/S212 theo phiên bản đã sửa. Mở PR riêng vào nhánh Grok 2B, chờ Tú duyệt/gộp.

## Checkpoint 5 — 50/50, nhóm 9–10 (24/12/2026)
Nền checkpoint 4: `7125bdd294303bbbccd3d635cda4656697041d73`. Hoàn thiện 10 bài còn lại, không thêm âm thanh.

| Mã | Cơ chế đã sửa | Khối |
|---|---|---:|
| S412 | Từng lần đặt thước dài 3, dời dọc cạnh bàn, đếm gang trọn và phần dư, chặn lần thừa | 14 |
| S419 | Chọn 3/5 giọt, bay hơi theo nhịp nửa giây, lá đổi dáng và giọt biến mất | 28 |
| S426 | Chia từng quả sang hai bên, ghép từng đôi thực, bảng chấm và số quả lẻ | 39 |
| S434 | Kéo thẻ chọn A/B và 3/5 ô, đổi đơn vị 1/2, dựng hai cột từ vạch gốc chung | 71 |
| S444 | Kéo bàn, đổi ngang 60/120, tính giao với ba lối, vẽ đường từ cửa và ghi dãy bị chặn | 97 |
| S462 | Cờ xanh, Thỏ đi từng bước, Rùa đếm, đọc phần vượt vạch | 15 |
| S472 | Chọn quả 2/4/6, tính cân thử, chỉ chuyển thật nếu lệch giảm | 26 |
| S482 | Chọn giờ mở chắn và tuyến; chạy/chờ thực, so thời gian, khóa lựa chọn đến hết lượt | 41 |
| S491 | Chọn ngưỡng 1/2/4, duyệt dãy, tìm chuỗi dài nhất; bằng thì giữ đoạn đầu tiên | 51 |
| S498 | Chọn điểm đón theo thứ tự tùy ý; tính giờ tới từ vị trí hiện tại; từ chối trễ/đủ ghế/đã đón; lưu giờ và ghế còn | 74 |

## Nghiệm thu kỹ thuật toàn lô 2B — đã kiểm
- 50/50 bài theo cơ chế trong kế hoạch, 5 mức đúng ngân sách khối; 3 bản SB3 mỗi bài. 10 bài cuối: 158 điều kiện VM; toàn 2B: 1.038 điều kiện VM. Hồi quy **200/200 dự án VM, 2.476 điều kiện, 248 lỗi chủ đích đều lộ**; không có `weak/repeated/quiet/failed`. `node vat-the.cjs --check` và `git diff --check` đạt. Tệp dữ liệu 40 bài đã nghiệm thu ở các checkpoint trước không đổi trong checkpoint cuối; tệp hình và danh mục kế hoạch không đổi.
- **50/50 Scratch GUI thực**: tất cả ca tương tác khai báo từ 5 checkpoint và bản lỗi, không gán thẳng biến/toạ độ để làm kết quả. 10 bài cuối kiểm mọi phương án, gồm trường hợp biên, kết quả sai và nhiều trình tự. S434 kiểm tọa độ vạch gốc và chính xác độ dài hai nét cột bằng pen renderer. S444 có hành lang nối cửa tới ba dãy, bàn giới hạn x để chừa trục hành lang; ca 0/1/2 dãy bị chặn. S462 quan sát ở bước 1, 2 và 4. S491 ngưỡng 1 có hai đoạn dài 2, giữ đoạn bắt đầu 4 thay vì 7. S498 thử ghép 1→3 kín ghế, 2→1 trễ, đón trùng và hết ghế; bảng Dãy đủ giờ/ghế, biến Báo nhìn thấy. S472 khôi phục quả về chỗ chọn ở cờ xanh, đặt quả lên lớp trước để nhìn rõ. S434, S444, S472, S491, S498 chạy lại sau sửa bố trí hoặc kiểm thử thực. Ảnh đầu/giữa/kết quả/đối chứng/lỗi được lưu ở bộ chứng cứ kiểm.
- **3/3 dựng cảnh mẫu thật** S012, S062, S212: mở bản 1, khẳng định tất cả sprite không có chồng lệnh, dựng bằng Scratch Blocks/Blockly từ công thức độc lập, chạy lại cả 3 ca một bài (9/9 ca). Không chép mã đáp án. Khớp các thao tác kéo đối xứng, mở sách đọc hai chữ đúng trình tự và chia 12 bánh cho 2/4/6 bạn.
- 5 bài của PR #61 (S261, S321, S379, S411, S461): SHA blob của cả 5 trùng bản PR #61 `1141166fba77ab5453ae146933d04bff03a5719c`, chạy lại GUI đúng/sai trên bản ứng viên 2B đầy đủ, 5/5 đạt.
- **Chromium 800 trang A4**, đủ 10 nhóm trên bản ứng viên cuối (400 trang 100 bài đã phát hành + 400 trang 100 bài đợt 2, HS/GV × sáng/tối). Kiểm số trang, nội dung/mép chữ và tải gói/tải SB3, màn nhỏ 390px. Các mã phiếu GV gọn có phạm vi riêng. Chưa thử WebKitGTK, máy lớp học không mạng, tablet vật lý hoặc in thật.
- Giữ đúng 70 mã vật thể/88 SVG đã duyệt và 16 mã vật thể tạm của đợt 2, không can thiệp nhiệm vụ đồ họa M. Đồ họa tạm cần nghiệm thu riêng. Chưa công bố 200 bài; main vẫn 100 bài chính thức. Mở PR ứng viên 2B vào **grok/kho-scratch-dot-2b**, không vào main. Chờ Tú xem và chỉ gộp theo chỉ đạo rõ ràng.
