"""Build batch 2 with fpdf2, Pillow and Liberation Serif. Run from scripts/."""

import json, io, zipfile, os
from PIL import Image, ImageFont, ImageDraw
import d1_120_dot3_build as b

font = os.getenv("SERIF", "/usr/share/fonts/truetype/liberation/LiberationSerif-")
b.FONT, b.FONTB, b.FONTI = [font + s + ".ttf" for s in ("Regular", "Bold", "Italic")]
levels = list(b.LEVEL_NAME)
counts = [(17, 16, 17), (17, 16, 17), (17, 17, 16), (17, 17, 16), (16, 17, 17)]
from d1_lo2_plan import plan, families, labels


def eq(x, y):
    return ("eq", x, y)


def gt(x, y):
    return ("gt", x, y)


def lt(x, y):
    return ("lt", x, y)


def both(a, *rest):
    return ("and", a, both(*rest)) if rest else a


def no(x):
    return ("not", x)


def S(x, y):
    return ("set", x, y)


def C(x, y):
    return ("chg", x, y)


def If(c, *then):
    return ("if", c, list(then))


def Either(c, yes, wrong):
    return ("ife", c, yes, wrong)


win = S("Đạt", 1)


class Task:
    def __init__(self, context, **values):
        self.context = context
        self.values = values
        self.lists = {}
        self.rules = []
        self.keys = []

    def key(self, k, desc, *body):
        self.keys.append((str(k), list(body)))
        self.rules.append(f"Phím {k} — {desc}.")

    def finish(self, goal, ok, edge, wrong):
        self.goal = goal
        self.ok, self.edge, self.wrong = ok, edge, wrong
        return self


def route(t, l, v):
    obj = [
        "giao bình tưới",
        "đưa truyện tới kệ",
        "chở lá gói bánh",
        "chuyển ảnh triển lãm",
        "tới góc hỗ trợ",
    ][t]
    if v:
        obj = [
            [
                "đi qua khu vui chơi",
                "giao mô hình tới bàn thí nghiệm",
                "chở đèn hội",
                "tìm lại đường làng",
                "chọn phím trợ giúp",
            ],
            [
                "qua cầu vườn",
                "tới gian sáng chế",
                "đi vào phố hoa",
                "tới nhà truyền thống",
                "qua cầu số",
            ],
        ][v - 1][t]
    q = Task(
        f"Em điều khiển xe để {obj}. Lưới có X và Y từ 0 đến 2, X tăng sang phải, Y tăng lên trên. Bỏ qua bước ra ngoài hoặc vào hố (1,1).",
        X=0,
        Y=0,
    )
    x, y = "X", "Y"
    dest = both(eq(x, 2), eq(y, 2))
    if l:
        q.values["Phiếu"] = "Chưa"
        dest = both(dest, eq("Phiếu", "Có"))
        q.key(
            5,
            "nhận Phiếu tại trạm (2,0)",
            If(both(eq(x, 2), eq(y, 0)), S("Phiếu", "Có")),
        )
    if l == 2:
        q.values["Pin"] = 2
        q.key(
            6,
            "sạc đầy 2 Pin tại trạm khi đã có Phiếu",
            If(both(eq(x, 2), eq(y, 0), eq("Phiếu", "Có")), S("Pin", 2)),
        )
        q.rules.append(
            "Mỗi lệnh di chuyển hợp lệ tốn 1 Pin. Hết Pin thì xe dừng, vẫn có thể lấy phiếu và sạc."
        )
    for k, (axis, other, d, name) in enumerate(
        [(x, y, 1, "phải"), (y, x, 1, "lên"), (x, y, -1, "trái"), (y, x, -1, "xuống")],
        1,
    ):
        allow = both(
            lt(axis, 2) if d > 0 else gt(axis, 0),
            no(both(eq(axis, 1 - d), eq(other, 1))),
        )
        if l == 2:
            allow = both(allow, gt("Pin", 0))
        effect = C(axis, d)
        desc = "đi " + name + " một ô"
        if v == 1 and k == 1:
            effect = S(x, 2)
            desc = "trượt sang phải tới mép X=2 nếu đường thông và chưa ở mép"
        if v == 2 and k == 3:
            allow = both(allow, gt(y, 0))
            desc += ", riêng hàng Y=0 cấm đi trái"
        q.key(
            k,
            desc,
            If(allow, effect, *([C("Pin", -1)] if l == 2 else []), If(dest, win)),
        )
    # Different terrain changes the accessible cells or how the vehicle returns.
    rules = [
        ("từ (0,2), theo máng nước về (0,0)", eq(y, 2), [S(y, 0)]),
        ("từ cột X=0, đi thang máy thẳng lên hàng 2", eq(x, 0), [S(y, 2)]),
        ("từ (0,1), đẩy xe về bến (2,0)", both(eq(x, 0), eq(y, 1)), [S(x, 2), S(y, 0)]),
        ("từ mép X=2, theo tuyến hồi hương về (0,0)", eq(x, 2), [S(x, 0), S(y, 0)]),
        ("từ hàng Y=0, đưa con trỏ về (0,1)", eq(y, 0), [S(x, 0), S(y, 1)]),
    ]
    txt, cond, actions = rules[t]
    if t == 0:
        cond = both(cond, eq(x, 0))
    q.key(7, txt + " (di chuyển hỗ trợ, miễn phí)", If(cond, *actions))
    return q.finish(
        "Đến (2,2)" + (" sau khi lấy Phiếu" if l else ""),
        ("1" if v == 1 else "11") + ["", "5", "56"][l] + "22",
        "12" if v != 1 else "13",
        "3",
    )


