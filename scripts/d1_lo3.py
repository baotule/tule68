"""Third batch. Reuse the Scratch block emitter, paper formats and simulator only."""

import json, io, zipfile, sys
from pathlib import Path
from d1_lo2 import (
    b,
    assets,
    play,
    monitors,
    compact,
    Task,
    eq,
    lt,
    gt,
    both,
    no,
    S,
    C,
    If,
    Either,
    win,
)
from d1_lo3_plan import plan, models, groups, levels, labels
from d1_lo3_cases import trials, accepted


def item(name, value, end="first"):
    return ("itemeq", name, end, str(value))


def drop(name, end="first"):
    return ("del", name, end)


def add(name, value):
    return ("add", name, str(value))


def var(name):
    return ("var", name)


def anyof(a, b):
    return ("or", a, b)


def choose(l, cond, *extra):
    return both(cond, *extra) if l else cond


def schedule(t, l, v):
    area = ["khu thực hành", "phòng khám phá", "sân hội", "phòng tư liệu", "phòng máy"][
        t
    ]
    q = Task(
        f"Các lớp dùng chung {area}, mỗi ca chỉ đón một lớp. Lam và Đào đều xin ca 1. Ca 0 là chưa xếp. Có ba ca 1, 2, 3.",
        Lam=1,
        Đào=1,
    )
    a, d = "Lam", "Đào"
    if l:
        q.values["Trúc"] = 0
        q.context += " Lớp Trúc đăng ký thêm, ban đầu chưa có ca."
    if l == 2:
        q.values["Duyệt"] = "Chờ"
    undo = [S("Duyệt", "Chờ")] if l == 2 else []
    if v == 0:
        q.key(
            1,
            "khi hai lớp cùng ca, dời Đào sang ca 2",
            If(eq(a, var(d)), S(d, 2), *undo),
        )
    if v == 1:
        q.key(
            1,
            "nếu hai lớp trùng ca 1, chuyển cả cặp sang hai ca liền nhau, Lam ca 2 rồi Đào ca 3",
            If(both(eq(a, 1), eq(d, 1)), C(a, 1), C(d, 2), *undo),
        )
    if v == 2:
        q.key(
            2,
            "tạm rút Lam về 0 khi trùng ca với Đào",
            If(eq(a, var(d)), S(a, 0), *undo),
        )
        q.key(
            1,
            "chỉ dời Đào từ 1 sang 2 khi Lam còn ở chỗ đệm 0",
            If(both(eq(a, 0), eq(d, 1)), C(d, 1), *undo),
        )
        q.key(
            3,
            "đưa Lam từ 0 về ca 1 nếu Đào đã rời ca 1",
            If(both(eq(a, 0), gt(d, 1)), S(a, 1), *undo),
        )
    valid = both(gt(a, 0), lt(a, var(d)))
    if l:
        c = 1 if v == 1 else 3
        q.key(
            6,
            f"xếp Trúc ca {c} nếu ca này còn trống và Lam đứng trước Đào trên lịch",
            If(
                both(valid, eq("Trúc", 0), no(eq(a, c)), no(eq(d, c))),
                S("Trúc", c),
                *undo,
            ),
        )
        valid = both(valid, eq("Trúc", c))
    # The resource must be reserved against the actual schedule.
    config = [
        (
            "Dọn sân",
            "Chưa",
            "xếp dọn sân sau Lam. Nếu Lam ca 1 thì dọn cuối ca 1, nếu Lam ca 2 thì cuối ca 2",
            [Either(eq(a, 1), [S("Dọn sân", "Cuối 1")], [S("Dọn sân", "Cuối 2")])],
            eq("Dọn sân", "Cuối 2" if v == 1 else "Cuối 1"),
        ),
        (
            "Bộ dụng cụ",
            2,
            "phát mỗi lớp Lam và Đào một bộ nếu còn đủ hai bộ",
            [If(gt("Bộ dụng cụ", 1), C("Bộ dụng cụ", -2))],
            eq("Bộ dụng cụ", 0),
        ),
        (
            "Sân khấu",
            "Trống",
            "ghép tên Lam rồi Đào vào danh sách Diễn khi sân khấu trống, chuyển sang Đã đặt",
            [
                If(
                    eq("Sân khấu", "Trống"),
                    add("Diễn", "Lam"),
                    add("Diễn", "Đào"),
                    S("Sân khấu", "Đã đặt"),
                )
            ],
            both(("leneq", "Diễn", 2), item("Diễn", "Đào", "last")),
        ),
        (
            "Lời mời",
            0,
            "gửi một lời mời mô phỏng cho mỗi ca có lớp, bấm lại không gửi trùng",
            [
                If(
                    eq("Lời mời", 0),
                    C("Lời mời", 2),
                    *([If(gt("Trúc", 0), C("Lời mời", 1))] if l else []),
                )
            ],
            gt("Lời mời", 2 if l else 1),
        ),
        (
            "Máy",
            "Tắt",
            "khởi động máy cho ca đầu của Lam, nếu Đào học ca 3 thì chọn chế độ Dài, còn lại chọn Ngắn",
            [S("Máy", "Ngắn"), If(eq(d, 3), S("Máy", "Dài"))],
            eq("Máy", "Dài" if v == 1 else "Ngắn"),
        ),
    ][t]
    res, initial, text, action, ready = config
    if t == 2:
        q.lists["Diễn"] = []
    q.values[res] = initial
    q.key(5, "sau khi mọi lớp có ca và Lam trước Đào, " + text, If(valid, *action))
    q.key(
        8,
        "hủy toàn bộ lịch, khôi phục dữ liệu ban đầu",
        *[S(k, x) for k, x in q.values.items()],
        *([("clr", "Diễn")] if t == 2 else []),
    )
    condition = both(valid, ready)
    if l == 2:
        q.key(
            7,
            "đặt Duyệt thành Đã ký khi lịch và tài nguyên đã sẵn sàng. Đổi ca thì Duyệt về Chờ",
            If(condition, S("Duyệt", "Đã ký")),
        )
        q.key(
            9,
            "sau khi ký, Trúc rút lịch. Giữ ca Lam và Đào, đưa Trúc về 0, Duyệt về Chờ và trả tài nguyên phím 5 về lúc mở bài",
            If(
                eq("Duyệt", "Đã ký"),
                S("Trúc", 0),
                S("Duyệt", "Chờ"),
                S(res, initial),
                *([("clr", "Diễn")] if t == 2 else []),
            ),
        )
        condition = both(condition, eq("Duyệt", "Đã ký"))
    q.key(
        4,
        "công bố khi không trùng, Lam trước Đào, đủ lớp và đã thực hiện phím 5"
        + (" và đã ký" if l == 2 else ""),
        If(condition, win),
    )
    return q.finish(
        "Công bố lịch hợp lệ",
        ["1", "1", "213"][v] + ("6" if l else "") + "5" + ("7" if l == 2 else "") + "4",
        "14",
        "4",
    )


