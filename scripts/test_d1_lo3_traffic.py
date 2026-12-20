"""Reference model for the crossing. Test each reachable state through three pedestrians."""

from collections import deque
import io, json, zipfile
from d1_lo3 import b, play
from d1_lo3_plan import plan


def step(level, state, key):
    waiting, green, checked = state
    if key == "1":
        waiting = max(0, waiting - 1)
    if key == "2" and level:
        green = True
    if key == "6" and level:
        green = checked = False
    if key == "3" and level == 2:
        checked = green and waiting == 0
    if key == "5" and level == 2:
        waiting += 1
        checked = False
    allowed = key == "4" and green and not waiting and (level < 2 or checked)
    return (waiting, green, checked), allowed


for code, t, l, f, v, event in plan():
    if f != 6:
        continue
    with zipfile.ZipFile(b.BANK / f"goi-giao-vien/{code}_GiaoVien.zip") as z:
        with zipfile.ZipFile(io.BytesIO(z.read(code + "_DapAn.sb3"))) as sb:
            pj = json.loads(sb.read("project.json"))
    initial = (2, l == 0, False)
    states = {initial: ""}
    queue = deque([initial])
    transitions = 0
    while queue:
        old = queue.popleft()
        for key in "123456":
            new, allowed = step(l, old, key)
            seq = states[old] + key
            got = play(pj, seq)
            assert got["Trên vạch"] == new[0] and (got["Đèn"] == "Xanh") == new[1], (
                code,
                seq,
            )
            if l == 2:
                assert (got["Quan sát"] == "Trống") == new[2]
            assert (got["Xe"] == "Đã qua") == allowed == bool(got["Đạt"]), (code, seq)
            transitions += 1
            if new[0] <= 3 and not allowed and new not in states:
                states[new] = seq
                queue.append(new)
    print(code, len(states), transitions)
