# BÁO CÁO PHÂN TÍCH NGUỒN ĐỀ THI TIN HỌC TRẺ BẢNG D1 (SCRATCH SÁNG TẠO)

**Đơn vị:** Trường Tiểu học Huỳnh Ngọc Huệ – Đà Nẵng  
**Tác giả biên soạn:** Lê Bảo Tú – Giáo viên Tin học  

---

## 1. Tổng quan nguồn tư liệu đã khảo sát

Từ thư mục tư liệu Bảng D1 cấp tiểu học, hệ thống đã đọc và giải nén trực tiếp các đề thi định dạng Word/PDF cùng các tệp dự án Scratch (`.sb3`, `.sprite3`) để tổng hợp đặc trưng ra đề từ cấp cơ sở đến cấp thành phố, khu vực và toàn quốc:

- **Đề thi chính thức các cấp (Word/PDF):**
  - Hội thi Tin học trẻ Toàn quốc: Vòng Khu vực 2024 (*Đoán từ tiếng Việt*), Vòng Sơ khảo 2025 Đợt 1 (*Nhận biết đồ vật*), Vòng Sơ khảo 2025 Đợt 2 (*Điều khiển ô tô tự lái*), Vòng Khu vực Miền Bắc – Miền Trung 2025 (*Nhận biết các con vật*), Vòng Khu vực Miền Nam 2025 (*Đoán tên đồ vật*), Chung kết Toàn quốc 2025 (*Phân biệt rau củ quả*), Vòng Sơ khảo 2026 Đợt 1 (*Ngã tư đường phố*).
  - Hội thi Tin học trẻ cấp Thành phố và Quận/Phường: TP Đà Nẵng 2025 (*Vượt mê cung*), TP Đà Nẵng 2026 (*Học từ vựng tiếng Anh – Lễ hội pháo hoa*) kèm Phiếu chấm điểm chi tiết, TP Hồ Chí Minh 2025 (*Mô phỏng hướng dẫn sử dụng tàu điện Metro*), UBND Phường Thanh Khê 2026 (*Robot vận chuyển hàng*).
  - Bộ sưu tập 19 bài thực hành Scratch trò chơi và mô phỏng (Bi-a, Tập gõ phím, Chuyển động bóng rổ, Mèo leo núi, Nhảy qua vực sâu, Ô tô thu gom rác, Đua xe, Chạy đua học toán, Cá bơi dưới nước, Cổ vũ chạy đua, Bút vẽ tự do, Trắc nghiệm con vật, Đoán số, Trái cây, Nối ô chữ, Luyện gõ hàng cơ sở, Giải toán nhanh).
- **Dự án mẫu Scratch (`.sb3` và `.sprite3`):** Đã giải nén `project.json` và `sprite.json` của 27 tệp `.sb3` và 4 tệp tài nguyên `.sprite3` (ví dụ `Đồ vật.sprite3`, `oto.sprite3`, `box.sprite3`, `machine.sprite3`) để thống kê số lượng nhân vật, trang phục, âm thanh, biến, danh sách, tin nhắn và tần suất khối lệnh.

---

## 2. Phân nhóm 6 dạng bài tiêu biểu của Bảng D1

Qua đối chiếu toàn bộ kho nguồn, các đề thi Bảng D1 tiểu học xoay quanh 6 nhóm kịch bản chính:

1. **Phần mềm học tập, đố vui và trắc nghiệm tương tác:** Có nhân vật dẫn chuyện (MC hoặc thầy/cô giáo), sinh câu hỏi hoặc chọn đối tượng ngẫu nhiên từ danh sách không trùng lặp, người học nhập câu trả lời hoặc bấm nút lựa chọn, có phản hồi đúng/sai, tính điểm, âm thanh và chuyển lượt.
2. **Nhận biết, phân loại và kéo thả / nhặt thả đối tượng:** Sử dụng bộ nhân vật nhiều trang phục, yêu cầu người chơi quan sát, dùng công cụ trợ giúp (nghe phát âm, mở mảnh ghép, xem gợi ý), kéo thả hoặc điều khiển nhân vật thu gom đúng nhóm vào ô quy định.
3. **Mô phỏng giao thông, quy trình và đời sống thực tế:** Mô phỏng hệ thống hoạt động có quy luật (đèn tín hiệu, chuyển động tàu xe, đóng mở cửa, rô-bốt vận chuyển hàng theo lối đi, quản lý năng lượng/pin và tránh va chạm).
4. **Trò chơi điều khiển, khéo léo và vượt chướng ngại vật:** Điều khiển nhân vật bằng phím mũi tên, phím cách hoặc chuột để di chuyển trên địa hình, nhảy vượt chướng ngại, thu thập vật phẩm, giữ thăng bằng hoặc hoàn thành đường đi trước khi hết giờ.
5. **Trò chơi ngôn ngữ, toán học và luyện gõ bàn phím:** Kết hợp chuyển động với rèn luyện phép tính nhanh, gõ phím đúng chữ cái xuất hiện, ghép đôi cặp thẻ hoặc đoán số theo phản hồi lớn hơn/nhỏ hơn.
6. **Công cụ vẽ sáng tạo và tương tác sân khấu (Pen / Đa cảnh):** Sử dụng nhóm lệnh Bút vẽ (Pen) hoặc chuyển đổi nhiều phông nền, chọn bảng màu, nét vẽ, trình diễn hoạt cảnh tương tác có nút điều khiển quay lại.

---

## 3. Cấu trúc chuẩn của một đề thi Bảng D1

Hầu hết đề thi Bảng D1 từ cấp trường đến cấp thành phố đều tuân theo bố cục thống nhất gồm 6 phần:

1. **Tiêu ngữ & thông tin đề thi:** Quốc hiệu (hoặc tên đơn vị tổ chức), tên kỳ thi, bảng "Tổng quan bài thi" (tên bài, tên tệp kết quả `D1.sb3`, điểm), thời gian làm bài và ô điền họ tên – số báo danh – phòng thi.
   - Ở cấp thành phố/quốc gia, thời gian thường là 120–150 phút.
   - Ở cấp trường và luyện tập định kỳ (chuẩn áp dụng trong ứng dụng này), thời gian là **60 phút** với độ dài yêu cầu vừa sức học sinh tiểu học.
2. **Câu chuyện mở đầu & mục tiêu giáo dục:** Đặt bối cảnh gần gũi, vui tươi (học tập, bảo vệ môi trường, an toàn giao thông, khám phá khoa học, lễ hội quê hương...) giúp học sinh hứng thú và hiểu rõ mục đích sản phẩm.
3. **Tài nguyên ban đầu:** Nêu rõ phông nền, nhân vật có sẵn trong tệp khởi đầu `.sb3` hoặc các tệp `.sprite3` cấp kèm (nếu có), cùng quy ước đặt tên tệp nộp bài (ví dụ `D1.sb3`).
4. **Phần 1 – Kịch bản cơ bản (bắt buộc):** Chia thành các yêu cầu đánh số rõ ràng:
   - Màn hình khởi động (tiêu đề, nút Bắt đầu, bố cục nhân vật).
   - Cơ chế điều khiển và tương tác chính (phím/chuột, chuyển động, va chạm, hỏi đáp).
   - Xử lý biến trạng thái (điểm số, lượt chơi, thời gian hoặc năng lượng) và điều kiện thắng/thua hoặc kết thúc bài học.
5. **Phần 2 – Mở rộng sáng tạo:** Đưa ra 2–4 gợi ý mở rộng có định hướng rõ ràng nhưng vẫn để học sinh tự do sáng tạo (tăng cấp độ/tốc độ, thêm hiệu ứng âm thanh – hình ảnh, thêm màn chơi phụ, nút trợ giúp, cá nhân hóa tên người chơi, nút chơi lại/quay về màn hình chính).
6. **Lưu ý nộp bài & tiêu chí chấm:** Nhắc học sinh kiểm tra chạy thử không lỗi và lưu đúng tên tệp.

---

## 4. Thang điểm và tiêu chí đánh giá