def clock(t, l, v):
    q = Task(
        "Bạn Mai đang giữ chỗ đến giờ 2. Sen muốn dùng chỗ này. Mỗi giờ là một nhịp mô phỏng, không dùng đồng hồ thật.",
        Giờ=0,
        Chủ="Mai",
    )
    owner = "Chủ"
    if l:
        q.values["Vé"] = "Trống"
    steps = [C("Giờ", 1), If(both(eq(owner, "Mai"), gt("Giờ", 1)), S(owner, "Trống"))]
    if l == 2:
        steps.append(If(gt("Giờ", 3), S("Vé", "Hết")))
    q.values["Lịch"] = "Đóng"
    q.key(
        1,
        "mở Lịch để đặt hoặc nhường chỗ. Phím 2 và 7 vẫn chạy khi lịch đóng",
        S("Lịch", "Mở"),
    )
    q.key(
        2,
        "tăng Giờ thêm 1. Từ giờ 2 Mai mất chỗ"
        + (". Từ giờ 4 Vé hết hạn" if l == 2 else ""),
        *steps,
    )
    q.key(
        3,
        "Sen đặt chỗ trống khi Lịch mở"
        + (" và đã sang Ca chiều" if v else "")
        + (" trước giờ 4" if l == 2 else ""),
        If(
            both(
                eq(owner, "Trống"),
                eq("Lịch", "Mở"),
                *([eq("Ca", "Chiều")] if v else []),
                *([lt("Giờ", 4)] if l == 2 else []),
            ),
            S(owner, "Sen"),
        ),
    )
    if v:
        q.values["Ca"] = "Sáng"
        q.key(
            5,
            "khi Mai giữ chỗ và Lịch mở, nhường chỗ sớm, chuyển thành Trống và sang Ca chiều",
            If(
                both(eq(owner, "Mai"), eq("Lịch", "Mở")),
                S(owner, "Trống"),
                S("Ca", "Chiều"),
            ),
        )
    if l:
        q.key(
            6,
            "Sen nhận Vé sau khi đặt" + (" và trước giờ 4" if l == 2 else ""),
            If(
                both(eq(owner, "Sen"), *([lt("Giờ", 4)] if l == 2 else [])),
                S("Vé", "Có"),
            ),
        )
    q.key(
        4,
        "Sen sử dụng khi đang giữ chỗ" + (" và có Vé" if l else ""),
        If(both(eq(owner, "Sen"), *([eq("Vé", "Có")] if l else [])), win),
    )
    options = [
        (
            "mưa làm Mai trả chỗ đúng giờ 1",
            both(eq("Giờ", 1), eq(owner, "Mai")),
            S(owner, "Trống"),
        ),
        (
            "khi chỗ trống, cho Mai đặt lại từ giờ 0",
            eq(owner, "Trống"),
            S(owner, "Mai"),
            S("Giờ", 0),
        ),
        (
            "khi Sen đã đặt, chuyển lịch cho ban hội và giải phóng chỗ",
            eq(owner, "Sen"),
            S(owner, "Trống"),
        ),
        (
            "khi Mai còn chỗ, đưa lịch phỏng vấn tới giờ 1",
            eq(owner, "Mai"),
            S("Giờ", 1),
        ),
        (
            "khi chỗ trống sau giờ 1, khóa máy để bảo trì",
            both(eq(owner, "Trống"), gt("Giờ", 1)),
            S(owner, "Bảo trì"),
        ),
    ]
    text, cond, *acts = options[t]
    if t == 2 and l:
        acts.append(S("Vé", "Trống"))
        text += ", xóa vé"
    q.key(7, text, If(cond, *acts))
    return q.finish(
        "Sen sử dụng đúng lượt",
        ("15" if v else "122") + "3" + ("6" if l else "") + "4",
        ("153622224" if v else "12236224") if l == 2 else "124",
        "34",
    )


