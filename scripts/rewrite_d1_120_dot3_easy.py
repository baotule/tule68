"""Regenerate only E168-E250 of Đợt 3 from stable, authored scenarios."""
from collections import defaultdict
import argparse
import importlib
import io
import json
import os
from pathlib import Path
import re
import zipfile
import d1_120_dot3_build as G
import d1_120_dot3_easy_art as ART

def set_fonts():
    if Path(G.FONT).is_file() and Path(G.FONTB).is_file() and Path(G.FONTI).is_file():
        return
    for attr, suffix in (("FONT","Regular"),("FONTB","Bold"),("FONTI","Italic")):
        font = Path(os.getenv(attr, f"/usr/share/fonts/truetype/liberation/LiberationSerif-{suffix}.ttf"))
        if not font.is_file():
            raise SystemExit(f"Thiếu {attr}; hãy đặt biến môi trường {attr} trỏ tới tệp TTF.")
        setattr(G, attr, str(font))

def pack_plans():
    result = {}
    codes = list(range(168,251))
    fallback=defaultdict(list)
    for path in G.TOPIC_FILES.values():
        for exam in json.loads((G.BANK/"data"/path).read_text()):
            if exam["level"]=="easy": fallback[exam["milestone"]].append(exam["code"])
    for name in ("d1_120_dot3_easy12","d1_120_dot3_easy34","d1_120_dot3_easy05"):
        for mid, group in importlib.import_module(name).plans(G.P).items():
            for index, ir in enumerate(group):
                if "done" in ir["vars"]:
                    ir=G.rename_ir(ir,{"done":"Việc hoàn tất","block":"Lượt chưa đúng"})
                code = ir.get("exam_code") or sorted(fallback[G.MS[mid]["name"]])[index]
                if code in result or mid not in G.MS:
                    raise RuntimeError((mid,code))
                result[code] = mid, ir
    if set(result) != {f"D1-120-E{i:03d}" for i in codes}:
        raise RuntimeError(("Thiếu hoặc thừa mã", sorted(result)))
    return result

def existing_fps():
    known_core, known_logic = {}, {}
    replaced = {f"D1-120-E{i:03d}" for i in range(168,251)}
    for path in sorted((G.BANK/"goi-giao-vien").glob("*_GiaoVien.zip")):
        code = path.name.split("_",1)[0]
        if code in replaced:
            continue
        with zipfile.ZipFile(path) as archive:
            with zipfile.ZipFile(io.BytesIO(archive.read(code+"_DapAn.sb3"))) as sb:
                project = json.loads(sb.read("project.json"))
        known_core[G.V.extract_sb3_core_behavior_fingerprint(project)] = code
        known_logic[G.V.extract_sb3_logic_fingerprint(project)] = code
    if len(known_core) != 667 or len(known_logic) != 667:
        raise RuntimeError(("Số cơ chế kho giữ nguyên không đủ",len(known_core),len(known_logic)))
    return known_core,known_logic

