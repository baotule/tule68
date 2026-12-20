# D1 120 phút · Đợt 3, lô 2

Nền `b08f9cbd84ff3dd0342735d20b68976b238c0309`. [Thiết kế theo hoạt động và mức](THIET_KE_LO2.md) · [Ma trận 250 mã kèm dữ liệu, luật và ca thử](MA_TRAN_DOT3_LO2.md).

## Phân bố

Mỗi ô số là số đề và cũng là số hoạt động khác nhau trong nhóm ở mức đó. Với 16 đề, mỗi họ có 2 đề. Với 17 đề, họ đường đi có thêm cầu một chiều. Có 85 hoạt động trên 5 nhóm, mỗi hoạt động được dùng lại ở hai hoặc ba mức. Độ khó tăng theo điều kiện và dữ liệu cần nhớ.

| Nhóm | Dễ | Trung bình | Nâng cao | Ví dụ hoạt động |
|---|---:|---:|---:|---|
| Trường em xanh |17|16|17| Đưa nước tới bồn cây, phân rác, tìm điểm nước |
| Đọc và sáng chế |17|16|17| Hẹn chỗ đọc ngày 21/4, trả mô hình khoa học, dùng mục lục sách nói |
| Tết và di sản |17|17|16| Gói bánh, đổi ca kể chuyện Trung thu, làm đèn |
| Tri ân |17|17|16| Xem tư liệu trường xưa, lần theo thư cảm ơn, làm thiệp 20/11 |
| Công dân số |16|17|17| Dùng máy chung, phân dữ liệu trước khi đăng, xử lý tin nhắn lạ |
| Tổng |84|83|83|250 đề|

## Mẫu kiểm theo cách giải

Bấm cờ xanh trước mỗi ca. Các chữ số là từng lần nhấn phím riêng lẻ.

|Họ|Mã|Thao tác|Quan sát|
|---|---|---|---|
|Đường đi|H285|115622|Đến trạm (2,0), nhận phiếu, sạc rồi tới (2,2) với pin 0. Bấm 12 từ đầu thì hố chặn bước lên.|
|Hẹn giờ|H252|12236224|Vé đã hết hạn ở giờ 4, Sen không dùng được chỗ.|
|Mượn trả|H253|123535|Hoàn tác đầu tiên khôi phục hai món. Sau khi trả tiếp, lần hoàn tác thứ hai bị chặn, chỉ còn Sao.|
|Truyện rẽ nhánh|M300|1253|Chọn vật Gốc, tới cảnh 3, xác minh nguồn, kể kết ở cảnh 5. Đi theo lời đồn bằng phím 2 sẽ sang cảnh 4.|
|Phân loại|H255|22412123|Khóa sau hai lỗi, sửa, phân lại rồi báo cáo mỗi khay hai thẻ.|
|Lấy nét|H256|36315|Hộp thoại giữ mục 3, đóng hộp trả tiêu điểm về đúng mục 3.|
|Cân vật liệu|H257|52221|Đĩa phải đã có 8, lần thêm tiếp làm kẹt. Phím 1 chưa thể tăng đĩa trái.|
|Đối xứng|H258|112312231553|Lần lượt đặt ảnh ở (-2,1), (-1,2) và (-1,-2).|

Các sự kiện có ngày tham chiếu [Quyết định 1862/QĐ-TTg về ngày 21/4](https://congbaocdn.chinhphu.vn/CongBaoCP/VanBan/2021/11/34757/37451-1-2021949-9501862-qd-ttg.pdf) và [Cổng Thông tin điện tử Chính phủ về ngày 20/11](https://tphcm.chinhphu.vn/lanh-dao-tphcm-tham-chuc-mung-cac-nha-giao-nhan-ngay-20-11-101261117170341493.htm). Mọi nhân vật, thẻ, lịch, đơn vị đo và sơ đồ đều là dữ liệu mô phỏng.

## Tái tạo và kiểm tra

Chạy tại gốc kho với Python 3, fpdf2, Pillow, Liberation Serif, Poppler, PyMuPDF, Playwright và Chromium.

```sh
python scripts/d1_lo2_plan.py
python scripts/d1_lo2.py --pilot
python scripts/d1_lo2.py --build
python scripts/build_d1_120_web_index.py
python scripts/d1_lo2.py
python scripts/check_d1_lo2_files.py
python scripts/validate_d1.py
python scripts/validate_d1_120.py
python scripts/test_d1_lo2_web.py
```

- Dựng thử H251–H267 trong thư mục tạm trước khi dựng toàn lô. Kiểm lại SB3 giải nén từ ZIP giáo viên bằng trình mô phỏng Python của kho. Có 1.139 lượt kiểm theo ví dụ viết tay dùng chung theo họ, mức và hoạt động, gồm 250 ca kết thúc có kiểm dữ liệu. Đối chiếu chuỗi luật và từ khóa trong PDF trước khi chạy. Ba ca chuẩn mỗi mã dùng đường phím từ nguồn tạo. Kiểm R sau từng ca và khóa lệnh sau hoàn thành. Chưa chạy Scratch Desktop hay đánh giá thời gian làm bài với học sinh.
- Hai validator kiểm 750 đề 60 phút cùng 1.699 hình và 1.000 đề 120 phút. Dấu vân tay kiểm trùng đồ thị. Phân họ căn cứ vào thao tác và kiểu dữ liệu ở bảng trên.
- 250 PDF mới đều 2 trang A4 có 3 hình. Kiểm biên khối chữ, luật trong PDF và XML Word, số DOCX và SB3 trong ZIP học sinh. Chưa in giấy hay mở Microsoft Word trực tiếp.
- Chromium cục bộ 1280 px và 390 px, lượt di động chọn EN. Hộp PIN xuất hiện, sau đó giả lập phiên mở khóa trong bộ nhớ trang thử. Kiểm bộ lọc 5 nhóm × 3 mức. Mở trực tiếp H285 và M300. Lưu và mở lịch sử, tải Word, PDF và trọn bộ cho E250, E251, M267, H285, M300, H333 và H252–H258. Mỗi ZIP tải về có đúng một DOCX. Chưa thử PIN thật hoặc triển khai Pages.
