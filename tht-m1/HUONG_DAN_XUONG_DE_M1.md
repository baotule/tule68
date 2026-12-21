# Xưởng đề M1 (baotule)
- Lớp giao diện nằm ở `xuong-de.css` và `xuong-de.js`; markup riêng trong `index.html`.
- Bấm biểu tượng thanh trượt cạnh nút Sáng/Tối. **Cân bằng** là mặc định, không dùng backdrop blur. **Đầy đủ** làm mờ tại hai vùng. **Nhẹ** bỏ làm mờ, bóng lớn và chuyển động của chủ đề. **Ưu tiên hiệu năng** dùng Nhẹ mà vẫn giữ chế độ đã chọn để quay lại; thiết lập lưu ở `m1.workspace.appearance.v1`.
- Thước Cấu trúc đề chỉ đọc hai ô đang có. Không ghi, không sinh hay lọc câu hỏi; không xuất vào đề in. M1 vẫn dùng hệ Sáng/Tối, PIN, ngân hàng, lịch sử, Word/PDF và hình gốc.
- Kiểm trên máy thực: Sáng/Tối, mở danh sách lựa chọn, đổi hai số câu (12 + 8 và 15 + 5), thử từng mức hiệu ứng, rồi so xuất Word/PDF với bản trước. Giữ nguyên thứ tự thao tác và bố cục khổ A4.
- Giao diện này chỉ phát triển tại `baotule/tule68`.

## Thử giao diện Phiến Thước

- Link thử: `tht-m1/?giao-dien=phien`. Bỏ tham số này để dùng giao diện thường. Hai link dùng chung kho, lịch sử và cơ chế hiện có của M1.
- Giữ bố cục Xưởng soạn đề, thước nằm trong Thông tin đề thi; không chèn phiến vector. Chỉ đổi dải màu, vệt sáng trên thước và nút chính, cùng thanh đầu trang M1 gọn hơn.
- Kính trong chỉ dùng ở mức Đầy đủ, tôn trọng giảm trong suốt. Nhẹ và giảm chuyển động tắt vệt sáng. Không đưa hiệu ứng vào bản in.
