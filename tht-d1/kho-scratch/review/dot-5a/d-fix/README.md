# Đợt 5A — checkpoint 1, 10/50 (25/12/2026)

Căn cứ bản 400 chính thức: `db07919a59f423a5b2a2fe6fbe6d77865eeac930`. Chỉ sửa Kho Scratch. Chưa phát hành 410; chờ đủ 50 bài đợt 5A và nghiệm thu toàn bộ.

| Mã | Cơ chế kiểm thực | Ca đúng/đối chứng GUI | Bản lỗi |
|---|---|---:|---:|
| S030 | Chọn 1/2/3 bến; xe lướt 100 bước mỗi chặng, ghi số bến đã ghé và dừng chính xác | 4 | 1 |
| S031 | Kéo phao, hai bến cố định; đo khoảng cách bằng cảm biến Scratch, vẽ hai đoạn Pen; 300/340/392, xóa nét cũ | 4 | 1 |
| S032 | Lá trôi 40 bước mỗi nhịp; chọn nhịp nhảy thực, đo sai lệch ở nhịp tiếp; không nhận khi chưa trôi | 4 | 1 |
| S040 | Hai độ trễ 0,3/0,6 giây; quan sát trực tiếp lần nhô A/B/C và khoảng thời gian tối thiểu giữa các lần; lặp lại, cả ba hạ về | 3 | 1 |
| S047 | Ba phao đổi mũi tên độc lập, thuyền thật theo tọa độ, ghi điểm ghé, phân biệt thoát và lặp ở A/B | 4 | 1 |
| S080 | Bong bóng đổi vai người kể, hai nhân vật đổi vị trí, chỉ người kể hiện lời; trở lại vai ban đầu | 4 | 1 |
| S081 | Ba lựa chọn hành lý dẫn tới ba bến thật; nhật ký không mang theo lượt trước | 4 | 1 |
| S082 | Giữ tay, nhả và giữ tiếp; hiệu ứng mờ thật Chim/Bướm, bước 2/4 ghi đúng thứ tự | 4 | 1 |
| S098 | Kéo và kẹp vị trí người xem ±70; gần dịch gấp đôi xa, đo khoảng cách; kiểm thứ tự lớp thực qua renderer và VM | 4 | 1 |
| S099 | Cỡ bóng nghịch với khoảng cách, mẫu 60/70/105 độc lập, kéo đèn thật, bóng/viền cùng hình, mở khi sai ≤1 | 4 | 1 |

- **39 ca đúng/đối chứng thực trên scratch-gui 5.3.0 Chromium + 10 lỗi cố ý lộ.** Test dùng click, kéo, giữ và đọc trạng thái/renderer; không đặt trực tiếp biến hoặc đáp án. Log cuối: S030 `d5a-cp1-gui-0`; S099 `d5a-cp1-gui-2`; S098 `d5a-cp1-gui-r1`; S080 `d5a-cp1-gui-r2`; S032/S040/S082 `d5a-cp1-gui-r3`; S031/S047/S081 `d5a-cp1-gui-r4`. Không tính lượt thử trung gian đã sửa. Đã xem đủ 20 cảnh bắt đầu/kết quả, sửa che thẻ, lời thoại, bảng biến; nhật ký vẫn có thể cuộn khi dài.
- **410 bài VM hồi quy, 6.068 điều kiện, 458 lỗi cố ý lộ**, thêm 201 điều kiện. Không weak/repeated/quiet/failed. `d5a-cp1-full-final`. 400 data cũ nguyên byte, 400 frame JSON cũ không đổi; `node vat-the.cjs --check` đạt. Thêm khối lớp `looks_gotofrontback` và dịch đúng nhãn cho S098; không thay hành vi khối cũ.
- **360 trang A4** (80 nền, 80 đợt 2, 80 đợt 3, 80 đợt 4, 40 đợt 5) nhóm 1/2; 20 PDF, 20 trang HS/GV mới trong mỗi giao diện sáng/tối, xem trực quan đủ 40 trang; filter/ZIP/vùng in đạt. Log `d5a-cp1-print-final`. Không âm thanh; 31 SVG tạm riêng theo manifest, chưa nghiệm thu đồ họa.
- Giới hạn: chưa WebKitGTK, Windows phòng Tin, in giấy và rebuild độc lập cảnh mẫu của cả đợt 5A (thực hiện khi đủ 50 bài).
- Mốc kế tiếp 5A nhóm 3/4: S122 S123 S137 S138 S139 S171 S190 S191 S192 S198; giữ nguyên 410 bài đã kiểm.

