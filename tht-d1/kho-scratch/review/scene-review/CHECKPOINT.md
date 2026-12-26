# Rà phối cảnh 500 bài — nhóm 1 / checkpoint S001–S020 (26/12)
Thầy Tú đã duyệt giữ nguyên nhân vật chibi; nền 2D đúng hoạt động, không cần đẹp cầu kỳ. Bản 500 gốc trên main edae7195 giữ nguyên. Đây là nhánh thử, chưa phát hành.

## Kết quả rà hình và dữ liệu
- S001: giữ nguyên nền mặt nước 2D và đường đi.
- S002: sân trường 2D với bậc thang thật, giữ tọa độ và chuông.
- S003: đồng cỏ, nhà đặt cạnh Thỏ, cùng mặt đất; đường ngang 130 và về đúng x=0.
- S004: nền sơ đồ bờ/nước, trục y=0 rõ; vị trí đầu ở bờ, giữ phép đối xứng.
- S005: hai nhân vật cùng hàng ngang, Thỏ đứng sát điểm đến thay vì bị đè.
- S006: nền sân có một dốc thật (sprite), không chồng vào hình cầu trượt ảnh.
- S007: lớp học có sàn phẳng; hai bạn đổi chỗ cùng hàng.
- S008: sơ đồ quỹ đạo r=100 đúng tâm, bỏ nền thiên thể cạnh tranh.
- S009: khe nước và hai bờ thật, cá hiển thị trước suối và nằm trong nước, không chắn dòng chân.
- S010: vùng bay mở phía trên vườn.
- S011: sân phẳng, hai chân và cờ cùng mặt đất, giữ bước 50.
- S012: đường ngang y=40, trục đối xứng x=0, hai nhân vật đúng tầng bay.
- S013: vườn nhìn phẳng, vật thể Hoa có hình hoa thật (variant riêng, không thay asset dùng chung).
- S014: vỉa hè, đường ngang, trạm/robot trên vỉa hè; giữ x, quãng đi và nút Chạy.
- S015: mặt nước kín vùng kéo, phao tròn riêng, thuyền hiển thị trước phao.
- S016: ao 2D có bờ tại đúng chỗ Ếch xuất phát, cá bơi trong nước và lá đặt trên nước.
- S017: sân nhìn từ trên, bóng tròn đúng nghĩa, vùng lăn không bị cảnh nền che; hai bạn giữ hình gốc.
- S018: sân trường 2D, hai bạn tỏa ở cùng sàn.
- S019: bản đồ đồi phẳng có lưới và đường đồng mức nhẹ, giữ nét gấp góc tọa độ.
- S020: vùng bay mở, hình minh họa dùng phản chiếu ngang cho kiểu xoay left-right của Scratch, không lộn ngược Chim; không đổi direction/logic.
Ghi chú: lớp hiển thị vật thể có thể thay đổi chỉ khi che sai nhân vật; bộ ảnh chibi gốc và kế hoạch nội dung giữ nguyên. 1 bài giữ, 19 bài chỉnh nền; không tuyên bố đã nghiệm thu đủ 50.

## Tiếp theo S021–S050
S021 vườn/hoa quỹ đạo; S022 đường có làn xe & vạch qua đường đúng tọa độ; S023 nước phẳng; S024 ao/lá; S025 sân bóng có tường/bounds; S026 ngã tư theo đúng điểm rẽ; S027 bản đồ phẳng hai đường; S028 vùng bay; S029 tam giác hoa nhìn từ trên; S030 bến tuyến đường; S031 sơ đồ mặt nước/bến; S032 ao lá trôi; S033 cung bóng/đỉnh và mặt đất; S034 bản đồ phố cấm; S035 đường tiếp sức; S036 trục tọa độ nghiêng; S037 hoa/cánh quanh tâm; S038 xe làn ngang; S039 dải nước hai bờ; S040 sóng và lá trên mặt nước; S041 sân chuyền; S042 sân trường top-down hình chữ nhật; S043 lưới tìm đường; S044 trục đối xứng; S045 vườn dạng bản đồ; S046 tuyến xe + trạm; S047 sơ đồ luồng nước; S048 ao/bến; S049 sân bóng gió và đường đất; S050 bản đồ đường đi. Đọc kịch bản và vùng thao tác của từng bài trước đổi; đây là đề xuất phân loại, không phải nghiệm thu.

## Gate S001–S020 (10:34 ICT)
- VM 20/20 đạt (S001–010, S011/014/015 và S012/013/016–020), 23 lỗi chủ đích lộ đúng.
- GUI 20/20 có tương tác thực: S001 PASS; S002 dựng độc lập Blockly, chạm đích (100,58); S003–S010 8 ca click/sensor + đối chứng; S011 dựng Blockly, thử hai lần và lỗi; S012–016, S018–020 25 ca gesture + 8 lỗi GUI; S017 2 ca vuốt đối chứng, thử hai lần, lỗi GUI. Harness round_stage không phù hợp gesture S014/S015, đã kiểm đúng bằng stage_dot2 và tất cả đạt.
- 80 trang A4 (40 sáng + 40 tối, đúng 20×2 phiếu mỗi chế độ) kiểm sau sửa renderer left-right; không thiếu mã, không vượt trang. Chưa in giấy thật/Windows.
- Đã xem khung đầu/cuối 20/20; tất cả sprite nhân vật nguồn giữ nguyên (git diff không có đường dẫn nhan-vat).
- Tiếp nhóm 1 S021–030, rồi 31–40 và 41–50. Chưa phát hành. Khi đủ 50, full regression 500, kiểm 200 A4 của nhóm 1, so diff và minh chứng, draft PR.

