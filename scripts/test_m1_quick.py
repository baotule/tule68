"""Hồi quy nhanh / nhập tay trên bản chạy cục bộ, dùng cấu hình thử."""
from test_m1_unit import Handler, ROOT, FIXTURE_PIN, submit_pin
from functools import partial
from http.server import ThreadingHTTPServer
from os import environ
from threading import Thread
from playwright.sync_api import expect, sync_playwright

def test(browser, width, url):
    page=browser.new_page(viewport={"width":width,"height":950},
                          color_scheme="dark" if width==390 else "light", reduced_motion="reduce",
                          accept_downloads=True)
    errors=[]
    page.on("pageerror", lambda err: errors.append(str(err)))
    page.goto(url)
    page.click('[data-go="compose"]')
    submit_pin(page,FIXTURE_PIN)
    page.locator("#quickCreate").wait_for()
    assert page.evaluate("document.documentElement.scrollWidth") == width
    assert page.evaluate("document.querySelector('.quick-compose').nextElementSibling.querySelector('h2').textContent")=="Thông tin đề thi"
    if width==390 and environ.get("M1_QUICK_SCREENSHOT"):
        page.screenshot(path=environ["M1_QUICK_SCREENSHOT"])
    page.fill("#year","2027-2028")
    page.fill("#minutes","65")
    page.fill("#one","3")
    page.fill("#three","2")
    page.select_option("#quickTopic","13")
    page.select_option("#quickLevel","Khá")
    assert page.input_value("#focusTopic")=="13"
    assert page.input_value("#difficulty")=="Khá"
    page.fill("#code","042")
    page.click("#quickCreate")
    page.locator("#preview").wait_for()
    first=page.evaluate("exam")
    assert first["code"]=="001" and first["year"]=="2027-2028" and first["time"]=="65"
    assert [len(p) for p in first["parts"]]==[3,2]
    assert all(q["chuyenDe"]=="13" and q["mucDo"]=="Khá" for part in first["parts"] for q in part)
    assert first["config"]["quickDraw"] >= 0
    with page.expect_download() as download:
        page.click("#word")
    assert download.value.suggested_filename.endswith(".docx")
    page.click("nav button:nth-child(1)")
    assert page.input_value("#code")=="042"
    # Mô phỏng số gợi ý lùi về mã cũ, không sửa/xóa bản đã lưu.
    page.evaluate("pref('code',1)")
    page.click("#quickCreate")
    page.locator("#preview").wait_for()
    second=page.evaluate("exam")
    assert second["code"]=="002" and second["config"]["quickDraw"]!=first["config"]["quickDraw"]
    assert page.evaluate("async () => (await examStore.get(db,['2027-2028','1'])).parts")==first["parts"]
    page.click("nav button:nth-child(1)")
    page.fill("#one","999")
    page.click("#quickCreate")
    expect(page.locator("#quickError")).to_contain_text("Không đủ câu")
    assert page.input_value("#code")=="042"
    page.click("#app .language")
    assert "Not enough questions" in page.inner_text("#quickError")
    page.click("#app .language")
    page.fill("#one","3")
    page.select_option("#focusTopic","15")
    assert page.input_value("#quickTopic")=="15"
    page.click("#create")
    page.locator("#preview").wait_for()
    manual=page.evaluate("exam")
    assert manual["code"]=="042" and "quickDraw" not in manual["config"]
    page.click("#historyTab")
    page.fill("#historySearch","001")
    page.locator("#historyList article").wait_for()
    page.get_by_role("button",name="Hướng dẫn chấm",exact=True).last.click()
    page.locator("#preview").wait_for()
    assert page.evaluate("exam.parts")==first["parts"]
    assert not errors, errors
    page.close()
    print(f"{width}px: nhanh theo mức/chuyên đề, mã tự động, thiếu câu, VI/EN, Word, nhập tay và mở lại đạt.",flush=True)

if __name__=="__main__":
    server=ThreadingHTTPServer(("127.0.0.1",0),partial(Handler,directory=str(ROOT)))
    Thread(target=server.serve_forever,daemon=True).start()
    try:
        with sync_playwright() as pw:
            browser=pw.chromium.launch(executable_path=environ.get("M1_CHROMIUM"),args=["--no-sandbox"])
            for width in (390,1280):
                test(browser,width,f"http://127.0.0.1:{server.server_port}/tht-m1/")
    finally:
        server.shutdown()
