"""Tái tạo 100 câu tĩnh lô M1 01 từ dữ liệu tác giả. Không sửa bank.js."""
import argparse
import base64
from collections import Counter
from io import BytesIO
import json
from pathlib import Path
import re
import unicodedata

from PIL import Image, ImageDraw, ImageFont

ROOT=Path(__file__).resolve().parents[1]
APP=ROOT/'tht-m1'
SOURCE=APP/'nguon/lo01'
OUT=APP/'data/lo01.js'
LEVELS=('Cơ bản','Khá','Nâng cao')
QUOTAS={'07':33,'13':34,'15':33}
EXPORT_FIELDS=('id','phan','chuyenDe','dangBai','mucDo','deBai','phuongAn','dapAn','loiGiai','hinh','nguon','trangThai')

def unit(v):
    return re.sub(r'\s+', ' ', unicodedata.normalize('NFC',v)).strip()

def diagram(info,font_path):
    table=info['matrix']
    assert 1 <= len(table)<=5 and 1<=len(table[0])<=6
    n=len(table[0])
    assert all(len(r)==n for r in table)
    assert all(isinstance(x,(int,str)) and len(str(x))<=5 for row in table for x in row)
    w,h=540,95+len(table)*49
    i=Image.new('RGB',(w,h),'white')
    p=ImageDraw.Draw(i)
    bold=ImageFont.truetype(font_path,24)
    small=ImageFont.truetype(font_path,17)
    p.text((w//2,18),info.get('title','Bảng chiều cao'),anchor='mt',fill='#17384e',font=bold)
    cw=min(95,480//n)
    start=(w-cw*n)//2
    for y,row in enumerate(table):
        for x,val in enumerate(row):
            x0,y0=start+x*cw,48+y*49
            p.rectangle((x0,y0,x0+cw,y0+49),fill='#eef8f4' if y%2==0 else 'white',outline='#284555',width=2)
            p.text((x0+cw//2,y0+24),str(val),anchor='mm',font=bold,fill='#102b3a')
    p.text((w//2,h-21),info.get('note','Đọc các hàng theo thứ tự ghi trong đề.'),anchor='mt',fill='#334659',font=small)
    output=BytesIO();i.save(output,format='PNG',optimize=True)
    return 'data:image/png;base64,'+base64.b64encode(output.getvalue()).decode()

def build(font_path):
    original=(APP/'data/bank.js').read_text()
    topics=json.loads(original.split('window.M1_TOPICS=',1)[1].split(';',1)[0])
    old=json.loads(original.split('window.M1_BANK=',1)[1].strip().removesuffix(';'))
    ids={q['id'] for q in old}
    stems={unit(q['deBai']) for q in old}
    result=[]
    matrix=['# Ma trận M1 lô 01','','| Mã | Phần | Mức | Dạng bài | Cách suy luận |','|---|---|---|---|---|']
    for topic,n in QUOTAS.items():
        questions=json.loads((SOURCE/(topic+'.json')).read_text())
        assert len(questions)==n and Counter(q['phan'] for q in questions)=={'I':20,'III':n-20}
        assert Counter(q['mucDo'] for q in questions)==dict(zip(LEVELS,(10,10,n-20)))
        for i,q in enumerate(questions,1):
            tag=f'M1-L01-{topic}-{i:03d}'
            assert q['id']==tag and tag not in ids and q['chuyenDe']==topic
            assert q['dangBai'] in topics[topic][1:],(tag,q['dangBai'])
            assert q['trangThai']=='Sẵn sàng'
            assert unit(q['deBai']) not in stems and q['dapAn'].strip() and len(q['loiGiai'].split())>=18,tag
            if q['phan']=='I':
                assert set(q['phuongAn'])==set('ABCD') and len({unit(x) for x in q['phuongAn'].values()})==4 and q['dapAn'] in 'ABCD',tag
            else:
                assert q['phuongAn']=={},tag
            ids.add(tag);stems.add(unit(q['deBai']))
            out={k:q[k] for k in EXPORT_FIELDS}
            if 'diagram' in q:out['hinh']=diagram(q['diagram'],font_path)
            assert not out['hinh'] or out['hinh'].startswith('data:image/png;base64,'),tag
            result.append(out)
            matrix.append('| '+' | '.join([tag,'I' if q['phan']=='I' else 'II',q['mucDo'],q['dangBai'],q.get('family',q['dangBai']).replace('|','/')])+' |')
    return 'window.M1_LO01 = [\n'+',\n'.join(json.dumps(q,ensure_ascii=False,separators=(',',':')) for q in result)+'\n];\n','\n'.join(matrix)+'\n'

if __name__=='__main__':
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--font',default='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf')
    ap.add_argument('--check',action='store_true')
    a=ap.parse_args()
    js,table=build(a.font)
    matrix=SOURCE/'MA_TRAN.md'
    if a.check:
        assert OUT.read_text()==js and matrix.read_text()==table,'Cần chạy lại bộ dựng.'
    else:
        OUT.write_text(js)
        matrix.write_text(table)
    print('M1 lô 01: 100 câu; 60 phần I, 40 phần II; 30 Cơ bản, 30 Khá, 40 Nâng cao.')
