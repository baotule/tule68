"""Tạo gói học sinh, không đưa giao diện giáo viên/ngân hàng bài vào ZIP."""
import argparse
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

a = argparse.ArgumentParser()
a.add_argument("output", type=Path)
opt = a.parse_args()
root = Path(__file__).resolve().parents[1]
allow = (
    "hocsinh/index.html", "hocsinh/room.js", "hocsinh/sample.js", "hocsinh/student.js",
    "hocsinh/student.css", "hocsinh/words.js", "hocsinh/runner.js", "hocsinh/python-ink.js", "hocsinh/logo-hnh.jpeg", "hocsinh/typing-scene.svg",
    "hocsinh/explain.js", "hocsinh/room-ids.js", "hocsinh/short-room.js", "hocsinh/public-room.js", "js/exam.js", "js/grader.js", "js/code-edit.js", "hocsinh/qr-transfer.js", "js/vendor/qrcode-generator.js", "js/vendor/qrcode-generator-LICENSE.txt", "js/motion4.js", "css/motion4.css", "js/motion5.js", "css/motion5.css", "css/theme-e.css", "js/theme.js", "css/theme.css", "pyodide/pyodide-offline.js", "assets/logo-truong.png",
    "assets/fonts/baloo-2.vi.ttf", "assets/fonts/bvp-400.woff2", "assets/fonts/bvp-600.woff2", "assets/fonts/bvp-700.woff2", "assets/fonts/lexend.woff2", "assets/fonts/Baloo2-OFL.txt", "hocsinh/HUONG-DAN.md", "huong-dan/Huong-dan-Phong-lam-bai-Bang-A.pdf", "huong-dan/Huong-dan-nhanh-hoc-sinh.pdf"
)
with ZipFile(opt.output, "w", ZIP_DEFLATED, compresslevel=7) as z:
    for rel in allow:
        z.write(root / rel, rel)
    z.writestr("BAT-DAU.txt", "Giải nén tất cả tệp. Mở hocsinh/index.html bằng Chrome hoặc Edge.\nXem hocsinh/HUONG-DAN.md.\n")
