# Phương án đồng bộ giao diện Kho Scratch theo tht-d1

Thầy bổ sung tối 22/12/2026: giao diện tht-d1 tông Scratch rất đẹp, kho Scratch
(`tht-d1/kho-scratch/`) đang khác, cần xem lại đồng bộ toàn bộ theo tht-d1.
Tài liệu này là phương án trình thầy duyệt; chưa sửa giao diện chính trong đợt mẫu đồ họa.

## Hiện trạng đối chiếu

| Hạng mục | tht-d1 (chuẩn) | Kho Scratch (hiện tại) |
|---|---|---|
| Nền trang | Cam vàng Glass Liquid: vệt sáng cam/vàng/xanh, nền `#fbe0ac` sáng, `#171106` tối | Kem phẳng `#fffaf0`, tối `#1b1a29` |
| Thẻ | Kính trong thấy nền xuyên qua, viền sáng, bóng mềm | Trắng đục, viền kem, bóng cứng 4px |
| Thanh trên | Tràn hai góc, chân tan vào nền, logo không khung | Thanh trắng có viền dưới, logo trong thanh |
| Nút chính | Cam đậm chuyển sắc, tia sáng lướt 3,2 giây | Vàng `#ffbd32` bóng cứng |
| Tab/chip | Viên kính bo tròn, mục chọn cam chuyển sắc | Nút chữ nhật bo 12px, mục chọn vàng |
| Cài đặt | Bánh răng 6 dòng: Giao diện, Kính, Kính dẫn lối, Tia sáng nút, Tự hạ máy yếu, Đồng bộ | Chỉ chọn Sáng/Tối/Tự động |
| Chữ | Baloo 2 tiêu đề, mực xanh đậm `#16244a` | Baloo 2 tiêu đề, mực `#28253c` (đã gần) |
| Khối lệnh Scratch | Màu khối chuẩn Scratch | Đã có màu khối riêng, gần chuẩn |

## Phương án thi công (sau khi thầy duyệt)

1. Thêm lớp áo riêng `kho-scratch/glass.css` + `glass.js` port từ chuẩn D1 đã chốt
   21/12/2026, tông cam vàng Bảng D1. Gỡ hai tệp là về gốc, không đụng logic kho.
2. Nền trang cam vàng vệt sáng như tht-d1, cả sáng và tối; thẻ bài, thẻ lọc,
   bài chi tiết thành kính trong; blur chỉ khóa ở bề mặt lớn.
3. Thanh trên tràn hai góc, chân tan vào nền; logo trường không khung;
   tên trường hai dòng Baloo 2 như tht-d1.
4. Nút chính cam chuyển sắc kèm tia sáng lướt; tab nhóm thành viên kính,
   mục chọn cam; nút tròn sáng/tối và bánh răng Cài đặt rõ cả hai nền.
5. Cài đặt 6 dòng như tht-d1: Giao diện Tự động/Sáng/Tối; Kính Tự động/Đầy đủ/
   Cân bằng/Nhẹ (gốc) kèm dòng "Đang chạy"; Kính dẫn lối; Tia sáng nút;
   Tự hạ máy yếu khi FPS dưới 40; Đồng bộ — Sắp có. Nhớ lựa chọn từng máy.
6. Giữ nguyên: cấu trúc thẻ bài, bộ lọc, trang chi tiết, phiếu in A4 trắng tuyệt đối,
   màu khối lệnh Scratch, hero và logo hiện có. Chỉ thay lớp áo.
7. Kiểm chứng trước khi đẩy sống: chụp điện thoại sáng/tối, iPad dọc/ngang,
   máy tính; không tràn ngang, tab không cắt chữ, trạng thái chọn sáng rõ;
   trình thầy duyệt rồi mới gộp.

## Thứ tự đề xuất

Đợt 1: lớp áo glass + thanh trên + thẻ + nút (đồng bộ cảm giác nhìn).
Đợt 2: Cài đặt 6 dòng + Kính dẫn lối + tự hạ máy yếu (đồng bộ cấu hình thiết bị).
Mỗi đợt một PR riêng, thầy duyệt từng đợt.
