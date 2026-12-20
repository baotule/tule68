# Tiếp quản nguồn 250 đề D1 120 phút lô 3

Làm việc trong nhánh riêng của repo `lebaotu/tule68`. Không sửa trực tiếp tệp PDF, ZIP hoặc chỉ mục nếu mục đích là đổi luật. Các tệp đó được sinh lại từ nguồn.

1. **Tra mã** trong [ma trận](MA_TRAN_DOT3_LO3.md). Danh sách chủ đề, hoạt động, họ, độ khó và cách cấp mã nằm trong `scripts/d1_lo3_plan.py`.
2. **Sửa luật** trong `scripts/d1_lo3.py` theo hàm từng họ. Với các bài mô phỏng theo nhịp, tìm hoạt động trong `scripts/d1_lo3_plan.py`, rồi tìm nhánh tương ứng trong `scripts/d1_lo3_sim.py`: chỉ số hoạt động = số thứ tự nhóm (tính từ 0) × 3 + biến thể (tính từ 0). Biến mức 0/1/2 là Dễ/Trung bình/Nâng cao. Sửa cả câu mô tả và khối xử lý. Các ca dùng chung nằm ở `scripts/d1_lo3_cases.py`; ca kiểm độc lập từ đề in nằm ở `scripts/test_d1_lo3_sim_review.cjs`.
3. **Tạo một mã thử**: từ gốc repo chạy `python scripts/d1_lo3.py --one D1-120-H342`. Lệnh xuất vào thư mục thử `/tmp/d1-lo3-D1-120-H342`, không ghi vào kho thật. Mở PDF và ZIP học sinh/giáo viên ở đó. ZIP giáo viên có đáp án Scratch; ZIP học sinh chỉ có Scratch khởi đầu.
4. **Tạo lại kho khi chuẩn bị PR**: `python scripts/d1_lo3.py --build` chỉ tạo lại lô 3; nếu chỉ sửa họ mô phỏng thì dùng `--refresh-sim` để giữ nguyên tệp của các họ khác. Sau đó chạy `python scripts/build_d1_120_web_index.py`, `python scripts/d1_lo3.py`, hai validator và các bài kiểm Scratch VM. So thay đổi trước khi gửi PR: kho cũ phải giữ nguyên.

**Phụ thuộc**: Python 3, fpdf2, Pillow, PyMuPDF, Liberation Serif, Node, unzip. Scratch VM: `scratch-vm@5.0.300` và `scratch-storage@6.2.1`; xem cách gắn `NODE_PATH` trong [báo cáo kiểm thử](KIEM_THU_DOT3_LO3.md). Nếu phông không nằm trong đường dẫn Linux mặc định, đặt `SERIF` thành tiền tố tuyệt đối của tệp font (trước `Regular.ttf`, `Bold.ttf`, `Italic.ttf`). Các lệnh trên hướng dẫn tái tạo riêng lô 3, không khẳng định tái tạo toàn bộ các lô cũ từ đây.
