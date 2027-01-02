# DESIGN.md — XƯỞNG GỠ LỖI (Giai đoạn 1)

> Hồ sơ thiết kế & kiến trúc nội bộ sản phẩm `tht-lab/` trong repo `lebaotu/tule68`. Không đưa nhãn kỹ thuật (`Visual+`, `Motion UI 12.2`, `M1`) vào giao diện học sinh.

---

## 1. Mục tiêu và phạm vi
- **Người học**: Học sinh tiểu học khối 3–5 Trường Tiểu học Huỳnh Ngọc Huệ (Đà Nẵng); Scratch dành cho khối 3–5, Python dành cho bồi dưỡng Tin học trẻ Bảng A.
- **Thiết bị & môi trường**: Điện thoại (~390px), máy tính bảng/iPad (~820px), máy tính/MacBook (~1280px+) và máy phòng Tin học có thể không có Internet. Hoạt động 100% ngoại tuyến kể cả khi mở trực tiếp `index.html` qua `file://` sau khi giải nén ZIP.
- **Kịch bản giáo dục cốt lõi**: Học sinh đọc nhiệm vụ → **Dự đoán** kết quả chương trình đang lỗi → **Tự chọn dòng/khối nghi sai** → **Sửa trực tiếp** (soạn thảo Python nhiều dòng hoặc kéo-thả/chạm/bàn phím khối Scratch) → **Chạy từng bước / tua tiến-lùi** trên sa bàn chuyên biệt → **Kiểm thử 4 ca gốc + Phản ví dụ + Tự nhập dữ liệu trong miền hợp lệ** → **Nêu lý do sai**. Chỉ ghi nhận *Đã kiểm chứng* khi đạt đủ 4/4 ca kiểm gốc.
- **Baseline HEAD & Phạm vi Git**:
  - Repo: `https://github.com/lebaotu/tule68`
  - Baseline `main`: `3e70ce2`
  - Nhánh phát triển riêng: `tht-lab/giai-doan-1`
  - Đường dẫn dự kiến sau khi duyệt & merge: `https://lebaotu.github.io/tule68/tht-lab/`
  - Không sửa `main`, không merge/port `baotule`, không chạm vào 11 sản phẩm hiện có.
- **Ngoại lệ hiện hành**: Cổng mã băm 8 số tạm mở theo quyết định 31/12/2026 để phục vụ kiểm thử sâu; không tự lưu/hiển thị/đoán PIN gốc.

---

## 2. Kiến trúc tách lớp & Minh bạch thực thi
Kiến trúc tách rời hoàn toàn thành 5 lớp thuần HTML/CSS/JS/SVG (không CDN, không React/framework, không `eval`/`new Function`):
1. **Lõi thực thi (`core/python-vm.js`, `core/scratch-vm.js`)**:
   - `python-vm.js`: Trình phân tích từ vựng + cây cú pháp (AST) + trình thông dịch từng bước có giới hạn cho tập con Python tiểu học (`input()`, `int()`, `split()`, `map()`, `print()`, `if/elif/else`, `for ... in range(...)`, `for c in s`, `while`, `len/abs/max/min`, phép toán `+ - * // % **` chuẩn ngữ nghĩa CPython). Chặn an toàn `import`, `from`, `sys`, `stdin`, `stdout`, `open`, `eval`, `exec`, `__...__`, giới hạn 30 dòng, 2.000 ký tự, 240 bước, 180 lượt lặp và 120ms chống treo vòng lặp vô hạn.
   - `scratch-vm.js`: Trình mô phỏng cây khối Scratch có cấu trúc (`hat`, `set`, `set_pose`, `change`, `turn`, `move`, `repeat`, `if`, `if_else`, `say`), hỗ trợ thay thế khối theo ID và sinh trace snapshot từng khối (giới hạn 240 bước).
   - **Tuyên bố minh bạch**: Đây là *mô hình thực thi có giới hạn cho tập con Python tiểu học và khối Scratch*, **không phải** CPython hay Scratch VM đầy đủ.
