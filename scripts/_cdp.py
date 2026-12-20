"""Trợ giúp kiểm thử Chrome qua CDP (chỉ thư viện chuẩn). Dùng cho kiểm tra giao diện/PDF."""
import base64, json, os, socket, struct, subprocess, time, urllib.request, tempfile

CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
INDEX = "file://" + os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "tht-a", "index.html")
PIN = os.environ.get("THT_PIN", "")


class WS:
    def __init__(self, url):
        host, rest = url[5:].split("/", 1)
        h, p = host.split(":")
        self.s = socket.create_connection((h, int(p)))
        key = base64.b64encode(os.urandom(16)).decode()
        self.s.sendall((f"GET /{rest} HTTP/1.1\r\nHost: {host}\r\nUpgrade: websocket\r\nConnection: Upgrade\r\n"
                        f"Sec-WebSocket-Key: {key}\r\nSec-WebSocket-Version: 13\r\n\r\n").encode())
        buf = b""
        while b"\r\n\r\n" not in buf:
            buf += self.s.recv(1)
        self.n = 0

    def send(self, obj):
        d = json.dumps(obj).encode()
        hdr = bytearray([0x81])
        L = len(d)
        if L < 126: hdr.append(0x80 | L)
        elif L < 65536: hdr += bytes([0x80 | 126]) + struct.pack(">H", L)
        else: hdr += bytes([0x80 | 127]) + struct.pack(">Q", L)
        mask = os.urandom(4)
        self.s.sendall(bytes(hdr) + mask + bytes(b ^ mask[i % 4] for i, b in enumerate(d)))

    def _rn(self, n):
        b = b""
        while len(b) < n:
            c = self.s.recv(n - len(b))
            if not c: raise EOFError
            b += c
        return b

    def recv(self):
        data = b""
        while True:
            b1, b2 = self._rn(2)
            L = b2 & 0x7F
            if L == 126: L = struct.unpack(">H", self._rn(2))[0]
            elif L == 127: L = struct.unpack(">Q", self._rn(8))[0]
            data += self._rn(L)
            if b1 & 0x80: break
        return json.loads(data.decode())

    def call(self, method, **params):
        self.n += 1
        i = self.n
        self.send({"id": i, "method": method, "params": params})
        while True:
            m = self.recv()
            if m.get("id") == i:
                if "error" in m: raise RuntimeError(m["error"])
                return m["result"]


class Chrome:
    def __init__(self, width=1280, height=900, port=9333):
        self.dir = tempfile.mkdtemp()
        self.proc = subprocess.Popen([CHROME, "--headless=new", f"--remote-debugging-port={port}", f"--user-data-dir={self.dir}",
                                      "--no-first-run", "--allow-file-access-from-files", f"--window-size={width},{height}", "about:blank"],
                                     stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        for _ in range(60):
            try:
                tabs = json.load(urllib.request.urlopen(f"http://127.0.0.1:{port}/json"))
                t = [x for x in tabs if x["type"] == "page"][0]
                break
            except Exception:
                time.sleep(0.5)
        self.ws = WS(t["webSocketDebuggerUrl"])
        self.ws.call("Page.enable")

    def ev(self, js):
        r = self.ws.call("Runtime.evaluate", expression=js, returnByValue=True, awaitPromise=True)
        if "exceptionDetails" in r: raise RuntimeError(r["exceptionDetails"])
        return r["result"].get("value")

    def size(self, w, h):
        self.ws.call("Emulation.setDeviceMetricsOverride", width=w, height=h, deviceScaleFactor=1, mobile=False)

    def open_app(self):
        self.ws.call("Page.navigate", url=INDEX)
        time.sleep(3)

    def unlock_and_compose(self, count=3):
        """Mở khóa bằng PIN qua giao diện thật, rồi soạn đề."""
        self.ev("(function(){var b=document.querySelector('#btnStartApp');if(b)b.click();})()")
        time.sleep(1)
        self.ev("(function(){var i=document.getElementById('pinInput');i.value=%s;document.getElementById('pinForm').dispatchEvent(new Event('submit',{cancelable:true,bubbles:true}));})()" % json.dumps(PIN))
        time.sleep(2)
        self.ev("document.getElementById('cfgCount').value='%d';document.getElementById('cfgCount').dispatchEvent(new Event('change'))" % count)
        self.ev("document.getElementById('btnGenerateExam').click()")
        time.sleep(2)

    def pdf(self, path, view_pane="pane-view"):
        self.ev("document.querySelector('[data-tab=view]').click()")
        time.sleep(1)
        self.ev("document.querySelectorAll('.tab-pane').forEach(function(p){p.classList.toggle('print-target',p.id==='%s')})" % view_pane)
        r = self.ws.call("Page.printToPDF", preferCSSPageSize=True, printBackground=True)
        open(path, "wb").write(base64.b64decode(r["data"]))

    def close(self):
        self.proc.terminate()


def capture_docx(c, act="dl-exam-docx", path="/tmp/exam.docx"):
    """Bắt blob .docx khi bấm nút tải Word."""
    c.ev("""window.__blob=null;var o=URL.createObjectURL;URL.createObjectURL=function(b){window.__blob=b;return o.call(URL,b)};""")
    c.ev("document.querySelector('[data-act=%s]').click()" % act)
    import time; time.sleep(1.5)
    b64 = c.ev("""new Promise(function(r){var f=new FileReader();f.onload=function(){r(f.result.split(',')[1])};f.readAsDataURL(window.__blob)})""")
    import base64
    open(path, "wb").write(base64.b64decode(b64))
