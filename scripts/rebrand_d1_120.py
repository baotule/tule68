"""Update the visible D1 120-minute PDF headings and repack student PDFs.

Usage (repository root): python scripts/rebrand_d1_120.py
Requires PyMuPDF, fonttools, and Liberation Serif fonts. Does not change Scratch,
illustrations, exam contents, or teacher packages. The standalone PDF and its
copy in the student ZIP must be identical before and after the update.
"""
from argparse import ArgumentParser
from collections import Counter
from io import BytesIO
from pathlib import Path
import re
import unicodedata
from zipfile import ZipFile

import fitz
from fontTools import subset

OLD_TOP = "KHO LUYỆN ĐỘI TUYỂN D1 · THI THỬ 120 PHÚT"
OLD_TITLE = "ĐỀ THI THỬ TIN HỌC TRẺ BẢNG D1 – ĐỘI 2 HỌC SINH (120 PHÚT)"
OLD_FOOT = "Trường Tiểu học Huỳnh Ngọc Huệ · Kho D1 Thi thử 120 phút (Đội 2 em)"
NEW_TOP = "HỘI THI TIN HỌC TRẺ CẤP TRƯỜNG"
NEW_TITLE = "ĐỀ THI TIN HỌC TRẺ BẢNG D1 – KHỐI TIỂU HỌC"
NEW_FOOT = "Trường Tiểu học Huỳnh Ngọc Huệ · Hội thi Tin học trẻ Bảng D1 · 120 phút"
OLD_DAY = "Ngày thi thử:"
NEW_DAY = "Ngày thi:"
TIME = " · Thời gian làm bài: 120 phút"


def clean(s):
    return " ".join(unicodedata.normalize("NFC", s).split())


def count_words(s):
    return Counter(clean(s).split())


def font_subset(path, chars):
    font = subset.load_font(path, subset.Options())
    s = subset.Subsetter(options=subset.Options())
    s.populate(text=chars)
    s.subset(font)
    output = BytesIO()
    subset.save_font(font, output, s.options)
    return output.getvalue()


def fonts_from(fontdir):
    paths = [fontdir / f"LiberationSerif-{face}.ttf" for face in ("Regular", "Bold")]
    regular = NEW_FOOT + TIME + NEW_DAY + "Tên đội / Phòng thi: |.0123456789"
    bold = NEW_TOP + NEW_TITLE
    return {
        "D1HeadingRegular": fitz.Font(fontbuffer=font_subset(paths[0], regular)),
        "D1HeadingBold": fitz.Font(fontbuffer=font_subset(paths[1], bold)),
    }


def plan_for(page):
    plans = []
    for block in page.get_text("dict", flags=fitz.TEXTFLAGS_TEXT)["blocks"]:
        for line in block.get("lines", []):
            for span in line["spans"]:
                original = clean(span["text"])
                if original == OLD_TOP:
                    plans.append((span, NEW_TOP, "bold-center", "top"))
                elif original == OLD_TITLE:
                    plans.append((span, NEW_TITLE, "bold-center", "title"))
                elif original == OLD_FOOT:
                    plans.append((span, NEW_FOOT, "regular-left", "foot"))
                elif original.startswith("Tên đội / Phòng thi:") and OLD_DAY in original:
                    plans.append((span, original.replace(OLD_DAY, NEW_DAY) + TIME, "regular-left", "day"))
    return plans