2. **Dữ liệu 20 hồ sơ (`data/cases.js`)**:
   - Bảo toàn 100% 20 mã ID (`SC01`–`SC10`, `PY01`–`PY10`), 10 Scratch (4 Dễ · 4 Trung bình · 2 Nâng cao) + 10 Python (4 Dễ · 4 Trung bình · 2 Nâng cao) và toàn bộ 4 ca kiểm gốc của M0.2.
   - Bổ sung: miền đầu vào hợp lệ (`inputSpec`), hàm `oracle(input)` độc lập, câu hỏi dự đoán, chỉ mục dòng/khối nghi sai, gợi ý 3 tầng, khay khối Scratch thay thế, và 3 lựa chọn lý do nguyên nhân lỗi.
3. **Bộ kiểm thử (`core/verifier.js`)**:
   - Tách độc lập khỏi UI, chạy kiểm chứng 4 ca gốc, tự động tìm phản ví dụ đầu tiên (`counterexample`), và xác thực + chấm điểm dữ liệu tự nhập (`runCustom`). Chạy được trực tiếp trong Node.js (`tests/verify-core.cjs`).
4. **Đồ họa ngữ nghĩa (`ui/covers.js`, `ui/visualizers.js`)**:
   - 20 bìa SVG riêng theo từng mã đề (không lặp ảnh, không giãn méo).
   - 17 chế độ sa bàn SVG động cho cả 20 bài (đường ray robot, la bàn tọa độ, trụ đèn tín hiệu, bảng sao, băng chuyền túi kẹo, đồng hồ kim, cửa trượt mở, hộp hạt nhân đôi, lưới n×4, dải số vòng lặp, băng ký tự xâu, chia kẹo lấy dư, hình chữ nhật chu vi, cột so sánh, chuyển đổi phút-giây, tách chữ số hàng chục/đơn vị, biểu đồ thanh nhất quán thang đo).
5. **Giao diện điều phối (`ui/app.js`, `index.html`, `style.css`)**:
   - 3 màn độc lập: **Màn chào → Kho bài → Phòng gỡ lỗi**.
   - Kho `Tất cả`: 10 bài/trang (5 Scratch + 5 Python, mỗi kho 2 Dễ · 2 Trung bình · 1 Nâng cao, xen kẽ Scratch/Python). Kho `Scratch` và `Python`: 10 bài/trang (4 Dễ · 4 Trung bình · 2 Nâng cao). Bộ đếm sinh động từ danh mục thật, không hardcode.

---

## 3. Nhận diện Visual+ Signal
- **3 chủ đề riêng × Sáng/Tối/Tự động**:
  1. **Lam điện · Hổ phách** (mặc định): Sáng `#095E76 / #82430F` trên `#DDEDF4`; tối `#6DDEEE / #FFD18B` trên `#0E2639`.
  2. **Ngọc bảo · Chanh non**: Sáng `#19634E / #465E0D` trên `#E7F3E1`; tối `#80E4BC / #D3ED89` trên `#112D29`.
  3. **Mận khói · San hô**: Sáng `#79425E / #883E2C` trên `#F6E7E4`; tối `#F2B1D1 / #FFBA9E` trên `#2D2038`.
- Bản phát hành 1.000 bài: nền kỹ thuật hai vùng ánh sáng, vật liệu kính phân lớp tĩnh (không thêm animation liên tục); giữ ID theme và tiến độ cũ. Chữ phụ dùng token tối hơn ánh trang trí để giữ tương phản.
- **Bảng màu cấp độ rõ trên cả Sáng/Tối**:
  - Dễ: **Xanh ngọc** (`#147455` sáng / `#8ee0bc` tối)
  - Trung bình: **Hổ phách** (`#975c10` sáng / `#f9cc82` tối)
  - Nâng cao: **Tím thạch anh** (`#713e99` sáng / `#dfb8fc` tối) — 2 thẻ rộng đều 2 cột trên tablet/PC và cao ngang thẻ trên.
- **Typography**: `Baloo 2` offline (`baloo2.woff`, giấy phép `Baloo2-OFL.txt`) đủ dấu tiếng Việt thoáng không chạm dấu; `ui-monospace` cho khung mã Python giữ thụt lề chuẩn.
- **Header & Footer chuẩn nhà Lê Bảo Tú**:
  - Thanh trên tràn ngang mờ kính, logo `logo-truong.png` nguyên byte (`SHA-256: 74965d6f778d4b73a4cc95b589871dc0b47b7d2d52c55062ca526fff46d70193`) sát trái + đúng 2 dòng `TRƯỜNG TIỂU HỌC` / `HUỲNH NGỌC HUỆ`.
  - Góc phải đúng 2 nút tròn `46×46px` chứa SVG `22×22px` (`viewBox="0 0 24 24"`, `stroke-width: 1.9`).
  - Nút chính màn chào gọn căn giữa (`min(340px, 86vw)`), bo góc `22px 22px 22px 7px`, vệt sáng nhịp `2.8s` và ripple từ điểm chạm.
  - Chân trang: thẻ tác giả tối đa `430px` căn giữa, viền đứng trái, đúng 2 dòng SVG người (`Tác giả: Lê Bảo Tú`) & SVG cặp (`Chức vụ: Giáo viên Tin học`). Không lặp trên màn chào.

