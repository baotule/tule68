"""Kiểm kết quả độc lập và rà cặp gần. Chạy với Python 3.9+ và Node."""

import argparse
import json
import re
import subprocess
from itertools import product
from pathlib import Path

from answers import compute

S = Path(__file__).resolve().parent


def rows():
    return [
        q
        for path in sorted(S.glob("[0-9][0-9].json"))
        for q in json.loads(path.read_text(encoding="utf-8"))
    ]


def answers(questions):
    res = dict(compute())
    assert len(res) == len(questions) == 300
    for q in questions:
        expected = res[q["id"]]
        if isinstance(expected, float):
            assert expected.is_integer()
            expected = int(expected)
        key = q["dapAn"]
        actual = q["phuongAn"][key] if q["phan"] == "I" else key
        assert str(expected) == actual, (q["id"], expected, actual)
        assert list(q["phuongAn"].values()).count(actual) == int(q["phan"] == "I")
    # Mỗi đích >5 ở một màu luôn giảm được về 5 mà không lấy bi của bạn nào.
    original = [(2, 3, 4), (5, 1, 2), (3, 4, 1)]
    possibilities = []
    for goal in product(range(6), repeat=3):
        add = [[x - y for x, y in zip(goal, p)] for p in original]
        if all(min(p) >= 0 for p in add):
            possibilities.append((sum(map(sum, add)), goal, add))
    best = min(possibilities)
    assert best == (14, (5, 4, 4), [[3, 1, 0], [0, 3, 2], [2, 0, 3]])
    assert str(best[0]) == json.loads((S / "sua.json").read_text(encoding="utf-8"))["V2-05-01"]["dapAn"]
    print("300 kết quả khớp. Phục hồi V2-05-01 đạt", best)


# Tách riêng quan hệ, thao tác và mục tiêu khỏi danh từ bối cảnh.
RULES = {
    "cận": r"ít nhất|nhiều nhất|nhỏ nhất|lớn nhất|tối đa|tối thiểu",
    "đóng vòng": r"vòng|quanh|khép|tròn",
    "đoạn": r"giữa|đầu mút|cách nhau|khoảng",
    "cặp": r"ghép|cặp|từng đôi|mỗi đôi",
    "loại": r"bỏ|loại|không thể|không được|cấm",
    "tách": r"chia thành|chia đều|mỗi nhóm|tách|mỗi phần",
    "lặp": r"lặp|luân phiên|xen kẽ|chu kỳ|cứ sau",
    "đếm trùng": r"hai lần|đếm thêm|tính thêm|bị tính|cả hai|phần chung",
    "trạng thái": r"còn lại|bước|lượt|sau mỗi|mỗi lần",
    "bù": r"đối xứng|bằng nhau|cùng tổng|bù|đối diện",
    "thắng": r"thắng|thua|đối thủ|lượt đầu",
    "tính chẵn": r"chẵn|lẻ|chia hết|chia dư",
    "kề": r"chung cạnh|kề|sát nhau|cạnh nhau|liền nhau",
    "ma trận": r"hàng|cột|ô vuông|lưới",
    "đổi": r"đổi|đảo|lật|quay|xoay",
    "tổng": r"tổng|cộng|tất cả",
    "hiệu": r"trừ|hơn|hiệu|kém|lệch",
    "tích": r"nhân|tích|gấp|lần số",
    "tọa độ": r"trái|phải|đi lên|sang|hướng",
    "đếm cách": r"mấy cách|bao nhiêu cách|thứ tự|cách chọn",
    "giờ": r"giờ|phút|kim",
    "lịch": r"tuần|ngày|tháng",
}


def features(q):
    stem = q["deBai"].lower()
    sol = q["loiGiai"].lower()

    def grams(s):
        tokens = re.findall(r"[^\W\d_]+|#", re.sub(r"\d+", "#", s))
        return set(zip(tokens, tokens[1:]))

    def rules(s):
        return {name for name, r in RULES.items() if re.search(r, s)}

    def formulas(s):
        return set(re.findall(r"#(?:[+×:−=/÷-]#)+", re.sub(r"\s+", "", re.sub(r"\d+", "#", s))))

    return grams(stem), grams(sol), rules(stem), rules(sol), formulas(sol), q["dangBai"]


def dice(a, b):
    return 2 * len(a & b) / (len(a) + len(b)) if a and b else 0


def audit(questions, focus=()):
    original = json.loads(
        subprocess.check_output(["node", str(S.parents[1] / "test-lo02.cjs"), "--original"])
    )
    assert len(original) == 399
    previous = []
    pairs = []
    for q in original + questions:
        f = features(q)
        if q["id"].startswith("M1-L02-"):
            for other, g in previous:
                text, solution, stem_rules, sol_rules, formula = (
                    dice(a, b) for a, b in zip(f[:5], g[:5])
                )
                score = (
                    0.25 * stem_rules
                    + 0.30 * sol_rules
                    + 0.15 * formula
                    + 0.15 * (f[5] == g[5])
                    + 0.15 * solution
                )
                pairs.append((max(text, solution, score), text, solution, score, q["id"], other["id"]))
        previous.append((q, f))
    assert len(pairs) == 164550
    print("So", len(pairs), "cặp. Mức gần cao nhất, đề, lời giải, cấu trúc, hai mã")
    if focus:
        targets = {"M1-L02-" + code for code in focus}
        assert targets <= {q["id"] for q in questions}, "Mã không thuộc lô 02"
        groups = {"kho cũ": [], "trong nhóm": [], "còn lại của lô 02": []}
        previous_ids = {q["id"] for q in original}
        for pair in pairs:
            a, b = pair[-2:]
            if a in targets and b in targets:
                groups["trong nhóm"].append(pair)
            elif a in targets or b in targets:
                dest = "kho cũ" if b in previous_ids else "còn lại của lô 02"
                groups[dest].append(pair)
        for name, group in groups.items():
            print(name, len(group), "cặp")
            ranked = sorted(group, reverse=True)
            for key in sorted(targets):
                near = [p for p in ranked if key in p[-2:]][:3]
                print(key, *(f"{p[5] if p[4] == key else p[4]} ({p[0]:.3f})" for p in near))
        return
    for p in sorted(pairs, reverse=True)[:50]:
        print(*(round(x, 3) for x in p[:4]), *p[4:])
    for col in (1, 2):
        print("Theo", ("đề" if col == 1 else "lời giải"))
        for p in sorted(pairs, key=lambda p: p[col], reverse=True)[:12]:
            print(round(p[col], 3), *p[4:])


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--pairs", action="store_true", help="Xếp hạng các cặp cần đọc lại")
    ap.add_argument("--focus", nargs="+", help="Rà riêng từng mã, ví dụ 04-027 04-029")
    args = ap.parse_args()
    if args.pairs or args.focus:
        audit(rows(), args.focus)
    else:
        answers(rows())