## Rà hình S021–S050 (26/12)
- S021: vườn phẳng, bông hoa có tâm và quỹ đạo bán kính 80 đúng tọa độ.
- S022: đường ngang, vạch sang đường thật; nút Qua đường riêng ngoài làn xe để lần bấm thứ hai không bị xe che. Xe đi hết mới bước, giữ vị trí đích.
- S023: toàn vùng nước, phao tròn chỉ cột x, cá điều chỉnh dòng trong nước.
- S024: ao, các lá dọc hàng nhảy, lá đang thao tác có tạo hình sen riêng. Ếch ở trên lá, cá trong nước.
- S025: sân phẳng hai tường tại x=±100. Sửa thứ tự sprite/names vốn gắn nhầm bóng và bạn đồng hành: người chọn hướng, bóng thật chạy và bật; bạn đón. Giữ phép đảo bước ngang, lỗi chủ đích và các kết quả tọa độ.
- S026: ngã tư nhìn từ trên, cổng trường trên hai nhánh, xe đỗ đúng cổng và không chồng vào cả ngôi nhà.
- S027: bản đồ phẳng, hai lối thật. Màu nét lấy từ VM (không vẽ minh họa khác kết quả).
- S028: bầu trời và trục giao điểm (0,0), không có mặt đất bị bay vào.
- S029: vườn phẳng, ba hoa là ba tâm thực, nét tam giác nối đúng.
- S030: đường ngang, ba bến đúng x=-65,35,135; biển chọn bến riêng khỏi đường.
- S031: vùng nước đủ khoảng kéo phao, hai bến thật và phao tròn.
- S032: ao với bờ xuất phát bên trái, lá trôi qua nước.
- S033: sơ đồ chiều cao và vạch độ cao, bóng tròn, hai bạn quan sát cùng sàn.
- S034: đường phố dạng bản đồ, các ngã vào tuyến đường vòng đúng tọa độ, dời nút rô-bốt khỏi tuyến xe.
- S035: đường tiếp sức và vùng chờ/chuyền tại x=0, cờ đi theo nhân vật thật.
- S036: lưới tọa độ, đường chéo được vẽ bởi bút thật, không phải ảnh nền tĩnh.
- S037: vườn phẳng, cánh/nhụy xoay thực; giữ tài nguyên cánh.
- S038: xe trên đường, cờ đích gần làn; rô-bốt và bậc tốc độ tách vùng điều khiển.
- S039: mặt nước và hai giới hạn động do Cá vẽ, không có bờ tĩnh sai khi kéo phao.
- S040: lá trên ao, Ếch ở bờ, hai đường nhịp mảnh không che lá.
- S041: sân chuyền có lối đổi chỗ, hai nền ngày/đêm đều cùng tọa độ.
- S042: lưới sân trường, vùng kéo góc đúng x=0..140 y=20..100; nhà nằm trong cả sân nhỏ nhất.
- S043: lưới bước 10 (phù hợp 20/30), dời/thu Đồng hồ để khỏi đè cờ.
- S044: lưới đối xứng tâm, thu các đỉnh để dễ quan sát nét; giữ điều khiển kéo.
- S045: vườn lưới đúng vùng bay; 3 bông có đúng 1/2/3 cánh, màu nhạt lên/đỏ sang phải. Thu và dời bộ hiển thị khỏi ong.
- S046: tuyến xe ngang, ba trạm đúng x và Đồng hồ ngoài làn.
- S047: sơ đồ mặt nước, giữ bảng mũi tên A/B/C là vật thể điều khiển thực.
- S048: hai bờ đúng nơi Ếch bắt đầu/kết thúc, bảng lá bán trong suốt để thấy dấu chìm.
- S049: đường mặt đất ngay dưới bóng, thẻ gió ở vùng trên và hai bạn ở cạnh sân.
- S050: bản đồ lưới, giới hạn x±180/y±100, trường ở trên cổng, đường đi/về có màu nét VM thật.
S001 giữ nguyên, S002–050 chỉnh nền. Không sửa ảnh nhân vật chibi. Không thay ngân hàng D1/A/M1, không đổi giao diện; main và bản 500 vẫn nguyên.

## Gate nhóm 1, FINAL 50/500 — 11:35 ICT
- 50/50 bài được kiểm cảnh đầu/kết quả, 1 giữ nền, 49 chỉnh. Mọi ảnh nguồn nhân vật chibi giữ nguyên. Scope chỉ kho Scratch.
- 50/50 thực GUI Scratch: 20 từ checkpoint trước; S021–050 thực tế 30/30, 96 lượt gesture theo harness D2B + các ca tương tác tốt/đối chứng riêng S024/S033/S043, 30/30 lỗi cài sẵn bị phát hiện. S022 ban đầu thất bại ca bấm lại do vạch bị xe che; đã tách nút và test lại 3/3 + lỗi chủ đích. S025 đã sửa đúng vai trò sprite; S045 đã kiểm 3 loại hoa. Không hạ tiêu chí test.
- Hồi quy bản cuối 500/500 VM, 7.477 điều kiện và 548 lỗi chủ đích; weak/repeated/quiet/failed rỗng, đối chiếu frame mở đầu 500/500, exit 0. Lần chạy trước cập nhật frame S043 giữa chừng bị lệch, bản cuối chạy lại toàn bộ đã qua.
- 200/200 trang A4 ở nhóm 1 (100 sáng, 100 tối; phiếu HS/GV), mã và phần cuối/khung chữ không thiếu, không ra lề. Đã dựng 100 cảnh đầu/cuối từ dữ liệu VM. Chưa in giấy thật/Windows.
- Checkpoint code f0e75f01dc2290154fc9263fdfaec966232d7244; tree f68ab92c39a80eccfca45825e2c459c6c69fcba6 (chỉ bổ sung báo cáo sau đó). Tiếp S051–S100; chưa phát hành.

