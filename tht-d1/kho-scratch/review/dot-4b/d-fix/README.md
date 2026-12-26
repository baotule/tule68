# Đợt 4B — kiểm định kỹ thuật D

Cơ sở: main 55e5140c9d14cfbd953118a96bc4c9138edbb80c (350 bài đã phát hành). Phân bổ giữ đúng PHAN_BO_300.json, không phát hành lô dở. Hình vật thể tạm, M chưa duyệt đồ họa.

## Checkpoint 1 — 25/12/2026, 10/50 (nhóm 1–2)

| Mã | Cơ chế | GUI đúng/đối chứng | Lỗi cố ý |
|---|---|---:|---:|
| S021 | Chọn chiều ±30; 12/24 điểm thật trên đường tròn bán kính 80, không chồng lượt; hoa sáng | 3 | 1 |
| S022 | Chờ xe tới x=170 rồi mới sang, ghi x xe tại lúc bắt đầu bước; bấm lại giữa lượt không bỏ chờ | 3 | 1 |
| S023 | Kéo Cá đặt độ trôi -10/0/+10, chèo 4 nhịp cộng độ trôi, phao đánh dấu cột tới | 3 | 1 |
| S028 | Hai vật tới giao điểm cùng thời điểm (chênh đo 0 ms), đi chéo đổi làn ở độ cao 85/40 | 3 | 1 |
| S029 | Chọn ba hoa theo thứ tự bất kỳ, tránh chọn lặp, cộng khoảng cách thực, nét tam giác khép về hoa đầu; xóa lượt | 4 | 1 |
| S064 | Cá lặn thật, đổi nền mặt biển sang đáy biển rồi trở về bằng phao | 3 | 1 |
| S065 | Vé lật hai mặt thật và chọn hai nền khác nhau | 3 | 1 |
| S070 | Đêm–lời kể–bình minh, sách mở/khép; bấm kép không hủy lượt | 3 | 1 |
| S079 | Kéo mặt nạ, đo khoảng cách 35, đổi trang phục/lời thoại rồi tháo; không cần loa | 3 | 1 |
| S092 | Đại từ chỉ nhận sau đúng một tên, chặn mơ hồ và trùng; thư mở khi đủ câu | 4 | 1 |

- 32 ca tương tác đúng/đối chứng trong scratch-gui 5.3.0 Chromium, 10/10 bản lỗi thật bị phát hiện.
- 10 bài VM mới: 126 điều kiện. Hồi quy toàn kho: 360 bài, 5.019 điều kiện, 408 lỗi cố ý lộ; không weak/repeated/quiet/failed. `node vat-the.cjs --check` đạt. 350 tệp data cũ không đổi, 350 frame JSON cũ khớp chính xác.
- 320 trang A4 Chromium nhóm 1–2 (80 nền, 80 đợt 2, 80 đợt 3, 80 đợt 4), gồm HS/GV sáng/tối, no undefined, bộ lọc và ZIP 3 biến thể kiểm đạt. Đã xem đủ 20 trang HS/GV của 10 mã mới cả hai giao diện, kiểm ảnh sân khấu; vị trí S022/S023 và nét/cast S029 đã chỉnh rồi chạy lại.
- Thêm hỗ trợ nền thứ hai có tài nguyên riêng cho S064/S065 và tải offline; hành vi nền cũ giữ nguyên. Tài nguyên tạm 7 SVG theo manifest `do-hoa/BANG_VAT_THE_TAM_DOT_3.md`. Không thêm âm thanh.
- Các ca GUI sau chỉnh cuối: S021/S028/S064/S065/S070/S079/S092 trong d4b-gui-final; S022/S023 trong d4b-gui-vis; S029 trong d4b-gui29. Full VM d4b-cp1-full-final, print d4b-cp1-print-final. Tệp log/ảnh là dữ liệu kiểm thử tại môi trường thực thi, không đưa ảnh/log trung gian lên main.
- Giới hạn: chưa WebKitGTK, Windows phòng Tin hay máy in thật; không phải nghiệm thu đồ họa. Main vẫn 350 chính thức; tiếp 40 bài 4B, nghiệm thu toàn lô rồi phát hành 400.

## Checkpoint 2 — 25/12/2026, 20/50 (nhóm 3–4)

