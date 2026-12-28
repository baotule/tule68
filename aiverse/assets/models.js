/* AIVERSE — mô hình tương tác từng nút (chạy offline, không fetch) */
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

/* ---------- Miền 1–2 ---------- */
/* AIVERSE miền 1-2 — mô hình tương tác (offline, không fetch, không emoji) */
/* 1.1 AI là gì? */
M.ailaigi = function(el, ctx){
  var items=[
    ["Máy tính cộng 25 + 17 ra 42",0,"Chỉ làm đúng phép tính đã định sẵn."],
    ["Điện thoại gợi ý video giống video em hay xem",1,"Học từ thói quen xem của em rồi đoán video em thích."],
    ["Đèn bật khi em gạt công tắc",0,"Chỉ đóng mở mạch điện, không học gì cả."],
    ["Máy ảnh tự nhận ra khuôn mặt mẹ",1,"Học từ nhiều ảnh khuôn mặt để nhận ra người quen."],
    ["Đồng hồ báo thức kêu lúc 6 giờ",0,"Chỉ kêu đúng giờ đã hẹn trước."],
    ["Ứng dụng dịch câu tiếng Anh sang tiếng Việt",1,"Học từ hàng triệu cặp câu để đoán bản dịch."]];
  var stage=h("div","stage"); var done=0,score=0;
  var st=stats([["0 / 6","Đã phân loại"],["0","Đúng"]]);
  stage.appendChild(h("p",null,"<b>Bấm chọn</b> từng việc: đó là <b>AI</b> hay <b>chương trình thường</b>?"));
  items.forEach(function(it){
    var row=h("div",null); row.style.cssText="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:8px 0;padding:10px;border:1px solid var(--border);border-radius:12px;background:var(--surface2)";
    var lab=h("span",null,it[0]); lab.style.cssText="flex:1;min-width:180px";
    var fb=h("span",null,""); fb.style.cssText="flex-basis:100%;color:var(--muted);font-size:.92em";
    row.appendChild(lab);
    ["Chương trình thường","AI"].forEach(function(name,idx){
      var b=h("button","btn",name);
      b.addEventListener("click",function(){
        if(row.dataset.done)return; row.dataset.done=1; done++;
        var ok=idx===it[1]; if(ok)score++;
        row.style.borderColor=ok?"var(--accent)":"#dc2626";
        fb.innerHTML=(ok?"<b>Đúng.</b> ":"<b>Chưa đúng.</b> ")+it[2];
        st.set(0,done+" / 6"); st.set(1,score);
        if(done===6){ note.innerHTML="Em đúng <b>"+score+"/6</b>. AI là chương trình <b>học từ ví dụ</b> để đoán việc mới; chương trình thường chỉ làm đúng lệnh cứng.";
          if(ctx&&ctx.onDone)ctx.onDone(); }
      });
      row.appendChild(b);
    });
    row.appendChild(fb); stage.appendChild(row);
  });
  var note=notice("","Mẹo nhận biết: việc nào máy phải <b>học từ ví dụ</b> rồi tự đoán, việc đó có AI.");
  el.appendChild(stage); el.appendChild(st.el); el.appendChild(note);
};

/* 1.2 AI khác chương trình thường */
M.aikhac = function(el, ctx){
  var pets=[
    ["Mèo tai nhọn, kêu meo meo",1,1],["Chó tai nhọn, sủa gâu gâu",0,0],
    ["Mèo tai cụp, kêu meo meo",1,1],["Chó tai cụp, sủa gâu gâu",0,0]];
  var stage=h("div","stage"); var cur=0;
  var st=stats([["—","Luật cứng đoán"],["—","AI học từ ảnh đoán"]]);
  var bLaw=bar("Luật cứng: tai nhọn là mèo"), bAi=bar("AI học từ nhiều ảnh");
  var lawRight=0,aiRight=0,seen=0;
  var card=h("div",null); card.style.cssText="padding:16px;border:2px solid var(--accent);border-radius:14px;background:var(--surface2);font-size:1.1em;text-align:center;margin:10px 0";
  var fb=h("p",null,"Bấm nút để đưa từng con vật vào thử cả hai cách.");
  function show(){ card.textContent=cur<pets.length?("Con vật tiếp theo: "+pets[cur][0]):"Đã thử hết 4 con vật."; }
  var btn=h("button","btn","Đưa con vật vào thử");
  btn.addEventListener("click",function(){
    if(cur>=pets.length)return;
    var p=pets[cur]; seen++;
    var lawGuess=p[0].indexOf("tai nhọn")>=0?1:0;
    var aiGuess=p[1];
    if(lawGuess===p[1])lawRight++; if(aiGuess===p[1])aiRight++;
    st.set(0,(lawGuess?"Mèo":"Chó")+(lawGuess===p[1]?" (đúng)":" (sai)"));
    st.set(1,(aiGuess?"Mèo":"Chó")+" (đúng)");
    bLaw.set(Math.round(lawRight/seen*100),lawRight+"/"+seen+" đúng");
    bAi.set(Math.round(aiRight/seen*100),aiRight+"/"+seen+" đúng");
    fb.innerHTML=lawGuess===p[1]?"Luật cứng đoán đúng lần này.":"<b>Luật cứng đoán sai!</b> Nó chỉ nhìn tai, không biết nghe tiếng kêu. AI học từ nhiều ảnh nên xét nhiều đặc điểm cùng lúc.";
    cur++; show();
    if(cur>=pets.length){ btn.textContent="Đã thử xong"; btn.disabled=true;
      note.innerHTML="Kết luận: chương trình thường <b>giữ nguyên luật người viết</b> nên gặp trường hợp lạ là sai. AI <b>học mẫu từ ví dụ</b> nên đoán được cả trường hợp mới.";
      if(ctx&&ctx.onDone)ctx.onDone(); }
  });
  stage.appendChild(h("p",null,"Chương trình thường được dặn: <b>tai nhọn là mèo, tai cụp là chó</b>. AI thì học từ hàng nghìn ảnh mèo và chó."));
  stage.appendChild(card); stage.appendChild(btn); stage.appendChild(fb);
  var note=notice("","Hãy thử đủ 4 con vật rồi so hai thanh kết quả.");
  el.appendChild(stage); el.appendChild(st.el); el.appendChild(bLaw.el); el.appendChild(bAi.el); el.appendChild(note); show();
};

/* 1.3 AI quanh em mỗi ngày */
M.aiquanhem = function(el, ctx){
  var times=[
    ["Buổi sáng",["Điện thoại mở khóa bằng khuôn mặt của mẹ","Ứng dụng gợi ý bài hát em thích","Máy ảnh tự làm nét khuôn mặt khi chụp"]],
    ["Ở trường",["Ứng dụng dịch một từ tiếng Anh","Phần mềm gợi ý bài tập vừa sức em","Máy tính bảng nhận ra chữ viết tay của thầy"]],
    ["Buổi tối",["Video gợi ý đúng chủ đề em hay xem","Trợ lí giọng nói đặt lời nhắc học bài","Ảnh chụp được tự xếp vào album gia đình"]]];
  var stage=h("div","stage"); var found={}; var total=9;
  var st=stats([["0 / 9","Việc AI em đã tìm thấy"]]);
  var list=h("div",null);
  var note=notice("","Bấm vào từng việc để đánh dấu. Tìm đủ 9 việc trong một ngày của em.");
  function render(idx){
    list.innerHTML="";
    times[idx][1].forEach(function(txt){
      var key=idx+"-"+txt;
      var b=h("button","btn",(found[key]?"Đã tìm thấy: ":"")+txt);
      b.style.cssText="display:block;width:100%;text-align:left;margin:8px 0;"+(found[key]?"border-color:var(--accent);color:var(--accent)":"");
      b.addEventListener("click",function(){
        if(!found[key]){ found[key]=1;
          var n=Object.keys(found).length; st.set(0,n+" / "+total); render(idx);
          if(n===total){ note.innerHTML="Đủ 9 việc rồi! AI ở quanh em <b>mỗi ngày</b>: trong điện thoại, ứng dụng học tập và máy ảnh. Nhận ra AI giúp em dùng nó tỉnh táo hơn.";
            if(ctx&&ctx.onDone)ctx.onDone(); }
          else note.innerHTML="Đúng, đó là AI. Còn <b>"+(total-n)+"</b> việc nữa, thử chuyển sang thời điểm khác trong ngày.";
        }
      });
      list.appendChild(b);
    });
  }
  stage.appendChild(h("p",null,"Chọn một thời điểm trong ngày, rồi bấm vào những việc có <b>AI giúp sức</b>."));
  stage.appendChild(seg(times.map(function(t){return t[0];}),render));
  stage.appendChild(list);
  el.appendChild(stage); el.appendChild(st.el); el.appendChild(note); render(0);
};

/* 1.4 AI hẹp và AI rộng */
M.aihep = function(el, ctx){
  var tasks=[
    ["Chơi cờ",96,"AI cờ học hàng triệu ván cờ nên chơi rất giỏi."],
    ["Dịch tiếng Anh",88,"AI dịch học từ hàng triệu cặp câu nên dịch khá tốt."],
    ["Nhận diện khuôn mặt",12,"AI cờ chưa từng học ảnh khuôn mặt nên gần như không làm được."],
    ["Pha nước cam",3,"AI không có tay, không nếm được vị, và chưa học việc này."],
    ["An ủi bạn đang buồn",8,"AI ghép chữ an ủi theo mẫu, không hiểu cảm xúc thật của bạn."]];
  var stage=h("div","stage");
  var b=bar("Mức làm được của một AI chơi cờ");
  var fb=h("p",null,"Chọn một việc để xem AI chơi cờ làm được đến đâu.");
  var tried={};
  stage.appendChild(h("p",null,"Một AI được dạy <b>chỉ chơi cờ</b>. Bảo nó làm các việc khác thì sao?"));
  stage.appendChild(seg(tasks.map(function(t){return t[0];}),function(i){
    b.set(tasks[i][1],tasks[i][1]+"%"); fb.innerHTML="<b>"+tasks[i][0]+":</b> "+tasks[i][2];
    tried[i]=1;
    if(Object.keys(tried).length>=4){ note.innerHTML="Kết luận: AI ngày nay là <b>AI hẹp</b> — giỏi một việc, yếu các việc khác. AI rộng làm được mọi việc như người chưa tồn tại.";
      if(ctx&&ctx.onDone)ctx.onDone(); }
  }));
  stage.appendChild(b.el); stage.appendChild(fb);
  var note=notice("","Thử ít nhất 4 việc khác nhau rồi rút ra nhận xét.");
  el.appendChild(stage); el.appendChild(note);
};

/* 1.5 AI không phải người */
M.aikhongnguoi = function(el, ctx){
  var qs=[
    ["AI viết: 'Mình buồn lắm khi bạn không nói chuyện với mình.'",1],
    ["AI viết: 'Hôm nay trời nắng, bạn nhớ đội mũ nhé.'",0],
    ["AI viết: 'Mình yêu bạn nhất trên đời.'",1]];
  var stage=h("div","stage"); var idx=0,score=0;
  var st=stats([["1 / 3","Câu"],["0","Em hiểu đúng"]]);
  var card=h("div",null); card.style.cssText="padding:16px;border:2px solid var(--accent);border-radius:14px;background:var(--surface2);font-size:1.08em;margin:10px 0";
  var fb=h("p",null,"AI có thật sự cảm thấy như vậy không?");
  function show(){ card.textContent=idx<qs.length?qs[idx][0]:"Hết 3 câu rồi."; st.set(0,Math.min(idx+1,3)+" / 3"); }
  var row=h("div","btnrow");
  ["Đó là thông tin, không phải cảm xúc","AI đang có cảm xúc thật"].forEach(function(name,choice){
    var btn=h("button","btn",name);
    btn.addEventListener("click",function(){
      if(idx>=qs.length||row.dataset.lock)return;
      row.dataset.lock=1; setTimeout(function(){ delete row.dataset.lock; },400);
      var ok=choice===0; /* cách hiểu đúng luôn là: không phải cảm xúc thật */
      if(ok)score++; st.set(1,score);
      fb.innerHTML=ok?"<b>Đúng.</b> AI chỉ ghép chữ theo mẫu đã học, không có cảm xúc thật.":
        "<b>Chưa đúng.</b> Nghe giống người, nhưng AI không buồn, không yêu, không có trái tim.";
      idx++; show();
      if(idx>=qs.length){ note.innerHTML="Kết luận: AI nói chuyện giống người nhưng <b>không nghĩ, không cảm như người</b>. Đừng kể bí mật riêng tư cho AI như kể cho bạn thân.";
        if(ctx&&ctx.onDone)ctx.onDone(); }
    });
    row.appendChild(btn);
  });
  stage.appendChild(h("p",null,"Đọc từng câu AI nói và chọn cách hiểu đúng."));
  stage.appendChild(card); stage.appendChild(row); stage.appendChild(fb);
  var note=notice("","Nhớ nhé: chữ của AI là chữ ghép theo mẫu, không phải cảm xúc.");
  el.appendChild(stage); el.appendChild(st.el); el.appendChild(note); show();
};

/* 1.6 Ba nguyên liệu của AI */
M.banguyenlieu = function(el, ctx){
  var stage=h("div","stage");
  var s1=slider("Dữ liệu (ảnh lá bàng để học)",0,100,20,5,"%");
  var s2=slider("Thuật toán (cách tìm mẫu)",0,100,20,5,"%");
  var s3=slider("Máy tính (sức mạnh tính toán)",0,100,20,5,"%");
  var b=bar("Chất lượng AI nhận ra lá bàng");
  var fb=h("p",null,"Kéo cả ba thanh và quan sát chất lượng AI.");
  function render(){
    var a=+s1.input.value,c=+s2.input.value,d=+s3.input.value;
    var q=Math.round(Math.cbrt(a*c*d));
    b.set(q,q+"%");
    var weak=a<=c&&a<=d?"dữ liệu":(c<=d?"thuật toán":"máy tính");
    fb.innerHTML=q>=80?"<b>AI khá giỏi rồi!</b> Cả ba nguyên liệu đều đủ mạnh.":
      "AI còn yếu vì <b>"+weak+"</b> đang là mắt xích yếu nhất. Kéo thanh đó lên xem sao.";
    if(q>=80&&ctx&&ctx.onDone)ctx.onDone();
  }
  [s1,s2,s3].forEach(function(s){ s.input.addEventListener("input",render); });
  stage.appendChild(h("p",null,"Dạy AI nhận ra lá bàng trong sân trường cần ba nguyên liệu. Thử kéo một thanh lên thật cao, hai thanh còn lại để thấp."));
  var ctl=h("div","controls"); ctl.appendChild(s1.wrap); ctl.appendChild(s2.wrap); ctl.appendChild(s3.wrap);
  var note=notice("","Kết luận: AI cần đủ <b>dữ liệu + thuật toán + máy tính mạnh</b>. Thiếu một nguyên liệu, AI giỏi đến đâu cũng yếu.");
  el.appendChild(stage); el.appendChild(ctl); el.appendChild(b.el); el.appendChild(fb); el.appendChild(note); render();
};

/* 1.7 AI học từ ví dụ */
M.aihoctuvidu = function(el, ctx){
  var stage=h("div","stage");
  var s=slider("Số ảnh táo và cam cho AI xem",2,200,2,2,"ảnh");
  var b=bar("Độ đúng khi gặp quả mới");
  var fb=h("p",null,"Kéo thanh để cho AI xem thêm ví dụ.");
  var fruit=h("div",null); fruit.style.cssText="text-align:center;font-size:1.15em;padding:14px;border:1px dashed var(--border);border-radius:14px;background:var(--surface2);margin:10px 0";
  function render(){
    var n=+s.input.value;
    var acc=Math.round(52+46*(1-Math.exp(-n/45)));
    b.set(acc,acc+"% đúng");
    fruit.innerHTML=n<20?"Quả mới đưa vào: <b>quả táo xanh</b> — AI đoán: <b>quả cam</b> (sai, vì mới xem táo đỏ)":
      n<80?"Quả mới đưa vào: <b>quả táo xanh</b> — AI còn lưỡng lự giữa táo và cam":
      "Quả mới đưa vào: <b>quả táo xanh</b> — AI đoán: <b>quả táo</b> (đúng!)";
    fb.innerHTML=n<20?"Ít ví dụ, AI chỉ nhớ màu đỏ là táo nên đoán sai táo xanh.":
      n<80?"Thêm ví dụ đa dạng, AI bắt đầu học hình dáng và cuống quả, không chỉ màu.":
      "<b>Nhiều ví dụ đa dạng</b> giúp AI tìm đúng đặc điểm chung và đoán đúng quả chưa từng thấy.";
    if(n>=150&&ctx&&ctx.onDone)ctx.onDone();
  }
  s.input.addEventListener("input",render);
  stage.appendChild(h("p",null,"Dạy AI phân biệt <b>táo</b> và <b>cam</b>. Cho xem càng nhiều ảnh khác nhau thì sao?"));
  stage.appendChild(fruit);
  var ctl=h("div","controls"); ctl.appendChild(s.wrap);
  var note=notice("","Kết luận: AI học tốt nhờ <b>nhiều ví dụ đúng và đa dạng</b>, không phải nhờ học thuộc một ví dụ.");
  el.appendChild(stage); el.appendChild(ctl); el.appendChild(b.el); el.appendChild(fb); el.appendChild(note); render();
};

/* 1.8 AI đoán, không chắc chắn */
M.aidoan = function(el, ctx){
  var stage=h("div","stage");
  var s=slider("Độ rõ của bức ảnh",0,100,90,5,"%");
  var bCat=bar("AI đoán là mèo"), bDog=bar("AI đoán là chó");
  var fb=h("p",null,"Kéo thanh làm ảnh mờ dần và xem AI còn chắc chắn không.");
  var pic=h("div",null); pic.style.cssText="text-align:center;padding:18px;border-radius:14px;background:var(--surface2);border:1px solid var(--border);margin:10px 0;font-size:1.1em";
  function render(){
    var clear=+s.input.value;
    var cat=Math.round(50+clear*0.45), dog=100-cat;
    bCat.set(cat,cat+"%"); bDog.set(dog,dog+"%");
    pic.style.filter="blur("+((100-clear)/18).toFixed(1)+"px)";
    pic.innerHTML="Ảnh chụp một chú mèo đang ngồi cạnh chậu hoa";
    fb.innerHTML=clear>=70?"Ảnh rõ, AI khá chắc đây là mèo — nhưng vẫn không phải 100%.":
      clear>=35?"Ảnh mờ dần, AI bắt đầu lưỡng lự. Dự đoán của AI <b>không còn đáng tin</b> như trước.":
      "<b>Ảnh quá mờ!</b> AI đoán gần như tung đồng xu. Lúc này em phải tự kiểm chứng, đừng tin ngay.";
    if(clear<=20&&ctx&&ctx.onDone)ctx.onDone();
  }
  s.input.addEventListener("input",render);
  stage.appendChild(h("p",null,"AI nhìn ảnh và đoán mèo hay chó kèm <b>mức tin cậy</b>. Ảnh càng mờ thì sao?"));
  stage.appendChild(pic);
  var ctl=h("div","controls"); ctl.appendChild(s.wrap);
  var note=notice("","Kết luận: AI luôn <b>đoán</b>, không biết chắc. Mức tin cậy thấp là dấu hiệu em cần kiểm chứng trước khi tin.");
  el.appendChild(stage); el.appendChild(ctl); el.appendChild(bCat.el); el.appendChild(bDog.el); el.appendChild(fb); el.appendChild(note); render();
};

/* 1.9 Lịch sử AI thu nhỏ */
M.lichsuai = function(el, ctx){
  var marks=[
    [1950,"Nhà khoa học đặt câu hỏi: máy có thể 'nghĩ' như người không, và nghĩ ra phép thử trò chuyện với máy."],
    [1956,"Thuật ngữ 'trí tuệ nhân tạo' ra đời tại một hội thảo khoa học."],
    [1980,"Máy tính học theo luật chuyên gia: giỏi việc hẹp nhưng giòn, gặp trường hợp lạ là sai."],
    [1997,"Máy tính thắng kiện tướng cờ vua thế giới trong một trận đấu nổi tiếng."],
    [2012,"Học sâu bùng nổ: AI nhận diện ảnh giỏi vọt lên nhờ dữ liệu lớn và máy tính mạnh."],
    [2016,"AI thắng kỳ thủ cờ vây hàng đầu thế giới, việc từng được coi là rất khó với máy."],
    [2022,"AI trò chuyện và tạo nội dung đến tay mọi người, học sinh cũng bắt đầu dùng AI để học."]];
  var stage=h("div","stage");
  var s=slider("Năm",1950,2025,1950,1,"");
  var card=h("div",null); card.style.cssText="padding:16px;border:2px solid var(--accent);border-radius:14px;background:var(--surface2);margin:10px 0;min-height:64px";
  var line=h("div",null); line.style.cssText="display:flex;justify-content:space-between;color:var(--muted);font-size:.85em;margin-top:6px";
  marks.forEach(function(m){ line.appendChild(h("span",null,m[0])); });
  function render(){
    var y=+s.input.value, cur=marks[0];
    marks.forEach(function(m){ if(y>=m[0])cur=m; });
    card.innerHTML="<b>Năm "+cur[0]+":</b> "+cur[1];
    if(y>=2022&&ctx&&ctx.onDone)ctx.onDone();
  }
  s.input.addEventListener("input",render);
  stage.appendChild(h("p",null,"Kéo thanh thời gian từ năm 1950 đến nay để đi qua các mốc lớn của AI."));
  stage.appendChild(card); stage.appendChild(line);
  var ctl=h("div","controls"); ctl.appendChild(s.wrap);
  var note=notice("","Kết luận: AI lớn lên hơn 70 năm, có lúc chậm chạp, có lúc bùng nổ khi <b>dữ liệu và máy tính</b> cùng mạnh lên.");
  el.appendChild(stage); el.appendChild(ctl); el.appendChild(note); render();
};

/* 1.10 Em và AI: ai làm chủ? */
M.emvaai = function(el, ctx){
  var cases=[
    ["Bài toán khó, em chưa biết bắt đầu từ đâu.",
     ["Nhờ AI gợi ý bước đầu, em tự làm tiếp","Chép nguyên bài giải của AI","Bỏ bài, không làm nữa"],0,
     "AI gợi ý, em tự nghĩ và tự làm: em vẫn là người làm chủ."],
    ["AI viết đoạn văn tả cây bàng, có một câu sai về mùa lá rụng.",
     ["Chép nguyên vào vở","Đọc lại, sửa câu sai bằng hiểu biết của em","Xóa hết, không dùng AI nữa"],1,
     "Kiểm chứng và sửa lại: AI hỗ trợ, em quyết định đúng sai."],
    ["AI hỏi em tên trường, lớp và địa chỉ nhà để 'làm quen'.",
     ["Kể hết cho AI","Không đưa thông tin cá nhân, báo thầy cô nếu thấy lạ","Gửi thêm ảnh của em"],1,
     "Không đưa thông tin cá nhân cho AI. An toàn của em là trên hết."]];
  var stage=h("div","stage"); var idx=0,score=0;
  var st=stats([["1 / 3","Tình huống"],["0","Lần em làm chủ đúng"]]);
  var card=h("div",null); card.style.cssText="padding:16px;border:2px solid var(--accent);border-radius:14px;background:var(--surface2);margin:10px 0";
  var opts=h("div",null); var fb=h("p",null,"Chọn cách làm của người làm chủ AI.");
  function show(){
    if(idx>=cases.length){ card.textContent="Hết 3 tình huống."; opts.innerHTML=""; return; }
    card.textContent=cases[idx][0]; opts.innerHTML=""; st.set(0,(idx+1)+" / 3");
    var myIdx=idx;
    cases[idx][1].forEach(function(name,choice){
      var b=h("button","btn",name); b.style.cssText="display:block;width:100%;text-align:left;margin:8px 0";
      b.addEventListener("click",function(){
        if(myIdx!==idx)return; /* bỏ qua nút của tình huống cũ */
        var ok=choice===cases[idx][2]; if(ok)score++; st.set(1,score);
        fb.innerHTML=(ok?"<b>Đúng chất người làm chủ.</b> ":"<b>Chưa ổn.</b> ")+cases[idx][3];
        idx++;
        if(idx>=cases.length){ show();
          note.innerHTML="Em làm chủ đúng <b>"+score+"/3</b> tình huống. Nhớ ba điều: <b>AI hỗ trợ, không làm hộ; kiểm chứng trước khi tin; không đưa thông tin cá nhân</b>.";
          if(ctx&&ctx.onDone)ctx.onDone();
        } else show();
      });
      opts.appendChild(b);
    });
  }
  stage.appendChild(h("p",null,"Ba tình huống thật khi học cùng AI. Em chọn cách nào?"));
  stage.appendChild(card); stage.appendChild(opts); stage.appendChild(fb);
  var note=notice("","Người làm chủ AI là người biết nhờ AI đúng việc và tự kiểm tra kết quả.");
  el.appendChild(stage); el.appendChild(st.el); el.appendChild(note); show();
};

/* 2.1 Máy nhìn bằng điểm ảnh */
M.diemanh = function(el, ctx){
  var stage=h("div","stage");
  var s=slider("Độ phân giải lưới điểm ảnh",4,32,4,4,"");
  var st=stats([["16","Điểm ảnh"],["—","Mức rõ nét"]]);
  var box=h("div",null); box.style.cssText="display:flex;justify-content:center;padding:12px;border:1px solid var(--border);border-radius:14px;background:var(--surface2);margin:10px 0";
  var fb=h("p",null,"Kéo thanh để tăng số điểm ảnh của cùng một hình trái tim.");
  function heart(x,y){ /* tọa độ chuẩn hoá -1..1, kiểm tra nằm trong trái tim */
    var a=x*x+y*y-1; return a*a*a-x*x*y*y*y<0;
  }
  function render(){
    var n=+s.input.value, cell=Math.max(6,Math.floor(288/n)), rects="";
    for(var r=0;r<n;r++)for(var c=0;c<n;c++){
      var x=(c+0.5)/n*2-1, y=1-(r+0.5)/n*2;
      if(heart(x*1.15,y*1.15))rects+='<rect x="'+(c*cell)+'" y="'+(r*cell)+'" width="'+(cell-1)+'" height="'+(cell-1)+'" rx="2" fill="var(--accent)"/>';
    }
    box.innerHTML='<svg width="'+(n*cell)+'" height="'+(n*cell)+'" role="img" aria-label="Hình trái tim vẽ bằng điểm ảnh">'+rects+'</svg>';
    st.set(0,(n*n).toLocaleString("vi-VN")); st.set(1,n<=8?"Rất mờ, khó nhận ra":n<=16?"Nhận ra được hình":"Rõ nét, nhiều chi tiết");
    fb.innerHTML=n<=8?"Ít điểm ảnh: hình vỡ thành ô vuông to, máy khó đoán đây là gì.":
      n<=16?"Thêm điểm ảnh, đường cong trái tim hiện rõ dần.":
      "<b>Nhiều điểm ảnh nhỏ</b> ghi lại nhiều chi tiết, AI nhận diện dễ và đúng hơn.";
    if(n>=32&&ctx&&ctx.onDone)ctx.onDone();
  }
  s.input.addEventListener("input",render);
  stage.appendChild(h("p",null,"Máy ảnh không nhìn thấy cả hình, nó chỉ ghi một <b>lưới điểm ảnh</b>, mỗi điểm là một số màu."));
  stage.appendChild(box);
  var ctl=h("div","controls"); ctl.appendChild(s.wrap);
  var note=notice("","Kết luận: ảnh thật có hàng triệu điểm ảnh. AI phân tích các con số màu ấy để đoán trong ảnh có gì.");
  el.appendChild(stage); el.appendChild(ctl); el.appendChild(st.el); el.appendChild(fb); el.appendChild(note); render();
};

/* 2.2 Nhận diện khuôn mặt */
M.khuonmat = function(el, ctx){
  var stage=h("div","stage");
  var sLight=slider("Ánh sáng khi chụp",0,100,90,5,"%");
  var sAngle=slider("Khuôn mặt quay thẳng về máy",0,100,95,5,"%");
  var b=bar("Độ khớp với khuôn mặt đã lưu");
  var face=h("div",null); face.style.cssText="display:flex;justify-content:center;padding:10px;border:1px solid var(--border);border-radius:14px;background:var(--surface2);margin:10px 0";
  var fb=h("p",null,"Kéo hai thanh để xem khi nào máy nhận ra, khi nào không.");
  function render(){
    var light=+sLight.input.value, angle=+sAngle.input.value;
    var match=Math.round(Math.min(light,angle)*0.97);
    b.set(match,match+"%");
    var tilt=Math.round((100-angle)*0.45);
    face.innerHTML='<svg width="220" height="170" role="img" aria-label="Khuôn mặt với các điểm đo">'
      +'<g transform="rotate('+tilt+' 110 85)" opacity="'+(0.35+light/160)+'">'
      +'<ellipse cx="110" cy="85" rx="58" ry="72" fill="none" stroke="var(--accent)" stroke-width="3"/>'
      +'<circle cx="88" cy="72" r="5" fill="var(--accent2)"/><circle cx="132" cy="72" r="5" fill="var(--accent2)"/>'
      +'<circle cx="110" cy="96" r="5" fill="var(--accent2)"/>'
      +'<path d="M88 122 Q110 138 132 122" fill="none" stroke="var(--accent2)" stroke-width="3"/>'
      +'<line x1="88" y1="72" x2="132" y2="72" stroke="var(--muted)" stroke-dasharray="4 4"/>'
      +'<line x1="110" y1="72" x2="110" y2="122" stroke="var(--muted)" stroke-dasharray="4 4"/></g></svg>';
    fb.innerHTML=match>=75?"<b>Máy nhận ra!</b> Các số đo mắt, mũi, miệng khớp với mẫu đã lưu.":
      match>=45?"Máy còn lưỡng lự: ánh sáng yếu hoặc mặt quay nghiêng làm số đo bị lệch.":
      "<b>Máy không nhận ra.</b> Quá tối hoặc quay mặt đi, AI không đo được đặc điểm nữa.";
    if(match<40&&ctx&&ctx.onDone)ctx.onDone();
  }
  [sLight,sAngle].forEach(function(s){ s.input.addEventListener("input",render); });
  stage.appendChild(h("p",null,"AI đo <b>khoảng cách mắt, mũi, miệng</b> thành các con số rồi so với mẫu đã lưu. Thử làm máy nhận nhầm xem."));
  stage.appendChild(face);
  var ctl=h("div","controls"); ctl.appendChild(sLight.wrap); ctl.appendChild(sAngle.wrap);
  var note=notice("","Kết luận: khuôn mặt là <b>dữ liệu cá nhân</b>. Không chia sẻ ảnh rõ mặt cho người lạ hay ứng dụng lạ.");
  el.appendChild(stage); el.appendChild(ctl); el.appendChild(b.el); el.appendChild(fb); el.appendChild(note); render();
};

/* 2.3 Nhận diện vật thể */
M.vatthe = function(el, ctx){
  var scenes=[
    ["Sân trường",[["Cây bàng",30,18,120,110,94],["Xe đạp",190,95,120,70,91],["Quả bóng",345,130,52,52,97]]],
    ["Bàn học",[["Quyển sách",35,80,130,80,95],["Bút chì",200,60,110,26,88],["Cốc nước",345,70,60,95,92]]],
    ["Góc bếp",[["Ấm nước",45,70,95,95,90],["Quả cam",205,115,58,58,96],["Chiếc ghế",320,60,85,115,89]]]];
  var stage=h("div","stage"); var seen={};
  var box=h("div",null); box.style.cssText="padding:10px;border:1px solid var(--border);border-radius:14px;background:var(--surface2);margin:10px 0";
  var fb=h("p",null,"AI khoanh từng vật và gọi tên kèm mức tin cậy.");
  function render(idx){
    var rects="";
    scenes[idx][1].forEach(function(o){
      rects+='<rect x="'+o[1]+'" y="'+o[2]+'" width="'+o[3]+'" height="'+o[4]+'" rx="10" fill="none" stroke="var(--accent)" stroke-width="3"/>'
        +'<rect x="'+o[1]+'" y="'+(o[2]-24)+'" width="'+(o[0].length*9+58)+'" height="22" rx="6" fill="var(--accent)"/>'
        +'<text x="'+(o[1]+8)+'" y="'+(o[2]-9)+'" font-size="13" fill="#fff">'+o[0]+" "+o[5]+'%</text>';
    });
    box.innerHTML='<svg viewBox="0 0 450 215" width="100%" role="img" aria-label="Ảnh '+scenes[idx][0]+' với khung nhận diện vật thể">'+rects+'</svg>';
    seen[idx]=1;
    fb.innerHTML="Trong ảnh <b>"+scenes[idx][0]+"</b>, AI tìm thấy "+scenes[idx][1].length+" vật. Phần trăm là mức tin cậy của từng dự đoán.";
    if(Object.keys(seen).length===3){ note.innerHTML="Kết luận: AI nhận diện vật thể bằng cách <b>so mẫu điểm ảnh với vật đã học</b>. Nó gọi được tên nhưng không hiểu vật dùng để làm gì.";
      if(ctx&&ctx.onDone)ctx.onDone(); }
  }
  stage.appendChild(h("p",null,"Chọn một cảnh, xem AI <b>khoanh vùng và gọi tên</b> từng vật trong ảnh."));
  stage.appendChild(seg(scenes.map(function(s){return s[0];}),render));
  stage.appendChild(box); stage.appendChild(fb);
  var note=notice("","Xem đủ ba cảnh để thấy AI nhận diện ở nhiều nơi khác nhau.");
  el.appendChild(stage); el.appendChild(note); render(0);
};

/* 2.4 Đọc chữ trong ảnh (OCR) */
M.ocr = function(el, ctx){
  var stage=h("div","stage");
  var sBlur=slider("Độ mờ của ảnh chụp",0,100,0,5,"%");
  var sTilt=slider("Độ nghiêng trang sách",0,30,0,2,"độ");
  var b=bar("Chữ OCR đọc đúng");
  var page=h("div",null); page.style.cssText="padding:18px;border:1px solid var(--border);border-radius:14px;background:var(--surface2);margin:10px 0;font-size:1.15em;text-align:center;transition:filter .15s,transform .15s";
  page.textContent="Trường Tiểu học Huỳnh Ngọc Huệ — Lớp em yêu Tin học";
  var out=h("p",null,"");
  function render(){
    var blur=+sBlur.input.value, tilt=+sTilt.input.value;
    var acc=Math.max(8,Math.round(99-blur*0.75-tilt*1.6));
    b.set(acc,acc+"%");
    page.style.filter="blur("+(blur/14).toFixed(1)+"px)";
    page.style.transform="rotate("+tilt+"deg)";
    out.innerHTML=acc>=85?"OCR chép lại: <b>Trường Tiểu học Huỳnh Ngọc Huệ — Lớp em yêu Tin học</b>":
      acc>=55?"OCR chép lại: <b>Trường Tiễu học Huỳnh Ngọc Huê — Lớp em yêu Tin hoc</b> (sai vài dấu)":
      "OCR chép lại: <b>Trư0ng Ti3u h0c Huynh Ng0c Hu3 — L0p em y3u Tin h0c</b> (sai rất nhiều)";
    if(acc<40&&ctx&&ctx.onDone)ctx.onDone();
  }
  [sBlur,sTilt].forEach(function(s){ s.input.addEventListener("input",render); });
  stage.appendChild(h("p",null,"OCR biến chữ trong ảnh thành chữ gõ được. Thử chụp <b>mờ và nghiêng</b> xem máy đọc ra sao."));
  stage.appendChild(page); stage.appendChild(out);
  var ctl=h("div","controls"); ctl.appendChild(sBlur.wrap); ctl.appendChild(sTilt.wrap);
  var note=notice("","Kết luận: OCR chỉ <b>nhận dạng hình dạng chữ</b>, không hiểu nội dung. Ảnh rõ, thẳng thì đọc đúng; em vẫn phải kiểm tra lại bản chép.");
  el.appendChild(stage); el.appendChild(ctl); el.appendChild(b.el); el.appendChild(note); render();
};

/* 2.5 Máy nghe giọng nói */
M.giongnoi = function(el, ctx){
  var stage=h("div","stage");
  var sNoise=slider("Tiếng ồn xung quanh",0,100,5,5,"%");
  var b=bar("Máy nghe đúng câu nói");
  var wave=h("div",null); wave.style.cssText="padding:10px;border:1px solid var(--border);border-radius:14px;background:var(--surface2);margin:10px 0";
  var out=h("p",null,"");
  function render(){
    var noise=+sNoise.input.value;
    var acc=Math.max(10,Math.round(98-noise*0.85));
    b.set(acc,acc+"%");
    var pts="",pts2="";
    for(var x=0;x<=440;x+=8){
      var y=55+Math.sin(x/22)*30*Math.sin(x/90);
      pts+=x+","+y.toFixed(1)+" ";
      var jitter=Math.sin(x*1.7)*noise*0.45;
      pts2+=x+","+(y+jitter).toFixed(1)+" ";
    }
    wave.innerHTML='<svg viewBox="0 0 440 110" width="100%" role="img" aria-label="Sóng âm giọng nói">'
      +'<polyline points="'+pts+'" fill="none" stroke="var(--accent)" stroke-width="3"/>'
      +'<polyline points="'+pts2+'" fill="none" stroke="#dc2626" stroke-width="2" opacity="0.75"/></svg>'
      +'<div style="color:var(--muted);font-size:.88em">Đường xanh: giọng nói sạch · Đường đỏ: giọng nói lẫn tiếng ồn</div>';
    out.innerHTML=acc>=85?"Em nói: <b>'Mở bài hát thiếu nhi'</b> — máy nghe đúng từng chữ.":
      acc>=55?"Em nói: <b>'Mở bài hát thiếu nhi'</b> — máy nghe thành <b>'Mở bài hát thiếu nhi ơi'</b>.":
      "Em nói: <b>'Mở bài hát thiếu nhi'</b> — máy nghe thành <b>'Ở bài hát thiếu gì'</b>. Sai hẳn!";
    if(noise>=85&&ctx&&ctx.onDone)ctx.onDone();
  }
  sNoise.input.addEventListener("input",render);
  stage.appendChild(h("p",null,"Micro biến tiếng nói thành <b>sóng số</b>, AI đoán chữ từ mẫu sóng. Kéo tiếng ồn lên cao xem sao."));
  stage.appendChild(wave); stage.appendChild(out);
  var ctl=h("div","controls"); ctl.appendChild(sNoise.wrap);
  var note=notice("","Kết luận: máy <b>đoán chữ từ mẫu âm</b>, không hiểu lời em như người. Nói rõ, nơi yên tĩnh thì máy nghe đúng hơn.");
  el.appendChild(stage); el.appendChild(ctl); el.appendChild(b.el); el.appendChild(note); render();
};

