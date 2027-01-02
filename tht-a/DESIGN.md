# Bảng A · Sổ thiết kế
## Phòng học sinh
Giữ Be Vietnam Pro, Lexend và hai logo nguyên bản. Dưới 900 px, chọn Đề bài, Viết mã hoặc Kết quả. Từ 900 px, đọc bên trái và viết, chạy bên phải. Thanh công cụ cuộn riêng. Chỉ chạy trong iframe cô lập. Dữ liệu tự nhập chỉ ở bộ nhớ của bài.

## Mã phòng
Mã 8 ký tự vẫn dùng thuật toán v1. V2 dùng BigInt, từ bit cao là dấu 2, chuỗi mã đề mở rộng nếu cần (6 bit mỗi ký tự), mã đề 10 bit (1000–1023 chỉ độ dài chuỗi), phút Unix 27 bit nếu hẹn giờ, cờ hẹn, cờ thi, số phút trừ một 8 bit, cấp 2 bit, chỉ số bài 11 bit theo thứ tự và số bài 3 bit. Cấp 3 dành riêng cho mẫu cố định 0312. Viết Base31 tối thiểu 10 chữ số rồi thêm một ký tự kiểm tra lỗi nhập, tách nhóm bốn. Với mã đề ba chữ số, 1–6 bài lần lượt dài 11/11/13/16/18/20 ký tự, có hẹn giờ là 14/17/19/21/23/26. Mã đề dài có thể vượt 26. ID phiên luôn trong 64 ký tự. Bảng room-ids chỉ nối cuối. Chạy node hocsinh/build-room-index.cjs rồi node hocsinh/test-v2.cjs sau khi cập nhật ngân hàng.
## Thử lại
Từ thư mục gốc kho, chạy máy chủ tĩnh cục bộ ở cổng 8145. Chạy node tht-a/hocsinh/test-flow.cjs với BROWSER_PATH trỏ tới Chromium. Bài thử chỉ dùng hồ sơ mới và chế độ xem thử.