---

## 4. Motion UI 12.2 (Kế thừa nền Motion UI 12.1)
- **Ledger trước**: Motion UI 12 / 12.1 (M0.1–M0.2) có luồng tín hiệu màn chào, viên chỉ báo trượt tab, grid xuất hiện theo hướng, phản hồi bấm thẻ và tua snapshot.
- **Nâng cấp có chủ đích trong Motion UI 12.2**:
  1. **Hạt trạng thái biến hình (Status Particle Orb)**: Sóng hạt nhịp khi đang chạy, co tụ và tự vẽ dấu tích (`stroke-dashoffset`) **chỉ khi kiểm chứng đạt 4/4 ca thật**, hoặc dấu cảnh báo khi lệch/lỗi.
  2. **Tín hiệu bám dòng lệnh (Signal Tracer Pulse)**: Thanh dẫn hướng phát xung dọc theo đúng dòng Python hoặc khối Scratch đang thực thi, khớp 1-1 với snapshot tua tiến/lùi/kéo thanh thời gian.
  3. **Dữ liệu chuyển động đồng bộ (Synchronized Data & Visualizers)**: Thẻ biến nảy lò xo kèm nhãn `• đổi` mỗi khi biến thay đổi; robot/cửa/đèn/thanh biểu đồ dịch chuyển bằng `transform` theo đúng 1 thang đo cố định.
  4. **Kéo-thả lò xo cho khối Scratch (Spring Drag & Snap)**: Khối nổi nhẹ khi nhấc, rãnh đích viền nét đứt khi rê qua, nảy lò xo (`springSnap`) khi khớp vị trí; hỗ trợ đầy đủ chạm và bàn phím.
  5. **Phản hồi phủ toàn bộ thẻ & Chuyển cảnh có hướng**: Header trượt vào nhẹ, nút chính vệt sáng 2,8s + ripple điểm chạm, thanh tiến độ cuộn `scaleX`, chuyển tab/trang trượt đúng chiều, bảo toàn `scrollY` + focus khi quay về kho, không tự cuộn khi bấm `Tiếp`/`Lùi`.
- **Hiệu năng & Giảm chuyển động**: Chỉ animate `transform`, `opacity`, `stroke-dashoffset` (không animate `width`/`height`/`top`/`left` hay filter diện rộng). Tôn trọng `prefers-reduced-motion: reduce` của OS và công tắc `Giảm chuyển động` lưu `localStorage`.

---

## 5. Nguồn tham khảo chọn lọc (chỉ học nguyên tắc, tự viết thuần 100%)
- **affectUI** (trạng thái hạt biến hình & tôn trọng reduced-motion) → áp dụng cho Status Particle Orb.
- **Emil Design Engineering & Motion** (đường cong spring `cubic-bezier(0.22, 0.86, 0.3, 1.12)`, phản hồi nhấn lún, chuyển hướng không khóa thao tác) → áp dụng cho mọi nút/thẻ/tab.
- **dnd-kit** (phản hồi kéo-thả có phương án bàn phím/chạm tương đương) → áp dụng cho khay linh kiện khối Scratch.
- **EvilCharts & Chroma.js** (biểu đồ dữ liệu thật 1 thang đo cố định, phối màu phân cấp sáng/tối đủ tương phản) → áp dụng cho bộ 3 chủ đề & sa bàn dữ liệu.
- **modern-web-guidance & a11y-debugging** (focus rõ, vùng chạm ≥ 46px, không dựa màu đơn lẻ, tương phản chuẩn).
- Không cài bất kỳ gói npm/thư viện/MCP ngoài nào; không đụng Gemini API, Google Cloud, thanh toán hay dữ liệu riêng.

