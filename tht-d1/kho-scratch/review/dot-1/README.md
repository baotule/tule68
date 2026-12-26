# Kiểm hồi quy PR #55 · 10 mẫu và 80 bài Đợt 1

D có thể xem [hai đoạn đo trước và sau khi sửa](S404.jpg), [màu trên PDF](S404-phieu.jpg), [sáu bài trọng điểm](trong-diem.jpg), [mười mẫu](mau-10.jpg) và [21 cặp phiếu HS/GV](Phieu-5-muc.pdf).

Đã đưa main `77a9f28` có PR #56 vào nhánh Đợt 1 tại `ecb8c56`, sau PR #57 ở `55bdc98`. Hai lỗi hiển thị đã sửa ở `ce6761b` và `c1f926a`. Không thay bài, ngưỡng kiểm hay tệp đồ họa của M. [Nhật ký lệnh](kiem-thu.txt) ghi cả lượt thử cần chạy lại.

## Hai lỗi khi đưa SVG vào Scratch và phiếu

- S404 tính đúng nhưng thiếu hai nét ngang. Gradient của SVG dùng khung có chiều cao bằng 0 trên hai đường này. Khi xuất trang phục, bộ sinh tô hình chữ nhật đúng bề rộng của nét với chính gradient đó. Ảnh sân khấu, hình xem trước và phiếu dùng cùng bản đồ. Kiểm màu dọc cả hai đoạn lúc bắt đầu, sau khi thả và khi giữ. Đối chiếu ba trang phục ở 1× và 2× cho thấy không có điểm ảnh nào đổi alpha.
- Khi đặt nhiều SVG trong một trang, Chromium có thể lấy màu hoặc vùng cắt từ vật khác có cùng ID. Trên phiếu S404 lỗi làm nền bản đồ sẫm và khó đọc số đo. Mỗi lần đặt hình vào trang giờ có tiền tố riêng. Bộ kiểm in từ chối ID trùng hoặc tham chiếu ra ngoài hình. Ảnh đối chiếu dùng chính PDF đã xuất.

## Mười mục kiểm

| Mục | Phạm vi và kết quả |
|---|---|
| 1. Tệp và tài nguyên | [270 SB3](sb3.tsv) gồm 90 cảnh mẫu, 90 bản hoàn chỉnh, 90 bản tìm lỗi. Đã thử giải nén, kiểm CRC, hình, âm, biến và khối. |
| 2. Cảnh mẫu | 89 bài để trống lệnh. S460 giữ lệnh cho bốn vé theo thiết kế đã duyệt. |
| 3. Ráp bài | Kiểm mã ghép lại chồng lệnh từ các bước cho cả 90 bài. [S202, S260, S404](tu-lap.jpg) ráp độc lập bằng Scratch Blocks, đối chiếu kết quả với bản hoàn chỉnh. |
| 4. Kết quả và chạy lại | 297 điều kiện trong 90 bài, ít nhất 3 mỗi bài. Chạy bản hoàn chỉnh hai lần bằng Scratch VM và kiểm cờ mới trên sân khấu. |
| 5. Phản hồi | Không có bài trong danh sách thiếu phản hồi đầu lượt của VM. |
| 6. Chuột, chạm | 10 mẫu và 80 bài dùng sự kiện trình duyệt trên sân khấu Scratch GUI 5.3.0 có WebGL qua SwiftShader. Đợt 1 có 42 bài bấm vật, 14 bài thẻ, 24 bài cảm biến. |
| 7. Tìm lỗi | 15 lỗi mẫu và 118 lỗi Đợt 1. Thử từng lỗi độc lập, kiểm điều kiện hỏng, khôi phục khối rồi chạy lại. Con số 147 trong nhật ký gồm cả 14 lỗi ở bài cũ. |
| 8. Kích thước và vật thể | 90 bài đạt ngưỡng. Đã so mã và số lần xuất hiện, kể cả vật lặp, đối chiếu tâm, khung và trạng thái. Có 134 lượt vật thể của M trên 90 sân khấu, chưa tính nhân vật và bản sao tạo lúc chạy. |
| 9. Nội dung | Không có cặp khung lệnh trùng theo bộ kiểm. Kiểm hướng dẫn, hai thử thách mỗi bài và từ cấm. D đánh giá thêm khác biệt về cách chơi. |
| 10. In A4 | [40 PDF](A4.md) gồm 800 trang. 720 trang của 90 bài và 80 trang bài cũ. Chromium và WebKitGTK, cả Sáng và Tối, mỗi phiếu một A4. Đã kiểm biên chữ, dải đen, vùng viết và liên kết màu trong SVG. |

