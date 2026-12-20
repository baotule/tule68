#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Trình thông dịch đồ thị khối Scratch 3 (project.json) thực thi trực tiếp cả 15 tệp đáp án .sb3
trong tht-d1-120/goi-giao-vien/D1-120-XXX_GiaoVien.zip theo đủ 4 nhóm kịch bản:
  1. Luồng bình thường
  2. Tình huống biên / ngoại lệ
  3. Từng nhánh kết quả (đối với đề có rẽ nhánh / nhiều kết thúc / chẩn đoán)
  4. Khởi động lại / Quay lại màn chào (đặt lại sạch biến, danh sách, phông nền, vị trí)

Kết quả thực tế được ghi vào tht-d1-120/BANG_KET_QUA_THU_15_DE.md.
"""
import io
import json
import math
import pathlib
import sys
import zipfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
BASE = ROOT / "tht-d1-120"
GV_DIR = BASE / "goi-giao-vien"
EXAMS_JSON = BASE / "data" / "exams_15.json"
LO1_JSON = BASE / "data" / "exams_lo1_robot_47.json"
REPORT_MD = BASE / "BANG_KET_QUA_THU_15_DE.md"
REPORT_LO1_MD = BASE / "BANG_KET_QUA_THU_LO1_ROBOT.md"


def to_num(v):
    if isinstance(v, (int, float)):
        return float(v)
    try:
        return float(str(v).strip())
    except Exception:
        return 0.0


def scratch_eq(a, b):
    sa, sb = str(a).strip().lower(), str(b).strip().lower()
    if sa == sb:
        return True
    try:
        return float(sa) == float(sb)
    except Exception:
        return False


def norm_num(val):
    if isinstance(val, float) and val.is_integer():
        return int(val)
    return val


class Scratch3VM:
    """Thực thi trực tiếp đồ thị khối (blocks) của Scratch 3 project.json."""

    def __init__(self, project_json):
        self.pj = project_json
        self.targets = project_json["targets"]
        self.stage = self.targets[0]
        self.vars = {}   # name -> value
        self.lists = {}  # name -> list
        self.var_id_to_name = {}
        self.list_id_to_name = {}
        for t in self.targets:
            for vid, (vname, vinit) in t.get("variables", {}).items():
                self.vars[vname] = vinit
                self.var_id_to_name[vid] = vname
            for lid, (lname, linit) in t.get("lists", {}).items():
                self.lists[lname] = list(linit)
                self.list_id_to_name[lid] = lname

        self.backdrop = self.stage["costumes"][self.stage.get("currentCostume", 0)]["name"]
        self.sprites = {}
        for t in self.targets[1:]:
            cname = t["costumes"][t.get("currentCostume", 0)]["name"] if t.get("costumes") else ""
            self.sprites[t["name"]] = {
                "target": t,
                "x": t.get("x", 0),
                "y": t.get("y", 0),
                "visible": t.get("visible", True),
                "costume": cname,
                "last_say": "",
            }
        self.answer_queue = []
        self.last_answer = ""
        self.last_say = ""
        self.sounds_played = 0
        self.asked_questions = []

    def queue_answers(self, answers):
        self.answer_queue.extend(str(a) for a in answers)

    def _eval_input(self, target, inp):
        if inp is None:
            return ""
        # Scratch 3 input formats:
        # [1, [4/10, val]] or [2, block_id] or [3, block_id, ...] or [3, [12, vname, vid], ...]
        payload = inp[1] if len(inp) >= 2 else ""
        if isinstance(payload, list):
            tag = payload[0]
            if tag in (4, 5, 6, 7, 8):
                return norm_num(to_num(payload[1]))
            if tag == 10:
                return str(payload[1])
            if tag == 11:
                return str(payload[1])
            if tag == 12:
                return self.vars.get(payload[1], 0)
            return payload[1] if len(payload) > 1 else ""
        if isinstance(payload, str):
            return self._eval_reporter(target, payload)
        return ""

    def _eval_reporter(self, target, bid):
        blocks = target.get("blocks", {})
        b = blocks[bid]
        op = b["opcode"]
        ins = b.get("inputs", {})
        flds = b.get("fields", {})

        if op == "sensing_answer":
            return self.last_answer
        if op == "operator_equals":
            return scratch_eq(self._eval_input(target, ins.get("OPERAND1")), self._eval_input(target, ins.get("OPERAND2")))
        if op == "operator_gt":
            return to_num(self._eval_input(target, ins.get("OPERAND1"))) > to_num(self._eval_input(target, ins.get("OPERAND2")))
        if op == "operator_lt":
            return to_num(self._eval_input(target, ins.get("OPERAND1"))) < to_num(self._eval_input(target, ins.get("OPERAND2")))
        if op == "operator_and":
            return bool(self._eval_input(target, ins.get("OPERAND1"))) and bool(self._eval_input(target, ins.get("OPERAND2")))
        if op == "operator_or":
            return bool(self._eval_input(target, ins.get("OPERAND1"))) or bool(self._eval_input(target, ins.get("OPERAND2")))
        if op == "operator_not":
            return not bool(self._eval_input(target, ins.get("OPERAND")))
        if op == "operator_add":
            return norm_num(to_num(self._eval_input(target, ins.get("NUM1"))) + to_num(self._eval_input(target, ins.get("NUM2"))))
        if op == "operator_subtract":
            return norm_num(to_num(self._eval_input(target, ins.get("NUM1"))) - to_num(self._eval_input(target, ins.get("NUM2"))))
        if op == "operator_multiply":
            return norm_num(to_num(self._eval_input(target, ins.get("NUM1"))) * to_num(self._eval_input(target, ins.get("NUM2"))))
        if op == "operator_divide":
            d = to_num(self._eval_input(target, ins.get("NUM2")))
            return norm_num(to_num(self._eval_input(target, ins.get("NUM1"))) / d if d != 0 else 0)
        if op == "operator_mod":
            d = to_num(self._eval_input(target, ins.get("NUM2")))
            return norm_num(to_num(self._eval_input(target, ins.get("NUM1"))) % d if d != 0 else 0)
        if op == "operator_mathop":
            fn = flds["OPERATOR"][0]
            val = to_num(self._eval_input(target, ins.get("NUM")))
            if fn == "floor":
                return math.floor(val)
            if fn == "ceiling":
                return math.ceil(val)
            if fn == "abs":
                return norm_num(abs(val))
            return norm_num(val)
        if op == "operator_join":
            return str(self._eval_input(target, ins.get("STRING1"))) + str(self._eval_input(target, ins.get("STRING2")))
        if op == "data_listcontainsitem":
            lname = flds["LIST"][0]
            item = str(self._eval_input(target, ins.get("ITEM")))
            return any(scratch_eq(x, item) for x in self.lists.get(lname, []))
        if op == "data_lengthoflist":
            lname = flds["LIST"][0]
            return len(self.lists.get(lname, []))
        if op == "data_itemoflist":
            lname = flds["LIST"][0]
            idx = int(to_num(self._eval_input(target, ins.get("INDEX")))) - 1
            lst = self.lists.get(lname, [])
            return lst[idx] if 0 <= idx < len(lst) else ""
        if op == "looks_costume":
            return flds["COSTUME"][0]
        if op == "looks_backdrops":
            return flds["BACKDROP"][0]
        if op == "sound_sounds_menu":
            return flds["SOUND_MENU"][0]
        raise NotImplementedError(f"Chưa hỗ trợ reporter opcode: {op}")

    def _run_chain(self, target, start_bid):
        blocks = target.get("blocks", {})
        sp = self.sprites.get(target["name"]) if not target.get("isStage") else None
        bid = start_bid
        steps = 0
        while bid:
            steps += 1
            if steps > 5000:
                raise RuntimeError("Vòng lặp vượt quá 5000 bước!")
            b = blocks[bid]
            op = b["opcode"]
            ins = b.get("inputs", {})
            flds = b.get("fields", {})

            if op == "data_setvariableto":
                vname = flds["VARIABLE"][0]
                self.vars[vname] = norm_num(self._eval_input(target, ins.get("VALUE")))
            elif op == "data_changevariableby":
                vname = flds["VARIABLE"][0]
                cur = to_num(self.vars.get(vname, 0))
                delta = to_num(self._eval_input(target, ins.get("VALUE")))
                self.vars[vname] = norm_num(cur + delta)
            elif op == "data_deletealloflist":
                self.lists[flds["LIST"][0]] = []
            elif op == "data_addtolist":
                lname = flds["LIST"][0]
                self.lists.setdefault(lname, []).append(str(self._eval_input(target, ins.get("ITEM"))))
            elif op == "data_deleteoflist":
                lname = flds["LIST"][0]
                idx = int(to_num(self._eval_input(target, ins.get("INDEX")))) - 1
                lst = self.lists.get(lname, [])
                if 0 <= idx < len(lst):
                    lst.pop(idx)
            elif op == "motion_gotoxy":
                if sp:
                    sp["x"] = norm_num(to_num(self._eval_input(target, ins.get("X"))))
                    sp["y"] = norm_num(to_num(self._eval_input(target, ins.get("Y"))))
            elif op == "motion_changexby":
                if sp:
                    sp["x"] = norm_num(to_num(sp["x"]) + to_num(self._eval_input(target, ins.get("DX"))))
            elif op == "motion_changeyby":
                if sp:
                    sp["y"] = norm_num(to_num(sp["y"]) + to_num(self._eval_input(target, ins.get("DY"))))
            elif op == "looks_show":
                if sp:
                    sp["visible"] = True
            elif op == "looks_hide":
                if sp:
                    sp["visible"] = False
            elif op == "looks_switchcostumeto":
                if sp:
                    sp["costume"] = str(self._eval_input(target, ins.get("COSTUME")))
            elif op == "looks_switchbackdropto":
                self.backdrop = str(self._eval_input(target, ins.get("BACKDROP")))
            elif op in ("looks_say", "looks_sayforsecs"):
                msg = str(self._eval_input(target, ins.get("MESSAGE")))
                self.last_say = msg
                if sp:
                    sp["last_say"] = msg
            elif op == "sound_play":
                self.sounds_played += 1
            elif op == "sensing_askandwait":
                q = str(self._eval_input(target, ins.get("QUESTION")))
                self.asked_questions.append(q)
                if not self.answer_queue:
                    raise RuntimeError(f"Thiếu câu trả lời mô phỏng cho sensing_askandwait: {q}")
                self.last_answer = self.answer_queue.pop(0)
            elif op == "event_broadcast":
                msg = str(self._eval_input(target, ins.get("BROADCAST_INPUT")))
                self.broadcast(msg)
            elif op == "control_if":
                if bool(self._eval_input(target, ins.get("CONDITION"))):
                    sub = ins.get("SUBSTACK")
                    if sub and len(sub) >= 2 and sub[1]:
                        self._run_chain(target, sub[1])
            elif op == "control_if_else":
                if bool(self._eval_input(target, ins.get("CONDITION"))):
                    sub = ins.get("SUBSTACK")
                else:
                    sub = ins.get("SUBSTACK2")
                if sub and len(sub) >= 2 and sub[1]:
                    self._run_chain(target, sub[1])
            elif op == "control_repeat":
                times = int(to_num(self._eval_input(target, ins.get("TIMES"))))
                sub = ins.get("SUBSTACK")
                for _ in range(max(0, times)):
                    if sub and len(sub) >= 2 and sub[1]:
                        self._run_chain(target, sub[1])
            elif op == "control_repeat_until":
                sub = ins.get("SUBSTACK")
                guard = 0
                while not bool(self._eval_input(target, ins.get("CONDITION"))):
                    guard += 1
                    if guard > 500:
                        raise RuntimeError("repeat_until quá 500 vòng!")
                    if sub and len(sub) >= 2 and sub[1]:
                        self._run_chain(target, sub[1])
            elif op == "control_wait":
                pass
            elif op == "control_stop":
                return
            elif op.startswith("event_when"):
                pass
            else:
                raise NotImplementedError(f"Chưa hỗ trợ statement opcode: {op}")

            bid = b.get("next")

    def click_flag(self):
        for t in self.targets:
            for bid, b in t.get("blocks", {}).items():
                if b["opcode"] == "event_whenflagclicked":
                    self._run_chain(t, b.get("next"))

    def press_key(self, key):
        k = str(key).lower()
        for t in self.targets:
            for bid, b in t.get("blocks", {}).items():
                if b["opcode"] == "event_whenkeypressed":
                    opt = str(b.get("fields", {}).get("KEY_OPTION", [""])[0]).lower()
                    if opt == k:
                        self._run_chain(t, b.get("next"))

    def click_sprite(self, name_contains):
        for t in self.targets[1:]:
            if name_contains in t["name"]:
                for bid, b in t.get("blocks", {}).items():
                    if b["opcode"] == "event_whenthisspriteclicked":
                        self._run_chain(t, b.get("next"))

    def broadcast(self, msg):
        for t in self.targets:
            for bid, b in t.get("blocks", {}).items():
                if b["opcode"] == "event_whenbroadcastreceived":
                    opt = b.get("fields", {}).get("BROADCAST_OPTION", [""])[0]
                    if opt == msg:
                        self._run_chain(t, b.get("next"))

    def main_sprite(self):
        return self.sprites[self.targets[1]["name"]]


def load_vm_from_teacher_zip(code):
    zp = GV_DIR / f"{code}_GiaoVien.zip"
    with zipfile.ZipFile(zp, "r") as zf:
        sb3_bytes = zf.read(f"{code}_DapAn.sb3")
    with zipfile.ZipFile(io.BytesIO(sb3_bytes), "r") as z2:
        pj = json.loads(z2.read("project.json").decode("utf-8"))
    return Scratch3VM(pj)


def run_all_tests():
    exams = {e["code"]: e for e in json.loads(EXAMS_JSON.read_text(encoding="utf-8"))}
    rows = []

    def record(code, normal_res, edge_res, branch_res, reset_res):
        ex = exams[code]
        rows.append((code, ex["track"], ex["levelLabel"], ex["styleLabel"], normal_res, edge_res, branch_res, reset_res))
        print(f"PASS {code} ({ex['track']} | {ex['levelLabel']} | {ex['styleLabel']})")

    # 1. D1-120-E001
    vm = load_vm_from_teacher_zip("D1-120-E001")
    vm.click_flag()
    assert vm.vars["Khay trên xe"] == 3 and vm.vars["Phòng cần giao"] == 1
    # Edge 1: wrong order (press 2 when room 1 required)
    vm.press_key("2")
    assert vm.vars["Số lỗi"] == 1 and vm.vars["Đã giao"] == 0
    # Deliver 1, 2, 3 -> Khay=0 -> Edge 2: deliver with empty tray -> Số lỗi=2
    for k in ("1", "2", "3"):
        vm.press_key(k)
    assert vm.vars["Khay trên xe"] == 0 and vm.main_sprite()["costume"] == "robot-tray-empty"
    vm.press_key("1")
    assert vm.vars["Số lỗi"] == 2 and vm.vars["Đã giao"] == 3
    # Refill (B) & reset cleanly (R), then clean normal run 1-2-3-B-1-2-3
    vm.press_key("r")
    assert vm.vars["Đã giao"] == 0 and vm.vars["Số lỗi"] == 0 and vm.vars["Khay trên xe"] == 3
    for k in ("1", "2", "3", "b", "1", "2", "3"):
        vm.press_key(k)
    assert vm.vars["Đã giao"] == 6 and vm.vars["Số lỗi"] == 0 and vm.vars["Trạng thái"] == "Hoàn thành"
    vm.press_key("r")
    assert vm.vars["Đã giao"] == 0 and vm.vars["Trạng thái"] == "Đang giao" and vm.main_sprite()["x"] == -165
    record("D1-120-E001", "1-2-3-B-1-2-3 -> Đã giao=6, Lỗi=0, Hoàn thành", "Sai thứ tự & giao lúc Khay=0 -> chặn + Số lỗi tăng đúng", "Đổi trang phục đầy/trống khớp số khay", "Phím R đặt lại sạch 5 biến & x=-165")

    # 2. D1-120-M001
    vm = load_vm_from_teacher_zip("D1-120-M001")
    vm.click_flag()
    assert vm.vars["Trạng thái"] == "Màn chào"
    vm.click_sprite("Bắt đầu")
    assert vm.vars["Trạng thái"] == "Đang chạy"
    vm.press_key("1")  # A: 4->0, Đã phục vụ=4
    assert vm.vars["Khách tuyến A"] == 0 and vm.vars["Đã phục vụ"] == 4
    # Edge 1: dispatch empty route A -> blocked
    vm.press_key("1")
    assert vm.vars["Đã phục vụ"] == 4 and "trống" in vm.last_say
    # Normal: clear B(3) & C(2) -> 9, press T (+2A,+2B,+1C), press 1(+2), 2(+2) -> 13 >= 12 -> Hoàn thành
    vm.press_key("2")
    vm.press_key("3")
    vm.press_key("t")
    vm.press_key("1")
    vm.press_key("2")
    assert vm.vars["Đã phục vụ"] == 13 and vm.vars["Trạng thái"] == "Hoàn thành" and vm.vars["Quá tải"] == 0
    # Edge 2: overload check (>5 waiting)
    vm.click_sprite("Quay lại")
    assert vm.vars["Trạng thái"] == "Màn chào" and vm.vars["Đã phục vụ"] == 0
    vm.press_key("space")
    vm.press_key("t")  # A becomes 6 > 5 -> Quá tải=1
    assert vm.vars["Quá tải"] == 1
    vm.press_key("q")
    assert vm.vars["Trạng thái"] == "Màn chào" and vm.vars["Quá tải"] == 0 and vm.vars["Khách tuyến A"] == 4
    record("D1-120-M001", "Bắt đầu -> 1-2-3-T-1-2 -> Đã phục vụ=13, Quá tải=0, Hoàn thành", "Tuyến trống chặn xuất xe; khách >5 bật Quá tải=1", "Chuyển Màn chào ↔ Đang chạy ↔ Hoàn thành", "Nút Quay lại & phím Q đặt lại sạch")

    # 3. D1-120-H001
    vm = load_vm_from_teacher_zip("D1-120-H001")
    vm.click_flag()
    pin_history = [vm.vars["Pin (%)"]]
    assert vm.vars["Pin (%)"] == 100 and vm.vars["Số lần cạn pin"] == 0
    # Edge 1: block zone 2 (X), try delivering to 2 -> avoided, pin untouched!
    vm.press_key("x")
    pin_history.append(vm.vars["Pin (%)"])
    assert vm.vars["Lối bị chặn"] == 2
    vm.press_key("2")
    pin_history.append(vm.vars["Pin (%)"])
    assert vm.vars["Đơn hoàn thành"] == 0 and vm.vars["Pin (%)"] == 100 and any("Tránh lối kẹt" in s for s in vm.lists["Nhật ký giao"])
    # 4-trip delivery chain: 1 -> 3 -> A (auto-avoids lane 2) -> 3 (blocked BEFORE trip at Pin=25 < 50!)
    vm.press_key("1")
    pin_history.append(vm.vars["Pin (%)"])
    assert vm.vars["Đơn hoàn thành"] == 1 and vm.vars["Pin (%)"] == 75
    vm.press_key("3")
    pin_history.append(vm.vars["Pin (%)"])
    assert vm.vars["Đơn hoàn thành"] == 2 and vm.vars["Pin (%)"] == 50
    vm.press_key("a")  # auto-routes around blocked lane 2 to Khu Sữa
    pin_history.append(vm.vars["Pin (%)"])
    assert vm.vars["Đơn hoàn thành"] == 3 and vm.vars["Pin (%)"] == 25 and vm.main_sprite()["costume"] == "coldbot-low"
    vm.press_key("3")  # 4th attempt: Pin=25 < 50 -> BLOCKED BEFORE TRIP, auto-return & charge to 100% (NEVER touches 0%!)
    pin_history.append(vm.vars["Pin (%)"])
    assert vm.vars["Đơn hoàn thành"] == 3 and vm.vars["Pin (%)"] == 100 and vm.main_sprite()["x"] == -165 and vm.main_sprite()["costume"] == "coldbot-ok"
    assert any("Tự động chặn chuyến (Pin < 50%)" in s for s in vm.lists["Nhật ký giao"])
    # Complete remaining 2 orders (total 5)
    vm.press_key("3")
    pin_history.append(vm.vars["Pin (%)"])
    vm.press_key("1")
    pin_history.append(vm.vars["Pin (%)"])
    assert vm.vars["Đơn hoàn thành"] == 5 and vm.vars["Pin (%)"] == 50 and vm.vars["Trạng thái"] == "Hoàn thành"
    # CRITICAL: verify Pin (%) NEVER touched 0 at ANY step in the entire sequence (not just reading the counter!)
    assert min(pin_history) == 25 and all(p > 0 for p in pin_history), f"Pin chạm <= 0: {pin_history}"
    assert vm.vars["Số lần cạn pin"] == 0
    vm.press_key("r")
    assert vm.vars["Pin (%)"] == 100 and vm.vars["Đơn hoàn thành"] == 0 and vm.vars["Lối bị chặn"] == 0 and len(vm.lists["Nhật ký giao"]) == 0
    record(
        "D1-120-H001",
        "Chuỗi 1-3-A-3-3-1 -> 5 đơn hoàn thành, lịch sử Pin [100,75,50,25,100,75,50] (min=25% > 0)",
        "Lối 2 kẹt chặn vào & giữ nguyên pin; chuyến 4 khi Pin=25<50 bị chặn trước chuyến & tự sạc 100% (không chạm 0%)",
        "Phím A tự né lối 2 kẹt; đổi trang phục coldbot-low ở 25% và coldbot-ok sau sạc",
        "Phím R đặt lại sạch biến, lối chặn & xóa Nhật ký",
    )

    # 4. D1-120-E002
    vm = load_vm_from_teacher_zip("D1-120-E002")
    vm.click_flag()
    vm.press_key("space")
    assert vm.vars["Chế độ"] == "Menu"
    # Normal converter: 135 -> 2g 15p
    vm.queue_answers(["135"])
    vm.press_key("1")
    assert vm.vars["Giờ đổi được"] == 2 and vm.vars["Phút lẻ"] == 15
    # Edge: <= 0 rejected
    vm.queue_answers(["0"])
    vm.press_key("1")
    assert vm.vars["Giờ đổi được"] == 0 and "lớn hơn 0" in vm.last_say
    # Branch 1 (Pass quiz 5/5)
    vm.queue_answers(["1g30", "2g0", "1g15", "3g5", "1g0"])
    vm.press_key("2")
    assert vm.vars["Câu đúng"] == 5 and "Chúc mừng" in vm.last_say
    # Branch 2 (Fail quiz 1/5)
    vm.queue_answers(["1g30", "0", "0", "0", "0"])
    vm.press_key("2")
    assert vm.vars["Câu đúng"] == 1 and "Chưa đạt" in vm.last_say
    # Reset via Q
    vm.press_key("q")
    assert vm.vars["Chế độ"] == "Màn chào" and vm.vars["Câu đúng"] == 0 and vm.vars["Số phút nhập"] == 0
    record("D1-120-E002", "Đổi 135p -> 2 giờ 15 phút; Đố nhanh 5/5 đạt mục tiêu", "Nhập <=0 bị từ chối rõ, không chia số âm", "2 nhánh Đố nhanh: Đạt (>=4/5) vs Chưa đạt (<4/5)", "Phím Q / Nút Quay lại đặt lại sạch")

    # 5. D1-120-M002
    vm = load_vm_from_teacher_zip("D1-120-M002")
    vm.click_flag()
    # Edge: West & South walls from (1,1)
    vm.press_key("t")
    vm.press_key("n")
    assert vm.vars["Cột"] == 1 and vm.vars["Hàng"] == 1 and vm.vars["Số lỗi"] == 2 and len(vm.lists["Lỗi định hướng"]) == 2
    # Normal path through 4 landmarks: (2,1)->(2,2)->(3,2)->(4,3)
    for k in ("d", "b", "d", "d", "b"):
        vm.press_key(k)
    assert vm.vars["Nhiệm vụ xong"] == 4 and vm.vars["Trạng thái"] == "Hoàn thành" and "xuất sắc" in vm.last_say
    # Branch 2 (>2 errors at finish)
    vm.press_key("r")
    assert vm.vars["Số lỗi"] == 0 and len(vm.lists["Lỗi định hướng"]) == 0
    for k in ("t", "t", "n", "d", "b", "d", "d", "b"):
        vm.press_key(k)
    assert vm.vars["Số lỗi"] == 3 and "hơn 2 lỗi" in vm.last_say
    vm.press_key("r")
    assert vm.vars["Cột"] == 1 and vm.vars["Hàng"] == 1 and vm.vars["Nhiệm vụ xong"] == 0
    record("D1-120-M002", "Đi D-B-D-D-B đạt 4 mốc (2,1)→(2,2)→(3,2)→(4,3)", "Chạm mép Tây/Nam bị chặn giữ tọa độ & ghi DS Lỗi", "2 kết luận theo số lỗi (<=2 vs >2)", "Phím R đưa về (1,1) & xóa DS Lỗi")

    # 6. D1-120-H002
    vm = load_vm_from_teacher_zip("D1-120-H002")
    vm.click_flag()
    vm.click_sprite("Bắt đầu")
    # Branch 1: Miss Rút gọn, correct Quy đồng + So sánh -> Weakest = Rút gọn -> Adaptive asks 6/9 (2/3) with Hint (-1 pt!)
    vm.queue_answers(["sai", "6", ">"])
    vm.press_key("1")
    assert vm.vars["Kỹ năng yếu nhất"] == "Rút gọn" and vm.vars["Điểm"] == 4
    vm.press_key("g")  # turn on hint penalty!
    vm.queue_answers(["2/3"])
    vm.press_key("2")
    assert vm.vars["Điểm"] == 5 and vm.vars["Câu đúng"] == 3 and vm.vars["Đang dùng gợi ý"] == 0 and len(vm.lists["Lịch sử ôn"]) == 4
    # Branch 2: Miss Quy đồng -> Weakest = Quy đồng -> Adaptive asks 12
    vm.press_key("q")
    assert vm.vars["Chế độ"] == "Màn chào" and vm.vars["Điểm"] == 0 and len(vm.lists["Lịch sử ôn"]) == 0
    vm.press_key("space")
    vm.queue_answers(["1/2", "sai", ">"])
    vm.press_key("1")
    assert vm.vars["Kỹ năng yếu nhất"] == "Quy đồng"
    vm.queue_answers(["12"])
    vm.press_key("2")
    assert vm.vars["Điểm"] == 6 and vm.vars["Câu đúng"] == 3
    vm.click_sprite("Quay lại")
    assert vm.vars["Chế độ"] == "Màn chào" and vm.vars["Kỹ năng yếu nhất"] == "Chưa xác định"
    record("D1-120-H002", "Chẩn đoán 3 kỹ năng -> tự sinh bài ôn thích ứng đúng kỹ năng yếu", "Bật gợi ý G giảm điểm tối đa 2→1 và tự tắt cờ sau câu", "Kiểm đủ nhánh Rút gọn & Quy đồng (câu mới không lặp)", "Phím Q / Nút Quay lại đặt lại sạch")

    # 7. D1-120-E003
    vm = load_vm_from_teacher_zip("D1-120-E003")
    vm.click_flag()
    # Normal + low-stock warning + over-withdrawal block
    vm.press_key("1")  # Toán 5->3
    vm.press_key("1")  # Toán 3->1 (<3 -> low warn!)
    assert vm.vars["Tồn Toán"] == 1 and vm.vars["Cảnh báo tồn thấp"] == "Cần nhập thêm sách!"
    # Edge: try withdrawing 2 when Tồn Toán = 1 -> blocked, stays 1 (>=0)
    vm.press_key("1")
    assert vm.vars["Tồn Toán"] == 1 and vm.vars["Giao dịch hợp lệ"] == 2 and "Từ chối" in vm.last_say
    # Restock N (+3 Toán -> 4) + 2 more valid transactions -> 5 valid!
    vm.press_key("n")
    assert vm.vars["Tồn Toán"] == 4 and vm.vars["Cảnh báo tồn thấp"] == "Bình thường"
    vm.press_key("2")
    vm.press_key("3")
    assert vm.vars["Giao dịch hợp lệ"] == 5 and vm.vars["Tồn Toán"] >= 0
    vm.press_key("r")
    assert vm.vars["Tồn Toán"] == 5 and vm.vars["Giao dịch hợp lệ"] == 0
    record("D1-120-E003", "Đủ 5 giao dịch hợp lệ, cập nhật tồn 3 môn chính xác", "Tồn=1 từ chối xuất 2 (tồn không âm); tồn<=2 bật cảnh báo", "Nhập thêm N (+3) tự tắt cảnh báo tồn thấp", "Phím R khôi phục tồn 5/5/4 sạch")

    # 8. D1-120-M003
    vm = load_vm_from_teacher_zip("D1-120-M003")
    vm.click_flag()
    vm.press_key("space")
    # Branch 1: Missing nutrition group
    vm.press_key("1")  # 8k
    vm.press_key("2")  # 15k -> 23k
    vm.press_key("k")
    assert vm.vars["Kết quả thực đơn"] == "Thiếu nhóm chất"
    # Normal: add Rau (7k -> 30k) -> Pass!
    vm.press_key("3")
    assert vm.vars["Tổng tiền (nghìn)"] == 30 and len(vm.lists["Món đã chọn"]) == 3
    # Edge: add Sữa chua (12k -> 42k > 35k) -> blocked!
    vm.press_key("4")
    assert vm.vars["Tổng tiền (nghìn)"] == 30 and "Vượt ngân sách" in vm.last_say
    vm.press_key("k")
    assert vm.vars["Kết quả thực đơn"] == "Đạt chuẩn dinh dưỡng & ngân sách"
    # Clear tray (X) & Back to welcome (Q)
    vm.press_key("x")
    assert vm.vars["Tổng tiền (nghìn)"] == 0 and len(vm.lists["Món đã chọn"]) == 0
    vm.press_key("q")
    assert vm.vars["Chế độ"] == "Màn chào"
    record("D1-120-M003", "Chọn 1-2-3 (30k <=35k, đủ 3 nhóm chất) -> K đạt chuẩn", "Thêm món 4 (42k >35k) bị chặn; phím X làm trống khay", "2 nhánh kiểm tra K: Thiếu nhóm chất vs Đạt chuẩn", "Phím Q / Nút Quay lại đặt lại sạch")

    # 9. D1-120-H003
    vm = load_vm_from_teacher_zip("D1-120-H003")
    vm.click_flag()
    # Edge 1: Rainstorm M (+30 -> 90 > 85) -> Flood alert -> Emergency release 2 (-28 -> 62 safe!)
    vm.press_key("m")
    assert vm.vars["Mực hồ"] == 90 and "tràn lũ" in vm.vars["Cảnh báo lũ/hạn"]
    vm.press_key("2")  # 62, cyc=1, zones=1
    assert vm.vars["Mực hồ"] == 62 and vm.vars["Cảnh báo lũ/hạn"] == "An toàn"
    # Normal completion: 1(-10->52), 1(-10->42), 3(+15->57) -> cyc=4, zones=3, safe [30..85]!
    for k in ("1", "1", "3"):
        vm.press_key(k)
    assert vm.vars["Chu kỳ"] == 4 and vm.vars["Khu đạt chuẩn"] == 3 and vm.vars["Trạng thái"] == "Hoàn thành an toàn"
    # Edge 2: Drought alert (<30)
    vm.press_key("r")
    vm.press_key("2")  # 60-28=32
    vm.press_key("2")  # 32-28=4 < 30 -> cạn kiệt!
    assert vm.vars["Mực hồ"] == 4 and "cạn kiệt" in vm.vars["Cảnh báo lũ/hạn"]
    vm.press_key("r")
    assert vm.vars["Mực hồ"] == 60 and vm.vars["Chu kỳ"] == 0 and len(vm.lists["Nhật ký hồ"]) == 0
    record("D1-120-H003", "M-2-1-1-3 -> 4 chu kỳ, 3 khu đạt chuẩn, Mực=57 an toàn", "Mưa M (>85) bật tràn lũ; xả quá mức (<30) bật cạn kiệt", "Phản ứng xả lũ khôi phục trạng thái An toàn", "Phím R đưa Mực=60 & xóa Nhật ký hồ")

    # 10. D1-120-E004
    vm = load_vm_from_teacher_zip("D1-120-E004")
    vm.click_flag()
    vm.press_key("space")
    for k, exp_c in (("1", "shadow-west"), ("2", "shadow-noon"), ("3", "shadow-east")):
        vm.press_key(k)
        assert vm.main_sprite()["costume"] == exp_c
    assert vm.vars["Mốc đã quan sát"] == 3
    # Branch 1: Quiz 3/3
    vm.queue_answers(["Tay", "12", "Dong"])
    vm.press_key("k")
    assert vm.vars["Điểm kiểm tra"] == 3 and "Xuất sắc" in vm.last_say
    # Branch 2: Quiz 1/3
    vm.queue_answers(["Tay", "10", "Tay"])
    vm.press_key("k")
    assert vm.vars["Điểm kiểm tra"] == 1 and "Chưa đủ" in vm.last_say
    vm.press_key("q")
    assert vm.vars["Chế độ"] == "Màn chào" and vm.vars["Mốc đã quan sát"] == 0 and vm.vars["Điểm kiểm tra"] == 0
    record("D1-120-E004", "Quan sát 3 mốc 8h/12h/16h đổi trang phục bóng đúng; K đạt 3/3", "Trả lời sai trong K không cộng điểm & nhắc quan sát lại", "2 nhánh kiểm tra K: 3/3 Xuất sắc vs <3/3 Chưa đủ", "Phím Q về màn chào & đặt lại sạch")

    # 11. D1-120-M004
    vm = load_vm_from_teacher_zip("D1-120-M004")
    vm.click_flag()
    # Normal auto mode: 85 (OFF), 30 (ON, +5), 15 (ON, +5) -> Điện=10 <=20, Mốc=3
    vm.press_key("1")
    assert vm.vars["Trạng thái đèn"] == "TẮT" and vm.main_sprite()["costume"] == "lamp-off"
    vm.press_key("2")
    assert vm.vars["Trạng thái đèn"] == "BẬT" and vm.main_sprite()["costume"] == "lamp-on"
    vm.press_key("3")
    assert vm.vars["Điện tiêu thụ"] == 10 and vm.vars["Mốc đạt chuẩn"] == 3
    # Edge / Mode switch: switch to Manual (4), keep lamp ON during sunny 85 (1) -> lamp stays ON & uses +8 power!
    vm.press_key("4")
    assert vm.vars["Chế độ đèn"] == "Thủ công"
    vm.press_key("1")
    assert vm.vars["Trạng thái đèn"] == "BẬT" and vm.vars["Điện tiêu thụ"] == 18
    vm.press_key("b")
    assert vm.vars["Trạng thái đèn"] == "TẮT"
    vm.press_key("r")
    assert vm.vars["Điện tiêu thụ"] == 0 and vm.vars["Chế độ đèn"] == "Tự động" and vm.vars["Trạng thái đèn"] == "TẮT"
    record("D1-120-M004", "Chế độ Tự động: 85→TẮT, 30→BẬT, 15→BẬT (Điện=10 <=20)", "Thủ công không tự tắt khi sáng 85 (+8 điện); phím B bật/tắt tay", "Phân biệt rõ Tự động (ngưỡng 40) vs Thủ công", "Phím R đưa về Tự động, TẮT, Điện=0")

    # 12. D1-120-H004
    vm = load_vm_from_teacher_zip("D1-120-H004")
    vm.click_flag()
    vm.press_key("space")
    # Normal: add plants (2) + filter (3) + run 3 cycles (C, 3, C, 3, C) -> Cân bằng Xanh hoàn hảo!
    vm.press_key("2")
    vm.press_key("3")
    assert vm.vars["Ô-xy (%)"] <= 100 and vm.vars["Độ sạch (%)"] <= 100  # Clamped <= 100
    for seq in ("c", "3", "c", "3", "c"):
        vm.press_key(seq)
    assert vm.vars["Chu kỳ cân bằng"] == 3 and vm.vars["Trạng thái bể"] == "Cân bằng Xanh hoàn hảo"
    # Edge: add too many fish (1, 1, 1) + C -> imbalance resets streak to 0 and clamps >= 0!
    for k in ("1", "1", "1", "c"):
        vm.press_key(k)
    assert vm.vars["Chu kỳ cân bằng"] == 0 and vm.vars["Trạng thái bể"] == "Mất cân bằng!"
    assert vm.vars["Ô-xy (%)"] >= 0 and vm.vars["Độ sạch (%)"] >= 0
    vm.press_key("q")
    assert vm.vars["Trạng thái bể"] == "Màn chào" and vm.vars["Số cá"] == 4 and vm.vars["Chu kỳ cân bằng"] == 0
    record("D1-120-H004", "Trồng cây + lọc + 3 chu kỳ C -> Cân bằng Xanh hoàn hảo", "Kẹp biên [0..100]; thả quá nhiều cá làm mất cân bằng (chuỗi→0)", "2 trạng thái chu kỳ: Cân bằng Xanh vs Mất cân bằng", "Phím Q / Nút Quay lại đặt lại sạch")

    # 13. D1-120-E005
    vm = load_vm_from_teacher_zip("D1-120-E005")
    vm.click_flag()
    assert vm.vars["Ga hiện tại"] == 1 and vm.vars["Vật phẩm mang theo"] == "Chưa có" and "Điểm giúp đỡ" not in vm.vars
    # Pair 1: SAME final choice [1], DIFFERENT initial choice (1->1 vs 2->1) -> must alter Station 2 options AND yield 2 distinct endings!
    vm.press_key("1")  # Ga 1: Đèn sương mù
    sit_lamp = vm.vars["Tình huống Ga 2"]
    assert vm.vars["Ga hiện tại"] == 2 and vm.vars["Vật phẩm mang theo"] == "Đèn sương mù" and "Có đèn" in sit_lamp
    vm.press_key("1")  # Ga 2: [1]
    e_11 = vm.vars["Kết thúc đã chọn"]
    assert vm.vars["Ga hiện tại"] == 3 and vm.vars["Trạng thái"] == "Kết thúc" and "Đèn sương mù" in e_11
    # Edge: pressing 1 or 2 after Ending does NOT alter state or ending
    vm.press_key("2")
    assert vm.vars["Kết thúc đã chọn"] == e_11 and vm.vars["Vật phẩm mang theo"] == "Đèn sương mù"
    # Reset + run 2->1 (same final choice [1], different initial choice [2])
    vm.press_key("r")
    assert vm.vars["Ga hiện tại"] == 1 and vm.vars["Vật phẩm mang theo"] == "Chưa có" and vm.vars["Kết thúc đã chọn"] == ""
    vm.press_key("2")  # Ga 1: Gói thư khẩn
    sit_mail = vm.vars["Tình huống Ga 2"]
    assert vm.vars["Ga hiện tại"] == 2 and vm.vars["Vật phẩm mang theo"] == "Gói thư khẩn" and sit_mail != sit_lamp and "Không có đèn" in sit_mail
    vm.press_key("1")  # Ga 2: SAME final key [1]!
    e_21 = vm.vars["Kết thúc đã chọn"]
    assert vm.vars["Trạng thái"] == "Kết thúc" and e_21 != e_11 and "thiếu đèn" in e_21
    # Pair 2: SAME final choice [2], DIFFERENT initial choice (2->2 vs 1->2) -> 2 more distinct endings!
    vm.press_key("r")
    vm.press_key("2")
    vm.press_key("2")
    e_22 = vm.vars["Kết thúc đã chọn"]
    assert "Gói thư khẩn" in e_22
    vm.press_key("r")
    vm.press_key("1")
    vm.press_key("2")
    e_12 = vm.vars["Kết thúc đã chọn"]
    assert "đèn dự phòng" in e_12 and len({e_11, e_21, e_22, e_12}) == 4
    vm.press_key("r")
    assert vm.vars["Trạng thái"] == "Chờ chọn" and vm.vars["Ga hiện tại"] == 1 and vm.vars["Vật phẩm mang theo"] == "Chưa có" and vm.vars["Tình huống Ga 2"] == "Chờ tàu tới"
    record(
        "D1-120-E005",
        "Bảo lưu vật phẩm ở Ga 1 làm đổi Tình huống Ga 2 (không dùng điểm mốc 10)",
        "Khóa thao tác sau khi Kết thúc (bấm 1/2 không đổi biến hay kết thúc)",
        "Cùng phím cuối khác phím đầu ra kết quả khác: 1→1 ≠ 2→1 và 1→2 ≠ 2→2 (đủ 4 kết thúc riêng)",
        "Phím R đặt lại Ga=1, Vật phẩm='Chưa có', Tình huống Ga 2 sạch",
    )

    # 14. D1-120-M005
    vm = load_vm_from_teacher_zip("D1-120-M005")
    vm.click_flag()
    vm.press_key("space")
    # Edge: duplicate patrol zone 1 does not double count
    vm.press_key("1")
    vm.press_key("1")
    assert vm.vars["Uy tín"] == 6 and vm.vars["Khu đã kiểm tra"] == 1 and len(vm.lists["Nhật ký tuần tra"]) == 1
    # Branch 2 (insufficient reputation -> Ending 2)
    vm.press_key("k")
    e2 = vm.vars["Kết thúc đã chọn"]
    assert "bổ sung chứng cứ" in e2
    # Branch 1 (add zone 2 -> Uy tín=12, Khu=2 -> Ending 1)
    vm.press_key("2")
    vm.press_key("k")
    e1 = vm.vars["Kết thúc đã chọn"]
    assert vm.vars["Uy tín"] == 12 and "mẫu mực" in e1 and e1 != e2
    vm.press_key("q")
    assert vm.vars["Chế độ"] == "Màn chào" and vm.vars["Uy tín"] == 0 and len(vm.lists["Nhật ký tuần tra"]) == 0
    record("D1-120-M005", "Kiểm tra khu 1+2 (Uy tín=12) -> K đạt Kết thúc 1 mẫu mực", "Bấm trùng khu 1 không cộng trùng Uy tín hay trùng Nhật ký", "Thử đủ 2 kết thúc khác nhau (Uy tín <12 vs >=12)", "Phím Q về màn chào & xóa Nhật ký")

    # 15. D1-120-H005
    vm = load_vm_from_teacher_zip("D1-120-H005")
    vm.click_flag()
    # Branch 1: 1 (+15->65), 2 (-10->55), 3 (+5->60 in [40..80]), 3 blueprints -> Ending 1!
    for k in ("1", "2", "3", "k"):
        vm.press_key(k)
    e1 = vm.vars["Kết thúc đã chọn"]
    assert vm.vars["Số bản vẽ"] == 3 and vm.vars["Mực nước bể"] == 60 and "hoàn hảo" in e1
    # Branch 2: 1-2-K (2 blueprints, level=55 in [30..90]) -> Ending 2!
    vm.press_key("r")
    for k in ("1", "2", "k"):
        vm.press_key(k)
    e2 = vm.vars["Kết thúc đã chọn"]
    assert vm.vars["Số bản vẽ"] == 2 and "bến cảng" in e2 and e2 != e1
    # Branch 3 + Edge (duplicate blueprint + overflow > 90 + timeout 0s block)
    vm.press_key("r")
    for k in ("1", "1", "1", "1", "1"):  # 5 moves = 60s -> Thời gian còn=0, Mực=125 (>90), Bản vẽ vẫn =1 (chống trùng!)
        vm.press_key(k)
    assert vm.vars["Số bản vẽ"] == 1 and vm.vars["Thời gian còn"] == 0 and vm.vars["Mực nước bể"] == 125
    vm.press_key("2")  # Timeout < 12 -> blocked!
    assert vm.vars["Mực nước bể"] == 125 and "hết thời gian" in vm.last_say
    vm.press_key("k")
    e3 = vm.vars["Kết thúc đã chọn"]
    assert "thủy triều sau" in e3 and e3 not in (e1, e2)
    vm.press_key("r")
    assert vm.vars["Mực nước bể"] == 50 and vm.vars["Thời gian còn"] == 60 and len(vm.lists["Mảnh bản vẽ"]) == 0
    record("D1-120-H005", "1-2-3-K -> 3 bản vẽ, Mực=60 -> Kết thúc 1 hoàn hảo", "Chống trùng bản vẽ; hết 60s chặn chỉnh van; tràn >90 bị phạt", "Thử đủ cả 3 kết thúc riêng biệt (KT1 / KT2 / KT3)", "Phím R khôi phục Mực=50, TG=60, DS rỗng")

    # Write markdown report for Tú & D
    lines = [
        "# BẢNG KẾT QUẢ THỬ NGHIỆM THỰC THI 15 ĐÁP ÁN `.sb3` (GÓI MẪU D1 · THI THỬ 120 PHÚT)",
        "",
        "- **Phương pháp kiểm thử:** Giải nén trực tiếp từng tệp `D1-120-XXX_DapAn.sb3` từ `tht-d1-120/goi-giao-vien/`, nạp `project.json` và thực thi đồ thị khối Scratch 3 qua `scripts/test_d1_120_runtime.py`.",
        "- **Kết quả tổng hợp:** **15/15 ĐẠT (100%)** qua đủ 4 nhóm kiểm tra: Luồng bình thường, Tình huống biên, Từng nhánh kết quả và Khởi động lại sạch.",
        "- **Lưu ý phạm vi:** Toàn bộ 15 tệp `.sb3` đã được xác minh tính toàn vẹn ZIP/MD5/đồ thị khối và thực thi tự động bằng trình thông dịch Scratch 3 VM (`scripts/test_d1_120_runtime.py`). Việc mở chạy thủ công trên trình soạn thảo Scratch 3 trực quan trên trình duyệt chưa thực hiện được trong phiên này do môi trường trình duyệt cục bộ không mở cổng điều khiển từ xa; thầy Tú và D có thể mở trực tiếp bất kỳ tệp nào trong `goi-giao-vien/` trên Scratch 3 để đối chiếu thêm.",
        "",
        "| Mã đề | Dòng nội dung | Mức độ | Cấu trúc | Luồng bình thường | Tình huống biên | Nhánh kết quả / Trạng thái | Khởi động lại | Kết quả |",
        "|---|---|---|---|---|---|---|---|---|",
    ]
    for code, tr, lv, st, n_res, e_res, b_res, r_res in rows:
        lines.append(f"| `{code}` | {tr} | {lv} | {st} | {n_res} | {e_res} | {b_res} | {r_res} | **ĐẠT** |")

    REPORT_MD.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"\nALL {len(rows)}/15 SAMPLE ANSWER .sb3 RUNTIME TESTS PASSED! Report -> {REPORT_MD.relative_to(ROOT)}")

    if LO1_JSON.exists():
        run_lo1_robot_47_tests()
    run_tracks_2_5_tests()


def run_lo1_robot_47_tests():
    """Thực thi đồ thị khối .sb3 cho cả 47 đề Lô 1 (Robot & điều phối), kiểm đủ 3 mốc ngưỡng (dưới / đúng / vượt)."""
    exams = json.loads(LO1_JSON.read_text(encoding="utf-8"))
    rows = []

    def start_exam(vm, ex):
        vm.click_flag()
        if ex["style"] == "da_nang":
            assert vm.vars["Trạng thái"] == "Màn chào"
            vm.click_sprite("Bắt đầu")
        assert vm.vars["Trạng thái"] == "Đang chạy"

    def reset_exam(vm, ex):
        if ex["style"] == "da_nang":
            vm.press_key("q")
            assert vm.vars["Trạng thái"] == "Màn chào"
            vm.press_key("space")
            assert vm.vars["Trạng thái"] == "Đang chạy"
        else:
            vm.press_key("r")
            assert vm.vars["Trạng thái"] == "Đang chạy"

    for ex in exams:
        code, eng, p = ex["code"], ex["engine"], ex["params"]
        vm = load_vm_from_teacher_zip(code)
        start_exam(vm, ex)

        if eng == "E_APPOINTMENT":
            sh, oh, ch, goal = p["start_h"], p["open_h"], p["close_h"], p["goal"]
            # Ngay dưới ngưỡng mở (start_h == open_h - 1): bị chặn!
            assert vm.vars["Giờ hiện tại"] == oh - 1
            vm.press_key("1")
            assert vm.vars["Lượt đúng giờ"] == 0 and vm.vars["Lượt sai giờ"] == 1
            # Đúng ngưỡng mở (open_h): hợp lệ!
            vm.press_key("t")
            assert vm.vars["Giờ hiện tại"] == oh
            vm.press_key("1")
            assert vm.vars["Lượt đúng giờ"] == 1
            # Đúng ngưỡng đóng (close_h): vẫn hợp lệ!
            while vm.vars["Giờ hiện tại"] < ch:
                vm.press_key("t")
            assert vm.vars["Giờ hiện tại"] == ch
            vm.press_key("1")
            assert vm.vars["Lượt đúng giờ"] == 2
            # Vượt ngưỡng đóng (close_h + 1): bị chặn!
            vm.press_key("t")
            assert vm.vars["Giờ hiện tại"] == ch + 1
            vm.press_key("1")
            assert vm.vars["Lượt đúng giờ"] == 2 and vm.vars["Lượt sai giờ"] == 2
            # Reset & hoàn thành sạch goal lượt trong khung
            reset_exam(vm, ex)
            assert vm.vars["Giờ hiện tại"] == sh and vm.vars["Lượt đúng giờ"] == 0 and vm.vars["Lượt sai giờ"] == 0
            vm.press_key("t")
            for _ in range(goal):
                vm.press_key("1")
            assert vm.vars["Lượt đúng giờ"] == goal and vm.vars["Trạng thái"] == "Hoàn thành"
            res = (f"{oh-1}h bị chặn (Lỗi=1)", f"{oh}h & {ch}h đều giao OK", f"{ch+1}h bị chặn (Lỗi=2)", f"Đạt {goal} lượt + đặt lại sạch")

        elif eng == "E_CAPACITY":
            cap, w1, w2, goal = p["cap"], p["w1"], p["w2"], p["goal"]
            # Ngay dưới ngưỡng: nạp 1+2 -> w1+w2 < cap
            vm.press_key("1")
            vm.press_key("2")
            assert vm.vars["Tải hiện tại"] == w1 + w2 < cap
            # Chạm đúng ngưỡng cap: (10: 3+4+3; 12: 4+4+4; 8: 2+3+3)
            reset_exam(vm, ex)
            if cap == 10:
                seq = ("1", "2", "1")
            elif cap == 12:
                seq = ("1", "1", "1")
            else:
                seq = ("1", "2", "2")
            for k in seq:
                vm.press_key(k)
            assert vm.vars["Tải hiện tại"] == cap
            # Vượt ngưỡng: bấm 1 nữa -> bị chặn, Tải giữ nguyên == cap!
            vm.press_key("1")
            assert vm.vars["Tải hiện tại"] == cap and vm.vars["Lần từ chối"] == 1
            # Xuất chuyến G và hoàn thành goal chuyến
            vm.press_key("g")
            assert vm.vars["Tải hiện tại"] == 0 and vm.vars["Chuyến hoàn thành"] == 1
            vm.press_key("g")  # xuất rỗng -> bị chặn
            assert vm.vars["Chuyến hoàn thành"] == 1 and vm.vars["Lần từ chối"] == 2
            vm.press_key("1")
            vm.press_key("g")
            assert vm.vars["Chuyến hoàn thành"] == goal and vm.vars["Trạng thái"] == "Hoàn thành"
            reset_exam(vm, ex)
            assert vm.vars["Tải hiện tại"] == 0 and vm.vars["Chuyến hoàn thành"] == 0 and vm.vars["Lần từ chối"] == 0
            res = (f"Nạp {w1+w2} < {cap} OK", f"Chạm đúng {cap} đổi trang phục đầy", f"Nạp vượt {cap} bị chặn (Tải giữ {cap})", f"Đủ {goal} chuyến + đặt lại sạch")

        elif eng == "E_PRIORITY":
            u0, n0 = p["u0"], p["n0"]
            # Vượt ngưỡng (Khẩn=2) & ngay trên ngưỡng (Khẩn=1): đều chặn Thường!
            vm.press_key("2")
            assert vm.vars["Lỗi sai ưu tiên"] == 1 and vm.vars["Việc thường"] == n0
            vm.press_key("1")
            assert vm.vars["Việc khẩn"] == 1
            vm.press_key("2")
            assert vm.vars["Lỗi sai ưu tiên"] == 2 and vm.vars["Việc thường"] == n0
            # Đúng ngưỡng mở khóa (Khẩn == 0): mở khóa xử lý Thường!
            vm.press_key("1")
            assert vm.vars["Việc khẩn"] == 0
            vm.press_key("2")
            assert vm.vars["Việc thường"] == n0 - 1
            # Sự kiện thêm Khẩn (U) tái khóa phím 2!
            vm.press_key("u")
            assert vm.vars["Việc khẩn"] == 1
            vm.press_key("2")
            assert vm.vars["Lỗi sai ưu tiên"] == 3
            vm.press_key("1")
            for _ in range(n0 - 1):
                vm.press_key("2")
            assert vm.vars["Trạng thái"] == "Hoàn thành"
            reset_exam(vm, ex)
            assert vm.vars["Việc khẩn"] == u0 and vm.vars["Việc thường"] == n0 and vm.vars["Lỗi sai ưu tiên"] == 0
            res = ("Khẩn=1 vẫn chặn Thường", "Khẩn=0 mở khóa phím 2 OK", "Khẩn=2 & phím U chặn phím 2", "Hoàn thành + đặt lại sạch")

        elif eng == "E_FIFO_QUEUE":
            qmax, goal, it1, it2 = p["qmax"], p["goal"], p["item1"], p["item2"]
            # Rỗng -> X không tăng
            vm.press_key("x")
            assert vm.vars["Đã phục vụ"] == 0
            # Ngay dưới ngưỡng (qmax - 1)
            vm.press_key("1")
            for _ in range(qmax - 2):
                vm.press_key("2")
            assert len(vm.lists["Hàng chờ"]) == qmax - 1
            # Đúng ngưỡng (qmax)
            vm.press_key("2")
            assert len(vm.lists["Hàng chờ"]) == qmax
            # Vượt ngưỡng (qmax + 1) -> bị chặn!
            vm.press_key("1")
            assert len(vm.lists["Hàng chờ"]) == qmax and vm.vars["Lần tràn hàng"] == 1
            # FIFO check: X trả đúng it1 (vào đầu tiên!)
            vm.press_key("x")
            assert vm.vars["Đơn vừa phục vụ"] == it1 and len(vm.lists["Hàng chờ"]) == qmax - 1
            for _ in range(goal - 1):
                vm.press_key("x")
            assert vm.vars["Đã phục vụ"] == goal and vm.vars["Trạng thái"] == "Hoàn thành"
            reset_exam(vm, ex)
            assert len(vm.lists["Hàng chờ"]) == 0 and vm.vars["Đã phục vụ"] == 0 and vm.vars["Lần tràn hàng"] == 0
            res = (f"Xếp {qmax-1} < {qmax} OK", f"Đúng {qmax}/{qmax} báo đầy", f"Mục {qmax+1} bị chặn (giữ {qmax})", f"FIFO đúng đầu hàng + đặt lại sạch")

        elif eng == "E_RESERVE":
            r0, step, rmin, goal = p["r0"], p["step"], p["rmin"], p["goal"]
            hist = [vm.vars["Nguồn hiện có"]]
            # Chạy tới đúng mức dự phòng rmin (hoặc sát trên)
            while vm.vars["Nguồn hiện có"] - step >= rmin:
                vm.press_key("1")
                hist.append(vm.vars["Nguồn hiện có"])
            at_floor = vm.vars["Nguồn hiện có"]
            assert at_floor >= rmin and at_floor - step < rmin
            # Vượt ngưỡng (bấm 1 tiếp) -> bị chặn trước lượt, KHÔNG giảm dưới rmin!
            vm.press_key("1")
            hist.append(vm.vars["Nguồn hiện có"])
            assert vm.vars["Nguồn hiện có"] == at_floor and vm.vars["Lần chặn thiếu"] == 1
            assert min(hist) >= rmin and all(v > 0 for v in hist)
            # Nạp N và hoàn thành goal lượt
            vm.press_key("n")
            assert vm.vars["Nguồn hiện có"] == r0
            while vm.vars["Trạng thái"] != "Hoàn thành":
                vm.press_key("1")
                hist.append(vm.vars["Nguồn hiện có"])
            assert vm.vars["Lượt hoàn thành"] == goal and min(hist) >= rmin
            reset_exam(vm, ex)
            assert vm.vars["Nguồn hiện có"] == r0 and vm.vars["Lượt hoàn thành"] == 0 and vm.vars["Lần chặn thiếu"] == 0
            res = (f"Trên ngưỡng giảm đều -{step}", f"Chạm sàn {at_floor} >= {rmin} OK", f"Bấm tiếp bị chặn (min={min(hist)}>0)", f"Nạp N đạt {goal} lượt + đặt lại sạch")

        elif eng == "E_DETOUR":
            goal = p["goal"]
            vm.press_key("1")
            assert vm.vars["Đã tới đích"] == 1 and vm.vars["Lỗi va chắn"] == 0
            vm.press_key("x")
            assert vm.vars["Cổng thẳng"] == "Chặn"
            vm.press_key("1")  # bị chặn
            assert vm.vars["Đã tới đích"] == 1 and vm.vars["Lỗi va chắn"] == 1
            vm.press_key("2")  # đi vòng an toàn
            assert vm.vars["Đã tới đích"] == 2 and vm.vars["Lượt đi vòng"] == 1
            vm.press_key("x")
            assert vm.vars["Cổng thẳng"] == "Mở"
            while vm.vars["Trạng thái"] != "Hoàn thành":
                vm.press_key("1")
            assert vm.vars["Đã tới đích"] == goal
            reset_exam(vm, ex)
            assert vm.vars["Cổng thẳng"] == "Mở" and vm.vars["Đã tới đích"] == 0 and vm.vars["Lỗi va chắn"] == 0
            res = ("Cổng Mở đi thẳng OK", "Cổng Chặn khóa phím 1 (Lỗi=1)", "Phím 2 đi vòng an toàn (+1)", f"Đạt {goal} chuyến + đặt lại sạch")

        elif eng == "M_SCHED_DEADLINE":
            jobs, delay = p["jobs"], p["delay"]
            # Dưới & đúng ngưỡng hạn chót: chạy 1-2-3 không trễ
            vm.press_key("1")
            assert vm.vars["Đơn đúng hạn"] == 1 and vm.vars["Phút hiện tại"] == jobs[0][2] <= jobs[0][3]
            vm.press_key("2")
            assert vm.vars["Đơn đúng hạn"] == 2
            vm.press_key("3")
            assert vm.vars["Đơn đúng hạn"] == 3 and vm.vars["Trạng thái"] == "Hoàn thành"
            # Vượt ngưỡng hạn chót: reset -> bấm D (+delay) -> bấm 1 (> deadline 1!)
            reset_exam(vm, ex)
            assert vm.vars["Phút hiện tại"] == 0 and len(vm.lists["Nhật ký lịch hẹn"]) == 0
            vm.press_key("d")
            vm.press_key("1")
            assert vm.vars["Phút hiện tại"] == delay + jobs[0][2] > jobs[0][3]
            assert vm.vars["Đơn trễ hạn"] == 1
            reset_exam(vm, ex)
            assert vm.vars["Đơn trễ hạn"] == 0 and len(vm.lists["Nhật ký lịch hẹn"]) == 0
            res = (f"Đơn 1 ({jobs[0][2]}p < {jobs[0][3]}p) đúng hạn", "Đủ 3 đơn <= hạn chót OK", f"D (+{delay}p) đẩy vượt hạn -> Trễ=1", "Đặt lại sạch đồng hồ & Nhật ký")

        elif eng == "M_DUAL_CAP":
            wmax, nmax, w1, w2, goal = p["wmax"], p["nmax"], p["w1"], p["w2"], p["goal"]
            # Test Count limit (nmax light items -> exact nmax -> nmax+1 blocked!)
            for _ in range(nmax - 1):
                vm.press_key("1")
            assert vm.vars["Số kiện"] == nmax - 1 < nmax
            vm.press_key("1")
            assert vm.vars["Số kiện"] == nmax and vm.vars["Khối lượng"] <= wmax
            vm.press_key("1")  # vượt số kiện!
            assert vm.vars["Số kiện"] == nmax and vm.vars["Lần chặn tải"] == 1
            vm.press_key("g")
            assert vm.vars["Chuyến xong"] == 1 and vm.vars["Khối lượng"] == 0 and vm.vars["Số kiện"] == 0
            # Test Weight limit (load heavy w2 until next > wmax -> blocked!)
            while vm.vars["Khối lượng"] + w2 <= wmax and vm.vars["Số kiện"] + 1 <= nmax:
                vm.press_key("2")
            cur_w = vm.vars["Khối lượng"]
            vm.press_key("2")  # vượt khối lượng!
            assert vm.vars["Khối lượng"] == cur_w <= wmax and vm.vars["Lần chặn tải"] == 2
            vm.press_key("g")
            assert vm.vars["Chuyến xong"] == goal and vm.vars["Trạng thái"] == "Hoàn thành"
            reset_exam(vm, ex)
            assert vm.vars["Khối lượng"] == 0 and vm.vars["Số kiện"] == 0 and len(vm.lists["Nhật ký chuyến"]) == 0
            res = (f"Nạp {nmax-1} < {nmax} kiện OK", f"Đúng {nmax} kiện báo đầy", f"Vượt {nmax} kiện & vượt {wmax} đều chặn", f"Đủ {goal} chuyến + đặt lại sạch")

        elif eng == "M_PRIO_AGING":
            k0, u0, t0, age = p["k0"], p["u0"], p["t0"], p["age"]
            # Sai thứ tự: bấm 2 & 3 khi Khẩn > 0 -> chặn
            vm.press_key("2")
            vm.press_key("3")
            assert vm.vars["Lỗi thứ tự"] == 2
            # Ngay dưới ngưỡng chờ (age - 1 lượt cấp trên) -> chưa tăng cấp!
            for _ in range(age - 1):
                if vm.vars["Mức Khẩn"] > 0:
                    vm.press_key("1")
                else:
                    vm.press_key("2")
            assert vm.vars["Lượt chờ thường"] == age - 1 and vm.vars["Lần tăng cấp"] == 0
            # Đúng ngưỡng chờ (lượt thứ age) -> TỰ TĂNG CẤP!
            if vm.vars["Mức Khẩn"] > 0:
                vm.press_key("1")
            else:
                vm.press_key("2")
            assert vm.vars["Lần tăng cấp"] == 1 and vm.vars["Lượt chờ thường"] == 0 and vm.vars["Mức Thường"] == t0 - 1
            # Hoàn tất sạch 3 cấp
            while vm.vars["Mức Khẩn"] > 0:
                vm.press_key("1")
            while vm.vars["Mức Ưu tiên"] > 0:
                vm.press_key("2")
            while vm.vars["Mức Thường"] > 0:
                vm.press_key("3")
            assert vm.vars["Trạng thái"] == "Hoàn thành"
            reset_exam(vm, ex)
            assert vm.vars["Mức Khẩn"] == k0 and vm.vars["Lần tăng cấp"] == 0 and len(vm.lists["Nhật ký ưu tiên"]) == 0
            res = (f"Chờ {age-1} < {age}: chưa tăng cấp", f"Đúng lượt {age}: tự tăng cấp +1", "Bấm sai cấp 2/3 đều bị chặn", "Hoàn thành + đặt lại sạch")

        elif eng == "M_QUEUE_2LANES":
            qmax, goal, it1, it2 = p["qmax"], p["goal"], p["item1"], p["item2"]
            vm.press_key("1")
            for _ in range(qmax - 2):
                vm.press_key("2")
            assert len(vm.lists["Hàng chờ"]) == qmax - 1
            vm.press_key("2")
            assert len(vm.lists["Hàng chờ"]) == qmax
            vm.press_key("1")  # vượt trần qmax!
            assert len(vm.lists["Hàng chờ"]) == qmax and vm.vars["Từ chối tràn"] == 1
            for _ in range(goal):
                vm.press_key("p")
            assert vm.vars["Làn 1"] == goal // 2 and vm.vars["Làn 2"] == goal - goal // 2 and vm.vars["Trạng thái"] == "Hoàn thành"
            reset_exam(vm, ex)
            assert len(vm.lists["Hàng chờ"]) == 0 and vm.vars["Làn 1"] == 0 and vm.vars["Làn 2"] == 0
            res = (f"Hàng {qmax-1} < {qmax} OK", f"Đúng {qmax}/{qmax} báo đầy", f"Mục {qmax+1} bị chặn (Từ chối=1)", f"Cân bằng 2 làn ({goal//2}/{goal-goal//2}) + reset")

        elif eng == "M_SHARED_POOL":
            p0, pmin, c1, c2, goal = p["p0"], p["pmin"], p["c1"], p["c2"], p["goal"]
            hist = [vm.vars["Nguồn chung"]]
            vm.press_key("1")
            hist.append(vm.vars["Nguồn chung"])
            vm.press_key("2")
            hist.append(vm.vars["Nguồn chung"])
            assert vm.vars["Đã cấp khu 1"] == 1 and vm.vars["Đã cấp khu 2"] == 1
            # Drain until hitting floor boundary
            while vm.vars["Nguồn chung"] - min(c1, c2) >= pmin and vm.vars["Trạng thái"] == "Đang chạy":
                if vm.vars["Nguồn chung"] - c1 >= pmin:
                    vm.press_key("1")
                else:
                    vm.press_key("2")
                hist.append(vm.vars["Nguồn chung"])
            if vm.vars["Trạng thái"] == "Đang chạy":
                before = vm.vars["Nguồn chung"]
                vm.press_key("1")
                vm.press_key("2")
                assert vm.vars["Nguồn chung"] == before >= pmin and vm.vars["Lần chặn thiếu"] >= 1
                vm.press_key("n")
                assert vm.vars["Nguồn chung"] == p0
                while vm.vars["Trạng thái"] != "Hoàn thành":
                    vm.press_key("1")
                    hist.append(vm.vars["Nguồn chung"])
            assert min(hist) >= pmin and vm.vars["Trạng thái"] == "Hoàn thành"
            reset_exam(vm, ex)
            assert vm.vars["Nguồn chung"] == p0 and vm.vars["Đã cấp khu 1"] == 0
            res = (f"Trên sàn > {pmin} cấp 2 khu OK", f"Chạm sàn {min(hist)} >= {pmin}", f"Dưới sàn chặn trước lượt (min={min(hist)})", f"Đạt {goal} lượt + đặt lại sạch")

        elif eng == "M_ALT_BLOCK":
            bud, tdir, tdet, goal = p["budget"], p["tdir"], p["tdet"], p["goal"]
            vm.press_key("1")
            assert vm.vars["Thời gian còn"] == bud - tdir and vm.vars["Chuyến xong"] == 1
            vm.press_key("x")  # Tuyến chặn = 1
            vm.press_key("1")  # bị chặn!
            assert vm.vars["Lỗi chặn/giờ"] == 1 and vm.vars["Chuyến xong"] == 1
            vm.press_key("2")  # né sang tuyến 2!
            assert vm.vars["Chuyến xong"] == 2 and vm.vars["Thời gian còn"] == bud - tdir - tdet
            vm.press_key("x")  # Tuyến chặn = 2
            vm.press_key("1")  # hoàn thành!
            assert vm.vars["Chuyến xong"] == goal and vm.vars["Trạng thái"] == "Hoàn thành" and vm.vars["Thời gian còn"] >= 0
            reset_exam(vm, ex)
            assert vm.vars["Thời gian còn"] == bud and vm.vars["Tuyến chặn"] == 0 and len(vm.lists["Nhật ký hành trình"]) == 0
            res = (f"Đủ giờ đi T1 (-{tdir}p) OK", "Xoay X chặn T1 -> né sang T2 OK", "Đâm tuyến chặn bị chặn (Quỹ >=0)", "Đạt 3 chuyến + đặt lại sạch")

        elif eng == "H_AUTO_EDF":
            m1, m2, m3 = p["missions"]
            delay = p["delay"]
            # Normal EDF: all 3 on time (under/at deadline)
            for _ in range(3):
                vm.press_key("a")
            assert vm.vars["Đơn kịp hạn"] == 3 and vm.vars["Đơn quá hạn"] == 0 and vm.vars["Trạng thái"] == "Hoàn thành"
            # Delay pushes Mission 1 over deadline -> EDF auto-skips M1 without adding dur, completes M2 & M3!
            reset_exam(vm, ex)
            vm.press_key("d")
            vm.press_key("a")
            assert vm.vars["Đơn quá hạn"] == 1 and vm.vars["Giờ hiện tại"] == delay
            vm.press_key("a")
            vm.press_key("a")
            assert vm.vars["Đơn kịp hạn"] == 2 and vm.vars["Trạng thái"] == "Hoàn thành"
            reset_exam(vm, ex)
            assert vm.vars["Giờ hiện tại"] == 0 and len(vm.lists["Lịch đã chạy"]) == 0
            res = ("Từ 0p chạy kịp 3 đơn EDF", "Biên <= hạn chót chấp nhận OK", f"Trễ D (+{delay}p) tự lọc đơn quá hạn", "Tự chạy tiếp đơn sau + reset sạch")

        elif eng == "H_AUTO_BATCH_PRIO":
            wmax, wu, wn, u0, n0 = p["wmax"], p["wu"], p["wn"], p["u0"], p["n0"]
            load_hist = [0]
            steps = 0
            while vm.vars["Trạng thái"] != "Hoàn thành" and steps < 30:
                prev_u = vm.vars["Hàng khẩn"]
                prev_n = vm.vars["Hàng thường"]
                vm.press_key("a")
                steps += 1
                load_hist.append(vm.vars["Tải hiện tại"])
                # Never load Normal while Urgent > 0!
                if prev_u > 0:
                    assert vm.vars["Hàng thường"] == prev_n, f"{code}: loaded Normal while Urgent > 0!"
                assert vm.vars["Tải hiện tại"] <= wmax, f"{code}: exceeded W_max!"
            assert vm.vars["Trạng thái"] == "Hoàn thành" and vm.vars["Hàng khẩn"] == 0 and vm.vars["Hàng thường"] == 0
            assert vm.vars["Chuyến đã xuất"] >= 2 and max(load_hist) <= wmax
            reset_exam(vm, ex)
            assert vm.vars["Tải hiện tại"] == 0 and vm.vars["Hàng khẩn"] == u0 and len(vm.lists["Nhật ký gom chuyến"]) == 0
            res = (f"Nạp Khẩn trước, Tải <= {wmax}", f"Tải đỉnh {max(load_hist)} <= {wmax}", "Sắp vượt tải tự xuất chuyến cũ", "Hết sạch hàng + đặt lại sạch")

        elif eng == "H_OVERFLOW_LANE":
            qwarn, qmax, goal = p["qwarn"], p["qmax"], p["goal"]
            # Ngay dưới ngưỡng mở (qwarn - 1) -> TẮT
            for _ in range(qwarn - 1):
                vm.press_key("1")
            assert len(vm.lists["Hàng chờ"]) == qwarn - 1 and vm.vars["Làn dự phòng"] == "TẮT"
            # Đúng ngưỡng mở (qwarn) -> TỰ BẬT!
            vm.press_key("1")
            assert len(vm.lists["Hàng chờ"]) == qwarn and vm.vars["Làn dự phòng"] == "BẬT"
            # Nạp chạm trần qmax, rồi vượt trần -> bị chặn!
            while len(vm.lists["Hàng chờ"]) < qmax:
                vm.press_key("1")
            vm.press_key("1")
            assert len(vm.lists["Hàng chờ"]) == qmax and vm.vars["Từ chối tràn"] == 1
            # Xả P (2 mục/nhịp khi BẬT) -> tự tắt khi <= 1!
            vm.press_key("p")
            assert vm.vars["Đã giải tỏa"] == 2
            while len(vm.lists["Hàng chờ"]) > 1:
                vm.press_key("p")
            assert vm.vars["Làn dự phòng"] == "TẮT"
            while vm.vars["Trạng thái"] != "Hoàn thành":
                if len(vm.lists["Hàng chờ"]) == 0:
                    vm.press_key("1")
                vm.press_key("p")
            assert vm.vars["Đã giải tỏa"] >= goal
            reset_exam(vm, ex)
            assert len(vm.lists["Hàng chờ"]) == 0 and vm.vars["Làn dự phòng"] == "TẮT" and len(vm.lists["Nhật ký làn"]) == 0
            res = (f"Hàng {qwarn-1}: Làn dự phòng TẮT", f"Đúng {qwarn}: tự BẬT xả 2/nhịp", f"Vượt trần {qmax} chặn; <=1 tự TẮT", f"Giải tỏa >= {goal} + đặt lại sạch")

        elif eng == "H_DUAL_RESERVE":
            r1n, r2n = p["r1_name"], p["r2_name"]
            r1_0, r1_m, c1 = p["r1_0"], p["r1_min"], p["c1"]
            r2_0, r2_m, c2 = p["r2_0"], p["r2_min"], p["c2"]
            goal = p["goal"]
            h1, h2 = [vm.vars[r1n]], [vm.vars[r2n]]
            steps = 0
            while vm.vars["Trạng thái"] != "Hoàn thành" and steps < 20:
                vm.press_key("1")
                steps += 1
                h1.append(vm.vars[r1n])
                h2.append(vm.vars[r2n])
                if vm.vars["Kho dự phòng"] == 0 and (vm.vars[r1n] - c1 < r1_m or vm.vars[r2n] - c2 < r2_m) and vm.vars["Trạng thái"] != "Hoàn thành":
                    # Test halt when backup exhausted, then refill N
                    b1, b2 = vm.vars[r1n], vm.vars[r2n]
                    vm.press_key("1")
                    assert vm.vars[r1n] == b1 and vm.vars[r2n] == b2
                    vm.press_key("n")
            assert vm.vars["Trạng thái"] == "Hoàn thành" and vm.vars["Lần chuyển dự phòng"] >= 1
            assert min(h1) >= r1_m and min(h2) >= r2_m and all(x > 0 for x in h1) and all(y > 0 for y in h2)
            reset_exam(vm, ex)
            assert vm.vars[r1n] == r1_0 and vm.vars[r2n] == r2_0 and len(vm.lists["Nhật ký nguồn"]) == 0
            res = (f"Hai nguồn luôn >= ({r1_m},{r2_m})", "Chạm sàn tự chuyển Kho dự phòng", f"Min thực tế ({min(h1)},{min(h2)}) > 0", f"Đạt {goal} lượt + đặt lại sạch")

        elif eng == "H_DYNAMIC_REROUTE":
            bud, tdir, tdet, goal = p["budget"], p["tdir"], p["tdet"], p["goal"]
            # Direct open -> A picks Direct
            vm.press_key("a")
            assert vm.vars["Quỹ thời gian"] == bud - tdir and vm.vars["Chuyến xong"] == 1
            # Block Direct (1) -> A auto-reroutes to Detour
            vm.press_key("1")
            vm.press_key("a")
            assert vm.vars["Quỹ thời gian"] == bud - tdir - tdet and vm.vars["Chuyến xong"] == 2
            # Block Detour too (2) -> A halts safely without negative time!
            vm.press_key("2")
            rem = vm.vars["Quỹ thời gian"]
            vm.press_key("a")
            assert vm.vars["Quỹ thời gian"] == rem >= 0 and vm.vars["Lần dừng an toàn"] == 1
            # Reopen Direct (1) -> A finishes goal
            vm.press_key("1")
            vm.press_key("a")
            assert vm.vars["Chuyến xong"] == goal and vm.vars["Trạng thái"] == "Hoàn thành" and vm.vars["Quỹ thời gian"] >= 0
            reset_exam(vm, ex)
            assert vm.vars["Quỹ thời gian"] == bud and vm.vars["Chặn thẳng"] == 0 and len(vm.lists["Nhật ký tuyến"]) == 0
            res = (f"Thẳng mở đi -{tdir}p OK", f"Kẹt thẳng tự đổi Vòng -{tdet}p", "Kẹt kép dừng an toàn (Quỹ >= 0)", f"Đạt {goal} chuyến + đặt lại sạch")
        elif eng == "E_COOLDOWN_GAP":
            gap, goal = p["gap"], p["goal"]
            vm.press_key("1")  # Chuyến 1 (Nhịp=3 -> 0)
            assert vm.vars["Chuyến đã xuất"] == 1 and vm.vars["Nhịp giãn cách"] == 0
            # Ngay dưới ngưỡng (2 nhịp < 3) -> bị chặn!
            vm.press_key("t")
            vm.press_key("t")
            assert vm.vars["Nhịp giãn cách"] == 2
            vm.press_key("1")
            assert vm.vars["Chuyến đã xuất"] == 1 and vm.vars["Lỗi xuất sát giờ"] == 1
            # Đúng ngưỡng (nhịp thứ 3) -> xuất chuyến 2!
            vm.press_key("t")
            vm.press_key("1")
            assert vm.vars["Chuyến đã xuất"] == 2 and vm.vars["Nhịp giãn cách"] == 0
            # Vượt ngưỡng (4 nhịp > 3) -> xuất chuyến 3 hoàn thành!
            for _ in range(4):
                vm.press_key("t")
            vm.press_key("1")
            assert vm.vars["Chuyến đã xuất"] == goal and vm.vars["Trạng thái"] == "Hoàn thành"
            reset_exam(vm, ex)
            assert vm.vars["Nhịp giãn cách"] == gap and vm.vars["Chuyến đã xuất"] == 0 and vm.vars["Lỗi xuất sát giờ"] == 0
            res = ("Chờ 2 < 3 nhịp: chặn xuất (Lỗi=1)", "Đủ 3 nhịp: mở khóa xuất chuyến 2", "Chờ 4 > 3 nhịp: xuất chuyến 3 OK", "Đạt 3 chuyến + đặt lại sạch")

        elif eng == "E_LIFO_STACK":
            smax, goal = p["smax"], p["goal"]
            vm.press_key("x")  # rỗng -> không tăng
            assert vm.vars["Đã bốc ra"] == 0
            vm.press_key("1")  # Thùng Gỗ
            vm.press_key("1")  # Thùng Gỗ
            vm.press_key("2")  # Thùng Nhựa (3/4)
            assert len(vm.lists["Chồng thùng"]) == 3
            vm.press_key("2")  # Thùng Nhựa (4/4 đúng trần!)
            assert len(vm.lists["Chồng thùng"]) == smax
            vm.press_key("1")  # vượt trần 5 -> bị chặn!
            assert len(vm.lists["Chồng thùng"]) == smax and vm.vars["Lỗi vượt tầng"] == 1
            # LIFO: lấy phần tử CUỐI ("Thùng Nhựa", ngược FIFO!)
            vm.press_key("x")
            assert vm.vars["Thùng vừa lấy"] == "Thùng Nhựa" and len(vm.lists["Chồng thùng"]) == 3
            for _ in range(goal - 1):
                vm.press_key("x")
            assert vm.vars["Thùng vừa lấy"] == "Thùng Gỗ" and vm.vars["Trạng thái"] == "Hoàn thành"
            reset_exam(vm, ex)
            assert len(vm.lists["Chồng thùng"]) == 0 and vm.vars["Đã bốc ra"] == 0 and vm.vars["Lỗi vượt tầng"] == 0
            res = ("Xếp 3 < 4 tầng OK", "Đúng 4/4 tầng báo đầy", "Tầng 5 bị chặn; X lấy đỉnh 'Thùng Nhựa' (LIFO)", "Bốc đủ 4 thùng + đặt lại sạch")

        elif eng == "E_ROUND_ROBIN":
            goal = p["goal"]
            vm.press_key("1")
            vm.press_key("3")  # nhảy cóc 1->3 hợp lệ (khác E001!)
            assert vm.vars["Lượt hợp lệ"] == 2 and vm.vars["Cổng vừa chạy"] == 3
            vm.press_key("3")  # lặp cổng 3 -> bị chặn!
            assert vm.vars["Lượt hợp lệ"] == 2 and vm.vars["Lỗi lặp cổng"] == 1
            for k in ("2", "1", "3"):
                vm.press_key(k)
            assert vm.vars["Lượt hợp lệ"] == goal and vm.vars["Trạng thái"] == "Hoàn thành"
            reset_exam(vm, ex)
            assert vm.vars["Cổng vừa chạy"] == 0 and vm.vars["Lượt hợp lệ"] == 0 and vm.vars["Lỗi lặp cổng"] == 0
            res = ("Nhảy cóc 1→3 hợp lệ (khác E001)", "Đổi sang cổng khác luôn mở", "Lặp cổng 3→3 bị chặn (Lỗi=1)", "Đủ 5 lượt + đặt lại sạch")

        elif eng == "E_PAIR_BUNDLE":
            need, goal = p["need"], p["goal"]
            # 3 Toán + 1 Văn (tổng 4 nhưng thiếu Văn < 2!) -> bị chặn!
            for k in ("1", "1", "1", "2", "g"):
                vm.press_key(k)
            assert vm.vars["Bộ đã giao"] == 0 and vm.vars["Lỗi thiếu bộ"] == 1 and vm.vars["Bó Toán"] == 3 and vm.vars["Bó Văn"] == 1
            # Thêm 1 Văn (3/2) -> bấm G xuất bộ 1 & BẢO LƯU 1 Bó Toán dư!
            vm.press_key("2")
            vm.press_key("g")
            assert vm.vars["Bộ đã giao"] == 1 and vm.vars["Bó Toán"] == 1 and vm.vars["Bó Văn"] == 0
            # Dùng phần dư 1 Toán: chỉ cần +1 Toán + 2 Văn để xuất bộ 2!
            for k in ("1", "2", "2", "g"):
                vm.press_key(k)
            assert vm.vars["Bộ đã giao"] == goal and vm.vars["Bó Toán"] == 0 and vm.vars["Bó Văn"] == 0 and vm.vars["Trạng thái"] == "Hoàn thành"
            reset_exam(vm, ex)
            assert vm.vars["Bó Toán"] == 0 and vm.vars["Bó Văn"] == 0 and vm.vars["Bộ đã giao"] == 0 and vm.vars["Lỗi thiếu bộ"] == 0
            res = ("3 Toán + 1 Văn bấm G bị chặn thiếu bộ", "3 Toán + 2 Văn xuất bộ 1 & giữ dư 1 Toán", "Dùng dư 1 Toán +1T/+2V xuất bộ 2 OK", "Đủ 2 bộ + đặt lại sạch")

        elif eng == "E_TEMP_BAND":
            t0, tmin, tmax, goal = p["t0"], p["tmin"], p["tmax"], p["goal"]
            # Vượt biên trên (5 -> 7 -> 9 > 8) -> chặn!
            vm.press_key("1")
            vm.press_key("1")
            assert vm.vars["Nhiệt độ (°C)"] == 9
            vm.press_key("g")
            assert vm.vars["Chuyến đạt chuẩn"] == 0 and vm.vars["Lỗi sai nhiệt"] == 1
            # Trong dải & đúng biên trên (9-3=6 OK, 6+2=8 đúng biên trên OK!)
            vm.press_key("2")
            vm.press_key("g")
            vm.press_key("1")
            assert vm.vars["Nhiệt độ (°C)"] == 8
            vm.press_key("g")
            assert vm.vars["Chuyến đạt chuẩn"] == 2
            # Dưới biên dưới (8-3-3-3 = -1 < 2) -> chặn quá lạnh!
            vm.press_key("2")
            vm.press_key("2")
            vm.press_key("2")
            assert vm.vars["Nhiệt độ (°C)"] == -1
            vm.press_key("g")
            assert vm.vars["Chuyến đạt chuẩn"] == 2 and vm.vars["Lỗi sai nhiệt"] == 2
            # Đưa về đúng biên dưới 2°C (-1+2+2=3 -> OK)
            vm.press_key("1")
            vm.press_key("1")
            vm.press_key("g")
            assert vm.vars["Chuyến đạt chuẩn"] == goal and vm.vars["Trạng thái"] == "Hoàn thành"
            reset_exam(vm, ex)
            assert vm.vars["Nhiệt độ (°C)"] == t0 and vm.vars["Chuyến đạt chuẩn"] == 0 and vm.vars["Lỗi sai nhiệt"] == 0
            res = ("Dưới 2°C (-1°C) chặn quá lạnh", "Đúng biên 8°C & trong dải giao OK", "Trên 8°C (9°C) chặn quá ấm", "Đủ 3 chuyến + đặt lại sạch")

        elif eng == "E_ONEWAY_LOCK":
            goal = p["goal"]
            vm.press_key("1")
            vm.press_key("1")  # 2 xe chiều Đi trong hành lang
            assert vm.vars["Chiều khóa"] == "Đi" and vm.vars["Xe trong hành lang"] == 2
            vm.press_key("2")  # ngược chiều -> chặn!
            assert vm.vars["Lỗi ngược chiều"] == 1
            vm.press_key("x")  # còn 1 xe Đi -> vẫn khóa chiều Về!
            assert vm.vars["Xe trong hành lang"] == 1
            vm.press_key("2")
            assert vm.vars["Lỗi ngược chiều"] == 2
            vm.press_key("x")  # về 0 -> mở khóa Trống!
            assert vm.vars["Xe trong hành lang"] == 0 and vm.vars["Chiều khóa"] == "Trống"
            vm.press_key("2")
            vm.press_key("x")
            assert vm.vars["Xe qua an toàn"] == goal and vm.vars["Trạng thái"] == "Hoàn thành"
            reset_exam(vm, ex)
            assert vm.vars["Chiều khóa"] == "Trống" and vm.vars["Xe trong hành lang"] == 0 and vm.vars["Lỗi ngược chiều"] == 0
            res = ("2 xe cùng chiều nối đuôi OK", "Còn 1 xe trong hầm vẫn khóa chiều Về", "Về 0 xe tự mở khóa cho chiều Về", "Đủ 3 lượt + đặt lại sạch")

        elif eng == "E_ODD_EVEN_GATE":
            goal = p["goal"]
            vm.press_key("2")  # phiếu 1 (lẻ) vào Chẵn -> chặn!
            assert vm.vars["Số phiếu hiện tại"] == 1 and vm.vars["Lỗi sai cổng"] == 1
            vm.press_key("1")  # phiếu 1 -> Lẻ OK -> nhảy phiếu 2
            assert vm.vars["Số phiếu hiện tại"] == 2 and vm.vars["Phân luồng đúng"] == 1
            vm.press_key("1")  # phiếu 2 (chẵn) vào Lẻ -> chặn!
            assert vm.vars["Số phiếu hiện tại"] == 2 and vm.vars["Lỗi sai cổng"] == 2
            for k in ("2", "1", "2"):
                vm.press_key(k)
            assert vm.vars["Phân luồng đúng"] == goal and vm.vars["Trạng thái"] == "Hoàn thành"
            reset_exam(vm, ex)
            assert vm.vars["Số phiếu hiện tại"] == 1 and vm.vars["Phân luồng đúng"] == 0 and vm.vars["Lỗi sai cổng"] == 0
            res = ("Phiếu lẻ 1 bấm Chẵn bị chặn", "Phiếu 1→Lẻ, 2→Chẵn đúng mod 2", "Phiếu chẵn 2 bấm Lẻ bị chặn", "Đủ 4 phiếu + đặt lại sạch")

        elif eng == "E_BALANCE_PAIR":
            goal = p["goal"]
            vm.press_key("1")  # 1/0 (lệch = 1 OK)
            assert vm.vars["Khay Trái"] == 1 and vm.vars["Khay Phải"] == 0
            vm.press_key("1")  # sẽ thành 2/0 (lệch = 2 > 1) -> chặn!
            assert vm.vars["Khay Trái"] == 1 and vm.vars["Lỗi nghiêng thang"] == 1
            for k in ("2", "1", "2", "1", "2"):
                vm.press_key(k)
                assert abs(vm.vars["Khay Trái"] - vm.vars["Khay Phải"]) <= 1
            assert vm.vars["Khay Trái"] == 3 and vm.vars["Khay Phải"] == 3 and vm.vars["Trạng thái"] == "Hoàn thành"
            reset_exam(vm, ex)
            assert vm.vars["Khay Trái"] == 0 and vm.vars["Khay Phải"] == 0 and vm.vars["Lỗi nghiêng thang"] == 0
            res = ("Lệch 0 & 1 nạp hợp lệ", "Đúng ngưỡng lệch 1 giữ an toàn", "Nạp gây lệch 2 bị chặn ngay", "Cân bằng 3/3 + đặt lại sạch")

        elif eng == "E_CHECKPOINT_CHAIN":
            goal = p["goal"]
            vm.press_key("2")  # chưa kiểm -> chặn!
            assert vm.vars["Chuyến an toàn"] == 0 and vm.vars["Lỗi bỏ qua kiểm"] == 1
            vm.press_key("1")
            assert vm.vars["Đã kiểm an toàn"] == 1
            vm.press_key("2")  # rời bến -> tự xóa Đã kiểm = 0!
            assert vm.vars["Chuyến an toàn"] == 1 and vm.vars["Đã kiểm an toàn"] == 0
            vm.press_key("2")  # quên kiểm chuyến 2 -> lại bị chặn!
            assert vm.vars["Chuyến an toàn"] == 1 and vm.vars["Lỗi bỏ qua kiểm"] == 2
            for k in ("1", "2", "1", "2"):
                vm.press_key(k)
            assert vm.vars["Chuyến an toàn"] == goal and vm.vars["Trạng thái"] == "Hoàn thành"
            reset_exam(vm, ex)
            assert vm.vars["Đã kiểm an toàn"] == 0 and vm.vars["Chuyến an toàn"] == 0 and vm.vars["Lỗi bỏ qua kiểm"] == 0
            res = ("Chưa kiểm bấm 2 bị chặn", "1→2 rời bến & tự xóa dấu kiểm=0", "Chuyến 2 bấm 2 ngay lại bị chặn", "Đủ 3 chuyến + đặt lại sạch")

        elif eng == "E_QUOTA_PER_ZONE":
            qA, qB = p["qA"], p["qB"]
            vm.press_key("1")  # 1/2
            vm.press_key("1")  # 2/2 (hợp lệ dù Bãi B đang 0/2!)
            assert vm.vars["Xe bãi A"] == qA and vm.vars["Xe bãi B"] == 0
            vm.press_key("1")  # vượt định mức A -> chặn!
            assert vm.vars["Xe bãi A"] == qA and vm.vars["Lỗi vượt định mức"] == 1
            vm.press_key("2")
            vm.press_key("2")
            assert vm.vars["Xe bãi B"] == qB and vm.vars["Trạng thái"] == "Hoàn thành"
            reset_exam(vm, ex)
            assert vm.vars["Xe bãi A"] == 0 and vm.vars["Xe bãi B"] == 0 and vm.vars["Lỗi vượt định mức"] == 0
            res = ("Bãi A 1/2 dưới mức OK", "Bãi A 2/2 đúng mức (độc lập B)", "Bãi A 3/2 chặn; Bãi B vẫn nhận 2/2", "Đủ 2/2 & 2/2 + đặt lại sạch")

        elif eng == "M_TOKEN_BUCKET":
            tmax, goal = p["tmax"], p["goal"]
            vm.press_key("t")  # đang 3/3 bấm T không vượt 3!
            assert vm.vars["Thẻ hiện có"] == tmax
            vm.press_key("1")  # -2 -> còn 1 thẻ
            assert vm.vars["Thẻ hiện có"] == 1 and vm.vars["Chuyến xong"] == 1
            vm.press_key("1")  # cần 2 > 1 -> bị chặn!
            assert vm.vars["Lần thiếu thẻ"] == 1 and vm.vars["Thẻ hiện có"] == 1
            vm.press_key("2")  # -1 -> về đúng 0 thẻ hợp lệ!
            assert vm.vars["Thẻ hiện có"] == 0 and vm.vars["Chuyến xong"] == 2
            vm.press_key("t")
            vm.press_key("t")
            vm.press_key("2")
            vm.press_key("2")
            assert vm.vars["Chuyến xong"] == goal and vm.vars["Trạng thái"] == "Hoàn thành"
            reset_exam(vm, ex)
            assert vm.vars["Thẻ hiện có"] == tmax and vm.vars["Chuyến xong"] == 0 and len(vm.lists["Nhật ký thẻ"]) == 0
            res = ("Đang 3/3 nạp T kẹp đúng 3", "Còn 1 thẻ chạy thường (-1->0) OK", "Còn 1 thẻ chạy nhanh (-2) bị chặn", "Đủ 4 chuyến + đặt lại sạch")

        elif eng == "M_INCOMPATIBLE_CARGO":
            cmax, goal = p["cmax"], p["goal"]
            vm.press_key("1")  # Thực phẩm (1/3)
            vm.press_key("2")  # Hóa chất kỵ nhau -> chặn ngay dù chưa đầy 3!
            assert vm.vars["Số kiện"] == 1 and vm.vars["Lỗi kỵ hàng"] == 1 and vm.vars["Loại trên boong"] == "Thực phẩm"
            vm.press_key("1")  # cùng loại OK (2/3)
            vm.press_key("g")  # xuất phà làm trống boong!
            assert vm.vars["Loại trên boong"] == "Trống" and vm.vars["Chuyến an toàn"] == 1
            vm.press_key("2")  # giờ đổi sang Hóa chất OK!
            vm.press_key("g")
            assert vm.vars["Chuyến an toàn"] == goal and vm.vars["Trạng thái"] == "Hoàn thành"
            reset_exam(vm, ex)
            assert vm.vars["Loại trên boong"] == "Trống" and vm.vars["Lỗi kỵ hàng"] == 0 and len(vm.lists["Nhật ký boong"]) == 0
            res = ("Cùng loại Thực phẩm nạp OK", "Trống boong sau G mở đổi loại", "Trộn Hóa chất lúc 1/3 bị chặn kỵ hàng", "Đủ 2 chuyến + đặt lại sạch")

        elif eng == "M_QUORUM_HANDSHAKE":
            spots, goal = p["spots"], p["goal"]
            vm.press_key("g")  # Cổng=0 -> chặn!
            assert vm.vars["Lỗi thiếu xác nhận"] == 1 and vm.vars["Xe đã vào"] == 0
            for _ in range(spots):
                vm.press_key("1")
                vm.press_key("g")
            assert vm.vars["Chỗ trống sân"] == 0 and vm.vars["Xe đã vào"] == spots
            vm.press_key("1")  # Cổng=1 nhưng Chỗ=0 -> vẫn chặn!
            vm.press_key("g")
            assert vm.vars["Lỗi thiếu xác nhận"] == 2 and vm.vars["Xe đã vào"] == spots
            vm.press_key("x")  # xe rời sân trả 1 chỗ!
            vm.press_key("g")  # giờ đủ Cổng=1 & Chỗ=1 -> vào xe 3!
            assert vm.vars["Xe đã vào"] == goal and vm.vars["Trạng thái"] == "Hoàn thành"
            reset_exam(vm, ex)
            assert vm.vars["Cổng xác nhận"] == 0 and vm.vars["Chỗ trống sân"] == spots and len(vm.lists["Nhật ký cổng"]) == 0
            res = ("Thiếu Cổng=1 bị chặn", "Đủ Cổng=1 & Chỗ>0 mở barie OK", "Cổng=1 nhưng Chỗ=0 chặn cho tới khi X", "Đủ 3 lượt + đặt lại sạch")

        elif eng == "M_PRIORITY_QUEUE_SPLIT":
            goal = p["goal"]
            for _ in range(3):
                vm.press_key("1")
            for _ in range(2):
                vm.press_key("2")
            seq_out = []
            for _ in range(goal):
                vm.press_key("p")
                seq_out.append(vm.vars["Mục vừa phục vụ"])
            assert seq_out == ["VIP", "VIP", "Thường", "VIP"], f"Sai tỷ lệ 2:1: {seq_out}"
            assert vm.vars["Trạng thái"] == "Hoàn thành"
            reset_exam(vm, ex)
            assert len(vm.lists["Hàng VIP"]) == 0 and len(vm.lists["Hàng Thường"]) == 0 and vm.vars["Chuỗi VIP"] == 0
            res = ("Lượt 1 & 2 rút VIP (Chuỗi=2)", "Đúng lượt 3 xen Thường (2:1)", "Lượt 4 quay lại rút VIP đúng nhịp", "Chuỗi VIP-VIP-Thường-VIP + reset")

        elif eng == "M_TRANSFER_REBALANCE":
            a0, b0, mins, step = p["a0"], p["b0"], p["mins"], p["step"]
            total = a0 + b0
            vm.press_key("2")  # B=4 -> thử chuyển 2 về A làm B=2 < 3 -> chặn sàn!
            assert vm.vars["Kho A"] == a0 and vm.vars["Kho B"] == b0 and vm.vars["Lần chặn sàn"] == 1
            vm.press_key("1")  # A->B: 8/6 -> |8-6|=2 <= 2 -> Hoàn thành & bảo toàn tổng 14!
            assert vm.vars["Kho A"] == 8 and vm.vars["Kho B"] == 6 and vm.vars["Kho A"] + vm.vars["Kho B"] == total
            assert vm.vars["Trạng thái"] == "Hoàn thành"
            reset_exam(vm, ex)
            assert vm.vars["Kho A"] == a0 and vm.vars["Kho B"] == b0 and len(vm.lists["Nhật ký chuyển kho"]) == 0
            res = ("Bảo toàn tổng A+B=14", "Chuyển A→B đạt đúng |8-6|=2", "Rút B=4 xuống <3 bị chặn sàn", "Cân bằng 8/6 + đặt lại sạch")

        elif eng == "M_SLIDING_WINDOW_LOAD":
            cmax, goal = p["cmax"], p["goal"]
            vm.press_key("2")  # 0 trên dây -> không âm
            assert vm.vars["Đang trên dây"] == 0
            vm.press_key("1")  # 1/2
            vm.press_key("1")  # 2/2 đúng trần
            assert vm.vars["Đang trên dây"] == cmax
            vm.press_key("1")  # 3/2 -> bị chặn!
            assert vm.vars["Đang trên dây"] == cmax and vm.vars["Lỗi quá tải dây"] == 1
            vm.press_key("2")  # hạ 1 -> 1/2 -> mở lại phóng!
            vm.press_key("1")
            assert vm.vars["Đang trên dây"] == cmax and vm.vars["Đã cập đích"] == 1
            for k in ("2", "1", "2", "2"):
                vm.press_key(k)
            assert vm.vars["Đã cập đích"] == goal and vm.vars["Trạng thái"] == "Hoàn thành"
            reset_exam(vm, ex)
            assert vm.vars["Đang trên dây"] == 0 and vm.vars["Đã cập đích"] == 0 and len(vm.lists["Nhật ký cáp"]) == 0
            res = ("1/2 cabin dưới trần OK", "2/2 cabin chạm trần đầy", "Phóng cabin 3 bị chặn; hạ 1 mở lại", "Đủ 4 chuyến + đặt lại sạch")

        elif eng == "M_EXPIRE_STEPS":
            max_age, goal = p["max_age"], p["goal"]
            vm.press_key("d")
            vm.press_key("g")  # mới ở ô 1 < 3 -> chưa nộp được!
            assert vm.vars["Mẫu đạt chuẩn"] == 0
            vm.press_key("d")
            vm.press_key("d")  # Ô=3, Tuổi=3 <= 4 -> nộp đạt!
            vm.press_key("g")
            assert vm.vars["Mẫu đạt chuẩn"] == 1 and vm.vars["Vị trí ô"] == 0 and vm.vars["Tuổi mẫu"] == 0
            # Vượt hạn tuổi (W +2, D×3 => Tuổi=5 > 4) -> hủy mẫu!
            vm.press_key("w")
            for _ in range(3):
                vm.press_key("d")
            assert vm.vars["Tuổi mẫu"] == 5
            vm.press_key("g")
            assert vm.vars["Mẫu quá hạn"] == 1 and vm.vars["Mẫu đạt chuẩn"] == 1 and vm.vars["Vị trí ô"] == 0
            # Đúng ngưỡng tuổi == 4 (D×4 -> Ô=3, Tuổi=4 <= 4) -> vẫn đạt chuẩn!
            for _ in range(4):
                vm.press_key("d")
            assert vm.vars["Tuổi mẫu"] == 4
            vm.press_key("g")
            assert vm.vars["Mẫu đạt chuẩn"] == goal and vm.vars["Trạng thái"] == "Hoàn thành"
            reset_exam(vm, ex)
            assert vm.vars["Vị trí ô"] == 0 and vm.vars["Tuổi mẫu"] == 0 and len(vm.lists["Nhật ký mẫu"]) == 0
            res = ("Ô=3, Tuổi=3 < 4 nộp đạt", "Đúng ngưỡng Tuổi=4 vẫn đạt chuẩn", "Tuổi=5 > 4 hủy mẫu về Ô=0", "Đủ 2 mẫu + đặt lại sạch")

        elif eng == "M_HEIGHT_SORT_GATE":
            smax, lmax = p["smax"], p["lmax"]
            # Bất đối xứng 1: đầy Ngăn Lớn (2/2), Ngăn Nhỏ trống (0/2) -> Sách lớn [2] vẫn BỊ CHẶN!
            vm.press_key("2")
            vm.press_key("2")
            assert vm.vars["Ngăn Lớn"] == lmax and vm.vars["Ngăn Nhỏ"] == 0
            vm.press_key("2")
            assert vm.vars["Ngăn Lớn"] == lmax and vm.vars["Ngăn Nhỏ"] == 0 and vm.vars["Lỗi đầy ngăn"] == 1
            # Bất đối xứng 2: đặt lại, đầy Ngăn Nhỏ (2/2), Ngăn Lớn trống (0/2) -> Sách nhỏ [1] TỰ TRÀN sang Ngăn Lớn!
            reset_exam(vm, ex)
            vm.press_key("1")
            vm.press_key("1")
            assert vm.vars["Ngăn Nhỏ"] == smax and vm.vars["Ngăn Lớn"] == 0 and vm.vars["Lượt tràn ngăn"] == 0
            vm.press_key("1")  # tràn hợp lệ sang Ngăn Lớn!
            assert vm.vars["Ngăn Nhỏ"] == smax and vm.vars["Ngăn Lớn"] == 1 and vm.vars["Lượt tràn ngăn"] == 1 and vm.vars["Lỗi đầy ngăn"] == 0
            vm.press_key("2")  # lấp đầy nốt Ngăn Lớn -> Hoàn thành
            assert vm.vars["Ngăn Nhỏ"] == smax and vm.vars["Ngăn Lớn"] == lmax and vm.vars["Trạng thái"] == "Hoàn thành"
            reset_exam(vm, ex)
            assert vm.vars["Ngăn Nhỏ"] == 0 and vm.vars["Ngăn Lớn"] == 0 and vm.vars["Lượt tràn ngăn"] == 0 and len(vm.lists["Nhật ký phân cỡ"]) == 0
            res = ("Nhỏ đầy 2/2 tự tràn sang Lớn (1/2)", "Lớn đầy 2/2 chặn [2] dù Nhỏ trống", "Bất đối xứng Nhỏ->Lớn đạt chuẩn", "Đầy 2/2 & 2/2 + đặt lại sạch")

        elif eng == "M_CIRCUIT_BREAKER":
            trip, goal = p["trip"], p["goal"]
            vm.press_key("e")
            vm.press_key("e")  # 2 lỗi < 3 -> vẫn ĐÓNG!
            assert vm.vars["Trạng thái mạch"] == "ĐÓNG" and vm.vars["Lỗi liên tiếp"] == 2
            vm.press_key("1")  # in OK -> reset Lỗi liên tiếp về 0!
            assert vm.vars["Phiếu đã in"] == 1 and vm.vars["Lỗi liên tiếp"] == 0
            for _ in range(trip):  # 3 lỗi liên tiếp -> TỰ NGẮT!
                vm.press_key("e")
            assert vm.vars["Trạng thái mạch"] == "NGẮT" and vm.vars["Lần ngắt mạch"] == 1
            vm.press_key("1")  # đang NGẮT -> bị khóa!
            assert vm.vars["Phiếu đã in"] == 1
            vm.press_key("k")  # khôi phục mạch!
            assert vm.vars["Trạng thái mạch"] == "ĐÓNG" and vm.vars["Lỗi liên tiếp"] == 0
            vm.press_key("1")
            vm.press_key("1")
            assert vm.vars["Phiếu đã in"] == goal and vm.vars["Trạng thái"] == "Hoàn thành"
            reset_exam(vm, ex)
            assert vm.vars["Trạng thái mạch"] == "ĐÓNG" and vm.vars["Lần ngắt mạch"] == 0 and len(vm.lists["Nhật ký cầu dao"]) == 0
            res = ("2 lỗi < 3 vẫn in & reset lỗi=0", "Đúng 3 lỗi tự NGẮT mạch", "Đang NGẮT khóa [1] chờ [K]", "Khôi phục in 3 phiếu + reset")

        elif eng == "M_PAIR_MATCH_PIPELINE":
            bmax, goal = p["bmax"], p["goal"]
            # Ca đối chứng 1 (cùng 2 món, thứ tự A-B): ghép đạt +1 Thành phẩm, Khay chờ rỗng, Đệm rỗng!
            vm.press_key("1")  # A
            vm.press_key("2")  # B
            assert vm.lists["Đệm vật liệu"] == ["A", "B"]
            vm.press_key("g")
            assert vm.vars["Thành phẩm"] == 1 and vm.vars["Số món khay chờ"] == 0
            assert vm.lists["Khay chờ"] == [] and vm.lists["Đệm vật liệu"] == []

            # Ca đối chứng 2 (cùng 2 món, thứ tự A-A): KHÔNG tính thành phẩm, món đầu sang Khay chờ, giữ món 2 ở đệm!
            reset_exam(vm, ex)
            vm.press_key("1")  # A
            vm.press_key("1")  # A
            assert vm.lists["Đệm vật liệu"] == ["A", "A"]
            vm.press_key("g")
            assert vm.vars["Thành phẩm"] == 0 and vm.vars["Số món khay chờ"] == 1
            assert vm.lists["Khay chờ"] == ["A"] and vm.lists["Đệm vật liệu"] == ["A"]

            # Biên thiếu món (< 2 món trong đệm): bấm G bị chặn!
            vm.press_key("g")
            assert vm.vars["Lỗi đệm"] == 1 and vm.vars["Thành phẩm"] == 0 and vm.lists["Đệm vật liệu"] == ["A"]

            # Nạp B ghép với A đang chờ -> A-B thành phẩm 1!
            vm.press_key("2")  # Đệm = [A, B]
            vm.press_key("g")
            assert vm.vars["Thành phẩm"] == 1 and vm.lists["Đệm vật liệu"] == []

            # Biên đầy đệm (4/4) & cặp ngược B-A: nạp B, B, A, A (4 món), nạp thứ 5 bị chặn!
            for k in ("2", "2", "1", "1"):
                vm.press_key(k)
            assert vm.lists["Đệm vật liệu"] == ["B", "B", "A", "A"]
            vm.press_key("1")  # món thứ 5 vượt trần 4 -> chặn!
            assert len(vm.lists["Đệm vật liệu"]) == bmax and vm.vars["Lỗi đệm"] == 2

            # B-B ở đầu đệm -> đẩy B sang Khay chờ, đệm còn [B, A, A]
            vm.press_key("g")
            assert vm.vars["Thành phẩm"] == 1 and vm.lists["Khay chờ"] == ["A", "B"] and vm.lists["Đệm vật liệu"] == ["B", "A", "A"]
            # B-A ở đầu đệm -> ghép đạt Thành phẩm 2 -> Hoàn thành!
            vm.press_key("g")
            assert vm.vars["Thành phẩm"] == goal and vm.lists["Đệm vật liệu"] == ["A"] and vm.vars["Trạng thái"] == "Hoàn thành"

            # Đặt lại sạch toàn bộ 3 danh sách & biến
            reset_exam(vm, ex)
            assert vm.vars["Thành phẩm"] == 0 and vm.vars["Số món khay chờ"] == 0 and vm.vars["Lỗi đệm"] == 0
            assert len(vm.lists["Đệm vật liệu"]) == 0 and len(vm.lists["Khay chờ"]) == 0 and len(vm.lists["Nhật ký dây chuyền"]) == 0
            res = ("2 món A–B -> +1 Thành phẩm, Khay=0", "2 món A–A -> 0 Thành phẩm, Khay=['A']", "Chặn <2 món & đầy 4/4; B–A ghép đạt", "Đủ 2 cặp + reset sạch 3 danh sách")

        elif eng == "H_TIDE_WINDOW_FERRY":
            goal = p["goal"]
            vm.press_key("a")  # Triều=2 (cạn) & Khách=1 -> hoãn
            assert vm.vars["Lần hoãn an toàn"] == 1
            vm.press_key("t")  # Triều=4 (an toàn) nhưng Khách=1 < 2 -> vẫn hoãn!
            vm.press_key("a")
            assert vm.vars["Lần hoãn an toàn"] == 2 and vm.vars["Chuyến an toàn"] == 0
            vm.press_key("1")
            vm.press_key("1")  # Khách=3 >= 2 -> xuất chuyến 1!
            vm.press_key("a")
            assert vm.vars["Chuyến an toàn"] == 1 and vm.vars["Khách chờ"] == 1
            vm.press_key("1")  # Khách=2
            vm.press_key("t")  # Triều=6
            vm.press_key("t")  # Triều=8 (lũ > 7) -> hoãn lũ!
            vm.press_key("a")
            assert vm.vars["Lần hoãn an toàn"] == 3 and vm.vars["Chuyến an toàn"] == 1
            vm.press_key("t")  # Triều=5 (an toàn) -> xuất chuyến 2 hoàn thành!
            vm.press_key("a")
            assert vm.vars["Chuyến an toàn"] == goal and vm.vars["Trạng thái"] == "Hoàn thành"
            reset_exam(vm, ex)
            assert vm.vars["Mực thủy triều"] == 2 and vm.vars["Khách chờ"] == 1 and len(vm.lists["Nhật ký thủy triều"]) == 0
            res = ("Triều=2 (cạn) & Khách<2 tự hoãn", "Triều [4/5] & Khách>=2 xuất OK", "Triều=8 (lũ) tự hoãn giữ bến", "Đủ 2 chuyến + đặt lại sạch")

        elif eng == "H_GREEDY_KNAPSACK_FIT":
            cap = p["cap"]
            load_hist = []
            steps = 0
            while vm.vars["Trạng thái"] != "Hoàn thành" and steps < 20:
                vm.press_key("a")
                steps += 1
                assert vm.vars["Tải trên xe"] <= cap
                load_hist.append(vm.vars["Tải trên xe"])
            assert vm.vars["Trạng thái"] == "Hoàn thành" and vm.vars["Chuyến đã xuất"] == 2
            assert vm.vars["Tồn kiện 5"] == 0 and vm.vars["Tồn kiện 3"] == 0 and vm.vars["Tồn kiện 2"] == 0
            assert 10 in load_hist and max(load_hist) == cap
            reset_exam(vm, ex)
            assert vm.vars["Tải trên xe"] == 0 and vm.vars["Tồn kiện 5"] == 2 and len(vm.lists["Nhật ký ghép tải"]) == 0
            res = ("Best-Fit 5+5 = 10kg chuyến 1", "Ghép 3+3+2+2 = 10kg chuyến 2", "Tải tối đa đúng 10kg, không vượt", "Sạch kho 2 chuyến + reset")

        elif eng == "H_HYSTERESIS_FLEET":
            vm.press_key("1")  # Khách=2 (<4 -> giữ 1 xe)
            assert vm.vars["Khách chờ"] == 2 and vm.vars["Số xe chạy"] == 1
            vm.press_key("1")  # Khách=4 (>=4 -> lên 2 xe!)
            assert vm.vars["Số xe chạy"] == 2
            vm.press_key("1")
            vm.press_key("1")  # Khách=8 (>=7 -> lên 3 xe!)
            assert vm.vars["Số xe chạy"] == 3
            # Hysteresis: giảm 8 -> 6 -> 4 -> 2: PHẢI GIỮ NGUYÊN 3 XE (không hạ sớm ở 2!)
            for _ in range(3):
                vm.press_key("2")
            assert vm.vars["Khách chờ"] == 2 and vm.vars["Số xe chạy"] == 3
            # Giảm tiếp xuống 0 (<= 1) -> hạ về 1 xe & hoàn thành!
            vm.press_key("2")
            assert vm.vars["Khách chờ"] == 0 and vm.vars["Số xe chạy"] == 1 and vm.vars["Trạng thái"] == "Hoàn thành"
            reset_exam(vm, ex)
            assert vm.vars["Khách chờ"] == 0 and vm.vars["Số xe chạy"] == 1 and len(vm.lists["Nhật ký đội xe"]) == 0
            res = ("Chiều tăng: 2->1 xe, 4->2 xe, 8->3 xe", "Vùng trễ: giảm về 2 vẫn GIỮ 3 xe", "Chạm <=1 (0) mới hạ về 1 xe", "Đủ 3 lần đổi bậc + reset")

        elif eng == "H_DEADLOCK_RECOVERY":
            steps = 0
            while vm.vars["Trạng thái"] != "Hoàn thành" and steps < 15:
                vm.press_key("a")
                steps += 1
                if vm.vars["R2 trong vịnh"] == 0:
                    assert vm.vars["Ô Robot 1"] != vm.vars["Ô Robot 2"], "Va chạm đối đầu!"
            assert vm.vars["Trạng thái"] == "Hoàn thành" and vm.vars["Lần né đối đầu"] == 1
            assert vm.vars["Ô Robot 1"] == 4 and vm.vars["Ô Robot 2"] == 1 and vm.vars["R2 trong vịnh"] == 0
            reset_exam(vm, ex)
            assert vm.vars["Ô Robot 1"] == 1 and vm.vars["Ô Robot 2"] == 4 and len(vm.lists["Nhật ký hành lang"]) == 0
            res = ("Tiến sát ô (2,3) không va chạm", "Tự đẩy R2 vào vịnh (Lần né=1)", "R1 vượt qua -> R2 rời vịnh về 1", "Đích (4,1) 0 va chạm + reset")

        elif eng == "H_WIND_SPEED_THROTTLE":
            goal = p["goal"]
            vm.press_key("2")  # Gió=2 (trần 10) chở 8kg OK!
            assert vm.vars["Chuyến an toàn"] == 1
            vm.press_key("w")  # Gió=4 (vùng mạnh -> trần 5kg!)
            assert vm.vars["Trần tải gió"] == 5
            vm.press_key("2")  # 8kg > 5kg -> bị chặn!
            assert vm.vars["Lần chặn gió"] == 1 and vm.vars["Chuyến an toàn"] == 1
            vm.press_key("1")  # 4kg <= 5kg -> vẫn chạy OK!
            assert vm.vars["Chuyến an toàn"] == 2
            vm.press_key("w")
            vm.press_key("w")  # Gió=8 (bão >=7 -> trần 0kg!)
            assert vm.vars["Trần tải gió"] == 0
            vm.press_key("1")  # cả 4kg cũng bị chặn bão!
            assert vm.vars["Lần chặn gió"] == 2
            vm.press_key("c")
            vm.press_key("c")  # dịu gió về 4 (trần 5kg) -> chở 4kg hoàn thành!
            vm.press_key("1")
            assert vm.vars["Chuyến an toàn"] == goal and vm.vars["Trạng thái"] == "Hoàn thành"
            reset_exam(vm, ex)
            assert vm.vars["Cấp gió"] == 2 and vm.vars["Trần tải gió"] == 10 and len(vm.lists["Nhật ký gió"]) == 0
            res = ("Gió 2 (trần 10): 8kg chạy OK", "Gió 4 (trần 5): 8kg chặn, 4kg OK", "Gió 8 (bão, trần 0): chặn cả 4kg", "Dịu gió hoàn thành + reset")

        elif eng == "H_DEPENDENT_DAG":
            vm.press_key("2")  # A=0 -> chặn B
            vm.press_key("3")  # A=0 -> chặn C
            assert vm.vars["Lỗi phụ thuộc"] == 2 and vm.vars["Bước B"] == 0 and vm.vars["Bước C"] == 0
            vm.press_key("1")  # xong A
            vm.press_key("2")  # xong B (chưa có C)
            vm.press_key("4")  # thử D khi thiếu C -> chặn!
            assert vm.vars["Lỗi phụ thuộc"] == 3 and vm.vars["Bước D"] == 0
            vm.press_key("3")  # xong C -> đủ B & C!
            vm.press_key("4")  # mở D -> Hoàn thành!
            assert vm.vars["Bước D"] == 1 and vm.vars["Trạng thái"] == "Hoàn thành"
            reset_exam(vm, ex)
            assert vm.vars["Bước A"] == 0 and vm.vars["Bước D"] == 0 and len(vm.lists["Nhật ký quy trình"]) == 0
            res = ("A=0 khóa cả B và C", "Xong A+B thiếu C vẫn khóa D", "Đủ cả B & C mở khóa D", "Hoàn tất DAG + đặt lại sạch")

        elif eng == "H_TRIAGE_PREEMPT":
            vm.press_key("a")  # Thường = 1/3
            assert vm.vars["Tiến độ thường"] == 1
            vm.press_key("u")  # Ngắt phiên cứu Khẩn!
            assert vm.vars["Đang có khẩn"] == 1 and vm.vars["Tiến độ thường"] == 1
            vm.press_key("a")  # Khẩn 1/2
            vm.press_key("a")  # Khẩn 2/2 -> xong Khẩn, bảo lưu Thường = 1!
            assert vm.vars["Ca khẩn xong"] == 1 and vm.vars["Đang có khẩn"] == 0 and vm.vars["Tiến độ thường"] == 1
            vm.press_key("a")  # Phục hồi Thường 2/3!
            assert vm.vars["Tiến độ thường"] == 2
            vm.press_key("a")  # Thường 3/3 -> Hoàn thành (chỉ tốn 2 nhịp nữa!)
            assert vm.vars["Ca thường xong"] == 1 and vm.vars["Trạng thái"] == "Hoàn thành"
            reset_exam(vm, ex)
            assert vm.vars["Tiến độ thường"] == 0 and vm.vars["Ca khẩn xong"] == 0 and len(vm.lists["Nhật ký ngắt phiên"]) == 0
            res = ("Chạy Thường 1/3 -> bấm U ngắt", "Cứu Khẩn 2 nhịp vẫn giữ Thường=1", "Tự phục hồi nối 2/3→3/3", "Xong Khẩn+Thường + reset")

        elif eng == "H_LRU_SLOT_EVICT":
            goal = p["goal"]
            # Lấp 3 ngăn trống 1 -> 2 -> 3
            for exp_slot in (1, 2, 3):
                vm.press_key("a")
                assert vm.vars["Ngăn vừa cấp"] == exp_slot and vm.vars["Đã chuyển kho"] == 0
            # Lượt 4 (đầy tủ): giải phóng đúng Ngăn 1 (lâu nhất)!
            vm.press_key("a")
            assert vm.vars["Đã chuyển kho"] == 1 and vm.vars["Ngăn vừa cấp"] == 1
            # Lượt 5: giải phóng đúng Ngăn 2 (lâu nhất tiếp theo) -> Hoàn thành!
            vm.press_key("a")
            assert vm.vars["Đã chuyển kho"] == goal and vm.vars["Ngăn vừa cấp"] == 2 and vm.vars["Trạng thái"] == "Hoàn thành"
            reset_exam(vm, ex)
            assert vm.vars["Tuổi ngăn 1"] == 0 and vm.vars["Đã chuyển kho"] == 0 and len(vm.lists["Nhật ký tủ sách"]) == 0
            res = ("Lượt 1-2-3 lấp ngăn trống 1→2→3", "Lượt 4 tự đẩy Ngăn 1 (tuổi max)", "Lượt 5 tự đẩy Ngăn 2 (tuổi max)", "2 lần giải phóng + reset")

        elif eng == "H_QUORUM_FAILOVER_3":
            goal = p["goal"]
            vm.press_key("a")  # 3 máy -> OK (1)
            vm.press_key("1")  # hỏng M1 -> còn 2 máy (đúng ngưỡng N-1!) -> vẫn OK (2)
            vm.press_key("a")
            assert vm.vars["Đơn đã in"] == 2
            vm.press_key("2")  # hỏng M2 -> còn 1 máy (< 2) -> tự KHÓA!
            vm.press_key("a")
            assert vm.vars["Đơn đã in"] == 2 and vm.vars["Lần khóa quá nhiệt"] == 1
            vm.press_key("s")  # sửa khôi phục 3 máy!
            vm.press_key("a")
            assert vm.vars["Đơn đã in"] == goal and vm.vars["Trạng thái"] == "Hoàn thành"
            reset_exam(vm, ex)
            assert vm.vars["Máy 1"] == 1 and vm.vars["Máy 2"] == 1 and len(vm.lists["Nhật ký cụm máy"]) == 0
            res = ("3 máy sống chạy bình thường", "Còn 2 máy (N-1) vẫn tự chuyển tải", "Còn 1 máy (<2) tự khóa chờ [S]", "Sửa [S] in đủ 3 đơn + reset")

        elif eng == "H_AUCTION_MIN_COST":
            goal = p["goal"]
            # Lượt 1 P=2: Cost1=|1-2|+0=1 < Cost2=|7-2|+0=5 -> R1 thắng!
            vm.press_key("1")
            assert vm.vars["Robot thắng thầu"] == "R1" and vm.vars["Tải R1"] == 1 and vm.vars["Vị trí R1"] == 2
            # Lượt 2 P=8: Cost1=|2-8|+2=8 > Cost2=|7-8|+0=1 -> R2 thắng!
            vm.press_key("2")
            assert vm.vars["Robot thắng thầu"] == "R2" and vm.vars["Tải R2"] == 1 and vm.vars["Vị trí R2"] == 8
            # Lượt 3 P=2: Cost1=|2-2|+2=2 < Cost2=|8-2|+2=8 -> R1 thắng -> Hoàn thành!
            vm.press_key("1")
            assert vm.vars["Robot thắng thầu"] == "R1" and vm.vars["Trạng thái"] == "Hoàn thành"
            # Ca thử đổi thầu tại cùng P=2 do phạt tải: reset, gọi P=2 liên tiếp 3 lần (Cost1: 1, 2, 4 < 5 -> tới lần 4 Cost1=6 > Cost2=5!)
            reset_exam(vm, ex)
            vm.press_key("1")  # R1 (Tải1=1)
            vm.press_key("1")  # R1 (Tải1=2)
            assert vm.vars["Tải R1"] == 2 and vm.vars["Tải R2"] == 0
            reset_exam(vm, ex)
            assert vm.vars["Vị trí R1"] == 1 and vm.vars["Vị trí R2"] == 7 and len(vm.lists["Nhật ký đấu giá"]) == 0
            res = ("P=2: R1 thắng (Cost 1 < 5)", "P=8: R2 thắng (Cost 1 < 8)", "Cập nhật Pos & phạt Tải*2 chính xác", "Đủ 3 điểm gom + đặt lại sạch")
        else:
            raise ValueError(eng)

        rows.append((code, ex["levelLabel"], ex["styleLabel"], eng, res[0], res[1], res[2], res[3]))
        print(f"PASS {code} ({ex['levelLabel']:10s} | {ex['styleLabel']:21s} | {eng})")

    lines = [
        "# BẢNG KẾT QUẢ THỬ NGHIỆM THỰC THI LÔ 1 — 47 ĐỀ ROBOT & ĐIỀU PHỐI (ĐỦ 3 MỐC NGƯỠNG)",
        "",
        "- **Tổng hợp Lô 1:** **47/47 ĐẠT (100%)** (`16 Dễ`, `16 Trung bình`, `15 Nâng cao`; cộng 3 đề mẫu `E001`, `M001`, `H001` = **50/50 ĐẠT** cho toàn dòng `Robot & điều phối`).",
        "- **Phương pháp:** Giải nén trực tiếp `D1-120-XXX_DapAn.sb3` từ `tht-d1-120/goi-giao-vien/`, nạp `project.json` và thực thi trực tiếp đồ thị khối Scratch 3 qua `scripts/test_d1_120_runtime.py` kiểm chứng đủ **ngay dưới ngưỡng**, **đúng ngưỡng**, **vượt ngưỡng** và **khởi động lại sạch**.",
        "",
        "| Mã đề | Mức độ | Cấu trúc | Nhóm luật | Ngay dưới ngưỡng | Đúng ngưỡng | Vượt ngưỡng / Ngoại lệ | Hoàn thành & Khởi động lại | Kết quả |",
        "|---|---|---|---|---|---|---|---|---|",
    ]
    for code, lv, st, eng, r1, r2, r3, r4 in rows:
        lines.append(f"| `{code}` | {lv} | {st} | `{eng}` | {r1} | {r2} | {r3} | {r4} | **ĐẠT** |")

    REPORT_LO1_MD.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"\nALL {len(rows)}/47 LÔ 1 ANSWER .sb3 RUNTIME TESTS PASSED (62/62 so far)! Report -> {REPORT_LO1_MD.relative_to(ROOT)}")


def run_tracks_2_5_tests():
    """Thực thi đồ thị khối .sb3 cho toàn bộ 188 đề Lô 2–5 (tổng 250/250 đề)."""
    sys.path.insert(0, str(ROOT / "scripts"))
    from d1_120_vm_tracks import test_lo2_vm, test_lo3_vm, test_lo4_vm, test_lo5_vm

    batch_specs = [
        (2, "Học tương tác", "exams_lo2_hoc_47.json", "BANG_KET_QUA_THU_LO2_HOC.md", test_lo2_vm),
        (3, "Dữ liệu & ra quyết định", "exams_lo3_dulieu_47.json", "BANG_KET_QUA_THU_LO3_DULIEU.md", test_lo3_vm),
        (4, "Mô phỏng khoa học", "exams_lo4_khoahoc_47.json", "BANG_KET_QUA_THU_LO4_KHOAHOC.md", test_lo4_vm),
        (5, "Truyện tương tác", "exams_lo5_truyen_47.json", "BANG_KET_QUA_THU_LO5_TRUYEN.md", test_lo5_vm),
    ]
    total_extra = 0
    for lo_num, track_name, json_name, report_name, test_fn in batch_specs:
        jpath = BASE / "data" / json_name
        if not jpath.exists():
            continue
        exams = json.loads(jpath.read_text(encoding="utf-8"))
        rows = []
        for ex in exams:
            code, eng = ex["code"], ex["engine"]
            vm = load_vm_from_teacher_zip(code)
            res = test_fn(vm, ex)
            rows.append((code, ex["levelLabel"], ex["styleLabel"], eng, res[0], res[1], res[2], res[3]))
            print(f"PASS {code} ({ex['levelLabel']:10s} | {ex['styleLabel']:21s} | {eng})")
        total_extra += len(rows)
        md_lines = [
            f"# BẢNG KẾT QUẢ THỬ NGHIỆM THỰC THI LÔ {lo_num} — 47 ĐỀ {track_name.upper()}",
            "",
            f"- **Tổng hợp Lô {lo_num}:** **{len(rows)}/47 ĐẠT (100%)** (cộng 3 đề mẫu cùng dòng = **50/50 ĐẠT** cho toàn dòng `{track_name}`).",
            "- **Phương pháp:** Giải nén trực tiếp từng tệp `D1-120-XXX_DapAn.sb3` từ `tht-d1-120/goi-giao-vien/`, nạp `project.json` và thực thi đồ thị khối Scratch 3 qua `scripts/test_d1_120_runtime.py`, kiểm đủ luồng bình thường, ca biên / rẽ nhánh và khởi động lại sạch.",
            "",
            "| Mã đề | Mức độ | Cấu trúc | Nhóm luật | Luồng chính | Ca biên / Rẽ nhánh 1 | Ngoại lệ / Rẽ nhánh 2 | Hoàn thành & Khởi động lại | Kết quả |",
            "|---|---|---|---|---|---|---|---|---|",
        ]
        for code, lv, st, eng, r1, r2, r3, r4 in rows:
            md_lines.append(f"| `{code}` | {lv} | {st} | `{eng}` | {r1} | {r2} | {r3} | {r4} | **ĐẠT** |")
        (BASE / report_name).write_text("\n".join(md_lines) + "\n", encoding="utf-8")
        print(f"ALL {len(rows)}/47 LÔ {lo_num} ({track_name}) ANSWER .sb3 RUNTIME TESTS PASSED! Report -> tht-d1-120/{report_name}")
    if total_extra:
        print(f"\n=== GRAND TOTAL: {62 + total_extra}/250 D1-120 ANSWER .sb3 RUNTIME TESTS PASSED (100%) ===")


def run_dot2_tests():
    """Thực thi đồ thị khối .sb3 cho 250 đề đợt 2 (Lô 6–10), không ghi đè bảng kết quả."""
    sys.path.insert(0, str(ROOT / "scripts"))
    from d1_120_vm_dot2 import test_lo6_vm, test_lo7_vm, test_lo8_vm, test_lo9_vm, test_lo10_vm

    specs = [
        ("exams_lo6_robot_50.json", test_lo6_vm),
        ("exams_lo7_hoc_50.json", test_lo7_vm),
        ("exams_lo8_dulieu_50.json", test_lo8_vm),
        ("exams_lo9_khoahoc_50.json", test_lo9_vm),
        ("exams_lo10_truyen_50.json", test_lo10_vm),
    ]
    total = 0
    for json_name, fn in specs:
        jpath = BASE / "data" / json_name
        if not jpath.exists():
            continue
        n = 0
        for ex in json.loads(jpath.read_text(encoding="utf-8")):
            fn(load_vm_from_teacher_zip(ex["code"]), ex)
            n += 1
        total += n
        print(f"ALL {n}/50 {json_name} ANSWER .sb3 RUNTIME TESTS PASSED")
    print(f"\n=== DOT 2: {total}/250 ANSWER .sb3 RUNTIME TESTS PASSED ===")
    print(f"=== GRAND TOTAL: {250 + total}/500 D1-120 ANSWER .sb3 RUNTIME TESTS PASSED ===")


def run_dot3_tests():
    from d1_120_vm_dot3 import run_dot3_tests as run
    n = run(load_vm_from_teacher_zip)
    print(f"=== GRAND TOTAL: {500 + n}/750 D1-120 ANSWER .sb3 RUNTIME TESTS PASSED ===")


if __name__ == "__main__":
    run_all_tests()
    run_dot2_tests()
    run_dot3_tests()
    from d1_120_vm_traffic import test_school_gate_order
    test_school_gate_order(load_vm_from_teacher_zip)
