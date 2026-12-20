# BÁO CÁO HOÀN THÀNH SẢN PHẨM: SOẠN ĐỀ TIN HỌC TRẺ BẢNG D1 (ĐỢT 4 — TỔNG 750 ĐỀ)

**Đơn vị:** Trường Tiểu học Huỳnh Ngọc Huệ – Đà Nẵng  
**Tác giả:** Lê Bảo Tú – Giáo viên Tin học  
**Thư mục sản phẩm:** `tht-d1/` (nhánh `ant/tht-d1-dot4`, tách từ `main` mốc `3217e96` đã có 500 đề)  

---

## 1. Tổng quan đợt mở rộng 250 đề dài mới lạ (nâng tổng lên 750 đề)

Ứng dụng **Soạn Đề Tin Học Trẻ Bảng D1** chạy hoàn toàn ngoại tuyến bằng cách mở trực tiếp tệp `tht-d1/index.html`, giữ nguyên tuyệt đối giao diện, bố cục, màu sắc, phông chữ, luồng khóa PIN (`tht-d1/js/pin.js` không thay đổi) và toàn bộ 500 đề cũ trên `main`.

1. **Giữ nguyên 500 đề cũ và bổ sung đúng 250 đề dài mới lạ, độc đáo (tổng 750 đề):**
   - Đối chiếu từng đối tượng trong 500 đề cũ (`D1-E01..E167`, `D1-M01..M167`, `D1-H01..H166`) với mốc `main`: **500/500 giống hệt (0 thay đổi)**.
   - Bổ sung đúng **250 đề dài mới** (`format: "long"`, đánh mã nối tiếp: **84 Dễ** `D1-E168..E251`, **83 Trung bình** `D1-M168..M250`, **83 Nâng cao** `D1-H167..H249`), nâng tổng ngân hàng lên **750 đề** (`251 Dễ`, `250 Trung bình`, `249 Nâng cao`; gồm **600 đề dài 2–4 trang A4** và **150 đề chuẩn gọn**).
   - Khai thác 10 hướng sáng tạo mới lạ, không lặp lại cốt truyện/bối cảnh 500 đề cũ: **âm nhạc & nhịp điệu** (đàn tơ-rưng, mõ tre, nhảy sạp, piano 7 phím, ghi-phát lại giai điệu), **làm thủ công & vẽ hình học sáng tạo** (gấp thuyền giấy, chong chóng 8 cánh, thổ cẩm, gốm Bát Tràng, khắc tranh Đông Hồ số, đồng hồ mặt trời), **giải mật thư** (dịch chữ Caesar, tọa độ lưới, Morse, khóa Fibonacci, rương 3 ổ khóa), **trợ lý học tập mini** (xem giờ, đổi đơn vị, phân số trực quan, phép chia có dư, flashcard lặp lại), **điều khiển giao thông thông minh** (đèn tín hiệu đếm ngược, nhường làn xe cấp cứu, cảm biến mưa trơn, điểm mù xe lớn, bãi đỗ xe thông minh), **chăm sóc vườn cây & thời tiết** (tưới nhỏ giọt cảm biến, nhà kính dâu tây, aquaponics, dự báo thời tiết), **bảo vệ môi trường biển Đà Nẵng** (phi lao Liên Chiểu, Ghềnh Bàng, rạn san hô Hòn Sụp, bãi biển Xuân Thiều, rùa biển Sơn Trà, tàu quét rác cửa Hàn), **mô phỏng thí nghiệm khoa học vui** (chìm nổi, mạch điện nối tiếp/song song, lăng kính 7 sắc, kính tiềm vọng, núi lửa giấm – muối nở, tên lửa nước, sóng âm), **kể chuyện tương tác nhiều nhánh** (đồng hồ cát, thư trong chai, rừng đom đóm 3 kết thúc, thuyền giấy vượt đại dương) và **lễ hội truyền thống – thể thao – STEM – trợ năng** (Cầu Ngư, Quán Thế Âm, Bài Chòi, Ô ăn quan, ba môn phối hợp, thiết kế không dùng màu sắc làm dấu hiệu duy nhất).
   - **Phân hóa độ khó rõ rệt:** Dễ (thao tác và phản hồi trực tiếp, 2 hình SVG), Trung bình (điều kiện rẽ nhánh, 3 biến, thông điệp phát tin, 2 hình SVG), Nâng cao (4–5 nhân vật, 3 phông nền, nhiều biến hoặc danh sách, điều kiện lồng nhau, bản sao, Khối của tôi, thuật toán rõ ràng, 3 hình SVG có bước xử lý giữa).
