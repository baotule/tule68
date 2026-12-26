# Đợt 3A · Checkpoint 1 (10/50)

Nền ứng viên: e3be2b242d1a351f2ff55b4e7c6fbd246d752b63 (200 bài gồm 100 chính thức và 100 chờ duyệt). Không gộp main. Số nhóm, mức, mã, mục tiêu của kế hoạch giữ nguyên; bổ sung vai phụ thực hiện nhiệm vụ ở S035, S045, S095 theo chuẩn số vai của mức 4–5, giữ vai chính.

## Phân bổ 300 bài chưa có

[PHAN_BO_300.json](PHAN_BO_300.json) chia đúng 300 mã chưa có thành 6 lô, 50/lô, 5 bài mỗi nhóm trong từng lô. Không thay cấp độ để ép cân bằng; tổng mức còn lại 56/51/68/69/56.

| Lô | Mức 1 | Mức 2 | Mức 3 | Mức 4 | Mức 5 |
|---|---:|---:|---:|---:|---:|
| 3A | 10 | 10 | 10 | 10 | 10 |
| 3B | 9 | 8 | 12 | 12 | 9 |
| 4A | 9 | 9 | 11 | 12 | 9 |
| 4B | 10 | 8 | 11 | 12 | 9 |
| 5A | 9 | 8 | 12 | 11 | 10 |
| 5B | 9 | 8 | 12 | 12 | 9 |

## Cơ chế thực

| Mã | Khối | Cơ chế / ca đối chứng |
|---|---:|---|
| S013 | 15 | Bướm chuyển hoa trái/phải; Ong hướng về đúng đối tượng rồi lướt tới hoa cả hai phía. |
| S019 | 28 | Kéo mốc dưới sân, Rùa ra hiệu Thỏ vẽ đoạn ngang tới mốc và quay góc vuông, y cuối cố định. |
| S026 | 39 | Rô-bốt đổi cổng; xe lướt qua tâm, vẽ đường rẽ sang đúng bên, đến cổng đúng vị trí. |
| S035 | 54 | Thỏ tiến từng bước, cờ theo x; từ chối chuyền sớm, Rùa hạ xuống cùng tâm rồi chạy tiếp, khóa lượt đã xong. |
| S045 | 83 | Bấm ba hoa (bản sao), đọc số cánh/màu, kiểm biên, vẽ đường, ghi lệnh và tọa độ kho mật; không ghi lệnh vượt vùng. |
| S063 | 14 | Rèm phía trước hai nhân vật; giữ/kéo thật để hé từng bên hoặc mở hẳn; bấm bạn xác nhận. |
| S069 | 23 | Chuột ở gần/xa làm mầm co/vươn, hoa đổi dáng đúng cảm biến liên tục. |
| S076 | 36 | Chọn câu hỏi; dò ký tự từ cuối về dấu cách, ghép từ đúng thứ tự để đáp — không gán sẵn từ cuối. |
| S085 | 66 | Chia 6 giọt từng lượt vào hai luống, ngưỡng riêng 3/2, kiểm nước không âm và báo luống khát. |
| S095 | 83 | Xếp 3 vai A/B với thời lượng 1–3 giây, chạy theo lịch, mỗi vai diễn và đợi thật; ghi thời gian tích lũy. |

## Tái tạo và tài nguyên

`node tools/xay-dot3.js` đọc các mô-đun `tools/dot[3-5][ab]-lessons.cjs`, kế hoạch và phân bổ; kiểm ngân sách khối, mã không trùng, ca kiểm và tạo dữ liệu/catalog riêng. 200 data và 200 frame cũ không đổi. Không tạo nhạc/âm thanh; các bài chạy không cần loa. [Bảng vật thể tạm Đợt 3](../../../do-hoa/BANG_VAT_THE_TAM_DOT_3.md) ghi kích thước/tâm/vùng chạm Rèm và hoa/giọt nước dùng lại, chưa nghiệm thu đồ họa.

## Kiểm thử checkpoint