def ledger(t, l, v):
    unit = [
        ["bình", "quyển", "bao", "thiệp", "tệp"],
        ["túi lá", "lượt đọc", "lượt xem", "lượt xem", "lượt dùng"],
        ["ca nước", "cm", "cm", "cm", "MB"],
    ][v][t]
    bag = "Phiếu"
    problem = ["?", "2 lặp", "13 dính"][v]
    q = Task(
        f"Mỗi thẻ ghi số {unit} của một lần ghi nhận. Đọc từ đầu danh sách Phiếu. Sổ đối chiếu cho biết thẻ “{problem}” phải được sửa. Em cần tính tổng từ từng thẻ, không gán sẵn kết quả.",
        Tổng=0,
        Sửa=0,
        Số=0,
    )
    q.lists[bag] = ["2", problem] + (["-4"] if l else ["4"])
    if l == 2:
        q.values["Chốt"] = "Chờ"
    read = []
    for n in (1, 2, 3, 4):
        read = (
            [Either(item(bag, n), [C("Tổng", n), C("Số", 1), drop(bag)], read)]
            if read
            else [If(item(bag, n), C("Tổng", n), C("Số", 1), drop(bag))]
        )
    q.key(
        1,
        "nếu thẻ đầu là số 1 đến 4, cộng vào Tổng, tăng Số thẻ đã đọc và bỏ thẻ đầu. Gặp lỗi hoặc hết thẻ thì dừng"
        + (". Sau khi Sửa tăng, phải mở Chốt mới đọc tiếp" if l == 2 else ""),
        *([If(anyof(eq("Sửa", 0), eq("Chốt", "Mở")), *read)] if l == 2 else read),
    )
    patch = [[add(bag, 3)], [], [add(bag, 1), add(bag, 3)]][v]
    q.key(
        2,
        [
            "gặp ? ở đầu thì bỏ nó và thêm 3 vào cuối",
            "gặp 2 lặp ở đầu thì xóa bản sao, không cộng",
            "gặp 13 dính ở đầu thì xóa và thêm lần lượt 1, 3 vào cuối",
        ][v]
        + ", tăng Sửa một lần",
        If(item(bag, problem), drop(bag), *patch, C("Sửa", 1)),
    )
    if l:
        q.key(
            3,
            "sửa số âm ở đầu bằng cách bỏ -4 rồi thêm 4 vào cuối, tăng Sửa",
            If(item(bag, "-4"), drop(bag), add(bag, 4), C("Sửa", 1)),
        )
    if l == 2:
        q.key(
            6,
            "chỉ mở Chốt khi đã sửa cả hai lỗi và Tổng tạm đúng bằng 2",
            If(both(eq("Sửa", 2), eq("Tổng", 2)), S("Chốt", "Mở")),
        )
        q.key(
            9,
            "khi Chốt mở, yêu cầu kiểm tra lại. Đặt Chốt thành Trả về, xóa Phiếu, đưa Tổng, Sửa và Số về 0. Đặt lại báo cáo bằng phím 8 trước khi làm tiếp",
            If(
                eq("Chốt", "Mở"),
                S("Chốt", "Trả về"),
                ("clr", bag),
                S("Tổng", 0),
                S("Sửa", 0),
                S("Số", 0),
            ),
        )
    count = [3, 2, 4][v]
    total = [9, 6, 10][v]
    clean = both(("leneq", bag, 0), eq("Sửa", 1 + int(l > 0)), eq("Số", count))
    # Different reporting operations on the cleaned data.
    reports = [
        (
            "Dư",
            0,
            "nếu Tổng lớn hơn 8 thì ghi Dư bằng 1, nếu không ghi 0. Đánh dấu Đã đo",
            [Either(gt("Tổng", 8), [S("Dư", 1)], [S("Dư", 0)]), S("Báo", "Đã đo")],
            eq("Báo", "Đã đo"),
        ),
        (
            "Mẫu",
            0,
            "lập chỉ mục, mỗi lần tăng Mẫu một đơn vị cho tới khi bằng Số",
            [If(lt("Mẫu", var("Số")), C("Mẫu", 1))],
            eq("Mẫu", var("Số")),
        ),
        (
            "Nhãn",
            "Chưa",
            "chọn nhãn Gọn nếu Số nhỏ hơn 3, Dài nếu Số lớn hơn 3, còn lại Vừa",
            [
                Either(
                    lt("Số", 3),
                    [S("Nhãn", "Gọn")],
                    [Either(gt("Số", 3), [S("Nhãn", "Dài")], [S("Nhãn", "Vừa")])],
                )
            ],
            no(eq("Nhãn", "Chưa")),
        ),
        (
            "Bản",
            0,
            "lưu hai bản nếu Tổng lớn hơn Số và chưa lưu",
            [If(both(gt("Tổng", var("Số")), eq("Bản", 0)), C("Bản", 2))],
            eq("Bản", 2),
        ),
        (
            "Tệp",
            "Trống",
            "ghi nhãn Tệp theo thứ tự ưu tiên, từ 10 là Lớn, dưới 10 là Nhỏ",
            [S("Tệp", "Nhỏ"), If(gt("Tổng", 9), S("Tệp", "Lớn"))],
            anyof(eq("Tệp", "Nhỏ"), eq("Tệp", "Lớn")),
        ),
    ]
    k, start, txt, actions, ready = reports[t]
    q.values[k] = start
    if t == 0:
        q.values["Báo"] = "Chờ"
    q.key(5, "sau khi hết thẻ và đã sửa hết lỗi, " + txt, If(clean, *actions))
    q.key(
        4,
        "công bố sau khi hết thẻ, đã sửa hết lỗi và làm xong báo cáo phím 5"
        + (" (Mẫu bằng Số)" if t == 1 else ""),
        If(both(clean, ready, eq("Tổng", total)), win),
    )
    if l == 2:
        q.key(
            8,
            "khi Chốt là Trả về, khôi phục toàn bộ dữ liệu và Phiếu như lúc mở bài",
            If(
                eq("Chốt", "Trả về"),
                *[S(name, init) for name, init in q.values.items()],
                *[add(bag, s) for s in q.lists[bag]],
            ),
        )
    return q.finish(
        "Công bố đúng sổ",
        "12"
        + ("3" if l else "")
        + ("6" if l == 2 else "")
        + "1" * (count - 1)
        + "5" * (count if t == 1 else 1)
        + "4",
        "114",
        "4",
    )


