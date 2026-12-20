"""Screen each new exercise against the 1,750 previously released descriptions.
Requires scikit-learn. Nearest text and shared concepts are leads for review only."""

import json, re
from pathlib import Path
from sklearn.feature_extraction.text import TfidfVectorizer
from d1_lo3_plan import plan, models

root = Path(__file__).resolve().parents[1]
bank = root / "tht-d1-120"
short = json.JSONDecoder().raw_decode(
    (root / "tht-d1/data/bank.js").read_text().split("global.D1_BANK = ")[1]
)[0]
old = []
new = []
for path in sorted((bank / "data").glob("exams_*.json")):
    (new if path.name.startswith("exams_lo3_dot3_") else old).extend(
        json.loads(path.read_text())
    )
assert (len(short), len(old), len(new)) == (750, 1000, 250)
concepts = [
    "trùng lịch|trùng ca|đổi ca|xếp lịch|đặt phòng|đặt chỗ|xin ca|đổi lịch|lịch trực",
    "sửa số|dữ liệu lỗi|sai số|tổng|số âm|thẻ lỗi|cộng dồn|sửa lỗi",
    "nguyên liệu|sản xuất|nạp|hao hụt|tích trữ|nhịp|vụn|tái chế",
    "thu hồi|riêng tư|quyền|chia sẻ|người xem|vai trò|người nhận",
    "ghép|mảnh|trình tự|phục hồi|thứ tự|phục dựng",
    "quãng đường|đường vòng|giao hàng|chặng|nhiên liệu|vận chuyển|tải trọng|pin",
    "người đi bộ|sang đường|qua đường|đèn xanh|nhường đường",
]


def desc(e):
    text = " ".join(
        str(e.get(k, ""))
        for k in (
            "title",
            "story",
            "context",
            "required",
            "rules",
            "part1",
            "part2",
            "diagramNote",
        )
    ).lower()
    text = re.sub(
        r"phím|bấm|đang chạy|trạng thái|làm lại|ban đầu|hoàn thành|đặt lại|cờ xanh|thì|nếu|giữ nguyên|mô phỏng|để|từ|và|của|khi|vào|cho|các|với|\d+",
        " ",
        text,
    )
    return text


allrows = new + old + short
docs = list(map(desc, allrows))
X = TfidfVectorizer(ngram_range=(1, 2), sublinear_tf=True).fit_transform(docs)
match = (X[:250] @ X[250:].T).toarray()
lookup = {code: f for code, t, l, f, v, event in plan()}
lines = [
    "# Đối chiếu từng mã với kho trước PR",
    "",
    "So từ và cặp từ theo TF-IDF trên tiêu đề, bối cảnh và luật. Cột cuối tìm riêng trong các đề cũ có chung khái niệm nghiệp vụ. Số đo chỉ chọn ứng viên để đọc lại.",
    "",
    "|Mã|Họ|Gần nhất trong 1.000 đề dài|Gần nhất trong 750 đề ngắn|Cùng khái niệm|",
    "|---|---|---|---|---|",
]
for i, e in enumerate(new):
    f = lookup[e["code"]]
    candidates = [j for j, d in enumerate(docs[250:]) if re.search(concepts[f], d)]
    a = int(match[i, :1000].argmax())
    b = 1000 + int(match[i, 1000:].argmax())
    c = max(candidates, key=lambda j: match[i, j]) if candidates else a

    def ref(j):
        return allrows[250 + j]["code"] + " (" + format(match[i, j], ".2f") + ")"

    lines.append(
        "| " + " | ".join([e["code"], models[f][0], ref(a), ref(b), ref(c)]) + " |"
    )
for f in range(7):
    ids = [i for i, e in enumerate(new) if lookup[e["code"]] == f]
    for start, end in [(0, 1000), (1000, 1750)]:
        i = max(ids, key=lambda i: max(match[i, start:end]))
        j = start + match[i, start:end].argmax()
        sample = allrows[j + 250]
        print(
            new[i]["code"], round(match[i, j], 2), sample["code"], sample["title"][:64]
        )
(bank / "DOI_CHIEU_LO3.md").write_text("\n".join(lines) + "\n")
