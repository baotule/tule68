#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Kiểm định toàn diện gói 15 đề mẫu 'D1 · Thi thử 120 phút' (thư mục tht-d1-120/).
Không đụng vào kho 750 đề cũ (tht-d1/).
"""
import hashlib
import io
import json
import pathlib
import re
import shutil
import subprocess
import sys
import zipfile
from collections import Counter

ROOT = pathlib.Path(__file__).resolve().parent.parent
BASE = ROOT / "tht-d1-120"
OLD_BANK = ROOT / "tht-d1" / "data" / "bank.js"

FORBIDDEN_RE = re.compile(
    r"(?<![A-Za-zÀ-ỹ])(đập|hot|game|games|lậu|ném|trộm|bắn|openai|chatgpt|claude|anthropic|gemini|antigravity|copilot)(?![A-Za-zÀ-ỹ])",
    re.IGNORECASE,
)

EXPECTED_TRACKS = {
    "Robot & điều phối",
    "Học tương tác",
    "Dữ liệu & ra quyết định",
    "Mô phỏng khoa học",
    "Truyện tương tác",
}


def check_svg_text(svg: str, label: str, errors: list):
    if "<svg" not in svg or "</svg>" not in svg:
        errors.append(f"SVG không hợp lệ: {label}")
        return
    if "feGaussianBlur" in svg or "drop-shadow" in svg or 'opacity="0.' in svg or "fill-opacity=\"0." in svg:
        errors.append(f"SVG dùng hiệu ứng mờ/bóng đổ cấm khi in: {label}")


def check_sb3_bytes(raw: bytes, label: str, require_logic: bool, errors: list):
    try:
        zf = zipfile.ZipFile(io.BytesIO(raw), "r")
    except Exception as exc:
        errors.append(f"{label}: không phải tệp ZIP hợp lệ ({exc})")
        return None
    with zf:
        names = set(zf.namelist())
        if "project.json" not in names:
            errors.append(f"{label}: thiếu project.json")
            return None
        pj = json.loads(zf.read("project.json").decode("utf-8"))
        targets = pj.get("targets", [])
        if len(targets) < 2:
            errors.append(f"{label}: cần ít nhất 1 Stage + 1 Sprite")
            return None
        stage = targets[0]
        if not stage.get("isStage"):
            errors.append(f"{label}: target[0] không phải Stage")
        total_blocks = 0
        for t in targets:
            for c in t.get("costumes", []):
                fn = c.get("md5ext")
                if fn not in names:
                    errors.append(f"{label}: thiếu tệp trang phục {fn}")
                else:
                    md5 = hashlib.md5(zf.read(fn)).hexdigest()
                    if md5 != c.get("assetId"):
                        errors.append(f"{label}: sai MD5 trang phục {fn} ({md5} != {c.get('assetId')})")
            for s in t.get("sounds", []):
                fn = s.get("md5ext")
                if fn not in names:
                    errors.append(f"{label}: thiếu tệp âm thanh {fn}")
                else:
                    md5 = hashlib.md5(zf.read(fn)).hexdigest()
                    if md5 != s.get("assetId"):
                        errors.append(f"{label}: sai MD5 âm thanh {fn}")
            blocks = t.get("blocks", {})
            total_blocks += len(blocks)
            for bid, b in blocks.items():
                nxt = b.get("next")
                par = b.get("parent")
                if nxt and nxt not in blocks:
                    errors.append(f"{label}: block {bid} trỏ next không tồn tại {nxt}")
                if par and par not in blocks:
                    errors.append(f"{label}: block {bid} trỏ parent không tồn tại {par}")
                for iname, ival in b.get("inputs", {}).items():
                    if isinstance(ival, list) and len(ival) >= 2 and isinstance(ival[1], str):
                        if ival[1] not in blocks:
                            errors.append(f"{label}: block {bid}.{iname} trỏ block con không tồn tại {ival[1]}")
        if require_logic and total_blocks < 10:
            errors.append(f"{label}: tệp đáp án quá ít khối lệnh ({total_blocks} blocks)")
        return pj


def check_sprite3_bytes(raw: bytes, label: str, errors: list):
    try:
        zf = zipfile.ZipFile(io.BytesIO(raw), "r")
    except Exception as exc:
        errors.append(f"{label}: .sprite3 không hợp lệ ({exc})")
        return
    with zf:
        names = set(zf.namelist())
        if "sprite.json" not in names:
            errors.append(f"{label}: thiếu sprite.json")
            return
        sp = json.loads(zf.read("sprite.json").decode("utf-8"))
        for c in sp.get("costumes", []):
            fn = c.get("md5ext")
            if fn not in names:
                errors.append(f"{label}: thiếu tệp {fn} trong .sprite3")
            else:
                md5 = hashlib.md5(zf.read(fn)).hexdigest()
                if md5 != c.get("assetId"):
                    errors.append(f"{label}: sai MD5 {fn} trong .sprite3")


def extract_sb3_logic_fingerprint(pj: dict) -> str:
    """
    Trích xuất dấu vân tay cấu trúc luật quyết định từ đồ thị khối Scratch 3 (project.json):
    - Bỏ qua tên biến, tên danh sách, tên nhân vật/trang phục/phông nền, phím bấm, chuỗi hiển thị,
      tọa độ, âm thanh, hằng số ngưỡng cụ thể và khung màn chào/khởi động lại.
    - Chỉ giữ cây điều kiện (if/if_else), toán tử so sánh/số học/logic, thao tác danh sách (đầu/cuối/chứa),
      chiều tăng/giảm biến và cấu trúc luồng xử lý của các nhánh điều phối.
    -> Đổi tên, nhân vật, phím, ngưỡng số, bố cục PDF hay hiệu ứng vẫn cho CÙNG một dấu vân tay!
    """
    targets = pj.get("targets", [])
    if len(targets) < 2:
        return "EMPTY"
    main_sp = targets[1]
    blocks = main_sp.get("blocks", {})

    COSMETIC_OPS = {
        "looks_say", "looks_sayforsecs", "looks_switchcostumeto", "looks_switchbackdropto",
        "looks_show", "looks_hide", "motion_gotoxy", "motion_changexby", "motion_changeyby",
        "sound_play", "control_wait",
    }

    def norm_const(val_str):
        try:
            f = float(str(val_str).strip())
            if f == 0:
                return "0"
            return "+K" if f > 0 else "-K"
        except Exception:
            return "STR"

    def make_var_slotter():
        slots = {}
        def slot(name):
            if name not in slots:
                slots[name] = f"v{len(slots)}"
            return slots[name]
        return slot

    def norm_input(inp, vslot):
        if not inp or not isinstance(inp, list) or len(inp) < 2:
            return "_"
        payload = inp[1]
        if isinstance(payload, list):
            tag = payload[0]
            if tag in (4, 5, 6, 7, 8):
                return norm_const(payload[1])
            if tag in (10, 11):
                return norm_const(payload[1])
            if tag == 12:
                return f"V({vslot(payload[1])})"
            return "LIT"
        if isinstance(payload, str) and payload in blocks:
            return norm_expr(payload, vslot)
        return "_"

    def norm_expr(bid, vslot):
        b = blocks[bid]
        op = b["opcode"]
        ins = b.get("inputs", {})
        flds = b.get("fields", {})
        if op in ("operator_equals", "operator_gt", "operator_lt", "operator_and", "operator_or"):
            a = norm_input(ins.get("OPERAND1"), vslot)
            c = norm_input(ins.get("OPERAND2"), vslot)
            return f"{op}({a},{c})"
        if op == "operator_not":
            return f"NOT({norm_input(ins.get('OPERAND'), vslot)})"
        if op in ("operator_add", "operator_subtract", "operator_multiply", "operator_divide", "operator_mod"):
            a = norm_input(ins.get("NUM1"), vslot)
            c = norm_input(ins.get("NUM2"), vslot)
            return f"{op}({a},{c})"
        if op == "operator_mathop":
            fn = flds.get("OPERATOR", ["?"])[0]
            return f"MATH_{fn}({norm_input(ins.get('NUM'), vslot)})"
        if op == "operator_join":
            return "JOIN"
        if op == "data_lengthoflist":
            return f"LLEN({vslot('L:' + flds['LIST'][0])})"
        if op == "data_listcontainsitem":
            return f"LHAS({vslot('L:' + flds['LIST'][0])},{norm_input(ins.get('ITEM'), vslot)})"
        if op == "data_itemoflist":
            idx_raw = ins.get("INDEX")
            idx_s = norm_input(idx_raw, vslot)
            if isinstance(idx_raw, list) and len(idx_raw) >= 2 and isinstance(idx_raw[1], list) and str(idx_raw[1][1]) == "1":
                idx_s = "FIRST"
            elif isinstance(idx_raw, list) and len(idx_raw) >= 2 and isinstance(idx_raw[1], str) and blocks.get(idx_raw[1], {}).get("opcode") == "data_lengthoflist":
                idx_s = "LAST"
            return f"LITEM({vslot('L:' + flds['LIST'][0])},{idx_s})"
        if op == "sensing_answer":
            return "ANS"
        return op

    def norm_chain(start_bid, vslot):
        out = []
        bid = start_bid
        while bid and bid in blocks:
            b = blocks[bid]
            op = b["opcode"]
            ins = b.get("inputs", {})
            flds = b.get("fields", {})
            if op in COSMETIC_OPS:
                pass
            elif op == "data_setvariableto":
                out.append(f"SET({vslot(flds['VARIABLE'][0])},{norm_input(ins.get('VALUE'), vslot)})")
            elif op == "data_changevariableby":
                out.append(f"CHG({vslot(flds['VARIABLE'][0])},{norm_input(ins.get('VALUE'), vslot)})")
            elif op == "data_addtolist":
                out.append(f"LADD({vslot('L:' + flds['LIST'][0])})")
            elif op == "data_deletealloflist":
                out.append(f"LCLR({vslot('L:' + flds['LIST'][0])})")
            elif op == "data_deleteoflist":
                idx_raw = ins.get("INDEX")
                idx_s = norm_input(idx_raw, vslot)
                if isinstance(idx_raw, list) and len(idx_raw) >= 2 and isinstance(idx_raw[1], list) and str(idx_raw[1][1]) == "1":
                    idx_s = "FIRST"
                elif isinstance(idx_raw, list) and len(idx_raw) >= 2 and isinstance(idx_raw[1], str) and blocks.get(idx_raw[1], {}).get("opcode") == "data_lengthoflist":
                    idx_s = "LAST"
                out.append(f"LDEL({vslot('L:' + flds['LIST'][0])},{idx_s})")
            elif op == "sensing_askandwait":
                out.append("ASK")
            elif op == "event_broadcast":
                out.append("BCAST")
            elif op == "control_if":
                cond = norm_input(ins.get("CONDITION"), vslot)
                sub = ins.get("SUBSTACK")
                body = norm_chain(sub[1], vslot) if sub and len(sub) >= 2 and sub[1] else []
                out.append(f"IF({cond})[{';'.join(body)}]")
            elif op == "control_if_else":
                cond = norm_input(ins.get("CONDITION"), vslot)
                s1 = ins.get("SUBSTACK")
                s2 = ins.get("SUBSTACK2")
                b1 = norm_chain(s1[1], vslot) if s1 and len(s1) >= 2 and s1[1] else []
                b2 = norm_chain(s2[1], vslot) if s2 and len(s2) >= 2 and s2[1] else []
                out.append(f"IFE({cond})[{';'.join(b1)}|{';'.join(b2)}]")
            elif op in ("control_repeat", "control_repeat_until"):
                sub = ins.get("SUBSTACK")
                body = norm_chain(sub[1], vslot) if sub and len(sub) >= 2 and sub[1] else []
                out.append(f"{op}[{';'.join(body)}]")
            bid = b.get("next")
        return out

    # Collect canonical gameplay handler trees (ignoring lifecycle reset/welcome navigation hats)
    vslot = make_var_slotter()
    # First collect global variable slot order deterministically by walking sorted handler structures individually
    handlers = []
    for bid, b in blocks.items():
        if not b.get("topLevel"):
            continue
        op = b["opcode"]
        if op != "event_whenkeypressed":
            continue
        kopt = str(b.get("fields", {}).get("KEY_OPTION", [""])[0]).lower()
        if kopt in ("r", "q", "space"):
            continue
        # Unwrap outermost single `if (Status == "Đang chạy")` wrapper if present
        start = b.get("next")
        if start and start in blocks:
            sb = blocks[start]
            if sb["opcode"] == "control_if" and sb.get("next") is None:
                c_inp = sb.get("inputs", {}).get("CONDITION")
                if c_inp and len(c_inp) >= 2 and isinstance(c_inp[1], str):
                    cb = blocks.get(c_inp[1], {})
                    if cb.get("opcode") == "operator_equals":
                        sub = sb.get("inputs", {}).get("SUBSTACK")
                        if sub and len(sub) >= 2 and sub[1]:
                            start = sub[1]
        local_slot = make_var_slotter()
        tree = ";".join(norm_chain(start, local_slot))
        if tree:
            handlers.append(tree)
    handlers.sort()
    raw_sig = " || ".join(handlers)
    return hashlib.sha256(raw_sig.encode("utf-8")).hexdigest()[:16]


def extract_sb3_core_behavior_fingerprint(pj: dict) -> str:
    """
    Trích xuất dấu vân tay HÀNH VI CHÍNH (Core State-Transition Behavior) từ đồ thị khối .sb3:
    - Chặt hơn dấu vân tay AST ở chỗ loại bỏ hoàn toàn các biến/nhánh không tạo ra luật chuyển trạng thái mới:
      1. Biến chỉ dùng để đếm lỗi/cảnh báo (không bao giờ được đọc trong điều kiện ra quyết định).
      2. Danh sách chỉ ghi nhật ký (chỉ add/clear, không bao giờ đọc độ dài/phần tử/chứa).
      3. Nhánh báo lỗi rỗng ở else (IFE(c)[A | chỉ tăng biến lỗi] rút gọn thành IF(c)[A]).
      4. Nhánh kiểm tra mốc kết thúc thuần túy (if (done >= goal) { Trạng thái = 'Hoàn thành' }).
      5. Hằng số và biến chỉ đọc cố định; rút gọn điều kiện hằng số (vd: 2 < 4 -> True) và gộp handler trùng nhau.
      6. Chuẩn hóa tương đương biên số nguyên: !(x < 1) <-> x > 0; giữ phân bậc khi cùng một đề có
         nhiều mức chi phí/ngưỡng khác nhau (vd: -1 và -2) nhưng bất biến khi chỉ đổi thang số toàn cục.
    -> Đổi tên, đổi mốc kết thúc, thêm/bớt biến lỗi hay thêm một nhánh báo lỗi rỗng vẫn BỊ BẮT TRÙNG!
    """
    targets = pj.get("targets", [])
    if len(targets) < 2:
        return "EMPTY"
    blocks = targets[1].get("blocks", {})

    COSMETIC = {
        "looks_say", "looks_sayforsecs", "looks_switchcostumeto", "looks_switchbackdropto",
        "looks_show", "looks_hide", "motion_gotoxy", "motion_changexby", "motion_changeyby",
        "sound_play", "control_wait",
    }

    roots = []
    for bid, b in blocks.items():
        if not b.get("topLevel") or b["opcode"] != "event_whenkeypressed":
            continue
        kopt = str(b.get("fields", {}).get("KEY_OPTION", [""])[0]).lower()
        if kopt in ("r", "q", "space"):
            continue
        start = b.get("next")
        if start and start in blocks:
            sb = blocks[start]
            if sb["opcode"] == "control_if" and sb.get("next") is None:
                c_inp = sb.get("inputs", {}).get("CONDITION")
                if c_inp and len(c_inp) >= 2 and isinstance(c_inp[1], str):
                    cb = blocks.get(c_inp[1], {})
                    if cb.get("opcode") == "operator_equals":
                        sub = sb.get("inputs", {}).get("SUBSTACK")
                        if sub and len(sub) >= 2 and sub[1]:
                            start = sub[1]
        if start:
            roots.append((kopt, start))

    def has_non_cosmetic(st):
        bid = st
        while bid and bid in blocks:
            if blocks[bid]["opcode"] not in COSMETIC:
                return True
            bid = blocks[bid].get("next")
        return False

    def is_goal_only(st):
        if not st:
            return False
        bid = st
        saw = False
        while bid and bid in blocks:
            b = blocks[bid]
            op = b["opcode"]
            if op in COSMETIC or op == "event_broadcast":
                pass
            elif op == "data_setvariableto":
                vn = b["fields"]["VARIABLE"][0]
                val = b.get("inputs", {}).get("VALUE", [None, None])[1]
                if vn == "Trạng thái" and isinstance(val, list) and "Hoàn thành" in str(val[1]):
                    saw = True
                else:
                    return False
            else:
                return False
            bid = b.get("next")
        return saw

    def eval_const_cond(inp):
        if not inp or not isinstance(inp, list) or len(inp) < 2:
            return None
        p = inp[1]
        if isinstance(p, str) and p in blocks:
            b = blocks[p]
            op = b["opcode"]
            ins = b.get("inputs", {})
            if op in ("operator_lt", "operator_gt", "operator_equals"):
                a1 = ins.get("OPERAND1", [None, None])[1]
                a2 = ins.get("OPERAND2", [None, None])[1]
                if isinstance(a1, list) and isinstance(a2, list) and a1[0] != 12 and a2[0] != 12:
                    try:
                        f1, f2 = float(a1[1]), float(a2[1])
                        if op == "operator_lt":
                            return f1 < f2
                        if op == "operator_gt":
                            return f1 > f2
                        if op == "operator_equals":
                            return f1 == f2
                    except Exception:
                        pass
        return None

    # Pass 1: collect read state vars/lists, written vars in gameplay, and pure goal vars
    read_vars, read_lists, written_vars, goal_vars = set(), set(), set(), set()

    def scan_expr(inp, sv, sl):
        if not inp or not isinstance(inp, list) or len(inp) < 2:
            return
        p = inp[1]
        if isinstance(p, list) and p[0] == 12:
            sv.add(p[1])
        elif isinstance(p, str) and p in blocks:
            b = blocks[p]
            if b["opcode"] in ("data_lengthoflist", "data_itemoflist", "data_listcontainsitem"):
                sl.add(b["fields"]["LIST"][0])
            for v in b.get("inputs", {}).values():
                scan_expr(v, sv, sl)

    def scan_chain(st):
        bid = st
        while bid and bid in blocks:
            b = blocks[bid]
            op = b["opcode"]
            ins = b.get("inputs", {})
            flds = b.get("fields", {})
            if op == "control_if":
                s1 = ins.get("SUBSTACK")[1] if ins.get("SUBSTACK") and len(ins.get("SUBSTACK")) >= 2 else None
                if is_goal_only(s1):
                    scan_expr(ins.get("CONDITION"), goal_vars, set())
                else:
                    scan_expr(ins.get("CONDITION"), read_vars, read_lists)
                    scan_chain(s1)
            elif op == "control_if_else":
                s1 = ins.get("SUBSTACK")[1] if ins.get("SUBSTACK") and len(ins.get("SUBSTACK")) >= 2 else None
                s2 = ins.get("SUBSTACK2")[1] if ins.get("SUBSTACK2") and len(ins.get("SUBSTACK2")) >= 2 else None
                cv = eval_const_cond(ins.get("CONDITION"))
                if cv is True:
                    scan_chain(s1)
                elif cv is False:
                    scan_chain(s2)
                elif is_goal_only(s1) and (s2 is None or is_goal_only(s2) or not has_non_cosmetic(s2)):
                    scan_expr(ins.get("CONDITION"), goal_vars, set())
                else:
                    scan_expr(ins.get("CONDITION"), read_vars, read_lists)
                    scan_chain(s1)
                    scan_chain(s2)
            elif op in ("control_repeat", "control_repeat_until"):
                scan_expr(ins.get("CONDITION"), read_vars, read_lists)
                sub = ins.get("SUBSTACK")
                if sub and len(sub) >= 2:
                    scan_chain(sub[1])
            elif op == "data_deleteoflist":
                read_lists.add(flds["LIST"][0])
                scan_expr(ins.get("INDEX"), read_vars, read_lists)
            elif op in ("data_setvariableto", "data_changevariableby"):
                written_vars.add(flds["VARIABLE"][0])
                scan_expr(ins.get("VALUE"), read_vars, read_lists)
            bid = b.get("next")

    for _, st in roots:
        scan_chain(st)

    # Read-only constant variables (never modified in gameplay handlers) fold as constants
    readonly_vars = read_vars - written_vars
    core_vars = read_vars & written_vars
    pure_goal_vars = goal_vars - read_vars

    # Collect positive/negative numeric delta magnitudes applied to each core var so asymmetric multi-tier
    # costs (e.g. -1 vs -2 on the same var) retain distinct rank labels while global scaling stays invariant.
    delta_mags = {}
    for _, st in roots:
        stack = [st]
        visited = set()
        while stack:
            bid = stack.pop()
            while bid and bid in blocks and bid not in visited:
                visited.add(bid)
                b = blocks[bid]
                op = b["opcode"]
                ins = b.get("inputs", {})
                flds = b.get("fields", {})
                if op == "data_changevariableby":
                    vn = flds["VARIABLE"][0]
                    val = ins.get("VALUE", [None, None])[1]
                    if vn in core_vars and isinstance(val, list) and val[0] != 12:
                        try:
                            fv = float(str(val[1]).strip())
                            if fv != 0:
                                sign = "+" if fv > 0 else "-"
                                delta_mags.setdefault((vn, sign), set()).add(abs(fv))
                        except Exception:
                            pass
                for k in ("SUBSTACK", "SUBSTACK2"):
                    sub = ins.get(k)
                    if sub and len(sub) >= 2 and sub[1]:
                        stack.append(sub[1])
                bid = b.get("next")

    delta_rank = {k: {v: i + 1 for i, v in enumerate(sorted(vals))} for k, vals in delta_mags.items()}

    def norm_const(v):
        try:
            f = float(str(v).strip())
            if f == 0:
                return "0"
            return "+K" if f > 0 else "-K"
        except Exception:
            return "STR"

    def make_slot():
        s = {}
        return lambda k: s.setdefault(k, f"v{len(s)}")

    def lit_num(inp):
        if isinstance(inp, list) and len(inp) >= 2 and isinstance(inp[1], list) and inp[1][0] != 12:
            try:
                return float(str(inp[1][1]).strip())
            except Exception:
                return None
        return None

    def ni(inp, vs):
        if not inp or not isinstance(inp, list) or len(inp) < 2:
            return "_"
        p = inp[1]
        if isinstance(p, list):
            if p[0] in (4, 5, 6, 7, 8, 10, 11):
                return norm_const(p[1])
            if p[0] == 12:
                if p[1] in readonly_vars:
                    return "+K"
                return f"V({vs(p[1])})"
            return "LIT"
        if isinstance(p, str) and p in blocks:
            return ne(p, vs)
        return "_"

    def ne(bid, vs):
        b = blocks[bid]
        op = b["opcode"]
        ins = b.get("inputs", {})
        flds = b.get("fields", {})
        # Canonicalize integer lower-bound check: !(x < 1) <-> x > 0
        if op == "operator_not":
            inner = ins.get("OPERAND")
            if isinstance(inner, list) and len(inner) >= 2 and isinstance(inner[1], str) and inner[1] in blocks:
                ib = blocks[inner[1]]
                if ib["opcode"] == "operator_lt" and lit_num(ib.get("inputs", {}).get("OPERAND2")) == 1.0:
                    return f"gt({ni(ib['inputs'].get('OPERAND1'), vs)},0)"
            return f"!({ni(inner, vs)})"
        if op in ("operator_equals", "operator_gt", "operator_lt", "operator_and", "operator_or"):
            return f"{op.replace('operator_', '')}({ni(ins.get('OPERAND1'), vs)},{ni(ins.get('OPERAND2'), vs)})"
        if op in ("operator_add", "operator_subtract", "operator_multiply", "operator_divide", "operator_mod"):
            return f"{op.replace('operator_', '')}({ni(ins.get('NUM1'), vs)},{ni(ins.get('NUM2'), vs)})"
        if op == "operator_mathop":
            return f"{flds.get('OPERATOR', ['?'])[0]}({ni(ins.get('NUM'), vs)})"
        if op == "operator_join":
            return "JOIN"
        if op == "data_lengthoflist":
            return f"LLEN({vs('L:' + flds['LIST'][0])})"
        if op == "data_listcontainsitem":
            return f"LHAS({vs('L:' + flds['LIST'][0])},{ni(ins.get('ITEM'), vs)})"
        if op == "data_itemoflist":
            ir = ins.get("INDEX")
            ix = ni(ir, vs)
            if isinstance(ir, list) and len(ir) >= 2 and isinstance(ir[1], list) and str(ir[1][1]) == "1":
                ix = "FIRST"
            elif isinstance(ir, list) and len(ir) >= 2 and isinstance(ir[1], str) and blocks.get(ir[1], {}).get("opcode") == "data_lengthoflist":
                ix = "LAST"
            return f"LITEM({vs('L:' + flds['LIST'][0])},{ix})"
        if op == "sensing_answer":
            return "ANS"
        return op

    def nc(st, vs):
        out = []
        bid = st
        while bid and bid in blocks:
            b = blocks[bid]
            op = b["opcode"]
            ins = b.get("inputs", {})
            flds = b.get("fields", {})
            if op in COSMETIC or op == "event_broadcast":
                pass
            elif op == "data_setvariableto":
                vn = flds["VARIABLE"][0]
                val = ins.get("VALUE", [None, None])[1]
                if vn == "Trạng thái" and isinstance(val, list) and "Hoàn thành" in str(val[1]):
                    out.append("DONE")
                elif vn in core_vars:
                    out.append(f"SET({vs(vn)},{ni(ins.get('VALUE'), vs)})")
                elif vn in pure_goal_vars:
                    out.append("OUT")
            elif op == "data_changevariableby":
                vn = flds["VARIABLE"][0]
                if vn in core_vars:
                    fn = lit_num(ins.get("VALUE"))
                    if fn is not None and fn != 0:
                        sign = "+" if fn > 0 else "-"
                        rk = delta_rank.get((vn, sign), {}).get(abs(fn), 1)
                        tag = f"{sign}K" if len(delta_rank.get((vn, sign), {})) <= 1 else f"{sign}K{rk}"
                    else:
                        tag = ni(ins.get("VALUE"), vs)
                    out.append(f"CHG({vs(vn)},{tag})")
                elif vn in pure_goal_vars:
                    out.append("OUT")
            elif op == "data_addtolist":
                ln = flds["LIST"][0]
                if ln in read_lists:
                    out.append(f"LADD({vs('L:' + ln)})")
            elif op == "data_deletealloflist":
                ln = flds["LIST"][0]
                if ln in read_lists:
                    out.append(f"LCLR({vs('L:' + ln)})")
            elif op == "data_deleteoflist":
                ln = flds["LIST"][0]
                if ln in read_lists:
                    ir = ins.get("INDEX")
                    ix = ni(ir, vs)
                    if isinstance(ir, list) and len(ir) >= 2 and isinstance(ir[1], list) and str(ir[1][1]) == "1":
                        ix = "FIRST"
                    elif isinstance(ir, list) and len(ir) >= 2 and isinstance(ir[1], str) and blocks.get(ir[1], {}).get("opcode") == "data_lengthoflist":
                        ix = "LAST"
                    out.append(f"LDEL({vs('L:' + ln)},{ix})")
            elif op == "sensing_askandwait":
                out.append("ASK")
            elif op == "control_if":
                s1 = ins.get("SUBSTACK")[1] if ins.get("SUBSTACK") and len(ins.get("SUBSTACK")) >= 2 else None
                if not is_goal_only(s1):
                    body = nc(s1, vs)
                    if body:
                        out.append(f"IF({ni(ins.get('CONDITION'), vs)})[{';'.join(body)}]")
            elif op == "control_if_else":
                s1 = ins.get("SUBSTACK")[1] if ins.get("SUBSTACK") and len(ins.get("SUBSTACK")) >= 2 else None
                s2 = ins.get("SUBSTACK2")[1] if ins.get("SUBSTACK2") and len(ins.get("SUBSTACK2")) >= 2 else None
                cv = eval_const_cond(ins.get("CONDITION"))
                if cv is True:
                    out.extend(nc(s1, vs))
                elif cv is False:
                    out.extend(nc(s2, vs))
                elif not (is_goal_only(s1) and (s2 is None or not has_non_cosmetic(s2))):
                    b1 = [] if is_goal_only(s1) else nc(s1, vs)
                    b2 = [] if is_goal_only(s2) else nc(s2, vs)
                    c = ni(ins.get("CONDITION"), vs)
                    if b1 and b2:
                        out.append(f"IFE({c})[{';'.join(b1)}|{';'.join(b2)}]")
                    elif b1:
                        out.append(f"IF({c})[{';'.join(b1)}]")
                    elif b2:
                        out.append(f"IF(!({c}))[{';'.join(b2)}]")
            elif op in ("control_repeat", "control_repeat_until"):
                sub = ins.get("SUBSTACK")
                body = nc(sub[1], vs) if sub and len(sub) >= 2 and sub[1] else []
                if body:
                    out.append(f"{op}[{';'.join(body)}]")
            bid = b.get("next")
        return out

    hs = set()
    for _, st in roots:
        vs = make_slot()
        tr = ";".join(nc(st, vs))
        if tr:
            hs.add(tr)
    raw = " || ".join(sorted(hs))
    return hashlib.sha256(raw.encode("utf-8")).hexdigest()[:16]


def pdf_pages(pdf_path: pathlib.Path) -> int:
    pdfinfo_bin = shutil.which("pdfinfo")
    if not pdfinfo_bin:
        raise FileNotFoundError("Không tìm thấy lệnh 'pdfinfo' trong PATH (cần cài poppler-utils / poppler).")
    out = subprocess.check_output([pdfinfo_bin, str(pdf_path)], text=True)
    m = re.search(r"Pages:\s+(\d+)", out)
    return int(m.group(1)) if m else 0


def main():
    errors = []

    # 1. Load old 750 bank codes & titles for anti-duplication guard
    old_src = OLD_BANK.read_text(encoding="utf-8")
    old_codes = set(re.findall(r'"code"\s*:\s*"([^"]+)"', old_src))
    old_titles = {t.strip().upper() for t in re.findall(r'"title"\s*:\s*"([^"]+)"', old_src)}
    if len(old_codes) != 750:
        errors.append(f"Kho cũ phải giữ nguyên 750 đề, hiện thấy {len(old_codes)}")

    # 2. Load 15 approved sample exams + all available Lô 1..5 tracks (up to 250 exams)
    exams_15_path = BASE / "data" / "exams_15.json"
    if not exams_15_path.exists():
        print("FAIL: thiếu tht-d1-120/data/exams_15.json")
        sys.exit(1)
    exams_15 = json.loads(exams_15_path.read_text(encoding="utf-8"))
    if len(exams_15) != 15:
        errors.append(f"Gói mẫu đã duyệt phải giữ nguyên 15 đề, hiện có {len(exams_15)}")

    TRACK_BATCHES = [
        ("Robot & điều phối", "exams_lo1_robot_47.json", "BANG_DOI_CHIEU_CO_CHE_LO1.md", {"easy": 17, "medium": 17, "hard": 16}),
        ("Học tương tác", "exams_lo2_hoc_47.json", "BANG_DOI_CHIEU_CO_CHE_LO2.md", {"easy": 17, "medium": 16, "hard": 17}),
        ("Dữ liệu & ra quyết định", "exams_lo3_dulieu_47.json", "BANG_DOI_CHIEU_CO_CHE_LO3.md", {"easy": 16, "medium": 17, "hard": 17}),
        ("Mô phỏng khoa học", "exams_lo4_khoahoc_47.json", "BANG_DOI_CHIEU_CO_CHE_LO4.md", {"easy": 17, "medium": 17, "hard": 16}),
        ("Truyện tương tác", "exams_lo5_truyen_47.json", "BANG_DOI_CHIEU_CO_CHE_LO5.md", {"easy": 17, "medium": 16, "hard": 17}),
    ]

    DOT2_BATCHES = [
        ("Robot & điều phối", "exams_lo6_robot_50.json", "BANG_DOI_CHIEU_CO_CHE_LO6.md", {"easy": 16, "medium": 17, "hard": 17}),
        ("Học tương tác", "exams_lo7_hoc_50.json", "BANG_DOI_CHIEU_CO_CHE_LO7.md", {"easy": 17, "medium": 17, "hard": 16}),
        ("Dữ liệu & ra quyết định", "exams_lo8_dulieu_50.json", "BANG_DOI_CHIEU_CO_CHE_LO8.md", {"easy": 17, "medium": 16, "hard": 17}),
        ("Mô phỏng khoa học", "exams_lo9_khoahoc_50.json", "BANG_DOI_CHIEU_CO_CHE_LO9.md", {"easy": 16, "medium": 17, "hard": 17}),
        ("Truyện tương tác", "exams_lo10_truyen_50.json", "BANG_DOI_CHIEU_CO_CHE_LO10.md", {"easy": 17, "medium": 17, "hard": 16}),
    ]

    DOT3_BATCHES = [
        ("Trường em xanh, an toàn & trải nghiệm", "exams_dot3_01_xanh_50.json", "BANG_DOI_CHIEU_CO_CHE_DOT3.md", {"easy": 16, "medium": 17, "hard": 17}),
        ("Đọc, khám phá & sáng chế", "exams_dot3_02_doc_50.json", "BANG_DOI_CHIEU_CO_CHE_DOT3.md", {"easy": 16, "medium": 17, "hard": 17}),
        ("Tết Việt, lễ hội & di sản", "exams_dot3_03_tet_50.json", "BANG_DOI_CHIEU_CO_CHE_DOT3.md", {"easy": 17, "medium": 16, "hard": 17}),
        ("Tri ân & lịch sử quê hương", "exams_dot3_04_trian_50.json", "BANG_DOI_CHIEU_CO_CHE_DOT3.md", {"easy": 17, "medium": 16, "hard": 17}),
        ("Công dân số nhí & trường học số", "exams_dot3_05_soc_50.json", "BANG_DOI_CHIEU_CO_CHE_DOT3.md", {"easy": 17, "medium": 17, "hard": 16}),
    ]

    exams = list(exams_15)
    loaded_batches = {}
    loaded_dot2 = {}
    loaded_dot3 = {}
    dot2_codes = set()
    dot3_codes = set()
    for tr_name, fn, comp_md, exp_counts in TRACK_BATCHES:
        p_tr = BASE / "data" / fn
        if p_tr.exists():
            arr = json.loads(p_tr.read_text(encoding="utf-8"))
            if len(arr) != 47:
                errors.append(f"Nhóm {tr_name} ({fn}) phải có đúng 47 đề mới, hiện có {len(arr)}")
            loaded_batches[tr_name] = (arr, comp_md, exp_counts)
            exams.extend(arr)
    for tr_name, fn, comp_md, add_counts in DOT2_BATCHES:
        p_tr = BASE / "data" / fn
        if p_tr.exists():
            arr = json.loads(p_tr.read_text(encoding="utf-8"))
            if len(arr) != 50:
                errors.append(f"Đợt 2 nhóm {tr_name} ({fn}) phải có đúng 50 đề mới, hiện có {len(arr)}")
            loaded_dot2[tr_name] = (arr, comp_md, add_counts)
            dot2_codes.update(e["code"] for e in arr)
            exams.extend(arr)
    for tr_name, fn, comp_md, exp_counts in DOT3_BATCHES:
        p_tr = BASE / "data" / fn
        if p_tr.exists():
            arr = json.loads(p_tr.read_text(encoding="utf-8"))
            if len(arr) != 50:
                errors.append(f"Đợt 3 nhóm {tr_name} ({fn}) phải có đúng 50 đề mới, hiện có {len(arr)}")
            loaded_dot3[tr_name] = (arr, comp_md, exp_counts)
            dot3_codes.update(e["code"] for e in arr)
            exams.extend(arr)
    if loaded_dot3 and len(loaded_dot3) != 5:
        errors.append(f"Đợt 3 phải đủ 5 nhóm, hiện có {len(loaded_dot3)}")

    # 3. Check distribution
    # Keep the original per-track counts isolated from the additional batch.
    track_lvl = Counter((e["track"], e["level"]) for e in exams)
    from d1_lo2_plan import families as designs, plan
    planned = {code: (t, l, designs[f][0], event) for code, t, l, f, _, event in plan()}
    batch2_codes = set()
    batch2_groups = {}
    for i, (track, _, _, _) in enumerate(DOT3_BATCHES, 1):
        path = BASE / "data" / f"exams_lo2_dot3_{i:02d}.json"
        group = json.loads(path.read_text(encoding="utf-8"))
        quota = [(17,16,17), (17,16,17), (17,17,16), (17,17,16), (16,17,17)][i-1]
        if (any(e["track"] != track for e in group) or
                Counter(e["level"] for e in group) != dict(zip(("easy","medium","hard"), quota))):
            errors.append(f"Sai nhóm hoặc phân bổ lô 2: {track}")
        for entry in group:
            family = entry["signature"].split("|")[1].strip()
            expected = planned.get(entry["code"])
            level_index = ("easy", "medium", "hard").index(entry["level"])
            if expected != (i - 1, level_index, family, entry["milestone"]):
                errors.append(f"{entry['code']} lệch nhóm, mức, họ hoặc hoạt động so với thiết kế")
        for level in ("medium", "hard"):
            families = Counter(e["signature"].split("|")[1].strip() for e in group if e["level"] == level)
            if len(families) < 5 or max(families.values()) > 4:
                errors.append(f"Thiếu họ cơ chế: {track} {level}")
        batch2_groups[track] = (group, "MA_TRAN_DOT3_LO2.md", quota)
        batch2_codes.update(e["code"] for e in group)
        exams.extend(group)
    if batch2_codes != {f"D1-120-{letter}{i}" for letter in "EMH"
                        for i in range(251, 335 if letter == "E" else 334)} or len(exams) != 1000:
        errors.append("Sai dải mã lô 2 hoặc tổng kho 120 phút")
    from d1_lo3_plan import models, plan as plan3, levels
    expected3 = {code: (i, levels[l], models[f][0], title)
                 for code, i, l, f, _, title in plan3()}
    batch3_codes, batch3_groups = set(), {}
    for i, (track, _, _, _) in enumerate(DOT3_BATCHES):
        path = BASE / "data" / f"exams_lo3_dot3_{i+1:02d}.json"
        entries = json.loads(path.read_text(encoding="utf-8"))
        quota3 = [(17,17,16), (17,17,16), (16,17,17), (16,17,17), (17,16,17)][i]
        if Counter(e["level"] for e in entries) != dict(zip(("easy","medium","hard"),quota3)):
            errors.append(f"Lô 3 sai phân bổ {track}")
        histogram = {level: Counter() for level in levels}
        for e in entries:
            family = e["signature"].split("|")[1].strip()
            histogram[e["level"]][family] += 1
            if e["track"] != track or expected3.get(e["code"]) != (i, e["level"], family, e["milestone"]):
                errors.append(f"{e['code']} sai nhóm hoặc thiết kế lô 3")
            batch3_codes.add(e["code"])
        for level, freq in histogram.items():
            if len(freq) < 5 or max(freq.values()) > 4:
                errors.append(f"Lô 3 thiếu họ cơ chế ở {track}, {level}")
        batch3_groups[track] = (entries, "MA_TRAN_DOT3_LO3.md", quota3)
        exams.extend(entries)
    if batch3_codes != {f"D1-120-{k}{n}" for k,a,z in (("E",335,418),("M",334,418),("H",334,417)) for n in range(a,z)}:
        errors.append("Sai dải mã lô 3")
    if len(exams) != 1250 or Counter(e["level"] for e in exams) != {"easy":417,"medium":417,"hard":416}:
        errors.append("Sai số lượng kho 120 phút sau lô 3")
    styles = Counter(e["style"] for e in exams)
    for tr in EXPECTED_TRACKS:
        if tr in loaded_batches:
            expected_counts = dict(loaded_batches[tr][2])
        else:
            expected_counts = {"easy": 1, "medium": 1, "hard": 1}
        if tr in loaded_dot2:
            for lv, dn in loaded_dot2[tr][2].items():
                expected_counts[lv] += dn
        for lv, exp_n in expected_counts.items():
            if track_lvl[(tr, lv)] != exp_n:
                errors.append(f"Phân bổ sai ở ({tr}, {lv}): {track_lvl[(tr, lv)]} != {exp_n}")
    for tr_name, (_arr, _md, exp_counts) in loaded_dot3.items():
        for lv, exp_n in exp_counts.items():
            if track_lvl[(tr_name, lv)] != exp_n:
                errors.append(f"Phân bổ đợt 3 sai ở ({tr_name}, {lv}): {track_lvl[(tr_name, lv)]} != {exp_n}")
    if loaded_dot3:
        expected_new = {f"D1-120-E{i:03d}" for i in range(168, 251)}
        expected_new |= {f"D1-120-M{i:03d}" for i in range(168, 251)}
        expected_new |= {f"D1-120-H{i:03d}" for i in range(167, 251)}
        if dot3_codes != expected_new:
            errors.append(f"Dải mã đợt 3 lệch: thiếu {sorted(expected_new - dot3_codes)[:8]}, thừa {sorted(dot3_codes - expected_new)[:8]}")
        cultural = [
            "Tết Việt cổ truyền", "Tết Trung thu", "Lễ hội Cầu Ngư ở Đà Nẵng",
            "Giỗ Tổ Hùng Vương", "Trống đồng Đông Sơn", "Tri ân thầy cô 20/11",
            "Tìm hiểu 22/12", "Dấu mốc Đà Nẵng 29/3", "Thống nhất đất nước 30/4",
        ]
        have_ms = {(e.get("milestone"), e["level"]) for e in exams if e["code"] in dot3_codes}
        for name in cultural:
            for lv in ("easy", "medium", "hard"):
                if (name, lv) not in have_ms:
                    errors.append(f"Đợt 3 thiếu mốc {name} mức {lv}")
    if styles["thanh_khe"] < 5 or styles["da_nang"] < 5:
        errors.append(f"Cần đủ cả 2 cấu trúc Thanh Khê và TP Đà Nẵng, hiện có: {dict(styles)}")

    # 4. Check assets manifest & catalog
    for req_file in (
        BASE / "assets" / "assets-catalog.json",
        BASE / "assets" / "MANIFEST_TAI_NGUYEN.md",
        BASE / "RA_SOAT_CHONG_TRUNG.md",
        BASE / "BANG_DOI_CHIEU_CO_CHE_LO1.md",
    ):
        if not req_file.exists():
            errors.append(f"Thiếu tệp tài liệu: {req_file.relative_to(ROOT)}")

    for tr_name, (arr, comp_md, _) in list(loaded_batches.items()) + list(loaded_dot2.items()) + list(loaded_dot3.items()) + list(batch2_groups.items()) + list(batch3_groups.items()):
        cp = BASE / comp_md
        if not cp.exists():
            errors.append(f"Thiếu bảng đối chiếu luật cho {tr_name}: {cp.relative_to(ROOT)}")
        else:
            comp_txt = cp.read_text(encoding="utf-8")
            for e_tr in arr:
                if f"`{e_tr['code']}`" not in comp_txt:
                    errors.append(f"{comp_md} thiếu dòng đối chiếu cho {e_tr['code']}")
    if loaded_dot2 and not (BASE / "RA_SOAT_CHONG_TRUNG_DOT2.md").exists():
        errors.append("Thiếu bảng rà trùng đợt 2: tht-d1-120/RA_SOAT_CHONG_TRUNG_DOT2.md")

    catalog = json.loads((BASE / "assets" / "assets-catalog.json").read_text(encoding="utf-8"))
    for sp_k, sp in catalog.get("sprites", {}).items():
        for c in sp.get("costumes", []):
            p = BASE / c["file"]
            if not p.exists():
                errors.append(f"Thiếu SVG nhân vật: {p.relative_to(ROOT)}")
            else:
                check_svg_text(p.read_text(encoding="utf-8"), str(p.relative_to(ROOT)), errors)
    for bg_k, bg in catalog.get("backdrops", {}).items():
        p = BASE / bg["file"]
        if not p.exists():
            errors.append(f"Thiếu SVG phông nền: {p.relative_to(ROOT)}")
        else:
            check_svg_text(p.read_text(encoding="utf-8"), str(p.relative_to(ROOT)), errors)

    # 5. Per-exam checks: metadata, anti-duplication, SVGs, PDF, Student ZIP, Teacher ZIP
    seen_codes, seen_titles, seen_sigs = set(), set(), set()
    seen_engines = {}
    seen_sb3_fps = {}
    seen_core_fps = {}
    page_counts = {}
    for ex in exams:
        code = ex["code"]
        title = ex["title"].strip()
        if not re.match(r"^D1-120-[EMH]\d{3}$", code):
            errors.append(f"Mã đề sai chuẩn dải riêng: {code}")
        if code in seen_codes or code in old_codes:
            errors.append(f"Trùng mã đề: {code}")
        seen_codes.add(code)

        if title != title.upper():
            errors.append(f"{code}: tên đề phải IN HOA ({title})")
        if title in seen_titles or title in old_titles:
            errors.append(f"{code}: trùng tên đề ({title})")
        seen_titles.add(title)

        sig = ex.get("signature", "")
        if len(sig.split("|")) != 4 or sig in seen_sigs:
            errors.append(f"{code}: dòng nhận diện chống trùng chưa đủ 4 trường hoặc bị trùng")
        seen_sigs.add(sig)

        if ex.get("duration") != 120:
            errors.append(f"{code}: thời lượng phải là 120 phút")
        ts = ex.get("teamSplit", {})
        if not (ts.get("A") and ts.get("B") and ts.get("merge")):
            errors.append(f"{code}: thiếu phân công đội 2 em (A/B/merge)")

        rubric_sum = round(sum(float(r[1] if isinstance(r, list) else r["points"]) for r in ex.get("rubric", [])), 2)
        if rubric_sum != 10.0:
            errors.append(f"{code}: tổng thang điểm = {rubric_sum} != 10.0")

        # 3 scene SVGs
        ills = ex.get("illustrations", {})
        fig_rels = list(ills.values()) if isinstance(ills, dict) else list(ills)
        if len(fig_rels) != 3:
            errors.append(f"{code}: cần đủ 3 hình minh họa, hiện có {len(fig_rels)}")
        for fig_rel in fig_rels:
            fp = BASE / fig_rel
            if not fp.exists():
                errors.append(f"{code}: thiếu hình minh họa {fig_rel}")
            else:
                check_svg_text(fp.read_text(encoding="utf-8"), f"{code}:{fig_rel}", errors)

        # PDF check (2-4 pages A4)
        pdf_p = BASE / "pdf" / f"{code}.pdf"
        if not pdf_p.exists() or pdf_p.stat().st_size < 10000:
            errors.append(f"{code}: thiếu hoặc hỏng PDF {pdf_p.relative_to(ROOT)}")
        else:
            pg = pdf_pages(pdf_p)
            page_counts[code] = pg
            if not (2 <= pg <= 4):
                errors.append(f"{code}: PDF có {pg} trang (yêu cầu 2–4 trang)")

        # Student ZIP check (offline-ready, NO answer key!)
        hs_zip = BASE / "goi-hoc-sinh" / f"{code}_HocSinh.zip"
        if not hs_zip.exists():
            errors.append(f"{code}: thiếu gói học sinh {hs_zip.relative_to(ROOT)}")
        else:
            with zipfile.ZipFile(hs_zip, "r") as zf:
                names = zf.namelist()
                if f"{code}_DeThi.pdf" not in names:
                    errors.append(f"{code}: gói học sinh thiếu {code}_DeThi.pdf")
                starter_name = f"{code}_KhoiDau.sb3"
                if starter_name not in names:
                    errors.append(f"{code}: gói học sinh thiếu {starter_name}")
                else:
                    check_sb3_bytes(zf.read(starter_name), f"{code}_KhoiDau.sb3", False, errors)
                sp3s = [n for n in names if n.endswith(".sprite3")]
                if not sp3s:
                    errors.append(f"{code}: gói học sinh thiếu tệp .sprite3")
                for sp3 in sp3s:
                    check_sprite3_bytes(zf.read(sp3), f"{code}:{sp3}", errors)
                svgs = [n for n in names if n.startswith("tai-nguyen/") and n.endswith(".svg")]
                if len(svgs) < 2:
                    errors.append(f"{code}: gói học sinh thiếu SVG gốc trong tai-nguyen/")
                if "README_DOI_THI.txt" not in names:
                    errors.append(f"{code}: gói học sinh thiếu README_DOI_THI.txt")
                for n in names:
                    if any(leak in n for leak in ("DapAn", "HuongDanCham", "BangThuNghiem", "GiaoVien")):
                        errors.append(f"{code}: LỘ TỆP ĐÁP ÁN trong gói học sinh: {n}")

        if eng := ex.get("engine"):
            if eng in seen_engines:
                errors.append(f"{code}: trùng nhóm luật/engine '{eng}' với {seen_engines[eng]}")
            else:
                seen_engines[eng] = code

        # Đợt 2 extra quality checks:
        if code in dot2_codes and ex["track"] == "Mô phỏng khoa học":
            ex_blob = json.dumps(ex, ensure_ascii=False).lower()
            if "quy ước đơn giản hóa" not in ex_blob:
                errors.append(f"{code}: Mô phỏng khoa học đợt 2 phải ghi rõ 'Quy ước đơn giản hóa'")

        # Teacher ZIP check (answer .sb3, marking guide, test table)
        gv_zip = BASE / "goi-giao-vien" / f"{code}_GiaoVien.zip"
        if not gv_zip.exists():
            errors.append(f"{code}: thiếu gói giáo viên {gv_zip.relative_to(ROOT)}")
        else:
            with zipfile.ZipFile(gv_zip, "r") as zf:
                names = zf.namelist()
                ans_name = f"{code}_DapAn.sb3"
                for req in (ans_name, f"{code}_HuongDanCham.md", f"{code}_BangThuNghiem.md"):
                    if req not in names:
                        errors.append(f"{code}: gói giáo viên thiếu {req}")
                if ans_name in names:
                    pj = check_sb3_bytes(zf.read(ans_name), ans_name, True, errors)
                    if pj is not None:
                        fp = extract_sb3_logic_fingerprint(pj)
                        if fp in seen_sb3_fps:
                            errors.append(f"{code}: TRÙNG CƠ CHẾ ĐỒ THỊ KHỐI .sb3 ({fp}) với {seen_sb3_fps[fp]}")
                        else:
                            seen_sb3_fps[fp] = code
                        cfp = extract_sb3_core_behavior_fingerprint(pj)
                        if cfp in seen_core_fps:
                            errors.append(f"{code}: TRÙNG HÀNH VI CHÍNH .sb3 ({cfp}) với {seen_core_fps[cfp]}")
                        else:
                            seen_core_fps[cfp] = code
                        if ex["level"] == "hard" and code in (dot2_codes | dot3_codes | batch2_codes | batch3_codes):
                            blks = pj["targets"][1].get("blocks", {})
                            ctrl_ops = sum(1 for b in blks.values() if b.get("opcode") in ("control_if", "control_if_else", "control_repeat", "control_repeat_until"))
                            if ctrl_ops < 4:
                                errors.append(f"{code}: đề Nâng cao quá đơn giản (chỉ có {ctrl_ops} khối rẽ nhánh/vòng lặp)")

    # 6. Forbidden words / AI branding scan across all text/md/json/svg files in tht-d1-120
    for p in BASE.rglob("*"):
        if p.is_file() and p.suffix.lower() in (".json", ".md", ".svg", ".txt", ".html"):
            txt = p.read_text(encoding="utf-8", errors="ignore")
            m = FORBIDDEN_RE.search(txt)
            if m:
                errors.append(f"Phát hiện từ cấm '{m.group(0)}' trong {p.relative_to(ROOT)}")

    pg_dist = Counter(page_counts.values())
    lvl_tot = Counter(e["level"] for e in exams)
    print("=== KẾT QUẢ KIỂM ĐỊNH KHO D1-120 ===")
    print(f"Tổng số đề          : {len(exams)} (Dễ={lvl_tot['easy']}, Trung bình={lvl_tot['medium']}, Nâng cao={lvl_tot['hard']})")
    # Report all tracks, including both batches in round three.
    track_lvl = Counter((e["track"], e["level"]) for e in exams)
    for tr_name, _, _, _ in list(TRACK_BATCHES) + list(DOT3_BATCHES):
        e_n, m_n, h_n = track_lvl[(tr_name, "easy")], track_lvl[(tr_name, "medium")], track_lvl[(tr_name, "hard")]
        print(f"  - {tr_name:<40}: Dễ={e_n:2d}, TB={m_n:2d}, NC={h_n:2d} (tổng {e_n + m_n + h_n:2d})")
    print(f"Cấu trúc đề         : Thanh Khê = {styles['thanh_khe']}, TP Đà Nẵng = {styles['da_nang']}")
    print(f"Kho 750 đề cũ       : {len(old_codes)} đề (0 trùng mã, 0 trùng tên)")
    print(f"Phân bố trang PDF   : {dict(sorted(pg_dist.items()))} (tất cả trong 2–4 trang)")
    print(f"Dấu vân tay .sb3    : {len(seen_sb3_fps)}/{len(exams)} độc nhất (0 trùng cấu trúc khối)")
    print(f"Hành vi chính .sb3  : {len(seen_core_fps)}/{len(exams)} độc nhất (chống trùng hành vi cốt lõi)")
    if errors:
        print(f"TỔNG LỖI: {len(errors)}")
        for err in errors:
            print("  [LỖI]", err)
        sys.exit(1)
    print("TỔNG LỖI: 0 — ĐẠT 100% TIÊU CHUẨN!")


if __name__ == "__main__":
    main()
