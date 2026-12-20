# BẢNG KẾT QUẢ THỬ NGHIỆM THỰC THI LÔ 4 — 47 ĐỀ MÔ PHỎNG KHOA HỌC

- **Tổng hợp Lô 4:** **47/47 ĐẠT (100%)** (cộng 3 đề mẫu cùng dòng = **50/50 ĐẠT** cho toàn dòng `Mô phỏng khoa học`).
- **Phương pháp:** Giải nén trực tiếp từng tệp `D1-120-XXX_DapAn.sb3` từ `tht-d1-120/goi-giao-vien/`, nạp `project.json` và thực thi đồ thị khối Scratch 3 qua `scripts/test_d1_120_runtime.py`, kiểm đủ luồng bình thường, ca biên / rẽ nhánh và khởi động lại sạch.

| Mã đề | Mức độ | Cấu trúc | Nhóm luật | Luồng chính | Ca biên / Rẽ nhánh 1 | Ngoại lệ / Rẽ nhánh 2 | Hoàn thành & Khởi động lại | Kết quả |
|---|---|---|---|---|---|---|---|---|
| `D1-120-E053` | Dễ | Kiểu TP Đà Nẵng | `L4_E_WATER_PHASES` | -10°C -> Rắn; 20°C -> Lỏng | 110°C -> Khí đủ 3 thể | Chuyển thể 2 chiều chính xác | 3 thể + reset sạch | **ĐẠT** |
| `D1-120-E054` | Dễ | Kiểu phường Thanh Khê | `L4_E_MAGNET_POLES` | N-N cùng cực -> Đẩy nhau | N-S khác cực -> Hút nhau | Đảo cực N↔S độc lập | 2 cực + reset sạch | **ĐẠT** |
| `D1-120-E055` | Dễ | Kiểu TP Đà Nẵng | `L4_E_CIRCUIT_SERIES` | Chỉ đóng K1 -> Đèn vẫn tắt | Đóng cả K1 & K2 -> Sáng (AND) | Mở 1 công tắc tắt ngay | AND mạch + reset | **ĐẠT** |
| `D1-120-E056` | Dễ | Kiểu phường Thanh Khê | `L4_E_CIRCUIT_PARALLEL` | 1 nhánh đóng đã SÁNG (I=1A) | 2 nhánh đóng I=2A -> Hoàn thành | Khác hẳn mạch nối tiếp E055 | OR mạch + reset | **ĐẠT** |
| `D1-120-E057` | Dễ | Kiểu TP Đà Nẵng | `L4_E_DENSITY_FLOAT` | 0.5 -> Nổi | 1.0 -> Lơ lửng | 1.5 -> Chìm | 3 trạng thái + reset | **ĐẠT** |
| `D1-120-E058` | Dễ | Kiểu phường Thanh Khê | `L4_E_LEVER_TORQUE` | 2x2=4 < 12 -> Nghiêng trái | 3x4=12 -> Thăng bằng | W2*D2>12 -> Nghiêng phải | Mô-men 12 + reset | **ĐẠT** |
| `D1-120-E059` | Dễ | Kiểu TP Đà Nẵng | `L4_E_PHOTOSYNTHESIS` | Thiếu CO2 không quang hợp | Đủ Sáng + Nước + CO2 tạo Oxy | Đủ 2 lượt chuyển Hoàn thành | Quang hợp + reset | **ĐẠT** |
| `D1-120-E060` | Dễ | Kiểu phường Thanh Khê | `L4_E_MIRROR_ANGLE` | i=30 -> i'=30, hai tia=60° | i=45 -> i'=45, hai tia=90° | Nhập sai báo Sai không đổi góc | Phản xạ + reset | **ĐẠT** |
| `D1-120-E061` | Dễ | Kiểu TP Đà Nẵng | `L4_E_SOUND_PITCH` | 20cm -> Âm cao | 40cm -> Âm vừa | 50cm -> Âm trầm -> Hoàn thành | 3 vùng âm + reset | **ĐẠT** |
| `D1-120-E062` | Dễ | Kiểu phường Thanh Khê | `L4_E_SOIL_PH_NEUTRAL` | pH=4 -> Còn chua | pH=8 -> Quá kiềm (bón quá vôi) | Bón mùn về 7 -> Trung tính | 3 vùng pH + reset | **ĐẠT** |
| `D1-120-E063` | Dễ | Kiểu TP Đà Nẵng | `L4_E_MOON_PHASES` | 1->8->15->22->1 đủ 4 pha | Ngày 15 đúng Trăng tròn | Vượt 28 tự quay về ngày 1 | Chu kỳ + reset | **ĐẠT** |
| `D1-120-E064` | Dễ | Kiểu phường Thanh Khê | `L4_E_SOLAR_CHARGE` | Ngày sạc +20% (40->60%) | Đêm phát xả -15% (60->45%) | Kẹp biên chặt [0..100%] | 4 giờ + reset | **ĐẠT** |
| `D1-120-E065` | Dễ | Kiểu TP Đà Nẵng | `L4_E_SEED_GERMINATE` | Ẩm=3, T=15 dừng phát triển | Đúng biên Ẩm=5, T=20 phát triển | Đủ 3 ngày thuận lợi nảy mầm | Nảy mầm + reset | **ĐẠT** |
| `D1-120-E066` | Dễ | Kiểu phường Thanh Khê | `L4_E_PULLEY_FORCE` | 1 RR: F = 30N (>15N) | 2 RR: F = 15N (<=15N -> Hoàn thành) | Công thức F = 60/(2*RR) | Ròng rọc + reset | **ĐẠT** |
| `D1-120-E067` | Dễ | Kiểu TP Đà Nẵng | `L4_E_PRISM_RGB` | Đỏ + Lục -> Vàng | Đỏ + Lục + Lam -> Trắng | Đảo 3 tia độc lập | RGB + reset sạch | **ĐẠT** |
| `D1-120-E068` | Dễ | Kiểu phường Thanh Khê | `L4_E_THERMAL_BRIDGE` | 50°C -> khe còn 3mm (an toàn) | 60°C -> khe 0mm bật cảnh báo kích | Giảm nhiệt khe tự mở lại | Giãn nở + reset | **ĐẠT** |
| `D1-120-M053` | Trung bình | Kiểu TP Đà Nẵng | `L4_M_WATER_CYCLE_4` | Chặn bốc hơi <30 & ngưng tụ >15 | 35°C bốc hơi -> 15°C ngưng tụ | Qua đủ 4 pha ghi nhật ký | 4 pha + reset | **ĐẠT** |
| `D1-120-M054` | Trung bình | Kiểu phường Thanh Khê | `L4_M_HEAT_CONDUCTION` | 80/20->70/30->60/40->50/50 | Bảo toàn tổng nhiệt = 100°C | Dừng ngay khi cân bằng 50=50 | Cân bằng + reset | **ĐẠT** |
| `D1-120-M055` | Trung bình | Kiểu TP Đà Nẵng | `L4_M_RAMP_FRICTION` | Dốc 1, MS 3 -> Đứng yên (0) | Dốc 3, MS 3 -> Trượt chậm (3) | Dốc 4, MS 3 -> Trượt nhanh (5) | 3 vùng + reset | **ĐẠT** |
| `D1-120-M056` | Trung bình | Kiểu phường Thanh Khê | `L4_M_WATER_FILTER_3` | Sai thứ tự lắp bị chặn lỗi | Đúng Sỏi->Cát->Than hạ đục về 10 | Lưu chuẩn 3 lớp vào DS Tầng lọc | Lọc 3 tầng + reset | **ĐẠT** |
| `D1-120-M057` | Trung bình | Kiểu TP Đà Nẵng | `L4_M_CIRCUIT_FUSE` | 3A+6A=9A > 8A -> Đứt cầu chì | Chưa giảm tải bấm K vẫn khóa | Tắt Quạt (6A<=8A) thay chì K OK | Bảo vệ + reset | **ĐẠT** |
| `D1-120-M058` | Trung bình | Kiểu phường Thanh Khê | `L4_M_GREENHOUSE_CO2` | Phát thải chạm CO2=8 cảnh báo | Trồng cây kéo CO2 về 4 phục hồi | Nhiệt độ biến thiên đồng bộ CO2 | Nhà kính + reset | **ĐẠT** |
| `D1-120-M059` | Trung bình | Kiểu TP Đà Nẵng | `L4_M_FOOD_CHAIN_3` | 3 loài tương tác Cỏ+=4-Thỏ | Trồng thêm Cỏ giữ bền 3 mùa | Cỏ hoặc Thỏ <=0 báo Mất cân bằng | Hệ sinh thái + reset | **ĐẠT** |
| `D1-120-M060` | Trung bình | Kiểu phường Thanh Khê | `L4_M_WIND_TURBINE` | Gió 2 -> 0kW (chưa quay) | Gió 6 -> 40kW (phát điện) | Gió 12 -> 0kW & Phanh bão=1 | 3 vùng gió + reset | **ĐẠT** |
| `D1-120-M061` | Trung bình | Kiểu TP Đà Nẵng | `L4_M_BATTERY_MODE` | Nối tiếp 3 pin -> 9V / 1000mAh | Song song 3 pin -> 3V / 3000mAh | Đảo chế độ cập nhật tức thì | 2 kiểu ghép + reset | **ĐẠT** |
| `D1-120-M062` | Trung bình | Kiểu phường Thanh Khê | `L4_M_ACID_BASE_LITMUS` | pH=7 Tím, pH=5 Đỏ, pH=9 Xanh | Chống trùng màu trong DS | Đủ 3 màu hoàn thành | Quỳ tím + reset | **ĐẠT** |
| `D1-120-M063` | Trung bình | Kiểu TP Đà Nẵng | `L4_M_COMPOST_MIX` | Tuần 1 đạt & hao Oxy về 4 | Oxy=4 (<5) tuần 2 bị hỏng | Đảo trộn +3 Oxy -> Mẻ 2 đạt | Ủ phân + reset | **ĐẠT** |
| `D1-120-M064` | Trung bình | Kiểu phường Thanh Khê | `L4_M_TIDE_ALIGN` | 0°/180° -> Triều cường (9m) | 45° -> Triều vừa (6m) | 90° -> Triều kém (3m) | 3 mức triều + reset | **ĐẠT** |
| `D1-120-M065` | Trung bình | Kiểu TP Đà Nẵng | `L4_M_EROSION_SLOPE` | 2 cây -> xói mòn 10 (>8 Sạt lở) | 3 cây -> xói mòn 7 (<=8 An toàn) | Kẹp chỉ số >= 0 không âm | Chống xói + reset | **ĐẠT** |
| `D1-120-M066` | Trung bình | Kiểu phường Thanh Khê | `L4_M_OSMOSIS_CONC` | Bước 1 chuyển 3 (13% / 7%) | Bước sau giảm dần còn 1 | Đạt cân bằng |11-9|=2 | Khuếch tán + reset | **ĐẠT** |
| `D1-120-M067` | Trung bình | Kiểu TP Đà Nẵng | `L4_M_PENDULUM_PERIOD` | Dây 3 -> Chu kỳ 6s | Tắt dần 40->30->20->10->0° | Dừng hẳn tại 0° không âm | Con lắc + reset | **ĐẠT** |
| `D1-120-M068` | Trung bình | Kiểu phường Thanh Khê | `L4_M_AQUIFER_PUMP` | Bơm 20->14 OK; 14->8 bị chặn | Mưa +5m bổ cập mở lại bơm | Đạt 3 lượt bơm không sụt lún | Nước ngầm + reset | **ĐẠT** |
| `D1-120-H053` | Nâng cao | Kiểu TP Đà Nẵng | `L4_H_PHASE_LATENT_HEAT` | Tại 0°C giữ nguyên T suốt 2 nhịp | Tan hết mới tăng 50°C -> 100°C | Ghi đủ 5 mốc Đường cong nhiệt | Ẩn nhiệt + reset | **ĐẠT** |
| `D1-120-H054` | Nâng cao | Kiểu phường Thanh Khê | `L4_H_ECO_ALGAE_DO` | Phân bón -> Tảo bùng lên 6 | Tảo>=6 kéo Oxy tụt xuống 5 | Sục khí [S] hồi Oxy lên 8 | Cứu hồ + reset | **ĐẠT** |
| `D1-120-H055` | Nâng cao | Kiểu TP Đà Nẵng | `L4_H_VOLCANO_PRESSURE` | Không xả: chạm 90 -> Phun trào | Xả van [V] -25 giữ <90 qua 4 nhịp | 2 kết cục Phun trào vs An toàn | Núi lửa + reset | **ĐẠT** |
| `D1-120-H056` | Nâng cao | Kiểu phường Thanh Khê | `L4_H_STORM_FORMATION` | Biển 25°C không tụt áp | Biển 28°C & Ẩm 85% tụt về 990 (ATNĐ) | Tụt <=970 hình thành Bão mạnh | Bão + reset | **ĐẠT** |
| `D1-120-H057` | Nâng cao | Kiểu TP Đà Nẵng | `L4_H_CIRCUIT_OHM_MIX` | 6V/2Ω -> I=3A nhưng P=18W | 12V/4Ω -> I=3A VÀ P=36W đạt | Tính đồng thời Ohm & Công suất | Ohm + reset | **ĐẠT** |
| `D1-120-H058` | Nâng cao | Kiểu phường Thanh Khê | `L4_H_BUOYANCY_SALINITY` | Nước ngọt 10 -> Chìm đáy | Thêm muối lên 11 -> Lơ lửng | Lên 12 -> Nổi mặt nước | Độ mặn + reset | **ĐẠT** |
| `D1-120-H059` | Nâng cao | Kiểu TP Đà Nẵng | `L4_H_THERMOSTAT_PID` | 31->35->39 tự bật Sưởi (+4) | 39>38 tự chuyển Quạt (-3 -> 36) | Giữ ổn định 2 nhịp -> Hoàn thành | Điều nhiệt + reset | **ĐẠT** |
| `D1-120-H060` | Nâng cao | Kiểu phường Thanh Khê | `L4_H_GEAR_RATIO_TORQUE` | R1=20,R2=10: nhanh nhưng lực 5 | R1=10,R2=20: Tốc 30 & Lực 20 đạt | Đánh đổi nghịch tốc độ – lực kéo | Bánh răng + reset | **ĐẠT** |
| `D1-120-H061` | Nâng cao | Kiểu TP Đà Nẵng | `L4_H_CARBON_FOOTPRINT` | Phát thải tăng lên 14 | Phối Cây(+3) & Pin MT(+5) đạt ròng <=0 | Cân bằng dấu chân Cacbon | Trung hòa + reset | **ĐẠT** |
| `D1-120-H062` | Nâng cao | Kiểu phường Thanh Khê | `L4_H_REFRACTION_MEDIUM` | 10->13: Lệch gần pháp tuyến | 15->13: Lệch xa pháp tuyến | 10->10: Truyền thẳng | Khúc xạ + reset | **ĐẠT** |
| `D1-120-H063` | Nâng cao | Kiểu TP Đà Nẵng | `L4_H_SOLAR_SYSTEM_ORBIT` | Tháng 1..5 hai góc lệch nhau | Đúng Tháng 6 cả hai gặp tại 180° | Xoay vòng mod 360 đồng thời | Giao hội + reset | **ĐẠT** |
| `D1-120-H064` | Nâng cao | Kiểu phường Thanh Khê | `L4_H_VACCINE_HERD` | Tiêm 4/20 (<80%) -> 8 ca lây | Tiêm 16/20 (80%) -> 0 ca lây | Ngưỡng miễn dịch cộng đồng rõ nét | Miễn dịch + reset | **ĐẠT** |
| `D1-120-H065` | Nâng cao | Kiểu TP Đà Nẵng | `L4_H_ENZYME_TEMP_CURVE` | 40°C đạt tốc độ tối ưu = 10 | 70°C (>=60) biến tính -> tốc độ 0 | Hạ nhiệt lại tốc độ vẫn 0 (bất thuận nghịch) | Men + reset | **ĐẠT** |
| `D1-120-H066` | Nâng cao | Kiểu phường Thanh Khê | `L4_H_RAIN_HARVEST_TANK` | Trận 1 xả cặn (bể vẫn 0L) | Trận 2-3 tích 30L an toàn | Trận 4 đầy 40L & ghi 5L tràn | Lọc mưa + reset | **ĐẠT** |
| `D1-120-H067` | Nâng cao | Kiểu TP Đà Nẵng | `L4_H_RIVER_SALINITY_MIX` | Xả 5 -> mặn 6.67‰ bị chặn | Xả 15 -> đúng biên 4‰ đạt | Xả >20 bị báo lãng phí | Đẩy mặn + reset | **ĐẠT** |
