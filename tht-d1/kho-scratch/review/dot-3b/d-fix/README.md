# Nghiệm thu kỹ thuật Đợt 3B — checkpoint 1 (10/50)

Nền chính thức: main e1710244f7b0d1fd54dcde25e0a57dd03938d2c6 (250/500 dự án). Nhánh riêng, chưa phát hành đến khi hoàn tất toàn bộ 50 bài, theo quy ước đủ 50 mới phát hành thầy Tú đã duyệt. Thiết kế tạm giữ cho M hoàn thiện sau; không thay tài nguyên đã duyệt.

| Mã | Mức | Cơ chế và bằng chứng ca kiểm |
|---|---:|---|
| S014 | 1 | Giữ nút thật, xe tiến từng 20, Còn giảm; thả đứng yên, giữ tiếp, dừng đúng trạm. |
| S015 | 1 | Kéo phao thật, cảm biến thuộc tính x của Phao, Thuyền chỉnh cột rồi lướt dọc; cờ xanh đặt lại. |
| S016 | 1 | Đổi vị trí lá, so độ cao; Ếch ở trên lá thấp hơn, lớp hiển thị không che nhân vật. |
| S020 | 2 | Hai bước âm theo hướng đối nhau, quay trái/phải chứ không lộn đầu, chỉ một lượt. |
| S036 | 4 | Kéo nguồn, đổi trục y=x/y=-x, ảnh phản chiếu đổi x/y có dấu, bút vẽ một đường chéo. |
| S086 | 4 | Hai quyết định Rừng/Sông, lựa chọn sau bị ràng buộc; lối Về hợp lệ; trang cuối nhắc cả hai. |
| S087 | 4 | Đổi người dẫn và tên Trăng/Sao; lưu đúng vai, lời gọi sai không được ghi. |
| S088 | 4 | Ba lớp đá có ba màu và vị trí; mở đúng thứ tự Cam → Tím → Xanh, sai không mở; hiện ngọc. |
| S096 | 5 | Vẽ tuyến thật, vào vùng từng loài, nhớ lần đầu và lời rút gọn lượt sau; Vé ghi số loài duy nhất. |
| S097 | 5 | Chọn tháng 1–12, bốn chặng cách 3 tháng, modulo năm, đổi mùa/áo và ghi album thứ tự. |

Lỗi cố ý từng bài phải bộc lộ trên ca đầu thật, không chỉ thông qua metadata. Giữ mức khối 8–15/15–28/25–45/40–75/60–120, số vai tối thiểu và hai thử thách. S016/S015 làm rõ kết quả quan sát theo đúng cơ chế chính; không thêm hiệu ứng trang trí vượt độ dài mức 1. Không tạo âm thanh. Xem manifest đồ họa tạm.

## Kết quả kiểm độc lập 24/12, 23:12 ICT

- 10/10 dự án: 131 điều kiện VM mới; 10/10 lỗi chủ đích lộ đúng. Hồi quy toàn kho **260/260** dự án, 3.354 điều kiện, 308 lỗi chủ đích; weak/repeated/quiet/failed đều rỗng. Tất cả 250 data và frames cũ, tài nguyên M đã duyệt nguyên vẹn; `vat-the.cjs --check` đạt.
- Scratch GUI Chromium: **33** ca đúng/đối chứng và **10** bản lỗi qua; giữ chuột đúng nhịp, kéo thả thật. Đã chỉnh lại tạo hình lớp đá, hướng lật S020, lá S016, danh sách S097, tránh monitor che loài S096; kiểm lại các ca trên bản cuối.
- Phiếu Chromium nhóm 1/2 **240 trang A4**: 80 đợt nền, 80 đợt 2, 80 đợt 3 (HS/GV sáng/tối). Kiểm bộ lọc phạm vi, đếm bài, ZIP trên ứng viên 260; trang in không tràn.
- Chưa kiểm WebKitGTK, máy lớp học và máy in thật. Tài nguyên mới là hình tạm, không coi là M đã duyệt. Main còn 250 cho tới nghiệm thu và phát hành đủ 300.