2. **Bổ sung 583 hình minh họa SVG sắc nét in ấn (tổng 1.699 SVG):**
   - `84 Dễ × 2` = 168 hình · `83 Trung bình × 2` = 166 hình · `83 Nâng cao × 3` = 249 hình = **583 SVG mới**.
   - Không dùng `blur`, không đổ bóng mờ, không trong suốt; khối lệnh Scratch trong 83 hình bước xử lý giữa dùng chuẩn màu Scratch 3 (`#FFBF00` Sự kiện, `#4C97FF` Chuyển động, `#FF8C1A` Biến số).
3. **Đồng bộ thống kê hiển thị & bộ lọc VI/EN:**
   - Cập nhật màn chào (`750` kịch bản · `1.699` hình minh họa VI / `1,699` EN), bộ lọc **Đề dài (600)**, mức độ (`251/250/249`), 10 chủ đề và các nút soạn nhanh chạy đều trên toàn bộ 750 đề.

---

## 2. Bảng số lượng thực tế theo 10 chủ đề và 3 mức độ (Tổng 750 đề)

| STT | Chủ đề | Thêm mới (Dễ / TB / NC) | Tổng Dễ | Tổng TB | Tổng NC | Tổng cộng |
|---:|---|---:|---:|---:|---:|---:|
| 1 | Học tập & Đố vui | +30 (10 / 10 / 10) | 27 | 27 | 30 | **84** |
| 2 | Môi trường & Thiên nhiên | +30 (10 / 10 / 10) | 40 | 37 | 38 | **115** |
| 3 | An toàn & Kỹ năng sống | +25 (9 / 8 / 8) | 17 | 19 | 16 | **52** |
| 4 | Khoa học & Vũ trụ | +25 (9 / 8 / 8) | 19 | 19 | 18 | **56** |
| 5 | Nghệ thuật & Âm nhạc | +30 (10 / 10 / 10) | 30 | 28 | 30 | **88** |
| 6 | Thể thao & Khám phá | +20 (7 / 6 / 7) | 22 | 22 | 21 | **65** |
| 7 | Nhịp sống trường em | +20 (7 / 7 / 6) | 24 | 24 | 22 | **70** |
| 8 | Sách & Truyện tương tác | +25 (8 / 9 / 8) | 25 | 25 | 25 | **75** |
| 9 | Văn hóa & Quê hương Đà Nẵng | +25 (8 / 8 / 9) | 24 | 25 | 26 | **75** |
| 10 | Thiết kế cho mọi người | +20 (6 / 7 / 7) | 23 | 24 | 23 | **70** |
| **TỔNG** | **10 chủ đề** | **+250 (84 / 83 / 83)** | **251** | **250** | **249** | **750** |

- **Đề dài (2–4 trang A4):** **600 đề** (`201 Dễ`, `200 Trung bình`, `199 Nâng cao`).
- **Đề chuẩn gọn (cũ):** **150 đề** (`50 Dễ`, `50 Trung bình`, `50 Nâng cao`).
- **Tổng hình minh họa SVG trên đĩa:** **1.699 tệp** (`1.116` cũ + `583` mới).

---

## 3. Kết quả kiểm tra trước khi gửi