### 4.1. Tham chiếu Phiếu chấm điểm TP Đà Nẵng 2026 (thang 100 + 40 điểm)
- **Tính đúng và hoàn thiện (40/100):** Đầy đủ chức năng bắt buộc, trừ điểm mỗi giao diện chưa hoàn chỉnh.
- **Tính sáng tạo và khoa học (40/100):** Kịch bản gọn gàng, phân bổ khối lệnh hợp lý cho từng nhân vật, không làm hỏng dữ liệu gốc.
- **Tính thẩm mỹ (20/100):** Hình ảnh phù hợp lứa tuổi tiểu học, bố cục rõ ràng, dễ thao tác.
- **Phần mở rộng (tối đa 40 điểm thưởng):** Hệ thống cấp độ (10đ), hiển thị thông tin điểm/năng lượng/cấp độ (12đ), hiệu ứng/thông báo (10đ), cá nhân hóa lời chúc/tên người chơi (8đ).
- **Yêu cầu chung:** Có nút quay lại ở các màn hình, chương trình chạy ổn định không lỗi.

### 4.2. Chuẩn hóa thang 10,0 điểm áp dụng cho đề cấp trường (60 phút)
Để giáo viên dễ chấm, tổng hợp điểm và điều chỉnh linh hoạt trong ứng dụng, mọi đề thi trong ngân hàng D1 được chuẩn hóa đúng **10,0 điểm** (lẻ đến 0,25 hoặc 0,5 điểm):
- **Phần 1 – Kịch bản cơ bản (6,5 – 7,0 điểm):**
  - Thiết kế sân khấu, nhân vật, trạng thái khởi đầu đúng yêu cầu: **1,0 – 1,5 điểm**.
  - Điều khiển và tương tác cốt lõi hoạt động chính xác: **2,5 – 3,0 điểm**.
  - Xử lý logic điểm số / thời gian / lượt chơi / điều kiện kết thúc: **2,0 – 2,5 điểm**.
- **Phần 2 – Mở rộng sáng tạo (2,0 – 2,5 điểm):**
  - Hoàn thành tính năng mở rộng (cấp độ, trợ giúp, chơi lại, cá nhân hóa...): **1,5 – 2,0 điểm**.
  - Ý tưởng sáng tạo, hiệu ứng hình ảnh/âm thanh sinh động: **0,5 điểm**.
- **Thẩm mỹ, bố cục và độ ổn định (1,0 điểm):**
  - Giao diện cân đối, dễ hiểu, chương trình chạy mượt không treo/lỗi khối lệnh.

---

## 5. Thống kê các khối lệnh Scratch thường gặp (từ 27 tệp `.sb3`)

Kết quả giải nén `project.json` từ 27 dự án mẫu cho thấy tần suất sử dụng các nhóm khối lệnh như sau:

| Nhóm khối lệnh | Khối lệnh (opcode tiêu biểu) | Tần suất ghi nhận | Vai trò chính trong đề D1 |
|---|---|---:|---|
| **Biến số & Danh sách** | `data_setvariableto`, `data_changevariableby`, `data_itemoflist`, `data_addtolist`, `data_deletealloflist` | 979 | Lưu điểm, thời gian, năng lượng, trạng thái, danh sách câu hỏi/vật phẩm |
| **Phép toán** | `operator_equals`, `operator_random`, `operator_join`, `operator_gt`, `operator_lt`, `operator_and`, `operator_not` | 619 | So sánh kết quả, chọn ngẫu nhiên vị trí/câu hỏi, ghép lời thoại thông báo |
| **Điều khiển** | `control_if`, `control_if_else`, `control_wait`, `control_repeat_until`, `control_forever`, `control_repeat`, `control_stop`, bản sao (`clone`) | 512 | Rẽ nhánh điều kiện, vòng lặp trò chơi, đếm ngược, sinh nhiều đối tượng |
| **Sự kiện** | `event_whenbroadcastreceived`, `event_whenflagclicked`, `event_broadcast`, `event_whenthisspriteclicked`, `event_whenkeypressed` | 472 | Điều phối giữa nhiều màn hình, nút bấm và nhiều nhân vật |
| **Hiển thị** | `looks_hide`, `looks_show`, `looks_setsizeto`, `looks_sayforsecs`, `looks_switchcostumeto`, `looks_switchbackdropto`, `looks_nextcostume` | 320+ | Ẩn/hiện theo màn hình, đổi trang phục/phông nền, hội thoại nhân vật |
| **Chuyển động** | `motion_gotoxy`, `motion_movesteps`, `motion_pointindirection`, `motion_xposition`, `motion_ifonedgebounce`, `motion_setrotationstyle` | 210+ | Đặt vị trí xuất phát, di chuyển nhân vật, bật lại khi chạm cạnh |
| **Cảm biến & Âm thanh** | `sensing_touchingobject`, `sensing_touchingcolor`, `sensing_keypressed`, `sensing_askandwait`, `sensing_answer`, `sound_playuntildone` | 160+ | Kiểm tra va chạm, điều khiển phím mượt, nhập câu trả lời, phát âm thanh |
| **Mở rộng** | `pen` (Bút vẽ), `text2speech` (Chuyển văn bản thành giọng nói) | 2 dự án | Vẽ hình/bảng màu tự do hoặc đọc phát âm từ vựng |

