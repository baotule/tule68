"""Chép lại các bước học sinh thành khối Scratch Blocks, độc lập với bộ sinh tệp."""

from xml.sax.saxutils import escape


def block(op, *args):
    return '<block type="' + op + '">' + "".join(args) + "</block>"


def stack(*rows):
    out = rows[-1]
    for r in rows[-2::-1]:
        out = r[:-8] + "<next>" + out + "</next></block>"
    return out


def field(k, v, attr=""):
    return f'<field name="{k}" {attr}>{escape(str(v))}</field>'


def val(k, v, kind="math_number", f="NUM"):
    if isinstance(v, str) and v.startswith("<block "):
        return f'<value name="{k}">{v}</value>'
    return f'<value name="{k}"><shadow type="{kind}">{field(f,v)}</shadow></value>'


def txt(k, v):
    return val(k, v, "text", "TEXT")


def sub(*r, key="SUBSTACK"):
    return f'<statement name="{key}">{stack(*r)}</statement>'


def choose(c, yes, no=None):
    return block(
        "control_if_else" if no else "control_if",
        val("CONDITION", c),
        sub(*yes),
        sub(*no, key="SUBSTACK2") if no else "",
    )


flag = block("event_whenflagclicked")
click = block("event_whenthisspriteclicked")


def go(x, y):
    return block("motion_gotoxy", val("X", x), val("Y", y))


def glide(t, x, y):
    return block("motion_glidesecstoxy", val("SECS", t), val("X", x), val("Y", y))


def say(s):
    return block("looks_say", txt("MESSAGE", s))


def wait(t):
    return block("control_wait", val("DURATION", t))


def wear(n):
    return block("looks_switchcostumeto", val("COSTUME", n, "looks_costume", "COSTUME"))


def back(n):
    return block("looks_switchbackdropto", val("BACKDROP", n, "looks_backdrops", "BACKDROP"))


def num(op, a, b):
    return block("operator_" + op, val("NUM1", a), val("NUM2", b))


def cond(op, a, b):
    return block("operator_" + op, txt("OPERAND1", a), txt("OPERAND2", b))


def var(v):
    return field("VARIABLE", v, f'id="v_{v}" variabletype=""')


def read(v):
    return block("data_variable", var(v))


def setv(v, n):
    return block("data_setvariableto", var(v), txt("VALUE", n))


def add(v, n):
    return block("data_changevariableby", var(v), val("VALUE", n))


def msg(n):
    return field("BROADCAST_OPTION", n, f'id="m_{n}" variabletype="broadcast_msg"')


def send(n, wait=True):
    return block(
        "event_broadcastandwait" if wait else "event_broadcast",
        '<value name="BROADCAST_INPUT"><shadow type="event_broadcast_menu">' + msg(n) + "</shadow></value>",
    )


def receive(n):
    return block("event_whenbroadcastreceived", msg(n))


def dx(n):
    return block("motion_changexby", val("DX", n))


def equals(v, n):
    return cond("equals", read(v), n)


