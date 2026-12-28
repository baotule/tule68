/* COSPUTER — mô hình tương tác từng nút (chạy offline, không fetch) */
(function(){
"use strict";
function h(tag, cls, html){ var e=document.createElement(tag); if(cls)e.className=cls; if(html!=null)e.innerHTML=html; return e; }
function fmt(n){ return n.toLocaleString("vi-VN"); }
function slider(label, min, max, val, step, unit){
  var wrap=h("div","ctl");
  var lab=h("label",null,label); var inp=h("input"); inp.type="range";
  inp.min=min; inp.max=max; inp.value=val; inp.step=step||1;
  var out=h("output",null,val+(unit?" "+unit:""));
  inp.addEventListener("input",function(){ out.textContent=inp.value+(unit?" "+unit:""); });
  wrap.appendChild(lab); wrap.appendChild(inp); wrap.appendChild(out);
  return {wrap:wrap, input:inp, out:out};
}
function stats(items){ /* [[value,label],...] returns {el,set(i,v)} */
  var el=h("div","readout"); var vals=[];
  items.forEach(function(it){ var s=h("div","stat"); var b=h("b",null,it[0]); var sp=h("span",null,it[1]);
    s.appendChild(b); s.appendChild(sp); el.appendChild(s); vals.push(b); });
  return {el:el, set:function(i,v){ vals[i].textContent=v; }};
}
function bar(label){
  var wrap=h("div"); var lab=h("div","barlabel","<span>"+label+"</span><span></span>");
  var b=h("div","bar","<i style='width:0%'></i>");
  wrap.appendChild(lab); wrap.appendChild(b);
  return {el:wrap, set:function(pct,txt){ b.firstChild.style.width=Math.min(100,pct)+"%";
    b.className="bar"+(pct>88?" hot":""); lab.lastChild.textContent=txt; }};
}
function seg(options, onPick){
  var el=h("div","seg"); var btns=[];
  options.forEach(function(o,i){ var b=h("button",i===0?"on":"",o);
    b.addEventListener("click",function(){ btns.forEach(function(x){x.className="";}); b.className="on"; onPick(i); });
    btns.push(b); el.appendChild(b); });
  return el;
}
function notice(cls, html){ return h("div","notice "+(cls||""),html); }

var M = {};

/* ---------- Bổ sung 27/12/2026: hình SVG trạng thái thật cho 20 nút còn thiếu ----------
   fig100/svg100/T100/box100/wire100 khai báo ở khối mở rộng 100 nút (hoisted). */
function esc100(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
function cell100(x,y,w,hh,fill,stroke,sw){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+hh+'" rx="12" fill="'+fill+'" stroke="'+(stroke||"#94a3b8")+'" stroke-width="'+(sw||3)+'"/>';}
function track100(x,y,w,hh,frac,fill){var fw=Math.max(0,Math.min(1,frac))*w;
  return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+hh+'" rx="'+(hh/2)+'" class="c100-track"/>'+
  (fw>2?'<rect x="'+x+'" y="'+y+'" width="'+fw.toFixed(1)+'" height="'+hh+'" rx="'+(hh/2)+'" fill="'+fill+'"/>':"");}
function badge100(x,y,w,label,fill){return cell100(x,y,w,40,fill,fill)+T100(x+w/2,y+27,label,"cv-label cv-white");}

/* 2.1 Bit & byte */
M.bits=function(el){
  var stage=h("div","stage"); var bitsEl=h("div","bits"); var state=[0,0,0,0,1,0,1,1];
  var fig=fig100("bits"), nbits=8, curV=0;
  function drawFig(){
    var cells="",sum=[];
    state.forEach(function(b,i){var x=89+i*74,w=Math.pow(2,7-i); if(b)sum.push(w);
      cells+=(b?'<circle cx="'+(x+32)+'" cy="112" r="30" fill="#f59e0b" opacity="0.22"/>':"")+
      cell100(x,78,64,78,b?"#fef3c7":"#e5e7eb",b?"#d97706":"#94a3b8",b?5:3)+
      '<circle cx="'+(x+32)+'" cy="106" r="17" fill="'+(b?"#facc15":"#cbd5e1")+'" stroke="#92400e" stroke-width="3"/>'+
      T100(x+32,146,b,"cv-label cv-dark")+T100(x+32,178,w,"cv-small");});
    var mw=Math.min(38,Math.floor(560/nbits)),mx=380-(mw*nbits+(nbits-1)*4)/2,mini="";
    for(var i=0;i<nbits;i++)mini+=cell100(mx+i*(mw+4),262,mw,32,i<8&&state[i]?"#fde68a":"#e0f2fe","#0284c7",2);
    fig.innerHTML=svg100("Bit và byte — 8 đèn, mỗi đèn 0 hoặc 1",cells+
      T100(380,212,(sum.length?sum.join(" + ")+" = ":"")+"<tspan class=\"cv-big2\">"+curV+"</tspan> (thập phân)","cv-label")+
      T100(380,248,"Dãy "+nbits+" bit đếm được 2^"+nbits+" = "+fmt(Math.pow(2,nbits))+" giá trị","cv-label")+mini,
      "Bấm đèn để đổi bit; kéo số bit để xem dãy dài hơn đếm được bao nhiêu");
  }
  var st=stats([["0","Giá trị thập phân"],["8 bit = 1 byte","Độ dài dãy"],["256","Số giá trị đếm được"]]);
  var btns=[];
  function render(){
    var v=0; state.forEach(function(b,i){ v=v*2+b; btns[i].className="bit"+(b?" on":"");
      btns[i].firstChild.textContent=b; });
    st.set(0,fmt(v)); curV=v; drawFig();
  }
  state.forEach(function(b,i){
    var btn=h("button","bit","<span>"+b+"</span><small>"+Math.pow(2,7-i)+"</small>");
    btn.setAttribute("aria-label","Bit thứ "+(i+1));
    btn.addEventListener("click",function(){ state[i]=state[i]?0:1; render(); });
    btns.push(btn); bitsEl.appendChild(btn);
  });
  stage.appendChild(h("p",null,"<b>Bấm vào từng đèn bit</b> để bật (1) hoặc tắt (0). Số nhỏ dưới đèn là giá trị của vị trí đó."));
  stage.appendChild(bitsEl); stage.appendChild(st.el);
  var ctl=h("div","controls"); var s=slider("Số bit của dãy",1,16,8,1,"bit");
  var note=notice("","8 bit ghép thành <b>1 byte</b> — đơn vị đếm dung lượng quen thuộc nhất.");
  s.input.addEventListener("input",function(){ var n=+s.input.value; nbits=n; drawFig();
    st.set(1,n+" bit"+(n===8?" = 1 byte":"")); st.set(2,fmt(Math.pow(2,n)));
    note.innerHTML=n!==8?"Dãy đèn vẫn là <b>8 bit mẫu</b> để bấm; thanh kéo cho biết nếu dãy dài <b>"+n+" bit</b> thì đếm được <b>"+fmt(Math.pow(2,n))+"</b> giá trị.":n===8?"8 bit ghép thành <b>1 byte</b> — đơn vị đếm dung lượng quen thuộc nhất.":
      "Với <b>"+n+" bit</b>, đếm được <b>"+fmt(Math.pow(2,n))+"</b> giá trị khác nhau (2<sup>"+n+"</sup>). Thêm 1 bit là gấp đôi!";
  });
  ctl.appendChild(s.wrap); el.appendChild(fig); el.appendChild(stage); el.appendChild(ctl); el.appendChild(note); render();
};

/* 2.2 Mã chữ */
M.charcode=function(el){
  var stage=h("div","stage"); var fig=fig100("charcode");
  var inp=h("input","txtin"); inp.type="text"; inp.value="Xin chào COSPUTER!"; inp.maxLength=40;
  inp.setAttribute("aria-label","Gõ chữ để xem mã");
  var st=stats([["0","Kí tự"],["0 byte","Dung lượng UTF-8"],["0","Bit"]]);
  var tbl=h("table","codes","<thead><tr><th>Kí tự</th><th>Mã thập phân</th><th>Mã nhị phân</th><th>Byte UTF-8</th></tr></thead><tbody></tbody>");
  function render(){
    var chars=Array.from(inp.value); var bytes=0; var rows="";
    chars.slice(0,24).forEach(function(c){ var cp=c.codePointAt(0);
      var b=cp<128?1:cp<2048?2:cp<65536?3:4; bytes+=b;
      rows+="<tr><td>"+(c===" "?"(dấu cách)":c)+"</td><td>"+cp+"</td><td>"+cp.toString(2)+"</td><td>"+b+"</td></tr>"; });
    chars.slice(24).forEach(function(c){ var cp=c.codePointAt(0); bytes+=cp<128?1:cp<2048?2:cp<65536?3:4; });
    tbl.querySelector("tbody").innerHTML=rows||"<tr><td colspan='4'>Hãy gõ vài chữ…</td></tr>";
    var tiles="",show=chars.slice(0,9),tw=72,tx=380-(show.length*tw+(show.length-1)*6)/2;
    var bcol=["#16a34a","#d97706","#7c3aed","#dc2626"];
    show.forEach(function(c,i){var cp=c.codePointAt(0),b=cp<128?1:cp<2048?2:cp<65536?3:4,x=tx+i*(tw+6),blocks="";
      for(var k=0;k<b;k++)blocks+=cell100(x+tw/2-b*11+k*22,196,18,18,bcol[b-1],bcol[b-1],1);
      tiles+=cell100(x,82,tw,140,"#e0f2fe","#0284c7",3)+
      T100(x+tw/2,126,c===" "?"(cách)":esc100(c),c===" "?"cv-small cv-dark":"cv-big c100-big2 cv-dark")+
      T100(x+tw/2,156,"mã "+cp,"cv-small cv-dark")+blocks+
      T100(x+tw/2,238,b+" byte","cv-small cv-dark");});
    fig.innerHTML=svg100("Mã chữ — mỗi kí tự là một mã số",
      (show.length?tiles:T100(380,160,"Hãy gõ vài chữ để xem mã của chúng","cv-label"))+
      (chars.length>9?T100(380,268,"… và "+(chars.length-9)+" kí tự nữa (bảng dưới hiện 24 kí tự đầu)","cv-caption"):"")+
      T100(380,296,"Tổng: "+chars.length+" kí tự · "+bytes+" byte UTF-8 · "+fmt(bytes*8)+" bit","cv-label"),
      "Ô xanh 1 byte (không dấu) · ô vàng 2 byte (chữ có dấu tiếng Việt)");
    st.set(0,chars.length); st.set(1,bytes+" byte"); st.set(2,fmt(bytes*8));
  }
  inp.addEventListener("input",render);
  stage.appendChild(h("p",null,"<b>Gõ thử một câu</b> (có dấu cũng được) và xem máy tính lưu nó thành những mã số nào:"));
  stage.appendChild(h("div",null,"")).appendChild(inp);
  stage.appendChild(st.el);
  var wrap=h("div","stage"); wrap.appendChild(tbl);
  el.appendChild(fig); el.appendChild(stage); el.appendChild(wrap);
  el.appendChild(notice("","Chữ không dấu tốn <b>1 byte</b>, chữ có dấu tiếng Việt thường tốn <b>2 byte</b> trong UTF-8. Đó là lí do tệp tiếng Việt nặng hơn một chút so với tiếng Anh cùng độ dài."));
  render();
};

/* 2.3 Điểm ảnh */
M.pixels=function(el){
  var stage=h("div","stage");
  var cv=h("canvas","pix"); cv.width=480; cv.height=300;
  var st=stats([["0","Điểm ảnh"],["0 KB","Dung lượng ảnh thô"],["0","Màu tối đa"]]);
  var colors=24, res=24;
  function draw(){
    var w=Math.min(res,480), hh=Math.round(w*0.625);
    var off=document.createElement("canvas"); off.width=w; off.height=hh;
    var c=off.getContext("2d");
    for(var y=0;y<hh;y++)for(var x=0;x<w;x++){
      var sky=y<hh*0.62;
      var sun=Math.hypot(x-w*0.78,y-hh*0.24)<w*0.11;
      var hill=y>hh*0.62+Math.sin(x/w*6.28)*hh*0.06;
      var col;
      if(sun)col="#fbbf24"; else if(hill)col=(x+y)%7===0?"#059669":"#10b981";
      else col=y<hh*0.3?"#38bdf8":"#7dd3fc";
      if(colors===1)col=(sun||hill)?"#111827":"#f9fafb";
      else if(colors===8){var pal=["#111827","#ef4444","#f59e0b","#facc15","#22c55e","#06b6d4","#3b82f6","#f9fafb"];
        col=sun?pal[3]:hill?pal[4]:(y<hh*0.3?pal[6]:pal[5]);}
      c.fillStyle=col; c.fillRect(x,y,1,1);
    }
    var ctx=cv.getContext("2d"); ctx.imageSmoothingEnabled=false;
    ctx.clearRect(0,0,480,300); ctx.drawImage(off,0,0,480,300);
    var px=res*Math.round(res*0.625), bytes=px*colors/8;
    st.set(0,fmt(px)+" ("+w+"×"+hh+")");
    st.set(1,bytes>=1048576?(bytes/1048576).toFixed(2)+" MB":Math.max(1,Math.round(bytes/1024))+" KB");
    st.set(2,colors>=24?"16,7 triệu":fmt(Math.pow(2,colors)));
  }
  stage.appendChild(cv); stage.appendChild(st.el);
  var ctl=h("div","controls");
  var s=slider("Chiều rộng ảnh",8,1920,24,8,"điểm ảnh");
  s.out.textContent="24 điểm ảnh";
  s.input.addEventListener("input",function(){ res=+s.input.value; draw(); });
  ctl.appendChild(s.wrap);
  var row=h("div","btnrow"); row.appendChild(h("b",null,"Số màu mỗi điểm ảnh: "));
  row.appendChild(seg(["1 bit (2 màu)","8 bit (256 màu)","24 bit (16,7 triệu màu)"],function(i){
    colors=[1,8,24][i]; draw(); }));
  /* mặc định chọn 24 bit */
  row.querySelectorAll("button")[2].click();
  el.appendChild(stage); el.appendChild(ctl); el.appendChild(row);
  el.appendChild(notice("","Kéo độ phân giải lên <b>1920</b> như ảnh chụp thật: dung lượng thô vọt lên hàng MB. Ảnh JPEG nén lại nhẹ hơn nhiều nhờ bỏ bớt chi tiết mắt khó nhận ra (xem nút 2.5)."));
  draw();
};

/* 2.4 Âm thanh số */
M.audio=function(el){
  var stage=h("div","stage"); var cv=h("canvas","wave"); cv.width=900; cv.height=150;
  var st=stats([["0","Mẫu đo mỗi giây"],["0 MB","Dung lượng bản thu"],["0","Mức âm lượng"]]);
  var rate=8000, secs=30, bits=16, playing=false, timer=null, phase=0;
  function size(){ var b=rate*secs*bits/8*2;
    st.set(0,fmt(rate)); st.set(1,b>=1048576?(b/1048576).toFixed(2)+" MB":Math.round(b/1024)+" KB");
    st.set(2,fmt(Math.pow(2,bits))); }
  function draw(){
    var ctx=cv.getContext("2d"); ctx.clearRect(0,0,900,150);
    var accent=getComputedStyle(document.documentElement).getPropertyValue("--accent")||"#0e9f6e";
    ctx.strokeStyle=accent; ctx.lineWidth=2; ctx.beginPath();
    for(var x=0;x<900;x++){ var t=x/900*Math.PI*10+phase;
      var y=75+Math.sin(t)*52*Math.sin(x/900*Math.PI); x===0?ctx.moveTo(x,y):ctx.lineTo(x,y); }
    ctx.stroke();
    var dots=Math.min(220,Math.round(rate/200));
    ctx.fillStyle="#f59e0b";
    for(var i=0;i<=dots;i++){ var x2=i/dots*900; var t2=x2/900*Math.PI*10+phase;
      var y2=75+Math.sin(t2)*52*Math.sin(x2/900*Math.PI);
      ctx.beginPath(); ctx.arc(x2,y2,3,0,6.29); ctx.fill(); }
  }
  stage.appendChild(h("p",null,"Đường cong là sóng âm thật; <b>chấm vàng</b> là các lần máy đo mẫu. Đo càng dày, dựng lại càng giống thật."));
  stage.appendChild(cv); stage.appendChild(st.el);
  var ctl=h("div","controls");
  var s1=slider("Tần số lấy mẫu",1000,48000,8000,1000,"Hz");
  var s2=slider("Thời lượng thu",5,180,30,5,"giây");
  s1.input.addEventListener("input",function(){ rate=+s1.input.value; size(); draw(); });
  s2.input.addEventListener("input",function(){ secs=+s2.input.value; size(); });
  ctl.appendChild(s1.wrap); ctl.appendChild(s2.wrap);
  var row=h("div","btnrow"); row.appendChild(h("b",null,"Độ sâu bit: "));
  row.appendChild(seg(["8 bit","16 bit (CD)"],function(i){ bits=i?16:8; size(); }));
  row.querySelectorAll("button")[1].click();
  var play=h("button","btn primary","Chạy sóng âm");
  play.addEventListener("click",function(){
    playing=!playing; play.textContent=playing?"Dừng sóng":"Chạy sóng âm";
    if(playing){ timer=setInterval(function(){ phase+=0.25; draw(); },50); }
    else clearInterval(timer);
  });
  row.appendChild(play);
  el.appendChild(stage); el.appendChild(ctl); el.appendChild(row);
  el.appendChild(notice("","Đĩa CD lấy mẫu <b>44.100 lần/giây, 16 bit, 2 kênh stereo</b>: bài hát 3 phút nặng khoảng 30 MB chưa nén (mô hình đã nhân 2 kênh). MP3 nén mất dữ liệu xuống còn khoảng 3 MB."));
  size(); draw();
};

/* 2.5 Nén dữ liệu */
M.compress=function(el){
  var stage=h("div","stage");
  var pattern="AAAAAAAAAABBBBBCCCCCCCCDDDDDDDDEEEEFFFFFFFFFF";
  var runs=[]; var cur=pattern[0], cnt=1;
  for(var i=1;i<pattern.length;i++){ if(pattern[i]===cur)cnt++; else {runs.push([cur,cnt]);cur=pattern[i];cnt=1;} }
  runs.push([cur,cnt]);
  var orig=h("p",null,"Dữ liệu gốc ("+pattern.length+" kí tự):<br><b style='word-break:break-all'>"+pattern+"</b>");
  var comp=h("p",null,""); comp.style.marginTop="10px";
  var st=stats([[pattern.length+" kí tự","Gốc"],["—","Sau nén"],["—","Tiết kiệm"]]);
  stage.appendChild(orig); stage.appendChild(comp); stage.appendChild(st.el);
  var btn=h("button","btn primary","Nén bằng cách đếm lần lặp");
  btn.addEventListener("click",function(){
    var packed=runs.map(function(r){return r[1]+r[0];}).join(" ");
    comp.innerHTML="Sau nén (số lần lặp + kí tự):<br><b>"+packed+"</b>";
    var n=runs.length*2; st.set(1,n+" kí tự"); st.set(2,Math.round((1-n/pattern.length)*100)+"%");
    btn.disabled=true; btn.textContent="Đã nén — giải nén ra y hệt gốc";
  });
  var ctl=h("div","controls");
  var s=slider("Chất lượng ảnh JPEG",10,100,80,5,"%");
  var note=notice("","Kéo chất lượng xuống thấp: tệp nhẹ đi nhưng ảnh vỡ hạt dần — phần chi tiết đã bỏ <b>không lấy lại được</b>.");
  var qstat=stats([["800 KB","Ảnh gốc"],["—","Sau nén JPEG"],["—","Chi tiết giữ lại"]]);
  function upd(){ var q=+s.input.value; var kb=Math.min(760,Math.round(760*Math.pow(q/100,1.6))+12);
    qstat.set(1,kb+" KB"); qstat.set(2,q>=90?"Gần như nguyên vẹn":q>=60?"Đủ đẹp để xem":"Vỡ hạt rõ"); }
  s.input.addEventListener("input",upd); upd();
  ctl.appendChild(s.wrap);
  el.appendChild(stage);
  var row=h("div","btnrow"); row.appendChild(btn); el.appendChild(row);
  var stage2=h("div","stage"); stage2.appendChild(h("p",null,"<b>Nén mất dữ liệu (JPEG, MP3):</b> bỏ bớt chi tiết để nhẹ hơn nữa."));
  stage2.appendChild(qstat.el); el.appendChild(stage2); el.appendChild(ctl); el.appendChild(note);
};

/* 2.6 Đơn vị dung lượng */
M.units=function(el){
  var stage=h("div","stage"); var fig=fig100("units");
  var st=stats([["—","Byte"],["—","KB"],["—","MB / GB"]]);
  var cap=bar("USB trống 2 GB — chứa được bao nhiêu?");
  stage.appendChild(st.el); stage.appendChild(h("div",null,"")).appendChild(cap.el);
  var ctl=h("div","controls");
  var s=slider("Dung lượng tệp",1,4000,500,10,"MB");
  function upd(){ var mb=+s.input.value;
    st.set(0,fmt(mb*1000000)); st.set(1,fmt(mb*1000)); st.set(2,mb+" MB = "+(mb/1000).toFixed(2).replace(".",",")+" GB");
    cap.set(mb/2000*100, mb<=2000?("Vừa, còn dư "+fmt(2000-mb)+" MB"):"Không vừa, thừa "+fmt(mb-2000)+" MB");
    var frac=Math.min(1,mb/2000),over=mb>2000,side=Math.round(40+86*Math.log10(Math.max(1,mb))/Math.log10(4000));
    var steps=["byte","KB","MB","GB","TB"],ladder="",hi=mb>=1000?3:2;
    steps.forEach(function(u,i){var x=70+i*128,y=252-i*0;
      ladder+=cell100(x,y,104,44,i===hi?"#bbf7d0":"#e5e7eb",i===hi?"#16a34a":"#94a3b8",i===hi?5:3)+
      T100(x+52,y+29,u,"cv-label cv-dark")+(i<4?T100(x+116,y+29,"×1000","cv-small"):"");});
    fig.innerHTML=svg100("Đơn vị dung lượng — tệp có vừa USB 2 GB?",
      cell100(58,108,44,74,"#cbd5e1","#64748b")+cell100(102,92,318,106,"#e5e7eb",over?"#dc2626":"#64748b",4)+
      '<rect x="106" y="96" width="'+(310*frac).toFixed(0)+'" height="98" rx="10" fill="'+(over?"#dc2626":frac>0.85?"#f59e0b":"#16a34a")+'"/>'+
      T100(261,138,"USB 2 GB","cv-label cv-white")+T100(261,166,over?"KHÔNG VỪA — thừa "+fmt(mb-2000)+" MB":"đã dùng "+Math.round(mb/20)+"% · còn dư "+fmt(2000-mb)+" MB","cv-small cv-white")+
      cell100(560-side/2,145-side/2,side,side,"#dbeafe","#2563eb",4)+
      T100(560,152,"TỆP","cv-label cv-dark")+T100(560,232,fmt(mb)+" MB","cv-label")+ladder,
      "Kéo dung lượng tệp hoặc bấm mẫu: hộp tệp to dần, USB đầy dần");
  }
  s.input.addEventListener("input",upd); upd();
  ctl.appendChild(s.wrap);
  var presets=h("div","btnrow");
  [["Ảnh chụp (4 MB)",4],["Bài hát MP3 (4 MB)",4],["Video 1 phút (80 MB)",80],["Phim HD (1.500 MB)",1500],["Trò chơi lớn (4.000 MB)",4000]]
  .forEach(function(p){ var b=h("button","btn",p[0]);
    b.addEventListener("click",function(){ s.input.value=p[1]; s.out.textContent=p[1]+" MB"; upd(); });
    presets.appendChild(b); });
  el.appendChild(fig); el.appendChild(stage); el.appendChild(ctl); el.appendChild(presets);
  el.appendChild(notice("","Quy ước dễ nhớ cho tiểu học: <b>1 KB ≈ 1.000 byte, 1 MB ≈ 1.000 KB, 1 GB ≈ 1.000 MB, 1 TB ≈ 1.000 GB</b>. Máy tính đếm chính xác theo 1.024, nên USB 16 GB cắm vào thường hiện khoảng 14,9 GB."));
};

/* 3.1 CPU */
M.cpu=function(el){
  var stage=h("div","stage");
  var steps=h("div","stepper");
  ["Lấy lệnh|Đọc lệnh từ RAM","Giải mã|Hiểu lệnh muốn gì","Thực thi|Tính toán, xử lí","Ghi kết quả|Trả về RAM/màn hình"]
  .forEach(function(t){ var p=t.split("|"); steps.appendChild(h("div","step","<b>"+p[0]+"</b>"+p[1])); });
  var st=stats([["—","Nhịp mỗi giây"],["—","Thời gian làm bài toán"],["—","Lệnh xử lí"]]);
  stage.appendChild(h("p",null,"CPU lặp lại chu trình 4 bước này hàng <b>tỉ lần mỗi giây</b>:"));
  stage.appendChild(steps); stage.appendChild(st.el);
  var ctl=h("div","controls");
  var s1=slider("Tốc độ đồng hồ",1,5,3,0.5,"GHz");
  var s2=slider("Bài toán cần",1,30,6,1,"tỉ lệnh");
  var cores=1;
  function upd(){ var ghz=+s1.input.value, task=+s2.input.value;
    st.set(0,(ghz*1e9).toLocaleString("vi-VN"));
    st.set(1,(task/(ghz*cores)).toFixed(2).replace(".",",")+" giây");
    st.set(2,fmt(task)+" tỉ lệnh"); }
  s1.input.addEventListener("input",upd); s2.input.addEventListener("input",upd);
  ctl.appendChild(s1.wrap); ctl.appendChild(s2.wrap);
  var row=h("div","btnrow"); row.appendChild(h("b",null,"Số nhân (lõi): "));
  row.appendChild(seg(["1 nhân","4 nhân","8 nhân"],function(i){ cores=[1,4,8][i]; upd(); }));
  var run=h("button","btn primary","Chạy chu trình");
  var idx=-1, timer=null;
  run.addEventListener("click",function(){
    if(timer){ clearInterval(timer); timer=null; run.textContent="Chạy chu trình"; return; }
    run.textContent="Dừng";
    timer=setInterval(function(){
      var kids=steps.children;
      for(var i=0;i<kids.length;i++) kids[i].className="step"+(i<idx?" done":"");
      idx=(idx+1)%4; kids[idx].className="step active";
    },520);
  });
  row.appendChild(run);
  el.appendChild(stage); el.appendChild(ctl); el.appendChild(row);
  el.appendChild(notice("","Nhiều nhân giống nhiều bạn cùng làm bài: việc chia được thì xong nhanh hơn, nhưng việc phải làm tuần tự thì thêm nhân cũng không giúp mấy."));
  upd();
};


/* 3.2 RAM — phân biệt nhu cầu bộ nhớ / RAM vật lý dùng / bộ nhớ ảo */
M.ram=function(el){
  var stage=h("div","stage"); var fig=fig100("ram");
  var apps=[["Trình duyệt (10 tab)",2.4],["Phần mềm vẽ",1.0],["Trò chơi",3.2],["Họp trực tuyến",1.4],["Soạn thảo",0.5],["Phát nhạc",0.4]];
  var total=8, on=[true,false,false,false,true,false];
  var b=bar("RAM vật lý 8 GB — bàn làm việc thật");
  var vb=bar("Bộ nhớ ảo mượn trên ổ cứng (chậm hơn RAM nhiều lần)");
  var speed=stats([["Mượt","Cảm giác sử dụng"],["0 GB","Nhu cầu bộ nhớ của chương trình"],["0 GB","RAM vật lý đang dùng (tối đa 8 GB)"],["0 GB","Bộ nhớ ảo đang mượn"]]);
  var warn=notice("good","Bàn còn rộng: chuyển chương trình rất nhanh.");
  var grid=h("div","apps");
  function f(n){ return n.toFixed(1).replace(".",","); }
  function upd(){
    var need=0; on.forEach(function(v,i){ if(v)need+=apps[i][1]; });
    var phys=Math.min(need,total);            /* RAM thật không bao giờ vượt 8 GB */
    var virt=Math.max(0,need-total);           /* phần nhu cầu vượt mới mượn ổ cứng */
    b.set(phys/total*100, f(phys)+" / 8 GB");
    vb.set(Math.min(100,virt/2*100), f(virt)+" GB");
    speed.set(1,f(need)+" GB"); speed.set(2,f(phys)+" GB"); speed.set(3,f(virt)+" GB");
    if(virt>0){ speed.set(0,"Rất chậm"); warn.className="notice bad";
      warn.innerHTML="Nhu cầu <b>"+f(need)+" GB</b> vượt RAM vật lý <b>8 GB</b>: RAM thật đã dùng hết 8 GB (không thể hơn), phần thừa <b>"+f(virt)+" GB</b> bị đẩy sang <b>bộ nhớ ảo</b> trên ổ cứng nên máy ì ạch. Bộ nhớ ảo không làm RAM thật to ra — nó chỉ là chỗ mượn tạm, chậm hơn nhiều. Hãy đóng bớt chương trình để giảm nhu cầu.";
    } else if(need>total*0.75){ speed.set(0,"Chật"); warn.className="notice warn";
      warn.innerHTML="RAM vật lý gần đầy ("+f(phys)+"/8 GB), chưa phải mượn bộ nhớ ảo nhưng chuyển chương trình bắt đầu chậm.";
    } else { speed.set(0,"Mượt"); warn.className="notice good";
      warn.innerHTML="Nhu cầu "+f(need)+" GB nằm gọn trong RAM vật lý 8 GB, chưa cần bộ nhớ ảo: chuyển chương trình rất nhanh."; }
    var short=["Duyệt","Vẽ","Trò chơi","Họp","Soạn","Nhạc"],cols=["#2563eb","#7c3aed","#dc2626","#0ea5e9","#16a34a","#d97706"];
    var segs="",sx=60;
    apps.forEach(function(a,i){if(!on[i])return;var w=Math.min(a[1],Math.max(0,total-(sx-60)/58.75))*58.75;
      if(w>4){segs+='<rect x="'+sx.toFixed(0)+'" y="104" width="'+w.toFixed(0)+'" height="92" fill="'+cols[i]+'"/>'+
      (w>54?T100(sx+w/2,146,short[i],"cv-small cv-white"):"")+T100(sx+w/2,172,f(a[1]),"cv-small cv-white");sx+=w;}});
    var status=virt>0?["RẤT CHẬM","#dc2626"]:need>total*0.75?["CHẬT","#d97706"]:["MƯỢT","#16a34a"];
    fig.innerHTML=svg100("RAM — bàn làm việc 8 GB, phần thừa mượn ổ cứng",
      T100(295,86,"Bàn RAM vật lý 8 GB","cv-label")+T100(625,86,"Ổ cứng (mượn)","cv-label")+
      cell100(60,104,470,92,"#e5e7eb","#64748b",4)+segs+
      (phys<total?T100(60+phys*58.75+(total-phys)*58.75/2,146,"trống "+f(total-phys)+" GB","cv-small cv-dark"):"")+
      cell100(560,104,140,92,"#e5e7eb",virt>0?"#dc2626":"#94a3b8",virt>0?5:3)+
      (virt>0?'<rect x="564" y="'+(192-Math.min(84,virt/2*84)).toFixed(0)+'" width="132" height="'+Math.min(84,virt/2*84).toFixed(0)+'" fill="#dc2626"/>':"")+
      T100(630,virt>0?182:146,"ảo "+f(virt)+" GB","cv-label "+(virt>0?"cv-white":"cv-dark"))+
      badge100(300,222,160,status[0],status[1])+
      T100(380,292,"Nhu cầu "+f(need)+" GB · RAM thật dùng "+f(phys)+" GB · bộ nhớ ảo "+f(virt)+" GB","cv-label"),
      "Mở thêm chương trình: bàn đầy dần, vượt 8 GB là phải mượn ổ cứng");
  }
  apps.forEach(function(a,i){
    var btn=h("button","appchip"+(on[i]?" on":""),a[0]+"<small>cần "+String(a[1]).replace(".",",")+" GB</small>");
    btn.addEventListener("click",function(){ on[i]=!on[i]; btn.className="appchip"+(on[i]?" on":""); upd(); });
    grid.appendChild(btn);
  });
  stage.appendChild(h("p",null,"<b>Bấm mở/đóng chương trình.</b> Ba con số khác nhau: <b>nhu cầu bộ nhớ</b> (chương trình muốn dùng), <b>RAM vật lý đang dùng</b> (thanh RAM thật, tối đa 8 GB) và <b>bộ nhớ ảo</b> (phần vượt bị mượn ổ cứng). Mở hết xem điều gì xảy ra:"));
  stage.appendChild(grid);
  var wrap=h("div","stage"); wrap.appendChild(b.el); wrap.appendChild(vb.el); wrap.appendChild(speed.el); wrap.appendChild(warn);
  el.appendChild(fig); el.appendChild(stage); el.appendChild(wrap);
  el.appendChild(notice("","Tắt máy là <b>dọn sạch bàn RAM</b>: chương trình chưa lưu sẽ mất. Tệp đã lưu nằm an toàn trong ổ cứng (nút 3.3). Số GB từng chương trình là <b>minh họa</b> để học nguyên lí."));
  upd();
};

/* 3.3 Ổ cứng */
M.disk=function(el){
  var stage=h("div","stage"); var fig=fig100("disk");
  var cap=256, used=120, kind="SSD";
  var b=bar("Ổ cứng 256 GB");
  var st=stats([["—","Đang dùng"],["—","Còn trống"],["—","Chép 10 GB mất"]]);
  function upd(){
    b.set(used/cap*100, fmt(used)+" / "+cap+" GB");
    st.set(0,fmt(used)+" GB"); st.set(1,fmt(Math.max(0,cap-used))+" GB");
    var speed=kind==="SSD"?500:110;
    st.set(2,"≈ "+Math.round(10240/speed)+" giây ("+kind+")");
    var pct=used/cap,fill=pct>=0.85?"#dc2626":pct>=0.7?"#f59e0b":"#16a34a",dev="";
    if(kind==="SSD"){dev=cell100(70,84,240,128,"#14532d","#16a34a",4);
      for(var i=0;i<4;i++)dev+=cell100(92+(i%2)*104,102+Math.floor(i/2)*54,88,42,"#111827","#f59e0b",3);
      dev+=T100(190,238,"SSD — chip nhớ, không bộ phận quay","cv-small");}
    else{dev='<circle cx="190" cy="148" r="72" fill="#cbd5e1" stroke="#64748b" stroke-width="5"/>'+
      '<circle cx="190" cy="148" r="46" fill="none" stroke="#94a3b8" stroke-width="3"/>'+
      '<circle cx="190" cy="148" r="16" fill="#475569"/>'+
      '<path d="M286 92 L206 140" stroke="#334155" stroke-width="9" stroke-linecap="round"/>'+
      T100(190,238,"HDD — đĩa quay + đầu đọc","cv-small");}
    fig.innerHTML=svg100("Ổ cứng "+kind+" — tủ hồ sơ 256 GB",dev+
      T100(540,92,"Đã dùng "+fmt(used)+" GB · còn trống "+fmt(Math.max(0,cap-used))+" GB","cv-label")+
      track100(360,112,340,40,pct,fill)+
      '<path d="M'+(360+340*0.8)+' 104 V160" stroke="#dc2626" stroke-width="4" stroke-dasharray="6 5"/>'+
      T100(360+340*0.8,180,"giữ trống ≥20%","cv-small")+
      T100(540,216,"Chép 10 GB mất ≈ "+Math.round(10240/speed)+" giây ("+speed+" MB/giây)","cv-label")+
      T100(540,248,pct>=0.85?"Ổ gần đầy: máy chậm dần":pct>=0.7?"Sắp chật: nên dọn bớt":"Còn rộng rãi","cv-label"),
      "Thêm tệp / dọn rác / đổi SSD–HDD rồi xem thanh dung lượng và tốc độ");
  }
  stage.appendChild(b.el); stage.appendChild(st.el);
  var row=h("div","btnrow");
  [["Thêm 100 ảnh (+0,4 GB)",0.4],["Thêm video lớp (+8 GB)",8],["Cài trò chơi (+40 GB)",40],["Dọn Thùng rác (−15 GB)",-15],["Gỡ ứng dụng cũ (−25 GB)",-25]]
  .forEach(function(p){ var btn=h("button","btn",p[0]);
    btn.addEventListener("click",function(){ used=Math.max(20,Math.min(cap,used+p[1])); upd(); });
    row.appendChild(btn); });
  var row2=h("div","btnrow"); row2.appendChild(h("b",null,"Loại ổ: "));
  row2.appendChild(seg(["SSD (chip nhớ)","HDD (đĩa quay)"],function(i){ kind=i?"HDD":"SSD"; upd(); }));
  el.appendChild(fig); el.appendChild(stage); el.appendChild(row); el.appendChild(row2);
  el.appendChild(notice("","Ổ gần đầy không chỉ hết chỗ lưu: hệ điều hành cũng cần khoảng trống để làm việc, nên máy chậm dần. Giữ trống ít nhất <b>15–20%</b> dung lượng."));
  upd();
};

/* 3.4 Bo mạch */
M.board=function(el){
  var parts=[
   ["CPU","Bộ não xử lí","Cắm vào đế (socket) riêng, có quạt tản nhiệt phía trên. Nóng nhất trong thùng máy."],
   ["RAM","Bàn làm việc","Cắm vào khe dài bên cạnh CPU. Thêm thanh RAM là thêm chỗ làm việc."],
   ["Ổ SSD","Tủ hồ sơ","Cắm vào khe M.2 nhỏ hoặc nối bằng cáp SATA. Lưu tệp kể cả khi tắt máy."],
   ["Card đồ họa","Vẽ hình ảnh","Cắm vào khe PCIe dài. Máy học tập thường dùng đồ họa tích hợp sẵn trong CPU."],
   ["Cổng USB/HDMI","Cửa kết nối","Nằm ở cạnh sau bo mạch: cắm chuột, bàn phím, màn hình, USB."],
   ["Nguồn (PSU)","Cấp điện","Biến điện lưới thành các mức điện an toàn và chia cho mọi linh kiện."]];
  var stage=h("div","stage"); var grid=h("div","boardgrid"); var btns=[];
  var fig=fig100("board"),selPart=-1;
  function drawFig(){
    var pos=[[70,96,118,104,"CPU"],[222,88,118,120,"RAM"],[374,96,150,48,"Ổ SSD M.2"],
             [374,168,196,44,"Card đồ họa PCIe"],[548,88,40,120,"USB HDMI"],[618,110,104,96,"NGUỒN PSU"]];
    var body='<rect x="44" y="72" width="556" height="172" rx="20" fill="#14532d" stroke="#16a34a" stroke-width="4"/>'+
      '<path d="M70 228 H560 M96 96 V228 M340 96 V228" stroke="#22c55e" stroke-width="3" opacity="0.45"/>'+
      wire100("M600 158 H618",true);
    pos.forEach(function(p,i){var on=i===selPart;
      body+=cell100(p[0],p[1],p[2],p[3],on?"#fef3c7":"#dcfce7",on?"#d97706":"#16a34a",on?6:3)+
      (p[4]==="USB HDMI"?T100(p[0]+20,p[1]+52,"USB","cv-small cv-dark")+T100(p[0]+20,p[1]+76,"HDMI","cv-small cv-dark")
        :T100(p[0]+p[2]/2,p[1]+p[3]/2+6,p[4],p[2]>130?"cv-label cv-dark":"cv-small cv-dark"));});
    fig.innerHTML=svg100("Bo mạch chủ — tấm mạch nối mọi linh kiện",body+
      T100(380,282,selPart<0?"Bấm một linh kiện bên dưới để xem vị trí của nó trên bo mạch"
        :parts[selPart][0]+" — "+parts[selPart][1],"cv-label"),
      "CPU · RAM · SSD · card đồ họa · cổng kết nối · nguồn cấp điện");
  }
  var info=notice("","<b>Bấm vào từng linh kiện</b> trên bo mạch để xem nó làm nhiệm vụ gì và cắm ở đâu.");
  parts.forEach(function(p,i){
    var btn=h("button","part",p[0]+"<small>"+p[1]+"</small>");
    btn.addEventListener("click",function(){
      btns.forEach(function(x){x.className="part";}); btn.className="part on"; selPart=i; drawFig();
      info.innerHTML="<b>"+p[0]+" — "+p[1]+".</b> "+p[2];
    });
    btns.push(btn); grid.appendChild(btn);
  });
  stage.appendChild(h("p",null,"Bo mạch chủ là tấm mạch lớn nối mọi linh kiện thành một hệ thống:"));
  stage.appendChild(grid); stage.appendChild(info);
  el.appendChild(fig); el.appendChild(stage); drawFig();
  el.appendChild(notice("warn","Chỉ quan sát, <b>không tự mở thùng máy ở trường</b> khi chưa được thầy cho phép. Tĩnh điện từ tay cũng có thể làm hỏng linh kiện."));
};

/* 3.5 Thiết bị vào/ra */
M.io=function(el){
  var items=[["Bàn phím","in"],["Chuột","in"],["Màn hình","out"],["Loa","out"],["Máy in","out"],
             ["Micrô","in"],["Màn hình cảm ứng","both"],["Máy quét (scan)","in"],["Tai nghe có mic","both"],["Máy chiếu","out"]];
  var stage=h("div","stage");
  var pool=h("div","apps"); var score=stats([["0 / "+items.length,"Phân loại đúng"],["—","Nhận xét"]]);
  var cols=h("div","sortgrid");
  var colEls={};
  [["in","Thiết bị VÀO"],["out","Thiết bị RA"],["both","CẢ VÀO VÀ RA"]].forEach(function(c){
    var col=h("div","sortcol","<h4>"+c[1]+"</h4>"); colEls[c[0]]=col; cols.appendChild(col);
  });
  var selected=null, done=0;
  var fig=fig100("io"),placed={in:[],out:[],both:[]},wrongZone="";
  function drawFig(){
    function zone(x,y,w,hh,key,label,col,arrow){
      var chips="";
      placed[key].forEach(function(nm,i){var wide=key==="both",cw=wide?w-24:(w-24)/2;
        var cx=wide?x+12:x+10+(i%2)*((w-24)/2+4),cy=y+38+(wide?i:Math.floor(i/2))*32;
        chips+=cell100(cx,cy,cw,28,"#dcfce7","#16a34a",2)+T100(cx+cw/2,cy+19,esc100(nm.length>15?nm.slice(0,15)+"…":nm),"cv-small cv-dark");});
      return cell100(x,y,w,hh,"#e0f2fe",wrongZone===key?"#dc2626":col,wrongZone===key?6:4)+
        T100(x+w/2,y+26,label,"cv-label cv-dark")+chips;}
    fig.innerHTML=svg100("Thiết bị vào và ra — dữ liệu đi chiều nào?",
      zone(36,78,212,150,"in","VÀO máy","#16a34a")+zone(512,78,212,150,"out","RA khỏi máy","#2563eb")+
      zone(254,240,252,66,"both","CẢ VÀO VÀ RA","#7c3aed")+
      '<path d="M248 140 H300" stroke="#16a34a" stroke-width="7"/><path d="M300 140 l-16 -9 v18 z" fill="#16a34a"/>'+
      '<path d="M460 140 H512" stroke="#2563eb" stroke-width="7"/><path d="M512 140 l-16 -9 v18 z" fill="#2563eb"/>'+
      cell100(304,92,152,104,"#111827","#334155",4)+T100(380,140,"MÁY TÍNH","cv-label cv-white")+
      T100(380,168,done+" / "+items.length+" đúng","cv-small cv-white")+
      T100(380,222,selected?"Đang chọn: "+esc100(selected.item[0]):(done===items.length?"Phân loại xong tất cả!":"Chọn một thiết bị bên dưới"),"cv-label"),
      "Dữ liệu vào máy · ra khỏi máy · hay cả hai chiều?");
  }
  function pick(btn,item){ selected={btn:btn,item:item}; wrongZone=""; drawFig();
    pool.querySelectorAll(".appchip").forEach(function(x){x.classList.remove("on");});
    btn.classList.add("on"); }
  items.forEach(function(it){
    var btn=h("button","appchip",it[0]);
    btn.addEventListener("click",function(){ pick(btn,it); });
    pool.appendChild(btn);
  });
  Object.keys(colEls).forEach(function(k){
    colEls[k].addEventListener("click",function(){
      if(!selected)return;
      var it=selected.item;
      if(it[1]===k){ placed[k].push(it[0]); wrongZone=""; selected.btn.remove();
        colEls[k].appendChild(h("div","filechip",it[0]+" ✓"));
        done++; score.set(0,done+" / "+items.length);
        score.set(1,done===items.length?"Xuất sắc!":"Đúng rồi!");
        selected=null; drawFig();
      } else { wrongZone=k; drawFig(); score.set(1,"Chưa đúng, nghĩ theo chiều dữ liệu nhé"); }
    });
  });
  stage.appendChild(h("p",null,"<b>Bấm chọn một thiết bị</b>, rồi bấm vào cột phân loại đúng. Xét theo chiều dữ liệu đi vào hay ra khỏi máy."));
  stage.appendChild(pool); stage.appendChild(cols); stage.appendChild(score.el);
  el.appendChild(fig); el.appendChild(stage); drawFig();
};

/* 3.6 Lắp máy */
M.build=function(el){
  var stage=h("div","stage");
  var opts={
   cpu:[["CPU yếu (2 nhân)",1.5,1],["CPU vừa (4 nhân)",3,2],["CPU mạnh (8 nhân)",6,3]],
   ram:[["RAM 4 GB",0.8,1],["RAM 8 GB",1.4,2],["RAM 16 GB",2.6,3]],
   disk:[["HDD 500 GB",0.9,1],["SSD 256 GB",1.2,3],["SSD 1 TB",2.4,3]]};
  var pick={cpu:1,ram:1,disk:1}, need="hoc";
  var needs={hoc:"Học tập, soạn thảo",ve:"Vẽ và làm video nhẹ",game:"Chơi trò chơi điện tử"};
  var st=stats([["—","Tổng chi phí"],["—","Đánh giá"],["—","Điểm cân bằng"]]);
  var verdict=notice("","");
  function upd(){
    var cost=opts.cpu[pick.cpu][1]+opts.ram[pick.ram][1]+opts.disk[pick.disk][1];
    var lv={cpu:opts.cpu[pick.cpu][2],ram:opts.ram[pick.ram][2],disk:opts.disk[pick.disk][2]};
    var min=Math.min(lv.cpu,lv.ram,lv.disk), max=Math.max(lv.cpu,lv.ram,lv.disk);
    var bal=10-(max-min)*2;
    st.set(0,cost.toFixed(1).replace(".",",")+" triệu"); st.set(2,bal+" / 10");
    var msg, cls="good";
    if(need==="hoc"&&lv.ram>=2&&lv.disk>=3&&cost<=7){ msg="Cấu hình hợp lí cho học tập: SSD nhanh, RAM đủ, chi phí vừa phải."; }
    else if(lv.disk===1){ msg="Ổ HDD là điểm nghẽn: máy mở chậm dù CPU mạnh. Ưu tiên SSD trước."; cls="warn"; }
    else if(lv.ram===1){ msg="RAM 4 GB quá chật: mở vài chương trình là chậm. Nâng RAM lên 8 GB."; cls="warn"; }
    else if(cost>9&&need==="hoc"){ msg="Mạnh nhưng lãng phí cho nhu cầu học tập; số tiền thừa nên để dành nâng cấp sau."; cls="warn"; }
    else if(need==="game"){ msg="Chơi trò chơi điện tử còn cần card đồ họa rời — cấu hình này mới là nền tảng CPU/RAM/ổ cứng."; cls=""; }
    else msg="Cấu hình cân bằng, dùng tốt cho nhu cầu đã chọn.";
    st.set(1,cls==="good"?"Hợp lí":cls==="warn"?"Cần chỉnh":"Tạm ổn");
    verdict.className="notice "+cls; verdict.innerHTML="<b>"+needs[need]+":</b> "+msg;
  }
  function group(label,key){
    var row=h("div","btnrow"); row.appendChild(h("b",null,label+": "));
    var s=seg(opts[key].map(function(o){return o[0];}),function(i){ pick[key]=i; upd(); });
    s.querySelectorAll("button")[pick[key]].click();
    row.appendChild(s); return row;
  }
  var needRow=h("div","btnrow"); needRow.appendChild(h("b",null,"Nhu cầu: "));
  needRow.appendChild(seg(["Học tập","Vẽ / video nhẹ","Chơi trò chơi điện tử"],function(i){ need=["hoc","ve","game"][i]; upd(); }));
  stage.appendChild(needRow);
  stage.appendChild(group("CPU","cpu")); stage.appendChild(group("RAM","ram")); stage.appendChild(group("Ổ cứng","disk"));
  stage.appendChild(st.el); stage.appendChild(verdict);
  el.appendChild(stage);
  el.appendChild(notice("","Nguyên tắc lắp máy: <b>cân bằng theo nhu cầu</b>. Một linh kiện quá yếu kéo cả máy chậm; linh kiện quá mạnh so với nhu cầu là lãng phí."));
  upd();
};

/* 4.1 Khởi động */
M.boot=function(el){
  var stage=h("div","stage");
  var steps=h("div","stepper");
  ["1. Bật nguồn|Điện vào bo mạch","2. Tự kiểm tra|CPU, RAM, ổ cứng","3. Nạp hệ điều hành|Từ ổ cứng vào RAM","4. Màn hình chính|Sẵn sàng đăng nhập"]
  .forEach(function(t){ var p=t.split("|"); steps.appendChild(h("div","step","<b>"+p[0]+"</b>"+p[1])); });
  var log=notice("","Bấm <b>Bật máy</b> để xem từng bước khởi động.");
  var fault=false, timer=null;
  var btn=h("button","btn primary","Bật máy");
  var faultBtn=h("button","btn","Giả lập lỗi: lỏng RAM");
  faultBtn.addEventListener("click",function(){ fault=!fault;
    faultBtn.textContent=fault?"Giả lập: đã cắm lại RAM (trên mô phỏng)":"Giả lập lỗi: lỏng RAM"; });
  btn.addEventListener("click",function(){
    if(timer)return; var kids=steps.children; var i=0;
    for(var k=0;k<kids.length;k++)kids[k].className="step";
    btn.disabled=true;
    timer=setInterval(function(){
      if(i>0)kids[i-1].className="step done";
      if(fault&&i===1){ kids[1].className="step active";
        log.className="notice bad";
        log.innerHTML="<b>Dừng ở bước tự kiểm tra:</b> máy kêu bíp, màn hình đen vì không nhận RAM. Kỹ sư kiểm tra lại thanh RAM trước tiên.";
        clearInterval(timer); timer=null; btn.disabled=false; return; }
      if(i>=kids.length){ log.className="notice good";
        log.innerHTML="<b>Khởi động xong!</b> Hệ điều hành đã nằm trong RAM và điều khiển toàn bộ máy.";
        clearInterval(timer); timer=null; btn.disabled=false; return; }
      kids[i].className="step active";
      log.className="notice"; log.innerHTML="Đang thực hiện: <b>"+kids[i].querySelector("b").textContent+"</b>…";
      i++;
    },850);
  });
  stage.appendChild(steps); stage.appendChild(log);
  var row=h("div","btnrow"); row.appendChild(btn); row.appendChild(faultBtn);
  el.appendChild(stage); el.appendChild(row);
};

/* 4.2 Tệp & thư mục */
M.files=function(el){
  var data={"Bài làm":["Bai1-TinHoc.docx","Tranh-ve-cua-em.png"],
            "Ảnh lớp":["Anh-khai-giang.jpg","Anh-the-thao.jpg","Anh-sinh-nhat.jpg"],
            "Âm nhạc":["Bai-hat-lop.mp3"],
            "Thùng rác":[]};
  var cur="Bài làm";
  var stage=h("div","stage");
  var path=h("div","pathline","");
  var ex=h("div","explorer"); var folders=h("div","folders"); var list=h("div","filelist");
  var fbtns={};
  function render(){
    path.textContent="Máy tính / "+cur+(data[cur].length?"  ("+data[cur].length+" tệp)":"  (trống)");
    Object.keys(fbtns).forEach(function(k){ fbtns[k].className="folderbtn"+(k===cur?" on":""); });
    list.innerHTML="";
    if(!data[cur].length)list.appendChild(h("p",null,"Thư mục trống."));
    data[cur].forEach(function(f){
      var chip=h("div","filechip",f);
      if(cur!=="Thùng rác"){
        var del=h("button",null,"Xóa"); del.title="Đưa vào Thùng rác";
        del.addEventListener("click",function(){
          data[cur]=data[cur].filter(function(x){return x!==f;});
          data["Thùng rác"].push(f); render(); });
        chip.appendChild(del);
      } else {
        var res=h("button",null,"Khôi phục"); res.style.color="var(--good)";
        res.addEventListener("click",function(){
          data["Thùng rác"]=data["Thùng rác"].filter(function(x){return x!==f;});
          data["Bài làm"].push(f); render(); });
        chip.appendChild(res);
      }
      list.appendChild(chip);
    });
  }
  Object.keys(data).forEach(function(k){
    var b=h("button","folderbtn",k);
    b.addEventListener("click",function(){ cur=k; render(); });
    fbtns[k]=b; folders.appendChild(b);
  });
  ex.appendChild(folders); ex.appendChild(list);
  stage.appendChild(path); stage.appendChild(ex);
  var row=h("div","btnrow");
  var add=h("button","btn primary","Tạo tệp bài mới");
  var n=2;
  add.addEventListener("click",function(){ n++; data["Bài làm"].push("Bai"+n+"-TinHoc.docx"); cur="Bài làm"; render(); });
  var search=h("input","txtin"); search.type="text"; search.placeholder="Tìm tệp theo tên… (thử gõ: Anh)";
  search.style.maxWidth="340px";
  var found=notice("","Gõ tên để tìm tệp trong mọi thư mục — máy tính tìm theo tên và đường dẫn.");
  search.addEventListener("input",function(){
    var q=search.value.trim().toLowerCase(); if(!q)return;
    var hits=[];
    Object.keys(data).forEach(function(k){ data[k].forEach(function(f){
      if(f.toLowerCase().indexOf(q)>=0)hits.push("Máy tính / "+k+" / "+f); }); });
    found.innerHTML=hits.length?("<b>Tìm thấy:</b><br>"+hits.join("<br>")):"Không tìm thấy tệp nào khớp. Kiểm tra lại chính tả tên tệp nhé.";
  });
  row.appendChild(add); row.appendChild(search);
  el.appendChild(stage); el.appendChild(row); el.appendChild(found);
  el.appendChild(notice("","Đặt tên tệp rõ ràng (môn – bài – tên em) và xếp vào thư mục theo môn học: cuối kì tìm lại trong vài giây."));
  render();
};

/* 4.3 Tiến trình */
M.process=function(el){
  var stage=h("div","stage"); var fig=fig100("process");
  var procs=[["Trình duyệt",18,1.8],["Phần mềm vẽ",8,0.9],["Trò chơi",45,2.6],["Phát nhạc",3,0.3]];
  var hung=-1;
  var cpuB=bar("CPU đang dùng"), ramB=bar("RAM đang dùng (8 GB)");
  var grid=h("div","wingrid"); var wins=[];
  var log=notice("","Mở <b>Trình quản lí tác vụ</b> trong đầu: chương trình nào chiếm nhiều tài nguyên nhất?");
  function upd(){
    var cpu=6, ram=1.2;
    procs.forEach(function(p,i){ if(wins[i].alive){ cpu+=p[1]; ram+=p[2]; } });
    if(hung>=0&&wins[hung].alive)cpu+=40;
    cpuB.set(Math.min(100,cpu),Math.min(100,cpu)+"%");
    ramB.set(ram/8*100,ram.toFixed(1).replace(".",",")+" / 8 GB");
    var cols=["#2563eb","#7c3aed","#dc2626","#d97706"],cards="";
    procs.forEach(function(p,i){var x=36+i*176,alive=wins[i].alive,isHung=hung===i&&alive;
      var use=alive?p[1]+(isHung?40:0):0;
      cards+=cell100(x,80,158,138,alive?"#e0f2fe":"#e5e7eb",isHung?"#dc2626":alive?cols[i]:"#94a3b8",isHung?6:3)+
      '<circle cx="'+(x+20)+'" cy="100" r="7" fill="#ef4444"/><circle cx="'+(x+42)+'" cy="100" r="7" fill="#f59e0b"/><circle cx="'+(x+64)+'" cy="100" r="7" fill="#22c55e"/>'+
      T100(x+79,132,p[0],"cv-small cv-dark")+
      T100(x+79,158,"CPU "+use+"%","cv-label cv-dark")+track100(x+18,168,122,16,Math.min(1,use/85),isHung?"#dc2626":cols[i])+
      T100(x+79,206,alive?"RAM "+String(p[2]).replace(".",",")+" GB":"đã đóng","cv-small cv-dark")+
      (isHung?badge100(x+24,222,110,"TREO!","#dc2626"):alive?"":'<path d="M'+(x+52)+' 92 L'+(x+106)+' 196 M'+(x+106)+' 92 L'+(x+52)+' 196" stroke="#94a3b8" stroke-width="6" stroke-linecap="round"/>');});
    fig.innerHTML=svg100("Tiến trình — mỗi chương trình đang chạy chiếm tài nguyên",cards+
      T100(200,274,"CPU tổng "+Math.min(100,cpu)+"%","cv-label")+track100(90,284,220,20,Math.min(1,cpu/100),cpu>=90?"#dc2626":"#2563eb")+
      T100(540,274,"RAM tổng "+ram.toFixed(1).replace(".",",")+" / 8 GB","cv-label")+track100(430,284,220,20,ram/8,"#16a34a"),
      "Cho trò chơi treo, rồi kết thúc riêng tiến trình đó để trả tài nguyên");
  }
  procs.forEach(function(p,i){
    var w=h("div","win");
    w.innerHTML="<div class='bar-top'><span class='dots'><i style='background:#ef4444'></i><i style='background:#f59e0b'></i><i style='background:#22c55e'></i></span>"+p[0]+"</div>"+
      "<div class='body'>CPU "+p[1]+"% · RAM "+String(p[2]).replace(".",",")+" GB</div>";
    var kill=h("button","btn","Kết thúc tiến trình");
    kill.style.margin="0 14px 14px";
    var rec={el:w,alive:true};
    kill.addEventListener("click",function(){
      rec.alive=false; w.style.opacity=".35";
      w.querySelector(".body").textContent="Đã đóng. Tài nguyên được trả lại cho máy.";
      kill.disabled=true; if(hung===i)hung=-1;
      log.className="notice good"; log.innerHTML="Đã kết thúc <b>"+p[0]+"</b>. Các chương trình khác vẫn chạy bình thường.";
      upd();
    });
    w.appendChild(kill); wins.push(rec); grid.appendChild(w);
  });
  var hang=h("button","btn","Giả lập: trò chơi bị treo");
  hang.addEventListener("click",function(){
    if(!wins[2].alive){ log.className="notice warn"; log.innerHTML="Trò chơi đã đóng rồi. Hãy tải lại trang để thử lại từ đầu."; return; }
    hung=2; wins[2].el.querySelector(".body").innerHTML="<b>Không đáp ứng…</b> CPU vọt lên, bấm chuột không phản hồi.";
    log.className="notice bad"; log.innerHTML="Trò chơi treo và chiếm CPU. Hãy <b>kết thúc riêng tiến trình đó</b> thay vì tắt cả máy.";
    upd();
  });
  stage.appendChild(grid);
  var wrap=h("div","stage"); wrap.appendChild(cpuB.el); wrap.appendChild(ramB.el); wrap.appendChild(log);
  var row=h("div","btnrow"); row.appendChild(hang);
  el.appendChild(fig); el.appendChild(stage); el.appendChild(wrap); el.appendChild(row); upd();
};

/* 4.4 Phân quyền */
M.permission=function(el){
  var stage=h("div","stage"); var fig=fig100("permission");
  var perms=[["Máy ảnh",false,"Chụp ảnh bài làm"],["Micrô",false,"Thu âm đọc bài"],
             ["Vị trí",false,"Biết em đang ở đâu"],["Danh bạ",false,"Đọc số điện thoại người thân"],
             ["Tệp của em",true,"Mở và lưu bài làm"]];
  var risk=bar("Mức rủi ro riêng tư");
  var verdict=notice("","");
  function upd(){
    var score=0; perms.forEach(function(p){ if(p[1])score+=p[0]==="Tệp của em"?1:2; });
    var pct=Math.min(100,score*14);
    risk.set(pct, pct<25?"Thấp":pct<55?"Trung bình":"Cao");
    var extra=perms.filter(function(p){return p[1]&&p[0]!=="Tệp của em";}).map(function(p){return p[0];});
    if(!extra.length){ verdict.className="notice good";
      verdict.innerHTML="Ứng dụng <b>vẽ tranh</b> chỉ cần quyền tệp để lưu tranh. Cấp đúng quyền tối thiểu là an toàn nhất."; }
    else { verdict.className="notice warn";
      verdict.innerHTML="Ứng dụng vẽ tranh đang được cấp thêm: <b>"+extra.join(", ")+"</b>. Nó có thật sự cần những quyền này không?"; }
    var pos=[[52,86],[52,196],[558,86],[558,196],[305,252]],gates="";
    perms.forEach(function(p,i){var x=pos[i][0],y=pos[i][1],need=p[0]==="Tệp của em";
      var col=!p[1]?"#94a3b8":need?"#16a34a":"#dc2626";
      gates+='<path d="M'+(x+75)+' '+(y+28)+' L380 165" stroke="'+col+'" stroke-width="'+(p[1]?6:3)+'" '+(p[1]?"":'stroke-dasharray="3 9"')+'/>'+
      cell100(x,y,150,56,p[1]?(need?"#dcfce7":"#fee2e2"):"#e5e7eb",col,p[1]?5:3)+
      T100(x+75,y+25,p[0],"cv-label cv-dark")+T100(x+75,y+47,p[1]?(need?"BẬT · cần thiết":"BẬT · thừa?"):"TẮT","cv-small cv-dark");});
    fig.innerHTML=svg100("Phân quyền — cấp đúng quyền tối thiểu",
      cell100(315,80,130,160,"#111827","#334155",4)+
      '<circle cx="352" cy="126" r="17" fill="#ef4444"/><circle cx="398" cy="118" r="15" fill="#f59e0b"/>'+
      '<circle cx="376" cy="156" r="16" fill="#22c55e"/><circle cx="352" cy="182" r="13" fill="#3b82f6"/>'+
      T100(380,226,"Vẽ tranh vui","cv-small cv-white")+gates+
      T100(380,70,"Rủi ro riêng tư: "+(pct<25?"THẤP":pct<55?"TRUNG BÌNH":"CAO")+" ("+pct+"%)","cv-label"),
      "Bật/tắt từng quyền: cửa mở thừa là dữ liệu riêng tư đi ra ngoài");
  }
  stage.appendChild(h("p",null,"Ứng dụng <b>“Vẽ tranh vui”</b> xin các quyền sau. Em bật/tắt để quyết định cấp quyền nào:"));
  perms.forEach(function(p){
    var row=h("div","switchrow","<span>"+p[0]+" <small style='color:var(--muted)'>— "+p[2]+"</small></span>");
    var sw=h("button","switch"+(p[1]?" on":"")); sw.setAttribute("aria-label","Quyền "+p[0]);
    sw.addEventListener("click",function(){ p[1]=!p[1]; sw.className="switch"+(p[1]?" on":""); upd(); });
    row.appendChild(sw); stage.appendChild(row);
  });
  stage.appendChild(risk.el); stage.appendChild(verdict);
  el.appendChild(fig); el.appendChild(stage); upd();
};

/* 4.5 Lỗi hệ thống */
M.errors=function(el){
  var cases=[
   ["“Ổ đĩa đầy. Không thể lưu tệp.”",["Dọn tệp lớn và Thùng rác","Đổi mật khẩu","Tăng độ sáng màn hình"],0,
    "Hết chỗ lưu trữ: giải phóng dung lượng rồi lưu lại."],
   ["“Mật khẩu không đúng. Thử lại.”",["Gõ lại chậm rãi, kiểm tra phím Caps Lock","Tháo ổ cứng","Cài lại trò chơi"],0,
    "Sai mật khẩu thường do gõ nhầm hoặc bật Caps Lock."],
   ["“Không có kết nối Internet.”",["Kiểm tra dây mạng / Wi-Fi rồi thử lại","Xóa thư mục bài làm","Đổi hình nền"],0,
    "Mất mạng: kiểm tra kết nối vật lí trước, rồi mới nghĩ đến lỗi phần mềm."],
   ["“Chương trình không đáp ứng.”",["Chờ vài giây, nếu vẫn treo thì kết thúc tiến trình","Rút phích điện ngay","Bấm chuột thật nhanh nhiều lần"],0,
    "Chương trình treo: chờ, rồi kết thúc riêng tiến trình đó bằng trình quản lí tác vụ."]];
  var idx=0, score=0;
  var stage=h("div","stage");
  var head=h("p",null,""); var msg=h("div","notice bad",""); msg.style.fontSize="19px";
  var opts=h("div","opts"); var fb=h("div","explain");
  var next=h("button","btn primary","Thông báo tiếp theo"); next.style.display="none";
  function render(){
    head.innerHTML="<b>Ca "+(idx+1)+" / "+cases.length+"</b> · Đúng: "+score;
    msg.textContent=cases[idx][0]; opts.innerHTML=""; fb.className="explain"; next.style.display="none";
    var order=[0,1,2].sort(function(){return Math.random()-0.5;});
    order.forEach(function(oi){
      var b=h("button","opt",cases[idx][1][oi]);
      b.addEventListener("click",function(){
        var right=oi===cases[idx][2];
        b.className="opt "+(right?"right":"wrong");
        if(right){ score++; head.innerHTML="<b>Ca "+(idx+1)+" / "+cases.length+"</b> · Đúng: "+score; }
        fb.className="explain show";
        fb.innerHTML=(right?"<b class='ok'>Đúng rồi!</b> ":"<b class='no'>Chưa đúng.</b> ")+cases[idx][3];
        opts.querySelectorAll(".opt").forEach(function(x){x.disabled=true;});
        next.style.display="inline-flex";
        next.textContent=idx===cases.length-1?"Xem kết quả":"Thông báo tiếp theo";
      });
      opts.appendChild(b);
    });
  }
  next.addEventListener("click",function(){
    if(idx===cases.length-1){
      msg.className="notice good";
      msg.innerHTML="<b>Hoàn thành!</b> Em xử lí đúng "+score+"/"+cases.length+" thông báo lỗi. Đọc kĩ thông báo là đã biết nửa nguyên nhân.";
      opts.innerHTML=""; fb.className="explain"; next.style.display="none"; return;
    }
    idx++; render();
  });
  stage.appendChild(head); stage.appendChild(msg); stage.appendChild(opts);
  stage.appendChild(fb);
  var row=h("div","btnrow"); row.appendChild(next);
  el.appendChild(stage); el.appendChild(row); render();
};

/* 4.6 Tắt máy */
M.shutdown=function(el){
  var stage=h("div","stage");
  var saved=false;
  var doc=h("div","win","<div class='bar-top'><span class='dots'><i style='background:#ef4444'></i><i style='background:#f59e0b'></i><i style='background:#22c55e'></i></span>Tranh-ve-cua-em.png</div><div class='body'>Em vừa vẽ xong một bức tranh rất đẹp…</div>");
  var status=notice("warn","Tranh <b>chưa được lưu</b>. Chuông hết tiết sắp reo!");
  var save=h("button","btn primary","Lưu tranh");
  save.addEventListener("click",function(){ saved=true; save.disabled=true; save.textContent="Đã lưu";
    status.className="notice good"; status.innerHTML="Tranh đã lưu vào ổ cứng. Giờ tắt máy kiểu nào cũng an toàn."; });
  stage.appendChild(doc); stage.appendChild(status);
  var row=h("div","btnrow"); row.appendChild(save);
  [["Chế độ ngủ","Máy giữ nguyên trạng thái trong RAM, tốn ít điện, mở lên là dùng tiếp ngay. Hợp khi nghỉ giải lao ngắn."],
   ["Khởi động lại","Đóng hết chương trình rồi bật lại từ đầu. Hợp khi máy chậm, vừa cài phần mềm mới."],
   ["Tắt máy","Đóng hết chương trình, ngắt điện hoàn toàn. Hợp khi kết thúc buổi học."],
   ["Rút phích điện","Nguy hiểm: dữ liệu đang ghi có thể hỏng, hệ điều hành dễ lỗi. Không tự rút phích điện thật — máy treo cứng thì báo thầy cô xử lí."]]
  .forEach(function(o){
    var b=h("button","btn",o[0]);
    b.addEventListener("click",function(){
      if(!saved&&o[0]!=="Chế độ ngủ"){
        status.className="notice bad";
        status.innerHTML="<b>"+o[0]+":</b> tranh chưa lưu sẽ <b>mất</b> vì RAM bị xóa khi mất điện. Hãy lưu trước đã!";
      } else {
        status.className="notice "+(o[0]==="Rút phích điện"?"warn":"good");
        status.innerHTML="<b>"+o[0]+":</b> "+o[1];
      }
    });
    row.appendChild(b);
  });
  el.appendChild(stage); el.appendChild(row);
};


/* 9.3 Trạm chẩn đoán — MÔ PHỎNG 5 bước: dấu hiệu → kiểm tra → nguyên nhân → khắc phục → thử lại.
   Chọn sai ở bước nào cũng có phản hồi và được làm lại bước đó, không qua bước tiếp theo. */
M.diagnose=function(el, ctx){
  /* Bổ sung bước kiểm tra / khắc phục / thử lại cho 7 ca trong data.js (theo đúng thứ tự) */
  var extra=[
   {checks:["Quan sát đèn nguồn, quạt và báo thầy cô kiểm tra nguồn điện — em không tự chạm ổ cắm/dây điện","Mở thùng máy tháo RAM ra xem","Cài lại trò chơi"],checkAnswer:0,
    checkWhy:"Máy không có tín hiệu gì thì kiểm tra đường điện trước — nhưng điện thật là việc của người lớn, em chỉ quan sát và báo thầy cô.",
    fixes:["Báo thầy cô kiểm tra dây nguồn, ổ cắm, công tắc sau thùng máy (em không tự can thiệp điện)","Đổi hình nền rồi bấm nút nguồn lại","Xóa bớt tệp trong Thùng rác"],fixAnswer:0,
    retest:"Thử lại: đèn nguồn sáng, quạt quay, màn hình hiện lên — máy đã nhận điện."},
   {checks:["Mở trình quản lí tác vụ xem RAM đang dùng bao nhiêu","Đo độ sáng màn hình","Kiểm tra pin chuột"],checkAnswer:0,
    checkWhy:"Chậm khi mở nhiều chương trình: xem RAM có đầy không trước khi kết luận.",
    fixes:["Đóng bớt chương trình không dùng; nếu hay thiếu thì nâng thêm RAM","Mua màn hình mới to hơn","Xóa thư mục bài làm"],fixAnswer:0,
    retest:"Thử lại: chuyển cửa sổ nhanh, máy hết ì — nhu cầu bộ nhớ đã nằm gọn trong RAM."},
   {checks:["Xem dung lượng ổ cứng còn trống bao nhiêu","Kiểm tra tốc độ mạng","Đổi mật khẩu đăng nhập"],checkAnswer:0,
    checkWhy:"Máy báo không đủ dung lượng: kiểm tra ổ còn trống bao nhiêu là bước đầu tiên.",
    fixes:["Xóa tệp lớn không cần, dọn Thùng rác rồi lưu lại","Cài thêm trò chơi nặng hơn","Tăng độ sáng màn hình"],fixAnswer:0,
    retest:"Thử lại: lưu bài thành công — ổ đã có chỗ trống."},
   {checks:["Xem kích thước/độ phân giải của ảnh gốc","Kiểm tra loa có rè không","Bấm bàn phím xem có kẹt phím"],checkAnswer:0,
    checkWhy:"Ảnh phóng to vỡ hạt: kiểm tra ảnh gốc có bao nhiêu điểm ảnh.",
    fixes:["Chụp lại ở độ phân giải cao hơn; ảnh gốc ít điểm ảnh thì phóng to không nét lại được","Đổi màn hình xịn hơn là ảnh tự nét","Tăng âm lượng loa"],fixAnswer:0,
    retest:"Thử lại: ảnh mới chụp phóng to vẫn nét — đủ điểm ảnh ngay từ gốc."},
   {checks:["Xem chương trình khác còn chạy không, mở trình quản lí tác vụ","Tắt cả máy ngay lập tức","Bấm chuột thật nhanh nhiều lần"],checkAnswer:0,
    checkWhy:"Chỉ một cửa sổ đứng hình còn máy vẫn chạy: khoanh vùng vào đúng tiến trình đó.",
    fixes:["Kết thúc riêng tiến trình bị treo trong trình quản lí tác vụ, không tắt cả máy","Xóa toàn bộ ổ cứng","Đổi hình nền"],fixAnswer:0,
    retest:"Thử lại: mở lại trò chơi chạy bình thường, các chương trình khác không bị ảnh hưởng."},
   {checks:["Soi địa chỉ người gửi và nội dung xin mật khẩu — tuyệt đối không bấm liên kết","Bấm vào liên kết xem có thật không","Nhập mật khẩu thử một lần"],checkAnswer:0,
    checkWhy:"Thư/tin xin mật khẩu là dấu hiệu lừa đảo kinh điển: kiểm tra người gửi, không bấm, không nhập.",
    fixes:["Không bấm, không trả lời, báo thầy cô/bố mẹ rồi xóa tin","Chuyển tiếp tin cho cả lớp cùng xem","Đổi hình nền điện thoại"],fixAnswer:0,
    retest:"Thử lại: tài khoản vẫn đăng nhập bình thường vì em chưa nhập mật khẩu vào đâu cả — báo người lớn là xong."},
   {checks:["Mở Thùng rác tìm tệp vừa bị xóa","Kiểm tra RAM còn trống bao nhiêu","Đo tốc độ CPU"],checkAnswer:0,
    checkWhy:"Tệp vừa xóa thường chưa mất hẳn: Thùng rác là nơi kiểm tra đầu tiên.",
    fixes:["Khôi phục tệp từ Thùng rác; từ nay sao lưu bài quan trọng thêm một bản nơi khác","Cài lại hệ điều hành","Mua chuột mới"],fixAnswer:0,
    retest:"Thử lại: mở tệp thấy nguyên bài làm — và đã có thêm bản sao lưu dự phòng."}];
  var cases=(ctx.cases||[]).map(function(c,i){
    var e=extra[i]||{checks:[],checkAnswer:0,checkWhy:"",fixes:[c.fix],fixAnswer:0,retest:"Thử lại: đã ổn."};
    return {symptom:c.symptom,causes:c.causes,answer:c.answer,fix:c.fix,link:c.link,
      checks:e.checks,checkAnswer:e.checkAnswer,checkWhy:e.checkWhy,
      fixes:e.fixes,fixAnswer:e.fixAnswer,retest:e.retest};
  });
  /* Nhiệm vụ liên miền: 8 máy cuối phòng Tin mất mạng (mạng 6.x + phần cứng + chẩn đoán) */
  cases.push({
    symptom:"<b>Nhiệm vụ liên miền — phòng Tin 40 máy:</b> 8 máy cuối phòng mất mạng, 32 máy còn lại vẫn vào mạng, in chung và ra Internet bình thường.",
    checks:["Kiểm tra đèn cổng và đầu dây của nhánh bộ chuyển mạch (switch) nối dãy 8 máy cuối","Kiểm tra đường Internet của cả trường","Cài lại hệ điều hành cho từng máy trong 8 máy"],
    checkAnswer:0,
    checkWhy:"32 máy còn lại vẫn có mạng và Internet: lỗi khoanh ở nhánh của dãy cuối, không phải Internet hay từng máy riêng lẻ.",
    causes:["Đầu dây/cổng nhánh switch của dãy cuối lỏng hoặc hỏng","Cả trường mất Internet","8 máy hỏng cùng một lúc"],
    answer:0,
    fix:"Báo thầy cô; trên mô phỏng: cắm chặt lại đầu dây nhánh switch của dãy cuối (hoặc đổi sang cổng switch còn tốt).",
    fixes:["Báo thầy cô; cắm chặt lại đầu dây nhánh switch của dãy cuối / đổi cổng switch còn tốt","Khởi động lại cả 40 máy trong phòng","Thay màn hình cho 8 máy cuối"],
    fixAnswer:0,
    retest:"Kiểm tra lại: 8 máy cuối vào lại mạng nội bộ, cả phòng đủ 40/40 máy, in chung và Internet đều thông.",
    link:"9.2"});
  var idx=0, done=0, wrongTries=0, step=0; /* step: 0 dấu hiệu,1 kiểm tra,2 nguyên nhân,3 khắc phục,4 thử lại */
  var stage=h("div","stage");
  var head=h("p",null,""); var sym=h("div","notice warn",""); sym.style.fontSize="18.5px";
  var stepsBar=h("p",null,"");
  var q=h("h3",null,"");
  var opts=h("div","opts"); var fb=h("div","explain");
  var next=h("button","btn primary","Ca tiếp theo"); next.style.display="none";
  var stepNames=["1 · Xem dấu hiệu","2 · Chọn kiểm tra","3 · Chọn nguyên nhân","4 · Khắc phục","5 · Thử lại"];
  function renderSteps(){
    stepsBar.innerHTML=stepNames.map(function(s,i){
      return i===step?"<b>["+s+"]</b>":(i<step?"✓ "+s:s);
    }).join(" → ");
  }
  function ask(title,options,answer,whyRight,whyWrong){
    q.textContent=title; opts.innerHTML=""; fb.className="explain"; next.style.display="none"; renderSteps();
    options.forEach(function(text,oi){
      var b=h("button","opt",text);
      b.addEventListener("click",function(){
        if(oi===answer){
          b.className="opt right";
          opts.querySelectorAll(".opt").forEach(function(x){x.disabled=true;});
          fb.className="explain show";
          fb.innerHTML="<b class='ok'>Đúng hướng!</b> "+whyRight;
          step++; renderSteps();
          next.style.display="inline-flex";
          next.textContent=step>=5?"Hoàn thành ca này":"Sang bước: "+stepNames[step];
        } else {
          wrongTries++;
          b.className="opt wrong"; b.disabled=true;
          head.innerHTML="<b>Ca "+(idx+1)+" / "+cases.length+"</b> · Đã xong: "+done+" ca · Lần thử sai: "+wrongTries;
          fb.className="explain show";
          fb.innerHTML="<b class='no'>Chưa đúng — thử lại bước này nhé.</b> "+whyWrong;
        }
      });
      opts.appendChild(b);
    });
  }
  function render(){
    step=0;
    head.innerHTML="<b>Ca "+(idx+1)+" / "+cases.length+"</b> · Đã xong: "+done+" ca · Lần thử sai: "+wrongTries;
    sym.className="notice warn";
    sym.innerHTML="<b>Dấu hiệu:</b> "+cases[idx].symptom;
    q.textContent="Bước 1: đọc kĩ dấu hiệu trên, rồi bắt đầu kiểm tra.";
    opts.innerHTML=""; fb.className="explain"; renderSteps();
    var go=h("button","btn primary","Đã xem dấu hiệu — chọn cách kiểm tra");
    go.addEventListener("click",function(){ step=1; askCheck(); });
    opts.appendChild(go); next.style.display="none";
  }
  function askCheck(){
    ask("Bước 2: kiểm tra điều gì trước?",cases[idx].checks,cases[idx].checkAnswer,
      cases[idx].checkWhy+" Giờ mới kết luận nguyên nhân.",
      "Cách kiểm tra này không chạm đúng dấu hiệu. Quay lại dấu hiệu: điều gì khác thường nhất, kiểm tra chỗ đó trước.");
  }
  function askCause(){
    ask("Bước 3: nguyên nhân khả nghi nhất là gì?",cases[idx].causes,cases[idx].answer,
      "Nguyên nhân khớp với dấu hiệu và kết quả kiểm tra. Giờ chọn cách khắc phục đúng nguyên nhân đó.",
      "Nguyên nhân này không giải thích được dấu hiệu. Đối chiếu lại kết quả kiểm tra ở bước 2 rồi chọn lại.");
  }
  function askFix(){
    ask("Bước 4: khắc phục thế nào cho đúng nguyên nhân?",cases[idx].fixes,cases[idx].fixAnswer,
      cases[idx].fix,
      "Cách này không sửa đúng nguyên nhân vừa tìm ra. Sửa đúng chỗ hỏng, không sửa lan man.");
  }
  function askRetest(){
    q.textContent="Bước 5: thử lại sau khi khắc phục"; opts.innerHTML=""; fb.className="explain"; renderSteps();
    var b=h("button","btn primary","Thử lại ngay");
    b.addEventListener("click",function(){
      b.disabled=true; done++;
      head.innerHTML="<b>Ca "+(idx+1)+" / "+cases.length+"</b> · Đã xong: "+done+" ca · Lần thử sai: "+wrongTries;
      fb.className="explain show";
      fb.innerHTML="<b class='ok'>"+cases[idx].retest+"</b> "+
        "<a href='"+ctx.href(cases[idx].link)+"'>Ôn lại nút "+cases[idx].link+" →</a>";
      step=5; renderSteps();
      next.style.display="inline-flex";
      next.textContent=idx===cases.length-1?"Xem kết quả trạm":"Ca tiếp theo";
    });
    opts.appendChild(b); next.style.display="none";
  }
  next.addEventListener("click",function(){
    if(step===2){ askCause(); return; }
    if(step===3){ askFix(); return; }
    if(step===4){ askRetest(); return; }
    if(step>=5){
      if(idx===cases.length-1){
        sym.className="notice good";
        sym.innerHTML="<b>Trạm chẩn đoán hoàn thành!</b> Em xử lí trọn quy trình "+done+"/"+cases.length+
          " ca (dấu hiệu → kiểm tra → nguyên nhân → khắc phục → thử lại), có "+wrongTries+" lần thử sai và tự sửa được. "+
          (wrongTries<=3?"Tư duy kỹ sư hệ thống rất chắc!":"Thử sai không sao — kỹ sư thật cũng kiểm tra, loại trừ dần như vậy.");
        opts.innerHTML=""; fb.className="explain"; next.style.display="none"; q.textContent="Kết quả"; stepsBar.innerHTML="";
        if(ctx.onDone)ctx.onDone(done,cases.length);
        return;
      }
      idx++; render();
    }
  });
  stage.appendChild(head); stage.appendChild(sym); stage.appendChild(stepsBar); stage.appendChild(q);
  stage.appendChild(opts); stage.appendChild(fb);
  var row=h("div","btnrow"); row.appendChild(next);
  el.appendChild(stage); el.appendChild(row);
  el.appendChild(notice("","Đây là <b>mô phỏng</b>: mọi thao tác chỉ diễn ra trên màn hình. Ngoài đời, lỗi điện và mở thùng máy là việc của thầy cô/người lớn — em quan sát dấu hiệu và báo lại."));
  render();
};

/* ---------- Giai đoạn 2: Mạng và Internet (6.x) + An toàn số (7.x) ---------- */
function pickRow(options,onPick){
  var el=h("div","opts"); var btns=[];
  options.forEach(function(o,i){ var b=h("button","opt",o);
    b.addEventListener("click",function(){ btns.forEach(function(x){x.classList.remove("sel");});
      b.classList.add("sel"); onPick(i,b); });
    btns.push(b); el.appendChild(b); });
  return el;
}
function flowBox(items){ /* [[title,sub,cls],...] */
  var el=h("div","flowbox");
  items.forEach(function(it,i){
    if(i)el.appendChild(h("span","flowarrow","→"));
    el.appendChild(h("div","flownode "+(it[2]||""),"<b>"+it[0]+"</b><small>"+(it[1]||"")+"</small>"));
  });
  return el;
}


function svgBox(inner,label){var d=h("div","svgwrap");d.setAttribute("role","img");d.setAttribute("aria-label",label||"Hình mô hình");
 d.innerHTML="<svg viewBox='0 0 720 260' xmlns='http://www.w3.org/2000/svg'>"+inner+"</svg>";return d;}
function circuitSvg(closed,sw1,sw2,broken){
 var col=closed?"#16a34a":"#94a3b8";
 return svgBox("<rect x='70' y='45' width='580' height='165' rx='24' fill='none' stroke='"+col+"' stroke-width='8' "+(broken?"stroke-dasharray='18 14'":"")+"/>" +
 "<circle cx='360' cy='45' r='34' fill='"+(closed?"#facc15":"#e5e7eb")+"' stroke='#92400e' stroke-width='5'/><text x='360' y='52' text-anchor='middle' font-size='22' font-weight='900'>ĐÈN</text>"+
 "<rect x='55' y='105' width='58' height='80' rx='10' fill='#334155'/><text x='84' y='150' text-anchor='middle' fill='white' font-size='20' font-weight='900'>PIN</text>"+
 "<line x1='220' y1='210' x2='"+(sw1?300:285)+"' y2='"+(sw1?210:165)+"' stroke='#0f766e' stroke-width='9' stroke-linecap='round'/><circle cx='220' cy='210' r='10' fill='#0f766e'/><circle cx='305' cy='210' r='10' fill='#0f766e'/><text x='262' y='242' text-anchor='middle' font-size='19' font-weight='800'>Công tắc 1</text>"+
 "<line x1='420' y1='210' x2='"+(sw2?500:485)+"' y2='"+(sw2?210:165)+"' stroke='#7c3aed' stroke-width='9' stroke-linecap='round'/><circle cx='420' cy='210' r='10' fill='#7c3aed'/><circle cx='505' cy='210' r='10' fill='#7c3aed'/><text x='462' y='242' text-anchor='middle' font-size='19' font-weight='800'>Công tắc 2</text>"+
 (broken?"<text x='650' y='135' text-anchor='middle' font-size='28' font-weight='900' fill='#dc2626'>ĐỨT</text>":""),
 "Sơ đồ mạch điện vòng kín có pin, hai công tắc và bóng đèn");}
function logicSvg(A,B,o,gateName){
 function wire(y,on,label){return "<line x1='90' y1='"+y+"' x2='285' y2='"+y+"' stroke='"+(on?"#16a34a":"#94a3b8")+"' stroke-width='8'/><circle cx='70' cy='"+y+"' r='28' fill='"+(on?"#bbf7d0":"#e5e7eb")+"'/><text x='70' y='"+(y+7)+"' text-anchor='middle' font-size='22' font-weight='900'>"+label+"="+(on?1:0)+"</text>";}
 return svgBox(wire(75,A,"A")+wire(185,B,"B")+"<path d='M285 45 L455 45 Q545 130 455 215 L285 215 Z' fill='#dbeafe' stroke='#2563eb' stroke-width='6'/><text x='390' y='138' text-anchor='middle' font-size='27' font-weight='900'>"+gateName+"</text>"+
 "<line x1='520' y1='130' x2='635' y2='130' stroke='"+(o?"#16a34a":"#dc2626")+"' stroke-width='9'/><circle cx='665' cy='130' r='32' fill='"+(o?"#facc15":"#fee2e2")+"'/><text x='665' y='138' text-anchor='middle' font-size='24' font-weight='900'>"+(o?1:0)+"</text>",
 "Sơ đồ cổng logic với hai đầu vào và đầu ra");}

function boardSvg(parts){
 var names={cpu:"CPU",ram:"RAM",ssd:"SSD",gpu:"GPU",psu:"NGUỒN",cable:"DÂY PHỤ",screen:"MÀN HÌNH"};
 var keys=Object.keys(parts); var inner="<rect x='25' y='20' width='670' height='220' rx='24' fill='#14532d'/>";
 keys.forEach(function(k,i){var x=45+(i%4)*165,y=42+Math.floor(i/4)*100,on=parts[k];
  inner+="<rect x='"+x+"' y='"+y+"' width='150' height='74' rx='14' fill='"+(on?"#dcfce7":"#fee2e2")+"' stroke='"+(on?"#16a34a":"#dc2626")+"' stroke-width='5'/><text x='"+(x+75)+"' y='"+(y+45)+"' text-anchor='middle' font-size='19' font-weight='900'>"+names[k]+"</text>";});
 return svgBox(inner,"Sơ đồ bo mạch lắp linh kiện gồm CPU, RAM, SSD, GPU, nguồn, dây phụ và màn hình");}


function netSvg(sw,branch,printer,internet){
 var rows="";
 for(var i=0;i<5;i++){var x=42+i*132,last=i===4,on=sw&&(!last||branch);
  rows+="<rect x='"+x+"' y='172' width='116' height='52' rx='10' fill='"+(on?"#bbf7d0":"#fee2e2")+"' stroke='"+(on?"#16a34a":"#dc2626")+"' stroke-width='4'/>"+
  "<line x1='"+(x+58)+"' y1='172' x2='360' y2='108' stroke='"+(on?"#16a34a":"#cbd5e1")+"' stroke-width='3'/>"+
  "<text x='"+(x+58)+"' y='195' text-anchor='middle' font-size='15' font-weight='900'>"+(last?"DÃY CUỐI":"DÃY "+(i+1))+"</text>"+
  "<text x='"+(x+58)+"' y='215' text-anchor='middle' font-size='13'>8 máy</text>";}
 return svgBox("<circle cx='360' cy='70' r='44' fill='"+(sw?"#dbeafe":"#fee2e2")+"' stroke='#2563eb' stroke-width='6'/><text x='360' y='66' text-anchor='middle' font-size='16' font-weight='900'>SWITCH</text><text x='360' y='86' text-anchor='middle' font-size='12'>trung tâm LAN</text>"+
 "<rect x='540' y='38' width='140' height='60' rx='14' fill='"+(printer&&sw?"#fef3c7":"#e5e7eb")+"'/><text x='610' y='74' text-anchor='middle' font-size='18' font-weight='900'>MÁY IN</text>"+
 "<circle cx='110' cy='68' r='42' fill='"+(internet&&sw?"#cffafe":"#e5e7eb")+"'/><text x='110' y='62' text-anchor='middle' font-size='14' font-weight='900'>ROUTER</text><text x='110' y='82' text-anchor='middle' font-size='12'>→ INTERNET</text>"+rows,
 "Sơ đồ mạng phòng Tin 40 máy: năm dãy mỗi dãy 8 máy nối vào switch trung tâm, máy in dùng chung và router ra Internet");}

/* 6.1 Mạng máy tính */
M.network=function(el){
  var state={switchOn:true,printer:true,internet:false};
  var stage=h("div","stage");
  var view=h("div"); var note=notice("","");
  var st=stats([["—","Máy in dùng chung"],["—","Chia sẻ tệp trong lớp"],["—","Internet"]]);
  function render(msg){
    view.innerHTML="";
    view.appendChild(flowBox([
      ["Máy của em","192.168.1.12",""],
      ["Bộ chuyển mạch",state.switchOn?"đang bật":"đang tắt",state.switchOn?"ok":"bad"],
      ["Máy in lớp",state.printer?"sẵn sàng":"mất kết nối",state.printer&&state.switchOn?"ok":"bad"],
      ["Internet",state.internet?"có đường ra":"chưa nối",state.internet&&state.switchOn?"ok":"warn"]]));
    var canPrint=state.switchOn&&state.printer;
    st.set(0,canPrint?"In được":"Không in được");
    st.set(1,state.switchOn?"Chia sẻ được":"Bị cô lập");
    st.set(2,state.switchOn&&state.internet?"Vào được":"Chưa vào được");
    note.className="notice "+(canPrint?"good":"bad");
    note.innerHTML=msg||(canPrint?
      "Lệnh in đi từ máy của em qua <b>bộ chuyển mạch</b> tới máy in dùng chung. Internet tắt vẫn in nội bộ được.":
      "Đường đi bị đứt ở "+(!state.switchOn?"<b>bộ chuyển mạch</b>":"<b>máy in</b>")+". Hãy sửa đúng chỗ đứt rồi gửi lại lệnh in.");
  }
  var ctl=h("div","controls");
  [["switchOn","Bộ chuyển mạch"],["printer","Máy in nối mạng"],["internet","Đường Internet"]].forEach(function(it){
    var b=h("button","btn",it[1]+": "+(state[it[0]]?"Bật":"Tắt"));
    b.addEventListener("click",function(){ state[it[0]]=!state[it[0]];
      b.textContent=it[1]+": "+(state[it[0]]?"Bật":"Tắt"); render(); });
    ctl.appendChild(b);
  });
  var print=h("button","btn primary","Gửi lệnh in bài làm");
  print.addEventListener("click",function(){
    render(state.switchOn&&state.printer?
      "<b>In thành công!</b> Cả lớp dùng chung một máy in nhờ mạng nội bộ, không cần mỗi máy một máy in.":
      "<b>Lệnh in không tới nơi.</b> Kiểm tra từng chặng: máy của em → bộ chuyển mạch → máy in.");
  });
  ctl.appendChild(print);
  stage.appendChild(h("p",null,"<b>Bật/tắt từng thiết bị</b> rồi gửi lệnh in. Quan sát chặng nào làm cả lớp mất máy in."));
  stage.appendChild(view); stage.appendChild(st.el);
  el.appendChild(stage); el.appendChild(ctl); el.appendChild(note); render();
};

/* 6.2 Gói tin và tuyến đường */
M.packets=function(el){
  var size=250, broken=false;
  var stage=h("div","stage"); var view=h("div"); var note=notice("","");
  var st=stats([["0","Gói tin"],["0 KB","Mỗi gói"],["—","Tuyến đường"]]);
  function render(){
    var n=Math.ceil(1000/size);
    view.innerHTML="";
    var grid=h("div","packetgrid");
    for(var i=0;i<n;i++)grid.appendChild(h("span","packet"+(broken&&i%3===1?" reroute":""),(i+1)));
    view.appendChild(grid);
    view.appendChild(flowBox([["Ảnh 1.000 KB","chia nhỏ",""],
      [broken?"Đường vòng B":"Đường chính A",broken?"tuyến A bị đứt":"nhanh nhất",broken?"warn":"ok"],
      ["Máy bạn","ghép đúng thứ tự","ok"]]));
    st.set(0,n); st.set(1,size+" KB"); st.set(2,broken?"Đi vòng, chậm hơn":"Đường chính");
    note.className="notice "+(broken?"warn":"good");
    note.innerHTML=broken?
      "Một tuyến bị đứt, các gói <b>tự tìm đường vòng</b> và vẫn tới nơi. Mỗi gói mang số thứ tự nên máy nhận ghép lại đúng ảnh.":
      "Ảnh được chia thành <b>"+n+" gói</b>, mỗi gói có địa chỉ đến và số thứ tự. Gói nhỏ đi len lỏi qua mạng dễ hơn một khối lớn.";
  }
  var ctl=h("div","controls");
  var s=slider("Kích thước mỗi gói",50,500,250,50,"KB");
  s.input.addEventListener("input",function(){ size=+s.input.value; render(); });
  ctl.appendChild(s.wrap);
  var br=h("button","btn","Làm đứt tuyến chính");
  br.addEventListener("click",function(){ broken=!broken;
    br.textContent=broken?"Nối lại tuyến chính":"Làm đứt tuyến chính"; render(); });
  ctl.appendChild(br);
  stage.appendChild(h("p",null,"<b>Kéo kích thước gói</b> và thử làm đứt tuyến chính. Ảnh có tới nơi không?"));
  stage.appendChild(view); stage.appendChild(st.el);
  el.appendChild(stage); el.appendChild(ctl); el.appendChild(note); render();
};

/* 6.3 DNS */
M.dns=function(el){
  var book={"truonghoc.edu.vn":"203.0.113.15","thuvien.edu.vn":"203.0.113.40","cosputer.example":"198.51.100.7"};
  var cache={};
  var stage=h("div","stage"); var view=h("div"); var note=notice("","");
  var st=stats([["0","Lần hỏi DNS"],["—","Địa chỉ tìm được"],["—","Nguồn trả lời"]]);
  var asks=0;
  function lookup(name){
    var hit=!!cache[name];
    if(!hit){ asks++; cache[name]=book[name]; }
    view.innerHTML="";
    view.appendChild(flowBox([["Em gõ",name,""],
      [hit?"Bộ nhớ đệm":"Máy chủ DNS",hit?"đã nhớ sẵn":"tra danh bạ",hit?"ok":"warn"],
      ["Máy chủ web",book[name],"ok"]]));
    st.set(0,asks); st.set(1,book[name]); st.set(2,hit?"Bộ nhớ đệm":"DNS");
    note.className="notice good";
    note.innerHTML=hit?
      "Lần này máy <b>nhớ sẵn trong bộ nhớ đệm</b> nên không cần hỏi DNS nữa — nhanh hơn.":
      "DNS dịch tên dễ nhớ <b>"+name+"</b> thành địa chỉ số <b>"+book[name]+"</b> để máy tính tìm đúng máy chủ.";
  }
  var ctl=h("div","controls");
  Object.keys(book).forEach(function(name){
    var b=h("button","btn","Mở "+name);
    b.addEventListener("click",function(){ lookup(name); });
    ctl.appendChild(b);
  });
  var wrong=h("button","btn","Gõ sai: truonghoc.edu.com");
  wrong.addEventListener("click",function(){
    view.innerHTML=""; view.appendChild(flowBox([["Em gõ","truonghoc.edu.com","bad"],
      ["Máy chủ DNS","không có tên này","bad"],["Kết quả","không mở được","bad"]]));
    st.set(1,"Không tìm thấy"); st.set(2,"DNS");
    note.className="notice bad";
    note.innerHTML="Sai một chữ trong tên miền là DNS tra ra <b>địa chỉ khác hoặc không có</b>. Đây cũng là cách trang giả mạo đánh lừa: tên gần giống trang thật.";
  });
  ctl.appendChild(wrong);
  stage.appendChild(h("p",null,"<b>Bấm mở một trang</b>, rồi mở lại lần nữa để thấy bộ nhớ đệm giúp nhanh thế nào."));
  stage.appendChild(view); stage.appendChild(st.el);
  el.appendChild(stage); el.appendChild(ctl); el.appendChild(note); lookup("truonghoc.edu.vn");
};

/* 6.4 Website và máy chủ */
M.webserver=function(el){
  var serverOn=true, cache=false;
  var stage=h("div","stage"); var view=h("div"); var note=notice("","");
  var st=stats([["—","Máy chủ"],["—","Bản sao trong máy em"],["—","Trang hiển thị"]]);
  function render(msg,cls){
    view.innerHTML="";
    view.appendChild(flowBox([["Trình duyệt","xin trang web",""],
      ["Máy chủ",serverOn?"luôn bật, gửi bản sao":"đang tắt",serverOn?"ok":"bad"],
      ["Màn hình của em",cache?"có bản sao cũ":"chưa có gì",cache?"warn":""]]));
    st.set(0,serverOn?"Đang bật":"Đang tắt");
    st.set(1,cache?"Có":"Chưa có");
    st.set(2,serverOn||cache?"Xem được":"Không xem được");
    note.className="notice "+(cls||"");
    note.innerHTML=msg;
  }
  var ctl=h("div","controls");
  var open=h("button","btn primary","Mở trang web");
  open.addEventListener("click",function(){
    if(serverOn){ cache=true;
      render("<b>Trang hiện lên.</b> Máy chủ gửi một <b>bản sao</b> về trình duyệt; bản gốc vẫn nằm trên máy chủ.","good");
    } else if(cache){
      render("Máy chủ tắt nhưng em vẫn thấy <b>bản sao cũ</b> trong bộ nhớ đệm. Nội dung mới sẽ không cập nhật được.","warn");
    } else {
      render("<b>Không mở được.</b> Trang web không nằm trong máy em; máy chủ tắt thì không ai gửi bản sao về.","bad");
    }
  });
  var toggle=h("button","btn","Tắt máy chủ");
  toggle.addEventListener("click",function(){ serverOn=!serverOn;
    toggle.textContent=serverOn?"Tắt máy chủ":"Bật máy chủ";
    render(serverOn?"Máy chủ đã bật lại, sẵn sàng gửi trang cho mọi người.":"Máy chủ đã tắt. Thử mở trang web xem sao.",serverOn?"good":"warn"); });
  var clear=h("button","btn","Xóa bản sao đệm");
  clear.addEventListener("click",function(){ cache=false;
    render("Đã xóa bản sao trong máy. Lần mở sau phải xin lại từ máy chủ.",""); });
  ctl.appendChild(open); ctl.appendChild(toggle); ctl.appendChild(clear);
  stage.appendChild(h("p",null,"<b>Mở trang, tắt máy chủ, mở lại.</b> Trang web thực ra “ở” đâu?"));
  stage.appendChild(view); stage.appendChild(st.el);
  el.appendChild(stage); el.appendChild(ctl); el.appendChild(note);
  render("Bấm <b>Mở trang web</b> để trình duyệt xin một bản sao từ máy chủ.","");
};

/* 6.5 Thư điện tử và đám mây */
M.cloudmail=function(el){
  var online=true, sent=false, synced=false;
  var stage=h("div","stage"); var view=h("div"); var note=notice("","");
  var st=stats([["—","Hộp thư đi"],["—","Máy chủ đám mây"],["—","Máy tính bảng"]]);
  function render(msg,cls){
    view.innerHTML="";
    view.appendChild(flowBox([["Máy của em",sent?"đã soạn thư + tệp":"chưa gửi gì",sent?"ok":""],
      ["Đám mây",synced?"đã giữ một bản":"chưa có bản",synced?"ok":"warn"],
      ["Máy tính bảng",synced?"đồng bộ xong":"chưa thấy tệp",synced?"ok":""]]));
    st.set(0,sent?(online?"Đã gửi":"Đang chờ mạng"):"Trống");
    st.set(1,synced?"Có bản sao":"Chưa có");
    st.set(2,synced?"Đã đồng bộ":"Chưa đồng bộ");
    note.className="notice "+(cls||""); note.innerHTML=msg;
  }
  var ctl=h("div","controls");
  var send=h("button","btn primary","Gửi thư kèm bài làm");
  send.addEventListener("click",function(){ sent=true;
    if(online){ synced=true;
      render("<b>Đã gửi và đồng bộ.</b> Tệp nằm trên máy chủ đám mây nên mở máy tính bảng cũng thấy.","good");
    } else {
      render("<b>Thư nằm chờ trong hộp thư đi.</b> Không có mạng, thư chưa đi đâu được. Bật mạng lại để gửi.","warn");
    } });
  var net=h("button","btn","Tắt mạng");
  net.addEventListener("click",function(){ online=!online;
    net.textContent=online?"Tắt mạng":"Bật mạng lại";
    if(online&&sent&&!synced){ synced=true;
      render("<b>Có mạng trở lại:</b> thư tự gửi đi và tệp đồng bộ lên đám mây.","good");
    } else render(online?"Mạng đã bật.":"Mạng đã tắt. Thử gửi thư xem điều gì xảy ra.",online?"good":"warn"); });
  var del=h("button","btn","Xóa tệp trên máy của em");
  del.addEventListener("click",function(){
    render(synced?
      "Xóa trên máy của em nhưng <b>bản trên đám mây vẫn còn</b> — đó là sức mạnh của đồng bộ, cũng là lí do phải nghĩ trước khi đưa tệp lên.":
      "Chưa đồng bộ mà đã xóa thì tệp <b>mất thật</b>. Hãy gửi/đồng bộ trước.",synced?"good":"bad"); });
  ctl.appendChild(send); ctl.appendChild(net); ctl.appendChild(del);
  stage.appendChild(h("p",null,"<b>Gửi thư, tắt mạng, xóa tệp</b> và quan sát bản sao trên đám mây."));
  stage.appendChild(view); stage.appendChild(st.el);
  el.appendChild(stage); el.appendChild(ctl); el.appendChild(note);
  render("“Đám mây” thực ra là <b>máy chủ của người khác</b> đặt ở trung tâm dữ liệu, luôn bật để giữ tệp cho em.","");
};

/* 6.6 Wi-Fi */
M.wifi=function(el){
  var dist=3, walls=0;
  var stage=h("div","stage"); var view=h("div"); var note=notice("","");
  var st=stats([["0%","Độ mạnh sóng"],["0 Mb/s","Tốc độ ước tính minh họa"],["—","Trải nghiệm"]]);
  function render(){
    var signal=Math.max(4,Math.round(100-dist*3.2-walls*16));
    var speed=Math.max(1,Math.round(signal*1.4));
    view.innerHTML="";
    var bars=h("div","signalbars");
    for(var i=1;i<=5;i++)bars.appendChild(h("i",signal>=i*18?"on":""));
    view.appendChild(flowBox([["Bộ phát Wi-Fi","phòng giáo viên",""],
      ["Khoảng cách",dist+" m · "+walls+" bức tường",signal>55?"ok":signal>28?"warn":"bad"],
      ["Máy của em",signal+"% sóng",signal>55?"ok":signal>28?"warn":"bad"]]));
    view.appendChild(bars);
    st.set(0,signal+"%"); st.set(1,speed+" Mb/s");
    st.set(2,signal>55?"Mượt":signal>28?"Chậm, chờ tải":"Rất yếu, dễ rớt");
    note.className="notice "+(signal>55?"good":signal>28?"warn":"bad");
    note.innerHTML=signal>55?
      "Sóng mạnh: gần bộ phát và ít vật cản. Dữ liệu được mã hóa thành sóng vô tuyến bay qua không khí.":
      signal>28?"Sóng yếu dần vì <b>khoảng cách và tường</b> hấp thụ sóng. Cách sửa: đến gần hơn hoặc đặt bộ phát ở vị trí thoáng.":
      "Sóng quá yếu: máy phải gửi lại nhiều lần nên rất chậm. Kỹ sư sẽ <b>dời bộ phát</b> hoặc thêm điểm phát sóng.";
  }
  var ctl=h("div","controls");
  var s1=slider("Khoảng cách tới bộ phát",1,25,3,1,"m");
  s1.input.addEventListener("input",function(){ dist=+s1.input.value; render(); });
  var s2=slider("Số bức tường chắn",0,4,0,1,"tường");
  s2.input.addEventListener("input",function(){ walls=+s2.input.value; render(); });
  ctl.appendChild(s1.wrap); ctl.appendChild(s2.wrap);
  stage.appendChild(h("p",null,"<b>Kéo khoảng cách và số tường</b> để tìm vì sao góc lớp sóng yếu hơn bàn đầu."));
  stage.appendChild(view); stage.appendChild(st.el);
  el.appendChild(stage); el.appendChild(ctl); el.appendChild(note); render();
};

/* 7.1 Mật khẩu mạnh */
M.password=function(el){
  var stage=h("div","stage"); var fig=fig100("password");
  var inp=h("input","txtin"); inp.type="text"; inp.value="123456"; inp.maxLength=48;
  inp.setAttribute("aria-label","Thử một mật khẩu mẫu, không nhập mật khẩu thật");
  var reuse=false;
  var st=stats([["—","Độ mạnh"],["—","Thời gian đoán ước tính minh họa"],["—","Dùng lại nơi khác"]]);
  var meter=bar("Độ mạnh mật khẩu");
  var note=notice("warn","Chỉ thử mật khẩu <b>mẫu</b> ở đây. Tuyệt đối không gõ mật khẩu thật của em vào bất kì trang lạ nào.");
  function render(){
    var p=inp.value, pool=0;
    if(/[a-z]/.test(p))pool+=26; if(/[A-Z]/.test(p))pool+=26;
    if(/[0-9]/.test(p))pool+=10; if(/[^A-Za-z0-9]/.test(p))pool+=32;
    var common=/^(123456|password|matkhau|qwerty|111111|abc123)/i.test(p);
    var bits=pool?Math.round(p.length*Math.log2(pool)):0;
    if(common)bits=Math.min(bits,8);
    var pct=Math.min(100,bits*1.4);
    meter.set(pct,bits+" bit");
    st.set(0,common?"Rất yếu — quá quen thuộc":bits<35?"Yếu":bits<60?"Khá":bits<90?"Mạnh":"Rất mạnh");
    st.set(1,common||bits<28?"Vài giây":bits<45?"Vài giờ":bits<65?"Nhiều năm":"Hàng thế kỉ");
    st.set(2,reuse?"Có — nguy hiểm":"Không");
    if(reuse){ note.className="notice bad";
      note.innerHTML="Mật khẩu mạnh đến đâu mà <b>dùng chung mọi nơi</b> thì một nơi lộ là mất tất cả. Mỗi tài khoản một mật khẩu riêng.";
    } else if(common){ note.className="notice bad";
      note.innerHTML="Đây là mật khẩu kẻ xấu thử <b>đầu tiên</b>. Hãy dùng một câu dài dễ nhớ với riêng em, ví dụ ghép 4 từ không liên quan.";
    } else if(bits>=60){ note.className="notice good";
      note.innerHTML="Tốt! <b>Dài</b> quan trọng hơn kí tự lạ. Giữ bí mật, không chia sẻ cho bất kì ai, kể cả người tự xưng là thầy cô qua tin nhắn.";
    } else { note.className="notice warn";
      note.innerHTML="Thêm độ dài sẽ mạnh lên rất nhanh. Một <b>cụm từ dài</b> dễ nhớ mà khó đoán hơn một dãy ngắn đầy kí tự lạ.";
    }
    var col=common||bits<35?"#dc2626":bits<60?"#d97706":"#16a34a";
    var dots="";for(var i=0;i<Math.min(28,p.length);i++)dots+='<circle cx="'+(292+i*15)+'" cy="104" r="5" fill="#334155"/>';
    var classes=[["a-z",/[a-z]/.test(p)],["A-Z",/[A-Z]/.test(p)],["0-9",/[0-9]/.test(p)],["#!?",/[^A-Za-z0-9]/.test(p)]],chips="";
    classes.forEach(function(c,i){chips+=cell100(292+i*104,196,92,42,c[1]?"#dcfce7":"#e5e7eb",c[1]?"#16a34a":"#94a3b8",c[1]?4:3)+
      T100(338+i*104,224,c[0],"cv-label cv-dark");});
    var accounts="";
    if(reuse){["Học tập","Thư viện","Trò chơi"].forEach(function(a,i){var x=292+i*140;
      accounts+=cell100(x,252,126,44,"#fee2e2","#dc2626",3)+T100(x+63,272,a,"cv-small cv-dark")+T100(x+63,290,"cùng một khóa","cv-small cv-dark");});}
    fig.innerHTML=svg100("Mật khẩu mạnh — dài và riêng cho từng tài khoản",
      '<path d="M170 78 L238 104 V168 C238 222 208 252 170 268 C132 252 102 222 102 168 V104 Z" fill="'+col+'" opacity="0.18" stroke="'+col+'" stroke-width="6"/>'+
      T100(170,168,bits,"cv-big cv-dark")+T100(170,198,"bit độ mạnh","cv-small")+
      T100(170,296,common?"QUÁ QUEN THUỘC":bits<35?"YẾU":bits<60?"KHÁ":bits<90?"MẠNH":"RẤT MẠNH","cv-label")+
      T100(292,86,"Độ dài: "+p.length+" kí tự (chỉ hiện chấm, không hiện mật khẩu)","cv-small","start")+dots+
      track100(292,126,420,30,pct/100,col)+
      T100(292,182,"Thời gian đoán minh họa: "+(common||bits<28?"vài giây":bits<45?"vài giờ":bits<65?"nhiều năm":"hàng thế kỉ"),"cv-label","start")+chips+accounts+
      (reuse?"":T100(292,280,"Mỗi tài khoản một mật khẩu riêng","cv-label","start")),
      "Thử mẫu dài hơn: thanh độ mạnh và khiên đổi màu theo trạng thái");
  }
  inp.addEventListener("input",render);
  var ctl=h("div","controls");
  ["123456","MeoCon2026","song-xanh-trang-sang-7"].forEach(function(sample){
    var b=h("button","btn","Thử: "+sample);
    b.addEventListener("click",function(){ inp.value=sample; render(); });
    ctl.appendChild(b);
  });
  var rb=h("button","btn","Dùng lại mật khẩu này mọi nơi: Tắt");
  rb.addEventListener("click",function(){ reuse=!reuse;
    rb.textContent="Dùng lại mật khẩu này mọi nơi: "+(reuse?"Bật":"Tắt"); render(); });
  ctl.appendChild(rb);
  stage.appendChild(h("p",null,"<b>Thử các mật khẩu mẫu</b> và tự gõ một cụm từ dài. Điều gì làm mật khẩu mạnh lên nhanh nhất?"));
  var wrap=h("div"); wrap.appendChild(inp); stage.appendChild(wrap);
  stage.appendChild(meter.el); stage.appendChild(st.el);
  el.appendChild(fig); el.appendChild(stage); el.appendChild(ctl); el.appendChild(note); render();
};


/* 7.2 Thư giả và lừa đảo — soi tên hiển thị / địa chỉ thật / liên kết mô phỏng (không bấm được) */
M.phishing=function(el){
  var cases=[
   {name:"Ngân hàng ABC",addr:"hotro@abc-bank-secure.xyz",link:"abc-bank-secure.xyz/xac-minh-tai-khoan",
    body:"Tài khoản của bạn sắp bị khóa! Bấm vào liên kết và nhập mật khẩu ngay trong 10 phút.",
    clues:["Địa chỉ gửi lạ, đuôi .xyz — không phải tên miền chính thức của ngân hàng","Liên kết mô phỏng trỏ tới trang lạ xin mật khẩu","Dọa khóa tài khoản, ép làm ngay trong 10 phút"],fake:true},
   {name:"Thư viện trường",addr:"thuvien@truonghoc.edu.vn",link:"(không có liên kết)",
    body:"Sách em mượn đến hạn trả vào thứ Sáu. Em mang sách tới thư viện nhé, không cần bấm liên kết nào.",
    clues:["Địa chỉ đúng tên miền của trường (.edu.vn)","Không có liên kết, không xin mật khẩu","Không dọa nạt, không ép thời gian"],fake:false},
   {name:"Trúng thưởng",addr:"qua-tang@nhan-qua-mien-phi.top",link:"nhan-qua-mien-phi.top/nhan-dien-thoai",
    body:"Chúc mừng! Em trúng điện thoại. Gửi họ tên, địa chỉ nhà và ảnh chụp để nhận quà.",
    clues:["Quà từ trên trời rơi xuống, em không hề dự thi","Xin thông tin cá nhân: họ tên, địa chỉ nhà, ảnh chụp","Địa chỉ gửi và liên kết đều lạ, đuôi .top"],fake:true},
   {name:"Thư viện trường",addr:"thuvien@truonghoc-edu.vn",link:"truonghoc-edu.vn/dang-nhap",
    body:"Tài khoản thư viện của em cần xác minh. Bấm liên kết và đăng nhập lại để tiếp tục mượn sách.",
    clues:["Tên hiển thị giống hệt thư viện trường, nhưng địa chỉ thật lệch: truonghoc-edu.vn thay vì truonghoc.edu.vn","Liên kết mô phỏng dẫn tới trang đăng nhập lạ — nơi xin mật khẩu","Tên hiển thị ai cũng đặt được; phải soi địa chỉ thật phía sau"],fake:true}];
  var idx=0, score=0, answered=false;
  var stage=h("div","stage"); var head=h("p",null,"");
  var mail=h("div","mailbox"); var fb=h("div","explain");
  var next=h("button","btn primary","Thư tiếp theo"); next.style.display="none";
  function render(){
    answered=false;
    head.innerHTML="<b>Thư "+(idx+1)+" / "+cases.length+"</b> · Nhận diện đúng: "+score;
    mail.innerHTML="<div class='mailfrom'>Tên hiển thị: "+cases[idx].name+"</div>"+
      "<div class='mailfrom'>Địa chỉ người gửi thật: &lt;"+cases[idx].addr+"&gt;</div>"+
      "<p>"+cases[idx].body+"</p>"+
      "<p>Liên kết trong thư (mô phỏng, <b>không bấm được</b>): <span style='text-decoration:underline dotted'>"+cases[idx].link+"</span></p>";
    fb.className="explain"; next.style.display="none";
  }
  var opts=pickRow(["Có vẻ thư thật — vẫn kiểm tra lại","Thư giả — lừa đảo"],function(i){
    if(answered)return; answered=true;
    var right=(i===1)===cases[idx].fake;
    if(right)score++;
    head.innerHTML="<b>Thư "+(idx+1)+" / "+cases.length+"</b> · Nhận diện đúng: "+score;
    fb.className="explain show";
    fb.innerHTML=(right?"<b class='ok'>Nhận diện đúng!</b> ":"<b class='no'>Chưa đúng.</b> ")+
      "<b>Dấu hiệu:</b> "+cases[idx].clues.join("; ")+". "+
      (cases[idx].fake?
        "Cách xử lí: <b>không bấm liên kết, không trả lời, báo thầy cô hoặc bố mẹ</b>.":
        "Thư này có vẻ thật, nhưng <b>thư thật cũng không an toàn tuyệt đối</b>: địa chỉ người gửi vẫn có thể bị giả mạo. Việc quan trọng thì kiểm tra lại qua kênh chính thức của trường hoặc hỏi người lớn trước khi làm theo.");
    next.style.display="inline-flex";
    next.textContent=idx===cases.length-1?"Xem kết quả":"Thư tiếp theo";
  });
  next.addEventListener("click",function(){
    if(idx===cases.length-1){
      mail.innerHTML="<p><b>Hoàn thành!</b> Em nhận diện đúng "+score+"/"+cases.length+" thư.</p>"+
        "<p>Quy tắc vàng: <b>dừng lại — soi địa chỉ thật và liên kết — hỏi người lớn</b> trước khi bấm bất cứ liên kết lạ nào. Tên hiển thị đẹp đến đâu cũng không chứng minh thư là thật.</p>";
      fb.className="explain"; next.style.display="none"; return;
    }
    idx++; render();
  });
  stage.appendChild(h("p",null,"<b>Soi ba thứ trước khi quyết định:</b> tên hiển thị, địa chỉ người gửi thật và liên kết (mô phỏng, không bấm được)."));
  stage.appendChild(head); stage.appendChild(mail);
  el.appendChild(stage); el.appendChild(opts); el.appendChild(fb);
  var row=h("div","btnrow"); row.appendChild(next); el.appendChild(row); render();
};

/* 7.3 Sao lưu dữ liệu */
M.backup=function(el){
  var copies={may:true,usb:false,cloud:false};
  var stage=h("div","stage"); var view=h("div"); var note=notice("","");
  var st=stats([["1","Số bản sao"],["—","Nơi giữ bản sao"],["—","Mức an toàn"]]);
  function count(){ return (copies.may?1:0)+(copies.usb?1:0)+(copies.cloud?1:0); }
  function render(msg,cls){
    view.innerHTML="";
    view.appendChild(flowBox([["Bài làm trên máy",copies.may?"còn":"đã mất",copies.may?"ok":"bad"],
      ["USB ở nhà",copies.usb?"có bản sao":"chưa sao lưu",copies.usb?"ok":"warn"],
      ["Đám mây",copies.cloud?"có bản sao":"chưa sao lưu",copies.cloud?"ok":"warn"]]));
    var n=count();
    st.set(0,n); st.set(1,[copies.may?"Máy":null,copies.usb?"USB":null,copies.cloud?"Đám mây":null].filter(Boolean).join(" · ")||"Không còn nơi nào");
    st.set(2,n>=3?"Rất an toàn":n===2?"Khá an toàn":n===1?"Nguy hiểm":"Mất trắng");
    note.className="notice "+(cls||""); note.innerHTML=msg;
  }
  var ctl=h("div","controls");
  var bUsb=h("button","btn","Sao lưu vào USB");
  bUsb.addEventListener("click",function(){ copies.usb=true;
    render("Đã có thêm một bản ở <b>nơi khác</b>. Máy hỏng vẫn còn USB.","good"); });
  var bCloud=h("button","btn","Sao lưu lên đám mây");
  bCloud.addEventListener("click",function(){ copies.cloud=true;
    render("Ba bản ở ba nơi: đây là tinh thần <b>quy tắc 3-2-1</b> của kỹ sư dữ liệu.","good"); });
  var bCrash=h("button","btn","Máy hỏng bất ngờ!");
  bCrash.addEventListener("click",function(){ var had=copies.usb||copies.cloud; copies.may=false;
    render(had?"Máy hỏng nhưng <b>bài làm vẫn còn</b> nhờ bản sao lưu. Khôi phục lại là xong.":
      "<b>Mất trắng!</b> Chỉ một bản duy nhất trên máy hỏng. Sao lưu phải làm <b>trước</b> khi sự cố xảy ra.",had?"good":"bad"); });
  var bReset=h("button","btn","Làm lại từ đầu");
  bReset.addEventListener("click",function(){ copies={may:true,usb:false,cloud:false};
    render("Bài làm mới chỉ có một bản trên máy. Em sẽ sao lưu ở đâu trước?","warn"); });
  ctl.appendChild(bUsb); ctl.appendChild(bCloud); ctl.appendChild(bCrash); ctl.appendChild(bReset);
  stage.appendChild(h("p",null,"<b>Sao lưu trước, rồi cho máy hỏng thử.</b> Bài làm của em còn không?"));
  stage.appendChild(view); stage.appendChild(st.el);
  el.appendChild(stage); el.appendChild(ctl); el.appendChild(note);
  render("Hiện bài làm chỉ có <b>một bản</b>. Một sự cố là mất hết.","warn");
};

/* 7.4 Quyền riêng tư và dấu chân số */
M.footprint=function(el){
  var items=[
   {t:"Ảnh lớp đi dã ngoại (không ghi tên trường)",risk:1},
   {t:"Họ tên đầy đủ + lớp + trường",risk:3},
   {t:"Địa chỉ nhà và giờ bố mẹ đi vắng",risk:3},
   {t:"Bài thơ em tự sáng tác",risk:0},
   {t:"Mật khẩu tài khoản học tập",risk:3},
   {t:"Ảnh thú cưng nhà em",risk:1}];
  var chosen={};
  var stage=h("div","stage"); var note=notice("","");
  var st=stats([["0","Mục định đăng"],["0","Điểm rủi ro"],["—","Đánh giá"]]);
  function render(){
    var n=0,risk=0;
    items.forEach(function(it,i){ if(chosen[i]){ n++; risk+=it.risk; } });
    st.set(0,n); st.set(1,risk);
    st.set(2,risk===0?"An toàn":risk<=2?"Cân nhắc thêm":"Nguy hiểm");
    note.className="notice "+(risk===0?"good":risk<=2?"warn":"bad");
    note.innerHTML=risk===0?
      "Lựa chọn an toàn. Nhớ: đăng lên rồi, người khác có thể <b>chụp màn hình và chia sẻ lại</b>; xóa bài gốc không xóa được mọi bản sao.":
      risk<=2?"Khá ổn, nhưng hãy hỏi: <b>ai xem được, có lộ vị trí/thông tin riêng không?</b> Đặt chế độ chỉ bạn bè và hỏi ý bố mẹ.":
      "<b>Dừng lại!</b> Thông tin này có thể giúp người lạ tìm tới em ngoài đời. Không đăng địa chỉ, lịch sinh hoạt, mật khẩu hay thông tin định danh chi tiết.";
  }
  var list=h("div","opts");
  items.forEach(function(it,i){
    var b=h("button","opt","Đăng: "+it.t);
    b.addEventListener("click",function(){ chosen[i]=!chosen[i];
      b.classList.toggle("sel",!!chosen[i]); render(); });
    list.appendChild(b);
  });
  var del=h("button","btn","Xóa bài đã đăng");
  del.addEventListener("click",function(){
    note.className="notice warn";
    note.innerHTML="Xóa bài gốc chỉ gỡ bản của em. Nếu ai đó đã <b>chụp màn hình, tải về hoặc chia sẻ</b> thì dấu chân số vẫn còn. Nghĩ trước khi đăng luôn rẻ hơn sửa sau.";
  });
  stage.appendChild(h("p",null,"<b>Chọn những gì em định đăng</b> lên mạng và xem điểm rủi ro thay đổi."));
  stage.appendChild(st.el);
  el.appendChild(stage); el.appendChild(list);
  var row=h("div","btnrow"); row.appendChild(del); el.appendChild(row);
  el.appendChild(note); render();
};

/* 7.5 Ứng xử văn minh */
M.civility=function(el){
  var cases=[
   {s:"Bạn cùng lớp đăng bài vẽ, một bạn khác bình luận chê bai nặng lời. Em thấy bình luận đó.",
    opts:["Bấm thích cho vui","Nhắn riêng động viên bạn vẽ, báo thầy cô nếu chê bai tiếp diễn","Chê thêm cho bạn ấy quê"],
    answer:1,why:"Đứng về phía bạn bị tổn thương và báo người lớn là cách dập bắt nạt trên mạng. Im lặng hùa theo làm tổn thương lớn hơn."},
   {s:"Trong trò chơi điện tử, một người lạ nhắn tin hỏi em học trường nào, nhà ở đâu.",
    opts:["Trả lời thật cho lịch sự","Không trả lời thông tin riêng, chặn và báo bố mẹ/thầy cô","Hẹn gặp để làm quen"],
    answer:1,why:"Người lạ trên mạng không cần biết trường và nhà của em. Chặn, báo người lớn và không hẹn gặp."},
   {s:"Em lỡ gửi một tin nhắn làm bạn buồn trong nhóm lớp.",
    opts:["Xóa tin rồi coi như chưa có gì","Xin lỗi bạn rõ ràng, rút lại lời nói và không lặp lại","Đổ lỗi cho bạn nhạy cảm"],
    answer:1,why:"Xóa tin không xóa cảm xúc của bạn. Xin lỗi thật lòng là cách sửa lỗi văn minh nhất, trên mạng cũng như ngoài đời."}];
  var idx=0,score=0,answered=false;
  var stage=h("div","stage"); var head=h("p",null,"");
  var box=notice("warn",""); box.style.fontSize="18px";
  var fb=h("div","explain"); var opts=h("div","opts");
  var next=h("button","btn primary","Tình huống tiếp theo"); next.style.display="none";
  function render(){
    answered=false;
    head.innerHTML="<b>Tình huống "+(idx+1)+" / "+cases.length+"</b> · Ứng xử đúng: "+score;
    box.innerHTML="<b>Tình huống:</b> "+cases[idx].s;
    fb.className="explain"; next.style.display="none"; opts.innerHTML="";
    cases[idx].opts.forEach(function(o,i){
      var b=h("button","opt",o);
      b.addEventListener("click",function(){
        if(answered)return; answered=true;
        var right=i===cases[idx].answer;
        if(right)score++;
        opts.querySelectorAll(".opt").forEach(function(x,j){ x.disabled=true;
          if(j===cases[idx].answer)x.className="opt right"; });
        if(!right)b.className="opt wrong";
        head.innerHTML="<b>Tình huống "+(idx+1)+" / "+cases.length+"</b> · Ứng xử đúng: "+score;
        fb.className="explain show";
        fb.innerHTML=(right?"<b class='ok'>Ứng xử văn minh!</b> ":"<b class='no'>Chưa ổn.</b> ")+cases[idx].why;
        next.style.display="inline-flex";
        next.textContent=idx===cases.length-1?"Xem kết quả":"Tình huống tiếp theo";
      });
      opts.appendChild(b);
    });
  }
  next.addEventListener("click",function(){
    if(idx===cases.length-1){
      box.className="notice good";
      box.innerHTML="<b>Hoàn thành!</b> Em ứng xử đúng "+score+"/"+cases.length+" tình huống. Quy tắc nhớ mãi: điều không nói ngoài đời thì trên mạng cũng không nói.";
      fb.className="explain"; opts.innerHTML=""; next.style.display="none"; return;
    }
    idx++; render();
  });
  stage.appendChild(head); stage.appendChild(box);
  el.appendChild(stage); el.appendChild(opts); el.appendChild(fb);
  var row=h("div","btnrow"); row.appendChild(next); el.appendChild(row); render();
};

/* 7.6 Trò chơi và thời gian màn hình */
M.screentime=function(el){
  var game=60, move=60, sleep=9;
  var stage=h("div","stage"); var note=notice("",""); var fig=fig100("screentime");
  var st=stats([["—","Chơi trò chơi điện tử"],["—","Vận động"],["—","Giấc ngủ"]]);
  var meter=bar("Mức cân bằng trong ngày");
  function render(){
    var score=100;
    if(game>120)score-=(game-120)/3;
    if(move<60)score-=(60-move)*0.8;
    if(sleep<9)score-=(9-sleep)*18;
    score=Math.max(5,Math.min(100,Math.round(score)));
    meter.set(score,score+"/100");
    st.set(0,game+" phút"); st.set(1,move+" phút"); st.set(2,sleep+" giờ");
    note.className="notice "+(score>=80?"good":score>=55?"warn":"bad");
    note.innerHTML=score>=80?
      "Ngày cân bằng: chơi điều độ, vận động đủ, ngủ đủ. Mắt nghỉ theo quy tắc <b>20-20-20 (20 phút · 20 feet ≈ 6 m · 20 giây)</b>: 20 phút nhìn màn hình, nhìn xa khoảng 6 mét (20 feet) trong 20 giây.":
      score>=55?"Bắt đầu lệch cân bằng. Thử giảm giờ chơi hoặc tăng vận động/giấc ngủ và xem điểm thay đổi.":
      "<b>Mắt và não đang quá tải.</b> Chơi quá lâu, ít vận động và thiếu ngủ làm giảm tập trung học tập. Hãy sắp xếp lại ngày của em.";
    var other=Math.max(0,24-sleep-game/60-move/60);
    var segs=[["Ngủ "+sleep+" giờ",sleep,"#4f46e5"],["Học & việc khác "+other.toFixed(1).replace(".",",")+" giờ",other,"#cbd5e1"],
              ["Vận động "+move+" phút",move/60,"#16a34a"],["Chơi trò chơi điện tử "+game+" phút",game/60,game>120?"#dc2626":"#f59e0b"]];
    var sx=60,barSvg="",legend="";
    segs.forEach(function(sg,i){var w=sg[1]/24*640;
      if(w>2)barSvg+='<rect x="'+sx.toFixed(0)+'" y="104" width="'+w.toFixed(0)+'" height="56" fill="'+sg[2]+'"/>';
      legend+=cell100(60+(i%2)*330,196+Math.floor(i/2)*44,300,36,"#e5e7eb",sg[2],4)+
        '<rect x="'+(76+(i%2)*330)+'" y="'+(206+Math.floor(i/2)*44)+'" width="22" height="16" fill="'+sg[2]+'"/>'+
        T100(108+(i%2)*330,220+Math.floor(i/2)*44,sg[0],"cv-small cv-dark","start");sx+=w;});
    fig.innerHTML=svg100("Một ngày 24 giờ — cân bằng chơi, vận động, ngủ",
      '<circle cx="96" cy="76" r="20" fill="#facc15" stroke="#d97706" stroke-width="3"/>'+
      '<path d="M676 58 a22 22 0 1 0 14 34 a26 26 0 1 1 -14 -34" fill="#818cf8"/>'+
      cell100(60,104,640,56,"#e5e7eb","#64748b",3)+barSvg+
      T100(380,186,"Cân bằng: "+score+"/100","cv-label")+legend,
      "Kéo ba thanh: dải 24 giờ và điểm cân bằng đổi theo lựa chọn của em");
  }
  var ctl=h("div","controls");
  var s1=slider("Chơi trò chơi điện tử mỗi ngày",0,300,60,15,"phút");
  s1.input.addEventListener("input",function(){ game=+s1.input.value; render(); });
  var s2=slider("Vận động ngoài trời",0,180,60,15,"phút");
  s2.input.addEventListener("input",function(){ move=+s2.input.value; render(); });
  var s3=slider("Giấc ngủ mỗi đêm",5,11,9,0.5,"giờ");
  s3.input.addEventListener("input",function(){ sleep=+s3.input.value; render(); });
  ctl.appendChild(s1.wrap); ctl.appendChild(s2.wrap); ctl.appendChild(s3.wrap);
  stage.appendChild(h("p",null,"<b>Sắp xếp một ngày của em</b> bằng ba thanh kéo. Ngày nào là ngày cân bằng?"));
  stage.appendChild(meter.el); stage.appendChild(st.el);
  el.appendChild(fig); el.appendChild(stage); el.appendChild(ctl); el.appendChild(note); render();
};


/* ---------- Giai đoạn 3: Điện và mạch (1.x) + Phần mềm (5.x) + AI (8.x) ---------- */
function labShell(el,intro){
  var stage=h("div","stage"); var view=h("div"); var note=notice("","");
  stage.appendChild(h("p",null,intro)); stage.appendChild(view);
  var ctl=h("div","controls");
  el.appendChild(stage); el.appendChild(ctl); el.appendChild(note);
  return {stage:stage,view:view,ctl:ctl,note:note,
    say:function(msg,cls){ note.className="notice "+(cls||""); note.innerHTML=msg; }};
}
function toggleBtn(ctl,label,initial,onChange){
  var state=initial;
  var b=h("button","btn",label+": "+(state?"Bật":"Tắt"));
  b.addEventListener("click",function(){ state=!state;
    b.textContent=label+": "+(state?"Bật":"Tắt"); onChange(state); });
  ctl.appendChild(b); return b;
}

/* 1.1 Nguồn điện */
M.power=function(el){
  var mains=true,battery=true,load=40;
  var L=labShell(el,"<b>Bật/tắt điện lưới và pin trên mô phỏng</b>, kéo mức tải. Máy nào còn chạy khi mất điện lưới? (Chỉ mô phỏng trên màn hình — không tự rút phích điện thật.)");
  var st=stats([["—","Máy tính để bàn"],["—","Máy tính xách tay"],["—","Bộ nguồn"]]);
  L.stage.appendChild(st.el);
  function render(){
    var desktop=mains, laptop=mains||battery;
    L.view.innerHTML=""; L.view.appendChild(flowBox([
      ["Điện lưới 220V",mains?"đang cấp":"đã rút",mains?"ok":"bad"],
      ["Bộ nguồn","đổi thành điện áp thấp an toàn",mains?"ok":"warn"],
      ["Linh kiện","CPU · RAM · ổ cứng",desktop||laptop?"ok":"bad"],
      ["Pin",battery?"dự phòng sẵn sàng":"đã cạn/hỏng",battery?"ok":"bad"]]));
    st.set(0,desktop?"Chạy":"Tắt ngay"); st.set(1,laptop?(mains?"Chạy bằng điện lưới":"Chạy bằng pin"):"Tắt");
    st.set(2,mains?("Cấp tải "+load+"%"+(load>=90?" — gần quá tải":"")):"Không có điện vào");
    L.say(!mains&&battery?"Trong mô phỏng khi mất điện lưới: máy để bàn tắt ngay, nhưng máy xách tay <b>chuyển sang pin</b> nên vẫn chạy. Bộ nguồn biến điện lưới 220V thành điện áp thấp an toàn cho linh kiện.":
      !mains&&!battery?"<b>Mất cả điện lưới lẫn pin:</b> mọi máy đều tắt. Việc chưa lưu trong RAM sẽ mất — lí do phải lưu bài thường xuyên.":
      "Điện lưới qua <b>bộ nguồn</b> được biến đổi thành điện áp thấp ổn định. Mức tải đang là <b>"+load+"%</b>"+(load>=90?": gần giới hạn, bộ nguồn nóng và dễ tự ngắt bảo vệ.":", bộ nguồn còn dư sức."),"good");
  }
  toggleBtn(L.ctl,"Điện lưới",true,function(v){mains=v;render();});
  toggleBtn(L.ctl,"Pin dự phòng",true,function(v){battery=v;render();});
  var s=slider("Mức tải của máy",10,100,40,10,"%");
  s.input.addEventListener("input",function(){load=+s.input.value;render();});
  L.ctl.appendChild(s.wrap); render();
};

/* 1.2 Công tắc và mạch kín */
M.circuit=function(el){
  var sw1=true,sw2=false,broken=false;
  var L=labShell(el,"<b>Đóng/mở hai công tắc</b> và thử làm đứt dây. Khi nào đèn sáng?");
  var st=stats([["—","Mạch điện"],["—","Bóng đèn"],["—","Dòng điện"]]);
  L.stage.appendChild(st.el);
  function render(){
    var closed=sw1&&sw2&&!broken;
    L.view.innerHTML=""; L.view.appendChild(circuitSvg(closed,sw1,sw2,broken)); L.view.appendChild(flowBox([
      ["Pin / nguồn","cấp điện","ok"],
      ["Công tắc 1",sw1?"đóng":"mở",sw1?"ok":"bad"],
      ["Công tắc 2",sw2?"đóng":"mở",sw2?"ok":"bad"],
      ["Dây dẫn",broken?"bị đứt":"nguyên vẹn",broken?"bad":"ok"],
      ["Bóng đèn",closed?"SÁNG":"tắt",closed?"ok":"warn"]]));
    st.set(0,closed?"Kín":"Hở"); st.set(1,closed?"Sáng":"Tắt"); st.set(2,closed?"Đang chạy vòng kín":"Không chạy");
    L.say(closed?"<b>Mạch kín hoàn chỉnh:</b> dòng điện chạy một vòng từ nguồn qua công tắc, dây dẫn, bóng đèn rồi trở về nguồn.":
      "Mạch đang <b>hở</b> ở "+(!sw1?"công tắc 1":!sw2?"công tắc 2":"chỗ dây đứt")+". Chỉ một chỗ hở cũng làm dòng điện dừng hẳn — sửa đúng chỗ đó đèn mới sáng.",
      closed?"good":"warn");
  }
  toggleBtn(L.ctl,"Công tắc 1",true,function(v){sw1=v;render();});
  toggleBtn(L.ctl,"Công tắc 2",false,function(v){sw2=v;render();});
  toggleBtn(L.ctl,"Dây dẫn nguyên vẹn",true,function(v){broken=!v;render();});
  render();
};

/* 1.3 Transistor */
M.transistor=function(el){
  var gate=false,size=45;
  var L=labShell(el,"<b>Bật điện áp cổng</b> để mở transistor, rồi kéo kích thước chip. Một chip chứa bao nhiêu công tắc?");
  var st=stats([["—","Transistor"],["—","Kích thước tiến trình"],["—","Số transistor ước tính minh họa"]]);
  L.stage.appendChild(st.el);
  function render(){
    var count=size>=45?0.7:size>=22?2.5:size>=10?16:size>=5?50:90;
    L.view.innerHTML=""; L.view.appendChild(flowBox([
      ["Cực cổng",gate?"có điện áp: MỞ":"không điện áp: ĐÓNG",gate?"ok":"bad"],
      ["Kênh dẫn",gate?"dòng điện đi qua = 1":"chặn dòng = 0",gate?"ok":"warn"],
      ["Con chip",size+" nm, hàng tỉ công tắc","ok"]]));
    st.set(0,gate?"Mở (1)":"Đóng (0)"); st.set(1,size+" nm"); st.set(2,count+" tỉ");
    L.say("Transistor là <b>công tắc điện tử không có bộ phận chuyển động</b>: điện áp ở cực cổng quyết định dòng điện qua hay bị chặn. Tiến trình càng nhỏ ("+size+" nm), càng nhét được nhiều transistor — mốc minh họa khoảng <b>"+count+" tỉ</b> transistor ở một chip lớn cùng thế hệ tiến trình (số thật còn tùy diện tích chip), bật/tắt hàng tỉ lần mỗi giây.","good");
  }
  toggleBtn(L.ctl,"Điện áp cổng",false,function(v){gate=v;render();});
  var s=slider("Kích thước tiến trình",3,90,45,1,"nm");
  s.input.addEventListener("input",function(){size=+s.input.value;render();});
  L.ctl.appendChild(s.wrap); render();
};

/* 1.4 Cổng logic */
M.logic=function(el){
  var A=true,B=false,gate=0;
  var gates=["VÀ (AND)","HOẶC (OR)","KHÔNG (NOT)","KHÁC (XOR)"];
  var L=labShell(el,"<b>Chọn cổng logic và bật/tắt hai đầu vào A, B.</b> Máy tính ra quyết định đúng/sai thế nào?");
  var st=stats([["—","Đầu vào A"],["—","Đầu vào B"],["—","Đầu ra"]]);
  L.stage.appendChild(st.el);
  function out(){ return gate===0?(A&&B):gate===1?(A||B):gate===2?!A:(A!==B); }
  function render(){
    var o=out();
    L.view.innerHTML=""; L.view.appendChild(logicSvg(A,B,o,gates[gate])); L.view.appendChild(flowBox([
      ["A",A?"1 (đúng)":"0 (sai)",A?"ok":"warn"],
      ["Cổng "+gates[gate],"quy tắc quyết định","ok"],
      ["B",gate===2?"không dùng":(B?"1 (đúng)":"0 (sai)"),B?"ok":"warn"],
      ["Đầu ra",o?"1 (đúng)":"0 (sai)",o?"ok":"bad"]]));
    st.set(0,A?"1":"0"); st.set(1,B?"1":"0"); st.set(2,o?"1":"0");
    var rule=["VÀ chỉ đúng khi cả hai cùng đúng.","HOẶC đúng khi ít nhất một đầu đúng.","KHÔNG đảo ngược: đúng thành sai, sai thành đúng.","KHÁC đúng khi hai đầu khác nhau."][gate];
    L.say("<b>"+rule+"</b> Ghép hàng tỉ cổng như vậy, máy tính cộng số, so sánh và ra mọi quyết định.",o?"good":"warn");
  }
  L.ctl.appendChild(seg(gates,function(i){gate=i;render();}));
  toggleBtn(L.ctl,"Đầu vào A",true,function(v){A=v;render();});
  toggleBtn(L.ctl,"Đầu vào B",false,function(v){B=v;render();});
  render();
};

/* 1.5 Pin và an toàn điện */
M.battery=function(el){
  var charge=70,wet=false,swollen=false;
  var L=labShell(el,"<b>Kéo mức pin</b> và thử các tình huống nguy hiểm. Khi nào phải dừng lại và báo người lớn?");
  var st=stats([["70%","Mức pin"],["—","Trạng thái"],["—","Việc cần làm"]]);
  L.stage.appendChild(st.el);
  function render(){
    var danger=wet||swollen;
    L.view.innerHTML=""; L.view.appendChild(flowBox([
      ["Pin",charge+"%",charge>20?"ok":"warn"],
      ["Tay / phích cắm",wet?"TAY ƯỚT":"khô ráo",wet?"bad":"ok"],
      ["Vỏ pin",swollen?"PHỒNG, nóng":"bình thường",swollen?"bad":"ok"]]));
    st.set(0,charge+"%"); st.set(1,danger?"NGUY HIỂM":"An toàn");
    st.set(2,danger?"Dừng ngay, báo người lớn":charge<=20?"Sạc pin":"Dùng bình thường");
    L.say(wet?"<b>Tay ướt chạm điện là nguy hiểm:</b> nước dẫn điện vào cơ thể. Dừng lại, không chạm vào phích cắm/ổ điện, tránh xa chỗ ướt và báo ngay người lớn.":
      swollen?"<b>Pin phồng là dấu hiệu hỏng nguy hiểm:</b> ngừng dùng, không tự tháo, báo ngay thầy cô/bố mẹ để xử lí đúng cách.":
      charge<=20?"Pin yếu dần theo thời gian dùng. Sạc bằng bộ sạc đúng loại, không vừa sạc vừa chơi trò chơi điện tử nặng làm máy nóng.":
      "Điện an toàn khi thiết bị nguyên vẹn, tay khô và dùng đúng bộ sạc. Không tự mở thiết bị điện.","good");
    if(danger)L.note.className="notice bad";
  }
  var s=slider("Mức pin",0,100,70,5,"%");
  s.input.addEventListener("input",function(){charge=+s.input.value;render();});
  L.ctl.appendChild(s.wrap);
  toggleBtn(L.ctl,"Tay khô ráo",true,function(v){wet=!v;render();});
  toggleBtn(L.ctl,"Vỏ pin bình thường",true,function(v){swollen=!v;render();});
  render();
};

/* 1.6 Tản nhiệt */
M.thermal=function(el){
  var load=50,fan=true,dust=false;
  var L=labShell(el,"<b>Kéo mức tải, tắt quạt, thêm bụi bẩn.</b> Vì sao máy nóng thì chậm lại?");
  var st=stats([["—","Nhiệt độ chip"],["—","Hiệu năng"],["—","Quạt"]]);
  L.stage.appendChild(st.el);
  function render(){
    var temp=Math.round(38+load*0.55-(fan?14:0)+(dust?12:0));
    var throttle=temp>=90;
    L.view.innerHTML=""; L.view.appendChild(flowBox([
      ["Chip","tải "+load+"%",load>75?"warn":"ok"],
      ["Tản nhiệt + quạt",fan?(dust?"quay nhưng bám bụi":"quay, thổi hơi nóng ra"):"ĐÃ TẮT",fan&&!dust?"ok":"bad"],
      ["Nhiệt độ",temp+"°C",throttle?"bad":temp>75?"warn":"ok"]]));
    st.set(0,temp+"°C"); st.set(1,throttle?"Tự giảm tốc để nguội":"Ổn định"); st.set(2,fan?"Đang quay":"Đã tắt");
    L.say(throttle?"<b>Chip quá nóng nên tự giảm tốc</b> để bảo vệ linh kiện — máy chậm, giật. Báo thầy cô kiểm tra quạt/vệ sinh bụi và đặt máy chỗ thoáng — em không tự mở máy.":
      "Linh kiện biến điện thành nhiệt khi làm việc. Quạt và lá tản nhiệt đưa hơi nóng ra ngoài, giữ chip dưới ngưỡng nguy hiểm.",
      throttle?"bad":"good");
  }
  var s=slider("Mức tải của máy",10,100,50,5,"%");
  s.input.addEventListener("input",function(){load=+s.input.value;render();});
  L.ctl.appendChild(s.wrap);
  toggleBtn(L.ctl,"Quạt tản nhiệt",true,function(v){fan=v;render();});
  toggleBtn(L.ctl,"Khe tản nhiệt sạch",true,function(v){dust=!v;render();});
  render();
};

/* 5.1 Ứng dụng */
M.apps=function(el){
  var tasks=[["Vẽ một bức tranh","Ứng dụng vẽ","bút, màu, lớp vẽ"],["Viết bài văn","Ứng dụng soạn thảo","chữ, đoạn, lưu tệp"],
    ["Tính điểm cả lớp","Ứng dụng bảng tính","ô, công thức, biểu đồ"],["Học lập trình khối lệnh","Ứng dụng lập trình","khối lệnh, sân khấu, nhân vật"]];
  var ram=8,open=1;
  var L=labShell(el,"<b>Chọn việc cần làm</b> rồi mở thêm ứng dụng. Vì sao một máy cần nhiều ứng dụng khác nhau?");
  var st=stats([["—","Ứng dụng phù hợp"],["—","Đang mở"],["—","RAM còn trống"]]);
  L.stage.appendChild(st.el);
  function render(i){
    var used=Math.min(ram,open*1.5);
    L.view.innerHTML=""; L.view.appendChild(flowBox([
      ["Việc của em",tasks[i][0],"ok"],["Ứng dụng",tasks[i][1],""],["Công cụ riêng",tasks[i][2],"ok"]]));
    st.set(0,tasks[i][1]); st.set(1,open+" ứng dụng"); st.set(2,(ram-used).toFixed(1)+" / "+ram+" GB");
    L.say("Mỗi ứng dụng là <b>chương trình chuyên cho một việc</b>, với công cụ riêng. Mở càng nhiều ứng dụng cùng lúc càng tốn RAM — mở "+open+" ứng dụng dùng khoảng "+used.toFixed(1)+" GB.","good");
  }
  L.ctl.appendChild(pickRow(tasks.map(function(t){return t[0];}),function(i){render(i);}));
  var more=h("button","btn","Mở thêm một ứng dụng");
  more.addEventListener("click",function(){ open=Math.min(6,open+1); render(0); });
  var close=h("button","btn","Đóng bớt ứng dụng");
  close.addEventListener("click",function(){ open=Math.max(1,open-1); render(0); });
  L.ctl.appendChild(more); L.ctl.appendChild(close); render(0);
};

/* 5.2 Trình duyệt web */
M.browser=function(el){
  var step=0,cache=false,tabs=1;
  var steps=[["Gõ địa chỉ","trình duyệt nhận địa chỉ trang"],["Hỏi DNS","dịch tên miền thành địa chỉ số"],
    ["Xin trang từ máy chủ","gửi yêu cầu qua mạng"],["Tải HTML, ảnh, mã","nhận từng phần của trang"],
    ["Vẽ lên màn hình","dựng bố cục, chữ và hình"]];
  var L=labShell(el,"<b>Bấm từng bước tải trang.</b> Vài giây chờ đợi, trình duyệt đã làm những gì?");
  var st=stats([["0/5","Bước đã xong"],["—","Bộ nhớ đệm"],["—","Số thẻ đang mở"]]);
  L.stage.appendChild(st.el);
  function render(){
    L.view.innerHTML=""; L.view.appendChild(flowBox(steps.map(function(s,i){
      return [s[0],i<step?s[1]:(i===step?"sắp làm":"chưa tới"),i<step?"ok":i===step?"warn":""];
    })));
    st.set(0,step+"/5"); st.set(1,cache?"Có bản sao, tải nhanh hơn":"Chưa có"); st.set(2,tabs+" thẻ");
    L.say(step>=5?"<b>Trang đã hiện.</b> Trình duyệt vừa hỏi DNS, xin trang từ máy chủ, tải nội dung rồi vẽ lên màn hình. Mở lại trang cũ nhanh hơn nhờ bản sao trong bộ nhớ đệm. Mở nhiều thẻ cùng lúc tốn thêm RAM.":
      "Bước tiếp theo: <b>"+steps[step][0]+"</b> — "+steps[step][1]+".",step>=5?"good":"");
  }
  var next=h("button","btn primary","Làm bước tiếp theo");
  next.addEventListener("click",function(){ if(step<5)step++; if(step>=5)cache=true; render(); });
  var again=h("button","btn","Tải lại trang");
  again.addEventListener("click",function(){ step=cache?3:0; render();
    if(cache)L.say("Tải lại: trình duyệt dùng <b>bản sao đệm</b> cho phần không đổi nên bỏ qua vài bước, trang hiện nhanh hơn.","good"); });
  var tab=h("button","btn","Mở thêm thẻ");
  tab.addEventListener("click",function(){ tabs=Math.min(10,tabs+1); render(); });
  L.ctl.appendChild(next); L.ctl.appendChild(again); L.ctl.appendChild(tab); render();
};

/* 5.3 Giao diện người dùng */
M.ui=function(el){
  var icon=0,size=44,label=true;
  var icons=[["Thùng rác","hình thùng rác quen thuộc",95],["Hình vuông lạ","không gợi ý gì",35],["Chữ nhỏ “Xóa”","đọc được nhưng chậm",70]];
  var L=labShell(el,"<b>Chọn biểu tượng nút Xóa, kéo kích thước nút.</b> Thiết kế nào giúp người dùng đoán đúng ngay?");
  var st=stats([["—","Độ dễ đoán"],["—","Kích thước nút"],["—","Nhãn chữ"]]);
  L.stage.appendChild(st.el);
  function render(){
    var score=Math.min(100,icons[icon][2]+(size>=44?5:-15)+(label?5:-5));
    L.view.innerHTML=""; L.view.appendChild(flowBox([
      ["Biểu tượng",icons[icon][0],"ok"],["Ý nghĩa gợi ra",icons[icon][1],score>75?"ok":"warn"],
      ["Người dùng mới",score>75?"đoán đúng ngay":"phải thử hoặc hỏi",score>75?"ok":"bad"]]));
    st.set(0,score+"%"); st.set(1,size+" px"); st.set(2,label?"Có":"Không");
    L.say(score>75?"<b>Giao diện tốt tự giải thích:</b> biểu tượng quen thuộc, nút đủ lớn để chạm (từ khoảng 44px), kèm nhãn chữ rõ ràng.":
      "Người dùng phải đoán mò: biểu tượng lạ, nút nhỏ hoặc thiếu nhãn làm thao tác chậm và dễ bấm nhầm.",
      score>75?"good":"warn");
  }
  L.ctl.appendChild(pickRow(icons.map(function(x){return x[0];}),function(i){icon=i;render();}));
  var s=slider("Kích thước nút",24,64,44,2,"px");
  s.input.addEventListener("input",function(){size=+s.input.value;render();});
  L.ctl.appendChild(s.wrap);
  toggleBtn(L.ctl,"Nhãn chữ dưới biểu tượng",true,function(v){label=v;render();});
  render();
};

/* 5.4 Kiểm thử chương trình */
M.testing=function(el){
  var fixed=false,ran=0;
  var cases=[["Điểm 10","Giỏi",true],["Điểm 8","Giỏi",true],["Điểm 5","Trung bình",true],
    ["Điểm 0","Chưa đạt",true],["Điểm 11 (nhập sai)","Phải báo lỗi",false],["Để trống điểm","Phải nhắc nhập",false]];
  var L=labShell(el,"Chương trình xếp loại học sinh. <b>Chạy bộ kiểm thử</b>, tìm ca lỗi rồi sửa chương trình.");
  var st=stats([["0/6","Ca đã thử"],["—","Ca đạt"],["—","Kết luận"]]);
  L.stage.appendChild(st.el);
  function render(){
    var pass=cases.filter(function(c){return c[2]||fixed;}).length;
    L.view.innerHTML=""; L.view.appendChild(flowBox(cases.map(function(c){
      var ok=c[2]||fixed; return [c[0],"mong đợi: "+c[1],ran?(ok?"ok":"bad"):""];
    })));
    st.set(0,ran+"/6"); st.set(1,ran?pass+"/6":"—");
    st.set(2,!ran?"Chưa thử":pass===6?"Đủ tin cậy để phát hành":"Còn lỗi, chưa phát hành");
    L.say(!ran?"Chương trình chạy đúng với điểm bình thường chưa đủ. Hãy thử cả <b>trường hợp biên</b>: điểm 0, điểm vượt thang, để trống.":
      pass<6?"<b>Phát hiện lỗi:</b> chương trình chưa xử lí điểm nhập sai và ô trống. Kiểm thử tốt là cố tình tìm chỗ chương trình gãy.":
      "<b>Đạt cả 6 ca.</b> Đã sửa kiểm tra dữ liệu vào. Kiểm thử không chứng minh chương trình hoàn hảo, nhưng giảm mạnh lỗi đến tay người dùng.",
      pass===6&&ran?"good":ran?"warn":"");
  }
  var run=h("button","btn primary","Chạy 6 ca kiểm thử");
  run.addEventListener("click",function(){ran=6;render();});
  var fix=h("button","btn","Sửa: kiểm tra dữ liệu vào");
  fix.addEventListener("click",function(){fixed=true;ran=6;render();});
  L.ctl.appendChild(run); L.ctl.appendChild(fix); render();
};

/* 5.5 Bản quyền phần mềm */
M.license=function(el){
  var cases=[
    ["Dùng phần mềm miễn phí mã nguồn mở, ghi rõ nguồn","Đúng bản quyền","Phần mềm tự do cho phép dùng và chia sẻ theo giấy phép của nó."],
    ["Tải bản bẻ khóa của phần mềm trả tiền","Vi phạm bản quyền","Dùng phần mềm trả tiền mà không có giấy phép là lấy công sức của người làm ra; bản bẻ khóa còn hay kèm mã độc."],
    ["Trường mua giấy phép cho phòng Tin, cài đúng số máy","Đúng bản quyền","Giấy phép quy định số máy/số người được dùng; cài đúng phạm vi là tôn trọng tác giả."],
    ["Chép bài của bạn, sửa tên thành của mình","Vi phạm bản quyền","Tác phẩm của người khác phải ghi nguồn và xin phép khi cần, kể cả bài làm của bạn học."]];
  var done={};
  var L=labShell(el,"<b>Chọn từng tình huống</b> và phán đoán: đúng hay vi phạm bản quyền?");
  var st=stats([["0/4","Tình huống đã xét"],["—","Đúng bản quyền"],["—","Vi phạm"]]);
  L.stage.appendChild(st.el);
  function render(i){
    var ok=Object.keys(done).filter(function(k){return done[k].indexOf("Đúng")===0;}).length;
    var bad=Object.keys(done).length-ok;
    L.view.innerHTML=""; L.view.appendChild(flowBox([[cases[i][0],"",done[i]?(done[i].indexOf("Đúng")===0?"ok":"bad"):""],
      ["Phán quyết",done[i]||"chưa xét",done[i]?(done[i].indexOf("Đúng")===0?"ok":"bad"):"warn"]]));
    st.set(0,Object.keys(done).length+"/4"); st.set(1,ok); st.set(2,bad);
    L.say(done[i]?("<b>"+done[i]+".</b> "+cases[i][2]):"Hãy suy nghĩ: phần mềm/tác phẩm này của ai, giấy phép cho phép điều gì?",
      done[i]?(done[i].indexOf("Đúng")===0?"good":"warn"):"");
  }
  L.ctl.appendChild(pickRow(cases.map(function(c){return c[0];}),function(i){done[i]=cases[i][1];render(i);}));
  render(0);
};

/* 5.6 Vòng đời chương trình */
M.lifecycle=function(el){
  var stage=0,bugs=3;
  var stages=[["Ý tưởng","chương trình giải quyết việc gì"],["Thiết kế","màn hình, dữ liệu, cách dùng"],
    ["Viết mã","biến thiết kế thành chương trình"],["Kiểm thử","tìm và sửa lỗi"],
    ["Phát hành","đưa tới người dùng"],["Cập nhật","vá lỗi, thêm tính năng, bảo mật"]];
  var L=labShell(el,"<b>Đưa chương trình qua từng giai đoạn.</b> Vì sao phát hành xong vẫn phải cập nhật mãi?");
  var st=stats([["1/6","Giai đoạn"],["—","Lỗi còn tồn"],["—","Phiên bản"]]);
  L.stage.appendChild(st.el);
  function render(){
    L.view.innerHTML=""; L.view.appendChild(flowBox(stages.map(function(s,i){
      return [s[0],i<stage?"đã xong":i===stage?s[1]:"chưa tới",i<stage?"ok":i===stage?"warn":""];
    })));
    st.set(0,(stage+1)+"/6"); st.set(1,bugs+" lỗi"); st.set(2,stage>=4?"v1."+(stage-3):"chưa phát hành");
    L.say(stage<5?"Đang ở giai đoạn <b>"+stages[stage][0]+"</b>: "+stages[stage][1]+".":
      "<b>Cập nhật là vòng đời tiếp diễn:</b> người dùng phát hiện lỗi mới, thiết bị thay đổi, lỗ hổng bảo mật xuất hiện. Chương trình không cập nhật sẽ dần lỗi thời và mất an toàn.",
      stage>=5?"good":"");
  }
  var next=h("button","btn primary","Sang giai đoạn tiếp theo");
  next.addEventListener("click",function(){ if(stage<5){stage++; if(stage===3)bugs=1; if(stage===5)bugs=0;} render(); });
  var back=h("button","btn","Quay lại từ đầu");
  back.addEventListener("click",function(){stage=0;bugs=3;render();});
  L.ctl.appendChild(next); L.ctl.appendChild(back); render();
};

/* 8.1 Máy học từ dữ liệu */
M.mldat=function(el){
  var cats=2,dogs=2;
  var L=labShell(el,"<b>Cho máy xem thêm ảnh mèo/chó có nhãn.</b> Máy phân biệt hai con vật bằng cách nào?");
  var st=stats([["4","Ví dụ đã học"],["—","Độ chính xác ước tính minh họa"],["—","Quy luật máy tìm thấy"]]);
  L.stage.appendChild(st.el);
  function render(){
    var n=cats+dogs, acc=Math.min(97,Math.round(55+n*3.2-Math.abs(cats-dogs)*2));
    L.view.innerHTML=""; L.view.appendChild(flowBox([
      ["Ảnh mèo có nhãn",cats+" ảnh","ok"],["Máy học","tìm đặc điểm phân biệt","warn"],
      ["Ảnh chó có nhãn",dogs+" ảnh","ok"],["Ảnh mới chưa thấy","máy đoán: mèo hay chó?",acc>85?"ok":"warn"]]));
    st.set(0,n); st.set(1,acc+"%"); st.set(2,n>=10?"Tai, mõm, lông, dáng":"Còn mơ hồ");
    L.say("Không ai lập trình từng quy tắc “tai nhọn là mèo”. Máy <b>tự tìm quy luật từ ví dụ có nhãn</b>; càng nhiều ví dụ đa dạng, cân bằng, máy đoán ảnh mới càng đúng. Hiện độ chính xác ước tính minh họa <b>"+acc+"%</b> — con số do <b>mô phỏng minh họa tự đặt</b> để thấy xu hướng, khác số liệu đo thật trên một mô hình cụ thể.","good");
  }
  var c=h("button","btn","Thêm 2 ảnh mèo"); c.addEventListener("click",function(){cats+=2;render();});
  var d=h("button","btn","Thêm 2 ảnh chó"); d.addEventListener("click",function(){dogs+=2;render();});
  var reset=h("button","btn","Học lại từ đầu"); reset.addEventListener("click",function(){cats=2;dogs=2;render();});
  L.ctl.appendChild(c); L.ctl.appendChild(d); L.ctl.appendChild(reset); render();
};

/* 8.2 Huấn luyện mô hình */
M.training=function(el){
  var quality=90,epochs=1;
  var L=labShell(el,"<b>Kéo chất lượng nhãn dữ liệu và số vòng huấn luyện.</b> Dữ liệu sai thì máy học điều gì?");
  var st=stats([["—","Chất lượng nhãn"],["—","Vòng huấn luyện"],["—","Độ chính xác (mô phỏng minh họa)"]]);
  L.stage.appendChild(st.el);
  function render(){
    var acc=Math.max(20,Math.min(98,Math.round(quality*(0.55+Math.min(epochs,10)*0.045))));
    L.view.innerHTML=""; L.view.appendChild(flowBox([
      ["Dữ liệu có nhãn","đúng "+quality+"%",quality>80?"ok":"bad"],
      ["Huấn luyện",epochs+" vòng xem lại dữ liệu","warn"],
      ["Kiểm tra","thử trên dữ liệu chưa học",acc>85?"ok":"warn"],
      ["Mô hình","đúng khoảng "+acc+"%",acc>85?"ok":"bad"]]));
    st.set(0,quality+"% đúng"); st.set(1,epochs+" vòng"); st.set(2,acc+"%");
    L.say(quality<70?"<b>Dữ liệu huấn luyện sai thì máy học sai:</b> nhãn nhầm dạy máy quy luật nhầm, luyện thêm nhiều vòng cũng không cứu được. Sửa dữ liệu trước, huấn luyện sau.":
      "Huấn luyện là cho máy xem dữ liệu nhiều vòng, mỗi vòng điều chỉnh để đoán đúng hơn, rồi <b>kiểm tra trên dữ liệu chưa từng học</b> để biết máy có thật sự hiểu không. Các % ở đây là <b>mô phỏng minh họa</b>, khác số liệu đo thật.",
      quality<70?"bad":"good");
  }
  var q=slider("Nhãn dữ liệu đúng",30,100,90,5,"%");
  q.input.addEventListener("input",function(){quality=+q.input.value;render();});
  var e=slider("Số vòng huấn luyện",1,20,1,1,"vòng");
  e.input.addEventListener("input",function(){epochs=+e.input.value;render();});
  L.ctl.appendChild(q.wrap); L.ctl.appendChild(e.wrap); render();
};

/* 8.3 Nhận diện hình ảnh và tiếng nói */
M.recognition=function(el){
  var noise=20,light=80;
  var L=labShell(el,"<b>Kéo độ ồn và ánh sáng.</b> Vì sao trợ lí ảo nghe nhầm, máy ảnh nhận diện sai?");
  var st=stats([["—","Nhận diện giọng nói (minh họa)"],["—","Nhận diện hình ảnh (minh họa)"],["—","Độ tin cậy (minh họa)"]]);
  L.stage.appendChild(st.el);
  function render(){
    var voice=Math.max(15,100-noise), img=Math.max(15,Math.round(light*0.95));
    var conf=Math.round((voice+img)/2);
    L.view.innerHTML=""; L.view.appendChild(flowBox([
      ["Giọng nói của em","ồn "+noise+"%",voice>70?"ok":"bad"],
      ["AI nhận diện","so khớp mẫu đã học","warn"],
      ["Hình ảnh","sáng "+light+"%",img>70?"ok":"bad"],
      ["Kết quả","tin cậy "+conf+"%",conf>70?"ok":"warn"]]));
    st.set(0,voice+"%"); st.set(1,img+"%"); st.set(2,conf+"%");
    L.say(conf>70?"Tín hiệu rõ: giọng ít ồn, hình đủ sáng, AI so khớp mẫu đã học với độ tin cậy cao. Các % là <b>mô phỏng minh họa tự đặt</b>, khác số liệu đo thật của từng thiết bị.":
      "<b>Tín hiệu nhiễu làm AI đoán sai:</b> tiếng ồn che giọng nói, thiếu sáng che đặc điểm hình ảnh. Nói rõ, gần micro và đủ sáng giúp nhận diện đúng hơn.",
      conf>70?"good":"warn");
  }
  var n=slider("Độ ồn xung quanh",0,90,20,5,"%");
  n.input.addEventListener("input",function(){noise=+n.input.value;render();});
  var l=slider("Ánh sáng khi chụp",10,100,80,5,"%");
  l.input.addEventListener("input",function(){light=+l.input.value;render();});
  L.ctl.appendChild(n.wrap); L.ctl.appendChild(l.wrap); render();
};


/* 8.4 AI có thể sai — tình huống kiểm chứng: ĐÚNG / SAI / CHƯA ĐỦ BẰNG CHỨNG */
M.aiwrong=function(el){
  var claims=[
    ["AI nói: “Cá voi là loài cá lớn nhất.”","SAI","Cá voi là động vật có vú. AI đoán theo xác suất từ dữ liệu, có thể nói rất tự tin mà vẫn sai — kiểm chứng bằng sách/nguồn uy tín sẽ thấy ngay."],
    ["AI nói: “Thủ đô của Việt Nam là Hà Nội.”","ĐÚNG","Thông tin phổ biến, kiểm chứng được ở nhiều nguồn uy tín độc lập — đủ bằng chứng để kết luận đúng."],
    ["AI bịa một cuốn sách và tên tác giả nghe rất thật, không tra thấy ở đâu","SAI","AI có thể “ảo giác”: bịa nguồn, số liệu, trích dẫn. Tra cứu nguồn gốc không thấy thì không dùng."],
    ["AI nói: “Trường em sẽ có phòng Tin mới vào tháng sau.” (không đưa nguồn nào)","CHƯA ĐỦ BẰNG CHỨNG","Chưa có nguồn kiểm chứng được: chưa kết luận đúng hay sai. Việc cần làm là hỏi thầy cô/xem thông báo chính thức của trường, không chia sẻ như tin thật."],
    ["AI tóm tắt bài học, em đối chiếu sách giáo khoa thấy khớp rồi mới chép","ĐÚNG","Đây là cách làm đúng: dùng AI như bản nháp, con người kiểm chứng bằng nguồn tin cậy rồi mới kết luận."]];
  var verdicts=["ĐÚNG","SAI","CHƯA ĐỦ BẰNG CHỨNG"];
  var idx=0, score=0, wrongTries=0, answered=false;
  var L=labShell(el,"<b>Kiểm chứng từng câu trả lời của AI:</b> đúng, sai, hay chưa đủ bằng chứng để kết luận? Chọn sai được phản hồi và chọn lại. <i>Các tình huống là mô phỏng minh họa cho cách kiểm chứng, không phải số liệu đo thật về một AI cụ thể.</i>");
  var st=stats([["0/"+claims.length,"Đã kiểm chứng xong"],["0","Kết luận đúng"],["0","Lần chọn sai"]]);
  L.stage.appendChild(st.el);
  var claimBox=h("div","notice warn",""); claimBox.style.fontSize="18px";
  L.stage.appendChild(claimBox);
  var nextB=h("button","btn primary","Tình huống tiếp theo"); nextB.style.display="none";
  function render(){
    answered=false;
    claimBox.className="notice warn";
    claimBox.innerHTML="<b>Tình huống "+(idx+1)+"/"+claims.length+":</b> "+claims[idx][0];
    st.set(0,idx+"/"+claims.length); st.set(1,score); st.set(2,wrongTries);
    L.say("Đừng tin vì AI nói trôi chảy. Hãy hỏi: <b>nguồn nào chứng minh điều này, và nguồn đó có kiểm tra lại được không?</b>","");
    nextB.style.display="none";
  }
  var pick=pickRow(verdicts,function(i){
    if(answered)return;
    if(verdicts[i]===claims[idx][1]){
      answered=true;
      if(wrongTries===0||true){ /* điểm tính theo ca xong, lần sai ghi riêng */ }
      score++;
      claimBox.className="notice good";
      st.set(0,(idx+1)+"/"+claims.length); st.set(1,score); st.set(2,wrongTries);
      L.say("<b>"+claims[idx][1]+".</b> "+claims[idx][2],"good");
      nextB.style.display="inline-flex";
      nextB.textContent=idx===claims.length-1?"Xem kết quả kiểm chứng":"Tình huống tiếp theo";
    } else {
      wrongTries++; st.set(2,wrongTries);
      L.say("<b>Chưa đúng kết luận — xét lại bằng chứng nhé.</b> "+(claims[idx][1]==="CHƯA ĐỦ BẰNG CHỨNG"?
        "Chưa có nguồn kiểm chứng được thì chưa thể khẳng định đúng hay sai.":
        "Hãy đối chiếu với nguồn tin cậy (sách giáo khoa, thông báo chính thức) rồi chọn lại."),"warn");
    }
  });
  nextB.addEventListener("click",function(){
    if(idx===claims.length-1){
      claimBox.className="notice good";
      claimBox.innerHTML="<b>Kiểm chứng xong "+claims.length+"/"+claims.length+" tình huống</b> ("+wrongTries+" lần chọn sai và tự sửa). Quy tắc nhớ mãi: AI nói hay chưa chắc đúng — <b>đúng/sai phải có bằng chứng, thiếu bằng chứng thì nói rõ là chưa đủ</b>.";
      pick.style.display="none"; nextB.style.display="none";
      L.say("Dùng AI như bạn gợi ý, còn kết luận cuối cùng là của em sau khi kiểm chứng.","good");
      return;
    }
    idx++; render();
  });
  L.ctl.appendChild(pick); L.ctl.appendChild(nextB);
  render();
};

/* 8.5 Trách nhiệm con người */
M.airesponsibility=function(el){
  var cases=[
    ["Dùng AI tạo ảnh bạn học rồi đăng trêu chọc","SAI — con người chịu trách nhiệm","AI chỉ tạo theo yêu cầu; người đăng gây tổn thương cho bạn và phải chịu hậu quả."],
    ["AI gợi ý đáp án, em kiểm chứng rồi tự quyết định","ĐÚNG — con người làm chủ","Con người đặt mục tiêu, kiểm tra kết quả và chịu trách nhiệm về lựa chọn cuối cùng."],
    ["Đưa thông tin cá nhân của lớp cho AI lạ xử lí","SAI — xâm phạm riêng tư","Dữ liệu của người khác không được tùy tiện chia sẻ; phải có phép và đúng mục đích."],
    ["Báo thầy cô khi AI trả lời sai về bài học","ĐÚNG — góp phần sửa hệ thống","Phản hồi giúp cải thiện dữ liệu và cảnh báo người khác không lặp lại lỗi."]];
  var done={};
  var L=labShell(el,"<b>Xét từng cách dùng AI</b> (tình huống mô phỏng minh họa). AI làm sai, ai chịu trách nhiệm?");
  var st=stats([["0/4","Đã xét"],["—","Cách dùng đúng"],["—","Cách dùng sai"]]);
  L.stage.appendChild(st.el);
  function render(i){
    var bad=Object.keys(done).filter(function(k){return done[k].indexOf("SAI")===0;}).length;
    L.view.innerHTML=""; L.view.appendChild(flowBox([[cases[i][0],"",done[i]?(done[i].indexOf("SAI")===0?"bad":"ok"):""],
      ["Trách nhiệm",done[i]||"chưa xét",done[i]?(done[i].indexOf("SAI")===0?"bad":"ok"):"warn"]]));
    st.set(0,Object.keys(done).length+"/4"); st.set(1,Object.keys(done).length-bad); st.set(2,bad);
    L.say(done[i]?("<b>"+done[i]+".</b> "+cases[i][2]):"Hãy nghĩ: ai ra quyết định, ai bị ảnh hưởng, ai phải sửa hậu quả?",
      done[i]&&done[i].indexOf("SAI")===0?"warn":done[i]?"good":"");
  }
  L.ctl.appendChild(pickRow(cases.map(function(c){return c[0];}),function(i){done[i]=cases[i][1];render(i);}));
  render(0);
};

/* 8.6 AI trong lớp học */
M.aiclass=function(el){
  var ways=[
    ["“Làm hộ em bài văn, em chép nguyên.”","KHÔNG PHẢI HỌC","Chép nguyên bài của AI không tạo kiến thức; thầy cô cũng không biết em hiểu đến đâu."],
    ["“Gợi ý cho em 3 ý, em tự viết rồi nhờ góp ý.”","HỌC THẬT","AI làm gia sư gợi mở, em vẫn tự suy nghĩ, viết và sửa — kiến thức ở lại với em."],
    ["“Giải thích bài toán này từng bước, đừng cho đáp án.”","HỌC THẬT","Hỏi cách làm giúp hiểu bản chất; tự làm bước cuối để kiểm tra mình."],
    ["“Tóm tắt bài, em đối chiếu sách rồi ghi lại bằng lời của em.”","HỌC THẬT","Kiểm chứng nguồn và diễn đạt lại là hai bước biến thông tin thành hiểu biết."]];
  var done={};
  var L=labShell(el,"<b>Chọn cách nhờ AI giúp học</b> (tình huống mô phỏng minh họa). Cách nào là học thật, cách nào chỉ là chép hộ?");
  var st=stats([["0/4","Đã xét"],["—","Học thật"],["—","Chép hộ"]]);
  L.stage.appendChild(st.el);
  function render(i){
    var bad=Object.keys(done).filter(function(k){return done[k].indexOf("KHÔNG")===0;}).length;
    L.view.innerHTML=""; L.view.appendChild(flowBox([[ways[i][0],"",done[i]?(done[i].indexOf("KHÔNG")===0?"bad":"ok"):""],
      ["Đánh giá",done[i]||"chưa xét",done[i]?(done[i].indexOf("KHÔNG")===0?"bad":"ok"):"warn"]]));
    st.set(0,Object.keys(done).length+"/4"); st.set(1,Object.keys(done).length-bad); st.set(2,bad);
    L.say(done[i]?("<b>"+done[i]+".</b> "+ways[i][2]):"Nguyên tắc: AI gợi ý — em suy nghĩ — em tự làm — em kiểm chứng.",
      done[i]&&done[i].indexOf("KHÔNG")===0?"warn":done[i]?"good":"");
  }
  L.ctl.appendChild(pickRow(ways.map(function(w){return w[0];}),function(i){done[i]=ways[i][1];render(i);}));
  render(0);
};

/* ---------- Giai đoạn 4: Phòng thí nghiệm (9.x) + Kho tri thức (10.x) ---------- */


/* 9.1 Sa bàn lắp máy — có GPU, chấm theo nhu cầu / ngân sách / điểm nghẽn (giá minh họa) */
M.buildpc=function(el){
  var opts={
   cpu:[["CPU yếu",1.5,1],["CPU vừa",3,2],["CPU mạnh",6,3]],
   ram:[["RAM 4 GB",0.8,1],["RAM 8 GB",1.4,2],["RAM 16 GB",2.6,3]],
   ssd:[["HDD cũ",0.9,1],["SSD 256 GB",1.2,2],["SSD 512 GB",2,3]],
   gpu:[["GPU tích hợp",0,0],["GPU rời yếu",2,1],["GPU rời vừa",4.5,2],["GPU rời mạnh",8,3]]};
  var pick={cpu:1,ram:1,ssd:1,gpu:0}, need=0, budget=12;
  var chain={psu:true,cable:false,screen:true};
  var needs=["Học tập, soạn bài","Vẽ, làm video nhẹ","Chơi trò chơi điện tử"];
  var L=labShell(el,"<b>Chọn nhu cầu, ngân sách và từng linh kiện (kể cả GPU)</b>, nối đủ nguồn/dây phụ/màn hình rồi xem điểm. Giá là <b>minh họa</b> để học cách cân đối, không phải giá thị trường.");
  var st=stats([["—","Trạng thái máy"],["—","Điểm theo nhu cầu"],["—","Chi phí minh họa / ngân sách"],["—","Điểm nghẽn"]]);
  L.stage.appendChild(st.el);
  function f(n){return n.toFixed(1).replace(".",",");}
  function render(){
    var lv={cpu:opts.cpu[pick.cpu][2],ram:opts.ram[pick.ram][2],ssd:opts.ssd[pick.ssd][2],gpu:opts.gpu[pick.gpu][2]};
    var cost=opts.cpu[pick.cpu][1]+opts.ram[pick.ram][1]+opts.ssd[pick.ssd][1]+opts.gpu[pick.gpu][1];
    var val={0:2,1:4,2:7.5,3:10};
    var w=[[.25,.3,.35,.1],[.3,.3,.2,.2],[.25,.2,.15,.4]][need];
    var perf=w[0]*val[lv.cpu]+w[1]*val[lv.ram]+w[2]*val[lv.ssd]+w[3]*val[lv.gpu];
    var rel=need===0?["cpu","ram","ssd"]:["cpu","ram","ssd","gpu"];
    var weak=rel.slice().sort(function(a,b){return lv[a]-lv[b];})[0];
    var cap=lv[weak]===0?3.5:lv[weak]===1?6:lv[weak]===2?8.5:10;
    var score=Math.min(perf,cap);
    var missing=[]; if(!chain.psu)missing.push("bộ nguồn"); if(!chain.cable)missing.push("dây nguồn phụ CPU"); if(!chain.screen)missing.push("màn hình");
    var boots=missing.length===0;
    var names={cpu:"CPU",ram:"RAM",ssd:"Ổ cứng",gpu:"GPU"};
    L.view.innerHTML="";
    L.view.appendChild(boardSvg({cpu:true,ram:true,ssd:true,gpu:true,psu:chain.psu,cable:chain.cable,screen:chain.screen}));
    L.view.appendChild(flowBox([
      ["Nhu cầu",needs[need],"ok"],["CPU",opts.cpu[pick.cpu][0],lv.cpu>1?"ok":"warn"],
      ["RAM",opts.ram[pick.ram][0],lv.ram>1?"ok":"warn"],["Ổ cứng",opts.ssd[pick.ssd][0],lv.ssd>1?"ok":"warn"],
      ["GPU",opts.gpu[pick.gpu][0],need===2?(lv.gpu>=2?"ok":"bad"):"ok"],
      ["Nguồn · dây phụ · màn hình",boots?"đủ chuỗi":"thiếu "+missing.join(", "),boots?"ok":"bad"]]));
    st.set(0,boots?"Khởi động thành công":"Chưa chạy — thiếu "+missing.join(", "));
    st.set(1,boots?f(score)+" / 10":"Chưa chấm (máy chưa chạy)");
    st.set(2,f(cost)+" / "+budget+" triệu (minh họa)");
    st.set(3,names[weak]+(lv[weak]===0?" (chưa có GPU rời)":""));
    if(!boots){
      L.say("Máy chưa chạy vì thiếu <b>"+missing.join(", ")+"</b>. Lắp máy là chuỗi phụ thuộc: một mắt xích thiếu, cả hệ thống dừng — nối đủ rồi mới chấm cấu hình.", "warn");
    } else if(cost>budget){
      L.say("<b>Vượt ngân sách minh họa "+f(cost-budget)+" triệu</b> (điểm hiệu năng "+f(score)+"/10). Kỹ sư giỏi cắt chỗ ít ảnh hưởng nhất với nhu cầu “"+needs[need]+"”, không mua mạnh nhất mọi thứ.","warn");
    } else if(need===2&&lv.gpu<=1){
      L.say("<b>Chơi trò chơi điện tử mà GPU "+(lv.gpu===0?"chỉ là đồ họa tích hợp":"rời yếu")+" thì điểm nghẽn là GPU</b>: cấu hình này chỉ đạt "+f(score)+"/10 cho trò chơi điện tử, không thể 10/10 dù CPU/RAM/ổ cứng có mạnh. Muốn chơi trò chơi điện tử phải dành ngân sách cho GPU rời đủ mạnh.","warn");
    } else if(need===0&&lv.gpu>=2){
      L.say("Máy chạy tốt ("+f(score)+"/10 cho học tập) nhưng <b>GPU rời mạnh là lãng phí cho nhu cầu học tập</b> — đồ họa tích hợp đã đủ, tiền thừa nên để dành RAM/SSD hoặc tiết kiệm.","warn");
    } else if(score>=8){
      L.say("<b>Cấu hình cân bằng cho “"+needs[need]+"”</b>: "+f(score)+"/10, trong ngân sách minh họa, không linh kiện nào kéo tụt cả máy.","good");
    } else {
      L.say("Máy chạy nhưng còn bị kéo tụt bởi <b>"+names[weak]+"</b> ("+f(score)+"/10 cho “"+needs[need]+"”). Nâng đúng điểm nghẽn trước, trong ngân sách minh họa "+budget+" triệu.","warn");
    }
  }
  L.ctl.appendChild(seg(needs,function(i){need=i;render();}));
  var bseg=seg(["Ngân sách 8 triệu","Ngân sách 12 triệu","Ngân sách 18 triệu"],function(i){budget=[8,12,18][i];render();});
  bseg.querySelectorAll("button").forEach(function(b,i){b.className=i===1?"on":"";});
  L.ctl.appendChild(bseg);
  [["cpu","CPU"],["ram","RAM"],["ssd","Ổ cứng"],["gpu","GPU"]].forEach(function(p){
    var row=h("div","btnrow"); row.appendChild(h("b",null,p[1]+": "));
    var s=seg(opts[p[0]].map(function(o){return o[0];}),function(i){pick[p[0]]=i;render();});
    s.querySelectorAll("button").forEach(function(b,i){b.className=i===pick[p[0]]?"on":"";});
    row.appendChild(s); L.ctl.appendChild(row);
  });
  toggleBtn(L.ctl,"Bộ nguồn",true,function(v){chain.psu=v;render();});
  toggleBtn(L.ctl,"Dây nguồn phụ CPU",false,function(v){chain.cable=v;render();});
  toggleBtn(L.ctl,"Màn hình",true,function(v){chain.screen=v;render();});
  render();
};


/* 9.2 Sa bàn mạng lớp học — LAN (switch + nhánh dãy) khác Internet (router) */
M.classnet=function(el){
  var sw=true,branch=true,printer=true,internet=false;
  var L=labShell(el,"<b>Dựng mạng phòng Tin 40 máy</b> (5 dãy × 8 máy): switch trung tâm nối các nhánh dãy thành <b>mạng nội bộ LAN</b>; router mới là đường ra <b>Internet</b>. Bật/tắt từng phần và xem phần nào hỏng thì mất gì.");
  var st=stats([["—","Máy nối LAN"],["—","Máy in dùng chung (LAN)"],["—","Internet (qua router)"]]);
  L.stage.appendChild(st.el);
  function render(){
    var connected=sw?(branch?40:32):0;
    var canPrint=sw&&printer;
    L.view.innerHTML=""; L.view.appendChild(netSvg(sw,branch,printer,internet)); L.view.appendChild(flowBox([
      ["40 máy học sinh","5 dãy × 8 máy · nối LAN "+connected+"/40",connected===40?"ok":connected?"warn":"bad"],
      ["Switch trung tâm",sw?"đang chạy — nối mọi nhánh LAN":"ĐÃ TẮT — LAN sụp",sw?"ok":"bad"],
      ["Nhánh dãy cuối",branch?"cắm chặt (8 máy)":"LỎNG — 8 máy cuối mất LAN",branch?"ok":"bad"],
      ["Máy in giáo viên",canPrint?(branch?"in được từ mọi máy":"in được từ 32 máy còn nối LAN"):"không in được qua LAN",canPrint?"ok":"warn"],
      ["Router → Internet",internet&&sw?"đã thông đường ra ngoài":internet?"router có Internet nhưng switch tắt, máy không tới được":"chưa có đường ra Internet",internet&&sw?"ok":"warn"]]));
    st.set(0,connected+"/40"); st.set(1,canPrint?"Dùng chung được":"Không"); st.set(2,internet&&sw?"Có":"Không");
    if(!sw){
      L.say("<b>Switch tắt: cả phòng mất LAN</b> (0/40 máy nối nhau) dù từng máy vẫn chạy và router có thể vẫn có Internet. Không in chung, không chia sẻ tệp nội bộ — switch là điểm trung tâm của LAN.","bad");
    } else if(!branch){
      L.say("<b>Nhánh dãy cuối lỏng: đúng 8 máy cuối mất LAN</b>, 32 máy còn lại vẫn in chung"+(internet?" và ra Internet":"")+" bình thường. Triệu chứng theo dãy giúp khoanh vùng: kiểm tra dây/cổng nhánh của dãy đó trước (báo thầy cô), đừng đụng cả hệ thống.","warn");
    } else if(!internet){
      L.say("<b>Mất Internet nhưng LAN vẫn sống:</b> đủ 40/40 máy nối nội bộ, chia sẻ tệp và in chung được bình thường. Internet chỉ là đường ra ngoài qua router — phòng Tin không Internet vẫn học mạng nội bộ tốt.","good");
    } else if(!printer){
      L.say("LAN đủ 40/40 và Internet thông, chỉ <b>máy in</b> đang mất kết nối nên chưa in chung được. Lỗi một thiết bị đầu cuối không làm sụp cả mạng.","warn");
    } else {
      L.say("<b>Mạng lớp học hoàn chỉnh:</b> 40 máy nối LAN qua switch, in chung và ra Internet qua router. Nhớ phân biệt: LAN là mạng trong phòng, Internet là mạng ngoài — hỏng phần nào mất đúng phần đó.","good");
    }
  }
  toggleBtn(L.ctl,"Switch trung tâm",true,function(v){sw=v;render();});
  toggleBtn(L.ctl,"Nhánh dãy cuối cắm chặt",true,function(v){branch=v;render();});
  toggleBtn(L.ctl,"Máy in dùng chung",true,function(v){printer=v;render();});
  toggleBtn(L.ctl,"Router / Internet",false,function(v){internet=v;render();});
  render();
};


/* 9.4 Tối ưu cấu hình — có GPU, chấm nhu cầu / ngân sách / điểm nghẽn (giá minh họa) */
M.optimize=function(el){
  var need=0,up={cpu:1,ram:1,ssd:0,gpu:0};
  var needs=["Học tập, soạn bài, trình duyệt","Vẽ, chỉnh ảnh, làm video ngắn","Chơi trò chơi điện tử, mô phỏng nặng"];
  var L=labShell(el,"<b>Chọn nhu cầu</b>, rồi phân bổ ngân sách nâng cấp <b>10 triệu minh họa</b> (giá tự đặt để học cách cân đối, không phải giá thị trường). Cùng số tiền, nâng chỗ nào lời nhất — kể cả GPU?");
  var st=stats([["—","Chi phí nâng cấp (minh họa)"],["—","Điểm hiệu quả"],["—","Điểm nghẽn còn lại"]]);
  L.stage.appendChild(st.el);
  var price={cpu:[0,3,6],ram:[0,2,4],ssd:[0,2,4],gpu:[0,3,6]};
  var label={cpu:["CPU cũ","CPU tầm trung","CPU mạnh"],ram:["RAM 4 GB","RAM 8 GB","RAM 16 GB"],
             ssd:["Ổ cứng cũ","SSD 256 GB","SSD 512 GB"],gpu:["GPU tích hợp","GPU rời vừa","GPU rời mạnh"]};
  var names={cpu:"CPU",ram:"RAM",ssd:"Ổ cứng",gpu:"GPU"};
  function scoreInfo(){
    var w=[[.15,.35,.4,.1],[.3,.3,.2,.2],[.25,.2,.15,.4]][need];
    var raw=Math.round((up.cpu*w[0]+up.ram*w[1]+up.ssd*w[2]+up.gpu*w[3])/2*100);
    var rel=need===0?["cpu","ram","ssd"]:["cpu","ram","ssd","gpu"];
    var weak=rel.slice().sort(function(a,b){return up[a]-up[b];})[0];
    var cap=up[weak]===0?(need===2&&weak==="gpu"?45:55):up[weak]===1?78:100;
    return {score:Math.min(raw,cap),weak:weak,cap:cap,raw:raw};
  }
  function render(){
    var cost=price.cpu[up.cpu]+price.ram[up.ram]+price.ssd[up.ssd]+price.gpu[up.gpu];
    var si=scoreInfo();
    L.view.innerHTML=""; L.view.appendChild(flowBox([
      ["Nhu cầu",needs[need],"ok"],["CPU",label.cpu[up.cpu],up.cpu?"ok":"warn"],
      ["RAM",label.ram[up.ram],up.ram?"ok":"warn"],["Ổ cứng",label.ssd[up.ssd],up.ssd?"ok":"warn"],
      ["GPU",label.gpu[up.gpu],need===2?(up.gpu?"ok":"bad"):"ok"]]));
    st.set(0,cost+" / 10 triệu (minh họa)"); st.set(1,si.score+"/100");
    st.set(2,cost>10?"Vượt ngân sách!":names[si.weak]);
    if(cost>10){
      L.say("<b>Vượt ngân sách minh họa "+(cost-10)+" triệu.</b> Kỹ sư giỏi không mua mạnh nhất mọi thứ — cắt chỗ ít ảnh hưởng nhất với nhu cầu này.","warn");
    } else if(need===2&&up.gpu===0){
      L.say("<b>Chơi trò chơi điện tử mà chỉ có GPU tích hợp: điểm bị chặn ở "+si.score+"/100</b> dù CPU/RAM/ổ cứng nâng tối đa. GPU là điểm nghẽn của trò chơi điện tử — cấu hình yếu trò chơi điện tử không bao giờ đạt điểm tối đa. Hãy dành ngân sách cho GPU rời trước.","warn");
    } else if(need===0&&up.gpu===2){
      L.say("Điểm "+si.score+"/100 nhưng <b>GPU rời mạnh là lãng phí cho học tập</b>: GPU tích hợp đã đủ vẽ màn hình học tập, tiền đó dồn vào RAM/SSD lời hơn nhiều.","warn");
    } else if(si.score>=75){
      L.say("<b>Cấu hình cân bằng tốt</b> cho nhu cầu này ("+si.score+"/100): tiền minh họa dồn đúng điểm nghẽn, không linh kiện nào kéo tụt cả máy.","good");
    } else {
      L.say("Máy vẫn bị kéo tụt bởi <b>"+names[si.weak]+"</b> ("+si.score+"/100). Nâng cấp khôn ngoan là sửa điểm nghẽn yếu nhất trước, không phải mua món đắt nhất.","warn");
    }
  }
  L.ctl.appendChild(seg(needs,function(i){need=i;render();}));
  [["cpu","Nâng CPU"],["ram","Nâng RAM"],["ssd","Nâng ổ cứng"],["gpu","Nâng GPU"]].forEach(function(p){
    var b=h("button","btn",p[1]+" ▸"); b.addEventListener("click",function(){up[p[0]]=(up[p[0]]+1)%3;render();});
    L.ctl.appendChild(b);
  });
  render();
};

/* 9.5 Dự án cuối kì */
M.project=function(el){
  var need=0,budget=0,feat={net:true,print:false,backup:false,safe:false};
  var needs=["Phòng Tin học tập","Góc sáng tạo vẽ + video","Thư viện tra cứu"];
  var L=labShell(el,"<b>Thiết kế hệ thống cho lớp</b>: chọn nhu cầu, ngân sách và tính năng, rồi trình bày bảo vệ thiết kế.");
  var st=stats([["—","Chi phí dự kiến"],["—","Điểm thiết kế"],["—","Thiếu sót"]]);
  L.stage.appendChild(st.el);
  function render(){
    var base=[30,45,25][need], cap=[35,55,80][budget];
    var cost=base+(feat.net?8:0)+(feat.print?6:0)+(feat.backup?4:0)+(feat.safe?3:0);
    var miss=[];
    if(!feat.backup)miss.push("sao lưu"); if(!feat.safe)miss.push("an toàn tài khoản");
    if(need===0&&!feat.net)miss.push("mạng nội bộ"); if(need===2&&!feat.net)miss.push("tra cứu mạng");
    var pts=Math.max(0,100-miss.length*18-(cost>cap?25:0));
    L.view.innerHTML=""; L.view.appendChild(flowBox([
      ["Nhu cầu",needs[need],"ok"],["Ngân sách",cap+" triệu","ok"],
      ["Mạng nội bộ",feat.net?"có":"không",feat.net?"ok":"warn"],
      ["Máy in chung",feat.print?"có":"không",feat.print?"ok":"warn"],
      ["Sao lưu",feat.backup?"có":"KHÔNG",feat.backup?"ok":"bad"],
      ["An toàn tài khoản",feat.safe?"có":"KHÔNG",feat.safe?"ok":"bad"]]));
    st.set(0,cost+" / "+cap+" triệu"); st.set(1,pts+"/100"); st.set(2,miss.length?miss.join(", "):"Không");
    L.say(cost>cap?"<b>Vượt ngân sách!</b> Thiết kế đẹp mà không mua nổi là thiết kế hỏng. Cắt tính năng ít cần nhất hoặc tăng ngân sách có lí do.":
      miss.length?"Thiết kế còn thiếu <b>"+miss.join(", ")+"</b>. Hệ thống thật phải nghĩ tới ngày hỏng hóc và mất dữ liệu, không chỉ ngày khánh thành.":
      "<b>Thiết kế sẵn sàng trình bày:</b> đúng nhu cầu, trong ngân sách, có sao lưu và an toàn. Hãy bảo vệ bằng lí do cho từng lựa chọn.","good");
  }
  L.ctl.appendChild(seg(needs,function(i){need=i;render();}));
  L.ctl.appendChild(seg(["Ngân sách 35 triệu","Ngân sách 55 triệu","Ngân sách 80 triệu"],function(i){budget=i;render();}));
  [["net","Mạng nội bộ"],["print","Máy in chung"],["backup","Sao lưu"],["safe","An toàn tài khoản"]].forEach(function(p){
    toggleBtn(L.ctl,p[1],feat[p[0]],function(v){feat[p[0]]=v;render();});
  });
  render();
};

/* 9.6 Thử thách kỹ sư nhí */
M.engineer=function(el){
  var faults={ram:true,net:true,full:true},order=[],budget=10;
  var L=labShell(el,"<b>Máy hỏng ba chỗ cùng lúc</b>, ngân sách sửa chữa 10 điểm. Sửa chỗ nào trước, chỗ nào sau?");
  var st=stats([["—","Sự cố còn lại"],["—","Ngân sách còn"],["—","Thứ tự đã sửa"]]);
  L.stage.appendChild(st.el);
  var info={ram:["RAM đầy, máy giật",2,"Đóng chương trình thừa: miễn phí, hiệu quả ngay"],
    net:["Dây mạng lỏng, mất mạng",3,"Báo thầy cô kiểm tra/cắm lại dây mạng: rẻ và khôi phục cả dãy máy"],
    full:["Ổ cứng đầy, không lưu được bài",5,"Dọn tệp + sao lưu: tốn công nhưng cứu dữ liệu"]};
  function render(){
    var left=Object.keys(faults).filter(function(k){return faults[k];});
    L.view.innerHTML=""; L.view.appendChild(flowBox(Object.keys(info).map(function(k){
      return [info[k][0],faults[k]?"chưa sửa · tốn "+info[k][1]+" điểm":"ĐÃ SỬA",faults[k]?"bad":"ok"];})));
    st.set(0,left.length+"/3"); st.set(1,budget+" điểm");
    st.set(2,order.length?order.map(function(k){return {ram:"RAM",net:"Mạng",full:"Ổ cứng"}[k];}).join(" → "):"Chưa sửa");
    L.say(left.length===0?"<b>Máy khỏe trở lại!</b> Kỹ sư giỏi sửa theo mức ảnh hưởng và chi phí: việc rẻ, cứu nhiều người làm trước; việc tốn kém làm sau nhưng không bỏ quên.":
      "Còn <b>"+left.length+" sự cố</b>. Ưu tiên việc ảnh hưởng nhiều người và rẻ trước — đừng đốt ngân sách vào chỗ đắt nhất ngay từ đầu.",
      left.length===0?"good":"warn");
  }
  Object.keys(info).forEach(function(k){
    var b=h("button","btn","Sửa: "+info[k][0].split(",")[0]);
    b.addEventListener("click",function(){
      if(!faults[k])return;
      if(budget<info[k][1]){L.say("<b>Không đủ ngân sách!</b> Hãy chọn việc rẻ hơn trước.","warn");return;}
      budget-=info[k][1]; faults[k]=false; order.push(k); b.disabled=true; render();
      L.say("<b>Đã sửa.</b> "+info[k][2]+".",Object.keys(faults).some(function(x){return faults[x];})?"good":"good");
      if(!Object.keys(faults).some(function(x){return faults[x];}))render();
    });
    L.ctl.appendChild(b);
  });
  render();
};

/* 10.1 Từ điển thuật ngữ */
M.glossary=function(el){
  var terms=[
    ["Bit","Đơn vị dữ liệu nhỏ nhất: 0 hoặc 1.","2.1"],["Byte","8 bit ghép lại, đủ chứa một kí tự đơn giản.","2.1"],
    ["RAM","Bộ nhớ làm việc tạm thời, mất điện là mất nội dung.","3.3"],["ROM","Bộ nhớ chỉ đọc, giữ chương trình khởi động cố định.","3.3"],
    ["CPU","Bộ xử lí trung tâm: tính toán và điều phối mọi việc.","3.2"],["SSD","Ổ lưu trữ điện tử nhanh, không bộ phận chuyển động.","3.4"],
    ["Tệp (file)","Một đơn vị dữ liệu có tên: bài viết, ảnh, nhạc…","4.2"],["Thư mục","Nơi chứa và sắp xếp các tệp như ngăn tủ.","4.2"],
    ["Mạng","Nhiều máy nối nhau để chia sẻ dữ liệu và thiết bị.","6.1"],["Máy chủ","Máy luôn bật, phục vụ dữ liệu cho máy khác.","6.4"]];
  var L=labShell(el,"<b>Chạm một thuật ngữ</b> để xem nghĩa dễ hiểu và nút khám phá sâu hơn.");
  var st=stats([["—","Thuật ngữ"],["—","Nghĩa dễ hiểu"],["—","Khám phá thêm"]]);
  L.stage.appendChild(st.el);
  var view=h("div","notice","Chọn một từ bên dưới. Ví dụ kinh điển: <b>RAM</b> là bàn làm việc tạm, <b>ROM</b> là cuốn sổ hướng dẫn in sẵn không sửa được.");
  L.view.appendChild(view);
  terms.forEach(function(t){
    var b=h("button","btn",t[0]);
    b.addEventListener("click",function(){
      st.set(0,t[0]); st.set(1,t[1]); st.set(2,"Nút "+t[2]);
      view.innerHTML="<b>"+t[0]+":</b> "+t[1]+" <i>(khám phá sâu ở nút "+t[2]+")</i>";
      L.say("Thuật ngữ không đáng sợ khi gắn với hình ảnh quen thuộc. Học một từ, hiểu một cơ chế.","good");
    });
    L.ctl.appendChild(b);
  });
};

/* 10.2 Lịch sử máy tính */
M.history=function(el){
  var eras=[
    ["Bàn tính cổ","Hàng nghìn năm trước","Con người đếm bằng hạt gỗ trên khung. Máy tính bắt đầu từ nhu cầu đếm và tính nhanh hơn tay.","ok"],
    ["Máy cơ học","Thế kỉ 19","Bánh răng và thẻ đục lỗ tính toán tự động. Ada Lovelace viết chương trình đầu tiên cho máy chưa từng được chế tạo.","ok"],
    ["Máy điện tử đầu tiên","1940","ENIAC to bằng cả căn phòng, hàng chục nghìn bóng đèn điện tử, tốn điện khủng khiếp — vì linh kiện lúc đó rất lớn.","warn"],
    ["Transistor và chip","1947 – 1970","Công tắc điện tử tí hon thay bóng đèn: máy nhỏ dần từ căn phòng xuống mặt bàn.","ok"],
    ["Máy tính cá nhân","1980 – 2000","Máy tính về nhà và trường học; giao diện đồ họa, chuột và đĩa mềm phổ biến.","ok"],
    ["Internet và di động","2000 – nay","Mọi máy nối nhau toàn cầu, điện thoại thành máy tính bỏ túi, AI học từ dữ liệu khổng lồ.","ok"]];
  var idx=0;
  var L=labShell(el,"<b>Đi dọc dòng thời gian</b>: vì sao máy tính đầu tiên to bằng cả căn phòng?");
  var st=stats([["—","Thời kì"],["—","Mốc"],["—","Bài học"]]);
  L.stage.appendChild(st.el);
  function render(){
    var e=eras[idx];
    L.view.innerHTML=""; L.view.appendChild(flowBox(eras.map(function(x,i){
      return [x[0],x[1],i===idx?"ok":i<idx?"warn":""];})));
    st.set(0,e[0]); st.set(1,e[1]); st.set(2,(idx+1)+"/"+eras.length);
    L.say("<b>"+e[0]+" ("+e[1]+"):</b> "+e[2],"good");
  }
  var prev=h("button","btn","◀ Thời kì trước"),next=h("button","btn primary","Thời kì tiếp theo ▶");
  prev.addEventListener("click",function(){if(idx>0)idx--;render();});
  next.addEventListener("click",function(){if(idx<eras.length-1)idx++;render();
    if(idx===eras.length-1)L.say("<b>Hết dòng thời gian.</b> Máy nhỏ dần nhờ linh kiện nhỏ dần: bóng đèn → transistor → chip tỉ công tắc. Lịch sử máy tính là lịch sử thu nhỏ và nối kết.","good");});
  L.ctl.appendChild(prev); L.ctl.appendChild(next); render();
};

/* 10.3 Nhân vật công nghệ */
M.people=function(el){
  var people=[
    ["Ada Lovelace","Viết chương trình máy tính đầu tiên (thế kỉ 19), trước cả khi máy được chế tạo."],
    ["Alan Turing","Đặt nền móng lí thuyết máy tính và phá mật mã, mở đường cho khoa học máy tính."],
    ["Grace Hopper","Tiên phong trình biên dịch: giúp con người viết lệnh bằng ngôn ngữ gần tiếng người."],
    ["Tim Berners-Lee","Phát minh World Wide Web và tặng miễn phí cho nhân loại."]];
  var quiz=0,score=0,done=false;
  var L=labShell(el,"<b>Ai làm việc gì?</b> Đọc đóng góp rồi chọn đúng nhân vật.");
  var st=stats([["—","Câu"],["—","Đúng"],["—","Nhân vật"]]);
  L.stage.appendChild(st.el);
  var q=h("div","notice",""); L.view.appendChild(q);
  function render(){
    if(done)return;
    q.innerHTML="<b>Đóng góp:</b> "+people[quiz][1];
    st.set(0,(quiz+1)+"/"+people.length); st.set(1,score+"/"+people.length); st.set(2,"?");
  }
  people.forEach(function(p,i){
    var b=h("button","btn",p[0]);
    b.addEventListener("click",function(){
      if(done)return;
      if(i===quiz){score++;L.say("<b>Đúng: "+p[0]+".</b> "+p[1],"good");}
      else L.say("<b>Chưa đúng.</b> Đáp án là <b>"+people[quiz][0]+"</b>: "+people[quiz][1],"warn");
      quiz++;
      if(quiz>=people.length){done=true;st.set(0,"Hoàn thành");st.set(1,score+"/"+people.length);st.set(2,"4 nhân vật");
        q.innerHTML="<b>Hoàn thành!</b> Em nhớ đúng "+score+"/"+people.length+" nhân vật. Công nghệ tiến bộ nhờ nhiều con người, nhiều thế hệ nối tiếp nhau.";}
      else render();
    });
    L.ctl.appendChild(b);
  });
  render();
};

/* 10.4 Tài liệu giáo viên */
M.teacher=function(el){
  var cases=[
    ["Máy chậm khi mở nhiều chương trình","Nút 3.3 RAM + 9.4 Tối ưu cấu hình","Hỏi học sinh dự đoán trước khi mở thêm chương trình; quan sát RAM đầy dần."],
    ["Cả dãy máy mất mạng","Nút 9.2 Sa bàn mạng + 6.1 Mạng máy tính","Khoanh vùng theo dãy: lỗi một dãy thường do dây/bộ chuyển mạch của dãy đó."],
    ["Học sinh tin mọi câu trả lời của AI","Nút 8.4 AI có thể sai + 8.6 AI trong lớp học","Cho lớp xét một câu trả lời sai tự tin, rồi kiểm chứng bằng nguồn khác."],
    ["Thư lạ xin mật khẩu","Nút 7.2 Thư giả + 7.1 Mật khẩu mạnh","Soi địa chỉ người gửi, dấu hiệu ép thời gian; không bấm liên kết lạ."],
    ["Bài làm biến mất sau khi tắt máy","Nút 4.2 Tệp và thư mục + 7.3 Sao lưu","Phân biệt RAM tạm thời với ổ cứng lâu dài; tập thói quen lưu + sao lưu."]];
  var L=labShell(el,"<b>Chọn tình huống thật trong lớp</b> để nhận nút COSPUTER nên mở và câu hỏi gợi mở. Tự bồi dưỡng, không chen phân phối chương trình.");
  var st=stats([["—","Tình huống"],["—","Mở nút"],["—","Cách dùng 3–5 phút"]]);
  L.stage.appendChild(st.el);
  var view=h("div","notice","COSPUTER là kho tự khám phá: thầy cô tra cứu khi cần, học sinh tò mò tự đi sâu. Trong tiết chính khóa chỉ nên dùng 3–5 phút minh họa khi khớp bài.");
  L.view.appendChild(view);
  cases.forEach(function(c){
    var b=h("button","btn",c[0]);
    b.addEventListener("click",function(){
      st.set(0,c[0]); st.set(1,c[1]); st.set(2,"Dự đoán → thao tác → giải thích");
      view.innerHTML="<b>"+c[0]+"</b><br>Mở: <b>"+c[1]+"</b><br>"+c[2];
      L.say("Nguyên tắc dùng trong lớp: <b>một nút, một câu hỏi lớn, học sinh dự đoán trước khi thao tác</b>.","good");
    });
    L.ctl.appendChild(b);
  });
};

/* 10.5 Thuật ngữ Anh – Việt */
M.envocab=function(el){
  var words=[
    ["Save","Lưu bài","Hình đĩa mềm vì ngày xưa lưu vào đĩa mềm; biểu tượng sống lâu hơn vật thật."],
    ["File","Tệp","Một đơn vị dữ liệu có tên, như một tờ giấy trong tủ hồ sơ."],
    ["Folder","Thư mục","Ngăn chứa tệp, như bìa hồ sơ giấy."],
    ["Download","Tải xuống","Nhận bản sao từ máy chủ về máy của em."],
    ["Password","Mật khẩu","Chìa khóa bí mật của tài khoản, không chia sẻ."],
    ["Network","Mạng","Nhiều máy nối nhau để chia sẻ dữ liệu và thiết bị."]];
  var idx=0,score=0,done=false;
  var L=labShell(el,"<b>Thuật ngữ tiếng Anh này nghĩa là gì?</b> Chọn nghĩa tiếng Việt đúng.");
  var st=stats([["—","Từ"],["—","Đúng"],["—","Ghi nhớ"]]);
  L.stage.appendChild(st.el);
  var q=h("div","notice",""); L.view.appendChild(q);
  var opts=h("div","opts"); L.view.appendChild(opts);
  function render(){
    if(done)return;
    var w=words[idx];
    q.innerHTML="<b>"+w[0]+"</b> nghĩa là gì?";
    st.set(0,(idx+1)+"/"+words.length); st.set(1,score+"/"+words.length); st.set(2,w[0]);
    var choices=words.map(function(x){return x[1];}).filter(function(x){return x!==w[1];}).slice(0,2);
    choices.splice(idx%3,0,w[1]);
    opts.innerHTML="";
    choices.forEach(function(c){
      var b=h("button","opt",c);
      b.addEventListener("click",function(){
        if(done)return;
        if(c===w[1]){score++;L.say("<b>Đúng: "+w[0]+" = "+w[1]+".</b> "+w[2],"good");}
        else L.say("<b>Chưa đúng.</b> "+w[0]+" = <b>"+w[1]+"</b>. "+w[2],"warn");
        idx++;
        if(idx>=words.length){done=true;st.set(0,"Hoàn thành");st.set(1,score+"/"+words.length);st.set(2,"6 thuật ngữ");
          q.innerHTML="<b>Hoàn thành!</b> Em đúng "+score+"/"+words.length+" thuật ngữ. Hiểu từ gốc giúp đọc giao diện tiếng Anh không còn sợ.";
          opts.innerHTML="";}
        else render();
      });
      opts.appendChild(b);
    });
  }
  render();
};

/* 1.7 Cảm biến và tín hiệu số */
M.sensoradc=function(el){
 var temp=25,fan=false;
 var L=labShell(el,"<b>Kéo nhiệt độ</b>: cảm biến LM35 cho 10 mV/°C, ADC 10 bit đổi điện áp thành mã số. Quạt bật ở 32°C, tắt ở 30°C.");
 var st=stats([["25°C","Nhiệt độ"],["250 mV","Điện áp cảm biến"],["51","Mã ADC"],["Tắt","Quạt"]]); L.stage.appendChild(st.el);
 function render(){
  var mv=temp*10, code=Math.floor(mv/5000*1023);
  if(temp>=32)fan=true; else if(temp<=30)fan=false;
  L.view.innerHTML=""; L.view.appendChild(svgBox(
   "<rect x='90' y='45' width='70' height='170' rx='35' fill='#e0f2fe'/><rect x='90' y='"+(215-temp*3.2)+"' width='70' height='"+(temp*3.2)+"' rx='30' fill='#ef4444'/><text x='125' y='240' text-anchor='middle' font-size='20' font-weight='900'>"+temp+"°C</text>"+
   "<rect x='230' y='90' width='210' height='42' rx='21' fill='#e5e7eb'/><rect x='230' y='90' width='"+Math.min(210,mv/500*210)+"' height='42' rx='21' fill='#f59e0b'/><text x='335' y='82' text-anchor='middle' font-size='20' font-weight='900'>"+mv+" mV</text>"+
   "<rect x='500' y='70' width='150' height='90' rx='18' fill='#dbeafe'/><text x='575' y='108' text-anchor='middle' font-size='20' font-weight='900'>ADC</text><text x='575' y='142' text-anchor='middle' font-size='30' font-weight='900'>"+code+"</text>"+
   "<circle cx='575' cy='205' r='34' fill='"+(fan?"#bbf7d0":"#e5e7eb")+"'/><text x='575' y='213' text-anchor='middle' font-size='19' font-weight='900'>"+(fan?"QUẠT BẬT":"QUẠT TẮT")+"</text>",
   "Nhiệt kế, thanh điện áp, mã ADC và quạt"));
  st.set(0,temp+"°C");st.set(1,mv+" mV");st.set(2,code);st.set(3,fan?"Bật":"Tắt");
  L.say("Ở <b>"+temp+"°C</b>, cảm biến cho <b>"+mv+" mV</b>, ADC mã <b>"+code+"</b> (độ phân giải khoảng 0,49°C/mã). "+(temp===31?"31°C nằm trong vùng trễ 30–32°C nên quạt giữ trạng thái trước đó, tránh bật/tắt liên tục.":fan?"Đã qua ngưỡng 32°C nên quạt bật.":"Chưa tới ngưỡng bật hoặc đã xuống ngưỡng tắt."),"good");
 }
 var s=slider("Nhiệt độ",0,50,25,1,"°C"); s.input.addEventListener("input",function(){temp=+s.input.value;render();});
 L.ctl.appendChild(s.wrap); render();
};
/* 2.7 Bit kiểm tra lỗi */
M.parity=function(el){
 var letters={A:65,B:66,C:67},letter="A",flips=0;
 var L=labShell(el,"<b>Chọn chữ và số bit bị nhiễu lật</b>. Bit đầu tiên là bit chẵn lẻ chẵn.");
 var fig=fig100("parity"); el.insertBefore(fig,L.stage);
 var st=stats([["—","Gói gửi"],["—","Gói nhận"],["—","Số bit 1"],["—","Kết luận"]]); L.stage.appendChild(st.el);
 function bitsOf(v){return v.toString(2).padStart(8,"0");}
 function render(){
  var data=letters[letter], ones=data.toString(2).split("1").length-1, parity=ones%2, sent=(parity<<7)|data;
  var recv=sent; if(flips>=1)recv^=1; if(flips>=2)recv^=2;
  var rones=recv.toString(2).split("1").length-1, ok=rones%2===0;
  L.view.innerHTML=""; var row=h("div","bits");
  bitsOf(recv).split("").forEach(function(b,i){var btn=h("button","bit"+(b==="1"?" on":""),"<span>"+b+"</span><small>"+(i===0?"kiểm tra":"dữ liệu")+"</small>");btn.disabled=true;row.appendChild(btn);});
  L.view.appendChild(row);
  function bitRow(y,val,base){var out="";bitsOf(val).split("").forEach(function(b,i){var x=150+i*70;
    var flipped=base!==null&&bitsOf(base)[i]!==b;
    out+=cell100(x,y,60,54,flipped?"#fee2e2":i===0?"#fef3c7":b==="1"?"#dcfce7":"#e5e7eb",
      flipped?"#dc2626":i===0?"#d97706":"#64748b",flipped?6:3)+
      T100(x+30,y+37,b,"cv-label cv-dark")+(flipped?T100(x+30,y-8,"bị lật","cv-small"):i===0?T100(x+30,y-8,"kiểm tra","cv-small"):"");});return out;}
  fig.innerHTML=svg100("Bit kiểm tra lỗi — đếm số bit 1 phải chẵn",
    T100(40,116,"Gửi chữ "+letter,"cv-label","start")+bitRow(82,sent,null)+
    '<path d="M380 142 V166" stroke="'+(flips?"#dc2626":"#16a34a")+'" stroke-width="6"/>'+
    T100(404,162,flips?"nhiễu lật "+flips+" bit":"đường truyền yên","cv-label","start")+
    T100(40,238,"Nhận được","cv-label","start")+bitRow(204,recv,sent)+
    badge100(250,268,260,flips===2?"CHẴN NHƯNG SAI — không phát hiện":ok?"CHẴN — NHẬN GÓI":"LẺ — BÁO LỖI, GỬI LẠI",
      flips===2?"#d97706":ok?"#16a34a":"#dc2626"),
    "Lật 1 bit thì phát hiện được; lật 2 bit thì tổng lại chẵn");
  st.set(0,bitsOf(sent));st.set(1,bitsOf(recv));st.set(2,rones);st.set(3,ok?"Chẵn — nhận":"Lẻ — báo lỗi");
  L.say(flips===2?"Lật <b>2 bit</b> làm tổng vẫn chẵn nên máy <b>không phát hiện</b> được lỗi. Bit chẵn lẻ chỉ là lớp kiểm tra đơn giản.":ok?"Tổng số bit 1 là chẵn, gói qua được kiểm tra.":"Tổng số bit 1 là lẻ, máy biết gói đã hỏng và xin gửi lại.",flips===2?"warn":"good");
 }
 L.ctl.appendChild(seg(["Chữ A","Chữ B","Chữ C"],function(i){letter="ABC"[i];render();}));
 L.ctl.appendChild(seg(["Không nhiễu","Lật 1 bit","Lật 2 bit"],function(i){flips=i;render();}));
 render();
};
/* 3.7 GPU */
M.gpu=function(el){
 var res=[640*480,1280*720,1920*1080],names=["640×480","1280×720","1920×1080"],ri=2,painters=1000,fps=60;
 var L=labShell(el,"<b>Chọn độ phân giải, số họa sĩ song song và fps</b>. Mô hình rút gọn: mỗi họa sĩ tô 1 điểm ảnh mỗi nhịp.");
 var fig=fig100("gpu"); el.insertBefore(fig,L.stage);
 var st=stats([["—","Điểm ảnh/khung"],["—","Nhịp/khung"],["—","Điểm ảnh/giây"],["16,7 ms","Ngân sách 60 fps"]]); L.stage.appendChild(st.el);
 function render(){
  var px=res[ri], beats=Math.ceil(px/painters);
  L.view.innerHTML=""; var grid=h("div","careers");
  for(var i=0;i<24;i++){var c=h("div","career","Điểm ảnh "+(i+1));c.style.background=i%3?"#dbeafe":"#fef3c7";grid.appendChild(c);}
  L.view.appendChild(grid);
  st.set(0,fmt(px)+" ("+names[ri]+")");st.set(1,fmt(beats));st.set(2,fmt(px*fps));st.set(3,(1000/fps).toFixed(1).replace(".",",")+" ms");
  var density=[[7,4],[11,6],[15,8]][ri],dots="";
  for(var gy=0;gy<density[1];gy++)for(var gx=0;gx<density[0];gx++)
    dots+='<circle cx="'+(92+gx*(236/(density[0]-1)))+'" cy="'+(112+gy*(104/(density[1]-1)))+'" r="6" fill="'+((gx+gy)%3?"#38bdf8":"#f59e0b")+'"/>';
  var lit=painters===1?1:100,cores="";
  for(var ci=0;ci<100;ci++){var cx=448+(ci%10)*24,cy=92+Math.floor(ci/10)*17;
    cores+=cell100(cx,cy,19,13,ci<lit?"#16a34a":"#e5e7eb",ci<lit?"#14532d":"#94a3b8",1);}
  fig.innerHTML=svg100("GPU — nhiều họa sĩ tô điểm ảnh cùng lúc",
    cell100(66,86,288,152,"#111827","#334155",4)+dots+
    T100(210,272,names[ri]+" · "+fmt(px)+" điểm ảnh/khung","cv-label")+
    (painters===1000?cell100(438,82,248,182,"none","#7c3aed",3)+cell100(446,74,248,182,"none","#a78bfa",3):"")+cores+
    T100(568,272,fmt(painters)+" họa sĩ song song"+(painters===1000?" (10 lớp × 100)":""),"cv-label")+
    T100(380,296,"Cần "+fmt(beats)+" nhịp/khung · ngân sách "+(1000/fps).toFixed(1).replace(".",",")+" ms ở "+fps+" fps","cv-label"),
    "Tăng độ phân giải thì điểm ảnh nhiều lên; thêm họa sĩ thì ít nhịp hơn");
  L.say("1080p60 cần <b>124.416.000 điểm ảnh/giây</b>. GPU thật phức tạp hơn mô hình họa sĩ, nhưng ý chính là <b>song song hàng loạt</b>.","good");
 }
 L.ctl.appendChild(seg(names,function(i){ri=i;render();})); L.ctl.querySelectorAll("button")[2].click();
 L.ctl.appendChild(seg(["1 họa sĩ","100 họa sĩ","1.000 họa sĩ"],function(i){painters=[1,100,1000][i];render();}));
 L.ctl.appendChild(seg(["30 fps","60 fps"],function(i){fps=i?60:30;render();}));
 render();
};
/* 4.7 Chia lượt CPU */
M.scheduler=function(el){
 var q=2;
 var L=labShell(el,"<b>Ba việc:</b> Vẽ 6, Nhạc 4, Soạn thảo 2 đơn vị. Chọn lượng tử chia lượt.");
 var fig=fig100("scheduler"); el.insertBefore(fig,L.stage);
 var st=stats([["—","Việc ngắn xong lúc"],["—","Số lần chuyển"],["5,33","Chờ trung bình"]]); L.stage.appendChild(st.el);
 function render(){
  var jobs=[["Vẽ",6],["Nhạc",4],["Soạn",2]],seq=[],t=0,done={};
  while(jobs.some(function(j){return j[1]>0;})){jobs.forEach(function(j){if(j[1]>0){var run=Math.min(q,j[1]);seq.push([j[0],t,t+run]);t+=run;j[1]-=run;if(j[1]===0)done[j[0]]=t;}});}
  L.view.innerHTML=""; var g=h("div","gantt");
  ["Vẽ","Nhạc","Soạn"].forEach(function(name){var row=h("div","grow");row.appendChild(h("span","glabel",name));
   for(var i=0;i<12;i++){var on=seq.some(function(x){return x[0]===name&&i>=x[1]&&i<x[2];});row.appendChild(h("span","gcell"+(on?" on":""),on?"CPU":"·"));}
   g.appendChild(row);});
  L.view.appendChild(g);
  st.set(0,done["Soạn"]);st.set(1,seq.length-1);
  var cols={"Vẽ":"#7c3aed","Nhạc":"#2563eb","Soạn":"#16a34a"},rows={"Vẽ":92,"Nhạc":146,"Soạn":200},gantt="";
  ["Vẽ","Nhạc","Soạn"].forEach(function(name){
    gantt+=T100(132,rows[name]+27,name,"cv-label","end")+cell100(146,rows[name],528,40,"#e5e7eb","#94a3b8",2)+
    T100(146+done[name]*44,rows[name]-8,"xong "+done[name],"cv-small");});
  seq.forEach(function(x){gantt+='<rect x="'+(146+x[1]*44)+'" y="'+rows[x[0]]+'" width="'+((x[2]-x[1])*44)+'" height="40" fill="'+cols[x[0]]+'" stroke="#ffffff" stroke-width="2"/>'+
    ((x[2]-x[1])>=2?T100(146+(x[1]+x[2])/2*44,rows[x[0]]+27,"CPU","cv-small cv-white"):"");});
  for(var t=0;t<=12;t++)gantt+=T100(146+t*44,268,t,"cv-small");
  fig.innerHTML=svg100("Chia lượt CPU — lượng tử "+q+" đơn vị",gantt+
    T100(380,296,"Việc ngắn (Soạn) xong lúc "+done["Soạn"]+" · chuyển việc "+(seq.length-1)+" lần","cv-label"),
    "CPU nhảy qua lại giữa các việc: việc ngắn không phải chờ tới cuối");
  L.say("Lượng tử <b>"+q+"</b>: việc ngắn xong lúc <b>"+done["Soạn"]+"</b> thay vì 12 khi làm tuần tự; chuyển việc <b>"+(seq.length-1)+"</b> lần. Chia lượt cải thiện đáp ứng, không xóa mọi chờ đợi.","good");
 }
 L.ctl.appendChild(seg(["Lượng tử 1","Lượng tử 2","Lượng tử 3"],function(i){q=i+1;render();}));
 L.ctl.querySelectorAll("button")[1].click(); render();
};
/* 5.7 Tìm kiếm nhị phân */
M.binarysearch=function(el){
 var lo=1,hi=100,target=1+Math.floor(Math.random()*100),steps=0,sorted=true,last=null,history=[];
 var L=labShell(el,"<b>Đoán số bí mật trong 1–100</b> bằng cách luôn đoán giữa vùng còn khả thi. Số bí mật đổi ngẫu nhiên mỗi lượt chơi.");
 var fig=fig100("binarysearch"); el.insertBefore(fig,L.stage);
 var st=stats([["1–100","Vùng còn lại"],["0","Số lần đoán"],["7","Tối đa cần"]]); L.stage.appendChild(st.el);
 function render(){
  L.view.innerHTML=""; var barEl=h("div","pipe"); var left=(lo-1),width=(hi-lo+1);
  barEl.innerHTML="<i style='transform:translateX("+left+"%) scaleX("+(width/100)+")'></i>"; L.view.appendChild(barEl);
  L.view.appendChild(h("p",null,last===null?"Bấm <b>Đoán giữa</b> để bắt đầu.":"Vừa đoán <b>"+last+"</b>"+(last===target?" — đúng!":last<target?" — thấp hơn số bí mật, loại nửa trái.":" — cao hơn số bí mật, loại nửa phải.")));
  st.set(0,lo+"–"+hi);st.set(1,steps);
  function X(v){return 70+(v-1)/99*620;}
  var bars="";for(var i=0;i<20;i++){var bh=sorted?14+i*3.4:14+((i*37)%19)*3.4;
    bars+='<rect x="'+(78+i*30)+'" y="'+(238-bh)+'" width="20" height="'+bh+'" fill="'+(sorted?"#38bdf8":"#f59e0b")+'"/>';}
  var stepDots="";for(var k=0;k<7;k++)stepDots+='<circle cx="'+(186+k*24)+'" cy="78" r="9" fill="'+(k<steps?"#16a34a":"#e5e7eb")+'" stroke="#64748b" stroke-width="2"/>';
  fig.innerHTML=svg100(sorted?"Tìm kiếm nhị phân — mỗi lần đoán loại một nửa":"Dãy chưa sắp xếp — loại nửa không còn bảo đảm",
    T100(70,84,"Lần đoán:","cv-label","start")+stepDots+T100(690,84,steps+" / tối đa 7","cv-label","end")+
    cell100(70,128,620,44,"#e5e7eb","#64748b",3)+
    '<rect x="'+X(lo)+'" y="128" width="'+Math.max(6,X(hi)-X(lo))+'" height="44" fill="#16a34a"/>'+
    (last!==null?'<path d="M'+X(last)+' 112 l-11 -18 h22 z" fill="#dc2626"/>'+T100(X(last),86,last,"cv-label"):"")+
    T100(X(lo),196,lo,"cv-label")+T100(X(hi),196,hi,"cv-label")+
    T100(70,196,"1","cv-small")+T100(690,196,"100","cv-small")+bars+
    T100(380,262,last===target?"ĐÚNG! Tìm thấy "+target+" sau "+steps+" lần đoán":"Vùng còn khả thi: "+lo+"–"+hi+" ("+(hi-lo+1)+" số)","cv-label"),
    sorted?"Thanh xanh là vùng còn lại; cột tăng dần cho thấy dãy đã sắp xếp":"Cột lộn xộn: đoán giữa không loại được nửa nào một cách chắc chắn");
  L.say(last===target?"Tìm thấy số bí mật <b>"+target+"</b> sau <b>"+steps+"</b> lần đoán. Đường đoán của em: <b>"+history.join(" → ")+"</b>. Bấm <b>Lượt mới</b> để đổi số bí mật khác.":sorted?"Dãy đã sắp xếp nên mỗi lần đoán loại được khoảng một nửa khả năng. Cứ đoán giữa vùng còn lại, tối đa 7 lần là tìm thấy.":"Dãy chưa sắp xếp: loại nửa có thể loại luôn đáp án, thuật toán không còn bảo đảm.","good");
 }
 var b=h("button","btn primary","Đoán giữa"); b.addEventListener("click",function(){if(lo>hi||last===target)return;last=Math.floor((lo+hi)/2);steps++;history.push(last);if(last<target)lo=last+1;else if(last>target)hi=last-1;render();});
 var r=h("button","btn","Lượt mới (đổi số bí mật)"); r.addEventListener("click",function(){var old=target;do{target=1+Math.floor(Math.random()*100);}while(target===old);lo=1;hi=100;steps=0;last=null;history=[];render();});
 L.ctl.appendChild(b);L.ctl.appendChild(r);
 L.ctl.appendChild(seg(["Đã sắp xếp","Chưa sắp xếp"],function(i){sorted=i===0;render();}));
 render();
};
/* 6.7 Băng thông và độ trễ */
M.bandwidth=function(el){
 var mb=80,mbps=100,users=1,ping=40;
 var L=labShell(el,"<b>Kéo dung lượng, tốc độ, số người dùng</b>. Nhớ: 1 byte = 8 bit.");
 var fig=fig100("bandwidth"); el.insertBefore(fig,L.stage);
 var st=stats([["—","Thời gian lí tưởng"],["—","Mỗi người nhận"],["—","Độ trễ"]]); L.stage.appendChild(st.el);
 function render(){
  var each=mbps/users, sec=mb*8/each;
  L.view.innerHTML=""; var pipe=h("div","pipe"); pipe.innerHTML="<i style='transform:scaleX("+Math.min(1,mbps/200)+")'></i>"; L.view.appendChild(pipe);
  L.view.appendChild(h("p",null,"Ống truyền "+mbps+" Mbps chia cho "+users+" người · sóng ping "+ping+" ms đi riêng, không phải thời gian tải tệp."));
  st.set(0,sec.toFixed(1).replace(".",",")+" giây");st.set(1,each+" Mbps");st.set(2,ping+" ms");
  var ph=22+mbps/200*58,packets="";
  for(var i=0;i<7;i++)packets+='<circle cx="'+(216+i*44)+'" cy="150" r="11" fill="#f59e0b" stroke="#ffffff" stroke-width="2"/>';
  var lanes="",lh=150/users;
  for(var u=0;u<users;u++){var ly=82+u*lh;
    lanes+=cell100(548,ly,164,Math.max(14,lh-5),"#dbeafe","#2563eb",2)+
    (lh>=24?T100(630,ly+lh/2+6,"Người "+(u+1)+": "+each+" Mbps","cv-small cv-dark")
           :T100(630,ly+lh/2+5,each+" Mbps","cv-small cv-dark"));}
  var wave="M90 282";for(var wx=0;wx<=20;wx++)wave+=" L"+(90+wx*16)+" "+(282-Math.sin(wx/20*Math.PI*4)*12);
  fig.innerHTML=svg100("Băng thông và độ trễ — ống to khác sóng nhanh",
    cell100(52,104,116,92,"#fef3c7","#d97706",4)+T100(110,144,"TỆP","cv-label cv-dark")+
    T100(110,172,mb+" MB","cv-label cv-dark")+
    '<rect x="196" y="'+(150-ph/2)+'" width="324" height="'+ph+'" rx="'+(ph/2)+'" fill="#bae6fd" stroke="#0284c7" stroke-width="4"/>'+packets+
    T100(358,150-ph/2-14,"Ống "+mbps+" Mbps","cv-label")+lanes+
    '<path d="'+wave+'" fill="none" stroke="#7c3aed" stroke-width="5" stroke-linecap="round"/>'+
    T100(452,288,"Ping "+ping+" ms (độ trễ, đi riêng)","cv-label","start")+
    T100(380,246,"Tải lí tưởng: "+sec.toFixed(1).replace(".",",")+" giây","cv-label"),
    "Chia ống cho nhiều người thì mỗi người chậm lại; ping là chuyện khác");
  L.say("Tệp <b>"+mb+" MB</b> = "+(mb*8)+" Mb. Ở "+each+" Mbps mỗi người, thời gian lí tưởng là <b>"+sec.toFixed(1).replace(".",",")+" giây</b>; thực tế còn hao phí.","good");
 }
 var s1=slider("Dung lượng tệp",10,500,80,10,"MB"),s2=slider("Tốc độ đường truyền",10,200,100,10,"Mbps");
 s1.input.addEventListener("input",function(){mb=+s1.input.value;render();});
 s2.input.addEventListener("input",function(){mbps=+s2.input.value;render();});
 L.ctl.appendChild(s1.wrap);L.ctl.appendChild(s2.wrap);
 L.ctl.appendChild(seg(["1 người","2 người","4 người","8 người"],function(i){users=[1,2,4,8][i];render();}));
 L.ctl.appendChild(seg(["Ping 5 ms","Ping 40 ms","Ping 120 ms"],function(i){ping=[5,40,120][i];render();}));
 render();
};
/* 7.7 Xác thực hai bước */
M.twofactor=function(el){
 var on=true,share=false;
 var L=labShell(el,"<b>Tài khoản giả lập:</b> kẻ xấu đã biết mật khẩu. Bật xác thực hai bước và thử tình huống chia sẻ mã.");
 var fig=fig100("twofactor"); el.insertBefore(fig,L.stage);
 var st=stats([["Đã lộ","Mật khẩu"],["—","Mã 6 số"],["5/1.000.000","Đoán trúng tối đa"]]); L.stage.appendChild(st.el);
 function render(){
  var safe=on&&!share;
  L.view.innerHTML=""; var d=h("div","doors");
  d.innerHTML="<div class='door locked'>Cửa 1<br>Mật khẩu đã lộ</div><div class='door "+(safe?"locked":"open")+"'>Cửa 2<br>"+(on?(share?"Mã đã bị đọc cho kẻ xấu":"Mã trên thiết bị của em"):"Chưa bật")+"</div>";
  L.view.appendChild(d); st.set(1,on?"Đổi mỗi 30 giây":"Không có");
  var door2col=safe?"#16a34a":"#dc2626";
  fig.innerHTML=svg100("Xác thực hai bước — hai lớp cửa khóa",
    '<circle cx="104" cy="112" r="26" fill="#334155"/><path d="M64 208 C64 158 144 158 144 208 Z" fill="#334155"/>'+
    T100(104,238,"Kẻ xấu","cv-label")+T100(104,262,"đã biết mật khẩu","cv-small")+
    cell100(196,84,104,156,"#fee2e2","#dc2626",4)+
    '<path d="M300 84 L338 104 V220 L300 240 Z" fill="#fca5a5" stroke="#dc2626" stroke-width="4"/>'+
    T100(248,150,"CỬA 1","cv-label cv-dark")+T100(248,178,"đã mở","cv-small cv-dark")+
    cell100(392,84,104,156,safe?"#dcfce7":"#fee2e2",door2col,5)+
    '<circle cx="444" cy="150" r="24" fill="none" stroke="'+door2col+'" stroke-width="7"/>'+
    '<rect x="436" y="150" width="16" height="30" rx="6" fill="'+door2col+'"/>'+
    T100(444,216,"CỬA 2","cv-label cv-dark")+
    (safe?"":'<path d="M496 84 L534 104 V220 L496 240 Z" fill="#fca5a5" stroke="#dc2626" stroke-width="4"/>')+
    cell100(584,96,124,124,safe?"#e0f2fe":"#fee2e2",safe?"#0284c7":"#dc2626",4)+
    T100(646,146,"TÀI KHOẢN","cv-label cv-dark")+T100(646,176,safe?"an toàn":"BỊ VÀO!","cv-label cv-dark")+
    (on?cell100(392,246,104,44,"#111827","#334155",3)+T100(444,268,"● ● ● ● ● ●","cv-small cv-white")+
        T100(444,306,share?"mã đã bị đọc ra":"mã đổi mỗi 30 giây","cv-small"):"")+
    badge100(548,252,196,safe?"BỊ CHẶN Ở CỬA 2":"VÀO ĐƯỢC!",safe?"#16a34a":"#dc2626"),
    "Mật khẩu lộ vẫn chưa đủ: mã trên thiết bị của em là lớp khóa thứ hai");
  L.say(safe?"<b>Kẻ xấu bị chặn ở cửa hai.</b> Mã đổi mỗi 30 giây, tối đa 5 lần thử; không đọc mã cho ai.":share?"<b>Đọc mã là trao lớp khóa thứ hai.</b> Dù có xác thực hai bước, tài khoản vẫn mất.":"Chỉ mật khẩu đã lộ thì kẻ xấu vào được. Hãy bật lớp khóa thứ hai.",safe?"good":"warn");
 }
 L.ctl.appendChild(seg(["Bật hai bước","Tắt hai bước"],function(i){on=i===0;render();}));
 L.ctl.appendChild(seg(["Không chia sẻ mã","Đọc mã cho người lạ"],function(i){share=i===1;render();}));
 render();
};
/* 8.7 AI dự đoán từ tiếp theo */
M.nexttoken=function(el){
 var words=[["ngủ",40],["ăn",25],["chạy",20],["kêu",14],["bay",1]],sentence="Con mèo đang",mode=0;
 var L=labShell(el,"<b>AI chọn từ tiếp theo theo xác suất</b> trong kho ngữ cảnh thu nhỏ 100 lượt. Các % xác suất là <b>mô phỏng minh họa tự đặt</b>, khác số liệu thật của mô hình ngôn ngữ lớn.");
 var fig=fig100("nexttoken"),lastPicked=""; el.insertBefore(fig,L.stage);
 var st=stats([["—","Câu đang tạo"],["—","Từ vừa chọn"]]); L.stage.appendChild(st.el);
 function render(picked){
  L.view.innerHTML=""; var box=h("div","probbars");
  words.forEach(function(w){box.innerHTML+="<div class='probbar'><b>"+w[0]+"</b><span class='track'><i style='width:"+w[1]+"%'></i></span><span>"+w[1]+"%</span></div>";});
  L.view.appendChild(box); st.set(0,sentence); st.set(1,picked||"—"); lastPicked=picked||lastPicked;
  var rows="";
  words.forEach(function(w,i){var y=122+i*34,on=picked===w[0];
    rows+=T100(150,y+24,w[0],"cv-label","end")+track100(168,y,400,w[1]/100,on?"#16a34a":"#2563eb")+
    T100(592,y+24,w[1]+"%","cv-label","start")+
    (on?cell100(160,y-5,520,38,"none","#16a34a",4):"");});
  fig.innerHTML=svg100("AI dự đoán từ tiếp theo theo xác suất",
    cell100(120,66,520,44,"#e0f2fe","#0284c7",3)+
    T100(380,95,esc100(sentence)+(picked?"":" …?"),"cv-label cv-dark")+rows+
    T100(380,306,mode===0?"Chế độ: luôn chọn từ xác suất cao nhất":"Chế độ: lấy mẫu ngẫu nhiên theo trọng số","cv-label"),
    "% là mô phỏng minh họa tự đặt, không phải số liệu của mô hình thật");
  L.say("Luôn chọn cao nhất thì dễ đoán; lấy mẫu theo trọng số thì câu đa dạng hơn nhưng đôi khi lạ hoặc sai. AI thật dùng token và ngữ cảnh dài hơn nhiều.","good");
 }
 var b=h("button","btn primary","Chọn từ tiếp theo"); b.addEventListener("click",function(){
  var pick=words[0][0];
  if(mode===1){var r=Math.random()*100,acc=0;for(var i=0;i<words.length;i++){acc+=words[i][1];if(r<acc){pick=words[i][0];break;}}}
  sentence+=" "+pick; render(pick);
 });
 var r=h("button","btn","Từ đầu"); r.addEventListener("click",function(){sentence="Con mèo đang";lastPicked="";render();});
 L.ctl.appendChild(seg(["Luôn chọn cao nhất","Lấy mẫu ngẫu nhiên"],function(i){mode=i;render(lastPicked||undefined);}));
 L.ctl.appendChild(b);L.ctl.appendChild(r); render();
};
/* 9.7 Hành trình một cú nhấp chuột */
M.clicktrace=function(el){
 var dnsCache=false,fastLoad=false,hz120=false;
 var L=labShell(el,"<b>Bộ số đo của mô hình</b>: tìm nút thắt và chọn cải tiến đưa tổng dưới 100 ms.");
 var fig=fig100("clicktrace"); el.insertBefore(fig,L.stage);
 var st=stats([["—","Tổng thời gian"],["Mạng 40 ms","Nút thắt"],["100 ms","Ngân sách"]]); L.stage.appendChild(st.el);
 function render(){
  var parts=[["Chuột",8],["HĐH",2],["CPU",5],["DNS",dnsCache?0:30],["Mạng",40],["Máy chủ",20],["Tải",fastLoad?5:25],["Vẽ khung",hz120?8.3:16.7]];
  var total=parts.reduce(function(a,p){return a+p[1];},0);
  L.view.innerHTML=""; var g=h("div","gantt");
  parts.forEach(function(p){var row=h("div","grow");row.appendChild(h("span","glabel",p[0]));
   var cell=h("span","gcell"+(p[1]>=30?" on":""),p[1].toString().replace(".",",")+" ms");cell.style.flex=Math.max(.25,p[1]/10);row.appendChild(cell);g.appendChild(row);});
  L.view.appendChild(g); st.set(0,total.toFixed(1).replace(".",",")+" ms");
  var cols=["#64748b","#94a3b8","#7c3aed","#f59e0b","#dc2626","#2563eb","#0ea5e9","#16a34a"];
  var sx=70,segs="",legend="",maxP=Math.max.apply(null,parts.map(function(p){return p[1];}));
  parts.forEach(function(p,i){var w=p[1]*4;
    segs+='<rect x="'+sx.toFixed(0)+'" y="104" width="'+Math.max(3,w).toFixed(0)+'" height="48" fill="'+cols[i]+'"'+
      (p[1]===maxP?' stroke="#991b1b" stroke-width="4"':' stroke="#ffffff" stroke-width="2"')+'/>';
    legend+='<rect x="'+(70+(i%4)*168)+'" y="'+(196+Math.floor(i/4)*40)+'" width="20" height="16" fill="'+cols[i]+'"/>'+
      T100(98+(i%4)*168,210+Math.floor(i/4)*40,p[0]+" "+p[1].toString().replace(".",",")+" ms","cv-small","start");
    sx+=w;});
  fig.innerHTML=svg100("Hành trình một cú nhấp chuột — tổng "+total.toFixed(1).replace(".",",")+" ms",
    cell100(70,104,600,48,"#e5e7eb","#64748b",3)+segs+
    '<path d="M470 92 V164" stroke="#dc2626" stroke-width="5" stroke-dasharray="8 6"/>'+
    T100(470,84,"ngân sách 100 ms","cv-label")+
    T100(70,182,total<100?"Đạt ngân sách dưới 100 ms":"Đoạn đỏ viền đậm là nút thắt lớn nhất","cv-label","start")+legend+
    badge100(250,268,260,total<100?"ĐẠT < 100 ms":"CHƯA ĐẠT — cải tiến nút thắt",total<100?"#16a34a":"#d97706"),
    "Bật đệm DNS / tải nhanh / 120 Hz: từng đoạn co lại, tổng giảm theo");
  L.say(total<100?"<b>Đạt ngân sách dưới 100 ms.</b> Cải tiến đúng nút thắt hiệu quả hơn nâng mọi thứ.":"Tổng <b>"+total.toFixed(1).replace(".",",")+" ms</b>. Mạng 40 ms là đoạn lớn nhất; đệm DNS và tải nhanh đưa tổng xuống 96,7 ms.",total<100?"good":"warn");
 }
 L.ctl.appendChild(seg(["DNS chưa đệm","DNS đã đệm"],function(i){dnsCache=i===1;render();}));
 L.ctl.appendChild(seg(["Tải thường","Tải nhanh"],function(i){fastLoad=i===1;render();}));
 L.ctl.appendChild(seg(["Màn hình 60 Hz","Màn hình 120 Hz"],function(i){hz120=i===1;render();}));
 render();
};
/* 10.6 Nghề nghiệp công nghệ */
M.careers=function(el){
 var interests=["Logic","Vẽ/thiết kế","Kể chuyện","Giúp người","Máy móc","Dữ liệu"],picked=[0,5,3];
 var jobs=[["Lập trình viên",[2,0,1,0,0,1],"5.7 · 5.4"],["Thiết kế giao diện",[0,2,1,1,0,0],"5.3 · 2.3"],["Kiểm thử phần mềm",[2,0,0,1,0,1],"5.4 · 4.5"],["Quản trị mạng",[1,0,0,1,2,0],"6.1 · 9.2"],["Phân tích dữ liệu",[2,0,1,0,0,2],"2.1 · 8.1"],["An toàn thông tin",[2,0,0,1,0,1],"7.1 · 7.7"],["Kĩ sư phần cứng",[1,0,0,0,2,0],"3.6 · 1.7"],["Giáo viên Tin học",[1,1,1,2,0,0],"10.4 · 8.6"]];
 var L=labShell(el,"<b>Chọn 3 sở thích</b> (mặc định Logic, Dữ liệu, Giúp người). Điểm chỉ để khám phá, không định nghề.");
 var fig=fig100("careers"); el.insertBefore(fig,L.stage);
 var st=stats([["—","Gợi ý đầu"],["6","Điểm tối đa"]]); L.stage.appendChild(st.el);
 function render(){
  var scored=jobs.map(function(j){return [j[0],picked.reduce(function(a,i){return a+j[1][i];},0),j[2]];}).sort(function(a,b){return b[1]-a[1];});
  L.view.innerHTML=""; var grid=h("div","careers");
  scored.forEach(function(j){grid.appendChild(h("div","career","<b>"+j[0]+"</b><br>"+j[1]+"/6 điểm<br><small>Học tiếp: nút "+j[2]+"</small>"));});
  L.view.appendChild(grid); st.set(0,scored[0][0]+" "+scored[0][1]+"/6");
  var chips="";
  interests.forEach(function(nm,i){var x=40+(i%2)*110,y=92+Math.floor(i/2)*52,on=picked.indexOf(i)>=0;
    chips+=cell100(x,y,106,42,on?"#bbf7d0":"#e5e7eb",on?"#16a34a":"#94a3b8",on?4:3)+
    T100(x+53,y+27,nm,"cv-small cv-dark");});
  var bars="";
  scored.slice(0,5).forEach(function(j,i){var y=82+i*40;
    bars+=T100(268,y+24,j[0],"cv-small","start")+track100(268,y+28,330,14,j[1]/6,i===0?"#16a34a":"#2563eb")+
    T100(616,y+42,j[1]+"/6","cv-label","start")+
    (i===0?T100(652,y+20,"gợi ý đầu","cv-small","start"):"");});
  fig.innerHTML=svg100("Nghề nghiệp công nghệ — sở thích gợi ý hướng học",
    T100(152,76,"3 sở thích của em","cv-label")+chips+
    T100(268,76,"Nghề khớp nhất (điểm khám phá)","cv-label","start")+bars+
    T100(380,306,"Học tiếp cho gợi ý đầu: nút "+scored[0][2],"cv-label"),
    "Đổi sở thích: thứ hạng nghề thay đổi — điểm chỉ để khám phá");
  L.say("Đổi một sở thích và xem thứ hạng thay đổi. Nghề thật cần học, thử việc thật và phối hợp nhiều người.","good");
 }
 interests.forEach(function(name,i){var b=h("button","btn"+(picked.indexOf(i)>=0?" primary":""),name);
  b.addEventListener("click",function(){var at=picked.indexOf(i);if(at>=0)picked.splice(at,1);else{picked.push(i);if(picked.length>3)picked.shift();}
   L.ctl.querySelectorAll("button").forEach(function(x,j){x.className="btn"+(picked.indexOf(j)>=0?" primary":"");});render();});
  L.ctl.appendChild(b);});
 render();
};



/* ---------- COSPUTER mở rộng 100 nút: 31 mô hình sâu mới ----------
   Mỗi mô hình: điều khiển thật + hình SVG riêng đổi theo trạng thái +
   số liệu tính trực tiếp + nút Bước tiếp theo / Làm lại từ đầu cho máy chiếu. */
function fig100(key){var f=h("figure","cos-visual");f.dataset.visual=key;return f;}
function T100(x,y,s,cls,anchor){return '<text x="'+x+'" y="'+y+'" text-anchor="'+(anchor||"middle")+'" class="'+(cls||"cv-label")+'">'+s+'</text>';}
function svg100(title,body,caption){
  return '<svg viewBox="0 0 760 340" role="img" aria-label="'+title+'">'+
  '<rect class="cv-bg" x="8" y="8" width="744" height="324" rx="24"/>'+
  T100(380,44,title,"cv-title")+body+
  (caption?T100(380,322,caption,"cv-caption"):"")+'</svg>';
}
function btn100(label,cls,fn){var b=h("button","btn "+(cls||""),label);b.type="button";b.addEventListener("click",fn);return b;}
function row100(){var r=h("div","btnrow c100-row");for(var i=0;i<arguments.length;i++)r.appendChild(arguments[i]);return r;}
function done100(ctx){if(ctx&&ctx.onDone&&!ctx._d100){ctx._d100=true;ctx.onDone();}}
function lamp100(x,y,power,label,off){
  var r=off?0:Math.min(46,10+power*14), col=off?"#94a3b8":(power>2?"#f59e0b":power>0.9?"#fbbf24":"#fde68a");
  return (r?'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#f59e0b" opacity="'+(0.12+Math.min(0.35,power*0.12))+'"/>':"")+
  '<circle cx="'+x+'" cy="'+y+'" r="26" fill="'+col+'" stroke="#b45309" stroke-width="3"/>'+
  '<path d="M'+(x-12)+' '+(y+12)+' L'+x+' '+(y-14)+' L'+(x+12)+' '+(y+12)+'" fill="none" stroke="#92400e" stroke-width="3"/>'+
  (off?'<path d="M'+(x-20)+' '+(y-20)+' L'+(x+20)+' '+(y+20)+' M'+(x+20)+' '+(y-20)+' L'+(x-20)+' '+(y+20)+'" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/>':"")+
  T100(x,y+52,label,"cv-small");
}
function box100(x,y,w,hh,label,cls,sub){
  return '<g class="c100-box '+(cls||"")+'"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+hh+'" rx="16"/>'+
  T100(x+w/2,y+hh/2+(sub?-2:6),label,"cv-label")+(sub?T100(x+w/2,y+hh/2+22,sub,"cv-small"):"")+'</g>';
}
function wire100(d,on){return '<path class="c100-wire'+(on?" on":"")+'" d="'+d+'"/>';}

/* 1.8 Điện trở và định luật Ôm */
M.ohm=function(el,ctx){
  var fig=fig100("ohm"),vS=slider("Điện áp nguồn",1,9,5,1,"V"),rS=slider("Điện trở",50,1000,250,50,"Ω");
  var st=stats([["–","Dòng điện I = V/R"],["–","Công suất trên điện trở"],["–","Trạng thái LED"]]);
  var note=notice("",""),preset=0,presets=[[5,250],[5,100],[5,500],[9,250],[3,500]];
  function render(){
    var V=+vS.input.value,R=+rS.input.value,I=V/R,mA=I*1000,P=V*I;
    var state=mA>20?"bad":mA>=5?"good":"warn";
    var dots="",n=Math.max(1,Math.min(14,Math.round(mA/4)));
    for(var i=0;i<n;i++){var x=150+i*(430/Math.max(1,n-1||1));dots+='<circle cx="'+x+'" cy="120" r="6" class="cv-electron on"/>';}
    var zig="M300 120";for(var k=0;k<6;k++)zig+=" l18 "+(k%2?26:-26);zig+=" l18 0";
    fig.innerHTML=svg100("Điện trở và định luật Ôm",
      box100(60,86,110,68,"Nguồn","",V+" V")+
      wire100("M170 120 H300",true)+'<path d="'+zig+'" fill="none" stroke="#b45309" stroke-width="6" stroke-linejoin="round"/>'+
      T100(375,84,"Điện trở "+R+" Ω","cv-label")+dots+
      wire100("M426 120 H560",true)+lamp100(600,120,Math.min(3,mA/8),"LED",false)+
      wire100("M640 120 V262 H115 V154",true)+
      T100(380,205,"I = V / R = "+V+" / "+R+" = "+mA.toFixed(1).replace(".",",")+" mA","cv-label")+
      T100(380,232,state==="bad"?"Quá dòng minh họa 20 mA: LED nhỏ thông dụng có thể hỏng":state==="good"?"Dòng vừa phải: LED sáng an toàn":"Dòng nhỏ: LED sáng yếu",
        state==="bad"?"cv-label c100-bad":"cv-label"),
      "Bước: đổi V hoặc R rồi đọc dòng điện — điện trở lớn hơn thì dòng nhỏ hơn");
    st.set(0,mA.toFixed(1).replace(".",",")+" mA");st.set(1,(P*1000).toFixed(0)+" mW");
    st.set(2,state==="bad"?"Quá dòng":state==="good"?"An toàn":"Sáng yếu");
    note.className="notice "+(state==="bad"?"bad":state==="good"?"good":"warn");
    note.innerHTML="<b>Công thức:</b> I = V/R, P = V·I. Ngưỡng 20 mA ở đây là mức minh họa cho LED nhỏ thông dụng, không phải mọi LED đều giống nhau.";
  }
  vS.input.addEventListener("input",render);rS.input.addEventListener("input",render);
  el.appendChild(fig);el.appendChild(vS.wrap);el.appendChild(rS.wrap);el.appendChild(st.el);
  el.appendChild(row100(
    btn100("Bước tiếp theo: thử mức khác","primary",function(){preset=(preset+1)%presets.length;
      vS.input.value=presets[preset][0];rS.input.value=presets[preset][1];
      vS.out.textContent=presets[preset][0]+" V";rS.out.textContent=presets[preset][1]+" Ω";render();done100(ctx);}),
    btn100("Làm lại từ đầu","",function(){preset=0;vS.input.value=5;rS.input.value=250;vS.out.textContent="5 V";rS.out.textContent="250 Ω";render();})));
  el.appendChild(note);render();
};

/* 1.9 Mạch nối tiếp và song song */
M.seriesparallel=function(el,ctx){
  var fig=fig100("seriesparallel"),mode="series",removed=false;
  var st=stats([["–","Điện áp mỗi đèn"],["–","Công suất mỗi đèn"],["–","Dòng tổng từ nguồn"]]);
  var note=notice("","");
  function render(){
    var V=6,R=12,body="",vLamp,pLamp,iTotal;
    if(mode==="series"){
      vLamp=removed?0:V/2;pLamp=vLamp*vLamp/R;iTotal=removed?0:V/(2*R);
      body=box100(50,140,100,64,"Nguồn","","6 V")+
        wire100("M150 172 H240 V110 H300",!removed)+lamp100(345,110,pLamp,"Đèn 1",false)+
        wire100("M371 110 H470",!removed)+lamp100(515,110,pLamp,"Đèn 2",removed)+
        wire100("M541 110 H640 V240 H100 V204",!removed)+
        T100(430,205,removed?"Tháo một đèn: mạch hở, đèn còn lại cũng tắt":"Nối tiếp: 6 V chia đôi, mỗi đèn 3 V","cv-label");
    }else{
      vLamp=V;pLamp=V*V/R;iTotal=(removed?1:2)*V/R;
      body=box100(50,140,100,64,"Nguồn","","6 V")+
        wire100("M150 172 H240 V100 H300",true)+lamp100(345,100,pLamp,"Đèn 1",false)+
        wire100("M371 100 H640 V240 H100 V204",true)+
        wire100("M240 172 V215 H300",!removed)+lamp100(345,215,removed?0:pLamp,"Đèn 2",removed)+
        wire100("M371 215 H640",!removed)+
        T100(520,160,removed?"Tháo đèn 2: đèn 1 vẫn sáng đủ 6 V":"Song song: mỗi đèn nhận trọn 6 V","cv-label");
    }
    fig.innerHTML=svg100(mode==="series"?"Mạch nối tiếp":"Mạch song song",body,
      "Bước: đổi cách mắc, rồi tháo một đèn để kiểm tra dự đoán");
    st.set(0,(mode==="series"&&removed?0:vLamp)+" V");
    st.set(1,(mode==="series"&&removed?0:pLamp).toFixed(2).replace(".",",")+" W");
    st.set(2,iTotal.toFixed(2).replace(".",",")+" A");
    note.className="notice good";
    note.innerHTML="<b>Mô hình:</b> hai đèn giống nhau, mỗi đèn coi như điện trở 12 Ω. Độ sáng minh họa theo công suất P = V²/R của từng đèn.";
  }
  var segEl=seg(["Nối tiếp","Song song"],function(i){mode=i?"parallel":"series";render();done100(ctx);});
  el.appendChild(fig);el.appendChild(segEl);el.appendChild(st.el);
  el.appendChild(row100(
    btn100("Bước tiếp theo: tháo / lắp lại đèn 2","primary",function(){removed=!removed;render();done100(ctx);}),
    btn100("Làm lại từ đầu","",function(){removed=false;mode="series";segEl.querySelectorAll("button").forEach(function(b,i){b.className=i?"":"on";});render();})));
  el.appendChild(note);render();
};

/* 1.10 Công suất và điện năng */
M.energy=function(el,ctx){
  var devices=[["Máy tính để bàn",150],["Quạt điện",60],["Điều hòa",1200],["Đèn LED",10],["Tủ lạnh (trung bình)",100]];
  var idx=0,hours=slider("Giờ dùng mỗi ngày",1,24,5,1,"giờ"),price=slider("Giá điện tự đặt",1000,4000,2000,100,"đ/kWh");
  var fig=fig100("energy"),st=stats([["–","Điện năng 1 ngày"],["–","Điện năng 30 ngày"],["–","Tiền điện 30 ngày"]]);
  var note=notice("","");
  function render(){
    var P=devices[idx][1],t=+hours.input.value,pr=+price.input.value;
    var day=P*t/1000,month=day*30,cost=month*pr;
    var bw=Math.min(430,month*1.4);
    fig.innerHTML=svg100("Công suất và điện năng",
      box100(70,92,220,86,devices[idx][0],"active",P+" W")+
      '<rect x="360" y="92" width="300" height="86" rx="18" class="c100-meter"/>'+
      T100(510,128,"Đồng hồ điện","cv-label")+T100(510,160,month.toFixed(1).replace(".",",")+" kWh / 30 ngày","cv-big c100-big2")+
      '<rect x="120" y="225" width="520" height="30" rx="15" class="c100-track"/>'+
      '<rect x="120" y="225" width="'+bw+'" height="30" rx="15" class="c100-fill"/>'+
      T100(380,282,"kWh = P(W) × t(giờ) / 1000 = "+P+" × "+t+" × 30 / 1000","cv-label"),
      "Bước: đổi thiết bị, giờ dùng và giá điện — tiền điện đổi theo cả ba");
    st.set(0,day.toFixed(2).replace(".",",")+" kWh");st.set(1,month.toFixed(1).replace(".",",")+" kWh");
    st.set(2,fmt(Math.round(cost))+" đ");
    note.className="notice";
    note.innerHTML="<b>Lưu ý:</b> công suất thiết bị là mức điển hình minh họa; giá điện do em tự đặt để tính, không phải biểu giá chính thức.";
  }
  hours.input.addEventListener("input",render);price.input.addEventListener("input",render);
  el.appendChild(fig);
  el.appendChild(seg(devices.map(function(d){return d[0];}),function(i){idx=i;render();done100(ctx);}));
  el.appendChild(hours.wrap);el.appendChild(price.wrap);el.appendChild(st.el);
  el.appendChild(row100(btn100("Bước tiếp theo: thiết bị khác","primary",function(){
      idx=(idx+1)%devices.length;
      el.querySelectorAll(".seg button").forEach(function(b,i){b.className=i===idx?"on":"";});render();done100(ctx);}),
    btn100("Làm lại từ đầu","",function(){idx=0;hours.input.value=5;price.input.value=2000;
      hours.out.textContent="5 giờ";price.out.textContent="2000 đ/kWh";
      el.querySelectorAll(".seg button").forEach(function(b,i){b.className=i?"":"on";});render();})));
  el.appendChild(note);render();
};

/* 2.8 Cộng số nhị phân và tràn số */
M.binaryadd=function(el,ctx){
  var A=[0,1,0,1],B=[0,0,1,1],fig=fig100("binaryadd");
  var st=stats([["–","Số A"],["–","Số B"],["–","Kết quả"]]),note=notice("","");
  function val(b){return b.reduce(function(s,x){return s*2+x;},0);}
  function render(){
    var carry=[0,0,0,0,0],res=[0,0,0,0];
    for(var i=3;i>=0;i--){var s=A[i]+B[i]+carry[i+1];res[i]=s%2;carry[i]=s>=2?1:0;}
    var overflow=carry[0]===1,body="";
    function bitRow(y,bits,label,color){
      var s=T100(150,y+8,label,"cv-label","end");
      bits.forEach(function(b,i){var x=210+i*92;
        s+='<rect x="'+x+'" y="'+(y-30)+'" width="72" height="60" rx="14" fill="'+(b?color:"var(--surface2)")+'" stroke="'+color+'" stroke-width="3"/>'+
        '<text x="'+(x+36)+'" y="'+(y+10)+'" text-anchor="middle" class="cv-big c100-big2" fill="'+(b?"#fff":"var(--text)")+'">'+b+'</text>'+
        T100(x+36,y+52,String(Math.pow(2,3-i)),"cv-small");});
      return s;
    }
    body+=bitRow(105,A,"A =","#2563eb")+bitRow(185,B,"B =","#059669");
    body+='<path d="M190 228 H610" stroke="var(--border)" stroke-width="4"/>';
    body+=bitRow(268,res,"A+B =","#d97706");
    for(var j=0;j<4;j++)if(carry[j])body+=T100(246+j*92,72,"nhớ 1","cv-small c100-bad");
    if(overflow)body+=box100(560,60,150,54,"TRÀN SỐ!","bad","cần 5 bit");
    fig.innerHTML=svg100("Cộng số nhị phân 4 bit",body,
      "Bước: bấm các nút bit bên dưới để đổi A và B, xem bit nhớ chạy sang trái");
    st.set(0,val(A)+" ("+A.join("")+")");st.set(1,val(B)+" ("+B.join("")+")");
    st.set(2,(val(A)+val(B))+(overflow?" — tràn 4 bit":" ("+res.join("")+")"));
    note.className="notice "+(overflow?"bad":"good");
    note.innerHTML=overflow?"<b>Tràn số:</b> tổng vượt 15, ô 4 bit không chứa nổi. Máy thật phải dùng ô nhớ dài hơn hoặc báo lỗi.":
      "<b>Cách cộng:</b> từng cột 1+1 = 0 nhớ 1 sang cột trái, giống cộng thập phân có nhớ.";
  }
  var controls=h("div","c100-bitrow");
  function bitBtns(bits,label){
    var wrap=h("div","c100-bitgroup");wrap.appendChild(h("b",null,label));
    bits.forEach(function(b,i){var btn=btn100(String(b),"c100-bit",function(){bits[i]=bits[i]?0:1;btn.textContent=bits[i];render();done100(ctx);});
      wrap.appendChild(btn);});
    return wrap;
  }
  controls.appendChild(bitBtns(A,"A:"));controls.appendChild(bitBtns(B,"B:"));
  el.appendChild(fig);el.appendChild(controls);el.appendChild(st.el);
  el.appendChild(row100(btn100("Bước tiếp theo: thử 15 + 1","primary",function(){
      A=[1,1,1,1];B=[0,0,0,1];
      controls.innerHTML="";controls.appendChild(bitBtns(A,"A:"));controls.appendChild(bitBtns(B,"B:"));render();done100(ctx);}),
    btn100("Làm lại từ đầu","",function(){A=[0,1,0,1];B=[0,0,1,1];
      controls.innerHTML="";controls.appendChild(bitBtns(A,"A:"));controls.appendChild(bitBtns(B,"B:"));render();})));
  el.appendChild(note);render();
};

/* 2.9 Ngăn xếp và hàng đợi */
M.stackqueue=function(el,ctx){
  var stack=["A","B"],queue=["A","B"],next=2,letters="ABCDEFGH",fig=fig100("stackqueue");
  var st=stats([["–","Ngăn xếp (LIFO)"],["–","Hàng đợi (FIFO)"],["–","Sức chứa mỗi cấu trúc"]]);
  var note=notice("",""),msg="Thêm phần tử rồi lấy ra ở cả hai bên để so thứ tự.";
  function render(){
    var body=T100(210,86,"NGĂN XẾP — vào sau ra trước","cv-label")+T100(560,86,"HÀNG ĐỢI — vào trước ra trước","cv-label");
    for(var i=0;i<6;i++){
      var y=252-i*30;
      body+='<rect x="140" y="'+y+'" width="140" height="27" rx="8" class="c100-slot'+(stack[i]?" full":"")+'"/>';
      if(stack[i])body+=T100(210,y+20,stack[i],"cv-label");
    }
    body+=T100(210,292,"đáy","cv-small")+T100(210,104,"↑ lấy ở đỉnh","cv-small");
    for(var j=0;j<6;j++){
      var x=430+j*48;
      body+='<rect x="'+x+'" y="150" width="44" height="56" rx="10" class="c100-slot'+(queue[j]?" full":"")+'"/>';
      if(queue[j])body+=T100(x+22,186,queue[j],"cv-label");
    }
    body+=T100(452,232,"đầu hàng ↑ lấy ra","cv-small")+T100(680,232,"thêm vào cuối ↑","cv-small");
    fig.innerHTML=svg100("Ngăn xếp và hàng đợi",body,"Bước: thêm một phần tử vào cả hai, rồi lấy ra và so sánh");
    st.set(0,stack.join(" · ")||"rỗng");st.set(1,queue.join(" · ")||"rỗng");st.set(2,"6 phần tử");
    note.className="notice";note.innerHTML="<b>Quan sát:</b> "+msg;
  }
  el.appendChild(fig);el.appendChild(st.el);
  el.appendChild(row100(
    btn100("Bước tiếp theo: thêm phần tử","primary",function(){
      if(next>=letters.length||stack.length>=6&&queue.length>=6){msg="Đã đầy sức chứa 6 — cấu trúc thật cũng có giới hạn bộ nhớ.";render();return;}
      var L=letters[next++];
      if(stack.length<6)stack.push(L);if(queue.length<6)queue.push(L);
      msg="Đã thêm "+L+" vào đỉnh ngăn xếp và cuối hàng đợi.";render();done100(ctx);}),
    btn100("Lấy ra từ cả hai","",function(){
      var s=stack.pop(),q=queue.shift();
      msg="Ngăn xếp cho ra "+(s||"—")+" (vào sau ra trước), hàng đợi cho ra "+(q||"—")+" (vào trước ra trước).";
      render();done100(ctx);}),
    btn100("Làm lại từ đầu","",function(){stack=["A","B"];queue=["A","B"];next=2;msg="Thêm phần tử rồi lấy ra ở cả hai bên để so thứ tự.";render();})));
  el.appendChild(note);render();
};

/* 2.10 Bảng dữ liệu và truy vấn */
M.database=function(el,ctx){
  var rows=[["An",3,"Robot"],["Bình",4,"Cờ vua"],["Chi",5,"Robot"],["Dũng",5,"Bóng đá"],
    ["Hà",4,"Robot"],["Khoa",5,"Cờ vua"],["Lan",3,"Mĩ thuật"],["Minh",5,"Robot"],
    ["Ngọc",4,"Bóng đá"],["Phúc",5,"Mĩ thuật"],["Quân",3,"Robot"],["Trang",4,"Cờ vua"]];
  var grade=0,club="Tất cả",fig=fig100("database");
  var st=stats([["12","Bản ghi trong bảng"],["–","Khớp điều kiện"],["–","Điều kiện đang lọc"]]);
  var note=notice("",""),tableWrap=h("div","c100-tablewrap");
  function filtered(){return rows.filter(function(r){return(!grade||r[1]===grade)&&(club==="Tất cả"||r[2]===club);});}
  function render(){
    var f=filtered(),body="";
    rows.forEach(function(r,i){
      var x=110+(i%6)*96,y=105+Math.floor(i/6)*72,hit=f.indexOf(r)>=0;
      body+='<rect x="'+x+'" y="'+y+'" width="84" height="56" rx="12" class="c100-slot'+(hit?" full":"")+'" opacity="'+(hit?1:0.35)+'"/>'+
        T100(x+42,y+24,r[0],"cv-small")+T100(x+42,y+44,"Lớp "+r[1],"cv-small");
    });
    body+=T100(380,272,"Hàng sáng = bản ghi khớp điều kiện lọc","cv-label");
    fig.innerHTML=svg100("Bảng dữ liệu và truy vấn",body,
      "Bước: chọn lớp và câu lạc bộ, đếm số hàng còn sáng");
    var html="<table class='c100-table'><tr><th>Tên (hư cấu)</th><th>Lớp</th><th>Câu lạc bộ</th></tr>";
    f.forEach(function(r){html+="<tr><td>"+r[0]+"</td><td>"+r[1]+"</td><td>"+r[2]+"</td></tr>";});
    tableWrap.innerHTML=html+"</table>";
    st.set(1,f.length+" bản ghi");
    st.set(2,(grade?"Lớp = "+grade:"Mọi lớp")+" VÀ "+(club==="Tất cả"?"mọi câu lạc bộ":"CLB = "+club));
    note.className="notice good";
    note.innerHTML="<b>Truy vấn:</b> máy duyệt từng hàng, giữ lại hàng thỏa mọi điều kiện VÀ. Dữ liệu học sinh ở đây là hư cấu để luyện tập.";
  }
  el.appendChild(fig);
  el.appendChild(seg(["Mọi lớp","Lớp 3","Lớp 4","Lớp 5"],function(i){grade=i?i+2:0;render();done100(ctx);}));
  el.appendChild(seg(["Tất cả","Robot","Cờ vua","Bóng đá","Mĩ thuật"],function(i){club=["Tất cả","Robot","Cờ vua","Bóng đá","Mĩ thuật"][i];render();done100(ctx);}));
  el.appendChild(tableWrap);el.appendChild(st.el);
  el.appendChild(row100(btn100("Bước tiếp theo: Lớp 5 + Robot","primary",function(){
      grade=5;club="Robot";
      var segs=el.querySelectorAll(".seg");
      segs[0].querySelectorAll("button").forEach(function(b,i){b.className=i===3?"on":"";});
      segs[1].querySelectorAll("button").forEach(function(b,i){b.className=i===1?"on":"";});
      render();done100(ctx);}),
    btn100("Làm lại từ đầu","",function(){grade=0;club="Tất cả";
      el.querySelectorAll(".seg").forEach(function(s){s.querySelectorAll("button").forEach(function(b,i){b.className=i?"":"on";});});
      render();})));
  el.appendChild(note);render();
};

/* 3.8 Bộ nhớ đệm cache */
M.cache=function(el,ctx){
  var seq=["A","B","A","C","A","B","D","A","B","C"],size=2,step=0,cache=[],hits=0,misses=0,last="";
  var fig=fig100("cache"),st=stats([["–","Trúng cache"],["–","Trượt cache"],["–","Thời gian trung bình*"]]);
  var note=notice("","");
  function reset(){step=0;cache=[];hits=0;misses=0;last="";}
  function render(){
    var body=box100(60,120,130,80,"CPU","active","cần dữ liệu")+
      wire100("M190 160 H280",last==="hit")+box100(280,105,220,110,"CACHE ("+size+" ô)","","gần CPU · nhanh")+
      wire100("M500 160 H580",last==="miss")+box100(580,120,130,80,"RAM","","xa hơn · chậm hơn");
    for(var i=0;i<size;i++){
      var x=305+i*(170/Math.max(1,size));
      body+='<rect x="'+x+'" y="150" width="62" height="46" rx="10" class="c100-slot'+(cache[i]?" full":"")+'"/>'+
        (cache[i]?T100(x+31,181,cache[i],"cv-label"):"");
    }
    seq.forEach(function(s,i){
      var x=105+i*58,cls=i<step?"done":i===step?"active":"";
      body+='<circle cx="'+x+'" cy="262" r="21" class="c100-seq '+cls+'"/>'+T100(x,269,s,"cv-label");
    });
    body+=T100(380,86,step===0?"Dãy dữ liệu CPU sắp cần: "+seq.join(" "):
      "Vừa truy cập "+seq[step-1]+": "+(last==="hit"?"TRÚNG cache — lấy ngay":"TRƯỢT — phải xuống RAM"),"cv-label");
    fig.innerHTML=svg100("Bộ nhớ đệm cache",body,"Bước: chạy từng truy cập, đổi cỡ cache rồi chạy lại để so tỉ lệ trúng");
    var total=hits+misses;
    st.set(0,hits+(total?" ("+Math.round(hits/total*100)+"%)":""));
    st.set(1,String(misses));
    st.set(2,total?Math.round((hits*1+misses*100)/total)+" đơn vị":"–");
    note.className="notice";
    note.innerHTML="<b>*Mô hình minh họa:</b> trúng cache tốn 1 đơn vị thời gian, trượt tốn 100. Máy thật nhanh chậm tùy tầng cache và RAM, nhưng nguyên lí giữ dữ liệu hay dùng ở gần CPU là như nhau. Khi cache đầy, ô ít dùng gần đây nhất bị thay ra (LRU).";
  }
  el.appendChild(fig);
  el.appendChild(seg(["Cache 2 ô","Cache 3 ô","Cache 4 ô"],function(i){size=i+2;reset();render();done100(ctx);}));
  el.appendChild(st.el);
  el.appendChild(row100(
    btn100("Bước tiếp theo: truy cập dữ liệu","primary",function(){
      if(step>=seq.length){reset();}
      var s=seq[step++],at=cache.indexOf(s);
      if(at>=0){hits++;last="hit";cache.splice(at,1);cache.push(s);}
      else{misses++;last="miss";cache.push(s);if(cache.length>size)cache.shift();}
      render();done100(ctx);}),
    btn100("Làm lại từ đầu","",function(){reset();render();})));
  el.appendChild(note);render();
};

/* 3.9 Màn hình và tần số quét */
M.refresh=function(el,ctx){
  var hz=60,frame=0,fig=fig100("refresh");
  var st=stats([["60 Hz","Tần số quét"],["–","Thời gian mỗi khung"],["–","Khung hình mỗi giây"]]);
  var note=notice("","");
  function render(){
    var ghosts=hz===30?4:hz===60?8:14,body='<rect x="110" y="78" width="540" height="190" rx="20" class="c100-screen"/>';
    for(var i=0;i<ghosts;i++){
      var x=160+i*(440/(ghosts-1)),y=175-Math.sin(i/(ghosts-1)*Math.PI)*55;
      body+='<circle cx="'+x+'" cy="'+y+'" r="17" fill="#f59e0b" opacity="'+(0.18+0.82*i/(ghosts-1))+'"/>';
    }
    body+=T100(380,296,hz+" Hz: bóng được vẽ lại "+hz+" lần mỗi giây — vị trí càng dày, chuyển động càng mượt","cv-label");
    fig.innerHTML=svg100("Màn hình và tần số quét",body,"Bước: đổi 30 / 60 / 120 Hz và bấm chạy khung hình");
    st.set(0,hz+" Hz");st.set(1,(1000/hz).toFixed(1).replace(".",",")+" ms");st.set(2,hz+" khung");
    note.className="notice";
    note.innerHTML="<b>Công thức:</b> thời gian khung = 1000 ms / Hz. Hz là khả năng vẽ lại của màn hình; FPS là số khung máy tạo ra — hai khái niệm khác nhau.";
  }
  el.appendChild(fig);
  el.appendChild(seg(["30 Hz","60 Hz","120 Hz"],function(i){hz=[30,60,120][i];render();done100(ctx);}));
  el.appendChild(st.el);
  el.appendChild(row100(btn100("Bước tiếp theo: tăng tần số quét","primary",function(){
      hz=hz===30?60:hz===60?120:30;
      el.querySelectorAll(".seg button").forEach(function(b,i){b.className=[30,60,120][i]===hz?"on":"";});
      frame++;render();done100(ctx);}),
    btn100("Làm lại từ đầu","",function(){hz=60;
      el.querySelectorAll(".seg button").forEach(function(b,i){b.className=i===1?"on":"";});render();})));
  el.appendChild(note);render();
};

/* 3.10 Hệ thống trên một chip (SoC) */
M.soc=function(el,ctx){
  var blocks=[["CPU",2.5,"xử lí chung"],["GPU",3,"đồ họa, trò chơi điện tử"],["NPU",1.5,"AI trên máy"],
    ["ISP",1,"xử lí ảnh"],["Modem",1.2,"mạng di động"],["Bộ nhớ đệm",0.8,"điều khiển RAM"]];
  var on=[true,true,false,false,true,true],fig=fig100("soc");
  var st=stats([["–","Khối đang bật"],["–","Công suất minh họa"],["–","Nhiệm vụ làm được"]]);
  var note=notice("","");
  function tasks(){
    var t=[];
    if(on[0])t.push("chạy ứng dụng");
    if(on[0]&&on[1])t.push("chơi trò chơi điện tử 3D");
    if(on[3])t.push("chụp ảnh đẹp");
    if(on[2])t.push("nhận diện AI trên máy");
    if(on[4])t.push("kết nối mạng di động");
    return t;
  }
  function render(){
    var body='<rect x="150" y="70" width="460" height="205" rx="26" class="c100-chip"/>';
    blocks.forEach(function(b,i){
      var x=175+(i%3)*145,y=92+Math.floor(i/3)*92;
      body+='<rect x="'+x+'" y="'+y+'" width="130" height="78" rx="14" class="c100-slot'+(on[i]?" full":"")+'" opacity="'+(on[i]?1:0.4)+'"/>'+
        T100(x+65,y+34,b[0],"cv-label")+T100(x+65,y+58,b[2],"cv-small");
    });
    var power=blocks.reduce(function(s,b,i){return s+(on[i]?b[1]:0);},0);
    body+=T100(380,302,"Bật càng nhiều khối, chip càng tốn điện và nóng — điện thoại phải cân bằng","cv-label");
    fig.innerHTML=svg100("Hệ thống trên một chip (SoC)",body,"Bước: bật/tắt từng khối bên dưới, xem nhiệm vụ và công suất đổi theo");
    st.set(0,on.filter(Boolean).length+" / 6 khối");
    st.set(1,power.toFixed(1).replace(".",",")+" W*");
    st.set(2,tasks().join(", ")||"chưa làm được việc gì");
    note.className="notice";
    note.innerHTML="<b>*Công suất minh họa</b> để thấy quan hệ cộng dồn, không phải thông số của một con chip cụ thể. SoC gom nhiều khối chuyên dụng lên một chip giúp điện thoại nhỏ, nhanh, tiết kiệm điện.";
  }
  var controls=h("div","c100-checkrow");
  blocks.forEach(function(b,i){
    var btn=btn100((on[i]?"✓ ":"○ ")+b[0],"c100-check"+(on[i]?" on":""),function(){
      on[i]=!on[i];btn.textContent=(on[i]?"✓ ":"○ ")+b[0];btn.className="btn c100-check"+(on[i]?" on":"");
      render();done100(ctx);});
    controls.appendChild(btn);
  });
  el.appendChild(fig);el.appendChild(controls);el.appendChild(st.el);
  el.appendChild(row100(btn100("Bước tiếp theo: bật hết các khối","primary",function(){
      on=[true,true,true,true,true,true];
      controls.querySelectorAll("button").forEach(function(b,i){b.textContent="✓ "+blocks[i][0];b.className="btn c100-check on";});
      render();done100(ctx);}),
    btn100("Làm lại từ đầu","",function(){on=[true,true,false,false,true,true];
      controls.querySelectorAll("button").forEach(function(b,i){b.textContent=(on[i]?"✓ ":"○ ")+blocks[i][0];b.className="btn c100-check"+(on[i]?" on":"");});
      render();})));
  el.appendChild(note);render();
};

/* 4.8 Bộ nhớ ảo và hoán đổi */
M.virtualmem=function(el,ctx){
  var seq=[1,2,3,4,1,5,2,6,1,2],step=0,frames=[],faults=0,lastFault=false;
  var fig=fig100("virtualmem"),st=stats([["–","Lỗi trang"],["–","Truy cập đã chạy"],["4 khung","RAM trong mô hình"]]);
  var note=notice("","");
  function reset(){step=0;frames=[];faults=0;lastFault=false;}
  function render(){
    var body=T100(250,88,"RAM — 4 khung trang","cv-label")+T100(560,88,"Ổ cứng — trang chờ","cv-label");
    for(var i=0;i<4;i++){
      var x=95+i*82;
      body+='<rect x="'+x+'" y="105" width="70" height="80" rx="14" class="c100-slot'+(frames[i]!=null?" full":"")+'"/>'+
        (frames[i]!=null?T100(x+35,152,"Trang "+frames[i],"cv-label"):T100(x+35,152,"trống","cv-small"));
    }
    for(var p=1;p<=6;p++){
      var x2=455+(p-1)*42,inRam=frames.indexOf(p)>=0;
      body+='<rect x="'+x2+'" y="118" width="36" height="54" rx="8" class="c100-slot" opacity="'+(inRam?0.3:1)+'"/>'+T100(x2+18,151,String(p),"cv-label");
    }
    seq.forEach(function(s,i){
      var x=105+i*58;
      body+='<circle cx="'+x+'" cy="248" r="21" class="c100-seq '+(i<step?"done":i===step?"active":"")+'"/>'+T100(x,255,String(s),"cv-label");
    });
    body+=T100(380,70,step===0?"Chương trình sắp cần các trang: "+seq.join(" → "):
      "Trang "+seq[step-1]+": "+(lastFault?"không có trong RAM — LỖI TRANG, nạp từ ổ cứng":"đã có trong RAM — dùng ngay"),
      lastFault?"cv-label c100-bad":"cv-label");
    fig.innerHTML=svg100("Bộ nhớ ảo và hoán đổi",body,"Bước: chạy từng truy cập trang, đếm số lần lỗi trang");
    st.set(0,faults+(step?" / "+step+" truy cập":""));st.set(1,step+" / "+seq.length);
    note.className="notice "+(faults>=6?"warn":"");
    note.innerHTML="<b>Cách thay trang:</b> RAM đầy thì trang ít dùng gần đây nhất bị đẩy ra ổ cứng (LRU). Lỗi trang càng nhiều, máy càng chậm vì ổ cứng chậm hơn RAM nhiều lần.";
  }
  el.appendChild(fig);el.appendChild(st.el);
  el.appendChild(row100(
    btn100("Bước tiếp theo: truy cập trang","primary",function(){
      if(step>=seq.length)reset();
      var p=seq[step++],at=frames.indexOf(p);
      if(at>=0){lastFault=false;frames.splice(at,1);frames.push(p);}
      else{lastFault=true;faults++;frames.push(p);if(frames.length>4)frames.shift();}
      render();done100(ctx);}),
    btn100("Làm lại từ đầu","",function(){reset();render();})));
  el.appendChild(note);render();
};

/* 4.9 Trình điều khiển thiết bị */
M.driver=function(el,ctx){
  var devices=[["Máy in","driver máy in"],["Chuột","driver chuột"],["Máy quét","driver máy quét"]];
  var dev=0,drv=1,fig=fig100("driver");
  var st=stats([["–","Thiết bị"],["–","Driver đã cài"],["–","Kết quả"]]),note=notice("","");
  function render(){
    var ok=dev===drv;
    var body=box100(60,120,150,84,"Hệ điều hành","active","ra lệnh")+
      wire100("M210 162 H300",ok)+box100(300,120,170,84,devices[drv][1],ok?"":"bad","phiên dịch")+
      wire100("M470 162 H560",ok)+box100(560,120,150,84,devices[dev][0],ok?"":"bad",ok?"hoạt động":"không hiểu lệnh")+
      T100(380,262,ok?"Khớp nhau: lệnh đi trọn chuỗi, thiết bị hoạt động":"Không khớp: hệ điều hành nói một đằng, thiết bị hiểu một nẻo",
        ok?"cv-label":"cv-label c100-bad");
    fig.innerHTML=svg100("Trình điều khiển thiết bị (driver)",body,"Bước: chọn thiết bị và driver, ghép cho khớp nhau");
    st.set(0,devices[dev][0]);st.set(1,devices[drv][1]);st.set(2,ok?"Hoạt động ✓":"Không hoạt động");
    note.className="notice "+(ok?"good":"bad");
    note.innerHTML=ok?"<b>Đúng driver:</b> hệ điều hành ra lệnh qua driver, thiết bị thực hiện đúng.":
      "<b>Sai driver:</b> thiết bị còn tốt nhưng không dùng được. Cách sửa: cài driver đúng của thiết bị, đúng phiên bản hệ điều hành.";
  }
  el.appendChild(fig);
  el.appendChild(h("p","c100-cap","Thiết bị:"));
  el.appendChild(seg(devices.map(function(d){return d[0];}),function(i){dev=i;render();done100(ctx);}));
  el.appendChild(h("p","c100-cap","Driver đã cài:"));
  var drvSeg=seg(devices.map(function(d){return d[1];}),function(i){drv=i;render();done100(ctx);});
  drvSeg.querySelectorAll("button").forEach(function(b,i){b.className=i===1?"on":"";});
  el.appendChild(drvSeg);el.appendChild(st.el);
  el.appendChild(row100(btn100("Bước tiếp theo: cài driver đúng","primary",function(){
      drv=dev;drvSeg.querySelectorAll("button").forEach(function(b,i){b.className=i===drv?"on":"";});
      render();done100(ctx);}),
    btn100("Làm lại từ đầu","",function(){dev=0;drv=1;
      var segs=el.querySelectorAll(".seg");
      segs[0].querySelectorAll("button").forEach(function(b,i){b.className=i?"":"on";});
      segs[1].querySelectorAll("button").forEach(function(b,i){b.className=i===1?"on":"";});
      render();})));
  el.appendChild(note);render();
};

/* 4.10 Cập nhật hệ điều hành */
M.osupdate=function(el,ctx){
  var steps=["Sao lưu dữ liệu","Tải bản cập nhật","Cài đặt bản vá","Khởi động lại","Kiểm tra hoàn tất"];
  var step=0,holes=5,powerCut=false,fig=fig100("osupdate");
  var st=stats([["–","Bước hiện tại"],["–","Lỗ hổng còn lại"],["–","Bản sao lưu"]]),note=notice("","");
  function reset(){step=0;holes=5;powerCut=false;}
  function render(){
    var body='<path class="cv-shield" d="M380 66 L452 94 V152 C452 212 420 246 380 262 C340 246 308 212 308 152 V94 Z"/>';
    for(var i=0;i<5;i++){
      var x=338+(i%3)*42,y=118+Math.floor(i/3)*52,patched=i>=holes;
      body+='<circle cx="'+x+'" cy="'+y+'" r="15" fill="'+(patched?"#16a34a":"#dc2626")+'"/>'+
        T100(x,y+6,patched?"✓":"!","cv-num");
    }
    steps.forEach(function(s,i){
      var x=95+i*140;
      body+='<circle cx="'+x+'" cy="292" r="17" class="c100-seq '+(i<step?"done":i===step?"active":"")+'"/>'+T100(x,298,String(i+1),"cv-label");
    });
    if(powerCut)body+=box100(520,92,190,64,"MẤT ĐIỆN!","bad","đang cài dở");
    fig.innerHTML=svg100("Cập nhật hệ điều hành",body,
      "Bước: đi trọn 5 bước cập nhật; thử mất điện giữa chừng trong mô phỏng");
    st.set(0,step>=5?"Hoàn tất ✓":steps[step]);st.set(1,holes+" lỗ hổng");
    st.set(2,step>=1?"Đã sao lưu ✓":"Chưa sao lưu");
    note.className="notice "+(powerCut?"bad":step>=5?"good":"");
    note.innerHTML=powerCut?"<b>Mất điện khi đang cài:</b> hệ thống có thể lỗi khởi động. Nhờ đã sao lưu ở bước 1, ta khôi phục được. Ngoài đời: cắm sạc, không tắt máy giữa chừng.":
      step>=5?"<b>Hoàn tất:</b> 5 lỗ hổng đã được vá. Cập nhật đều đặn giúp máy an toàn hơn.":
      "<b>Thứ tự an toàn:</b> sao lưu trước, rồi mới tải và cài; giữ nguồn điện ổn định tới khi khởi động lại xong.";
  }
  el.appendChild(fig);el.appendChild(st.el);
  el.appendChild(row100(
    btn100("Bước tiếp theo","primary",function(){
      if(powerCut){reset();}
      if(step<5){step++;if(step===3)holes=0;}
      render();done100(ctx);}),
    btn100("Thử mất điện giữa chừng","",function(){
      if(step===2||step===3){powerCut=true;}
      else{step=2;powerCut=true;}
      render();done100(ctx);}),
    btn100("Làm lại từ đầu","",function(){reset();render();})));
  el.appendChild(note);render();
};

/* 5.8 Biến và gán giá trị */
M.variables=function(el,ctx){
  var lines=["diem = 0","mang = 3","diem = diem + 10","diem = diem + 5","mang = mang - 1","diem = diem * 2"];
  var step=0,diem=0,mang=3,fig=fig100("variables");
  var st=stats([["–","Biến diem"],["–","Biến mang"],["–","Dòng lệnh tiếp theo"]]),note=notice("","");
  function reset(){step=0;diem=0;mang=3;}
  function render(){
    var body=box100(90,92,210,110,"diem","active",String(diem))+
      box100(460,92,210,110,"mang","",String(mang));
    lines.forEach(function(l,i){
      var y=238+i*0; // mã hiện ở khối dưới SVG
    });
    body+=T100(380,252,step<lines.length?"Sắp chạy:  "+lines[step]:"Chương trình kết thúc","cv-label");
    body+=T100(380,284,"diem = "+diem+"    ·    mang = "+mang,"cv-title");
    fig.innerHTML=svg100("Biến và gán giá trị",body,"Bước: chạy từng dòng lệnh, xem giá trị trong hai ô biến thay đổi");
    st.set(0,String(diem));st.set(1,String(mang));
    st.set(2,step<lines.length?lines[step]:"hết chương trình");
    note.className="notice";
    note.innerHTML="<b>Dấu = là lệnh gán:</b> máy tính vế phải bằng giá trị cũ rồi cất kết quả vào biến. <code>diem = diem + 10</code> nghĩa là tăng điểm thêm 10.";
  }
  var code=h("pre","c100-code",lines.map(function(l,i){return (i+1)+". "+l;}).join("\n"));
  el.appendChild(fig);el.appendChild(code);el.appendChild(st.el);
  el.appendChild(row100(
    btn100("Bước tiếp theo: chạy một dòng","primary",function(){
      if(step>=lines.length)reset();
      var l=lines[step++];
      if(l==="diem = 0")diem=0;else if(l==="mang = 3")mang=3;
      else if(l==="diem = diem + 10")diem+=10;else if(l==="diem = diem + 5")diem+=5;
      else if(l==="mang = mang - 1")mang-=1;else if(l==="diem = diem * 2")diem*=2;
      render();done100(ctx);}),
    btn100("Làm lại từ đầu","",function(){reset();render();})));
  el.appendChild(note);render();
};

/* 5.9 Điều kiện rẽ nhánh */
M.condition=function(el,ctx){
  var score=slider("Điểm của em",0,10,7,1,"điểm"),fig=fig100("condition");
  var st=stats([["–","Điều kiện diem >= 8"],["–","Nhánh được chạy"],["–","Kết quả"]]),note=notice("","");
  function render(){
    var d=+score.input.value,ok=d>=8;
    var body='<path d="M380 74 L500 140 L380 206 L260 140 Z" class="c100-diamond"/>'+
      T100(380,132,"diem >= 8 ?","cv-label")+T100(380,160,"diem = "+d,"cv-small")+
      wire100("M500 140 H590 V225",ok)+wire100("M260 140 H170 V225",!ok)+
      T100(545,128,"ĐÚNG","cv-small")+T100(215,128,"SAI","cv-small")+
      box100(480,225,220,62,"Nhận huy hiệu",ok?"active":"",ok?"★ ★ ★":"")+
      box100(60,225,220,62,"Luyện thêm",!ok?"active":"","rồi thử lại");
    fig.innerHTML=svg100("Điều kiện rẽ nhánh",body,"Bước: kéo điểm qua mốc 8, xem chương trình rẽ nhánh nào");
    st.set(0,ok?"ĐÚNG":"SAI");st.set(1,ok?"Nhánh ĐÚNG":"Nhánh SAI");
    st.set(2,ok?"Nhận huy hiệu":"Luyện thêm");
    note.className="notice "+(ok?"good":"warn");
    note.innerHTML="<b>Chỉ một nhánh chạy:</b> điều kiện đúng thì chạy nhánh ĐÚNG, sai thì chạy nhánh SAI. Kí hiệu <code>&gt;=</code> gồm cả trường hợp bằng 8.";
  }
  score.input.addEventListener("input",function(){render();done100(ctx);});
  el.appendChild(fig);el.appendChild(score.wrap);el.appendChild(st.el);
  el.appendChild(row100(btn100("Bước tiếp theo: thử điểm 8","primary",function(){
      score.input.value=8;score.out.textContent="8 điểm";render();done100(ctx);}),
    btn100("Làm lại từ đầu","",function(){score.input.value=7;score.out.textContent="7 điểm";render();})));
  el.appendChild(note);render();
};

/* 5.10 Vòng lặp */
M.loops=function(el,ctx){
  var nS=slider("Số vòng lặp n",1,12,6,1,"vòng"),step=0,sum=0,fig=fig100("loops");
  var st=stats([["–","Vòng đã chạy"],["–","Tổng cộng dồn"],["–","Công thức kiểm chứng"]]),note=notice("","");
  function reset(){step=0;sum=0;}
  function render(){
    var n=+nS.input.value,body="";
    for(var i=0;i<n;i++){
      var x=120+(i%6)*104,y=112+Math.floor(i/6)*92,done=i<step;
      body+='<path d="M'+x+' '+(y-30)+' L'+(x+9)+' '+(y-9)+' L'+(x+31)+' '+(y-9)+' L'+(x+14)+' '+(y+4)+' L'+(x+20)+' '+(y+26)+' L'+x+' '+(y+13)+' L'+(x-20)+' '+(y+26)+' L'+(x-14)+' '+(y+4)+' L'+(x-31)+' '+(y-9)+' L'+(x-9)+' '+(y-9)+' Z" fill="'+(done?"#f59e0b":"var(--surface2)")+'" stroke="#b45309" stroke-width="2.5"/>';
      if(done)body+=T100(x,y+52,"+"+(i+1),"cv-small");
    }
    body+=T100(380,292,"Mỗi vòng: vẽ 1 ngôi sao và cộng số thứ tự vòng vào tổng","cv-label");
    fig.innerHTML=svg100("Vòng lặp",body,"Bước: chạy từng vòng, đối chiếu tổng với công thức n(n+1)/2");
    st.set(0,step+" / "+n);st.set(1,String(sum));
    st.set(2,n+"×"+(n+1)+"/2 = "+(n*(n+1)/2));
    note.className="notice "+(step>=n?"good":"");
    note.innerHTML=step>=n?"<b>Khớp công thức:</b> tổng vòng lặp bằng n(n+1)/2. Vòng lặp viết một lần, máy làm lặp lại đúng số lần đã định.":
      "<b>Thân vòng lặp</b> chạy lại mỗi vòng với biến đếm tăng dần. Luôn cần điều kiện dừng, nếu không chương trình lặp vô hạn.";
  }
  nS.input.addEventListener("input",function(){reset();render();});
  el.appendChild(fig);el.appendChild(nS.wrap);el.appendChild(st.el);
  el.appendChild(row100(
    btn100("Bước tiếp theo: chạy một vòng","primary",function(){
      var n=+nS.input.value;
      if(step>=n)reset();
      step++;sum+=step;render();done100(ctx);}),
    btn100("Làm lại từ đầu","",function(){reset();render();})));
  el.appendChild(note);render();
};

/* 6.8 Địa chỉ IP và mạng con */
M.ipaddress=function(el,ctx){
  var a=[192,168,1,10],b=[192,168,1,25],fig=fig100("ipaddress");
  var st=stats([["–","Máy A"],["–","Máy B"],["–","Cùng mạng /24?"]]),note=notice("","");
  function ipBoxes(x,y,ip,label){
    var s=T100(x+150,y-16,label,"cv-label");
    ip.forEach(function(o,i){
      var bx=x+i*78,net=i<3;
      s+='<rect x="'+bx+'" y="'+y+'" width="70" height="52" rx="12" fill="'+(net?"#2563eb":"#f59e0b")+'"/>'+
        '<text x="'+(bx+35)+'" y="'+(y+34)+'" text-anchor="middle" class="cv-label" fill="#fff">'+o+'</text>';
    });
    s+=T100(x+117,y+76,"phần mạng","cv-small")+T100(x+273,y+76,"phần máy","cv-small");
    return s;
  }
  function render(){
    var same=a[0]===b[0]&&a[1]===b[1]&&a[2]===b[2];
    var body=ipBoxes(70,92,a,"Máy A")+ipBoxes(70,212,b,"Máy B")+
      wire100("M640 118 H700 V238 H640",same)+
      T100(700,92,same?"gửi thẳng ✓":"khác mạng",same?"cv-small":"cv-small c100-bad");
    fig.innerHTML=svg100("Địa chỉ IP và mạng con /24",body,
      "Bước: đổi địa chỉ máy B sang mạng khác, xem hai máy còn gửi thẳng được không");
    st.set(0,a.join("."));st.set(1,b.join("."));st.set(2,same?"Cùng mạng ✓":"Khác mạng");
    note.className="notice "+(same?"good":"warn");
    note.innerHTML=same?"<b>Cùng mạng con /24:</b> ba số đầu giống nhau là cùng mạng, hai máy gửi trực tiếp cho nhau qua bộ chuyển mạch.":
      "<b>Khác mạng con:</b> gói tin phải đi qua bộ định tuyến (router) mới tới được máy kia.";
  }
  el.appendChild(fig);el.appendChild(st.el);
  el.appendChild(row100(
    btn100("Bước tiếp theo: đổi máy B sang mạng khác","primary",function(){
      b=b[2]===1?[192,168,2,25]:[192,168,1,25];render();done100(ctx);}),
    btn100("Làm lại từ đầu","",function(){b=[192,168,1,25];render();})));
  el.appendChild(note);render();
};

/* 6.9 HTTPS và mã hóa */
M.https=function(el,ctx){
  var secure=false,fig=fig100("https");
  var st=stats([["–","Giao thức"],["–","Kẻ nghe lén thấy"],["–","Máy chủ được xác thực"]]),note=notice("","");
  function render(){
    var body=box100(50,118,150,84,"Trình duyệt","active","của em")+
      wire100("M200 160 H320",true)+
      '<circle cx="380" cy="160" r="42" class="c100-evil"/><circle cx="366" cy="150" r="6" fill="#fff"/><circle cx="394" cy="150" r="6" fill="#fff"/>'+
      '<path d="M362 182 Q380 170 398 182" stroke="#fff" stroke-width="4" fill="none"/>' +
      T100(380,228,"kẻ nghe lén","cv-small")+
      wire100("M422 160 H560",true)+box100(560,118,150,84,"Máy chủ","","trang web")+
      box100(255,74,250,52,secure?"🔒 x9#kQ!mZ… (đã mã hóa)":"matkhau123 (chữ rõ)",secure?"":"bad")+
      T100(380,278,secure?"HTTPS: nội dung mã hóa, chứng chỉ xác thực đúng máy chủ":"HTTP: ai trên đường truyền cũng đọc được nội dung",
        secure?"cv-label":"cv-label c100-bad");
    fig.innerHTML=svg100("HTTPS và mã hóa",body,"Bước: bật HTTPS, xem kẻ nghe lén còn đọc được gì");
    st.set(0,secure?"HTTPS":"HTTP");
    st.set(1,secure?"Chuỗi mã hóa vô nghĩa":"Mật khẩu chữ rõ!");
    st.set(2,secure?"Có, qua chứng chỉ":"Không");
    note.className="notice "+(secure?"good":"bad");
    note.innerHTML=secure?"<b>HTTPS</b> mã hóa nội dung và dùng chứng chỉ để chắc chắn đúng máy chủ. Nhưng trang lừa đảo vẫn có thể có HTTPS — vẫn phải kiểm tra tên miền.":
      "<b>HTTP</b> gửi chữ rõ. Trên Wi-Fi công cộng, kẻ nghe lén có thể đọc nội dung. Hãy dùng trang HTTPS khi đăng nhập.";
  }
  el.appendChild(fig);
  el.appendChild(seg(["HTTP","HTTPS"],function(i){secure=i===1;render();done100(ctx);}));
  el.appendChild(st.el);
  el.appendChild(row100(btn100("Bước tiếp theo: bật HTTPS","primary",function(){
      secure=true;el.querySelectorAll(".seg button").forEach(function(b,i){b.className=i?"on":"";});
      render();done100(ctx);}),
    btn100("Làm lại từ đầu","",function(){secure=false;
      el.querySelectorAll(".seg button").forEach(function(b,i){b.className=i?"":"on";});render();})));
  el.appendChild(note);render();
};

/* 6.10 Cáp quang */
M.fiber=function(el,ctx){
  var angle=slider("Góc tia sáng so với mặt phân cách",20,80,60,5,"°");
  var dist=slider("Quãng đường cáp",100,10000,1000,100,"km");
  var fig=fig100("fiber"),st=stats([["–","Phản xạ toàn phần"],["–","Tốc độ trong sợi"],["–","Độ trễ một chiều"]]);
  var note=notice("","");
  function render(){
    var a=+angle.input.value,d=+dist.input.value,inside=a>=42;
    var body='<rect x="80" y="105" width="600" height="110" rx="55" class="c100-fiber"/>'+
      T100(380,92,"sợi thủy tinh (lõi) — lớp vỏ phản xạ ánh sáng trở vào trong","cv-small");
    if(inside){
      var pts="100,160",x=100,up=true;
      while(x<640){x+=68;pts+=" "+x+","+(up?118:202);up=!up;}
      body+='<polyline points="'+pts+'" fill="none" stroke="#f59e0b" stroke-width="6" stroke-linejoin="round"/>';
    }else{
      body+='<path d="M100 160 L300 128 L430 84" fill="none" stroke="#dc2626" stroke-width="6"/>'+
        T100(555,88,"ánh sáng thoát ra ngoài!","cv-label c100-bad");
    }
    body+=T100(380,262,inside?"Góc đủ lớn: ánh sáng phản xạ toàn phần, ở lại trong sợi":"Góc quá nhỏ: ánh sáng lọt ra ngoài, tín hiệu mất",
      inside?"cv-label":"cv-label c100-bad");
    fig.innerHTML=svg100("Cáp quang",body,"Bước: đổi góc tia sáng qua mốc khoảng 42°, rồi đổi quãng đường");
    var delay=d/200000*1000;
    st.set(0,inside?"Có ✓":"Không");
    st.set(1,"≈ 200.000 km/s");
    st.set(2,delay.toFixed(1).replace(".",",")+" ms");
    note.className="notice "+(inside?"good":"bad");
    note.innerHTML="<b>Số liệu:</b> góc tới hạn thủy tinh–không khí khoảng 42° (mô hình rút gọn); tốc độ trong sợi v ≈ c/1,5 ≈ 200.000 km/s nên độ trễ = quãng đường / v.";
  }
  angle.input.addEventListener("input",function(){render();done100(ctx);});
  dist.input.addEventListener("input",render);
  el.appendChild(fig);el.appendChild(angle.wrap);el.appendChild(dist.wrap);el.appendChild(st.el);
  el.appendChild(row100(btn100("Bước tiếp theo: thử góc 30°","primary",function(){
      angle.input.value=30;angle.out.textContent="30 °";render();done100(ctx);}),
    btn100("Làm lại từ đầu","",function(){angle.input.value=60;angle.out.textContent="60 °";
      dist.input.value=1000;dist.out.textContent="1000 km";render();})));
  el.appendChild(note);render();
};

/* 7.8 Phần mềm độc hại */
M.malware=function(el,ctx){
  var kinds=[["Virus","gắn vào tệp, lây khi mở tệp"],["Sâu (worm)","tự lây qua mạng"],
    ["Trojan","giả dạng chương trình tốt"],["Mã độc tống tiền","khóa dữ liệu, đòi tiền chuộc"]];
  var kind=0,stage=0,infected=1,fig=fig100("malware");
  var st=stats([["–","Loại mã độc"],["–","Máy nhiễm (mô phỏng)"],["–","Bước xử lí"]]),note=notice("","");
  var stages=["Phát hiện tệp lạ","Ngắt mạng, báo người lớn","Quét và cách li","Khôi phục từ sao lưu"];
  function reset(){stage=0;infected=1;}
  function render(){
    var body="";
    for(var i=0;i<8;i++){
      var x=130+(i%4)*165,y=105+Math.floor(i/4)*105,bad=i<infected&&stage<3;
      body+='<rect x="'+x+'" y="'+y+'" width="104" height="72" rx="14" class="c100-slot'+(bad?" bad":" full")+'"/>'+
        T100(x+52,y+32,bad?"⚠ nhiễm":"máy "+(i+1),"cv-label")+
        T100(x+52,y+56,bad?"mã độc":"sạch","cv-small");
    }
    fig.innerHTML=svg100("Phần mềm độc hại",body,
      "Bước: chọn loại mã độc, rồi xử lí từng bước an toàn cùng người lớn");
    st.set(0,kinds[kind][0]);st.set(1,(stage>=3?0:infected)+" / 8 máy");
    st.set(2,stage>=4?"Hoàn tất ✓":stages[stage]);
    note.className="notice "+(stage>=4?"good":stage===0?"warn":"");
    note.innerHTML="<b>"+kinds[kind][0]+":</b> "+kinds[kind][1]+". Xử lí đúng: ngắt mạng, báo người lớn/thầy cô, quét cách li, khôi phục từ bản sao lưu sạch — không tự trả tiền chuộc.";
  }
  el.appendChild(fig);
  el.appendChild(seg(kinds.map(function(k){return k[0];}),function(i){kind=i;reset();render();done100(ctx);}));
  el.appendChild(st.el);
  el.appendChild(row100(
    btn100("Bước tiếp theo: xử lí","primary",function(){
      if(stage>=4)reset();
      stage++;
      if(stage===1&&kind===1)infected=4; // sâu lây nhanh qua mạng trước khi ngắt
      if(stage===1&&kind!==1)infected=2;
      render();done100(ctx);}),
    btn100("Làm lại từ đầu","",function(){reset();render();})));
  el.appendChild(note);render();
};

/* 7.9 Tin giả và kiểm chứng nguồn */
M.fakenews=function(el,ctx){
  var checks=[["Nguồn rõ ràng, đáng tin",false],["Ngày đăng còn mới, đúng ngữ cảnh",false],
    ["Có bằng chứng, số liệu gốc",false],["Nguồn độc lập khác cũng đưa tin",false]];
  var fig=fig100("fakenews"),st=stats([["–","Điểm kiểm chứng"],["–","Kết luận"],["–","Hành động"]]),note=notice("","");
  function score(){return checks.filter(function(c){return c[1];}).length;}
  function render(){
    var s=score();
    var body='<rect x="70" y="78" width="300" height="190" rx="16" class="c100-news"/>'+
      T100(220,112,"TIN GIẬT GÂN!","cv-title")+T100(220,146,"“Máy tính lớp học","cv-label")+
      T100(220,172,"sắp bị thay bằng robot?!”","cv-label")+
      T100(220,212,"(tin hư cấu để luyện tập)","cv-small")+
      T100(220,244,"Chia sẻ: 12.000 lượt","cv-small");
    checks.forEach(function(c,i){
      var y=96+i*48;
      body+='<circle cx="440" cy="'+y+'" r="17" fill="'+(c[1]?"#16a34a":"var(--surface2)")+'" stroke="#16a34a" stroke-width="3"/>'+
        T100(440,y+6,c[1]?"✓":"?","cv-num")+
        '<text x="468" y="'+(y+6)+'" class="cv-small">'+c[0]+'</text>';
    });
    fig.innerHTML=svg100("Tin giả và kiểm chứng nguồn",body,
      "Bước: kiểm từng tiêu chí bên dưới trước khi quyết định chia sẻ");
    st.set(0,s+" / 4");
    st.set(1,s>=3?"Đáng tin hơn":s>=1?"Chưa đủ căn cứ":"Chưa kiểm chứng");
    st.set(2,s>=3?"Có thể chia sẻ kèm nguồn":"Dừng, chưa chia sẻ");
    note.className="notice "+(s>=3?"good":"warn");
    note.innerHTML="<b>Độ lan truyền không chứng minh độ đúng.</b> Kiểm nguồn, ngày, bằng chứng và đối chiếu nguồn độc lập; chưa đủ 3/4 thì chưa chia sẻ.";
  }
  var controls=h("div","c100-checkrow");
  checks.forEach(function(c,i){
    var btn=btn100("○ "+c[0],"c100-check",function(){
      c[1]=!c[1];btn.textContent=(c[1]?"✓ ":"○ ")+c[0];
      btn.className="btn c100-check"+(c[1]?" on":"");render();done100(ctx);});
    controls.appendChild(btn);
  });
  el.appendChild(fig);el.appendChild(controls);el.appendChild(st.el);
  el.appendChild(row100(btn100("Bước tiếp theo: kiểm đủ 4 tiêu chí","primary",function(){
      checks.forEach(function(c){c[1]=true;});
      controls.querySelectorAll("button").forEach(function(b,i){b.textContent="✓ "+checks[i][0];b.className="btn c100-check on";});
      render();done100(ctx);}),
    btn100("Làm lại từ đầu","",function(){
      checks.forEach(function(c){c[1]=false;});
      controls.querySelectorAll("button").forEach(function(b,i){b.textContent="○ "+checks[i][0];b.className="btn c100-check";});
      render();})));
  el.appendChild(note);render();
};

/* 7.10 Quyền truy cập của ứng dụng */
M.appperm=function(el,ctx){
  var perms=[["Đèn flash",true,0,"cần cho đèn pin"],["Camera",false,2,"không cần"],
    ["Micro",false,2,"không cần"],["Vị trí mọi lúc",false,3,"không cần"],["Danh bạ",false,3,"không cần"]];
  var fig=fig100("appperm"),st=stats([["–","Quyền đã cấp"],["–","Điểm rủi ro"],["–","Đánh giá"]]),note=notice("","");
  function risk(){return perms.reduce(function(s,p){return s+(p[1]?p[2]:0);},0);}
  function render(){
    var r=risk();
    var body='<rect x="90" y="66" width="170" height="220" rx="26" class="c100-phone"/>'+
      '<circle cx="175" cy="140" r="34" fill="#f59e0b" opacity="'+(perms[0][1]?0.95:0.25)+'"/>'+
      T100(175,205,"Ứng dụng","cv-label")+T100(175,230,"ĐÈN PIN","cv-label")+
      T100(175,262,perms[0][1]?"đèn đang bật":"đèn tắt","cv-small");
    perms.forEach(function(p,i){
      var y=92+i*42;
      body+='<rect x="330" y="'+(y-24)+'" width="330" height="36" rx="12" class="c100-slot'+(p[1]?(p[2]?" bad":" full"):"")+'"/>'+
        '<text x="348" y="'+y+'" class="cv-small">'+(p[1]?"✓ ":"○ ")+p[0]+" — "+p[3]+'</text>';
    });
    fig.innerHTML=svg100("Quyền truy cập của ứng dụng",body,
      "Bước: tắt các quyền thừa, giữ lại quyền đèn pin thật cần");
    st.set(0,perms.filter(function(p){return p[1];}).length+" / 5 quyền");
    st.set(1,r+" điểm");
    st.set(2,r===0?"An toàn ✓":r<=3?"Rủi ro vừa":"Rủi ro cao!");
    note.className="notice "+(r===0?"good":r<=3?"warn":"bad");
    note.innerHTML="<b>Nguyên tắc quyền tối thiểu:</b> chỉ cấp quyền ứng dụng thật cần. Đèn pin xin danh bạ, vị trí là dấu hiệu đáng ngờ — hỏi người lớn trước khi cài.";
  }
  var controls=h("div","c100-checkrow");
  perms.forEach(function(p,i){
    var btn=btn100((p[1]?"✓ ":"○ ")+p[0],"c100-check"+(p[1]?" on":""),function(){
      p[1]=!p[1];btn.textContent=(p[1]?"✓ ":"○ ")+p[0];
      btn.className="btn c100-check"+(p[1]?" on":"");render();done100(ctx);});
    controls.appendChild(btn);
  });
  el.appendChild(fig);el.appendChild(controls);el.appendChild(st.el);
  el.appendChild(row100(btn100("Bước tiếp theo: cấp mọi quyền (thử rủi ro)","primary",function(){
      perms.forEach(function(p){p[1]=true;});
      controls.querySelectorAll("button").forEach(function(b,i){b.textContent="✓ "+perms[i][0];b.className="btn c100-check on";});
      render();done100(ctx);}),
    btn100("Làm lại từ đầu","",function(){
      perms.forEach(function(p,i){p[1]=i===0;});
      controls.querySelectorAll("button").forEach(function(b,i){b.textContent=(perms[i][1]?"✓ ":"○ ")+perms[i][0];b.className="btn c100-check"+(perms[i][1]?" on":"");});
      render();})));
  el.appendChild(note);render();
};

/* 8.8 Mạng nơ-ron và trọng số */
M.neuralnet=function(el,ctx){
  var w1=slider("Trọng số w1 (đầu vào x1 = 1)",-2,2,1,0.5,"");
  var w2=slider("Trọng số w2 (đầu vào x2 = 1)",-2,2,0.5,0.5,"");
  var bias=slider("Độ lệch (bias)",-2,2,-1,0.5,"");
  w1.input.step=0.5;w1.input.value=1;w2.input.step=0.5;w2.input.value=0.5;w2.out.textContent="0.5";bias.input.step=0.5;bias.input.value=-1;
  var fig=fig100("neuralnet"),st=stats([["–","Tổng có trọng số"],["–","So với ngưỡng 0"],["–","Đầu ra"]]),note=notice("","");
  function render(){
    var a=+w1.input.value,b=+w2.input.value,c=+bias.input.value,sum=a+b+c,on=sum>=0;
    var body='<circle cx="150" cy="118" r="38" class="c100-neuron"/><text x="150" y="126" text-anchor="middle" class="cv-label">x1=1</text>'+
      '<circle cx="150" cy="232" r="38" class="c100-neuron"/><text x="150" y="240" text-anchor="middle" class="cv-label">x2=1</text>'+
      '<line x1="188" y1="118" x2="342" y2="162" stroke="'+(a>=0?"#16a34a":"#dc2626")+'" stroke-width="'+(2+Math.abs(a)*5)+'"/>'+
      '<line x1="188" y1="232" x2="342" y2="188" stroke="'+(b>=0?"#16a34a":"#dc2626")+'" stroke-width="'+(2+Math.abs(b)*5)+'"/>'+
      T100(265,118,"w1 = "+a,"cv-small")+T100(265,242,"w2 = "+b,"cv-small")+
      '<circle cx="400" cy="175" r="56" fill="'+(on?"#16a34a":"var(--surface2)")+'" stroke="#16a34a" stroke-width="4"/>'+
      '<text x="400" y="168" text-anchor="middle" class="cv-label" fill="'+(on?"#fff":"var(--text)")+'">nơ-ron</text>'+
      '<text x="400" y="194" text-anchor="middle" class="cv-small" fill="'+(on?"#fff":"var(--muted)")+'">bias = '+c+'</text>'+
      wire100("M456 175 H560",on)+box100(560,138,140,74,"Đầu ra",on?"active":"",on?"1 — BẬT":"0 — TẮT")+
      T100(380,292,"Tổng = 1×"+a+" + 1×"+b+" + ("+c+") = "+sum.toFixed(1).replace(".",",")+"  →  "+(on?"≥ 0 nên BẬT":"< 0 nên TẮT"),"cv-label");
    fig.innerHTML=svg100("Mạng nơ-ron và trọng số",body,"Bước: kéo trọng số và bias, xem nơ-ron bật/tắt theo ngưỡng");
    st.set(0,sum.toFixed(1).replace(".",","));st.set(1,on?"≥ 0":"< 0");st.set(2,on?"1 (bật)":"0 (tắt)");
    note.className="notice";
    note.innerHTML="<b>Mô hình ngưỡng rút gọn (mô phỏng minh họa):</b> đầu ra = 1 nếu x1·w1 + x2·w2 + bias ≥ 0. Mạng thật có hàng triệu nơ-ron và hàm kích hoạt mềm hơn; trọng số được học trong lúc huấn luyện. Số liệu ở đây khác số liệu đo thật.";
  }
  [w1,w2,bias].forEach(function(s){s.input.addEventListener("input",function(){render();done100(ctx);});});
  el.appendChild(fig);el.appendChild(w1.wrap);el.appendChild(w2.wrap);el.appendChild(bias.wrap);el.appendChild(st.el);
  el.appendChild(row100(btn100("Bước tiếp theo: làm nơ-ron tắt","primary",function(){
      bias.input.value=-2;bias.out.textContent="-2";render();done100(ctx);}),
    btn100("Làm lại từ đầu","",function(){
      w1.input.value=1;w2.input.value=0.5;bias.input.value=-1;
      w1.out.textContent="1";w2.out.textContent="0.5";bias.out.textContent="-1";render();})));
  el.appendChild(note);render();
};

/* 8.9 AI tạo hình từ nhiễu */
M.diffusion=function(el,ctx){
  var step=0,seed=1,fig=fig100("diffusion");
  var st=stats([["–","Bước khử nhiễu"],["–","Hạt giống (seed)"],["–","Gợi ý chữ"]]),note=notice("","");
  // hình đích: chiếc lá trên lưới 12x8 (1 = điểm thuộc hình)
  var target=["....XX......","...XXXX.....","..XXXXXX....",".XXXXXXXX...","XXXXXXXXX...",".XXXXXXX....","..XXXXX..X..","...XXX...XX."];
  function rand(i,j){var v=Math.sin(seed*127.1+i*311.7+j*74.7)*43758.5453;return v-Math.floor(v);}
  function render(){
    var body="",p=step/6;
    for(var j=0;j<8;j++)for(var i=0;i<12;i++){
      var x=170+i*36,y=72+j*26,isT=target[j][i]==="X",r=rand(i,j);
      var show=isT?r<p+0.15:r>0.85-p*0.8;
      var col=show?(isT?"#16a34a":"#94a3b8"):"var(--surface2)";
      body+='<rect x="'+x+'" y="'+y+'" width="32" height="22" rx="5" fill="'+col+'" opacity="'+(show?0.95:0.5)+'"/>';
    }
    body+=T100(380,302,step===0?"Bắt đầu: nhiễu ngẫu nhiên hoàn toàn":
      step>=6?"Hoàn thành: hình chiếc lá theo gợi ý — dựng mới, không phải ảnh chụp":
      "Đang khử nhiễu: hình rõ dần theo gợi ý","cv-label");
    fig.innerHTML=svg100("AI tạo hình từ nhiễu",body,"Bước: khử nhiễu từng bước; đổi hạt giống để được hình khác");
    st.set(0,step+" / 6");st.set(1,String(seed));st.set(2,"“một chiếc lá xanh”");
    note.className="notice";
    note.innerHTML="<b>Cách hoạt động rút gọn (mô phỏng minh họa):</b> mô hình học cách gỡ nhiễu dần theo gợi ý chữ. Hình tạo ra là hình mới dựng từ mẫu đã học, không phải ảnh chụp cảnh thật; hình và số bước ở đây khác hệ thống thật.";
  }
  el.appendChild(fig);el.appendChild(st.el);
  el.appendChild(row100(
    btn100("Bước tiếp theo: khử nhiễu","primary",function(){
      if(step>=6)step=0;else step++;render();done100(ctx);}),
    btn100("Đổi hạt giống","",function(){seed=seed%5+1;step=0;render();done100(ctx);}),
    btn100("Làm lại từ đầu","",function(){step=0;seed=1;render();})));
  el.appendChild(note);render();
};

/* 8.10 Thiên kiến trong dữ liệu */
M.aibias=function(el,ctx){
  var balance=slider("Tỉ lệ nhóm B trong dữ liệu huấn luyện",10,50,10,10,"%");
  var fig=fig100("aibias"),st=stats([["–","Độ đúng nhóm A"],["–","Độ đúng nhóm B"],["–","Khoảng chênh"]]),note=notice("","");
  function render(){
    var b=+balance.input.value;
    // mô hình minh họa: độ đúng nhóm B tăng theo tỉ lệ dữ liệu của nhóm B
    var accB=Math.round(62+(b-10)*0.75),accA=94,gap=accA-accB;
    function barGroup(x,label,acc,color){
      return '<rect x="'+x+'" y="90" width="110" height="160" rx="14" class="c100-track"/>'+
        '<rect x="'+x+'" y="'+(250-acc*1.6)+'" width="110" height="'+(acc*1.6)+'" rx="14" fill="'+color+'"/>'+
        T100(x+55,278,label,"cv-label")+T100(x+55,80,acc+"%","cv-title");
    }
    var body=barGroup(170,"Nhóm A (nhiều dữ liệu)",accA,"#2563eb")+
      barGroup(470,"Nhóm B ("+b+"% dữ liệu)",accB,gap>15?"#dc2626":"#16a34a")+
      T100(380,312,gap>15?"Dữ liệu lệch: AI đúng với nhóm A nhưng sai nhiều với nhóm B":"Dữ liệu cân bằng hơn: khoảng chênh thu hẹp","cv-label");
    fig.innerHTML=svg100("Thiên kiến trong dữ liệu",body,"Bước: tăng tỉ lệ dữ liệu nhóm B, xem độ đúng hai nhóm tiến lại gần nhau");
    st.set(0,accA+"%");st.set(1,accB+"%");st.set(2,gap+" điểm %");
    note.className="notice "+(gap>15?"bad":"good");
    note.innerHTML="<b>Số liệu mô phỏng minh họa tự đặt</b> (khác số liệu đo thật) cho quan hệ nhân quả: nhóm ít dữ liệu huấn luyện thường bị mô hình nhận diện kém hơn. Kiểm tra AI công bằng phải đo độ đúng riêng từng nhóm trên dữ liệu thật.";
  }
  balance.input.addEventListener("input",function(){render();done100(ctx);});
  el.appendChild(fig);el.appendChild(balance.wrap);el.appendChild(st.el);
  el.appendChild(row100(btn100("Bước tiếp theo: cân bằng 50/50","primary",function(){
      balance.input.value=50;balance.out.textContent="50 %";render();done100(ctx);}),
    btn100("Làm lại từ đầu","",function(){balance.input.value=10;balance.out.textContent="10 %";render();})));
  el.appendChild(note);render();
};

/* 9.8 Sa bàn sắp xếp nổi bọt */
M.bubblesort=function(el,ctx){
  var arr=[5,2,8,1,7,3],i=0,j=0,comps=0,swaps=0,doneSort=false,fig=fig100("bubblesort");
  var st=stats([["–","Số lần so sánh"],["–","Số lần hoán đổi"],["–","Trạng thái"]]),note=notice("","");
  function reset(){arr=[5,2,8,1,7,3];i=0;j=0;comps=0;swaps=0;doneSort=false;}
  function render(){
    var body="";
    arr.forEach(function(v,k){
      var x=130+k*88,hh=v*22,active=!doneSort&&(k===j||k===j+1),sorted=doneSort||k>=arr.length-i;
      body+='<rect x="'+x+'" y="'+(268-hh)+'" width="66" height="'+hh+'" rx="10" fill="'+(active?"#f59e0b":sorted?"#16a34a":"#2563eb")+'"/>'+
        T100(x+33,292,String(v),"cv-title")+
        (active?T100(x+33,268-hh-14,"▼","cv-label"):"");
    });
    body+=T100(380,70,doneSort?"Đã sắp xếp xong: "+arr.join(" < "):
      "So sánh cặp kề nhau: "+arr[j]+" và "+arr[j+1]+(arr[j]>arr[j+1]?" — số lớn hơn, sẽ hoán đổi":" — đúng thứ tự, giữ nguyên"),"cv-label");
    fig.innerHTML=svg100("Sa bàn sắp xếp nổi bọt",body,"Bước: so sánh–hoán đổi từng cặp, số lớn nổi dần về cuối");
    st.set(0,String(comps));st.set(1,String(swaps));
    st.set(2,doneSort?"Đã sắp xếp ✓":"Đang sắp xếp");
    note.className="notice "+(doneSort?"good":"");
    note.innerHTML="<b>Quy tắc:</b> duyệt các cặp kề nhau, cặp nào ngược thứ tự thì hoán đổi. Sau mỗi lượt, phần tử lớn nhất còn lại về đúng chỗ ở cuối.";
  }
  el.appendChild(fig);el.appendChild(st.el);
  el.appendChild(row100(
    btn100("Bước tiếp theo: so sánh một cặp","primary",function(){
      if(doneSort)reset();
      comps++;
      if(arr[j]>arr[j+1]){var t=arr[j];arr[j]=arr[j+1];arr[j+1]=t;swaps++;}
      j++;
      if(j>=arr.length-1-i){j=0;i++;if(i>=arr.length-1)doneSort=true;}
      render();done100(ctx);}),
    btn100("Làm lại từ đầu","",function(){reset();render();})));
  el.appendChild(note);render();
};

/* 9.9 Xưởng mật mã Caesar */
M.caesar=function(el,ctx){
  var shift=slider("Khóa dịch",1,25,3,1,"bước"),word="COSPUTER",fig=fig100("caesar");
  var st=stats([["–","Văn bản gốc"],["–","Bản mã"],["–","Số khóa phải thử khi phá"]]),note=notice("","");
  function enc(s,k){return s.split("").map(function(c){
    return String.fromCharCode((c.charCodeAt(0)-65+k)%26+65);}).join("");}
  function render(){
    var k=+shift.input.value,cipher=enc(word,k),body="";
    for(var i=0;i<26;i++){
      var ang=i/26*Math.PI*2-Math.PI/2;
      var x1=250+Math.cos(ang)*105,y1=175+Math.sin(ang)*105;
      var x2=250+Math.cos(ang)*72,y2=175+Math.sin(ang)*72;
      body+='<text x="'+x1+'" y="'+(y1+5)+'" text-anchor="middle" class="cv-small">'+String.fromCharCode(65+i)+'</text>'+
        '<text x="'+x2+'" y="'+(y2+5)+'" text-anchor="middle" class="cv-small" fill="#d97706">'+String.fromCharCode(65+(i+k)%26)+'</text>';
    }
    body+=T100(250,182,"dịch "+k,"cv-label")+
      box100(450,105,240,62,word,"active","văn bản gốc")+
      box100(450,195,240,62,cipher,"","bản mã");
    fig.innerHTML=svg100("Xưởng mật mã Caesar",body,"Bước: đổi khóa dịch, vòng chữ trong xoay theo; thử phá mã bằng mọi khóa");
    st.set(0,word);st.set(1,cipher);st.set(2,"25 khóa");
    note.className="notice warn";
    note.innerHTML="<b>Chỉ 25 khóa dịch khác 0</b> nên thử hết là phá được ngay. Caesar là trò chơi lịch sử; bảo mật thật (HTTPS, mật khẩu) dùng toán học mạnh hơn nhiều. Mô hình chỉ dịch chữ A–Z không dấu.";
  }
  shift.input.addEventListener("input",function(){render();done100(ctx);});
  el.appendChild(fig);el.appendChild(shift.wrap);el.appendChild(st.el);
  el.appendChild(row100(btn100("Bước tiếp theo: dịch thêm 1","primary",function(){
      var k=+shift.input.value%25+1;shift.input.value=k;shift.out.textContent=k+" bước";
      render();done100(ctx);}),
    btn100("Làm lại từ đầu","",function(){shift.input.value=3;shift.out.textContent="3 bước";render();})));
  el.appendChild(note);render();
};

/* 9.10 Xưởng trang web HTML */
M.htmllab=function(el,ctx){
  var tags=[["h1 — tiêu đề",true],["p — đoạn văn",true],["img — ảnh có alt",false],["button — nút bấm",false]];
  var fig=fig100("htmllab"),st=stats([["–","Thẻ đang dùng"],["–","Ảnh có mô tả alt"],["–","Trang dựng được"]]);
  var note=notice("",""),code=h("pre","c100-code","");
  function render(){
    var body='<rect x="110" y="70" width="540" height="215" rx="18" class="c100-screen"/>'+
      '<rect x="110" y="70" width="540" height="38" rx="18" class="c100-track"/>'+
      '<circle cx="140" cy="89" r="8" fill="#dc2626"/><circle cx="166" cy="89" r="8" fill="#f59e0b"/><circle cx="192" cy="89" r="8" fill="#16a34a"/>'+
      T100(400,96,"trang-cua-em.html","cv-small");
    var y=140,lines=[];
    if(tags[0][1]){body+='<text x="150" y="'+y+'" class="cv-title">Vũ Trụ Máy Tính</text>';y+=42;lines.push("<h1>Vũ Trụ Máy Tính</h1>");}
    if(tags[1][1]){body+='<text x="150" y="'+y+'" class="cv-label">Chào mừng bạn đến khám phá máy tính!</text>';y+=40;lines.push("<p>Chào mừng bạn đến khám phá máy tính!</p>");}
    if(tags[2][1]){body+='<rect x="150" y="'+(y-24)+'" width="150" height="64" rx="12" fill="#0ea5e9"/>'+
      '<circle cx="185" cy="'+(y-2)+'" r="13" fill="#fde68a"/><path d="M150 '+(y+40)+' L205 '+(y+2)+' L245 '+(y+28)+' L272 '+(y+8)+' L300 '+(y+40)+' Z" fill="#16a34a"/>'+
      T100(390,y+14,"alt: “Tranh núi và mặt trời”","cv-small","start");y+=78;
      lines.push('<img src="tranh.png" alt="Tranh núi và mặt trời">');}
    if(tags[3][1]){body+='<rect x="150" y="'+(y-26)+'" width="170" height="48" rx="22" fill="#16a34a"/>'+
      '<text x="235" y="'+(y+5)+'" text-anchor="middle" class="cv-label" fill="#fff">Khám phá ngay</text>';
      lines.push("<button>Khám phá ngay</button>");}
    if(!lines.length)body+=T100(380,190,"Trang trống — bật một thẻ bên dưới","cv-label");
    fig.innerHTML=svg100("Xưởng trang web HTML",body,"Bước: bật/tắt từng thẻ, xem mã HTML và trang dựng ra cùng lúc");
    code.textContent=lines.length?lines.join("\n"):"(chưa có thẻ nào)";
    st.set(0,tags.filter(function(t){return t[1];}).length+" / 4 thẻ");
    st.set(1,tags[2][1]?"Có ✓":"Chưa có ảnh");
    st.set(2,lines.length?"Dựng được ✓":"Trang trống");
    note.className="notice";
    note.innerHTML="<b>HTML mô tả cấu trúc:</b> tiêu đề, đoạn văn, ảnh, nút. Thuộc tính <code>alt</code> mô tả ảnh cho trình đọc màn hình — trang tốt là trang ai cũng dùng được.";
  }
  var controls=h("div","c100-checkrow");
  tags.forEach(function(t,i){
    var btn=btn100((t[1]?"✓ ":"○ ")+t[0],"c100-check"+(t[1]?" on":""),function(){
      t[1]=!t[1];btn.textContent=(t[1]?"✓ ":"○ ")+t[0];
      btn.className="btn c100-check"+(t[1]?" on":"");render();done100(ctx);});
    controls.appendChild(btn);
  });
  el.appendChild(fig);el.appendChild(controls);el.appendChild(code);el.appendChild(st.el);
  el.appendChild(row100(btn100("Bước tiếp theo: bật đủ 4 thẻ","primary",function(){
      tags.forEach(function(t){t[1]=true;});
      controls.querySelectorAll("button").forEach(function(b,i){b.textContent="✓ "+tags[i][0];b.className="btn c100-check on";});
      render();done100(ctx);}),
    btn100("Làm lại từ đầu","",function(){
      tags.forEach(function(t,i){t[1]=i<2;});
      controls.querySelectorAll("button").forEach(function(b,i){b.textContent=(tags[i][1]?"✓ ":"○ ")+tags[i][0];b.className="btn c100-check"+(tags[i][1]?" on":"");});
      render();})));
  el.appendChild(note);render();
};

/* 10.7 Tư thế và mắt khi dùng máy */
M.ergonomics=function(el,ctx){
  var dist=slider("Khoảng cách mắt – màn hình",25,80,50,5,"cm");
  var checks=[["Lưng thẳng, tựa ghế",true],["Chân chạm sàn",false],["Màn hình ngang tầm mắt",false],["Vai thả lỏng",false]];
  var fig=fig100("ergonomics"),st=stats([["–","Khoảng cách"],["–","Tư thế đúng"],["–","Nghỉ mắt 20-20-20"]]),note=notice("","");
  function render(){
    var d=+dist.input.value,okDist=d>=40&&d<=70;
    var mx=300+(d-25)*3.2;
    var body='<path d="M120 285 H680" stroke="var(--border)" stroke-width="6"/>'+
      '<circle cx="215" cy="118" r="26" fill="#fbbf24" stroke="#b45309" stroke-width="3"/>'+
      '<path d="M215 144 L205 215 L265 215 L265 262" fill="none" stroke="#2563eb" stroke-width="13" stroke-linecap="round"/>'+
      '<path d="M210 168 L268 195" stroke="#2563eb" stroke-width="11" stroke-linecap="round"/>'+
      '<path d="M180 150 V262 M180 262 H250" stroke="#64748b" stroke-width="9" stroke-linecap="round"/>'+
      '<rect x="'+mx+'" y="92" width="18" height="105" rx="6" fill="#0ea5e9"/>'+
      '<path d="M'+(mx+9)+' 197 V245 M'+(mx-28)+' 245 H'+(mx+46)+'" stroke="#64748b" stroke-width="8"/>'+
      '<path d="M245 118 H'+mx+'" stroke="'+(okDist?"#16a34a":"#dc2626")+'" stroke-width="4" stroke-dasharray="7 6"/>'+
      T100((245+mx)/2,104,d+" cm","cv-label")+
      '<circle cx="640" cy="105" r="30" fill="#16a34a"/><path d="M640 132 V190" stroke="#92400e" stroke-width="9"/>'+
      T100(640,215,"cây xa ~6 m","cv-small")+
      T100(380,308,okDist?"Khoảng cách hợp lí: khoảng một cánh tay (40–70 cm)":"Chỉnh lại: màn hình nên cách mắt 40–70 cm",
        okDist?"cv-label":"cv-label c100-bad");
    fig.innerHTML=svg100("Tư thế và mắt khi dùng máy",body,
      "Bước: chỉnh khoảng cách màn hình và kiểm tra 4 điểm tư thế");
    var good=checks.filter(function(c){return c[1];}).length;
    st.set(0,d+" cm"+(okDist?" ✓":""));st.set(1,good+" / 4 điểm");
    st.set(2,"20 phút → xa 6 m → 20 giây");
    note.className="notice "+(okDist&&good===4?"good":"warn");
    note.innerHTML="<b>Quy tắc 20-20-20:</b> cứ 20 phút nhìn màn hình, nhìn ra xa khoảng 6 mét trong 20 giây. Ngồi thẳng, chân chạm sàn, màn hình ngang tầm mắt.";
  }
  dist.input.addEventListener("input",function(){render();done100(ctx);});
  var controls=h("div","c100-checkrow");
  checks.forEach(function(c,i){
    var btn=btn100((c[1]?"✓ ":"○ ")+c[0],"c100-check"+(c[1]?" on":""),function(){
      c[1]=!c[1];btn.textContent=(c[1]?"✓ ":"○ ")+c[0];
      btn.className="btn c100-check"+(c[1]?" on":"");render();done100(ctx);});
    controls.appendChild(btn);
  });
  el.appendChild(fig);el.appendChild(dist.wrap);el.appendChild(controls);el.appendChild(st.el);
  el.appendChild(row100(btn100("Bước tiếp theo: chỉnh đúng hết","primary",function(){
      dist.input.value=55;dist.out.textContent="55 cm";
      checks.forEach(function(c){c[1]=true;});
      controls.querySelectorAll("button").forEach(function(b,i){b.textContent="✓ "+checks[i][0];b.className="btn c100-check on";});
      render();done100(ctx);}),
    btn100("Làm lại từ đầu","",function(){
      dist.input.value=50;dist.out.textContent="50 cm";
      checks.forEach(function(c,i){c[1]=i===0;});
      controls.querySelectorAll("button").forEach(function(b,i){b.textContent=(checks[i][1]?"✓ ":"○ ")+checks[i][0];b.className="btn c100-check"+(checks[i][1]?" on":"");});
      render();})));
  el.appendChild(note);render();
};

/* 10.8 Rác thải điện tử */
M.ewaste=function(el,ctx){
  var items=[["Pin hỏng",0],["Điện thoại cũ",0],["Cáp đứt",0],["Giấy vụn",1],["Vỏ chuối",2],["Bàn phím hỏng",0]];
  var bins=["Rác điện tử","Tái chế giấy","Rác hữu cơ"];
  var at=0,placed=[null,null,null,null,null,null],fig=fig100("ewaste");
  var st=stats([["–","Món đang phân loại"],["–","Đúng"],["–","Còn lại"]]),note=notice("","");
  function correct(){return placed.filter(function(p,i){return p===items[i][1];}).length;}
  function render(){
    var body="";
    bins.forEach(function(b,i){
      var x=90+i*215;
      body+='<path d="M'+x+' 150 H'+(x+180)+' L'+(x+162)+' 272 H'+(x+18)+' Z" class="c100-bin bin'+i+'"/>'+
        T100(x+90,138,b,"cv-label");
      var inside=items.filter(function(_,k){return placed[k]===i;});
      inside.forEach(function(it,k){body+=T100(x+90,192+k*28,it[0],"cv-small");});
    });
    body+=T100(380,92,at<items.length?"Món tiếp theo: "+items[at][0]+" — bỏ vào thùng nào?":
      "Phân loại xong: đúng "+correct()+" / "+items.length+" món","cv-title");
    fig.innerHTML=svg100("Rác thải điện tử",body,"Bước: chọn thùng cho từng món, pin và thiết bị đi đường riêng");
    st.set(0,at<items.length?items[at][0]:"đã xong");
    st.set(1,correct()+" món đúng");
    st.set(2,(items.length-at)+" món");
    note.className="notice "+(at>=items.length&&correct()===items.length?"good":"");
    note.innerHTML="<b>Rác điện tử</b> (pin, điện thoại, cáp, bàn phím) chứa chất nguy hại và vật liệu quý: đưa tới điểm thu gom riêng, không bỏ chung rác thường, không đốt.";
  }
  el.appendChild(fig);el.appendChild(st.el);
  var binRow=row100.apply(null,bins.map(function(b,i){
    return btn100("Bỏ vào: "+b,i===0?"primary":"",function(){
      if(at>=items.length)return;
      placed[at]=i;at++;render();done100(ctx);});
  }));
  el.appendChild(binRow);
  el.appendChild(row100(btn100("Bước tiếp theo: phân loại đúng món này","primary",function(){
      if(at>=items.length){at=0;placed=[null,null,null,null,null,null];}
      placed[at]=items[at][1];at++;render();done100(ctx);}),
    btn100("Làm lại từ đầu","",function(){at=0;placed=[null,null,null,null,null,null];render();})));
  el.appendChild(note);render();
};

/* 10.9 Máy tính lượng tử và qubit */
M.qubit=function(el,ctx){
  var prob=slider("Xác suất đo được 1",0,100,70,5,"%");
  var trials=0,ones=0,last=null,fig=fig100("qubit");
  var st=stats([["–","P(đo được 1)"],["–","Số lần đo"],["–","Tỉ lệ ra 1 thực tế"]]),note=notice("","");
  function render(){
    var p=+prob.input.value/100,ang=Math.acos(1-2*p);
    var ex=230+Math.sin(ang)*95,ey=175-Math.cos(ang)*95;
    var body='<circle cx="230" cy="175" r="105" class="c100-qubit"/>'+
      '<line x1="125" y1="175" x2="335" y2="175" stroke="var(--border)" stroke-width="3"/>'+
      '<line x1="230" y1="70" x2="230" y2="280" stroke="var(--border)" stroke-width="3"/>'+
      '<line x1="230" y1="175" x2="'+ex+'" y2="'+ey+'" stroke="#7c3aed" stroke-width="7" stroke-linecap="round"/>'+
      '<circle cx="'+ex+'" cy="'+ey+'" r="11" fill="#7c3aed"/>'+
      T100(230,58,"|0⟩","cv-label")+T100(230,308,"|1⟩","cv-label")+
      '<rect x="430" y="105" width="240" height="34" rx="17" class="c100-track"/>'+
      '<rect x="430" y="105" width="'+(240*p)+'" height="34" rx="17" fill="#7c3aed"/>'+
      T100(550,96,"P(1) = "+Math.round(p*100)+"%","cv-label")+
      '<rect x="430" y="185" width="240" height="34" rx="17" class="c100-track"/>'+
      '<rect x="430" y="185" width="'+(trials?240*ones/trials:0)+'" height="34" rx="17" fill="#16a34a"/>'+
      T100(550,176,"Tỉ lệ đo ra 1: "+(trials?Math.round(ones/trials*100)+"% ("+ones+"/"+trials+")":"chưa đo"),"cv-label")+
      T100(550,262,last==null?"Bấm đo để xem kết quả từng lần":"Lần đo vừa rồi: "+last,"cv-title");
    fig.innerHTML=svg100("Máy tính lượng tử và qubit",body,
      "Bước: đặt xác suất rồi đo nhiều lần, tỉ lệ thực tế tiến gần xác suất");
    st.set(0,Math.round(p*100)+"%");st.set(1,trials+" lần");
    st.set(2,trials?Math.round(ones/trials*100)+"%":"–");
    note.className="notice";
    note.innerHTML="<b>Mô hình rút gọn:</b> mũi tên trên hình cầu quyết định xác suất đo; mỗi lần đo chỉ cho 0 hoặc 1. Máy lượng tử mạnh ở một số bài toán đặc biệt, không nhanh hơn ở mọi việc.";
  }
  prob.input.addEventListener("input",function(){trials=0;ones=0;last=null;render();});
  el.appendChild(fig);el.appendChild(prob.wrap);el.appendChild(st.el);
  el.appendChild(row100(
    btn100("Bước tiếp theo: đo qubit","primary",function(){
      var p=+prob.input.value/100;
      last=Math.random()<p?1:0;trials++;ones+=last;render();done100(ctx);}),
    btn100("Đo 20 lần","",function(){
      var p=+prob.input.value/100;
      for(var i=0;i<20;i++){last=Math.random()<p?1:0;trials++;ones+=last;}
      render();done100(ctx);}),
    btn100("Làm lại từ đầu","",function(){trials=0;ones=0;last=null;render();})));
  el.appendChild(note);render();
};

/* 10.10 Tự học công nghệ an toàn */
M.selflearn=function(el,ctx){
  var steps=[["Chọn nguồn tin cậy",false],["Thử nghiệm nhỏ, an toàn",false],
    ["Ghi chép kết quả",false],["Hỏi người lớn khi bí",false]];
  var fig=fig100("selflearn"),st=stats([["–","Điểm kế hoạch"],["–","Đánh giá"],["–","Bước tiếp theo"]]),note=notice("","");
  function score(){return steps.filter(function(s){return s[1];}).length;}
  function render(){
    var body="";
    steps.forEach(function(s,i){
      var x=120+i*175;
      if(i<3)body+=wire100("M"+(x+52)+" 165 H"+(x+123),s[1]);
      body+='<circle cx="'+x+'" cy="165" r="50" fill="'+(s[1]?"#16a34a":"var(--surface2)")+'" stroke="#16a34a" stroke-width="4"/>'+
        '<text x="'+x+'" y="176" text-anchor="middle" class="cv-title" fill="'+(s[1]?"#fff":"var(--text)")+'">'+(s[1]?"✓":(i+1))+'</text>'+
        T100(x,242,s[0],"cv-small");
    });
    body+=T100(380,92,"Kế hoạch tự học công nghệ của em","cv-title");
    fig.innerHTML=svg100("Tự học công nghệ an toàn",body,
      "Bước: hoàn thành 4 chặng của kế hoạch tự học");
    var s=score();
    st.set(0,s+" / 4");
    st.set(1,s===4?"Kế hoạch vững ✓":s>=2?"Đang hình thành":"Mới bắt đầu");
    st.set(2,s<4?steps.filter(function(x){return !x[1];})[0][0]:"Bắt đầu học thôi!");
    note.className="notice "+(s===4?"good":"");
    note.innerHTML="<b>Tự học giỏi</b> là biết chọn nguồn tin cậy, thử nhỏ an toàn, ghi chép để nhớ lâu và hỏi người lớn khi gặp việc liên quan điện, tài khoản hay tiền bạc.";
  }
  var controls=h("div","c100-checkrow");
  steps.forEach(function(s,i){
    var btn=btn100("○ "+s[0],"c100-check",function(){
      s[1]=!s[1];btn.textContent=(s[1]?"✓ ":"○ ")+s[0];
      btn.className="btn c100-check"+(s[1]?" on":"");render();done100(ctx);});
    controls.appendChild(btn);
  });
  el.appendChild(fig);el.appendChild(controls);el.appendChild(st.el);
  el.appendChild(row100(btn100("Bước tiếp theo: hoàn thành chặng kế","primary",function(){
      var next=steps.filter(function(s){return !s[1];})[0];
      if(!next){steps.forEach(function(s){s[1]=false;});}
      else next[1]=true;
      controls.querySelectorAll("button").forEach(function(b,i){
        b.textContent=(steps[i][1]?"✓ ":"○ ")+steps[i][0];
        b.className="btn c100-check"+(steps[i][1]?" on":"");});
      render();done100(ctx);}),
    btn100("Làm lại từ đầu","",function(){
      steps.forEach(function(s){s[1]=false;});
      controls.querySelectorAll("button").forEach(function(b,i){b.textContent="○ "+steps[i][0];b.className="btn c100-check";});
      render();})));
  el.appendChild(note);render();
};

/* ---------- Hình trạng thái thật cho các nút còn thẻ quy trình chữ ----------
   Mỗi cảnh SVG đổi theo trạng thái thật của mô hình: lựa chọn đang bật,
   bước đang chạy, thanh kéo, số liệu đọc ra và thông báo kết quả. */
var VIS={
compress:["pipeline","Nén dữ liệu",["Dữ liệu gốc","Đếm lần lặp","Gói nén","Giải nén"]],
cpu:["chip","Chu trình CPU",["Lấy lệnh","Giải mã","Thực thi","Ghi kết quả"]],
build:["assembly","Lắp máy cân bằng",["CPU","RAM","Ổ cứng","GPU","Nhu cầu"]],
boot:["pipeline","Khởi động máy",["Bật nguồn","Tự kiểm tra","Nạp hệ điều hành","Màn hình chính"]],
files:["folders","Tệp và thư mục",["Bài làm","Ảnh lớp","Âm nhạc","Thùng rác"]],
errors:["alert","Đọc thông báo lỗi",["Thông báo","Nguyên nhân","Cách xử lí","Kiểm tra lại"]],
shutdown:["powerstate","Lưu trước khi tắt",["Đang vẽ","Lưu vào ổ cứng","Ngủ / Tắt","An toàn"]],
diagnose:["diagnose","Trạm chẩn đoán",["Dấu hiệu","Kiểm tra","Nguyên nhân","Khắc phục","Thử lại"]],
network:["network","Mạng lớp học",["Máy học sinh","Bộ chuyển mạch","Máy in","Internet"]],
packets:["packets","Gói tin đi qua mạng",["Chia gói","Tuyến chính","Tuyến dự phòng","Ghép lại"]],
dns:["dns","DNS tra địa chỉ",["Tên trang","Máy tra cứu","Máy chủ tên miền","Địa chỉ IP"]],
webserver:["server","Trình duyệt và máy chủ",["Trình duyệt","Yêu cầu","Máy chủ","Trang web"]],
cloudmail:["cloud","Thư và đám mây",["Máy của em","Máy chủ thư","Đám mây","Thiết bị khác"]],
wifi:["wifi","Sóng Wi-Fi",["Bộ phát","Sóng radio","Tường chắn","Máy nhận"]],
phishing:["shield","Nhận diện thư giả",["Người gửi","Nội dung","Liên kết","Quyết định"]],
backup:["backup","Sao lưu 3 nơi",["Trên máy","USB","Đám mây","Khôi phục"]],
footprint:["trail","Dấu chân số",["Đăng bài","Ảnh và vị trí","Người xem","Dấu vết còn lại"]],
civility:["chat","Ứng xử văn minh",["Đọc kĩ","Nghĩ trước","Viết lịch sự","Báo người lớn"]],
power:["gauge","Nguồn điện",["Ổ cắm","Bộ nguồn","Bo mạch","Linh kiện"]],
transistor:["transistor","Transistor đóng mở",["Cực nguồn","Kênh dẫn","Cổng điều khiển","Cực máng"]],
battery:["gauge","Pin và an toàn",["Pin","Mức điện","Nhiệt độ","Sạc an toàn"]],
thermal:["gauge","Tản nhiệt",["Chip nóng","Tản nhiệt","Quạt","Khí mát"]],
apps:["apps","Ứng dụng",["Biểu tượng","Mở ứng dụng","Cửa sổ","Đóng ứng dụng"]],
browser:["browser","Trình duyệt web",["Địa chỉ","Tải trang","Hiển thị","Tương tác"]],
ui:["ui","Giao diện người dùng",["Nút bấm","Thanh kéo","Công tắc","Phản hồi"]],
testing:["checklist","Kiểm thử chương trình",["Trường hợp thử","Chạy thử","So kết quả","Sửa lỗi"]],
license:["scale","Bản quyền phần mềm",["Tác giả","Giấy phép","Người dùng","Chia sẻ đúng luật"]],
lifecycle:["cycle","Vòng đời chương trình",["Ý tưởng","Viết mã","Kiểm thử","Cập nhật"]],
mldat:["ai","Máy học từ dữ liệu",["Dữ liệu","Mẫu","Mô hình","Dự đoán"]],
training:["ai","Huấn luyện mô hình",["Ví dụ","Đo sai số","Điều chỉnh","Kiểm tra"]],
recognition:["vision","Nhận diện",["Hình / tiếng","Đặc trưng","So mẫu","Kết quả"]],
aiwrong:["alert","AI có thể sai",["Câu trả lời","Kiểm chứng","Nguồn tin cậy","Sửa lại"]],
airesponsibility:["shield","Trách nhiệm con người",["AI gợi ý","Con người kiểm","Quyết định","Chịu trách nhiệm"]],
aiclass:["classroom","AI trong lớp học",["Học sinh","AI hỗ trợ","Giáo viên","Bài làm của em"]],
optimize:["config","Tối ưu cấu hình",["Nhu cầu","Linh kiện + GPU","Ngân sách","Điểm nghẽn"]],
project:["roadmap","Dự án cuối kì",["Kế hoạch","Làm sản phẩm","Thử nghiệm","Trình bày"]],
engineer:["diagnose","Thử thách kỹ sư nhí",["Quan sát","Giả thuyết","Thử sửa","Kết luận"]],
glossary:["book","Từ điển thuật ngữ",["Thuật ngữ","Định nghĩa","Ví dụ","Ghi nhớ"]],
history:["timeline","Lịch sử máy tính",["Bàn tính cổ","Máy cơ học","1940 máy điện tử","1947 transistor","1980 máy cá nhân","2000 Internet và AI"]],
people:["people","Nhân vật công nghệ",["Nhà phát minh","Lập trình viên","Kĩ sư","Giáo viên"]],
teacher:["dashboard","Tài liệu giáo viên",["Bài học","Mô hình","Câu hỏi","Đánh giá"]],
envocab:["cards","Thuật ngữ Anh – Việt",["English","Nghĩa Việt","Ví dụ","Luyện nhớ"]]
};
function cvEsc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function cvWrap(s,max){var words=String(s).split(/\s+/),lines=[""],i=0;words.forEach(function(w){if((lines[i]+" "+w).trim().length>max&&lines[i]){i++;lines[i]=w;}else lines[i]=(lines[i]+" "+w).trim();});return lines.slice(0,2);}
function cvText(x,y,s,cls,anchor){return cvWrap(s,16).map(function(l,i){return '<text x="'+x+'" y="'+(y+i*17)+'" text-anchor="'+(anchor||"middle")+'" class="'+cls+'">'+cvEsc(l)+'</text>';}).join("");}
function cvState(mount,n){
  var seg=mount.querySelector(".seg button.on"), segBtns=mount.querySelectorAll(".seg button");
  var segIdx=seg?Array.prototype.indexOf.call(segBtns,seg):-1;
  var steps=mount.querySelectorAll(".step"), stepIdx=-1, done=0;
  steps.forEach(function(s,i){if(s.classList.contains("active"))stepIdx=i;if(s.classList.contains("done"))done++;});
  var flow=mount.querySelectorAll(".flownode"), flowIdx=-1, flowBad=false, flowWarn=false, flowStates=[];
  flow.forEach(function(s,i){flowStates.push(s.classList.contains("bad")?"bad":s.classList.contains("warn")?"warn":s.classList.contains("ok")?"done":"");if(s.classList.contains("ok")||s.classList.contains("warn")||s.classList.contains("bad"))flowIdx=i;if(s.classList.contains("bad"))flowBad=true;if(s.classList.contains("warn"))flowWarn=true;});
  var range=mount.querySelector('input[type="range"]'), pct=null, rangeTxt="";
  if(range){var mn=+range.min||0,mx=+range.max||100;pct=mx>mn?Math.round((+range.value-mn)/(mx-mn)*100):0;var out=range.parentElement&&range.parentElement.querySelector("output");rangeTxt=out?out.textContent:range.value;}
  var stats=[];mount.querySelectorAll(".readout .stat").forEach(function(s){var b=s.querySelector("b"),sp=s.querySelector("span");if(b&&sp)stats.push(sp.textContent+": "+b.textContent);});
  var notices=mount.querySelectorAll(".notice"), note=notices.length?notices[notices.length-1]:null;
  var noteTxt=note?note.textContent.trim().replace(/\s+/g," "):"";
  var onBtns=mount.querySelectorAll("button.on,.switch.on,.folderbtn.on,.opt.right");
  var active=stepIdx>=0?stepIdx:(flowIdx>=0?flowIdx:(segIdx>=0?segIdx:(pct!=null?Math.round(pct/100*(n-1)):Math.min(onBtns.length,n-1))));
  if(done>=n)active=n-1;
  var status=flowBad||(note&&note.classList.contains("bad"))?"bad":(flowWarn||(note&&note.classList.contains("warn"))?"warn":"good");
  var caption=(seg?seg.textContent.trim():"")+(rangeTxt?" · "+rangeTxt:"")+(stats.length?" · "+stats.slice(0,2).join(" · "):"");
  if(!caption)caption=noteTxt;
  if(caption.length>104)caption=caption.slice(0,101)+"…";
  caption=caption.replace(/^\s*·\s*/,"");
  return {active:Math.max(0,Math.min(n-1,active)),done:done,pct:pct,status:status,caption:caption,note:noteTxt,flowStates:flowStates,stats:stats};
}
function cvNode(x,y,r,label,state,sub){
  var cls="cv-node "+state;
  return '<g class="'+cls+'"><circle cx="'+x+'" cy="'+y+'" r="'+r+'"/><circle class="cv-core" cx="'+x+'" cy="'+y+'" r="'+Math.max(7,r*0.34)+'"/>'+
    cvText(x,y+r+22,label,"cv-label")+(sub?'<text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" class="cv-num">'+cvEsc(sub)+'</text>':"")+"</g>";
}
function cvScene(key,mount){
  var cfg=VIS[key],kind=cfg[0],title=cfg[1],labels=cfg[2],st=cvState(mount,labels.length);
  var W=760,H=330,body="",i,x,y;
  function stateAt(idx){if(st.flowStates.length===labels.length&&st.flowStates[idx])return st.flowStates[idx];return idx<st.active||idx<st.done?"done":(idx===st.active?(st.status==="bad"?"bad":st.status==="warn"?"warn":"active"):"");}
  body+='<rect class="cv-bg" x="8" y="8" width="744" height="314" rx="26"/>';
  body+='<text x="34" y="42" class="cv-title">'+cvEsc(title)+'</text>';
  body+='<text x="726" y="42" text-anchor="end" class="cv-step">Bước '+(st.active+1)+' / '+labels.length+'</text>';
  if(kind==="transistor"){
    var on=/Mở \(1\)|Điện áp cổng: Bật|kênh dẫn mở/i.test(st.stats.join(" ")+" "+st.note+" "+mount.textContent), electrons="";
    for(i=0;i<7;i++)electrons+='<circle class="cv-electron'+(on?" on":"")+'" cx="'+(205+i*58)+'" cy="'+(196-(i%2)*18)+'" r="9"/>';
    body+='<rect class="cv-slab" x="120" y="205" width="520" height="58" rx="14"/>'+
      '<rect class="cv-contact" x="120" y="150" width="130" height="72" rx="12"/><rect class="cv-contact" x="510" y="150" width="130" height="72" rx="12"/>'+
      '<rect class="cv-gate '+(on?"on":"")+'" x="315" y="92" width="130" height="58" rx="12"/><rect class="cv-insulator" x="315" y="150" width="130" height="16"/>'+
      '<path class="cv-channel '+(on?"on":"")+'" d="M250 196 H510"/>'+electrons+
      cvText(185,244,"Cực nguồn","cv-label")+cvText(575,244,"Cực máng","cv-label")+
      cvText(380,126,"Cổng "+(on?"có điện":"chưa có điện"),"cv-label")+
      '<text x="380" y="292" text-anchor="middle" class="cv-caption">'+cvEsc(on?"Kênh mở: electron đi qua, transistor bật (1)":"Kênh đóng: dòng bị chặn, transistor tắt (0)")+'</text>';
  }else if(kind==="network"||kind==="packets"||kind==="cloud"||kind==="server"||kind==="backup"){
    var cx=380,cy=158,pts=[[150,105],[150,225],[610,105],[610,225],[380,245]];
    pts.forEach(function(p,idx){body+='<path class="cv-link '+(idx<=st.active?"on":"")+'" d="M'+cx+' '+cy+' L'+p[0]+' '+p[1]+'"/>';});
    body+='<g class="cv-hub"><rect x="315" y="112" width="130" height="92" rx="20"/><circle cx="352" cy="145" r="9"/><circle cx="380" cy="145" r="9"/><circle cx="408" cy="145" r="9"/><text x="380" y="185" text-anchor="middle" class="cv-hubtext">'+cvEsc(kind==="cloud"?"ĐÁM MÂY":kind==="backup"?"BẢN SAO":"TRUNG TÂM")+'</text></g>';
    labels.forEach(function(l,idx){var p=pts[idx%pts.length];body+=cvNode(p[0],p[1],34,l,stateAt(idx),String(idx+1));});
    if(kind==="packets")for(i=0;i<4;i++)body+='<rect class="cv-packet" x="'+(235+i*72)+'" y="'+(128+(i%2)*42)+'" width="34" height="24" rx="6"/>';
  }else if(kind==="dns"){
    var xs=[120,300,480,650];
    for(i=0;i<3;i++)body+='<path class="cv-link '+(i<st.active?"on":"")+'" d="M'+(xs[i]+48)+' 150 H'+(xs[i+1]-48)+'"/><path class="cv-arrow '+(i<st.active?"on":"")+'" d="M'+(xs[i+1]-58)+' 140 L'+(xs[i+1]-42)+' 150 L'+(xs[i+1]-58)+' 160 Z"/>';
    labels.forEach(function(l,idx){body+='<g class="cv-server '+stateAt(idx)+'"><rect x="'+(xs[idx]-52)+'" y="92" width="104" height="116" rx="16"/><circle cx="'+xs[idx]+'" cy="126" r="13"/><path d="M'+(xs[idx]-30)+' 160 H'+(xs[idx]+30)+' M'+(xs[idx]-30)+' 180 H'+(xs[idx]+30)+'"/></g>'+cvText(xs[idx],238,l,"cv-label");});
    body+='<text x="380" y="292" text-anchor="middle" class="cv-caption">Tên dễ nhớ → địa chỉ IP máy dùng để kết nối</text>';
  }else if(kind==="ui"||kind==="browser"||kind==="apps"||kind==="folders"||kind==="dashboard"||kind==="assembly"||kind==="config"){
    body+='<g class="cv-window"><rect x="120" y="64" width="520" height="205" rx="22"/><path d="M120 108 H640"/><circle cx="152" cy="86" r="8"/><circle cx="180" cy="86" r="8"/><circle cx="208" cy="86" r="8"/></g>';
    body+='<rect class="cv-sidebar" x="142" y="126" width="118" height="122" rx="14"/>';
    labels.forEach(function(l,idx){
      var yy=140+idx*27;
      body+='<g class="cv-control '+stateAt(idx)+'"><rect x="286" y="'+(yy-16)+'" width="300" height="24" rx="12"/><circle cx="'+(312+(((idx===st.active&&st.pct!=null)?st.pct:(idx===st.active?78:22))/100)*240)+'" cy="'+yy+'" r="10"/></g>'+cvText(201,yy+5,l,"cv-small");
    });
    if(kind==="ui")body+='<text x="380" y="296" text-anchor="middle" class="cv-caption">Điều khiển đang chọn sáng lên và có phản hồi ngay</text>';
  }else if(kind==="timeline"){
    body+='<path class="cv-timeline" d="M70 178 H690"/>';
    labels.forEach(function(l,idx){x=78+idx*(604/Math.max(1,labels.length-1));y=idx%2?112:238;body+='<path class="cv-link '+(idx<=st.active?"on":"")+'" d="M'+x+' 178 V'+(idx%2?140:214)+'"/>'+cvNode(x,178,25,"",stateAt(idx),String(idx+1))+cvText(x,y,l,"cv-label");});
  }else if(kind==="gauge"){
    var pct=st.pct!=null?st.pct:Math.round((st.active+1)/labels.length*100);
    body+='<path class="cv-gauge-bg" d="M190 238 A205 205 0 0 1 570 238"/><path class="cv-gauge '+st.status+'" d="M190 238 A205 205 0 0 1 570 238" stroke-dasharray="'+(pct*6.44)+' 644"/>'+
      '<text x="380" y="205" text-anchor="middle" class="cv-big">'+pct+'%</text>'+cvText(380,240,labels[st.active],"cv-label");
    labels.forEach(function(l,idx){body+=cvNode(130+idx*167,292,17,l,stateAt(idx),String(idx+1));});
  }else if(kind==="ai"||kind==="vision"){
    var cols=[[150,105],[150,225],[380,82],[380,165],[380,248],[610,165]];
    [[0,2],[0,3],[1,3],[1,4],[2,5],[3,5],[4,5]].forEach(function(e,idx){body+='<path class="cv-link '+(idx<=st.active*2?"on":"")+'" d="M'+cols[e[0]][0]+' '+cols[e[0]][1]+' L'+cols[e[1]][0]+' '+cols[e[1]][1]+'"/>';});
    cols.forEach(function(p,idx){body+=cvNode(p[0],p[1],idx===5?38:27,idx<labels.length?labels[idx]:"",stateAt(Math.min(idx,labels.length-1)),idx<labels.length?String(idx+1):"");});
  }else if(kind==="wifi"){
    for(i=0;i<4;i++)body+='<path class="cv-wave '+(i<=st.active?"on":"")+'" d="M'+(205-i*34)+' '+(205-i*28)+' A '+(70+i*42)+' '+(70+i*42)+' 0 0 1 '+(345+i*34)+' '+(205-i*28)+'"/>';
    body+=cvNode(275,218,36,labels[0],stateAt(0),"Wi-Fi")+cvNode(610,218,38,labels[3],stateAt(3),"Máy");
    body+='<rect class="cv-wall" x="448" y="92" width="28" height="170" rx="8"/>'+cvText(462,292,labels[2],"cv-label");
  }else if(kind==="shield"||kind==="alert"||kind==="chat"||kind==="trail"||kind==="classroom"||kind==="people"||kind==="book"||kind==="cards"||kind==="scale"){
    labels.forEach(function(l,idx){x=118+idx*(524/Math.max(1,labels.length-1));body+='<g class="cv-card '+stateAt(idx)+'"><rect x="'+(x-62)+'" y="92" width="124" height="132" rx="20"/><circle cx="'+x+'" cy="132" r="24"/><path d="M'+(x-34)+' 188 H'+(x+34)+' M'+(x-24)+' 205 H'+(x+24)+'"/></g>'+cvText(x,252,l,"cv-label");if(idx<labels.length-1)body+='<path class="cv-link '+(idx<st.active?"on":"")+'" d="M'+(x+64)+' 158 H'+(x+524/Math.max(1,labels.length-1)-64)+'"/>';});
    if(kind==="shield")body+='<path class="cv-shield" d="M380 74 L430 94 V145 C430 190 408 214 380 228 C352 214 330 190 330 145 V94 Z"/>';
  }else{
    /* pipeline, chip, checklist, cycle, roadmap, diagnose, powerstate */
    var n=labels.length;
    for(i=0;i<n-1;i++){x=104+i*(552/(n-1));body+='<path class="cv-link '+(i<st.active?"on":"")+'" d="M'+(x+44)+' 158 H'+(x+552/(n-1)-44)+'"/><path class="cv-arrow '+(i<st.active?"on":"")+'" d="M'+(x+552/(n-1)-54)+' 148 L'+(x+552/(n-1)-38)+' 158 L'+(x+552/(n-1)-54)+' 168 Z"/>';}
    labels.forEach(function(l,idx){x=104+idx*(552/(n-1));body+=cvNode(x,158,42,l,stateAt(idx),String(idx+1));});
    if(kind==="chip")body+='<rect class="cv-chip" x="300" y="72" width="160" height="172" rx="24"/>';
    if(kind==="checklist")labels.forEach(function(l,idx){x=104+idx*(552/(n-1));if(idx<=st.active)body+='<path class="cv-check" d="M'+(x-16)+' 158 L'+(x-4)+' 170 L'+(x+20)+' 140"/>';});
  }
  if(kind!=="transistor"&&kind!=="dns"&&kind!=="ui")
    body+='<text x="380" y="314" text-anchor="middle" class="cv-caption">'+cvEsc(st.caption)+'</text>';
  return '<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+cvEsc(title+" — "+st.caption)+'">'+body+'</svg>';
}
Object.keys(VIS).forEach(function(key){
  var original=M[key]; if(!original)return;
  M[key]=function(el,ctx){
    original(el,ctx);
    var fig=h("figure","cos-visual"); fig.dataset.visual=key;
    el.insertBefore(fig,el.firstChild);
    var timer=null;
    function update(){fig.innerHTML=cvScene(key,el);}
    update();
    function queue(){clearTimeout(timer);timer=setTimeout(update,35);}
    el.addEventListener("click",queue,true);
    el.addEventListener("input",queue,true);
    el.addEventListener("change",queue,true);
    if(window.MutationObserver){
      var obs=new MutationObserver(function(records){
        if(records.some(function(r){return !(r.target.closest&&r.target.closest(".cos-visual"));}))queue();
      });
      obs.observe(el,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["class","disabled","style"]});
    }
  };
});
window.COS_VISUAL_KEYS=Object.keys(VIS);

window.COS_MODELS=M;
})();