def simulate(t, l, v):
    from d1_lo3_sim import make
    return make(t,l,v)


def access(t, l, v):
    room = [
        "bảng tin vườn",
        "góc sáng chế",
        "phòng hội xuân",
        "kho ký ức",
        "phòng học số",
    ][t]
    q = Task(
        f"Em quản lý {room} trên máy ngoại tuyến. Mây, Sóc và Khách là các vai hư cấu. Ban đầu có liên kết công khai. Mây là chủ, Sóc có quyền sửa. Hãy thử bằng các vai trong bài, không dùng tài khoản thật.",
        Khách="Chưa thử",
        Chủ="Mây",
    )
    viewers = "Được xem"
    q.lists[viewers] = ["Mây", "Sóc", "Khách"]
    if l:
        q.values["Sóc"] = "Chưa thử"
    clear = [S("Khách", "Chưa thử"), S("Sóc", "Chưa thử")] if l == 2 else []
    if l == 2:
        q.rules.append(
            "Mỗi lần thay đổi quyền bằng phím 1, 2, 5 hoặc 6, xóa cả hai kết quả thử về Chưa thử. Chỉ áp dụng với phím có trong đề."
        )
    q.key(
        1,
        "thu hồi liên kết bằng cách xóa Khách ở cuối Được xem nếu có",
        If(item(viewers, "Khách", "last"), drop(viewers, "last"), *clear),
    )
    q.key(
        2,
        "mở lại liên kết bằng cách thêm Khách cuối danh sách nếu đang vắng",
        If(no(("has", viewers, "Khách")), add(viewers, "Khách"), *clear),
    )
    q.key(
        3,
        "thử quyền đọc của Khách. Có tên trong danh sách thì ghi Xem được, nếu không ghi Bị chặn",
        Either(
            ("has", viewers, "Khách"), [S("Khách", "Xem được")], [S("Khách", "Bị chặn")]
        ),
    )
    target = "Sửa"
    cond = both(eq("Khách", "Bị chặn"), no(("has", viewers, "Khách")))
    if v:
        q.values["Vai Sóc"] = "Sửa"
        target = "Đọc"
        q.key(
            5,
            "khi liên kết đã thu hồi và Mây còn làm chủ, hạ Vai Sóc từ Sửa xuống Đọc, không xóa tên",
            If(
                both(
                    no(("has", viewers, "Khách")),
                    eq("Chủ", "Mây"),
                    eq("Vai Sóc", "Sửa"),
                ),
                S("Vai Sóc", "Đọc"),
                *clear,
            ),
        )
        if v == 2:
            target = "Chủ"
            q.key(
                6,
                "khi Sóc chỉ đọc và liên kết đã đóng, đổi Chủ thành Sóc và Vai Sóc thành Chủ",
                If(
                    both(eq("Vai Sóc", "Đọc"), no(("has", viewers, "Khách"))),
                    S("Chủ", "Sóc"),
                    S("Vai Sóc", "Chủ"),
                    *clear,
                ),
            )
        cond = both(cond, eq("Vai Sóc", target))
    if l:
        test = (
            [
                Either(
                    eq("Vai Sóc", "Sửa"),
                    [S("Sóc", "Sửa")],
                    [Either(eq("Chủ", "Sóc"), [S("Sóc", "Chủ")], [S("Sóc", "Đọc")])],
                )
            ]
            if v
            else [S("Sóc", "Sửa")]
        )
        q.key(
            7,
            "thử Sóc. Nếu có tên thì ghi vai hiện tại của Sóc vào biến Sóc",
            If(("has", viewers, "Sóc"), *test),
        )
        cond = both(cond, eq("Sóc", target))
    # Each room enforces a different publication policy.
    policy = [
        (
            "Ảnh",
            "Gốc",
            "che mặt trước khi đăng, đổi Ảnh thành Đã che nếu còn đúng hai người xem",
            ("leneq", viewers, 2),
            [S("Ảnh", "Đã che")],
            eq("Ảnh", "Đã che"),
        ),
        (
            "Tác giả",
            "Trống",
            "đính tên vai Mây nếu Mây còn đứng đầu danh sách",
            item(viewers, "Mây"),
            [S("Tác giả", "Mây")],
            eq("Tác giả", "Mây"),
        ),
        (
            "Bản in",
            0,
            "cấp đúng 2 bản in khi Mây và Sóc đều trong danh sách và chưa cấp",
            both(("has", viewers, "Mây"), ("has", viewers, "Sóc"), eq("Bản in", 0)),
            [C("Bản in", 2)],
            eq("Bản in", 2),
        ),
        (
            "Giọng",
            "Gốc",
            "ẩn giọng gốc, ghi Giọng thành Đọc lại nếu Sóc đứng cuối danh sách",
            item(viewers, "Sóc", "last"),
            [S("Giọng", "Đọc lại")],
            no(eq("Giọng", "Gốc")),
        ),
        (
            "Sao lưu",
            "Chờ",
            "ghi tên chủ vào Sao lưu, Mây hoặc Sóc",
            ("has", viewers, "Sóc"),
            [Either(eq("Chủ", "Mây"), [S("Sao lưu", "Mây")], [S("Sao lưu", "Sóc")])],
            eq("Sao lưu", var("Chủ")),
        ),
    ]
    key, value, txt, gate, acts, done = policy[t]
    q.values[key] = value
    q.key(
        8,
        "sau khi đã thu hồi, thử Khách thấy Bị chặn"
        + (", thử Sóc đúng vai " + target if l else "")
        + (", Vai Sóc phải là " + target if v else "")
        + ", "
        + txt,
        If(both(cond, gate), *acts),
    )
    q.key(
        4,
        "chốt khi các điều kiện thử quyền ở phím 8 vẫn đúng và đã làm xong thao tác đó",
        If(both(cond, done), win),
    )
    return q.finish(
        "Chốt quyền an toàn",
        "1" + ["", "5", "56"][v] + "3" + ("7" if l else "") + "84",
        "1324",
        "4",
    )