x = block("motion_xposition")
y = block("motion_yposition")
cross = cond("gt", x, 143)
recipes = {
    "S002": [
        (
            "Bạn nhỏ",
            flag,
            go(-176, -98),
            wear("Hai"),
            block("looks_sayforsecs", txt("MESSAGE", "Bấm vào mình để leo nhé!"), val("SECS", 1)),
        ),
        (
            "Bạn nhỏ",
            click,
            go(-176, -98),
            block(
                "control_repeat",
                val("TIMES", 4, "math_whole_number"),
                sub(
                    glide(0.45, num("add", x, 69), num("add", y, 39)),
                    block(
                        "sound_playuntildone",
                        val("SOUND_MENU", "Chuông", "sound_sounds_menu", "SOUND_MENU"),
                    ),
                ),
            ),
            wear("Một"),
            say("Mình lên tới cờ rồi!"),
        ),
    ],
    "S059": [
        ("Chim sẻ", flag, go(-165, 2), back("Ngày"), wear("Một"), say("Bấm lá thư nhé!")),
        ("Lá thư", flag, setv("Đã gửi", 0), go(-127, -24), wear("Một")),
        ("Lá thư", click, choose(equals("Đã gửi", 0), [setv("Đã gửi", 1), send("Giao thư", False)])),
        ("Lá thư", receive("Giao thư"), send("Cất cánh"), back("Đêm"), wear("Hai"), send("Mở thư")),
        (
            "Chim sẻ",
            receive("Cất cánh"),
            say(""),
            wear("Hai"),
            glide(0.9, -35, 91),
            glide(0.9, 75, 4),
            wear("Một"),
        ),
        ("Lá thư", receive("Cất cánh"), glide(0.9, 3, 65), glide(0.9, 113, -22)),
        ("Mai", flag, wear("Một"), say("")),
        (
            "Mai",
            receive("Mở thư"),
            wear("Ba"),
            say("Cảm ơn bạn, mai mình gặp nhé!"),
            wait(1.4),
            say(""),
            send("Hồi âm"),
        ),
        ("Chim sẻ", receive("Hồi âm"), say("Hẹn mai nhé!")),
    ],
    "S305": [
        ("Rùa", flag, go(-165, -48)),
        ("Rùa", receive("Nhịp"), dx(15), choose(cross, [setv("Rùa tới", 1)])),
        ("Chạy", click, choose(equals("Đang đua", 1), [add("Bước", 45)])),
        (
            "Thỏ",
            flag,
            setv("Đang đua", 0),
            setv("Giây", 0),
            setv("Bước", 0),
            setv("Rùa tới", 0),
            go(-165, 39),
            say("Chuẩn bị…"),
            wait(1),
            say("Chạy!"),
            block("sensing_resettimer"),
            setv("Đang đua", 1),
            block(
                "control_repeat_until",
                val("CONDITION", cond("or", cross, equals("Rùa tới", 1))),
                sub(
                    wait(0.2),
                    choose(
                        block(
                            "sensing_keypressed",
                            val("KEY_OPTION", "right arrow", "sensing_keyoptions", "KEY_OPTION"),
                        ),
                        [add("Bước", 18)],
                    ),
                    dx(read("Bước")),
                    setv("Bước", 0),
                    send("Nhịp"),
                    setv(
                        "Giây",
                        num(
                            "divide",
                            block("operator_round", val("NUM", num("multiply", block("sensing_timer"), 10))),
                            10,
                        ),
                    ),
                ),
            ),
            setv("Đang đua", 0),
            setv("Bước", 0),
            choose(
                cross,
                [choose(equals("Rùa tới", 1), [say("Hòa nhau!")], [say("Thỏ thắng!")])],
                [say("Rùa thắng! Thử lại nhé!")],
            ),
        ),
    ],
}


def assemble(page, code):
    assert page.evaluate("vm.runtime.targets.every(t=>!t.blocks.getScripts().length)")
    counts = {}
    for name, *rows in recipes[code]:
        page.evaluate("n=>vm.setEditingTarget(vm.runtime.targets.find(t=>t.getName()===n).id)", name)
        page.wait_for_timeout(210)
        assert page.evaluate("vm.editingTarget.getName()") == name
        xml = stack(*rows).replace("<block ", f'<block x="{290+430*counts.get(name,0)}" y="50" ', 1)
        page.evaluate(
            """xml=>{const w=Blockly.getMainWorkspace();Blockly.Xml.domToWorkspace(Blockly.Xml.textToDom('<xml>'+xml+'</xml>'),w)}""",
            xml,
        )
        counts[name] = counts.get(name, 0) + 1
        page.wait_for_timeout(200)
        assert page.evaluate("vm.editingTarget.blocks.getScripts().length") == counts[name], name
    print("Blockly", code, counts)