### 3.1. Kiểm duyệt tự động (`python3 scripts/validate_d1.py`) & chống trùng lặp
```text
Đã kiểm tra 750 đề: Dễ=251, Trung bình=250, Nâng cao=249 (Đề dài: 600, Chủ đề: 10) | Hình minh họa hợp lệ: 1699/1699
ĐẠT 0 LỖI! Toàn bộ 750 đề và 1699 hình minh họa D1 hợp lệ.
```
- **Đối chiếu 500 đề cũ với `main`:** **500/500 giống hệt (0 thay đổi)**.
- **Kiểm trùng lặp:** `0` mã đề trùng, `0` tên đề trùng trong cả 750 đề, `0` câu chuyện mở đầu trùng, `0` đề trùng tên hoặc sao chép nguyên văn đề nguồn.
- **Kiểm từ cấm & quy chuẩn:** `0` từ cấm (`đập`, `hot`, `game`, `games`, `lậu`, `ném`, `trộm`, `bắn`, không tên công cụ AI); `100%` thang điểm cộng đúng `10,0`; đủ 8 phần cho toàn bộ 600 đề dài; đủ quy tắc không dùng màu sắc làm dấu hiệu duy nhất trên toàn bộ đề *Thiết kế cho mọi người*.
- **Kiểm ngoại tuyến, bộ lọc & bộ test D1:** `offline=true` đạt `0` yêu cầu mạng ngoài; lọc Đề dài trả đúng `600`, lọc chuẩn gọn trả đúng `150`, toàn bộ trả đúng `750`; màn chào hiện đúng `750` và `1.699` (VI) / `1,699` (EN); `test-bank-and-scratch.cjs` (bao gồm cả kiểm rẽ nhánh `D1-M118`, `D1-H153`) và `test-export-and-history.cjs` (kiểm `D1-H244` Word/ZIP/History) vượt qua kiểm cú pháp & khẳng định trên Chrome Headless V8 (`0` lỗi).

### 3.2. Số trang PDF A4 của 3 đề mới đại diện (mỗi mức 1 đề)

| Mã đề | Tên đề | Chủ đề / Hướng mới | Mức độ | Số trang PDF A4 | Kiểm tra trực quan |
|---|---|---|---|---:|---|
| `D1-E168` | ĐÀN TƠ-RƯNG PHÍM SỐ | Nghệ thuật & Âm nhạc *(Âm nhạc & nhịp điệu)* | Dễ | **2 trang** | Đủ 2 hình rõ nét, 8 phần trọn vẹn, 0 trang trắng |
| `D1-M189` | NHƯỜNG LÀN XE CẤP CỨU | An toàn & Kỹ năng sống *(Giao thông thông minh)* | Trung bình | **3 trang** | Đủ 2 hình rõ nét, không cắt chữ hay hàng bảng |
| `D1-H202` | TÀU QUÉT RÁC CỬA HÀN | Môi trường & Thiên nhiên *(Biển Đà Nẵng)* | Nâng cao | **3 trang** | Đủ 3 hình (có bước giữa 3 khối chuẩn màu Scratch 3), kết thúc gọn trang 3 |