fragments = [
    [
        ("Đặt hạt", "Phủ đất", "Tưới nhẹ"),
        ("Dừng xe", "Chờ", "Đi"),
        ("Rửa chai", "Trang trí", "Đặt cây"),
    ],
    [
        ("Gấp giấy", "Gắn trục", "Thử gió"),
        ("Mèo lạc", "Gặp bạn", "Về nhà"),
        ("Làm khung", "Dán giấy", "Thả diều"),
    ],
    [
        ("Cắt giấy", "Dán khung", "Treo đèn"),
        ("Chào khách", "Kể chuyện", "Cảm ơn"),
        ("Chọn quả", "Xếp mâm", "Bày bàn"),
    ],
    [
        ("Đà Nẵng", "29/3/1975", "Ngày giải phóng"),
        ("Chào thầy", "Nhắc kỷ niệm", "Lời chúc"),
        ("Dựng nền", "Gắn nhà", "Đặt cây"),
    ],
    [
        ("Mở ổ", "Tạo thư mục", "Đặt tên"),
        ("Không mở", "Báo cô", "Đợi hỗ trợ"),
        ("Chọn ảnh", "Thêm chữ", "Trình chiếu"),
    ],
]


def restore(t, l, v):
    names = fragments[t][v]
    seq = ["123", "213", "321"][v]
    order = [names[int(i) - 1] for i in seq]
    kind = [
        "Ghép ba mảnh theo lời dẫn.",
        "Mảnh ở giữa câu chuyện nằm sẵn trên bàn. Đặt mảnh đó vào khung trước, rồi khôi phục phần đầu và cuối.",
        "Phim đang chạy lùi. Lắp từ cảnh cuối về đầu để máy chiếu ngược lại.",
    ][v]
    q = Task(
        kind
        + " Nội dung theo trình tự kể là "
        + " → ".join(names)
        + ". Khi ghép đúng, thêm tên vào cuối Dải và tăng Đã ghép. Chọn sai thì giữ nguyên.",
        **{"Đã ghép": 0},
    )
    strip = "Dải"
    q.lists[strip] = []
    if l:
        q.values["Nhiễu"] = "Có"
        q.key(
            5,
            "khi đã ghép đúng một mảnh, gỡ thẻ nhiễu “Bản nháp”, đổi Nhiễu thành Không trước khi ghép tiếp",
            If(eq("Đã ghép", 1), S("Nhiễu", "Không")),
        )
    for i, k in enumerate(seq):
        c = eq("Đã ghép", i)
        if i:
            c = both(c, item(strip, order[i - 1], "last"))
        if i == 1 and l:
            c = both(c, eq("Nhiễu", "Không"))
        q.key(
            k,
            "chọn “" + order[i] + "” ở lượt ghép " + str(i + 1),
            If(c, add(strip, order[i]), C("Đã ghép", 1)),
        )
    if v == 1:
        q.key(
            8,
            "nếu mới đặt mảnh giữa thì tháo ra, xóa Dải và đặt Đã ghép về 0"
            + (", trả lại thẻ nhiễu" if l else ""),
            If(
                ("leneq", strip, 1),
                drop(strip),
                S("Đã ghép", 0),
                *([S("Nhiễu", "Có")] if l else []),
            ),
        )
    if v == 2:
        q.key(
            8,
            "khi có đúng hai cảnh, tua lại bằng cách bỏ cảnh cuối trong Dải và giảm Đã ghép một",
            If(("leneq", strip, 2), drop(strip, "last"), C("Đã ghép", -1)),
        )
    full = ("leneq", strip, 3)
    checks = [
        (
            "Chậu",
            "Chờ",
            "khi đầu và cuối dải khớp mẫu, gắn nhãn Chậu là Xong",
            both(item(strip, order[0]), item(strip, order[2], "last")),
            [S("Chậu", "Xong")],
            eq("Chậu", "Xong"),
        ),
        (
            "Bản",
            0,
            "khi có mảnh “" + names[1] + "” và chưa sao, tạo hai Bản",
            both(("has", strip, names[1]), eq("Bản", 0)),
            [C("Bản", 2)],
            eq("Bản", 2),
        ),
        (
            "Lời",
            "Chờ",
            "nếu kết thúc bằng “" + order[-1] + "”, mở Lời chào",
            item(strip, order[-1], "last"),
            [S("Lời", "Mở")],
            eq("Lời", "Mở"),
        ),
        (
            "Nhãn",
            "Thiếu",
            "nếu có cả “" + names[0] + "” lẫn “" + names[1] + "”, đính Nhãn tư liệu",
            both(("has", strip, names[0]), ("has", strip, names[1])),
            [S("Nhãn", "Tư liệu")],
            no(eq("Nhãn", "Thiếu")),
        ),
        (
            "Tệp",
            "Chờ",
            "nếu đầu dải đúng, ghi Tệp là Đủ khi có “"
            + names[2]
            + "”, nếu thiếu ghi Lỗi",
            item(strip, order[0]),
            [Either(("has", strip, names[2]), [S("Tệp", "Đủ")], [S("Tệp", "Lỗi")])],
            eq("Tệp", "Đủ"),
        ),
    ]
    k, val, txt, c, acts, ready = checks[t]
    q.values[k] = val
    q.key(7, "sau ba mảnh, " + txt, If(both(full, c), *acts))
    cond = both(full, ready)
    if l == 2:
        q.values["In"] = "Chờ"
        q.key(
            6,
            "sau phím 7, nếu đúng mảnh đầu và cuối thì đặt In thành Sẵn",
            If(
                both(cond, item(strip, order[0]), item(strip, order[2], "last")),
                S("In", "Sẵn"),
            ),
        )
        q.key(
            9,
            "nếu bản in Sẵn bị rách, bỏ mảnh cuối Dải, giảm Đã ghép một, đưa In về Chờ và trả kết quả phím 7 về ban đầu",
            If(
                eq("In", "Sẵn"),
                drop(strip, "last"),
                C("Đã ghép", -1),
                S("In", "Chờ"),
                S(k, val),
            ),
        )
        cond = both(cond, eq("In", "Sẵn"))
    q.key(
        4,
        "in dải đã hoàn chỉnh và xử lý phím 7" + (", In phải là Sẵn" if l == 2 else ""),
        If(cond, win),
    )
    return q.finish(
        "In dải đúng",
        seq[0] + ("5" if l else "") + seq[1:] + "7" + ("6" if l == 2 else "") + "4",
        seq[1] + seq[0] + "4",
        "4",
    )


