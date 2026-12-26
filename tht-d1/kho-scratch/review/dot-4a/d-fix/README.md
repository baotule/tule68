# Kho dự án Scratch 500 — nghiệm thu đợt 4A

Nhánh riêng từ mốc phát hành 300, PR65, main `4d62d14712ca1c068ed5b21a6081b671e2009fe4`. Phân bổ nguyên tắc 50 bài/lô, 10 bài/checkpoint, không phát hành checkpoint lẻ. Chỉ Kho Scratch; giữ nguyên dữ liệu, khung minh họa, các bộ hình đã duyệt, phạm vi sản phẩm khác. D kiểm kỹ thuật, M nghiệm thu hình riêng. Không bổ sung nhạc/âm thanh; mọi cơ chế đánh giá được bằng tương tác, biến, danh sách và hình.

## Checkpoint 1 — nhóm 1/2

| Mã | Mức | Cơ chế và đối chứng |
|---|---:|---|
| S027 | 3 | Thỏ/Rùa đi 260 ngang + 130 dọc theo hai thứ tự; bấm cờ đổi thứ tự cho lượt mới. Hai nét Pen khác màu đều 390 bước; vị trí giữa đường và hai đích cùng cột kiểm riêng. |
| S037 | 4 | Hoa thật gồm bản sao cánh quanh cùng tâm. Chọn 4/5/6, góc 360/N, từng bấm cánh lệch góc đúng, khóa khi khép vòng, đặt lại xóa bản sao cũ. |
| S038 | 4 | Chọn ga 2/3, mỗi bậc có cùng ba nhịp, độ dịch chuyển trên mỗi nhịp theo bậc, tăng rồi giảm; bảng đoạn 20,40,60,40,20 hoặc 20,40,20, cờ đích đổi thật. |
| S039 | 4 | Kéo hai Phao độc lập, khoảng cách tối thiểu 20; hai nét Pen theo hai bờ, thuyền nhận tọa độ chuột nhưng chặn y, báo hướng vượt. Dời bờ qua vị trí thuyền thì thuyền trở vào dải. |
| S046 | 5 | Lịch 10/20/30, giờ rời 0/3/7/-2, chặng bình thường 10 phút, bù tối đa 2 phút/chặng; lướt theo phút chặng, đánh dấu trạm, bảng từng giờ đến/số phút lệch. Kiểm đúng giờ, muộn và sớm. |
| S077 | 3 | Hai lời hứa độc lập, mỗi bạn chỉ một lần; giọt nước chỉ lướt tới cây khi cả hai xong; hoa hiện thật và không tưới lặp. |
| S078 | 3 | Danh sách trang 1,2,4,5; so mục tiếp theo với trang trước +1, dừng báo thiếu 3, chèn đúng vị trí, đọc hết 1–5. |
| S089 | 4 | Chọn còn 4/5/7 phút. Chờ 4 + đi xe 2 hoặc đi bộ 5 phút; mô phỏng thời gian lướt khác nhau; bằng hạn vẫn kịp, đổi áo GA hiển thị kết quả. |
| S090 | 4 | Hai nhân vật quan sát khác nhau về cùng sự việc; chuyển cảnh làm đổi vị trí/thư, bỏ các lời kể trước, chỉ ghép khi cả hai kể, không kết luận suy đoán. |
| S091 | 4 | Ba phòng với trạng thái riêng, tối đa hai đèn sáng; bật/tắt thật theo độ sáng, Cú đi từng phòng sáng, phải tắt trước khi bật đèn thứ ba; cửa đổi dáng khi đi đủ. |

Các bổ sung generator: `motion_sety` (tọa độ y), `data_insertatlist` (chèn vào danh sách), `operator_and` (và) native Scratch. Giữ các lệnh đã có. Điều chỉnh bài kiểm GUI lấy giá trị danh sách đúng type (tránh nhầm tên broadcast Chuyến) và đối chiếu độ dịch chuyển thật từng nhịp S038. Hình tạm: bảng vật thể tại `do-hoa/BANG_VAT_THE_TAM_DOT_3.md`.

