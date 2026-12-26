"""Sân khấu Đợt 2 trên Scratch GUI. Không đổi phép thử của 10 bài mẫu."""

from pathlib import Path
from urllib.parse import urlsplit
import os, sys, shutil, tempfile, subprocess, json, zipfile
from playwright.sync_api import sync_playwright
from student_blocks import assemble, recipes

base = Path(os.environ["SCRATCH_GUI"]).resolve()
out = Path(os.environ["STAGE_DIR"]).resolve()
out.mkdir(exist_ok=True, parents=True)
chrome = os.environ.get(
    "CHROMIUM",
    "/Users/lebaotu/Library/Caches/ms-playwright/chromium-1260/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing",
)
tmp = tempfile.TemporaryDirectory()
env = os.environ.copy()
env["DOT2"] = "1"
env["IDS"] = env.get(
    "IDS",
    "S011,S017,S024,S033,S043,S061,S067,S074,S083,S093,S111,S117,S124,S133,S143,S161,S168,S174,S183,S193,S211,S218,S224,S233,S243,S261,S268,S274,S283,S293,S311,S321,S328,S337,S343,S361,S371,S379,S387,S393,S411,S418,S425,S433,S443,S461,S471,S481,S490,S497,S012,S018,S025,S034,S044,S062,S068,S075,S084,S094,S112,S118,S125,S134,S144,S162,S169,S175,S184,S194,S212,S219,S225,S234,S244,S262,S269,S275,S284,S294,S312,S322,S329,S338,S344,S362,S372,S380,S388,S394,S412,S419,S426,S434,S444,S462,S472,S482,S491,S498",
)
subprocess.run(["node", "tests/stage_files.cjs", tmp.name], check=True, env=env)

html = """<!doctype html><html><head><meta charset="utf-8"><style>html,body,#app{height:100%;margin:0}</style></head><body><div id="app"></div>
<script src="/react.js"></script><script src="/react-dom.js"></script>
<script>window.react=React;window['react-dom']=ReactDOM;</script>
<script src="/scratch-gui.js"></script>
<script>ReactDOM.render(React.createElement(GUI.AppStateHOC(GUI.default),{canSave:false,canCreateNew:false,isScratchDesktop:false,showComingSoon:false}),document.getElementById("app"));</script></body></html>"""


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
    if (f.resolve().is_relative_to(base / "package/dist") or path in ["react.js", "react-dom.js"]) and f.is_file():
        route.fulfill(path=f)
    else:
        route.abort()


