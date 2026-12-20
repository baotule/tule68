# BẢNG KẾT QUẢ THỬ NGHIỆM THỰC THI LÔ 5 — 47 ĐỀ TRUYỆN TƯƠNG TÁC

- **Tổng hợp Lô 5:** **47/47 ĐẠT (100%)** (cộng 3 đề mẫu cùng dòng = **50/50 ĐẠT** cho toàn dòng `Truyện tương tác`).
- **Phương pháp:** Giải nén trực tiếp từng tệp `D1-120-XXX_DapAn.sb3` từ `tht-d1-120/goi-giao-vien/`, nạp `project.json` và thực thi đồ thị khối Scratch 3 qua `scripts/test_d1_120_runtime.py`, kiểm đủ luồng bình thường, ca biên / rẽ nhánh và khởi động lại sạch.

| Mã đề | Mức độ | Cấu trúc | Nhóm luật | Luồng chính | Ca biên / Rẽ nhánh 1 | Ngoại lệ / Rẽ nhánh 2 | Hoàn thành & Khởi động lại | Kết quả |
|---|---|---|---|---|---|---|---|---|
| `D1-120-E069` | Dễ | Kiểu TP Đà Nẵng | `L5_E_CARRY_ITEM_GATE` | Chọn Kéo + G -> Rước đèn rực rỡ | Chọn Nến + G -> Phố cổ ấm áp | Cùng nút G nhưng khác lựa chọn đầu | 2 kết thúc + reset | **ĐẠT** |
| `D1-120-E070` | Dễ | Kiểu phường Thanh Khê | `L5_E_TRUST_ALLY_PATH` | Lắng nghe (Tin cậy=3) -> Kho báu | Vội vàng (Tin cậy=0) -> Đường vòng | Phân nhánh tại ngưỡng Tin cậy >=3 | 2 kết thúc + reset | **ĐẠT** |
| `D1-120-E071` | Dễ | Kiểu TP Đà Nẵng | `L5_E_CLUE_LIST_SOLVE` | 1 manh mối (chống trùng) -> Cần tìm thêm | Đủ 2 manh mối -> Phá án chính xác | Xóa sạch DS khi reset | 2 kết thúc + reset | **ĐẠT** |
| `D1-120-E072` | Dễ | Kiểu phường Thanh Khê | `L5_E_PASSWORD_RIDDLE` | Đọc gợi ý + HAN -> Phòng sao | Không đọc + HAN -> Tự giải | Nhập sai -> Sảnh đọc | 3 kết thúc + reset | **ĐẠT** |
| `D1-120-E073` | Dễ | Kiểu TP Đà Nẵng | `L5_E_WEATHER_BRANCH` | Quên áo phao -> Nhắc mặc | Quang + áo phao -> Cầu Rồng | Gió mạnh + áo phao -> Làng gốm | 3 kết thúc + reset | **ĐẠT** |
| `D1-120-E074` | Dễ | Kiểu phường Thanh Khê | `L5_E_LANTERN_ENERGY` | Còn pin + có ảnh -> Bộ ảnh | Đi thẳng -> Về sớm an toàn | Hết pin (0) -> Đội dẫn đường | 3 kết thúc + reset | **ĐẠT** |
| `D1-120-E075` | Dễ | Kiểu TP Đà Nẵng | `L5_E_BARTER_TRADE` | Giữ Vỏ ốc -> Vòng tay | Đổi bậc 1 -> Thuyền giấy | Đổi bậc 2 -> Thả diều | 3 kết thúc + reset | **ĐẠT** |
| `D1-120-E076` | Dễ | Kiểu phường Thanh Khê | `L5_E_COMPANION_SKILL` | Khỉ+Leo dốc / Rùa+Bia cổ -> Hợp sức | Lệch sở trường -> Vượt khó | Kiểm 2 cặp khớp chéo | 2 kết thúc + reset | **ĐẠT** |
| `D1-120-E077` | Dễ | Kiểu TP Đà Nẵng | `L5_E_POLITE_DIALOGUE` | 2 lễ phép -> Quà nghệ nhân | 1 lễ phép -> Xưởng đá | 0 lễ phép -> Bảng tin | 3 kết thúc + reset | **ĐẠT** |
| `D1-120-E078` | Dễ | Kiểu phường Thanh Khê | `L5_E_TIME_WINDOW_EVENT` | Đúng 21h -> Xem phun nước | 22h (>21h) -> Dạo cầu đèn | Điểm vui cộng dồn chính xác | 2 kết thúc + reset | **ĐẠT** |
| `D1-120-E079` | Dễ | Kiểu TP Đà Nẵng | `L5_E_MAP_STEP_FORK` | Trái->Phải -> Suối Mơ | Phải->Phải -> Đồi Gió | Phải->Trái -> Trạm kiểm lâm | 3 kết thúc + reset | **ĐẠT** |
| `D1-120-E080` | Dễ | Kiểu phường Thanh Khê | `L5_E_TURTLE_NEST_HELP` | Chưa làm -> Hoãn | Xong 1 việc -> Cần hỗ trợ | Xong cả 2 -> Rùa về biển | 3 kết thúc + reset | **ĐẠT** |
| `D1-120-E081` | Dễ | Kiểu TP Đà Nẵng | `L5_E_GIFT_FOR_ELDER` | 1 món -> Thiếu quà | Trà+Trà -> Hộp đồng bộ | Trà+Khăn -> Đêm trà ấm áp | 3 kết thúc + reset | **ĐẠT** |
| `D1-120-E082` | Dễ | Kiểu phường Thanh Khê | `L5_E_BRIDGE_WEIGHT_STORY` | Mang đủ 2 món -> Cầu rung | Gửi bớt còn 1 -> Qua an toàn | Cập nhật tải động ngay lập tức | 2 kết thúc + reset | **ĐẠT** |
| `D1-120-E083` | Dễ | Kiểu TP Đà Nẵng | `L5_E_STORY_MOOD_COLOR` | Vàng + Xanh -> Sắc màu cân bằng | Vàng + Vàng -> Cảm xúc riêng | Tự chốt đúng ở trang 2 | 2 kết thúc + reset | **ĐẠT** |
| `D1-120-E084` | Dễ | Kiểu phường Thanh Khê | `L5_E_RESCUE_KITE_TREE` | Không công cụ -> Nhờ thầy | Chỉ gió nhẹ -> Gió thổi xuống | Có Sào tre ưu tiên 1 -> Nguyên vẹn | 3 kết thúc + reset | **ĐẠT** |
| `D1-120-M069` | Trung bình | Kiểu TP Đà Nẵng | `L5_M_INVENTORY_2KEYS` | 2 Chìa -> Mở hòm báu vật | Nhặt món 3 đẩy FIFO -> Mật thư | Thiếu chìa -> Hòm vẫn khóa | 3 kết thúc + reset | **ĐẠT** |
| `D1-120-M070` | Trung bình | Kiểu phường Thanh Khê | `L5_M_FACTION_BALANCE` | Họp chung (6/6) -> Đoàn kết | Thiên vị (9/3) -> Rút lui | Chưa đạt (5/5) -> Hoãn | 3 kết thúc + reset | **ĐẠT** |
| `D1-120-M071` | Trung bình | Kiểu TP Đà Nẵng | `L5_M_CHAPTER_LOCK_3` | Chặn G khi chưa tới C3 | C1 Gió -> C2 -> C3 Cầu quay | C1 Sóng -> C2 -> C3 Sóng biển | 2 kết thúc + reset | **ĐẠT** |
| `D1-120-M072` | Trung bình | Kiểu phường Thanh Khê | `L5_M_COIN_SHOP_STORY` | Đèn+Bản đồ (còn 1 xu chặn Bánh) | Đèn+Bánh -> Trung thu đủ đầy | Không mua -> Tiết kiệm | 3 kết thúc + reset | **ĐẠT** |
| `D1-120-M073` | Trung bình | Kiểu TP Đà Nẵng | `L5_M_DETECTIVE_SUSPECT` | Chưa soi giày -> Đoán mò | Soi giày + SAN BONG -> Đúng chỗ | Sai địa điểm -> Nhầm phòng | 3 kết thúc + reset | **ĐẠT** |
| `D1-120-M074` | Trung bình | Kiểu phường Thanh Khê | `L5_M_REPUTATION_RUMOR` | Chia sẻ vội >=10 -> Hiểu lầm | Chưa đủ Sự thật>=6 chặn đăng | 2 lần xác minh + đăng -> Giải oan | 2 kết thúc + reset | **ĐẠT** |
| `D1-120-M075` | Trung bình | Kiểu TP Đà Nẵng | `L5_M_BOAT_TIDE_CHAPTER` | Mực 1 < Tải 2 -> Mắc cạn | Mực 2 == Tải 2 -> Đẩy thuyền | Mực 2 > Tải 1 -> Ra khơi | 3 kết thúc + reset | **ĐẠT** |
| `D1-120-M076` | Trung bình | Kiểu phường Thanh Khê | `L5_M_MEMORY_NOTE_CODE` | Thiếu mảnh -> Thiếu | ND5 -> Mật mã đảo chữ | DN5 -> Mở kho sử | 3 kết thúc + reset | **ĐẠT** |
| `D1-120-M077` | Trung bình | Kiểu TP Đà Nẵng | `L5_M_STAMINA_CAMPING` | Leo nhanh 2 lần -> Hết sức | Nghỉ + Leo đều (Quà>=2) -> Thám hiểm xanh | Ít quà -> Đến đỉnh an toàn | 3 kết thúc + reset | **ĐẠT** |
| `D1-120-M078` | Trung bình | Kiểu phường Thanh Khê | `L5_M_INSTRUMENT_DUET` | Lệch nhịp -> Tập lại | Cùng nhịp Nhẹ -> Hát ru | Cùng nhịp Vừa -> Hòa tấu vang dội | 3 kết thúc + reset | **ĐẠT** |
| `D1-120-M079` | Trung bình | Kiểu TP Đà Nẵng | `L5_M_GARDEN_STORY_SEEDS` | Không gieo -> Cỏ xanh | Gieo quên tưới -> Cây còi cọc | Gieo M1 + Tưới M2 -> Thu hoạch vàng | 3 kết thúc + reset | **ĐẠT** |
| `D1-120-M080` | Trung bình | Kiểu phường Thanh Khê | `L5_M_SECRET_DOOR_WEIGHTS` | Lệch (2 vs 0) -> Nghiêng | 6==6 chưa xoay ấn -> Còn chốt | 6==6 + Ấn=1 -> Mở cửa | 3 kết thúc + reset | **ĐẠT** |
| `D1-120-M081` | Trung bình | Kiểu TP Đà Nẵng | `L5_M_POSTCARD_DELIVERY` | Chưa thấy số nhà -> Bưu cục | Tìm nhanh còn giờ -> Đúng hẹn | Tìm hết giờ -> Giao muộn | 3 kết thúc + reset | **ĐẠT** |
| `D1-120-M082` | Trung bình | Kiểu phường Thanh Khê | `L5_M_LANTERN_COLOR_WISH` | Đỏ + Đỏ -> Đôi đèn đồng màu | Đỏ + Vàng -> Dòng sông đa sắc | Xoay 3 màu Đỏ/Vàng/Xanh | 2 kết thúc + reset | **ĐẠT** |
| `D1-120-M083` | Trung bình | Kiểu TP Đà Nẵng | `L5_M_MUSEUM_GUIDE_QUIZ` | Đọc 1 phòng + CHAM -> Ngắn gọn | Đọc >=2 phòng + CHAM -> Xuất sắc | Trả lời sai -> Nhờ cô phụ trách | 3 kết thúc + reset | **ĐẠT** |
| `D1-120-H068` | Nâng cao | Kiểu phường Thanh Khê | `L5_H_TIME_LOOP_LIBRARY` | Vào cửa không bí mật -> Lạc | Lấy bí mật + tua [L] giữ ký ức | Vòng 2 mở ngay -> Phá vòng lặp | Vòng lặp + reset | **ĐẠT** |
| `D1-120-H069` | Nâng cao | Kiểu TP Đà Nẵng | `L5_H_MORAL_DILEMMA_3END` | Tham làm cả 3 -> Kẹt mưa lớn | Cờ + Thuốc -> Cứu trợ nhân ái | Thuyền + Cờ -> Bảo toàn thuyền | 3 kết thúc + reset | **ĐẠT** |
| `D1-120-H070` | Nâng cao | Kiểu phường Thanh Khê | `L5_H_CRAFT_COMBO_STORY` | Gắn chuông 8g > 5g -> Không bay | Tháo chuông [X] về 5g -> Giải Nhất | 3 lõi -> Giải KK; thiếu lõi -> Chưa xong | 4 kết thúc + reset | **ĐẠT** |
| `D1-120-H071` | Nâng cao | Kiểu TP Đà Nẵng | `L5_H_MULTI_CHAR_RELAY` | Chặn sai vai & sai thứ tự | Chỉ mở cổng -> Chờ Bình | An mở cổng -> đổi Bình đặt ván -> Hội ngộ | 3 kết thúc + reset | **ĐẠT** |
| `D1-120-H072` | Nâng cao | Kiểu phường Thanh Khê | `L5_H_HIDDEN_CLUE_DEDUCTION` | Chưa kính lúp -> Chưa thấy lỗi | Soi lỗi + nhập DAY -> Lệch nhịp | Soi lỗi + nhập PIN -> Chuông chuẩn | 3 kết thúc + reset | **ĐẠT** |
| `D1-120-H073` | Nâng cao | Kiểu TP Đà Nẵng | `L5_H_RESOURCE_CARAVAN` | Phát 2x3 bến -> Cứu trợ trọn vẹn | Phát 1x3 bến -> Dư gạo mang về | Đổi gạo lấy NL (+2) đúng luật | 2 kết thúc + reset | **ĐẠT** |
| `D1-120-H074` | Nâng cao | Kiểu phường Thanh Khê | `L5_H_REPUTATION_MATRIX` | Bảo lưu cả 2 huy hiệu -> Song kiếm | Riêng HH Tranh / Nhạc -> Quà riêng | Không huy hiệu -> Hẹn dịp sau | 4 kết thúc + reset | **ĐẠT** |
| `D1-120-H075` | Nâng cao | Kiểu TP Đà Nẵng | `L5_H_ECHO_CAVE_SEQUENCE` | Undo [U] + Đồ-Mi-Đồ -> Mở kho báu | Sai lần 1 tự xóa DS cho thử lại | Sai 2 lần -> Hang vang đóng cửa | Undo + 2 lỗi + reset | **ĐẠT** |
| `D1-120-H076` | Nâng cao | Kiểu phường Thanh Khê | `L5_H_FESTIVAL_SCHEDULE_CONFLICT` | 18h+19h -> Trọn 2 hoạt động | Nhạc nước 18-20h -> Rực rỡ | Trùng khung 19h -> Xung đột | 3 kết thúc + reset | **ĐẠT** |
| `D1-120-H077` | Nâng cao | Kiểu TP Đà Nẵng | `L5_H_TRUST_BETRAYAL_LOCK` | Giữ hứa -> Tình bạn bền chặt | Mở trước không xin lỗi -> Mất tin | Mở trước + xin lỗi -> Tha thứ | 3 kết thúc + reset | **ĐẠT** |
| `D1-120-H078` | Nâng cao | Kiểu phường Thanh Khê | `L5_H_RIVER_CROSSING_PUZZLE` | Bỏ Cừu & Cải riêng -> Sự cố | Chở Cừu -> về không -> chở Cải | Cả 3 sang bờ 1 an toàn | 2 kết thúc + reset | **ĐẠT** |
| `D1-120-H079` | Nâng cao | Kiểu TP Đà Nẵng | `L5_H_TRANSLATE_CIPHER_STORY` | Chặn dịch khi thiếu Từ điển | Dịch đủ T1('B')+T2('C') + nhập BC | Sai tọa độ -> Lệch hải đồ | 2 kết thúc + reset | **ĐẠT** |
| `D1-120-H080` | Nâng cao | Kiểu phường Thanh Khê | `L5_H_TEAM_MORALE_CONCERT` | Tập quá sức (TT<=0) -> Hoãn | Đủ LT>=4, TT>=3, Quỹ=50 -> Rực rỡ | Chưa mời khán giả -> Quy mô nhỏ | 3 kết thúc + reset | **ĐẠT** |
| `D1-120-H081` | Nâng cao | Kiểu TP Đà Nẵng | `L5_H_WEATHER_GEAR_EXPEDITION` | Thiếu La bàn bị lạc ở 200m | Thiếu Áo ấm dừng trạm sưởi | Đủ La bàn + Áo ấm -> Đỉnh Bàn Cờ | 2 kết thúc + lạc + reset | **ĐẠT** |
| `D1-120-H082` | Nâng cao | Kiểu phường Thanh Khê | `L5_H_MYSTERY_ROOM_3SWITCH` | Đảo A&B rồi C (2 bước) -> Mở vòm | Quá 4 bước -> Hết giờ quan sát | 3 công tắc liên kết chéo chuẩn | 2 kết thúc + reset | **ĐẠT** |
| `D1-120-H083` | Nâng cao | Kiểu TP Đà Nẵng | `L5_H_BRANCHING_CHRONICLE` | Thiếu tư liệu chặn xuất bản | Đan lưới+Vẽ / Mắm+Ghi âm -> 2 sách riêng | Đủ cả 3 mục -> Bộ Bách khoa Sông Hàn | 4 kết thúc + reset | **ĐẠT** |
