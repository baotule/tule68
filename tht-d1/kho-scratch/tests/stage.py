"""Playwright trên Scratch GUI. Dùng sự kiện trình duyệt, tránh gọi trực tiếp kịch bản nhân vật."""

from playwright.sync_api import sync_playwright
from pathlib import Path
from urllib.parse import urlsplit
import os, sys, json, shutil, tempfile, subprocess
from student_blocks import assemble, recipes

base = Path(os.environ["SCRATCH_GUI"]).resolve()
out = Path(os.environ["STAGE_DIR"]).resolve()
out.mkdir(exist_ok=True, parents=True)
tmp = tempfile.TemporaryDirectory()
subprocess.run(["node", "tests/stage_files.cjs", tmp.name], check=True)

html = """<!doctype html><html><head><meta charset="utf-8"><style>html,body,#app{height:100%;margin:0}</style></head><body><div id="app"></div>
<script src="/react.js"></script><script src="/react-dom.js"></script>
<script>window.react=React;window['react-dom']=ReactDOM;</script>
<script src="/scratch-gui.js"></script>
<script>ReactDOM.render(React.createElement(GUI.AppStateHOC(GUI.default),{canSave:false,canCreateNew:false,isScratchDesktop:false,showComingSoon:false}),document.getElementById("app"));</script></body></html>"""


player_only = (os.getenv("ROUND_ONE") or os.getenv("ROUND_1B")) and not os.getenv("STUDENT")
if player_only:
    html=html.replace("canSave:false","isPlayerOnly:true,canSave:false")

def serve(route):
    path = urlsplit(route.request.url).path[1:]
    if urlsplit(route.request.url).hostname != "localhost":
        return route.abort()
    if not path:
        return route.fulfill(body=html, content_type="text/html")
    f = base / "package/dist" / path
    if path in ["react.js", "react-dom.js"]:
        pkg = path[:-3]
        f = base / f"node_modules/{pkg}/umd/{pkg}.production.min.js"
    if (
        f.resolve().is_relative_to(base / "package/dist") or path in ["react.js", "react-dom.js"]
    ) and f.is_file():
        route.fulfill(path=f)
    else:
        route.abort()


pw = sync_playwright().start()
browser = pw.chromium.launch(
    executable_path=shutil.which("chromium"),
    args=[
        "--enable-unsafe-swiftshader",
        "--use-angle=swiftshader",
        "--autoplay-policy=no-user-gesture-required",
    ],
)
viewport = {"width": 840, "height": 660} if os.getenv("ROUND_1B") and player_only else {"width": 1410, "height": 920}
page = browser.new_page(viewport=viewport, has_touch=True)
page.on("pageerror", lambda e: print("error", str(e)[:250]))
page.on("console", lambda m: print(m.type, m.text[:360]) if m.type in ("log", "error") else None)
page.route("**/*", serve)
page.goto("http://localhost/")
page.wait_for_timeout(3800)


page.evaluate("""()=>{const root=document.querySelector('#app')._reactRootContainer._internalRoot.current;
function walk(t){if(!t||window.vm)return;let x=t.memoizedProps;
 if(x?.vm?.runtime)window.vm=x.vm;

 walk(t.child);walk(t.sibling)}walk(root)}""")
assert page.evaluate("!!window.vm")
if not player_only:
    assert page.evaluate("typeof Blockly.getMainWorkspace === 'function'")


def load(file):
    import base64

    data = base64.b64encode(Path(file).read_bytes()).decode()
    page.evaluate(
        """async data=>{await vm.loadProject(Uint8Array.from(atob(data),c=>c.charCodeAt(0)).buffer); vm.emitWorkspaceUpdate();vm.runtime.requestRedraw()}""",
        data,
    )
    page.wait_for_timeout(300 if os.getenv("ROUND_ONE") else 1050)


canvas = page.locator("canvas").first.bounding_box()


def capture(name):
    page.screenshot(path=out / (code + "-" + name + ".jpg"), quality=84)


def status():
    return page.evaluate(
        """()=>[vm.runtime.targets.map(t=>[t.getName(),t.x,t.y,t.currentCostume]),Object.fromEntries(Object.values(vm.runtime.getTargetForStage().variables).filter(v=>v.type==='').map(v=>[v.name,v.value])),window.said]"""
    )


def start():
    page.evaluate("window.said=[]")
    page.locator("img[class*=green-flag]").first.click()
    page.wait_for_timeout(240)


def hit(x, y, tap=False, n=120):
    bb = canvas
    (page.touchscreen.tap if tap else page.mouse.click)(
        bb["x"] + bb["width"] * (240 + x) / 480, bb["y"] + bb["height"] * (180 - y) / 360
    )
    page.wait_for_timeout(n)


def until(expr, t=18000):
    page.wait_for_function("()=>(" + expr + ")", timeout=t, polling=18)


def said(s):
    until('window.said.includes("' + s + '")')


def pos(name):
    return page.evaluate(
        "name=>{const t=vm.runtime.targets.find(t=>t.getName()===name);return [t.x,t.y]}", name
    )


