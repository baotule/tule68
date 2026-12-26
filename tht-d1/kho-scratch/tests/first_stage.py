"""Đợt 1b. Gửi chuột và chạm qua Chromium, chỉ đọc trạng thái trò chơi."""

import json
import os
import traceback

from student_blocks import assemble


def check_first(page, folder, out, load, start, hit, status, canvas, wanted):
    student = bool(os.getenv("STUDENT"))
    codes = ["S001", "S051", "S201"] if student else [f"S{i:03}" for i in range(1, 452, 50)]
    page.evaluate("""()=>{
        window.said=[];
        vm.runtime.on('SAY',(t,k,s)=>{if(s)window.said.push(s)});
        window.numberOf = k=>Number(vm.runtime.targets[0].variables['v_'+k].value);
        window.elapsed = ()=>vm.runtime.ioDevices.clock.projectTimer();
    }""")

    def wait(test, t=10000):
        page.wait_for_function("()=>(" + test + ")", timeout=t, polling=20)

    def has(message):
        wait(f"said.includes('{message}')")

    def num(k):
        return float(status()[1][k])

    def actor(i):
        return status()[0][i]

    def point(x, y):
        page.mouse.move(
            canvas["x"] + (x + 240) * canvas["width"] / 480,
            canvas["y"] + (180 - y) * canvas["height"] / 360,
        )

    def snap(tag):
        # Lấy số giây trước khi Chromium mã hóa ảnh. Giữ phép so sánh đầy đủ khi bấm cờ lại.
        if code == "S351" and tag in ("start", "reset"):
            wait("vm.runtime.targets.length===8 && vm.runtime.targets[1].x>130")
            assert page.evaluate("elapsed() < 1 && numberOf('Còn lại')===20")
        states[tag] = status()
        if code == "S351" and tag in ("start", "reset"):
            assert int(states[tag][1]["Còn lại"]) == 20
            assert [item[1:3] for item in states[tag][0][5:]] == [[-130, -70], [0, -70], [130, -70]]
        page.screenshot(path=out / f"{code}-{tag}.jpg", clip=canvas, quality=92)

    def play():
        load(folder / (code + ("-1-canh-mau.sb3" if student else "-2-hoan-chinh.sb3")))
        if student:
            assemble(page, code)
            page.screenshot(path=out / f"{code}-blocks.jpg", quality=90)
        start()
        if code == "S301":
            point(0, -100)
            page.wait_for_timeout(130)
        snap("start")
        if code == "S001":
            hit(162, 96)
            has("Hãy đi ngang trước!")
            assert actor(1)[1:3] == [-160, -80]
            snap("wrong")
            hit(-160, -95, True)
            wait("vm.runtime.targets[1].x===140")
            assert actor(1)[2] == -80
            snap("mid")
            hit(162, 96)
            has("Đã cập bến!")
            assert actor(1)[1:3] == [140, 80]
            assert page.evaluate("vm.runtime.targets[1].isTouchingObject('Bến')")
        if code == "S051":
            hit(137, 58)
            has("Mình cần nước!")
            assert page.evaluate("vm.runtime.targets[1].size") == 50
            snap("wrong")
            hit(-139, 35, True)
            assert num("Nước") == 1
            snap("mid")
            hit(137, 58)
            has("Mình đã lớn!")
            hit(137, 58, True)
            assert page.evaluate("vm.runtime.targets[1].size") == 150
        if code == "S101":
            start()
            hit(94, 0)
            has("Sớm quá!")
            assert num("Nhịp") == 1
            snap("wrong")
            wait("elapsed()>1.05")
            hit(94, 0, True)
            snap("mid")
            has("Hết một ô nhịp!")
            hit(94, 0)
            assert num("Nhịp") == 2 and status()[2].count("Hết một ô nhịp!") == 1
        if code == "S151":
            hit(-165, -108)
            has("60 độ chưa vuông!")
            assert actor(1)[1:3] == [-80, 80] and num("Góc") == 60
            snap("wrong")
            hit(165, -108, True, 320)
            snap("mid")
            hit(-165, -108)
            has("Đã về vạch!")
            assert num("Góc") == 90 and all(abs(a - b) < 0.01 for a, b in zip(actor(1)[1:3], (-80, 80)))
            assert page.evaluate(
                "vm.runtime.targets[1].direction===90 && vm.runtime.targets[1].isTouchingObject('Vạch')"
            )
        if code == "S201":
            # Đọc hai bong bóng đang hiện. Lịch sử SAY có thể chứa số của lượt trước.
            def check_cart(count, tag):
                wait(f"numberOf('Số quả')==={count} && numberOf('Tiền')==={3 * count}")
                bubbles = page.evaluate("""()=>Object.fromEntries(vm.runtime.targets.slice(1)
                    .map(t=>[t.getName(), t.getCustomState('Scratch.looks')?.text || '']))""")
                assert bubbles["Giỏ"] == f"{count} quả", bubbles
                assert bubbles["Cam"] == f"{3 * count} nghìn đồng", bubbles
                print(code, tag, count, 3 * count, bubbles, flush=True)
                snap(tag)

            hit(136, -12)
            has("Giỏ trống rồi!")
            assert num("Số quả") == num("Tiền") == 0
            snap("wrong")
            for i in range(1, 5):
                hit(-136, -12, i % 2 == 1)
                assert num("Số quả") == i and num("Tiền") == 3 * i and num("Giá") == 3
            snap("mid")
            for i in range(3, -1, -1):
                hit(136, -12)
                assert num("Số quả") == i and num("Tiền") == 3 * i
            for delay in (100, 50):
                for i in range(8):
                    hit(-136, -12, i % 2 == 1, delay)
                check_cart(8, f"eight-{delay}")
                for i in range(10):
                    hit(136, -12, i % 2 == 1, delay)
                check_cart(0, f"empty-{delay}")
                page.wait_for_timeout(750)
                check_cart(0, f"settled-{delay}")
            for _ in range(4):
                hit(-136, -12, True)
            has("12 nghìn đồng")
            assert num("Tiền") == 12
        if code == "S251":
            point(-78, 0)
            page.mouse.down()
            for y, deg, word, tag in [
                (50, 40, "Nóng!", "mid"),
                (0, 30, "Mát!", "edge"),
                (-50, 20, "Mát!", "wrong"),
                (5, 31, "Nóng!", "rise"),
            ]:
                point(-78, y)
                wait(f"numberOf('Độ C')==={deg} && said.at(-1)==='{word}'")
                snap(tag)
            page.mouse.up()
            point(-78, -65)
            page.wait_for_timeout(300)
            assert num("Độ C") == 31
        if code == "S301":
            point(-140, -100)
            wait("numberOf('Lượt')===1")
            assert num("Điểm") == 1
            snap("mid")
            wait("numberOf('Lượt')===2")
            has("Lỡ rồi!")
            assert num("Điểm") == 1
            point(140, -100)
            snap("wrong")
            has("Bạn hứng được 2 sao!")
            end = actor(1)[1]
            point(-140, -100)
            page.wait_for_timeout(400)
            assert (
                num("Lượt") == 3
                and num("Điểm") == 2
                and actor(1)[1] == end
                and status()[2].count("Trúng!") == 2
            )
        if code == "S351":
            wait("vm.runtime.targets.length===8")
            hit(-130, -70, True)
            hit(0, -70)
            assert num("Điểm") == 2
            wait("elapsed()>20.05", 23000)
            hit(130, -70)
            has("Hết giờ!")
            assert num("Điểm") == 2 and num("Tầng") == 1 and actor(0)[3] == actor(4)[3] == 0
            assert len(status()[0]) == 5
            snap("wrong")
            start()
            wait("vm.runtime.targets.length===8")
            for x in [-130, 0, 130]:
                hit(x, -70, True, 180)
            wait("numberOf('Tầng')===2 && vm.runtime.targets.length===8")
            assert actor(0)[3] == actor(4)[3] == 1
            snap("mid")
            hit(-130, 70)
            hit(0, 70, True)
            assert num("Điểm") == 5
            wait("elapsed()>20.05", 23000)
            hit(130, 70)
            has("Hết giờ!")
            assert num("Điểm") == 5 and num("Còn lại") == 0 and len(status()[0]) == 5
            snap("late")
            start()
            wait("vm.runtime.targets.length===8")
            for x in [-130, 0, 130]:
                hit(x, -70, True, 180)
            wait("numberOf('Tầng')===2 && vm.runtime.targets.length===8")
            hit(-130, 70)
            hit(0, 70, True)
            assert num("Điểm") == 5
            wait("elapsed()>=19.15", 22500)
            mark = page.evaluate("elapsed()")
            hit(130, 70, False, 30)
            has("Đủ sáu viên!")
            print(code, "giây bấm viên cuối", mark, flush=True)
            wait("elapsed()>20.25")
            hit(130, 70)
            assert num("Điểm") == 6 and len(status()[0]) == 5 and "Hết giờ!" not in status()[2]
        if code == "S401":
            hit(155, -30)
            assert num("Giờ") == 6
            snap("wrong")
            for h in range(7, 19):
                hit(*actor(1)[1:3], h % 2 == 0, 185)
                assert num("Giờ") == h and actor(0)[3] == (0 if h < 12 else 1 if h < 15 else 2)
                if h in (12, 15):
                    snap("mid" if h == 12 else "afternoon")
            final = status()
            hit(170, -30)
            assert status() == final and num("Giờ") == 18
        if code == "S451":
            hit(-46, 126)
            hit(-148, 13, True)
            has("Không có kiện!")
            assert num("Số kiện nặng") == num("Số kiện nhẹ") == num("Tổng kg") == 0
            snap("wrong")
            start()
            hit(-148, 13)
            hit(-46, 126, True)
            wait("numberOf('Kg')===5")
            wait("vm.runtime.targets[3].x>120 && numberOf('Kg')===5")
            assert num("Số kiện nhẹ") == num("Số kiện nặng") == 1
            has("Đã kiểm tra xong!")
            assert num("Số kiện nặng") == 3 and num("Số kiện nhẹ") == 2 and num("Tổng kg") == 24
            hit(-148, 13, True)
            wait("numberOf('Kg')===5 && numberOf('Tổng kg')===2")
            snap("mid")
            wait("said.filter(s=>s==='Đã kiểm tra xong!').length===2")
            assert num("Tổng kg") == 24 and num("Số kiện nặng") == 3
        page.wait_for_timeout(200)
        snap("end")
        start()
        if code == "S301":
            point(0, -100)
            page.wait_for_timeout(130)
        snap("reset")
        first, reset = states["start"], states["reset"]
        assert first[:2] == reset[:2], (first, reset)
        if code == "S151":
            import fitz

            def ink(tag):
                pic = fitz.Pixmap(str(out / f"{code}-{tag}.jpg"))
                return sum(b - r > 70 for r, g, b in (pic.pixel(320, y) for y in range(120, 240)))

            assert ink("end") > 100 and ink("reset") < 10
        print(code, "PASS", states["end"][1], states["end"][2][-1:], flush=True)

    failed = []
    for code in codes:
        if wanted and code not in wanted:
            continue
        states = {}
        try:
            play()
        except Exception:
            traceback.print_exc()
            snap("failed")
            print(code, "FAIL", status(), flush=True)
            failed.append(code)
        (out / f"{code}.json").write_text(json.dumps(states, ensure_ascii=False, indent=2) + "\n")
    assert not failed, failed