---

## 6. Nghiệm thu & giới hạn đã biết
- **Cập nhật khắc phục sau kiểm định độc lập PR #86 (vòng 2)**:
  1. **So sánh toàn bộ đầu ra `stdout` & ngữ nghĩa CPython**: phát hiện và báo lỗi thừa dòng in (ví dụ `print(999)` trước kết quả); chuẩn hóa `EOFError` khi hết dòng `input()`, phân biệt `float` (`2.0`) và `int` (`2`), `1 == True` / `0 == False` / `True + True == 2`, `TypeError` khi so sánh khác kiểu, và công khai từ chối các cú pháp ngoài tập con tiểu học (số 0 đứng đầu `07`, `;`, `f-string`, tham số từ khóa `end=...`, `None`, gán nối `a = b = 1`).
  2. **Đồng bộ sa bàn tức thì**: bấm *Kiểm thử tất cả*, *Mở phản ví dụ*, *Chạy thử dữ liệu tự nhập*, chọn ca kiểm hoặc bấm *Chạy/Tiếp* đều đồng bộ trực tiếp mã mới nhất từ `#pyTextarea`, cập nhật dòng theo vết, biến, sa bàn và kết quả cùng lúc.
  3. **Scratch bắt buộc chọn hoặc kéo-thả vào khối cụ thể**: bỏ hoàn toàn fallback tự nhắm vào khối đáp án; hiển thị hướng dẫn chọn khối rõ ràng và cho phép thử sửa tự do các khối thân chương trình.
  4. **Tiếp cận bàn phím & tách bạch tiến độ**: `Tab`/`Shift+Tab` thoát `#pyTextarea` tự nhiên (không bẫy focus, kèm nút `Thụt vào +4` / `Lùi lề −4`, `Ctrl+]`/`Ctrl+[` và `Enter` tự thụt lề); tách huy hiệu *Đã đạt trước đây* khỏi trạng thái Orb/bước 4 của mã đang chạy; giữ tương thích nâng cấp tiến độ `debuglab-v1:*` từ M0.2 trên cùng origin (chỉ nhận ID hợp lệ `=== true`, không tạo dữ liệu giả).
  5. **Chỉ báo chọn kho**: căn theo vị trí nút thực tế (`offsetLeft`/`offsetWidth`) chống lệch khi chuyển kho nhanh trên 390/820/1280px.
  - **Mở rộng Giai đoạn 2 (từ 20 lên 100 hồ sơ, nhánh `tht-lab/giai-doan-2` từ head `3fdbe12`, vòng 2 nâng chiều sâu)**:
    - Giữ nguyên vẹn 0 dòng sửa tệp `data/cases.js` (20 bài gốc `SC01–SC10`, `PY01–PY10` nguyên dữ kiện, lời giải, 4 ca kiểm, mô phỏng và tiến độ).
    - Bổ sung 80 hồ sơ mới tách gọn thành `data/cases-scratch-extra.js` (`SC11–SC50`, 40 bài) và `data/cases-python-extra.js` (`PY11–PY50`, 40 bài), cộng 80 bìa SVG riêng trong `ui/covers-extra.js` và sa bàn tổng quát qua `vizConfig` trong `ui/visualizers.js` (bao gồm sa bàn tường 3D 2 lớp cho `SC50` phân biệt `1/2 lớp` với `2 lớp`, bàn cờ caro `SC39`, cột chẵn `SC29`, tọa độ 2D `SC20/27/47`, nhiệt kế 3 mức `SC19`, trần bảo vệ `SC30`, sàn không âm `SC37`).
    - Cơ cấu chính xác: **50 Scratch (20 Dễ · 20 Trung bình · 10 Nâng cao)** + **50 Python (20 Dễ · 20 Trung bình · 10 Nâng cao)** = **100 hồ sơ** chia thành 5 lô × 20 bài (mỗi ngôn ngữ 4-4-2/lô).
    - **16 bài Boss đa lỗi thật** (`SC19/20/29/30/39/40/49/50` và `PY19/20/29/30/39/40/49/50`): mỗi bài có 2 lỗi độc lập tại 2 dòng/khối khác nhau; sửa riêng lỗi A hoặc lỗi B đều ở trạng thái bán phần (`partial`, chưa đạt), chỉ đạt 4/4 khi sửa đủ cả hai lỗi; có bảng theo dõi 2 lỗi, nút nhảy ca bắt lỗi và gợi ý riêng cho từng lỗi.
    - **Khử trùng cơ chế & mở rộng tập lệnh**: bổ sung điều kiện kết hợp `và`/`hoặc`, toán tử chia dư `%`, nút hoán đổi thứ tự khối `Đưa lên ↑`/`Đưa xuống ↓` (`SC28`, `SC36`), biến trạng thái/cờ/kẹp biên, tọa độ 2D và vòng lặp lồng khác nhiệm vụ.
    - **Motion UI 12.3** (kế thừa nền 12.2, giữ nguyên 3 chủ đề Visual+ Signal): bổ sung trạng thái bán phần `partial` của Status Particle Orb (`orbPartialBreathe`), hiệu ứng mở khóa từng lỗi (`bugUnlockPop`, `bugTickDraw`), và lò xo hoán đổi khối (`blockSwapSpring`), tắt hoàn toàn dưới `prefers-reduced-motion` và nút `Giảm chuyển động`. Chi tiết đối soát xem tại `CHECKPOINT.md`.
