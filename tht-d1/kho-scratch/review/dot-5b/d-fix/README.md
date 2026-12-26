# Đợt 5B — nghiệm thu kỹ thuật riêng
Mục tiêu cuối: đủ 500 bài, chưa phải duyệt nội dung sư phạm toàn kho. Giữ 450 bài đang công khai; mỗi mã có 3 SB3 và phiếu HS/GV. Các góp ý tổng thể/đồ họa của thầy và M được gom vào đợt rà soát sau 500, không phân tán sửa nhỏ trong lúc xây kho.

## Checkpoint 1 — 10/50 (25/12/2026)
| Mã | Cơ chế kiểm thật | Ca đúng | Lỗi |
|---|---|---:|---:|
| S041 | Chuyền bóng luân phiên, đường chạy vòng sau, đổi sân ở lượt 3; kiểm glide thực | 3 | 1 |
| S042 | Kéo mốc góc, chặn biên; đo bốn cạnh, Pen thực, thời gian theo chu vi và tốc độ | 3 | 1 |
| S048 | Click lá sen trên bảng, không đếm trùng, đánh dấu lá đã rời, bến đủ ba lá, xóa | 4 | 1 |
| S049 | Ba thẻ gió, ba cung nảy, giảm đà, ba dấu Pen, điểm dừng -44/-62/-78 | 3 | 1 |
| S050 | Véc-tơ hướng/độ dài, giới hạn, trở lại bằng véc-tơ đảo thứ tự và đổi dấu; nút Mới thật | 4 | 1 |
| S066 | Kích thước Bướm 30/40/50 theo costume thật, Chim đọc chính kích thước | 3 | 1 |
| S071 | Mặt vui/buồn/ngạc nhiên, lời chào và đáp tương ứng | 3 | 1 |
| S072 | Kéo Cá theo trục y, đo độ sâu và hiệu ứng sáng thật; Rùa đọc ngưỡng | 3 | 1 |
| S073 | Cửa mở, khách xuống xong mới lên, cửa đóng; hook thời gian giữa glide, lỗi đồng thời | 3 | 1 |
| S100 | Gửi A/B, mã thư, hộp thư riêng, chặn sai người và trả trùng; danh sách Chờ thật | 4 | 1 |

- Scratch GUI Chromium, chuột thật; 33 ca đúng + 10 ca lỗi chủ đích. Không gán biến kết quả. S100 chờ animation xong trước thao tác tiếp; S073 đo thứ tự glide thực, lỗi phải có hai glide quá gần nhau. S049/S050 dịch thẻ và nút để tránh monitor che, kiểm lại đúng bản cuối. Log các nhóm `5b1-gui-S041/S048/S066`, `5b1-gui-S100-exact`, `5b1-gui-fix49`, `5b1-gui-fix73`.
- 460 VM hồi quy / 6.883 điều kiện / 508 lỗi chủ đích, weak/repeated/quiet/failed rỗng; `5b1-full-exact`. 450 data cũ không đổi; 450 frame JSON cũ nguyên; 35 SVG tạm mới, không nhạc/âm thanh.
- 400 trang A4 / 20 PDF kiểm sáng/tối, lọc, ZIP, không thừa trang; xem 40 trang mới. Chưa thử WebKitGTK/Windows, giấy in thật, họa sĩ M chưa nghiệm thu. S073 hướng dẫn chờ lượt kết thúc; rà soát tổng thể sau 500 nên thêm kiểm cờ xanh giữa lượt và chặn bấm vé liên tục.
- Chưa phát hành 460. Mốc 500 cần toàn bộ 500 VM, 2000 A4, 50 GUI và 3 cảnh mẫu độc lập rồi kiểm trang công khai.

