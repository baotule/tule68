#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Ca thử Scratch 3 VM cho 250 đề đợt 2 (Lô 6–10) của D1 · Thi thử 120 phút."""

# ===== Lô 6 =====
def _start_lo6(vm, ex):
    vm.click_flag()
    if ex["style"] == "da_nang":
        assert vm.vars["Trạng thái"] == "Màn chào"
        vm.press_key("space")
    assert vm.vars["Trạng thái"] == "Đang chạy"


def _reset_lo6(vm, ex):
    if ex["style"] == "da_nang":
        vm.press_key("q")
        assert vm.vars["Trạng thái"] == "Màn chào"
        vm.press_key("space")
    else:
        vm.press_key("r")
    assert vm.vars["Trạng thái"] == "Đang chạy"


def test_lo6_vm(vm, ex):
    eng = ex["engine"]
    _start_lo6(vm, ex)

    if eng == "L6_E_RAIL_TOGGLE_TRACK":
        vm.press_key("2"); assert vm.vars["Lệch ghi"] == 1
        vm.press_key("1"); vm.press_key("s"); vm.press_key("2"); vm.press_key("2")
        assert vm.vars["Tàu vào bến"] == 3 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert vm.vars["Hướng ghi"] == "Trái" and vm.vars["Tàu vào bến"] == 0
        return ("Sai ghi báo Lệch ghi=1", "Đảo ghi [S] đón đúng Trái & Phải", "Đủ 3 tàu hoàn thành", "Đảo ghi + reset")

    if eng == "L6_E_BRIDGE_MUTEX_BOAT_CAR":
        vm.press_key("2"); assert vm.vars["Lượt chặn"] == 1
        vm.press_key("1"); vm.press_key("1"); vm.press_key("c"); vm.press_key("2")
        assert vm.vars["Xe qua"] == 2 and vm.vars["Tàu qua"] == 1 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert vm.vars["Cầu quay"] == 0
        return ("Chặn tàu khi cầu cho xe", "Cho 2 xe qua rồi quay cầu cho tàu", "Đủ 2 xe & 1 tàu hoàn thành", "Cầu quay + reset")

    if eng == "L6_E_CHARGE_TWO_BAYS":
        vm.press_key("1"); vm.press_key("1"); vm.press_key("1")
        assert vm.vars["Cổng A"] == 1 and vm.vars["Cổng B"] == 1 and vm.vars["Chờ cổng"] == 1
        vm.press_key("2"); vm.press_key("3"); vm.press_key("1"); vm.press_key("2")
        assert vm.vars["Xe sạc xong"] == 3 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert vm.vars["Cổng A"] == 0 and vm.vars["Xe sạc xong"] == 0
        return ("Cả 2 cổng đầy báo Chờ cổng", "Rút A/B mở cổng cho xe thứ 3", "Sạc xong 3 xe hoàn thành", "2 cổng + reset")

    if eng == "L6_E_CRANE_STACK_LIMIT":
        for _ in range(4): vm.press_key("1")
        assert len(vm.lists["Cột container"]) == 3 and vm.vars["Báo đầy cột"] == 1
        vm.press_key("2"); vm.press_key("2")
        assert vm.vars["Đã xuất"] == 2 and vm.lists["Cột container"] == ["K1"] and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert len(vm.lists["Cột container"]) == 0
        return ("Chặn tầng 4 (Báo đầy=1)", "Bốc đỉnh LIFO K3, K2 còn K1", "Xuất đủ 2 container", "LIFO + reset")

    if eng == "L6_E_PARCEL_WEIGHT_LANE":
        vm.queue_answers(["4", "10", "20"])
        vm.press_key("a"); vm.press_key("a"); vm.press_key("a")
        assert vm.vars["Làn Nhẹ"] == 1 and vm.vars["Làn Vừa"] == 1 and vm.vars["Làn Quá khổ"] == 1 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert vm.vars["Làn Nhẹ"] == 0
        return ("4kg -> Nhẹ, 10kg -> Vừa", "20kg -> Quá khổ", "Đủ 3 làn hoàn thành", "3 làn + reset")

    if eng == "L6_E_ROVER_SLOPE_GEAR":
        vm.press_key("2"); assert vm.vars["Trượt dốc"] == 1
        vm.press_key("1"); vm.press_key("g"); vm.press_key("2")
        assert vm.vars["Tiến độ"] == 4 and vm.vars["Qua dốc"] == 1 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert vm.vars["Hộp số"] == "Nhanh"
        return ("Số Nhanh leo dốc bị trượt", "Đổi Số Mạnh [G] vượt dốc +2", "Đạt Tiến độ 4 & Qua dốc 1", "Hộp số + reset")

    if eng == "L6_E_DRONE_WIND_GUARD":
        vm.press_key("1"); vm.press_key("w"); vm.press_key("1"); vm.press_key("w"); vm.press_key("1")
        assert vm.vars["Chuyến bay"] == 2 and vm.vars["Chuyến hoãn"] == 1 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert vm.vars["Cấp gió"] == 2
        return ("Gió 2 & 4 bay an toàn", "Gió 6 bị hoãn (+1)", "Đủ 2 bay & 1 hoãn hoàn thành", "Gió + reset")

    if eng == "L6_E_SHUTTLE_STOP_CYCLE":
        vm.press_key("1"); assert vm.vars["Mở nhầm trạm"] == 1
        vm.press_key("t"); vm.press_key("t"); vm.press_key("1")  # T3 -> 1
        for _ in range(4): vm.press_key("t")
        vm.press_key("1")  # T3 lần 2 -> Hoàn thành!
        assert vm.vars["Khách xuống đúng"] == 2 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert vm.vars["Trạm hiện tại"] == 1
        return ("Sai trạm báo Mở nhầm=1", "Vòng 1->2->3->4->1 chuẩn", "2 lượt đúng Trạm 3", "Vòng trạm + reset")

    if eng == "L6_E_CONVEYOR_JAM_CLEAR":
        for _ in range(4): vm.press_key("1")  # hộp 3 kẹt, lần 4 bị khóa!
        assert vm.vars["Hộp xong"] == 3 and vm.vars["Kẹt máy"] == 1
        vm.press_key("c"); vm.press_key("1")
        assert vm.vars["Hộp xong"] == 4 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert vm.vars["Mức bụi"] == 0
        return ("Đủ 3 bụi tự khóa Kẹt máy", "Bấm [C] vệ sinh gỡ kẹt", "Chạy tiếp hộp 4 hoàn thành", "Gỡ kẹt + reset")

    if eng == "L6_E_GATE_PASS_CODE":
        vm.queue_answers(["XE9", "XE1", "XE1", "XE2"])
        vm.press_key("a"); vm.press_key("a"); vm.press_key("a"); vm.press_key("a")
        assert vm.vars["Xe từ chối"] == 2 and vm.lists["Xe đã vào"] == ["XE1", "XE2"] and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert len(vm.lists["Xe đã vào"]) == 0
        return ("Từ chối XE9 & trùng XE1", "Cho XE1, XE2 vào DS không trùng", "Đủ 2 xe hoàn thành", "Barie + reset")

    if eng == "L6_E_COLD_DOOR_TIMER":
        vm.press_key("1"); assert vm.vars["Báo quá ấm"] == 1  # cửa đang đóng!
        vm.press_key("d"); vm.press_key("1"); vm.press_key("1"); vm.press_key("1")  # 2->5->8->11 -> 3 kiện!
        assert vm.vars["Kiện lấy"] == 3 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert vm.vars["Nhiệt kho"] == 2
        return ("Đóng cửa bị chặn lấy kiện", "Mở cửa lấy 3 kiện tăng +3°C/kiện", "Đóng cửa bấm [T] làm lạnh -2°C", "Kho lạnh + reset")

    if eng == "L6_E_BOAT_LOCK_CHAMBER":
        vm.press_key("2"); assert vm.vars["Lỗi mở cổng"] == 1
        vm.press_key("1"); vm.press_key("2"); assert vm.vars["Lỗi mở cổng"] == 2  # mực vẫn 0!
        vm.press_key("w"); vm.press_key("2")
        assert vm.vars["Vị trí tàu"] == 2 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert vm.vars["Vị trí tàu"] == 0 and vm.vars["Mực âu"] == 0
        return ("Chặn ra âu khi mực Thấp", "Vào ở 0 -> bơm lên 1 -> ra âu", "Tàu qua thượng lưu hoàn thành", "Âu thuyền + reset")

    if eng == "L6_E_SOLAR_BOT_SHADE":
        vm.press_key("g"); assert vm.vars["Lần tưới"] == 1 and vm.vars["Pin"] == 0
        vm.press_key("2"); vm.press_key("2"); vm.press_key("g"); assert vm.vars["Pin"] == 2  # sạc ở ô 3
        vm.press_key("1"); vm.press_key("1"); vm.press_key("g"); vm.press_key("g")
        assert vm.vars["Lần tưới"] == 3 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert vm.vars["Ô vị trí"] == 1 and vm.vars["Pin"] == 1
        return ("Tưới ô 1 cạn pin về 0", "Sang ô 3 sạc +2 pin (<=3)", "Quay về ô 1 tưới đủ 3 lần", "Robot nắng + reset")

    if eng == "L6_E_MAIL_STAMP_SORT":
        vm.press_key("2"); assert vm.vars["Phân nhầm"] == 1
        vm.press_key("1"); vm.press_key("2"); vm.press_key("1")
        assert vm.vars["Phân đúng"] == 3 and len(vm.lists["Thư chờ"]) == 0 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert len(vm.lists["Thư chờ"]) == 3
        return ("Đẩy sai khay báo Phân nhầm=1", "Xử lý đúng Nội->Tỉnh->Nội", "Sạch hàng đợi hoàn thành", "Chia thư + reset")

    if eng == "L6_E_ELEVATOR_WEIGHT_DOOR":
        vm.press_key("g"); assert vm.vars["Lỗi tải"] == 1  # rỗng 0
        vm.press_key("1"); vm.press_key("1"); vm.press_key("g"); assert vm.vars["Lỗi tải"] == 2  # 6 > 5
        vm.press_key("2"); vm.press_key("g"); vm.press_key("1"); vm.press_key("g")
        assert vm.vars["Chuyến an toàn"] == 2 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert vm.vars["Số người"] == 0
        return ("Chặn rỗng (0) & quá tải (6)", "Giảm về 5 chạy chuyến 1", "Đủ 2 chuyến an toàn", "Thang máy + reset")

    if eng == "L6_E_AGV_CROSSING_SIGNAL":
        vm.press_key("g"); assert vm.vars["Vượt đèn đỏ"] == 1
        vm.press_key("t"); vm.press_key("g")  # Xanh -> 1
        vm.press_key("t"); vm.press_key("g"); assert vm.vars["Phanh gấp"] == 1  # Vàng -> Phanh gấp!
        vm.press_key("t"); vm.press_key("t"); vm.press_key("g")  # Xanh -> 2 -> Hoàn thành!
        assert vm.vars["Qua an toàn"] == 2 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert vm.vars["Đèn giao lộ"] == "Đỏ"
        return ("Đỏ -> Vượt đèn đỏ; Vàng -> Phanh gấp", "Xanh -> Qua an toàn", "Đủ 2 lượt Xanh hoàn thành", "Giao lộ + reset")

    if eng == "L6_M_RAIL_TWO_TRAINS_SIDING":
        vm.press_key("1"); vm.press_key("1")  # A=2
        vm.press_key("2"); assert vm.vars["Chặn đối đầu"] == 1  # B=3->2 bị chặn!
        vm.press_key("s"); vm.press_key("2"); vm.press_key("2"); vm.press_key("2")  # A vào tránh, B về 0!
        vm.press_key("s"); vm.press_key("1")  # A ra khỏi tránh -> A=3 -> Hoàn thành!
        assert vm.vars["Vị trí A"] == 3 and vm.vars["Vị trí B"] == 0 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert vm.vars["Vị trí A"] == 0 and vm.vars["Vị trí B"] == 3
        return ("Chặn đối đầu tại ô 2", "A vào nhánh tránh [S], B qua về 0", "A ra nhánh về 3 hoàn thành", "Tránh tàu + reset")

    if eng == "L6_M_PORT_CRANE_PRIORITY_STACK":
        vm.press_key("2"); assert vm.vars["Lỗi xuất nhầm"] == 1  # đỉnh là Thường!
        vm.press_key("1"); vm.press_key("1"); vm.press_key("2")  # dời 2 Thường -> xuất Khẩn!
        assert vm.vars["Xuất khẩn"] == 1 and len(vm.lists["Cột phụ"]) == 2 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert len(vm.lists["Cột chính"]) == 3
        return ("Xuất đỉnh Thường báo lỗi", "Dời 2 Thường sang Cột phụ", "Lấy Khẩn ở đáy thành công", "Cẩu 2 cột + reset")

    if eng == "L6_M_CHARGE_POWER_CAP":
        vm.press_key("1"); vm.press_key("2"); vm.press_key("2")  # A=6, B=4 -> thử tăng B=6 (12>10 -> chặn!)
        assert vm.vars["Công suất A"] == 6 and vm.vars["Công suất B"] == 4 and vm.vars["Chặn quá tải"] == 1
        for _ in range(3): vm.press_key("t")  # A:3->6, B:2->4->6 -> Hoàn thành!
        assert vm.vars["Pin A"] == 6 and vm.vars["Pin B"] == 6 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert vm.vars["Pin A"] == 0
        return ("Chặn 6+6=12kW > 10kW", "Chạy tổ hợp 6kW + 4kW = 10kW", "Đầy cả 2 xe sau 3 nhịp", "Lưới sạc + reset")

    if eng == "L6_M_SORT_TWO_STAGE_BELT":
        vm.press_key("1"); vm.press_key("2"); vm.press_key("1")
        for _ in range(3): vm.press_key("3")
        assert vm.vars["Số loại"] == 1 and len(vm.lists["Đã duyệt"]) == 2
        vm.press_key("4"); assert vm.vars["Thùng xuất"] == 1 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert len(vm.lists["Đã duyệt"]) == 0
        return ("Loại hàng Lỗi (Số loại=1)", "Giữ 2 hàng Tốt sang Đã duyệt", "Đóng thùng [4] hoàn thành", "2 công đoạn + reset")

    if eng == "L6_M_ROVER_FUEL_RELAY_DEPOT":
        vm.press_key("1"); vm.press_key("3"); vm.press_key("2"); vm.press_key("4")  # thả 1 ở Km1, về Km0 nạp đầy 3!
        assert vm.vars["Kho Km1"] == 1 and vm.vars["Xăng xe"] == 3
        vm.press_key("1"); vm.press_key("4"); assert vm.vars["Xăng xe"] == 3  # tới Km1 lấy lại 1 bình -> đầy 3!
        vm.press_key("1"); vm.press_key("1"); vm.press_key("1")  # Km1->2->3->4!
        assert vm.vars["Km hiện tại"] == 4 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert vm.vars["Km hiện tại"] == 0 and vm.vars["Kho Km1"] == 0
        return ("Thả dự phòng ở Km1 (bình 3)", "Về Km0 nạp đầy -> lấy lại ở Km1", "Đủ 4 xăng tới Km4", "Trạm xăng + reset")

    if eng == "L6_M_DRONE_BATTERY_PAYLOAD":
        vm.press_key("2"); vm.press_key("g"); assert vm.vars["Pin"] == 6 and vm.vars["Tổng kg giao"] == 3
        vm.press_key("g"); assert vm.vars["Chặn thiếu pin"] == 1 and vm.vars["Pin"] == 6  # 6-5=1 < 2 dự phòng -> chặn!
        vm.press_key("1"); vm.press_key("g"); vm.press_key("g")  # 6-2=4, 4-2=2 (>=2!) -> 5kg -> Hoàn thành!
        assert vm.vars["Pin"] == 2 and vm.vars["Tổng kg giao"] == 5 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert vm.vars["Pin"] == 11 and vm.vars["Tổng kg giao"] == 0
        return ("Chặn gói 3kg khi pin còn 6 (6-5<2)", "Đổi sang 2 gói 1kg vừa đúng dự phòng 2", "Giao đủ 5kg không cạn dự phòng", "Pin tải + reset")

    if eng == "L6_M_BRIDGE_QUEUE_FAIRNESS":
        vm.press_key("1")  # Chờ Bắc = 3, Nam = 2
        vm.press_key("g"); vm.press_key("g"); vm.press_key("g")  # xe 3 cùng chiều Bắc khi Nam chờ -> bị ép nhường!
        assert vm.vars["Ép nhường chiều"] == 1 and vm.vars["Đã qua cầu"] == 2
        vm.press_key("c"); vm.press_key("g"); vm.press_key("g")
        assert vm.vars["Đã qua cầu"] == 4 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert vm.vars["Đã qua cầu"] == 0
        return ("Chặn xe 3 liên tiếp khi Nam chờ", "Đổi chiều [C] giải tỏa Nam", "Qua đủ 4 xe công bằng", "Chống đói + reset")

    if eng == "L6_M_LOCKER_SIZE_FIT":
        vm.press_key("2"); vm.press_key("2"); assert vm.vars["Tủ Vừa"] == 0 and vm.vars["Tủ Lớn"] == 0
        vm.press_key("3"); assert vm.vars["Từ chối cỡ"] == 1  # hết Tủ Lớn!
        vm.press_key("1"); assert vm.vars["Đã gửi"] == 3 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert vm.vars["Tủ Lớn"] == 1
        return ("Kiện Vừa tràn sang Tủ Lớn", "Chặn Kiện Lớn khi hết Tủ Lớn", "Kiện Nhỏ vào Tủ Nhỏ đủ 3 kiện", "Best-fit + reset")

    if eng == "L6_M_SWEEPER_BIN_EMPTY":
        for _ in range(4): vm.press_key("1")  # thùng đầy 3 -> lần 4 báo đầy!
        assert vm.vars["Thùng robot"] == 3 and vm.vars["Báo đầy thùng"] == 1
        vm.press_key("2"); vm.press_key("3"); vm.press_key("2"); vm.press_key("1"); vm.press_key("1")
        assert vm.vars["Rác sân"] == 0 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert vm.vars["Rác sân"] == 5
        return ("Chặn quét khi thùng đầy 3", "Về Trạm xả [2]->[3] rồi ra sân", "Quét sạch 5 rác hoàn thành", "Robot rác + reset")

    if eng == "L6_M_COOLING_TRUCK_STOPS":
        vm.press_key("1"); vm.press_key("1"); vm.press_key("1")  # 2->5->8(>6 bị chặn!)
        assert vm.vars["Điểm đã giao"] == 2 and vm.vars["Báo quá nhiệt"] == 1
        vm.press_key("2"); vm.press_key("1")  # nén -3 về 5 <=6 -> giao điểm 3!
        assert vm.vars["Điểm đã giao"] == 3 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert vm.vars["Dầu lạnh"] == 2
        return ("Nhiệt 8°C (>6°C) chặn mở cửa", "Bật nén lạnh [2] về 5°C (-1 dầu)", "Giao đủ 3 điểm an toàn", "Xe lạnh + reset")

    if eng == "L6_M_AGV_CONFLICT_ZONE":
        vm.press_key("1"); vm.press_key("2"); assert vm.vars["Chặn va chạm"] == 1  # A đang chiếm -> chặn B!
        vm.press_key("1"); vm.press_key("2"); vm.press_key("2"); vm.press_key("1"); vm.press_key("1")
        assert vm.vars["Lượt A"] == 2 and vm.vars["Lượt B"] == 1 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert vm.vars["Chiếm vùng"] == "Trống"
        return ("Chặn B khi A chiếm vùng giữa", "A ra giải phóng rồi B vào/ra", "Đủ 2 lượt A & 1 lượt B", "Vùng độc quyền + reset")

    if eng == "L6_M_WAREHOUSE_EXPIRY_FEFO":
        vm.press_key("2"); assert vm.vars["Lỗi FEFO"] == 1  # còn Lô 2N!
        vm.press_key("1"); vm.press_key("1"); vm.press_key("2")
        assert vm.vars["Xuất chuẩn"] == 3 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert vm.vars["Lô Hạn 2N"] == 2
        return ("Chặn xuất Lô 7N khi còn Lô 2N", "Hết 2 thùng 2N mới mở Lô 7N", "Xuất chuẩn đủ 3 thùng", "FEFO + reset")

    if eng == "L6_M_BOT_WATER_FERTILIZE_SEQ":
        vm.press_key("2"); assert vm.vars["Lỗi bón khô"] == 1
        for _ in range(3):
            vm.press_key("1"); vm.press_key("2")
        assert vm.vars["Chậu xong"] == 3 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert vm.vars["Chậu xong"] == 0
        return ("Bón khi đất khô báo lỗi", "Tưới [1] -> Bón [2] tự đặt khô chậu mới", "Xong đủ 3 chậu chuẩn", "Tưới-bón + reset")

    if eng == "L6_M_FERRY_CAR_BIKE_DECK":
        vm.press_key("1"); vm.press_key("1"); vm.press_key("2")  # 6 ô & 10t -> từ chối xe máy!
        assert vm.vars["Bị từ chối"] == 1 and vm.vars["Số xe"] == 2
        _reset_lo6(vm, ex)
        vm.press_key("1"); vm.press_key("2"); vm.press_key("2"); vm.press_key("g")  # 5 ô, 7t, 3 xe -> Hoàn thành!
        assert vm.vars["Số xe"] == 3 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert vm.vars["Ô đã dùng"] == 0
        return ("2 Ô tô đầy 6 ô & 10t chặn thêm", "1 Ô tô + 2 Xe máy (5 ô, 7t)", "Xuất bến đủ 3 xe", "Phà 2 ràng buộc + reset")

    if eng == "L6_M_PRINTER_INK_PAPER_DUAL":
        vm.press_key("2"); vm.press_key("1"); assert vm.vars["Thiếu vật tư"] == 1  # hết mực!
        vm.press_key("4"); vm.press_key("1"); vm.press_key("3"); vm.press_key("1")
        assert vm.vars["Trang in"] == 3 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert vm.vars["Giấy"] == 2 and vm.vars["Mực"] == 2
        return ("In ảnh hết mực chặn in tiếp", "Nạp Mực [4] & Giấy [3] hợp lý", "In đủ 3 trang hoàn thành", "Máy in + reset")

    if eng == "L6_M_ROBOT_TASK_DEADLINE":
        vm.press_key("2"); vm.press_key("1")  # Làm B(2h) trước -> A xong lúc 3h > 2h -> Trễ hạn!
        assert vm.vars["Trễ hạn"] == 1 and vm.vars["Đúng hạn"] == 1
        _reset_lo6(vm, ex)
        vm.press_key("1"); vm.press_key("2")  # Làm A(1h<=2) trước -> B(3h<=4) -> Cả 2 Đúng hạn!
        assert vm.vars["Đúng hạn"] == 2 and vm.vars["Trễ hạn"] == 0 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert vm.vars["Giờ hiện tại"] == 0
        return ("B trước A: A trễ hạn (3h>2h)", "A trước B: cả 2 đúng hạn (1h,3h)", "Minh họa rõ thuật toán EDF", "EDF + reset")

    if eng == "L6_M_PARCEL_RETURN_BUFFER":
        vm.press_key("1"); vm.press_key("2"); vm.press_key("1")
        for _ in range(3): vm.press_key("3")  # giao 2, 1 Mờ mã sang Khay sửa!
        assert vm.vars["Đã giao"] == 2 and len(vm.lists["Khay sửa mã"]) == 1
        vm.press_key("4"); vm.press_key("3")
        assert vm.vars["Đã giao"] == 3 and vm.vars["Đã sửa mã"] == 1 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert len(vm.lists["Khay sửa mã"]) == 0
        return ("Đẩy kiện Mờ mã sang Khay sửa", "Sửa [4] trả lại Hàng chờ", "Quét lại [3] giao đủ 3 kiện", "Tái định tuyến + reset")

    if eng == "L6_H_RAIL_DEADLOCK_PREVENTION":
        vm.press_key("1"); vm.press_key("2"); assert vm.vars["Cảnh báo kẹt"] == 1  # A=1, B=2 chặn!
        vm.press_key("3"); vm.press_key("2"); vm.press_key("2")  # A vào tránh, B qua 1->0!
        vm.press_key("3"); vm.press_key("1")  # A ra -> A=2 -> Hoàn thành!
        assert vm.vars["Ray A"] == 2 and vm.vars["Ray B"] == 0 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert vm.vars["Ray A"] == 0 and vm.vars["Nhánh tránh"] == "Trống"
        return ("Chặn đối đầu tại ô 1", "Đưa A vào nhánh tránh, B về 0", "A ra nhánh về 2 đổi chỗ sạch", "Khóa chết + reset")

    if eng == "L6_H_CRANE_TOWER_SORT_3":
        # Hanoi 3-disk optimal 7 moves: 1->3 (2), 1->2 (1), 3->2 (6), 1->3 (2), 2->1 (4), 2->3 (3), 1->3 (2)
        vm.press_key("2"); vm.press_key("2")  # thử đặt 2 lên 1 -> Lỗi đè nặng!
        assert vm.vars["Lỗi đè nặng"] == 1
        for k in ("1", "6", "2", "4", "3", "2"):
            vm.press_key(k)
        assert vm.lists["Cọc 3"] == ["3", "2", "1"] and vm.vars["Số bước"] == 7 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert vm.lists["Cọc 1"] == ["3", "2", "1"] and len(vm.lists["Cọc 3"]) == 0
        return ("Chặn đặt nặng (2) lên nhẹ (1)", "Giải tối ưu 7 bước sang Cọc 3", "Cọc 3 giữ đúng thứ tự [3,2,1]", "Hanoi 3 + reset")

    if eng == "L6_H_SMART_GRID_LOAD_SHED":
        vm.press_key("e")
        assert vm.vars["Nguồn lưới"] == 6 and vm.vars["Y tế (4kW)"] == 1 and vm.vars["Đèn (3kW)"] == 0 and vm.vars["Điều hòa (4kW)"] == 0 and vm.vars["Tổng tải"] == 4
        vm.press_key("s")
        assert vm.vars["Tổng tải"] == 11 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert vm.vars["Nguồn lưới"] == 11 and vm.vars["Đã cắt tải"] == 0
        return ("Sự cố 6kW cắt Điều hòa & Đèn", "Bảo vệ Y tế (4kW <= 6kW) sống", "Khôi phục [S] bật lại đủ 11kW", "Cắt tải + reset")

    if eng == "L6_H_ROBOT_BATTERY_SWAP_VS_CHARGE":
        # 2 trips (pin 4->0, min 6->4) -> swap hot (pin 4, min 3, DP 0) -> 2 trips (pin 0, min 1) -> 4 trips!
        vm.press_key("1"); vm.press_key("1"); vm.press_key("3"); vm.press_key("1"); vm.press_key("1")
        assert vm.vars["Chuyến xong"] == 4 and vm.vars["Phút còn"] == 1 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert vm.vars["Pin dự phòng"] == 1 and vm.vars["Phút còn"] == 6
        return ("Sạc chậm không kịp 4 chuyến/6p", "Đổi pin nóng [3] chỉ tốn 1p", "Hoàn thành 4 chuyến còn 1p", "Đổi pin + reset")

    if eng == "L6_H_TWO_ROBOT_COOP_LIFT":
        vm.press_key("1"); vm.press_key("1"); vm.press_key("3"); assert vm.vars["Lỗi nâng đơn"] == 1  # thiếu B!
        vm.press_key("2"); vm.press_key("2"); vm.press_key("3"); assert vm.vars["Đang cùng nâng"] == 1
        vm.press_key("4"); vm.press_key("4")
        assert vm.vars["Vị trí A"] == 0 and vm.vars["Vị trí B"] == 0 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert vm.vars["Vị trí B"] == 4
        return ("Chặn nâng khi mới có Robot A", "Hội tụ A=2 & B=2 đồng nâng [3]", "Đưa chung về kho 0 hoàn thành", "Đồng nâng + reset")

    if eng == "L6_H_MULTI_FLOOR_ELEVATOR_SCAN":
        vm.press_key("t"); vm.press_key("t"); vm.press_key("t")
        assert vm.lists["Thứ tự phục vụ"] == ["T3", "T4", "T1"] and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert vm.vars["Tầng hiện tại"] == 2 and len(vm.lists["Thứ tự phục vụ"]) == 0
        return ("Đang lên ưu tiên T3 rồi T4", "Tới T4 đảo chiều xuống T1", "DS đúng [T3, T4, T1] (SCAN)", "SCAN + reset")

    if eng == "L6_H_AMBULANCE_DYNAMIC_REROUTE":
        vm.press_key("b"); vm.press_key("2"); assert vm.vars["Thời gian (p)"] == 6 and "Trễ" in vm.vars["Kết quả cấp cứu"]
        _reset_lo6(vm, ex)
        vm.press_key("b"); vm.press_key("1"); assert vm.vars["Thời gian (p)"] == 4 and "Đổi tuyến kịp" in vm.vars["Kết quả cấp cứu"]
        _reset_lo6(vm, ex)
        vm.press_key("1"); assert vm.vars["Thời gian (p)"] == 2
        _reset_lo6(vm, ex); assert vm.vars["Tắc tuyến ngắn"] == 0
        return ("Cố đi đường tắc -> Trễ 6p", "Tự đổi Tuyến vòng -> Kịp 4p", "Đường thông -> Tuyến ngắn 2p", "Tái định tuyến + reset")

    if eng == "L6_H_WAREHOUSE_PICK_BATCH_ROUTE":
        vm.press_key("1"); vm.press_key("3"); vm.press_key("2")  # A1(-1)->B1(-3)->A2(cần 3 > 1 -> Hết pin!)
        assert vm.vars["Trạng thái"] == "Hết pin"
        _reset_lo6(vm, ex)
        vm.press_key("1"); vm.press_key("2"); vm.press_key("3")  # A1(-1)->A2(-1)->B1(-3) = 5 vừa đủ!
        assert vm.vars["Pin"] == 0 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert vm.vars["Pin"] == 5
        return ("Đi xen kẽ A1->B1->A2 hết pin", "Gom dãy A1->A2->B1 vừa đủ 5 pin", "2 kết cục Hết pin vs Hoàn thành", "Gom dãy + reset")

    if eng == "L6_H_DRONE_RELAY_HANDOFF":
        vm.press_key("1"); vm.press_key("1"); vm.press_key("1"); assert vm.vars["Lỗi tầm sóng"] == 1  # D1 chặn vượt 2!
        vm.press_key("2"); vm.press_key("2"); vm.press_key("3"); assert vm.vars["Giữ kiện"] == "D2"
        vm.press_key("4"); vm.press_key("4")
        assert vm.vars["Vị trí D2"] == 4 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert vm.vars["Giữ kiện"] == "D1"
        return ("Chặn D1 vượt vùng sóng Km2", "Chuyển kiện tại Km2 từ D1->D2", "D2 giao tới Km4 hoàn thành", "Tiếp sức + reset")

    if eng == "L6_H_WATER_LOCK_TWO_WAY":
        vm.press_key("1"); vm.press_key("w"); vm.press_key("1")  # Tàu Lên vào(0)->bơm(1,-1 nước)->ra!
        vm.press_key("2"); vm.press_key("w"); vm.press_key("2")  # Tàu Xuống vào ngay ở 1->xả(0,-1 nước)->ra!
        assert vm.vars["Nước hồ"] == 0 and vm.vars["Xong Lên"] == 1 and vm.vars["Xong Xuống"] == 1 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert vm.vars["Nước hồ"] == 2
        return ("Tàu Lên qua tốn 1 nước (lên Cao)", "Tàu Xuống tận dụng ngay mực Cao", "Qua 2 chiều chỉ tốn đúng 2 nước", "Tiết kiệm nước + reset")

    if eng == "L6_H_PARCEL_CONVEYOR_DIVERT_CAP":
        vm.press_key("1"); vm.press_key("1"); vm.press_key("1"); vm.press_key("2"); vm.press_key("2"); vm.press_key("2")  # A=2, B=2, DP=2
        vm.press_key("1"); assert vm.vars["Kiện tràn"] == 1  # cả A & DP đầy!
        vm.press_key("3"); assert vm.vars["Tổng xuất"] == 6 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert vm.vars["Tổng xuất"] == 0
        return ("A & B đầy tự tràn sang Dự phòng", "Cả Dự phòng đầy báo Kiện tràn", "Xe tải [3] xuất gọn 6 kiện", "Cửa dự phòng + reset")

    if eng == "L6_H_ROBOT_MAINTENANCE_WINDOW":
        vm.press_key("t"); vm.press_key("t"); assert vm.vars["Trạng thái"] == "Dừng chuyền"  # quên bảo trì -> 2 máy = 0!
        _reset_lo6(vm, ex)
        vm.press_key("1"); vm.press_key("t"); vm.press_key("2"); vm.press_key("t"); vm.press_key("1"); vm.press_key("t"); vm.press_key("t")
        assert vm.vars["Ca chạy"] == 4 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert vm.vars["Bền R1"] == 2
        return ("Không bảo trì sau 2 ca Dừng chuyền", "Luân phiên bảo trì R1 & R2", "Chạy liên tục đủ 4 ca hoàn thành", "Bảo trì + reset")

    if eng == "L6_H_SCHOOL_BUS_PICKUP_CAP_TIME":
        # Chuyến 1: T1(2HS,1p) + T3(2HS,1p) -> Trả(1p, 4HS, còn 3p) -> Chuyến 2: T2(3HS,2p) -> Trả(1p, 7HS, còn 0p)!
        vm.press_key("1"); vm.press_key("3"); vm.press_key("4"); assert vm.vars["HS tới trường"] == 4 and vm.vars["Phút còn"] == 3
        vm.press_key("2"); vm.press_key("4")
        assert vm.vars["HS tới trường"] == 7 and vm.vars["Phút còn"] == 0 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert vm.vars["Ghế trống"] == 4 and vm.vars["Phút còn"] == 6
        return ("Chuyến 1 gom T1+T3 (4/4 ghế)", "Trả trường rồi đón T2 (3 HS)", "Đón trọn 7 HS đúng hạn 6p", "Xe buýt + reset")

    if eng == "L6_H_COLD_CHAIN_BACKUP_GEN":
        vm.press_key("e"); vm.press_key("t"); vm.press_key("t")  # 4->7->10 >8 -> Hỏng kho lạnh!
        assert vm.vars["Trạng thái"] == "Hỏng kho lạnh"
        _reset_lo6(vm, ex)
        vm.press_key("e"); vm.press_key("p"); vm.press_key("t"); vm.press_key("t")  # chạy máy phát 2h (hết 2 NL), giữ 4°C
        vm.press_key("e"); vm.press_key("p"); vm.press_key("t"); vm.press_key("t")  # có điện lại, tắt máy phát, đủ 4h!
        assert vm.vars["Giờ an toàn"] == 4 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert vm.vars["Nhiên liệu"] == 2
        return ("Mất điện không bật máy -> Hỏng kho", "Bật máy phát giữ 4°C suốt 2h", "Có điện lại giữ an toàn đủ 4h", "Máy phát + reset")

    if eng == "L6_H_AGV_PRIORITY_PREEMPT":
        vm.press_key("1"); vm.press_key("t"); assert vm.vars["Tiến độ Thường"] == 1
        vm.press_key("2"); assert vm.vars["Việc đang làm"] == "Khẩn"
        vm.press_key("t"); assert vm.vars["Xong Khẩn"] == 1 and vm.vars["Việc đang làm"] == "Thường" and vm.vars["Tiến độ Thường"] == 1  # tự phục hồi!
        vm.press_key("t"); assert vm.vars["Xong Thường"] == 1 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert vm.vars["Tiến độ Thường"] == 0
        return ("Thường làm 1/2 bị Khẩn chèn", "Xong Khẩn tự phục hồi làm nốt Thường", "Không mất tiến độ 1/2 trước đó", "Ngắt ưu tiên + reset")

    if eng == "L6_H_DRONE_SWARM_SPLIT_LOAD":
        vm.queue_answers(["7", "12"])
        vm.press_key("a"); assert vm.vars["Tải D1"] == 4 and vm.vars["Tải D2"] == 3 and vm.vars["Pin cần"] == 4
        vm.press_key("g"); assert vm.vars["Pin trạm"] == 2 and vm.vars["Đơn đã xử lý"] == 1
        vm.press_key("a"); assert vm.vars["Tải D1"] == 4 and vm.vars["Tải D2"] == 4 and vm.vars["Số đợt bay"] == 2 and vm.vars["Pin cần"] == 6
        vm.press_key("g"); assert vm.vars["Thiếu pin"] == 1  # Pin trạm=2 < 6 -> chặn!
        vm.press_key("s"); vm.press_key("g")  # sạc +4 -> Pin trạm=6 -> bay được!
        assert vm.vars["Đơn đã xử lý"] == 2 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert vm.vars["Pin trạm"] == 6 and vm.vars["Đơn đã xử lý"] == 0
        return ("7kg -> D1=4,D2=3 (4 pin -> bay OK)", "12kg (2 đợt, 6 pin) bị chặn khi thiếu pin", "Sạc [S] lên 6 pin phóng đội thành công", "Chia tải + Pin + reset")

    if eng == "L6_H_AUTO_WAREHOUSE_2D_GRID":
        vm.press_key("1"); vm.press_key("2"); assert vm.vars["Chạm cột"] == 1 and vm.vars["Ô X"] == 1 and vm.vars["Ô Y"] == 0  # chặn (1,1)!
        vm.press_key("1"); vm.press_key("2"); vm.press_key("2"); assert vm.vars["Có hàng"] == 1  # (2,2)!
        vm.press_key("3"); vm.press_key("3"); vm.press_key("4"); vm.press_key("4")  # về (0,0) qua (0,2)->(0,0)!
        assert vm.vars["Ô X"] == 0 and vm.vars["Ô Y"] == 0 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo6(vm, ex); assert vm.vars["Có hàng"] == 0
        return ("Chặn đi vào trụ (1,1)", "Vòng biên tới (2,2) lấy hàng", "Quay về (0,0) trả hàng hoàn thành", "Lưới 2D + reset")

    raise ValueError(f"Missing Lô 6 VM test for {eng}")


