"""Mô hình nhỏ cho các phép kiểm, không đọc đề, đáp án hoặc lời giải."""

from collections import Counter, deque
from functools import cache
from itertools import combinations as comb, permutations as perm, product
from math import prod
from operator import add, sub, mul, truediv

R = range
ops = dict(cộng=add, trừ=sub, nhân=mul, chia=truediv)


def grid(n, k):
    return product(range(n), repeat=k)


def one(values):
    (x,) = set(values)
    return x


def number(a):
    return int("".join(map(str, a)))


def rec(a, n, f):
    while len(a) < n:
        a.append(f(a))
    return a


def stop(x, f, more):
    while more(x):
        x = f(x)
    return x


def tower(a, *ops):
    for i in R(len(a) - 1):
        op = ops[min(i, len(ops) - 1)] if ops else add
        a = [op(x, y) for x, y in zip(a, a[1:])]
    return a[0]


def latin(n):
    for rows in product(perm(range(1, n + 1)), repeat=n):
        if all(len(set(c)) == n for c in zip(*rows)):
            yield sum(rows, ())


@cache
def sudoku():
    return [
        a for a in latin(4) if all(len(set(a[j : j + 2] + a[j + 4 : j + 6])) == 4 for j in (0, 2, 8, 10))
    ]


def magic():
    for a in perm(range(1, 10)):
        if (
            all(sum(a[i : i + 3]) == sum(a[i // 3 :: 3]) == 15 for i in [0, 3, 6])
            and sum(a[::4]) == sum(a[2:7:2]) == 15
        ):
            yield a


def op(x, y, z):
    return one(k for k, f in ops.items() if f(x, y) == z)


def ring(t):
    for x in R(t[0] + 1):
        a = [x]
        for s in t:
            a.append(s - a[-1])
        if min(a) >= 0 and a[0] == a[-1]:
            yield a[:-1]


def values(a, orders):
    for order in orders:
        v = a[0]
        for k, x in zip(order, a[1:]):
            v = ops[k](v, x)
            if v < 0 or v != int(v):
                break
        else:
            yield v


def wins(n, moves):
    return [m for m in moves if m <= n and not wins(n - m, moves)]


def norepeat(n, moves, last=None):
    return [m for m in moves if m != last and m <= n and not norepeat(n - m, moves, m)]


def doublemoves(n, limit):
    return [m for m in range(1, min(n, limit) + 1) if not doublemoves(n - m, 2 * m)]


def track(n, end, moves, banned):
    return [
        m for m in moves if n + m <= end and n + m not in banned and not track(n + m, end, moves, banned)
    ]


@cache
def twoheap(x, y, both=True):
    return [
        (i, j)
        for i in R(x + 1)
        for j in R(y + 1)
        if i + j and (not i * j or (both and i == j)) and not twoheap(x - i, y - j, both)
    ]


def ends(a, turn):
    if not a:
        return 0
    return (max if turn else min)(
        v * turn + ends(b, not turn) for v, b in [(a[0], a[1:]), (a[-1], a[:-1])]
    )


def redfinal(x, y):
    if x + y == 1:
        return {x}
    result = set()
    if x >= 2:
        result.update(redfinal(x - 2, y + 1))
    if y >= 2 or x * y:
        result.update(redfinal(x, y - 1))
    return result


def mergevals(a, f):
    if len(a) == 1:
        yield a[0]
    for i, j in comb(R(len(a)), 2):
        b = tuple(x for k, x in enumerate(a) if k not in (i, j))
        yield from mergevals(b + (f(a[i], a[j]),), f)


def bfs(start, neighbors):
    seen = {start}
    queue = deque([(start, 0)])
    while queue:
        x, d = queue.popleft()
        yield x, d
        for y in neighbors(x):
            if y not in seen:
                seen.add(y)
                queue.append((y, d + 1))


def masks(n, k):
    return [sum(1 << i for i in p) for p in comb(R(n), k)]


def reachbits(n, k):
    return {bin(x).count("1") for x, _ in bfs(0, lambda a: [a ^ b for b in masks(n, k)])}


def dist(a, b, m):
    return next(d for x, d in bfs(a, lambda t: [t ^ v for v in m]) if x == b)


def flips(n, k, b):
    return dist(0, b, masks(n, k))


def swaps(start, end):
    def moves(s):
        return [s[:i] + s[i : i + 2][::-1] + s[i + 2 :] for i in R(len(s) - 1)]

    return next(d for x, d in bfs(start, moves) if x == end)


def near(r, c, p, banned=()):
    i, j = p
    return {
        (x, y)
        for x, y in [(i - 1, j), (i + 1, j), (i, j - 1), (i, j + 1)]
        if 0 <= x < r and 0 <= y < c and (x, y) not in banned
    }


def walk(r, c, n):
    s = {(0, 0)}
    for _ in R(n):
        s = set().union(*(near(r, c, p) for p in s))
    return s


def firstwalk(r, c, p, q, banned=()):
    return next(d for x, d in bfs(p, lambda u: near(r, c, u, banned)) if x == q)


def packing(shapes):
    @cache
    def best(i, used):
        if i == len(shapes):
            return 0
        a = best(i + 1, used)
        if not shapes[i] & used:
            a = max(a, 1 + best(i + 1, used | shapes[i]))
        return a

    return best(0, 0)


def domino(r, c, banned=()):
    cells = set(R(r * c)) - set(banned)
    return packing(
        [(1 << x) + (1 << y) for x, y in comb(cells, 2) if divmod(y, c) in near(r, c, divmod(x, c))]
    )


def mincover(sets, target):
    return next(
        k for k in range(1, len(sets) + 1) if any(set().union(*s) == target for s in comb(sets, k))
    )


def cover(r, c):
    cells = set(product(R(r), R(c)))
    return mincover([{(i, j) for i, j in cells if i == a or j == b} for a, b in cells], cells)


def crosscover():
    return mincover([near(3, 3, x) | {x} for x in grid(3, 2)], set(grid(3, 2)))


def blocks():
    return mincover(
        [{(x, y) for x, y in grid(3, 2) if x <= i <= x + 1 and y <= j <= y + 1} for i, j in grid(4, 2)],
        set(grid(3, 2)),
    )


def edges(s):
    return s.split()


def odd(s):
    return {x for x, n in Counter("".join(edges(s))).items() if n % 2}


def starts(s):
    def trail(x, e):
        return not e or any(
            trail(p.replace(x, ""), e[:i] + e[i + 1 :]) for i, p in enumerate(e) if x in p
        )

    return {x for x in "".join(edges(s)) if trail(x, edges(s))}


def strokes(s):
    return min(
        k
        for k in range(1, len(edges(s)) + 1)
        if any(
            all(starts(" ".join(p for i, p in enumerate(edges(s)) if g[i] == j)) for j in R(k))
            for g in grid(k, len(edges(s)))
        )
    )


def colors(s):
    v = sorted(set("".join(edges(s))))
    return next(
        k
        for k in range(1, len(v) + 1)
        if any(all(p[v.index(a)] != p[v.index(b)] for a, b in edges(s)) for p in grid(k, len(v)))
    )


def connected(v, e):
    return len(
        list(bfs(next(iter(v)), lambda x: [a if b == x else b for a, b in e if x in (a, b)]))
    ) == len(v)


def safegraph(n):
    return next(
        k
        for k in range(1, n * n)
        if any(all(connected(R(n), set(es) - {p}) for p in es) for es in comb(comb(R(n), 2), k))
    )


def mst(s):
    v = set("".join(x[:2] for x in edges(s)))
    return min(
        sum(int(x[2:]) for x in es)
        for k in range(1, len(edges(s)) + 1)
        for es in comb(edges(s), k)
        if connected(v, [x[:2] for x in es])
    )


def paths(s, p="A", end="D"):
    if p[-1] == end:
        return [p]
    return [q for e in edges(s) if p[-1] in e for x in e if x not in p for q in paths(s, p + x, end)]


def short(s, start, end):
    weights = {frozenset(e[:2]): int(e[2:]) for e in edges(s)}
    return min(
        sum(weights[frozenset(t)] for t in zip(p, p[1:]))
        for p in paths(" ".join(e[:2] for e in edges(s)), start, end)
    )


def rounds(n):
    e = list(comb(R(n), 2))
    return next(
        k
        for k in range(1, len(e) + 1)
        if any(
            all(p[i] != p[j] or set(e[i]).isdisjoint(e[j]) for i, j in comb(R(len(e)), 2))
            for p in grid(k, len(e))
        )
    )


def gridpaths(r, c, p=((0, 0),)):
    i, j = p[-1]
    if (i, j) == (r - 1, c - 1):
        yield p
    if i < r - 1:
        yield from gridpaths(r, c, p + ((i + 1, j),))
    if j < c - 1:
        yield from gridpaths(r, c, p + ((i, j + 1),))


def routes(r, c, banned):
    return sum(set(banned).isdisjoint(p) for p in gridpaths(r, c))


def jump(i):
    if i >= 6:
        return int(i == 6)
    return jump(i + 1) + jump(i + 2) + (i == 2)


def palindrome(m):
    s = "%02d%02d" % divmod(m, 60)
    return s == s[::-1]


def swaplist(s, pairs):
    for i, j in pairs:
        s[i], s[j] = s[j], s[i]
    return s


def movesline(x, commands, n):
    k = 0
    for d in commands:
        if 1 <= x + d <= n:
            x += d
            k += 1
    return k


def discard(n):
    a = deque(range(1, n + 1))
    while len(a) > 1:
        a.popleft()
        a.rotate(-1)
    return a[0]


def bubble(s):
    for i in range(1, len(s)):
        s[i - 1 : i + 1] = sorted(s[i - 1 : i + 1])
    return s


def buttons(a, b, neighbors):
    return next(d for x, d in bfs(a, lambda v: [w for w in neighbors(v) if w >= 0]) if x == b)


def appendbox(s, x):
    return x if s + x > 10 else s + x


def shortways(x, y):
    a = [x]
    while y not in a:
        a = [z for v in a for z in (v + 3, v * 2) if z <= y]
        assert a
    return a.count(y)


def fronts(a, b, n):
    for _ in R(n):
        min(a, b).pop(0)
    return a[0] * b[0]


def bounce(x, d):
    return (x + d, d) if 1 <= x + d <= 6 else (x, -d)


def jobs(a):
    t = [0, 0]
    for n in a:
        t[t.index(min(t))] += n
    return max(t)


def cancel(a):
    stack = []
    for x in a:
        if stack and stack[-1] == x:
            stack.pop()
        else:
            stack.append(x)
    return sum(stack)


def tileholes():
    shapes = [
        {i + step * j for j in R(3)}
        for step in (1, 4)
        for i in R(16)
        if (i % 4 if step == 1 else i // 4) < 2
    ]
    return len({one(set(R(16)) - set.union(*p)) for p in comb(shapes, 5) if len(set.union(*p)) == 15})


def pairswin(mask, n):
    return [i + 1 for i in R(n - 1) if not mask & (3 << i) and not pairswin(mask | (3 << i), n)]


def switch(a):
    v = 1
    op = add
    for x in a:
        if x:
            v = op(x, v)
        else:
            op = mul if op == add else add
    return v


def goalgame(cards, need):
    return [x for x in cards if x >= need or not goalgame(set(cards) - {x}, need - x)]


def wrong_flag():
    """Thử sửa đúng một lá rồi kiểm ba nhóm có giống nhau không."""
    flags = "VĐVX" + "VĐXX" + "VĐVX"
    for i, old in enumerate(flags):
        for new in "VĐX":
            fixed = flags[:i] + new + flags[i + 1:]
            if old != new and fixed[:4] == fixed[4:8] == fixed[8:]:
                yield i + 1


def x_pattern(n):
    return sum(i == j or i + j == n - 1 for i, j in grid(n, 2))


def tower_five():
    positions = set()
    for a, b, c, d, e, f in perm(range(1, 7)):
        if d > max(a, b) and e > max(b, c) and f > max(d, e):
            positions.add((a, b, c, d, e, f).index(5))
    return len(positions)


def valid_row_swaps():
    rows = [(1, 2, 3, 4), (3, 4, 1, 2), (2, 1, 4, 3), (4, 3, 2, 1)]
    return sum(sum(swaplist(rows.copy(), [(i, j)]), ()) in sudoku() for i, j in comb(R(4), 2))


def return_walks(position, steps):
    if steps == 0:
        return int(position == (0, 0))
    return sum(return_walks(p, steps - 1) for p in near(3, 3, position))


def even_finish(left, taken, an):
    if not left:
        return taken % 2 == 0
    # An cần một nước thắng, còn khi Bình đi thì phải chịu được mọi nước đáp.
    return (any if an else all)(
        even_finish(left - n, taken + n if an else taken, not an)
        for n in (1, 2) if n <= left
    )


def even_openings():
    wins = tuple(n for n in (1, 2) if even_finish(4 - n, n, False))
    return {
        (): "Không có cách nào",
        (1,): "Chỉ lấy 1 viên",
        (2,): "Chỉ lấy 2 viên",
        (1, 2): "Lấy 1 hay 2 viên đều được",
    }[wins]


def imitate(order):
    a, b = [5, 9, 2, 8, 6], [4, 2, 7, 3, 4]
    return sum(a.pop(side) - b.pop(side) for side in order)


def paper_regions():
    # Dùng các đỉnh của hình vuông, hai trung điểm và giao điểm ở giữa.
    # Một miền thêm cho mỗi cạnh khép chu trình trong đồ thị liên thông.
    border = edges("AB BC CD DE EF FA")
    cuts = edges("AG GD BG GE CG GF")
    graph = border + cuts
    vertices = set("".join(graph))
    assert connected(vertices, graph)
    return len(graph) - len(vertices) + 1


def reading_times():
    # Các khoảng nửa mở gồm các phút thực sự đọc, tính từ 8 giờ.
    for duration in range(1, 51):
        first = set(R(duration))
        last = set(range(50 - duration, 50))
        for start in range(1, 50 - duration):
            middle = set(range(start, start + duration))
            if len(first & middle) == 5 and len(middle & last) == 8 and not first & middle & last:
                yield duration


def shelf_after(reads):
    books = list(range(1, 7))
    for book in reads:
        books.remove(book)
        books.insert(0, book)
    return books