# Đợt 1, ghép lại từ cảnh trống. Viết độc lập với dữ liệu của máy sinh SB3.
recipes.update(
    {
        "S202": [
            ("Kẹo", flag, setv("Mỗi", 0), say("Bao nhiêu viên?"), wear("Một")),
            (
                "Kẹo",
                receive("Đã chọn"),
                setv("Mỗi", num("divide", read("Mỗi"), 2)),
                say(read("Mỗi")),
                wear(read("Mỗi")),
            ),
            ("Chọn 10", click, setv("Mỗi", 10), send("Đã chọn")),
            ("Chọn 6", click, setv("Mỗi", 6), send("Đã chọn")),
        ],
        "S260": [
            (
                "Cú",
                flag,
                setv("Khóa", 0),
                back("Ngày"),
                say("Chọn mã mở hai chốt"),
                wear("Một"),
                setv("Thẻ", 0),
            ),
            (
                "Cú",
                receive("Đã chọn"),
                setv("Khóa", 1),
                send("Chốt đầu"),
                wait(0.65),
                choose(equals("Thẻ", 6), [add("Khóa", 1)]),
                choose(
                    equals("Khóa", 2),
                    [back("Đêm"), say("Mở"), wear("Hai"), send("Đích")],
                    [say("Sai mã! Bấm cờ để thử lại.")],
                ),
            ),
            ("Chọn 4", click, choose(equals("Thẻ", 0), [setv("Thẻ", 4), send("Đã chọn")])),
            ("Chọn 6", click, choose(equals("Thẻ", 0), [setv("Thẻ", 6), send("Đã chọn")])),
            ("Chốt trái", flag, wear("Một")),
            ("Chốt phải", flag, wear("Một")),
            ("Chốt trái", receive("Chốt đầu"), wear("Hai")),
            ("Chốt phải", receive("Đích"), wear("Hai")),
        ],
        "S404": [
            (
                "Bản đồ",
                flag,
                wear("Hai"),
                setv("Cm", 4),
                setv("Mét", "Thả 4, giữ 6"),
                wait(2),
                choose(block("sensing_mousedown"), [setv("Cm", 6)]),
                wear(read("Cm")),
                setv("Cm", num("multiply", read("Cm"), 1000)),
                setv("Mét", num("divide", read("Cm"), 100)),
                say(block("operator_join", txt("STRING1", read("Mét")), txt("STRING2", "m"))),
            ),
        ],
    }
)

# Đợt 2A, ba bài đầu ráp từ cảnh mẫu. Khối viết theo phiếu, không chép từ máy sinh.
recipes.update(
    {
        "S011": [
            ("Thỏ", flag, setv("Khóa", 0), go(-40, 0), say("Sân đã sẵn")),
            (
                "Thỏ",
                click,
                choose(equals("Khóa", 0), [setv("Khóa", 1), dx(50), send("Xong")]),
            ),
            ("Rùa", receive("Xong"), wear("Hai"), say("Giơ cờ")),
            ("Cờ đỉnh", flag, go(70, 40)),
        ],
        "S061": [
            ("Mầm cây", flag, setv("Giọt", 0), wear("Một"), say("Chờ giọt")),
            (
                "Giọt nước",
                click,
                add("Giọt", 1),
                choose(cond("gt", read("Giọt"), 1), [send("Nở")], [say("Chưa đủ")]),
            ),
            ("Mầm cây", click, say("Chưa phải giọt")),
            ("Mầm cây", receive("Nở"), wear("Hai"), say("Hoa hé")),
        ],
        "S067": [
            (
                "Đèn",
                flag,
                setv("Khóa", 0),
                setv("Lời", 0),
                back("Ngày"),
                go(-40, 10),
                say("Đêm chưa tắt"),
            ),
            (
                "Đèn",
                click,
                choose(
                    equals("Khóa", 0),
                    [setv("Khóa", 1), back("Đêm"), wear("Hai"), add("Lời", 1), send("Im")],
                ),
            ),
            ("Cú", receive("Im"), say("Chúc ngủ ngon")),
            ("Cửa trăng", receive("Im"), wear("Hai")),
        ],
    }
)

# Đợt 2B, ba bài ráp từ cảnh mẫu. Viết độc lập từ phiếu HS/GV, không đọc SB3 đáp án.
mx = block("sensing_mousex")
recipes.update(
    {
        "S012": [
            ("Chim sẻ", flag, go(-80, 40)),
            ("Bướm", flag, go(80, 40)),
            ("Chim sẻ", flag, block("control_forever", sub(
                choose(block("sensing_mousedown"), [go(mx, 40), send("Đối")])
            ))),
            ("Bướm", receive("Đối"), go(num("subtract", 0, mx), 40)),
        ],
        "S062": [
            ("Cú", flag, setv("Chữ", 0)),
            ("Sách", flag, wear("Một")),
            ("Sách", click, wear("Hai"), send("Đọc")),
            ("Cú", receive("Đọc"), setv("Chữ", 1), say("Tin"), wait(0.5), setv("Chữ", 2), say("Tin học")),
        ],
        "S212": [
            ("Bạn nhỏ", flag, setv("Bạn", 2), setv("Phần", 0), say("Chọn số bạn")),
            ("Bạn đồng hành", click, setv("Bạn", num("add", 2, num("mod", read("Bạn"), 6)))),
            ("Bánh", click, setv("Phần", num("divide", 12, read("Bạn"))),
                say(block("operator_join", txt("STRING1", "Phần "), txt("STRING2", read("Phần"))))),
            ("Bánh", flag),
        ],
    }
)