| Mã | Cơ chế | GUI đúng/đối chứng | Lỗi cố ý |
|---|---|---:|---:|
| S121 | Vuốt xuống ít nhất 30 bước, mức tín hiệu -20, kẹp đáy 20; kích cỡ thay đổi thật, y trở về 65; vuốt lên không giảm, Sách đặt lại | 4 | 1 |
| S130 | Hai lá Tắt/Bật riêng; nháy đúng vai được bật, vòng 2 lượt, hook đếm hiệu ứng sáng thật 0/2/4 | 4 | 1 |
| S131 | Thẻ ½/1 ghi theo thứ tự, con trỏ +30/+60 và nét Pen đúng độ dài, tổng phách, chặn vượt 4 và xóa được | 4 | 1 |
| S132 | 4/6 phách, đo thứ tự Thỏ lên ở phách lẻ, Rùa xoay 90° phách chẵn, chào chung, chống bấm chồng | 3 | 1 |
| S136 | Chọn 6/8/10/12; hai trống đổi mặt SÁNG theo chu kỳ 3/2; ghi phách chung 6,12, đo mỗi lượt thực | 4 | 1 |
| S165 | Bấm đúng chấm hai bên lá, vẽ gân đứng 70, trở về tâm rồi rẽ 47,434 bước, thay nét cũ | 3 | 1 |
| S166 | Hai đỉnh A/B thật; hai nét nối từ hai chân mái tới đúng điểm chạm, thân nhà không có mái vẽ sẵn | 3 | 1 |
| S167 | Kéo đúng Bút, đồng hành đi theo x và y+40; hook đo 24/18/30 cặp đầu/cuối nét song song thật, gồm cả đường gấp khúc | 3 | 1 |
| S196 | Hai độ rộng 20/40; tim qua bốn góc, đếm cạnh chéo để chặn đường tự cắt; tim hợp lệ tạo hai mép vuông kín, đo 3 đường kín/cạnh thực | 4 | 1 |
| S197 | Hai điểm chạm độc lập, bán kính tăng tối đa 10, chia đều phần còn thiếu ở nhịp cuối, đánh dấu tọa độ tiếp xúc; đo 90/50 x20, 40/100 x-30, 95/45 x25, 140/0 x70, chạm lặp/reset | 6 | 1 |

- 38 ca tương tác đúng/đối chứng trong scratch-gui 5.3.0 Chromium và 10 bản lỗi cố ý. Đợt 4B lũy kế 70 ca đúng/đối chứng + 20 lỗi. Không đặt biến/đáp án trực tiếp trong test; GUI dùng thao tác thật, VM gửi tín hiệu và quan sát trạng thái.
- 214 điều kiện VM mới; 370 bài hồi quy, 5.233 điều kiện, 418 lỗi cố ý lộ; không weak/repeated/quiet/failed. 360 data cũ không đổi, 360 frame JSON cũ giống chính xác. Kiểm node vat-the.cjs --check.
- 320 trang A4 Chromium nhóm 3/4 (80 nền, 80 đợt 2, 80 đợt 3, 80 đợt 4); 16 PDF kiểm filter/ZIP 3 biến thể, không undefined, đủ 20 trang HS/GV mới ở từng giao diện sáng/tối. Đã xem ảnh GUI, phiếu in và sửa che nút/mốc ở S131/S136/S196.
- Tài nguyên tạm riêng 23 SVG, chi tiết mã/khung/vùng bấm trong do-hoa/BANG_VAT_THE_TAM_DOT_3.md. Nhóm 3 chỉ dùng tín hiệu thị giác, không thêm âm thanh. M chưa nghiệm thu đồ họa; chưa thử WebKitGTK, Windows thực địa, in giấy.
- Log cuối: d4b-cp2-full-exact, d4b-cp2-print-exact; GUI S121 d4b-cp2-gui1, S130/S132/S136/S165/S166 d4b-cp2-gui-a, S131/S167 d4b-cp2-gui-d, S196/S197 d4b-cp2-gui-c. Không tính ca trung gian thất bại đã sửa.
- Main giữ 350 bài chính thức. Chỉ phát hành đủ 50 bài đợt 4B sau gate toàn lô 400/400, 1.600 trang A4 và 3 cảnh mẫu dựng độc lập.

## Checkpoint 3 — 25/12/2026, 30/50 (nhóm 5–6)