# Kết quả sau một lần bấm đúng, sau cờ xanh, và sau bản có lỗi cài sẵn.
# taps=2 trên bản lỗi với những bài bỏ chốt Khóa.
CASES = {
    "S011": dict(who="Thỏ", ready="Sân đã sẵn", say="Giơ cờ", x=10, start=-40, bug=dict(x=-10, say="Giơ cờ"), twice=1),
    "S017": dict(
        who="Bóng", ready="Sân chơi sẵn", say="Bắt được", x=100, y=20, start=-80,
        drag=[[-80, 20], [-10, 20], [100, 20]],
        tries=[
            dict(drag=[[-80, 20], [-50, 20], [-20, 20]], say="Dừng non", x=-20, y=20),
            dict(drag=[[-80, 20], [-80, 50], [-80, 90]], say="Chưa vuốt", x=-80, y=20),
        ],
        bug=dict(x=100, say="Dừng non"), twice=1,
    ),
    "S024": dict(
        who="Ếch", ready="Ao đã sẵn", say="Đủ lá", x=80, y=10, start=-100,
        clicks=["Lá sen", "Lá sen", "Lá sen"],
        tries=[
            dict(clicks=["Lá sen"], say="Lá 1", x=-40, y=10),
            dict(clicks=["Ếch"], say="Hãy chạm lá", x=-100, y=10),
        ],
        bug=dict(x=-100, say="Quá xa"), twice=1,
    ),
    "S033": dict(
        who="Bóng", ready="Sân chơi sẵn", say="Cao 60", x=-20, y=0, start=-20,
        drag=[[-20, 0], [-20, 30], [-20, 60]],
        tries=[
            dict(drag=[[-20, 0], [-20, 20], [-20, 40]], say="Cao 40", x=-20, y=0),
            dict(drag=[[-20, 0], [-20, 5], [-20, 10]], say="Chưa kéo", x=-20, y=0),
        ],
        bug=dict(x=-20, y=0, say="Cao 40"), twice=1,
    ),
    "S043": dict(
        who="Thỏ", ready="Sân đã sẵn", say="Ngắn 3", x=90, y=0, start=0,
        drag=[[170, 20], [120, 20], [90, 20]],
        tries=[
            dict(drag=[[170, 20], [100, 20], [40, 20]], say="Ngắn 2", x=40, y=0),
            dict(drag=[[170, 20], [80, 20], [10, 20]], say="Đặt lại", x=0, y=0),
        ],
        bug=dict(x=0, say="Chưa có đường"), twice=1,
    ),
    "S061": dict(
        who="Mầm cây", ready="Chờ giọt", say="Hoa hé", wear=1,
        clicks=["Giọt nước", "Giọt nước"],
        tries=[
            dict(clicks=["Giọt nước"], say="Chưa đủ", wear=0),
            dict(clicks=["Mầm cây"], say="Chưa phải giọt", wear=0),
        ],
        bug=dict(wear=0, say="Hoa hé"), twice=1,
    ),
    "S067": dict(who="Đèn", ready="Đêm chưa tắt", say="Chúc ngủ ngon", back=1, var=("Lời", 1), bug=dict(var=("Lời", 2), say="Chúc ngủ ngon"), twice=2),
    "S074": dict(
        who="Chim sẻ", ready="Kéo chân trời", say="Xa nhỏ hơn", x=-50, y=100, start=-50,
        drag=[[0, -10], [0, 20], [0, 60]],
        tries=[
            dict(drag=[[0, -10], [0, 50], [0, 100]], say="Ngang hàng", x=-50, y=100),
            dict(drag=[[0, -10], [0, 80], [0, 160]], say="Quá cao", x=-50, y=40),
        ],
        bug=dict(x=-50, y=100, say="Ngang hàng"), twice=1,
    ),
    "S083": dict(who="Đèn", ready="Đèn còn tắt", say="Mưa", var=("Chỗ", 1), bug=dict(var=("Chỗ", 2), say="Nắng"), twice=2),
    "S093": dict(who="Mầm cây", ready="Vườn đã sẵn", say="Nụ ngày 3", var=("Nụ", 3), bug=dict(var=("Nụ", 4), say="Nụ ngày 4"), twice=1),
    "S111": dict(
        who="Chuông", ready="Lớp chưa vào", say="Một hồi", x=-70, start=-70, var=("Giờ", 8),
        clicks=["Đồng hồ", "Đồng hồ", "Đồng hồ", "Đồng hồ", "Đồng hồ", "Đồng hồ", "Đồng hồ", "Đồng hồ", "Chuông"],
        tries=[
            dict(clicks=["Chuông"], say="Chưa tới", x=-70, var=("Giờ", 0)),
            dict(clicks=["Đồng hồ", "Đồng hồ", "Đồng hồ", "Đồng hồ", "Đồng hồ", "Đồng hồ", "Đồng hồ", "Chuông"], say="Chưa tới", x=-70, var=("Giờ", 7)),
        ],
        bug=dict(x=-70, say="Chưa tới", var=("Giờ", 8)), twice=1,
    ),
    "S117": dict(who="Nốt nhạc", ready="Nghe câu", say="Nốt ngân", x=-40, start=-40, bug=dict(x=-40, say="Ngắn"), twice=1),
    "S124": dict(
        who="Bạn nhỏ", ready="Chọn nhịp", say="Khép chân", x=-90, start=-90, var=("Phách", 2),
        clicks=["Trống", "Trống", "Bạn nhỏ"],
        tries=[
            dict(clicks=["Trống", "Bạn nhỏ"], say="Ô cụt", x=-90, var=("Phách", 1)),
            dict(clicks=["Bạn nhỏ"], say="Chưa chọn", x=-90, var=("Phách", 0)),
        ],
        bug=dict(x=-90, say="Ô cụt", var=("Phách", 2)), twice=1,
    ),
    "S133": dict(
        who="Sách", ready="Sách đang mở", say="Hót ngược", x=-100, y=-40, start=20, var=("Số", 4),
        drag=[[20, -40], [-20, -40], [-100, -40]],
        tries=[
            dict(drag=[[20, -40], [0, -40], [-40, -40]], say="Sai đuôi", x=-40, y=-40, var=("Số", 0)),
            dict(drag=[[20, -40], [40, -40], [80, -40]], say="Chưa kéo", x=80, y=-40, var=("Số", 0)),
        ],
        bug=dict(x=-100, y=-40, say="Sai đuôi", var=("Số", 0)), twice=1,
    ),
    "S143": dict(
        who="Nốt nhạc", ready="Câu đã nâng", say="Hai nốt đầu", x=-30, start=-30, var=("Số", 2),
        clicks=["Thẻ số", "Thẻ số", "Nốt nhạc"],
        tries=[
            dict(clicks=["Thẻ số", "Nốt nhạc"], say="Lệch", x=-30, var=("Số", 0)),
            dict(clicks=["Nốt nhạc"], say="Chưa chọn", x=-30, var=("Số", 0)),
        ],
        bug=dict(x=-30, say="Lệch", var=("Số", 0)), twice=1,
    ),
    "S161": dict(who="Bút vẽ", ready="Chạm mốc", say="Phía trên", x=0, y=60, start=-80, bug=dict(x=0, y=20, say="Phía trên"), twice=1),
    "S168": dict(who="Bút vẽ", ready="Bấm cạnh", say="Khép ô", x=-60, y=40, start=-60, bug=dict(x=140, y=40, say="Khép ô"), twice=1),
    "S174": dict(
        who="Bút vẽ", ready="Chọn bậc", say="Chạm ngưỡng", x=24, y=40, start=-40,
        clicks=["Cầu thang", "Cầu thang", "Cầu thang", "Cầu thang", "Bút vẽ"],
        tries=[
            dict(clicks=["Cầu thang", "Cầu thang", "Cầu thang", "Bút vẽ"], say="Bậc khác", x=8, y=40),
            dict(clicks=["Bút vẽ"], say="Chưa chọn", x=-40, y=-80),
        ],
        bug=dict(x=24, y=10, say="Hụt"), twice=1,
    ),
    "S183": dict(
        who="Bút vẽ", ready="Kéo tâm", say="Hai thanh", x=50, y=-30, start=0,
        drag=[[0, -80], [30, -80], [60, -80]],
        tries=[
            dict(drag=[[0, -80], [20, -80], [40, -80]], say="Lệch ngang", x=0, y=80),
            dict(drag=[[0, -80], [0, -40], [0, -20]], say="Chưa kéo", x=0, y=0),
        ],
        bug=dict(x=0, y=80, say="Lệch ngang"), twice=1,
    ),
    "S193": dict(
        who="Bút vẽ", ready="Kéo biên", say="Trong tổ", x=18, y=32, start=0,
        drag=[[-130, -30], [-40, -30], [40, -30]],
        tries=[
            dict(drag=[[-130, -30], [-50, -30], [28, -30]], say="Một ô", x=0, y=8),
            dict(drag=[[-130, -30], [-60, -30], [8, -30]], say="Trống", x=0, y=0),
        ],
        bug=dict(x=0, y=8, say="Một ô"), twice=1,
    ),
    "S211": dict(who="Thẻ số", ready="Chạm thẻ", say="Chỗ trống", x=40, start=-80, var=("Kế", 5), bug=dict(x=40, say="Chỗ trống", var=("Kế", 6)), twice=1),
    "S218": dict(
        who="Thẻ số", ready="Kéo thẻ", say="Tổng 12", x=48, y=10, start=-30, var=("Hàng", 12),
        drag=[[-30, 10], [10, 10], [48, 10]],
        tries=[
            dict(drag=[[-30, 10], [0, 10], [24, 10]], say="Tổng 6", x=24, y=10, var=("Hàng", 6)),
            dict(drag=[[-30, 10], [-10, 10], [0, 10]], say="Tổng 0", x=0, y=10, var=("Hàng", 0)),
        ],
        bug=dict(x=48, y=10, say="Tổng 8", var=("Hàng", 8)), twice=1,
    ),
    "S224": dict(
        who="Ếch", ready="Chọn giây", say="Giây 3", x=-100, start=-100, var=("Chạm", 3),
        clicks=["Giọt nước", "Giọt nước", "Giọt nước", "Giọt nước", "Ếch"],
        tries=[
            dict(clicks=["Giọt nước", "Giọt nước", "Ếch"], say="Chưa tới", x=-100, var=("Chạm", 0)),
            dict(clicks=["Ếch"], say="Chưa chọn", x=-100, var=("Chạm", 0)),
        ],
        bug=dict(x=-100, say="Chưa tới", var=("Chạm", 0)), twice=1,
    ),
    "S233": dict(
        who="Thẻ số", ready="Chọn số nhân", say="Lần 4", x=20, start=-40, var=("Giờ", 4),
        clicks=["Bạn nhỏ", "Thẻ số"],
        tries=[
            dict(clicks=["Đồng hồ", "Thẻ số"], say="Lần 2", x=-10, var=("Giờ", 2)),
            dict(clicks=["Thẻ số"], say="Chưa chọn", x=-40, var=("Giờ", 0)),
        ],
        bug=dict(x=5, say="Lần 3", var=("Giờ", 3)), twice=1,
    ),
    "S243": dict(who="Thẻ số", ready="Mở gợi ý", say="Số 14", x=-20, start=-20, var=("Số", 14), bug=dict(x=-20, say="Còn thiếu", var=("Số", 0)), twice=1),
    "S261": dict(d_fix=True),
    "S268": dict(who="Xe nhỏ", ready="Bật đỏ", say="Dừng 2", x=-90, start=-90, var=("Dừng", 2), bug=dict(x=-90, say="Dừng 1", var=("Dừng", 1)), twice=1),
    "S274": dict(
        who="Bạn nhỏ", ready="Dán tem", say="Thiếu 4", x=-60, start=-60, var=("Thiếu", 4),
        clicks=["Tem", "Tem", "Tem", "Bạn nhỏ"],
        tries=[
            dict(clicks=["Tem", "Tem", "Bạn nhỏ"], say="Thiếu 9", x=-60, var=("Thiếu", 9)),
            dict(clicks=["Bạn nhỏ"], say="Chưa dán", x=-60, var=("Thiếu", 0)),
        ],
        bug=dict(x=-60, say="Thiếu 16", var=("Thiếu", 16)), twice=1,
    ),
    "S283": dict(
        who="Mầm cây", ready="Chỉnh độ ẩm", say="Héo 2", x=-20, start=-20, wear=0, var=("Héo", 2),
        clicks=["Giọt nước", "Giọt nước", "Thẻ số", "Thẻ số", "Mầm cây"],
        tries=[
            dict(clicks=["Giọt nước", "Thẻ số", "Mầm cây"], say="Chưa lại", x=-20, wear=0, var=("Héo", 1)),
            dict(clicks=["Mầm cây"], say="Chưa chỉnh", x=-20, wear=0, var=("Héo", 0)),
        ],
        bug=dict(x=-20, say="Chưa lại", wear=2, var=("Héo", 4)), twice=1,
    ),
    "S293": dict(
        who="Đèn", ready="Chọn chế độ", say="Tối và có người", x=-40, start=-40, wear=1, var=("Sáng", 1),
        clicks=["Công tắc", "Đèn"],
        tries=[
            dict(clicks=["Bạn nhỏ", "Đèn"], say="Hai lúc", x=-40, wear=1, var=("Sáng", 2)),
            dict(clicks=["Đèn"], say="Chưa chọn", x=-40, wear=0, var=("Sáng", 0)),
        ],
        bug=dict(x=-40, say="Sai chế độ", wear=0, var=("Sáng", 1)), twice=1,
    ),
    "S311": dict(
        who="Ếch", ready="Chọn lá", say="Tới gần", x=-40, y=70, start=-40,
        clicks=["Lá sen"],
        tries=[dict(clicks=["Cá"], say="Chỉ lá gần", x=-40, y=-30)],
        bug=dict(x=-40, y=-30, say="Chỉ lá gần"), twice=1,
    ),
    "S321": dict(d_fix=True),
    "S328": dict(
        who="Giỏ sao", ready="Đặt giỏ", say="Đỡ được", x=-10, y=-30, start=20, var=("Hụt", 0),
        drag=[[20, -30], [0, -30], [-10, -30]],
        tries=[
            dict(drag=[[20, -30], [0, -30], [20, -30]], say="Hụt 30", x=20, y=-30, var=("Hụt", 30)),
            dict(drag=[[20, -30], [30, -30], [50, -30]], say="Hụt 60", x=50, y=-30, var=("Hụt", 60)),
        ],
        bug=dict(x=-10, y=-30, say="Hụt 30", var=("Hụt", 30)), twice=1,
    ),
    "S337": dict(
        who="Thỏ", ready="Đổi làn", say="Đổi 2", x=0, y=50, start=-80,
        clicks=["Đồng hồ", "Rùa", "Vạch đích", "Thỏ"],
        tries=[
            dict(clicks=["Vạch đích", "Thỏ"], say="Đổi 1", x=-40, y=50),
            dict(clicks=["Thỏ"], say="Chưa chọn", x=-80, y=-50),
        ],
        bug=dict(x=40, y=50, say="Đổi 3"), twice=1,
    ),
    "S343": dict(
        who="Ếch", ready="Chọn lá", say="Về chỗ", x=-30, start=-30, var=("Số", 4),
        clicks=["Đồng hồ", "Ếch"],
        tries=[
            dict(clicks=["Cá", "Ếch"], say="Về chỗ", x=-30, var=("Số", 1)),
            dict(clicks=["Ếch"], say="Chưa chọn", x=-30, var=("Số", 0)),
        ],
        bug=dict(x=-30, say="Lạc", var=("Khớp", 0)), twice=1,
    ),
    "S361": dict(who="Thỏ", ready="Bước đi", say="Hết giờ", x=-60, start=-60, var=("Bậc", 4), bug=dict(x=-60, say="Hết giờ", var=("Bậc", 2)), twice=1),
    "S371": dict(
        who="Ếch", ready="Chọn màu", say="Tầng 4", x=-20, start=-20, var=("Tầng", 4),
        clicks=["Ngọc", "Lá sen", "Ngọc", "Lá sen"],
        tries=[
            dict(clicks=["Ngọc", "Lá sen"], say="Tầng 2", x=-20, var=("Tầng", 2)),
            dict(clicks=["Lá sen"], say="Sai màu", x=-20, var=("Tầng", 0)),
        ],
        bug=dict(x=-20, say="Sai màu", var=("Tầng", 2)), twice=1,
    ),
    "S379": dict(d_fix=True),
    "S387": dict(
        who="Ếch", ready="Chọn nhánh", say="Điểm 4", x=-40, start=-40, var=("Điểm", 4),
        clicks=["Thẻ số", "Ngọc", "Thẻ số", "Thẻ số", "Ếch"],
        tries=[
            dict(clicks=["Thẻ số", "Thẻ số", "Thẻ số", "Thẻ số", "Ếch"], say="Điểm 12", x=-40, var=("Điểm", 12)),
            dict(clicks=["Ếch"], say="Chưa chọn", x=-40, var=("Điểm", 0)),
        ],
        bug=dict(x=-40, say="Điểm 10", var=("Điểm", 10)), twice=1,
    ),
    "S393": dict(
        who="Bạn nhỏ", ready="Chọn tầng", say="Tầng 5", x=80, y=-20, start=-40, wear=1, var=("Số", 2),
        clicks=["Thẻ số", "Thẻ số", "Cầu thang", "Thẻ số", "Thẻ số", "Cầu thang", "Thẻ số", "Bạn nhỏ"],
        tries=[
            dict(clicks=["Thẻ số", "Thẻ số", "Thẻ số", "Thẻ số", "Thẻ số", "Bạn nhỏ"], say="Tầng 5", x=80, y=-20, wear=1, var=("Số", 0)),
            dict(clicks=["Bạn nhỏ"], say="Chưa chọn", x=-40, y=-20, wear=0, var=("Số", 0)),
        ],
        bug=dict(x=-16, y=-20, say="Tầng 1", wear=0), twice=1,
    ),
    "S411": dict(d_fix=True),
    "S418": dict(
        who="Hòm", ready="Bỏ phiếu", say="Niêm", x=0, y=-40, start=0, var=("Số", 2),
        clicks=["Bạn nhỏ", "Bạn nhỏ", "Bạn đồng hành", "Hòm"],
        tries=[
            dict(clicks=["Bạn đồng hành", "Hòm"], say="Thừa", x=0, y=-40, var=("Số", 1)),
            dict(clicks=["Hòm"], say="Chưa đủ", x=0, y=-40, var=("Số", 0)),
        ],
        bug=dict(x=0, y=-40, say="Thừa", var=("Số", 3)), twice=1,
    ),
    "S425": dict(
        who="Bạn nhỏ", ready="Chọn chai", say="Tránh 3", x=-40, start=-40, var=("Tránh", 3),
        clicks=["Bình", "Bình", "Bình", "Bình"],
        tries=[
            dict(clicks=["Bình", "Bình"], say="Tránh 2", x=-40, var=("Tránh", 2)),
            dict(clicks=["Bạn nhỏ"], say="Chưa chọn", x=-40, var=("Tránh", 0)),
        ],
        bug=dict(x=-40, say="Tránh 1", var=("Tránh", 1)), twice=1,
    ),
    "S433": dict(
        who="Bạn nhỏ", ready="Chọn thùng", say="Giấy 2", x=-30, start=-30, var=("Giấy", 2),
        clicks=["Giấy", "Quả", "Bình", "Quả", "Giấy", "Bình", "Bạn nhỏ"],
        tries=[
            dict(clicks=["Giấy", "Quả", "Bạn nhỏ"], say="Giấy 1", x=-30, var=("Giấy", 1)),
            dict(clicks=["Bạn nhỏ"], say="Chưa chọn", x=-30, var=("Giấy", 0)),
        ],
        bug=dict(x=-30, say="Giấy 4", var=("Giấy", 4)), twice=1,
    ),
    "S443": dict(
        who="Mầm cây", ready="Lập lịch", say="Lớn 6", x=-20, start=-20, wear=1, var=("Lớn", 6),
        clicks=["Giọt nước", "Mặt Trời", "Giọt nước", "Mặt Trời", "Mặt Trời", "Giọt nước", "Mặt Trời", "Mầm cây"],
        tries=[
            dict(clicks=["Giọt nước", "Giọt nước", "Giọt nước", "Mầm cây"], say="Lớn 3", x=-20, wear=0, var=("Lớn", 3)),
            dict(clicks=["Mầm cây"], say="Chưa lập", x=-20, wear=0, var=("Lớn", 0)),
        ],
        bug=dict(x=-20, say="Lớn 3", wear=0, var=("Lớn", 3)), twice=1,
    ),
    "S461": dict(d_fix=True),
    "S471": dict(
        who="Cú", ready="Nhập kho", say="Kệ 3", x=-50, start=-50, var=("Kệ", 3),
        clicks=["Sách", "Bạn nhỏ", "Cú"],
        tries=[
            dict(clicks=["Sách", "Sách", "Bạn nhỏ", "Cú"], say="Kệ 2", x=-50, var=("Kệ", 2)),
            dict(clicks=["Bạn nhỏ"], say="Thừa", x=-50, var=("Kệ", 3)),
        ],
        bug=dict(x=-50, say="Kệ 2", var=("Kệ", 2)), twice=1,
    ),
    "S481": dict(
        who="Bạn nhỏ", ready="Tô lịch", say="Giờ 3", x=-40, start=-40, var=("Giờ", 3),
        clicks=["Đồng hồ", "Sách", "Đồng hồ", "Đồng hồ", "Bạn nhỏ"],
        tries=[
            dict(clicks=["Đồng hồ", "Đồng hồ", "Đồng hồ", "Đồng hồ", "Bạn nhỏ"], say="Giờ 1", x=-40, var=("Giờ", 1)),
            dict(clicks=["Bạn nhỏ"], say="Chưa tô", x=-40, var=("Giờ", 0)),
        ],
        bug=dict(x=-40, say="Không gặp", var=("Giờ", 0)), twice=1,
    ),
    "S490": dict(
        who="Xe nhỏ", ready="Đặt chốt", say="Về 2", x=0, start=-80, var=("Đi", 2),
        clicks=["Mốc vàng", "Mốc vàng", "Rô-bốt", "Mốc vàng", "Mốc vàng", "Xe nhỏ"],
        tries=[
            dict(clicks=["Mốc vàng", "Mốc vàng", "Mốc vàng", "Mốc vàng", "Xe nhỏ"], say="Về 4", x=80, var=("Đi", 4)),
            dict(clicks=["Xe nhỏ"], say="Chưa đặt", x=-80, var=("Đi", 0)),
        ],
        bug=dict(x=80, say="Về 4"), twice=1,
    ),
    "S497": dict(
        who="Bạn nhỏ", ready="Chọn lớp", say="Xếp 2", x=-40, y=-10, start=-40, var=("Xếp", 2),
        clicks=["Sách", "Rô-bốt", "Trường học", "Bạn nhỏ"],
        tries=[
            dict(clicks=["Sách", "Rô-bốt", "Bạn nhỏ"], say="Xếp 2", x=-40, y=-10, var=("Đổi", 0)),
            dict(clicks=["Bạn nhỏ"], say="Chưa chọn", x=-40, y=-10, var=("Xếp", 0)),
        ],
        bug=dict(x=-40, y=-10, say="Xếp 1", var=("Xếp", 1)), twice=1,
    ),
    "S012": dict(who="Chim sẻ", ready="Kéo cánh", say="Khép", x=-18, y=20, start=-80, bug=dict(x=-18, y=-20, say="Khép"), twice=1),
    "S018": dict(who="Bạn nhỏ", ready="Tan học", say="Khép", x=-200, y=10, start=-30, bug=dict(x=-200, y=10, say="Còn trong"), twice=1),
    "S025": dict(who="Bạn nhỏ", ready="Chọn hướng", say="Bật 1", x=-40, start=-40, var=("Chạm", 1), bug=dict(x=-40, say="Hụt", var=("Chạm", 0)), twice=1),
    "S034": dict(who="Xe nhỏ", ready="Chặn phố", say="Lùi 5", x=20, start=-80, var=("Gần", 5), bug=dict(x=-80, say="Lùi 0", var=("Gần", 0)), twice=1),
    "S044": dict(who="Chim sẻ", ready="Kéo đỉnh", say="Khớp 3", x=-40, y=-20, start=40, var=("Khớp", 3), bug=dict(x=40, y=20, say="Khớp 0", var=("Khớp", 0)), twice=1),
    "S062": dict(who="Cú", ready="Mở sách", say="Tựa", x=-40, start=-40, var=("Chữ", 2), bug=dict(x=-40, say="Thiếu", var=("Chữ", 1)), twice=1),
    "S068": dict(who="Bạn nhỏ", ready="Chọn lời", say="Làm hòa", x=-40, start=-40, var=("Nhận", 1), bug=dict(x=-40, say="Thử lại", var=("Nhận", 0)), twice=1),
    "S075": dict(who="Đèn", ready="Di đèn", say="Hiện", x=30, y=-10, start=-80, var=("Thấy", 1), bug=dict(x=30, y=-10, say="Tối", var=("Thấy", 0)), twice=1),
    "S084": dict(who="Bạn nhỏ", ready="Chọn khách", say="2 giờ 10", x=-40, start=-40, var=("Giờ", 10), bug=dict(x=-40, say="Thiếu", var=("Giờ", 0)), twice=1),
    "S094": dict(who="Cú", ready="Gắn nhãn", say="Hợp 2", x=-40, start=-40, var=("Hợp", 2), bug=dict(x=-40, say="Hợp 1", var=("Hợp", 1)), twice=1),
    "S112": dict(who="Bạn nhỏ", ready="Gõ trống", say="Cúi đầu", x=-50, y=2, start=-50, bug=dict(x=-50, y=42, say="Cúi đầu"), twice=1),
    "S118": dict(who="Thuyền buồm", ready="Chọn còi", say="Quay lại", x=-90, y=10, start=-90, var=("Tiếng", 2), bug=dict(x=50, y=10, say="Rời bến", var=("Tiếng", 1)), twice=1),
    "S125": dict(who="Nốt nhạc", ready="Hát thử", say="Nối được", x=-40, start=-40, var=("Chọn", 60), bug=dict(x=-40, say="Đứt câu", var=("Chọn", 0)), twice=1),
    "S134": dict(who="Xe nhỏ", ready="Chọn còi", say="Ghé trạm", x=20, y=20, start=-40, var=("Phải", 2), bug=dict(x=-100, y=20, say="Lạc hướng", var=("Phải", 0)), twice=1),
    "S144": dict(who="Bạn nhỏ", ready="Chọn bè", say="Sáng 1", x=-30, start=-30, var=("Sáng", 1), bug=dict(x=-30, say="Sáng 0", var=("Sáng", 0)), twice=1),
    "S162": dict(who="Bút vẽ", ready="Kéo cánh", say="Khép cánh", x=-20, y=0, start=-20, bug=dict(x=40, y=0, say="Khép cánh"), twice=1),
    "S169": dict(who="Bút vẽ", ready="Chọn cạnh", say="Ba cạnh", x=-30, y=-20, start=-30, bug=dict(x=-30, y=-70, say="Ba cạnh"), twice=1),
    "S175": dict(who="Bút vẽ", ready="Chạm cánh", say="Mở cánh", x=0, y=10, start=0, var=("Xoay", 60), bug=dict(x=0, y=10, say="Khép mép", var=("Xoay", 0)), twice=1),
    "S184": dict(who="Bút vẽ", ready="Chọn hai ô", say="Chéo 1", x=80, y=40, start=0, var=("Chéo", 1), bug=dict(x=80, y=0, say="Chưa chéo", var=("Chéo", 0)), twice=1),
    "S194": dict(who="Bút vẽ", ready="Chọn tầng", say="Lệch tầng", x=0, y=0, start=0, var=("Lệch", 108), bug=dict(x=0, y=0, say="Che khuất", var=("Lệch", 0)), twice=1),
    "S212": dict(who="Bạn nhỏ", ready="Chọn bạn", say="Phần 3", x=-40, start=-40, var=("Phần", 3), bug=dict(x=-40, say="Phần 2", var=("Phần", 2)), twice=1),
    "S219": dict(who="Thẻ số", ready="Chọn thẻ", say="Cân", x=-20, start=-20, var=("Trái", 7), bug=dict(x=-20, say="Lệch", var=("Trái", 8)), twice=1),
    "S225": dict(who="Cú", ready="Chọn trang", say="Mở 6", x=-40, start=-40, var=("Đối", 6), bug=dict(x=-40, say="Thiếu trang", var=("Đối", 0)), twice=1),
    "S234": dict(who="Thẻ số", ready="Chọn màu", say="Đỏ 4", x=-20, start=-20, var=("Đỏ", 4), bug=dict(x=-20, say="Đỏ 3", var=("Đỏ", 3)), twice=1),
    "S244": dict(who="Giỏ sao", ready="Đổi cỡ", say="Cỡ 6", x=-20, start=-20, var=("Chọn", 6), bug=dict(x=-20, say="Cỡ 2", var=("Chọn", 2)), twice=1),
    "S262": dict(who="Ổ khóa", ready="Chạm số", say="Mở", x=-10, start=-10, var=("Tổng", 9), bug=dict(x=-10, say="Lệch", var=("Tổng", 7)), twice=1),
    "S269": dict(who="Cáo", ready="Chạm điểm", say="Trái", x=-120, y=10, start=-40, bug=dict(x=0, y=10, say="Trên"), twice=1),
    "S275": dict(who="Ếch", ready="Giữ rót", say="Vừa", x=-50, start=-50, var=("Mực", 7), bug=dict(x=-50, say="Non", var=("Mực", 4)), twice=1),
    "S284": dict(who="Đèn", ready="Bật đèn", say="Hết 9", x=-30, start=-30, var=("Tắt", 9), bug=dict(x=-30, say="Hết 6", var=("Tắt", 6)), twice=1),
    "S294": dict(who="Đồng hồ", ready="Chọn giờ", say="Còn 3", x=-20, start=-20, var=("Chờ", 3), bug=dict(x=-20, say="Còn 5", var=("Chờ", 5)), twice=1),
    "S312": dict(who="Giỏ sao", ready="Kéo giỏ", say="Chín", x=-40, start=-40, var=("Màu", 1), bug=dict(x=-40, say="Bỏ", var=("Màu", 2)), twice=1),
    "S322": dict(who="Ong", ready="Nhìn vườn", say="Nở 2", x=-40, start=-40, var=("Số", 2), bug=dict(x=-40, say="Chưa thấy", var=("Số", 0)), twice=1),
    "S329": dict(who="Bạn nhỏ", ready="Vuốt bóng", say="Về ô", x=-40, start=-40, var=("Về", 1), bug=dict(x=-40, say="Sai thành", var=("Về", 0)), twice=1),
    "S338": dict(who="Ong", ready="Chạm nhịp", say="Phải 1", x=-30, start=-30, var=("Vị", 1), bug=dict(x=-30, say="Trái", var=("Vị", -5)), twice=1),
    "S344": dict(who="Giỏ sao", ready="Xoay giỏ", say="Lẫn 1", x=-20, start=-20, var=("Lẫn", 1), bug=dict(x=-20, say="Lẫn 2", var=("Lẫn", 2)), twice=1),
    "S362": dict(who="Bạn nhỏ", ready="Chạm cửa", say="Chào", x=-20, start=-20, var=("Sáng", 1), bug=dict(x=-20, say="Nhầm", var=("Sáng", 2)), twice=1),
    "S372": dict(who="Ong", ready="Chạm hoa", say="Hạt", x=-40, start=-40, var=("Lệch", 1), bug=dict(x=-40, say="Lệch", var=("Lệch", 3)), twice=1),
    "S380": dict(who="Ong", ready="Chọn bông", say="Mật 12", x=-36, start=-36, var=("Mật", 12), bug=dict(x=-36, say="Mật 11", var=("Mật", 11)), twice=1),
    "S388": dict(who="Ong", ready="Nối bông", say="Chuỗi 3", x=-30, start=-30, var=("Dài", 3), bug=dict(x=-30, say="Chuỗi 2", var=("Dài", 2)), twice=1),
    "S394": dict(who="Thỏ", ready="Đánh dấu", say="Cờ 2", x=-30, start=-30, var=("Sai", 2), bug=dict(x=-30, say="Cờ 1", var=("Sai", 1)), twice=1),
    "S412": dict(who="Bạn nhỏ", ready="Đặt gang", say="Gang 3", x=-30, start=-30, var=("Trọn", 3), bug=dict(x=-30, say="Gang 2", var=("Trọn", 2)), twice=1),
    "S419": dict(who="Mặt Trời", ready="Chọn nắng", say="Khô 5", x=-40, start=-40, var=("Giọt", 0), bug=dict(x=-40, say="Còn 5", var=("Giọt", 5)), twice=1),
    "S426": dict(who="Bạn nhỏ", ready="Chia quả", say="Trái 2", x=-36, start=-36, var=("A", 2), bug=dict(x=-36, say="Đều", var=("A", 0)), twice=1),
    "S434": dict(who="Bạn nhỏ", ready="Kéo thẻ", say="Chênh 4", x=-30, start=-30, var=("Chênh", 4), bug=dict(x=-30, say="Chênh 2", var=("Chênh", 2)), twice=1),
    "S444": dict(who="Bạn nhỏ", ready="Kéo bàn", say="Thiếu 6", x=-24, start=-24, var=("Thiếu", 6), bug=dict(x=-24, say="Thiếu 12", var=("Thiếu", 12)), twice=1),
    "S462": dict(who="Thỏ", ready="Bấm bước", say="Vượt 20", x=-40, start=-40, var=("Vượt", 20), bug=dict(x=-40, say="Vượt 60", var=("Vượt", 60)), twice=1),
    "S472": dict(who="Giỏ sao", ready="Chọn quả", say="Lệch 1", x=-40, start=-40, var=("Mới", 1), bug=dict(x=-40, say="Nặng thêm", var=("Mới", 7)), twice=1),
    "S482": dict(who="Xe nhỏ", ready="Chọn đường", say="Vòng 11", x=-36, start=-36, var=("Vòng", 11), bug=dict(x=-36, say="Chờ 15", var=("Vòng", 16)), twice=1),
    "S491": dict(who="Thuyền buồm", ready="Chọn sóng", say="Êm 3", x=-30, start=-30, var=("Dài", 3), bug=dict(x=-30, say="Êm 2", var=("Dài", 2)), twice=1),
    "S498": dict(who="Bạn nhỏ", ready="Chọn điểm", say="Còn 1", x=-28, start=-28, var=("Còn", 1), bug=dict(x=-28, say="Còn 2", var=("Còn", 2)), twice=1),
}

