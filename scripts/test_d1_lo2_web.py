"""Run against a local fixture only. Requires Playwright, Chromium and PyMuPDF."""

import zipfile, fitz, json, shutil
from pathlib import Path
from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from functools import partial

root = Path(__file__).resolve().parents[1]
server = ThreadingHTTPServer(
    ("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory=str(root))
)
Thread(target=server.serve_forever, daemon=True).start()
samples = []
for filename in sorted((root / "tht-d1-120/data").glob("exams_lo2_dot3_*.json")):
    group = json.loads(filename.read_text())
    for level in ("easy", "medium", "hard"):
        samples.append(next(e for e in group if e["level"] == level))

with sync_playwright() as pw:
    b = pw.chromium.launch(
        executable_path=shutil.which("chromium"), args=["--no-sandbox"]
    )
    for width in (1280, 390):
        p = b.new_page(viewport={"width": width, "height": 890})
        p.set_default_timeout(12000)
        errors = []
        p.on("pageerror", lambda e: errors.append(str(e)))
        p.goto(f"http://127.0.0.1:{server.server_port}/tht-d1/")
        p.click("#btnStartApp")
        assert p.locator("#pinDialog").is_visible()
        p.keyboard.press("Escape")
        # Simulate the post-login state in this local browser context only.
        p.evaluate("D1Pin.setUnlocked(true)")
        p.click("#btnStartApp")
        if width == 390:
            p.click(".btn-lang:visible")
        p.select_option("#edDuration", "120")
        p.click("[data-tab=bank]")
        for item in samples:
            p.select_option("#bankLevelFilter", item["level"])
            p.select_option("#bankTopicFilter", item["track"])
            p.fill("#bankSearch", item["code"])
            p.locator("#bankList h3", has_text=item["title"]).first.wait_for()
        p.select_option("#bankLevelFilter", "all")
        p.select_option("#bankTopicFilter", "all")
        for code in [
            "D1-120-E250",
            "D1-120-E251",
            "D1-120-M267",
            "D1-120-H285",
            "D1-120-M300",
            "D1-120-H333",
            *[f"D1-120-H{i}" for i in range(252, 259)],
        ]:
            p.click("[data-tab=bank]")
            p.fill("#bankSearch", code)
            if code.endswith(("285", "300")):
                p.click(f'[data-act=view-sample][data-code="{code}"]')
                p.locator("#pane-preview .ep-long-sheet").wait_for()
                assert code in p.inner_text("#pane-preview")
                p.click("[data-tab=bank]")
            p.click('[data-act=edit-compose][data-code="' + code + '"]')
            p.click("[data-i18n=btnSaveHistory]:visible")
            p.click("[data-tab=history]")
            p.locator("[data-hact=open-preview]").first.click()
            p.locator("#pane-preview .ep-long-sheet").wait_for()
            assert code in p.inner_text("#pane-preview"), p.inner_text("#pane-preview")[
                :300
            ]
            assert p.evaluate("document.documentElement.scrollWidth") <= width
            assert "LUẬT VẬN HÀNH" in p.inner_text("#pane-preview") or code.endswith(
                "250"
            )
            print(
                width,
                code,
                p.evaluate("document.documentElement.scrollWidth"),
                flush=True,
            )
            for btn in ["Docx", "Pdf", "Zip"]:
                with p.expect_download(timeout=20000) as e:
                    p.click("#btnDl" + ("FullZip" if btn == "Zip" else "Exam" + btn))
                path = e.value.path()
                if btn == "Pdf":
                    doc = fitz.open(path, filetype="pdf")
                    print("pages", len(doc), flush=True)
                    assert 2 <= len(doc) <= 4
                else:
                    with zipfile.ZipFile(path) as z:
                        if btn == "Zip":
                            assert (
                                len(
                                    [
                                        x
                                        for x in z.namelist()
                                        if x.lower().endswith("docx")
                                    ]
                                )
                                == 1
                            ), z.namelist()
                        else:
                            assert "word/document.xml" in z.namelist()
        assert not errors, errors
        p.close()
