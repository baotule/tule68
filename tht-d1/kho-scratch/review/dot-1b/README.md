# Đợt 1b · Mười bài đầu nhóm

Từ main `826e79a` sau PR #55. Mã bài ở `1e964ca`. Phạm vi gồm S001 đến S451, cách nhau 50 mã. Kho vẫn có 100 bài. Giữ bố cục và PIN của main. Không triển khai lô 2A/2B.

[10 sân khấu](san-khau.jpg) · [Ca sát ngưỡng](moc-kiem.jpg) · [Ba bài tự ráp](tu-lap.jpg) · [80 trang của 10 bài](Phieu-10-bai.pdf) · [Nhật ký](kiem-thu.txt) · [Dữ liệu theo lượt](luot-choi.json)

## Kiểm lại sau c74f302

- [Bộ lọc trên máy tính và màn hình hẹp](bo-loc.jpg) ghi 100/100 đã hoàn thiện. Có 10 mẫu, 80 bài Đợt 1, 10 bài Đợt 1b. Bộ lọc chung Đợt 1 và 1b có 90 bài. Bài cũ có 0 kết quả và ẩn phần tải gói. Đã đối chiếu từng mã sau khi bấm Xem thêm và mở trang chi tiết của cả 10 bài đầu nhóm.
- Dữ liệu tiến độ tách khỏi danh sách chọn hình. So 300 SB3 trước và sau khi sửa, từng `project.json` và tất cả tài nguyên giải nén trùng nhau. Đã kiểm thêm 12 gói tải qua trình duyệt, mỗi loại chia thành 25, 25, 25 và 15 bài.
- [S201 ở hai tốc độ bấm](S201-bam-nhanh.jpg) cho thấy ba thời điểm. Sau tám lần thêm, Giỏ báo 8 quả và Cam báo 24 nghìn đồng. Sau mười lần bớt, hai lời báo về 0 và vẫn đúng 750 ms sau. Đọc trực tiếp nội dung đang hiển thị của Giỏ và Cam, so với biến ở mỗi mốc. Kiểm cả bản hoàn chỉnh và bản ráp độc lập bằng Scratch Blocks. Hai bản đều đạt nên giữ nguyên chương trình. [Nhật ký kiểm lại](kiem-lai.txt).

## Mười mục nghiệm thu