# ===== Lô 7 =====
def _start_lo7(vm, ex):
    vm.click_flag()
    if ex["style"] == "da_nang":
        assert vm.vars["Trạng thái"] == "Màn chào"
        vm.press_key("space")
    assert vm.vars["Trạng thái"] == "Đang chạy"


def _reset_lo7(vm, ex):
    if ex["style"] == "da_nang":
        vm.press_key("q")
        assert vm.vars["Trạng thái"] == "Màn chào"
        vm.press_key("space")
    else:
        vm.press_key("r")
    assert vm.vars["Trạng thái"] == "Đang chạy"


def test_lo7_vm(vm, ex):
    eng = ex["engine"]
    _start_lo7(vm, ex)

    if eng == "L7_E_FRAC_UNIT_COMPARE":
        vm.press_key("g"); assert vm.vars["Kết luận"] == "PS1 > PS2" and vm.vars["Thử Lớn"] == 1
        vm.press_key("1"); vm.press_key("1"); vm.press_key("1"); vm.press_key("g")  # Mẫu1=5 > Mẫu2=4 -> PS1 < PS2
        assert vm.vars["Kết luận"] == "PS1 < PS2" and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert vm.vars["Mẫu 1"] == 2
        return ("1/2 > 1/4 (mẫu nhỏ lớn hơn)", "1/5 < 1/4", "Đủ cả 2 chiều > và <", "Phân số + reset")

    if eng == "L7_E_CLOCK_ADD_MINUTES":
        vm.press_key("1"); assert vm.vars["Giờ"] == 8 and vm.vars["Phút"] == 0
        vm.press_key("3"); assert vm.vars["Giờ"] == 7 and vm.vars["Phút"] == 45 and vm.vars["Lần mượn giờ"] == 1
        vm.press_key("1"); vm.press_key("2"); vm.press_key("2")
        assert vm.vars["Giờ"] == 9 and vm.vars["Phút"] == 0 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert vm.vars["Giờ"] == 7 and vm.vars["Phút"] == 45 and vm.vars["Lần mượn giờ"] == 0
        return ("7:45 + 15p -> 8:00 (nhớ 1h)", "8:00 - 15p -> 7:45 (mượn 1h)", "Cộng tiếp về đúng 9:00", "Đồng hồ 2 chiều + reset")

    if eng == "L7_E_COMPASS_8_TURN":
        vm.press_key("1"); vm.press_key("1"); vm.press_key("g"); assert vm.vars["Mục tiêu"] == "Tây"
        vm.press_key("1"); vm.press_key("g"); assert vm.vars["Hướng"] == "Tây" and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert vm.vars["Hướng"] == "Bắc"
        return ("Quay +180° chốt hướng Nam", "Quay +90° sang Tây hoàn thành", "Hỗ trợ quay trái [2] mod 360", "La bàn + reset")

    if eng == "L7_E_EVEN_ODD_SUM_RULE":
        vm.press_key("g"); assert vm.vars["Tính chẵn lẻ"] == "Chẵn"
        vm.press_key("1"); vm.press_key("g"); assert vm.vars["Tính chẵn lẻ"] == "Lẻ" and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert vm.vars["Số A"] == 2
        return ("2+4=6 -> Chẵn", "3+4=7 -> Lẻ", "Chứng minh đủ 2 quy luật", "Chẵn lẻ + reset")

    if eng == "L7_E_TONE_MARK_CLASSIFY":
        vm.press_key("2"); assert vm.vars["Sai thanh"] == 1
        vm.press_key("1"); vm.press_key("1"); vm.press_key("2")
        assert vm.vars["Đúng thanh"] == 3 and len(vm.lists["Thẻ thanh"]) == 0 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert len(vm.lists["Thẻ thanh"]) == 3
        return ("Chọn sai nhóm báo Sai thanh", "'ba', 'bà' nhóm 1; 'bá' nhóm 2", "Dọn sạch 3 thẻ thanh điệu", "Thanh điệu + reset")

    if eng == "L7_E_PLACE_VALUE_BUILD":
        vm.press_key("1"); vm.press_key("1"); vm.press_key("2"); vm.press_key("2"); vm.press_key("2"); vm.press_key("3")
        assert vm.vars["Số tạo thành"] == 231 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert vm.vars["Số tạo thành"] == 0
        return ("2 Trăm + 3 Chục + 1 ĐV = 231", "Mỗi hàng xoay vòng 0..9", "Chạm đúng 231 hoàn thành", "Hàng số + reset")

    if eng == "L7_E_MAP_SCALE_DISTANCE":
        vm.press_key("1"); vm.press_key("1"); vm.press_key("2")  # 3 cm * 200 = 600 cm!
        assert vm.vars["Thực tế (cm)"] == 600 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert vm.vars["Thực tế (cm)"] == 100
        return ("Đổi 3 cm × tỉ lệ 1:200 = 600 cm", "Cập nhật tức thì khi đổi tỉ lệ", "Chạm đúng 600 cm hoàn thành", "Tỉ lệ + reset")

    if eng == "L7_E_LEAP_YEAR_CHECK":
        vm.queue_answers(["2024", "2025"])
        vm.press_key("a"); assert vm.vars["Số ngày"] == 366 and vm.vars["Loại năm"] == "Năm nhuận"
        vm.press_key("a"); assert vm.vars["Số ngày"] == 365 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert vm.vars["Thử Nhuận"] == 0
        return ("2024 mod 4==0 -> 366 ngày", "2025 mod 4==1 -> 365 ngày", "Kiểm chứng đủ cả 2 loại năm", "Năm nhuận + reset")

    if eng == "L7_E_TRIANGLE_PERIMETER_TYPE":
        vm.press_key("1"); vm.press_key("g"); assert vm.vars["Loại tam giác"] == "Tam giác cân"  # 4,4,5
        vm.press_key("1"); vm.press_key("2"); vm.press_key("g"); assert vm.vars["Loại tam giác"] == "Tam giác đều" and vm.vars["Trạng thái"] == "Hoàn thành"  # 5,5,5
        _reset_lo7(vm, ex); assert vm.vars["Cạnh A"] == 3
        return ("(4,4,5) -> Tam giác cân", "(5,5,5) -> Tam giác đều", "Phân biệt đủ Đều/Cân/Thường", "Tam giác + reset")

    if eng == "L7_E_UNIT_CONVERT_KM_M":
        vm.press_key("1"); vm.press_key("g"); assert vm.vars["Đánh giá"] == "Thiếu"
        for _ in range(6): vm.press_key("2")  # +1500m -> tự đổi 1km + 500m => 2km 500m = 2500m!
        assert vm.vars["Km"] == 2 and vm.vars["Mét lẻ"] == 500 and vm.vars["Tổng mét"] == 2500
        vm.press_key("g"); assert vm.vars["Đánh giá"] == "Vừa đúng 2500m" and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert vm.vars["Tổng mét"] == 0
        return ("1000m bị đánh giá Thiếu", "6×250m tự cuốn 1000m -> +1km thành 2km 500m", "[G] xác nhận Vừa đúng 2500m", "Đổi đơn vị + reset")

    if eng == "L7_E_WORD_CLASS_SORT":
        vm.press_key("h"); assert vm.vars["Gợi ý"] == "Chỉ hoạt động" and vm.vars["Lượt gợi ý"] == 1
        vm.press_key("1"); assert vm.vars["Nhầm từ loại"] == 1
        vm.press_key("2"); vm.press_key("1"); vm.press_key("3"); vm.press_key("1")
        assert vm.vars["Đúng từ loại"] == 4 and len(vm.lists["Thẻ từ"]) == 0 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert len(vm.lists["Thẻ từ"]) == 4 and vm.vars["Lượt gợi ý"] == 2
        return ("[H] gợi ý trừ Lượt gợi ý (2->1)", "Chặn xếp nhầm từ loại", "'chạy','bàn','đẹp','mèo' sạch 4 thẻ", "Từ loại + reset")

    if eng == "L7_E_MULTIPLES_OF_3_AND_5":
        vm.queue_answers(["15", "9"])
        vm.press_key("a"); assert vm.vars["Nhãn chia hết"] == "Bội chung 15"
        vm.press_key("a"); assert vm.vars["Nhãn chia hết"] == "Bội 3" and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert vm.vars["Thấy Bội 15"] == 0
        return ("15 -> ưu tiên Bội chung 15", "9 -> Bội 3", "Đủ cả Bội 15 và Bội 3", "Bội số + reset")

    if eng == "L7_E_HALF_DOUBLE_MACHINE":
        vm.press_key("1"); vm.press_key("1"); assert vm.vars["Giá trị"] == 16 and vm.vars["Đạt 16"] == 1
        vm.press_key("2"); assert vm.vars["Giá trị"] == 8 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert vm.vars["Giá trị"] == 4
        return ("4 -> 8 -> 16 (nhân đôi)", "16 / 2 = 8 -> Hoàn thành", "Chặn chia đôi số lẻ", "Nhân/chia đôi + reset")

    if eng == "L7_E_SYMMETRY_AXIS_COUNT":
        vm.queue_answers(["4", "2"])
        vm.press_key("a"); vm.press_key("t"); vm.press_key("a")
        assert vm.vars["Số hình đúng"] == 2 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert vm.vars["Hình hiện tại"] == "Hình vuông"
        return ("Hình vuông: 4 trục đúng", "Chữ nhật: 2 trục đúng", "Đổi hình xoay vòng 3 loại", "Đối xứng + reset")

    if eng == "L7_E_DIV_REMAINDER_GROUP":
        vm.press_key("g"); assert vm.vars["Số nhóm"] == 4 and vm.vars["Số dư"] == 2 and vm.vars["Thử Dư"] == 1
        vm.press_key("1"); vm.press_key("1"); vm.press_key("1"); vm.press_key("g")  # 3->4->5->2: 14/2=7 dư 0!
        assert vm.vars["Số nhóm"] == 7 and vm.vars["Số dư"] == 0 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert vm.vars["Cỡ nhóm"] == 3
        return ("14 chia 3 = 4 dư 2", "14 chia 2 = 7 dư 0 (chia hết)", "Đủ cả 2 ca có dư & chia hết", "Chia dư + reset")

    if eng == "L7_E_SEASON_MONTH_MATCH":
        vm.queue_answers(["2", "5", "5", "11"])
        for _ in range(4): vm.press_key("a")
        assert vm.lists["Mùa đã học"] == ["Xuân", "Hạ", "Đông"] and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert len(vm.lists["Mùa đã học"]) == 0
        return ("T2->Xuân, T5->Hạ (chống trùng)", "T11->Đông đủ 3 mùa", "Xóa DS sạch khi đặt lại", "4 mùa + reset")

    if eng == "L7_E_STEP_CODE_TRACE":
        vm.press_key("1"); vm.press_key("1"); vm.press_key("1"); vm.press_key("2"); vm.press_key("g")  # 10+10+10-5=25!
        assert vm.vars["Vị trí Cua"] == 25 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert len(vm.lists["Lệnh"]) == 0
        return ("Nạp [+10,+10,+10,-5]", "Vòng lặp [G] tính đúng 25", "Xóa DS Lệnh khi đặt lại", "Vòng lặp lệnh + reset")

    if eng == "L7_M_FRAC_REDUCE_GCD":
        vm.press_key("1"); assert vm.vars["Tử số"] == 6 and vm.vars["Mẫu số"] == 9
        vm.press_key("1"); assert vm.vars["Lỗi chia sai"] == 1  # 9 lẻ không chia 2!
        vm.press_key("2"); assert vm.vars["Tử số"] == 2 and vm.vars["Mẫu số"] == 3 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert vm.vars["Tử số"] == 12
        return ("12/18 chia 2 -> 6/9", "Chặn chia 2 khi mẫu 9 lẻ", "6/9 chia 3 -> 2/3 tối giản", "Rút gọn + reset")

    if eng == "L7_M_FRAC_ADD_SAME_DENOM":
        vm.press_key("g"); assert vm.vars["Lỗi chưa quy đồng"] == 1
        vm.press_key("1"); vm.press_key("2"); vm.press_key("g")
        assert vm.vars["Tử tổng"] == 5 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert vm.vars["Mẫu 1"] == 2 and vm.vars["Mẫu 2"] == 3
        return ("Chặn cộng khi Mẫu 2 ≠ 3", "Quy đồng về 3/6 và 2/6", "Cộng [G] ra Tử tổng = 5", "Quy đồng + reset")

    if eng == "L7_M_CLOCK_ELAPSED_TIME":
        vm.queue_answers(["100", "120"])
        vm.press_key("a"); assert vm.vars["Sai"] == 1  # 10:05 - 8:20 = 105p, nhập 100 sai
        vm.press_key("1"); vm.press_key("a")  # 10:20 - 8:20 = 120p -> đúng!
        assert vm.vars["Phút chênh"] == 120 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert vm.vars["Giờ kết thúc"] == 10 and vm.vars["Phút kết thúc"] == 5
        return ("10:05-8:20=105p (nhập 100 sai)", "+15p thành 10:20 -> 120p đúng", "Tính qua mốc mượn 60p chuẩn", "Thời lượng + reset")

    if eng == "L7_M_PRIME_SIEVE_TEST":
        vm.queue_answers(["7", "9"])
        vm.press_key("a"); assert vm.vars["Số ước"] == 2 and vm.vars["Thấy Nguyên tố"] == 1
        vm.press_key("a"); assert vm.vars["Số ước"] == 3 and vm.vars["Thấy Hợp số"] == 1 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert vm.vars["Thấy Nguyên tố"] == 0
        return ("7 có đúng 2 ước -> Nguyên tố", "9 có 3 ước -> Hợp số", "Vòng lặp repeat(N) chạy chuẩn", "Nguyên tố + reset")

    if eng == "L7_M_ROMAN_NUMERAL_ADD":
        vm.press_key("1"); vm.press_key("1"); vm.press_key("1"); vm.press_key("1"); assert vm.vars["Lỗi lặp I"] == 1
        _reset_lo7(vm, ex)
        vm.press_key("3"); vm.press_key("2"); vm.press_key("1"); vm.press_key("1")  # XVII = 17!
        assert vm.vars["Chuỗi La Mã"] == "XVII" and vm.vars["Giá trị"] == 17 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert vm.vars["Chuỗi La Mã"] == ""
        return ("Chặn viết 4 chữ I liên tiếp", "Ghép 'XVII' = 17 hoàn thành", "Cập nhật đồng bộ chuỗi & số", "La Mã + reset")

    if eng == "L7_M_AREA_PERIMETER_OPT":
        for _ in range(3): vm.press_key("1")  # 1->2->3->4 -> 4x4=16!
        assert vm.vars["Chiều dài"] == 4 and vm.vars["Chiều rộng"] == 4 and vm.vars["Diện tích"] == 16 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert vm.vars["Chiều dài"] == 1 and vm.vars["Diện tích"] == 7
        return ("1×7=7 -> 2×6=12 -> 3×5=15", "4×4=16 đạt diện tích cực đại", "Dài + Rộng luôn bảo toàn = 8", "Cực đại + reset")

    if eng == "L7_M_COORDINATE_QUADRANT":
        vm.press_key("g"); vm.press_key("1"); vm.press_key("g"); vm.press_key("2"); vm.press_key("g")  # I, II, III!
        assert vm.lists["Góc đã thăm"] == ["I", "II", "III"] and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert len(vm.lists["Góc đã thăm"]) == 0
        return ("(+1,+1)->I; (-1,+1)->II", "(-1,-1)->III đủ 3 góc phần tư", "Chống trùng trong DS Góc đã thăm", "Tọa độ + reset")

    if eng == "L7_M_BINARY_4BIT_BUILD":
        vm.press_key("1"); vm.press_key("3"); vm.press_key("4"); assert vm.vars["Thập phân"] == 11 and vm.vars["Mục tiêu"] == 13
        vm.press_key("2"); vm.press_key("3"); assert vm.vars["Thập phân"] == 13 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert vm.vars["Mục tiêu"] == 11 and vm.vars["Thập phân"] == 0
        return ("1011 = 11 -> chuyển mục tiêu 13", "1101 = 13 -> Hoàn thành", "4 bit trọng số 8-4-2-1", "Nhị phân + reset")

    if eng == "L7_M_WORD_CHAIN_RULE":
        vm.press_key("2"); assert vm.vars["Lỗi nối"] == 1  # đang cần 'N', chọn 'MAI' sai!
        vm.press_key("1"); vm.press_key("2"); vm.press_key("3")
        assert vm.lists["Chuỗi từ"] == ["AN", "NAM", "MAI", "IN"] and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert vm.lists["Chuỗi từ"] == ["AN"]
        return ("Chặn nối sai chữ cái đầu", "AN -> NAM -> MAI -> IN chuẩn", "Ghi đủ 4 từ vào DS Chuỗi từ", "Nối từ + reset")

    if eng == "L7_M_BALANCE_EQUATION_X":
        vm.press_key("2"); assert vm.vars["Lỗi bước giải"] == 1  # chặn chia 2 trước khi trừ 3!
        vm.press_key("1"); vm.press_key("2")
        assert vm.vars["Hệ số X"] == 1 and vm.vars["Vế phải"] == 4 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert vm.vars["Hằng trái"] == 3 and vm.vars["Vế phải"] == 11
        return ("Chặn chia 2 trước khi trừ 3", "Trừ 3 còn 2X=8 -> Chia 2 ra X=4", "Đảm bảo thứ tự giải phương trình", "Phương trình + reset")

    if eng == "L7_M_SPEED_TIME_DIST":
        vm.press_key("1"); vm.press_key("2"); vm.press_key("g")  # V=6, Ngược gió=1 -> (6-2)*3=12 < 18 -> Lỗi=1!
        assert vm.vars["Quãng đường (km)"] == 12 and vm.vars["Lỗi mục tiêu"] == 1
        vm.press_key("1"); vm.press_key("g")  # V=8, Ngược gió=1 -> (8-2)*3=18 & T=3 <= 3 -> Hoàn thành!
        assert vm.vars["Quãng đường (km)"] == 18 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert vm.vars["Vận tốc (km/h)"] == 4 and vm.vars["Ngược gió"] == 1
        return ("Ngược gió -2 km/h: 6×3 chỉ còn 12 km", "Tăng V=8 -> (8-2)×3 = 18 km đạt chuẩn", "Kiểm đồng thời Ngược gió, S>=18 & T<=3", "Chuyển động + reset")

    if eng == "L7_M_CAESAR_SHIFT_DECODE":
        vm.press_key("g"); assert vm.vars["Thử sai"] == 1  # K=1 -> (1, 0) != (9, 8)
        vm.press_key("1"); vm.press_key("1"); vm.press_key("g")  # K=3 -> (9, 8) -> Hoàn thành!
        assert vm.vars["Khóa dịch K"] == 3 and vm.vars["Giải 1"] == 9 and vm.vars["Giải 2"] == 8 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert vm.vars["Khóa dịch K"] == 1
        return ("K=1 -> (1, 0) bấm [G] báo Thử sai=1", "K=3 -> (9, 8) cuốn âm chuẩn cả 2 số", "Hỗ trợ xoay khóa 2 chiều [1]/[2]", "Mật mã 2 số + reset")

    if eng == "L7_M_PERCENT_DISCOUNT_CALC":
        vm.queue_answers(["180", "150"])
        vm.press_key("a"); vm.press_key("1"); vm.press_key("a")  # 10%->180k, 25%->150k!
        assert vm.vars["Đúng mức"] == 2 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert vm.vars["Mức giảm (%)"] == 10
        return ("Giảm 10% của 200k = 180k", "Giảm 25% của 200k = 150k", "Đúng 2 mức hoàn thành", "Phần trăm + reset")

    if eng == "L7_M_CALENDAR_DAY_OF_WEEK":
        vm.queue_answers(["6", "10"])
        vm.press_key("a"); assert vm.vars["Thứ kết quả"] == 8 and vm.vars["Thấy Chủ Nhật"] == 1
        vm.press_key("a"); assert vm.vars["Thứ kết quả"] == 5 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert vm.vars["Thấy Chủ Nhật"] == 0
        return ("T2 + 6 ngày = 8 (Chủ Nhật)", "T2 + 10 ngày = Thứ 5", "Phép toán mod 7 chuẩn lịch", "Lịch tuần + reset")

    if eng == "L7_M_SEQUENCE_FIBONACCI":
        for _ in range(4): vm.press_key("t")
        assert vm.lists["Dãy số"] == ["1", "1", "2", "3", "5", "8"] and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert vm.lists["Dãy số"] == ["1", "1"]
        return ("Khởi đầu [1, 1]", "4 bước tạo [1,1,2,3,5,8]", "Cộng động 2 phần tử cuối DS", "Fibonacci + reset")

    if eng == "L7_M_SET_INTERSECTION_VENN":
        vm.press_key("1"); vm.press_key("4"); assert vm.vars["Sai tập giao"] == 2
        vm.press_key("2"); vm.press_key("3")
        assert vm.lists["Giao A∩B"] == ["Vẽ", "Nhạc"] and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert len(vm.lists["Giao A∩B"]) == 0
        return ("Toán & Bơi không thuộc giao", "Vẽ & Nhạc thuộc cả A và B", "DS Giao A∩B = ['Vẽ','Nhạc']", "Biểu đồ Ven + reset")

    if eng == "L7_M_ANGLE_TRIANGLE_SUM":
        vm.press_key("g"); assert vm.vars["Thấy Vuông"] == 1  # 30-60-90
        vm.press_key("1"); vm.press_key("g"); assert vm.vars["Góc A"] == 60 and vm.vars["Góc B"] == 60 and vm.vars["Góc C"] == 60 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert vm.vars["Góc A"] == 30
        return ("30°-60°-90° -> Tam giác vuông", "60°-60°-60° -> Tam giác đều", "Giữ bất biến tổng 3 góc = 180°", "3 góc + reset")

    if eng == "L7_H_ADAPTIVE_QUIZ_ENGINE":
        vm.queue_answers(["5", "5", "99", "5", "5", "12", "12", "18"])
        vm.press_key("a"); vm.press_key("a"); assert vm.vars["Cấp độ"] == 2  # thăng lên Cấp 2!
        vm.press_key("a"); assert vm.vars["Cấp độ"] == 1 and vm.vars["Lần hạ cấp"] == 1  # sai -> hạ về C1!
        for _ in range(5): vm.press_key("a")  # C1(2 đúng)->C2(2 đúng)->C3(18)->Hoàn thành!
        assert vm.vars["Cấp độ"] == 3 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert vm.vars["Cấp độ"] == 1 and vm.vars["Lần hạ cấp"] == 0
        return ("2 đúng liên tiếp thăng C1->C2", "Trả lời sai tự hạ cấp C2->C1", "Chinh phục C3 (18) hoàn thành", "Thích nghi + reset")

    if eng == "L7_H_GCD_EUCLID_STEPS":
        vm.press_key("s"); assert vm.vars["Số A"] == 18 and vm.vars["Số B"] == 48
        vm.press_key("t"); assert vm.vars["Số A"] == 48 and vm.vars["Số B"] == 18 and vm.vars["Lần hoán đổi"] == 1
        vm.press_key("t"); assert vm.vars["Số A"] == 18 and vm.vars["Số B"] == 12
        vm.press_key("t"); assert vm.vars["Số A"] == 12 and vm.vars["Số B"] == 6
        vm.press_key("t"); assert vm.vars["Số A"] == 6 and vm.vars["Số B"] == 0 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert vm.vars["Số A"] == 48 and len(vm.lists["Bước Euclid"]) == 0
        return ("Đảo (18,48) tự hoán đổi thành (48,18)", "(48,18)->(18,12)->(12,6)->(6,0)", "Dừng tại B=0 trả ƯCLN = 6", "Ơ-clit + reset")

    if eng == "L7_H_BINARY_SEARCH_GUESS":
        vm.queue_answers(["20", "8", "12", "10", "11"])
        vm.press_key("a"); assert vm.vars["Ngoài khoảng"] == 1 and vm.vars["Lượt đoán"] == 0  # 20 > 16 chặn!
        vm.press_key("a"); assert vm.vars["Cận dưới"] == 9  # 8 < 11 -> [9..16]
        vm.press_key("a"); assert vm.vars["Cận trên"] == 11  # 12 > 11 -> [9..11]
        vm.press_key("a"); assert vm.vars["Cận dưới"] == 11  # 10 < 11 -> [11..11]
        vm.press_key("a"); assert vm.vars["Trạng thái"] == "Hoàn thành" and vm.vars["Lượt đoán"] == 4
        _reset_lo7(vm, ex); assert vm.vars["Cận dưới"] == 1 and vm.vars["Cận trên"] == 16
        return ("Chặn đoán ngoài khoảng [1..16]", "Thu hẹp [9..16]->[9..11]->[11..11]", "Tìm đúng 11 trong đúng 4 lượt", "Nhị phân + reset")

    if eng == "L7_H_WATER_JUG_4L_PUZZLE":
        # Solution: Fill 5L [1] -> Pour 5->3 [5] (2,3) -> Empty 3L [4] (2,0) -> Pour 5->3 [5] (0,2) -> Fill 5L [1] (5,2) -> Pour 5->3 [5] (4,3) -> WIN!
        for k in ("1", "5", "4", "5", "1", "5"):
            vm.press_key(k)
        assert vm.vars["Bình 5L"] == 4 and vm.vars["Bình 3L"] == 3 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert vm.vars["Bình 5L"] == 0 and vm.vars["Bình 3L"] == 0
        return ("(5,0)->(2,3)->(2,0)->(0,2)", "(5,2)->rót 1L sang 3L còn (4,3)", "Đong chính xác 4L trong 6 bước", "Đong nước + reset")

    if eng == "L7_H_STACK_BRACKET_CHECK":
        vm.press_key("2"); vm.press_key("1"); vm.press_key("g"); assert vm.vars["Kết luận ngoặc"] == "Sai: đóng trước mở"
        _reset_lo7(vm, ex)
        vm.press_key("1"); vm.press_key("1"); vm.press_key("2"); vm.press_key("g"); assert vm.vars["Kết luận ngoặc"] == "Sai: thiếu ngoặc đóng"
        _reset_lo7(vm, ex)
        vm.press_key("1"); vm.press_key("1"); vm.press_key("2"); vm.press_key("2"); vm.press_key("g")
        assert vm.vars["Kết luận ngoặc"] == "Hợp lệ" and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert vm.vars["Độ sâu"] == 0
        return ("')(' bắt lỗi đóng sớm (<0)", "'(()' báo thiếu ngoặc đóng", "'(())' Độ sâu=0 -> Hợp lệ", "Ngoặc + reset")

    if eng == "L7_H_SORT_BUBBLE_PASS_4":
        # [4,2,3,1] -> (1)[2,4,3,1] -> (2)[2,3,4,1] -> (3)[2,3,1,4] -> (2)[2,1,3,4] -> (1)[1,2,3,4] (5 swaps!)
        for k in ("1", "2", "3", "2", "1"):
            vm.press_key(k)
        assert vm.vars["A"] == 1 and vm.vars["B"] == 2 and vm.vars["C"] == 3 and vm.vars["D"] == 4 and vm.vars["Số hoán đổi"] == 5 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert vm.vars["A"] == 4 and vm.vars["D"] == 1
        return ("Hoán đổi cặp kề khi trái > phải", "5 lần đổi đưa [4,2,3,1]->[1,2,3,4]", "Không đổi khi cặp đã tăng dần", "Nổi bọt + reset")

    if eng == "L7_H_COIN_CHANGE_GREEDY":
        vm.queue_answers(["75", "47", "28"])
        vm.press_key("a"); assert vm.vars["Lỗi nhập"] == 1 and vm.vars["Lần đổi"] == 0
        vm.press_key("a")  # 47k with cap (1x20, 2x10, 3x5): 1x20 + 2x10 + 1x5 + 2x1 = 6 tờ!
        assert vm.vars["Tờ 20k"] == 1 and vm.vars["Tờ 10k"] == 2 and vm.vars["Tờ 5k"] == 1 and vm.vars["Tờ 1k"] == 2 and vm.vars["Tổng tờ"] == 6
        vm.press_key("a")  # 28k: 1x20 + 0x10 + 1x5 + 3x1 = 5 tờ!
        assert vm.vars["Tờ 20k"] == 1 and vm.vars["Tờ 5k"] == 1 and vm.vars["Tờ 1k"] == 3 and vm.vars["Tổng tờ"] == 5 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert vm.vars["Lần đổi"] == 0
        return ("Chặn 75k (>60k)", "47k trần 1×20k -> 1×20+2×10+1×5+2×1", "28k -> 5 tờ hoàn thành", "Đổi tiền có trần + reset")

    if eng == "L7_H_TURTLE_LOOP_POLYGON":
        vm.queue_answers(["90", "120", "90"])
        vm.press_key("a"); assert "Hở hình" in vm.vars["Kết quả vẽ"]  # 3*90=270 < 360
        vm.press_key("a"); assert vm.vars["Hình khép kín"] == 1  # 3*120=360
        vm.press_key("1"); vm.press_key("a")  # 4*90=360 -> Hoàn thành!
        assert vm.vars["Hình khép kín"] == 2 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert vm.vars["Số cạnh"] == 3
        return ("3×90°=270° -> Hở hình", "3×120°=360° & 4×90°=360° chuẩn", "Vòng lặp repeat(N) cộng dồn góc", "Đa giác + reset")

    if eng == "L7_H_FRAC_COMPARE_CROSS":
        vm.press_key("g"); assert vm.vars["Quan hệ"] == "="  # 1/3 == 2/6
        vm.press_key("1"); vm.press_key("g"); assert vm.vars["Quan hệ"] == ">"  # 2/3 > 2/6
        vm.press_key("2"); vm.press_key("2"); vm.press_key("2"); vm.press_key("g")  # 2/3 < 5/6!
        assert vm.vars["Quan hệ"] == "<" and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert vm.vars["Tử 1"] == 1
        return ("1/3 = 2/6 (6=6)", "2/3 > 2/6 (12>6)", "2/3 < 5/6 (12<15) đủ 3 dấu", "Tích chéo + reset")

    if eng == "L7_H_PROGRAM_ROBOT_QUEUE":
        vm.press_key("1"); vm.press_key("2"); vm.press_key("2"); vm.press_key("g")  # 0->1->3(BẪY!)->5 -> thất bại & xóa DS!
        assert vm.vars["Dính bẫy"] == 1 and vm.vars["Trạng thái"] == "Đang chạy" and len(vm.lists["Chương trình"]) == 0
        vm.press_key("2"); vm.press_key("2"); vm.press_key("1"); vm.press_key("g")  # 0->2->4->5 (nhảy qua bẫy 3!) -> Hoàn thành!
        assert vm.vars["Ô Cua"] == 5 and vm.vars["Dính bẫy"] == 0 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert vm.vars["Ô Cua"] == 0
        return ("1->3(bẫy)->5 bị hủy & xóa DS", "2->4->5 nhảy qua bẫy 3 thành công", "Thực thi trọn bộ lệnh repeat(len)", "Lập trình Cua + reset")

    if eng == "L7_H_DEC_TO_BIN_CONVERT":
        vm.queue_answers(["40"])
        vm.press_key("a"); assert vm.vars["Lỗi nhập"] == 1 and vm.vars["Số đang chia"] == 13
        for _ in range(4): vm.press_key("t")  # 13->6(1)->3(0)->1(1)->0(1) => "1101", 3 bit 1!
        assert vm.vars["Chuỗi nhị phân"] == "1101" and vm.vars["Số bit 1"] == 3 and vm.vars["Số đang chia"] == 0 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert vm.vars["Số đang chia"] == 13 and vm.vars["Chuỗi nhị phân"] == ""
        return ("Chặn nhập 40 (>31)", "13 -> ghép ngược chuẩn '1101'", "Đếm chính xác 3 bit 1 & reset", "Chia 2 + reset")

    if eng == "L7_H_MAGIC_SQUARE_2X2_SUM":
        vm.press_key("g"); assert vm.vars["Số ràng buộc đạt"] == 0
        for _ in range(4): vm.press_key("1")  # B=5
        for _ in range(3): vm.press_key("2")  # C=4
        for _ in range(2): vm.press_key("3")  # D=3
        vm.press_key("g"); assert vm.vars["Số ràng buộc đạt"] == 4 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert vm.vars["Ô B"] == 1
        return ("(1,1,1) đạt 0/4 ràng buộc", "(B=5,C=4,D=3) đạt đủ 4/4 tổng", "4 số 2,5,4,3 thỏa cả hàng & cột", "Bảng 2×2 + reset")

    if eng == "L7_H_SPELLING_RULE_NG_NGH":
        vm.press_key("1"); assert vm.vars["Lỗi luật i/e/ê"] == 1  # 'ê' phải là 'ngh'!
        vm.press_key("2"); vm.press_key("1"); vm.press_key("2"); vm.press_key("1")
        assert vm.vars["Chuỗi đúng"] == 4 and len(vm.lists["Vần thử"]) == 0 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert len(vm.lists["Vần thử"]) == 4
        return ("Sai luật i/e/ê tăng lỗi & về 0 chuỗi", "nghê, nga, nghi, ngô chuẩn 4/4", "Xóa sạch DS Vần thử hoàn thành", "Chính tả + reset")

    if eng == "L7_H_LOGIC_TRUTH_TABLE_GATE":
        vm.press_key("g"); assert vm.vars["Đầu ra"] == 0 and vm.vars["Ghi mức 0"] == 1  # (0,0,1)->0
        vm.press_key("3"); vm.press_key("g"); assert vm.vars["Đầu ra"] == 1 and vm.vars["Ghi mức 1"] == 1  # (0,0,0)->1
        vm.press_key("1"); vm.press_key("2"); vm.press_key("3"); vm.press_key("g")  # (1,1,1)->1 -> Hoàn thành!
        assert vm.vars["Ghi mức 1"] == 2 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert len(vm.lists["Bảng chân trị"]) == 0
        return ("(0,0,1)->0; (0,0,0)->1", "(1,1,1)->1 đủ bảng chân trị", "Chống trùng dòng trong DS bảng", "Cổng logic + reset")

    if eng == "L7_H_PATH_COST_DP_TRIANGLE":
        vm.press_key("1"); vm.press_key("2"); assert vm.vars["Tổng điểm"] == 11 and vm.vars["Đạt cực đại"] == 0  # Tham lam 2+5+4=11
        _reset_lo7(vm, ex)
        vm.press_key("2"); vm.press_key("2"); assert vm.vars["Tổng điểm"] == 14 and vm.vars["Đạt cực đại"] == 1 and vm.vars["Trạng thái"] == "Hoàn thành"  # DP 2+3+9=14!
        _reset_lo7(vm, ex); assert vm.vars["Tổng điểm"] == 2
        return ("Nhánh tham lam 2+5+4 = 11", "Nhánh nhìn xa 2+3+9 = 14 (Cực đại!)", "2 kết quả đối chứng tham lam vs tối ưu", "Tam giác số + reset")

    if eng == "L7_H_BASE_CLOCK_ALARM_WRAP":
        # 22:40 (N0) -> +50p (23:30, N0) -> +50p (00:20, N1!) -> Hoàn thành! Also test wrap back:
        vm.press_key("1"); assert vm.vars["Giờ"] == 23 and vm.vars["Phút"] == 30 and vm.vars["Ngày"] == 0
        vm.press_key("2"); assert vm.vars["Giờ"] == 23 and vm.vars["Phút"] == 0  # 23:30 - 30p = 23:00
        vm.press_key("1"); vm.press_key("1"); vm.press_key("2")  # 23:50 -> 00:40 (N1) -> 00:10 (N1)
        assert vm.vars["Ngày"] == 1 and vm.vars["Giờ"] == 0 and vm.vars["Phút"] == 10
        _reset_lo7(vm, ex)
        vm.press_key("1"); vm.press_key("1")  # 22:40 -> 23:30 -> 00:20 (Ngày 1) -> Hoàn thành!
        assert vm.vars["Ngày"] == 1 and vm.vars["Giờ"] == 0 and vm.vars["Phút"] == 20 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo7(vm, ex); assert vm.vars["Ngày"] == 0 and vm.vars["Giờ"] == 22
        return ("Cuốn qua 24:00 tăng Ngày +1", "Trừ 30p lùi giờ không âm", "Đạt đúng Ngày 1 · 00:20", "24h cuốn + reset")

    raise ValueError(f"Missing Lô 7 VM test for {eng}")