def loan(t, l, v):
    things = ["bộ đồ vườn", "quyển truyện", "bộ đạo cụ", "hộp tư liệu", "thiết bị"][t]
    if v:
        things = ["bộ đồ dã ngoại", "mô hình", "nhạc cụ", "bộ đạo cụ", "máy thu âm"][t]
    q = Task(
        f"Hai {things} được dán nhãn Sao và Lá. Danh sách Đã mượn giữ thứ tự mượn. Lập sổ từ lúc nhận tới khi trả đủ hai món.",
        Lượt=0,
    )
    bag = "Đã mượn"
    q.lists[bag] = []
    for k, item in enumerate(["Sao", "Lá"], 1):
        q.key(
            k,
            "mượn "
            + item
            + (" đầu tiên" if k == 1 else " sau Sao")
            + ", thêm cuối và tăng Lượt, mỗi món một lần",
            If(eq("Lượt", k - 1), ("add", bag, item), C("Lượt", 1)),
        )
    side = "first" if v else "last"
    first = "Sao" if v else "Lá"
    last = "Lá" if v else "Sao"
    receipt = "Biên lai"
    undo = "Hoàn tác"
    if l:
        q.values.update({receipt: "Trống", undo: 0})
        q.key(
            5,
            f"khi vừa trả {first} và còn đúng một món, khôi phục sổ [Sao, Lá], xóa biên lai và ghi Hoàn tác = 1. Chỉ được làm một lần",
            If(
                both(eq(receipt, first), ("leneq", bag, 1), eq(undo, 0)),
                ("clr", bag),
                ("add", bag, "Sao"),
                ("add", bag, "Lá"),
                S(receipt, "Trống"),
                S(undo, 1),
            ),
        )
    if l == 2:
        q.values["Đối soát"] = "Chờ"
        q.key(
            6,
            f"khi còn một món và biên lai là {first} sau lượt hoàn tác, đối soát thành Công nhận",
            If(
                both(eq(receipt, first), ("leneq", bag, 1), eq(undo, 1)),
                S("Đối soát", "Công nhận"),
            ),
        )
    cond = both(eq("Lượt", 2), ("lengt", bag, 0))
    if l == 2:
        cond = both(cond, ("or", ("leneq", bag, 2), eq("Đối soát", "Công nhận")))
    acts = (
        [Either(("itemeq", bag, side, first), [S(receipt, first)], [S(receipt, last)])]
        if l
        else []
    )
    q.key(
        3,
        "sau khi mượn đủ, trả món "
        + ("đầu" if v else "cuối")
        + " danh sách nếu còn"
        + (", ghi tên lên Biên lai" if l else "")
        + (". Cần đối soát trước lần trả cuối" if l == 2 else ""),
        If(cond, *acts, ("del", bag, side)),
    )
    q.key(
        4,
        "đóng sổ khi đã mượn đủ, danh sách rỗng" + (" và từng hoàn tác" if l else ""),
        If(both(eq("Lượt", 2), ("leneq", bag, 0), *([eq(undo, 1)] if l else [])), win),
    )
    options = [
        (
            "trước khi mượn Lá, trả lại Sao và xóa lượt",
            eq("Lượt", 1),
            [("clr", bag), S("Lượt", 0)],
        ),
        (
            "khi chưa mượn, nhận cùng lúc cả hai theo thứ tự Sao rồi Lá",
            eq("Lượt", 0),
            [("add", bag, "Sao"), ("add", bag, "Lá"), S("Lượt", 2)],
        ),
        (
            "khi đã nhận cả hai mà chưa trả món nào, hủy lần mượn Lá, giảm Lượt đi 1",
            ("leneq", bag, 2),
            [("del", bag, "last"), C("Lượt", -1)],
        ),
        (
            "khi sổ rỗng, khởi tạo lại sổ và mượn ngay Sao",
            ("leneq", bag, 0),
            [S("Lượt", 1), ("add", bag, "Sao")],
        ),
        (
            "khi đã mượn đủ và chỉ còn một thiết bị, thu hồi sổ để bắt đầu lại",
            both(eq("Lượt", 2), ("leneq", bag, 1)),
            [("clr", bag), S("Lượt", 0)],
        ),
    ]
    text, cond, actions = options[t]
    if l and t in (3, 4):
        actions.extend(S(k, v) for k, v in q.values.items() if k != "Lượt")
        text += ", đặt lại mọi biến khác"
    q.key(7, text, If(cond, *actions))
    return q.finish(
        "Đóng sổ hợp lệ",
        ["12334", "1235334", "12353634"][l],
        "12354" if l else "1234",
        "14",
    )


def story(t, l, v):
    clues = [
        "ảnh gốc cây",
        "trang có chữ ký",
        "mảnh thiệp",
        "ảnh có ghi chú",
        "tin từ cô giáo",
    ]
    witness = ["bác làm vườn", "thủ thư", "người làm đèn", "cựu học sinh", "giáo viên"]
    clue = (
        [
            "ảnh bình nước",
            "bản vẽ sáng chế",
            "ảnh đèn lồng",
            "ảnh có chữ ký",
            "tin từ cô giáo",
        ]
        if v
        else clues
    )[t]
    q = Task(
        f"Em viết truyện có hai lối điều tra. Đầu mối cần giữ là {clue}. Người có thể xác minh là {witness[t]}. Hãy để lựa chọn ở cảnh đầu làm thay đổi cảnh sau.",
        Cảnh=1,
        Vật="Không",
    )
    scene, item = "Cảnh", "Vật"
    a, b = ("2", "1") if v else ("1", "2")
    if v:
        q.values["Thẻ"] = 0
        q.key(
            8,
            "tại cảnh 1, xin một thẻ nếu chưa có",
            If(both(eq(scene, 1), eq("Thẻ", 0)), S("Thẻ", 1)),
        )
        q.key(
            a,
            "tại cảnh 1 cần nộp một thẻ để lấy vật Gốc và sang cảnh 2. Ở cảnh 4, quay về đầu, bỏ vật",
            If(
                both(eq(scene, 1), eq("Thẻ", 1)),
                S("Thẻ", 0),
                S(scene, 2),
                S(item, "Gốc"),
            ),
            If(eq(scene, 4), S(scene, 1), S(item, "Không")),
        )
    else:
        q.key(
            a,
            "ở cảnh 1, tìm được vật Gốc và đến cảnh 2",
            If(eq(scene, 1), S(scene, 2), S(item, "Gốc")),
        )
    q.key(
        b,
        "ở cảnh 1, nghe lời đồn nên sang cảnh 4 với vật Đồn. Ở cảnh 2, mang vật đến cảnh 3",
        Either(
            eq(scene, 1), [S(scene, 4), S(item, "Đồn")], [If(eq(scene, 2), S(scene, 3))]
        ),
    )
    if l:
        q.values["Nguồn"] = "Chưa"
        q.key(
            5,
            "ở cảnh 3, hỏi nhân chứng, ghi Nguồn là Đúng nếu mang Gốc, còn lại ghi Sai",
            If(
                eq(scene, 3),
                Either(eq(item, "Gốc"), [S("Nguồn", "Đúng")], [S("Nguồn", "Sai")]),
            ),
        )
    if l == 2:
        q.values["Lần sửa"] = 0
        q.key(
            6,
            "ở cảnh 4 hoặc khi Nguồn sai, bác lời đồn, về cảnh 1, bỏ vật, đưa Nguồn về Chưa và tăng Lần sửa",
            If(
                ("or", eq(scene, 4), eq("Nguồn", "Sai")),
                S(scene, 1),
                S(item, "Không"),
                S("Nguồn", "Chưa"),
                C("Lần sửa", 1),
            ),
        )
    effects = [
        ("ở cảnh 4, tới cảnh 3 với lời đồn để kiểm tra", eq(scene, 4), S(scene, 3)),
        (
            "ở cảnh 2, đánh mất trang, về cảnh 1 với tay không",
            eq(scene, 2),
            S(item, "Không"),
            S(scene, 1),
        ),
        (
            "ở cảnh 4 với vật Đồn, nhờ nghệ nhân đổi thành Gốc rồi sang cảnh 2",
            both(eq(scene, 4), eq(item, "Đồn")),
            S(item, "Gốc"),
            S(scene, 2),
        ),
        (
            "ở cảnh 3, quay lại cảnh 2 nếu có Gốc, ở cảnh 4 thì đến thẳng cảnh 3 để hỏi về lời đồn",
            gt(scene, 2),
            Either(eq(scene, 4), [S(scene, 3)], [If(eq(item, "Gốc"), S(scene, 2))]),
        ),
        (
            "khi mang vật Đồn, bỏ vật và đến cảnh 3 để báo tin",
            eq(item, "Đồn"),
            S(item, "Không"),
            S(scene, 3),
        ),
    ]
    txt, c, *acts = effects[t]
    q.key(7, txt, If(c, *acts))
    q.key(
        3,
        "ở cảnh 3, kể kết truyện nếu có vật Gốc"
        + (" và Nguồn Đúng" if l else "")
        + (" và đã bác lời đồn ít nhất một lần" if l == 2 else ""),
        If(
            both(
                eq(scene, 3),
                eq(item, "Gốc"),
                *([eq("Nguồn", "Đúng")] if l else []),
                *([gt("Lần sửa", 0)] if l == 2 else []),
            ),
            S(scene, 5),
            win,
        ),
    )
    return q.finish(
        "Kể được kết truyện ở cảnh 5",
        (b + "6" if l == 2 else "")
        + ("8" if v else "")
        + a
        + b
        + ("5" if l else "")
        + "3",
        b + "3",
        "3",
    )


