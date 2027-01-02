# Kiểm thử phòng Bảng A
Dùng hồ sơ mới, dữ liệu giả. Chạy máy chủ tĩnh trên 127.0.0.1 cổng 8145 từ gốc kho. Đặt BROWSER_PATH trỏ đến Chromium. Các bộ test-browser, test-theme, test-flow, test-batch-browser và test-ledger dùng địa chỉ này. Các bài kiểm tra giáo viên dùng nút vào xem thử, không thay cổng truy cập. Kiểm tra đồng bộ bằng test-sync.cjs với dữ liệu giả.

## Sổ điểm
Chấm lại một đợt có điểm sẽ tạo đợt mới. Chỉ bài chấm xong có điểm, kể cả điểm 0. Lỗi và bài bị dừng có ghi chú, ô điểm trống. Đợt cũ vẫn mở được trong danh sách. Khi đầy bộ nhớ hãy xuất JSON trước khi đóng tab. Không tự xóa đợt cũ. test-ledger.cjs kiểm tra 10 đợt sau tải lại, lỗi phòng, chủ động dừng, CSV, nội dung in, dữ liệu sai và giả lập lỗi hết dung lượng.

## Kiểm trên máy thật
1. Từ Phát đề tải ZIP với đề đang mở, giải nén toàn bộ vào thư mục mới. Tắt mạng trước khi mở hocsinh/index.html bằng Chrome và Edge trên Windows. Kiểm đúng mã đề, số bài, điểm, thứ tự và logo.
2. Nhập tên giả và lớp 5/1. Chạy ví dụ, tự nhập nhiều dòng, để trống, dừng vòng lặp, chuyển bài và tải lại nháp. Chốt và tải tệp JSON, nạp lại trên máy giáo viên khác.
3. Lặp lại với ZIP chung và tệp đề riêng. Trên iPhone và iPad kiểm bàn phím ảo, nút Chạy, chuyển tab và tải bài. Không sử dụng hồ sơ thật.
4. Nếu chính sách trình duyệt chặn file://, ghi nhận riêng. test-browser.cjs trong hocsinh sẽ báo SKIP và chạy các tệp đã giải nén từ STUDENT_ZIP_DIR qua HTTP cục bộ. Chỉ ngắt mạng sau khi Python đã nạp. Phép thử đó không chứng minh khởi động ngoại tuyến từ file.

## Tiếp quản PR #37 (02/01/2027)
- PR #37 đã nhận nền PR #36 ở 334d27f, giữ nguyên tiến trình một ca và chuyển hướng.
- Chạy `node tht-a/hocsinh/test-qr-reader.cjs`: 74 kiểm ma trận v4–40 (nguyên và hỏng bit), 25 ảnh xoay, 20 ca độ dài đến 2.700 ký tự/hỏng bit, 9 ảnh phần tối đa, ảnh trắng và mã ngoài BA1 bị từ chối. Trong 10 ca phối cảnh tổng hợp nhẹ, 6 đọc đúng và 4 bị từ chối an toàn (v30/40); dùng ảnh gần thẳng hoặc JSON khi cần.
- Chromium: 14 kiểm luồng QR bằng GIF do encoder tạo, JPEG xoay, chọn ảnh và nút chụp qua file input, mã trùng, chia 3 phần và đảo thứ tự, checksum sai, ảnh trắng, khóa chấm trong khi đọc QR, xóa cảnh báo thiếu khi đủ phần, lỗi BarcodeDetector và đối chiếu nguyên nội dung Python. Không dùng dữ liệu học sinh thật.
- Chromium: 33 kiểm hồi quy gồm 2.000 mã không trùng, chuyển có hướng (360/390/820, giáo viên và học sinh, hai chiều, không tràn), hai lần chạy Python thật đúng/sai, tiến trình các mốc 1/2/5/40. Không đổi ngân hàng.
- Chạy các test Node: exam, external (đề 03/12 và 40 test Python), sync giả, room, short-room, v2 (2.000 mã, 36 tổ hợp), editor, contest. ZIP học sinh tạo lại, đủ 36 mục; manifest khớp và không có mã nguồn giáo viên.
- `test-qr-browser.cjs` là bộ hồi quy tự động tương đương dành cho máy có Playwright/Chromium và máy chủ 8145. Máy kiểm này không có binary Chromium riêng để khởi chạy Playwright, nên kiểm luồng bằng trình duyệt Chromium cloud với harness cục bộ trên đúng source. Chưa kiểm Safari/iPhone/iPad thật, camera thật, ảnh thiếu góc/nhòe, máy Windows phòng Tin và file:// từ lúc tắt mạng. JSON là đường nộp dự phòng.