## Checkpoint 2 — nhóm 3/4 (thêm 10 bài)

| Mã | Mức | Cơ chế và ca kiểm |
|---|---:|---|
| S114 | 1 | 3 lá ở y=-60,0,60; chạm từng lá, tính mức theo y và Ếch đọc số. |
| S120 | 2 | Chọn ô im 1–4; bốn ô hình, khoảng trống vẫn chờ đủ thời lượng; kiểm thứ tự và nhịp thật. |
| S127 | 3 | 3 thẻ A/B/C mức và độ dài khác nhau; chọn 2 thẻ độc lập, so Mức (không so Dài); chặn chọn trùng, bắt đầu lại được. |
| S128 | 3 | Hai hàng dùng chung danh sách 40/80/40; hàng sau bắt đầu và về đích muộn một ô 1,2 giây. |
| S129 | 3 | Kéo Ong/Bướm vào bên phải ranh giới x=0, đếm mỗi bạn một lớp, kéo ra giảm đúng, hoa đổi dáng. |
| S164 | 1 | Nhấc bút để rời làn đầu trước khi vẽ làn hai; 2 đường đứng dài 200, không có nét nối. |
| S177 | 3 | Chọn 2/3/4 ô, vẽ khung vuông 160 và chia đều ngang/dọc bằng bước tính từ số ô. |
| S178 | 3 | Bấm nhụy Hoa, chọn 4/6/8 đoạn bằng Ong; đường xoáy bắt đầu đúng tâm, góc 90°, độ dài tăng 10. |
| S186 | 4 | 3–6 bông: tính các tâm trên đường tròn bán kính 70 bằng sin/cos, một bông 16 nét, không nối các tâm. |
| S187 | 4 | Kéo Mốc chọn biên độ, cột cố định; hai mép cùng uốn qua các mốc cách 60, cách nhau 60, viền khép. |

Không dùng loa. Không tạo nhạc hoặc âm thanh mới. Giữ cùng module nguồn riêng, tài nguyên được phê duyệt và mọi bài/frames checkpoint trước nguyên vẹn.

### Nghiệm thu checkpoint 2 — 25/12, 00:16 ICT

- 10/10 dự án mới, 163 điều kiện VM, cả 10 lỗi chủ đích lộ. Hồi quy **270/270**, **3517** điều kiện, **318** lỗi; weak/repeated/quiet/failed đều rỗng, vat-the check đạt. 260 data/frames cũ và đồ họa gốc đã duyệt giữ nguyên.
- Scratch GUI Chromium **35 ca đúng/đối chứng + 10 ca lỗi**. S120 đo thực ba khoảng trong từng lượt: 0,79/0,63/0,63; 0,63/0,63/0,63; 0,63/0,63/0,63 giây (mục tiêu 0,6s, gồm ô im). S128 đo trì hoãn hàng sau 1,22/1,19/1,19 giây (mục tiêu 1,2s). Đo ở lượt cô lập, không giả tiến thời gian. S164 đo đúng hai đường đứng, S177 kiểm tọa độ đường chia, S186 kiểm tâm và nét khép từng bông, S187 kiểm cột cố định và từng cặp mốc trên/dưới cách 60.
- S178 nhụy đặt đúng gốc, Ong không bị monitor che. S186 đã đổi hình vuông chồng thành 4 cánh hình thoi thật, 3/4/6 tâm không trùng. S114 chuyển Ếch xuống góc phải để lời nói không che lá. Đã kiểm lại giao diện/mô hình sau chỉnh.
- **240 trang A4** nhóm 3/4 Chromium (80 nền, 80 đợt 2, 80 đợt 3; HS/GV sáng/tối), kiểm ZIP/bộ lọc trên ứng viên 270. Không WebKitGTK, máy lớp học hoặc in giấy thật; M vẫn nghiệm thu đồ họa riêng.
- Main vẫn 250. Tiếp checkpoint 3: S227 S236 S237 S238 S246 S277 S278 S279 S286 S287. Chỉ phát hành mốc 300 khi đủ mọi gate.

