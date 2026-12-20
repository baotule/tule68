# M1 Toán–Logic trên giấy · Lô 02

## Phạm vi để D rà độc lập

Bản nền `df113663` có 330 bản ghi gốc và 100 bản ghi lô 01. Hàm `ready()` chọn được 399 câu. Lô 02 bổ sung 300 mã mới theo [ma trận](MA_TRAN.md) và đưa đúng một mã cũ trở lại trạng thái sẵn sàng. Kho chuẩn có **730 bản ghi, 700 câu chọn được**. Ba mươi mục còn lại vẫn giữ nguyên để đối chiếu. Không sửa tệp dữ liệu gốc, bộ sinh, hàm chọn câu, xác thực, mã đề hoặc kho lịch sử.

Đây là các câu tiếng Việt tự soạn, dùng các dạng bài sẵn có. Dữ kiện hình học, vị trí và bảng số đều có trong văn bản. Có thể phác họa trên giấy, không cần tệp hình hoặc màu mực riêng. Mức độ là dự kiến cho học sinh tiểu học. Chưa đo thời gian làm bài trên lớp.

## Sửa từng câu

1. Từ mã, mở tệp hai chữ số tương ứng trong thư mục này. Tìm toàn bộ mã, ví dụ `M1-L02-14-055`. Trường `coChe` ghi ý chính để rà các bài gần nhau, không đưa vào đề. Phần II trên giấy vẫn lưu bằng giá trị `III` theo quy ước của ứng dụng.
2. Sửa đồng bộ `deBai`, `phuongAn`, `dapAn` và `loiGiai`. Với trắc nghiệm, khóa đáp án trỏ tới một trong bốn giá trị khác nhau. Diễn giải bằng nội dung phương án vì M1 đảo vị trí khi ra đề. Với trả lời ngắn, `phuongAn` là đối tượng rỗng.
3. Khi đổi dữ kiện, đối chiếu lại phép kiểm của mã trong [answers.py](answers.py). Các phép tính, liệt kê và mô phỏng ở đó và trong [models.py](models.py) không nhập văn bản lời giải hoặc khóa trả lời. [check.py](check.py) mới lấy đáp án đã soạn để so với kết quả tính. Hàm `one` kiểm tập kết quả chỉ có một phần tử, kể cả khi có nhiều cách điền. Phép kiểm số không thay cho việc đọc điều kiện và từng bước lập luận.
4. Dựng lại tệp phân phối rồi chạy các lệnh dưới đây. Không biên tập trực tiếp `data/lo02.js`.

## Phục hồi và nâng cấp

[sua.json](sua.json) ghi rõ điều chỉnh V2-05-01 để làm sáng nghĩa đề. Chỉ cho thêm bi. Xét riêng từng màu, cả ba bạn phải có số bi bằng nhau. Duyệt 216 bộ đích từ 0 đến 5 cho từng màu. Đích vượt 5 có thể giảm về 5 mà vẫn đáp ứng lượng ban đầu. Đích ít nhất là (5, 4, 4). An nhận (3, 1, 0), Bình nhận (0, 3, 2), Cường nhận (2, 0, 3) theo thứ tự đỏ, vàng, xanh. Tổng 14 viên. Bản sửa giữ ID, nguồn, chuyên đề và mức cũ.

- Trên kho đóng gói, ứng dụng tạo bản sao đã phục hồi trước khi nối hai lô. Không thay đổi đối tượng gốc.
- Khi mở kho lưu cũ, giao dịch IndexedDB đọc các dấu đã xét và dữ liệu trong cùng kho `kho`. Chỉ sửa V2-05-01 khi mọi trường khớp với bản gốc. Không thêm lại mã đã xóa. Nếu lô 01 chỉ còn một phần thì giữ nguyên phần còn lại. Dữ liệu trùng mã hoặc trùng đề sau khi chuẩn hóa khoảng trắng được bỏ qua khi thêm.
- Phiên bản trước không lưu xuất xứ kho. Quy ước bảo thủ là chỉ tự nâng cấp kho cũ có đủ 330 mã gốc và còn đường dẫn ảnh gốc. Bản JSON xuất bằng M1 đã nhúng ảnh. Kho thiếu mã gốc hoặc đã chuyển toàn bộ ảnh sang dạng nhúng được giữ nguyên. Bản nhập cũ được tạo thủ công giống hệt kho chuẩn không thể phân biệt tuyệt đối. Khi lưu sửa, xóa hoặc nhập từ giao diện mới, ghi dấu đã xét cả hai lô trong cùng giao dịch để tôn trọng lựa chọn đó khi mở lại.
- Tổng ở màn chào phản ánh kho đóng gói. Kho người dùng có thể có số câu chọn được khác. Bộ kiểm lấy trực tiếp kết quả `ready(bank,{})` của kho đang mở.

## Rà trùng và lời giải