# Đợt 1b. Dùng trường và đầu vào Scratch Blocks, không đọc mã đáp án SB3.
recipes.update(
    {
        "S001": [
            ("Tàu", flag, go(-160, -80), say("Bấm tàu trước nhé!")),
            ("Tàu", click, glide(1, 140, y)),
            ("Bến", click, send("Gọi tàu")),
            (
                "Tàu",
                receive("Gọi tàu"),
                choose(
                    cond("equals", x, 140),
                    [glide(1, 140, 80), say("Đã cập bến!")],
                    [say("Hãy đi ngang trước!")],
                ),
            ),
        ],
        "S051": [
            (
                "Mầm",
                flag,
                block("looks_setsizeto", val("SIZE", 50)),
                setv("Nước", 0),
                say("Đất còn khô!"),
            ),
            ("Giọt nước", click, setv("Nước", 1)),
            ("Mặt Trời", click, say("Nắng lên rồi!"), send("Nắng")),
            (
                "Mầm",
                receive("Nắng"),
                choose(
                    equals("Nước", 1),
                    [block("looks_setsizeto", val("SIZE", 150)), say("Mình đã lớn!")],
                    [say("Mình cần nước!")],
                ),
            ),
        ],
        "S201": [
            (
                "Cam",
                flag,
                setv("Số quả", 0),
                setv("Giá", 3),
                setv("Tiền", 0),
                say("Mỗi quả 3 nghìn đồng"),
            ),
            ("Giỏ", flag, say("Giỏ trống")),
            ("Thêm", click, add("Số quả", 1), send("Tính lại")),
            (
                "Bớt",
                click,
                choose(
                    cond("gt", read("Số quả"), 0),
                    [add("Số quả", -1), send("Tính lại")],
                    [block("looks_sayforsecs", txt("MESSAGE", "Giỏ trống rồi!"), val("SECS", 0.6))],
                ),
            ),
            (
                "Cam",
                receive("Tính lại"),
                setv("Tiền", num("multiply", read("Số quả"), read("Giá"))),
                say(block("operator_join", txt("STRING1", read("Tiền")), txt("STRING2", " nghìn đồng"))),
            ),
            (
                "Giỏ",
                receive("Tính lại"),
                say(block("operator_join", txt("STRING1", read("Số quả")), txt("STRING2", " quả"))),
            ),
        ],
    }
)

# Đợt 3A, ráp lại trực tiếp từ phiếu hướng dẫn, không mở project hoàn chỉnh.
def label_join(a, b):
    return block("operator_join", txt("STRING1", a), txt("STRING2", b))


recipes.update({
    "S413": [
        ("Đồng hồ", flag, setv("Giờ", 12)),
        ("Kim giờ", flag, block("motion_pointindirection", val("DIRECTION", 0))),
        ("Kim giờ", click, block("motion_turnright", val("DEGREES", 30)),
         setv("Giờ", num("add", num("mod", read("Giờ"), 12), 1))),
        ("Bạn nhỏ", click, say(label_join(read("Giờ"), " giờ tròn"))),
    ],
    "S220": [
        ("Giỏ sao", flag, setv("Quả", 7), setv("Giỏ đầy", 0), setv("Rời", 0)),
        ("Quả", click, setv("Quả", num("add", 7, num("mod", num("subtract", num("add", read("Quả"), 1), 7), 3)))),
        ("Bạn nhỏ", click, setv("Giỏ đầy", 0), setv("Rời", read("Quả")),
         block("control_repeat_until", val("CONDITION", cond("lt", read("Rời"), 3)),
               sub(add("Rời", -3), add("Giỏ đầy", 1))), send("Đầy")),
        ("Giỏ sao", receive("Đầy"), wear("Hai"),
         say(label_join(label_join(read("Giỏ đầy"), " giỏ, rời "), read("Rời")))),
    ],
    "S276": [
        ("Xe nhỏ", flag, setv("Đếm", 0), setv("Trước", -120), setv("Kéo", 0), go(-120,-65),
         block("control_forever", sub(choose(
            block("sensing_mousedown"),
            [
                choose(cond("lt", block("sensing_distanceto", val("DISTANCETOMENU", "_mouse_", "sensing_distancetomenu", "DISTANCETOMENU")), 50),
                       [setv("Kéo", 1)]),
                choose(cond("equals", read("Kéo"), 1), [
                    block("motion_setx", val("X", block("sensing_mousex"))),
                    choose(cond("lt", read("Trước"), 0), [
                        choose(block("operator_not", val("OPERAND", cond("lt", block("motion_xposition"), 0))),
                               [add("Đếm", 1), send("Báo")])
                    ]),
                    setv("Trước", block("motion_xposition"))
                ])
            ], [setv("Kéo", 0)]
         )))),
        ("Rô-bốt", receive("Báo"), say(label_join("Qua ", read("Đếm")))),
    ],
})

