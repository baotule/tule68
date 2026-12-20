import sys, time; sys.path.insert(0, "scripts")
import _cdp
c = _cdp.Chrome()
try:
    c.open_app(); c.unlock_and_compose(4)
    for w in (390, 600, 700, 744, 768, 820, 1024, 1440):
        c.size(w, 900); time.sleep(0.6)
        res = {}
        for tab in ("compose", "view", "answer", "bank", "settings"):
            c.ev("document.querySelector('.tab-btn[data-tab=%s]').click()" % tab); time.sleep(0.4)
            res[tab] = c.ev("[document.documentElement.scrollWidth, document.documentElement.clientWidth, document.querySelector('.topbar').scrollWidth, document.querySelector('.topbar').clientWidth]")
        bad = {k: v for k, v in res.items() if v[0] > v[1] or v[2] > v[3]}
        print(w, "OK" if not bad else "TRAN %s" % bad)
finally:
    c.close()
