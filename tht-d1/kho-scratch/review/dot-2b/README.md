# Đợt 2B · 50 bài mới

Nhánh `grok/kho-scratch-dot-2b`, tách từ Đợt 2A. Mốc bài: cụm 1 `9ef5ef93600c143a93dd31808b794865721aa967`, cụm 2 `0866f7bd652eb1f8182470ef5a61feb25d812389`, cụm 3 `4d2cdedd4ac4e18f67e65900f75eb78db01e864e`, cụm 4 `8b4529d5798954e9092ddfe02afdb8612f77a463`, cụm 5 `d398dba065acbae9f7bb283144990f666ba5da75`. Kho trên nhánh này có 200 bài. PR này vào `grok/kho-scratch-dot-2a`, không vào main. PR Đợt 2A https://github.com/lebaotu/tule68/pull/59 vẫn mở, chưa gộp.

[50 sân khấu lúc kết thúc](san-khau.jpg) · [Ba bài tự ráp](tu-lap.jpg) · [Nhật ký VM](kiem-thu.txt)

## Mười mục nghiệm thu

| Mục | Kết quả Đợt 2B |
|---|---|
| 1. Tệp và tài nguyên | VM nạp và chạy 200 bài. Khung cảnh 0 của 200 bài khớp `frames.js`. Giữ SVG đã duyệt, không sửa byte. Vật tạm nằm ở bảng riêng, không đưa vào `objects`. |
| 2. Cảnh mẫu | Cảnh mẫu của 50 bài để trống lệnh học sinh. Khối đáp án chỉ có ở bản hoàn chỉnh. Ba bài ráp lại từ cảnh mẫu bằng Scratch Blocks. |
| 3. Dựng theo từng bước | Mỗi bài có 4–10 bước. Ráp độc lập S012, S062, S212 trong `tests/student_blocks.py`, không lấy khối từ tệp đáp án. Công thức S011, S061, S067 của Đợt 2A và S001, S051, S201 của Đợt 1b vẫn còn. |
| 4. Kết quả và cờ xanh | 200 bài, 1225 điều kiện, mỗi bài ít nhất 3. Năm mươi bài mới có 478 điều kiện và 1963 khối không tính bóng. Bản hoàn chỉnh chạy hai lượt trên cùng VM. GUI đặt lại khớp vị trí sau cờ. |
| 5. Phản hồi sau cờ | `quiet` rỗng. Cả 200 bài có lời nói, chuyển động hoặc biến đổi trong cửa sổ đầu của VM. |
| 6. Chơi trên sân khấu | 50/50 bản hoàn chỉnh và bản tìm lỗi chơi bằng chuột hoặc chạm của Playwright trên Scratch GUI 5.3.0. Kiểm cờ xanh, đặt lại, kết thúc và bấm lần hai. Ảnh kết thúc nằm trong [san-khau.jpg](san-khau.jpg). |
| 7. Tìm lỗi | 248 lỗi cài sẵn đều làm hỏng ít nhất một điều kiện khi tách riêng. Khôi phục khối thì tập lệnh và kết quả VM trở lại đúng. Năm mươi bài mới mỗi bài một lỗi. |
| 8. Kích thước và vật thể | `weak` rỗng trên `node test.cjs` không có `--sample`. Ngưỡng khối và số vai giữ nguyên. Đối chiếu tên vai và mã `@` với kế hoạch. |
| 9. Độ khác biệt | `repeated` rỗng trên cả 200 bài. Mỗi bài có hướng dẫn và hai thử thách. Bộ quét từ cấm và lỗi chính tả trên các tệp nguồn trả về sạch. |
| 10. In A4 | Chromium sáng và tối, mười nhóm, 400 trang. Mỗi phiếu một A4. Kiểm câu “Em tự chấm” hoặc “Gợi ý thử thách”, mép chữ và tỷ lệ điểm tối. WebKitGTK không chạy được trên máy macOS này. Không hạ ngưỡng. |

## Kiểm trên nhánh 2B

`node vat-the.cjs --check` và `node test.cjs` cùng trả mã 0. `weak`, `repeated`, `quiet`, `failed` đều rỗng. `bugCount` là 248. Ngưỡng không đổi.