## Checkpoint 3 — nhóm 5/6 (thêm 10 bài)

| Mã | Mức | Cơ chế và ca kiểm |
|---|---:|---|
| S227 | 3 | Bấm độc lập số 2/4/7, chọn được giá trị trùng. Tìm cực trị, xóa đúng một phần tử mỗi cực trị bằng vị trí đầu tiên trong danh sách; còn số giữa. Ba mặt thẻ thực, có làm lại. |
| S236 | 4 | Chọn số bánh hai phía 0..8, chuyển từng bánh bằng lướt thực theo chiều cần, dừng khi chênh 0 hoặc 1; giữ tổng. |
| S237 | 4 | Chọn giờ ngủ/thức từ hai bảng giờ-phút; nếu hiệu âm cộng 1440 phút, chỉ đếm qua đêm khi cần; tách giờ và phút lẻ. |
| S238 | 4 | 4 hoa độc lập A/B/C/D; tránh đếm lặp, cập nhật kỷ lục, giữ mọi hoa đồng kỷ lục; đánh dấu bằng cỡ và màu, xóa dấu khi làm mới. |
| S246 | 5 | Mục tiêu, thu, dùng độc lập; tính ròng, chặn thu≤dùng, ghi từng ngày, dừng ngay ngày đạt/vượt (không chỉ trường hợp chia hết). |
| S277 | 3 | Kéo Đèn theo hàng, tính khoảng cách đến Sách; 3 mức và hiệu ứng độ sáng thật; Mốc đặt lại. |
| S278 | 3 | 2 cờ xác nhận trong cùng lượt, không tăng khi bấm lặp; cửa chỉ mở đủ hai, hủy lượt xóa cả hai; đổi dáng và báo người thiếu. |
| S279 | 3 | Kéo Ếch trên lá thật, ngưỡng vào 35/rời 55; giữ trên lá hoặc chưa rời hẳn không tăng, quay lại sau khi rời tăng đúng. |
| S286 | 4 | Ba lượt hợp lệ mới đổi người; tách sự kiện bấm khỏi worker di chuyển để bỏ qua bấm dồn khi bận; tên người giữ phiên và bước đi thực. |
| S287 | 4 | Giữ chuột ở cửa liên tục, mỗi nửa giây tăng một nhịp; thả/ra khỏi vùng làm về 0; đủ 3 nhịp mới mở, không cộng dồn. |

Mô-đun nguồn riêng; không thay nội dung 270 dự án trước. Giữ mã, mục tiêu và mức theo kế hoạch, bổ sung vai thao tác/thông báo và vật thể tạm khi cần. Generator thêm reporter vị trí mục danh sách native và hỗ trợ trang phục thứ tư cho hoa, không đổi logic các bài cũ. Không thêm âm thanh; đồ họa M nghiệm thu riêng.

### Nghiệm thu checkpoint 3 — 25/12, 01:19 ICT

- 10/10 dự án mới, **184** điều kiện VM, 10/10 lỗi chủ đích lộ. Hồi quy **280/280**, **3701** điều kiện, **328** lỗi; weak/repeated/quiet/failed rỗng; `vat-the.cjs --check` đạt. So sánh chính xác toàn bộ 270 frames và data cũ, không thay tài nguyên đã duyệt.
- Scratch GUI Chromium: **42 ca đúng/đối chứng + 10 ca lỗi** trên ứng viên cuối. S227 kiểm 3 mặt thẻ; S238 kiểm bông đồng hạng theo cỡ/màu; S277 độ sáng thật -45/20/70; S278 tư thế xác nhận; S279 kéo vào/rời và trung gian; S286 3 lần bấm dồn lúc đang lướt chỉ tính 1. S287 giữ 2 nhịp 1,09s, giữ đủ 3 nhịp 1,75s, hai lần giữ rời nhau không cộng (lần cuối 1,10s); kéo ra ngoài cũng đặt lại. Đo thời gian thật, chạy mô phỏng tách riêng.
- **240 trang A4** nhóm 5/6 Chromium (80 nền, 80 đợt 2, 80 đợt 3; HS/GV sáng/tối), bộ lọc và ZIP toàn 280 đạt. Đã đọc phiếu thực, sửa gợi ý 4 bài thiếu dấu phân tách, sửa lỗi chủ đích S246 đúng phép trừ Dùng, chạy lại S246 GUI/VM và toàn bộ hồi quy/in. Thêm kiểm gợi ý nguồn đầy đủ và không còn chữ undefined trong phiếu; cả 240 trang đều sạch.
- Main vẫn 250. Chưa kiểm WebKitGTK, thiết bị lớp học, máy in thật; đồ họa M chưa nghiệm thu. Tiếp checkpoint 4: S314 S324 S325 S326 S340 S364 S365 S396 S397 S398. Chỉ phát hành khi nghiệm thu đủ 300.

