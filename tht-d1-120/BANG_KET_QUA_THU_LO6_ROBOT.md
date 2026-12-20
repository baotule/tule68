# BẢNG KẾT QUẢ THỬ NGHIỆM SCRATCH 3 VM — LÔ 6: 50 ĐỀ ROBOT & ĐIỀU PHỐI

- **Phạm vi:** Chạy thực thi đồ thị khối `.sb3` đáp án của đủ **50/50 đề** Lô 6 qua Scratch 3 VM (`scripts/test_d1_120_runtime.py`).
- **Kết quả:** **50/50 ĐẠT (PASS 100%)** — kiểm đủ luồng bình thường, ca biên / rẽ nhánh đối chứng và khởi động lại sạch.

| Mã đề | Mức độ | Cấu trúc | Cơ chế | Ca thử chính 1 | Ca thử biên / đối chứng | Ca thử nhánh / ngoại lệ | Hoàn tất & đặt lại |
|---|---|---|---|---|---|---|---|
| `D1-120-E085` | Dễ | Kiểu TP Đà Nẵng | `L6_E_RAIL_TOGGLE_TRACK` | Sai ghi báo Lệch ghi=1 | Đảo ghi [S] đón đúng Trái & Phải | Đủ 3 tàu hoàn thành | Đảo ghi + reset |
| `D1-120-E086` | Dễ | Kiểu phường Thanh Khê | `L6_E_BRIDGE_MUTEX_BOAT_CAR` | Chặn tàu khi cầu cho xe | Cho 2 xe qua rồi quay cầu cho tàu | Đủ 2 xe & 1 tàu hoàn thành | Cầu quay + reset |
| `D1-120-E087` | Dễ | Kiểu TP Đà Nẵng | `L6_E_CHARGE_TWO_BAYS` | Cả 2 cổng đầy báo Chờ cổng | Rút A/B mở cổng cho xe thứ 3 | Sạc xong 3 xe hoàn thành | 2 cổng + reset |
| `D1-120-E088` | Dễ | Kiểu phường Thanh Khê | `L6_E_CRANE_STACK_LIMIT` | Chặn tầng 4 (Báo đầy=1) | Bốc đỉnh LIFO K3, K2 còn K1 | Xuất đủ 2 container | LIFO + reset |
| `D1-120-E089` | Dễ | Kiểu TP Đà Nẵng | `L6_E_PARCEL_WEIGHT_LANE` | 4kg -> Nhẹ, 10kg -> Vừa | 20kg -> Quá khổ | Đủ 3 làn hoàn thành | 3 làn + reset |
| `D1-120-E090` | Dễ | Kiểu phường Thanh Khê | `L6_E_ROVER_SLOPE_GEAR` | Số Nhanh leo dốc bị trượt | Đổi Số Mạnh [G] vượt dốc +2 | Đạt Tiến độ 4 & Qua dốc 1 | Hộp số + reset |
| `D1-120-E091` | Dễ | Kiểu TP Đà Nẵng | `L6_E_DRONE_WIND_GUARD` | Gió 2 & 4 bay an toàn | Gió 6 bị hoãn (+1) | Đủ 2 bay & 1 hoãn hoàn thành | Gió + reset |
| `D1-120-E092` | Dễ | Kiểu phường Thanh Khê | `L6_E_SHUTTLE_STOP_CYCLE` | Sai trạm báo Mở nhầm=1 | Vòng 1->2->3->4->1 chuẩn | 2 lượt đúng Trạm 3 | Vòng trạm + reset |
| `D1-120-E093` | Dễ | Kiểu TP Đà Nẵng | `L6_E_CONVEYOR_JAM_CLEAR` | Đủ 3 bụi tự khóa Kẹt máy | Bấm [C] vệ sinh gỡ kẹt | Chạy tiếp hộp 4 hoàn thành | Gỡ kẹt + reset |
| `D1-120-E094` | Dễ | Kiểu phường Thanh Khê | `L6_E_GATE_PASS_CODE` | Từ chối XE9 & trùng XE1 | Cho XE1, XE2 vào DS không trùng | Đủ 2 xe hoàn thành | Barie + reset |
| `D1-120-E095` | Dễ | Kiểu TP Đà Nẵng | `L6_E_COLD_DOOR_TIMER` | Đóng cửa bị chặn lấy kiện | Mở cửa lấy 3 kiện tăng +3°C/kiện | Đóng cửa bấm [T] làm lạnh -2°C | Kho lạnh + reset |
| `D1-120-E096` | Dễ | Kiểu phường Thanh Khê | `L6_E_BOAT_LOCK_CHAMBER` | Chặn ra âu khi mực Thấp | Vào ở 0 -> bơm lên 1 -> ra âu | Tàu qua thượng lưu hoàn thành | Âu thuyền + reset |
| `D1-120-E097` | Dễ | Kiểu TP Đà Nẵng | `L6_E_SOLAR_BOT_SHADE` | Tưới ô 1 cạn pin về 0 | Sang ô 3 sạc +2 pin (<=3) | Quay về ô 1 tưới đủ 3 lần | Robot nắng + reset |
| `D1-120-E098` | Dễ | Kiểu phường Thanh Khê | `L6_E_MAIL_STAMP_SORT` | Đẩy sai khay báo Phân nhầm=1 | Xử lý đúng Nội->Tỉnh->Nội | Sạch hàng đợi hoàn thành | Chia thư + reset |
| `D1-120-E099` | Dễ | Kiểu TP Đà Nẵng | `L6_E_ELEVATOR_WEIGHT_DOOR` | Chặn rỗng (0) & quá tải (6) | Giảm về 5 chạy chuyến 1 | Đủ 2 chuyến an toàn | Thang máy + reset |
| `D1-120-E100` | Dễ | Kiểu phường Thanh Khê | `L6_E_AGV_CROSSING_SIGNAL` | Đỏ -> Vượt đèn đỏ; Vàng -> Phanh gấp | Xanh -> Qua an toàn | Đủ 2 lượt Xanh hoàn thành | Giao lộ + reset |
| `D1-120-M084` | Trung bình | Kiểu TP Đà Nẵng | `L6_M_RAIL_TWO_TRAINS_SIDING` | Chặn đối đầu tại ô 2 | A vào nhánh tránh [S], B qua về 0 | A ra nhánh về 3 hoàn thành | Tránh tàu + reset |
| `D1-120-M085` | Trung bình | Kiểu phường Thanh Khê | `L6_M_PORT_CRANE_PRIORITY_STACK` | Xuất đỉnh Thường báo lỗi | Dời 2 Thường sang Cột phụ | Lấy Khẩn ở đáy thành công | Cẩu 2 cột + reset |
| `D1-120-M086` | Trung bình | Kiểu TP Đà Nẵng | `L6_M_CHARGE_POWER_CAP` | Chặn 6+6=12kW > 10kW | Chạy tổ hợp 6kW + 4kW = 10kW | Đầy cả 2 xe sau 3 nhịp | Lưới sạc + reset |
| `D1-120-M087` | Trung bình | Kiểu phường Thanh Khê | `L6_M_SORT_TWO_STAGE_BELT` | Loại hàng Lỗi (Số loại=1) | Giữ 2 hàng Tốt sang Đã duyệt | Đóng thùng [4] hoàn thành | 2 công đoạn + reset |
| `D1-120-M088` | Trung bình | Kiểu TP Đà Nẵng | `L6_M_ROVER_FUEL_RELAY_DEPOT` | Thả dự phòng ở Km1 (bình 3) | Về Km0 nạp đầy -> lấy lại ở Km1 | Đủ 4 xăng tới Km4 | Trạm xăng + reset |
| `D1-120-M089` | Trung bình | Kiểu phường Thanh Khê | `L6_M_DRONE_BATTERY_PAYLOAD` | Chặn gói 3kg khi pin còn 6 (6-5<2) | Đổi sang 2 gói 1kg vừa đúng dự phòng 2 | Giao đủ 5kg không cạn dự phòng | Pin tải + reset |
| `D1-120-M090` | Trung bình | Kiểu TP Đà Nẵng | `L6_M_BRIDGE_QUEUE_FAIRNESS` | Chặn xe 3 liên tiếp khi Nam chờ | Đổi chiều [C] giải tỏa Nam | Qua đủ 4 xe công bằng | Chống đói + reset |
| `D1-120-M091` | Trung bình | Kiểu phường Thanh Khê | `L6_M_LOCKER_SIZE_FIT` | Kiện Vừa tràn sang Tủ Lớn | Chặn Kiện Lớn khi hết Tủ Lớn | Kiện Nhỏ vào Tủ Nhỏ đủ 3 kiện | Best-fit + reset |
| `D1-120-M092` | Trung bình | Kiểu TP Đà Nẵng | `L6_M_SWEEPER_BIN_EMPTY` | Chặn quét khi thùng đầy 3 | Về Trạm xả [2]->[3] rồi ra sân | Quét sạch 5 rác hoàn thành | Robot rác + reset |
| `D1-120-M093` | Trung bình | Kiểu phường Thanh Khê | `L6_M_COOLING_TRUCK_STOPS` | Nhiệt 8°C (>6°C) chặn mở cửa | Bật nén lạnh [2] về 5°C (-1 dầu) | Giao đủ 3 điểm an toàn | Xe lạnh + reset |
| `D1-120-M094` | Trung bình | Kiểu TP Đà Nẵng | `L6_M_AGV_CONFLICT_ZONE` | Chặn B khi A chiếm vùng giữa | A ra giải phóng rồi B vào/ra | Đủ 2 lượt A & 1 lượt B | Vùng độc quyền + reset |
| `D1-120-M095` | Trung bình | Kiểu phường Thanh Khê | `L6_M_WAREHOUSE_EXPIRY_FEFO` | Chặn xuất Lô 7N khi còn Lô 2N | Hết 2 thùng 2N mới mở Lô 7N | Xuất chuẩn đủ 3 thùng | FEFO + reset |
| `D1-120-M096` | Trung bình | Kiểu TP Đà Nẵng | `L6_M_BOT_WATER_FERTILIZE_SEQ` | Bón khi đất khô báo lỗi | Tưới [1] -> Bón [2] tự đặt khô chậu mới | Xong đủ 3 chậu chuẩn | Tưới-bón + reset |
| `D1-120-M097` | Trung bình | Kiểu phường Thanh Khê | `L6_M_FERRY_CAR_BIKE_DECK` | 2 Ô tô đầy 6 ô & 10t chặn thêm | 1 Ô tô + 2 Xe máy (5 ô, 7t) | Xuất bến đủ 3 xe | Phà 2 ràng buộc + reset |
| `D1-120-M098` | Trung bình | Kiểu TP Đà Nẵng | `L6_M_PRINTER_INK_PAPER_DUAL` | In ảnh hết mực chặn in tiếp | Nạp Mực [4] & Giấy [3] hợp lý | In đủ 3 trang hoàn thành | Máy in + reset |
| `D1-120-M099` | Trung bình | Kiểu phường Thanh Khê | `L6_M_ROBOT_TASK_DEADLINE` | B trước A: A trễ hạn (3h>2h) | A trước B: cả 2 đúng hạn (1h,3h) | Minh họa rõ thuật toán EDF | EDF + reset |
| `D1-120-M100` | Trung bình | Kiểu TP Đà Nẵng | `L6_M_PARCEL_RETURN_BUFFER` | Đẩy kiện Mờ mã sang Khay sửa | Sửa [4] trả lại Hàng chờ | Quét lại [3] giao đủ 3 kiện | Tái định tuyến + reset |
| `D1-120-H084` | Nâng cao | Kiểu phường Thanh Khê | `L6_H_RAIL_DEADLOCK_PREVENTION` | Chặn đối đầu tại ô 1 | Đưa A vào nhánh tránh, B về 0 | A ra nhánh về 2 đổi chỗ sạch | Khóa chết + reset |
| `D1-120-H085` | Nâng cao | Kiểu TP Đà Nẵng | `L6_H_CRANE_TOWER_SORT_3` | Chặn đặt nặng (2) lên nhẹ (1) | Giải tối ưu 7 bước sang Cọc 3 | Cọc 3 giữ đúng thứ tự [3,2,1] | Hanoi 3 + reset |
| `D1-120-H086` | Nâng cao | Kiểu phường Thanh Khê | `L6_H_SMART_GRID_LOAD_SHED` | Sự cố 6kW cắt Điều hòa & Đèn | Bảo vệ Y tế (4kW <= 6kW) sống | Khôi phục [S] bật lại đủ 11kW | Cắt tải + reset |
| `D1-120-H087` | Nâng cao | Kiểu TP Đà Nẵng | `L6_H_ROBOT_BATTERY_SWAP_VS_CHARGE` | Sạc chậm không kịp 4 chuyến/6p | Đổi pin nóng [3] chỉ tốn 1p | Hoàn thành 4 chuyến còn 1p | Đổi pin + reset |
| `D1-120-H088` | Nâng cao | Kiểu phường Thanh Khê | `L6_H_TWO_ROBOT_COOP_LIFT` | Chặn nâng khi mới có Robot A | Hội tụ A=2 & B=2 đồng nâng [3] | Đưa chung về kho 0 hoàn thành | Đồng nâng + reset |
| `D1-120-H089` | Nâng cao | Kiểu TP Đà Nẵng | `L6_H_MULTI_FLOOR_ELEVATOR_SCAN` | Đang lên ưu tiên T3 rồi T4 | Tới T4 đảo chiều xuống T1 | DS đúng [T3, T4, T1] (SCAN) | SCAN + reset |
| `D1-120-H090` | Nâng cao | Kiểu phường Thanh Khê | `L6_H_AMBULANCE_DYNAMIC_REROUTE` | Cố đi đường tắc -> Trễ 6p | Tự đổi Tuyến vòng -> Kịp 4p | Đường thông -> Tuyến ngắn 2p | Tái định tuyến + reset |
| `D1-120-H091` | Nâng cao | Kiểu TP Đà Nẵng | `L6_H_WAREHOUSE_PICK_BATCH_ROUTE` | Đi xen kẽ A1->B1->A2 hết pin | Gom dãy A1->A2->B1 vừa đủ 5 pin | 2 kết cục Hết pin vs Hoàn thành | Gom dãy + reset |
| `D1-120-H092` | Nâng cao | Kiểu phường Thanh Khê | `L6_H_DRONE_RELAY_HANDOFF` | Chặn D1 vượt vùng sóng Km2 | Chuyển kiện tại Km2 từ D1->D2 | D2 giao tới Km4 hoàn thành | Tiếp sức + reset |
| `D1-120-H093` | Nâng cao | Kiểu TP Đà Nẵng | `L6_H_WATER_LOCK_TWO_WAY` | Tàu Lên qua tốn 1 nước (lên Cao) | Tàu Xuống tận dụng ngay mực Cao | Qua 2 chiều chỉ tốn đúng 2 nước | Tiết kiệm nước + reset |
| `D1-120-H094` | Nâng cao | Kiểu phường Thanh Khê | `L6_H_PARCEL_CONVEYOR_DIVERT_CAP` | A & B đầy tự tràn sang Dự phòng | Cả Dự phòng đầy báo Kiện tràn | Xe tải [3] xuất gọn 6 kiện | Cửa dự phòng + reset |
| `D1-120-H095` | Nâng cao | Kiểu TP Đà Nẵng | `L6_H_ROBOT_MAINTENANCE_WINDOW` | Không bảo trì sau 2 ca Dừng chuyền | Luân phiên bảo trì R1 & R2 | Chạy liên tục đủ 4 ca hoàn thành | Bảo trì + reset |
| `D1-120-H096` | Nâng cao | Kiểu phường Thanh Khê | `L6_H_SCHOOL_BUS_PICKUP_CAP_TIME` | Chuyến 1 gom T1+T3 (4/4 ghế) | Trả trường rồi đón T2 (3 HS) | Đón trọn 7 HS đúng hạn 6p | Xe buýt + reset |
| `D1-120-H097` | Nâng cao | Kiểu TP Đà Nẵng | `L6_H_COLD_CHAIN_BACKUP_GEN` | Mất điện không bật máy -> Hỏng kho | Bật máy phát giữ 4°C suốt 2h | Có điện lại giữ an toàn đủ 4h | Máy phát + reset |
| `D1-120-H098` | Nâng cao | Kiểu phường Thanh Khê | `L6_H_AGV_PRIORITY_PREEMPT` | Thường làm 1/2 bị Khẩn chèn | Xong Khẩn tự phục hồi làm nốt Thường | Không mất tiến độ 1/2 trước đó | Ngắt ưu tiên + reset |
| `D1-120-H099` | Nâng cao | Kiểu TP Đà Nẵng | `L6_H_DRONE_SWARM_SPLIT_LOAD` | 7kg -> D1=4,D2=3 (4 pin -> bay OK) | 12kg (2 đợt, 6 pin) bị chặn khi thiếu pin | Sạc [S] lên 6 pin phóng đội thành công | Chia tải + Pin + reset |
| `D1-120-H100` | Nâng cao | Kiểu phường Thanh Khê | `L6_H_AUTO_WAREHOUSE_2D_GRID` | Chặn đi vào trụ (1,1) | Vòng biên tới (2,2) lấy hàng | Quay về (0,0) trả hàng hoàn thành | Lưới 2D + reset |
