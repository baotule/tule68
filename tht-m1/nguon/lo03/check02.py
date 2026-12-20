"""Kiểm độc lập nhóm 02: tính lại từ số liệu và quy tắc trong câu, so với khóa đã soạn.
Chạy python check02.py [đường dẫn 02.json].
"""
from collections import Counter
from datetime import date,timedelta
from fractions import Fraction
from itertools import permutations
from pathlib import Path
import json,sys

def only(results):
    found = list(results)
    assert len(found)==1, found
    return found[0]

def dates_with_sum(total):
    # Không phụ thuộc năm nhuận vì chỉ xét vị trí so với hai sinh nhật.
    def either(d):
        return 10+int((d.month,d.day)>=(3,10))+8+int((d.month,d.day)>=(9,10))
    days=[date(2027,1,1)+timedelta(days=i) for i in range(365)]
    match=[d for d in days if either(d)==total]
    assert len(match)==(match[-1]-match[0]).days+1
    return f"{match[0].day}/{match[0].month} đến {match[-1].day}/{match[-1].month}"

EXPECTED = [
    sum((18,24))-sum((7,9)),
    33%6,
    (9+1)+(12-1),
    8+3+4,
    only(x for x in (4,6,8,10) if sum((4,6,8,10))+x==34),
    5*(7+4),
    len(range(0,25,6)),
    only(p for p in range(1,20) for b in [56-8*p] if b>0 and b+5*p==44),
    15+(13-10),
    only(x for x in range(29) if x+3*x==28),
    12*3-10-15,
    only(n for n in range(0,40,4) if n-3*(n//4)==6),
    sum(abs(x) for x in (60,-15,25)),
    len(set(range(12))|set(range(8,17))),
    next(i for i in range(10) if 1+i==9),
    8*4+3-(2*4+1),
    only(z for y in range(1,73) for r,z in [(2*y,6*y)] if y+r+z==72),
    14-(8+2),
    sum([9]*2+[15]*4)//6,
    sum(x-3 for x in (11,13))+3,
    only(t for t in range(1,20) if t*150==6*200),
    only(x for x in range(0,52,4) if 3*(x//4)+9==36),
    sum((11,13,14))//2,
    Fraction(sum([8,6,10])-3,3),
    only(t for t in range(1,20) if 14*t==30+8*t),
    only(t for t in range(1,13) if Fraction(t,12)+Fraction(t,6)==1),
    only(n for n in range(21,30) if n%4==1 and n%6==3),
    only(x for x in range(30) if (17+x)-(29-x)==4),
    dates_with_sum(19),
    min(41-(5*l+2*s) for l in range(1,42) for s in [3*l] if 5*l+2*s<=41),
    sum((lambda y:y-3 if y>12 else y+5)(n-8 if n>15 else n+4)==11 for n in range(1,31)),
    only(t for t in range(1,20) if 5*t+10*(min(t,4)+max(0,t-7))==120),
    only(w for w in range(1,36) if 4*6-3+2*w==5*7),
    only(c for a in range(29) for b,c in [(a+4,30-a-4)] if a+b==28),
    min(k for k in range(7) if 0<=7-k<=6 and 5*k+2*(7-k)>=23),
    len(set(range(0,21,5))-set(range(0,21,2))),
    only(a-b for a in range(6,27) for b in range(2,a) if a+b==26 and a+b-4==22 and b-2==a-6),
    min(abs(-4-a)+abs(a-b)+abs(b) for a,b in permutations((-9,6))),
    only(n for n in range(5,61,3) if 2*(((n-5)//3)-2)==18),
    only((2*g-6)//(g+6-9) for g in range(4,41) if 2*g-6==g+6),
    only({a+b+c+d for b in range(1,18) for a,c,d in [(18-b,19-b,b+3)] if min(a,c,d)>0}),
    only(8*t for t in range(4,23) if 8*t+15*(t-4)==170),
    only(c for a in range(1,6) for b in range(1,6) for c in range(1,6) if a+b+c==6 and 2*a+3*b+7*c==25),
    only(x for x in range(1,51) if 4*x+6+(5-1)*1==50),
    only(t for t in range(1,20) if 9+t+4+t==15+t),
]

def main():
    p=Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).with_name("02.json")
    bank=json.loads(p.read_text())
    assert len(bank)==len(EXPECTED)==45
    assert Counter(q["mucDo"] for q in bank)=={"Cơ bản":16,"Khá":12,"Nâng cao":17}
    assert Counter(q["phan"] for q in bank)=={"I":27,"III":18}
    assert len({q["coChe"] for q in bank})==len({q["deBai"] for q in bank})==45
    for n,(q,ans) in enumerate(zip(bank,EXPECTED),1):
        assert q["id"]==f"M1-L03-02-{n:03d}"
        assert len(q["loiGiai"].split())>=18
        if q["phan"]=="I":
            opts=q["phuongAn"]
            assert set(opts)==set("ABCD") and len(set(opts.values()))==4
            assert [k for k,v in opts.items() if v==str(ans)]==[q["dapAn"]],(q["id"],ans,opts,q["dapAn"])
        else:
            assert q["phuongAn"]=={} and q["dapAn"]==str(ans),(q["id"],ans,q["dapAn"])
    print("02: đủ 45 câu và mọi đáp án khớp (16/12/17; 27/18).")

if __name__=="__main__":
    main()
