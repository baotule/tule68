"""In cả hai phiếu ở hai giao diện, kiểm tra PDF và lưu ảnh đối chiếu."""
from pathlib import Path
from urllib.parse import urlsplit, unquote
import shutil, os, tempfile, subprocess, zipfile, json, sys
import fitz
import numpy as np
from playwright.sync_api import sync_playwright

groups=list(map(int,os.getenv('PRINT_GROUPS','0,1,2,3,4,5,6,7,8,9').split(',')))
dot_pages={}
def route(page):
    base=Path('..').resolve()
    def local(req):
        name=(base/unquote(urlsplit(req.request.url).path).lstrip('/')).resolve()
        if name.is_relative_to(base) and name.is_file():
            req.fulfill(path=name)
        else:
            req.abort()
    page.route('http://localhost/**',local)

def review(page,i):
    page.emulate_media(media='screen')
    page.evaluate("""i=>{
        const board=document.createElement('div');
        board.id='board';
        board.style='padding:14px;width:952px;background:#fff;color:#182b49;display:grid;grid-template-columns:150px repeat(3,1fr);gap:9px;align-items:center;font-weight:bold';
        board.innerHTML='<div>Nhóm '+(i+1)+'</div><div>01 · Cảnh mẫu</div><div>02 · Đang chạy</div><div>03 · Kết quả</div>'+
          catalog.filter(p=>p.index===i).map(p=>'<div>'+p.id+'<br>'+p.title+'</div>'+[0,1,2].map(n=>picture(p,n)).join('')).join('');
        document.body.prepend(board);
    }""",i)
    page.locator('#board').screenshot(path=f'review/nhom-{i+1:02d}.jpg',quality=90)
    page.locator('#board').evaluate('board=>board.remove()')
    page.emulate_media(media='print')

def chromium(out):
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
        page=browser.new_page(viewport={'width':1100,'height':970})
        errors=[]
        page.on('pageerror',lambda e:errors.append(e))
        route(page)
        page.goto('http://localhost/kho-scratch/index.html')
        assert page.locator('.card').count()==24
        assert page.locator('html').get_attribute('data-theme-pref')=='auto'
        page.locator('#more').click()
        assert page.locator('.card').count()==48
        samples = sorted(page.evaluate('Array.from(upgraded)'))
        first = [f'S{i:03}' for i in range(1, 452, 50)]
        original = page.evaluate('Object.keys(roundOne)')
        dot = sorted(page.evaluate('catalog.filter(p=>p.batch===2).map(p=>p.id)'))
        expected_dot=int(os.getenv('EXPECTED_DOT_COUNT','100'))
        extra = page.evaluate('Object.fromEntries([...new Set(catalog.filter(p=>p.batch>2).map(p=>p.batch))].sort().map(b=>[b,catalog.filter(p=>p.batch===b).map(p=>p.id).sort()]))')
        expected_ids=json.loads(Path('tests/expected-expansions.json').read_text())
        assert extra==expected_ids,(extra,expected_ids)
        expected_extra=json.loads(os.getenv('EXPECTED_EXTRA_COUNTS',json.dumps({b:len(v) for b,v in expected_ids.items()})))
        assert {b:len(v) for b,v in extra.items()}==expected_extra,(extra,expected_extra)
        expanded=sum(extra.values(),[])
        expected_total=100+expected_dot+len(expanded)
        assert len(samples) == 10 and len(original) == 80 and len(dot) == expected_dot and not set(first).intersection(original)
        assert page.evaluate('doneCount') == expected_total
        for scope, label, ids in [
            ('sample', 'Mẫu đã nâng cấp · 10', samples),
            ('round', 'Đợt 1 và 1b · 90', sorted(original + first)),
            ('legacy', 'Bài cũ · 0', []),
            ('dot2', f'Đợt 2 · {expected_dot}', dot),
            *(('dot'+b, f'Đợt {b} · {len(ids)}', ids) for b,ids in extra.items()),
            ('all', f'Tất cả · {expected_total}/{expected_total} đã hoàn thiện', sorted(original + samples + first + dot + expanded)),
        ]:
            button = page.locator(f'[data-scope="{scope}"]')
            assert button.inner_text() == label
            button.click()
            assert page.locator('#total').inner_text() == f'{len(ids)} dự án'
            for _ in range(24, len(ids), 24):
                page.locator('#more').click()
            assert page.locator('#more').is_hidden()
            assert page.locator('.card .code').all_text_contents() == ids
            assert page.locator('.packs').is_visible() == bool(ids)
            assert page.locator('#packRange option').count() == (len(ids) + 24) // 25
            if scope == 'legacy':
                assert page.locator('#reset').is_visible()
            if scope.startswith('dot') and scope != 'dot2':
                # Verify newly generated batch scope really downloads its SB3s,
                # not just a catalog badge. Test all three package variants.
                for mode in range(3):
                    page.select_option('#kind',index=mode)
                    with page.expect_download(timeout=60000) as item:
                        page.locator('#bundle').click()
                    with zipfile.ZipFile(item.value.path()) as z:
                        assert sorted(n.split('-')[0] for n in z.namelist())==ids[:25]
                        assert all(f'-{mode+1}-' in n for n in z.namelist())
            if scope in ('round', 'all'):
                cards = page.locator('.card .small').all_text_contents()
                assert [i for i, text in zip(ids, cards) if text.endswith(' · Đợt 1b')] == first
                assert not any('chưa hoàn thiện' in text for text in cards)
        for code in first:
            page.locator('#query').fill(code)
            page.locator('.card').click()
            page.wait_for_selector('[data-download]')
            assert page.locator('#detail .heading .small').inner_text().startswith('Đợt 1b · ')
            page.locator('#detail a[href="#"]').click()
            page.wait_for_selector('#home')
        page.locator('#reset').click()
        assert page.locator('.card').count() == 24
        for mode in range(3):
            page.select_option('#kind',index=mode)
            with page.expect_download(timeout=60000) as item:
                page.locator('#bundle').click()
            with zipfile.ZipFile(item.value.path()) as z:
                assert len(z.namelist())==25 and all(f'-{mode+1}-' in n for n in z.namelist())
        page.locator('#query').fill('S059')
        assert page.locator('.card').count()==1
        page.locator('.card').click()
        page.wait_for_selector('[data-download]',timeout=5000)
        for i in range(3):
            with page.expect_download() as item:
                page.locator(f'[data-download="{i}"]').click()
            assert item.value.suggested_filename.startswith('S059-'+str(i+1)+'-')
        page.locator('nav button').nth(1).click()
        assert page.locator('#panel article').count()==9
        page.set_viewport_size({'width':390,'height':844})
        for tab in range(5):
            page.locator('nav button').nth(tab).click()
            assert page.evaluate('document.documentElement.scrollWidth')<=390
        page.set_viewport_size({'width':1100,'height':970})
        page.add_script_tag(content=Path('tests/sheets.js').read_text())
        page.emulate_media(media='print')
        for theme in ('light','dark'):
            for i in groups:
                ids=page.evaluate('([g,t])=>sheets(g,t)',[i,theme])
                assert len(ids)==10
                page.pdf(path=out/f'chromium-{theme}-{i}.pdf',format='A4',prefer_css_page_size=True,print_background=True)
                if theme=='light' and os.environ.get('RECORD'):review(page,i)
                for batch in [2,*map(int,extra)]:
                    ids=page.evaluate('([g,t,b])=>sheets(g,t,b)',[i,theme,batch])
                    if ids:
                        dot_pages[(batch,theme,i)]=ids
                        page.pdf(path=out/f'chromium-dot{batch}-{theme}-{i}.pdf',format='A4',prefer_css_page_size=True,print_background=True)
        assert not errors,errors
        browser.close()