| Mã | Cơ chế | GUI đúng/đối chứng | Lỗi cố ý |
|---|---|---:|---:|
| S240 | Bình 11 đơn vị, chọn cỡ 2/3/4; rót từng bình đầy, mực hạ thật, dừng đúng dư, đặt lại | 4 | 1 |
| S241 | Mốc trang 9/10/99/100/123, đếm theo ba nhóm chữ số, tính tổng 9/11/189/192/261, sách mở | 5 | 1 |
| S242 | Mỗi lớp thêm 2k−1 ô; Pen vẽ 4/9/25 ô cạnh 28, đo 16/36/100 cạnh kín, gốc ô khác nhau, màu từng lớp | 4 | 1 |
| S248 | Van vào/ra độc lập 1/5; bể 0–12, bảo toàn 6+vào−ra−tràn=nước, kiểm phút cạn và đặt lại | 4 | 1 |
| S249 | Tách chữ số và đảo thật từng trang trong 1–12/90–120/100–145; ghi các số đối xứng, mở/khép sách, xóa | 4 | 1 |
| S288 | Gió ±35, 6/10 nhịp, thuyền bước 25+Dòng, chỉ đảo khi qua phía đối diện, x=0 chưa đảo | 4 | 1 |
| S289 | Hai vị trí bóng lướt thật, suy ra bước 40/70; kéo bạn dự đoán, Thỏ và Bóng đi tiếp, tính lệch | 4 | 1 |
| S290 | Sáu phút theo đồng hồ thật, tốc 1/2, người học nhận từng thư trong hoặc sau lượt; bảo toàn tới−nhận=chờ, giữ đỉnh | 5 | 1 |
| S298 | Chọn tên/phí/tuyến riêng, kéo thư thật đến quầy, chỉ lỗi đầu tiên theo ưu tiên, snap bốn ô, chặn lặp, thư mới giữ thống kê | 6 | 1 |
| S299 | Giờ 6/12/17 và ba dự báo mưa, tính lịch 5 ngày; giọt ẩn/hiện và đổi cỡ, mầm lớn, so lượng dùng với lịch đều | 4 | 1 |

- 44 ca đúng/đối chứng GUI Chromium scratch-gui 5.3.0 và 10 bản lỗi cố ý; lũy kế đợt 4B 114 ca đúng/đối chứng + 30 lỗi. Test dùng nhấn/kéo thật, quan sát trạng thái, không điền đáp án. S242 đo hình học và màu Pen; S248, S290 kiểm bảo toàn.
- 278 điều kiện VM mới; 380 bài hồi quy, 5.511 điều kiện, 428 lỗi cố ý lộ; weak/repeated/quiet/failed rỗng. Kiểm vật thể đạt. 370 data cũ không đổi; 370 frame JSON cũ khớp chính xác.
- 320 trang A4 Chromium nhóm 5/6 (80 nền, 80 đợt 2, 80 đợt 3, 80 đợt 4), 16 PDF; bộ lọc, ZIP 3 biến thể đạt; xem đủ 20 phiếu HS/GV mới ở từng giao diện sáng/tối. S242 sửa tham số màu Pen để phiếu in không có undefined, tăng độ rộng nét; S248 chuyển Cá ra ngoài monitor, S249 chuyển Sách ra ngoài monitor và chờ list repaint, S298 giữ thư trong ô không che nhãn khay. Chạy lại đúng mã sửa.
- 31 SVG tạm riêng theo manifest; không đổi hình cũ, không thêm âm thanh. Chưa nghiệm thu đồ họa M, WebKitGTK, Windows thực địa, in thật.
- Log cuối d4b-cp3-full-exact4, d4b-cp3-print-exact4, GUI S240/241 d4b-cp3-gui-a; S288/289 d4b-cp3-gui-b; S242 d4b-cp3-gui-c; S290/299 d4b-cp3-gui-d; S248 d4b-cp3-gui-e; S298 d4b-cp3-gui-f; S249 d4b-cp3-gui-h. Không tính ca trung gian thất bại đã sửa.
- Main vẫn 350 chính thức, còn 20 bài; chỉ phát hành mốc 400 sau khi kiểm toàn lô.

## Checkpoint 4 — 25/12/2026, 40/50 (nhóm 7–8)