def update_pdf(content, fonts):
    doc = fitz.open(stream=content, filetype="pdf")
    if not 2 <= len(doc) <= 4:
        raise ValueError(f"Unexpected page count {len(doc)}")
    before = [count_words(p.get_text()) for p in doc]
    targets = Counter()
    for page in doc:
        plans = plan_for(page)
        if not plans:
            continue
        for span, text, mode, label in plans:
            # The old line must be a standalone span, not part of adjacent text.
            box = fitz.Rect(span["bbox"])
            page.add_redact_annot(box, fill=False, cross_out=False)
            targets[label] += 1
            before[page.number].subtract(count_words(span["text"]))
            before[page.number].update(count_words(text))
        page.apply_redactions(images=0, graphics=0, text=0)
        for span, text, mode, label in plans:
            bbox = fitz.Rect(span["bbox"])
            name = "D1HeadingBold" if mode.startswith("bold") else "D1HeadingRegular"
            font = fonts[name]
            if any(not font.has_glyph(ord(c), fallback=False) for c in text):
                raise ValueError(f"Missing font glyph in {text}")
            size = span["size"]
            width = font.text_length(text, fontsize=size)
            if mode.endswith("center"):
                x = (bbox.x0 + bbox.x1 - width) / 2
            else:
                x = bbox.x0
            if x < 24 or x + width > page.rect.width-36 or (label == "foot" and x + width > 455):
                raise ValueError(f"Replacement too wide: {text}")
            rgb = tuple(((span["color"] >> shift) & 255) / 255 for shift in (16, 8, 0))
            page.insert_font(fontname=name, fontbuffer=font.buffer)
            page.insert_text((x, span["origin"][1]), text, fontname=name, fontsize=size, color=rgb)
    if targets != {"top": 1, "title": 1, "day": 1, "foot": 1}:
        raise ValueError(f"Header/foot text did not match exactly: {dict(targets)}")
    data = doc.tobytes(garbage=3, deflate=True)
    new = fitz.open(stream=data, filetype="pdf")
    if [(p.rect.width,p.rect.height) for p in doc] != [(p.rect.width,p.rect.height) for p in new]:
        raise ValueError("Page sizes changed")
    for i,page in enumerate(new):
        actual = count_words(page.get_text())
        if actual != +before[i] or any(n<0 for n in before[i].values()):
            raise ValueError(f"Unexpected text change, page {i+1}: added {actual-before[i]}, lost {before[i]-actual}")
    return data


def repack_zip(content, code, original_pdf, new_pdf):
    name = f"{code}_DeThi.pdf"
    out = BytesIO()
    with ZipFile(BytesIO(content)) as orig, ZipFile(out,"w") as updated:
        if orig.namelist().count(name) != 1 or orig.read(name) != original_pdf:
            raise ValueError("Student ZIP must contain the canonical PDF")
        updated.comment = orig.comment
        for info in orig.infolist():
            blob = new_pdf if info.filename == name else orig.read(info)
            updated.writestr(info, blob)
    result = out.getvalue()
    with ZipFile(BytesIO(content)) as orig, ZipFile(BytesIO(result)) as updated:
        if orig.namelist() != updated.namelist() or updated.read(name) != new_pdf:
            raise ValueError("Student ZIP not equivalent")
        for item in orig.namelist():
            if item != name and orig.read(item) != updated.read(item):
                raise ValueError(f"Student asset changed: {item}")
    return result


def main():
    p=ArgumentParser()
    p.add_argument("--bank",type=Path,default=Path("tht-d1-120"))
    p.add_argument("--fonts",type=Path,default=Path("/usr/share/fonts/truetype/liberation"))
    p.add_argument("--count",type=int,default=500)
    args=p.parse_args()
    if not (args.fonts/"LiberationSerif-Regular.ttf").exists():
        args.fonts = Path("/usr/share/fonts/truetype/liberation2")
    fonts=fonts_from(args.fonts)
    files=sorted((args.bank/"pdf").glob("D1-120-*.pdf"))
    if len(files)!=args.count:
        raise ValueError(f"Expected {args.count} PDFs, found {len(files)}")
    for path in files:
        code=path.stem
        if not re.fullmatch(r"D1-120-[EMH]\d{3}",code):
            raise ValueError(code)
        try:
            package=args.bank/"goi-hoc-sinh"/f"{code}_HocSinh.zip"
            old=path.read_bytes()
            branded=update_pdf(old,fonts)
            zipped=repack_zip(package.read_bytes(),code,old,branded)
            path.write_bytes(branded)
            package.write_bytes(zipped)
        except Exception as e:
            raise RuntimeError(f"{code}: {e}") from e
    print(f"Verified {len(files)} PDFs and {len(files)} student ZIPs. Other text and ZIP members unchanged.")


if __name__=="__main__":
    main()
