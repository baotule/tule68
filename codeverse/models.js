/* CODEVERSE — Vũ Trụ Lập Trình · 10 động cơ sa bàn SVG tương tác
   (offline file://, không fetch, không font/thư viện ngoài, CSS tự chứa tiền tố cv-).
   Hợp đồng: window.CODE_MODELS = { stage, blocks, varbox, branch, loop, func,
   pyrun, debug, project, flow }; mỗi hàm (mount, ctx) với
   ctx = { node, domain, href(code), reduced, onDone() }.
   Preset riêng từng nút lấy từ node.scratch / node.python / node.pyout /
   node.title / node.code. onDone() chỉ gọi khi thao tác đạt.
   Mèo Scratch: nguyên SVG asset gốc trong mẫu kiến trúc
   mau-kien-truc-codeverse.html, nhúng inline, không tự vẽ thay. */
(function(){
"use strict";
function h(tag,cls,html){ var e=document.createElement(tag); if(cls)e.className=cls;
  if(html!=null)e.innerHTML=html; return e; }
function esc(t){ return String(t==null?"":t).replace(/&/g,"&amp;").replace(/</g,"&lt;")
  .replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
function clamp(v,a,b){ return Math.max(a,Math.min(b,v)); }
function isReduced(ctx){ return !!(ctx&&ctx.reduced)||
  document.body.classList.contains("lite")||document.body.classList.contains("reduce-motion"); }
function seedOf(s){ var x=7; String(s||"").split("").forEach(function(c){x=(x*31+c.charCodeAt(0))%9973;}); return x; }
function rng(seed){ var x=seed||7; return function(){ x=(x*1103515245+12345)%2147483648; return x/2147483648; }; }
function shuffled(arr,seed){ var a=arr.slice(),r=rng(seed);
  for(var i=a.length-1;i>0;i--){ var j=Math.floor(r()*(i+1)); var t=a[i];a[i]=a[j];a[j]=t; } return a; }

/* ---------- mèo Scratch gốc (nhúng inline) ---------- */
var CAT_INNER="<g> <g stroke=\"none\" fill-rule=\"evenodd\"> <g> <g> <g> <path d=\"M 21.9 73.8 C 19.5 73.3 16.6 72.5 14.2 70.3 C 8.7 65.4 7 57.3 3.2 59.4 C -0.7 61.5 -0.6 74.6 11.6 78.6 C 15.8 80 19.6 80 22.7 79.9 C 23.5 79.9 30.4 79.2 32.8 75.8 C 35.2 72.4 33.5 71.5 32.7 71.1 C 31.8 70.6 25.3 74.4 21.9 73.8 Z \" stroke=\"#001026\" stroke-width=\"1.2\" fill=\"#FFAB19\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M 3.8 59.6 C 1.8 60.2 0.8 64.4 1.8 67.9 C 2.8 71.4 4.4 73.2 5.7 74.5 C 5.5 73.8 5.1 71.6 6.8 70.3 C 8.9 68.6 12.6 69.5 12.6 69.5 C 12.6 69.5 9.5 65.7 7.9 63 C 6.3 60.7 5.8 59.2 3.8 59.6 Z \" fill=\"#FFFFFF\" stroke-width=\"1\"/> </g> <path d=\"M37.7,81.5 C35.9,82.7 29.7,87.1 21.8,89.6 L21.4,89.7 C21,89.8 20.8,90.3 21,90.7 C22.7,93.1 25.8,97.9 20.3,99.6 C15,101.3 5.1,87.2 9.3,83.5 C11.2,82.1 12.9,82.8 13.8,83.2 C14.3,83.4 14.8,83.4 15.3,83.3 C16.5,82.9 18.7,82.1 20.4,81.2 C24.7,79 25.7,78.1 27.7,76.6 C29.7,75.1 34.3,71.4 38,74.6 C41.2,77.3 39.4,80.3 37.7,81.5 Z\" stroke=\"#001026\" stroke-width=\"1.2\" fill=\"#FFAB19\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M53.6,60.7 C54.1,61.1 60.2,68.3 62.2,66.5 C64.6,64.4 67.9,60.3 71.5,63.6 C75.1,66.9 68.3,72.5 65.4,74 C58.5,77.1 52.9,71.2 51.7,69.6 C50.5,68 48.4,65.3 48.4,62.7 C48.5,59.9 51.9,59.2 53.6,60.7 Z\" stroke=\"#001026\" stroke-width=\"1.2\" fill=\"#FFAB19\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <g> <path d=\"M 46.2 76.7 C 47.4 75.8 48.6 74.3 50.2 72 C 51.5 70.1 52.9 66.4 52.9 66.4 C 53.8 63.9 54.4 59.1 51.1 59.2 C 48.9 59.3 46.9 59 43.5 58.5 C 37.5 57.3 36.4 56.5 33.9 60.6 C 31.2 65.4 24.3 68.9 32.8 77.2 C 32.8 77.2 37.7 81 43.6 86.8 C 47.6 90.7 53.9 96.3 56.1 98.2 C 56.6 98.6 57.2 98.8 57.8 98.9 C 67.5 99.8 74.7 98.8 74.7 94.5 C 74.7 87.3 60.4 89.8 60.4 89.8 C 60.4 89.8 55.8 85.9 53.7 84 L 46.2 76.7 Z \" stroke=\"#001026\" stroke-width=\"1.2\" fill=\"#FFAB19\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M 50.6 70 C 50.6 70 52.5 67.5 48.2 64.8 C 43.7 61.9 42 65.1 40.2 67.5 C 38.2 70.6 40.2 72.1 42.2 73.9 C 43.8 75.4 45.3 76.6 45.3 76.6 C 45.3 76.6 48.4 74.5 50.6 70 Z \" fill=\"#FFFFFF\" stroke-width=\"1\"/> </g> <path d=\"M30.2,68.4 C32.4,71.2 35.8,74.7 31.5,77.6 C25.6,80.9 20.7,70.9 19.7,67.4 C18.8,64.3 21.4,62.3 23.6,60.6 C27.9,57.5 31.5,54.7 35.5,56.2 C40.5,58 36.9,62 34.4,63.8 C32.9,64.9 31.4,66.1 30.3,66.8 C30,67.3 29.9,67.9 30.2,68.4 Z\" stroke=\"#001026\" stroke-width=\"1.2\" fill=\"#FFAB19\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <g> <path d=\"M 53.1 9 C 50.8 8.6 48.4 8.4 45.6 8.6 C 40.9 8.8 36.4 10.5 36.4 10.5 L 24.3 2.6 C 23.9 2.4 23.4 2.7 23.5 3.1 L 25.6 21 C 26.2 20.2 15 33.8 22.1 45.2 C 29.2 56.6 44.3 61.7 63.1 58 C 81.9 54.3 86.3 43.5 85.1 37.8 C 83.9 32.1 76.8 30 76.8 30 C 76.8 30 76.7 25.5 73.5 20 C 71.6 16.7 65.2 12 65.2 12 L 62.6 1.3 C 62.5 0.9 62 0.8 61.7 1 L 53.1 9 Z \" stroke=\"#001026\" stroke-width=\"1.2\" fill=\"#FFAB19\"/> <path d=\"M 76.5 30.4 C 76.5 30.4 83.4 32.2 84.6 37.9 C 85.8 43.6 81 53.9 62.4 57.5 C 38.2 62.5 26.7 48.1 33.4 37.5 C 40.1 26.8 51.6 35.9 60 35.3 C 67.2 34.8 68 28.5 76.5 30.4 Z \" fill=\"#FFFFFF\" stroke-width=\"1\"/> <path d=\"M 45 41.1 C 45 40.7 45.4 40.4 45.8 40.5 C 47.7 41.2 53.1 42.8 59.1 43.2 C 64.5 43.5 67.7 43.2 69.2 42.9 C 69.7 42.8 70.1 43.3 69.9 43.8 C 69 46.5 65.2 54 54.7 53.4 C 45.6 52.4 44.7 46 45 41.1 Z \" stroke=\"#001026\" stroke-width=\"1.2\" fill=\"#FFFFFF\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M 83 35.4 C 83 35.4 90.2 35.3 94.9 31.5 \" stroke=\"#001026\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"/> <path d=\"M 83.4 41.3 C 83.4 41.3 87.3 43.2 93.6 42.7 \" stroke=\"#001026\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"/> <path d=\"M 59.6 32.7 C 61.7 32.7 63.9 32.9 64 33.6 C 64.1 35 62.6 37.8 61 37.9 C 59.2 38.1 55 35.6 55 34 C 54.9 32.8 57.6 32.7 59.6 32.7 Z \" stroke=\"#001026\" stroke-width=\"1.2\" fill=\"#001026\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M 14.6 31.2 C 14.6 31.2 23.2 34 26.7 37.1 \" stroke=\"#001026\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"/> <path d=\"M 15.3 41.2 C 15.3 41.2 22.7 42.3 27 40.6 \" stroke=\"#001026\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"/> <g> <path d=\"M 71.4 21 C 74.3 25.5 74.4 30.6 71.6 32.4 C 68.8 34.2 64.2 32.1 61.2 27.6 C 58.3 23.1 58.2 18 61 16.2 C 63.8 14.3 68.5 16.5 71.4 21 Z \" stroke=\"#001026\" stroke-width=\"1.2\" fill=\"#FFFFFF\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M 71 26.7 C 71 27.8 70.2 28.7 69.2 28.7 C 68.2 28.7 67.4 27.8 67.4 26.7 C 67.4 25.6 68.2 24.7 69.2 24.7 C 70.2 24.7 71 25.6 71 26.7 \" fill=\"#001026\" stroke-width=\"1\"/> </g> <g> <path d=\"M 46.6 23.8 C 49.6 28.2 49.4 33.6 46.7 35.5 C 43.4 37.4 39 36 36 31.6 C 32.9 27.2 32.7 21.5 35.8 19.3 C 38.9 17 43.6 19.4 46.6 23.8 Z \" stroke=\"#001026\" stroke-width=\"1.2\" fill=\"#FFFFFF\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M 46 29.6 C 46 30.7 45.2 31.6 44.2 31.6 C 43.2 31.6 42.4 30.7 42.4 29.6 C 42.4 28.5 43.2 27.6 44.2 27.6 C 45.2 27.7 46 28.5 46 29.6 \" fill=\"#001026\" stroke-width=\"1\"/> </g> </g> </g> </g> </g> </g>";
function catG(x,y,w,flip,cls){
  var s=(w/95.18).toFixed(4);
  var tr=flip?("translate("+(x+w)+" "+y+") scale(-"+s+" "+s+")")
             :("translate("+x+" "+y+") scale("+s+")");
  return "<g transform='"+tr+"'><g class='"+(cls||"cv-cat")+"'>"+CAT_INNER+"</g></g>";
}
function starPath(cx,cy,r,fill){
  var p="",i,a,rr;
  for(i=0;i<10;i++){ a=-Math.PI/2+i*Math.PI/5; rr=i%2?r*0.45:r;
    p+=(i?"L":"M")+(cx+rr*Math.cos(a)).toFixed(1)+" "+(cy+rr*Math.sin(a)).toFixed(1); }
  return "<path d='"+p+"Z' fill='"+(fill||"#f2a007")+"' stroke='#b45309' stroke-width='2' stroke-linejoin='round'/>";
}
window.CODE_CAT_SVG=function(opts){ opts=opts||{};
  return "<svg viewBox='0 0 96 102' role='img' aria-label='Mèo Scratch'>"+catG(0,0,95,opts.flip)+"</svg>"; };

/* ---------- preset từ node ---------- */
function scratchLines(node){
  var s=node&&node.scratch;
  if(Array.isArray(s))return s.map(function(x){
    return typeof x==="string"?x:(x&&(x.text||x.label||x.cmd))||"";}).filter(Boolean);
  if(typeof s==="string"&&s.trim())return s.split(/\r?\n/).filter(function(x){return x.trim();});
  return [];
}
function pyText(node){
  var s=node&&node.python;
  if(Array.isArray(s))s=s.join("\n");
  if(typeof s==="string"&&s.trim())return s.replace(/^\r?\n/,"").replace(/\s+$/,"");
  return 'print("'+((node&&node.title)||"CODEVERSE")+'")';
}
function pyoutLines(node){
  var s=node&&node.pyout;
  if(Array.isArray(s))return s.map(String);
  if(typeof s==="string"&&s.trim())return s.replace(/\s+$/,"").split(/\r?\n/);
  var out=[];
  pyText(node).split(/\r?\n/).forEach(function(l){
    var m=l.match(/print\s*\(\s*(?:"([^"]*)"|'([^']*)')\s*\)/);
    if(m)out.push(m[1]!=null?m[1]:m[2]);
  });
  return out.length?out:[(node&&node.title)||"Đạt!"];
}
function scratchColor(t){
  var s=String(t).toLowerCase();
  if(/cờ xanh|khi bấm|khi nhấn|khi nhận|phát tin/.test(s))return "#f2a007";
  if(/lặp|mãi mãi|đợi|nếu|không thì|dừng/.test(s))return "#ffab19";
  if(/di chuyển|đi tới|quay|tới x|đổi x|đổi y|hướng|lướt/.test(s))return "#4c97ff";
  if(/nói|nghĩ|trang phục|phông|hiện|ẩn|kích thước|màu/.test(s))return "#9966ff";
  if(/chạm|hỏi|khoảng cách|phím|chuột|cảm biến/.test(s))return "#5cb1d6";
  if(/đặt|thay đổi|thêm|danh sách|biến|điểm|mạng/.test(s))return "#ff8c1a";
  if(/âm thanh|phát tiếng|trống|nốt/.test(s))return "#cf63cf";
  if(/bút|vẽ|đóng dấu|xóa/.test(s))return "#0fbd8c";
  return "#4c97ff";
}

/* ---------- CSS tự chứa cv- ---------- */
if(!document.getElementById("cv-models-css")){
  var css=document.createElement("style"); css.id="cv-models-css";
  css.textContent=
  ".cv-wrap{font-weight:600}"+
  ".cv-mission{margin:2px 0 10px;color:var(--muted,#54627d)}"+
  ".cv-mission b{color:var(--text,#14213d)}"+
  ".cv-preset{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:8px 0}"+
  "@media(max-width:700px){.cv-preset{grid-template-columns:1fr}}"+
  ".cv-preset h5{margin:0 0 6px;font-size:14px;letter-spacing:.02em}"+
  ".cv-chips{display:flex;flex-direction:column;gap:6px;align-items:flex-start}"+
  ".cv-chip{color:#fff;font-weight:800;padding:7px 14px;border-radius:11px 11px 11px 4px;"+
  "box-shadow:0 3px 0 rgba(0,0,0,.2);font-size:14.5px;max-width:100%;overflow-wrap:anywhere}"+
  ".cv-py,.cv-term{margin:0;border-radius:14px;padding:13px 15px;overflow:auto;white-space:pre;tab-size:4;"+
  "font-family:ui-monospace,Consolas,'Courier New',monospace;font-size:14.5px;line-height:1.6;max-height:230px}"+
  ".cv-py{background:#141b2e;color:#e8ecff}.cv-term{background:#0a0f1e;color:#a7f3c9;min-height:52px}"+
  ".cv-term.cv-err{color:#ffb3b3}"+
  ".cv-stage{position:relative;background:linear-gradient(180deg,var(--surface2,#eef3fb),var(--surface,#fff));"+
  "border:2px solid var(--border,#d5def0);border-radius:20px;padding:6px;margin:10px 0;overflow:hidden}"+
  ".cv-svg{width:100%;height:auto;display:block}"+
  ".cv-svg text{font-family:'Baloo 2','Segoe UI',system-ui,sans-serif;font-weight:700}"+
  ".cv-title{font-size:21px;font-weight:800;fill:var(--text,#14213d)}"+
  ".cv-label{font-size:15px;fill:var(--muted,#54627d)}"+
  ".cv-big{font-size:24px;font-weight:800;fill:var(--text,#14213d)}"+
  ".cv-white{fill:#fff}.cv-gridline{stroke:var(--border,#d5def0);stroke-width:1.5}"+
  ".cv-clickable{cursor:pointer}.cv-clickable:hover{filter:brightness(1.08)}"+
  ".cv-controls{display:flex;flex-wrap:wrap;gap:9px;align-items:center;margin:10px 0}"+
  ".cv-btn{padding:11px 20px;border:0;border-radius:16px 16px 16px 5px;background:var(--accent,#0e8a5f);"+
  "color:#fff;font:inherit;font-weight:800;cursor:pointer;box-shadow:0 4px 0 rgba(0,0,0,.18)}"+
  ".cv-btn:active{transform:translateY(2px);box-shadow:0 2px 0 rgba(0,0,0,.18)}"+
  ".cv-btn:disabled{opacity:.45;cursor:not-allowed}"+
  ".cv-btn.cv-ghost{background:var(--surface2,#eef3fb);color:var(--text,#14213d);border:1px solid var(--border,#d5def0)}"+
  ".cv-btn.cv-stepb{background:#2f7de1}.cv-btn.cv-runb{background:linear-gradient(120deg,#6c3fd4,#0e8a5f)}"+
  ".cv-pal{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}"+
  ".cv-blk{border:0;color:#fff;font:inherit;font-weight:800;padding:11px 16px;cursor:pointer;"+
  "border-radius:13px 13px 13px 4px;box-shadow:0 4px 0 rgba(0,0,0,.22);text-align:left}"+
  ".cv-blk:active{transform:translateY(2px)}"+
  ".cv-stack{min-height:58px;border:2px dashed var(--border,#d5def0);border-radius:16px;padding:10px;"+
  "display:flex;flex-direction:column;gap:7px;align-items:flex-start;background:var(--surface2,#eef3fb)}"+
  ".cv-stack .cv-blk{cursor:pointer}.cv-stack .cv-ok{outline:3px solid #0e8a5f;outline-offset:1px}"+
  ".cv-stack .cv-wrong{outline:3px solid #d64545;outline-offset:1px}"+
  ".cv-empty{color:var(--muted,#54627d);font-weight:700}"+
  ".cv-fb{margin-top:12px;padding:13px 16px;border-radius:16px;border:2px solid var(--border,#d5def0);"+
  "background:var(--surface2,#eef3fb);min-height:52px}"+
  ".cv-fb.cv-good{border-color:#0e8a5f;background:color-mix(in srgb,#0e8a5f 13%,var(--surface,#fff))}"+
  ".cv-fb.cv-warn{border-color:#f2a007;background:color-mix(in srgb,#f2a007 13%,var(--surface,#fff))}"+
  ".cv-fb.cv-bad{border-color:#d64545;background:color-mix(in srgb,#d64545 12%,var(--surface,#fff))}"+
  ".cv-slider{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:8px 0;font-weight:800}"+
  ".cv-slider input[type=range]{width:min(380px,78vw);accent-color:#6c3fd4}"+
  ".cv-slider output{background:#141b2e;color:#a7f3c9;border-radius:10px;padding:3px 13px;"+
  "font-family:ui-monospace,Consolas,monospace}"+
  ".cv-check{display:inline-flex;gap:8px;align-items:center;font-weight:800;cursor:pointer}"+
  ".cv-select{font:inherit;font-weight:800;padding:9px 12px;border-radius:12px;"+
  "border:1px solid var(--border,#d5def0);background:var(--surface,#fff);color:var(--text,#14213d)}"+
  ".cv-code-lines{display:flex;flex-direction:column;gap:3px;background:#141b2e;border-radius:14px;padding:12px}"+
  ".cv-code-line{display:flex;gap:12px;text-align:left;border:0;border-radius:9px;padding:7px 10px;cursor:pointer;"+
  "background:transparent;color:#e8ecff;font-family:ui-monospace,Consolas,monospace;font-size:14.5px;white-space:pre;overflow:auto}"+
  ".cv-code-line .cv-ln{color:#7d8bb0;min-width:2ch;text-align:right}"+
  ".cv-code-line.cv-cur{background:rgba(242,160,7,.28)}"+
  ".cv-code-line.cv-sel{background:rgba(214,69,69,.35);outline:2px solid #d64545}"+
  ".cv-code-line.cv-fixed{background:rgba(14,138,95,.32)}"+
  ".cv-shake{animation:cvShake .45s ease-in-out}"+
  "@keyframes cvShake{0%,100%{transform:none}25%{transform:translateX(-7px)}75%{transform:translateX(7px)}}"+
  ".cv-flash{animation:cvFlash .5s ease-in-out 2}"+
  "@keyframes cvFlash{50%{opacity:.25}}"+
  ".cv-pop{transform-box:fill-box;transform-origin:center;animation:cvPop .55s cubic-bezier(.2,1.5,.4,1) both}"+
  "@keyframes cvPop{from{transform:scale(.4);opacity:0}to{transform:scale(1);opacity:1}}"+
  ".cv-confetti{position:absolute;inset:0;pointer-events:none}"+
  ".cv-confetti circle{animation:cvConf 1.15s ease-out forwards}"+
  "@keyframes cvConf{from{transform:translateY(0);opacity:1}to{transform:translateY(150px);opacity:0}}"+
  ".cv-catmove{transition:transform .5s ease}"+
  "body.lite .cv-shake,body.lite .cv-flash,body.lite .cv-pop,body.lite .cv-confetti circle{animation:none!important}"+
  "body.lite .cv-catmove{transition:none!important}"+
  "@media(prefers-reduced-motion:reduce){.cv-shake,.cv-flash,.cv-pop,.cv-confetti circle{animation:none!important}}";
  document.head.appendChild(css);
}

/* ---------- khung sa bàn dùng chung ---------- */
function scaffold(mount,ctx,opts){
  opts=opts||{};
  var node=ctx.node||{};
  mount.innerHTML="";
  var wrap=h("div","cv-wrap");
  wrap.appendChild(h("p","cv-mission",
    "<b>Nhiệm vụ "+esc(node.code||"")+" · "+esc(node.title||"")+".</b> "+esc(opts.mission||node.goal||"")));
  if(opts.preset!==false){
    var lines=scratchLines(node);
    var pre=h("div","cv-preset");
    var l=h("div"); l.appendChild(h("h5",null,"Khối Scratch của nút này"));
    var chips=h("div","cv-chips");
    (lines.length?lines:["khi bấm cờ xanh","nói "+(node.title||"")+" trong 2 giây"]).slice(0,7)
      .forEach(function(t){
        var c=h("span","cv-chip",esc(String(t).trim())); c.style.background=scratchColor(t);
        chips.appendChild(c);
      });
    l.appendChild(chips);
    var r=h("div"); r.appendChild(h("h5",null,"Python tương ứng"));
    var p=h("pre","cv-py"); p.textContent=pyText(node); r.appendChild(p);
    pre.appendChild(l); pre.appendChild(r); wrap.appendChild(pre);
  }
  var stage=h("div","cv-stage"); wrap.appendChild(stage);
  var extra=h("div","cv-extra"); wrap.appendChild(extra);
  var below=h("div","cv-below"); wrap.appendChild(below);
  var controls=h("div","cv-controls");
  var runBtn=h("button","cv-btn cv-runb","▶ Chạy"); runBtn.type="button";
  var stepBtn=h("button","cv-btn cv-stepb","Từng bước →"); stepBtn.type="button";
  var resetBtn=h("button","cv-btn cv-ghost","↺ Đặt lại"); resetBtn.type="button";
  controls.appendChild(runBtn); controls.appendChild(stepBtn); controls.appendChild(resetBtn);
  wrap.appendChild(controls);
  var fb=h("div","cv-fb"); fb.setAttribute("role","status"); fb.setAttribute("aria-live","polite");
  fb.innerHTML=esc(opts.hint||"Dự đoán xong rồi, hãy thao tác và bấm Chạy để kiểm chứng.");
  wrap.appendChild(fb);
  mount.appendChild(wrap);
  var doneSent=false;
  var api={wrap:wrap,stage:stage,extra:extra,below:below,controls:controls,fb:fb,
    runBtn:runBtn,stepBtn:stepBtn,resetBtn:resetBtn,node:node,ctx:ctx,
    reduced:isReduced(ctx),
    alive:function(){ return document.body.contains(mount); },
    setFb:function(kind,html){ fb.className="cv-fb"+(kind?" cv-"+kind:""); fb.innerHTML=html; },
    info:function(m){ api.setFb("",m); },
    warn:function(m){ api.setFb("warn","⚠ "+m); },
    bad:function(m){ api.setFb("bad","✕ "+m); api.shake(); },
    good:function(m){ api.setFb("good","★ <b>Đạt!</b> "+m); api.confetti(); api.done(); },
    done:function(){ if(!doneSent){ doneSent=true; if(ctx.onDone)ctx.onDone(); } },
    shake:function(){ if(api.reduced)return; stage.classList.remove("cv-shake");
      void stage.offsetWidth; stage.classList.add("cv-shake"); },
    confetti:function(){ if(api.reduced)return;
      var old=stage.querySelector(".cv-confetti"); if(old)old.remove();
      var colors=["#f2a007","#4c97ff","#9966ff","#0e8a5f","#ff8c1a"],circles="",r=rng(seedOf(node.code));
      for(var i=0;i<26;i++)circles+="<circle cx='"+(30+r()*540)+"' cy='"+(10+r()*40)+
        "' r='"+(4+r()*5)+"' fill='"+colors[i%5]+"' style='animation-delay:"+(r()*.35)+"s'/>";
      var ov=h("div","cv-confetti","<svg viewBox='0 0 600 220' width='100%' height='100%'>"+circles+"</svg>");
      stage.appendChild(ov); setTimeout(function(){ if(ov.parentNode)ov.remove(); },1700); },
    bind:function(handlers){
      if(handlers.run)runBtn.addEventListener("click",handlers.run);
      if(handlers.step)stepBtn.addEventListener("click",handlers.step);
      if(handlers.reset)resetBtn.addEventListener("click",handlers.reset);
      if(handlers.runLabel)runBtn.textContent=handlers.runLabel;
      if(handlers.stepLabel)stepBtn.textContent=handlers.stepLabel;
    },
    later:function(fn,ms){ if(api.reduced){ fn(); return; }
      setTimeout(function(){ if(api.alive())fn(); },ms); }
  };
  return api;
}
function svgWrap(inner,vb){ return "<svg class='cv-svg' viewBox='"+(vb||"0 0 640 400")+
  "' role='img'>"+inner+"</svg>"; }
function titleText(t,x,y){ return "<text class='cv-title' x='"+(x||32)+"' y='"+(y||42)+"'>"+esc(t)+"</text>"; }

/* ===== 1. stage — sân khấu lưới: xếp khối đưa mèo tới sao ===== */
function modelStage(mount,ctx){
  var api=scaffold(mount,ctx,{preset:true,
    mission:"Xếp khối lệnh đưa mèo từ góc dưới trái tới ngôi sao ở góc trên phải (lưới 6 cột × 4 hàng). Bấm khối để thêm, bấm khối trong chương trình để gỡ.",
    hint:"Gợi ý: cần tiến ngang 5 ô và lên 3 ô. Thứ tự nào cũng tới, miễn đủ hai hướng."});
  var COLS=6,ROWS=4,prog=[],px=0,py=0,dir=0,idx=0,busy=false,bump=-1;
  var CMDS={fwd:{label:"➜ tiến 1 ô",color:"#4c97ff"},
            up:{label:"⬆ quay lên rồi tiến 1 ô",color:"#9966ff"},
            right:{label:"↷ quay phải rồi tiến 1 ô",color:"#0e8a5f"},
            say:{label:"💬 nói “Sắp tới rồi!”",color:"#9966ff"}};
  var pal=h("div","cv-pal");
  Object.keys(CMDS).forEach(function(k){
    var b=h("button","cv-blk",CMDS[k].label); b.type="button"; b.style.background=CMDS[k].color;
    b.addEventListener("click",function(){
      if(busy)return;
      if(prog.length>=16){ api.warn("Chương trình đã dài 16 khối — gỡ bớt khối thừa rồi chạy nhé."); return; }
      prog.push(k); renderStack(); api.info("Đã thêm khối thứ "+prog.length+". Bấm Chạy hoặc Từng bước để xem mèo đi.");
    });
    pal.appendChild(b);
  });
  var clear=h("button","cv-btn cv-ghost","Xóa chương trình"); clear.type="button";
  clear.addEventListener("click",function(){ if(busy)return; prog=[]; resetPos(); renderStack(); render();
    api.info("Đã xóa chương trình. Xếp lại từ đầu nhé."); });
  pal.appendChild(clear); api.extra.appendChild(pal);
  var stack=h("div","cv-stack"); api.below.appendChild(stack);
  function renderStack(active){
    stack.innerHTML=prog.length?"":"<span class='cv-empty'>Chương trình của em (trống) — bấm khối ở trên để xếp vào.</span>";
    prog.forEach(function(k,i){
      var b=h("button","cv-blk"+(i===active?" cv-ok":""),(i+1)+". "+CMDS[k].label);
      b.type="button"; b.style.background=CMDS[k].color;
      b.addEventListener("click",function(){ if(busy)return; prog.splice(i,1); resetPos(); renderStack(); render(); });
      stack.appendChild(b);
    });
  }
  function cellXY(cx,cy){ return [70+cx*88, 318-cy*76]; }
  function render(){
    var g="",i,j;
    for(i=0;i<COLS;i++)for(j=0;j<ROWS;j++){
      var p=cellXY(i,j);
      g+="<rect x='"+(p[0]-40)+"' y='"+(p[1]-34)+"' width='80' height='68' rx='12' fill='"+
        ((i===px&&j===py)?"rgba(76,151,255,.20)":"rgba(127,150,190,.08)")+
        "' stroke='var(--border,#d5def0)' stroke-width='1.5'/>";
      if(bump===i*10+j)g+="<rect class='cv-flash' x='"+(p[0]-40)+"' y='"+(p[1]-34)+
        "' width='80' height='68' rx='12' fill='rgba(214,69,69,.35)'/>";
    }
    for(i=0;i<COLS;i++)g+="<text class='cv-label' x='"+cellXY(i,0)[0]+"' y='372' text-anchor='middle'>x="+(i+1)+"</text>";
    for(j=0;j<ROWS;j++)g+="<text class='cv-label' x='18' y='"+(cellXY(0,j)[1]+5)+"'>y="+(j+1)+"</text>";
    var sp=cellXY(COLS-1,ROWS-1), cp=cellXY(px,py);
    g+="<g class='cv-pop'>"+starPath(sp[0],sp[1]-4,30)+"</g>";
    g+="<g class='cv-catmove'>"+catG(cp[0]-34,cp[1]-44,68,dir===1)+"</g>";
    g+=titleText(api.node.title,32,40);
    g+="<text class='cv-label' x='32' y='66'>Mèo ở cột "+(px+1)+"/6 · hàng "+(py+1)+
       "/4 · hướng "+(dir===1?"lên ⬆":"phải ➜")+" · đã chạy "+idx+"/"+prog.length+" khối</text>";
    api.stage.innerHTML=svgWrap(g);
  }
  function resetPos(){ px=0;py=0;dir=0;idx=0;bump=-1; }
  function execOne(){
    if(idx>=prog.length)return false;
    var k=prog[idx]; idx++;
    if(k==="up")dir=1; if(k==="right")dir=0;
    if(k!=="say"){
      var nx=px+(dir===0?1:0), ny=py+(dir===1?1:0);
      if(nx>=COLS||ny>=ROWS){ bump=px*10+py;
        api.warn("Mèo chạm biên sân khấu ở cột "+(px+1)+", hàng "+(py+1)+
          " — lệnh tiến nữa không đi được. Quan sát hướng mèo rồi sửa chương trình."); }
      else { px=nx; py=ny; bump=-1; }
    }
    renderStack(idx-1); render();
    return true;
  }
  function finish(){
    if(px===COLS-1&&py===ROWS-1)
      api.good("Mèo tới ngôi sao sau "+prog.length+" khối lệnh. Giải thích: tiến ngang đủ 5 ô, lên đủ 3 ô — máy chạy đúng từng lệnh em xếp.");
    else if(bump<0)
      api.warn("Chưa tới sao: mèo dừng ở cột "+(px+1)+"/6, hàng "+(py+1)+
        "/4. Còn thiếu "+(COLS-1-px)+" ô ngang và "+(ROWS-1-py)+" ô lên — thêm khối rồi chạy lại.");
  }
  function runAll(){
    if(busy)return;
    if(!prog.length){ api.warn("Chương trình đang trống — xếp ít nhất một khối lệnh trước đã."); return; }
    resetPos(); render(); busy=true; api.runBtn.disabled=true;
    (function next(){
      if(!api.alive())return;
      if(execOne()){ api.later(next,api.reduced?0:520); }
      else { busy=false; api.runBtn.disabled=false; finish(); }
    })();
  }
  api.bind({run:runAll,
    step:function(){ if(busy)return;
      if(!prog.length){ api.warn("Chương trình đang trống — xếp khối lệnh trước đã."); return; }
      if(idx>=prog.length){ resetPos(); renderStack(); render();
        api.info("Đã về đầu chương trình. Bấm Từng bước để chạy lại từng khối."); return; }
      execOne(); if(idx>=prog.length)finish();
      else api.info("Đã chạy khối "+idx+"/"+prog.length+". Mèo ở cột "+(px+1)+", hàng "+(py+1)+"."); },
    reset:function(){ if(busy)return; resetPos(); renderStack(); render();
      api.info("Đã đặt mèo về góc dưới trái, chương trình giữ nguyên để sửa tiếp."); }});
  renderStack(); render();
}

/* ===== 2. blocks — xếp khối Scratch đúng thứ tự ===== */
function modelBlocks(mount,ctx){
  var lines=scratchLines(ctx.node);
  if(lines.length<3)lines=["khi bấm cờ xanh","di chuyển 10 bước","nói Xin chào! trong 2 giây",
    "lặp lại 4 lần","nếu chạm sao thì thắng"];
  lines=lines.slice(0,8);
  var api=scaffold(mount,ctx,{preset:false,
    mission:"Các khối lệnh của nút này đang bị xáo trộn. Bấm khối theo đúng thứ tự chương trình chạy, rồi bấm Chạy kiểm tra.",
    hint:"Nghĩ như máy: khối nào chạy đầu tiên? Sự kiện cờ xanh luôn mở đầu chương trình."});
  var order=shuffled(lines.map(function(_,i){return i;}),seedOf(ctx.node.code));
  if(order.every(function(v,i){return v===i;}))order.reverse();
  var stackIdx=[],checked=-1,wrongAt=-1;
  var pal=h("div","cv-pal"); api.extra.appendChild(pal);
  var stack=h("div","cv-stack"); api.below.appendChild(stack);
  function renderPal(){
    pal.innerHTML="";
    order.forEach(function(li){
      if(stackIdx.indexOf(li)>=0)return;
      var b=h("button","cv-blk",esc(String(lines[li]).trim())); b.type="button";
      b.style.background=scratchColor(lines[li]);
      b.addEventListener("click",function(){ stackIdx.push(li); checked=-1; wrongAt=-1;
        renderPal(); renderStack(); render(); });
      pal.appendChild(b);
    });
    if(!pal.children.length)pal.innerHTML="<span class='cv-empty'>Đã xếp hết khối — bấm Chạy kiểm tra nhé.</span>";
  }
  function renderStack(){
    stack.innerHTML=stackIdx.length?"":"<span class='cv-empty'>Chương trình của em (trống)</span>";
    stackIdx.forEach(function(li,i){
      var cls=i===wrongAt?" cv-wrong":(i<=checked?" cv-ok":"");
      var b=h("button","cv-blk"+cls,(i+1)+". "+esc(String(lines[li]).trim())); b.type="button";
      b.style.background=scratchColor(lines[li]);
      b.addEventListener("click",function(){ stackIdx.splice(i,1); checked=-1; wrongAt=-1;
        renderPal(); renderStack(); render(); });
      stack.appendChild(b);
    });
  }
  function render(){
    var done=stackIdx.length===lines.length&&wrongAt<0&&checked===lines.length-1;
    var g=titleText(api.node.title,32,42);
    g+="<text class='cv-label' x='32' y='70'>Đã xếp "+stackIdx.length+"/"+lines.length+
       " khối · đúng thứ tự thì mèo mới chạy được chương trình</text>";
    g+=catG(done?430:120,150,150,false,done?"cv-cat cv-pop":"cv-cat");
    if(done)g+="<g class='cv-pop'>"+starPath(560,150,34)+"</g>"+
      "<rect x='300' y='120' width='210' height='52' rx='16' fill='var(--surface2,#eef3fb)' stroke='var(--border,#d5def0)'/>"+
      "<text class='cv-big' x='405' y='154' text-anchor='middle'>Đúng thứ tự!</text>";
    else g+="<rect x='300' y='120' width='250' height='52' rx='16' fill='var(--surface2,#eef3fb)' stroke='var(--border,#d5def0)'/>"+
      "<text class='cv-label' x='425' y='152' text-anchor='middle'>Khối nào chạy trước, khối nào chạy sau?</text>";
    lines.forEach(function(_,i){
      g+="<circle cx='"+(90+i*62)+"' cy='356' r='17' fill='"+
        (i<=checked?"#0e8a5f":i===wrongAt?"#d64545":i<stackIdx.length?"#4c97ff":"rgba(127,150,190,.25)")+"'/>"+
        "<text class='cv-white' x='"+(90+i*62)+"' y='362' text-anchor='middle' font-size='16'>"+(i+1)+"</text>";
    });
    api.stage.innerHTML=svgWrap(g);
  }
  function check(upto){
    wrongAt=-1; checked=-1;
    var n=Math.min(upto,stackIdx.length);
    for(var i=0;i<n;i++){ if(stackIdx[i]!==i){ wrongAt=i; break; } checked=i; }
    renderStack(); render();
    return wrongAt<0&&stackIdx.length===lines.length;
  }
  api.bind({runLabel:"▶ Chạy kiểm tra",
    run:function(){
      if(stackIdx.length<lines.length){ api.warn("Còn thiếu "+(lines.length-stackIdx.length)+
        " khối chưa xếp vào chương trình."); return; }
      if(check(lines.length))api.good("Chương trình chạy đúng thứ tự từ khối đầu tới khối cuối. Thứ tự lệnh quyết định kết quả — đổi thứ tự là đổi chương trình.");
      else api.bad("Khối thứ "+(wrongAt+1)+" chưa khớp thứ tự chạy. Bấm vào khối đó để gỡ ra, nghĩ lại khối nào phải chạy ở vị trí này.");
    },
    step:function(){
      if(!stackIdx.length){ api.warn("Xếp ít nhất một khối rồi mới kiểm tra từng bước được."); return; }
      var before=checked;
      check(Math.min(stackIdx.length,before+2));
      if(wrongAt>=0)api.bad("Tới khối thứ "+(wrongAt+1)+" thì lệch thứ tự. Gỡ khối đó và xếp lại nhé.");
      else if(checked===lines.length-1)api.good("Kiểm tra từng bước đều khớp — chương trình đúng thứ tự trọn vẹn.");
      else api.info("Đúng tới khối thứ "+(checked+1)+". Bấm Từng bước để kiểm tra khối tiếp theo.");
    },
    reset:function(){ stackIdx=[]; checked=-1; wrongAt=-1; renderPal(); renderStack(); render();
      api.info("Đã gỡ hết khối về bảng chọn. Xếp lại theo thứ tự chạy nhé."); }});
  renderPal(); renderStack(); render();
}

/* ===== 3. varbox — hộp nhớ biến ===== */
function modelVarbox(mount,ctx){
  var vars=[],seen={};
  pyText(ctx.node).split(/\r?\n/).forEach(function(l){
    var m=l.match(/^\s*([A-Za-z_][\w]*)\s*=(?!=)\s*(.+?)\s*$/);
    if(!m||seen[m[1]]||vars.length>=5)return;
    var raw=m[2],val;
    if(/^-?\d+(\.\d+)?$/.test(raw))val=parseFloat(raw);
    else if(raw==="True")val=true; else if(raw==="False")val=false;
    else if(/^["']/.test(raw))val=raw.replace(/^["']|["']$/g,"");
    else if(/^\[/.test(raw))val=raw;
    else return;
    seen[m[1]]=1; vars.push({name:m[1],val:val,init:val});
  });
  if(!vars.some(function(v){return typeof v.val==="number";}))
    vars.unshift({name:"diem",val:0,init:0});
  if(vars.length<3)vars.push({name:"mang",val:3,init:3},{name:"ten",val:"Mèo Scratch",init:"Mèo Scratch"});
  var num=vars.filter(function(v){return typeof v.val==="number";})[0];
  var target=num.init+50;
  var api=scaffold(mount,ctx,{preset:true,
    mission:"Biến là hộp nhớ có tên. Hãy thay đổi biến "+num.name+" tới ít nhất "+target+
      " bằng các nút thao tác, quan sát hộp nhớ đổi giá trị, rồi bấm Chạy kiểm tra.",
    hint:"Mỗi lần bấm nút, máy gán giá trị mới vào hộp — giá trị cũ bị thay thế."});
  function typeLabel(v){ return typeof v==="number"?"số":typeof v==="boolean"?"đúng–sai":
    String(v).charAt(0)==="["?"danh sách":"chuỗi chữ"; }
  function render(){
    var g=titleText(api.node.title,32,42),w=Math.min(190,560/vars.length);
    vars.forEach(function(v,i){
      var x=40+i*(w+14),hot=v===num;
      g+="<g class='cv-pop'><rect x='"+x+"' y='110' width='"+w+"' height='170' rx='18' fill='"+
        (hot?"rgba(255,140,26,.16)":"var(--surface2,#eef3fb)")+"' stroke='"+(hot?"#ff8c1a":"var(--border,#d5def0)")+
        "' stroke-width='2.5'/>"+
        "<rect x='"+x+"' y='110' width='"+w+"' height='44' rx='18' fill='#ff8c1a'/>"+
        "<text class='cv-white' x='"+(x+w/2)+"' y='139' text-anchor='middle' font-size='19'>"+esc(v.name)+"</text>"+
        "<text class='cv-big' x='"+(x+w/2)+"' y='205' text-anchor='middle'>"+
        esc(typeof v.val==="boolean"?(v.val?"True":"False"):v.val)+"</text>"+
        "<text class='cv-label' x='"+(x+w/2)+"' y='240' text-anchor='middle'>kiểu "+typeLabel(v.val)+"</text></g>";
    });
    var pct=clamp((num.val-num.init)/50*100,0,100);
    g+="<rect x='40' y='318' width='560' height='22' rx='11' fill='rgba(127,150,190,.2)'/>"+
       "<rect x='40' y='318' width='"+(560*pct/100)+"' height='22' rx='11' fill='#0e8a5f'/>"+
       "<text class='cv-label' x='40' y='306'>"+esc(num.name)+" = "+num.val+" / đích "+target+"</text>";
    g+=catG(520,8,64);
    api.stage.innerHTML=svgWrap(g);
  }
  var pal=h("div","cv-pal");
  function opBtn(label,fn,color){
    var b=h("button","cv-blk",label); b.type="button"; b.style.background=color||"#ff8c1a";
    b.addEventListener("click",function(){ fn(); render(); }); pal.appendChild(b); return b;
  }
  opBtn("thay đổi "+num.name+" một lượng 10",function(){ num.val+=10;
    api.info(num.name+" vừa tăng 10, hộp nhớ đang giữ "+num.val+"."); });
  opBtn("thay đổi "+num.name+" một lượng -10",function(){ num.val-=10;
    if(num.val<0)api.warn(num.name+" đã xuống dưới 0 — biến số vẫn nhớ được số âm, nhưng điểm âm thì chưa đạt đích.");
    else api.info(num.name+" vừa giảm 10, còn "+num.val+"."); });
  opBtn("đặt "+num.name+" thành "+num.init,function(){ num.val=num.init;
    api.info("Đã gán lại "+num.name+" = "+num.init+" — giá trị cũ trong hộp bị thay thế."); },"#4c97ff");
  vars.forEach(function(v){
    if(typeof v.val==="boolean")opBtn("đổi "+v.name+" thành "+(!v.val?"True":"False"),function(){
      v.val=!v.val; api.info(v.name+" giờ là "+(v.val?"True (đúng)":"False (sai)")+"."); renderPalFix(); },"#59c059");
    if(typeof v.val==="string"&&v.val.charAt(0)!=="[")opBtn("đổi "+v.name+" thành “Lập trình viên nhí”",function(){
      v.val="Lập trình viên nhí"; api.info(v.name+" giờ giữ chuỗi “"+v.val+"”."); },"#9966ff");
  });
  function renderPalFix(){ /* nhãn nút đúng–sai cập nhật ở lần dựng sau; giá trị trên hộp là chuẩn */ }
  api.extra.appendChild(pal);
  api.bind({runLabel:"▶ Chạy kiểm tra",
    run:function(){
      if(num.val>=target)api.good(num.name+" = "+num.val+" đã đạt đích "+target+
        ". Biến nhớ giá trị mới nhất được gán — đó là cách chương trình theo dõi điểm, mạng, tên người chơi.");
      else api.warn(num.name+" mới "+num.val+", còn thiếu "+(target-num.val)+
        " nữa mới tới đích "+target+". Bấm nút thay đổi rồi kiểm tra lại.");
    },
    step:function(){ num.val+=10; render();
      if(num.val>=target)api.good("Từng bước cộng 10 đã đưa "+num.name+" tới "+num.val+" — đạt đích "+target+".");
      else api.info("Một bước: "+num.name+" = "+num.val+". Còn "+(target-num.val)+" nữa."); },
    reset:function(){ vars.forEach(function(v){v.val=v.init;}); render();
      api.info("Đã gán lại mọi biến về giá trị ban đầu như khi chương trình mới chạy."); }});
  render();
}

/* ===== 4. branch — điều kiện rẽ nhánh ===== */
function modelBranch(mount,ctx){
  var py=pyText(ctx.node),m=py.match(/(?:>=|>)\s*(\d+)/);
  var threshold=m?parseInt(m[1],10):50;
  var nameM=py.match(/if\s+([A-Za-z_][\w]*)/),vname=nameM?nameM[1]:"diem";
  var api=scaffold(mount,ctx,{preset:true,
    mission:"Kéo thanh "+vname+", chọn cách kết hợp điều kiện, rồi chạy để xem chương trình rẽ nhánh nào. Đạt khi nhánh ĐÚNG sáng lên.",
    hint:"Điều kiện chỉ có hai kết quả: đúng thì đi nhánh này, sai thì đi nhánh kia."});
  var value=clamp(threshold-15,0,100),submitted=false,mode="only",result=null;
  var row=h("div","cv-slider");
  row.innerHTML="<label>"+esc(vname)+" <input type='range' min='0' max='100' value='"+value+
    "' aria-label='Giá trị "+esc(vname)+"'></label><output>"+value+"</output>";
  var slider=row.querySelector("input"),out=row.querySelector("output");
  slider.addEventListener("input",function(){ value=+slider.value; out.textContent=value; result=null; render(); });
  api.extra.appendChild(row);
  var row2=h("div","cv-controls");
  var sel=h("select","cv-select");
  sel.innerHTML="<option value='only'>Chỉ điều kiện "+esc(vname)+" &gt;= "+threshold+"</option>"+
    "<option value='and'>VÀ (and) đã nộp bài</option><option value='or'>HOẶC (or) đã nộp bài</option>";
  sel.setAttribute("aria-label","Cách kết hợp điều kiện");
  sel.addEventListener("change",function(){ mode=sel.value; result=null; render(); });
  var chk=h("label","cv-check","<input type='checkbox'> đã nộp bài");
  chk.querySelector("input").addEventListener("change",function(e){ submitted=e.target.checked; result=null; render(); });
  row2.appendChild(sel); row2.appendChild(chk); api.extra.appendChild(row2);
  function cond(){ return value>=threshold; }
  function evalAll(){ return mode==="only"?cond():mode==="and"?(cond()&&submitted):(cond()||submitted); }
  function expr(){ return vname+" >= "+threshold+(mode==="only"?"":(mode==="and"?" and ":" or ")+"da_nop_bai"); }
  function render(){
    var c=cond(),r=result;
    var g=titleText(api.node.title,32,42);
    g+="<ellipse cx='320' cy='86' rx='86' ry='26' fill='#4c97ff'/>"+
       "<text class='cv-white' x='320' y='93' text-anchor='middle' font-size='17'>Bắt đầu</text>"+
       "<path d='M320 112v26' stroke='var(--muted,#54627d)' stroke-width='3'/>"+
       "<polygon points='320,138 470,196 320,254 170,196' fill='"+(r===null?"rgba(89,192,89,.18)":r?"rgba(14,138,95,.28)":"rgba(214,69,69,.22)")+
       "' stroke='#59c059' stroke-width='3'/>"+
       "<text class='cv-big' x='320' y='190' text-anchor='middle' font-size='19'>"+esc(expr())+"?</text>"+
       "<text class='cv-label' x='320' y='218' text-anchor='middle'>"+value+" &gt;= "+threshold+" là "+(c?"ĐÚNG":"SAI")+
       (mode!=="only"?" · đã nộp bài: "+(submitted?"ĐÚNG":"SAI"):"")+"</text>"+
       "<path d='M170 196H96v74' fill='none' stroke='"+(r===true?"#0e8a5f":"var(--border,#d5def0)")+"' stroke-width='"+(r===true?6:3)+"'/>"+
       "<path d='M470 196h74v74' fill='none' stroke='"+(r===false?"#d64545":"var(--border,#d5def0)")+"' stroke-width='"+(r===false?6:3)+"'/>"+
       "<text class='cv-label' x='120' y='186'>ĐÚNG</text><text class='cv-label' x='486' y='186'>SAI</text>"+
       "<rect x='26' y='270' width='150' height='62' rx='16' fill='"+(r===true?"#0e8a5f":"rgba(127,150,190,.18)")+"'/>"+
       "<text x='101' y='308' text-anchor='middle' font-size='19' fill='"+(r===true?"#fff":"var(--muted,#54627d)")+"'>★ Thắng / Đạt</text>"+
       "<rect x='464' y='270' width='150' height='62' rx='16' fill='"+(r===false?"#d64545":"rgba(127,150,190,.18)")+"'/>"+
       "<text x='539' y='308' text-anchor='middle' font-size='19' fill='"+(r===false?"#fff":"var(--muted,#54627d)")+"'>Thử lại nhé</text>";
    g+=catG(r===true?70:470,332,58,r===false);
    api.stage.innerHTML=svgWrap(g);
  }
  function evaluate(){
    result=evalAll(); render();
    if(result)api.good("Điều kiện "+expr()+" cho kết quả ĐÚNG nên chương trình rẽ sang nhánh thắng. Đổi giá trị rồi chạy lại để thấy nhánh kia.");
    else api.warn("Điều kiện "+expr()+" đang SAI nên chương trình rẽ sang nhánh thử lại. "+
      (mode==="and"&&cond()&&!submitted?"Điểm đã đủ nhưng chưa nộp bài — phép VÀ cần cả hai cùng đúng.":
       "Kéo "+vname+" lên ít nhất "+threshold+(mode==="or"?" hoặc tích đã nộp bài":"")+" rồi chạy lại."));
  }
  api.bind({runLabel:"▶ Chạy rẽ nhánh",run:evaluate,step:evaluate,
    reset:function(){ value=clamp(threshold-15,0,100); slider.value=value; out.textContent=value;
      submitted=false; chk.querySelector("input").checked=false; mode="only"; sel.value="only";
      result=null; render(); api.info("Đã đặt lại "+vname+" = "+value+". Kéo thanh rồi chạy rẽ nhánh nhé."); }});
  render();
}

/* ===== 5. loop — vòng lặp vẽ đa giác ===== */
function modelLoop(mount,ctx){
  var py=pyText(ctx.node),m=py.match(/range\(\s*(\d+)\s*\)/)||
    (scratchLines(ctx.node).join(" ").match(/lặp(?: lại)?\s*(\d+)/));
  var n=m?clamp(parseInt(m[1],10),3,12):6,k=0,busy=false;
  var api=scaffold(mount,ctx,{preset:true,
    mission:"Đổi số cạnh, chạy vòng lặp vẽ đa giác đều. Mỗi vòng vẽ một cạnh rồi quay một góc — đủ số vòng hình sẽ khép kín.",
    hint:"Góc quay mỗi lần = 360° chia số cạnh. Lục giác quay 60°, hình vuông quay 90°."});
  var row=h("div","cv-slider");
  row.innerHTML="<label>Số cạnh <input type='range' min='3' max='12' value='"+n+
    "' aria-label='Số cạnh'></label><output>"+n+"</output>";
  var slider=row.querySelector("input"),out=row.querySelector("output");
  slider.addEventListener("input",function(){ n=+slider.value; out.textContent=n; k=0; render(); });
  api.extra.appendChild(row);
  function pts(){
    var cx=250,cy=215,R=128,arr=[],i;
    for(i=0;i<n;i++){ var a=-Math.PI/2+i*2*Math.PI/n;
      arr.push([cx+R*Math.cos(a),cy+R*Math.sin(a)]); }
    return arr;
  }
  function render(){
    var p=pts(),angle=360/n,g=titleText(api.node.title,32,42);
    g+="<text class='cv-label' x='32' y='70'>Vòng lặp đã chạy "+k+"/"+n+" vòng · góc quay "+
       (Number.isInteger(angle)?angle:angle.toFixed(1))+"° mỗi vòng</text>";
    for(var i=0;i<k;i++){ var a=p[i],b=p[(i+1)%n];
      g+="<line x1='"+a[0].toFixed(1)+"' y1='"+a[1].toFixed(1)+"' x2='"+b[0].toFixed(1)+
         "' y2='"+b[1].toFixed(1)+"' stroke='#9966ff' stroke-width='7' stroke-linecap='round'/>"; }
    p.forEach(function(q,i){ g+="<circle cx='"+q[0].toFixed(1)+"' cy='"+q[1].toFixed(1)+
      "' r='7' fill='"+(i<k?"#0e8a5f":"rgba(127,150,190,.4)")+"'/>"; });
    var cur=p[k%n];
    g+=catG(cur[0]-26,cur[1]-52,52,false,"cv-cat cv-catmove");
    if(k>=n)g+="<g class='cv-pop'>"+starPath(250,215,30)+"</g>";
    var code=["for i in range("+n+"):", "    tien(90)",
              "    quay("+(Number.isInteger(angle)?angle:angle.toFixed(1))+")  # 360 / "+n];
    g+="<rect x='420' y='110' width='196' height='150' rx='16' fill='#141b2e'/>";
    code.forEach(function(l,i){
      var indent=l.match(/^\s*/)[0].length;
      g+="<text x='"+(438+indent*7)+"' y='"+(148+i*34)+
         "' font-family='ui-monospace,Consolas,monospace' font-size='15' fill='"+
         (k>0&&i>0?"#a7f3c9":"#e8ecff")+"'>"+esc(l.trim())+"</text>";
    });
    g+="<text class='cv-label' x='420' y='292'>i = "+Math.min(k,n-1)+" (vòng "+Math.min(k+1,n)+"/"+n+")</text>";
    api.stage.innerHTML=svgWrap(g);
  }
  function stepOnce(){
    if(k>=n){ k=0; render(); api.info("Đã về vòng đầu. Bấm Từng bước để vẽ lại từng cạnh."); return; }
    k++; render();
    if(k>=n)api.good("Hình "+n+" cạnh khép kín sau "+n+" vòng, mỗi vòng quay "+
      (Number.isInteger(360/n)?360/n:(360/n).toFixed(1))+"°. Vòng lặp giúp viết ít lệnh mà làm được nhiều việc giống nhau.");
    else api.info("Vòng "+k+"/"+n+": vẽ một cạnh, quay "+(Number.isInteger(360/n)?360/n:(360/n).toFixed(1))+"°.");
  }
  api.bind({runLabel:"▶ Chạy vòng lặp",
    run:function(){ if(busy)return; k=0; render(); busy=true; api.runBtn.disabled=true;
      (function next(){ if(!api.alive())return;
        if(k<n){ k++; render(); api.later(next,api.reduced?0:380); }
        else { busy=false; api.runBtn.disabled=false;
          api.good("Hình "+n+" cạnh khép kín sau "+n+" vòng lặp. Đổi số cạnh rồi chạy lại để so góc quay."); } })(); },
    step:function(){ if(!busy)stepOnce(); },
    reset:function(){ if(busy)return; k=0; render(); api.info("Đã xóa hình vẽ, vòng lặp về i = 0."); }});
  render();
}

/* ===== 6. func — hàm và tham số ===== */
function modelFunc(mount,ctx){
  var dai=70,calls=0,busy=false,GOAL=6;
  var api=scaffold(mount,ctx,{preset:true,
    mission:"Hàm ve_canh(dai) vẽ một cánh hoa; tham số dai quyết định cánh dài bao nhiêu. Gọi hàm đủ "+GOAL+" lần để nở trọn bông hoa.",
    hint:"Viết hàm một lần, gọi nhiều lần với tham số khác nhau — đó là tái sử dụng."});
  var row=h("div","cv-slider");
  row.innerHTML="<label>Tham số dai <input type='range' min='40' max='115' value='"+dai+
    "' aria-label='Tham số dai'></label><output>"+dai+"</output>";
  var slider=row.querySelector("input"),out=row.querySelector("output");
  slider.addEventListener("input",function(){ dai=+slider.value; out.textContent=dai; render(); });
  api.extra.appendChild(row);
  function render(){
    var g=titleText(api.node.title,32,42),cx=250,cy=222,i;
    g+="<text class='cv-label' x='32' y='70'>Đã gọi hàm "+calls+"/"+GOAL+" lần · ve_canh("+dai+") trả về "+(dai*2)+"</text>";
    for(i=0;i<calls;i++){
      g+="<ellipse class='cv-pop' cx='"+cx+"' cy='"+(cy-dai*0.62)+"' rx='"+(dai*0.34)+"' ry='"+(dai*0.62)+
         "' fill='rgba(153,102,255,.55)' stroke='#9966ff' stroke-width='3' transform='rotate("+(i*60)+" "+cx+" "+cy+")'/>";
    }
    g+="<circle cx='"+cx+"' cy='"+cy+"' r='24' fill='#f2a007' stroke='#b45309' stroke-width='3'/>";
    if(calls>=GOAL)g+="<g class='cv-pop'>"+starPath(cx,cy,16,"#fff3c4")+"</g>";
    g+=catG(96,300,66);
    var code=["def ve_canh(dai):","    ve_canh_hoa(dai)","    return dai * 2","",
              "for i in range("+GOAL+"):", "    ve_canh("+dai+")"];
    g+="<rect x='408' y='96' width='212' height='212' rx='16' fill='#141b2e'/>";
    code.forEach(function(l,i){
      var indent=l.match(/^\s*/)[0].length;
      g+="<text x='"+(426+indent*7)+"' y='"+(130+i*30)+
         "' font-family='ui-monospace,Consolas,monospace' font-size='14.5' fill='"+
         (i===5&&calls>0?"#a7f3c9":"#e8ecff")+"'>"+esc(l.trim())+"</text>";
    });
    api.stage.innerHTML=svgWrap(g);
  }
  function callOnce(){
    if(calls>=GOAL){ calls=0; render(); api.info("Hoa đã nở trọn, đặt lại để gọi hàm từ đầu."); return; }
    calls++; render();
    if(calls>=GOAL)api.good("Gọi ve_canh("+dai+") đủ "+GOAL+" lần, hoa nở trọn. Một hàm viết một lần dùng "+GOAL+" lần — sửa hàm một chỗ, mọi lần gọi đều đổi theo.");
    else api.info("Lần gọi thứ "+calls+": ve_canh("+dai+") vẽ cánh "+calls+", trả về "+(dai*2)+".");
  }
  api.bind({runLabel:"▶ Chạy gọi hàm",
    run:function(){ if(busy)return; busy=true; api.runBtn.disabled=true;
      (function next(){ if(!api.alive())return;
        if(calls<GOAL){ calls++; render(); api.later(next,api.reduced?0:420); }
        else { busy=false; api.runBtn.disabled=false;
          api.good("Vòng lặp gọi ve_canh("+dai+") đủ "+GOAL+" lần — hàm + vòng lặp là cặp đôi tái sử dụng mạnh nhất."); } })(); },
    step:function(){ if(!busy)callOnce(); },
    reset:function(){ if(busy)return; calls=0; render(); api.info("Đã xóa hoa. Đổi tham số dai rồi gọi hàm lại nhé."); }});
  render();
}

/* ===== 7. pyrun — chạy mô phỏng Python từng dòng kết quả ===== */
function modelPyrun(mount,ctx){
  var code=pyText(ctx.node).split(/\r?\n/),outs=pyoutLines(ctx.node),shown=0,busy=false;
  var printIdx=code.map(function(l,i){return /print\s*\(/.test(l)?i:-1;}).filter(function(i){return i>=0;});
  var api=scaffold(mount,ctx,{preset:false,
    mission:"Đọc code Python của nút này (thụt lề giữ nguyên), dự đoán kết quả, rồi chạy từng bước để màn hình in ra từng dòng.",
    hint:"Dòng code sáng lên là dòng đang chạy; kết quả hiện ở màn hình đen bên dưới."});
  var chips=h("div","cv-chips");
  scratchLines(ctx.node).slice(0,5).forEach(function(t){
    var c=h("span","cv-chip",esc(String(t).trim())); c.style.background=scratchColor(t); chips.appendChild(c);
  });
  if(chips.children.length){ api.extra.appendChild(h("h5",null,"Khối Scratch tương ứng")); api.extra.appendChild(chips); }
  var codeBox=h("div","cv-code-lines"); api.extra.appendChild(codeBox);
  var term=h("pre","cv-term"); api.below.appendChild(term);
  function curLine(){ if(!shown)return -1;
    return printIdx.length?printIdx[(shown-1)%printIdx.length]:code.length-1; }
  function render(){
    codeBox.innerHTML="";
    code.forEach(function(l,i){
      var d=h("div","cv-code-line"+(i===curLine()?" cv-cur":""));
      d.innerHTML="<span class='cv-ln'>"+(i+1)+"</span><span>"+esc(l)+"</span>";
      codeBox.appendChild(d);
    });
    term.textContent=shown?outs.slice(0,shown).join("\n"):"Màn hình kết quả sẽ hiện ở đây…";
    var g=titleText(api.node.title,32,42);
    g+="<text class='cv-label' x='32' y='70'>Đã in "+shown+"/"+outs.length+" dòng kết quả</text>";
    outs.forEach(function(o,i){
      var x=60+(i%4)*148,y=120+Math.floor(i/4)*86,on=i<shown;
      g+="<rect x='"+x+"' y='"+y+"' width='132' height='62' rx='14' fill='"+
        (on?"rgba(14,138,95,.20)":"rgba(127,150,190,.12)")+"' stroke='"+(on?"#0e8a5f":"var(--border,#d5def0)")+"' stroke-width='2'/>"+
        "<text x='"+(x+66)+"' y='"+(y+38)+"' text-anchor='middle' font-size='16' fill='"+
        (on?"var(--text,#14213d)":"var(--muted,#54627d)")+"'>"+esc(on?String(o).slice(0,16):"?")+"</text>";
    });
    g+=catG(520,286,72);
    if(shown>=outs.length)g+="<g class='cv-pop'>"+starPath(492,318,24)+"</g>";
    api.stage.innerHTML=svgWrap(g);
  }
  function stepOnce(){
    if(shown>=outs.length){ shown=0; render(); api.info("Đã xóa màn hình. Chạy lại từng dòng nhé."); return; }
    shown++; render();
    if(shown>=outs.length)api.good("Chương trình in đủ "+outs.length+" dòng đúng như dự đoán kiểm chứng. Đối chiếu từng dòng code với dòng kết quả tương ứng.");
    else api.info("Dòng kết quả "+shown+"/"+outs.length+": “"+outs[shown-1]+"”. Dòng code đang sáng là dòng vừa chạy.");
  }
  api.bind({runLabel:"▶ Chạy Python",
    run:function(){ if(busy)return; shown=0; render(); busy=true; api.runBtn.disabled=true;
      (function next(){ if(!api.alive())return;
        if(shown<outs.length){ shown++; render(); api.later(next,api.reduced?0:520); }
        else { busy=false; api.runBtn.disabled=false;
          api.good("Python chạy xong, in đủ "+outs.length+" dòng. Sửa một số trong code ở mục Thử làm rồi đoán kết quả mới nhé."); } })(); },
    step:function(){ if(!busy)stepOnce(); },
    reset:function(){ if(busy)return; shown=0; render(); api.info("Đã xóa màn hình kết quả, code giữ nguyên."); }});
  render();
}

/* ===== 8. debug — chọn dòng lỗi và cách sửa ===== */
function modelDebug(mount,ctx){
  var base=pyText(ctx.node).split(/\r?\n/);
  if(base.length<2)base=["for i in range(1, 6):",'    print("2 x", i, "=", 2 * i)'];
  var variants=[];
  base.forEach(function(l,i){
    if(/:\s*$/.test(l))variants.push({line:i,kind:"SyntaxError",
      broken:l.replace(/:\s*$/,""),fix:"Thêm dấu hai chấm : ở cuối dòng",
      why:"Dòng mở khối (for / if / def) trong Python luôn kết thúc bằng dấu hai chấm.",
      wrong:["Thêm dấu chấm phẩy ; ở cuối dòng","Xóa thụt lề của dòng tiếp theo"]});
    if(/^\s{4}\S/.test(l))variants.push({line:i,kind:"IndentationError",
      broken:l.replace(/^\s+/,""),fix:"Thụt lề dòng này vào 4 khoảng trắng",
      why:"Dòng nằm trong vòng lặp / điều kiện phải thụt lề so với dòng mở khối.",
      wrong:["Thêm dấu hai chấm ở cuối dòng này","Đổi tên biến trong dòng này"]});
    if(/print\s*\(/.test(l))variants.push({line:i,kind:"NameError",
      broken:l.replace(/print/,"prnt"),fix:"Sửa prnt thành print",
      why:"Python chỉ hiểu đúng tên lệnh có sẵn; sai một chữ là thành tên lạ chưa được định nghĩa.",
      wrong:["Thêm dấu hai chấm sau prnt","Thụt lề dòng này thêm 4 khoảng trắng"]});
    if(/==/.test(l))variants.push({line:i,kind:"SyntaxError",
      broken:l.replace(/==/,"="),fix:"Đổi = thành == để so sánh",
      why:"Một dấu = là gán giá trị, hai dấu == mới là so sánh bằng trong điều kiện.",
      wrong:["Xóa hẳn dấu bằng","Thêm dấu hai chấm vào giữa dòng"]});
  });
  if(!variants.length)variants.push({line:0,kind:"SyntaxError",broken:base[0]+" )",
    fix:"Xóa dấu ngoặc thừa ở cuối dòng",why:"Ngoặc mở và đóng phải đi thành cặp.",
    wrong:["Thêm một dấu ngoặc nữa","Thụt lề dòng này vào 4 khoảng trắng"]});
  var vi=seedOf(ctx.node.code)%variants.length,selLine=-1,selFix="",hints=0,solved=false;
  var api=scaffold(mount,ctx,{preset:false,
    mission:"Chương trình của nút này đang có một lỗi. Bấm chọn dòng lỗi, chọn cách sửa đúng, rồi bấm Chạy kiểm tra.",
    hint:"Đọc tên lỗi trước: SyntaxError là sai cú pháp, IndentationError là sai thụt lề, NameError là sai tên lệnh/biến."});
  var codeBox=h("div","cv-code-lines"); api.extra.appendChild(codeBox);
  var term=h("pre","cv-term cv-err"); api.extra.appendChild(term);
  var fixPal=h("div","cv-pal"); api.below.appendChild(fixPal);
  function cur(){ return variants[vi%variants.length]; }
  function shownLines(){ var v=cur(); return base.map(function(l,i){ return i===v.line&&!solved?v.broken:l; }); }
  function render(){
    var v=cur();
    codeBox.innerHTML="";
    shownLines().forEach(function(l,i){
      var b=h("button","cv-code-line"+(i===selLine?" cv-sel":"")+(solved&&i===v.line?" cv-fixed":""));
      b.type="button";
      b.innerHTML="<span class='cv-ln'>"+(i+1)+"</span><span>"+esc(l)+"</span>";
      b.addEventListener("click",function(){ if(solved)return; selLine=i; render();
        api.info("Đã chọn dòng "+(i+1)+" là dòng lỗi. Giờ chọn cách sửa ở dưới rồi bấm Chạy kiểm tra."); });
      codeBox.appendChild(b);
    });
    term.className="cv-term"+(solved?"":" cv-err");
    term.textContent=solved?pyoutLines(ctx.node).join("\n"):
      v.kind+": chương trình dừng lại, chưa in được kết quả nào.\nHãy tìm dòng gây lỗi và cách sửa đúng.";
    fixPal.innerHTML="";
    shuffled([v.fix].concat(v.wrong),seedOf(ctx.node.code)+vi).forEach(function(f){
      var b=h("button","cv-blk",esc(f)); b.type="button";
      b.style.background=f===selFix?"#0e8a5f":"#2f7de1";
      b.addEventListener("click",function(){ if(solved)return; selFix=f; render();
        api.info("Đã chọn cách sửa: "+f+". Bấm Chạy kiểm tra để thử."); });
      fixPal.appendChild(b);
    });
    var g=titleText(api.node.title,32,42);
    g+="<text class='cv-label' x='32' y='70'>"+(solved?"Đã sửa xong — chương trình chạy ra kết quả":
      "Lỗi "+v.kind+" · đã chọn dòng "+(selLine<0?"—":selLine+1)+" · gợi ý đã dùng "+hints)+"</text>";
    g+=catG(solved?430:120,130,150,false,solved?"cv-cat cv-pop":"cv-cat");
    if(solved)g+="<g class='cv-pop'>"+starPath(560,150,34)+"</g>";
    else g+="<circle cx='470' cy='180' r='44' fill='rgba(214,69,69,.16)' stroke='#d64545' stroke-width='3'/>"+
      "<text x='470' y='198' text-anchor='middle' font-size='52' fill='#d64545'>!</text>";
    api.stage.innerHTML=svgWrap(g);
  }
  api.bind({runLabel:"▶ Chạy kiểm tra",stepLabel:"Gợi ý →",
    run:function(){
      if(solved){ api.info("Đã sửa xong rồi. Bấm Đặt lại để thử một lỗi khác."); return; }
      var v=cur();
      if(selLine<0){ api.warn("Chưa chọn dòng lỗi — bấm vào dòng em nghi ngờ trước đã."); return; }
      if(!selFix){ api.warn("Chưa chọn cách sửa — chọn một cách sửa ở dưới rồi kiểm tra."); return; }
      if(selLine!==v.line){ api.bad("Dòng "+(selLine+1)+" chưa phải dòng gây lỗi "+v.kind+
        ". Đọc lại từng dòng, chú ý dấu hai chấm, thụt lề và tên lệnh."); return; }
      if(selFix!==v.fix){ api.bad("Đúng dòng lỗi rồi nhưng cách sửa chưa khớp lỗi "+v.kind+". Nghĩ lại: "+v.why); return; }
      solved=true; render();
      api.good("Sửa đúng lỗi "+v.kind+" ở dòng "+(v.line+1)+". "+v.why+" Chương trình chạy ra kết quả như màn hình đen.");
    },
    step:function(){
      if(solved){ api.info("Đã sửa xong. Bấm Đặt lại để gặp lỗi khác."); return; }
      hints++; var v=cur();
      api.warn("Gợi ý "+hints+": lỗi "+v.kind+" — "+v.why+
        (hints>=2?" Dòng lỗi nằm ở nửa "+(v.line<base.length/2?"trên":"dưới")+" của chương trình.":""));
      render();
    },
    reset:function(){ vi++; selLine=-1; selFix=""; hints=0; solved=false; render();
      api.info("Một lỗi mới đã xuất hiện trong chương trình. Tìm dòng lỗi và cách sửa nhé."); }});
  render();
}

/* ===== 9. project — xưởng dự án: trò chơi hứng sao ===== */
function modelProject(mount,ctx){
  var COLS=6,basket=2,starCol=3,starRow=0,score=0,lives=3,playing=false,timer=null;
  var rand=rng(seedOf(ctx.node.code));
  var api=scaffold(mount,ctx,{preset:true,
    mission:"Dự án trò chơi hứng sao: di chuyển giỏ của mèo hứng đủ 5 ngôi sao rơi. Hụt một sao mất một mạng, hết 3 mạng là thua.",
    hint:"Bấm ◀ ▶ hoặc bấm thẳng vào cột muốn tới. Chạy để sao tự rơi, Từng bước để rơi từng nấc."});
  var pal=h("div","cv-pal");
  var left=h("button","cv-blk","◀ Sang trái"); left.type="button"; left.style.background="#4c97ff";
  var right=h("button","cv-blk","Sang phải ▶"); right.type="button"; right.style.background="#4c97ff";
  left.addEventListener("click",function(){ basket=clamp(basket-1,0,COLS-1); render(); });
  right.addEventListener("click",function(){ basket=clamp(basket+1,0,COLS-1); render(); });
  pal.appendChild(left); pal.appendChild(right); api.extra.appendChild(pal);
  function colX(c){ return 80+c*96; }
  function render(){
    var g=titleText(api.node.title,32,42),i;
    g+="<text class='cv-label' x='32' y='70'>Điểm "+score+"/5 · Mạng "+"♥".repeat(Math.max(0,lives))+
       " · Giỏ ở cột "+(basket+1)+"</text>";
    for(i=0;i<COLS;i++)g+="<rect class='cv-clickable' data-col='"+i+"' x='"+(colX(i)-44)+
      "' y='86' width='88' height='252' rx='14' fill='"+(i===basket?"rgba(76,151,255,.16)":"rgba(127,150,190,.07)")+
      "' stroke='var(--border,#d5def0)'/>";
    if(lives>0&&score<5)g+="<g class='cv-pop'>"+starPath(colX(starCol),112+starRow*44,24)+"</g>";
    g+=catG(colX(basket)-30,252,60);
    g+="<path d='M"+(colX(basket)-44)+" 318h88l-12 34h-64Z' fill='#ff8c1a' stroke='#b45309' stroke-width='3'/>";
    api.stage.innerHTML=svgWrap(g);
    api.stage.querySelectorAll("[data-col]").forEach(function(r){
      r.addEventListener("click",function(){ basket=+r.getAttribute("data-col"); render(); });
    });
  }
  function spawn(){ starCol=Math.floor(rand()*COLS); starRow=0; }
  function stop(){ playing=false; if(timer)clearTimeout(timer); timer=null; api.runBtn.textContent="▶ Chạy"; }
  function tick(){
    if(score>=5||lives<=0)return;
    starRow++;
    if(starRow>=5){
      if(starCol===basket){ score++; api.info("Hứng trúng! Điểm "+score+"/5."); }
      else { lives--; api.warn("Hụt sao ở cột "+(starCol+1)+" — còn "+lives+" mạng. Di chuyển giỏ sớm hơn nhé."); }
      spawn();
      if(score>=5){ stop(); render();
        api.good("Hứng đủ 5 ngôi sao, dự án trò chơi hoàn thành. Nâng cấp ý tưởng: tăng tốc độ rơi hoặc thêm sao thưởng 2 điểm."); return; }
      if(lives<=0){ stop(); render();
        api.bad("Hết 3 mạng rồi. Đặt lại và thử chiến thuật: đứng giữa sân, chỉ di chuyển khi sao sắp chạm giỏ."); return; }
    }
    render();
  }
  api.bind({run:function(){
      if(playing){ stop(); api.info("Đã dừng trò chơi. Bấm Chạy để sao rơi tiếp."); return; }
      if(score>=5||lives<=0){ api.info("Ván này đã kết thúc — bấm Đặt lại để chơi ván mới."); return; }
      playing=true; api.runBtn.textContent="⏸ Dừng";
      (function loop(){ if(!playing||!api.alive())return; tick();
        if(playing)timer=setTimeout(loop,api.reduced?60:650); })();
    },
    step:function(){ if(!playing)tick(); },
    reset:function(){ stop(); basket=2; score=0; lives=3; rand=rng(seedOf(ctx.node.code));
      spawn(); render(); api.info("Ván mới: hứng đủ 5 sao, giữ trọn 3 mạng nhé."); }});
  spawn(); render();
}

/* ===== 10. flow — sơ đồ khối và vết chạy thuật toán ===== */
function modelFlow(mount,ctx){
  var py=pyText(ctx.node),m=py.match(/^\s*[A-Za-z_][\w]*\s*=\s*(\d+)/m);
  var x=m?clamp(parseInt(m[1],10),1,20):7,step=0;
  var labels=scratchLines(ctx.node).map(function(t){return String(t).trim();}).filter(Boolean).slice(0,3);
  var api=scaffold(mount,ctx,{preset:true,
    mission:"Đi theo sơ đồ khối từng bước: nhập x, xử lí y = x × 2 + 1, kiểm tra điều kiện rồi in kết quả. Đổi x và chạy lại để thấy vết chạy thay đổi.",
    hint:"Sơ đồ khối đọc từ trên xuống; hình thoi là nơi chương trình rẽ nhánh theo điều kiện."});
  var row=h("div","cv-slider");
  row.innerHTML="<label>Đầu vào x <input type='range' min='1' max='20' value='"+x+
    "' aria-label='Đầu vào x'></label><output>"+x+"</output>";
  var slider=row.querySelector("input"),out=row.querySelector("output");
  slider.addEventListener("input",function(){ x=+slider.value; out.textContent=x; step=0; render(); });
  api.extra.appendChild(row);
  function y(){ return x*2+1; }
  function boxes(){
    return [
      {shape:"oval",text:"Bắt đầu",sub:labels[0]||""},
      {shape:"para",text:"Nhập x = "+x,sub:"đầu vào"},
      {shape:"rect",text:"y = x × 2 + 1 = "+y(),sub:labels[1]||"xử lí"},
      {shape:"diamond",text:"y > 20?",sub:y()+" > 20 là "+(y()>20?"ĐÚNG":"SAI")},
      {shape:"para",text:"In y = "+y()+(y()>20?" · Lớn!":" · Nhỏ"),sub:"đầu ra"},
      {shape:"oval",text:"Kết thúc",sub:labels[2]||""}];
  }
  function render(){
    var bs=boxes(),g=titleText(api.node.title,32,42);
    g+="<text class='cv-label' x='32' y='70'>Vết chạy: bước "+step+"/"+bs.length+
       " · x = "+x+" · y = "+(step>=3?y():"chưa tính")+"</text>";
    bs.forEach(function(b,i){
      var cx=200,cy=104+i*48,on=i<step,cur=i===step-1;
      var fill=cur?"rgba(242,160,7,.35)":on?"rgba(14,138,95,.20)":"var(--surface2,#eef3fb)";
      var stroke=cur?"#f2a007":on?"#0e8a5f":"var(--border,#d5def0)";
      if(i>0)g+="<path d='M"+cx+" "+(cy-48+20)+"v8' stroke='"+(on?"#0e8a5f":"var(--muted,#54627d)")+
        "' stroke-width='3'/><polygon points='"+(cx-6)+","+(cy-26)+" "+(cx+6)+","+(cy-26)+" "+cx+","+(cy-18)+
        "' fill='"+(on?"#0e8a5f":"var(--muted,#54627d)")+"'/>";
      if(b.shape==="oval")g+="<ellipse cx='"+cx+"' cy='"+cy+"' rx='104' ry='21' fill='"+fill+"' stroke='"+stroke+"' stroke-width='2.5'/>";
      else if(b.shape==="diamond")g+="<polygon points='"+cx+","+(cy-23)+" "+(cx+118)+","+cy+" "+cx+","+(cy+23)+" "+(cx-118)+","+cy+
        "' fill='"+fill+"' stroke='"+stroke+"' stroke-width='2.5'/>";
      else if(b.shape==="para")g+="<polygon points='"+(cx-96)+","+(cy+20)+" "+(cx-78)+","+(cy-20)+" "+(cx+96)+","+(cy-20)+" "+(cx+78)+","+(cy+20)+
        "' fill='"+fill+"' stroke='"+stroke+"' stroke-width='2.5'/>";
      else g+="<rect x='"+(cx-104)+"' y='"+(cy-20)+"' width='208' height='40' rx='10' fill='"+fill+"' stroke='"+stroke+"' stroke-width='2.5'/>";
      g+="<text x='"+cx+"' y='"+(cy+6)+"' text-anchor='middle' font-size='16.5' fill='var(--text,#14213d)'>"+esc(b.text)+"</text>";
      if(b.sub)g+="<text class='cv-label' x='348' y='"+(cy+5)+"'>"+esc(b.sub)+"</text>";
      if(on)g+="<text x='"+(cx-138)+"' y='"+(cy+6)+"' font-size='19' fill='#0e8a5f'>✓</text>";
    });
    g+=catG(520,286,72);
    if(step>=bs.length)g+="<g class='cv-pop'>"+starPath(492,318,24)+"</g>";
    api.stage.innerHTML=svgWrap(g,"0 0 640 420");
  }
  function stepOnce(){
    var bs=boxes();
    if(step>=bs.length){ step=0; render(); api.info("Đã về đầu sơ đồ. Đổi x rồi đi lại từng bước nhé."); return; }
    step++; render();
    if(step>=bs.length)api.good("Vết chạy trọn vẹn: x = "+x+" → y = "+y()+" → in “"+y()+(y()>20?" · Lớn!":" · Nhỏ")+
      "”. Thuật toán rõ đầu vào, xử lí, điều kiện, đầu ra thì máy mới chạy đúng.");
    else api.info("Bước "+step+"/"+bs.length+": "+bs[step-1].text+(bs[step-1].sub?" ("+bs[step-1].sub+")":"")+".");
  }
  var busy=false;
  api.bind({runLabel:"▶ Chạy sơ đồ",
    run:function(){ if(busy)return; step=0; render(); busy=true; api.runBtn.disabled=true;
      (function next(){ if(!api.alive())return;
        if(step<boxes().length){ step++; render(); api.later(next,api.reduced?0:520); }
        else { busy=false; api.runBtn.disabled=false;
          api.good("Chạy hết sơ đồ: x = "+x+" cho y = "+y()+". Đổi đầu vào x, vết chạy đổi theo mà sơ đồ giữ nguyên — đó là sức mạnh của thuật toán."); } })(); },
    step:function(){ if(!busy)stepOnce(); },
    reset:function(){ if(busy)return; step=0; render(); api.info("Đã đặt vết chạy về ô Bắt đầu."); }});
  render();
}

window.CODE_MODELS={
  stage:modelStage, blocks:modelBlocks, varbox:modelVarbox, branch:modelBranch,
  loop:modelLoop, func:modelFunc, pyrun:modelPyrun, debug:modelDebug,
  project:modelProject, flow:modelFlow
};
})();