| Mã | Cơ chế | GUI đúng/đối chứng | Lỗi cố ý |
|---|---|---:|---:|
| S317 | Hai phao đỏ/xanh, sai trừ lượt, hết 3 lượt không cứu; Cá lướt thật về thuyền khi đúng | 4 | 1 |
| S327 | Ếch đổi bên thật ±30 quanh lá, mỗi nhịp đúng trượt 50, đổi mặt nghiêng; đủ 4 tới bờ, sai rơi/Mốc5 | 4 | 1 |
| S346 | Hai công thức bó, ba màu độc lập, không lấy quá mức; tổng thiếu/thừa và bảng từng màu, xóa giữ mẫu bó | 4 | 1 |
| S347 | Kéo hai hàng số thật, xoay 3 mặt; so sáu phép tính, quét chuỗi đúng theo hàng/cột, ưu tiên hàng khi hòa và đánh dấu Xóa đúng chỉ số trong Dãy | 4 | 1 |
| S348 | Trọng lượng 1/3, tuyến A/B có 3/5 bước, trả phí trước khi lướt; kiểm actual 8/2/4/3 bước, không âm năng lượng, thư đi cùng; chỉ so khi cùng trọng lượng | 4 | 1 |
| S366 | Thẻ sáng/tắt thật, chọn đúng mới tăng 2→3→4 ô, sai/nhấn sớm không tăng, hoàn thành 3/3 | 4 | 1 |
| S384 | Hàng đèn thật, thứ tự 1–3–2, từng mặt sáng/tắt đo được; đúng tăng dãy, sai giữ mức, chặn bấm lúc chiếu | 4 | 1 |
| S385 | Nhấn hai bạn leo 40/30 bước thật, bù người sau đúng 20 ở tầng kế, thắng 3 tầng rồi dừng | 4 | 1 |
| S386 | Hai hướng điều khiển A/B và C liên động, B ngược chiều, khe ngang mở khóa; đo 3 đoạn lướt thực qua cửa, chặn quay giữa lượt qua | 4 | 1 |
| S390 | Dãy 5 số sáng rồi khuyết 1/2/2 ô, chọn số 1–5, kiểm đúng vị trí, sai không ghi, khôi phục hết mới mở màn mới, đủ 5 ô thì dừng | 5 | 1 |

- 41 ca tương tác đúng/đối chứng trong scratch-gui 5.3.0 Chromium, 10 bản lỗi cố ý lộ. Lũy kế 4B 155 ca đúng/đối chứng + 40 lỗi. Không điền trực tiếp trạng thái. S348 hook actual glide x/y/sec, S384 hook 4/10 lượt đổi mặt kèm thời gian sáng, S386 hook ba đoạn lướt và thử bấm cửa trong lúc đang qua.
- 210 điều kiện VM mới; 390 bài hồi quy, 5.721 điều kiện, 438 lỗi cố ý lộ; weak/repeated/quiet/failed rỗng. Kiểm vật thể đạt; 380 data cũ không đổi, 380 frame JSON cũ giống chính xác. Thêm reporter tọa độ y của sprite, hỗ trợ printBreak tách riêng hai phiếu GV dài (S347/348) ở ranh giới câu lệnh; không đổi dữ liệu/phiếu cũ.
- 320 trang A4 Chromium nhóm 7/8 (80 nền, 80 đợt 2, 80 đợt 3, 80 đợt 4), 16 PDF, filter/ZIP 3 biến thể, no undefined, đủ 20 phiếu HS/GV mới x2 giao diện sáng/tối. Đã rà ảnh thật và sửa che nút S347/S390, vị trí chim S348, monitor S385; cân cột S347/S348, kiểm lại.
- 41 SVG tạm riêng theo manifest; giữ nguyên tài nguyên đã kiểm, không thêm âm thanh. Chưa nghiệm thu đồ họa M, WebKitGTK, Windows thực địa hoặc in giấy.
- Log cuối: d4b-cp4-full-exact, d4b-cp4-print-exact; GUI S317/327/346 d4b-cp4-gui-a; S347/348 d4b-cp4-gui-e (không tính S386 cũ); S366/384/385/390 d4b-cp4-gui-f; S386 d4b-cp4-gui-g. Các ca trung gian thất bại đã chỉnh và chạy lại đúng mã.
- Main vẫn 350 chính thức; còn 10 mã nhóm 9/10 để đủ lô 400, kiểm toàn lô và phát hành.

## Checkpoint 5 — 25/12/2026, 50/50 (nhóm 9–10), ứng viên phát hành 400

