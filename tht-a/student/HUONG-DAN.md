# Phòng làm bài Bảng A (bản thử)

1. **Offline:** giải nén toàn bộ gói, mở `student/index.html` bằng Chrome hoặc Edge. Mở đề luyện mẫu hoặc dùng **Mở tệp đề JSON** để chọn đề giáo viên phát. Không cần mạng. Tệp bản nháp nằm trong trình duyệt trên máy đang dùng; không chuyển máy giữa buổi. Hết giờ hoặc chốt sớm, tải tệp `.json` để giáo viên thu; có thể tải riêng bài đang soạn dưới dạng `.py` trước khi chốt.
2. **Online:** giáo viên mở Bảng A → Xem đề → **Phát đề cho học sinh**. Chọn chế độ và giờ mở nếu vào thi, sau đó tạo link và tự gửi cho học sinh. Đề quá dài để gửi link có thể dùng tệp JSON và link trang Phòng làm bài. Cả hai bản chỉ chạy ví dụ công khai và chỉ lưu bài trên máy học sinh. Bản này **chưa gửi Drive, chưa có bảng điểm online**.
3. **Đồng hồ:** nếu đặt giờ mở, cả lớp kết thúc sau số phút đã đặt (theo đồng hồ của thiết bị); nếu không đặt giờ mở khi phát offline, tính từ lúc học sinh bấm bắt đầu. Tải lại trang với cùng đề và trình duyệt không đặt lại đồng hồ. Hết giờ thì khóa soạn và chuyển sang màn tải bài, không cố đóng tab. Không dùng đồng hồ máy học sinh để làm trọng tài cuộc thi chính thức; cần máy chủ kiểm soát giờ nhận bài và giáo viên thu bản nộp. Trình duyệt không chạy khi tắt máy; nội dung cuối đã được lưu nếu trình duyệt cho phép.
4. Không đưa bí mật vào link/tệp đề: đề phát nằm trong dữ liệu công khai. Nút **Phát đề** chỉ lấy nội dung và ví dụ, không lấy test chấm cuối hay lời giải. Nhập mã học sinh, không nhập họ tên. Tệp bài xuất đánh dấu thời gian phía máy học sinh; không phải chứng nhận điểm hoặc giờ nộp chính thức.

Tạo ZIP từ repo: `python3 tht-a/student/pack.py Phong-lam-bai-Bang-A.zip`.

**Giao diện dùng chung:** Màu, nền và tiêu đề nằm ở `tht-a/css/theme.css`; lựa chọn và danh sách chế độ nằm ở `tht-a/js/theme.js`. Hai trang online cùng địa chỉ web dùng chung lựa chọn trên trình duyệt; bản mở từ tệp chỉ tùy cách trình duyệt lưu cài đặt cho từng tệp.
