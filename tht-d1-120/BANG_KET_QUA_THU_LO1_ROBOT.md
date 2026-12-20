# BẢNG KẾT QUẢ THỬ NGHIỆM THỰC THI LÔ 1 — 47 ĐỀ ROBOT & ĐIỀU PHỐI (ĐỦ 3 MỐC NGƯỠNG)

- **Tổng hợp Lô 1:** **47/47 ĐẠT (100%)** (`16 Dễ`, `16 Trung bình`, `15 Nâng cao`; cộng 3 đề mẫu `E001`, `M001`, `H001` = **50/50 ĐẠT** cho toàn dòng `Robot & điều phối`).
- **Phương pháp:** Giải nén trực tiếp `D1-120-XXX_DapAn.sb3` từ `tht-d1-120/goi-giao-vien/`, nạp `project.json` và thực thi trực tiếp đồ thị khối Scratch 3 qua `scripts/test_d1_120_runtime.py` kiểm chứng đủ **ngay dưới ngưỡng**, **đúng ngưỡng**, **vượt ngưỡng** và **khởi động lại sạch**.

| Mã đề | Mức độ | Cấu trúc | Nhóm luật | Ngay dưới ngưỡng | Đúng ngưỡng | Vượt ngưỡng / Ngoại lệ | Hoàn thành & Khởi động lại | Kết quả |
|---|---|---|---|---|---|---|---|---|
| `D1-120-E006` | Dễ | Kiểu phường Thanh Khê | `E_APPOINTMENT` | 7h bị chặn (Lỗi=1) | 8h & 10h đều giao OK | 11h bị chặn (Lỗi=2) | Đạt 3 lượt + đặt lại sạch | **ĐẠT** |
| `D1-120-E007` | Dễ | Kiểu TP Đà Nẵng | `E_CAPACITY` | Nạp 7 < 10 OK | Chạm đúng 10 đổi trang phục đầy | Nạp vượt 10 bị chặn (Tải giữ 10) | Đủ 2 chuyến + đặt lại sạch | **ĐẠT** |
| `D1-120-E008` | Dễ | Kiểu phường Thanh Khê | `E_PRIORITY` | Khẩn=1 vẫn chặn Thường | Khẩn=0 mở khóa phím 2 OK | Khẩn=2 & phím U chặn phím 2 | Hoàn thành + đặt lại sạch | **ĐẠT** |
| `D1-120-E009` | Dễ | Kiểu TP Đà Nẵng | `E_FIFO_QUEUE` | Xếp 3 < 4 OK | Đúng 4/4 báo đầy | Mục 5 bị chặn (giữ 4) | FIFO đúng đầu hàng + đặt lại sạch | **ĐẠT** |
| `D1-120-E010` | Dễ | Kiểu phường Thanh Khê | `E_RESERVE` | Trên ngưỡng giảm đều -5 | Chạm sàn 5 >= 5 OK | Bấm tiếp bị chặn (min=5>0) | Nạp N đạt 4 lượt + đặt lại sạch | **ĐẠT** |
| `D1-120-E011` | Dễ | Kiểu TP Đà Nẵng | `E_DETOUR` | Cổng Mở đi thẳng OK | Cổng Chặn khóa phím 1 (Lỗi=1) | Phím 2 đi vòng an toàn (+1) | Đạt 4 chuyến + đặt lại sạch | **ĐẠT** |
| `D1-120-E012` | Dễ | Kiểu TP Đà Nẵng | `E_COOLDOWN_GAP` | Chờ 2 < 3 nhịp: chặn xuất (Lỗi=1) | Đủ 3 nhịp: mở khóa xuất chuyến 2 | Chờ 4 > 3 nhịp: xuất chuyến 3 OK | Đạt 3 chuyến + đặt lại sạch | **ĐẠT** |
| `D1-120-E013` | Dễ | Kiểu phường Thanh Khê | `E_LIFO_STACK` | Xếp 3 < 4 tầng OK | Đúng 4/4 tầng báo đầy | Tầng 5 bị chặn; X lấy đỉnh 'Thùng Nhựa' (LIFO) | Bốc đủ 4 thùng + đặt lại sạch | **ĐẠT** |
| `D1-120-E014` | Dễ | Kiểu TP Đà Nẵng | `E_ROUND_ROBIN` | Nhảy cóc 1→3 hợp lệ (khác E001) | Đổi sang cổng khác luôn mở | Lặp cổng 3→3 bị chặn (Lỗi=1) | Đủ 5 lượt + đặt lại sạch | **ĐẠT** |
| `D1-120-E015` | Dễ | Kiểu phường Thanh Khê | `E_PAIR_BUNDLE` | 3 Toán + 1 Văn bấm G bị chặn thiếu bộ | 3 Toán + 2 Văn xuất bộ 1 & giữ dư 1 Toán | Dùng dư 1 Toán +1T/+2V xuất bộ 2 OK | Đủ 2 bộ + đặt lại sạch | **ĐẠT** |
| `D1-120-E016` | Dễ | Kiểu TP Đà Nẵng | `E_TEMP_BAND` | Dưới 2°C (-1°C) chặn quá lạnh | Đúng biên 8°C & trong dải giao OK | Trên 8°C (9°C) chặn quá ấm | Đủ 3 chuyến + đặt lại sạch | **ĐẠT** |
| `D1-120-E017` | Dễ | Kiểu phường Thanh Khê | `E_ONEWAY_LOCK` | 2 xe cùng chiều nối đuôi OK | Còn 1 xe trong hầm vẫn khóa chiều Về | Về 0 xe tự mở khóa cho chiều Về | Đủ 3 lượt + đặt lại sạch | **ĐẠT** |
| `D1-120-E018` | Dễ | Kiểu phường Thanh Khê | `E_ODD_EVEN_GATE` | Phiếu lẻ 1 bấm Chẵn bị chặn | Phiếu 1→Lẻ, 2→Chẵn đúng mod 2 | Phiếu chẵn 2 bấm Lẻ bị chặn | Đủ 4 phiếu + đặt lại sạch | **ĐẠT** |
| `D1-120-E019` | Dễ | Kiểu TP Đà Nẵng | `E_BALANCE_PAIR` | Lệch 0 & 1 nạp hợp lệ | Đúng ngưỡng lệch 1 giữ an toàn | Nạp gây lệch 2 bị chặn ngay | Cân bằng 3/3 + đặt lại sạch | **ĐẠT** |
| `D1-120-E020` | Dễ | Kiểu phường Thanh Khê | `E_CHECKPOINT_CHAIN` | Chưa kiểm bấm 2 bị chặn | 1→2 rời bến & tự xóa dấu kiểm=0 | Chuyến 2 bấm 2 ngay lại bị chặn | Đủ 3 chuyến + đặt lại sạch | **ĐẠT** |
| `D1-120-E021` | Dễ | Kiểu TP Đà Nẵng | `E_QUOTA_PER_ZONE` | Bãi A 1/2 dưới mức OK | Bãi A 2/2 đúng mức (độc lập B) | Bãi A 3/2 chặn; Bãi B vẫn nhận 2/2 | Đủ 2/2 & 2/2 + đặt lại sạch | **ĐẠT** |
| `D1-120-M006` | Trung bình | Kiểu phường Thanh Khê | `M_SCHED_DEADLINE` | Đơn 1 (10p < 12p) đúng hạn | Đủ 3 đơn <= hạn chót OK | D (+5p) đẩy vượt hạn -> Trễ=1 | Đặt lại sạch đồng hồ & Nhật ký | **ĐẠT** |
| `D1-120-M007` | Trung bình | Kiểu TP Đà Nẵng | `M_DUAL_CAP` | Nạp 3 < 4 kiện OK | Đúng 4 kiện báo đầy | Vượt 4 kiện & vượt 12 đều chặn | Đủ 2 chuyến + đặt lại sạch | **ĐẠT** |
| `D1-120-M008` | Trung bình | Kiểu phường Thanh Khê | `M_PRIO_AGING` | Chờ 2 < 3: chưa tăng cấp | Đúng lượt 3: tự tăng cấp +1 | Bấm sai cấp 2/3 đều bị chặn | Hoàn thành + đặt lại sạch | **ĐẠT** |
| `D1-120-M009` | Trung bình | Kiểu TP Đà Nẵng | `M_QUEUE_2LANES` | Hàng 3 < 4 OK | Đúng 4/4 báo đầy | Mục 5 bị chặn (Từ chối=1) | Cân bằng 2 làn (2/2) + reset | **ĐẠT** |
| `D1-120-M010` | Trung bình | Kiểu phường Thanh Khê | `M_SHARED_POOL` | Trên sàn > 6 cấp 2 khu OK | Chạm sàn 8 >= 6 | Dưới sàn chặn trước lượt (min=8) | Đạt 4 lượt + đặt lại sạch | **ĐẠT** |
| `D1-120-M011` | Trung bình | Kiểu TP Đà Nẵng | `M_ALT_BLOCK` | Đủ giờ đi T1 (-4p) OK | Xoay X chặn T1 -> né sang T2 OK | Đâm tuyến chặn bị chặn (Quỹ >=0) | Đạt 3 chuyến + đặt lại sạch | **ĐẠT** |
| `D1-120-M012` | Trung bình | Kiểu TP Đà Nẵng | `M_TOKEN_BUCKET` | Đang 3/3 nạp T kẹp đúng 3 | Còn 1 thẻ chạy thường (-1->0) OK | Còn 1 thẻ chạy nhanh (-2) bị chặn | Đủ 4 chuyến + đặt lại sạch | **ĐẠT** |
| `D1-120-M013` | Trung bình | Kiểu phường Thanh Khê | `M_INCOMPATIBLE_CARGO` | Cùng loại Thực phẩm nạp OK | Trống boong sau G mở đổi loại | Trộn Hóa chất lúc 1/3 bị chặn kỵ hàng | Đủ 2 chuyến + đặt lại sạch | **ĐẠT** |
| `D1-120-M014` | Trung bình | Kiểu TP Đà Nẵng | `M_QUORUM_HANDSHAKE` | Thiếu Cổng=1 bị chặn | Đủ Cổng=1 & Chỗ>0 mở barie OK | Cổng=1 nhưng Chỗ=0 chặn cho tới khi X | Đủ 3 lượt + đặt lại sạch | **ĐẠT** |
| `D1-120-M015` | Trung bình | Kiểu phường Thanh Khê | `M_PRIORITY_QUEUE_SPLIT` | Lượt 1 & 2 rút VIP (Chuỗi=2) | Đúng lượt 3 xen Thường (2:1) | Lượt 4 quay lại rút VIP đúng nhịp | Chuỗi VIP-VIP-Thường-VIP + reset | **ĐẠT** |
| `D1-120-M016` | Trung bình | Kiểu TP Đà Nẵng | `M_TRANSFER_REBALANCE` | Bảo toàn tổng A+B=14 | Chuyển A→B đạt đúng |8-6|=2 | Rút B=4 xuống <3 bị chặn sàn | Cân bằng 8/6 + đặt lại sạch | **ĐẠT** |
| `D1-120-M017` | Trung bình | Kiểu phường Thanh Khê | `M_SLIDING_WINDOW_LOAD` | 1/2 cabin dưới trần OK | 2/2 cabin chạm trần đầy | Phóng cabin 3 bị chặn; hạ 1 mở lại | Đủ 4 chuyến + đặt lại sạch | **ĐẠT** |
| `D1-120-M018` | Trung bình | Kiểu phường Thanh Khê | `M_EXPIRE_STEPS` | Ô=3, Tuổi=3 < 4 nộp đạt | Đúng ngưỡng Tuổi=4 vẫn đạt chuẩn | Tuổi=5 > 4 hủy mẫu về Ô=0 | Đủ 2 mẫu + đặt lại sạch | **ĐẠT** |
| `D1-120-M019` | Trung bình | Kiểu TP Đà Nẵng | `M_HEIGHT_SORT_GATE` | Nhỏ đầy 2/2 tự tràn sang Lớn (1/2) | Lớn đầy 2/2 chặn [2] dù Nhỏ trống | Bất đối xứng Nhỏ->Lớn đạt chuẩn | Đầy 2/2 & 2/2 + đặt lại sạch | **ĐẠT** |
| `D1-120-M020` | Trung bình | Kiểu phường Thanh Khê | `M_CIRCUIT_BREAKER` | 2 lỗi < 3 vẫn in & reset lỗi=0 | Đúng 3 lỗi tự NGẮT mạch | Đang NGẮT khóa [1] chờ [K] | Khôi phục in 3 phiếu + reset | **ĐẠT** |
| `D1-120-M021` | Trung bình | Kiểu TP Đà Nẵng | `M_PAIR_MATCH_PIPELINE` | 2 món A–B -> +1 Thành phẩm, Khay=0 | 2 món A–A -> 0 Thành phẩm, Khay=['A'] | Chặn <2 món & đầy 4/4; B–A ghép đạt | Đủ 2 cặp + reset sạch 3 danh sách | **ĐẠT** |
| `D1-120-H006` | Nâng cao | Kiểu phường Thanh Khê | `H_AUTO_EDF` | Từ 0p chạy kịp 3 đơn EDF | Biên <= hạn chót chấp nhận OK | Trễ D (+5p) tự lọc đơn quá hạn | Tự chạy tiếp đơn sau + reset sạch | **ĐẠT** |
| `D1-120-H007` | Nâng cao | Kiểu TP Đà Nẵng | `H_AUTO_BATCH_PRIO` | Nạp Khẩn trước, Tải <= 10 | Tải đỉnh 10 <= 10 | Sắp vượt tải tự xuất chuyến cũ | Hết sạch hàng + đặt lại sạch | **ĐẠT** |
| `D1-120-H008` | Nâng cao | Kiểu phường Thanh Khê | `H_OVERFLOW_LANE` | Hàng 2: Làn dự phòng TẮT | Đúng 3: tự BẬT xả 2/nhịp | Vượt trần 5 chặn; <=1 tự TẮT | Giải tỏa >= 5 + đặt lại sạch | **ĐẠT** |
| `D1-120-H009` | Nâng cao | Kiểu TP Đà Nẵng | `H_DUAL_RESERVE` | Hai nguồn luôn >= (5,6) | Chạm sàn tự chuyển Kho dự phòng | Min thực tế (5,6) > 0 | Đạt 5 lượt + đặt lại sạch | **ĐẠT** |
| `D1-120-H010` | Nâng cao | Kiểu phường Thanh Khê | `H_DYNAMIC_REROUTE` | Thẳng mở đi -4p OK | Kẹt thẳng tự đổi Vòng -7p | Kẹt kép dừng an toàn (Quỹ >= 0) | Đạt 3 chuyến + đặt lại sạch | **ĐẠT** |
| `D1-120-H011` | Nâng cao | Kiểu TP Đà Nẵng | `H_TIDE_WINDOW_FERRY` | Triều=2 (cạn) & Khách<2 tự hoãn | Triều [4/5] & Khách>=2 xuất OK | Triều=8 (lũ) tự hoãn giữ bến | Đủ 2 chuyến + đặt lại sạch | **ĐẠT** |
| `D1-120-H012` | Nâng cao | Kiểu phường Thanh Khê | `H_GREEDY_KNAPSACK_FIT` | Best-Fit 5+5 = 10kg chuyến 1 | Ghép 3+3+2+2 = 10kg chuyến 2 | Tải tối đa đúng 10kg, không vượt | Sạch kho 2 chuyến + reset | **ĐẠT** |
| `D1-120-H013` | Nâng cao | Kiểu TP Đà Nẵng | `H_HYSTERESIS_FLEET` | Chiều tăng: 2->1 xe, 4->2 xe, 8->3 xe | Vùng trễ: giảm về 2 vẫn GIỮ 3 xe | Chạm <=1 (0) mới hạ về 1 xe | Đủ 3 lần đổi bậc + reset | **ĐẠT** |
| `D1-120-H014` | Nâng cao | Kiểu phường Thanh Khê | `H_DEADLOCK_RECOVERY` | Tiến sát ô (2,3) không va chạm | Tự đẩy R2 vào vịnh (Lần né=1) | R1 vượt qua -> R2 rời vịnh về 1 | Đích (4,1) 0 va chạm + reset | **ĐẠT** |
| `D1-120-H015` | Nâng cao | Kiểu TP Đà Nẵng | `H_WIND_SPEED_THROTTLE` | Gió 2 (trần 10): 8kg chạy OK | Gió 4 (trần 5): 8kg chặn, 4kg OK | Gió 8 (bão, trần 0): chặn cả 4kg | Dịu gió hoàn thành + reset | **ĐẠT** |
| `D1-120-H016` | Nâng cao | Kiểu phường Thanh Khê | `H_DEPENDENT_DAG` | A=0 khóa cả B và C | Xong A+B thiếu C vẫn khóa D | Đủ cả B & C mở khóa D | Hoàn tất DAG + đặt lại sạch | **ĐẠT** |
| `D1-120-H017` | Nâng cao | Kiểu TP Đà Nẵng | `H_TRIAGE_PREEMPT` | Chạy Thường 1/3 -> bấm U ngắt | Cứu Khẩn 2 nhịp vẫn giữ Thường=1 | Tự phục hồi nối 2/3→3/3 | Xong Khẩn+Thường + reset | **ĐẠT** |
| `D1-120-H018` | Nâng cao | Kiểu phường Thanh Khê | `H_LRU_SLOT_EVICT` | Lượt 1-2-3 lấp ngăn trống 1→2→3 | Lượt 4 tự đẩy Ngăn 1 (tuổi max) | Lượt 5 tự đẩy Ngăn 2 (tuổi max) | 2 lần giải phóng + reset | **ĐẠT** |
| `D1-120-H019` | Nâng cao | Kiểu TP Đà Nẵng | `H_QUORUM_FAILOVER_3` | 3 máy sống chạy bình thường | Còn 2 máy (N-1) vẫn tự chuyển tải | Còn 1 máy (<2) tự khóa chờ [S] | Sửa [S] in đủ 3 đơn + reset | **ĐẠT** |
| `D1-120-H020` | Nâng cao | Kiểu phường Thanh Khê | `H_AUCTION_MIN_COST` | P=2: R1 thắng (Cost 1 < 5) | P=8: R2 thắng (Cost 1 < 8) | Cập nhật Pos & phạt Tải*2 chính xác | Đủ 3 điểm gom + đặt lại sạch | **ĐẠT** |