## Rà S051–S100, nhóm 2 — 26/12
- S051: giữ nền 2D; Mầm lớn trên đồng cỏ và hai biểu tượng nắng/nước đúng vai.
- S052: cảnh ngày/đêm riêng, Cú và Đèn đứng cùng gờ.
- S053: sàn diễn phẳng, rèm lướt ngang; S054: đường đến trường dạng mặt bằng, giữ hai vị trí và lối đi.
- S055: vườn phẳng để hai nhân vật đổi sắc và hướng; S056: sàn diễn vùng Cáo/bạn sau rèm.
- S057: bản đồ hai ngả nối hai đích núi/biển; S058: cột nấc đếm ngược tại x=-145 và sàn diễn rô-bốt.
- S059: bầu trời phía trên, bãi cỏ phía dưới cho Mai nhận thư, đường Chim bay giữ nguyên; S060: vùng bốn mùa trên mặt bằng, không đè ảnh nền.
- S061: luống phẳng, hoa là vật thể nhỏ đúng nghĩa; S062: sàn đọc sách, sách được dời khỏi Cú để bấm dễ; S063: sân khấu chỉ có rèm thật che nhân vật.
- S064: mặt biển/đáy biển 2D riêng, phao tròn ở mặt nước, cá luôn trong vùng nước; S065: nền vườn và dải cát ven biển, hai nhân vật trên đất.
- S066: vùng vườn phẳng; S067: phòng đêm với ánh sáng thay đổi thật; S068: vùng sàn để hai bạn trò chuyện; S069: vùng đất nhìn từ trên, tay chạy trong mọi hướng, hoa khép/mở có hai hình tương ứng.
- S070: đồng cỏ với bầu trời mở, giữ chuyển ngày/đêm thực; S071: lớp học giản lược, mặt nạ lớn rõ; S072: giữ nền dưới biển vì toàn bộ chuyển động nằm trong nước.
- S073: ga dạng sơ đồ gồm làn xe và sân chờ, khách xuống rồi lên; S074: vùng đo độ cao/kích thước phẳng, không giả chân trời tĩnh; S075: phòng tối giản để tương tác đèn/cú.
- S076: lớp học mặt bằng; S077: luống vườn; S078: sàn đọc sách; S079: sàn hóa trang; S080: giữ nền dưới biển vì Cá và Rùa đều ở trong nước.
- S081: đường/làn xe y=-30, vùng người và hành lý phía dưới; S082: vùng bay/đồng cỏ đơn giản; S083: thư viện phẳng, bố trí vật đọc; S084: vùng lớp học để trao thư.
- S085: luống tưới nước phẳng, hoa có hai dáng; S086: vùng đọc truyện; S087: vùng đạo diễn riêng và sàn hai diễn viên; S088: giữ đáy biển vì khung hoạt động phù hợp.
- S089: sơ đồ ga với đường chờ/đích; S090: mặt bằng sân trường; S091: ba phòng có hành lang đúng đường đi Cú; S092: lớp học phẳng dành cho thẻ câu.
- S093: vùng đất và lối đi, sổ ghi chuyển xuống dưới khỏi Mầm; S094: tủ truyện giản lược, ba đối tượng lựa chọn và sách không đè nhau.
- S095: sân khấu và hai vùng điều khiển thời lượng/đồng hồ đã dời vào giữa, tránh cả bảng biến bên trái và danh sách Scratch bên phải. Không sửa logic vào vai; kiểm thời lượng thực.
- S096: giữ nền dưới biển/thủy cung phù hợp; S097: ga với làn xe y=-110, khu chờ ở trên; S098: hai lớp gần/xa trên nền phẳng; S099: rạp bóng với vùng màn phía trên, điều khiển dưới; S100: lớp học mặt bằng, nút gửi/mã/trả tách khỏi nhân vật.
Nhóm 2: 45 nền đã chỉnh; giữ 5 (S051, S072, S080, S088, S096). Cộng nhóm 1: 94 chỉnh/6 giữ trong 100 đã rà, không đổi bất kỳ ảnh nguồn chibi; các cơ chế, mã, mục tiêu, lỗi chủ đích giữ nguyên. Kho luôn có 500 bài. Chỉ sửa thư mục kho Scratch; A/M1/D1 và giao diện ngoài giữ nguyên.

### Nghiệm thu mốc 100
- Toàn nhóm S051–S100: 50/50 đã kiểm cảnh mở/kết quả thực, giữ 5 nền, sửa 45. Đã xem 100 khung qua trình dựng VM. Chỉ thay phong nền và các đối tượng/chỗ đứng cần để tương tác rõ ràng. S059/S070 có cảnh đêm trăng thật, không để mặt trời tối màu trong cảnh kể đêm.
- 50/50 thực GUI Scratch, 10 kiểm S051–060 và 40 bài S061–100; 117 lượt gesture harness (có 1 lượt S070 ban đầu) + ca độc lập và rerun. Tất cả 50 bản lỗi cài sẵn được phân biệt với bản đúng bằng tương tác thật. S059 dựng khối Blockly và thử thư đi, lời hồi âm, cờ xanh.
- S070 harness mặc định bỏ lỡ trạng thái ngắn khi bơm nhiều bước. Chạy GUI độc lập không bơm bước VM: bấm Cửa trăng, đọc [back=2,sách=1,Bận=1], bấm lần nữa trong lúc bận vẫn chỉ một lần kể; đến bình minh [1,2,0], mở lượt mới/flag; bản lỗi [2,2,0] không sáng. Pass lại sau khi đổi cảnh trăng riêng. Không thay thuật toán/hạ tiêu chí.
- S095 phát hiện đồng hồ bị danh sách Scratch che trên sân khấu thật, chuyển vào vùng giữa và thu nhỏ, tránh bảng biến/danh sách. Cả 4 gesture đạt, thứ tự vai và thời lượng thật (1.01/2/2.02s; 1.02/1.02/1.03s; 3.01/3.0/1.02s), bản lỗi bị phát hiện; rerun lần hai cũng đạt. Các trường hợp có chỉnh tĩnh S061/062/064/066/069/077/085/087/093/094/095 đã kiểm lại.
- 400/400 trang A4 (100 bài × HS/GV × sáng/tối), nhóm 1 và nhóm 2 mỗi chế độ 100 trang; mã bài/phần cuối phiếu/kích thước A4/vùng chữ kiểm bằng PDF thực. Không kiểm máy in giấy thật/Windows.
- Bản kỹ thuật chuẩn bị phát hành: code d0a1435e86f036616ea5a70a5ccaca9b9b7549bd tree dd52a3747a6728a51d30d76df11476180c730f33. Chỉ bổ sung báo cáo sau code. Giữ toàn bộ bản đã phát hành, không giảm 500 bài.
- Hồi quy final sau sửa đêm và S095: 500/500 VM, 7.477 điều kiện, 548 lỗi chủ đích, weak/repeated/quiet/failed đều rỗng, kiểm frame mở đầu đầy đủ, exit 0. Gate kỹ thuật 100/100 đạt.

