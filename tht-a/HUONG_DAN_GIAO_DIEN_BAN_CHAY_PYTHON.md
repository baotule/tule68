# Bảng A · Bàn chạy Python (baotule)

- Mở bản thử: `/tule68/tht-a/?giao-dien=python`. Link không có tham số vẫn dùng giao diện gốc.
- Trong ứng dụng, mở phần chấm bài. Bàn chạy dùng trình soạn mã, bộ kiểm thử và kết quả Test/Subtest hiện có; không có trình chấm thứ hai hoặc kết quả minh họa đưa vào bảng điểm.
- Trong Cài đặt giao diện, chọn mức hiệu ứng của Bàn chạy. **Đầy đủ** làm trong thanh đầu trang; **Cân bằng** không làm mờ nền; **Nhẹ** hoặc **Ưu tiên hiệu năng** tắt vệt sáng. Sáng/Tối dùng cài đặt đã có của Bảng A.
- Tệp `ban-chay-python.css` giữ màu xanh dương và vàng. `ban-chay-python.js` chỉ gắn lớp giao diện theo tham số. Không sửa ngân hàng, khóa, gói đề hay luồng xuất.
- Rà trên khổ 390 px và màn rộng: Sáng/Tối, đóng/mở Cài đặt, chọn từng mức và kiểm hợp lệ phần chấm trên một đề mẫu đã được phép dùng. Bản thử dùng cùng dữ liệu lưu cục bộ với link thường.

### Ba mức hiển thị (v2)

- **Nhẹ:** nền đặc và tĩnh, không blur hoặc tia sáng.
- **Cân bằng:** có ánh màu theo bảng, không blur.
- **Đầy đủ:** nền chuyển sắc hai tông, viền kính có chiều sâu, blur giới hạn ở thanh trên.

Chỉ áp dụng trong bản thử; nội dung đề, bản in và chức năng vẫn giữ nguyên.

### Nhánh thử Bàn Chung #1

- Khi bật **Ưu tiên hiệu năng**, chỉ nút **Nhẹ** sáng và dòng **Đang chạy: Nhẹ** giải thích lý do. Các nút khác vẫn cho chọn mức dùng sau; dòng bên dưới báo mức đã lưu.
- Tắt ưu tiên thì mức đã lưu có hiệu lực ngay. Tải lại trang giữ cả tùy chọn ưu tiên và mức đã lưu.
- Xem trên nhánh này: từ thư mục gốc chạy `python3 -m http.server 8000`, mở [Bảng A bản thử cục bộ](http://localhost:8000/tht-a/?giao-dien=python&v=3). Dùng hồ sơ trình duyệt sạch để không đụng dữ liệu đang làm. Chưa cập nhật GitHub Pages.
