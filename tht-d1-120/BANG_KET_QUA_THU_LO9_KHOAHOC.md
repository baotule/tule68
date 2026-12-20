# BẢNG KẾT QUẢ THỬ NGHIỆM SCRATCH 3 VM — LÔ 9: 50 ĐỀ MÔ PHỎNG KHOA HỌC

- **Phạm vi:** Chạy thực thi đồ thị khối `.sb3` đáp án của đủ **50/50 đề** Lô 9 qua Scratch 3 VM (`scripts/test_d1_120_runtime.py`).
- **Kết quả:** **50/50 ĐẠT (PASS 100%)** — kiểm đủ luồng bình thường, ca biên / rẽ nhánh đối chứng và khởi động lại sạch.

| Mã đề | Mức độ | Cấu trúc | Cơ chế | Ca thử chính 1 | Ca thử biên / đối chứng | Ca thử nhánh / ngoại lệ | Hoàn tất & đặt lại |
|---|---|---|---|---|---|---|---|
| `D1-120-E135` | Dễ | Kiểu TP Đà Nẵng | `L9_E_LENS_MAGNIFY_ZONE` | d=7<10 -> Ảnh ảo kính lúp | d=10 -> Tại tiêu điểm | d=13>10 -> Ảnh thật ngược chiều | Thấu kính + reset |
| `D1-120-E136` | Dễ | Kiểu phường Thanh Khê | `L9_E_HOOKE_SPRING_STRETCH` | 5 quả giãn tuyến tính 10 cm | Quả thứ 6 bị chặn giới hạn đàn hồi | Hỗ trợ tháo quả [2] & reset | Lò xo Hooke + reset |
| `D1-120-E137` | Dễ | Kiểu TP Đà Nẵng | `L9_E_MIRROR_ANGLE_REFLECT` | Góc tới 20° -> góc 2 tia = 40° | Góc tới 40° -> góc 2 tia = 80° | Đúng 2 góc hoàn thành | Phản xạ + reset |
| `D1-120-E138` | Dễ | Kiểu phường Thanh Khê | `L9_E_SOUND_ECHO_DISTANCE` | 100m (<170m) không vang riêng | 170m đủ điều kiện nghe tiếng vang | Đủ cả 2 mốc kiểm chứng | Tiếng vang + reset |
| `D1-120-E139` | Dễ | Kiểu TP Đà Nẵng | `L9_E_STOMATA_OPEN_CLOSE` | Sáng + Đủ nước -> Khí khổng Mở | Sáng + Hạn -> Đóng chống mất nước | Kiểm đủ 2 trạng thái sinh lý | Khí khổng + reset |
| `D1-120-E140` | Dễ | Kiểu phường Thanh Khê | `L9_E_SOLUBILITY_SUGAR_TEMP` | Nước lạnh 3 thìa -> lắng cặn 1 thìa | Đun nóng nâng ngưỡng 5 -> tan sạch cặn | Đặt lại về nước lạnh 0 thìa | Độ tan + reset |
| `D1-120-E141` | Dễ | Kiểu TP Đà Nẵng | `L9_E_FLOAT_SINK_DENSITY` | 6kg/4L chìm trong Nước ngọt (×1) | Cùng vật nổi lên trong Nước muối (×2) | Kiểm đủ Chìm & Nổi hoàn thành | Nổi-Nước muối + reset |
| `D1-120-E142` | Dễ | Kiểu phường Thanh Khê | `L9_E_ECLIPSE_ALIGN_ORDER` | Trăng giữa -> Nhật thực | Trái Đất giữa -> Nguyệt thực | Lệch hàng -> Bình thường đủ 3 | Thiên thực + reset |
| `D1-120-E143` | Dễ | Kiểu TP Đà Nẵng | `L9_E_THERMAL_CONDUCTOR_TEST` | Gỗ 3 nhịp chỉ lên 27°C (cách nhiệt) | Kim loại 3 nhịp lên 36°C (dẫn nhiệt) | So sánh đối chứng đủ 2 vật liệu | Dẫn nhiệt + reset |
| `D1-120-E144` | Dễ | Kiểu phường Thanh Khê | `L9_E_SHADOW_SUN_ANGLE` | Sáng 120cm, Chiều 80cm | Trưa chính ngọ bóng ngắn nhất 20cm | Ghi đủ 3 buổi không trùng | Bóng nắng + reset |
| `D1-120-E145` | Dễ | Kiểu TP Đà Nẵng | `L9_E_FRICTION_SURFACE_SLIDE` | Mặt băng trượt xa 12m quá đà | Giấy nhám ma sát cao dừng 3m (<=4m) | Đối chứng ma sát thấp vs cao | Ma sát + reset |
| `D1-120-E146` | Dễ | Kiểu phường Thanh Khê | `L9_E_PH_LITMUS_COLOR` | pH=15 bị chặn Ngoài thang pH=1 | pH 3->Đỏ, 7->Tím, 11->Xanh | Ghi đủ 3 màu quỳ vào DS | Giấy quỳ + reset |
| `D1-120-E147` | Dễ | Kiểu TP Đà Nẵng | `L9_E_MAGNET_POLE_INTERACT` | N vs Nam châm N -> Đẩy nhau | N vs Sắt -> Hút nhau | N vs Nhựa -> Không tương tác từ | Nam châm 3 vật + reset |
| `D1-120-E148` | Dễ | Kiểu phường Thanh Khê | `L9_E_SEED_GERMINATE_NEEDS` | Thiếu Nước chẩn đoán đúng Thiếu Nước | Đủ Nước + Ấm + Khí -> Nảy mầm xanh | Kiểm đủ ca thiếu & ca đủ | Nảy mầm + reset |
| `D1-120-E149` | Dễ | Kiểu TP Đà Nẵng | `L9_E_LEVER_FULCRUM_BALANCE` | 2kg×3m=6 (<12) -> Nghiêng trái | 3kg×4m=12 (=12) -> Cân bằng | Đối chứng mất cân và cân bằng | Đòn bẩy + reset |
| `D1-120-E150` | Dễ | Kiểu phường Thanh Khê | `L9_E_PULLEY_FORCE_HALVE` | Cố định: 20N × 1m = 20J | Ròng rọc động: 10N × 2m = 20J | Bảo toàn công cơ học = 20J | Ròng rọc + reset |
| `D1-120-M134` | Trung bình | Kiểu TP Đà Nẵng | `L9_M_OPTIC_COLOR_FILTER` | Đỏ + Đỏ -> lọt tia Đỏ | Đỏ + Lục -> Tối đen (hấp thụ hết) | Kiểm chứng đủ lọt màu & hấp thụ | Kính lọc + reset |
| `D1-120-M135` | Trung bình | Kiểu phường Thanh Khê | `L9_M_SPRING_SERIES_PARALLEL` | 20N Nối tiếp -> giãn 4 cm | 20N Song song -> giãn 1 cm (giảm 4 lần) | Đối chứng 2 cách ghép lò xo | Ghép lò xo + reset |
| `D1-120-M136` | Trung bình | Kiểu TP Đà Nẵng | `L9_M_SOLAR_PLANET_ORBIT_YEAR` | Sau 8 nhịp: Thủy quay 4 vòng | Trái Đất 2 vòng, Hỏa 1 vòng | Hội tụ đúng BCNN(2,4,8)=8 | Quỹ đạo + reset |
| `D1-120-M137` | Trung bình | Kiểu phường Thanh Khê | `L9_M_ACID_BASE_NEUTRALIZE` | 2->4->6->8 (vượt sang kiềm) | Nhỏ ngược 1 giọt axit (-1) về đúng pH=7 | Đếm tổng 4 giọt chuẩn độ | Trung hòa pH + reset |
| `D1-120-M138` | Trung bình | Kiểu TP Đà Nẵng | `L9_M_WATER_PHASE_LATENT_HEAT` | -10°C -> 0°C bắt đầu tan đá | 2 nhịp giữ nguyên 0°C (nhiệt ẩn) | Tan sạch mới tăng lên +10°C | Nhiệt ẩn + reset |
| `D1-120-M139` | Trung bình | Kiểu phường Thanh Khê | `L9_M_TRANSPIRATION_BALANCE` | Nắng gắt 2h tụt về 2 -> Héo | Giảm nắng + tưới gốc hồi về 6 | Đặt lại sạch về 4 | Thoát hơi + reset |
| `D1-120-M140` | Trung bình | Kiểu TP Đà Nẵng | `L9_M_SEISMIC_P_S_WAVE_GAP` | 18km: P=3s, S=6s -> trễ 3s (Tức thời) | 42km: P=7s, S=14s -> trễ 7s (Kịp sơ tán) | Kiểm đủ 2 ngưỡng cảnh báo | Sóng P-S + reset |
| `D1-120-M141` | Trung bình | Kiểu phường Thanh Khê | `L9_M_SUBMARINE_BALLAST_DEPTH` | Dằn=3 lặn 10m->15m->20m | Xả về Dằn=2 giữ cân bằng tại 20m | Đặt lại về 10m, Dằn=2 | Tàu ngầm + reset |
| `D1-120-M142` | Trung bình | Kiểu TP Đà Nẵng | `L9_M_POLLINATOR_FLOWER_LOOP` | Phun thuốc: giảm ong, 0 quả kết | Trồng hoa sạch phục hồi 2 ong | 2 mùa thu đủ 4 quả kết | Ong-Hoa + reset |
| `D1-120-M143` | Trung bình | Kiểu phường Thanh Khê | `L9_M_INSULATION_COOLING_RATE` | Cốc mở sau 3 nhịp tụt 35°C | Bình giữ nhiệt sau 3 nhịp giữ 65°C | Không bao giờ nguội dưới 20°C | Giữ nhiệt + reset |
| `D1-120-M144` | Trung bình | Kiểu TP Đà Nẵng | `L9_M_BRAKING_DIST_SPEED_SQ` | V=2 -> S_phanh=2m, Tổng=4m (An toàn) | V=4 -> S_phanh=8m (tăng 4 lần!) | V=6 -> Tổng=24m (>15m nguy hiểm) | Phanh xe + reset |
| `D1-120-M145` | Trung bình | Kiểu phường Thanh Khê | `L9_M_SOIL_EROSION_TREE_COVER` | Đồi trọc 0% mất 6 tấn đất (Sạt lở) | Phủ rừng 100% chỉ mất 2 tấn (An toàn) | Đối chứng vai trò rễ cây | Chống xói mòn + reset |
| `D1-120-M146` | Trung bình | Kiểu TP Đà Nẵng | `L9_M_COMPOST_C_N_RATIO` | 3 Xanh / 1 Nâu -> Quá ướt có mùi | Thêm 2 Lá nâu (3/3) -> Phân mùn chuẩn | Kiểm chặn Quá khô khi Nâu > 2×Xanh | Ủ phân + reset |
| `D1-120-M147` | Trung bình | Kiểu phường Thanh Khê | `L9_M_SOUND_PITCH_STRING_LEN` | Dài 50, Căng 1 -> 10 (Âm trầm) | Dài 20, Căng 2 -> 80 (Âm cao >=70) | Đủ 2 cực trầm & cao | Dây đàn + reset |
| `D1-120-M148` | Trung bình | Kiểu TP Đà Nẵng | `L9_M_SALINITY_FREEZE_POINT` | 0 muối (0°C) tại -4°C -> Đóng băng | 3 muối hạ điểm đông -6°C -> Tan chảy | Chứng minh tác dụng rải muối | Đông đặc + reset |
| `D1-120-M149` | Trung bình | Kiểu phường Thanh Khê | `L9_M_WIND_TURBINE_CUTOFF` | Gió 10 -> phát 20 kW | Gió >=20 tự Phanh bão về 0 kW | Bảo vệ tua-bin khỏi gãy cánh | Tua-bin gió + reset |
| `D1-120-M150` | Trung bình | Kiểu TP Đà Nẵng | `L9_M_CIRCUIT_SHORT_FUSE` | Ấm 6A + Bếp 6A = 12A -> Đứt cầu chì | Chặn thay cầu chì khi vẫn >10A | Giảm còn 8A (Ấm+Quạt) -> Thay OK | Cầu chì + reset |
| `D1-120-H134` | Nâng cao | Kiểu phường Thanh Khê | `L9_H_LENS_IMAGE_EQUATION` | d=5→Ảo, d=10→Vô cực | d=15→Thật lớn, d=20→Bằng vật; đo lặp vẫn 4 | d=25→Thật thu nhỏ; đủ 5 mới hoàn thành | Đặt lại về d=5, danh sách rỗng |
| `D1-120-H135` | Nâng cao | Kiểu TP Đà Nẵng | `L9_H_HOOKE_PLASTIC_HYSTERESIS` | Kéo 4N rồi thả về đúng 0 cm | Kéo 6N (>4N) gây Biến dạng dư 2 cm | Thả về 0N lò xo vẫn dài dư 2 cm | Đàn hồi-Dẻo + reset |
| `D1-120-H136` | Nâng cao | Kiểu phường Thanh Khê | `L9_H_PHOTOSYNTHESIS_LIMITING` | Tăng Sáng lên 8 nhưng Nước=2 -> Oxy vẫn 2 | Tăng Nước lên 6 -> Oxy nhảy lên 6 | Chẩn đoán chuẩn Yếu tố kìm hãm | Liebig + reset |
| `D1-120-H137` | Nâng cao | Kiểu TP Đà Nẵng | `L9_H_CORAL_BLEACHING_RECOVERY` | 32°C làm san hô tụt 40 (Tẩy trắng) | Hạ xuống 28°C trước khi về 0 | 2 tháng phục hồi lên 80 khỏe mạnh | San hô + reset |
| `D1-120-H138` | Nâng cao | Kiểu phường Thanh Khê | `L9_H_SOLUBILITY_COOL_CRYSTAL` | 80°C hòa tan tối đa 60g (chặn 80g) | Làm lạnh về 20°C (trần 20g) | Kết tinh chính xác 40g tinh thể | Kết tinh + reset |
| `D1-120-H139` | Nâng cao | Kiểu TP Đà Nẵng | `L9_H_ORBIT_ECLIPSE_TILT_NODE` | Nút=0 (nghiêng 5°) -> không thiên thực | Nút=1 + Trăng mới -> Nhật thực | Nút=1 + Trăng tròn -> Nguyệt thực | Nút quỹ đạo + reset |
| `D1-120-H140` | Nâng cao | Kiểu phường Thanh Khê | `L9_H_SEISMIC_TRIANGULATE_3` | (3,0) chỉ khớp Trạm 1 (1/2) | (0,3) khớp đồng thời 0²+3²=9 & 4²+3²=25 | Định vị chính xác tâm chấn (0,3) | Định vị 2 trạm + reset |
| `D1-120-H141` | Nâng cao | Kiểu TP Đà Nẵng | `L9_H_PREDATOR_PREY_STEP` | Cỏ=1, Cáo=2: Thỏ giảm dần 8->6->4->2 | Giữ cả 2 loài không tuyệt chủng 3 mùa | Hỗ trợ điều tiết Cáo [2] & Cỏ [1] | Thỏ-Cáo + reset |
| `D1-120-H142` | Nâng cao | Kiểu phường Thanh Khê | `L9_H_GREENHOUSE_ALBEDO_LOOP` | CO2=2 làm tan băng xuống 2 -> +3°C! | Trồng rừng hạ CO2=1 chặn vòng phản hồi | Ổn định khí hậu hoàn thành | Phản xạ băng + reset |
| `D1-120-H143` | Nâng cao | Kiểu TP Đà Nẵng | `L9_H_OSMOSIS_CELL_TONICITY` | Thực vật trong nước ngọt -> Trương an toàn (70) | Nước muối (9) -> Co nguyên sinh (30) | Động vật trong nước ngọt -> Vỡ TB (90) | Thẩm thấu TV-ĐV + reset |
| `D1-120-H144` | Nâng cao | Kiểu phường Thanh Khê | `L9_H_PENDULUM_RESONANCE_PUSH` | Đẩy lệch nhịp (1) giữ biên độ 10 | Đẩy đúng chu kỳ (2) -> 10->30->50 | Cộng hưởng đạt >=50 hoàn thành | Cộng hưởng + reset |
| `D1-120-H145` | Nâng cao | Kiểu TP Đà Nẵng | `L9_H_ACID_RAIN_LIMESTONE_BUF` | 2 trận đầu đệm đá vôi giữ pH=7 | Trận 3 cạn đệm làm pH tụt 5 (Cá nguy) | Rải vôi phục hồi về pH=7 an toàn | Hệ đệm + reset |
| `D1-120-H146` | Nâng cao | Kiểu phường Thanh Khê | `L9_H_THERMAL_EQUILIBRIUM_MIX` | 1 nóng + 1 lạnh = 50°C | 1 nóng + 3 lạnh = 140/4 = 35°C | Cân bằng nhiệt chuẩn theo khối lượng | Pha nước + reset |
| `D1-120-H147` | Nâng cao | Kiểu TP Đà Nẵng | `L9_H_BATTERY_CIRCUIT_OHM_LAMP` | 9V/2Ω = 4.5A (>3A) -> Cháy bóng! | Chặn chạy tiếp cho tới khi bấm [3] thay bóng | Chỉnh R=3Ω (9/3=3A) -> Sáng chuẩn | Định luật Ôm + reset |
| `D1-120-H148` | Nâng cao | Kiểu phường Thanh Khê | `L9_H_WATER_FILTRATION_LAYERS` | Chạy than khi Đục=10 -> Tắc than=1 | [1] Sỏi/Cát (Đục=2) -> [2] Than (Mùi=0) | [G] xác nhận nước sạch hoàn thành | Lọc nước + reset |
| `D1-120-H149` | Nâng cao | Kiểu TP Đà Nẵng | `L9_H_BLOOD_OXYGEN_EXERCISE` | Chạy không thở sâu -> Oxy tụt 90 (Hụt hơi) | Hít thở sâu [2] giữ Oxy >= 92% | Duy trì 2 phút chạy bền an toàn | Hô hấp + reset |
| `D1-120-H150` | Nâng cao | Kiểu phường Thanh Khê | `L9_H_SOLAR_PANEL_TILT_POWER` | Hè tối ưu 15° đạt 100% | Đông đổi sang 45° đạt 100% | Góc sai lệch giảm 2% mỗi độ | Pin Mặt Trời + reset |