## Rà S101–S150, nhóm 3 — 26/12
- S101: giữ nguyên nền 2D (hai nhân vật chức năng và biểu tượng nhịp). Không thay nhạc/tín hiệu có sẵn của dự án.
- S102: sân khấu phẳng, cột dọc cho Nốt nhạc lên cao; S103: cột minh họa sự dịch cao; S104: vùng nhịp phẳng không đồ đạc chen; S105: cột dọc; S106: vùng giữ/thả mốc; S107: hai vùng đối đáp và lối giữa.
- S108: vườn phẳng và cột dọc tăng nhịp; S109: vùng minh họa mốc độ cao, đúng y=60; S110: cột dọc đọc từ trên xuống, mốc và vị trí giữ nguyên.
- S111: khu chuông/đồng hồ/trường theo mặt bằng; S112: sàn chào và nút trống; S113: bầu trời/vườn, trục dọc Ong; S114: vùng mặt nước chứa các lá và bờ Ếch; S115: vùng quan sát tín hiệu; S116: mặt bằng đồng hồ; S117: khu thao tác nhịp.
- S118: thuyền ở nước thay vì sân ga, phao tròn đúng nghĩa, còi dời lên bến riêng tránh thuyền; S119: mặt ao y=-65 đúng đường giọt rơi, mây được dời dưới nhãn; S120: vùng chọn tín hiệu/khoảng lặng.
- S121: vùng hiển thị kích thước/cường độ; S122: hai đích mái hiên và ao ở cùng độ cao rơi, không để nhân vật trên cầu; S123: vùng tín hiệu vườn và đường Nốt di chuyển; S124: sàn nhảy và nút trống; S125: vùng thao tác câu nhịp.
- S126: bờ cho nút chuông/mã, thuyền đi một tuyến ngang trên nước; giữ thẻ Phao nhiều trạng thái (thử phao tròn một dáng không đáp ứng bộ trang phục nên đã bỏ). S127: bảng thẻ phẳng; S128: sân hai làn đúng tọa độ hai nhóm diễu hành; S129: vùng vào vườn đúng ngưỡng x>0; không vẽ thay vạch bút thật.
- S130: mặt ao, Ếch trên vùng lá, Cá trong nước, nút trạng thái ở khu riêng; S131: thẻ và vệt bút trong mặt bằng; S132: sàn điệu đôi; S133: khu đọc danh sách/phản hồi; S134: xe chạy trên làn, khu chờ riêng; S135: sơ đồ khoảng cách, các nút số/đồng hồ tách khỏi nhãn.
- S136: khu hai trống với hai nút thực; S137: hai vùng trái/phải theo đúng trục x=0; S138: giọt rơi đến mặt nước ở y=-65; S139: vùng ghép đoạn ký hiệu; S140: đường Thỏ chạy ngang đến vạch, chuông và bảng nhịp ngoài làn.
- S141: bảng thu tín hiệu phẳng và nút ghi; S142: cảng nhìn từ trên với ba làn tàu trên nước, còi và dấu ở bờ dưới; S143: khu tín hiệu và nút số/đồng hồ thu nhỏ, không chồng nhau; S144: sàn điều hành trống; S145: hai nút đổi/chọn vị trí sai được dời khỏi nhãn/viền.
- S146: ao có bờ trái cho Ếch, bờ phải cho Rô-bốt, ba lá đúng vị trí; S147: khung đo sạch không vẽ sẵn đáp án, vệt thước được dựng bởi bút thật; S148: vùng điều khiển đồng hồ; S149: sơ đồ tương quan cao độ bằng đường dóng nhẹ, không đổi các khối lập trình; S150: bản đồ nước đêm, các nút trên bờ dưới, đường hải trình vẽ bằng bút thật.
Nhóm 3: 49 chỉnh nền, 1 giữ; cộng 150 bài: 143 chỉnh, 7 giữ. Nguyên bộ nhân vật nguồn, thuật toán, tên/mã, mục tiêu, dữ liệu âm thanh/tín hiệu có sẵn; chỉ thay phong nền và vài vị trí/kích thước điều khiển tĩnh để đúng bối cảnh và thao tác. Không xuất nhạc mới.

### Gate nhóm 3, FINAL 150/500 – 26/12 13:42 ICT
- S101–150: 50/50 cảnh đầu/cuối xem kỹ (100 hình); 50/50 actual GUI. S101–110 có 10 ca GUI thật bản đúng/bản lỗi riêng; S111–150 có 124 trial của harness đạt + kiểm độc lập S140; 40/40 lỗi cài sẵn phân biệt được. S109 harness giữa hai lần flag bị chậm lấy trạng thái; kiểm riêng thực tế tại hai vị trí (-120,-80) =>40, (100,60) =>54, reset =0, cả bản lỗi cũng được phát hiện. S140 harness timing khi tải đồng thời không ổn; kiểm độc lập bằng click thật, thử nhanh đo 0,6s chọn nhịp 0,6/467, thử chậm đo 1,2s chọn 1,2/233, sai số 0; thử lượt tiếp đúng trạng thái, bản lỗi nhanh đo 0,2s lại chọn 1,2/233. S120 chạy lại khi tải thấp, đủ 3 bộ khoảng thời gian thực 0,61–0,63s, 4 trial + lỗi PASS. Không đổi test/gate để giả đạt.
- Full 500/500 VM, 7.477 điều kiện, 548 lỗi chủ đích, weak/repeated/quiet/failed rỗng, đối chiếu frame mở đầu, exit0. 200/200 trang A4 nhóm 3 (100 sáng/100 tối, đủ HS/GV, mã/đầu cuối và lề chữ/kích thước), chưa in giấy thật/Windows.
- Code candidate 92f3021fcc81a457dc9f81e235e1d8fe5f0a7fca tree 7230cb65ea8e767d6acfd1b317001427ec1c3543. 69 file chỉ trong kho Scratch, ảnh nhân vật gốc không đổi, không sửa A/M1/D1. Bản 500 live vẫn ở main f29ddf4c. Draft PR72; chưa phát hành mốc 150, theo chỉ dẫn phát hành tiếp khi đủ 200 đã nghiệm thu.

