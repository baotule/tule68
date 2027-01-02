# Xưởng Gỡ Lỗi (`tht-lab/`)

Phòng thí nghiệm gỡ lỗi Scratch và Python tiểu học (khối 3–5) hoạt động 100% ngoại tuyến, thuộc hệ sản phẩm Trường Tiểu học Huỳnh Ngọc Huệ.

## Cách mở ngoại tuyến
1. Giải nén gói ZIP (hoặc mở thư mục `tht-lab/`).
2. Mở trực tiếp `index.html` bằng trình duyệt bất kỳ (hỗ trợ cả `file://` và HTTP server, không cần mạng hay CDN).

## Cấu trúc mã nguồn
- `index.html`, `style.css`: Giao diện 3 màn (Màn chào → Kho bài → Phòng gỡ lỗi), 3 chủ đề sáng/tối/tự động, hỗ trợ giảm chuyển động.
- `core/python-vm.js`: Trình thông dịch tập con Python tiểu học có giới hạn (không dùng `eval`, chặn `import`/`sys`/`stdin`/`stdout`, giới hạn dòng/bước/thời gian).
- `core/scratch-vm.js`: Trình mô phỏng cây khối Scratch có cấu trúc có giới hạn (hỗ trợ điều kiện kết hợp `và`/`hoặc`, toán tử chia dư `%`, hoán đổi thứ tự khối).
- `core/verifier.js`: Bộ kiểm thử 4 ca gốc, kiểm trạng thái từng phần cho 16 bài Boss đa lỗi, tìm phản ví dụ và kiểm thử dữ liệu tự nhập đối chiếu oracle độc lập.
- `data/cases.js`: 20 hồ sơ gốc (10 Scratch `SC01–SC10` + 10 Python `PY01–PY10`, giữ nguyên bản).
- `data/cases-scratch-extra.js`, `data/cases-python-extra.js`: 80 hồ sơ mở rộng Giai đoạn 2 (`SC11–SC50`, `PY11–PY50`), gồm 16 bài Boss đa lỗi (2 lỗi độc lập), nâng tổng lên **100 hồ sơ** (50 Scratch + 50 Python, mỗi kho 20 Dễ · 20 Trung bình · 10 Nâng cao).
- `ui/covers.js`, `ui/covers-extra.js`, `ui/visualizers.js`, `ui/app.js`: 100 bìa SVG riêng, sa bàn động chuyên biệt (gồm tường 2 lớp 3D cho `SC50`) và bộ điều phối tương tác đa lỗi.
- `tests/verify-core.cjs`: Bộ kiểm thử Node + đối chiếu CPython (`python3`) thật cho toàn bộ 100 bài và ma trận 16 bài Boss đa lỗi.
- `DESIGN.md`, `CHECKPOINT.md`: Hồ sơ thiết kế Visual+ Signal · Motion UI 12.3 và bảng đối soát nghiệm thu chi tiết từng ca sửa thiếu/đủ.

## Chạy bộ kiểm lõi (yêu cầu Node.js ≥ 18 và Python 3)
```bash
node tests/verify-core.cjs
```

## Giai đoạn 3 — 200 hồ sơ (SC01–SC100, PY01–PY100)
- D giữ nguyên 100 hồ sơ đã nghiệm thu và bổ sung `data/cases-stage3.js`: 100 hồ sơ mới, mỗi lô 20, đúng 4 Dễ · 4 Trung bình · 2 Nâng cao mỗi kho. 20 boss mới có 2 lỗi độc lập tại 2 vị trí, 4 trạng thái kiểm.
- `ui/stage3-visuals.js`: 100 bìa SVG mới dựa trên vật thể ngữ nghĩa của bài, 31 kiểu vật thể và sa bàn chỉ hiển thị biến đang có trong snapshot; Motion UI 12.4 nhấn biến vừa thay đổi, giữ nguyên cảnh ở 100 bài cũ.
- `node tests/verify-core.cjs`: hồi quy toàn 200, 36 boss đa lỗi (16 cũ + 20 mới). `node tests/verify-stage3-alternatives.cjs`: 20 lời giải thay thế boss, đối chiếu Scratch mô hình/Python thật. Ghi kết quả nghiệm thu ở CHECKPOINT.md.
- Mở `index.html` từ thư mục giải nén. Hoạt động local/offline, không dùng mạng hay thư viện mới. Mô hình Scratch và tập con Python có giới hạn không phải VM đầy đủ. Gói và máy thật cần kiểm riêng.

### Giai đoạn 4 (300 hồ sơ)
SC101–150/PY101–150, 150 mỗi ngôn ngữ. Để kiểm: `node tests/verify-core.cjs`, `node tests/verify-stage4-custom.cjs`, `node tests/verify-stage4-alternatives.cjs`, `node tests/build-prediction-cache.cjs --check`. Khi thêm hồ sơ, dựng lại cache từ chương trình thật rồi kiểm lại; cache chỉ dùng khởi tạo câu hỏi/các ca bắt lỗi, không thay thế kiểm VM khi học. Chi tiết xem CHECKPOINT.md.

