"""Chỉ chạy trên localhost với cấu hình thử từ bộ hồi quy M1."""

from functools import partial
from http.server import ThreadingHTTPServer
from os import environ
from threading import Thread
from xml.etree.ElementTree import fromstring
from zipfile import ZipFile

import fitz
from playwright.sync_api import sync_playwright
from test_m1_lo01 import enter
from test_m1_unit import Handler, ROOT, FIXTURE_PIN, submit_pin


def migration(browser, url):
    for scenario in ("normal", "edited", "deleted", "partial", "imported"):
        p = browser.new_page()
        p.goto(url)
        p.evaluate(
            """async scenario => {
          await openStore();
          let copy=structuredClone([...M1_BANK,...M1_LO01]);
          if(scenario==='edited')copy.find(q=>q.id==='V2-05-01').deBai='Câu đã sửa';
          if(scenario==='deleted')copy=copy.filter(q=>q.id!=='V2-05-01');
          if(scenario==='partial')copy=copy.filter(q=>q.id!=='M1-L01-07-002');
          if(scenario==='imported')copy=copy.map(q=>({...q,hinh:src(q.hinh)}));
          await storage(copy);
          if(scenario==='normal'){
            const parts=[[M1_LO01[0]],[M1_BANK.find(q=>q.id==='V2-05-01')]];
            await examStore.add(db,{parts,code:'913',year:'2025-2026',time:'60',
              key:['2025-2026','913'],createdAt:1,updatedAt:1,synced:false});
          }
          if(scenario!=='partial')await new Promise(ok=>{
            const tx=db.transaction('kho','readwrite');
            tx.objectStore('kho').put(true,'lo01-considered');
            tx.oncomplete=ok;
          });
        }""",
            scenario,
        )
        enter(p, url)
        sizes = dict(normal=1030, edited=1030, deleted=429, partial=1029, imported=430)
        assert p.evaluate("bank.length") == sizes[scenario], scenario
        if scenario == "normal":
            assert p.evaluate("ready(bank,{}).length") == 1000
            old = p.evaluate("async () => (await examStore.get(db,['2025-2026','913'])).parts")
            assert old[1][0] == p.evaluate("M1_BANK.find(q=>q.id==='V2-05-01')")
            p.click("#historyTab")
            p.locator(".history-item").filter(has_text="Mã đề 913").get_by_role(
                "button", name="Mở đề", exact=True
            ).click()
            p.locator("#tools").wait_for()
            assert p.evaluate("exam.parts") == old
            p.evaluate("""async () => {
              await save(bank.filter(q=>!['V2-05-01','M1-L02-14-001'].includes(q.id)));
            }""")
            p.goto(url)
            p.click('[data-go="compose"]')
            submit_pin(p, FIXTURE_PIN)
            p.locator("#tools").wait_for()
            assert p.evaluate(
                "bank.length===1028&&!bank.some(q=>['V2-05-01','M1-L02-14-001'].includes(q.id))"
            )
        if scenario == "edited":
            assert p.evaluate("bank.find(q=>q.id==='V2-05-01').deBai") == "Câu đã sửa"
            assert p.evaluate("ready(bank,{}).length") == 999
        if scenario == "deleted":
            assert p.evaluate("!bank.some(q=>q.id==='V2-05-01')")
        if scenario == "partial":
            assert p.evaluate("!bank.some(q=>q.id==='M1-L01-07-002')")
        if scenario == "imported":
            assert p.evaluate("ready(bank,{}).length") == 399
        p.close()
        print("Đạt kiểm tra kho", scenario, flush=True)


def revised_towers(browser, url):
    # Chọn hết nhóm Cơ bản của 06 để chắc chắn có cả hai câu tháp vừa thay.
    p = browser.new_page()
    enter(p, url)
    p.select_option("#quickTopic", "06")
    p.select_option("#quickLevel", "Cơ bản")
    p.fill("#one", "15")
    p.fill("#three", "10")
    p.click("#quickCreate")
    p.locator("#tools").wait_for()
    parts = p.evaluate("exam.parts")
    assert list(map(len, parts)) == [15, 10]
    checks = [("M1-L02-06-013", "4", "lớn hơn số bé"), ("M1-L02-06-016", "2", "vị trí khác nhau")]
    for part, (code, answer, phrase) in zip(parts, checks):
        q, = [row for row in part if row["id"] == code]
        assert q["phuongAn"].get(q["dapAn"], q["dapAn"]) == answer
        assert phrase in q["deBai"] and phrase in p.locator("#pages").inner_text()
    p.click("nav button:nth-child(3)")
    p.locator(".paper-solution").first.wait_for()
    body = p.locator("#pages").inner_text()
    for phrase in ("số còn thiếu phải nhỏ hơn 5", "Đỉnh lớn hơn mọi số khác"):
        assert phrase in body
    print("Đề nhanh 06 Cơ bản 15 + 10 chứa 06-013 và 06-016, đúng đề và hướng dẫn chấm.", flush=True)
    p.close()