- `node vat-the.cjs --check`: đạt. `node test.cjs`: 210/210 dự án, 2.625 điều kiện, 258 lỗi cài sẵn bộc lộ; riêng 10 bài mới 149 điều kiện, 10 lỗi. Không có weak/repeated/quiet/failed. Cảnh mẫu, bản đầy đủ, bản tìm lỗi kiểm cùng VM và đối chiếu khối dựng. 200 frame cũ so sánh nội dung giống hoàn toàn.
- Scratch GUI: 33 ca đúng/đối chứng cho 10 bài và 10 ca bản lỗi khác kết quả đúng; tương tác qua chuột trên sân khấu, không gán trực tiếp dữ liệu. Đã xem ảnh kết quả, sửa bố cục S013/S026/S045/S063/S076 rồi chạy lại từng ca. S045 bấm vào các bản sao riêng; S019 vẽ góc thực; S063 rèm thật che/hé; S085 phân nước và đổi dáng cây.
- Chromium: 200 trang A4 nhóm 1–2, gồm 80 trang 100 bài nền (hai nhóm), 80 trang Đợt 2 (hai nhóm) và 40 trang 10 mới, phiếu HS/GV ở cả sáng/tối; kiểm đúng mã, khổ, chữ trong biên, nội dung/không tràn. Các nút lọc đợt 3, tìm kiếm/danh mục, tải ZIP 3 biến thể riêng 10 mã mới đạt. Không hạ ngưỡng kiểm.
- Chưa thử WebKitGTK, máy phòng Tin, bản in vật lý; chưa nghiệm thu đồ họa M. Dựng lại cảnh mẫu thao tác Blockly trực tiếp 3 bài đại diện sẽ thực hiện lúc đủ 50 bài, trước mở lô tiếp.

Kiểm bổ sung S095: thu dấu thời gian thực lúc vai bước vào/ra giữa sân trong Scratch GUI, theo đúng thứ tự. Lịch A–B–A (1,2,2 giây): 1.02/2.01/2.01 giây; B–B–A (1,1,1): 1.03/1.02/1.02; B–A–B (3,3,1): 3.00/3.00/1.02. Ca chưa đủ 3 cảnh không chạy, bản lỗi thời lượng không qua ca đúng.

# Checkpoint 2 · 20/50 (nhóm 3 và 4)

Nền ứng viên: `6caab90ce74ebd8fd45d4e8bc86847f8007da89e`. Giữ nguyên 210 bài trước. Các mã nhóm 3 dùng tín hiệu nhìn được (mức, vị trí, ký hiệu, thời gian chờ) thay vì tạo âm thanh, theo yêu cầu phòng Tin. Nhóm 4 dùng Pen Scratch thực. Không tự gộp main.

| Mã | Khối | Cơ chế và kiểm đối chứng |
|---|---:|---|
| S113 | 14 | Giữ chuột vùng gốc trái, Ong lên từng mức; thả sau mức 1 giữ y=-20, giữ tới mức 3 dừng y=40, không giữ/giữ vùng phải không tiến. |
| S119 | 28 | Bấm Mây, giọt lướt thật đến y=-65 mới ghi lượt và phát tín hiệu hình; đang rơi chưa ghi, hai lần rơi ghi đúng hai. |
| S126 | 38 | Bấm Chuông/Phao nhập N/D; nối từng ký tự, đủ NDN mới cho thuyền đi, sai/thiếu đứng lại; bấm thuyền đặt lại. |
| S135 | 52 | Chọn xa 1/2/3, mốc dịch thật; Đồng hồ đếm từng nửa giây, Cú đáp sau 0.5/1/1.5 giây với mức 75/50/25; đặt lại tín hiệu trước lần hai. |
| S145 | 77 | Hai dãy 4 ký hiệu, đúng một vị trí đổi thành D; duyệt từng phần tử để tìm chỗ khác. Chọn đúng/sai, chưa xem thì chưa xét. Danh sách hiện đủ 9 hàng và lời báo không bị che. |
| S163 | 14 | Kéo thật từ chân tới cờ: Bút giữ x=0, lấy y chuột; cả tay lệch ngang vẫn vẽ đứng. Kiểm độ dài 190/115, biên x/y; không dựa vào số frame chuột. |
| S170 | 28 | Kéo tay quạt, tính Góc=x/2, vẽ 4 nan cùng gốc, chia 3 khoảng; kiểm 15°/30°/60° và 4 nét. |
| S176 | 34 | Chọn rộng 80/120/160, vẽ ngang rồi quay đúng nửa chiều dài, thân T ở x=-60/-40/-20. |
| S185 | 63 | Cờ xanh vẽ lục giác 45; sáu bản sao Hoa nằm giữa từng cạnh, bấm trực tiếp cạnh. Đọc hướng bản sao, xác định cạnh, đảo hướng và dựng ô bên kia. Kiểm ba cạnh, không chọn chỉ có một ô; đo 270/540 độ dài nét, biên đúng. |
| S195 | 68 | Chọn bước 30/40/50 và 2 mẫu nhô, chia 160 lấy phần nguyên/dư, lặp mô-típ bốn cạnh rồi xoay đúng góc. Kiểm khép kín, dư 10/0/10, 64/48/40 nét và tổng độ dài đường vẽ. |