## Rà S151–S200, nhóm 4 — 26/12
- S151 giữ nguyên nền lưới 2D hợp bài vẽ góc vuông. S152–S160: giấy vẽ sạch, đường qua đường không vẽ sẵn vạch, nền chấm/toạ độ để quan sát hình; không dùng cảnh 3D có đồ vật hoặc phối cảnh mâu thuẫn với nét bút. S161–S180: giấy vẽ, bảng màu trung tính cho hình học, đường dọc/ngang có đủ vùng vẽ và xe ở trên mặt đường; lá/mái/cờ/cánh là vật thể tương tác thật. S181–S200: mặt nước, giấy sơ đồ, bảng tối S188 cho nét trắng, mặt nước biến thiên S189 do chính thuật toán xác định. S196 nền bản vẽ giao thông không có đường kẻ đáp án sẵn; S197 vùng nước tối để hai vòng gợn thật hiện rõ; S198–200 lưới hoạt động do vật thể dự án cung cấp, không lặp thêm vào nền.
- Thay 49 nền, giữ 1; cộng 200 bài đã rà: 192 nền chỉnh, 8 giữ. Giữ toàn bộ ảnh nguồn nhân vật chibi, vai trò/mã/tên/mục tiêu/cơ chế/lỗi chủ đích. Dời các nhân vật/nút tĩnh S170/176/186/193/194/195 để không chồng nhau hoặc nhãn; S193 đồng bộ tọa độ vào khối cờ ngay khi mở. Nét xem trước S151–200 lấy màu/cỡ bút thực chứ không dùng màu xanh mặc định. S196 phiếu GV từng tràn một dòng; dùng riêng bố cục in gọn giống S300, giữ toàn bộ nội dung, không đổi các phiếu khác.

### Gate mốc 200 — 26/12 14:42 ICT
- S151–200: 50/50 cảnh mở và kết quả kiểm nhìn thực (100 hình). Full 50 GUI Scratch thật: 49 harness chính PASS, S180 3 trial chính đạt rồi trial bấm nhanh bị đếm cả hai chuyến trong hook carSteps, kiểm độc lập không bơm bước thực tế PASS: góc 90 và 45, mỗi lượt đúng sáu bước 15 đơn vị, từng vị trí xe trùng đầu mút nét bút, góc không bị đổi khi bận, bấm lại giữa lượt không tạo chuyến thứ hai, reset xóa sạch và bản lỗi góc sai tạo đường không khớp. Không thay logic hoặc hạ tiêu chí. 129 trial/try thao tác chính đạt + kiểm độc lập; 10/10 bản lỗi S151–160 bằng hook nét bút thực và 40/40 bản lỗi S161–200 (39 harness + S180 riêng) phân biệt được. S152 dựng lại khối Blockly từ cảnh mẫu. S164 và S176 kiểm lại sau chỉnh vị trí, còn S170/172/186/193/194/195 chạy chính với bản cuối.
- Full VM cuối sau mọi chỉnh sửa: 500/500, 7.477 điều kiện, 548 lỗi chủ đích, weak/repeated/quiet/failed rỗng, đối chiếu khung mở và kết quả, exit 0. 400/400 A4 mốc 101–200 (100 sáng + 100 tối mỗi nhóm 50, cả HS/GV), gồm xác nhận fix S196, toàn bộ mã bài, phần cuối, khổ/lề vật lý. Chưa in trên máy in hoặc thử Windows thật.
- Code cuối b03d634b018fbd5bcea75d2afe7703682b04f93e tree 065ba2d4433c7c93c2e43688fa5e45366e451b3b; remote PR72 head 3a1fed96ad7323f8ceeb77ff44da1e50a516f0de (tree trùng local). Chỉ bổ sung báo cáo sau code. Scope 109 file trước báo cáo trong tht-d1/kho-scratch, không sửa ảnh nhan-vat, A/M1/D1. Bản hiện hành đủ 500 bài, không giảm số gói/bài. Đủ gate kỹ thuật 200, kiểm Pages thật sau merge.

## Rà S201–S250, nhóm 5 — 26/12
- S201 giữ nền quầy cam 2D vốn đúng. S202–S210 dùng bảng chia phần, thời gian, thẻ nhóm/số, bậc cộng và sơ đồ ao/lá, đường cặp số; giữ vật thể số và các bước chạy thật. S211–S220 dùng bảng phép tính, chia bánh, mặt đồng hồ, đếm cánh, quầy vé, sơ đồ đo bình và sách; không đặt nhân vật trên kệ/tường. S221–S230 dùng bảng thời gian, vườn, vé, sách, sơ đồ khoảng đều và lối tới trường. S231–S240 dùng quầy vé, sơ đồ bình/van, thẻ số, bảng chia phần, thời gian, bảng hoa, không vẽ thay đáp án. S241–S250 dùng sách, giấy vẽ ô, bảng thẻ, giỏ, vườn, sơ đồ xếp xe và bể giới hạn đúng vùng thao tác.
- 49 nền chỉnh, 1 giữ; cộng 250 bài: 241 nền chỉnh, 9 giữ. Giữ hình nhân vật nguồn, mã/tên/mục tiêu, thuật toán/lỗi chủ đích và dữ liệu âm thanh gốc. Nền phẳng giống bảng học liệu, không dùng phối cảnh 3D sai vị trí. Căn S226/S245 dưới đầu trang xem trước; S233/S241/S243 tách điều khiển khỏi bảng biến/danh sách; S243 bố trí đủ 10 ô biến quan sát thay vì tràn khỏi sân khấu. S248 sửa vị trí và kích thước Cá đặt lại: phương án dịch sang phải bị danh sách che đúng điểm bấm, trial 4 không reset; dời về vùng trống x=55, y=-125 và kiểm lại đủ 4 trial + bản lỗi, reset đúng Nước=6, Tràn=0, Phút=0, Dãy rỗng, vạch y=-13. Không chỉnh thuật toán hoặc bỏ ca kiểm.
- 50/50 bài đã kiểm cảnh mở/kết quả (100 hình), 50/50 GUI thực (125 trial gesture trên bản cuối, thêm các kiểm tra legacy/click/sensor/try, riêng S201 giỏ trống và rapid, S202 dựng lại Blockly từ cảnh mẫu), toàn bộ 50/50 bản lỗi được phân biệt qua thao tác thật. S202/S204 lỗi là lời báo sai/mất lời báo mặc dù biến số vẫn đúng; ca đối chứng quan sát cả lời báo và số, đạt. S248 lần đầu tìm thấy reset bị che, đã sửa giao diện và đủ ca đạt. S247 kiểm lượng xe đi thực.
- Final VM: 500/500, 7.477 điều kiện, 548 lỗi chủ đích, weak/repeated/quiet/failed rỗng, frame khớp và exit 0. 200/200 trang A4 nhóm 5 (100 sáng/100 tối, mã/phần cuối/khổ/lề), chưa in giấy thật hoặc chạy Windows thật.
- Code cuối local 1e5079a8fff4932e46b4e25c90832f3a799a314f, tree 3ad58dfa4333289f3efe8ca3fdd39a8c8edc0bae; remote candidate 8c8cf22690b287671adcf65e93598c837eb31dfe, tree trùng. Scope chỉ Kho Scratch, không sửa A/M1/D1, ảnh nhan-vat nguyên. Draft PR73, chưa gộp; bản đang dùng vẫn đủ 500 bài tại main 225142ab. Tiếp S251–S300 rồi nghiệm thu 100 bài mới cùng toàn kho trước mốc phát hành 300.

