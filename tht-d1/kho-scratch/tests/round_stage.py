"""Kiểm thao tác thật trên sân khấu Scratch GUI trong Chromium."""

import json, os


def verify_map(out):
    """S404 có thể cho đúng số mét ngay cả khi Scratch không vẽ đoạn đo."""
    import fitz

    # Hai đoạn nằm trên hàng 178 của sân khấu 480 × 360. Bỏ qua ba đầu mút.
    for label, selected in (("start", None), ("other", 0), ("end", 1)):
        image = fitz.Pixmap(str(out / f"S404-{label}.jpg"))
        for side, (left, right) in enumerate(((104, 196), (224, 376))):
            hits = 0
            for x in range(left, right):
                r, g, b = image.pixel(x * image.width // 480, 178 * image.height // 360)
                red = r - g > 55 and r - b > 35
                blue = b - r > 20 and g < 162
                hits += red if side == selected else blue
            assert hits >= (right - left) * 0.9, ("S404", label, side, hits)


def check_round(page, folder, out, load, start, hit, status, canvas, wanted):
    cases = json.loads((folder / "round.json").read_text())
    page.evaluate("""()=>{window.said=[];vm.runtime.on('SAY',(t,k,s)=>{if(s)window.said.push(s)})}""")
    failures = []
    for case in cases:
        code = case["id"]
        if wanted and code not in wanted:
            continue
        if os.getenv("STUDENT") and code not in ("S202", "S260", "S404"):
            continue
        if os.getenv("STUDENT"):
            from student_blocks import assemble

            load(folder / (code + "-1-canh-mau.sb3"))
            assemble(page, code)
            page.screenshot(path=out / (code + "-blocks.jpg"), quality=85)
        else:
            load(folder / (code + "-2-hoan-chinh.sb3"))
        mode = case["mode"]

        def snap(label):
            page.screenshot(path=out / (code + "-" + label + ".jpg"), clip=canvas, quality=85)

        def wait_done():
            page.wait_for_function("()=>!vm.runtime.threads.some(t=>!t.updateMonitor)", timeout=17000)

        def pointer(x, y):
            page.mouse.move(
                canvas["x"] + (240 + x) * canvas["width"] / 480,
                canvas["y"] + (180 - y) * canvas["height"] / 360,
            )

        if mode == "cards":
            start()
            if code in ["S353", "S357"]:
                page.wait_for_timeout(1900)
            startCards = status()[0]
            _, x, y, _ = startCards[case["target"]]
            _, x2, y2, _ = startCards[case["target"] + 1]
            hit(x, y, False, 45)
            hit(x2, y2, False, 45)
            hit(x2, y2, False, 45)
            wait_done()
            rapid = status()
            (out / (code + "-rapid.json")).write_text(json.dumps(rapid, ensure_ascii=False))
        start()
        initial = status()
        if mode == "sensor":
            pointer(-120, -80)
            wait_done()
        elif mode == "cards":
            if code in ["S353", "S357"]:
                page.wait_for_timeout(1900)
            _, wx, wy, _ = initial[0][case["target"]]
            hit(wx, wy, False, 160)
            wait_done()
        elif case.get("wrong") is not None:
            _, wx, wy, _ = initial[0][case["wrong"] + 1]
            hit(wx, wy, False, 160)
            wait_done()
        else:
            hit(201, 140, False, 180)
        wrong = status()
        snap("other")
        start()
        reset = status()
        if mode != "sensor":
            snap("start")
        if mode == "sensor":
            pointer(100, 60)
            page.mouse.down()
            snap("start")
            page.wait_for_timeout(1630)
        else:
            if code in ["S353", "S357"]:
                page.wait_for_timeout(1900)
            _, x, y, _ = reset[0][1 + case["target"]]
            hit(x, y, True, 80)
        snap("mid")
        for actor in case.get("actions", [])[1:]:
            wait_done()
            _, x, y, _ = status()[0][1 + actor]
            hit(x, y, True, 160)
        for _ in range(case.get("taps", 1) - 1):
            _, x, y, _ = status()[0][1 + case["target"]]
            hit(x, y, True, 170)
        try:
            wait_done()
        except Exception as error:
            raise RuntimeError(code) from error
        if mode == "sensor":
            page.mouse.up()
        page.wait_for_timeout(100)
        result = status()
        snap("end")
        if code == "S404":
            verify_map(out)
        if case.get("actions"):
            # Sau khi có kết quả, chạm lại vật vừa dùng hai lần.
            _, x, y, _ = result[0][1 + case["actions"][-1]]
            hit(x, y, False, 45)
            hit(x, y, True, 100)
            wait_done()
            repeat = status()
            assert repeat[:2] == result[:2], (code, "tính trùng", repeat)
            (out / (code + "-repeat.json")).write_text(json.dumps(repeat, ensure_ascii=False))
        (out / (code + ".json")).write_text(json.dumps([initial, wrong, reset, result], ensure_ascii=False))
        try:
            verify_round(case, [initial, wrong, reset, result])
            if mode == "cards" and not case.get("lock"):
                verify_round(case, [initial, wrong, reset, rapid])
            verify_input(case, [initial, wrong, reset, result], rapid if mode == "cards" else None)
        except AssertionError as err:
            failures.append(code)
            print("FAIL", code, err, flush=True)
        print(code, mode, result[0][1], result[1], result[2][-1:], flush=True)

    assert not failures, failures


def verify_round(case, states):
    """So các trạng thái nhìn thấy với kết quả của bài, độc lập với bộ chạy VM."""
    initial, wrong, reset, result = states
    code = case["id"]
    assert initial[:2] == reset[:2], (code, "đặt lại", initial, reset)
    if case["mode"] == "click":
        assert initial[:2] == wrong[:2], (code, "bấm nền", wrong)
    actors, variables, speech = result
    values = dict(
        variables,
        x=actors[1][1],
        y=actors[1][2],
        wear=actors[1][3] + 1,
        back=actors[0][3] + 1,
        otherY=actors[2][2],
    )
    for key, expected in case["tests"].items():
        if key == "say":
            assert str(expected).replace("_", " ") in map(str, speech), (code, speech)
        elif key in values and str(values[key]) != str(expected):
            assert abs(float(values[key]) - float(expected)) < 0.1, (code, key, values[key], expected)


# Kỳ vọng riêng cho thẻ bên trái hoặc điểm (-120, -80) khi thả chuột.
# Với bài chỉ có một nút, verify_round so trạng thái sau cú bấm sai với lúc đầu.
alternatives = {
    "S004": ("y", 80),
    "S010": ("x", -105),
    "S057": ("say", "Xuống biển"),
    "S106": ("say", "Gõ"),
    "S109": ("Nốt", 40),
    "S202": ("Mỗi", 5),
    "S203": ("Giây", 120),
    "S204": ("Dư", 1),
    "S205": ("Tổng", 10),
    "S206": ("Bội", 10),
    "S208": ("Ước", 2),
    "S209": ("Tổng", 6),
    "S254": ("say", "Tây"),
    "S255": ("Nhịp", 0),
    "S256": ("Cổng", 0),
    "S257": ("say", "Ngoài"),
    "S258": ("Màu", -40),
    "S260": ("Khóa", 1),
    "S302": ("Điểm", 0),
    "S303": ("say", "Thử lại"),
    "S304": ("Điểm", 0),
    "S306": ("Lệch", 220),
    "S307": ("Điểm", 0),
    "S308": ("Điểm", 0),
    "S309": ("Điểm", 0),
    "S310": ("Điểm", 1),
    "S353": ("say", "Đếm lại nhé!"),
    "S354": ("Điểm", 0),
    "S355": ("Điểm", 0),
    "S356": ("Nhịp", 0),
    "S357": ("say", "Thử cộng 1, 2 và 3!"),
    "S358": ("y", 0),
    "S359": ("Trạm", 0),
    "S360": ("Sáng", 0),
    "S404": ("Mét", 40),
    "S405": ("Vị", 1),
    "S407": ("Diện tích", 16),
    "S455": ("say", 16),
}


def verify_input(case, states, rapid=None):
    code = case["id"]
    initial, wrong, reset, result = states
    if case["mode"] != "click":
        field, expected = alternatives[code]
        actors, values, speech = wrong
        if field == "say":
            assert str(expected) in map(str, speech), (code, speech)
        else:
            actual = dict(values, x=actors[1][1], y=actors[1][2])[field]
            assert float(actual) == expected, (code, field, actual, expected)
    if case["mode"] == "cards":
        target = wrong if case.get("lock") else result
        assert rapid[0] == target[0], (code, "dáng hoặc vị trí sau khi bấm liên tiếp")
        for k, v in target[1].items():
            if k != "Thời gian":
                assert str(rapid[1][k]) == str(v), (code, k, rapid[1], target[1])
    if code == "S260":
        assert [r[3] for r in wrong[0]] == [0, 0, 0, 0, 1, 0]
        assert "Mở" not in wrong[2] and "Mở" not in rapid[2]
        assert [r[3] for r in result[0]] == [1, 1, 0, 0, 1, 1]
    if code == "S202":
        assert (wrong[0][1][3], result[0][1][3]) == (1, 2)
    if code == "S404":
        assert (wrong[0][1][3], result[0][1][3]) == (0, 2)
    if code == "S408":
        assert [r[1] < 0 for r in result[0][2:]] == [True, False, True]
    if code == "S452":
        assert [r[2] for r in result[0][3:]] == [5, 5]
    if code == "S453":
        assert [r[1] for r in result[0][1:]] == [176, 22, 176, 22]
    if code == "S454":
        assert [r[2] for r in result[0][3:]] == [-87, 122, -87]
    if code == "S456":
        assert [r[2] for r in result[0][3:]] == [-104] * 3
    if code == "S457":
        assert all(result[0][i][1] == 145 for i in (1, 2, 4))
    if code == "S458":
        assert result[0][4][3] == 2
    if code == "S459":
        assert [r[2:] for r in result[0][3:]] == [[-113, 1], [-77, 1], [-77, 1]]