# ===== Lô 8 =====
def _start_lo8(vm, ex):
    vm.click_flag()
    if ex["style"] == "da_nang":
        assert vm.vars["Trạng thái"] == "Màn chào"
        vm.press_key("space")
    assert vm.vars["Trạng thái"] == "Đang chạy"


def _reset_lo8(vm, ex):
    if ex["style"] == "da_nang":
        vm.press_key("q")
        assert vm.vars["Trạng thái"] == "Màn chào"
        vm.press_key("space")
    else:
        vm.press_key("r")
    assert vm.vars["Trạng thái"] == "Đang chạy"


def test_lo8_vm(vm, ex):
    eng = ex["engine"]
    _start_lo8(vm, ex)

    if eng == "L8_E_PASS_RATE_COUNT":
        vm.queue_answers(["6", "6", "8"])
        vm.press_key("a"); assert vm.vars["Số đạt"] == 1  # mốc 5 -> 6 Đạt!
        vm.press_key("m"); assert vm.vars["Mốc đạt"] == 7
        vm.press_key("a"); assert vm.vars["Số chưa đạt"] == 1  # mốc 7 -> 6 Chưa đạt!
        vm.press_key("a"); assert vm.vars["Số đạt"] == 2 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo8(vm, ex); assert vm.vars["Mốc đạt"] == 5 and vm.vars["Số đạt"] == 0
        return ("Mốc 5: điểm 6 -> Đạt", "Đổi mốc 7: cùng điểm 6 -> Chưa đạt", "Nhập 8 đủ >=3 -> Hoàn thành", "Mốc đạt + reset")

    if eng == "L8_E_MIN_MAX_SPAN_CALC":
        vm.queue_answers(["24", "32", "28"])
        vm.press_key("a"); vm.press_key("a"); vm.press_key("g"); assert vm.vars["Đánh giá biên độ"] == "Thiếu mẫu (<3)"
        vm.press_key("a"); vm.press_key("g")
        assert vm.vars["Cao nhất"] == 32 and vm.vars["Thấp nhất"] == 24 and vm.vars["Biên độ"] == 8 and vm.vars["Đánh giá biên độ"] == "Biến động mạnh" and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo8(vm, ex); assert len(vm.lists["Nhiệt độ"]) == 0
        return ("2 mẫu báo Thiếu mẫu (<3)", "3 mẫu [24,32,28] -> Biên độ = 8", "[G] phân loại Biến động mạnh", "Biên độ + reset")

    if eng == "L8_E_MAJORITY_POLL_3WAY":
        vm.press_key("1"); vm.press_key("1"); vm.press_key("2"); vm.press_key("g")
        assert vm.vars["Kết quả bầu"] == "Chưa cách biệt/Hòa"
        vm.press_key("1"); vm.press_key("g"); assert vm.vars["Kết quả bầu"] == "Thắng: Bóng đá" and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo8(vm, ex); assert vm.vars["Phiếu Bóng"] == 0
        return ("2-1-0 chưa đủ mốc 3 & cách 2", "3-1-0 -> Thắng: Bóng đá", "Đặt lại sạch phiếu bầu", "Bầu 3 môn + reset")

    if eng == "L8_E_BUDGET_REMAIN_ALERT":
        vm.press_key("3"); vm.press_key("3"); vm.press_key("3"); assert vm.vars["Vượt quỹ"] == 1 and vm.vars["Quỹ còn (k)"] == 10 and vm.vars["Cảnh báo thấp"] == 1
        _reset_lo8(vm, ex)
        vm.press_key("1"); vm.press_key("1"); vm.press_key("2")  # 30+30+20=80 -> còn 20k (<30 cảnh báo, <=25 & 3 món!)
        assert vm.vars["Quỹ còn (k)"] == 20 and vm.vars["Cảnh báo thấp"] == 1 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo8(vm, ex); assert vm.vars["Quỹ còn (k)"] == 100
        return ("Chặn mua quá quỹ 100k", "3 món (80k) còn 20k kích Cảnh báo", "Đủ >=3 món & còn <=25k xong", "Quỹ 100k + reset")

    if eng == "L8_E_DUPLICATE_ID_FILTER":
        vm.queue_answers(["99", "101", "101", "102", "103"])
        for _ in range(5): vm.press_key("a")
        assert vm.vars["Sai mã"] == 1 and vm.vars["Trùng mã"] == 1 and len(vm.lists["Đã điểm danh"]) == 3 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo8(vm, ex); assert len(vm.lists["Đã điểm danh"]) == 0
        return ("99 bị chặn Sai mã=1", "101 lặp bị chặn Trùng mã=1", "Đủ 3 mã duy nhất hoàn thành", "Lọc mã + reset")

    if eng == "L8_E_STOCK_REORDER_FLAG":
        vm.press_key("3"); assert vm.vars["Chặn nhập sớm"] == 1
        vm.press_key("1"); vm.press_key("1"); assert vm.vars["Kho Sổ"] == 2  # <= 3!
        vm.press_key("3"); assert vm.vars["Kho Sổ"] == 6 and vm.vars["Lần nhập bù"] == 1
        vm.press_key("2"); assert vm.vars["Đã xuất"] == 6 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo8(vm, ex); assert vm.vars["Kho Sổ"] == 6 and vm.vars["Đã xuất"] == 0
        return ("Chặn nhập khi cả 2 kho > 3", "Xuất Sổ xuống 2 -> mở khóa nhập +4", "Xuất đủ 6 & nhập >=1 xong", "Tồn kho + reset")

    if eng == "L8_E_STREAK_DAY_TRACKER":
        vm.press_key("1"); vm.press_key("1"); vm.press_key("1"); assert vm.vars["Kỷ lục chuỗi"] == 3
        vm.press_key("2"); assert vm.vars["Chuỗi hiện tại"] == 0 and vm.vars["Kỷ lục chuỗi"] == 3 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo8(vm, ex); assert vm.vars["Kỷ lục chuỗi"] == 0
        return ("3 ngày liên tiếp -> Kỷ lục = 3", "Nghỉ 1 ngày về Chuỗi 0 nhưng giữ Kỷ lục 3", "Đủ Kỷ lục>=3 & Nghỉ>=1 xong", "Chuỗi đọc + reset")

    if eng == "L8_E_OUTLIER_RANGE_DROP":
        vm.queue_answers(["5", "25", "30"])
        for _ in range(3): vm.press_key("a")
        assert vm.vars["Số ngoại lai"] == 1 and vm.vars["Tổng hợp lệ"] == 55 and len(vm.lists["Mẫu hợp lệ"]) == 2 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo8(vm, ex); assert len(vm.lists["Mẫu hợp lệ"]) == 0
        return ("5 (<10) bị loại Ngoại lai=1", "25 & 30 vào DS sạch -> Tổng=55", "Bắt >=1 ngoại lai & >=2 sạch xong", "Ngoại lai + reset")

    if eng == "L8_E_WEIGHTED_TWO_SCORE":
        vm.press_key("g"); assert vm.vars["Xếp loại"] == "Chưa đạt" and vm.vars["Thử dưới 13"] == 1  # 2+6=8
        vm.press_key("1"); vm.press_key("2"); vm.press_key("2"); vm.press_key("g")  # LT=3, TH=5 -> 3+10=13!
        assert vm.vars["Điểm trọng số"] == 13 and vm.vars["Xếp loại"] == "Xuất sắc" and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo8(vm, ex); assert vm.vars["Điểm trọng số"] == 8
        return ("2+3×2=8 -> Chưa đạt", "3+5×2=13 -> Xuất sắc", "Thử cả dưới 13 và Xuất sắc", "Trọng số + reset")

    if eng == "L8_E_TIER_DISCOUNT_BILL":
        vm.press_key("g"); assert vm.vars["Giảm (%)"] == 0 and vm.vars["Thành tiền (k)"] == 30
        for _ in range(4): vm.press_key("1")  # 5 sách -> giảm 20% = 120k!
        vm.press_key("g"); assert vm.vars["Giảm (%)"] == 20 and vm.vars["Thành tiền (k)"] == 120 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo8(vm, ex); assert vm.vars["Số sách"] == 1
        return ("1 sách giảm 0% = 30k", "5 sách giảm 20% = 120k", "Đủ 2 mốc chiết khấu xong", "Chiết khấu + reset")

    if eng == "L8_E_QUOTA_SPLIT_ROOMS":
        vm.press_key("1"); vm.press_key("1"); vm.press_key("1")  # A=2, B=1 (load balanced!)
        assert vm.vars["Xe A"] == 2 and vm.vars["Xe B"] == 1
        vm.press_key("2"); vm.press_key("2")  # A=4, B=3 -> tổng 7 >= 6 -> Hoàn thành!
        assert vm.vars["Xe A"] == 4 and vm.vars["Xe B"] == 3 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo8(vm, ex); assert vm.vars["Xe A"] == 0 and vm.vars["Xe B"] == 0
        return ("Khách lẻ tự cân bằng A/B", "Nhóm 2 người không bị tách nhóm", "Đạt >=6 khách <=4 chỗ/xe", "Xếp xe + reset")

    if eng == "L8_E_TRAFFIC_PEAK_LABEL":
        vm.queue_answers(["15", "35", "60"])
        for _ in range(3): vm.press_key("a")
        assert vm.lists["Bản tin mức"] == ["Thông thoáng", "Đông", "Ùn tắc"] and vm.vars["Giờ cao điểm"] == 1 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo8(vm, ex); assert len(vm.lists["Bản tin mức"]) == 0
        return ("15->Thông thoáng, 35->Đông", "60->Ùn tắc (+1 Cao điểm)", "Đủ 3 mức chống trùng xong", "Giao thông + reset")

    if eng == "L8_E_MEDIAN_OF_THREE":
        vm.press_key("3"); vm.press_key("g")  # X=2, Y=8, Z=6 -> Trung vị = 6 (khác nhau đôi một!)
        assert vm.vars["Trung vị"] == 6 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo8(vm, ex); assert vm.vars["Mẫu Z"] == 4
        return ("(2, 8, 6) có Trung vị đúng = 6", "3 mẫu đôi một khác nhau", "Không nhầm trung vị với trung bình", "Trung vị + reset")

    if eng == "L8_E_TREND_UP_DOWN_STEP":
        vm.queue_answers(["14", "11"])
        vm.press_key("a"); assert vm.vars["Xu hướng"] == "Tăng" and vm.vars["Hôm trước"] == 14
        vm.press_key("a"); assert vm.vars["Xu hướng"] == "Giảm" and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo8(vm, ex); assert vm.vars["Hôm trước"] == 10
        return ("10->14 báo Tăng & trượt mốc 14", "14->11 báo Giảm hoàn thành", "Đủ cả Tăng và Giảm", "Xu hướng + reset")

    if eng == "L8_E_PRIORITY_TAG_QUEUE":
        vm.press_key("3"); assert vm.vars["Lượt rỗng"] == 1
        vm.press_key("2"); vm.press_key("1"); vm.press_key("1")  # 1 Thường, 2 Khẩn
        vm.press_key("3"); assert vm.vars["Xong Khẩn"] == 1 and vm.vars["Xong Thường"] == 0  # Khẩn trước!
        vm.press_key("3"); vm.press_key("3"); assert vm.vars["Xong Khẩn"] == 2 and vm.vars["Xong Thường"] == 1 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo8(vm, ex); assert vm.vars["Chờ Khẩn"] == 0
        return ("Hàng rỗng tăng Lượt rỗng=1", "Ưu tiên giải quyết hết 2 Khẩn trước", "Sau Khẩn mới xử Thường xong", "Ưu tiên + reset")

    if eng == "L8_E_SURVEY_YES_NO_PCT":
        vm.press_key("1"); vm.press_key("g"); assert vm.vars["Chưa đủ túc số"] == 1  # 100% nhưng mới 1 phiếu < 4!
        vm.press_key("1"); vm.press_key("1"); vm.press_key("2"); vm.press_key("g")  # 3/4 = 75% & Tổng=4 -> Hoàn thành!
        assert vm.vars["Tỉ lệ (%)"] == 75 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo8(vm, ex); assert vm.vars["Đồng ý"] == 0
        return ("1 phiếu (100%) vẫn bị chặn <4", "3 Đồng ý / 1 Không = 75% (4 phiếu)", "Đạt đồng thời túc số & >=75%", "Khảo sát + reset")

    if eng == "L8_E_DATE_DEADLINE_CHECK":
        vm.press_key("1"); vm.press_key("g"); assert vm.vars["Kết quả nộp"] == "Trễ hạn" and vm.vars["Thấy Trễ"] == 1  # 17 > 15
        vm.press_key("2"); vm.press_key("g"); assert vm.vars["Hạn nộp"] == 17 and vm.vars["Kết quả nộp"] == "Đúng hạn" and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo8(vm, ex); assert vm.vars["Hạn nộp"] == 15 and vm.vars["Đã gia hạn"] == 0
        return ("Ngày 17 > Hạn 15 -> Trễ hạn", "Gia hạn 1 lần (+2 -> 17) thành Đúng hạn", "Khóa gia hạn chỉ dùng 1 lần", "Hạn nộp + reset")

    if eng == "L8_M_MOVING_AVG_3_WINDOW":
        vm.queue_answers(["20", "25", "30", "40"])
        vm.press_key("a"); vm.press_key("a"); assert vm.vars["TB trượt"] == 0  # chưa đủ 3 mẫu
        vm.press_key("a"); assert vm.vars["TB trượt"] == 25 and vm.vars["Thấy An toàn"] == 1  # (20+25+30)/3=25
        vm.press_key("a"); assert vm.vars["TB trượt"] == 31 and vm.vars["Cảnh báo nóng"] == 1 and vm.vars["Trạng thái"] == "Hoàn thành"  # floor((25+30+40)/3)=31
        _reset_lo8(vm, ex); assert vm.vars["Số mẫu"] == 0
        return ("20,25,30 -> TB=25 (An toàn)", "Thêm 40 -> trượt [25,30,40] TB=31", "Cảnh báo nóng >=30 hoàn thành", "TB trượt + reset")

    if eng == "L8_M_WEIGHTED_DECISION_MATRIX":
        vm.press_key("g"); assert vm.vars["Lựa chọn"] == "Công viên" and vm.vars["Thấy CV"] == 1  # 15 > 11
        vm.press_key("1"); vm.press_key("2"); vm.press_key("2"); vm.press_key("g")  # TS Giá=1, TS Vui=3 -> CV=13, BT=17!
        assert vm.vars["Lựa chọn"] == "Bảo tàng" and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo8(vm, ex); assert vm.vars["TS Giá"] == 3
        return ("TS(3,1) -> Công viên (15>11)", "TS(1,3) -> Bảo tàng (17>13)", "Đổi trọng số đảo ngược quyết định", "Ma trận TS + reset")

    if eng == "L8_M_QUORUM_RUNOFF_VOTE":
        vm.press_key("g"); assert vm.vars["Vòng bầu"] == 2 and vm.vars["Phiếu C"] == 0
        vm.press_key("2"); vm.press_key("g"); assert vm.vars["Người thắng"] == "Thắng V2: B" and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo8(vm, ex); assert vm.vars["Vòng bầu"] == 1 and vm.vars["Phiếu C"] == 1
        return ("V1 (2-2-1) loại C sang V2", "V2 bầu thêm cho B -> thắng 3-2", "Đặt lại sạch về Vòng 1", "Bầu 2 vòng + reset")

    if eng == "L8_M_ANOMALY_TWO_STRIKE":
        vm.queue_answers(["38", "30", "37", "39"])
        vm.press_key("a"); assert vm.vars["Liên tiếp >35"] == 1 and vm.vars["Báo động"] == 0
        vm.press_key("a"); assert vm.vars["Liên tiếp >35"] == 0 and vm.vars["Lần xóa nghi ngờ"] == 1
        vm.press_key("a"); vm.press_key("a"); assert vm.vars["Báo động"] == 1 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo8(vm, ex); assert vm.vars["Báo động"] == 0
        return ("38 rồi 30 xóa nghi ngờ không báo động", "37 rồi 39 (2 lần liên tiếp) -> Báo động", "Chống nhiễu 1 xung đơn lẻ", "2 xung liên tiếp + reset")

    if eng == "L8_M_TIE_BREAK_RANKING":
        vm.press_key("1"); vm.press_key("g"); assert vm.vars["Dùng chỉ số phụ"] == 1 and vm.vars["Đội đứng đầu"] == "Hòa cả Điểm & Hiệu số"
        vm.press_key("2"); vm.press_key("g"); assert vm.vars["Đội đứng đầu"] == "Đội Y (hơn Hiệu số)" and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo8(vm, ex); assert vm.vars["Điểm Y"] == 5
        return ("6đ-6đ cùng HS 2 -> Hòa tuyệt đối", "+1 HS cho Y -> Y thắng bằng chỉ số phụ", "Ưu tiên Điểm trước Hiệu số", "Chỉ số phụ + reset")

    if eng == "L8_M_BUDGET_REALLOCATE_CAP":
        vm.press_key("2"); vm.press_key("2"); assert vm.vars["Quỹ Thể thao"] == 20 and vm.vars["Chặn dưới sàn"] == 1  # chặn xuống 10!
        vm.press_key("1"); vm.press_key("1"); assert vm.vars["Quỹ Sách"] == 20 and vm.vars["Quỹ Nhạc"] == 60 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo8(vm, ex); assert vm.vars["Quỹ Nhạc"] == 30
        return ("Chặn hạ Thể thao dưới sàn 20k", "Chuyển từ Sách & Thể thao giữ >=20k", "Nhạc đạt 60k, tổng vẫn 100k", "Điều chuyển quỹ + reset")

    if eng == "L8_M_AUDIT_CHECKSUM_VERIFY":
        vm.queue_answers(["258", "257", "493"])  # (2+5)%10=7 (258 lỗi, 257 đúng), (4+9)%10=3 (493 đúng!)
        for _ in range(3): vm.press_key("a")
        assert vm.vars["Phiếu lỗi"] == 1 and vm.lists["Phiếu chuẩn"] == ["257", "493"] and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo8(vm, ex); assert len(vm.lists["Phiếu chuẩn"]) == 0
        return ("258 bị bắt lỗi (2+5≠8)", "257 & 493 ((4+9)mod 10=3) hợp lệ", "Lưu DS không trùng đủ 2 phiếu", "Số kiểm tra + reset")

    if eng == "L8_M_ROUTE_TIME_COST_PARETO":
        vm.press_key("g"); assert vm.vars["Sai ràng buộc"] == 1  # Đi bộ 30p > 20p
        vm.press_key("2"); vm.press_key("g"); assert vm.vars["Đạt Tiết kiệm"] == 1  # Buýt 8k, 18p!
        vm.press_key("m"); vm.press_key("3"); vm.press_key("g"); assert vm.vars["Đạt Gấp"] == 1 and vm.vars["Trạng thái"] == "Hoàn thành"  # Taxi 10p!
        _reset_lo8(vm, ex); assert vm.vars["Chế độ"] == "Tiết kiệm"
        return ("Đi bộ vi phạm >20p bị chặn", "Tiết kiệm -> Xe buýt (8k, 18p)", "Chế độ Gấp -> Taxi (10p) xong", "Chi phí-Thời gian + reset")

    if eng == "L8_M_STRATIFIED_SAMPLE_QUOTA":
        vm.press_key("2"); vm.press_key("2"); assert vm.vars["Mẫu Khối 4"] == 1 and vm.vars["Lệch tầng"] == 1  # K3=0 nên chặn K4 lấy mẫu 2!
        vm.press_key("1"); vm.press_key("1"); assert vm.vars["Mẫu Khối 3"] == 1 and vm.vars["Thừa định mức"] == 1  # K3 max 1!
        vm.press_key("2"); vm.press_key("3"); vm.press_key("3")  # K3=1, K4=2, K5=2 -> Hoàn thành!
        assert vm.vars["Mẫu Khối 4"] == 2 and vm.vars["Mẫu Khối 5"] == 2 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo8(vm, ex); assert vm.vars["Mẫu Khối 3"] == 0 and vm.vars["Lệch tầng"] == 0
        return ("Chặn lệch tầng khi K3=0", "Chặn vượt trần 1 của Khối 3", "Đủ 1 K3 + 2 K4 + 2 K5 xong", "Phân tầng 3 khối + reset")

    if eng == "L8_M_INVENTORY_ABC_CLASSIFY":
        vm.press_key("g"); assert vm.vars["Nhóm ABC"] == "C"  # 10*2=20
        vm.press_key("1"); vm.press_key("g"); assert vm.vars["Nhóm ABC"] == "B"  # 20*2=40
        vm.press_key("1"); vm.press_key("g"); assert vm.vars["Nhóm ABC"] == "A" and vm.vars["Trạng thái"] == "Hoàn thành"  # 50*2=100
        _reset_lo8(vm, ex); assert len(vm.lists["Nhóm đã phân"]) == 0
        return ("20k->Nhóm C, 40k->Nhóm B", "100k->Nhóm A đủ 3 hạng ABC", "Xóa DS Nhóm đã phân khi reset", "Hạng ABC + reset")

    if eng == "L8_M_CHURN_RETENTION_SCORE":
        vm.press_key("g"); assert vm.vars["Mức nguy cơ"] == "Cao" and vm.vars["Đã cảnh báo"] == 1  # 2*2-0=4
        for _ in range(4): vm.press_key("2")  # 4 - 4 = 0 -> An toàn!
        vm.press_key("g"); assert vm.vars["Mức nguy cơ"] == "An toàn" and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo8(vm, ex); assert vm.vars["Điểm rủi ro"] == 4
        return ("Vắng=2, Mượn=0 -> Rủi ro 4 (Cao)", "Can thiệp +4 sách kéo Rủi ro về 0", "An toàn sau cảnh báo -> Hoàn thành", "Rủi ro + reset")

    if eng == "L8_M_WATER_BILL_PROGRESSIVE":
        vm.queue_answers(["8", "25"])  # 8*5=40k; 25: 50 + 80 + 5*12 = 190k!
        vm.press_key("a"); assert vm.vars["Tiền nước (k)"] == 40 and vm.vars["Bậc áp dụng"] == "Bậc 1"
        vm.press_key("a"); assert vm.vars["Tiền nước (k)"] == 190 and vm.vars["Bậc áp dụng"] == "Bậc 3" and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo8(vm, ex); assert vm.vars["Tiền nước (k)"] == 0
        return ("8 m³ (Bậc 1) = 40k", "25 m³ lũy tiến = 50+80+60 = 190k", "Phân đúng từng phần vượt ngưỡng", "Lũy tiến + reset")

    if eng == "L8_M_MISSING_DATA_IMPUTE":
        vm.press_key("2"); assert vm.vars["Lỗi bước"] == 1  # chưa tính TB!
        vm.press_key("1"); assert vm.vars["Giá trị bù"] == 14
        vm.press_key("2"); vm.press_key("g"); assert vm.lists["Bảng đo"] == ["12", "16", "14", "14"] and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo8(vm, ex); assert vm.lists["Bảng đo"][1] == "?"
        return ("Chặn điền '?' trước khi tính TB", "[1] tính TB = 14 -> [2] thay ô 2", "[G] xác nhận bảng sạch không '?'", "Bù khuyết + reset")

    if eng == "L8_M_SLA_BREACH_ESCALATE":
        vm.press_key("1"); vm.press_key("t"); vm.press_key("2"); assert vm.vars["Đóng đúng hạn"] == 1
        vm.press_key("1"); vm.press_key("t"); vm.press_key("t"); vm.press_key("t"); assert vm.vars["Quá hạn SLA"] == 1
        vm.press_key("2"); assert vm.vars["Đóng trễ"] == 1 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo8(vm, ex); assert vm.vars["Quá hạn SLA"] == 0
        return ("Đóng lúc 1h (<3h) -> Đúng hạn", "Đợi 3h tự kích Quá hạn SLA=1", "Đóng trễ hoàn thành đối chứng", "SLA 3h + reset")

    if eng == "L8_M_HISTOGRAM_BIN_COUNT":
        vm.queue_answers(["12", "4", "9", "8", "9"])  # 12 sai; Yếu=1, Khá=0, Giỏi=3 -> Giỏi đông nhất!
        for _ in range(5): vm.press_key("a")
        assert vm.vars["Sai điểm"] == 1 and vm.vars["Cột Giỏi"] == 3 and vm.vars["Nhóm đông nhất"] == "Giỏi" and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo8(vm, ex); assert vm.vars["Số bài"] == 0
        return ("Chặn điểm 12 ngoài [0..10]", "4 bài chia cột Yếu=1, Giỏi=3", "Tự tìm Nhóm đông nhất = Giỏi", "Biểu đồ cột + reset")

    if eng == "L8_M_CONFLICT_SCHEDULE_AUDIT":
        vm.press_key("g"); assert vm.vars["Trùng lịch"] == 1  # [9, 11) giao [10, 12)!
        vm.press_key("1"); vm.press_key("1"); vm.press_key("1"); vm.press_key("g")  # [12, 14) không giao [10, 12)!
        assert vm.vars["Đặt thành công"] == 1 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo8(vm, ex); assert vm.vars["Giờ đầu"] == 9
        return ("[9..11h) giao [10..12h) -> Trùng", "[12..14h) sát biên -> Hợp lệ!", "Kiểm biên mở Start<12 & End>10", "Trùng lịch + reset")

    if eng == "L8_H_MULTI_CRITERIA_SCHOLARSHIP":
        vm.press_key("g"); assert vm.vars["Kết quả xét"] == "Loại do dưới sàn 7" and vm.vars["Thử bị loại sàn"] == 1  # HL=6 < 7 dù tổng=17!
        vm.press_key("1"); vm.press_key("1"); vm.press_key("g")  # HL=8, RL=9, UT=1 -> 8+9+2=19!
        assert vm.vars["Tổng điểm"] == 19 and vm.vars["Kết quả xét"] == "Học bổng Toàn phần" and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo8(vm, ex); assert vm.vars["Học lực"] == 6
        return ("HL=6 (<7) bị loại sàn dù điểm cao", "HL=8, RL=9, Ưu tiên=1 -> 19đ Toàn phần", "Phân biệt sàn liệt & điểm cộng", "Học bổng + reset")

    if eng == "L8_H_DYNAMIC_SURGE_PRICING":
        for _ in range(7): vm.press_key("1")  # 5+5+5 + 8+8 + 12 = 43k, xe 7 bị chặn Đầy=1!
        assert vm.vars["Doanh thu (k)"] == 43 and vm.vars["Từ chối đầy"] == 1
        vm.press_key("2"); vm.press_key("1")  # ra 1 (còn 5, giá 12k) -> vào 1 (+12k = 55k >= 45k!)
        assert vm.vars["Doanh thu (k)"] == 55 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo8(vm, ex); assert vm.vars["Xe đang gửi"] == 0 and vm.vars["Giá hiện tại (k)"] == 5
        return ("Giá tăng bậc 5k->8k->12k theo bãi", "Xe thứ 7 bị chặn Từ chối đầy=1", "Ra 1 vào 1 thu 12k đạt 55k", "Giá động + reset")

    if eng == "L8_H_FRAUD_VELOCITY_DETECT":
        vm.queue_answers(["60", "45", "40", "35", "30"])
        vm.press_key("a"); assert vm.vars["Chặn vượt giao dịch"] == 1  # 60 > 50!
        vm.press_key("a"); assert vm.vars["Tổng trong ngày (k)"] == 45
        vm.press_key("a"); assert vm.vars["Chặn vượt ngày"] == 1  # 45+40=85 > 80!
        vm.press_key("a"); assert vm.vars["Tổng trong ngày (k)"] == 80  # 45+35=80 vừa khít!
        vm.press_key("n"); vm.press_key("a"); assert vm.vars["Giao dịch duyệt"] == 3 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo8(vm, ex); assert vm.vars["Tổng trong ngày (k)"] == 0
        return ("60k bị chặn vượt giao dịch 50k", "45+40=85k bị chặn vượt ngày 80k", "[N] sang ngày mới mở khóa chi 30k", "Chống gian lận + reset")

    if eng == "L8_H_KNAPSACK_VALUE_BUDGET":
        vm.press_key("1"); vm.press_key("1"); vm.press_key("1"); assert vm.vars["Chặn vượt trần"] == 1  # 3 sách = 12k > 10k!
        vm.press_key("3"); vm.press_key("g")  # 2 Sách (8k,4kg,10đ) + 1 Bút (2k,1kg,3đ) = 10k, 5kg, 13đ!
        assert vm.vars["Chi phí (k)"] == 10 and vm.vars["Khối lượng (kg)"] == 5 and vm.vars["Giá trị (đ)"] == 13 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo8(vm, ex); assert vm.vars["Giá trị (đ)"] == 0
        return ("Chặn vượt trần 10k hoặc 5kg", "2 Sách + 1 Bút = 10k, 5kg, 13 điểm", "Tối ưu đồng thời 2 ràng buộc", "Ba lô 2 trần + reset")

    if eng == "L8_H_ALERT_HYSTERESIS_BAND":
        vm.press_key("1"); assert vm.vars["Nhiệt (°C)"] == 30 and vm.vars["Quạt bật"] == 0  # 30°C chiều tăng: vẫn TẮT!
        vm.press_key("1"); assert vm.vars["Nhiệt (°C)"] == 32 and vm.vars["Quạt bật"] == 1  # 32°C: BẬT!
        vm.press_key("2"); assert vm.vars["Nhiệt (°C)"] == 30 and vm.vars["Quạt bật"] == 1 and vm.vars["Lần giữ trễ"] == 1  # 30°C chiều giảm: VẪN BẬT!
        vm.press_key("2"); assert vm.vars["Nhiệt (°C)"] == 28 and vm.vars["Quạt bật"] == 0 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo8(vm, ex); assert vm.vars["Nhiệt (°C)"] == 28 and vm.vars["Quạt bật"] == 0
        return ("30°C tăng -> Quạt vẫn TẮT (0)", "32°C BẬT -> hạ 30°C Quạt VẪN BẬT (1)", "Xuống 28°C mới TẮT -> Hoàn thành", "Vùng trễ + reset")

    if eng == "L8_H_RANKED_CHOICE_ELIM":
        vm.press_key("2"); assert vm.vars["Lỗi bước bầu"] == 1  # chưa loại vòng 1!
        vm.press_key("1"); vm.press_key("2"); vm.press_key("g")
        assert vm.vars["Cờ vua"] == 3 and vm.vars["Mỹ thuật"] == 0 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo8(vm, ex); assert vm.vars["Mỹ thuật"] == 1
        return ("Chặn chuyển phiếu trước khi loại", "Loại Mỹ thuật -> chuyển 1 phiếu sang Cờ vua", "Cờ vua đạt 3/5 (>50%) thắng", "Chuyển phiếu + reset")

    if eng == "L8_H_LOAN_CREDIT_SCORE_GATE":
        vm.press_key("g"); assert vm.vars["Hạng thẻ"] == "Từ chối (Trễ >=2)" and vm.vars["Thử bị chặn trễ"] == 1
        vm.press_key("2"); vm.press_key("g"); assert vm.vars["Hạng thẻ"] == "VIP Bạc"  # Trễ=1 -> VIP Bạc
        vm.press_key("2"); vm.press_key("g"); assert vm.vars["Hạng thẻ"] == "VIP Vàng" and vm.vars["Trạng thái"] == "Hoàn thành"  # Trễ=0 & Đọc>=10!
        _reset_lo8(vm, ex); assert vm.vars["Lần trễ hạn"] == 2
        return ("Trễ=2 bị từ chối dù đọc 12 sách", "Bù 1 lần (Trễ=1) lên VIP Bạc", "Bù sạch Trễ=0 đạt VIP Vàng", "Hạng thẻ + reset")

    if eng == "L8_H_LOAD_SHED_PRIORITY_DATA":
        vm.press_key("1"); vm.press_key("g"); assert vm.vars["Cấp Sinh hoạt"] == 50 and vm.vars["Cấp Trường"] == 25 and vm.vars["Cấp Tưới cây"] == 0 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo8(vm, ex); assert vm.vars["Nguồn nước"] == 100
        return ("Nguồn 75: giữ nguyên Sinh hoạt 50", "Cắt sạch Tưới cây (0) trước tiên", "Trường còn 25 đúng thác ưu tiên", "Thác ưu tiên + reset")

    if eng == "L8_H_DOUBLE_ENTRY_LEDGER":
        vm.press_key("3"); vm.press_key("g"); assert vm.vars["Lệch sổ"] == -10 and vm.vars["Bắt được lệch"] == 1
        vm.press_key("4"); vm.press_key("2"); vm.press_key("g")  # sửa khớp 50 -> mua sách (Tiền 20, TS 30, Quỹ 50) -> Cân đối!
        assert vm.vars["Lệch sổ"] == 0 and vm.vars["Tài sản"] == 30 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo8(vm, ex); assert vm.vars["Tiền mặt"] == 50 and vm.vars["Tài sản"] == 0
        return ("[3] gây lỗi 1 vế -> Lệch sổ = -10", "[4] sửa cân đối & [2] mua sách 30k", "Tiền 20 + TS 30 == Quỹ 50 chuẩn", "Kế toán kép + reset")

    if eng == "L8_H_TREND_REVERSAL_SIGNAL":
        vm.queue_answers(["15", "12", "18"])  # 10->15(Tăng) ->12(Giảm: Đỉnh đảo!) ->18(Tăng: Đáy đảo!)
        vm.press_key("a"); vm.press_key("a"); assert vm.vars["Đỉnh đảo"] == 1
        vm.press_key("a"); assert vm.vars["Đáy đảo"] == 1 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo8(vm, ex); assert vm.vars["Mốc trước"] == 10
        return ("10->15->12 bắt Đỉnh đảo (Tăng→Giảm)", "12->18 bắt Đáy đảo (Giảm→Tăng)", "Đủ cả Đỉnh & Đáy hoàn thành", "Đảo chiều + reset")

    if eng == "L8_H_QUEUE_WAIT_ESTIMATOR":
        vm.press_key("g"); assert vm.vars["Quầy tối ưu"] == "Quầy Nhanh" and vm.vars["Thử Nhanh"] == 1  # 2 món, 4p < 12p
        vm.press_key("1"); vm.press_key("g"); assert vm.vars["Quầy tối ưu"] == "Quầy Thường" and vm.vars["Trạng thái"] == "Hoàn thành"  # 5 món > 3 -> Thường!
        _reset_lo8(vm, ex); assert vm.vars["Số món"] == 2
        return ("2 món & 4p < 12p -> Quầy Nhanh", "5 món (>3) buộc sang Quầy Thường", "Cũng chuyển Thường khi Nhanh đông", "Định tuyến quầy + reset")

    if eng == "L8_H_CONSENSUS_SENSOR_VOTE":
        vm.press_key("g"); assert vm.vars["Cảm biến lệch"] == "Không có" and vm.vars["Thử đồng thuận"] == 1
        vm.press_key("2"); vm.press_key("g"); assert vm.vars["Kết luận chung"] == "Nắng" and vm.vars["Cảm biến lệch"] == "CB2 lệch" and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo8(vm, ex); assert vm.vars["CB2"] == "Nắng"
        return ("3/3 Nắng -> Đồng thuận, 0 lệch", "CB2 đổi Mưa -> Đa số vẫn Nắng & cô lập CB2", "Chống lỗi đơn điểm 2/3 chuẩn", "Bỏ phiếu 3 CB + reset")

    if eng == "L8_H_ABC_EXPIRY_FEFO_ALERT":
        vm.press_key("2"); assert vm.vars["Sai luật FEFO"] == 1  # Lô A còn hạn gần hơn!
        vm.press_key("1"); vm.press_key("1"); assert vm.vars["Lô A (SL)"] == 0 and vm.vars["Đã xuất chuẩn"] == 2
        vm.press_key("2"); assert vm.vars["Đã xuất chuẩn"] == 3 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo8(vm, ex); assert vm.vars["Lô A (SL)"] == 2
        vm.press_key("t"); vm.press_key("t"); assert vm.vars["Hủy hết hạn"] == 2 and vm.vars["Lô A (SL)"] == 0  # Hết hạn tự hủy!
        _reset_lo8(vm, ex)
        return ("Chặn xuất Lô B khi Lô A còn hạn", "Xuất sạch A rồi mới mở xuất B", "Qua 2 ngày tự hủy hàng hết hạn", "Kho FEFO + reset")

    if eng == "L8_H_RESOURCE_CONFLICT_MATRIX":
        vm.press_key("g"); assert vm.vars["Kết quả xếp"] == "Lỗi: Trùng ca thi" and vm.vars["Thấy Trùng"] == 1
        vm.press_key("2"); vm.press_key("g"); assert vm.vars["Kết quả xếp"] == "Lỗi: Thiếu 1 ca nghỉ" and vm.vars["Thấy Thiếu nghỉ"] == 1
        vm.press_key("2"); vm.press_key("g"); assert vm.vars["Kết quả xếp"] == "Hợp lệ (cách 1 ca nghỉ)" and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo8(vm, ex); assert vm.vars["Ca Toán"] == 1 and vm.vars["Ca Tin"] == 1
        return ("(1,1) -> Trùng ca; (1,2) -> Thiếu nghỉ", "(1,3) cách 1 ca nghỉ -> Hợp lệ!", "Kiểm đủ cả 3 kết luận xếp lịch", "Xếp ca thi + reset")

    if eng == "L8_H_DATA_CLEAN_DEDUP_PIPELINE":
        vm.press_key("3"); assert vm.vars["Lỗi thứ tự"] == 1  # nhảy bước!
        vm.press_key("1"); assert vm.lists["Dữ liệu sạch"] == ["10", "10", "20"]
        vm.press_key("2"); assert vm.lists["Dữ liệu sạch"] == ["10", "20"]
        vm.press_key("3"); assert vm.vars["Tổng sạch"] == 30 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo8(vm, ex); assert len(vm.lists["Dữ liệu sạch"]) == 0
        return ("Chặn nhảy bước tính tổng sớm", "Lọc âm [10,10,20] -> Khử trùng [10,20]", "Tính Tổng sạch đúng = 30", "ETL 3 bước + reset")

    if eng == "L8_H_ADAPTIVE_THRESHOLD_ALERT":
        vm.queue_answers(["55", "55"])
        vm.press_key("a"); assert vm.vars["Cảnh báo Giờ học"] == 1 and "Vượt ngưỡng" in vm.vars["Kết luận ồn"]  # 55 > 40!
        vm.press_key("m"); vm.press_key("a"); assert vm.vars["An toàn Ra chơi"] == 1 and vm.vars["Trạng thái"] == "Hoàn thành"  # 55 <= 70!
        _reset_lo8(vm, ex); assert vm.vars["Ngưỡng ồn (dB)"] == 40
        return ("Giờ học (40dB): 55dB -> Báo ồn!", "Ra chơi (70dB): cùng 55dB -> An toàn!", "Đặt lại sạch về Giờ học 40dB", "Ngưỡng động + reset")

    if eng == "L8_H_MULTI_ROUTE_RISK_REWARD":
        vm.press_key("2"); vm.press_key("g"); assert vm.vars["Đạt Nắng"] == 1  # Nắng: Đèo 6p nhanh nhất & an toàn!
        vm.press_key("w"); vm.press_key("g"); assert vm.vars["Chặn nguy hiểm"] == 1  # Bão: Đèo RR=3 > 1 bị chặn!
        vm.press_key("1"); vm.press_key("g"); assert vm.vars["Đạt Bão"] == 1 and vm.vars["Trạng thái"] == "Hoàn thành"  # Bão: Quốc lộ RR=1 an toàn!
        _reset_lo8(vm, ex); assert vm.vars["Thời tiết"] == "Nắng"
        return ("Nắng -> chọn Đèo núi nhanh nhất (6p)", "Bão chặn Đèo (RR 3 > 1)", "Bão chuyển sang Quốc lộ (RR 1) xong", "Tuyến rủi ro + reset")

    raise ValueError(f"Missing Lô 8 VM test for {eng}")