### Nghiệm thu checkpoint 1 — 25/12, 04:21 ICT

- **10/10 bài mới, 173 điều kiện VM**; hồi quy **310/310 bài, 4220 điều kiện, 358 lỗi chủ đích lộ**. weak/repeated/quiet/failed rỗng, vat-the check đạt. 300 dữ liệu/frames trước byte/JSON giữ nguyên. Không đổi phạm vi ngoài Kho Scratch.
- **37 ca đúng/đối chứng +10 lỗi chủ đích** trên Scratch GUI Chromium (S027 3, S037 5, S038 3, S039 5, S046 4, S077 4, S078 4, S089 3, S090 3, S091 3), ca cuối cùng trên ứng viên đã chỉnh: S027 GUI2, S037 GUI đầu, S038/039/046/078 GUI3, S077/089/090/091 GUI final. Các ca đúng/lỗi đều qua; không tính ca lỗi hồi quy trung gian. S038 hook đo thực xuôi/ngược 6,67/13,33/20/13,33/6,67 bước, mỗi bậc 3 nhịp; cả 5 hàng rõ. S039 đường Pen 840 bước (2 ×420); kéo bờ qua thuyền kiểm thuyền trở lại. S046 bốn lịch 0/3/7/-2 và bảng lệch từng trạm. S077 hoa hiện riêng, S078 5 mục đọc trọn, S089 GA ba mặt Chờ/Kịp/Lỡ, S090 đổi sự việc sạch trạng thái, S091 màu sáng/tối thực và đêm.
- **280 trang A4** nhóm 1/2 Chromium (80 nền, 80 đợt 2, 80 đợt 3, 40 đợt 4; HS/GV, sáng/tối). Đọc phiếu thật và rà toàn bộ không có chữ undefined; sửa rubric S038 đúng 3 nhịp bằng thời lượng. Kiểm ZIP/bộ lọc theo scope đợt 4. Không giảm chuẩn để vượt test.
- Chưa thử WebKitGTK, máy phòng Tin/Windows thực hoặc in giấy thật; hình tạm vẫn chờ M duyệt. Không tạo âm thanh. Mốc chính thức vẫn 300, chỉ phát hành 350 khi đủ đợt 4A và qua full VM, 1400 trang A4, 3 mẫu dựng Blockly độc lập, Pages xác minh.

## Checkpoint 2 — nhóm 3/4

| Mã | Mức | Cơ chế và đối chứng |
|---|---:|---|
| S115 | 1 | Đèn đổi hai trang phục/mức, Bạn nhỏ đổi lựa chọn độc lập. So hai mức đang có, không phụ thuộc nghe. Hai mức trùng và khác, không nhầm hình thẻ 5 cố định. |
| S116 | 1 | Mặt số đứng yên, kim dài quay 90° ở bốn mốc thật, Còn đếm ngược. Bấm giữa lượt không mở lượt khác, bấm sau lượt chạy lại. |
| S146 | 5 | Ba lá riêng có số 1–3, ghi tối đa 4 mục. Ếch đọc tọa độ ứng với từng mục, tính căn bậc hai của tổng bình phương hiệu tọa độ, thời lượng lướt bằng khoảng cách/120; tổng độ dài làm tròn từng chặng. Khóa sửa khi chạy, cờ xanh trả Ếch về bờ, bấm Ếch khi rảnh xóa tuyến. |
| S147 | 5 | Khung 8 đoạn, phần có sẵn 5/6/7; tính thiếu, thử thẻ 1/2/3. Báo thiếu/thừa/đủ, chỉ nối thật khi tổng 8, không nối lần hai, không nhận trong lúc vẽ khung. |
| S148 | 5 | Mốc 2 giây, timer hiện số Đang, một lần bấm mỗi lượt, độ lệch = thời gian làm tròn - mốc. Phân loại sớm/đúng/muộn, danh sách, max và trung bình trị tuyệt đối, nút Xóa. Bấm chưa chạy không tính. |
| S179 | 3 | Hai đĩa T/P kéo thật theo x. Dây nối hai tâm; chia bốn phần bằng nhau, mỗi tâm treo tam giác đều cạnh 20. Đổi hue 50 luân phiên hai nhóm màu; Scratch có sai biệt lượng tử hóa RGB nhỏ nhưng hai nhóm màu đối lập rõ. |
| S180 | 3 | Chọn cua 45/90, chia 6; bút quay góc nhỏ và đi 15 mỗi đoạn, xe đi lần lượt sáu bước trùng từng đầu đoạn. Chặn đổi góc/chồng hành trình khi đang chạy. |
| S181 | 3 | Kéo giọt theo y=0 trong x ±100, vẽ 3 vòng 12 đoạn bán kính 20/40/60, phao trùng điểm ngoài. Nhấc bút giữa các vòng; cờ xanh trả tâm và giọt về -40. |
| S188 | 4 | Kéo góc thật, chọn 40/50, tính `floor` cột/hàng và số ô đầy đủ. Hai vòng lặp vẽ đủ đường, bút sáng; đặt nút 40/50 ngoài vùng kéo. Kiểm kéo tới góc mới và kéo lại. |
| S189 | 4 | Phao di chuyển y theo mặt nước; ba tầng nổi dài 120/90/60, bóng đối xứng y dài 90/60/30, mỗi màu nhạt khác nhau. Phao ở x=150 không che các bóng. |

