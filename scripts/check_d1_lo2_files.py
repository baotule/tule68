"""Check static student packages. Requires PyMuPDF."""

import fitz, zipfile, json, io
from collections import Counter
from pathlib import Path
from xml.etree import ElementTree as ET

bank = Path(__file__).resolve().parents[1] / "tht-d1-120"
pages = Counter()
for path in (bank / "data").glob("exams_lo2_dot3_*.json"):
    for exam in json.loads(path.read_text()):
        code = exam["code"]
        raw = (bank / "pdf" / f"{code}.pdf").read_bytes()
        pdf = fitz.open(stream=raw, filetype="pdf")
        pages[len(pdf)] += 1
        assert 2 <= len(pdf) <= 4 and sum(len(p.get_images()) for p in pdf) == 3, code
        for page in pdf:
            assert abs(page.rect.width - 595) < 1 and abs(page.rect.height - 842) < 1
            blocks = page.get_text("blocks")
            assert len(blocks) > 1
            for x, y, r, b, *_ in blocks:
                assert (
                    x >= 0 and y >= 0 and r <= page.rect.width and b <= page.rect.height
                ), code
        with zipfile.ZipFile(bank / "goi-hoc-sinh" / f"{code}_HocSinh.zip") as z:
            assert z.read(code + "_DeThi.pdf") == raw
            assert [f for f in z.namelist() if f.endswith(".sb3")] == [
                code + "_KhoiDau.sb3"
            ]
            assert [f for f in z.namelist() if f.endswith(".docx")] == [
                code + "_DeThi.docx"
            ]
            with zipfile.ZipFile(io.BytesIO(z.read(code + "_DeThi.docx"))) as w:
                doc = "".join(ET.fromstring(w.read("word/document.xml")).itertext())
                assert len([f for f in w.namelist() if f.endswith(".png")]) == 3
                text = " ".join(" ".join(p.get_text() for p in pdf).split())
                for line in [exam["title"], *exam["required"]]:
                    assert line in doc and line in text, (code, line)
                assert " ".join(exam["params"]["okKeys"]) not in text, code
assert sum(pages.values()) == 250
print(pages)