Bộ dựng đối chiếu văn bản với toàn bộ 430 bản ghi cũ, bản phục hồi và các câu vừa dựng. Tùy chọn `--pairs` lấy 399 câu cũ qua chính `ready()`, so 119.700 cặp cũ–mới và 44.850 cặp mới–mới. Điểm gợi ý xét cụm hai từ sau khi che số, dạng bài, quan hệ trong đề, các thao tác và dạng phép tính trong lời giải. Công cụ in các cặp gần để đọc lại. Đây là cách ưu tiên rà soát, không chứng minh mọi cách giải đều khác nhau.

Đã thay các bản nháp gần nhau. Ví dụ, 05-022 phải suy ngược độ dài tháng trước khi đếm Chủ nhật, 06-019 tìm lỗi bằng giao của hàng và cột, 14-040 lật khối 2 × 2 với cận chẵn lẻ từng hàng, 14-055 tìm vị trí ô trống bằng cách tô ba màu. Khi đọc lại, lưu ý các cặp cùng ngôn ngữ nhưng khác mục tiêu sau đây.

| Mã | Điểm cần phân biệt |
|---|---|
|06-033 và V2-05-20|Tổng toàn bảng từ ba hàng đã biết để bù cột, so với suy tổng chung chưa biết từ nhiều ô khuyết.|
|06-044 và 06-050|Đếm các hàng có thể mở rộng thành bảng đầy đủ, so với tính tổng bốn góc cố định bằng cột.|
|10-026 và 10-032|Tránh một ô bắt buộc hai bước đầu cùng chiều, so với ghé đúng một trong hai ô và tách nhánh.|
|14-026 và 14-041|Thắng theo tính chẵn lẻ của số sỏi cá nhân, so với ô cấm ở giữa làm mất nước đáp.|
|14-003 và 14-013|Gom ba nhóm đến khi không đủ nhóm và xét số dư, so với đếm số nhát cắt cần để đạt số mảnh đã cho.|

## Chạy từ gốc kho

Dùng Python 3, Node, Pillow, Playwright, PyMuPDF, phông DejaVu Sans và Chromium như bộ thử lô 01. Dùng Python ở chế độ bình thường để các lệnh `assert` có hiệu lực. Lệnh đầu dựng lại ngân hàng. Các lệnh sau kiểm bản dựng và hồi quy. Thay đường dẫn Chromium nếu máy khác.

```sh
python scripts/build_m1_lo02.py
python scripts/build_m1_lo02.py --check
python tht-m1/nguon/lo02/check.py
python tht-m1/nguon/lo02/check.py --pairs
python tht-m1/nguon/lo02/check.py --focus 04-027 04-029 06-013 06-016 06-038 10-023 14-026 14-042 11-004 11-006 05-019 05-006 08-015
node tht-m1/test-lo02.cjs
python scripts/build_m1_lo01.py --check
python tht-m1/nguon/lo01/check07-source.py
python tht-m1/nguon/lo01/check13.py
python tht-m1/nguon/lo01/check15.py
node tht-m1/test-lo01.cjs
node tht-m1/test-exam.cjs
node tht-m1/test-sync.cjs
node tht-m1/test-generators.cjs
export M1_CHROMIUM=/usr/bin/chromium
python scripts/test_m1_lo01.py
python scripts/test_m1_lo02.py
python scripts/test_m1_quick.py
python scripts/test_m1_unit.py
```

## Kết quả chạy trong checkout

- Bộ dựng và kiểm đã chạy với Python 3.12. Đủ 300 mã, đáp án tính lại khớp 300/300. Đã chạy rà 164.550 cặp và đọc lại các trường hợp gần. Không có câu trùng nguyên đề sau chuẩn hóa.
- Node kiểm 399 câu cũ và 700 câu của kho mới qua `ready()`. Với riêng lô 02, chọn trọn từng nhóm chuyên đề và mức qua ba mã đề, tổng 63 tổ hợp, kiểm số lượng, giá trị đáp án và tập phương án sau đảo. Lô 01 giữ bộ kiểm độc lập 100 câu cùng mốc 399/430 khi chỉ nạp hai tệp cũ. Hồi quy trình duyệt lô 01 cập nhật ba kỳ vọng tổng cho trang đã có lô 02.
- Hồi quy chọn đề đạt 45 đề, đồng bộ đạt 8 ca mô phỏng, bộ sinh đạt 27.000 trường hợp. Chromium cục bộ chỉ dùng cấu hình thử có sẵn ở 390 và 1280 px. Đã chạy lô 01, lô 02, Soạn đề nhanh và bộ kiểm chức năng cũ. Đã kiểm kho chuẩn, kho đã sửa V2-05-01, đã xóa bản gốc, thiếu một câu lô 01, kho cá nhân và kho xuất đã nhúng ảnh. Đã mở đề lịch sử chứa nguyên văn bản cũ và kiểm bản lưu sau nâng cấp.
- Riêng lô 02 đã bấm tạo ba đề nhanh 12 + 8 câu theo 04, 06, 14 ở mỗi chiều rộng rồi vào lại và mở từng đề, đối chiếu cả hai phần. Với đề chuyên đề 14, bấm In có chặn hộp thoại, kết xuất bản in bằng Chromium và đối chiếu đoạn đầu của từng câu mới. Ở hướng dẫn chấm, kiểm khối nội dung trong trang, đọc lời giải trong XML của DOCX, mở PDF đã tải để đối chiếu số trang và kiểm ảnh từng trang.
- Chưa in máy thật, chưa mở bằng Microsoft Word trên máy thật, chưa rà bằng mắt toàn bộ các trang PDF, chưa thử Drive thật hoặc thiết bị di động thật. Đề nghị D đọc độc lập độ rõ và độ khó trước khi quyết định tích hợp.