### Giai đoạn 5 (400 hồ sơ)
SC151–200/PY151–200, 200 mỗi ngôn ngữ. Kiểm: `node tests/verify-core.cjs`, `node tests/verify-stage5-custom.cjs`, `node tests/verify-stage5-alternatives.cjs`, `node tests/build-prediction-cache.cjs --check`. Lộ trình robot trực quan lấy x/y/hướng từ trace, dữ liệu dãy của Python hiện từng số; cache dựng bằng VM thực, không thay thế thao tác chạy. Xem CHECKPOINT.md.

### Giai đoạn 6 (500 hồ sơ)
SC201–250/PY201–250, 250 mỗi kho. Kiểm: `node tests/verify-core.cjs`, `node tests/verify-stage6-custom.cjs`, `node tests/verify-stage6-alternatives.cjs`, `node tests/build-prediction-cache.cjs --check`. Mã bit, phép tích lũy, từ/dãy và các bài điều khiển, sa bàn đọc trạng thái thực. Xem CHECKPOINT.md.

### Giai đoạn 7 (600 hồ sơ)
SC251–300/PY251–300, 300 mỗi kho. Kiểm: `node tests/verify-core.cjs`, `node tests/verify-stage7-custom.cjs`, `node tests/verify-stage7-alternatives.cjs`, `node tests/build-prediction-cache.cjs --check`. Tài nguyên, lịch, lưới, đường đi và xác thực mã; sa bàn theo dữ kiện/trace thật. Xem CHECKPOINT.md.

### Giai đoạn 8 (700 hồ sơ)
SC301–350/PY301–350, 350 mỗi kho. Kiểm: `node tests/verify-core.cjs`, `node tests/verify-stage8-custom.cjs`, `node tests/verify-stage8-alternatives.cjs`, `node tests/build-prediction-cache.cjs --check`. Bảo toàn nguồn lực, thứ hạng, quét sắp xếp, máy trạng thái, đo và kiểm mã. Xem CHECKPOINT.md.

### Giai đoạn 9 (800 hồ sơ)
SC351–400/PY351–400, 400 mỗi kho. Kiểm: `node tests/verify-core.cjs`, `node tests/verify-stage9-custom.cjs`, `node tests/verify-stage9-alternatives.cjs`, `node tests/build-prediction-cache.cjs --check`. Bàn chơi, hoàn tác, phản ví dụ, kiểm thử, mẫu hình, mã và chia nhóm. Xem CHECKPOINT.md.

### Giai đoạn 10 (900 hồ sơ)
SC401–450/PY401–450, 450 mỗi kho. Kiểm: `node tests/verify-core.cjs`, `node tests/verify-stage10-custom.cjs`, `node tests/verify-stage10-alternatives.cjs`, `node tests/build-prediction-cache.cjs --check`. Mạng điểm, ngưỡng điều khiển, ước/bội, bản ghi, tổ hợp. Xem CHECKPOINT.md.

### Giai đoạn 11 — Mốc 1.000 hồ sơ (SC01–SC500, PY01–PY500)
**500 Scratch + 500 Python**, 400 Dễ · 400 Trung bình · 200 Nâng cao. 50 trang mỗi kho và 100 trang gộp. Mỗi trang độc lập 4/4/2, trang Tất cả 5 Scratch + 5 Python (2/2/1 từng ngôn ngữ). 196 boss đa lỗi.
- Bổ sung 100 hồ sơ SC451–500/PY451–500: quyết định theo hai điều kiện, thuật toán điểm/vòng, đo lường, bản ghi, mã kiểm tra và kiểm thử tổng hợp. Bốn ca riêng, oracle, ba tầng gợi ý, giải thích và dữ liệu tự nhập; sa bàn theo dõi trạng thái đang chạy, bìa theo dữ liệu fixture. Giữ 900 hồ sơ cũ.
- Bài đa lỗi yêu cầu sửa độc lập tại hai vị trí, có ca phân biệt cho cả hai lỗi. Kiểm thay thế bằng chương trình khác, không chỉ sửa trùng mã mẫu.
- Kiểm: `node tests/verify-core.cjs`, `node tests/verify-stage11-custom.cjs`, `node tests/verify-stage11-alternatives.cjs`, `node tests/build-prediction-cache.cjs --check`.
- Giữ 3 chủ đề và thiết lập giảm chuyển động, nhận diện HNH, tiến độ local, không CDN hay thư viện mới. Mở bằng `index.html`; không yêu cầu mạng hay tài khoản. Scratch là mô hình khối và Python là tập con tiểu học có giới hạn, không phải Scratch VM hay CPython đầy đủ. CPython thật được dùng đối chiếu trên máy kiểm.
- Kết quả nghiệm thu và giới hạn ở CHECKPOINT.md. Đây là bản thử riêng trước phát hành; chưa port chính thức hai nhà.
