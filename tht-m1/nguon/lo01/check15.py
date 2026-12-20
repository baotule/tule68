"""Đối chiếu bằng liệt kê, mô hình nhóm và cây quyết định; không nhập trình soạn."""
import itertools as it, json
from collections import Counter
from pathlib import Path
from functools import lru_cache

rows=json.loads(Path(__file__).with_name('15.json').read_text())
def threshold(caps, test):
 return 1+max(sum(x) for x in it.product(*(range(a+1) for a in caps)) if not test(x))
def fewest(cands, qs):
 q=set(qs)
 @lru_cache(None)
 def ok(lim, states):
  if len(states)<=1:return True
  if lim==0:return False
  for col in q:
   groups={}
   for k in states:groups.setdefault(col[k],[]).append(k)
   if len(groups)>1 and all(ok(lim-1,tuple(y)) for y in groups.values()):return True
  return False
 return next(k for k in range(8) if ok(k,tuple(range(len(cands)))))
def weighs(cands,n):
 return [tuple(sum(x[i]*s[i] for i in range(n)) for x in cands) for s in it.product([-1,0,1],repeat=n) if sum(s)==0 and any(s)]
def scale(cands,n):
 sign=lambda a:(a>0)-(a<0)
 return fewest(cands,[tuple(sign(v) for v in q) for q in weighs(cands,n)])
def v(n,i,d):return tuple(d if k==i else 0 for k in range(n))
def possible(weights):
 return {sum(x*y for x,y in zip(s,weights)) for s in it.product([-1,0,1], repeat=len(weights))}

A={}
A[1]=threshold((4,7,5),all)
A[2]=threshold((6,4,3),lambda x:sum(bool(k) for k in x)>=2)
A[3]=threshold((4,5,6),lambda x:x[0]>0 or x[1]>=2)
A[4]=threshold((3,5,7),lambda x:any(k==m for k,m in zip(x,(3,5,7))))
A[5]=sum(sum(case[:2])<sum(case[2:4]) for case in (v(5,i,-1) for i in range(5)))
A[6]=min(len(s) for l in range(1,5) for s in it.combinations([1,2,4,8],l) if sum(s)==11)
A[7]=max(Counter(i<3 for i in range(8)).values())
A[8]=fewest(range(7),[tuple(j==i for i in range(7)) for j in range(7)])
A[9]=threshold((5,4),all)
A[10]=max(x[0] for x in it.product(range(1,7),repeat=4) if sum(x)==6)
A[11]=threshold((8,6,5),lambda x:x[0]>=2 and x[1]>=3)
A[12]=1+max(l for l in range(15) for xs in it.combinations(range(1,15),l) if all(b-a>2 for a,b in zip(xs,xs[1:])))
A[13]=min(max(g0+b0,g1+5-b0) for b0 in range(6) for g0 in range(13) for g1 in range(13-g0))
A[14]=scale([v(8,i,1) for i in range(8)]+[(0,)*8],8)
A[15]=min(sum(x!=0 for x in s) for s in it.product([-1,0,1],repeat=3) if sum(x*y for x,y in zip(s,(1,3,9)))==7)
A[16]=1+fewest(range(2,10),[tuple((i>>bit)&1 for i in range(8)) for bit in range(3)])
A[17]=fewest(range(2,7),[tuple(h>=i for i in range(2,7)) for h in range(1,7)])
A[18]=min(x.count(4) for x in it.product(range(5),repeat=5) if sum(x)==17)
A[19]=scale([v(4,2,d) for d in (-1,1)],4)
A[20]=next(k for k in range(1,15) if k not in possible((1,3,9)))-1
A[21]=threshold((4,3,2,5),lambda x:min(x[:2])+min(x[2:])>=2)
A[22]=1+max(l for l in range(12) for xs in it.combinations(range(11),l) if all((a-b)%11 not in (1,10) for a,b in it.combinations(xs,2)))
A[23]=1+max(l for l in range(10) for xs in it.combinations(range(9),l) if not any({3*r+c for r in rs for c in cs}.issubset(xs) for rs in it.combinations(range(3),2) for cs in it.combinations(range(3),2)))
A[24]=scale([v(4,i,d) for i in range(3) for d in (-1,1)],4)
A[25]=scale([v(5,i,d) for i in range(5) for d in (-1,1)],5)
A[26]=next(w for w in range(4,17) if set(range(1,13)).issubset(possible((1,3,w))))
A[27]=fewest(range(7),[tuple(j in duo for j in range(7)) for duo in it.combinations(range(7),2)])
A[28]=min(len(set(a)&set(b)) for a in it.combinations(range(12),8) for b in it.combinations(range(12),7))
@lru_cache(None)
def minutes(n):
 if n<=1:return 0
 return min(max(2+minutes(k),1+minutes(n-k)) for k in range(1,n))
A[29]=minutes(9)
qs=[frozenset(s) for s in it.combinations(range(6),3)]
A[30]=next(k for k in range(1,len(qs)) if any(len({tuple(i in q for q in r) for i in range(6)})==6 for r in it.combinations(qs,k)))
cs=list(it.combinations(range(5),2))
A[31]=fewest(cs,[tuple(bool(set(c)&set(q)) for c in cs) for q in cs])
A[32]=min(sum(order[:-1]) for order in it.permutations((2,3,4,6,8)))
A[33]=scale([tuple((j==h)-(j==l) for j in range(4)) for h,l in [(0,1),(1,0),(2,3),(3,2)]],4)
assert len(A)==len(rows)==33
for i,x in enumerate(rows,1):
 ans=x['phuongAn'].get(x['dapAn'],x['dapAn'])
 assert int(ans)==A[i],(x['id'],ans,A[i])
print('33/33 đáp án đã khớp với bộ kiểm độc lập; phân bố:',Counter((r['mucDo'],r['phan']) for r in rows))