Mây ở tệp mới Đợt 3 (120×70, tâm60,35); giữ nguyên tệp Phao, Rèm, Hoa và Giọt nước trước đó. S185 dùng sáu bản Flower cùng một tài nguyên, không thêm minh họa chưa duyệt. [Bảng bàn giao hình tạm](../../../do-hoa/BANG_VAT_THE_TAM_DOT_3.md).

## Kiểm thử checkpoint 2

- `node vat-the.cjs --check` và `node test.cjs` (không ghi khung): exit 0; 220/220 bài, 2.792 điều kiện, 268 lỗi cài sẵn bộc lộ; riêng 10 mới 167 điều kiện, 10 lỗi. Weak/repeated/quiet/failed đều rỗng. 210 tệp data trước không bị sửa; 210 mục frame trước khớp nội dung, thêm 10 mục.
- GUI Chromium Scratch GUI 5.3.0: 38 ca đúng/đối chứng và 10 ca bản lỗi từ chương trình thực trên sân khấu; dùng kéo, giữ/thả, bấm, chờ thật và điểm chạm bản sao. Đã xem ảnh kết quả cả mười bài. S163 sửa điểm chân cờ để nối thật với nét, kiểm độ dài thay số frame (GUI phát nhiều sự kiện hơn VM); S145 sửa bố cục để đủ 9 hàng và lời báo; S185 chọn cạnh bằng sáu bản sao; S195 thu gọn monitor, kiểm đủ 4 hàng, kết quả viền không bị che. Các ca sửa đã chạy lại.
- Chromium `PRINT_GROUPS=2,3 EXPECTED_DOT_COUNT=100 EXPECTED_EXTRA_COUNTS='{"3":20}' python3 tests/print.py chromium`: exit 0, 200 trang (80 nền, 80 đợt 2, 40 đợt 3; HS/GV sáng/tối). S145 từng tràn một dòng, đã rút gọn logic, kiểm lại đủ đúng 10 trang/nhóm/biến thể. Ba ZIP của phạm vi Đợt 3, lọc, tìm kiếm, tải lẻ và bố cục 390px đạt; không hạ tiêu chuẩn.
- WebKitGTK, máy phòng Tin và bản in vật lý chưa thử; đồ họa M chưa nghiệm thu. Dựng mẫu Blockly độc lập 3 bài và kiểm toàn lô phiếu thực hiện khi đủ 50. Không gộp main.

# Checkpoint 3 · 30/50 (nhóm 5 và 6)

Nền ứng viên: `6837dec63fb7d2649353c25c483a95f5cd4edef0` (220 bài đã kiểm). Main phát hành 200 bài qua PR63 tại `82ad7570b952afbde9d9b1278ac468663e228c1d`; Đợt 3A mới 30/50, chưa phát hành phần dở. Theo ủy quyền mới của thầy Tú 19:33 ngày 24/12, D phát hành mỗi lô đủ 50 sau nghiệm thu toàn lô.