## Checkpoint 2 — 20/50 (25/12/2026)
| Mã | Cơ chế kiểm thật | Ca đúng | Lỗi |
|---|---|---:|---:|
| S140 | Hai cú bấm đo khoảng thực, nhanh/chậm 0,6/1,2 giây, tốc độ 467/233, glide đến vạch và lệch | 3 | 1 |
| S141 | Giữ phím 1/2/nghỉ 0, ghi mã:nhịp, phát trực quan bằng wait 0,56/0,84, thu lại xóa cũ | 3 | 1 |
| S142 | Ba tàu gán sẵn 11/12/21, gõ hai dấu, mã sai 22 và mã trùng không rời, log thứ tự | 3 | 1 |
| S149 | Chọn gốc và bước, ba số gốc/đã dịch 2 đơn vị, vị trí y thật giữ khoảng cách | 3 | 1 |
| S150 | Giải mã hai trường hướng + dài, đường đi thật ba chặng, lưu chặng sai đầu, 160 bước | 3 | 1 |
| S172 | Hai cỡ nét 20/40, lần lượt đặt/nhấc, 6/3 đoạn có khoảng hở, tổng mực 120 | 3 | 1 |
| S173 | Kéo phao chọn biên độ, 17 điểm sin thực, hai cung lên/xuống lặp, về y=0 | 3 | 1 |
| S182 | Cỡ 60/90/120, gọi khối Tường, 4 cạnh vuông + 2 cạnh mái nối đúng 2 góc | 3 | 1 |
| S199 | Điểm bấm thật 2–3 đỉnh, phép quay từng điểm bằng sin/cos theo 2/3/4 phần, xóa | 4 | 1 |
| S200 | Bấm ô 2×3, lịch sử mã/màu cũ, hoàn tác, gom dải màu theo hàng, phục dựng Pen đúng màu | 4 | 1 |

- **32 ca GUI đúng/đối chứng + 10 bản lỗi**, lũy kế 5B 65+20. S140 dùng hai lần bấm thật riêng khi không tranh tài nguyên: khoảng đo 0,3 và 1,1 giây, glide 0,6/1,2, lệch 0. S141 giữ chuột thật, hook wait lúc phát đúng độ dài ghi (gồm nghỉ). S142/S149/S150 sửa monitor che và lời báo sai còn sót. S200 sửa Bút sau khi tô về chỗ chờ ngoài lưới để bấm lại cùng ô được; kiểm hoàn tác đúng màu cũ, tô lại ô đã tô không tạo lịch sử giả, RGB cho phép sai lệch 1 đơn vị do Scratch. Log `5b2-gui-S140-exact`, `5b2-gui-S141`, `5b2-gui-exact-S142` (142/149/150), `5b2-gui-S172` (172/173/182), `5b2-gui-S199` (199), `5b2-gui-exact2-S200`.
- **470 VM hồi quy / 7.059 điều kiện / 518 lỗi chủ đích**, 176 điều kiện mới, weak/repeated/quiet/failed rỗng; `5b2-full-exact2`. 460 data và 460 frame JSON cũ không đổi; `vat-the.cjs --check`. 19 SVG tạm (18 mã), không tạo nhạc/âm thanh; nhóm 3 dùng số, hình, khoảng thời gian.
- **400 trang A4 / 20 PDF** nhóm3/4, sáng/tối, filter/ZIP; 40 trang mới nhìn trực tiếp; in lại exact sau sửa S200 (`5b2-print-exact2`). Chưa thử Windows/WebKitGTK và in giấy thật; đồ họa M chưa nghiệm thu. S142 dùng mã gán sẵn; S199 nét đa đoạn 2–3 đỉnh bấm (không phải bút vẽ tự do liên tục); S200 gom dải ngang mỗi hàng, điểm màu dạng ô tròn góc; các điểm cần tinh chỉnh sư phạm/đồ họa gom vào rà soát sau 500.
- Chưa phát hành 470. Main vẫn 450; tiếp 30 mã cuối theo bảng phân bổ.

## Checkpoint 3 — 30/50 (25/12/2026)