# Đợt 3B: dựng từ phiếu và cảnh mẫu trống, không nhập bất kỳ lệnh nào từ SB3 hoàn chỉnh.
def no(condition):
    return block("operator_not", val("OPERAND", condition))


def pointing(name):
    return block("sensing_of", field("PROPERTY", "x position"),
                 val("OBJECT", name, "sensing_of_object_menu", "OBJECT"))


recipes.update({
    "S365": [
        ("Giọt nước", flag, go(0, 85)),
        ("Giọt nước", click,
         block("control_wait_until", val("CONDITION", no(block("sensing_mousedown")))),
         choose(cond("lt", block("sensing_mousey"), y),
                [glide(0.5, block("sensing_mousex"), block("sensing_mousey"))])),
    ],
    "S326": [
        ("Sách", flag, setv("Trang", 1), setv("Dấu", 0), setv("Lệch", 0), wear("Một")),
        ("Bạn nhỏ", click, setv("Trang", num("add", 1, num("mod", read("Trang"), 9))), send("Đọc")),
        ("Cú", click, setv("Dấu", read("Trang")), send("Đọc")),
        ("Sách", click, choose(cond("gt", read("Dấu"), 0),
                                [setv("Trang", read("Dấu")), send("Đọc")])),
        ("Sách", receive("Đọc"), choose(cond("gt", read("Dấu"), 0),
                                        [setv("Lệch", num("subtract", read("Trang"), read("Dấu"))), wear("Hai")],
                                        [setv("Lệch", 0)]),
         say(label_join("Trang ", read("Trang")))),
    ],
    "S015": [
        ("Thuyền buồm", flag, go(-135, -75)),
        ("Phao", flag, go(10, 0)),
        ("Phao", click, block("control_repeat_until", val("CONDITION", no(block("sensing_mousedown"))),
                              sub(block("motion_goto", val("TO", "_mouse_", "motion_goto_menu", "TO")))),
         send("Cập")),
        ("Thuyền buồm", receive("Cập"), block("motion_setx", val("X", pointing("Phao"))),
         block("motion_glideto", val("SECS", 0.4), val("TO", "Phao", "motion_glideto_menu", "TO"))),
    ],
})

# Đợt 4A: học sinh dựng lại từ cảnh trống, không lấy tệp hoàn chỉnh.
recipes.update({
    "S464": [
        ("Giỏ sao", flag, setv("Cân", 0), setv("Quả", 0), setv("Vượt", 0)),
        ("Quả", click, choose(cond("lt", read("Cân"), 8), [
            add("Cân", 3), add("Quả", 1),
            choose(no(cond("lt", read("Cân"), 8)), [setv("Vượt", num("subtract", read("Cân"), 8))])
        ])),
    ],
    "S465": [
        ("Đồng hồ", flag, setv("Giờ đến", 420), setv("Chuẩn bị", 40), setv("Thức", 380)),
        ("Trường học", click, setv("Giờ đến", num("add", 420, num("mod", num("subtract", read("Giờ đến"), 390), 90)))),
        ("Đồng hồ", click, setv("Thức", num("subtract", read("Giờ đến"), read("Chuẩn bị"))),
            say(label_join("Thức phút ", read("Thức")))),
    ],
    "S476": [
        ("Thẻ số", flag, setv("Chục", 4), setv("Đơn", 0), setv("Gốc", 40), setv("Đảo", 0), setv("So", "Chưa đảo")),
        ("Thẻ số", click, setv("Đơn", num("mod", num("add", read("Đơn"), 1), 8)),
            setv("Gốc", num("add", num("multiply", 10, read("Chục")), read("Đơn"))), setv("So", "Chưa đảo")),
        ("Rô-bốt", click, setv("Đảo", num("add", num("multiply", 10, read("Đơn")), read("Chục"))),
         choose(cond("gt", read("Đảo"), read("Gốc")), [setv("So", "Lớn")], [setv("So", "Nhỏ")]),
         choose(cond("equals", read("Đảo"), read("Gốc")), [setv("So", "Bằng")]), say(label_join("Số mới ", read("Đảo")))),
    ],
})