| Mã | Khối | Cơ chế, kết quả kiểm |
|---|---:|---|
| S213 | 15 | Chỉnh giờ +3 và tiến +1, dùng chia dư 12; 12→1, 3→4, 9→10; kim riêng quay góc đúng trên mặt số tĩnh. |
| S220 | 23 | Chọn 7/8/9 quả; trừ từng giỏ 3, đếm giỏ đầy, rời 1/2/0; không âm và hiện kết quả. |
| S226 | 45 | Kéo hai mốc riêng; 2 hoặc 4 phần, tính khoảng giữa và vẽ phần+1 vạch thật. Mốc trái -90/phải 120 cho bước 105 (3 vạch); -120/60 cho 45 (5 vạch); kéo cả hai -60/150 cho 105 (3 vạch). Cờ xanh đưa mốc về vị trí gốc, Bút về chỗ nút sau vẽ. |
| S235 | 51 | Chọn ba chữ số độc lập; duyệt i,j và k=6-i-j; không cho 0 đứng đầu. 0/2/7 cho 720 và 4 hoán vị, 1/4/9 cho 941 và 6 hoán vị, 0/4/7 cho 740. Danh sách hiển thị đủ sáu hàng. |
| S245 | 61 | Chọn hạn 3/5/7 và trang 11/14/17; đếm ngày rảnh theo lịch [1,3,4,6,7], chia nguyên, dồn dư vào ngày đầu; 6+5, 6+4+4, 5+3+3+3+3. Nút và đủ năm hàng không bị che. |
| S263 | 14 | Bướm theo chuột, dấu Hoa ở điểm cánh phải Ong, chỉ hiện khi tâm Bướm gần điểm đó dưới 22 bước. GUI so sát và xa, rời thì dấu ẩn. Dùng cảm biến khoảng cách thay cho nhận diện pixel toàn bộ hai cánh. |
| S270 | 26 | Chọn thẻ 2..5; chia dư 2 và tra danh sách đã dùng. Chẵn mới, lẻ không qua, dùng thẻ lại không thêm; thẻ hợp lệ ẩn, Cửa chọn thẻ kế. |
| S276 | 30 | Kéo xe, chỉ cộng khi x trước âm và x sau không âm. Qua trái→phải một lần, trái→trái không cộng, qua hai lượt, đi lùi không cộng. |
| S285 | 48 | Tay kéo mực dọc bình, thật sự mở dưới -50 và tắt từ 50; giữ trạng thái vùng giữa. Hai vạch tĩnh đúng y=±50, ca bật→25 còn bật, đạt 65 tắt, chưa xuống thấp không bật, hai lượt bật. |
| S295 | 65 | Ba bông ở (-110,65), (0,65), (110,65), nhận bấm trực tiếp. Lưu múi thời gian theo từng bông, chờ 3 giây mới thu lại; bông khác độc lập, bảng sẵn/chờ cập nhật đều. Kiểm bấm lại sớm và sau 3,5 giây, bấm bông thứ ba. |

Tài nguyên tạm mới kim-gio/mat-dong-ho/moc-phai/hai-vach, hình M hoàn thiện theo [manifest](../../../do-hoa/BANG_VAT_THE_TAM_DOT_3.md). Không tạo âm thanh. Thêm hai opcode Scratch nguyên bản cho tra danh sách và thay phần tử; không đổi 220 data cũ.

## Kiểm thử checkpoint 3

- `node vat-the.cjs --check`, `node test.cjs` (không ghi khung): exit 0, 230/230 bài, 2.921 điều kiện, 278 lỗi cài sẵn lộ; riêng 10 bài mới 129 điều kiện, 10 lỗi. Weak/repeated/quiet/failed rỗng. So nội dung JSON frames cũ: 220/220 không đổi, thêm đúng 10; git diff các data cũ rỗng.
- Scratch GUI 5.3.0 Chromium: 34 ca đúng/đối chứng và 10 ca bản lỗi bằng chuột và thời gian thực, đã xem ảnh đầu/cuối. S213 bổ sung mặt số tĩnh; S226 tách monitor khỏi nút, đặt lại mốc và Bút; S235 hiện đủ 6 hoán vị, S245 hiện đủ 5 ngày rảnh và di chuyển nút không bị monitor che; S270 chuyển bảng đã dùng khỏi cửa; S285 vạch tĩnh đúng y±50; S295 bảng không che bông thứ ba, tránh chụp giữa hai lần bấm nhằm kiểm đúng cửa sổ 3 giây, ca bấm lại sau 3,5 giây. Tất cả ca sau sửa đều chạy lại.
- Chromium `PRINT_GROUPS=4,5 EXPECTED_DOT_COUNT=100 EXPECTED_EXTRA_COUNTS='{"3":30}' python3 tests/print.py chromium`: exit 0, 200 trang A4 nhóm 5/6 (80 nền, 80 Đợt 2, 40 mới), HS/GV sáng/tối; kiểm 3 biến thể ZIP, lọc và tìm.
- Chưa test WebKitGTK, máy phòng Tin, máy in thật; đồ họa M tạm. Còn 20 bài 3A. Sau đủ 50: hồi quy 250, kiểm 1000 A4, kiểm GUI toàn lô, dựng Blockly ba cảnh mẫu độc lập rồi phát hành PR đúng SHA vào main và kiểm Pages.

