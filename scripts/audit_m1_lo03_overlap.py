"""Xếp hàng các cặp gần nhau để đọc lại, không coi điểm là bằng chứng hết trùng."""
import argparse
import heapq
import json
import re
from build_m1_lo03 import M1,SRC,PLAN,block,norm

def terms(s):
    s=re.sub(r'\b\d+(?:[.,]\d+)*\b',' # ',norm(s))
    s=re.sub(r'\b(an|bình|chi|dung|mai|lan|nam|tú|hoa|hà|minh|linh|hạ|khoa)\b',' ¤ ',s)
    return re.findall(r'[^\W\d_]+|[#¤]',s)

def ngrams(seq,n):
    return set(zip(*(seq[i:] for i in range(n))))

def jac(a,b):
    return len(a&b)/max(len(a|b),1)

def report():
    bank=(M1/'data/bank.js').read_text()
    old=block(bank,'M1_BANK')+block((M1/'data/lo01.js').read_text(),'M1_LO01')+block((M1/'data/lo02.js').read_text(),'M1_LO02')
    old=[q for q in old if q['chuyenDe']!='09' and not re.search(r'mật (mã|khẩu)|bảo mật|dò (tìm )?khóa',q['deBai'],re.I)]
    new=[]
    for topic in PLAN:
        f=SRC/(topic+'.json')
        if f.exists():new.extend(json.loads(f.read_text()))
    def encode(q):
        a=terms(q['deBai']);b=terms(q['loiGiai'])
        return q['id'], q['chuyenDe'],q['dangBai'],ngrams(a,2),ngrams(b,2),ngrams(a,3),a
    both=[encode(q) for q in old+new]; new_=both[len(old):]
    print(f'{len(new)} câu mới, {len(old)} mục kho cũ (chỉ đối chiếu mục Toán–Logic không liên quan bảo mật).')
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('--limit',type=int,default=60)
    limit=p.parse_args().limit
    for label, flag in [('với kho cũ',False),('nội bộ',True)]:
        results=[]
        for i,(id_,topic,kind,a,b,t,seq) in enumerate(new_):
            for other,topic2,kind2,a2,b2,t2,seq2 in (new_[i+1:] if flag else both[:len(old)]):
                score=max(jac(a,a2)*.91+jac(b,b2)*.09,jac(t,t2),jac(b,b2)*.78)
                if seq==seq2:score=1
                if kind==kind2:score=min(1,score+.025)
                if len(results)<limit:heapq.heappush(results,(score,id_,other,topic,topic2))
                elif score>results[0][0]:heapq.heapreplace(results,(score,id_,other,topic,topic2))
        print(label)
        for score,id_,other,_,_ in sorted(results,reverse=True):print(f'{score:.3f}',id_,other)

if __name__=='__main__':report()