Bổ sung generator `pen_changePenColorParamBy` native Scratch, menu màu tiếng Việt, nhãn căn bậc hai. Dùng tín hiệu/trạng thái/thời gian trực quan thay các bài phụ thuộc loa, giữ mã, mức và phân bổ 10/10/12/10/8. Các kiểm tra GUI bổ sung quan sát tọa độ/nét thật, thời lượng quay/lướt, màu thật và khung lưới; không dùng kết quả cố định để thay thao tác. Hình tạm mới xem bảng vật thể, không thay ảnh M đã duyệt.

### Nghiệm thu checkpoint 2 — 25/12, 05:29 ICT

- **10/10 bài mới, 184 điều kiện VM**; hồi quy **320/320 bài, 4404 điều kiện, 368 lỗi chủ đích lộ**. weak/repeated/quiet/failed rỗng, vat-the check đạt. Đối chiếu 310 dữ liệu và frames trước giữ nguyên byte/JSON; chỉ phạm vi Kho Scratch.
- **37 ca đúng/đối chứng +10 lỗi chủ đích** Scratch GUI Chromium: S115 3, S116 3, S146 4, S147 4, S148 6, S179 3, S180 4, S181 3, S188 4, S189 3. Ca final S115/S116 ở GUI2 (kim cách 0,66–0,70 s); S147 ở GUI4; S179 ở GUI6; S180/S181/S146/S148 ở GUI7; S188/S189 ở GUI8. Không tính các lần lỗi trung gian; đã sửa mốc kéo trống tâm, nhân vật/lời thoại che mục tiêu, vị trí cờ xanh, guard lượt, bộ đếm và phiếu. S146 lướt thực 2,493 s tuyến 3, 1,126 + 1,029 s tuyến 1–2; S148 đồng hồ Đang 0,9 s khi đang chờ, phân loại và max/TB đúng. S179 bốn tam giác đều, hai họ màu xen kẽ (sai biệt lượng tử hóa RGB cùng họ nhỏ); S180 từng bước xe trùng Pen; S181 3 vòng khép kín; S188 kích thước 6×4,4×3,3×2,5×3 thực; S189 phản chiếu đối xứng có ba nét ngắn/màu khác nhau. Kiểm ảnh GUI thực sau sửa.
- **280 trang A4** nhóm 3/4 Chromium (16 PDF; 80 nền, 80 Đợt 2, 80 Đợt 3, 40 Đợt 4; HS/GV, sáng/tối), tất cả không undefined; kiểm mẫu phiếu thực cả 10 mã mới. 6 bài Pen mới lưu màu/độ dày từ Pen renderer vào frame; phiếu vẽ chính xác màu thật (nét in tối thiểu 3 px để đọc ở hình nhỏ), giữ frame và cách trình bày 310 bài cũ. Kiểm ZIP/bộ lọc theo đợt 4. Đọc lại phiếu màu cuối, không tràn/thiếu phần sửa lỗi và gợi ý.
- Chưa thử WebKitGTK, máy phòng Tin/Windows thực hoặc in giấy thật; hình tạm vẫn chờ M duyệt. Không tạo âm thanh. 320/500 kỹ thuật, mốc chính thức vẫn 300; tiếp tục 30 bài 4A, chỉ phát hành 350 sau gate toàn lô đã thống nhất.

