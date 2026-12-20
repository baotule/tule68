# BẢNG KẾT QUẢ THỬ NGHIỆM THỰC THI LÔ 3 — 47 ĐỀ DỮ LIỆU & RA QUYẾT ĐỊNH

- **Tổng hợp Lô 3:** **47/47 ĐẠT (100%)** (cộng 3 đề mẫu cùng dòng = **50/50 ĐẠT** cho toàn dòng `Dữ liệu & ra quyết định`).
- **Phương pháp:** Giải nén trực tiếp từng tệp `D1-120-XXX_DapAn.sb3` từ `tht-d1-120/goi-giao-vien/`, nạp `project.json` và thực thi đồ thị khối Scratch 3 qua `scripts/test_d1_120_runtime.py`, kiểm đủ luồng bình thường, ca biên / rẽ nhánh và khởi động lại sạch.

| Mã đề | Mức độ | Cấu trúc | Nhóm luật | Luồng chính | Ca biên / Rẽ nhánh 1 | Ngoại lệ / Rẽ nhánh 2 | Hoàn thành & Khởi động lại | Kết quả |
|---|---|---|---|---|---|---|---|---|
| `D1-120-E038` | Dễ | Kiểu TP Đà Nẵng | `L3_E_RUNNING_MAX` | 6->9 cập nhật Cao nhất=9 | Nạp 7 (<9) giữ nguyên 9 | Đủ 3 lượt chốt Max | Max=9 + reset sạch | **ĐẠT** |
| `D1-120-E039` | Dễ | Kiểu phường Thanh Khê | `L3_E_RUNNING_MIN` | 18->12 cập nhật Rẻ nhất=12 | Nạp 15 (>12) giữ nguyên 12 | Đủ 3 mẫu chốt Min | Min=12 + reset sạch | **ĐẠT** |
| `D1-120-E040` | Dễ | Kiểu TP Đà Nẵng | `L3_E_RUNNING_AVG` | TB=7 < 8 -> Chưa đạt | TB=8.2 >= 8 -> Đạt | Dưới 3 mẫu không chốt sớm | 2 nhánh + reset sạch | **ĐẠT** |
| `D1-120-E041` | Dễ | Kiểu phường Thanh Khê | `L3_E_RANGE_SPREAD` | Max=31, Min=22 -> Biên độ=9 | Giá trị giữa 26 không đổi Max/Min | Cập nhật cả 2 cực trị | Biên độ 9 + reset | **ĐẠT** |
| `D1-120-E042` | Dễ | Kiểu TP Đà Nẵng | `L3_E_TALLY_WINNER` | 1-1-0 báo Hòa phiếu | 1-2-0 công bố Vàng thắng | Phân biệt rõ thắng & hòa | 2 nhánh + reset sạch | **ĐẠT** |
| `D1-120-E043` | Dễ | Kiểu phường Thanh Khê | `L3_E_THRESHOLD_ALERT` | 60dB đúng biên không báo | 65dB & 75dB vượt ngưỡng | Chạm 2 lần bật Cảnh báo ồn | Biên 60 + reset sạch | **ĐẠT** |
| `D1-120-E044` | Dễ | Kiểu TP Đà Nẵng | `L3_E_DISCOUNT_TIER` | 40k < 50k -> giảm 0 | 55k >= 50k -> tự giảm 10k còn 45k | G chốt hóa đơn dương | Đạt 45k + reset | **ĐẠT** |
| `D1-120-E045` | Dễ | Kiểu phường Thanh Khê | `L3_E_STOCK_REORDER` | 7 > 5 chưa bật cảnh báo | 4 <= 5 bật Cần nhập=CÓ | N nhập +10 tắt về KHÔNG | Tồn 14 + reset sạch | **ĐẠT** |
| `D1-120-E046` | Dễ | Kiểu TP Đà Nẵng | `L3_E_UNIQUE_REG` | Thêm 3 mã duy nhất OK | HS01 lần 2 bị chặn trùng | Không ghi trùng vào danh sách | 3 mã + reset sạch | **ĐẠT** |
| `D1-120-E047` | Dễ | Kiểu phường Thanh Khê | `L3_E_ATTENDANCE_PASS` | 3/4 = 75% -> Chưa đạt | Đúng biên 4/5 = 80% -> Đạt | Chống chia 0 khi rỗng | 2 nhánh + reset | **ĐẠT** |
| `D1-120-E048` | Dễ | Kiểu TP Đà Nẵng | `L3_E_LATE_FINE_GRACE` | Đúng biên 7 ngày -> 0k | 10 ngày -> (10-7)*2 = 6k | Ân hạn <=7 không tính phí | 2 mốc + reset sạch | **ĐẠT** |
| `D1-120-E049` | Dễ | Kiểu phường Thanh Khê | `L3_E_SAVINGS_BONUS` | Ngày 1-2 chỉ +5k/ngày | Ngày 3 & 6 tự thưởng +3k (mod 3) | Tổng 6 ngày = 36k | 36k + reset sạch | **ĐẠT** |
| `D1-120-E050` | Dễ | Kiểu TP Đà Nẵng | `L3_E_PASS_FAIL_SPLIT` | Điểm 8 & biên 5 vào Đạt | Điểm 4 & 3 vào Cần ôn | Tách chính xác 2 danh sách | 4 bài + reset sạch | **ĐẠT** |
| `D1-120-E051` | Dễ | Kiểu phường Thanh Khê | `L3_E_FAIR_SHARE_REM` | 17 chia 4 -> mỗi bạn 4 dư 1 | 20 chia 4 -> mỗi bạn 5 dư 0 | Dùng floor & mod đồng thời | 2 ca + reset sạch | **ĐẠT** |
| `D1-120-E052` | Dễ | Kiểu TP Đà Nẵng | `L3_E_CAP_CLAMP_SCORE` | +3 chạm trần kẹp đúng 10 | -4 chạm sàn kẹp đúng 0 | Không âm và không > 10 | Đủ 2 biên + reset | **ĐẠT** |
| `D1-120-M037` | Trung bình | Kiểu phường Thanh Khê | `L3_M_SPIKE_DETECT` | +15 < 20 bình thường | Đúng biên +20 báo tăng vọt | +25 tăng vọt lần 2 -> Hoàn thành | 2 cảnh báo + reset | **ĐẠT** |
| `D1-120-M038` | Trung bình | Kiểu TP Đà Nẵng | `L3_M_QUORUM_MAJORITY` | 3-0 (<5 phiếu) -> Thiếu túc số | 3-3 (>=5) -> Không thông qua | 4-3 -> Thông qua | 3 nhánh + reset | **ĐẠT** |
| `D1-120-M039` | Trung bình | Kiểu phường Thanh Khê | `L3_M_PROGRESSIVE_BILL` | Biên 50kWh -> 100k (bậc 1) | 60kWh -> 130k (bậc 2, cảnh báo >120k) | Tổng 230k >= 200k Hoàn thành | 2 bậc + reset | **ĐẠT** |
| `D1-120-M040` | Trung bình | Kiểu TP Đà Nẵng | `L3_M_OUTLIER_FILTER` | Biên 20 & 30 vào Sạch (Tổng 75) | 35 (>30) tách sang Ngoại lai | Ngoại lai không cộng Tổng sạch | 3 sạch + reset | **ĐẠT** |
| `D1-120-M041` | Trung bình | Kiểu phường Thanh Khê | `L3_M_WEIGHTED_SCORE` | 22đ >= 20 nhưng V=1 (<2) -> liệt | V=2 -> 23đ Xuất sắc | Tính đúng trọng số 3*H+2*K+V | 2 nhánh + reset | **ĐẠT** |
| `D1-120-M042` | Trung bình | Kiểu TP Đà Nẵng | `L3_M_TREND_3RISING` | Tăng 2 ngày rồi tụt -> reset=0 | 3 ngày tăng liên tiếp -> Hoàn thành | So sánh động với Ngày trước | Xu hướng + reset | **ĐẠT** |
| `D1-120-M043` | Trung bình | Kiểu phường Thanh Khê | `L3_M_MOVING_SUM2` | Ngày 1 giữ 0, ngày 2 = 35 | Ngày 3 trượt = 25+15 = 40 | Đọc đúng len và len-1 | 3 ngày + reset | **ĐẠT** |
| `D1-120-M044` | Trung bình | Kiểu TP Đà Nẵng | `L3_M_TOP2_LEADERBOARD` | 9 vượt 7 đẩy 7 xuống Nhì | 8 vượt 7 cập nhật Nhì=8 | 6 < 8 không đổi bảng | Nhất 9, Nhì 8 + reset | **ĐẠT** |
| `D1-120-M045` | Trung bình | Kiểu phường Thanh Khê | `L3_M_MEDIAN_OF_3` | (12,5,9) -> Trung vị 9 | (12,11,9) -> Trung vị 11 | Tính bằng (A+B+C)-Max-Min | 2 bộ + reset | **ĐẠT** |
| `D1-120-M046` | Trung bình | Kiểu TP Đà Nẵng | `L3_M_PARCEL_MATRIX` | <=4kg Nội=15k, Ngoại=25k | >4kg Nội=25k, Ngoại=40k | Đủ cả 4 ô ma trận 2x2 | 4 ô + reset sạch | **ĐẠT** |
| `D1-120-M047` | Trung bình | Kiểu phường Thanh Khê | `L3_M_NUTRITION_3WAY` | Đủ 3 nhóm & 540 <= 600 đạt | Đủ 3 nhóm nhưng 720 > 600 bị chặn | Thiếu 1 nhóm chất báo lỗi | 2 nhánh + reset | **ĐẠT** |
| `D1-120-M048` | Trung bình | Kiểu TP Đà Nẵng | `L3_M_LEND_RETURN_CAP` | Chặn mượn trùng tựa Toán | Chặn vượt trần 2/2 cuốn | Trả [X] mở suất mượn Khoa | 2 lượt trả + reset | **ĐẠT** |
| `D1-120-M049` | Trung bình | Kiểu phường Thanh Khê | `L3_M_BUDGET_REFUND_SWAP` | Áo+Mũ (32>30) bị chặn | [U] hoàn trả 18k về đủ 30k | Đổi sang Mũ+2 Tất = 30k đạt | Hoàn trả + reset | **ĐẠT** |
| `D1-120-M050` | Trung bình | Kiểu TP Đà Nẵng | `L3_M_RISK_MATRIX_2D` | 2x1=2 -> An toàn | 2x2=4 -> Cảnh giác | 3x2=6 -> Tạm hoãn | Đủ 3 cấp + reset | **ĐẠT** |
| `D1-120-M051` | Trung bình | Kiểu phường Thanh Khê | `L3_M_PROPORTIONAL_SPLIT` | Tỷ lệ 2:1 -> A=66, B=34 | Bảo toàn đúng tổng 66+34=100 | Không thất thoát khi chia lẻ | Tỷ lệ 2:1 + reset | **ĐẠT** |
| `D1-120-M052` | Trung bình | Kiểu TP Đà Nẵng | `L3_M_WATER_3INDEX` | Thiếu chỉ số -> Không đạt | Đúng biên 7, 6, 6 -> An toàn | pH ngoài [6..8] bị loại | 3 chỉ số + reset | **ĐẠT** |
| `D1-120-H037` | Nâng cao | Kiểu phường Thanh Khê | `L3_H_SLIDING_AVG3` | [6,9,12] -> TB3 = 9 | Thêm 15 tự đẩy 6 -> [9,12,15] | TB trượt mới = 12 | Cửa sổ 3 + reset | **ĐẠT** |
| `D1-120-H038` | Nâng cao | Kiểu TP Đà Nẵng | `L3_H_ABC_INVENTORY` | 10x12=120 -> Nhóm A | 5x10=50 -> Nhóm B | 3x10=30 -> Nhóm C | 3 nhóm + reset sạch | **ĐẠT** |
| `D1-120-H039` | Nâng cao | Kiểu phường Thanh Khê | `L3_H_KNAPSACK_VALUE` | A+B (11>10) bị chặn quỹ | Chỉ chọn A (trị 9<15) chưa tối ưu | B+C (chi 10, trị 15) đạt chuẩn | Knapsack + reset | **ĐẠT** |
| `D1-120-H040` | Nâng cao | Kiểu TP Đà Nẵng | `L3_H_ELIGIBILITY_TREE` | Điểm 8, HĐ 1 -> Chưa đạt | HĐ 2 -> Khuyến khích; Điểm 9 -> Toàn phần | HK=0 loại ngay dù Điểm=9 | Đủ 4 nhánh + reset | **ĐẠT** |
| `D1-120-H041` | Nâng cao | Kiểu phường Thanh Khê | `L3_H_LIST_STATS_LOOP` | Tổng = 32, TB = 8 | Đếm chính xác 3 điểm >= 8 | Quét đủ 4 phần tử bằng repeat | Thống kê + reset | **ĐẠT** |
| `D1-120-H042` | Nâng cao | Kiểu TP Đà Nẵng | `L3_H_DEDUP_CLEANER` | Giữ đúng ['A','B','C'] | Loại chính xác 2 bản trùng | Bảo toàn thứ tự xuất hiện đầu | Lọc trùng + reset | **ĐẠT** |
| `D1-120-H043` | Nâng cao | Kiểu phường Thanh Khê | `L3_H_SEAT_BOOKING_GRID` | Chặn đặt trùng A1 | Hủy [X] trả ghế giảm về 25% | Đủ 3/4 (75%) chốt Hoàn thành | Đặt/hủy + reset | **ĐẠT** |
| `D1-120-H044` | Nâng cao | Kiểu TP Đà Nẵng | `L3_H_ANOMALY_RATIO` | Biên 30 (==150% của 20) giữ sạch | 40 (>150% TB) tách sang Bất thường | Bất thường không làm lệch TB sạch | Phát hiện + reset | **ĐẠT** |
| `D1-120-H045` | Nâng cao | Kiểu phường Thanh Khê | `L3_H_TIER_COMMISSION` | 20 -> 2 (bậc 1: 10%) | 40 -> 6 (bậc 2: 2+20%*20) | 60 -> 11 (bậc 3, Cờ=1, Tổng 19) | Đủ 3 bậc + reset | **ĐẠT** |
| `D1-120-H046` | Nâng cao | Kiểu TP Đà Nẵng | `L3_H_CONSENSUS_VOTE3` | 7,8,10 lệch 3 > 2 -> Hội ý | 8,8,10 lệch 2 <= 2 -> Đồng thuận | Độ lệch dùng abs 3 cặp | 2 nhánh + reset | **ĐẠT** |
| `D1-120-H047` | Nâng cao | Kiểu phường Thanh Khê | `L3_H_BUDGET_ALERT_80` | 50k Xanh -> 80k Cảnh báo Vàng | 80+30 (>100k) bị chặn | 80+20 (=100k) chuyển Đỏ | Đủ 3 ngưỡng + reset | **ĐẠT** |
| `D1-120-H048` | Nâng cao | Kiểu TP Đà Nẵng | `L3_H_QUEUE_WAIT_EST` | 4 khách tự chia 3 Quầy 1 / 1 Quầy 2 | Dựa theo phút chờ (2p vs 5p) | Khác chia đều 2-2 của M009 | Tối ưu chờ + reset | **ĐẠT** |
| `D1-120-H049` | Nâng cao | Kiểu phường Thanh Khê | `L3_H_GRADE_HISTOGRAM` | Phân 5 điểm -> 1 Giỏi, 3 Khá, 1 Đạt | Tìm đúng Mốt = Khá | Biên 8->Giỏi, 6->Khá, <6->Đạt | Phổ điểm + reset | **ĐẠT** |
| `D1-120-H050` | Nâng cao | Kiểu TP Đà Nẵng | `L3_H_LOAN_REPAY_SIM` | Trả kỳ [T] (-6 nợ, +7 tổng) | Trả sớm [E] tiết kiệm phí (26 vs 28) | Dừng sạch khi Dư nợ == 0 | Hết nợ + reset | **ĐẠT** |
| `D1-120-H051` | Nâng cao | Kiểu phường Thanh Khê | `L3_H_MULTI_FILTER_SEARCH` | (<=25, >=4) lọc ra ['Toán Vui'] | (<=35, >=4) lọc ra 2 tựa sách | Quét 3 danh sách song song | 2 bộ lọc + reset | **ĐẠT** |
| `D1-120-H052` | Nâng cao | Kiểu TP Đà Nẵng | `L3_H_RESERVOIR_ALLOC3` | Nguồn 15 -> 5/6/4 (thiếu 2) | Nguồn 9 -> 5/4/0 (thiếu 6) | Đúng thứ tự ưu tiên 3 kênh | 2 kịch bản + reset | **ĐẠT** |
