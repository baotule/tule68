# Xưởng đề M1 (baotule)
- Lớp giao diện nằm ở `xuong-de.css` và `xuong-de.js`; markup riêng trong `index.html`.
- Bấm biểu tượng thanh trượt cạnh nút Sáng/Tối. **Cân bằng** là mặc định, không dùng backdrop blur. **Đầy đủ** làm mờ tại hai vùng. **Nhẹ** bỏ làm mờ, bóng lớn và chuyển động của chủ đề. **Ưu tiên hiệu năng** dùng Nhẹ mà vẫn giữ chế độ đã chọn để quay lại; thiết lập lưu ở `m1.workspace.appearance.v1`.
- Thước Cấu trúc đề chỉ đọc hai ô đang có. Không ghi, không sinh hay lọc câu hỏi; không xuất vào đề in. M1 vẫn dùng hệ Sáng/Tối, PIN, ngân hàng, lịch sử, Word/PDF và hình gốc.
- Kiểm trên máy thực: Sáng/Tối, mở danh sách lựa chọn, đổi hai số câu (12 + 8 và 15 + 5), thử từng mức hiệu ứng, rồi so xuất Word/PDF với bản trước. Giữ nguyên thứ tự thao tác và bố cục khổ A4.
- Giao diện này chỉ phát triển tại `baotule/tule68`.

## Thử giao diện Phiến Thước

- Link thử: `tht-m1/?giao-dien=phien`. Bỏ tham số này để dùng giao diện thường. Hai link dùng chung kho, lịch sử và cơ chế hiện có của M1; không phải kho thử riêng.
- `phien-thuoc.js` chỉ gắn lớp giao diện qua tham số URL. Phiến vector đọc hai số câu đang nhập; không can thiệp logic soạn và xuất đề. `phien-thuoc.css` giữ màu xanh ngọc M1, thêm lớp màu nổi trên thước và vệt sáng quét ngắt quãng trên thước, nút chính. Mức Nhẹ và tùy chọn giảm chuyển động đều tắt vệt sáng.
- Rà nhanh trên màn Soạn đề: đổi 12 + 8 sang 15 + 5, bật Sáng/Tối, tích Ưu tiên hiệu năng; rà trên điện thoại ngang/dọc và màn lớn. CSS và phiến đồ họa không lên đề in.