## Rà S251–S300, nhóm 6 — 26/12
- S251 giữ cảnh phẳng phù hợp; S252–260 dùng cảnh thư viện/đường đi, gió, tọa độ, bảng hình học để học sinh quan sát chính hành vi cảm biến. S261–270: bảng bán kính/vùng đo, mặt nước có cá dưới mặt nước, đèn không chắn đường, cáo không che nút; S271–280: nền vườn, sơ đồ giao thông, bến/trạm, không vẽ trước kết quả. S281–290: bảng điều khiển thời gian/cảm biến, nhịp đèn, cửa, lối đi; S291–300: đường qua đường, điều kiện đèn, đồng hồ, vườn hoa, cá, đường xe và vùng bút vẽ thật. 49 nền chỉnh, 1 giữ; cộng 300 bài đã rà: 290 chỉnh, 10 giữ.
- Giữ nguyên ảnh gốc nhân vật, mã/tên/mục tiêu, thuật toán, lỗi chủ đích và âm thanh gốc. Tách monitor khỏi đồng hồ S293 (gom 6 biến thấy được) và S295, tách nhân vật khỏi ổ khóa S294; chỉnh cảnh S264/268/269 đúng vùng, S261 đúng bán kính 25, không đổi thao tác và dữ liệu. Các khung xem trước cập nhật từ VM.
- Kiểm nhìn 100 khung mở/kết quả và 50/50 Scratch GUI thật; 49 harness chính đạt (S284 retry tuần tự: 4 trial, đèn tắt đúng 6/9 giây). S287 có 3 trial đầu đạt nhưng drag_path bơm bước làm kéo dài thao tác, kiểm độc lập chuột thực không bơm bước đủ 4 trial: giữ 2 nhịp 1,09s rồi thả, giữ 3 nhịp 1,79s mở, giữ ngắt 1+2 nhịp không mở, rời vùng đúng 1 nhịp 0,54s về 0 không mở; bản lỗi giữ dư 1, phát hiện được. 40/40 bản lỗi S261–300 và 10/10 S251–260 kiểm thật; S252 kiểm đúng biên hiển thị renderer (x220 ở GUI, mép phải ≥239) + trang phục Cú/lời báo, không dùng tọa độ VM cố định. S253/S260 dựng lại khối Blockly thật. S293/S295 chạy lại đầy đủ sau sửa monitor/vị trí.
- Gate cuối 300: VM toàn kho 500/500, 7.477 điều kiện, 548 lỗi chủ đích, weak/repeated/quiet/failed rỗng, exit 0. 400/400 trang A4 nhóm 201–300 (100 sáng/100 tối mỗi nhóm, cả HS/GV), tạo lại nhóm 6 sau chỉnh cuối; kiểm thêm ID SVG, hình giải mã, vùng mực và cạnh vật lý. Chưa in giấy thật hoặc chạy Windows thật. Scope chỉ Kho Scratch, không đổi A/M1/D1 hoặc ảnh nhan-vat.
- Code đã kiểm local 722a0af3009d887fc334be42ab61fd7ba54cf9cc, tree dbe94f04cc3a1a5cc544c5943acee3436c64dbb8 trùng remote candidate f07f56b07bdd556f90fcc4eaea112157137e41e3. Báo cáo này chỉ thêm tài liệu sau gate; PR73 đủ điều kiện kỹ thuật để phát hành 300 và xác minh Pages thực.

## Rà S301–S350, nhóm 7 — 26/12
- S301 giữ nền 2D phù hợp. 49 cảnh còn lại chuyển sang mặt bằng chức năng: S302–310 sân thao tác, ổ khóa, đường đua Thỏ/Rùa đúng hai làn, trục tọa độ, cửa bầu trời, bảng sao; S311–320 mặt nước, vườn, bảng số/sách và vùng thư; S321–330 vùng bóng/thanh, luống hoa, mặt biển, vùng tọa độ x=±120; S331–340 bảng thẻ, thư, mặt nước, đồ thị thực, sân ba làn y=±50/0, vùng kéo y>30; S341–350 mặt nước, kệ, bảng số, hai đường bóng đúng y=±45, bảng vẽ kế hoạch không vẽ đáp án và bờ điều khiển của thuyền. Tổng 350 đã rà: 339 chỉnh, 11 giữ. Không thay ảnh nhân vật chibi nguồn; mã/tên/mục tiêu, cơ chế, lỗi chủ đích, âm thanh gốc và UI ngoài giữ nguyên.
- Xem 100 khung mở/kết quả. Kiểm GUI thực 50/50 bản đúng và 50/50 bản lỗi chủ đích; 126 trial của harness chính, thêm các ca độc lập và rerun. S301 giữ bài cũ nhưng kiểm thao tác bỏ lỡ/đón sao; S305 dựng lại khối Blockly, kiểm thua/thắng/hòa 150/150 không ghi điểm trùng. S307, S344, S345 ban đầu gặp tranh chấp thời gian khi chạy song song; chạy tuần tự đầy đủ đều PASS, không đổi thuật toán hoặc tiêu chí. Kiểm lại cuối S321, S337, S344, S345, S348, S349, S350 sau chỉnh: điều khiển không nằm trên đường đi, bảng biến/danh sách không che nhân vật/đồng hồ, nút ở dải riêng, kệ đủ khoảng; đủ trial và đối chứng lỗi đều PASS. S343 tách góc thẻ/đồng hồ và 5 biến, test thực đúng.
- Kiểm hồi quy final sau tất cả thay đổi: 500/500 VM, 7.477 điều kiện, 548 lỗi chủ đích, weak/repeated/quiet/failed rỗng, exit 0. 200/200 A4 (100 sáng/100 tối, HS/GV), khổ A4, mã, đoạn cuối phiếu, bounding box chữ và ảnh SVG giải mã/ID duy nhất. Chưa in giấy thật hay chạy Windows thật. Scope 43 file code chỉ Kho Scratch, không sửa ảnh nhan-vat, A/M1/D1.
- Code local 94191913e10afc4f4eaf4a13e7c293ad2d6d1960 tree 5a0542f1a66344ca18ac678416727c1485cddf3f, tree remote tạo từ main 07970025a12be75543ed8c9627a2ed030d0662ea đã đối chiếu trùng tuyệt đối. Báo cáo này chỉ thêm hồ sơ sau gate. Mốc 350 là checkpoint **draft chưa phát hành**; tiếp S351–S400 rồi gate cả hai nhóm/full 500/400 trang A4 trước phát hành mốc 400.

