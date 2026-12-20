#!/usr/bin/env python3
"""Kiểm duyệt toàn bộ ngân hàng 750 đề Tin học trẻ Bảng D1 (tht-d1/data/bank.js) và 1.699 hình minh họa SVG."""
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D1_DIR = os.path.join(ROOT, "tht-d1")
BANK_JS = os.path.join(D1_DIR, "data", "bank.js")

FORBIDDEN_WORDS = [
    r"\bgame\b",
    r"\bgames\b",
    r"\bhot\b",
    r"\bđập\b",
    r"\bbắn\b",
    r"\bném\b",
    r"\btrộm\b",
    r"\blậu\b",
    r"\bchatgpt\b",
    r"\bopenai\b",
    r"\bclaude\b",
    r"\bgemini\b",
    r"\bcopilot\b",
]

# Danh sách tiêu đề đề nguồn tỉnh/quốc gia để chống trùng lặp nguyên văn
SOURCE_TITLES = [
    "chinh phục đường đua",
    "đoán từ tiếng việt",
    "nhận biết đồ vật",
    "điều khiển ô tô tự lái",
    "nhận biết các con vật",
    "đoán tên đồ vật",
    "phân biệt rau củ quả",
    "ngã tư đường phố",
    "vượt mê cung",
    "học từ vựng tiếng anh",
    "lễ hội pháo hoa quốc tế đà nẵng",
    "mô phỏng hướng dẫn sử dụng tàu điện metro",
    "robot vận chuyển hàng",
    "trò chơi bi-a",
    "tập gõ bàn phím",
    "mô tả chuyển động của quả bóng",
    "mèo leo núi",
    "nhảy qua vực sâu",
    "ô tô thu gom rác",
    "đua xe",
    "chạy đua học toán",
    "cá bơi dưới nước",
    "cổ vũ chạy đua",
    "bút vẽ tự do",
    "trắc nghiệm con vật",
    "đoán số",
    "nối ô chữ",
    "luyện gõ phím ở hàng cơ sở",
    "giải toán nhanh",
    "hứng táo có cấp độ",
    "flappy bird",
    "chạy tiếp sức",
]

# Các đoạn văn đặc thù của đề nguồn tỉnh/quốc gia không được sao chép nguyên văn
PROVINCIAL_VERBATIM = [
    "tàu điện metro",
    "dinh độc lập",
    "hình ảnh sa hình có dạng là một bùng binh",
    "bùng binh nằm giữa màn hình",
    "ngã tư đường phố nằm chính giữa sân khấu",
    "cửa kiểm soát thẻ lên tàu",
    "phân biệt rau củ quả",
    "lễ hội pháo hoa quốc tế đà nẵng",
    "chinh phục đường đua",
]

REQUIRED_FIELDS = [
    "code", "title", "topic", "level", "levelLabel", "duration", "submitFile",
    "templateType", "story", "part1", "part2", "sprites", "backdrops",
    "rubric", "creativityCriteria", "answerGuide", "params", "illustrations"
]

VALID_LEVELS = {"easy": "Dễ", "medium": "Trung bình", "hard": "Nâng cao"}
VALID_TEMPLATES = {"collect", "catch", "quiz", "clicker", "avoid_goal", "draw_stage", "story_scene"}


def load_bank():
    raw = open(BANK_JS, "r", encoding="utf-8").read()
    m = re.search(r"D1_BANK\s*=\s*(\[.*\])\s*;", raw, re.S)
    if not m:
        raise ValueError("Không tìm thấy mảng D1_BANK trong tht-d1/data/bank.js")
    return json.loads(m.group(1))


def collect_strings(obj):
    if isinstance(obj, str):
        return [obj]
    if isinstance(obj, list):
        out = []
        for x in obj:
            out.extend(collect_strings(x))
        return out
    if isinstance(obj, dict):
        out = []
        for v in obj.values():
            out.extend(collect_strings(v))
        return out
    return []


def normalize(text):
    return re.sub(r"\s+", " ", text.strip().lower())