---

## 6. Phân tầng độ khó 3 mức cho ngân hàng đề D1

| Tiêu chí | Mức Dễ (Cơ bản) | Mức Trung bình (Khá) | Mức Nâng cao (Giỏi / Đội tuyển) |
|---|---|---|---|
| **Số nhân vật & cảnh** | 2–3 nhân vật, 1–2 phông nền | 3–5 nhân vật, 2–3 phông nền (có màn chào & kết thúc) | 4–7 nhân vật hoặc dùng bản sao (Clone), đa màn hình |
| **Khối lệnh trọng tâm** | Sự kiện lá cờ/phím, di chuyển cơ bản, chạm đối tượng, 1–2 biến (Điểm, Thời gian), hỏi – đáp đơn giản | Phát/nhận tin nhắn (`broadcast`), đổi trang phục/phông nền, `nếu... thì... không thì`, đồng hồ đếm ngược, bản sao cơ bản | Danh sách (`List`) chọn ngẫu nhiên không trùng, nhiều trạng thái/cấp độ tăng dần, mô phỏng tương tác nhiều đối tượng, cảm biến màu/tọa độ, tự động hóa |
| **Tài nguyên khởi đầu** | `.sb3` đặt sẵn sân khấu và nhân vật cơ bản | `.sb3` khởi đầu kèm nhân vật nhiều trang phục hoặc `.sprite3` nạp thêm | `.sb3` khởi đầu + các `.sprite3` đa trang phục (bộ dữ liệu), bảng quy tắc rõ ràng |
| **Thời gian làm bài** | 60 phút | 60 phút | 60 phút (tập trung phần cốt lõi gọn, mở rộng phân hóa học sinh giỏi) |

---

## 7. Nguyên tắc biên soạn ngân hàng đề mới

1. **Cùng chuẩn nhưng khác hoàn toàn nội dung:** Kế thừa cấu trúc 2 phần, bảng tiêu chí chấm và nhóm khối lệnh đặc trưng của Bảng D1, nhưng 100% cốt truyện, tên đề, nhân vật và bối cảnh được sáng tác mới, không sao chép hay trùng lặp với bất kỳ đề tỉnh/quốc gia hoặc đề trường đã sử dụng.
2. **Ngôn ngữ trong sáng, giáo dục:** Dùng tiếng Việt chuẩn mực, thân thiện với học sinh tiểu học; không sử dụng tiếng lóng hay từ ngữ mang sắc thái bạo lực; thống nhất dùng từ "trò chơi" tiếng Việt.
3. **Tài nguyên chuẩn thư viện Scratch & chạy hoàn toàn ngoại tuyến:** Sử dụng nhân vật chủ đạo là chú mèo Scratch cùng bộ nhân vật/phông nền phong cách thư viện Scratch (giấy phép CC BY-SA 2.0), đóng gói sẵn trong ứng dụng để xuất tệp `.sb3` khởi đầu, `.sprite3` và `.sb3` đáp án mẫu mở trực tiếp được trên Scratch 3.
