"""Hình trạng thái và nhân vật nguyên bản của 5 chủ đề đề Dễ."""
import hashlib
import io
from PIL import Image, ImageDraw, ImageFont

MOTIFS = {
 "01":("#11795d","04","#def7e7",[(50,8),(79,20),(91,47),(77,75),(47,88),(21,72),(9,44),(23,20)]),
 "02":("#3355ab","08","#e6e9ff",[(10,24),(43,18),(50,28),(57,18),(90,24),(90,75),(57,69),(50,80),(43,69),(10,75)]),
 "03":("#9e4022","09","#fff0d6",[(30,16),(70,16),(82,29),(82,68),(69,82),(31,82),(18,68),(18,29)]),
 "04":("#643b8b","06","#f1e5fe",[(22,11),(67,11),(81,27),(81,82),(22,82),(17,75),(17,19)]),
 "05":("#075777","14","#def4ff",[(11,19),(89,19),(89,68),(64,68),(64,79),(75,79),(75,86),(25,86),(25,79),(36,79),(36,68),(11,68)]),
}

def symbol_points(topic):
    return MOTIFS[topic][3]

def mascot(topic,mid,escape):
    color,_,light,points=MOTIFS[topic]
    pts=" ".join(f"{x},{y}" for x,y in points)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">'
        f'<polygon points="{pts}" fill="{light}" stroke="{color}" stroke-width="4" stroke-linejoin="round"/>'
        f'<circle cx="39" cy="40" r="3" fill="{color}"/><circle cx="61" cy="40" r="3" fill="{color}"/>'
        f'<path d="M41 50 Q50 58 59 50" stroke="{color}" stroke-width="3" fill="none" stroke-linecap="round"/>'
        f'<title>{escape(mid)}</title></svg>')

def assets_for(G,base,catalog,topic,mid,write):
    key=f"sp-dot3-{mid}"
    svg=mascot(topic,mid,G.xml)
    raw=svg.encode()
    # Scratch identifies costume resources by their MD5 byte digest.
    aid=hashlib.md5(raw).hexdigest()
    entry=dict(name="Bạn hướng dẫn",dataFormat="svg",assetId=aid,md5ext=aid+".svg",
               rotationCenterX=50,rotationCenterY=50)
    files={k:v for k,v in base["files"].items() if k not in {c["md5ext"] for c in base["costumes"]}}
    files[entry["md5ext"]]=raw
    path=f"assets/sprites/{key}.svg"
    catalog["sprites"][key]={"key":key,"code":key.upper(),"description":G.MS[mid]["name"],
                             "costumes":[dict(entry,file=path,svg=svg)]}
    if write:
        (G.BANK/path).write_bytes(raw)
    return dict(base,files=files,costumes=[entry],costume_a=entry["name"],asset_key=key)

def _fit(text,width,font):
    lines=[]
    line=""
    for word in str(text).split():
        new=f"{line} {word}".strip()
        if line and font.getlength(new)>width:
            lines.append(line);line=word
        else:
            line=new
    if line: lines.append(line)
    return lines

def figures(G,ex,topic):
    phases=[("Màn hình ban đầu","reset",""),
            ("Thử thao tác chưa đúng","edge",ex["testRows"][0][1]),
            ("Sau khi hoàn thành","ok",ex["testRows"][1][1])]
    color,_,light,points=MOTIFS[topic]
    font=ImageFont.truetype(G.FONT,18)
    bold=ImageFont.truetype(G.FONTB,21)
    small=ImageFont.truetype(G.FONT,16)
    for title,phase,keys in phases:
        p=ex["params"]
        v=p.get(phase+"Vars",{})
        ls=p.get(phase+"Lists",{})
        fields=[f"{k}: {x}" for k,x in v.items() if k!="Trạng thái" and k not in {"Việc hoàn tất","Đã hoàn thành"}][:4]
        fields.extend(f"{k}: {', '.join(map(str,x)) if x else 'trống'}" for k,x in list(ls.items())[:2])
        rows=[]
        for line in fields:
            rows.extend(_fit(line,422,font))
        if keys: rows.extend(_fit(keys,422,small))
        status=str(v.get("Trạng thái","Đang chạy"))
        img=Image.new("RGB",(640,304),"#ffffff")
        draw=ImageDraw.Draw(img)
        draw.rounded_rectangle((4,4,636,300),16,fill="#ffffff",outline=color,width=3)
        draw.rounded_rectangle((5,5,635,55),14,fill=color)
        draw.text((22,20),title,font=bold,fill="#ffffff")
        draw.rounded_rectangle((18,78,156,267),14,fill=light)
        draw.polygon([(29+x*1.15,100+y*1.15) for x,y in points],fill="#ffffff",outline=color,width=3)
        for x in (73,101):draw.ellipse((x-4,145,x+4,153),fill=color)
        draw.arc((77,144,96,170),0,180,fill=color,width=3)
        draw.text((87,222),"Sân khấu",font=small,fill=color,anchor="ma")
        for i,t in enumerate(rows[:8]):
            draw.text((174,106+i*19),t,font=font,fill="#192634")
        draw.text((174,76),status,font=bold,fill=color)
        draw.text((611,278),ex["code"],font=small,fill=color,anchor="ra")
        buf=io.BytesIO()
        img.save(buf,format="PNG",optimize=True)
        pts=" ".join(f"{29+x*1.15},{100+y*1.15}" for x,y in points)
        svg=('<svg xmlns="http://www.w3.org/2000/svg" width="640" height="304" viewBox="0 0 640 304">'
             f'<rect x="4" y="4" width="632" height="296" rx="16" fill="#fff" stroke="{color}" stroke-width="3"/>'
             f'<rect x="5" y="5" width="630" height="50" rx="14" fill="{color}"/>'
             f'<text x="22" y="36" fill="#fff" font-family="serif" font-size="21">{G.xml(title)}</text>'
             f'<rect x="18" y="78" width="138" height="189" rx="14" fill="{light}"/>'
             f'<polygon points="{pts}" fill="#fff" stroke="{color}" stroke-width="3"/>'
             f'<circle cx="73" cy="149" r="4" fill="{color}"/><circle cx="101" cy="149" r="4" fill="{color}"/>'
             f'<path d="M77 156 Q86 169 96 156" fill="none" stroke="{color}" stroke-width="3"/>'
             f'<text x="87" y="235" text-anchor="middle" fill="{color}" font-family="serif" font-size="16">Sân khấu</text>'
             f'<text x="174" y="94" font-weight="bold" font-family="serif" fill="{color}" font-size="20">{G.xml(status)}</text>'
             + "".join(f'<text x="174" y="{122+i*19}" fill="#192634" font-family="serif" font-size="18">{G.xml(t)}</text>' for i,t in enumerate(rows[:8])) +
             f'<text x="611" y="278" fill="{color}" text-anchor="end" font-family="serif" font-size="16">{G.xml(ex["code"])}</text></svg>')
        yield dict(title=title,line=status,png=buf.getvalue(),svg=svg)

