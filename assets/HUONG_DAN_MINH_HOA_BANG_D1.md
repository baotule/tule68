# Minh họa Xưởng Scratch cho thẻ Bảng D1

Chỉ dùng ở trang cổng `index.html`; không sửa trang `tht-d1/`, ngân hàng đề hoặc khóa PIN. Giữ ý tưởng của mẫu: ghép khối → bấm cờ xanh → mèo Scratch di chuyển và nói lời chào.

- **Hình và chữ:** tìm `class="d1-lab"` trong `index.html` để sửa SVG. Hình mèo giữ các nét từ `tht-d1/assets/scratch-cat.svg` của kho hiện có.
- **Màu và chuyển động:** `assets/landing-bang-d1.css`. Lệnh Sự kiện màu vàng, Chuyển động màu xanh, Hiển thị (nói) màu tím. Các mốc nằm ở khối `@media (prefers-reduced-motion:no-preference)`.
- **Kích hoạt:** `assets/landing-bang-d1.js` chạy một lần khi ít nhất nửa hình lọt vào màn hình, sau đó không lặp. Khi tắt JavaScript hoặc bật Giảm chuyển động, hình hiển thị ở trạng thái cuối.
- **Thử lại:** mở trang cổng ở 390 px và 1.280 px, thử cả Sáng/Tối. Cuộn tới thẻ D1 để xem trình tự, rồi bấm thẻ để xác nhận vẫn mở `tht-d1/`. Tải lại trang để phát lại hoạt ảnh.