| Mã | Cơ chế | GUI đúng/đối chứng | Lỗi cố ý |
|---|---|---:|---:|
| S428 | Hai đường cong cao/thấp, 5 mốc thực; Bút nối 4 đoạn và cộng số đo, so dây 240; Pen 570 ở đường cao | 3 | 1 |
| S429 | Ba thành phố giờ chuẩn, A/B chọn độc lập, bước 6 giờ; hiệu múi có dấu, đổi ngày -1/0/+1; hai giờ hiện tách | 4 | 1 |
| S439 | Hai ngưỡng minh họa 8/12, năm mức 0–16, tách dưới/vượt; hóa đơn ba dòng, xóa hóa đơn khi đổi, đèn sáng theo điện | 5 | 1 |
| S440 | Thẻ hình vòng đời ếch/bướm bốn giai đoạn thật, chọn độc lập, sai không tiến, nhận đúng tuần tự; 1 cùng tên, 3 khác | 4 | 1 |
| S441 | Hai loại vật liệu, cân cả 5/8/2 và bì 1/3; cộng khối lượng sạch từng loại, từ chối cả < bì, xóa ngày; đầu vào và hình nhất quán | 4 | 1 |
| S466 | Sân 3×3, bấm cả ngoài tâm ô, làm tròn tọa độ x/y theo 80, xe tới đúng tâm từng ô kể cả bất đối xứng | 4 | 1 |
| S467 | Phao từ -60, 20/40 mỗi 0,4s; ghi nhịp đầu vượt 0, khi chỉ vừa chạm vẫn chờ | 3 | 1 |
| S468 | Tấm có 3/6/8 chấm, tấm bù 7/4/2 chấm thật; tính 10 trừ số đang có và đổi đúng mặt | 3 | 1 |
| S479 | Mỗi sách lưu 1=An/2=Bình độc lập, chỉ đúng người giữ trả được, không ghi đè bằng người khác | 4 | 1 |
| S480 | Bốn quả 2/3/3/4 theo mã A–D, tổng 6 gồm A+D và B+C, không dùng lại đúng mã quả; thử hai quả khác tổng | 4 | 1 |

- 38 ca tương tác đúng/đối chứng, 10 bản lỗi thật trong Scratch GUI 5.3.0 Chromium. Cả 4B 193 ca đúng/đối chứng + 50 lỗi. S466/S480 thao tác trực tiếp vị trí bấm, không gán đáp án; S428 hình học Pen và S467 vượt vạch có thời gian. Các sửa bố trí S429/S439/S440/S441/S479 và khởi tạo S428/S441 được kiểm lại.
- Dựng ba cảnh mẫu trống S466/S467/S468 bằng các recipe Blockly độc lập (không nhập tệp lời giải), 10/10 ca đạt. Mỗi lần kiểm xác nhận sân khấu thật và đúng số chồng khối.
- node vat-the.cjs --check && node test.cjs: 400/400 bài, 5.867 điều kiện, 448 lỗi cố ý phát hiện, 146 điều kiện mới; weak/repeated/quiet/failed rỗng. 390 data cũ giữ nguyên byte, 390 frame JSON cũ giống chính xác, mới 400 frame.
- Toàn lô in Chromium 1.600 trang A4 (400 nền + 1.200 mở rộng), 80 PDF đủ HS/GV×sáng/tối. Rà đủ 40 trang của 10 mã mới; nhóm 9/10 kiểm lại 320 trang sau sửa vị trí, nhóm 9 kiểm lại 160 trang sau chỉnh khởi tạo/ẩn monitor; không tràn, undefined, kiểm bộ lọc và tải 3 biến thể.
- 47 SVG tạm riêng theo do-hoa/BANG_VAT_THE_TAM_DOT_3.md, không sửa hình đã kiểm; không thêm âm thanh. Chưa WebKitGTK/máy Windows phòng Tin/máy in giấy và đồ họa M chưa nghiệm thu.
- Log cuối full d4b-cp5-full-final, print toàn bộ d4b-cp5-print, exact nhóm 9/10 d4b-cp5-print-exact và nhóm 9 d4b-cp5-print-final. GUI S428/S441 d4b-cp5-gui-f, S429/S439 d4b-cp5-gui-c, S440 d4b-cp5-gui-e, S479/S480 d4b-cp5-gui-d, 3 cảnh mẫu và toàn bộ S466/S467/S468 d4b-cp5-rebuild. Không tính các ca trung gian đã sửa.
- Đủ điều kiện kỹ thuật phát hành 400 theo mốc 50 đã được thầy Tú duyệt. Chỉ ghi đã phát hành sau khi kiểm PR/merge đúng cây và trang thật.