# Checkpoint 4 · 40/50 (nhóm 7 và 8)

Nền ứng viên: `44d9fccb48311488420019168b1eab5657d5fe25` (230 bài kiểm kỹ thuật). Main vẫn `82ad7570b952afbde9d9b1278ac468663e228c1d`, 200 chính thức. Chỉ phát hành khi hoàn thành đủ cả lô 50.

| Mã | Khối | Cơ chế và kiểm đối chứng |
|---|---:|---|
| S313 | 15 | Giữ trực tiếp Bóng, từng nấc cách 0,25 giây, bóng lớn dần trong vòng báo. Thả nấc 1/3 giữ điểm, quá nấc 5 mất điểm, không nhấn hoặc kéo ngoài bóng không tăng; đo cỡ thật ở các nấc. |
| S323 | 24 | Bấm hai nút chọn hai ô A/B; chỉ tổng 10 mới xóa cả hai giá trị và ghi cặp vào Dãy, 2+8 và 3+7; tổng 9 không dọn, bấm xác nhận lại khi ô trống không cộng. |
| S330 | 40 | Bốn Hoa thật, hai bản màu ở hai hàng. Bấm điểm hoa trực tiếp; cùng loại, khác hàng mới ẩn hai bông. Bấm cùng bông/khác loại không thu mật. Thu hết bốn hoa được hai cặp. |
| S339 | 54 | Chọn số 1..9, kéo thẻ từ khay vào vùng nhận rồi thả. Kiểm lớn hơn số cuối và còn đủ số sau: 7 đầu bị từ chối, 1→2 được, lặp 1 không được, kéo chưa lên vùng không ghi, hoàn thành 1,2,3,4 và thử thêm 5 không đổi dãy. |
| S345 | 63 | Hai bóng chạy độc lập 0,8 và 2,5 giây qua hai hàng, thanh chắn dọc nhận kéo thật. Thanh giữa đón hai, lệch trên/dưới chỉ đón một. Thử bắt bóng nhanh rồi kéo thanh từ +90 xuống -90 sau khi bóng nhanh về để đón bóng chậm; cả hai mới cộng một lượt. |
| S363 | 14 | Chọn ngọc 1..4; số lẻ 1,3 được ghi và Ếch tiến, số 2 không ghi/không tiến. Cờ xanh đưa Ếch về gốc. |
| S373 | 24 | Mỗi lượt chuyển một giọt đổi đồng thời hai chỉ số, tổng 8 không âm. 4/4 mở chỉ báo cân; 5/3 lệch, 8/0 không cho rút thêm. |
| S381 | 32 | Bấm Mây lớn sinh đúng hai clone nhỏ cỡ52 ở x±80, mây gốc ẩn. Dọn một còn một, hết cả hai mới báo trời nắng. Kích thước clone test bằng renderer geometry stub trong VM, GUI xác minh hình thật. |
| S389 | 54 | Chia 6 giọt cho hai cây, mỗi ngày trừ một, thiếu nước héo không thể hồi sinh. Ba ngày chia lệch còn 1, cân cả hai còn 2, không tưới còn 0 và dự trữ nguyên. |
| S395 | 70 | Kiếm tối đa 6 ngọc. Mua 2 lấy +5 giây thực, giữ 4 trả phí sang tầng. Kiểm người mua một lần rồi sang tầng có Kiếm6/Tiêu6/Còn0, mua hai lần không đủ phí, mua thiếu không trừ; hết qua tầng không kiếm/chi thêm, đồng hồ giảm 30→29 thật. Sổ bốn dòng đầy đủ. |