| Mã | Cơ chế kiểm thật | Ca đúng | Lỗi |
|---|---|---:|---:|
| S217 | Lật trang, phần dư chia 2, hai trang phục lẻ/chẵn có dấu | 3 | 1 |
| S223 | Tuổi 10–13, ngưỡng dưới 12, giá và giảm đúng | 4 | 1 |
| S230 | Chọn 1–4 luống, dãy 2/4/6/8, tổng và đúng 20 dấu Pen theo tọa độ | 3 | 1 |
| S231 | Giá lẻ, giá gói hợp lệ 2 lớn 2 trẻ và phần dư, 4 tổ hợp | 4 | 1 |
| S232 | 0/2/4 phút mở vòi 2, lượng riêng, Pen hai đoạn tổng 120 bước = 20 lít | 3 | 1 |
| S266 | Tên An/Bình, thư đi đúng đích hoặc về người gửi, reset cờ xanh | 3 | 1 |
| S267 | Kéo giọt thật, chạm sprite mầm cây lúc thả, biến mất; VM stub hình học chỉ dùng headless | 3 | 1 |
| S280 | Kéo hai cọc, đọc x thực, khe 20/45/60/80, Rùa/ô Nới báo đúng, glide qua khi hợp lệ | 4 | 1 |
| S281 | Thả xe, giảm bước 20 xuống 5, dừng trong 5 bước và đủ 3 nhịp, dãy bước | 3 | 1 |
| S282 | Dấu khẩn, tên thiếu, chờ 1 giây nếu thường, glide và đích kiểm đúng | 4 | 1 |

- **34 ca GUI đúng/đối chứng và 10 lỗi chủ đích**, lũy kế 5B 99+30. S230 kiểm tọa độ từng dấu theo luống, S232 đối chiếu hai đoạn Pen theo lượng riêng, S280 kiểm số glide, điểm đến, mốc đúng 45 bị chặn, S282 kiểm đường thư. S266 sửa lỗi chủ đích vào đúng nhánh kiểm thư (không phải nút chọn tên); S280 sửa reset vị trí cọc/Thỏ khi bấm cờ và tính khe từ tọa độ thật. Exact GUI `5b3-gui-S217` (217/223/230), `5b3-gui-S231` (231/232), `5b3-gui-S267` (267), `5b3-gui-S281` (281/282), `5b3-gui-exact-S266` (266/280). Kiểm ảnh kết quả trực tiếp.
- **480 VM hồi quy / 7.200 điều kiện / 528 lỗi chủ đích**, tăng 141 điều kiện; weak/repeated/quiet/failed rỗng (`5b3-full-exact2`). `vat-the.cjs --check`, 470 data và frame JSON cũ giữ nguyên. 11 SVG tạm (9 mã); không tạo âm thanh.
- **400 trang A4 / 20 PDF** nhóm 5/6, cả sáng/tối, filter/ZIP; rà trực quan 40 trang mới (`5b3-print-exact2`). Chưa kiểm Windows/WebKitGTK, giấy in thật, M chưa duyệt đồ họa. Rà soát sau 500: S217 và S266 có nhân vật trang trí/nhãn tên bằng monitor, S230 cây biểu diễn dấu Pen, S232 biểu diễn lượng bằng thanh chứ chưa mô phỏng dòng chảy theo thời gian, S267 chạm sprite Mầm cây thay vì mặt nạ rễ riêng, S281 chạy theo trục x, S280 khe âm nghĩa là cọc chồng. Không tuyên bố thầy đã duyệt sư phạm.
- Chưa phát hành 480. Main vẫn 450; tiếp 20 mã cuối theo phân bổ.

## Checkpoint 4 — 40/50 (25/12/2026)

| Mã | Cơ chế và đối chứng | Ca đúng | Lỗi |
|---|---|---:|---:|
| S334 | Ba sách có dấu kín, 6 glide cho ba lần tráo, chọn đúng/sai và chiếu lộ trình | 3 | 1 |
| S335 | Bấm 4 ô sơ đồ có hướng, cạnh 12/13/24, cấm ngược và khoanh ngõ cụt | 3 | 1 |
| S336 | Ba quả rơi thật, giỏ chọn theo mẫu 1–3–1–2, đếm sai | 3 | 1 |
| S341 | Kéo chốt neo, 4 vector dòng thực, dây Pen, đếm mẫu trong/ngoài vòng | 3 | 1 |
| S342 | Sáu sách tạo bản sao; lật hình cây/cá và tác giả Lan/Minh, dọn 3 cặp, chặn lật cùng cuốn | 3 | 1 |
| S370 | Cửa bí mật, đổi phòng sáng/tối, dấu lối đã biết giữ khi quay về | 3 | 1 |
| S377 | Bốn bậc bản sao, chỉ chọn bậc kế, mất sau hai nhịp nhảy, còn 2 | 3 | 1 |
| S378 | Ba tầng A–B–A, ghép mật, sai về 1, đủ 3 chốt tầng 4 | 4 | 1 |
| S391 | Trạm cộng giờ 1 lần, đúng vị trí, chi phí từng chặng, thiếu dừng, so lượt trước | 3 | 1 |
| S392 | Bốn vùng đổi gió ngày/đêm, chọn ±20 buồm, thuyền và phao glide theo gió, đo lệch | 3 | 1 |