def inspect(code):
    if code == "S152":
        load(tmp.name + "/S152-1-canh-mau.sb3")
        print("S152 starter Pen", page.evaluate("vm.extensionManager.isExtensionLoaded('pen')"))
        capture("starter")
    load(tmp.name + "/" + code + ("-1-canh-mau" if code in recipes else "-2-hoan-chinh") + ".sb3")
    page.evaluate(
        "window.said=[];if(!window.heard)vm.runtime.on('SAY',(t,k,s)=>{if(s)window.said.push(s)});window.heard=true"
    )
    if code in recipes:
        capture("starter")
        assemble(page, code)
        capture("blocks")
    start()
    print(code, "START", status())
    capture("flag")
    if code == "S002":
        hit(126, 85)
        assert pos("Bạn nhỏ") == [-176, -98]
        hit(-176, -98, True, 700)
        capture("half")
        start()
        assert pos("Bạn nhỏ") == [-176, -98]
        hit(-176, -98)
        said("Mình lên tới cờ rồi!")
        assert pos("Bạn nhỏ") == [100, 58]
        assert page.evaluate("vm.runtime.targets[1].isTouchingObject('Cờ đỉnh')")
        print("touching flag", True)
    if code == "S059":
        hit(158, -45)
        assert pos("Chim sẻ") == [-165, 2]
        hit(-127, -24, True, 520)
        start()
        assert pos("Lá thư") == [-127, -24]
        hit(-127, -24, False, 600)
        hit(*pos("Lá thư"), True, 120)
        capture("half")
        said("Hẹn mai nhé!")
        assert pos("Lá thư") == [113, -22] and status()[0][0][-1] == 1
    if code == "S102":
        hit(-92, -24, True)
        said("Mình nghe đủ rồi!")
        assert pos("Nốt nhạc") == [90, 50]
    if code == "S152":
        print("pen", page.evaluate("vm.extensionManager.isExtensionLoaded('pen')"))
        hit(-96, 65)
        said("Tìm thấy ngọc rồi!")
        assert round(status()[0][1][1]) == 84 and round(status()[0][1][2]) == -95
    if code == "S207":
        hit(120, -96)
        said("Thẻ trống! Chọn thẻ có số nhé.")
        hit(0, -96, True)
        said("Số lớn là 12")
        hit(-120, -96)
        said("Số lớn là 9")
    if code == "S253":
        hit(-95, -30, True)
        said("Đọc được rồi!")
        hit(-95, -30)
        said("Mình ngủ đây!")
        assert status()[0][0][3] == 1
        hit(-95, -30, True, 210)
        assert status()[0][0][3] == 0
    if code == "S352":
        hit(156, 48, True, 60)
        assert int(status()[1]["Điểm"]) == 0
        for i in range(3):
            hit(0, -45, False, 12)
            hit(156, 48, False, 12)
        print("rapid", status())
        said("Tìm cửa trăng nào!")
        assert int(status()[1]["Điểm"]) == 1
        capture("one")
        for i in range(4):
            hit(156, 48, i % 2, 40)
        said("Đủ hai điểm rồi!")
        assert int(status()[1]["Điểm"]) == 2
    if code == "S410":
        hit(125, -132)
        said("Chọn quãng đường lớn hơn 0 nhé!")
        hit(-125, -132, True)
        hit(0, -132, False, 90)
        assert int(status()[1]["Km"]) == 3
        said("Nghỉ 5 phút")
        hit(0, -132, True)
        capture("break")
        said("Đến trường sau 20 phút!")
        assert int(status()[1]["Km"]) == 3
        hit(0, -132)
        hit(-125, -132, True)
        said("Đến trường sau 45 phút!")
        assert int(status()[1]["Km"]) == 8
    if code == "S460":
        hit(-92, -18, True)
        said("3 vé mới, 1 vé trùng")
    if code == "S305":
        start()
        hit(0, -134, True, 90)
        assert pos("Thỏ") == [-165, 39]
        said("Rùa thắng! Thử lại nhé!")
        capture("loss")
        start()
        said("Chạy!")
        for i in range(10):
            hit(0, -134, True, 110)
        said("Thỏ thắng!")
        capture("win")
        start()
        said("Chạy!")
        for i in range(6):
            hit(0, -134, False, 195)
            until(
                f"vm.runtime.targets[1].x+Number(vm.runtime.targets[0].variables['v_Bước'].value)>={-165+45*(i+1)}",
                1100,
            )
        print("before tie", status())
        until("vm.runtime.targets[2].x >= 135")

        hit(0, -134, False, 620)
        print("finish", status())
        said("Hòa nhau!")
        finish = status()
        hit(0, -134, True, 420)
        assert status() == finish and finish[2].count("Hòa nhau!") == 1
        assert [finish[0][1][1], finish[0][2][1]] == [150, 150]
        assert int(finish[1]["Đang đua"]) == 0
        assert not any("thắng" in message for message in finish[2])
    page.wait_for_timeout(220)
    capture("end")
    print(code, "END", status())


try:
    if os.getenv("ROUND_1B"):
        from first_stage import check_first
        check_first(page, Path(tmp.name), out, load, start, hit, status, canvas, sys.argv[1:])
        sys.exit(0)
    if os.getenv("ROUND_ONE"):
        from round_stage import check_round
        check_round(page, Path(tmp.name), out, load, start, hit, status, canvas, sys.argv[1:])
        sys.exit(0)
    for code in sys.argv[1:] or "S002 S059 S102 S152 S207 S253 S305 S352 S410 S460".split():
        try:
            inspect(code)
        except Exception:
            capture("failed")
            print(code, "FAIL", status())
            raise
finally:
    browser.close()
    pw.stop()
    tmp.cleanup()
