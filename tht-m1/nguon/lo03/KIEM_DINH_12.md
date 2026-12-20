# Kiểm riêng 52 câu hình học phẳng

Đây là mốc 52/300 của lô 03 để D đọc độc lập. Bản nền `664a05c1381d654b9e5b8d2f143deb528515651c` có 700 câu chọn được. 248 câu còn lại nằm ngoài lần bàn giao này. Chưa ghép lô 03 vào kho phát hành.

[12.json](12.json) chứa các mã từ `M1-L03-12-001` đến `M1-L03-12-052` theo cấu trúc nguồn lô 02. Xem [ma trận](MA_TRAN_12.md) để tra mức và phần. Cả nhóm tự soạn bằng tiếng Việt, không cần hình ngoài. Có thể phác hình theo lời trên giấy ô li.

## Cách chạy và kết quả đã kiểm

Chạy tại thư mục gốc của kho bằng Python 3 và Node.js, dùng thư viện chuẩn. Giữ các lệnh `assert` của Python hoạt động khi chạy.

```sh
python3 tht-m1/nguon/lo03/check12.py
node tht-m1/nguon/lo03/bank12.cjs
```

- [check12.py](check12.py) gọi Node để lấy đúng các câu qua `ready()` trên bản nền. Đạt 52/52 mã, đúng thứ tự mức và phần. Cả 31 câu trắc nghiệm đều có bốn giá trị khác nhau và chỉ một giá trị khớp. Đủ 21 câu trả lời ngắn. Ba mức lần lượt có 19, 14, 19 câu.
- Hàm `solve` chỉ nhận số thứ tự và `deBai`. Chương trình đọc các số trong đề, còn hướng, hình và quy tắc viết bằng lời được chuyển thủ công thành mô hình riêng theo từng mã. Sau khi có kết quả mới tra phương án và đáp án. Khi sửa lời đề phải kiểm lại mô hình tương ứng, kể cả khi các con số không thay đổi.
- [bank12.cjs](bank12.cjs) kiểm tên dạng bài, mã và số câu thật qua `ready()`. Kho nền có 700 câu, nhóm riêng có 52, ghép thử trong bộ nhớ có 752. Đã chạy `choose()` riêng với toàn bộ câu của từng mức cho các mã đề 121, 122, 123. Cả 9 lần đều đúng số câu mỗi phần, không lặp mã trong đề và giữ đúng giá trị đáp án sau đảo.
- Hai lệnh chỉ đọc dữ liệu. Chưa chạy trình duyệt, in A4 hay xuất Word/PDF cho lô này. Khi tích hợp lô 03 cần kiểm lại trên kho đã ghép và cập nhật mốc kho nền của bộ kiểm nếu thay đổi cách nạp dữ liệu.

## Một số phép tính đối chiếu

| Mã cuối | Mô hình kiểm | Kết quả |
|---|---|---|
| 026, 038 | Liệt kê vị trí miếng hợp lệ rồi chọn một miếng phủ ô đầu tiên còn trống, lặp đến khi kín bảng | 5 cách lát bằng miếng hai ô và 4 cách lát bằng miếng chữ L |
| 034 | Tập hợp cạnh lộ theo đường thẳng trên hình bậc thang, thử số khoảng đủ ngắn trên mỗi đoạn | 15 cờ |
| 036 | Tạo mọi bảng đối xứng theo hai trục và đếm số ô khác với bảng ban đầu | 4 ô |
| 037 | Duyệt theo số lượt, thử mọi số mảnh cùng kích thước có thể chồng và mọi vị trí cắt theo lưới | 3 lượt |
| 041 | Thử 7 × 7 × 7 = 343 cách chọn vị trí cắt qua ba hàng giữa, đếm riêng cạnh lộ của từng mảnh | Luôn chênh 4 cm |
| 042 | Đặt lần lượt từng tấm ở mọi vị trí và đếm giao hai tập ô | Ít nhất 9 ô |
| 048 | Với mỗi số ô có thể xét, đếm số cạnh chung từ số đoạn trong hàng và cột rồi trừ hai lần số cạnh chung | 30 cm |
| 052 | Thử từng vị trí cắt nguyên, xét hai hướng của từng mảnh và chiều dài mép ghép | Chỉ vị trí 4 cm |

## Rà cách giải

Bộ kiểm so 36.400 cặp mới với kho nền và 1.326 cặp nội bộ. Không trùng nguyên đề sau khi chuẩn hóa. Chương trình xếp hạng theo cặp từ đã thay số bằng ký hiệu và nhóm thao tác nhận diện từ đề, lời giải, dạng bài. Mỗi nhóm in 15 cặp gần nhất để đọc. Điểm này chỉ gợi ý rà soát, không chứng minh hai bài khác nhau về toán học.

Những điểm đã đối chiếu khi đọc các bài gần nhau, gồm cả nhóm 12 của kho cũ và các chủ đề khác có bài hình học, được ghi dưới đây.

| Cặp cần lưu ý | Khác biệt quyết định cách giải |
|---|---|
| 037 và V2-06-18 | 037 giới hạn số mảnh sau mỗi lượt cắt chồng rồi dựng cách đạt. Bài cũ chọn tập miếng có sẵn để ghép kín hình. |
| 041 và M6-III-4, M0-III-4 | 041 so hiệu chu vi để loại hẳn mép cắt chung. Hai bài cũ tối đa hóa tổng chu vi bằng cách tăng độ dài đường cắt. |
| 042 và M5-13 | 042 chứng minh số hàng lẫn số cột bắt buộc giao nhau rồi đặt hai tấm sát hai góc đối diện. Bài cũ biết trước độ dịch và cộng phần phủ mới. |
| 044 và M1-L02-11-004 | 044 xét số giao điểm tối đa của từng nét mới và dựng ba nét không đồng quy. Bài cũ đã cố định cả ba nét qua tâm. |
| 007 và 034 | 007 thay hai cạnh mất bằng hai cạnh mới. 034 tìm chỗ rẽ bắt buộc rồi chia nhỏ hai đoạn dài để ít cờ nhất. |
| 014 và 022 | 014 dùng nửa chu vi và hiệu hai cạnh. 022 chia đôi liên tiếp để khôi phục cả cạnh từ ba phần tư. |
| 018 và 039 | 018 chỉ có phần tăng đã biết diện tích. 039 phải đặt phần mất và phần bù bằng nhau, chú ý bề rộng mới khi thêm dải. |
| 024 và 046 | 024 dựng trục chưa biết từ một cặp điểm. 046 so hai thứ tự phản chiếu qua hai trục khi chưa biết điểm đầu. |
| 026 và 038 | 026 phân nhánh theo cột đầu rồi rút ngắn bảng. 038 buộc mỗi miếng giữ một góc, từ đó chia hai cặp ô giữa độc lập. |
| 031 và 052 | 031 dùng hai góc vuông chung đỉnh để tìm cạnh thẳng mới. 052 suy ngược từ đường ráp xuyên suốt hình đích để xác định vị trí cắt. |