## Checkpoint 2 — 25/12/2026, 20/50 (nhóm 3–4)

| Mã | Cơ chế kiểm thực | Ca GUI đúng/đối chứng | Bản lỗi |
|---|---|---:|---:|
| S122 | Hai nguồn nhận mưa độc lập, giọt lướt tới đúng x, đếm và sáng riêng, khóa trong lúc rơi | 3 | 1 |
| S123 | Bốn nấc 60 bước, tùy chọn đổi màu ở nhịp 3; hook kiểm thứ tự màu [0,0,80,80] hoặc [0,0,0,0] | 3 | 1 |
| S137 | Kéo ngang, kẹp ±150, mức trái/phải tổng 100, kích cỡ sáng riêng, Nốt nhạc dịch đúng phía | 4 | 1 |
| S138 | 2 giọt thưa, 2/4 giọt dày, 2 thưa; hook ghi nhịp rơi thật và khoảng chờ, lướt mỗi giọt, chạy lại | 3 | 1 |
| S139 | Chọn hai chuỗi số độc lập, khớp biên thì nối 5 số không nhân đôi điểm nối, khác thì báo lỗi | 4 | 1 |
| S171 | Đuôi cờ chữ V lõm 30/60; Pen 5 đoạn thật, chu vi 598,1665/640, thay nét trước | 3 | 1 |
| S190 | 3 lô riêng cao 40/80/120; Pen đường chân trời và đường đất chung, tổng cao và độ dài đúng | 4 | 1 |
| S191 | Bấm 3 điểm trái thật; không nhận trùng; lưu x/y, đọc ngược đổi dấu x, hook đối chiếu đủ 8 đoạn gương; xóa | 4 | 1 |
| S192 | Hàng/cột 2–4 độc lập, tô bằng Pen đúng từng ô giao, kiểm tọa độ thật và 2 đường biên; 12/4/8 ô | 4 | 1 |
| S198 | Lưới 3×3, mã ô từ tọa độ thật, kẹp biên; xây/nối không trùng, chỉ nối ô đã xây; Pen đường chung và hành lang; danh sách Còn cập nhật, xóa | 4 | 1 |

- **36 ca GUI đúng/đối chứng + 10 lỗi**, lũy kế 5A 75 + 20 lỗi. GUI scratch-gui 5.3.0 Chromium với chuột/giữ và đọc thành quả thật, không gán biến kiểm giả. Log cuối: S123 `d5a-cp2-gui-0`; S122/S138/S139/S171 `d5a-cp2-gui-r1`; S137/S191 `d5a-cp2-gui-r2`; S190/S192 `d5a-cp2-gui-r3`; S198 `d5a-cp2-gui-r5`. S198 chia lại hai cột phiếu tại ranh giới câu lệnh, chuyển stack ngắn sang cột trái và kiểm GUI lại.
- **420 VM hồi quy / 6.254 điều kiện / 468 lỗi cố ý lộ**, thêm 186 điều kiện, weak/repeated/quiet/failed rỗng; `d5a-cp2-full-exact`. `vat-the.cjs --check` đạt, 410 data cũ nguyên byte, 410 frame JSON cũ không đổi.
- **360 trang A4** nhóm 3/4 (80 mỗi nền/đợt 2/3/4, 40 đợt 5), 20 PDF, đủ 40 trang HS/GV mới nhìn trực quan ở sáng/tối; không trang thừa/trắng, filter/ZIP/vùng in đạt. Log `d5a-cp2-print-exact`. Xem ảnh bắt đầu/kết quả 20 cảnh và sửa che nút, trùng bảng, kích cỡ, độ tương phản. 31 SVG tạm riêng, giữ nguyên hình cũ; không tạo âm thanh. Chưa nghiệm thu đồ họa, Windows, WebKitGTK, in thật.
- Main giữ 400 chính thức. Tiếp 30 bài, kiểm toàn bộ 450 VM, 1.800 trang A4, 50 GUI và 3 cảnh Blockly độc lập trước phát hành.