- **Đã kiểm chứng tự động (Giai đoạn 2 · Vòng 2 · 100 bài)**:
  - `node --check` trên toàn bộ tệp `.js`/`.cjs`.
  - `tests/verify-core.cjs`: **11.575 assertions PASS**, đủ **100 mã** (`SC01–SC50`, `PY01–PY50`), **16/16 Boss đa lỗi** đạt đủ ma trận `raw / onlyA / onlyB / both` + toàn bộ `catchTests`, **1.264 tổ hợp hướng dẫn** deterministic, **632 + 32 + 8 = 672 lần đối chiếu CPython (`python3`) thật** khớp 100%, **100/100 ca dữ liệu tự nhập** (cộng **6.889 lượt quét mở rộng** 0 lỗi), **18 ca chặn cú pháp/an toàn**, và hồi quy hoán đổi khối (`SC28`, `SC36`).
  - Trình duyệt Chromium (Playwright) mở ngoại tuyến bằng `file://`: **125 assertions PASS**, **100/100 bìa SVG** `getBBox()` **0 tràn/cắt chữ**, **16/16 huy hiệu `2 lỗi`**, **18 cấu hình** (`390/820/1280 × 3 chủ đề × sáng/tối`), chỉ báo chọn kho đổi nhanh ≤ 3px, luồng thực tế `SC50` (`0/2 → 1/2 → 2/2`), `PY50` (`Tab`, `print(999)` bị từ chối rõ ràng, `1/2 → 2/2`), `SC28` (`Đưa xuống ↓`), nút `Giảm chuyển động`, đủ 5 hồi quy PR #86, 0 lỗi console, 0 tràn ngang, logo đúng byte SHA-256.
- **Chưa kiểm trên phần cứng vật lý (báo rõ)**:
  - Trình duyệt **Safari thật** (macOS / iOS WebKit).
  - Thiết bị vật lý **iPhone, iPad, MacBook thật** và **máy Windows phòng Tin học** (bao gồm đo 60 FPS thực địa).

## Giai đoạn 3 · Motion UI 12.4 (200 hồ sơ)
Giữ Visual+ Signal Petrol/Hổ phách, Măng non/Lam khói, Đồng đỏ/Tím mận, 100 bìa cũ, shell, logo, 4/4/2 trang và tiến độ riêng từng máy. 100 bìa mới được đăng ký theo ID, 31 họ vật thể sát bài toán (thước, giờ, phiếu, kho, tuyến, lưới, máy, xâu…). Sa bàn Signal 12.4 đọc duy nhất giá trị biến, trường changed và đầu ra của snapshot hiện tại; chưa có giá trị hiển thị dấu “—”, chỉ khi in thật mới hiện đúng/lệch. Animation biến thay đổi dùng transform+opacity, tắt khi giảm chuyển động. Dự đoán boss ban đầu trung lập, gợi ý chi tiết chỉ mở theo yêu cầu; không đổi lõi Scratch/Python.

