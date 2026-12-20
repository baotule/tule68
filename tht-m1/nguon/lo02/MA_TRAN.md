# Ma trận M1 — lô 02

Chốt trước khi soạn. Mỗi ô mức ghi số câu trắc nghiệm / trả lời ngắn, theo thứ tự mã tăng dần trong mỗi chuyên đề. Phần lẻ làm tròn sao cho từng chuyên đề đúng 60% / 40%.

|Chuyên đề|Cơ bản|Khá|Nâng cao|Tổng|
|---|---:|---:|---:|---:|
|04|12/8|9/6|12/8|55|
|06|15/10|9/6|15/10|65|
|14|12/8|9/6|15/10|60|
|10|9/6|6/4|6/4|35|
|11|7/5|6/3|8/6|35|
|05|5/4|5/3|5/3|25|
|08|5/4|5/3|5/3|25|
|Tổng|65/45|49/31|66/44|300|

Tổng theo mức 110 / 80 / 110, theo phần 180 / 120. V2-05-01 phục hồi riêng, không nằm trong bảng.

## Tra cứu chuyên đề

| Mã | Chuyên đề trong kho | Trắc nghiệm | Trả lời ngắn | Nguồn |
|---|---|---:|---:|---|
|04|Quy luật và dãy|33|22|[04.json](04.json)|
|06|Câu đố điền số|39|26|[06.json](06.json)|
|14|Trò chơi chiến lược và bất biến|36|24|[14.json](14.json)|
|10|Đồ thị và đường đi|21|14|[10.json](10.json)|
|11|Đếm, đếm hình và tập hợp|21|14|[11.json](11.json)|
|05|Lịch và đồng hồ|15|10|[05.json](05.json)|
|08|Thuật toán và mô phỏng quy trình|15|10|[08.json](08.json)|

Trong từng tệp, mã tăng theo mức từ Cơ bản đến Nâng cao. Trong một mức, trắc nghiệm đứng trước trả lời ngắn. Ví dụ, ở chuyên đề 04, câu 001–012 là trắc nghiệm Cơ bản, 013–020 là trả lời ngắn Cơ bản, 021–029 là trắc nghiệm Khá, 030–035 là trả lời ngắn Khá, 036–047 là trắc nghiệm Nâng cao và 048–055 là trả lời ngắn Nâng cao.

## Đối chiếu sau góp ý trên PR 44

Các mã dưới đây giữ nguyên ô trong ma trận, kể cả dạng bài. Bỏ tiền tố `M1-L02-` để tiện tra. Phần I là trắc nghiệm, phần II là trả lời ngắn.

| Mã | Mức | Phần | Điểm phân biệt cách giải mới |
|---|---|---|---|
|04-027|Khá|I|So từng vị trí của ba nhóm để tìm lá cờ khác màu duy nhất. Không cần chia lấy dư như 04-003.|
|04-029|Khá|I|Xét hai đường chéo có chung ô giữa hay không theo cạnh chẵn, lẻ. Đếm những lần tăng 3 ô.|
|06-013|Cơ bản|I|Hai ô tầng giữa đặt giới hạn dưới và trên cho một số tự nhiên ở đáy.|
|06-016|Cơ bản|II|Loại cả đỉnh và đáy bằng thứ tự lớn bé. Dựng ví dụ đạt cho cả hai vị trí còn lại.|
|06-038|Khá|II|Đổi nguyên hàng bảo toàn hàng và cột. Xét riêng bốn khối cho sáu cặp hàng, không điền từng ô.|
|10-023|Khá|II|Cho phép trở lại ô cũ. Tách đường khép kín theo ô dừng sau hai bước, ghép lượt đi và về.|
|14-026|Khá|I|Xét chẵn lẻ số sỏi của riêng An. An có thể thắng cả khi Bình lấy viên cuối.|
|14-042|Nâng cao|I|Bình bắt chước phía lấy thẻ. Xét bốn cách chia ba lượt giữa hai đầu, tối đa hóa chênh lệch điểm.|
|11-004|Cơ bản|I|Xét những miền nào bị cắt đôi khi nét mới đi qua giao điểm cũ.|
|11-006|Cơ bản|I|Hai cách cho cùng tổng. Gộp tổng trùng rồi tìm các giá trị còn thiếu trong đoạn.|
|05-019|Nâng cao|I|Bù thời gian hai cặp ca đọc chồng nhau, chia đều và dựng lại ba mốc bắt đầu.|
|05-006|Cơ bản|II|Đổi thời gian bấm giờ sang giây rồi suy ra số vòng chạy trọn vẹn.|
|08-015|Khá|II|Theo dõi vị trí một cuốn sách khi các cuốn khác được đưa lên đầu, kể cả lượt xem lặp.|

Sáu mã 04-024, 04-053, 05-020, 06-039, 14-013, 14-040 được làm rõ theo góp ý. Ba mã 05-013, 08-009, 14-022 bổ sung mốc trực hoặc quy ước đánh số từ 1. Cả chín mã giữ nguyên phương án và đáp án.