### Đối chiếu ba bản

Cả 19 mã/22 SVG mẫu và 51 mã/66 SVG Đợt 1 khớp từng byte với nguồn của M. Mỗi bộ 90 tệp sử dụng đủ 88 hình. So nội dung sau giải nén với main cho mẫu và `55bdc98` cho Đợt 1, cả 30 tệp mẫu và 189 tệp Đợt 1 giữ nguyên. 48 tệp dùng mốc vàng của PR #56 ở 16 bài, ba tệp S404 chỉ khác cách tô bản đồ và mã tài nguyên tương ứng. Bảng TSV ghi SHA-256 của lượt đóng gói này. Thời điểm đóng ZIP có thể làm thay đổi SHA.

### Mười mẫu PR #56

[Ảnh theo lượt](mau-10.jpg) · [Trạng thái và lời nói](mau-10.json) · [Ba kết quả S305](mau-bo-sung.jpg)

| Mã | Thử và kết quả |
|---|---|
| S002 | Bấm vào cờ không di chuyển. Bấm bạn nhỏ, đặt lại giữa lượt rồi leo đến (100, 58). Scratch xác nhận chạm cờ đỉnh. |
| S059 | Bấm Mai không gửi. Thư đi đến (113, −22), mở một lần dù bấm lặp. |
| S102 | Bấm đúng vật mới phát nhạc. Nốt nhạc đến (90, 50). |
| S152 | Bút vẽ có sẵn, chạm mốc vàng rồi ngọc tại (84, −95). |
| S207 | Thẻ trống bị từ chối. Đổi thẻ cho kết quả 12 rồi 9. |
| S253 | Bấm sai vật không đổi nền. Bật đèn để đọc, tắt để ngủ. |
| S305 | Bấm sớm không cộng bước. Rùa thắng, Thỏ thắng và hòa đều chạm vạch. Khi hòa, cả hai ở x = 150, chỉ báo một kết quả và dừng. |
| S352 | Cửa sai không cộng điểm. Nhấp hai cửa liên tiếp chỉ được một điểm ở lượt đầu, hoàn thành được hai điểm. |
| S410 | Từ chối 0 km. Đổi biển khi đang đi không đổi cự ly. 3 km mất 20 phút và 8 km mất 45 phút. |
| S460 | Bấm vé không khởi động. Bấm rô-bốt quét B, A, B, C, giữ B trùng, danh sách còn B, A, C. Chạm lại vẫn bốn lượt. |

## 80 bài Đợt 1 · [Kết quả sân khấu](SAN_KHAU.md)

| Bài theo thứ tự trong nhật ký | Ảnh sân khấu Scratch |
|---|---|
| 1–20 · S003 đến S106 | [Lô 1](lo-1.jpg) |
| 21–40 · S107 đến S210 | [Lô 2](lo-2.jpg) |
| 41–60 · S252 đến S356 | [Lô 3](lo-3.jpg) |
| 61–80 · S357 đến S459 | [Lô 4](lo-4.jpg) |

Ảnh chụp lúc bắt đầu, ngay sau thao tác đầu hoặc trong lúc giữ chuột, rồi khi lệnh đã chạy xong. Ở bài cho kết quả tức thì, ảnh giữa và cuối có thể giống nhau. Bài chờ hai giây có thể chưa đổi hình ở ảnh giữa. Với bài âm nhạc, xem thêm kết quả kiểm lệnh phát âm trong VM.

## Các ca nên xem

- S202 chọn 10 được hai đĩa 5 viên, đổi sang 6 được hai đĩa 3 viên. S203 và S204 dùng vị trí tay. S205 leo bậc, S206 nhảy tới lá, S208 thử từng ước, S209 ghép hai chữ số, S210 tiến qua sáu lần cộng.
- S260 bấm 4 rồi 6 liên tiếp chỉ mở chốt trái, Cú giữ nguyên dáng, nền giữ độ sáng ban đầu. Bấm lại cờ rồi chọn 6 mở cả hai chốt và làm tối nền. S353 chỉ nhận thẻ đầu khi trời tối.
- S404 thả tay ra 40 m, giữ tay ra 60 m. S408 hai hộp giấy về trái, chai nhựa về phải.
- S452 thử giỏ 7 trước rồi bấm cờ, trao 3 và 7 được 10. S453 vé A và Thỏ ra khỏi hàng, Rùa và vé B tiến lên. S454 chỉ thẻ 2, 8 xuống hàng dưới. S455 chọn 4 và 6 được hai dãy hạt khác nhau.
- S456 thu vé 3, 2, 1 thành M321. S457 bấm đồng hồ cho ba bạn chạy cùng lúc, kỷ lục 8 giây. S458 lật ra 1, 2, 2, 1. S459 chấm 7, 8, 9 được tổng 24, hai phiếu đạt, trung bình 8.