def delivery(t, l, v):
    goods = (
        [
            ("nước", "phân"),
            ("sách", "giá"),
            ("khung", "giấy"),
            ("tranh", "khung"),
            ("máy", "dây"),
        ][t]
        if not v
        else [
            ("bình", "mũ"),
            ("pin", "trục"),
            ("hoa", "chậu"),
            ("ảnh", "chân đỡ"),
            ("loa", "cáp"),
        ][t]
    )
    single = bool(l or v)
    q = Task(
        "Xe mô hình phải giao "
        + goods[0]
        + " trước rồi "
        + goods[1]
        + ". Mỗi kiện tính một đơn vị. "
        + (
            "Mỗi chuyến chỉ mang một kiện."
            if single
            else "Xe mang cả hai kiện cùng chuyến."
        )
        + " Hết pin giữa đường thì làm lại.",
        Điểm="Bến",
        Pin=5,
        Tải=0,
        **{"Đã giao": 0},
    )
    loc = "Điểm"
    load = "Tải"
    sent = "Đã giao"
    q.key(
        1,
        "từ Bến qua Kho, trừ 1 Pin nếu đủ",
        If(both(eq(loc, "Bến"), gt("Pin", 0)), S(loc, "Kho"), C("Pin", -1)),
    )
    if l and v:
        q.values["Biên nhận"] = "Chờ"
        q.key(
            0,
            "tại Đích sau khi giao đúng một kiện, nhận biên lai và đặt Biên nhận thành Có để đổi xe",
            If(both(eq(loc, "Đích"), eq(sent, 1)), S("Biên nhận", "Có")),
        )
    q.key(
        2,
        "ở Kho khi xe rỗng, nhận "
        + ("kiện kế tiếp" if single else "hai kiện")
        + " theo thứ tự ưu tiên nếu chưa giao đủ",
        If(both(eq(loc, "Kho"), eq(load, 0), lt(sent, 2)), S(load, 1 if single else 2)),
    )
    if l == 2:
        q.values["Chặng"] = "Đóng"
        q.key(
            6,
            "ở Kho khi đã có hàng, mở Chặng bằng đường vòng, mất 1 Pin nếu còn và đường đang đóng",
            If(
                both(eq(loc, "Kho"), gt(load, 0), gt("Pin", 0), eq("Chặng", "Đóng")),
                C("Pin", -1),
                S("Chặng", "Mở"),
            ),
        )
    if not v:
        q.key(
            9,
            "từ Bến đi thẳng tới Đích, tốn 3 Pin nhưng không lấy hàng",
            If(both(eq(loc, "Bến"), gt("Pin", 2)), C("Pin", -3), S(loc, "Đích")),
        )
    costs = [
        (
            "1 Pin mỗi kiện",
            Either(eq(load, 2), [C("Pin", -2)], [C("Pin", -1)]),
            no(lt("Pin", var(load))),
        ),
        ("2 Pin, nhận lại 1 Pin nếu chỉ có một kiện", None, gt("Pin", 1)),
        (
            "3 Pin chuyến đầu, 1 Pin chuyến sau",
            Either(eq(sent, 0), [C("Pin", -3)], [C("Pin", -1)]),
            anyof(gt("Pin", 2), both(gt(sent, 0), gt("Pin", 0))),
        ),
        (
            "1 Pin, nếu còn đủ 4 Pin trước khi đi thì dùng thêm 1 cho đèn",
            None,
            gt("Pin", 0),
        ),
        (
            "2 Pin nếu chở một kiện, 3 nếu chở hai",
            Either(eq(load, 1), [C("Pin", -2)], [C("Pin", -3)]),
            both(gt("Pin", 1), anyof(eq(load, 1), gt("Pin", 2))),
        ),
    ][t]
    txt, cost, enough = costs
    ops = (
        [cost]
        if cost
        else (
            [C("Pin", -2), If(eq(load, 1), C("Pin", 1))]
            if t == 1
            else [If(gt("Pin", 3), C("Pin", -1)), C("Pin", -1)]
        )
    )
    q.key(
        3,
        "từ Kho chở hàng tới Đích nếu đủ pin"
        + (" và Chặng mở" if l == 2 else "")
        + ". Chi phí "
        + txt,
        If(
            choose(
                l == 2, both(eq(loc, "Kho"), gt(load, 0), enough), eq("Chặng", "Mở")
            ),
            *ops,
            S(loc, "Đích"),
        ),
    )
    q.key(
        5,
        "ở Đích dỡ toàn bộ hàng theo thứ tự, tăng Đã giao theo số kiện rồi xóa Tải",
        If(
            both(eq(loc, "Đích"), gt(load, 0)),
            Either(eq(load, 2), [C(sent, 2)], [C(sent, 1)]),
            S(load, 0),
        ),
    )
    if single:
        q.key(
            7,
            "ở Đích sau khi giao một kiện, đổi xe tiếp sức ở Bến với 5 Pin"
            + (" nếu Biên nhận là Có" if l and v else "")
            + (", đóng lại Chặng" if l == 2 else ""),
            If(
                choose(
                    l and v,
                    both(eq(loc, "Đích"), eq(sent, 1), eq(load, 0)),
                    eq("Biên nhận", "Có"),
                ),
                S(loc, "Bến"),
                S("Pin", 5),
                *([S("Chặng", "Đóng")] if l == 2 else []),
            ),
        )
    if v:
        q.key(
            8,
            "ở Kho có hàng và còn trên 1 Pin, chạy thử máy, trừ 2 Pin. Phải tự cân nhắc pin cho chặng sau",
            If(both(eq(loc, "Kho"), gt(load, 0), gt("Pin", 1)), C("Pin", -2)),
        )
    q.key(
        4,
        "ký nhận tại Đích khi đã giao hai kiện và xe rỗng",
        If(both(eq(loc, "Đích"), eq(sent, 2), eq(load, 0)), win),
    )
    trip = "12" + ("6" if l == 2 else "") + "35"
    return q.finish(
        "Ký nhận đủ hai kiện",
        trip + (("07" if l and v else "7") + trip if single else "") + "4",
        "1234",
        "3",
    )