def main():
    errors = []
    try:
        bank = load_bank()
    except Exception as e:
        print(f"LỖI ĐỌC NGÂN HÀNG: {e}")
        sys.exit(1)

    if len(bank) != 750:
        errors.append(f"Tổng số đề phải đúng 750, hiện có {len(bank)}")

    level_counts = {"easy": 0, "medium": 0, "hard": 0}
    long_counts = {"easy": 0, "medium": 0, "hard": 0}
    topic_level_counts = {}
    seen_codes = set()
    seen_titles = set()
    seen_stories = set()
    illust_count = 0
    expected_illust = 0

    for idx, item in enumerate(bank, 1):
        prefix = f"[{idx}:{item.get('code', '?')}]"

        # 1. Đủ trường bắt buộc
        for f in REQUIRED_FIELDS:
            if f not in item or item[f] in (None, "", []):
                errors.append(f"{prefix} Thiếu hoặc rỗng trường bắt buộc '{f}'")

        code = str(item.get("code", "")).strip()
        title = str(item.get("title", "")).strip()
        level = item.get("level")

        # 2. Mã đề không trùng
        if code in seen_codes:
            errors.append(f"{prefix} Trùng mã đề '{code}'")
        seen_codes.add(code)

        # 3. Mức độ hợp lệ
        if level not in VALID_LEVELS:
            errors.append(f"{prefix} Mức độ không hợp lệ: '{level}'")
        else:
            level_counts[level] += 1
            tp = item.get("topic", "")
            topic_level_counts.setdefault(tp, {"easy": 0, "medium": 0, "hard": 0})
            topic_level_counts[tp][level] += 1
            if item.get("levelLabel") != VALID_LEVELS[level]:
                errors.append(f"{prefix} levelLabel không khớp level: {item.get('levelLabel')}")

        # 4. Template hợp lệ & thời gian 60 phút
        if item.get("templateType") not in VALID_TEMPLATES:
            errors.append(f"{prefix} templateType không hợp lệ: {item.get('templateType')}")
        if item.get("duration") != 60:
            errors.append(f"{prefix} Thời gian làm bài phải là 60 phút, hiện là {item.get('duration')}")

        # 5. Tên đề: 2-5 từ, IN HOA, không trùng
        words = [w for w in re.split(r"\s+", title) if w]
        if not (2 <= len(words) <= 5):
            errors.append(f"{prefix} Tên đề '{title}' có {len(words)} từ (yêu cầu 2-5 từ)")
        if title != title.upper():
            errors.append(f"{prefix} Tên đề '{title}' không viết IN HOA toàn bộ")
        norm_title = normalize(title)
        if norm_title in seen_titles:
            errors.append(f"{prefix} Trùng tên đề '{title}'")
        seen_titles.add(norm_title)

        # 6. Tổng điểm đúng 10.0
        rubric = item.get("rubric", [])
        if not isinstance(rubric, list) or len(rubric) < 3:
            errors.append(f"{prefix} Thang điểm cần ít nhất 3 mục")
        else:
            total = sum(float(r.get("maxPoints", 0)) for r in rubric)
            if abs(total - 10.0) > 1e-6:
                errors.append(f"{prefix} Tổng điểm thang chấm là {total}, yêu cầu đúng 10.0")
            for r in rubric:
                if float(r.get("maxPoints", 0)) <= 0:
                    errors.append(f"{prefix} Mục chấm có điểm <= 0: {r}")
                if not str(r.get("criteria", "")).strip():
                    errors.append(f"{prefix} Mục chấm thiếu nội dung 'criteria': {r}")

        # 7. Kiểm tra cấu trúc danh sách
        if len(item.get("part1", [])) < 3:
            errors.append(f"{prefix} Phần 1 cần ít nhất 3 yêu cầu cụ thể")
        if len(item.get("part2", [])) < 2:
            errors.append(f"{prefix} Phần 2 cần ít nhất 2 gợi ý mở rộng")
        if len(item.get("sprites", [])) < 2:
            errors.append(f"{prefix} Cần ít nhất 2 nhân vật")
        if len(item.get("backdrops", [])) < 1:
            errors.append(f"{prefix} Cần ít nhất 1 phông nền")
        if len(item.get("creativityCriteria", [])) < 2:
            errors.append(f"{prefix} Cần ít nhất 2 tiêu chí sáng tạo")

        # 8. Kiểm tra đủ hình minh họa, tệp hình tồn tại trên đĩa và không trùng cảnh trong cùng đề
        is_long = item.get("format") == "long"
        ill = item.get("illustrations") or {}
        need_keys = ("start", "mid", "end") if (is_long and level == "hard") else ("start", "end")
        expected_illust += len(need_keys)
        svg_blobs = {}
        for k in need_keys:
            rel = ill.get(k)
            if not rel:
                errors.append(f"{prefix} Thiếu đường dẫn hình minh họa '{k}'")
            else:
                abs_p = os.path.join(D1_DIR, rel)
                if not os.path.isfile(abs_p):
                    errors.append(f"{prefix} Tệp hình minh họa không tồn tại: {rel}")
                else:
                    content = open(abs_p, "r", encoding="utf-8", errors="ignore").read()
                    if "<svg" not in content or len(content) < 120:
                        errors.append(f"{prefix} Tệp hình minh họa không hợp lệ: {rel}")
                    else:
                        illust_count += 1
                        svg_blobs[k] = content
        if len(svg_blobs) == len(need_keys) and len(set(svg_blobs.values())) < len(need_keys):
            errors.append(f"{prefix} Hình minh họa bị trùng cùng một cảnh giữa start/mid/end")

        # 8b. Kiểm tra đủ 8 phần đối với 150 đề dài mới (format == "long")
        if is_long:
            if level in long_counts:
                long_counts[level] += 1
            sents = [s for s in re.split(r"[.!?]+", str(item.get("story", ""))) if s.strip()]
            if len(sents) < 4:
                errors.append(f"{prefix} Đề dài cần câu chuyện mở đầu 4–6 câu (hiện có {len(sents)} câu)")
            for sp in item.get("sprites", []):
                if not sp.get("initialPos"):
                    errors.append(f"{prefix} Nhân vật '{sp.get('name')}' thiếu trường initialPos (vị trí ban đầu)")
            if len(item.get("part3", [])) < 3:
                errors.append(f"{prefix} Đề dài thiếu Phần 3 (sáng tạo) với ít nhất 3 yêu cầu")
            if len(item.get("commonErrors", [])) < 4:
                errors.append(f"{prefix} Đề dài thiếu phần các lỗi học sinh hay mắc (commonErrors >= 4)")
            sub_notes = item.get("submissionNotes", [])
            if len(sub_notes) < 3 or not any("không tự chép bài ra usb" in n.lower() for n in sub_notes):
                errors.append(f"{prefix} Đề dài thiếu Lưu ý nộp bài hoặc thiếu câu 'Học sinh không tự chép bài ra USB, thầy chép giúp.'")

        # 9. Không trùng cốt truyện nội bộ (kiểm tra trên toàn bộ câu chuyện để tránh trùng tiền tố)
        story_key = normalize(str(item.get("story", "")))
        if story_key in seen_stories:
            errors.append(f"{prefix} Câu chuyện mở đầu trùng lặp")
        seen_stories.add(story_key)

        # 10. Không có từ cấm trong bất kỳ trường văn bản nào
        all_text = "\n".join(collect_strings(item))
        for pat in FORBIDDEN_WORDS:
            m = re.search(pat, all_text, re.I)
            if m:
                errors.append(f"{prefix} Chứa từ cấm '{m.group(0)}'")

        # 11. Không trùng tiêu đề hoặc sao chép nguyên văn đề nguồn tỉnh/quốc gia
        for st in SOURCE_TITLES:
            if norm_title == st or st in norm_title:
                errors.append(f"{prefix} Tên đề '{title}' trùng với đề nguồn '{st}'")
        story_low = normalize(all_text)
        for st in PROVINCIAL_VERBATIM:
            if st in story_low:
                errors.append(f"{prefix} Nội dung trùng nguyên văn đề nguồn ('{st}')")

        if item.get("topic") == "Thiết kế cho mọi người":
            low_all = normalize("\n".join(collect_strings(item)))
            if "không dùng màu sắc làm dấu hiệu duy nhất" not in low_all:
                errors.append(f"{prefix} Chủ đề 'Thiết kế cho mọi người' phải nêu rõ nguyên tắc không dùng màu sắc làm dấu hiệu duy nhất")

    expected_levels = {"easy": 251, "medium": 250, "hard": 249}
    for lv, exp in expected_levels.items():
        if level_counts[lv] != exp:
            errors.append(f"Mức '{VALID_LEVELS[lv]}' có {level_counts[lv]} đề (yêu cầu đúng {exp})")

    expected_long = {"easy": 201, "medium": 200, "hard": 199}
    for lv, exp in expected_long.items():
        if long_counts[lv] != exp:
            errors.append(f"Đề dài mức '{VALID_LEVELS[lv]}' có {long_counts[lv]} đề (yêu cầu đúng {exp})")

    if len(topic_level_counts) != 10:
        errors.append(f"Phải có đúng 10 chủ đề, hiện có {len(topic_level_counts)}: {sorted(topic_level_counts.keys())}")
    if expected_illust != 1699:
        errors.append(f"Tổng số hình minh họa kỳ vọng phải là 1699, hiện tính được {expected_illust}")

    print(
        f"Đã kiểm tra {len(bank)} đề: Dễ={level_counts['easy']}, Trung bình={level_counts['medium']}, "
        f"Nâng cao={level_counts['hard']} (Đề dài: {sum(long_counts.values())}, Chủ đề: {len(topic_level_counts)}) "
        f"| Hình minh họa hợp lệ: {illust_count}/{expected_illust}"
    )
    if errors:
        print(f"PHÁT HIỆN {len(errors)} LỖI:")
        for e in errors[:50]:
            print("  -", e)
        sys.exit(1)
    else:
        print(f"ĐẠT 0 LỖI! Toàn bộ {len(bank)} đề và {illust_count} hình minh họa D1 hợp lệ.")


if __name__ == "__main__":
    main()
