# DESIGN.md — Giao diện E (Vở ô li × Bàn soạn đề) & Motion UI 5 cho Tin học trẻ Bảng A

> **Phiên bản giao diện:** Motion UI 5.0 · Giao diện E  
> **Đơn vị:** Trường Tiểu học Huỳnh Ngọc Huệ  
> **Tác giả:** Lê Bảo Tú · Chức vụ: Giáo viên Tin học  
> **Phạm vi:** `tht-a/index.html` (trang giáo viên) và `tht-a/hocsinh/index.html` (phòng làm bài học sinh), dùng chung hệ biến màu, đầu trang và gói ngoại tuyến (`file://`).

---

## 1. Hướng thiết kế E — Vở ô li × Bàn soạn đề

Giao diện E kết hợp hai trục đã được duyệt từ bản mẫu:

- **Bố cục & điều hướng (Hướng A):**
  - Trên máy tính (`> 980px`): thanh điều hướng dọc bên trái (`248px`) gắn cố định kèm thẻ chỉ mục **"Hồ sơ soạn đề · Tin học trẻ Bảng A"** có viền xanh mực, đặt cạnh vùng bàn soạn đề bất đối xứng.
  - Trên iPad / iPhone (`<= 980px`): thanh dọc thu gọn thành dải tab ngang cuộn có `scroll-snap`, nhãn luôn nằm trọn trong nút (`white-space: nowrap; flex: 0 0 auto`).
- **Chất liệu & phòng học sinh (Hướng C):**
  - Nền giấy vở kem ấm `#faf4e6` kẻ ô li 24px bằng CSS thuần (`linear-gradient`), mặt tờ giấy `#fffdf7`, đường lề dọc bút đỏ, viền chỉ mục xanh và dấu mực vàng, tem nét đứt, bóng mực cứng lệch `3px 3px 0`, tiêu đề `Baloo 2`.
  - Chế độ tối thiết kế riêng trên bảng giấy đêm ấm `#181613` / `#23201b`, chữ ngà `#f6efe2`, mực xanh sáng `#7eb0ff`.
  - Phòng làm bài học sinh là trang vở mở đôi, giữ nét khoanh đỏ/gạch vàng trên đề bài làm tâm điểm.

---

## 2. Đầu trang, Logo & 4 chủ đề tùy chọn

- **Khối logo góc trái trên:** giữ nguyên mặc định của sản phẩm (`assets/logo-truong.png` trùng byte, 64×64px trên máy tính/iPad, 38×38px trên điện thoại; hai dòng `TRƯỜNG TIỂU HỌC` / `HUỲNH NGỌC HUỆ` giữ nguyên cỡ chữ, màu sắc, khoảng cách kể cả khi đổi ngôn ngữ). **Không hiển thị dòng địa chỉ trường** ở bất kỳ đâu trên giao diện.
- **Nút công cụ đầu trang (giáo viên & học sinh):** nút tròn **chỉ biểu tượng** `>= 46×46px`, có `aria-label` và `title`:
  - Nút sáng/tối (`#aTheme` / `#theme`): bấm để xoay vòng **Tự động → Sáng → Tối** với hiệu ứng chuyển hình biểu tượng.
  - Nút bảng màu (`#aPaletteBtn` / `#themeMenuBtn`): mở bảng **Giao diện & 4 chủ đề**.
- **Bên trong bảng Chủ đề (`#appearancePanel`):**
  - **Bộ chọn ngôn ngữ VI / EN** (`Tiếng Việt` mặc định, `English`, lưu chung khóa `tht-a1-language`) thay thế cho bộ nút Tự động/Sáng/Tối trùng lặp trước đây.
  - **Mặc định (Vở ô li E) + 4 chủ đề tùy chọn:** `Mặc định` (`original`), `Bình minh` (`dawn`), `Rừng tre` (`bamboo`), `Biển xanh` (`sea`), `Bảng đen` (`chalk`).
  - English: Default, Dawn, Bamboo, Sea, Blackboard. Nhãn ngắn để hiển thị trên một dòng; Bảng đen ở hàng cuối trải rộng cả hai cột. Dấu tích SVG nằm trong phần đệm của nút đang chọn; khi chữ lớn, nhãn xuống dòng bên trong nút.
  - Biểu tượng nút chủ đề, nút đóng bảng và tiêu đề từng mục dùng SVG nội tuyến ghi trực tiếp fill="none" và stroke="currentColor".
  - Đã gỡ `Giấy kẻ ô học trò` (`grid`) vì giao diện mặc định E đã là vở ô li, và gỡ `Ngân hà dịu mắt` (`stars`). Người dùng cũ từng lưu `grid` hoặc `stars` trong `localStorage` (`tht-a:palette-v1`) được tự động chuyển về mặc định `original`.
  - Công tắc **Giảm chuyển động** (`tht-a:reduce-v1`, kết hợp `prefers-reduced-motion`).

