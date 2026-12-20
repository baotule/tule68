"""Dựng 300 câu lô 03. Không viết lại các tệp ngân hàng đã phát hành."""
import argparse
from collections import Counter
import json
from pathlib import Path
import re
import unicodedata

M1 = Path(__file__).resolve().parents[1] / 'tht-m1'
SRC = M1 / 'nguon/lo03'
OUT = M1 / 'data/lo03.js'
FIELDS = ('id','phan','chuyenDe','dangBai','mucDo','deBai','phuongAn','dapAn','loiGiai','hinh','nguon','trangThai')
LEVELS = ('Cơ bản','Khá','Nâng cao')
PLAN = {
  '01': ((10,7),(7,4),(10,7)),
  '02': ((10,6),(7,5),(10,7)),
  '03': ((9,6),(7,5),(9,6)),
  '07': ((8,5),(5,4),(8,5)),
  '12': ((11,8),(9,5),(11,8)),
  '13': ((9,6),(7,4),(8,6)),
  '15': ((9,6),(7,4),(9,6)),
}

def norm(s):
    return ' '.join(unicodedata.normalize('NFC',s).casefold().split())

def block(s,name):
    m=re.search(r'\bwindow\.'+re.escape(name)+r'\s*=\s*',s)
    assert m,name
    return json.JSONDecoder().raw_decode(s[m.end():])[0]

def build():
    bank_src=(M1/'data/bank.js').read_text()
    topics=block(bank_src,'M1_TOPICS')
    old=block(bank_src,'M1_BANK')+block((M1/'data/lo01.js').read_text(),'M1_LO01')
    lo02=(M1/'data/lo02.js').read_text()
    old.extend(block(lo02,'M1_LO02'))
    fix=block(lo02,'M1_LO02_FIXES')
    ids={q['id'] for q in old}
    assert len(ids)==730
    stems={norm(q['deBai']) for q in old}
    stems.update(norm(p['deBai']) for p in fix.values())
    rows=[]
    table=['# Ma trận M1 lô 03','', 'Từng cột mức: trắc nghiệm / trả lời ngắn. Dữ liệu cùng mã nằm trong tệp JSON theo chuyên đề.', '', '| Chuyên đề | Cơ bản | Khá | Nâng cao | Tổng |','|---|---:|---:|---:|---:|']
    for topic, quotas in PLAN.items():
        plan=[(level,part) for level,(a,b) in zip(LEVELS,quotas) for part in ['I']*a+['III']*b]
        source=json.loads((SRC/(topic+'.json')).read_text())
        assert len(source)==len(plan),(topic,len(source),len(plan))
        table.append(f'| [{topic} · {topics[topic][0]}]({topic}.json) | '+ ' | '.join(f'{a}/{b}' for a,b in quotas)+f' | {len(plan)} |')
        for i,(q,(level,part)) in enumerate(zip(source,plan),1):
            key=f'M1-L03-{topic}-{i:03d}'
            assert q['id']==key and key not in ids and q['chuyenDe']==topic, q.get('id')
            assert q['dangBai'] in topics[topic][1:] and (q['mucDo'],q['phan'])==(level,part),key
            stem=norm(q['deBai'])
            assert stem and stem not in stems,key
            assert q['coChe'].strip() and len(q['loiGiai'].split())>=18,key
            assert not re.search(r'mật (mã|khẩu)|bảo mật|dò (tìm )?khóa|phương án [abcd]\b',stem),key
            q={**dict(hinh='',nguon='M1 · Tự soạn lô 03',trangThai='Sẵn sàng'),**q}
            assert not q['hinh'] or re.fullmatch(r'data:image/(png|jpeg|webp);base64,[\w+/=]+',q['hinh']),key
            assert q['trangThai']=='Sẵn sàng' and str(q['dapAn']).strip(),key
            if part=='I':
                a=q['phuongAn']
                assert set(a)==set('ABCD') and q['dapAn'] in a and len({norm(v) for v in a.values() if v.strip()})==4,key
            else:
                assert q['phuongAn']=={},key
            ids.add(key);stems.add(stem)
            out={k:q[k] for k in FIELDS}
            out['nguon']='M1 · Tự soạn lô 03'
            rows.append(out)
    assert Counter(q['mucDo'] for q in rows)==dict(zip(LEVELS,(110,80,110)))
    assert Counter(q['phan'] for q in rows)=={'I':180,'III':120}
    table.append('| **Tổng** | **66/44** | **49/31** | **65/45** | **300** |')
    return '// Sinh bằng scripts/build_m1_lo03.py từ nguon/lo03/\nwindow.M1_LO03 = [\n'+',\n'.join(json.dumps(q,ensure_ascii=False,separators=(',',':')) for q in rows)+'\n];\n','\n'.join(table)+'\n'

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('--check',action='store_true')
    check=p.parse_args().check
    data,md=build()
    for target,content in [(OUT,data),(SRC/'MA_TRAN.md',md)]:
        if check:assert target.read_text()==content,target
        else:target.write_text(content)
    print('Lô 03: 300 câu; 180+120; 110/80/110.')