# Đợt 4B: dựng mới ba cảnh, dùng khối thật trên Blockly.
def rounded(v):
    return block("operator_round", val("NUM", v))

def list_item(name, index):
    return block("data_itemoflist", val("INDEX", index),
                 field("LIST", name, f'id="l_{name}" variabletype="list"'))

recipes.update({
    "S466": [
        ("Xe nhỏ", flag, go(-80, -80)),
        ("Trường học", click, send("Đến", False)),
        ("Xe nhỏ", receive("Đến"),
         go(num("multiply", 80, rounded(num("divide", block("sensing_mousex"), 80))),
            num("multiply", 80, rounded(num("divide", block("sensing_mousey"), 80))))),
    ],
    "S467": [
        ("Cá", flag, setv("Bước", 20), setv("Chờ", 0)),
        ("Cá", click, setv("Bước", num("subtract", 60, read("Bước")))),
        ("Phao", click, go(0, -60), setv("Chờ", 0),
         block("control_repeat_until", val("CONDITION", cond("gt", y, 0)),
               sub(wait(.4), block("motion_changeyby", val("DY", read("Bước"))), add("Chờ", 1)))),
    ],
    "S468": [
        ("Tấm có", flag, setv("Có", 3), wear("Một"), send("Hiện", False)),
        ("Tấm có", click, block("looks_nextcostume"),
         setv("Có", list_item("Số", block("looks_costumenumbername", field("NUMBER_NAME", "number")))),
         send("Hiện", False)),
        ("Tấm bù", receive("Hiện"), setv("Thiếu", num("subtract", 10, read("Có"))), wear(read("Thiếu"))),
    ],
})

# Đợt 5A: ba cảnh mẫu dựng từ phiếu, dùng khối Blockly độc lập.
# Hai công tắc: tổng số đường kín phải lớn hơn ngưỡng 2 - kiểu.
def bright(n):
    return block("looks_seteffectto", field("EFFECT", "brightness"), val("VALUE", n))

def costume_number():
    return block("looks_costumenumbername", field("NUMBER_NAME", "number"))

def other_costume(name):
    return block("sensing_of", field("PROPERTY", "costume #"),
                 val("OBJECT", name, "sensing_of_object_menu", "OBJECT"))

def clear_list(name):
    return block("data_deletealloflist", field("LIST", name, f'id="l_{name}" variabletype="list"'))

def append_list(name, item):
    return block("data_addtolist", txt("ITEM", item),
                 field("LIST", name, f'id="l_{name}" variabletype="list"'))

recipes.update({
    "S423": [
        ("Bạn nhỏ", flag, setv("A", 0), setv("B", 0), setv("Kiểu", 1)),
        ("Bạn nhỏ", click, setv("Kiểu", num("subtract", 3, read("Kiểu")))),
        ("Công tắc A", flag, wear("Một")),
        ("Công tắc B", flag, wear("Một")),
        ("Công tắc A", click, setv("A", num("subtract", 1, read("A"))), block("looks_nextcostume")),
        ("Công tắc B", click, setv("B", num("subtract", 1, read("B"))), block("looks_nextcostume")),
        ("Đèn", click,
         choose(cond("gt", num("add", read("A"), read("B")), num("subtract", 2, read("Kiểu"))),
                [bright(55)], [bright(-40)])),
    ],
    "S469": [
        ("Vé tuyến", flag, wear("Một")),
        ("Vé tuyến", click, block("looks_nextcostume")),
        ("Xe nhỏ", click,
         choose(cond("equals", other_costume("Vé tuyến"), 2), [send("Mở")],
                [send("Đóng"), say("Tìm tuyến B")])),
        ("Cửa xe", receive("Mở"), wear("Hai")),
        ("Cửa xe", receive("Đóng"), wear("Một")),
    ],
    "S487": [
        ("Sách ngày", flag, setv("Mượn", 1), wear("Một")),
        ("Sách ngày", click, block("looks_nextcostume"),
         choose(cond("equals", costume_number(), 1), [setv("Mượn", 1)],
                [choose(cond("equals", costume_number(), 2), [setv("Mượn", 4)], [setv("Mượn", 5)])])),
        ("Cú", click, setv("Ngày", read("Mượn")), setv("Đếm", 0), clear_list("Dãy"),
         block("control_repeat_until", val("CONDITION", equals("Đếm", 3)),
               sub(add("Ngày", 1),
                   choose(cond("lt", num("mod", num("subtract", read("Ngày"), 1), 7), 5),
                          [add("Đếm", 1)], [append_list("Dãy", read("Ngày"))]),
                   send("Lật"))),
         say(block("operator_join", txt("STRING1", "Trả ngày "), txt("STRING2", read("Ngày"))))),
        ("Đồng hồ", receive("Lật"),
         say(block("operator_join", txt("STRING1", "Ngày "), txt("STRING2", read("Ngày")))), wait(.15)),
    ],
})

