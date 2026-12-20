"""Kiểm riêng nhóm 12. Chỉ chuyển deBai cho mô hình, không truyền đáp án, lời giải."""
import json
import re
import subprocess
from collections import Counter
from itertools import combinations, product
from pathlib import Path

HERE = Path(__file__).resolve().parent


def unique(values):
    value, = set(values)
    return value


def box(w, h, left=0, top=0):
    return set(product(range(left, left+w), range(top, top+h)))


def boundary(cells):
    return sum((x+dx, y+dy) not in cells for x, y in cells
               for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)))


def polygon(vertices):
    # Diện tích theo tọa độ, chỉ dùng ở bộ kiểm.
    return abs(sum(x*v-y*u for (x, y), (u, v) in zip(vertices, vertices[1:]+vertices[:1]))) / 2


def covers(cells, placements):
    """Chọn ô đầu chưa phủ, tránh đếm lại cùng một lát theo thứ tự đặt."""
    if not cells:
        return 1
    first = min(cells)
    return sum(covers(cells-tile, placements) for tile in placements
               if first in tile and tile <= cells)


def reflect_count(points):
    # Tọa độ có gốc ở tâm. Bốn ứng viên là hai trục giữa và hai đường chéo.
    return sum({f(x, y) for x, y in points} == points for f in (
        lambda x, y: (-x, y), lambda x, y: (x, -y),
        lambda x, y: (y, x), lambda x, y: (-y, -x)))


def cut_rounds(height, width):
    # Thử mọi nhóm mảnh cùng kích thước, mọi nhát cắt trọn cạnh theo lưới.
    start = (tuple(sorted((height, width))),)
    goal = ((1, 1),) * (height*width)
    states = {start}
    for turn in range(height*width):
        if goal in states:
            return turn
        after = set()
        for state in states:
            for shape, available in Counter(state).items():
                for count in range(1, available+1):
                    rest = list(state)
                    for _ in range(count):
                        rest.remove(shape)
                    for a, b in (shape, shape[::-1]):
                        for cut in range(1, a):
                            halves = [tuple(sorted((z, b))) for z in (cut, a-cut)]
                            after.add(tuple(sorted(rest + halves*count)))
        states = after
    raise AssertionError("Không tách được")


