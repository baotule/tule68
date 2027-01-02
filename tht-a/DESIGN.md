# Bảng A · Sổ thiết kế
## Phòng học sinh
Giữ Be Vietnam Pro, Lexend và hai logo nguyên bản. Dưới 900 px, chọn Đề bài, Viết mã hoặc Kết quả. Từ 900 px, đọc bên trái và viết, chạy bên phải. Thanh công cụ cuộn riêng. Chỉ chạy trong iframe cô lập. Dữ liệu tự nhập chỉ ở bộ nhớ của bài.

## Mã phòng
Mã 8 ký tự vẫn dùng thuật toán v1. V2 dùng BigInt, từ bit cao là dấu 2, chuỗi mã đề mở rộng nếu cần (6 bit mỗi ký tự), mã đề 10 bit (1000–1023 chỉ độ dài chuỗi), phút Unix 27 bit nếu hẹn giờ, cờ hẹn, cờ thi, số phút trừ một 8 bit, cấp 2 bit, chỉ số bài 11 bit theo thứ tự và số bài 3 bit. Cấp 3 dành riêng cho mẫu cố định 0312. Viết Base31 tối thiểu 10 chữ số rồi thêm một ký tự kiểm tra lỗi nhập, tách nhóm bốn. Với mã đề ba chữ số, 1–6 bài lần lượt dài 11/11/13/16/18/20 ký tự, có hẹn giờ là 14/17/19/21/23/26. Mã đề dài có thể vượt 26. ID phiên luôn trong 64 ký tự. Bảng room-ids chỉ nối cuối. Chạy node hocsinh/build-room-index.cjs rồi node hocsinh/test-v2.cjs sau khi cập nhật ngân hàng.
## Thử lại
Từ thư mục gốc kho, chạy máy chủ tĩnh cục bộ ở cổng 8145. Chạy node tht-a/hocsinh/test-flow.cjs với BROWSER_PATH trỏ tới Chromium. Bài thử chỉ dùng hồ sơ mới và chế độ xem thử.

## Motion UI 4.0 · giao diện gốc
Đã gỡ toàn bộ chủ đề màu, bộ chọn và bảng chọn chủ đề màu ở trang giáo viên và trang học sinh. Giao diện dùng bảng màu gốc trước PR #36. Chế độ Tự động/Sáng/Tối giữ như trước, mặc định Tự động theo hệ thống. Bốn nền có từ trước PR #36 (Bảng mạch, Vở ô li, Bản thiết kế, Điểm ảnh) vẫn giữ nguyên.
Khi mở trang, xóa khóa cũ tht-a:palette-v1 trong bộ nhớ cục bộ; không đổi chế độ Sáng/Tối hay dữ liệu bài thi. Giữ bảy chuyển động Motion UI 4, chuyển màn có hướng và công tắc Giảm chuyển động ở cuối bảng cài đặt giao diện.
Sử dụng Be Vietnam Pro 14–16 px, Lexend 20–48 px. Khoảng cách 4, 8, 12, 16, 24 px. Bo mặc định 10, 14, 20 px và bóng sh1–sh3 gốc. Icon SVG khung 24, nét bo tròn 1,8–2. Không đổi màu logo, nhân vật hoặc bản in. Không dùng hiệu ứng làm mờ nền hay thư viện mới.

### Tương phản màu sRGB tính trên nền thẻ
| Giao diện | Chế độ | Nền, thẻ, chữ, phụ, chính (hex) | Chữ | Phụ | Chính |
|---|---|---|---:|---:|---:|
| Giao diện gốc | Sáng | f2f5fb ffffff 16244a 5a6989 1d4aa8 | 15.16 | 5.50 | 8.09 |
| Giao diện gốc | Tối | 0f1729 17223a e8eef9 93a2c2 6ea0f5 | 13.59 | 6.17 | 6.04 |

Các cặp chữ trên thẻ đạt 4,5:1, màu chính trên thẻ đạt 3:1 cho focus. Đây là phép tính trên token, chưa chứng nhận toàn bộ giao diện. Vùng chạm mục tiêu 46 px. Focus có viền, vô hiệu dùng disabled.

### Bảy chuyển động
1. Mười chấm báo trạng thái Python.
2. Đường SVG và mốc từng test nhận kết quả qua iframe hoặc hàm gọi lại của bộ chấm. Điểm đầu biểu thị 0. Sau k trên n lượt, đường đi đến mốc k/n, kể cả 1/1. Lớp đông rút gọn số mốc hiển thị nhưng luôn giữ mốc vừa xong và mốc cuối.
3. Phiếu xác nhận và phiếu điểm trượt từ khe.
4. Giữ 900 ms, thả sớm hủy, hoặc xác nhận hai bước.
5. Lớp màu vào và ra theo cạnh gần con trỏ.
6. Hai vòng Subtest cùng cột vạch chéo theo điểm trung bình trong từng phòng.
7. Menu vòng ở màn chiếu và Đáp án. Chỉ bên Đáp án có mã mẫu và chạy ví dụ đầu của bài 1.