# ===== Lô 9 =====
def _start_lo9(vm, ex):
    vm.click_flag()
    if ex["style"] == "da_nang":
        assert vm.vars["Trạng thái"] == "Màn chào"
        vm.press_key("space")
    assert vm.vars["Trạng thái"] == "Đang chạy"


def _reset_lo9(vm, ex):
    if ex["style"] == "da_nang":
        vm.press_key("q")
        assert vm.vars["Trạng thái"] == "Màn chào"
        vm.press_key("space")
    else:
        vm.press_key("r")
    assert vm.vars["Trạng thái"] == "Đang chạy"


def test_lo9_vm(vm, ex):
    eng = ex["engine"]
    _start_lo9(vm, ex)

    if eng == "L9_E_LENS_MAGNIFY_ZONE":
        vm.press_key("g"); assert vm.vars["Loại ảnh"] == "Ảnh ảo phóng đại"
        vm.press_key("1"); vm.press_key("g"); assert vm.vars["Khoảng cách d"] == 10 and "tiêu điểm" in vm.vars["Loại ảnh"]
        vm.press_key("1"); vm.press_key("g"); assert vm.vars["Loại ảnh"] == "Ảnh thật ngược chiều" and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Khoảng cách d"] == 7
        return ("d=7<10 -> Ảnh ảo kính lúp", "d=10 -> Tại tiêu điểm", "d=13>10 -> Ảnh thật ngược chiều", "Thấu kính + reset")

    if eng == "L9_E_HOOKE_SPRING_STRETCH":
        for _ in range(5): vm.press_key("1")
        assert vm.vars["Độ giãn (cm)"] == 10 and vm.vars["Chặn quá giới hạn"] == 0
        vm.press_key("1"); assert vm.vars["Chặn quá giới hạn"] == 1 and vm.vars["Độ giãn (cm)"] == 10 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Số quả cân"] == 0
        return ("5 quả giãn tuyến tính 10 cm", "Quả thứ 6 bị chặn giới hạn đàn hồi", "Hỗ trợ tháo quả [2] & reset", "Lò xo Hooke + reset")

    if eng == "L9_E_MIRROR_ANGLE_REFLECT":
        vm.queue_answers(["40", "80"])
        vm.press_key("a"); assert vm.vars["Số lần đúng"] == 1
        vm.press_key("1"); vm.press_key("a"); assert vm.vars["Số lần đúng"] == 2 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Góc tới (°)"] == 20
        return ("Góc tới 20° -> góc 2 tia = 40°", "Góc tới 40° -> góc 2 tia = 80°", "Đúng 2 góc hoàn thành", "Phản xạ + reset")

    if eng == "L9_E_SOUND_ECHO_DISTANCE":
        vm.press_key("g"); assert vm.vars["Thử Không vang"] == 1
        vm.press_key("1"); vm.press_key("g"); assert vm.vars["Khoảng cách (m)"] == 170 and vm.vars["Thử Có vang"] == 1 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Khoảng cách (m)"] == 100
        return ("100m (<170m) không vang riêng", "170m đủ điều kiện nghe tiếng vang", "Đủ cả 2 mốc kiểm chứng", "Tiếng vang + reset")

    if eng == "L9_E_STOMATA_OPEN_CLOSE":
        vm.press_key("g"); assert vm.vars["Thấy Mở"] == 1
        vm.press_key("2"); vm.press_key("g"); assert vm.vars["Thấy Đóng giữ nước"] == 1 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Độ ẩm đất"] == "Đủ nước"
        return ("Sáng + Đủ nước -> Khí khổng Mở", "Sáng + Hạn -> Đóng chống mất nước", "Kiểm đủ 2 trạng thái sinh lý", "Khí khổng + reset")

    if eng == "L9_E_SOLUBILITY_SUGAR_TEMP":
        for _ in range(3): vm.press_key("1")  # Lạnh max 2 -> 3 thìa lắng cặn 1!
        assert vm.vars["Đường lắng cặn"] == 1 and vm.vars["Thấy Bão hòa"] == 1
        vm.press_key("2"); assert vm.vars["Nhiệt nước"] == "Nóng" and vm.vars["Đường lắng cặn"] == 0 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Đường cho vào"] == 0
        return ("Nước lạnh 3 thìa -> lắng cặn 1 thìa", "Đun nóng nâng ngưỡng 5 -> tan sạch cặn", "Đặt lại về nước lạnh 0 thìa", "Độ tan + reset")

    if eng == "L9_E_FLOAT_SINK_DENSITY":
        vm.press_key("g"); assert vm.vars["Kết quả nổi"] == "Vật chìm" and vm.vars["Thử Chìm"] == 1  # 6 > 4*1
        vm.press_key("3"); vm.press_key("g")  # Đổi Nước muối (×2): 6 < 4*2=8 -> Vật nổi!
        assert vm.vars["Kết quả nổi"] == "Vật nổi" and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Chất lỏng"] == "Nước ngọt"
        return ("6kg/4L chìm trong Nước ngọt (×1)", "Cùng vật nổi lên trong Nước muối (×2)", "Kiểm đủ Chìm & Nổi hoàn thành", "Nổi-Nước muối + reset")

    if eng == "L9_E_ECLIPSE_ALIGN_ORDER":
        vm.press_key("1"); vm.press_key("2"); vm.press_key("3")
        assert vm.lists["Nhật ký thiên văn"] == ["Nhật thực", "Nguyệt thực", "Bình thường"] and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert len(vm.lists["Nhật ký thiên văn"]) == 0
        return ("Trăng giữa -> Nhật thực", "Trái Đất giữa -> Nguyệt thực", "Lệch hàng -> Bình thường đủ 3", "Thiên thực + reset")

    if eng == "L9_E_THERMAL_CONDUCTOR_TEST":
        for _ in range(3): vm.press_key("t")  # Gỗ: 24->27°C -> Thử Gỗ an toàn=1
        assert vm.vars["Nhiệt đầu thanh"] == 27 and vm.vars["Thử Gỗ an toàn"] == 1
        vm.press_key("1")  # Đổi Kim loại -> 24°C
        for _ in range(3): vm.press_key("t")  # Kim loại: 24->36°C -> Hoàn thành!
        assert vm.vars["Nhiệt đầu thanh"] == 36 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Vật liệu"] == "Gỗ"
        return ("Gỗ 3 nhịp chỉ lên 27°C (cách nhiệt)", "Kim loại 3 nhịp lên 36°C (dẫn nhiệt)", "So sánh đối chứng đủ 2 vật liệu", "Dẫn nhiệt + reset")

    if eng == "L9_E_SHADOW_SUN_ANGLE":
        vm.press_key("1"); vm.press_key("2"); vm.press_key("3")
        assert vm.vars["Bóng ngắn nhất"] == 20 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert len(vm.lists["Buổi đã đo"]) == 0
        return ("Sáng 120cm, Chiều 80cm", "Trưa chính ngọ bóng ngắn nhất 20cm", "Ghi đủ 3 buổi không trùng", "Bóng nắng + reset")

    if eng == "L9_E_FRICTION_SURFACE_SLIDE":
        vm.press_key("g"); assert vm.vars["Thử Trượt xa"] == 1  # Băng 12m > 10m
        vm.press_key("3"); vm.press_key("g"); assert vm.vars["Quãng trượt (m)"] == 3 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Mặt đường"] == "Băng"
        return ("Mặt băng trượt xa 12m quá đà", "Giấy nhám ma sát cao dừng 3m (<=4m)", "Đối chứng ma sát thấp vs cao", "Ma sát + reset")

    if eng == "L9_E_PH_LITMUS_COLOR":
        vm.queue_answers(["15", "3", "7", "11"])
        for _ in range(4): vm.press_key("a")
        assert vm.vars["Ngoài thang pH"] == 1 and len(vm.lists["Màu đã quan sát"]) == 3 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert len(vm.lists["Màu đã quan sát"]) == 0
        return ("pH=15 bị chặn Ngoài thang pH=1", "pH 3->Đỏ, 7->Tím, 11->Xanh", "Ghi đủ 3 màu quỳ vào DS", "Giấy quỳ + reset")

    if eng == "L9_E_MAGNET_POLE_INTERACT":
        vm.press_key("g"); assert vm.vars["Tương tác"] == "Đẩy nhau"  # N vs Nam châm N
        vm.press_key("2"); vm.press_key("g"); assert vm.vars["Tương tác"] == "Hút nhau"  # N vs Sắt
        vm.press_key("2"); vm.press_key("g"); assert vm.vars["Tương tác"] == "Không tương tác từ" and vm.vars["Trạng thái"] == "Hoàn thành"  # N vs Nhựa
        _reset_lo9(vm, ex); assert vm.vars["Vật 2"] == "Nam châm N"
        return ("N vs Nam châm N -> Đẩy nhau", "N vs Sắt -> Hút nhau", "N vs Nhựa -> Không tương tác từ", "Nam châm 3 vật + reset")

    if eng == "L9_E_SEED_GERMINATE_NEEDS":
        vm.press_key("g"); assert vm.vars["Kết quả hạt"] == "Thiếu Nước" and vm.vars["Thử thiếu yếu tố"] == 1
        vm.press_key("1"); vm.press_key("g"); assert vm.vars["Kết quả hạt"] == "Nảy mầm xanh" and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Có Nước"] == 0
        return ("Thiếu Nước chẩn đoán đúng Thiếu Nước", "Đủ Nước + Ấm + Khí -> Nảy mầm xanh", "Kiểm đủ ca thiếu & ca đủ", "Nảy mầm + reset")

    if eng == "L9_E_LEVER_FULCRUM_BALANCE":
        vm.press_key("g"); assert vm.vars["Trạng thái cân"] == "Nghiêng trái" and vm.vars["Thử mất cân"] == 1  # 2*3=6 < 12
        vm.press_key("1"); vm.press_key("2"); vm.press_key("g")  # 3kg * 4m = 12 -> Cân bằng!
        assert vm.vars["Mô-men phải"] == 12 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Vật phải (kg)"] == 2
        return ("2kg×3m=6 (<12) -> Nghiêng trái", "3kg×4m=12 (=12) -> Cân bằng", "Đối chứng mất cân và cân bằng", "Đòn bẩy + reset")

    if eng == "L9_E_PULLEY_FORCE_HALVE":
        vm.press_key("g"); assert vm.vars["Công cơ học (J)"] == 20 and vm.vars["Thử Cố định"] == 1
        vm.press_key("1"); vm.press_key("g"); assert vm.vars["Lực kéo (N)"] == 10 and vm.vars["Dây kéo (m)"] == 2 and vm.vars["Công cơ học (J)"] == 20 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Loại ròng rọc"] == "Cố định"
        return ("Cố định: 20N × 1m = 20J", "Ròng rọc động: 10N × 2m = 20J", "Bảo toàn công cơ học = 20J", "Ròng rọc + reset")

    if eng == "L9_M_OPTIC_COLOR_FILTER":
        vm.press_key("g"); assert vm.vars["Ánh sáng ra"] == "Đỏ" and vm.vars["Thấy Lọt màu"] == 1
        vm.press_key("2"); vm.press_key("g"); assert "Tối đen" in vm.vars["Ánh sáng ra"] and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Kính lọc 2"] == "Đỏ"
        return ("Đỏ + Đỏ -> lọt tia Đỏ", "Đỏ + Lục -> Tối đen (hấp thụ hết)", "Kiểm chứng đủ lọt màu & hấp thụ", "Kính lọc + reset")

    if eng == "L9_M_SPRING_SERIES_PARALLEL":
        vm.press_key("g"); assert vm.vars["Độ giãn (cm)"] == 4 and vm.vars["Thử Nối tiếp"] == 1
        vm.press_key("1"); vm.press_key("g"); assert vm.vars["Độ giãn (cm)"] == 1 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Kiểu ghép"] == "Nối tiếp"
        return ("20N Nối tiếp -> giãn 4 cm", "20N Song song -> giãn 1 cm (giảm 4 lần)", "Đối chứng 2 cách ghép lò xo", "Ghép lò xo + reset")

    if eng == "L9_M_SOLAR_PLANET_ORBIT_YEAR":
        for _ in range(8): vm.press_key("t")
        assert vm.vars["Vòng Thủy"] == 4 and vm.vars["Vòng Trái Đất"] == 2 and vm.vars["Vòng Hỏa"] == 1 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Nhịp thời gian"] == 0
        return ("Sau 8 nhịp: Thủy quay 4 vòng", "Trái Đất 2 vòng, Hỏa 1 vòng", "Hội tụ đúng BCNN(2,4,8)=8", "Quỹ đạo + reset")

    if eng == "L9_M_ACID_BASE_NEUTRALIZE":
        vm.press_key("1"); vm.press_key("1"); vm.press_key("1")  # 2->4->6->8 (Vượt kiềm = 1!)
        assert vm.vars["pH cốc"] == 8 and vm.vars["Vượt kiềm"] == 1
        vm.press_key("2"); assert vm.vars["pH cốc"] == 7 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["pH cốc"] == 2 and vm.vars["Vượt kiềm"] == 0
        return ("2->4->6->8 (vượt sang kiềm)", "Nhỏ ngược 1 giọt axit (-1) về đúng pH=7", "Đếm tổng 4 giọt chuẩn độ", "Trung hòa pH + reset")

    if eng == "L9_M_WATER_PHASE_LATENT_HEAT":
        vm.press_key("1"); assert vm.vars["Nhiệt độ (°C)"] == 0 and vm.vars["Đá còn lại"] == 2
        vm.press_key("1"); assert vm.vars["Nhiệt độ (°C)"] == 0 and vm.vars["Đá còn lại"] == 1 and vm.vars["Nhịp giữ 0°C"] == 1
        vm.press_key("1"); assert vm.vars["Nhiệt độ (°C)"] == 0 and vm.vars["Đá còn lại"] == 0 and vm.vars["Nhịp giữ 0°C"] == 2
        vm.press_key("1"); assert vm.vars["Nhiệt độ (°C)"] == 10 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Nhiệt độ (°C)"] == -10
        return ("-10°C -> 0°C bắt đầu tan đá", "2 nhịp giữ nguyên 0°C (nhiệt ẩn)", "Tan sạch mới tăng lên +10°C", "Nhiệt ẩn + reset")

    if eng == "L9_M_TRANSPIRATION_BALANCE":
        vm.press_key("t"); vm.press_key("t"); assert vm.vars["Nước trong cây"] == 2 and vm.vars["Thấy Héo"] == 1  # 4->3->2 Héo!
        vm.press_key("1")  # Tắt nắng gắt -> mát (+2 -1 = +1/h)
        vm.press_key("2"); vm.press_key("t")  # +2+2-1 = +3 -> 5
        vm.press_key("t"); assert vm.vars["Nước trong cây"] == 6 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Nước trong cây"] == 4
        return ("Nắng gắt 2h tụt về 2 -> Héo", "Giảm nắng + tưới gốc hồi về 6", "Đặt lại sạch về 4", "Thoát hơi + reset")

    if eng == "L9_M_SEISMIC_P_S_WAVE_GAP":
        vm.queue_answers(["18", "42"])  # 18: P=3, S=6 -> gap=3 (<5); 42: P=7, S=14 -> gap=7 (>=5)!
        vm.press_key("a"); assert vm.vars["Cảnh báo sớm (s)"] == 3 and vm.vars["Thử Tức thời"] == 1
        vm.press_key("a"); assert vm.vars["Cảnh báo sớm (s)"] == 7 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Cảnh báo sớm (s)"] == 0
        return ("18km: P=3s, S=6s -> trễ 3s (Tức thời)", "42km: P=7s, S=14s -> trễ 7s (Kịp sơ tán)", "Kiểm đủ 2 ngưỡng cảnh báo", "Sóng P-S + reset")

    if eng == "L9_M_SUBMARINE_BALLAST_DEPTH":
        vm.press_key("1"); vm.press_key("t"); vm.press_key("t"); assert vm.vars["Độ sâu (m)"] == 20 and vm.vars["Đã chạm 20m"] == 1
        vm.press_key("2"); vm.press_key("t"); assert vm.vars["Nước dằn"] == 2 and vm.vars["Độ sâu (m)"] == 20 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Độ sâu (m)"] == 10
        return ("Dằn=3 lặn 10m->15m->20m", "Xả về Dằn=2 giữ cân bằng tại 20m", "Đặt lại về 10m, Dằn=2", "Tàu ngầm + reset")

    if eng == "L9_M_POLLINATOR_FLOWER_LOOP":
        vm.press_key("1"); vm.press_key("t"); assert vm.vars["Đàn ong"] == 1 and vm.vars["Quả kết"] == 0 and vm.vars["Thấy Suy giảm"] == 1
        vm.press_key("2"); vm.press_key("t"); vm.press_key("t")  # 2 ong -> +2, +2 = 4 Quả!
        assert vm.vars["Quả kết"] == 4 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Đàn ong"] == 2 and vm.vars["Quả kết"] == 0
        return ("Phun thuốc: giảm ong, 0 quả kết", "Trồng hoa sạch phục hồi 2 ong", "2 mùa thu đủ 4 quả kết", "Ong-Hoa + reset")

    if eng == "L9_M_INSULATION_COOLING_RATE":
        for _ in range(3): vm.press_key("t")  # Cốc mở: 80->65->50->35°C
        assert vm.vars["Nhiệt nước (°C)"] == 35 and vm.vars["Thử Cốc mở"] == 1
        vm.press_key("1")  # Bình giữ nhiệt -> 80°C
        for _ in range(3): vm.press_key("t")  # 80->75->70->65°C -> Hoàn thành!
        assert vm.vars["Nhiệt nước (°C)"] == 65 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Vỏ bình"] == "Cốc mở"
        return ("Cốc mở sau 3 nhịp tụt 35°C", "Bình giữ nhiệt sau 3 nhịp giữ 65°C", "Không bao giờ nguội dưới 20°C", "Giữ nhiệt + reset")

    if eng == "L9_M_BRAKING_DIST_SPEED_SQ":
        vm.press_key("g"); assert vm.vars["Tổng dừng (m)"] == 4 and vm.vars["Thử An toàn"] == 1
        vm.press_key("1"); assert vm.vars["Quãng phanh (m)"] == 8  # V=4 -> V²/2=8 (tăng 4 lần!)
        vm.press_key("1"); vm.press_key("g"); assert vm.vars["Tổng dừng (m)"] == 24 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Tốc độ V"] == 2
        return ("V=2 -> S_phanh=2m, Tổng=4m (An toàn)", "V=4 -> S_phanh=8m (tăng 4 lần!)", "V=6 -> Tổng=24m (>15m nguy hiểm)", "Phanh xe + reset")

    if eng == "L9_M_SOIL_EROSION_TREE_COVER":
        vm.press_key("t"); assert vm.vars["Đất trôi (tấn)"] == 6 and vm.vars["Thử Sạt lở"] == 1
        vm.press_key("1"); vm.press_key("1"); vm.press_key("t")  # 100% -> 6 - 4 = 2 tấn!
        assert vm.vars["Đất trôi (tấn)"] == 2 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Che phủ cây (%)"] == 0
        return ("Đồi trọc 0% mất 6 tấn đất (Sạt lở)", "Phủ rừng 100% chỉ mất 2 tấn (An toàn)", "Đối chứng vai trò rễ cây", "Chống xói mòn + reset")

    if eng == "L9_M_COMPOST_C_N_RATIO":
        vm.press_key("g"); assert vm.vars["Chất lượng ủ"] == "Quá ướt có mùi" and vm.vars["Thử Quá ướt"] == 1
        vm.press_key("2"); vm.press_key("2"); vm.press_key("g")  # Xanh=3, Nâu=3 -> Phân mùn chuẩn!
        assert vm.vars["Chất lượng ủ"] == "Phân mùn chuẩn" and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Lá khô nâu"] == 1
        return ("3 Xanh / 1 Nâu -> Quá ướt có mùi", "Thêm 2 Lá nâu (3/3) -> Phân mùn chuẩn", "Kiểm chặn Quá khô khi Nâu > 2×Xanh", "Ủ phân + reset")

    if eng == "L9_M_SOUND_PITCH_STRING_LEN":
        vm.press_key("g"); assert vm.vars["Cao độ mô phỏng"] == 10 and vm.vars["Thử Âm trầm"] == 1
        vm.press_key("1"); vm.press_key("1"); vm.press_key("2"); vm.press_key("g")  # Dài 20, Căng 2 -> (60-20)*2 = 80 >= 70!
        assert vm.vars["Cao độ mô phỏng"] == 80 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Dài dây (cm)"] == 50
        return ("Dài 50, Căng 1 -> 10 (Âm trầm)", "Dài 20, Căng 2 -> 80 (Âm cao >=70)", "Đủ 2 cực trầm & cao", "Dây đàn + reset")

    if eng == "L9_M_SALINITY_FREEZE_POINT":
        vm.press_key("g"); assert vm.vars["Trạng thái băng"] == "Đóng băng cứng" and vm.vars["Thử Đóng băng"] == 1
        vm.press_key("1"); vm.press_key("1"); vm.press_key("1"); vm.press_key("g")  # 3 muối -> Điểm đông -6°C < -4°C -> Tan!
        assert vm.vars["Điểm đông (°C)"] == -6 and vm.vars["Trạng thái băng"] == "Tan chảy thành nước" and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Độ mặn (thìa)"] == 0
        return ("0 muối (0°C) tại -4°C -> Đóng băng", "3 muối hạ điểm đông -6°C -> Tan chảy", "Chứng minh tác dụng rải muối", "Đông đặc + reset")

    if eng == "L9_M_WIND_TURBINE_CUTOFF":
        vm.press_key("1"); vm.press_key("1"); assert vm.vars["Công suất (kW)"] == 20 and vm.vars["Thử Phát điện"] == 1  # Gió 10 -> 20kW
        vm.press_key("1"); vm.press_key("1"); assert vm.vars["Tốc độ gió"] == 20 and vm.vars["Công suất (kW)"] == 0 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Tốc độ gió"] == 0
        return ("Gió 10 -> phát 20 kW", "Gió >=20 tự Phanh bão về 0 kW", "Bảo vệ tua-bin khỏi gãy cánh", "Tua-bin gió + reset")

    if eng == "L9_M_CIRCUIT_SHORT_FUSE":
        vm.press_key("1"); vm.press_key("3"); assert vm.vars["Tổng dòng (A)"] == 12 and vm.vars["Cầu chì đứt"] == 1  # 6+6=12 > 10!
        vm.press_key("4"); assert vm.vars["Cầu chì đứt"] == 1  # chưa giảm tải -> chặn thay!
        vm.press_key("3"); vm.press_key("2"); vm.press_key("4")  # tắt Bếp, bật Quạt -> 6+2=8A -> thay cầu chì OK -> Hoàn thành!
        assert vm.vars["Tổng dòng (A)"] == 8 and vm.vars["Cầu chì đứt"] == 0 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Tổng dòng (A)"] == 0
        return ("Ấm 6A + Bếp 6A = 12A -> Đứt cầu chì", "Chặn thay cầu chì khi vẫn >10A", "Giảm còn 8A (Ấm+Quạt) -> Thay OK", "Cầu chì + reset")

    if eng == "L9_H_LENS_IMAGE_EQUATION":
        modes = ["Ảnh ảo phóng đại", "Ảnh ở vô cực", "Ảnh thật phóng đại",
                 "Ảnh thật bằng vật", "Ảnh thật thu nhỏ"]
        for i, mode in enumerate(modes[:4]):
            if i:
                vm.press_key("1")
            vm.press_key("g")
            assert vm.vars["Vị trí d (cm)"] == 5 + i * 5
            assert vm.lists["Chế độ đã gặp"] == modes[:i + 1]
            assert vm.vars["Trạng thái"] == "Đang chạy"
        vm.press_key("g")
        assert vm.lists["Chế độ đã gặp"] == modes[:4]
        assert vm.vars["Trạng thái"] == "Đang chạy"
        vm.press_key("1"); vm.press_key("g")
        assert vm.vars["Vị trí d (cm)"] == 25
        assert vm.lists["Chế độ đã gặp"] == modes
        assert vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex)
        assert vm.vars["Vị trí d (cm)"] == 5 and len(vm.lists["Chế độ đã gặp"]) == 0
        return ("d=5→Ảo, d=10→Vô cực", "d=15→Thật lớn, d=20→Bằng vật; đo lặp vẫn 4",
                "d=25→Thật thu nhỏ; đủ 5 mới hoàn thành", "Đặt lại về d=5, danh sách rỗng")

    if eng == "L9_H_HOOKE_PLASTIC_HYSTERESIS":
        vm.press_key("1"); vm.press_key("1"); vm.press_key("2"); vm.press_key("2")  # 0->4->0: đàn hồi sạch!
        assert vm.vars["Độ dài giãn (cm)"] == 0 and vm.vars["Thử đàn hồi về 0"] == 1
        vm.press_key("1"); vm.press_key("1"); vm.press_key("1"); assert vm.vars["Biến dạng dư (cm)"] == 2  # 6N > 4N!
        vm.press_key("2"); vm.press_key("2"); vm.press_key("2")  # Lực về 0N nhưng giãn vẫn còn 2cm!
        assert vm.vars["Lực kéo (N)"] == 0 and vm.vars["Độ dài giãn (cm)"] == 2 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Biến dạng dư (cm)"] == 0
        return ("Kéo 4N rồi thả về đúng 0 cm", "Kéo 6N (>4N) gây Biến dạng dư 2 cm", "Thả về 0N lò xo vẫn dài dư 2 cm", "Đàn hồi-Dẻo + reset")

    if eng == "L9_H_PHOTOSYNTHESIS_LIMITING":
        vm.press_key("1"); vm.press_key("g"); assert vm.vars["Lượng Oxy"] == 2 and vm.vars["Yếu tố kìm hãm"] == "Nước"  # tăng Sáng lên 8 nhưng Oxy vẫn = 2!
        vm.press_key("3"); vm.press_key("3"); vm.press_key("g"); assert vm.vars["Lượng Oxy"] == 6 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Nước"] == 2
        return ("Tăng Sáng lên 8 nhưng Nước=2 -> Oxy vẫn 2", "Tăng Nước lên 6 -> Oxy nhảy lên 6", "Chẩn đoán chuẩn Yếu tố kìm hãm", "Liebig + reset")

    if eng == "L9_H_CORAL_BLEACHING_RECOVERY":
        vm.press_key("t"); assert vm.vars["Sức khỏe san hô"] == 40 and vm.vars["Tẩy trắng"] == 1  # 70-30=40 Tẩy trắng!
        vm.press_key("2"); vm.press_key("2"); assert vm.vars["Nhiệt biển (°C)"] == 28  # hạ nhiệt biển về 28°C
        vm.press_key("t"); vm.press_key("t"); assert vm.vars["Sức khỏe san hô"] == 80 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Tẩy trắng"] == 0
        return ("32°C làm san hô tụt 40 (Tẩy trắng)", "Hạ xuống 28°C trước khi về 0", "2 tháng phục hồi lên 80 khỏe mạnh", "San hô + reset")

    if eng == "L9_H_SOLUBILITY_COOL_CRYSTAL":
        vm.press_key("1"); vm.press_key("1"); vm.press_key("1"); vm.press_key("1"); assert vm.vars["Muối hòa tan (g)"] == 60 and vm.vars["Chặn bão hòa"] == 1
        vm.press_key("2"); assert vm.vars["Tinh thể kết tinh (g)"] == 40 and vm.vars["Muối hòa tan (g)"] == 20 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Tinh thể kết tinh (g)"] == 0
        return ("80°C hòa tan tối đa 60g (chặn 80g)", "Làm lạnh về 20°C (trần 20g)", "Kết tinh chính xác 40g tinh thể", "Kết tinh + reset")

    if eng == "L9_H_ORBIT_ECLIPSE_TILT_NODE":
        vm.press_key("g"); assert vm.vars["Thử Lệch nút"] == 1
        vm.press_key("2"); vm.press_key("g"); assert vm.vars["Kết luận thiên thực"] == "Nhật thực"
        vm.press_key("1"); vm.press_key("g"); assert vm.vars["Kết luận thiên thực"] == "Nguyệt thực" and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Nút quỹ đạo"] == 0
        return ("Nút=0 (nghiêng 5°) -> không thiên thực", "Nút=1 + Trăng mới -> Nhật thực", "Nút=1 + Trăng tròn -> Nguyệt thực", "Nút quỹ đạo + reset")

    if eng == "L9_H_SEISMIC_TRIANGULATE_3":
        vm.press_key("g"); assert vm.vars["Số trạm khớp"] == 1 and vm.vars["Thử Khớp 1 trạm"] == 1  # (3,0): 9==9 (Trạm 1 khớp), (3-4)^2=1!=25!
        vm.press_key("1"); vm.press_key("1")  # X: 3->4->0
        vm.press_key("2"); vm.press_key("2"); vm.press_key("2")  # Y: 0->3 => (0, 3)!
        vm.press_key("g"); assert vm.vars["Số trạm khớp"] == 2 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Tọa độ X"] == 3
        return ("(3,0) chỉ khớp Trạm 1 (1/2)", "(0,3) khớp đồng thời 0²+3²=9 & 4²+3²=25", "Định vị chính xác tâm chấn (0,3)", "Định vị 2 trạm + reset")

    if eng == "L9_H_PREDATOR_PREY_STEP":
        # Thỏ=8, Cáo=2, Cỏ=1 -> T1: Thỏ=8+4-6=6; T2: Thỏ=6+4-6=4; T3: Thỏ=4+4-6=2 -> sống cả 3 mùa! (if Cáo=3, Thỏ dies!)
        vm.press_key("t"); vm.press_key("t"); vm.press_key("t")
        assert vm.vars["Mùa cân bằng"] == 3 and vm.vars["Số Thỏ"] == 2 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Số Thỏ"] == 8
        return ("Cỏ=1, Cáo=2: Thỏ giảm dần 8->6->4->2", "Giữ cả 2 loài không tuyệt chủng 3 mùa", "Hỗ trợ điều tiết Cáo [2] & Cỏ [1]", "Thỏ-Cáo + reset")

    if eng == "L9_H_GREENHOUSE_ALBEDO_LOOP":
        vm.press_key("t"); assert vm.vars["Băng cực"] == 2 and vm.vars["Tăng nhiệt (°C)"] == 3 and vm.vars["Hiệu ứng phản xạ băng"] == 1
        vm.press_key("2"); vm.press_key("t"); assert vm.vars["Mức CO2"] == 1 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Băng cực"] == 3
        return ("CO2=2 làm tan băng xuống 2 -> +3°C!", "Trồng rừng hạ CO2=1 chặn vòng phản hồi", "Ổn định khí hậu hoàn thành", "Phản xạ băng + reset")

    if eng == "L9_H_OSMOSIS_CELL_TONICITY":
        vm.press_key("t"); assert vm.vars["Thể tích TB"] == 70 and vm.vars["Thử Trương an toàn"] == 1  # Thực vật + nước ngọt -> trương an toàn 70!
        vm.press_key("2"); vm.press_key("2"); vm.press_key("t"); assert vm.vars["Thể tích TB"] == 30 and vm.vars["Thử Co nguyên sinh"] == 1  # Nước muối -> Co 30!
        vm.press_key("1"); vm.press_key("2"); vm.press_key("t")  # Động vật + Nước ngọt(1) -> Vỡ 90 -> Hoàn thành!
        assert vm.vars["Thể tích TB"] == 90 and vm.vars["Thử Vỡ TB động vật"] == 1 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Loại tế bào"] == "Thực vật" and vm.vars["Muối ngoài"] == 1
        return ("Thực vật trong nước ngọt -> Trương an toàn (70)", "Nước muối (9) -> Co nguyên sinh (30)", "Động vật trong nước ngọt -> Vỡ TB (90)", "Thẩm thấu TV-ĐV + reset")

    if eng == "L9_H_PENDULUM_RESONANCE_PUSH":
        vm.press_key("t"); assert vm.vars["Biên độ xích đu"] == 10 and vm.vars["Thử lệch nhịp"] == 1  # nhịp 1 lệch!
        vm.press_key("1"); vm.press_key("t"); vm.press_key("t")  # nhịp 2 đúng chu kỳ -> 10->30->50!
        assert vm.vars["Biên độ xích đu"] == 50 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Nhịp đẩy"] == 1
        return ("Đẩy lệch nhịp (1) giữ biên độ 10", "Đẩy đúng chu kỳ (2) -> 10->30->50", "Cộng hưởng đạt >=50 hoàn thành", "Cộng hưởng + reset")

    if eng == "L9_H_ACID_RAIN_LIMESTONE_BUF":
        vm.press_key("1"); vm.press_key("1"); assert vm.vars["pH hồ"] == 7 and vm.vars["Đệm đá vôi"] == 0 and vm.vars["Cá gặp nguy"] == 0
        vm.press_key("1"); assert vm.vars["pH hồ"] == 5 and vm.vars["Cá gặp nguy"] == 1  # cạn đệm -> pH tụt 5!
        vm.press_key("2"); vm.press_key("2"); assert vm.vars["pH hồ"] == 7 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Đệm đá vôi"] == 2
        return ("2 trận đầu đệm đá vôi giữ pH=7", "Trận 3 cạn đệm làm pH tụt 5 (Cá nguy)", "Rải vôi phục hồi về pH=7 an toàn", "Hệ đệm + reset")

    if eng == "L9_H_THERMAL_EQUILIBRIUM_MIX":
        vm.press_key("g"); assert vm.vars["Nhiệt pha (°C)"] == 50 and vm.vars["Thử 50°C"] == 1  # 1:1 -> 50°C
        vm.press_key("2"); vm.press_key("2"); vm.press_key("g")  # 1 nóng (80) + 3 lạnh (20) = 140/4 = 35°C!
        assert vm.vars["Nhiệt pha (°C)"] == 35 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Ca lạnh (20°C)"] == 1
        return ("1 nóng + 1 lạnh = 50°C", "1 nóng + 3 lạnh = 140/4 = 35°C", "Cân bằng nhiệt chuẩn theo khối lượng", "Pha nước + reset")

    if eng == "L9_H_BATTERY_CIRCUIT_OHM_LAMP":
        vm.press_key("g"); assert vm.vars["Bóng cháy"] == 1  # 9V / 2Ω = 4.5A > 3A -> cháy bóng!
        vm.press_key("g"); assert "thay bóng" in vm.vars["Tình trạng đèn"]
        vm.press_key("3"); vm.press_key("2"); vm.press_key("g")  # Thay bóng, R=3Ω -> 9/3 = 3A -> Sáng chuẩn!
        assert vm.vars["Dòng I"] == 3 and vm.vars["Tình trạng đèn"] == "Sáng chuẩn" and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Bóng cháy"] == 0
        return ("9V/2Ω = 4.5A (>3A) -> Cháy bóng!", "Chặn chạy tiếp cho tới khi bấm [3] thay bóng", "Chỉnh R=3Ω (9/3=3A) -> Sáng chuẩn", "Định luật Ôm + reset")

    if eng == "L9_H_WATER_FILTRATION_LAYERS":
        vm.press_key("2"); assert vm.vars["Tắc than"] == 1 and vm.vars["Mùi bẩn"] == 6  # lọc than trước sỏi -> tắc!
        vm.press_key("1"); vm.press_key("2"); vm.press_key("g")
        assert vm.vars["Độ đục"] == 2 and vm.vars["Mùi bẩn"] == 0 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Độ đục"] == 10
        return ("Chạy than khi Đục=10 -> Tắc than=1", "[1] Sỏi/Cát (Đục=2) -> [2] Than (Mùi=0)", "[G] xác nhận nước sạch hoàn thành", "Lọc nước + reset")

    if eng == "L9_H_BLOOD_OXYGEN_EXERCISE":
        vm.press_key("1"); vm.press_key("t"); assert vm.vars["Oxy máu (%)"] == 90 and vm.vars["Cảnh báo hụt hơi"] == 1
        vm.press_key("2"); vm.press_key("2"); vm.press_key("t"); assert vm.vars["Oxy máu (%)"] == 92 and vm.vars["Phút chạy bền"] == 1
        vm.press_key("2"); vm.press_key("2"); vm.press_key("t"); assert vm.vars["Phút chạy bền"] == 2 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Oxy máu (%)"] == 98
        return ("Chạy không thở sâu -> Oxy tụt 90 (Hụt hơi)", "Hít thở sâu [2] giữ Oxy >= 92%", "Duy trì 2 phút chạy bền an toàn", "Hô hấp + reset")

    if eng == "L9_H_SOLAR_PANEL_TILT_POWER":
        vm.press_key("g"); assert vm.vars["Hiệu suất (%)"] == 40  # Hè(15°) vs tấm 45° -> 40%
        vm.press_key("2"); vm.press_key("g"); assert vm.vars["Góc tấm pin"] == 15 and vm.vars["Hiệu suất (%)"] == 100 and vm.vars["Đạt Hè 100%"] == 1
        vm.press_key("1"); vm.press_key("2"); vm.press_key("2"); vm.press_key("g")  # Đông(45°), tấm 45° -> 100% -> Hoàn thành!
        assert vm.vars["Đạt Đông 100%"] == 1 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo9(vm, ex); assert vm.vars["Mùa"] == "Hè"
        return ("Hè tối ưu 15° đạt 100%", "Đông đổi sang 45° đạt 100%", "Góc sai lệch giảm 2% mỗi độ", "Pin Mặt Trời + reset")

    raise ValueError(f"Missing Lô 9 VM test for {eng}")