def sort(t, l, v):
    names = [
        ("giấy", "lá"),
        ("truyện", "kỹ thuật"),
        ("đèn", "hoa"),
        ("ảnh", "thư"),
        ("công khai", "riêng tư"),
    ][t]
    if v:
        names = [
            ("giấy", "chai"),
            ("ốc", "vòng đệm"),
            ("tre", "giấy"),
            ("ảnh", "huy hiệu"),
            ("công khai", "riêng tư"),
        ][t]
    left, right = names
    q = Task(
        f"Mỗi thẻ ghi loại của một món. Khay trái nhận {left}, khay phải nhận {right}. Hãy đếm riêng từng khay, danh sách Còn lại chỉ giữ các thẻ chưa phân.",
        **{"Khay trái": 0, "Khay phải": 0, "Sai": 0},
    )
    pile = "Còn lại"
    q.lists[pile] = [left, right, left, right]
    side = "last" if v else "first"
    for k, word in enumerate(names, 1):
        box = ["Khay trái", "Khay phải"][k - 1]
        cond = ("lengt", pile, 0)
        if l:
            cond = both(cond, eq("Sai", 0) if l == 1 else lt("Sai", 2))
        q.key(
            k,
            f'đưa thẻ {"cuối" if v else "đầu"} vào {box} nếu còn thẻ và chưa bị khóa. Đúng thì tăng số ở khay và bỏ thẻ, nhầm thì tăng Sai và giữ thẻ',
            If(
                cond,
                Either(
                    ("itemeq", pile, side, word),
                    [C(box, 1), ("del", pile, side)],
                    [C("Sai", 1)],
                ),
            ),
        )
    if l:
        q.values["Sửa"] = 0
        q.key(
            4,
            f"khóa hai phím phân khi Sai đạt {l}. Lúc đó bấm 4 để xóa Sai và tăng Sửa",
            If(eq("Sai", l), S("Sai", 0), C("Sửa", 1)),
        )
    options = [
        (
            "khi còn bốn thẻ, nhặt thêm một thẻ giấy vào cuối",
            ("leneq", pile, 4),
            [("add", pile, left)],
        ),
        (
            "khi còn ba thẻ, nhận thêm hai thẻ kỹ thuật vào cuối",
            ("leneq", pile, 3),
            [("add", pile, right), ("add", pile, right)],
        ),
        (
            "khi vừa phân hết, nhận thêm một thẻ hoa vào cuối",
            ("leneq", pile, 0),
            [("add", pile, right)],
        ),
        (
            "khi Sai bằng 0 và còn hai thẻ, bổ sung ảnh rồi thư vào cuối",
            both(eq("Sai", 0), ("leneq", pile, 2)),
            [("add", pile, left), ("add", pile, right)],
        ),
        (
            "khi khay trái có một thẻ và còn một thẻ chưa phân, thêm một thẻ riêng tư vào cuối",
            both(eq("Khay trái", 1), ("leneq", pile, 1)),
            [("add", pile, right)],
        ),
    ]
    txt, c, act = options[t]
    if v:
        txt = (
            txt.replace("kỹ thuật", "vòng đệm")
            .replace("hoa", "giấy")
            .replace("rồi thư", "rồi huy hiệu")
        )
    if t == 4 and not v:
        txt = "khi khay trái có một thẻ và còn hai thẻ chưa phân, thêm một thẻ riêng tư vào cuối"
        c = both(eq("Khay trái", 1), ("leneq", pile, 2))
    q.key(7, txt, If(c, *act))
    q.key(
        3,
        "báo cáo khi đã phân hết" + (" và đã có lượt Sửa" if l else ""),
        If(both(("leneq", pile, 0), *([gt("Sửa", 0)] if l else [])), win),
    )
    good, bad = ("2121", "1") if v else ("1212", "2")
    return q.finish(
        "Báo cáo đủ hai khay",
        (bad * l + "4" if l else "") + good + "3",
        bad * (l or 1) + "3",
        "3",
    )


