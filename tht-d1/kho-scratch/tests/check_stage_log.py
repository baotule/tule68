"""Đối chiếu nhật ký Scratch GUI đã lưu với bộ bài hiện tại, không mở lại trình duyệt."""

import json
import os
import subprocess
import tempfile
from pathlib import Path

from round_stage import verify_input, verify_round

folder = Path("review/dot-1")


def read(stem):
    return json.loads((folder / (stem + ".json")).read_text())


with tempfile.TemporaryDirectory() as scratch:
    subprocess.run(
        ["node", "tests/stage_files.cjs", scratch],
        env=dict(os.environ, ROUND_ONE="1"),
        check=True,
    )
    cases = {c["id"]: c for c in json.loads((Path(scratch) / "round.json").read_text())}

states, rapid, replay, student = map(read, ("luot-choi", "bam-nhanh", "bam-lai", "tu-lap"))
assert len(cases) == 80 and cases.keys() == states.keys()
assert set(rapid) == {k for k, c in cases.items() if c["mode"] == "cards"}
assert set(replay) == {k for k, c in cases.items() if c.get("actions")}
assert set(student) == {"S202", "S260", "S404"}
for code, case in cases.items():
    verify_round(case, states[code])
    verify_input(case, states[code], rapid.get(code))
    if code in replay:
        assert replay[code][:2] == states[code][-1][:2], code
    if code in student:
        rebuilt = student[code]["states"]
        verify_round(case, rebuilt)
        verify_input(case, rebuilt, student[code]["rapid"])
        assert rebuilt[-1] == states[code][-1], code

print(
    len(states),
    "bài,",
    len(rapid),
    "ca đổi thẻ nhanh,",
    len(replay),
    "ca bấm lại sau khi xong,",
    len(student),
    "bài ráp từ cảnh mẫu.",
)