def draw(browser, url, width, topics=("04", "06", "14"), prefix="M1-L02-"):
    p = browser.new_page(viewport={"width": width, "height": 960}, accept_downloads=True)
    errors = []
    p.on("pageerror", lambda e: errors.append(str(e)))
    enter(p, url)
    assert p.evaluate("bank.length===1030&&ready(bank,{}).length===1000&&M1_LO02.every(valid)")
    saved = []
    for topic in topics:
        p.select_option("#quickTopic", topic)
        p.fill("#one", "12")
        p.fill("#three", "8")
        p.click("#quickCreate")
        p.locator("#tools").wait_for()
        exam = p.evaluate("exam")
        parts = exam["parts"]
        assert list(map(len, parts)) == [12, 8]
        questions = sum(parts, [])
        assert all(q["chuyenDe"] == topic for q in questions)
        new = [q for q in questions if q["id"].startswith(prefix)]
        assert new
        saved.append((exam["code"], parts))
        if topic == topics[-1]:
            p.evaluate("window.print=()=>{window.didPrint=true}")
            p.click("#print")
            assert p.evaluate("window.didPrint")
            with fitz.open(stream=p.pdf(prefer_css_page_size=True), filetype="pdf") as printed:
                body = " ".join(" ".join(x.get_text() for x in printed).split())
                assert all(" ".join(q["deBai"].split())[:24] in body for q in new)
            p.click("nav button:nth-child(3)")
            p.locator(".paper-solution").first.wait_for()
            assert p.evaluate("""Array.from(document.querySelectorAll('.page .block')).every(b=>
                b.getBoundingClientRect().bottom<b.closest('.page').getBoundingClientRect().bottom)""")
            with p.expect_download() as word:
                p.click("#word")
            with ZipFile(word.value.path()) as z:
                body = "".join(fromstring(z.read("word/document.xml")).itertext())
                assert all(q["loiGiai"][:32] in body for q in new)
            p.click("#pdf")
            p.locator("#savePdf").wait_for(timeout=90000)
            with p.expect_download(timeout=90000) as pdf:
                p.click("#savePdf")
            with fitz.open(pdf.value.path()) as doc:
                assert len(doc) == p.locator(".page").count()
                assert all(page.get_images() for page in doc)
        p.click("nav button:nth-child(1)")
    # Lần vào sau, M1 mở thẳng bản xem đề gần nhất.
    p.goto(url)
    p.click('[data-go="compose"]')
    submit_pin(p, FIXTURE_PIN)
    p.locator("#tools").wait_for()
    assert p.evaluate("exam.parts") == saved[-1][1]
    for code, parts in saved:
        p.click("#historyTab")
        p.locator(".history-item").filter(has_text="Mã đề " + code).get_by_role(
            "button", name="Mở đề", exact=True
        ).click()
        p.locator("#tools").wait_for()
        assert p.evaluate("exam.parts") == parts
    assert not errors, errors
    p.close()
    print(width, "px, ba đề nhanh 12 + 8, in, Word, PDF, mở lại cả ba đề đạt", flush=True)


if __name__ == "__main__":
    with ThreadingHTTPServer(("127.0.0.1", 0), partial(Handler, directory=str(ROOT))) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        url = f"http://127.0.0.1:{server.server_port}/tht-m1/"
        try:
            with sync_playwright() as pw:
                browser = pw.chromium.launch(
                    executable_path=environ.get("M1_CHROMIUM"), args=["--no-sandbox"]
                )
                revised_towers(browser, url)
                migration(browser, url)
                for width in (390, 1280):
                    draw(browser, url, width)
        finally:
            server.shutdown()