| Nhóm kiểm kê | Bộ chọn dùng chung |
|---|---|
| Sảnh và tác giả | .tile, .w-hero-box, .w-author-card, .w-quote |
| Cấp thi, danh mục, chip, phân đoạn | button, .level-opt, .cat-pill, .chip, .seg-btn |
| Bài, ngân hàng, lịch sử | .card, .panel, .prob-card, .exam-card, .history-item |
| Điểm và kết quả | tr, summary, .case, .badge |

Dùng sự kiện ủy quyền cho phần tử tạo sau. Vào 320 ms, ra 190 ms, lệch 40 ms, spring xấp xỉ bằng cubic-bezier. Giảm chuyển động qua hệ điều hành hoặc công tắc lưu cục bộ. Màn tới đi từ phải, màn trước từ trái. Dịch 7,5% chiều rộng cửa sổ, tối đa 44 px. Chỉ giới hạn phần tràn ngang của khung cha trong lúc chuyển, kể cả khi bấm liên tiếp. Không dùng thư viện mới. Ý tưởng phản hồi mềm và hệ token từ bản hướng dẫn thầy cung cấp về Emil và DESIGN.md. Chưa kiểm độc lập các kho tham khảo.

## Hội thi · bản nháp
Tạo kỳ thi trong Phát đề cho học sinh. Chọn Vào thi, nhập giờ Việt Nam, tên và các khối/lớp. Phòng quyết định đề và giờ, bộ lọc lớp chỉ áp dụng khi tổng hợp. Chấm và duyệt trên máy giáo viên. Tên, lớp, mã đề, mã phòng và giờ mở được sao lưu riêng trong hoi-thi-v1.json. Khi chuyển máy, nhập cả tệp kỳ thi và tệp sổ điểm. Giữ nguyên định dạng sổ cũ. Không chuyển trạng thái duyệt, hãy tổng hợp và duyệt lại. Mỗi lần đổi quy tắc phải tổng hợp và duyệt lại. Cùng điểm cùng giải, thứ tự 1, 1, 3 khi hai em đứng đầu bằng điểm.

QR dùng BA1, mã kiểm tra toàn bài, số phần, tổng phần, dữ liệu gzip dạng Base64 và mã kiểm tra phần. Một phần tối đa 2.025 byte nén. Quá 16 phần dùng JSON. Mã kiểm tra phát hiện lỗi truyền, không xác thực danh tính. Chỉ giáo viên xem QR vì dữ liệu chứa tên và bài làm. Nếu không có BarcodeDetector hoặc không tìm thấy BA1, dùng bộ đọc QR JavaScript nội bộ (byte mode, mức L, phiên bản 4–40 của chính hệ thống). Ảnh cần rõ, tương phản tốt và chụp gần thẳng; ảnh nghiêng phối cảnh mạnh, thiếu góc hoặc nhòe có thể không đọc được. Không gửi ảnh ra mạng; khi không đọc được dùng tệp JSON. Dùng lại qrcode-generator của Kazuhiko Arase, MIT, kèm giấy phép trong ZIP.
### Vòng kiểm tra bổ sung ở 360 × 740
Chromium, hồ sơ trống, test-access.cjs đọc màu chữ và nền đặc từ getComputedStyle theo các bảng màu cũ (kết quả lịch sử trước khi gỡ chủ đề màu), Sáng và Tối. Chỉ tính khi truy được nền đặc, không suy ra màu từ gradient hay ảnh.

| Màn | Số phép đo | Tương phản thấp nhất |
|---|---:|---:|
| Sảnh giáo viên | 42 | 6,22 |
| Soạn đề | 98 | 6,22 |
| Sảnh học sinh | 70 | 6,04 |
| Viết mã | 112 | 5,13 |
| Kết quả | 98 | 5,50 |

Nâng vùng chạm thanh trên từ 36 lên 46 px. Các nút, liên kết, trường văn bản, select và summary hiển thị được đo ở năm màn đều ít nhất 46 × 46. Chưa tính file input ẩn, checkbox, radio hoặc mọi hộp thoại. Kiểm phím mũi tên đổi tab, Escape rồi Tab rời trình soạn, giảm chuyển động hệ thống, công tắc và giữ phím chốt. Chạy Python, thấy kết quả ở tốc độ CPU giả lập 4× chậm hơn. Không suy ra tốc độ khung hình hay kết quả trên máy thật.

## Kiểm tra sau khi gỡ chủ đề màu (02/01/2027)
Chromium và WebKit, 390 và 1440 px, Sáng và Tối: mỗi trình duyệt kiểm 36 lượt màn hình và 810 lượt nút, không có chữ tràn nút, không có nút dưới 46 px, không lỗi console. Các màu giao diện khớp bản trước PR #36. Giảm chuyển động theo hệ thống và theo công tắc đều tắt chuyển động. Trên điện thoại, ô chọn bài cần chấm xuống dòng để hiện đủ tên; nút chèn ký tự của học sinh tự rộng theo nhãn.