def focus(t, l, v):
    label = ["điểm nước", "chương sách", "suất diễn", "đoạn ghi âm", "tùy chọn"][t]
    if v:
        label = ["lối ra", "chương sách", "ảnh hội", "đoạn ghi âm", "tùy chọn"][t]
    q = Task(
        f"Điều khiển bằng bàn phím, mỗi lần chỉ lấy nét một {label}. Bốn mục xếp thành hai hàng 1–2 và 3–4. Mục là số đang được chọn.",
        Mục=1,
        Trang="Menu",
    )
    m, p = "Mục", "Trang"
    menu = eq(p, "Menu")
    if v:
        q.key(
            1,
            "trên Menu đổi hàng trong cùng cột"
            + (", bỏ qua nếu sắp tới mục 2 bị khóa" if l else ""),
            If(
                menu,
                Either(
                    lt(m, 3), [C(m, 2)], [If(eq(m, 3), C(m, -2))] if l else [C(m, -2)]
                ),
            ),
        )
        q.key(
            3,
            "trên Menu đổi cột trong cùng hàng"
            + (", hàng trên không đổi vì mục 2 khóa" if l else ""),
            If(
                both(menu, *([gt(m, 2)] if l else [])),
                Either(("or", eq(m, 1), eq(m, 3)), [C(m, 1)], [C(m, -1)]),
            ),
        )
    else:
        q.key(
            3,
            "trên Menu đi tới mục kế, sau 4 về 1"
            + (", từ 1 bỏ qua mục 2 khóa để tới 3" if l else ""),
            If(
                menu,
                Either(eq(m, 4), [S(m, 1)], [C(m, 1)]),
                *([If(eq(m, 2), S(m, 3))] if l else []),
            ),
        )
        q.key(
            1,
            "trên Menu đi lùi một mục, từ 1 vòng về 4"
            + (", từ 3 bỏ qua 2 về 1" if l else ""),
            If(
                menu,
                Either(eq(m, 1), [S(m, 4)], [C(m, -1)]),
                *([If(eq(m, 2), S(m, 1))] if l else []),
            ),
        )
    if l == 2:
        q.values["Quay lại"] = 0
        q.key(
            5,
            "đóng hộp thoại, giữ nguyên Mục và tăng Quay lại",
            If(eq(p, "Hộp"), S(p, "Menu"), C("Quay lại", 1)),
        )
        q.key(6, "trên Menu, mở Hộp tại mục 3", If(both(menu, eq(m, 3)), S(p, "Hộp")))
    jumps = [
        ("từ mục 3 trở về đầu", eq(m, 3), S(m, 1)),
        (
            "từ mục 1 tới chương 3, từ 4 về 1",
            no(eq(m, 3)),
            Either(eq(m, 1), [S(m, 3)], [If(eq(m, 4), S(m, 1))]),
        ),
        ("từ mục 4 lùi về 3", eq(m, 4), C(m, -1)),
        ("từ mục 3 tới 4, từ 4 về 1", gt(m, 2), Either(eq(m, 3), [S(m, 4)], [S(m, 1)])),
        ("từ mục 1 hoặc 3, đi thẳng tới 4", ("or", eq(m, 1), eq(m, 3)), S(m, 4)),
    ]
    txt, cond, act = jumps[t]
    q.key(7, "trên Menu, " + txt, If(both(menu, cond), act))
    q.key(
        4,
        "mở mục 4 từ Menu khi đang chọn nó"
        + (" sau ít nhất một lần Quay lại" if l == 2 else ""),
        If(
            both(menu, eq(m, 4), *([gt("Quay lại", 0)] if l == 2 else [])),
            S(p, "Đã mở"),
            win,
        ),
    )
    return q.finish(
        "Mở đúng mục 4",
        ("1" if v else ("3" if l else "33")) + ("65" if l == 2 else "") + "34",
        "14" if v else "34",
        "4",
    )


