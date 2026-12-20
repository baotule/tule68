#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Chạy đáp án .sb3 của 250 đề đợt 3 lô 1 trên Scratch3VM."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BASE = ROOT / "tht-d1-120"


def _same(got, expected):
    if isinstance(expected, dict):
        if set(got) != set(expected):
            return False
        for key, value in expected.items():
            if not _same(got[key], value):
                return False
        return True
    if isinstance(expected, list):
        return list(got) == list(expected)
    if isinstance(expected, float) and isinstance(got, (int, float)):
        return float(got) == float(expected)
    return got == expected


def play(vm, ex, phase):
    params = ex["params"]
    for key in params[phase + "Keys"]:
        vm.press_key(key)
    if not _same(vm.vars, params[phase + "Vars"]):
        raise AssertionError(f"{ex['code']} {phase} biến {vm.vars} != {params[phase + 'Vars']}")
    if not _same(vm.lists, params[phase + "Lists"]):
        raise AssertionError(f"{ex['code']} {phase} danh sách {vm.lists} != {params[phase + 'Lists']}")


def start(vm, ex):
    vm.click_flag()
    if ex["style"] == "da_nang":
        if vm.vars.get("Trạng thái") != "Màn chào":
            raise AssertionError(ex["code"] + " chưa vào màn chào")
        vm.press_key("space")
    if vm.vars.get("Trạng thái") != "Đang chạy":
        raise AssertionError(ex["code"] + " chưa vào Đang chạy")


def reset(vm, ex):
    if ex["style"] == "da_nang":
        vm.press_key("q")
        if vm.vars.get("Trạng thái") != "Màn chào":
            raise AssertionError(ex["code"] + " phím Q chưa về màn chào")
        vm.press_key("space")
    else:
        vm.press_key("r")
    if vm.vars.get("Trạng thái") != "Đang chạy":
        raise AssertionError(ex["code"] + " làm lại chưa vào Đang chạy")


def assert_reset_snapshot(vm, ex):
    if not _same(vm.vars, ex["params"]["resetVars"]):
        raise AssertionError(f"{ex['code']} làm lại biến {vm.vars} != {ex['params']['resetVars']}")
    if not _same(vm.lists, ex["params"]["resetLists"]):
        raise AssertionError(f"{ex['code']} làm lại danh sách lệch")


def press_reset(vm, ex):
    vm.press_key("q" if ex["style"] == "da_nang" else "r")


def test_dot3_vm(vm, ex):
    start(vm, ex)
    play(vm, ex, "edge")
    if vm.vars.get("Trạng thái") == "Hoàn thành":
        raise AssertionError(ex["code"] + " ca biên bị tính Hoàn thành")
    press_reset(vm, ex)
    assert_reset_snapshot(vm, ex)
    if ex["style"] == "da_nang":
        vm.press_key("space")
    if vm.vars.get("Trạng thái") != "Đang chạy":
        raise AssertionError(ex["code"] + " sau làm lại không ở Đang chạy")
    play(vm, ex, "ok")
    if vm.vars.get("Trạng thái") != "Hoàn thành":
        raise AssertionError(ex["code"] + " ca đúng chưa Hoàn thành")
    press_reset(vm, ex)
    assert_reset_snapshot(vm, ex)


def run_dot3_tests(load_vm):
    files = [
        "exams_dot3_01_xanh_50.json",
        "exams_dot3_02_doc_50.json",
        "exams_dot3_03_tet_50.json",
        "exams_dot3_04_trian_50.json",
        "exams_dot3_05_soc_50.json",
    ]
    rows = []
    total = 0
    for name in files:
        path = BASE / "data" / name
        exams = json.loads(path.read_text(encoding="utf-8"))
        for ex in exams:
            test_dot3_vm(load_vm(ex["code"]), ex)
            rows.append((ex["code"], ex["levelLabel"], ex["track"], ex["milestone"], ex["styleLabel"]))
        total += len(exams)
        print(f"ALL {len(exams)}/50 {name} ANSWER .sb3 RUNTIME TESTS PASSED")
    lines = [
        "# Kết quả chạy đáp án đợt 3 lô 1",
        "",
        f"Đã chạy {total} tệp đáp án trên Scratch3VM: ca biên, làm lại, ca đúng, làm lại lần hai.",
        "",
        "| Mã | Mức | Chủ đề | Mốc | Kiểu | Kết quả |",
        "|---|---|---|---|---|---|",
    ]
    for code, lv, track, mid, style in rows:
        lines.append(f"| `{code}` | {lv} | {track} | {mid} | {style} | ĐẠT |")
    (BASE / "BANG_KET_QUA_THU_DOT3_LO1.md").write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"=== DOT 3 LOT 1: {total}/250 ANSWER .sb3 RUNTIME TESTS PASSED ===")
    return total
