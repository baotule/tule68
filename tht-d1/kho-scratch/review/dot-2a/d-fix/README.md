# Nghiệm thu D — 5 cơ chế Đợt 2A
Nền PR #59 head `52078f910bbd6ec4506f04e82089b9d38dcdd00f`. Không sửa 45 bài khác, không đổi kế hoạch 500, nguồn đồ họa, PIN hay 100 bài đã phát hành. Nhánh riêng; không gộp.

| Mã | Sửa | Khối không tính bóng | Điều kiện VM |
|---|---|---:|---:|
| S261 | Kéo đèn, Bạn nhỏ thực sự ẩn ngoài bán kính 25 và hiện trong vùng; cờ xanh đặt lại. | 15 | 12 |
| S321 | Bóng tự chạy qua tâm; độ lệch tại thời điểm bấm quyết định điểm, lưu kỷ lục qua nhiều lần bấm. | 26 | 12 |
| S379 | Ngọc thực sự rơi luân phiên hai bên; di chuyển giỏ bằng chuột, hứng bằng khoảng cách ở đáy; lần hụt tăng nước; thắng 3 ngọc trước 2 lần hụt. | 32 | 12 |
| S411 | Kéo mặt trời lên qua chân trời; mầm chuyển sang dáng nghiêng về nắng và giữ đến cờ xanh. | 15 | 12 |
| S461 | Người chơi thay ngày tham quan; vé hợp lệ khi bằng ngày in, sai ngày thì nhắc đúng ngày in. | 13 | 18 |

## Bằng chứng chạy độc lập
- `node tools/xay-dot2.js` sinh lại đúng 5 bài và tiêu chí, không đổi 45 bài còn lại. S261/S411 dùng 3 chồng lệnh có nghĩa, vẫn 4–10 bước hướng dẫn; giữ nguyên giới hạn mức và số nhân vật. Hai bài thời gian chạy kiểm bằng Scratch VM thật (mô phỏng tuần tự trong trình sinh không thể biểu diễn chính xác nhiều chồng đang chạy đồng thời).
- `node vat-the.cjs --check` đạt.
- `ONLY='S261,S321,S379,S411,S461' WRITE_FRAMES=1 node test.cjs`: 5 bài/66 điều kiện, 5 lỗi cài sẵn đều lộ; bản cảnh mẫu, hoàn chỉnh, tìm lỗi và sửa lại qua kiểm.
- `node test.cjs`: 150/150 bài đạt, `weak/repeated/quiet/failed` rỗng, 198 lỗi cài sẵn đều lộ.
- Scratch GUI 5.3.0 trên Chromium Linux: dùng chuột thật trong trình duyệt, 5/5 bài đúng và bản tìm lỗi đạt các ca đã ghi trong `tests/stage_dot2.py`; bao gồm hai trường hợp hứng/thua, ngày đúng/sai, bấm bóng đang chạy, cờ xanh, giữ trạng thái mầm. Không gán biến hoặc tọa độ game trực tiếp.
- `PRINT_GROUPS=5,6,7,8,9 python3 tests/print.py chromium`: kiểm 200 trang A4 đợt cũ + 100 trang A4 2A, sáng/tối, trong 5 nhóm liên quan; kiểm mép chữ, độ đen, đúng số trang; các luồng lọc, tải bộ 25 bài, chi tiết 390 px đạt. 5 bài sửa nằm trong 5 nhóm này.
- Chưa thử WebKitGTK (thiếu thư viện), máy phòng Tin, máy in giấy hoặc màn hình chạm thật. Chưa nghiệm thu hoặc thay thế đồ họa tạm của M; chưa rà/sửa 2B. Không kết luận 150 bài đã phát hành.

## Tái lập
`node tools/xay-dot2.js && node vat-the.cjs --check && node test.cjs`.
Dùng Scratch GUI 5.3.0 và đặt SCRATCH_GUI, CHROMIUM, STAGE_DIR như hướng dẫn TIEN_DO.md. `IDS=S261,S321,S379,S411,S461 python3 tests/stage_dot2.py S261 S321 S379 S411 S461`.