- **31 ca GUI đúng/đối chứng, 10 lỗi chủ đích**, lũy kế 5B 130+40. S334 kiểm 6 đích glide theo từng sách, S336 kiểm đường rơi theo quả bấm, S341 4 đích glide quanh chốt và độ dài dây cuối, S342 kiểm các mặt lật thật, S377 số bậc thấy được, S391 vị trí từng trạm qua cả lượt trước, S392 nhật ký gió:buồm và đường glide riêng. S342 thêm hình cây/cá cùng tên tác giả; S370/S392 dùng nền ban ngày phủ tối (không chuyển nhầm sang phố). Exact GUI: `5b4-gui-S334` (334/335), `5b4-gui-S336` (336/341), `5b4-gui-S342` (377), `5b4-gui-S378` (378/391), `5b4-gui-exact-S342` (342/370), `5b4-gui-exact-S392`. Kiểm ảnh đầu/kết quả.
- S342/S377 khung Cảnh bắt đầu trước đó chỉ hiện 1 sprite gốc; chụp lại từ VM sau cờ xanh đủ 6 sách/4 bậc (không chỉnh trực tiếp ảnh). Test hai mã exact, 480 khung cũ nguyên.
- Rà soát sau 500: S334 trình tự tráo cố định, S335 sơ đồ 4 ô, S336 quả chọn qua bấm chứ chưa điều khiển giỏ tự do, S341 đếm thời điểm lấy mẫu theo 4 nhịp mô phỏng thay vì thời gian liên tục; S370 chỉ một cửa, S377 hai nhịp được tính bằng lần nhảy, S378 mã gợi ý sẵn/tầng 4 là trạng thái mở chưa diễn hoạt riêng ba khóa, S391 giờ là đơn vị trò chơi. Chưa M nghiệm thu đồ họa, Windows/WebKitGTK/in giấy thật chưa kiểm.
- **490 VM hồi quy / 7.342 điều kiện / 538 lỗi chủ đích**, +142 điều kiện mới, weak/repeated/quiet/failed rỗng (`5b4-full-exact3`), `vat-the.cjs --check`, 480 data/frame JSON cũ giữ nguyên. 22 SVG tạm (18 mã), không âm thanh.
- **400 trang A4 / 20 PDF** nhóm 7/8, sáng/tối, filter/ZIP; rà 40 trang mới exact sau khi chụp lại sách/bậc (`5b4-print-exact3`), không tràn trang. Chưa phát hành 490; main vẫn 450. Còn 10 mã cuối, phải qua toàn bộ gate 500 và kiểm live.

## Checkpoint 5 — đủ 50/50, phiên bản kỹ thuật 500 bài (25/12/2026)