---

## 3. Motion UI 5 (7 hiệu ứng thật) & Phần chức năng giữ lại từ Motion UI 4

### 7 hiệu ứng Motion UI 5 (`js/motion5.js`, `css/motion5.css`)
1. **Khoanh đỏ & gạch chân vàng nét tay tự vẽ (`Motion5.inkMarks`):** tự nhận diện ràng buộc (như `n ≤ 10⁶`, `|S| ≤ 250`) và cụm từ khóa đề bài trên màn Soạn đề, Xem đề và Phòng học sinh.
2. **Quạt thẻ xếp lớp chọn chủ đề thuật toán:** trên `#cfgCatPills` ở màn Soạn đề.
3. **Thư mục thẻ xòe cho hồ sơ đề đã lưu:** trên `.hist-item` ở màn Lịch sử đề.
4. **Hộp mở lò xo cho khối Subtest & ví dụ:** hiệu ứng mở lò xo cho `<details>` và khối Subtest 40%/60%.
5. **Chuyển mờ chéo Đề bài / Gợi ý & Lưu ý:** trên trang vở phòng học sinh (chỉ hiển thị lưu ý làm bài và giải thích ví dụ của học sinh, tuyệt đối không lộ đáp án giáo viên).
6. **Bánh xe chọn nhanh Lớp (`Motion5.classWheel`):** trên sảnh vào phòng học sinh (`#joinClass`, `#gateClass`), vẫn cho phép gõ tay tự do (như `5/1`, `5B`).
7. **Sắp xếp bảng xếp hạng bằng FLIP (`Motion5.flip`) & Pháo giấy giới hạn 20 hạt (`Motion5.confetti`):** FLIP chạy khi sắp xếp bảng xếp hạng hội thi (`Theo điểm`, `Theo thời gian`, `Theo lớp`); pháo giấy chỉ bắn khi đạt đúng **100% test/ví dụ** và tự tắt khi bật Giảm chuyển động.

### Phần chức năng giữ lại từ Motion UI 4 (tái tạo màu theo E)
- Hộp thoại **Giữ để chốt bài** (`Motion4.hold`) kèm tùy chọn xác nhận từng bước.
- Trạng thái chạy Python và **đường tiến độ chấm từng test** (`Motion4.progress`).
- **Phiếu biên nhận chốt bài** (`#receipt`), biểu đồ tổng hợp Subtest (`Motion4.chart`) và bánh xe công cụ trình chiếu (`Motion4.wheel`).
- Đã bỏ lớp phủ trang trí `wash4` và các khối nền `aurora` chạy liên tục để máy trường học yếu luôn mượt.

---

## 4. Kỷ luật kỹ thuật & Trợ năng
- Thuần HTML/CSS/JS, không thư viện ngoài hay CDN, chạy ngoại tuyến từ `file://` (gói ZIP học sinh đã đóng gói thêm `theme-e.css`, `motion5.css`, `motion5.js`).
- Không `backdrop-filter`, không `transition: all`, chỉ animate `transform` và `opacity`.
- Vùng chạm tối thiểu `46×46px`, tương phản đạt chuẩn WCAG AA ở cả Sáng và Tối, vòng focus bàn phím `3px`, không emoji, không từ ngữ bị cấm.
- Giữ nguyên ngân hàng bài, mã phòng v1/v2, chấm hàng loạt, lịch sử điểm, hội thi, QR nhiều mảnh + đọc QR ảnh, nhân vật gốc, câu tôn sư trọng đạo và dòng ghi công tác giả.

## Thanh chức năng ổn định trên điện thoại — 02/01/2027

- Trên màn hình đến 980px, thanh chức năng giáo viên luôn hiển thị ngay dưới đầu trang. Vị trí bám theo chiều cao thực của đầu trang; thanh có sẵn trong HTML và giữ nguyên chiều cao.
- Các nút chủ đề được tái sử dụng khi đổi lựa chọn, giữ nguyên hiệu ứng quạt thẻ của Motion UI 5. Nhãn thẻ xuống dòng đầy đủ, không dùng dấu ba chấm; tất cả tên thẻ chức năng viết theo kiểu câu.
- Phần cuối trang dành thêm khoảng trống cho thanh địa chỉ Safari và vùng an toàn phía dưới. Khi đóng bảng chủ đề, tiêu điểm trở về nút mở bảng mà không cuộn trang.