### 3.3. Kiểm chứng tệp Scratch 3 (`.sb3` / `.sprite3`)
- **Kiểm tự động 100% 750 đề (2.250 tệp `.sb3`/`.sprite3`):** Đạt **0 lỗi** (kiểm sâu ZIP, `project.json`, MD5 tài nguyên và đồ thị khối lệnh trên toàn bộ 250 đề mới).
- **Mở và chạy thử trực tiếp 3 tệp đáp án `.sb3` mới trên Scratch 3 (`https://scratch.mit.edu/projects/editor/`):**
  1. **`D1-E168_dap_an.sb3` (*ĐÀN TƠ-RƯNG PHÍM SỐ* · Dễ):** Nạp sạch, 0 khối lỗi, đủ 2 nhân vật (`Thanh đàn tre`, `Hiệu ứng phách sáng`) & 2 phông nền; bấm cờ xanh đồng hồ đếm ngược (`45 → 42`), nhân vật chuyển động & đổi hiệu ứng đúng kịch bản.
  2. **`D1-M189_dap_an.sb3` (*NHƯỜNG LÀN XE CẤP CỨU* · Trung bình):** Nạp sạch, 0 khối lỗi, đủ 4 nhân vật (`Xe cấp cứu ưu tiên`, `Cổng bệnh viện an toàn`, `Xe chưa kịp nhường làn`, `Nút Bắt đầu`) & 2 phông nền; bấm cờ xanh + `BẮT ĐẦU` chạy đồng hồ (`50 → 47`) và di chuyển bằng phím mũi tên mượt (`(-140,-90) → (-12,6)`).
  3. **`D1-H202_dap_an.sb3` (*TÀU QUÉT RÁC CỬA HÀN* · Nâng cao):** Nạp sạch, 0 khối lỗi, đủ 5 nhân vật (`Tàu gom rác năng lượng mặt trời`, `Chai nhựa & xốp nổi`, `Pin mặt trời (+2)`, `Bè gỗ lớn trôi nhanh`, `Nút Bắt đầu`) & 3 phông nền; bấm cờ xanh + `BẮT ĐẦU` sinh bản sao vật rơi, đồng hồ chạy (`60 → 58`), điều khiển mũi tên phải tàu di chuyển mượt (`x: 0 → 168`).

---

## 4. Cập nhật rà soát PR #27 (hình D1-M189, 25 đề Sách & Truyện tương tác, bảng thang điểm)

1. **Sửa 2 hình minh họa và chú thích `D1-M189` (*NHƯỜNG LÀN XE CẤP CỨU*):**
   - `tht-d1/assets/minh-hoa/D1-M189-1.svg` & `tht-d1/js/illust-gen.js`: vẽ riêng xe cấp cứu `115` có chữ thập đỏ và đèn ưu tiên trên đại lộ hai làn có vạch phân làn đứt đoạn (`LÀN 1 · ƯU TIÊN →`, `LÀN 2 · NHƯỜNG ĐƯỜNG →`) cùng xe phía trước đang tấp gọn nhường đường; chú thích *"Hình 1. Cảnh bắt đầu – Xe cấp cứu trên đường hai làn"*.
   - `tht-d1/assets/minh-hoa/D1-M189-2.svg` & `tht-d1/js/illust-gen.js`: vẽ tòa nhà **BỆNH VIỆN** (`CỔNG CẤP CỨU` + chữ thập đỏ) và xe cấp cứu `115` tới nơi an toàn; chú thích *"Hình 2. Kết quả mong đợi – Xe cấp cứu tới bệnh viện"*.
   - Xuất lại PDF A4 `D1-M189`: **3 trang**, hình rõ nét, chú thích khớp hình, không trang trắng, bảng thang điểm hiển thị đầy đủ (đồng thời phát hiện và sửa khóa `criterion` → `criteria` trên 1.667 mục thang điểm của 250 đề mới và bổ sung kiểm tra bắt buộc vào `scripts/validate_d1.py`).