## Checkpoint 3 — 25/12/2026, 30/50 (nhóm 5–6)

| Mã | Cơ chế kiểm thực | Ca GUI đúng/đối chứng | Bản lỗi |
|---|---|---:|---:|
| S221 | Chọn 65/130/195, chia nhóm 60, 1/2/3 giờ, dư 5/10/15, lời đọc và hướng đồng hồ thực | 3 | 1 |
| S222 | 2/4/6 ngày, Ong lướt thật mỗi ngày làm, nghỉ ngày 3, nhật ký tổng 6/9/15 | 3 | 1 |
| S228 | 8/10/13 quả, giỏ 5, phần dư 3/0/3, số giỏ 2/2/3, mẻ đầy và mẻ cuối | 3 | 1 |
| S229 | Đi 7:00/10/20, 3 chặng lướt 85 bước và cộng 15 phút, thêm 5 phút chuẩn bị, dư 10/0 hoặc muộn 10; nhân vật nhìn được cạnh trường | 3 | 1 |
| S250 | Ba dãy 4 số, kiểm đủ 3 cặp về hiệu và tỉ số, dự đoán 14/32 hoặc chưa rõ; không kết luận vội | 3 | 1 |
| S264 | Kéo chuột thật, Ếch lùi phần vượt mép phải x=120; trái và trong bờ đi được | 3 | 1 |
| S265 | Chọn bước đầu 64/32, mỗi lần đi rồi giảm nửa, dừng dưới 1, x=7/-57, chọn lại | 3 | 1 |
| S291 | Chọn luống đầu, vòi di chuyển từng x, tìm min theo danh sách và tưới, đủ 4 mỗi luống; chặn vòng sai vô tận | 3 | 1 |
| S292 | Hai người đăng ký riêng, chặn đăng ký trùng; xe chờ tại −70, bạn đi lần lượt, xe đi khi hết người; thử 2/1/0 người và giữa lượt | 4 | 1 |
| S300 | Hai hàng 1/4/7, ba vòng phục vụ hàng đông, chờ 2 vòng được ưu tiên, mỗi xanh tối đa 3 xe; từng nhịp xe thật, không trừ âm, lưu hàng đợi lâu nhất | 3 | 1 |

- **31 ca GUI đúng/đối chứng + 10 lỗi**, lũy kế 106 + 30 lỗi. Scratch GUI Chromium với chuột thực, đối chiếu biến/điểm cuối/trạng thái, không gán biến để kiểm giả. Log cuối: S222/S228 `d5a-cp3-gui-S221`; S221/S229 `d5a-cp3-gui-r-S221`; S264/S265 `d5a-cp3-gui-r-S250`; S250 `d5a-cp3-gui-final`; S291/S292 `d5a-cp3-gui-r-S291`; S300 `d5a-cp3-gui-exact`. Đã xem ảnh bắt đầu và kết quả 20 cảnh; chỉnh nhân vật không khuất trường, danh sách không che thẻ A, vạch đủ hai người.
- **430 VM hồi quy / 6.390 điều kiện / 478 lỗi cố ý lộ**, thêm 136 điều kiện; weak/repeated/quiet/failed rỗng. Log `d5a-cp3-full-exact`; vat-the check; 420 data cũ nguyên byte, 420 khung JSON cũ không đổi.
- **360 trang A4** nhóm 5/6 (80 mỗi nền/đợt 2/3/4 +40 đợt 5), 20 PDF, nhìn 40 trang HS/GV mới sáng/tối, lọc/ZIP/vùng in đạt. S300 tách xử lý vòng qua phát tin và đợi; phiếu chia ở ranh giới khối, cân hai cột và CSS in riêng 7,8pt, không sửa bố cục bài cũ. Log cuối `d5a-cp3-print-final2`. 25 SVG tạm, không thay hình cũ, không âm thanh; M chưa duyệt hình, chưa thử Windows/WebKitGTK/in thật.
- Main giữ 400 chính thức. Còn 20 bài trước full gate 450.

## Checkpoint 4 — 25/12/2026, 40/50 (nhóm 7–8)