def traffic(t, l, v):
    q = Task(
        "Xe mô hình đang dừng trước vạch. Dù đèn xanh vẫn phải nhường người đi bộ đang qua đường. Trong trò mô phỏng này xe luôn dừng hẳn cho tới khi đường trống. Không chấm tốc độ.",
        Xe="Dừng",
        Đèn="Đỏ" if l else "Xanh",
        **{"Trên vạch": 2},
    )
    n = "Trên vạch"
    q.key(1, "một người đi hết vạch nếu còn người. Xe vẫn dừng", If(gt(n, 0), C(n, -1)))
    if l:
        q.key(2, "đèn xe chuyển xanh, không tự cho xe đi", S("Đèn", "Xanh"))
        q.key(
            6,
            "đèn xe chuyển đỏ" + (", xóa lần quan sát" if l == 2 else ""),
            S("Đèn", "Đỏ"),
            *([S("Quan sát", "Chưa")] if l == 2 else []),
        )
    if l == 2:
        q.values["Quan sát"] = "Chưa"
        q.key(
            3,
            "ghi Quan sát là Trống nếu đèn xanh và vạch trống, còn lại ghi Chưa",
            Either(
                both(eq(n, 0), eq("Đèn", "Xanh")),
                [S("Quan sát", "Trống")],
                [S("Quan sát", "Chưa")],
            ),
        )
        q.key(
            5,
            "thêm một người đang qua vạch, hủy Quan sát về Chưa",
            C(n, 1),
            S("Quan sát", "Chưa"),
        )
    q.key(
        4,
        "chỉ cho xe qua khi đèn xanh, không còn người"
        + (" và Quan sát là Trống" if l == 2 else "")
        + ". Nếu chưa đủ thì xe phải dừng",
        If(
            choose(l == 2, both(eq(n, 0), eq("Đèn", "Xanh")), eq("Quan sát", "Trống")),
            S("Xe", "Đã qua"),
            win,
        ),
    )
    return q.finish(
        "Xe qua đúng lúc",
        ["114", "1124", "11235134"][l],
        "112354" if l == 2 else "14",
        "4",
    )


builders = [schedule, ledger, simulate, access, restore, delivery, traffic]


def design(t, l, f, v, event):
    q = builders[f](t, l, v)
    q.values["Đạt"] = 0
    ir = b.P(
        levels[l],
        q.goal,
        q.keys,
        1,
        list(q.edge),
        list(q.ok),
        done="Đạt",
        vars=q.values,
        lists=q.lists,
        family=models[f][0],
    )
    ir["title"] = f"{event} • {models[f][3][v]} • {labels[l]}"
    if f == 2:
        ir["title"] = f"{event} • {labels[l]}"
    ir["context"] = (
        event + ". " + q.context + " Có thể làm cá nhân. Dữ liệu giả, chạy ngoại tuyến."
    )
    return ir, q


sources = {
    "21/4": "https://congbaocdn.chinhphu.vn/CongBaoCP/VanBan/2021/11/34757/37451-1-2021949-9501862-qd-ttg.pdf",
    "20/11": "https://tphcm.chinhphu.vn/lanh-dao-tphcm-tham-chuc-mung-cac-nha-giao-nhan-ngay-20-11-101261117170341493.htm",
    "29/3": "https://50nam.danang.gov.vn/ky-uc-da-nang/cac-moc-lich-su-nua-the-ky-vuon-minh-cua-da-nang-40437.html",
    "người đi bộ": "https://xaydungchinhsach.chinhphu.vn/toan-van-luat-trat-tu-an-toan-giao-thong-duong-bo-119240909105718285.htm",
}