## Kiểm lại sau góp ý của D trên PR 44

Đối chiếu với `9cf231a` cho thấy 13 câu thay cách giải và 9 câu chỉ sửa cách diễn đạt. Cả 300 mã vẫn giữ nguyên chuyên đề, dạng bài, mức và phần. [Ma trận](MA_TRAN.md) nêu cách giải mới theo mã.

- Đã dựng lại, chạy `--check`, tính lại 300/300 kết quả và duyệt lại V2-05-01. Với 06-016, duyệt các hoán vị của sáu số. Với 14-026, xét mọi lựa chọn của Bình. Với 14-042, thử đủ tám thứ tự lấy trái hoặc phải. Bài 11-004 dùng đồ thị để kiểm số miền độc lập với cách cắt giấy trong lời giải dành cho học sinh.
- Đã chạy `--focus` cho đủ 13 mã. Trong 164.550 cặp được tính có 5.187 cặp với kho cũ, 78 cặp nội bộ nhóm thay và 3.731 cặp với 287 câu khác của lô 02. Đã đọc lại các trường hợp gần. Ví dụ 06-013 và 06-016 cùng dùng tháp nhưng một bài kẹp số giữa hai giới hạn, bài kia loại tầng và chứng minh cả hai vị trí khả dĩ. Câu 10-023 xét tất cả ô có thể qua ở bước hai khi quay về điểm đầu. Câu cũ V2-15-16 có điểm trung gian ấn định và chỉ được đi theo hai hướng.
- Đã chạy lại `test-lo01.cjs`, `test-lo02.cjs`, `test-exam.cjs`, `test-sync.cjs`, `test_m1_quick.py` và `test_m1_lo02.py`. Kết quả vẫn là 700 câu chọn được, 63 tổ hợp lô 02, 45 đề hồi quy, 8 ca đồng bộ mô phỏng đều đạt. Trên Chromium đã bấm soạn nhanh nhóm 06 Cơ bản 15 + 10 câu, kiểm nội dung, đáp án sau đảo và hướng dẫn chấm của 06-013 (4) và 06-016 (2). Đã chạy lại các ca kho, lịch sử, in, Word và PDF của bộ lô 02 cùng kiểm nhanh ở 390 và 1280 px. Những kiểm khác ở mục trước là kết quả của lần dựng ban đầu.

## Hai điểm chốt sau bản 1760d19

- **05-014** yêu cầu đọc hướng kim trong ảnh theo mặt số thông thường, bỏ qua chữ số phản chiếu. Duyệt 720 thời điểm cách nhau một phút trong 12 giờ, phản chiếu cả hai kim qua trục 12–6. Chỉ 4 giờ đúng cho ảnh 8 giờ đúng. Giữ nguyên phương án và đáp án.
- **14-021** giữ phần trắc nghiệm, mức Khá và dạng trò chơi lấy sỏi. An loại một viên, Bình chọn hai viên kề nhau sau khi dồn hàng. An cần bảo đảm tổng hai viên còn lại đạt ít nhất 9. Duyệt 5 cách bỏ × 3 cách đáp cho thấy nếu bỏ lần lượt 3, 8, 1, 7, 4 thì điểm thấp nhất An nhận được lần lượt là 9, 4, 7, 5, 8. Chỉ bỏ viên 3 bảo đảm thắng. Cách giải xét phản ứng bất lợi nhất của Bình. M2-6 dùng cặp lượt lấy đủ 5 que, 14-012 và 14-046 lấy từ hai đầu hàng, còn 14-052 chia sẵn hai nhóm điểm.
- Đã chạy bộ dựng và `--check`, `python tht-m1/nguon/lo02/check.py`, `python tht-m1/nguon/lo02/check.py --focus 05-014 14-021` và `node tht-m1/test-lo02.cjs`. Kết quả khớp 300/300, 700/730 câu chọn được, 63 tổ hợp chọn đề và đảo đáp án đạt. Hai câu được đối chiếu với 399 câu cũ và 298 câu khác trong lô, cùng một cặp giữa hai câu. So với bản 1760d19, tệp phân phối chỉ đổi đúng hai bản ghi, giữ nguyên ma trận. Không thay giao diện và không chạy lại kiểm PDF ở lượt này.