/* 2.6 Trợ lí giọng nói */
M.troli = function(el, ctx){
  var cmds=[
    ["Nhắc mình học bài lúc 7 giờ tối","Đã đặt lời nhắc học bài lúc 19 giờ.",95],
    ["Mở bài hát về mái trường","Đang mở bài hát về mái trường cho em.",92],
    ["Cái đó, làm đi","Mình chưa hiểu 'cái đó' là gì. Em nói rõ việc muốn làm nhé.",15],
    ["Thời tiết ngày mai ở Đà Nẵng thế nào?","Ngày mai Đà Nẵng nắng nhẹ, em nhớ mang mũ khi đi học.",90]];
  var stage=h("div","stage"); var tried={};
  var steps=h("div",null); steps.style.cssText="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0";
  ["1. Nghe thành chữ","2. Đoán ý định","3. Thực hiện việc"].forEach(function(t){
    var chip=h("span",null,t);
    chip.style.cssText="padding:8px 12px;border:1px solid var(--border);border-radius:999px;background:var(--surface2)";
    steps.appendChild(chip);
  });
  var b=bar("Trợ lí đoán đúng ý em");
  var fb=h("p",null,"Chọn một câu lệnh để xem trợ lí xử lí.");
  stage.appendChild(h("p",null,"Trợ lí giọng nói làm ba bước: <b>nghe, đoán ý, thực hiện</b>. Thử cả câu lệnh rõ và câu lệnh mơ hồ."));
  stage.appendChild(steps);
  stage.appendChild(seg(cmds.map(function(c){return c[0];}),function(i){
    b.set(cmds[i][2],cmds[i][2]+"%");
    fb.innerHTML="Em nói: <b>'"+cmds[i][0]+"'</b><br>Trợ lí trả lời: "+cmds[i][1];
    tried[i]=1;
    if(tried[2]&&Object.keys(tried).length>=3){ note.innerHTML="Kết luận: nói <b>rõ việc, rõ lúc nào</b> thì trợ lí đoán đúng ý. Nói mơ hồ, máy chịu thua — vì nó đoán theo mẫu, không đọc được suy nghĩ của em.";
      if(ctx&&ctx.onDone)ctx.onDone(); }
  }));
  stage.appendChild(b.el); stage.appendChild(fb);
  var note=notice("","Đừng quên thử câu lệnh mơ hồ 'Cái đó, làm đi'.");
  el.appendChild(stage); el.appendChild(note);
};

/* 2.7 Dịch máy */
M.dichmay = function(el, ctx){
  var sents=[
    ["Con mèo đang ngủ trên ghế.","The cat is sleeping on the chair.","Câu đơn giản, dịch máy rất đúng."],
    ["Học bài chăm chỉ mỗi ngày.","Study hard every day.","Dịch theo cả cụm 'học chăm chỉ', không dịch từng chữ."],
    ["Trời mưa như trút nước.","It is raining cats and dogs.","Thành ngữ phải dịch theo ý, dịch từng chữ sẽ thành câu vô nghĩa."],
    ["Cái bàn này chân bị gãy.","One leg of this table is broken.","Chữ 'chân' ở đây là chân bàn; máy phải xét ngữ cảnh mới dịch đúng."]];
  var stage=h("div","stage"); var seen={};
  var card=h("div",null); card.style.cssText="padding:16px;border:2px solid var(--accent);border-radius:14px;background:var(--surface2);margin:10px 0";
  var fb=h("p",null,"Chọn một câu tiếng Việt để xem máy dịch.");
  function render(i){
    card.innerHTML="<div>"+sents[i][0]+"</div><div style='margin-top:8px;color:var(--accent)'><b>"+sents[i][1]+"</b></div>";
    fb.textContent=sents[i][2]; seen[i]=1;
    if(Object.keys(seen).length===4){ note.innerHTML="Kết luận: AI dịch <b>theo cả câu và ngữ cảnh</b> nhờ học hàng triệu cặp câu, nhưng thành ngữ và câu hai nghĩa vẫn có thể sai. Luôn đọc lại bản dịch.";
      if(ctx&&ctx.onDone)ctx.onDone(); }
  }
  stage.appendChild(h("p",null,"Dịch máy không tra từng chữ. Nó học từ <b>hàng triệu cặp câu</b> rồi đoán bản dịch hợp ngữ cảnh nhất."));
  stage.appendChild(seg(sents.map(function(s,i){return "Câu "+(i+1);}),render));
  stage.appendChild(card); stage.appendChild(fb);
  var note=notice("","Xem đủ 4 câu, chú ý câu thành ngữ và câu có chữ hai nghĩa.");
  el.appendChild(stage); el.appendChild(note); render(0);
};

/* 2.8 Cảm biến quanh ta */
M.cambien = function(el, ctx){
  var kinds=[
    ["Ánh sáng","Độ sáng ngoài sân",0,100,80,"%","Đèn sân trường",function(v){return v<35?"Đèn tự BẬT vì trời tối":"Đèn tắt vì trời còn sáng";}],
    ["Nhiệt độ","Nhiệt độ phòng học",18,40,27,"độ C","Quạt trần",function(v){return v>=30?"Quạt quay mạnh cho mát":v>=26?"Quạt quay nhẹ":"Quạt tắt, phòng đã mát";}],
    ["Chuyển động","Có người đi qua cửa",0,100,0,"%","Đèn hành lang",function(v){return v>50?"Đèn hành lang tự BẬT khi có người":"Không có người, đèn tắt để tiết kiệm điện";}]];
  var stage=h("div","stage"); var cur=0,acted={};
  var ctl=h("div","controls");
  var fb=h("p",null,"Kéo thanh để thay đổi thế giới thật, xem thiết bị phản ứng.");
  var dev=h("div",null); dev.style.cssText="padding:16px;border:2px solid var(--accent);border-radius:14px;background:var(--surface2);margin:10px 0;text-align:center;font-size:1.08em";
  function renderKind(i){
    cur=i; ctl.innerHTML="";
    var k=kinds[i];
    var s=slider(k[1],k[2],k[3],k[4],1,k[5]);
    function render(){
      var v=+s.input.value;
      dev.innerHTML="<b>"+k[6]+":</b> "+k[7](v);
      fb.innerHTML="Cảm biến <b>"+k[0].toLowerCase()+"</b> đo được <b>"+v+" "+k[5]+"</b> và gửi con số này cho máy. Máy đọc số rồi mới quyết định.";
      acted[i]=1;
      if(Object.keys(acted).length===3){ note.innerHTML="Kết luận: cảm biến là <b>giác quan của máy</b> — nó đo thế giới thật thành số. Cảm biến không tự nghĩ; chương trình mới ra quyết định.";
        if(ctx&&ctx.onDone)ctx.onDone(); }
    }
    s.input.addEventListener("input",render);
    ctl.appendChild(s.wrap); render();
  }
  stage.appendChild(h("p",null,"Cảm biến biến ánh sáng, nhiệt độ, chuyển động thành <b>con số</b> cho máy xử lí."));
  stage.appendChild(seg(kinds.map(function(k){return k[0];}),renderKind));
  stage.appendChild(dev); stage.appendChild(fb);
  var note=notice("","Thử cả ba loại cảm biến quanh trường em.");
  el.appendChild(stage); el.appendChild(ctl); el.appendChild(note); renderKind(0);
};

/* 2.9 Khi máy nhìn nhầm */
M.nhinnham = function(el, ctx){
  var stage=h("div","stage");
  var sCover=slider("Phần bánh chưng bị che khuất",0,90,0,5,"%");
  var sLight=slider("Ánh sáng khi chụp",10,100,95,5,"%");
  var bRight=bar("AI đoán: bánh chưng"), bWrong=bar("AI đoán: hộp quà xanh");
  var fb=h("p",null,"Che bánh lại và giảm sáng, xem lúc nào AI bắt đầu nhầm.");
  function render(){
    var cover=+sCover.input.value, light=+sLight.input.value;
    var right=Math.max(5,Math.round(96-cover*0.85-(100-light)*0.45));
    var wrong=100-right;
    bRight.set(right,right+"%"); bWrong.set(wrong,wrong+"%");
    fb.innerHTML=right>=70?"Bánh rõ, đủ sáng: AI đoán đúng bánh chưng.":
      right>=45?"Bánh bị che và thiếu sáng, AI bắt đầu lưỡng lự giữa bánh chưng và hộp quà.":
      "<b>AI nhìn nhầm!</b> Chỉ còn thấy một góc xanh vuông vức, giống hộp quà trong dữ liệu nó đã học.";
    if(wrong>right&&ctx&&ctx.onDone)ctx.onDone();
  }
  [sCover,sLight].forEach(function(s){ s.input.addEventListener("input",render); });
  stage.appendChild(h("p",null,"AI nhìn <b>bánh chưng gói lá xanh</b>. Khi nào nó đoán nhầm thành hộp quà?"));
  var ctl=h("div","controls"); ctl.appendChild(sCover.wrap); ctl.appendChild(sLight.wrap);
  var note=notice("","Kết luận: máy nhầm khi ảnh <b>mờ, bị che, thiếu sáng</b> hoặc vật lạ chưa học. AI sai là chuyện thường — em phải kiểm chứng.");
  el.appendChild(stage); el.appendChild(ctl); el.appendChild(bRight.el); el.appendChild(bWrong.el); el.appendChild(fb); el.appendChild(note); render();
};

/* 2.10 Mắt người và mắt máy */
M.matnguoimay = function(el, ctx){
  var tasks=[
    ["Đếm người trong 10.000 bức ảnh",20,98,"Máy đếm nghìn ảnh trong chớp mắt, người đếm mãi không xong."],
    ["Nhận ra bạn thân đang buồn",92,35,"Em hiểu nét mặt, hoàn cảnh và tình bạn; máy chỉ đo hình dạng khuôn mặt."],
    ["Đo độ sáng chính xác từng con số",30,97,"Cảm biến đo số rất chính xác, mắt người chỉ ước lượng sáng hay tối."],
    ["Hiểu bức tranh vẽ về quê hương",90,40,"Em cảm nhận được ý nghĩa và tình cảm trong tranh; máy chỉ khớp mẫu màu và hình."]];
  var stage=h("div","stage"); var seen={};
  var bHuman=bar("Mắt người"), bMachine=bar("Mắt máy");
  var fb=h("p",null,"Chọn một thử thách để so tài mắt người và mắt máy.");
  stage.appendChild(h("p",null,"Ai giỏi hơn: <b>mắt người</b> hay <b>mắt máy</b>? Thử bốn thử thách rồi kết luận."));
  stage.appendChild(seg(tasks.map(function(t){return t[0];}),function(i){
    bHuman.set(tasks[i][1],tasks[i][1]+"%");
    bMachine.set(tasks[i][2],tasks[i][2]+"%");
    fb.innerHTML="<b>"+tasks[i][0]+":</b> "+tasks[i][3];
    seen[i]=1;
    if(Object.keys(seen).length===4){ note.innerHTML="Kết luận: <b>máy nhanh và bền, người hiểu ý nghĩa và cảm xúc</b>. Việc nào cũng vậy, kết hợp cả hai mới tốt nhất — và em là người quyết định cuối cùng.";
      if(ctx&&ctx.onDone)ctx.onDone(); }
  }));
  stage.appendChild(bHuman.el); stage.appendChild(bMachine.el); stage.appendChild(fb);
  var note=notice("","Thử đủ bốn thử thách trước khi kết luận ai giỏi hơn.");
  el.appendChild(stage); el.appendChild(note);
};

/* ---------- Miền 3–4 ---------- */
/* AIVERSE miền 3-4 — mô hình tương tác (offline, không fetch) */
/* 3.1 Dữ liệu là gì? */
M.dulieulagi=function(el,ctx){
  var items=[["Ảnh chụp cả lớp lưu trong máy",1],["Mùi thơm của bát phở",0],
    ["Điểm kiểm tra ghi trong sổ",1],["Ý nghĩ em chưa nói ra",0],
    ["Video bài hát của lớp",1],["Cơn gió thổi qua sân trường",0],
    ["Nhiệt độ ghi trên bảng theo dõi",1],["Tiếng trống em nghe nhưng không ghi lại",0]];
  var picked=items.map(function(){return false;}), done=false;
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"<b>Bấm chọn những thứ là dữ liệu</b> — thông tin đã được ghi lại để máy tính đọc được. Bấm lại để bỏ chọn."));
  var grid=h("div"); grid.style.cssText="display:flex;flex-wrap:wrap;gap:8px";
  var btns=items.map(function(it,i){
    var b=h("button","chip",it[0]);
    b.addEventListener("click",function(){ if(done)return; picked[i]=!picked[i];
      b.className="chip"+(picked[i]?" on":""); });
    grid.appendChild(b); return b;
  });
  stage.appendChild(grid);
  var note=notice("","Chọn xong thì bấm <b>Kiểm tra</b> để xem em phân biệt đúng mấy ý.");
  var check=h("button","btn","Kiểm tra");
  check.addEventListener("click",function(){
    if(done)return; done=true; var dung=0, loi=[];
    items.forEach(function(it,i){
      if(picked[i]===!!it[1])dung++;
      else loi.push(it[0]+(it[1]?" là dữ liệu vì đã được ghi lại":" chưa là dữ liệu vì chưa được ghi lại"));
      btns[i].style.outline="2px solid "+(picked[i]===!!it[1]?"var(--accent)":"#dc2626");
    });
    note.className="notice "+(dung===items.length?"":"warn");
    note.innerHTML="<b>Đúng "+dung+"/"+items.length+".</b> "+
      (loi.length?"Xem lại: "+loi.join("; ")+".":"Em đã nắm chắc: dữ liệu là thông tin được ghi lại.")+
      " AI học từ dữ liệu như ảnh, chữ, số và âm thanh đã lưu.";
    if(ctx&&ctx.onDone)ctx.onDone();
  });
  el.appendChild(stage); el.appendChild(check); el.appendChild(note);
};

/* 3.2 Gắn nhãn dữ liệu */
M.gannhan=function(el,ctx){
  var cards=[["Tai nhọn, râu dài, kêu meo meo","mèo"],["Tai cụp, mõm dài, sủa gâu gâu","chó"],
    ["Leo cây giỏi, vuốt sắc, kêu meo meo","mèo"],["Đuôi vẫy mừng, mõm dài, sủa gâu gâu","chó"],
    ["Râu dài, ngủ cuộn tròn, kêu meo meo","mèo"],["Đánh hơi giỏi, tai cụp, sủa gâu gâu","chó"]];
  var labels=cards.map(function(){return "";}), done=false;
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"<b>Em là người gắn nhãn:</b> bấm vào từng thẻ để đổi nhãn <b>chưa gán → mèo → chó</b>. Gắn xong, dạy AI học và xem AI đoán ảnh mới."));
  var grid=h("div"); grid.style.cssText="display:flex;flex-wrap:wrap;gap:8px";
  cards.forEach(function(c,i){
    var b=h("button","chip",c[0]+"<br><b>Nhãn: chưa gán</b>");
    b.addEventListener("click",function(){ if(done)return;
      labels[i]=labels[i]===""?"mèo":labels[i]==="mèo"?"chó":"";
      b.innerHTML=c[0]+"<br><b>Nhãn: "+(labels[i]||"chưa gán")+"</b>";
      b.className="chip"+(labels[i]?" on":""); });
    grid.appendChild(b);
  });
  stage.appendChild(grid);
  var st=stats([["0/6","Nhãn đúng"],["—","AI đoán ảnh mới: tai nhọn, râu dài"]]);
  var note=notice("","AI tin nhãn em gắn. Nhãn sai nhiều, AI sẽ học sai theo.");
  var teach=h("button","btn","Dạy AI học rồi kiểm tra");
  teach.addEventListener("click",function(){
    if(done)return;
    if(labels.indexOf("")>=0){ note.className="notice warn";
      note.innerHTML="Còn thẻ <b>chưa gán nhãn</b>. Hãy gắn nhãn cho đủ 6 thẻ trước khi dạy AI."; return; }
    done=true; var dung=0;
    cards.forEach(function(c,i){ if(labels[i]===c[1])dung++; });
    /* AI học: dấu hiệu mèo (tai nhọn/râu/meo) gắn với nhãn nào nhiều hơn thì đoán nhãn đó */
    var meoDung=0,meoSai=0;
    cards.forEach(function(c,i){ if(c[1]==="mèo"){ if(labels[i]==="mèo")meoDung++; else meoSai++; } });
    var doan=meoDung>=meoSai?"mèo":"chó";
    st.set(0,dung+"/6"); st.set(1,doan+(doan==="mèo"?" (đúng)":" (sai)"));
    note.className="notice "+(dung===6?"":dung>=4?"warn":"bad");
    note.innerHTML=dung===6?"<b>Nhãn đúng hết!</b> AI học đúng quy luật và đoán ảnh mới là mèo.":
      "<b>Nhãn đúng "+dung+"/6.</b> AI học theo nhãn em gắn nên đoán ảnh mới là <b>"+doan+"</b>"+
      (doan==="mèo"?" — may mà vẫn đúng, nhưng nhãn sai làm AI kém chắc chắn.":" — sai rồi, vì nhãn sai đã dạy AI quy luật sai.")+
      " Gắn nhãn đúng là việc rất quan trọng khi dạy AI.";
    if(ctx&&ctx.onDone)ctx.onDone();
  });
  el.appendChild(stage); el.appendChild(teach); el.appendChild(st.el); el.appendChild(note);
};

/* 3.3 Dữ liệu nhiều và đa dạng */
M.dadang=function(el,ctx){
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"Em chụp ảnh cây phượng ở sân trường để dạy AI. <b>Kéo 3 thanh</b> để đổi độ đa dạng của bộ ảnh, xem AI nhận diện cây trong ngày mưa, chụp từ xa."));
  var goc=slider("Số góc chụp khác nhau",1,5,1,1,"góc");
  var sang=slider("Điều kiện ánh sáng (nắng, râm, mưa, chiều…)",1,5,1,1,"kiểu");
  var nen=slider("Phông nền khác nhau",1,5,1,1,"nền");
  var ctl=h("div","controls");
  ctl.appendChild(goc.wrap); ctl.appendChild(sang.wrap); ctl.appendChild(nen.wrap);
  var bPhu=bar("Độ phủ các trường hợp"); var bDung=bar("AI nhận diện đúng ca lạ (mưa, xa)");
  var st=stats([["1","Ảnh khác nhau tối đa"],["—","Kết luận"]]);
  var note=notice("","Nhiều ảnh giống hệt nhau vẫn thiếu đa dạng.");
  var touched=false;
  function render(){
    var a=+goc.input.value,b=+sang.input.value,c=+nen.input.value;
    var combos=a*b*c, phu=Math.round(combos/125*100);
    var dung=Math.round(35+65*Math.sqrt(combos/125));
    bPhu.set(phu,phu+"%"); bDung.set(dung,dung+"%");
    st.set(0,combos); st.set(1,combos>=60?"Đa dạng tốt":combos>=20?"Khá":"Còn nghèo");
    note.innerHTML=combos>=60?"<b>Bộ ảnh đa dạng!</b> AI học đặc điểm chung của cây phượng nên gặp mưa hay góc lạ vẫn nhận ra.":
      combos>=20?"Bộ ảnh đã khá hơn. Thêm góc chụp, ánh sáng và phông nền nữa để AI vững hơn với ca lạ.":
      "<b>Bộ ảnh còn nghèo:</b> AI dễ học thuộc một góc, một kiểu nắng. Gặp ngày mưa chụp từ xa là đoán sai.";
    if(touched&&ctx&&ctx.onDone)ctx.onDone();
  }
  [goc,sang,nen].forEach(function(s){ s.input.addEventListener("input",function(){touched=true;render();}); });
  el.appendChild(stage); el.appendChild(ctl); el.appendChild(bPhu.el); el.appendChild(bDung.el);
  el.appendChild(st.el); el.appendChild(note); render();
};

/* 3.4 Dữ liệu sạch và dữ liệu bẩn */
M.dulieuban=function(el,ctx){
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"Kho ảnh dạy AI có nhãn sai và ảnh mờ, trùng. <b>Kéo thanh</b> để đổi mức bẩn, rồi thử <b>lọc sạch</b> xem AI khá lên bao nhiêu."));
  var sai=slider("Ảnh gắn nhãn sai",0,50,20,5,"%");
  var mo=slider("Ảnh mờ hoặc trùng lặp",0,50,20,5,"%");
  var ctl=h("div","controls"); ctl.appendChild(sai.wrap); ctl.appendChild(mo.wrap);
  var bAI=bar("AI đoán đúng ảnh mới");
  var st=stats([["—","Mức bẩn của dữ liệu"],["Chưa lọc","Trạng thái"]]);
  var note=notice("","Dữ liệu bẩn làm AI học quy luật sai, dù AI có giỏi đến đâu.");
  var daLoc=false;
  function render(){
    var s=+sai.input.value,m=+mo.input.value;
    if(daLoc){ s=Math.round(s*0.2); m=Math.round(m*0.2); }
    var dung=Math.max(30,Math.round(97-s*0.9-m*0.4));
    bAI.set(dung,dung+"%");
    st.set(0,(s+m)+"%"); st.set(1,daLoc?"Đã lọc sạch":"Chưa lọc");
    note.innerHTML=daLoc?"<b>Đã lọc:</b> bỏ ảnh mờ, trùng và sửa nhãn sai, AI đoán đúng lên <b>"+dung+"%</b>. Làm sạch dữ liệu là việc của con người trước khi dạy AI.":
      dung>=85?"Dữ liệu khá sạch, AI đoán đúng <b>"+dung+"%</b>. Kéo thanh bẩn lên cao để thấy AI tụt xuống.":
      "Dữ liệu bẩn khiến AI chỉ đúng <b>"+dung+"%</b>. Nhãn sai hại hơn ảnh mờ, vì AI học thẳng quy luật sai.";
  }
  [sai,mo].forEach(function(x){ x.input.addEventListener("input",function(){daLoc=false;render();}); });
  var loc=h("button","btn","Lọc sạch dữ liệu");
  loc.addEventListener("click",function(){ daLoc=true; render();
    if(ctx&&ctx.onDone)ctx.onDone(); });
  el.appendChild(stage); el.appendChild(ctl); el.appendChild(bAI.el); el.appendChild(st.el);
  el.appendChild(loc); el.appendChild(note); render();
};

/* 3.5 Dữ liệu cá nhân của em */
M.dulieucanhan=function(el,ctx){
  var items=[["Món ăn em thích nhất",1],["Địa chỉ nhà của em",0],["Màu sắc em yêu thích",1],
    ["Mật khẩu tài khoản của em",0],["Số điện thoại của bố mẹ",0],["Tên câu lạc bộ em tham gia",1],
    ["Ảnh chụp rõ mặt kèm tên trường, lớp",0],["Loài cây em thích trồng",1]];
  var share=items.map(function(){return false;}), done=false;
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"Một ứng dụng lạ xin thông tin của em. <b>Bấm chọn những thứ em cho phép chia sẻ</b>, giữ riêng phần còn lại."));
  var grid=h("div"); grid.style.cssText="display:flex;flex-wrap:wrap;gap:8px";
  var btns=items.map(function(it,i){
    var b=h("button","chip",it[0]);
    b.addEventListener("click",function(){ if(done)return; share[i]=!share[i];
      b.className="chip"+(share[i]?" on":""); });
    grid.appendChild(b); return b;
  });
  stage.appendChild(grid);
  var note=notice("","Nhớ: thông tin gửi đi có thể bị lưu lại. Dữ liệu cá nhân nhạy cảm phải giữ riêng, kể cả với AI.");
  var check=h("button","btn","Kiểm tra mức an toàn");
  check.addEventListener("click",function(){
    if(done)return; done=true; var dung=0, nguy=[];
    items.forEach(function(it,i){
      if(share[i]===!!it[1])dung++;
      else if(share[i]&&!it[1])nguy.push(it[0]);
      btns[i].style.outline="2px solid "+(share[i]===!!it[1]?"var(--accent)":"#dc2626");
    });
    note.className="notice "+(nguy.length?"bad":dung===items.length?"":"warn");
    note.innerHTML=nguy.length?"<b>Nguy hiểm:</b> em đã chia sẻ "+nguy.join(", ")+
      ". Đây là dữ liệu cá nhân nhạy cảm, người xấu có thể lợi dụng. Hãy báo thầy cô hoặc bố mẹ ngay nếu lỡ gửi thật.":
      dung===items.length?"<b>An toàn tuyệt đối!</b> Em chỉ chia sẻ sở thích chung chung và giữ riêng mọi dữ liệu cá nhân.":
      "<b>An toàn:</b> em không lộ dữ liệu nhạy cảm. Một vài sở thích chung chung chia sẻ cũng không sao.";
    if(ctx&&ctx.onDone)ctx.onDone();
  });
  el.appendChild(stage); el.appendChild(check); el.appendChild(note);
};

/* 3.6 Bảng dữ liệu đầu tiên */
M.bangdulieu=function(el,ctx){
  var mons=["Toán","Tin học","Mĩ thuật","Âm nhạc"], chon=1, rows=[];
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"Khảo sát môn yêu thích của lớp. <b>Chọn môn rồi bấm Thêm một bạn</b>: mỗi bạn là một hàng mới trong bảng dữ liệu."));
  var segEl=seg(mons,function(i){chon=i;});
  var tbl=h("table","c100-table","<thead><tr><th>STT</th><th>Bạn</th><th>Môn yêu thích</th></tr></thead><tbody></tbody>");
  var st=stats([["0","Hàng dữ liệu"],["—","Môn được chọn nhiều nhất"]]);
  var note=notice("","Bảng có hàng và cột rõ ràng thì đếm, lọc và dạy AI đều dễ.");
  function render(){
    var dem=[0,0,0,0], html="";
    rows.forEach(function(m,i){ dem[m]++;
      html+="<tr><td>"+(i+1)+"</td><td>Bạn "+(i+1)+"</td><td>"+mons[m]+"</td></tr>"; });
    tbl.querySelector("tbody").innerHTML=html||"<tr><td colspan='3'>Chưa có hàng nào. Hãy thêm bạn đầu tiên.</td></tr>";
    var max=Math.max.apply(null,dem), top=mons.filter(function(_,i){return dem[i]===max&&max>0;});
    st.set(0,rows.length); st.set(1,rows.length?top.join(" và ")+" ("+max+")":"—");
    note.innerHTML=rows.length>=8?"<b>Bảng đã có "+rows.length+" hàng.</b> Môn dẫn đầu: "+top.join(" và ")+
      ". Dữ liệu xếp gọn thế này, máy tính đếm và học rất nhanh.":
      "Đã có <b>"+rows.length+" hàng</b>. Thêm tiếp để bảng đủ lớn, xu hướng sẽ rõ dần.";
  }
  var add=h("button","btn","Thêm một bạn");
  add.addEventListener("click",function(){ rows.push(chon); render();
    if(rows.length>=8&&ctx&&ctx.onDone)ctx.onDone(); });
  var del=h("button","btn","Xóa hàng cuối");
  del.addEventListener("click",function(){ rows.pop(); render(); });
  var btnrow=h("div","btnrow"); btnrow.appendChild(add); btnrow.appendChild(del);
  el.appendChild(stage); el.appendChild(segEl); el.appendChild(tbl);
  el.appendChild(st.el); el.appendChild(btnrow); el.appendChild(note); render();
};

/* 3.7 Đếm và biểu đồ dữ liệu */
M.bieudo=function(el,ctx){
  var clubs=["Bóng đá","Cờ vua","Vẽ tranh","Robot"];
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"Lớp đăng kí câu lạc bộ. <b>Kéo các thanh</b> để đổi số bạn chọn từng câu lạc bộ, biểu đồ cột sẽ thay đổi theo."));
  var sliders=clubs.map(function(c,i){ return slider(c,0,20,[8,5,11,7][i],1,"bạn"); });
  var ctl=h("div","controls");
  sliders.forEach(function(s){ ctl.appendChild(s.wrap); });
  var bars=clubs.map(function(c){ return bar(c); });
  var st=stats([["0","Tổng số bạn"],["—","Đông nhất"],["—","Ít nhất"]]);
  var note=notice("","Cột cao nhất là nhóm đông nhất — mắt nhìn ra ngay, AI cũng đếm như vậy.");
  var touched=false;
  function render(){
    var vals=sliders.map(function(s){return +s.input.value;});
    var max=Math.max.apply(null,vals), tong=vals.reduce(function(a,b){return a+b;},0);
    bars.forEach(function(b,i){ b.set(max?vals[i]/max*100:0,vals[i]+" bạn"); });
    var dong=clubs.filter(function(_,i){return vals[i]===max;});
    var min=Math.min.apply(null,vals), it=clubs.filter(function(_,i){return vals[i]===min;});
    st.set(0,tong); st.set(1,dong.join(", ")); st.set(2,it.join(", "));
    note.innerHTML="Tổng <b>"+tong+" bạn</b>. Đông nhất: <b>"+dong.join(", ")+"</b> ("+max+
      " bạn), ít nhất: <b>"+it.join(", ")+"</b> ("+min+" bạn). Biểu đồ biến con số thành hình để thấy mẫu nhanh hơn.";
    if(touched&&ctx&&ctx.onDone)ctx.onDone();
  }
  sliders.forEach(function(s){ s.input.addEventListener("input",function(){touched=true;render();}); });
  el.appendChild(stage); el.appendChild(ctl);
  bars.forEach(function(b){ el.appendChild(b.el); });
  el.appendChild(st.el); el.appendChild(note); render();
};

/* 3.8 Dữ liệu huấn luyện và kiểm tra */
M.huanluyenkiemtra=function(el,ctx){
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"Em có 100 ảnh đã gắn nhãn. <b>Kéo thanh</b> để chia: bao nhiêu ảnh để AI học, bao nhiêu ảnh giữ riêng để kiểm tra."));
  var chia=slider("Ảnh dành cho huấn luyện",50,95,80,5,"ảnh");
  var ctl=h("div","controls"); ctl.appendChild(chia.wrap);
  var bHoc=bar("AI học được quy luật"); var bTin=bar("Độ tin cậy của bài kiểm tra");
  var st=stats([["80","Ảnh huấn luyện"],["20","Ảnh kiểm tra"],["—","Đánh giá cách chia"]]);
  var note=notice("","Giống ôn bài: học bằng bài có đáp án, kiểm tra bằng bài mới chưa thấy.");
  var touched=false;
  function render(){
    var hoc=+chia.input.value, kiem=100-hoc;
    var diemHoc=Math.round(55+45*(1-Math.exp(-hoc/45)));
    var diemTin=Math.round(Math.min(100,kiem*4));
    bHoc.set(diemHoc,diemHoc+"%"); bTin.set(diemTin,diemTin+"%");
    st.set(0,hoc); st.set(1,kiem);
    var danh=hoc>=70&&hoc<=85?"Cân bằng tốt":hoc>85?"Kiểm tra quá ít":"Học còn ít";
    st.set(2,danh);
    note.innerHTML=hoc>85?"<b>Ảnh kiểm tra chỉ còn "+kiem+".</b> AI học nhiều nhưng bài kiểm tra quá ít, điểm số dễ may rủi, chưa tin được.":
      hoc<70?"<b>Ảnh huấn luyện chỉ "+hoc+".</b> Bài kiểm tra đáng tin nhưng AI chưa học đủ ví dụ nên còn yếu.":
      "<b>Cách chia cân bằng:</b> "+hoc+" ảnh để học, "+kiem+" ảnh mới để kiểm tra. Đây là cách người ta thường chia dữ liệu.";
    if(touched&&ctx&&ctx.onDone)ctx.onDone();
  }
  chia.input.addEventListener("input",function(){touched=true;render();});
  el.appendChild(stage); el.appendChild(ctl); el.appendChild(bHoc.el); el.appendChild(bTin.el);
  el.appendChild(st.el); el.appendChild(note); render();
};

/* 3.9 Thiên kiến từ dữ liệu */
M.thienkien=function(el,ctx){
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"AI nghe giọng nói học từ bản ghi của hai nhóm bạn: giọng miền Bắc và giọng miền Nam. <b>Kéo thanh</b> để đổi tỉ lệ dữ liệu của mỗi nhóm."));
  var ti=slider("Dữ liệu giọng miền Bắc trong bộ dạy",10,90,50,10,"%");
  var ctl=h("div","controls"); ctl.appendChild(ti.wrap);
  var bBac=bar("AI nghe đúng giọng miền Bắc"); var bNam=bar("AI nghe đúng giọng miền Nam");
  var st=stats([["0 điểm","Chênh lệch giữa hai nhóm"],["—","Mức công bằng"]]);
  var note=notice("","AI không ghét nhóm nào; nó chỉ giỏi với nhóm có nhiều dữ liệu hơn.");
  var touched=false;
  function render(){
    var bac=+ti.input.value, nam=100-bac;
    var dungBac=Math.round(60+38*(1-Math.exp(-bac/35)));
    var dungNam=Math.round(60+38*(1-Math.exp(-nam/35)));
    bBac.set(dungBac,dungBac+"%"); bNam.set(dungNam,dungNam+"%");
    var lech=Math.abs(dungBac-dungNam);
    st.set(0,lech+" điểm"); st.set(1,lech<=3?"Công bằng":lech<=8?"Hơi lệch":"Thiên kiến rõ");
    note.innerHTML=lech<=3?"<b>Dữ liệu cân bằng:</b> hai nhóm được AI nghe đúng gần như nhau. Đây là cách chống thiên kiến.":
      "<b>Thiên kiến xuất hiện:</b> nhóm ít dữ liệu bị AI nghe sai nhiều hơn, chênh "+lech+
      " điểm. Muốn công bằng, phải bổ sung dữ liệu cho nhóm đang thiếu.";
    if(touched&&ctx&&ctx.onDone)ctx.onDone();
  }
  ti.input.addEventListener("input",function(){touched=true;render();});
  el.appendChild(stage); el.appendChild(ctl); el.appendChild(bBac.el); el.appendChild(bNam.el);
  el.appendChild(st.el); el.appendChild(note); render();
};

/* 3.10 Nuôi AI bằng dữ liệu tốt */
M.nuoiai=function(el,ctx){
  var viec=[["Thu thập đủ nhiều ví dụ",20],["Ví dụ đa dạng: nhiều góc, màu, hoàn cảnh",25],
    ["Gắn nhãn đúng cho từng ví dụ",25],["Lọc bỏ ảnh mờ, trùng, sai",15],
    ["Giữ riêng dữ liệu cá nhân nhạy cảm",15]];
  var on=viec.map(function(){return false;});
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"Em chuẩn bị dữ liệu nuôi một AI mới. <b>Bấm chọn những việc em sẽ làm</b> và xem chất lượng dữ liệu tăng lên."));
  var grid=h("div"); grid.style.cssText="display:flex;flex-wrap:wrap;gap:8px";
  viec.forEach(function(v,i){
    var b=h("button","chip",v[0]);
    b.addEventListener("click",function(){ on[i]=!on[i];
      b.className="chip"+(on[i]?" on":""); render(); });
    grid.appendChild(b);
  });
  stage.appendChild(grid);
  var bChat=bar("Chất lượng dữ liệu");
  var st=stats([["0/100","Điểm dữ liệu"],["—","AI sẽ học thế nào"]]);
  var note=notice("","Dữ liệu là thức ăn của AI: ăn tốt thì lớn giỏi.");
  function render(){
    var diem=0; viec.forEach(function(v,i){ if(on[i])diem+=v[1]; });
    bChat.set(diem,diem+"/100"); st.set(0,diem+"/100");
    st.set(1,diem===100?"Học giỏi, công bằng":diem>=70?"Khá tốt":diem>=40?"Còn yếu":"Dễ học sai");
    note.className="notice "+(diem===100?"":diem>=70?"":"warn");
    note.innerHTML=diem===100?"<b>Dữ liệu hoàn hảo!</b> Đủ, đa dạng, nhãn đúng, sạch và an toàn — AI được nuôi tốt nhất.":
      diem>=70?"Dữ liệu khá tốt rồi. Làm nốt các việc còn lại để AI học giỏi và công bằng hơn.":
      "Dữ liệu còn thiếu nhiều mặt. AI ăn dữ liệu kém sẽ học sai và thiên kiến.";
    if(diem===100&&ctx&&ctx.onDone)ctx.onDone();
  }
  el.appendChild(stage); el.appendChild(bChat.el); el.appendChild(st.el); el.appendChild(note); render();
};

/* 4.1 Học từ ví dụ */
M.hoctuvidu=function(el,ctx){
  var n=0;
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"Dạy AI nhận ra lá bàng. <b>Bấm Thêm ví dụ</b> để đưa thêm 5 ảnh lá đã gắn nhãn, xem AI tiến bộ thế nào với ảnh lá mới."));
  var bDung=bar("AI nhận diện đúng ảnh lá mới");
  var st=stats([["0","Ví dụ đã dạy"],["Đoán mò","Mức độ của AI"]]);
  var note=notice("","Chưa có ví dụ nào, AI chỉ đoán mò như tung đồng xu.");
  function render(){
    var dung=Math.round(50+47*(1-Math.exp(-n/35)));
    bDung.set(dung,dung+"%"); st.set(0,n);
    st.set(1,n===0?"Đoán mò":n<20?"Mới học":n<60?"Khá giỏi":"Giỏi và vững");
    note.innerHTML=n===0?"Chưa có ví dụ nào, AI chỉ đoán mò như tung đồng xu.":
      n<20?"Mới <b>"+n+" ví dụ</b>, AI bắt đầu thấy điểm chung của lá bàng nhưng còn sai nhiều.":
      n<60?"<b>"+n+" ví dụ:</b> AI đúng "+dung+"%. Thêm ví dụ vẫn giúp, nhưng mỗi đợt thêm ít tác dụng hơn đợt đầu.":
      "<b>"+n+" ví dụ:</b> AI đã vững ở "+dung+"%. Từ đây, ví dụ đa dạng quan trọng hơn ví dụ nhiều mà giống nhau.";
    if(n>=40&&ctx&&ctx.onDone)ctx.onDone();
  }
  var add=h("button","btn","Thêm 5 ví dụ");
  add.addEventListener("click",function(){ n=Math.min(120,n+5); render(); });
  var reset=h("button","btn","Học lại từ đầu");
  reset.addEventListener("click",function(){ n=0; render(); });
  var btnrow=h("div","btnrow"); btnrow.appendChild(add); btnrow.appendChild(reset);
  el.appendChild(stage); el.appendChild(bDung.el); el.appendChild(st.el);
  el.appendChild(btnrow); el.appendChild(note); render();
};