Phiếu của 100 bài Đợt 2 (50 bài 2A và 50 bài 2B) đạt trên Chrome for Testing: `/tmp/dot2-print/chromium-dot2-{light,dark}-{0..9}.pdf`. Ảnh GUI ở `/tmp/dot2b-stage-10`, `/tmp/dot2b-stage-20`, `/tmp/dot2b-stage-30`, `/tmp/dot2b-stage-40`, `/tmp/dot2b-stage-50`. Ảnh ráp cảnh mẫu ở `/tmp/dot2b-assemble`.

## Năm mươi bài

Cột khối không tính khối bóng. Cột điều kiện là số khóa VM của bản hoàn chỉnh.

| Mã | Khối | Điều kiện |
|---|---|---|
| S012 | 12 | 6 |
| S018 | 24 | 8 |
| S025 | 40 | 10 |
| S034 | 49 | 12 |
| S044 | 75 | 16 |
| S062 | 15 | 4 |
| S068 | 28 | 8 |
| S075 | 45 | 11 |
| S084 | 54 | 13 |
| S094 | 68 | 12 |
| S112 | 15 | 6 |
| S118 | 27 | 9 |
| S125 | 45 | 9 |
| S134 | 46 | 12 |
| S144 | 75 | 12 |
| S162 | 15 | 6 |
| S169 | 26 | 9 |
| S175 | 40 | 10 |
| S184 | 58 | 13 |
| S194 | 62 | 17 |
| S212 | 15 | 6 |
| S219 | 25 | 10 |
| S225 | 41 | 7 |
| S234 | 43 | 9 |
| S244 | 77 | 14 |
| S262 | 15 | 5 |
| S269 | 28 | 7 |
| S275 | 31 | 8 |
| S284 | 50 | 12 |
| S294 | 65 | 11 |
| S312 | 12 | 4 |
| S322 | 28 | 8 |
| S329 | 39 | 7 |
| S338 | 49 | 10 |
| S344 | 62 | 12 |
| S362 | 13 | 5 |
| S372 | 24 | 8 |
| S380 | 39 | 9 |
| S388 | 47 | 9 |
| S394 | 64 | 11 |
| S412 | 15 | 7 |
| S419 | 27 | 7 |
| S426 | 36 | 9 |
| S434 | 41 | 13 |
| S444 | 65 | 14 |
| S462 | 15 | 7 |
| S472 | 27 | 10 |
| S482 | 36 | 10 |
| S491 | 53 | 11 |
| S498 | 62 | 15 |

## Vật thể tạm — An/M thay hình, chưa nghiệm thu

Đây chưa phải đồ họa đã nghiệm thu. Không gọi các mã này là đồ đã duyệt.

| Mã | Bài |
|---|---|
| ban | S412, S444 |
| banh | S212 |
| binh | S224, S425, S433, S275 |
| bong | S017, S033, S321, S025, S329 |
| cong | S293 |
| giay | S433 |
| hoa | S061, S193, S443, S162, S194, S234, S322, S338, S372, S380, S388 |
| hop | S418 |
| la | S024, S311, S343, S371 |
| nuoc | S061, S224, S283, S379, S443, S275, S419 |
| phao | S118, S491 |
| qua | S328, S433, S244, S312, S344, S426, S472 |
| sach | S083, S093, S133, S471, S481, S497, S062, S094, S225 |
| tem | S274 |
| thuoc | S412, S444 |
| trong-nhac | S124, S112, S144 |

Bảng đủ khung, tâm và trạng thái ở `do-hoa/BANG_VAT_THE_TAM_DOT_2.md`. Tình trạng từng dòng: Tạm — An/M thay hình, chưa nghiệm thu. Mã mới của lô này là `thuoc` và `ban`. `dich`, `moc`, `truong`, `tram`, `ngay` và `co` là đồ đã có, không sửa SVG.

## Giới hạn

Chưa thử với học sinh, trên màn hình chạm vật lý, loa hoặc máy in giấy. WebKitGTK không có trên máy này. `tests/print.py` chính thức không chạy local vì symlink Chromium treo; phiếu dùng Chrome for Testing đúng đường dẫn và cùng ngưỡng kiểm trang.