| Mã | Cơ chế kiểm thực | Ca GUI đúng/đối chứng | Bản lỗi |
|---|---|---:|---:|
| S318 | Gợi ý 1/2, ba bìa Cây/Cá/Sao (gây nhiễu), đối chiếu số costume thật, báo đúng/chưa khớp | 3 | 1 |
| S319 | Hai mặt lá xanh/úa, chỉ lướt qua bờ khi xanh; lá úa giữ x=-140 | 3 | 1 |
| S320 | Kéo độ rộng 90/40/140, size thực so quả rộng 60, khoảng 60–119 báo vừa, tiếng Việt rõ | 3 | 1 |
| S349 | Chọn lái −30/0/+30 cộng gió 20/−40/30, hook từng chặng tọa độ thực, xoáy vùng 2, lệch bến10/70, đặt lại | 4 | 1 |
| S350 | Yêu cầu 2/1/3, giữ/trả đúng kệ, deadline 3 thao tác, sai/trễ/xong, hết hạn tự trả; hook 2/2/4/0 lần đến đúng kệ | 4 | 1 |
| S367 | Đón từng khách, chỉ đủ 3 mới thực đi tới x120 và ghi Bến 3; 2 hoặc quá số bị chặn | 3 | 1 |
| S368 | Công tắc 1/2; đúng tăng vòng sáng 40→65→90, sai không tăng, size thực | 3 | 1 |
| S369 | Bấm lần lượt Thỏ/Rùa, bấm trùng không đi; sau ba bước mỗi bạn cùng y=0 | 3 | 1 |
| S399 | Chọn phút 0/3/7 và tuyến giữa A/B; tìm chuyến theo chu kỳ, không bỏ chuyến đúng giờ; nhật ký đi/đến, chờ và lỡ; hook xe/bạn thực đến từng trạm | 4 | 1 |
| S400 | Lưới 4×2, tách đội A/B, chỉ đúng hàng chưa sáng và còn lượt; chuyển 1 lượt, chặn trùng, 1 điểm/hàng đủ; hook Pen từng tọa độ và hai RGB, xóa | 4 | 1 |

- **34 ca GUI đúng/đối chứng + 10 lỗi**, lũy kế 140 + 40 lỗi. Scratch GUI Chromium với chuột thực, không gán biến kiểm giả. Log cuối: S318 `d5a-cp4-gui-S318`; S319/S369 `d5a-cp4-gui-r-S319`; S320/S367 `d5a-cp4-gui-f-S320`; S349/S350 `d5a-cp4-gui-f-S349`; S368 `d5a-cp4-gui-S368`; S399 `d5a-cp4-gui-f-S399`; S400 `d5a-cp4-gui-exact-S400`. Xem ảnh đầu/kết quả 20 cảnh; chỉnh thứ tự layer cầu thang, vị trí lá, bảng gió không che thuyền, số khách không khuất bảng và làm sáng màu đội.
- **440 VM hồi quy / 6.538 điều kiện / 488 lỗi cố ý lộ**, thêm 148 điều kiện; weak/repeated/quiet/failed rỗng. Log `d5a-cp4-full-exact2`; vat-the check; 430 data cũ nguyên byte, 430 khung JSON cũ không đổi.
- **360 trang A4** nhóm 7/8 (80 mỗi nền/đợt 2/3/4 +40 đợt 5), 20 PDF, nhìn đủ 40 trang HS/GV mới sáng/tối; lọc/ZIP/vùng in đạt, không thừa trang. Log `d5a-cp4-print-exact`. 31 SVG tạm riêng, không đổi hình cũ; không âm thanh. Chưa nghiệm thu M, Windows/WebKitGTK và in thật.
- Main giữ 400 chính thức. Còn 10 bài CP5; sau đó full gate 450, 1.800 A4 và 3 cảnh mẫu Blockly độc lập, kiểm live rồi phát hành.

## Checkpoint 5 — 25/12/2026, 50/50 (nhóm 9–10) — ứng viên phát hành 450

