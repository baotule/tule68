"""Kiểm độc lập 34 đáp án: đếm ô, tọa độ, bảng nhỏ và duyệt phương án."""
from collections import deque
from itertools import combinations, permutations, product
from pathlib import Path
import json

rows=json.loads(Path(__file__).with_name('13.json').read_text())
def check(i,a):
    q=rows[i-1]; ref=q['phuongAn'].get(q['dapAn'],q['dapAn'])
    assert str(a)==ref,(q['id'],a,ref)

dirs=((1,0,0),(-1,0,0),(0,1,0),(0,-1,0),(0,0,1),(0,0,-1))
def box(x,y,z):
    return set(product(range(x),range(y),range(z)))
def coords(h):
    return {(x,y,z) for y,row in enumerate(h) for x,n in enumerate(row) for z in range(n)}
def surf(c,ds=dirs):
    return sum((x+u,y+v,z+w) not in c for x,y,z in c for u,v,w in ds)
def maxima(h):
    return tuple(map(max,zip(*h))),tuple(map(max,h))
def shapes(xmax,ymax,min_h=0):
    options=[range(min_h,min(x,y)+1) for y in ymax for x in xmax]
    m=len(xmax)
    for ns in product(*options):
        matrix=[ns[y:y+m] for y in range(0,len(ns),m)]
        if maxima(matrix)==(xmax,ymax):
            yield matrix
def neg(v):return tuple(-x for x in v)
def faces(grid):
    cells={p:name for name,p in grid.items()}
    p=next(iter(cells));frame={p:((1,0,0),(0,1,0),(0,0,1))}
    todo=[p]
    for x,y in todo:
        r,d,n=frame[x,y]
        for u,v,f in [(1,0,(neg(n),d,r)),(-1,0,(n,d,neg(r))),(0,1,(r,neg(n),d)),(0,-1,(r,n,neg(d)))]:
            p=x+u,y+v
            if p in cells and p not in frame: frame[p]=f;todo.append(p)
    normals={name:frame[p][2] for p,name in cells.items()}
    assert len(set(normals.values()))==6
    return normals
def adjoining(a,b):
    return sum(x*y for x,y in zip(a,b))==0

check(1,len(coords([[2,0,1],[1,3,2]])))
check(2,13-len({(x,0,2) for x in range(5)}|{(x,0,z) for x in (0,4) for z in range(2)}))
check(3,sum(z==2 for _,_,z in coords([[3,1,4],[2,3,0]])))
check(4,len({(x,y) for x,y,_ in coords([[0,2,1],[1,0,3],[0,4,0]])}))
check(5,1+max(z for x,_,z in coords([[2,1,0],[0,4,3]]) if x==1))
check(6,surf(box(4,1,1)))
check(7,sum(z==0 for _,_,z in coords([[2,0,2],[3,1,0]])))
cross={**{k:(i,0) for i,k in enumerate('ABCD')},'E':(1,-1),'F':(1,1)}
frame=faces(cross)
check(8,next(k for k in frame if frame[k]==neg(frame['A'])))
h=[[0,2],[3,2]]
check(9,sum((x,y,z+1) not in coords(h) for x,y,z in coords(h)))
check(10,len(box(2,2,3)-coords([[1,3],[0,3]])))
h=[[1,3,0],[4,2,1]];c=coords(h)
check(11,sum(y==1 and (x,0,z) not in c for x,y,z in c))
c=box(2,2,2);check(12,28+surf(c-{(0,0,0)})-surf(c))
h=[[1,3,0,2],[0,1,2,1]]
check(13,sum(abs(row[j]-row[3-j]) for row in h for j in range(2)))
check(14,surf(coords([[2,1],[0,2]]),dirs[:4]))
check(15,sum((x==0) != (y==0) for x,y,z in box(5,3,4)))
f=faces({'A':(0,0),'B':(1,0),'C':(2,0),'D':(1,-1),'E':(1,-2),'F':(1,1)})
candidates=['A, B và D','A, C và F','D, E và F','B, C và E']
check(16,next(o for o in candidates if all(adjoining(f[a],f[b]) for a,b in combinations([x for x in o if x in f],2))))
h=[[2,1,1],[1,1,0]]
check(17,next(label for x,label in enumerate(['Bên trái','Chính giữa','Bên phải']) if h[1][x] and h[1][x]+1<=max(h[0][x],h[1][x])))
cells=set(product(range(3),repeat=2))-{(0,0),(1,1),(2,2)}
dom=[{a,b} for a,b in combinations(cells,2) if sum(abs(x-y) for x,y in zip(a,b))==1]
check(18,max(k for k in range(1,4) if any(len(set.union(*xs))==2*k for xs in combinations(dom,k))))
check(19,surf(box(2,3,3)-{(x,0,2) for x in range(2)}))
check(20,surf(box(4,2,2)))
check(21,min(sum(map(sum,h)) for h in shapes((3,3,1),(3,2,2))))
h=[[2,1,4],[1,3,2],[2,2,1]];c=coords(h)
check(22,sum(sum((x,yy,z) in c for yy in range(3))==1 for x,y,z in c))
check(23,surf(box(3,3,3)-{(1,1,z) for z in range(3)}))
start=(0,0,0)
pts=list(box(2,2,2))
adj={p:[q for q in pts if sum(a!=b for a,b in zip(p,q))==1] for p in pts}
edges={frozenset((u,v)):i for i,(u,v) in enumerate((a,b) for a,b in combinations(pts,2) if b in adj[a])}
def cycle(u=start,taken=0):
    n=taken.bit_count() if u==start else -1
    for v in adj[u]:
        b=1<<edges[frozenset((u,v))]
        if not b&taken:n=max(n,cycle(v,taken|b))
    return n
