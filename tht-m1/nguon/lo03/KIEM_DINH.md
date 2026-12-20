# M1 · Lô 03: mục tiêu 1.000 câu dùng được

## Phạm vi và nguồn

Lô này gồm 300 câu Toán–Logic mới: 180 trắc nghiệm, 120 trả lời ngắn; 110 Cơ bản, 80 Khá, 110 Nâng cao. Xem [ma trận](MA_TRAN.md) và tệp JSON của từng chuyên đề. Mỗi mã có đề, đáp án, lời giải và ghi chú `coChe` chỉ dành cho người biên tập. Không sửa tệp dữ liệu của kho 700; không thay cơ chế soạn đề nhanh, thời gian, in, lịch sử hoặc xác thực.

Để sửa một câu, tra mã `M1-L03-XX-NNN` trong `XX.json`. Đồng bộ đề, phương án, đáp án và lời giải. Hướng giải dùng giá trị phương án, không dùng chữ A/B/C/D vì ứng dụng đảo thứ tự. Chạy chương trình kiểm riêng của chuyên đề sau khi thay dữ kiện; dựng lại `data/lo03.js` thay vì sửa tệp này trực tiếp.

## Nâng cấp kho lưu trên trình duyệt

Kho mới lấy nguyên 730 mục của bản 700 rồi bổ sung đúng 300. Bài đã lưu trong lịch sử giữ nguyên, kể cả bản cũ có lời giải khác. Kho đã lưu có đủ các mã gốc và còn dấu vết ảnh gốc thì thêm lô 03 một lần. Phần sửa, xóa và tệp nhập của người dùng không bị ghi đè. Dùng cờ riêng cho từng lô; việc đã xét lô 02 không ngăn nhận lô 03 và không làm sống lại mục lô 02 đã xóa. Nếu kho thiếu mã gốc hoặc đã chuyển toàn bộ ảnh sang dạng nhúng thì giữ nguyên và không tự thêm lô, như chính sách trước. Với bản nhập cũ tự tạo giống hệt kho gốc mà không lưu dấu xuất xứ, không thể nhận diện tuyệt đối. Con số 1.000 áp dụng cho kho chuẩn, không bắt ép kho tùy chỉnh.

## Lệnh kiểm (từ gốc kho)

```sh
python scripts/build_m1_lo03.py
python scripts/build_m1_lo03.py --check
for t in 01 02 03 07 12 13 15; do python "tht-m1/nguon/lo03/check$t.py" || exit; done
node tht-m1/test-lo03.cjs
node tht-m1/test-lo02.cjs
node tht-m1/test-lo01.cjs
node tht-m1/test-exam.cjs
node tht-m1/test-sync.cjs
node tht-m1/test-generators.cjs
M1_CHROMIUM=/duong-dan/chromium python scripts/test_m1_lo03.py
M1_CHROMIUM=/duong-dan/chromium python scripts/test_m1_lo02.py
M1_CHROMIUM=/duong-dan/chromium python scripts/test_m1_quick.py
```

Cần Node, Python 3, Playwright, PyMuPDF và Chromium để kiểm trên trình duyệt. Các bài kiểm trình duyệt dùng cấu hình thử cục bộ, không dùng mã thật hoặc Drive thật.

## Kết quả trước bàn giao

- Dựng và đối chiếu dữ liệu: 300 mã mới; 1.030 mục và 1.000 câu được `ready()` chọn. Bảy bộ tính lại cho 300/300 kết quả khớp. Đề kiểm còn xác nhận 63 tổ hợp chuyên đề × mức × mã, đúng đáp án sau đảo phương án.
- Rà theo cách giải trong và giữa các nhóm; thay các bài chỉ đổi dữ kiện từ cách đếm số trang, xếp chữ số để hiệu nhỏ nhất, suy luận cùng hai lần cân, và một số bài hình không gian. Công cụ `python scripts/audit_m1_lo03_overlap.py` xếp 214.800 cặp với các mục cũ phù hợp và 44.850 cặp nội bộ để đọc đối chiếu. Điểm gần không tự quyết định một câu là trùng. Ví dụ 03-011 tìm hai chữ số giống nhau từ tổng đơn vị, còn 03-040 phải xét có nhớ hay không và đối chiếu thêm quan hệ hàng chục; 15-037 phải bảo đảm hai cặp rời, không chỉ một cặp gần nhau như một câu cũ.
- Chromium localhost: nâng cấp từ kho 700, bảo toàn ô đã sửa/xóa, kho nhập và lịch sử; tạo đề nhập mã tay và đề nhanh 12 + 8 ở 390/1280 px; kiểm bản in, nội dung DOCX, PDF lưu được và mở lại đề. Các hồi quy chọn đề, bộ sinh, đồng bộ mô phỏng, giao diện soạn nhanh và thông tin đơn vị vẫn đạt.
- Chưa thử trên lớp, máy in thật, Safari iPhone, Microsoft Word hoặc Drive thật.