## Checkpoint 4 — nhóm 7/8 (thêm 10 bài)

| Mã | Mức | Cơ chế và ca kiểm |
|---|---:|---|
| S314 | 1 | Hai hoa khác màu, đọc số trang phục native: chỉ hoa vàng (2) cộng mật; hoa khác không tính. |
| S324 | 2 | Kéo Chim sẻ thật vào khe giữa hai mây trôi ngược chiều; khoảng cách 45 bước, đồng hồ số giây an toàn liên tiếp đặt lại khi chạm, cờ Chạm ghi nhận. |
| S325 | 2 | Phao mở cổng 3 giây; thuyền lướt 1,2 giây, phải mở cả lúc khởi hành lẫn qua hết, về bờ khi trễ. Worker cổng độc lập, không gia hạn do bấm dồn. |
| S326 | 2 | Lật trang 1–9, lưu dấu trang đang đọc, hiệu lệch, quay lại chính xác hoặc không đổi nếu chưa có dấu. |
| S340 | 4 | Ba khách/thư tương ứng; chỉ phục vụ đầu hàng đúng thư khi còn giờ, khách đã xử lý đổi hàng, ghi riêng đúng/sai/hết giờ. |
| S364 | 1 | Mỗi lần bấm tưới một nụ; đủ ba nụ thành luống, chuyển nụ về 0, hoa đổi dáng, chỉ nhận trong 60s thực. |
| S365 | 1 | Kéo giọt xuống nhánh thấp, so y đích với y thật, khi thả chỉ lướt nếu thấp hơn; không chảy ngược. |
| S396 | 5 | Ba giống cần 1/2/3 mùa, một lần trồng/mùa, lưu hạn từng hạt; tới hạn xóa hạt và đánh dấu hoa nở cùng mùa, giữ kỷ lục đồng nở. |
| S397 | 5 | Chọn thứ tự ba bình sức chứa 9/6/12, không dùng lại bình; hao 2, hứng lại 1 khi có chỗ, tính tràn, lướt giọt và ghi lượng còn từng chặng. |
| S398 | 5 | Mẫu hiện rồi ẩn, bấm thẻ theo thứ tự, dài thêm khi đủ; từ vị trí 4 thêm ngẫu nhiên, giữ tiền tố. Sai quay lại dãy đã thuộc, ôn không tăng kỷ lục. |

Mã/nhóm/mức/mục tiêu giữ theo phân bổ 500; bổ sung vai thao tác và hình tạm cho vật thể. Generator thêm reporter số trang phục Scratch native, không đổi các bài trước. Không thêm nhạc hoặc âm thanh.

### Nghiệm thu checkpoint 4 — 25/12, 02:22 ICT