def solve(i, stem):
    # Mỗi nhánh đọc số theo thứ tự trong đề. Hướng, luật và dữ kiện bằng chữ
    # được mô hình hóa riêng cho từng mã. Không suy kết quả từ trường coChe.
    data = list(map(int, re.findall(r"\d+", stem)))
    if i == 1:
        unit, = data
        return unit * boundary({(0, 0), (0, 1), (0, -1), (-1, 0), (1, 0)})
    if i == 2:
        full, half, area = data
        return (full*2+half)*area/2
    if i == 3:
        h, length = data
        return unique(w for w in range(1, length) if h+w+h == length)
    if i == 4:
        d, = data
        return max(d, -d)-min(d, -d)
    if i == 5:
        w, h = data
        return reflect_count(set(product((-w, w), (-h, h))))
    if i == 6:
        h, w, area = data
        return area*sum(x == w//2 or y == h//2 for x, y in box(w, h))
    if i == 7:
        h, w, unit = data
        return unit*boundary(box(w, h)-{(0, 0)})
    if i == 8:
        step, a, b = data
        return len(range(a*step, b*step))
    if i == 9:
        vertical, horizontal = data
        return len(box(vertical+1, horizontal+1))
    if i == 10:
        h, w, start, row, col = data
        assert h == w and start == 1
        return unique(y for x, y in box(w, h, 1, 1) if x+y == row+col and y-x == col-row)
    if i == 11:
        w, crease = data
        layers = Counter(max(x, 2*crease-1-x) for x in range(w))
        return sum(n == 1 for n in layers.values())
    if i == 12:
        w, h, hole = data
        return boundary(box(w, h)-box(hole, hole, 1, 1))
    if i == 13:
        unit, w, h = data
        return polygon([(0, 0), (w, 0), (w, h)])*unit**2
    if i == 14:
        length, diff = data
        return unique(b for b in range(1, length) if 2*(b+b+diff) == length)
    if i == 15:
        *lengths, lap = data
        seen, x = set(), 0
        for w in lengths:
            seen.update(range(x, x+w))
            x += w-lap
        return len(seen)
    if i == 16:
        n, start, end, *black = data
        assert end-start+1 == n
        free = set(range(start, end+1))-set(black)
        for k in range(len(free)+1):
            for add in combinations(free, k):
                s = set(black).union(add)
                if s == {start+end-x for x in s}:
                    return k
    if i == 17:
        d, = data
        return len(box(2*d, 2*d, -d, -d))
    if i == 18:
        extra, delta = data
        return unique(h for h in range(1, delta+1) if len(box(extra, h)) == delta)
    if i == 19:
        h, w, start, end, target = data
        assert h*w == end-start+1
        return list(range(end, start-1, -1))[target-start]
    if i == 20:
        w, h, gap, want = data
        # Nửa xăng-ti-mét làm đơn vị để đặt đúng giữa cạnh.
        return unique(d for d in range(1, h) if
                      boundary(box(2*w, 2*h)-box(2*gap, 2*d, w-gap, 0)) == 2*want)
    if i == 21:
        unit, w, h, shift = data
        return polygon([(0, 0), (w, 0), (w+shift, h), (shift, h)])*unit**2
    if i == 22:
        mark, = data
        return unique(w for w in range(mark+1, 2*mark) if (w/2+w)/2 == mark)
    if i == 23:
        # Hai trục gấp x=0 và y=0. Đại diện cho điểm trong và điểm trên nếp dọc.
        assert "nếp gấp thứ nhất" in stem and "xuyên mọi lớp" in stem
        return len({(a*x, b*y) for x, y in [(1, 1), (0, 2)] for a, b in product((-1, 1), repeat=2)})
    if i == 24:
        unit, start, a, b, c = data
        return unique(x for x in range(start, a+b+1) if c+x == a+b)
    if i == 25:
        w, h, unit, a, b = data
        rim = list(range(0, (2*w+2*h)*unit))
        p, q = rim.index(a), rim.index(w*unit+b)
        return max(len(rim[p:q]), len(rim[q:]+rim[:p]))
    if i == 26:
        h, w = data
        cells = box(w, h)
        tiles = [{p, q} for p, q in combinations(cells, 2)
                 if abs(p[0]-q[0])+abs(p[1]-q[1]) == 1]
        return covers(cells, tiles)
    if i == 27:
        w, h, side, end = data
        return sum(min(x, w-1-x) >= side and min(y, h-1-y) >= end for x, y in box(w, h))
    if i == 28:
        width, = data
        return unique(a for a, b in box(width, width, 1, 1) if a+b == width and b == 2*a)
    if i == 29:
        assert "trên trái" in stem and "dưới phải" in stem
        return reflect_count({(-1, -1), (1, 1)})
    if i == 30:
        h, w, total, *rows = data
        assert len(rows) == h
        return total*sum(x >= rows[y] for x, y in box(w, h))/(h*w)
    if i == 31:
        long, short, edge, join = data
        assert short == edge == join and "cùng ở một đầu" in stem
        ends = {(-long, 0), (long, 0)}
        return max(x for x, y in ends)-min(x for x, y in ends)
    if i == 32:
        w, h = data
        assert w % 3 == 0
        # Mỗi đoạn rào được biểu diễn bằng cặp đỉnh lưới.
        edges = set()
        for x in range(0, w+1, w//3):
            edges.update(((x, y), (x, y+1)) for y in range(h))
        for y in (0, h):
            edges.update(((x, y), (x+1, y)) for x in range(w))
        return len(edges)
    if i == 33:
        n, = data
        # Chia mỗi ô thành hai nửa. Các mép cắt ở giữa ô, không ở nếp.
        return sum(i == 0 or i % 2 == 1 for i in range(2*n))
    if i == 34:
        n, unit, *sizes = data
        widths, gap = sizes[:-1], sizes[-1]
        assert len(widths) == n and sorted(widths) == widths
        cells = {(x, y) for y, w in enumerate(widths) for x in range(w)}
        # Gom cạnh lộ theo đường thẳng. Mỗi đường chỉ chứa một đoạn
        # vì mép trái thẳng và các hàng dài dần. Thử lần lượt số khoảng.
        sides = Counter()
        for x, y in cells:
            for offset in (0, 1):
                if (x+2*offset-1, y) not in cells:
                    sides["dọc", x+offset] += unit
                if (x, y+2*offset-1) not in cells:
                    sides["ngang", y+offset] += unit
        return sum(next(k for k in range(1, size+1) if k*gap >= size)
                   for size in sides.values())
    if i == 35:
        a, b, c = data
        # Duyệt các kích thước nguyên thỏa ba diện tích.
        return unique((b//height)*(c//left) for height in range(1, a+1)
                      for left in range(1, a+1) if left*height == a and b % height == c % left == 0)
    if i == 36:
        h, w, a, b, c, d, e, f, g = data
        original = {(x-1, y) for y, row in enumerate([[a,b,c], [d,e], [f,g]]) for x in row}
        groups = {frozenset(product((x, w-1-x), (y, h-1-y))) for x, y in box(w, h)}
        return min(len(original.symmetric_difference(set().union(*subset)))
                   for k in range(len(groups)+1) for subset in combinations(groups, k))
    if i == 37:
        return cut_rounds(*data)
    if i == 38:
        a, b, h, w = data
        tiles = [square-{corner} for x, y in box(w-a+1, h-b+1)
                 for square in [box(a, b, x, y)] for corner in square]
        return covers(box(w, h), tiles)
    if i == 39:
        h, add, loss = data
        return unique(w for w in range(h+1, add*h+1) if w*h == (w+add)*(h-loss))
    if i == 40:
        w, h, a, b = data
        folded = [max(x, 2*a-1-x) for x in range(w)]
        layers = Counter(min(x, 2*(w-b)-1-x) for x in folded)
        return h*sum(k == 3 for k in layers.values())
    if i == 41:
        unit, w, h, start, end = data
        assert start % unit == end % unit == 0
        # Mỗi hàng bị chia ở một vạch dọc trong hình. Duyệt mọi đường
        # hợp lệ, tính chu vi từng mảnh bằng đếm cạnh lộ.
        def difference(limits):
            first = {(i, j) for i, j in box(w, h) if i < limits[j]}
            return unit*(boundary(box(w, h)-first)-boundary(first))
        return unique(difference((start//unit, *middle, end//unit))
                      for middle in product(range(1, w), repeat=h-2))
    if i == 42:
        w, h, a, b, c, d = data
        return min(len(box(a, b, x, y) & box(c, d, u, v))
                   for x, y in box(w-a+1, h-b+1) for u, v in box(w-c+1, h-d+1))
    if i == 43:
        n, count = data
        return sum({n-1-x for x in p} == set(p) and all(x+1 not in p for x in p)
                   for p in combinations(range(n), count))
    if i == 44:
        # Với k nét cũ, nét mới cắt nhiều nhất k lần. Kiểm cấu hình đạt
        # bằng số giao điểm riêng trên mỗi đoạn trong hình vuông [0,4]².
        n, = data
        lines = [(1, 0), (-1, 4), (0, 1)]  # y = ax + b
        assert len(lines) == n
        regions = 1
        for k, (a, b) in enumerate(lines):
            cross = {(v-b)/(a-u) for u, v in lines[:k] if u != a}
            assert len(cross) == k and all(0 < x < 4 and 0 < a*x+b < 4 for x in cross)
            regions += len(cross)+1
        return regions
    if i == 45:
        unit, marks, inner = data
        return unique(h*unit for h in range(1, inner+2) if len(box(marks-2, h-1)) == inner)
    if i == 46:
        low, high, unit, start, end, a, b = data
        def apply(x, p, q):
            mid = 2*p-x
            final = 2*q-mid
            assert low <= mid <= high and low <= final <= high
            return final
        return unique(abs(apply(x, a, b)-apply(x, b, a))*unit for x in range(start, end+1))
    if i == 47:
        n, *dots = data
        assert n == len(dots)
        return unique(b-a for a, b in combinations(range(1, n), 2)
                      if sum(dots[a:b]) == sum(dots[:a]+dots[b:]))
    if i == 48:
        unit, h, w = data
        # Mỗi hàng được cho đúng một đoạn, mỗi cột một đoạn trừ một cột có hai.
        # Đếm cặp ô kề thay vì cộng các đầu đoạn.
        def length(n):
            shared = (n-h)+(n-(w+1))
            return unit*(4*n-2*shared)
        return unique(length(n) for n in range(max(h, w+1), h*w))
    if i == 49:
        n, *labels = data
        assert n == 4 and labels[n:] == [2, 3]
        stack = [[x] for x in labels[:n]]
        left, right = stack[:2], stack[2:]
        towers = [a+b for a, b in zip(left[::-1], right)]
        return (towers[1][::-1]+towers[0])[2]
    if i == 50:
        low, high, a, b, diff = data
        return unique(w for w in range(low+1, high) if w > diff
                      and all(w % size == (w-diff) % size == 0 for size in (a, b)))
    if i == 51:
        h, w, area = data
        return area*sum(all(w*v >= h*u for u, v in box(2, 2, x, y)) for x, y in box(w, h))
    if i == 52:
        w, h, a, b = data
        def fits(x, y, u, v):
            return (x == u and sorted([x, y+v]) == sorted([a, b])) or (
                y == v and sorted([y, x+u]) == sorted([a, b]))
        return unique(cut for cut in range(1, w) for x, y in [(h, cut), (cut, h)]
                      for u, v in [(h, w-cut), (w-cut, h)] if fits(x, y, u, v))
    raise ValueError(i)


def check(rows, base):
    levels = [("Cơ bản", 11, 8), ("Khá", 9, 5), ("Nâng cao", 11, 8)]
    plan = [(level, part) for level, mc, short in levels for part in ["I"]*mc + ["III"]*short]
    assert len(base) == 700 and len(rows) == len(plan) == 52
    expected_fields = set("id phan chuyenDe dangBai mucDo coChe deBai phuongAn dapAn loiGiai".split())
    assert len(set(q["coChe"] for q in rows)) == len(rows)
    for i, (q, pair) in enumerate(zip(rows, plan), 1):
        key = f"M1-L03-12-{i:03d}"
        assert set(q) == expected_fields and q["id"] == key and q["chuyenDe"] == "12", key
        assert (q["mucDo"], q["phan"]) == pair, key
        assert len(q["loiGiai"].split()) >= 18, key
        assert not re.search(r"\b[A-D]\b", q["loiGiai"]), key
        # Tính chỉ từ mã mô hình và đề bài, sau đó mới tra đáp án.
        try:
            expected = solve(i, q["deBai"])
        except Exception as err:
            raise ValueError(f"Kiểm lại mô hình {key}") from err
        options = q["phuongAn"]
        if q["phan"] == "I":
            assert set(options) == set("ABCD") and len(set(map(int, options.values()))) == 4, key
            assert [k for k, v in options.items() if int(v) == expected] == [q["dapAn"]], key
        else:
            assert options == {} and int(q["dapAn"]) == expected, key
    print("Đạt 52/52 kết quả, 31 trắc nghiệm và 21 trả lời ngắn, mức 19/14/19.")
    print(Counter(q["dangBai"] for q in rows))


# Gợi ý đọc lại cả khi khác văn cảnh nhưng chung thao tác hình học.
FEATURES = [
    r"chu vi|viền|đường bao|mép ngoài", r"diện tích|cm²|ô vuông",
    r"lộ|cạnh chung|cạnh trong|cạnh ngoài", r"cạnh dài|chiều dài|cạnh ngắn|chiều rộng",
    r"đường chéo|góc đối diện", r"trục|đối xứng", r"nếp|gấp|lớp giấy",
    r"chồng|phủ|phần chung|che", r"lát|miếng|vừa khít|gạch", r"cắt|mảnh|tách",
    r"tam giác|cạnh xiên", r"lỗ|khoét|rỗng", r"quay|xoay|lật", r"đầu|mép|vạch",
    r"chia hết|bội|chia đều", r"ít nhất|nhiều nhất|lớn nhất|nhỏ nhất",
    r"bao nhiêu cách|mấy cách|cách lát", r"phần còn lại|bỏ đi|bỏ ô|trừ",
    r"tăng|giảm|thêm|thay đổi", r"bằng nhau|giống nhau", r"góc|đỉnh",
    r"cặp|đôi|nửa", r"khoảng cách|cách .* cm", r"hàng|cột|lưới",
]


def fingerprint(q):
    def tags(s):
        return {i for i, pattern in enumerate(FEATURES) if re.search(pattern, s.lower())}

    def words(s):
        tokens = re.findall(r"[^\W\d_]+|#", re.sub(r"\d+", "#", s.lower()))
        return set(zip(tokens, tokens[1:]))

    stem, solution = q["deBai"], q["loiGiai"]
    return words(stem), words(solution), tags(stem), tags(solution), q["dangBai"]


def compare(a, b):
    def dice(x, y):
        return 2*len(x & y)/(len(x)+len(y)) if x and y else 0

    stem, sol, rules, reasoning = [dice(x, y) for x, y in zip(a[:4], b[:4])]
    score = 0.3*rules + 0.4*reasoning + 0.15*sol + 0.15*(a[4] == b[4])
    return max(stem, sol, score), stem, sol, score


def audit(rows, base):
    norm = lambda s: " ".join(re.findall(r"\w+", s.lower()))
    seen = {norm(q["deBai"]) for q in base}
    older = [(q["id"], fingerprint(q)) for q in base]
    new = []
    for q in rows:
        stem = norm(q["deBai"])
        assert stem not in seen, q["id"]
        seen.add(stem)
        new.append((q["id"], fingerprint(q)))
    against = [(compare(a, b), i, j) for i, a in new for j, b in older]
    internal = [(compare(a, b), i, j) for (i, a), (j, b) in combinations(new, 2)]
    assert len(against) == 36400 and len(internal) == 1326
    for title, pairs in [("Kho 700", against), ("Nội bộ 52", internal)]:
        print(title, len(pairs), "cặp. Cột điểm lần lượt là mức gần nhất, đề, lời giải, thao tác.")
        for scores, i, j in sorted(pairs, reverse=True)[:15]:
            print(i, j, *(round(s, 3) for s in scores))


if __name__ == "__main__":
    questions = json.loads((HERE / "12.json").read_text(encoding="utf-8"))
    bank = json.loads(subprocess.check_output(["node", str(HERE / "bank12.cjs"), "--base"]))
    check(questions, bank)
    audit(questions, bank)
