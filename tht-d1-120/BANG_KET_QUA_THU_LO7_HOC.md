# BẢNG KẾT QUẢ THỬ NGHIỆM SCRATCH 3 VM — LÔ 7: 50 ĐỀ HỌC TƯƠNG TÁC

- **Phạm vi:** Chạy thực thi đồ thị khối `.sb3` đáp án của đủ **50/50 đề** Lô 7 qua Scratch 3 VM (`scripts/test_d1_120_runtime.py`).
- **Kết quả:** **50/50 ĐẠT (PASS 100%)** — kiểm đủ luồng bình thường, ca biên / rẽ nhánh đối chứng và khởi động lại sạch.

| Mã đề | Mức độ | Cấu trúc | Cơ chế | Ca thử chính 1 | Ca thử biên / đối chứng | Ca thử nhánh / ngoại lệ | Hoàn tất & đặt lại |
|---|---|---|---|---|---|---|---|
| `D1-120-E101` | Dễ | Kiểu TP Đà Nẵng | `L7_E_FRAC_UNIT_COMPARE` | 1/2 > 1/4 (mẫu nhỏ lớn hơn) | 1/5 < 1/4 | Đủ cả 2 chiều > và < | Phân số + reset |
| `D1-120-E102` | Dễ | Kiểu phường Thanh Khê | `L7_E_CLOCK_ADD_MINUTES` | 7:45 + 15p -> 8:00 (nhớ 1h) | 8:00 - 15p -> 7:45 (mượn 1h) | Cộng tiếp về đúng 9:00 | Đồng hồ 2 chiều + reset |
| `D1-120-E103` | Dễ | Kiểu TP Đà Nẵng | `L7_E_COMPASS_8_TURN` | Quay +180° chốt hướng Nam | Quay +90° sang Tây hoàn thành | Hỗ trợ quay trái [2] mod 360 | La bàn + reset |
| `D1-120-E104` | Dễ | Kiểu phường Thanh Khê | `L7_E_EVEN_ODD_SUM_RULE` | 2+4=6 -> Chẵn | 3+4=7 -> Lẻ | Chứng minh đủ 2 quy luật | Chẵn lẻ + reset |
| `D1-120-E105` | Dễ | Kiểu TP Đà Nẵng | `L7_E_TONE_MARK_CLASSIFY` | Chọn sai nhóm báo Sai thanh | 'ba', 'bà' nhóm 1; 'bá' nhóm 2 | Dọn sạch 3 thẻ thanh điệu | Thanh điệu + reset |
| `D1-120-E106` | Dễ | Kiểu phường Thanh Khê | `L7_E_PLACE_VALUE_BUILD` | 2 Trăm + 3 Chục + 1 ĐV = 231 | Mỗi hàng xoay vòng 0..9 | Chạm đúng 231 hoàn thành | Hàng số + reset |
| `D1-120-E107` | Dễ | Kiểu TP Đà Nẵng | `L7_E_MAP_SCALE_DISTANCE` | Đổi 3 cm × tỉ lệ 1:200 = 600 cm | Cập nhật tức thì khi đổi tỉ lệ | Chạm đúng 600 cm hoàn thành | Tỉ lệ + reset |
| `D1-120-E108` | Dễ | Kiểu phường Thanh Khê | `L7_E_LEAP_YEAR_CHECK` | 2024 mod 4==0 -> 366 ngày | 2025 mod 4==1 -> 365 ngày | Kiểm chứng đủ cả 2 loại năm | Năm nhuận + reset |
| `D1-120-E109` | Dễ | Kiểu TP Đà Nẵng | `L7_E_TRIANGLE_PERIMETER_TYPE` | (4,4,5) -> Tam giác cân | (5,5,5) -> Tam giác đều | Phân biệt đủ Đều/Cân/Thường | Tam giác + reset |
| `D1-120-E110` | Dễ | Kiểu phường Thanh Khê | `L7_E_UNIT_CONVERT_KM_M` | 1000m bị đánh giá Thiếu | 6×250m tự cuốn 1000m -> +1km thành 2km 500m | [G] xác nhận Vừa đúng 2500m | Đổi đơn vị + reset |
| `D1-120-E111` | Dễ | Kiểu TP Đà Nẵng | `L7_E_WORD_CLASS_SORT` | [H] gợi ý trừ Lượt gợi ý (2->1) | Chặn xếp nhầm từ loại | 'chạy','bàn','đẹp','mèo' sạch 4 thẻ | Từ loại + reset |
| `D1-120-E112` | Dễ | Kiểu phường Thanh Khê | `L7_E_MULTIPLES_OF_3_AND_5` | 15 -> ưu tiên Bội chung 15 | 9 -> Bội 3 | Đủ cả Bội 15 và Bội 3 | Bội số + reset |
| `D1-120-E113` | Dễ | Kiểu TP Đà Nẵng | `L7_E_HALF_DOUBLE_MACHINE` | 4 -> 8 -> 16 (nhân đôi) | 16 / 2 = 8 -> Hoàn thành | Chặn chia đôi số lẻ | Nhân/chia đôi + reset |
| `D1-120-E114` | Dễ | Kiểu phường Thanh Khê | `L7_E_SYMMETRY_AXIS_COUNT` | Hình vuông: 4 trục đúng | Chữ nhật: 2 trục đúng | Đổi hình xoay vòng 3 loại | Đối xứng + reset |
| `D1-120-E115` | Dễ | Kiểu TP Đà Nẵng | `L7_E_DIV_REMAINDER_GROUP` | 14 chia 3 = 4 dư 2 | 14 chia 2 = 7 dư 0 (chia hết) | Đủ cả 2 ca có dư & chia hết | Chia dư + reset |
| `D1-120-E116` | Dễ | Kiểu phường Thanh Khê | `L7_E_SEASON_MONTH_MATCH` | T2->Xuân, T5->Hạ (chống trùng) | T11->Đông đủ 3 mùa | Xóa DS sạch khi đặt lại | 4 mùa + reset |
| `D1-120-E117` | Dễ | Kiểu TP Đà Nẵng | `L7_E_STEP_CODE_TRACE` | Nạp [+10,+10,+10,-5] | Vòng lặp [G] tính đúng 25 | Xóa DS Lệnh khi đặt lại | Vòng lặp lệnh + reset |
| `D1-120-M101` | Trung bình | Kiểu phường Thanh Khê | `L7_M_FRAC_REDUCE_GCD` | 12/18 chia 2 -> 6/9 | Chặn chia 2 khi mẫu 9 lẻ | 6/9 chia 3 -> 2/3 tối giản | Rút gọn + reset |
| `D1-120-M102` | Trung bình | Kiểu TP Đà Nẵng | `L7_M_FRAC_ADD_SAME_DENOM` | Chặn cộng khi Mẫu 2 ≠ 3 | Quy đồng về 3/6 và 2/6 | Cộng [G] ra Tử tổng = 5 | Quy đồng + reset |
| `D1-120-M103` | Trung bình | Kiểu phường Thanh Khê | `L7_M_CLOCK_ELAPSED_TIME` | 10:05-8:20=105p (nhập 100 sai) | +15p thành 10:20 -> 120p đúng | Tính qua mốc mượn 60p chuẩn | Thời lượng + reset |
| `D1-120-M104` | Trung bình | Kiểu TP Đà Nẵng | `L7_M_PRIME_SIEVE_TEST` | 7 có đúng 2 ước -> Nguyên tố | 9 có 3 ước -> Hợp số | Vòng lặp repeat(N) chạy chuẩn | Nguyên tố + reset |
| `D1-120-M105` | Trung bình | Kiểu phường Thanh Khê | `L7_M_ROMAN_NUMERAL_ADD` | Chặn viết 4 chữ I liên tiếp | Ghép 'XVII' = 17 hoàn thành | Cập nhật đồng bộ chuỗi & số | La Mã + reset |
| `D1-120-M106` | Trung bình | Kiểu TP Đà Nẵng | `L7_M_AREA_PERIMETER_OPT` | 1×7=7 -> 2×6=12 -> 3×5=15 | 4×4=16 đạt diện tích cực đại | Dài + Rộng luôn bảo toàn = 8 | Cực đại + reset |
| `D1-120-M107` | Trung bình | Kiểu phường Thanh Khê | `L7_M_COORDINATE_QUADRANT` | (+1,+1)->I; (-1,+1)->II | (-1,-1)->III đủ 3 góc phần tư | Chống trùng trong DS Góc đã thăm | Tọa độ + reset |
| `D1-120-M108` | Trung bình | Kiểu TP Đà Nẵng | `L7_M_BINARY_4BIT_BUILD` | 1011 = 11 -> chuyển mục tiêu 13 | 1101 = 13 -> Hoàn thành | 4 bit trọng số 8-4-2-1 | Nhị phân + reset |
| `D1-120-M109` | Trung bình | Kiểu phường Thanh Khê | `L7_M_WORD_CHAIN_RULE` | Chặn nối sai chữ cái đầu | AN -> NAM -> MAI -> IN chuẩn | Ghi đủ 4 từ vào DS Chuỗi từ | Nối từ + reset |
| `D1-120-M110` | Trung bình | Kiểu TP Đà Nẵng | `L7_M_BALANCE_EQUATION_X` | Chặn chia 2 trước khi trừ 3 | Trừ 3 còn 2X=8 -> Chia 2 ra X=4 | Đảm bảo thứ tự giải phương trình | Phương trình + reset |
| `D1-120-M111` | Trung bình | Kiểu phường Thanh Khê | `L7_M_SPEED_TIME_DIST` | Ngược gió -2 km/h: 6×3 chỉ còn 12 km | Tăng V=8 -> (8-2)×3 = 18 km đạt chuẩn | Kiểm đồng thời Ngược gió, S>=18 & T<=3 | Chuyển động + reset |
| `D1-120-M112` | Trung bình | Kiểu TP Đà Nẵng | `L7_M_CAESAR_SHIFT_DECODE` | K=1 -> (1, 0) bấm [G] báo Thử sai=1 | K=3 -> (9, 8) cuốn âm chuẩn cả 2 số | Hỗ trợ xoay khóa 2 chiều [1]/[2] | Mật mã 2 số + reset |
| `D1-120-M113` | Trung bình | Kiểu phường Thanh Khê | `L7_M_PERCENT_DISCOUNT_CALC` | Giảm 10% của 200k = 180k | Giảm 25% của 200k = 150k | Đúng 2 mức hoàn thành | Phần trăm + reset |
| `D1-120-M114` | Trung bình | Kiểu TP Đà Nẵng | `L7_M_CALENDAR_DAY_OF_WEEK` | T2 + 6 ngày = 8 (Chủ Nhật) | T2 + 10 ngày = Thứ 5 | Phép toán mod 7 chuẩn lịch | Lịch tuần + reset |
| `D1-120-M115` | Trung bình | Kiểu phường Thanh Khê | `L7_M_SEQUENCE_FIBONACCI` | Khởi đầu [1, 1] | 4 bước tạo [1,1,2,3,5,8] | Cộng động 2 phần tử cuối DS | Fibonacci + reset |
| `D1-120-M116` | Trung bình | Kiểu TP Đà Nẵng | `L7_M_SET_INTERSECTION_VENN` | Toán & Bơi không thuộc giao | Vẽ & Nhạc thuộc cả A và B | DS Giao A∩B = ['Vẽ','Nhạc'] | Biểu đồ Ven + reset |
| `D1-120-M117` | Trung bình | Kiểu phường Thanh Khê | `L7_M_ANGLE_TRIANGLE_SUM` | 30°-60°-90° -> Tam giác vuông | 60°-60°-60° -> Tam giác đều | Giữ bất biến tổng 3 góc = 180° | 3 góc + reset |
| `D1-120-H101` | Nâng cao | Kiểu TP Đà Nẵng | `L7_H_ADAPTIVE_QUIZ_ENGINE` | 2 đúng liên tiếp thăng C1->C2 | Trả lời sai tự hạ cấp C2->C1 | Chinh phục C3 (18) hoàn thành | Thích nghi + reset |
| `D1-120-H102` | Nâng cao | Kiểu phường Thanh Khê | `L7_H_GCD_EUCLID_STEPS` | Đảo (18,48) tự hoán đổi thành (48,18) | (48,18)->(18,12)->(12,6)->(6,0) | Dừng tại B=0 trả ƯCLN = 6 | Ơ-clit + reset |
| `D1-120-H103` | Nâng cao | Kiểu TP Đà Nẵng | `L7_H_BINARY_SEARCH_GUESS` | Chặn đoán ngoài khoảng [1..16] | Thu hẹp [9..16]->[9..11]->[11..11] | Tìm đúng 11 trong đúng 4 lượt | Nhị phân + reset |
| `D1-120-H104` | Nâng cao | Kiểu phường Thanh Khê | `L7_H_WATER_JUG_4L_PUZZLE` | (5,0)->(2,3)->(2,0)->(0,2) | (5,2)->rót 1L sang 3L còn (4,3) | Đong chính xác 4L trong 6 bước | Đong nước + reset |
| `D1-120-H105` | Nâng cao | Kiểu TP Đà Nẵng | `L7_H_STACK_BRACKET_CHECK` | ')(' bắt lỗi đóng sớm (<0) | '(()' báo thiếu ngoặc đóng | '(())' Độ sâu=0 -> Hợp lệ | Ngoặc + reset |
| `D1-120-H106` | Nâng cao | Kiểu phường Thanh Khê | `L7_H_SORT_BUBBLE_PASS_4` | Hoán đổi cặp kề khi trái > phải | 5 lần đổi đưa [4,2,3,1]->[1,2,3,4] | Không đổi khi cặp đã tăng dần | Nổi bọt + reset |
| `D1-120-H107` | Nâng cao | Kiểu TP Đà Nẵng | `L7_H_COIN_CHANGE_GREEDY` | Chặn 75k (>60k) | 47k trần 1×20k -> 1×20+2×10+1×5+2×1 | 28k -> 5 tờ hoàn thành | Đổi tiền có trần + reset |
| `D1-120-H108` | Nâng cao | Kiểu phường Thanh Khê | `L7_H_TURTLE_LOOP_POLYGON` | 3×90°=270° -> Hở hình | 3×120°=360° & 4×90°=360° chuẩn | Vòng lặp repeat(N) cộng dồn góc | Đa giác + reset |
| `D1-120-H109` | Nâng cao | Kiểu TP Đà Nẵng | `L7_H_FRAC_COMPARE_CROSS` | 1/3 = 2/6 (6=6) | 2/3 > 2/6 (12>6) | 2/3 < 5/6 (12<15) đủ 3 dấu | Tích chéo + reset |
| `D1-120-H110` | Nâng cao | Kiểu phường Thanh Khê | `L7_H_PROGRAM_ROBOT_QUEUE` | 1->3(bẫy)->5 bị hủy & xóa DS | 2->4->5 nhảy qua bẫy 3 thành công | Thực thi trọn bộ lệnh repeat(len) | Lập trình Cua + reset |
| `D1-120-H111` | Nâng cao | Kiểu TP Đà Nẵng | `L7_H_DEC_TO_BIN_CONVERT` | Chặn nhập 40 (>31) | 13 -> ghép ngược chuẩn '1101' | Đếm chính xác 3 bit 1 & reset | Chia 2 + reset |
| `D1-120-H112` | Nâng cao | Kiểu phường Thanh Khê | `L7_H_MAGIC_SQUARE_2X2_SUM` | (1,1,1) đạt 0/4 ràng buộc | (B=5,C=4,D=3) đạt đủ 4/4 tổng | 4 số 2,5,4,3 thỏa cả hàng & cột | Bảng 2×2 + reset |
| `D1-120-H113` | Nâng cao | Kiểu TP Đà Nẵng | `L7_H_SPELLING_RULE_NG_NGH` | Sai luật i/e/ê tăng lỗi & về 0 chuỗi | nghê, nga, nghi, ngô chuẩn 4/4 | Xóa sạch DS Vần thử hoàn thành | Chính tả + reset |
| `D1-120-H114` | Nâng cao | Kiểu phường Thanh Khê | `L7_H_LOGIC_TRUTH_TABLE_GATE` | (0,0,1)->0; (0,0,0)->1 | (1,1,1)->1 đủ bảng chân trị | Chống trùng dòng trong DS bảng | Cổng logic + reset |
| `D1-120-H115` | Nâng cao | Kiểu TP Đà Nẵng | `L7_H_PATH_COST_DP_TRIANGLE` | Nhánh tham lam 2+5+4 = 11 | Nhánh nhìn xa 2+3+9 = 14 (Cực đại!) | 2 kết quả đối chứng tham lam vs tối ưu | Tam giác số + reset |
| `D1-120-H116` | Nâng cao | Kiểu phường Thanh Khê | `L7_H_BASE_CLOCK_ALARM_WRAP` | Cuốn qua 24:00 tăng Ngày +1 | Trừ 30p lùi giờ không âm | Đạt đúng Ngày 1 · 00:20 | 24h cuốn + reset |