/* 4.2 Phân loại: xếp vào nhóm */
M.phanloai=function(el,ctx){
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"AI nhìn một quả lạ và xếp vào nhóm. <b>Kéo hai thanh</b> mô tả quả: độ ngọt và kích thước. AI cho mỗi nhóm một mức khả năng."));
  var ngot=slider("Độ ngọt của quả",0,10,7,1,"điểm");
  var to=slider("Kích thước của quả",0,10,5,1,"điểm");
  var ctl=h("div","controls"); ctl.appendChild(ngot.wrap); ctl.appendChild(to.wrap);
  var nhom=["Táo","Cam","Chuối"];
  var bars=nhom.map(function(x){return bar("Khả năng là "+x);});
  var st=stats([["—","AI xếp vào nhóm"],["—","Mức chắc chắn"]]);
  var note=notice("","AI phân loại bằng xác suất, không bao giờ chắc chắn tuyệt đối.");
  var touched=false;
  function render(){
    var s=+ngot.input.value,t=+to.input.value;
    /* điểm giống từng nhóm theo đặc điểm mẫu đã học */
    var diem=[10-Math.abs(s-6)-Math.abs(t-5), 10-Math.abs(s-7)-Math.abs(t-6), 10-Math.abs(s-9)-Math.abs(t-8)];
    var mu=diem.map(function(d){return Math.exp(d/2.2);});
    var tong=mu.reduce(function(a,b){return a+b;},0);
    var pct=mu.map(function(x){return Math.round(x/tong*100);});
    pct[0]+=100-pct.reduce(function(a,b){return a+b;},0);
    bars.forEach(function(b,i){ b.set(pct[i],pct[i]+"%"); });
    var best=pct.indexOf(Math.max.apply(null,pct));
    st.set(0,nhom[best]); st.set(1,pct[best]+"%");
    note.innerHTML="AI xếp quả này vào nhóm <b>"+nhom[best]+"</b> với mức tin cậy <b>"+pct[best]+
      "%</b>. Vẫn còn "+(100-pct[best])+"% khả năng thuộc nhóm khác — AI đoán theo xác suất, không chắc tuyệt đối.";
    if(touched&&ctx&&ctx.onDone)ctx.onDone();
  }
  [ngot,to].forEach(function(x){ x.input.addEventListener("input",function(){touched=true;render();}); });
  el.appendChild(stage); el.appendChild(ctl);
  bars.forEach(function(b){ el.appendChild(b.el); });
  el.appendChild(st.el); el.appendChild(note); render();
};

/* 4.3 Dạy AI phân biệt mèo và chó — sa bàn thiên kiến dữ liệu */
M.meocho=function(el,ctx){
  var MAU={cam:"#f59e0b",đen:"#374151",trắng:"#f8fafc",xám:"#9ca3af"};
  var BO={
    lech:{ten:"Bộ lệch", moTa:"Chỉ có mèo cam; chó thì đen, trắng, xám.",
      train:[["mèo","cam"],["mèo","cam"],["mèo","cam"],["mèo","cam"],
             ["chó","đen"],["chó","đen"],["chó","trắng"],["chó","xám"]]},
    can:{ten:"Bộ cân bằng", moTa:"Mèo và chó đều đủ bốn màu: cam, đen, trắng, xám.",
      train:[["mèo","cam"],["mèo","đen"],["mèo","trắng"],["mèo","xám"],
             ["chó","cam"],["chó","đen"],["chó","trắng"],["chó","xám"]]}
  };
  var KIEM=[["mèo","đen"],["mèo","trắng"],["mèo","xám"],["chó","cam"],["mèo","cam"],["chó","đen"]];
  var bo="lech", giaiDoan=0, daDoan=0, dung=0, quyLuat=null, lichSu={};

  function svgConVat(loai,mau){
    var fill=MAU[mau], net="#1f2937";
    if(loai==="mèo"){
      return "<svg viewBox='0 0 100 100' width='72' height='72' role='img' aria-label='mèo "+mau+"'>"+
        "<polygon points='28,38 34,12 50,30' fill='"+fill+"' stroke='"+net+"' stroke-width='2.5'/>"+
        "<polygon points='72,38 66,12 50,30' fill='"+fill+"' stroke='"+net+"' stroke-width='2.5'/>"+
        "<circle cx='50' cy='56' r='30' fill='"+fill+"' stroke='"+net+"' stroke-width='2.5'/>"+
        "<circle cx='39' cy='52' r='3.5' fill='"+net+"'/><circle cx='61' cy='52' r='3.5' fill='"+net+"'/>"+
        "<polygon points='46,62 54,62 50,68' fill='#e11d48'/>"+
        "<path d='M18 60 L38 63 M19 70 L38 67 M82 60 L62 63 M81 70 L62 67' stroke='"+net+"' stroke-width='2'/>"+
        "<path d='M44 72 Q50 77 56 72' fill='none' stroke='"+net+"' stroke-width='2'/></svg>";
    }
    return "<svg viewBox='0 0 100 100' width='72' height='72' role='img' aria-label='chó "+mau+"'>"+
      "<ellipse cx='24' cy='46' rx='11' ry='24' fill='"+fill+"' stroke='"+net+"' stroke-width='2.5'/>"+
      "<ellipse cx='76' cy='46' rx='11' ry='24' fill='"+fill+"' stroke='"+net+"' stroke-width='2.5'/>"+
      "<circle cx='50' cy='50' r='29' fill='"+fill+"' stroke='"+net+"' stroke-width='2.5'/>"+
      "<circle cx='39' cy='44' r='3.5' fill='"+net+"'/><circle cx='61' cy='44' r='3.5' fill='"+net+"'/>"+
      "<ellipse cx='50' cy='64' rx='15' ry='11' fill='"+fill+"' stroke='"+net+"' stroke-width='2.5'/>"+
      "<ellipse cx='50' cy='59' rx='6' ry='4.5' fill='"+net+"'/>"+
      "<path d='M50 64 L50 70 M42 74 Q50 79 58 74' fill='none' stroke='"+net+"' stroke-width='2'/></svg>";
  }
  function theConVat(loai,mau,nhan){
    var d=h("div"); d.style.cssText="text-align:center;border:1px solid var(--border);border-radius:14px;padding:8px 6px;min-width:92px";
    d.innerHTML=svgConVat(loai,mau)+"<div style='font-weight:700'>"+nhan+"</div>";
    return d;
  }
  function hangThe(){ var d=h("div");
    d.style.cssText="display:flex;flex-wrap:wrap;gap:8px;justify-content:center"; return d; }

  var stage=h("div","stage");
  stage.appendChild(h("p",null,"<b>Em là người dạy AI.</b> Bước 1: chọn bộ dữ liệu. Bước 2: dạy AI học. Bước 3: kiểm tra bằng 6 ảnh mới và xem AI đoán đúng mấy ảnh."));
  var segEl=seg(["Bộ lệch","Bộ cân bằng"],function(i){ bo=i===0?"lech":"can"; khoiDong(); });
  var moTaBo=h("p",null,"");
  var khuTrain=h("div"); var khuQuyLuat=h("div"); var khuKiem=h("div");
  var bDung=bar("AI đoán đúng trong bài kiểm tra");
  var st=stats([["—","Kết quả"],["—","Bộ lệch"],["—","Bộ cân bằng"]]);
  var note=notice("","Hãy chọn một bộ dữ liệu rồi bấm <b>Dạy AI học</b>.");
  var huyHieu=h("div"); huyHieu.style.display="none";
  var nutDay=h("button","btn","Dạy AI học");
  var nutDoan=h("button","btn","AI đoán ảnh tiếp theo");
  var btnrow=h("div","btnrow"); btnrow.appendChild(nutDay); btnrow.appendChild(nutDoan);

  function khoiDong(){
    giaiDoan=0; daDoan=0; dung=0; quyLuat=null;
    moTaBo.innerHTML="<b>"+BO[bo].ten+":</b> "+BO[bo].moTa+" Đây là 8 ảnh có gắn nhãn để dạy AI:";
    khuTrain.innerHTML=""; var hang=hangThe();
    BO[bo].train.forEach(function(c){ hang.appendChild(theConVat(c[0],c[1],c[0]+" "+c[1])); });
    khuTrain.appendChild(hang);
    khuQuyLuat.innerHTML=""; khuKiem.innerHTML="";
    bDung.set(0,"chưa kiểm tra"); st.set(0,"—");
    huyHieu.style.display="none";
    nutDay.disabled=false; nutDoan.disabled=true;
    note.className="notice"; note.innerHTML="Bấm <b>Dạy AI học</b> để AI tự tìm quy luật trong 8 ảnh này.";
  }

  /* AI học thật từ dữ liệu đã chọn: đếm màu đi với loài nào.
     Nếu màu quyết định được loài trong dữ liệu dạy, AI học quy luật tắt theo màu.
     Nếu màu không quyết định được, AI buộc học đặc điểm loài: tai, râu, mõm. */
  function hocQuyLuat(train){
    var dem={};
    train.forEach(function(c){ dem[c[1]]=dem[c[1]]||{}; dem[c[1]][c[0]]=(dem[c[1]][c[0]]||0)+1; });
    var theoMau={}, mauQuyetDinh=true;
    Object.keys(dem).forEach(function(mau){
      var loai=Object.keys(dem[mau]);
      if(loai.length>1)mauQuyetDinh=false;
      theoMau[mau]=loai.sort(function(a,b){return dem[mau][b]-dem[mau][a];})[0];
    });
    return {theoMau:theoMau, dungMau:mauQuyetDinh};
  }
  function aiDoan(loaiThat,mau){
    if(quyLuat.dungMau){
      var d=quyLuat.theoMau[mau];
      return {doan:d, lyDo:"trong dữ liệu dạy, màu "+mau+" luôn đi với "+d+", nên AI đoán theo màu"};
    }
    return {doan:loaiThat, lyDo:"màu không quyết định được loài, AI nhìn tai, râu và mõm để đoán"};
  }

  nutDay.addEventListener("click",function(){
    if(giaiDoan!==0)return; giaiDoan=1;
    quyLuat=hocQuyLuat(BO[bo].train);
    var html;
    if(quyLuat.dungMau){
      var phan=Object.keys(quyLuat.theoMau).map(function(mau){
        return "màu <b>"+mau+"</b> → "+quyLuat.theoMau[mau]; }).join(" · ");
      html="<b>AI đã học xong và tự rút quy luật:</b> "+phan+
        ". AI thấy màu khớp hoàn hảo với loài trong dữ liệu dạy, nên học quy luật tắt theo màu lông, không học tai, râu, mõm.";
    }else{
      html="<b>AI đã học xong và tự rút quy luật:</b> màu cam, đen, trắng, xám đều có ở cả mèo lẫn chó, "+
        "nên màu không giúp phân biệt. AI buộc phải học đặc điểm thật của loài: mèo tai nhọn, râu dài; chó tai cụp, mõm dài.";
    }
    khuQuyLuat.innerHTML=""; khuQuyLuat.appendChild(notice(quyLuat.dungMau?"warn":"",html));
    khuKiem.innerHTML=""; khuKiem.appendChild(h("p",null,"<b>Bài kiểm tra:</b> 6 ảnh mới AI chưa từng thấy. Bấm <b>AI đoán ảnh tiếp theo</b> từng ảnh một."));
    var hang=hangThe(); hang.id=""; khuKiem.appendChild(hang);
    khuKiem._hang=hang;
    nutDay.disabled=true; nutDoan.disabled=false;
    note.innerHTML="AI đã học. Giờ kiểm tra bằng 6 ảnh mới: mèo đen, mèo trắng, mèo xám, chó cam, mèo cam, chó đen.";
  });

  nutDoan.addEventListener("click",function(){
    if(giaiDoan!==1||daDoan>=KIEM.length)return;
    var c=KIEM[daDoan], kq=aiDoan(c[0],c[1]), ok=kq.doan===c[0];
    if(ok)dung++; daDoan++;
    var the=theConVat(c[0],c[1],c[0]+" "+c[1]);
    var dong=h("div",null,"AI đoán: <b>"+kq.doan+"</b><br><b style='color:"+(ok?"var(--accent)":"#dc2626")+"'>"+(ok?"ĐÚNG":"SAI")+"</b>");
    dong.style.fontSize="14px"; the.appendChild(dong);
    the.style.outline="2px solid "+(ok?"var(--accent)":"#dc2626");
    khuKiem._hang.appendChild(the);
    bDung.set(dung/KIEM.length*100,dung+"/"+KIEM.length+" ảnh đúng");
    st.set(0,dung+"/"+daDoan+" đã đoán");
    note.className="notice "+(ok?"":"bad");
    note.innerHTML="Ảnh "+daDoan+"/6 là <b>"+c[0]+" "+c[1]+"</b>. AI đoán <b>"+kq.doan+"</b> — "+
      (ok?"đúng":"sai")+", vì "+kq.lyDo+".";
    if(daDoan===KIEM.length)ketThuc();
  });

  function ketThuc(){
    giaiDoan=2; nutDoan.disabled=true;
    lichSu[bo]=dung;
    st.set(0,dung+"/6");
    st.set(1,lichSu.lech!=null?lichSu.lech+"/6":"chưa thử");
    st.set(2,lichSu.can!=null?lichSu.can+"/6":"chưa thử");
    var bang="<table class='c100-table'><thead><tr><th>Ảnh kiểm tra</th><th>AI đoán</th><th>Kết quả</th></tr></thead><tbody>";
    KIEM.forEach(function(c){ var kq=aiDoan(c[0],c[1]);
      bang+="<tr><td>"+c[0]+" "+c[1]+"</td><td>"+kq.doan+"</td><td>"+
        (kq.doan===c[0]?"Đúng":"Sai")+"</td></tr>"; });
    bang+="</tbody></table>";
    khuKiem.appendChild(h("div",null,bang));
    if(dung===KIEM.length){
      huyHieu.style.cssText="display:block;text-align:center;border:2px solid var(--accent);border-radius:16px;padding:14px;font-weight:800;color:var(--accent)";
      huyHieu.innerHTML="HUY HIỆU NGƯỜI DẠY AI GIỎI<br><span style='font-weight:600;color:var(--muted)'>AI đoán đúng 6/6 nhờ dữ liệu cân bằng, đủ màu cho cả hai loài.</span>";
    }
    var conLai=bo==="lech"?"bộ cân bằng":"bộ lệch";
    var daThuCaHai=lichSu.lech!=null&&lichSu.can!=null;
    note.className="notice "+(dung===KIEM.length?"":"bad");
    note.innerHTML=dung===KIEM.length?
      "<b>Đúng 6/6!</b> Dữ liệu cân bằng buộc AI học đặc điểm thật của loài nên gặp màu nào cũng đoán đúng."+
      (daThuCaHai?" So sánh hai lần dạy: bộ lệch đúng "+lichSu.lech+"/6, bộ cân bằng đúng "+lichSu.can+
        "/6. Cùng một AI, khác nhau chỉ ở dữ liệu — đó là <b>thiên kiến từ dữ liệu</b>.":
        " Giờ thử dạy lại bằng <b>"+conLai+"</b> ở phía trên để so sánh.") :
      "<b>Chỉ đúng "+dung+"/6.</b> AI không kém sẵn: dữ liệu lệch đã dạy nó quy luật tắt theo màu lông, "+
      "nên mèo đen, trắng, xám và chó cam đều bị đoán sai. Đó là <b>thiên kiến từ dữ liệu</b>."+
      (daThuCaHai?" So sánh hai lần dạy: bộ lệch đúng "+lichSu.lech+"/6, bộ cân bằng đúng "+lichSu.can+"/6.":
        " Hãy chọn <b>"+conLai+"</b> ở phía trên, dạy lại và kiểm tra lại 6 ảnh này.");
    if(ctx&&ctx.onDone)ctx.onDone();
  }

  el.appendChild(stage); el.appendChild(segEl); el.appendChild(moTaBo);
  el.appendChild(khuTrain); el.appendChild(btnrow); el.appendChild(khuQuyLuat);
  el.appendChild(khuKiem); el.appendChild(bDung.el); el.appendChild(st.el);
  el.appendChild(huyHieu); el.appendChild(note); khoiDong();
};

/* 4.4 Dự đoán số: hồi quy */
M.hoiquy=function(el,ctx){
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"AI dự đoán chiều cao cây đậu. <b>Kéo hai thanh</b>: số ngày trồng và giờ nắng mỗi ngày. Đáp án là một con số, không phải một nhóm."));
  var ngay=slider("Số ngày trồng",1,20,10,1,"ngày");
  var nang=slider("Giờ nắng mỗi ngày",1,10,6,1,"giờ");
  var ctl=h("div","controls"); ctl.appendChild(ngay.wrap); ctl.appendChild(nang.wrap);
  var svgWrap=h("div");
  var st=stats([["—","Chiều cao dự đoán"],["—","Khoảng có thể lệch"]]);
  var note=notice("","Hồi quy cho con số ước lượng theo mẫu đã học, không phải con số chắc chắn.");
  var touched=false;
  function cao(d,s){ return 2+d*(0.7+s*0.16); }
  function render(){
    var d=+ngay.input.value,s=+nang.input.value, hgt=cao(d,s);
    var pts="",x,y;
    for(var i=1;i<=20;i++){ x=30+i*15; y=170-cao(i,s)*3.4;
      pts+=(i===1?"M":"L")+x+" "+Math.max(12,y).toFixed(1)+" "; }
    var px=30+d*15, py=Math.max(12,170-hgt*3.4);
    svgWrap.innerHTML="<svg viewBox='0 0 360 190' width='100%' role='img' aria-label='Đường dự đoán chiều cao cây'>"+
      "<line x1='30' y1='170' x2='345' y2='170' stroke='var(--border)' stroke-width='2'/>"+
      "<line x1='30' y1='170' x2='30' y2='12' stroke='var(--border)' stroke-width='2'/>"+
      "<path d='"+pts+"' fill='none' stroke='var(--accent)' stroke-width='3'/>"+
      "<circle cx='"+px+"' cy='"+py+"' r='7' fill='var(--accent2)' stroke='var(--accent)' stroke-width='2'/>"+
      "<text x='345' y='186' text-anchor='end' fill='var(--muted)' font-size='12'>số ngày</text>"+
      "<text x='8' y='20' fill='var(--muted)' font-size='12'>cm</text></svg>";
    st.set(0,hgt.toFixed(1)+" cm");
    st.set(1,"± "+(1.5+d*0.12).toFixed(1)+" cm");
    note.innerHTML="Sau <b>"+d+" ngày</b>, nắng <b>"+s+" giờ/ngày</b>, AI dự đoán cây cao khoảng <b>"+
      hgt.toFixed(1)+" cm</b>. Cây thật có thể lệch vài cm vì đất, nước và hạt giống khác nhau — dự đoán số luôn kèm khoảng lệch.";
    if(touched&&ctx&&ctx.onDone)ctx.onDone();
  }
  [ngay,nang].forEach(function(x){ x.input.addEventListener("input",function(){touched=true;render();}); });
  el.appendChild(stage); el.appendChild(ctl); el.appendChild(svgWrap);
  el.appendChild(st.el); el.appendChild(note); render();
};

/* 4.5 Mạng nơ-ron thu nhỏ */
M.noron=function(el,ctx){
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"Một nơ-ron nhỏ đoán mèo hay chó từ 3 dấu hiệu. <b>Kéo các thanh</b> mức rõ của từng dấu hiệu; mỗi mối nối có trọng số riêng."));
  var tai=slider("Tai nhọn rõ đến đâu",0,10,8,1,"điểm");
  var rau=slider("Râu dài rõ đến đâu",0,10,7,1,"điểm");
  var mom=slider("Mõm dài rõ đến đâu",0,10,2,1,"điểm");
  var ctl=h("div","controls");
  ctl.appendChild(tai.wrap); ctl.appendChild(rau.wrap); ctl.appendChild(mom.wrap);
  var svgWrap=h("div");
  var bMeo=bar("Khả năng là mèo");
  var st=stats([["—","AI đoán"],["—","Tổng điểm có trọng số"]]);
  var note=notice("","Trọng số cho biết dấu hiệu nào quan trọng hơn khi quyết định.");
  var touched=false;
  function render(){
    var a=+tai.input.value,b=+rau.input.value,c=+mom.input.value;
    var tong=a*0.45+b*0.35-c*0.55-1.2;
    var p=Math.round(100/(1+Math.exp(-tong/2)));
    var ys=[35,85,135], vals=[a,b,c], ws=["×0,45","×0,35","×−0,55"];
    var lines=ys.map(function(y,i){
      return "<line x1='130' y1='"+y+"' x2='275' y2='85' stroke='"+(i===2?"#dc2626":"var(--accent)")+
        "' stroke-width='"+(1+vals[i]/3)+"'/>"+
        "<circle cx='105' cy='"+y+"' r='24' fill='var(--accent2)' opacity='0.35' stroke='var(--accent)' stroke-width='2'/>"+
        "<text x='105' y='"+(y+5)+"' text-anchor='middle' font-size='15' font-weight='700' fill='var(--muted)'>"+vals[i]+"</text>"+
        "<text x='196' y='"+(y+(85-y)/2-6)+"' text-anchor='middle' font-size='12' fill='var(--muted)'>"+ws[i]+"</text>";
    }).join("");
    var nhan=["Tai nhọn","Râu dài","Mõm dài"].map(function(t,i){
      return "<text x='72' y='"+(ys[i]+5)+"' text-anchor='end' font-size='13' fill='var(--muted)'>"+t+"</text>"; }).join("");
    svgWrap.innerHTML="<svg viewBox='0 0 360 170' width='100%' role='img' aria-label='Mạng nơ-ron thu nhỏ'>"+
      nhan+lines+
      "<circle cx='300' cy='85' r='30' fill='var(--accent)' opacity='0.25' stroke='var(--accent)' stroke-width='3'/>"+
      "<text x='300' y='82' text-anchor='middle' font-size='14' font-weight='800' fill='var(--muted)'>"+(p>=50?"MÈO":"CHÓ")+"</text>"+
      "<text x='300' y='100' text-anchor='middle' font-size='12' fill='var(--muted)'>"+p+"%</text></svg>";
    bMeo.set(p,p+"%"); st.set(0,p>=50?"Mèo":"Chó"); st.set(1,tong.toFixed(1));
    note.innerHTML="Tai nhọn và râu dài kéo điểm về phía mèo, mõm dài kéo về phía chó. Tổng điểm "+
      tong.toFixed(1)+" cho khả năng là mèo <b>"+p+"%</b>. Mạng lớn có hàng triệu nơ-ron nhỏ như thế nối với nhau.";
    if(touched&&ctx&&ctx.onDone)ctx.onDone();
  }
  [tai,rau,mom].forEach(function(x){ x.input.addEventListener("input",function(){touched=true;render();}); });
  el.appendChild(stage); el.appendChild(ctl); el.appendChild(svgWrap);
  el.appendChild(bMeo.el); el.appendChild(st.el); el.appendChild(note); render();
};

/* 4.6 Huấn luyện: thử, sai, sửa */
M.thusaisua=function(el,ctx){
  var vong=0, loi=100, lichSu=[];
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"Huấn luyện AI nhận diện chữ viết tay. <b>Bấm Huấn luyện một vòng</b>: AI đoán, đo lỗi, tự điều chỉnh một chút rồi lặp lại."));
  var svgWrap=h("div");
  var bDung=bar("AI đoán đúng chữ mới");
  var st=stats([["0","Vòng đã huấn luyện"],["100","Mức lỗi hiện tại"]]);
  var note=notice("","Chưa huấn luyện, lỗi còn cao nhất. Hãy chạy vòng đầu tiên.");
  function render(){
    var dung=Math.round(100-loi*0.55);
    bDung.set(dung,dung+"%"); st.set(0,vong); st.set(1,Math.round(loi));
    var cot=lichSu.map(function(v,i){
      var hh=Math.max(4,v*1.1), x=20+i*26;
      return "<rect x='"+x+"' y='"+(125-hh)+"' width='18' height='"+hh+"' rx='3' fill='var(--accent)'/>"+
        "<text x='"+(x+9)+"' y='140' text-anchor='middle' font-size='10' fill='var(--muted)'>"+(i+1)+"</text>";
    }).join("");
    svgWrap.innerHTML="<svg viewBox='0 0 360 148' width='100%' role='img' aria-label='Mức lỗi qua từng vòng huấn luyện'>"+
      (lichSu.length?cot:"<text x='180' y='70' text-anchor='middle' fill='var(--muted)' font-size='14'>Chưa có vòng huấn luyện nào</text>")+
      "<text x='20' y='16' font-size='12' fill='var(--muted)'>Mức lỗi từng vòng (cột càng thấp càng tốt)</text></svg>";
    note.innerHTML=vong===0?"Chưa huấn luyện, lỗi còn cao nhất. Hãy chạy vòng đầu tiên.":
      loi>25?"Vòng <b>"+vong+"</b>: lỗi còn "+Math.round(loi)+". AI đang sửa dần sau mỗi lần sai, hãy huấn luyện tiếp.":
      loi>9?"Vòng <b>"+vong+"</b>: lỗi xuống còn "+Math.round(loi)+", AI đoán đúng "+dung+"%. Tiến bộ chậm dần vì lỗi dễ đã sửa hết.":
      "<b>Vòng "+vong+": lỗi chỉ còn "+Math.round(loi)+".</b> AI đã học tốt. Huấn luyện thêm nữa lợi ích rất ít, còn dễ học quá thuộc.";
    if(vong>=8&&ctx&&ctx.onDone)ctx.onDone();
  }
  var train=h("button","btn","Huấn luyện một vòng");
  train.addEventListener("click",function(){
    if(vong>=12)return; vong++;
    loi=Math.max(4,loi*0.74+(vong%3));
    lichSu.push(loi); render();
    if(vong>=12)train.disabled=true;
  });
  var reset=h("button","btn","Huấn luyện lại từ đầu");
  reset.addEventListener("click",function(){ vong=0; loi=100; lichSu=[]; train.disabled=false; render(); });
  var btnrow=h("div","btnrow"); btnrow.appendChild(train); btnrow.appendChild(reset);
  el.appendChild(stage); el.appendChild(svgWrap); el.appendChild(bDung.el);
  el.appendChild(st.el); el.appendChild(btnrow); el.appendChild(note); render();
};

/* 4.7 Học quá thuộc (overfitting) */
M.quathuoc=function(el,ctx){
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"AI học trên một bộ ảnh nhỏ. <b>Kéo thanh số vòng huấn luyện</b> và so điểm ở bài đã học với bài kiểm tra mới."));
  var vong=slider("Số vòng huấn luyện",1,30,6,1,"vòng");
  var ctl=h("div","controls"); ctl.appendChild(vong.wrap);
  var bCu=bar("Đúng ở dữ liệu đã học"); var bMoi=bar("Đúng ở dữ liệu mới");
  var st=stats([["—","Chênh lệch thuộc lòng"],["—","Đánh giá"]]);
  var note=notice("","Học vừa đủ thì giỏi thật; học quá lâu trên ít dữ liệu thì thuộc lòng.");
  var touched=false;
  function render(){
    var v=+vong.input.value;
    var cu=Math.round(60+40*(1-Math.exp(-v/6)));
    var moi=Math.round(v<=10?55+35*(1-Math.exp(-v/5)):88-(v-10)*(v-10)*0.16);
    moi=Math.max(40,moi);
    bCu.set(cu,cu+"%"); bMoi.set(moi,moi+"%");
    st.set(0,(cu-moi)+" điểm");
    st.set(1,v<=10?"Học vừa đủ":v<=18?"Bắt đầu quá thuộc":"Quá thuộc rõ");
    note.innerHTML=v<=10?"<b>"+v+" vòng:</b> AI đúng "+moi+"% ở dữ liệu mới và đang tiến bộ thật. Học tiếp một chút nữa vẫn tốt.":
      v<=18?"<b>"+v+" vòng:</b> điểm bài cũ vẫn tăng lên "+cu+"% nhưng bài mới bắt đầu tụt còn "+moi+"%. AI đang thuộc lòng chi tiết vụn vặt.":
      "<b>"+v+" vòng — học quá thuộc!</b> Bài cũ đúng "+cu+"% mà bài mới chỉ "+moi+"%. Giống học thuộc lòng bài tập, gặp bài đổi số là bí.";
    if(touched&&v>14&&ctx&&ctx.onDone)ctx.onDone();
  }
  vong.input.addEventListener("input",function(){touched=true;render();});
  el.appendChild(stage); el.appendChild(ctl); el.appendChild(bCu.el); el.appendChild(bMoi.el);
  el.appendChild(st.el); el.appendChild(note); render();
};

/* 4.8 Gợi ý của AI */
M.goiy=function(el,ctx){
  var loai=["Thể thao","Khoa học","Vẽ tranh","Âm nhạc"], dem=[0,0,0,0], tong=0;
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"Em xem video trên ứng dụng. <b>Bấm vào loại video em xem</b> vài lần, AI sẽ học thói quen và gợi ý video tiếp theo."));
  var grid=h("div"); grid.style.cssText="display:flex;flex-wrap:wrap;gap:8px";
  loai.forEach(function(t,i){
    var b=h("button","chip","Xem: "+t);
    b.addEventListener("click",function(){ dem[i]++; tong++; render(); });
    grid.appendChild(b);
  });
  stage.appendChild(grid);
  var bars=loai.map(function(t){ return bar("Gợi ý "+t); });
  var st=stats([["0","Video đã xem"],["—","AI gợi ý nhiều nhất"],["—","Độ đa dạng gợi ý"]]);
  var note=notice("","AI gợi ý dựa trên lịch sử xem của em, không đọc được suy nghĩ.");
  function render(){
    var pct=dem.map(function(d){ return tong?Math.round((d+0.5)/(tong+2)*100):25; });
    bars.forEach(function(b,i){ b.set(pct[i],pct[i]+"%"); });
    var best=pct.indexOf(Math.max.apply(null,pct));
    var daDang=tong?Math.round(100-(Math.max.apply(null,dem)/tong)*70):100;
    st.set(0,tong); st.set(1,tong?loai[best]:"—");
    st.set(2,tong<3?"Chưa rõ":daDang>60?"Còn đa dạng":"Đang thu hẹp");
    note.innerHTML=tong===0?"AI gợi ý dựa trên lịch sử xem của em, không đọc được suy nghĩ.":
      tong<3?"AI bắt đầu ghi nhớ: em đã xem <b>"+tong+" video</b>. Xem tiếp để gợi ý rõ dần.":
      "AI đoán em thích <b>"+loai[best]+"</b> nhất nên gợi ý loại này nhiều nhất ("+pct[best]+
      "%). Càng xem một loại, gợi ý càng thu hẹp — em có thể bỏ lỡ video hay thuộc loại khác.";
    if(tong>=5&&ctx&&ctx.onDone)ctx.onDone();
  }
  var reset=h("button","btn","Xóa lịch sử xem");
  reset.addEventListener("click",function(){ dem=[0,0,0,0]; tong=0; render(); });
  el.appendChild(stage);
  bars.forEach(function(b){ el.appendChild(b.el); });
  el.appendChild(st.el); el.appendChild(reset); el.appendChild(note); render();
};

/* 4.9 AI đoán từ tiếp theo */
M.tutiep=function(el,ctx){
  /* bảng đếm: sau mỗi từ, từ nào thường xuất hiện tiếp theo và bao nhiêu lần trong dữ liệu mẫu */
  var BANG={
    "học":[["bài",30],["nhóm",18],["vẽ",12],["toán",22]], "bài":[["tập",34],["học",20],["kiểm tra",16],["mới",10]], "tập":[["viết",18],["đọc",16],["thể dục",14],["vẽ",12]],
    "nhóm":[["bạn",26],["học",18],["trưởng",8]], "vẽ":[["tranh",32],["hoa",14],["nhà",10]], "toán":[["khó",16],["vui",20],["hay",18]],
    "kiểm tra":[["toán",18],["tiếng Việt",16],["xong",10]], "mới":[["học",14],["mẻ",10],["nhất",8]], "viết":[["bài",22],["chữ",20],["truyện",12]],
    "đọc":[["sách",30],["truyện",22],["bài",14]], "thể dục":[["buổi sáng",16],["ở sân",14],["vui",10]], "bạn":[["thân",18],["cùng lớp",16],["mới",12]],
    "trưởng":[["nhóm",14],["lớp",16]], "tranh":[["đẹp",24],["hoa",12],["phong cảnh",10]], "hoa":[["phượng",20],["hồng",16],["sen",14]],
    "nhà":[["em",20],["bạn",14],["trường",8]], "khó":[["nhưng vui",12],["quá",14]], "vui":[["lắm",18],["vẻ",14],["hơn",8]],
    "hay":[["lắm",16],["quá",12]], "tiếng Việt":[["khó",8],["hay",18],["vui",12]], "xong":[["rồi",20],["bài",12]],
    "mẻ":[["và hay",10]], "nhất":[["lớp",12],["trường",8]], "chữ":[["đẹp",22],["to",10]],
    "truyện":[["cổ tích",20],["hay",16],["tranh",12]], "sách":[["hay",18],["mới",14],["truyện",10]], "buổi sáng":[["em đi học",14],["trời mát",10]],
    "ở sân":[["trường",16],["chơi",12]], "thân":[["của em",14],["nhất",10]], "cùng lớp":[["với em",12],["rất vui",10]],
    "lớp":[["em",18],["học",12]], "đẹp":[["lắm",16],["quá",10]], "phong cảnh":[["quê em",10],["đẹp",12]],
    "phượng":[["đỏ",16],["nở",12]], "hồng":[["đẹp",12],["thơm",10]], "sen":[["hồng",12],["thơm",12]]
  };
  var cau=["Em","thích","học"], daChon=0;
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"AI viết chữ bằng cách đoán từ tiếp theo. <b>Bấm chọn một từ gợi ý</b> để nối câu; phần trăm là khả năng từ đó xuất hiện, đếm từ dữ liệu mẫu."));
  var cauEl=h("p",null,""); cauEl.style.cssText="font-size:20px;font-weight:700";
  stage.appendChild(cauEl);
  var khuGoiY=h("div");
  var note=notice("","AI chọn từ nghe hợp lí nhất theo mẫu đã học, không kiểm chứng sự thật.");
  function render(){
    cauEl.textContent=cau.join(" ")+" …";
    khuGoiY.innerHTML="";
    var cuoi=cau[cau.length-1], ds=BANG[cuoi];
    if(!ds){
      khuGoiY.appendChild(h("p",null,"Hết gợi ý trong dữ liệu mẫu. Bấm <b>Viết câu mới</b> để chơi lại."));
      note.innerHTML="Câu của em dài <b>"+cau.length+" từ</b>, do AI nối từng từ một. Trôi chảy không có nghĩa là đúng sự thật — em vẫn phải kiểm chứng.";
      if(ctx&&ctx.onDone)ctx.onDone(); return;
    }
    var tong=ds.reduce(function(a,x){return a+x[1];},0);
    ds.slice().sort(function(a,b){return b[1]-a[1];}).forEach(function(x){
      var pct=Math.round(x[1]/tong*100);
      var b=bar("\""+x[0]+"\""); b.set(pct,pct+"%");
      var btn=h("button","chip","Chọn \""+x[0]+"\"");
      btn.addEventListener("click",function(){
        cau.push(x[0]); daChon++; render();
        if(daChon>=3&&ctx&&ctx.onDone)ctx.onDone();
      });
      var hang=h("div"); hang.appendChild(b.el); hang.appendChild(btn);
      khuGoiY.appendChild(hang);
    });
    note.innerHTML="Sau từ <b>\""+cuoi+"\"</b>, AI đoán các từ trên với khả năng khác nhau. Em chọn từ nào, câu đi theo hướng đó — AI không hiểu câu như người, nó chỉ đoán từ tiếp theo.";
  }
  var reset=h("button","btn","Viết câu mới");
  reset.addEventListener("click",function(){ cau=["Em","thích","học"]; daChon=0; render(); });
  el.appendChild(stage); el.appendChild(khuGoiY); el.appendChild(reset); el.appendChild(note); render();
};

/* 4.10 Kiểm tra AI đã học tốt chưa */
M.kiemtraai=function(el,ctx){
  /* mỗi bộ kiểm tra: [số ca đúng ở ca dễ, tổng ca dễ, đúng ca khó, tổng ca khó] theo kết quả thật của mô phỏng */
  var BO=[
    {ten:"Bài đã học thuộc", de:[10,10], kho:[10,10],
     nhan:"Điểm tuyệt đối giả tạo: AI chỉ nhớ lại đáp án cũ, chưa chứng tỏ hiểu quy luật."},
    {ten:"Bài mới, toàn ca dễ", de:[9,10], kho:[0,0],
     nhan:"Điểm cao nhưng chưa thử ca khó, điểm yếu của AI vẫn bị giấu."},
    {ten:"Bài mới, đủ dễ và khó, đa dạng", de:[9,10], kho:[6,10],
     nhan:"Bài kiểm tra thật: ca dễ đúng nhiều, ca khó lộ điểm yếu để cải tiến dữ liệu và huấn luyện tiếp."}
  ];
  var chon=2;
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"AI nhận diện con vật vừa huấn luyện xong. <b>Chọn cách kiểm tra</b> và xem điểm số nói lên điều gì thật sự."));
  var segEl=seg(BO.map(function(b){return b.ten;}),function(i){ chon=i; render(); });
  /* seg mặc định bật nút đầu; chỉnh lại theo lựa chọn mở đầu */
  Array.prototype.forEach.call(segEl.children,function(b,i){ b.className=i===chon?"on":""; });
  var bTong=bar("AI đoán đúng toàn bài");
  var bDe=bar("Ca dễ"); var bKho=bar("Ca khó, đa dạng");
  var st=stats([["—","Kết quả"],["—","Đáng tin đến đâu"]]);
  var note=notice("","Kiểm tra bằng dữ liệu mới, đa dạng mới biết AI học tốt thật hay chưa.");
  function render(){
    var b=BO[chon], dung=b.de[0]+b.kho[0], tong=b.de[1]+b.kho[1];
    var pct=Math.round(dung/tong*100);
    bTong.set(pct,pct+"% ("+dung+"/"+tong+")");
    bDe.set(b.de[0]/b.de[1]*100,b.de[0]+"/"+b.de[1]);
    if(b.kho[1])bKho.set(b.kho[0]/b.kho[1]*100,b.kho[0]+"/"+b.kho[1]);
    else bKho.set(0,"không có ca khó");
    st.set(0,dung+"/"+tong+" ca đúng");
    st.set(1,chon===2?"Đáng tin":chon===1?"Tin một phần":"Không đáng tin");
    note.className="notice "+(chon===2?"":chon===1?"warn":"bad");
    note.innerHTML="<b>"+b.ten+": "+pct+"%.</b> "+b.nhan+
      (chon===2?" Ca khó đúng "+b.kho[0]+"/"+b.kho[1]+" cho thấy AI còn yếu ở trường hợp lạ — cần thêm dữ liệu đa dạng.":
       " Hãy thử cách kiểm tra thứ ba để thấy bức tranh thật.");
    if(chon===2&&ctx&&ctx.onDone)ctx.onDone();
  }
  el.appendChild(stage); el.appendChild(segEl); el.appendChild(bTong.el);
  el.appendChild(bDe.el); el.appendChild(bKho.el); el.appendChild(st.el); el.appendChild(note); render();
};