| Mã | Cơ chế kiểm thực | Ca GUI đúng/đối chứng | Bản lỗi |
|---|---|---:|---:|
| S422 | Hai chặng chèo 40 và nhịp dòng 10; hook x từng nhịp nghỉ 1/2/3, đo trôi 10/20/30, tổng 90/100/110 | 3 | 1 |
| S423 | Hai công tắc độc lập, chọn nối tiếp/song song; thực độ sáng +55/−40 theo bảng chân trị | 4 | 1 |
| S424 | Nắng và nước cấp riêng, cây tăng cỡ 30→45→60 chỉ khi đủ cả hai, dùng hết phần cấp | 4 | 1 |
| S430 | Chèo 20/40/60 trừ dòng40, hook 3 chặng x thật; trôi lùi, đứng yên hoặc tới bến | 3 | 1 |
| S442 | Dạng kết quả đồng hạng A/B/C, danh sách điểm khác nhau, hạng dày, ba bạn xếp theo cột; số huy hiệu 2/1/0, 1/2/0, 1/1/1 | 3 | 1 |
| S469 | Vé A/B/C; so mã costume thực, cửa MỞ/ĐÓNG thực; đổi từ vé đúng sang vé sai đóng lại | 4 | 1 |
| S487 | Mượn ngày 1/4/5, tăng từng ngày, bỏ 6/7, đủ 3 ngày mở trả 4/9/10; nhật ký ngày đóng | 3 | 1 |
| S488 | Sáu quả kéo thật, trọng lượng 1/2 xen kẽ, giỏ 3/3/3; ngoài giỏ không tính, chưa đủ không công nhận | 3 | 1 |
| S489 | Chọn hai hẹn độc lập, gộp ô trùng, quét đoạn trống dài nhất sớm nhất; hook tám đoạn Pen và màu đúng bận/trống; giờ đầu/cuối | 4 | 1 |
| S493 | Giờ đến ba mẫu, rảnh sau phục vụ + dọn 2, mở bến mới khi cần; hook 4 bến thực cùng lịch, rảnh và 3/1/4 bến tối thiểu | 3 | 1 |

- **34 ca GUI đúng/đối chứng + 10 lỗi**, lũy kế 5A **174 ca + 50 lỗi**. Scratch GUI Chromium với chuột thật, không gán biến để kiểm giả. Log cuối: S422/S424/S430 `d5a-cp5-gui-S422`; S423/S469/S487 `d5a-cp5-gui-S423`; S488 `d5a-cp5-gui-S442`; S442 `d5a-cp5-gui-r-S442`; S489 `d5a-cp5-gui-r-S489`; S493 `d5a-cp5-gui-r-S493`. Xem đầu/kết quả 20 ảnh, sửa cỡ/vị trí để không che nút, lịch và nhãn bến.
- **3 cảnh mẫu dựng độc lập bằng Blockly** S469 mức 1 (4 ca), S423 mức 2 (4 ca), S487 mức 3 (3 ca); 11/11 ca. `tests/student_blocks.py` kiểm cảnh trống không có script, lắp các khối từ công thức viết riêng, chạy thao tác thật; không sao chép đoạn lệnh hoàn chỉnh hoặc gán biến. Ảnh starter/blocks/assembled và log S423.
- **450 VM hồi quy / 6.709 điều kiện / 498 lỗi cố ý lộ**, thêm 171 điều kiện, weak/repeated/quiet/failed rỗng; `d5a-cp5-full-exact`. `vat-the.cjs --check`, 440 data cũ nguyên byte, 440 frame JSON cũ không đổi; main 400 chưa thay đổi.
- **1.800 trang A4**, 100 PDF toàn 450, kiểm lọc, ZIP, trang/khung giấy, sáng/tối (log `d5a-cp5-print-all`). Sau chỉnh vị trí nhóm 9/10, chạy lại chính xác **360 A4**, 20 PDF (`d5a-cp5-print-exact`), nhìn đủ 40 trang HS/GV mới, không thừa trang/trắng/cắt lệnh. 33 SVG tạm mới; không đổi hình cũ, không âm thanh. Chưa nghiệm thu họa sĩ M, WebKitGTK/Windows/in giấy thật.
- Toàn bộ 5A 50 bài đã nghiệm thu kỹ thuật; phát hành 450 chỉ sau khi cây GitHub khớp và Pages thật hiện 450/450, 18 gói 25 bài, Đợt 5 có 50 bài.