def main():
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--write",action="store_true",help="Sinh lại đúng 83 đề Dễ sau khi kiểm thử")
    args=ap.parse_args()
    if args.write:
        set_fonts()
    plans = pack_plans()
    catalog_path=G.BANK/"assets"/"assets-catalog.json"
    catalog=json.loads(catalog_path.read_text())
    assets=G.load_asset_pack(catalog)
    existing={}
    shards={}
    titles=set()
    for path in (G.BANK/"data").glob("exams_*.json"):
        exams=json.loads(path.read_text())
        if path.name in G.TOPIC_FILES.values():
            shards[path]=exams
        for ex in exams:
            if ex["code"] in plans:
                existing[ex["code"]]=ex
            else:
                titles.add(ex["title"].strip().upper())
    old=(G.ROOT/"tht-d1"/"data"/"bank.js").read_text()
    titles.update(t.strip().upper() for t in re.findall(r'"title"\s*:\s*"([^"]+)"',old))
    if set(existing)!=set(plans):
        raise RuntimeError("Mã sửa không khớp dữ liệu gốc")
    print("Đọc 667 đáp án không thay đổi...",flush=True)
    known_core,known_logic=existing_fps()
    compiled={}
    errors=[]
    for code,(mid,ir) in sorted(plans.items()):
        old=existing[code]
        ms=G.MS[mid]
        if old["milestone"]!=ms["name"] or old["level"]!="easy":
            errors.append(f"{code}: mốc đổi {old['milestone']} → {ms['name']}")
            continue
        if not G.verify(ir,assets):
            errors.append(f"{code}: VM {G.explain_verify(ir,assets)}")
            continue
        themed=ART.assets_for(G,assets,catalog,ms["topic"],mid,False)
        project=G.compile_project(ir,old["style"],themed)
        core=G.V.extract_sb3_core_behavior_fingerprint(project)
        logic=G.V.extract_sb3_logic_fingerprint(project)
        duplicate=[known_core.get(core),known_logic.get(logic)]
        if any(duplicate):
            errors.append(f"{code}: dấu vân tay trùng {duplicate}")
            continue
        known_core[core]=code
        known_logic[logic]=code
        ir["core"]=core
        ex,project,starter,figs,_=G.build_exam({"mid":mid,"topic":ms["topic"],"level":"easy","ir":ir},int(code[-3:])-168,old["style"],themed,titles)
        assert ex["code"]==code
        if len(ex["title"])>70:
            errors.append(f"{code}: tên dài")
        compiled[code]=(ex,project,starter,figs,themed)
    if errors:
        print("\n".join(errors))
        raise SystemExit(1)
    print(f"ĐẠT {len(compiled)} đề Dễ, ca đúng / ca biên / làm lại x2 kiểu; không trùng 667 đề giữ nguyên.",flush=True)
    if not args.write:
        return
    for n,(code,(ex,project,starter,figs,a)) in enumerate(compiled.items(),1):
        mid=plans[code][0]
        topic=G.MS[mid]["topic"]
        ART.assets_for(G,assets,catalog,topic,mid,True)
        figs=list(ART.figures(G,ex,topic))
        G.write_packages(ex,project,starter,figs,a)
        if n%10==0: print(f"  đã xuất {n}/{len(compiled)} đề",flush=True)
    catalog_path.write_text(json.dumps(catalog,ensure_ascii=False,indent=2)+"\n")
    for path, exams in shards.items():
        path.write_text(json.dumps([compiled[e["code"]][0] if e["code"] in compiled else e for e in exams],ensure_ascii=False,indent=2)+"\n")
    # Keep original ordering and untouched medium/hard matrix rows byte-for-byte.
    mds={"MA_TRAN_DOT3_LO1.md":"matrix","BANG_DOI_CHIEU_CO_CHE_DOT3.md":"compare","BANG_KET_QUA_THU_DOT3_LO1.md":"report"}
    for name,kind in mds.items():
        path=G.BANK/name
        lines=path.read_text().splitlines()
        touched=set()
        for i,line in enumerate(lines):
            match=re.match(r"^\| `(D1-120-E\d{3})` \|",line)
            if not match or match[1] not in compiled: continue
            code=match[1]; ex=compiled[code][0]; touched.add(code)
            edge,ok=(ex["testRows"][i][1] for i in (0,1))
            if kind=="matrix":
                cols=[f"`{code}`",ex["track"],ex["milestone"],ex["levelLabel"],ex["diagramNote"],"Đạt ca VM",ok,edge,"Đã so 667 đề giữ nguyên"]
            elif kind=="compare":
                cols=[f"`{code}`",ex["levelLabel"],ex["styleLabel"],ex["milestone"],ex["diagramNote"],edge,ok]
            else:
                cols=[f"`{code}`",ex["levelLabel"],ex["track"],ex["milestone"],ex["styleLabel"],"ĐẠT"]
            lines[i]="| "+" | ".join(str(t).replace("|","/") for t in cols)+" |"
        assert touched==set(compiled), (name,len(touched))
        path.write_text("\n".join(lines)+"\n")
    print("Hoàn tất ghi 83 đề Dễ; 167 đề Trung bình/Nâng cao giữ nguyên.",flush=True)

if __name__=="__main__":
    main()
