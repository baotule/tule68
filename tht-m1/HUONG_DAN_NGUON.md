# Tiếp quản mã nguồn M1

## Chỗ cần sửa

- **Giao diện Soạn đề, chân trang, logo:** `index.html`, `style.css`, chữ Việt/Anh trong `i18n.js`. Logo của ứng dụng về màn chào M1, không đặt lại bản nháp, không khóa phiên. Nút khóa riêng hoạt động như trước.
- **Đơn vị trên đề in:** `app.js` dùng cùng luồng PIN hiện có, nhưng luôn hỏi lại khi đổi, ẩn, hoặc khôi phục tên. Chỉ áp dụng cho đề sắp tạo. Tên được lưu trong `unitName` của đề, không đưa vào mã, hạt sinh đề hay cấu hình chọn câu. Đề cũ không có trường này giữ nguyên đầu đề cũ; chuỗi rỗng nghĩa là ẩn. Đầu trang web vẫn nhận diện Huỳnh Ngọc Huệ.
- **Xuất đề:** `export.js` dùng cùng tên đơn vị trong bản xem, In, PDF, Word và hướng dẫn chấm. Giữ tên đơn vị là dữ liệu văn bản, không ghép HTML thô.
- **Kho và mẫu sinh:** `data/bank.js`, `data/images.js` và `data/generators.js`. Không chỉnh kho ở đợt giao diện này. Quy tắc chọn câu/mã đề ở `exam.js`; lưu đề ở `history.js`; đồng bộ ở `sync.js`. Không đổi cấu trúc mã đề hoặc ghi đè bản đã lưu khi chỉnh giao diện.
- Không đổi thông số PIN đang vận hành khi chỉ chỉnh giao diện. Trang tĩnh dùng PIN để khóa thao tác trong ứng dụng, không dùng như quyền truy cập riêng cho nội dung nhạy cảm.

## Chạy thử

Từ gốc repo, chạy `python -m http.server 8000` rồi mở `http://localhost:8000/tht-m1/`. Dùng tài khoản/phiên đã được phép; không đưa PIN thật vào mã kiểm thử hoặc nhật ký.

Kiểm tự động dùng Python, Playwright, PyMuPDF và Chromium:

```sh
python -m pip install playwright pymupdf
python -m playwright install chromium
python scripts/test_m1_unit.py
node tht-m1/test-exam.cjs
node tht-m1/test-sync.cjs
```

Có thể đặt `M1_CHROMIUM` thành đường dẫn Chromium đã cài. Bộ kiểm chạy bản sao trên localhost với PIN thử riêng, kiểm bản nháp ở 390/1280 px, PIN sai và hủy, lưu/ẩn tên, mở đề cũ/lịch sử, In/Word/PDF, đổi ngôn ngữ và thao tác logo. Không kiểm PIN thật hoặc đồng bộ trực tiếp với Drive.

## Lô câu hỏi 01

100 câu lô 01 nằm ở `nguon/lo01/07.json`, `13.json`, `15.json`. Tìm theo mã `M1-L01-…`, sửa đề/đáp án/lời giải cùng nhau rồi chạy `python scripts/build_m1_lo01.py` để sinh lại `data/lo01.js` và bảng [ma trận](nguon/lo01/MA_TRAN.md). Lời giải có thể xuống dòng; trình xem, in, PDF và Word giữ các đoạn. [Báo cáo kiểm định](nguon/lo01/KIEM_DINH.md) ghi phân bố, cách tái tạo hình và các ca kiểm độc lập. Kho nhập riêng và đề cũ không bị thay thế.

### Soạn đề nhanh

Khối ở đầu thẻ **Soạn đề** nằm trong `index.html`, kiểu hiển thị trong `style.css`
và nhãn Anh/Việt trong `i18n.js`. Hai bộ chọn mức và chuyên đề dùng chung
giá trị với phần nhập tay, không đổi số câu, nguồn, năm học hoặc thời lượng.

Trong `app.js`, nhánh nhanh của `createExam` tìm mã số tiếp theo chưa dùng,
tự phân bổ theo chuyên đề, thêm giá trị ngẫu nhiên vào cấu hình và dùng
chung bộ chọn câu, lưu lịch sử và xuất tệp với luồng nhập tay.
Bản lưu giữ nguyên thứ tự câu và đáp án khi mở lại.
Mã được kiểm trên máy, và trên Drive nếu đã cấu hình đồng bộ và đang trực tuyến.
Khi ngoại tuyến chỉ có thể kiểm mã trên máy đang dùng.

Chạy `M1_CHROMIUM=/duong-dan/toi/chromium python scripts/test_m1_quick.py`
để thử cả thao tác nhanh và nhập tay bằng ngân hàng thật, trên máy chủ cục bộ
với cấu hình thử riêng.

## Lô câu hỏi 02

Tra mã `M1-L02-XX-NNN` trong `nguon/lo02/XX.json`. Xem [ma trận](nguon/lo02/MA_TRAN.md) và [cách dựng, kiểm định, nâng cấp kho](nguon/lo02/KIEM_DINH.md). Chạy `python scripts/build_m1_lo02.py` từ gốc kho để sinh lại `data/lo02.js`. Bản sửa V2-05-01 nằm riêng trong `nguon/lo02/sua.json`. Không sửa bản gốc hoặc chép bản sửa lên câu trong lịch sử.

### Lô 03: từ 700 lên 1.000 câu dùng được

- [Ma trận và nguồn từng nhóm](nguon/lo03/MA_TRAN.md).
- [Cách sửa, dựng lại, kiểm đáp án và nâng cấp kho](nguon/lo03/KIEM_DINH.md).
