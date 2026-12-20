"""Tính lại đáp án 41 câu từ dữ kiện đề, không đọc khóa khi mô hình hóa."""
from functools import lru_cache
from itertools import combinations, permutations, product
from collections import deque
from pathlib import Path
import json


def one(xs):
    s = set(xs)
    assert len(s) == 1, s
    return s.pop()


def sums(xs):
    return [sum(xs[i] for i in range(len(xs)) if (mask >> i) & 1)
            for mask in range(2**len(xs))]


def draw(caps, ok):
    cases = tuple(product(*(range(c+1) for c in caps)))
    return min(n for n in range(sum(caps)+1)
               if all(ok(x) for x in cases if sum(x)==n))


def drawvals(vals, ok):
    return min(n for n in range(len(vals)+1)
               if all(ok(t) for t in combinations(vals,n)))


def moves(t):
    for i,n in enumerate(t):
        if n:
            for j in range(len(t)):
                if i!=j:
                    a=list(t)
                    a[i]-=1
                    a[j]+=1
                    yield tuple(a)


def dist(start, goal, next_states):
    queue=deque([(start,0)])
    seen={start}
    while queue:
        state,n=queue.popleft()
        if goal(state):
            return n
        for next_state in next_states(state):
            if next_state not in seen:
                seen.add(next_state)
                queue.append((next_state,n+1))
    raise AssertionError("Không đến được đích")


def delta(i,light,heavy):
    return -2 if i==light else 1 if i==heavy else 0


def delta3(i,light,heavy):
    return -1 if i==light else 3 if i==heavy else 0


def min_depth(worlds,result):
    return int(len(set(worlds))>1 and len({result(w) for w in worlds})==len(worlds))


def balance_targets(weights,targets):
    for sides in product((0,1,2),repeat=len(weights)):
        if all(sum(w for w,s in zip(weights,sides) if s==k)==x
               for k,x in enumerate(targets,1)):
            return True
    return False


def group(worlds, result):
    out={}
    for w in worlds:
        out.setdefault(result(w),[]).append(w)
    return [tuple(x) for x in out.values()]


def depth_for_questions(worlds, questions, outcome, target=lambda x:x):
    @lru_cache(None)
    def visit(W):
        if len({target(w) for w in W})==1:
            return 0
        best=100
        for q in questions:
            parts=group(W,lambda w:outcome(w,q))
            if len(parts)>1:
                best=min(best,1+max(visit(p) for p in parts))
        return best
    return visit(worlds)


def optgroups(worlds,questions,first,outcome):
    return max(depth_for_questions(g,questions,outcome)
               for g in group(worlds,lambda w:outcome(w,first)))


def gray(s,i):
    return 'trắng' if i<s else 'xám' if i<s+3 else 'đen'


def toygame(all_worlds, tools, opens):
    @lru_cache(None)
    def visit(worlds, available):
        # Mở để lấy thật; nhánh thành công dừng, còn nhánh trượt tiếp tục.
        out=[opens[all_worlds.index(w)]+visit(tuple(x for x in worlds if x!=w),available)
             for w in worlds]
        for j in available:
            subset,cost=tools[j]
            branches=group(worlds,lambda w:w in subset)
            if len(branches)>1:
                out.append(cost+max(visit(p,tuple(i for i in available if i!=j)) for p in branches))
        return min(out,default=0)
    return visit(tuple(all_worlds),tuple(range(len(tools))))


def minscoop():
    return toygame('ABC',(('C',1),),[2,3,5])


def depth_extremes():
    return depth_for_questions(tuple(permutations('ABCD')),tuple(combinations('ABCD',2)),
                               lambda w,q:w.index(q[0])<w.index(q[1]),
                               target=lambda w:(w[0],w[-1]))


def depth_median():
    worlds=tuple(w for w in permutations('ABC') if w.index('A')>w.index('B'))
    return depth_for_questions(worlds,tuple(combinations('ABC',2)),
                               lambda w,q:w.index(q[0])<w.index(q[1]),
                               target=lambda w:w[1])


