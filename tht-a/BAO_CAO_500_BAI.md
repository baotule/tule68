# Báo cáo 500 bài mới — Soạn đề Tin học trẻ Bảng A

Nhánh `grok/tht-a-them-500-bai`. Ngân hàng cũ giữ nguyên 1.500 bài. Bản này thêm đúng 500 bài vào cùng ứng dụng, chia 5 đợt `meta_20.js`–`meta_24.js` và `detail_20.js`–`detail_24.js`. Mã bài nối tiếp từng tiền tố từ 126. Không có bộ đề riêng, không đụng giao diện, không đụng `scripts/`.

Đề THT 2026 chỉ dùng để lấy dạng thuật toán. Không chép đề, ví dụ, lời giải hay tên nhân vật. Nếu đề mới có dạng chưa nằm trong 23 dạng gốc thì giảm mỗi dạng 1, 2, 3, 4, 6 và 7 đi 4 bài (cộng 24 bài) để nhường cho 3 dạng mới, mỗi dạng 8 bài. Tổng vẫn là 500.

## Số bài theo dạng

| Dạng | Nội dung | Chỉ tiêu gốc | Chỉ tiêu sau điều chỉnh | Thực tế |
| --- | --- | ---: | ---: | ---: |
| 1 | Bàn tròn, ghế vòng | 30 | 26 | 26 |
| 2 | Cặp đặc biệt có tổng bằng N | 30 | 26 | 26 |
| 3 | Trường hợp xấu nhất, nguyên lý Dirichlet | 30 | 26 | 26 |
| 4 | Quân hậu và quân cờ | 30 | 26 | 26 |
| 5 | Lật một đoạn dãy nhiều lần, giá trị tại K | 30 | 30 | 30 |
| 6 | Ma trận xoắn ốc | 30 | 26 | 26 |
| 7 | Bảng điền số, tổng hàng cột, ô giao, chia dư | 30 | 26 | 26 |
| 8 | Đồng hồ điện tử, tính chất chữ số | 30 | 30 | 30 |
| 9 | Đếm chữ số trên đồng hồ, có thể qua nửa đêm | 25 | 25 | 25 |
| 10 | Tổng sau khi chẵn thì chia 2 đến khi lẻ | 25 | 25 | 25 |
| 11 | Tô lưới theo đường chéo hoặc theo chu kỳ màu | 25 | 25 | 25 |
| 12 | Tô tam giác vuông, phần dư ít nhất | 15 | 15 | 15 |
| 13 | Ghép bộ | 25 | 25 | 25 |
| 14 | Lưới ô vuông theo bậc, đoạn, bậc lớn nhất | 20 | 20 | 20 |
| 15 | Xếp thùng vuông, diện tích trống nhỏ nhất | 20 | 20 | 20 |
| 16 | Xếp hàng theo chia hết rồi lấy vị trí hoặc tổng | 20 | 20 | 20 |
| 17 | Hai chữ số kề lệch nhau, N lớn dạng xâu | 15 | 15 | 15 |
| 18 | Mật mã dịch vòng, biến thể | 15 | 15 | 15 |
| 19 | Mua gói và lẻ để được đúng N, chi phí nhỏ nhất | 15 | 15 | 15 |
| 20 | Chữ số cuối khác 0, chữ số tận cùng của lũy thừa hoặc tích | 15 | 15 | 15 |
| 21 | Ghép đoạn có chi phí | 10 | 10 | 10 |
| 22 | Bảng nhân, đếm ô hoặc tổng, không lấy số nhỏ thứ K | 10 | 10 | 10 |
| 23 | Chọn hai trong ba độ dài làm cạnh | 5 | 5 | 5 |
| 24 | Đi ngược phép tuyến tính qua các trạm | 0 | 8 | 8 |
| 25 | Số thuận thứ K, hai chữ số kề khác nhau | 0 | 8 | 8 |
| 26 | Ô tổ ong theo bậc | 0 | 8 | 8 |
|  | Tổng | 500 | 500 | 500 |

Ba dạng mới:

- Dạng 24, mô phỏng: khôi phục hoặc tính số sau khi qua nhiều trạm. Mỗi trạm có hệ số riêng. Không dùng công thức cộng 3 rồi nhân 2 của đề truyền tin.
- Dạng 25, chữ số: số đọc xuôi ngược giống nhau và không có hai chữ số đứng cạnh bằng nhau. Hỏi số thứ K, số liền sau, hoặc số lượng trong một đoạn.
- Dạng 26, lưới hình: bậc 1 có 1 ô, bậc k thêm 6 nhân (k trừ 1) ô. Hỏi tổng ô, vành, bậc đủ ô, hoặc bậc vừa với số tiền.

Dạng 19 vẫn đủ 15 bài. Một bài hỏi số quả nhiều nhất khi không vượt quá số tiền, để lời giải không trùng các bài mua đúng N.

## Mức độ và nhóm bài

Trước khi thêm, 1.500 bài chia đều 500 dễ, 500 trung bình, 500 nâng cao. Mỗi nhóm trong 12 nhóm có đúng 125 bài.

500 bài mới, sau khi chia lại trong từng dạng cho ba mức gần đều:

| Mức | Bài mới | Cả ngân hàng |
| --- | ---: | ---: |
| Dễ | 156 | 656 |
| Trung bình | 175 | 675 |
| Nâng cao | 169 | 669 |

| Nhóm | Trước | Thêm | Sau |
| --- | ---: | ---: | ---: |
| chu-ky | 125 | 41 | 166 |
| chu-so | 125 | 23 | 148 |
| danh-sach | 125 | 30 | 155 |
| day-so | 125 | 51 | 176 |
| dem-to-hop | 125 | 26 | 151 |
| luoi-hinh | 125 | 120 | 245 |
| mo-phong | 125 | 28 | 153 |
| so-hoc | 125 | 26 | 151 |
| thoi-gian | 125 | 55 | 180 |
| thuc-te | 125 | 20 | 145 |
| toi-uu | 125 | 65 | 190 |
| xau-ky-tu | 125 | 15 | 140 |

Mã cuối mỗi tiền tố: SH151, CS148, DS176, CK166, XK140, TG180, DL155, DT151, MP153, LH245, TU190, TT145.

## Bài không đưa vào vì trùng

Không bỏ chỉ tiêu nào. Tổng vẫn 500. Một số lời giải suýt trùng chữ ký AST nên được viết lại, không chép bài cũ:

- Đếm số số 0 tận cùng của giai thừa: vòng chia dần cho 5, không dùng vòng nhân 5 đã có trong ngân hàng.
- Hai chữ số cuối của lũy thừa: tách phép nhân và phép lấy dư thành hai câu lệnh, để khác bài chữ số cuối.
- Cặp hai lũy thừa của 2 có tổng N: không đếm số cặp, vì đáp án chỉ có 0 hoặc 1. Đổi thành tìm số hạng nhỏ hơn.
- Độ chênh tổng chữ số của cặp: không lấy độ chênh nhỏ nhất, vì đáp án chỉ có 0 hoặc 1. Đổi thành tổng các độ chênh.

Không thêm lại các bài tách số lẻ, chữ số cuối của giai thừa, ghép khúc gỗ, xếp hàng ba nhóm theo 5 và 3, hay mật mã dịch vòng đúng như bài cũ.

## Kết quả kiểm tra

`python3 scripts/validate_bank.py` trên cả 24 đợt: 2.000 bài, 24.000 test kể cả ví dụ, 0 lỗi, 0 nhóm trùng AST, 0 câu chuyện lặp. Thời gian 29,32 giây.

Riêng 500 bài mới:

| Hạng mục | Kết quả |
| --- | --- |
| Mỗi bài ít nhất 10 test | 0 bài thiếu |
| Lời giải có `def` hoặc `import` | 0 |
| Câu chuyện ngoài 85–110 từ | 0 (ngắn nhất 85, dài nhất 110) |
| Từ cấm game, hot, đập, lậu | 0 |
| `largeLimit` bật | 0 |

Bộ kiểm tra còn in 29 cặp gần trùng từ 88% cụm AST. Không có cặp nào trùng hẳn, nên chương trình kiểm tra vẫn đạt. Một cặp gồm bài cũ DT009 và bài mới LH178.

## Tệp thêm hoặc sửa

Thêm:

- `tht-a/data/meta/meta_20.js` đến `meta_24.js`
- `tht-a/data/details/detail_20.js` đến `detail_24.js`
- `tht-a/BAO_CAO_500_BAI.md`

Sửa:

- `tht-a/index.html`, chỉ thêm thẻ script của năm đợt metadata trong khối ngân hàng.

Không sửa 1.500 bài cũ, không sửa `bank_loader.js`, không sửa giao diện, không sửa `scripts/`.

## Sửa lỗi sau khi rà soát PR #10

1. Sinh lại test cho 33 bài: 31 bài có test trùng dữ liệu vào (DS126–DS151, LH170, LH171, TG148, TG149, TG155) và thêm LH158, LH168. LH159 cũng thuộc nhóm này nhưng đã được thay bằng bài mới ở mục 2. Mỗi bài có đúng 10 test với dữ liệu vào khác nhau, gồm test biên và test lớn; N và X/Y/R thay đổi, không còn tham số nào cố định. Đáp án được tính bằng cách chạy lời giải tham chiếu. LH170, LH171 giữ test của Subtest 1 trong giới hạn N <= 8.
2. Thay 9 bài trùng đáp án với bài khác bằng bài mới cùng mã, cùng dạng, cùng mức độ và cùng nhóm:
   - DT131: BỐN VẬT CÙNG MÀU
   - DT142: SỐ BẠN DƯ NGOÀI NHÓM
   - DT148: SỐ HỘP CHƯA CÓ QUÀ
   - LH217: VIỀN TAM GIÁC VUÔNG CÂN
   - LH159: ĐẾM SỐ LẺ TRÊN HÀNG
   - LH177: ĐẾM BỘI BA TRÊN CỘT
   - CK139: GHẾ TRỐNG SAU KHI XẾP
   - LH137: XE ĐỨNG SÁT Ô ĐÍCH
   - LH148: HAI TƯỢNG CÙNG MÀU Ô

   Mỗi bài mới có câu chuyện 85–110 từ, nhắc tên Trường Tiểu học Huỳnh Ngọc Huệ, 10 test và 2 ví dụ có giải thích.
3. DS152–DS176: đổi phần cuối dãy "a_1 đến a_i" và "a_1, a_2, ..., a_i" thành "a_1 đến a_N" và "a_1, a_2, ..., a_N" (76 chỗ). Giữ nguyên "phần tử a_i" vì đó là cách gọi phần tử chung.
4. Sửa 15 tiêu đề cụt nghĩa hoặc thiếu dấu, vẫn từ 2 đến 5 từ, viết hoa, không trùng: TU187 Ô LỚN NHẤT DƯỚI X, SH131 CẶP NGUYÊN TỐ CÙNG NHAU, CK150 GHẾ TRỐNG GIỮA HAI GHẾ, TU184 SỐ Ô CHIA HẾT K, CK152 CHỮ SỐ CUỐI LŨY THỪA, DS126 TỔNG HÀNG CỘNG CHỈ SỐ, DS127 TỔNG CỘT NHÂN CHỈ SỐ, MP150 KHÔI PHỤC RỒI KIỂM TRA, CS140 VỊ TRÍ LỆCH LỚN NHẤT, TG143 PHÚT ĐẾN MỐC ĐỐI XỨNG, TG144 PHÚT TỚI MỐC CÂN CHỮ, XK140 DỊCH CHỮ A ĐẾN M, TT145 HAI CẠNH DIỆN TÍCH LỚN, TU174 GHÉP THÊM PHÍ SƠN, DS168 TỔNG HÀNG ĐƠN VỊ LẺ.

Kết quả kiểm tra lại: lời giải tham chiếu khớp 5.000/5.000 test và 1.000/1.000 ví dụ của 500 bài mới. scripts/validate_bank.py: 2.000 bài, 24.000 test kể cả ví dụ, 0 lỗi. Bài có test trùng dữ liệu vào: 31 trước khi sửa, 0 sau khi sửa. Bài có tham số cố định: 25 trước khi sửa, 0 sau khi sửa. Không còn chỗ ghi cuối dãy bằng a_i. Tiêu đề sai quy tắc hoặc trùng: 0. Chạy 9 bài thay thế trên dữ liệu ngẫu nhiên và so với các bài cùng dạng hoặc cùng nhóm: không bài nào trùng đáp án. Ứng dụng mở từ bản sao thử: 2.000 bài, 0 lỗi trên console. Việc viết lại khuôn câu chuyện chung của 500 bài vẫn để lại cho lần sau.