def figure(f, title, state, caption, event):
    from html import escape
    from PIL import Image, ImageDraw, ImageFont
    from functools import lru_cache

    img = Image.new("RGB", (800, 362), "#eef5fa")
    pen = ImageDraw.Draw(img)
    svg = [
        '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="362" viewBox="0 0 800 362"><rect width="800" height="362" fill="#eef5fa"/>'
    ]

    @lru_cache(None)
    def font(size):
        return ImageFont.truetype(b.FONTB, size)

    def rect(x, y, w, h, c):
        pen.rectangle((x, y, x + w, y + h), fill=c)
        svg.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{c}"/>')

    def label(x, y, txt, size=25, c="#173852", limit=745):
        txt = str(txt)
        while pen.textlength(txt, font=font(size)) > limit * 0.91:
            size -= 1
        pen.text((x, y), txt, font=font(size), anchor="mm", fill=c)
        svg.append(
            f'<text x="{x}" y="{y+size//3}" text-anchor="middle" font-family="Liberation Serif,serif" font-weight="bold" font-size="{size}" fill="{c}">{escape(txt)}</text>'
        )

    label(400, 25, event, 29)
    label(400, 64, title, 23, "#126452")
    used = set()
    navy = "#174067"
    green = "#09715c"
    amber = "#96400d"

    def tiles(words, current=-1):
        width = 744 // len(words)
        for i, word in enumerate(words):
            x = 28 + i * width
            rect(x, 93, width - 6, 65, green if i == current else navy)
            label(x + width // 2 - 3, 124, word, 26, "white", width - 10)

    if f == 0:
        people = [x for x in ["Lam", "Đào", "Trúc"] if x in state]
        tiles(
            [
                "Ca "
                + str(i)
                + " · "
                + (" + ".join(s for s in people if state[s] == i) or "trống")
                for i in range(1, 4)
            ]
        )
    elif f in (1, 3, 4):
        bag = {1: "Phiếu", 3: "Được xem", 4: "Dải"}[f]
        tiles([bag] + (state[bag] or ["rỗng"]), 0)
        used.add(bag)
    elif f == 2:
        display = [(k,v) for k,v in state.items() if k not in ("Đạt", "Trạng thái")][:3]
        tiles([f"{k} · {v}" for k,v in display], 1)
        used.update(k for k,_ in display)
    elif f == 5:
        tiles(["Bến", "Kho", "Đích"], ["Bến", "Kho", "Đích"].index(state["Điểm"]))
    else:
        rect(30, 90, 740, 82, "#425367")
        for j in range(7):
            rect(325 + j * 22, 96, 12, 70, "white")
        rect(60 if state["Xe"] == "Dừng" else 620, 105, 115, 52, "#f7c349")
        label(118 if state["Xe"] == "Dừng" else 677, 131, "Xe", 24)
        for i in range(min(3, state["Trên vạch"])):
            rect(338 + i * 40, 115, 24, 29, "#831b32")
        rect(243, 102, 53, 56, green if state["Đèn"] == "Xanh" else "#ab2525")
    vals = [
        (k, (" · ".join(val) or "rỗng") if isinstance(val, list) else val)
        for k, val in state.items()
        if k not in used and k not in ("Đạt", "Trạng thái")
    ]
    for j, (k, val) in enumerate(vals):
        x = 210 + 380 * (j % 2)
        y = 197 + 36 * (j // 2)
        label(x, y, f"{k} = {val}", 23, navy, 365)
    label(400, 333, caption, 23, amber)
    buf = io.BytesIO()
    img.quantize(48).save(buf, format="PNG")
    return dict(
        title=title, line=caption, png=buf.getvalue(), svg="".join(svg) + "</svg>"
    )


def build(row, pack):
    code, t, l, f, v, event = row
    ir, q = design(t, l, f, v, event)
    topic = b.TOPICS[t][0]
    src = next((s for word, s in sources.items() if word in event), "")
    b.MS["lo3"] = b.milestone("lo3", topic, event, event, "", "", src, {})
    style = "thanh_khe"
    ir["core"] = b.V.extract_sb3_core_behavior_fingerprint(
        b.compile_project(ir, style, pack)
    )
    slot = dict(ir=ir, mid="lo3", topic=topic, level=levels[l])
    ex, answer, starter, _, _ = b.build_exam(
        slot, int(code[-3:]) - (167 if l == 2 else 168), style, pack, set()
    )
    assert ex["code"] == code
    for project in [answer, starter]:
        monitors(project)
    ex["required"] = [
        ex["required"][0],
        *q.rules,
        "Nếu điều kiện chưa đúng, giữ nguyên trừ khi đề quy định khác. Hiện dữ liệu trên sân khấu. "
        + q.goal
        + " thì đặt Đạt = 1, nhân vật báo Hoàn thành và chỉ nhận R hoặc cờ xanh.",
    ]
    ex["signature"] = " | ".join([ex["title"], ir["family"], q.rules[0], q.goal])
    ex.pop("closestOld750")
    ex["data_line"] = ex["data_line"].split(" Mục tiêu")[0]
    ex["rubric"] = [
        ["Khởi tạo và làm lại đúng biến, danh sách", 1.5],
        [models[f][2] + " theo luật từng phím", 3.0],
        ["Xử lý thao tác sai và trường hợp biên", 2.5],
        [q.goal + " và báo kết quả", 2.0],
        ["Hiện dữ liệu rõ, nộp D1.sb3 chạy được", 1.0],
    ]
    ex["teamSplit"]["merge"] = "Có thể làm cá nhân. Nộp một tệp D1.sb3."
    ex["extensions"] = [
        "Mô phỏng ngoại tuyến với dữ liệu hư cấu.",
        "Bấm R giữa hai ca thử và tự kiểm lại dữ liệu lúc mở bài.",
    ]
    ex["studentTests"] = [
        ["Sai", "Bấm " + " ".join(q.wrong), "Chưa hoàn thành"],
        ["Biên", "Thử như hình 2", "Đang chạy"],
        ["Làm lại", "R", "Khôi phục hình 1"],
    ]
    ex["testRows"] = [
        ["Sai", q.wrong, "Đang chạy"],
        ["Biên", q.edge, "Đang chạy"],
        ["Đúng", q.ok, "Hoàn thành"],
        ["Làm lại", "R", "Khôi phục dữ liệu ban đầu"],
    ]
    for keys, want, _ in trials(t, l, f, v):
        ex["testRows"].append(["Đối chiếu sau R", keys, compact(want)])
    p = ex["params"]
    preview = [
        ("16" if l else "15") if v != 2 else "2",
        "12",
        "1",
        "3",
        ["1", "2", "3"][v] + ("5" if l else ["2", "1", "2"][v]),
        "1",
        "11",
    ][f]
    if f == 2:
        initial_state = play(answer, "")
        avoid = {**p["edgeVars"], **p["edgeLists"]}
        for keys in [q.ok[:i] for i in range(1,len(q.ok))] + [q.wrong, ""]:
            sample = play(answer,keys)
            if not sample["Đạt"] and sample != avoid and sample != initial_state:
                break
        else:
            # Prefer a distinct state, but do not mislabel the illustrated input.
            sample = initial_state if initial_state != avoid else play(answer,q.ok[:-1])
    else:
        sample = play(answer, preview)
    assert not sample["Đạt"] and sample != {**p["edgeVars"], **p["edgeLists"]}, code
    figs = [
        figure(f, "1. " + ir["family"], {**q.values, **q.lists}, "Lúc mở bài", event),
        figure(
            f,
            "2. Thử biên",
            {**p["edgeVars"], **p["edgeLists"]},
            "Phím " + " ".join(q.edge) + " — Đang chạy",
            event,
        ),
        figure(
            f,
            "3. Một trạng thái khác",
            sample,
            "Còn đang chạy · Hãy giải thích sự thay đổi",
            event,
        ),
    ]
    b.write_packages(ex, answer, starter, figs, pack)
    return ex


def verify(row):
    import fitz
    from xml.etree import ElementTree as ET

    code, t, l, f, v, event = row
    ir, q = design(t, l, f, v, event)
    cases = list(trials(t, l, f, v))
    seq, want = accepted(t, l, f, v)
    cases.extend(
        [
            (seq, {**want, "Đạt": 1, "Trạng thái": "Hoàn thành"}, "Hoàn thành"),
            (q.wrong, {"Đạt": 0}, "Đạt"),
            (q.edge, {"Đạt": 0}, "Đạt"),
        ]
    )
    raw = (b.BANK / f"pdf/{code}.pdf").read_bytes()
    pdf = fitz.open(stream=raw, filetype="pdf")
    assert 2 <= len(pdf) <= 4 and sum(len(p.get_images()) for p in pdf) == 3, code
    for page in pdf:
        assert abs(page.rect.width - 595) < 1 and abs(page.rect.height - 842) < 1
        blocks = page.get_text("blocks")
        assert len(blocks) > 1
        assert all(
            x >= 0 and y >= 0 and r <= page.rect.width and bot <= page.rect.height
            for x, y, r, bot, *_ in blocks
        ), code
    text = " ".join(" ".join(page.get_text() for page in pdf).split())
    with zipfile.ZipFile(b.BANK / f"goi-hoc-sinh/{code}_HocSinh.zip") as z:
        assert z.read(code + "_DeThi.pdf") == raw
        assert [x for x in z.namelist() if x.endswith(".sb3")] == [
            code + "_KhoiDau.sb3"
        ]
        assert [x for x in z.namelist() if x.endswith(".docx")] == [
            code + "_DeThi.docx"
        ]
        with zipfile.ZipFile(io.BytesIO(z.read(code + "_DeThi.docx"))) as doc:
            content = "".join(ET.fromstring(doc.read("word/document.xml")).itertext())
            assert sum(s.endswith(".png") for s in doc.namelist()) == 3
        with zipfile.ZipFile(io.BytesIO(z.read(code + "_KhoiDau.sb3"))) as starter:
            pj = json.loads(starter.read("project.json"))
            assert not any(
                bl["opcode"] == "event_whenkeypressed"
                for target in pj["targets"]
                for bl in target["blocks"].values()
            )
    for phrase in [ir["title"].upper(), *q.rules, *(x[2] for x in cases)]:
        assert phrase in text and phrase in content, (code, phrase)
    with zipfile.ZipFile(b.BANK / f"goi-giao-vien/{code}_GiaoVien.zip") as z:
        with zipfile.ZipFile(io.BytesIO(z.read(code + "_DapAn.sb3"))) as sb:
            project = json.loads(sb.read("project.json"))
    initial = {**q.values, **q.lists, "Trạng thái": "Đang chạy"}
    for keys, expected, _ in cases:
        got = play(project, keys)
        assert all(got.get(k) == v for k, v in expected.items()), (
            code,
            keys,
            expected,
            got,
        )
        assert play(project, keys + "r") == initial, code
    assert play(project, seq + "1234567890") == play(project, seq)
    return len(cases), len(pdf)


def main():
    from collections import Counter

    rows = list(plan())
    if "--pilot" in sys.argv:
        pack = assets()
        b.BANK = Path("/tmp/d1-lo3-samples")
        for row in rows:
            if row[1] == 0 and row[2] == 2 or row[1] == 2 and row[2] == 1:
                build(row, pack)
                print(row[0], verify(row), flush=True)
    elif "--one" in sys.argv:
        code = sys.argv[sys.argv.index("--one")+1]
        row = next((r for r in rows if r[0]==code), None)
        if row is None:
            raise SystemExit(f"Mã không thuộc lô 3: {code}")
        pack = assets()
        b.BANK = Path("/tmp/d1-lo3-"+code)
        build(row,pack)
        print(code,verify(row),b.BANK,flush=True)
    elif "--build" in sys.argv or "--refresh-sim" in sys.argv:
        pack = assets()
        matrix = [
            "# Ma trận lô 3 · 250 đề",
            "",
            "|Mã|Nhóm|Mức|Hoạt động|Họ|Mục tiêu học|Dữ liệu|Quyết định|Thành công|Sai, biên, đúng (R giữa các ca)|",
            "|---|---|---|---|---|---|---|---|---|---|",
        ]
        for t, (tid, topic, _) in enumerate(b.TOPICS):
            path = b.BANK / f"data/exams_lo3_dot3_{tid}.json"
            prior = {item["code"]:item for item in json.loads(path.read_text())} if "--refresh-sim" in sys.argv else {}
            batch = []
            for row in rows:
                if row[1] != t:
                    continue
                ex = prior[row[0]] if prior and row[3] != 2 else build(row, pack)
                batch.append(ex)
                matrix.append(
                    "| "
                    + " | ".join(
                        [
                            "`" + row[0] + "`",
                            topic,
                            ex["levelLabel"],
                            row[-1],
                            models[row[3]][0],
                            models[row[3]][2],
                            ex["data_line"],
                            " ".join(ex["required"][1:-1]),
                            ex["diagramNote"],
                            " / ".join(r[1] for r in ex["testRows"][:3]),
                        ]
                    )
                    + " |"
                )
            print(topic, len(batch), flush=True)
            (b.BANK / f"data/exams_lo3_dot3_{tid}.json").write_text(
                json.dumps(batch, ensure_ascii=False, indent=2) + "\n"
            )
        (b.BANK / "MA_TRAN_DOT3_LO3.md").write_text("\n".join(matrix) + "\n")
    else:
        results = [verify(r) for r in rows]
        print(
            "Ca và lần làm lại",
            sum(n for n, p in results),
            "Số trang",
            Counter(p for n, p in results),
        )


if __name__ == "__main__":
    main()
