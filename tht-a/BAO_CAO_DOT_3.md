# Bảng A bản phát triển · Giao diện đợt 3

**Phạm vi:** chỉ thư mục `tht-a/` của `baotule/tule68`. Không sửa bản chuẩn `lebaotu/tule68`, ngân hàng đề, mã băm PIN hay cấu hình đồng bộ. Ảnh dùng đề công khai hoặc dữ liệu thử.

## Các điểm đã sửa

| Trước | Sau |
|---|---|
| Nút Hướng dẫn của giáo viên bị rời icon do SVG định vị tuyệt đối theo sai phần tử. | SVG có khung riêng và căn giữa. Thứ tự ở hai trang: Hướng dẫn, VI/EN, Giao diện, Khóa (giáo viên) hoặc Quay lại (học sinh). |
| Cụm nút có thể xuống hàng hoặc chen vào tên trường ở 390 px. | Logo thu còn 44 px, nút tròn 36 px, cách nhau 6 px. Thanh trên giữ cùng hàng với tên trường hai dòng. |
| Thanh trên có dải nền trắng/đặc khác phần thân. | Dùng chung họa tiết và bảng màu của trang; khi cuộn có đường kẻ mảnh, không làm mờ nền. |
| Chỉ có nền ô li, đổi giao diện phải bấm lần lượt. | Nút Giao diện mở bảng chọn Bảng mạch (mặc định), Vở ô li, Bản thiết kế, Điểm ảnh; chọn trực tiếp Tự động/Sáng/Tối. Cùng lựa chọn trên hai trang trong trình duyệt. Bản in/PDF vẫn nền trắng. |
| Trình soạn giáo viên không tô màu; trình học sinh khó phân biệt loại mã. | Tô riêng từ khóa, hàm có sẵn, hàm tự viết, chuỗi, số, dấu và chú thích. Giữ textarea thật, lề, Tab/Shift+Tab, phím cảm ứng, cuộn, con trỏ và số dòng. |
| Kết quả khó đối chiếu; lỗi Python chỉ hiện nhật ký thô. | Có dấu tích SVG, hai cột mong đợi/thực tế, gợi ý tiếng Việt trỏ đến dòng của bài làm, không lấy số dòng của trình chạy. |
| Cách nhập thông tin khác nhau; nút mở đề dài. | Họ tên và lớp cho luyện tập, mã phòng và đề tệp; mã học sinh tùy chọn ở màn xác nhận. Không gửi thông tin đi. Nút “Mở đề mẫu” và “Mở tệp đề” gọn một dòng ở 390 px; đường dẫn cũ vẫn dùng được. |

## Kiểm thử

- **Node:** 41 kiểm thử về sinh đề, nhập đề, đồng bộ, phòng làm bài, mã ngắn, soạn và tô mã.
- **Ngân hàng:** `python3 scripts/validate_bank.py` chạy 24.000 test/ví dụ, đối chiếu 2.677 test được sinh, 0 lỗi chạy và 0 lệch JS/Python.
- **Luồng giáo viên:** mở và hủy PIN bằng mã thử; soạn, xem đề, hướng dẫn chấm, nhập/sửa/đổi mã JSON, lịch sử, Word/PDF/in, đồng bộ với kết nối giả. Phát đề bằng mã ngắn, QR và màn chiếu. Chấm Python thật theo đợt, loại bài không khớp, xuất CSV.
- **Luồng học sinh:** nhập mã hợp lệ/không hợp lệ, mở đề qua `/hs/` và `/student/`, điền thông tin, luyện, đề JSON, vào thi, chạy đúng/chưa đúng/lỗi/TLE, lưu nháp, hết giờ, chốt và tải JSON. Gói ngoại tuyến giải nén chạy Python mà không gửi yêu cầu ra mạng.
- **Bố cục:** kiểm thử Chromium và WebKit ở 390, 768, 1280 px, bốn nền và hai chế độ màu. Đối chiếu tâm SVG/tâm nút, rộng trang, đồng bộ cuộn số dòng, tương phản các màu mã tối thiểu 4,5:1 và chế độ giảm chuyển động. WebKit chạy giả lập kích thước/cảm ứng, không thay cho kiểm thử trên iPhone hoặc iPad thật.
- Tệp hướng dẫn có sẵn vẫn mở từ nút quyển sách. Nếu gặp chữ “Mở tệp hoặc link cũ” trong bản Word/PDF đợt 2, nút đó nay tên **Mở tệp đề**.

## Ảnh đối chiếu

- [Thanh trên · Sáng](docs/dot-3/thanh-tren-light.webp) · [Thanh trên · Tối](docs/dot-3/thanh-tren-dark.webp)
- [Bốn chủ đề ở 390 px · Sáng](docs/dot-3/bon-nen-light.webp) · [Bốn chủ đề ở 390 px · Tối](docs/dot-3/bon-nen-dark.webp)
- [Trình soạn và các kết quả Đúng / Chưa đúng / Lỗi](docs/dot-3/ket-qua-python.webp)
