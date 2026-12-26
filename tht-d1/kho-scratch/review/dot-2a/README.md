# Đợt 2A · 50 bài mới

Nhánh `grok/kho-scratch-dot-2a`. Mốc bài: lô 1 `f547f87`, lô 2 `0ff82c01f7ad9c7c4fdc1195e73c9ca6ff4bf595`, lô 3 `c52d90a6d03974c201ae6df01e41661788ed31dd`, lô 4 `c797e1e191b52194a2c7ec3cf040dde521c58f13`, lô 5 `4c9176497ec6e2e4e955b068e5ce45a52c4147d0`. Tiến độ `80dffce`. Tích hợp main `e2d7dc5` (PR #58) tại `85db192`. Kho có 150 bài. Không gộp PR này.

[50 sân khấu lúc kết thúc](san-khau.jpg) · [Ba bài tự ráp](tu-lap.jpg) · [Nhật ký VM](kiem-thu.txt)

## Mười mục nghiệm thu

| Mục | Kết quả Đợt 2A |
|---|---|
| 1. Tệp và tài nguyên | VM nạp và chạy 150 bài sau khi gộp. Khung cảnh 0 của 150 bài khớp `frames.js`. Giữ 70 mã và 88 SVG đã duyệt. Mười hai vật tạm nằm ở bảng riêng, không đưa vào `objects`. |
| 2. Cảnh mẫu | Cảnh mẫu của 50 bài để trống lệnh học sinh. Khối đáp án chỉ có ở bản hoàn chỉnh. Ba bài ráp lại từ cảnh mẫu bằng Scratch Blocks. |
| 3. Dựng theo từng bước | Mỗi bài có 4–10 bước, mỗi tập lệnh một bước. Ráp độc lập S011, S061, S067 trong `tests/student_blocks.py`, không lấy khối từ tệp đáp án. Công thức S001, S051, S201 của Đợt 1b vẫn còn. |
| 4. Kết quả và cờ xanh | 150 bài, 1463 điều kiện sau khi sửa tương tác lô 5, mỗi bài ít nhất 3. Năm mươi bài mới có 1105 điều kiện và 2072 khối không tính bóng. Bản hoàn chỉnh chạy hai lượt trên cùng VM. GUI đặt lại khớp vị trí sau cờ. |
| 5. Phản hồi sau cờ | `quiet` rỗng. Cả 150 bài có lời nói, chuyển động hoặc biến đổi trong cửa sổ đầu của VM. |
| 6. Chơi trên sân khấu | 50 bài Đợt 2A đã kiểm lại trên Scratch GUI 5.3.0 sau khi sửa tương tác. Bài kéo hoặc chọn có hai kết quả và một phản hồi sai. Bài hoạt cảnh một lần bấm được giữ. Ảnh kết thúc của đợt đầu nằm trong [san-khau.jpg](san-khau.jpg). |
| 7. Tìm lỗi | 198 lỗi cài sẵn đều làm hỏng ít nhất một điều kiện khi tách riêng. Khôi phục khối thì tập lệnh và kết quả VM trở lại đúng. Năm mươi bài mới mỗi bài một lỗi. |
| 8. Kích thước và vật thể | `weak` rỗng trên `node test.cjs` không có `--sample`. Ngưỡng khối và số vai giữ nguyên. Đối chiếu tên vai và mã `@` với kế hoạch. |
| 9. Độ khác biệt | `repeated` rỗng trên cả 150 bài. Mỗi bài có hướng dẫn và hai thử thách. Bộ quét từ cấm và lỗi chính tả trên các tệp nguồn trả về sạch. |
| 10. In A4 | Chromium sáng và tối, mười nhóm, 200 trang. Mỗi phiếu một A4. Kiểm câu “Em tự chấm” hoặc “Gợi ý thử thách”, mép chữ và tỷ lệ điểm tối. WebKitGTK không chạy được trên máy macOS này. Không hạ ngưỡng. |

## Hồi quy sau PR #58

`node vat-the.cjs --check` và `node test.cjs` cùng trả mã 0 tại `85db192`. `weak`, `repeated`, `quiet`, `failed` đều rỗng. `bugCount` là 198. Mười bài đầu nhóm đủ khối và nhân vật. Dữ liệu mười bài đó lấy từ main `e2d7dc5`. Dữ liệu 50 bài mới không đổi trong lần gộp.

Phiếu của 50 bài đã đạt trước lần gộp, vì lớp `long-solution` của bài có `n` vẫn chỉ bật ở mức 5 hoặc khi bài đặt `dense`. PDF ở `/tmp/dot2-print/chromium-dot2-{light,dark}-{0..9}.pdf`. Ảnh GUI ở `/tmp/dot2-stage` và `/tmp/dot2-stage-{20,30,40,50}`.

## Sửa tương tác · lô 1

Mốc `71b616803095b9f3945971472f241f0fc5c6a3f9`. Sáu bài có thao tác thật: S017 vuốt bóng, S024 chạm lá, S033 kéo đỉnh, S043 kéo cờ, S061 chạm giọt hai lần, S074 kéo chân trời. Mỗi bài thử hai thao tác ra hai kết quả và một phản hồi sai. S011, S067, S083, S093 vẫn một lần bấm. `node test.cjs` 150 bài, `bugCount` 198. Phiếu nhóm 1–2 in lại đủ 40 trang tại `/tmp/dot2-print-fix/`. GUI 10 bài, ảnh đầu / giữa / cuối tại `/tmp/dot2-stage-fix/`. Ráp S011, S061, S067. Chưa kiểm WebKitGTK, màn hình chạm vật lý, loa và máy in giấy.

## Sửa tương tác · lô 2

Mốc `9c50d3bab1b24053127d69e802f34cff3c758538`. Bảy bài có thao tác thật: S111 bấm đồng hồ tám lần rồi chuông, S124 chọn số phách, S133 kéo sách, S143 chọn độ nâng, S174 chọn số bậc, S183 kéo mốc, S193 kéo biên hoa. Mỗi bài thử hai thao tác ra hai kết quả và một phản hồi sai. S117, S161, S168 vẫn một lần bấm. `node test.cjs` 150 bài, 969 điều kiện, `bugCount` 198. Năm mươi bài mới lúc đó có 611 điều kiện và 1992 khối không tính bóng. Phiếu nhóm 3–4 in lại đủ 40 trang tại `/tmp/dot2-print/chromium-dot2-{light,dark}-{2,3}.pdf`. GUI 10 bài, ảnh đầu / giữa / cuối tại `/tmp/dot2-stage-lot2/`. Ráp S011, S061, S067 từ lô 1, không ráp lại ở lô này. Chưa kiểm WebKitGTK, màn hình chạm vật lý, loa và máy in giấy.

## Sửa tương tác · lô 3

Mốc `cc322a98e30f76c90bed4ce9e48fbdd1b2cc853c`. Bảy bài có thao tác thật: S218 kéo thẻ, S224 chọn số giây, S233 chọn số nhân, S261 kéo đèn, S274 dán tem, S283 chỉnh độ ẩm, S293 chọn chế độ. Mỗi bài thử hai thao tác ra hai kết quả và một phản hồi sai. S211, S243, S268 vẫn một lần bấm. `node test.cjs` 150 bài, 1125 điều kiện, `bugCount` 198. Năm mươi bài mới có 767 điều kiện và 2019 khối không tính bóng. Phiếu nhóm 5–6 in lại đủ 40 trang tại `/tmp/dot2-print-lot3/chromium-dot2-{light,dark}-{4,5}.pdf`. GUI 10 bài, ảnh đầu / giữa / cuối của bài kéo hoặc chạm tại `/tmp/dot2-stage-lot3/`. Ráp S011, S061, S067 từ lô 1, không ráp lại ở lô này. Thẻ số S283 chuyển từ (-150, 80) xuống (150, -70) vì bảng biến che vùng chạm; giữ mã, kích thước 36 và tâm. S218 bỏ bước vẽ ba hàng vì mức 2 hết 28 khối; thỏ vẫn đọc tổng. S261 bỏ đổi viền vì 15 khối dùng cho kéo và kiểm khoảng cách. S293 bỏ nhánh chết khi chế lớn hơn 1 để phiếu giáo viên vừa một A4; Trời, Người và Tay là danh sách sẵn. Chưa sửa 20 bài lô 4 và lô 5. Chưa kiểm WebKitGTK, màn hình chạm vật lý, loa và máy in giấy.

## Sửa tương tác · lô 4

Mốc `913d92ae6dabdd42f90fd2a10114617bbeb9af42`. Chín bài có thao tác thật: S311 chọn lá hoặc cá, S321 kéo bóng, S328 kéo giỏ, S337 chọn làn rồi thỏ, S343 chọn đồng hồ hoặc cá, S371 chọn màu ngọc, S379 chọn ngọc hoặc giọt, S387 chọn nhánh, S393 chọn đúng hoặc sai. Mỗi bài thử hai thao tác ra hai kết quả và một phản hồi sai. S361 vẫn một lần bấm. `node test.cjs` 150 bài, 1304 điều kiện, `bugCount` 198. Năm mươi bài mới có 946 điều kiện và 2047 khối không tính bóng. Phiếu nhóm 7–8 in lại đủ 40 trang tại `/tmp/dot2-print-lot4/chromium-dot2-{light,dark}-{6,7}.pdf`. GUI 10 bài, ảnh đầu / giữa / cuối của bài kéo hoặc chọn tại `/tmp/dot2-stage-lot4/`. Ráp S011, S061, S067 từ lô 1, không ráp lại ở lô này. S311 không có lời nhắc thứ ba vì mức 1 đúng 15 khối; bấm cá là phản hồi sai. S321 dùng kéo thả vì không thử được cú chạm giữa lúc bóng đang chạy; mỗi lượt một lần thả. S337 dùng phiếu dày `dense` để giáo viên vừa một A4, không hạ ngưỡng. S343 bỏ cờ rỗng của lá sen để phiếu vừa trang. S393 tách bước leo sang thông điệp riêng để phiếu vừa trang. Vật thể tạm giữ mã, kích thước, tâm và vùng chạm. Chưa sửa 10 bài lô 5. Chưa kiểm WebKitGTK, màn hình chạm vật lý, loa và máy in giấy.

## Sửa tương tác · lô 5

Mốc `93ec14d77c51fd904667baf9f4bd823cbeb42852`. Mười bài có thao tác thật: S411 kéo mặt trời, S418 bỏ phiếu, S425 chọn chai, S433 chọn thùng, S443 chọn mưa hoặc nắng, S461 bấm vé, S471 mượn và trả, S481 tô giờ rảnh, S490 đặt chốt, S497 chọn đơn. S411 và S461 có hai thao tác vì mức 1 đúng 15 khối. Tám bài còn lại thử hai kết quả và một phản hồi sai. `node test.cjs` 150 bài, 1463 điều kiện, `bugCount` 198. Năm mươi bài mới có 1105 điều kiện và 2072 khối không tính bóng. Phiếu nhóm 9–10 in lại đủ 40 trang tại `/tmp/dot2-print-lot5/chromium-dot2-{light,dark}-{8,9}.pdf`. GUI 10 bài, ảnh đầu / giữa / cuối tại `/tmp/dot2-stage-lot5/`. Ráp S011, S061, S067 từ lô 1, không ráp lại ở lô này. S411 để mặt trời nói ngày; mầm không nói hộ và không đổi trang phục, vì 15 khối dùng cho kéo và về nhà. S461 bấm vé chứ không kéo tự do, và khóa không trượt, vì 15 khối không đủ cho kéo và so ngày. S433 dùng phiếu dày `dense` và S497 tách cờ xanh trên phiếu để giáo viên vừa một A4, không hạ ngưỡng. Vật thể tạm giữ mã, kích thước, tâm và vùng chạm. Chưa kiểm WebKitGTK, màn hình chạm vật lý, loa và máy in giấy.

## Năm mươi bài

Cột khối không tính khối bóng. Cột điều kiện là số khóa VM của bản hoàn chỉnh.

| Mã | Khối | Điều kiện |
|---|---|---|
| S011 | 15 | 4 |
| S017 | 25 | 15 |
| S024 | 45 | 21 |
| S033 | 56 | 21 |
| S043 | 83 | 28 |
| S061 | 15 | 12 |
| S067 | 18 | 4 |
| S074 | 45 | 26 |
| S083 | 42 | 5 |
| S093 | 62 | 8 |
| S111 | 14 | 12 |
| S117 | 23 | 4 |
| S124 | 43 | 26 |
| S133 | 66 | 29 |
| S143 | 62 | 26 |
| S161 | 15 | 5 |
| S168 | 28 | 8 |
| S174 | 45 | 27 |
| S183 | 74 | 33 |
| S193 | 75 | 33 |
| S211 | 15 | 6 |
| S218 | 28 | 24 |
| S224 | 41 | 33 |
| S233 | 54 | 39 |
| S243 | 68 | 13 |
| S261 | 15 | 15 |
| S268 | 27 | 6 |
| S274 | 44 | 33 |
| S283 | 52 | 37 |
| S293 | 67 | 38 |
| S311 | 15 | 14 |
| S321 | 28 | 27 |
| S328 | 43 | 36 |
| S337 | 56 | 36 |
| S343 | 76 | 30 |
| S361 | 14 | 5 |
| S371 | 27 | 24 |
| S379 | 28 | 27 |
| S387 | 51 | 33 |
| S393 | 68 | 39 |
| S411 | 15 | 5 |
| S418 | 28 | 8 |
| S425 | 28 | 8 |
| S433 | 61 | 9 |
| S443 | 67 | 13 |
| S461 | 15 | 6 |
| S471 | 20 | 7 |
| S481 | 45 | 8 |
| S490 | 53 | 9 |
| S497 | 72 | 12 |

## Vật thể tạm — An/M thay hình, chưa nghiệm thu

| Mã | Bài |
|---|---|
| binh | S224, S425, S433 |
| bong | S017, S033, S321 |
| cong | S293 |
| giay | S433 |
| hoa | S061, S193, S443 |
| hop | S418 |
| la | S024, S311, S343, S371 |
| nuoc | S061, S224, S283, S379, S443 |
| qua | S328, S433 |
| sach | S083, S093, S133, S471, S481, S497 |
| tem | S274 |
| trong-nhac | S124 |

Bảng đủ khung, tâm và trạng thái ở `do-hoa/BANG_VAT_THE_TAM_DOT_2.md`. Tình trạng từng dòng: Tạm — An/M thay hình, chưa nghiệm thu.

## Giới hạn

Chưa thử với học sinh, trên màn hình chạm vật lý, loa hoặc máy in giấy. WebKitGTK không có trên máy này. `tests/print.py` chính thức không chạy local vì symlink Chromium treo; phiếu dùng Chrome for Testing đúng đường dẫn và cùng ngưỡng `verify_dot`.
