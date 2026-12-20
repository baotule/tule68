"""Regenerate the compact, offline-friendly exam index used by the D1 website."""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BANK = ROOT / "tht-d1-120"
FIELDS = ("code", "title", "level", "levelLabel", "track", "styleLabel")
LEVELS = {"easy": "E", "medium": "M", "hard": "H"}


def main():
    exams = {}
    data_paths = sorted((BANK / "data").glob("exams_*.json"))
    for source_index, path in enumerate(data_paths):
        for exam in json.loads(path.read_text(encoding="utf-8")):
            code = exam["code"]
            if (not re.fullmatch(r"D1-120-[EMH][0-9]{3}", code)
                    or code[7] != LEVELS.get(exam["level"])
                    or exam["duration"] != 120 or code in exams):
                raise ValueError(f"Invalid or duplicate exam: {code} in {path}")
            for artifact in (f"pdf/{code}.pdf", f"goi-hoc-sinh/{code}_HocSinh.zip",
                             f"goi-giao-vien/{code}_GiaoVien.zip"):
                if not (BANK / artifact).is_file():
                    raise FileNotFoundError(BANK / artifact)
            exams[code] = [exam[key] for key in FIELDS] + [source_index]
    if not exams:
        raise ValueError("No 120-minute exams found")
    codes = sorted(exams, key=lambda code: ("EMH".index(code[7]), code))
    rows = json.dumps([exams[code] for code in codes], ensure_ascii=False, separators=(",", ":"))
    sources = json.dumps([path.name for path in data_paths], separators=(",", ":"))
    output = ROOT / "tht-d1" / "data" / "bank-120.js"
    output.write_text("/* Chỉ mục từ tht-d1-120/data/exams_*.json; không chứa đáp án. */\n"
                      "window.D1Exam120 = " + rows + ";\n"
                      "window.D1Exam120Sources = " + sources + ";\n", encoding="utf-8")
    print(f"Wrote {len(codes)} exam records to {output.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
