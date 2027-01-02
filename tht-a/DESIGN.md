# Bảng A · Sổ thiết kế
## Phòng học sinh
Giữ Be Vietnam Pro, Lexend và hai logo nguyên bản. Dưới 900 px, chọn Đề bài, Viết mã hoặc Kết quả. Từ 900 px, đọc bên trái và viết, chạy bên phải. Thanh công cụ cuộn riêng. Chỉ chạy trong iframe cô lập. Dữ liệu tự nhập chỉ ở bộ nhớ của bài.

## Mã phòng
Mã 8 ký tự vẫn dùng thuật toán v1. V2 dùng BigInt, từ bit cao là dấu 2, chuỗi mã đề mở rộng nếu cần (6 bit mỗi ký tự), mã đề 10 bit (1000–1023 chỉ độ dài chuỗi), phút Unix 27 bit nếu hẹn giờ, cờ hẹn, cờ thi, số phút trừ một 8 bit, cấp 2 bit, chỉ số bài 11 bit theo thứ tự và số bài 3 bit. Cấp 3 dành riêng cho mẫu cố định 0312. Viết Base31 tối thiểu 10 chữ số rồi thêm một ký tự kiểm tra lỗi nhập, tách nhóm bốn. Với mã đề ba chữ số, 1–6 bài lần lượt dài 11/11/13/16/18/20 ký tự, có hẹn giờ là 14/17/19/21/23/26. Mã đề dài có thể vượt 26. ID phiên luôn trong 64 ký tự. Bảng room-ids chỉ nối cuối. Chạy node hocsinh/build-room-index.cjs rồi node hocsinh/test-v2.cjs sau khi cập nhật ngân hàng.
## Thử lại
Từ thư mục gốc kho, chạy máy chủ tĩnh cục bộ ở cổng 8145. Chạy node tht-a/hocsinh/test-flow.cjs với BROWSER_PATH trỏ tới Chromium. Bài thử chỉ dùng hồ sơ mới và chế độ xem thử.

## Motion UI 4.0 · bản xem thử
Sử dụng Be Vietnam Pro 14–16 px, Lexend 20–48 px. Khoảng cách 4, 8, 12, 16, 24 px. Bo mặc định 10, 14, 20 px và bóng sh1–sh3 gốc. Icon SVG khung 24, nét bo tròn 1,8–2. Màu viền gốc dfe5f1, vàng d99a1e, xanh ngọc 0f9f7b, đỏ d4445a chỉ nhấn phụ. Nút chính dùng nền đặc đậm ở sáu chủ đề. Bảng mạch làm nền mặc định của bản gốc, dùng họa tiết đặc trưng ở chủ đề mới. Vở ô li, Bản thiết kế và Điểm ảnh giữ lựa chọn riêng. Không đổi màu logo, nhân vật hoặc bản in.

### Tương phản màu sRGB tính trên nền thẻ
| Chủ đề | Chế độ | Nền, thẻ, chữ, phụ, chính (hex) | Chữ | Phụ | Chính |
|---|---|---|---:|---:|---:|
| Giao diện gốc | Sáng | f2f5fb ffffff 16244a 5a6989 1d4aa8 | 15.16 | 5.50 | 8.09 |
| Giao diện gốc | Tối | 0f1729 17223a e8eef9 93a2c2 6ea0f5 | 13.59 | 6.17 | 6.04 |
| Bình minh | Sáng | fff8ee fffdf8 3b281c 6e5344 a3410e | 13.71 | 6.92 | 6.22 |
| Bình minh | Tối | 231911 35261e fff3df e3c3a8 ffb075 | 13.22 | 8.73 | 8.10 |
| Rừng tre | Sáng | f1f6e8 fcfdf5 1e3324 465e49 2d652d | 13.19 | 6.93 | 6.81 |
| Rừng tre | Tối | 101f16 1e3324 efffea b9d5b4 9ae08b | 12.97 | 8.52 | 8.63 |
| Biển xanh | Sáng | ecf7f8 f8fefe 123442 3f5f6a 096775 | 12.91 | 6.74 | 6.42 |
| Biển xanh | Tối | 09232d 123442 e4fbff acd4dc 74deed | 12.25 | 8.28 | 8.41 |
| Giấy kẻ ô học trò | Sáng | fbf8ee fffef8 263657 4d5872 31528a | 11.89 | 7.03 | 7.69 |
| Giấy kẻ ô học trò | Tối | 171f33 263657 fffef8 c4d3ec 99c9ff | 11.89 | 7.94 | 6.95 |
| Bảng đen phấn trắng | Sáng | f3f5ef ffffff 1f332d 465b53 254f43 | 13.38 | 7.29 | 9.22 |
| Bảng đen phấn trắng | Tối | 102923 193d33 f3fff4 c0dbce 97eac8 | 11.63 | 8.12 | 8.49 |
| Ngân hà dịu mắt | Sáng | f3f2fb fdfcff 2c2b50 555475 4d458f | 13.10 | 7.06 | 8.01 |
| Ngân hà dịu mắt | Tối | 191833 2c2b50 f5f3ff d1cfee c2baff | 12.21 | 8.84 | 7.50 |

