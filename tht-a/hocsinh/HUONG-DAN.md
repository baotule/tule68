# Phòng làm bài Bảng A

- **Online:** mở [đường tắt /hs/](https://baotule.github.io/tule68/tht-a/hs/). Nhập mã phòng, họ tên và lớp. Mã cố định đề mẫu 03/12: **Y6CH-95KU** (Vào thi, 60 phút).
- **Ngoại tuyến:** giải nén cả gói, mở `hocsinh/index.html` bằng Chrome hoặc Edge. Chọn đề luyện mẫu hoặc **Mở tệp đề** rồi chọn tệp JSON đề học sinh. Khi mở tệp, nhập mã đề hoặc mã phiên thầy cung cấp.
- **Phát đề:** ở **Xem đề → Phát đề cho học sinh**, tạo mã/QR cho đề gốc hoặc tải tệp đề học sinh. Mã ngắn tái tạo cấu hình xác định của ngân hàng, không chứa lời giải hoặc bộ test. Nếu câu bị đổi, đề nhập/tùy chỉnh hoặc cần một giờ mở chung, dùng tệp JSON. Khi đổi ngân hàng, chạy `node tht-a/hocsinh/build-room-index.cjs` và kiểm thử các mã được phát lại. Cơ chế phát đề qua máy chủ (Mức 2) chưa bật.
- **Gõ và lưu:** Luyện tập và đề tệp đều hỏi họ tên, lớp; mã học sinh là tùy chọn. Enter tự giữ lề, Tab/Shift+Tab thụt vào/lùi lề, Esc rồi Tab để rời ô mã. Có nút cảm ứng, kích cỡ chữ và dòng/cột. Khi chốt hoặc hết giờ, tải tệp bài làm JSON để nộp. Họ tên và lớp chỉ lưu cục bộ và có trong tệp chính học sinh tải; không gửi qua Drive.
- **Chấm:** mở đề tương ứng, vào **Chấm bài → Chấm bài Phòng làm bài**, nạp các tệp JSON. Mã đề, phiên, tên và thứ tự tệp phải khớp. Có thể nạp ảnh từng phần QR bằng Chọn ảnh QR/Chụp QR (ảnh rõ, đủ góc, chụp thẳng; tệp JSON luôn là dự phòng). Xuất CSV hoặc in/Lưu PDF trước khi đóng tab.
- Mã phòng không phải mật khẩu và đồng hồ trên máy học sinh không phải chứng nhận giờ thi. Không đưa bí mật vào đề công khai.

Tạo ZIP: `python3 tht-a/hocsinh/pack.py Phong-lam-bai-Bang-A.zip`.
[Bản hướng dẫn chi tiết PDF](../huong-dan/Huong-dan-Phong-lam-bai-Bang-A.pdf) · [Bản in nhanh A4](../huong-dan/Huong-dan-nhanh-hoc-sinh.pdf).