- 10/10 dự án mới, **151** điều kiện VM. Hồi quy **290/290**, **3852** điều kiện, **338** lỗi chủ đích, weak/repeated/quiet/failed đều rỗng. `vat-the.cjs --check` đạt; 280 data/frames trước giữ nguyên.
- Scratch GUI Chromium: **38 ca đúng/đối chứng + 10 ca lỗi** trên ứng viên cuối. S314 kiểm trang phục đỏ/vàng; S324 kéo qua khe và vào từng mây thật; S325 kiểm mở đúng giờ, chưa mở, đã khép và khép giữa lúc lướt; S340 sai khách/sai thư, hết 5 giây thật, giao lần lượt. S364 kiểm đủ 3 nụ và chờ 60,2 giây thật, bấm sau hết giờ không tính. S365 kéo hai nhánh và thử lên dốc bị từ chối. S396 đồng nở ba giống đúng kỳ, chặn trồng trùng và đánh dấu riêng từng bông. S397 kiểm lượng 5 hoặc 4 tùy thứ tự, cân bằng nước, vị trí giọt và chặn chọn lặp; S398 kiểm đúng, sai, ôn, tăng đến mẫu 4 thẻ.
- Đọc ảnh vở và thực tế màn hình: thay hình tạm nụ/hoa và giọt nước để dễ hiểu, giải phóng nhãn A/B/C và sức chứa, cả ba dòng lịch sử hiện trọn, giọt hiện trên bình. Chạy lại 4 bài GUI/VM sau sửa hình và 2 bài sau tinh chỉnh bảng. Kết quả cuối: S314/S324/S325/S326/S340/S398 ở lượt GUI2; S364/S365 ở lượt finalvis; S396/S397 ở lượt finalvis2.
- **240 trang A4** nhóm 7/8 Chromium (80 nền, 80 đợt 2, 80 đợt 3; HS/GV sáng/tối). Đọc phiếu đợt mở rộng, kiểm đầy đủ gợi ý, tất cả 240 trang không có `undefined`. Đã kiểm ZIP/bộ lọc toàn 290, chưa WebKitGTK, máy lớp/in giấy thực tế; M chưa nghiệm thu hình.
- Main vẫn 250; tiếp 10 bài cuối 3B S414 S421 S446 S447 S448 S474 S475 S484 S485 S486. Chỉ phát hành mốc 300 sau full VM/1200 A4/3 cảnh mẫu dựng Blockly độc lập và xác minh Pages.

## Checkpoint 5 — nhóm 9/10 (thêm 10 bài cuối)

| Mã | Mức | Cơ chế và đối chứng |
|---|---:|---|
| S414 | 1 | Bình xoay 30°, mặt nước ngang là sprite độc lập, kích thước đường cắt theo 1/cos; trở lại 100% khi đứng. |
| S421 | 2 | Chọn giờ 0–23; mỗi lượt thêm 30 phút: kim dài 180°, kim ngắn tăng 15°, qua 23:30 về 0:00. |
| S446 | 5 | Chọn giờ/dài 2–4 giờ, quét từng giờ mực nước (modulo 24), lịch mọi điểm xuất phát đủ ngưỡng, tàu đi nếu chuyến trọn đủ; qua đêm được kiểm. |
| S447 | 5 | Bật/tắt từng giờ, sử dụng nắng trực tiếp rồi pin, chỉ thiếu mới lấy điện ngoài, sạc dư có giới hạn 4; lịch pin và chỉ giờ mua ngoài. |
| S448 | 5 | Dùng dữ liệu thức ăn mùa trước để đổi số cá trước khi lấy thức ăn mùa hiện tại; lưu từng cặp, hai đường Pen cùng trục thời gian. |
| S474 | 2 | Chọn tốc độ, hai bạn đi ngược chiều 3 nhịp, đo hiệu hai tọa độ thực sau mỗi nhịp. |
| S475 | 2 | Kéo mực theo trục y; chỉ tính khi đổi từ ≤0 lên >0, giữ phía trên bỏ qua, chạm vạch đưa về sẵn sàng. |
| S484 | 3 | Ba chữ số A/B/C thay đổi độc lập, C cần bằng (A+B) mod 10, khóa đổi dáng/ báo ô C cần sửa. |
| S485 | 3 | Vé mới đánh số tăng; hai hàng FIFO, ưu tiên trước, xóa đầu hàng khi lên xe, rỗng không tạo lượt. |
| S486 | 3 | Bốn điểm thực, xếp từ 4 xuống 1, nhóm bằng điểm cùng hạng, kế tiếp bằng số người đã xếp +1. |

