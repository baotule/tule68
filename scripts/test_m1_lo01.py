"""Hồi quy trình duyệt M1 lô 01. Chỉ localhost, dùng PIN thử."""
from functools import partial
from http.server import ThreadingHTTPServer
from os import environ
from shutil import copyfile
import re
from threading import Thread
from zipfile import ZipFile

import fitz
from playwright.sync_api import sync_playwright
from test_m1_unit import Handler, ROOT, FIXTURE_PIN, submit_pin

CUSTOM_ID='M1-LO01-FIXTURE-OWN'

def enter(p, url):
    p.goto(url)
    p.click('[data-go="compose"]')
    submit_pin(p,FIXTURE_PIN)
    p.locator('#compose').wait_for()

def seed(p,url,standard):
    p.goto(url)
    p.evaluate("""async (standard) => {
       await openStore();
       const rows=standard?M1_BANK.map(q=>({...q})): [{...M1_BANK[0],id:'M1-LO01-FIXTURE-OWN'}];
       rows[0].loiGiai='Đã sửa riêng trên trình duyệt.';
       await storage(rows);
    }""",standard)

def check_legacy(browser,url):
    p=browser.new_page()
    seed(p,url,True);enter(p,url)
    assert p.evaluate('bank.length')==1030
    assert p.evaluate('bank[0].loiGiai')=='Đã sửa riêng trên trình duyệt.'
    # A later deliberate local deletion is respected on another load.
    p.evaluate("""async () => {await storage(bank.filter(q=>q.id!=='M1-L01-13-001'))}""")
    enter(p,url)
    assert p.evaluate("(!bank.some(q=>q.id==='M1-L01-13-001'))&&bank.length===1029")
    p.close()
    p=browser.new_page()
    seed(p,url,False);enter(p,url)
    assert p.evaluate(f"bank.length===1&&bank[0].id==='{CUSTOM_ID}'&&bank[0].loiGiai==='Đã sửa riêng trên trình duyệt.'")
    p.close()

def check_site(w,browser,url):
    p=browser.new_page(viewport={'width':w,'height':940},accept_downloads=True)
    errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
    p.goto(url)
    assert p.locator('#stBank').inner_text()=='1030' and p.locator('#stReady').inner_text()=='1000'
    enter(p,url)
    p.click('nav button:nth-child(4)')
    for ch in ['07','13','15']:
        p.select_option('#topic',ch)
        for level in ['Cơ bản','Khá','Nâng cao']:
            p.select_option('#level',level)
            p.fill('#search',f'M1-L01-{ch}')
            p.locator('#results article').first.wait_for()
            assert p.locator('#results article').count()>=10
    p.select_option('#level','Nâng cao')
    p.select_option('#topic','13')
    p.fill('#search','M1-L01-13-022')
    p.locator('#results img').first.wait_for()
    assert p.locator('#results .paper-solution').inner_text().count('\n')>=1
    p.click('nav button:nth-child(1)')
    p.select_option('#focusTopic','13')
    p.fill('#one','12');p.fill('#three','8')
    p.fill('#code','901')
    p.click('#create')
    p.locator('#tools').wait_for()
    selected=p.evaluate("exam.parts.map(part=>part.map(q=>q.id))")
    assert list(map(len,selected))==[12,8]
    assert any(x.startswith('M1-L01-13-') for part in selected for x in part),selected
    assert p.locator('.page img.art').count()>0
    p.click('nav button:nth-child(3)')
    p.locator('#tools').wait_for()
    assert 'ĐÁP ÁN NHANH' in p.locator('#pages').inner_text()
    assert 'LỜI GIẢI' in p.locator('#pages').inner_text()
    details=p.evaluate("exam.parts.flat().filter(q=>q.id.startsWith('M1-L01-')).map(q=>q.loiGiai)")
    markers=[re.split(r'[.\n]',d)[0][:35] for d in details]
    assert any(mark in p.locator('#pages').inner_text() for mark in markers)
    assert p.evaluate("Array.from(document.querySelectorAll('.page .block')).every(b=>{const a=b.getBoundingClientRect(),p=b.closest('.page').getBoundingClientRect();return a.bottom<p.bottom})")
    with p.expect_download() as word:
        p.click('#word')
    with ZipFile(word.value.path()) as z:
        from xml.etree.ElementTree import fromstring
        txt=''.join(fromstring(z.read('word/document.xml')).itertext())
        assert all(mark in txt for mark in markers)
    p.click('#pdf');p.locator('#savePdf').wait_for(timeout=50000)
    with p.expect_download(timeout=50000) as pdf:p.click('#savePdf')
    with fitz.open(pdf.value.path()) as doc:
        assert len(doc)==p.locator('.page').count()
        assert all(page.get_images() for page in doc)
    if w==390 and environ.get('M1_SAMPLE_PDF'):
        copyfile(pdf.value.path(),environ['M1_SAMPLE_PDF'])
    p.click('#historyTab')
    p.locator('.history-item').filter(has_text='Mã đề 901').get_by_role('button',name='Mở đề',exact=True).click()
    p.locator('#tools').wait_for()
    assert p.evaluate("exam.parts.map(part=>part.map(q=>q.id))")==selected
    assert not errs,errs
    print(f'{w}px: 3 nhóm/3 mức, đề 12+8, Word/PDF có lời giải, lịch sử đúng mã',flush=True)
    p.close()

if __name__=='__main__':
    server=ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=str(ROOT)))
    Thread(target=server.serve_forever,daemon=True).start()
    url=f'http://127.0.0.1:{server.server_port}/tht-m1/'
    try:
        with sync_playwright() as pw:
            b=pw.chromium.launch(executable_path=environ.get('M1_CHROMIUM'),args=['--no-sandbox'])
            check_legacy(b,url);print('Giữ kho riêng; kho gốc cũ thêm đúng một lần, không ghi đè.',flush=True)
            for w in (390,1280):check_site(w,b,url)
    finally:server.shutdown()
