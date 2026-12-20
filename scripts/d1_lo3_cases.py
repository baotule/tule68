"""Ca hồi quy của lô 3. Các ca mô phỏng theo hoạt động lấy kỳ vọng tường minh từ nguồn; xem ca độc lập trong test_d1_lo3_sim_review.cjs."""


def trials(t, l, f, v):
    if f == 0:
        yield "4", {"Đạt": 0}, "ca"
        yield ["1", "1", "21"][v], {"Lam": [1, 2, 0][v], "Đào": [2, 3, 2][v]}, "Đào"
        if l:
            yield ["1", "1", "213"][v] + "54", {"Đạt": 0, "Trúc": 0}, "Trúc"
        if l == 2:
            yield ["1", "1", "213"][v] + "658", {"Duyệt": "Chờ"}, "Duyệt"
            yield ["1", "1", "213"][v] + "65794", {
                "Trúc": 0,
                "Duyệt": "Chờ",
                "Đạt": 0,
            }, "rút lịch"
    if f == 1:
        yield "11", {"Tổng": 2}, "Tổng"
        yield "12", {"Sửa": 1}, "thẻ"
        if l:
            yield "121", {"Tổng": 2}, "âm"
        if l == 2:
            yield "1213", {"Tổng": 2, "Chốt": "Chờ"}, "Chốt"
            yield "123691", {"Tổng": 0, "Chốt": "Trả về", "Sửa": 0}, "kiểm tra lại"
            yield "1236918", {"Tổng": 0, "Chốt": "Chờ", "Số": 0}, "khôi phục"
    if f == 2:
        from d1_lo3_sim import make
        scenario = make(t,l,v)
        yield scenario.edge, {**scenario.mid, "Đạt":0}, "Xử lý thao tác sai và trường hợp biên"
        yield scenario.wrong, {"Đạt":0}, "giữ nguyên"
    if f == 3:
        yield "4", {"Đạt": 0}, "quyền"
        yield "13", {"Khách": "Bị chặn"}, "Khách"
        if l:
            yield "134", {"Đạt": 0}, "Sóc"
        if l == 2:
            yield "132", {"Khách": "Chưa thử"}, "Chưa thử"
    if f == 4:
        yield "4", {"Đạt": 0}, "mảnh"
        yield ["1", "2", "3"][v], {"Đã ghép": 1}, "ghép"
        if l:
            yield ["12", "21", "32"][v], {"Đã ghép": 1}, "nhiễu"
        if l == 2:
            yield "64", {"Đạt": 0}, "in"
            yield ["1523", "2513", "3521"][v] + "7694", {
                "Đã ghép": 2,
                "In": "Chờ",
                "Đạt": 0,
            }, "rách"
    if f == 5:
        yield "3", {"Đạt": 0}, "kiện"
        yield "1", {"Điểm": "Kho", "Pin": 4}, "Kho"
        if l:
            yield "12", {"Tải": 1}, "Tải"
        if l == 2:
            yield "123", {"Điểm": "Kho"}, "chặng"
    if f == 6:
        yield "4", {"Xe": "Dừng", "Trên vạch": 2}, "nhường"
        yield "14", {"Xe": "Dừng", "Trên vạch": 1}, "Trên vạch"
        if l:
            yield "114", {"Xe": "Dừng", "Đèn": "Đỏ"}, "Đỏ"
        if l == 2:
            yield "112354", {
                "Xe": "Dừng",
                "Trên vạch": 1,
                "Quan sát": "Chưa",
            }, "Quan sát"
            yield "1123514", {
                "Xe": "Dừng",
                "Trên vạch": 0,
                "Quan sát": "Chưa",
            }, "Quan sát"


def accepted(t, l, f, v):
    if f == 0:
        return ["1", "1", "213"][v] + ("6" if l else "") + "5" + (
            "7" if l == 2 else ""
        ) + "4", {"Lam": 2 if v == 1 else 1, "Đào": 3 if v == 1 else 2}
    if f == 1:
        return "12" + ("3" if l else "") + ("6" if l == 2 else "") + "1" * (
            2 if v == 0 else 1 if v == 1 else 3
        ) + "5" * ([3, 2, 4][v] if t == 1 else 1) + "4", {
            "Tổng": [9, 6, 10][v],
            "Sửa": 1 + bool(l),
        }
    if f == 2:
        from d1_lo3_sim import make
        scenario = make(t,l,v)
        return scenario.ok, scenario.expected
    if f == 3:
        return "1" + ["", "5", "56"][v] + "3" + ("7" if l else "") + "84", {
            "Khách": "Bị chặn"
        }
    if f == 4:
        return ["1", "2", "3"][v] + ("5" if l else "") + ["23", "13", "21"][v] + "7" + (
            "6" if l == 2 else ""
        ) + "4", {"Đã ghép": 3}
    if f == 5:
        trip = "12" + ("6" if l == 2 else "") + "35"
        return trip + (("07" if l and v else "7") + trip if l or v else "") + "4", {
            "Đã giao": 2
        }
    return ["114", "1124", "11235134"][l], {"Xe": "Đã qua", "Trên vạch": 0}
