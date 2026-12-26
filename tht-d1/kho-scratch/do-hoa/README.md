# Đồ họa Kho Scratch D1 — bộ mẫu trình thầy duyệt

Đợt mẫu theo yêu cầu MG, tối 22/12/2026. Thầy ưng nét vẽ rồi mới vẽ hết.

## Có trong đợt mẫu này

- `BANG_DO_HOA_90_BAI.md` — bảng gán nhân vật, vật phụ, phông nền cho 90 bài
  (10 bài mẫu S001, S051, S101, S151, S201, S251, S301, S351, S401, S451 giữ nguyên).
- `nhan-vat/` — 6 nhân vật, mỗi nhân vật 3 trang phục tạo cử động
  (1-dung, 2-buoc, 3-nhay): Bạn nhỏ, Bạn đồng hành, Thỏ, Rùa, Chim sẻ, Rô-bốt nhỏ.
  SVG 160 x 160, nền trong suốt, tâm nhân vật ở giữa khung.
- `phong-nen/` — 4 phông nền 480 x 360: Lớp học, Bến cảng, Khu vườn, Sân khấu nhạc.
- `index.html` — trang trình mẫu, mở trực tiếp để xem toàn bộ.
- `DONG_BO_GIAO_DIEN.md` — phương án đồng bộ giao diện Kho Scratch theo tht-d1
  (thầy bổ sung tối 22/12/2026), chờ thầy duyệt mới thi công.

## Chuẩn vẽ

- SVG tự vẽ, nhẹ (nhân vật khoảng 1–2 KB, phông nền khoảng 4–10 KB), mở được trong Scratch.
- Nét phẳng viền đậm cùng chuẩn 10 bài mẫu: mực `#23304b`, vàng `#ffbe22`,
  đỏ cam `#fa5938`, xanh lá `#38b878`, kem `#fffae5`.
- Không chữ trong hình, không emoji, không hiệu ứng mờ, không chép nhân vật có bản quyền.
- Hình tươi vui, hợp học sinh lớp 3 đến 5; nhân vật đủ thân, chân chạm đất.

## Phạm vi

Chỉ thêm thư mục `do-hoa/`. Không sửa `generator.js`, dữ liệu và giao diện chính;
phần ghép hình vào bài để Codex làm sau khi thầy duyệt mẫu.

## Bộ Pixar 3D chibi thầy đã duyệt (22/12/2026)

- `pixar3d/nhan-vat/`: 18 trang phục của 6 nhân vật, khung 320 x 320, nền trong suốt, chân chạm mốc chung. Mỗi tệp SVG chứa PNG tối ưu 192 màu; dung lượng khoảng 20–32 KB/tệp.
- `pixar3d/phong-nen/`: 4 phông 480 x 360; mỗi tệp SVG chứa JPEG tối ưu, khoảng 42–58 KB/tệp.
- `pixar3d/manifest.json`: dung lượng và kiểm alpha từng tệp; 4 góc nhân vật đều alpha 0.
- Tổng bộ Pixar khoảng 634 KB. Bộ SVG phẳng cũ giữ để đối chiếu, phần ghép vào bài ưu tiên bộ Pixar 3D chibi.