2. **Nâng cấp kịch bản đáp án `.sb3` cho đủ 25 đề mới thuộc chủ đề *Sách & Truyện tương tác* (`tht-d1/js/scratch-gen.js`):**
   - **8 đề Dễ (`D1-E216`–`D1-E223`) & 9 đề Trung bình (`D1-M214`–`D1-M222`):** chờ người chơi chọn phím `1`/`2` qua 2 chặng (`control_repeat_until`), cập nhật biến riêng của từng đề (`Phút trân trọng`, `Điểm tình bạn`, `Độ sáng đèn` + phát tin `Đèn sáng rực`, `Mảnh ký ức`, `Khung giờ`, `Dũng cảm`, `Bài học quê hương`, `Chặng bay`, `Pin còn lại`) và rẽ nhánh `control_if_else` cho **2 phản hồi cuối và 2 giá trị `Kết thúc đã chọn` khác nhau rõ rệt** khi đạt mục tiêu (`>= 10` / `>= 16`) so với khi chưa đạt mục tiêu.
   - **8 đề Nâng cao (`D1-H213`–`D1-H220`):** rà riêng từng đề với 3 nhánh phím `1`/`2`/`3`, danh sách Scratch và biến riêng từng kịch bản, **mỗi đề có ít nhất 3 kết thúc riêng biệt** (tổng 62 kết thúc không trùng lặp trên cả 25 đề):
     - `D1-H213`: biến `Lòng tốt` & `Trí tuệ`, danh sách `Nhật ký hành trình` → 3 kết thúc (*Ánh sáng sẻ chia*, *Trí tuệ thắp lửa*, *Hòa điệu rừng đêm*).
     - `D1-H214`: biến `Độ bền giấy` & `Bạn đồng hành`, danh sách `Nhật ký hải trình` → 3 kết thúc (*Cập bến đảo ngọc*, *Gặp tàu lớn giữa khơi*, *Trở về bến quê bình yên*).
     - `D1-H215`: chọn 1 trong 3 thế giới sách (*Thiên văn* / *Cổ tích* / *Lịch sử*) + mini giải đố `askAndWait`, danh sách `Mảnh cảm hứng` → 3 kết thúc tác giả & 3 kết thúc tập sự riêng.
     - `D1-H216`: danh sách `Đầu mối` chống trùng (`listContains`), biến `Số đầu mối` → 3 kết thúc (*Đồng hồ reo vang đón lễ hội*, *Đồng hồ chạy lại nhịp chậm*, *Cần tìm thêm đầu mối xưởng cổ*).
     - `D1-H217`: 3 miền đất (`Sườn đồi nắng` / `Ven suối mát` / `Bồn hoa sân trường`) + biến `Sức sống mầm cây`, danh sách `Nhật ký gieo mầm` → 3 kết thúc hoa riêng + nhánh nhắc chăm lại khi thiếu sức sống.
     - `D1-H218`: 3 chủ đề trò chuyện + phát tin `Đổi thời gian` + danh sách `Ký ức` → 3 kết thúc (*Ngôi trường hạnh phúc tương lai*, *Dòng sông xanh nối bốn thế hệ*, *Làng nghề truyền thống vươn xa*).
     - `D1-H219`: tự chọn thứ tự 3 địa điểm, chống trùng bằng `listContains` trên danh sách `Âm thanh đã thu` → 3 kết thúc theo `Số âm thanh đã tìm` (3/2/1).
     - `D1-H220`: kết hợp `Tinh thần đồng đội` + `Độ xanh khu vườn` + danh sách `Kế hoạch nhóm 5A` → 3 kết thúc xếp loại (*Huy hiệu Vàng*, *Huy hiệu Bạc*, *Vườn mới nảy mầm — cần thêm chung tay*).
3. **Hạng mục bị chặn bởi môi trường (cần ghi nhận minh bạch):**
   - **Chạy trực tiếp 2 tệp test Node (`node tht-d1/test-bank-and-scratch.cjs` và `node tht-d1/test-export-and-history.cjs`):** Máy hiện chưa cài `node` trong hệ thống; đã cập nhật đầy đủ các khẳng định mới (bao gồm `D1-M189` và 25 đề *Sách & Truyện tương tác*) vào 2 tệp `.cjs` và kiểm cú pháp + chạy toàn bộ khẳng định tương đương trên V8 của Chrome Headless ngoại tuyến (`0` lỗi).
   - **Chạy thử trực tiếp các nhánh kết quả trên Scratch 3 qua trình duyệt:** Tác vụ trình duyệt chưa kết nối được Chrome DevTools do thiếu `DevToolsActivePort` (Chrome chưa mở hoặc chưa bật remote debugging tại `chrome://inspect/#remote-debugging`); 4 tệp `.sb3` đại diện (`D1-E216`, `D1-M214`, `D1-H213`, `D1-H219`) đã kiểm sâu cấu trúc ZIP/MD5/khối lệnh `0` lỗi và sẵn sàng chạy thử ngay khi bật kết nối Chrome.

