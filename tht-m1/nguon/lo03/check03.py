"""Tính lại đáp án nhóm 03 từ dữ kiện trong đề, không đọc lời giải."""
from collections import Counter
from itertools import combinations, permutations
import json
from pathlib import Path
from sys import argv

def one(items):
    answers = set(items)
    assert len(answers) == 1, answers
    return answers.pop()

def m1_check():
    # Dữ kiện ghi lại từ đề. Thuật toán kiểm có thể khác cách trình bày tiểu học.
    ans = []
    def add(x): ans.append(str(x))
    def divisors(lo,hi,d): return [x for x in range(lo,hi+1) if x%d==0]
    def digitsum(n): return sum(map(int,str(n)))
    add(((2*100+15*10+3)//10)%10)                                               # 001
    add(''.join(map(str,range(12,33))).count('2'))
    add(one(d for d in range(10) if 70+d-28==45))
    add(one(d for d in range(1,10) if (10*d+6)*3==108))
    add(one(x for x in (213,224,235,247) if x%3==0))
    add(6*((43+5)//6)-43)
    add(one(int(s)*10**(3-i) for i,s in enumerate('5050') if i==0)
        -one(int(s)*10**(3-i) for i,s in enumerate('5050') if i==2))
    add(int(str(27)[::-1])-27)
    add(one(sum(pair) for pair in [(34,37),(35,36)]))
    add(sum(len(str(n))==2 for n in range(1,36)))
    add(one(x for x in range(10) if (40+x)+(20+x)==68))
    add(min(x for x in range(10) if (27+x)%5==0))
    add(('đỏ','vàng','xanh','trắng')[(37-1)%4])
    add((int('4'+'0'+'2')//100)*100-(42//10)*10)
    add(sum(range(22,25))-sum(range(21,24)))
    total=0
    for n in range(94,110):
        total+=len(str(n))
        if total>23:
            add(n-1)
            break
    add(one(x+y for x in range(10) for y in range(1,10) if 50+x+10*y+7==91))
    add(sum((402+10*x)%4==0 for x in range(10)))
    q,r=divmod(26%4+31%4,4);add(f'Thêm {q} túi, dư {r}')
    nums={int('374'[:i]+str(x)+'374'[i+1:]) for i in range(3) for x in range(10) if str(x)!='374'[i] and (i or x)}
    add(min(nums,key=lambda n:abs(n-400)))
    add(one(x for x in range(1,72) if sum((x-1,x,x,x+1))==72))
    add(digitsum(199)-digitsum(199+1))
    nums=[i for i in range(11,36) if i%2]+[i for i in range(35,10,-1) if not i%2]
    add(nums[13])
    add(one(x for x in range(1,10) if (10*x+4)*5==100+10*x))
    add(len(set(divisors(15,45,4))-set(divisors(15,45,8))))
    add(sum((lambda qr:qr[0]==2*qr[1])(divmod(x,7)) for x in range(1,70)))
    add(sum(x for x in range(15,25) if x%2==0)-sum(x for x in range(15,25) if x%2))
    labels=map(str,range(1,110))
    add(sum(len(s) for s in labels if any(a==b for a,b in zip(s,s[1:]))))
    add(min(10*x+7-(10*y+8) for x,y in permutations(range(1,10),2) if x>y and 10*(x+y)+15==105))
    add(sum(sum(xs)%9==0 for xs in combinations((15,17,21,23,28),3)))
    add(max(x for x in range(1,100) if divmod(x,5)==divmod(x,7)[::-1]))
    totals=set()
    for start in range(135):
        run=tuple(range(start,start+7))
        for remaining in combinations(run,6):
            if sum(a%2 for a in remaining)==3:
                totals.add(sum(remaining))
    add(one(x for x in (100,112,125,134) if x in totals))
    row=tuple(range(7,19))
    hits=[(i,j) for i,j in combinations(range(1,len(row)),2) if sum(row[:i])==sum(row[i:j])==sum(row[j:])]
    add('Không thể chia như vậy' if not hits else one(i for i,_ in hits))
    labels=[str(x) for x in range(1,43)]
    kept=[s[-1:] if i and len(s)==2 and len(labels[i-1])==2 and s[0]==labels[i-1][0] else s for i,s in enumerate(labels)]
    add(sum(map(len,labels))-sum(map(len,kept)))
    add(one(x*y for x in range(10) for y in range(1,10) if divmod(70+x,y)==(9,2)))
    add(sum(a!=0 and (100*a+10*b+c)%9==0 for a,b,c in permutations((0,2,7,9),3)))
    add(one(n for n in range(100,1000) if digitsum(n)==10 and n-int(str(n)[0]+str(n)[-1])==320))
    add(sum(sum(x%5==0 for x in range(k,k+3))==1 for k in range(12,21)))
    add(sum(x%5 for x in range(27,39) if x%5!=4))
    add(one(x for x in range(1,10) if 60+2*x==10*(x-1)+6))
    add(sum(n%6==0 and n%10!=0 and int(str(n)[::-1])%6==0 for n in range(200,251)))
    all_print=''.join(map(str,range(1,70)))
    a,b=all_print.count('6'),all_print.count('9')
    add(min(i for i in range(a+1) if a-i==b+i))
    return ans

def main(source):
    rows=json.loads(source.read_text())
    keys=m1_check()
    assert len(rows)==len(keys)==42
    assert Counter((q['mucDo'],q['phan']) for q in rows)=={
        ('Cơ bản','I'):9,('Cơ bản','III'):6,('Khá','I'):7,('Khá','III'):5,
        ('Nâng cao','I'):9,('Nâng cao','III'):6}
    for i,(row,correct) in enumerate(zip(rows,keys),1):
        assert row['id']==f'M1-L03-03-{i:03d}'
        if row['phan']=='I':
            assert set(row['phuongAn'])==set('ABCD') and len(set(row['phuongAn'].values()))==4,row['id']
            assert sum(a==correct for a in row['phuongAn'].values())==1,row['id']
            chosen=row['phuongAn'][row['dapAn']]
        else:
            assert row['phuongAn']=={},row['id']
            chosen=row['dapAn']
        assert chosen==correct,(row['id'],chosen,correct)
    print(f'Chuyên đề 03: {len(rows)}/{len(rows)} đáp án khớp phép tính hoặc liệt kê độc lập.')

if __name__=='__main__':
    main(Path(argv[1]) if len(argv)>1 else Path(__file__).with_name('03.json'))