def verify(out,engine):
    for theme in ('light','dark'):
        for i in groups:
            file=out/f'{engine}-{theme}-{i}.pdf'
            with fitz.open(file) as doc:
                assert len(doc)==20,(file,len(doc))
                for j,page in enumerate(doc):
                    code=f'S{50*i+j//2+1:03d}'
                    assert abs(page.rect.width-595)<2 and abs(page.rect.height-842)<2
                    text=page.get_text()
                    assert code in text,(file,code,text[:90])
                    assert ('Gợi ý thử thách' if j%2 else 'Em tự chấm') in text,(file,code,text[-120:])
                    for x,y,r,b,*_ in page.get_text('words'):
                        assert x>8 and r<587 and y>8 and b<834,(file,code,x,y,r,b)
                    pix=page.get_pixmap(colorspace=fitz.csGRAY)
                    pixels=np.frombuffer(pix.samples,dtype=np.uint8).reshape(pix.height,pix.width)
                    assert (pixels<60).mean()<.12,(file,code)
                    if j%2==0:
                        assert not np.any(np.convolve((pixels[340:,40:-40]<80).mean(axis=1),np.ones(8),'valid')>5),(file,code)
    print(engine,'·',len(groups)*40,'trang A4 đạt')

def verify_dot(out):
    if not dot_pages:return
    pages=0
    for (batch,theme,i),ids in dot_pages.items():
        file=out/f'chromium-dot{batch}-{theme}-{i}.pdf'
        with fitz.open(file) as doc:
            assert len(doc)==len(ids)*2,(file,len(doc),ids)
            for j,page in enumerate(doc):
                code=ids[j//2]
                assert abs(page.rect.width-595)<2 and abs(page.rect.height-842)<2
                text=page.get_text()
                assert code in text,(file,code,text[:90])
                assert ('Gợi ý thử thách' if j%2 else 'Em tự chấm') in text,(file,code,text[-120:])
                assert 'undefined' not in text,(file,code,'Gợi ý chưa hoàn chỉnh')
                for x,y,r,b,*_ in page.get_text('words'):
                    assert x>8 and r<587 and y>8 and b<834,(file,code,x,y,r,b)
                pix=page.get_pixmap(colorspace=fitz.csGRAY)
                pixels=np.frombuffer(pix.samples,dtype=np.uint8).reshape(pix.height,pix.width)
                assert (pixels<60).mean()<.12,(file,code)
                if j%2==0:
                    assert not np.any(np.convolve((pixels[340:,40:-40]<80).mean(axis=1),np.ones(8),'valid')>5),(file,code)
                pages+=1
    print('chromium các đợt mở rộng ·',pages,'trang A4 đạt')
if __name__=='__main__':
    with tempfile.TemporaryDirectory() as tmp:
        out=Path(os.getenv('PDF_DIR',tmp))
        if 'check' not in sys.argv:
            if 'chromium' not in sys.argv:
                subprocess.run([os.getenv('GTK_PYTHON','/usr/bin/python3'),'tests/webkit.py',str(out)],check=True,timeout=420)
            if 'webkit' not in sys.argv:chromium(out)
        for engine in ('chromium','webkit'):
            if len(sys.argv)==1 or engine in sys.argv:verify(out,engine)
        if 'webkit' not in sys.argv or 'chromium' in sys.argv:verify_dot(out)