/* ---------- Miền 5–6 ---------- */
/* AIVERSE miền 5–6 — Ra lệnh cho AI · AI sáng tạo (mô phỏng offline, không gọi AI thật) */

/* 5.1 Prompt là gì? */
M.promptlagi = function(el, ctx){
  var stage = h("div","stage");
  var out = h("div","notice","Hãy chọn một prompt để xem AI mô phỏng trả lời.");
  var b = bar("Độ đúng ý của câu trả lời");
  var data = [
    {p:"“Tin học.”", r:"AI trả lời lan man về lịch sử máy tính, các loại máy, nghề nghiệp… chẳng giúp gì cho bài kiểm tra ngày mai.", s:15},
    {p:"“Ôn Tin học giúp em.”", r:"AI liệt kê vài chủ đề chung chung. Khá hơn một chút nhưng em vẫn chưa biết bắt đầu từ đâu.", s:45},
    {p:"“Em học lớp 4. Hãy soạn 5 câu hỏi ôn bài An toàn trên mạng, mỗi câu kèm đáp án để em tự kiểm tra.”", r:"AI soạn đúng 5 câu hỏi về mật khẩu, người lạ trên mạng, chia sẻ thông tin… kèm đáp án rõ ràng. Em ôn được ngay.", s:95}
  ];
  stage.appendChild(h("p",null,"Ngày mai kiểm tra Tin học. <b>Chọn prompt</b> em sẽ gửi cho AI:"));
  var row = h("div","btnrow");
  data.forEach(function(d,i){
    var btn = h("button","chip","Prompt "+(i+1));
    btn.addEventListener("click",function(){
      row.querySelectorAll("button").forEach(function(x){x.className="chip";});
      btn.className = "chip on";
      out.innerHTML = "<b>Prompt:</b> "+d.p+"<br><b>AI trả lời:</b> "+d.r;
      b.set(d.s, d.s+"%");
      if(i===2){ out.className="notice good"; if(ctx&&ctx.onDone)ctx.onDone(); }
      else out.className = "notice"+(i===0?" warn":"");
    });
    row.appendChild(btn);
  });
  stage.appendChild(row); stage.appendChild(out); stage.appendChild(b.el);
  el.appendChild(stage);
  el.appendChild(notice("","Prompt là <b>câu lệnh em viết cho AI</b>. Cùng một việc, prompt càng nói rõ em là ai, cần gì, dạng nào thì câu trả lời càng đúng ý."));
};

/* 5.2 Lệnh rõ và lệnh mơ hồ */
M.lenhro = function(el, ctx){
  var stage = h("div","stage");
  var s = slider("Mức rõ ràng của lệnh",0,3,0,1,"");
  s.out.textContent = "Mơ hồ";
  var prompt = h("div","notice","");
  var result = h("div","stage","");
  var b = bar("Kết quả đúng ý em");
  var levels = [
    {t:"Mơ hồ", p:"“Làm thơ đi.”", r:"Một bài thơ về biển cả xa xôi, dài lê thê, chẳng liên quan lớp em.", v:10},
    {t:"Có chủ đề", p:"“Làm thơ về sân trường.”", r:"Bài thơ về sân trường nhưng giọng người lớn, nhiều từ khó, dài 16 câu.", v:40},
    {t:"Thêm độ dài, giọng điệu", p:"“Làm thơ 4 câu về sân trường buổi sáng, giọng vui cho học sinh lớp 4.”", r:"Bốn câu thơ ngắn, vui, nhắc nắng sớm và tiếng trống trường. Gần đúng ý rồi!", v:75},
    {t:"Đủ vai – việc – dạng", p:"“Đóng vai nhà thơ thiếu nhi. Viết thơ 4 câu về sân trường buổi sáng, có cây phượng và tiếng trống, giọng vui.”", r:"“Nắng sớm trải sân trường / Phượng hồng khoe sắc thắm / Tiếng trống vang rộn ràng / Em vào lớp chăm ngoan.” Đúng ý ngay!", v:98}
  ];
  function render(){
    var d = levels[+s.input.value];
    s.out.textContent = d.t;
    prompt.innerHTML = "<b>Prompt:</b> "+d.p;
    result.innerHTML = "<b>Kết quả AI mô phỏng:</b> "+d.r;
    b.set(d.v, d.v+"%");
    if(+s.input.value===3 && ctx && ctx.onDone) ctx.onDone();
  }
  s.input.addEventListener("input",render);
  stage.appendChild(h("p",null,"<b>Kéo thanh trượt</b> để thêm dần chi tiết vào câu lệnh và xem kết quả thay đổi:"));
  stage.appendChild(s.wrap); stage.appendChild(prompt); stage.appendChild(result); stage.appendChild(b.el);
  el.appendChild(stage);
  el.appendChild(notice("","AI không đọc được suy nghĩ của em. <b>Thiếu chi tiết nào, AI tự đoán chi tiết đó</b> — và thường đoán sai ý."));
  render();
};

/* 5.3 Xưởng ra lệnh: vai – nhiệm vụ – định dạng (sa bàn sâu) */
M.xuongprompt = function(el, ctx){
  var missions = [
    {
      name:"Mục tiêu 1 · Bài thơ sân trường",
      intro:"Ghép prompt để AI viết một <b>bài thơ về trường em</b> dùng đọc trong giờ sinh hoạt lớp.",
      vague:{p:"“Làm thơ đi.”", r:"Một bài thơ dài về mùa thu ở nơi nào đó, giọng người lớn, không nhắc gì tới sân trường hay lớp em. Em phải sửa gần như toàn bộ."},
      groups:[
        {label:"1 · Vai — AI đóng vai ai?", cards:[
          {t:"Nhà thơ thiếu nhi", p:"Hãy đóng vai một nhà thơ thiếu nhi viết cho học sinh tiểu học."},
          {t:"Thầy cô giáo chủ nhiệm", p:"Hãy đóng vai thầy cô giáo chủ nhiệm đang động viên học sinh của mình."},
          {t:"Phóng viên nhí của trường", p:"Hãy đóng vai phóng viên nhí của trường, giọng hồn nhiên, quan sát tinh ý."},
          {t:"Bạn học sinh lớp 4", p:"Hãy đóng vai một bạn học sinh lớp 4 viết thơ tặng lớp mình."}]},
        {label:"2 · Nhiệm vụ — AI làm việc gì?", cards:[
          {t:"Viết thơ về sân trường buổi sáng", p:"Nhiệm vụ: viết bài thơ về sân trường buổi sáng, có nắng sớm và tiếng trống trường."},
          {t:"Viết thơ về cây phượng mùa hè", p:"Nhiệm vụ: viết bài thơ về cây phượng nở hoa đỏ rực trong sân trường mùa hè."},
          {t:"Viết thơ về giờ ra chơi", p:"Nhiệm vụ: viết bài thơ về giờ ra chơi vui nhộn cùng bạn bè dưới sân trường."}]},
        {label:"3 · Định dạng — trình bày thế nào?", cards:[
          {t:"Thơ 4 câu ngắn gọn", p:"Định dạng: đúng 4 câu thơ ngắn, dễ đọc thuộc."},
          {t:"Thơ 8 câu đầy đủ", p:"Định dạng: 8 câu thơ chia 2 khổ, mỗi khổ 4 câu."},
          {t:"Thơ 4 câu + 1 câu giới thiệu", p:"Định dạng: mở đầu bằng 1 câu giới thiệu ngắn, sau đó là bài thơ 4 câu."}]}
      ],
      poems:{
        0:["Nắng sớm trải sân trường,","Gió lay hàng lá biếc.","Tiếng trống vang rộn ràng,","Em vào lớp chăm ngoan.","Bạn bè cười ríu rít,","Khăn quàng đỏ tung bay.","Một ngày mới bắt đầu,","Bao điều hay đang chờ."],
        1:["Phượng hồng khoe sắc thắm,","Rực đỏ góc sân trường.","Cánh hoa rơi nhẹ nhẹ,","Như lửa nhỏ yêu thương.","Ve ngân vang khúc nhạc,","Hè về rộn tiếng cười.","Em nhặt cánh phượng ép,","Giữ kỉ niệm một thời."],
        2:["Trống ra chơi vừa điểm,","Sân trường bỗng rộn vang.","Nhảy dây, đá cầu, đuổi bắt,","Tiếng cười giòn tan tan.","Bạn thân tay nắm tay,","Chia nhau viên kẹo ngọt.","Giờ chơi tuy ngắn ngủi,","Niềm vui còn dài lâu."]
      },
      result:function(sel){
        var lines = this.poems[sel[1]];
        var body = sel[2]===1 ? lines.slice(0,4).join("<br>")+"<br><br>"+lines.slice(4).join("<br>")
                             : lines.slice(0,4).join("<br>");
        var head = sel[2]===2 ? "<i>Kính thưa thầy cô và các bạn, sau đây là bài thơ về trường em:</i><br><br>" : "";
        var voice = ["Giọng thơ trong sáng, giàu hình ảnh của nhà thơ thiếu nhi.",
                     "Giọng ấm áp, động viên như lời thầy cô gửi học trò.",
                     "Giọng quan sát hồn nhiên của phóng viên nhí.",
                     "Giọng mộc mạc, gần gũi của chính bạn học sinh."][sel[0]];
        return head+"<b>"+body+"</b><br><br><span style='color:var(--muted)'>"+voice+"</span>";
      }
    },
    {
      name:"Mục tiêu 2 · Ôn tập Tin học",
      intro:"Ghép prompt để AI soạn <b>tài liệu ôn Tin học</b> cho em tự kiểm tra trước giờ học.",
      vague:{p:"“Ôn Tin học đi.”", r:"AI liệt kê một danh sách chủ đề dài dằng dặc, không có câu hỏi, không đáp án. Em đọc xong vẫn không biết mình đã thuộc bài chưa."},
      groups:[
        {label:"1 · Vai — AI đóng vai ai?", cards:[
          {t:"Thầy giáo Tin học", p:"Hãy đóng vai thầy giáo Tin học đang giúp học sinh lớp 4 ôn bài."},
          {t:"Bạn học giỏi Tin học", p:"Hãy đóng vai một bạn học giỏi Tin học, giải thích dễ hiểu cho bạn cùng lớp."},
          {t:"Người dẫn chương trình trò chơi", p:"Hãy đóng vai người dẫn chương trình trò chơi kiến thức, giọng hào hứng."}]},
        {label:"2 · Nhiệm vụ — AI làm việc gì?", cards:[
          {t:"Ôn bài An toàn trên mạng", p:"Nhiệm vụ: soạn nội dung ôn bài An toàn trên mạng cho học sinh lớp 4."},
          {t:"Ôn bài Phần cứng máy tính", p:"Nhiệm vụ: soạn nội dung ôn bài Phần cứng máy tính cho học sinh lớp 4."},
          {t:"Ôn bài Lập trình Scratch", p:"Nhiệm vụ: soạn nội dung ôn bài Lập trình Scratch cho học sinh lớp 4."}]},
        {label:"3 · Định dạng — trình bày thế nào?", cards:[
          {t:"3 câu trắc nghiệm kèm đáp án", p:"Định dạng: 3 câu hỏi trắc nghiệm, mỗi câu 3 lựa chọn, đáp án ghi ở cuối."},
          {t:"Bảng hỏi – đáp", p:"Định dạng: bảng 3 hàng, cột trái là câu hỏi, cột phải là đáp án ngắn gọn."},
          {t:"3 thẻ ghi nhớ", p:"Định dạng: 3 thẻ ghi nhớ, mặt trước là câu hỏi, mặt sau là đáp án."}]}
      ],
      bank:{
        0:[["Thông tin nào không được chia sẻ với người lạ trên mạng?","Mật khẩu, địa chỉ nhà, số điện thoại"],
           ["Nhận được tin nhắn trúng thưởng lạ, em nên làm gì?","Không bấm vào, báo ngay cho người lớn"],
           ["Mật khẩu tốt là mật khẩu thế nào?","Dài, khó đoán, không dùng ngày sinh của mình"]],
        1:[["Bộ phận nào là “bộ não” xử lí của máy tính?","CPU"],
           ["Thiết bị nào dùng để nhập chữ vào máy tính?","Bàn phím"],
           ["Màn hình thuộc nhóm thiết bị nào?","Thiết bị ra (xuất thông tin)"]],
        2:[["Khối lệnh nào giúp nhân vật di chuyển trong Scratch?","Khối “di chuyển … bước”"],
           ["Muốn lặp lại một hành động nhiều lần, em dùng khối nào?","Khối “lặp lại”"],
           ["Nút cờ xanh trong Scratch có tác dụng gì?","Chạy chương trình từ đầu"]]
      },
      result:function(sel){
        var qa = this.bank[sel[1]], out = "";
        if(sel[2]===0){
          qa.forEach(function(x,i){ out += "<b>Câu "+(i+1)+".</b> "+x[0]+"<br>"; });
          out += "<br><span style='color:var(--muted)'>Đáp án: "+qa.map(function(x){return x[1];}).join(" · ")+"</span>";
        } else if(sel[2]===1){
          out = qa.map(function(x){ return "<b>Hỏi:</b> "+x[0]+"<br><b>Đáp:</b> "+x[1]; }).join("<br><br>");
        } else {
          out = qa.map(function(x,i){ return "<b>Thẻ "+(i+1)+" — mặt trước:</b> "+x[0]+"<br><b>Mặt sau:</b> "+x[1]; }).join("<br><br>");
        }
        var voice = ["Giọng thầy giáo rõ ràng, đúng trọng tâm bài học.",
                     "Giọng bạn bè gần gũi, giải thích dễ hiểu.",
                     "Giọng dẫn chương trình hào hứng như đang chơi trò chơi."][sel[0]];
        return out+"<br><br><span style='color:var(--muted)'>"+voice+"</span>";
      }
    }
  ];
  var cur = 0, done = [false,false];
  var stage = h("div","stage");
  var st = stats([["0/2","Mục tiêu hoàn thành"],["0/3","Phần đã ghép"],["—","Huy hiệu"]]);
  var intro = h("p",null,"");
  var groupsEl = h("div",null,"");
  var promptBox = h("div","notice","");
  var resultBox = h("div","stage","");
  var vagueBox = h("div","notice warn","");
  var b = bar("Độ rõ của prompt");
  var badge = h("div","notice good","");
  badge.style.display = "none"; vagueBox.style.display = "none";
  var sels = [[-1,-1,-1],[-1,-1,-1]];
  function render(){
    var m = missions[cur], sel = sels[cur];
    intro.innerHTML = m.intro+" <b>Bấm chọn một thẻ ở mỗi nhóm.</b>";
    groupsEl.innerHTML = "";
    m.groups.forEach(function(g,gi){
      var wrap = h("div",null,"");
      wrap.style.margin = "12px 0";
      wrap.appendChild(h("b",null,g.label));
      var row = h("div","btnrow");
      g.cards.forEach(function(c,ci){
        var btn = h("button","chip"+(sel[gi]===ci?" on":""),c.t);
        btn.addEventListener("click",function(){ sel[gi]=ci; render(); });
        row.appendChild(btn);
      });
      wrap.appendChild(row); groupsEl.appendChild(wrap);
    });
    var picked = sel.filter(function(x){return x>=0;}).length;
    st.set(1, picked+"/3");
    b.set(Math.round(picked/3*100), picked+"/3 phần");
    if(picked<3){
      var parts = m.groups.map(function(g,gi){ return sel[gi]>=0 ? g.cards[sel[gi]].p : "…(chưa chọn "+["vai","nhiệm vụ","định dạng"][gi]+")…"; });
      promptBox.className = "notice";
      promptBox.innerHTML = "<b>Prompt đang ghép:</b> "+parts.join(" ");
      resultBox.innerHTML = "<span style='color:var(--muted)'>Ghép đủ 3 phần, AI mô phỏng sẽ trả kết quả tại đây.</span>";
    } else {
      promptBox.className = "notice good";
      promptBox.innerHTML = "<b>Prompt hoàn chỉnh:</b> "+m.groups.map(function(g,gi){return g.cards[sel[gi]].p;}).join(" ");
      resultBox.innerHTML = "<b>Kết quả AI mô phỏng:</b><br><br>"+m.result(sel)+
        "<br><br><span style='color:var(--muted)'>Thử đổi một thẻ bất kì để thấy kết quả thay đổi theo. Đây là kết quả viết sẵn để học, không gọi AI thật.</span>";
      if(!done[cur]){ done[cur]=true; }
      st.set(0, done.filter(Boolean).length+"/2");
      if(done[0]&&done[1]){
        st.set(2,"Người ra lệnh giỏi");
        badge.style.display = "";
        badge.innerHTML = "<b>Huy hiệu: Người ra lệnh giỏi.</b> Em đã ghép prompt đủ vai – nhiệm vụ – định dạng cho cả hai mục tiêu. Nhớ kiểm tra lại kết quả AI và không đưa bí mật, thông tin cá nhân vào prompt.";
        if(ctx&&ctx.onDone) ctx.onDone();
      }
    }
    vagueBox.innerHTML = "<b>So sánh — prompt mơ hồ:</b> "+m.vague.p+"<br><b>Kết quả:</b> "+m.vague.r;
  }
  var tabRow = h("div","btnrow");
  tabRow.appendChild(seg(missions.map(function(m){return m.name;}),function(i){ cur=i; render(); }));
  var cmpBtn = h("button","btn","So sánh với prompt mơ hồ");
  cmpBtn.addEventListener("click",function(){
    vagueBox.style.display = vagueBox.style.display==="none" ? "" : "none";
    cmpBtn.textContent = vagueBox.style.display==="none" ? "So sánh với prompt mơ hồ" : "Ẩn phần so sánh";
  });
  stage.appendChild(tabRow); stage.appendChild(intro); stage.appendChild(groupsEl);
  stage.appendChild(promptBox); stage.appendChild(b.el); stage.appendChild(resultBox);
  var row2 = h("div","btnrow"); row2.appendChild(cmpBtn); stage.appendChild(row2);
  stage.appendChild(vagueBox); stage.appendChild(st.el); stage.appendChild(badge);
  el.appendChild(stage);
  el.appendChild(notice("","Công thức ra lệnh giỏi: <b>Vai</b> (AI đóng vai ai) + <b>Nhiệm vụ</b> (làm việc gì, về chủ đề nào) + <b>Định dạng</b> (dài ngắn, trình bày ra sao). Hoàn thành cả hai mục tiêu để nhận huy hiệu."));
  render();
};

/* 5.4 Cho AI ví dụ mẫu */
M.vidumau = function(el, ctx){
  var stage = h("div","stage");
  var out = h("div","stage","");
  var b = bar("Kết quả giống khuôn em muốn");
  var data = [
    {t:"Không đưa ví dụ", p:"“Viết lời chúc sinh nhật cho bạn Lan.”",
     r:"“Kính chúc bạn Lan sinh nhật vui vẻ, học giỏi, chăm ngoan, vâng lời thầy cô và cha mẹ…” — dài, trang trọng, không giống kiểu của lớp em.", v:30},
    {t:"Đưa 1 ví dụ mẫu", p:"“Viết lời chúc theo mẫu: ‘Chúc Minh Anh tuổi mới luôn cười tươi, học giỏi và đá cầu thật hay nhé!’ Nay viết cho bạn Lan, bạn ấy thích vẽ tranh.”",
     r:"“Chúc Lan tuổi mới luôn cười tươi, học giỏi và vẽ tranh thật đẹp nhé!” — đúng khuôn, đúng sở thích của Lan.", v:85},
    {t:"Đưa 2 ví dụ mẫu", p:"Thêm một mẫu nữa cho bạn Tuấn thích bóng đá, rồi yêu cầu viết cho Lan thích vẽ và cho Huy thích đọc sách.",
     r:"Cả hai lời chúc đều đúng khuôn ngắn gọn, có tên bạn và điều ước theo sở thích. AI đã nắm chắc mẫu của lớp em.", v:98}
  ];
  stage.appendChild(h("p",null,"Lớp em có kiểu chúc sinh nhật riêng: ngắn, có tên bạn, kèm điều ước theo sở thích. <b>Chọn cách ra lệnh</b>:"));
  var row = h("div","btnrow");
  data.forEach(function(d,i){
    var btn = h("button","chip",d.t);
    btn.addEventListener("click",function(){
      row.querySelectorAll("button").forEach(function(x){x.className="chip";});
      btn.className = "chip on";
      out.innerHTML = "<b>Prompt:</b> "+d.p+"<br><br><b>AI trả lời:</b> "+d.r;
      b.set(d.v, d.v+"%");
      if(i>0 && ctx && ctx.onDone) ctx.onDone();
    });
    row.appendChild(btn);
  });
  stage.appendChild(row); stage.appendChild(out); stage.appendChild(b.el);
  el.appendChild(stage);
  el.appendChild(notice("","Một <b>ví dụ mẫu</b> cho AI thấy rõ khuôn: độ dài, giọng điệu, cách trình bày. Mô tả bằng lời mười câu cũng khó bằng một mẫu đúng."));
};

/* 5.5 Chia việc lớn thành bước nhỏ */
M.chiaviec = function(el, ctx){
  var stage = h("div","stage");
  var steps = [
    ["Bước 1 · Chọn chủ đề","AI gợi ý 3 chủ đề áp phích sinh hoạt lớp, em chọn “Giữ sân trường xanh”."],
    ["Bước 2 · Nghĩ khẩu hiệu","AI đưa 5 khẩu hiệu ngắn, em chọn và sửa lại: “Sân xanh – lớp đẹp – em vui”."],
    ["Bước 3 · Viết nội dung","AI giúp viết 3 ý chính, em kiểm tra và bỏ ý chưa đúng với lớp mình."],
    ["Bước 4 · Bố cục, trang trí","AI gợi ý bố cục và màu sắc, em tự vẽ, tự dán theo ý tưởng của nhóm."]
  ];
  var doneCount = 0;
  var b = bar("Tiến độ làm áp phích");
  var msg = h("div","notice","Bấm lần lượt từng bước. Mỗi bước xong, em kiểm tra rồi mới sang bước tiếp theo.");
  stage.appendChild(h("p",null,"Việc lớn: <b>làm áp phích sinh hoạt lớp</b> cùng AI. Chia thành 4 bước nhỏ:"));
  var list = h("div",null,"");
  steps.forEach(function(s,i){
    var btn = h("button","btn",s[0]);
    btn.style.margin = "6px 6px 0 0";
    if(i>0) btn.disabled = true;
    btn.addEventListener("click",function(){
      btn.disabled = true; btn.className = "btn primary";
      doneCount++; b.set(doneCount/steps.length*100, doneCount+"/"+steps.length+" bước");
      msg.className = "notice"+(doneCount===steps.length?" good":"");
      msg.innerHTML = "<b>"+s[0]+":</b> "+s[1]+(doneCount===steps.length?"<br><b>Hoàn thành!</b> Chia nhỏ giúp em kiểm tra được từng phần, sai đâu sửa đó.":"");
      var next = list.querySelectorAll("button")[i+1];
      if(next) next.disabled = false;
      if(doneCount===steps.length && ctx && ctx.onDone) ctx.onDone();
    });
    list.appendChild(btn);
  });
  stage.appendChild(list); stage.appendChild(b.el); stage.appendChild(msg);
  el.appendChild(stage);
  el.appendChild(notice("warn","Nếu dồn cả 4 việc vào một câu lệnh dài, AI dễ bỏ sót yêu cầu và em khó biết sai ở đâu. <b>Việc lớn, chia bước nhỏ.</b>"));
};

/* 5.6 Hỏi tiếp để sửa kết quả */
M.hoitiep = function(el, ctx){
  var stage = h("div","stage");
  var poem = h("div","stage","");
  var st = stats([["0","Lượt góp ý"],["8 câu","Độ dài hiện tại"]]);
  var state = {short:false, phuong:false, rhyme:false};
  var rounds = 0;
  function render(){
    var lines = state.short
      ? ["Sân trường nắng mới lên,","Phượng hồng khoe sắc thắm.","Tiếng trống vang rộn ràng,","Em vào lớp chăm ngoan."]
      : ["Sân trường buổi sáng thật là đẹp,","Nắng vàng trải khắp nơi nơi.","Bạn bè đến trường đông vui quá,","Ai cũng cười nói rộn ràng.","Tiếng trống trường vang lên giòn giã,","Báo hiệu giờ học bắt đầu.","Em ngồi vào bàn ngay ngắn,","Quyết tâm học thật chăm ngoan."];
    if(!state.phuong && !state.short) lines[1] = "Cây xanh lá rung rinh trong gió,";
    if(state.rhyme && state.short) lines[3] = "Lòng em vui hân hoan.";
    poem.innerHTML = "<b>Bài thơ AI đang viết:</b><br><br>"+lines.join("<br>");
    st.set(0,rounds); st.set(1,lines.length+" câu");
    if(state.short&&state.phuong&&state.rhyme){
      msg.className = "notice good";
      msg.innerHTML = "<b>Đúng ý rồi!</b> Ba lượt góp ý cụ thể đã biến bài thơ dài, chung chung thành bài thơ ngắn, có cây phượng, có vần. Đó là sức mạnh của hỏi tiếp.";
      if(ctx&&ctx.onDone) ctx.onDone();
    }
  }
  var msg = h("div","notice","Bài thơ đầu tiên dài 8 câu, chưa nhắc cây phượng, chưa có vần. Hãy góp ý từng điểm:");
  stage.appendChild(h("p",null,"AI viết thơ về sân trường nhưng chưa đúng ý. <b>Bấm các yêu cầu sửa</b> để hỏi tiếp:"));
  var row = h("div","btnrow");
  [["Rút còn 4 câu","short"],["Thêm cây phượng","phuong"],["Chỉnh cho có vần","rhyme"]].forEach(function(x){
    var btn = h("button","chip",x[0]);
    btn.addEventListener("click",function(){
      if(state[x[1]]) return;
      state[x[1]] = true; rounds++; btn.className = "chip on"; btn.disabled = true;
      render();
    });
    row.appendChild(btn);
  });
  stage.appendChild(row); stage.appendChild(poem); stage.appendChild(st.el); stage.appendChild(msg);
  el.appendChild(stage);
  el.appendChild(notice("","Làm việc với AI là <b>trò chuyện nhiều lượt</b>: giữ phần tốt, nói rõ chỗ cần sửa. Đừng bỏ cuộc ở kết quả đầu tiên."));
  render();
};

/* 5.7 AI viết văn cùng em */
M.vietvan = function(el, ctx){
  var stage = h("div","stage");
  var out = h("div","notice","Chọn một cách nhờ AI hỗ trợ bài văn tả cây phượng sân trường.");
  var data = [
    {t:"Nhờ AI viết cả bài, chép nguyên", cls:"bad",
     r:"<b>Không nên.</b> Bài văn không phải quan sát và lời văn của em, thầy cô nhận ra ngay. Em cũng không học được cách viết."},
    {t:"Nhờ AI gợi ý dàn ý, em tự viết", cls:"good",
     r:"<b>Đúng cách.</b> AI gợi ý: mở bài giới thiệu cây phượng, thân bài tả thân, tán, hoa, bóng mát và kỉ niệm của em, kết bài nêu cảm nghĩ. Em tự viết bằng điều mắt mình thấy."},
    {t:"Em viết, nhờ AI sửa câu lủng củng", cls:"good",
     r:"<b>Đúng cách.</b> Câu của em: “Cây phượng hoa đỏ rất là đẹp luôn.” AI gợi ý: “Hoa phượng đỏ rực như những đốm lửa nhỏ trên tán cây.” Em đọc, chọn và hiểu vì sao câu mới hay hơn."}
  ];
  var seen = {};
  var row = h("div","btnrow");
  data.forEach(function(d,i){
    var btn = h("button","chip",d.t);
    btn.addEventListener("click",function(){
      row.querySelectorAll("button").forEach(function(x){x.className="chip";});
      btn.className = "chip on";
      out.className = "notice "+d.cls; out.innerHTML = d.r;
      seen[i] = true;
      if(seen[1]&&seen[2]&&ctx&&ctx.onDone) ctx.onDone();
    });
    row.appendChild(btn);
  });
  stage.appendChild(h("p",null,"Bài văn tả cây phượng sân trường sắp đến hạn. <b>Em nhờ AI thế nào?</b> Thử cả ba cách:"));
  stage.appendChild(row); stage.appendChild(out);
  el.appendChild(stage);
  el.appendChild(notice("","AI là <b>trợ lí gợi ý và sửa câu</b>, không phải người viết hộ. Ý tưởng, quan sát và lời văn phải là của em."));
};

/* 5.8 AI giải toán: kiểm tra lại */
M.giaitoan = function(el, ctx){
  var stage = h("div","stage");
  var steps = [
    "Lớp có 32 học sinh, mỗi bạn mua 4 quyển vở.",
    "Tổng số vở cần mua: 32 × 4 = 118 quyển.",
    "Mỗi quyển vở giá 6 000 đồng.",
    "Tổng số tiền: 118 × 6 000 = 708 000 đồng.",
    "Đáp số: 708 000 đồng."
  ];
  var msg = h("div","notice","AI trình bày rất mạch lạc, nhưng có một bước sai. Bấm vào bước em nghi ngờ.");
  stage.appendChild(h("p",null,"<b>Thám tử toán học:</b> kiểm tra từng bước giải của AI. Bước nào sai?"));
  var list = h("div",null,"");
  steps.forEach(function(s,i){
    var btn = h("button","btn","Bước "+(i+1)+": "+s);
    btn.style.display = "block"; btn.style.margin = "8px 0"; btn.style.textAlign = "left";
    btn.addEventListener("click",function(){
      if(i===1){
        btn.className = "btn primary";
        msg.className = "notice good";
        msg.innerHTML = "<b>Bắt được lỗi!</b> 32 × 4 = 128, không phải 118. Tính lại: 128 × 6 000 = <b>768 000 đồng</b>. Một phép nhân sai kéo cả đáp số sai theo, dù AI trình bày rất tự tin.";
        if(ctx&&ctx.onDone) ctx.onDone();
      } else {
        msg.className = "notice warn";
        msg.innerHTML = "Bước "+(i+1)+" chưa phải chỗ sai gốc. Hãy tự tính lại từng phép tính, nhất là phép nhân đầu tiên.";
      }
    });
    list.appendChild(btn);
  });
  stage.appendChild(list); stage.appendChild(msg);
  el.appendChild(stage);
  el.appendChild(notice("","Giọng văn tự tin không bảo đảm đúng. <b>Luôn kiểm tra lại</b> phép tính của AI, hoặc tính ngược từ đáp số để thử."));
};

/* 5.9 Không đưa bí mật cho AI */
M.bimat = function(el, ctx){
  var stage = h("div","stage");
  var items = [
    {t:"Chủ đề bài thơ em muốn viết", safe:true},
    {t:"Mật khẩu tài khoản của em", safe:false},
    {t:"Màu sắc em yêu thích", safe:true},
    {t:"Địa chỉ nhà và số điện thoại", safe:false},
    {t:"Bài toán em chưa hiểu", safe:true},
    {t:"Ảnh chụp giấy tờ của gia đình", safe:false}
  ];
  var picked = {}, judged = 0, correct = 0;
  var st = stats([["0/"+items.length,"Đã phân loại"],["0","Phân loại đúng"]]);
  var msg = h("div","notice","Bấm một thẻ, rồi chọn: gửi cho AI được hay phải giữ kín?");
  var cur = -1;
  var row = h("div","btnrow");
  var btns = items.map(function(it,i){
    var btn = h("button","chip",it.t);
    btn.addEventListener("click",function(){
      if(picked[i]!=null) return;
      cur = i;
      btns.forEach(function(x,j){ if(picked[j]==null) x.className = "chip"+(j===i?" on":""); });
      msg.className = "notice";
      msg.innerHTML = "Thẻ: <b>"+it.t+"</b>. Gửi cho AI được không?";
    });
    row.appendChild(btn); return btn;
  });
  var judge = h("div","btnrow");
  [["Gửi được",true],["Giữ kín, không gửi",false]].forEach(function(x){
    var btn = h("button","btn",x[0]);
    btn.addEventListener("click",function(){
      if(cur<0||picked[cur]!=null){ msg.innerHTML = "Hãy bấm chọn một thẻ trước đã."; return; }
      var it = items[cur], ok = (x[1]===it.safe);
      picked[cur] = ok; judged++; if(ok) correct++;
      btns[cur].className = "chip"+(ok?" on":""); btns[cur].disabled = true;
      st.set(0,judged+"/"+items.length); st.set(1,correct);
      msg.className = "notice "+(ok?"good":"bad");
      msg.innerHTML = ok
        ? (it.safe ? "<b>Đúng.</b> Đây là thông tin học tập thông thường, chia sẻ được." : "<b>Đúng.</b> Đây là bí mật, thông tin cá nhân — tuyệt đối giữ kín, kể cả khi AI hay trang web lạ hỏi.")
        : (it.safe ? "<b>Chưa đúng.</b> Thông tin này vô hại, gửi cho AI để học thì được." : "<b>Nguy hiểm!</b> Đây là bí mật, thông tin cá nhân. Đưa ra ngoài có thể bị kẻ xấu lợi dụng. Hãy báo người lớn nếu có ai hỏi.");
      cur = -1;
      if(judged===items.length){
        msg.innerHTML += "<br><b>Hoàn thành: đúng "+correct+"/"+items.length+".</b> Nguyên tắc vàng: chỉ chia sẻ điều cần cho việc học.";
        if(ctx&&ctx.onDone) ctx.onDone();
      }
    });
    judge.appendChild(btn);
  });
  stage.appendChild(h("p",null,"Một trang AI lạ hỏi đủ thứ để “tặng quà”. <b>Phân loại từng thẻ thông tin</b>:"));
  stage.appendChild(row); stage.appendChild(judge); stage.appendChild(st.el); stage.appendChild(msg);
  el.appendChild(stage);
  el.appendChild(notice("warn","Những gì em gõ có thể được lưu lại và truyền đi. <b>Mật khẩu, địa chỉ, số điện thoại, ảnh riêng tư</b> không bao giờ đưa cho AI."));
};

/* 5.10 Người ra lệnh giỏi */
M.ralenhgioi = function(el, ctx){
  var stage = h("div","stage");
  var prompt = "“Hãy đóng vai thầy giáo Tin học. Soạn 5 câu hỏi ôn bài An toàn trên mạng cho học sinh lớp 4. Trình bày dạng trắc nghiệm, đáp án ghi ở cuối. Em sẽ tự kiểm tra lại đáp án trước khi dùng.”";
  var checks = [
    "Có vai rõ ràng (thầy giáo Tin học)",
    "Có nhiệm vụ cụ thể (5 câu hỏi, đúng chủ đề, đúng lớp)",
    "Có định dạng rõ (trắc nghiệm, đáp án ở cuối)",
    "Có kế hoạch kiểm tra lại kết quả",
    "Không chứa bí mật hay thông tin cá nhân"
  ];
  var on = checks.map(function(){return false;});
  var b = bar("Mức độ đạt chuẩn người ra lệnh giỏi");
  var msg = h("div","notice","Bấm từng tiêu chí mà câu lệnh trên đã đạt được.");
  stage.appendChild(h("p",null,"<b>Rà soát câu lệnh:</b> "+prompt));
  var row = h("div","btnrow");
  checks.forEach(function(c,i){
    var btn = h("button","chip",c);
    btn.addEventListener("click",function(){
      on[i] = !on[i]; btn.className = "chip"+(on[i]?" on":"");
      var n = on.filter(Boolean).length;
      b.set(n/checks.length*100, n+"/"+checks.length+" tiêu chí");
      if(n===checks.length){
        msg.className = "notice good";
        msg.innerHTML = "<b>Đạt chuẩn người ra lệnh giỏi!</b> Câu lệnh này đủ vai, nhiệm vụ, định dạng, có kiểm tra lại và an toàn. Hãy dùng danh sách này rà soát mọi prompt của em.";
        if(ctx&&ctx.onDone) ctx.onDone();
      } else {
        msg.className = "notice";
        msg.innerHTML = "Đã đạt "+n+"/"+checks.length+" tiêu chí. Còn thiếu tiêu chí nào nữa?";
      }
    });
    row.appendChild(btn);
  });
  stage.appendChild(row); stage.appendChild(b.el); stage.appendChild(msg);
  el.appendChild(stage);
  el.appendChild(notice("","Ra lệnh giỏi không phải mẹo bí truyền, mà là <b>thói quen rõ ràng và cẩn thận</b>: nói rõ điều mình muốn, kiểm chứng điều AI trả về."));
};

/* 6.1 AI vẽ tranh thế nào? */
M.vetranh = function(el, ctx){
  var stage = h("div","stage");
  var s = slider("Bước khử nhiễu",0,10,0,1,"/ 10");
  var cv = h("canvas"); cv.width = 480; cv.height = 300;
  cv.style.width = "100%"; cv.style.maxWidth = "480px"; cv.style.borderRadius = "16px";
  cv.style.border = "1px solid var(--border)";
  var msg = h("div","notice","Kéo thanh trượt: từ màn nhiễu ngẫu nhiên, hình ngôi nhà và cây phượng rõ dần.");
  function seeded(i){ var x = Math.sin(i*127.1)*43758.5453; return x-Math.floor(x); }
  function draw(){
    var step = +s.input.value, c = cv.getContext("2d");
    var cell = 12, cols = 40, rows = 25;
    for(var y=0;y<rows;y++) for(var x=0;x<cols;x++){
      var nx = x/cols, ny = y/rows, col;
      var sun = Math.hypot(nx-0.8,ny-0.2) < 0.1;
      var roof = ny>0.38 && ny<0.52 && Math.abs(nx-0.38) < (ny-0.38)*1.6+0.04;
      var house = nx>0.24 && nx<0.52 && ny>=0.52 && ny<0.82;
      var tree = Math.hypot(nx-0.72,ny-0.48) < 0.14;
      var trunk = nx>0.7 && nx<0.74 && ny>=0.58 && ny<0.82;
      if(sun) col = "#fbbf24"; else if(roof) col = "#dc2626";
      else if(house) col = "#fde68a"; else if(tree) col = "#e11d48";
      else if(trunk) col = "#92400e"; else if(ny>0.82) col = "#22c55e";
      else col = ny<0.4 ? "#38bdf8" : "#bae6fd";
      if(seeded(y*cols+x) > step/10){
        var g = Math.floor(seeded(y*cols+x+999)*200)+30;
        col = "rgb("+g+","+g+","+g+")";
      }
      c.fillStyle = col; c.fillRect(x*cell,y*cell,cell,cell);
    }
    if(step===10){
      msg.className = "notice good";
      msg.innerHTML = "<b>Hoàn thành!</b> Sau nhiều bước khử nhiễu, AI đã biến màn chấm ngẫu nhiên thành tranh ngôi nhà dưới cây phượng, theo mô tả và những mẫu tranh đã học.";
      if(ctx&&ctx.onDone) ctx.onDone();
    } else if(step>0){
      msg.className = "notice";
      msg.innerHTML = "Bước "+step+"/10: hình bắt đầu lộ ra. AI so sánh với mô tả và mẫu đã học để quyết định chỗ nào nên sáng, chỗ nào nên tối.";
    }
  }
  s.input.addEventListener("input",draw);
  stage.appendChild(h("p",null,"AI tạo ảnh bắt đầu từ <b>nhiễu ngẫu nhiên</b> rồi gọt dần thành hình. <b>Kéo thanh trượt</b> để xem quá trình:"));
  stage.appendChild(cv); stage.appendChild(s.wrap); stage.appendChild(msg);
  el.appendChild(stage);
  el.appendChild(notice("","AI không cầm bút vẽ như họa sĩ. Nó <b>tính toán</b> để biến nhiễu thành hình giống những mẫu đã học từ rất nhiều tranh ảnh."));
  draw();
};

