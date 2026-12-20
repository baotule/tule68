"""Dựng lô 02 từ nguồn biên tập, giữ nguyên hai tệp ngân hàng cũ."""

import argparse
import json
import re
import unicodedata
from collections import Counter
from pathlib import Path

APP = Path(__file__).resolve().parents[1] / "tht-m1"
SOURCE = APP / "nguon/lo02"
OUT = APP / "data/lo02.js"
LEVELS = ("Cơ bản", "Khá", "Nâng cao")
# Số trắc nghiệm, số trả lời ngắn theo từng mức.
PLAN = {
    "04": [(12, 8), (9, 6), (12, 8)],
    "06": [(15, 10), (9, 6), (15, 10)],
    "14": [(12, 8), (9, 6), (15, 10)],
    "10": [(9, 6), (6, 4), (6, 4)],
    "11": [(7, 5), (6, 3), (8, 6)],
    "05": [(5, 4), (5, 3), (5, 3)],
    "08": [(5, 4), (5, 3), (5, 3)],
}


def read(name):
    return json.loads((SOURCE / name).read_text(encoding="utf-8"))


def norm(s):
    return " ".join(unicodedata.normalize("NFC", s).lower().split())


def dump(x):
    return json.dumps(x, ensure_ascii=False, separators=(",", ":"))


def build():
    head, bank = (APP / "data/bank.js").read_text(encoding="utf-8").split("window.M1_BANK=")
    topics = json.loads(head.split("=", 1)[1].strip().removesuffix(";"))
    old = json.loads(bank.strip().removesuffix(";"))
    lo01 = (APP / "data/lo01.js").read_text(encoding="utf-8").split("=", 1)[1]
    old.extend(json.loads(lo01.strip().removesuffix(";")))
    stems = {norm(q["deBai"]) for q in old}
    ids = {q["id"] for q in old}
    assert len(ids) == 430
    patches = read("sua.json")
    assert list(patches) == ["V2-05-01"]
    for key, patch in patches.items():
        note = patch.pop("ghiChu")
        assert key in ids and note
        assert set(patch) == {"deBai", "loiGiai", "dapAn", "trangThai"}
        assert patch["trangThai"] == "Sẵn sàng"
        stems.add(norm(patch["deBai"]))
    rows = []
    table = (SOURCE / "MA_TRAN.md").read_text(encoding="utf-8")
    for topic, quotas in PLAN.items():
        source = read(topic + ".json")
        plan = [
            (level, part) for level, (a, b) in zip(LEVELS, quotas) for part in ["I"] * a + ["III"] * b
        ]
        assert len(plan) == len(source)
        assert f"|{topic}|" + "".join(f"{a}/{b}|" for a, b in quotas) + f"{len(plan)}|" in table
        for i, (q, pair) in enumerate(zip(source, plan), 1):
            key = f"M1-L02-{topic}-{i:03d}"
            assert key == q["id"] and key not in ids, key
            assert topic == q["chuyenDe"] and q["dangBai"] in topics[topic][1:], key
            assert (q["mucDo"], q["phan"]) == pair, key
            mechanism = q.pop("coChe")
            assert mechanism.strip() and len(q["loiGiai"].split()) >= 18, key
            stem = norm(q["deBai"])
            assert stem and stem not in stems, key
            assert not re.search(r"mật (mã|khẩu)|bảo mật|dò (tìm )?khóa|phương án [abcd]\b", stem), key
            choices = q["phuongAn"]
            if q["phan"] == "I":
                assert set(choices) == set("ABCD") and q["dapAn"] in choices, key
                assert len({norm(v) for v in choices.values() if v.strip()}) == 4, key
            else:
                assert choices == {} and q["dapAn"].strip(), key
            ids.add(key)
            stems.add(stem)
            rows.append(dict(q, hinh="", nguon="M1 · Tự soạn lô 02", trangThai="Sẵn sàng"))
    assert Counter(q["phan"] for q in rows) == {"I": 180, "III": 120}
    assert Counter(q["mucDo"] for q in rows) == dict(zip(LEVELS, (110, 80, 110)))
    return (
        "// Sinh bằng scripts/build_m1_lo02.py từ nguon/lo02/\n"
        "window.M1_LO02_FIXES = " + dump(patches) + ";\n"
        "window.M1_LO02 = [\n" + ",\n".join(map(dump, rows)) + "\n];\n"
    )


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    data = build()
    if parser.parse_args().check:
        assert OUT.read_text(encoding="utf-8") == data, "Cần dựng lại lô 02."
    else:
        OUT.write_text(data, encoding="utf-8")
    print("Lô 02 đạt 180 + 120 câu mới, 110 / 80 / 110 theo mức và 1 bản phục hồi.")