pw = sync_playwright().start()
browser = pw.chromium.launch(
    executable_path=chrome,
    args=["--enable-unsafe-swiftshader", "--use-angle=swiftshader", "--autoplay-policy=no-user-gesture-required"],
)
page = browser.new_page(viewport={"width": 1410, "height": 920}, has_touch=True)
page.on("pageerror", lambda e: print("error", str(e)[:250]))
page.route("**/*", serve)
def fresh_gui():
    # Renew editor per project so equal variable IDs cannot reuse old monitor positions.
    global canvas
    page.goto("http://localhost/")
    page.wait_for_timeout(3800)
    page.evaluate("""()=>{const root=document.querySelector('#app')._reactRootContainer._internalRoot.current;
    function walk(t){if(!t||window.vm)return;let x=t.memoizedProps;
     if(x?.vm?.runtime)window.vm=x.vm;
     walk(t.child);walk(t.sibling)}walk(root)}""")
    assert page.evaluate("!!window.vm && typeof Blockly.getMainWorkspace === 'function'")
    canvas = page.locator("canvas").first.bounding_box()
fresh_gui()


def set_fullscreen(on):
    # Trình soạn thảo kéo cả nhân vật không draggable. Toàn màn hình thì chỉ còn vòng lặp đọc chuột.
    global canvas
    page.evaluate(
        """on=>{const root=document.querySelector('#app')._reactRootContainer._internalRoot.current;
        function walk(t){if(!t)return null;const p=t.memoizedProps;
          if(p&&p.store&&p.store.getState&&p.store.dispatch)return p.store;
          return walk(t.child)||walk(t.sibling)}
        walk(root).dispatch({type:'scratch-gui/mode/SET_FULL_SCREEN',isFullScreen:!!on})}""",
        on,
    )
    page.wait_for_timeout(400)
    canvas = page.locator("canvas").first.bounding_box()


def load(file):
    import base64

    HIT_POINTS.clear()
    data = base64.b64encode(Path(file).read_bytes()).decode()
    page.evaluate(
        """async data=>{await vm.loadProject(Uint8Array.from(atob(data),c=>c.charCodeAt(0)).buffer); vm.emitWorkspaceUpdate();vm.runtime.requestRedraw()}""",
        data,
    )
    page.wait_for_timeout(700)
    page.evaluate(
        "window.said=[];if(!window.heard)vm.runtime.on('SAY',(t,k,s)=>{if(s)window.said.push(s)});window.heard=true"
    )


def shot(code, name):
    page.screenshot(path=out / f"{code}-{name}.jpg", quality=80)


def start():
    page.evaluate("""()=>{window.said=[];window.penLines=[];window.penColors=[];window.noteEvents=[];const r=vm.runtime.renderer;
    const rt=vm.runtime, note=rt._primitives.music_playNoteForBeats;
    if(note&&!note._dNoteHook){ const wrapped=(...args)=>{if(!args[1].stackFrame.timer)window.noteEvents.push({pitch:args[0].NOTE,volume:args[1].target.volume,at:rt.currentMSecs});return note(...args)};wrapped._dNoteHook=true;rt._primitives.music_playNoteForBeats=wrapped;}
    if(!r._dPenHook){ const line=r.penLine.bind(r),clear=r.penClear.bind(r);
    r.penLine=(...args)=>{window.penLines.push(args.slice(2));window.penColors.push(Array.from(args[1]?.color4f||[]));return line(...args)};
    r.penClear=(...args)=>{window.penLines=[];window.penColors=[];return clear(...args)};r._dPenHook=true;}}""")
    page.locator("img[class*=green-flag]").first.click()
    page.wait_for_timeout(350)


def pos(name):
    return page.evaluate(
        "name=>{const t=vm.runtime.targets.find(t=>t.getName()===name);return [Math.round(t.x),Math.round(t.y),t.currentCostume]}",
        name,
    )


# Điểm đặc đã tìm, theo tên và chỗ đứng. Tám lần bấm đồng hồ không quét lại.
HIT_POINTS = {}


def hit_point(name):
    # Tâm trang phục Pixar thường trong suốt. Bấm đúng điểm ảnh mà Scratch pick nhận ra nhân vật.
    x, y, wear = pos(name)
    key = (name, x, y, wear)
    point = HIT_POINTS.get(key)
    if point is None:
        point = page.evaluate(
            """([name, x, y]) => {
              const r = vm.runtime.renderer;
              const t = vm.runtime.targets.find(s => s.getName() === name);
              const id = t.drawableID;
              const c = document.querySelector('canvas');
              const rect = c.getBoundingClientRect();
              const w = c.clientWidth, h = c.clientHeight;
              const pixel = (sx, sy) => {
                const idealX = w * (240 + sx) / 480;
                const idealY = h * (180 - sy) / 360;
                let px = Math.round(idealX), py = Math.round(idealY);
                for (let d = 0; d < 6; d++) {
                  let done = false;
                  for (const cand of [Math.round(idealX) - d, Math.round(idealX) + d]) {
                    if (Math.round(480 * (cand / w - 0.5)) === sx) { px = cand; done = true; break; }
                  }
                  if (done) break;
                }
                for (let d = 0; d < 6; d++) {
                  let done = false;
                  for (const cand of [Math.round(idealY) - d, Math.round(idealY) + d]) {
                    if (Math.round(-360 * (cand / h - 0.5)) === sy) { py = cand; done = true; break; }
                  }
                  if (done) break;
                }
                return [px, py];
              };
              const accepts = (sx, sy) => {
                const [px, py] = pixel(sx, sy);
                return r.pick(px, py) === id ? [rect.left + px, rect.top + py] : null;
              };
              const center = accepts(x, y);
              if (center) return center;
              const b = r.getBounds(id);
              const y0 = Math.max(-179, Math.ceil(b.bottom) + 4);
              const y1 = Math.min(179, Math.floor(b.top) - 4);
              const x0 = Math.max(-239, Math.ceil(b.left) + 4);
              const x1 = Math.min(239, Math.floor(b.right) - 4);
              let edge = null;
              for (let step = 4; step <= 80; step += 4) {
                for (let py = y - step; py <= y + step; py += 4) {
                  for (let px = x - step; px <= x + step; px += 4) {
                    if (Math.abs(px - x) !== step && Math.abs(py - y) !== step) continue;
                    if (px < x0 || px > x1 || py < y0 || py > y1) continue;
                    const [cx, cy] = pixel(px, py);
                    if (!r.drawableTouching(id, cx, cy)) continue;
                    if (!edge) edge = [rect.left + cx, rect.top + cy];
                    if (r.pick(cx, cy) === id) return [rect.left + cx, rect.top + cy];
                  }
                }
              }
              return edge || [rect.left + pixel(x, y)[0], rect.top + pixel(x, y)[1]];
            }""",
            [name, x, y],
        )
        point = (float(point[0]), float(point[1]))
        HIT_POINTS[key] = point
    return point

def hit_name(name):
    page.mouse.click(*hit_point(name))


def wait_say(text):
    page.wait_for_function("t => window.said.includes(t)", arg=text, timeout=6000)


def said():
    return page.evaluate("window.said")


def value(name):
    return page.evaluate(
        """name=>{const v=Object.values(vm.runtime.getTargetForStage().variables).find(v=>v.name===name);return v?v.value:null}""",
        name,
    )


def backdrop():
    return page.evaluate("vm.runtime.getTargetForStage().currentCostume")


def check(code, spec, bug=False):
    want = spec["bug"] if bug else spec
    xy = pos(spec["who"])
    if "x" in want:
        assert xy[0] == want["x"], (code, "x", xy, want["x"])
    if "y" in want:
        assert xy[1] == want["y"], (code, "y", xy, want["y"])
    if "wear" in want:
        assert xy[2] == want["wear"], (code, "wear", xy[2], want["wear"])
    if "back" in want:
        assert backdrop() == want["back"], (code, "back", backdrop())
    if "var" in want:
        key, num = want["var"]
        assert int(value(key)) == num, (code, key, value(key), num)
    assert want["say"] in said(), (code, said(), want["say"])


def stage_xy(x, y):
    # Chuột trình duyệt làm tròn theo điểm ảnh. Chọn điểm ảnh mà Scratch đọc lại đúng tọa độ sân.
    w, h = canvas["width"], canvas["height"]
    ideal_x = w * (240 + x) / 480
    ideal_y = h * (180 - y) / 360
    px = round(ideal_x)
    py = round(ideal_y)
    for dx in range(0, 6):
        for cand in (round(ideal_x) - dx, round(ideal_x) + dx):
            if round(480 * (cand / w - 0.5)) == x:
                px = cand
                break
        else:
            continue
        break
    for dy in range(0, 6):
        for cand in (round(ideal_y) - dy, round(ideal_y) + dy):
            if round(-360 * (cand / h - 0.5)) == y:
                py = cand
                break
        else:
            continue
        break
    return canvas["x"] + px, canvas["y"] + py


def pump(n=8):
    page.evaluate("(n)=>{for(let i=0;i<n;i++)vm.runtime._step()}", n)


def drag_path(path, code=None):
    x, y = stage_xy(*path[0])
    page.mouse.move(x, y)
    page.wait_for_timeout(40)
    page.mouse.down()
    pump(4)
    for i, point in enumerate(path[1:], start=1):
        x, y = stage_xy(*point)
        page.mouse.move(x, y, steps=6)
        pump(6)
        if code and i == 1:
            shot(code, "mid")
    page.mouse.up()
    pump(70)


def do_clicks(names, code=None):
    for i, name in enumerate(names):
        hit_name(name)
        pump(70)
        if code and i == 0:
            shot(code, "mid")


def expect_now(code, who, trial):
    xy = pos(who)
    if "x" in trial:
        assert xy[0] == trial["x"], (code, "lần", xy, trial)
    if "y" in trial:
        assert xy[1] == trial["y"], (code, "lần", xy, trial)
    if "wear" in trial:
        assert xy[2] == trial["wear"], (code, "lần", xy, trial)
    if "var" in trial:
        key, num = trial["var"]
        assert int(value(key)) == num, (code, "lần", key, value(key), num)
    assert trial["say"] in said(), (code, said(), trial["say"])


def run_trial(code, spec, trial):
    start()
    wait_say(spec["ready"])
    if "drag" in trial:
        drag_path(trial["drag"])
    else:
        do_clicks(trial["clicks"])
    wait_say(trial["say"])
    expect_now(code, spec["who"], trial)


def play(code, spec, bug=False):
    set_fullscreen(True)
    phrase = (spec["bug"] if bug else spec)["say"]
    start()
    if not bug:
        wait_say(spec["ready"])
        xy = pos(spec["who"])
        assert xy[0] == spec.get("start", xy[0]), (code, "start", xy)
        if spec.get("drag") or spec.get("clicks"):
            shot(code, "start")
    if spec.get("drag"):
        drag_path(spec["drag"], None if bug else code)
        wait_say(phrase)
    elif spec.get("clicks"):
        do_clicks(spec["clicks"], None if bug else code)
        wait_say(phrase)
    else:
        taps = spec["twice"] if bug else 1
        for i in range(taps):
            if i:
                page.evaluate("window.said=[]")
            hit_name(spec["who"])
            wait_say(phrase if i == taps - 1 else spec["say"])
    check(code, spec, bug)



# Five corrected mechanisms: real pointer and in-game state, not old canned bubbles.
def visible(name):
    return page.evaluate("name=>vm.runtime.targets.find(t=>t.getName()===name).visible",name)

def wait_value(name,n,timeout=8000):
    page.wait_for_function(
        "([name,n])=>Number(Object.values(vm.runtime.getTargetForStage().variables).find(v=>v.name===name).value)===n",
        arg=[name,n],timeout=timeout)