Các cặp chữ trên thẻ đạt 4,5:1, màu chính trên thẻ đạt 3:1 cho focus. Đây là phép tính trên token, chưa chứng nhận toàn bộ giao diện. Vùng chạm mục tiêu 46 px. Chọn có viền và dấu tích, focus có viền, vô hiệu dùng disabled. Chưa kiểm hết trạng thái hover, trình soạn và bảng màu biểu đồ.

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

### Ảnh Chromium với dữ liệu giả
- mau 390 px [Sáng](docs/theme-motion/mau390light.jpg) · [Tối](docs/theme-motion/mau390dark.jpg)
- mau 820 px [Sáng](docs/theme-motion/mau820light.jpg) · [Tối](docs/theme-motion/mau820dark.jpg)
- mau 1440 px [Sáng](docs/theme-motion/mau1440light.jpg) · [Tối](docs/theme-motion/mau1440dark.jpg)
- hs 390 px [Sáng](docs/theme-motion/hs390light.jpg) · [Tối](docs/theme-motion/hs390dark.jpg)
- hs 820 px [Sáng](docs/theme-motion/hs820light.jpg) · [Tối](docs/theme-motion/hs820dark.jpg)
- hs 1440 px [Sáng](docs/theme-motion/hs1440light.jpg) · [Tối](docs/theme-motion/hs1440dark.jpg)
- gv 390 px [Sáng](docs/theme-motion/gv390light.jpg) · [Tối](docs/theme-motion/gv390dark.jpg)
- gv 820 px [Sáng](docs/theme-motion/gv820light.jpg) · [Tối](docs/theme-motion/gv820dark.jpg)
- gv 1440 px [Sáng](docs/theme-motion/gv1440light.jpg) · [Tối](docs/theme-motion/gv1440dark.jpg)

## Hội thi · bản nháp
Tạo kỳ thi trong Phát đề cho học sinh. Chọn Vào thi, nhập giờ Việt Nam, tên và các khối/lớp. Phòng quyết định đề và giờ, bộ lọc lớp chỉ áp dụng khi tổng hợp. Chấm và duyệt trên máy giáo viên. Tên, lớp, mã đề, mã phòng và giờ mở được sao lưu riêng trong hoi-thi-v1.json. Khi chuyển máy, nhập cả tệp kỳ thi và tệp sổ điểm. Giữ nguyên định dạng sổ cũ. Không chuyển trạng thái duyệt, hãy tổng hợp và duyệt lại. Mỗi lần đổi quy tắc phải tổng hợp và duyệt lại. Cùng điểm cùng giải, thứ tự 1, 1, 3 khi hai em đứng đầu bằng điểm.

QR dùng BA1, mã kiểm tra toàn bài, số phần, tổng phần, dữ liệu gzip dạng Base64 và mã kiểm tra phần. Một phần tối đa 2.025 byte nén. Quá 16 phần dùng JSON. Mã kiểm tra phát hiện lỗi truyền, không xác thực danh tính. Chỉ giáo viên xem QR vì dữ liệu chứa tên và bài làm. Nếu không có BarcodeDetector hoặc không tìm thấy BA1, dùng bộ đọc QR JavaScript nội bộ (byte mode, mức L, phiên bản 4–40 của chính hệ thống). Ảnh cần rõ, tương phản tốt và chụp gần thẳng; ảnh nghiêng phối cảnh mạnh, thiếu góc hoặc nhòe có thể không đọc được. Không gửi ảnh ra mạng; khi không đọc được dùng tệp JSON. Dùng lại qrcode-generator của Kazuhiko Arase, MIT, kèm giấy phép trong ZIP.
### Vòng kiểm tra bổ sung ở 360 × 740
Chromium, hồ sơ trống, test-access.cjs đọc màu chữ và nền đặc từ getComputedStyle, gồm bảng gốc và sáu chủ đề, Sáng và Tối. Chỉ tính khi truy được nền đặc, không suy ra màu từ gradient hay ảnh.

| Màn | Số phép đo | Tương phản thấp nhất |
|---|---:|---:|
| Sảnh giáo viên | 42 | 6,22 |
| Soạn đề | 98 | 6,22 |
| Sảnh học sinh | 70 | 6,04 |
| Viết mã | 112 | 5,13 |
| Kết quả | 98 | 5,50 |

Nâng vùng chạm thanh trên từ 36 lên 46 px. Các nút, liên kết, trường văn bản, select và summary hiển thị được đo ở năm màn đều ít nhất 46 × 46. Chưa tính file input ẩn, checkbox, radio hoặc mọi hộp thoại. Kiểm phím mũi tên đổi tab, Escape rồi Tab rời trình soạn, giảm chuyển động hệ thống, công tắc và giữ phím chốt. Chạy Python, thấy kết quả ở tốc độ CPU giả lập 4× chậm hơn. Không suy ra tốc độ khung hình hay kết quả trên máy thật.