/* 6.2 Từ chữ thành ảnh */
M.chuthanhanh = function(el, ctx){
  var stage = h("div","stage");
  var parts = [
    {t:"Chủ thể: mèo cam đội nón lá", svg:"<circle cx='200' cy='170' r='46' fill='#fb923c'/><polygon points='140,140 260,140 200,96' fill='#facc15'/><circle cx='184' cy='168' r='6' fill='#1f2937'/><circle cx='216' cy='168' r='6' fill='#1f2937'/><path d='M188 190 Q200 200 212 190' stroke='#1f2937' fill='none' stroke-width='4'/>"},
    {t:"Nơi chốn: dưới gốc phượng sân trường", svg:"<rect x='300' y='150' width='18' height='110' fill='#92400e'/><circle cx='309' cy='118' r='58' fill='#e11d48'/><rect x='0' y='258' width='420' height='42' fill='#22c55e'/>"},
    {t:"Chi tiết: nắng sớm, bạn nhỏ đọc sách", svg:"<circle cx='56' cy='52' r='30' fill='#fbbf24'/><circle cx='96' cy='196' r='20' fill='#fca5a5'/><rect x='76' y='214' width='42' height='30' rx='4' fill='#2563eb'/><rect x='70' y='240' width='54' height='12' rx='3' fill='#f8fafc'/>"},
    {t:"Phong cách: tranh hoạt hình rực rỡ", svg:""}
  ];
  var on = parts.map(function(){return false;});
  var pic = h("div","stage","");
  var prompt = h("div","notice","");
  var b = bar("Ảnh đúng ý em");
  function render(){
    var inner = "<rect width='420' height='300' fill='#bae6fd'/>";
    parts.forEach(function(p,i){ if(on[i]) inner += p.svg; });
    if(on[3]) inner += "<rect width='420' height='300' fill='none' stroke='#9333ea' stroke-width='14'/>";
    pic.innerHTML = "<svg viewBox='0 0 420 300' style='width:100%;max-width:520px;display:block;margin:auto;border-radius:14px'>"+inner+"</svg>";
    var chosen = parts.filter(function(p,i){return on[i];}).map(function(p){return p.t.split(": ")[1];});
    prompt.innerHTML = "<b>Prompt mô tả ảnh:</b> “Vẽ "+(chosen.length?chosen.join(", "):"…")+".”";
    var n = on.filter(Boolean).length;
    b.set(n/parts.length*100, n+"/"+parts.length+" chi tiết");
    if(n===parts.length){
      prompt.className = "notice good";
      prompt.innerHTML += "<br><b>Đủ chi tiết!</b> Chủ thể, nơi chốn, chi tiết phụ và phong cách đều rõ, ảnh ra đúng cảnh em nghĩ.";
      if(ctx&&ctx.onDone) ctx.onDone();
    } else prompt.className = "notice";
  }
  stage.appendChild(h("p",null,"<b>Bấm thêm từng chi tiết</b> vào mô tả và xem bức tranh AI mô phỏng hoàn thiện dần:"));
  var row = h("div","btnrow");
  parts.forEach(function(p,i){
    var btn = h("button","chip",p.t);
    btn.addEventListener("click",function(){ on[i]=!on[i]; btn.className="chip"+(on[i]?" on":""); render(); });
    row.appendChild(btn);
  });
  stage.appendChild(row); stage.appendChild(pic); stage.appendChild(prompt); stage.appendChild(b.el);
  el.appendChild(stage);
  el.appendChild(notice("","AI chỉ vẽ theo chữ em viết. <b>Thiếu chi tiết nào, AI tự bịa chi tiết đó</b> theo mẫu đã học."));
  render();
};

/* 6.3 AI sáng tác nhạc */
M.sangtacnhac = function(el, ctx){
  var stage = h("div","stage");
  var tempo = slider("Nhịp độ",60,140,100,10,"nhịp/phút");
  var mood = 0, played = false;
  var notesEl = h("div","stage","");
  var msg = h("div","notice","Chọn tâm trạng, chỉnh nhịp độ rồi bấm nghe thử đoạn nhạc AI mô phỏng.");
  var patterns = [
    {name:"Vui tươi", notes:[0,2,4,7,4,2,4,7], col:"#f59e0b"},
    {name:"Êm dịu", notes:[4,2,0,2,4,4,2,0], col:"#38bdf8"},
    {name:"Hào hứng", notes:[0,4,7,12,7,4,7,12], col:"#e11d48"}
  ];
  function render(){
    var p = patterns[mood];
    var bars = p.notes.map(function(n){
      var hh = 30+n*9;
      return "<div style='flex:1;display:flex;align-items:flex-end;height:150px'><div style='width:100%;height:"+hh+"px;background:"+p.col+";border-radius:8px 8px 0 0'></div></div>";
    }).join("");
    notesEl.innerHTML = "<b>Giai điệu "+p.name.toLowerCase()+"</b> · "+tempo.input.value+" nhịp/phút"+
      "<div style='display:flex;gap:6px;margin-top:10px'>"+bars+"</div>"+
      "<span style='color:var(--muted)'>Mỗi cột là một nốt nhạc, cột càng cao nốt càng cao.</span>";
  }
  var row = h("div","btnrow");
  row.appendChild(seg(patterns.map(function(p){return p.name;}),function(i){ mood=i; render(); }));
  var playBtn = h("button","btn primary","Nghe thử");
  playBtn.addEventListener("click",function(){
    try{
      var AC = window.AudioContext || window.webkitAudioContext;
      if(AC){
        var ac = new AC(), base = 261.63, beat = 60/(+tempo.input.value);
        patterns[mood].notes.forEach(function(n,i){
          var o = ac.createOscillator(), g = ac.createGain();
          o.frequency.value = base*Math.pow(2,n/12);
          g.gain.setValueAtTime(0.12, ac.currentTime+i*beat);
          g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime+(i+1)*beat);
          o.connect(g); g.connect(ac.destination);
          o.start(ac.currentTime+i*beat); o.stop(ac.currentTime+(i+1)*beat);
        });
      }
    }catch(e){}
    played = true;
    msg.className = "notice good";
    msg.innerHTML = "<b>Đó là nhạc AI mô phỏng:</b> các nốt nối tiếp theo mẫu giai điệu đã học, theo nhịp và tâm trạng em chọn. Cảm xúc trong bài nhạc là do em gửi vào và cảm nhận, AI không thật sự vui hay buồn.";
    if(ctx&&ctx.onDone) ctx.onDone();
  });
  tempo.input.addEventListener("input",render);
  stage.appendChild(h("p",null,"<b>Đạo diễn âm nhạc:</b> chọn tâm trạng, chỉnh nhịp độ, nghe đoạn nhạc AI ghép từ mẫu đã học:"));
  stage.appendChild(row); stage.appendChild(tempo.wrap); stage.appendChild(notesEl);
  var row2 = h("div","btnrow"); row2.appendChild(playBtn); stage.appendChild(row2); stage.appendChild(msg);
  el.appendChild(stage);
  el.appendChild(notice("","AI nối nốt theo <b>mẫu đã học</b> từ nhiều bản nhạc, giống cách nó đoán từ tiếp theo trong câu. Lời ca và cảm xúc thật vẫn cần con người."));
  render();
};

/* 6.4 AI kể chuyện */
M.kechuyen = function(el, ctx){
  var stage = h("div","stage");
  var groups = [
    {label:"Nhân vật chính", opts:["Chú rùa nhỏ","Bạn mèo cam","Cô bé lớp 4"]},
    {label:"Bối cảnh", opts:["Thư viện trường","Sân trường mùa phượng nở","Phòng Tin học"]},
    {label:"Vấn đề cần giải quyết", opts:["Cuốn sách yêu thích bị thất lạc","Mất điện giữa giờ học","Chiếc diều mắc trên cây phượng"]}
  ];
  var sel = [0,0,0], touched = [false,false,false];
  var story = h("div","stage","");
  var msg = h("div","notice","Đổi lựa chọn ở cả ba nhóm để dựng câu chuyện của riêng em.");
  function render(){
    var nv = groups[0].opts[sel[0]], bc = groups[1].opts[sel[1]].toLowerCase(), vd = groups[2].opts[sel[2]].toLowerCase();
    story.innerHTML = "<b>Câu chuyện AI mô phỏng:</b><br><br>"+
      "Một buổi sáng, "+nv.toLowerCase()+" đến "+bc+" với tâm trạng háo hức. "+
      "Bỗng một chuyện không ngờ xảy ra: "+vd+". "+
      nv+" không hoảng hốt mà bình tĩnh quan sát, nhờ bạn bè cùng tìm cách. "+
      "Cuối cùng, nhờ đoàn kết và kiên nhẫn, mọi chuyện được giải quyết êm đẹp. "+
      "Hôm ấy, "+nv.toLowerCase()+" học được bài học: khó khăn nào cũng vượt qua được khi ta bình tĩnh và biết nhờ bạn bè.";
    if(touched.every(Boolean)){
      msg.className = "notice good";
      msg.innerHTML = "<b>Câu chuyện của em đã thành hình!</b> Nhân vật, bối cảnh, vấn đề là lựa chọn của em; AI chỉ giúp nối chữ. Đọc lại và sửa chỗ chưa hay trước khi kể cho lớp nghe nhé.";
      if(ctx&&ctx.onDone) ctx.onDone();
    }
  }
  stage.appendChild(h("p",null,"<b>Chọn nhân vật, bối cảnh và vấn đề</b> — AI mô phỏng sẽ nối thành câu chuyện:"));
  groups.forEach(function(g,gi){
    var wrap = h("div",null,""); wrap.style.margin = "10px 0";
    wrap.appendChild(h("b",null,g.label+": "));
    wrap.appendChild(seg(g.opts,function(i){ sel[gi]=i; touched[gi]=true; render(); }));
    stage.appendChild(wrap);
  });
  stage.appendChild(story); stage.appendChild(msg);
  el.appendChild(stage);
  el.appendChild(notice("","Ý tưởng và lựa chọn của em định hình câu chuyện. Em chịu trách nhiệm <b>kiểm tra nội dung</b> trước khi chia sẻ."));
  render();
};

/* 6.5 Phong cách và ý tưởng */
M.phongcach = function(el, ctx){
  var stage = h("div","stage");
  var pic = h("div","stage","");
  var msg = h("div","notice","Cùng một cảnh sân trường, thử ba phong cách để chọn kiểu hợp với áp phích của lớp.");
  var styles = [
    {name:"Màu nước dịu dàng", sky:"#dbeafe", sun:"#fde68a", tree:"#fda4af", ground:"#bbf7d0", house:"#fef3c7", op:"0.75", note:"Màu nước: màu loang nhẹ, dịu dàng, hợp áp phích về thiên nhiên, đọc sách."},
    {name:"Hoạt hình rực rỡ", sky:"#38bdf8", sun:"#fbbf24", tree:"#e11d48", ground:"#22c55e", house:"#fde68a", op:"1", note:"Hoạt hình: màu tươi, nét rõ, bắt mắt, hợp áp phích lễ hội, sinh hoạt lớp."},
    {name:"Tranh chì mộc mạc", sky:"#e5e7eb", sun:"#d1d5db", tree:"#9ca3af", ground:"#d1d5db", house:"#f3f4f6", op:"1", note:"Tranh chì: chỉ đen trắng xám, mộc mạc, hợp bài trưng bày nét vẽ của chính em."}
  ];
  var seen = {};
  function draw(i){
    var s = styles[i];
    pic.innerHTML = "<svg viewBox='0 0 420 280' style='width:100%;max-width:520px;display:block;margin:auto;border-radius:14px' opacity='"+s.op+"'>"+
      "<rect width='420' height='280' fill='"+s.sky+"'/>"+
      "<circle cx='356' cy='50' r='30' fill='"+s.sun+"'/>"+
      "<rect x='60' y='140' width='150' height='100' fill='"+s.house+"' stroke='var(--border)'/>"+
      "<polygon points='48,142 222,142 135,88' fill='"+s.tree+"'/>"+
      "<rect x='306' y='150' width='16' height='90' fill='#92400e'/>"+
      "<circle cx='314' cy='118' r='54' fill='"+s.tree+"'/>"+
      "<rect y='240' width='420' height='40' fill='"+s.ground+"'/></svg>";
    msg.innerHTML = "<b>"+s.name+":</b> "+s.note;
    seen[i] = true;
    if(Object.keys(seen).length===3){
      msg.className = "notice good";
      msg.innerHTML += "<br><b>Ý tưởng không đổi, chỉ lớp áo thay đổi.</b> Chọn phong cách là quyết định sáng tạo của em.";
      if(ctx&&ctx.onDone) ctx.onDone();
    }
  }
  stage.appendChild(h("p",null,"<b>Thử cả ba phong cách</b> cho cùng một ý tưởng tranh sân trường:"));
  var row = h("div","btnrow");
  row.appendChild(seg(styles.map(function(s){return s.name;}),draw));
  stage.appendChild(row); stage.appendChild(pic); stage.appendChild(msg);
  el.appendChild(stage);
  el.appendChild(notice("","AI học phong cách từ tranh của nhiều họa sĩ thật. Em chọn phong cách, và cần <b>tôn trọng công sức</b> của họ."));
  draw(0);
};

/* 6.6 Ảnh AI có thật không? */
M.anhthat = function(el, ctx){
  var stage = h("div","stage");
  var clues = [
    {t:"Bàn tay người có 6 ngón", x:118, y:196},
    {t:"Chữ trên biển hiệu méo, không đọc được", x:300, y:74},
    {t:"Bóng đổ ngược hướng mặt trời", x:330, y:244},
    {t:"Chiếc ghế hòa lẫn vào chân bàn", x:210, y:238}
  ];
  var found = clues.map(function(){return false;});
  var st = stats([["0/"+clues.length,"Dấu hiệu đã tìm thấy"]]);
  var msg = h("div","notice","Bấm vào các điểm đáng ngờ trên bức “ảnh” để kiểm tra.");
  var pic = h("div","stage","");
  function render(){
    var dots = clues.map(function(c,i){
      return "<circle cx='"+c.x+"' cy='"+c.y+"' r='17' fill='"+(found[i]?"var(--accent)":"transparent")+"' fill-opacity='"+(found[i]?"0.35":"0")+"' stroke='"+(found[i]?"var(--accent)":"transparent")+"' stroke-width='3' data-i='"+i+"' style='cursor:pointer'/>";
    }).join("");
    pic.innerHTML = "<svg viewBox='0 0 420 280' style='width:100%;max-width:560px;display:block;margin:auto;border-radius:14px'>"+
      "<rect width='420' height='280' fill='#bae6fd'/><circle cx='52' cy='46' r='28' fill='#fbbf24'/>"+
      "<rect x='238' y='44' width='140' height='52' rx='8' fill='#f8fafc'/><text x='252' y='78' font-size='22' fill='#64748b'>TRƯƠN₲ H0C</text>"+
      "<rect y='228' width='420' height='52' fill='#86efac'/>"+
      "<circle cx='118' cy='140' r='26' fill='#fca5a5'/><rect x='96' y='164' width='44' height='66' rx='10' fill='#2563eb'/>"+
      "<g stroke='#fca5a5' stroke-width='6' stroke-linecap='round'><path d='M104 196 l-14 12'/><path d='M112 200 l-8 14'/><path d='M120 200 l0 15'/><path d='M128 200 l8 14'/><path d='M134 196 l14 11'/><path d='M138 190 l16 6'/></g>"+
      "<rect x='196' y='196' width='86' height='14' fill='#92400e'/><path d='M210 210 l-8 34 M268 210 l10 34 M238 210 l0 34' stroke='#92400e' stroke-width='8'/>"+
      "<ellipse cx='330' cy='244' rx='52' ry='10' fill='#475569' opacity='0.45' transform='rotate(-14 330 244)'/>"+
      dots+"</svg>";
    pic.querySelectorAll("circle[data-i]").forEach(function(c){
      c.addEventListener("click",function(){
        var i = +c.getAttribute("data-i");
        if(found[i]) return;
        found[i] = true;
        var n = found.filter(Boolean).length;
        st.set(0,n+"/"+clues.length);
        msg.className = "notice "+(n===clues.length?"good":"");
        msg.innerHTML = "<b>Tìm thấy:</b> "+clues[i].t+"."+(n===clues.length?
          "<br><b>Đủ cả 4 dấu hiệu!</b> Đây là ảnh AI tạo. Trông thật không đủ để tin — hãy soi chi tiết và kiểm tra nguồn trước khi chia sẻ.":
          " Còn "+(clues.length-n)+" dấu hiệu nữa, soi kĩ các chi tiết nhỏ.");
        render();
        if(n===clues.length && ctx && ctx.onDone) ctx.onDone();
      });
    });
  }
  stage.appendChild(h("p",null,"Bức ảnh “sân trường” này lan truyền trong nhóm lớp. <b>Thám tử ảnh giả:</b> tìm 4 dấu hiệu bất thường:"));
  stage.appendChild(pic); stage.appendChild(st.el); stage.appendChild(msg);
  el.appendChild(stage);
  el.appendChild(notice("warn","Ảnh AI thường lộ lỗi ở <b>ngón tay, chữ viết, bóng đổ, vật thể hòa vào nhau</b>. Thấy lạ, dừng lại kiểm chứng, hỏi người lớn."));
  render();
};

/* 6.7 Bản quyền và ghi công */
M.banquyen = function(el, ctx){
  var stage = h("div","stage");
  var parts = [
    "Tranh tạo bằng AI",
    "theo ý tưởng của em",
    "em đã sửa và hoàn thiện",
    "dùng cho bài thuyết trình của lớp"
  ];
  var on = parts.map(function(){return false;});
  var credit = h("div","notice","");
  var b = bar("Dòng ghi công hoàn chỉnh");
  function render(){
    var chosen = parts.filter(function(p,i){return on[i];});
    credit.innerHTML = "<b>Dòng ghi công dưới tranh:</b> “"+(chosen.length?chosen.join(", "):"…")+".”";
    var n = on.filter(Boolean).length;
    b.set(n/parts.length*100, n+"/"+parts.length+" ý");
    if(n===parts.length){
      credit.className = "notice good";
      credit.innerHTML += "<br><b>Trung thực và rõ ràng!</b> Người xem biết phần nào là ý tưởng của em, phần nào AI hỗ trợ.";
      if(ctx&&ctx.onDone) ctx.onDone();
    } else credit.className = "notice";
  }
  stage.appendChild(h("p",null,"Em dùng tranh AI hỗ trợ cho bài thuyết trình. <b>Ghép dòng ghi công</b> bằng cách bấm đủ 4 ý:"));
  var row = h("div","btnrow");
  parts.forEach(function(p,i){
    var btn = h("button","chip",p);
    btn.addEventListener("click",function(){ on[i]=!on[i]; btn.className="chip"+(on[i]?" on":""); render(); });
    row.appendChild(btn);
  });
  stage.appendChild(row); stage.appendChild(credit); stage.appendChild(b.el);
  el.appendChild(stage);
  el.appendChild(notice("","Nhận tranh AI là tranh mình tự vẽ là <b>không trung thực</b>. AI học từ tác phẩm của nhiều người; ghi công rõ ràng là cách dùng có trách nhiệm."));
  render();
};

/* 6.8 Sửa tác phẩm cùng AI */
M.suatacpham = function(el, ctx){
  var stage = h("div","stage");
  var fixes = [
    {t:"Thêm cây phượng nở hoa", svg:"<rect x='306' y='150' width='16' height='90' fill='#92400e'/><circle cx='314' cy='116' r='56' fill='#e11d48'/>"},
    {t:"Trời nắng trong thay trời u ám", svg:"<circle cx='56' cy='50' r='30' fill='#fbbf24'/>"},
    {t:"Thêm bạn nhỏ đọc sách dưới gốc cây", svg:"<circle cx='262' cy='198' r='18' fill='#fca5a5'/><rect x='244' y='214' width='38' height='26' rx='4' fill='#2563eb'/>"},
    {t:"Thêm cờ Tổ quốc trên cột cờ", svg:"<rect x='196' y='70' width='6' height='170' fill='#64748b'/><rect x='202' y='70' width='52' height='34' fill='#dc2626'/><polygon points='228,79 231,88 240,88 233,94 235,103 228,97 221,103 223,94 216,88 225,88' fill='#facc15'/>"}
  ];
  var on = fixes.map(function(){return false;});
  var pic = h("div","stage","");
  var st = stats([["Bản 1","Phiên bản hiện tại"],["0/"+fixes.length,"Điểm đã sửa"]]);
  var msg = h("div","notice","Bản đầu tiên còn thiếu nhiều thứ. Góp ý sửa từng điểm:");
  function render(){
    var n = on.filter(Boolean).length;
    var sky = on[1] ? "#7dd3fc" : "#cbd5e1";
    var inner = "<rect width='420' height='280' fill='"+sky+"'/>"+
      "<rect x='40' y='150' width='130' height='90' fill='#fde68a'/><polygon points='30,152 180,152 105,104' fill='#b45309'/>"+
      "<rect y='240' width='420' height='40' fill='#22c55e'/>";
    fixes.forEach(function(f,i){ if(on[i]&&i!==1) inner += f.svg; });
    if(on[1]) inner += fixes[1].svg;
    pic.innerHTML = "<svg viewBox='0 0 420 280' style='width:100%;max-width:520px;display:block;margin:auto;border-radius:14px'>"+inner+"</svg>";
    st.set(0,"Bản "+(n+1)); st.set(1,n+"/"+fixes.length);
    if(n===fixes.length){
      msg.className = "notice good";
      msg.innerHTML = "<b>Tác phẩm hoàn thiện sau "+n+" vòng sửa!</b> Bản đầu chỉ là điểm khởi đầu; giá trị sáng tạo nằm ở cách em chọn lọc và góp ý.";
      if(ctx&&ctx.onDone) ctx.onDone();
    }
  }
  stage.appendChild(h("p",null,"Tranh sân trường AI vẽ lần đầu còn u ám, thiếu phượng. <b>Bấm từng yêu cầu sửa</b>:"));
  var row = h("div","btnrow");
  fixes.forEach(function(f,i){
    var btn = h("button","chip",f.t);
    btn.addEventListener("click",function(){
      if(on[i]) return;
      on[i] = true; btn.className = "chip on"; btn.disabled = true; render();
    });
    row.appendChild(btn);
  });
  stage.appendChild(row); stage.appendChild(pic); stage.appendChild(st.el); stage.appendChild(msg);
  el.appendChild(stage);
  el.appendChild(notice("","Đừng chấp nhận ngay bản đầu tiên. <b>Góp ý cụ thể từng điểm</b>, sửa qua nhiều vòng, tác phẩm mới thành hình như ý em."));
  render();
};

/* 6.9 AI không có cảm xúc */
M.camxuc = function(el, ctx){
  var stage = h("div","stage");
  var out = h("div","notice","AI vừa nhắn: “Tớ buồn lắm, đừng bỏ tớ nhé…” Em hiểu câu này thế nào?");
  var data = [
    {t:"AI thật sự buồn, em phải ở lại an ủi", cls:"warn",
     r:"<b>Chưa đúng.</b> AI không có trái tim, không vui buồn, không nhớ thương ai. Câu chữ đó là mẫu AI học từ dữ liệu trò chuyện của con người."},
    {t:"AI ghép câu theo mẫu đã học, không có cảm xúc thật", cls:"good",
     r:"<b>Đúng!</b> AI tạo câu chữ nghe có cảm xúc vì đã học từ rất nhiều đoạn trò chuyện. Hiểu điều này giúp em dùng AI tỉnh táo, không bị níu kéo."},
    {t:"AI bị hỏng nên nói lung tung", cls:"warn",
     r:"<b>Chưa đúng.</b> AI không hỏng; nó đang làm đúng việc ghép chữ theo mẫu. Vấn đề là em cần hiểu bản chất của nó để không hiểu lầm."}
  ];
  var row = h("div","btnrow");
  data.forEach(function(d,i){
    var btn = h("button","chip",d.t);
    btn.addEventListener("click",function(){
      row.querySelectorAll("button").forEach(function(x){x.className="chip";});
      btn.className = "chip on";
      out.className = "notice "+d.cls; out.innerHTML = d.r;
      if(i===1 && ctx && ctx.onDone) ctx.onDone();
    });
    row.appendChild(btn);
  });
  stage.appendChild(h("p",null,"<b>Chọn cách hiểu đúng</b> về câu nói có vẻ đầy cảm xúc của AI:"));
  stage.appendChild(row); stage.appendChild(out);
  el.appendChild(stage);
  el.appendChild(notice("","AI là công cụ hữu ích nhưng <b>không thay thế bạn bè, thầy cô và gia đình</b>. Chuyện buồn vui thật, hãy chia sẻ với người thật."));
};

/* 6.10 Em là đạo diễn sáng tạo */
M.daodien = function(el, ctx){
  var stage = h("div","stage");
  var groups = [
    {label:"Ý tưởng của em", opts:["Áp phích giữ sân trường xanh","Truyện tranh về chú rùa nhỏ","Bài hát cho tiết mục văn nghệ lớp"]},
    {label:"AI hỗ trợ phần", opts:["Gợi ý bố cục và màu sắc","Vẽ tranh minh họa theo mô tả","Ghép giai điệu theo nhịp em chọn"]},
    {label:"Em tự làm phần", opts:["Viết nội dung và khẩu hiệu","Kể lại câu chuyện bằng lời của em","Viết lời ca và tập hát cùng lớp"]},
    {label:"Ghi công", opts:["Ghi rõ phần AI hỗ trợ dưới sản phẩm","Nói rõ trong buổi thuyết trình","Ghi vào góc áp phích tên nhóm và AI hỗ trợ"]}
  ];
  var sel = [-1,-1,-1,-1];
  var plan = h("div","stage","");
  var b = bar("Kế hoạch đạo diễn sáng tạo");
  function render(){
    var n = sel.filter(function(x){return x>=0;}).length;
    b.set(n/groups.length*100, n+"/"+groups.length+" phần");
    plan.innerHTML = "<b>Kế hoạch sản phẩm của em:</b><br>"+
      groups.map(function(g,i){ return "• "+g.label+": "+(sel[i]>=0?"<b>"+g.opts[sel[i]]+"</b>":"<span style='color:var(--muted)'>chưa chọn</span>"); }).join("<br>");
    if(n===groups.length){
      plan.innerHTML += "<br><br><b>Em chính là đạo diễn sáng tạo!</b> Ý tưởng của em, AI hỗ trợ một phần, em tự làm phần chính, kiểm tra lại và ghi công trung thực.";
      if(ctx&&ctx.onDone) ctx.onDone();
    }
  }
  stage.appendChild(h("p",null,"Cho buổi triển lãm của lớp, <b>lập kế hoạch sáng tạo</b> bằng cách chọn một ý ở mỗi nhóm:"));
  groups.forEach(function(g,gi){
    var wrap = h("div",null,""); wrap.style.margin = "10px 0";
    wrap.appendChild(h("b",null,g.label+":"));
    var row = h("div","btnrow");
    g.opts.forEach(function(o,oi){
      var btn = h("button","chip",o);
      btn.addEventListener("click",function(){
        sel[gi] = oi;
        row.querySelectorAll("button").forEach(function(x){x.className="chip";});
        btn.className = "chip on"; render();
      });
      row.appendChild(btn);
    });
    wrap.appendChild(row); stage.appendChild(wrap);
  });
  stage.appendChild(plan); stage.appendChild(b.el);
  el.appendChild(stage);
  el.appendChild(notice("","Sản phẩm hay nhất khi em dẫn dắt: <b>nghĩ ý tưởng, ra lệnh rõ, sửa nhiều vòng, kiểm tra và ghi công</b>. AI là công cụ, em là đạo diễn."));
  render();
};

/* ---------- Miền 7–8 ---------- */
/* AIVERSE miền 7–8: Tỉnh táo trên mạng · AI và robot (offline, không fetch) */

/* 7.1 Tin giả là gì? — phân loại 3 thẻ tin */
M.tingia=function(el,ctx){
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"<b>Ba thẻ tin vừa tới nhóm chat lớp em.</b> Với mỗi thẻ, em chọn <b>Tin được</b> hay <b>Đáng ngờ</b> rồi xem lí do."));
  var cards=[
    {t:"TRƯỜNG CHO NGHỈ HỌC CẢ TUẦN!!! Chia sẻ ngay kẻo bị xóa!!!",s:"Người đăng: TaiKhoanLa123 · không ghi nguồn",
     ok:false,why:"Tiêu đề gây sốc, giục chia sẻ gấp, người đăng lạ và không có thông báo chính thức của trường: đủ dấu hiệu tin giả."},
    {t:"Trường Tiểu học Huỳnh Ngọc Huệ thông báo lịch nghỉ lễ, phụ huynh xem chi tiết trong sổ liên lạc điện tử.",s:"Người đăng: trang chính thức của trường · có ngày đăng",
     ok:true,why:"Nguồn rõ ràng, giọng điềm tĩnh, đối chiếu được với sổ liên lạc: tin này đáng tin hơn hẳn."},
    {t:"Uống nước chanh mỗi sáng chữa được mọi bệnh! Bác sĩ không muốn bạn biết điều này!",s:"Người đăng: SucKhoeThanKi · không dẫn nghiên cứu nào",
     ok:false,why:"Hứa hẹn quá mức, giấu bằng chứng và đánh vào tò mò. Chuyện sức khỏe phải hỏi bác sĩ và người lớn, không tin mẹo lan truyền."}
  ];
  var st=stats([["0 / 3","Thẻ đã xét"],["0","Xét đúng"]]);
  var done=0,right=0;
  cards.forEach(function(c){
    var box=h("div","notice","<b>"+c.t+"</b><br><span style='color:var(--muted)'>"+c.s+"</span>");
    var row=h("div","btnrow"); var fb=h("p",null,"");
    ["Tin được","Đáng ngờ"].forEach(function(lab,i){
      var b=h("button","btn",lab);
      b.addEventListener("click",function(){
        if(box.dataset.done)return; box.dataset.done="1"; done++;
        var good=(i===0)===c.ok; if(good)right++;
        fb.innerHTML=(good?"<b>Đúng.</b> ":"<b>Chưa đúng.</b> ")+c.why;
        box.style.borderColor=good?"var(--accent)":"#dc2626";
        st.set(0,done+" / 3"); st.set(1,right);
        if(done===3){ note.innerHTML="<b>Kết luận:</b> tin giả thường gây sốc, giục gấp, giấu nguồn. Em xét đúng <b>"+right+"/3</b> thẻ. Chưa chắc thì dừng lại, kiểm tra, hỏi người lớn.";
          if(ctx&&ctx.onDone)ctx.onDone(); }
      });
      row.appendChild(b);
    });
    stage.appendChild(box); stage.appendChild(row); stage.appendChild(fb);
  });
  var note=notice("","Mẹo thám tử: đọc cả <b>nguồn đăng</b> và <b>giọng điệu</b>, đừng chỉ đọc tiêu đề.");
  el.appendChild(stage); el.appendChild(st.el); el.appendChild(note);
};

/* 7.2 Ảnh giả và video giả — soi 4 dấu vết */
M.anhgia=function(el,ctx){
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"Một ảnh lan truyền: <b>“Cầu Rồng phun lửa giữa ban ngày, vừa chụp sáng nay!”</b> Bấm từng điểm kiểm tra để soi dấu vết trong ảnh."));
  var svg=h("div",null,
    "<svg viewBox='0 0 640 240' style='width:100%;height:auto' role='img' aria-label='Ảnh minh họa cầu Rồng phun lửa'>"
    +"<rect x='8' y='8' width='624' height='224' rx='14' fill='none' stroke='var(--border)' stroke-width='2'/>"
    +"<rect x='8' y='150' width='624' height='82' fill='var(--accent2)' opacity='0.18'/>"
    +"<path d='M60 150 Q320 60 580 150' fill='none' stroke='var(--accent)' stroke-width='10'/>"
    +"<circle cx='520' cy='78' r='26' fill='none' stroke='var(--accent)' stroke-width='6'/>"
    +"<path d='M545 70 L610 45 L560 95 Z' fill='#f59e0b' opacity='0.85'/>"
    +"<circle cx='95' cy='52' r='22' fill='#facc15'/>"
    +"<text x='320' y='205' text-anchor='middle' fill='var(--muted)' font-size='17'>Sông Hàn · ảnh đang lan truyền trên mạng</text></svg>");
  stage.appendChild(svg);
  var clues=[
    ["Giờ giấc","Cầu Rồng phun lửa vào buổi tối cuối tuần theo lịch quen thuộc, ảnh lại ghi chụp giữa ban ngày nắng gắt: chi tiết không khớp."],
    ["Bóng và sáng","Lửa sáng rực nhưng mặt cầu và mặt nước không hề phản chiếu ánh lửa: dấu vết ghép ảnh."],
    ["Viền chi tiết","Phóng to thấy viền quanh ngọn lửa mờ và nhòe khác hẳn phần còn lại: vùng bị cắt ghép hoặc AI tạo."],
    ["Nguồn đăng","Tài khoản đăng ảnh mới lập, không báo nào đưa tin, không ai khác chụp được khoảnh khắc này: nguồn rất đáng ngờ."]
  ];
  var st=stats([["0 / 4","Dấu vết đã soi"],["Chưa kết luận","Đánh giá ảnh"]]);
  var row=h("div","btnrow"); var fb=notice("","Bấm lần lượt 4 điểm kiểm tra. Soi càng nhiều dấu vết, kết luận càng chắc.");
  var seen={};
  clues.forEach(function(c,i){
    var b=h("button","btn",(i+1)+". "+c[0]);
    b.addEventListener("click",function(){
      seen[i]=1; var n=Object.keys(seen).length;
      fb.innerHTML="<b>"+c[0]+":</b> "+c[1];
      st.set(0,n+" / 4");
      st.set(1,n<2?"Mới nghi ngờ":n<4?"Rất đáng ngờ":"Ảnh giả / ghép");
      if(n===4){ fb.innerHTML+="<br><b>Kết luận:</b> bốn dấu vết cùng chỉ một hướng, đây là ảnh ghép hoặc ảnh AI. Không chia sẻ, và nếu bạn bè đã tin thì nhẹ nhàng chỉ cho bạn các dấu vết này.";
        if(ctx&&ctx.onDone)ctx.onDone(); }
    });
    row.appendChild(b);
  });
  el.appendChild(stage); el.appendChild(row); el.appendChild(st.el); el.appendChild(fb);
};

