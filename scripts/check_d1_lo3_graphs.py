"""Compare execution shapes across both duration banks, without rendering Scratch."""

import io, json, shutil, zipfile
from pathlib import Path
from playwright.sync_api import sync_playwright
from d1_lo3_plan import plan

root = Path(__file__).resolve().parents[1]


def shape(targets):
    # Keep every sprite's event chains and operators. Ignore ids, names, key names and constants.
    scripts = []
    for blocks in targets:

        def walk(i):
            if not isinstance(i, str) or i not in blocks:
                return ()
            block = blocks[i]
            args = tuple(
                (key, walk(arg[1]))
                for key, arg in sorted(block.get("inputs", {}).items())
                if len(arg) > 1
            )
            return block["opcode"], args, walk(block.get("next"))

        scripts.extend(
            walk(i)
            for i, bl in blocks.items()
            if bl.get("topLevel") and bl["opcode"].startswith("event_")
        )
    return tuple(sorted(scripts))


def packaged(code):
    with zipfile.ZipFile(
        root / "tht-d1-120/goi-giao-vien" / f"{code}_GiaoVien.zip"
    ) as z:
        with zipfile.ZipFile(
            io.BytesIO(z.read(next(x for x in z.namelist() if x.endswith(".sb3"))))
        ) as sb:
            return shape(
                [t["blocks"] for t in json.loads(sb.read("project.json"))["targets"]]
            )


new = {row[0] for row in plan()}
old = {}
with sync_playwright() as pw:
    browser = pw.chromium.launch(
        executable_path=shutil.which("chromium"), args=["--no-sandbox"]
    )
    page = browser.new_page()
    from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
    from functools import partial
    from threading import Thread

    server = ThreadingHTTPServer(
        ("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory=str(root))
    )
    Thread(target=server.serve_forever, daemon=True).start()
    page.goto(f"http://127.0.0.1:{server.server_port}/tht-d1/")
    for start in range(0, 750, 15):
        for code, blocks in page.evaluate(
            """offset => D1_BANK.slice(offset,offset+15).map(e=>[e.code,D1ScratchGen.buildBaseProject(e,true).targets.map(t=>t.blocks)])""",
            start,
        ):
            old[code] = shape(blocks)
    browser.close()
assert len(old) == 750 and all(old.values())
for filename in (root / "tht-d1-120/data").glob("exams_*.json"):
    for row in json.loads(filename.read_text()):
        code = row["code"]
        if code not in new:
            old[code] = packaged(code)
assert len(old) == 1750 and all(old.values())
shapes = set(old.values())
for code in new:
    current = packaged(code)
    assert current and current not in shapes, code
print(len(new), "new vs", len(old), "released projects. No identical event graphs.")