[Nhật ký 80 bài](luot-choi.json) ghi lần lượt trạng thái đầu, thử khác, sau cờ mới và kết quả. Mỗi trạng thái lưu tên, x, y, chỉ số trang phục từ 0 của từng đối tượng, rồi các biến và lời nói. Bấm nền ở bài một nút kiểm tra bài chưa chạy. Một số lựa chọn khác vẫn là đáp án hợp lệ.

[14 ca bấm nhanh](bam-nhanh.json) dùng chuỗi trái, phải, phải với khoảng chờ 45 ms giữa hai cú bấm. Bài khóa lượt phải giữ lựa chọn đầu. Bài cho phép đổi thẻ phải nhận lựa chọn cuối. [7 ca bấm lại](bam-lai.json) thử thêm chuột rồi chạm vào vật vừa dùng sau khi hoàn thành. So biến, vị trí và trang phục với trạng thái kết thúc.

[Ba bài tự lắp](tu-lap.json) dùng cảnh mẫu thật và công thức nhập riêng trong `tests/student_blocks.py`. Scratch Blocks lắp 4 chồng S202, 8 chồng S260, 1 chồng S404. Sau đó thử cả hai lựa chọn và đặt lại.

### Các lượt cần chạy lại và giới hạn

- S004 có hai lượt đầu chưa nhận đúng vị trí thử khi mở trình duyệt, ghi nhận (−225, −180) thay vì (−120, 80). Chạy cùng kịch bản sau S003 cho (−120, 80), đặt lại về (0, 0) rồi cho (100, −60). Chạy riêng S004 trên trình duyệt mới cũng đạt và cho cùng nhật ký.
- [Ráp thêm ba mẫu](rap-mau.jpg) từ cảnh trống. S002 chạm cờ, S059 chuyển thư. S305 có hai lượt trong trình soạn thảo mà Rùa đã về trước khi Thỏ nhận đủ bảy lần bấm, nên hết thời gian chờ Thỏ thắng. Chạy riêng lại đúng lệnh kiểm trên trình soạn thảo đã qua cả ba kết quả. Lưu bản tự ráp thành SB3, mở lại trong trình phát cũng qua. Ảnh cuối hàng S305 là bản mở lại.
- `npm run test:sample` đạt. `npm test` trả mã 1 đúng tại mười bài cũ thiếu khối hoặc nhân vật, trước bước in. Lệnh kiểm mẫu đã chạy đầy đủ phần in với cùng ngưỡng. Còn S001, S051, S101, S151, S201, S251, S301, S351, S401 và S451. Xem [kế hoạch riêng](../../TIEN_DO.md#kế-hoạch-riêng-cho-mười-bài-đầu-nhóm).
- Thao tác chạm do Playwright gửi tới trình duyệt. Không suy ra kết quả trên thiết bị cảm ứng vật lý, Safari, máy in giấy hoặc tai nghe. Chưa có học sinh tham gia. Kiểm hình qua ảnh ghép, đo màu riêng S404 và so tiếp xúc trong Scratch ở S002, S152, S305. Chưa đo từng điểm biên của mọi vật.

## Chạy lại trong thư mục kho-scratch

```sh
npm run test:sample
python3 -B tests/check_stage_log.py
ROUND_ONE=1 SCRATCH_GUI=/duong-dan/gui STAGE_DIR=/tmp/san-khau python3 -B tests/stage.py
ROUND_ONE=1 STUDENT=1 SCRATCH_GUI=/duong-dan/gui STAGE_DIR=/tmp/tu-lap python3 -B tests/stage.py S202 S260 S404
SCRATCH_GUI=/duong-dan/gui STAGE_DIR=/tmp/rap-mau python3 -B tests/stage.py S002 S059 S305
npm test
```

Cần thư mục Scratch GUI chứa package/dist và node_modules với React, React DOM. Lệnh kiểm nhật ký đọc dữ liệu đã lưu. Các lệnh stage.py mở Scratch GUI. Kiểm in cần Playwright, Chromium, PyMuPDF, NumPy và phiên đồ họa chạy WebKitGTK 4.1. Có thể đặt GTK_PYTHON tới Python có PyGObject.