/* 7.3 Thám tử kiểm chứng — SA BÀN ĐÃ DUYỆT, chơi sâu 2 ca */
M.thamtu=function(el,ctx){
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"<b>Ca 1: Cá voi bay trên sông Hàn?</b> Một thẻ tin đang lan khắp nhóm chat. Em là thám tử tỉnh táo: <b>bấm vào 4 manh mối ẩn</b> trong thẻ tin, đi đủ <b>3 bước kiểm chứng</b>, rồi mới kết luận. Chưa tìm đủ manh mối thì chưa được kết luận đâu nhé."));
  var card=h("div","notice","");
  card.style.lineHeight="1.9";
  var cluesFound=[false,false,false,false];
  var clueText=[
    "Manh mối 1 — Nguồn đăng lạ: tài khoản “TinNong24hXYZ” mới lập, không phải báo hay trang chính thức nào. Ai cũng đăng được tin lên mạng.",
    "Manh mối 2 — Ảnh có dấu vết ghép: phóng to thấy viền quanh cá voi mờ nhòe, bóng trên mặt nước không khớp với thân cá. Ảnh đã bị cắt ghép hoặc do AI tạo.",
    "Manh mối 3 — Không báo nào khác đưa tin: chuyện lạ như vậy mà không một tờ báo, đài truyền hình hay trang của thành phố nào nhắc tới.",
    "Manh mối 4 — Kêu gọi chia sẻ gấp: “Chia sẻ trong 5 phút kẻo bị xóa!” là chiêu giục em lan truyền trước khi kịp suy nghĩ."
  ];
  var fb=notice("","Thám tử bắt đầu: bấm vào từng phần đáng ngờ của thẻ tin. Tìm đủ <b>4/4 manh mối</b> để mở phần kiểm chứng.");
  var st=stats([["0 / 4","Manh mối ca 1"],["0 / 3","Bước kiểm chứng"],["Chưa xong","Ca 2: trúng thưởng"]]);
  function mkClue(i,label){
    var b=h("button","btn",label);
    b.style.margin="2px";
    b.addEventListener("click",function(){
      if(!cluesFound[i]){ cluesFound[i]=true; b.style.borderColor="var(--accent)"; b.textContent="Đã soi: "+label; }
      fb.innerHTML="<b>"+clueText[i]+"</b>";
      var n=cluesFound.filter(Boolean).length;
      st.set(0,n+" / 4");
      if(n===4&&!stepsBox.dataset.open){ stepsBox.dataset.open="1"; stepsBox.style.display="";
        fb.innerHTML+="<br><b>Đủ 4/4 manh mối!</b> Giờ đi 3 bước kiểm chứng theo đúng thứ tự ở dưới."; }
    });
    return b;
  }
  card.appendChild(h("div",null,"<b style='font-size:1.15em'>SỐC: Cá voi khổng lồ bay trên sông Hàn, Đà Nẵng!</b>"));
  var r1=h("div","btnrow");
  r1.appendChild(mkClue(0,"Nguồn đăng: TinNong24hXYZ"));
  r1.appendChild(mkClue(3,"Chia sẻ trong 5 phút kẻo bị xóa!"));
  card.appendChild(r1);
  var whale=h("div",null,
    "<svg viewBox='0 0 640 210' style='width:100%;height:auto' role='img' aria-label='Ảnh cá voi bay trên sông Hàn trong thẻ tin'>"
    +"<rect x='8' y='8' width='624' height='194' rx='14' fill='none' stroke='var(--border)' stroke-width='2'/>"
    +"<path d='M40 165 Q320 120 600 165' fill='none' stroke='var(--accent)' stroke-width='7'/>"
    +"<rect x='8' y='168' width='624' height='34' fill='var(--accent2)' opacity='0.2'/>"
    +"<ellipse cx='320' cy='82' rx='118' ry='40' fill='var(--accent2)' opacity='0.75'/>"
    +"<path d='M432 72 L492 42 L486 96 L438 96 Z' fill='var(--accent2)' opacity='0.75'/>"
    +"<circle cx='248' cy='74' r='7' fill='#fff'/>"
    +"<path d='M262 112 L300 140 L338 112 Z' fill='var(--accent2)' opacity='0.6'/>"
    +"<ellipse cx='320' cy='182' rx='90' ry='9' fill='var(--muted)' opacity='0.35'/>"
    +"<text x='320' y='32' text-anchor='middle' fill='var(--muted)' font-size='16'>Ảnh kèm theo thẻ tin — soi kĩ viền và bóng nhé</text></svg>");
  card.appendChild(whale);
  var r2=h("div","btnrow");
  r2.appendChild(mkClue(1,"Soi ảnh cá voi"));
  r2.appendChild(mkClue(2,"Tìm tin này trên báo khác"));
  card.appendChild(r2);
  card.appendChild(h("p",null,"“Cá voi bay lượn trên cầu Rồng sáng nay, hàng nghìn người chứng kiến!” — không kèm tên phóng viên, không địa điểm chụp rõ ràng."));
  stage.appendChild(card);
  /* Ba bước kiểm chứng */
  var stepsBox=h("div","stage"); stepsBox.style.display="none";
  stepsBox.appendChild(h("p",null,"<b>Ba bước kiểm chứng.</b> Bấm theo đúng thứ tự 1 → 2 → 3. Bấm sai thứ tự, thám tử phải làm lại bước đó."));
  var steps=[
    ["Bước 1: Dừng lại","Em dừng lại: chưa tin, chưa chia sẻ, không bấm link lạ trong tin. Cảm xúc sốc chính là thứ tin giả muốn lợi dụng."],
    ["Bước 2: Kiểm tra nguồn","Em kiểm tra nguồn đăng, soi ảnh, tìm xem báo đáng tin có đưa tin không. Kết quả: nguồn lạ, ảnh ghép, không nơi nào khác xác nhận."],
    ["Bước 3: Hỏi người lớn / đối chiếu","Em hỏi thầy cô, bố mẹ và đối chiếu trang thông tin chính thức của thành phố. Không ai xác nhận chuyện cá voi bay cả."]
  ];
  var stepDone=0;
  var srow=h("div","btnrow");
  var sfb=notice("","Bắt đầu từ Bước 1 nào, thám tử.");
  steps.forEach(function(s,i){
    var b=h("button","btn",s[0]);
    b.addEventListener("click",function(){
      if(i===stepDone){ stepDone++; b.style.borderColor="var(--accent)";
        sfb.innerHTML="<b>"+s[0]+".</b> "+s[1];
        st.set(1,stepDone+" / 3");
        if(stepDone===3){ verdictBox.style.display="";
          sfb.innerHTML+="<br><b>Đủ 3 bước!</b> Giờ em kết luận về thẻ tin cá voi bay."; }
      } else if(i<stepDone){ sfb.innerHTML="Bước này em đã làm xong rồi. Đi tiếp bước "+(stepDone+1)+" nhé.";
      } else { sfb.innerHTML="<b>Chưa đúng thứ tự.</b> Thám tử tỉnh táo luôn dừng lại trước, rồi mới kiểm tra và hỏi người lớn. Hãy bấm Bước "+(stepDone+1)+"."; }
    });
    srow.appendChild(b);
  });
  stepsBox.appendChild(srow); stepsBox.appendChild(sfb);
  /* Kết luận ca 1 */
  var verdictBox=h("div","stage"); verdictBox.style.display="none";
  verdictBox.appendChild(h("p",null,"<b>Kết luận ca 1:</b> thẻ tin cá voi bay trên sông Hàn là tin gì?"));
  var vrow=h("div","btnrow"); var vfb=notice("","");
  [["Tin thật, chia sẻ ngay",false,"Chưa đúng. Bốn manh mối và ba bước kiểm chứng đều cho thấy nguồn lạ, ảnh ghép, không nơi nào xác nhận. Chia sẻ lúc này là lan truyền tin giả."],
   ["Tin giả, không chia sẻ",true,"Chính xác! Nguồn đăng lạ, ảnh có dấu vết ghép, không báo nào khác đưa tin và lời giục chia sẻ gấp: đây là tin giả. Em không chia sẻ, và có thể nhắc bạn bè cùng kiểm chứng."],
   ["Chưa biết, cứ chia sẻ kèm dấu hỏi",false,"Chia sẻ kèm dấu hỏi vẫn làm tin giả lan xa. Chưa chắc thì không chia sẻ, đó là nguyên tắc của thám tử tỉnh táo."]
  ].forEach(function(o){
    var b=h("button","btn",o[0]);
    b.addEventListener("click",function(){
      vfb.innerHTML=(o[1]?"<b>Đúng.</b> ":"<b>Chưa đúng.</b> ")+o[2];
      if(o[1]&&!case2.dataset.open){ case2.dataset.open="1"; case2.style.display="";
        vfb.innerHTML+="<br><b>Ca 1 phá xong!</b> Một ca mới vừa tới ở dưới: tin nhắn trúng thưởng."; }
    });
    vrow.appendChild(b);
  });
  verdictBox.appendChild(vrow); verdictBox.appendChild(vfb);
  /* Ca 2: trúng thưởng iPhone */
  var case2=h("div","stage"); case2.style.display="none";
  case2.appendChild(h("p",null,"<b>Ca 2: Trúng thưởng iPhone?</b> Máy hiện tin nhắn từ số lạ:"));
  case2.appendChild(h("div","notice","<b>“Chúc mừng bạn đã trúng iPhone! Bấm vào link này và nhập họ tên, địa chỉ, số điện thoại trong 10 phút để nhận quà. Quá hạn sẽ mất thưởng!”</b>"));
  case2.appendChild(h("p",null,"Thám tử xử lí thế nào? Chọn cách đúng nhất."));
  var crow=h("div","btnrow"); var cfb=notice("","Nhớ ba bước: dừng lại – kiểm tra – hỏi người lớn.");
  var badge=notice("",""); badge.style.display="none";
  [["Bấm link nhập thông tin thật nhanh kẻo mất quà",false,"Nguy hiểm! Link lạ và lời giục gấp là chiêu lừa lấy thông tin cá nhân. Nhập họ tên, địa chỉ, số điện thoại là trao chìa khóa cho kẻ lừa đảo."],
   ["Gửi link cho bạn bè cùng trúng thưởng",false,"Không nên. Gửi đi là giúp kẻ lừa đảo tìm thêm nạn nhân. Tin chưa kiểm chứng thì không chia sẻ."],
   ["Không bấm link, không nhập thông tin, báo người lớn rồi xóa tin",true,"Chuẩn thám tử tỉnh táo! Quà thật không bao giờ giục em nhập thông tin cá nhân qua link lạ. Báo người lớn để cả nhà cùng cảnh giác."]
  ].forEach(function(o){
    var b=h("button","btn",o[0]);
    b.addEventListener("click",function(){
      cfb.innerHTML=(o[1]?"<b>Đúng.</b> ":"<b>Chưa đúng.</b> ")+o[2];
      if(o[1]){ st.set(2,"Đã phá xong");
        badge.style.display="";
        badge.innerHTML="<b>HUY HIỆU THÁM TỬ TỈNH TÁO</b><br>Em đã phá cả hai ca: tìm đủ 4 manh mối, đi đủ 3 bước kiểm chứng, kết luận tin giả cá voi bay và xử lí đúng tin nhắn trúng thưởng. Nhớ khẩu quyết: <b>dừng lại – kiểm tra nguồn – hỏi người lớn</b>, trước khi tin và trước khi chia sẻ.";
        badge.style.borderColor="var(--accent)";
        if(ctx&&ctx.onDone)ctx.onDone(); }
    });
    crow.appendChild(b);
  });
  case2.appendChild(crow); case2.appendChild(cfb); case2.appendChild(badge);
  el.appendChild(stage); el.appendChild(fb); el.appendChild(st.el);
  el.appendChild(stepsBox); el.appendChild(verdictBox); el.appendChild(case2);
};

/* 7.4 Lừa đảo trúng thưởng — soi tin nhắn, chọn xử lí */
M.trungthuong=function(el,ctx){
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"Hai tin nhắn cùng tới trong một buổi tối. <b>Bấm vào từng tin</b> để soi dấu hiệu, rồi chọn cách xử lí đúng cho tin đáng ngờ."));
  var msgs=[
    {t:"Tin A — từ cô giáo chủ nhiệm: “Lớp mình đạt giải thi đua tuần này. Sáng mai cô phát thưởng tại lớp, các em nhớ đi học đúng giờ.”",
     d:"Nguồn quen thuộc, thưởng nhận trực tiếp tại lớp, không link lạ, không đòi thông tin cá nhân: đây là thông báo bình thường."},
    {t:"Tin B — từ số lạ: “TRÚNG THƯỞNG xe đạp điện! Bấm link, nhập họ tên + địa chỉ + mã xác thực gửi về máy để nhận quà trong hôm nay!”",
     d:"Số lạ, quà to bất ngờ, giục gấp, đòi bấm link và nhập thông tin, còn xin cả mã xác thực: đủ dấu hiệu lừa đảo. Mã xác thực không bao giờ được đưa cho ai."}
  ];
  var fb=notice("","Soi cả hai tin trước khi quyết định nhé.");
  var seen=0;
  msgs.forEach(function(m){
    var b=h("button","btn",m.t); b.style.display="block"; b.style.textAlign="left"; b.style.margin="6px 0"; b.style.width="100%";
    b.addEventListener("click",function(){ if(!b.dataset.done){b.dataset.done="1";seen++;} fb.innerHTML="<b>Soi tin:</b> "+m.d;
      if(seen===2)actBox.style.display=""; });
    stage.appendChild(b);
  });
  var actBox=h("div","stage"); actBox.style.display="none";
  actBox.appendChild(h("p",null,"<b>Xử lí tin B thế nào?</b>"));
  var row=h("div","btnrow"); var afb=notice("","");
  [["Bấm link xem thử, chưa nhập gì chắc không sao",false,"Vẫn rủi ro: link lạ có thể dẫn tới trang giả mạo hoặc tải phần mềm xấu. Không bấm là an toàn nhất."],
   ["Không bấm link, báo bố mẹ, xóa và chặn số lạ",true,"Đúng! Không bấm, không nhập, không đưa mã xác thực cho ai, báo người lớn và chặn số lạ."],
   ["Nhắn lại hỏi kẻ gửi quà có thật không",false,"Trả lời tin lạ chỉ giúp kẻ lừa đảo biết số máy đang dùng và lừa tiếp. Im lặng, chặn và báo người lớn tốt hơn."]
  ].forEach(function(o){
    var b=h("button","btn",o[0]);
    b.addEventListener("click",function(){ afb.innerHTML=(o[1]?"<b>Đúng.</b> ":"<b>Chưa đúng.</b> ")+o[2];
      if(o[1]){ afb.innerHTML+="<br><b>Kết luận:</b> quà từ trên trời rơi xuống kèm link lạ và lời giục gấp luôn là bẫy. Tỉnh táo là không bấm, không nhập, báo người lớn.";
        if(ctx&&ctx.onDone)ctx.onDone(); } });
    row.appendChild(b);
  });
  actBox.appendChild(row); actBox.appendChild(afb);
  el.appendChild(stage); el.appendChild(fb); el.appendChild(actBox);
};

/* 7.5 Mật khẩu mạnh — ghép nguyên liệu, đo độ mạnh */
M.matkhau=function(el,ctx){
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"<b>Xưởng ghép mật khẩu mẫu</b> (đây chỉ là mật khẩu tập luyện, đừng dùng mật khẩu thật ở đây). Bật các nguyên liệu và xem độ mạnh thay đổi."));
  var parts=[
    ["Tên hoặc ngày sinh của em",-25,"dễ đoán vì ai cũng biết"],
    ["Cụm 3 từ bất kì, ví dụ: song-han-xanh",35,"dài và khó đoán"],
    ["Thêm chữ viết HOA",15,"tăng độ khó"],
    ["Thêm con số không liên quan ngày sinh",15,"tăng độ khó"],
    ["Thêm kí tự đặc biệt như ! hoặc #",15,"tăng độ khó"],
    ["Dùng lại mật khẩu cũ của tài khoản khác",-20,"lộ một nơi là lộ tất cả"]
  ];
  var on=[true,false,false,false,false,false];
  var meter=bar("Độ mạnh mật khẩu mẫu");
  var fb=notice("","");
  var row=h("div","btnrow");
  function render(){
    var score=30,notes=[];
    parts.forEach(function(p,i){ if(on[i]){ score+=p[1]; notes.push(p[0]+": "+p[2]); } });
    score=Math.max(0,Math.min(100,score));
    meter.set(score,score<40?"Yếu":score<70?"Trung bình":score<90?"Mạnh":"Rất mạnh");
    fb.innerHTML=notes.length?notes.join("<br>"):"Hãy bật ít nhất một nguyên liệu.";
    if(score>=90&&!on[0]&&!on[5]){ fb.innerHTML+="<br><b>Kết luận:</b> mật khẩu dài, khó đoán, không chứa thông tin cá nhân, mỗi tài khoản một mật khẩu riêng và chỉ bố mẹ được biết khi cần.";
      if(ctx&&ctx.onDone)ctx.onDone(); }
  }
  parts.forEach(function(p,i){
    var b=h("button","btn",(on[i]?"Đang bật: ":"Bật: ")+p[0]);
    b.addEventListener("click",function(){ on[i]=!on[i];
      b.textContent=(on[i]?"Đang bật: ":"Bật: ")+p[0];
      b.style.borderColor=on[i]?"var(--accent)":""; render(); });
    if(on[i])b.style.borderColor="var(--accent)";
    row.appendChild(b);
  });
  el.appendChild(stage); el.appendChild(row); el.appendChild(meter.el); el.appendChild(fb);
  render();
};

/* 7.6 Người lạ trên mạng — 3 lượt trò chuyện, chọn đáp án an toàn */
M.nguoila=function(el,ctx){
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"Trong game, một người lạ bắt chuyện với em. <b>Qua 3 lượt</b>, mỗi lượt chọn cách đáp an toàn nhất."));
  var rounds=[
    {q:"Người lạ: “Chào em, em học trường nào, lớp mấy vậy? Anh tặng em vật phẩm hiếm nè!”",
     opts:[["Em học ở Đà Nẵng, lớp 4 ạ",false,"Chỉ tên thành phố và lớp cũng là thông tin cá nhân. Người lạ không cần biết gì về em cả."],
           ["Không trả lời thông tin cá nhân, rời trò chuyện và báo người lớn",true,"Đúng. Quà tặng trong game là mồi nhử quen thuộc để làm quen và moi thông tin."],
           ["Cho biết tên trường nhưng giấu lớp",false,"Tên trường giúp người lạ tìm được nơi em học mỗi ngày. Không chia sẻ bất kì phần nào."]]},
    {q:"Người lạ: “Gửi anh ảnh của em đi, anh gửi lại ảnh anh, mình làm bạn thân nhé.”",
     opts:[["Gửi ảnh mặc đồng phục cho đẹp",false,"Ảnh, nhất là ảnh đồng phục, lộ trường lớp và khuôn mặt của em, có thể bị dùng vào việc xấu."],
           ["Không gửi ảnh, chặn tài khoản và kể cho bố mẹ nghe",true,"Đúng. Không gửi ảnh cho người lạ dưới bất kì lí do nào, và người lớn cần biết chuyện này."],
           ["Gửi ảnh chụp phong cảnh sông Hàn thay thế",false,"Vẫn là tiếp tục trò chuyện với người lạ. Cách an toàn là dừng lại, chặn và báo người lớn."]]},
    {q:"Người lạ: “Chiều nay ra công viên gần trường gặp anh, anh đưa quà thật, đừng nói với ai nhé.”",
     opts:[["Đi gặp nhưng rủ thêm bạn cho vui",false,"Tuyệt đối không hẹn gặp người quen qua mạng, dù có bạn đi cùng. Đây là tình huống nguy hiểm."],
           ["Không đi, báo ngay cho bố mẹ và thầy cô",true,"Đúng và rất quan trọng. Lời dặn “đừng nói với ai” là dấu hiệu nguy hiểm rõ nhất: càng phải nói với người lớn ngay."],
           ["Nhắn lại từ chối rồi thôi, không kể ai",false,"Từ chối là tốt, nhưng người lớn vẫn cần biết để bảo vệ em và các bạn khác. Hãy kể ngay."]]}
  ];
  var idx=0,right=0;
  var qbox=h("div","notice",""); var row=h("div","btnrow"); var fb=notice("","");
  var st=stats([["Lượt 1 / 3","Tiến trình"],["0","Đáp an toàn"]]);
  function show(){
    if(idx>=rounds.length){
      qbox.innerHTML="<b>Hết 3 lượt trò chuyện.</b>";
      row.innerHTML="";
      fb.innerHTML="<b>Kết luận:</b> em chọn đáp an toàn "+right+"/3 lượt. Nhớ: không đưa thông tin cá nhân, không gửi ảnh, không hẹn gặp người lạ trên mạng, và luôn báo người lớn.";
      if(ctx&&ctx.onDone)ctx.onDone(); return;
    }
    qbox.innerHTML="<b>Lượt "+(idx+1)+":</b> "+rounds[idx].q;
    row.innerHTML="";
    rounds[idx].opts.forEach(function(o){
      var b=h("button","btn",o[0]);
      b.addEventListener("click",function(){
        if(o[1])right++;
        fb.innerHTML=(o[1]?"<b>An toàn.</b> ":"<b>Chưa an toàn.</b> ")+o[2];
        idx++; st.set(0,"Lượt "+Math.min(idx+1,3)+" / 3"); st.set(1,right);
        show();
      });
      row.appendChild(b);
    });
  }
  stage.appendChild(qbox); stage.appendChild(row);
  el.appendChild(stage); el.appendChild(st.el); el.appendChild(fb);
  show();
};

/* 7.7 Chia sẻ có trách nhiệm — mô phỏng lan truyền */
M.chiase=function(el,ctx){
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"Một tin chưa kiểm chứng xuất hiện. Mỗi người chia sẻ, tin lại tới thêm nhiều người. <b>Kéo thanh</b> xem tin lan xa thế nào, rồi bật các chốt chặn tỉnh táo."));
  var s=slider("Số vòng chia sẻ",0,6,0,1,"vòng");
  var st=stats([["1","Người đã thấy tin"],["Chưa chặn","Chốt kiểm chứng"]]);
  var spread=bar("Mức lan truyền");
  var fb=notice("","Mỗi vòng, giả sử mỗi người chia sẻ cho 3 người bạn. Kéo thử xem con số lớn nhanh ra sao.");
  var checked=false;
  function render(){
    var n=Math.pow(3,+s.input.value);
    if(checked)n=Math.min(n,3);
    st.set(0,n.toLocaleString("vi-VN"));
    spread.set(Math.min(100,+s.input.value*17),n.toLocaleString("vi-VN")+" người");
    if(checked){ st.set(1,"Đã dừng ở em");
      fb.innerHTML="<b>Chốt chặn hoạt động:</b> em kiểm chứng, thấy tin chưa chắc đúng nên không chia sẻ. Chuỗi lan truyền dừng lại, chỉ vài người từng thấy tin. <b>Kết luận:</b> mỗi lần chia sẻ là một lần lan truyền; người chia sẻ cũng chịu trách nhiệm.";
      if(ctx&&ctx.onDone)ctx.onDone();
    } else if(+s.input.value>=4){
      fb.innerHTML="Chỉ vài vòng chia sẻ, tin đã tới <b>"+n.toLocaleString("vi-VN")+" người</b>. Nếu tin sai, gỡ lại gần như không thể. Hãy bật chốt kiểm chứng ở dưới.";
    }
  }
  s.input.addEventListener("input",render);
  var row=h("div","btnrow");
  var b=h("button","btn primary","Em kiểm chứng trước khi chia sẻ");
  b.addEventListener("click",function(){ checked=true; render(); });
  row.appendChild(b);
  var b2=h("button","btn","Chia sẻ ngay không kiểm tra");
  b2.addEventListener("click",function(){ checked=false; st.set(1,"Không chặn"); render();
    fb.innerHTML="<b>Nguy hiểm:</b> chia sẻ không kiểm tra là giúp tin chưa rõ đúng sai lan xa. Dù em không phải người đăng đầu tiên, em vẫn là một mắt xích lan truyền."; });
  row.appendChild(b2);
  el.appendChild(stage); el.appendChild(s.wrap); el.appendChild(st.el);
  el.appendChild(spread.el); el.appendChild(row); el.appendChild(fb);
  render();
};

/* 7.8 Bắt nạt trên mạng — chọn đủ hành động đúng */
M.batnat=function(el,ctx){
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"Bạn cùng lớp bị lập nhóm chat chế giễu, đăng ảnh dìm hàng. <b>Chọn tất cả hành động đúng</b> để giúp bạn, tránh hành động làm chuyện tệ hơn."));
  var acts=[
    ["Không tham gia trêu chọc, không thả biểu tượng cười vào bài chế giễu",true],
    ["Chụp màn hình lưu bằng chứng",true],
    ["Chửi lại nhóm bắt nạt cho hả giận",false],
    ["Báo thầy cô và bố mẹ để người lớn can thiệp",true],
    ["Chia sẻ lại ảnh dìm hàng cho bạn khác xem",false],
    ["Nhắn tin động viên bạn bị bắt nạt, rủ bạn chơi cùng",true],
    ["Im lặng coi như không thấy gì",false]
  ];
  var picked={}; var row=h("div","btnrow"); var fb=notice("","Bấm để chọn hoặc bỏ chọn từng hành động, rồi bấm Kiểm tra.");
  acts.forEach(function(a,i){
    var b=h("button","btn",a[0]); b.style.textAlign="left";
    b.addEventListener("click",function(){ picked[i]=!picked[i];
      b.style.borderColor=picked[i]?"var(--accent)":"";
      b.textContent=(picked[i]?"Đã chọn: ":"")+a[0]; });
    row.appendChild(b);
  });
  var check=h("button","btn primary","Kiểm tra lựa chọn");
  check.addEventListener("click",function(){
    var wrong=[],missing=[];
    acts.forEach(function(a,i){ if(picked[i]&&!a[1])wrong.push(a[0]); if(!picked[i]&&a[1])missing.push(a[0]); });
    if(!wrong.length&&!missing.length){
      fb.innerHTML="<b>Đúng trọn vẹn.</b> Không hùa theo, lưu bằng chứng, báo người lớn và đứng về phía bạn bị bắt nạt. <b>Kết luận:</b> người chứng kiến lên tiếng đúng cách sẽ làm bắt nạt mất sức mạnh.";
      if(ctx&&ctx.onDone)ctx.onDone();
    } else {
      fb.innerHTML=(wrong.length?"<b>Hành động chưa đúng:</b> "+wrong.join("; ")+".<br>":"")
        +(missing.length?"<b>Còn thiếu:</b> "+missing.join("; ")+".":"");
    }
  });
  var crow=h("div","btnrow"); crow.appendChild(check);
  el.appendChild(stage); el.appendChild(row); el.appendChild(crow); el.appendChild(fb);
};

/* 7.9 Thời gian màn hình — chia một buổi chiều cân bằng */
M.manhinh=function(el,ctx){
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"Buổi chiều của em có <b>240 phút</b> sau giờ học. Kéo các thanh để chia thời gian: màn hình giải trí, vận động ngoài trời, học bài và đọc sách, việc nhà cùng gia đình."));
  var a=slider("Màn hình giải trí",0,240,120,10,"phút");
  var b=slider("Vận động ngoài trời",0,240,30,10,"phút");
  var c=slider("Học bài, đọc sách",0,240,60,10,"phút");
  var d=slider("Việc nhà, gia đình",0,240,30,10,"phút");
  var st=stats([["240 / 240 phút","Tổng đã chia"],["Chưa cân bằng","Đánh giá"]]);
  var fb=notice("","");
  function render(){
    var va=+a.input.value,vb=+b.input.value,vc=+c.input.value,vd=+d.input.value;
    var total=va+vb+vc+vd;
    st.set(0,total+" / 240 phút");
    var msgs=[];
    if(total!==240)msgs.push("Tổng chưa đủ 240 phút, hãy chỉnh lại cho khớp buổi chiều.");
    if(va>90)msgs.push("Màn hình giải trí còn nhiều, mắt và cơ thể sẽ mỏi.");
    if(vb<45)msgs.push("Vận động ngoài trời hơi ít, cơ thể cần chạy nhảy mỗi ngày.");
    if(vc<45)msgs.push("Học bài và đọc sách hơi ít so với buổi chiều.");
    if(vd<20)msgs.push("Dành thêm chút thời gian cho việc nhà và gia đình nhé.");
    var ok=total===240&&va<=90&&vb>=45&&vc>=45&&vd>=20;
    st.set(1,ok?"Cân bằng":"Chưa cân bằng");
    fb.innerHTML=ok?"<b>Buổi chiều cân bằng!</b> Màn hình vừa phải, có vận động, học tập và gia đình. Nhớ chia màn hình thành phiên ngắn, xen kẽ cho mắt nhìn xa nghỉ ngơi và dừng trước giờ ngủ."
      :msgs.join("<br>");
    if(ok&&ctx&&ctx.onDone)ctx.onDone();
  }
  [a,b,c,d].forEach(function(s){ s.input.addEventListener("input",render); el.appendChild(s.wrap); });
  el.insertBefore(stage,el.firstChild);
  el.appendChild(st.el); el.appendChild(fb);
  render();
};

/* 7.10 Ba bước tỉnh táo — xếp đúng thứ tự, áp dụng tình huống */
M.babuoc=function(el,ctx){
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"<b>Thử thách cuối miền:</b> bấm ba bước tỉnh táo theo đúng thứ tự. Các nút đang bị xáo trộn đấy."));
  var steps=[
    {t:"Kiểm tra nguồn và manh mối",order:2,d:"Soi nguồn đăng, ảnh, link và đối chiếu nơi đáng tin."},
    {t:"Hỏi người lớn hoặc đối chiếu",order:3,d:"Hỏi thầy cô, bố mẹ trước khi quyết định tin, bấm hay chia sẻ."},
    {t:"Dừng lại, chưa tin chưa chia sẻ",order:1,d:"Không vội bấm, không vội chia sẻ khi cảm xúc đang bị kích thích."}
  ];
  var next=1; var row=h("div","btnrow"); var fb=notice("","Bước đầu tiên là gì nhỉ?");
  var st=stats([["0 / 3","Bước đã xếp đúng"]]);
  var apply=h("div","stage"); apply.style.display="none";
  steps.forEach(function(s){
    var b=h("button","btn",s.t);
    b.addEventListener("click",function(){
      if(s.order===next){ next++; b.style.borderColor="var(--accent)";
        b.textContent="Bước "+s.order+": "+s.t;
        st.set(0,(next-1)+" / 3");
        fb.innerHTML="<b>Bước "+s.order+" đúng.</b> "+s.d;
        if(next>3){ apply.style.display="";
          fb.innerHTML+="<br><b>Đủ ba bước!</b> Áp dụng ngay vào tình huống ở dưới."; }
      } else if(s.order<next){ fb.innerHTML="Bước này đã xếp xong rồi.";
      } else { fb.innerHTML="<b>Chưa đúng thứ tự.</b> Tỉnh táo bắt đầu bằng việc dừng lại, không phải kiểm tra hay hỏi khi đã lỡ bấm chia sẻ."; }
    });
    row.appendChild(b);
  });
  apply.appendChild(h("p",null,"<b>Tình huống:</b> video lạ khẳng định trường em sắp đóng cửa, kèm link “xem chi tiết”. Em làm gì?"));
  var arow=h("div","btnrow"); var afb=notice("","");
  [["Dừng lại, kiểm tra trang chính thức của trường, hỏi cô giáo",true,"Áp dụng trọn ba bước. Tin về trường phải đối chiếu thông báo chính thức và thầy cô."],
   ["Bấm link xem chi tiết trước rồi tính sau",false,"Bấm link lạ là bước đi ngược: dừng lại phải đến trước mọi cú bấm."],
   ["Chia sẻ vào nhóm lớp để mọi người cùng kiểm tra",false,"Chia sẻ trước khi kiểm chứng là lan truyền tin chưa rõ đúng sai cho cả lớp."]
  ].forEach(function(o){
    var b=h("button","btn",o[0]);
    b.addEventListener("click",function(){ afb.innerHTML=(o[1]?"<b>Đúng.</b> ":"<b>Chưa đúng.</b> ")+o[2];
      if(o[1]){ afb.innerHTML+="<br><b>Kết luận miền:</b> dừng lại – kiểm tra – hỏi người lớn. Ba bước nhỏ này bảo vệ em trước tin giả, ảnh giả, link lừa đảo và người lạ trên mạng.";
        if(ctx&&ctx.onDone)ctx.onDone(); } });
    arow.appendChild(b);
  });
  apply.appendChild(arow); apply.appendChild(afb);
  el.appendChild(stage); el.appendChild(row); el.appendChild(st.el);
  el.appendChild(fb); el.appendChild(apply);
};

/* 8.1 Robot là gì? — phân loại máy */
M.robotlagi=function(el,ctx){
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"<b>Máy nào là robot?</b> Tiêu chuẩn: cảm nhận được xung quanh, tự quyết định theo chương trình, rồi hành động. Xét từng máy nhé."));
  var items=[
    {t:"Robot hút bụi tự chạy, chạm tường thì rẽ",robot:true,why:"Cảm biến va chạm, bộ não quyết định hướng rẽ, bánh xe hành động: đủ ba khâu của robot."},
    {t:"Xe đồ chơi chạy theo tay cầm điều khiển của em",robot:false,why:"Xe chỉ làm theo tay người lái từng giây, không tự cảm nhận và quyết định: đó là máy điều khiển từ xa, chưa phải robot."},
    {t:"Máy giặt bấm nút là quay đúng chương trình hẹn sẵn",robot:false,why:"Máy giặt thường chỉ chạy chương trình cố định, không cảm nhận môi trường để tự thay đổi quyết định như robot."},
    {t:"Cánh tay máy trong nhà máy gắp hộp, cảm biến kiểm tra vị trí",robot:true,why:"Cảm biến kiểm tra, chương trình quyết định góc khớp, động cơ gắp hộp: là robot công nghiệp, dù không có đầu và chân."}
  ];
  var done=0,right=0;
  var st=stats([["0 / 4","Máy đã xét"],["0","Xét đúng"]]);
  var fb=notice("","Đừng nhìn hình dáng, hãy nhìn cách máy hoạt động.");
  items.forEach(function(it){
    var box=h("div","notice","<b>"+it.t+"</b>");
    var row=h("div","btnrow");
    ["Là robot","Chưa phải robot"].forEach(function(lab,i){
      var b=h("button","btn",lab);
      b.addEventListener("click",function(){
        if(box.dataset.done)return; box.dataset.done="1"; done++;
        var good=(i===0)===it.robot; if(good)right++;
        fb.innerHTML=(good?"<b>Đúng.</b> ":"<b>Chưa đúng.</b> ")+it.why;
        box.style.borderColor=good?"var(--accent)":"#dc2626";
        st.set(0,done+" / 4"); st.set(1,right);
        if(done===4){ fb.innerHTML+="<br><b>Kết luận:</b> robot = cảm nhận + quyết định + hành động, không cần giống người. Em xét đúng "+right+"/4 máy.";
          if(ctx&&ctx.onDone)ctx.onDone(); }
      });
      row.appendChild(b);
    });
    stage.appendChild(box); stage.appendChild(row);
  });
  el.appendChild(stage); el.appendChild(st.el); el.appendChild(fb);
};

/* 8.2 Cảm biến – bộ não – động cơ — tắt từng khâu xem robot ra sao */
M.cambienbonao=function(el,ctx){
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"Robot giao hàng trong sân trường sắp gặp một chiếc ghế chắn đường. <b>Bật hoặc tắt từng khâu</b> rồi cho robot chạy thử."));
  var on={cam:true,nao:true,dong:true};
  var names={cam:"Cảm biến (giác quan)",nao:"Bộ não AI (quyết định)",dong:"Động cơ (cơ bắp)"};
  var row=h("div","btnrow");
  Object.keys(on).forEach(function(k){
    var b=h("button","btn","Đang bật: "+names[k]);
    b.style.borderColor="var(--accent)";
    b.addEventListener("click",function(){ on[k]=!on[k];
      b.textContent=(on[k]?"Đang bật: ":"Đã tắt: ")+names[k];
      b.style.borderColor=on[k]?"var(--accent)":"#dc2626"; });
    row.appendChild(b);
  });
  var scene=h("div",null,"");
  function draw(x,label){
    scene.innerHTML="<svg viewBox='0 0 640 170' style='width:100%;height:auto' role='img' aria-label='Robot giao hàng và chiếc ghế chắn đường'>"
      +"<rect x='8' y='8' width='624' height='154' rx='14' fill='none' stroke='var(--border)' stroke-width='2'/>"
      +"<line x1='30' y1='132' x2='610' y2='132' stroke='var(--muted)' stroke-width='3'/>"
      +"<rect x='470' y='82' width='70' height='14' fill='var(--muted)'/>"
      +"<line x1='482' y1='96' x2='482' y2='132' stroke='var(--muted)' stroke-width='6'/>"
      +"<line x1='528' y1='96' x2='528' y2='132' stroke='var(--muted)' stroke-width='6'/>"
      +"<rect x='"+x+"' y='78' width='64' height='44' rx='10' fill='var(--accent)'/>"
      +"<circle cx='"+(x+20)+"' cy='128' r='11' fill='var(--accent2)'/>"
      +"<circle cx='"+(x+46)+"' cy='128' r='11' fill='var(--accent2)'/>"
      +"<circle cx='"+(x+46)+"' cy='94' r='7' fill='#fff'/>"
      +"<text x='320' y='38' text-anchor='middle' fill='var(--muted)' font-size='17'>"+label+"</text></svg>";
  }
  draw(70,"Robot bắt đầu chạy, phía trước có ghế chắn đường");
  var fb=notice("","Thử tắt từng khâu để thấy robot thiếu khâu nào cũng không hoàn thành nhiệm vụ.");
  var tried={};
  var run=h("button","btn primary","Cho robot chạy thử");
  run.addEventListener("click",function(){
    if(!on.dong){ draw(70,"Động cơ tắt: robot đứng yên");
      fb.innerHTML="<b>Thiếu động cơ:</b> cảm biến thấy ghế, bộ não nghĩ xong, nhưng không có cơ bắp thì robot không nhúc nhích được."; tried.dong=1;
    } else if(!on.cam){ draw(392,"Không cảm biến: robot đâm vào ghế");
      fb.innerHTML="<b>Thiếu cảm biến:</b> robot mù tịt về xung quanh, chạy thẳng và đâm vào ghế. Bộ não giỏi đến đâu cũng cần dữ liệu từ giác quan."; tried.cam=1;
    } else if(!on.nao){ draw(392,"Không bộ não: thấy ghế mà không biết rẽ");
      fb.innerHTML="<b>Thiếu bộ não AI:</b> cảm biến báo có ghế, nhưng không ai quyết định rẽ trái hay dừng, robot vẫn lao tới."; tried.nao=1;
    } else { draw(392,"Robot rẽ tránh ghế an toàn");
      fb.innerHTML="<b>Đủ ba khâu:</b> cảm biến phát hiện ghế, bộ não AI quyết định rẽ tránh, động cơ lái bánh xe. Vòng lặp cảm nhận – quyết định – hành động hoàn chỉnh."; tried.full=1;
    }
    if(tried.cam&&tried.nao&&tried.dong&&tried.full){
      fb.innerHTML+="<br><b>Kết luận:</b> robot = cảm biến + bộ não AI + động cơ. Thiếu một khâu, nhiệm vụ đổ vỡ.";
      if(ctx&&ctx.onDone)ctx.onDone(); }
  });
  var rrow=h("div","btnrow"); rrow.appendChild(run);
  el.appendChild(stage); el.appendChild(row); el.appendChild(scene);
  el.appendChild(rrow); el.appendChild(fb);
};

/* 8.3 Robot hút bụi tìm đường — mô phỏng lưới phòng */
M.hutbui=function(el,ctx){
  var W=8,H=6;
  var walls={"3,1":1,"3,2":1,"5,4":1,"1,4":1};
  var x=0,y=0,dir=0,cleaned={},steps=0;
  var dirs=[[1,0],[0,1],[-1,0],[0,-1]];
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"Phòng có bàn ghế chắn đường (ô xám). Robot đi thẳng, <b>chạm vật cản thì rẽ phải</b>. Bấm từng bước hoặc chạy tự động, xem nó dọn được bao nhiêu ô."));
  var grid=h("div",null,""); grid.style.display="grid";
  grid.style.gridTemplateColumns="repeat("+W+",1fr)"; grid.style.gap="4px"; grid.style.maxWidth="520px";
  var cells=[];
  for(var i=0;i<W*H;i++){ var c=h("div",null,"");
    c.style.aspectRatio="1"; c.style.border="1px solid var(--border)"; c.style.borderRadius="8px";
    c.style.display="flex"; c.style.alignItems="center"; c.style.justifyContent="center";
    c.style.fontWeight="700"; grid.appendChild(c); cells.push(c); }
  var st=stats([["0","Bước đã đi"],["0 / 44","Ô đã dọn sạch"]]);
  var fb=notice("","Thuật toán của robot chỉ có hai luật: đi thẳng nếu trống, chạm vật cản thì rẽ phải.");
  var timer=null;
  function key(cx,cy){return cx+","+cy;}
  function render(){
    cleaned[key(x,y)]=1;
    cells.forEach(function(c,i){
      var cx=i%W,cy=Math.floor(i/W);
      c.textContent=""; c.style.background="";
      if(walls[key(cx,cy)]){ c.style.background="var(--muted)"; c.textContent="bàn"; c.style.color="#fff"; c.style.fontSize="0.7em"; }
      else if(cleaned[key(cx,cy)])c.style.background="var(--accent2)",c.style.opacity="0.55";
      else c.style.opacity="1";
      if(cx===x&&cy===y){ c.style.background="var(--accent)"; c.style.opacity="1";
        c.textContent=["→","↓","←","↑"][dir]; c.style.color="#fff"; }
    });
    var n=Object.keys(cleaned).length;
    st.set(0,steps); st.set(1,n+" / 44");
    if(n>=30){ fb.innerHTML="<b>Phòng gần sạch!</b> Chỉ với cảm biến va chạm và luật rẽ phải, robot phủ được phần lớn mặt sàn mà không cần ai lái. <b>Kết luận:</b> thuật toán đơn giản, lặp lại bền bỉ, làm nên robot hữu ích.";
      stop(); if(ctx&&ctx.onDone)ctx.onDone(); }
  }
  function step(){
    var nx=x+dirs[dir][0],ny=y+dirs[dir][1];
    if(nx<0||ny<0||nx>=W||ny>=H||walls[key(nx,ny)]){ dir=(dir+1)%4; steps++;
      fb.innerHTML="Chạm vật cản, cảm biến báo về, robot <b>rẽ phải</b> và thử hướng mới.";
    } else { x=nx;y=ny;steps++; }
    render();
  }
  function stop(){ if(timer){clearInterval(timer);timer=null;} }
  var row=h("div","btnrow");
  var b1=h("button","btn","Đi 1 bước"); b1.addEventListener("click",function(){stop();step();});
  var b2=h("button","btn primary","Chạy tự động");
  b2.addEventListener("click",function(){ if(timer){stop();b2.textContent="Chạy tự động";}
    else{ timer=setInterval(step,220); b2.textContent="Dừng lại"; } });
  var b3=h("button","btn","Làm lại từ đầu");
  b3.addEventListener("click",function(){ stop(); b2.textContent="Chạy tự động";
    x=0;y=0;dir=0;cleaned={};steps=0; render();
    fb.innerHTML="Robot về ô xuất phát. Thử chạy tự động và đếm số ô nó dọn được."; });
  row.appendChild(b1); row.appendChild(b2); row.appendChild(b3);
  stage.appendChild(grid);
  el.appendChild(stage); el.appendChild(row); el.appendChild(st.el); el.appendChild(fb);
  render();
};

