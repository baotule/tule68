# D1 · Lô 3 đợt 3

Nền PR #39 đã phát hành tại `8cccacf59c1e74f002d478b43981dd3755fe489d`. [Thiết kế trước khi dựng](THIET_KE_LO3.md) · [Ma trận đề và ca thử](MA_TRAN_DOT3_LO3.md) · [Các đề cũ gần nhất](DOI_CHIEU_LO3.md).

## Cấu trúc

250 đề thuộc 85 hoạt động. Mỗi hoạt động xuất hiện ở hai hoặc ba mức. Bảng dưới ghi số đề theo thứ tự Dễ / Trung bình / Nâng cao trong từng ô. Có 6–7 họ trong mỗi tổ hợp nhóm và mức, mỗi họ xuất hiện từ 1 đến 3 lần khi được dùng.

|Nhóm|Lịch|Sửa số|Theo nhịp|Quyền|Ghép|Vận chuyển|Qua đường|Cộng|
|---|---|---|---|---|---|---|---|---|
|Trường em xanh|3/3/3|3/3/3|3/3/3|3/3/3|2/2/1|2/2/2|1/1/1|17/17/16|
|Đọc và sáng chế|3/3/3|3/3/3|3/3/3|3/3/3|3/3/2|2/2/2|–|17/17/16|
|Tết và di sản|3/3/3|3/3/3|3/3/3|3/3/3|2/3/3|2/2/2|–|16/17/17|
|Tri ân quê hương|3/3/3|3/3/3|3/3/3|3/3/3|2/3/3|2/2/2|–|16/17/17|
|Công dân số|3/3/3|3/3/3|3/3/3|3/3/3|3/2/3|2/2/2|–|17/16/17|

## Kiểm nội dung và cơ chế

Đọc các dãy dưới đây từ cờ xanh, mỗi chữ số là một phím. Những đề cùng họ có thể cùng một phần quy trình. Khi duyệt, cần xét cả điều kiện thay đổi dữ liệu, quyền và cách khôi phục.

- M368 dời Đào để nhường ca cho Trúc và đặt sân khấu. H334 còn có bước ký lịch. Với 165794, Trúc đã rút, chữ ký mất hiệu lực nên chưa công bố. M133 cũ kiểm hai khoảng giờ giao nhau, E311 cũ chuyển một chỗ theo giờ.
- M369 bỏ thẻ thiếu rồi ghi bù vào cuối danh sách, sửa số âm và cộng lại từng thẻ. H335 có chốt đối soát và trả sổ. M304 cũ đọc thẻ theo khay, không sửa số trước khi cộng.
- H336 cạn nguyên liệu sau mẻ đầu. Dù nạp thêm, máy phải được bảo dưỡng mới ép tiếp. D1-E198 cũ hứng giọt nước bằng chuyển động. E285 cũ tìm đường trên lưới.
- M417 chuyển vai quản trị sau khi thu hồi liên kết. H337 thử quyền rồi mở lại liên kết bằng 132, kết quả thử cũ bị xóa. E307 cũ tìm mục bằng bàn phím.
- H338 gỡ thẻ nhiễu, ghép các bước gieo hạt. Bản in rách làm mất mảnh cuối và phải duyệt lại. E222 cũ xóa bản nháp và kiểm mảnh giữa.
- H339 chở hai kiện theo hai lượt. Chặng bị đóng lại khi đổi xe. E318 cũ chỉ điều hướng theo tọa độ.
- E345, M344 và H344 kiểm từ phía xe. E198 cũ mời một người rồi mời xe, D1-E188 cũ điều khiển người đi bộ. Ở H344, bấm 112354 thì còn người nên xe phải dừng. Bấm thêm 14 vẫn chưa được đi vì chưa quan sát lại. Sau 34 mới qua được.

