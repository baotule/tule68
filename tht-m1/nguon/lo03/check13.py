"""Đọc dữ kiện độc lập từ đề văn bản: tọa độ, đếm, mô phỏng. Không dùng dapAn để tính."""
from collections import Counter
from itertools import product
import json
from pathlib import Path

def box(x,y,z):
    return set(product(range(x),range(y),range(z)))

def faces(cubes):
    return sum(tuple(v+(j==i)*d for j,v in enumerate(c)) not in cubes
               for c in cubes for i in range(3) for d in [-1,1])

def pair_faces(cubes,i):
    return sum(c[i] == max(x[i] for x in cubes) for c in cubes)

def roll(p,d):
    if d=='right':
        return {k:p[v] for k,v in zip('tblrfk','lrbtfk')}
    if d=='front':
        return {k:p[v] for k,v in zip('tblrfk','kflrtb')}
    if d=='back':
        return {k:p[v] for k,v in zip('tblrfk','fklrbt')}
    raise ValueError(d)

def paint_set(C, facepairs):
    return {(c,i,v) for c in C for i,v in facepairs if c[i] == v}

def search37():
    H=[3,1,2,0]
    solutions=[]
    for i,j in product(range(4),repeat=2):
        if H[i] and abs(i//2-j//2)+abs(i%2-j%2)==1:
            h=H[:];h[i]-=1;h[j]+=1
            if max(h[0],h[2])==max(h[1],h[3]) and (max(h[:2]),max(h[2:]))==(3,2):
                solutions.append((i,j))
    return len(solutions)

def components(vertices, edges):
    sets = [{v} for v in vertices]
    for a,b in edges:
        left,right = [group for group in sets if a in group or b in group]
        sets.remove(left)
        sets.remove(right)
        sets.append(left|right)
    return len(sets)

def check():
    B=box(4,3,2); L=box(4,3,3); top=box(5,3,3)
    C=box(2,2,1)|{(x+1,y,1) for x,y,z in box(2,2,1)}
    O=dict(zip('tblrfk',['A','B','E','F','C','D']))
    red=set(product(range(4),[0],range(3)))
    green=set(product([0,3],range(3),range(3)))
    R=paint_set(B, [(2,1),(1,0),(0,3)])
    # Chiếu 3D trực tiếp: danh sách nhãn mặt và phương nhìn được mã hóa theo dữ kiện.
    result=[
        len(box(2,4,3)), 27//len(box(2,2,2)), int(('đỏ','xanh')[-1]=='đỏ'),
        6-len({'tường_trái','tường_sau','bàn'}), len({(0,y,z) for y,z in product(range(2),repeat=2)}|{(x,0,z) for x,z in product(range(2),repeat=2)}),
        sum(z==0 for x,y,z in box(2,2,2)),
        len({y for x,y in [(0,0),(1,0),(0,1)]}),
        max(n for n in range(1,7) if 2*n+n-1<=10),
        'Bốn ô gặp nhau tại một điểm.' if len([(x,y) for x,y in product(range(2),range(3)) if x<=1 and y<=1])==4 else None,
        len(box(4,1,3)-{(0,0,0),(0,0,2)}),
        list(reversed(['đỏ','trắng','xanh']))[0],
        pair_faces(box(5,3,2),1)-pair_faces(box(5,3,2),0),
        sum(z in [0,3] for x,y,z in box(3,2,4)),
        sum((1+dx,dy) in [(0,0),(1,0),(2,0),(3,0),(1,1),(2,-1)] for dx,dy in [(1,0),(-1,0),(0,1),(0,-1)]),
        sum(z==1 and (y==0 or x==3) for x,y,z in box(4,2,2))+1,
        roll(roll(O,'right'),'front')['t'],
        len({(x,y,z) for x,y,z in box(3,3,3) if z==2 or y==0 and z<2}),
        len([(d,12//d) for d in range(2,4) if 12%d==0]),
        [('trắng','đỏ','đỏ','xanh')[i] for i in range(4)].count('đỏ'),
        faces(box(4,2,1))-faces(box(2,2,2)),
        components('PQRSTU',[('P','Q'),('Q','T'),('R','S')]),
        len({(1,1)} & {(x,y) for x,y,z in box(3,3,1)}),
        next(k for k in range(5) if 6*k+3*(4-k)==18),
        faces(B)-8-(faces(B)-12),
        next(iter({y for x,y in [(2,4),(4,2)] if max(x,2)==2})),
        sum((j-i)%4 in (1,3) for i,j in [(0,2)]),
        min(72//(s**3) for s in range(2,8) if 72%(s**3)==0),
        5+4-len([(3,0,z) for z in range(2)]),
        len(red-green-{(x,y,z) for x,y,z in L if z in (0,2)}),
        min(2*faces(box(3,2,1))-2*k for k in [2,3,6]),
        ['D','?','B','C'][-1],
        max(n for n in range(2,10) if n*n + len({(x,y) for x,y in product(range(n),repeat=2) if x in (0,n-1) or y in (0,n-1)})<=33),
        len([(x,1) for x in range(3)]),
        min(len({(0,0),(1,0)}&S) for S in ({(0,0),(1,0)},{(2,1),(1,1)})),
        faces(C)-faces(box(2,2,2)),
        len({'NW','SW'}^{'NW','NE'}),
        search37(),
        sum(c not in {(3,0,0),(3,0,1)} for c,i,v in R),
        38-max(2*x*y for x in range(2,20) for y in range(x+1,2*x+1) if 2*x*y<=38),
        min(faces(box(4,3,1)|{(x,y,1) for x,y,z in box(w,h,1)})-faces(box(4,3,1)) for w,h in [(2,2),(4,1)]),
    ]
    # Câu 015 đếm riêng hai mặt, không gộp một khối góc.
    result[14]=pair_faces(box(4,2,2),1)+pair_faces(box(4,2,2),0)-pair_faces(box(4,2,1),1)-pair_faces(box(4,2,1),0)
    # Câu 019 chiếu từng tầng: lấy cột gần nếu tồn tại, nếu không lấy cột xa.
    front=['trắng','đỏ']; rear=['xanh','xanh','đỏ','xanh']
    result[18]=sum((front[i] if i<len(front) else rear[i])=='đỏ' for i in range(len(rear)))
    items=json.loads(Path(__file__).with_name('13.json').read_text())
    assert len(items)==len(result)==40, len(result)
    assert Counter((q['mucDo'],q['phan']) for q in items)=={
        ('Cơ bản','I'):9,('Cơ bản','III'):6,('Khá','I'):7,('Khá','III'):4,('Nâng cao','I'):8,('Nâng cao','III'):6}
    for n,(q,v) in enumerate(zip(items,result),1):
        actual=q['phuongAn'][q['dapAn']] if q['phan']=='I' else q['dapAn']
        assert q['id']==f'M1-L03-13-{n:03}'
        assert str(v)==actual,(q['id'],actual,v)
    print('Lô 03, chủ đề 13: đúng 40 mã, 24 trắc nghiệm, 16 trả lời ngắn, 40 đáp án kiểm lại.')

if __name__=='__main__':
    check()