| Mã | Cơ chế kiểm bằng Scratch GUI | Ca đúng | Lỗi |
|---|---|---:|---:|
| S415 | Bảng dây 3 trạng thái, đèn đổi sáng/tắt thực theo cả hai đoạn | 3 | 1 |
| S416 | Giữ chuột trên trứng, tích lũy 1/3 nhịp, thả rồi giữ tiếp; vỏ và chim non đổi hình | 3 | 1 |
| S417 | Chọn giấy sạch khô/ướt/bẩn, tờ hợp lệ biến mất, lý do loại | 3 | 1 |
| S431 | Giờ 2/3/4, Pen vẽ hai hàng 4+2/6+3/8+4 dấu, có khe riêng; so chênh | 3 | 1 |
| S432 | Chọn hình trứng–sâu–nhộng–bướm, chặn sai, bướm quay về đầu và vòng mới | 3 | 1 |
| S470 | Đồng hồ đo thật; Thỏ glide 0,3s đến đích hai lần, mốc đầu giữ nguyên, hiệu có dấu | 3 | 1 |
| S494 | Sáu điểm theo hai tổ, bỏ thấp nhất; tách hòa lượt cuối, hòa thật | 3 | 1 |
| S495 | Mượn một bản, chống đăng ký trùng, FIFO và trả-giao, nhật ký | 3 | 1 |
| S496 | Kiện 2/4/6 kg, giới hạn 10kg/3 kiện, chốt thứ tự đầu–cuối và cân dư | 3 | 1 |
| S500 | Chọn ô thực 3×3, thẻ che đè lên số đúng tọa độ, tính độc lập hàng/cột, phát hiện mâu thuẫn và reset | 3 | 1 |

- **30 ca GUI đúng/đối chứng + 10 lỗi**; lũy kế 5B **160 + 50** trên 50 bài. S416 lần đầu thử đồng thời nhiều trình duyệt bị timeout đợi nhịp 1; chạy lại GUI exact cả ba ca và bản lỗi đều đạt. S431 tách các nét Pen bằng độ rộng 8 (trước đó nét nối liền), S496 xóa thông báo xe cũ khi chốt, cả hai chạy lại đúng + lỗi. S470 kiểm riêng: mốc đầu 1,567s, cải thiện +0,792s; mốc đầu 0,646s, cải thiện −0,927s; lượt đầu 0,888s hiệu 0. S500 ba tọa độ thẻ che (0,15), (−80,75), (80,−45).
- **3 cảnh mẫu dựng khối độc lập** bằng Scratch Blocks (S415, S378, S495), 10/10 thử tái dựng đúng (3+4+3), không lấy script bản hoàn chỉnh.
- **500/500 VM hồi quy, 7.477 điều kiện, 548 lỗi chủ đích**, +135 điều kiện; weak/repeated/quiet/failed rỗng. Chạy full exact lần cuối sau sửa S431/S496 (`5b5-full-exact2`), `vat-the.cjs --check`, chỉ thêm 10 data; 490 frame JSON cũ giữ nguyên. 32 SVG tạm mới (28 mã); không âm thanh.
- **2.000 trang A4 (100 PDF)** toàn kho, sáng/tối, lọc/gói tải kiểm qua trình duyệt (`5b5-print-all`: 400+1600); sau sửa 2 mã in lại chính xác nhóm9/10 400 trang/20 PDF (`5b5-print-exact`: 80+320); xem trực quan 40 trang mới và 8 trang sửa. Không tràn trang theo kiểm tự động. Cảnh đầu S500 chụp sau cờ xanh để thẻ che chưa xuất hiện.
- Giới hạn: kiểm bằng VM/Chromium trên máy thử; chưa thử Windows phòng Tin, WebKitGTK, máy in giấy, hoặc M duyệt từng SVG. Đây là **bản đủ số lượng và đạt gate kỹ thuật, chưa phải bản thầy Tú nghiệm thu nội dung sư phạm**. Rà soát tiếp theo theo từng nhóm, giữ bản 500: S415 mô hình dây tượng trưng đóng tuần tự; S416 nhịp được tính từ lúc giữ bắt đầu, tích lũy; S417 minh họa ba mẫu tĩnh; S432 dùng bốn thẻ hình, list có thể che phần trên phải thẻ Bướm; S470 thời gian gồm khoảng chờ chọn chạy và glide, chỉ so hai lượt; S494–S496 là biểu diễn dữ liệu/thẻ, chưa đồ họa diễn hoạt đầy đủ; S500 tổng cột cố ý có nút tăng, kết quả được ghi nhãn thay vì viết đè ô. Không nhân rộng sửa thẩm mỹ/sư phạm trước khi thống nhất ví dụ với thầy.