| Mục | Kết quả Đợt 1b |
|---|---|
| 1. Tệp và tài nguyên | 30/30 SB3 nạp vào VM. Kiểm CRC, mã tài nguyên, biến, liên kết khối và tên nhân vật. Cả ba loại tệp tải từ bộ lọc Đợt 1 và 1b khớp nội dung giải nén của bộ sinh. [Danh sách và SHA-256](sb3.tsv). |
| 2. Cảnh mẫu | 9/10 cảnh hoàn toàn trống lệnh. S451 mức 5 cho sẵn 25 khối của Kiện, Giỏ nhẹ và Giỏ nặng. Trang chi tiết và cả hai phiếu ghi tên ba vai này. Các vai học sinh lập trình có ghi chú. |
| 3. Dựng theo từng bước | Ghép các đoạn theo thứ tự hướng dẫn của 10/10 bài, đối chiếu từng chồng với bản hoàn chỉnh. Ráp độc lập S001, S051 và S201 trong trình soạn thảo từ tệp trống bằng Scratch Blocks. Soạn các khối riêng trong [student_blocks.py](../../tests/student_blocks.py), không lấy khối trong tệp đáp án. |
| 4. Kết quả và cờ xanh | 10/10 bản hoàn chỉnh chạy hai lần trong VM với 61 điều kiện. Trong GUI, so lại vị trí, trang phục, số bản sao và các biến sau cờ mới. S151 kiểm thêm nét vẽ trên ảnh. |
| 5. Phản hồi sau cờ | 10/10 có lời nhắc, âm thanh hoặc thay đổi trạng thái trong giây đầu theo phép kiểm VM. S101 kiểm lệnh phát và số lần phát trong VM. |
| 6. Chơi trên sân khấu | 10/10 bản hoàn chỉnh chơi được bằng chuột hoặc thao tác chạm của Playwright trên Scratch GUI 5.3.0, Chromium với WebGL qua SwiftShader. Kiểm cả ca đối chiếu, kết quả và cờ mới. Không dùng lệnh gọi trực tiếp chồng khối để thay thao tác trong lượt GUI. |
| 7. Tìm lỗi | 10/10 bản tìm lỗi làm hỏng điều kiện. Tách 15 lỗi thử riêng, khôi phục rồi kiểm lại từng bản đã sửa bằng VM. |
| 8. Kích thước và vật thể | 10/10 đạt ngưỡng theo mức. Đối chiếu tên, số lượng và mã đồ họa. [Danh sách riêng cho D](../../do-hoa/NHU_CAU_VAT_THE.md#đợt-1b--danh-sách-riêng-để-d-rà). |
| 9. Độ khác biệt | 10/10 có hướng dẫn riêng và hai thử thách mỗi bài. Kiểm khung khối, nội dung hướng dẫn, tên thử thách và từ cấm trên cả 100 bài. Mỗi phiếu mới gợi ý ba khối học sinh thực sự phải lắp. |
| 10. In A4 | 10/10 bài × HS/GV × Sáng/Tối × Chromium/WebKitGTK = 80 trang. Mỗi phiếu một A4. Kiểm mã, nội dung cuối phiếu, lề chữ, tỷ lệ điểm tối và các vệt đen. [40 tệp in toàn kho](A4.tsv). |

## Đối chiếu trên Scratch GUI

Cột số liệu ghi mức học, số khối không tính khối bóng, số vai không tính sân khấu và số điều kiện VM. Trong ảnh ghép, cột thứ hai thể hiện thao tác sai hoặc tình huống đối chiếu. S251 là mô phỏng liên tục. S201 cho phép thay đổi giỏ sau khi tính tiền.

| Mã | Mức · khối · vai · điều kiện | Kết quả quan sát |
|---|---|---|
| S001 | 1 · 15 · 2 · 5 | Chọn bến trước, tàu đứng yên và nhắc đi ngang. Bấm tàu rồi bến, tàu qua (140, −80) đến (140, 80). Scratch xác nhận chạm bến. |
| S051 | 1 · 15 · 3 · 5 | Khi đất khô mầm xin nước và giữ 50%. Tưới rồi gọi nắng, mầm đạt 150%. Bấm nắng thêm vẫn 150%. |
| S101 | 1 · 15 · 2 · 5 | Bấm sớm, Nhịp vẫn là 1. Đợi đủ một giây mới gõ tiếng hai. Bấm thêm không có lần thứ ba. |
| S151 | 2 · 27 · 4 · 6 | Chọn 60° bị từ chối. Chọn 90° rồi bấm 60° lúc xe chạy không đổi góc. Xe về (−80, 80), hướng 90°, chạm vạch. Cờ mới xóa nét. |
| S201 | 2 · 24 · 4 · 7 | Bớt khi giỏ rỗng vẫn là 0. Tăng đến bốn quả, bớt về 0 rồi thêm lại. Mỗi quả 3 nghìn, bốn quả 12 nghìn. |
| S251 | 2 · 25 · 2 · 6 | Kéo qua 40, 30, 20 và 31 °C. Đèn báo nóng, mát, mát, nóng. Thả tay giữ 31 °C. |
| S301 | 3 · 45 · 3 · 8 | Hứng trái, lỡ giữa, hứng phải. Ba lượt được hai điểm, hai lần báo trúng. Giỏ dừng khi kết thúc. |
| S351 | 4 · 74 · 4 · 6 | Hết giờ ở hai điểm thì cổng vẫn đóng. Chạm viên thứ sáu sau hạn, điểm vẫn là 5. Trong lượt thắng, thời điểm đo ngay trước cú bấm cuối là 19,172 giây. Qua 20 giây vẫn 6 điểm, không có lời báo thua. |
| S401 | 3 · 42 · 3 · 5 | Bấm ngoài Mặt Trời vẫn 6 giờ. Đi từng giờ, phông đổi lúc 12 và 15 giờ. Bấm thêm sau 18 giờ không làm cảnh chuyển tiếp. |
| S451 | 5 · 82 · 6 · 8 | Dãy trống báo không có kiện. Máy đang đọc không nhận lệnh xóa. Kiện 5 kg đi về giỏ nặng. Dãy 2, 5, 8, 3, 6 cho hai nhẹ, ba nặng, 24 kg. Đọc lại vẫn 24 kg. |

### [Chín ca thử thêm sau checkpoint](thu-them.jpg)

- S001 bấm cờ giữa lúc lướt, tàu vẫn ở vị trí đầu sau khi đợi thêm 1,2 giây. Bấm tàu đã cập bến không kéo tàu trở về hàng dưới.
- S051 tưới ba lần, Nước vẫn bằng 1. Gọi nắng cho mầm đạt 150%.
- S201 thêm tám quả được 24 nghìn đồng. Bớt mười lần, giỏ và tiền vẫn dừng ở 0.
- S301 thử hai lượt riêng, bỏ lỡ cả ba được 0 điểm, hứng đủ cả ba được 3 điểm.
- S451 bấm cờ lúc đọc kiện 5 kg, bộ đếm và tổng về 0. Bấm máy ba lần liên tiếp chỉ báo kết quả một lần, đúng 24 kg.

## Hồi quy và giới hạn

- `npm test` qua 100/100 bài, 300 SB3, 358 điều kiện, 148 lỗi cài riêng. Cả 400 trang Chromium và 400 trang WebKitGTK qua kiểm. Đợt này chơi GUI cho 10 bài đầu nhóm. 90 bài đã nghiệm thu được kiểm lại bằng VM, đối chiếu tệp và in phiếu.
- So với `826e79a`, nội dung từng tệp sau giải nén của 270 SB3 cũ trùng khớp. Không đổi 70 mã và 88 SVG của M. Đợt 1b dùng lại vạch, cổng và bóng. Các chi tiết bổ sung theo phong cách mười bài gốc có trong `art.js`.
- Lần in đầu, nhóm S351 trên WebKit Sáng có 21 trang. Dùng bố cục đáp án gọn để đủ 20 trang. Đã tách cờ trên bến khỏi phông, tăng độ dài vạch và tách lời báo của hai giỏ để dễ đọc.
- Khi in và chạy sân khấu cùng lúc, ba lần lấy mẫu S351 gặp lệch thời điểm. Hai lần đồng hồ đã chuyển sang 19 giây, một lần mới tạo được một bản sao. Phép kiểm cuối đợi đủ ba bản sao, đọc biến trước khi chụp và yêu cầu còn đúng 20 giây trong giây đầu ở cả hai lần bấm cờ. Chạy riêng đã đạt. Không tăng giới hạn thời gian của trò chơi.
- Chromium chặn mở trực tiếp `file://` trong môi trường này. Thử ngoại tuyến bằng cách phục vụ tệp cục bộ qua Playwright, kiểm 5 thẻ nội dung ở chiều rộng 390 px và 3 gói tải. WebKitGTK mở trực tiếp tệp cục bộ. Chưa thử Safari, màn hình chạm vật lý, loa hay máy in giấy. Ba bài ráp bằng tự động hóa, chưa có học sinh trực tiếp thao tác.

## Chạy lại

Trong thư mục kho, cài các phụ thuộc kiểm thử như Đợt 1. Cần Chromium, Playwright, PyMuPDF, NumPy, GTK có WebKit2 4.1 và máy in PDF. `SCRATCH_GUI` trỏ tới thư mục chứa `package/dist` của Scratch GUI và `node_modules` có React, React DOM. Nên chạy riêng phép thử đồng hồ khi máy ít tải.

```sh
npm test
export ROUND_1B=1
STAGE_DIR=/tmp/dot-1b-stage python3 -B tests/stage.py S001 S051 S101 S151 S201 S251 S301
for id in S351 S401 S451
do
  STAGE_DIR=/tmp/dot-1b-stage python3 -B tests/stage.py "$id"
done
STUDENT=1 STAGE_DIR=/tmp/dot-1b-student python3 -B tests/stage.py
```