Thêm 3 hình tạm vòng báo, bóng nhỏ, thanh chắn; giữ tài nguyên cũ. Bố cục và geometry theo [bảng vật thể tạm](../../../do-hoa/BANG_VAT_THE_TAM_DOT_3.md). Không thêm âm thanh.

## Kiểm thử checkpoint 4

- `node vat-the.cjs --check`; `node test.cjs` không ghi frame: exit 0, 240/240 bài; 3.078 điều kiện, 288 lỗi cài sẵn lộ; 10 mới 157 điều kiện và 10 lỗi. weak/repeated/quiet/failed rỗng. 230 data cũ không bị sửa, 230 frame JSON cũ khớp nguyên nội dung, thêm đúng 10.
- Scratch GUI Chromium 5.3.0: 40 ca đúng/đối chứng + 10 ca bản lỗi, trên sân khấu bằng chuột thật và thời gian thật. Sửa và kiểm lại S313 vòng báo và tăng cỡ, S330 tránh lời nói che bông, S339 thêm ca đủ bốn ô, S345 dời nút khỏi monitor và đón hai bóng bằng thời điểm thật, S389 dời cây khỏi monitor, S395 dời sổ khỏi nút/lời báo. Đã xem ảnh kết quả và kiểm tác vụ.
- Chromium `PRINT_GROUPS=6,7 EXPECTED_DOT_COUNT=100 EXPECTED_EXTRA_COUNTS='{"3":40}' python3 tests/print.py chromium`: 200 trang A4 nhóm 7/8 (80 nền, 80 Đợt 2, 40 mới; HS/GV sáng/tối); lọc và ba ZIP đúng phạm vi.
- Chưa kiểm WebKitGTK, thiết bị phòng Tin và in thật, đồ họa M chưa nghiệm thu. Còn 10 bài nhóm 9/10. Sau đủ 50: toàn 250 VM/1.000 trang A4, 3 mẫu dựng Blockly thực, GUI và phát hành theo chỉ dẫn thầy 19:33.

# Checkpoint 5 · 50/50 (nhóm 9 và 10)

Nền ứng viên: `e61d3215b1f3db0c530c74e19fcc04ccaa1e8061`. Mốc đã phát hành trước đợt này: 200 bài tại `82ad7570b952afbde9d9b1278ac468663e228c1d`. 10 mã cuối, đúng phân bố 3A và mức 1–5 của mỗi nhóm:

| Mã | Khối | Cơ chế và kiểm đối chứng |
|---|---:|---|
| S413 | 12 | Kim ngắn nhận bấm xoay 30°; kim dài cam cố định ở 12; đọc 1/3/12 giờ, quay đủ 12 lần về 12. |
| S420 | 28 | Kéo thước theo nhiều bước liên tiếp, tính x từ vạch 0; 150→1m50, 100→1m0, kéo lùi 30→0m30, kéo xa thước không đổi. |
| S427 | 45 | Bốn lá độc lập trên cành; Hạ 4, Thu 2, Đông 0; ghi mùa trơ đầu Đông, Xuân mọc lại bốn nhưng giữ mốc. Cành cây trụi thật và Mầm chỉ làm người dẫn. |
| S435 | 57 | Kéo nắng theo vòm, độ cao biến đổi; Pen vẽ bóng ngược phía và độ dài abs(x)/2; tiết diện qua x=0 ngắn nhất lúc 12 giờ. Kiểm hai phía, giữ thời điểm thấp nhất đã qua. |
| S445 | 63 | Chọn công việc 30/45/60 phút, vị trí và giờ xuất phát; khác vị trí cần 15 phút di chuyển; cùng nơi không mất thời gian chuyển. Lịch trùng từ chối, tổng bận/nghỉ/đã qua tách riêng. |
| S463 | 15 | Chọn kệ A/B/C, ký tự đầu tựa Bút so với nhãn; chỉ B thì Sách chuyển bên phải, reset đưa Sách về gốc. |
| S473 | 27 | Bắt đầu 7/8/9 giờ, cộng tuần tự 35+5+35; kim giờ dừng góc tương ứng 8:15/9:15/10:15, không bỏ khoảng nghỉ. |
| S483 | 45 | Bấm Thuyền bắt đầu đồng hồ thật, Phao nhô ở các mốc 2/6/11/15 trong khoảng hai giây; bấm từng đỉnh, chống bấm trùng, bỏ khi thấp; ghi khoảng 4/5 và cực đại 5. |
| S492 | 60 | Chọn màu 1/2/3 có đổi màu Ngọc thực, xếp tối đa 8; thử mọi độ dài từ 1 đến lúc khớp toàn dãy kể cả đuôi thiếu; mẫu 1,2 tái tạo 1,2,1,2,1; dãy một màu, ba màu khác nhau và xóa. |
| S499 | 87 | Hai trạm giữ ba mức đo mới nhất riêng; đủ ba mới tính TB; hai TB liên tiếp vượt 8 mới báo. Kiểm trạm 1 báo giờ 4 hết giờ 6, chọn xen trạm 2 báo giờ 7, mới ba lần đo chưa báo, mức thấp không báo. |

