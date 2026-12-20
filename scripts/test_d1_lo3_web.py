"""Run against a local fixture only. Requires Playwright, Chromium and PyMuPDF."""

import io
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
for filename in sorted((root / "tht-d1-120/data").glob("exams_lo3_dot3_*.json")):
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
        assert p.input_value("#edDuration") == "60"
        p.click("[data-tab=bank]")
        p.fill("#bankSearch", "D1-E01")
        p.click('[data-act=edit-compose][data-code="D1-E01"]')
        p.click("#btnSaveHistory")
        p.click("[data-tab=history]")
        p.locator("[data-hact=open-preview]").first.click()
        p.locator("#examPaperSheet").wait_for()
        for name in ["ExamDocx", "ExamPdf", "StarterSb3", "FullZip"]:
            with p.expect_download(timeout=45000) as download:
                p.click("#btnDl" + name)
            assert download.value.path().stat().st_size > 500
        print(width, "60 min OK", flush=True)
        p.click("[data-tab=compose]")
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
            "D1-120-H333",
            "D1-120-E335",
            "D1-120-M368",
            "D1-120-H344",
            "D1-120-H342",
            "D1-120-H368",
            "D1-120-H408",
            "D1-120-M417",
            "D1-120-H416",
            *[f"D1-120-H{i}" for i in range(334, 340)],
        ]:
            p.click("[data-tab=bank]")
            p.fill("#bankSearch", code)
            if code.endswith(("335", "344")):
                p.click(f'[data-act=view-sample][data-code="{code}"]')
                p.locator("#pane-preview .ep-long-sheet").wait_for()
                assert code in p.inner_text("#pane-preview")
                p.click("[data-tab=bank]")
            p.click('[data-act=edit-compose][data-code="' + code + '"]')
            p.fill("#d120-edYear", "2030-2031")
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
            for btn in ["Docx", "Pdf", "Zip", "Starter"]:
                with p.expect_download(timeout=40000) as e:
                    p.click(
                        "#btnDl"
                        + (
                            {"Zip": "FullZip", "Starter": "StarterSb3"}.get(
                                btn, "Exam" + btn
                            )
                        )
                    )
                path = e.value.path()
                if btn == "Pdf":
                    doc = fitz.open(path, filetype="pdf")
                    print("pages", len(doc), flush=True)
                    assert 2 <= len(doc) <= 4
                else:
                    with zipfile.ZipFile(path) as z:
                        if btn == "Starter":
                            assert "project.json" in z.namelist()
                        elif btn == "Zip":
                            assert not any(
                                "dapan" in x.lower() or "giaovien" in x.lower()
                                for x in z.namelist()
                            )
                            doc = next(x for x in z.namelist() if x.endswith(".docx"))
                            with zipfile.ZipFile(io.BytesIO(z.read(doc))) as w:
                                xml = w.read("word/document.xml").decode()
                                assert "2030-2031" in xml and code in xml, code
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
