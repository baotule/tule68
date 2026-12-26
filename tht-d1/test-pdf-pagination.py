"""Browser regression for D1 raster PDF pagination. Requires playwright, PyMuPDF.
Serve repo root (python -m http.server 8876) then run:
  python tht-d1/test-pdf-pagination.py [chromium executable] [sample-size]
Pass 750 as sample-size to check every 60-minute paper and answer.
"""
import base64, json, sys
import xml.etree.ElementTree as ET
from collections import Counter
from pathlib import Path
import fitz
from playwright.sync_api import sync_playwright

SAMPLE = int(sys.argv[2]) if len(sys.argv) > 2 else 30
WIDTHS = [390, 820, 1280, 1366, 1920]
URL = 'http://127.0.0.1:8876/tht-d1/'
illustrations = sorted((Path(__file__).resolve().parent.parent / 'tht-d1-120/assets/minh-hoa').glob('*.svg'))
assert len(illustrations) == 3750
for svg in illustrations:
    ET.parse(svg)
TEST = """async ({code,kind}) => {
 const el = document.createElement('article'); el.className='paper-sheet'; document.body.append(el);
 const real=window.html2canvas, draw=CanvasRenderingContext2D.prototype.drawImage;
 let full, shape, blocks=[], cuts=[];
 window.html2canvas=async (sheet,opt)=>{
  full=await real(sheet,{...opt,onclone:async(d,cl)=>{
    await opt.onclone(d,cl);
    const r=cl.getBoundingClientRect();
    blocks=[...cl.querySelectorAll('.ep-p,.ep-list > li,.ep-sec-title,.ep-illust-grid,.ep-table tr,.ep-student-box,.ep-end,.ep-foot-note')].map(n=>{
      const b=n.getBoundingClientRect(); return {a:Math.floor((b.top-r.top)*2),b:Math.ceil((b.bottom-r.top)*2),row:n.tagName==='TR',text:n.textContent.slice(0,60)};
    });
  }});
  shape=[full.width,full.height];
  return full;
 };
 CanvasRenderingContext2D.prototype.drawImage=function(src,...args){
  if(src===full && args.length===8){
    const y=args[1], h=args[3], end=y+h;
    cuts.push([y,end]);
    if(end<shape[1]){
      const overlap=blocks.filter(b=>b.a<end-2 && end+2<b.b);
      if(overlap.length) throw Error('cut through content '+JSON.stringify(overlap));
    }
  }
  return draw.call(this,src,...args);
 };
 try{
   let blob;
   if(kind==='120'){
     const ex=await D1Exam120UI.resolve({sourceCode:code,year:'2026-2027'});
     blob=await D1Paper120.exportPdf(ex,el);
   }else{
     const ex=D1_BANK.find(x=>x.code===code);
     el.innerHTML=kind==='exam'?D1Export.renderExamPaperHtml(ex):D1Export.renderAnswerPaperHtml(ex);
     const before=el.innerHTML;
     blob=await D1Export.renderElementToPdfBlob(el);
     if(before!==el.innerHTML)throw Error('preview mutated');
   }
   if(!cuts.length || cuts[0][0]!==0 || cuts.at(-1)[1]!==shape[1] || cuts.some((r,i)=>i && r[0]!==cuts[i-1][1]))throw Error('incomplete raster coverage');
   const b64=await new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result.split(',')[1]);r.onerror=rej;r.readAsDataURL(blob)});
   return {b64,shape,cuts};
 }finally{el.remove();window.html2canvas=real;CanvasRenderingContext2D.prototype.drawImage=draw;}
}"""
with sync_playwright() as p:
    launch = {'args':['--no-sandbox']}
    if len(sys.argv)>1: launch['executable_path']=sys.argv[1]
    browser=p.chromium.launch(**launch)
    page=browser.new_page(viewport={'width':1280,'height':900})
    page.goto(URL)
    page.wait_for_function('window.D1Export && window.D1_BANK && window.D1Exam120UI')
    codes=page.evaluate('D1_BANK.map(e=>e.code)')
    by_level=[[c for c in codes if c.startswith('D1-'+l)] for l in 'EMH']
    selected=(codes if SAMPLE>=len(codes) else list(dict.fromkeys(['D1-M36','D1-H51','D1-H152','D1-H244']+[g[round(i*(len(g)-1)/max(1,SAMPLE//3-1))] for g in by_level if g for i in range(SAMPLE//3)])))
    # 15 exams across difficulty, source batches and topics.
    codes120=page.evaluate('D1Exam120.map(e=>e[0])')
    cases=[(c,k) for c in selected for k in ('exam','answer')]
    cases += [(c,'120') for c in dict.fromkeys([codes120[round(i*(len(codes120)-1)/14)] for i in range(15)]+['D1-120-M030','D1-120-E023','D1-120-H028','D1-120-M155','D1-120-H095'])]
    if '--120-only' in sys.argv: cases=[x for x in cases if x[1]=='120']
    counts=Counter(); errors=[]
    for i,(code,kind) in enumerate(cases):
        w=WIDTHS[i%len(WIDTHS)]
        page.set_viewport_size({'width':w,'height':900})
        page.emulate_media(color_scheme='dark' if i%2 else 'light')
        try:
            r=page.evaluate(TEST,{'code':code,'kind':kind})
            content=base64.b64decode(r.pop('b64'))
            doc=fitz.open(stream=content,filetype='pdf')
            assert doc.page_count==len(r['cuts']), (doc.page_count,r['cuts'])
            assert all(abs(x.rect.width-595.28)<.1 and abs(x.rect.height-841.89)<.1 for x in doc)
            assert all(x.get_images() for x in doc)
            # Source slices are 1:1 aligned and share one fixed page width.
            assert [x.get_images()[0][3] for x in doc]==[b-a for a,b in r['cuts']]
            counts[kind]+=1; counts['pages']+=doc.page_count
            if code in ['D1-M36','D1-H244','D1-120-E001']:
                Path('/tmp/'+code+'-'+kind+'-qa.pdf').write_bytes(content)
            print('PASS',code,kind,w,doc.page_count,flush=True)
        except Exception as exc:
            errors.append((code,kind,w,str(exc))); print('FAIL',errors[-1],flush=True)
    print(json.dumps({'counts':dict(counts),'errors':errors},ensure_ascii=False),flush=True)
    browser.close()
    if errors: sys.exit(1)