# ===== Lô 10 =====
def _start_lo10(vm, ex):
    vm.click_flag()
    if ex["style"] == "da_nang":
        assert vm.vars["Trạng thái"] == "Màn chào"
        vm.press_key("space")
    assert vm.vars["Trạng thái"] == "Đang chạy"


def _reset_lo10(vm, ex):
    if ex["style"] == "da_nang":
        vm.press_key("q")
        assert vm.vars["Trạng thái"] == "Màn chào"
        vm.press_key("space")
    else:
        vm.press_key("r")
    assert vm.vars["Trạng thái"] == "Đang chạy"


def test_lo10_vm(vm, ex):
    eng = ex["engine"]
    _start_lo10(vm, ex)

    if eng == "L10_E_PIGEON_STORM_ROUTE":
        vm.press_key("2"); vm.press_key("3"); assert vm.vars["Kết thúc"] == "Thư nhòe mực cần đọc lại"
        _reset_lo10(vm, ex)
        vm.press_key("1"); vm.press_key("3"); assert vm.vars["Kết thúc"] == "Thư khô nguyên vẹn" and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo10(vm, ex); assert vm.vars["Cảnh"] == 1
        return ("Bay tay không [2]->[3] -> Thư nhòe mực", "Bọc áo dầu [1]->[3] -> Thư khô nguyên vẹn", "Cùng phím cuối [3] ra 2 kết cục", "Áo dầu + reset")

    if eng == "L10_E_POTTERY_CLAY_FIRE":
        vm.press_key("2"); assert vm.vars["Nứt mộc"] == 1
        vm.press_key("3"); assert vm.vars["Kết thúc"] == "Bình rạn từ lúc phơi mộc"
        _reset_lo10(vm, ex)
        vm.press_key("1"); vm.press_key("3"); assert vm.vars["Kết thúc"] == "Bình nứt do vội nung"
        _reset_lo10(vm, ex)
        vm.press_key("1"); vm.press_key("2"); vm.press_key("3"); assert vm.vars["Kết thúc"] == "Bình gốm chín đẹp" and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo10(vm, ex); assert vm.vars["Đất mịn"] == 0 and vm.vars["Nứt mộc"] == 0
        return ("Phơi trước nhào -> Nứt mộc & rạn bình", "Bỏ qua phơi nắng -> Nứt do vội nung", "Đủ 1->2->3 -> Bình gốm chín đẹp", "Lò gốm + reset")

    if eng == "L10_E_DEER_TRAIL_GUIDE":
        vm.press_key("2"); assert vm.vars["Lần lạc sương"] == 1 and vm.vars["Trạng thái"] == "Đang chạy"
        vm.press_key("1"); vm.press_key("2"); assert vm.vars["Kết thúc"] == "Về trạm kiểm lâm an toàn" and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo10(vm, ex); assert vm.vars["Đánh dấu lá"] == 0
        return ("Không đánh dấu lá -> Lạc sương", "Đánh dấu lá [1] -> Về trạm an toàn", "Đặt lại sạch trạng thái", "Rừng sương + reset")

    if eng == "L10_E_PUPPET_BACKSTAGE_PROP":
        vm.press_key("3"); vm.press_key("3"); vm.press_key("3"); vm.press_key("g"); assert vm.vars["Kết thúc"] == "Nước tràn thủy đình: cần xả bớt"
        _reset_lo10(vm, ex)
        vm.press_key("1"); vm.press_key("2"); vm.press_key("g"); assert vm.vars["Kết thúc"] == "Thủy đình cạn nước: hoãn diễn"
        _reset_lo10(vm, ex)
        vm.press_key("3"); vm.press_key("3"); vm.press_key("3"); vm.press_key("4"); vm.press_key("1"); vm.press_key("2"); vm.press_key("g")
        assert vm.vars["Mực nước đình"] == 2 and vm.vars["Kết thúc"] == "Khán giả vỗ tay vang" and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo10(vm, ex); assert vm.vars["Mực nước đình"] == 0
        return ("Nước=3 -> Tràn thủy đình; <2 -> Cạn", "Xả bớt [4] về đúng 2 + sào & trống", "Khán giả vỗ tay vang (4 kết cục)", "Thủy đình + reset")

    if eng == "L10_E_LIGHTHOUSE_OIL_WICK":
        vm.press_key("1"); vm.press_key("1"); vm.press_key("3"); vm.press_key("2"); assert vm.vars["Kính ám muội"] == 1 and vm.vars["Lau kính"] == 0
        vm.press_key("g"); assert vm.vars["Kết thúc"] == "Kính bám muối/muội: tầm chiếu ngắn"
        _reset_lo10(vm, ex)
        vm.press_key("1"); vm.press_key("1"); vm.press_key("2"); vm.press_key("3"); vm.press_key("g"); assert vm.vars["Kết thúc"] == "Tàu cập bến an toàn"
        _reset_lo10(vm, ex); assert vm.vars["Can dầu"] == 3 and vm.vars["Mức dầu"] == 0
        return ("Lau kính rồi mới cắt bấc -> Ám muội", "Rót 2L từ Can 3L + cắt bấc trước lau kính", "Tàu cập bến an toàn (4 kết cục)", "Hải đăng + reset")

    if eng == "L10_E_TIME_NOTE_PARCEL":
        vm.press_key("g"); assert vm.vars["Kết thúc"] == "Cổng chưa mở: hãy chọn kỷ vật" and vm.vars["Trạng thái"] == "Đang chạy"
        vm.press_key("1"); vm.press_key("g"); assert vm.vars["Kết thúc"] == "Thiếu lời nhắn: người xưa chưa hiểu"
        _reset_lo10(vm, ex)
        vm.press_key("1"); vm.press_key("3"); vm.press_key("g"); assert vm.vars["Kết thúc"] == "Mở hội sáo tre quê hương"
        _reset_lo10(vm, ex)
        vm.press_key("2"); vm.press_key("3"); vm.press_key("g"); assert vm.vars["Kết thúc"] == "Tìm thấy kho sách phố cổ"
        _reset_lo10(vm, ex); assert vm.vars["Kỷ vật chọn"] == "Chưa chọn" and len(vm.lists["Hành trang"]) == 0
        return ("Chưa chọn/thiếu lời nhắn -> Báo lỗi rõ", "Sáo tre + Lời nhắn -> Hội sáo tre", "Bản đồ + Lời nhắn -> Kho sách phố cổ", "DS Hành trang + reset")

    if eng == "L10_E_PIGEON_CODE_WORD":
        vm.queue_answers(["SÔNG HÀN", "SÔNG HÀN"])
        vm.press_key("a"); assert vm.vars["Kết thúc"] == "Mật ngữ chưa hợp lệ" and vm.vars["Trạng thái"] == "Đang chạy"  # chưa hỏi ông lão!
        vm.press_key("1"); vm.press_key("a"); assert vm.vars["Kết thúc"] == "Mở kho sách cổ thành công" and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo10(vm, ex); assert vm.vars["Đã hỏi ông lão"] == 0
        return ("Đọc sớm trước khi hỏi -> Từ chối", "Hỏi ông lão [1] + đọc 'SÔNG HÀN' -> Mở", "Đặt lại sạch trạng thái", "Mật ngữ + reset")

    if eng == "L10_E_CLAY_GLAZE_COLOR":
        vm.press_key("2"); vm.press_key("3"); vm.press_key("2"); assert vm.vars["Hoa bị trôi"] == 1 and vm.vars["Lớp men"] == 2
        vm.press_key("g"); assert vm.vars["Kết thúc"] == "Men quá dày bị chảy"
        _reset_lo10(vm, ex)
        vm.press_key("2"); vm.press_key("3"); vm.press_key("g"); assert vm.vars["Kết thúc"] == "Giải Nhất làng nghề"
        _reset_lo10(vm, ex); assert vm.vars["Lớp men"] == 0 and vm.vars["Hoa bị trôi"] == 0
        return ("Tráng men chồng lớp 2 -> Trôi hoa & chảy men", "Đúng 1 lớp Ngọc + Vẽ hoa -> Giải Nhất", "3 kết thúc kỹ thuật gốm", "Men gốm + reset")

    if eng == "L10_E_FOREST_CAMP_FIRE":
        vm.press_key("1"); vm.press_key("2"); vm.press_key("g"); assert vm.vars["Kết thúc"] == "Bị nhắc nhở an toàn lửa"
        _reset_lo10(vm, ex)
        vm.press_key("1"); vm.press_key("2"); vm.press_key("3"); vm.press_key("g"); assert vm.vars["Kết thúc"] == "Nhận Huy hiệu Rừng Xanh"
        _reset_lo10(vm, ex); assert vm.vars["Dọn lá khô"] == 0
        return ("Quên dập lửa [3] -> Bị nhắc nhở", "Dọn lá + nấu + dập tắt -> Huy hiệu Xanh", "2 kết cục an toàn rừng", "Cắm trại + reset")

    if eng == "L10_E_PUPPET_DIALOGUE_CHOICE":
        vm.press_key("2"); vm.press_key("3"); assert vm.vars["Kết thúc"] == "Tự chèo một mình vất vả"
        _reset_lo10(vm, ex)
        vm.press_key("1"); vm.press_key("3"); assert vm.vars["Kết thúc"] == "Cả làng chèo thuyền tới giúp"
        _reset_lo10(vm, ex); assert vm.vars["Màn kịch"] == 1
        return ("Giữ riêng [2]->[3] -> Tự chèo vất vả", "Chia sẻ [1]->[3] -> Cả làng tới giúp", "Nhân quả 2 màn kịch rõ rệt", "Thiện chí + reset")

    if eng == "L10_E_STAR_CONSTELLATION_PATH":
        vm.press_key("g"); assert vm.vars["Bến cập"] == "Đảo Ngọc"
        vm.press_key("2"); vm.press_key("g"); assert vm.vars["Bến cập"] == "Vịnh San Hô" and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo10(vm, ex); assert vm.vars["Đến Đảo Ngọc"] == 0
        return ("Sao Bắc Đẩu -> Đảo Ngọc", "Sao Nam Tào -> Vịnh San Hô", "Khám phá đủ 2 bến đảo", "Sao đêm + reset")

    if eng == "L10_E_CLOCK_BELL_FESTIVAL":
        vm.press_key("1"); vm.press_key("2"); vm.press_key("3"); assert vm.vars["Kết thúc"] == "Chuông kêu nhỏ cần chỉnh thêm"  # mới 1 vòng cót!
        _reset_lo10(vm, ex)
        vm.press_key("1"); vm.press_key("1"); vm.press_key("2"); vm.press_key("3"); assert vm.vars["Kết thúc"] == "Chuông đồng ngân vang khai hội"
        _reset_lo10(vm, ex); assert vm.vars["Vòng cót"] == 0
        return ("Chỉ 1 vòng cót -> Chuông kêu nhỏ", "Đủ 2 vòng cót + lau chuông -> Ngân vang", "2 kết thúc tháp chuông", "Tháp chuông + reset")

    if eng == "L10_E_PIGEON_FEED_REST":
        vm.press_key("2"); assert vm.vars["Kết thúc"] == "Tới đích nhưng kiệt sức"
        _reset_lo10(vm, ex)
        vm.press_key("1"); vm.press_key("2"); assert vm.vars["Kết thúc"] == "Tới đích khỏe mạnh kèm quà Đảo 1"
        _reset_lo10(vm, ex); assert vm.vars["Sức bền"] == 2
        return ("Bay thẳng không nghỉ -> Kiệt sức", "Ghé Đảo 1 ăn hạt [1] -> Khỏe mạnh + quà", "2 kết cục thể lực rõ rệt", "Đảo 1 + reset")

    if eng == "L10_E_POTTERY_MARKET_TRADE":
        vm.press_key("2"); assert vm.vars["Thiếu xu"] == 1  # 10 < 15!
        vm.press_key("g"); assert vm.vars["Kết thúc"] == "Bình mộc giản dị tặng thầy"
        _reset_lo10(vm, ex)
        vm.press_key("1"); vm.press_key("2"); vm.press_key("g"); assert vm.vars["Kết thúc"] == "Bình men quý rực rỡ tặng thầy"
        _reset_lo10(vm, ex); assert vm.vars["Tiền xu"] == 10
        return ("10 xu chưa đủ mua men (Thiếu xu=1)", "Bán bình (+10) mua men -> Bình men quý", "Tặng sớm -> Bình mộc giản dị", "Chợ gốm + reset")

    if eng == "L10_E_DEER_BRIDGE_REPAIR":
        vm.press_key("1"); vm.press_key("3"); assert vm.vars["Kết thúc"] == "Cầu còn yếu: đi vòng men suối"
        _reset_lo10(vm, ex)
        vm.press_key("1"); vm.press_key("1"); vm.press_key("2"); vm.press_key("3"); assert vm.vars["Kết thúc"] == "Đàn nai qua cầu tre an toàn"
        _reset_lo10(vm, ex); assert vm.vars["Bó tre"] == 0
        return ("Thiếu tre/dây -> Đi vòng men suối", "Đủ 2 bó tre + dây buộc -> Qua cầu an toàn", "2 kết cục qua suối", "Cầu tre + reset")

    if eng == "L10_E_PUPPET_RAIN_STAGE":
        vm.press_key("t"); assert vm.vars["Đồ bị ướt"] == 1  # mưa lúc chưa che!
        vm.press_key("g"); assert vm.vars["Kết thúc"] == "Trời còn mưa chưa thể diễn" and vm.vars["Trạng thái"] == "Đang chạy"
        vm.press_key("t"); vm.press_key("g"); assert vm.vars["Kết thúc"] == "Ướt sân khấu phải sửa rối"
        _reset_lo10(vm, ex)
        vm.press_key("1"); vm.press_key("2"); vm.press_key("t"); vm.press_key("t"); vm.press_key("g")
        assert vm.vars["Đồ bị ướt"] == 0 and vm.vars["Kết thúc"] == "Diễn tiếp trọn vẹn sau mưa"
        _reset_lo10(vm, ex); assert vm.vars["Phút mưa còn"] == 2
        return ("Chưa che lúc mưa -> Đồ bị ướt=1", "Còn mưa chưa cho diễn lại", "Che trước 2 phút mưa -> Diễn trọn vẹn", "Mưa rào + reset")

    if eng == "L10_E_LIGHTHOUSE_FOG_HORN":
        vm.press_key("1"); vm.press_key("g"); assert vm.vars["Kết thúc"] == "Sương che đèn: cần đủ 2 nhịp còi"
        _reset_lo10(vm, ex)
        vm.press_key("2"); vm.press_key("2"); vm.press_key("g"); assert vm.vars["Kết thúc"] == "Tàu nghe còi tránh đá ngầm"
        _reset_lo10(vm, ex)
        vm.press_key("w"); vm.press_key("1"); vm.press_key("g"); assert vm.vars["Kết thúc"] == "Trời quang: tàu thấy đèn cập bến"
        _reset_lo10(vm, ex); assert vm.vars["Thời tiết"] == "Sương dày" and vm.vars["Nhịp còi sương"] == 0
        return ("Sương dày chỉ bật đèn -> Chưa đủ", "Sương dày + 2 nhịp còi -> Tránh đá ngầm", "Trời quang [W] + đèn -> Cập bến", "Thích ứng thời tiết")

    if eng == "L10_M_PIGEON_3_ISLAND_RELAY":
        vm.press_key("2"); assert vm.vars["Kết thúc"] == "Gió ngược quá mạnh: phải quay bờ"
        _reset_lo10(vm, ex)
        vm.press_key("1"); vm.press_key("2"); assert vm.vars["Kết thúc"] == "Tiếp sức Đảo 1 vượt bão thành công"
        _reset_lo10(vm, ex)
        vm.press_key("w"); vm.press_key("2"); assert vm.vars["Kết thúc"] == "Xuôi gió bay thẳng về đích"
        _reset_lo10(vm, ex); assert vm.vars["Gió biển"] == "Gió ngược"
        return ("Gió ngược bay thẳng -> Quay bờ", "Gió ngược nghỉ Đảo 1 -> Vượt bão", "Gió thuận bay thẳng -> Về đích (3 kết)", "3 đảo + reset")

    if eng == "L10_M_POTTERY_KILN_TEMP_STORY":
        vm.press_key("3"); assert vm.vars["Kết thúc"] == "Gốm sống chưa chín"
        _reset_lo10(vm, ex)
        vm.press_key("1"); vm.press_key("1"); vm.press_key("3"); assert vm.vars["Kết thúc"] == "Gốm cháy sém quá lửa"
        _reset_lo10(vm, ex)
        vm.press_key("1"); vm.press_key("3"); assert vm.vars["Kết thúc"] == "Gốm da lươn tuyệt phẩm"
        _reset_lo10(vm, ex); assert vm.vars["Nhiệt lò"] == 1
        return ("Nhiệt 1 -> Gốm sống", "Nhiệt 3 -> Gốm cháy sém", "Nhiệt 2 -> Gốm da lươn tuyệt phẩm", "Canh lửa + reset")

    if eng == "L10_M_RAINFOREST_CLUE_LIST":
        vm.press_key("1"); vm.press_key("2"); vm.press_key("3"); vm.press_key("g"); assert vm.vars["Kết thúc"] == "Dính dấu nhiễu nên đi lạc hướng"
        _reset_lo10(vm, ex)
        vm.press_key("1"); vm.press_key("2"); vm.press_key("3"); vm.press_key("4"); vm.press_key("g")
        assert vm.vars["Dấu nhiễu"] == 0 and vm.vars["Kết thúc"] == "Giải cứu chú Sao La thành công"
        _reset_lo10(vm, ex); assert len(vm.lists["Manh mối"]) == 0 and vm.vars["Còn sức"] == 4
        return ("Dính dấu nhiễu [3] -> Đi lạc hướng", "Đối chiếu kiểm lâm [4] xóa nhiễu -> Giải cứu", "Quản lý sức=4 + DS Manh mối", "Lọc nhiễu + reset")

    if eng == "L10_M_PUPPET_3_ACT_SCRIPT":
        vm.press_key("1"); vm.press_key("1"); vm.press_key("1"); assert vm.vars["Kết thúc"] == "Đêm diễn vui nhưng chưa cao trào"
        _reset_lo10(vm, ex)
        vm.press_key("1"); vm.press_key("2"); vm.press_key("1"); assert vm.vars["Hứng thú"] == 6 and vm.vars["Kết thúc"] == "Đêm diễn xuất sắc vang dội"
        _reset_lo10(vm, ex); assert vm.vars["Hồi diễn"] == 1
        return ("1-1-1 (5 điểm) -> Chưa cao trào", "1-2-1 (6 điểm) -> Đêm diễn xuất sắc", "Đặt lại sạch về Hồi 1", "3 hồi kịch + reset")

    if eng == "L10_M_LIGHTHOUSE_RESCUE_BOAT":
        vm.press_key("g"); assert vm.vars["Kết thúc"] == "Trễ giờ chưa cứu tàu nào"
        _reset_lo10(vm, ex)
        vm.press_key("1"); vm.press_key("g"); assert vm.vars["Kết thúc"] == "Chỉ kịp cứu một tàu"
        _reset_lo10(vm, ex)
        vm.press_key("1"); vm.press_key("2"); vm.press_key("g"); assert vm.vars["Kết thúc"] == "Cứu an toàn cả hai tàu"
        _reset_lo10(vm, ex); assert vm.vars["Giờ còn"] == 3
        return ("0 tàu -> Trễ giờ; 1 tàu -> Kịp 1", "1h+2h = 3h -> Cứu an toàn cả hai tàu", "Đủ 3 kết cục theo quỹ giờ", "Cứu 2 tàu + reset")

    if eng == "L10_M_TIME_PORTAL_PARADOX":
        vm.press_key("1"); vm.press_key("3"); assert vm.vars["Kết thúc"] == "2026: Rợp bóng nhưng dễ ngập"
        _reset_lo10(vm, ex)
        vm.press_key("1"); vm.press_key("2"); vm.press_key("3"); assert vm.vars["Kết thúc"] == "2026: Làng xanh mát & bình yên"
        _reset_lo10(vm, ex); assert vm.vars["Năm hiện tại"] == 1990
        return ("Chỉ trồng cây -> 2026 dễ ngập", "Trồng cây + đắp đê -> 2026 xanh bình yên", "3 kết cục dòng thời gian", "1990-2026 + reset")

    if eng == "L10_M_PIGEON_DECOY_HAWK":
        vm.press_key("3"); assert vm.vars["Kết thúc"] == "Diều hâu chặn lối phải quay về"
        _reset_lo10(vm, ex)
        vm.press_key("2"); vm.press_key("3"); assert vm.vars["Kết thúc"] == "Luồn mây tránh diều hâu nhưng trễ"
        _reset_lo10(vm, ex)
        vm.press_key("1"); vm.press_key("3"); assert vm.vars["Kết thúc"] == "Thổi còi xua diều hâu giao xuất sắc"
        _reset_lo10(vm, ex); assert vm.vars["Còi gió"] == 0
        return ("Đi thẳng -> Diều hâu chặn lối", "Bay vòng mây -> Tránh được nhưng trễ", "Lấy Còi gió [1] -> Giao xuất sắc", "Diều hâu + reset")

    if eng == "L10_M_POTTERY_FESTIVAL_ORDER":
        vm.press_key("2"); assert vm.vars["Giao nhầm"] == 1
        vm.press_key("1"); vm.press_key("2"); vm.press_key("1"); assert vm.vars["Kết thúc"] == "Thợ chăm chỉ cần cẩn thận hơn"
        _reset_lo10(vm, ex)
        vm.press_key("1"); vm.press_key("2"); vm.press_key("1"); assert vm.vars["Kết thúc"] == "Danh hiệu Nghệ nhân trẻ"
        _reset_lo10(vm, ex); assert len(vm.lists["Đơn khách"]) == 3
        return ("Có giao nhầm -> Thợ chăm chỉ", "0 lỗi giao chuẩn 3 đơn -> Nghệ nhân trẻ", "Khôi phục DS 3 đơn khi reset", "Đơn gốm + reset")

    if eng == "L10_M_FOREST_RIVER_RAFT":
        vm.press_key("1"); vm.press_key("1"); vm.press_key("2"); vm.press_key("3"); vm.press_key("4"); vm.press_key("g")
        assert vm.vars["Tổng tải"] == 5 and vm.vars["Sức nổi bè"] == 4 and vm.vars["Kết thúc"] == "Quá tải: bè chìm phải quay bờ"
        _reset_lo10(vm, ex)
        vm.press_key("1"); vm.press_key("1"); vm.press_key("1"); vm.press_key("2"); vm.press_key("3"); vm.press_key("4"); vm.press_key("g")
        assert vm.vars["Sức nổi bè"] == 6 and vm.vars["Kết thúc"] == "Qua sông an toàn cùng Sóc và Rùa"
        _reset_lo10(vm, ex); assert vm.vars["Sức nổi bè"] == 0 and vm.vars["Tổng tải"] == 2
        return ("Tải 5 > Nổi 4 -> Quá tải bè chìm", "Nổi 6 >= Tải 5 + dây mây -> Chở đủ Sóc & Rùa", "4 kết cục cân bằng sức nổi", "Sức nổi bè + reset")

    if eng == "L10_M_PUPPET_VOICE_SYNC":
        vm.press_key("1"); vm.press_key("1"); vm.press_key("1"); assert vm.vars["Kết thúc"] == "Lệch nhịp vài đoạn cần tập thêm"
        _reset_lo10(vm, ex)
        vm.press_key("1"); vm.press_key("2"); vm.press_key("1"); assert vm.vars["Kết thúc"] == "Vở diễn ăn ý hoàn hảo"
        _reset_lo10(vm, ex); assert vm.vars["Lời thoại"] == 1
        return ("Lệch thoại 2 -> Cần tập thêm", "Khớp chuẩn 1-2-1 -> Vở diễn ăn ý", "Đặt lại sạch về Thoại 1", "Khớp thoại + reset")

    if eng == "L10_M_STAR_COMPASS_DRIFT":
        vm.press_key("2"); vm.press_key("2"); assert vm.vars["Kết thúc"] == "Trôi dạt sang bãi đá hoang"
        _reset_lo10(vm, ex)
        vm.press_key("1"); vm.press_key("1"); vm.press_key("2"); vm.press_key("2"); assert vm.vars["Kết thúc"] == "Cập chuẩn Cảng Tiên Sa"
        _reset_lo10(vm, ex); assert vm.vars["Lệch Đông"] == 2
        return ("Không bù dòng chảy -> Trôi bãi đá", "Chỉnh lái Tây ×2 rồi tiến -> Cảng Tiên Sa", "2 kết cục hải trình", "Dòng chảy + reset")

    if eng == "L10_M_TIME_CLOCK_3_GEARS":
        vm.press_key("2"); assert vm.vars["Kẹt răng"] == 1 and len(vm.lists["Bánh răng lắp"]) == 0
        vm.press_key("1"); vm.press_key("2"); vm.press_key("3"); vm.press_key("g"); assert vm.vars["Kết thúc"] == "Chạy khô kêu cót két: hãy tra dầu"
        _reset_lo10(vm, ex)
        vm.press_key("1"); vm.press_key("2"); vm.press_key("3"); vm.press_key("4"); vm.press_key("g"); assert vm.vars["Kết thúc"] == "Đồng hồ cổ đổ chuông rộn rã"
        _reset_lo10(vm, ex); assert len(vm.lists["Bánh răng lắp"]) == 0 and vm.vars["Đã tra dầu"] == 0
        return ("Lắp sai thứ tự -> Kẹt răng=1", "Đủ 3 bánh thiếu dầu -> Chạy khô cót két", "Đúng DS 1->2->3 + Tra dầu [4] -> Ngân vang", "DS Bánh răng + reset")

    if eng == "L10_M_PIGEON_TWO_LETTERS":
        vm.press_key("1"); vm.press_key("4"); assert vm.vars["Nhầm địa chỉ"] == 1
        vm.press_key("3"); vm.press_key("2"); vm.press_key("4")
        assert vm.vars["Xong Đồi"] == 1 and vm.vars["Xong Cảng"] == 1 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo10(vm, ex); assert vm.vars["Đang mang"] == "Trống"
        return ("Giao thư Đồi tới Cảng -> Nhầm địa chỉ", "Giao chuẩn Đồi -> lấy thư Cảng -> giao Cảng", "Hoàn tất 2 lá thư không lẫn", "2 thư + reset")

    if eng == "L10_M_POTTERY_CRACK_MEND":
        vm.press_key("2"); assert vm.vars["Chưa pha keo"] == 1
        vm.press_key("3"); assert vm.vars["Kết thúc"] == "Bình còn vết nứt cần sửa tiếp"
        _reset_lo10(vm, ex)
        vm.press_key("1"); vm.press_key("2"); vm.press_key("2"); vm.press_key("3"); assert vm.vars["Kết thúc"] == "Bình vá vàng tỏa sáng tuyệt đẹp"
        _reset_lo10(vm, ex); assert vm.vars["Vết nứt"] == 2
        return ("Vá trước khi pha keo -> Chưa pha keo=1", "Pha keo [1] + vá 2 vết -> Bình tỏa sáng", "Trưng bày sớm -> Còn vết nứt", "Vá vàng + reset")

    if eng == "L10_M_DEER_SEASONS_SHELTER":
        vm.press_key("1"); vm.press_key("1"); vm.press_key("1"); assert vm.vars["Kết thúc"] == "Đông thiếu thốn phải nhờ bạn giúp"  # 6 hạt nhưng 0 lá!
        _reset_lo10(vm, ex)
        vm.press_key("1"); vm.press_key("1"); vm.press_key("2"); assert vm.vars["Kết thúc"] == "Mùa đông ấm no bên hang lá"
        _reset_lo10(vm, ex); assert vm.vars["Ngày còn"] == 3
        return ("Chỉ nhặt hạt (0 lá) -> Đông thiếu thốn", "2 ngày hạt (4) + 1 ngày lá (1) -> Ấm no", "Phân bổ quỹ 3 ngày cân bằng", "Mùa đông + reset")

    if eng == "L10_M_LIGHTHOUSE_MORSE_SHIP":
        vm.press_key("1"); vm.press_key("1"); vm.press_key("1"); vm.press_key("g"); assert vm.vars["Sai mã đèn"] == 1 and len(vm.lists["Tín hiệu"]) == 0
        vm.press_key("1"); vm.press_key("2"); vm.press_key("1"); vm.press_key("g"); assert vm.vars["Kết thúc"] == "Tàu nhận chuẩn mã đổi hướng" and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo10(vm, ex); assert len(vm.lists["Tín hiệu"]) == 0
        return ("Mã sai xóa DS để phát lại", "Dài-Ngắn-Dài -> Tàu nhận chuẩn mã", "Đặt lại sạch DS Tín hiệu", "Mã đèn + reset")

    if eng == "L10_M_TIME_LIBRARY_BOOK_CHOICE":
        vm.press_key("2"); vm.press_key("2"); assert vm.vars["Kết thúc"] == "Cần lắng nghe sở thích kỹ hơn"
        _reset_lo10(vm, ex)
        vm.press_key("1"); vm.press_key("2"); assert vm.vars["Kết thúc"] == "Thủ thư tinh tế 2/2 hài lòng"
        _reset_lo10(vm, ex); assert vm.vars["Khách hài lòng"] == 0
        return ("Đưa sai sách cho An -> Chưa tinh tế", "Sử cho An + Khoa học cho Bình -> 2/2 hài lòng", "2 kết cục phục vụ bạn đọc", "Thư viện + reset")

    if eng == "L10_H_MYSTERY_ALIBI_3_SUSPECTS":
        vm.queue_answers(["C", "A", "C"])
        vm.press_key("a"); assert vm.vars["Kết luận vội"] == 1 and vm.vars["Trạng thái"] == "Đang chạy"  # <2 bằng chứng!
        vm.press_key("1"); vm.press_key("3"); vm.press_key("a"); assert vm.vars["Kết thúc"] == "Đoán nhầm người vô tội"
        _reset_lo10(vm, ex)
        vm.press_key("1"); vm.press_key("3"); vm.press_key("a"); assert vm.vars["Kết thúc"] == "Phá án chuẩn xác: chú Mèo C cất hộ" and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo10(vm, ex); assert len(vm.lists["Bằng chứng"]) == 0
        return ("<2 bằng chứng bị chặn Kết luận vội", "Đoán nhầm A -> Người vô tội", "Đủ chứng cứ + chỉ đúng C -> Phá án chuẩn", "Trinh thám + reset")

    if eng == "L10_H_POTTERY_GUILD_REPUTATION":
        vm.press_key("2"); vm.press_key("2"); vm.press_key("g"); assert vm.vars["Kết thúc"] == "Mất uy tín phải đóng cửa"  # UT=0!
        _reset_lo10(vm, ex)
        vm.press_key("1"); vm.press_key("3"); vm.press_key("g")  # Làm kỹ (Vốn=10, UT=4) -> Mượn đất (+20 -> Vốn=30, UT=4) -> Danh tiếng!
        assert vm.vars["Vốn xu"] == 30 and vm.vars["Uy tín"] == 4 and vm.vars["Kết thúc"] == "Nghệ nhân danh tiếng cả vùng"
        _reset_lo10(vm, ex); assert vm.vars["Vốn xu"] == 20
        return ("Chạy theo làm nhanh -> Mất uy tín đóng cửa", "Làm kỹ nâng UT=4 mở mượn đất (+20)", "Đạt Nghệ nhân danh tiếng cả vùng", "Xưởng gốm + reset")

    if eng == "L10_H_RAINFOREST_EXPEDITION_PLAN":
        vm.press_key("1"); vm.press_key("3"); assert vm.vars["Kết thúc"] == "Về đích nhưng kiệt nước"  # không lọc ở C2 -> còn 1 nước!
        _reset_lo10(vm, ex)
        vm.press_key("1"); vm.press_key("2"); vm.press_key("3"); assert vm.vars["Kết thúc"] == "Thám hiểm hoàn hảo sung sức"
        _reset_lo10(vm, ex); assert vm.vars["Chặng"] == 1
        return ("Bỏ qua lọc nước C2 -> Về đích kiệt nước", "Lọc nước C2 + giữ pin hang tối -> Hoàn hảo", "Quản trị tài nguyên 3 chặng rừng", "Thám hiểm + reset")

    if eng == "L10_H_WATER_PUPPET_GRAND_FINALE":
        vm.press_key("1"); vm.press_key("2"); vm.press_key("g"); assert vm.vars["Kết thúc"] == "Đêm diễn hay nhưng thiếu 1 đội"  # hết 3 NS, quên xin tài trợ!
        _reset_lo10(vm, ex)
        vm.press_key("1"); vm.press_key("4"); vm.press_key("2"); vm.press_key("3"); vm.press_key("g")
        assert vm.vars["Kết thúc"] == "Đêm hội rối nước huyền thoại"
        _reset_lo10(vm, ex); assert vm.vars["Ngân sách"] == 3
        return ("Quên tài trợ -> Chỉ đủ 2 đội", "Tập Nhạc [1] mở tài trợ [4] (+1) -> đủ 3 đội", "Đêm hội rối nước huyền thoại", "Đại hội rối + reset")

    if eng == "L10_H_LIGHTHOUSE_TYPHOON_NIGHT":
        vm.press_key("1"); vm.press_key("1"); vm.press_key("1"); assert vm.vars["Nước ngập"] == 3 and vm.vars["Kết thúc"] == "Hải đăng quá tải gặp sự cố"
        _reset_lo10(vm, ex)
        vm.press_key("1"); vm.press_key("2"); vm.press_key("1")  # G1(Pin3,Ngập1,Nguy0)->G2(Pin2,Ngập0,Nguy1)->G3(Pin1,Ngập1,Nguy1) -> Trụ vững!
        assert vm.vars["Nước ngập"] == 1 and vm.vars["Tàu nguy"] == 1 and vm.vars["Kết thúc"] == "Trụ vững đêm bão bảo vệ tàu"
        _reset_lo10(vm, ex); assert vm.vars["Giờ bão"] == 0
        return ("Chỉ giữ đèn 3h -> Ngập=3 quá tải", "Xen kẽ Đèn-Bơm-Đèn (1-2-1) -> Trụ vững", "Cân bằng 3 chỉ số suốt đêm bão", "Đêm bão + reset")

    if eng == "L10_H_TIME_KEEPER_3_ERAS":
        vm.press_key("2"); assert vm.vars["Thiếu khóa"] == 1  # K1 thiếu Chìa đồng!
        vm.press_key("1"); vm.press_key("2"); assert vm.vars["Sửa K2"] == 1 and vm.vars["Có Chìa đồng"] == 1  # K2 tặng Chìa đồng!
        vm.press_key("1"); vm.press_key("1"); vm.press_key("2"); assert vm.vars["Sửa K1"] == 1  # quay về K1 sửa!
        vm.press_key("1"); vm.press_key("1"); vm.press_key("2")  # tới K3 mở thành công!
        assert vm.vars["Kết thúc"] == "Khôi phục trọn vẹn 3 kỷ nguyên" and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo10(vm, ex); assert vm.vars["Kỷ nguyên"] == 1
        return ("Sửa K1 sớm bị chặn Thiếu khóa=1", "Sang K2 lấy Chìa đồng -> quay lại sửa K1", "Sang K3 khôi phục trọn 3 kỷ nguyên", "3 kỷ nguyên + reset")

    if eng == "L10_H_PIGEON_DIPLOMAT_TRUST":
        vm.press_key("1"); vm.press_key("1"); vm.press_key("g"); assert vm.vars["Kết thúc"] == "Thiên vị một bên: làng kia phản đối"
        _reset_lo10(vm, ex)
        vm.press_key("1"); vm.press_key("2"); vm.press_key("g"); assert vm.vars["Kết thúc"] == "Hai làng chung tay xây cầu hữu nghị"
        _reset_lo10(vm, ex); assert vm.vars["Quà mang"] == 2
        return ("Tặng cả 2 cho Làng Bắc -> Làng Nam phản đối", "Chia đều Bắc & Nam (3/3) -> Xây cầu chung", "3 kết cục ngoại giao rõ rệt", "Hòa giải + reset")

    if eng == "L10_H_STAR_NAVIGATION_3_PORT":
        vm.press_key("2"); vm.press_key("3"); assert vm.vars["Lương thực"] == 1 and vm.vars["Kết thúc"] == "Tới Đảo 3 nhưng cạn lương thực"
        _reset_lo10(vm, ex)
        vm.press_key("1"); vm.press_key("2"); vm.press_key("3")  # 5->4(bản đồ)->3(eo)->2(đảo 3) >= 2!
        assert vm.vars["Lương thực"] == 2 and vm.vars["Kết thúc"] == "Tới Đảo 3 dư dả lương thực" and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo10(vm, ex); assert vm.vars["Lương thực"] == 5
        return ("Đi tắt không bản đồ -> mất 3 lương, cạn", "Mua bản đồ [1] rồi đi tắt -> dư 2 lương", "So sánh 2 chiến lược hải trình", "Hải trình + reset")

    if eng == "L10_H_CLAY_MASTER_RECIPE_TEST":
        vm.press_key("g"); assert vm.vars["Chẩn đoán gốm"] == "Đất quá nhão" and vm.vars["Thử lỗi công thức"] == 1
        vm.press_key("1"); vm.press_key("2"); vm.press_key("3"); vm.press_key("3"); vm.press_key("g")  # Đất=2, Tro=1, Nước=1!
        assert vm.vars["Chẩn đoán gốm"] == "Gốm cổ hoàn mỹ (2-1-1)" and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo10(vm, ex); assert vm.vars["Phần Đất"] == 1
        return ("(1,0,2) chẩn đoán Đất quá nhão", "Chỉnh (2,1,1) -> Gốm cổ hoàn mỹ", "Chẩn đoán 3 lỗi công thức khác nhau", "Công thức gốm + reset")

    if eng == "L10_H_FOREST_FIRE_WATCH_TEAM":
        vm.press_key("2"); vm.press_key("1"); vm.press_key("3")  # Dập tắt sạch Tây(0) & Đông còn 1 -> Bơm nước: Tây vẫn 0, Đông lan 2, Bình=2!
        assert vm.vars["Lửa Tây"] == 0 and vm.vars["Lửa Đông"] == 2 and vm.vars["Bình nước"] == 2
        vm.press_key("1"); vm.press_key("1"); assert vm.vars["Lửa Đông"] == 0 and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo10(vm, ex); assert vm.vars["Lửa Đông"] == 2 and vm.vars["Lửa Tây"] == 1
        return ("Dập sạch Tây (0) trước khi bơm nước", "Bơm nước chỉ làm Đông lan +1 (không lan Tây)", "Dập sạch Đông cứu rừng xanh", "Cháy rừng + reset")

    if eng == "L10_H_PUPPET_STORY_BRANCH_TREE":
        vm.press_key("1"); vm.press_key("1"); vm.press_key("1"); assert vm.vars["Kết thúc"] == "Chiến binh quả cảm bảo vệ làng"
        _reset_lo10(vm, ex)
        vm.press_key("2"); vm.press_key("2"); vm.press_key("2"); assert vm.vars["Kết thúc"] == "Trí giả mưu lược hóa giải xung đột"
        _reset_lo10(vm, ex)
        vm.press_key("1"); vm.press_key("2"); vm.press_key("1"); assert vm.vars["Kết thúc"] == "Người anh hùng văn võ song toàn"
        _reset_lo10(vm, ex); assert vm.vars["Chương"] == 1
        return ("3 Dũng cảm -> Chiến binh quả cảm", "3 Khéo léo -> Trí giả mưu lược", "Pha trộn -> Văn võ song toàn (3 kết)", "Cây cổ tích + reset")

    if eng == "L10_H_LIGHTHOUSE_WEATHER_LOG":
        vm.press_key("4"); vm.press_key("g"); assert vm.vars["Kết thúc"] == "Chủ quan mở khơi tàu gặp sóng dữ"
        _reset_lo10(vm, ex)
        vm.press_key("3"); vm.press_key("g"); assert vm.vars["Kết thúc"] == "Cấm biển kịp thời cứu đoàn tàu"
        _reset_lo10(vm, ex)
        vm.press_key("1"); vm.press_key("2"); vm.press_key("3"); vm.press_key("g"); assert vm.vars["Kết thúc"] == "Báo động giả lỡ chuyến biển đẹp"
        _reset_lo10(vm, ex); assert vm.vars["Áp suất thấp"] == 1
        return ("Nguy hiểm mà Mở khơi -> Gặp sóng dữ", "Nguy hiểm Cấm biển -> Cứu đoàn tàu", "Biển êm mà Cấm -> Báo động giả", "Lệnh cảng + reset")

    if eng == "L10_H_TIME_RIDDLE_GATE_3":
        vm.queue_answers(["10", "10", "60", "24", "7"])
        vm.press_key("a"); vm.press_key("a"); assert vm.vars["Kết thúc"] == "Hết cơ hội: cổng khép hẹn ngày mai"
        _reset_lo10(vm, ex)
        vm.press_key("a"); vm.press_key("a"); vm.press_key("a"); assert vm.vars["Kết thúc"] == "Mở Kho tri thức thời gian" and vm.vars["Trạng thái"] == "Hoàn thành"
        _reset_lo10(vm, ex); assert vm.vars["Cổng số"] == 1 and vm.vars["Cơ hội còn"] == 2
        return ("Sai 2 lần -> Cổng khép hẹn mai", "Giải đúng 60 -> 24 -> 7 -> Mở Kho tri thức", "Kiểm đủ cả 2 kết cục thắng & thua", "3 cổng đố + reset")

    if eng == "L10_H_PIGEON_CIPHER_DISPATCH":
        vm.press_key("3"); assert vm.vars["Kết thúc"] == "Thư không mã hóa bị lộ giữa đường"
        _reset_lo10(vm, ex)
        vm.press_key("1"); vm.press_key("3"); vm.press_key("4"); assert vm.vars["Kết thúc"] == "Thiếu khóa nên đích không đọc được"
        _reset_lo10(vm, ex)
        vm.press_key("1"); vm.press_key("2"); vm.press_key("3"); vm.press_key("4"); assert vm.vars["Kết thúc"] == "Giải mã thành công: tin mật toàn vẹn"
        _reset_lo10(vm, ex); assert vm.vars["Đã mã hóa"] == 0
        return ("Gửi trần -> Lộ tin giữa đường", "Mã hóa thiếu khóa -> Đích không đọc được", "Mã hóa + Khóa + Vượt vùng -> Toàn vẹn", "Mật thư + reset")

    if eng == "L10_H_DEER_ECOSYSTEM_TALE":
        vm.press_key("2"); vm.press_key("g"); assert vm.vars["Kết thúc"] == "Du lịch nóng làm suy giảm rừng"  # Rừng tụt còn 1!
        _reset_lo10(vm, ex)
        vm.press_key("1"); vm.press_key("2"); vm.press_key("g")  # Xây cầu (KP=1, Rừng=3, Nai=3) -> Du lịch xanh (KP=3, Rừng=3) -> Kiểu mẫu!
        assert vm.vars["Rừng xanh"] == 3 and vm.vars["Kinh phí"] == 3 and vm.vars["Kết thúc"] == "Khu bảo tồn sinh thái kiểu mẫu"
        _reset_lo10(vm, ex); assert vm.vars["Rừng xanh"] == 2
        return ("Mở du lịch trước cầu -> Suy giảm rừng", "Xây cầu [1] rồi mở du lịch [2] -> Kiểu mẫu", "3 kết cục bảo tồn rõ rệt", "Bảo tồn + reset")

    if eng == "L10_H_GRAND_FESTIVAL_TEAM_QUEST":
        vm.press_key("1"); vm.press_key("2"); vm.press_key("g"); assert vm.vars["Kết thúc"] == "Có Đèn & Nhạc nhưng thiếu Sân khấu"
        _reset_lo10(vm, ex)
        vm.press_key("1"); vm.press_key("2"); vm.press_key("3"); vm.press_key("4"); vm.press_key("g")
        assert vm.vars["Sân khấu"] == 1 and vm.vars["Kết thúc"] == "Lễ hội đèn lồng rực rỡ sông Hàn"
        _reset_lo10(vm, ex); assert vm.vars["Sức đội"] == 3
        return ("Không nghỉ nước mía -> Thiếu sức dựng Sân khấu", "Đèn [1] + Nhạc [2] + Nước mía [3] + Sân khấu [4]", "Lễ hội đèn lồng rực rỡ sông Hàn", "Lễ hội đội + reset")

    raise ValueError(f"Missing Lô 10 VM test for {eng}")