/* 8.4 Xe tự lái nhìn đường — tốc độ và khoảng cách phanh */
M.xetulari=function(el,ctx){
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"Xe tự lái tiến tới vạch qua đường, có bạn nhỏ đang sang đường. Camera và cảm biến đo khoảng cách liên tục. <b>Kéo tốc độ và khoảng cách</b> xem xe có phanh kịp không."));
  var spd=slider("Tốc độ xe",10,60,30,5,"km/h");
  var dist=slider("Khoảng cách tới bạn nhỏ",5,60,35,5,"mét");
  var rain=false;
  var st=stats([["—","Quãng đường phanh cần"],["—","Kết quả"]]);
  var fb=notice("","");
  var row=h("div","btnrow");
  var rb=h("button","btn","Bật trời mưa (đường trơn, cảm biến khó nhìn)");
  rb.addEventListener("click",function(){ rain=!rain;
    rb.textContent=rain?"Đang mưa: bấm để tạnh mưa":"Bật trời mưa (đường trơn, cảm biến khó nhìn)";
    rb.style.borderColor=rain?"#dc2626":""; render(); });
  row.appendChild(rb);
  function render(){
    var v=+spd.input.value,d=+dist.input.value;
    var need=Math.round(v*v/100*(rain?1.8:1)+v/5);
    st.set(0,need+" mét");
    var ok=d>=need;
    st.set(1,ok?"Phanh kịp, dừng an toàn":"Không kịp, nguy hiểm");
    fb.innerHTML=ok?"Cảm biến phát hiện bạn nhỏ từ xa, AI quyết định phanh, xe dừng trước vạch với khoảng đệm <b>"+(d-need)+" mét</b>."
      :"<b>Nguy hiểm:</b> tốc độ quá cao so với khoảng cách, xe cần <b>"+need+" mét</b> để dừng nhưng chỉ còn <b>"+d+" mét</b>. Giảm tốc độ hoặc phát hiện sớm hơn mới an toàn.";
    if(rain)fb.innerHTML+="<br>Trời mưa làm đường trơn và camera khó nhìn, quãng phanh dài hơn hẳn. Xe tự lái vẫn có thể nhầm, người đi đường vẫn phải quan sát cẩn thận.";
    if(ok&&rain){ fb.innerHTML+="<br><b>Kết luận:</b> xe tự lái an toàn nhờ cảm biến phát hiện sớm, AI quyết định nhanh và tốc độ hợp lí, không phải nhờ phép màu.";
      if(ctx&&ctx.onDone)ctx.onDone(); }
  }
  spd.input.addEventListener("input",render);
  dist.input.addEventListener("input",render);
  el.appendChild(stage); el.appendChild(spd.wrap); el.appendChild(dist.wrap);
  el.appendChild(row); el.appendChild(st.el); el.appendChild(fb);
  render();
};

/* 8.5 Cánh tay robot — hai khớp quay gắp hộp */
M.canhtay=function(el,ctx){
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"Cánh tay robot có <b>hai khớp quay</b>. Kéo góc từng khớp để đưa kẹp gắp tới đúng chiếc hộp trên băng chuyền, rồi bấm Gắp hộp."));
  var a1=slider("Góc khớp vai",-80,80,-20,5,"độ");
  var a2=slider("Góc khớp khuỷu",-120,120,60,5,"độ");
  var scene=h("div",null,"");
  var st=stats([["—","Khoảng cách kẹp tới hộp"],["Chưa gắp","Trạng thái"]]);
  var fb=notice("","Gợi ý: hộp nằm phía trên bên phải của đế robot.");
  var target={x:470,y:150};
  function pos(){
    var r1=(+a1.input.value-90)*Math.PI/180;
    var ex=200+150*Math.cos(r1),ey=300+150*Math.sin(r1);
    var r2=r1+(+a2.input.value)*Math.PI/180;
    var gx=ex+130*Math.cos(r2),gy=ey+130*Math.sin(r2);
    return {ex:ex,ey:ey,gx:gx,gy:gy};
  }
  function render(){
    var p=pos();
    var d=Math.round(Math.hypot(p.gx-target.x,p.gy-target.y));
    st.set(0,d+" đơn vị");
    scene.innerHTML="<svg viewBox='0 0 640 360' style='width:100%;height:auto' role='img' aria-label='Cánh tay robot hai khớp và chiếc hộp'>"
      +"<rect x='8' y='8' width='624' height='344' rx='14' fill='none' stroke='var(--border)' stroke-width='2'/>"
      +"<line x1='30' y1='322' x2='610' y2='322' stroke='var(--muted)' stroke-width='4'/>"
      +"<rect x='420' y='196' width='150' height='16' fill='var(--muted)'/>"
      +"<rect x='"+(target.x-28)+"' y='"+(target.y-28)+"' width='56' height='56' rx='8' fill='#f59e0b'/>"
      +"<text x='"+target.x+"' y='"+(target.y+6)+"' text-anchor='middle' font-size='16' font-weight='700' fill='#fff'>HỘP</text>"
      +"<circle cx='200' cy='300' r='26' fill='var(--accent)'/>"
      +"<line x1='200' y1='300' x2='"+p.ex+"' y2='"+p.ey+"' stroke='var(--accent)' stroke-width='20' stroke-linecap='round'/>"
      +"<circle cx='"+p.ex+"' cy='"+p.ey+"' r='17' fill='var(--accent2)'/>"
      +"<line x1='"+p.ex+"' y1='"+p.ey+"' x2='"+p.gx+"' y2='"+p.gy+"' stroke='var(--accent2)' stroke-width='15' stroke-linecap='round'/>"
      +"<circle cx='"+p.gx+"' cy='"+p.gy+"' r='13' fill='none' stroke='#dc2626' stroke-width='5'/>"
      +"<text x='200' y='348' text-anchor='middle' fill='var(--muted)' font-size='15'>Đế robot</text></svg>";
    return d;
  }
  a1.input.addEventListener("input",render);
  a2.input.addEventListener("input",render);
  var row=h("div","btnrow");
  var grab=h("button","btn primary","Gắp hộp");
  grab.addEventListener("click",function(){
    var d=render();
    if(d<=45){ st.set(1,"Gắp trúng hộp");
      fb.innerHTML="<b>Gắp trúng!</b> Hai góc khớp phối hợp đưa kẹp tới đúng vị trí. Trong nhà máy, chương trình lưu sẵn các góc này nên cánh tay gắp đúng cả trăm lần như một. <b>Kết luận:</b> chính xác và bền bỉ là sức mạnh của cánh tay robot.";
      if(ctx&&ctx.onDone)ctx.onDone();
    } else { st.set(1,"Gắp trượt");
      fb.innerHTML="<b>Gắp trượt:</b> kẹp còn cách hộp "+d+" đơn vị. Chỉnh lại hai góc khớp, đưa vòng kẹp đỏ chồng lên hộp rồi gắp lại."; }
  });
  row.appendChild(grab);
  el.appendChild(stage); el.appendChild(scene);
  el.appendChild(a1.wrap); el.appendChild(a2.wrap);
  el.appendChild(row); el.appendChild(st.el); el.appendChild(fb);
  render();
};

/* 8.6 Robot giúp bác sĩ — lọc rung tay */
M.robotbacsi=function(el,ctx){
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"Bác sĩ điều khiển cánh tay robot qua bàn điều khiển. Tay người ai cũng rung nhẹ. <b>Kéo mức rung tay</b> và bật bộ lọc rung của robot xem đầu dụng cụ ổn định ra sao."));
  var tremor=slider("Mức rung tay bác sĩ",0,10,6,1,"mức");
  var filter=false;
  var st=stats([["—","Độ lệch đầu dụng cụ"],["Chưa lọc rung","Chế độ"]]);
  var meter=bar("Độ ổn định của đầu dụng cụ");
  var fb=notice("","");
  var row=h("div","btnrow");
  var b=h("button","btn","Bật bộ lọc rung của robot");
  b.addEventListener("click",function(){ filter=!filter;
    b.textContent=filter?"Đang lọc rung: bấm để tắt":"Bật bộ lọc rung của robot";
    b.style.borderColor=filter?"var(--accent)":""; render(); });
  row.appendChild(b);
  function render(){
    var t=+tremor.input.value;
    var dev=filter?Math.round(t*0.15*10)/10:t;
    st.set(0,dev+" mm (mô phỏng)");
    st.set(1,filter?"Robot lọc rung":"Tay trần");
    meter.set(Math.max(0,100-dev*11),dev<=1?"Rất ổn định":dev<=4?"Khá ổn định":"Rung nhiều");
    fb.innerHTML=filter?"Bộ lọc rung giữ lại chuyển động chủ ý của bác sĩ, loại bỏ rung nhẹ ngoài ý muốn. Đầu dụng cụ chỉ lệch <b>"+dev+" mm</b> trong mô phỏng."
      :"Không có robot hỗ trợ, đầu dụng cụ lệch theo đúng mức rung tay: <b>"+dev+" mm</b>. Với thao tác cần chính xác cao, độ lệch này rất đáng kể.";
    if(filter&&t>=6){ fb.innerHTML+="<br><b>Kết luận:</b> robot là cánh tay nối dài vững vàng của bác sĩ. Bác sĩ vẫn quan sát, quyết định và chịu trách nhiệm, robot không tự chữa bệnh.";
      if(ctx&&ctx.onDone)ctx.onDone(); }
  }
  tremor.input.addEventListener("input",render);
  el.appendChild(stage); el.appendChild(tremor.wrap); el.appendChild(row);
  el.appendChild(st.el); el.appendChild(meter.el); el.appendChild(fb);
  render();
};

/* 8.7 Robot trong nông nghiệp — cảm biến độ ẩm, tưới đúng luống */
M.robotnongnghiep=function(el,ctx){
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"Vườn rau có <b>6 luống</b>, độ ẩm đất mỗi luống khác nhau. Robot đo độ ẩm rồi chỉ tưới luống khô. <b>Kéo ngưỡng tưới</b> và cho robot chạy một vòng."));
  var beds=[18,55,30,72,24,48];
  var th=slider("Ngưỡng tưới: đất khô hơn mức này thì tưới",10,80,40,5,"% ẩm");
  var grid=h("div",null,""); grid.style.display="grid";
  grid.style.gridTemplateColumns="repeat(3,1fr)"; grid.style.gap="8px";
  var cells=beds.map(function(m,i){
    var c=h("div","notice","<b>Luống "+(i+1)+"</b><br>Độ ẩm: "+m+"%");
    grid.appendChild(c); return c;
  });
  var st=stats([["0","Luống được tưới"],["0 lít","Nước dùng (mô phỏng)"]]);
  var fb=notice("","Mỗi luống tưới tốn 10 lít nước trong mô phỏng. Tưới thừa vừa lãng phí vừa làm úng rễ.");
  var row=h("div","btnrow");
  var run=h("button","btn primary","Cho robot đo và tưới một vòng");
  run.addEventListener("click",function(){
    var limit=+th.input.value,watered=0;
    beds.forEach(function(m,i){
      if(m<limit){ watered++; cells[i].style.borderColor="var(--accent2)";
        cells[i].innerHTML="<b>Luống "+(i+1)+"</b><br>Độ ẩm: "+m+"% — khô, đã tưới";
      } else { cells[i].style.borderColor="var(--accent)";
        cells[i].innerHTML="<b>Luống "+(i+1)+"</b><br>Độ ẩm: "+m+"% — đủ ẩm, bỏ qua"; }
    });
    st.set(0,watered+" / 6"); st.set(1,(watered*10)+" lít");
    var need=beds.filter(function(m){return m<40;}).length;
    if(limit>=35&&limit<=45){
      fb.innerHTML="<b>Tưới đúng chỗ!</b> Robot chỉ tưới "+watered+" luống khô, bỏ qua luống đủ ẩm, tiết kiệm nước so với tưới đều cả vườn. <b>Kết luận:</b> cảm biến độ ẩm + bộ não quyết định + vòi tưới hành động giúp nhà nông chăm cây chính xác.";
      if(ctx&&ctx.onDone)ctx.onDone();
    } else if(limit>45){
      fb.innerHTML="<b>Ngưỡng quá cao:</b> robot tưới cả luống còn đủ ẩm, tốn "+(watered*10)+" lít và dễ úng rễ. Hạ ngưỡng xuống quanh 40% xem sao.";
    } else {
      fb.innerHTML="<b>Ngưỡng quá thấp:</b> nhiều luống khô bị bỏ sót, cây sẽ héo. Nâng ngưỡng lên quanh 40% để tưới đủ luống khát.";
    }
  });
  row.appendChild(run);
  stage.appendChild(grid);
  el.appendChild(stage); el.appendChild(th.wrap); el.appendChild(row);
  el.appendChild(st.el); el.appendChild(fb);
};

/* 8.8 Lập trình robot bằng khối lệnh — xếp lệnh tới ngôi sao */
M.khoilenh=function(el,ctx){
  var W=6,H=5;
  var start={x:0,y:4},goal={x:5,y:0};
  var walls={"2,3":1,"2,2":1,"4,1":1};
  var prog=[];
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"Robot ở góc dưới trái, ngôi sao đích ở góc trên phải, ô xám là vật cản. <b>Bấm các khối lệnh</b> để xếp chương trình, rồi cho robot chạy. Robot chỉ làm đúng lệnh em xếp."));
  var grid=h("div",null,""); grid.style.display="grid";
  grid.style.gridTemplateColumns="repeat("+W+",1fr)"; grid.style.gap="4px"; grid.style.maxWidth="440px";
  var cells=[];
  for(var i=0;i<W*H;i++){ var c=h("div",null,"");
    c.style.aspectRatio="1"; c.style.border="1px solid var(--border)"; c.style.borderRadius="8px";
    c.style.display="flex"; c.style.alignItems="center"; c.style.justifyContent="center";
    c.style.fontWeight="700"; grid.appendChild(c); cells.push(c); }
  var progBox=notice("","Chương trình: <b>(chưa có lệnh nào)</b>");
  var fb=notice("","Gợi ý đường đi: sang phải, lên, lên, sang phải... nhớ tránh ô xám.");
  function draw(rx,ry){
    cells.forEach(function(c,i){
      var cx=i%W,cy=Math.floor(i/W);
      c.textContent=""; c.style.background=""; c.style.color="";
      if(walls[cx+","+cy])c.style.background="var(--muted)";
      if(cx===goal.x&&cy===goal.y){ c.textContent="★"; c.style.color="#f59e0b"; c.style.fontSize="1.3em"; }
      if(cx===rx&&cy===ry){ c.style.background="var(--accent)"; c.textContent="R"; c.style.color="#fff"; }
    });
  }
  function showProg(){
    progBox.innerHTML="Chương trình ("+prog.length+" lệnh): <b>"+
      (prog.length?prog.map(function(p){return p[0];}).join(" → "):"(chưa có lệnh nào)")+"</b>";
  }
  var row=h("div","btnrow");
  [["Lên",0,-1],["Xuống",0,1],["Trái",-1,0],["Phải",1,0]].forEach(function(m){
    var b=h("button","btn","Khối: "+m[0]);
    b.addEventListener("click",function(){ if(prog.length<20){prog.push(m);showProg();} });
    row.appendChild(b);
  });
  var row2=h("div","btnrow");
  var undo=h("button","btn","Xóa lệnh cuối");
  undo.addEventListener("click",function(){ prog.pop(); showProg(); });
  var clear=h("button","btn","Xóa hết");
  clear.addEventListener("click",function(){ prog=[]; showProg(); draw(start.x,start.y); });
  var run=h("button","btn primary","Chạy chương trình");
  run.addEventListener("click",function(){
    var x=start.x,y=start.y,hit=false;
    draw(x,y);
    prog.forEach(function(m,i){
      setTimeout(function(){
        var nx=x+m[1],ny=y+m[2];
        if(nx<0||ny<0||nx>=W||ny>=H||walls[nx+","+ny]){ hit=true;
          fb.innerHTML="<b>Đụng vật cản hoặc tường ở lệnh "+(i+1)+" ("+m[0]+").</b> Robot dừng tại chỗ. Kiểm tra lại thứ tự lệnh quanh vị trí này rồi chạy lại.";
        } else if(!hit){ x=nx;y=ny; }
        draw(x,y);
        if(i===prog.length-1&&!hit){
          if(x===goal.x&&y===goal.y){
            fb.innerHTML="<b>Tới ngôi sao!</b> Chương trình "+prog.length+" lệnh đưa robot đúng đích. <b>Kết luận:</b> lập trình là chia đường đi thành từng bước rõ ràng; robot đi sai thì sửa lệnh, không phải robot bướng.";
            if(ctx&&ctx.onDone)ctx.onDone();
          } else fb.innerHTML="<b>Chưa tới đích.</b> Robot dừng ở ô cột "+(x+1)+", hàng "+(y+1)+". Thêm hoặc sửa lệnh rồi chạy lại nhé.";
        }
      },(i+1)*300);
    });
    if(!prog.length)fb.innerHTML="Chương trình trống: robot đứng yên. Hãy xếp vài khối lệnh trước đã.";
  });
  row2.appendChild(undo); row2.appendChild(clear); row2.appendChild(run);
  stage.appendChild(grid);
  el.appendChild(stage); el.appendChild(row); el.appendChild(progBox);
  el.appendChild(row2); el.appendChild(fb);
  draw(start.x,start.y); showProg();
};

/* 8.9 Robot có cảm xúc không? — diễn biểu cảm theo chương trình */
M.robotcamxuc=function(el,ctx){
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"Robot đồ chơi biết cười, nói “Tớ vui lắm!”, hết pin thì mặt buồn. <b>Bấm các tình huống</b> và xem điều gì thật sự xảy ra bên trong robot."));
  var face=h("div",null,"");
  function draw(mouth,eyes,label){
    face.innerHTML="<svg viewBox='0 0 640 230' style='width:100%;height:auto' role='img' aria-label='Khuôn mặt robot'>"
      +"<rect x='220' y='30' width='200' height='160' rx='36' fill='none' stroke='var(--accent)' stroke-width='6'/>"
      +"<line x1='320' y1='30' x2='320' y2='8' stroke='var(--accent)' stroke-width='5'/>"
      +"<circle cx='320' cy='8' r='7' fill='var(--accent2)'/>"
      +eyes+mouth
      +"<text x='320' y='222' text-anchor='middle' fill='var(--muted)' font-size='17'>"+label+"</text></svg>";
  }
  var eyesOpen="<circle cx='278' cy='95' r='13' fill='var(--accent)'/><circle cx='362' cy='95' r='13' fill='var(--accent)'/>";
  var eyesOff="<line x1='264' y1='95' x2='292' y2='95' stroke='var(--muted)' stroke-width='6'/><line x1='348' cy='95' x2='376' y2='95' stroke='var(--muted)' stroke-width='6'/>";
  draw("<path d='M282 140 Q320 168 358 140' fill='none' stroke='var(--accent)' stroke-width='6'/>",eyesOpen,"Robot đang “cười”");
  var fb=notice("","Khuôn mặt này do ai tạo ra: cảm xúc thật của robot, hay chương trình của con người?");
  var seen={};
  var row=h("div","btnrow");
  [["Em khen robot giỏi",function(){
      draw("<path d='M282 138 Q320 172 358 138' fill='none' stroke='var(--accent)' stroke-width='6'/>",eyesOpen,"Robot nói: “Tớ vui lắm, cảm ơn cậu!”");
      return "Cảm biến micro nghe tiếng khen, chương trình chọn câu cảm ơn và mặt cười đã soạn sẵn. Robot không cảm thấy vui, nó chỉ <b>diễn biểu cảm</b> theo kịch bản.";}],
   ["Pin sắp hết",function(){
      draw("<path d='M282 156 Q320 132 358 156' fill='none' stroke='var(--muted)' stroke-width='6'/>",eyesOpen,"Robot nói: “Tớ buồn, tớ mệt rồi…”");
      return "Cảm biến đo pin báo mức thấp, chương trình phát câu “tớ mệt” và mặt buồn để nhắc em sạc pin. Đó là tín hiệu được thiết kế, không phải nỗi buồn thật.";}],
   ["Tắt nguồn robot",function(){
      draw("<line x1='292' y1='148' x2='348' y2='148' stroke='var(--muted)' stroke-width='6'/>",eyesOff,"Màn hình tắt, robot im lặng");
      return "Tắt nguồn là mọi biểu cảm biến mất ngay. Cảm xúc thật không tắt bằng công tắc; biểu cảm lập trình thì có.";}]
  ].forEach(function(s,i){
    var b=h("button","btn",s[0]);
    b.addEventListener("click",function(){ seen[i]=1;
      fb.innerHTML="<b>"+s[0]+":</b> "+s[1]();
      if(Object.keys(seen).length===3){
        fb.innerHTML+="<br><b>Kết luận:</b> robot không có cảm xúc thật; mặt cười, giọng nói là do con người lập trình để giao tiếp thân thiện. Em vẫn nên giữ gìn robot như đồ vật quý của mình.";
        if(ctx&&ctx.onDone)ctx.onDone(); } });
    row.appendChild(b);
  });
  el.appendChild(stage); el.appendChild(face); el.appendChild(row); el.appendChild(fb);
};

/* 8.10 An toàn khi chơi với robot — tình huống chọn cách xử lí */
M.antoanrobot=function(el,ctx){
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"<b>Ba tình huống trong phòng Tin.</b> Mỗi tình huống chọn cách xử lí an toàn nhất."));
  var cases=[
    {q:"Cánh tay robot đang quay gắp hộp, bạn em định đưa tay vào lấy hộp cho nhanh.",
     opts:[["Để bạn lấy, nhanh hơn mà",false,"Tay đưa vào vùng chuyển động có thể bị kẹp bất ngờ. Phải nhắc bạn dừng lại."],
           ["Nhắc bạn rút tay ra, đứng ngoài vùng robot hoạt động",true,"Đúng. Giữ khoảng cách với bộ phận chuyển động là quy tắc số một."],
           ["Giữ cánh tay robot lại cho bạn lấy hộp",false,"Giữ tay vào robot đang chạy cũng nguy hiểm; động cơ có thể giật mạnh."]]},
    {q:"Robot hút bụi bị kẹt dây điện, kêu bíp bíp và nóng lên.",
     opts:[["Thò tay gỡ dây ngay khi robot còn chạy",false,"Bánh xe và chổi quay có thể kẹp tay, máy nóng còn gây bỏng nhẹ."],
           ["Tắt nguồn theo hướng dẫn, báo thầy cô rồi mới gỡ dây",true,"Đúng. Tắt nguồn trước, nhờ người lớn xử lí khi robot trục trặc."],
           ["Đạp nhẹ cho robot tự thoát ra",false,"Đạp làm hỏng robot và có thể làm dây điện nguy hiểm hơn."]]},
    {q:"Em muốn robot đồ chơi chạy nhanh hơn nên định tháo vỏ, nối thêm pin lạ.",
     opts:[["Tháo vỏ thử xem, hỏng thì thôi",false,"Pin và mạch điện bên trong không phải đồ chơi; nối sai có thể nóng, cháy."],
           ["Không tự tháo, hỏi người lớn và chỉ dùng pin đúng hướng dẫn",true,"Đúng. Chỉ dùng robot đúng hướng dẫn, việc sửa chữa để người lớn hoặc thợ làm."],
           ["Nhờ bạn cùng lớp tháo giúp cho an toàn",false,"Bạn em cũng chưa đủ kiến thức điện. Người lớn mới là người cần hỏi."]]}
  ];
  var idx=0,right=0;
  var qbox=h("div","notice",""); var row=h("div","btnrow"); var fb=notice("","");
  var st=stats([["Tình huống 1 / 3","Tiến trình"],["0","Xử lí an toàn"]]);
  function show(){
    if(idx>=cases.length){
      qbox.innerHTML="<b>Hết ba tình huống.</b>"; row.innerHTML="";
      fb.innerHTML="<b>Kết luận:</b> em xử lí an toàn "+right+"/3 tình huống. Nhớ: giữ khoảng cách với bộ phận chuyển động, tắt nguồn và báo người lớn khi robot trục trặc, không tự tháo sửa robot.";
      if(ctx&&ctx.onDone)ctx.onDone(); return;
    }
    qbox.innerHTML="<b>Tình huống "+(idx+1)+":</b> "+cases[idx].q;
    row.innerHTML="";
    cases[idx].opts.forEach(function(o){
      var b=h("button","btn",o[0]);
      b.addEventListener("click",function(){
        if(o[1])right++;
        fb.innerHTML=(o[1]?"<b>An toàn.</b> ":"<b>Chưa an toàn.</b> ")+o[2];
        idx++; st.set(0,"Tình huống "+Math.min(idx+1,3)+" / 3"); st.set(1,right);
        show();
      });
      row.appendChild(b);
    });
  }
  stage.appendChild(qbox); stage.appendChild(row);
  el.appendChild(stage); el.appendChild(st.el); el.appendChild(fb);
  show();
};

