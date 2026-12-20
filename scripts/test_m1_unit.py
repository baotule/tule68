"""Kiểm luồng M1 trên localhost bằng PIN thử; không dùng PIN của trang thật."""
from functools import partial
from hashlib import sha256
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from io import BytesIO
from os import environ
from pathlib import Path
from threading import Thread
import re
from zipfile import ZipFile

import fitz
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
FIXTURE_PIN = "572940"
FIXTURE_SALT = "m1-local-regression:"
FIXTURE_HASH = sha256((FIXTURE_SALT + FIXTURE_PIN).encode()).hexdigest()
CUSTOM = "Trường Tiểu học Ánh Dương & Bạn"
CUSTOM_PRINTED = CUSTOM.upper()
DEFAULT = "Trường Tiểu học Huỳnh Ngọc Huệ"
ORG = ".page .head > b"

class Handler(SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path.split("?")[0] == "/tht-m1/pin.js":
            s = (ROOT / "tht-m1/pin.js").read_text()
            for identifier, value in (("PIN_SALT", FIXTURE_SALT), ("PIN_HASH", FIXTURE_HASH)):
                s, n = re.subn(r"(?m)^([ \t]*const\s+" + identifier + r"\s*=\s*)[^;]+", lambda m: m[1]+repr(value), s)
                assert n == 1, identifier
            body = s.encode()
            self.send_response(200)
            self.send_header("Content-Type", "application/javascript; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
        else:
            super().do_GET()

    def log_message(self, *args):
        pass

def submit_pin(page, pin):
    page.fill("#pin", pin)
    page.click("#access button")

def unit_action(page, action, text=None):
    page.click("#changeUnit")
    assert page.locator("#pinDialog").is_visible()
    assert not page.locator("#unitDialog").is_visible()
    submit_pin(page, FIXTURE_PIN)
    page.locator("#unitDialog").wait_for()
    if text is not None:
        page.fill("#unitInput", text)
    page.click(action)
    page.locator("#unitDialog").wait_for(state="hidden")

def make_exam(page, code):
    page.fill("#code", code)
    page.click("#create")
    page.locator(ORG).wait_for()
    page.locator("#tools").wait_for()

def heading(page, unit):
    shown = page.locator(ORG).inner_text()
    assert shown.splitlines()[0] == (unit or "HỘI THI TIN HỌC TRẺ"), shown
    assert "NĂM HỌC 2026-2027" in shown
    if not unit:
        assert "TRƯỜNG" not in shown

def word_heading(page, unit):
    with page.expect_download() as result:
        page.click("#word")
    with ZipFile(result.value.path()) as f:
        xml = f.read("word/document.xml").decode()
        first_cell = xml.split("</w:tc>", 1)[0]
        if unit:
            assert unit.replace("&", "&amp;") in first_cell
        else:
            assert "TRƯỜNG" not in first_cell
        assert "NĂM HỌC 2026-2027" in first_cell

def test(width, browser, url):
    page = browser.new_page(viewport={"width": width, "height": 940}, accept_downloads=True)
    errors=[]
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(url)
    page.click('[data-go="compose"]')
    submit_pin(page, FIXTURE_PIN)
    page.locator("#compose").wait_for()
    assert page.locator("#unitOnPaper").input_value() == DEFAULT
    assert page.locator(".app-foot-item svg[aria-hidden=true]").count() == 2
    assert page.evaluate("document.documentElement.scrollWidth") == width
    page.fill("#one", "2");page.fill("#three", "1");page.fill("#code", "901")
    page.click("#changeUnit")
    submit_pin(page, "000000")
    page.wait_for_function("document.getElementById('notice').textContent.includes('không đúng')")
    assert not page.locator("#unitDialog").is_visible()
    page.keyboard.press("Escape")
    assert page.locator("#unitOnPaper").input_value() == DEFAULT
    unit_action(page, '#unitForm button.primary', CUSTOM)
    assert page.locator("#unitOnPaper").input_value() == CUSTOM
    # Đi rồi trở lại bằng phím Enter không đụng bản nháp hoặc phiên hiện tại.
    page.locator("#goHome").focus();page.keyboard.press("Enter")
    page.locator("#welcome").wait_for()
    assert not page.locator("#app").is_visible()
    page.click('[data-go="compose"]')
    assert not page.locator("#pinDialog").is_visible()
    assert page.locator("#code").input_value() == "901"
    assert page.locator("#one").input_value() == "2"
    assert page.locator("#unitOnPaper").input_value() == CUSTOM
    if environ.get("M1_SCREENSHOT") and width == 390:
        page.locator("#changeUnit").scroll_into_view_if_needed()
        page.screenshot(path=environ["M1_SCREENSHOT"])
    make_exam(page, "901")
    heading(page, CUSTOM_PRINTED)
    word_heading(page, CUSTOM_PRINTED)
    page.click("nav button:nth-child(3)")
    page.locator("#tools").wait_for()
    heading(page, CUSTOM_PRINTED)
    word_heading(page, CUSTOM_PRINTED)
    page.click("#pdf")
    page.locator("#savePdf").wait_for(timeout=40000)
    with page.expect_download(timeout=40000) as pdf:
        page.click("#savePdf")
    with fitz.open(pdf.value.path()) as f:
        assert len(f) and len(f[0].get_images()) >= 1 # M1's own PDF is raster.
    page.click("nav button:nth-child(1)")
    assert page.locator("#unitOnPaper").input_value() == DEFAULT
    unit_action(page, "#unitHide")
    assert page.locator("#unitOnPaper").input_value() == ""
    make_exam(page, "902")
    heading(page, "")
    word_heading(page, "")
    with fitz.open(stream=BytesIO(page.pdf()), filetype="pdf") as rendered:
        printed = " ".join(p.get_text() for p in rendered)
        assert "HỘI THI TIN HỌC TRẺ" in printed and CUSTOM_PRINTED not in printed and "HUỲNH NGỌC HUỆ" not in printed
    page.click("#historyTab")
    row = page.locator(".history-item").filter(has_text="Mã đề 901")
    row.get_by_role("button", name="Mở đề", exact=True).click()
    page.locator("#tools").wait_for()
    heading(page, CUSTOM_PRINTED)
    # A historical record without the new field must still use its original heading.
    page.evaluate("""async () => {
        const legacy={...exam,code:'900',key:examKey(exam.year,'900'),createdAt:exam.createdAt-1};
        delete legacy.unitName;await examStore.add(db,legacy);
    }""")
    page.click("#historyTab")
    page.locator(".history-item").filter(has_text="Mã đề 900").get_by_role("button",name="Mở đề",exact=True).click()
    page.locator("#tools").wait_for()
    heading(page, "TRƯỜNG TH HUỲNH NGỌC HUỆ")
    page.click("nav button:nth-child(1)")
    unit_action(page, "#unitHide")
    unit_action(page, "#unitReset")
    assert page.locator("#unitOnPaper").input_value() == DEFAULT
    page.click("#app .language")
    assert page.locator("#changeUnit").inner_text() == "Change / Hide school name"
    assert page.locator("#goHome").get_attribute("aria-label") == "Back to the M1 welcome screen"
    page.click("#lock")
    page.locator("#welcome").wait_for()
    page.click('[data-go="compose"]')
    assert page.locator("#pinDialog").is_visible()
    assert not errors, errors
    page.close()
    print(f"{width}px: PIN, ẩn/đổi/khôi phục, đề cũ, Word, PDF, in, lịch sử, logo và VI/EN đạt",flush=True)

if __name__ == "__main__":
    server=ThreadingHTTPServer(("127.0.0.1",0),partial(Handler,directory=str(ROOT)))
    Thread(target=server.serve_forever,daemon=True).start()
    try:
        with sync_playwright() as pw:
            browser=pw.chromium.launch(executable_path=environ.get("M1_CHROMIUM"),args=["--no-sandbox"])
            for w in (390,1280):
                test(w,browser,f"http://127.0.0.1:{server.server_port}/tht-m1/")
    finally:
        server.shutdown()