def scale(t, l, v):
    obj = (
        ["đất", "hạt", "hạt làm tranh", "đất nặn", "khối tải robot"]
        if v
        else ["hạt giống", "vật liệu thí nghiệm", "gạo", "giấy", "pin mô hình"]
    )[t]
    a, b = "Trái", "Phải"
    if v:
        things = ["bộ đồ dã ngoại", "mô hình", "nhạc cụ", "bộ đạo cụ", "máy thu âm"][t]
    q = Task(
        f"Hai đĩa chứa {obj}. Số đo là khối lượng theo đơn vị mô phỏng, đã loại khối lượng vỏ. Mỗi lần thử phải để cả hai bên đều có vật.",
        Trái=0,
        Phải=8 if v else 0,
    )
    if l:
        q.values["Bì"] = "Chờ"
        q.key(
            5,
            "trước khi dùng các phím khác, trừ bì để đổi Bì thành Xong, giữ hai số đo",
            S("Bì", "Xong"),
        )
    if l == 2:
        q.values["Cân"] = "Êm"
        q.key(6, "gỡ kẹt, đặt Cân về Êm, giữ khối lượng cũ", S("Cân", "Êm"))
        q.rules.append(
            "Với phím 1 và 2, nếu đĩa nhận sẽ vượt 8 thì hủy thao tác và đặt Cân thành Kẹt. Khi kẹt chỉ nhận 6 hoặc làm lại."
        )

    def active(body):
        if l == 2:
            body = If(eq("Cân", "Êm"), body)
        if l:
            body = If(eq("Bì", "Xong"), body)
        return body

    for k, target, other, weight in [(1, a, b, 2), (2, b, a, 2 if v else 4)]:
        changes = [C(target, weight)] + ([C(other, -weight)] if v else [])
        cmd = (
            Either(gt(target, 8 - weight), [S("Cân", "Kẹt")], changes)
            if l == 2
            else None
        )
        if v:
            cmd = If(gt(other, weight - 1), *([cmd] if cmd else changes))
        elif not cmd:
            cmd = changes[0]
        q.key(
            k,
            (
                f"nếu {other} đủ thì chuyển {weight} từ {other} sang {target}"
                if v
                else f"thêm {weight} vào {target}"
            ),
            active(cmd),
        )
    extras = [
        ("bớt 1 bên Trái nếu còn vật", gt(a, 0), [C(a, -1)]),
        ("nếu Phải từ 4 trở lên thì bớt 2 bên đó", gt(b, 3), [C(b, -2)]),
        ("nếu Trái nặng hơn Phải thì bớt 1 bên Trái", gt(a, ("var", b)), [C(a, -1)]),
        (
            "khi hai bên đều có vật, bớt mỗi bên 1",
            both(gt(a, 0), gt(b, 0)),
            [C(a, -1), C(b, -1)],
        ),
        (
            "khi hai bên bằng nhau và có tải, dỡ hết bên Phải",
            both(eq(a, ("var", b)), gt(a, 0)),
            [S(b, 0)],
        ),
    ]
    text, cond, action = extras[t]
    if l == 2 and v:
        # With conserved total eight there can be no overflow. An extra delivery can jam the scale.
        q.key(
            8,
            "nhận thêm 3 vào đĩa Phải, nếu vượt 8 thì kẹt và không nhận",
            active(Either(gt(b, 5), [S("Cân", "Kẹt")], [C(b, 3)])),
        )
    q.key(7, text, active(If(cond, *action)))
    q.key(
        3,
        "cân khi hai đĩa bằng nhau và lớn hơn 0",
        active(If(both(eq(a, ("var", b)), gt(a, 0)), win)),
    )
    return q.finish(
        "Cân bằng hai đĩa",
        ("5" if l else "") + ("113" if v else "1123"),
        ("58" if v else "5222") + "3" if l == 2 else ("5" if l else "") + "13",
        "3",
    )


def reflect(t, l, v):
    motifs = ["gân lá", "nếp gấp giấy", "cánh hoa", "mái ngói", "nét biểu tượng"][t]
    if v:
        motifs = [
            "cánh bướm",
            "cánh máy bay",
            "mặt nạ",
            "mái trường",
            "nét biểu tượng",
        ][t]
    axis = "ngang" if v else "dọc"
    q = Task(
        f"Vẽ {motifs} trên giấy ô vuông. Tìm ảnh gương của điểm (2,1) qua trục {axis} đi qua gốc. Trục dọc đổi dấu X, trục ngang đổi dấu Y. Tọa độ nét vẽ nằm từ -2 đến 2.",
        X=0,
        Y=0,
    )
    for k, axis1, d, word in [
        (1, "X", -1, "trái"),
        (2, "Y", 1, "lên"),
        (4, "X", 1, "phải"),
        (5, "Y", -1, "xuống"),
    ]:
        q.key(
            k,
            f"đi {word} một ô, không ra ngoài giấy",
            If(gt(axis1, -2) if d < 0 else lt(axis1, 2), C(axis1, d)),
        )

    def point(a, b):
        return both(eq("X", a), eq("Y", b))

    first = point(2, -1) if v else point(-2, 1)
    if l:
        q.values["Nét"] = 1
        second = point(1, -2) if v else point(-1, 2)
        # Second source (1,2), then a second reflection through the other axis.
        branch = If(
            both(eq("Nét", 2), second),
            *([S("Nét", 3), S("X", 0), S("Y", 0)] if l == 2 else [win]),
        )
        q.key(
            3,
            "chấm đúng ảnh thì tăng Nét và về (0,0) cho nét tiếp theo. Nét 2 là ảnh của (1,2) qua cùng trục"
            + (". Nét 3 là ảnh của kết quả nét 2 qua trục còn lại" if l == 2 else "")
            + ". Đúng nét cuối thì hoàn thành ngay, không tăng Nét hay về gốc",
            *([If(both(eq("Nét", 3), point(-1, -2)), win)] if l == 2 else []),
            branch,
            If(both(eq("Nét", 1), first), S("Nét", 2), S("X", 0), S("Y", 0)),
        )
    else:
        q.key(3, "chấm nếu đang ở đúng điểm ảnh", If(first, win))
    tools = [
        ("từ nửa trái, đưa X về 0", lt("X", 0), [S("X", 0)]),
        ("khi ở phía trên, dóng xuống trục ngang", gt("Y", 0), [S("Y", 0)]),
        ("từ đường chéo X=Y, về gốc", eq("X", ("var", "Y")), [S("X", 0), S("Y", 0)]),
        ("khi ở mép phải, sang mép trái cùng hàng", eq("X", 2), [S("X", -2)]),
        (
            "ở nửa dưới, dịch chéo lên phải một ô nếu X nhỏ hơn 2",
            both(lt("Y", 0), lt("X", 2)),
            [C("X", 1), C("Y", 1)],
        ),
    ]
    text, cond, action = tools[t]
    q.key(7, text, If(cond, *action))
    return q.finish(
        "Chấm đúng " + str(l + 1) + " nét",
        ("4453" if v else "1123")
        + (("4553" if v else "1223") if l else "")
        + ("1553" if l == 2 else ""),
        "1113",
        "3",
    )