## Rà S351–S400, nhóm 8 — 26/12
- Giữ nền phẳng hai tầng S351. Chuyển 49 nền còn lại về mặt bằng chức năng: S352–360 cửa ngày/đêm, bảng đếm, vùng thời gian, nước và dải lựa chọn, cầu sao, nhịp, đội hình ngang và trạm; S361–370 bảng bước/khóa/thẻ, vườn, bờ nước và nhánh xuống thấp, bến có đường xe riêng, vùng sáng, thang; S371–380 bờ hồ, hoa, hai hồ, thẻ màu, đường xe y=0, hai phòng, bậc thực, khóa và vùng hứng ngọc; S381–390 trời/cỏ, làn, đường đi thẳng hoặc đường vòng đúng 200/300 bước (hai đường y=-45/5), bảng đom đóm, thang, cửa quay, hang, vườn và dãy; S391–400 trạm, nước, bảng tháp, các ngã rẽ (hai lối y=±35, ngã x=-80,-30,20,70,120), kho, vườn mùa, bình, dãy, tuyến liên hoàn và bảng đèn. Không vẽ trước kết quả; giữ hình nhân vật gốc, mã/tên/mục tiêu, thuật toán, lỗi chủ đích và âm thanh gốc.
- Căn S387, S389, S390, S393, S394, S395 để hình chọn không đè nhau, không che đầu vùng cảnh; gom monitor S387/389/393/394/395/396/397/398 tránh che lối chạy, danh sách hay nút. S383 sơ đồ đường vòng khớp tọa độ glide thực; S379 mặt bằng hồ và giỏ riêng, marker nước thực vẫn chuyển theo biến. S363/371 bờ hợp vị trí Ếch; S368/384/400 nền tối phẳng để đèn và bút hiện rõ. Kiểm 100 khung đầu/kết quả và ảnh sân khấu thực.
- 50/50 GUI đúng, 50/50 lỗi chủ đích phân biệt. 153 lượt trial gesture ghi trong log (gồm rerun). Các ca khởi động GUI ban đầu lỗi vì dependency react-dom chưa nạp; đã cài đúng rồi chạy lại, không coi lỗi môi trường là PASS. S351 chạy tuần tự đủ hai ca trễ, ca cuối bấm viên thứ sáu lúc 19.203s, điểm 6 và reset; đối chứng bản lỗi chỉ có hai ngọc, không lên tầng. S352 harness thao tác nhanh chạy song song làm trăng đã nhận hợp lệ trước mốc lấy mẫu, kiểm độc lập real mouse (0.024s giữa ba lần bấm trong chuyển cảnh), bấm trăng trước sai, bấm ngày trùng không cộng, đúng ngày rồi trăng đủ hai điểm, reset. S353/357 độc lập chờ trạng thái đêm/Thẻ=0 thực, thử đáp án sai, bấm liên tiếp, đúng, reset và lỗi đạt. S379 và S384 thời điểm tương tác chạy lại đạt đủ ca; S378 dựng Blockly từ cảnh mẫu thật, 4/4 ca đúng/sai/trở tầng. S383,394,396,397,398 kiểm lại trên vị trí/nền cuối; S400 kiểm 6/1/3/0 nét đúng tọa độ và màu đội. Không sửa test hoặc cơ chế để giả đạt.
- Scope nhóm 8: 63 tệp code riêng trong Kho Scratch; 49 mapping đổi đúng S352–400, 500 catalog và toàn bộ mapping nhân vật giống cũ, 450 frame ngoài nhóm nguyên; không sửa test, ảnh nhan-vat, A/M1/D1. Nhóm 8 chỉnh 49, giữ 1; cộng đã rà 400: 388 chỉnh/12 giữ. Nhóm 7 đã PASS 50 GUI + 50 lỗi rõ ở checkpoint trên, reprint sau thay đổi nhóm 8 đạt 200 trang. Nhóm 8 final 200 A4 (100 sáng/100 tối, HS/GV), kiểm mã, phần cuối, khổ/lề chữ, hình giải mã và ID SVG; tổng 400 A4. Cả kho hồi quy cuối 500/500 VM, 7.477 điều kiện, 548 lỗi chủ đích, weak/repeated/quiet/failed rỗng, exit 0. Chưa in giấy thật hoặc chạy Windows thật.
- Code local 04dea637a08a9a86b62d943d06d92985f5517cee tree 8f0d3002202150fac12283e845498da157fcd445, remote tree tạo từ draft PR74 238a9bd4a2d6554b0a5c7da9ef368405251397e5 đã so khớp. Báo cáo này chỉ thêm tài liệu sau gate, sẵn sàng mốc phát hành 400 khi main vẫn đúng 07970025, merge đúng SHA và xác minh Pages vẫn đủ 500 bài/20 gói.