## Checkpoint 3 — nhóm 5/6

| Mã | Mức | Cơ chế và đối chứng |
|---|---:|---|
| S214 | 1 | Ba bản sao cánh có vị trí tách riêng quanh nhụy. Bấm cánh hồng một lần đổi xanh và tăng 1; bấm lại không tăng. Cờ xanh bỏ bản sao cũ và làm lại. |
| S215 | 1 | Chọn đã mua 1–4 vé, tính 20 − 5×(Vé+1), Bạn nhỏ báo dư. Kiểm dương, 0 và âm; không quên một vé nữa. |
| S216 | 1 | Bình sức chứa 6, vạch bấm chọn 0/2/4/6 và dời y thật -60/-20/20/60; Thiếu=6−Nước. Bấm tiếp đầy quay về 0. |
| S239 | 4 | Chọn giờ 7–11, ưu đãi giá 7 nghìn nhận cả 8 và 10, ngoài khoảng giá 10. Vé thường/giảm đếm riêng, sổ từng giờ/giá, tổng, reset. |
| S247 | 5 | Cỡ 6/8/10, thứ tự tổ 3,4,2,5,3. Next-fit: không tách tổ và chỉ mở xe mới khi tổ kế lớn hơn chỗ trống. Mỗi xe thực lướt rời bến, sổ tổ/chỗ trống 4/3/2 xe theo cỡ; thử vừa khít, xóa khi rảnh. |
| S271 | 2 | Chọn một trong ba tên, giữ tên lúc bước vào cổng thật. Kiểm có trong danh sách ngày hiện tại; chỉ thêm lần đầu, gặp lại không tăng. Thử đổi tên lúc bước. |
| S272 | 2 | Thuyền nhìn từ trên có mũi thật quay 90° các hướng; phao ở đông, mũi tên tới phao không đổi; trước/sau/trái/phải đúng theo hướng nhìn. |
| S273 | 2 | Chọn 80/120, bóng thả xuống vạch đất, mỗi lượt nảy nửa độ cao trước; 40/20/10 hoặc 60/30/15 thật. Ngưỡng >=10; đếm Nảy và lưu Cuối, không hardcode số lượt. |
| S296 | 5 | Kéo đầu đàn, mỗi lần thả 4 nhịp. Hai cá độc lập đo khoảng cách; cách nhau <30 tách 15, cách đầu đàn >55 đuổi 25, còn lại giữ. Khi đầu đàn cách phao <=30 đếm đầu và cá theo cách đầu <=55. Thử chưa tới, tới 1/2/3 cá, tách thật, hai mép 30/31. |
| S297 | 5 | Sân do Pen kẻ x±150/y±90, chọn người chạm cuối; chuột thật kéo bóng, giữ biên đầu tiên (góc cùng lúc ưu tiên trái/phải), chạm vạch vẫn trong. Ra sân trao đối thủ và về điểm bên đó, không tính thêm trong lượt kéo. Xóa đúng trạng thái. |

Bổ sung vị trí monitor tùy chọn riêng S297 (các biến đặt phía trên sân, mặc định cũ giữ nguyên); frame màu Pen thật chỉ S297, các frame đã duyệt giữ nguyên. Phiếu S296 lấy khung kết quả từ ca thực đạt đủ ba cá thay vì chỉ ca đầu chưa tới phao. Đồ họa bổ sung tạm xem manifest; không thêm nhạc/âm thanh.

### Nghiệm thu checkpoint 3 — 25/12, 06:22 ICT

