# CHECKPOINT.md — XƯỞNG GỠ LỖI · GIAI ĐOẠN 2 (VÒNG 2: NÂNG CHIỀU SÂU)

> Hồ sơ đối soát nghiệm thu vòng 2 trên nhánh `tht-lab/giai-doan-2` (PR #87, base `tht-lab/giai-doan-1` tại head `3fdbe12e20c7e3bdcd7468bb72058e4f8efa212e`, tiếp nối vòng 1 `7c881cc`).

---

## 1. Xác nhận phạm vi & bảo toàn mốc cũ
- **Repo**: `lebaotu/tule68` — chỉ sửa trong `tht-lab/`.
- **20 bài gốc (`SC01–SC10`, `PY01–PY10`)**: Tệp `tht-lab/data/cases.js` **0 dòng thay đổi** (`git diff tht-lab/data/cases.js` rỗng). Nguyên vẹn dữ kiện, 4 ca kiểm gốc, lời giải, mô phỏng và tương thích dữ liệu tiến độ M0.2 (`debuglab-v1:*`).
- **Tỷ lệ kho học liệu**: Đúng **100 mã** (`SC01–SC50`, `PY01–PY50`), 5 lô × 20 bài (mỗi ngôn ngữ 4 Dễ · 4 Trung bình · 2 Nâng cao).
- **Không chạm**: `main`, nhánh/nhà `baotule`, 11 sản phẩm hiện có, không mở cổng mã băm 8 số, không cài thư viện/CDN ngoài.
- **Logo HNH (`tht-lab/logo-truong.png`)**: Nguyên byte `SHA-256: 74965d6f778d4b73a4cc95b589871dc0b47b7d2d52c55062ca526fff46d70193`.

---

## 2. Hạng mục 1 — 16 bài Boss đa lỗi thật (2 lỗi độc lập tại 2 dòng/khối khác nhau)

### 2.1. Schema đa lỗi & kiểm trạng thái từng phần
- **Schema mở rộng** (tương thích ngược 100% với 84 bài đơn lỗi):
  - `multiBug: true`, `suspectLines` / `suspectBlockIds` (mảng 2 vị trí lỗi độc lập).
  - `bugs: [{ id: 'A' | 'B', label, line | blockId, catchTests: number[], hint, fixBlock | applyFix, detectFixed? }]`.
- **Bộ kiểm (`core/verifier.js`)**:
  - `Verifier.getPartialFixProgram(caseDef, bugIds)`: dựng chính xác 4 trạng thái `raw` (`[]`), `onlyA` (`['A']`), `onlyB` (`['B']`), `both` (`['A', 'B']`).
  - `Verifier.inspectBugs(caseDef, program, verifyResult)`: gắn `summary.bugStatus` gồm `isMultiBug`, `fixedCount`, `total`, `allFixed`, `partial`, và danh sách trạng thái từng lỗi (`items`).
  - **Bảo vệ ưu tiên lỗi thừa dòng in**: Nếu học sinh sửa đủ/một phần nhưng in thừa dòng (`extraLines === true`), `bugStatus.partial` bắt buộc bằng `false` và hệ thống báo trạng thái `fail` (*Thừa dòng in*), không bị che lấp bởi trạng thái bán phần.
- **Giao diện (`ui/app.js`, `index.html`, `style.css`)**:
  - Huy hiệu `2 lỗi` trên thẻ kho bài (16/100 thẻ) và `2 lỗi cần sửa` trong đầu bài.
  - Bảng **Theo dõi 2 lỗi độc lập** (`#multiBugPanel`): hiển thị thanh tiến độ `0/2 → 1/2 → 2/2`, trạng thái từng lỗi (`Cần sửa` / `✓ Đã sửa`), nút **Mở Ca X bắt lỗi** riêng cho từng lỗi, và nút **Gợi ý lỗi A / B** tách biệt.
  - Trạng thái bán phần (`partial`) **không** ghi nhận hoàn thành tiến độ (`progress[id]` chỉ ghi khi `allPass === true`, tức 2/2 lỗi và 4/4 ca đạt).

### 2.2. Bảng bằng chứng thực thi từng ca sửa thiếu / đủ cho toàn bộ 16 bài Boss
*(Kết quả đo trực tiếp từ `node tht-lab/tests/verify-core.cjs` — toàn bộ 8 Boss Python đối chiếu 100% CPython `python3` thật trên cả 4 trạng thái `raw / onlyA / onlyB / both`, và toàn bộ `catchTests` đều được khẳng định bắt trượt khi lỗi tương ứng chưa được sửa.)*

| Mã | Ngôn ngữ | Lỗi A (vị trí & bản chất) | Ca bắt A | Lỗi B (vị trí & bản chất) | Ca bắt B | Gốc (`0/2`) | Chỉ sửa A (`1/2`) | Chỉ sửa B (`1/2`) | Sửa đủ A+B (`2/2`) |
|---|---|---|---|---|---|---|---|---|---|
| **SC19** | Scratch | Khối #4: biên dưới `nhiệt > 20` bỏ sót `20°C` (đúng: `≥ 20`) | Ca 1 (`20`) | Khối #6: biên trên `nhiệt ≥ 30` ghi đè mức `30°C` thành 2 (đúng: `> 30`) | Ca 2 (`30`) | `2/4` ❌ | `3/4` ⚠️ partial | `3/4` ⚠️ partial | **`4/4` ✅** |
| **SC20** | Scratch | Khối #4: tiến `2 ô` thay vì `1 ô` dọc trục `y` | Ca 1, 3 | Khối #5: rẽ trái `-90°` thay vì rẽ phải `+90°` vào trục `x` | Ca 1, 2 | `1/4` ❌ | `0/4` ⚠️ partial | `1/4` ⚠️ partial | **`4/4` ✅** |
| **SC29** | Scratch | Khối #2: khởi tạo `tổng = 6` thay vì `0` | Ca 1, 2 | Khối #5: lọc `cột % 2 = 1` (lẻ) thay vì `cột % 2 = 0` (chẵn) | Ca 1, 3 | `1/4` ❌ | `1/4` ⚠️ partial | `0/4` ⚠️ partial | **`4/4` ✅** |
| **SC30** | Scratch | Khối #2: khởi tạo `pin = 0` thay vì `2` (nhân đôi luôn ra 0) | Ca 1, 2 | Khối #5: điều kiện trần `pin < 20` ngược chiều (đúng: `pin > 20`) | Ca 1, 3 | `0/4` ❌ | `1/4` ⚠️ partial | `0/4` ⚠️ partial | **`4/4` ✅** |
| **SC39** | Scratch | Khối #5: tính tọa độ `hàng × cột` thay vì `hàng + cột` | Ca 2 (`2`) | Khối #6: lọc `tổng % 2 = 1` (trắng) thay vì `tổng % 2 = 0` (đen) | Ca 1, 3 | `1/4` ❌ | `2/4` ⚠️ partial | `1/4` ⚠️ partial | **`4/4` ✅** |
| **SC40** | Scratch | Khối #2: khởi tạo `điểm = 1` thay vì `0` | Ca 1, 3 | Khối #4: cộng cố định `+1` thay vì `+bước` (tổng bậc thang) | Ca 1, 2 | `0/4` ❌ | `2/4` ⚠️ partial | `0/4` ⚠️ partial | **`4/4` ✅** |
| **SC49** | Scratch | Khối #3: số chẵn đầu `k = 1` (lẻ) thay vì `k = 2` | Ca 1, 2 | Khối #6: tăng `k + 1` thay vì `k + 2` | Ca 2, 3 | `1/4` ❌ | `2/4` ⚠️ partial | `1/4` ⚠️ partial | **`4/4` ✅** |
| **SC50** | Scratch | Khối #4: vòng trong `Lặp lại 2 lần` thiếu cột 3 (đúng: `3 lần`) | Ca 1, 2 | Khối #5: `Thay đổi gạch +1` thiếu lớp 2 (đúng: `+2` viên/ô) | Ca 1, 2 | `1/4` ❌ | `1/4` ⚠️ partial | `1/4` ⚠️ partial | **`4/4` ✅** |
| **PY19** | Python | Dòng 2: `gt = 0` (tích luôn bằng 0, đúng: `gt = 1`) | Ca 1 (`4`) | Dòng 3: `range(1, n)` dừng ở `n - 1` (đúng: `range(1, n + 1)`) | Ca 2, 4 | `0/4` ❌ | `2/4` ⚠️ partial | `0/4` ⚠️ partial | **`4/4` ✅** |
| **PY20** | Python | Dòng 4: thiếu `'o'` trong `'aeiu'` (đúng: `'aeiou'`) | Ca 1, 3 | Dòng 6: thiếu `'O','U'` trong `'AEI'` (đúng: `'AEIOU'`) | Ca 2, 3 | `0/4` ❌ | `2/4` ⚠️ partial | `2/4` ⚠️ partial | **`4/4` ✅** |
| **PY29** | Python | Dòng 3: nhánh `n == 0` in `0` thay vì `1` chữ số | Ca 1 (`0`) | Dòng 8: `n = n // 100` bỏ nhảy 2 chữ số (đúng: `n // 10`) | Ca 2, 4 | `1/4` ❌ | `2/4` ⚠️ partial | `3/4` ⚠️ partial | **`4/4` ✅** |
| **PY30** | Python | Dòng 6: lọc `d % 2 == 1` (lẻ) thay vì `d % 2 == 0` (chẵn) | Ca 1, 2 | Dòng 7: `tong = tong + 1` (đếm) thay vì `tong = tong + d` (tổng) | Ca 1, 3 | `0/4` ❌ | `1/4` ⚠️ partial | `0/4` ⚠️ partial | **`4/4` ✅** |
| **PY39** | Python | Dòng 3: `range(1, n)` bỏ sót `n` (đúng: `range(1, n + 1)`) | Ca 1, 3 | Dòng 4: dùng `or` thay vì `and` (bội chung 2 và 3) | Ca 1, 2 | `0/4` ❌ | `0/4` ⚠️ partial | `1/4` ⚠️ partial | **`4/4` ✅** |
| **PY40** | Python | Dòng 6: `range(3, n)` thiếu lượt cuối (đúng: `range(3, n + 1)`) | Ca 1, 4 | Dòng 8: `a = c` nhảy cóc Fibonacci (đúng: `a = b`) | Ca 1, 2 | `2/4` ❌ | `2/4` ⚠️ partial | `1/4` ⚠️ partial | **`4/4` ✅** |
| **PY49** | Python | Dòng 3: `range(1, n)` bỏ sót ước chính nó `n` (đúng: `range(1, n + 1)`) | Ca 1, 2 | Dòng 5: `tong = tong + 1` (đếm ước) thay vì `tong = tong + i` (tổng ước) | Ca 1, 3 | `0/4` ❌ | `1/4` ⚠️ partial | `0/4` ⚠️ partial | **`4/4` ✅** |
| **PY50** | Python | Dòng 4: thiếu `and i % 10 != 0` có ngoặc `(...)` loại bội 10 | Ca 2, 3 | Dòng 5: `tong = tong + 1` thay vì `tong = tong + i` | Ca 1 (`5`) | `1/4` ❌ | `1/4` ⚠️ partial | `2/4` ⚠️ partial | **`4/4` ✅** |

---

## 3. Hạng mục 2 — Khử trùng cơ chế toàn kho 100 bài (giữ ID & tỷ lệ 4/4/2)

Các cụm trùng cơ chế ở vòng 1 (`SC20/29/39` lặp số cột; `SC05/16/28/37/47` lặp ghi đè biến cộng dồn; `SC19/30` lặp nhân lặp) đã được thay bằng cơ chế lỗi và mục tiêu học thật khác biệt:

| Nhóm trùng trước đây | Mã bài | Cơ chế & mục tiêu học MỚI | Kỹ năng gỡ lỗi mới |
|---|---|---|---|
| **Cụm lặp số cột (`SC20/29/39`)** | **SC20** | Robot đi chữ L 2D `(y = n, rẽ +90°, x = 2)` | Tọa độ 2D `(x, y)` + bước/góc rẽ (2 lỗi) |
| | **SC29** | Lưới `n × 4` chỉ cộng trọng số cột chẵn (`2 + 4 = 6n`) | Vòng lặp lồng + điều kiện `cột % 2 = 0` (2 lỗi) |
| | **SC39** | Bàn cờ caro `n × 3` đếm ô đen `(hàng + cột) % 2 = 0` | Vòng lặp lồng + tọa độ 2 chiều + tính chẵn lẻ (2 lỗi) |
| **Cụm ghi đè cộng dồn (`SC05/16/28/37/47`)** | *(SC05 giữ nguyên gốc)* | — | Bảo toàn 100% bài gốc M0.2 |
| | **SC16** | Cảm biến điều hòa vùng an toàn `18 ≤ t ≤ 26` | Điều kiện kết hợp **`và`** hai đầu biên |
| | **SC28** | Máy nhân đôi thưởng `2n + 3` bị xếp `+3` trước `×2` | **Lỗi trình tự khối** (dùng nút `Đưa lên ↑` / `Đưa xuống ↓`) |
| | **SC37** | Bể nước xả cạn có sàn an toàn `≥ 0` (kẹp không âm) | **Biến trạng thái kẹp sàn** (state clamping `nước < 0 → 0`) |
| | **SC47** | Robot quét hình chữ nhật dịch nhầm trục `x` thay vì `y` | **Tọa độ 2D** (nhầm trục hoành/tung khi tính `x × y`) |
| **Cụm nhân lặp (`SC19/30`)** | **SC19** | Nhiệt kế 3 mức (`<20` / `20..30` / `>30`) | Phân khoảng 3 mức hai biên độc lập (2 lỗi) |
| | **SC30** | Pin nhân đôi có trần bảo vệ `≤ 20` (`min(20, 2·2^n)`) | Khởi tạo nhân + **biến trạng thái kẹp trần** (2 lỗi) |
| **Các bài Trung bình mở rộng đa dạng** | **SC27** | Robot đi chéo 2D `(x+1, y+1)` thiếu trục `y` | Đồng bộ 2 trục tọa độ trong vòng lặp |
| | **SC35** | Vé ưu tiên trẻ nhỏ hoặc người cao tuổi (`tuổi ≤ 6 hoặc ≥ 60`) | Điều kiện kết hợp **`hoặc`** (sửa nhầm `và` → `hoặc`) |
| | **SC36** | Cộng dãy chẵn trong vòng lặp bị đảo thứ tự `bậc + 2` trước `tổng + bậc` | **Lỗi trình tự trong thân vòng lặp** (`Đưa lên ↑` / `Đưa xuống ↓`) |
| | **SC45** | Vòng lặp tích điểm + thưởng thêm khi `lượt ≥ 5` | Kết hợp vòng lặp & nhánh điều kiện theo biến đếm `lượt` |
| | **SC46** | Thẻ chuyên cần kiểm nhầm biến `điểm` thay vì `buổi` | **Nhầm biến trạng thái** (`điểm` vs `buổi`) |
| | **SC48** | Hộp quà vé chẵn sai phần dư `vé % 2 = 1` | Toán tử **chia dư (`%`)** trong Scratch |
| | **PY37** | Cờ phát hiện số chẵn bị nhánh `else: co = 0` xóa mất | **Biến cờ trạng thái (flag)** trong vòng lặp Python |
| | **PY46** | Tổng số chẵn đoạn `[a, b]` cộng nhầm biên `a` thay vì biến chạy `i` | Phân biệt biến chạy vòng lặp với tham số đầu vào |

---

## 4. Hạng mục 3 — Rà soát Bìa SVG, Sa bàn ngữ nghĩa & Motion UI 12.3

1. **SC50 (Tường gạch 3 cột × 2 lớp dày)**:
   - **Bìa (`ui/covers-extra.js` → `brick2LayerCover`)**: Vẽ rõ 2 lớp gạch 3D lệch chiều sâu (`×2` trên mỗi ô), cột `n hàng` bên trái và chú thích `n × 3 cột × 2 lớp = 6n viên`.
   - **Sa bàn (`ui/visualizers.js` → `renderGrid` với `layers: 2`)**: Quét vết thực thi (`maxRowsRun`, `maxColsRun`) giữ nguyên trạng thái các ô đã xây ngay cả ở bước `Nói gạch` cuối cùng; phân biệt rõ từng lỗi:
     - Chỉ sửa số cột (`1/2 lỗi`): 3 ô hiện **lớp trước màu hổ phách `1/2 lớp`**, lớp sau còn viền nét đứt rỗng.
     - Sửa đủ 2 lỗi (`2/2 lỗi`): cả 3 cột × `n` hàng hiện **khối 3D 2 lớp xanh ngọc `2 lớp`** kèm công thức `n hàng × 3 cột × 2 lớp`.
2. **Kiểm định hộp chữ SVG (`getBBox()`) tự động**:
   - Đã quét toàn bộ **100/100 bìa SVG** trên DOM thật (10 trang *Tất cả*) và **7 sa bàn đặc trưng** (`SC50, SC39, SC29, SC20, SC19, SC30, SC37`): **0 chữ bị cắt/tràn khỏi `viewBox`**.
3. **Motion UI 12.3 (Chuyển động đa lỗi & hoán đổi khối)**:
   - `orbPartialBreathe`: Status Particle Orb hiện trạng thái bán phần (`data-state="partial"`) với vòng cung hổ phách thở nhẹ khi mới sửa 1/2 lỗi, chỉ co tụ và vẽ dấu tích xanh ngọc (`stroke-dashoffset`) khi đạt đủ 2/2 lỗi và 4/4 ca.
   - `bugUnlockPop` + `bugTickDraw`: Thẻ lỗi mới gỡ bật nảy lò xo tinh tế kèm vẽ dấu tích xác nhận; thanh tiến độ đa lỗi dùng `transform: scaleX(...)`.
   - `blockSwapSpring`: Phản hồi lò xo khi hoán đổi thứ tự khối Scratch bằng nút `Đưa lên ↑` / `Đưa xuống ↓` (`SC28`, `SC36`).
   - Toàn bộ hoạt ảnh chỉ dùng `transform`, `opacity`, `stroke-dashoffset` và tắt hoàn toàn khi bật `prefers-reduced-motion: reduce` hoặc nút `Giảm chuyển động` (`html[data-reduce="yes"]`).

---

## 5. Hạng mục 4 — Kết quả Hồi quy & Giới hạn kiểm thử

### 5.1. Kiểm thử tự động đã đạt (0 lỗi)
- **Kiểm cú pháp (`node --check`)**: 100% tệp `.js`/`.cjs` trong `tht-lab/` hợp lệ.
- **Bộ kiểm lõi (`node tht-lab/tests/verify-core.cjs`)**:
  - **11.575 khẳng định PASS** (`cases: 100`, `multiBosses: 16`).
  - **1.264 lượt chạy hướng dẫn** deterministic (84 bài đơn lỗi × 3 phương án × 4 ca + 16 Boss × 4 trạng thái × 4 ca).
  - **632 lần đối chiếu CPython (`python3`) thật** + **32 lượt lời giải Python thay thế** (kể cả `PY20`, `PY50` đa lỗi) + **8 ca tương đương ngữ nghĩa CPython** = khớp 100%.
  - **100/100 ca dữ liệu tự nhập mẫu** + **6.889 lượt quét dữ liệu tự nhập hợp lệ mở rộng** trên cả 100 bài = **0 lỗi, 0 tràn bước**.
  - **18 ca chặn cú pháp/an toàn**, **2 ca hoán đổi khối (`SC28`, `SC36`) + chặn đẩy vượt khối mũ (`hat`)**, và hồi quy `PY01`/`PY50` in thừa `print(999)` bị từ chối rõ ràng.
- **Trình duyệt Chromium ngoại tuyến (`file://`, Playwright)**:
  - **125 khẳng định PASS**, **0 lỗi console/pageerror**.
  - **18 cấu hình** (`390/820/1280 × petrol/fern/copper × light/dark`): **0 tràn ngang**, nút `46×46px`, SVG `22×22px`, chỉ báo tab lệch ≤ 3px khi đổi nhanh.
  - **100/100 bìa SVG** có cảnh riêng và `getBBox()` **0 lỗi tràn chữ**; **16/16 huy hiệu `2 lỗi`**; tương tác thực tế `SC50` (`0/2 → 1/2 partial → 2/2 pass`), `PY50` (`Tab/Shift+Tab`, `print(999)` fail, `1/2 partial`, `2/2 pass` đồng bộ tức thì), `SC28` (`Đưa xuống ↓` đạt 4/4), nút `Giảm chuyển động`, và tương thích tiến độ M0.2 (`debuglab-v1:*`).

### 5.2. Hạng mục chưa kiểm trên phần cứng vật lý (báo rõ)
- Chưa kiểm trên **trình duyệt Safari thật** (macOS / iOS WebKit).
- Chưa kiểm trực tiếp trên **iPhone, iPad, MacBook thật** và **máy Windows phòng Tin học** (bao gồm đo 60 FPS thực địa và thao tác chạm thật trên màn hình cảm ứng).

## 6. D nghiệm thu độc lập và hoàn thiện giao diện (02/01/2027)
- Nền An: PR #87, 8f2709a8f7ecd2589769872ce1738f1b2933fb98. D chỉ chỉnh index.html, style.css, ui/app.js, ui/visualizers.js: hai thẻ lỗi không lộ dòng/khối trước khi học sinh tự chọn hoặc chủ động mở gợi ý; dự đoán độc lập từ kết quả mã gốc, tình huống dự đoán của An được giữ đầy đủ trong mục gợi ý có thể mở. Sa bàn cửa SC48 xuống dòng chữ theo kích thước khung.
- Giữ nguyên toàn bộ data/, core/, 100 bìa SVG, 20 bài gốc, logo và 3 chủ đề. Không thêm thư viện/mã ngoài.
- Chạy lại 11.575 kiểm định lõi; 1.264 lượt hướng dẫn; đủ 16 boss × 4 trạng thái (gốc, chỉ A, chỉ B, cả hai), 25.529 ca tự nhập hợp lệ đối chiếu oracle, 0 sai. 100 bìa có SVG riêng. Xác nhận chọn đủ 2 lỗi ở 2 vị trí và ca bắt lỗi của từng lỗi đúng.
- Chromium cloud qua bản cục bộ: 3.187 kiểm giao diện, 0 thất bại, 18 cấu hình 390/820/1280 × 3 chủ đề × sáng/tối; 100/100 bài từ mã sai đến mã đúng, chạy 4 fixture, tua, custom; boss 0/2→1/2→2/2, tiến độ không tăng khi chỉ sửa một lỗi, gợi ý đóng lúc mở. Giảm chuyển động và hồi quy 20 bài cũ. Hình học SVG: 100 bìa, 3.792 khung ba trạng thái (và bốn trạng thái boss), 0 ngoại lệ/NaN/tràn chữ.
- Chưa kiểm Safari, iPhone/iPad/MacBook/Windows máy thật, chưa đo 60 FPS. Dùng mô hình Scratch và tập con Python có giới hạn, không tự nhận là Scratch VM/CPython đầy đủ trên trình duyệt. Chưa merge main hoặc port baotule; thầy duyệt bản mẫu riêng trước.

## 7. Giai đoạn 3 — 200 hồ sơ (D tiếp quản, 02/01/2027)
- Nền chính xác a253f791f45edc165478525d51c8d298ab772ef6; giữ nguyên 100 bài trước, logo, 3 chủ đề, tiến độ và VM lõi. Thêm SC51–100/PY51–100 theo năm lô; mỗi ngôn ngữ 40 Dễ/40 Trung bình/20 Nâng cao. 20 boss mới có hai lỗi độc lập, cần sửa cả hai; mỗi bài 4 fixture, oracle riêng, gợi ý theo tầng, giải thích và kiểm chứng. Không thêm thư viện ngoài.
- Kiểm lõi: 23.277 khẳng định, 2.544 trạng thái hướng dẫn, 1.272 lượt CPython thật + 32 lời giải cũ thay thế và 8 kiểm tương đương ngữ nghĩa. 36 boss đa lỗi toàn kho. 119.327 lượt dữ liệu tự nhập hợp lệ đối chiếu oracle (83.090 cũ, 36.237 mới), 144 trạng thái đa lỗi; 3.498 lượt CPython đối chiếu tự nhập mới. 20 chương trình boss thay thế x 4 fixture, trong đó 40 lượt CPython. Không phát hiện sai trong phạm vi kiểm.
- Chromium: 6.787 kiểm giao diện, 18 cấu hình 390/820/1280 × 3 chủ đề × sáng/tối; mở và tương tác đủ 200 mã; 200 bìa SVG riêng, 7.632 khung sa bàn lấy mẫu, không ngoại lệ/NaN/tràn chữ. 100 bìa mới thuộc 31 họ hình ngữ nghĩa; sa bàn lấy biến và trạng thái thực thay vì minh họa kết quả giả.
- Chưa kiểm Safari hoặc iPhone/iPad/MacBook/Windows thật, chưa đo FPS thực địa. Trình duyệt sử dụng mô hình Scratch và tập con Python có giới hạn, không tự nhận là VM đầy đủ. Chỉ bản thử riêng, chưa merge main/port baotule.

## 8. Giai đoạn 4 — 300 hồ sơ (02/01/2027)
- Nền: PR #88, 22ca69ea91823cb159f756b3486b462bf60cb650; 200 descriptor cũ so sánh JSON khớp nguyên vẹn. Thêm SC101–150/PY101–150, 5 lô × 20, 150 Scratch + 150 Python, 120 Dễ/120 Trung bình/60 Nâng cao. 20 boss mới hai lỗi độc lập (56 boss đa lỗi cả kho), mỗi bài bốn fixture, oracle riêng, ba tầng gợi ý, kiểm chứng bằng dữ liệu tự nhập.
- 34.955 khẳng định lõi, 3.824 lượt phương án hướng dẫn, 1.912 lượt CPython thật + 32 chương trình cũ thay thế + 8 kiểm ngữ nghĩa. 20 boss mới × 4 ca giải khác, 40 lượt CPython thật; hồi quy 20 boss giai đoạn 3 cũng đạt. 22.478 dữ liệu tự nhập lô mới (Scratch 3.980/Python 18.498), 7.849 lượt đối chiếu CPython thật. Không lỗi trong phạm vi kiểm.
- 10.027 kiểm GUI Chromium, đủ 300 bài và 18 cấu hình sáng/tối × 3 theme × 3 khổ màn. 300/300 bìa SVG khác nhau; 11.472 khung sa bàn kiểm hình học, 0 ngoại lệ, NaN hoặc tràn chữ. Không dùng thư viện ngoài. Giữ logo, phong cách Signal, toàn bộ 100+100 hồ sơ cũ.
- Phát hiện tải kho dưới tải CPU có thể vượt hạn thời gian VM khi khởi tạo dự đoán. D tách cache dự đoán và ca phân biệt A/B đã chạy thật, kiểm lại bằng tests/build-prediction-cache.cjs --check; học sinh vẫn chạy VM thật mỗi thao tác. D lưu cấu trúc trang vào bộ nhớ theo ngôn ngữ để giảm chi phí khi tăng đến 1.000; đúng nguyên 4/4/2. Sửa so đầu ra xâu dạng số có 0 đầu: so nguyên stdout, sa bàn không mất 0. Hồi quy đầy đủ sau tối ưu, không đổi nội dung bài cũ.
- Chưa kiểm Safari, thiết bị iPhone/iPad/MacBook/Windows thật, FPS thực địa. Scratch mô hình và Python tập con tiểu học; không tự nhận VM đầy đủ. Bản riêng, chưa merge/port hai nhà.

## 9. Giai đoạn 5 — 400 hồ sơ (02/01/2027)
- Nền chính xác PR #89 head 17b16f6cf4d5280936b6cc19de4063af87ee3479; 300 descriptor cũ JSON khớp. Thêm SC151–200 và PY151–200, 5 lô × 20; 200 Scratch + 200 Python, 160 Dễ/160 Trung bình/80 Nâng cao. 20 boss mới hai lỗi độc lập, 76 boss đa lỗi toàn kho. 4 fixture riêng, oracle, 3 tầng gợi ý, giải thích từng bài.
- 46.646 kiểm lõi, 5.104 lượt chạy hướng dẫn, 2.552 lượt CPython thật + 32 phương án cũ + 8 kiểm ngữ nghĩa. 24.073 dữ liệu tự nhập hợp lệ lô mới (3.208 Scratch, 20.865 Python), 9.245 CPython thật; lô 300 hồi quy thêm 22.478 ca tự nhập. 20 boss mới ×4 ca lời giải khác, 40 CPython thật; 40 boss giai đoạn 3–4 kiểm lại. Cache dự đoán 300 hồ sơ được tái tạo, đối chiếu từ VM thực, kiểm --check đạt.
- 13.267 kiểm GUI Chromium, đủ 400 bài và 18 cấu hình, không lỗi app console. 400/400 bìa khác nhau; 15.312 khung sa bàn kiểm hình học, 0 ngoại lệ/NaN/tràn chữ. Sa bàn robot mới dùng tọa độ x/y/hướng, đường đã đi lấy từ vết chạy hiện tại, bìa hình lộ trình fixture đúng sinh bằng VM; dãy Python thể hiện các số đầu vào, đánh dấu chỉ số nếu có. Không tạo tiến độ ảo hay thay nội dung 300 cũ.
- Giữ 3 chủ đề, cấu trúc, logo và tiến độ. Chưa kiểm Safari, iPhone/iPad/MacBook/Windows thật hoặc đo FPS thực địa. Scratch mô hình và Python tập con tiểu học, không tự nhận VM đầy đủ. Chỉ bản thử riêng, chưa merge/port GitHub chính.

## 10. Giai đoạn 6 — 500 hồ sơ (02/01/2027)
- Nền PR #90 head 3382f5ea9effef183f8919d875dd94dc2aa29d57; 400 descriptor cũ JSON khớp. Thêm SC201–250/PY201–250, 5 lô × 20. 250 Scratch + 250 Python, 200 Dễ/200 Trung bình/100 Nâng cao; 20 boss mới hai lỗi độc lập, 96 boss đa lỗi cả kho. Bốn ca, oracle riêng, gợi ý ba tầng và giải thích từng bài.
- 58.335 kiểm lõi, 6.384 lượt hướng dẫn, 3.192 lượt CPython thật + 32 phương án thay thế cũ + 8 kiểm ngữ nghĩa. 35.958 dữ liệu tự nhập hợp lệ lô mới (2.870 Scratch + 33.088 Python), 9.164 lượt CPython thật đối chiếu; 20 boss mới ×4 ca lời giải khác, 40 CPython thật, 60 boss trước đã hồi quy. Cache dự đoán sinh từ chạy VM thực 400 hồ sơ mới kể từ SC51/PY51, --check đạt.
- 16.507 kiểm GUI Chromium, đủ 500 bài và 18 cấu hình, 0 lỗi app console; 500 bìa SVG riêng biệt; 19.152 khung sa bàn kiểm hình học, 0 tràn chữ/NaN/ngoại lệ. Lô mới có biểu diễn bit, mã nhị phân, trạng thái chuyển đèn, cặp ô, xử lý xâu/từ và danh sách. Sa bàn bit hiển thị dữ kiện, mã/biến thực của bước chạy; hỗ trợ đọc mã đèn hai hàng, không giả lập đáp án. Robot và dãy số kế thừa sa bàn thật.
- Đã phát hiện miền bảng quá lớn có thể vượt giới hạn 320 bước của mô hình Scratch, thu hẹp miền hợp lệ trước nghiệm thu, kiểm các biên. Giữ 3 chủ đề, logo, tiến độ và 400 descriptor cũ. Chưa kiểm Safari, iPhone/iPad/MacBook/Windows thật hoặc đo FPS thực địa. Chỉ bản riêng, chưa merge/port GitHub chính.

## 11. Giai đoạn 7 — 600 hồ sơ (02/01/2027)
- Nền PR #91 head 17b8a1798b9299e0f2a7265ef4181875f899074a; 500 descriptor cũ JSON khớp. Thêm SC251–300/PY251–300, năm lô × 20. 300 Scratch + 300 Python, 240 Dễ/240 Trung bình/120 Nâng cao; 20 boss mới hai lỗi độc lập, 116 boss đa lỗi cả kho. Bốn ca riêng, oracle, ba tầng gợi ý, giải thích và tự kiểm chứng. Loại một bài phát hiện trùng ý tưởng với SC125, thay bằng xoay mã ba vị trí; thay các bài gần trùng bằng bài xếp ghế đôi, kiểm nhãn, hàng có dữ liệu.
- 70.027 kiểm lõi, 7.664 lượt hướng dẫn, 3.832 lượt CPython thật + 32 phương án thay thế cũ + 8 kiểm ngữ nghĩa. 30.505 dữ liệu tự nhập hợp lệ lô mới (2.776 Scratch + 27.729 Python), 7.965 lượt CPython thật đối chiếu; 20 boss mới ×4 ca lời giải khác, 40 CPython thật; hồi quy cả 80 boss giai đoạn 3–6. Cache dự đoán sinh từ VM thực 500 hồ sơ mới kể từ SC51/PY51, --check đạt.
- 19.747 kiểm GUI Chromium, đủ 600 bài và 18 cấu hình, 0 lỗi app console; 600 bìa SVG riêng biệt; 22.992 khung sa bàn, 0 tràn chữ/NaN/ngoại lệ. Chủ đề tài nguyên, lịch và khoảng, đường đi, lưới, mã. Sa bàn mới có bể/mức pin, đoạn lịch, ô lưới theo kích thước và vị trí thực; không dựng kết quả giả. Giữ cùng Signal, logo, 3 theme, tiến độ. Không thêm thư viện ngoài.
- Chưa kiểm Safari, iPhone/iPad/MacBook/Windows thật hoặc đo FPS thực địa. Scratch mô hình và Python tập con tiểu học có giới hạn; CPython thật đối chiếu ở kiểm thử, không phải VM đầy đủ trong trình duyệt. Chỉ bản riêng, chưa merge/port GitHub chính.

## 12. Giai đoạn 8 — 700 hồ sơ (02/01/2027)
- Nền PR #92 head 7c182ad0d78210db6b297939fb41362b42e08fba; 600 descriptor cũ JSON khớp. Thêm SC301–350/PY301–350, 5 lô ×20. 350 Scratch + 350 Python, 280 Dễ/280 Trung bình/140 Nâng cao; 20 boss mới có hai lỗi độc lập, 136 boss đa lỗi cả kho. Mỗi bài bốn ca độc lập, oracle, ba tầng gợi ý, giải thích.
- 81.706 kiểm lõi, 8.944 lượt hướng dẫn, 4.472 lượt CPython thật + 32 phương án thay thế cũ +8 kiểm ngữ nghĩa. Lô mới 41.175 dữ liệu tự nhập hợp lệ (9.437 Scratch + 31.738 Python). 9.118 CPython thật; 20 boss mới ×4 ca lời giải khác, 40 CPython; hồi quy 100 boss giai đoạn 3–7. Cache dự đoán 600 hồ sơ sinh từ VM thật, --check đạt.
- 22.987 kiểm GUI Chromium, đủ 700 bài/18 cấu hình, 0 lỗi app console; 700 bìa SVG khác nhau, 26.832 khung sa bàn, 0 ngoại lệ/NaN/tràn khung. Lô mới có cân bằng và bảo toàn, thứ hạng, quét sắp xếp, hàng đợi, máy trạng thái, đo và kiểm mã. Sa bàn thẻ so sánh/giá trị, hàng đợi và ngưỡng nhiệt đọc trạng thái thực; không giả kết quả. Giữ logo, ba theme, Signal, tiến độ, không thêm thư viện.
- Đã sửa lỗi phương án mơ hồ bằng ca phân biệt, bỏ cách sửa phần tử list không thuộc tập con Python, thay bài bù bội với học liệu bù chữ số khác, phân biệt thao tác mở/xác nhận/đóng. Chưa kiểm Safari và thiết bị thật iPhone/iPad/MacBook/Windows, chưa đo FPS. Chỉ bản riêng, chưa merge hoặc port hai nhà.

## 13. Giai đoạn 9 — 800 hồ sơ (02/01/2027)
- Nền PR #93 head d57c53321453fa9d5c2cd1720c18ee21eaa5c0e9; 700 descriptor cũ JSON khớp. Thêm SC351–400/PY351–400, 5 lô ×20. 400 Scratch + 400 Python, 320 Dễ/320 Trung bình/160 Nâng cao; 20 boss mới hai lỗi độc lập, 156 boss đa lỗi cả kho. Mỗi bài bốn fixture, oracle riêng, ba tầng gợi ý, giải thích và tự kiểm.
- 93.383 kiểm lõi, 10.224 lượt hướng dẫn, 5.112 lượt CPython thật +32 phương án thay thế cũ +8 kiểm ngữ nghĩa. 29.460 dữ liệu tự nhập hợp lệ lô mới (4.168 Scratch +25.292 Python), 8.901 CPython thật. 20 boss mới ×4 ca lời giải khác, 40 CPython thật; hồi quy 120 boss giai đoạn 3–8. Cache dự đoán 700 hồ sơ sinh từ VM thực, --check đạt.
- 26.227 kiểm GUI Chromium, 800 bài/18 cấu hình, 0 lỗi app console; 800 bìa SVG khác nhau, 30.672 khung sa bàn, 0 ngoại lệ/NaN/tràn khung. Bài bàn chơi và lượt cờ, phép thuận nghịch/hoàn tác, phản ví dụ và ca phân biệt, mẫu hình, đọc/nén/ghép, giới hạn và chia nhóm. Sa bàn bàn cờ đánh số ô thực, mặt xúc xắc đúng chấm, thẻ hoàn tác/kiểm thử, ô mẫu và phiếu. Không giả kết quả; giữ 3 theme, logo, Signal, tiến độ. Không thêm thư viện ngoài.
- Phát hiện trường hợp lỗi hủy phép nhân bị che bởi chia nguyên, sửa lỗi độc lập để có ca phân biệt. Sửa pose không hỗ trợ biểu thức bằng bước di chuyển hợp lệ; giữ phạm vi VM. Chưa kiểm Safari và thiết bị iPhone/iPad/MacBook/Windows thật, FPS thực địa. Chỉ bản riêng, chưa merge/port hai nhà.

## 14. Giai đoạn 10 — 900 hồ sơ (02/01/2027)
- Nền PR #94 head 414f6acce45697e47aa569c1c1e967ba6a4fd43b; 800 descriptor cũ JSON khớp. Thêm SC401–450/PY401–450, năm lô ×20. 450 Scratch + 450 Python, 360 Dễ/360 Trung bình/180 Nâng cao; 20 boss mới có hai lỗi độc lập, 176 boss đa lỗi cả kho. Bốn ca, oracle, ba tầng gợi ý, giải thích và tự kiểm.
- 105.069 kiểm lõi, 11.504 lượt hướng dẫn, 5.752 lượt CPython thật +32 phương án thay thế cũ +8 kiểm ngữ nghĩa. 36.854 dữ liệu tự nhập hợp lệ lô mới (6.154 Scratch +30.700 Python), 8.941 CPython thật. 20 boss mới ×4 ca lời giải khác, 40 CPython thật; hồi quy 140 boss giai đoạn 3–9; cache dự đoán 800 hồ sơ sinh từ VM thật, --check đạt.
- 29.467 kiểm GUI Chromium, 900 bài/18 cấu hình, 0 lỗi app console; 900 bìa SVG riêng biệt, 34.512 khung sa bàn, 0 ngoại lệ/NaN/tràn khung. Học liệu mới gồm sơ đồ tuyến, hai ngưỡng điều khiển, ước/bội, lựa chọn tổ hợp, tách và kiểm bản ghi; sa bàn dùng số liệu thực, ngưỡng cụ thể và biến đang chạy. Giữ Signal, logo, 3 theme, tiến độ và không thêm thư viện.
- Phát hiện ca thử chưa bắt lỗi điều khiển và ranh giới hàng/cột, thiết kế lại lỗi độc lập và ca biên trước nghiệm thu. Chưa kiểm Safari và thiết bị thật iPhone/iPad/MacBook/Windows; chưa đo FPS. Scratch/Python là mô hình có giới hạn, CPython đối chiếu trên máy kiểm. Chỉ bản riêng, chưa merge/port hai nhà.

## 15. Giai đoạn 11 — Mốc 1.000 hồ sơ (02/01/2027)
- Nền PR #95 head 362bb72d8fd18c9074a3ede47ff3996f7f5f5d3c; 900 descriptor cũ JSON khớp, các tệp học liệu cũ không đổi. Thêm SC451–500/PY451–500, năm lô ×20. 500 Scratch + 500 Python, 400 Dễ/400 Trung bình/200 Nâng cao; 20 boss mới hai lỗi độc lập, 196 boss đa lỗi cả kho. Mỗi hồ sơ bốn ca, oracle, ba tầng gợi ý, lý giải và tự kiểm dữ liệu.
- 116.744 kiểm lõi đạt, 12.784 lượt hướng dẫn, 6.392 lượt CPython thật +32 phương án thay thế ban đầu +8 kiểm ngữ nghĩa; 32.670 dữ liệu tự nhập hợp lệ lô cuối (5.264 Scratch +27.406 Python), 9.492 CPython thật. 20 boss mới ×4 ca lời giải khác, 40 CPython thật; hồi quy 160 boss các giai đoạn 3–10. Cache 900 hồ sơ sinh từ VM, --check đạt. Chạy lại các phép kiểm sau timeout tải CPU thoáng qua, không nới giới hạn VM.
- 32.707 kiểm giao diện Chromium, 1.000 bài/18 cấu hình (390/820/1280 ×3 chủ đề ×sáng/tối), 0 lỗi console ứng dụng. 1.000 bìa SVG riêng biệt, 38.352 khung sa bàn, 0 tràn chữ/NaN/ngoại lệ trong các khung đã kiểm. Bài mới có cặp dữ kiện, dấu vết, biến đổi đo lường, bản ghi, mã kiểm tra, điều kiện kết hợp và bài tổng hợp. Ca thử được sửa để phân biệt phương án thứ ba và lỗi độc lập, loại bài gần trùng, bìa 451/452 tách theo ngữ nghĩa tổng và phép bù. Giữ Signal, logo, tiến độ, 3 theme; không thêm thư viện.
- Chưa kiểm Safari và iPhone/iPad/MacBook/Windows thật; chưa đo FPS/phòng Tin thực địa. Scratch là mô hình khối có giới hạn, Python là tập con tiểu học, CPython thật dùng ở máy kiểm. Chỉ bản thử riêng và PR draft, không gộp main/port hai nhà.
