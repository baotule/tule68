"""Tính lại đáp án M1 lô 03, 07 từ dữ kiện đề và đối chiếu với câu đã lưu."""
from collections import Counter
from functools import lru_cache
from itertools import combinations, permutations, product
import json
from pathlib import Path

def subsets(values):
    for n in range(len(values)+1):
        yield from combinations(values,n)

def numbers(seq):
    return int(''.join(map(str,seq)))

def swap(seq,a,b):
    t=list(seq)
    t[a],t[b]=t[b],t[a]
    return t

def batches(total, cap):
    """Các cách chia có thứ tự, mỗi nhóm ít nhất một đơn vị."""
    if total==0:
        yield ()
    else:
        for size in range(1, min(total,cap)+1):
            for rest in batches(total-size,cap):
                yield (size,*rest)

def check_rooms():
    times=((0,30),(15,45),(30,60))
    for rooms in range(1,4):
        if any(all(seats[i]!=seats[j] or max(times[i][0],times[j][0])>=min(times[i][1],times[j][1])
                   for i,j in combinations(range(3),2))
               for seats in product(range(rooms),repeat=3)):
            return rooms
    raise AssertionError

def scan_fronts():
    vals=[]
    for order in permutations(range(6)):
        if any(order.index(i)>order.index(i+3) for i in range(3)):
            continue
        finish=[0]*6
        time=0
        for i in order:
            start=max(time,finish[i-3]+4) if i>=3 else time
            finish[i]=start+([2,3,5][i] if i<3 else 1)
            time=finish[i]
        vals.append(time)
    return min(vals)