- **10/10 bài mới, 190 điều kiện VM**; hồi quy **330/330 bài, 4594 điều kiện, 378 lỗi chủ đích lộ**. weak/repeated/quiet/failed rỗng, vat-the check đạt. Đối chiếu nguyên 320 dữ liệu/frames trước (byte/JSON); chỉ sửa Kho Scratch.
- **46 ca đúng/đối chứng +10 lỗi chủ đích** Scratch GUI thật Chromium: S214 3, S215 4, S216 4, S239 4, S247 4, S271 4, S272 4, S273 4, S296 8, S297 7. Ca final S215 GUI đầu; S214/S216/S239/S247/S271/S272/S297 GUI2 (sau đó chỉ làm rõ chữ hướng ưu tiên góc trong guide S297, không đổi khối); S273 GUI-final; S296 GUI-boundary. S247 hook xác nhận 4/3/2 xe, hai glide thật/xe; S273 40/20/10 hoặc 60/30/15, Cuối 10/15; S296 hook xác nhận đuổi 25 bước giảm khoảng cách đúng 25, tách 15 tăng khoảng cách đúng 15, thử 11 đuổi/2 tách, 25 đuổi/6 tách và tới đủ 3, mép 30 nhận và 31 không nhận; S297 biên sân thật 4 đường Pen, thử phải/trái/trên/dưới, đúng vạch vẫn trong, góc ưu tiên trái/phải, reset. Kiểm ảnh kết quả sau sửa; không tính ca trung gian.
- **280 trang A4** nhóm 5/6 Chromium, 16 PDF (80 nền, 80 đợt 2, 80 đợt 3, 40 đợt 4, HS/GV sáng/tối). Tất cả không undefined, xem đủ 10 phiếu HS/GV mới, kiểm phiếu S296/S297 cuối đủ khối, lỗi và gợi ý. ZIP/bộ lọc đúng phạm vi Đợt 4. Không bỏ/hạ gate.
- Chưa thử WebKitGTK, máy phòng Tin/Windows thực hoặc in giấy thật; hình tạm vẫn chờ M duyệt. Không tạo âm thanh. 330/500 kỹ thuật, mốc chính thức vẫn 300; tiếp 20 bài 4A, chỉ phát hành 350 sau gate toàn lô đã thống nhất.

## Checkpoint 4 — nhóm 7/8

| Mã | Mức | Cơ chế và đối chứng |
|---|---:|---|
| S315 | 1 | Hai vùng bấm 2/7 đảo trang phục sau lần đúng; chuỗi tăng một, nhầm ẩn bộ thẻ hẳn, không nhận bấm cũ, cờ xanh mở lại. |
| S316 | 1 | Lá thư kéo thật, thả cách tâm khe <25 mới gửi: kiểm 22/24 nhận, 25/40 không; sai về nguồn, Chim sẻ xác nhận một giây. |
| S331 | 3 | Chia 2/3/4, xác định dư của 4, chọn 7 hoặc 10; so phần dư, không phải giá trị gốc; sai không mất quyền ghép, chưa bấm 4 không ghép. |
| S332 | 3 | Địa chỉ ghép toàn chuỗi gồm số và phố, kéo giữa ba hòm 12 Hoa/12 Sông/14 Hoa. Sai một khóa về nguồn; gửi đúng ẩn thư, không nhận biên nhận gấp đôi; đổi thư cho lượt tiếp. |
| S333 | 3 | Bề rộng luồng 150/100/60 bằng hai phao dời y thật; kéo thuyền nhỏ, giữ tâm cách bờ 12, vướng không ghi lượt, lưu đoạn hẹp nhất đã qua. |
| S374 | 2 | Ba ô A/B/C có hai trang phục đỏ/xanh. A đảo A+B, C đảo B+C; B chỉ hiển thị. Kiểm cả ba ô đồng màu, có thể phá đồng màu và đặt lại. |
| S375 | 2 | Chọn tuyến 1/2 trước khi xe rời, xe lướt tới bến chung rồi dùng vé chuyển tuyến 2 mới được đi tiếp. Vé trước bến hoặc tuyến 1 không được; chỉ một lần nối. |
| S376 | 2 | A/B luân phiên; Bạn nhỏ đi sang phòng tương ứng, đèn cũ tối (-35) và đèn mới sáng (25), sổ B,A,B; nút đổi phòng và danh sách tách biệt. |
| S382 | 3 | Thẻ tăng 10 cho ba bước tiếp theo, không cộng dồn. Sáu bước 20 hoặc 30, tổng tăng 30, có thể nhặt giữa chuyến; reset khi hết chuyến. |
| S383 | 3 | Hai tuyến đến cùng điểm: 200 bước chờ4/chạy2 nhịp; vòng 300 bước (50/200/50) chờ1/chạy3 nhịp. Tính Đến=Chờ+Dài/100, danh sách so 6/4. |