Dùng từ và cặp từ để sàng lọc toàn bộ 437.500 cặp mới–cũ. Kết hợp nhóm khái niệm, đọc đối chiếu mẫu gần nhau và so cấu trúc sự kiện trên các nhân vật. So văn bản không thay thế thẩm định sư phạm từng đề. Kho 60 phút dùng đồ thị do chính hàm buildBaseProject dựng. Kho 120 phút dùng đáp án đóng trong ZIP.

## Căn cứ và phạm vi

[Luật Trật tự, an toàn giao thông đường bộ, điều 11](https://xaydungchinhsach.chinhphu.vn/toan-van-luat-trat-tu-an-toan-giao-thong-duong-bo-119240909105718285.htm) quy định nhường người đi bộ đang ở lòng đường khi đèn xanh. Mô hình chọn dừng hẳn, số người và các phím là giả định. [Cổng thông tin Đà Nẵng](https://50nam.danang.gov.vn/ky-uc-da-nang/cac-moc-lich-su-nua-the-ky-vuon-minh-cua-da-nang-40437.html) xác nhận mốc 29/3/1975. [Quyết định 1862/QĐ-TTg](https://congbaocdn.chinhphu.vn/CongBaoCP/VanBan/2021/11/34757/37451-1-2021949-9501862-qd-ttg.pdf) và [tin Chính phủ về Ngày Nhà giáo Việt Nam](https://tphcm.chinhphu.vn/lanh-dao-tphcm-tham-chuc-mung-cac-nha-giao-nhan-ngay-20-11-101261117170341493.htm) dùng cho ngày 21/4 và 20/11. Các hoạt động thủ công, lịch và tư liệu đều là mô phỏng.

## Tái kiểm

Chạy từ thư mục gốc với Python 3, fpdf2, Pillow, Liberation Serif, PyMuPDF, Poppler, scikit-learn, Playwright, Chromium và unzip. Để chạy máy ảo Node, cài scratch-vm 5.0.300 và scratch-storage 6.2.1 trong thư mục tạm rồi đặt NODE_PATH trỏ tới node_modules tại đó.

```sh
python scripts/d1_lo3_plan.py
python scripts/d1_lo3.py --pilot
python scripts/d1_lo3.py --build
python scripts/build_d1_120_web_index.py
python scripts/d1_lo3.py
node scripts/test_d1_lo3_vm.cjs
python scripts/test_d1_lo3_traffic.py
python scripts/review_d1_lo3.py
python scripts/check_d1_lo3_graphs.py
python scripts/validate_d1.py
python scripts/validate_d1_120.py
python scripts/test_d1_lo3_web.py
```

Đợt mẫu có 33 đề H334–349 và M368–384. Tệp d1_lo3_cases.py giữ kỳ vọng viết tay tách khỏi hàm tạo khối. Kiểm văn bản từng luật và từ khóa trong PDF và XML Word trước khi mô phỏng. Máy ảo Node phát sự kiện phím trực tiếp, không có bộ dựng hình. Đối chiếu bằng chương trình tự động và xem mẫu, chưa đọc thủ công cả 250 đề, chưa thử với học sinh để đo 120 phút. Chưa kiểm máy in, Microsoft Word và Scratch Desktop.

Chromium dùng máy chủ cục bộ, kiểm hộp PIN rồi giả lập phiên mở khóa. Khổ 1280 và 390 px, lượt di động dùng EN. Mẫu 60 phút D1-E01 dùng chức năng tải trọn bộ của phiên giáo viên hiện có. Mẫu 120 phút gồm E250, H333, E335, M368, M417, H334–339, H344, H416. Kiểm 15 tổ hợp lọc, xem trực tiếp, lưu và mở lịch sử, tải Word, PDF, SB3 và ZIP. Đổi năm học thành 2030-2031 để kiểm đúng DOCX trong ZIP học sinh. Không thử PIN thật hoặc triển khai Pages.

## Kết quả trên bản cuối

- 250 đáp án trong scratch-vm 5.0.300 đạt 808 ca trung gian và 250 ca hoàn thành, kèm 1.058 lần đặt lại. Cùng 1.058 ca cộng 500 lần thử sai hoặc biên trong trình mô phỏng Python, kèm 1.558 lần đặt lại. Hai bộ chạy có dùng chung kỳ vọng, không cộng gộp hai con số.
- Mô hình độc lập cho vạch qua đường đã kiểm lần lượt 18, 36 và 54 chuyển trạng thái ở E345, M344, H344. Duyệt các trạng thái có thể đến với tối đa ba người đang đi, bao gồm lần thêm người từ ba lên bốn.
- 250 PDF tĩnh đều hai trang A4. Đã kiểm vùng nội dung, số hình, văn bản và tệp khởi đầu. Kho 120 phút có 417 đề Dễ, 417 Trung bình và 416 Nâng cao. Kho 60 phút giữ 750 đề.
- Tổng tệp nguồn lấy theo cây Git ngoài .git. Đây là ước lượng cho giới hạn [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits). Chưa tạo hoặc đo sản phẩm sau khi GitHub dựng trang.

## Lần sửa 45 đề mô phỏng theo nhịp

Phần trên mô tả lần dựng đầu, trước khi D thay 45 đề. Các mã và phân bố vẫn giữ nguyên. 15 hoạt động mô phỏng có luật riêng ở 3 mức: tấm chắn máy ép; xả bể giữa hai trận mưa; cân ẩm thùng ủ; đóng tập san; pin mô hình; tỉ lệ bột giấy; đổi đơn bánh; chẩn đoán đèn yếu; ghép cánh khác màu; duyệt bản in; khôi phục lời kể; làm hoa giấy; nén ảnh; bộ đệm máy in; phân tờ có dữ liệu. Ví dụ **H342** phải xả bể sau mưa đợt một, tưới và ghi sổ; **H368** phải thu lại lá, hủy nhãn và gói lại sau khi khách đổi đơn; **H408** giữ nguyên bài sau khi bỏ bài đầu lỗi và chỉ đóng phiên sau khi lấy bản in. Không còn dùng chung chuỗi “hai mẻ, bảo dưỡng giữa mẻ” cho 45 mã.

- Chạy lại hai validator: **0 lỗi** trên 750 đề 60 phút và 1.250 đề 120 phút, 1.250/1.250 dấu vân tay đồ thị và hành vi cho kho 120 phút. Dấu vân tay chỉ kiểm khác biệt kỹ thuật, không bảo đảm mọi cặp đề khác nhau về sư phạm.
- 250 PDF lô 3 đều A4 hai trang; kiểm nội dung luật/Word, ZIP tách học sinh–giáo viên và **1.513 ca + lần đặt lại** bằng trình mô phỏng của repo. **1.013 ca + lần đặt lại** trên Scratch VM Node cho 250 đáp án. Kiểm thêm **48 ca + 48 lần đặt lại** theo kịch bản viết độc lập cho 15 đề Nâng cao đã sửa và H344, bằng `scripts/test_d1_lo3_sim_review.cjs`. Không cộng chồng số ca.
- Kiểm Chromium ở 1280 và 390px với cả hai thời lượng, gồm các bài đã sửa H342, H368, H408. Kiểm xem đề, lưu/mở lịch sử, tải Word, PDF, tệp Scratch khởi đầu và ZIP. ZIP là một DOCX đúng mã và năm học đã đổi, không có đáp án. Hộp PIN được kiểm; trạng thái đã nhập PIN được giả lập trong phiên thử cục bộ.
- Chưa đo thời gian làm với học sinh, chưa kiểm Scratch Desktop, Word trực tiếp hay in giấy. Chưa xuất bản Pages. Dùng [hướng dẫn mã nguồn](HUONG_DAN_NGUON_LO3.md) để sửa từng mã và tái tạo gói.
- Tổng cỡ cây nguồn ước tính khoảng **940,1 MB** sau sửa (cỡ cây Git trước sửa cộng chênh lệch tệp); đây không phải số đo gói Pages đã dựng.