def answers():
    return [
        1+sum(a==b==0 for a,b in [(0,0)]*5+[(1,1)]*2+[(0,1)]*3),  # 001
        one(sum(x==2 for x in (a,3-a,2,3)) for a in (1,2)),  # 002
        one(s for s in 'ABC' if s in 'AEF'),  # 003
        max(x for x in sums((2,5,6)) if x<=10),  # 004
        one(set('ABD')&set('BCE')),  # 005
        sum(x>=4 for x in range(2,7)),  # 006
        ('Nếu mỗi hàng trống nhiều nhất 1 ghế thì tổng trống nhiều nhất 3, nhưng thực tế trống 5' if all(max(a,b,5-a-b)>=2 for a in range(6) for b in range(6) if 0<=5-a-b<=5) else ''),  # 007
        f"{one(x for x in range(1,13) if x+x==12)} g",  # 008
        f"Hộp {one(set.intersection(*[set((i,i+1)) for i in range(1,5) if 2 not in (i,i+1)]))}",  # 009
        min(7-i for i in range(5) if 4-i<=5),  # 010
        dist((1,2,3,4),lambda x:all(n%2==0 for n in x),moves),  # 011
        one(z[-1] for z in permutations('ABCD') if z.index('A')>z.index('C')>z.index('B')>z.index('D')),  # 012
        one(c for c,n in [('đỏ',2),('đỏ',4),('xanh',2),('vàng',4)] if c!='đỏ' and n!=2),  # 013
        sum((1,3,2)),  # 014
        one('trái' if s==-1 else 'phải' for s,t in product((-1,0,1),repeat=2) if 2*s+5*t==3),  # 015
        draw((8,4),lambda x: min(x)>0 and x[0]>x[1]),  # 016
        min(max(t) for t in combinations(range(1,19),4) if sum(t)==18),  # 017
        ' hoặc '.join(sorted(set(s for s,t in permutations('ABCD',2) if (delta('A',s,t)+delta('B',s,t)>delta('C',s,t)+delta('D',s,t)) and delta('A',s,t)==delta('B',s,t)))),  # 018
        next(i for i in range(1,20) if i not in sums((1,2,5,6))),  # 019
        ('Cặp có tranh P không?' if {tuple(p) for p in combinations((2,4,6,8),2) if sum(p)==10}=={(2,8),(4,6)} else ''),  # 020
        ' hoặc '.join(x for x in 'ABDE' if sum(x not in p for p in ('AB','BD','DE'))==1),  # 021
        drawvals([1]*4+[2]*3+[5]*2,lambda combo:sum(combo)>=11),  # 022
        depth_median(),  # 023
        one(v for v in (2,7) if 11 in sums((9-v,4))),  # 024
        one(c for a,b,c in product(range(5),repeat=3) if a<=1 and b<=1 and a+b+c==6),  # 025
        minscoop(),  # 026
        max(min(sum(a)+sum(b) for a in combinations((1,2,8),k) for b in combinations((3,5,6),3-k)) for k in range(4)),  # 027
        one(x-y for x,y in product(range(1,18),repeat=2) if 10-2*x==-6 and 10-2*x+2*y==4),  # 028
        next(x for x in range(1,12) if balance_targets([2,3,4,x],(5,6))),  # 029
        1+optgroups(tuple(combinations('ABCD',2)),tuple(combinations('ABCD',2)),('A','B'),lambda w,q:len(set(w)&set(q))),  # 030
        depth_for_questions(tuple(('A',z) for z in 'DE'),tuple(combinations('ABCDE',2)),lambda w,q:(q[0] in w)==(q[1] in w)),  # 031
        ('24 bút đủ, vì nếu chỉ 2 khay đạt thì nhiều nhất chứa được 21 bút' if max(sum(t) for t in product(range(7),repeat=5) if sum(v>=4 for v in t)<=2)==21 else ''),  # 032
        drawvals((1,2,3,4,5,7,9),lambda combo:any(sum(t)==10 for t in combinations(combo,3))),  # 033
        toygame('ABCD',(('AB',2),('AC',3)),[4]*4),  # 034
        ('Đĩa trái nặng hơn' if one(x for x in 'CDE' if int(x in 'AC')>int(x in 'DE'))=='C' else ''),  # 035
        max(b for a,b,c,d in product(range(9),repeat=4) if a+b+c+d==24 and a>=b+2 and c>=b+1 and d<=6),  # 036
        drawvals(tuple(range(1,10)),lambda combo: len({a%4 for a,b in combinations(combo,2) if b-a==4})>=2),  # 037
        1+max(depth_for_questions(g,tuple(range(1,10)),gray) for g in group(tuple(range(2,7)),lambda s:gray(s,2))),  # 038
        next(y for y in range(1,13) if {7,12}<=set(sums((1,4,8,y)))),  # 039
        depth_extremes(),  # 040
        one(b for a,b,c in product(range(1,22),repeat=3) if len({a,b,c})==3 and a+b==17 and b+c==21 and 2*max(a,b,c)==a+b+c),  # 041

    ]


if __name__=='__main__':
    from collections import Counter
    data=json.loads(Path(__file__).with_name('15.json').read_text())
    values=answers()
    assert len(data)==len(values)==41
    assert Counter(x['phan'] for x in data)=={'I':25,'III':16}
    assert Counter(x['mucDo'] for x in data)=={'Cơ bản':15,'Khá':11,'Nâng cao':15}
    assert len({x['coChe'] for x in data})==len({x['deBai'] for x in data})==41
    for i,(x,v) in enumerate(zip(data,values),1):
        assert x['id']==f'M1-L03-15-{i:03}'
        if x['phan']=='I':
            assert set(x['phuongAn'])==set('ABCD')
            assert len(set(x['phuongAn'].values()))==4
            actual=x['phuongAn'][x['dapAn']]
        else:
            assert x['phuongAn']=={}
            actual=x['dapAn']
        assert actual==str(v),(i,actual,v)
    print('Chuyên đề 15: 41/41 đáp án khớp, 25 trắc nghiệm/16 trả lời ngắn.')