Tách mã `hop-rieng` và `cong-rieng` khỏi tài nguyên cũ nhằm giữ nguyên các bài nền chưa đến lượt nâng cấp. Thêm native `looks_nextcostume` cho S315, dùng ẩn thực để dừng tương tác (không dùng trang phục trong suốt). Phiếu S332 lấy khung kết quả từ ca gửi đúng thay vì ca đối chứng sai phố. Các tài nguyên tạm chỉ cho bài mới; không chỉnh đồ họa M đã duyệt. Không thêm âm thanh.

### Nghiệm thu checkpoint 4 — 25/12, 07:25 ICT

- **10/10 bài mới, 155 điều kiện VM**, hồi quy **340/340 bài, 4749 điều kiện, 388 lỗi chủ đích**. weak/repeated/quiet/failed rỗng, vat-the check đạt; 330 dữ liệu cũ giữ nguyên byte, 330 frames cũ giữ nguyên JSON. Chỉ Kho Scratch.
- **41 ca đúng/đối chứng +10 lỗi chủ đích** Scratch GUI thật: S315 4, S316 4, S331 5, S332 5, S333 4, S374 4, S375 4, S376 3, S382 4, S383 4. Bổ sung kiểm bấm vào hai vị trí cũ sau khi ẩn bộ thẻ S315 (hai ca dừng), kiểm thư đã ẩn và bấm lại không tăng biên nhận S332 (ba ca thành công). S382 ghi nhận đúng sáu bước [30,30,30,20,20,20], [20,20,20,20,20,20], [20,20,30,30,30,20]; S383 thực glides 200 bước/0,5 giây hoặc 50+200+50/0,125+0,5+0,125 giây, cùng đích. Log cuối nhóm 7 và 8 độc lập, không tính lần trước sửa.
- **280 trang A4**, 16 PDF Chromium (80 nền, 80 đợt 2, 80 đợt 3, 40 đợt 4, HS/GV sáng/tối), nhóm 7/8. Xem phiếu GV đủ 10 bài, phiếu HS S332/S383 và các mẫu khác; không undefined, lỗi và gợi ý đủ; ZIP/bộ lọc đúng. Hình và mã gốc giữ nguyên, chỉ bổ sung vật thể tạm.
- Chưa thử WebKitGTK/máy phòng Tin/Windows thật hoặc in giấy thật; hình tạm chưa M nghiệm thu. Không âm thanh mới. 340/500 kỹ thuật, 300 chính thức; còn 10 cuối 4A, kiểm toàn lô 350/1400 A4 và 3 bài dựng Blockly độc lập trước phát hành.

## Checkpoint 5 — nhóm 9/10 và nghiệm thu toàn 4A

