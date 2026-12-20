"""Tính lại theo mã, độc lập với phương án và lời giải trong nguồn."""

from models import *


def compute():
    yield "M1-L02-04-001", len(range(11, 27, 4))
    yield "M1-L02-04-002", sum([x for i in range(6) for x in (i + 1, 20 - i)][4:6])
    yield "M1-L02-04-003", ("ĐĐTX" * 4)[:14].count("Đ")
    yield "M1-L02-04-004", 2 * 5 + 6
    yield "M1-L02-04-005", list(range(1, 25))[2 * 6 + 2]
    yield "M1-L02-04-006", list(range(0, 41, 5)).index(35) + 1
    yield "M1-L02-04-007", one(x for x in R(28) if (x * 2 + 1) * 2 + 1 == 27)
    yield "M1-L02-04-008", ("VUI" * 4).count("IV")
    yield "M1-L02-04-009", 25 - 9
    yield "M1-L02-04-010", sum(range(2, 10, 2)) + sum(range(12, 20, 2))
    yield "M1-L02-04-011", "".join(str(i) * i for i in range(1, 6)).index("5") + 1
    yield "M1-L02-04-012", next(x for x in range(46, 0, -6) if x < 20)
    yield "M1-L02-04-013", sum(x + 2 for x in (3, 5, 7, 9))
    yield "M1-L02-04-014", sum(i % 3 == 0 for i in range(0, 5))
    yield "M1-L02-04-015", one(i for i in R(15) if 1 + 3 + 2 * i == 14)
    yield "M1-L02-04-016", rec([1, 4, 2], 5, lambda a: sum(a[-3:]))[-1]
    yield "M1-L02-04-017", one(d for d in R(31) if 12 + 5 * d == 42)
    yield "M1-L02-04-018", list(range(16, 21))[::-1][0]
    yield "M1-L02-04-019", 10 + sum([5, -2] * 3)
    yield "M1-L02-04-020", [i + 1 for i, c in enumerate("LVXH" * 5) if c == "L"][3]
    yield "M1-L02-04-021", len(set(range(2, 30, 4)) & set(range(3, 30, 3)))
    yield "M1-L02-04-022", next(i + 1 for i in range(1, 10) if i % 2 == i % 3 == 0)
    yield "M1-L02-04-023", next(n for n in R(10) if sum(R(n + 1)) > 20)
    yield "M1-L02-04-024", rec([2], 5, lambda a: a[-1] * 2 - 1)[-1]
    yield "M1-L02-04-025", sum(i * 7 + 6 - i for i in R(4))
    yield "M1-L02-04-026", one(
        x for x in range(4, 17, 3) if sum(y for y in range(4, 17, 3) if y != x) == 37
    )
    yield "M1-L02-04-027", one(wrong_flag())
    yield "M1-L02-04-028", rec([16], 5, lambda a: a[-1] + int(str(a[-1])[-1]))[-1]
    yield "M1-L02-04-029", sum(x_pattern(n + 1) - x_pattern(n) == 3 for n in range(2, 7))
    yield "M1-L02-04-030", sum(i * 6 for i in R(6)) - sum(i * 2 for i in R(6))
    yield "M1-L02-04-031", next(
        i + 1
        for i, x in enumerate(rec([1], 9, lambda a: a[-1] + 2 if len(a) % 2 else a[-1] * 2))
        if x > 30
    )
    yield "M1-L02-04-032", one(
        i for i in R(45) for d in R(13) if sum([i, i + d, i + 2 * d]) == 45 and 2 * d == 12
    )
    yield "M1-L02-04-033", sum(([2, 0, 5, 1] * 5)[:19])
    yield "M1-L02-04-034", rec([[1]], 4, lambda a: a[-1] + [x + 1 for x in a[-1]])[-1][5]
    yield "M1-L02-04-035", next(17 - sum(range(2, n)) for n in range(2, 9) if sum(range(2, n + 1)) >= 17)
    yield "M1-L02-04-036", sum(set(range(2, 27, 2)) - {2, 10, 18, 26})
    yield "M1-L02-04-037", sum(rec([2, 5], 12, lambda a: abs(a[-2] - a[-1])))
    yield "M1-L02-04-038", sum(x == y for x, y in zip("ABA" * 6, "BA" * 9))
    yield "M1-L02-04-039", one(
        x
        for x in range(1, 81)
        if (x - 1) % 8 < 6 and sum(x + i + 8 * j for i in R(3) for j in R(2)) == 90
    )
    yield "M1-L02-04-040", sum(min(i, j, 8 - i, 8 - j) % 2 == 0 for i in R(9) for j in R(9))
    yield "M1-L02-04-041", rec([7], 32, lambda a: a[-1] + 5 if a[-1] % 2 else a[-1] // 2)[-1]
    yield "M1-L02-04-042", [x for i, x in enumerate(range(1, 80, 2), 1) if i % 3][13]
    yield "M1-L02-04-043", sum(i if i % 3 else -i for i in range(1, 19))
    yield "M1-L02-04-044", min(k for k in R(24) if 23 - k == 2 * ("ĐĐXĐX" * 5)[:23].count("X"))
    yield "M1-L02-04-045", rec(
        [1, 2, 1], 10, lambda a: a[-2::-1].index(a[-1]) + 1 if a[-1] in a[:-1] else 0
    )[-1]
    yield "M1-L02-04-046", sum(1 for n in range(1, 9) for j in range(1, n + 1) if n != 8 and 1 < j < n)
    yield "M1-L02-04-047", sum(rec([3, 6], 8, lambda a: 14 - sum(a[-2:])))
    yield "M1-L02-04-048", rec([[1, 2]], 6, lambda a: a[-1][::-1] + [len(a) + 2])[-1].index(1) + 1
    yield "M1-L02-04-049", one(
        x for x in R(30) if sum(x + 3 * i for i in [0, 1, 1, 2, 3, 4, 5, 7]) == 109
    )
    yield "M1-L02-04-050", min(i for i in range(2, 7) if ("AABAAABAA"[:i] * 5)[:9] == "AABAAABAA")
    yield "M1-L02-04-051", 30 - (3 + (10 - 8) + (21 - 17))
    yield "M1-L02-04-052", next(2 + 3 * i + 46 - 5 * i for i in R(10) if 2 + 3 * i > 46 - 5 * i)
    yield "M1-L02-04-053", rec(["X"], 5, lambda a: a[-1] + "_" + a[-1])[-1].count("_")
    yield "M1-L02-04-054", sum(s[i] == s[i - 1] for s in [("ABBA" * 6)[:23]] for i in R(23))
    yield "M1-L02-04-055", one(
        i + 1 for i in R(6) if sum(x for x in range(1, 31) if (x - 1) // 5 != i) == 375
    )

    yield "M1-L02-06-001", tower([2, 5, 4])
    yield "M1-L02-06-002", one(x for x in R(16) if 6 + x + 7 == 4 + 8 + 3)
    yield "M1-L02-06-003", one(x for x in R(13) if x + 4 == 12)
    yield "M1-L02-06-004", one(a[1] for a in latin(3) if a[0] == 1 and a[4] == 3)
    yield "M1-L02-06-005", one(2 * x for x in R(21) if 3 * x + 2 == 20)
    yield "M1-L02-06-006", op(12, 3, 9 - 5)
    yield "M1-L02-06-007", one(y for x, y in grid(15, 2) if 6 + x == 11 and x + y == 14)
    yield "M1-L02-06-008", one(x for x in R(13) if x + 3 + 4 == 3 + 9)
    yield "M1-L02-06-009", one(a + b for a, b in grid(11, 2) if 3 + a == 8 and 3 + b == 10)
    yield "M1-L02-06-010", one(a[5] for a in sudoku() if a[:2] == (3, 4) and a[4] == 2)
    yield "M1-L02-06-011", one(x - 5 for x in R(14) if x + 5 == 13)
    yield "M1-L02-06-012", one(k for k, f in ops.items() if f(f(8, 2), 2) == 2)
    yield "M1-L02-06-013", one(x for x in R(9) if min(1, x) < 3 < max(1, x) and min(x, 8) < 5 < max(x, 8))
    yield "M1-L02-06-014", one(x for x in R(9) if 8 - x + 6 == 3 + x + 5)
    yield "M1-L02-06-015", one(x for x, y in grid(18, 2) if x + y == 11 and 2 * x + y == 17)
    yield "M1-L02-06-016", tower_five()
    yield "M1-L02-06-017", one(sum(p[:3]) for p in perm([1, 2, 3, 4, 5, 7]) if sum(p[:3]) == sum(p[3:]))
    yield "M1-L02-06-018", sum(([4, 9] * 3)[i] for i in [1, -1])
    yield "M1-L02-06-019", one(
        i % 3 + 1
        for a in latin(3)
        for i in R(9)
        if all(a[j] == x for j, x in enumerate([1, 2, 3, 2, 3, 1, 3, 3, 2]) if j != i)
    )
    yield "M1-L02-06-020", one(y for x, y in grid(12, 2) if x * x == 16 and x + y == 11)
    yield "M1-L02-06-021", one(p.count(-1) for p in product([1, -1], repeat=3) if 5 + 5 * sum(p) == 10)
    yield "M1-L02-06-022", one(x for x in R(16) if 4 + x + 6 == 3 + x + 7 == 15)
    yield "M1-L02-06-023", sum(max(s) for s in [(5, 9, 1), (9, 1, 7)])
    yield "M1-L02-06-024", one(
        d for a, b, c, d in perm(range(1, 5)) if a == 1 and a + b == 4 and a + c == 5
    )
    yield "M1-L02-06-025", one(2 * x for x, y in grid(16, 2) if x == 2 * y and x + y == 15)
    yield "M1-L02-06-026", one(x for x in R(27) if tower([4, x, 8]) == 26)
    yield "M1-L02-06-027", one(5 + y for x, y in grid(14, 2) if x + y == 5 + x == 8 + y == 13)
    yield "M1-L02-06-028", one(
        max(a, b, c) for a, b, c in grid(15, 3) if a + b == 9 and b + c == 11 and c + a == 14
    )
    yield "M1-L02-06-029", one(a[4] for a in sudoku() if a[:4] == (1, 2, 3, 4) and a[8] == 4)
    yield "M1-L02-06-030", one(x + y for x, y in grid(20, 2) if x + 2 * y == 19 and 2 * x + y == 17)
    yield "M1-L02-06-031", max(
        ops[k](2, 3 * 4) if k == "cộng" else ops[k](2, 3) + 4 for k in ["cộng", "nhân"]
    )
    yield "M1-L02-06-032", one(x for x in R(11) if abs(6 - x) == 3 and abs(2 - x) == 1)
    yield "M1-L02-06-033", one(x for x in R(19) if 19 + 16 + 4 + 9 + x == 3 * 18)
    yield "M1-L02-06-034", one(
        d + a for a, b, c, d in grid(16, 4) if a + b == 10 and b + c == 13 and c + d == 15
    )
    yield "M1-L02-06-035", one(x for x, y in grid(21, 2) if 2 * x == 3 * y and x + y == 20)
    yield "M1-L02-06-036", sum(8 + 3 * a + 2 * b + c == 8 for a, b, c in product([1, -1], repeat=3))
    yield "M1-L02-06-037", tower([2, 6, 10, 14], lambda x, y: (x + y) / 2)
    yield "M1-L02-06-038", valid_row_swaps()
    yield "M1-L02-06-039", one(x + 13 for x in R(20) if 2 * x + 7 == x + 13)
    yield "M1-L02-06-040", one(
        c for a, b, c, d, e in perm([2, 4, 6, 8, 10]) if a + b + c == c + d + e == 18
    )
    yield "M1-L02-06-041", max(tower(a) for a in perm([1, 2, 3, 4]))
    yield "M1-L02-06-042", one(a[4] for a in magic())
    yield "M1-L02-06-043", one(a[0] for a in ring([7, 9, 11, 13, 10]))
    yield "M1-L02-06-044", len({a[4:8] for a in sudoku() if a[:4] == (1, 2, 3, 4)})
    yield "M1-L02-06-045", one(
        x for x, y, z in grid(23, 3) if x == y + 2 and y == 2 * z and x + y + z == 22
    )
    yield "M1-L02-06-046", max((12 - 2) * 3 + 2, 12 - 2 * 3 + 2, 12 - 2 * (3 + 2))
    yield "M1-L02-06-047", one(
        a for a, b, c, d in grid(10, 4) if a + b == 7 and b + c == 5 and c + d == 4 and a == 2 * d
    )
    yield "M1-L02-06-048", one(x for x, s, t in grid(19, 3) if 4 + 2 * x == 7 + s + t == x + s + t == 18)
    yield "M1-L02-06-049", one(
        a + b + c for a, b, c, d, e, f in perm(range(1, 7)) if a + b + d == b + c + e == c + a + f == 9
    )
    yield "M1-L02-06-050", one(
        a[0] + a[3] + a[12] + a[15] for a in sudoku() if a[4:12] == (3, 4, 1, 2, 2, 1, 4, 3)
    )
    yield "M1-L02-06-051", one(
        x + y for x in R(50) for y in range(1, 37) if divmod(x, y) == (3, 2) and x - y == 14
    )
    yield "M1-L02-06-052", max(
        values([6, 2, 4, 3, 1], [p + ("trừ",) for p in perm(["nhân", "chia", "cộng"])])
    )
    yield "M1-L02-06-053", sum(tower(p, lambda x, y: int(x != y)) for p in set(perm([1, 0, 0, 0, 0])))
    yield "M1-L02-06-054", one(60 - 28 - x for x in R(21) if 20 - x + 20 - x == 80 - 56)
    yield "M1-L02-06-055", one(
        p[1] * p[4]
        for p in perm(range(1, 6))
        if p[0] == 3 and all(abs(p[i] - p[i - 1]) != 1 for i in R(5))
    )
    yield "M1-L02-06-056", one(a + b for a, b in grid(37, 2) if a * b == 36 and b - a == 5)
    yield "M1-L02-06-057", min(
        prod(i for i in range(2, 7) if p[i - 2] < 0)
        for p in product([-1, 1], repeat=5)
        if 1 + sum(i * s for i, s in enumerate(p, 2)) == 7
    )
    yield "M1-L02-06-058", min(
        a + 2 + c for a, c in grid(13, 2) if len({a, 2, c}) == 3 and tower([a, 2, c], mul) == 48
    )
    yield "M1-L02-06-059", one(x for x in R(24) if 23 - 11 + x == 18)
    yield "M1-L02-06-060", min(max(p[i] + p[i - 1] for i in R(4)) for p in perm(range(1, 5)))
    yield "M1-L02-06-061", one(
        abs(number(a[3:6]) - number(a[6:]))
        for a in latin(3)
        if a[:3] == (1, 2, 3) and a[0] == a[4] == a[8]
    )
    yield "M1-L02-06-062", one(
        n
        for n in range(11, 100)
        if n % 10 and n - number(str(n)[::-1]) == 27 and sum(map(int, str(n))) == 11
    )
    yield "M1-L02-06-063", min(
        ops[a](9, 3) for a, b, c in perm(ops, 3) if ops[b](ops[a](9, 3), ops[c](8, 4)) == 12
    )
    yield "M1-L02-06-064", min(
        abs(sum(p[:3]) - sum(p[3:]))
        for p in perm([1, 2, 3, 5, 6, 7])
        if p[:2] == (1, 6) and len({p[i] + p[i + 3] for i in R(3)}) == 1
    )
    yield "M1-L02-06-065", one(
        x for x in range(3, 20) if tower([1, 2, x, 3], add, lambda a, b: abs(a - b), add) == 8
    )

    yield "M1-L02-14-001", len(wins(9, (1, 3)))
    yield "M1-L02-14-002", len(list(range(2, 9, 2)))
    yield "M1-L02-14-003", stop(12, lambda n: n - 2, lambda n: n >= 3)
    yield "M1-L02-14-004", one(reachbits(5, 2) & {1, 3, 4, 5})
    yield "M1-L02-14-005", sum((x + y) % 2 == 0 for x, y in walk(3, 5, 5))
    yield "M1-L02-14-006", len(wins(7, (2, 4)))
    yield "M1-L02-14-007", sum(stop((9, 2), lambda p: (p[0] - 2, p[1] + 1), lambda p: p[0] >= 2))
    yield "M1-L02-14-008", one({6 + 4 * i - 2 * j for i, j in grid(9, 2)} & {12, 3, 7, 11})
    yield "M1-L02-14-009", 9 - 2 * domino(3, 3)
    yield "M1-L02-14-010", one(p[0] for p in perm([2, 5, 7]) if all(a > b for a, b in zip(p, [4, 1, 6])))
    yield "M1-L02-14-011", sum(stop((8, 5), lambda p: (p[0] - 1, p[1] - 1), lambda p: min(p) > 0))
    yield "M1-L02-14-012", one(x for x in (2, 5, 9) if x > 16 - x)
    yield "M1-L02-14-013", one(i for i in R(18) if 3 + i == 17)
    yield "M1-L02-14-014", min(13 - 2 * (a + b) for a, b in grid(7, 2) if 2 * a <= 7 and 2 * b <= 6)
    yield "M1-L02-14-015", cover(3, 5)
    yield "M1-L02-14-016", sum(([2] * 5 + [1])[1::2])
    yield "M1-L02-14-017", list(range(1, 8))[::-1][1]
    yield "M1-L02-14-018", one(i for i in R(13) if 3 * i == sum([4, 7, 1]))
    yield "M1-L02-14-019", one(redfinal(3, 5))
    yield "M1-L02-14-020", max(sum(p) for p in grid(2, 8) if not any(a * b for a, b in zip(p, p[1:])))
    stones = [3, 8, 1, 7, 4]
    # Duyệt cả 5 cách bỏ và 3 cặp kề sau khi dồn. Không giới hạn theo phương án.
    yield "M1-L02-14-021", one(
        removed
        for i, removed in enumerate(stones)
        for row in [stones[:i] + stones[i + 1:]]
        if all(sum(row) - sum(row[j : j + 2]) >= 9 for j in R(3))
    )
    yield "M1-L02-14-022", one(pairswin(0, 6))
    yield "M1-L02-14-023", min(i for i in R(6) if 15 - 3 * i == 3 + 3 * i)
    yield "M1-L02-14-024", sum(set(p) == {1, 2} for p in comb([1, 2, 3], 2))
    yield "M1-L02-14-025", domino(4, 4, (0, 15))
    yield "M1-L02-14-026", even_openings()
    yield "M1-L02-14-027", one(mergevals((1, 3, 5, 7, 9), lambda a, b: a + b + 2))
    yield "M1-L02-14-028", len({(4 * i - 8 * j) % 12 for i, j in grid(13, 2)})
    yield "M1-L02-14-029", min(sum(p) for p in product([1, 6], [2, 5], [3, 4]) if sum(p) > 21 - sum(p))
    yield "M1-L02-14-030", sum((i == 1) != (j == 2) for i, j in grid(4, 2))
    yield "M1-L02-14-031", min(17 + 3 * (i - j) for i, j in grid(20, 2) if 17 + 3 * (i - j) >= 0)
    yield "M1-L02-14-032", one(norepeat(7, (1, 2)))
    yield "M1-L02-14-033", flips(7, 3, 127)
    yield "M1-L02-14-034", max(min(i, 13 - i) for i in range(1, 13))
    yield "M1-L02-14-035", one(11 - i + j for i, j in grid(12, 2) if 1 + i - j == 4)
    yield "M1-L02-14-036", one(doublemoves(6, 2))
    yield "M1-L02-14-037", one(
        i
        for i in range(1, 10)
        if set(range(1, 10)) - {i - 1, i, i + 1}
        == {10 - x for x in set(range(1, 10)) - {i - 1, i, i + 1}}
    )
    yield "M1-L02-14-038", one(mergevals((1, 2, 3, 4), lambda a, b: a * b + a + b))
    yield "M1-L02-14-039", one(i for i in [4, 7, 8, 9] if (3, 3) in walk(4, 4, i))
    yield "M1-L02-14-040", max(
        bin(x).count("1") for x, d in bfs(0, lambda a: [a ^ (27 << i) for i in (0, 1, 3, 4)])
    )
    yield "M1-L02-14-041", one(track(0, 8, (1, 2), (4,)))
    yield "M1-L02-14-042", max(imitate(p) for p in product((0, -1), repeat=3))
    yield "M1-L02-14-043", max(k + 1 for k in R(23) if k + 1 <= 23 - k)
    yield "M1-L02-14-044", dist(0, 33, tuple(3 << i for i in R(5)))
    yield "M1-L02-14-045", blocks()
    yield "M1-L02-14-046", one(
        p[0] for p in [(6,), (3,)] if p[0] + ends([1, 9, 3] if p[0] == 6 else [6, 1, 9], False) > 9
    )
    yield "M1-L02-14-047", one(
        k
        for k in range(1, 9)
        if k != 3 and all(9 - x not in (3, k) for x in range(1, 9) if x not in (3, k))
    )
    yield "M1-L02-14-048", min(sum(abs(i - j) for i, j in zip([0, 0, 0, 2], p)) for p in perm(R(4)))
    yield "M1-L02-14-049", sum(
        any((1 + x) % 2 == 0 and (9 - x) % 2 == 0 for x in {2, 3, 4} - {b}) for b in [2, 3, 4]
    )
    yield "M1-L02-14-050", max(
        sum(p) for p in grid(2, 10) if all(p[i] + p[i - 1] + p[i - 2] < 3 for i in R(10))
    )
    yield "M1-L02-14-051", len(twoheap(2, 3))
    yield "M1-L02-14-052", one(a * b for a, b in comb(range(1, 6), 2) if 9 + a + b == 24 - 9 - a - b)
    yield "M1-L02-14-053", max(
        sum(p) for p in product([1, -1], repeat=5) if all(0 <= sum(p[:i]) <= 4 for i in range(1, 6))
    )
    yield "M1-L02-14-054", swaps("TTTTĐĐĐ", "ĐĐĐTTTT")
    yield "M1-L02-14-055", tileholes()
    yield "M1-L02-14-056", len(goalgame((1, 2, 4, 5), 9))
    yield "M1-L02-14-057", max(sum(x > y for x, y in zip(p, [2, 3, 7, 8])) for p in perm([1, 5, 6, 10]))
    yield "M1-L02-14-058", min(mergevals((1, 2, 3, 5), lambda x, y: abs(x - y)))
    yield "M1-L02-14-059", min(
        sum(p) // 2
        for p in grid(2, 5)
        if sum(p) % 2 == 0 and sum((1 - 2 * b) * n for n, b in enumerate(p, 1)) == 1
    )
    yield "M1-L02-14-060", crosscover()

    yield "M1-L02-10-001", abs(sum([4, 7]) - sum([6, 3]))
    yield "M1-L02-10-002", len(list(product(R(2), R(3))))
    yield "M1-L02-10-003", one(
        sum(p)
        for p in grid(2, 10)
        if all(sum(b for b, e in zip(p, comb(R(5), 2)) if i in e) == 2 for i in R(5))
    )
    yield "M1-L02-10-004", len(starts("AB BC CA AD"))
    yield "M1-L02-10-005", colors("AB BC CA AD")
    yield "M1-L02-10-006", mst("AB2 BC5 CD3 AC7 BD8 AD10")
    yield "M1-L02-10-007", firstwalk(4, 5, (1, 0), (3, 3))
    yield "M1-L02-10-008", len(["sân", "vườn trái", "vườn phải"])
    yield "M1-L02-10-009", sum("A" in p for p in edges("AB AC AD AE AF"))
    yield "M1-L02-10-010", one((1 + i * 6) % 6 + 1 for i in (-1, 1))
    yield "M1-L02-10-011", short("AB1 BC1 CD1 DE1 EF1 AE2", "A", "F")
    yield "M1-L02-10-012", colors("AB BC CD DE EF FG")
    yield "M1-L02-10-013", sum(len(p) == 3 for p in paths("AB AC BD CD BC"))
    yield "M1-L02-10-014", min(sum(p) for i in range(1, 4) for p in comb([8, 5, 9], i))
    yield "M1-L02-10-015", sum([2, 2, 1])
    yield "M1-L02-10-016", short("AB2 AC3 BC2 BD2 CD4", "A", "C") + short(
        "AB2 AC3 BC2 BD2 CD4", "C", "D"
    )
    yield "M1-L02-10-017", sum(sum(a != b for a, b in zip(p, p[1:])) == 1 for p in set(perm("PPXX")))
    yield "M1-L02-10-018", colors("AB BC CD DE EA")
    yield "M1-L02-10-019", mst("AB4 AC6 BC9")
    yield "M1-L02-10-020", strokes("AB BC CD DA AE EC BE ED")
    yield "M1-L02-10-021", len(edges("AB BC CD DE EF FA AD BE CF")[2:])
    yield "M1-L02-10-022", min(sum(p) + sum(q) for p in perm([4, 6]) for q in perm([2, 3, 5], 2))
    yield "M1-L02-10-023", return_walks((0, 0), 4)
    yield "M1-L02-10-024", rounds(4)
    yield "M1-L02-10-025", one(i for i in R(7) if sum([1, 1, 2, 2, 3, 3, i]) == 16)
    yield "M1-L02-10-026", routes(4, 4, ((1, 1),))
    yield "M1-L02-10-027", firstwalk(5, 5, (1, 0), (1, 4), {(i, 2) for i in R(4)})
    yield "M1-L02-10-028", mst("AB1 BC2 AC3 CD5 BD6")
    yield "M1-L02-10-029", colors("AB BC CD DE EA FA FB FC FD FE")
    yield "M1-L02-10-030", min(i for i in R(4) if not odd("AB BC CD DA AC" + " AC" * i))
    yield "M1-L02-10-031", one(i for i in R(9) if i + 3 * (8 - i) == 14)
    yield "M1-L02-10-032", sum(((1, 1) in p) + ((1, 2) in p) == 1 for p in gridpaths(3, 4))
    yield "M1-L02-10-033", min(
        sum(2 if b else v for b, v in zip(p, [4, 9, 6]))
        + 5 * sum(b and (i == 0 or not p[i - 1]) for i, b in enumerate(p))
        for p in grid(2, 3)
        if not all(p)
    )
    yield "M1-L02-10-034", safegraph(4)
    yield "M1-L02-10-035", jump(1)

    yield "M1-L02-11-001", sum(b == 0 or d == 0 for b, d in grid(2, 2))
    yield "M1-L02-11-002", len(list(perm(R(4), 2)))
    yield "M1-L02-11-003", sum(a + b == 7 for a, b in comb(range(1, 7), 2))
    yield "M1-L02-11-004", paper_regions()
    yield "M1-L02-11-005", len(set(R(12)) ^ set(range(7, 15)))
    yield "M1-L02-11-006", len(set(range(2, 10)) - {a + b for a in (1, 3, 6) for b in (1, 3)})
    yield "M1-L02-11-007", sum(
        x2 - x1 == y2 - y1 for x1, x2 in comb(R(4), 2) for y1, y2 in comb(R(3), 2)
    )
    yield "M1-L02-11-008", len({s.split("N")[0] for s in map("".join, product("NS", repeat=3))})
    yield "M1-L02-11-009", sum(set(p[::2]) == {1, 2} for p in perm(range(1, 5)))
    yield "M1-L02-11-010", sum(abs(a - b) == 1 for a, b in product(range(1, 4), range(1, 5)))
    yield "M1-L02-11-011", len(set(R(20)) - set(R(9)) - set(range(6, 13)))
    yield "M1-L02-11-012", sum(min(abs(i - j) for j in [4, 5, 6]) > 1 for i in range(2, 9))
    yield "M1-L02-11-013", sum(b - a >= 5 for a, b in comb(range(1, 9), 2))
    yield "M1-L02-11-014", len(list(comb(R(5), 2)))
    yield "M1-L02-11-015", sum(abs(p.index(0) - p.index(1)) == 1 for p in perm(R(4)))
    yield "M1-L02-11-016", one(x for x in R(15) if 16 - x + 14 - x + x + 4 == 30)
    yield "M1-L02-11-017", sum(b > a + 1 for a, b in comb(R(6), 2))
    yield "M1-L02-11-018", sum(sum(p) == 2 and not p[-1] for p in grid(2, 4))
    yield "M1-L02-11-019", sum(p.index(0) < p.index(1) and p.index(2) < p.index(3) for p in perm(R(4)))
    yield "M1-L02-11-020", sum((a < 4) == (b < 4) for a, b in comb(R(7), 2))
    yield "M1-L02-11-021", sum(
        sorted((b - a, d - c)) == [2, 3] for a, b in comb(R(4), 2) for c, d in comb(R(6), 2)
    )
    yield "M1-L02-11-022", 1 + 3 * (3 - 1) + sum(x - 5 for x in (8, 7, 6))
    yield "M1-L02-11-023", sum(len(set(p)) == 3 for p in grid(3, 4))
    yield "M1-L02-11-024", sum(
        not (a <= 1 < b and c <= 1 < d) for a, b in comb(R(4), 2) for c, d in comb(R(4), 2)
    )
    yield "M1-L02-11-025", sum(p.index(1) in (0, 3) for p in perm(range(1, 5)))
    yield "M1-L02-11-026", sum(min(p) > 0 and sum(p) == 6 for p in grid(7, 3))
    yield "M1-L02-11-027", sum(len({x // 2 for x in p}) == 2 for p in comb(R(8), 3))
    yield "M1-L02-11-028", one(k for k in R(19) if k + 2 * (18 - k) == 9 + 8 + 7)
    yield "M1-L02-11-029", sum(p[0] != 1 and p[3] != 4 for p in perm(range(1, 5)))
    yield "M1-L02-11-030", sum(d <= a + 1 for a, b in comb(R(4), 2) for c, d in comb(R(4), 2))
    yield "M1-L02-11-031", sum(
        a * b % 2 == 0 and (a + b) % 2 == 1 and a + b > 9 for a, b in comb(range(1, 10), 2)
    )
    yield "M1-L02-11-032", sum(abs(p.index(0) - p.index(1)) == 3 for p in perm(R(5)))
    yield "M1-L02-11-033", sum(
        sum(p) == 6 and (2, 2) not in list(zip(p, p[1:]))
        for k in range(3, 7)
        for p in product((1, 2), repeat=k)
    )
    yield "M1-L02-11-034", sum("MM" not in "".join(p) for p in set(perm("MMNNT")))
    yield "M1-L02-11-035", one(k for k in R(14) if (14 - 1 - k) + (16 - k) + k == 25)

    yield "M1-L02-05-001", 610 - 525
    yield "M1-L02-05-002", next(i for i in range(21, 29) if (i - 3) % 7 == 0)
    yield "M1-L02-05-003", 12 + len(range(7)) + 1
    yield "M1-L02-05-004", min((3 - 0) % 12, (0 - 3) % 12)
    yield "M1-L02-05-005", (9 * 60 + 3 - 8) % 60
    yield "M1-L02-05-006", one(n for n in R(10) if divmod(32 * n, 60) == (2, 8))
    yield "M1-L02-05-007", len(range(8, 22))
    yield "M1-L02-05-008", next(i for i in range(1, 8) if (4 + i) % 7 == 0)
    yield "M1-L02-05-009", sum(a != b for a, b in zip("0959", "1000"))
    yield "M1-L02-05-010", len(set(range(455, 550)) & set(range(500, 600)))
    yield "M1-L02-05-011", len({(5 + i) // 7 for i in R(31)})
    yield "M1-L02-05-012", abs(30 * 6 - (4 * 60 + 30) * 0.5)
    yield "M1-L02-05-013", next(i for i in range(1, 31, 3) if i % 7 == 0)
    # Thử đủ 720 phút, phản chiếu hướng kim phút và kim giờ qua trục 12–6.
    yield "M1-L02-05-014", one(
        h for h in range(1, 13) for m in R(60)
        if (-6 * m) % 360 == 0 and (-(30 * h + m / 2)) % 360 == 8 * 30
    )
    yield "M1-L02-05-015", 24 * 60 + 75 - (22 * 60 + 50) - 20
    yield "M1-L02-05-016", one(x for x in range(1, 18) if sum([x, x + 7, x + 14]) == 51)
    yield "M1-L02-05-017", sum(i % 7 == 0 for i in range(1, 30))
    yield "M1-L02-05-018", one(
        next(i + 1 for i in R(7) if (a + i) % 7 == 6)
        for a in R(7)
        if all(sum((a + i) % 7 == x for i in R(31)) == 5 for x in [2, 3, 4])
    )
    yield "M1-L02-05-019", one(reading_times())
    yield "M1-L02-05-020", next(m for m in R(301) if 62 * m - 57 * m == 15 * 60)
    yield "M1-L02-05-021", min((x - y) % 360 for x, y in perm([6 * 40, (60 + 40) / 2]))
    yield "M1-L02-05-022", one(
        sum((4 + i) % 7 == 6 for i in R(n + 31)) for n in (28, 29) if (n + 8) % 7 == 8 % 7
    )
    yield "M1-L02-05-023", next(i for i in range(1, 500) if palindrome(952 + i))
    yield "M1-L02-05-024", one(
        x for x in range(22, 31) if sum((x + i - 1) % 30 + 1 for i in R(10)) == 75
    )
    yield "M1-L02-05-025", sum(i % 12 == 0 or i % 15 == 0 for i in R(61))

    yield "M1-L02-08-001", [3, 7, 2, 5][:-2][-1]
    yield "M1-L02-08-002", sum(x // 2 if x % 2 == 0 else 1 for x in [2, 7, 4, 9])
    yield "M1-L02-08-003", sum(x > max([3, 5, 4, 8, 8, 6][:i]) for i, x in enumerate([5, 4, 8, 8, 6], 1))
    yield "M1-L02-08-004", ["Bắc", "Đông", "Nam", "Tây"][(1 + 2 - 1) % 4]
    yield "M1-L02-08-005", min(i + j for i, j in grid(7, 2) if 1 + 2 * i + 5 * j == 13)
    yield "M1-L02-08-006", ([6, 2, 9, 4][1:] + [7])[1]
    yield "M1-L02-08-007", swaplist([1, 2, 3, 4], [(0, 2), (2, 3)])[3]
    yield "M1-L02-08-008", rec([4], 4, lambda a: a[-1] + 3 - 5 * (a[-1] + 3 > 8))[-1]
    yield "M1-L02-08-009", movesline(2, [-1, -1, -1, 1, 1], 5)
    yield "M1-L02-08-010", discard(6)
    yield "M1-L02-08-011", switch([2, 0, 4, 3, 0, 5])
    yield "M1-L02-08-012", sum(bubble([4, 2, 5, 1, 3])[:2])
    yield "M1-L02-08-013", buttons(1, 7, lambda x: [x * 2, x - 1])
    yield "M1-L02-08-014", firstwalk(9, 9, (4 - 1 + 3, 4 + 2 - 4), (4, 4))
    yield "M1-L02-08-015", shelf_after([4, 2, 5, 4, 2]).index(1) + 1
    yield "M1-L02-08-016", rec([[6, 3, 8, 2, 5, 1]], 3, lambda a: a[-1][::2] + a[-1][1::2])[-1][1]
    yield "M1-L02-08-017", sum((i + 4 if i % 2 else i // 2) == 9 for i in R(20))
    yield "M1-L02-08-018", 28 - rec(
        [0], 8, lambda a: appendbox(a[-1], [3, 5, 2, 4, 7, 6, 1][len(a) - 1])
    )[-1]
    yield "M1-L02-08-019", shortways(2, 16)
    yield "M1-L02-08-020", sum(
        rec(
            [[1, 0, 1, 1, 0]],
            4,
            lambda a: [1] + [a[-1][i - 1] ^ a[-1][i + 1] for i in range(1, 4)] + [0],
        )[-1]
    )
    yield "M1-L02-08-021", fronts([1, 4, 6, 9], [2, 3, 7, 8], 5)
    yield "M1-L02-08-022", rec([(1, 1)], 30, lambda a: bounce(*a[-1]))[-1][0]
    yield "M1-L02-08-023", next(n for n in R(30) if sum(1 + (i % 3 == 0) for i in range(1, n + 1)) >= 25)
    yield "M1-L02-08-024", jobs([4, 6, 3, 5, 2])
    yield "M1-L02-08-025", cancel([1, 2, 2, 1, 3, 3, 4, 2, 2])