def good_d_input(code, bug=False):
    set_fullscreen(True)
    start()
    if not bug:
        shot(code,'start')
    if code == 'S261':
        assert not visible('Bạn nhỏ'), (code,'outside on flag')
        drag_path([[-30,40],[-10,40],[10,40]], None if bug else code)
        assert visible('Bạn nhỏ') != bug, (code,'near lamp')
        if not bug:
            shot(code,'result')
            drag_path([[10,40],[30,40],[50,40]])
            assert not visible('Bạn nhỏ'), (code,'outside')
            drag_path([[50,40],[35,40],[20,40]])
            assert visible('Bạn nhỏ'), (code,'center')
            start()
            assert not visible('Bạn nhỏ'), (code,'reset')
    elif code == 'S411':
        assert pos('Mầm cây')[2] == 0
        if not bug:
            drag_path([[-40,-50],[-40,-35],[-40,-20]])
            assert pos('Mầm cây')[2] == 0
            start()
        drag_path([[-40,-50],[-40,10],[-40,40]], None if bug else code)
        assert pos('Mầm cây')[2] == (0 if bug else 1)
        if not bug:
            shot(code,'result')
            drag_path([[-40,40],[-40,10],[-40,-20]])
            assert pos('Mầm cây')[2] == 1
            start()
            assert pos('Mầm cây')[2] == 0
    elif code == 'S461':
        do_clicks(['Vé A'], None if bug else code)
        wait_say('Vào ngày 5' if bug else 'Hợp lệ')
        if not bug:
            shot(code,'result')
            start()
            do_clicks(['Bạn nhỏ','Vé A'])
            wait_say('Vào ngày 5')
            assert int(value('Hôm')) == 6
            shot(code,'wrong-day')
            start()
            do_clicks(['Bạn nhỏ','Bạn nhỏ','Vé A'])
            wait_say('Vào ngày 5')
            assert int(value('Hôm')) == 7
            start()
            do_clicks(['Vé A'])
            wait_say('Hợp lệ')
    elif code == 'S321':
        def tap_running(x):
            page.evaluate("window.said=[]")
            page.wait_for_function(
                "x=>Math.abs(vm.runtime.targets.find(t=>t.getName()==='Bóng').x-x)<0.1",
                arg=x,timeout=10000)
            page.mouse.click(*stage_xy(x,-30))
            page.wait_for_function("()=>window.said.some(s=>String(s).startsWith('Điểm '))",timeout=3000)
            return int(value('Điểm'))
        center=tap_running(0)
        if bug:
            assert center <= 0, (code,center)
        else:
            assert center >= 8,(code,'center',center)
            shot(code,'result')
            edge=tap_running(64)
            shot(code,'off-center')
            assert edge <= 4 and int(value('Kỷ lục')) >= center,(code,edge,center)
            start()
            assert int(value('Kỷ lục')) == 0
    elif code == 'S379':
        def aim(x):
            page.mouse.move(*stage_xy(x,-100))
        if bug:
            aim(-70)
            wait_value('Nước',1)
            aim(70)
            wait_value('Nước',2)
            wait_say('Ngập')
            assert int(value('Giỏ')) == 0
        else:
            aim(-70)
            wait_value('Giỏ',1)
            shot(code,'mid')
            aim(70)
            wait_value('Giỏ',2)
            aim(-70)
            wait_value('Giỏ',3)
            wait_say('Qua màn')
            assert int(value('Nước')) == 0
            shot(code,'result')
            start()
            aim(0)
            wait_value('Nước',2)
            wait_say('Ngập')
            assert int(value('Giỏ')) == 0
            shot(code,'flood')
            start()
            aim(0)
            wait_value('Nước',1)
            aim(70)
            wait_value('Giỏ',1)
            aim(-70)
            wait_value('Giỏ',2)
            aim(70)
            wait_value('Giỏ',3)
            wait_say('Qua màn')
            assert int(value('Nước')) == 1


# D 2B data-driven real GUI interaction tests. Values come from the same published
# lesson contract as VM, but all interaction is via real browser pointer.
D_2B_CODES={'S415','S416','S417','S431','S432','S470','S494','S495','S496','S500','S334','S335','S336','S341','S342','S370','S377','S378','S391','S392','S217','S223','S230','S231','S232','S266','S267','S280','S281','S282','S140','S141','S142','S149','S150','S172','S173','S182','S199','S200','S041','S042','S048','S049','S050','S066','S071','S072','S073','S100','S422','S423','S424','S430','S442','S469','S487','S488','S489','S493','S318','S319','S320','S349','S350','S367','S368','S369','S399','S400','S221','S222','S228','S229','S250','S264','S265','S291','S292','S300','S122','S123','S137','S138','S139','S171','S190','S191','S192','S198','S030','S031','S032','S040','S047','S080','S081','S082','S098','S099','S428','S429','S439','S440','S441','S466','S467','S468','S479','S480','S317','S327','S346','S347','S348','S366','S384','S385','S386','S390','S240','S241','S242','S248','S249','S288','S289','S290','S298','S299','S121','S130','S131','S132','S136','S165','S166','S167','S196','S197','S021','S022','S023','S028','S029','S064','S065','S070','S079','S092','S436','S437','S438','S449','S450','S464','S465','S476','S477','S478','S315','S316','S331','S332','S333','S374','S375','S376','S382','S383','S214','S215','S216','S239','S247','S271','S272','S273','S296','S297','S115','S116','S146','S147','S148','S179','S180','S181','S188','S189','S027','S037','S038','S039','S046','S077','S078','S089','S090','S091','S414','S421','S446','S447','S448','S474','S475','S484','S485','S486','S314','S324','S325','S326','S340','S364','S365','S396','S397','S398','S227','S236','S237','S238','S246','S277','S278','S279','S286','S287','S114','S120','S127','S128','S129','S164','S177','S178','S186','S187','S014','S015','S016','S020','S036','S086','S087','S088','S096','S097','S413','S420','S427','S435','S445','S463','S473','S483','S492','S499','S313','S323','S330','S339','S345','S363','S373','S381','S389','S395','S213','S220','S226','S235','S245','S263','S270','S276','S285','S295','S113','S119','S126','S135','S145','S163','S170','S176','S185','S195','S013','S019','S026','S035','S045','S063','S069','S076','S085','S095','S012','S018','S025','S034','S044','S062','S068','S075','S084','S094','S112','S118','S125','S134','S144','S162','S169','S175','S184','S194','S212','S219','S225','S234','S244','S262','S269','S275','S284','S294','S312','S322','S329','S338','S344','S362','S372','S380','S388','S394','S412','S419','S426','S434','S444','S462','S472','S482','S491','S498'}
def d2b_contract(code):
    src=Path(f'data/{code}.js').read_text()
    doc=json.loads(src[src.index(', {')+2:src.rfind(');')])
    with zipfile.ZipFile(tmp.name+f'/{code}-2-hoan-chinh.sb3') as f:
        names=[t['name'] for t in json.loads(f.read('project.json'))['targets'] if not t['isStage']]
    return doc['round']['gestures'],names

def d2b_state(names,startx):
    return page.evaluate("""([names,startX])=>{
     const r=vm.runtime, ts=names.map(n=>r.targets.find(t=>t.getName()===n)), [a,b,c]=ts;
     const v=Object.values(r.getTargetForStage().variables);
     let s={otherColor:b?.effects?.color,roadList:(v.find(o=>o.type==='list'&&o.name==='Đường')?.value||[]).join(','),missingList:(v.find(o=>o.type==='list'&&o.name==='Còn')?.value||[]).join(','),ghost:a.effects?.ghost,otherGhost:b?.effects?.ghost,layerAhead:Number(ts[3]?.getLayerOrder()>ts[4]?.getLayerOrder()),awayMoves:(window.fishMoves||[]).filter(e=>e.step===15).length,x:a.x,y:a.y,other:b?.x,otherY:b?.y,otherDir:b?.direction,fourthY:ts[3]?.y,otherWear:b?.currentCostume+1,otherBrightness:b?.effects?.brightness,otherVisible:Number(b?.visible),
       previousList:(v.find(o=>o.type==='list'&&o.name==='Trước')?.value||[]).join(','),bookCount:r.targets.filter(t=>!t.isStage&&t.getName()==='Sách'&&t.visible).length,bookCards:r.targets.filter(t=>!t.isStage&&t.getName()==='Sách'&&t.visible).sort((a,b)=>a.x-b.x).map(t=>t.x+':'+(t.currentCostume+1)).join(','),stepCount:r.targets.filter(t=>!t.isStage&&t.getName()==='Bậc'&&t.visible).length,thirdX:c?.x,thirdY:c?.y,seventhX:ts[6]?.x,seventhY:ts[6]?.y,seventhVisible:Number(ts[6]?.visible),size:a.size,otherSize:b?.size,thirdSize:c?.size,fourthWear:ts[3]?.currentCostume+1,thirdWear:c?.currentCostume+1,fifthWear:ts[4]?.currentCostume+1,fifthX:ts[4]?.x,fourthX:ts[3]?.x,fourthDir:ts[3]?.direction,fourthSize:ts[3]?.size,fifthSize:ts[4]?.size,sixthSize:ts[5]?.size,fifthY:ts[4]?.y,sixthY:ts[5]?.y,fifthDir:ts[4]?.direction,fourthVisible:Number(ts[3]?.visible),fifthVisible:Number(ts[4]?.visible),cloudCount:r.targets.filter(t=>!t.isStage&&t.getName()==='Mây'&&t.visible).length,cloudSmall:r.targets.filter(t=>!t.isStage&&t.getName()==='Mây'&&t.visible&&Math.abs(t.size-52)<.1).length,leafCount:r.targets.filter(t=>!t.isStage&&t.getName()==='Lá sen'&&t.visible).length,flowerCount:r.targets.filter(t=>!t.isStage&&t.getName()==='Hoa'&&t.visible).length,oldGhost:r.targets.find(t=>!t.isOriginal&&t.getName()==='Hoa')?.effects?.ghost,brightness:a.effects?.brightness,bookBrightness:ts[3]?.effects?.brightness,fifthBrightness:ts[4]?.effects?.brightness,bloomedFlowers:r.targets.filter(t=>!t.isStage&&t.getName()==='Hoa'&&t.effects?.brightness===35).map(t=>t.x).sort((a,b)=>a-b).join(','),markedFlowers:r.targets.filter(t=>!t.isStage&&t.getName()==='Hoa'&&t.effects?.color===75&&Math.abs(t.size-100)<.1).map(t=>t.x).sort((a,b)=>a-b).join(','),cards:r.targets.filter(t=>!t.isStage&&t.getName()==='Bộ số').sort((a,b)=>a.x-b.x).map(t=>t.x+':'+(t.currentCostume+1)).join(','),petalCount:r.targets.filter(t=>!t.isStage&&t.getName()==='Cánh đếm'&&t.visible).length,markedPetals:r.targets.filter(t=>!t.isStage&&t.getName()==='Cánh đếm'&&t.visible&&t.currentCostume===1).length,petals:r.targets.filter(t=>!t.isStage&&t.getName()==='Hoa'&&t.visible).length,petalDirs:r.targets.filter(t=>!t.isStage&&t.getName()==='Hoa'&&t.visible).map(t=>t.direction).sort((a,b)=>a-b).join(','),thirdVisible:Number(c?.visible),visible:Number(a.visible),thirdDir:c?.direction,wear:a.currentCostume+1,
       startX,dir:a.direction,back:r.getTargetForStage().currentCostume+1,lines:window.penLines.length,penLength:window.penLines.reduce((n,l)=>n+Math.hypot(l[2]-l[0],l[3]-l[1]),0),minY:Math.min(...window.penLines.flatMap(l=>[l[1],l[3]])),maxY:Math.max(...window.penLines.flatMap(l=>[l[1],l[3]])),maxX:Math.max(...window.penLines.flatMap(l=>[l[0],l[2]])),notes:window.noteEvents.length,tempo:r.getTargetForStage().tempo,say:String(window.said.at(-1)||''),list:(v.find(o=>o.type==='list'&&o.name==='Dãy')?.value||[]).join(','),mauList:(v.find(o=>o.type==='list'&&o.name==='Mẫu')?.value||[]).join(','),tripList:(v.find(o=>o.type==='list'&&o.name==='Chuyến')?.value||[]).join(','),scoreList:(v.find(o=>o.type==='list'&&o.name==='ĐiểmL')?.value||[]).join(','),priorityList:(v.find(o=>o.type==='list'&&o.name==='Ưu')?.value||[]).join(','),normalList:(v.find(o=>o.type==='list'&&o.name==='Thường')?.value||[]).join(','),rankCards:r.targets.filter(t=>!t.isStage&&t.getName()==='Bộ thẻ hạng').sort((a,b)=>a.x-b.x).map(t=>t.x+':'+(t.currentCostume+1)).join(',')};
     for(const o of v) if(o.type==='')s[o.name]=o.value;
     if(names.includes('Đồng hồ')&&s['Cải thiện']!==undefined){s.timeSign=Math.sign(Number(s['Cải thiện']));s.firstRecorded=Number(Number(s.Trước)>.3);}
     return s
    }""",[names,startx])

def d2b_matches(names,startx,expect):
    state=d2b_state(names,startx)
    bad={}
    for key,want in expect.items():
        got=state.get(key)
        if isinstance(want,(int,float)) and not isinstance(want,bool):
            try: match=abs(float(got)-float(want))<0.11
            except (ValueError,TypeError): match=False
        else: match=str(got)==str(want)
        if not match: bad[key]=[want,got]
    return bad

