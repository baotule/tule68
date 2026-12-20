# D1 · THI THỬ 120 PHÚT — 750 ĐỀ

> **Trạng thái:** 500 đề đã duyệt (đợt 1 + đợt 2) giữ nguyên mã, nội dung, đáp án và tệp gốc. Lô 1 của đợt 3 thêm 250 đề theo 5 chủ đề mới (`83 Dễ`, `83 Trung bình`, `84 Nâng cao`). Sau lô này kho 120 phút có 750 đề, mỗi mức 250 đề. Hai lô sau chưa làm. Chưa gộp, chưa công bố lên trang chủ.

## 1. Phân bố

| Dòng nội dung | Đợt 1 (D/TB/NC) | Đợt 2 (D/TB/NC) | Tổng |
|---|---|---|---:|
| Robot & điều phối | 17/17/16 | 16/17/17 | 100 |
| Học tương tác | 17/16/17 | 17/17/16 | 100 |
| Dữ liệu & ra quyết định | 16/17/17 | 17/16/17 | 100 |
| Mô phỏng khoa học | 17/17/16 | 16/17/17 | 100 |
| Truyện tương tác | 17/16/17 | 17/17/16 | 100 |
| **Tổng** | 84/83/83 | 83/84/83 | **500** |

Dải mã đợt 2: `D1-120-E085..E167`, `M084..M167`, `H084..H166`.

## 1b. Đợt 3, lô 1 (250 đề mới)

| Chủ đề | Dễ | Trung bình | Nâng cao | Tổng |
|---|---:|---:|---:|---:|
| Trường em xanh, an toàn & trải nghiệm | 16 | 17 | 17 | 50 |
| Đọc, khám phá & sáng chế | 16 | 17 | 17 | 50 |
| Tết Việt, lễ hội & di sản | 17 | 16 | 17 | 50 |
| Tri ân & lịch sử quê hương | 17 | 16 | 17 | 50 |
| Công dân số nhí & trường học số | 17 | 17 | 16 | 50 |
| **Tổng lô 1** | **83** | **83** | **84** | **250** |

Dải mã: `D1-120-E168..E250`, `M168..M250`, `H167..H250`. Năm dòng cũ không đổi tên và không gộp vào nhóm mới. Ma trận: `MA_TRAN_DOT3_LO1.md`.

- 120 phút, đội 2 học sinh nộp chung 01 tệp `D1.sb3`; 250 đề kiểu Thanh Khê + 250 đề kiểu TP Đà Nẵng; PDF A4 đều 3 trang.
- Mô phỏng khoa học (đợt 2) đều ghi rõ "Quy ước đơn giản hóa:".

## 2. Cấu trúc thư mục
- `data/` — `exams_15.json`, `exams_lo1..5_*.json` (đợt 1), `exams_lo6..10_*_50.json` (đợt 2).
- `pdf/`, `goi-hoc-sinh/` (không đáp án), `goi-giao-vien/` (đáp án `.sb3`, hướng dẫn chấm, bảng thử).
- `assets/` — 90 nhân vật SVG (`D120-SP01..SP90`), 58 phông nền SVG (`D120-BG01..BG58`), kèm `MANIFEST_TAI_NGUYEN.md`.
- `RA_SOAT_CHONG_TRUNG.md` (đợt 1), `RA_SOAT_CHONG_TRUNG_DOT2.md` (đợt 2).
- `BANG_DOI_CHIEU_CO_CHE_LO1..10.md` — đối chiếu cơ chế; `BANG_KET_QUA_THU_*.md` — kết quả thử.

## 3. Lệnh kiểm định
```bash
python3 scripts/validate_d1.py          # kho 750 đề cũ (0 lỗi)
python3 scripts/validate_d1_120.py      # 750 đề: PDF, ZIP, SVG, AST & hành vi cốt lõi (0 lỗi)
python3 scripts/test_d1_120_runtime.py  # chạy 750/750 đáp án .sb3 trên bộ thông dịch Scratch 3 trong repo
```
