"""Kiểm đợt cuối trên localhost, chỉ dùng cấu hình thử có sẵn."""
from functools import partial
from http.server import ThreadingHTTPServer
from os import environ
from threading import Thread

from playwright.sync_api import sync_playwright
from test_m1_lo01 import enter
from test_m1_lo02 import draw
from test_m1_unit import Handler, ROOT, FIXTURE_PIN, submit_pin

def migrate(browser, url):
    for variant in ("standard", "edited", "imported"):
        p=browser.new_page()
        p.goto(url)
        expected=p.evaluate("""async variant=>{
          await openStore();
          let previous=M1_PACKAGED_BANK.filter(q=>!q.id.startsWith('M1-L03-')).map(q=>structuredClone(q));
          if(variant==='edited'){
            previous.find(q=>q.id==='M1-L02-11-001').loiGiai='Lời giải riêng';
            previous=previous.filter(q=>q.id!=='M1-L02-11-002');
          }
          if(variant==='imported')previous=previous.map(q=>({...q,hinh:src(q.hinh)}));
          await storage(previous);
          await new Promise(ok=>{
            const tx=db.transaction('kho','readwrite');const store=tx.objectStore('kho');
            store.put(true,'lo01-considered');store.put(true,'lo02-considered');
            tx.oncomplete=ok;
          });
          const parts=[[M1_LO02[0]],[M1_LO01.find(q=>q.phan==='III')]];
          await examStore.add(db,{key:['2026-2027','760'],year:'2026-2027',code:'760',
            createdAt:1,updatedAt:1,time:'60',parts,synced:false});
          return parts;
        }""",variant)
        enter(p,url)
        assert p.evaluate('bank.length')=={'standard':1030,'edited':1029,'imported':730}[variant]
        assert p.evaluate("async () => (await examStore.get(db,['2026-2027','760'])).parts")==expected
        if variant=='edited':
            assert p.evaluate("!bank.some(q=>q.id==='M1-L02-11-002')")
            assert p.evaluate("bank.find(q=>q.id==='M1-L02-11-001').loiGiai")== 'Lời giải riêng'
        if variant=='standard':
            p.evaluate("async () => await save(bank.filter(q=>q.id!==M1_LO03[0].id))")
            enter(p,url)
            assert p.evaluate("bank.length===1029&&!bank.some(q=>q.id===M1_LO03[0].id)")
        p.close()
    print("Nâng cấp từ 700: kho chuẩn, bản đã sửa/xóa, kho đã nhập, lịch sử cũ đạt.",flush=True)

def manual(browser,url):
    p=browser.new_page()
    enter(p,url)
    p.select_option('#focusTopic','12')
    p.fill('#code','903')
    p.fill('#one','12')
    p.fill('#three','8')
    p.click('#create')
    p.locator('#tools').wait_for()
    assert p.evaluate("exam.code==='903'&&exam.parts[0].length===12&&exam.parts[1].length===8")
    assert p.evaluate("exam.parts.flat().some(q=>q.id.startsWith('M1-L03-'))")
    p.close()
    print("Nhập mã tay, tạo đề 903 từ kho lô 03 đạt.",flush=True)

if __name__=='__main__':
    with ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=str(ROOT))) as server:
        Thread(target=server.serve_forever,daemon=True).start()
        url=f'http://127.0.0.1:{server.server_port}/tht-m1/'
        try:
            with sync_playwright() as pw:
                browser=pw.chromium.launch(executable_path=environ.get('M1_CHROMIUM'),args=['--no-sandbox'])
                migrate(browser,url)
                manual(browser,url)
                for width in (390,1280):
                    draw(browser,url,width,topics=('03','12','15'),prefix='M1-L03-')
        finally:server.shutdown()