def package_cost():
    best=100
    for choices in product(range(3),repeat=3):
        bins=[sum(w for w,k in zip((2,3,4),choices) if k==j) for j in range(3)]
        if max(bins)<=6:
            best=min(best,sum(5+4*((b+1)//2) for b in bins if b))
    return best

def fill_then_label():
    best=100
    for a in range(6):
        releases=sorted([3*i for i in range(1,a+1)]+[3*i for i in range(1,6-a)])
        time=0
        for finish in releases:
            time=max(time,finish)+2
        best=min(best,time)
    return best

def ship():
    # Giao ít nhất 2 chuyến và có thể nhiều hơn; thử tất cả phân hoạch nguyên
    # không phân biệt thứ tự chuyến vì các chuyến dùng chung mức phí.
    def partitions(left,limit=10):
        if not left:
            yield ()
        for n in range(1,min(limit,left)+1):
            for rest in partitions(left-n,n):
                yield (n,*rest)
    return min(6*len(a)-5*min(2,sum(s==9 for s in a)) for a in partitions(19))

def solve():
    times=(3,4,5)
    line=(2,6,3,5,1,4,3)
    out=[
        # 01–08 (Cơ bản, trắc nghiệm)
        min(numbers(swap((5,4,1),a,b)) for a,b in combinations(range(3),2)),
        max(len(a) for a in subsets(tuple(range(1,9))) if all(y-x>=2 for x,y in zip(a,a[1:]))),
        max(sum(a) for a in subsets(tuple(range(1,10))) if not ({2,8}<=set(a) or {4,6}<=set(a))),
        min(3*12,8+3*9),
        min((bottom-top+1)*(right-left+1)
            for top in range(1,7) for bottom in range(top,7)
            for left in range(1,9) for right in range(left,9)
            if all(top<=y<=bottom and left<=x<=right for y,x in ((2,3),(6,5),(4,8)))),
        check_rooms(),
        min(n for n in range(1,16) if sum(2 for _ in range(n) for _ in range(2))>=15),
        min(24+24+11-6,49),
        # 09–13 (Cơ bản, trả lời ngắn)
        min(sum(a) for a in combinations(range(1,25),3) if a[0]*a[1]*a[2]==24 and 2 in a),
        max(numbers(a) for a in permutations((2,4,5,7)) if any(p==(2,7) for p in zip(a,a[1:]))),
        7+2*sum(i%3==0 for i in range(1,7)),
        max(a for a in range(1,9) if 12%a==0 and 8%a==0),
        max(b for a in range(2,17) for b in range(a,17) if a*b==16),
        # 14–18 (Khá, trắc nghiệm)
        min(2*(20+6), 6+20+6),
        min(9+3*len(a) for a in batches(9,6)),
        max(a+b for a,b in product(range(10),repeat=2) if b>=2 and 2*a+3*b==18),
        min((w+2)*(h+4) for w,h in ((8,6),(6,8))),
        max(len(a) for a in subsets(tuple(n for n in range(1,10) if n%2==0 or n%3==0)) if sum(a)%6==0),
        # 19–22 (Khá, trả lời ngắn)
        min(sum(x<10-x and 10-x in a for x in a) for a in combinations((1,2,3,4,6,7,8,9),6)),
        max(len(a) for a in subsets((1,2,2,3,4,4,6)) if sum(a)<=15),
        max(35-w*h for w in range(1,8) for h in range(1,6) if w*h>=20 and (w*h)%5),
        max(len(a) for n in range(1,4) for a in permutations(range(3),n)
            if sum(times[i] for i in a)+n-1<=12 and not (0 in a and 1 in a and a.index(0)>a.index(1))),
        # 23–30 (Nâng cao, trắc nghiệm)
        min(a+b+(5 if i or j else 0) for i,a in enumerate((11,8)) for j,b in enumerate((18,15))),
        min(sum(a==b for a,b in zip(word,word[1:]))
            for spots in combinations(range(9),5)
            for slot in range(10)
            for red_blue in [tuple('R' if i in spots else 'B' for i in range(9))]
            for word in [red_blue[:slot]+('Y','Y','Y')+red_blue[slot:]]),
        scan_fronts(),
        max(len(a) for a in subsets(tuple(range(1,13)))
            if 6 in a and not any(2*x in a for x in a)),
        min(sum(a!=b for a,b in zip(schedule,schedule[1:]))
            for schedule in product('ST',repeat=8)
            if schedule[0]==schedule[4]=='S' and schedule[2]==schedule[7]=='T' and schedule.count('T')==4),
        min(2*(c*w+r*h) for w,h in ((2,3),(3,2)) for c,r in product(range(1,7),repeat=2) if c*r==6),
        package_cost(),
        max(b for a,b in product(range(1,29),repeat=2) if b<a and 3*a+2*b==28),
        # 31–35 (Nâng cao, trả lời ngắn)
        fill_then_label(),
        max((r1-r0+1)*(c1-c0+1)
             for r0 in range(1,6) for r1 in range(r0,6)
             for c0 in range(1,7) for c1 in range(c0,7)
             if not (r0<=2<=r1 and c0<=3<=c1)),
        ship(),
        max(len(a) for a in subsets((1,2,4,5,6,7,8,9))
             if all(n in (1,2,5,7) or any(d>1 and d<n and n%d==0 for d in a) for n in a)),
        max(min(sum(line[:i]),sum(line[i:j]),sum(line[j:])) for i,j in combinations(range(1,len(line)),2)),
    ]
    return out

def check():
    rows=json.loads(Path(__file__).with_name('07.json').read_text())
    values=solve()
    assert len(rows)==len(values)==35
    assert Counter((q['mucDo'],q['phan']) for q in rows)=={
        ('Cơ bản','I'):8,('Cơ bản','III'):5,
        ('Khá','I'):5,('Khá','III'):4,
        ('Nâng cao','I'):8,('Nâng cao','III'):5}
    assert len({q['coChe'] for q in rows})==35
    for i,(q,v) in enumerate(zip(rows,values),1):
        assert q['id']==f'M1-L03-07-{i:03}'
        if q['phan']=='I':
            assert set(q['phuongAn'])==set('ABCD') and len(set(q['phuongAn'].values()))==4
            got=q['phuongAn'][q['dapAn']]
        else:
            assert not q['phuongAn']
            got=q['dapAn']
        assert got==str(v),(q['id'],got,v)
    print('07: 35/35 đáp án từ phép tính/liệt kê khớp; đúng ma trận.')

if __name__=='__main__':
    check()
