/* =====================================================================
   DANH SÁCH CÁC TRANG VŨ TRỤ — tệp dùng chung ở gốc tule-hnh
   Cả 6 trang COSPUTER / ALGOVERSE / ROBOVERSE / DATAVERSE / CODEVERSE / AIVERSE
   đều nhúng tệp này (../vu-tru.js) trong vỏ trang và tự đọc danh sách
   dưới đây cho thanh chuyển nhanh. Thứ tự trong danh sách = thứ tự
   hiện trên thanh.

   CÁCH THÊM SẢN PHẨM MỚI (chỉ thêm đúng 1 dòng):
   Thêm một dòng mới vào danh sách dưới đây, theo đúng mẫu:
       { slug: "ten-thu-muc", name: "TEN HIEN THI" },
   trong đó slug là tên thư mục của sản phẩm ở gốc tule-hnh,
   name là tên hiện trên thanh chuyển nhanh.
   Chỉ cần sửa tệp này: cả các trang cũ tự cập nhật thanh chuyển nhanh,
   không phải sửa từng sản phẩm.
   ===================================================================== */
window.TULE_VU_TRU = [
  { slug: "cosputer", name: "COSPUTER" },
  { slug: "algoverse", name: "ALGOVERSE" },
  { slug: "roboverse", name: "ROBOVERSE" },
  { slug: "dataverse", name: "DATAVERSE" },
  { slug: "codeverse", name: "CODEVERSE" },
  { slug: "aiverse", name: "AIVERSE" }
];