check(24,cycle())
net={**{k:(i,0) for i,k in enumerate('ABCD')},'E':(1,-1),'F':(2,1)}
p=set(net.values())
check(25,sum((x+u,y+v) not in p for x,y in p for u,v,w in dirs[:4])//2)
check(26,sum(sum(map(sum,h))==8 for h in shapes((3,2),(3,2),1)))
check(27,sum((x in (0,3))+(y==0)+(z==3)==2 for x,y,z in box(4,4,4)))
check(28,sum(y in (1,2) and ((x in (0,4))+(z in (0,3))==1) for x,y,z in box(5,4,4)))
net={**{k:(i,0) for i,k in enumerate('ABCD')},'E':(0,-1),'F':(2,1)}
f=faces(net)
check(29,sum(all(adjoining(f[u],f[v]) for u,v in zip('E'+''.join(seq),''.join(seq)+'F')) for seq in permutations('ABCD')))
s=(3,0,3,0,0,0);que=deque([(s,0)]);seen={s}
while que:
    s,n=que.popleft()
    if s==(1,)*6:check(30,n);break
    for x,height in enumerate(s):
        if not height:continue
        for y in range(6):
            if abs(x%3-y%3)+abs(x//3-y//3)!=1:continue
            t=list(s);t[x]-=1;t[y]+=1;t=tuple(t)
            if t not in seen:seen.add(t);que.append((t,n+1))
else: raise AssertionError('no endpoint')
check(31,min(2*surf(box(*parts)) for parts in [(3,4,3),(6,2,3)]))
below={(1,1),(1,2),(2,1),(2,3),(3,2),(3,3)}
upper={(c,4-r) for r,c in [(1,1),(1,2),(2,3),(3,2)]}
check(32,len(below-upper))
numbers=dict(zip('ABCDEF',(2,3,5,7,11,13)))
check(33,max(sum(numbers[x] for x in trio) for trio in combinations(numbers,3)
             if all(adjoining(f[a],f[b]) for a,b in combinations(trio,2))))
c=coords([[1,2,3,2]])
check(34,sum(sum((x+u,y+v,z+w) not in c and not (z==0 and w==-1) for u,v,w in dirs)==2 for x,y,z in c))
print('34/34 đáp án hình không gian đã kiểm.')