def d2b_trial(code,gesture,names,bug=False,shot_mid=False):
    set_fullscreen(True)
    start()
    startx=pos(names[0])[0]
    if code in {'S120','S128'}:
        page.evaluate('''code=>{window.timedVisualEvents=[];const rt=vm.runtime;
        const op=code==='S120'?'data_addtolist':'motion_changexby',old=rt._primitives[op];
        if(!old._dVisualTiming){const wrapped=(args,util)=>{const who=util.target.getName();
          if(code==='S120'&&who==='Bạn nhỏ'||code==='S128'&&(who==='Bạn nhỏ'||who==='Nốt nhạc'))
            window.timedVisualEvents.push({who,at:performance.now()});
          return old(args,util)};wrapped._dVisualTiming=true;rt._primitives[op]=wrapped;}}''',code)
    if code in {'S348','S386'}:
        page.evaluate('''()=>{window.cp4Glides=[];const rt=vm.runtime,f=rt._primitives.motion_glidesecstoxy;
        if(!f._dCp4Glide){const w=(args,util)=>{if(!util.stackFrame.timer&&util.target.getName()==='Bạn nhỏ')window.cp4Glides.push([Number(args.X),Number(args.Y),Number(args.SECS)]);return f(args,util)};w._dCp4Glide=true;rt._primitives.motion_glidesecstoxy=w;}}''')
    if code=='S384':
        page.evaluate('''()=>{window.cp4Flashes=[];const rt=vm.runtime,f=rt._primitives.looks_switchcostumeto;
        if(!f._dCp4Flash){const w=(args,util)=>{const v=f(args,util);if(util.target.getName()==='Bộ đèn')window.cp4Flashes.push([util.target.currentCostume+1,performance.now()]);return v};w._dCp4Flash=true;rt._primitives.looks_switchcostumeto=w;}}''')
    if code in {'S130','S132','S136'}:
        page.evaluate('''code=>{window.signalEvents=[];const rt=vm.runtime;
        const phase=()=>Object.values(rt.getTargetForStage().variables).find(v=>v.name==='Phách')?.value;
        const wrap=(op,fn)=>{const old=rt._primitives[op];if(old._dSignal)return;const w=(args,util)=>{const ret=old(args,util);fn(args,util);return ret};w._dSignal=true;rt._primitives[op]=w};
        if(code==='S130')wrap('looks_seteffectto',(a,u)=>{if(a.EFFECT==='brightness'&&Number(a.VALUE)===35)window.signalEvents.push(u.target.getName())});
        if(code==='S132'){wrap('motion_sety',(a,u)=>{if(u.target.getName()==='Thỏ'&&Number(a.Y)===-10)window.signalEvents.push(['Thỏ',Number(phase())])});wrap('motion_turnright',(a,u)=>{if(u.target.getName()==='Rùa')window.signalEvents.push(['Rùa',Number(phase()),Number(a.DEGREES)])})}
        if(code==='S136')wrap('looks_switchcostumeto',(a,u)=>{if(['Trống trầm','Trống cao'].includes(u.target.getName()))window.signalEvents.push([u.target.getName(),Number(phase()),u.target.currentCostume+1])});
        }''',code)
    if code in {'S123','S138'}:
        page.evaluate('''code=>{window.cp5Signals=[];const rt=vm.runtime,op=code==='S123'?'motion_changexby':'motion_glidesecstoxy',old=rt._primitives[op];if(!old._dCp5Signal){const w=(args,util)=>{const first=!util.stackFrame.timer;const ret=old(args,util);if(code==='S123'&&util.target.getName()==='Nốt nhạc')window.cp5Signals.push([Number(args.DX),util.target.effects.color]);if(code==='S138'&&util.target.getName()==='Giọt nước'&&Number(args.Y)===-65&&first)window.cp5Signals.push(performance.now());return ret};w._dCp5Signal=true;rt._primitives[op]=w}}''',code)
    if code=='S040':
        page.evaluate('''()=>{window.waveEvents=[];const rt=vm.runtime,op='motion_sety',old=rt._primitives[op];if(!old._dWave){const wrapped=(args,util)=>{const now=performance.now(),name=util.target.getName();const ret=old(args,util);if(name.startsWith('Lá ')&&Number(args.Y)===25)window.waveEvents.push([name,now]);return ret};wrapped._dWave=true;rt._primitives[op]=wrapped}}''')
    if code=='S021':
        page.evaluate('''()=>{window.orbitPoints=[];const rt=vm.runtime,f=rt._primitives.motion_gotoxy;
        if(!f._dOrbit){const w=(args,util)=>{if(util.target.getName()==='Ong')window.orbitPoints.push([Number(args.X),Number(args.Y)]);return f(args,util)};w._dOrbit=true;rt._primitives.motion_gotoxy=w;}}''')
    if code=='S028':
        page.evaluate('''()=>{window.crossGlides=[];const rt=vm.runtime,f=rt._primitives.motion_glidesecstoxy;
        if(!f._dCross){const w=(args,util)=>{if(!util.stackFrame.timer&&['Chim sẻ','Bướm'].includes(util.target.getName()))window.crossGlides.push([util.target.getName(),Number(args.X),Number(args.Y),performance.now()]);return f(args,util)};w._dCross=true;rt._primitives.motion_glidesecstoxy=w;}}''')
    if code=='S382':
        page.evaluate('''()=>{window.speedMoves=[];const rt=vm.runtime,f=rt._primitives.motion_changexby;
        if(!f._dSpeed){const w=(args,util)=>{if(util.target.getName()==='Thỏ')window.speedMoves.push(Number(args.DX));return f(args,util)};w._dSpeed=true;rt._primitives.motion_changexby=w;}}''')
    if code=='S383':
        page.evaluate('''()=>{window.routeGlides=[];const rt=vm.runtime,f=rt._primitives.motion_glidesecstoxy;
        if(!f._dRoute){const w=(args,util)=>{if(!util.stackFrame.timer&&util.target.getName()==='Xe nhỏ')window.routeGlides.push({x:util.target.x,y:util.target.y,tx:Number(args.X),ty:Number(args.Y),sec:Number(args.SECS)});return f(args,util)};w._dRoute=true;rt._primitives.motion_glidesecstoxy=w;}}''')
    if code=='S038':
        page.evaluate('''()=>{window.gearMoves=[];const rt=vm.runtime,old=rt._primitives.motion_changexby;
        if(!old._dGear){const wrapped=(args,util)=>{const who=util.target.getName();
         if(who==='Xe nhỏ')window.gearMoves.push({dx:Number(args.DX),at:performance.now()});
         return old(args,util)};wrapped._dGear=true;rt._primitives.motion_changexby=wrapped;}}''')
    if code=='S095':
        # Observe the actual role entrances/exits through the VM primitive with wall-clock time.
        page.evaluate('''()=>{window.roleMoves=[];const rt=vm.runtime,go=rt._primitives.motion_gotoxy;
        if(!go._dRoleHook){const wrapped=(args,util)=>{const who=util.target.getName();
         if(who==='Bạn nhỏ'||who==='Rô-bốt')window.roleMoves.push({who,x:Number(args.X),at:performance.now()});
         return go(args,util)};wrapped._dRoleHook=true;rt._primitives.motion_gotoxy=wrapped;}}''')
    if code=='S296':
        page.evaluate('''()=>{window.fishMoves=[];const rt=vm.runtime,f=rt._primitives.motion_movesteps;
        if(!f._dFish){const w=(args,util)=>{const t=util.target,n=t.getName(),other=rt.targets.find(v=>v.getName()===(n==='Cá theo A'?'Cá theo B':'Cá theo A')),head=rt.targets.find(v=>v.getName()==='Cá'),step=Number(args.STEPS);
          if(n==='Cá theo A'||n==='Cá theo B'){const p=step===15?other:head;const before=Math.hypot(t.x-p.x,t.y-p.y);const ret=f(args,util);window.fishMoves.push({n,step,before,after:Math.hypot(t.x-p.x,t.y-p.y),x:t.x,y:t.y});return ret}return f(args,util)};w._dFish=true;rt._primitives.motion_movesteps=w;}}''')
    if code in {'S247','S273'}:
        page.evaluate('''code=>{window.realGlides=[];const rt=vm.runtime,f=rt._primitives.motion_glidesecstoxy;
        if(!f._dCp3Glide){const w=(args,util)=>{const who=util.target.getName();if(!util.stackFrame.timer&&((code==='S247'&&who==='Xe nhỏ')||(code==='S273'&&who==='Bóng')))window.realGlides.push([Number(args.X),Number(args.Y),Number(args.SECS)]);return f(args,util)};w._dCp3Glide=true;rt._primitives.motion_glidesecstoxy=w;}}''',code)
    if code in {'S349','S350','S399'}:
        page.evaluate('''()=>{window.d5aCp4Glides=[];const rt=vm.runtime,f=rt._primitives.motion_glidesecstoxy;
        if(!f._d5aCp4Glide){const w=(args,util)=>{if(!util.stackFrame.timer)window.d5aCp4Glides.push([util.target.getName(),Number(args.X),Number(args.Y),Number(args.SECS)]);return f(args,util)};w._d5aCp4Glide=true;rt._primitives.motion_glidesecstoxy=w;}}''')
    if code in {'S422','S430','S493'}:
        page.evaluate('''()=>{window.d5aCp5Glides=[];window.d5aCp5Dx=[];const rt=vm.runtime,f=rt._primitives.motion_glidesecstoxy,d=rt._primitives.motion_changexby;
        if(!f._d5aCp5Glide){const w=(args,util)=>{if(!util.stackFrame.timer)window.d5aCp5Glides.push([util.target.getName(),Number(args.X),Number(args.Y),Number(args.SECS)]);return f(args,util)};w._d5aCp5Glide=true;rt._primitives.motion_glidesecstoxy=w;}
        if(!d._d5aCp5Dx){const w=(args,util)=>{const r=d(args,util);window.d5aCp5Dx.push([util.target.getName(),Number(args.DX),util.target.x]);return r};w._d5aCp5Dx=true;rt._primitives.motion_changexby=w;}}''')
    if code in {'S041','S042','S048','S049','S050','S073','S100','S140','S150','S280','S282','S334','S336','S341','S391','S392','S432','S470'}:
        page.evaluate('''()=>{window.d5bGlides=[];const rt=vm.runtime,f=rt._primitives.motion_glidesecstoxy;
        if(!f._d5bGlide){const w=(args,util)=>{if(!util.stackFrame.timer)window.d5bGlides.push([util.target.getName(),Number(args.X),Number(args.Y),Number(args.SECS),performance.now()]);return f(args,util)};w._d5bGlide=true;rt._primitives.motion_glidesecstoxy=w;}}''')
    if code=='S342':
        page.evaluate("""()=>{window.bookFlips=[];const rt=vm.runtime,f=rt._primitives.looks_switchcostumeto;
        if(!f._dBookFlip){const w=(args,util)=>{const ret=f(args,util);if(util.target.getName()==='Sách')window.bookFlips.push([util.target.x,util.target.currentCostume+1]);return ret};w._dBookFlip=true;rt._primitives.looks_switchcostumeto=w;}}""")
    if code=='S141':
        page.evaluate('''()=>{window.recordWaits=[];const rt=vm.runtime,f=rt._primitives.control_wait;
          if(!f._d5bPlayback){const w=(args,util)=>{const v=Object.values(rt.getTargetForStage().variables);const thu=v.find(x=>x.name==='Thu'),busy=v.find(x=>x.name==='Bận');if(thu&&busy&&Number(thu.value)===0&&Number(busy.value)===1&&!util.stackFrame.timer)window.recordWaits.push(Number(args.DURATION));return f(args,util)};w._d5bPlayback=true;rt._primitives.control_wait=w;}}''')
    if code=='S116':
        page.evaluate('''()=>{window.clockTurns=[];const rt=vm.runtime,f=rt._primitives.motion_turnright;
        if(!f._dClock){const w=(args,util)=>{if(util.target.getName()==='Kim dài')window.clockTurns.push({angle:Number(args.DEGREES),at:performance.now()});return f(args,util)};w._dClock=true;rt._primitives.motion_turnright=w;}}''')
    if code=='S180':
        page.evaluate('''()=>{window.carSteps=[];const rt=vm.runtime,f=rt._primitives.motion_movesteps;
        if(!f._dCar){const w=(args,util)=>{const ret=f(args,util);if(util.target.getName()==='Xe nhỏ')window.carSteps.push([util.target.x,util.target.y]);return ret;};w._dCar=true;rt._primitives.motion_movesteps=w;}}''')
    if code=='S146':
        page.evaluate('''()=>{window.frogJumps=[];const rt=vm.runtime,f=rt._primitives.motion_glidesecstoxy;
        if(!f._dFrog){const w=(args,util)=>{if(!util.stackFrame.timer&&util.target.getName()==='Ếch')window.frogJumps.push({x:Number(args.X),y:Number(args.Y),sec:Number(args.SECS),startX:util.target.x,startY:util.target.y});return f(args,util)};w._dFrog=true;rt._primitives.motion_glidesecstoxy=w;}}''')
    if code=='S140': timed_points={0:hit_point(names[0])}
    if code=='S470': timed_points={1:hit_point(names[1])}
    if code in {'S032','S040'}:
        timed_points={actor:hit_point(names[actor]) for actor in (0,1)}
    if code in {'S197','S290'}:
        timed_points={actor:hit_point(names[actor]) for actor in ((2,3) if code=='S197' else (0,1,3))}
    if code in {'S116','S148'}:
        timed_points={actor:hit_point(names[actor]) for actor in ([0] if code=='S116' else range(1,5))}
    if code in {'S128','S325','S340','S398'}:
        actors=(0,2) if code in {'S128','S325'} else range(4) if code=='S340' else (1,2,3,4)
        timed_points={actor:hit_point(names[actor]) for actor in actors}
    elif code=='S338':
        for actor in (1,2,3): hit_point(names[actor])
    elif code=='S344': hit_point(names[3])
    elif code in {'S372','S388'}:
        for actor in (range(2) if code=='S372' else range(3)):hit_point(names[actor])
    if shot_mid: shot(code,'start')
    import time
    began=time.monotonic(); held_elapsed=None
    if gesture['kind']=='drag':
        drag_path(gesture['path'],code if shot_mid else None)
    else:
        for i,step in enumerate(gesture['steps']):
            if 'drag' in step: drag_path(step['drag'])
            elif 'point' in step:
                page.mouse.click(*stage_xy(*step['point']))
                if code in {'S295','S483'}: page.wait_for_timeout(100)
                else: page.wait_for_timeout(200);pump(8)
                if code=='S200': wait_value('Bận',0,timeout=5000)
            elif 'delay' in step:
                if not (code=='S073' and gesture['expect']['Cửa']==1): page.wait_for_timeout(int(step['delay']*1000))
                if code in {'S100','S150'}: wait_value('Bận',0,timeout=5000)
            elif 'flagUntil' in step:
                h=step['flagUntil']
                for k in range(40):
                    if int(d2b_state(names,startx)[h['var']])==h['value']:break
                    start()
                assert int(d2b_state(names,startx)[h['var']])==h['value'],(code,'random flag draw')
            elif 'seek' in step:
                h=step['seek']
                for k in range(40):
                    before=d2b_state(names,startx)
                    if int(before[h['var']])==h['value']:break
                    hit_name(names[h['actor']]);page.wait_for_timeout(200);pump(8)
                    after=d2b_state(names,startx)
                    assert int(after['Mật'])-int(before['Mật'])==int(after['Lượt']),(code,before,after)
                assert int(d2b_state(names,startx)[h['var']])==h['value'],(code,'random award')
            elif 'hold' in step:
                h=step['hold'];page.mouse.move(*stage_xy(h['x'],h['y']));page.mouse.down()
                hold_started=time.monotonic()
                if shot_mid and not bug and code=='S275':
                    wait_value('Mực',2,timeout=3000); shot(code,'holding')
                for key,num in h['until'].items(): wait_value(key,num,timeout=5000)
                held_elapsed=time.monotonic()-hold_started;page.mouse.up();page.wait_for_timeout(250)
            elif 'burst' in step:
                b=step['burst'];pt=hit_point(names[b['actor']])
                for _ in range(b['count']):
                    page.mouse.click(*pt);page.wait_for_timeout(30)
            elif 'mouse' in step: page.mouse.move(*stage_xy(*step['mouse']))
            elif 'waitVar' in step:
                for key,num in step['waitVar'].items():
                    try:
                        if code=='S062' and key=='Chữ' and num==1: wait_say('Tin')
                        else: wait_value(key,num,timeout=22000 if code=='S338' else 14000 if code in {'S284','S329','S344'} else 12000 if code in {'S290','S138'} else 8000 if code in {'S483','S197','S248','S032'} else 3000)
                    except Exception:
                        if not bug: raise AssertionError((code,'waitVar',key,num,d2b_state(names,startx)))
            elif 'waitX' in step:
                page.wait_for_function("([name,x])=>Math.abs(vm.runtime.targets.find(t=>t.getName()===name).x-x)<0.1",arg=[names[step['waitX']['actor']],step['waitX']['x']],timeout=8000)
            else:
                actor=step['actor']
                if code=='S037' and actor==2:
                    # Click the visibly rotating petal, not the center common to every clone.
                    import math
                    ang=page.evaluate("()=>vm.runtime.targets.find(t=>t.isOriginal&&t.getName()==='Hoa').direction")
                    page.mouse.click(*stage_xy(46*math.sin(math.radians(ang)),46*math.cos(math.radians(ang))))
                    page.wait_for_timeout(200);pump(8)
                elif code=='S470':
                    pt=timed_points[1] if actor==1 else hit_point(names[0]);page.mouse.click(*pt);page.wait_for_timeout(70)
                elif code=='S140':
                    page.mouse.click(*timed_points[0]);page.wait_for_timeout(60)
                elif code in {'S032','S040'}:
                    page.mouse.click(*timed_points[actor]);page.wait_for_timeout(70)
                elif (code=='S197' and actor in (2,3)) or (code=='S290' and actor in (0,1,3)):
                    page.mouse.click(*timed_points[actor]);page.wait_for_timeout(70)
                elif code in {'S116','S148'}:
                    page.mouse.click(*timed_points[actor]);page.wait_for_timeout(70)
                elif code in {'S128','S325','S340','S398'}:
                    page.mouse.click(*timed_points[actor]);page.wait_for_timeout(120 if code!='S128' else 75)
                elif code=='S338' and actor==3 or code=='S344' and actor==0:
                    # These solid centered controls move/change pose in the timed round.
                    page.mouse.click(*stage_xy(*pos(names[actor])[:2]))
                    page.wait_for_timeout(75)
                elif code=='S073' and gesture['expect']['Cửa']==1:
                    hit_name(names[actor])
                    page.wait_for_function('()=>window.d5bGlides.length>=1',timeout=5000)
                elif code in {'S338','S344','S372','S388'}:
                    hit_name(names[actor]);page.wait_for_timeout(75)
                else:
                    hit_name(names[actor])
                    page.wait_for_timeout(150)
                    pump(8)
                    if code=='S200': wait_value('Bận',0,timeout=5000)
            if shot_mid and i==0 and code not in {'S140','S470','S141','S073','S338','S344','S372','S388','S295','S483','S128','S325','S340','S398','S116','S148','S032','S040'}: shot(code,'mid')
    # Allow actual timed animation/broadcasts to complete, not just click dispatch.
    if bug:
        page.wait_for_timeout(1800)
        if code=='S073':
            g=page.evaluate('window.d5bGlides');assert len(g)>=2 and g[1][4]-g[0][4]<570,(code,'fault not concurrent',g)
        assert d2b_matches(names,startx,gesture['expect']), (code,'bug matched good')
    else:
        import time
        deadline=time.monotonic()+14 if code in {'S284','S329','S338','S344'} else time.monotonic()+8
        while True:
            bad=d2b_matches(names,startx,gesture['expect'])
            if not bad:
                if code=='S123':
                    seq=page.evaluate('window.cp5Signals')
                    wanted=[[60,0],[60,0],[60,80],[60,80]] if gesture['expect']['Đổi']==1 else [[60,0]]*4
                    if len([x for x in gesture['steps'] if x.get('actor')==2])==2: wanted=[[60,0],[60,0],[60,80],[60,80]]+wanted
                    assert seq==wanted,(code,seq,wanted)
                    print(code,'actual visual pulses',len(seq),flush=True)
                if code=='S138':
                    seq=page.evaluate('window.cp5Signals');count=gesture['expect']['Đã rơi']
                    durations=[float(x) for x in gesture['expect']['list'].split(',')]
                    if len([x for x in gesture['steps'] if x.get('actor')==0])==2:
                        assert len(seq)==14,(code,seq)
                        seq=seq[-count:]
                    assert len(seq)==count,(code,seq,count)
                    assert all(seq[i]-seq[i-1]>=durations[i]*1000-100 for i in range(1,count)),(code,seq,durations)
                    print(code,'actual raindrop intervals',count,flush=True)
                if code=='S191' and gesture['expect'].get('Khép')==1:
                    pts=[x['point'] for x in gesture['steps'] if 'point' in x]
                    pts=list(dict.fromkeys(tuple(x) for x in pts))
                    path=[(0,-80)]+pts+[(0,80)]+[(-x,y) for x,y in reversed(pts)]+[(0,-80)]
                    got=page.evaluate('window.penLines')
                    expected=[list(a+b) for a,b in zip(path,path[1:])]
                    assert len(got)==len(expected) and all(all(abs(x-y)<1.1 for x,y in zip(a,b)) for a,b in zip(got,expected)),(code,got,expected)
                    print(code,'actual mirrored segments',len(got),flush=True)
                if code=='S192' and gesture['expect'].get('Ô',0):
                    exp=gesture['expect'];segs=page.evaluate('window.penLines')
                    expected=[[-64+40*c,60-40*r,-56+40*c,60-40*r] for r in range(exp['Hàng']) for c in range(exp['Cột'])]
                    assert len(segs)==len(expected)+2 and all(all(abs(x-y)<.1 for x,y in zip(a,b)) for a,b in zip(segs[:len(expected)],expected)),(code,segs,expected)
                    print(code,'actual intersection cells',len(expected),flush=True)
                if code=='S349':
                    g=page.evaluate('window.d5aCp4Glides');ex=gesture['expect']
                    wanted=[-30,-70,-10] if ex['Đích']=='Gần bến' else [-60,-100,-70] if ex['Đích']=='Xa bến' else [-30,-40] if ex['Đích']=='Xoáy' else [-30]
                    want=[[names[0],x,-100+65*(i+1),.4] for i,x in enumerate(wanted)]
                    assert g==want,(code,g,want)
                    print(code,'actual three wind-zone glides',len(g),flush=True)
                if code=='S350':
                    g=page.evaluate('window.d5aCp4Glides');ex=gesture['expect']
                    # Every pickup/return visits the requested shelf, then the desk.
                    shelves=[] if ex['Sai']==3 else [0,0,-125,-125] if ex['Xong']==2 else [0,0]
                    want=[]
                    for x in shelves:want.extend([[names[1],x,-10,.3],[names[1],170,-115,.3]])
                    assert g==want,(code,g,want)
                    print(code,'actual library shelf visits',len(shelves),flush=True)
                if code=='S399':
                    g=page.evaluate('window.d5aCp4Glides')
                    want=[]
                    for x in [-75,40,155]:want.extend([[names[1],x,10,.35],[names[0],x,-45,.3]])
                    assert g==want,(code,g,want)
                    print(code,'actual linked stop arrivals',len(g),flush=True)
                if code=='S400':
                    ids=[int(i) for i in gesture['expect']['list'].split(',') if i]
                    segs=page.evaluate('window.penLines');cs=page.evaluate('window.penColors')
                    want=[]
                    for i in ids:
                        r=(i-1)//2+1;c=(i-1)%2+1;x=80*c-120;y=125-50*r
                        want.append([x-12,y,x+12,y])
                    assert len(segs)==len(want) and all(all(abs(x-y)<.1 for x,y in zip(a,b)) for a,b in zip(segs,want)),(code,segs,want)
                    assert len(cs)==len(ids),(code,cs,ids)
                    for c,i in zip(cs,ids):
                        rgb=[75/255,214/255,219/255] if i<=4 else [1,211/255,90/255]
                        assert len(c)>=3 and max(abs(a-b) for a,b in zip(c,rgb))<.12,(code,c,rgb)
                    print(code,'actual cell locations and team colors',len(ids),flush=True)
                if code=='S422':
                    g=page.evaluate('window.d5aCp5Glides');dxs=page.evaluate('window.d5aCp5Dx');n=gesture['expect']['Nghỉ']
                    want=[[names[0],-100,-35,.45],[names[0],-60+10*n,-35,.45]]
                    assert g==want and dxs==[[names[0],10,-100+10*(i+1)] for i in range(n)],(code,g,dxs,want)
                    print(code,'actual row/drift segments',n,flush=True)
                if code=='S430':
                    g=page.evaluate('window.d5aCp5Glides');b=gesture['expect']['Bước']
                    want=[[names[0],-60+b*(i+1),-30,.3] for i in range(3)]
                    assert g==want,(code,g,want)
                    print(code,'actual upstream segments',len(g),flush=True)
                if code=='S489':
                    ls=page.evaluate('window.penLines');cs=page.evaluate('window.penColors');statuses=gesture['expect']['list'].split(',')
                    want=[[-80+25*i,30,-55+25*i,30] for i in range(8)]
                    assert len(ls)==8 and all(all(abs(x-y)<.1 for x,y in zip(a,b)) for a,b in zip(ls,want)),(code,ls,want)
                    assert len(cs)==8,(code,cs)
                    for c,status in zip(cs,statuses):
                        rgb=[191/255,101/255,92/255] if status=='Bận' else [75/255,184/255,160/255]
                        assert len(c)>=3 and max(abs(a-b) for a,b in zip(c,rgb))<.12,(code,c,rgb)
                    print(code,'actual merged 8 colored slots',flush=True)
                if code=='S493':
                    g=page.evaluate('window.d5aCp5Glides');ex=gesture['expect'];nums=[int(i) for i in ex['list'].split(',')]
                    want=[[names[1],[-135,-45,45,135][n-1],-17,.35] for n in nums]
                    assert g==want,(code,g,want)
                    rr=page.evaluate("()=>{const v=Object.values(vm.runtime.getTargetForStage().variables);return [v.find(o=>o.name==='Rảnh').value,v.find(o=>o.name==='Lịch').value]}")
                    ready=[[13,7,9],[23],[6,6,6,9]][ex['Mẫu']-1]
                    logs=[['0>6','2>7','5>9','8>13'],['0>6','6>11','12>16','18>23'],['0>6','1>6','2>6','4>9']][ex['Mẫu']-1]
                    assert [int(x) for x in rr[0]]==ready and rr[1]==logs,(code,rr,ready,logs)
                    print(code,'actual bay arrivals and turnaround',len(g),flush=True)
                if code=='S470':
                    ex=gesture['expect'];g=page.evaluate('window.d5bGlides');n=sum(step.get('actor')==0 for step in gesture['steps'])
                    assert [r[:4] for r in g]==[[names[0],140,0,.3]]*n,(code,g)
                    before=float(value('Trước'));delta=float(value('Cải thiện'))
                    assert .3<before<3.5 and (n==1 and delta==0 or n==2 and abs(delta)>.15),(code,before,delta)
                    print(code,'actual first and delta seconds',before,delta,flush=True)
                if code=='S431':
                    ex=gesture['expect'];lines=page.evaluate('window.penLines')
                    expected=[[-135+30*i,35,-117+30*i,35] for i in range(ex['Điện A'])]+[[-135+30*i,-45,-117+30*i,-45] for i in range(ex['Điện B'])]
                    assert len(lines)==len(expected) and all(all(abs(x-y)<.1 for x,y in zip(a,b)) for a,b in zip(lines,expected)),(code,lines,expected)
                    print(code,'actual electricity strokes',len(lines),flush=True)
                if code=='S500':
                    ex=gesture['expect'];assert list(pos(names[6])[:2])==[ex['seventhX'],ex['seventhY']],(code,pos(names[6]))
                    print(code,'actual cover coordinates',pos(names[6])[:2],flush=True)
                if code=='S140' and gesture['expect']['Gõ']==2:
                    ex=gesture['expect'];gl=page.evaluate('window.d5bGlides');assert [r[:4] for r in gl]==[[names[1],140,0,ex['Nhịp']]],(code,gl)
                    interval=float(value('Khoảng'));err=float(value('Lệch'));assert ((interval<.9)==(ex['Nhịp']==.6)) and err<.5,(code,interval,err)
                    print(code,'actual measured gap and glide',interval,ex['Nhịp'],err,flush=True)
                if code=='S141':
                    e=gesture['expect'];actual=page.evaluate('window.recordWaits');need=[.28*int(v.split(':')[1]) for v in e['list'].split(',') if v]
                    assert len(actual)==len(need) and all(abs(a-b)<.01 for a,b in zip(actual,need)),(code,actual,need)
                    print(code,'actual playback intervals',actual,flush=True)
                if code=='S149':
                    ex=gesture['expect'];source=page.evaluate("()=>Object.values(vm.runtime.getTargetForStage().variables).find(v=>v.name==='GốcL').value")
                    assert [int(x) for x in source]==[ex['Gốc']+k*ex['Bước'] for k in range(3)],(code,source,ex)
                    actual=[pos(names[i])[1] for i in (0,3,4)];assert actual==[-58+18*(ex['Gốc']+ex['Dịch']+i*ex['Bước']) for i in range(3)],(code,actual)
                    print(code,'actual visual spacing',actual,flush=True)
                if code=='S150':
                    ex=gesture['expect'];gl=page.evaluate('window.d5bGlides');x,y=-145,-70;wanted=[]
                    for a in ex['list'].split(',') if ex['list'] else []:
                        h,d=map(int,a.split(':'));x+=40*d if h==1 else 0;y+=40*d if h==2 else 0;wanted.append([names[0],x,y,.3])
                    assert [r[:4] for r in gl]==wanted,(code,gl,wanted)
                    print(code,'actual decoded course',len(wanted),flush=True)
                if code=='S172':
                    ex=gesture['expect'];n=ex['Nét'];segments=page.evaluate('window.penLines')
                    assert segments==[[-120+2*n*k,0,-120+2*n*k+n,0] for k in range(120//n)],(code,segments)
                    print(code,'actual separated dashes',len(segments),flush=True)
                if code=='S173':
                    import math
                    ex=gesture['expect'];lines=page.evaluate('window.penLines');expected=[(-160+20*k,ex['Cao']*math.sin(math.radians(45*k))) for k in range(17)]
                    assert len(lines)==16 and all(all(abs(a-b)<.2 for a,b in zip(l,expected[k]+expected[k+1])) for k,l in enumerate(lines)),(code,lines)
                    print(code,'actual wave points',len(expected),flush=True)
                if code=='S182':
                    ex=gesture['expect'];n=ex['Cỡ'];pts=[(-n/2,-60),(-n/2,n-60),(n/2,n-60),(n/2,-60),(-n/2,-60)]
                    roof=[(-n/2,n-60),(0,1.5*n-60),(n/2,n-60)]
                    want=[p+q for p,q in list(zip(pts,pts[1:]))+list(zip(roof,roof[1:]))];actual=page.evaluate('window.penLines')
                    assert len(actual)==6 and all(all(abs(a-b)<.1 for a,b in zip(l,r)) for l,r in zip(actual,want)),(code,actual,want)
                    print(code,'actual wall and roof joints',len(actual),flush=True)
                if code=='S230':
                    ex=gesture['expect'];lines=page.evaluate('window.penLines')
                    want=[[-110+23*j,75-42*i,-107+23*j,75-42*i] for i in range(ex['Luống']) for j in range(2*(i+1))]
                    assert lines==want,(code,lines,want)
                    print(code,'actual rows and plant count',len(lines),flush=True)
                if code=='S232':
                    ex=gesture['expect'];lines=page.evaluate('window.penLines');y=-75+6*ex['Vòi 1']
                    want=[[0,-75,0,y],[0,y,0,45]]
                    assert len(lines)==2 and all(all(abs(a-b)<.1 for a,b in zip(l,r)) for l,r in zip(lines,want)),(code,lines,want)
                    print(code,'actual measured volumes',ex['Vòi 1'],ex['Vòi 2'],flush=True)
                if code=='S334':
                    g=page.evaluate('window.d5bGlides');want={names[2]:[0,110],names[3]:[-110,0],names[4]:[0,-110]}
                    for n,xx in want.items(): assert [r[1] for r in g if r[0]==n]==xx,(code,n,g)
                    print(code,'actual three swaps',len(g),flush=True)
                if code=='S336':
                    g=page.evaluate('window.d5bGlides');want=[[names[st['actor']],[-130,0,130][st['actor']-2],-90,.3] for st in gesture['steps'] if 'actor' in st]
                    assert [r[:4] for r in g]==want,(code,g,want)
                    print(code,'actual falling fruits',len(g),flush=True)
                if code=='S341':
                    g=page.evaluate('window.d5bGlides');ax,ay=gesture['steps'][0]['drag'][-1];want=[[names[2],ax+dx,ay+dy,.25] for dx,dy in [(25,0),(-25,0),(0,25),(0,-25)]]
                    assert [r[:4] for r in g]==want,(code,g,want)
                    assert abs(d2b_state(names,startx)['penLength']-25)<.11,(code,'tether')
                    print(code,'actual mooring and four currents',len(g),flush=True)
                if code=='S342':
                    flips=page.evaluate('window.bookFlips');m={-175:2,-105:3,-35:4,35:3,105:2,175:4}
                    expected=[];first=None
                    for st in gesture['steps']:
                        if 'point' not in st:continue
                        x=st['point'][0]
                        if x==first:continue
                        expected.append([x,m[x]])
                        first=x if first is None else None
                    assert [r for r in flips if r[1]>1]==expected,(code,flips,expected)
                    print(code,'actual face flips',len(expected),flush=True)
                if code=='S391':
                    g=page.evaluate('window.d5bGlides');ex=gesture['expect'];n=len(ex['list'].split(',')) if ex['list'] else 0
                    prev=len(ex.get('previousList','').split(',')) if ex.get('previousList') else 0
                    want=[0,140,195][:prev]+[0,140,195][:n]
                    assert [r[1] for r in g]==want,(code,g,want)
                    print(code,'actual station route',want,flush=True)
                if code=='S392':
                    ex=gesture['expect'];g=page.evaluate('window.d5bGlides');boat=-20;floatx=80;ys=-90;want=[];other=[]
                    for row in ex['list'].split(','):
                        w,b=map(int,row.split(':'));boat+=w+b;floatx+=w;ys+=45;want.append([names[0],boat,ys,.3]);other.append([names[2],floatx,ys,.3])
                    assert [r[:4] for r in g if r[0]==names[0]]==want and [r[:4] for r in g if r[0]==names[2]]==other,(code,g)
                    print(code,'actual boat and buoy routes',len(want),flush=True)
                if code=='S280':
                    ex=gesture['expect'];g=page.evaluate('window.d5bGlides')
                    assert len(g)==(1 if ex['Nới']==0 else 0),(code,g)
                    if g: assert g[0][1:4]==[ex['x'],100,.5],(code,g)
                    print(code,'actual gap gate',ex['Khe'],flush=True)
                if code=='S282':
                    ex=gesture['expect'];g=page.evaluate('window.d5bGlides')
                    assert len(g)==1 and g[0][1:4]==[ex['thirdX'],55 if ex['thirdX']==150 else 60,.3],(code,g)
                    print(code,'actual delivery route',g[0][1:3],flush=True)
                if code=='S199' and gesture['expect']['Điểm']>1:
                    import math
                    ex=gesture['expect'];raw=page.evaluate("()=>{const v=Object.values(vm.runtime.getTargetForStage().variables);return ['XX','YY'].map(n=>v.find(o=>o.name===n&&o.type==='list').value)}");pts=list(zip(*raw));n=ex['Phần'];want=[]
                    for j in range(n):
                        a=j*2*math.pi/n;rot=[(float(x)*math.cos(a)-float(y)*math.sin(a),float(x)*math.sin(a)+float(y)*math.cos(a)) for x,y in pts]
                        want.extend(p+q for p,q in zip(rot,rot[1:]))
                    lines=page.evaluate('window.penLines');assert len(lines)==len(want) and all(all(abs(a-b)<.1 for a,b in zip(l,r)) for l,r in zip(lines,want)),(code,lines,want)
                    print(code,'actual rotated free points',len(lines),flush=True)
                if code=='S200':
                    ex=gesture['expect'];li=list(map(int,ex['list'].split(',')));lines=page.evaluate('window.penLines');colors=page.evaluate('window.penColors')
                    want=[[-76+(i%3)*70,35-(i//3)*70,-64+(i%3)*70,35-(i//3)*70] for i,c in enumerate(li) if c]
                    rgb=[(64,142,173) if c==1 else (227,161,90) for c in li if c];actual=[tuple(round(v*255) for v in c[:3]) for c in colors]
                    assert lines==want and len(actual)==len(rgb) and all(all(abs(a-b)<=1 for a,b in zip(c,d)) for c,d in zip(actual,rgb)),(code,lines,want,actual,rgb)
                    print(code,'actual reconstructed pixels and colors',len(lines),flush=True)
                if code=='S041':
                    ex=gesture['expect'];gl=page.evaluate('window.d5bGlides')
                    ball=[r[:4] for r in gl if r[0]==names[2]]
                    want=[[names[2],100,65,.35],[names[2],-100,65,.35]]*ex['Lượt']
                    assert ball==want,(code,ball,want)
                    for j in range(ex['Lượt']):
                        who=names[j%2];steps=[r[:4] for r in gl if r[0]==who]
                        assert [who,-100,-85,.2] in steps and [who,100,-85,.35] in steps,(code,steps)
                    print(code,'actual ball passes and rear route',ex['Lượt'],flush=True)
                if code=='S042':
                    ex=gesture['expect'];gl=[r[:4] for r in page.evaluate('window.d5bGlides')]
                    w,h=ex['Rộng'],ex['Cao'];gx=w-140;gy=h-60
                    want=[[names[0],gx,-60,w/200],[names[0],gx,gy,h/200],[names[0],-140,gy,w/200],[names[0],-140,-60,h/200]]
                    assert gl==want,(code,gl,want)
                    print(code,'actual four edges and timed route',sum(r[3] for r in gl),flush=True)
                if code=='S048':
                    ids=[int(i) for i in gesture['expect']['list'].split(',') if i]
                    gl=page.evaluate('window.d5bGlides')
                    if len(ids)==3:assert [r[1:3] for r in gl]==[[[-120,0,120][i-1],10] for i in ids]+[[180,65]],(code,gl,ids)
                    print(code,'actual leaf hops',len(gl),flush=True)
                if code=='S049':
                    ex=gesture['expect'];g=page.evaluate('window.d5bGlides');ids=[int(x) for x in ex['list'].split(',') if x]
                    assert len(g)==6 and [r[1] for r in g[1::2]]==ids and [r[2] for r in g]==[-10,-70,-30,-70,-50,-70],(code,g,ids)
                    print(code,'actual bounce arcs and ground marks',len(ids),flush=True)
                if code=='S050' and gesture['expect']['Đã về']==1:
                    ex=gesture['expect'];g=page.evaluate('window.d5bGlides');pts=[(-100,-70)]
                    for d in ex['list'].split(','):
                        k,n=map(int,d.split(':'));x,y=pts[-1];pts.append((x+[1,0,-1,0][k-1]*n,y+[0,1,0,-1][k-1]*n))
                    assert [r[1:3] for r in g]==[list(p) for p in reversed(pts[:-1])],(code,g,pts)
                    print(code,'actual inverse route',len(g),flush=True)
                if code=='S073' and gesture['expect']['Cửa']==1:
                    g=page.evaluate('window.d5bGlides');assert len(g)==1 and g[0][:4]==[names[3],-20,-55,.65],(code,g)
                if code=='S073' and gesture['expect']['Cửa']==0:
                    g=page.evaluate('window.d5bGlides')
                    for a,b in zip(g[::2],g[1::2]):
                        assert a[:4]==[names[3],-20,-55,.65] and b[:4]==[names[0],140,-65,.65] and b[4]-a[4]>=570,(code,g)
                    print(code,'actual sequential boarding',len(g),flush=True)
                if code=='S100':
                    ex=gesture['expect'];v=page.evaluate("()=>{const v=Object.values(vm.runtime.getTargetForStage().variables);return ['A','B','Chờ'].map(n=>v.find(x=>x.name===n&&x.type==='list').value)}")
                    log=ex['list'].split(',') if ex['list'] else []
                    inboxA=[x for x in log if x.startswith('B>A ')];inboxB=[x for x in log if x.startswith('A>B ')]
                    req={int(x.split('#')[1]) for x in log if 'Gửi' in x};reply={int(x.split('#')[1]) for x in log if 'Trả' in x}
                    assert v[0]==inboxA and v[1]==inboxB and [int(i) for i in v[2]]==sorted(req-reply),(code,v,log)
                    print(code,'actual inbox and outstanding threads',len(req-reply),flush=True)
                if code=='S040':
                    waves=page.evaluate('window.waveEvents')
                    n=6 if len([x for x in gesture['steps'] if x.get('actor')==0])==2 else 3
                    assert [x[0] for x in waves]==['Lá A','Lá B','Lá C']*(n//3),(code,waves)
                    gap=gesture['expect']['Nhịp']*300
                    for i in range(0,n,3):
                        assert all(waves[j+1][1]-waves[j][1]>=gap-80 for j in [i,i+1]),(code,gap,waves)
                    print(code,'actual wave arrivals',n,flush=True)
                if code=='S347':
                    page.wait_for_timeout(500)
                    assert not d2b_matches(names,startx,gesture['expect']),(code,'refreshed list')
                if code=='S348':
                    glides=page.evaluate('window.cp4Glides')
                    xya=[[-55,0,.25],[65,30,.25],[175,-77,.25]]
                    xyb=[[-100,-65,.25],[-35,-30,.25],[35,-65,.25],[105,-30,.25],[175,-77,.25]]
                    ex=gesture['expect']
                    want=xya+xyb if ex.get('A còn')==5 and ex.get('B còn')==8 else xya[:2] if ex.get('Bước')==2 else xyb[:4] if ex.get('Bước')==4 else xya
                    assert glides==want,(code,glides,want)
                    print(code,'actual route steps',len(glides),flush=True)
                if code=='S386':
                    glides=page.evaluate('window.cp4Glides')
                    want=[[-175,35,.3],[175,35,.8],[175,-112,.3]] if gesture['expect'].get('Qua')==1 else []
                    assert glides==want,(code,glides,want)
                if code=='S384':
                    flashes=page.evaluate('window.cp4Flashes');want=[1,4,3,4]
                    if gesture['expect'].get('Kỷ lục')==3:want += [1,4,3,4,2,4]
                    assert [f[0] for f in flashes]==want,(code,flashes,want)
                    assert all(.30<=(flashes[i+1][1]-flashes[i][1])/1000<=2.0 for i in range(0,len(flashes),2)),(code,flashes)
                    print(code,'actual light sequence',want,flush=True)
                if code=='S242':
                    import math
                    paths=page.evaluate('window.penLines');colors=page.evaluate('window.penColors')
                    assert len(paths)==gesture['expect'].get('lines',0),(code,paths)
                    origins=[]
                    for i in range(0,len(paths),4):
                        cell=paths[i:i+4]
                        assert len(cell)==4 and all(math.dist(cell[j][2:4],cell[(j+1)%4][:2])<.11 and abs(math.dist(cell[j][:2],cell[j][2:4])-28)<.11 for j in range(4)),(code,cell)
                        origins.append(tuple(round(q,1) for q in cell[0][:2]))
                    assert len(set(origins))==len(origins),(code,origins)
                    if origins:
                        assert len(set(tuple(round(v,3) for v in c) for c in colors))==gesture['expect']['Lớp'],(code,colors)
                    print(code,'actual unique closed square cells',len(origins),flush=True)
                if code=='S249':
                    page.wait_for_timeout(500) # allow list monitor to repaint after the tight numeric loop
                    assert not d2b_matches(names,startx,gesture['expect']),(code,'state after repaint')
                if code=='S248':
                    state=d2b_state(names,startx)
                    assert 0<=float(state['Nước'])<=12 and 6+float(state['Tổng vào'])-float(state['Tổng ra'])-float(state['Tràn'])==float(state['Nước']),(code,state)
                if code=='S290':
                    state=d2b_state(names,startx)
                    assert float(state['Tới'])-float(state['Nhận'])==float(state['Chờ']) and float(state['Dài nhất'])>=float(state['Chờ']),(code,state)
                if code=='S130':
                    ev=page.evaluate('window.signalEvents')
                    assert len(ev)==gesture['expect']['Lượt sáng'],(code,ev)
                    if 'Ếch bật' in gesture['expect']:
                        assert ev.count('Ếch')==2*gesture['expect']['Ếch bật'] and ev.count('Cá')==2*gesture['expect']['Cá bật'],(code,ev)
                    print(code,'actual visual pulses',ev,flush=True)
                if code=='S132':
                    ev=page.evaluate('window.signalEvents')
                    assert ev==[[('Thỏ' if i%2 else 'Rùa'),i]+([] if i%2 else [90]) for i in range(1,gesture['expect']['Phách']+1)],(code,ev)
                    print(code,'actual alternating moves',ev,flush=True)
                if code=='S136':
                    ev=page.evaluate('window.signalEvents');n=gesture['expect']['Số phách']
                    assert len(ev)==2*n and sorted(ev)==sorted([[who,i,2 if i%mod==0 else 1] for who,mod in [('Trống trầm',3),('Trống cao',2)] for i in range(1,n+1)]),(code,ev)
                    print(code,'actual two drum states',n,'ticks',flush=True)
                if code=='S167':
                    import math
                    paths=page.evaluate('window.penLines').copy()
                    paths=[r for r in paths if math.hypot(r[2]-r[0],r[3]-r[1])>.01]
                    assert len(paths)%2==0 and len(paths)>0,(code,paths)
                    for a,b in zip(paths[::2],paths[1::2]):
                        assert abs(a[0]-b[0])<.11 and abs(a[2]-b[2])<.11 and abs(b[1]-a[1]-40)<.11 and abs(b[3]-a[3]-40)<.11,(code,a,b)
                    print(code,'actual parallel segment pairs',len(paths)//2,flush=True)
                if code=='S196':
                    import math
                    paths=page.evaluate('window.penLines')
                    for i in range(0,len(paths),4):
                        part=paths[i:i+4]
                        assert len(part)==4 and all(math.dist(part[j][2:4],part[(j+1)%4][:2])<.11 for j in range(4)),(code,paths)
                        if gesture['expect']['Báo']=='Khép kín':
                            length=[160,160-gesture['expect']['Rộng'],160+gesture['expect']['Rộng']][i//4]
                            assert all(abs(math.dist(r[:2],r[2:])-length)<.11 for r in part),(code,part)
                    print(code,'actual closed paths',len(paths)//4,flush=True)
                if code=='S197' and gesture['expect'].get('Gặp')==1:
                    state=d2b_state(names,startx)
                    assert abs(float(state['R1'])+float(state['R2'])-140)<.01 and abs(float(state['R1'])-70-state['seventhX'])<.01,(code,state)
                    print(code,'actual tangent radii and marker',state['R1'],state['R2'],state['seventhX'],flush=True)
                if code=='S021':
                    import math
                    ev=page.evaluate('window.orbitPoints')
                    n=sum(1 for step in gesture['steps'] if step.get('actor')==2)
                    assert len(ev)==12*n and all(abs(math.hypot(*xy)-80)<.01 for xy in ev),(code,ev)
                    for j in range(1,len(ev)):
                        assert abs(math.dist(ev[j-1],ev[j])-2*80*math.sin(math.pi/12))<.01,(code,ev)
                    print(code,'actual orbit radius 80',len(ev),'points',flush=True)
                if code=='S028':
                    ev=page.evaluate('window.crossGlides')
                    assert len(ev)==4 and all(v[1:3]==[0,0] for v in ev[:2]) and abs(ev[0][3]-ev[1][3])<100,(code,ev)
                    print(code,'actual simultaneous midpoint',round(abs(ev[0][3]-ev[1][3]),2),'ms',flush=True)
                if code=='S247' and gesture['expect'].get('Xe',0)>0:
                    ev=page.evaluate('window.realGlides')
                    assert len(ev)==2*gesture['expect']['Xe'] and all(v==([90,5,.45] if j%2==0 else [165,5,.25]) for j,v in enumerate(ev)),(code,ev)
                    print(code,'actual departure glides',len(ev)//2,flush=True)
                    page.wait_for_timeout(400)
                if code=='S273' and gesture['expect'].get('Nảy')==3:
                    ev=page.evaluate('window.realGlides'); h=gesture['expect']['Cao']
                    want=[-100,-100+h/2,-100,-100+h/4,-100,-100+h/8,-100]
                    assert len(ev)==7 and all(abs(v[1]-y)<.01 and v[0]==0 for v,y in zip(ev,want)),(code,ev,want)
                    print(code,'actual bounce heights',[h/2,h/4,h/8],flush=True)
                if code=='S296':
                    ev=page.evaluate('window.fishMoves')
                    for e in ev:
                        assert (e['step']==15 and abs(e['after']-e['before']-15)<.11) or (e['step']==25 and abs(e['before']-e['after']-25)<.11),(code,e)
                    print(code,'actual fish follow/separate counts',sum(e['step']==25 for e in ev),sum(e['step']==15 for e in ev),flush=True)
                    if gesture['expect'].get('Đàn')==3: shot(code,'arrived-full')
                if code=='S297':
                    ls=page.evaluate('window.penLines')
                    assert ls==[[-150,90,150,90],[150,90,150,-90],[150,-90,-150,-90],[-150,-90,-150,90]],(code,ls)
                if code=='S116' and gesture['expect'].get('Còn')==0:
                    ev=page.evaluate('window.clockTurns')
                    assert len(ev)==4 and all(e['angle']==90 for e in ev),(code,ev)
                    gap=[(ev[j+1]['at']-ev[j]['at'])/1000 for j in range(3)]
                    assert all(.49<=v<=1.0 for v in gap),(code,gap)
                    print(code,'actual visual tick gaps', [round(v,2) for v in gap],flush=True)
                if code=='S146' and gesture['expect'].get('Tổng',0)>0:
                    import math
                    ev=page.evaluate('window.frogJumps')
                    assert len(ev)==len(gesture['expect']['list'].split(',')),(code,ev)
                    for e in ev: assert abs(e['sec']-math.hypot(e['x']-e['startX'],e['y']-e['startY'])/120)<.001,(code,e)
                    print(code,'actual glides by distance',[round(e['sec'],3) for e in ev],flush=True)
                    page.wait_for_timeout(450)
                if code=='S148' and gesture['expect'].get('Bận')==1:
                    sampled=float(d2b_state(names,startx)['Đang'])
                    assert .6<=sampled<=1.3,(code,sampled)
                    print(code,'live timer shown',sampled,flush=True)
                if code=='S179':
                    import math
                    ls=page.evaluate('window.penLines'); cs=page.evaluate('window.penColors')
                    assert len(ls)==13 and len(cs)==13,(code,ls,cs)
                    left,right=sorted([ls[0][0],ls[0][2]]); step=(right-left)/4
                    for j in range(4):
                        g=ls[1+j*3:4+j*3]
                        x,y=g[0][:2]; assert abs(x-(left+(j+.5)*step))<.11 and abs(y-50)<.11,(code,g)
                        assert all(abs(math.hypot(z[2]-z[0],z[3]-z[1])-20)<.11 for z in g),(code,g)
                        assert math.hypot(g[-1][2]-x,g[-1][3]-y)<.11,(code,g)
                        assert all(c==cs[1+j*3] for c in cs[1+j*3:4+j*3]),(code,cs)
                    # Scratch re-quantizes RGB on each hue change. The two hue families must alternate,
                    # with small RGB quantization drift, never converge to the same visible color.
                    diff=lambda a,b:max(abs(x-y) for x,y in zip(a,b))
                    assert cs[1] and diff(cs[1],cs[7])<=.1 and diff(cs[4],cs[10])<=.1 and all(diff(cs[a],cs[b])>=.8 for a,b in [(1,4),(4,7),(7,10)]),(code,cs)
                    print(code,'four equal equilateral flags, alternating colors',flush=True)
                if code=='S180' and gesture['expect'].get('Bước')==6:
                    ls=page.evaluate('window.penLines'); points=page.evaluate('window.carSteps')
                    assert len(ls)==len(points)==6,(code,ls,points)
                    assert all(abs(z[2]-p[0])<.11 and abs(z[3]-p[1])<.11 for z,p in zip(ls,points)),(code,ls,points)
                    print(code,'six actual car steps coincide with pen path',flush=True)
                if code=='S181':
                    import math
                    ls=page.evaluate('window.penLines'); cx=gesture['expect']['X']
                    assert len(ls)==36,(code,ls)
                    for j in range(3):
                        g=ls[12*j:12*j+12]; radius=20*(j+1)
                        assert all(abs(math.hypot(x-cx,y)-radius)<.11 for z in g for x,y in (z[:2],z[2:])),(code,g)
                        assert math.hypot(g[-1][2]-g[0][0],g[-1][3]-g[0][1])<.11,(code,g)
                    print(code,'three concentric closed rings r20/40/60',flush=True)
                if code=='S188':
                    ls=page.evaluate('window.penLines'); q=gesture['expect']
                    cols,rows,sz=q['Cột'],q['Hàng'],q.get('Ô',40)
                    for i,z in enumerate(ls[:cols+1]):
                        assert all(abs(a-b)<.11 for a,b in zip(z,[-120+i*sz,80,-120+i*sz,80-rows*sz])),(code,z)
                    for i,z in enumerate(ls[cols+1:]):
                        assert all(abs(a-b)<.11 for a,b in zip(z,[-120,80-i*sz,-120+cols*sz,80-i*sz])),(code,z)
                    print(code,'actual full rectangles',cols,rows,flush=True)
                if code=='S189':
                    ls=page.evaluate('window.penLines'); cs=page.evaluate('window.penColors'); water=gesture['expect']['Nước']
                    assert len(ls)==len(cs)==7,(code,ls,cs)
                    for i in range(3):
                        a,b=ls[1+2*i:3+2*i]
                        assert abs(a[1]+b[1]-2*water)<.11 and abs((a[2]-a[0])-(b[2]-b[0])-30)<.11,(code,a,b)
                    assert cs[2] and len({tuple(cs[j]) for j in (2,4,6)})==3,(code,cs)
                    print(code,'three correctly reflected, shortening and distinct lighter strokes',flush=True)
                if code=='S038':
                    distances=[int(n) for n in gesture['expect']['list'].split(',')]
                    moves=page.evaluate('window.gearMoves')[-3*len(distances):]
                    assert len(moves)==3*len(distances),(code,moves)
                    assert all(abs(m['dx']-distances[j//3]/3)<.01 for j,m in enumerate(moves)),(code,moves)
                    print(code,'actual gear displacements',[round(m['dx'],2) for m in moves],flush=True)
                if code=='S120' and gesture['expect'].get('Ô')==4:
                    ev=page.evaluate('window.timedVisualEvents')
                    assert len(ev)==4,(code,ev)
                    gap=[(ev[i+1]['at']-ev[i]['at'])/1000 for i in range(3)]
                    assert all(.45<=g<=1.2 for g in gap),(code,gap)
                    print(code,'visual slot gaps', [round(g,2) for g in gap],flush=True)
                if code=='S128' and gesture['expect'].get('Sau')==3:
                    ev=page.evaluate('window.timedVisualEvents')
                    a=[e['at'] for e in ev if e['who']=='Bạn nhỏ']
                    b=[e['at'] for e in ev if e['who']=='Nốt nhạc']
                    assert len(a)==len(b)==3,(code,ev)
                    delay=[(y-x)/1000 for x,y in zip(a,b)]
                    assert all(.95<=v<=1.8 for v in delay),(code,delay)
                    print(code,'actual row delay', [round(v,2) for v in delay],flush=True)
                if code=='S164' and gesture['expect'].get('lines')==2:
                    ls=page.evaluate('window.penLines')
                    assert len(ls)==2 and all(abs(l[0]-l[2])<.11 and abs(abs(l[3]-l[1])-200)<.11 for l in ls),(code,ls)
                    assert sorted(round(l[0]) for l in ls)==[-55,55],(code,ls)
                if code=='S177':
                    ls=page.evaluate('window.penLines'); n=gesture['expect']['Số ô']; step=160/n
                    inner=ls[4:]
                    assert len(inner)==2*(n-1),(code,ls)
                    for j in range(1,n):
                        v,h=inner[2*j-2:2*j]
                        assert abs(v[0]-(-80+j*step))<.11 and abs(v[2]-v[0])<.11,(code,v)
                        assert abs(h[1]-(80-j*step))<.11 and abs(h[3]-h[1])<.11,(code,h)
                if code=='S186':
                    import math
                    ls=page.evaluate('window.penLines');n=gesture['expect']['Bông']
                    assert len(ls)==16*n,(code,len(ls))
                    centers=[]
                    for j in range(n):
                        g=ls[16*j:16*j+16]; x,y=g[0][:2]
                        assert abs(math.hypot(x,y)-70)<.11 and math.hypot(g[-1][2]-x,g[-1][3]-y)<.11,(code,g)
                        centers.append((x,y))
                    assert all(math.hypot(x-u,y-v)>55 for j,(x,y) in enumerate(centers) for u,v in centers[:j]),(code,centers)
                    print(code,'independent flower centers',n,flush=True)
                if code=='S187':
                    ls=page.evaluate('window.penLines')
                    assert len(ls)==11 and all(abs(a-b)<.11 for a,b in zip(ls[0],[-140,-100,-140,70])),(code,ls)
                    top=[ls[1][:2]]+[q[2:] for q in ls[1:5]]
                    bot=([ls[6][:2]]+[q[2:] for q in ls[6:10]])[::-1]
                    assert all(abs(tx-bx)<.11 and abs(ty-by-60)<.11 for (tx,ty),(bx,by) in zip(top,bot)),(code,top,bot)
                if code=='S287' and any('hold' in step for step in gesture['steps']):
                    n=[step['hold']['until']['Giữ'] for step in gesture['steps'] if 'hold' in step][-1]
                    assert held_elapsed is not None and n*.5-.09 <= held_elapsed <= n*.5+.9,(code,n,held_elapsed)
                    print(code,'actual held seconds',n,round(held_elapsed,2),flush=True)
                if code=='S275':
                    n=gesture['expect']['Mực'];assert held_elapsed is not None and n*.2-.2 <= held_elapsed <= n*.2+1.4,(code,n,held_elapsed)
                if code=='S284':
                    elapsed=time.monotonic()-began;n=gesture['expect']['Tắt']
                    assert n-.2 <= elapsed <= n+2.5,(code,n,elapsed)
                    log=said();assert 'Sắp tắt' in log and log.count('Thêm 3') == (1 if n==9 else 0),(code,log)
                    print(code,'elapsed',round(elapsed,2),'s',flush=True)
                if code=='S112' and gesture['expect'].get('notes')==2:
                    events=page.evaluate('window.noteEvents')
                    assert [(int(e['pitch']),e['volume']) for e in events]==[(48,100),(72,35)],(code,events)
                if code=='S144' and gesture['expect'].get('Sáng')==1:
                    events=page.evaluate('window.noteEvents')
                    assert len(events)==4 and abs(events[0]['at']-events[1]['at'])<=34,(code,events)
                    page.wait_for_timeout(450) # allow the visible Scratch list monitor to repaint
                if code=='S169':
                    import math
                    lines=page.evaluate('window.penLines')
                    assert len(lines)==3 and all(abs(math.hypot(x1-x0,y1-y0)-gesture['expect']['Dài'])<0.11 for x0,y0,x1,y1 in lines),(code,lines)
                if code=='S194':
                    lines=page.evaluate('window.penLines')
                    assert all(abs(line[-2])<0.11 and abs(line[-1])<0.11 for line in lines[3::4]),(code,lines)
                if code=='S162' and len(gesture['steps'])==1:
                    path=page.evaluate('window.penLines')
                    assert len(path)>3 and abs(path[-1][-2]+20)<0.11 and abs(path[-1][-1])<0.11,(code,path)
                    assert any(line[-1]>10 for line in path) and any(line[-1]<-10 for line in path),(code,path)
                if code=='S434':
                    lines=page.evaluate('window.penLines')
                    a,b=gesture['expect']['A'],gesture['expect']['B']
                    expected=[[-85,-65,85,-65],[-55,-65,-55,-65+22*a],[55,-65,55,-65+22*b]]
                    assert len(lines)==3 and all(all(abs(float(x)-y)<0.11 for x,y in zip(l,e)) for l,e in zip(lines,expected)),(code,lines)
                if code=='S095' and gesture['expect'].get('Cảnh')==3:
                    events=page.evaluate('window.roleMoves')
                    expected=gesture['expect']['list'].split(',')
                    assert len(events)==len(expected)*2,(code,events)
                    previous=0
                    durations=[]
                    for i,row in enumerate(expected):
                        role,total=row.split(' xong '); total=int(total)
                        who='Bạn nhỏ' if role=='A' else 'Rô-bốt'
                        enter,leave=events[2*i:2*i+2]
                        assert enter['who']==leave['who']==who and enter['x']==0 and leave['x']==(-125 if role=='A' else 125),(code,events)
                        dt=(leave['at']-enter['at'])/1000
                        assert total-previous-.15<=dt<=total-previous+1.0,(code,dt,expected)
                        durations.append(round(dt,2));previous=total
                    print(code,'actual role seconds',durations,flush=True)
                if code=='S382':
                    moves=page.evaluate('window.speedMoves')
                    last=moves[-6:]
                    assert len(last)==6 and all(n in (20,30) for n in last) and sum(last)-120==gesture['expect']['Tăng'],(code,moves)
                    print(code,'actual speed steps',last,flush=True)
                if code=='S383' and gesture['expect'].get('Đến',0)>0:
                    paths=page.evaluate('window.routeGlides')
                    count=3 if gesture['expect']['Vòng']==1 else 1
                    tail=paths[-count:]
                    import math
                    assert len(tail)==count and abs(sum(math.hypot(r['tx']-r['x'],r['ty']-r['y']) for r in tail)-gesture['expect']['Dài'])<.1,(code,paths)
                    assert abs(sum(r['sec'] for r in tail)-gesture['expect']['Dài']/400)<.001 and tail[-1]['tx']==30 and tail[-1]['ty']==-45,(code,paths)
                    print(code,'actual route glides',tail,flush=True)
                if code=='S450':
                    lengths=page.evaluate('window.penLines.map(l=>Math.hypot(l[2]-l[0],l[3]-l[1])).filter(n=>n>.01)')
                    expected=[1.6*gesture['expect'].get(k,0) for k in ('% A','% B') if gesture['expect'].get(k,0)>0]
                    assert len(lengths)==len(expected) and all(abs(a-b)<.11 for a,b in zip(lengths,expected)),(code,lengths,expected)
                    print(code,'actual bar lengths',lengths,flush=True)
                if code=='S062' and gesture['expect'].get('Chữ')==2:
                    log=said()
                    assert log.index('Tin') < log.index('Tin học'), (code,log)
                break
            if time.monotonic()>=deadline: raise AssertionError((code,'real GUI mismatch',bad))
            page.wait_for_timeout(100)

def run_d2b(code):
    g,names=d2b_contract(code)
    if os.environ.get('REBUILD_STARTERS')=='1' and code in {'S415','S378','S495','S423','S469','S487','S466','S467','S468','S012','S062','S212','S413','S220','S276','S365','S326','S015','S464','S465','S476'}:
        set_fullscreen(False)
        load(tmp.name+f'/{code}-1-canh-mau.sb3')
        shot(code,'starter')
        assemble(page, code)
        shot(code,'blocks')
        for j,gesture in enumerate(g):
            d2b_trial(code,gesture,names)
            shot(code,f'assembled-{j+1}')
            print(code,'starter rebuilt trial',j+1,'OK',flush=True)
        set_fullscreen(False)
    load(tmp.name+f'/{code}-2-hoan-chinh.sb3')
    for i,gesture in enumerate(g):
        d2b_trial(code,gesture,names,shot_mid=i==0)
        if code=='S315' and gesture['expect'].get('thirdVisible')==0:
            for xy in [(-75,0),(75,0)]:
                page.mouse.click(*stage_xy(*xy));page.wait_for_timeout(150)
            state=d2b_state(names,0)
            assert not d2b_matches(names,0,{'Chuỗi':gesture['expect']['Chuỗi'],'thirdVisible':0}),(code,'thẻ dừng vẫn nhận bấm',state)
        if code=='S332' and gesture['expect'].get('Đến')==1:
            state=d2b_state(names,0)
            assert state['thirdVisible']==0,(code,'thư đã gửi còn hiện')
            page.mouse.click(*stage_xy(state['thirdX'],state['thirdY']));page.wait_for_timeout(150)
            assert not d2b_matches(names,0,{'Đến':1,'thirdVisible':0}),(code,'trùng biên nhận',d2b_state(names,0))
        if i==0:shot(code,'result')
        elif code in {'S098','S167','S196','S197','S446','S447','S448','S485','S486','S235','S245','S295','S244','S275','S284','S294','S312','S322','S329','S338','S344','S362','S372','S380','S388','S394','S412','S419','S426','S434','S444','S462','S472','S482','S491','S498'}:
            page.wait_for_timeout(200);shot(code,f'alt-{i+1}')
        print(code,'trial',i+1,'OK',flush=True)
    load(tmp.name+f'/{code}-3-tim-loi.sb3')
    d2b_trial(code,g[0],names,bug=True)
    shot(code,'bug')
    print(code,'GUI bug OK',flush=True)

codes = sys.argv[1:] or list(CASES)
try:
    for index,code in enumerate(codes):
        if code in D_2B_CODES:
            if index: fresh_gui()
            run_d2b(code)
            continue
        spec = CASES[code]
        if spec.get("d_fix"):
            load(tmp.name + f"/{code}-2-hoan-chinh.sb3")
            good_d_input(code)
            shot(code,"end")
            load(tmp.name + f"/{code}-3-tim-loi.sb3")
            good_d_input(code,bug=True)
            shot(code,"bug")
            print(code,"D interaction and bug OK")
            continue
        if code in recipes:
            set_fullscreen(False)
            load(tmp.name + f"/{code}-1-canh-mau.sb3")
            shot(code, "starter")
            assemble(page, code)
            shot(code, "blocks")
            play(code, spec)
            shot(code, "assembled")
            print(code, "assembled OK", said())
        load(tmp.name + f"/{code}-2-hoan-chinh.sb3")
        play(code, spec)
        shot(code, "end")
        if spec.get("drag") or spec.get("clicks"):
            hit_name(spec["who"])
            page.wait_for_timeout(400)
            check(code, spec)
            print(code, "twice OK")
            for trial in spec.get("tries", []):
                run_trial(code, spec, trial)
                print(code, "try", trial["say"])
        else:
            start()
            assert spec["ready"] in said(), (code, "reset", said())
            xy = pos(spec["who"])
            assert xy[0] == spec.get("start", xy[0]), (code, "reset-x", xy)
            hit_name(spec["who"])
            wait_say(spec["say"])
            hit_name(spec["who"])
            page.wait_for_timeout(400)
            check(code, spec)
            print(code, "twice OK")
        load(tmp.name + f"/{code}-3-tim-loi.sb3")
        play(code, spec, bug=True)
        shot(code, "bug")
        print(code, "bug OK", said())
finally:
    browser.close()
    pw.stop()
    tmp.cleanup()
