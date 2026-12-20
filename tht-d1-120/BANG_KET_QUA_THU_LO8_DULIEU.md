# BẢNG KẾT QUẢ THỬ NGHIỆM SCRATCH 3 VM — LÔ 8: 50 ĐỀ DỮ LIỆU & RA QUYẾT ĐỊNH

- **Phạm vi:** Chạy thực thi đồ thị khối `.sb3` đáp án của đủ **50/50 đề** Lô 8 qua Scratch 3 VM (`scripts/test_d1_120_runtime.py`).
- **Kết quả:** **50/50 ĐẠT (PASS 100%)** — kiểm đủ luồng bình thường, ca biên / rẽ nhánh đối chứng và khởi động lại sạch.

| Mã đề | Mức độ | Cấu trúc | Cơ chế | Ca thử chính 1 | Ca thử biên / đối chứng | Ca thử nhánh / ngoại lệ | Hoàn tất & đặt lại |
|---|---|---|---|---|---|---|---|
| `D1-120-E118` | Dễ | Kiểu TP Đà Nẵng | `L8_E_PASS_RATE_COUNT` | Mốc 5: điểm 6 -> Đạt | Đổi mốc 7: cùng điểm 6 -> Chưa đạt | Nhập 8 đủ >=3 -> Hoàn thành | Mốc đạt + reset |
| `D1-120-E119` | Dễ | Kiểu phường Thanh Khê | `L8_E_MIN_MAX_SPAN_CALC` | 2 mẫu báo Thiếu mẫu (<3) | 3 mẫu [24,32,28] -> Biên độ = 8 | [G] phân loại Biến động mạnh | Biên độ + reset |
| `D1-120-E120` | Dễ | Kiểu TP Đà Nẵng | `L8_E_MAJORITY_POLL_3WAY` | 2-1-0 chưa đủ mốc 3 & cách 2 | 3-1-0 -> Thắng: Bóng đá | Đặt lại sạch phiếu bầu | Bầu 3 môn + reset |
| `D1-120-E121` | Dễ | Kiểu phường Thanh Khê | `L8_E_BUDGET_REMAIN_ALERT` | Chặn mua quá quỹ 100k | 3 món (80k) còn 20k kích Cảnh báo | Đủ >=3 món & còn <=25k xong | Quỹ 100k + reset |
| `D1-120-E122` | Dễ | Kiểu TP Đà Nẵng | `L8_E_DUPLICATE_ID_FILTER` | 99 bị chặn Sai mã=1 | 101 lặp bị chặn Trùng mã=1 | Đủ 3 mã duy nhất hoàn thành | Lọc mã + reset |
| `D1-120-E123` | Dễ | Kiểu phường Thanh Khê | `L8_E_STOCK_REORDER_FLAG` | Chặn nhập khi cả 2 kho > 3 | Xuất Sổ xuống 2 -> mở khóa nhập +4 | Xuất đủ 6 & nhập >=1 xong | Tồn kho + reset |
| `D1-120-E124` | Dễ | Kiểu TP Đà Nẵng | `L8_E_STREAK_DAY_TRACKER` | 3 ngày liên tiếp -> Kỷ lục = 3 | Nghỉ 1 ngày về Chuỗi 0 nhưng giữ Kỷ lục 3 | Đủ Kỷ lục>=3 & Nghỉ>=1 xong | Chuỗi đọc + reset |
| `D1-120-E125` | Dễ | Kiểu phường Thanh Khê | `L8_E_OUTLIER_RANGE_DROP` | 5 (<10) bị loại Ngoại lai=1 | 25 & 30 vào DS sạch -> Tổng=55 | Bắt >=1 ngoại lai & >=2 sạch xong | Ngoại lai + reset |
| `D1-120-E126` | Dễ | Kiểu TP Đà Nẵng | `L8_E_WEIGHTED_TWO_SCORE` | 2+3×2=8 -> Chưa đạt | 3+5×2=13 -> Xuất sắc | Thử cả dưới 13 và Xuất sắc | Trọng số + reset |
| `D1-120-E127` | Dễ | Kiểu phường Thanh Khê | `L8_E_TIER_DISCOUNT_BILL` | 1 sách giảm 0% = 30k | 5 sách giảm 20% = 120k | Đủ 2 mốc chiết khấu xong | Chiết khấu + reset |
| `D1-120-E128` | Dễ | Kiểu TP Đà Nẵng | `L8_E_QUOTA_SPLIT_ROOMS` | Khách lẻ tự cân bằng A/B | Nhóm 2 người không bị tách nhóm | Đạt >=6 khách <=4 chỗ/xe | Xếp xe + reset |
| `D1-120-E129` | Dễ | Kiểu phường Thanh Khê | `L8_E_TRAFFIC_PEAK_LABEL` | 15->Thông thoáng, 35->Đông | 60->Ùn tắc (+1 Cao điểm) | Đủ 3 mức chống trùng xong | Giao thông + reset |
| `D1-120-E130` | Dễ | Kiểu TP Đà Nẵng | `L8_E_MEDIAN_OF_THREE` | (2, 8, 6) có Trung vị đúng = 6 | 3 mẫu đôi một khác nhau | Không nhầm trung vị với trung bình | Trung vị + reset |
| `D1-120-E131` | Dễ | Kiểu phường Thanh Khê | `L8_E_TREND_UP_DOWN_STEP` | 10->14 báo Tăng & trượt mốc 14 | 14->11 báo Giảm hoàn thành | Đủ cả Tăng và Giảm | Xu hướng + reset |
| `D1-120-E132` | Dễ | Kiểu TP Đà Nẵng | `L8_E_PRIORITY_TAG_QUEUE` | Hàng rỗng tăng Lượt rỗng=1 | Ưu tiên giải quyết hết 2 Khẩn trước | Sau Khẩn mới xử Thường xong | Ưu tiên + reset |
| `D1-120-E133` | Dễ | Kiểu phường Thanh Khê | `L8_E_SURVEY_YES_NO_PCT` | 1 phiếu (100%) vẫn bị chặn <4 | 3 Đồng ý / 1 Không = 75% (4 phiếu) | Đạt đồng thời túc số & >=75% | Khảo sát + reset |
| `D1-120-E134` | Dễ | Kiểu TP Đà Nẵng | `L8_E_DATE_DEADLINE_CHECK` | Ngày 17 > Hạn 15 -> Trễ hạn | Gia hạn 1 lần (+2 -> 17) thành Đúng hạn | Khóa gia hạn chỉ dùng 1 lần | Hạn nộp + reset |
| `D1-120-M118` | Trung bình | Kiểu phường Thanh Khê | `L8_M_MOVING_AVG_3_WINDOW` | 20,25,30 -> TB=25 (An toàn) | Thêm 40 -> trượt [25,30,40] TB=31 | Cảnh báo nóng >=30 hoàn thành | TB trượt + reset |
| `D1-120-M119` | Trung bình | Kiểu TP Đà Nẵng | `L8_M_WEIGHTED_DECISION_MATRIX` | TS(3,1) -> Công viên (15>11) | TS(1,3) -> Bảo tàng (17>13) | Đổi trọng số đảo ngược quyết định | Ma trận TS + reset |
| `D1-120-M120` | Trung bình | Kiểu phường Thanh Khê | `L8_M_QUORUM_RUNOFF_VOTE` | V1 (2-2-1) loại C sang V2 | V2 bầu thêm cho B -> thắng 3-2 | Đặt lại sạch về Vòng 1 | Bầu 2 vòng + reset |
| `D1-120-M121` | Trung bình | Kiểu TP Đà Nẵng | `L8_M_ANOMALY_TWO_STRIKE` | 38 rồi 30 xóa nghi ngờ không báo động | 37 rồi 39 (2 lần liên tiếp) -> Báo động | Chống nhiễu 1 xung đơn lẻ | 2 xung liên tiếp + reset |
| `D1-120-M122` | Trung bình | Kiểu phường Thanh Khê | `L8_M_TIE_BREAK_RANKING` | 6đ-6đ cùng HS 2 -> Hòa tuyệt đối | +1 HS cho Y -> Y thắng bằng chỉ số phụ | Ưu tiên Điểm trước Hiệu số | Chỉ số phụ + reset |
| `D1-120-M123` | Trung bình | Kiểu TP Đà Nẵng | `L8_M_BUDGET_REALLOCATE_CAP` | Chặn hạ Thể thao dưới sàn 20k | Chuyển từ Sách & Thể thao giữ >=20k | Nhạc đạt 60k, tổng vẫn 100k | Điều chuyển quỹ + reset |
| `D1-120-M124` | Trung bình | Kiểu phường Thanh Khê | `L8_M_AUDIT_CHECKSUM_VERIFY` | 258 bị bắt lỗi (2+5≠8) | 257 & 493 ((4+9)mod 10=3) hợp lệ | Lưu DS không trùng đủ 2 phiếu | Số kiểm tra + reset |
| `D1-120-M125` | Trung bình | Kiểu TP Đà Nẵng | `L8_M_ROUTE_TIME_COST_PARETO` | Đi bộ vi phạm >20p bị chặn | Tiết kiệm -> Xe buýt (8k, 18p) | Chế độ Gấp -> Taxi (10p) xong | Chi phí-Thời gian + reset |
| `D1-120-M126` | Trung bình | Kiểu phường Thanh Khê | `L8_M_STRATIFIED_SAMPLE_QUOTA` | Chặn lệch tầng khi K3=0 | Chặn vượt trần 1 của Khối 3 | Đủ 1 K3 + 2 K4 + 2 K5 xong | Phân tầng 3 khối + reset |
| `D1-120-M127` | Trung bình | Kiểu TP Đà Nẵng | `L8_M_INVENTORY_ABC_CLASSIFY` | 20k->Nhóm C, 40k->Nhóm B | 100k->Nhóm A đủ 3 hạng ABC | Xóa DS Nhóm đã phân khi reset | Hạng ABC + reset |
| `D1-120-M128` | Trung bình | Kiểu phường Thanh Khê | `L8_M_CHURN_RETENTION_SCORE` | Vắng=2, Mượn=0 -> Rủi ro 4 (Cao) | Can thiệp +4 sách kéo Rủi ro về 0 | An toàn sau cảnh báo -> Hoàn thành | Rủi ro + reset |
| `D1-120-M129` | Trung bình | Kiểu TP Đà Nẵng | `L8_M_WATER_BILL_PROGRESSIVE` | 8 m³ (Bậc 1) = 40k | 25 m³ lũy tiến = 50+80+60 = 190k | Phân đúng từng phần vượt ngưỡng | Lũy tiến + reset |
| `D1-120-M130` | Trung bình | Kiểu phường Thanh Khê | `L8_M_MISSING_DATA_IMPUTE` | Chặn điền '?' trước khi tính TB | [1] tính TB = 14 -> [2] thay ô 2 | [G] xác nhận bảng sạch không '?' | Bù khuyết + reset |
| `D1-120-M131` | Trung bình | Kiểu TP Đà Nẵng | `L8_M_SLA_BREACH_ESCALATE` | Đóng lúc 1h (<3h) -> Đúng hạn | Đợi 3h tự kích Quá hạn SLA=1 | Đóng trễ hoàn thành đối chứng | SLA 3h + reset |
| `D1-120-M132` | Trung bình | Kiểu phường Thanh Khê | `L8_M_HISTOGRAM_BIN_COUNT` | Chặn điểm 12 ngoài [0..10] | 4 bài chia cột Yếu=1, Giỏi=3 | Tự tìm Nhóm đông nhất = Giỏi | Biểu đồ cột + reset |
| `D1-120-M133` | Trung bình | Kiểu TP Đà Nẵng | `L8_M_CONFLICT_SCHEDULE_AUDIT` | [9..11h) giao [10..12h) -> Trùng | [12..14h) sát biên -> Hợp lệ! | Kiểm biên mở Start<12 & End>10 | Trùng lịch + reset |
| `D1-120-H117` | Nâng cao | Kiểu phường Thanh Khê | `L8_H_MULTI_CRITERIA_SCHOLARSHIP` | HL=6 (<7) bị loại sàn dù điểm cao | HL=8, RL=9, Ưu tiên=1 -> 19đ Toàn phần | Phân biệt sàn liệt & điểm cộng | Học bổng + reset |
| `D1-120-H118` | Nâng cao | Kiểu TP Đà Nẵng | `L8_H_DYNAMIC_SURGE_PRICING` | Giá tăng bậc 5k->8k->12k theo bãi | Xe thứ 7 bị chặn Từ chối đầy=1 | Ra 1 vào 1 thu 12k đạt 55k | Giá động + reset |
| `D1-120-H119` | Nâng cao | Kiểu phường Thanh Khê | `L8_H_FRAUD_VELOCITY_DETECT` | 60k bị chặn vượt giao dịch 50k | 45+40=85k bị chặn vượt ngày 80k | [N] sang ngày mới mở khóa chi 30k | Chống gian lận + reset |
| `D1-120-H120` | Nâng cao | Kiểu TP Đà Nẵng | `L8_H_KNAPSACK_VALUE_BUDGET` | Chặn vượt trần 10k hoặc 5kg | 2 Sách + 1 Bút = 10k, 5kg, 13 điểm | Tối ưu đồng thời 2 ràng buộc | Ba lô 2 trần + reset |
| `D1-120-H121` | Nâng cao | Kiểu phường Thanh Khê | `L8_H_ALERT_HYSTERESIS_BAND` | 30°C tăng -> Quạt vẫn TẮT (0) | 32°C BẬT -> hạ 30°C Quạt VẪN BẬT (1) | Xuống 28°C mới TẮT -> Hoàn thành | Vùng trễ + reset |
| `D1-120-H122` | Nâng cao | Kiểu TP Đà Nẵng | `L8_H_RANKED_CHOICE_ELIM` | Chặn chuyển phiếu trước khi loại | Loại Mỹ thuật -> chuyển 1 phiếu sang Cờ vua | Cờ vua đạt 3/5 (>50%) thắng | Chuyển phiếu + reset |
| `D1-120-H123` | Nâng cao | Kiểu phường Thanh Khê | `L8_H_LOAN_CREDIT_SCORE_GATE` | Trễ=2 bị từ chối dù đọc 12 sách | Bù 1 lần (Trễ=1) lên VIP Bạc | Bù sạch Trễ=0 đạt VIP Vàng | Hạng thẻ + reset |
| `D1-120-H124` | Nâng cao | Kiểu TP Đà Nẵng | `L8_H_LOAD_SHED_PRIORITY_DATA` | Nguồn 75: giữ nguyên Sinh hoạt 50 | Cắt sạch Tưới cây (0) trước tiên | Trường còn 25 đúng thác ưu tiên | Thác ưu tiên + reset |
| `D1-120-H125` | Nâng cao | Kiểu phường Thanh Khê | `L8_H_DOUBLE_ENTRY_LEDGER` | [3] gây lỗi 1 vế -> Lệch sổ = -10 | [4] sửa cân đối & [2] mua sách 30k | Tiền 20 + TS 30 == Quỹ 50 chuẩn | Kế toán kép + reset |
| `D1-120-H126` | Nâng cao | Kiểu TP Đà Nẵng | `L8_H_TREND_REVERSAL_SIGNAL` | 10->15->12 bắt Đỉnh đảo (Tăng→Giảm) | 12->18 bắt Đáy đảo (Giảm→Tăng) | Đủ cả Đỉnh & Đáy hoàn thành | Đảo chiều + reset |
| `D1-120-H127` | Nâng cao | Kiểu phường Thanh Khê | `L8_H_QUEUE_WAIT_ESTIMATOR` | 2 món & 4p < 12p -> Quầy Nhanh | 5 món (>3) buộc sang Quầy Thường | Cũng chuyển Thường khi Nhanh đông | Định tuyến quầy + reset |
| `D1-120-H128` | Nâng cao | Kiểu TP Đà Nẵng | `L8_H_CONSENSUS_SENSOR_VOTE` | 3/3 Nắng -> Đồng thuận, 0 lệch | CB2 đổi Mưa -> Đa số vẫn Nắng & cô lập CB2 | Chống lỗi đơn điểm 2/3 chuẩn | Bỏ phiếu 3 CB + reset |
| `D1-120-H129` | Nâng cao | Kiểu phường Thanh Khê | `L8_H_ABC_EXPIRY_FEFO_ALERT` | Chặn xuất Lô B khi Lô A còn hạn | Xuất sạch A rồi mới mở xuất B | Qua 2 ngày tự hủy hàng hết hạn | Kho FEFO + reset |
| `D1-120-H130` | Nâng cao | Kiểu TP Đà Nẵng | `L8_H_RESOURCE_CONFLICT_MATRIX` | (1,1) -> Trùng ca; (1,2) -> Thiếu nghỉ | (1,3) cách 1 ca nghỉ -> Hợp lệ! | Kiểm đủ cả 3 kết luận xếp lịch | Xếp ca thi + reset |
| `D1-120-H131` | Nâng cao | Kiểu phường Thanh Khê | `L8_H_DATA_CLEAN_DEDUP_PIPELINE` | Chặn nhảy bước tính tổng sớm | Lọc âm [10,10,20] -> Khử trùng [10,20] | Tính Tổng sạch đúng = 30 | ETL 3 bước + reset |
| `D1-120-H132` | Nâng cao | Kiểu TP Đà Nẵng | `L8_H_ADAPTIVE_THRESHOLD_ALERT` | Giờ học (40dB): 55dB -> Báo ồn! | Ra chơi (70dB): cùng 55dB -> An toàn! | Đặt lại sạch về Giờ học 40dB | Ngưỡng động + reset |
| `D1-120-H133` | Nâng cao | Kiểu phường Thanh Khê | `L8_H_MULTI_ROUTE_RISK_REWARD` | Nắng -> chọn Đèo núi nhanh nhất (6p) | Bão chặn Đèo (RR 3 > 1) | Bão chuyển sang Quốc lộ (RR 1) xong | Tuyến rủi ro + reset |