## Rà S401–S450, nhóm 9 — 26/12
- Giữ S401 nền 2D một ngày bên biển vốn phù hợp. 49 cảnh còn lại chuyển về mặt bằng chức năng: S402–410 bờ biển ngày/đêm, bảng đo nước, bản đồ và lịch phẳng, mặt sân có bóng thật, vùng ô vườn, hai vùng giấy/nhựa, thước mực nước, đường xe đúng y=-31; S411–420 chân trời đúng y=0, mặt bằng đo gang tay, mặt đồng hồ, bình nghiêng và mạch điện, vườn, bảng phân loại, bỏ phiếu và vùng thước; S421–430 mặt giờ, nước và bờ điều khiển riêng, mạch, vườn, hai vùng ghép quả, cây theo mùa, giấy đo đường cong và giờ; S431–440 hai hàng điện, sơ đồ vòng đời, vùng phân loại, bảng cột do bút vẽ thật, sân nắng, giấy ô lưới, lịch và hai bến, giá điện; S441–450 cân vật liệu, ba cột xếp hạng, vườn, mặt bằng lớp học, lịch, thủy triều, điện, đồ thị ao, bảng kế hoạch và bỏ phiếu. Không vẽ đáp án trước. Giữ nguyên toàn bộ ảnh nguồn nhân vật, mã/tên/mục tiêu, thuật toán, lỗi chủ đích, âm thanh gốc.
- Căn token/đồng hồ S434, đồng hồ/rô-bốt S445 để không sát mép hoặc biến; dời danh sách S432 xuống vùng trống, 6 monitor S443 thành hai hàng, kiểm trên phiên bản cuối không che nút/vai. S428 thử dời nhân vật thì hồi quy lượt hai phát hiện sai vị trí, trả nguyên dữ liệu, giữ giấy vẽ phẳng. S410 đường xe khớp y=-31, trạm và trường phía trên, nút phía dưới; S431 6/3 nét điện màu thực; S434 cột 3/5 cùng đường gốc; S438 hai thuyền cùng mặt nước; S450 vạch phần trăm thật 75/25. Không sửa tiêu chí hoặc cơ chế để giả đạt.
- Xem 100 khung mở/kết quả và ảnh Scratch GUI. 50/50 GUI thực đúng và 50/50 lỗi chủ đích phân biệt; 145 trial/try/twice của harness và kiểm lại, cộng 10 ca độc lập đúng/lỗi S401–410. S404 dựng lại Blockly từ cảnh mẫu, kiểm cả màu và tỷ lệ hai đoạn. S407/S410 lần đầu bộ kiểm phụ so chuỗi số với số nguyên (giá trị thực là "4"/"3"), chỉnh cách đọc kiểu số, không giảm điều kiện, chạy lại cả đúng/lỗi PASS. S432/S443 chạy đủ ca lại sau điều chỉnh monitor và đều PASS; toàn kho test.cjs lại sau chỉnh cuối đạt 500/500, 7.477 điều kiện, 548 lỗi cài sẵn, weak/repeated/quiet/failed rỗng, exit 0. 200 A4 nhóm 9 in lại final (100 sáng/100 tối, HS/GV), mã/phần cuối, khổ/lề chữ, SVG giải mã và ID duy nhất. Chưa in giấy thật hoặc thử Windows thật.
- 49 chỉnh, 1 giữ; tổng 450 bài đã rà: 437 chỉnh/13 giữ. Code local 9151d8f60eb9cbcec7b87be97ee151f2a876c0ed tree f5a3978cc42c80addf6fcfd60f670d4aef5a4a4c trùng remote tree; 62 tệp code chỉ Scratch, không sửa ảnh nhan-vat, A/M1/D1; 500 catalog và mapping nhân vật/trạng thái phụ giống gốc, frame ngoài nhóm giữ nguyên. Mốc 450 là **draft chưa phát hành**; giữ main 9c715477, tiếp S451–S500 và gate 100 bài cuối trước phát hành 500.

## Rà S451–S500, nhóm 10 — 26/12
- Giữ nguyên S451 Trạm phân loại vốn là cảnh băng chuyền 2D. 49 bài còn lại chuyển về 39 nền 2D theo hoạt động; các vùng giỏ/thẻ, hàng đợi và băng kết quả, 3 đường chạy, lịch, kệ, cổng, nước và vạch đo, đường xe đúng trục hoạt động, sân ô, bến xe và bảng số. Không vẽ đáp án vào nền. Giữ ảnh gốc nhân vật, mã/tên/mục tiêu/logic/lỗi chủ đích và âm thanh gốc. S472 tách quả khỏi khuôn mặt; S490 lưới phẳng và tách rô-bốt khỏi xe; S498 tách thẻ số/đồng hồ; S499 hạ hai biểu tượng tới bờ; S500 tách nhân vật khỏi nút và dời bảng Dãy sang phải, lời báo không che ô số. Các thay đổi dữ liệu chỉ positions/sizes/visibleLists, scope so sâu không đổi phần còn lại. 39 SVG và cache JS khớp từng byte.
- 100 ảnh khung mở/kết quả và ảnh thật Scratch GUI đã rà. 50/50 GUI đúng, 50/50 lỗi chủ đích phân biệt; 129 trial/try/twice trong log chính (chưa tính chạy lại), 10 ca độc lập đúng/lỗi S451–460. S466 dựng Blockly thật từ starter, 4 trial dựng lại PASS và bản đúng/lỗi PASS. S490, S472, S491, S498, S499, S500 chạy lại sau chỉnh; S498 lần thử phụ bị timeout lúc lấy ảnh ở tải CPU cao sau 3 trial, chạy lại đầy đủ 4 trial và lỗi PASS, không sửa tiêu chí. S500 thực chọn ô trung tâm, góc trên trái, góc dưới phải; bảng Dãy và lời báo không che số. 500/500 VM lần cuối sau thay đổi, 7.477 điều kiện, 548 lỗi chủ đích, weak/repeated/quiet/failed rỗng, exit 0.
- In lại cả 100 bài S401–500: 400 trang A4 (200 sáng/200 tối, HS/GV), đúng mã và phần cuối, SVG giải mã, ID duy nhất, khổ/lề chữ đạt. Chưa in giấy hoặc thử trên máy Windows của trường. Nhóm 10: 49 chỉnh/1 giữ; tổng đợt rà 486 chỉnh/14 giữ, đủ 500 bài. Hai nhóm 9–10 tổng 100/100 GUI đúng và 100/100 lỗi chủ đích đã kiểm.
- Tree code đã kiểm local và tạo từ đúng PR75 head bfb48b7b: febe51fb780078e59d298be03a3cc77a07eaeaea. 87 tệp chỉ Scratch; actor/catalog/alt không đổi, frame ngoài nhóm giữ nguyên. Tiếp tục gate phát hành đúng SHA khi main vẫn 9c715477, xác minh Pages và đủ 500 bài/20 gói.