# 5B: dựng từ phiếu bằng Scratch Blocks, không đọc script tệp hoàn chỉnh.
def length_list(n):
    return block("data_lengthoflist", field("LIST", n, f'id="l_{n}" variabletype="list"'))

def has_list(n, item):
    return block("data_listcontainsitem", txt("ITEM", item), field("LIST", n, f'id="l_{n}" variabletype="list"'))

def delete_item(n, i):
    return block("data_deleteoflist", val("INDEX", i), field("LIST", n, f'id="l_{n}" variabletype="list"'))

def any_of(a,b):
    return block("operator_or", val("OPERAND1", a), val("OPERAND2", b))

recipes.update({
    "S415": [
        ("Bảng dây", flag, wear("Một"), send("Kiểm")),
        ("Bảng dây", click, block("looks_nextcostume"), send("Kiểm")),
        ("Đèn", receive("Kiểm"),
          choose(cond("equals", other_costume("Bảng dây"), 3),
                 [wear("Hai"), say("SÁNG ✓")], [wear("Một"), say("TẮT")])),
    ],
    "S378": [
        ("Bạn nhỏ", flag, setv("Tầng", 1), setv("Mật", "")),
        ("Cửa mặt trời", click, setv("Chữ", "A"), send("Kiểm")),
        ("Cửa trăng", click, setv("Chữ", "B"), send("Kiểm")),
        ("Ổ khóa", receive("Kiểm"),
          choose(cond("lt", read("Tầng"), 4),
                 [choose(cond("equals", read("Chữ"), list_item("Mẫu", read("Tầng"))),
                         [setv("Mật", label_join(read("Mật"), read("Chữ"))), add("Tầng", 1)],
                         [setv("Mật", ""), setv("Tầng", 1)])])),
    ],
    "S495": [
        ("Cú", flag, setv("Giữ", ""), setv("Kế", ""), setv("Lời", "Trống"), clear_list("Dãy"), clear_list("Nhật")),
        ("Bạn A", click, setv("Xin", "A"), send("Xin")),
        ("Bạn B", click, setv("Xin", "B"), send("Xin")),
        ("Bạn C", click, setv("Xin", "C"), send("Xin")),
        ("Cú", receive("Xin"),
          choose(equals("Giữ", ""),
                 [setv("Giữ", read("Xin")), append_list("Nhật", label_join("Giao ", read("Giữ"))), setv("Lời", "Đã giao")],
                 [choose(any_of(equals("Xin", read("Giữ")), has_list("Dãy", read("Xin"))),
                         [setv("Lời", "Đã đăng ký")],
                         [append_list("Dãy", read("Xin")), setv("Lời", "Chờ")])]),
          send("Cập nhật")),
        ("Trả", click,
          choose(no(equals("Giữ", "")),
                 [append_list("Nhật", label_join("Trả ",read("Giữ"))),
                  choose(cond("gt", length_list("Dãy"), 0),
                         [setv("Giữ", list_item("Dãy", 1)), delete_item("Dãy", 1),
                          append_list("Nhật", label_join("Giao ",read("Giữ"))), setv("Lời", "Đã giao")],
                         [setv("Giữ", ""), setv("Lời", "Trống")]),
                  send("Cập nhật")])),
        ("Cú", receive("Cập nhật"), choose(cond("gt", length_list("Dãy"), 0),
                  [setv("Kế", list_item("Dãy", 1))], [setv("Kế", "")])),
    ],
})
