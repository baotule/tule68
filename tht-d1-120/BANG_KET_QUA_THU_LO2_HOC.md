# BẢNG KẾT QUẢ THỬ NGHIỆM THỰC THI LÔ 2 — 47 ĐỀ HỌC TƯƠNG TÁC

- **Tổng hợp Lô 2:** **47/47 ĐẠT (100%)** (cộng 3 đề mẫu cùng dòng = **50/50 ĐẠT** cho toàn dòng `Học tương tác`).
- **Phương pháp:** Giải nén trực tiếp từng tệp `D1-120-XXX_DapAn.sb3` từ `tht-d1-120/goi-giao-vien/`, nạp `project.json` và thực thi đồ thị khối Scratch 3 qua `scripts/test_d1_120_runtime.py`, kiểm đủ luồng bình thường, ca biên / rẽ nhánh và khởi động lại sạch.

| Mã đề | Mức độ | Cấu trúc | Nhóm luật | Luồng chính | Ca biên / Rẽ nhánh 1 | Ngoại lệ / Rẽ nhánh 2 | Hoàn thành & Khởi động lại | Kết quả |
|---|---|---|---|---|---|---|---|---|
| `D1-120-E022` | Dễ | Kiểu phường Thanh Khê | `L2_E_SUM_TARGET` | Ghép 3+3+2+2=10 đạt | Vượt 12>10 cảnh báo & C xóa về 0 | Bấm G khi chưa đủ 10 không tăng | Đủ 2 câu + reset sạch | **ĐẠT** |
| `D1-120-E023` | Dễ | Kiểu TP Đà Nẵng | `L2_E_MUL_VERIFY` | 3x4=12 & 4x5=20 đúng | Nhập sai 10 tăng Câu sai | Đổi thừa số 1/2 xoay vòng | Đủ 2 câu + reset sạch | **ĐẠT** |
| `D1-120-E024` | Dễ | Kiểu phường Thanh Khê | `L2_E_DIV_MOD_CLASS` | 3 & 6 chia hết (phím 1) | 4 & 5 có dư (phím 2) | Chọn sai giữ nguyên số đang xét | Đủ 4 số + reset sạch | **ĐẠT** |
| `D1-120-E025` | Dễ | Kiểu TP Đà Nẵng | `L2_E_COMPARE_SIGN` | Đủ 3 dấu <, =, > đúng | Chọn sai dấu không chuyển câu | Cập nhật 3 cặp số nối tiếp | 3/3 câu + reset sạch | **ĐẠT** |
| `D1-120-E026` | Dễ | Kiểu phường Thanh Khê | `L2_E_EVEN_ODD_SUM` | 2+2=4 & 1+1=2 tổng chẵn đạt | 1+2=3 tổng lẻ bị chặn | Chặn tổng 0+0 (phải >0) | Đủ 2 cặp + reset sạch | **ĐẠT** |
| `D1-120-E027` | Dễ | Kiểu TP Đà Nẵng | `L2_E_PERIMETER_RECT` | (6+4)x2=20 & (8+4)x2=24 | Nhập 18 sai không tăng Đạt | Tự nâng Chiều dài câu sau | Đủ 2 câu + reset sạch | **ĐẠT** |
| `D1-120-E028` | Dễ | Kiểu phường Thanh Khê | `L2_E_AREA_RECT` | 5x4=20 & 6x4=24 đúng | Rộng không được >= Dài | Đáp án sai tăng Sai | Đủ 2 câu + reset sạch | **ĐẠT** |
| `D1-120-E029` | Dễ | Kiểu TP Đà Nẵng | `L2_E_ANGLE_CLASS` | 60° Nhọn, 90° Vuông, 105° Tù | 60° bấm Vuông báo lỗi | Chặn biên góc [15..165] | Đủ 3 góc + reset sạch | **ĐẠT** |
| `D1-120-E030` | Dễ | Kiểu phường Thanh Khê | `L2_E_CLOCK_ADD_MIN` | 8h10+20+15+15=9h00 | Chạm 60p tự đổi +1 giờ, 0p | Cộng lệch không về 9h00 chưa xong | Đạt 9h00 + reset sạch | **ĐẠT** |
| `D1-120-E031` | Dễ | Kiểu TP Đà Nẵng | `L2_E_UNIT_M_CM` | 2m35cm=235cm & 3m35cm=335cm | Nhập sai 200 tăng Sai | Đổi đơn vị x100+cm chính xác | Đủ 2 câu + reset sạch | **ĐẠT** |
| `D1-120-E032` | Dễ | Kiểu phường Thanh Khê | `L2_E_PLACE_VALUE` | Ghép 2-4-5 = 245 đạt | 000 bấm G báo lỗi ghép | Quay vòng 9->0 từng hàng | Đạt 245 + reset sạch | **ĐẠT** |
| `D1-120-E033` | Dễ | Kiểu TP Đà Nẵng | `L2_E_DOUBLE_HALF` | 4->8->16 rồi 16->8->4 | Số lẻ 5 bấm /2 bị chặn | Chặng 1 xong tự đổi đích 4 | Đủ 2 chặng + reset sạch | **ĐẠT** |
| `D1-120-E034` | Dễ | Kiểu phường Thanh Khê | `L2_E_FRAC_EQUIV` | 2/4 khớp tích chéo 2x2=4 | 1/2 bị chặn vì chưa đổi phân số | Tử/Mẫu lệch báo Lỗi | Đạt chuẩn + reset sạch | **ĐẠT** |
| `D1-120-E035` | Dễ | Kiểu TP Đà Nẵng | `L2_E_VOWEL_BUILDER` | Ghép B+A & B+O đúng | A+B ngược thứ tự báo lỗi & xóa | Giới hạn khung 2 thẻ | Đủ 2 tiếng + reset sạch | **ĐẠT** |
| `D1-120-E036` | Dễ | Kiểu phường Thanh Khê | `L2_E_ROUND_TEN` | 14->10, 25->30, 38->40 | Đúng biên 25 làm tròn lên 30 | Nhập sai 20 không qua câu | 3/3 câu + reset sạch | **ĐẠT** |
| `D1-120-E037` | Dễ | Kiểu TP Đà Nẵng | `L2_E_STEP_PATTERN` | 5->8->11->14 công sai +3 | Nhập 7 sai giữ nguyên 5 | Phím 1 đổi công sai động | Đủ 3 bước + reset sạch | **ĐẠT** |
| `D1-120-M022` | Trung bình | Kiểu phường Thanh Khê | `L2_M_BINARY_BULBS` | 0101=5 và 1011=11 đạt | Bật lại công tắc tự đảo 1->0 | Tổng sai tăng Lỗi | Đủ 2 màn + reset sạch | **ĐẠT** |
| `D1-120-M023` | Trung bình | Kiểu TP Đà Nẵng | `L2_M_STREAK_LEVELUP` | 2 đúng liên tiếp nâng Bậc 2 | Sai ở Bậc 2 tự hạ về Bậc 1 | Đúng phép nhân 8x3=24 chốt | Đủ lộ trình + reset sạch | **ĐẠT** |
| `D1-120-M024` | Trung bình | Kiểu phường Thanh Khê | `L2_M_HINT_DECAY_SCORE` | Gợi ý giảm 3->2->1 giữ sàn 1 | Đúng cộng đúng Điểm câu (1 vs 3) | Sang câu mới tự khôi phục 3đ | Tổng 4đ + reset sạch | **ĐẠT** |
| `D1-120-M025` | Trung bình | Kiểu TP Đà Nẵng | `L2_M_FLASHCARD_REQUEUE` | Sai 3x4 đẩy cuối -> hỏi 5x6 | Đúng xóa khỏi cả 2 danh sách | Học lại 3x4 ở lượt 3 hoàn tất | Rỗng hàng + reset sạch | **ĐẠT** |
| `D1-120-M026` | Trung bình | Kiểu phường Thanh Khê | `L2_M_SCALE_EQUATION` | Bớt 3 hai đĩa -> X=6 | Chưa cô lập (trái=3) chặn G | Chặn không âm khi bớt quá | Nghiệm X=6 + reset sạch | **ĐẠT** |
| `D1-120-M027` | Trung bình | Kiểu TP Đà Nẵng | `L2_M_GRID_COORD_NAV` | 5 bước <= 6 chạm (3,2) đạt | 7 bước > 6 chuyển Quá bước | Chặn biên lưới [0..4] | 2 nhánh + reset sạch | **ĐẠT** |
| `D1-120-M028` | Trung bình | Kiểu phường Thanh Khê | `L2_M_COMPASS_TURNS` | F->P->F đạt (1,1) | Quay trái từ 0° xoay về 270° | Tiến đúng trục theo Hướng | Đích (1,1) + reset sạch | **ĐẠT** |
| `D1-120-M029` | Trung bình | Kiểu TP Đà Nẵng | `L2_M_VENN_DIV2_DIV3` | 6(cả 2&3), 4(2), 9(3), 5(không) | 6 bấm chỉ-2 bị báo sai | 4 miền Venn độc lập chuẩn | 4/4 miền + reset sạch | **ĐẠT** |
| `D1-120-M030` | Trung bình | Kiểu phường Thanh Khê | `L2_M_COIN_CHANGE_EXACT` | 5+5+2+1=13k (4 tờ) đạt | 13k nhưng 7 tờ > 4 bị chặn | Phím C xóa cả tiền & số tờ | Đúng biên 4 tờ + reset | **ĐẠT** |
| `D1-120-M031` | Trung bình | Kiểu TP Đà Nẵng | `L2_M_SORT3_SWAP` | Hoán đổi A↔B rồi B↔C -> 2,5,7 | Dùng biến tạm không mất giá trị | Chưa tăng dần chưa kết thúc | 2 bước chuẩn + reset | **ĐẠT** |
| `D1-120-M032` | Trung bình | Kiểu phường Thanh Khê | `L2_M_RHYTHM_MATCH` | Tùng-Cắc-Tùng-Cắc đạt | Lệch phách 2 tự xóa gõ lại | So khớp đúng chỉ số mẫu | Đủ 4 phách + reset | **ĐẠT** |
| `D1-120-M033` | Trung bình | Kiểu TP Đà Nẵng | `L2_M_FRAC_ADD_SAME_DEN` | 2/6+1/6=3/6 -> rút gọn 1/2 | Chưa rút gọn 3/6 bị chặn G | Chưa cộng tử chặn rút gọn | Tối giản 1/2 + reset | **ĐẠT** |
| `D1-120-M034` | Trung bình | Kiểu phường Thanh Khê | `L2_M_CALENDAR_WEEKDAY` | Thứ 3 + 10 ngày = Thứ 6 | Nhập sai 2 tăng Sai | Phép cộng vòng 2..8 (mod 7) | Đạt chuẩn + reset | **ĐẠT** |
| `D1-120-M035` | Trung bình | Kiểu TP Đà Nẵng | `L2_M_WORD_2STEP` | B1=17 mở khóa B2=29 | Bấm [2] trước B1 bị khóa | B2 lấy động từ kết quả B1 | 2 bước + reset sạch | **ĐẠT** |
| `D1-120-M036` | Trung bình | Kiểu phường Thanh Khê | `L2_M_PRIME_SIEVE_STEP` | 9 chia hết 3 -> Hợp số | 7 thử hết D*D>7 -> Nguyên tố | Kết luận sớm bị chặn lỗi | 2 số + reset sạch | **ĐẠT** |
| `D1-120-H021` | Nâng cao | Kiểu TP Đà Nẵng | `L2_H_EUCLID_GCD` | (18,12)->(6,12)->(6,6) | Chốt đúng UCLN = 6 | Ghi đủ nhật ký Euclid | Đạt 6 + reset sạch | **ĐẠT** |
| `D1-120-H022` | Nâng cao | Kiểu phường Thanh Khê | `L2_H_BINARY_SEARCH_GUESS` | 8->12->10->11 (4 lượt) | Thu hẹp đúng Biên trái/phải | Ghi nhật ký từng lần chia đôi | Tìm thấy 11 + reset | **ĐẠT** |
| `D1-120-H023` | Nâng cao | Kiểu TP Đà Nẵng | `L2_H_MASTERY_WEIGHTED` | Tự chọn kỹ năng điểm thấp hơn | Sai Nhân tự hạ điểm về 0 | Đạt đồng thời Cộng>=2 & Nhân>=2 | Thích ứng + reset sạch | **ĐẠT** |
| `D1-120-H024` | Nâng cao | Kiểu phường Thanh Khê | `L2_H_EXPR_PRIORITY` | 3x2=6 rồi 4+6=10 | Bấm cộng trước bị chặn lỗi | Chống nhầm (4+3)x2=14 | Đạt 10 + reset sạch | **ĐẠT** |
| `D1-120-H025` | Nâng cao | Kiểu TP Đà Nẵng | `L2_H_TWO_DICE_TARGET` | (3,4) thỏa cả tổng 7 & tích 12 | (2,5) đúng tổng nhưng sai tích -> chặn | Xoay vòng X, Y trong 1..6 | Nghiệm (3,4) + reset | **ĐẠT** |
| `D1-120-H026` | Nâng cao | Kiểu phường Thanh Khê | `L2_H_SYMMETRY_MIRROR` | Quét repeat khớp 3/3 [1,3,2] | Lệch [1,2,3] chỉ khớp 1/3 -> báo lỗi | Phím C xóa vẽ lại sạch | Đối xứng 3/3 + reset | **ĐẠT** |
| `D1-120-H027` | Nâng cao | Kiểu TP Đà Nẵng | `L2_H_TIME_OVERLAP_STUDY` | Dịch sang [10..12] hết trùng | [9..11] giao [8..10] bị chặn | Khóa trong khung [7..12] | Xếp lịch sạch + reset | **ĐẠT** |
| `D1-120-H028` | Nâng cao | Kiểu phường Thanh Khê | `L2_H_LCM_SYNC_BELLS` | BCNN(3,4)=12 bằng repeat_until | Đổi A=5 -> BCNN(5,4)=20 | Kiểm đồng thời mod A & mod B | 2 bộ chu kỳ + reset | **ĐẠT** |
| `D1-120-H029` | Nâng cao | Kiểu TP Đà Nẵng | `L2_H_BASE_CONVERT_DIV2` | 13 -> dư [1,0,1,1] (1101₂) | 4 bước chia 2 đưa N về 0 | Ghi đúng thứ tự số dư | Đạt 1101₂ + reset | **ĐẠT** |
| `D1-120-H030` | Nâng cao | Kiểu phường Thanh Khê | `L2_H_MAZE_KEY_LEARN` | 6x7=42 & 9x8=72 mở 2 cửa | Thiếu chìa khóa bị chặn ở cả 2 phòng | Chống trùng chìa trong danh sách | Qua 3 phòng + reset | **ĐẠT** |
| `D1-120-H031` | Nâng cao | Kiểu TP Đà Nẵng | `L2_H_FRAC_COMPARE_CROSS` | 2x5=10 > 3x3=9 -> dấu > | Thiếu 1 trong 2 tích bị chặn G | Phân nhánh đủ >, <, = | Hoàn tất + reset sạch | **ĐẠT** |
| `D1-120-H032` | Nâng cao | Kiểu phường Thanh Khê | `L2_H_MAGIC_SUM_ROW` | Hàng 1!=2 chặn [3] | X=4,Y=1 bằng hàng (6) nhưng Cột=5!=11 | X=7,Y=4 đạt Hàng=9 & Cột=11 | Ma phương + reset | **ĐẠT** |
| `D1-120-H033` | Nâng cao | Kiểu TP Đà Nẵng | `L2_H_SPELLING_LIVES` | Đoán đủ H,O,C thắng | Đoán trùng H hoặc sai trừ mạng -> Hết lượt | Kiểm cả 2 kết cục Thắng/Thua | 2 nhánh + reset sạch | **ĐẠT** |
| `D1-120-H034` | Nâng cao | Kiểu phường Thanh Khê | `L2_H_BUDGET_BOOKSHOP` | 1 Sách + 2 Bút = 18k (dư 2k) đạt | 13k dư 7k > 2k bị chặn chưa tối ưu | Vượt quỹ 20k bị chặn nạp | Tối ưu 18k + reset | **ĐẠT** |
| `D1-120-H035` | Nâng cao | Kiểu TP Đà Nẵng | `L2_H_TEMP_SCALE_CONV` | 25°C -> 45 -> 77°F chuẩn | Bỏ bước 1 bị chặn bước 2 | Đối chiếu ASK sai 70/đúng 77 | Đạt 77°F + reset | **ĐẠT** |
| `D1-120-H036` | Nâng cao | Kiểu phường Thanh Khê | `L2_H_PATH_MIN_TURNS` | Đi vòng (2,0)->(2,2) 4 bước đạt | Đâm ô cấm (1,1) bị chặn & không tăng bước | Khóa biên ngoài lưới 3x3 | Đích (2,2) + reset | **ĐẠT** |
