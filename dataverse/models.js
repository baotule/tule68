/* DATAVERSE — 12 động cơ sa bàn dữ liệu SVG + preset riêng 100 nút 1.1..10.10
   (offline file://, không fetch, không thư viện ngoài, CSS tự chứa tiền tố dv-).
   Hợp đồng (khớp ROBOVERSE): window.DATA_MODELS = { chart, table, clean, stats,
   chance, trend, classify, privacy, survey, compare, report, gauge }
   mỗi hàm (mountEl, ctx); ctx = { node, domain, href(code), reduced, onDone() }.
   node.model chọn động cơ; preset theo node.code quyết định nhiệm vụ, dữ liệu,
   chế độ và điều kiện đạt — hành vi khớp nội dung từng nút, số tính thật.
   Nhân vật cột biểu đồ có mắt: window.DATA_MASCOT_SVG(opts) cho màn chào.
   Bí danh: window.DATAVERSE_MODELS, window.DATA_PRESETS (để vỏ tra cứu). */
(function(){
"use strict";
function h(tag,cls,html){ var e=document.createElement(tag); if(cls)e.className=cls;
  if(html!=null)e.innerHTML=html; return e; }
function esc(t){ return String(t==null?"":t).replace(/&/g,"&amp;").replace(/</g,"&lt;")
  .replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
function fmt(n,d){ var v=Number(n); if(!isFinite(v))return "—";
  return v.toLocaleString("vi-VN",{minimumFractionDigits:d||0,maximumFractionDigits:d||0}); }
function clamp(v,a,b){ return Math.max(a,Math.min(b,v)); }
function sum(a){ return a.reduce(function(s,x){return s+x;},0); }
function mean(a){ return a.length?sum(a)/a.length:0; }
function median(a){ var s=a.slice().sort(function(x,y){return x-y;}),n=s.length;
  return n?(n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2):0; }
function modeOf(a){ var c={},best=a[0],bc=0; a.forEach(function(x){ c[x]=(c[x]||0)+1;
  if(c[x]>bc){bc=c[x];best=x;} }); return {v:best,c:bc}; }
function reduced(ctx){ return !!(ctx&&ctx.reduced)||
  document.body.classList.contains("lite")||document.body.classList.contains("reduce-motion"); }
function animate(ctx,dur,step,done){
  if(reduced(ctx)||dur<=0){ step(1); if(done)done(); return function(){}; }
  var t0=null,raf=0,dead=false;
  function frame(ts){ if(dead)return; if(t0==null)t0=ts;
    var p=clamp((ts-t0)/dur,0,1); step(p);
    if(p<1)raf=requestAnimationFrame(frame); else if(done)done(); }
  raf=requestAnimationFrame(frame);
  return function(){ dead=true; cancelAnimationFrame(raf); };
}
function done(ctx){ if(ctx&&ctx.onDone)ctx.onDone(); }

/* ---------- CSS tự chứa (vỏ có thể ghi đè bằng class dv- của riêng nó) ---------- */
if(!document.getElementById("dv-models-css")){
  var css=document.createElement("style"); css.id="dv-models-css";
  css.textContent=
  ".dv-stage{background:var(--surface,#f4faf7);border:2px solid var(--border,#cfe3d8);"+
  "border-radius:18px;padding:6px;margin:10px 0}"+
  ".dv-svg{width:100%;height:auto;display:block}"+
  ".dv-title{font:700 21px 'Baloo 2',system-ui,sans-serif;fill:var(--text,#12332a)}"+
  ".dv-label{font:600 15px 'Baloo 2',system-ui,sans-serif;fill:var(--muted,#4b6357)}"+
  ".dv-big{font:800 19px 'Baloo 2',system-ui,sans-serif;fill:var(--text,#12332a)}"+
  ".dv-small{font:600 12.5px 'Baloo 2',system-ui,sans-serif;fill:var(--muted,#4b6357)}"+
  ".dv-axis{stroke:var(--muted,#8aa79a);stroke-width:2.5}"+
  ".dv-grid{stroke:var(--border,#d8e8de);stroke-width:1.4}"+
  ".dv-drag{cursor:grab}.dv-drag:active{cursor:grabbing}"+
  ".dv-controls{display:flex;flex-wrap:wrap;gap:12px 22px;margin:10px 0}"+
  ".dv-ctl{display:flex;align-items:center;gap:10px;flex:1 1 240px}"+
  ".dv-ctl label{font-weight:700;min-width:118px}"+
  ".dv-ctl input[type=range]{flex:1;accent-color:#0e9f6e;height:28px}"+
  ".dv-ctl output{font-weight:800;min-width:64px;text-align:right}"+
  ".dv-readout{display:flex;flex-wrap:wrap;gap:10px;margin:10px 0}"+
  ".dv-stat{background:var(--surface2,#e8f4ee);border:1.5px solid var(--border,#cfe3d8);"+
  "border-radius:14px;padding:8px 14px;min-width:118px;text-align:center}"+
  ".dv-stat b{display:block;font-size:21px;line-height:1.15}"+
  ".dv-stat span{font-size:13px;font-weight:600;opacity:.75}"+
  ".dv-seg{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}"+
  ".dv-seg button,.dv-btn,.dv-chip{font:700 15.5px 'Baloo 2',system-ui,sans-serif;"+
  "border:2px solid var(--border,#b9d6c7);background:var(--surface,#fff);color:var(--text,#12332a);"+
  "border-radius:999px;padding:8px 16px;cursor:pointer;transition:transform .12s}"+
  ".dv-seg button:active,.dv-btn:active,.dv-chip:active{transform:scale(.96)}"+
  ".dv-seg button.on{background:#0e9f6e;border-color:#0e9f6e;color:#fff}"+
  ".dv-btn.primary{background:#0e9f6e;border-color:#0b7d57;color:#fff;font-size:17px;padding:10px 24px}"+
  ".dv-btn:disabled,.dv-seg button:disabled{opacity:.45;cursor:default}"+
  ".dv-btnrow{display:flex;flex-wrap:wrap;gap:10px;margin:12px 0}"+
  ".dv-notice{border-radius:14px;padding:12px 16px;margin:10px 0;line-height:1.5;"+
  "border:2px solid var(--border,#cfe3d8);background:var(--surface,#f4faf7)}"+
  ".dv-notice.good{border-color:#16a34a;background:rgba(22,163,74,.12)}"+
  ".dv-notice.warn{border-color:#d97706;background:rgba(217,119,6,.12)}"+
  ".dv-notice.bad{border-color:#dc2626;background:rgba(220,38,38,.12)}"+
  ".dv-badge{display:inline-block;font-weight:800;font-size:12.5px;letter-spacing:.4px;"+
  "border-radius:999px;padding:2px 11px;margin-right:9px;color:#fff;vertical-align:2px}"+
  ".dv-badge.good{background:#16a34a}.dv-badge.warn{background:#d97706}"+
  ".dv-badge.bad{background:#dc2626}.dv-badge.info{background:#0284c7}"+
  ".dv-table{width:100%;border-collapse:collapse;margin:10px 0;font-size:15.5px}"+
  ".dv-table th,.dv-table td{border:1.5px solid var(--border,#cfe3d8);padding:7px 10px;text-align:left}"+
  ".dv-table th{background:var(--surface2,#e8f4ee);font-weight:800}"+
  ".dv-table tr.err td{background:rgba(220,38,38,.13)}"+
  ".dv-table tr.fixed td{background:rgba(22,163,74,.13)}"+
  ".dv-table td[contenteditable]{outline:none;cursor:text;background:rgba(245,158,11,.10)}"+
  ".dv-table td[contenteditable]:focus{background:rgba(14,159,110,.16)}"+
  ".dv-chip.on{background:#0284c7;border-color:#0284c7;color:#fff}"+
  ".dv-chip.danger.on{background:#dc2626;border-color:#dc2626}"+
  ".dv-chiprow{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}"+
  ".dv-shake{animation:dvshake .45s}@keyframes dvshake{20%{transform:translateX(-6px)}"+
  "45%{transform:translateX(6px)}70%{transform:translateX(-4px)}}"+
  ".dv-bob{animation:dvbob 2.6s ease-in-out infinite}@keyframes dvbob{50%{transform:translateY(-7px)}}"+
  ".dv-spin{transform-origin:center;animation:dvspin .7s ease-out}"+
  "@keyframes dvspin{from{transform:rotate(0)}to{transform:rotate(720deg)}}"+
  "@media (prefers-reduced-motion:reduce){.dv-bob,.dv-shake,.dv-spin{animation:none}}";
  document.head.appendChild(css);
}

function slider(label,min,max,val,step,unit){
  var wrap=h("div","dv-ctl"); var lab=h("label",null,label); var inp=h("input");
  inp.type="range"; inp.min=min; inp.max=max; inp.value=val; inp.step=step||1;
  inp.setAttribute("aria-label",label);
  var out=h("output",null,val+(unit?" "+unit:""));
  inp.addEventListener("input",function(){ out.textContent=inp.value+(unit?" "+unit:""); });
  wrap.appendChild(lab); wrap.appendChild(inp); wrap.appendChild(out);
  return {wrap:wrap,input:inp,out:out,
    set:function(v){ inp.value=v; out.textContent=v+(unit?" "+unit:""); }};
}
function stats(items){
  var el=h("div","dv-readout"),vals=[];
  items.forEach(function(it){ var s=h("div","dv-stat"); var b=h("b",null,it[0]);
    s.appendChild(b); s.appendChild(h("span",null,it[1])); el.appendChild(s); vals.push(b); });
  return {el:el,set:function(i,v){ vals[i].textContent=v; }};
}
function seg(options,onPick,start){
  var el=h("div","dv-seg"); el.setAttribute("role","group"); var btns=[],cur=start||0;
  options.forEach(function(o,i){ var b=h("button",i===cur?"on":"",o); b.type="button";
    b.addEventListener("click",function(){ cur=i;
      btns.forEach(function(x,j){ x.className=j===i?"on":""; }); onPick(i); });
    btns.push(b); el.appendChild(b); });
  return {el:el,btns:btns,get:function(){return cur;},
    set:function(i){ cur=i; btns.forEach(function(x,j){ x.className=j===i?"on":""; }); }};
}
function btn(label,cls){ var b=h("button","dv-btn "+(cls||""),label); b.type="button"; return b; }
function btnRow(){ var r=h("div","dv-btnrow");
  for(var i=0;i<arguments.length;i++)r.appendChild(arguments[i]); return r; }
var FB={good:["good","ĐẠT"],warn:["warn","CHƯA ĐẠT"],bad:["bad","CẢNH BÁO"],info:["info","SẴN SÀNG"]};
function feedback(){
  var el=h("div","dv-notice info");
  function set(type,msg){ var f=FB[type]||FB.info;
    el.className="dv-notice "+f[0];
    el.innerHTML="<span class='dv-badge "+f[0]+"'>"+f[1]+"</span>"+msg; }
  set("info","Đọc tình huống, thao tác trên sa bàn rồi bấm nút kiểm chứng dự đoán.");
  return {el:el,set:set};
}
function stage(w,hh,label){
  var wrap=h("div","dv-stage");
  wrap.innerHTML="<svg class='dv-svg' viewBox='0 0 "+w+" "+hh+"' role='img' aria-label='"+
    esc(label||"Sa bàn dữ liệu")+"'></svg>";
  return {wrap:wrap,svg:wrap.querySelector("svg"),w:w,h:hh};
}
function svgPoint(svg,ev){
  var r=svg.getBoundingClientRect(),vb=svg.viewBox.baseVal;
  return {x:(ev.clientX-r.left)/r.width*vb.width+vb.x,
          y:(ev.clientY-r.top)/r.height*vb.height+vb.y};
}
function dragify(svg,el,onMove){
  el.classList.add("dv-drag"); el.style.touchAction="none";
  el.addEventListener("pointerdown",function(ev){
    ev.preventDefault(); ev.stopPropagation();
    try{ el.setPointerCapture(ev.pointerId); }catch(e){}
    function mv(e2){ onMove(svgPoint(svg,e2)); }
    function up(){ el.removeEventListener("pointermove",mv);
      el.removeEventListener("pointerup",up); el.removeEventListener("pointercancel",up); }
    el.addEventListener("pointermove",mv);
    el.addEventListener("pointerup",up); el.addEventListener("pointercancel",up);
    onMove(svgPoint(svg,ev));
  });
}
var PALETTE=["#0e9f6e","#0284c7","#f59e0b","#e11d48","#7c3aed","#0891b2","#65a30d","#db2777"];
function confetti(cx,cy){
  var out="<g>";
  for(var i=0;i<26;i++){ var a=(i/26)*Math.PI*2,d=40+(i%5)*26;
    out+="<circle cx='"+(cx+Math.cos(a)*d).toFixed(0)+"' cy='"+(cy+Math.sin(a)*d*.55).toFixed(0)+
      "' r='"+(4+(i%3)*2)+"' fill='"+PALETTE[i%5]+"'/>"; }
  return out+"</g>";
}
function warnBadge(x,y,txt){
  return "<g><path d='M"+x+" "+(y-26)+" L"+(x+26)+" "+(y+18)+" L"+(x-26)+" "+(y+18)+
    " Z' fill='#d97706' stroke='#fff' stroke-width='3' stroke-linejoin='round'/>"+
    "<text x='"+x+"' y='"+(y+12)+"' text-anchor='middle' font-size='26' font-weight='800' fill='#fff'>!</text>"+
    (txt?"<text x='"+x+"' y='"+(y+44)+"' text-anchor='middle' class='dv-label'>"+esc(txt)+"</text>":"")+"</g>";
}

/* ===== Nhân vật cột biểu đồ có mắt — trạm quan trắc DATAVERSE =====
   Ba cột ngọc–xanh dương–vàng nắng, mắt trên cột cao nhất, tay chỉ số liệu.
   Hệ tọa độ gốc 300×340, đáy y=320. mood: normal|happy|warn. */
function mascotInner(o){
  o=o||{}; var mood=o.mood||"normal";
  var eyes=mood==="happy"
    ?"<path d='M128 96 a13 13 0 0 1 26 0 M168 96 a13 13 0 0 1 26 0' fill='none' stroke='#083344' stroke-width='6' stroke-linecap='round'/>"
    :mood==="warn"
    ?"<path d='M130 84 l20 20 M150 84 l-20 20 M172 84 l20 20 M192 84 l-20 20' stroke='#b91c1c' stroke-width='6' stroke-linecap='round'/>"
    :"<circle cx='140' cy='94' r='15' fill='#fff'/><circle cx='182' cy='94' r='15' fill='#fff'/>"+
     "<circle cx='"+(143+(o.eyeDx||0))+"' cy='"+(96+(o.eyeDy||0))+"' r='7' fill='#083344'/>"+
     "<circle cx='"+(185+(o.eyeDx||0))+"' cy='"+(96+(o.eyeDy||0))+"' r='7' fill='#083344'/>";
  var mouth=mood==="happy"?"<path d='M146 128 q15 12 30 0' fill='none' stroke='#083344' stroke-width='5' stroke-linecap='round'/>"
    :mood==="warn"?"<path d='M146 136 q15 -10 30 0' fill='none' stroke='#b91c1c' stroke-width='5' stroke-linecap='round'/>"
    :"<path d='M148 130 h26' stroke='#083344' stroke-width='5' stroke-linecap='round'/>";
  return "<ellipse cx='150' cy='326' rx='118' ry='12' fill='#0e9f6e' opacity='.16'/>"+
    /* tay trái cầm kính lúp, tay phải chỉ lên */
    "<path d='M96 210 L52 176' stroke='#0b7d57' stroke-width='15' stroke-linecap='round'/>"+
    "<circle cx='42' cy='164' r='24' fill='rgba(56,189,248,.25)' stroke='#0284c7' stroke-width='7'/>"+
    "<path d='M206 196 L252 140' stroke='#b45309' stroke-width='15' stroke-linecap='round'/>"+
    "<circle cx='256' cy='134' r='11' fill='#f59e0b' stroke='#92400e' stroke-width='3'/>"+
    /* ba cột thân */
    "<rect x='62' y='196' width='52' height='124' rx='12' fill='#0e9f6e' stroke='#065f46' stroke-width='4'/>"+
    "<rect x='122' y='58' width='78' height='262' rx='16' fill='#0284c7' stroke='#075985' stroke-width='4'/>"+
    "<rect x='208' y='150' width='52' height='170' rx='12' fill='#f59e0b' stroke='#92400e' stroke-width='4'/>"+
    "<path d='M62 232h52M62 268h52M208 196h52M208 242h52M208 288h52' stroke='rgba(255,255,255,.45)' stroke-width='4'/>"+
    "<path d='M122 170h78M122 214h78M122 258h78' stroke='rgba(255,255,255,.35)' stroke-width='4'/>"+
    eyes+mouth+
    "<circle cx='128' cy='118' r='8' fill='#fda4af' opacity='.8'/><circle cx='196' cy='118' r='8' fill='#fda4af' opacity='.8'/>"+
    /* chân đế trục */
    "<rect x='40' y='318' width='220' height='9' rx='4' fill='#475569'/>";
}
function mascotAt(cx,groundY,scale,o){
  return "<g transform='translate("+cx+" "+groundY+") scale("+scale+") translate(-150 -340)'>"+
    mascotInner(o)+"</g>";
}
window.DATA_MASCOT_SVG=function(o){
  return "<svg viewBox='0 0 300 340' role='img' aria-label='Cột biểu đồ có mắt — nhân vật DATAVERSE'>"+
    "<g class='dv-bob'>"+mascotInner(o||{})+"</g></svg>";
};

/* ===== Preset 100 nút: m=động cơ, k=chế độ/kiểu, t=nhiệm vụ, c=điều kiện đạt,
   p=thông số dữ liệu riêng (nhãn, số, mục tiêu) đúng nội dung nút. ===== */
var PRESETS={
/* --- Miền 1 · Thu thập dữ liệu (survey) --- */
"1.1":{m:"survey",k:"count",t:"Quan sát sân trường 1 phút: bấm đếm từng bạn đi qua cổng theo nhóm đi bộ/xe đạp/xe máy.",c:"Đếm đủ 24 lượt quan sát rồi chốt số đếm.",p:{labels:["Đi bộ","Xe đạp","Xe máy"],truth:[11,8,5],unit:"bạn"}},
"1.2":{m:"survey",k:"survey",t:"Khảo sát lớp em: hỏi từng bạn môn yêu thích nhất, ghi phiếu vào bảng đếm.",c:"Thu đủ 30 phiếu của cả lớp.",p:{labels:["Tin học","Toán","Tiếng Việt","Mỹ thuật"],truth:[12,7,6,5],unit:"phiếu"}},
"1.3":{m:"survey",k:"question",t:"Phiếu hỏi tốt: chọn câu hỏi rõ ràng, một ý, có lựa chọn trả lời — tránh câu dẫn dắt.",c:"Chọn đúng câu hỏi tốt nhất cho khảo sát đọc sách.",p:{}},
"1.4":{m:"survey",k:"sensor",t:"Đếm bằng cảm biến: cảm biến cổng đếm mỗi lượt qua, nhưng đôi khi đếm trùng khi hai bạn đi sát nhau.",c:"Chạy cảm biến và so số máy đếm với số thật, sai lệch dưới 5%.",p:{}},
"1.5":{m:"survey",k:"sample",t:"Chọn mẫu: hỏi ý kiến cả trường 708 bạn thì lâu — chọn mẫu ngẫu nhiên đủ lớn để đại diện.",c:"Chọn mẫu ngẫu nhiên ≥60 bạn, tỉ lệ ước lượng lệch dưới 8 điểm %.",p:{}},
"1.6":{m:"survey",k:"bias",t:"Mẫu thiên lệch: chỉ hỏi đội bóng đá xem có thích thể thao không thì kết quả lệch hẳn.",c:"Thử hai cách chọn mẫu và nhận ra cách thiên lệch cho tỉ lệ cao giả tạo.",p:{}},
"1.7":{m:"survey",k:"unit",t:"Đơn vị đo: đo chiều cao cây con bằng cm hay m? Chọn đơn vị và đổi đúng để so sánh được.",c:"Đổi đúng cả 4 số đo về cm.",p:{}},
"1.8":{m:"survey",k:"record",t:"Ghi chép cẩn thận: ghi nhiệt độ sân trường mỗi giờ, ghi ngay lúc đo, không ghi từ trí nhớ.",c:"Ghi đủ 6 mốc giờ, không mốc nào lệch quá 1 °C so với số đo thật.",p:{}},
"1.9":{m:"survey",k:"source",t:"Nguồn dữ liệu: số liệu lấy từ đâu mới tin được? Xếp hạng độ tin cậy của các nguồn.",c:"Chọn nguồn đáng tin nhất cho số học sinh toàn trường.",p:{}},
"1.10":{m:"survey",k:"ethics",t:"Đạo đức thu thập: chỉ hỏi điều cần thiết, xin phép trước, không hỏi chuyện riêng tư của bạn.",c:"Giữ lại đúng các câu hỏi được phép hỏi trong khảo sát lớp.",p:{}},
/* --- Miền 2 · Bảng dữ liệu (table) --- */
"2.1":{m:"table",k:"structure",t:"Hàng và cột: mỗi hàng là một bạn, mỗi cột là một thông tin. Bấm ô để xem nó thuộc hàng/cột nào.",c:"Xác định đúng ô giao của hàng bạn An và cột Điểm Tin.",p:{}},
"2.2":{m:"table",k:"key",t:"Khóa định danh: hai bạn cùng tên Minh — cần mã học sinh duy nhất để không nhầm người.",c:"Thêm khóa mã HS duy nhất cho mọi hàng, hết trùng khóa.",p:{}},
"2.3":{m:"table",k:"type",t:"Kiểu dữ liệu: số, chữ, ngày tháng phải đúng kiểu thì mới tính/sắp xếp được.",c:"Sửa các ô sai kiểu (điểm viết chữ, ngày viết ngược) về đúng kiểu.",p:{}},
"2.4":{m:"table",k:"blank",t:"Ô trống nói gì: ô trống nghĩa là chưa có dữ liệu, không phải số 0 — tính trung bình phải cẩn thận.",c:"Tính trung bình đúng khi bỏ qua ô trống, không coi trống là 0.",p:{}},
"2.5":{m:"table",k:"dup",t:"Dòng trùng lặp: cùng một bạn bị ghi hai lần làm tổng số phình lên.",c:"Xóa đúng các dòng trùng, giữ mỗi bạn một dòng.",p:{}},
"2.6":{m:"table",k:"sort",t:"Sắp xếp bảng: xếp danh sách theo điểm Tin từ cao xuống thấp để tìm bạn dẫn đầu.",c:"Bảng xếp đúng thứ tự giảm dần theo điểm.",p:{}},
"2.7":{m:"table",k:"filter",t:"Lọc theo điều kiện: chỉ hiện các bạn đạt điểm Tin từ 8 trở lên để khen thưởng.",c:"Lọc đúng tập bạn thỏa điều kiện, không thừa không thiếu.",p:{}},
"2.8":{m:"table",k:"find",t:"Tìm trong bảng: tìm bạn có mã HS-07 trong bảng 12 bạn — tìm theo khóa nhanh hơn dò mắt.",c:"Tìm đúng hàng của mã HS-07.",p:{}},
"2.9":{m:"table",k:"join",t:"Nối hai bảng: bảng điểm nối với bảng lớp theo mã HS để biết mỗi bạn thuộc lớp nào.",c:"Nối đủ 6 bạn với đúng lớp của mình.",p:{}},
"2.10":{m:"table",k:"pivot",t:"Bảng chéo: đếm số bạn theo lớp × mức đạt để nhìn tổng thể trong một bảng nhỏ.",c:"Điền đúng mọi ô đếm của bảng chéo.",p:{}},
/* --- Miền 3 · Làm sạch dữ liệu (clean) --- */
"3.1":{m:"clean",k:"dup",t:"Săn dòng trùng: rà bảng mượn sách, xóa dòng ghi trùng cùng bạn cùng sách cùng ngày.",c:"Hết dòng trùng, không xóa nhầm dòng thật.",p:{}},
"3.2":{m:"clean",k:"missing",t:"Xử lí số thiếu: ô điểm trống thì hỏi lại/ghi chú thiếu, không tự bịa số.",c:"Xử lí đúng mọi ô thiếu: đánh dấu thiếu, không điền số bịa.",p:{}},
"3.3":{m:"clean",k:"outlier",t:"Số ngoại lai: chiều cao 15 cm hay 250 cm là bất thường — kiểm tra lại trước khi tính.",c:"Phát hiện và xử lí đúng các số ngoại lai.",p:{}},
"3.4":{m:"clean",k:"unit",t:"Chuẩn hóa đơn vị: cân nặng lẫn kg và gam — đổi hết về kg rồi mới so sánh.",c:"Mọi số về cùng đơn vị kg, giá trị đổi đúng.",p:{}},
"3.5":{m:"clean",k:"label",t:"Nhãn viết thống nhất: 'Tin', 'tin học', 'TIN HỌC' là một môn — thống nhất một cách viết.",c:"Mọi nhãn cùng môn viết giống hệt nhau.",p:{}},
"3.6":{m:"clean",k:"date",t:"Ngày tháng chuẩn: 3/12, 03-12-2026, Dec 3 lẫn lộn — đưa về một khuôn ngày/tháng/năm.",c:"Mọi ngày về khuôn dd/mm/yyyy và đúng ngày thật.",p:{}},
"3.7":{m:"clean",k:"range",t:"Khoảng giá trị hợp lí: điểm chỉ từ 0 đến 10, tuổi học sinh 6–11 — số ngoài khoảng là lỗi.",c:"Loại/sửa đúng các số ngoài khoảng hợp lí.",p:{}},
"3.8":{m:"clean",k:"log",t:"Nhật ký sửa dữ liệu: sửa gì cũng ghi lại sửa ô nào, từ gì thành gì, vì sao.",c:"Sửa hết lỗi và nhật ký ghi đủ từng lần sửa.",p:{}},
"3.9":{m:"gauge",k:"score",t:"Chấm chất lượng dữ liệu: điểm chất lượng trừ theo số lỗi trùng/thiếu/sai kiểu còn lại.",c:"Đưa điểm chất lượng lên ≥95/100.",p:{}},
"3.10":{m:"clean",k:"beforeafter",t:"Trước và sau làm sạch: so trung bình trước/sau để thấy dữ liệu bẩn bóp méo kết luận thế nào.",c:"Làm sạch xong, trung bình sau lệch khỏi số bẩn và gần số thật.",p:{}},
/* --- Miền 4 · Biểu đồ sống (chart) --- */
"4.1":{m:"chart",k:"bar",t:"Biểu đồ cột: kéo số bạn yêu thích từng môn, cột mọc sống, tìm môn cao nhất.",c:"Cột khớp số liệu và chỉ đúng môn được yêu thích nhất.",p:{labels:["Tin học","Toán","Tiếng Việt","Mỹ thuật","Âm nhạc"],values:[12,7,9,5,6],unit:"bạn"}},
"4.2":{m:"chart",k:"line",t:"Biểu đồ đường: nhiệt độ sân trường theo giờ — đường nối các mốc cho thấy xu hướng nóng dần.",c:"Đọc đúng giờ nóng nhất và mức tăng từ sáng tới trưa.",p:{labels:["7h","8h","9h","10h","11h","12h"],values:[24,26,28,31,33,34],unit:"°C"}},
"4.3":{m:"chart",k:"pie",t:"Biểu đồ tròn: tỉ lệ phương tiện tới trường — mỗi lát là một phần của cả lớp.",c:"Lát lớn nhất đúng nhóm đông nhất, tổng các lát = 100%.",p:{labels:["Đi bộ","Xe đạp","Xe máy","Ô tô"],values:[14,8,6,2],unit:"bạn"}},
"4.4":{m:"chart",k:"pictogram",t:"Biểu đồ tranh: mỗi hình sách = 5 quyển đọc được; đếm hình nhân giá trị mỗi hình.",c:"Tính đúng tổng số sách từ số hình.",p:{labels:["Lớp 3","Lớp 4","Lớp 5"],values:[6,9,7],unit:"hình",per:5,perUnit:"quyển"}},
"4.5":{m:"chart",k:"hist",t:"Biểu đồ tần suất: điểm kiểm tra gom vào các khoảng 0–4, 5–6, 7–8, 9–10.",c:"Khoảng đông nhất đúng là khoảng chứa nhiều điểm nhất.",p:{labels:["0–4","5–6","7–8","9–10"],values:[2,6,14,8],unit:"bạn"}},
"4.6":{m:"chart",k:"dot",t:"Biểu đồ điểm: mỗi chấm là một bạn theo chiều cao — nhìn cụm và điểm lẻ.",c:"Chỉ đúng bạn cao nhất và cụm chiều cao đông nhất.",p:{labels:["Chiều cao (cm)"],values:[128,132,135,135,138,140,140,142,145,152],unit:"cm"}},
"4.7":{m:"chart",k:"box",t:"Biểu đồ hộp: hộp chứa nửa giữa của dữ liệu, râu kéo tới min/max, chấm lẻ là ngoại lai.",c:"Đọc đúng trung vị và điểm ngoại lai của hộp.",p:{labels:["Điểm Tin"],values:[5,6,7,7,8,8,8,9,9,10,3],unit:"điểm"}},
"4.8":{m:"chart",k:"heat",t:"Bản đồ nhiệt: mức ồn thư viện theo buổi × ngày — ô càng đậm càng ồn.",c:"Tìm đúng ô ồn nhất trong tuần.",p:{labels:["T2","T3","T4","T5","T6"],values:[3,5,4,6,8,2,4,7,5,9,6,8,5,7,10],unit:"mức ồn",rows:["Sáng","Trưa","Chiều"]}},
"4.9":{m:"chart",k:"mislead",t:"Biểu đồ gây hiểu lầm: trục tung bắt đầu từ 90 làm chênh lệch nhỏ trông khổng lồ.",c:"Kéo trục về 0 để biểu đồ trung thực.",p:{labels:["Tháng 9","Tháng 10","Tháng 11"],values:[94,96,98],unit:"điểm thi đua"}},
"4.10":{m:"chart",k:"choose",t:"Chọn đúng biểu đồ: theo thời gian dùng đường, phần của tổng dùng tròn, so nhóm dùng cột.",c:"Ghép đúng cả 3 tình huống với loại biểu đồ.",p:{}},
/* --- Miền 5 · Thống kê mô tả (stats/compare) --- */
"5.1":{m:"stats",k:"count",t:"Đếm và tổng: đếm số phần tử rồi cộng tổng — hai con số nền của mọi thống kê.",c:"Đếm và tổng khớp dữ liệu kéo vào.",p:{values:[4,7,5,8,6],unit:"quyển sách"}},
"5.2":{m:"stats",k:"mean",t:"Trung bình cộng: san đều tổng cho mọi bạn — kéo số và xem cột trung bình cân bằng.",c:"Đưa trung bình đúng mục tiêu 7,0 bằng cách chỉnh số liệu.",p:{values:[5,6,9,4,8],target:7,unit:"điểm"}},
"5.3":{m:"stats",k:"median",t:"Trung vị: số ở giữa khi xếp thứ tự — một số cực lớn không kéo trung vị đi.",c:"Thêm số 100 mà trung vị vẫn giữ nguyên vị trí giữa.",p:{values:[6,7,8,8,9],unit:"điểm"}},
"5.4":{m:"stats",k:"mode",t:"Số xuất hiện nhiều nhất: cỡ giày nào lớp đi nhiều nhất để đặt đồng phục.",c:"Tìm đúng mốt của dãy cỡ giày.",p:{values:[33,34,34,35,34,36,35,34,33],unit:"cỡ giày"}},
"5.5":{m:"stats",k:"range",t:"Khoảng biến thiên: max − min cho biết dữ liệu tản rộng đến đâu.",c:"Tính đúng khoảng biến thiên sau khi kéo số xa nhất.",p:{values:[12,15,11,18,14],unit:"phút"}},
"5.6":{m:"stats",k:"percent",t:"Phần trăm: 18 trong 30 bạn thích Tin học là bao nhiêu phần trăm của lớp?",c:"Tính đúng phần trăm và tô đúng phần của thanh 100%.",p:{values:[18,30],unit:"bạn"}},
"5.7":{m:"stats",k:"ratio",t:"Tỉ lệ: cứ 3 bạn thì 1 bạn đeo kính — tỉ lệ giúp so sánh hai lớp khác sĩ số.",c:"So đúng tỉ lệ đeo kính của hai lớp.",p:{values:[10,30,12,24],unit:"bạn"}},
"5.8":{m:"compare",k:"groups",t:"So sánh hai nhóm: điểm trung bình lớp 4/1 và 4/2 — nhóm nào cao hơn, chênh bao nhiêu?",c:"Kết luận đúng nhóm cao hơn kèm số chênh thật.",p:{labels:["Lớp 4/1","Lớp 4/2"],a:[7,8,9,6,8],b:[6,7,7,8,6],unit:"điểm"}},
"5.9":{m:"stats",k:"represent",t:"Số nào đại diện tốt: có một bạn điểm 2 kéo trung bình xuống — trung vị hay trung bình thật hơn?",c:"Chọn số đại diện đúng khi có ngoại lai.",p:{values:[8,9,8,9,8,2],unit:"điểm"}},
"5.10":{m:"compare",k:"story",t:"Kể chuyện bằng số: chọn câu kết luận đúng bằng chứng, không nói quá dữ liệu.",c:"Chọn kết luận khớp số liệu, không phóng đại.",p:{labels:["Tuần 1","Tuần 2","Tuần 3","Tuần 4"],a:[20,26,24,32],unit:"quyển sách mượn"}},
/* --- Miền 6 · Xác suất (chance) --- */
"6.1":{m:"chance",k:"prob",t:"Khả năng xảy ra: túi 3 bi đỏ 2 bi xanh — bốc một bi, khả năng đỏ là bao nhiêu?",c:"Tính đúng xác suất bi đỏ = 3/5 = 60%.",p:{red:3,blue:2}},
"6.2":{m:"chance",k:"coin",t:"Đồng xu công bằng: tung nhiều lần, tỉ lệ ngửa tiến gần 50%.",c:"Tung ≥100 lần, tỉ lệ ngửa trong khoảng 40–60%.",p:{}},
"6.3":{m:"chance",k:"dice",t:"Xúc xắc: mỗi mặt 1–6 khả năng như nhau; mặt 6 không 'sắp ra' vì lâu chưa ra.",c:"Gieo ≥60 lần, mỗi mặt xuất hiện quanh 1/6.",p:{}},
"6.4":{m:"chance",k:"sim",t:"Mô phỏng lặp lại: máy tung đồng xu 1.000 lần trong chớp mắt để nhìn quy luật.",c:"Chạy mô phỏng 1.000 lần và đọc tỉ lệ hội tụ.",p:{}},
"6.5":{m:"chance",k:"law",t:"Luật số lớn: càng nhiều lần thử, tỉ lệ thực tế càng sát xác suất thật.",c:"So 10 lần với 1.000 lần: mẫu lớn lệch khỏi 50% ít hơn.",p:{}},
"6.6":{m:"chance",k:"tree",t:"Cây xác suất: tung xu rồi gieo xúc xắc — nhân xác suất dọc mỗi nhánh cây.",c:"Tính đúng xác suất 'ngửa và mặt 6' = 1/12.",p:{}},
"6.7":{m:"chance",k:"independent",t:"Hai sự kiện độc lập: lần tung trước không ảnh hưởng lần tung sau.",c:"Sau chuỗi 5 lần ngửa, xác suất lần sau vẫn 50% — chọn đúng.",p:{}},
"6.8":{m:"chance",k:"conditional",t:"Xác suất có điều kiện: biết bi bốc ra không phải xanh thì khả năng đỏ thay đổi.",c:"Tính đúng xác suất có điều kiện từ túi bi.",p:{red:4,blue:2,green:2}},
"6.9":{m:"chance",k:"risk",t:"Rủi ro và quyết định: trời mưa 70% thì có mang áo mưa không? Cân xác suất với hậu quả.",c:"Ra quyết định hợp lí theo xác suất mưa đã cho.",p:{}},
"6.10":{m:"chance",k:"fair",t:"Trò chơi công bằng: hai người chơi thắng với xác suất bằng nhau mới công bằng.",c:"Chỉnh luật chơi để hai bên cùng 50% thắng.",p:{}},
/* --- Miền 7 · Dự báo và xu hướng (trend) --- */
"7.1":{m:"trend",k:"trend",t:"Nhìn xu hướng: số sách mượn tăng dần qua các tuần — đường xu hướng đi lên.",c:"Nhận đúng hướng xu hướng và độ dốc trung bình mỗi tuần.",p:{labels:["T1","T2","T3","T4","T5","T6"],values:[18,22,21,27,30,34],unit:"quyển"}},
"7.2":{m:"trend",k:"season",t:"Mùa vụ quanh năm: lượng mưa cao vào mùa mưa, thấp mùa khô — mẫu lặp lại mỗi năm.",c:"Chỉ đúng tháng mưa nhiều nhất và nhận ra chu kì 12 tháng.",p:{labels:["T1","T2","T3","T4","T5","T6","T7","T8","T9","T10","T11","T12"],values:[12,15,30,60,120,180,210,190,150,80,35,16],unit:"mm"}},
"7.3":{m:"trend",k:"moving",t:"Trung bình trượt: làm mượt số liệu nhảy nhót để thấy xu hướng thật.",c:"Bật trung bình trượt 3 điểm, đường mượt bám xu hướng.",p:{labels:["N1","N2","N3","N4","N5","N6","N7","N8"],values:[20,34,22,38,26,42,30,46],unit:"bạn tới thư viện"}},
"7.4":{m:"trend",k:"extend",t:"Kéo dài đường xu hướng: dự báo tuần tới bằng cách nối dài đường xu hướng.",c:"Dự báo tuần 7 trong khoảng chấp nhận của xu hướng.",p:{labels:["T1","T2","T3","T4","T5","T6"],values:[10,14,17,21,24,28],unit:"cây con (cm)"}},
"7.5":{m:"trend",k:"error",t:"Sai số dự báo: dự báo 30, thật 26 — sai số 4; dự báo tốt là sai số nhỏ đều.",c:"Tính đúng sai số và sai số phần trăm.",p:{labels:["T1","T2","T3","T4"],values:[24,28,26,32],forecast:[25,27,30,31],unit:"bạn"}},
"7.6":{m:"trend",k:"scenario",t:"Ba kịch bản: dự báo thấp–giữa–cao thay vì một con số chắc chắn giả tạo.",c:"Dựng đủ 3 kịch bản bao quanh giá trị thật.",p:{labels:["T1","T2","T3","T4","T5"],values:[40,44,47,52,55],unit:"kg giấy tái chế"}},
"7.7":{m:"trend",k:"fit",t:"Đường khớp dữ liệu: kéo độ dốc/điểm cắt để đường thẳng đi gần mọi điểm nhất.",c:"Tổng khoảng cách điểm–đường dưới ngưỡng khớp tốt.",p:{labels:["1","2","3","4","5","6"],values:[12,17,21,28,32,38],unit:"điểm"}},
"7.8":{m:"trend",k:"turning",t:"Điểm đổi chiều: đang tăng bỗng giảm — tìm mốc xu hướng quay đầu.",c:"Chỉ đúng tuần bắt đầu đổi chiều.",p:{labels:["T1","T2","T3","T4","T5","T6","T7"],values:[15,22,30,38,36,29,21],unit:"bạn chơi cờ vua"}},
"7.9":{m:"trend",k:"weather",t:"Dự báo thời tiết lớp: từ nhiệt độ 5 ngày qua dự báo ngày mai kèm khoảng tin cậy.",c:"Dự báo ngày mai trong khoảng ±2 °C của xu hướng.",p:{labels:["T2","T3","T4","T5","T6"],values:[27,28,29,31,32],unit:"°C"}},
"7.10":{m:"trend",k:"score",t:"Chấm điểm dự báo: so dự báo của ba bạn với số thật, ai sai số trung bình nhỏ nhất thắng.",c:"Chấm đúng người dự báo tốt nhất theo sai số trung bình.",p:{labels:["N1","N2","N3","N4"],values:[30,34,33,38],unit:"bạn"}},
/* --- Miền 8 · Mô hình từ dữ liệu (classify) --- */
"8.1":{m:"classify",k:"train",t:"Dữ liệu huấn luyện: máy học từ ví dụ đã biết để đoán ví dụ mới.",c:"Thêm đủ ví dụ huấn luyện hai lớp rồi đoán đúng điểm mới.",p:{}},
"8.2":{m:"classify",k:"label",t:"Gắn nhãn: dạy máy phân biệt táo/cam bằng nhãn đúng của từng quả.",c:"Gắn đúng nhãn cho mọi quả trong giỏ.",p:{}},
"8.3":{m:"classify",k:"bias",t:"Thiên kiến trong mẫu: chỉ huấn luyện bằng ảnh mèo cam thì mèo đen bị nhận sai.",c:"Nhận ra mẫu lệch và bổ sung ví dụ còn thiếu.",p:{}},
"8.4":{m:"classify",k:"validate",t:"Kiểm chứng mô hình: giữ lại dữ liệu chưa học để kiểm tra thật, không tự chấm bài đã thuộc.",c:"Đo độ đúng trên tập kiểm chứng riêng.",p:{}},
"8.5":{m:"classify",k:"overfit",t:"Học thuộc quá mức: đường ranh giới ngoằn ngoèo ôm từng điểm thì gặp điểm mới là sai.",c:"Chọn ranh giới đơn giản đúng điểm mới hơn ranh giới học thuộc.",p:{}},
"8.6":{m:"classify",k:"recommend",t:"Gợi ý từ dữ liệu: bạn thích sách phiêu lưu thì hệ thống gợi ý sách tương tự bạn cùng gu đã đọc.",c:"Gợi ý đúng sách theo gu của nhóm bạn tương tự.",p:{}},
"8.7":{m:"classify",k:"classify",t:"Phân loại: kéo đường ranh giới chia điểm thành hai nhóm táo/cam theo kích thước–màu.",c:"Ranh giới phân loại đúng ≥90% điểm.",p:{}},
"8.8":{m:"classify",k:"cluster",t:"Gom cụm: không có nhãn sẵn, máy tự gom các điểm gần nhau thành cụm.",c:"Gom đúng 3 cụm tự nhiên của dữ liệu.",p:{}},
"8.9":{m:"classify",k:"quality",t:"Dữ liệu tốt, mô hình tốt: nhãn sai 30% thì mô hình học sai theo — làm sạch trước khi học.",c:"Sửa nhãn sai để độ đúng mô hình vượt 90%.",p:{}},
"8.10":{m:"classify",k:"human",t:"Con người kiểm tra: máy gợi ý, người quyết định cuối — nhất là việc quan trọng.",c:"Bắt đúng các gợi ý máy sai trước khi duyệt.",p:{}},
/* --- Miền 9 · Riêng tư và an toàn (privacy) --- */
"9.1":{m:"privacy",k:"personal",t:"Dữ liệu cá nhân: họ tên, địa chỉ nhà, số điện thoại là thông tin riêng cần bảo vệ.",c:"Đánh dấu đúng các trường là dữ liệu cá nhân.",p:{}},
"9.2":{m:"privacy",k:"anon",t:"Ẩn danh: bỏ tên, thay bằng mã số thì chia sẻ số liệu lớp mà không lộ ai là ai.",c:"Ẩn danh đủ để không nhận diện được bạn nào.",p:{}},
"9.3":{m:"privacy",k:"consent",t:"Xin phép trước khi dùng: ảnh và số liệu của bạn chỉ dùng khi bạn đồng ý.",c:"Chỉ giữ các mục đã được bạn đồng ý chia sẻ.",p:{}},
"9.4":{m:"privacy",k:"share",t:"Chia sẻ có trách nhiệm: gửi bảng điểm cả lớp lên mạng xã hội là lộ dữ liệu của mọi người.",c:"Chọn cách chia sẻ an toàn, không lộ điểm từng bạn.",p:{}},
"9.5":{m:"privacy",k:"protect",t:"Bảo vệ tệp dữ liệu: mật khẩu mạnh + khóa màn hình giữ tệp lớp khỏi người lạ.",c:"Bật đủ lớp bảo vệ cho tệp dữ liệu lớp.",p:{}},
"9.6":{m:"privacy",k:"backup",t:"Sao lưu dữ liệu: một bản ở máy, một bản dự phòng — hỏng máy không mất số liệu cả năm.",c:"Tạo đủ bản sao lưu ở hai nơi khác nhau.",p:{}},
"9.7":{m:"privacy",k:"access",t:"Ai được xem gì: giáo viên xem điểm, cả lớp xem biểu đồ tổng, người lạ không xem gì.",c:"Cấp quyền xem đúng người đúng phần.",p:{}},
"9.8":{m:"privacy",k:"footprint",t:"Dấu vết số: mỗi lần bấm, tìm kiếm đều để lại dấu vết — nghĩ trước khi chia sẻ.",c:"Nhận diện đúng các dấu vết số mình để lại.",p:{}},
"9.9":{m:"privacy",k:"fake",t:"Số liệu giả: biểu đồ bịa số, cắt trục, chọn mẫu lệch đều là gian dối bằng số.",c:"Bắt đúng biểu đồ dùng số liệu giả/gây hiểu lầm.",p:{}},
"9.10":{m:"privacy",k:"ethics",t:"Đạo đức dữ liệu: dùng số liệu để giúp mọi người, không để trêu chọc hay xếp hạng làm bạn buồn.",c:"Chọn cách dùng dữ liệu tử tế, đúng mục đích.",p:{}},
/* --- Miền 10 · Xưởng dữ liệu lớp em (report) --- */
"10.1":{m:"report",k:"survey",t:"Khảo sát lớp em: thu phiếu môn yêu thích, vẽ cột, viết kết luận có bằng chứng.",c:"Thu đủ phiếu, biểu đồ đúng, kết luận khớp số liệu.",p:{labels:["Tin học","Toán","Tiếng Việt","Mỹ thuật"],values:[12,7,6,5],unit:"phiếu"}},
"10.2":{m:"report",k:"traffic",t:"Đếm xe cổng trường: đếm phương tiện 5 buổi sáng, tìm buổi đông nhất để đề xuất an toàn.",c:"Đếm đủ 5 buổi và chỉ đúng buổi đông nhất.",p:{labels:["T2","T3","T4","T5","T6"],values:[86,92,78,95,88],unit:"lượt xe"}},
"10.3":{m:"report",k:"weather",t:"Thời tiết sân trường: ghi nhiệt độ 7 ngày, vẽ đường, dự báo ngày mai.",c:"Đường nhiệt độ đúng và dự báo trong khoảng xu hướng.",p:{labels:["N1","N2","N3","N4","N5","N6","N7"],values:[28,29,27,30,31,32,31],unit:"°C"}},
"10.4":{m:"report",k:"library",t:"Sách thư viện: thống kê lượt mượn theo thể loại, đề xuất mua thêm thể loại đông bạn đọc.",c:"Chỉ đúng thể loại mượn nhiều nhất kèm tỉ lệ.",p:{labels:["Truyện","Khoa học","Lịch sử","Thơ"],values:[46,31,18,12],unit:"lượt mượn"}},
"10.5":{m:"report",k:"canteen",t:"Căng tin của trường: món nào bán chạy nhất tuần này, cần chuẩn bị bao nhiêu suất?",c:"Tính đúng món bán chạy và tổng suất cả tuần.",p:{labels:["Bánh mì","Xôi","Mì","Sữa"],values:[120,84,96,150],unit:"suất"}},
"10.6":{m:"report",k:"electric",t:"Tiết kiệm điện lớp: số điện mỗi tuần trước/sau khi tắt đèn giờ ra chơi.",c:"Tính đúng mức giảm phần trăm sau tiết kiệm.",p:{labels:["Trước","Sau"],values:[48,36],unit:"kWh/tuần"}},
"10.7":{m:"report",k:"waste",t:"Rác thải phân loại: cân rác nhựa/giấy/hữu cơ một tuần, tỉ lệ tái chế được là bao nhiêu?",c:"Tính đúng tỉ lệ rác tái chế được.",p:{labels:["Nhựa","Giấy","Hữu cơ","Khác"],values:[9,7,14,4],unit:"kg"}},
"10.8":{m:"report",k:"reading",t:"Nhật ký đọc sách: ghi số trang đọc mỗi ngày, tìm ngày đọc nhiều nhất và trung bình ngày.",c:"Trung bình và ngày cao nhất tính đúng từ nhật ký.",p:{labels:["T2","T3","T4","T5","T6","T7","CN"],values:[12,8,15,10,20,26,18],unit:"trang"}},
"10.9":{m:"report",k:"report",t:"Báo cáo dữ liệu: chọn biểu đồ + câu kết luận đúng bằng chứng cho báo cáo lớp.",c:"Biểu đồ và kết luận đều khớp dữ liệu.",p:{labels:["Tháng 9","Tháng 10","Tháng 11","Tháng 12"],values:[54,63,71,80],unit:"quyển sách"}},
"10.10":{m:"report",k:"exhibit",t:"Triển lãm dữ liệu: trưng bày 4 biểu đồ đẹp nhất, mỗi biểu đồ một thông điệp rõ ràng.",c:"Chọn đủ biểu đồ có tiêu đề, đơn vị và thông điệp đúng.",p:{labels:["Cột","Đường","Tròn","Tranh"],values:[4,3,2,1],unit:"biểu đồ"}}
};
function preset(ctx){ return (ctx&&ctx.node&&PRESETS[ctx.node.code])||null; }
function pp(ctx){ var v=preset(ctx); return (v&&v.p)||{}; }
function kind(ctx,def){ var v=preset(ctx); return (v&&v.k)||def; }
var M={};

/* ---------- 1 · chart: cột/đường/tròn/tranh/tần suất/điểm/hộp/nhiệt/gây hiểu lầm/chọn biểu đồ ---------- */
M.chart=function(el,ctx){
  var P=pp(ctx),k=kind(ctx,"bar");
  var labels=(P.labels||["A","B","C","D"]).slice();
  var values=(P.values||[8,12,6,10]).slice();
  var unit=P.unit||"bạn";
  var fb=feedback(),st=stage(760,400,"Biểu đồ sống");
  var read=stats([["—","Tổng"],["—","Trung bình"],["—","Cao nhất"],["—","Thấp nhất"]]);
  var axisStart=(k==="mislead")?90:0, pick=-1, mood="normal";
  var sliders=[],ctl=h("div","dv-controls");
  var editable=["bar","line","pie","pictogram","hist","mislead"].indexOf(k)>=0;
  if(editable&&k!=="mislead")labels.forEach(function(lb,i){
    var s=slider(lb,0,Math.max(20,values[i]*2),values[i],1,unit);
    s.input.addEventListener("input",function(){ values[i]=+s.input.value; draw(); });
    sliders.push(s); ctl.appendChild(s.wrap); });
  var sAxis=null;
  if(k==="mislead"){ sAxis=slider("Trục tung bắt đầu từ",0,90,90,5,"");
    sAxis.input.addEventListener("input",function(){ axisStart=+sAxis.input.value; draw(); });
    ctl.appendChild(sAxis.wrap); }
  /* câu hỏi chốt theo kiểu biểu đồ */
  var qText="",options=[];
  if(k==="bar"||k==="hist"||k==="pie") { qText="Nhóm nào cao/đông nhất?"; options=labels; }
  else if(k==="line"){ qText="Mốc nào cao nhất?"; options=labels; }
  else if(k==="pictogram"){ qText="Tổng số "+(P.perUnit||"quyển")+" là bao nhiêu? (mỗi hình = "+(P.per||5)+")";
    var tot=sum(values)*(P.per||5); options=[tot-(P.per||5),tot,tot+(P.per||5),sum(values)].map(function(x){return fmt(x)+" "+(P.perUnit||"");}); }
  else if(k==="dot"){ qText="Cụm chiều cao đông nhất quanh mức nào?";
    options=["128–132 cm","135–142 cm","145–152 cm"]; }
  else if(k==="box"){ qText="Trung vị và điểm ngoại lai của hộp là gì?";
    options=["Trung vị 8, ngoại lai 3","Trung vị 7, ngoại lai 10","Trung vị 8, không ngoại lai"]; }
  else if(k==="heat"){ qText="Ô nào ồn nhất trong tuần?";
    options=["Sáng T6","Trưa T6","Chiều T6","Chiều T2"]; }
  else if(k==="mislead"){ qText="Biểu đồ trung thực khi trục tung bắt đầu từ đâu?";
    options=["90","95","0"]; }
  else if(k==="choose"){ qText="Nhiệt độ theo từng giờ trong ngày nên vẽ biểu đồ nào?";
    options=["Biểu đồ tròn","Biểu đồ đường","Biểu đồ tranh"]; }
  var pickSeg=seg(options,function(i){ pick=i; },-1);
  var checkB=btn("✓ Kiểm chứng","primary"),resetB=btn("↺ Đặt lại");
  function correctPick(){
    if(k==="pictogram")return 1;
    if(k==="dot")return 1; if(k==="box")return 0; if(k==="heat")return 2;
    if(k==="mislead")return 2; if(k==="choose")return 1;
    var mx=Math.max.apply(null,values); return values.indexOf(mx);
  }
  function draw(){
    var W=760,H=400,base=330,top=86,left=86,right=640;
    var g="<text x='24' y='38' class='dv-title'>"+esc((ctx.node&&ctx.node.title)||"Biểu đồ sống")+"</text>"+
      "<text x='24' y='64' class='dv-label'>Đơn vị: "+esc(unit)+(k==="mislead"?" · trục tung bắt đầu từ "+axisStart:"")+"</text>";
    var i,x,y,mx,mn;
    if(k==="pie"){
      var tot=sum(values)||1,a0=-Math.PI/2,cx=330,cy=222,r=118;
      values.forEach(function(v,i2){ var a1=a0+v/tot*Math.PI*2;
        var large=(a1-a0)>Math.PI?1:0;
        g+="<path d='M"+cx+" "+cy+" L"+(cx+Math.cos(a0)*r).toFixed(1)+" "+(cy+Math.sin(a0)*r).toFixed(1)+
          " A"+r+" "+r+" 0 "+large+" 1 "+(cx+Math.cos(a1)*r).toFixed(1)+" "+(cy+Math.sin(a1)*r).toFixed(1)+
          " Z' fill='"+PALETTE[i2%8]+"' stroke='#fff' stroke-width='3'/>";
        var am=(a0+a1)/2;
        g+="<text x='"+(cx+Math.cos(am)*(r+34)).toFixed(0)+"' y='"+(cy+Math.sin(am)*(r+30)).toFixed(0)+
          "' text-anchor='middle' class='dv-label'>"+esc(labels[i2])+" "+fmt(v/tot*100)+"%</text>";
        a0=a1; });
    }else if(k==="heat"){
      var rows=P.rows||["Sáng","Trưa","Chiều"],cw=92,ch=62;
      labels.forEach(function(lb,i2){ g+="<text x='"+(150+i2*cw+cw/2)+"' y='104' text-anchor='middle' class='dv-big'>"+esc(lb)+"</text>"; });
      rows.forEach(function(rw,r2){ g+="<text x='138' y='"+(140+r2*ch)+"' text-anchor='end' class='dv-label'>"+esc(rw)+"</text>";
        labels.forEach(function(lb,c2){ var v=values[r2*labels.length+c2]||0;
          var t=v/10,col="rgba(225,29,72,"+(0.12+t*0.85).toFixed(2)+")";
          g+="<rect x='"+(150+c2*cw+3)+"' y='"+(112+r2*ch)+"' width='"+(cw-6)+"' height='"+(ch-6)+
            "' rx='10' fill='"+col+"'/><text x='"+(150+c2*cw+cw/2)+"' y='"+(148+r2*ch)+
            "' text-anchor='middle' class='dv-big' fill='"+(t>.55?"#fff":"#7f1d1d")+"'>"+v+"</text>"; }); });
      g+="<text x='150' y='340' class='dv-label'>Ô càng đậm càng ồn (thang 0–10)</text>";
    }else if(k==="dot"||k==="box"){
      var srt=values.slice().sort(function(a,b){return a-b;});
      mn=srt[0]; mx=srt[srt.length-1];
      var pad=(mx-mn)*0.12||1; mn-=pad; mx+=pad;
      function X(v){ return left+(v-mn)/(mx-mn)*(right-left); }
      for(i=0;i<=4;i++){ var gv=mn+(mx-mn)*i/4;
        g+="<line x1='"+X(gv)+"' y1='"+top+"' x2='"+X(gv)+"' y2='"+base+"' class='dv-grid'/>"+
           "<text x='"+X(gv)+"' y='"+(base+26)+"' text-anchor='middle' class='dv-label'>"+fmt(gv)+"</text>"; }
      g+="<line x1='"+left+"' y1='"+base+"' x2='"+right+"' y2='"+base+"' class='dv-axis'/>";
      if(k==="dot"){ var stack={};
        values.forEach(function(v){ stack[v]=(stack[v]||0)+1;
          g+="<circle cx='"+X(v)+"' cy='"+(base-22-(stack[v]-1)*34)+"' r='15' fill='#0284c7' stroke='#075985' stroke-width='3'/>"; });
        g+="<text x='"+left+"' y='"+(top-6)+"' class='dv-label'>Mỗi chấm = 1 bạn · chấm chồng lên nhau khi trùng chiều cao</text>";
      }else{
        var q1=median(srt.slice(0,Math.floor(srt.length/2))),
            q3=median(srt.slice(Math.ceil(srt.length/2))),med=median(srt);
        var inliers=srt.filter(function(v){return v>=q1-1.5*(q3-q1)&&v<=q3+1.5*(q3-q1);});
        var lo=Math.min.apply(null,inliers),hi=Math.max.apply(null,inliers),cy2=210;
        g+="<line x1='"+X(lo)+"' y1='"+cy2+"' x2='"+X(hi)+"' y2='"+cy2+"' stroke='#475569' stroke-width='4'/>"+
          "<rect x='"+X(q1)+"' y='"+(cy2-56)+"' width='"+(X(q3)-X(q1))+"' height='112' rx='12' fill='rgba(14,159,110,.35)' stroke='#0e9f6e' stroke-width='4'/>"+
          "<line x1='"+X(med)+"' y1='"+(cy2-56)+"' x2='"+X(med)+"' y2='"+(cy2+56)+"' stroke='#b45309' stroke-width='6'/>"+
          "<text x='"+X(med)+"' y='"+(cy2-72)+"' text-anchor='middle' class='dv-big'>trung vị "+fmt(med)+"</text>"+
          "<text x='"+X(q1)+"' y='"+(cy2+86)+"' text-anchor='middle' class='dv-label'>Q1 "+fmt(q1)+"</text>"+
          "<text x='"+X(q3)+"' y='"+(cy2+86)+"' text-anchor='middle' class='dv-label'>Q3 "+fmt(q3)+"</text>";
        srt.forEach(function(v){ if(v<lo||v>hi)
          g+="<circle cx='"+X(v)+"' cy='"+cy2+"' r='11' fill='#dc2626'/><text x='"+X(v)+"' y='"+(cy2-26)+
            "' text-anchor='middle' class='dv-big' fill='#dc2626'>ngoại lai "+v+"</text>"; });
      }
    }else if(k==="choose"){
      var kinds=[["Cột","so sánh nhóm",[30,55,40]],["Đường","theo thời gian",[18,34,28,48]],
        ["Tròn","phần của tổng",null],["Tranh","đếm bằng hình",null]];
      kinds.forEach(function(kd,i2){ var x0=70+i2*158;
        g+="<rect x='"+x0+"' y='110' width='140' height='190' rx='16' fill='var(--surface2,#e8f4ee)' stroke='var(--border,#cfe3d8)' stroke-width='2'/>";
        if(kd[2]&&i2===0)kd[2].forEach(function(v,j){ g+="<rect x='"+(x0+22+j*38)+"' y='"+(258-v*2)+"' width='28' height='"+(v*2)+"' rx='6' fill='"+PALETTE[j]+"'/>"; });
        else if(kd[2]){ var pts=kd[2].map(function(v,j){return (x0+22+j*34)+","+(258-v*2);}).join(" ");
          g+="<polyline points='"+pts+"' fill='none' stroke='#0284c7' stroke-width='5' stroke-linecap='round'/>"; }
        else if(i2===2)g+="<circle cx='"+(x0+70)+"' cy='196' r='52' fill='#f59e0b'/><path d='M"+(x0+70)+" 196 L"+(x0+70)+" 144 A52 52 0 0 1 "+(x0+115)+" 222 Z' fill='#0e9f6e'/>";
        else for(var j2=0;j2<6;j2++)g+="<circle cx='"+(x0+34+(j2%3)*38)+"' cy='"+(168+Math.floor(j2/3)*52)+"' r='15' fill='#e11d48'/>";
        g+="<text x='"+(x0+70)+"' y='282' text-anchor='middle' class='dv-big'>"+kd[0]+"</text>"+
           "<text x='"+(x0+70)+"' y='330' text-anchor='middle' class='dv-label'>"+kd[1]+"</text>"; });
    }else{ /* bar / line / pictogram / hist / mislead */
      mx=Math.max.apply(null,values.concat([axisStart+1]));
      var span=(mx-axisStart)||1;
      for(i=0;i<=4;i++){ var gv2=axisStart+span*i/4,gy=base-(base-top)*i/4;
        g+="<line x1='"+left+"' y1='"+gy+"' x2='"+right+"' y2='"+gy+"' class='dv-grid'/>"+
           "<text x='"+(left-10)+"' y='"+(gy+5)+"' text-anchor='end' class='dv-label'>"+fmt(gv2)+"</text>"; }
      g+="<line x1='"+left+"' y1='"+base+"' x2='"+right+"' y2='"+base+"' class='dv-axis'/>";
      var slot=(right-left)/values.length;
      if(k==="line"){
        var pts2=values.map(function(v,i2){ return (left+slot*(i2+.5))+","+(base-(v-axisStart)/span*(base-top)); }).join(" ");
        g+="<polyline points='"+pts2+"' fill='none' stroke='#0284c7' stroke-width='6' stroke-linecap='round' stroke-linejoin='round'/>";
        values.forEach(function(v,i2){ x=left+slot*(i2+.5); y=base-(v-axisStart)/span*(base-top);
          g+="<circle cx='"+x+"' cy='"+y+"' r='10' fill='#f59e0b' stroke='#92400e' stroke-width='3'/>"+
             "<text x='"+x+"' y='"+(y-20)+"' text-anchor='middle' class='dv-big'>"+v+"</text>"+
             "<text x='"+x+"' y='"+(base+28)+"' text-anchor='middle' class='dv-label'>"+esc(labels[i2])+"</text>"; });
      }else values.forEach(function(v,i2){
        x=left+slot*i2+slot*0.18; var bw=slot*0.64;
        var bh=Math.max(0,(v-axisStart)/span*(base-top));
        if(k==="pictogram"){
          for(var j=0;j<v;j++){ var ix=x+bw/2,iy=base-18-j*30;
            g+="<g><rect x='"+(ix-16)+"' y='"+(iy-13)+"' width='32' height='26' rx='4' fill='"+PALETTE[i2%8]+"'/>"+
               "<line x1='"+ix+"' y1='"+(iy-13)+"' x2='"+ix+"' y2='"+(iy+13)+"' stroke='#fff' stroke-width='3'/></g>"; }
          g+="<text x='"+(x+bw/2)+"' y='"+(base-v*30-16)+"' text-anchor='middle' class='dv-big'>"+v+" hình</text>";
        }else{
          g+="<rect x='"+x+"' y='"+(base-bh)+"' width='"+bw+"' height='"+bh+"' rx='9' fill='"+PALETTE[i2%8]+"'/>"+
             "<text x='"+(x+bw/2)+"' y='"+(base-bh-12)+"' text-anchor='middle' class='dv-big'>"+v+"</text>";
        }
        g+="<text x='"+(x+bw/2)+"' y='"+(base+28)+"' text-anchor='middle' class='dv-label'>"+esc(labels[i2])+"</text>";
      });
      if(k==="mislead"&&axisStart>0)
        g+=warnBadge(688,150,"trục bị cắt!");
    }
    g+=mascotAt(698,368,.30,{mood:mood,eyeDx:-3});
    st.svg.innerHTML=g;
    var tot2=sum(values);
    read.set(0,fmt(tot2)+" "+unit);
    read.set(1,fmt(mean(values),1)+" "+unit);
    read.set(2,fmt(Math.max.apply(null,values))+" "+unit);
    read.set(3,fmt(Math.min.apply(null,values))+" "+unit);
  }
  checkB.addEventListener("click",function(){ done(ctx);
    var cp=correctPick();
    if(k==="mislead"&&axisStart>0){ mood="warn"; draw();
      fb.set("bad","Trục tung đang bắt đầu từ <b>"+axisStart+"</b>: chênh lệch "+(values[2]-values[0])+
        " "+unit+" trông như gấp nhiều lần. Kéo trục về 0 rồi kiểm chứng lại."); return; }
    if(pick<0){ fb.set("warn","Hãy chọn một đáp án cho câu hỏi: <b>"+esc(qText)+"</b>"); return; }
    if(pick===cp){ mood="happy"; draw();
      st.svg.innerHTML+=confetti(380,140);
      var extra=k==="pie"?" Tổng các lát = "+fmt(sum(values))+" "+unit+" = 100%.":
        k==="pictogram"?" "+sum(values)+" hình × "+(P.per||5)+" = "+fmt(sum(values)*(P.per||5))+" "+(P.perUnit||"")+".":
        k==="mislead"?" Trục từ 0 cho thấy chênh lệch thật chỉ "+(values[2]-values[0])+" "+unit+".":"";
      fb.set("good","<b>Đúng bằng chứng!</b> Đáp án khớp số liệu trên biểu đồ."+extra);
    }else{ mood="warn"; draw();
      fb.set("warn","Chưa khớp số liệu. Đọc lại giá trị từng nhóm trên biểu đồ rồi chọn lại — đáp án nằm ngay trong hình."); }
  });
  resetB.addEventListener("click",function(){ mood="normal"; pick=-1; pickSeg.set(-1);
    values=(P.values||values).slice();
    sliders.forEach(function(s,i){ s.set(values[i]); });
    if(sAxis){ axisStart=90; sAxis.set(90); }
    draw(); fb.set("info","Đã đặt lại số liệu gốc của nút."); });
  el.appendChild(h("p",null,editable?"<b>Kéo thanh số liệu</b>, cột/đường/lát mọc sống theo số thật, rồi trả lời câu hỏi chốt bằng bằng chứng trên hình.":
    "<b>Đọc biểu đồ</b> rồi trả lời câu hỏi chốt — mọi con số cần thiết đều nằm trong hình."));
  el.appendChild(st.wrap); if(ctl.children.length)el.appendChild(ctl);
  el.appendChild(h("p",null,"<b>"+esc(qText)+"</b>")); el.appendChild(pickSeg.el);
  el.appendChild(read.el); el.appendChild(btnRow(checkB,resetB)); el.appendChild(fb.el);
  draw();
};

/* ---------- 2 · table: hàng/cột, khóa, kiểu, ô trống, trùng, sắp xếp, lọc, tìm, nối, bảng chéo ---------- */
M.table=function(el,ctx){
  var k=kind(ctx,"structure"),fb=feedback();
  var read=stats([["—","Số hàng"],["—","Số cột"],["—","Kết quả"],["—","Trạng thái"]]);
  var checkB=btn("✓ Kiểm chứng","primary"),resetB=btn("↺ Đặt lại");
  var host=h("div"),extra=h("div");
  var STUDENTS=[["HS-01","An","4/1",9],["HS-02","Bình","4/1",7],["HS-03","Chi","4/2",8],
    ["HS-04","Dũng","4/2",6],["HS-05","Hà","4/1",10],["HS-06","Khánh","4/2",8],
    ["HS-07","Linh","4/1",9],["HS-08","Minh","4/2",7],["HS-09","Ngọc","4/1",8],
    ["HS-10","Phúc","4/2",5],["HS-11","Quỳnh","4/1",9],["HS-12","Sơn","4/2",6]];
  var rows,state={};
  function init(){
    state={clicked:null,keyAdded:false,deleted:{},sorted:false,threshold:8,method:-1,joined:false,pivot:[0,0,0,0,0,0]};
    if(k==="key")rows=[["Minh","4/1",7],["Minh","4/2",9],["An","4/1",8],["Hà","4/2",10]];
    else if(k==="type")rows=[["An","chín","2026-12-03"],["Bình","7","03/12/2026"],["Chi","8 điểm","3-12-2026"],["Dũng","6","03/12/2026"]];
    else if(k==="blank")rows=[["An",9],["Bình",8],["Chi",""],["Dũng",7],["Hà",""],["Khánh",10]];
    else if(k==="dup")rows=[["An","Truyện A","03/12"],["Bình","Truyện B","03/12"],["An","Truyện A","03/12"],
      ["Chi","Truyện C","04/12"],["Bình","Truyện B","03/12"],["Dũng","Truyện D","04/12"]];
    else if(k==="join")rows=STUDENTS.slice(0,6).map(function(r){return [r[0],r[1],r[3]];});
    else rows=STUDENTS.map(function(r){return r.slice();});
    if(k==="join")rows[3][0]=""; /* Dũng thiếu khóa */
  }
  function headers(){
    if(k==="key")return state.keyAdded?["Mã HS (khóa)","Họ tên","Lớp","Điểm Tin"]:["Họ tên","Lớp","Điểm Tin"];
    if(k==="type")return ["Họ tên","Điểm Tin (số)","Ngày ghi (dd/mm/yyyy)"];
    if(k==="blank")return ["Họ tên","Điểm Tin"];
    if(k==="dup")return ["Bạn mượn","Sách","Ngày mượn"];
    if(k==="join")return state.joined?["Mã HS","Họ tên","Điểm Tin","Lớp (nối được)"]:["Mã HS","Họ tên","Điểm Tin"];
    return ["Mã HS","Họ tên","Lớp","Điểm Tin"];
  }
  function classOf(code){ var r=STUDENTS.filter(function(s){return s[0]===code;})[0]; return r?r[2]:null; }
  function render(){
    var hd=headers(),html="<table class='dv-table'><tr>"+hd.map(function(x){return "<th>"+esc(x)+"</th>";}).join("")+"</tr>";
    var view=rows.map(function(r,i){return {r:r,i:i};});
    if(k==="sort"&&state.sorted)view.sort(function(a,b){return b.r[3]-a.r[3];});
    if(k==="filter")view=view.filter(function(o){return o.r[3]>=state.threshold;});
    view.forEach(function(o){
      var cells=o.r.slice();
      if(k==="key"&&state.keyAdded)cells=["HS-0"+(o.i+1)].concat(cells);
      if(k==="join"&&state.joined)cells=cells.concat([classOf(o.r[0])||"⚠ không nối được"]);
      var cls=state.deleted[o.i]?"err":(state.clicked===o.i?"fixed":"");
      html+="<tr class='"+cls+"' data-row='"+o.i+"'>"+cells.map(function(c,ci){
        var edit=(k==="type"&&ci>0)||(k==="join"&&ci===0);
        return "<td data-row='"+o.i+"' data-col='"+ci+"'"+(edit?" contenteditable='true'":"")+">"+esc(c)+"</td>";
      }).join("")+"</tr>";
    });
    html+="</table>";
    host.innerHTML=html;
    host.querySelectorAll("td").forEach(function(td){
      td.addEventListener("click",function(){
        var ri=+td.getAttribute("data-row"),ci=+td.getAttribute("data-col");
        if(k==="structure"){ state.clicked=ri; state.col=ci; render(); }
        else if(k==="dup"){ state.deleted[ri]=!state.deleted[ri]; render(); }
        else if(k==="find"){ state.clicked=ri; render(); }
      });
      td.addEventListener("input",function(){
        var ri=+td.getAttribute("data-row"),ci=+td.getAttribute("data-col");
        if(k==="type")rows[ri][ci]=td.textContent.trim();
        if(k==="join"&&ci===0)rows[ri][0]=td.textContent.trim().toUpperCase();
      });
    });
    read.set(0,fmt(view.length)+(k==="filter"?" / "+rows.length:""));
    read.set(1,fmt(hd.length));
    updateExtra();
  }
  function updateExtra(){
    extra.innerHTML="";
    if(k==="key"&&!state.keyAdded){ var b=btn("＋ Thêm cột khóa Mã HS","primary");
      b.addEventListener("click",function(){ done(ctx); state.keyAdded=true; render();
        fb.set("info","Đã thêm khóa: hai bạn Minh nay là HS-01 và HS-02 — không còn nhầm người. Bấm Kiểm chứng."); });
      extra.appendChild(btnRow(b)); }
    if(k==="sort"){ var s=seg(["Chưa sắp xếp","Điểm cao → thấp"],function(i){ state.sorted=i===1; render(); },state.sorted?1:0);
      extra.appendChild(s.el); }
    if(k==="filter"){ var sl=slider("Điểm Tin từ",0,10,state.threshold,1,"điểm");
      sl.input.addEventListener("input",function(){ state.threshold=+sl.input.value; render(); });
      var c=h("div","dv-controls"); c.appendChild(sl.wrap); extra.appendChild(c); }
    if(k==="blank"){ var s2=seg(["Coi ô trống là 0","Bỏ qua ô trống khi tính"],function(i){ state.method=i; },state.method<0?0:state.method);
      if(state.method<0)state.method=-1;
      extra.appendChild(h("p",null,"<b>Tính điểm trung bình của lớp theo cách nào?</b>"));
      extra.appendChild(s2.el); }
    if(k==="join"&&!state.joined){ var b2=btn("🔗 Nối với bảng lớp theo Mã HS","primary");
      b2.addEventListener("click",function(){ done(ctx); state.joined=true; render();
        var miss=rows.filter(function(r){return !classOf(r[0]);}).length;
        fb.set(miss?"warn":"info",miss?"Còn <b>"+miss+" bạn không nối được</b> vì thiếu/sai mã HS. Sửa ô mã (Dũng là HS-04) rồi nối lại.":
          "Nối đủ! Bấm Kiểm chứng."); });
      extra.appendChild(btnRow(b2)); }
    if(k==="join"&&state.joined){ var b3=btn("🔗 Nối lại sau khi sửa mã");
      b3.addEventListener("click",function(){ render(); }); extra.appendChild(btnRow(b3)); }
    if(k==="pivot"){
      var counts=[0,0,0,0,0,0];
      STUDENTS.forEach(function(r){ var li=r[2]==="4/1"?0:1,mi=r[3]>=9?0:r[3]>=7?1:2; counts[li*3+mi]++; });
      state.truth=counts;
      var html="<table class='dv-table'><tr><th>Lớp \\ Mức</th><th>Giỏi (9–10)</th><th>Khá (7–8)</th><th>Đạt (≤6)</th></tr>";
      ["4/1","4/2"].forEach(function(lb,li){ html+="<tr><th>"+lb+"</th>";
        for(var mi=0;mi<3;mi++){ var idx=li*3+mi;
          html+="<td><button type='button' class='dv-chip' data-pv='"+idx+"' data-d='-1'>−</button> <b>"+
            state.pivot[idx]+"</b> <button type='button' class='dv-chip' data-pv='"+idx+"' data-d='1'>＋</button></td>"; }
        html+="</tr>"; });
      extra.innerHTML="<p><b>Đếm từ bảng 12 bạn phía trên rồi điền bảng chéo bằng nút −/＋:</b></p>"+html+"</table>";
      extra.querySelectorAll("[data-pv]").forEach(function(b){
        b.addEventListener("click",function(){ var idx=+b.getAttribute("data-pv");
          state.pivot[idx]=clamp(state.pivot[idx]+(+b.getAttribute("data-d")),0,12); render(); }); });
    }
  }
  checkB.addEventListener("click",function(){ done(ctx);
    var ok=false,msg="";
    if(k==="structure"){ ok=state.clicked===0&&state.col===3;
      msg=ok?"<b>Đúng ô!</b> Hàng của An giao cột Điểm Tin = 9. Mỗi ô được xác định duy nhất bởi hàng + cột.":
        "Chưa đúng ô. Tìm hàng có tên <b>An</b>, đi ngang tới cột <b>Điểm Tin</b> rồi bấm ô giao nhau."; }
    else if(k==="key"){ ok=state.keyAdded;
      msg=ok?"<b>Đạt!</b> Khóa Mã HS duy nhất cho từng hàng: hai bạn Minh phân biệt được, nối bảng/tìm kiếm không nhầm.":
        "Bảng còn hai bạn cùng tên Minh mà không có khóa — máy không biết ai là ai. Hãy thêm cột khóa."; }
    else if(k==="type"){
      var bad=rows.filter(function(r){ return !/^\d+(\.\d+)?$/.test(r[1])||!/^\d{2}\/\d{2}\/\d{4}$/.test(r[2]); });
      ok=bad.length===0;
      msg=ok?"<b>Đạt!</b> Mọi điểm là số, mọi ngày đúng khuôn dd/mm/yyyy — giờ tính trung bình và sắp xếp theo ngày đều chạy.":
        "Còn <b>"+bad.length+" hàng sai kiểu</b>. Điểm phải là số (9 chứ không phải 'chín'/'8 điểm'), ngày phải dd/mm/yyyy (03/12/2026). Bấm vào ô để sửa."; }
    else if(k==="blank"){
      var present=rows.filter(function(r){return r[1]!=="";}).map(function(r){return r[1];});
      var avgSkip=mean(present),avgZero=sum(present)/rows.length;
      ok=state.method===1;
      read.set(2,fmt(ok?avgSkip:avgZero,2));
      msg=ok?"<b>Đạt!</b> Bỏ qua 2 ô trống: trung bình = "+fmt(avgSkip,2)+" trên "+present.length+
          " bạn có điểm. Coi trống là 0 sẽ ra "+fmt(avgZero,2)+" — oan cho cả lớp.":
        "Coi ô trống là 0 cho trung bình "+fmt(avgZero,2)+", nhưng ô trống nghĩa là <b>chưa có dữ liệu</b>, không phải 0 điểm. Chọn cách bỏ qua ô trống."; }
    else if(k==="dup"){
      var truthDel={2:true,4:true};
      ok=Object.keys(truthDel).every(function(i){return state.deleted[i];})&&
         Object.keys(state.deleted).every(function(i){return !state.deleted[i]||truthDel[i];});
      msg=ok?"<b>Đạt!</b> Xóa đúng 2 dòng trùng, còn 4 lượt mượn thật. Tổng số không còn phình giả.":
        "Chưa đúng tập dòng trùng. Dòng trùng là <b>cùng bạn + cùng sách + cùng ngày</b> xuất hiện lần hai. Bấm dòng để đánh dấu xóa."; }
    else if(k==="sort"){ ok=state.sorted;
      msg=ok?"<b>Đạt!</b> Bảng giảm dần theo điểm: Hà 10 dẫn đầu, Phúc 5 cuối bảng. Sắp xếp không làm mất hàng nào.":
        "Bảng chưa sắp xếp. Bật 'Điểm cao → thấp' để xếp lại."; }
    else if(k==="filter"){
      var n=rows.filter(function(r){return r[3]>=state.threshold;}).length;
      ok=state.threshold===8; read.set(2,fmt(n)+" bạn");
      msg=ok?"<b>Đạt!</b> Lọc điểm ≥8 còn đúng <b>"+n+" bạn</b> để khen thưởng, các bạn khác chỉ bị ẩn tạm, không bị xóa.":
        "Điều kiện của nút là điểm từ <b>8</b> trở lên; ngưỡng đang là "+state.threshold+" ("+n+" bạn). Kéo ngưỡng về 8."; }
    else if(k==="find"){ ok=state.clicked!=null&&rows[state.clicked]&&rows[state.clicked][0]==="HS-07";
      msg=ok?"<b>Đạt!</b> HS-07 là bạn Linh, lớp 4/1, điểm 9. Tìm theo khóa mã nhanh và không nhầm tên.":
        "Chưa đúng hàng. Dò cột Mã HS tìm <b>HS-07</b> rồi bấm vào hàng đó."; }
    else if(k==="join"){
      var miss2=rows.filter(function(r){return !classOf(r[0]);}).length;
      ok=state.joined&&miss2===0; read.set(2,(rows.length-miss2)+"/"+rows.length+" nối được");
      msg=ok?"<b>Đạt!</b> Nối đủ 6/6 bạn với đúng lớp nhờ khóa Mã HS khớp nhau ở hai bảng.":
        "Chưa nối đủ: còn "+miss2+" bạn thiếu/sai mã. Điền mã đúng (Dũng là HS-04) rồi bấm nối lại."; }
    else if(k==="pivot"){
      ok=state.truth&&state.pivot.every(function(v,i){return v===state.truth[i];});
      msg=ok?"<b>Đạt!</b> Bảng chéo khớp dữ liệu: tổng 6 ô = 12 bạn. Nhìn một bảng nhỏ thấy cả lớp theo lớp × mức.":
        "Chưa khớp. Đếm lại từng bạn: lớp của bạn (hàng) × mức điểm Giỏi 9–10 / Khá 7–8 / Đạt ≤6 (cột). Tổng 6 ô phải bằng 12."; }
    read.set(3,ok?"ĐẠT":"CHƯA ĐẠT");
    fb.set(ok?"good":"warn",msg);
  });
  resetB.addEventListener("click",function(){ init(); render(); read.set(2,"—"); read.set(3,"—");
    fb.set("info","Đã đặt lại bảng gốc của nút."); });
  var intro={structure:"<b>Bấm vào ô</b> giao của hàng bạn An và cột Điểm Tin.",
    key:"Hai bạn cùng tên <b>Minh</b> trong bảng — máy phân biệt thế nào?",
    type:"<b>Bấm vào ô để sửa</b> các ô sai kiểu: điểm phải là số, ngày phải dd/mm/yyyy.",
    blank:"Hai ô điểm đang <b>trống</b> (chưa kiểm tra). Tính trung bình thế nào cho công bằng?",
    dup:"<b>Bấm vào dòng</b> để đánh dấu xóa dòng trùng (bấm lại để bỏ đánh dấu).",
    sort:"Xếp bảng theo điểm Tin từ cao xuống thấp.",
    filter:"Kéo ngưỡng điểm để lọc danh sách khen thưởng.",
    find:"<b>Bấm vào hàng</b> của bạn có mã HS-07.",
    join:"Bảng điểm thiếu cột Lớp. Điền mã còn thiếu rồi nối với bảng lớp theo Mã HS.",
    pivot:"Đếm 12 bạn theo lớp × mức điểm vào bảng chéo bên dưới."}[k]||"Thao tác trên bảng rồi kiểm chứng.";
  el.appendChild(h("p",null,intro));
  el.appendChild(host); el.appendChild(extra); el.appendChild(read.el);
  el.appendChild(btnRow(checkB,resetB)); el.appendChild(fb.el);
  init(); render();
};

/* ---------- 3 · clean: săn lỗi từng dòng, sửa đúng nghĩa, điểm chất lượng ---------- */
M.clean=function(el,ctx){
  var k=kind(ctx,"dup"),fb=feedback();
  var read=stats([["—","Dòng lỗi còn lại"],["—","Đã sửa"],["—","Điểm chất lượng"],["—","Trung bình điểm"]]);
  var host=h("div"),logEl=h("div");
  var checkB=btn("✓ Kiểm chứng","primary"),resetB=btn("↺ Đặt lại");
  /* mỗi dòng: cells hiển thị, err mô tả lỗi (null = sạch), fix cells sau sửa, score điểm Tin (cho trung bình) */
  var SETS={
    dup:[["An","Truyện A","03/12","trùng dòng 1"],["Bình","Truyện B","03/12",null],
      ["An","Truyện A","03/12","trùng"],["Chi","Truyện C","04/12",null],["Bình","Truyện B","03/12","trùng"]],
    missing:[["An","9",null],["Bình","", "thiếu"],["Chi","8",null],["Dũng","","thiếu"],["Hà","10",null]],
    outlier:[["An","138 cm",null],["Bình","142 cm",null],["Chi","15 cm","ngoại lai"],["Dũng","140 cm",null],["Hà","250 cm","ngoại lai"]],
    unit:[["An","32 kg",null],["Bình","30500 g","khác đơn vị"],["Chi","35 kg",null],["Dũng","28000 g","khác đơn vị"],["Hà","33 kg",null]],
    label:[["An","Tin học",null],["Bình","tin học","nhãn lệch"],["Chi","TIN HỌC","nhãn lệch"],["Dũng","Toán",null],["Hà","Tin","nhãn lệch"]],
    date:[["An","03/12/2026",null],["Bình","2026-12-03","sai khuôn"],["Chi","3-12-2026","sai khuôn"],["Dũng","04/12/2026",null],["Hà","Dec 5, 2026","sai khuôn"]],
    range:[["An","9",null],["Bình","11","ngoài 0–10"],["Chi","8",null],["Dũng","-2","ngoài 0–10"],["Hà","10",null]],
    log:[["An","9",null],["Bình","chín","sai kiểu"],["Chi","8",null],["Chi","8","trùng"],["Dũng","","thiếu"]],
    score:[["An","9",null],["Bình","11","ngoài khoảng"],["Chi","","thiếu"],["Chi","8","trùng"],["Dũng","bảy","sai kiểu"],["Hà","10",null]],
    beforeafter:[["An","9",null],["Bình","8",null],["Chi","80","gõ thừa số 0"],["Dũng","7",null],["Hà","9",null],["Khánh","-5","số âm lỗi"]]
  };
  var FIX={
    dup:["(xóa dòng trùng)"],missing:["(đánh dấu: chưa có điểm)"],outlier:["(kiểm tra lại: loại khỏi tính toán)"],
    unit:null,label:["Tin học"],date:null,range:["(loại: ngoài khoảng hợp lí)"],
    log:null,score:null,beforeafter:["8"]
  };
  var rows,log=[];
  function init(){
    rows=(SETS[k]||SETS.dup).map(function(r){ return {cells:r.slice(0,-1),err:r[r.length-1],fixed:false,tempted:false}; });
    if(k==="dup")rows[0].err=null;
    log=[];
  }
  function fixedCells(r){
    if(k==="unit"){ var v=parseFloat(r.cells[1]); return [r.cells[0],fmt(v/1000,1)+" kg"]; }
    if(k==="date"){ return [r.cells[0],r.cells[1].indexOf("Dec")===0?"05/12/2026":"03/12/2026"]; }
    if(k==="label")return [r.cells[0],"Tin học"];
    if(k==="log"||k==="score"){
      if(r.err==="sai kiểu")return [r.cells[0],r.cells[1]==="chín"?"9":"7"];
      if(r.err==="trùng")return ["(xóa dòng trùng)"];
      if(r.err==="thiếu")return [r.cells[0],"(đánh dấu thiếu)"];
      if(r.err==="ngoài khoảng")return [r.cells[0],"(loại: ngoài 0–10)"];
    }
    if(k==="beforeafter")return [r.cells[0],r.cells[1]==="80"?"8":"(loại: số âm lỗi)"];
    return [r.cells[0]].concat(FIX[k]||["(đã sửa)"]);
  }
  function scoreOf(list){
    var vals=[];
    list.forEach(function(r){ var c=r.fixed?fixedCells(r):r.cells;
      var v=parseFloat(c[1]); if(isFinite(v)&&String(c[1]).match(/^-?\d/))vals.push(v); });
    return vals.length?mean(vals):NaN;
  }
  function render(){
    var hd={dup:["Bạn mượn","Sách","Ngày"],missing:["Họ tên","Điểm Tin"],outlier:["Họ tên","Chiều cao"],
      unit:["Họ tên","Cân nặng"],label:["Họ tên","Môn yêu thích"],date:["Họ tên","Ngày nộp bài"],
      range:["Họ tên","Điểm Tin"],log:["Họ tên","Điểm Tin"],score:["Họ tên","Điểm Tin"],
      beforeafter:["Họ tên","Điểm Tin"]}[k]||["Họ tên","Giá trị"];
    var html="<table class='dv-table'><tr>"+hd.map(function(x){return "<th>"+esc(x)+"</th>";}).join("")+
      "<th>Trạng thái</th><th></th></tr>";
    rows.forEach(function(r,i){
      var cells=r.fixed?fixedCells(r):r.cells;
      var cls=r.err?(r.fixed?"fixed":"err"):"";
      html+="<tr class='"+cls+"'>"+cells.map(function(c){return "<td>"+esc(c)+"</td>";}).join("")+
        (cells.length<hd.length?"<td colspan='"+(hd.length-cells.length)+"'></td>":"")+
        "<td>"+(r.err?(r.fixed?"✓ đã sửa":"⚠ "+esc(r.err)):"sạch")+"</td>"+
        "<td>"+(r.err&&!r.fixed?"<button type='button' class='dv-chip' data-fix='"+i+"'>Sửa đúng cách</button>"+
          (k==="missing"?" <button type='button' class='dv-chip danger' data-tempt='"+i+"'>Điền bừa 5</button>":""):"")+"</td></tr>";
    });
    host.innerHTML=html+"</table>";
    host.querySelectorAll("[data-fix]").forEach(function(b){
      b.addEventListener("click",function(){ done(ctx);
        var r=rows[+b.getAttribute("data-fix")]; r.fixed=true;
        log.push("Sửa dòng "+r.cells[0]+": "+r.err+" → "+fixedCells(r).join(" · "));
        render(); }); });
    host.querySelectorAll("[data-tempt]").forEach(function(b){
      b.addEventListener("click",function(){ done(ctx);
        fb.set("bad","<b>Không bịa số!</b> Điền bừa 5 cho bạn chưa kiểm tra là làm giả dữ liệu. Cách đúng: đánh dấu thiếu và hỏi lại/ghi chú."); }); });
    var errLeft=rows.filter(function(r){return r.err&&!r.fixed;}).length;
    var errAll=rows.filter(function(r){return r.err;}).length;
    read.set(0,fmt(errLeft)); read.set(1,(errAll-errLeft)+"/"+errAll);
    read.set(2,fmt(100-errLeft*12)+"/100");
    var avg=scoreOf(rows);
    read.set(3,isFinite(avg)?fmt(avg,2):"—");
    logEl.innerHTML=(k==="log"||log.length)?"<p><b>Nhật ký sửa dữ liệu:</b></p>"+
      (log.length?"<ul>"+log.map(function(x){return "<li>"+esc(x)+"</li>";}).join("")+"</ul>":
       "<p>Chưa sửa dòng nào — mỗi lần sửa sẽ được ghi vào đây.</p>"):"";
  }
  checkB.addEventListener("click",function(){ done(ctx);
    var errLeft=rows.filter(function(r){return r.err&&!r.fixed;}).length;
    if(errLeft>0){ fb.set("warn","Còn <b>"+errLeft+" dòng lỗi</b> chưa sửa (hàng đỏ). Sửa từng dòng đúng cách của loại lỗi đó."); return; }
    var avg=scoreOf(rows),extra="";
    if(k==="beforeafter")extra=" Trung bình sau làm sạch = <b>"+fmt(avg,2)+"</b>, gần số thật; trước khi sửa số 80 và −5 kéo trung bình lệch hẳn.";
    if(k==="score")extra=" Điểm chất lượng đạt <b>100/100</b> (≥95 yêu cầu).";
    if(k==="log")extra=" Nhật ký ghi đủ "+log.length+" lần sửa: ai đọc lại cũng biết đã sửa gì, vì sao.";
    if(k==="unit")extra=" Mọi cân nặng nay cùng đơn vị kg: 30.500 g = 30,5 kg, 28.000 g = 28 kg.";
    fb.set("good","<b>Dữ liệu sạch!</b> Hết dòng lỗi, điểm chất lượng 100/100."+extra);
  });
  resetB.addEventListener("click",function(){ init(); render();
    fb.set("info","Đã khôi phục bảng bẩn gốc để làm sạch lại."); });
  el.appendChild(h("p",null,"<b>Hàng đỏ là dòng lỗi.</b> Bấm 'Sửa đúng cách' cho từng dòng — mỗi loại lỗi có cách sửa riêng, không sửa bừa."));
  el.appendChild(host); el.appendChild(logEl); el.appendChild(read.el);
  el.appendChild(btnRow(checkB,resetB)); el.appendChild(fb.el);
  init(); render();
};

/* ---------- 12 · gauge: chấm chất lượng dữ liệu theo 4 tiêu chí có trọng số ---------- */
M.gauge=function(el,ctx){
  var fb=feedback(),st=stage(760,330,"Đồng hồ chất lượng dữ liệu");
  var crit=[["Đủ dữ liệu (không thiếu)",70,30],["Chính xác (không sai số)",80,30],
    ["Thống nhất (đơn vị/nhãn)",60,25],["Kịp thời (mới cập nhật)",90,15]];
  var read=stats([["—","Điểm chất lượng"],["—","Xếp loại"],["—","Tiêu chí yếu nhất"]]);
  var ctl=h("div","dv-controls"),sliders=[];
  crit.forEach(function(c,i){ var s=slider(c[0]+" · trọng số "+c[2]+"%",0,100,c[1],5,"%");
    s.input.addEventListener("input",function(){ crit[i][1]=+s.input.value; draw(); });
    sliders.push(s); ctl.appendChild(s.wrap); });
  var checkB=btn("✓ Chấm điểm","primary"),resetB=btn("↺ Đặt lại");
  function score(){ return sum(crit.map(function(c){return c[1]*c[2];}))/100; }
  function draw(){
    var sc=score(),col=sc>=85?"#16a34a":sc>=65?"#d97706":"#dc2626";
    var a=Math.PI*(1-sc/100),cx=380,cy=250,r=170;
    var g="<text x='24' y='38' class='dv-title'>Chấm chất lượng dữ liệu</text>"+
      "<text x='24' y='64' class='dv-label'>Kéo từng tiêu chí — điểm chung là trung bình có trọng số</text>"+
      "<path d='M"+(cx-r)+" "+cy+" A"+r+" "+r+" 0 0 1 "+(cx+r)+" "+cy+"' fill='none' stroke='var(--border,#d8e8de)' stroke-width='34'/>"+
      "<path d='M"+(cx-r)+" "+cy+" A"+r+" "+r+" 0 0 1 "+(cx+Math.cos(a)*r).toFixed(0)+" "+(cy-Math.sin(a)*r).toFixed(0)+
      "' fill='none' stroke='"+col+"' stroke-width='34' stroke-linecap='round'/>"+
      "<text x='"+cx+"' y='"+(cy-36)+"' text-anchor='middle' font-size='58' font-weight='800' fill='"+col+"'>"+fmt(sc)+"</text>"+
      "<text x='"+cx+"' y='"+(cy-6)+"' text-anchor='middle' class='dv-label'>/ 100 điểm</text>"+
      mascotAt(672,318,.34,{mood:sc>=85?"happy":sc>=65?"normal":"warn"});
    st.svg.innerHTML=g;
    read.set(0,fmt(sc)+"/100");
    read.set(1,sc>=85?"Tốt":sc>=65?"Khá — cần sửa":"Yếu — chưa dùng được");
    var weak=crit.slice().sort(function(x,y){return x[1]-y[1];})[0];
    read.set(2,weak[0].split(" (")[0]+" "+weak[1]+"%");
  }
  checkB.addEventListener("click",function(){ done(ctx); var sc=score();
    var weak=crit.slice().sort(function(x,y){return x[1]-y[1];})[0];
    if(sc>=85)fb.set("good","<b>Chất lượng tốt ("+fmt(sc)+"/100)!</b> Dữ liệu đủ tin để vẽ biểu đồ và kết luận. Vẫn nên rà tiêu chí yếu nhất: "+esc(weak[0])+".");
    else if(sc>=65)fb.set("warn","Chất lượng khá ("+fmt(sc)+"/100) nhưng chưa nên kết luận vội. Ưu tiên sửa tiêu chí yếu nhất: <b>"+esc(weak[0])+"</b> ("+weak[1]+"%, trọng số "+weak[2]+"%).");
    else fb.set("bad","<b>Dữ liệu yếu ("+fmt(sc)+"/100)</b> — kết luận từ dữ liệu này sẽ sai. Làm sạch trước: bổ sung thiếu, sửa sai, thống nhất đơn vị/nhãn.");
  });
  resetB.addEventListener("click",function(){ crit.forEach(function(c,i){ c[1]=[70,80,60,90][i]; sliders[i].set(c[1]); });
    draw(); fb.set("info","Đã đặt lại điểm tiêu chí gốc."); });
  el.appendChild(h("p",null,"<b>Kéo 4 tiêu chí chất lượng</b> của bảng dữ liệu lớp; đồng hồ tính điểm có trọng số thật."));
  el.appendChild(st.wrap); el.appendChild(ctl); el.appendChild(read.el);
  el.appendChild(btnRow(checkB,resetB)); el.appendChild(fb.el);
  draw();
};

/* ---------- 4 · stats: kéo số trên trục, thống kê tính thật ---------- */
M.stats=function(el,ctx){
  var P=pp(ctx),k=kind(ctx,"mean"),fb=feedback(),st=stage(760,380,"Sa bàn thống kê");
  var values=(P.values||[5,6,9,4,8]).slice(),unit=P.unit||"điểm";
  var read=stats([["—","Đếm (n)"],["—","Tổng"],["—","Trung bình"],["—","Trung vị"],["—","Mốt"],["—","Khoảng biến thiên"]]);
  var pick=-1,mood="normal";
  var ctl=h("div","dv-controls"),sliders=[];
  var maxV=k==="median"?12:Math.max(15,Math.max.apply(null,values)+5);
  values.forEach(function(v,i){ var s=slider("Số "+(i+1),0,maxV,v,1,unit);
    s.input.addEventListener("input",function(){ values[i]=+s.input.value; draw(); });
    sliders.push(s); ctl.appendChild(s.wrap); });
  var extra=h("div");
  if(k==="median"){ var b=btn("＋ Thêm một bạn điểm 100 (ngoại lai)");
    b.addEventListener("click",function(){ done(ctx);
      if(values.indexOf(100)<0){ values.push(100); draw();
        fb.set("info","Đã thêm điểm 100. Nhìn xem: trung bình nhảy vọt, còn <b>trung vị</b> thì sao?"); } });
    extra.appendChild(btnRow(b)); }
  if(k==="percent"||k==="ratio"||k==="represent"){
    var opts=k==="percent"?["40%","60%","18%"]:k==="ratio"?["Lớp A cao hơn","Lớp B cao hơn","Hai lớp bằng nhau"]:
      ["Trung bình 7,8","Trung vị 8,5","Số lớn nhất 9"];
    var q=k==="percent"?"18 trong 30 bạn thích Tin học chiếm bao nhiêu phần trăm lớp?":
      k==="ratio"?"Lớp A: 10/30 bạn đeo kính. Lớp B: 12/24 bạn. Lớp nào tỉ lệ đeo kính cao hơn?":
      "Dãy điểm có một bạn 2 điểm. Số nào đại diện tốt nhất cho cả nhóm?";
    var ps=seg(opts,function(i){ pick=i; },-1);
    extra.appendChild(h("p",null,"<b>"+esc(q)+"</b>")); extra.appendChild(ps.el);
  }
  var checkB=btn("✓ Kiểm chứng","primary"),resetB=btn("↺ Đặt lại");
  function draw(){
    var base=310,left=80,right=620,top=96;
    var mx=Math.max.apply(null,values.concat([10]));
    var g="<text x='24' y='38' class='dv-title'>"+esc((ctx.node&&ctx.node.title)||"Thống kê")+"</text>"+
      "<text x='24' y='64' class='dv-label'>Kéo từng số — mọi thống kê tính lại ngay ("+esc(unit)+")</text>";
    var slot=(right-left)/values.length;
    values.forEach(function(v,i){ var x=left+slot*i+slot*0.16,bw=slot*0.68;
      var bh=v/mx*(base-top);
      g+="<rect x='"+x+"' y='"+(base-bh)+"' width='"+bw+"' height='"+bh+"' rx='9' fill='"+PALETTE[i%8]+"'/>"+
         "<text x='"+(x+bw/2)+"' y='"+(base-bh-10)+"' text-anchor='middle' class='dv-big'>"+v+"</text>"; });
    var avg=mean(values),med=median(values);
    var yAvg=base-avg/mx*(base-top),yMed=base-med/mx*(base-top);
    g+="<line x1='"+left+"' y1='"+yAvg+"' x2='"+right+"' y2='"+yAvg+"' stroke='#dc2626' stroke-width='4' stroke-dasharray='10 6'/>"+
       "<text x='"+(right+8)+"' y='"+(yAvg+5)+"' class='dv-big' fill='#dc2626'>TB "+fmt(avg,1)+"</text>"+
       "<line x1='"+left+"' y1='"+yMed+"' x2='"+right+"' y2='"+yMed+"' stroke='#7c3aed' stroke-width='4' stroke-dasharray='2 7'/>"+
       "<text x='"+(right+8)+"' y='"+(yMed+22)+"' class='dv-big' fill='#7c3aed'>TV "+fmt(med,1)+"</text>"+
       "<line x1='"+left+"' y1='"+base+"' x2='"+right+"' y2='"+base+"' class='dv-axis'/>"+
       mascotAt(700,352,.30,{mood:mood,eyeDx:-3});
    if(k==="percent"){ var pct=values[0]/values[1]*100;
      g+="<rect x='"+left+"' y='330' width='"+(right-left)+"' height='26' rx='13' fill='var(--surface2,#e8f4ee)' stroke='var(--border,#cfe3d8)'/>"+
         "<rect x='"+left+"' y='330' width='"+((right-left)*pct/100)+"' height='26' rx='13' fill='#0e9f6e'/>"+
         "<text x='"+(left+(right-left)/2)+"' y='349' text-anchor='middle' class='dv-big' fill='#fff'>"+fmt(pct)+"% của lớp</text>"; }
    st.svg.innerHTML=g;
    var mo=modeOf(values);
    read.set(0,fmt(values.length)); read.set(1,fmt(sum(values)));
    read.set(2,fmt(avg,2)); read.set(3,fmt(med,1));
    read.set(4,fmt(mo.v)+" (×"+mo.c+")");
    read.set(5,fmt(Math.max.apply(null,values)-Math.min.apply(null,values)));
  }
  checkB.addEventListener("click",function(){ done(ctx);
    var avg=mean(values),med=median(values),mo=modeOf(values),ok=false,msg="";
    if(k==="mean"){ ok=Math.abs(avg-(P.target||7))<0.05;
      msg=ok?"<b>Đạt!</b> Tổng "+fmt(sum(values))+" ÷ "+values.length+" = trung bình đúng "+fmt(avg,1)+". Đường đỏ san đều mọi cột.":
        "Trung bình đang là <b>"+fmt(avg,2)+"</b>, mục tiêu "+fmt(P.target||7,1)+". Cần tổng = "+fmt((P.target||7)*values.length)+
        " (hiện "+fmt(sum(values))+") — kéo số lên/xuống cho khớp."; }
    else if(k==="median"){ var has=values.indexOf(100)>=0; ok=has&&med===8;
      msg=!has?"Hãy bấm thêm bạn điểm 100 rồi quan sát trung vị.":
        ok?"<b>Đạt!</b> Thêm điểm 100: trung bình nhảy lên "+fmt(avg,1)+" nhưng trung vị vẫn <b>8</b> — số ở giữa không bị ngoại lai kéo đi.":
        "Trung vị đang "+fmt(med,1)+". Đặt lại rồi chỉ thêm điểm 100, đừng kéo các số gốc."; }
    else if(k==="mode"){ ok=mo.v===34&&mo.c>=4;
      msg=ok?"<b>Đạt!</b> Mốt là cỡ <b>34</b> (xuất hiện "+mo.c+" lần) — đặt đồng phục nên lấy nhiều cỡ 34 nhất.":
        "Mốt hiện tại là "+mo.v+" (×"+mo.c+"). Dữ liệu gốc: cỡ nào lặp lại nhiều nhất? Đặt lại để đếm."; }
    else if(k==="range"){ var rg=Math.max.apply(null,values)-Math.min.apply(null,values);
      ok=true; msg="<b>Đạt!</b> Khoảng biến thiên = max "+Math.max.apply(null,values)+" − min "+
        Math.min.apply(null,values)+" = <b>"+rg+" "+unit+"</b>. Kéo số xa nhất ra xa nữa, khoảng càng rộng."; }
    else if(k==="count"){ ok=true;
      msg="<b>Đạt!</b> Đếm được n = "+values.length+" số, tổng = "+fmt(sum(values))+" "+unit+
        ". Mọi thống kê khác đều bắt đầu từ đếm và tổng."; }
    else if(k==="percent"){ ok=pick===1;
      msg=ok?"<b>Đạt!</b> 18 ÷ 30 = 0,6 = <b>60%</b> của lớp thích Tin học.":
        "Chưa đúng: phần trăm = 18 ÷ 30 × 100. Tính lại rồi chọn."; }
    else if(k==="ratio"){ ok=pick===1;
      msg=ok?"<b>Đạt!</b> Lớp A: 10/30 ≈ 33%. Lớp B: 12/24 = 50%. Số bạn đeo kính gần nhau nhưng <b>tỉ lệ</b> lớp B cao hơn hẳn.":
        "Đừng so số bạn thô (10 so với 12) — phải so tỉ lệ: 10/30 và 12/24, lớp nào lớn hơn?"; }
    else if(k==="represent"){ ok=pick===1;
      msg=ok?"<b>Đạt!</b> Một bạn 2 điểm kéo trung bình xuống 7,8; trung vị <b>8,5</b> phản ánh đúng đa số nhóm điểm 8–9.":
        "Nhìn dãy số: năm bạn 8–9, một bạn 2. Số đại diện phải gần đa số — trung bình bị bạn 2 kéo lệch."; }
    else { ok=true; msg="<b>Đạt!</b> Thống kê khớp dữ liệu trên hình."; }
    mood=ok?"happy":"warn"; draw(); if(ok)st.svg.innerHTML+=confetti(360,130);
    fb.set(ok?"good":"warn",msg);
  });
  resetB.addEventListener("click",function(){ values=(P.values||values).slice(); pick=-1; mood="normal";
    sliders.forEach(function(s,i){ if(values[i]!=null)s.set(values[i]); });
    draw(); fb.set("info","Đã đặt lại dãy số gốc."); });
  el.appendChild(h("p",null,"<b>Kéo các thanh số</b> và nhìn đường trung bình (đỏ) / trung vị (tím) di chuyển theo số thật."));
  el.appendChild(st.wrap); el.appendChild(ctl); el.appendChild(extra);
  el.appendChild(read.el); el.appendChild(btnRow(checkB,resetB)); el.appendChild(fb.el);
  draw();
};

/* ---------- 5 · compare: so sánh hai nhóm / kể chuyện bằng số ---------- */
M.compare=function(el,ctx){
  var P=pp(ctx),k=kind(ctx,"groups"),fb=feedback(),st=stage(760,380,"So sánh dữ liệu");
  var labels=P.labels||["Nhóm A","Nhóm B"],unit=P.unit||"điểm";
  var A=(P.a||[7,8,9,6,8]).slice(),B=(P.b||[6,7,7,8,6]).slice();
  var read=stats([["—","Trung bình "+labels[0]],["—","Trung bình "+(labels[1]||"")],["—","Chênh lệch"]]);
  var pick=-1,mood="normal";
  var opts=k==="story"?["Sách mượn tăng đều mỗi tuần, tuần 4 cao nhất",
      "Sách mượn giảm dần qua các tuần","Tuần 2 là tuần mượn nhiều nhất"]:
    [labels[0]+" cao hơn",labels[1]+" cao hơn","Hai nhóm bằng nhau"];
  var ps=seg(opts,function(i){ pick=i; },-1);
  var checkB=btn("✓ Kiểm chứng","primary"),resetB=btn("↺ Đặt lại");
  function draw(){
    var base=310,left=90,right=610,top=100,g="";
    g+="<text x='24' y='38' class='dv-title'>"+esc((ctx.node&&ctx.node.title)||"So sánh")+"</text>"+
       "<text x='24' y='64' class='dv-label'>Đơn vị: "+esc(unit)+" · chấm = từng số liệu, cột mờ = trung bình</text>";
    if(k==="story"){
      var mx=Math.max.apply(null,A)*1.15,slot=(right-left)/A.length;
      A.forEach(function(v,i){ var x=left+slot*i+slot*0.18,bw=slot*0.64,bh=v/mx*(base-top);
        g+="<rect x='"+x+"' y='"+(base-bh)+"' width='"+bw+"' height='"+bh+"' rx='9' fill='"+PALETTE[i%8]+"'/>"+
           "<text x='"+(x+bw/2)+"' y='"+(base-bh-10)+"' text-anchor='middle' class='dv-big'>"+v+"</text>"+
           "<text x='"+(x+bw/2)+"' y='"+(base+28)+"' text-anchor='middle' class='dv-label'>"+esc(labels[i])+"</text>"; });
      read.set(0,fmt(mean(A),1)+" "+unit); read.set(1,fmt(Math.max.apply(null,A))+" "+unit);
      read.set(2,"+"+fmt(A[A.length-1]-A[0])+" "+unit);
    }else{
      var groups=[A,B],mx2=10;
      groups.forEach(function(gr,gi){ var cx=left+140+gi*280,avg=mean(gr);
        var bh=avg/mx2*(base-top);
        g+="<rect x='"+(cx-70)+"' y='"+(base-bh)+"' width='140' height='"+bh+"' rx='12' fill='"+PALETTE[gi]+"' opacity='.35'/>"+
           "<line x1='"+(cx-84)+"' y1='"+(base-bh)+"' x2='"+(cx+84)+"' y2='"+(base-bh)+"' stroke='"+PALETTE[gi]+"' stroke-width='6'/>"+
           "<text x='"+cx+"' y='"+(base-bh-14)+"' text-anchor='middle' class='dv-big'>TB "+fmt(avg,1)+"</text>"+
           "<text x='"+cx+"' y='"+(base+30)+"' text-anchor='middle' class='dv-big'>"+esc(labels[gi])+"</text>";
        gr.forEach(function(v,i){ var x=cx-56+i*28,y=base-v/mx2*(base-top);
          g+="<circle cx='"+x+"' cy='"+y+"' r='11' fill='"+PALETTE[gi]+"' stroke='#fff' stroke-width='3'/>"; });
      });
      read.set(0,fmt(mean(A),2)); read.set(1,fmt(mean(B),2));
      read.set(2,fmt(Math.abs(mean(A)-mean(B)),2)+" "+unit);
    }
    g+="<line x1='"+left+"' y1='"+base+"' x2='"+right+"' y2='"+base+"' class='dv-axis'/>"+
       mascotAt(692,352,.30,{mood:mood,eyeDx:-3});
    st.svg.innerHTML=g;
  }
  checkB.addEventListener("click",function(){ done(ctx);
    if(pick<0){ fb.set("warn","Hãy chọn một kết luận trước khi kiểm chứng."); return; }
    var correct=k==="story"?0:(mean(A)>mean(B)?0:mean(B)>mean(A)?1:2);
    var ok=pick===correct; mood=ok?"happy":"warn"; draw();
    if(ok)st.svg.innerHTML+=confetti(360,130);
    fb.set(ok?"good":"warn",ok?(k==="story"?
      "<b>Đạt!</b> 20 → 26 → 24 → 32: nhìn chung tăng, tuần 4 cao nhất (có tuần 3 hơi giảm — kể đúng cả chi tiết đó mới là trung thực).":
      "<b>Đạt!</b> "+labels[0]+" trung bình "+fmt(mean(A),1)+", "+labels[1]+" "+fmt(mean(B),1)+
      " — chênh "+fmt(Math.abs(mean(A)-mean(B)),1)+" "+unit+". Kết luận kèm con số mới là bằng chứng."):
      "Kết luận chưa khớp số liệu. So hai trung bình trên hình rồi chọn lại.");
  });
  resetB.addEventListener("click",function(){ pick=-1; ps.set(-1); mood="normal"; draw();
    fb.set("info","Đã đặt lại lựa chọn."); });
  el.appendChild(h("p",null,"<b>Đọc số liệu hai nhóm</b> rồi chọn kết luận đúng bằng chứng — không nói quá dữ liệu."));
  el.appendChild(st.wrap);
  el.appendChild(h("p",null,"<b>Kết luận nào đúng?</b>")); el.appendChild(ps.el);
  el.appendChild(read.el); el.appendChild(btnRow(checkB,resetB)); el.appendChild(fb.el);
  draw();
};

/* ---------- 6 · chance: đồng xu, xúc xắc, mô phỏng, cây xác suất, trò chơi công bằng ---------- */
M.chance=function(el,ctx){
  var P=pp(ctx),k=kind(ctx,"coin"),fb=feedback(),st=stage(760,400,"Sa bàn xác suất");
  var read=stats([["—","Số lần thử"],["—","Kết quả chính"],["—","Tỉ lệ thực tế"],["—","Xác suất thật"]]);
  var counts={},trials=0,mood="normal",pick=-1,lastFace=null;
  var fairP=50,rainP=70;
  var extra=h("div"),ctl=h("div","dv-controls");
  var runBtns=[];
  function addRun(label,n){ var b=btn(label,n>=100?"primary":"");
    b.addEventListener("click",function(){ run(n); }); runBtns.push(b); return b; }
  if(k==="coin"||k==="sim"||k==="law"||k==="independent"){
    extra.appendChild(btnRow(addRun("🪙 Tung 1 lần",1),addRun("Tung 10 lần",10),
      addRun("Tung 100 lần",100),addRun("Tung 1.000 lần",1000)));
  }else if(k==="dice"){
    extra.appendChild(btnRow(addRun("🎲 Gieo 1 lần",1),addRun("Gieo 10 lần",10),addRun("Gieo 60 lần",60),addRun("Gieo 600 lần",600)));
  }
  if(k==="fair"){ var sf=slider("Xác suất bạn A thắng mỗi ván",10,90,70,5,"%");
    sf.input.addEventListener("input",function(){ fairP=+sf.input.value; draw(); });
    ctl.appendChild(sf.wrap); }
  if(k==="risk"){ var sr=slider("Xác suất trời mưa chiều nay",0,100,70,5,"%");
    sr.input.addEventListener("input",function(){ rainP=+sr.input.value; draw(); });
    ctl.appendChild(sr.wrap); }
  var opts=null,q="";
  if(k==="prob"){ q="Bốc 1 bi từ túi "+(P.red||3)+" đỏ + "+(P.blue||2)+" xanh, xác suất bi đỏ?";
    opts=["2/5 = 40%","3/5 = 60%","1/2 = 50%"]; }
  if(k==="tree"){ q="Tung xu được ngửa VÀ gieo xúc xắc được mặt 6, xác suất?";
    opts=["1/2 + 1/6","1/12","1/8"]; }
  if(k==="independent"){ q="Vừa tung được 5 lần ngửa liên tiếp. Lần tung sau xác suất ngửa?";
    opts=["Thấp hơn 50% vì 'đến lượt sấp'","Vẫn đúng 50%","Cao hơn 50% vì đang 'nóng tay'"]; }
  if(k==="conditional"){ q="Túi có 4 đỏ, 2 xanh, 2 vàng. Biết bi bốc ra KHÔNG phải xanh, xác suất nó là đỏ?";
    opts=["4/8 = 50%","4/6 ≈ 67%","2/8 = 25%"]; }
  if(k==="risk"){ q="Với xác suất mưa đang kéo, quyết định hợp lí nhất?";
    opts=["Mang áo mưa","Không cần mang","Chắc chắn mưa nên nghỉ học"]; }
  var ps=null;
  if(opts){ ps=seg(opts,function(i){ pick=i; },-1);
    extra.appendChild(h("p",null,"<b>"+esc(q)+"</b>")); extra.appendChild(ps.el); }
  var checkB=btn("✓ Kiểm chứng","primary"),resetB=btn("↺ Đặt lại");
  function outcome(){
    if(k==="dice")return 1+Math.floor(Math.random()*6);
    return Math.random()<0.5?"ngửa":"sấp";
  }
  function run(n){ done(ctx);
    var stepN=Math.min(n,60),doneN=0;
    animate(ctx,reduced(ctx)?0:Math.min(900,120+n),function(p){
      var target=Math.floor(p*n);
      while(doneN<target){ var o=outcome(); counts[o]=(counts[o]||0)+1; trials++; lastFace=o; doneN++; }
      draw();
    },function(){ draw(); });
  }
  function draw(){
    var g="<text x='24' y='38' class='dv-title'>"+esc((ctx.node&&ctx.node.title)||"Xác suất")+"</text>";
    var base=330,left=90,right=610,top=110;
    if(k==="dice"){
      g+="<text x='24' y='64' class='dv-label'>Mỗi mặt khả năng như nhau: 1/6 ≈ 16,7%</text>";
      var slot=(right-left)/6,mx=Math.max(1,Math.max.apply(null,[1,2,3,4,5,6].map(function(f){return counts[f]||0;})));
      [1,2,3,4,5,6].forEach(function(f,i){ var c=counts[f]||0,x=left+slot*i+slot*0.18,bw=slot*0.64;
        var bh=c/mx*(base-top);
        g+="<rect x='"+x+"' y='"+(base-bh)+"' width='"+bw+"' height='"+bh+"' rx='9' fill='"+PALETTE[i]+"'/>"+
           "<text x='"+(x+bw/2)+"' y='"+(base-bh-10)+"' text-anchor='middle' class='dv-big'>"+c+"</text>"+
           "<g><rect x='"+(x+bw/2-19)+"' y='"+(base+8)+"' width='38' height='38' rx='9' fill='#fff' stroke='#475569' stroke-width='3'/>";
        var dots={1:[[0,0]],2:[[-9,-9],[9,9]],3:[[-10,-10],[0,0],[10,10]],
          4:[[-9,-9],[9,-9],[-9,9],[9,9]],5:[[-10,-10],[10,-10],[0,0],[-10,10],[10,10]],
          6:[[-9,-11],[9,-11],[-9,0],[9,0],[-9,11],[9,11]]}[f];
        dots.forEach(function(d){ g+="<circle cx='"+(x+bw/2+d[0])+"' cy='"+(base+27+d[1])+"' r='4.5' fill='#12332a'/>"; });
        g+="</g>"; });
      if(trials){ var exp=trials/6,yE=base-exp/mx*(base-top);
        g+="<line x1='"+left+"' y1='"+yE+"' x2='"+right+"' y2='"+yE+"' stroke='#dc2626' stroke-width='4' stroke-dasharray='10 6'/>"+
           "<text x='"+(right+8)+"' y='"+(yE+5)+"' class='dv-big' fill='#dc2626'>kì vọng "+fmt(exp,1)+"</text>"; }
      read.set(0,fmt(trials)); read.set(1,"mặt 6: "+fmt(counts[6]||0));
      read.set(2,trials?fmt((counts[6]||0)/trials*100,1)+"%":"—"); read.set(3,"16,7%");
    }else if(k==="prob"||k==="conditional"){
      var red=P.red||3,blue=P.blue||2,green=P.green||0,tot=red+blue+green;
      g+="<text x='24' y='64' class='dv-label'>Túi bi: "+red+" đỏ · "+blue+" xanh"+(green?" · "+green+" vàng":"")+" — tổng "+tot+" bi</text>";
      var idx=0;
      [["#dc2626",red],["#0284c7",blue],["#f59e0b",green]].forEach(function(pair){
        for(var i=0;i<pair[1];i++){ var x=150+(idx%5)*86,y=150+Math.floor(idx/5)*92; idx++;
          g+="<circle cx='"+x+"' cy='"+y+"' r='34' fill='"+pair[0]+"' stroke='#fff' stroke-width='4'/>"+
             "<circle cx='"+(x-11)+"' cy='"+(y-12)+"' r='9' fill='rgba(255,255,255,.65)'/>"; } });
      read.set(0,fmt(tot)+" bi"); read.set(1,red+" bi đỏ");
      read.set(2,fmt(red/tot*100)+"% đỏ"); read.set(3,k==="prob"?"3/5":"4/6 khi biết không xanh");
    }else if(k==="tree"){
      g+="<text x='24' y='64' class='dv-label'>Nhân xác suất dọc nhánh: 1/2 × 1/6 = 1/12</text>"+
        "<circle cx='120' cy='220' r='16' fill='#0e9f6e'/>"+
        "<path d='M136 212 L300 130 M136 228 L300 310' stroke='#475569' stroke-width='4'/>"+
        "<text x='215' y='155' class='dv-big'>ngửa 1/2</text><text x='215' y='292' class='dv-big'>sấp 1/2</text>"+
        "<circle cx='316' cy='130' r='14' fill='#0284c7'/><circle cx='316' cy='310' r='14' fill='#94a3b8'/>";
      for(var f2=1;f2<=6;f2++){ var y2=70+f2*22;
        g+="<path d='M330 130 L470 "+y2+"' stroke='"+(f2===6?"#dc2626":"#cbd5e1")+"' stroke-width='"+(f2===6?5:2.5)+"'/>"+
           "<text x='482' y='"+(y2+5)+"' class='dv-label'>mặt "+f2+" (1/6)</text>"; }
      g+="<text x='470' y='250' class='dv-big' fill='#dc2626'>ngửa + mặt 6 = 1/12 ≈ 8,3%</text>";
      read.set(0,"12 kết quả"); read.set(1,"1 kết quả đúng"); read.set(2,"8,3%"); read.set(3,"1/12");
    }else if(k==="fair"){
      g+="<text x='24' y='64' class='dv-label'>Công bằng khi hai bên cùng 50% thắng</text>"+
        "<rect x='"+left+"' y='170' width='"+(right-left)+"' height='64' rx='16' fill='#0284c7'/>"+
        "<rect x='"+left+"' y='170' width='"+((right-left)*fairP/100)+"' height='64' rx='16' fill='#e11d48'/>"+
        "<text x='"+(left+(right-left)*fairP/200)+"' y='210' text-anchor='middle' class='dv-big' fill='#fff'>A thắng "+fairP+"%</text>"+
        "<text x='"+(left+(right-left)*(fairP+(100-fairP)/2)/100)+"' y='210' text-anchor='middle' class='dv-big' fill='#fff'>B thắng "+(100-fairP)+"%</text>"+
        "<line x1='"+(left+(right-left)/2)+"' y1='150' x2='"+(left+(right-left)/2)+"' y2='260' stroke='#12332a' stroke-width='4' stroke-dasharray='8 6'/>"+
        "<text x='"+(left+(right-left)/2)+"' y='292' text-anchor='middle' class='dv-label'>mốc công bằng 50–50</text>";
      read.set(0,"mỗi ván"); read.set(1,"A "+fairP+"% · B "+(100-fairP)+"%");
      read.set(2,fairP===50?"cân bằng":"lệch "+Math.abs(fairP-50)+" điểm %"); read.set(3,"50–50");
    }else if(k==="risk"){
      g+="<text x='24' y='64' class='dv-label'>Xác suất mưa "+rainP+"% — cân khả năng với hậu quả ướt áo</text>";
      for(var i3=0;i3<10;i3++){ var x3=120+i3*52,on=i3<Math.round(rainP/10);
        g+="<path d='M"+x3+" 150 q26 -34 52 0 q6 26 -20 30 l-14 0 q-24 -4 -18 -30z' fill='"+(on?"#0284c7":"#e2e8f0")+"'/>"+
           (on?"<path d='M"+(x3+14)+" 196 l-6 26 M"+(x3+30)+" 196 l-6 26' stroke='#38bdf8' stroke-width='5' stroke-linecap='round'/>":""); }
      g+="<text x='380' y='300' text-anchor='middle' class='dv-big'>"+rainP+"% khả năng mưa</text>";
      read.set(0,"chiều nay"); read.set(1,rainP+"% mưa");
      read.set(2,rainP>=50?"nên mang áo mưa":rainP>=25?"mang cho chắc":"khỏi mang"); read.set(3,"ngưỡng 50%");
    }else{ /* coin family */
      var ng=counts["ngửa"]||0,sap=counts["sấp"]||0;
      g+="<text x='24' y='64' class='dv-label'>Đồng xu công bằng: ngửa/sấp mỗi mặt 50%</text>"+
        "<g class='"+(trials?"dv-spin":"")+"' style='transform-origin:250px 200px'>"+
        "<circle cx='250' cy='200' r='86' fill='#fbbf24' stroke='#b45309' stroke-width='8'/>"+
        "<circle cx='250' cy='200' r='66' fill='none' stroke='#b45309' stroke-width='4' stroke-dasharray='6 8'/>"+
        "<text x='250' y='218' text-anchor='middle' font-size='44' font-weight='800' fill='#92400e'>"+
        (lastFace==="sấp"?"SẤP":lastFace==="ngửa"?"NGỬA":"?")+"</text></g>";
      [["Ngửa",ng,"#0e9f6e"],["Sấp",sap,"#0284c7"]].forEach(function(row,i){
        var y=150+i*92,pct=trials?row[1]/trials*100:0;
        g+="<text x='400' y='"+(y+8)+"' class='dv-big'>"+row[0]+"</text>"+
           "<rect x='480' y='"+(y-24)+"' width='180' height='40' rx='12' fill='var(--surface2,#e8f4ee)'/>"+
           "<rect x='480' y='"+(y-24)+"' width='"+(180*pct/100)+"' height='40' rx='12' fill='"+row[2]+"'/>"+
           "<text x='570' y='"+(y+4)+"' text-anchor='middle' class='dv-big' fill='#fff'>"+fmt(pct,1)+"%</text>"+
           "<text x='480' y='"+(y+42)+"' class='dv-label'>"+fmt(row[1])+" lần</text>"; });
      g+="<line x1='570' y1='110' x2='570' y2='280' stroke='#dc2626' stroke-width='4' stroke-dasharray='8 6'/>"+
         "<text x='570' y='102' text-anchor='middle' class='dv-big' fill='#dc2626'>50%</text>";
      read.set(0,fmt(trials)); read.set(1,"ngửa "+fmt(ng));
      read.set(2,trials?fmt(ng/trials*100,1)+"%":"—"); read.set(3,"50%");
    }
    g+=mascotAt(700,368,.30,{mood:mood,eyeDx:-3});
    st.svg.innerHTML=g;
  }
  checkB.addEventListener("click",function(){ done(ctx);
    var ok=false,msg="",ng=counts["ngửa"]||0;
    if(k==="prob"){ ok=pick===1; msg=ok?"<b>Đạt!</b> 3 bi đỏ trong tổng 5 bi: 3/5 = 60%.":
      "Xác suất = số bi đỏ ÷ tổng số bi = 3 ÷ 5. Chọn lại."; }
    else if(k==="tree"){ ok=pick===1; msg=ok?"<b>Đạt!</b> Nhân dọc nhánh: 1/2 × 1/6 = <b>1/12 ≈ 8,3%</b>. Tổng cộng 12 kết quả bằng nhau, đúng 1 kết quả thỏa.":
      "Hai việc nối tiếp nhau thì <b>nhân</b> xác suất, không cộng. 1/2 × 1/6 = ?"; }
    else if(k==="independent"){ ok=pick===1;
      msg=ok?"<b>Đạt!</b> Đồng xu không có trí nhớ: mỗi lần tung vẫn 50/50, chuỗi trước không đổi xác suất lần sau.":
      "Đồng xu không 'nợ' mặt sấp. Mỗi lần tung độc lập — xác suất giữ nguyên."; }
    else if(k==="conditional"){ ok=pick===1;
      msg=ok?"<b>Đạt!</b> Biết không phải xanh thì chỉ còn 6 bi (4 đỏ + 2 vàng): 4/6 ≈ <b>67%</b>. Thông tin mới làm đổi xác suất.":
      "Điều kiện 'không phải xanh' loại 2 bi xanh khỏi túi: mẫu số còn 6, tử số vẫn 4 đỏ."; }
    else if(k==="risk"){ var want=rainP>=50?0:1; ok=pick===want;
      msg=ok?"<b>Đạt!</b> Mưa "+rainP+"%: "+(rainP>=50?"khả năng mưa cao hơn không mưa, mang áo mưa là quyết định khôn ngoan.":
        "khả năng khô ráo cao hơn, không mang cũng hợp lí (mang theo cho chắc vẫn được)."):
        "So xác suất mưa "+rainP+"% với mốc 50%: bên nào khả năng cao hơn thì chuẩn bị theo bên đó. 'Chắc chắn mưa' là nói quá — "+rainP+"% chưa phải 100%."; }
    else if(k==="fair"){ ok=fairP===50;
      msg=ok?"<b>Đạt!</b> A 50% — B 50%: trò chơi công bằng, thắng thua do may mắn chứ không do luật lệch.":
      "Đang lệch: A "+fairP+"% so với B "+(100-fairP)+"%. Kéo về đúng 50% mới công bằng."; }
    else if(k==="dice"){
      if(trials<60){ fb.set("warn","Gieo ít nhất <b>60 lần</b> rồi mới kiểm chứng được (đang "+trials+" lần)."); return; }
      var dev=Math.max.apply(null,[1,2,3,4,5,6].map(function(f){return Math.abs((counts[f]||0)/trials-1/6);}));
      ok=dev<0.09;
      msg=ok?"<b>Đạt!</b> Sau "+fmt(trials)+" lần gieo, mỗi mặt quanh 1/6 ≈ 16,7% (lệch lớn nhất "+fmt(dev*100,1)+
        " điểm %). Mặt 6 xuất hiện "+fmt(counts[6]||0)+" lần — không mặt nào 'sắp ra' cả.":
        "Tỉ lệ các mặt còn lệch nhiều (lệch lớn nhất "+fmt(dev*100,1)+" điểm %). Gieo thêm vài trăm lần để luật số lớn làm phẳng."; }
    else{ /* coin/sim/law */
      var need=k==="coin"?100:1000;
      if(trials<need){ fb.set("warn","Tung ít nhất <b>"+fmt(need)+" lần</b> rồi kiểm chứng (đang "+fmt(trials)+" lần). Mẫu nhỏ nhảy nhót lắm."); return; }
      var pct=ng/trials*100; ok=Math.abs(pct-50)<=6;
      msg=ok?"<b>Đạt!</b> Sau "+fmt(trials)+" lần tung, ngửa chiếm "+fmt(pct,1)+"% — sát 50% thật. "+
        (k==="law"?"Đó là luật số lớn: mẫu càng lớn, tỉ lệ càng hội tụ.":"Mẫu càng lớn tỉ lệ càng ổn định quanh 50%."):
        "Tỉ lệ ngửa đang "+fmt(pct,1)+"%, lệch khỏi 50% hơn 6 điểm — tung thêm 1.000 lần nữa, luật số lớn sẽ kéo về gần 50%."; }
    mood=ok?"happy":"warn"; draw(); if(ok)st.svg.innerHTML+=confetti(380,130);
    fb.set(ok?"good":"warn",msg);
  });
  resetB.addEventListener("click",function(){ counts={}; trials=0; lastFace=null; pick=-1; mood="normal";
    if(ps)ps.set(-1); draw(); fb.set("info","Đã đặt lại: chưa thử lần nào."); });
  el.appendChild(h("p",null,k==="dice"||k==="coin"||k==="sim"||k==="law"||k==="independent"?
    "<b>Bấm tung/gieo nhiều lần</b> và nhìn tỉ lệ thực tế tiến về xác suất thật.":
    "<b>Đọc tình huống trên hình</b>, chỉnh thông số nếu có, rồi chọn đáp án và kiểm chứng."));
  el.appendChild(st.wrap); if(ctl.children.length)el.appendChild(ctl);
  el.appendChild(extra); el.appendChild(read.el);
  el.appendChild(btnRow(checkB,resetB)); el.appendChild(fb.el);
  draw();
};

/* ---------- 7 · trend: xu hướng, mùa vụ, trung bình trượt, dự báo, khớp đường ---------- */
M.trend=function(el,ctx){
  var P=pp(ctx),k=kind(ctx,"trend"),fb=feedback(),st=stage(760,400,"Sa bàn xu hướng");
  var labels=(P.labels||[]).slice(),values=(P.values||[]).slice(),unit=P.unit||"";
  var read=stats([["—","Điểm đầu"],["—","Điểm cuối"],["—","Thay đổi"],["—","Dự báo/kết quả"]]);
  var pick=-1,mood="normal",showMA=false,forecastVal=null,slope=null,intercept=null;
  var ctl=h("div","dv-controls"),extra=h("div");
  /* hồi quy tuyến tính thật cho đường xu hướng/khớp */
  function regress(xs,ys){ var n=xs.length,mx=mean(xs),my=mean(ys),num=0,den=0;
    xs.forEach(function(x,i){ num+=(x-mx)*(ys[i]-my); den+=(x-mx)*(x-mx); });
    var s=den?num/den:0; return {slope:s,intercept:my-s*mx}; }
  var xs=values.map(function(_,i){return i;});
  var reg=regress(xs,values);
  if(k==="fit"){ slope=0; intercept=values[0];
    var ss=slider("Độ dốc đường",0,10,0,0.5,"/bước");
    ss.input.addEventListener("input",function(){ slope=+ss.input.value; draw(); });
    var si=slider("Điểm cắt trục",0,30,values[0],1,"");
    si.input.addEventListener("input",function(){ intercept=+si.input.value; draw(); });
    ctl.appendChild(ss.wrap); ctl.appendChild(si.wrap); }
  if(k==="extend"||k==="weather"||k==="scenario"){
    var last=values[values.length-1];
    forecastVal=Math.round(last+reg.slope);
    var sf=slider(k==="scenario"?"Kịch bản giữa (dự báo)":"Dự báo mốc tiếp theo",
      Math.max(0,Math.round(last*0.4)),Math.round(last*1.8)+10,forecastVal,1,unit);
    sf.input.addEventListener("input",function(){ forecastVal=+sf.input.value; draw(); });
    ctl.appendChild(sf.wrap); }
  if(k==="moving"){ var sm=seg(["Số liệu gốc nhảy nhót","Bật trung bình trượt 3 điểm"],
      function(i){ showMA=i===1; draw(); },0); extra.appendChild(sm.el); }
  var opts=null,q="";
  if(k==="trend"){ q="Xu hướng chung của số sách mượn?"; opts=["Đi xuống","Đi lên","Đứng yên"]; }
  if(k==="season"){ q="Tháng nào mưa nhiều nhất?"; opts=["Tháng 1","Tháng 7","Tháng 12"]; }
  if(k==="turning"){ q="Tuần nào xu hướng bắt đầu đổi chiều từ tăng sang giảm?"; opts=["Tuần 2","Tuần 4","Tuần 7"]; }
  if(k==="score"){ q="Ba bạn dự báo 4 ngày: An sai số TB 1,5 · Bình 4,0 · Chi 2,5. Ai dự báo tốt nhất?";
    opts=["An","Bình","Chi"]; }
  var ps=null;
  if(opts){ ps=seg(opts,function(i){ pick=i; },-1);
    extra.appendChild(h("p",null,"<b>"+esc(q)+"</b>")); extra.appendChild(ps.el); }
  var checkB=btn("✓ Kiểm chứng","primary"),resetB=btn("↺ Đặt lại");
  function draw(){
    var base=326,left=84,right=606,top=104;
    var all=values.slice();
    if(forecastVal!=null)all.push(forecastVal);
    if(k==="scenario")all.push(forecastVal*1.18,forecastVal*0.82);
    if(P.forecast)all=all.concat(P.forecast);
    var mx=Math.max.apply(null,all)*1.12,mn=Math.min(0,Math.min.apply(null,all));
    var n=values.length+(forecastVal!=null?1:0);
    function X(i){ return left+(right-left)*(n===1?0.5:i/(n-1)); }
    function Y(v){ return base-(v-mn)/(mx-mn)*(base-top); }
    var g="<text x='24' y='38' class='dv-title'>"+esc((ctx.node&&ctx.node.title)||"Xu hướng")+"</text>"+
      "<text x='24' y='64' class='dv-label'>Đơn vị: "+esc(unit)+"</text>";
    for(var i=0;i<=4;i++){ var gv=mn+(mx-mn)*i/4;
      g+="<line x1='"+left+"' y1='"+Y(gv)+"' x2='"+right+"' y2='"+Y(gv)+"' class='dv-grid'/>"+
         "<text x='"+(left-10)+"' y='"+(Y(gv)+5)+"' text-anchor='end' class='dv-label'>"+fmt(gv)+"</text>"; }
    g+="<line x1='"+left+"' y1='"+base+"' x2='"+right+"' y2='"+base+"' class='dv-axis'/>";
    /* đường xu hướng hồi quy */
    if(["trend","extend","weather","scenario","fit"].indexOf(k)>=0){
      var s2=k==="fit"?slope:reg.slope,b2=k==="fit"?intercept:reg.intercept;
      g+="<line x1='"+X(0)+"' y1='"+Y(b2)+"' x2='"+X(n-1)+"' y2='"+Y(b2+s2*(n-1))+
        "' stroke='#dc2626' stroke-width='4' stroke-dasharray='10 6'/>"+
        "<text x='"+(right+8)+"' y='"+(Y(b2+s2*(n-1))+5)+"' class='dv-big' fill='#dc2626'>xu hướng</text>";
    }
    if(k==="scenario"&&forecastVal!=null){
      var lo=forecastVal*0.82,hi=forecastVal*1.18;
      g+="<polygon points='"+X(values.length-1)+","+Y(values[values.length-1])+" "+X(n-1)+","+Y(hi)+
        " "+X(n-1)+","+Y(lo)+"' fill='rgba(245,158,11,.30)'/>"+
        "<text x='"+(X(n-1)-6)+"' y='"+(Y(hi)-12)+"' text-anchor='end' class='dv-label'>cao "+fmt(hi)+"</text>"+
        "<text x='"+(X(n-1)-6)+"' y='"+(Y(lo)+26)+"' text-anchor='end' class='dv-label'>thấp "+fmt(lo)+"</text>";
    }
    var pts=values.map(function(v,i2){return X(i2)+","+Y(v);}).join(" ");
    g+="<polyline points='"+pts+"' fill='none' stroke='#0284c7' stroke-width='5' stroke-linecap='round' stroke-linejoin='round'/>";
    if(showMA){ var ma=values.map(function(v,i2){
        var w=values.slice(Math.max(0,i2-1),Math.min(values.length,i2+2)); return mean(w); });
      g+="<polyline points='"+ma.map(function(v,i2){return X(i2)+","+Y(v);}).join(" ")+
        "' fill='none' stroke='#e11d48' stroke-width='6' stroke-linecap='round'/>"+
        "<text x='"+(right+8)+"' y='"+(Y(ma[ma.length-1])+5)+"' class='dv-big' fill='#e11d48'>TB trượt</text>"; }
    if(P.forecast){ g+="<polyline points='"+P.forecast.map(function(v,i2){return X(i2)+","+Y(v);}).join(" ")+
      "' fill='none' stroke='#f59e0b' stroke-width='5' stroke-dasharray='9 7'/>";
      P.forecast.forEach(function(v,i2){ g+="<circle cx='"+X(i2)+"' cy='"+Y(v)+"' r='8' fill='#f59e0b' stroke='#92400e' stroke-width='3'/>"; });
      g+="<text x='"+(right+8)+"' y='"+(Y(P.forecast[P.forecast.length-1])-16)+"' class='dv-big' fill='#b45309'>dự báo</text>"; }
    values.forEach(function(v,i2){
      g+="<circle cx='"+X(i2)+"' cy='"+Y(v)+"' r='9' fill='#f59e0b' stroke='#92400e' stroke-width='3'/>"+
         "<text x='"+X(i2)+"' y='"+(Y(v)-18)+"' text-anchor='middle' class='dv-big'>"+v+"</text>"+
         "<text x='"+X(i2)+"' y='"+(base+28)+"' text-anchor='middle' class='dv-label'>"+esc(labels[i2]||"")+"</text>"; });
    if(forecastVal!=null){
      g+="<line x1='"+X(values.length-1)+"' y1='"+Y(values[values.length-1])+"' x2='"+X(n-1)+"' y2='"+Y(forecastVal)+
        "' stroke='#0e9f6e' stroke-width='5' stroke-dasharray='4 7'/>"+
        "<circle cx='"+X(n-1)+"' cy='"+Y(forecastVal)+"' r='13' fill='#0e9f6e' stroke='#fff' stroke-width='4'/>"+
        "<text x='"+X(n-1)+"' y='"+(Y(forecastVal)-24)+"' text-anchor='middle' class='dv-big' fill='#0b7d57'>? "+fmt(forecastVal)+"</text>"+
        "<text x='"+X(n-1)+"' y='"+(base+28)+"' text-anchor='middle' class='dv-label'>tiếp theo</text>"; }
    g+=mascotAt(700,368,.30,{mood:mood,eyeDx:-3});
    st.svg.innerHTML=g;
    read.set(0,fmt(values[0])+" "+unit);
    read.set(1,fmt(values[values.length-1])+" "+unit);
    var ch=values[values.length-1]-values[0];
    read.set(2,(ch>=0?"+":"")+fmt(ch)+" "+unit);
    if(k==="fit"){ var err=mean(values.map(function(v,i2){return Math.abs(v-(intercept+slope*i2));}));
      read.set(3,"lệch TB "+fmt(err,1)); }
    else if(forecastVal!=null)read.set(3,fmt(forecastVal)+" "+unit);
    else if(P.forecast){ var mae=mean(values.map(function(v,i2){return Math.abs(v-P.forecast[i2]);}));
      read.set(3,"sai số TB "+fmt(mae,1)); }
    else read.set(3,"dốc "+fmt(reg.slope,1)+"/mốc");
  }
  checkB.addEventListener("click",function(){ done(ctx);
    var ok=false,msg="";
    if(k==="trend"){ ok=pick===1;
      msg=ok?"<b>Đạt!</b> Từ "+values[0]+" lên "+values[values.length-1]+" "+unit+
        ", đường xu hướng dốc lên khoảng "+fmt(reg.slope,1)+" "+unit+"/tuần dù có tuần hơi giảm.":
        "So điểm đầu "+values[0]+" với điểm cuối "+values[values.length-1]+": xu hướng chung đi hướng nào?"; }
    else if(k==="season"){ ok=pick===1;
      msg=ok?"<b>Đạt!</b> Tháng 7 mưa 210 mm, cao nhất năm; mẫu thấp đầu/cuối năm, cao giữa năm lặp lại — đó là mùa vụ.":
        "Tìm cột/điểm cao nhất trên đường mưa 12 tháng."; }
    else if(k==="turning"){ ok=pick===1;
      msg=ok?"<b>Đạt!</b> Tăng tới tuần 4 (38 bạn) rồi giảm dần — tuần 4 là điểm đổi chiều, dấu hiệu cần tìm nguyên nhân.":
        "Đi dọc đường: tăng, tăng, tăng… rồi mốc nào bắt đầu quay xuống?"; }
    else if(k==="score"){ ok=pick===0;
      msg=ok?"<b>Đạt!</b> Sai số trung bình nhỏ nhất thắng: An 1,5 &lt; Chi 2,5 &lt; Bình 4,0. Chấm dự báo bằng sai số, không bằng cảm tính.":
        "Người dự báo tốt nhất là người sai số trung bình nhỏ nhất. So 1,5 · 4,0 · 2,5."; }
    else if(k==="moving"){ ok=showMA;
      msg=ok?"<b>Đạt!</b> Đường hồng (trung bình trượt 3 điểm) mượt hẳn và cho thấy xu hướng tăng thật sau lớp nhảy nhót ngày chẵn/lẻ.":
        "Bật trung bình trượt 3 điểm để làm mượt số liệu trước khi kết luận."; }
    else if(k==="extend"||k==="weather"){
      var expect=reg.intercept+reg.slope*values.length;
      var tol=k==="weather"?2:Math.max(3,Math.abs(reg.slope)*1.2);
      ok=Math.abs(forecastVal-expect)<=tol;
      msg=ok?"<b>Đạt!</b> Dự báo "+fmt(forecastVal)+" "+unit+" nằm trong khoảng xu hướng (đường xu hướng cho khoảng "+fmt(expect,1)+"). Dự báo kèm khoảng tin cậy ±"+fmt(tol,1)+" mới trung thực.":
        "Dự báo "+fmt(forecastVal)+" lệch xa đường xu hướng (khoảng "+fmt(expect,1)+" "+unit+"). Kéo dự báo về gần đường đỏ kéo dài."; }
    else if(k==="scenario"){
      var expect2=reg.intercept+reg.slope*values.length;
      ok=forecastVal*0.82<=expect2&&expect2<=forecastVal*1.18;
      msg=ok?"<b>Đạt!</b> Ba kịch bản thấp "+fmt(forecastVal*0.82)+" – giữa "+fmt(forecastVal)+" – cao "+fmt(forecastVal*1.18)+
        " bao quanh giá trị xu hướng "+fmt(expect2,1)+". Dự báo có khoảng mới đáng tin.":
        "Khoảng kịch bản chưa bao được giá trị xu hướng "+fmt(expect2,1)+". Chỉnh kịch bản giữa về gần đường xu hướng."; }
    else if(k==="fit"){
      var err2=mean(values.map(function(v,i2){return Math.abs(v-(intercept+slope*i2));}));
      ok=err2<=1.6;
      msg=ok?"<b>Đạt!</b> Đường khớp tốt: lệch trung bình chỉ "+fmt(err2,1)+" "+unit+
        " (đường hồi quy tối ưu dốc "+fmt(reg.slope,1)+", cắt "+fmt(reg.intercept,1)+").":
        "Đường còn lệch trung bình "+fmt(err2,1)+" "+unit+". Chỉnh độ dốc và điểm cắt cho đường đi qua giữa đám điểm."; }
    else if(k==="error"){
      var mae2=mean(values.map(function(v,i2){return Math.abs(v-P.forecast[i2]);}));
      var mape=mean(values.map(function(v,i2){return Math.abs(v-P.forecast[i2])/v*100;}));
      ok=true;
      msg="<b>Đạt!</b> Sai số từng mốc: "+values.map(function(v,i2){return Math.abs(v-P.forecast[i2]);}).join(", ")+
        " — sai số trung bình "+fmt(mae2,1)+" "+unit+" ("+fmt(mape,1)+"%). Dự báo không bao giờ đúng tuyệt đối; sai số nhỏ đều là dự báo tốt."; }
    mood=ok?"happy":"warn"; draw(); if(ok)st.svg.innerHTML+=confetti(360,130);
    fb.set(ok?"good":"warn",msg);
  });
  resetB.addEventListener("click",function(){ pick=-1; mood="normal"; if(ps)ps.set(-1);
    showMA=false; draw(); fb.set("info","Đã đặt lại lựa chọn."); });
  el.appendChild(h("p",null,ctl.children.length?"<b>Kéo thanh dự báo/đường khớp</b> và so với đường xu hướng đỏ tính từ số liệu thật.":
    "<b>Đọc đường số liệu theo thời gian</b> rồi trả lời bằng bằng chứng trên hình."));
  el.appendChild(st.wrap); if(ctl.children.length)el.appendChild(ctl);
  el.appendChild(extra); el.appendChild(read.el);
  el.appendChild(btnRow(checkB,resetB)); el.appendChild(fb.el);
  draw();
};

/* ---------- 8 · classify: phân loại, gom cụm, nhãn, thiên kiến, kiểm chứng, học thuộc ---------- */
M.classify=function(el,ctx){
  var k=kind(ctx,"classify"),fb=feedback(),st=stage(760,410,"Sa bàn mô hình từ dữ liệu");
  var read=stats([["—","Số điểm"],["—","Đúng"],["—","Độ đúng"],["—","Trạng thái"]]);
  var pick=-1,mood="normal",boundary=50,clusters=3,labeled={},fixedLabels=false,added=false;
  /* điểm 2D: x=kích thước, y=độ ngọt/màu; lớp 0 táo (x nhỏ), lớp 1 cam (x lớn) */
  var PTS=[[22,70,0],[28,55,0],[35,78,0],[30,42,0],[40,64,0],[26,84,0],
           [62,38,1],[70,52,1],[78,30,1],[66,66,1],[84,44,1],[74,72,1]];
  var CLUST=[[20,75],[26,68],[17,62],[50,35],[56,42],[46,28],[82,78],[88,70],[78,86]];
  var ctl=h("div","dv-controls"),extra=h("div");
  if(k==="classify"||k==="train"||k==="validate"||k==="quality"||k==="bias"){
    var sb=slider("Đường ranh giới (kích thước)",10,90,50,2,"");
    sb.input.addEventListener("input",function(){ boundary=+sb.input.value; draw(); });
    ctl.appendChild(sb.wrap); }
  if(k==="cluster"){ var sc=seg(["2 cụm","3 cụm","4 cụm"],function(i){ clusters=i+2; draw(); },1);
    extra.appendChild(sc.el); }
  if(k==="bias"){ var bb=btn("＋ Bổ sung ví dụ mèo đen còn thiếu");
    bb.addEventListener("click",function(){ done(ctx); added=true; draw();
      fb.set("info","Đã bổ sung ví dụ lớp còn thiếu — mẫu cân bằng hơn, máy không còn thiên kiến."); });
    extra.appendChild(btnRow(bb)); }
  if(k==="quality"){ var qb=btn("🧹 Sửa nhãn sai trước khi học");
    qb.addEventListener("click",function(){ done(ctx); fixedLabels=true; draw();
      fb.set("info","Đã sửa nhãn sai. Dữ liệu tốt thì mô hình mới tốt."); });
    extra.appendChild(btnRow(qb)); }
  var FRUITS=[["Quả 1: nhỏ, đỏ","táo"],["Quả 2: to, cam","cam"],["Quả 3: nhỏ, xanh","táo"],
    ["Quả 4: to, vàng cam","cam"],["Quả 5: nhỏ, đỏ sẫm","táo"],["Quả 6: to, cam nhạt","cam"]];
  if(k==="label"){
    FRUITS.forEach(function(f,i){ var row=h("div","dv-chiprow");
      row.appendChild(h("b",null,f[0]+" → "));
      ["táo","cam"].forEach(function(lb){ var c=btn(lb,""); c.className="dv-chip";
        c.addEventListener("click",function(){ labeled[i]=lb;
          row.querySelectorAll(".dv-chip").forEach(function(x){x.classList.toggle("on",x.textContent===lb);});
          draw(); });
        row.appendChild(c); });
      extra.appendChild(row); });
  }
  var opts=null,q="";
  if(k==="overfit"){ q="Điểm mới nằm giữa hai nhóm. Ranh giới nào đoán đáng tin hơn?";
    opts=["Đường ngoằn ngoèo ôm từng điểm đã học","Đường thẳng đơn giản chia hai nhóm"]; }
  if(k==="recommend"){ q="Bạn An thích truyện phiêu lưu. Nhóm bạn cùng gu đọc nhiều 'Đảo giấu vàng'. Gợi ý gì cho An?";
    opts=["Sách thơ tình cảm","Đảo giấu vàng (phiêu lưu)","Sách nấu ăn"]; }
  if(k==="human"){ q="Máy gợi ý xóa một bạn khỏi danh sách thi vì 'ít hoạt động'. Việc đúng là?";
    opts=["Xóa luôn theo máy","Người kiểm tra lại lí do rồi mới quyết định","Không bao giờ dùng máy nữa"]; }
  var ps=null;
  if(opts){ ps=seg(opts,function(i){ pick=i; },-1);
    extra.appendChild(h("p",null,"<b>"+esc(q)+"</b>")); extra.appendChild(ps.el); }
  var checkB=btn("✓ Kiểm chứng","primary"),resetB=btn("↺ Đặt lại");
  function effLabel(p,i){
    if(k==="quality"&&!fixedLabels&&(i===2||i===8))return 1-p[2]; /* 2 nhãn sai */
    if(k==="bias"&&!added&&p[2]===1&&i>=9)return 0; /* mẫu thiếu lớp cam lớn */
    return p[2];
  }
  function accuracy(){
    var okN=0; PTS.forEach(function(p,i){ var pred=p[0]>=boundary?1:0;
      if(pred===effLabel(p,i))okN++; });
    return {ok:okN,n:PTS.length,pct:okN/PTS.length*100};
  }
  function draw(){
    var left=90,right=610,base=340,top=104;
    function X(v){ return left+v/100*(right-left); }
    function Y(v){ return base-v/100*(base-top); }
    var g="<text x='24' y='38' class='dv-title'>"+esc((ctx.node&&ctx.node.title)||"Mô hình từ dữ liệu")+"</text>"+
      "<text x='24' y='64' class='dv-label'>Trục ngang: kích thước · trục dọc: độ ngọt/màu</text>"+
      "<line x1='"+left+"' y1='"+base+"' x2='"+right+"' y2='"+base+"' class='dv-axis'/>"+
      "<line x1='"+left+"' y1='"+top+"' x2='"+left+"' y2='"+base+"' class='dv-axis'/>";
    if(k==="cluster"){
      var centers=CLUST.slice(0,clusters*3).filter(function(_,i){return i%3===0;});
      /* tâm cụm thật theo nhóm 3 điểm */
      var groups=[[20,68],[51,35],[83,78]].slice(0,clusters);
      if(clusters===2)groups=[[20,68],[67,56]];
      if(clusters===4)groups=[[20,68],[51,35],[83,78],[50,80]];
      CLUST.forEach(function(p){ var best=0,bd=1e9;
        groups.forEach(function(c,ci){ var d=(p[0]-c[0])*(p[0]-c[0])+(p[1]-c[1])*(p[1]-c[1]);
          if(d<bd){bd=d;best=ci;} });
        g+="<circle cx='"+X(p[0])+"' cy='"+Y(p[1])+"' r='17' fill='"+PALETTE[best]+"' stroke='#fff' stroke-width='4'/>"; });
      groups.forEach(function(c,ci){ g+="<path d='M"+(X(c[0])-13)+" "+Y(c[1])+" h26 M"+X(c[0])+" "+(Y(c[1])-13)+
        " v26' stroke='#12332a' stroke-width='5' stroke-linecap='round'/>"; });
      g+="<text x='"+left+"' y='"+(base+30)+"' class='dv-label'>Không nhãn sẵn — máy gom điểm gần nhau, dấu + là tâm cụm</text>";
      read.set(0,fmt(CLUST.length)); read.set(1,clusters+" cụm");
      read.set(2,clusters===3?"khớp 3 nhóm tự nhiên":"chưa khớp");
    }else if(k==="label"){
      FRUITS.forEach(function(f,i){ var x=140+(i%3)*180,y=170+Math.floor(i/3)*130;
        var isApple=f[1]==="táo";
        g+="<circle cx='"+x+"' cy='"+y+"' r='"+(isApple?38:46)+"' fill='"+(isApple?"#dc2626":"#f59e0b")+"' stroke='#fff' stroke-width='4'/>"+
           "<path d='M"+x+" "+(y-(isApple?38:46))+" q6 -18 22 -20' fill='none' stroke='#65a30d' stroke-width='7' stroke-linecap='round'/>"+
           "<text x='"+x+"' y='"+(y+78)+"' text-anchor='middle' class='dv-label'>"+esc(f[0])+"</text>"+
           "<text x='"+x+"' y='"+(y+8)+"' text-anchor='middle' class='dv-big' fill='#fff'>"+esc(labeled[i]||"?")+"</text>"; });
      var okN=FRUITS.filter(function(f,i){return labeled[i]===f[1];}).length;
      read.set(0,fmt(FRUITS.length)); read.set(1,okN+"/"+FRUITS.length);
      read.set(2,fmt(okN/FRUITS.length*100)+"%");
    }else if(k==="overfit"){
      g+="<path d='M"+X(46)+" "+Y(96)+" C "+X(30)+" "+Y(70)+", "+X(66)+" "+Y(58)+", "+X(44)+" "+Y(40)+
        " S "+X(60)+" "+Y(10)+", "+X(52)+" "+Y(2)+"' fill='none' stroke='#dc2626' stroke-width='5'/>"+
        "<line x1='"+X(50)+"' y1='"+Y(98)+"' x2='"+X(50)+"' y2='"+Y(2)+"' stroke='#0e9f6e' stroke-width='5' stroke-dasharray='10 6'/>"+
        "<text x='"+X(30)+"' y='"+Y(96)+"' class='dv-big' fill='#dc2626'>học thuộc</text>"+
        "<text x='"+X(56)+"' y='"+Y(96)+"' class='dv-big' fill='#0b7d57'>đơn giản</text>";
      PTS.forEach(function(p){ g+="<circle cx='"+X(p[0])+"' cy='"+Y(p[1])+"' r='15' fill='"+(p[2]?"#f59e0b":"#dc2626")+"' stroke='#fff' stroke-width='4'/>"; });
      g+="<circle cx='"+X(52)+"' cy='"+Y(50)+"' r='17' fill='#fff' stroke='#12332a' stroke-width='5'/>"+
         "<text x='"+X(52)+"' y='"+(Y(50)+7)+"' text-anchor='middle' class='dv-big'>?</text>";
      read.set(0,fmt(PTS.length)); read.set(1,"điểm mới ?"); read.set(2,"—");
    }else if(k==="recommend"||k==="human"){
      var items=k==="recommend"?[["Truyện phiêu lưu",92],["Khoa học vui",74],["Thơ thiếu nhi",41],["Nấu ăn",18]]:
        [["Gợi ý đúng",86],["Gợi ý cần xem lại",11],["Gợi ý sai hẳn",3]];
      items.forEach(function(it,i){ var y=140+i*62;
        g+="<text x='"+left+"' y='"+(y+8)+"' class='dv-big'>"+esc(it[0])+"</text>"+
           "<rect x='330' y='"+(y-24)+"' width='280' height='40' rx='12' fill='var(--surface2,#e8f4ee)'/>"+
           "<rect x='330' y='"+(y-24)+"' width='"+(280*it[1]/100)+"' height='40' rx='12' fill='"+PALETTE[i]+"'/>"+
           "<text x='596' y='"+(y+4)+"' text-anchor='end' class='dv-big' fill='#fff'>"+it[1]+"%</text>"; });
      read.set(0,k==="recommend"?"gu đọc của An":"100 gợi ý");
      read.set(1,items[0][0]); read.set(2,items[0][1]+"%");
    }else{
      g+="<rect x='"+left+"' y='"+top+"' width='"+(X(boundary)-left)+"' height='"+(base-top)+"' fill='rgba(220,38,38,.08)'/>"+
         "<rect x='"+X(boundary)+"' y='"+top+"' width='"+(right-X(boundary))+"' height='"+(base-top)+"' fill='rgba(245,158,11,.12)'/>"+
         "<line x1='"+X(boundary)+"' y1='"+top+"' x2='"+X(boundary)+"' y2='"+base+"' stroke='#12332a' stroke-width='5'/>"+
         "<text x='"+((left+X(boundary))/2)+"' y='"+(top+26)+"' text-anchor='middle' class='dv-big' fill='#b91c1c'>TÁO</text>"+
         "<text x='"+((X(boundary)+right)/2)+"' y='"+(top+26)+"' text-anchor='middle' class='dv-big' fill='#b45309'>CAM</text>";
      PTS.forEach(function(p,i){ var lb=effLabel(p,i),pred=p[0]>=boundary?1:0;
        var wrong=pred!==lb;
        g+="<circle cx='"+X(p[0])+"' cy='"+Y(p[1])+"' r='16' fill='"+(lb?"#f59e0b":"#dc2626")+
          "' stroke='"+(wrong?"#12332a":"#fff")+"' stroke-width='"+(wrong?5:4)+"'/>"+
          (wrong?"<text x='"+X(p[0])+"' y='"+(Y(p[1])+6)+"' text-anchor='middle' font-size='18' font-weight='800' fill='#fff'>✕</text>":""); });
      if(k==="validate")g+="<text x='"+left+"' y='"+(base+30)+"' class='dv-label'>Điểm trên hình là tập kiểm chứng riêng — máy chưa học các điểm này</text>";
      if(k==="bias"&&!added)g+=warnBadge(660,150,"mẫu thiếu lớp!");
      var acc=accuracy();
      read.set(0,fmt(acc.n)); read.set(1,acc.ok+"/"+acc.n); read.set(2,fmt(acc.pct)+"%");
    }
    g+=mascotAt(700,378,.30,{mood:mood,eyeDx:-3});
    st.svg.innerHTML=g;
  }
  checkB.addEventListener("click",function(){ done(ctx);
    var ok=false,msg="",acc=accuracy();
    if(k==="cluster"){ ok=clusters===3;
      msg=ok?"<b>Đạt!</b> Dữ liệu tự nhiên thành 3 cụm; mỗi điểm thuộc cụm có tâm gần nhất. Gom cụm không cần nhãn sẵn.":
        clusters+" cụm chưa khớp cấu trúc dữ liệu: nhìn đám điểm — có mấy nhóm tách rõ?"; }
    else if(k==="label"){ var okN=FRUITS.filter(function(f,i){return labeled[i]===f[1];}).length;
      ok=okN===FRUITS.length;
      msg=ok?"<b>Đạt!</b> Gắn đúng 6/6 nhãn. Nhãn đúng là 'đáp án mẫu' để máy học phân biệt táo/cam.":
        "Đúng "+okN+"/6 nhãn. Quả nhỏ đỏ/xanh là táo, quả to màu cam là cam — gắn lại các quả sai."; }
    else if(k==="overfit"){ ok=pick===1;
      msg=ok?"<b>Đạt!</b> Ranh giới đơn giản đoán điểm mới ổn định; đường học thuộc ôm từng điểm cũ nên gặp điểm mới là lúng túng.":
        "Đường ngoằn ngoèo đúng 100% điểm đã học nhưng đó là học thuộc — điểm mới rơi vào vùng uốn éo sẽ bị đoán sai."; }
    else if(k==="recommend"){ ok=pick===1;
      msg=ok?"<b>Đạt!</b> Gợi ý dựa trên dữ liệu: bạn cùng gu phiêu lưu đọc nhiều 'Đảo giấu vàng' (92% khớp gu).":
        "Gợi ý phải theo gu đã có dữ liệu: An thích phiêu lưu, nhóm cùng gu đọc gì nhiều nhất?"; }
    else if(k==="human"){ ok=pick===1;
      msg=ok?"<b>Đạt!</b> Máy gợi ý, người quyết định: kiểm tra lí do trước khi xóa ai khỏi danh sách — 14% gợi ý cần xem lại/sai.":
        "Không giao quyết định quan trọng cho máy một mình, cũng không bỏ máy hẳn: người kiểm tra rồi mới chốt."; }
    else if(k==="bias"){ ok=added&&acc.pct>=90;
      msg=!added?"Mẫu huấn luyện đang thiếu một lớp (mèo đen/cam lớn bị ghi nhãn sai thành táo) — bổ sung ví dụ còn thiếu trước.":
        ok?"<b>Đạt!</b> Mẫu cân bằng lại, độ đúng "+fmt(acc.pct)+"%. Thiên kiến trong mẫu làm mô hình thiên kiến theo.":
        "Đã bổ sung mẫu; kéo ranh giới về giữa hai nhóm (khoảng 50) để độ đúng ≥90%."; }
    else if(k==="quality"){ ok=fixedLabels&&acc.pct>=90;
      msg=!fixedLabels?"Còn 2 nhãn sai trong dữ liệu học — mô hình học sai theo, độ đúng chỉ "+fmt(acc.pct)+"%. Sửa nhãn trước.":
        ok?"<b>Đạt!</b> Sửa nhãn xong độ đúng lên "+fmt(acc.pct)+"%. Dữ liệu tốt, mô hình tốt.":
        "Nhãn đã sạch; kéo ranh giới về khoảng 50 để độ đúng ≥90%."; }
    else{ ok=acc.pct>=90;
      msg=ok?"<b>Đạt!</b> Ranh giới tại "+boundary+" phân loại đúng "+acc.ok+"/"+acc.n+" điểm ("+fmt(acc.pct)+"%)"+
        (k==="validate"?" trên tập kiểm chứng máy chưa từng học — đó mới là độ đúng thật.":"."):
        "Độ đúng mới "+fmt(acc.pct)+"% ("+acc.ok+"/"+acc.n+"). Kéo ranh giới về khoảng trống giữa hai nhóm màu."; }
    mood=ok?"happy":"warn"; read.set(3,ok?"ĐẠT":"CHƯA ĐẠT"); draw();
    if(ok)st.svg.innerHTML+=confetti(360,130);
    fb.set(ok?"good":"warn",msg);
  });
  resetB.addEventListener("click",function(){ boundary=50; clusters=3; labeled={};
    fixedLabels=false; added=false; pick=-1; mood="normal"; if(ps)ps.set(-1);
    draw(); fb.set("info","Đã đặt lại sa bàn mô hình."); });
  el.appendChild(h("p",null,ctl.children.length?"<b>Kéo đường ranh giới</b> chia hai nhóm; điểm ✕ là điểm máy đoán sai, độ đúng tính thật.":
    "<b>Quan sát dữ liệu trên hình</b> rồi thao tác/chọn đáp án và kiểm chứng."));
  el.appendChild(st.wrap); if(ctl.children.length)el.appendChild(ctl);
  el.appendChild(extra); el.appendChild(read.el);
  el.appendChild(btnRow(checkB,resetB)); el.appendChild(fb.el);
  draw();
};

/* ---------- 9 · privacy: dữ liệu cá nhân, ẩn danh, chia sẻ, quyền xem, dấu vết, số giả ---------- */
M.privacy=function(el,ctx){
  var k=kind(ctx,"anon"),fb=feedback(),st=stage(760,390,"Sa bàn riêng tư dữ liệu");
  var read=stats([["—","Mục đang chia sẻ"],["—","Điểm rủi ro"],["—","Trạng thái"]]);
  var pick=-1,mood="normal";
  /* trường dữ liệu: [tên, cá nhân?, rủi ro khi lộ] */
  var FIELDS=[["Họ tên đầy đủ",1,30],["Địa chỉ nhà",1,35],["Số điện thoại",1,30],
    ["Ảnh khuôn mặt",1,25],["Điểm từng bạn",1,20],["Môn yêu thích (tổng lớp)",0,2],
    ["Số bạn trong lớp",0,0],["Biểu đồ tổng không tên",0,1]];
  var shared={};
  FIELDS.forEach(function(f,i){ shared[i]=k==="personal"?false:true; });
  if(k==="consent")FIELDS.forEach(function(f,i){ shared[i]=i>=5; });
  var extra=h("div");
  var chipRow=h("div","dv-chiprow");
  function renderChips(){
    chipRow.innerHTML="";
    FIELDS.forEach(function(f,i){ var c=btn((shared[i]?"👁 ":"🔒 ")+f[0],"");
      c.className="dv-chip"+(shared[i]?(f[1]?" danger on":" on"):"");
      c.addEventListener("click",function(){ shared[i]=!shared[i]; renderChips(); draw(); });
      chipRow.appendChild(c); });
  }
  var opts=null,q="";
  if(k==="share"){ q="Muốn khoe thành tích lớp lên mạng, cách nào an toàn?";
    opts=["Đăng bảng điểm từng bạn kèm họ tên","Đăng biểu đồ tổng của lớp, không tên từng bạn","Đăng cả địa chỉ nhà của bạn giỏi nhất"]; }
  if(k==="protect"){ q="Bảo vệ tệp dữ liệu lớp tốt nhất bằng cách nào?";
    opts=["Đặt tên tệp thật khó đoán","Mật khẩu mạnh + khóa màn hình khi rời máy","Để tệp ở màn hình chính cho tiện"]; }
  if(k==="backup"){ q="Sao lưu dữ liệu lớp đúng cách là?";
    opts=["Một bản duy nhất trong máy","Hai bản ở hai nơi khác nhau (máy + USB/Drive)","Chụp màn hình rồi xóa tệp gốc"]; }
  if(k==="access"){ q="Ai được xem điểm chi tiết từng bạn?";
    opts=["Cả trường và người lạ trên mạng","Giáo viên và chính bạn đó","Chỉ bạn ngồi cạnh"]; }
  if(k==="footprint"){ q="Điều nào để lại dấu vết số của em?";
    opts=["Tìm kiếm, bấm thích, đăng ảnh","Đọc sách giấy ở thư viện","Chơi đá bóng sân trường"]; }
  if(k==="fake"){ q="Biểu đồ nào dùng số liệu giả/gây hiểu lầm?";
    opts=["Cột trục bắt đầu từ 0, ghi rõ nguồn","Cột trục cắt từ 90, không ghi nguồn, mẫu chỉ hỏi 3 bạn","Đường ghi rõ đơn vị và ngày đo"]; }
  if(k==="ethics"){ q="Dùng dữ liệu lớp thế nào là tử tế?";
    opts=["Xếp hạng công khai để bạn điểm thấp xấu hổ","Tìm bạn cần giúp đỡ để kèm cặp, giữ kín điểm từng bạn","Bán danh sách lớp cho quảng cáo"]; }
  var ps=null;
  if(opts){ ps=seg(opts,function(i){ pick=i; },-1);
    extra.appendChild(h("p",null,"<b>"+esc(q)+"</b>")); extra.appendChild(ps.el); }
  var checkB=btn("✓ Kiểm chứng","primary"),resetB=btn("↺ Đặt lại");
  function risk(){ var r=0; FIELDS.forEach(function(f,i){ if(shared[i])r+=f[2]; }); return Math.min(100,r); }
  function draw(){
    var r=risk(),col=r<=10?"#16a34a":r<=45?"#d97706":"#dc2626";
    var g="<text x='24' y='38' class='dv-title'>"+esc((ctx.node&&ctx.node.title)||"Riêng tư dữ liệu")+"</text>"+
      "<text x='24' y='64' class='dv-label'>Bấm từng trường để bật/tắt chia sẻ — điểm rủi ro tính thật</text>";
    /* thẻ hồ sơ */
    g+="<rect x='70' y='100' width='380' height='240' rx='20' fill='var(--surface2,#e8f4ee)' stroke='var(--border,#cfe3d8)' stroke-width='3'/>";
    FIELDS.forEach(function(f,i){ var y=132+i*27,on=shared[i];
      g+="<text x='94' y='"+y+"' class='dv-label'>"+(on?"👁":"🔒")+"</text>"+
         "<text x='128' y='"+y+"' class='dv-big' fill='"+(on&&f[1]?"#dc2626":"var(--text,#12332a)")+"'>"+
         esc(k==="anon"&&!on?f[0]+" → mã HS-••":f[0])+"</text>"+
         "<text x='428' y='"+y+"' text-anchor='end' class='dv-label'>"+(on?"đang lộ":"đã khóa")+"</text>"; });
    /* đồng hồ rủi ro */
    var cx=590,cy=250,rr=92,a=Math.PI*(1-r/100);
    g+="<path d='M"+(cx-rr)+" "+cy+" A"+rr+" "+rr+" 0 0 1 "+(cx+rr)+" "+cy+"' fill='none' stroke='var(--border,#d8e8de)' stroke-width='26'/>"+
       "<path d='M"+(cx-rr)+" "+cy+" A"+rr+" "+rr+" 0 0 1 "+(cx+Math.cos(a)*rr).toFixed(0)+" "+(cy-Math.sin(a)*rr).toFixed(0)+
       "' fill='none' stroke='"+col+"' stroke-width='26' stroke-linecap='round'/>"+
       "<text x='"+cx+"' y='"+(cy-22)+"' text-anchor='middle' font-size='44' font-weight='800' fill='"+col+"'>"+r+"</text>"+
       "<text x='"+cx+"' y='"+(cy+6)+"' text-anchor='middle' class='dv-label'>điểm rủi ro</text>"+
       mascotAt(592,372,.26,{mood:r>45?"warn":mood});
    if(r>45)g+=warnBadge(120,96,"lộ dữ liệu cá nhân!");
    st.svg.innerHTML=g;
    var nShared=FIELDS.filter(function(f,i){return shared[i];}).length;
    read.set(0,nShared+"/"+FIELDS.length); read.set(1,r+"/100");
    read.set(2,r<=10?"an toàn":r<=45?"cần rà lại":"nguy hiểm");
  }
  checkB.addEventListener("click",function(){ done(ctx);
    var ok=false,msg="",r=risk();
    if(opts){ var correct=k==="footprint"?0:1; ok=pick===correct&&r<=45;
      msg=pick<0?"Hãy chọn một đáp án trước.":
        ok?"<b>Đạt!</b> Lựa chọn đúng và điểm rủi ro chia sẻ đang ở mức "+r+"/100 — an toàn.":
        pick!==correct?"Lựa chọn chưa an toàn/đúng. Nghĩ về hậu quả: ai xem được, lộ thông tin của ai, có xin phép chưa?":
        "Đáp án đúng nhưng thẻ hồ sơ đang lộ quá nhiều (rủi ro "+r+"/100). Khóa bớt trường cá nhân rồi kiểm chứng lại."; }
    else if(k==="personal"){
      var marked=FIELDS.filter(function(f,i){return shared[i];});
      ok=marked.length===5&&marked.every(function(f){return f[1];});
      msg=ok?"<b>Đạt!</b> Đánh dấu đúng 5 trường dữ liệu cá nhân; số tổng của lớp không phải dữ liệu cá nhân.":
        "Bấm chọn đúng các trường là <b>dữ liệu cá nhân</b> (nhận diện được một bạn cụ thể): họ tên, địa chỉ, điện thoại, ảnh mặt, điểm từng bạn."; }
    else if(k==="anon"||k==="consent"){
      var leak=FIELDS.filter(function(f,i){return shared[i]&&f[1];}).length;
      var kept=FIELDS.filter(function(f,i){return shared[i]&&!f[1];}).length;
      ok=leak===0&&kept>=2;
      msg=ok?"<b>Đạt!</b> Không còn trường cá nhân nào lộ, vẫn chia sẻ được số liệu tổng của lớp (rủi ro "+r+"/100). "+
        (k==="anon"?"Thay tên bằng mã HS-•• là ẩn danh.":"Chỉ dùng phần đã được đồng ý."):
        leak?"Còn "+leak+" trường cá nhân đang lộ — khóa hết chúng, chỉ giữ số liệu tổng không tên.":
        "Khóa hết thì không còn gì để chia sẻ: giữ lại ít nhất 2 mục tổng của lớp (không cá nhân)."; }
    mood=ok?"happy":"warn"; draw(); if(ok)st.svg.innerHTML+=confetti(360,120);
    fb.set(ok?"good":"warn",msg);
  });
  resetB.addEventListener("click",function(){ pick=-1; mood="normal"; if(ps)ps.set(-1);
    FIELDS.forEach(function(f,i){ shared[i]=k==="personal"?false:true; });
    if(k==="consent")FIELDS.forEach(function(f,i){ shared[i]=i>=5; });
    renderChips(); draw(); fb.set("info","Đã đặt lại thẻ hồ sơ gốc."); });
  el.appendChild(h("p",null,k==="personal"?"<b>Bấm chọn</b> các trường là dữ liệu cá nhân trong thẻ hồ sơ.":
    "<b>Bấm từng trường</b> để khóa/mở chia sẻ, nhìn điểm rủi ro, rồi trả lời câu hỏi chốt."));
  el.appendChild(st.wrap); el.appendChild(chipRow); el.appendChild(extra);
  el.appendChild(read.el); el.appendChild(btnRow(checkB,resetB)); el.appendChild(fb.el);
  renderChips(); draw();
};

/* ---------- 10 · survey: đếm quan sát, khảo sát, chọn mẫu, thiên lệch, cảm biến, đơn vị ---------- */
M.survey=function(el,ctx){
  var P=pp(ctx),k=kind(ctx,"count"),fb=feedback(),st=stage(760,400,"Sa bàn thu thập dữ liệu");
  var labels=(P.labels||["Đi bộ","Xe đạp","Xe máy"]).slice();
  var truth=(P.truth||[11,8,5]).slice(),unit=P.unit||"bạn";
  var counts=labels.map(function(){return 0;});
  var read=stats([["—","Đã đếm"],["—","Mục tiêu"],["—","Nhóm đông nhất"],["—","Tỉ lệ nhóm đầu"]]);
  var pick=-1,mood="normal",sampleN=30,method=0,sensorRun=false,unitAns={};
  var extra=h("div"),ctl=h("div","dv-controls");
  if(k==="count"||k==="survey"){
    var row=h("div","dv-chiprow");
    labels.forEach(function(lb,i){ var c=btn("＋ Đếm: "+lb,""); c.className="dv-chip";
      c.addEventListener("click",function(){ done(ctx);
        if(counts[i]<truth[i])counts[i]++;
        else fb.set("warn","Nhóm "+esc(lb)+" đã đếm đủ "+truth[i]+" "+unit+" thật — đếm nữa là đếm trùng!");
        draw(); });
      row.appendChild(c); });
    extra.appendChild(row);
  }
  if(k==="sample"||k==="bias"){
    var ss=slider("Cỡ mẫu hỏi ý kiến",10,200,30,10,"bạn");
    ss.input.addEventListener("input",function(){ sampleN=+ss.input.value; draw(); });
    ctl.appendChild(ss.wrap);
    if(k==="bias"){ var sm=seg(["Chỉ hỏi đội bóng đá","Hỏi ngẫu nhiên cả trường"],
      function(i){ method=i; draw(); },0); extra.appendChild(sm.el); }
  }
  if(k==="sensor"){ var sb2=btn("📡 Chạy cảm biến cổng 1 phút","primary");
    sb2.addEventListener("click",function(){ done(ctx); sensorRun=true; draw();
      fb.set("info","Cảm biến đếm xong. So số máy đếm với số thật phía dưới rồi kiểm chứng."); });
    extra.appendChild(btnRow(sb2)); }
  var UNITQ=[["1,35 m","135 cm"],["86 cm","86 cm"],["1,2 m","120 cm"],["95 cm","95 cm"]];
  if(k==="unit"){ UNITQ.forEach(function(q,i){ var row2=h("div","dv-chiprow");
      row2.appendChild(h("b",null,"Chiều cao cây "+(i+1)+": "+q[0]+" = "));
      [q[1],q[0].replace(",",""),"13,5 cm"].filter(function(v,j,a){return a.indexOf(v)===j;})
      .forEach(function(opt){ var c=btn(opt,""); c.className="dv-chip";
        c.addEventListener("click",function(){ unitAns[i]=opt;
          row2.querySelectorAll(".dv-chip").forEach(function(x){x.classList.toggle("on",x.textContent===opt);});
          draw(); });
        row2.appendChild(c); });
      extra.appendChild(row2); }); }
  var opts=null,q="";
  if(k==="question"){ q="Câu hỏi khảo sát đọc sách nào tốt nhất?";
    opts=["Bạn có thích đọc sách không? (ai cũng nói có)","Tuần qua bạn đọc bao nhiêu quyển sách? 0 · 1 · 2 · từ 3 trở lên",
      "Bạn đọc sách giỏi nhất lớp đúng không?"]; }
  if(k==="source"){ q="Muốn biết số học sinh toàn trường, nguồn nào đáng tin nhất?";
    opts=["Đoán theo cảm giác","Sổ quản lí học sinh của nhà trường","Hỏi một bạn lớp bên"]; }
  if(k==="ethics"){ q="Câu nào được phép hỏi trong khảo sát lớp?";
    opts=["Nhà bạn giàu hay nghèo?","Bạn thích môn học nào nhất?","Mật khẩu điện thoại của bố mẹ bạn là gì?"]; }
  if(k==="record"){ q="Ghi nhiệt độ sân trường đúng cách là?";
    opts=["Chiều về nhà nhớ lại rồi ghi","Ghi ngay lúc đo, kèm giờ đo","Chỉ ghi ngày nóng nhất"]; }
  var ps=null;
  if(opts){ ps=seg(opts,function(i){ pick=i; },-1);
    extra.appendChild(h("p",null,"<b>"+esc(q)+"</b>")); extra.appendChild(ps.el); }
  var checkB=btn("✓ Kiểm chứng","primary"),resetB=btn("↺ Đặt lại");
  /* tỉ lệ thật thích thể thao 45%; mẫu thiên lệch cho ~92%; sai số mẫu ~ 1/sqrt(n) */
  function estimate(){
    if(k==="bias")return method===0?92:45+(sampleN>=60?3:9);
    return 45+Math.round(50/Math.sqrt(sampleN));
  }
  function draw(){
    var base=326,left=90,right=606,top=110,g="";
    g+="<text x='24' y='38' class='dv-title'>"+esc((ctx.node&&ctx.node.title)||"Thu thập dữ liệu")+"</text>";
    if(k==="count"||k==="survey"){
      var mx=Math.max.apply(null,truth)*1.2,slot=(right-left)/labels.length;
      g+="<text x='24' y='64' class='dv-label'>Bấm nút đếm từng lượt quan sát/phiếu thật</text>";
      labels.forEach(function(lb,i){ var x=left+slot*i+slot*0.16,bw=slot*0.68;
        var bh=counts[i]/mx*(base-top),th=truth[i]/mx*(base-top);
        g+="<rect x='"+x+"' y='"+(base-th)+"' width='"+bw+"' height='"+th+"' rx='9' fill='none' stroke='"+PALETTE[i]+"' stroke-width='3' stroke-dasharray='7 6'/>"+
           "<rect x='"+x+"' y='"+(base-bh)+"' width='"+bw+"' height='"+bh+"' rx='9' fill='"+PALETTE[i]+"'/>"+
           "<text x='"+(x+bw/2)+"' y='"+(base-bh-12)+"' text-anchor='middle' class='dv-big'>"+counts[i]+"</text>"+
           "<text x='"+(x+bw/2)+"' y='"+(base+28)+"' text-anchor='middle' class='dv-label'>"+esc(lb)+"</text>"; });
      read.set(0,fmt(sum(counts))+" "+unit); read.set(1,fmt(sum(truth))+" "+unit);
      var mi=counts.indexOf(Math.max.apply(null,counts));
      read.set(2,sum(counts)?labels[mi]:"—");
      read.set(3,sum(counts)?fmt(counts[0]/sum(counts)*100)+"%":"—");
    }else if(k==="sample"||k==="bias"){
      var est=estimate();
      g+="<text x='24' y='64' class='dv-label'>Tỉ lệ thật thích thể thao toàn trường: 45%</text>";
      [["Ước lượng từ mẫu",est,"#e11d48"],["Tỉ lệ thật",45,"#0e9f6e"]].forEach(function(row,i){
        var y=150+i*96;
        g+="<text x='"+left+"' y='"+(y+8)+"' class='dv-big'>"+row[0]+"</text>"+
           "<rect x='300' y='"+(y-26)+"' width='320' height='44' rx='13' fill='var(--surface2,#e8f4ee)'/>"+
           "<rect x='300' y='"+(y-26)+"' width='"+(320*row[1]/100)+"' height='44' rx='13' fill='"+row[2]+"'/>"+
           "<text x='604' y='"+(y+4)+"' text-anchor='end' class='dv-big' fill='#fff'>"+row[1]+"%</text>"; });
      g+="<text x='"+left+"' y='330' class='dv-label'>"+(k==="bias"?(method===0?"Mẫu chỉ gồm đội bóng đá — thiên lệch!":"Mẫu ngẫu nhiên cả trường"):
        "Mẫu càng lớn, ước lượng càng sát tỉ lệ thật")+" · n = "+sampleN+" bạn</text>";
      read.set(0,fmt(sampleN)+" bạn"); read.set(1,"≥60 bạn");
      read.set(2,est+"% ước lượng"); read.set(3,"lệch "+Math.abs(est-45)+" điểm %");
    }else if(k==="sensor"){
      var real=48,mach=sensorRun?46:0;
      g+="<text x='24' y='64' class='dv-label'>Cảm biến cổng đếm lượt qua; hai bạn đi sát nhau máy đếm thành một</text>";
      [["Số thật (đếm tay)",real,"#0e9f6e"],["Cảm biến đếm",mach,"#0284c7"]].forEach(function(row,i){
        var y=150+i*96;
        g+="<text x='"+left+"' y='"+(y+8)+"' class='dv-big'>"+row[0]+"</text>"+
           "<rect x='320' y='"+(y-26)+"' width='300' height='44' rx='13' fill='var(--surface2,#e8f4ee)'/>"+
           "<rect x='320' y='"+(y-26)+"' width='"+(300*row[1]/60)+"' height='44' rx='13' fill='"+row[2]+"'/>"+
           "<text x='604' y='"+(y+4)+"' text-anchor='end' class='dv-big' fill='#fff'>"+row[1]+"</text>"; });
      read.set(0,sensorRun?"46 lượt":"chưa chạy"); read.set(1,"48 lượt thật");
      read.set(2,sensorRun?"thiếu 2":"—"); read.set(3,sensorRun?"lệch 4,2%":"—");
    }else{
      g+="<text x='24' y='64' class='dv-label'>Đọc tình huống và chọn cách thu thập đúng</text>";
      for(var i=0;i<5;i++){ var x=130+i*104,hgt=70+((i*37)%90);
        g+="<rect x='"+x+"' y='"+(base-hgt)+"' width='64' height='"+hgt+"' rx='10' fill='"+PALETTE[i]+"'/>"; }
      g+="<line x1='"+left+"' y1='"+base+"' x2='"+right+"' y2='"+base+"' class='dv-axis'/>";
      read.set(0,"—"); read.set(1,"—"); read.set(2,"—"); read.set(3,"—");
      if(k==="unit"){ var okN=UNITQ.filter(function(q2,i2){return unitAns[i2]===q2[1];}).length;
        read.set(0,okN+"/4 đúng"); read.set(1,"4/4"); }
    }
    g+=mascotAt(700,368,.30,{mood:mood,eyeDx:-3});
    st.svg.innerHTML=g;
  }
  checkB.addEventListener("click",function(){ done(ctx);
    var ok=false,msg="";
    if(k==="count"||k==="survey"){
      ok=sum(counts)===sum(truth);
      msg=ok?"<b>Đạt!</b> Đếm đủ "+sum(truth)+" "+unit+": "+labels.map(function(lb,i){return lb+" "+counts[i];}).join(" · ")+
        ". Nhóm đông nhất là "+labels[truth.indexOf(Math.max.apply(null,truth))]+".":
        "Mới đếm "+sum(counts)+"/"+sum(truth)+" "+unit+". Đếm tiếp từng nhóm cho đủ lượt quan sát/phiếu."; }
    else if(k==="sample"){ var est=estimate(); ok=sampleN>=60&&Math.abs(est-45)<8;
      msg=ok?"<b>Đạt!</b> Mẫu ngẫu nhiên "+sampleN+" bạn cho ước lượng "+est+"%, lệch tỉ lệ thật 45% chỉ "+Math.abs(est-45)+
        " điểm % — không cần hỏi hết 708 bạn.":
        "Mẫu "+sampleN+" bạn còn nhỏ: ước lượng "+est+"% lệch "+Math.abs(est-45)+" điểm %. Kéo mẫu lên ≥60 bạn."; }
    else if(k==="bias"){ ok=method===1;
      msg=ok?"<b>Đạt!</b> Hỏi ngẫu nhiên cả trường cho ước lượng "+estimate()+"% sát tỉ lệ thật 45%. Chỉ hỏi đội bóng đá cho 92% — thiên lệch mẫu.":
        "Ước lượng 92% là giả tạo: mẫu chỉ gồm đội bóng đá, ai cũng thích thể thao. Đổi sang hỏi ngẫu nhiên cả trường."; }
    else if(k==="sensor"){ ok=sensorRun;
      msg=ok?"<b>Đạt!</b> Cảm biến đếm 46 so với thật 48: thiếu 2 lượt đi sát nhau, sai lệch 4,2% (&lt;5%). Máy đếm nhanh nhưng cần hiểu sai số của nó.":
        "Bấm chạy cảm biến trước rồi so với số đếm tay."; }
    else if(k==="unit"){ var okN=UNITQ.filter(function(q2,i2){return unitAns[i2]===q2[1];}).length;
      ok=okN===4;
      msg=ok?"<b>Đạt!</b> 1,35 m = 135 cm · 1,2 m = 120 cm — cùng đơn vị cm mới so sánh chiều cao cây được.":
        "Đúng "+okN+"/4. Nhớ: 1 m = 100 cm, nhân số mét với 100."; }
    else{ var correct=k==="question"?1:k==="source"?1:k==="ethics"?1:1;
      ok=pick===correct;
      msg=pick<0?"Hãy chọn một đáp án trước.":
        ok?"<b>Đạt!</b> "+(k==="question"?"Câu hỏi rõ một ý, có lựa chọn đếm được — dữ liệu thu về dùng được ngay.":
          k==="source"?"Sổ quản lí của trường là nguồn chính thức, cập nhật — đáng tin hơn đoán hay hỏi một người.":
          k==="ethics"?"Chỉ hỏi điều cần thiết, không xâm phạm riêng tư của bạn. Xin phép trước khi thu thập.":
          "Ghi ngay lúc đo kèm giờ đo: dữ liệu trung thực, không phụ thuộc trí nhớ."):
        "Lựa chọn đó làm dữ liệu lệch/không dùng được hoặc xâm phạm riêng tư. Nghĩ lại: câu hỏi rõ chưa, nguồn tin được chưa, có xin phép chưa?"; }
    mood=ok?"happy":"warn"; draw(); if(ok)st.svg.innerHTML+=confetti(360,130);
    fb.set(ok?"good":"warn",msg);
  });
  resetB.addEventListener("click",function(){ counts=labels.map(function(){return 0;});
    pick=-1; mood="normal"; sensorRun=false; unitAns={}; if(ps)ps.set(-1);
    draw(); fb.set("info","Đã đặt lại buổi thu thập."); });
  el.appendChild(h("p",null,"<b>Thu thập dữ liệu thật trên sa bàn</b> rồi kiểm chứng — số đếm/ước lượng tính ngay."));
  el.appendChild(st.wrap); if(ctl.children.length)el.appendChild(ctl);
  el.appendChild(extra); el.appendChild(read.el);
  el.appendChild(btnRow(checkB,resetB)); el.appendChild(fb.el);
  draw();
};

/* ---------- 11 · report: xưởng dữ liệu lớp em — ghi số, vẽ, kết luận có bằng chứng ---------- */
M.report=function(el,ctx){
  var P=pp(ctx),k=kind(ctx,"survey"),fb=feedback(),st=stage(760,400,"Xưởng dữ liệu lớp em");
  var labels=(P.labels||[]).slice(),values=(P.values||[]).slice(),unit=P.unit||"";
  var read=stats([["—","Tổng"],["—","Trung bình"],["—","Cao nhất"],["—","Tỉ lệ cao nhất"]]);
  var pick=-1,mood="normal",recorded=0;
  var extra=h("div");
  var recB=btn("📝 Ghi số liệu mốc tiếp theo","primary");
  recB.addEventListener("click",function(){ done(ctx);
    if(recorded<values.length){ recorded++; draw(); }
    else fb.set("info","Đã ghi đủ "+values.length+" mốc số liệu của dự án."); });
  extra.appendChild(btnRow(recB));
  var mxI=values.indexOf(Math.max.apply(null,values));
  var opts,q="Kết luận nào đúng bằng chứng số liệu?";
  if(k==="electric")opts=["Điện giảm 25% sau khi tiết kiệm","Điện tăng sau khi tiết kiệm","Điện không thay đổi"];
  else if(k==="waste")opts=["Rác tái chế được (nhựa+giấy) chiếm khoảng 47%","Rác hữu cơ ít nhất","Tổng rác là 20 kg"];
  else if(k==="exhibit")opts=["Mỗi biểu đồ có tiêu đề, đơn vị, một thông điệp đúng số liệu",
    "Biểu đồ càng nhiều màu càng tốt, không cần đơn vị","Cắt trục cho cột trông chênh lệch lớn"];
  else opts=[labels[mxI]+" cao/đông nhất với "+values[mxI]+" "+unit,
    labels[0]+" cao/đông nhất","Mọi nhóm bằng nhau"];
  var ps=seg(opts,function(i){ pick=i; },-1);
  extra.appendChild(h("p",null,"<b>"+esc(q)+"</b>")); extra.appendChild(ps.el);
  var checkB=btn("✓ Kiểm chứng báo cáo","primary"),resetB=btn("↺ Đặt lại");
  function draw(){
    var base=326,left=90,right=606,top=110;
    var shown=values.slice(0,recorded);
    var mx=Math.max.apply(null,values)*1.15,slot=(right-left)/values.length;
    var g="<text x='24' y='38' class='dv-title'>"+esc((ctx.node&&ctx.node.title)||"Xưởng dữ liệu")+"</text>"+
      "<text x='24' y='64' class='dv-label'>Ghi từng mốc số liệu ("+recorded+"/"+values.length+") · đơn vị: "+esc(unit)+"</text>";
    labels.forEach(function(lb,i){ var x=left+slot*i+slot*0.16,bw=slot*0.68;
      if(i<recorded){ var bh=values[i]/mx*(base-top);
        g+="<rect x='"+x+"' y='"+(base-bh)+"' width='"+bw+"' height='"+bh+"' rx='9' fill='"+PALETTE[i%8]+"'/>"+
           "<text x='"+(x+bw/2)+"' y='"+(base-bh-12)+"' text-anchor='middle' class='dv-big'>"+values[i]+"</text>";
      }else g+="<rect x='"+x+"' y='"+(base-46)+"' width='"+bw+"' height='46' rx='9' fill='none' stroke='var(--border,#cfe3d8)' stroke-width='3' stroke-dasharray='7 6'/>"+
           "<text x='"+(x+bw/2)+"' y='"+(base-16)+"' text-anchor='middle' class='dv-big'>?</text>";
      g+="<text x='"+(x+bw/2)+"' y='"+(base+28)+"' text-anchor='middle' class='dv-label'>"+esc(lb)+"</text>"; });
    g+="<line x1='"+left+"' y1='"+base+"' x2='"+right+"' y2='"+base+"' class='dv-axis'/>"+
       mascotAt(700,368,.30,{mood:mood,eyeDx:-3});
    st.svg.innerHTML=g;
    read.set(0,shown.length?fmt(sum(shown))+" "+unit:"—");
    read.set(1,shown.length?fmt(mean(shown),1)+" "+unit:"—");
    read.set(2,shown.length?fmt(Math.max.apply(null,shown))+" "+unit:"—");
    read.set(3,shown.length&&sum(shown)?fmt(Math.max.apply(null,shown)/sum(shown)*100)+"%":"—");
  }
  checkB.addEventListener("click",function(){ done(ctx);
    if(recorded<values.length){ fb.set("warn","Chưa ghi đủ số liệu: mới "+recorded+"/"+values.length+
      " mốc. Báo cáo phải đủ dữ liệu trước khi kết luận."); return; }
    if(pick<0){ fb.set("warn","Hãy chọn câu kết luận cho báo cáo."); return; }
    var ok=pick===0; mood=ok?"happy":"warn"; draw();
    if(ok)st.svg.innerHTML+=confetti(360,130);
    var extraMsg=k==="electric"?" (48−36)÷48 = 25% điện giảm mỗi tuần.":
      k==="waste"?" (9+7)÷34 ≈ 47% rác tái chế được.":
      " Tổng "+fmt(sum(values))+" "+unit+", trung bình "+fmt(mean(values),1)+" "+unit+".";
    fb.set(ok?"good":"warn",ok?"<b>Báo cáo đạt!</b> Số liệu đủ, biểu đồ đúng, kết luận khớp bằng chứng."+extraMsg:
      "Kết luận chưa khớp số liệu đã ghi. Đọc lại cột cao nhất và tổng số rồi chọn lại.");
  });
  resetB.addEventListener("click",function(){ recorded=0; pick=-1; mood="normal"; ps.set(-1);
    draw(); fb.set("info","Đã xóa số liệu đã ghi để làm lại dự án."); });
  el.appendChild(h("p",null,"<b>Ghi số liệu từng mốc</b> như làm dự án thật, biểu đồ mọc theo, rồi chốt kết luận có bằng chứng."));
  el.appendChild(st.wrap); el.appendChild(extra); el.appendChild(read.el);
  el.appendChild(btnRow(checkB,resetB)); el.appendChild(fb.el);
  draw();
};

/* Điều phối: băng nhiệm vụ + điều kiện đạt của chính nút, rồi động cơ theo preset/model.
   node.model lạ/thiếu → chart. Preset quyết định chế độ; model trong data chỉ là dự phòng. */
Object.keys(M).forEach(function(key){
  var orig=M[key];
  M[key]=function(el,ctx){
    var v=preset(ctx),code=ctx&&ctx.node&&ctx.node.code;
    if(v&&ctx.node)el.appendChild(h("div","dv-notice info",
      "<b>Nhiệm vụ nút "+esc(code)+" · "+esc(ctx.node.title)+":</b> "+esc(v.t)+
      "<br><b>Điều kiện đạt:</b> "+esc(v.c)));
    var mount=h("div"); el.appendChild(mount);
    orig(mount,ctx);
  };
});
/* Nếu vỏ gọi theo node.model mà preset thuộc động cơ khác, vẫn chạy đúng preset của nút. */
var RAW={}; Object.keys(M).forEach(function(key){ RAW[key]=M[key]; });
Object.keys(M).forEach(function(key){
  M[key]=function(el,ctx){
    var v=preset(ctx);
    if(v&&v.m!==key&&RAW[v.m]){ RAW[v.m](el,ctx); return; }
    RAW[key](el,ctx);
  };
});
window.DATA_MODELS=M;
window.DATAVERSE_MODELS=M;
window.DATA_PRESETS=PRESETS;
})();