builders = [route, clock, loan, story, sort, focus, scale, reflect]


def design(t, l, f, v, event):
    q = builders[f](t, l, v)
    q.values["Đạt"] = 0
    name, _, _, variants, *_ = families[f]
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
        family=name,
    )
    ir["title"] = f'{event} • {variants.split("/")[v]} • {labels[l]}'
    ir["context"] = (
        "Nhiệm vụ của em là "
        + event[0].lower()
        + event[1:]
        + ". "
        + q.context
        + " Em có thể làm cá nhân. Chỉ dùng dữ liệu hư cấu, không kết nối mạng."
    )
    return ir, q


def assets():
    return b.load_asset_pack(
        json.loads((b.BANK / "assets/assets-catalog.json").read_text())
    )


def play(project, seq):
    vm = b.RT.Scratch3VM(project)
    vm.click_flag()
    for k in seq:
        vm.press_key(k)
    return {**vm.vars, **vm.lists}


def figure(f, title, state, caption):
    from html import escape

    img = Image.new("RGB", (720, 320), "#eff6ff")
    pen = ImageDraw.Draw(img)
    svg = [
        '<svg xmlns="http://www.w3.org/2000/svg" width="720" height="320" viewBox="0 0 720 320"><rect width="720" height="320" fill="#eff6ff"/>'
    ]

    def rect(x, y, w, h, c):
        pen.rectangle((x, y, x + w, y + h), fill=c)
        svg.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{c}"/>')

    def label(x, y, txt, size=24, color="#123355"):
        while (
            pen.textlength(txt, font=ImageFont.truetype(b.FONTB, size))
            > min(x, 720 - x) * 2 - 18
        ):
            size -= 1
        pen.text(
            (x, y), txt, font=ImageFont.truetype(b.FONTB, size), anchor="mm", fill=color
        )
        svg.append(
            f'<text x="{x}" y="{y+size//3}" text-anchor="middle" font-family="Liberation Serif,serif" font-weight="bold" font-size="{size}" fill="{color}">{escape(txt)}</text>'
        )

    label(360, 27, title, 29)

    def display(v):
        return (" · ".join(v) or "rỗng") if isinstance(v, list) else str(v)

    pairs = [
        (k, display(v)) for k, v in state.items() if k not in ("Trạng thái", "Đạt")
    ]
    if f in (0, 7):
        n, step = (3, 65) if f == 0 else (5, 40)
        for i in range(n):
            for j in range(n):
                x, y = i - (2 if f else 0), n - 1 - j - (2 if f else 0)
                here = (state["X"], state["Y"]) == (x, y)
                blocked = not f and x == y == 1
                rect(
                    50 + step * i,
                    60 + step * j,
                    step - 3,
                    step - 3,
                    "#08735d" if here else "#8a3215" if blocked else "#c2d8f1",
                )
                label(
                    48 + step * i + step // 2,
                    58 + step * j + step // 2,
                    "●" if here else "×" if blocked else f"{x},{y}",
                    20 if not f else 14,
                    "white" if here or blocked else "#123355",
                )
        for j, (k, val) in enumerate(pairs):
            label(480, 85 + 45 * j, k + " = " + val, 26)
    else:
        for i, (k, val) in enumerate(pairs):
            h = 206 // len(pairs)
            y = 55 + h * i
            rect(40, y, 205, h - 4, "#174067")
            rect(247, y, 433, h - 4, "#d2e6f6")
            label(142, y + h // 2, k, 23, "white")
            label(465, y + h // 2, val, 22 if len(val) < 24 else 17)
    label(360, 289, caption, 23, "#075846")
    buf = io.BytesIO()
    img.quantize(48).save(buf, format="PNG")
    return dict(
        title=title, line=caption, png=buf.getvalue(), svg="".join(svg) + "</svg>"
    )


def monitors(project):
    for id, (name, initial) in project["targets"][0]["lists"].items():
        project["monitors"].append(
            dict(
                id=id,
                mode="list",
                opcode="data_listcontents",
                params={"LIST": name},
                spriteName=None,
                value=initial,
                width=170,
                height=145,
                x=290,
                y=145,
                visible=True,
            )
        )
    # Give long event scripts their own columns in the Scratch editor.
    for i, hat in enumerate(
        block
        for block in project["targets"][1]["blocks"].values()
        if block.get("topLevel")
    ):
        hat.update(x=40 + i * 1100, y=40)


def compact(d):
    return ", ".join(f"{k}={v}" for k, v in d.items())


def build(row, pack):
    code, t, l, f, v, event = row
    ir, q = design(t, l, f, v, event)
    topic = b.TOPICS[t][0]
    src = ""
    if "21/4" in event:
        src = "https://congbaocdn.chinhphu.vn/CongBaoCP/VanBan/2021/11/34757/37451-1-2021949-9501862-qd-ttg.pdf"
    if "20/11" in event:
        src = "https://tphcm.chinhphu.vn/lanh-dao-tphcm-tham-chuc-mung-cac-nha-giao-nhan-ngay-20-11-101261117170341493.htm"
    b.MS["lo2"] = b.milestone("lo2", topic, event, event, "", "", src, {})
    style = "thanh_khe"
    ir["core"] = b.V.extract_sb3_core_behavior_fingerprint(
        b.compile_project(ir, style, pack)
    )
    slot = dict(ir=ir, mid="lo2", topic=topic, level=levels[l])
    ex, answer, starter, _, _ = b.build_exam(
        slot, int(code[-3:]) - (167 if l == 2 else 168), style, pack, set()
    )
    assert ex["code"] == code
    for project in [answer, starter]:
        monitors(project)
    ex["required"] = [
        ex["required"][0],
        *q.rules,
        "Nếu điều kiện chưa đúng thì giữ nguyên. Hiện dữ liệu trên sân khấu. "
        + q.goal
        + " thì đặt Đạt = 1, nhân vật báo Hoàn thành và dừng nhận lệnh tới khi làm lại.",
    ]
    ex["signature"] = " | ".join([ex["title"], ir["family"], q.rules[0], q.goal])
    ex.pop("closestOld750")
    ex["data_line"] = ex["data_line"].split(" Mục tiêu")[0]
    ex["rubric"] = [
        ["Khởi tạo dữ liệu và làm lại bằng R", 1.5],
        ["Thực hiện đúng từng thao tác của bài " + ir["family"].lower(), 3.0],
        ["Xử lý thao tác sai, ca biên và phím 7", 2.5],
        [q.goal + " và báo kết quả", 2.0],
        ["Hiển thị rõ dữ liệu, nộp D1.sb3 chạy được", 1.0],
    ]
    ex["teamSplit"][
        "merge"
    ] = "Nộp một tệp D1.sb3. Nếu làm cá nhân, em thực hiện cả hai phần."
    ex["extensions"] = [
        "Dùng dữ liệu giả và làm việc ngoại tuyến.",
        "Sau mỗi ca hãy bấm R và kiểm lại cả dữ liệu ban đầu.",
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
    from d1_lo2_cases import examples

    for seq, want, _ in examples(t, l, f, v):
        ex["testRows"].append(["Đối chiếu sau R", seq, compact(want)])
    p = ex["params"]
    figs = [
        figure(f, "1. " + ir["family"], {**q.values, **q.lists}, "Lúc mở bài"),
        figure(
            f,
            "2. Thử biên",
            {**p["edgeVars"], **p["edgeLists"]},
            "Phím " + " ".join(q.edge) + " — Đang chạy",
        ),
        figure(
            f, "3. Kết quả", {**p["okVars"], **p["okLists"]}, "Đạt = 1 — Hoàn thành"
        ),
    ]
    b.write_packages(ex, answer, starter, figs, pack)
    return ex


def verify(row):
    from d1_lo2_cases import examples
    import fitz

    code, t, l, f, v, event = row
    # Read the printed instructions before loading and executing the packaged answer.
    paper = fitz.open(b.BANK / f"pdf/{code}.pdf")
    text = " ".join(" ".join(page.get_text() for page in paper).split())
    from d1_lo2_cases import finish_example

    cases = list(examples(t, l, f, v)) + [(*finish_example(l, f, v), "Hoàn thành")]
    for _, _, phrase in cases:
        assert phrase in text, (code, phrase)
    _, q = design(t, l, f, v, event)
    for desc in q.rules:
        assert desc in text, (code, desc)
    with zipfile.ZipFile(b.BANK / f"goi-giao-vien/{code}_GiaoVien.zip") as z:
        with zipfile.ZipFile(io.BytesIO(z.read(code + "_DapAn.sb3"))) as sb:
            project = json.loads(sb.read("project.json"))
    initial = {**q.values, **q.lists, "Trạng thái": "Đang chạy"}
    for seq, want, _ in cases + [
        (q.ok, {"Đạt": 1, "Trạng thái": "Hoàn thành"}, ""),
        (q.wrong, {"Đạt": 0}, ""),
        (q.edge, {"Đạt": 0}, ""),
    ]:
        seen = play(project, seq)
        seen["số thẻ"] = len(seen.get("Còn lại", []))
        assert all(seen.get(k) == v for k, v in want.items()), (code, seq, want, seen)
        assert play(project, seq + "r") == initial, (code, seq)
    assert play(project, q.ok + "12345678") == play(project, q.ok), code
    return len(cases)


if __name__ == "__main__":
    import sys
    from pathlib import Path

    rows = list(plan())
    if "--pilot" in sys.argv:
        pack = assets()
        b.BANK = Path("/tmp/lo2-pilot")
        for row in rows:
            if row[1] == 0 and row[2] == 2:
                build(row, pack)
                print(row[0], verify(row), flush=True)
    elif "--build" in sys.argv:
        pack = assets()
        matrix = [
            "# Ma trận nhiệm vụ lô 2",
            "",
            "|Mã|Nhóm|Mức|Hoạt động|Họ|Dữ liệu|Luật và quyết định|Đích|Sai / biên / đúng (R giữa các ca)|",
            "|---|---|---|---|---|---|---|---|---|",
        ]
        for t, (tid, topic, _) in enumerate(b.TOPICS):
            batch = []
            for row in rows:
                if row[1] != t:
                    continue
                ex = build(row, pack)
                batch.append(ex)
                matrix.append(
                    "| "
                    + " | ".join(
                        [
                            "`" + row[0] + "`",
                            topic,
                            ex["levelLabel"],
                            row[-1],
                            families[row[3]][0],
                            ex["data_line"],
                            " ".join(ex["required"][1:-1]),
                            ex["diagramNote"],
                            " / ".join(r[1] for r in ex["testRows"][:3]),
                        ]
                    )
                    + " |"
                )
            print(topic, len(batch), flush=True)
            (b.BANK / f"data/exams_lo2_dot3_{tid}.json").write_text(
                json.dumps(batch, ensure_ascii=False, indent=2) + "\n"
            )
        (b.BANK / "MA_TRAN_DOT3_LO2.md").write_text("\n".join(matrix) + "\n")
    else:
        print("Ca viết tay", sum(map(verify, rows)))
