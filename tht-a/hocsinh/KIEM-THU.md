# Kiểm thử phòng Bảng A
Dùng hồ sơ mới, dữ liệu giả. Chạy máy chủ tĩnh trên 127.0.0.1 cổng 8145 từ gốc kho. Đặt BROWSER_PATH trỏ đến Chromium. Các bộ test-browser, test-theme, test-flow, test-batch-browser và test-ledger dùng địa chỉ này. Các bài kiểm tra giáo viên dùng nút vào xem thử, không thay cổng truy cập. Kiểm tra đồng bộ bằng test-sync.cjs với dữ liệu giả.

## Sổ điểm
Chấm lại một đợt có điểm sẽ tạo đợt mới. Chỉ bài chấm xong có điểm, kể cả điểm 0. Lỗi và bài bị dừng có ghi chú, ô điểm trống. Đợt cũ vẫn mở được trong danh sách. Khi đầy bộ nhớ hãy xuất JSON trước khi đóng tab. Không tự xóa đợt cũ. test-ledger.cjs kiểm tra 10 đợt sau tải lại, lỗi phòng, chủ động dừng, CSV, nội dung in, dữ liệu sai và giả lập lỗi hết dung lượng.

## Kiểm trên máy thật
1. Từ Phát đề tải ZIP với đề đang mở, giải nén toàn bộ vào thư mục mới. Tắt mạng trước khi mở hocsinh/index.html bằng Chrome và Edge trên Windows. Kiểm đúng mã đề, số bài, điểm, thứ tự và logo.
2. Nhập tên giả và lớp 5/1. Chạy ví dụ, tự nhập nhiều dòng, để trống, dừng vòng lặp, chuyển bài và tải lại nháp. Chốt và tải tệp JSON, nạp lại trên máy giáo viên khác.
3. Lặp lại với ZIP chung và tệp đề riêng. Trên iPhone và iPad kiểm bàn phím ảo, nút Chạy, chuyển tab và tải bài. Không sử dụng hồ sơ thật.
4. Nếu chính sách trình duyệt chặn file://, ghi nhận riêng. test-browser.cjs trong hocsinh sẽ báo SKIP và chạy các tệp đã giải nén từ STUDENT_ZIP_DIR qua HTTP cục bộ. Chỉ ngắt mạng sau khi Python đã nạp. Phép thử đó không chứng minh khởi động ngoại tuyến từ file.