| Mã | Mức | Cơ chế và đối chứng |
|---|---:|---|
| S436 | 4 | Ba tỉ lệ 2/3/4 m mỗi ô; tính hai cạnh, vẽ hình Pen khép kín 600/400/300 bước, nhân ngược 24×36 m. |
| S437 | 4 | Thứ 2/4/6 trong bốn tuần, ngày nghỉ 10/26 dời đúng một ngày; tuần sau vẫn theo ngày gốc, bảng 1,8,15,22 / 3,11,17,24 / 5,12,19,27. |
| S438 | 4 | A và B đi 30/20 mỗi phút, B trễ 0/2 phút; gặp phút 6/7, phần đường cuối giới hạn đúng, chung x=30/60, phao đánh dấu. |
| S449 | 5 | Ba việc bật/tắt, tính ba tổng theo lựa chọn; quỹ 6 giờ, 4 nước, 5 giấy. Đủ cả hai/tràn giờ/thiếu nước/bỏ chọn/reset, hình đổi sáng. |
| S450 | 5 | 6 phiếu vô danh, trắng không tính mẫu số; khóa kết quả khi đủ, toàn trắng không chia 0; hai thanh Pen thật 120/40 hoặc 80/80. |
| S464 | 1 | Quả 3 lạng, đến ít nhất 8 dừng: 3 quả/9 lạng/vượt 1; bấm tiếp không cộng. |
| S465 | 1 | Ba mốc 420/450/480 phút, trừ tổng chuẩn bị và đi 40 phút; 380/410/440. |
| S476 | 2 | 40–47, đảo số bằng hàng chục và đơn vị; 40→4, 41→14, 44→44, 47→74. So cả ba quan hệ. |
| S477 | 2 | Vé quét một lần, 30 phút tính từ quét; quét lại không gia hạn, đúng hạn hết hiệu lực, chưa quét không đi. |
| S478 | 2 | Hai cặp thời gian 4/6 và 7/5; chọn thời gian nhỏ hơn, giữ hai người thắng, lần thứ ba không sinh kết quả. |

### Nghiệm thu cuối — 25/12, 08:08 ICT

- **50/50 bài Đợt 4A**, 10 cuối **144 điều kiện VM**. Hồi quy **350/350 bài, 4.893 điều kiện, 398 lỗi chủ đích lộ**; weak/repeated/quiet/failed rỗng, kiểm vat-the đạt. 340 mã dữ liệu trước không thay đổi, toàn bộ 340 frames cũ bằng JSON chính xác. Đủ ba SB3 cho mỗi bài, không đổi các sản phẩm khác.
- **36 ca tương tác/đối chứng +10 lỗi chủ đích** mới trên Scratch GUI thực: S436 3, S437 3, S438 3, S449 5, S450 5, S464 3, S465 3, S476 4, S477 4, S478 3. Dùng các lượt cuối (S436/S449 GUI2, S437/S438/S450 final-three, S464/S465/S476 rebuild, S477/S478 tail); không tính ca giữa chừng hoặc lỗi runner khi phiên trước sửa chưa tải bản mới. S450 kiểm chính xác thanh 120+40 và 80+80, không có thanh trước đủ lượt/toàn trắng/reset. Tổng 4A **197 ca GUI đúng/đối chứng +50 lỗi chủ đích**, theo năm checkpoint.
- **3 cảnh mẫu trống dựng độc lập Scratch Blocks/Blockly thực** S464 (3), S465 (3), S476 (4): 10/10 ca, không nhập tệp lời giải. Học sinh có thể dựng theo các bước và biến ghi trên phiếu; recipe tách khỏi bộ sinh.
- **1.400 trang A4**: 400 nền + 400 đợt 2 + 400 đợt 3 + 200 đợt 4; 80 PDF Chromium sáng/tối, HS/GV. Sau khi tinh chỉnh 437/438/450, kiểm lại toàn 280 trang nhóm 9/10 (16 PDF) với bản cuối; đọc toàn 10 phiếu HS/GV mới, không undefined, lỗi/gợi ý đầy đủ. ZIP, bộ lọc, không tràn trang. Ảnh sân khấu kiểm sau chỉnh; hình tạm mới chưa được M duyệt.
- Log thực: /tmp/d4a-cp5-full-exact.log, /tmp/d4a-cp5-print-final.log, /tmp/d4a-cp5-print-exact.log, /tmp/d4a-cp5-gui2.log, /tmp/d4a-cp5-final-three.log, /tmp/d4a-cp5-rebuild.log, /tmp/d4a-cp5-tail.log. Chưa thử WebKitGTK, Windows phòng Tin/in thật. Không âm thanh mới. Đủ gate kỹ thuật để phát hành 350 theo quyền thầy; kiểm SHA chính xác, Pages sống trước báo phát hành.