Giữ đúng phân bổ, mỗi bài có phiên bản cảnh mẫu/hoàn chỉnh/tìm lỗi, thử ít nhất 3 tình huống thực. Không thay 290 bài trước. Không thêm nhạc, âm thanh; hình tạm mà M có thể thay sau nghiệm thu.

### Nghiệm thu checkpoint 5, toàn đợt 3B — 25/12, 03:28 ICT

- 10/10 bài cuối, **195** điều kiện VM mới. Toàn bộ **300/300 bài**, **4047** điều kiện, **348** lỗi chủ đích lộ; weak/repeated/quiet/failed đều rỗng, `vat-the.cjs --check` đạt. 290 data/frames trước giữ nguyên; phạm vi chỉ Kho Scratch.
- **40 ca đúng/đối chứng + 10 ca lỗi** trên 10 bài cuối bằng tương tác chuột/thời gian thực trong Scratch GUI. Toàn 3B: **188 ca đúng/đối chứng + 50 ca lỗi** (checkpoints 33+35+42+38+40 ca đúng). S414 góc 60°/90° và kích thước 115,47005%/100%, mặt nước ngang; S421 23:30 hai kim đúng góc 180°/-15°, 0:00, 1:30; S446 cửa sổ 22–23–0 đủ, 23–0–1–2 thiếu, quét mọi giờ, đổi chọn xóa kết quả cũ; S447 kiểm trực tiếp/pin/ngoài, ca tất cả giờ bật cần ngoài 8:2 và 18:1, pin cuối 0; công tắc cập nhật biến Bật và tư thế theo giờ; S448 hai đường Pen xanh/vàng, hai nét trục, 5 cặp mùa/thức/cá, độ trễ mùa trước; S474 hai hướng và đo x thật; S475 2 đợt chỉ khi rời ngưỡng; S484 tổng modulo 10, khóa báo cần C; S485 FIFO hai hàng, kiểm cả danh sách chưa lên và hàng rỗng; S486 1,2,2,4 và đồng hạng 1,1,1,1, 4 trang phục và điểm đúng.
- Dựng **3 cảnh mẫu độc lập S365/S326/S015**: từ SB3 cảnh mẫu xác nhận không có chồng lệnh, nhập khối thật vào Blockly (không import project lời giải), lần lượt 2/5/4 chồng lệnh; **10/10 ca thử** sau dựng đạt. Hồi quy đúng/lỗi riêng của cả ba cũng đạt.
- **1200 trang A4** (60 PDF, 20 trang/tệp, 400 nền + 400 đợt 2 + 400 đợt 3, sáng/tối HS/GV). Đã bắt giáo án S447 tràn 1 trang: tách worker Dư/Thiếu nắng để khối lệnh rõ, cân vị trí chia cột chỉ riêng phiếu S447, giữ toàn bộ hướng dẫn/khối. S414 sửa nhãn reporter hướng (không phải tọa độ x); chạy lại S414/S447 GUI, VM và full300/1200 trang sau chỉnh. Trang S447 đủ gợi ý, trang tiếp theo S448 đúng, không có chữ undefined trên toàn 1200 trang. Kiểm ZIP/bộ lọc toàn kho đạt.
- Hình học và bố cục đã đọc ảnh thật: bảng/thông tin S446, 6 hàng pin S447, 5 hàng mùa và hai đường trục S448, vé A/B và xếp hạng đọc được. Giữ hình M đã duyệt, hình bổ sung tạm chờ M. Không tạo nhạc/âm thanh.
- Chưa thử máy lớp/Windows thực, WebKitGTK hoặc in giấy thật. Nghiệm thu này là VM/Chromium/Blockly kỹ thuật. Phát hành 300 theo ủy quyền của thầy ngày 24/12, chỉ gộp đúng cây đã kiểm và xác minh Pages trước báo trang chính thức.
