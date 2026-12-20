# Kiểm định lô 01 · 100 câu M1

|Chuyên đề|Cơ bản|Khá|Nâng cao|I · Trắc nghiệm|II · Trả lời ngắn|Tổng|
|---|---:|---:|---:|---:|---:|---:|
|07 · Cực trị có ràng buộc|10|10|13|20|13|33|
|13 · Hình không gian|10|10|14|20|14|34|
|15 · Trường hợp xấu nhất, cân và tìm kiếm|10|10|13|20|13|33|
|**Tổng**|**30**|**30**|**40**|**60**|**40**|**100**|

- Dữ liệu 3 tệp JSON là nơi sửa từng mã. `diagram` là dữ liệu vẽ, không phải lời giải. Có 14 bảng minh họa tạo từ ma trận và luôn có mô tả bằng chữ trong đề. Không sửa trực tiếp `data/lo01.js`.
- Cơ bản dùng một ý chính, Khá kết hợp vài điều kiện, Nâng cao dùng cận, ví dụ đạt, hoặc bảng nhỏ để loại trường hợp. Không yêu cầu công thức hoặc thuật ngữ cấp trên. Chưa có thí điểm trên lớp để đo độ khó/thời gian thực tế.
- Kiểm 100 đáp án bằng phép tính độc lập/thuật toán liệt kê theo nhóm: `check07-source.py` 33, `check13.py` 34, `check15.py` 33. Kiểm 20 câu trắc nghiệm ở mỗi nhóm và đáp án vẫn đúng sau đảo. Lời giải gồm lý do và bước tính; bài cực trị có cả cận lẫn ví dụ đạt.
- Giữ 330 câu cũ và 45 mẫu sinh nguyên vẹn. Bản mới có 430 mục, 399 câu sẵn sàng sau lọc trùng. So các câu mới với kho cũ và chính lô mới bằng dò cặp từ sau khi che số, rồi đọc lại cặp gần. Cùng chuyên đề có thể dùng chung kiến thức, nhưng luật hoặc nhiệm vụ khác nhau. Ví dụ các bài sơn mặt lần lượt đếm phần giao cặp màu và phần sơn trên mặt cắt mới. Tệp [ma trận](MA_TRAN.md) ghi cách suy luận từng mã.
- Kiểm trình duyệt cục bộ 390/1280 px: chọn 3 nhóm và 3 mức; đề 12 + 8 có cả câu mới; xuất Word/PDF có lời giải chi tiết; mở lại đúng mã. Kho cũ có đủ mã gốc được thêm đúng một lần, không ghi đè phần sửa; kho riêng hoặc kho đã xóa câu gốc được giữ nguyên. Không thử PIN thật, Drive thật, iPhone thật hoặc in giấy.

## Tạo lại và kiểm

Chạy từ gốc repo với Python 3 và Pillow, phông DejaVu Sans. Nếu cần phông ở nơi khác, chỉ đường dẫn bằng `--font`. Muốn tái tạo byte giống hệt cần dùng cùng phiên bản Pillow/phông.

```sh
python scripts/build_m1_lo01.py
python scripts/build_m1_lo01.py --check
python tht-m1/nguon/lo01/check07-source.py
python tht-m1/nguon/lo01/check13.py
python tht-m1/nguon/lo01/check15.py
node tht-m1/test-lo01.cjs
python scripts/test_m1_lo01.py
```