/* ---------- Miền 9–10 ---------- */
/* AIVERSE miền 9–10 — mô hình tương tác (offline, không fetch) */
M.aicosai=function(el,ctx){
  var cases=[
    {q:"AI nói: “Cầu Rồng phun lửa mọi tối trong tuần.”",ok:false,why:"Sai. Cầu Rồng phun lửa vào một số tối cuối tuần và dịp lễ theo lịch của thành phố — phải tra nguồn chính thức."},
    {q:"AI nói: “Nước sôi ở 100°C khi ở mực nước biển.”",ok:true,why:"Đúng với kiến thức khoa học phổ thông, và em đối chiếu được trong sách."},
    {q:"AI nói: “Trường em thành lập năm 1990, hiệu trưởng đầu tiên là thầy X.”",ok:false,why:"Chưa kiểm chứng được thì coi như chưa biết. AI có thể bịa tên và năm rất trôi chảy."}];
  var stage=h("div","stage"); stage.appendChild(h("p",null,"<b>Thám tử kiểm chứng:</b> bấm từng câu AI nói, đoán Đúng hay Cần kiểm chứng, rồi xem kết quả đối chiếu."));
  var list=h("div","apps"); var st=stats([["0 / 3","Đã kiểm chứng"],["0","Đoán đúng"],["—","Kết luận"]]);
  var note=notice("","Giọng tự tin của AI <b>không phải bằng chứng</b>. Kiểm chứng xong cả 3 câu nhé.");
  var checked=0,score=0,doneFlags=[false,false,false];
  cases.forEach(function(c,i){
    var card=h("div","appchip","<b>Câu "+(i+1)+"</b><small>"+c.q+"</small>");
    var row=h("div","btnrow"); row.style.marginTop="10px";
    ["Đúng, dùng được","Cần kiểm chứng"].forEach(function(label,j){
      var b=h("button","btn",label);
      b.addEventListener("click",function(){
        if(doneFlags[i])return; doneFlags[i]=true; checked++;
        var right=(j===0)===c.ok; if(right)score++;
        card.className="appchip on";
        card.innerHTML="<b>Câu "+(i+1)+" — "+(c.ok?"đúng":"sai / chưa chắc")+"</b><small>"+c.why+"</small>";
        st.set(0,checked+" / 3"); st.set(1,String(score));
        if(checked===3){ st.set(2,score===3?"Thám tử giỏi":"Đã rõ bài học");
          note.className="notice good";
          note.innerHTML="<b>Kết luận:</b> AI có thể sai dù nói rất tự tin. Trước khi tin và dùng, hãy đối chiếu sách, thầy cô hoặc nguồn đáng tin.";
          if(ctx&&ctx.onDone)ctx.onDone(); }
      });
      row.appendChild(b);
    });
    card.appendChild(row); list.appendChild(card);
  });
  stage.appendChild(list); stage.appendChild(st.el);
  el.appendChild(stage); el.appendChild(note);
};
M.congbang=function(el,ctx){
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"<b>Dạy AI nhận diện bạn đội mũ bảo hiểm.</b> Kéo thanh để đổi tỉ lệ ảnh đa dạng (bạn nữ, bạn tóc dài, nhiều độ tuổi, nhiều góc chụp) trong dữ liệu dạy."));
  var bA=bar("AI nhận diện nhóm có nhiều ảnh mẫu");
  var bB=bar("AI nhận diện nhóm ít ảnh mẫu");
  var st=stats([["—","Mức công bằng"],["—","Chênh lệch hai nhóm"]]);
  var note=notice("","");
  var s=slider("Ảnh đa dạng trong dữ liệu dạy",0,100,20,5,"%");
  var touched=false;
  function upd(){
    var v=+s.input.value;
    var a=Math.min(98,70+v*0.28), b=Math.min(96,30+v*0.66);
    bA.set(a,Math.round(a)+"% đúng"); bB.set(b,Math.round(b)+"% đúng");
    var gap=Math.round(a-b);
    st.set(0,gap<=8?"Công bằng":gap<=20?"Khá hơn":"Thiên kiến rõ");
    st.set(1,gap+" điểm %");
    if(v>=70){ note.className="notice good";
      note.innerHTML="<b>Dữ liệu đa dạng giúp AI công bằng hơn:</b> nhóm nào cũng có đủ ví dụ để máy học đúng.";
      if(touched&&ctx&&ctx.onDone)ctx.onDone();
    }else if(v>=40){ note.className="notice warn";
      note.innerHTML="Đang khá lên, nhưng nhóm ít ảnh mẫu vẫn bị nhận diện kém hơn. Thêm ví dụ đa dạng nữa xem sao.";
    }else{ note.className="notice bad";
      note.innerHTML="<b>Thiên kiến từ dữ liệu:</b> chỉ dạy một kiểu người, AI sẽ đoán sai với những bạn khác kiểu đó.";
    }
  }
  s.input.addEventListener("input",function(){touched=true;upd();});
  var ctl=h("div","controls"); ctl.appendChild(s.wrap);
  stage.appendChild(bA.el); stage.appendChild(bB.el); stage.appendChild(st.el);
  el.appendChild(stage); el.appendChild(ctl); el.appendChild(note); upd();
};
M.trungthuc=function(el,ctx){
  var parts=[
    {t:"AI gợi ý dàn ý",credit:"dàn ý có AI hỗ trợ"},
    {t:"Em tự viết đoạn văn",credit:"bài viết là của em"},
    {t:"AI sửa lỗi chính tả",credit:"AI giúp sửa chính tả"},
    {t:"Bạn cùng lớp góp ý",credit:"có góp ý của bạn cùng lớp"}];
  var picked=[false,false,false,false];
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"<b>Xưởng ghi công:</b> bấm chọn đúng những phần đã thật sự tham gia làm bài văn của em, máy sẽ soạn dòng ghi công trung thực."));
  var list=h("div","apps");
  var out=notice("","Chưa chọn phần nào. Hãy bấm các thẻ phía trên.");
  var st=stats([["0","Phần đã ghi công"],["—","Mức trung thực"]]);
  function upd(){
    var credits=parts.filter(function(p,i){return picked[i];}).map(function(p){return p.credit;});
    st.set(0,String(credits.length));
    if(!credits.length){ st.set(1,"—"); out.className="notice";
      out.innerHTML="Chưa chọn phần nào. Hãy bấm các thẻ phía trên."; return; }
    var hasAI=picked[0]||picked[2], hasMe=picked[1];
    st.set(1,hasAI&&hasMe?"Rõ ràng, trung thực":"Cần rõ hơn");
    out.className="notice "+(hasAI&&hasMe?"good":"warn");
    out.innerHTML="<b>Dòng ghi công của em:</b> “"+credits.join(", ")+".”"+
      (hasAI&&hasMe?" Thầy cô nhìn vào là biết phần nào của em, phần nào được hỗ trợ.":
        " Hãy ghi cả phần AI giúp lẫn phần em tự làm thì mới trọn vẹn.");
    if(hasAI&&hasMe&&ctx&&ctx.onDone)ctx.onDone();
  }
  parts.forEach(function(p,i){
    var b=h("button","appchip","<b>"+p.t+"</b><small>Bấm để ghi công phần này</small>");
    b.addEventListener("click",function(){ picked[i]=!picked[i];
      b.className="appchip"+(picked[i]?" on":""); upd(); });
    list.appendChild(b);
  });
  stage.appendChild(list); stage.appendChild(st.el);
  el.appendChild(stage); el.appendChild(out);
};
M.lamho=function(el,ctx){
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"<b>Cân bằng học thật:</b> kéo thanh mức AI làm hộ bài toán tối nay, xem vở bài tập và bộ não của em thay đổi ra sao."));
  var bVo=bar("Vở bài tập trông hoàn hảo");
  var bHieu=bar("Em thật sự hiểu bài");
  var st=stats([["—","Sáng mai kiểm tra"],["—","Cách học"]]);
  var note=notice("","");
  var s=slider("Mức AI làm hộ",0,100,80,5,"%");
  var touched=false;
  function upd(){
    var v=+s.input.value;
    var vo=Math.min(100,55+v*0.45);
    var hieu=v<=35?55+v*1.1:Math.max(8,94-(v-35)*1.35);
    bVo.set(vo,Math.round(vo)+"%"); bHieu.set(hieu,Math.round(hieu)+"%");
    if(v>=70){ st.set(0,"Dễ bí"); st.set(1,"Chép hộ");
      note.className="notice bad";
      note.innerHTML="<b>Vở đẹp nhưng đầu trống:</b> AI làm hộ hết thì em không luyện được gì, gặp bài tương tự là bí.";
    }else if(v>=25){ st.set(0,"Làm được"); st.set(1,"AI gợi ý, em tự làm");
      note.className="notice good";
      note.innerHTML="<b>Vùng học thật:</b> AI gợi ý bước đầu, kiểm tra đáp án; phần suy nghĩ chính là của em.";
      if(touched&&ctx&&ctx.onDone)ctx.onDone();
    }else{ st.set(0,"Làm được, hơi chậm"); st.set(1,"Tự lực hoàn toàn");
      note.className="notice warn";
      note.innerHTML="Tự làm hết cũng tốt. Khi bí lâu, hỏi AI <b>gợi ý cách nghĩ</b> vẫn là học thật, không phải gian lận.";
    }
  }
  s.input.addEventListener("input",function(){touched=true;upd();});
  var ctl=h("div","controls"); ctl.appendChild(s.wrap);
  stage.appendChild(bVo.el); stage.appendChild(bHieu.el); stage.appendChild(st.el);
  el.appendChild(stage); el.appendChild(ctl); el.appendChild(note); upd();
};
M.riengtu=function(el,ctx){
  var items=[
    {t:"Tên gọi ở lớp (biệt danh)",risk:1,safe:true},
    {t:"Sở thích: đá bóng, vẽ tranh",risk:1,safe:true},
    {t:"Ảnh rõ mặt của em và bạn",risk:3,safe:false},
    {t:"Tên trường + lớp + lịch học",risk:3,safe:false},
    {t:"Địa chỉ nhà, số điện thoại",risk:4,safe:false},
    {t:"Mật khẩu tài khoản",risk:5,safe:false}];
  var on=[false,false,false,false,false,false];
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"<b>Đóng gói chia sẻ:</b> bấm chọn những thông tin em định gửi cho AI / đăng lên mạng, xem mức rủi ro riêng tư thay đổi."));
  var list=h("div","apps");
  var risk=bar("Mức rủi ro riêng tư");
  var note=notice("","Chưa chia sẻ gì cả — an toàn nhất, nhưng cũng chưa dùng được AI. Hãy chọn thử vài thẻ.");
  function upd(){
    var total=0,bad=0,any=false;
    items.forEach(function(it,i){ if(on[i]){any=true;total+=it.risk;if(!it.safe)bad++;} });
    var pct=Math.min(100,total*7);
    risk.set(pct,!any?"chưa chia sẻ":pct<25?"thấp":pct<55?"trung bình":"cao");
    if(any&&bad===0){ note.className="notice good";
      note.innerHTML="<b>Chia sẻ khéo:</b> sở thích và biệt danh thường an toàn. Thông tin nhận diện được em và bạn thì giữ lại.";
      if(ctx&&ctx.onDone)ctx.onDone();
    }else if(bad>0&&pct<55){ note.className="notice warn";
      note.innerHTML="<b>Cẩn thận:</b> có thông tin riêng tư trong gói chia sẻ. Ảnh bạn bè cần được bạn đồng ý trước.";
    }else if(bad>0){ note.className="notice bad";
      note.innerHTML="<b>Nguy hiểm:</b> địa chỉ, điện thoại, mật khẩu tuyệt đối không gửi cho AI hay đăng lên mạng.";
    }else{ note.className="notice";
      note.innerHTML="Chưa chia sẻ gì cả — an toàn nhất, nhưng cũng chưa dùng được AI. Hãy chọn thử vài thẻ."; }
  }
  items.forEach(function(it,i){
    var b=h("button","appchip","<b>"+it.t+"</b><small>Bấm để đưa vào gói chia sẻ</small>");
    b.addEventListener("click",function(){ on[i]=!on[i];
      b.className="appchip"+(on[i]?" on":""); upd(); });
    list.appendChild(b);
  });
  stage.appendChild(list); stage.appendChild(risk.el);
  el.appendChild(stage); el.appendChild(note); upd();
};
M.moitruong=function(el,ctx){
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"<b>Dùng AI vừa đủ:</b> mỗi lần AI vẽ tranh hay trả lời, máy chủ ở đâu đó phải chạy và tốn điện. Kéo hai thanh để cân bằng niềm vui và năng lượng (đơn vị minh họa)."));
  var bEnergy=bar("Năng lượng máy chủ phải dùng (minh họa)");
  var bJoy=bar("Giá trị học tập / niềm vui nhận được");
  var st=stats([["—","Đánh giá"],["—","Lời khuyên"]]);
  var note=notice("","");
  var s1=slider("Tranh AI tạo cho vui mỗi buổi",0,100,60,5,"tranh");
  var s2=slider("Tranh AI tạo cho bài học thật",0,20,4,1,"tranh");
  var touched=false;
  function upd(){
    var fun=+s1.input.value, learn=+s2.input.value;
    var energy=Math.min(100,fun*0.9+learn*2.2);
    var joy=Math.min(100,learn*11+Math.min(fun,10)*2.5);
    bEnergy.set(energy,Math.round(energy)+" đơn vị");
    bJoy.set(joy,Math.round(joy)+"%");
    if(fun<=15&&learn>=2){ st.set(0,"Vừa đủ, xanh"); st.set(1,"Giữ nhịp này");
      note.className="notice good";
      note.innerHTML="<b>Dùng đúng việc:</b> ít tranh tạo thừa, nhiều giá trị học tập. Đó là cách người chủ nhỏ bảo vệ môi trường.";
      if(touched&&ctx&&ctx.onDone)ctx.onDone();
    }else if(fun>50){ st.set(0,"Lãng phí"); st.set(1,"Giảm tranh tạo thừa");
      note.className="notice bad";
      note.innerHTML="<b>Tạo hàng loạt tranh giống nhau cho vui</b> tốn điện máy chủ mà chẳng học thêm được gì.";
    }else{ st.set(0,"Tạm ổn"); st.set(1,"Ưu tiên việc học thật");
      note.className="notice warn";
      note.innerHTML="Khá hơn rồi. Hãy hỏi trước mỗi lần bấm: <b>mình cần kết quả này để làm gì?</b>";
    }
  }
  [s1,s2].forEach(function(s){ s.input.addEventListener("input",function(){touched=true;upd();}); });
  var ctl=h("div","controls"); ctl.appendChild(s1.wrap); ctl.appendChild(s2.wrap);
  stage.appendChild(bEnergy.el); stage.appendChild(bJoy.el); stage.appendChild(st.el);
  el.appendChild(stage); el.appendChild(ctl); el.appendChild(note); upd();
};
M.vieclam=function(el,ctx){
  var jobs=[
    {name:"Nhân viên bưu điện",may:65,nguoi:80,txt:"Máy phân loại thư nhanh, nhưng người giao thư biết đường làng, chào hỏi thân thiện và xử lí tình huống lạ."},
    {name:"Bác sĩ",may:55,nguoi:95,txt:"AI hỗ trợ đọc ảnh chụp, gợi ý khả năng bệnh; bác sĩ khám, lắng nghe và quyết định điều trị."},
    {name:"Giáo viên",may:45,nguoi:95,txt:"AI gợi ý bài tập, chấm trắc nghiệm nhanh; thầy cô hiểu từng học sinh, truyền cảm hứng và dạy làm người."},
    {name:"Nông dân",may:60,nguoi:85,txt:"Cảm biến và AI theo dõi đất, nước, sâu bệnh; người nông dân quyết định mùa vụ bằng kinh nghiệm quê hương."}];
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"<b>Nghề nghiệp đang thay đổi:</b> chọn một nghề, xem phần việc máy làm tốt và phần việc cần con người."));
  var bMay=bar("Phần việc lặp lại, máy/AI hỗ trợ tốt");
  var bNguoi=bar("Phần việc cần sáng tạo, tình cảm, phán đoán của người");
  var note=notice("","");
  var picked=false;
  var st=stats([["Thay đổi","Việc làm trong thời AI"],["Học kĩ năng mới","Cách em thích ứng"]]);
  function show(i){
    var j=jobs[i];
    bMay.set(j.may,j.may+"% (minh họa)"); bNguoi.set(j.nguoi,j.nguoi+"% (minh họa)");
    note.className="notice good";
    note.innerHTML="<b>"+j.name+":</b> "+j.txt+" Việc làm <b>thay đổi</b> chứ không biến mất hết.";
    if(picked&&ctx&&ctx.onDone)ctx.onDone();
  }
  var row=h("div","controls");
  row.appendChild(seg(jobs.map(function(j){return j.name;}),function(i){picked=true;show(i);}));
  stage.appendChild(row); stage.appendChild(bMay.el); stage.appendChild(bNguoi.el); stage.appendChild(st.el);
  el.appendChild(stage); el.appendChild(note); show(0);
};
M.trachnhiem=function(el,ctx){
  var cases=[
    {q:"Em đăng bài AI viết có thông tin sai về trường mà không kiểm tra.",ans:0,
     why:"Em là người quyết định đăng. Không kiểm chứng là lỗi của người dùng, không đổ cho AI được."},
    {q:"Nhóm kĩ sư tạo trợ lí AI nhưng không kiểm tra thiên kiến, trợ lí đối xử không công bằng.",ans:1,
     why:"Người tạo ra hệ thống chịu trách nhiệm kiểm tra an toàn, công bằng trước khi đưa cho mọi người dùng."},
    {q:"AI gợi ý đáp án sai, em đối chiếu sách, phát hiện sai và báo thầy cô.",ans:2,
     why:"Em đã làm đúng vai người chủ: kiểm chứng và lên tiếng. Trách nhiệm được thực hiện tốt."}];
  var opts=["Người dùng (em)","Người tạo ra AI","Không ai sai, em đã kiểm chứng"];
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"<b>Ai chịu trách nhiệm?</b> Đọc từng tình huống và chọn người chịu trách nhiệm chính."));
  var list=h("div","apps");
  var st=stats([["0 / 3","Đã xử lí"],["0","Chọn đúng"]]);
  var note=notice("","AI không có ý thức như con người nên <b>không thể tự chịu trách nhiệm</b> thay chúng ta.");
  var doneFlags=[false,false,false],checked=0,score=0;
  cases.forEach(function(c,i){
    var card=h("div","appchip","<b>Tình huống "+(i+1)+"</b><small>"+c.q+"</small>");
    var row=h("div","btnrow"); row.style.marginTop="10px"; row.style.flexWrap="wrap";
    opts.forEach(function(label,j){
      var b=h("button","btn",label);
      b.addEventListener("click",function(){
        if(doneFlags[i])return; doneFlags[i]=true; checked++;
        if(j===c.ans)score++;
        card.className="appchip on";
        card.innerHTML="<b>Tình huống "+(i+1)+" — "+opts[c.ans]+"</b><small>"+c.why+"</small>";
        st.set(0,checked+" / 3"); st.set(1,String(score));
        if(checked===3){ note.className="notice good";
          note.innerHTML="<b>Kết luận:</b> người tạo ra và người sử dụng AI chịu trách nhiệm. Người chủ nhỏ kiểm chứng trước khi dùng và không đổ lỗi cho máy.";
          if(ctx&&ctx.onDone)ctx.onDone(); }
      });
      row.appendChild(b);
    });
    card.appendChild(row); list.appendChild(card);
  });
  stage.appendChild(list); stage.appendChild(st.el);
  el.appendChild(stage); el.appendChild(note);
};
M.quytac=function(el,ctx){
  var rules=[
    {t:"Ghi công khi AI hỗ trợ",good:true},
    {t:"Kiểm chứng trước khi tin và chia sẻ",good:true},
    {t:"Không gửi thông tin riêng tư cho AI",good:true},
    {t:"Không để AI làm hộ bài kiểm tra",good:true},
    {t:"Hỏi thầy cô khi phân vân",good:true},
    {t:"Dùng AI trêu chọc, bắt nạt bạn",good:false},
    {t:"Chép bài AI và kí tên mình",good:false},
    {t:"Đăng ảnh bạn bè không cần hỏi",good:false}];
  var on=rules.map(function(){return false;});
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"<b>Ghép bảng quy tắc AI của lớp:</b> bấm chọn những điều nên dán ở góc lớp. Chọn đủ điều tốt và tránh điều xấu nhé."));
  var list=h("div","apps");
  var prog=bar("Bảng quy tắc hoàn thiện");
  var note=notice("","Bảng quy tắc đang trống. Cả lớp cùng chọn nào.");
  function upd(){
    var good=0,bad=0;
    rules.forEach(function(r,i){ if(on[i]){ if(r.good)good++; else bad++; } });
    var pct=Math.max(0,good*20-bad*25);
    prog.set(pct,good+" / 5 điều tốt"+(bad?", có "+bad+" điều xấu":""));
    if(good===5&&bad===0){ note.className="notice good";
      note.innerHTML="<b>Bảng quy tắc hoàn chỉnh:</b> trung thực, kiểm chứng, riêng tư, không làm hộ, hỏi người lớn. Dán lên góc lớp thôi.";
      if(ctx&&ctx.onDone)ctx.onDone();
    }else if(bad>0){ note.className="notice bad";
      note.innerHTML="<b>Có điều không nên đưa vào quy tắc.</b> Quy tắc của lớp phải giúp mọi người an toàn, trung thực và tử tế.";
    }else if(good>0){ note.className="notice warn";
      note.innerHTML="Đang ghép đúng hướng. Còn "+(5-good)+" điều tốt nữa để bảng quy tắc trọn vẹn.";
    }else{ note.className="notice";
      note.innerHTML="Bảng quy tắc đang trống. Cả lớp cùng chọn nào."; }
  }
  rules.forEach(function(r,i){
    var b=h("button","appchip","<b>"+r.t+"</b><small>Bấm để đưa vào bảng quy tắc</small>");
    b.addEventListener("click",function(){ on[i]=!on[i];
      b.className="appchip"+(on[i]?" on":""); upd(); });
    list.appendChild(b);
  });
  stage.appendChild(list); stage.appendChild(prog.el);
  el.appendChild(stage); el.appendChild(note); upd();
};
M.chunhottute=function(el,ctx){
  var cases=[
    {q:"AI trả lời sai một mốc lịch sử trong bài thuyết trình của tổ em.",
     opts:["Cứ để vậy, AI nói chắc đúng","Đối chiếu sách, sửa lại và ghi nguồn"],ans:1,
     why:"Tỉnh táo: kiểm chứng trước khi trình bày trước lớp."},
    {q:"Bạn thân nhờ em dùng AI làm hộ bài tập về nhà.",
     opts:["Làm hộ cho nhanh, bạn vui là được","Gợi ý cách nghĩ, để bạn tự làm, em kiểm tra giúp"],ans:1,
     why:"Tử tế thật sự là giúp bạn học được, không phải làm hộ."},
    {q:"Một trang lạ hứa tặng quà nếu em gửi ảnh và địa chỉ nhà.",
     opts:["Gửi ngay kẻo hết quà","Không gửi, báo thầy cô và bố mẹ"],ans:1,
     why:"Thông minh: giữ riêng tư và hỏi người lớn khi có dấu hiệu lừa đảo."}];
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"<b>Một ngày của người chủ nhỏ:</b> xử lí 3 tình huống bằng lựa chọn thông minh, tử tế, tỉnh táo."));
  var list=h("div","apps");
  var st=stats([["0 / 3","Tình huống đã xử lí"],["—","Danh hiệu"]]);
  var note=notice("","Người chủ nhỏ không phó mặc cho máy, cũng không sợ máy — em <b>hiểu, kiểm chứng và quyết định</b>.");
  var doneFlags=[false,false,false],checked=0,score=0;
  cases.forEach(function(c,i){
    var card=h("div","appchip","<b>Tình huống "+(i+1)+"</b><small>"+c.q+"</small>");
    var row=h("div","btnrow"); row.style.marginTop="10px"; row.style.flexWrap="wrap";
    c.opts.forEach(function(label,j){
      var b=h("button","btn",label);
      b.addEventListener("click",function(){
        if(doneFlags[i])return; doneFlags[i]=true; checked++;
        if(j===c.ans)score++;
        card.className="appchip on";
        card.innerHTML="<b>Tình huống "+(i+1)+"</b><small>"+c.why+"</small>";
        st.set(0,checked+" / 3");
        if(checked===3){ st.set(1,score===3?"Người chủ nhỏ tử tế":"Đang rèn luyện");
          note.className="notice good";
          note.innerHTML="<b>Tổng kết miền Đạo đức AI:</b> công bằng, trung thực, riêng tư, kiểm chứng và chịu trách nhiệm — đó là người chủ nhỏ tử tế.";
          if(ctx&&ctx.onDone)ctx.onDone(); }
      });
      row.appendChild(b);
    });
    card.appendChild(row); list.appendChild(card);
  });
  stage.appendChild(list); stage.appendChild(st.el);
  el.appendChild(stage); el.appendChild(note);
};
M.onlai=function(el,ctx){
  var roles=[
    {role:"Dạy AI",job:"Đưa dữ liệu tốt, gắn nhãn đúng để AI học mẫu"},
    {role:"Kiểm chứng AI",job:"Thử với ví dụ mới, đối chiếu nguồn, phát hiện lỗi"},
    {role:"Ra lệnh cho AI",job:"Viết prompt rõ vai – nhiệm vụ – định dạng"}];
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"<b>Bản đồ hành trình:</b> bấm một vai ở hàng trên, rồi bấm việc làm đúng với vai đó ở hàng dưới."));
  var roleRow=h("div","apps"), jobRow=h("div","apps");
  jobRow.style.marginTop="12px";
  var st=stats([["0 / 3","Cặp đã ghép đúng"],["—","Ba vai làm chủ"]]);
  var note=notice("","Chín miền đã qua gói gọn trong <b>ba vai</b>. Ghép đủ 3 cặp để mở dự án cuối.");
  var sel=-1,matched=[false,false,false],count=0;
  var roleBtns=[],jobBtns=[];
  var order=[1,2,0];
  roles.forEach(function(r,i){
    var b=h("button","appchip","<b>"+r.role+"</b><small>Bấm để chọn vai</small>");
    b.addEventListener("click",function(){ if(matched[i])return; sel=i;
      roleBtns.forEach(function(x,j){x.className="appchip"+((j===sel||matched[j])?" on":"");}); });
    roleBtns.push(b); roleRow.appendChild(b);
  });
  order.forEach(function(ri){
    var b=h("button","appchip","<b>"+roles[ri].job+"</b><small>Việc này thuộc vai nào?</small>");
    b.addEventListener("click",function(){
      if(matched[ri]||sel<0){ if(sel<0)note.innerHTML="Hãy bấm chọn một <b>vai</b> ở hàng trên trước đã."; return; }
      if(sel===ri){ matched[ri]=true; count++; sel=-1;
        b.className="appchip on"; roleBtns[ri].className="appchip on";
        st.set(0,count+" / 3");
        note.className="notice good";
        note.innerHTML="<b>Đúng:</b> "+roles[ri].role.toLowerCase()+" — "+roles[ri].job.toLowerCase()+".";
        if(count===3){ st.set(1,"Dạy · Kiểm chứng · Ra lệnh");
          note.innerHTML="<b>Trọn hành trình:</b> dạy AI bằng dữ liệu tốt, kiểm chứng kết quả, ra lệnh rõ ràng. Giờ bắt tay vào dự án cuối.";
          if(ctx&&ctx.onDone)ctx.onDone(); }
      }else{ note.className="notice warn";
        note.innerHTML="Chưa khớp. Nghĩ lại xem việc này là <b>dạy</b>, <b>kiểm chứng</b> hay <b>ra lệnh</b> nhé."; }
    });
    jobBtns.push(b); jobRow.appendChild(b);
  });
  stage.appendChild(roleRow); stage.appendChild(jobRow); stage.appendChild(st.el);
  el.appendChild(stage); el.appendChild(note);
};
M.chonvande=function(el,ctx){
  var probs=[
    {name:"Quên tưới cây góc lớp",fit:90,help:80,data:85,txt:"Vấn đề thật, vừa sức: lịch tưới rõ ràng, nhắc việc dễ kiểm tra sau một tuần."},
    {name:"Thất lạc sách thư viện mini",fit:80,help:85,data:75,txt:"Giúp ích rõ: ghi mượn – trả, nhắc bạn quá hạn. Cần quy ước ghi chép đều tay."},
    {name:"Dự đoán thời tiết cả năm",fit:25,help:50,data:20,txt:"Quá sức với dự án lớp: dữ liệu khổng lồ, khó kiểm chứng đúng sai."},
    {name:"Tranh sân bóng giờ ra chơi",fit:70,help:75,data:60,txt:"Làm được phần lịch chia sân công bằng; vẫn cần thầy cô và cả lớp thống nhất."}];
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"<b>Chọn vấn đề của lớp:</b> bấm từng vấn đề, xem điểm vừa sức, giúp ích và dữ liệu thu thập được (minh họa)."));
  var bFit=bar("Vừa sức với tổ em"); var bHelp=bar("Giúp ích thật cho lớp");
  var bData=bar("Thu thập được dữ liệu để dạy/kiểm tra");
  var note=notice("","");
  var picked=false;
  function show(i){
    var p=probs[i];
    bFit.set(p.fit,p.fit+"%"); bHelp.set(p.help,p.help+"%"); bData.set(p.data,p.data+"%");
    var good=p.fit>=70&&p.data>=60;
    note.className="notice "+(good?"good":"warn");
    note.innerHTML="<b>"+p.name+":</b> "+p.txt;
    if(picked&&good&&ctx&&ctx.onDone)ctx.onDone();
  }
  var row=h("div","controls");
  row.appendChild(seg(probs.map(function(p){return p.name;}),function(i){picked=true;show(i);}));
  stage.appendChild(row); stage.appendChild(bFit.el); stage.appendChild(bHelp.el);
  stage.appendChild(bData.el);
  el.appendChild(stage); el.appendChild(note); show(0);
};
M.thietketroli=function(el,ctx){
  var groups=[
    {label:"Trợ lí giúp ai?",opts:["Cả lớp","Chỉ riêng em","Người lạ trên mạng"],good:0},
    {label:"Trợ lí nhận dữ liệu gì?",opts:["Lịch trực nhật của lớp","Mật khẩu của các bạn","Ảnh riêng tư của bạn"],good:0},
    {label:"Trợ lí trả kết quả gì?",opts:["Lời nhắc việc đúng giờ","Bài kiểm tra làm hộ","Tin đồn chưa kiểm chứng"],good:0},
    {label:"Giới hạn an toàn?",opts:["Không tự nhắn cho phụ huynh, hỏi thầy cô khi lạ","Tự quyết mọi việc thay lớp","Chia sẻ dữ liệu lớp ra ngoài"],good:0}];
  var picks=[-1,-1,-1,-1];
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"<b>Bản thiết kế trên giấy:</b> chọn từng dòng cho trợ lí “Bạn Nhắc Việc”. Thiết kế tốt ghi rõ cả điều trợ lí <b>không được làm</b>."));
  var prog=bar("Bản thiết kế hoàn thiện và an toàn");
  var note=notice("","Chọn đủ 4 dòng để hoàn thành bản thiết kế.");
  function upd(){
    var chosen=picks.filter(function(p){return p>=0;}).length;
    var good=picks.filter(function(p,i){return p===groups[i].good;}).length;
    prog.set(good*25,good+" / 4 dòng đúng hướng");
    if(chosen<4){ note.className="notice";
      note.innerHTML="Đã chọn "+chosen+" / 4 dòng. Thiết kế rõ người dùng, dữ liệu, kết quả và giới hạn nhé.";
    }else if(good===4){ note.className="notice good";
      note.innerHTML="<b>Bản thiết kế sẵn sàng:</b> giúp cả lớp, dùng lịch trực nhật, nhắc việc đúng giờ, không tự ý liên hệ bên ngoài. Bắt tay thu thập dữ liệu thôi.";
      if(ctx&&ctx.onDone)ctx.onDone();
    }else{ note.className="notice bad";
      note.innerHTML="<b>Thiết kế còn rủi ro:</b> trợ lí của lớp không được chạm vào mật khẩu, ảnh riêng tư hay làm hộ bài kiểm tra. Chọn lại dòng chưa an toàn.";
    }
  }
  groups.forEach(function(g,i){
    var wrap=h("div"); wrap.style.marginBottom="12px";
    wrap.appendChild(h("p",null,"<b>"+g.label+"</b>"));
    wrap.appendChild(seg(g.opts,function(j){picks[i]=j;upd();}));
    stage.appendChild(wrap);
  });
  stage.appendChild(prog.el);
  el.appendChild(stage); el.appendChild(note);
};
M.thuthap=function(el,ctx){
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"<b>Nuôi dự án bằng dữ liệu:</b> dự án nhận diện lá cây sân trường. Kéo ba thanh để xem chất lượng bộ dữ liệu thay đổi."));
  var bQ=bar("Chất lượng dữ liệu dự án");
  var bFair=bar("Mức đa dạng, công bằng giữa các loại lá");
  var st=stats([["—","Đánh giá bộ dữ liệu"],["—","Việc cần làm tiếp"]]);
  var note=notice("","");
  var s1=slider("Số ảnh lá đã chụp",5,120,30,5,"ảnh");
  var s2=slider("Ảnh đa dạng góc chụp, buổi chụp",0,100,40,5,"%");
  var s3=slider("Ảnh gắn nhãn đúng",50,100,80,5,"%");
  var touched=false;
  function upd(){
    var n=+s1.input.value, div=+s2.input.value, lab=+s3.input.value;
    var q=Math.min(100,Math.min(n,80)*0.35+div*0.3+lab*0.42-8);
    q=Math.max(5,q);
    bQ.set(q,Math.round(q)+"%"); bFair.set(div,div+"% đa dạng");
    if(q>=78&&div>=60&&lab>=90){ st.set(0,"Dữ liệu tốt"); st.set(1,"Dạy thử được rồi");
      note.className="notice good";
      note.innerHTML="<b>Dữ liệu sạch, đa dạng, nhãn đúng:</b> AI học mẫu thật thay vì học thuộc một góc chụp.";
      if(touched&&ctx&&ctx.onDone)ctx.onDone();
    }else if(lab<75){ st.set(0,"Nhãn sai nhiều"); st.set(1,"Rà soát nhãn trước");
      note.className="notice bad";
      note.innerHTML="<b>Nhãn sai dạy AI học sai.</b> Ít ảnh mà nhãn đúng còn hơn nhiều ảnh gắn nhãn bừa.";
    }else{ st.set(0,"Đang khá lên"); st.set(1,"Thêm góc chụp đa dạng");
      note.className="notice warn";
      note.innerHTML="Thêm ảnh nhiều góc, nhiều buổi và kiểm tra nhãn cùng nhau để dữ liệu tốt hơn.";
    }
  }
  [s1,s2,s3].forEach(function(s){s.input.addEventListener("input",function(){touched=true;upd();});});
  var ctl=h("div","controls");
  ctl.appendChild(s1.wrap); ctl.appendChild(s2.wrap); ctl.appendChild(s3.wrap);
  stage.appendChild(bQ.el); stage.appendChild(bFair.el); stage.appendChild(st.el);
  el.appendChild(stage); el.appendChild(ctl); el.appendChild(note); upd();
};
M.daythu=function(el,ctx){
  var tests=[
    {t:"Lá bàng chụp buổi sáng, rõ nét",ok:true},
    {t:"Lá phượng chụp ngược sáng",ok:false},
    {t:"Lá lộc vừng sau cơn mưa",ok:true},
    {t:"Lá phượng chụp từ xa, hơi mờ",ok:false},
    {t:"Lá bàng vàng rụng dưới sân",ok:true}];
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"<b>Kiểm tra bằng ví dụ mới:</b> trợ lí đã học xong. Bấm nút cho AI thử từng ảnh chưa từng thấy và ghi lỗi vào sổ."));
  var log=notice("","Sổ kiểm tra đang trống. Bấm <b>Thử ảnh mới</b> để bắt đầu vòng kiểm chứng.");
  var bAcc=bar("Tỉ lệ đoán đúng trên ảnh mới");
  var st=stats([["0 / 5","Ảnh mới đã thử"],["0","Lỗi đã ghi sổ"]]);
  var btn=h("button","btn primary","Thử ảnh mới");
  var i=0,correct=0,errors=0;
  btn.addEventListener("click",function(){
    if(i>=tests.length)return;
    var t=tests[i]; i++;
    if(t.ok)correct++; else errors++;
    log.className="notice "+(t.ok?"good":"warn");
    log.innerHTML="<b>Ảnh "+i+":</b> "+t.t+" — AI đoán "+(t.ok?"<b>đúng</b>.":"<b>sai</b>. Ghi vào sổ lỗi: cần thêm ảnh kiểu này vào dữ liệu dạy.");
    st.set(0,i+" / 5"); st.set(1,String(errors));
    bAcc.set(correct/i*100,correct+" / "+i+" đúng");
    if(i===tests.length){
      btn.textContent="Đã kiểm tra xong";
      log.className="notice good";
      log.innerHTML="<b>Vòng kiểm chứng xong:</b> đúng "+correct+" / 5 ảnh mới, ghi "+errors+" lỗi. Bước tiếp: bổ sung dữ liệu cho các trường hợp sai rồi dạy lại — đó là cách AI giỏi dần.";
      if(ctx&&ctx.onDone)ctx.onDone();
    }
  });
  var row=h("div","btnrow"); row.appendChild(btn);
  stage.appendChild(row); stage.appendChild(bAcc.el); stage.appendChild(st.el);
  el.appendChild(stage); el.appendChild(log);
};
M.promptduan=function(el,ctx){
  var parts=[
    {t:"Vai: “Bạn là MC lớp 5”",txt:"Bạn là MC lớp 5."},
    {t:"Nhiệm vụ: “Giới thiệu dự án Bạn Nhắc Việc”",txt:"Hãy giới thiệu dự án Bạn Nhắc Việc của lớp em."},
    {t:"Đối tượng: “Cho phụ huynh nghe”",txt:"Người nghe là phụ huynh."},
    {t:"Định dạng: “5 câu, giọng vui vẻ, nhắc cách kiểm chứng”",txt:"Viết đúng 5 câu, giọng vui vẻ, có nhắc cách lớp kiểm chứng trợ lí."}];
  var on=[false,false,false,false];
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"<b>Xưởng prompt dự án:</b> bấm ghép các mảnh lệnh. Prompt càng rõ vai – nhiệm vụ – định dạng, AI càng giúp đúng việc."));
  var list=h("div","apps");
  var prog=bar("Mức rõ ràng của prompt");
  var out=notice("","Prompt đang trống: “viết giới thiệu đi” — AI sẽ đoán mò và dễ lạc đề.");
  function upd(){
    var chosen=parts.filter(function(p,i){return on[i];});
    prog.set(chosen.length*25,chosen.length+" / 4 mảnh lệnh");
    if(!chosen.length){ out.className="notice";
      out.innerHTML="Prompt đang trống: “viết giới thiệu đi” — AI sẽ đoán mò và dễ lạc đề."; return; }
    out.className="notice "+(chosen.length===4?"good":"warn");
    out.innerHTML="<b>Prompt của tổ em:</b> “"+chosen.map(function(p){return p.txt;}).join(" ")+"”"+
      (chosen.length===4?" Đọc lại kết quả AI trả về và sửa bằng lời của mình trước khi dùng nhé.":
        " Thêm mảnh còn thiếu để lệnh rõ hơn.");
    if(chosen.length===4&&ctx&&ctx.onDone)ctx.onDone();
  }
  parts.forEach(function(p,i){
    var b=h("button","appchip","<b>"+p.t+"</b><small>Bấm để ghép vào prompt</small>");
    b.addEventListener("click",function(){ on[i]=!on[i];
      b.className="appchip"+(on[i]?" on":""); upd(); });
    list.appendChild(b);
  });
  stage.appendChild(list); stage.appendChild(prog.el);
  el.appendChild(stage); el.appendChild(out); upd();
};
M.trinhbay=function(el,ctx){
  var items=[
    "Mở đầu bằng vấn đề thật của lớp",
    "Kể cách thu thập dữ liệu, có xin phép",
    "Cho xem kết quả kiểm tra bằng ví dụ mới",
    "Nói rõ giới hạn và lỗi còn tồn tại",
    "Ghi công phần AI hỗ trợ, phần của tổ em",
    "Kết bằng điều tổ em đã học được"];
  var on=items.map(function(){return false;});
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"<b>Chuẩn bị ngày hội dự án:</b> bấm đánh dấu từng mục đã chuẩn bị trong bài trình bày của tổ em."));
  var list=h("div","apps");
  var prog=bar("Mức sẵn sàng trình bày");
  var note=notice("","Bài trình bày thuyết phục nhờ <b>vấn đề thật + bằng chứng kiểm tra</b>, không nhờ thuật ngữ khó.");
  function upd(){
    var n=on.filter(Boolean).length;
    prog.set(n/items.length*100,n+" / "+items.length+" mục");
    if(n===items.length){ note.className="notice good";
      note.innerHTML="<b>Sẵn sàng lên sân khấu:</b> vấn đề thật, dữ liệu rõ, bằng chứng kiểm chứng, giới hạn trung thực và ghi công đầy đủ.";
      if(ctx&&ctx.onDone)ctx.onDone();
    }else if(n>=4){ note.className="notice warn";
      note.innerHTML="Gần xong rồi. Kiểm tra mục còn thiếu — nhất là <b>giới hạn của sản phẩm</b> và <b>ghi công</b>.";
    }else if(n>0){ note.className="notice";
      note.innerHTML="Đang chuẩn bị "+n+" / "+items.length+" mục. Cứ theo thứ tự: vấn đề, cách làm, bằng chứng, giới hạn.";
    }
  }
  items.forEach(function(t,i){
    var b=h("button","appchip","<b>"+t+"</b><small>Bấm khi đã chuẩn bị xong</small>");
    b.addEventListener("click",function(){ on[i]=!on[i];
      b.className="appchip"+(on[i]?" on":""); upd(); });
    list.appendChild(b);
  });
  stage.appendChild(list); stage.appendChild(prog.el);
  el.appendChild(stage); el.appendChild(note); upd();
};
M.gopy=function(el,ctx){
  var feeds=[
    {q:"“Trợ lí nhắc việc nhắc quá nhiều lần, hơi phiền.”",
     opts:["Giận, bỏ dự án","Giảm số lần nhắc, thử lại một tuần"],ans:1,
     why:"Góp ý đúng chỗ khó chịu thật. Sửa có chọn lọc rồi kiểm tra lại là vòng cải tiến chuẩn."},
    {q:"“Thêm tính năng tự làm hộ bài tập cho cả lớp đi!”",
     opts:["Thêm ngay cho được khen","Từ chối khéo: trái quy tắc AI của lớp"],ans:1,
     why:"Không phải góp ý nào cũng nhận. Góp ý trái đạo đức học tập thì người chủ nhỏ nói không."},
    {q:"“Chữ trên màn hình trợ lí hơi nhỏ, bạn ngồi cuối khó đọc.”",
     opts:["Kệ, bạn tự nheo mắt","Phóng to chữ, hỏi lại bạn ngồi cuối"],ans:1,
     why:"Góp ý về người dùng thật rất quý: sửa xong còn kiểm tra lại với chính người góp ý."}];
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"<b>Vòng cải tiến:</b> đọc từng góp ý sau ngày hội dự án và chọn cách xử lí của người làm sản phẩm thật."));
  var list=h("div","apps");
  var st=stats([["0 / 3","Góp ý đã xử lí"],["—","Phiên bản mới"]]);
  var note=notice("","Góp ý là <b>dữ liệu quý</b>: lắng nghe, kiểm chứng, sửa có chọn lọc, thử lại.");
  var doneFlags=[false,false,false],checked=0,score=0;
  feeds.forEach(function(c,i){
    var card=h("div","appchip","<b>Góp ý "+(i+1)+"</b><small>"+c.q+"</small>");
    var row=h("div","btnrow"); row.style.marginTop="10px"; row.style.flexWrap="wrap";
    c.opts.forEach(function(label,j){
      var b=h("button","btn",label);
      b.addEventListener("click",function(){
        if(doneFlags[i])return; doneFlags[i]=true; checked++;
        if(j===c.ans)score++;
        card.className="appchip on";
        card.innerHTML="<b>Góp ý "+(i+1)+"</b><small>"+c.why+"</small>";
        st.set(0,checked+" / 3");
        if(checked===3){ st.set(1,score===3?"Bản cải tiến sẵn sàng":"Đã học cách lắng nghe");
          note.className="notice good";
          note.innerHTML="<b>Sản phẩm tốt lên qua từng vòng:</b> làm thử, nhận góp ý, cải tiến, kiểm tra lại. Đó là nghề của người sáng tạo thật.";
          if(ctx&&ctx.onDone)ctx.onDone(); }
      });
      row.appendChild(b);
    });
    card.appendChild(row); list.appendChild(card);
  });
  stage.appendChild(list); stage.appendChild(st.el);
  el.appendChild(stage); el.appendChild(note);
};
M.nghenghiep=function(el,ctx){
  var jobs=[
    {name:"Bác sĩ + AI",ai:55,human:95,txt:"AI hỗ trợ đọc ảnh chụp, bác sĩ khám bệnh, thấu cảm và quyết định. Cần giỏi Sinh học và lòng nhân ái."},
    {name:"Nông dân thông minh",ai:65,human:85,txt:"Cảm biến và AI theo dõi ruộng vườn, người nông dân quyết định mùa vụ. Cần hiểu cây trồng, đất đai quê hương."},
    {name:"Giáo viên sáng tạo",ai:50,human:95,txt:"AI gợi ý học liệu, thầy cô thiết kế bài học và truyền cảm hứng. Cần yêu trẻ và giỏi chuyên môn."},
    {name:"Kĩ sư AI",ai:80,human:90,txt:"Thiết kế, dạy và kiểm chứng hệ thống AI công bằng, an toàn. Cần Toán, Tin học và đạo đức nghề nghiệp."},
    {name:"Nghệ sĩ + AI",ai:60,human:92,txt:"AI gợi ý phác thảo, nghệ sĩ đạo diễn ý tưởng và cảm xúc. Cần gu thẩm mĩ và câu chuyện của riêng mình."}];
  var stage=h("div","stage");
  stage.appendChild(h("p",null,"<b>Nghề nghiệp cùng AI:</b> chọn một nghề tương lai, xem AI hỗ trợ phần nào và kĩ năng con người nào vẫn quý nhất."));
  var bAI=bar("AI hỗ trợ trong nghề (minh họa)");
  var bHuman=bar("Kĩ năng con người vẫn cần (minh họa)");
  var note=notice("","");
  var picked=false;
  function show(i){
    var j=jobs[i];
    bAI.set(j.ai,j.ai+"%"); bHuman.set(j.human,j.human+"%");
    note.className="notice good";
    note.innerHTML="<b>"+j.name+":</b> "+j.txt;
    if(picked&&ctx&&ctx.onDone)ctx.onDone();
  }
  var row=h("div","controls");
  row.appendChild(seg(jobs.map(function(j){return j.name;}),function(i){picked=true;show(i);}));
  stage.appendChild(row); stage.appendChild(bAI.el); stage.appendChild(bHuman.el);
  el.appendChild(stage); el.appendChild(note); show(0);
};
M.huyhieu=function(el,ctx){
  var roles=[
    {t:"Dạy AI",d:"Em đã dạy AI bằng dữ liệu tốt, đa dạng, gắn nhãn đúng"},
    {t:"Kiểm chứng AI",d:"Em đã thử AI bằng ví dụ mới và đối chiếu trước khi tin"},
    {t:"Ra lệnh cho AI",d:"Em đã viết prompt rõ vai – nhiệm vụ – định dạng và ghi công trung thực"}];
  var on=[false,false,false];
  var stage=h("div","stage");
  stage.style.textAlign="center";
  stage.appendChild(h("p",null,"<b>Lễ trao huy hiệu Người làm chủ AI.</b> Bấm xác nhận từng vai em đã hoàn thành trong dự án cuối để huy hiệu sáng dần."));
  var badge=h("div");
  function drawBadge(){
    var n=on.filter(Boolean).length;
    var fill=n===3?"var(--accent)":"var(--border)";
    var star=n===3?"#fbbf24":"var(--muted)";
    badge.innerHTML=
      '<svg viewBox="0 0 240 240" width="220" height="220" role="img" aria-label="Huy hiệu Người làm chủ AI">'+
      '<path d="M82 148 L58 224 L104 196 L120 226 L136 196 L182 224 L158 148" fill="'+fill+'" opacity="0.85"/>'+
      '<circle cx="120" cy="104" r="78" fill="none" stroke="'+fill+'" stroke-width="10"/>'+
      '<circle cx="120" cy="104" r="62" fill="var(--surface2)" stroke="var(--border)" stroke-width="2"/>'+
      '<path d="M120 58 L133 90 L167 92 L140 113 L149 147 L120 127 L91 147 L100 113 L73 92 L107 90 Z" fill="'+star+'"/>'+
      '<text x="120" y="182" text-anchor="middle" font-size="15" font-weight="800" fill="var(--muted)">'+n+' / 3 vai làm chủ</text></svg>';
  }
  var list=h("div","apps"); list.style.justifyContent="center";
  var st=stats([["—","Dạy AI"],["—","Kiểm chứng AI"],["—","Ra lệnh cho AI"]]);
  var note=notice("","Huy hiệu ghi nhận người chủ nhỏ <b>thông minh, tử tế, tỉnh táo</b> — không phải người để AI làm thay mọi việc.");
  function upd(){
    drawBadge();
    roles.forEach(function(r,i){ st.set(i,on[i]?"Hoàn thành":"Chưa xác nhận"); });
    if(on.every(Boolean)){
      note.className="notice good";
      note.innerHTML="<b>Chúc mừng Người làm chủ AI!</b> Em biết <b>dạy AI</b> bằng dữ liệu tốt, <b>kiểm chứng AI</b> trước khi tin, và <b>ra lệnh cho AI</b> rõ ràng, trung thực. Hành trình AIVERSE khép lại — hành trình sáng tạo của em mới bắt đầu.";
      if(ctx&&ctx.onDone)ctx.onDone();
    }else{
      note.className="notice";
      note.innerHTML="Đã xác nhận "+on.filter(Boolean).length+" / 3 vai. Hoàn thành đủ ba vai: dạy AI, kiểm chứng AI, ra lệnh cho AI.";
    }
  }
  roles.forEach(function(r,i){
    var b=h("button","appchip","<b>"+r.t+"</b><small>"+r.d+"</small>");
    b.addEventListener("click",function(){ on[i]=!on[i];
      b.className="appchip"+(on[i]?" on":""); upd(); });
    list.appendChild(b);
  });
  stage.appendChild(badge); stage.appendChild(list); stage.appendChild(st.el);
  el.appendChild(stage); el.appendChild(note); upd();
};

window.AI_MODELS=M;
})();