Tài nguyên thêm: mặt giờ tròn, cành cây, cột bóng; dùng lại hình tạm đã có và giữ hình M đã duyệt. Xem [manifest đồ họa](../../../do-hoa/BANG_VAT_THE_TAM_DOT_3.md). Không tạo âm thanh.

## Nghiệm thu toàn lô 3A — 250 bài

- `node vat-the.cjs --check` và `node test.cjs` không ghi lại khung: exit 0; **250/250**, 3.223 điều kiện, 298 lỗi cài sẵn bộc lộ; 10 mới 145 điều kiện, 10 lỗi. Weak/repeated/quiet/failed đều rỗng. 240 data cũ không bị sửa; so JSON 240 khung cũ khớp từng mục, thêm đúng 10 mục. Không hạ chuẩn.
- **35 ca GUI đúng/đối chứng + 10 bản lỗi** cho checkpoint cuối chạy Scratch GUI 5.3.0 Chromium bằng chuột, thời gian thật và Pen; toàn 50 bài 3A đã kiểm 180 ca đúng/đối chứng và 50 bản lỗi qua 5 checkpoint. Đã xem ảnh đầu/kết quả: kim đúng tâm, thước không nhảy từ vị trí xa, cành trụi và bảng mùa, bóng không bị che, lịch có đủ ô bận/nghỉ và lời báo, sách tách nhân vật, Phao đỉnh và ô Dài nhất rõ, hai bảng mẫu, trạm và biên báo/hết. Đã chạy lại từng bài sau sửa bố cục.
- Dựng mới **3 cảnh mẫu bằng Scratch Blocks thực**, không nhập khối từ SB3 hoàn chỉnh: S413 (3 ca), S220 (3 ca), S276 (4 ca), tổng 10/10 ca đúng. Recipe độc lập trong `tests/student_blocks.py`; chạy `REBUILD_STARTERS=1` với ba mã. Sau dựng, chạy kiểm bản hoàn chỉnh và bản tìm lỗi đều đạt.
- `EXPECTED_DOT_COUNT=100 EXPECTED_EXTRA_COUNTS='{"3":50}' python3 tests/print.py chromium` toàn 10 nhóm, không giới hạn PRINT_GROUPS: exit 0. **1.000 trang A4** gồm 400 nền, 400 đợt 2 và 200 đợt 3 (HS/GV sáng/tối), không tràn hoặc trang rỗng. Ba biến thể ZIP/phạm vi, tải lẻ, lọc/tìm kiếm và 390px được script kiểm. S499 từng tràn phần gợi ý, đã thu gọn mà giữ logic lưu/đo riêng và tái kiểm toàn bộ đúng số trang.
- Chưa test WebKitGTK, máy phòng Tin, máy in vật lý. Đồ họa tạm chưa nghiệm thu M. Mốc này chỉ nghiệm thu kỹ thuật; phát hành sau khi xác minh chính xác cây nguồn, GitHub Pages và số lượng live theo ủy quyền thầy Tú ngày 24/12 lúc 19:33.
