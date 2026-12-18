# BÁO CÁO HOÀN THÀNH SẢN PHẨM: SOẠN ĐỀ TIN HỌC TRẺ BẢNG D1 (ĐỢT 4)

**Đơn vị:** Trường Tiểu học Huỳnh Ngọc Huệ – Đà Nẵng  
**Tác giả:** Lê Bảo Tú – Giáo viên Tin học  
**Thư mục sản phẩm:** `tht-d1/` (nhánh `ant/tht-d1-dot4`, tách từ `main` sau PR #24)  

---

## 1. Tổng quan đợt bổ sung 200 đề (Đợt 4)

Ứng dụng **Soạn Đề Tin Học Trẻ Bảng D1** chạy hoàn toàn ngoại tuyến bằng cách mở trực tiếp tệp `tht-d1/index.html`, giữ nguyên nhận diện, giao diện mặc định, luồng mã PIN (`tht-d1/js/pin.js`) và toàn bộ 300 đề cũ đã duyệt trên `main`.

1. **Giữ nguyên 300 đề cũ và bổ sung đúng 200 đề mới (tổng 500 đề):**
   - Đối chiếu từng đề trong 300 đề cũ (`D1-E01..E100`, `D1-M01..M100`, `D1-H01..H100`) với mốc `main` sau PR #24: **300/300 giống hệt (0 thay đổi)**.
   - Bổ sung 200 đề dài chuẩn A4 (`D1-E101..E167`, `D1-M101..M167`, `D1-H101..H166`), nâng tổng ngân hàng lên **500 đề** (`167 Dễ`, `167 Trung bình`, `166 Nâng cao`), trong đó có **350 đề dài 2–4 trang A4** và **150 đề chuẩn gọn**.
   - Mỗi đề mới tuân thủ cấu trúc 60 phút, đủ 3 phần (cơ bản – mở rộng – sáng tạo), bảng nhân vật & phông nền, thang điểm cộng đúng `10,0`, tiêu chí chấm sáng tạo, gợi ý chấm + lỗi học sinh hay mắc và lưu ý nộp bài (*"Học sinh không tự chép bài ra USB, thầy chép giúp."*).
   - Tên đề 2–5 từ, IN HOA, không trùng lặp; câu chuyện và cơ chế tương tác riêng biệt (Dễ: thao tác và phản hồi trực tiếp; Trung bình: điều kiện, biến, bộ đếm hoặc thông điệp; Nâng cao: phối hợp nhiều trạng thái/nhiều nhân vật, vừa sức 60 phút).
2. **Bổ sung đúng 4 chủ đề mới (mỗi chủ đề 50 đề) vào Soạn đề & Ngân hàng (VI/EN):**
   - **Nhịp sống trường em** (`School Life`): 17 Dễ · 17 Trung bình · 16 Nâng cao (trực nhật, mượn đồ dùng, lịch sinh hoạt, hoạt động cùng thầy cô).
   - **Sách & Truyện tương tác** (`Interactive Books & Stories`): 17 Dễ · 16 Trung bình · 17 Nâng cao (lời thoại, lựa chọn nhánh, diễn biến/kết thúc thay đổi theo thao tác).
   - **Văn hóa & Quê hương Đà Nẵng** (`Da Nang Culture & Heritage`): 16 Dễ · 17 Trung bình · 17 Nâng cao (Cầu Rồng, Cầu Sông Hàn, Cầu Trần Thị Lý, Ngũ Hành Sơn, Làng đá Non Nước, Làng chiếu Cẩm Nê, Làng bánh tráng Túy Loan, Làng nước mắm Nam Ô, Thành Điện Hải, Bảo tàng Điêu khắc Chăm, Bán đảo Sơn Trà, Bãi biển Mỹ Khê, Đèo Hải Vân, Sông Cu Đê, Chợ Hàn, Bài Chòi, Thọ Quang — đã kiểm chứng chi tiết thực tế).
   - **Thiết kế cho mọi người** (`Design for Everyone`): 17 Dễ · 17 Trung bình · 16 Nâng cao (chỉ dẫn dễ thấy, lời đọc/phụ đề, thao tác bàn phím, hỗ trợ nhiều nhu cầu khác nhau; mọi đề đều nêu rõ và thiết kế **không dùng màu sắc làm dấu hiệu duy nhất**).
3. **Bổ sung 466 hình minh họa SVG mới (tổng 1.116 SVG):**
   - 134 đề Dễ & Trung bình mới × 2 hình (`-start.svg`, `-end.svg`) = 268 hình.
   - 66 đề Nâng cao mới × 3 hình (`-start.svg`, `-mid.svg`, `-end.svg`) = 198 hình.
   - Hình minh họa khớp chủ đề và yêu cầu (nhánh chọn `[1]/[2]` cho Sách & Truyện tương tác; ký hiệu hình dạng + chữ + phím tắt `● [1]`, `▲ [2]`, `■ [3]` & `Phụ đề: BẬT` cho Thiết kế cho mọi người; 3 khối chuẩn màu Scratch 3 `#FFBF00`/`#4C97FF`/`#FF8C1A` cho cảnh bước xử lý giữa); không lặp lại cùng một cảnh trong cùng đề.
4. **Cập nhật thống kê động & song ngữ VI/EN:**
   - Số liệu hiển thị trên màn chào (`500` kịch bản, `1116` hình minh họa) và bộ lọc ở cả Soạn đề (`#cfgTopic`) lẫn Ngân hàng (`#bankTopicFilter`) hiển thị đủ 10 chủ đề (6 cũ + 4 mới) theo dữ liệu thực tế ở cả tiếng Việt và tiếng Anh.

---

## 2. Bảng số lượng thực tế theo 10 chủ đề và 3 mức độ

| STT | Chủ đề | Dễ | Trung bình | Nâng cao | Tổng | Phân nhóm |
|---:|---|---:|---:|---:|---:|---|
| 1 | Học tập & Đố vui | 17 | 17 | 20 | 54 | Chủ đề cũ (giữ nguyên) |
| 2 | Môi trường & Thiên nhiên | 30 | 27 | 28 | 85 | Chủ đề cũ (giữ nguyên) |
| 3 | An toàn & Kỹ năng sống | 8 | 11 | 8 | 27 | Chủ đề cũ (giữ nguyên) |
| 4 | Khoa học & Vũ trụ | 10 | 11 | 10 | 31 | Chủ đề cũ (giữ nguyên) |
| 5 | Nghệ thuật & Âm nhạc | 20 | 18 | 20 | 58 | Chủ đề cũ (giữ nguyên) |
| 6 | Thể thao & Khám phá | 15 | 16 | 14 | 45 | Chủ đề cũ (giữ nguyên) |
| **Tổng cũ** | **6 chủ đề cũ** | **100** | **100** | **100** | **300** | **300/300 giống hệt `main`** |
| 7 | **Nhịp sống trường em** | 17 | 17 | 16 | **50** | Chủ đề mới (Đợt 4) |
| 8 | **Sách & Truyện tương tác** | 17 | 16 | 17 | **50** | Chủ đề mới (Đợt 4) |
| 9 | **Văn hóa & Quê hương Đà Nẵng** | 16 | 17 | 17 | **50** | Chủ đề mới (Đợt 4) |
| 10 | **Thiết kế cho mọi người** | 17 | 17 | 16 | **50** | Chủ đề mới (Đợt 4) |
| **Tổng mới** | **4 chủ đề mới** | **67** | **67** | **66** | **200** | **200 đề dài mới** |
| **TỔNG CỘNG** | **10 chủ đề** | **167** | **167** | **166** | **500** | **350 đề dài · 1.116 SVG** |

---

## 3. Kết quả kiểm tra tự động và kiểm chứng thực tế

### 3.1. Kiểm duyệt dữ liệu (`python3 scripts/validate_d1.py`)
```text
Đã kiểm tra 500 đề: Dễ=167, Trung bình=167, Nâng cao=166 (Đề dài: 350, Chủ đề: 10) | Hình minh họa hợp lệ: 1116/1116
ĐẠT 0 LỖI! Toàn bộ 500 đề và 1116 hình minh họa D1 hợp lệ.
```
- **Đối chiếu 300 đề cũ với `main`:** `300/300 IDENTICAL (0 CHANGES)`.
- **Kiểm từ cấm & bản quyền:** 0 từ cấm (`đập`, `hot`, `game`, `games`, `lậu`, `ném`, `trộm`, `bắn`, không tên công cụ AI), không dùng thông tin học sinh thật.
- **Kiểm bộ lọc VI/EN & chế độ ngoại tuyến (`offline=true`):** 0 yêu cầu mạng ngoài, 0 lỗi console, `pin.js` giữ nguyên 100%, 10 chủ đề khớp số lượng ở cả `#cfgTopic` và `#bankTopicFilter` cho cả VI và EN.
- **Bộ test D1 (`test-bank-and-scratch.cjs`, `test-export-and-history.cjs`):** Đã cập nhật cho 500 đề / 10 chủ đề / 1.116 SVG / đề mới `D1-H152` và kiểm cú pháp + chạy toàn bộ khẳng định tương đương trên Chrome V8 ngoại tuyến (`0` lỗi).

### 3.2. Số trang PDF A4 tải thực tế từ nút "Tải PDF (.pdf)" trong ứng dụng
Đã tải và kiểm tra hình ảnh từng trang cho 4 đề đại diện đủ 4 chủ đề mới ở cả 3 mức độ cộng thêm đề dài nhất toàn đợt:

| Mã đề | Tên sản phẩm | Chủ đề | Mức độ | Số trang PDF A4 | Kết quả kiểm tra trực quan |
|---|---|---|---|---:|---|
| `D1-E101` | TRỰC NHẬT LỚP SẠCH ĐẸP | Nhịp sống trường em | Dễ | **2 trang** | 2 hình rõ, không trang trắng, không cắt chữ/hàng bảng |
| `D1-M118` | KHU RỪNG HAI LỐI RẼ | Sách & Truyện tương tác | Trung bình | **3 trang** | 2 hình có lựa chọn `[1]/[2]`, dàn trang sạch, không cắt hàng |
| `D1-H135` | CẦU RỒNG SÔNG HÀN XANH | Văn hóa & Quê hương Đà Nẵng | Nâng cao | **3 trang** | Đủ 3 hình (có bước giữa), chữ rõ, bảng thang điểm trọn vẹn |
| `D1-H152` | PHÂN LOẠI ĐA GIÁC QUAN | Thiết kế cho mọi người | Nâng cao | **3 trang** | Đủ 3 hình ký hiệu đa giác quan, không trang trắng |
| `D1-H153` | BẢO TÀNG CHO MỌI NGƯỜI *(đề dài nhất, 9.357 ký tự)* | Thiết kế cho mọi người | Nâng cao | **3 trang** | Đủ 3 hình, kết thúc gọn cuối trang 3, không trang trắng thừa |

### 3.3. Kiểm chứng tệp Scratch 3 (`.sb3` / `.sprite3`)
- **Kiểm cấu trúc 100% 500 đề (1.500 tệp `.sb3`/`.sprite3`):** Đạt **0 lỗi** (đúng định dạng ZIP, đủ `project.json`, khớp MD5 tài nguyên, hợp lệ đồ thị khối lệnh).
- **Mở và chạy thử trực tiếp 4 tệp `.sb3` đáp án mới trên Scratch 3 (`https://scratch.mit.edu/projects/editor/`):**
  1. **`D1-E101_dap_an.sb3`** (*Nhịp sống trường em* · Dễ): Nạp sạch, 0 khối lỗi, 2 nhân vật (`Thùng rác lớp`, `Mảnh giấy vụn`), 2 phông nền; bấm cờ xanh chạy bình thường (`Thời gian` 45 → 43).
  2. **`D1-M118_dap_an.sb3`** (*Sách & Truyện tương tác* · Trung bình): Nạp sạch, 0 khối lỗi, 4 nhân vật (`Nhà thám hiểm nhí`, `La bàn truyện`, `Dấu hiệu lối đi`, `Nút Bắt đầu`), 2 phông nền; bấm cờ xanh + `BẮT ĐẦU` chuyển cảnh và tăng `Điểm` (0 → 2).
  3. **`D1-H135_dap_an.sb3`** (*Văn hóa & Quê hương Đà Nẵng* · Nâng cao): Nạp sạch, 0 khối lỗi, 5 nhân vật (`Thuyền vệ sinh sông`, `Chai nhựa trôi sông`, `Ngôi sao sông Hàn`, `Cành cây trôi nhanh`, `Nút Bắt đầu`), 3 phông nền; bấm cờ xanh + `BẮT ĐẦU` sinh bản sao, di chuyển mũi tên và tăng `Điểm` (0 → 4).
  4. **`D1-H152_dap_an.sb3`** (*Thiết kế cho mọi người* · Nâng cao): Nạp sạch, 0 khối lỗi, 5 nhân vật (`Thùng gắn 3 ký hiệu`, `Chai nhựa (Hình tròn ○)`, `Hộp giấy (Hình thoi ◇)`, `Vật nguy hiểm (Dấu ×)`, `Nút Bắt đầu`), 3 phông nền; bấm cờ xanh + `BẮT ĐẦU` sinh bản sao, di chuyển trái/phải và tăng `Điểm` (0 → 3).

---

## 4. Hạng mục chưa kiểm tra hết (ghi nhận minh bạch)

- **Chạy trực tiếp qua lệnh `node`:** Máy hiện tại không cài sẵn lệnh `node` trong `PATH`, nên `test-bank-and-scratch.cjs` và `test-export-and-history.cjs` đã được kiểm cú pháp và chạy toàn bộ khẳng định tương đương bằng công cụ V8 trong Chrome Headless ngoại tuyến; cần chạy lại `node tht-d1/test-bank-and-scratch.cjs` và `node tht-d1/test-export-and-history.cjs` trên máy có Node.js nếu muốn đối chiếu trực tiếp.
- **Kiểm thủ công toàn bộ 200 tệp PDF và 200 tệp `.sb3` mới:** Đã kiểm tự động 100% cấu trúc 500 đề / 1.500 tệp Scratch / 1.116 SVG; việc xuất PDF trực quan thực hiện trên 5 đề mẫu (đủ 4 chủ đề mới, 3 mức độ và đề dài nhất) và việc mở trực tiếp trên trình soạn thảo Scratch 3 trực tuyến thực hiện trên 4 tệp `.sb3` đại diện 4 chủ đề mới.
