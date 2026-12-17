"""Tạo gói học sinh, không đưa giao diện giáo viên/ngân hàng bài vào ZIP."""
import argparse
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

a = argparse.ArgumentParser()
a.add_argument("output", type=Path)
opt = a.parse_args()
root = Path(__file__).resolve().parents[1]
allow = (
    "student/index.html", "student/room.js", "student/sample.js", "student/student.js",
    "student/student.css", "student/words.js", "student/runner.js", "student/python-ink.js", "student/logo-hnh.jpeg", "student/typing-scene.svg",
    "js/grader.js", "js/code-edit.js", "js/theme.js", "css/theme.css", "pyodide/pyodide-offline.js", "assets/logo-truong.png",
    "assets/fonts/baloo-2.vi.ttf", "assets/fonts/bvp-400.woff2", "assets/fonts/bvp-600.woff2", "assets/fonts/bvp-700.woff2", "assets/fonts/lexend.woff2", "assets/fonts/Baloo2-OFL.txt", "student/HUONG-DAN.md"
)
with ZipFile(opt.output, "w", ZIP_DEFLATED, compresslevel=7) as z:
    for rel in allow:
        z.write(root / rel, rel)
    z.writestr("BAT-DAU.txt", "Giải nén tất cả tệp. Mở student/index.html bằng Chrome hoặc Edge.\nXem student/HUONG-DAN.md.\n")