### Giai đoạn 4: khả năng mở rộng 1.000
Giữ Visual+ Signal, ba theme, bìa ngữ nghĩa và Motion UI có hướng. Trang được lập một lần theo kho, chỉ render 10 thẻ; dữ liệu dự đoán/ca bắt từng lỗi có cache tạo từ VM nhằm tránh timeout khi mở màn chào. Khi sửa/chạy/tua/kiểm chứng, bộ chạy vẫn đọc chương trình thực và trạng thái thực. Đầu ra chuỗi số giữ nguyên định dạng, kể cả số 0 đầu.

### Giai đoạn 5 · Sa bàn tọa độ và dãy dữ liệu
Robot thực hành góc quay, tọa độ, đường đi: bản đồ lưới có trục, điểm gốc, đường đã đi và mũi hướng theo frame thật. Không hiện robot trước khi đặt gốc. Tỷ lệ lưới ổn định trong một lần chạy, bìa tham chiếu đường của fixture đúng được sinh bằng VM khi dựng cache. Dãy dữ liệu hiển thị từng ô và chỉ số hiện tại nếu có; giữ số 0 đầu và định dạng đầu ra nguyên văn. Dùng chuyển động Signal có mục đích, tôn trọng giảm chuyển động. Giữ bố cục hệ thống và ba chủ đề.

### Giai đoạn 6 · Sa bàn bit và mã tín hiệu
Các bài mã đèn có bit 0/1 hiển thị trên ô sáng/tắt, hai hàng mã A/B tách rõ khi dò lỗi so bit. Dãy bit dài chỉ hiển thị 8 bit cuối và ghi nhãn giới hạn; giá trị tích lũy hoặc bộ đếm hiển thị từ trace thật. Giữ Signal, không dùng motion trang trí thay kết quả thực, giảm chuyển động đầy đủ.

### Giai đoạn 7 · Sa bàn tài nguyên, lịch và lưới
Các bài mới hiển thị mức tài nguyên/bể, mốc thời gian và vùng giao, lưới theo số hàng/cột và tọa độ đang duyệt. Biến và đầu ra vẫn lấy từ snapshot chạy thật; bìa dùng dữ kiện fixture, không giả kết quả khi code sai. Mở rộng ngữ nghĩa Signal, giữ Motion UI 12.4, ba chủ đề, 4/4/2 và reduced-motion; không thay nội dung 500 bài cũ.

### Giai đoạn 8 · Thẻ giá trị, so sánh và hàng đợi
Mở rộng sa bàn Signal với các thẻ so sánh theo biến có thật, chỉ hiển thị số hàng chờ sau khi biến tồn tại, giới hạn hình minh họa 10 ô và ghi số thực. Sơ đồ ngưỡng nhiệt theo luật bài; không thay thế trạng thái bằng kết quả đúng. Giữ Motion UI 12.4, reduced-motion và shell đã duyệt.

### Giai đoạn 9 · Bàn chơi, phản ví dụ và mẫu
Bàn cờ đánh số ô và vị trí đang có thật, mặt xúc xắc theo số chấm đúng, thẻ số liệu hoàn tác/kiểm thử, lưới mẫu theo kích thước thật và phiếu dữ liệu. Giới hạn minh họa xâu dài 12 ký tự có ghi nhãn. Giữ Signal, motion theo dữ liệu, reduced-motion và nội dung 700 bài trước.

### Giai đoạn 10 · Tuyến, ngưỡng, bản ghi và tổ hợp
Sơ đồ tuyến có đường lựa chọn và cổng theo dữ kiện, ngưỡng thiết bị theo đúng luật đề, bản ghi tách thành thẻ dữ liệu, giá trị toán/tổ hợp lấy từ biến đang tồn tại. Giữ Signal, reduced-motion, shell và nội dung 800 bài cũ; không thêm hiệu ứng che chữ.

### Giai đoạn 11 · Phiếu thử, điều kiện, dấu vết và số đo
Sa bàn Signal bổ sung hai quân so tổng/so phép bù (hai mô hình riêng), dải dấu vết theo giá trị thật, thẻ bản ghi, nhánh điều kiện và biểu đồ đo có đường 0; ưu tiên dữ liệu đang tồn tại, không gắn kết quả đúng vào khung đang lỗi. Chuỗi dài minh họa tối đa 12 mục có nhãn, số liệu đầy đủ ở dữ liệu đầu vào/bảng biến. Các đường robot dùng tọa độ/hướng thật. Không thay shell, logo, 3 bảng màu, Motion UI 12.4, reduced-motion hoặc học liệu 900 bài cũ.
