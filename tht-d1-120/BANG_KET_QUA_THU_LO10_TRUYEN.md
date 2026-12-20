# BẢNG KẾT QUẢ THỬ NGHIỆM SCRATCH 3 VM — LÔ 10: 50 ĐỀ TRUYỆN TƯƠNG TÁC

- **Phạm vi:** Chạy thực thi đồ thị khối `.sb3` đáp án của đủ **50/50 đề** Lô 10 qua Scratch 3 VM (`scripts/test_d1_120_runtime.py`).
- **Kết quả:** **50/50 ĐẠT (PASS 100%)** — kiểm đủ luồng bình thường, ca biên / rẽ nhánh đối chứng và khởi động lại sạch.

| Mã đề | Mức độ | Cấu trúc | Cơ chế | Ca thử chính 1 | Ca thử biên / đối chứng | Ca thử nhánh / ngoại lệ | Hoàn tất & đặt lại |
|---|---|---|---|---|---|---|---|
| `D1-120-E151` | Dễ | Kiểu TP Đà Nẵng | `L10_E_PIGEON_STORM_ROUTE` | Bay tay không [2]->[3] -> Thư nhòe mực | Bọc áo dầu [1]->[3] -> Thư khô nguyên vẹn | Cùng phím cuối [3] ra 2 kết cục | Áo dầu + reset |
| `D1-120-E152` | Dễ | Kiểu phường Thanh Khê | `L10_E_POTTERY_CLAY_FIRE` | Phơi trước nhào -> Nứt mộc & rạn bình | Bỏ qua phơi nắng -> Nứt do vội nung | Đủ 1->2->3 -> Bình gốm chín đẹp | Lò gốm + reset |
| `D1-120-E153` | Dễ | Kiểu TP Đà Nẵng | `L10_E_DEER_TRAIL_GUIDE` | Không đánh dấu lá -> Lạc sương | Đánh dấu lá [1] -> Về trạm an toàn | Đặt lại sạch trạng thái | Rừng sương + reset |
| `D1-120-E154` | Dễ | Kiểu phường Thanh Khê | `L10_E_PUPPET_BACKSTAGE_PROP` | Nước=3 -> Tràn thủy đình; <2 -> Cạn | Xả bớt [4] về đúng 2 + sào & trống | Khán giả vỗ tay vang (4 kết cục) | Thủy đình + reset |
| `D1-120-E155` | Dễ | Kiểu TP Đà Nẵng | `L10_E_LIGHTHOUSE_OIL_WICK` | Lau kính rồi mới cắt bấc -> Ám muội | Rót 2L từ Can 3L + cắt bấc trước lau kính | Tàu cập bến an toàn (4 kết cục) | Hải đăng + reset |
| `D1-120-E156` | Dễ | Kiểu phường Thanh Khê | `L10_E_TIME_NOTE_PARCEL` | Chưa chọn/thiếu lời nhắn -> Báo lỗi rõ | Sáo tre + Lời nhắn -> Hội sáo tre | Bản đồ + Lời nhắn -> Kho sách phố cổ | DS Hành trang + reset |
| `D1-120-E157` | Dễ | Kiểu TP Đà Nẵng | `L10_E_PIGEON_CODE_WORD` | Đọc sớm trước khi hỏi -> Từ chối | Hỏi ông lão [1] + đọc 'SÔNG HÀN' -> Mở | Đặt lại sạch trạng thái | Mật ngữ + reset |
| `D1-120-E158` | Dễ | Kiểu phường Thanh Khê | `L10_E_CLAY_GLAZE_COLOR` | Tráng men chồng lớp 2 -> Trôi hoa & chảy men | Đúng 1 lớp Ngọc + Vẽ hoa -> Giải Nhất | 3 kết thúc kỹ thuật gốm | Men gốm + reset |
| `D1-120-E159` | Dễ | Kiểu TP Đà Nẵng | `L10_E_FOREST_CAMP_FIRE` | Quên dập lửa [3] -> Bị nhắc nhở | Dọn lá + nấu + dập tắt -> Huy hiệu Xanh | 2 kết cục an toàn rừng | Cắm trại + reset |
| `D1-120-E160` | Dễ | Kiểu phường Thanh Khê | `L10_E_PUPPET_DIALOGUE_CHOICE` | Giữ riêng [2]->[3] -> Tự chèo vất vả | Chia sẻ [1]->[3] -> Cả làng tới giúp | Nhân quả 2 màn kịch rõ rệt | Thiện chí + reset |
| `D1-120-E161` | Dễ | Kiểu TP Đà Nẵng | `L10_E_STAR_CONSTELLATION_PATH` | Sao Bắc Đẩu -> Đảo Ngọc | Sao Nam Tào -> Vịnh San Hô | Khám phá đủ 2 bến đảo | Sao đêm + reset |
| `D1-120-E162` | Dễ | Kiểu phường Thanh Khê | `L10_E_CLOCK_BELL_FESTIVAL` | Chỉ 1 vòng cót -> Chuông kêu nhỏ | Đủ 2 vòng cót + lau chuông -> Ngân vang | 2 kết thúc tháp chuông | Tháp chuông + reset |
| `D1-120-E163` | Dễ | Kiểu TP Đà Nẵng | `L10_E_PIGEON_FEED_REST` | Bay thẳng không nghỉ -> Kiệt sức | Ghé Đảo 1 ăn hạt [1] -> Khỏe mạnh + quà | 2 kết cục thể lực rõ rệt | Đảo 1 + reset |
| `D1-120-E164` | Dễ | Kiểu phường Thanh Khê | `L10_E_POTTERY_MARKET_TRADE` | 10 xu chưa đủ mua men (Thiếu xu=1) | Bán bình (+10) mua men -> Bình men quý | Tặng sớm -> Bình mộc giản dị | Chợ gốm + reset |
| `D1-120-E165` | Dễ | Kiểu TP Đà Nẵng | `L10_E_DEER_BRIDGE_REPAIR` | Thiếu tre/dây -> Đi vòng men suối | Đủ 2 bó tre + dây buộc -> Qua cầu an toàn | 2 kết cục qua suối | Cầu tre + reset |
| `D1-120-E166` | Dễ | Kiểu phường Thanh Khê | `L10_E_PUPPET_RAIN_STAGE` | Chưa che lúc mưa -> Đồ bị ướt=1 | Còn mưa chưa cho diễn lại | Che trước 2 phút mưa -> Diễn trọn vẹn | Mưa rào + reset |
| `D1-120-E167` | Dễ | Kiểu TP Đà Nẵng | `L10_E_LIGHTHOUSE_FOG_HORN` | Sương dày chỉ bật đèn -> Chưa đủ | Sương dày + 2 nhịp còi -> Tránh đá ngầm | Trời quang [W] + đèn -> Cập bến | Thích ứng thời tiết |
| `D1-120-M151` | Trung bình | Kiểu phường Thanh Khê | `L10_M_PIGEON_3_ISLAND_RELAY` | Gió ngược bay thẳng -> Quay bờ | Gió ngược nghỉ Đảo 1 -> Vượt bão | Gió thuận bay thẳng -> Về đích (3 kết) | 3 đảo + reset |
| `D1-120-M152` | Trung bình | Kiểu TP Đà Nẵng | `L10_M_POTTERY_KILN_TEMP_STORY` | Nhiệt 1 -> Gốm sống | Nhiệt 3 -> Gốm cháy sém | Nhiệt 2 -> Gốm da lươn tuyệt phẩm | Canh lửa + reset |
| `D1-120-M153` | Trung bình | Kiểu phường Thanh Khê | `L10_M_RAINFOREST_CLUE_LIST` | Dính dấu nhiễu [3] -> Đi lạc hướng | Đối chiếu kiểm lâm [4] xóa nhiễu -> Giải cứu | Quản lý sức=4 + DS Manh mối | Lọc nhiễu + reset |
| `D1-120-M154` | Trung bình | Kiểu TP Đà Nẵng | `L10_M_PUPPET_3_ACT_SCRIPT` | 1-1-1 (5 điểm) -> Chưa cao trào | 1-2-1 (6 điểm) -> Đêm diễn xuất sắc | Đặt lại sạch về Hồi 1 | 3 hồi kịch + reset |
| `D1-120-M155` | Trung bình | Kiểu phường Thanh Khê | `L10_M_LIGHTHOUSE_RESCUE_BOAT` | 0 tàu -> Trễ giờ; 1 tàu -> Kịp 1 | 1h+2h = 3h -> Cứu an toàn cả hai tàu | Đủ 3 kết cục theo quỹ giờ | Cứu 2 tàu + reset |
| `D1-120-M156` | Trung bình | Kiểu TP Đà Nẵng | `L10_M_TIME_PORTAL_PARADOX` | Chỉ trồng cây -> 2026 dễ ngập | Trồng cây + đắp đê -> 2026 xanh bình yên | 3 kết cục dòng thời gian | 1990-2026 + reset |
| `D1-120-M157` | Trung bình | Kiểu phường Thanh Khê | `L10_M_PIGEON_DECOY_HAWK` | Đi thẳng -> Diều hâu chặn lối | Bay vòng mây -> Tránh được nhưng trễ | Lấy Còi gió [1] -> Giao xuất sắc | Diều hâu + reset |
| `D1-120-M158` | Trung bình | Kiểu TP Đà Nẵng | `L10_M_POTTERY_FESTIVAL_ORDER` | Có giao nhầm -> Thợ chăm chỉ | 0 lỗi giao chuẩn 3 đơn -> Nghệ nhân trẻ | Khôi phục DS 3 đơn khi reset | Đơn gốm + reset |
| `D1-120-M159` | Trung bình | Kiểu phường Thanh Khê | `L10_M_FOREST_RIVER_RAFT` | Tải 5 > Nổi 4 -> Quá tải bè chìm | Nổi 6 >= Tải 5 + dây mây -> Chở đủ Sóc & Rùa | 4 kết cục cân bằng sức nổi | Sức nổi bè + reset |
| `D1-120-M160` | Trung bình | Kiểu TP Đà Nẵng | `L10_M_PUPPET_VOICE_SYNC` | Lệch thoại 2 -> Cần tập thêm | Khớp chuẩn 1-2-1 -> Vở diễn ăn ý | Đặt lại sạch về Thoại 1 | Khớp thoại + reset |
| `D1-120-M161` | Trung bình | Kiểu phường Thanh Khê | `L10_M_STAR_COMPASS_DRIFT` | Không bù dòng chảy -> Trôi bãi đá | Chỉnh lái Tây ×2 rồi tiến -> Cảng Tiên Sa | 2 kết cục hải trình | Dòng chảy + reset |
| `D1-120-M162` | Trung bình | Kiểu TP Đà Nẵng | `L10_M_TIME_CLOCK_3_GEARS` | Lắp sai thứ tự -> Kẹt răng=1 | Đủ 3 bánh thiếu dầu -> Chạy khô cót két | Đúng DS 1->2->3 + Tra dầu [4] -> Ngân vang | DS Bánh răng + reset |
| `D1-120-M163` | Trung bình | Kiểu phường Thanh Khê | `L10_M_PIGEON_TWO_LETTERS` | Giao thư Đồi tới Cảng -> Nhầm địa chỉ | Giao chuẩn Đồi -> lấy thư Cảng -> giao Cảng | Hoàn tất 2 lá thư không lẫn | 2 thư + reset |
| `D1-120-M164` | Trung bình | Kiểu TP Đà Nẵng | `L10_M_POTTERY_CRACK_MEND` | Vá trước khi pha keo -> Chưa pha keo=1 | Pha keo [1] + vá 2 vết -> Bình tỏa sáng | Trưng bày sớm -> Còn vết nứt | Vá vàng + reset |
| `D1-120-M165` | Trung bình | Kiểu phường Thanh Khê | `L10_M_DEER_SEASONS_SHELTER` | Chỉ nhặt hạt (0 lá) -> Đông thiếu thốn | 2 ngày hạt (4) + 1 ngày lá (1) -> Ấm no | Phân bổ quỹ 3 ngày cân bằng | Mùa đông + reset |
| `D1-120-M166` | Trung bình | Kiểu TP Đà Nẵng | `L10_M_LIGHTHOUSE_MORSE_SHIP` | Mã sai xóa DS để phát lại | Dài-Ngắn-Dài -> Tàu nhận chuẩn mã | Đặt lại sạch DS Tín hiệu | Mã đèn + reset |
| `D1-120-M167` | Trung bình | Kiểu phường Thanh Khê | `L10_M_TIME_LIBRARY_BOOK_CHOICE` | Đưa sai sách cho An -> Chưa tinh tế | Sử cho An + Khoa học cho Bình -> 2/2 hài lòng | 2 kết cục phục vụ bạn đọc | Thư viện + reset |
| `D1-120-H151` | Nâng cao | Kiểu TP Đà Nẵng | `L10_H_MYSTERY_ALIBI_3_SUSPECTS` | <2 bằng chứng bị chặn Kết luận vội | Đoán nhầm A -> Người vô tội | Đủ chứng cứ + chỉ đúng C -> Phá án chuẩn | Trinh thám + reset |
| `D1-120-H152` | Nâng cao | Kiểu phường Thanh Khê | `L10_H_POTTERY_GUILD_REPUTATION` | Chạy theo làm nhanh -> Mất uy tín đóng cửa | Làm kỹ nâng UT=4 mở mượn đất (+20) | Đạt Nghệ nhân danh tiếng cả vùng | Xưởng gốm + reset |
| `D1-120-H153` | Nâng cao | Kiểu TP Đà Nẵng | `L10_H_RAINFOREST_EXPEDITION_PLAN` | Bỏ qua lọc nước C2 -> Về đích kiệt nước | Lọc nước C2 + giữ pin hang tối -> Hoàn hảo | Quản trị tài nguyên 3 chặng rừng | Thám hiểm + reset |
| `D1-120-H154` | Nâng cao | Kiểu phường Thanh Khê | `L10_H_WATER_PUPPET_GRAND_FINALE` | Quên tài trợ -> Chỉ đủ 2 đội | Tập Nhạc [1] mở tài trợ [4] (+1) -> đủ 3 đội | Đêm hội rối nước huyền thoại | Đại hội rối + reset |
| `D1-120-H155` | Nâng cao | Kiểu TP Đà Nẵng | `L10_H_LIGHTHOUSE_TYPHOON_NIGHT` | Chỉ giữ đèn 3h -> Ngập=3 quá tải | Xen kẽ Đèn-Bơm-Đèn (1-2-1) -> Trụ vững | Cân bằng 3 chỉ số suốt đêm bão | Đêm bão + reset |
| `D1-120-H156` | Nâng cao | Kiểu phường Thanh Khê | `L10_H_TIME_KEEPER_3_ERAS` | Sửa K1 sớm bị chặn Thiếu khóa=1 | Sang K2 lấy Chìa đồng -> quay lại sửa K1 | Sang K3 khôi phục trọn 3 kỷ nguyên | 3 kỷ nguyên + reset |
| `D1-120-H157` | Nâng cao | Kiểu TP Đà Nẵng | `L10_H_PIGEON_DIPLOMAT_TRUST` | Tặng cả 2 cho Làng Bắc -> Làng Nam phản đối | Chia đều Bắc & Nam (3/3) -> Xây cầu chung | 3 kết cục ngoại giao rõ rệt | Hòa giải + reset |
| `D1-120-H158` | Nâng cao | Kiểu phường Thanh Khê | `L10_H_STAR_NAVIGATION_3_PORT` | Đi tắt không bản đồ -> mất 3 lương, cạn | Mua bản đồ [1] rồi đi tắt -> dư 2 lương | So sánh 2 chiến lược hải trình | Hải trình + reset |
| `D1-120-H159` | Nâng cao | Kiểu TP Đà Nẵng | `L10_H_CLAY_MASTER_RECIPE_TEST` | (1,0,2) chẩn đoán Đất quá nhão | Chỉnh (2,1,1) -> Gốm cổ hoàn mỹ | Chẩn đoán 3 lỗi công thức khác nhau | Công thức gốm + reset |
| `D1-120-H160` | Nâng cao | Kiểu phường Thanh Khê | `L10_H_FOREST_FIRE_WATCH_TEAM` | Dập sạch Tây (0) trước khi bơm nước | Bơm nước chỉ làm Đông lan +1 (không lan Tây) | Dập sạch Đông cứu rừng xanh | Cháy rừng + reset |
| `D1-120-H161` | Nâng cao | Kiểu TP Đà Nẵng | `L10_H_PUPPET_STORY_BRANCH_TREE` | 3 Dũng cảm -> Chiến binh quả cảm | 3 Khéo léo -> Trí giả mưu lược | Pha trộn -> Văn võ song toàn (3 kết) | Cây cổ tích + reset |
| `D1-120-H162` | Nâng cao | Kiểu phường Thanh Khê | `L10_H_LIGHTHOUSE_WEATHER_LOG` | Nguy hiểm mà Mở khơi -> Gặp sóng dữ | Nguy hiểm Cấm biển -> Cứu đoàn tàu | Biển êm mà Cấm -> Báo động giả | Lệnh cảng + reset |
| `D1-120-H163` | Nâng cao | Kiểu TP Đà Nẵng | `L10_H_TIME_RIDDLE_GATE_3` | Sai 2 lần -> Cổng khép hẹn mai | Giải đúng 60 -> 24 -> 7 -> Mở Kho tri thức | Kiểm đủ cả 2 kết cục thắng & thua | 3 cổng đố + reset |
| `D1-120-H164` | Nâng cao | Kiểu phường Thanh Khê | `L10_H_PIGEON_CIPHER_DISPATCH` | Gửi trần -> Lộ tin giữa đường | Mã hóa thiếu khóa -> Đích không đọc được | Mã hóa + Khóa + Vượt vùng -> Toàn vẹn | Mật thư + reset |
| `D1-120-H165` | Nâng cao | Kiểu TP Đà Nẵng | `L10_H_DEER_ECOSYSTEM_TALE` | Mở du lịch trước cầu -> Suy giảm rừng | Xây cầu [1] rồi mở du lịch [2] -> Kiểu mẫu | 3 kết cục bảo tồn rõ rệt | Bảo tồn + reset |
| `D1-120-H166` | Nâng cao | Kiểu phường Thanh Khê | `L10_H_GRAND_FESTIVAL_TEAM_QUEST` | Không nghỉ nước mía -> Thiếu sức dựng Sân khấu | Đèn [1] + Nhạc [2] + Nước mía [3] + Sân khấu [4] | Lễ hội đèn lồng rực rỡ sông Hàn | Lễ hội đội + reset |
