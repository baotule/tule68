/* ALGOVERSE — mô hình tương tác giai đoạn 1 (offline file://, không fetch)
   Mọi mô hình chạy thuật toán thật trên dữ liệu thật, đếm bước từ chính quá trình chạy. */
(function(){
"use strict";
function h(tag,cls,html){ var e=document.createElement(tag); if(cls)e.className=cls; if(html!=null)e.innerHTML=html; return e; }
function fmt(n){ return Number(n).toLocaleString("vi-VN"); }
function stats(items){
  var el=h("div","readout"); var vals=[];
  items.forEach(function(it){ var s=h("div","stat"); var b=h("b",null,it[0]); var sp=h("span",null,it[1]);
    s.appendChild(b); s.appendChild(sp); el.appendChild(s); vals.push(b); });
  return {el:el,set:function(i,v){ vals[i].textContent=v; }};
}
function slider(label,min,max,val,step,unit){
  var wrap=h("div","ctl"); var lab=h("label",null,label); var inp=h("input"); inp.type="range";
  inp.min=min; inp.max=max; inp.value=val; inp.step=step||1;
  var out=h("output",null,val+(unit?" "+unit:""));
  inp.addEventListener("input",function(){ out.textContent=inp.value+(unit?" "+unit:""); });
  wrap.appendChild(lab); wrap.appendChild(inp); wrap.appendChild(out);
  return {wrap:wrap,input:inp,out:out};
}
function seg(options,onPick){
  var el=h("div","seg"); var btns=[];
  options.forEach(function(o,i){ var b=h("button",i===0?"on":"",o);
    b.addEventListener("click",function(){ btns.forEach(function(x){x.className="";}); b.className="on"; onPick(i); });
    btns.push(b); el.appendChild(b); });
  return el;
}
function notice(cls,html){ return h("div","notice "+(cls||""),html); }
function btnRow(list){ var r=h("div","btnrow"); list.forEach(function(b){ r.appendChild(b); }); return r; }
function mkBtn(label,cls,fn){ var b=h("button","btn "+(cls||""),label); b.addEventListener("click",fn); return b; }

/* cột số: arr, hi = chỉ số đang xét, done = chỉ số đã chốt */
function barsView(arr,hi,done){
  var max=Math.max.apply(null,arr.concat([1]));
  var wrap=h("div","alg-bars");
  arr.forEach(function(v,i){
    var col=h("div","alg-col"+(hi&&hi.indexOf(i)>=0?" hi":"")+(done&&done.indexOf(i)>=0?" done":""));
    var bar=h("div","alg-bar"); bar.style.height=Math.max(12,Math.round(v/max*150))+"px";
    col.appendChild(h("span","alg-val",String(v))); col.appendChild(bar);
    col.appendChild(h("span","alg-idx",String(i)));
    wrap.appendChild(col);
  });
  return wrap;
}
function chipsView(items,hi,done,dim){
  var wrap=h("div","alg-chips");
  items.forEach(function(v,i){
    wrap.appendChild(h("span","alg-chip"+(hi&&hi.indexOf(i)>=0?" hi":"")+
      (done&&done.indexOf(i)>=0?" done":"")+(dim&&dim.indexOf(i)>=0?" dim":""),String(v)));
  });
  return wrap;
}
function escSvg(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");}
function visualArray(items,hi,done,pointers,labels){
  var wrap=h("div","visual-array");
  items.forEach(function(v,i){
    var cell=h("div","visual-cell"+(hi&&hi.indexOf(i)>=0?" hi":"")+(done&&done.indexOf(i)>=0?" done":""));
    var ptr=[];if(pointers)Object.keys(pointers).forEach(function(k){if(pointers[k]===i)ptr.push(k);});
    cell.appendChild(h("span","visual-ptr",ptr.length?ptr.join(" · ")+" ↓":" "));
    cell.appendChild(h("b",null,escSvg(v)));
    cell.appendChild(h("span","visual-index",escSvg(labels&&labels[i]!=null?labels[i]:"vị trí "+i)));
    wrap.appendChild(cell);
  });
  return wrap;
}
function visualTable(head,rows,hi){
  var wrap=h("div","visual-table-wrap"),t=h("table","alg-table visual-table"),html="";
  if(head)html+="<tr>"+head.map(function(x){return "<th>"+escSvg(x)+"</th>";}).join("")+"</tr>";
  rows.forEach(function(r,i){html+="<tr>"+r.map(function(x){return "<td class='"+(hi&&hi.indexOf(i)>=0?"hi":"")+"'>"+escSvg(x)+"</td>";}).join("")+"</tr>";});
  t.innerHTML=html;wrap.appendChild(t);return wrap;
}
function visualStack(items,hi){
  var wrap=h("div","visual-stack");wrap.appendChild(h("div","visual-stack-top","đỉnh ngăn xếp ↓"));
  items.slice().reverse().forEach(function(v,ri){var i=items.length-1-ri;
    wrap.appendChild(h("div","visual-stack-item"+(hi&&hi.indexOf(i)>=0?" hi":""),escSvg(v)));});
  wrap.appendChild(h("div","visual-stack-base","đáy"));return wrap;
}
function visualGraph(nodes,edges,opt){
  opt=opt||{};var pos={};nodes.forEach(function(n){pos[n.id]=n;});
  function set(list){var o={};(list||[]).forEach(function(e){o[e[0]+"|"+e[1]]=1;o[e[1]+"|"+e[0]]=1;});return o;}
  var path={},sel=set(opt.selectedEdges),act=set(opt.activeEdges),rej=set(opt.rejectedEdges),cong=set(opt.congestedEdges);
  if(opt.path)for(var i=0;i<opt.path.length-1;i++){path[opt.path[i]+"|"+opt.path[i+1]]=1;path[opt.path[i+1]+"|"+opt.path[i]]=1;}
  var s="<svg viewBox='"+(opt.viewBox||"0 0 620 350")+"' class='frame-graph' role='img' aria-label='"+escSvg(opt.label||"Đồ thị")+"'>";
  edges.forEach(function(e){var a=pos[e[0]],b=pos[e[1]],key=e[0]+"|"+e[1];
    var cls=cong[key]?"congested":rej[key]?"rejected":path[key]?"path":sel[key]?"selected":act[key]?"active":"";
    s+="<line class='"+cls+"' x1='"+a.x+"' y1='"+a.y+"' x2='"+b.x+"' y2='"+b.y+"'/>";
    if(e[2]!=null){var mx=(a.x+b.x)/2,my=(a.y+b.y)/2,_dx=b.x-a.x,_dy=b.y-a.y,_len=Math.hypot(_dx,_dy)||1,_nx=-_dy/_len,_ny=_dx/_len;if(_ny>0){_nx=-_nx;_ny=-_ny}mx+=_nx*16;my+=_ny*16;
      s+="<circle class='weight-badge "+cls+"' cx='"+mx+"' cy='"+my+"' r='15'/><text class='w "+cls+"' x='"+mx+"' y='"+(my+6)+"' text-anchor='middle'>"+escSvg(e[2])+"</text>";}
    if(cong[key])s+="<text class='congested-label' x='"+((a.x+b.x)/2)+"' y='"+((a.y+b.y)/2+34)+"' text-anchor='middle'>tắc đường</text>";});
  nodes.forEach(function(n){
    var done=opt.done&&opt.done.indexOf(n.id)>=0,hi=opt.hi&&opt.hi.indexOf(n.id)>=0,current=opt.current===n.id;
    var cls=done?"done":hi||current?"hi":"";
    var sub=opt.sub&&opt.sub[n.id]!=null?String(opt.sub[n.id]):"";
    if(current)s+="<circle cx='"+n.x+"' cy='"+n.y+"' r='38' style='fill:none;stroke:#2563eb;stroke-width:4;stroke-dasharray:7 6'/>";
    s+="<circle class='"+cls+"' cx='"+n.x+"' cy='"+n.y+"' r='29'/>"+
      "<text class='"+(String(n.short||n.id).length>4?"node-long":"")+"' x='"+n.x+"' y='"+(n.y+(sub?-1:7))+"' text-anchor='middle'"+(String(n.short||n.id).length>4?" textLength='52' lengthAdjust='spacingAndGlyphs'":"")+">"+escSvg(n.short||n.id)+"</text>"+
      (sub?"<text class='node-sub "+cls+"' x='"+n.x+"' y='"+(n.y+17)+"' text-anchor='middle'>"+escSvg(sub)+"</text>":"")+
      ((n.name&&n.name!==n.id)?"<text class='node-name' x='"+n.x+"' y='"+(n.y+47)+"' text-anchor='middle'>"+escSvg(n.name)+"</text>":"");});
  var wrap=h("div","visual-wrap");wrap.innerHTML=s+"</svg>";
  if(opt.legend)wrap.appendChild(h("p","visual-legend",escSvg(opt.legend)));
  return wrap;
}
function visualTree(nodes,edges,opt){
  opt=opt||{};var pos={};nodes.forEach(function(n){pos[n.id]=n;});
  var active={};(opt.activeEdges||[]).forEach(function(e){active[e[0]+"|"+e[1]]=1;active[e[1]+"|"+e[0]]=1;});
  var s="<svg viewBox='"+(opt.viewBox||"0 0 620 330")+"' class='frame-tree' role='img' aria-label='"+escSvg(opt.label||"Cây")+"'>";
  edges.forEach(function(e){var a=pos[e[0]],b=pos[e[1]];if(!a||!b)return;
    s+="<line class='tree-edge "+(active[e[0]+"|"+e[1]]?"active":"")+"' x1='"+a.x+"' y1='"+a.y+"' x2='"+b.x+"' y2='"+b.y+"'/>";
    if(e[2])s+="<text class='tree-edge-label' x='"+((a.x+b.x)/2)+"' y='"+((a.y+b.y)/2-5)+"' text-anchor='middle'>"+escSvg(e[2])+"</text>";});
  nodes.forEach(function(n){var w=n.w||118,cls=opt.done&&opt.done.indexOf(n.id)>=0?"done":opt.hi&&opt.hi.indexOf(n.id)>=0?"hi":"";
    s+="<rect class='tree-node "+cls+"' x='"+(n.x-w/2)+"' y='"+(n.y-25)+"' width='"+w+"' height='50' rx='16'/>"+
      "<text class='tree-text' x='"+n.x+"' y='"+(n.y+6)+"' text-anchor='middle'>"+escSvg(n.label)+"</text>";});
  var wrap=h("div","visual-wrap");wrap.innerHTML=s+"</svg>";return wrap;
}
/* trình phát từng bước: events[{msg,render(stage)}] */
function player(events,ctx){
  var stage=h("div","stage"); var msg=h("p","alg-msg"); var counter=h("span","pill step-counter");
  var i=0,timer=null;
  function show(){
    stage.innerHTML=""; events[i].render(stage); msg.innerHTML=events[i].msg;
    counter.textContent="Bước "+(i+1)+" / "+events.length;
    if(i===events.length-1&&ctx&&ctx.onDone)ctx.onDone();
  }
  function stop(){ if(timer){ clearInterval(timer); timer=null; playBtn.textContent="▶ Chạy tự động"; } }
  var prev=mkBtn("← Bước trước","",function(){ stop(); if(i>0){i--;show();} });
  var next=mkBtn("Bước tiếp →","primary",function(){ stop(); if(i<events.length-1){i++;show();} });
  var playBtn=mkBtn("▶ Chạy tự động","",function(){
    if(timer){ stop(); return; }
    if(i>=events.length-1)i=0;
    playBtn.textContent="⏸ Dừng";
    timer=setInterval(function(){ if(i<events.length-1){i++;show();} else stop(); },900);
  });
  var reset=mkBtn("↺ Từ đầu","",function(){ stop(); i=0; show(); });
  var wrap=h("div");
  wrap.appendChild(stage); wrap.appendChild(msg);
  var row=btnRow([prev,next,playBtn,reset]); row.appendChild(counter);
  wrap.appendChild(row); show();
  return wrap;
}
function sortEvents(kind,arr0){
  var a=arr0.slice(),ev=[],cmp=0,swp=0;
  function snap(msg,hi,done){ var c=a.slice(),cc=cmp,ss=swp;
    ev.push({msg:msg+"<br><b>So sánh: "+cc+" · Đổi chỗ/gán: "+ss+"</b>",
      render:function(st){ st.appendChild(barsView(c,hi||[],done||[])); }}); }
  snap("Hình A — dãy ban đầu chưa sắp xếp: ["+a.join(", ")+"].",[],[]);
  if(kind==="bubble"){
    for(var end=a.length-1;end>0;end--){
      for(var j=0;j<end;j++){ cmp++;
        if(a[j]>a[j+1]){ var t=a[j];a[j]=a[j+1];a[j+1]=t;swp++;
          snap("So sánh "+a[j+1]+" và "+a[j]+": số lớn hơn phải sang phải → đổi chỗ.",[j,j+1],range(end+1,a.length));
        } else snap("So sánh "+a[j]+" và "+a[j+1]+": đúng thứ tự, giữ nguyên.",[j,j+1],range(end+1,a.length));
      }
      snap("Hết một lượt: số lớn nhất còn lại đã nổi về cuối dãy.",[end],range(end,a.length));
    }
  } else if(kind==="selection"){
    for(var s=0;s<a.length-1;s++){
      var m=s;
      for(var k=s+1;k<a.length;k++){ cmp++;
        if(a[k]<a[m])m=k;
        snap("Quét tìm số nhỏ nhất: đang giữ ứng viên "+a[m]+" (vị trí "+m+"), vừa xét "+a[k]+".",[m,k],range(0,s));
      }
      if(m!==s){ var t2=a[s];a[s]=a[m];a[m]=t2;swp++; }
      snap("Chốt số nhỏ nhất "+a[s]+" vào vị trí "+s+".",[s],range(0,s+1));
    }
  } else if(kind==="insertion"){
    for(var p=1;p<a.length;p++){
      var key=a[p],q=p-1;
      snap("Cầm thẻ "+key+" lên, phần bên trái đã có thứ tự.",[p],range(0,p));
      while(q>=0){ cmp++;
        if(a[q]>key){ a[q+1]=a[q]; swp++; q--;
          snap(key+" nhỏ hơn số bên trái → dịch số đó sang phải một ô.",[q+1],[]);
        } else break;
      }
      a[q+1]=key;
      snap("Chèn "+key+" vào đúng khe ở vị trí "+(q+1)+".",[q+1],range(0,p+1));
    }
  }
  snap("Hình Z — dãy đã tăng dần: ["+a.join(", ")+"].",[],range(0,a.length));
  return {events:ev,cmp:cmp,swp:swp};
}
function range(a,b){ var r=[]; for(var i=a;i<b;i++)r.push(i); return r; }
function mergeCount(arr){
  var cmp=0;
  function ms(a){ if(a.length<=1)return a;
    var mid=a.length>>1,L=ms(a.slice(0,mid)),R=ms(a.slice(mid)),out=[],i=0,j=0;
    while(i<L.length&&j<R.length){ cmp++; out.push(L[i]<=R[j]?L[i++]:R[j++]); }
    return out.concat(L.slice(i)).concat(R.slice(j)); }
  return {sorted:ms(arr.slice()),cmp:cmp};
}
function bubbleCount(arr){
  var a=arr.slice(),cmp=0,swp=0;
  for(var end=a.length-1;end>0;end--)for(var j=0;j<end;j++){ cmp++;
    if(a[j]>a[j+1]){ var t=a[j];a[j]=a[j+1];a[j+1]=t;swp++; } }
  return {sorted:a,cmp:cmp,swp:swp};
}

var M={};

/* 1.1 Bài toán và bước đi — xếp đúng thứ tự các bước */
M.stepsOrder=function(el,ctx){
  var steps=["Cho nước vào cốc","Cho đá vào cốc","Rót nước cam","Khuấy đều","Cắm ống hút"];
  var shuffled=[2,0,4,1,3],next=0,mistakes=0;
  var stage=h("div","stage"); var st=stats([["0 / 5","Bước đã xếp đúng"],["0","Lần chọn chưa đúng"]]);
  var note=notice("","Bấm các thẻ theo đúng thứ tự làm một cốc nước cam. Thuật toán là dãy bước rõ ràng, đúng thứ tự, làm được và kết thúc được.");
  function render(){
    stage.innerHTML="";
    var doneRow=h("div","alg-chips");
    for(var i=0;i<next;i++)doneRow.appendChild(h("span","alg-chip done",(i+1)+". "+steps[i]));
    if(next===0)doneRow.appendChild(h("span","alg-chip dim","Chưa có bước nào"));
    stage.appendChild(h("p",null,"<b>Thuật toán đang xây:</b>")); stage.appendChild(doneRow);
    stage.appendChild(h("p",null,"<b>Chọn bước tiếp theo:</b>"));
    var pool=h("div","alg-chips");
    shuffled.forEach(function(si){
      if(si<next)return;
      var b=h("button","alg-chip pick",steps[si]);
      b.addEventListener("click",function(){
        if(si===next){ next++; if(next===steps.length){ note.className="notice good";
          note.innerHTML="<b>Hoàn thành!</b> Đổi thứ tự hai bước bất kì, kết quả có thể hỏng — thứ tự là một phần của thuật toán.";
          if(ctx.onDone)ctx.onDone(); } }
        else { mistakes++; note.className="notice warn";
          note.innerHTML="Bước đó chưa làm được lúc này. Hãy tự hỏi: <b>điều kiện để làm bước này đã có chưa?</b>"; }
        st.set(0,next+" / 5"); st.set(1,String(mistakes)); render();
      });
      pool.appendChild(b);
    });
    stage.appendChild(pool);
  }
  render(); el.appendChild(stage); el.appendChild(st.el); el.appendChild(note);
  el.appendChild(btnRow([mkBtn("↺ Làm lại","",function(){ next=0;mistakes=0;st.set(0,"0 / 5");st.set(1,"0");
    note.className="notice"; note.textContent="Bấm các thẻ theo đúng thứ tự làm một cốc nước cam."; render(); })]));
};

/* 1.2 Điều kiện rẽ nhánh */
M.branch=function(el,ctx){
  var stage=h("div","stage"); var s=slider("Điểm của em",0,10,9,0.5,"điểm");
  var st=stats([["—","Nhánh được chọn"],["1","Số điều kiện đã xét"]]);
  function render(){
    var d=+s.input.value;
    var path=d>=8?"Giỏi":d>=6.5?"Khá":"Đạt";
    var boxes=["Điểm ≥ 8?","Điểm ≥ 6,5?","Giỏi","Khá","Đạt"];
    var hi=d>=8?[0,2]:d>=6.5?[0,1,3]:[0,1,4];
    stage.innerHTML="";
    stage.appendChild(h("p",null,"Máy tính xét điều kiện từ trên xuống, gặp nhánh đúng đầu tiên thì đi theo nhánh đó."));
    stage.appendChild(visualTree([
      {id:"d1",label:"Điểm ≥ 8 ?",x:310,y:42,w:170},
      {id:"gioi",label:"Giỏi",x:130,y:145,w:120},
      {id:"d2",label:"Điểm ≥ 6,5 ?",x:430,y:145,w:180},
      {id:"kha",label:"Khá",x:340,y:250,w:110},
      {id:"dat",label:"Đạt",x:525,y:250,w:110}
    ],[["d1","gioi","đúng"],["d1","d2","sai"],["d2","kha","đúng"],["d2","dat","sai"]],{
      viewBox:"0 0 620 300",label:"Sơ đồ rẽ nhánh xếp loại",
      hi:d>=8?["d1","gioi"]:d>=6.5?["d1","d2","kha"]:["d1","d2","dat"],
      activeEdges:d>=8?[["d1","gioi"]]:d>=6.5?[["d1","d2"],["d2","kha"]]:[["d1","d2"],["d2","dat"]]
    }));
    st.set(0,path); st.set(1,d>=8?"1":"2");
    if(ctx.onDone)ctx.onDone();
  }
  s.input.addEventListener("input",render);
  el.appendChild(stage); el.appendChild(s.wrap); el.appendChild(st.el);
  el.appendChild(notice("","Kéo điểm qua các mốc 6,5 và 8: chỉ <b>một</b> nhánh chạy, các nhánh còn lại bị bỏ qua. Thứ tự xét điều kiện quyết định kết quả."));
  render();
};

/* 1.3 Vòng lặp — bài mẫu 1+2+4+...+512 của thầy */
M.loopGeo=function(el,ctx){
  var stage=h("div","stage");
  var s=slider("Số cuối a (gấp đôi dần)",3,10,10,1,"");
  var st=stats([["—","Tổng S"],["—","2S"],["—","2S − S"]]);
  function render(){
    var n=+s.input.value,terms=[],v=1;
    for(var i=0;i<n;i++){ terms.push(v); v*=2; }
    var a=terms[terms.length-1],S=terms.reduce(function(x,y){return x+y;},0);
    s.out.textContent="a = "+fmt(a)+" ("+n+" số)";
    stage.innerHTML="";
    stage.appendChild(h("p",null,"<b>S = "+terms.map(fmt).join(" + ")+"</b>"));
    var blocks=h("div","alg-blocks");
    terms.forEach(function(t){ var b=h("span","alg-block",fmt(t));
      b.style.flexGrow=String(Math.max(1,Math.round(Math.log2(t)+1))); blocks.appendChild(b); });
    var gap=h("span","alg-block gap","+1"); blocks.appendChild(gap);
    stage.appendChild(blocks);
    stage.appendChild(h("p",null,"Các khối lấp đầy một thanh dài "+fmt(2*a)+", chỉ còn thiếu đúng <b>1</b> ở cuối. Vậy S = "+fmt(2*a)+" − 1 = <b>"+fmt(S)+"</b>."));
    st.set(0,fmt(S)); st.set(1,fmt(2*S)); st.set(2,fmt(2*S-S));
    if(ctx.onDone)ctx.onDone();
  }
  var proof=notice("good","");
  function renderProof(){
    var n=+s.input.value,a=Math.pow(2,n-1),S=2*a-1;
    proof.innerHTML="<b>Chứng minh:</b> 2S = 2 + 4 + … + "+fmt(2*a)+" nên 2S − S = "+fmt(2*a)+" − 1 = "+fmt(S)+
      ". Theo số cuối a = "+fmt(a)+": <b>S = 2a − 1</b>. Theo số lượng n = "+n+" số hạng: <b>S = 2<sup>n</sup> − 1</b>. Kéo thanh trượt để kiểm chứng với a khác.";
  }
  s.input.addEventListener("input",renderProof);
  el.appendChild(stage); el.appendChild(s.wrap); el.appendChild(st.el);
  el.appendChild(proof);
  render(); renderProof();
};

/* 1.4 Biến và bộ nhớ tạm — đổi chỗ hai biến */
M.swapVar=function(el,ctx){
  var state={a:7,b:3,t:null},step=0;
  var stage=h("div","stage"); var note=notice("","Đổi chỗ a và b mà không làm mất giá trị nào. Cần một hộp tạm temp.");
  function boxes(){
    return chipsView(["a = "+(state.a==null?"?":state.a),"b = "+(state.b==null?"?":state.b),
      "temp = "+(state.t==null?"trống":state.t)],[step===0?0:step===1?1:2],[]);
  }
  function render(){ stage.innerHTML=""; stage.appendChild(boxes()); }
  var seq=[
    ["temp = a",function(){ state.t=state.a; },"Cất giá trị của a vào hộp tạm."],
    ["a = b",function(){ state.a=state.b; },"Giờ a nhận giá trị của b, không sợ mất 7 vì đã cất ở temp."],
    ["b = temp",function(){ state.b=state.t; state.t=null; },"b nhận lại 7 từ hộp tạm. Đổi chỗ xong: a = 3, b = 7."]
  ];
  var btns=seq.map(function(it,i){
    return mkBtn((i+1)+". "+it[0],"",function(){
      if(i!==step){ note.className="notice warn";
        note.innerHTML="Chưa tới bước này. Làm sai thứ tự sẽ ghi đè mất giá trị — thử nút <b>Không dùng temp</b> để thấy hậu quả."; return; }
      it[1](); step++; render();
      note.className="notice"+(step===3?" good":""); note.innerHTML=it[2];
      if(step===3&&ctx.onDone)ctx.onDone();
    });
  });
  var bad=mkBtn("Thử không dùng temp: a = b rồi b = a","",function(){
    state={a:3,b:3,t:null}; step=3; render();
    note.className="notice bad";
    note.innerHTML="<b>Mất số 7 rồi!</b> a = b ghi đè 7 bằng 3, sau đó b = a chỉ chép lại 3. Biến là hộp chứa: ghi đè là mất giá trị cũ.";
  });
  var reset=mkBtn("↺ Từ đầu","",function(){ state={a:7,b:3,t:null}; step=0; render();
    note.className="notice"; note.textContent="Đổi chỗ a và b mà không làm mất giá trị nào. Cần một hộp tạm temp."; });
  render(); el.appendChild(stage); el.appendChild(btnRow(btns.concat([bad,reset]))); el.appendChild(note);
};

/* 1.5 Hàm — việc nhỏ dùng lại */
M.funcReuse=function(el,ctx){
  var stage=h("div","stage"); var calls=0;
  var s=slider("Rộng tấm 2 (dài 4)",1,10,6,1,"cm");
  var st=stats([["15 cm²","dien_tich(5, 3)"],["—","dien_tich(4, rộng)"],["—","Tổng hai tấm"]]);
  function render(){
    var r=+s.input.value; calls++;
    stage.innerHTML="";
    stage.appendChild(visualTree([
      {id:"fn",label:"dien_tich(dai, rong)",x:310,y:42,w:260},
      {id:"a",label:"5 × 3 = 15 cm²",x:155,y:150,w:220},
      {id:"b",label:"4 × "+r+" = "+(4*r)+" cm²",x:465,y:150,w:220},
      {id:"sum",label:"Tổng "+(15+4*r)+" cm²",x:310,y:255,w:220}
    ],[["fn","a","gọi lần 1"],["fn","b","gọi lần 2"],["a","sum"],["b","sum"]],{viewBox:"0 0 620 305",hi:["fn","a","b","sum"],activeEdges:[["fn","a"],["fn","b"],["a","sum"],["b","sum"]],label:"Sơ đồ gọi hàm diện tích"}));
    stage.appendChild(h("p",null,"Cùng một hàm <b>dien_tich(dai, rong) = dai × rong</b> được gọi hai lần với số khác nhau. Kéo rộng tấm 2: chỉ số đưa vào đổi, công thức viết một lần."));
    st.set(1,(4*r)+" cm²"); st.set(2,(15+4*r)+" cm²");
    if(calls>=3&&ctx.onDone)ctx.onDone();
  }
  s.input.addEventListener("input",render);
  el.appendChild(stage); el.appendChild(s.wrap); el.appendChild(st.el);
  el.appendChild(notice("","Hàm đóng gói một việc nhỏ thành tên gọi: <b>đưa vào → xử lí → trả về</b>. Sửa công thức một chỗ, mọi nơi gọi hàm đều đúng theo."));
  render();
};

/* 1.6 Gỡ lỗi từng bước */
M.debugStep=function(el,ctx){
  var lines=["diem1 = 6","diem2 = 9","diem3 = 12","tong = diem1 + diem2 + diem3","trung_binh = tong / 2","print(trung_binh)"];
  var trace=[["diem1 = 6",6],["diem2 = 9",9],["diem3 = 12",12],["tong = 6 + 9 + 12 = 27",27],
    ["trung_binh = 27 / 2 = 13,5",13.5],["In ra 13,5 — vô lí, vượt điểm cao nhất 12!",13.5]];
  var i=0,fixed=false;
  var stage=h("div","stage"); var note=notice("","Bài toán: điểm trung bình của 6, 9, 12 phải là 9. Chương trình in ra 13,5. Chạy từng bước để tìm chỗ sai.");
  function render(){
    stage.innerHTML="";
    var code=h("pre","alg-code",lines.map(function(l,j){
      return (j===i?"▶ ":"  ")+l.replace(/</g,"&lt;");
    }).join("\n"));
    stage.appendChild(code);
    stage.appendChild(h("p",null,"<b>Bước "+(i+1)+"/"+trace.length+":</b> "+trace[i][0]));
  }
  var next=mkBtn("Chạy bước tiếp →","primary",function(){ if(i<trace.length-1){i++;render();}
    if(i===trace.length-1)note.innerHTML="Tổng 27 đúng, nhưng chia cho <b>2</b> trong khi có <b>3</b> điểm. Kiểm tra tính hợp lí: trung bình không thể vượt điểm cao nhất."; });
  var fix=mkBtn("Sửa: tong / 3","",function(){
    if(fixed)return; fixed=true; lines[4]="trung_binh = tong / 3";
    trace[4]=["trung_binh = 27 / 3 = 9",9]; trace[5]=["In ra 9 — đúng bài toán",9];
    i=trace.length-1; render();
    note.className="notice good";
    note.innerHTML="<b>Đã sửa:</b> chia cho đúng số lượng điểm là 3, trung bình = 9. Gỡ lỗi là so sánh <b>kết quả mong đợi</b> với <b>kết quả thật</b> từng bước.";
    if(ctx.onDone)ctx.onDone();
  });
  var reset=mkBtn("↺ Từ đầu","",function(){ i=0; render(); });
  render(); el.appendChild(stage); el.appendChild(btnRow([next,fix,reset])); el.appendChild(note);
};

/* 2.1–2.3 trình phát sắp xếp */
function sortModel(kind){
  return function(el,ctx){
    var arr=[5,2,8,1,7,3,6,4];
    var r=sortEvents(kind,arr);
    el.appendChild(player(r.events,ctx));
    el.appendChild(notice("","Dãy mẫu ["+arr.join(", ")+"] — thuật toán chạy thật đếm được <b>"+r.cmp+
      " lần so sánh</b> và <b>"+r.swp+" lần đổi chỗ/gán</b>. Bấm từng bước để thấy vì sao."));
  };
}
M.bubble=sortModel("bubble");
M.selection=sortModel("selection");
M.insertion=sortModel("insertion");

/* 2.4 Trộn hai nửa */
M.mergeSort=function(el,ctx){
  var arr=[5,2,8,1,7,3,6,4],ev=[],cmp=0;
  function snap(msg,groups,hi){
    var g=groups.map(function(x){return x.slice();});
    ev.push({msg:msg,render:function(st){
      var row=h("div","alg-groups");
      g.forEach(function(gr,gi){ var c=h("div","alg-group"+(hi&&hi.indexOf(gi)>=0?" hi":""));
        gr.forEach(function(v){ c.appendChild(h("span","alg-chip",String(v))); }); row.appendChild(c); });
      st.appendChild(row);
    }});
  }
  snap("Hình A — dãy ban đầu, sắp xếp bằng cách chia nhỏ rồi trộn.",[arr],[]);
  var level=[arr];
  while(level.some(function(g){return g.length>1;})){
    var next=[];
    level.forEach(function(g){ if(g.length<=1){next.push(g);} else {
      var m=g.length>>1; next.push(g.slice(0,m)); next.push(g.slice(m)); } });
    level=next;
    snap("Chia đôi tiếp: mỗi nhóm nhỏ dần tới khi chỉ còn 1 phần tử — nhóm 1 phần tử tự nó đã có thứ tự.",
      level,range(0,level.length));
  }
  while(level.length>1){
    var merged=[];
    for(var i=0;i<level.length;i+=2){
      if(i+1>=level.length){ merged.push(level[i]); break; }
      var L=level[i],R=level[i+1],out=[],x=0,y=0;
      while(x<L.length&&y<R.length){ cmp++; out.push(L[x]<=R[y]?L[x++]:R[y++]); }
      merged.push(out.concat(L.slice(x)).concat(R.slice(y)));
    }
    level=merged;
    snap("Trộn các cặp nhóm đã có thứ tự: luôn lấy phần tử đầu nhỏ hơn. Đã so sánh "+cmp+" lần.",
      level,range(0,level.length));
  }
  snap("Hình Z — ["+level[0].join(", ")+"] với <b>"+cmp+" lần so sánh</b>, ít hơn hẳn nổi bọt (28 lần) trên cùng dãy.",level,[0]);
  el.appendChild(player(ev,ctx));
  el.appendChild(notice("","Chia để trị: bài lớn khó, chia thành bài nhỏ dễ, rồi ghép đáp án. Mỗi tầng trộn xét mỗi phần tử một lần, số tầng là log<sub>2</sub>n."));
};

/* 2.5 Chia trục nhanh */
M.quickSort=function(el,ctx){
  var arr=[5,2,8,1,7,3,6,4],ev=[],cmp=0;
  function snap(msg,a,hi,done){ var c=a.slice();
    ev.push({msg:msg,render:function(st){ st.appendChild(barsView(c,hi||[],done||[])); }}); }
  snap("Hình A — chọn phần tử cuối (4) làm trục (pivot).",arr,[7],[]);
  function qs(a,lo,hi){
    if(lo>=hi)return;
    var pivot=a[hi],i=lo;
    for(var j=lo;j<hi;j++){ cmp++;
      if(a[j]<pivot){ var t=a[i];a[i]=a[j];a[j]=t;i++; }
    }
    var t2=a[i];a[i]=a[hi];a[hi]=t2;
    snap("Chia quanh trục "+pivot+": bên trái toàn số nhỏ hơn, bên phải toàn số lớn hơn. Trục đã về đúng vị trí cuối cùng "+i+". Đã so sánh "+cmp+" lần.",
      a,[i],range(0,lo).concat([i]));
    qs(a,lo,i-1); qs(a,i+1,hi);
  }
  var work=arr.slice(); qs(work,0,work.length-1);
  snap("Hình Z — ["+work.join(", ")+"] với <b>"+cmp+" lần so sánh</b>. Mỗi lần chia, trục về đúng chỗ và không phải xét lại nữa.",work,[],range(0,8));
  el.appendChild(player(ev,ctx));
  el.appendChild(notice("warn","Trục chọn xấu (luôn là số lớn nhất/nhỏ nhất) làm một bên rỗng: thuật toán chậm như nổi bọt. Chọn trục tốt là cả nghệ thuật."));
};

/* 2.6 Đua sắp xếp */
M.raceSort=function(el,ctx){
  var stage=h("div","stage"); var s=slider("Độ dài dãy",8,40,16,2,"phần tử");
  var st=stats([["—","Nổi bọt: so sánh"],["—","Trộn: so sánh"],["—","Trộn nhanh hơn"]]);
  function render(){
    var n=+s.input.value,arr=[],seed=7;
    for(var i=0;i<n;i++){ seed=(seed*37+11)%97; arr.push(seed%50+1); }
    var b=bubbleCount(arr),m=mergeCount(arr);
    stage.innerHTML="";
    stage.appendChild(h("p",null,"Cùng một dãy "+n+" số ngẫu nhiên cố định, hai thuật toán chạy thật và đếm so sánh:"));
    var max=Math.max(b.cmp,m.cmp);
    [["Nổi bọt O(n²)",b.cmp,"#e11d48"],["Trộn O(n log n)",m.cmp,"#0e9f6e"]].forEach(function(r){
      var row=h("div","alg-race");
      row.appendChild(h("span",null,r[0]));
      var track=h("div","alg-track"); var fill=h("i");
      fill.style.width=Math.max(3,Math.round(r[1]/max*100))+"%"; fill.style.background=r[2];
      track.appendChild(fill); row.appendChild(track);
      row.appendChild(h("b",null,fmt(r[1])+" lần"));
      stage.appendChild(row);
    });
    st.set(0,fmt(b.cmp)); st.set(1,fmt(m.cmp));
    st.set(2,(b.cmp/Math.max(1,m.cmp)).toFixed(1)+" lần");
    if(ctx.onDone)ctx.onDone();
  }
  s.input.addEventListener("input",render);
  el.appendChild(stage); el.appendChild(s.wrap); el.appendChild(st.el);
  el.appendChild(notice("","Kéo độ dài dãy lớn lên: khoảng cách giãn ra rất nhanh. Đó là ý nghĩa của độ phức tạp — chi phí lớn lên theo dữ liệu thế nào."));
  render();
};

/* 3.1 Tìm tuần tự */
M.linearSearch=function(el,ctx){
  var arr=[14,27,8,35,19,42,11,30],target=42,i=-1,done=false;
  var stage=h("div","stage"); var note=notice("","Tìm số "+target+" trong dãy chưa sắp xếp. Cách duy nhất chắc chắn: xét từng phần tử từ đầu.");
  function render(){
    stage.innerHTML="";
    stage.appendChild(chipsView(arr,i>=0?[i]:[],done?[i]:[],i>0?range(0,i):[]));
    stage.appendChild(h("p",null,i<0?"Chưa xét phần tử nào.":"Đã xét "+(i+1)+" phần tử"+(done?" — tìm thấy "+target+" ở vị trí "+i+"!":" — chưa thấy "+target+".")));
  }
  var next=mkBtn("Xét phần tử tiếp →","primary",function(){
    if(done)return; i++;
    if(arr[i]===target){ done=true; note.className="notice good";
      note.innerHTML="<b>Tìm thấy sau "+(i+1)+" lần xét.</b> Xấu nhất phải xét cả "+arr.length+" phần tử — chi phí O(n).";
      if(ctx.onDone)ctx.onDone(); }
    render();
  });
  var reset=mkBtn("↺ Tìm lại","",function(){ i=-1;done=false;render();
    note.className="notice"; note.textContent="Tìm số "+target+" trong dãy chưa sắp xếp."; });
  render(); el.appendChild(stage); el.appendChild(btnRow([next,reset])); el.appendChild(note);
};

/* 3.2 Tìm kiếm nhị phân — đoán số 1..100 */
M.binarySearch=function(el,ctx){
  var lo=1,hi=100,target=73,steps=0,done=false;
  var stage=h("div","stage"); var note=notice("","Đoán số bí mật từ 1 đến 100. Mỗi lần đoán ở giữa khoảng còn lại để loại bỏ một nửa.");
  function render(){
    var mid=(lo+hi)>>1;
    stage.innerHTML="";
    var bar=h("div","alg-interval");
    var fill=h("i"); fill.style.left=((lo-1))+"%"; fill.style.width=(hi-lo+1)+"%";
    bar.appendChild(fill); stage.appendChild(bar);
    stage.appendChild(h("p",null,"Khoảng còn lại: <b>"+lo+" … "+hi+"</b> ("+(hi-lo+1)+" số) · Số giữa: <b>"+mid+"</b> · Đã đoán "+steps+" lần"));
  }
  var guess=mkBtn("Đoán số giữa","primary",function(){
    if(done)return; var mid=(lo+hi)>>1; steps++;
    if(mid===target){ done=true; lo=hi=mid; render();
      note.className="notice good";
      note.innerHTML="<b>Đúng số "+target+" sau "+steps+" lần đoán!</b> 100 số mà tối đa chỉ cần ⌈log<sub>2</sub>101⌉ = 7 lần, vì mỗi lần loại một nửa.";
      if(ctx.onDone)ctx.onDone(); return; }
    if(mid<target){ note.innerHTML=mid+" nhỏ hơn số bí mật → bỏ nửa trái, còn "+(mid+1)+"…"+hi+"."; lo=mid+1; }
    else { note.innerHTML=mid+" lớn hơn số bí mật → bỏ nửa phải, còn "+lo+"…"+(mid-1)+"."; hi=mid-1; }
    render();
  });
  var reset=mkBtn("↺ Chơi lại","",function(){ lo=1;hi=100;steps=0;done=false;render();
    note.className="notice"; note.textContent="Đoán số bí mật từ 1 đến 100."; });
  render(); el.appendChild(stage); el.appendChild(btnRow([guess,reset])); el.appendChild(note);
  el.appendChild(notice("warn","Điều kiện sống còn: dãy phải <b>đã sắp xếp</b>. Chưa sắp xếp thì loại một nửa có thể loại mất đáp án."));
};

/* 3.3 Bảng băm */
M.hashTable=function(el,ctx){
  var size=7,buckets=[],inserted=[];
  for(var i=0;i<size;i++)buckets.push([]);
  var keys=[12,19,8,26,15];
  var stage=h("div","stage"); var note=notice("","Hàm băm h(k) = k mod 7 cho địa chỉ ngăn chứa. Bấm để cất từng khóa vào bảng.");
  function render(){
    stage.innerHTML="";
    var grid=h("div","alg-buckets");
    buckets.forEach(function(b,bi){
      var cell=h("div","alg-bucket"+(b.length>1?" clash":""));
      cell.appendChild(h("b",null,"Ngăn "+bi));
      cell.appendChild(h("span",null,b.length?b.join(" → "):"trống"));
      grid.appendChild(cell);
    });
    stage.appendChild(grid);
  }
  var next=mkBtn("Cất khóa tiếp theo","primary",function(){
    if(inserted.length>=keys.length)return;
    var k=keys[inserted.length],addr=k%size;
    var clash=buckets[addr].length>0;
    buckets[addr].push(k); inserted.push(k); render();
    note.className="notice"+(clash?" warn":"");
    note.innerHTML="h("+k+") = "+k+" mod 7 = <b>"+addr+"</b> → cất vào ngăn "+addr+
      (clash?". Ngăn đã có khóa khác: <b>va chạm</b>! Xếp hàng nối tiếp trong ngăn để vẫn tìm được.":".");
    if(inserted.length===keys.length){ note.innerHTML+="<br>Tìm một khóa chỉ cần tính h(k) rồi tới thẳng ngăn đó — trung bình O(1).";
      if(ctx.onDone)ctx.onDone(); }
  });
  var reset=mkBtn("↺ Làm lại","",function(){ buckets=[];inserted=[];
    for(var j=0;j<size;j++)buckets.push([]); render();
    note.className="notice"; note.textContent="Hàm băm h(k) = k mod 7 cho địa chỉ ngăn chứa."; });
  render(); el.appendChild(stage); el.appendChild(btnRow([next,reset])); el.appendChild(note);
};

/* 3.4 Cây tìm kiếm BST */
M.bst=function(el,ctx){
  var root=null,inserted=[],keys=[50,30,70,20,40,60,80,35];
  var stage=h("div","stage"); var note=notice("","Chèn từng số vào cây: nhỏ hơn nút thì sang trái, lớn hơn sang phải.");
  function insert(node,v){ if(!node)return {v:v,l:null,r:null};
    if(v<node.v)node.l=insert(node.l,v); else if(v>node.v)node.r=insert(node.r,v); return node; }
  function layout(node,x,y,dx,out){ if(!node)return;
    out.push({v:node.v,x:x,y:y});
    if(node.l){ out.edges.push([x,y,x-dx,y+64]); layout(node.l,x-dx,y+64,dx/2,out); }
    if(node.r){ out.edges.push([x,y,x+dx,y+64]); layout(node.r,x+dx,y+64,dx/2,out); } }
  function render(path){
    stage.innerHTML="";
    if(!root){ stage.appendChild(h("p",null,"Cây trống.")); return; }
    var nodes=[]; nodes.edges=[]; layout(root,300,36,150,nodes);
    var svg="<svg viewBox='0 0 600 300' class='alg-tree' role='img' aria-label='Cây tìm kiếm nhị phân'>";
    nodes.edges.forEach(function(e){ svg+="<line x1='"+e[0]+"' y1='"+e[1]+"' x2='"+e[2]+"' y2='"+e[3]+"'/>"; });
    nodes.forEach(function(n){ var on=path&&path.indexOf(n.v)>=0;
      svg+="<circle cx='"+n.x+"' cy='"+n.y+"' r='21' class='"+(on?"on":"")+"'/>"+
        "<text x='"+n.x+"' y='"+(n.y+6)+"' text-anchor='middle'>"+n.v+"</text>"; });
    stage.innerHTML=svg+"</svg>";
  }
  var next=mkBtn("Chèn số tiếp theo","primary",function(){
    if(inserted.length>=keys.length)return;
    var k=keys[inserted.length]; root=insert(root,k); inserted.push(k); render([k]);
    note.innerHTML="Đã chèn <b>"+k+"</b>. Mỗi lần so sánh loại bỏ một nửa cây còn lại — giống tìm kiếm nhị phân nhưng trên cây.";
    if(inserted.length===keys.length&&ctx.onDone)ctx.onDone();
  });
  var find=mkBtn("Tìm số 35","",function(){
    if(inserted.length<keys.length){ note.className="notice warn";
      note.textContent="Chèn hết các số trước đã, rồi mới tìm."; return; }
    var path=[],node=root;
    while(node){ path.push(node.v); if(node.v===35)break; node=35<node.v?node.l:node.r; }
    render(path); note.className="notice good";
    note.innerHTML="Đường tìm 35: <b>"+path.join(" → ")+"</b> — chỉ "+path.length+" lần so sánh thay vì quét cả 8 số.";
    if(ctx.onDone)ctx.onDone();
  });
  var reset=mkBtn("↺ Làm lại","",function(){ root=null;inserted=[];render();
    note.className="notice"; note.textContent="Chèn từng số vào cây: nhỏ hơn nút thì sang trái, lớn hơn sang phải."; });
  render(); el.appendChild(stage); el.appendChild(btnRow([next,find,reset])); el.appendChild(note);
};

/* 3.5 Tìm trong văn bản */
M.textSearch=function(el,ctx){
  var text="ABABABC",pat="ABABC",shift=0,cmp=0,done=false;
  var stage=h("div","stage"); var note=notice("","Tìm mẫu “"+pat+"” trong chuỗi “"+text+"” bằng cách trượt mẫu và so từng kí tự.");
  function render(){
    stage.innerHTML="";
    var trow=h("div","alg-chips");
    text.split("").forEach(function(ch,i){
      var inWin=i>=shift&&i<shift+pat.length;
      var match=inWin&&text[i]===pat[i-shift];
      trow.appendChild(h("span","alg-chip"+(done&&inWin?" done":match?" hi":inWin?" clash":""),ch));
    });
    stage.appendChild(trow);
    var prow=h("div","alg-chips");
    for(var s=0;s<shift;s++)prow.appendChild(h("span","alg-chip ghost","·"));
    pat.split("").forEach(function(ch){ prow.appendChild(h("span","alg-chip pat",ch)); });
    stage.appendChild(prow);
    stage.appendChild(h("p",null,"Vị trí trượt: "+shift+" · Đã so sánh "+cmp+" kí tự"));
  }
  var next=mkBtn("So sánh tại vị trí này","primary",function(){
    if(done)return;
    var j=0;
    while(j<pat.length){ cmp++; if(text[shift+j]!==pat[j])break; j++; }
    if(j===pat.length){ done=true; render();
      note.className="notice good";
      note.innerHTML="<b>Tìm thấy “"+pat+"” tại vị trí "+shift+"</b> sau "+cmp+" lần so kí tự.";
      if(ctx.onDone)ctx.onDone(); return; }
    note.innerHTML="Khớp "+j+" kí tự rồi lệch ở vị trí "+(shift+j)+" → trượt mẫu sang phải 1.";
    shift++; render();
  });
  var reset=mkBtn("↺ Tìm lại","",function(){ shift=0;cmp=0;done=false;render();
    note.className="notice"; note.textContent="Tìm mẫu “"+pat+"” trong chuỗi “"+text+"”."; });
  render(); el.appendChild(stage); el.appendChild(btnRow([next,reset])); el.appendChild(note);
};

/* 3.6 Chỉ mục */
M.indexLookup=function(el,ctx){
  var stage=h("div","stage"); var s=slider("Số trang của cuốn sách",100,10000,1000,100,"trang");
  var st=stats([["—","Quét từng trang (xấu nhất)"],["—","Tra mục lục + nhị phân"],["—","Ít hơn"]]);
  function render(){
    var n=+s.input.value,bin=Math.ceil(Math.log2(n+1));
    stage.innerHTML="";
    stage.appendChild(visualTable(["Mục lục / chỉ mục","Trỏ tới"],[["A","trang 12"],["B","trang 48"],["C","trang 97"],["…","…"],["Trang cần tìm","mở thẳng theo chỉ mục"]],[4]));
    stage.appendChild(h("p",null,"Chỉ mục là bảng tra cứu dựng sẵn: đổi một ít bộ nhớ và công dựng ban đầu để mỗi lần tìm nhanh hơn hẳn."));
    st.set(0,fmt(n)+" lần xét"); st.set(1,fmt(bin)+" lần xét");
    st.set(2,Math.round(n/bin)+" lần");
    if(ctx.onDone)ctx.onDone();
  }
  s.input.addEventListener("input",render);
  el.appendChild(stage); el.appendChild(s.wrap); el.appendChild(st.el);
  el.appendChild(notice("","Máy tìm kiếm, thư viện, danh bạ đều dùng chỉ mục. Đánh đổi kinh điển: <b>tốn bộ nhớ để tiết kiệm thời gian</b>."));
  render();
};

/* ALGOVERSE — mô hình tương tác miền 4: Đệ quy & chia để trị (4.1–4.6)
   Đoạn này gắn vào cùng phạm vi với models-src.js (sau các helper
   h/fmt/stats/slider/seg/notice/btnRow/mkBtn/barsView/chipsView/player/range
   và đối tượng M, trước window.ALG_MODELS = M).
   Mọi mô hình chạy thuật toán thật trên dữ liệu thật, đếm bước từ chính quá
   trình chạy, và mặc định khớp dữ liệu bài mẫu A → Z của từng nút. */

/* 4.1 Đệ quy là gì — chồng lời gọi giai thừa đi xuống rồi trả kết quả đi lên */
M.recursionBase=function(el,ctx){
  var s=slider("Số bạn xếp hàng n",1,8,5,1,"bạn");
  var box=h("div");
  var note=notice("");
  function build(n){
    var ev=[],calls=0,mults=0,stack=[];
    function snap(msg,hi){
      var items=stack.slice();
      ev.push({msg:msg+"<br><b>Lời gọi: "+calls+" · Phép nhân đã làm: "+mults+"</b>",
        render:function(st){ st.appendChild(visualStack(items,hi||[])); }});
    }
    function rec(k){
      calls++;
      stack.push("giai_thua("+k+") chờ");
      if(k===0){
        stack[stack.length-1]="giai_thua(0) = 1 (cơ sở)";
        snap("Chạm trường hợp cơ sở: giai_thua(0) trả về 1 ngay, không gọi thêm nữa. Chồng lời gọi sâu nhất có "+calls+" tầng.",[stack.length-1]);
        stack.pop();
        return 1;
      }
      snap("giai_thua("+k+") chưa nhân được vì chưa biết giai_thua("+(k-1)+") → gọi bài toán nhỏ hơn và chờ.",[stack.length-1]);
      var r=rec(k-1);
      mults++;
      stack[stack.length-1]="giai_thua("+k+") = "+k+" × "+fmt(r)+" = "+fmt(k*r);
      snap("Kết quả trả lên: giai_thua("+k+") = "+k+" × "+fmt(r)+" = <b>"+fmt(k*r)+"</b>.",[stack.length-1]);
      stack.pop();
      return k*r;
    }
    var result=rec(n);
    box.innerHTML="";
    box.appendChild(player(ev,ctx));
    note.className="notice good";
    note.innerHTML="<b>"+n+"! = "+fmt(result)+"</b> với "+calls+" lời gọi và "+mults+
      " phép nhân. Kéo n lên: mỗi bạn thêm vào chỉ thêm đúng một tầng chờ trong chồng lời gọi. Thiếu trường hợp cơ sở n = 0, chồng này không bao giờ dừng.";
  }
  s.input.addEventListener("input",function(){ build(+s.input.value); });
  el.appendChild(s.wrap); el.appendChild(box); el.appendChild(note);
  build(5);
};

/* 4.2 Tháp Hà Nội — chuyển tháp thật, đếm nước thật */
M.hanoi=function(el,ctx){
  var box=h("div");
  var note=notice("");
  function build(n){
    var pegs=[[],[],[]],ev=[],moves=0;
    for(var d=n;d>=1;d--)pegs[0].push(d);
    function snap(msg,hiPeg){
      var state=pegs.map(function(p){ return p.slice(); });
      ev.push({msg:msg,render:function(st){
        var row=h("div","visual-hanoi");
        state.forEach(function(p,pi){
          var peg=h("div","visual-peg"+(pi===hiPeg?" hi":""));
          peg.appendChild(h("b",null,"Cọc "+"ABC"[pi]));
          var tower=h("div","visual-tower");tower.appendChild(h("i","visual-pole",""));
          p.slice().reverse().forEach(function(disk){var d=h("span","visual-disk","Đĩa "+disk);d.style.width=(34+disk*15)+"%";tower.appendChild(d);});
          if(p.length===0)tower.appendChild(h("span","visual-empty","trống"));
          peg.appendChild(tower);peg.appendChild(h("span","visual-base",""));row.appendChild(peg);
        });
        st.appendChild(row);
      }});
    }
    snap("Hình A — tháp "+n+" đĩa ở cọc A, cần chuyển sang cọc C. Chiến lược: chuyển tháp "+(n-1)+
      " đĩa sang cọc phụ, chuyển đĩa lớn nhất, rồi chuyển tháp "+(n-1)+" đĩa lên trên.",0);
    function thap(k,tu,den,qua){
      if(k===0)return;
      thap(k-1,tu,qua,den);
      var disk=pegs[tu].pop();
      if(disk!==k)throw new Error("Tháp Hà Nội: đĩa trên cùng không khớp");
      if(pegs[den].length&&pegs[den][pegs[den].length-1]<disk)
        throw new Error("Tháp Hà Nội: đĩa lớn đặt lên đĩa nhỏ");
      pegs[den].push(disk); moves++;
      snap("Nước "+moves+": chuyển đĩa "+k+" từ cọc "+"ABC"[tu]+" sang cọc "+"ABC"[den]+
        (k===n?". Đây là lần chuyển duy nhất của đĩa lớn nhất, nằm đúng giữa quá trình.":"."),den);
      thap(k-1,qua,den,tu);
    }
    thap(n,0,2,1);
    snap("Hình Z — cả tháp đã sang cọc C trong <b>"+moves+" nước</b> = 2<sup>"+n+"</sup> − 1. Không cách nào ít nước hơn.",2);
    box.innerHTML="";
    box.appendChild(player(ev,ctx));
    note.className="notice";
    note.innerHTML="Tháp "+n+" đĩa cần <b>"+moves+" nước</b>: T("+n+") = 2 × T("+(n-1)+") + 1 = 2<sup>"+n+
      "</sup> − 1. Thêm một đĩa là số nước gần gấp đôi — thử tháp 5 đĩa để thấy 31 nước.";
  }
  var picker=seg(["4 đĩa (bài mẫu)","3 đĩa","5 đĩa"],function(i){ build([4,3,5][i]); });
  el.appendChild(picker); el.appendChild(box); el.appendChild(note);
  build(4);
};

/* 4.3 Dãy Fibonacci — đệ quy ngây thơ và cây lời gọi tính lại */
M.fibonacci=function(el,ctx){
  var stage=h("div","stage");
  var s=slider("Số hạng cần tính n",2,15,10,1,"");
  var st=stats([["—","F(n)"],["—","Lời gọi đệ quy"],["—","Phép cộng"]]);
  var note=notice("");
  function render(){
    var n=+s.input.value,calls=0,adds=0,visits={};
    function fib(k){
      calls++; visits[k]=(visits[k]||0)+1;
      if(k<2)return k;
      adds++;
      return fib(k-1)+fib(k-2);
    }
    var result=fib(n);
    var seq=[0,1];
    for(var i=2;i<=n;i++)seq.push(seq[i-1]+seq[i-2]);
    stage.innerHTML="";
    stage.appendChild(h("p",null,"<b>Dãy F(0) tới F("+n+"):</b> "+seq.map(fmt).join(", ")));
    stage.appendChild(barsView(seq,[n],range(0,n)));
    var items=[],hi=[];
    for(var k=n;k>=0;k--){
      if(visits[k]>1)hi.push(items.length);
      items.push("F("+k+") tính "+fmt(visits[k]||0)+" lần");
    }
    stage.appendChild(h("p",null,"<b>Trong cây lời gọi fib("+n+"), mỗi bài toán con bị tính lại bao nhiêu lần:</b>"));
    stage.appendChild(chipsView(items,hi,[]));
    st.set(0,fmt(result)); st.set(1,fmt(calls)); st.set(2,fmt(adds));
    note.className="notice warn";
    note.innerHTML="Code đệ quy chỉ vài dòng nhưng fib("+n+") cần <b>"+fmt(calls)+" lời gọi</b> và "+fmt(adds)+
      " phép cộng, vì các bài toán con nhỏ bị tính lại ở nhiều nhánh. Kéo n lên 15 để thấy số lời gọi phình to — nút 4.6 sẽ chữa bằng sổ ghi nhớ.";
    if(ctx&&ctx.onDone)ctx.onDone();
  }
  s.input.addEventListener("input",render);
  el.appendChild(stage); el.appendChild(s.wrap); el.appendChild(st.el); el.appendChild(note);
  render();
};

/* 4.4 Chia để trị — tìm số lớn nhất bằng chia đôi rồi ghép */
M.divideConquer=function(el,ctx){
  var box=h("div");
  var note=notice("");
  function build(arr){
    var ev=[],cmp=0,levels=0;
    function snap(msg,groups,hi){
      var g=groups.map(function(x){ return x.slice(); });
      ev.push({msg:msg,render:function(st){
        var row=h("div","alg-groups");
        g.forEach(function(gr,gi){
          var c=h("div","alg-group"+(hi&&hi.indexOf(gi)>=0?" hi":""));
          gr.forEach(function(v){ c.appendChild(h("span","alg-chip",String(v))); });
          row.appendChild(c);
        });
        st.appendChild(row);
      }});
    }
    snap("Hình A — dãy "+arr.length+" số: ["+arr.join(", ")+"]. Chia đôi liên tục, mỗi nhóm một số tự nó là số lớn nhất của nhóm.",[arr],[]);
    var groups=[arr.slice()];
    while(groups.some(function(g){ return g.length>1; })){
      var next=[];
      groups.forEach(function(g){
        if(g.length<=1){ next.push(g); return; }
        var m=g.length>>1;
        next.push(g.slice(0,m)); next.push(g.slice(m));
      });
      groups=next; levels++;
      snap("Tầng chia "+levels+": còn "+groups.length+" nhóm, nhóm lớn nhất có "+
        Math.max.apply(null,groups.map(function(g){ return g.length; }))+" số.",groups,range(0,groups.length));
    }
    while(groups.length>1){
      var merged=[],pairs=[];
      for(var i=0;i<groups.length;i+=2){
        if(i+1>=groups.length){ merged.push(groups[i]); break; }
        var a=groups[i][0],b=groups[i+1][0];
        cmp++;
        pairs.push(Math.max(a,b)+" thắng "+Math.min(a,b));
        merged.push([Math.max(a,b)]);
      }
      groups=merged;
      snap("Ghép: "+pairs.join("; ")+". Đã so sánh lũy kế <b>"+cmp+" lần</b>.",groups,range(0,groups.length));
    }
    snap("Hình Z — số lớn nhất là <b>"+groups[0][0]+"</b> sau <b>"+cmp+" lần so sánh</b> và "+levels+
      " tầng chia. Mỗi số trừ số thắng phải thua đúng một lần nên "+(arr.length-1)+" lần so sánh là tối thiểu.",groups,[0]);
    box.innerHTML="";
    box.appendChild(player(ev,ctx));
    note.className="notice";
    note.innerHTML="Dãy "+arr.length+" số: <b>"+cmp+" lần so sánh</b> (bằng quét thẳng, vì mỗi số thua phải bị loại một lần) nhưng chỉ <b>"+
      levels+" tầng chia</b> = log<sub>2</sub>("+arr.length+"). Hai nửa làm song song được, và khung chia – trị – ghép này dùng lại cho sắp xếp trộn và tìm kiếm nhị phân.";
  }
  var picker=seg(["8 số (bài mẫu)","16 số"],function(i){
    build(i===0?[7,2,9,4,8,3,6,5]:[7,2,9,4,8,3,6,5,11,1,14,10,13,12,15,16]);
  });
  el.appendChild(picker); el.appendChild(box); el.appendChild(note);
  build([7,2,9,4,8,3,6,5]);
};

/* 4.5 Quay lui — xếp hậu thật, cắt nhánh xung đột, gỡ lựa chọn khi ngõ cụt */
M.backtracking=function(el,ctx){
  var box=h("div");
  var note=notice("");
  function build(n){
    var ev=[],tried=0,placed=0,dead=0,sols=0,prevRow=-1;
    var col=[];
    for(var i=0;i<n;i++)col.push(-1);
    function snap(msg,board,hiRow,hiCol,isSol){
      var b=board.slice();
      ev.push({msg:msg+"<br><b>Đã thử "+tried+" ô · Đặt hậu "+placed+" lần · Ngõ cụt "+dead+" · Lời giải "+sols+"</b>",
        render:function(st){
          var grid=h("div");
          grid.style.display="grid";
          grid.style.gridTemplateColumns="repeat("+n+",48px)";
          grid.style.gap="6px";
          grid.style.justifyContent="center";
          for(var r=0;r<n;r++)for(var c=0;c<n;c++){
            var queen=b[r]===c;
            var cls="alg-chip"+(queen&&isSol?" done":queen&&r===hiRow&&c===hiCol?" hi":
              r===hiRow&&hiCol===-2?" clash":"");
            grid.appendChild(h("span",cls,queen?"♛":"·"));
          }
          st.appendChild(grid);
        }});
    }
    snap("Hình A — bàn cờ "+n+" × "+n+" trống. Đặt hậu từng hàng từ trên xuống, thử cột từ trái sang phải; cột xung đột bị loại ngay.",col,-1,-1,false);
    function safe(r,c){
      for(var hRow=0;hRow<r;hRow++)
        if(col[hRow]===c||Math.abs(col[hRow]-c)===r-hRow)return false;
      return true;
    }
    function bt(r){
      if(r===n){
        sols++;
        snap("Đủ "+n+" hậu không ăn nhau — lời giải "+sols+": cột ["+
          col.map(function(c){ return c+1; }).join(", ")+"] theo từng hàng. Gỡ hậu hàng cuối để tìm tiếp.",col,-1,-1,true);
        prevRow=r;
        return;
      }
      var any=false;
      for(var c=0;c<n;c++){
        tried++;
        if(!safe(r,c))continue;
        any=true; placed++;
        col[r]=c;
        var back=prevRow>=r?"Quay lui: gỡ lựa chọn cũ, thử lựa chọn khác. ":"";
        snap(back+"Đặt hậu ở hàng "+(r+1)+" cột "+(c+1)+" (không xung đột với các hàng trên), đi xuống hàng tiếp theo.",col,r,c,false);
        prevRow=r;
        bt(r+1);
        col[r]=-1;
      }
      if(!any){
        dead++;
        snap("Ngõ cụt: hàng "+(r+1)+" mọi cột đều bị các hậu phía trên ăn. Lùi lại hàng "+r+" và đổi lựa chọn ở đó.",col,r,-2,false);
        prevRow=r;
      }
    }
    bt(0);
    snap("Hình Z — tìm hết cây lựa chọn: <b>"+sols+" lời giải</b>, thử "+tried+" ô, đặt hậu "+placed+
      " lần, gặp "+dead+" ngõ cụt. Liệt kê mù mọi cách chọn cột là "+fmt(Math.pow(n,n))+" tổ hợp.",col,-1,-1,false);
    box.innerHTML="";
    box.appendChild(player(ev,ctx));
    note.className="notice";
    note.innerHTML="Bàn cờ "+n+" × "+n+" có <b>"+sols+" lời giải</b>. Quay lui không thử ngẫu nhiên: thứ tự cố định, nhánh xung đột cắt ngay, ngõ cụt chỉ loại lựa chọn vừa dẫn tới nó.";
  }
  var picker=seg(["4 hậu (bài mẫu)","5 hậu"],function(i){ build(i===0?4:5); });
  el.appendChild(picker); el.appendChild(box); el.appendChild(note);
  build(4);
};

/* 4.6 Memoization — đệ quy thường đấu đệ quy có sổ ghi nhớ, đếm lời gọi thật */
M.memoization=function(el,ctx){
  var stage=h("div","stage");
  var s=slider("Số hạng cần tính n",5,25,20,1,"");
  var st=stats([["—","F(n)"],["—","Đệ quy thường: lời gọi"],["—","Có ghi nhớ: lời gọi"]]);
  var note=notice("");
  function render(){
    var n=+s.input.value;
    var naiveCalls=0;
    function fibNaive(k){
      naiveCalls++;
      if(k<2)return k;
      return fibNaive(k-1)+fibNaive(k-2);
    }
    var result=fibNaive(n);
    var cache={0:0,1:1},memoCalls=0,hits=0,misses=0;
    function fibMemo(k){
      memoCalls++;
      if(Object.prototype.hasOwnProperty.call(cache,k)){ hits++; return cache[k]; }
      misses++;
      cache[k]=fibMemo(k-1)+fibMemo(k-2);
      return cache[k];
    }
    var memoResult=fibMemo(n);
    if(memoResult!==result)throw new Error("Memoization: hai cách cho kết quả khác nhau");
    stage.innerHTML="";
    stage.appendChild(h("p",null,"Cùng tính F("+n+") = <b>"+fmt(result)+"</b>, hai cách chạy thật và đếm lời gọi (thanh vẽ theo thang logarit vì chênh lệch quá lớn):"));
    var maxLog=Math.log10(Math.max(naiveCalls,memoCalls));
    [["Đệ quy thường",naiveCalls,"#e11d48"],["Có ghi nhớ",memoCalls,"#0e9f6e"]].forEach(function(r){
      var row=h("div","alg-race");
      row.appendChild(h("span",null,r[0]));
      var track=h("div","alg-track"); var fill=h("i");
      fill.style.width=Math.max(3,Math.round(Math.log10(r[1])/maxLog*100))+"%";
      fill.style.background=r[2];
      track.appendChild(fill); row.appendChild(track);
      row.appendChild(h("b",null,fmt(r[1])+" lời gọi"));
      stage.appendChild(row);
    });
    var items=[];
    for(var k=0;k<=n;k++)items.push("F("+k+") = "+fmt(cache[k]));
    stage.appendChild(h("p",null,"<b>Sổ ghi nhớ sau khi tính xong</b> ("+(n+1)+" giá trị, mỗi giá trị tính đúng một lần):"));
    stage.appendChild(chipsView(items,[n],range(0,n)));
    st.set(0,fmt(result)); st.set(1,fmt(naiveCalls)); st.set(2,fmt(memoCalls));
    note.className="notice good";
    note.innerHTML="Có ghi nhớ chỉ cần <b>"+fmt(memoCalls)+" lời gọi</b> (2n − 1, kể cả "+fmt(hits)+
      " lần tra sổ) và "+misses+" phép cộng mới, đổi lấy sổ "+(n+1)+" giá trị. Kéo n lên 25: đệ quy thường phình tới hàng trăm nghìn lời gọi, sổ ghi nhớ vẫn chỉ vài chục.";
    if(ctx&&ctx.onDone)ctx.onDone();
  }
  s.input.addEventListener("input",render);
  el.appendChild(stage); el.appendChild(s.wrap); el.appendChild(st.el); el.appendChild(note);
  render();
};

/* ALGOVERSE — mô hình tương tác miền 5 Đồ thị & đường đi (5.1–5.6)
   Đoạn mã này gắn vào cùng IIFE của models-src.js, đặt sau các helper
   h/fmt/stats/slider/seg/notice/btnRow/mkBtn/chipsView/player và sau
   "var M={};", trước "window.ALG_MODELS=M;". Không fetch, chạy file://.
   Mọi mô hình chạy thuật toán thật trên đúng dữ liệu của thẻ A → Z trong
   data-parts/mien-5.json, đếm bước từ chính quá trình chạy; tọa độ nút
   giữ nguyên giữa khung hình mẫu và mô hình để mắt thấy đường đi đổi ra sao.
   Khung hình mẫu dùng type "graph" (nodes{id,name,x,y} + edges + path +
   done/hi) và type "maze" (grid + visited[r,c,dist] + path); bộ dựng khung
   hình cần vẽ hai loại này bằng cùng tọa độ dưới đây. */

/* ===== Dữ liệu dùng chung: bản đồ trường 5.1/5.2/5.3 ===== */
var G5_NODES=[
  {id:"A",name:"Cổng trường",x:60,y:170},
  {id:"B",name:"Dãy lớp học",x:190,y:65},
  {id:"C",name:"Sân trường",x:190,y:275},
  {id:"D",name:"Phòng Tin học",x:335,y:55},
  {id:"E",name:"Thư viện",x:335,y:170},
  {id:"F",name:"Căng tin",x:335,y:285},
  {id:"G",name:"Nhà thi đấu",x:495,y:170},
  {id:"H",name:"Phòng thiết bị",x:475,y:55}
];
var G5_EDGES=[["A","B"],["A","C"],["B","D"],["B","E"],["C","E"],
  ["C","F"],["D","H"],["D","G"],["E","G"],["F","G"]];

/* ===== Bản đồ có trọng số (phút) 5.4/5.5 ===== */
var G5_WNODES=[
  {id:"A",name:"Nhà",x:60,y:170},
  {id:"B",name:"Chợ",x:200,y:60},
  {id:"C",name:"Công viên",x:200,y:280},
  {id:"D",name:"Trường học",x:360,y:60},
  {id:"E",name:"Thư viện",x:360,y:280},
  {id:"F",name:"Sân bóng",x:515,y:170}
];
function g5WeightedEdges(wDE){
  return [["A","B",2],["A","C",5],["B","D",3],["C","E",2],
    ["D","E",wDE],["D","F",6],["E","F",3]];
}
var G5_H={A:7,B:6,C:4,D:3,E:2,F:0};

var G5_MAZE=["S.###..","#.#...#","#...#.#","###...#","#####.G"];

function g5Adj(nodes,edges){
  var adj={};
  nodes.forEach(function(n){ adj[n.id]=[]; });
  edges.forEach(function(e){
    adj[e[0]].push(e.length>2?[e[1],e[2]]:e[1]);
    adj[e[1]].push(e.length>2?[e[0],e[2]]:e[0]);
  });
  return adj;
}
function g5Path(parent,target){
  var path=[],cur=target;
  while(cur){ path.push(cur); cur=parent[cur]; }
  return path.reverse();
}
/* Vẽ đồ thị SVG: opt{hi,done,dim,path,sub:{id:chữ nhỏ trong nút},clickable} */
function g5Svg(nodes,edges,opt){
  opt=opt||{};
  var pos={};
  nodes.forEach(function(n){ pos[n.id]=n; });
  var pathEdge={};
  if(opt.path)for(var i=0;i<opt.path.length-1;i++){
    pathEdge[opt.path[i]+"|"+opt.path[i+1]]=1;
    pathEdge[opt.path[i+1]+"|"+opt.path[i]]=1;
  }
  function edgeSetG(list){var o={};(list||[]).forEach(function(e){o[e[0]+"|"+e[1]]=1;o[e[1]+"|"+e[0]]=1;});return o;}
  var activeEdge=edgeSetG(opt.activeEdges),selectedEdge=edgeSetG(opt.selectedEdges),rejectedEdge=edgeSetG(opt.rejectedEdges),congestedEdge=edgeSetG(opt.congestedEdges);
  var s="<svg viewBox='15 10 545 330' class='frame-graph' role='img' aria-label='Đồ thị'>";
  edges.forEach(function(e){
    var a=pos[e[0]],b=pos[e[1]],key=e[0]+"|"+e[1],on=pathEdge[key];
    var cls=congestedEdge[key]?"congested":rejectedEdge[key]?"rejected":on?"path":selectedEdge[key]?"selected":activeEdge[key]?"active":"";
    s+="<line class='"+cls+"' x1='"+a.x+"' y1='"+a.y+"' x2='"+b.x+"' y2='"+b.y+"'/>";
    if(e.length>2){
      var mx=(a.x+b.x)/2,my=(a.y+b.y)/2;
      s+="<circle class='weight-badge "+cls+"' cx='"+mx+"' cy='"+my+"' r='15'/>"+
        "<text class='w "+cls+"' x='"+mx+"' y='"+(my+6)+"' text-anchor='middle'>"+e[2]+"</text>";
    }
    if(congestedEdge[key])s+="<text class='congested-label' x='"+((a.x+b.x)/2)+"' y='"+((a.y+b.y)/2+34)+"' text-anchor='middle'>tắc đường</text>";
  });
  nodes.forEach(function(n){
    var hi=opt.hi&&opt.hi.indexOf(n.id)>=0;
    var done=opt.done&&opt.done.indexOf(n.id)>=0;
    var dim=opt.dim&&opt.dim.indexOf(n.id)>=0;
    var fill=hi?"#f59e0b":done?"#059669":"var(--surface2)";
    var stroke=hi?"#b45309":done?"#047857":"var(--accent)";
    var sub=opt.sub&&opt.sub[n.id]!=null?String(opt.sub[n.id]):null;
    s+="<g"+(opt.clickable?" data-node='"+n.id+"' style='cursor:pointer'":"")+
      (dim?" opacity='0.35'":"")+">"+
      (opt.current===n.id?"<circle cx='"+n.x+"' cy='"+n.y+"' r='36' style='fill:none;stroke:#2563eb;stroke-width:4;stroke-dasharray:7 6'/>":"")+
      "<circle cx='"+n.x+"' cy='"+n.y+"' r='27' style='fill:"+fill+";stroke:"+stroke+";stroke-width:3'/>"+
      "<text x='"+n.x+"' y='"+(n.y+(sub?-1:6))+"' text-anchor='middle'"+
      ((hi||done)?" style='fill:#fff'":"")+">"+n.id+"</text>"+
      (sub?"<text x='"+n.x+"' y='"+(n.y+15)+"' text-anchor='middle' style='font-size:14px;fill:"+
        ((hi||done)?"#fff":"var(--muted)")+"'>"+sub+"</text>":"")+
      "<text x='"+n.x+"' y='"+(n.y+40)+"' text-anchor='middle' style='font-size:14px;fill:var(--muted)'>"+
      n.name+"</text></g>";
  });
  return s+"</svg>";
}
function g5GraphStage(nodes,edges,opt,extra){
  var wrap=h("div","visual-wrap");
  wrap.innerHTML=g5Svg(nodes,edges,opt);
  wrap.appendChild(h("p","visual-legend","Vàng: đang xét/chờ · Xanh: đã chốt/đã thăm · Xanh dương: cạnh đang xét · Cam: đường chọn · Đỏ đứt: bỏ qua/tắc"));
  if(extra)wrap.appendChild(extra);
  return wrap;
}
/* BFS thật: dừng khi đích rời hàng đợi (target=null thì lan hết) */
function g5Bfs(adj,start,target){
  var dist={},parent={},order=[],queue=[start],checks=0,snaps=[];
  dist[start]=0; parent[start]=null;
  while(queue.length){
    var u=queue.shift(); order.push(u);
    var found=[];
    adj[u].forEach(function(v){
      checks++;
      if(dist[v]==null){ dist[v]=dist[u]+1; parent[v]=u; queue.push(v); found.push(v); }
    });
    snaps.push({u:u,queue:queue.slice(),dist:Object.assign({},dist),
      order:order.slice(),found:found});
    if(u===target)break;
  }
  return {order:order,dist:dist,parent:parent,checks:checks,snaps:snaps};
}

/* 5.1 Đỉnh và cạnh — bấm hai đỉnh để thêm/bớt đường, đếm bậc thật */
M.graphBasics=function(el,ctx){
  var edges=G5_EDGES.map(function(e){ return e.slice(); });
  var selected=null,path=null;
  var stage=h("div","stage");
  var st=stats([["8","Đỉnh"],["10","Cạnh"],["20","Tổng bậc = 2 × cạnh"]]);
  var note=notice("","Bấm một địa điểm để xem hàng xóm và bậc của nó. Bấm tiếp địa điểm thứ hai để <b>thêm hoặc gỡ</b> con đường giữa hai nơi, rồi quan sát bậc và tổng bậc thay đổi.");
  function render(){
    var adj=g5Adj(G5_NODES,edges);
    var hi=selected?[selected].concat(adj[selected]):[];
    stage.innerHTML="";
    var wrap=h("div");
    wrap.innerHTML=g5Svg(G5_NODES,edges,{hi:hi,path:path,clickable:true,
      sub:Object.keys(adj).reduce(function(o,id){ o[id]="bậc "+adj[id].length; return o; },{})});
    stage.appendChild(wrap);
    stage.appendChild(chipsView(G5_NODES.map(function(n){
      return n.id+" · bậc "+adj[n.id].length;
    }),selected?[G5_NODES.map(function(n){return n.id;}).indexOf(selected)]:[],[]));
    var sum=0; Object.keys(adj).forEach(function(id){ sum+=adj[id].length; });
    st.set(0,String(G5_NODES.length)); st.set(1,String(edges.length));
    st.set(2,sum+" = 2 × "+edges.length);
    wrap.querySelectorAll("[data-node]").forEach(function(g){
      g.addEventListener("click",function(){
        var id=g.getAttribute("data-node");
        if(!selected){ selected=id;
          note.className="notice";
          note.innerHTML="<b>"+id+"</b> kề với <b>"+(adj[id].join(", ")||"không nơi nào")+
            "</b> nên bậc của "+id+" là "+adj[id].length+". Bấm một địa điểm khác để thêm/gỡ đường nối với "+id+".";
        }else if(selected===id){ selected=null; }
        else{
          var a=selected,b=id,idx=-1;
          edges.forEach(function(e,i){
            if((e[0]===a&&e[1]===b)||(e[0]===b&&e[1]===a))idx=i;
          });
          if(idx>=0){ edges.splice(idx,1);
            note.innerHTML="Đã gỡ đường <b>"+a+"–"+b+"</b>: bậc của "+a+" và "+b+" cùng giảm 1, tổng bậc giảm 2.";
          }else{ edges.push([a,b]);
            note.innerHTML="Đã thêm đường <b>"+a+"–"+b+"</b>: bậc của "+a+" và "+b+" cùng tăng 1, tổng bậc tăng 2.";
          }
          note.className="notice"; selected=null; path=null;
        }
        render();
      });
    });
  }
  var find=mkBtn("Tìm đường A → G bằng BFS","primary",function(){
    selected=null;
    var adj=g5Adj(G5_NODES,edges);
    var r=g5Bfs(adj,"A","G");
    if(r.dist.G==null){ path=null; note.className="notice bad";
      note.innerHTML="<b>Không còn đường từ A tới G.</b> Sóng BFS phủ hết vùng tới được mà không chạm G — đồ thị đã bị cắt thành hai phần rời nhau.";
    }else{ path=g5Path(r.parent,"G"); note.className="notice good";
      note.innerHTML="<b>Đường ngắn nhất A → G: "+path.join(" → ")+"</b> ("+r.dist.G+
        " cạnh). BFS thăm "+r.order.length+" đỉnh, xét "+r.checks+" lần cạnh kề.";
      if(ctx.onDone)ctx.onDone();
    }
    render();
  });
  var reset=mkBtn("↺ Bản đồ mẫu (8 đỉnh, 10 cạnh)","",function(){
    edges=G5_EDGES.map(function(e){ return e.slice(); });
    selected=null; path=null; note.className="notice";
    note.textContent="Đã về bản đồ mẫu của thẻ A → Z: 8 đỉnh, 10 cạnh, tổng bậc 20.";
    render();
  });
  render();
  el.appendChild(stage); el.appendChild(st.el);
  el.appendChild(btnRow([find,reset])); el.appendChild(note);
};

/* 5.2 Lan sóng BFS — hàng đợi và lớp khoảng cách */
M.bfsWave=function(el,ctx){
  var adj=g5Adj(G5_NODES,G5_EDGES);
  var mount=h("div");
  function build(target){
    var r=g5Bfs(adj,"A",target);
    var events=[{msg:"Hình A — viên đá rơi tại <b>A</b>: hàng đợi [A], dist[A] = 0. Chọn đích ở trên rồi bấm Bước tiếp để xem sóng lan từng lớp.",
      render:function(st){ st.appendChild(g5GraphStage(G5_NODES,G5_EDGES,{hi:["A"],sub:{A:0}})); }}];
    r.snaps.forEach(function(sn){
      var sub={}; Object.keys(sn.dist).forEach(function(id){ sub[id]=sn.dist[id]; });
      events.push({
        msg:"Lấy <b>"+sn.u+"</b> ra khỏi hàng đợi (dist = "+sn.dist[sn.u]+")"+
          (sn.found.length?": phát hiện "+sn.found.map(function(v){
            return "<b>"+v+"</b> ở lớp "+sn.dist[v]; }).join(", ")+", xếp vào cuối hàng đợi."
            :": mọi hàng xóm đã thăm, không có đỉnh mới.")+
          "<br>Hàng đợi: ["+(sn.queue.join(", ")||"rỗng")+"] · Đã thăm: "+sn.order.join(", "),
        render:function(st){
          st.appendChild(g5GraphStage(G5_NODES,G5_EDGES,
            {hi:sn.queue,done:sn.order,sub:sub},
            chipsView(["Hàng đợi: "+(sn.queue.join(" → ")||"rỗng")],[0],[])));
        }});
    });
    var path=g5Path(r.parent,target);
    events.push({
      msg:"Hình Z — sóng chạm <b>"+target+"</b> ở lớp "+r.dist[target]+
        ": đường ngắn nhất <b>"+path.join(" → ")+"</b> dài "+r.dist[target]+
        " cạnh. BFS thăm "+r.order.length+" đỉnh, xét "+r.checks+" lần cạnh kề.",
      render:function(st){
        var sub={}; Object.keys(r.dist).forEach(function(id){ sub[id]=r.dist[id]; });
        st.appendChild(g5GraphStage(G5_NODES,G5_EDGES,
          {done:r.order,path:path,sub:sub},
          chipsView(["Đường ngắn nhất: "+path.join(" → ")+" · "+r.dist[target]+" cạnh"],[0],[0])));
      }});
    mount.innerHTML=""; mount.appendChild(player(events,ctx));
  }
  el.appendChild(seg(["Đích G · Nhà thi đấu","Đích F · Căng tin","Đích H · Phòng thiết bị"],
    function(i){ build(["G","F","H"][i]); }));
  el.appendChild(mount);
  el.appendChild(notice("","Sóng lan theo lớp: mọi đỉnh cách A <b>k</b> cạnh bị chạm trước mọi đỉnh cách <b>k + 1</b> cạnh, vì hàng đợi ai đến trước phục vụ trước. Lần đầu sóng chạm đích là đường ít cạnh nhất — so với đi sâu DFS ở nút 5.3 trên cùng bản đồ này."));
  build("G");
};

/* 5.3 Đi sâu DFS — ngăn xếp đệ quy và quay lui */
M.dfsDeep=function(el,ctx){
  var adj=g5Adj(G5_NODES,G5_EDGES);
  var mount=h("div");
  function build(target){
    var visited=[],stack=[],events=[],backs=0,found=false;
    function snap(msg,hi){
      var st2=stack.slice(),vis=visited.slice();
      events.push({msg:msg,render:function(st){
        st.appendChild(g5GraphStage(G5_NODES,G5_EDGES,
          {hi:hi||[],done:vis,path:st2},
          chipsView(["Ngăn xếp: "+(st2.join(" → ")||"rỗng")],[0],[])));
      }});
    }
    function dfs(u){
      visited.push(u); stack.push(u);
      if(u===target){ found=true; return; }
      snap("Thăm <b>"+u+"</b>, đi sâu theo hàng xóm đầu tiên chưa thăm. Ngăn xếp giữ đúng đường từ A tới "+u+".",[u]);
      for(var i=0;i<adj[u].length;i++){
        var v=adj[u][i];
        if(visited.indexOf(v)<0){
          dfs(v);
          if(found)return;
        }
      }
      stack.pop(); backs++;
      snap("<b>"+u+"</b> hết hàng xóm chưa thăm: <b>quay lui</b> về "+
        (stack.length?stack[stack.length-1]:"điểm xuất phát")+".",
        stack.length?[stack[stack.length-1]]:[]);
    }
    dfs("A");
    var bfs=g5Bfs(adj,"A",target);
    var bfsPath=g5Path(bfs.parent,target);
    var dfsPath=stack.slice();
    events.push({
      msg:"Hình Z — DFS chạm <b>"+target+"</b>: thứ tự thăm "+visited.join(", ")+
        ", quay lui "+backs+" lần. Đường trong ngăn xếp <b>"+dfsPath.join(" → ")+
        "</b> dài "+(dfsPath.length-1)+" cạnh; đường ngắn nhất của BFS là <b>"+
        bfsPath.join(" → ")+"</b> dài "+bfs.dist[target]+" cạnh."+
        (dfsPath.length-1>bfs.dist[target]
          ?" DFS tìm thấy đường nhưng <b>không phải đường ngắn nhất</b>."
          :" Lần này DFS may mắn trùng đường ngắn nhất, nhưng không bao giờ hứa trước."),
      render:function(st){
        st.appendChild(g5GraphStage(G5_NODES,G5_EDGES,
          {done:visited.slice(),path:dfsPath},
          chipsView(["DFS: "+dfsPath.join(" → ")+" ("+(dfsPath.length-1)+" cạnh)",
            "BFS ngắn nhất: "+bfsPath.join(" → ")+" ("+bfs.dist[target]+" cạnh)"],[0],[1])));
      }});
    mount.innerHTML=""; mount.appendChild(player(events,ctx));
  }
  el.appendChild(seg(["Đích F · Căng tin","Đích G · Nhà thi đấu","Đích H · Phòng thiết bị"],
    function(i){ build(["F","G","H"][i]); }));
  el.appendChild(mount);
  el.appendChild(notice("warn","Cùng bản đồ, cùng điểm xuất phát A: BFS lan sóng theo lớp, DFS lao sâu một đường rồi quay lui ở ngõ cụt <b>H</b>. Đổi đích để thấy đường DFS dài ngắn thất thường ra sao."));
  build("F");
};

/* Chạy Dijkstra (h=0) hoặc A* (h la bàn) thật, ghi lại từng lần chốt/mở đỉnh */
function g5WeightedRun(wDE,hMap){
  var edges=g5WeightedEdges(wDE);
  var adj=g5Adj(G5_WNODES,edges);
  var g={A:0},parent={A:null},done=[],checks=0,updates=0,snaps=[];
  while(true){
    var cand=Object.keys(g).filter(function(id){ return done.indexOf(id)<0; });
    if(!cand.length)break;
    cand.sort(function(a,b){
      var fa=g[a]+hMap[a],fb=g[b]+hMap[b];
      if(fa!==fb)return fa-fb;
      if(g[a]!==g[b])return g[b]-g[a]; /* hòa f: ưu tiên đã đi xa hơn */
      return a<b?-1:1;
    });
    var u=cand[0]; done.push(u);
    var snap={u:u,g:Object.assign({},g),done:done.slice(),relaxed:[],examinedEdges:[],relaxedEdges:[],parent:Object.assign({},parent)};
    snaps.push(snap);
    if(u==="F")break;
    adj[u].forEach(function(pair){
      var v=pair[0],w=pair[1]; checks++; snap.examinedEdges.push([u,v]);
      if(done.indexOf(v)>=0)return;
      if(g[v]==null||g[u]+w<g[v]){
        snap.relaxed.push(v+": "+(g[v]==null?"∞":g[v])+" → "+(g[u]+w)); snap.relaxedEdges.push([u,v]);
        g[v]=g[u]+w; parent[v]=u; updates++;
      }
    });
    snap.gAfter=Object.assign({},g); snap.parentAfter=Object.assign({},parent);
  }
  return {edges:edges,g:g,parent:parent,done:done,checks:checks,
    updates:updates,snaps:snaps,path:g5Path(parent,"F")};
}
function g5WeightedEvents(r,hMap,verb){
  var events=[{msg:"Hình A — chỉ biết chắc g[A] = 0, mọi nơi khác là ∞."+
      (hMap.A?" La bàn h ghi trong từng nút là ước lượng phút còn lại tới F.":""),
    render:function(st){
      var sub={}; G5_WNODES.forEach(function(n){
        sub[n.id]=hMap[n.id]?"h"+hMap[n.id]:(n.id==="A"?"0":"∞"); });
      st.appendChild(g5GraphStage(G5_WNODES,r.edges,{hi:["A"],current:"A",sub:sub,activeEdges:r.edges.filter(function(e){return e[0]==="A"||e[1]==="A";})}));
    }}];
  r.snaps.forEach(function(sn){
    var gNow=sn.gAfter||sn.g;
    var frontier=Object.keys(gNow).filter(function(id){
      return sn.done.indexOf(id)<0; });
    events.push({
      msg:verb+" <b>"+sn.u+"</b> với g = "+sn.g[sn.u]+
        (hMap[sn.u]!=null&&hMap.A?", h = "+hMap[sn.u]+", f = "+(sn.g[sn.u]+hMap[sn.u]):"")+
        (sn.u==="F"?": đích đã chắc chắn, dừng."
          :sn.relaxed.length?". Nới lỏng: "+sn.relaxed.join(" · ")+"."
          :". Không cạnh nào cải thiện được khoảng cách tạm.")+
        "<br>Đã "+verb.toLowerCase()+": "+sn.done.join(", ")+
        (frontier.length?" · Đang chờ: "+frontier.map(function(id){
          return id+" (g="+gNow[id]+(hMap.A?", f="+(gNow[id]+hMap[id]):"")+")";
        }).join(", "):""),
      render:function(st){
        var sub={};
        G5_WNODES.forEach(function(n){
          sub[n.id]=gNow[n.id]==null?"∞":gNow[n.id];
        });
        st.appendChild(g5GraphStage(G5_WNODES,r.edges,
          {hi:frontier,done:sn.done,current:sn.u,sub:sub,activeEdges:sn.examinedEdges,selectedEdges:sn.relaxedEdges},
          chipsView(G5_WNODES.map(function(n){
            return n.id+" · g="+(gNow[n.id]==null?"∞":gNow[n.id])+
              (hMap.A?" · f="+(gNow[n.id]==null?"∞":gNow[n.id]+hMap[n.id]):"");
          }),[],sn.done.map(function(id){
            return G5_WNODES.map(function(n){return n.id;}).indexOf(id); }))));
      }});
  });
  events.push({
    msg:"Hình Z — đường nhanh nhất <b>"+r.path.join(" → ")+"</b> tốn <b>"+r.g.F+
      " phút</b>. Đã "+verb.toLowerCase()+" "+r.done.length+" đỉnh ("+r.done.join(", ")+
      "), xét "+r.checks+" lần cạnh kề, cập nhật khoảng cách "+r.updates+" lần.",
    render:function(st){
      var sub={}; G5_WNODES.forEach(function(n){ sub[n.id]=r.g[n.id]; });
      st.appendChild(g5GraphStage(G5_WNODES,r.edges,
        {done:r.done,path:r.path,sub:sub},
        chipsView(["Đường nhanh nhất: "+r.path.join(" → ")+" · "+r.g.F+" phút"],[0],[0])));
    }});
  return events;
}

/* 5.4 Dijkstra — kéo trọng số D–E để thấy đường tối ưu đổi hướng */
M.dijkstra=function(el,ctx){
  var zero={A:0,B:0,C:0,D:0,E:0,F:0};
  var s=slider("Đoạn D–E tốn (phút)",1,8,1,1,"phút");
  var st=stats([["9 phút","Đường nhanh nhất A → F"],["6","Đỉnh đã chốt"],
    ["12","Lần xét cạnh kề"],["7","Lần cập nhật khoảng cách"]]);
  var mount=h("div");
  var note=notice("","");
  function build(){
    var wDE=+s.input.value;
    var r=g5WeightedRun(wDE,zero);
    mount.innerHTML="";
    mount.appendChild(player(g5WeightedEvents(r,zero,"Chốt"),ctx));
    st.set(0,r.g.F+" phút"); st.set(1,String(r.done.length));
    st.set(2,String(r.checks)); st.set(3,String(r.updates));
    note.className="notice"+(wDE===1?" good":"");
    note.innerHTML=wDE===1
      ?"Đúng dữ liệu thẻ A → Z: đường <b>A → B → D → E → F</b> tốn 9 phút, thắng đường ít đoạn hơn A → C → E → F (10 phút). Kéo đoạn D–E dài ra để xem ngưỡng đổi đường."
      :wDE===2
      ?"D–E tốn 2 phút: hai đường <b>hòa nhau ở 10 phút</b> (A → B → D → E → F và A → C → E → F). Dijkstra giữ đường qua C vì E được cập nhật từ C trước và lần nới lỏng sau chỉ bằng, không nhỏ hơn."
      :"D–E tốn "+wDE+" phút: đường qua D thành "+(8+wDE)+" phút nên đường nhanh nhất chuyển sang <b>A → C → E → F</b> với 10 phút. Dijkstra tự phát hiện qua nới lỏng, không cần thử mọi đường.";
  }
  s.input.addEventListener("input",build);
  el.appendChild(s.wrap); el.appendChild(mount); el.appendChild(st.el);
  el.appendChild(note);
  build();
};

/* 5.5 A* — bật/tắt/phóng đại la bàn h */
M.aStar=function(el,ctx){
  var st=stats([["5","Đỉnh đã mở"],["9 phút","Đường A → F"],
    ["10","Lần xét cạnh kề"],["6","Lần cập nhật khoảng cách"]]);
  var mount=h("div");
  var note=notice("","");
  var modes=[
    {h:G5_H,text:"La bàn đúng: h không vượt quá khoảng cách thật còn lại nên A* mở <b>5 đỉnh</b>, bỏ qua Công viên C, đường vẫn tối ưu <b>9 phút</b>."},
    {h:{A:0,B:0,C:0,D:0,E:0,F:0},text:"Tắt la bàn (h = 0): A* trở thành <b>Dijkstra</b>, mở đủ <b>6 đỉnh</b> kể cả C, đường vẫn 9 phút nhưng tốn công hơn."},
    {h:{A:14,B:12,C:8,D:6,E:4,F:0},text:"Phóng đại la bàn gấp đôi: chỉ mở <b>4 đỉnh</b> nhưng trả đường A → C → E → F tốn <b>10 phút</b> — nhanh hơn mà sai tối ưu, vì h(B) = 12 vượt quá khoảng cách thật 7 phút từ B tới F."}
  ];
  function build(i){
    var r=g5WeightedRun(1,modes[i].h);
    mount.innerHTML="";
    mount.appendChild(player(g5WeightedEvents(r,modes[i].h,"Mở"),ctx));
    st.set(0,String(r.done.length)); st.set(1,r.g.F+" phút");
    st.set(2,String(r.checks)); st.set(3,String(r.updates));
    note.className="notice"+(i===0?" good":i===2?" warn":"");
    note.innerHTML=modes[i].text;
  }
  el.appendChild(seg(["La bàn h đúng","Tắt la bàn h = 0","Phóng đại h × 2"],build));
  el.appendChild(mount); el.appendChild(st.el); el.appendChild(note);
  build(0);
};

/* ===== Mê cung 5.6 ===== */
function g5MazeBfs(grid){
  var start=[0,0],goal=[4,6],dirs=[[0,1],[1,0],[0,-1],[-1,0]];
  var dist={},parent={},queue=[start],dequeued=0;
  dist["0,0"]=0; parent["0,0"]=null;
  var found=false;
  while(queue.length&&!found){
    var u=queue.shift(); dequeued++;
    for(var i=0;i<dirs.length;i++){
      var nr=u[0]+dirs[i][0],nc=u[1]+dirs[i][1];
      if(nr<0||nr>=grid.length||nc<0||nc>=grid[0].length)continue;
      if(grid[nr][nc]==="#"||dist[nr+","+nc]!=null)continue;
      dist[nr+","+nc]=dist[u[0]+","+u[1]]+1;
      parent[nr+","+nc]=u;
      queue.push([nr,nc]);
      if(nr===goal[0]&&nc===goal[1]){ found=true; break; }
    }
  }
  var path=null;
  if(found){
    path=[]; var cur=goal;
    while(cur){ path.push(cur); cur=parent[cur[0]+","+cur[1]]; }
    path.reverse();
  }
  return {dist:dist,parent:parent,path:path,dequeued:dequeued,
    discovered:Object.keys(dist).length,found:found};
}
function g5MazeSvg(grid,dist,path,clickable){
  var cell=64,pathSet={};
  if(path)path.forEach(function(p){ pathSet[p[0]+","+p[1]]=1; });
  var s="<svg viewBox='0 0 "+(grid[0].length*cell)+" "+(grid.length*cell)+
    "' class='alg-tree' role='img' aria-label='Mê cung 7 cột 5 hàng' style='max-width:560px;margin:0 auto;display:block'>";
  grid.forEach(function(row,r){
    row.split("").forEach(function(ch,c){
      var key=r+","+c,x=c*cell,y=r*cell;
      var fill=ch==="#"?"#475569":pathSet[key]?"#059669":
        dist&&dist[key]!=null?"rgba(245,158,11,.38)":"var(--surface2)";
      var label=ch==="S"?"S":ch==="G"?"G":
        dist&&dist[key]!=null?String(dist[key]):"";
      s+="<g"+(clickable&&ch!=="S"&&ch!=="G"?" data-cell='"+key+"' style='cursor:pointer'":"")+">"+
        "<rect x='"+(x+2)+"' y='"+(y+2)+"' width='"+(cell-4)+"' height='"+(cell-4)+
        "' rx='10' style='fill:"+fill+";stroke:var(--border);stroke-width:1.5'/>"+
        (label?"<text x='"+(x+cell/2)+"' y='"+(y+cell/2+7)+"' text-anchor='middle'"+
          (pathSet[key]?" style='fill:#fff'":ch==="S"||ch==="G"?" style='fill:var(--accent-deep)'":"")+">"+label+"</text>":"")+
        "</g>";
    });
  });
  return s+"</svg>";
}

/* 5.6 Mê cung thoát hiểm — bịt/mở ô, sóng BFS tính lại thật */
M.mazeEscape=function(el,ctx){
  var grid=G5_MAZE.slice();
  var revealed=false;
  var stage=h("div","stage");
  var st=stats([["—","Bước đường ngắn nhất"],["—","Ô đã lấy ra khỏi hàng đợi"],
    ["—","Ô đã phát hiện"],["17","Ô trống"]]);
  var note=notice("","Dự đoán đường thoát trước, rồi bấm <b>Hiện đường ngắn nhất</b>. Sau đó bấm vào từng ô để <b>bịt thành tường hoặc mở lại</b>: sóng BFS tính lại ngay, kể cả khi mê cung hết đường thoát.");
  var waveMount=h("div");
  function render(){
    var r=g5MazeBfs(grid);
    var open=0;
    grid.forEach(function(row){ row.split("").forEach(function(ch){
      if(ch!=="#")open++; }); });
    stage.innerHTML="";
    var wrap=h("div");
    wrap.innerHTML=g5MazeSvg(grid,revealed?r.dist:null,revealed?r.path:null,true);
    stage.appendChild(wrap);
    st.set(0,revealed?(r.found?String(r.dist["4,6"]):"không có đường"):"chưa hiện");
    st.set(1,revealed?String(r.dequeued):"—");
    st.set(2,revealed?String(r.discovered):"—");
    st.set(3,String(open));
    wrap.querySelectorAll("[data-cell]").forEach(function(g){
      g.addEventListener("click",function(){
        var p=g.getAttribute("data-cell").split(",");
        var row=grid[+p[0]].split("");
        row[+p[1]]=row[+p[1]]==="#"?".":"#";
        grid[+p[0]]=row.join("");
        waveMount.innerHTML="";
        if(revealed){
          var r2=g5MazeBfs(grid);
          if(r2.found){ note.className="notice good";
            note.innerHTML="Sóng BFS tính lại: đường thoát ngắn nhất nay dài <b>"+
              r2.dist["4,6"]+" bước</b> ("+r2.dequeued+" ô đã lấy ra khỏi hàng đợi, "+
              r2.discovered+" ô đã phát hiện).";
          }else{ note.className="notice bad";
            note.innerHTML="<b>Không còn đường thoát.</b> Sóng BFS phủ hết "+
              r2.discovered+" ô tới được mà không chạm G: đích đã bị tường tách riêng. Mở lại một ô để nối hai vùng.";
          }
        }
        render();
      });
    });
    return r;
  }
  var reveal=mkBtn("Hiện đường ngắn nhất (BFS)","primary",function(){
    revealed=true;
    var r=render();
    if(r.found){ note.className="notice good";
      note.innerHTML="<b>Đường thoát ngắn nhất dài "+r.dist["4,6"]+" bước</b>: "+
        r.path.map(function(p){ return "("+p[0]+","+p[1]+")"; }).join(" → ")+
        ". Số trong mỗi ô là lớp sóng khoảng cách từ S. Thử bịt ô (3,4) để thấy đường vòng 12 bước.";
      if(ctx.onDone)ctx.onDone();
    }else{ note.className="notice bad";
      note.innerHTML="<b>Không có đường thoát</b> trong mê cung hiện tại: sóng phủ "+
        r.discovered+" ô mà không chạm G.";
    }
  });
  var wave=mkBtn("Chạy sóng BFS từng lớp","",function(){
    revealed=true; render();
    var r=g5MazeBfs(grid);
    var maxLayer=r.found?r.dist["4,6"]:Math.max.apply(null,
      Object.keys(r.dist).map(function(k){ return r.dist[k]; }));
    var events=[];
    for(var layer=0;layer<=maxLayer;layer++){
      (function(layer){
        var subDist={};
        Object.keys(r.dist).forEach(function(k){
          if(r.dist[k]<=layer)subDist[k]=r.dist[k]; });
        var cells=Object.keys(r.dist).filter(function(k){
          return r.dist[k]===layer; });
        events.push({
          msg:"Lớp sóng <b>"+layer+"</b>: chạm "+cells.map(function(k){
            var p=k.split(","); return "("+p[0]+","+p[1]+")"; }).join(", ")+
            (layer===maxLayer&&r.found?". Sóng chạm đích G: đường ngắn nhất dài "+layer+" bước.":""),
          render:function(st){
            var wrap=h("div");
            wrap.innerHTML=g5MazeSvg(grid,subDist,
              layer===maxLayer?r.path:null,false);
            st.appendChild(wrap);
          }});
      })(layer);
    }
    if(!r.found)events.push({
      msg:"Sóng đã phủ hết "+r.discovered+" ô tới được mà không chạm G: <b>chắc chắn không có đường thoát</b>.",
      render:function(st){
        var wrap=h("div");
        wrap.innerHTML=g5MazeSvg(grid,r.dist,null,false);
        st.appendChild(wrap);
      }});
    waveMount.innerHTML="";
    waveMount.appendChild(player(events,ctx));
  });
  var reset=mkBtn("↺ Mê cung mẫu 7×5","",function(){
    grid=G5_MAZE.slice(); revealed=false; waveMount.innerHTML="";
    note.className="notice";
    note.textContent="Đã về mê cung mẫu của thẻ A → Z. Dự đoán lại rồi bấm Hiện đường ngắn nhất.";
    render();
  });
  render();
  el.appendChild(stage); el.appendChild(st.el);
  el.appendChild(btnRow([reveal,wave,reset]));
  el.appendChild(waveMount); el.appendChild(note);
};

/* ALGOVERSE — mô hình miền 6 Tối ưu & tham lam (6.1–6.6)
   Đoạn mã này gắn vào M và dùng helper sẵn có (h, fmt, stats, slider, seg,
   notice, btnRow, mkBtn, barsView, chipsView, range) trong cùng phạm vi của
   models-src.js: chèn toàn bộ tệp này ngay trước dòng window.ALG_MODELS=M;
   Mọi mô hình chạy thuật toán thật, so tham lam với tối ưu thật bằng
   brute force/DP trên chính dữ liệu mẫu của mien-6.json và đếm bước thật. */
function m6Done(ctx){ if(ctx&&ctx.onDone)ctx.onDone(); }
function m6Race(label,value,max,color,suffix){
  var row=h("div","alg-race");
  row.appendChild(h("span",null,label));
  var track=h("div","alg-track"); var fill=h("i");
  fill.style.width=Math.max(3,Math.round(value/Math.max(1,max)*100))+"%";
  fill.style.background=color; track.appendChild(fill); row.appendChild(track);
  row.appendChild(h("b",null,fmt(value)+(suffix||"")));
  return row;
}

/* 6.1 Tham lam từng bước — cây ngã rẽ nhặt sao, tham lam thua tối ưu */
M.greedySteps=function(el,ctx){
  var tang1=[8,6],tang2=[[1,2],[9,7]];
  var chosen=[],ranGreedy=false,ranBrute=false;
  var stage=h("div","stage");
  var st=stats([["—","Tổng của em (sao)"],["—","Tham lam (sao)"],["—","Tối ưu thật (sao)"]]);
  var note=notice("","Tự chọn đường trước: bấm một nhánh ở tầng 1, rồi một lựa chọn ở tầng 2. Sau đó chạy <b>tham lam</b> và <b>liệt kê tối ưu</b> để so sánh.");
  function greedy(){
    var i=tang1[0]>=tang1[1]?0:1;
    var j=tang2[i][0]>=tang2[i][1]?0:1;
    return {path:[tang1[i],tang2[i][j]],total:tang1[i]+tang2[i][j],cmp:2};
  }
  function brute(){
    var best=null,paths=0,cmp=0,totals=[];
    for(var i=0;i<2;i++)for(var j=0;j<2;j++){
      paths++; var tong=tang1[i]+tang2[i][j]; totals.push(tong);
      if(best!==null)cmp++;
      if(best===null||tong>best.total)best={path:[tang1[i],tang2[i][j]],total:tong};
    }
    best.paths=paths; best.cmp=cmp; best.totals=totals; return best;
  }
  function maybeDone(){ if(ranGreedy&&ranBrute)m6Done(ctx); }
  function render(){
    stage.innerHTML="";
    var greedyPath=ranGreedy?(tang1[0]>=tang1[1]?[["root","l"],["l","l2"]]:[["root","r"],["r","r1"]]):[];
    var chosenEdges=chosen.length===1?[["root",chosen[0]===0?"l":"r"]]:chosen.length===2?[["root",chosen[0]===0?"l":"r"],[chosen[0]===0?"l":"r",(chosen[0]===0?"l":"r")+(chosen[1]+1)]]:[];
    stage.appendChild(visualTree([
      {id:"root",label:"Xuất phát",x:310,y:40,w:140},
      {id:"l",label:"Trái · 8 sao",x:155,y:135,w:150},
      {id:"r",label:"Phải · 6 sao",x:465,y:135,w:150},
      {id:"l1",label:"1 sao",x:80,y:240,w:100},{id:"l2",label:"2 sao",x:230,y:240,w:100},
      {id:"r1",label:"9 sao",x:390,y:240,w:100},{id:"r2",label:"7 sao",x:540,y:240,w:100}
    ],[["root","l"],["root","r"],["l","l1"],["l","l2"],["r","r1"],["r","r2"]],{
      viewBox:"0 0 620 290",label:"Cây lựa chọn tham lam",
      hi:chosen.length===0?["l","r"]:chosen.length===1?[chosen[0]===0?"l":"r"]:[(chosen[0]===0?"l":"r")+(chosen[1]+1)],
      activeEdges:chosenEdges.concat(greedyPath)
    }));
    stage.appendChild(h("p",null,"<b>Tầng 1</b> — chọn một nhánh (chọn xong không quay lui được):"));
    var row1=h("div","alg-chips");
    tang1.forEach(function(v,i){
      if(chosen.length===0){
        var b=h("button","alg-chip pick",(i===0?"Trái: ":"Phải: ")+v+" sao");
        b.addEventListener("click",function(){ chosen=[i]; render(); });
        row1.appendChild(b);
      } else {
        row1.appendChild(h("span","alg-chip"+(chosen[0]===i?" done":" dim"),
          (i===0?"Trái: ":"Phải: ")+v+" sao"));
      }
    });
    stage.appendChild(row1);
    if(chosen.length>=1){
      stage.appendChild(h("p",null,"<b>Tầng 2</b> — phía sau nhánh "+(chosen[0]===0?"trái":"phải")+" còn:"));
      var row2=h("div","alg-chips");
      tang2[chosen[0]].forEach(function(v,j){
        if(chosen.length===1){
          var b=h("button","alg-chip pick",v+" sao");
          b.addEventListener("click",function(){
            chosen.push(j); render();
            var tong=tang1[chosen[0]]+tang2[chosen[0]][chosen[1]];
            var opt=brute();
            st.set(0,String(tong));
            note.className="notice"+(tong===opt.total?" good":" warn");
            note.innerHTML="Đường của em: <b>"+tang1[chosen[0]]+" + "+tang2[chosen[0]][chosen[1]]+" = "+tong+" sao</b>."+
              (tong===opt.total?" Đây chính là đường tối ưu!":" Đường tối ưu được "+opt.total+" sao — lựa chọn tầng 1 đã khóa mất phần sao phía sau nhánh còn lại.");
          });
          row2.appendChild(b);
        } else {
          row2.appendChild(h("span","alg-chip"+(chosen[1]===j?" done":" dim"),v+" sao"));
        }
      });
      stage.appendChild(row2);
    }
  }
  var btnGreedy=mkBtn("Chạy tham lam","primary",function(){
    var g=greedy(); ranGreedy=true; st.set(1,String(g.total)); render();
    note.className="notice warn";
    note.innerHTML="<b>Tham lam:</b> "+g.path.join(" + ")+" = <b>"+g.total+" sao</b>, chỉ tốn "+g.cmp+
      " lần so sánh (mỗi tầng một lần) nhưng không nhìn phía sau nhánh đã chốt.";
    maybeDone();
  });
  var btnBrute=mkBtn("Liệt kê tối ưu (brute force)","",function(){
    var o=brute(); ranBrute=true; st.set(2,String(o.total));
    note.className="notice good";
    note.innerHTML="<b>Tối ưu thật:</b> xét cả "+o.paths+" đường ("+o.totals.join(", ")+" sao), đường tốt nhất là "+
      o.path.join(" + ")+" = <b>"+o.total+" sao</b> với "+o.cmp+" lần so sánh. Hi sinh 2 sao ở tầng 1 để nhận thêm 7 sao ở tầng 2.";
    maybeDone();
  });
  var btnReset=mkBtn("↺ Chơi lại","",function(){
    chosen=[]; ranGreedy=false; ranBrute=false;
    st.set(0,"—"); st.set(1,"—"); st.set(2,"—");
    note.className="notice";
    note.innerHTML="Tự chọn đường trước, rồi chạy tham lam và liệt kê tối ưu để so sánh.";
    render();
  });
  render();
  el.appendChild(stage); el.appendChild(st.el);
  el.appendChild(btnRow([btnGreedy,btnBrute,btnReset]));
  el.appendChild(note);
};

/* 6.2 Đổi tiền ít xu nhất — tham lam đối đầu quy hoạch động */
M.coinChange=function(el,ctx){
  var sets=[[1,3,4],[1,2,5,10]],setIdx=0;
  var stage=h("div","stage");
  var s=slider("Số tiền cần đổi",1,20,6,1,"đồng");
  var st=stats([["—","Tham lam (xu)"],["—","Tối ưu DP (xu)"],["—","DP xét chuyển đổi"]]);
  var note=notice("");
  function solve(coins,amount){
    var con=amount,tham=[];
    coins.slice().sort(function(a,b){return b-a;}).forEach(function(c){
      while(con>=c){ tham.push(c); con-=c; }
    });
    var dp=[0],chon=[null],trans=0,x,c;
    for(x=1;x<=amount;x++){ dp.push(999); chon.push(null); }
    for(x=1;x<=amount;x++){
      for(var k=0;k<coins.length;k++){ c=coins[k];
        if(c<=x){ trans++;
          if(dp[x-c]+1<dp[x]){ dp[x]=dp[x-c]+1; chon[x]=c; } }
      }
    }
    var toi=[],y=amount;
    while(y>0){ toi.push(chon[y]); y-=chon[y]; }
    return {tham:tham,toi:toi,dp:dp,trans:trans};
  }
  function render(interacted){
    var amount=+s.input.value,coins=sets[setIdx],r=solve(coins,amount);
    stage.innerHTML="";
    stage.appendChild(h("p",null,"Đổi <b>"+amount+" đồng</b> bằng xu "+coins.join(", ")+
      " (mỗi loại không giới hạn). Cột dưới là bảng dp[x] = số xu ít nhất đổi x đồng:"));
    stage.appendChild(barsView(r.dp,[amount],[]));
    stage.appendChild(chipsView(
      ["Tham lam: "+r.tham.join(" + ")+" ("+r.tham.length+" xu)",
       "Tối ưu: "+r.toi.join(" + ")+" ("+r.toi.length+" xu)"],
      r.tham.length>r.toi.length?[1]:[0,1],[]));
    st.set(0,String(r.tham.length)); st.set(1,String(r.toi.length)); st.set(2,String(r.trans));
    if(r.tham.length>r.toi.length){
      note.className="notice warn";
      note.innerHTML="<b>Tham lam thua!</b> Lấy xu lớn nhất trước cần "+r.tham.length+" xu, tối ưu thật chỉ "+
        r.toi.length+" xu. Với hệ xu "+coins.join(", ")+", tham lam không đáng tin ở số tiền này.";
    } else {
      note.className="notice good";
      note.innerHTML="<b>Tham lam trùng tối ưu</b> ở số tiền này ("+r.toi.length+
        " xu). Đừng vội kết luận tham lam luôn đúng: kéo số tiền hoặc đổi hệ xu để kiểm chứng tiếp.";
    }
    if(interacted)m6Done(ctx);
  }
  var segEl=seg(["Xu 1 · 3 · 4","Xu 1 · 2 · 5 · 10"],function(i){ setIdx=i; render(true); });
  s.input.addEventListener("input",function(){ render(true); });
  el.appendChild(stage); el.appendChild(segEl); el.appendChild(s.wrap);
  el.appendChild(st.el); el.appendChild(note);
  render(false);
};

/* 6.3 Ba lô chọn đồ — tự chọn, tham lam tỉ lệ, brute force 16 tập con */
M.knapsack=function(el,ctx){
  var items=[
    {ten:"Đèn pin",kg:3,diem:7},{ten:"Sách",kg:4,diem:9},
    {ten:"Bình nước",kg:5,diem:10},{ten:"Máy tính bảng",kg:6,diem:13}];
  var selected=[false,false,false,false];
  var ranGreedy=false,ranBrute=false;
  var stage=h("div","stage");
  var s=slider("Sức chứa ba lô",5,14,10,1,"kg");
  var st=stats([["0 / 10 kg","Khối lượng đã chọn"],["0","Điểm"],["—","Tham lam / Tối ưu (điểm)"]]);
  var note=notice("","Bấm vào từng món để tự xếp ba lô, hoặc chạy <b>tham lam theo tỉ lệ điểm/kg</b> rồi <b>brute force</b> để biết đáp án tối ưu thật.");
  function totals(){
    var kg=0,diem=0;
    items.forEach(function(it,i){ if(selected[i]){ kg+=it.kg; diem+=it.diem; } });
    return {kg:kg,diem:diem};
  }
  function greedy(cap){
    var order=items.map(function(it,i){ return i; }).sort(function(a,b){
      return items[b].diem/items[b].kg-items[a].diem/items[a].kg; });
    var sel=[false,false,false,false],kg=0,diem=0;
    order.forEach(function(i){
      if(kg+items[i].kg<=cap){ sel[i]=true; kg+=items[i].kg; diem+=items[i].diem; } });
    return {sel:sel,kg:kg,diem:diem,order:order};
  }
  function brute(cap){
    var best={sel:[false,false,false,false],kg:0,diem:0},feasible=0;
    for(var mask=0;mask<16;mask++){
      var kg=0,diem=0,sel=[false,false,false,false];
      items.forEach(function(it,i){
        if(mask&(1<<i)){ sel[i]=true; kg+=it.kg; diem+=it.diem; } });
      if(kg<=cap){ feasible++;
        if(diem>best.diem)best={sel:sel,kg:kg,diem:diem}; }
    }
    best.feasible=feasible; return best;
  }
  function names(sel){
    var out=[]; items.forEach(function(it,i){ if(sel[i])out.push(it.ten); });
    return out.length?out.join(" + "):"(không chọn món nào)";
  }
  function render(){
    var cap=+s.input.value,t=totals();
    stage.innerHTML="";
    var row=h("div","alg-chips");
    items.forEach(function(it,i){
      var b=h("button","alg-chip "+(selected[i]?"done":"pick"),
        it.ten+" · "+it.kg+"kg · "+it.diem+"đ");
      b.addEventListener("click",function(){
        selected[i]=!selected[i]; render();
        var t2=totals();
        if(t2.kg>cap){ note.className="notice bad";
          note.innerHTML="<b>Quá nặng!</b> Đã chọn "+t2.kg+" kg, vượt sức chứa "+cap+" kg. Bỏ bớt một món nhé."; }
        else { note.className="notice";
          note.innerHTML="Đang chọn <b>"+names(selected)+"</b>: "+t2.kg+" kg, "+t2.diem+
            " điểm, còn thừa "+(cap-t2.kg)+" kg. Chạy brute force để biết đã tối ưu chưa."; }
      });
      row.appendChild(b);
    });
    stage.appendChild(row);
    var barRow=h("div","alg-race");
    barRow.appendChild(h("span",null,"Ba lô"));
    var track=h("div","alg-track"); var fill=h("i");
    fill.style.width=Math.min(100,Math.round(t.kg/cap*100))+"%";
    fill.style.background=t.kg>cap?"#e11d48":"#0e9f6e";
    track.appendChild(fill); barRow.appendChild(track);
    barRow.appendChild(h("b",null,t.kg+" / "+cap+" kg"));
    stage.appendChild(barRow);
    st.set(0,t.kg+" / "+cap+" kg"); st.set(1,String(t.diem));
  }
  function compare(cap){
    var g=greedy(cap),o=brute(cap);
    st.set(2,g.diem+" / "+o.diem);
    return {g:g,o:o};
  }
  var btnGreedy=mkBtn("Tham lam theo tỉ lệ","primary",function(){
    var cap=+s.input.value,r=compare(cap);
    selected=r.g.sel.slice(); ranGreedy=true; render();
    note.className="notice"+(r.g.diem<r.o.diem?" warn":" good");
    note.innerHTML="<b>Tham lam theo tỉ lệ điểm/kg:</b> "+names(r.g.sel)+" — "+r.g.kg+" kg, "+r.g.diem+
      " điểm, thừa "+(cap-r.g.kg)+" kg không món nào còn vừa."+
      (r.g.diem<r.o.diem?" Tối ưu thật là "+r.o.diem+" điểm: phần sức chứa thừa bị bỏ phí làm tham lam thua."
                          :" Lần này tham lam trùng tối ưu.");
    if(ranBrute)m6Done(ctx);
  });
  var btnBrute=mkBtn("Tối ưu brute force (16 tập con)","",function(){
    var cap=+s.input.value,r=compare(cap);
    selected=r.o.sel.slice(); ranBrute=true; render();
    note.className="notice good";
    note.innerHTML="<b>Tối ưu thật:</b> xét cả 16 tập con ("+r.o.feasible+
      " tập không vượt sức chứa, kể cả tập rỗng), tốt nhất là "+names(r.o.sel)+" — "+r.o.kg+" kg, <b>"+
      r.o.diem+" điểm</b>. Tham lam theo tỉ lệ được "+r.g.diem+" điểm.";
    if(ranGreedy)m6Done(ctx);
  });
  var btnClear=mkBtn("↺ Xóa chọn","",function(){
    selected=[false,false,false,false]; render();
    note.className="notice";
    note.innerHTML="Bấm vào từng món để tự xếp ba lô, hoặc chạy tham lam rồi brute force để so sánh.";
  });
  s.input.addEventListener("input",function(){
    ranGreedy=false; ranBrute=false; st.set(2,"—"); render();
    note.className="notice";
    note.innerHTML="Sức chứa đổi thành <b>"+s.input.value+" kg</b>. Chạy lại tham lam và brute force: kết luận đúng/sai của tham lam phải kiểm chứng lại theo dữ liệu mới.";
  });
  render();
  el.appendChild(stage); el.appendChild(s.wrap); el.appendChild(st.el);
  el.appendChild(btnRow([btnGreedy,btnBrute,btnClear]));
  el.appendChild(note);
};

/* 6.4 Xếp lịch không trùng — bốn tiêu chí chọn buổi */
M.intervalSchedule=function(el,ctx){
  var acts=[
    {ma:"A",ten:"Triển lãm",bd:8,kt:12},{ma:"B",ten:"Đọc sách",bd:9,kt:10},
    {ma:"C",ten:"Kể chuyện",bd:10,kt:11},{ma:"D",ten:"Cờ vua",bd:11,kt:12},
    {ma:"E",ten:"Robot",bd:12,kt:14},{ma:"F",ten:"Âm nhạc",bd:13,kt:15},
    {ma:"G",ten:"Khoa học",bd:14,kt:16}];
  var stage=h("div","stage");
  var st=stats([["—","Số buổi xếp được"],["—","Số buổi/tập đã xét"],["5","Tối ưu thật (brute force)"]]);
  var note=notice("");
  function overlap(a,b){ return a.bd<b.kt&&b.bd<a.kt; }
  function greedyScan(key){
    var sel=[],trong=0;
    acts.slice().sort(key).forEach(function(a){
      if(a.bd>=trong){ sel.push(a); trong=a.kt; } });
    return {sel:sel,examined:acts.length};
  }
  function longest(){
    var sel=[],examined=0,conLai=acts.slice();
    while(true){
      var best=null;
      conLai.forEach(function(a){
        examined++;
        var trung=sel.some(function(x){ return overlap(a,x); });
        if(!trung&&(!best||(a.kt-a.bd)>(best.kt-best.bd)||
           ((a.kt-a.bd)===(best.kt-best.bd)&&a.kt<best.kt)))best=a;
      });
      if(!best)break;
      sel.push(best);
      conLai=conLai.filter(function(a){ return a!==best; });
    }
    sel.sort(function(a,b){ return a.bd-b.bd; });
    return {sel:sel,examined:examined};
  }
  function brute(){
    var best=[],feasible=0;
    for(var mask=0;mask<128;mask++){
      var sel=acts.filter(function(a,i){ return mask&(1<<i); });
      var ok=true;
      for(var i=0;i<sel.length&&ok;i++)
        for(var j=i+1;j<sel.length;j++)
          if(overlap(sel[i],sel[j]))ok=false;
      if(ok){ feasible++; if(sel.length>best.length)best=sel; }
    }
    return {sel:best,examined:128,feasible:feasible};
  }
  var strategies=[
    {ten:"Kết thúc sớm nhất",run:function(){ return greedyScan(function(a,b){ return a.kt-b.kt||a.bd-b.bd; }); },
     giai:"Buổi xong sớm nhất để lại nhiều thời gian nhất cho các buổi còn lại — đây là tiêu chí tham lam <b>luôn tối ưu</b> cho bài toán này."},
    {ten:"Bắt đầu sớm nhất",run:function(){ return greedyScan(function(a,b){ return a.bd-b.bd||a.kt-b.kt; }); },
     giai:"Buổi A bắt đầu sớm nhất nhưng chiếm phòng 8–12 giờ, chặn mất B, C, D. Bắt đầu sớm không có nghĩa là xong sớm."},
    {ten:"Dài nhất trước",run:longest,
     giai:"Buổi dài nhất A (4 giờ) được chọn đầu tiên và chặn ba buổi ngắn. Dài không đồng nghĩa với đáng xếp."},
    {ten:"Tối ưu brute force",run:brute,
     giai:"Liệt kê cả 128 tập con để kiểm chứng: lịch nhiều buổi nhất có 5 buổi, đúng bằng kết quả của tiêu chí kết thúc sớm nhất."}
  ];
  function render(idx,interacted){
    var r=strategies[idx].run();
    var chosen={}; r.sel.forEach(function(a){ chosen[a.ma]=true; });
    stage.innerHTML="";
    acts.forEach(function(a){
      var row=h("div","alg-race");
      row.appendChild(h("span",null,a.ma+" "+a.ten));
      var track=h("div","alg-track"); track.style.position="relative";
      var fill=h("i");
      fill.style.position="absolute"; fill.style.top="0"; fill.style.bottom="0";
      fill.style.left=((a.bd-8)/8*100)+"%";
      fill.style.width=((a.kt-a.bd)/8*100)+"%";
      fill.style.background=chosen[a.ma]?"#0e9f6e":"#94a3b8";
      fill.style.opacity=chosen[a.ma]?"1":"0.4";
      track.appendChild(fill); row.appendChild(track);
      row.appendChild(h("b",null,a.bd+"–"+a.kt+" giờ"+(chosen[a.ma]?" ✓":"")));
      stage.appendChild(row);
    });
    st.set(0,String(r.sel.length)); st.set(1,String(r.examined));
    note.className="notice"+(r.sel.length===5?" good":" warn");
    note.innerHTML="<b>"+strategies[idx].ten+":</b> "+r.sel.map(function(a){return a.ma;}).join(", ")+
      " — "+r.sel.length+" buổi. "+strategies[idx].giai;
    if(interacted)m6Done(ctx);
  }
  st.set(2,String(brute().sel.length));
  var segEl=seg(strategies.map(function(x){ return x.ten; }),
    function(i){ render(i,true); });
  el.appendChild(stage); el.appendChild(segEl); el.appendChild(st.el); el.appendChild(note);
  render(0,false);
};

/* 6.5 Quy hoạch động — leo cầu thang chi phí nhỏ nhất */
M.dynamicProgramming=function(el,ctx){
  var c=[2,3,4,3,5,4,6,5,7,6,8,7];
  var stage=h("div","stage");
  var s=slider("Leo tới bậc",4,12,8,1,"");
  var st=stats([["—","Tham lam (năng lượng)"],["—","Quy hoạch động (năng lượng)"],["—","Đường hợp lệ (brute force)"]]);
  var note=notice("");
  function solve(n){
    var vi=0,gPath=[0],gCost=0;
    while(vi<n){
      var opts=[vi+1]; if(vi+2<=n)opts.push(vi+2);
      var buoc=opts[0];
      opts.forEach(function(b){ if(c[b-1]<c[buoc-1])buoc=b; });
      gCost+=c[buoc-1]; gPath.push(buoc); vi=buoc;
    }
    var dp=[0],denTu=[null],i;
    for(i=1;i<=n;i++){ dp.push(0); denTu.push(null); }
    dp[1]=c[0]; denTu[1]=0;
    for(i=2;i<=n;i++){
      if(dp[i-1]<=dp[i-2]){ dp[i]=c[i-1]+dp[i-1]; denTu[i]=i-1; }
      else { dp[i]=c[i-1]+dp[i-2]; denTu[i]=i-2; }
    }
    var path=[],x=n;
    while(x!==null){ path.push(x); x=denTu[x]; }
    path.reverse();
    var paths=0,reNhat=Infinity;
    for(var mask=0;mask<(1<<n);mask++){
      var thu=[0];
      for(i=0;i<n;i++)if(mask&(1<<i))thu.push(i+1);
      if(thu[thu.length-1]!==n)continue;
      var ok=true,cost=0;
      for(var k=0;k<thu.length-1;k++){
        var gap=thu[k+1]-thu[k];
        if(gap!==1&&gap!==2)ok=false;
      }
      if(ok){ paths++;
        thu.slice(1).forEach(function(b){ cost+=c[b-1]; });
        if(cost<reNhat)reNhat=cost; }
    }
    return {gPath:gPath,gCost:gCost,dp:dp,path:path,paths:paths,reNhat:reNhat};
  }
  function render(interacted){
    var n=+s.input.value,r=solve(n);
    s.out.textContent="bậc "+n;
    stage.innerHTML="";
    stage.appendChild(h("p",null,"Chi phí đặt chân lên từng bậc 1–"+n+" (mỗi bước leo 1 hoặc 2 bậc):"));
    stage.appendChild(barsView(c.slice(0,n),r.path.slice(1).map(function(b){ return b-1; }),[]));
    stage.appendChild(h("p",null,"Bảng quy hoạch động dp[i] = chi phí rẻ nhất tới bậc i:"));
    stage.appendChild(chipsView(
      r.dp.map(function(v,i){ return "dp["+i+"]="+v; }),
      r.path,[]));
    st.set(0,String(r.gCost)); st.set(1,String(r.dp[n])); st.set(2,fmt(r.paths));
    note.className="notice good";
    note.innerHTML="<b>Tham lam</b> chọn bậc rẻ hơn trước mắt: "+r.gPath.join(" → ")+" tốn "+r.gCost+
      ". <b>Quy hoạch động</b>: "+r.path.join(" → ")+" tốn <b>"+r.dp[n]+"</b>, tiết kiệm "+(r.gCost-r.dp[n])+
      ". Bảng DP chỉ có "+(n+1)+" ô, trong khi brute force phải xét "+fmt(r.paths)+
      " đường hợp lệ và xác nhận chi phí nhỏ nhất là "+r.reNhat+".";
    if(interacted)m6Done(ctx);
  }
  s.input.addEventListener("input",function(){ render(true); });
  el.appendChild(stage); el.appendChild(s.wrap); el.appendChild(st.el); el.appendChild(note);
  render(false);
};

/* 6.6 Đánh đổi thời gian – bộ nhớ — bảng tổng tiền tố và điểm hòa vốn */
M.timeMemoryTradeoff=function(el,ctx){
  var stage=h("div","stage");
  var sN=slider("Bảng dựng tới n =",20,200,100,10,"");
  var sQ=slider("Số lần hỏi",1,50,10,1,"lần");
  var st=stats([["—","Đáp án tổng"],["—","Bảng đầy đủ thắng từ lần hỏi"],["—","Bộ nhớ bảng đầy đủ / mốc"]]);
  var note=notice("");
  function render(interacted){
    var N=+sN.input.value,q=+sQ.input.value,nHoi=N-1;
    var bang=[0,1],buocDung=0,k;
    for(k=2;k<=N;k++){ bang.push(bang[k-1]+k); buocDung++; }
    var dapAn=bang[nHoi];
    var moiLanKhongBang=nHoi-1;
    var tongKhongBang=q*moiLanKhongBang;
    var tongDayDu=buocDung+q;
    var soMoc=Math.floor(N/10)+1;
    var buocMocMoiLan=1+(nHoi%10);
    var tongMoc=buocDung+q*buocMocMoiLan;
    var hoaVon=1;
    while(buocDung+hoaVon>=hoaVon*moiLanKhongBang)hoaVon++;
    var max=Math.max(tongKhongBang,tongDayDu,tongMoc);
    stage.innerHTML="";
    stage.appendChild(h("p",null,"Hỏi <b>"+q+" lần</b> cùng một câu: tổng 1 + 2 + ... + "+nHoi+
      " = <b>"+fmt(dapAn)+"</b>. Mỗi phép cộng hoặc lần tra bảng tính là một bước:"));
    stage.appendChild(m6Race("Không bảng",tongKhongBang,max,"#e11d48"," bước · 0 ô"));
    stage.appendChild(m6Race("Bảng đầy đủ",tongDayDu,max,"#0e9f6e"," bước · "+(N+1)+" ô"));
    stage.appendChild(m6Race("Mốc mỗi 10",tongMoc,max,"#d97706"," bước · "+soMoc+" ô"));
    st.set(0,fmt(dapAn)); st.set(1,"lần "+hoaVon);
    st.set(2,(N+1)+" ô / "+soMoc+" ô");
    var thang=Math.min(tongKhongBang,tongDayDu,tongMoc);
    note.className="notice"+(thang===tongKhongBang?" warn":" good");
    if(q<hoaVon){
      note.innerHTML="<b>Hỏi ít thì đừng dựng bảng:</b> tính thẳng tốn "+fmt(tongKhongBang)+
        " bước, dựng bảng đầy đủ rồi tra tốn "+fmt(tongDayDu)+" bước. Bảng chỉ thắng từ lần hỏi thứ "+
        hoaVon+" trở đi, khi công dựng "+buocDung+" phép cộng được bù lại.";
    } else {
      note.innerHTML="<b>Bảng đầy đủ thắng</b> với "+fmt(tongDayDu)+" bước so với "+fmt(tongKhongBang)+
        " bước tính lại, đổi lại phải chứa "+(N+1)+" ô nhớ. Bảng mốc chỉ cần "+soMoc+" ô và tốn "+
        fmt(tongMoc)+" bước — lựa chọn cân bằng khi bộ nhớ ít. Điểm hòa vốn: lần hỏi thứ "+hoaVon+".";
    }
    if(interacted)m6Done(ctx);
  }
  sN.input.addEventListener("input",function(){ render(true); });
  sQ.input.addEventListener("input",function(){ render(true); });
  el.appendChild(stage); el.appendChild(sN.wrap); el.appendChild(sQ.wrap);
  el.appendChild(st.el); el.appendChild(note);
  render(false);
};

/* ALGOVERSE — mô hình miền 7 Cấu trúc dữ liệu (7.1–7.6)
   Đoạn này gắn vào M trong models-src.js: chèn ngay trước dòng
   window.ALG_MODELS=M; để dùng chung helper h/fmt/stats/slider/seg/
   notice/btnRow/mkBtn/barsView/chipsView/player/range.
   Mọi mô hình thao tác thật trên cấu trúc thật, đếm bước từ chính
   quá trình chạy và khớp số liệu bài mẫu trong data-parts/mien-7.json. */

/* 7.1 Mảng và danh sách — lấy theo vị trí, chèn dịch phần tử, thêm cuối */
M.arrayList=function(el,ctx){
  var a,step,shifts,hi,note,stage,st;
  function reset(){ a=[14,27,8,35,19]; step=0; shifts=0; hi=[3]; }
  stage=h("div","stage");
  st=stats([["5","Độ dài danh sách"],["0","Tổng phần tử đã dịch"],["0 / 3","Thao tác bài mẫu"]]);
  note=notice("","Bài mẫu: lấy <b>a[3]</b>, chèn <b>99</b> vào vị trí 2, thêm <b>42</b> vào cuối. Bấm đúng thứ tự và xem thao tác nào phải dịch phần tử.");
  function render(){
    stage.innerHTML="";
    stage.appendChild(h("p",null,"<b>a</b> — mỗi ô ghi <i>vị trí: giá trị</i>, vị trí đếm từ 0:"));
    stage.appendChild(chipsView(a.map(function(v,i){return i+": "+v;}),hi,[]));
    st.set(0,String(a.length)); st.set(1,String(shifts));
    st.set(2,Math.min(step,3)+" / 3");
  }
  var ops=[
    ["1. Lấy a[3]",function(){
      hi=[3];
      note.className="notice";
      note.innerHTML="Địa chỉ ô 3 = địa chỉ đầu + 3 × cỡ ô → tới thẳng, <b>a[3] = "+a[3]+"</b>, dịch <b>0</b> phần tử. Lấy theo vị trí là O(1).";
    }],
    ["2. Chèn 99 vào vị trí 2",function(){
      var d=a.length-2; shifts+=d; a.splice(2,0,99); hi=[2,3,4,5];
      note.className="notice";
      note.innerHTML="Chèn không ghi đè: <b>"+d+" phần tử</b> (8, 35, 19) xích sang phải một ô, đúng công thức n − p = 5 − 2 = 3. Danh sách: ["+a.join(", ")+"].";
    }],
    ["3. Thêm 42 vào cuối",function(){
      a.push(42); hi=[a.length-1];
      note.className="notice good";
      note.innerHTML="Thêm vào cuối dịch <b>0</b> phần tử: ["+a.join(", ")+"], độ dài "+a.length+". Tổng dịch cả bài mẫu là "+shifts+" — khớp bảng đếm bước.";
      if(ctx&&ctx.onDone)ctx.onDone();
    }],
    ["Thử thêm: xóa phần tử đầu",function(){
      var d=a.length-1,removed=a.shift(); shifts+=d; hi=range(0,a.length);
      note.className="notice warn";
      note.innerHTML="Xóa "+removed+" ở đầu buộc <b>"+d+" phần tử</b> còn lại dịch sang trái — vị trí xóa đắt nhất. Muốn lấy ở đầu thường xuyên, hãy dùng hàng đợi (7.3).";
    }]
  ];
  var btns=ops.map(function(op,i){
    return mkBtn(op[0],i===0?"primary":"",function(){
      if(i!==step){ note.className="notice warn";
        note.innerHTML="Chưa tới thao tác này — làm đúng thứ tự bài mẫu để số lần dịch khớp bảng đếm bước."; return; }
      op[1](); step++; render();
    });
  });
  var resetBtn=mkBtn("↺ Từ đầu","",function(){ reset(); render();
    note.className="notice";
    note.innerHTML="Bài mẫu: lấy <b>a[3]</b>, chèn <b>99</b> vào vị trí 2, thêm <b>42</b> vào cuối."; });
  reset(); render();
  el.appendChild(stage); el.appendChild(btnRow(btns.concat([resetBtn])));
  el.appendChild(st.el); el.appendChild(note);
};

/* 7.2 Ngăn xếp — push/pop thật, Undo/Redo hai ngăn xếp */
M.stackUndo=function(el,ctx){
  var pool=["Vẽ nhà","Tô màu","Thêm chữ","Dán ngôi sao","Đổi nền trời"];
  var stack=[],redo=[],next=0,pushes=0,pops=0;
  var stage=h("div","stage");
  var st=stats([["0","Hành động trong ngăn xếp"],["0","Lần push"],["0","Lần pop (Hoàn tác)"]]);
  var note=notice("","Làm theo bài mẫu: <b>push 3 hành động</b> (Vẽ nhà, Tô màu, Thêm chữ) rồi <b>Hoàn tác</b> một lần. Sau đó cứ push/pop tự do để thử Redo.");
  function render(){
    stage.innerHTML="";
    stage.appendChild(h("p",null,"<b>Ngăn xếp hành động</b> (đáy → đỉnh, chỉ chạm được đỉnh):"));
    stage.appendChild(visualStack(stack.length?stack:["(trống)"],[stack.length?stack.length-1:0]));
    stage.appendChild(h("p",null,"<b>Ngăn xếp Làm lại (Redo)</b> (đáy → đỉnh):"));
    stage.appendChild(visualStack(redo.length?redo:["(trống)"],[redo.length?redo.length-1:0]));
    st.set(0,String(stack.length)); st.set(1,String(pushes)); st.set(2,String(pops));
  }
  var pushBtn=mkBtn("Push hành động mới","primary",function(){
    var act=pool[next%pool.length]; next++;
    stack.push(act); pushes++;
    var cleared=redo.length; redo=[];
    note.className="notice";
    note.innerHTML="Push <b>"+act+"</b> lên đỉnh. Ngăn xếp: ["+stack.join(", ")+"]."+
      (cleared?" Hành động mới làm ngăn xếp Redo cũ hết hiệu lực nên đã xóa "+cleared+" mục.":"");
    render();
  });
  var popBtn=mkBtn("Hoàn tác (pop đỉnh)","",function(){
    if(!stack.length){ note.className="notice warn";
      note.innerHTML="Ngăn xếp trống — không còn hành động nào để hoàn tác."; return; }
    var act=stack.pop(); redo.push(act); pops++;
    note.className="notice"+(act==="Thêm chữ"&&pushes>=3?" good":"");
    note.innerHTML="Pop lấy đúng đỉnh <b>"+act+"</b> ra (vào sau ra trước — LIFO)."+
      (stack.length?" Đỉnh mới là <b>"+stack[stack.length-1]+"</b>.":" Ngăn xếp đã trống.");
    if(pushes>=3&&pops>=1&&ctx&&ctx.onDone)ctx.onDone();
    render();
  });
  var redoBtn=mkBtn("Làm lại (Redo)","",function(){
    if(!redo.length){ note.className="notice warn";
      note.innerHTML="Chưa có gì để làm lại — hãy Hoàn tác trước đã."; return; }
    var act=redo.pop(); stack.push(act);
    note.className="notice";
    note.innerHTML="Redo pop <b>"+act+"</b> khỏi ngăn xếp Redo và push ngược lại lên đỉnh.";
    render();
  });
  var resetBtn=mkBtn("↺ Từ đầu","",function(){
    stack=[]; redo=[]; next=0; pushes=0; pops=0; render();
    note.className="notice";
    note.innerHTML="Làm theo bài mẫu: <b>push 3 hành động</b> rồi <b>Hoàn tác</b> một lần.";
  });
  render();
  el.appendChild(stage);
  el.appendChild(btnRow([pushBtn,popBtn,redoBtn,resetBtn]));
  el.appendChild(st.el); el.appendChild(note);
};

/* 7.3 Hàng đợi — enqueue/dequeue thật, FIFO */
M.queueLine=function(el,ctx){
  var pool=["An","Bình","Chi","Dũng","Hà","Lan","Mai","Tuấn"];
  var queue=[],served=[],next=0,enq=0,deq=0;
  var stage=h("div","stage");
  var st=stats([["0","Bạn đang chờ"],["0","Lần enqueue"],["0","Lần dequeue"]]);
  var note=notice("","Làm theo bài mẫu: cho <b>An, Bình, Chi, Dũng</b> vào hàng, phục vụ 1 bạn, cho <b>Hà</b> vào hàng, phục vụ tiếp 1 bạn. Hàng còn lại phải là [Chi, Dũng, Hà].");
  function render(){
    stage.innerHTML="";
    stage.appendChild(h("p",null,"<b>Hàng đợi</b> (đầu hàng → cuối hàng):"));
    if(!queue.length)stage.appendChild(visualArray(["(hàng trống)"],[0],[],{"đầu":0,"cuối":0}));
    else stage.appendChild(visualArray(queue,[0,queue.length-1],[],{"đầu hàng":0,"cuối hàng":queue.length-1}));
    stage.appendChild(h("p",null,"<b>Đã phục vụ theo thứ tự:</b> "+
      (served.length?served.join(" → "):"(chưa ai)")));
    st.set(0,String(queue.length)); st.set(1,String(enq)); st.set(2,String(deq));
  }
  var enqBtn=mkBtn("Cho bạn tiếp theo vào hàng (enqueue)","primary",function(){
    var name=pool[next%pool.length]; next++;
    queue.push(name); enq++;
    note.className="notice";
    note.innerHTML="<b>"+name+"</b> vào cuối hàng. Hàng: ["+queue.join(", ")+"] — người mới không chen lên trước người chờ lâu hơn.";
    render();
  });
  var deqBtn=mkBtn("Phục vụ bạn đầu hàng (dequeue)","",function(){
    if(!queue.length){ note.className="notice warn";
      note.innerHTML="Hàng trống — chưa có ai để phục vụ."; return; }
    var name=queue.shift(); served.push(name); deq++;
    var sampleDone=(enq===5&&deq===2&&queue.join(",")==="Chi,Dũng,Hà");
    note.className="notice"+(sampleDone?" good":"");
    note.innerHTML="Dequeue lấy <b>"+name+"</b> ở đầu hàng (vào trước ra trước — FIFO)."+
      (sampleDone?" Hàng còn [Chi, Dũng, Hà] — khớp đúng bài mẫu!":
        queue.length?" Đầu hàng mới là <b>"+queue[0]+"</b>.":" Hàng đã trống.");
    if(sampleDone&&ctx&&ctx.onDone)ctx.onDone();
    render();
  });
  var resetBtn=mkBtn("↺ Từ đầu","",function(){
    queue=[]; served=[]; next=0; enq=0; deq=0; render();
    note.className="notice";
    note.innerHTML="Làm theo bài mẫu: cho <b>An, Bình, Chi, Dũng</b> vào hàng, phục vụ 1 bạn, cho <b>Hà</b> vào hàng, phục vụ tiếp 1 bạn.";
  });
  render();
  el.appendChild(stage);
  el.appendChild(btnRow([enqBtn,deqBtn,resetBtn]));
  el.appendChild(st.el); el.appendChild(note);
};

/* 7.4 Cây — duyệt DFS thật trên cây thư mục, tìm đường dẫn, thêm tệp */
M.treeFolders=function(el,ctx){
  function freshTree(){
    return {name:"Trường",children:[
      {name:"Tin học",children:[{name:"bai1.txt"},{name:"bai2.txt"}]},
      {name:"Toán",children:[{name:"hinh.png"}]},
      {name:"anh-lop.jpg"}]};
  }
  var tree=freshTree(),visited=[],pathHi=[],added=0;
  var stage=h("div","stage");
  var st=stats([["0 / 7","Nút đã thăm (DFS)"],["4","Tệp (lá)"],["6","Cạnh (= nút − 1)"]]);
  var note=notice("","Bấm <b>Duyệt nút tiếp</b> để đi sâu hết một nhánh rồi quay lại (DFS): thứ tự phải là Trường, Tin học, bai1.txt, bai2.txt, Toán, hinh.png, anh-lop.jpg.");
  function flatten(node,depth,path,out){
    var nodePath=path?path+"/"+node.name:node.name;
    out.push({name:node.name,depth:depth,path:nodePath,leaf:!node.children});
    (node.children||[]).forEach(function(c){ flatten(c,depth+1,nodePath,out); });
    return out;
  }
  function nodes(){ return flatten(tree,0,"",[]); }
  function render(){
    var ns=nodes();
    stage.innerHTML="";
    var leafX=70,nodeMap={},treeNodes=[],treeEdges=[];
    function layout(node,depth,path){
      var nodePath=path?path+"/"+node.name:node.name;
      var item={id:nodePath,label:node.name,x:0,y:42+depth*105,w:Math.max(110,Math.min(170,node.name.length*11+34))};
      nodeMap[nodePath]=item;treeNodes.push(item);
      if(node.children&&node.children.length){
        var childXs=node.children.map(function(c){return layout(c,depth+1,nodePath);});
        item.x=childXs.reduce(function(a,b){return a+b;},0)/childXs.length;
        node.children.forEach(function(c){treeEdges.push([nodePath,nodePath+"/"+c.name]);});
      }else{item.x=leafX;leafX+=145;}
      return item.x;
    }
    layout(tree,0,"");
    var hiIds=pathHi.slice(),doneIds=visited.map(function(i){return ns[i].path;});
    if(visited.length)hiIds.push(ns[visited[visited.length-1]].path);
    stage.appendChild(visualTree(treeNodes,treeEdges,{
      viewBox:"0 0 "+Math.max(620,leafX)+" 300",label:"Cây thư mục Trường",
      hi:hiIds,done:doneIds,
      activeEdges:treeEdges.filter(function(e){return pathHi.indexOf(e[0])>=0&&pathHi.indexOf(e[1])>=0;})
    }));
    var leaves=ns.filter(function(n){return n.leaf;}).length;
    st.set(0,visited.length+" / "+ns.length);
    st.set(1,String(leaves)); st.set(2,String(ns.length-1));
  }
  var stepBtn=mkBtn("Duyệt nút tiếp (DFS) →","primary",function(){
    var ns=nodes();
    if(visited.length>=ns.length){ note.className="notice warn";
      note.innerHTML="Đã thăm đủ "+ns.length+" nút, mỗi nút đúng một lần — duyệt cây tốn O(n). Bấm Từ đầu để duyệt lại."; return; }
    var i=visited.length; visited.push(i); pathHi=[];
    var n=ns[i];
    note.className="notice"+(visited.length===ns.length?" good":"");
    note.innerHTML="Thăm nút thứ "+(i+1)+": <b>"+n.path+"</b>"+
      (n.leaf?" (lá — một tệp).":" (thư mục — đi sâu vào các nút con trước).")+
      (visited.length===ns.length?" Duyệt xong: "+ns.length+" nút, "+
        ns.filter(function(x){return x.leaf;}).length+" tệp, khớp bài mẫu.":"");
    if(visited.length===ns.length&&ctx&&ctx.onDone)ctx.onDone();
    render();
  });
  var findBtn=mkBtn("Tìm tệp bai2.txt","",function(){
    var ns=nodes(),target=null;
    ns.forEach(function(n){ if(n.name==="bai2.txt")target=n; });
    if(!target)return;
    var parts=target.path.split("/"),acc="";
    pathHi=parts.map(function(p){ acc=acc?acc+"/"+p:p; return acc; });
    note.className="notice good";
    note.innerHTML="Đường dẫn duy nhất tới tệp: <b>"+target.path+"</b> — trong cây, từ gốc tới mỗi nút chỉ có một đường, dài bằng độ sâu của nút (2 cạnh).";
    render();
  });
  var addBtn=mkBtn("Thêm tệp mới vào Tin học","",function(){
    added++;
    tree.children[0].children.push({name:"bai"+(2+added)+".txt"});
    visited=[]; pathHi=[];
    var ns=nodes();
    note.className="notice";
    note.innerHTML="Đã thêm <b>bai"+(2+added)+".txt</b>: cây thành "+ns.length+
      " nút, "+(ns.length-1)+" cạnh. Thuật toán duyệt không đổi, chỉ thăm thêm một lá — bấm Duyệt để đếm lại.";
    render();
  });
  var resetBtn=mkBtn("↺ Từ đầu","",function(){
    tree=freshTree(); visited=[]; pathHi=[]; added=0; render();
    note.className="notice";
    note.innerHTML="Bấm <b>Duyệt nút tiếp</b> để đi sâu hết một nhánh rồi quay lại (DFS).";
  });
  render();
  el.appendChild(stage);
  el.appendChild(btnRow([stepBtn,findBtn,addBtn,resetBtn]));
  el.appendChild(st.el); el.appendChild(note);
};

/* 7.5 Đồ thị lưu trữ — danh sách kề và ma trận kề dựng thật từ cạnh */
M.graphStorage=function(el,ctx){
  var V=["A","B","C","D","E"];
  var label={A:"A cổng",B:"B thư viện",C:"C sân",D:"D phòng Tin",E:"E căng tin"};
  var E=[["A","B"],["A","C"],["B","D"],["C","E"],["D","E"],["B","E"]];
  var pos={A:[90,60],B:[300,40],C:[90,220],D:[510,60],E:[330,230]};
  var adj={},matrix=[];
  V.forEach(function(v){ adj[v]=[]; });
  E.forEach(function(e){ adj[e[0]].push(e[1]); adj[e[1]].push(e[0]); });
  V.forEach(function(){ matrix.push([0,0,0,0,0]); });
  E.forEach(function(e){
    matrix[V.indexOf(e[0])][V.indexOf(e[1])]=1;
    matrix[V.indexOf(e[1])][V.indexOf(e[0])]=1;
  });
  var mode=0,selected="B",seenMode={0:true},pickedB=false;
  var stage=h("div","stage");
  var st=stats([["12","Mục danh sách kề (2E)"],["25","Ô ma trận kề (V²)"],["3","Bậc của đỉnh đang chọn"]]);
  var note=notice("","Đồ thị 5 đỉnh, 6 cạnh. Bấm từng đỉnh để xem hàng xóm, chuyển qua lại <b>danh sách kề</b> và <b>ma trận kề</b> để so bộ nhớ: 12 mục so với 25 ô.");
  function maybeDone(){
    if(seenMode[0]&&seenMode[1]&&pickedB&&ctx&&ctx.onDone)ctx.onDone();
  }
  function render(){
    stage.innerHTML="";
    var svg="<svg viewBox='0 0 600 290' class='alg-tree' role='img' aria-label='Sơ đồ trường 5 đỉnh 6 cạnh'>";
    E.forEach(function(e){
      var hot=(e[0]===selected||e[1]===selected);
      svg+="<line x1='"+pos[e[0]][0]+"' y1='"+pos[e[0]][1]+"' x2='"+pos[e[1]][0]+
        "' y2='"+pos[e[1]][1]+"'"+(hot?" style='stroke:#f59e0b;stroke-width:5'":"")+ "/>";
    });
    V.forEach(function(v){
      var on=(v===selected||adj[selected].indexOf(v)>=0);
      svg+="<circle cx='"+pos[v][0]+"' cy='"+pos[v][1]+"' r='24' class='"+(on?"on":"")+"'/>"+
        "<text x='"+pos[v][0]+"' y='"+(pos[v][1]+6)+"' text-anchor='middle'>"+v+"</text>";
    });
    var box=h("div"); box.innerHTML=svg+"</svg>"; stage.appendChild(box);
    stage.appendChild(h("p",null,"Đỉnh đang chọn: <b>"+label[selected]+
      "</b> · Hàng xóm: <b>"+adj[selected].join(", ")+"</b> · Bậc "+adj[selected].length));
    if(mode===0){
      stage.appendChild(h("p",null,"<b>Danh sách kề</b> — mỗi cạnh ghi ở cả hai đầu, tổng "+
        V.reduce(function(s,v){return s+adj[v].length;},0)+" mục = 2 × "+E.length+" cạnh:"));
      stage.appendChild(visualTable(["Đỉnh","Danh sách hàng xóm"],V.map(function(v){return [v,adj[v].join(", ")];}),[V.indexOf(selected)]));
    }else{
      stage.appendChild(h("p",null,"<b>Ma trận kề 5 × 5</b> — 25 ô, trong đó 12 ô bằng 1 và 13 ô bằng 0 (cất cả 'không có cạnh'):"));
      stage.appendChild(visualTable([""].concat(V),V.map(function(v,i){return [v].concat(matrix[i]);}),[V.indexOf(selected)]));
    }
    var entries=V.reduce(function(s,v){return s+adj[v].length;},0);
    st.set(0,String(entries)); st.set(1,String(V.length*V.length));
    st.set(2,String(adj[selected].length));
  }
  var modeSeg=seg(["Danh sách kề","Ma trận kề"],function(i){
    mode=i; seenMode[i]=true; render(); maybeDone();
    note.className="notice";
    note.innerHTML=i===0?
      "Danh sách kề liệt kê hàng xóm của "+selected+" chỉ đọc <b>"+adj[selected].length+" mục</b> — đúng bậc của đỉnh.":
      "Ma trận kề tra một cạnh cụ thể chỉ nhìn <b>1 ô</b>, nhưng liệt kê hàng xóm phải quét cả hàng <b>5 ô</b> và tốn 25 ô bộ nhớ.";
  });
  var pickRow=btnRow(V.map(function(v){
    return mkBtn(label[v],"",function(){
      selected=v; if(v==="B")pickedB=true; render(); maybeDone();
      note.className="notice";
      note.innerHTML="Hàng xóm của <b>"+label[v]+"</b>: "+adj[v].join(", ")+
        " (bậc "+adj[v].length+"). Cạnh nối với "+v+" được tô đậm trên sơ đồ.";
    });
  }));
  var checkBtn=mkBtn("Hỏi: C có nối thẳng D không?","",function(){
    var scans=0,found=false;
    for(var i=0;i<adj.C.length;i++){ scans++; if(adj.C[i]==="D"){found=true;break;} }
    var cell=matrix[V.indexOf("C")][V.indexOf("D")];
    note.className="notice good";
    note.innerHTML="Danh sách kề phải rà <b>"+scans+" mục</b> của C ("+adj.C.join(", ")+
      ") mới kết luận <b>"+(found?"có":"không")+" nối thẳng</b>. Ma trận kề nhìn đúng <b>1 ô</b> hàng C cột D = "+cell+
      " là biết ngay. Mỗi cách lưu thắng một loại câu hỏi!";
    if(ctx&&ctx.onDone)ctx.onDone();
  });
  render();
  el.appendChild(stage); el.appendChild(modeSeg);
  el.appendChild(pickRow); el.appendChild(btnRow([checkBtn]));
  el.appendChild(st.el); el.appendChild(note);
};

/* 7.6 Bộ nhớ đệm — cache LRU thật, hit/miss và thời gian đếm thật */
M.cacheMemory=function(el,ctx){
  var cap=3,cache=[],hit=0,miss=0,last=null,lastHit=null,sampleAt=0;
  var sampleSeq=["A","B","C","A","D","A"];
  var stage=h("div","stage");
  var capSlider=slider("Dung lượng đệm",2,4,3,1,"món");
  var st=stats([["0","Hit (trúng đệm)"],["0","Miss (trượt đệm)"],["0","Tổng thời gian (hit 1, miss 10)"]]);
  var note=notice("","Bấm <b>Chạy yêu cầu tiếp theo của dãy mẫu</b> sáu lần (A, B, C, A, D, A) với đệm 3 món: kết quả phải là 2 hit, 4 miss, đệm cuối [C, D, A], tổng thời gian 42. Hoặc tự bấm yêu cầu A–E bất kì.");
  function render(){
    stage.innerHTML="";
    stage.appendChild(h("p",null,"<b>Bộ nhớ đệm</b> (lâu không dùng nhất → mới dùng nhất, tối đa "+cap+" món):"));
    if(!cache.length)stage.appendChild(chipsView(["(đệm trống)"],[],[]));
    else stage.appendChild(chipsView(cache.map(function(v,i){
      return (i===0&&cache.length===cap?"sắp bị đuổi: ":"")+v;
    }),last?[cache.indexOf(last)]:[],[]));
    var total=hit+miss;
    stage.appendChild(h("p",null,total?
      "Đã có "+total+" yêu cầu · Tỉ lệ trúng: <b>"+hit+"/"+total+" = "+
        Math.round(hit/total*100)+"%</b> · Không có đệm sẽ tốn "+(total*10)+
        ", có đệm tốn "+(hit*1+miss*10)+".":
      "Chưa có yêu cầu nào."));
    st.set(0,String(hit)); st.set(1,String(miss));
    st.set(2,String(hit*1+miss*10));
  }
  function request(item){
    last=item;
    var idx=cache.indexOf(item);
    if(idx>=0){
      hit++; lastHit=true;
      cache.splice(idx,1); cache.push(item);
      note.className="notice good";
      note.innerHTML="<b>Hit!</b> "+item+" đã có trong đệm, lấy trong 1 đơn vị thời gian. "+
        item+" vừa được dùng nên chuyển lên vị trí mới nhất: ["+cache.join(", ")+"].";
    }else{
      miss++; lastHit=false;
      var evicted=null;
      if(cache.length>=cap)evicted=cache.shift();
      cache.push(item);
      note.className="notice warn";
      note.innerHTML="<b>Miss.</b> "+item+" chưa có trong đệm, phải tải từ nguồn tốn 10 đơn vị."+
        (evicted?" Đệm đầy nên đuổi <b>"+evicted+"</b> (lâu không dùng nhất — LRU).":"")+
        " Đệm: ["+cache.join(", ")+"].";
    }
    if(hit+miss>=6&&ctx&&ctx.onDone)ctx.onDone();
    render();
  }
  var sampleBtn=mkBtn("Chạy yêu cầu tiếp theo của dãy mẫu →","primary",function(){
    if(sampleAt>=sampleSeq.length){ note.className="notice warn";
      note.innerHTML="Dãy mẫu đã chạy hết 6 yêu cầu. Bấm Từ đầu để chạy lại, hoặc tự bấm yêu cầu A–E."; return; }
    request(sampleSeq[sampleAt]); sampleAt++;
    if(sampleAt===sampleSeq.length){
      var ok=(cap===3&&hit===2&&miss===4&&cache.join(",")==="C,D,A");
      note.innerHTML+="<br><b>Tổng kết dãy mẫu:</b> "+hit+" hit, "+miss+
        " miss, đệm cuối ["+cache.join(", ")+"], tổng thời gian "+(hit+miss*10)+
        (ok?" — khớp đúng bài mẫu (42 thay vì 60 khi không có đệm).":
            " (dung lượng đang là "+cap+" nên khác bài mẫu đệm 3 món).");
      if(ctx&&ctx.onDone)ctx.onDone();
    }
  });
  var reqRow=btnRow(["A","B","C","D","E"].map(function(item){
    return mkBtn("Yêu cầu "+item,"",function(){ request(item); });
  }));
  var resetBtn=mkBtn("↺ Từ đầu","",function(){
    cache=[]; hit=0; miss=0; last=null; lastHit=null; sampleAt=0; render();
    note.className="notice";
    note.innerHTML="Bấm <b>Chạy yêu cầu tiếp theo của dãy mẫu</b> sáu lần (A, B, C, A, D, A), hoặc tự bấm yêu cầu A–E bất kì.";
  });
  capSlider.input.addEventListener("input",function(){
    cap=+capSlider.input.value;
    cache=[]; hit=0; miss=0; last=null; sampleAt=0; render();
    note.className="notice";
    note.innerHTML="Dung lượng đệm đổi thành <b>"+cap+" món</b> và đệm đã làm trống để đếm lại từ đầu. "+
      (cap===3?"Đây là dung lượng của bài mẫu.":"So sánh số hit với đệm 3 món của bài mẫu xem đệm to hơn có luôn trúng nhiều hơn không.");
  });
  render();
  el.appendChild(stage); el.appendChild(capSlider.wrap);
  el.appendChild(btnRow([sampleBtn,resetBtn])); el.appendChild(reqRow);
  el.appendChild(st.el); el.appendChild(note);
};

/* ALGOVERSE — mô hình tương tác miền 8: Thuật toán quanh ta (8.1–8.6)
   Gắn vào M, dùng helper sẵn có của models-src.js (h, fmt, stats, slider, seg,
   notice, btnRow, mkBtn, barsView, chipsView, player).
   Hai cách nạp đều chạy:
   (a) chèn nội dung này vào trong IIFE của models-src.js (trước window.ALG_MODELS=M),
       khi đó M và các helper lấy trực tiếp từ phạm vi sẵn có;
   (b) nạp như script riêng SAU models-src.js, khi đó M lấy từ window.ALG_MODELS
       và chỉ khi helper không có trong phạm vi mới dùng bản dự phòng tối thiểu
       cùng tên lớp CSS ở cuối khối đầu file.
   Mọi mô hình chạy thuật toán thật trên dữ liệu mẫu nhỏ, đếm bước từ chính quá
   trình chạy; dữ liệu mặc định khớp bài mẫu A → Z của mien-8.json. */
(function(){
"use strict";
var M8=(typeof M!=="undefined"&&M)?M:((typeof window!=="undefined")?(window.ALG_MODELS=window.ALG_MODELS||{}):{});
var h8=(typeof h!=="undefined")?h:null;
var fmt8=(typeof fmt!=="undefined")?fmt:null;
var stats8=(typeof stats!=="undefined")?stats:null;
var slider8=(typeof slider!=="undefined")?slider:null;
var seg8=(typeof seg!=="undefined")?seg:null;
var notice8=(typeof notice!=="undefined")?notice:null;
var btnRow8=(typeof btnRow!=="undefined")?btnRow:null;
var mkBtn8=(typeof mkBtn!=="undefined")?mkBtn:null;
var barsView8=(typeof barsView!=="undefined")?barsView:null;
var chipsView8=(typeof chipsView!=="undefined")?chipsView:null;
var player8=(typeof player!=="undefined")?player:null;

/* Bản dự phòng tối thiểu — chỉ dùng khi nạp script riêng mà helper chưa lộ ra.
   Cùng tên lớp CSS với models-src.js để giao diện không đổi. */
if(!h8){
  h8=function(tag,cls,html){ var e=document.createElement(tag); if(cls)e.className=cls; if(html!=null)e.innerHTML=html; return e; };
  fmt8=function(n){ return Number(n).toLocaleString("vi-VN"); };
  stats8=function(items){ var el=h8("div","readout"); var vals=[];
    items.forEach(function(it){ var s=h8("div","stat"); var b=h8("b",null,it[0]); var sp=h8("span",null,it[1]);
      s.appendChild(b); s.appendChild(sp); el.appendChild(s); vals.push(b); });
    return {el:el,set:function(i,v){ vals[i].textContent=v; }}; };
  slider8=function(label,min,max,val,step,unit){ var wrap=h8("div","ctl"); var lab=h8("label",null,label);
    var inp=h8("input"); inp.type="range"; inp.min=min; inp.max=max; inp.value=val; inp.step=step||1;
    var out=h8("output",null,val+(unit?" "+unit:""));
    inp.addEventListener("input",function(){ out.textContent=inp.value+(unit?" "+unit:""); });
    wrap.appendChild(lab); wrap.appendChild(inp); wrap.appendChild(out);
    return {wrap:wrap,input:inp,out:out}; };
  seg8=function(options,onPick){ var el=h8("div","seg"); var btns=[];
    options.forEach(function(o,i){ var b=h8("button",i===0?"on":"",o);
      b.addEventListener("click",function(){ btns.forEach(function(x){x.className="";}); b.className="on"; onPick(i); });
      btns.push(b); el.appendChild(b); });
    return el; };
  notice8=function(cls,html){ return h8("div","notice "+(cls||""),html); };
  btnRow8=function(list){ var r=h8("div","btnrow"); list.forEach(function(b){ r.appendChild(b); }); return r; };
  mkBtn8=function(label,cls,fn){ var b=h8("button","btn "+(cls||""),label); b.addEventListener("click",fn); return b; };
  barsView8=function(arr,hi,done){ var max=Math.max.apply(null,arr.concat([1])); var wrap=h8("div","alg-bars");
    arr.forEach(function(v,i){ var col=h8("div","alg-col"+(hi&&hi.indexOf(i)>=0?" hi":"")+(done&&done.indexOf(i)>=0?" done":""));
      var bar=h8("div","alg-bar"); bar.style.height=Math.max(12,Math.round(v/max*150))+"px";
      col.appendChild(h8("span","alg-val",String(v))); col.appendChild(bar);
      col.appendChild(h8("span","alg-idx",String(i))); wrap.appendChild(col); });
    return wrap; };
  chipsView8=function(items,hi,done,dim){ var wrap=h8("div","alg-chips");
    items.forEach(function(v,i){ wrap.appendChild(h8("span","alg-chip"+(hi&&hi.indexOf(i)>=0?" hi":"")+
      (done&&done.indexOf(i)>=0?" done":"")+(dim&&dim.indexOf(i)>=0?" dim":""),String(v))); });
    return wrap; };
  player8=function(events,ctx){ var stage=h8("div","stage"); var msg=h8("p","alg-msg"); var counter=h8("span","pill step-counter");
    var i=0,timer=null;
    function show(){ stage.innerHTML=""; events[i].render(stage); msg.innerHTML=events[i].msg;
      counter.textContent="Bước "+(i+1)+" / "+events.length;
      if(i===events.length-1&&ctx&&ctx.onDone)ctx.onDone(); }
    function stop(){ if(timer){ clearInterval(timer); timer=null; playBtn.textContent="▶ Chạy tự động"; } }
    var prev=mkBtn8("← Bước trước","",function(){ stop(); if(i>0){i--;show();} });
    var next=mkBtn8("Bước tiếp →","primary",function(){ stop(); if(i<events.length-1){i++;show();} });
    var playBtn=mkBtn8("▶ Chạy tự động","",function(){ if(timer){ stop(); return; }
      if(i>=events.length-1)i=0; playBtn.textContent="⏸ Dừng";
      timer=setInterval(function(){ if(i<events.length-1){i++;show();} else stop(); },900); });
    var reset=mkBtn8("↺ Từ đầu","",function(){ stop(); i=0; show(); });
    var wrap=h8("div"); wrap.appendChild(stage); wrap.appendChild(msg);
    var row=btnRow8([prev,next,playBtn,reset]); row.appendChild(counter);
    wrap.appendChild(row); show(); return wrap; };
}
function done(ctx){ if(ctx&&ctx.onDone)ctx.onDone(); }

/* 8.1 Gợi ý nội dung — chấm điểm theo hồ sơ sở thích, sắp xếp giảm dần.
   Mặc định khớp bài mẫu: robot 3, vẽ 2, khoa học 1, thiên nhiên 1, còn lại 0
   → Robot vẽ tranh 5, Khám phá robot 4, Robot đá bóng 3. */
M8.recommender=function(el,ctx){
  var topics=[
    {key:"robot",label:"robot",on:3,off:0,active:true},
    {key:"ve",label:"vẽ",on:2,off:0,active:true},
    {key:"khoa hoc",label:"khoa học",on:1,off:0,active:true},
    {key:"the thao",label:"thể thao",on:2,off:0,active:false}
  ];
  var fixed={"thien nhien":1,"nau an":0,"gia dinh":0};
  var fixedLabel={"thien nhien":"thiên nhiên: 1","nau an":"nấu ăn: 0","gia dinh":"gia đình: 0"};
  var items=[
    {ten:"Robot vẽ tranh",tags:["robot","ve"]},
    {ten:"Robot đá bóng",tags:["robot","the thao"]},
    {ten:"Bếp vui",tags:["nau an","gia dinh"]},
    {ten:"Vẽ thiên nhiên",tags:["ve","thien nhien"]},
    {ten:"Khám phá robot",tags:["robot","khoa hoc"]}
  ];
  var stage=h8("div","stage");
  var st=stats8([["5","Mục đã xét"],["10","Phép cộng trọng số"],["—","Gợi ý đầu tiên"]]);
  var note=notice8("","Bấm bật/tắt một sở thích để xem điểm và thứ tự gợi ý đổi theo. Mặc định khớp bài mẫu: <b>Robot vẽ tranh 5 · Khám phá robot 4 · Robot đá bóng 3</b>.");
  function weight(key){
    for(var i=0;i<topics.length;i++)if(topics[i].key===key)return topics[i].active?topics[i].on:topics[i].off;
    return fixed[key]||0;
  }
  function render(){
    var scored=items.map(function(it,idx){
      var d=weight(it.tags[0])+weight(it.tags[1]);
      return {ten:it.ten,diem:d,idx:idx};
    });
    var ranked=scored.slice().sort(function(a,b){ return b.diem-a.diem||a.idx-b.idx; });
    stage.innerHTML="";
    stage.appendChild(h8("p",null,"<b>Hồ sơ sở thích</b> (bấm để bật/tắt):"));
    var pool=h8("div","alg-chips");
    topics.forEach(function(t){
      var b=h8("button","alg-chip pick"+(t.active?" hi":" dim"),
        t.label+": "+(t.active?t.on:t.off)+(t.active?" ✓":""));
      b.addEventListener("click",function(){ t.active=!t.active; render(); });
      pool.appendChild(b);
    });
    Object.keys(fixed).forEach(function(k){ pool.appendChild(h8("span","alg-chip",fixedLabel[k])); });
    stage.appendChild(pool);
    stage.appendChild(h8("p",null,"<b>Điểm từng mục</b> (thứ tự gốc): "+scored.map(function(s){return s.ten+" "+s.diem;}).join(" · ")));
    stage.appendChild(barsView8(scored.map(function(s){return s.diem;}),
      [scored.indexOf(ranked[0])],[]));
    stage.appendChild(h8("p",null,"<b>Ba gợi ý đầu tiên:</b>"));
    stage.appendChild(chipsView8(ranked.slice(0,3).map(function(s,i){
      return (i+1)+". "+s.ten+": "+s.diem; }),[0],[0,1,2]));
    st.set(2,ranked[0].ten+" ("+ranked[0].diem+")");
    done(ctx);
  }
  el.appendChild(stage); el.appendChild(st.el); el.appendChild(note);
  render();
};

/* 8.2 Nén dữ liệu RLE — quét chuỗi, đếm lượt kí tự giống nhau liên tiếp.
   Mặc định khớp bài mẫu: AAAAABBBBCCCDDDAA (17) → 5A4B3C3D2A (10). */
M8.compressionRle=function(el,ctx){
  var strings=["AAAAABBBBCCCDDDAA","ABABABAB","AAAAAAABBBBBBBBBB"];
  var labels=["Nhiều lặp (bài mẫu)","Xen kẽ ABAB…","Lượt dài 7A 10B"];
  var holder=h8("div");
  function build(s){
    var runs=[],cmp=0;
    for(var i=0;i<s.length;i++){
      if(i>0)cmp++;
      if(runs.length&&runs[runs.length-1].ch===s[i])runs[runs.length-1].n++;
      else runs.push({ch:s[i],n:1,end:i});
      runs[runs.length-1].end=i;
    }
    var encoded=runs.map(function(r){return r.n+r.ch;}).join("");
    var ev=[];
    ev.push({msg:"Hình A — chuỗi gốc <b>"+s+"</b> dài "+s.length+" kí tự. Quét từ trái sang phải, đếm mỗi lượt kí tự giống nhau liên tiếp.",
      render:function(st){ st.appendChild(chipsView8(s.split(""),[0],[])); }});
    runs.forEach(function(r,ri){
      var soFar=runs.slice(0,ri+1).map(function(x){return x.n+x.ch;}).join("");
      var rest=s.slice(r.end+1);
      ev.push({msg:"Lượt "+(ri+1)+": "+r.n+" kí tự “"+r.ch+"” liên tiếp → ghi <b>"+r.n+r.ch+"</b>. Đã nén được: <b>"+soFar+"</b>"+
          (rest?" · còn lại: "+rest:" · hết chuỗi."),
        render:function(st){
          st.appendChild(chipsView8(s.split(""),[],range8(0,r.end+1),range8(r.end+1,s.length)));
          st.appendChild(chipsView8([soFar],[0],[0]));
        }});
    });
    var diff=s.length-encoded.length;
    ev.push({msg:"Hình Z — bản nén <b>"+encoded+"</b> dài "+encoded.length+" kí tự, "+
        (diff>0?"ngắn hơn gốc <b>"+diff+"</b> kí tự":diff<0?"dài hơn gốc <b>"+(-diff)+"</b> kí tự — dữ liệu xen kẽ làm RLE phình ra":"bằng đúng gốc")+
        ". Đã quét "+s.length+" kí tự, so sánh "+cmp+" cặp kề nhau, gặp "+runs.length+" lượt. Giải nén viết lại từng kí tự đủ số lần sẽ khôi phục đúng chuỗi gốc.",
      render:function(st){ st.appendChild(chipsView8([encoded,s.length+" → "+encoded.length+" kí tự"],[0],[0,1])); }});
    return ev;
  }
  function range8(a,b){ var r=[]; for(var i=a;i<b;i++)r.push(i); return r; }
  function show(i){ holder.innerHTML=""; holder.appendChild(player8(build(strings[i]),ctx)); }
  el.appendChild(seg8(labels,show));
  el.appendChild(holder);
  el.appendChild(notice8("","RLE là nén <b>không mất dữ liệu</b>: giải nén ra đúng từng kí tự. Nhưng chuỗi xen kẽ không có lượt lặp dài nên bản nén còn dài hơn gốc — thử thẻ “Xen kẽ ABAB…” để thấy."));
  show(0);
};

/* 8.3 Mã hóa và khóa — Caesar dịch vòng modulo 26.
   Mặc định khớp bài mẫu: khóa 3, HOC TOT → KRF WRW. */
M8.cipherKey=function(el,ctx){
  var mode=0; /* 0 mã hóa, 1 giải mã */
  var stage=h8("div","stage");
  var s=slider8("Khóa k",0,25,3,1,"");
  var st=stats8([["3","Khóa đang dùng"],["—","Kết quả"],["26","Khóa có thể thử hết"]]);
  function shiftText(text,k){
    return text.split("").map(function(ch){
      if(ch===" ")return " ";
      return String.fromCharCode((ch.charCodeAt(0)-65+k)%26+65);
    }).join("");
  }
  function render(){
    var k=+s.input.value;
    var src=mode===0?"HOC TOT":"KRF WRW";
    var out=shiftText(src,mode===0?k:26-k);
    stage.innerHTML="";
    stage.appendChild(h8("p",null,mode===0?
      "Mã hóa: mỗi chữ cái dịch <b>tiến "+k+" bước</b> vòng quanh bảng 26 chữ cái (cộng modulo 26), dấu cách giữ nguyên.":
      "Giải mã: mỗi chữ cái dịch <b>lùi "+k+" bước</b> (trừ modulo 26) để trở về thông điệp gốc."));
    var pairs=src.split("").map(function(ch,i){
      return ch===" "?"␣":ch+"→"+out[i];
    });
    stage.appendChild(chipsView8(pairs,rangeAll(pairs.length),[]));
    stage.appendChild(chipsView8([(mode===0?"Bản mã: ":"Thông điệp: ")+out],[0],[0]));
    st.set(0,String(k)); st.set(1,out);
    done(ctx);
  }
  function rangeAll(n){ var r=[]; for(var i=0;i<n;i++)r.push(i); return r; }
  s.input.addEventListener("input",render);
  el.appendChild(seg8(["Mã hóa HOC TOT","Giải mã KRF WRW"],function(i){ mode=i; render(); }));
  el.appendChild(stage); el.appendChild(s.wrap); el.appendChild(st.el);
  el.appendChild(notice8("warn","Caesar chỉ có <b>26 khóa</b>: thử hết 26 khóa là phá được, nên chỉ dùng để học nguyên lí, không giấu mật khẩu hay tin riêng tư. Mã hóa thật dùng khóa rất dài; điều giữ bí mật là <b>khóa</b>, và không bao giờ chia sẻ mật khẩu, mã xác thực với bất kì ai."));
  render();
};

/* 8.4 Lịch trình và bản đồ — Dijkstra thật trên bản đồ bài mẫu.
   Mặc định khớp bài mẫu: Nhà → Công viên → Thư viện → Trường, 11 phút.
   Thẻ tắc đường khớp biến thể: Công viên–Thư viện 3→9, lộ trình qua Chợ 12 phút. */
M8.routePlanner=function(el,ctx){
  var nodes=["Nhà","Công viên","Chợ","Thư viện","Trường"];
  var mapNodes=[
    {id:"Nhà",name:"Nhà",x:70,y:175},
    {id:"Công viên",name:"Công viên",x:245,y:65},
    {id:"Chợ",name:"Chợ",x:245,y:285},
    {id:"Thư viện",name:"Thư viện",x:430,y:65},
    {id:"Trường",name:"Trường",x:535,y:175}
  ];
  var holder=h8("div");
  function edges(tac){
    return [["Nhà","Công viên",4],["Nhà","Chợ",7],["Nhà","Thư viện",10],
      ["Công viên","Chợ",2],["Công viên","Thư viện",tac?9:3],
      ["Chợ","Trường",6],["Thư viện","Trường",4]];
  }
  function graph(tac){
    var g={};nodes.forEach(function(n){g[n]=[];});
    edges(tac).forEach(function(e){g[e[0]].push([e[1],e[2]]);g[e[1]].push([e[0],e[2]]);});
    return g;
  }
  function build(tac){
    var g=graph(tac),dist={},prev={},settled=[],examined=0,ev=[];
    nodes.forEach(function(n){dist[n]=Infinity;});dist["Nhà"]=0;
    function snapshot(current,activeEdges,selectedEdges,path){
      var d={};nodes.forEach(function(n){d[n]=dist[n];});
      var doneList=settled.slice(),act=(activeEdges||[]).slice(),sel=(selectedEdges||[]).slice(),pth=path?path.slice():null;
      return function(st){
        var sub={};nodes.forEach(function(n){sub[n]=d[n]===Infinity?"∞":d[n]+" phút";});
        var frontier=nodes.filter(function(n){return doneList.indexOf(n)<0&&d[n]<Infinity;});
        st.appendChild(visualGraph(mapNodes,edges(tac),{
          viewBox:"0 0 620 350",label:"Bản đồ Dijkstra từ Nhà tới Trường",
          hi:frontier,done:doneList,current:current,sub:sub,
          activeEdges:act,selectedEdges:sel,path:pth,
          congestedEdges:tac?[["Công viên","Thư viện"]]:[],
          legend:"Số trong nút: phút nhanh nhất đã biết · Vòng đứt xanh dương: địa điểm vừa chốt · Xanh lá: đã chốt · Vàng: đang chờ · Cạnh xanh dương: đang xét · Cạnh xanh lá: vừa cập nhật · Cam: lộ trình cuối"+(tac?" · Đỏ đứt: đoạn tắc Công viên–Thư viện tăng 3 → 9 phút":"")
        }));
        st.appendChild(visualTable(["Địa điểm","Khoảng cách đã biết","Trạng thái"],nodes.map(function(n){
          return [n,d[n]===Infinity?"chưa biết":d[n]+" phút",doneList.indexOf(n)>=0?"đã chốt ✓":n===current?"vừa chốt":"đang chờ"];
        }),current?[nodes.indexOf(current)]:[]));
      };
    }
    ev.push({msg:"Hình A — bản đồ 5 địa điểm, 7 đoạn đường có trọng số phút"+(tac?", đoạn <b>Công viên–Thư viện đang tắc, tăng từ 3 lên 9 phút</b>":"")+". Bắt đầu ở Nhà (0 phút), các nơi khác chưa biết khoảng cách. Dijkstra luôn chốt địa điểm chưa chốt có khoảng cách nhỏ nhất.",
      render:snapshot("Nhà",edges(tac).filter(function(e){return e[0]==="Nhà";}),[],null)});
    while(settled.length<nodes.length){
      var u=null;
      nodes.forEach(function(n){if(settled.indexOf(n)<0&&(u===null||dist[n]<dist[u]))u=n;});
      settled.push(u);
      var updates=[],active=[],selected=[];
      g[u].forEach(function(edge){
        examined++;active.push([u,edge[0]]);
        var v=edge[0],t=edge[1];
        if(settled.indexOf(v)<0&&dist[u]+t<dist[v]){
          updates.push(v+" "+(dist[v]===Infinity?"chưa biết":dist[v])+" → "+(dist[u]+t));
          dist[v]=dist[u]+t;prev[v]=u;selected.push([u,v]);
        }
      });
      ev.push({msg:"Chốt <b>"+u+"</b> với "+dist[u]+" phút (nhỏ nhất trong số chưa chốt, không còn đường nào ngắn hơn). Đang xét các cạnh từ "+u+"." +(updates.length?" Cập nhật: "+updates.join("; ")+".":" Không cập nhật thêm nơi nào."),
        render:snapshot(u,active,selected,null)});
    }
    var route=["Trường"];
    while(route[route.length-1]!=="Nhà")route.push(prev[route[route.length-1]]);
    route.reverse();
    ev.push({msg:"Hình Z — lộ trình nhanh nhất: <b>"+route.join(" → ")+"</b>, tổng <b>"+dist["Trường"]+" phút</b>. Đã chốt "+settled.length+" địa điểm theo thứ tự "+settled.join(", ")+", xét "+examined+" đoạn đường. Đường cam trên bản đồ là lộ trình truy vết từ Trường về Nhà.",
      render:snapshot("Trường",[],[],route)});
    return ev;
  }
  function show(i){holder.innerHTML="";holder.appendChild(player8(build(i===1),ctx));}
  el.appendChild(seg8(["Đường thông thoáng (bài mẫu)","Tắc Công viên–Thư viện"],show));
  el.appendChild(holder);
  el.appendChild(notice8("","Chọn đoạn ngắn nhất ở mỗi ngã rẽ (tham lam) chưa chắc cho tổng nhanh nhất. Dijkstra xét toàn cục: chốt dần khoảng cách chắc chắn nhất, dữ liệu giao thông đổi thì chạy lại từ đầu."));
  show(0);
};

/* 8.5 Xếp hạng tìm kiếm — chấm điểm có trọng số rồi sắp xếp giảm dần.
   Mặc định khớp bài mẫu: trọng số (3,2,1) → A 14, C 13, D 10, B 8. */
M8.searchRanking=function(el,ctx){
  var docs=[
    {ten:"A · Robot học tập cho lớp 5",khop:3,uy:2,moi:1},
    {ten:"B · Robot đồ chơi mới",khop:1,uy:1,moi:3},
    {ten:"C · Học tập hiệu quả",khop:2,uy:3,moi:1},
    {ten:"D · Tin robot hôm nay",khop:1,uy:2,moi:3}
  ];
  var weights=[
    {label:"Cân bằng (3, 2, 1) — bài mẫu",w:[3,2,1]},
    {label:"Ưu tiên mới nhất (1, 1, 4)",w:[1,1,4]},
    {label:"Ưu tiên uy tín (2, 4, 0)",w:[2,4,0]}
  ];
  var stage=h8("div","stage");
  var st=stats8([["—","Trang đứng đầu"],["—","Điểm cao nhất"],["4","Trang đã chấm điểm"]]);
  function render(wi){
    var w=weights[wi].w;
    var scored=docs.map(function(d,idx){
      return {ten:d.ten,idx:idx,diem:w[0]*d.khop+w[1]*d.uy+w[2]*d.moi,
        detail:w[0]+"×"+d.khop+" + "+w[1]+"×"+d.uy+" + "+w[2]+"×"+d.moi};
    });
    var ranked=scored.slice().sort(function(a,b){ return b.diem-a.diem||a.idx-b.idx; });
    stage.innerHTML="";
    stage.appendChild(h8("p",null,"Tìm “robot học tập” · điểm = <b>"+w[0]+"×khớp + "+w[1]+"×uy tín + "+w[2]+"×mới</b>. Điểm từng trang (thứ tự gốc): "+
      scored.map(function(s){return s.ten.split(" ·")[0]+" "+s.diem;}).join(" · ")));
    stage.appendChild(barsView8(scored.map(function(s){return s.diem;}),
      [scored.indexOf(ranked[0])],[]));
    stage.appendChild(h8("p",null,"<b>Thứ tự hiển thị:</b>"));
    stage.appendChild(chipsView8(ranked.map(function(s,i){
      return (i+1)+". "+s.ten+": "+s.diem+" ("+s.detail+")";
    }),[0],[0]));
    st.set(0,ranked[0].ten.split(" ·")[0]); st.set(1,String(ranked[0].diem));
    done(ctx);
  }
  el.appendChild(seg8(weights.map(function(x){return x.label;}),render));
  el.appendChild(stage); el.appendChild(st.el);
  el.appendChild(notice8("warn","Cùng 4 trang, đổi trọng số là đổi trang đứng đầu: xếp hạng là <b>lựa chọn thiết kế</b>, không phải phán quyết đúng nhất. Kết quả quảng cáo phải có nhãn riêng; trước khi tin, hãy kiểm tra nguồn, đối chiếu vài trang và hỏi thầy cô khi chưa chắc."));
  render(0);
};

/* 8.6 Thuật toán có thể sai lệch — độ chính xác theo từng nhóm.
   Mặc định khớp bài mẫu: dữ liệu lệch → chung 70%, in 100%, nghiêng 40%;
   dữ liệu cân bằng → chung 90%, in 100%, nghiêng 80%. */
M8.biasAlgorithm=function(el,ctx){
  var cases=[
    {label:"Dữ liệu luyện lệch (8 in, 2 nghiêng)",
     inDung:[1,1,1,1,1],nghiengDung:[1,1,0,0,0]},
    {label:"Dữ liệu luyện cân bằng (5 in, 5 nghiêng)",
     inDung:[1,1,1,1,1],nghiengDung:[1,1,1,1,0]}
  ];
  var stage=h8("div","stage");
  var st=stats8([["—","Độ chính xác chung"],["—","Chênh lệch hai nhóm"],["—","Nhóm bị thiệt hơn"]]);
  function pct(arr){
    var sum=arr.reduce(function(a,b){return a+b;},0);
    return {dung:sum,tong:arr.length,phanTram:Math.round(sum*100/arr.length)};
  }
  function render(ci){
    var c=cases[ci];
    var a=pct(c.inDung),b=pct(c.nghiengDung);
    var chung=Math.round((a.dung+b.dung)*100/(a.tong+b.tong));
    var chenh=Math.abs(a.phanTram-b.phanTram);
    stage.innerHTML="";
    stage.appendChild(h8("p",null,"Kiểm tra trên 10 bài <b>viết đúng nội dung</b> (5 chữ in, 5 chữ nghiêng) — nhận sai là lỗi của phần mềm, không phải lỗi người viết."));
    stage.appendChild(chipsView8([
      "Chữ in: đúng "+a.dung+"/"+a.tong+" = "+a.phanTram+"%",
      "Chữ nghiêng: đúng "+b.dung+"/"+b.tong+" = "+b.phanTram+"%",
      "Chung: "+chung+"%"
    ],[1],[0]));
    stage.appendChild(barsView8([a.phanTram,b.phanTram,chung],[1],[0]));
    stage.appendChild(h8("p",null,"Cột theo thứ tự: chữ in "+a.phanTram+"% · chữ nghiêng "+b.phanTram+"% · chung "+chung+
      "%. Con số chung "+chung+"% "+(chenh>=40?"<b>che mất</b> khoảng cách "+chenh+" điểm phần trăm giữa hai nhóm.":
      "vẫn còn khoảng cách "+chenh+" điểm phần trăm cần theo dõi.")));
    st.set(0,chung+"%"); st.set(1,chenh+" điểm %");
    st.set(2,a.phanTram===b.phanTram?"Không nhóm nào":(a.phanTram<b.phanTram?"Chữ in":"Chữ nghiêng"));
    done(ctx);
  }
  el.appendChild(seg8(cases.map(function(c){return c.label;}),render));
  el.appendChild(stage); el.appendChild(st.el);
  el.appendChild(notice8("warn","<b>Giới hạn đạo đức:</b> thuật toán học từ dữ liệu con người đưa vào nên dữ liệu lệch sẽ cho quyết định lệch, dù máy không có ý định thiên vị. Không dùng thuật toán một mình để quyết định việc quan trọng như điểm số, tuyển chọn hay kỉ luật; phải đo kết quả theo từng nhóm, bổ sung dữ liệu còn thiếu, công khai tiêu chí, bảo vệ riêng tư (chỉ thu thập dữ liệu thật cần), cho phép phản hồi, khiếu nại và luôn có <b>con người xem lại</b>. Thấy máy chấm không công bằng, em báo thầy cô thay vì tự kết luận về bạn mình."));
  render(0);
};
})();

/* 8 mô hình nhân rộng 26/12/2026 — chạy thuật toán thật, đếm bước thật. */
M.frequencyCount=function(el,ctx){
  var a=["táo","cam","táo","xoài","cam","táo","chuối","cam","táo","xoài","cam","táo"],count={},ev=[];
  function snap(msg,hi){var c=Object.assign({},count);ev.push({msg:msg,render:function(st){
    st.appendChild(visualArray(a,[hi],[],hi>=0?{"đang đọc":hi}:{},a.map(function(_,i){return "phiếu "+(i+1);})));
    var keys=["táo","cam","xoài","chuối"];
    st.appendChild(visualTable(["Loại trái cây","Số phiếu đã đếm"],keys.map(function(k){return [k,c[k]||0];}),hi>=0?[keys.indexOf(a[hi])]:[]));
    st.appendChild(barsView(keys.map(function(k){return c[k]||0;}),hi>=0?[keys.indexOf(a[hi])]:[],[]));
  }});}
  snap("Hình A — chồng 12 phiếu bầu trái cây. Bảng đếm bắt đầu trống, chỉ quét một lượt từ trái sang phải.",-1);
  a.forEach(function(v,i){count[v]=(count[v]||0)+1;snap("Đọc phiếu <b>"+v+"</b> ở vị trí "+(i+1)+": tăng ô đếm của "+v+" lên <b>"+count[v]+"</b>.",i);});
  snap("Hình Z — đếm xong trong một lượt: táo 5, cam 4, xoài 2, chuối 1.",-1);
  el.appendChild(player(ev,ctx));
};
M.countingSort=function(el,ctx){
  var a=[7,9,7,10,8,7,9,6,8,7,10,9],count=Array(11).fill(0),ev=[];
  function snap(msg,hi,out){var c=count.slice(),o=(out||[]).slice();ev.push({msg:msg,render:function(st){
    st.appendChild(visualArray(a,[hi],[],hi>=0?{"đang đọc":hi}:{}));
    st.appendChild(visualTable(["Điểm"].concat(c.map(function(_,i){return i;})),[["Số bạn"].concat(c)],[]));
    st.appendChild(barsView(c,hi>=0?[a[hi]]:[],[]));
    if(o.length)st.appendChild(visualArray(o,[],o.map(function(_,i){return i;}),{},o.map(function(_,i){return "vị trí "+i;})));
  }});}
  snap("Hình A — điểm của 12 bạn, chỉ từ 0 đến 10. Ta đếm mỗi điểm có bao nhiêu bạn, không so sánh từng cặp.",-1,[]);
  a.forEach(function(v,i){count[v]++;snap("Đọc điểm <b>"+v+"</b>: ô đếm điểm "+v+" tăng lên <b>"+count[v]+"</b>.",i,[]);});
  var out=[];for(var v=0;v<=10;v++)for(var k=0;k<count[v];k++)out.push(v);
  snap("Hình Z — đọc ô đếm từ 0 đến 10, mỗi điểm viết lại đúng số lần đã đếm: dãy đã tăng dần.",-1,out);
  el.appendChild(player(ev,ctx));
};
M.twoPointers=function(el,ctx){
  var a=[3,5,8,12,15,19,24,30],target=31,l=0,r=a.length-1,ev=[],found=false;
  function snap(msg){var ll=l,rr=r,ok=found;ev.push({msg:msg,render:function(st){
    st.appendChild(visualArray(a,[ll,rr],ok?[ll,rr]:[],{"trái":ll,"phải":rr}));
    st.appendChild(visualTable(["Con trỏ trái","Con trỏ phải","Tổng","Đích"],[[a[ll],a[rr],a[ll]+a[rr],target]],[0]));
  }});}
  snap("Hình A — dãy đã tăng dần, đích tổng là <b>31</b>. Con trỏ trái ở 3, con trỏ phải ở 30.");
  while(l<r&&!found){var sum=a[l]+a[r];
    if(sum===target){found=true;snap("<b>"+a[l]+" + "+a[r]+" = 31</b> — tìm thấy cặp cần tìm.");}
    else if(sum<target){snap(a[l]+" + "+a[r]+" = "+sum+" &lt; 31: tổng còn nhỏ, dịch con trỏ trái sang phải để tăng tổng.");l++;}
    else{snap(a[l]+" + "+a[r]+" = "+sum+" &gt; 31: tổng quá lớn, dịch con trỏ phải sang trái để giảm tổng.");r--;}
  }
  el.appendChild(player(ev,ctx));
};
M.subsetRecursion=function(el,ctx){
  var items=["bút","thước","tẩy","nhãn vở"],ev=[],all=[];
  function label(s){return s.length?"{"+s.join(", ")+"}":"{ }";}
  var treeNodes=[{id:"r",label:"Xét bút",x:310,y:35,w:130},
    {id:"a0",label:"không bút",x:155,y:115,w:140},{id:"a1",label:"chọn bút",x:465,y:115,w:140},
    {id:"b00",label:"không thước",x:75,y:200,w:150},{id:"b01",label:"chọn thước",x:235,y:200,w:150},
    {id:"b10",label:"không thước",x:385,y:200,w:150},{id:"b11",label:"chọn thước",x:545,y:200,w:150}];
  var treeEdges=[["r","a0","không"],["r","a1","chọn"],["a0","b00"],["a0","b01"],["a1","b10"],["a1","b11"]];
  function snap(msg,cur,depth){var snapshot=all.slice(),c=cur.slice();ev.push({msg:msg,render:function(st){
    var hi=["r"];if(depth>=1)hi.push(c.indexOf("bút")>=0?"a1":"a0");
    if(depth>=2)hi.push((c.indexOf("bút")>=0?"b1":"b0")+(c.indexOf("thước")>=0?"1":"0"));
    st.appendChild(visualTree(treeNodes,treeEdges,{viewBox:"0 0 620 245",label:"Cây chọn hoặc không chọn",hi:hi,
      activeEdges:hi.length>1?[[hi[0],hi[1]]].concat(hi.length>2?[[hi[1],hi[2]]]:[]):[]}));
    st.appendChild(visualArray(items,depth<items.length?[depth]:[],items.map(function(x,i){return c.indexOf(x)>=0?i:-1;}).filter(function(x){return x>=0;}),depth<items.length?{"đang xét":depth}:{},items.map(function(x){return c.indexOf(x)>=0?"đã chọn":"chưa chọn";})));
    st.appendChild(visualTable(["Tập con đã liệt kê ("+snapshot.length+" / 16)"],snapshot.length?snapshot.map(function(x){return [label(x)];}):[["chưa liệt kê"]],snapshot.length?[snapshot.length-1]:[]));
  }});}
  snap("Hình A — có 4 món bút, thước, tẩy, nhãn vở. Cây quyết định vẽ hai món đầu; mỗi món chỉ có hai lựa chọn: chọn hoặc không chọn.",[],0);
  function go(i,cur){
    if(i===items.length){all.push(cur.slice());snap("Đã quyết định đủ 4 món → ghi tập con <b>"+label(cur)+"</b>.",cur,i);return;}
    snap("Xét món <b>"+items[i]+"</b>: nhánh thứ nhất là <b>không chọn</b> "+items[i]+".",cur,i);go(i+1,cur);
    cur.push(items[i]);snap("Quay lại món <b>"+items[i]+"</b>: nhánh thứ hai là <b>chọn</b> "+items[i]+".",cur,i);go(i+1,cur);cur.pop();
  }
  go(0,[]);
  snap("Hình Z — đủ <b>16 tập con</b>: mỗi món nhân đôi số khả năng, 2 × 2 × 2 × 2 = 16.",[],4);
  el.appendChild(player(ev,ctx));
};
M.kruskalMst=function(el,ctx){
  var edges=[["A","B",3],["A","C",7],["A","F",12],["B","C",2],["B","D",6],["C","D",4],["C","E",9],["D","E",5],["D","F",10],["E","F",8]];
  var sorted=edges.slice().sort(function(x,y){return x[2]-y[2];});
  var nodes=[{id:"A",name:"Phòng Tin",x:70,y:175},{id:"B",name:"Thư viện",x:215,y:65},{id:"C",name:"Sân trường",x:215,y:285},{id:"D",name:"Căng tin",x:385,y:65},{id:"E",name:"Nhà thi đấu",x:385,y:285},{id:"F",name:"Cổng trường",x:535,y:175}];
  var parent={A:"A",B:"B",C:"C",D:"D",E:"E",F:"F"},chosen=[],rejected=[],total=0,ev=[];
  function find(x){return parent[x]===x?x:(parent[x]=find(parent[x]));}
  function snap(msg,current,accepted){var ch=chosen.slice(),rej=rejected.slice(),t=total,cur=current?current.slice():null;
    ev.push({msg:msg,render:function(st){
      st.appendChild(visualGraph(nodes,edges,{viewBox:"0 0 620 350",label:"Đồ thị Kruskal nối sáu điểm",
        hi:cur?[cur[0],cur[1]]:[],done:ch.reduce(function(a,e){if(a.indexOf(e[0])<0)a.push(e[0]);if(a.indexOf(e[1])<0)a.push(e[1]);return a;},[]),
        activeEdges:cur?[cur]:[],selectedEdges:ch,rejectedEdges:rej,
        legend:"Cạnh xanh dương: đang xét · Xanh lá: đã nhận vào cây khung · Đỏ đứt: bỏ qua vì tạo vòng · Số trên cạnh: mét dây"}));
      st.appendChild(visualTable(["Cạnh xét theo độ dài tăng dần","Trạng thái"],sorted.map(function(e){
        var state=ch.some(function(x){return x[0]===e[0]&&x[1]===e[1];})?"đã nhận ✓":rej.some(function(x){return x[0]===e[0]&&x[1]===e[1];})?"bỏ qua — tạo vòng":cur&&cur[0]===e[0]&&cur[1]===e[1]?"đang xét":"chưa xét";
        return [e[0]+"–"+e[1]+": "+e[2]+" m",state];
      }),cur?[sorted.indexOf(cur)]:[]));
      st.appendChild(chipsView(["Đã chọn "+ch.length+" / 5 cạnh","Tổng độ dài "+t+" m"],[],[]));
    }});}
  snap("Hình A — 6 điểm A–F cần nối thành một mạng. Kruskal xét cạnh rẻ nhất trước, chỉ nhận cạnh nối hai nhóm khác nhau.",null);
  sorted.forEach(function(e){
    if(chosen.length>=5)return;
    var ra=find(e[0]),rb=find(e[1]);
    if(ra!==rb){parent[rb]=ra;chosen.push(e);total+=e[2];snap("Nhận cạnh <b>"+e[0]+"–"+e[1]+"</b> dài "+e[2]+" m: hai đầu đang ở hai nhóm khác nhau.",e,true);}
    else{rejected.push(e);snap("Bỏ cạnh <b>"+e[0]+"–"+e[1]+"</b> dài "+e[2]+" m: hai đầu đã nối với nhau, nhận thêm sẽ tạo vòng.",e,false);}
  });
  snap("Hình Z — chọn đủ 5 cạnh cho 6 điểm, tổng độ dài nhỏ nhất là <b>"+total+" m</b>.",null);
  el.appendChild(player(ev,ctx));
};
M.binaryAnswer=function(el,ctx){
  var w=[4,5,6,7,3,8,5],limit=3,lo=8,hi=38,ev=[],answer=38;
  function pack(cap){var bins=[[]],load=0;w.forEach(function(x){if(load+x>cap){bins.push([x]);load=x;}else{bins[bins.length-1].push(x);load+=x;}});return bins;}
  function snap(msg,mid,loNow,hiNow){var bins=pack(mid);ev.push({msg:msg,render:function(st){
    var iw=h("div","visual-interval");
    iw.appendChild(h("div","visual-interval-labels","<span>8</span><span>miền đáp án còn lại "+loNow+" … "+hiNow+"</span><span>38</span>"));
    var track=h("div","alg-interval visual-interval-track"),fill=h("i");
    fill.style.left=((loNow-8)/31*100)+"%";fill.style.width=((hiNow-loNow+1)/31*100)+"%";track.appendChild(fill);
    var mark=h("b","visual-mid","thử "+mid+" kg");mark.style.left=((mid-8+.5)/31*100)+"%";track.appendChild(mark);iw.appendChild(track);st.appendChild(iw);
    var binw=h("div","visual-bins");
    bins.forEach(function(bin,i){var box=h("div","visual-bin"+(bins.length<=limit?" hi":""));
      box.appendChild(h("b",null,"Thùng "+(i+1)+" / sức chứa "+mid+" kg"));
      box.appendChild(visualArray(bin,[],[],{},bin.map(function(){return "kg";})));
      box.appendChild(h("span","visual-bin-total","Tổng "+bin.reduce(function(a,b){return a+b;},0)+" kg"));binw.appendChild(box);});
    st.appendChild(binw);
    st.appendChild(chipsView(["Cần "+bins.length+" thùng","Đích: tối đa 3 thùng"],[0],bins.length<=limit?[1]:[]));
  }});}
  snap("Hình A — xếp 7 kiện theo đúng thứ tự vào tối đa 3 thùng. Sức chứa ít nhất phải bằng kiện nặng nhất là 8, nhiều nhất là tổng 38.",23,lo,hi);
  while(lo<=hi){var mid=Math.floor((lo+hi)/2),bins=pack(mid),d=bins.length;
    if(d<=limit){answer=mid;snap("Thử sức chứa <b>"+mid+" kg</b>: xếp xong trong "+d+" thùng nên làm được. Ghi nhận đáp án tạm "+mid+" rồi thử nhỏ hơn.",mid,lo,mid-1);hi=mid-1;}
    else{snap("Thử sức chứa <b>"+mid+" kg</b>: cần "+d+" thùng, quá 3 thùng. Phải tăng sức chứa.",mid,mid+1,hi);lo=mid+1;}
  }
  snap("Hình Z — sức chứa nhỏ nhất xếp xong trong 3 thùng là <b>"+answer+" kg</b>.",answer,answer,answer);
  el.appendChild(player(ev,ctx));
};
M.setOps=function(el,ctx){
  var a=["An","Bình","Chi","Dũng","Hà","An"],b=["Chi","Dũng","Khánh","Linh","Hà"],ev=[];
  var setA=[...new Set(a)],setB=[...new Set(b)],union=[...new Set(a.concat(b))],inter=setA.filter(function(x){return setB.indexOf(x)>=0;});
  function venn(){var wrap=h("div","visual-wrap");wrap.innerHTML="<svg viewBox='0 0 620 330' class='frame-venn' role='img' aria-label='Sơ đồ Venn hai câu lạc bộ'>"+
    "<circle class='venn-circle left' cx='235' cy='165' r='128'/><circle class='venn-circle right' cx='385' cy='165' r='128'/>"+
    "<text class='venn-title' x='185' y='62' text-anchor='middle'>Tin học</text><text class='venn-title' x='435' y='62' text-anchor='middle'>Cờ vua</text>"+
    "<text class='venn-text' x='178' y='165' text-anchor='middle'>An, Bình</text>"+
    "<text class='venn-text both' x='310' y='165' text-anchor='middle'>Chi, Dũng, Hà</text>"+
    "<text class='venn-text' x='442' y='165' text-anchor='middle'>Khánh, Linh</text></svg>";return wrap;}
  function snap(msg,mode){ev.push({msg:msg,render:function(st){
    if(mode==="lists")st.appendChild(visualTable(["Câu lạc bộ","Danh sách đăng ký"],[["Tin học",a.join(", ")],["Cờ vua",b.join(", ")]],[0]));
    else st.appendChild(venn());
    if(mode==="dedup")st.appendChild(visualTable(["Câu lạc bộ","Sau khi loại trùng"],[["Tin học",setA.join(", ")],["Cờ vua",setB.join(", ")]],[0,1]));
    if(mode==="union")st.appendChild(visualArray(union,[],union.map(function(_,i){return i;}),{},union.map(function(){return "hợp";})));
    if(mode==="inter")st.appendChild(visualArray(inter,inter.map(function(_,i){return i;}),[],{},inter.map(function(){return "cả hai";})));
  }});}
  snap("Hình A — câu lạc bộ Tin học có tên An bị ghi hai lần; câu lạc bộ Cờ vua có một số bạn trùng với Tin học.","lists");
  snap("Đưa vào tập hợp: mỗi tên chỉ giữ một lần. Tin học còn "+setA.length+" bạn, Cờ vua có "+setB.length+" bạn. Sơ đồ Venn đặt bạn ở cả hai vào phần giao ở giữa.","dedup");
  snap("Hợp hai câu lạc bộ: gom mọi bạn, tên trùng vẫn chỉ tính một lần → "+union.length+" bạn.","union");
  snap("Hình Z — giao hai câu lạc bộ là các bạn tham gia cả hai: "+inter.join(", ")+".","inter");
  el.appendChild(player(ev,ctx));
};
M.checkDigit=function(el,ctx){
  var digits=[4,7,2,9],weights=[3,1,3,1],sum=0,ev=[];
  function snap(msg,hi,extra){var s=sum;ev.push({msg:msg,render:function(st){
    st.appendChild(visualTable(["Chữ số","Trọng số","Tích"],digits.map(function(d,i){return [d,weights[i],d*weights[i]];}),hi>=0?[hi]:[]));
    st.appendChild(chipsView(["Tổng tạm: "+s].concat(extra||[]),[0],extra&&extra.length?[1]:[]));
  }});}
  snap("Hình A — mã gốc 4729. Nhân các chữ số lần lượt với trọng số 3, 1, 3, 1 rồi cộng lại.",-1);
  digits.forEach(function(d,i){sum+=d*weights[i];snap(d+" × "+weights[i]+" = "+(d*weights[i])+", tổng tạm thành <b>"+sum+"</b>.",i);});
  var check=(10-(sum%10))%10;
  snap("Tổng là "+sum+", chữ số cuối là "+(sum%10)+". Chữ số kiểm tra = (10 − "+(sum%10)+") mod 10 = <b>"+check+"</b>.",-1,["Chữ số kiểm tra: "+check]);
  snap("Hình Z — mã đầy đủ là <b>4729"+check+"</b>. Gõ sai một chữ số, phép kiểm tra thường sẽ báo không khớp.",-1,["Mã đầy đủ: 4729"+check]);
  el.appendChild(player(ev,ctx));
};


/* ALGOVERSE mở rộng 100 nút — 44 mô hình mới, chạy thuật toán thật, đếm bước từ quá trình chạy */
function mountChoice(el,ctx,labels,build){
  var holder=h("div");
  if(labels&&labels.length>1){
    el.appendChild(seg(labels,function(i){ holder.innerHTML=""; holder.appendChild(player(build(i),ctx)); }));
  }
  el.appendChild(holder);
  holder.appendChild(player(build(0),ctx));
}
function snapArr(ev,msg,items,hi,done,pointers,labels,extra){
  var it=items.slice(),h2=(hi||[]).slice(),d2=(done||[]).slice(),p2=pointers||{},l2=labels;
  ev.push({msg:msg,render:function(st){
    st.appendChild(visualArray(it,h2,d2,p2,l2));
    if(extra)extra(st);
  }});
}
function snapBars(ev,msg,items,hi,done,extra){
  var it=items.slice(),h2=(hi||[]).slice(),d2=(done||[]).slice();
  ev.push({msg:msg,render:function(st){
    st.appendChild(barsView(it,h2,d2));
    if(extra)extra(st);
  }});
}
function snapTable(ev,msg,head,rows,hi,extra){
  var r2=rows.map(function(r){return r.slice();}),h2=(hi||[]).slice();
  ev.push({msg:msg,render:function(st){
    st.appendChild(visualTable(head,r2,h2));
    if(extra)extra(st);
  }});
}
function snapGraph(ev,msg,nodes,edges,opt,extra){
  var o=JSON.parse(JSON.stringify(opt||{}));
  ev.push({msg:msg,render:function(st){
    st.appendChild(visualGraph(nodes,edges,o));
    if(extra)extra(st);
  }});
}
function snapTree(ev,msg,nodes,edges,opt,extra){
  var o=JSON.parse(JSON.stringify(opt||{}));
  ev.push({msg:msg,render:function(st){
    st.appendChild(visualTree(nodes,edges,o));
    if(extra)extra(st);
  }});
}
function chipsExtra(list,hi,done){
  return function(st){ st.appendChild(chipsView(list,hi||[],done||[])); };
}

/* ===== Miền 1 ===== */
M.accumulator=function(el,ctx){
  var sets=[[8,6,9,7,10,8],[5,3,9,2,6]];
  mountChoice(el,ctx,["Điểm 6 bạn","Dãy 5 số"],function(si){
    var a=sets[si],tong=0,ev=[],cum=[];
    snapArr(ev,"Hình A — Biến <b>tong = 0</b>, chưa đọc số nào. Quét một lượt từ trái sang phải.",a,[0],[],{"đọc tiếp":0});
    a.forEach(function(v,i){
      tong+=v;cum.push(tong);
      var c=cum.slice(),t=tong;
      ev.push({msg:"Đọc <b>"+v+"</b>: tong = "+(t-v)+" + "+v+" = <b>"+t+"</b>.",
        render:function(st){
          st.appendChild(visualArray(a,[i],a.map(function(_,j){return j;}).filter(function(j){return j<i;}),{"đang đọc":i}));
          st.appendChild(barsView(c,[c.length-1],[]));
          st.appendChild(chipsView(["tong = "+t,"đã đọc "+(i+1)+"/"+a.length+" số"],[0],[]));
        }});
    });
    var tb=tong/a.length;
    snapBars(ev,"Hình Z — Tổng <b>"+tong+"</b>, trung bình "+tong+" / "+a.length+" = <b>"+String(tb).replace(".",",")+"</b>. Thêm số mới chỉ tốn một phép cộng.",
      cum,[],cum.map(function(_,i){return i;}),chipsExtra(["Tổng: "+tong,"Trung bình: "+String(tb).replace(".",",")],[0],[1]));
    return ev;
  });
};
M.championScan=function(el,ctx){
  var sets=[[72,85,79,91,88,91],[4,9,2,9,7,3]];
  mountChoice(el,ctx,["Nhảy xa 6 bạn","Dãy 6 số"],function(si){
    var a=sets[si],ev=[],xa=a[0],gan=a[0],px=0,pg=0,cmp=0;
    snapBars(ev,"Hình A — Bạn đầu tiên giữ cả hai ngôi: xa nhất <b>"+xa+"</b>, gần nhất <b>"+gan+"</b>.",a,[0],[0]);
    for(var i=1;i<a.length;i++){
      cmp+=2;var msg="Thách đấu <b>"+a[i]+"</b>: ";
      if(a[i]>xa){msg+="thắng ngôi xa nhất "+xa+" → lên ngôi. ";xa=a[i];px=i;}
      else msg+="không thắng xa nhất "+xa+(a[i]===xa?" (hòa, giữ vị trí đầu)":"")+". ";
      if(a[i]<gan){msg+="Thắng ngôi gần nhất "+gan+" → lên ngôi.";gan=a[i];pg=i;}
      else msg+="Không thắng gần nhất "+gan+".";
      snapBars(ev,msg+"<br><b>Đã so sánh: "+cmp+" lần</b>",a,[i],[px,pg]);
    }
    snapBars(ev,"Hình Z — Xa nhất <b>"+xa+"</b> ở vị trí "+px+", gần nhất <b>"+gan+"</b> ở vị trí "+pg+", sau "+cmp+" lần so sánh. Không cần sắp xếp cả dãy.",
      a,[],[px,pg],chipsExtra(["Xa nhất: "+xa,"Gần nhất: "+gan,"So sánh: "+cmp],[0],[1]));
    return ev;
  });
};
M.prefixSum=function(el,ctx){
  var a=[4,7,2,9,5,8],queries=[[2,4],[1,6],[3,3],[2,5]];
  mountChoice(el,ctx,["Hỏi ngày 2–4","Hỏi cả 6 ngày","Hỏi ngày 3","Hỏi ngày 2–5"],function(qi){
    var P=[0],ev=[];
    snapBars(ev,"Hình A — Sách bán từng ngày: ["+a.join(", ")+"]. Lập bảng tiền tố P với P[0] = 0.",a,[0]);
    a.forEach(function(v,i){
      P.push(P[P.length-1]+v);
      var p=P.slice();
      ev.push({msg:"P["+(i+1)+"] = P["+i+"] + "+v+" = <b>"+p[p.length-1]+"</b> (tổng "+(i+1)+" ngày đầu).",
        render:function(st){
          st.appendChild(barsView(a,[i],[]));
          st.appendChild(visualArray(p,[p.length-1],[],{},p.map(function(_,j){return "P"+j;})));
        }});
    });
    var l=queries[qi][0],r=queries[qi][1],ans=P[r]-P[l-1];
    var p2=P.slice(),ptr={};ptr["P["+r+"]"]=r;ptr["P["+(l-1)+"]"]=l-1;
    ev.push({msg:"Hình Z — Tổng ngày "+l+"–"+r+" = P["+r+"] − P["+(l-1)+"] = "+P[r]+" − "+P[l-1]+" = <b>"+ans+"</b>. Một phép trừ, không cộng lại cả đoạn.",
      render:function(st){
        st.appendChild(visualArray(p2,[r,l-1],[r],ptr,p2.map(function(_,j){return "P"+j;})));
        st.appendChild(barsView(a,a.map(function(_,j){return j;}).filter(function(j){return j>=l-1&&j<r;}),[]));
        st.appendChild(chipsView(["Đáp án: "+ans],[0],[0]));
      }});
    return ev;
  });
};
M.slidingWindow=function(el,ctx){
  var a=[5,9,4,12,7,11,6];
  mountChoice(el,ctx,["k = 3 ngày","k = 2 ngày","k = 4 ngày"],function(ki){
    var k=[3,2,4][ki],ev=[],tong=0,i;
    for(i=0;i<k;i++)tong+=a[i];
    var best=tong,bp=0,tongs=[tong];
    snapArr(ev,"Hình A — Cửa sổ đầu "+k+" ngày: tổng = <b>"+tong+"</b>. Cộng đầy đủ chỉ lần này.",
      a,a.map(function(_,j){return j;}).filter(function(j){return j<k;}),[],{"cửa sổ":0});
    for(i=k;i<a.length;i++){
      var cu=tong;tong=tong-a[i-k]+a[i];tongs.push(tong);
      if(tong>best){best=tong;bp=i-k+1;}
      var t=tongs.slice(),b=best;
      (function(i2,tong2,cu2){
        ev.push({msg:"Trượt: bỏ "+a[i2-k]+", thêm "+a[i2]+" → tổng = "+cu2+" − "+a[i2-k]+" + "+a[i2]+" = <b>"+tong2+"</b>. Lớn nhất tạm thời "+b+".",
          render:function(st){
            st.appendChild(visualArray(a,a.map(function(_,j){return j;}).filter(function(j){return j>i2-k&&j<=i2;}),[],{"cửa sổ":i2-k+1}));
            st.appendChild(barsView(t,[t.length-1],[]));
          }});
      })(i,tong,cu);
    }
    snapBars(ev,"Hình Z — Cửa sổ "+k+" ngày lớn nhất là <b>"+best+"</b> ở ngày "+(bp+1)+"–"+(bp+k)+". Mỗi bước trượt chỉ một trừ, một cộng.",
      tongs,[],[bp],chipsExtra(["Lớn nhất: "+best,"Ngày "+(bp+1)+"–"+(bp+k)],[0],[1]));
    return ev;
  });
};
M.stateMachine=function(el,ctx){
  var nodes=[{id:"Xanh",x:310,y:70},{id:"Vang",x:130,y:260},{id:"Do",x:490,y:260}];
  var edges=[["Xanh","Vang","30s"],["Vang","Do","3s"],["Do","Xanh","25s"]];
  var seq=["Xanh","Vang","Do","Xanh","Vang","Do","Xanh","Vang"];
  var giu={"Xanh":30,"Vang":3,"Do":25};
  mountChoice(el,ctx,["Chạy chu trình đèn","Thử chuyển đổi cấm"],function(mode){
    var ev=[];
    if(mode===1){
      snapGraph(ev,"Hình A — Đèn đang <b>Xanh</b>. Bảng chuyển đổi chỉ có cạnh Xanh → Vàng.",nodes,edges,{hi:["Xanh"],sub:{"Xanh":"30 giây"}});
      snapGraph(ev,"Yêu cầu chuyển Xanh → Đỏ: <b>bị từ chối</b> vì không có cạnh đó trong sơ đồ. Hệ thống không thể tới trạng thái nguy hiểm này.",
        nodes,edges,{hi:["Xanh"],rejectedEdges:[["Xanh","Do"]],legend:"Cạnh Xanh → Đỏ không tồn tại trong bảng chuyển đổi."});
      snapGraph(ev,"Hình Z — Chuyển đổi hợp lệ duy nhất: Xanh → <b>Vàng</b> 3 giây để xe chuẩn bị dừng.",
        nodes,edges,{hi:["Vang"],activeEdges:[["Xanh","Vang"]],sub:{"Vang":"3 giây"}});
      return ev;
    }
    seq.forEach(function(s,i){
      var idx=["Xanh","Vang","Do"].indexOf(s);
      var sub={};sub[s]=giu[s]+" giây";
      snapGraph(ev,(i===0?"Hình A — Bắt đầu ở <b>Xanh</b> 30 giây.":"Bước "+i+": đèn <b>"+s+"</b> giữ "+giu[s]+" giây rồi chuyển theo cạnh hợp lệ duy nhất."),
        nodes,edges,{hi:[s],sub:sub});
    });
    snapGraph(ev,"Hình Z — Một chu trình 30 + 3 + 25 = <b>58 giây</b>, chỉ đi theo ba cạnh hợp lệ.",
      nodes,edges,{done:["Xanh","Vang","Do"],legend:"3 trạng thái, 3 chuyển đổi hợp lệ, mọi chuyển đổi khác bị từ chối."});
    return ev;
  });
};
M.allAny=function(el,ctx){
  var a=[8,7,9,4,10,6];
  mountChoice(el,ctx,["Mọi điểm ≥ 5?","Có điểm ≥ 9?","Mọi điểm ≥ 4?"],function(qi){
    var ev=[],xet=0,ans=null;
    var dieuKien=[function(d){return d<5;},function(d){return d>=9;},function(d){return d<4;}][qi];
    var cauHoi=["Mọi bạn có đạt từ 5 trở lên không?","Có bạn nào đạt từ 9 trở lên không?","Mọi bạn có đạt từ 4 trở lên không?"][qi];
    snapArr(ev,"Hình A — "+cauHoi+" Xét từng điểm, dừng ngay khi đáp án đã rõ.",a,[0]);
    for(var i=0;i<a.length;i++){
      xet++;
      if(dieuKien(a[i])){
        ans=(qi===1);
        snapArr(ev,"Điểm <b>"+a[i]+"</b> ở vị trí "+(i+1)+" là "+(qi===1?"ví dụ quyết định: có bạn đạt từ 9 trở lên":"phản ví dụ: không phải mọi bạn đều đạt")+". <b>Dừng ngay</b> sau "+xet+" điểm, không xét phần còn lại.",
          a,[i],[],{"quyết định":i});
        break;
      }
      snapArr(ev,"Điểm "+a[i]+" chưa quyết định được đáp án, xét tiếp.",a,[i],a.map(function(_,j){return j;}).filter(function(j){return j<i;}));
    }
    if(ans===null)ans=(qi!==1);
    snapBars(ev,"Hình Z — Đáp án: <b>"+(ans?"Đúng":"Sai")+"</b>, chỉ xét "+xet+" trên "+a.length+" điểm nhờ dừng sớm.",
      [xet,a.length],[],[0],chipsExtra(["Đã xét: "+xet,"Đáp án: "+(ans?"Đúng":"Sai")],[0],[1]));
    return ev;
  });
};

/* ===== Miền 2 ===== */
function heapTreeNodes(a){
  var pos=[[310,50],[170,140],[450,140],[90,235],[250,235],[370,235],[530,235],[60,320],[150,320]];
  return a.map(function(v,i){return {id:"n"+i,short:String(v),label:String(v),x:pos[i][0],y:pos[i][1],w:64};});
}
function heapEdges(n){
  var e=[];for(var i=0;i<n;i++){if(2*i+1<n)e.push(["n"+i,"n"+(2*i+1)]);if(2*i+2<n)e.push(["n"+i,"n"+(2*i+2)]);}return e;
}
M.heapSort=function(el,ctx){
  var sets=[[4,10,3,5,1,8,7],[6,2,11,5,9,1,4]];
  mountChoice(el,ctx,["Dãy mẫu 7 số","Dãy khác"],function(si){
    var a=sets[si].slice(),ev=[],cmp=0,swp=0;
    function snap(msg,hi,done){
      var c=a.slice(),cc=cmp,ss=swp;
      ev.push({msg:msg+"<br><b>So sánh: "+cc+" · Đổi chỗ: "+ss+"</b>",render:function(st){
        st.appendChild(visualTree(heapTreeNodes(c),heapEdges(c.length),
          {hi:(hi||[]).map(function(i){return "n"+i;}),done:(done||[]).map(function(i){return "n"+i;}),viewBox:"0 0 620 290"}));
        st.appendChild(barsView(c,hi||[],done||[]));
      }});
    }
    function chim(n,i){
      while(true){
        var l=2*i+1,r=2*i+2,m=i;
        if(l<n){cmp++;if(a[l]>a[m])m=l;}
        if(r<n){cmp++;if(a[r]>a[m])m=r;}
        if(m===i)break;
        var t=a[i];a[i]=a[m];a[m]=t;swp++;i=m;
      }
    }
    snap("Hình A — Dãy ban đầu ["+a.join(", ")+"], chưa có cấu trúc đống.",[0],[]);
    for(var i=Math.floor(a.length/2)-1;i>=0;i--)chim(a.length,i);
    snap("Đã vun thành <b>đống lớn nhất</b>: đỉnh "+a[0]+" là phần tử lớn nhất, mọi cha lớn hơn con.",[0],[]);
    for(var end=a.length-1;end>0;end--){
      var lon=a[0];a[0]=a[end];a[end]=lon;swp++;
      chim(end,0);
      snap("Lấy đỉnh <b>"+lon+"</b> về cuối phần chưa chốt, cho phần tử mới ở đỉnh chìm xuống. Đống còn lại đỉnh "+a[0]+".",
        [0],a.map(function(_,j){return j;}).filter(function(j){return j>=end;}));
    }
    snap("Hình Z — Dãy tăng dần ["+a.join(", ")+"].",[],a.map(function(_,j){return j;}));
    return ev;
  });
};
M.radixSort=function(el,ctx){
  var sets=[[170,45,75,90,802,24,2,66],[329,457,657,839,436,720,355,125]];
  mountChoice(el,ctx,["Tám số hiệu sách","Tám số khác"],function(si){
    var a=sets[si].slice(),ev=[];
    snapArr(ev,"Hình A — Dãy ban đầu ["+a.join(", ")+"]. Đếm theo từng chữ số từ hàng đơn vị, mỗi lượt 10 thùng, không so sánh cặp nào.",a,[0]);
    [1,10,100].forEach(function(exp,li){
      var thung=[];for(var t=0;t<10;t++)thung.push([]);
      a.forEach(function(x){thung[Math.floor(x/exp)%10].push(x);});
      a=[];thung.forEach(function(b){b.forEach(function(x){a.push(x);});});
      var ten=["hàng đơn vị","hàng chục","hàng trăm"][li];
      var bins=thung.map(function(b,t){return {label:"Thùng "+t,items:b};}).filter(function(b){return b.items.length;});
      var aa=a.slice();
      ev.push({msg:"Sau lượt <b>"+ten+"</b>: ["+aa.join(", ")+"]. Thứ tự trong mỗi thùng giữ nguyên, tính ổn định này làm các lượt sau đúng.",
        render:function(st){
          var w=h("div","visual-bins");
          bins.forEach(function(b){
            var box=h("div","visual-bin");box.appendChild(h("b",null,b.label));
            box.appendChild(chipsView(b.items,[],[]));w.appendChild(box);
          });
          st.appendChild(w);
          st.appendChild(visualArray(aa,[],li===2?aa.map(function(_,j){return j;}):[]));
        }});
    });
    snapArr(ev,"Hình Z — Ba lượt đếm xong, dãy tăng dần. Tổng "+(3*sets[si].length)+" lần đặt vào thùng, 0 lần so sánh cặp.",
      a,[],a.map(function(_,j){return j;}));
    return ev;
  });
};
M.shellSort=function(el,ctx){
  var sets=[[12,7,9,3,11,5,8,4],[15,6,10,3,12,8,14,2]];
  mountChoice(el,ctx,["Dãy mẫu 8 số","Dãy khác"],function(si){
    var a=sets[si].slice(),ev=[],cmp=0,dich=0;
    snapBars(ev,"Hình A — Dãy ban đầu ["+a.join(", ")+"]. Số nhỏ nằm xa vị trí đúng, chèn thường phải dịch từng ô.",a,[3,7],[]);
    [4,2,1].forEach(function(gap){
      for(var i=gap;i<a.length;i++){
        var key=a[i],j=i;
        while(j>=gap){
          cmp++;
          if(a[j-gap]>key){a[j]=a[j-gap];dich++;j-=gap;}
          else break;
        }
        a[j]=key;
      }
      var c=a.slice(),cc=cmp,dd=dich;
      ev.push({msg:"Sau <b>gap = "+gap+"</b>: ["+c.join(", ")+"]. Các dãy con cách nhau "+gap+" ô đã có thứ tự."+
        "<br><b>So sánh tích lũy: "+cc+" · Dịch chuyển: "+dd+"</b>",
        render:function(st){st.appendChild(barsView(c,[],gap===1?c.map(function(_,j){return j;}):[]));}});
    });
    snapBars(ev,"Hình Z — Gap 1 là chèn thường trên dãy đã gần đúng thứ tự: dãy tăng dần.",
      a,[],a.map(function(_,j){return j;}),chipsExtra(["So sánh: "+cmp,"Dịch chuyển: "+dich],[0],[1]));
    return ev;
  });
};
M.stableMultiKey=function(el,ctx){
  var ds=[["An","4A",8],["Bình","4B",9],["Chi","4A",9],["Dũng","4B",7],["Em","4A",8],["Phúc","4B",9]];
  mountChoice(el,ctx,["Lớp trước, điểm sau","Điểm trước, lớp sau (sai)"],function(mode){
    var ev=[];
    function bang(msg,rows,hi){
      snapTable(ev,msg,["Tên","Lớp","Điểm"],rows.map(function(r){return [r[0],r[1],String(r[2])];}),hi||[]);
    }
    bang("Hình A — Danh sách gốc theo thứ tự đăng kí. An đăng kí trước Em, cùng lớp 4A cùng 8 điểm.",ds,[0,4]);
    var a=ds.slice();
    if(mode===0){
      a.sort(function(x,y){return y[2]-x[2];});
      bang("Lượt 1 — Xếp <b>ổn định theo điểm giảm dần</b> (khóa phụ): 9 điểm Bình, Chi, Phúc giữ thứ tự gốc; 8 điểm An trước Em.",a,[3,4]);
      a.sort(function(x,y){return x[1]<y[1]?-1:1;});
      bang("Hình Z — Lượt 2 xếp <b>ổn định theo lớp</b> (khóa chính): 4A gồm Chi, An, Em giữ thứ tự điểm; 4B gồm Bình, Phúc, Dũng. Đúng cả hai khóa.",a,[0,1,2]);
    }else{
      a.sort(function(x,y){return x[1]<y[1]?-1:1;});
      bang("Lượt 1 — Xếp theo lớp trước: 4A gồm An, Chi, Em; 4B gồm Bình, Dũng, Phúc.",a,[0,1,2]);
      a.sort(function(x,y){return y[2]-x[2];});
      bang("Hình Z — Lượt 2 xếp theo điểm phá vỡ gom lớp: Bình 4B nhảy lên đầu. <b>Sai yêu cầu</b>: khóa chính phải xếp sau cùng.",a,[0]);
    }
    return ev;
  });
};
M.sortingNetwork=function(el,ctx){
  var sets=[[5,2,8,1,7,3,6,4],[8,7,6,5,4,3,2,1]];
  var comps=[[0,1],[2,3],[0,2],[1,3],[1,2],[4,5],[6,7],[4,6],[5,7],[5,6],[0,4],[2,6],[2,4],[1,5],[3,7],[3,5],[1,2],[3,4],[5,6]];
  var layers=[[[0,1],[2,3],[4,5],[6,7]],[[0,2],[1,3],[4,6],[5,7]],[[1,2],[5,6],[0,4],[3,7]],[[2,6],[1,5],[3,4]],[[2,4],[3,5]],[[1,2],[5,6]]];
  mountChoice(el,ctx,["Dãy mẫu","Dãy ngược"],function(si){
    var a=sets[si].slice(),ev=[];
    snapArr(ev,"Hình A — Tám số vào tám dây. Mạng Batcher cố định 19 bộ so sánh, 6 tầng song song, không phụ thuộc dữ liệu.",a,[0,1]);
    layers.forEach(function(layer,li){
      var doi=[];
      layer.forEach(function(c){
        if(a[c[0]]>a[c[1]]){var t=a[c[0]];a[c[0]]=a[c[1]];a[c[1]]=t;doi.push(c[0]+"↔"+c[1]);}
      });
      var hi=[];layer.forEach(function(c){hi.push(c[0],c[1]);});
      snapArr(ev,"Tầng "+(li+1)+" — "+layer.length+" bộ so sánh chạy đồng thời: "+
        layer.map(function(c){return "("+c[0]+","+c[1]+")";}).join(" ")+
        (doi.length?". Đổi chỗ tại dây "+doi.join(", ")+".":". Không đổi chỗ nào."),
        a,hi,li===5?a.map(function(_,j){return j;}):[]);
    });
    snapArr(ev,"Hình Z — Ra khỏi mạng đã tăng dần ["+a.join(", ")+"]. Chạy tuần tự 19 phép so sánh, song song chỉ 6 nhịp.",
      a,[],a.map(function(_,j){return j;}));
    return ev;
  });
};
M.quickselect=function(el,ctx){
  var sets=[{a:[9,3,7,1,8,2,6,5],k:4},{a:[12,5,9,3,15,7,11,4],k:2}];
  mountChoice(el,ctx,["Nhỏ thứ năm","Nhỏ thứ ba"],function(si){
    var a=sets[si].a.slice(),k=sets[si].k,ev=[],cmp=0,lo=0,hi=a.length-1;
    snapArr(ev,"Hình A — Cần phần tử nhỏ thứ "+(k+1)+" (vị trí "+k+"). Phân hoạch quanh trục là phần tử cuối "+a[hi]+", không sắp xếp toàn bộ.",
      a,[hi],[],{"trục":hi});
    while(true){
      var truc=a[hi],i=lo;
      for(var j=lo;j<hi;j++){
        cmp++;
        if(a[j]<truc){var t=a[i];a[i]=a[j];a[j]=t;i++;}
      }
      var t2=a[i];a[i]=a[hi];a[hi]=t2;
      var dim=a.map(function(_,x){return x;}).filter(function(x){return x<lo||x>hi;});
      if(i===k){
        snapArr(ev,"Trục <b>"+truc+"</b> rơi đúng vị trí "+k+": đó là phần tử nhỏ thứ "+(k+1)+". Tổng "+cmp+" lần so sánh với trục.",
          a,[i],[i],{"đáp án":i});
        break;
      }
      snapArr(ev,"Phân hoạch đoạn vị trí "+lo+"–"+hi+" quanh trục "+truc+": trục về vị trí "+i+
        (i<k?". Đáp án vị trí "+k+" ở phía phải, bỏ hẳn phía trái.":". Đáp án vị trí "+k+" ở phía trái, bỏ hẳn phía phải.")+
        "<br><b>So sánh tích lũy: "+cmp+"</b>",
        a,[i],[],{"trục":i});
      if(i<k)lo=i+1;else hi=i-1;
    }
    snapArr(ev,"Hình Z — Phần tử nhỏ thứ "+(k+1)+" là <b>"+a[k]+"</b> sau "+cmp+" lần so sánh. Dãy chưa cần sắp xếp hoàn toàn.",
      a,[],[k],{"đáp án":k});
    return ev;
  });
};

/* ===== Miền 3 ===== */
M.jumpSearch=function(el,ctx){
  var a=[2,5,8,12,16,23,38,45,56,72,91,105,120,138,155,180];
  mountChoice(el,ctx,["Tìm 72","Tìm 38","Tìm 100 (không có)"],function(si){
    var dich=[72,38,100][si],khoi=4,ev=[],kiem=0,cuoi=khoi;
    snapArr(ev,"Hình A — Mười sáu số đã sắp xếp, khối 4 số. Tìm <b>"+dich+"</b>: chỉ kiểm tra cuối mỗi khối trước.",
      a,[3,7,11,15]);
    while(cuoi<=a.length){
      kiem++;
      if(a[cuoi-1]>=dich){
        snapArr(ev,"Cuối khối a["+(cuoi-1)+"] = "+a[cuoi-1]+" ≥ "+dich+": đích nếu có nằm trong khối này. Quét ngắn trong khối.",
          a,[cuoi-1],[],{"cuối khối":cuoi-1});
        break;
      }
      snapArr(ev,"Cuối khối a["+(cuoi-1)+"] = "+a[cuoi-1]+" < "+dich+": nhảy qua cả khối.",
        a,[cuoi-1],a.map(function(_,j){return j;}).filter(function(j){return j<cuoi;}));
      cuoi+=khoi;
    }
    var found=-1;
    for(var i=cuoi-khoi;i<Math.min(cuoi,a.length);i++){
      kiem++;
      if(a[i]===dich){found=i;
        snapArr(ev,"Quét thấy <b>"+dich+"</b> ở vị trí "+i+". Tổng "+kiem+" lần kiểm tra.",
          a,[i],[i],{"tìm thấy":i});
        break;
      }
      snapArr(ev,"Quét a["+i+"] = "+a[i]+" chưa phải đích.",a,[i]);
    }
    snapBars(ev,found>=0?
      "Hình Z — Tìm thấy "+dich+" ở vị trí "+found+" sau "+kiem+" lần kiểm tra. Tuần tự xấu nhất 16 lần, nhị phân khoảng 4 lần.":
      "Hình Z — Quét hết khối mà không thấy "+dich+": đích không có trong dãy, sau "+kiem+" lần kiểm tra.",
      [kiem,16],[],[0],chipsExtra(["Kiểm tra: "+kiem,found>=0?"Vị trí: "+found:"Không có"],[0],[1]));
    return ev;
  });
};
M.interpolationSearch=function(el,ctx){
  var sets=[{a:[5,10,15,20,25,30,35,40,45,50],dich:35,ten:"Dữ liệu đều, tìm 35"},
            {a:[2,4,6,8,10,12,14,100],dich:14,ten:"Dữ liệu lệch, tìm 14"}];
  mountChoice(el,ctx,sets.map(function(s){return s.ten;}),function(si){
    var a=sets[si].a,dich=sets[si].dich,ev=[],lo=0,hi=a.length-1,mo=0;
    snapBars(ev,"Hình A — Dãy ["+a.join(", ")+"], đích <b>"+dich+"</b>. Đoán vị trí theo tỉ lệ giá trị, như mở từ điển theo chữ cái.",
      a,[lo,hi],[]);
    while(lo<=hi&&a[lo]<=dich&&dich<=a[hi]){
      var pos=lo+Math.floor((dich-a[lo])*(hi-lo)/(a[hi]-a[lo]));
      mo++;
      if(a[pos]===dich){
        snapBars(ev,"Đoán vị trí "+pos+": a["+pos+"] = <b>"+dich+"</b>, trúng sau "+mo+" lần mở ngăn.",
          a,[pos],[pos]);
        break;
      }
      snapBars(ev,"Đoán vị trí "+pos+": a["+pos+"] = "+a[pos]+(a[pos]<dich?" nhỏ hơn đích, thu hẹp phía trái.":" lớn hơn đích, thu hẹp phía phải."),
        a,[pos],[]);
      if(a[pos]<dich)lo=pos+1;else hi=pos-1;
    }
    snapBars(ev,si===0?
      "Hình Z — Dữ liệu đều: nội suy trúng trong 1 lần mở, nhị phân cần 3 lần.":
      "Hình Z — Dữ liệu lệch bị số 100 kéo ước lượng: nội suy mở "+mo+" lần, chậm hơn nhị phân. Đoán thông minh chỉ thắng khi dữ liệu đều.",
      [mo,3],[],[0],chipsExtra(["Nội suy mở: "+mo,"Nhị phân khoảng: 3"],[0],[1]));
    return ev;
  });
};
M.boyerMoore=function(el,ctx){
  var sets=[[2,2,1,1,1,2,2],[1,2,3,1,2],[5,5,3,5,3,5,5]];
  mountChoice(el,ctx,["Phiếu cơm/phở","Không có đa số","Dãy có đa số 5"],function(si){
    var a=sets[si],ev=[],ung=null,dem=0;
    snapArr(ev,"Hình A — Dãy ["+a.join(", ")+"]. Chỉ giữ một ứng viên và một bộ đếm, phiếu khác nhau triệt tiêu từng cặp.",a,[0]);
    a.forEach(function(x,i){
      var msg;
      if(dem===0){ung=x;dem=1;msg="Phiếu <b>"+x+"</b> thành ứng viên mới, bộ đếm 1.";}
      else if(x===ung){dem++;msg="Phiếu <b>"+x+"</b> giống ứng viên, bộ đếm tăng thành "+dem+".";}
      else{dem--;msg="Phiếu <b>"+x+"</b> khác ứng viên "+ung+", triệt tiêu một cặp, bộ đếm còn "+dem+".";}
      var u=ung,d=dem;
      ev.push({msg:msg,render:function(st){
        st.appendChild(visualArray(a,[i],[],{"đang xét":i}));
        st.appendChild(chipsView(["Ứng viên: "+u,"Bộ đếm: "+d],[0],[]));
      }});
    });
    var so=a.filter(function(x){return x===ung;}).length;
    var daSo=so*2>a.length;
    snapArr(ev,"Hình Z — Ứng viên sống sót <b>"+ung+"</b>, kiểm chứng xuất hiện "+so+" trên "+a.length+
      (daSo?": hơn một nửa, đúng là phần tử đa số.":": không hơn một nửa, <b>không có phần tử đa số</b>. Kiểm chứng là bắt buộc."),
      a,[],a.map(function(x,j){return x===ung?j:-1;}).filter(function(j){return j>=0;}),
      {},null,chipsExtra(["Ứng viên: "+ung,"Xuất hiện: "+so+"/"+a.length,daSo?"Đa số: đúng":"Đa số: sai"],[0],[2]));
    return ev;
  });
};
function textAlignView(text,pat,offset,textHi,patHi,note){
  var wrap=h("div","visual-textalign");
  function row(label,s,off,hi,cls){
    var r=h("div","visual-text-row");
    r.appendChild(h("span","visual-text-label",label));
    for(var k=0;k<off;k++)r.appendChild(h("span","visual-char ghost","·"));
    s.split("").forEach(function(ch,i){
      r.appendChild(h("span","visual-char "+cls+((hi&&hi.indexOf(i)>=0)?" hi":""),ch));
    });
    return r;
  }
  wrap.appendChild(row("Văn bản",text,0,textHi,""));
  wrap.appendChild(row("Mẫu",pat,offset,patHi,"pat"));
  if(note)wrap.appendChild(h("p","visual-note",note));
  return wrap;
}
M.kmpSearch=function(el,ctx){
  var text="ABABDABACDABABCABAB",pat="ABABCABAB";
  var lps=[0,0,1,2,0,1,2,3,4];
  mountChoice(el,ctx,["KMP không quay lui","Cách ngây thơ"],function(mode){
    var ev=[];
    if(mode===1){
      var cmp=0,found=-1;
      ev.push({msg:"Hình A — Cách ngây thơ: mỗi vị trí bắt đầu so lại mẫu từ đầu.",render:function(st){
        st.appendChild(textAlignView(text,pat,0,[0,1,2,3],[0,1,2,3],"Khớp ABAB rồi lệch D/C."));
      }});
      for(var s=0;s<=text.length-pat.length;s++){
        var j=0;
        while(j<pat.length){cmp++;if(text[s+j]!==pat[j])break;j++;}
        if(j===pat.length){found=s;break;}
        if(s<3||s===9){
          (function(s2,j2,c2){
            ev.push({msg:"Bắt đầu tại vị trí "+s2+": khớp "+j2+" ký tự rồi lệch, quay lui so lại từ đầu mẫu. So sánh tích lũy "+c2+".",
              render:function(st){st.appendChild(textAlignView(text,pat,s2,
                text.split("").map(function(_,x){return x;}).filter(function(x){return x>=s2&&x<s2+j2;}),
                pat.split("").map(function(_,x){return x;}).filter(function(x){return x<j2;}),""));}});
          })(s,j,cmp);
        }
      }
      ev.push({msg:"Hình Z — Cách ngây thơ tìm thấy tại vị trí "+found+" sau <b>"+cmp+" lần so sánh</b>, nhiều lần so lại ký tự đã biết khớp.",
        render:function(st){st.appendChild(textAlignView(text,pat,found,
          text.split("").map(function(_,x){return x;}).filter(function(x){return x>=found;}),
          pat.split("").map(function(_,x){return x;}),"KMP chỉ cần 23 lần trên cùng dữ liệu."));}});
      return ev;
    }
    ev.push({msg:"Hình A — Mẫu "+pat+" có bảng LPS ["+lps.join(", ")+"]. Quét văn bản một lượt, con trỏ văn bản không bao giờ lùi.",
      render:function(st){
        st.appendChild(textAlignView(text,pat,0,[0,1,2,3],[0,1,2,3],"Khớp ABAB rồi lệch ở D gặp C."));
        st.appendChild(visualArray(lps,[3],[],{},pat.split("")));
      }});
    var cmp2=0,j2=0;
    for(var i=0;i<text.length;i++){
      var truoc=j2;
      while(true){
        cmp2++;
        if(text[i]===pat[j2]){j2++;break;}
        if(j2===0)break;
        j2=lps[j2-1];
      }
      if(i===4||i===8||i===9||j2===pat.length){
        (function(i2,jj,cc,tr){
          ev.push({msg:"Ký tự văn bản vị trí "+i2+" là "+text[i2]+": đã khớp "+jj+" ký tự mẫu"+
            (tr>jj?" (trượt mẫu theo LPS, giữ tiền tố đã khớp, văn bản không lùi)":"")+
            ". So sánh tích lũy "+cc+".",
            render:function(st){
              st.appendChild(textAlignView(text,pat,i2-jj+1,
                text.split("").map(function(_,x){return x;}).filter(function(x){return x>i2-jj&&x<=i2;}),
                pat.split("").map(function(_,x){return x;}).filter(function(x){return x<jj;}),""));
            }});
        })(i,j2,cmp2,truoc);
      }
      if(j2===pat.length)break;
    }
    ev.push({msg:"Hình Z — Tìm thấy mẫu tại vị trí 10 sau <b>"+cmp2+" lần so sánh</b>, ít hơn cách ngây thơ 29 lần và chênh lệch lớn dần khi mẫu tự lặp nhiều.",
      render:function(st){st.appendChild(textAlignView(text,pat,10,
        text.split("").map(function(_,x){return x;}).filter(function(x){return x>=10;}),
        pat.split("").map(function(_,x){return x;}),""));}});
    return ev;
  });
};
M.bloomFilter=function(el,ctx){
  function bam(tu,m){
    var s=0,s2=0;
    for(var i=0;i<tu.length;i++){s+=tu.charCodeAt(i);s2+=(i+1)*tu.charCodeAt(i);}
    return [s%m,(s+s2)%m,(s+2*s2)%m];
  }
  mountChoice(el,ctx,["12 bit","24 bit"],function(si){
    var m=si===0?12:24,bit=[],i;
    for(i=0;i<m;i++)bit.push(0);
    var ev=[];
    snapArr(ev,"Hình A — Bộ lọc "+m+" bit toàn 0. Thêm từ bằng cách bật 3 bit theo ba hàm băm minh họa.",
      bit.slice(),[],[],null,bit.map(function(_,j){return "bit "+j;}));
    ["tao","cam","xoai"].forEach(function(tu){
      var hs=bam(tu,m);
      hs.forEach(function(x){bit[x]=1;});
      snapArr(ev,"Thêm <b>"+tu+"</b>: băm tới bit "+hs.join(", ")+" và bật thành 1.",
        bit.slice(),hs,[],null,bit.map(function(_,j){return "bit "+j;}));
    });
    ["cam","mit","sen"].forEach(function(tu){
      var hs=bam(tu,m);
      var coThe=hs.every(function(x){return bit[x]===1;});
      snapArr(ev,"Kiểm tra <b>"+tu+"</b>: bit "+hs.join(", ")+" "+
        (coThe?"đều bằng 1 → <b>có thể có</b>"+(tu==="sen"&&m===12?" (báo nhầm dương tính: sen chưa từng được thêm)":"")+"."
              :"có bit 0 → <b>chắc chắn chưa thêm</b>."),
        bit.slice(),hs,coThe?hs:[],null,bit.map(function(_,j){return "bit "+j;}));
    });
    snapBars(ev,"Hình Z — Bloom không bao giờ báo nhầm âm tính, nhưng có thể báo nhầm dương tính. Bộ lọc lớn hơn giảm báo nhầm, tốn bộ nhớ hơn.",
      [bit.filter(function(b){return b;}).length,m],[],[0],
      chipsExtra(["Bit đã bật: "+bit.filter(function(b){return b;}).length+"/"+m],[0],[0]));
    return ev;
  });
};
M.triePrefix=function(el,ctx){
  var tu=["hoc","hop","hoa","tin","tinh"];
  mountChoice(el,ctx,["Gợi ý ho","Gợi ý ti","Gợi ý xyz"],function(si){
    var tienTo=["ho","ti","xyz"][si],ev=[];
    var nodes=[{id:"goc",label:"(gốc)",x:310,y:40,w:90},
      {id:"h",label:"h",x:170,y:125,w:70},{id:"t",label:"t",x:450,y:125,w:70},
      {id:"ho",label:"ho",x:170,y:215,w:80},{id:"ti",label:"ti",x:450,y:215,w:80},
      {id:"hoc",label:"hoc ✓",x:70,y:310,w:90},{id:"hop",label:"hop ✓",x:170,y:310,w:90},
      {id:"hoa",label:"hoa ✓",x:270,y:310,w:90},{id:"tin",label:"tin ✓",x:450,y:310,w:90}];
    var edges=[["goc","h"],["goc","t"],["h","ho"],["t","ti"],["ho","hoc"],["ho","hop"],["ho","hoa"],["ti","tin"]];
    snapTree(ev,"Hình A — Trie của năm từ hoc, hop, hoa, tin, tinh: mỗi nút là một tiền tố, dấu ✓ là kết thúc từ. Tổng 10 nút kể cả gốc.",
      nodes,edges,{hi:["goc"],viewBox:"0 0 620 360"});
    if(tienTo==="xyz"){
      snapTree(ev,"Gõ <b>xyz</b>: gốc không có cạnh x nên không từ nào bắt đầu bằng xyz. Dừng ngay sau một ký tự.",
        nodes,edges,{hi:["goc"],viewBox:"0 0 620 360"});
      snapBars(ev,"Hình Z — Không có gợi ý nào cho xyz.",[0,5],[],[0],chipsExtra(["Gợi ý: 0 từ"],[0],[0]));
      return ev;
    }
    var nut=tienTo==="ho"?"ho":"ti";
    snapTree(ev,"Gõ <b>"+tienTo+"</b>: đi theo cạnh "+tienTo.split("").join(" rồi ")+" tới nút tiền tố "+tienTo+".",
      nodes,edges,{hi:[nut],viewBox:"0 0 620 360"});
    var goiY=tienTo==="ho"?["hoa","hoc","hop"]:["tin","tinh"];
    snapTree(ev,"Hình Z — Duyệt cây con dưới nút "+tienTo+" thu thập từ có dấu kết thúc: <b>"+goiY.join(", ")+"</b>."+
      (tienTo==="ti"?" tin là tiền tố của tinh, dấu kết thúc phân biệt từ thật.":""),
      nodes,edges,{done:tienTo==="ho"?["hoc","hop","hoa"]:["tin"],hi:[nut],viewBox:"0 0 620 360"},
      chipsExtra(goiY,goiY.map(function(_,j){return j;}),[]));
    return ev;
  });
};

/* ===== Miền 4 ===== */
M.callStack=function(el,ctx){
  mountChoice(el,ctx,["Giai thừa 4","Giai thừa 6"],function(si){
    var n=si===0?4:6,ev=[],stack=[];
    for(var k=n;k>=0;k--){
      stack.push(k===0?"giai_thua(0) = 1":"giai_thua("+k+"): chờ × "+k);
      var s=stack.slice();
      ev.push({msg:k===n?"Hình A — Khung giai_thua("+n+") nằm đáy ngăn xếp, chờ kết quả con rồi nhân với "+n+".":
        k===0?"Trường hợp cơ sở giai_thua(0) = 1 ở đỉnh ngăn xếp, độ sâu lớn nhất "+(n+1)+" khung. Trả kết quả ngược lên.":
        "Gọi sâu hơn: khung giai_thua("+k+") xếp lên đỉnh, mỗi khung nhớ n riêng của mình.",
        render:function(st){
          st.appendChild(visualStack(s,[s.length-1]));
          st.appendChild(chipsView(["Độ sâu: "+s.length+" khung"],[0],[]));
        }});
    }
    var ketQua=1;
    for(var m=1;m<=n;m++){
      ketQua*=m;stack.pop();
      var s2=stack.slice(),kq=ketQua;
      ev.push({msg:"Khung giai_thua("+m+") tính "+m+" × "+(kq/m)+" = <b>"+kq+"</b> rồi tháo khỏi ngăn xếp.",
        render:function(st){
          if(s2.length)st.appendChild(visualStack(s2,[s2.length-1]));
          st.appendChild(chipsView(["Kết quả trả lên: "+kq,"Còn "+s2.length+" khung"],[0],[1]));
        }});
    }
    snapBars(ev,"Hình Z — "+n+"! = <b>"+ketQua+"</b>, độ sâu lớn nhất "+(n+1)+" khung. Đệ quy quá sâu làm ngăn xếp tràn.",
      [n+1],[],[0],chipsExtra([n+"! = "+ketQua,"Độ sâu: "+(n+1)],[0],[1]));
    return ev;
  });
};
M.permutations=function(el,ctx){
  var sets=[["A","B","C"],["1","2","3"]];
  mountChoice(el,ctx,["Ba bạn A B C","Ba số 1 2 3"],function(si){
    var a=sets[si].slice(),ev=[],soHoanVi=0,soGoi=0;
    snapArr(ev,"Hình A — Chọn phần tử đứng đầu có 3 cách, vị trí thứ hai 2 cách, cuối 1 cách: 3! = 6 thứ tự.",a,[0]);
    function hoanVi(viTri){
      soGoi++;
      if(viTri===a.length){
        soHoanVi++;
        snapArr(ev,"Hoán vị "+soHoanVi+": <b>"+a.join("")+"</b>. Quay lui hoàn tác để thử lựa chọn khác.",
          a.slice(),[],a.map(function(_,j){return j;}));
        return;
      }
      for(var i=viTri;i<a.length;i++){
        var t=a[viTri];a[viTri]=a[i];a[i]=t;
        if(viTri===0)snapArr(ev,"Cố định vị trí đầu là <b>"+a[0]+"</b>, đệ quy xếp hai phần tử còn lại.",a.slice(),[0]);
        hoanVi(viTri+1);
        t=a[viTri];a[viTri]=a[i];a[i]=t;
      }
    }
    hoanVi(0);
    snapBars(ev,"Hình Z — Đủ <b>"+soHoanVi+" hoán vị</b> sau "+soGoi+" lần gọi hàm. Thêm một phần tử nhân số hoán vị với số phần tử mới.",
      [1,2,6,24,120],[],[2],chipsExtra(["Hoán vị: "+soHoanVi,"Lần gọi: "+soGoi],[0],[1]));
    return ev;
  });
};
function boardView(rows,hiRow){
  var wrap=h("div","visual-board");
  wrap.style.gridTemplateColumns="repeat("+rows[0].length+",1fr)";
  rows.forEach(function(row,r){
    row.forEach(function(v,c){
      var queen=String(v).indexOf("♛")>=0;
      wrap.appendChild(h("span",((r+c)%2?"dark":"light")+(queen?" queen":"")+(hiRow===r?" hi":""),v));
    });
  });
  return wrap;
}
M.nQueens=function(el,ctx){
  mountChoice(el,ctx,["Bàn 4 × 4","Bàn 5 × 5"],function(si){
    var n=si===0?4:5,ev=[],nghiem=[],thu=0;
    function ban(cols){
      var rows=[];
      for(var r=0;r<n;r++){
        var row=[];
        for(var c=0;c<n;c++)row.push(cols[r]===c?"♛":"·");
        rows.push(row);
      }
      return rows;
    }
    ev.push({msg:"Hình A — Bàn "+n+" × "+n+" trống. Đặt quân theo từng hàng, cột bị cột hoặc chéo đe dọa thì bỏ qua ngay.",
      render:function(st){st.appendChild(boardView(ban([]),-1));}});
    function dat(hang,cols){
      if(hang===n){
        nghiem.push(cols.slice());
        var b=ban(cols);
        ev.push({msg:"Nghiệm "+nghiem.length+": cột theo hàng <b>["+cols.join(", ")+"]</b>. Khác cột, khác chéo, không quân nào ăn quân nào.",
          render:function(st){st.appendChild(boardView(b,-1));}});
        return;
      }
      for(var cot=0;cot<n;cot++){
        thu++;
        var anToan=true;
        for(var r=0;r<hang;r++)if(cols[r]===cot||Math.abs(cols[r]-cot)===hang-r)anToan=false;
        if(anToan){
          cols.push(cot);
          if(hang<2||nghiem.length===0){
            var b2=ban(cols),h2=hang,c2=cot;
            ev.push({msg:"Đặt quân hàng "+h2+" cột "+c2+" (an toàn), đi sâu xuống hàng tiếp theo.",
              render:function(st){st.appendChild(boardView(b2,h2));}});
          }
          dat(hang+1,cols);
          cols.pop();
        }
      }
    }
    dat(0,[]);
    snapBars(ev,"Hình Z — Bàn "+n+" × "+n+" có <b>"+nghiem.length+" nghiệm</b> sau "+thu+" lần thử cột nhờ cắt tỉa ràng buộc từ sớm.",
      [nghiem.length,thu],[],[0],chipsExtra(["Nghiệm: "+nghiem.length,"Lần thử cột: "+thu],[0],[1]));
    return ev;
  });
};
function sierpinskiSvg(muc){
  var tris=[];
  function chia(x,y,size,level){
    if(level===0){tris.push([x,y,size]);return;}
    var hgt=size*Math.sqrt(3)/2;
    chia(x,y,size/2,level-1);
    chia(x+size/2,y,size/2,level-1);
    chia(x+size/4,y-hgt/2,size/2,level-1);
  }
  chia(60,300,500,muc);
  var parts="";
  tris.forEach(function(t){
    var x=t[0],y=t[1],s=t[2],hgt=s*Math.sqrt(3)/2;
    parts+="<polygon points='"+x+","+y+" "+(x+s)+","+y+" "+(x+s/2)+","+(y-hgt)+
      "' style='fill:var(--accent);fill-opacity:.75;stroke:var(--surface);stroke-width:1'/>";
  });
  var wrap=h("div","visual-wrap");
  wrap.innerHTML="<svg viewBox='0 0 620 340' role='img' aria-label='Tam giác Sierpinski mức "+muc+"'>"+parts+"</svg>";
  return wrap;
}
M.fractalTree=function(el,ctx){
  mountChoice(el,ctx,["Mức 0","Mức 1","Mức 2","Mức 3","Mức 4"],function(muc){
    var ev=[];
    for(var k=0;k<=muc;k++){
      (function(k2){
        ev.push({msg:(k2===0?"Hình A — Mức 0: một tam giác đặc, diện tích tính là 1.":
          "Mức "+k2+": mỗi tam giác bỏ phần giữa, còn <b>"+Math.pow(3,k2)+" tam giác</b>, diện tích còn (3/4)^"+k2+
          " = "+Math.pow(3,k2)+"/"+Math.pow(4,k2)+"."),
          render:function(st){
            st.appendChild(sierpinskiSvg(k2));
            st.appendChild(chipsView(["Mức "+k2,"Tam giác: "+Math.pow(3,k2),
              "Diện tích: "+Math.pow(3,k2)+"/"+Math.pow(4,k2)],[0],[1]));
          }});
      })(k);
    }
    snapBars(ev,"Hình Z — Số tam giác nhân 3 mỗi mức, diện tích nhân 3/4 mỗi mức. Đệ quy vẽ hình tự đồng dạng.",
      [1,3,9,27,81].slice(0,muc+1),[],[muc]);
    return ev;
  });
};
M.fastPow=function(el,ctx){
  var sets=[{x:3,n:13},{x:2,n:20}];
  mountChoice(el,ctx,["3^13","2^20"],function(si){
    var x=sets[si].x,n=sets[si].n,ev=[],nhan=0;
    var duong=[];var m=n;
    while(m>0){duong.push(m);m=Math.floor(m/2);}
    duong.push(0);
    snapArr(ev,"Hình A — Số mũ "+n+" chia đôi dần: "+duong.join(" → ")+". Chỉ các số mũ trên đường này cần tính.",
      duong,[0],[],{"bắt đầu":0});
    function luyThua(mu){
      if(mu===0)return 1;
      var nua=luyThua(Math.floor(mu/2));
      nhan++;var kq=nua*nua;
      var le=mu%2===1;
      if(le){nhan++;kq*=x;}
      var nn=nhan;
      ev.push({msg:"Tính "+x+"^"+mu+" = "+(le?x+" × ("+x+"^"+Math.floor(mu/2)+")²":"("+x+"^"+Math.floor(mu/2)+")²")+
        " = <b>"+fmt(kq)+"</b>. Phép nhân tích lũy: "+nn+".",
        render:function(st){
          st.appendChild(barsView([Math.min(kq,1000000)],[0],[0]));
          st.appendChild(chipsView([x+"^"+mu+" = "+fmt(kq),"Phép nhân: "+nn],[0],[1]));
        }});
      return kq;
    }
    var kq=luyThua(n);
    snapBars(ev,"Hình Z — "+x+"^"+n+" = <b>"+fmt(kq)+"</b> với "+nhan+" phép nhân, nhân lặp cần "+(n-1)+" phép.",
      [nhan,n-1],[],[0],chipsExtra(["Lũy thừa nhanh: "+nhan+" nhân","Nhân lặp: "+(n-1)+" nhân"],[0],[1]));
    return ev;
  });
};

/* ===== Miền 5 ===== */
M.topoSort=function(el,ctx){
  var nodes=[{id:"A",x:90,y:90},{id:"B",x:250,y:90},{id:"C",x:410,y:90},{id:"D",x:250,y:260},{id:"E",x:530,y:175}];
  var edges=[["A","B"],["B","C"],["C","E"],["D","E"]];
  mountChoice(el,ctx,["Năm việc buổi tối","Thêm vòng phụ thuộc"],function(mode){
    var canh={"A":["B"],"B":["C"],"C":["E"],"D":["E"],"E":[]};
    if(mode===1)canh["E"]=["A"];
    var bac={};Object.keys(canh).forEach(function(v){bac[v]=0;});
    Object.keys(canh).forEach(function(u){canh[u].forEach(function(v){bac[v]++;});});
    var ev=[],hangDoi=Object.keys(canh).filter(function(v){return bac[v]===0;}),thuTu=[];
    function subBac(){
      var s={};Object.keys(bac).forEach(function(v){s[v]="vào "+bac[v];});return s;
    }
    snapGraph(ev,"Hình A — Đồ thị phụ thuộc"+(mode===1?" có thêm cạnh E → A tạo vòng":"")+
      ". Bậc vào ban đầu, hàng đợi sẵn sàng: "+(hangDoi.join(", ")||"trống")+".",
      nodes,mode===1?edges.concat([["E","A"]]):edges,{hi:hangDoi.slice(),sub:subBac()});
    while(hangDoi.length){
      var u=hangDoi.shift();thuTu.push(u);
      canh[u].forEach(function(v){bac[v]--;if(bac[v]===0)hangDoi.push(v);});
      snapGraph(ev,"Lấy việc <b>"+u+"</b> (bậc vào 0), giảm bậc vào các việc chờ nó. Thứ tự đã chốt: "+thuTu.join(", ")+
        ". Sẵn sàng tiếp: "+(hangDoi.join(", ")||"không còn")+".",
        nodes,mode===1?edges.concat([["E","A"]]):edges,
        {done:thuTu.slice(),sub:subBac()});
    }
    if(thuTu.length<5){
      snapGraph(ev,"Hình Z — Còn việc sót mà hàng đợi trống: các việc còn lại phụ thuộc <b>vòng tròn</b>, không thứ tự nào thỏa được.",
        nodes,edges.concat([["E","A"]]),{hi:["A","B","C","E"],rejectedEdges:[["E","A"]],
        legend:"Vòng A → B → C → E → A làm mọi việc trong vòng chờ nhau."});
    }else{
      snapGraph(ev,"Hình Z — Thứ tự hợp lệ <b>"+thuTu.join(", ")+"</b>: mọi mũi tên đi từ việc trước tới việc sau. Thứ tự không duy nhất.",
        nodes,edges,{done:["A","B","C","D","E"]});
    }
    return ev;
  });
};
M.components=function(el,ctx){
  var nodes=[{id:"1",x:110,y:90},{id:"2",x:250,y:60},{id:"3",x:180,y:200},
    {id:"4",x:400,y:90},{id:"5",x:520,y:90},{id:"6",x:400,y:260},{id:"7",x:520,y:260}];
  var sets=[{edges:[["1","2"],["2","3"],["1","3"],["4","5"],["6","7"]],ten:"Ba cụm tách rời"},
            {edges:[["1","2"],["2","3"],["1","3"],["3","4"],["4","5"],["6","7"]],ten:"Thêm cáp 3–4"}];
  mountChoice(el,ctx,sets.map(function(s){return s.ten;}),function(si){
    var edges=sets[si].edges,ke={};
    nodes.forEach(function(n){ke[n.id]=[];});
    edges.forEach(function(e){ke[e[0]].push(e[1]);ke[e[1]].push(e[0]);});
    var ev=[],daTham={},cacCum=[];
    snapGraph(ev,"Hình A — Bảy máy tính và các cáp nối. Lan từ một máy chưa thăm để lấy trọn một cụm.",nodes,edges,{});
    nodes.forEach(function(n){
      if(daTham[n.id])return;
      var cum=[],hangDoi=[n.id];daTham[n.id]=true;
      while(hangDoi.length){
        var u=hangDoi.shift();cum.push(u);
        ke[u].forEach(function(v){if(!daTham[v]){daTham[v]=true;hangDoi.push(v);}});
      }
      cacCum.push(cum.slice());
      var doneIdx=Object.keys(daTham);
      snapGraph(ev,"Bắt đầu mới ở máy <b>"+n.id+"</b>, lan theo cáp thăm hết cụm {"+cum.join(", ")+
        "}. Không cáp nào dẫn ra ngoài cụm.",
        nodes,edges,{done:doneIdx,hi:[n.id],
        selectedEdges:edges.filter(function(e){return cum.indexOf(e[0])>=0&&cum.indexOf(e[1])>=0;})});
    });
    snapGraph(ev,"Hình Z — <b>"+cacCum.length+" thành phần liên thông</b>: "+
      cacCum.map(function(c){return "{"+c.join(", ")+"}";}).join(", ")+
      ". Số lần bắt đầu mới bằng số thành phần.",
      nodes,edges,{done:["1","2","3","4","5","6","7"]});
    return ev;
  });
};
M.eulerTrail=function(el,ctx){
  var nodes=[{id:"A",x:150,y:80},{id:"B",x:470,y:80},{id:"C",x:470,y:270},{id:"D",x:150,y:270}];
  var sets=[{edges:[["A","B"],["B","C"],["C","D"],["D","A"],["A","C"]],ten:"Hình vuông + chéo"},
            {edges:[["A","B"],["B","C"],["C","D"],["D","A"],["A","C"],["B","D"]],ten:"Thêm chéo thứ hai"}];
  mountChoice(el,ctx,sets.map(function(s){return s.ten;}),function(si){
    var edges=sets[si].edges,bac={A:0,B:0,C:0,D:0};
    edges.forEach(function(e){bac[e[0]]++;bac[e[1]]++;});
    var le=Object.keys(bac).filter(function(v){return bac[v]%2===1;});
    var ev=[];
    var sub={};Object.keys(bac).forEach(function(v){sub[v]="bậc "+bac[v];});
    snapGraph(ev,"Hình A — Đếm bậc các đỉnh: "+Object.keys(bac).map(function(v){return v+"="+bac[v];}).join(", ")+
      ". Đỉnh bậc lẻ: "+(le.join(", ")||"không có")+".",nodes,edges,{sub:sub,hi:le.slice()});
    if(le.length===2){
      var duong=["A","B","C","D","A","C"];
      for(var i=2;i<=duong.length;i++){
        var phan=duong.slice(0,i);
        snapGraph(ev,"Đi "+phan.join(" → ")+": đã qua "+(i-1)+" cạnh, mỗi cạnh đúng một lần.",
          nodes,edges,{path:phan,hi:[phan[phan.length-1]]});
      }
      snapGraph(ev,"Hình Z — Đường Euler <b>A-B-C-D-A-C</b> qua đủ năm cạnh, bắt đầu và kết thúc tại hai đỉnh bậc lẻ.",
        nodes,edges,{path:duong,done:["A","B","C","D"]});
    }else{
      snapGraph(ev,"Hình Z — Có <b>"+le.length+" đỉnh bậc lẻ</b>, nhiều hơn hai, nên không có đường đi qua mỗi cạnh đúng một lần. Mọi đường đi đều lặp cạnh hoặc bỏ sót cạnh.",
        nodes,edges,{hi:le.slice(),sub:sub,
        legend:"Điều kiện Euler: liên thông và 0 hoặc 2 đỉnh bậc lẻ."});
    }
    return ev;
  });
};
M.maxFlow=function(el,ctx){
  var nodes=[{id:"S",x:80,y:175},{id:"A",x:300,y:80},{id:"B",x:300,y:270},{id:"T",x:540,y:175}];
  mountChoice(el,ctx,["B→T chứa 10","B→T chứa 14"],function(si){
    var capBT=si===0?10:14;
    var cap={"S-A":10,"S-B":8,"A-B":2,"A-T":6,"B-T":capBT};
    var luong={"S-A":0,"S-B":0,"A-B":0,"A-T":0,"B-T":0};
    var duongTang=si===0?[["S","A","T"],["S","A","B","T"],["S","B","T"]]
                        :[["S","A","T"],["S","A","B","T"],["S","B","T"],["S","A","B","T"]];
    var ev=[],tong=0;
    function edgesNhan(){
      return [["S","A",luong["S-A"]+"/"+cap["S-A"]],["S","B",luong["S-B"]+"/"+cap["S-B"]],
        ["A","B",luong["A-B"]+"/"+cap["A-B"]],["A","T",luong["A-T"]+"/"+cap["A-T"]],
        ["B","T",luong["B-T"]+"/"+cap["B-T"]]];
    }
    snapGraph(ev,"Hình A — Mạng ống từ nguồn S tới đích T, số trên cạnh là sức chứa. Tổng ống vào T là "+(6+capBT)+
      ", tổng ống ra khỏi S là 18.",nodes,edgesNhan(),{});
    duongTang.forEach(function(duong){
      var coChai=Infinity;
      for(var i=0;i<duong.length-1;i++){
        var khoa=duong[i]+"-"+duong[i+1];
        coChai=Math.min(coChai,cap[khoa]-luong[khoa]);
      }
      if(coChai<=0)return;
      for(var j=0;j<duong.length-1;j++)luong[duong[j]+"-"+duong[j+1]]+=coChai;
      tong+=coChai;
      snapGraph(ev,"Đường tăng <b>"+duong.join("-")+"</b> đẩy thêm "+coChai+" theo cổ chai nhỏ nhất. Luồng tích lũy "+tong+".",
        nodes,edgesNhan(),{path:duong});
    });
    snapGraph(ev,"Hình Z — Luồng cực đại <b>"+tong+"</b>. "+
      (si===0?"Hai ống vào T đều đầy: lát cắt {S,A,B} | {T} sức chứa 16 chặn mọi luồng."
             :"Phía nguồn S cấp tối đa 18 đã thành cổ chai mới, tăng B→T không tăng thêm luồng."),
      nodes,edgesNhan(),{done:["T"],legend:"Luồng cực đại bằng lát cắt nhỏ nhất."});
    return ev;
  });
};
M.graphColoring=function(el,ctx){
  var nodes=[{id:"A",x:180,y:80},{id:"B",x:440,y:80},{id:"C",x:440,y:250},{id:"D",x:250,y:300},{id:"E",x:90,y:220}];
  var edges=[["A","B"],["B","C"],["C","D"],["D","E"],["E","A"],["A","C"]];
  var ke={A:["B","E","C"],B:["A","C"],C:["B","D","A"],D:["C","E"],E:["D","A"]};
  mountChoice(el,ctx,["Thứ tự A B C D E","Thứ tự C A E B D"],function(si){
    var thuTu=si===0?["A","B","C","D","E"]:["C","A","E","B","D"];
    var mau={},ev=[];
    snapGraph(ev,"Hình A — Năm câu lạc bộ, cạnh nối hai câu lạc bộ có học sinh chung không được cùng buổi. Tô tham lam theo thứ tự "+thuTu.join(", ")+".",
      nodes,edges,{});
    thuTu.forEach(function(v){
      var daDung={};
      ke[v].forEach(function(u){if(mau[u])daDung[mau[u]]=true;});
      var c=1;while(daDung[c])c++;
      mau[v]=c;
      var sub={};Object.keys(mau).forEach(function(x){sub[x]="màu "+mau[x];});
      snapGraph(ev,"Tô <b>"+v+"</b>: màu kề đã dùng "+(Object.keys(daDung).join(", ")||"chưa có")+
        " → chọn màu nhỏ nhất còn trống là <b>"+c+"</b>.",
        nodes,edges,{hi:[v],sub:sub});
    });
    var soMau=Math.max.apply(null,Object.keys(mau).map(function(v){return mau[v];}));
    snapGraph(ev,"Hình Z — Dùng <b>"+soMau+" màu</b>, mọi cạnh nối hai đỉnh khác màu. Tam giác A-B-C cần ba màu riêng nên ba màu là tối thiểu.",
      nodes,edges,{done:["A","B","C","D","E"],sub:Object.keys(mau).reduce(function(s,v){s[v]=String(mau[v]);return s;},{})});
    return ev;
  });
};
M.bellmanFord=function(el,ctx){
  var nodes=[{id:"S",x:80,y:175},{id:"A",x:300,y:80},{id:"B",x:300,y:270},{id:"C",x:540,y:175}];
  var sets=[{edges:[["S","A",2],["S","B",4],["B","A",-3],["A","C",2],["B","C",5]],ten:"Cạnh âm B→A"},
            {edges:[["S","A",2],["S","B",4],["B","A",-3],["A","C",2],["B","C",5],["C","B",-6]],ten:"Thêm chu trình âm"}];
  mountChoice(el,ctx,sets.map(function(s){return s.ten;}),function(si){
    var edges=sets[si].edges;
    var dist={S:0,A:999,B:999,C:999},ev=[];
    function sub(){var s={};Object.keys(dist).forEach(function(v){s[v]=dist[v]>=999?"∞":String(dist[v]);});return s;}
    snapGraph(ev,"Hình A — Đồ thị có cạnh âm. Khoảng cách ban đầu: S bằng 0, còn lại vô cực. Nới lỏng mọi cạnh lặp lại tối đa V − 1 = 3 vòng.",
      nodes,edges,{sub:sub()});
    for(var vong=1;vong<=4;vong++){
      var doi=[];
      edges.forEach(function(e){
        if(dist[e[0]]+e[2]<dist[e[1]]){
          dist[e[1]]=dist[e[0]]+e[2];doi.push(e[0]+"→"+e[1]+" thành "+dist[e[1]]);
        }
      });
      snapGraph(ev,"Vòng "+vong+": "+(doi.length?"nới lỏng "+doi.join("; ")+".":"không cạnh nào nới lỏng được, khoảng cách đã ổn định."),
        nodes,edges,{sub:sub(),activeEdges:doi.length?edges.filter(function(e){return doi.join(" ").indexOf(e[0]+"→"+e[1])>=0;}):[]});
      if(!doi.length)break;
      if(vong===4){
        snapGraph(ev,"Hình Z — Vòng 4 vẫn nới lỏng được: có <b>chu trình âm</b> tới được, khoảng cách giảm vô hạn, không tồn tại đường ngắn nhất.",
          nodes,edges,{sub:sub(),hi:["A","B","C"],legend:"Chu trình B → A → C → B tổng trọng số âm."});
        return ev;
      }
    }
    snapGraph(ev,"Hình Z — Khoảng cách ngắn nhất: S=0, A=1, B=4, C=3. Đường tới C là S-B-A-C dài 4 − 3 + 2 = 3, Dijkstra sẽ chốt A sai vì cạnh âm.",
      nodes,edges,{path:["S","B","A","C"],sub:sub(),done:["S","A","B","C"]});
    return ev;
  });
};

/* ===== Miền 6 ===== */
M.lis=function(el,ctx){
  var sets=[[3,1,4,1,5,9,2,6],[10,9,2,5,3,7,101,18]];
  mountChoice(el,ctx,["Dãy mẫu","Dãy khác"],function(si){
    var a=sets[si],dp=a.map(function(){return 1;}),cha=a.map(function(){return -1;}),ev=[];
    snapArr(ev,"Hình A — Dãy ["+a.join(", ")+"]. Tìm dãy con tăng dài nhất, không cần liên tiếp, chỉ giữ thứ tự.",a,[0]);
    for(var i=0;i<a.length;i++){
      for(var j=0;j<i;j++){
        if(a[j]<a[i]&&dp[j]+1>dp[i]){dp[i]=dp[j]+1;cha[i]=j;}
      }
      var d=dp.slice(0,i+1);
      ev.push({msg:"Tại a["+i+"] = "+a[i]+": dãy con tăng dài nhất kết thúc tại đây dài <b>"+dp[i]+"</b>"+
        (cha[i]>=0?", nối sau a["+cha[i]+"] = "+a[cha[i]]+".":", không nối sau phần tử nào."),
        render:function(st){
          st.appendChild(visualArray(a,[i],[]));
          st.appendChild(barsView(d,[d.length-1],[]));
        }});
    }
    var best=Math.max.apply(null,dp),pos=dp.indexOf(best),day=[];
    while(pos>=0){day.unshift(a[pos]);pos=cha[pos];}
    snapBars(ev,"Hình Z — Bảng dp ["+dp.join(", ")+"], lớn nhất <b>"+best+"</b>. Một dãy con đạt được: "+day.join(", ")+".",
      dp,[],dp.map(function(v,j){return v===best?j:-1;}).filter(function(j){return j>=0;}),
      chipsExtra(["Độ dài: "+best,"Dãy con: "+day.join(", ")],[0],[1]));
    return ev;
  });
};
M.editDistance=function(el,ctx){
  var sets=[["sach","sao"],["hoc","hop"],["meo","keo"]];
  mountChoice(el,ctx,["sach → sao","hoc → hop","meo → keo"],function(si){
    var s=sets[si][0],t=sets[si][1],ev=[];
    var d=[];
    for(var i=0;i<=s.length;i++){d.push([]);for(var j=0;j<=t.length;j++)d[i].push(0);}
    for(i=0;i<=s.length;i++)d[i][0]=i;
    for(j=0;j<=t.length;j++)d[0][j]=j;
    function bang(msg,hiRow,dayDu){
      var head=["","∅"].concat(t.split(""));
      var rows=d.map(function(row,r){
        return [r===0?"∅":s[r-1]].concat(row.map(function(v,c){
          return (!dayDu&&r>hiRow)?"·":String(v);
        }));
      });
      snapTable(ev,msg,head,rows,hiRow>=0?[hiRow]:[]);
    }
    bang("Hình A — Bảng khoảng cách giữa các tiền tố của "+s+" và "+t+". Hàng và cột đầu là chèn/xóa thuần túy.",0,false);
    for(i=1;i<=s.length;i++){
      for(j=1;j<=t.length;j++){
        d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(s[i-1]!==t[j-1]?1:0));
      }
      bang("Điền hàng "+s[i-1]+": khoảng cách từ tiền tố "+s.slice(0,i)+" tới các tiền tố của "+t+" là ["+d[i].join(", ")+"].",
        i,i===s.length);
    }
    snapBars(ev,"Hình Z — Khoảng cách chỉnh sửa giữa "+s+" và "+t+" là <b>"+d[s.length][t.length]+"</b> phép chèn, xóa hoặc thay ký tự.",
      [d[s.length][t.length]],[],[0],chipsExtra(["Khoảng cách: "+d[s.length][t.length]],[0],[0]));
    return ev;
  });
};
M.bipartiteMatching=function(el,ctx){
  var nodes=[{id:"An",x:120,y:70},{id:"Binh",x:120,y:175},{id:"Chi",x:120,y:280},
    {id:"V1",x:500,y:70},{id:"V2",x:500,y:175},{id:"V3",x:500,y:280}];
  var edges=[["An","V1"],["An","V2"],["Binh","V1"],["Chi","V2"],["Chi","V3"]];
  var dangKi={"An":["V1","V2"],"Binh":["V1"],"Chi":["V2","V3"]};
  mountChoice(el,ctx,["Ghép tối đa bằng đường tăng"],function(){
    var viecCua={},ev=[];
    snapGraph(ev,"Hình A — Đồ thị hai phía: An làm việc 1, 2; Bình chỉ việc 1; Chi việc 2, 3.",nodes,edges,{});
    function thu(ban,daTham,duong){
      for(var k=0;k<dangKi[ban].length;k++){
        var viec=dangKi[ban][k];
        if(daTham[viec])continue;
        daTham[viec]=true;
        if(!viecCua[viec]||thu(viecCua[viec],daTham,duong)){
          viecCua[viec]=ban;duong.push(ban+"-"+viec);return true;
        }
      }
      return false;
    }
    ["An","Binh","Chi"].forEach(function(ban){
      var duong=[];
      var ok=thu(ban,{},duong);
      var cap=Object.keys(viecCua).map(function(v){return [viecCua[v],v];});
      snapGraph(ev,ban+" tới: "+(ok?"ghép được, các cặp hiện tại "+cap.map(function(c){return c[0]+"-"+c[1];}).join(", ")+
        (ban==="Binh"?". An đã nhường việc 1, chuyển sang việc 2 nhờ đường tăng.":"."):"không ghép được."),
        nodes,edges,{selectedEdges:cap,hi:[ban]});
    });
    var capCuoi=Object.keys(viecCua).map(function(v){return [viecCua[v],v];});
    snapGraph(ev,"Hình Z — <b>"+capCuoi.length+" cặp hoàn hảo</b>: "+capCuoi.map(function(c){return c[0]+"-"+c[1];}).join(", ")+
      ". Đường tăng giúp người tới trước nhường việc để tối ưu toàn cục.",
      nodes,edges,{selectedEdges:capCuoi,done:["An","Binh","Chi","V1","V2","V3"]});
    return ev;
  });
};
M.simulatedAnnealing=function(el,ctx){
  var h=[6,4,2,3,5,3,1,4,7];
  function rng(seed){
    var s=seed>>>0;
    return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296;};
  }
  mountChoice(el,ctx,["Leo đồi tham lam","Ủ mô phỏng hạt giống 4","Ủ mô phỏng hạt giống khác"],function(mode){
    var ev=[];
    snapBars(ev,"Hình A — Địa hình hai thung lũng: cục bộ vị trí 2 cao 2, toàn cục vị trí 6 cao 1, ngăn bởi đồi cao 5. Bắt đầu vị trí 0.",
      h,[0,2,6],[]);
    if(mode===0){
      var x=0;
      while(true){
        var nxt=-1;
        [x-1,x+1].forEach(function(y){if(y>=0&&y<h.length&&h[y]<h[x])nxt=y;});
        if(nxt<0)break;
        x=nxt;
        snapBars(ev,"Leo đồi tham lam xuống vị trí "+x+" cao "+h[x]+", chỉ nhận bước tốt hơn.",h,[x],[]);
      }
      snapBars(ev,"Hình Z — Tham lam kẹt ở thung lũng cục bộ vị trí "+x+" cao "+h[x]+", hai bên đều cao hơn. Không tới được điểm thấp nhất vị trí 6.",
        h,[x],[x],chipsExtra(["Kẹt tại: "+x,"Cao: "+h[x]],[0],[1]));
      return ev;
    }
    var rand=rng(mode===1?4:11),x2=0,totNhat=0,T=2.5,duongDi=[0];
    for(var step=0;step<60;step++){
      var y=Math.max(0,Math.min(8,x2+(rand()<0.5?-1:1)));
      var dE=h[y]-h[x2];
      if(dE<=0||rand()<Math.exp(-dE/T))x2=y;
      if(h[x2]<h[totNhat])totNhat=x2;
      duongDi.push(x2);T*=0.92;
    }
    snapBars(ev,"Còn nóng T = 2,5: chấp nhận bước lên với xác suất exp(−ΔE/T) để thoát thung lũng cục bộ. Hành trình bắt đầu "+duongDi.slice(0,12).join(" → ")+"…",
      h,[2],[]);
    snapBars(ev,"Nguội dần, bước xấu ngày càng bị từ chối, thuật toán ổn định quanh vùng tốt nhất đã thấy.",
      h,[totNhat],[]);
    snapBars(ev,"Hình Z — Vị trí tốt nhất tìm được: <b>"+totNhat+"</b> cao "+h[totNhat]+
      (totNhat===6?", đúng thung lũng toàn cục.":", vẫn kẹt thung lũng cục bộ. Ủ mô phỏng là phương pháp xác suất, chạy lại nhiều lần tăng cơ hội."),
      h,[totNhat],[totNhat],chipsExtra(["Tốt nhất: vị trí "+totNhat,"Cao: "+h[totNhat]],[0],[1]));
    return ev;
  });
};
M.binPacking=function(el,ctx){
  var sets=[{mon:[6,5,4,3,3,2,2],cap:10},{mon:[8,6,5,4,3,2,2],cap:12}];
  mountChoice(el,ctx,["Thùng chứa 10","Thùng chứa 12"],function(si){
    var mon=sets[si].mon.slice().sort(function(a,b){return b-a;}),cap=sets[si].cap;
    var thung=[],ev=[];
    ev.push({msg:"Hình A — Món đã xếp giảm dần ["+mon.join(", ")+"], thùng sức chứa "+cap+
      ". Tổng kích thước "+mon.reduce(function(s,x){return s+x;},0)+
      " cần ít nhất "+Math.ceil(mon.reduce(function(s,x){return s+x;},0)/cap)+" thùng.",
      render:function(st){st.appendChild(chipsView(mon.map(String),[0],[]));}});
    mon.forEach(function(m){
      var idx=-1;
      for(var i=0;i<thung.length;i++){
        if(thung[i].reduce(function(s,x){return s+x;},0)+m<=cap){idx=i;break;}
      }
      if(idx<0){thung.push([m]);idx=thung.length-1;}
      else thung[idx].push(m);
      var bins=thung.map(function(t,i2){
        return {label:"Thùng "+(i2+1),items:t.slice(),total:t.reduce(function(s,x){return s+x;},0)};
      });
      ev.push({msg:"Đóng món <b>"+m+"</b> vào thùng "+(idx+1)+" (thùng đầu tiên còn đủ chỗ).",
        render:function(st){
          var w=h("div","visual-bins");
          bins.forEach(function(b,bi){
            var box=h("div","visual-bin"+(bi===idx?" hi":""));
            box.appendChild(h("b",null,b.label));
            box.appendChild(chipsView(b.items,[],[]));
            box.appendChild(h("span","visual-bin-total","Tổng "+b.total+"/"+cap));
            w.appendChild(box);
          });
          st.appendChild(w);
        }});
    });
    var tong=mon.reduce(function(s,x){return s+x;},0),chanDuoi=Math.ceil(tong/cap);
    snapBars(ev,"Hình Z — Đóng xong trong <b>"+thung.length+" thùng</b>"+
      (thung.length===chanDuoi?", bằng chặn dưới trần("+tong+"/"+cap+") nên tối ưu.":", chặn dưới là "+chanDuoi+" thùng."),
      [thung.length,chanDuoi],[],[0],chipsExtra(["Số thùng: "+thung.length,"Chặn dưới: "+chanDuoi],[0],[1]));
    return ev;
  });
};

/* ===== Miền 7 ===== */
function linkedView(items,hi,done){
  var wrap=h("div","visual-wrap");
  var parts="<svg viewBox='0 0 620 130' role='img' aria-label='Danh sách liên kết'>";
  items.forEach(function(v,i){
    var x=20+i*118;
    var fill=(done||[]).indexOf(i)>=0?"var(--good)":((hi||[]).indexOf(i)>=0?"var(--accent)":"var(--surface)");
    var textFill=(hi||[]).indexOf(i)>=0||(done||[]).indexOf(i)>=0?"var(--on-accent)":"var(--text)";
    parts+="<rect x='"+x+"' y='35' width='84' height='56' rx='10' style='fill:"+fill+";stroke:var(--border);stroke-width:2'/>";
    parts+="<text x='"+(x+42)+"' y='70' text-anchor='middle' style='fill:"+textFill+";font-size:22px;font-weight:700'>"+v+"</text>";
    if(i<items.length-1){
      parts+="<path d='M"+(x+84)+" 63 H"+(x+112)+" M"+(x+104)+" 55 L"+(x+112)+" 63 L"+(x+104)+" 71' style='stroke:var(--accent);stroke-width:3;fill:none'/>";
    }else{
      parts+="<text x='"+(x+42)+"' y='112' text-anchor='middle' style='fill:var(--muted);font-size:15px'>next = rỗng</text>";
    }
  });
  parts+="</svg>";
  wrap.innerHTML=parts;
  return wrap;
}
M.linkedList=function(el,ctx){
  mountChoice(el,ctx,["Chèn đầu","Xóa nút giữa","Đọc phần tử thứ ba"],function(mode){
    var a=[5,8,3],ev=[];
    ev.push({msg:"Hình A — Danh sách 5 → 8 → 3, mỗi nút giữ dữ liệu và con trỏ next tới nút sau.",
      render:function(st){st.appendChild(linkedView(a,[0],[]));}});
    if(mode===0){
      ev.push({msg:"Tạo nút 9, cho next của 9 trỏ tới nút đầu cũ 5.",
        render:function(st){st.appendChild(linkedView([9,5,8,3],[0],[]));}});
      ev.push({msg:"Hình Z — Đầu danh sách trỏ sang 9: <b>9 → 5 → 8 → 3</b>. Chèn đầu chỉ đổi hai con trỏ, không dịch phần tử nào.",
        render:function(st){st.appendChild(linkedView([9,5,8,3],[],[0]));}});
    }else if(mode===1){
      ev.push({msg:"Tìm nút trước nút cần xóa: nút 5, nút sau của nó là 8.",
        render:function(st){st.appendChild(linkedView(a,[0,1],[]));}});
      ev.push({msg:"Hình Z — Cho next của 5 nhảy thẳng sang 3: <b>5 → 3</b>. Nút 8 rời danh sách, không phần tử nào dịch chuyển.",
        render:function(st){st.appendChild(linkedView([5,3],[],[0,1]));}});
    }else{
      [5,8,3].forEach(function(v,i){
        ev.push({msg:"Nhảy theo next lần "+(i+1)+": tới nút <b>"+v+"</b>."+(i===2?" Đúng phần tử thứ ba.":""),
          render:function(st){st.appendChild(linkedView(a,[i],[]));}});
      });
      snapBars(ev,"Hình Z — Đọc phần tử thứ ba cần ba lần nhảy theo con trỏ. Mảng đọc thẳng theo chỉ số, danh sách liên kết phải đi bộ.",
        [3,1],[],[0],chipsExtra(["Danh sách: 3 bước nhảy","Mảng: 1 lần đọc"],[0],[1]));
    }
    return ev;
  });
};
M.priorityQueue=function(el,ctx){
  var sets=[[5,1,8,3,7,2],[9,4,6,2,8]];
  mountChoice(el,ctx,["Sáu việc","Năm việc"],function(si){
    var h2=[],ev=[],cmp=0,swp=0;
    function dayLen(i){
      while(i>0){
        var cha=Math.floor((i-1)/2);cmp++;
        if(h2[i]<h2[cha]){var t=h2[i];h2[i]=h2[cha];h2[cha]=t;swp++;i=cha;}
        else break;
      }
      return i;
    }
    function chim(i){
      while(true){
        var l=2*i+1,r=2*i+2,m=i;
        if(l<h2.length){cmp++;if(h2[l]<h2[m])m=l;}
        if(r<h2.length){cmp++;if(h2[r]<h2[m])m=r;}
        if(m===i)break;
        var t=h2[i];h2[i]=h2[m];h2[m]=t;swp++;i=m;
      }
      return i;
    }
    function snap(msg,hi){
      var c=h2.slice(),cc=cmp,ss=swp;
      ev.push({msg:msg+"<br><b>So sánh: "+cc+" · Đổi chỗ: "+ss+"</b>",render:function(st){
        if(c.length){
          st.appendChild(visualTree(heapTreeNodes(c),heapEdges(c.length),
            {hi:(hi||[]).map(function(i){return "n"+i;}),viewBox:"0 0 620 290"}));
        }
        st.appendChild(visualArray(c,hi||[],[]));
      }});
    }
    snap("Hình A — Hàng đợi ưu tiên rỗng, việc nhỏ nhất (khẩn nhất) luôn ở đỉnh đống nhỏ nhất.",[]);
    sets[si].forEach(function(v){
      h2.push(v);var pos=dayLen(h2.length-1);
      snap("Thêm việc mức <b>"+v+"</b>: gắn cuối đống rồi đẩy lên tới vị trí "+pos+". Đỉnh hiện tại "+h2[0]+".",[pos]);
    });
    var ra=[];
    while(h2.length){
      var lon=h2[0];ra.push(lon);
      var cuoi=h2.pop();
      if(h2.length){h2[0]=cuoi;chim(0);}
      snap("Lấy việc khẩn nhất <b>"+lon+"</b> ra. Đã ra: "+ra.join(", ")+"."+(h2.length?" Đỉnh mới "+h2[0]+".":" Hàng đợi rỗng."),h2.length?[0]:[]);
    }
    snapBars(ev,"Hình Z — Thứ tự ra tăng dần <b>"+ra.join(", ")+"</b>. Thêm và lấy đều leo một đường cao logarit.",
      ra,[],ra.map(function(_,j){return j;}));
    return ev;
  });
};
M.unionFind=function(el,ctx){
  var nodes=[{id:"1",x:110,y:90},{id:"2",x:250,y:90},{id:"3",x:390,y:90},
    {id:"4",x:180,y:260},{id:"5",x:330,y:260},{id:"6",x:500,y:175}];
  mountChoice(el,ctx,["Hợp 1-2, 3-4, 2-4","Thêm hợp 5-6 rồi hỏi"],function(mode){
    var cha={1:1,2:2,3:3,4:4,5:5,6:6},ev=[];
    function tim(x){
      var duong=[];
      while(cha[x]!==x){duong.push(x);x=cha[x];}
      duong.forEach(function(v){cha[v]=x;});
      return x;
    }
    function canhCha(){
      return Object.keys(cha).filter(function(v){return cha[v]!=v;})
        .map(function(v){return [String(v),String(cha[v])];});
    }
    function subGoc(){
      var s={};Object.keys(cha).forEach(function(v){s[v]="gốc "+tim(Number(v));});return s;
    }
    snapGraph(ev,"Hình A — Sáu phần tử, mỗi phần tử là một cụm riêng, cha của chính mình.",nodes,[],{sub:subGoc()});
    var cap=mode===0?[[1,2],[3,4],[2,4]]:[[1,2],[3,4],[2,4],[5,6]];
    cap.forEach(function(c){
      var ra=tim(c[0]),rb=tim(c[1]);
      if(ra!==rb)cha[rb]=ra;
      snapGraph(ev,"Hợp cụm <b>"+c[0]+" và "+c[1]+"</b>: gốc "+ra+" và "+rb+" → gắn gốc này dưới gốc kia. Hai phần tử giờ cùng cụm.",
        nodes,canhCha(),{hi:[String(c[0]),String(c[1])],sub:subGoc()});
    });
    var g1=tim(1),g3=tim(3),g5=tim(5);
    snapGraph(ev,"Hình Z — Hỏi 1 và 3 cùng cụm? Gốc "+g1+" và "+g3+" → <b>"+(g1===g3?"cùng cụm":"khác cụm")+"</b>. Hỏi 1 và 5: gốc "+g1+" và "+g5+" → "+
      (g1===g5?"cùng cụm":"khác cụm")+". Nén đường đi làm lần tìm sau gần một bước.",
      nodes,canhCha(),{sub:subGoc(),done:["1","2","3","4"]});
    return ev;
  });
};
M.fenwick=function(el,ctx){
  mountChoice(el,ctx,["Tổng đoạn 2–4","Cập nhật rồi hỏi"],function(mode){
    var a=[3,2,5,1,4],bit=[0,3,5,5,11,4],ev=[];
    snapArr(ev,"Hình A — Dãy [3, 2, 5, 1, 4], cây Fenwick BIT = [3, 5, 5, 11, 4] theo chỉ số 1 tới 5. Mỗi ô BIT giữ tổng một khối lũy thừa hai.",
      bit.slice(1),[1,3],[],null,["BIT1","BIT2","BIT3","BIT4","BIT5"]);
    if(mode===1){
      a[2]+=2;
      [3,4].forEach(function(i){bit[i]+=2;});
      snapArr(ev,"Cập nhật a[3] tăng 2: nhảy i += i & (−i) sửa BIT[3] thành 7 và BIT[4] thành 13. Hai ô, không sửa cả dãy.",
        bit.slice(1),[2,3],[],null,["BIT1","BIT2","BIT3","BIT4","BIT5"]);
    }
    var tong4=bit[4],tong1=bit[1];
    snapArr(ev,"Hỏi tổng tiền tố 4 = BIT[4] = <b>"+tong4+"</b>. Tổng tiền tố 1 = BIT[1] = "+tong1+".",
      bit.slice(1),[3,0],[],null,["BIT1","BIT2","BIT3","BIT4","BIT5"]);
    snapBars(ev,"Hình Z — Tổng đoạn 2–4 = "+tong4+" − "+tong1+" = <b>"+(tong4-tong1)+"</b>. Cập nhật và hỏi đều nhảy logarit bước.",
      [tong4-tong1],[],[0],chipsExtra(["Tổng đoạn 2–4: "+(tong4-tong1)],[0],[0]));
    return ev;
  });
};
M.sparseMatrix=function(el,ctx){
  var dayDu=[[0,0,5,0,0],[0,0,0,0,8],[7,0,0,0,0],[0,0,0,3,0],[0,9,0,0,0]];
  mountChoice(el,ctx,["Lưu COO","Nhân với vector"],function(mode){
    var boBa=[];
    dayDu.forEach(function(row,r){row.forEach(function(v,c){if(v)boBa.push([r,c,v]);});});
    var ev=[];
    ev.push({msg:"Hình A — Ma trận 5 × 5 chỉ có năm ô khác không, hai mươi ô không. Lưu đầy đủ tốn 25 số.",
      render:function(st){
        st.appendChild(visualTable(["","c0","c1","c2","c3","c4"],
          dayDu.map(function(row,r){return ["h"+r].concat(row.map(String));}),[]));
      }});
    snapTable(ev,"Lưu dạng bộ ba (hàng, cột, giá trị): năm bộ ba thay 25 số, tiết kiệm "+Math.round((1-15/25)*100)+"% số phải lưu.",
      ["Hàng","Cột","Giá trị"],boBa.map(function(b){return b.map(String);}),[0,1,2,3,4]);
    if(mode===1){
      var x=[1,2,3,4,5],y=[0,0,0,0,0];
      boBa.forEach(function(b){y[b[0]]+=b[2]*x[b[1]];});
      snapArr(ev,"Nhân ma trận với vector [1, 2, 3, 4, 5]: chỉ duyệt năm bộ ba, mỗi bộ ba cộng giá trị × x[cột] vào y[hàng].",
        y,[0,1,2,3,4],y.map(function(_,j){return j;}));
      snapBars(ev,"Hình Z — Kết quả y = ["+y.join(", ")+"] sau năm phép nhân thay 25 phép.",
        y,[],y.map(function(_,j){return j;}));
    }else{
      snapBars(ev,"Hình Z — Năm bộ ba khôi phục đúng ma trận gốc. Ma trận thưa thắng khi ô khác không rất ít.",
        [15,25],[],[0],chipsExtra(["COO: 15 số","Đầy đủ: 25 số"],[0],[1]));
    }
    return ev;
  });
};

/* ===== Miền 8 ===== */
M.hammingCode=function(el,ctx){
  mountChoice(el,ctx,["Dữ liệu 1011, lật bit 5","Dữ liệu 0101, không lỗi"],function(mode){
    var data=mode===0?[1,0,1,1]:[0,1,0,1];
    var code=[0,0,data[0],0,data[1],data[2],data[3]];
    code[0]=code[2]^code[4]^code[6];
    code[1]=code[2]^code[5]^code[6];
    code[3]=code[4]^code[5]^code[6];
    var ev=[];
    snapArr(ev,"Hình A — Dữ liệu "+data.join("")+" đặt vào vị trí 3, 5, 6, 7; ba bit chẵn lẻ ở vị trí lũy thừa hai 1, 2, 4.",
      code.slice(),[0,1,3],[],null,["p1","p2","d3","p4","d5","d6","d7"]);
    snapArr(ev,"Mã Hamming (7,4) là <b>"+code.join("")+"</b>. Mỗi bit kiểm tra phủ một nhóm vị trí theo biểu diễn nhị phân.",
      code.slice(),[],code.map(function(_,j){return j;}),null,["1","2","3","4","5","6","7"]);
    var nhan=code.slice();
    if(mode===0){
      nhan[4]^=1;
      snapArr(ev,"Truyền bị lật bit 5: nhận <b>"+nhan.join("")+"</b>.",
        nhan.slice(),[4],[],{"lỗi":4},["1","2","3","4","5","6","7"]);
    }
    var hoiChung=0;
    [1,2,4].forEach(function(p){
      var parity=0;
      for(var i=1;i<=7;i++)if(i&p)parity^=nhan[i-1];
      if(parity)hoiChung+=p;
    });
    snapArr(ev,"Tính hội chứng: ba nhóm kiểm tra cho số <b>"+hoiChung+"</b>"+
      (hoiChung?(", đúng vị trí bit lỗi. Lật lại bit "+hoiChung+" để sửa."):", không lỗi."),
      nhan.slice(),hoiChung?[hoiChung-1]:[],[],null,["1","2","3","4","5","6","7"]);
    if(hoiChung)nhan[hoiChung-1]^=1;
    snapArr(ev,"Hình Z — Mã đúng <b>"+nhan.join("")+"</b>, dữ liệu khôi phục "+nhan[2]+nhan[4]+nhan[5]+nhan[6]+
      ". Ba bit kiểm tra sửa được một bit lỗi ở bảy vị trí.",
      nhan.slice(),[],[2,4,5,6],null,["1","2","3","4","5","6","7"]);
    return ev;
  });
};
function gpsView(diem,tron){
  var wrap=h("div","visual-wrap");
  function X(x){return 70+x*52;}
  function Y(y){return 330-y*28;}
  var parts="<svg viewBox='0 0 620 360' role='img' aria-label='Định vị GPS bằng ba vòng tròn'>";
  parts+="<line x1='70' y1='330' x2='560' y2='330' style='stroke:var(--border);stroke-width:2'/>";
  parts+="<line x1='70' y1='330' x2='70' y2='30' style='stroke:var(--border);stroke-width:2'/>";
  var tram=[["A",0,0,5],["B",8,0,Math.sqrt(41)],["C",3,10,6]];
  var mau=["#e11d48","#2563eb","#059669"];
  tram.forEach(function(t,i){
    if(i<tron){
      parts+="<circle cx='"+X(t[1])+"' cy='"+Y(t[2])+"' r='"+(t[3]*40)+
        "' style='fill:none;stroke:"+mau[i]+";stroke-width:2.5;stroke-dasharray:7 5;opacity:.85'/>";
    }
    parts+="<circle cx='"+X(t[1])+"' cy='"+Y(t[2])+"' r='8' style='fill:"+mau[i]+"'/>";
    parts+="<text x='"+(X(t[1])+14)+"' y='"+(Y(t[2])+5)+"' style='fill:var(--text);font-size:19px;font-weight:700'>"+t[0]+"</text>";
  });
  if(diem){
    parts+="<circle cx='"+X(3)+"' cy='"+Y(4)+"' r='10' style='fill:var(--accent);stroke:var(--surface);stroke-width:3'/>";
    parts+="<text x='"+(X(3)+16)+"' y='"+(Y(4)-10)+"' style='fill:var(--text);font-size:19px;font-weight:800'>Máy (3, 4)</text>";
  }
  parts+="</svg>";
  wrap.innerHTML=parts;
  return wrap;
}
M.gpsTrilateration=function(el,ctx){
  mountChoice(el,ctx,["Ba trạm","Chỉ hai trạm"],function(mode){
    var ev=[];
    ev.push({msg:"Hình A — Trạm A(0,0) đo khoảng cách 5: máy nằm đâu đó trên vòng tròn bán kính 5 quanh A.",
      render:function(st){st.appendChild(gpsView(false,1));}});
    ev.push({msg:"Trạm B(8,0) đo √41: hai vòng tròn giao nhau tại hai điểm đối xứng qua AB.",
      render:function(st){st.appendChild(gpsView(false,2));}});
    if(mode===1){
      ev.push({msg:"Hình Z — Chỉ hai trạm còn hai ứng viên (3,4) và (3,−4). Cần trạm thứ ba để loại điểm sai.",
        render:function(st){st.appendChild(gpsView(false,2));}});
      return ev;
    }
    ev.push({msg:"Trạm C(3,10) đo 6: vòng tròn thứ ba chỉ đi qua một trong hai ứng viên.",
      render:function(st){st.appendChild(gpsView(true,3));}});
    snapBars(ev,"Hình Z — Giao ba vòng tròn là <b>(3, 4)</b>. Giải hệ phương trình khoảng cách cho cùng kết quả, GPS thật dùng thêm vệ tinh và hiệu chỉnh đồng hồ.",
      [5,6],[],[0],chipsExtra(["Vị trí: (3, 4)"],[0],[0]));
    return ev;
  });
};
M.naiveBayes=function(el,ctx){
  var demRac={"trung":8,"thuong":9,"hop":1};
  var demThuong={"trung":1,"thuong":1,"hop":7};
  mountChoice(el,ctx,["Thư: trúng thưởng","Thư: họp lớp"],function(mode){
    var tu=mode===0?["trung","thuong"]:["hop","lop"];
    var ev=[],dRac=0.5,dThuong=0.5;
    snapTable(ev,"Hình A — Huấn luyện 10 thư rác, 10 thư thường. Đếm từ: trúng 8 rác/1 thường, thưởng 9/1, họp 1/7. Làm mịn cộng một.",
      ["Từ","Thư rác","Thư thường"],
      [["trúng","8","1"],["thưởng","9","1"],["họp","1","7"]],[]);
    tu.forEach(function(w){
      var pRac=((demRac[w]||0)+1)/13,pThuong=((demThuong[w]||0)+1)/13;
      dRac*=pRac;dThuong*=pThuong;
      var dr=dRac,dt=dThuong;
      ev.push({msg:"Từ <b>"+w+"</b>: nhân điểm rác với "+pRac.toFixed(3).replace(".",",")+
        ", điểm thường với "+pThuong.toFixed(3).replace(".",",")+".",
        render:function(st){
          st.appendChild(barsView([Math.round(dr*10000),Math.round(dt*10000)],[0],[]));
          st.appendChild(chipsView(["Điểm rác: "+dr.toFixed(4).replace(".",","),
            "Điểm thường: "+dt.toFixed(4).replace(".",",")],[0],[]));
        }});
    });
    var laRac=dRac>dThuong;
    snapBars(ev,"Hình Z — Điểm rác "+dRac.toFixed(4).replace(".",",")+" so điểm thường "+dThuong.toFixed(4).replace(".",",")+
      ": thư bị xếp <b>"+(laRac?"thư rác":"thư thường")+"</b>. Naive Bayes nhân xác suất các từ như thể chúng độc lập.",
      [Math.round(dRac*10000),Math.round(dThuong*10000)],[],[laRac?0:1],
      chipsExtra([laRac?"Kết luận: thư rác":"Kết luận: thư thường"],[0],[0]));
    return ev;
  });
};
M.hashFingerprint=function(el,ctx){
  var mau=[
    ["ALGOVERSE","212d5dd1e98f5a2b…"],
    ["ALGOVERSF","75bd83a00852cc76…"],
    ["algoverse","băm khác hẳn vì đổi chữ hoa thường"]
  ];
  mountChoice(el,ctx,["ALGOVERSE","ALGOVERSF (đổi 1 ký tự)"],function(mode){
    var ev=[];
    snapTable(ev,"Hình A — SHA-256 biến văn bản bất kỳ thành dấu vân tay 256 bit. Cùng đầu vào luôn cho cùng dấu vân tay.",
      ["Văn bản","16 ký tự hex đầu của SHA-256"],
      [[mau[0][0],mau[0][1]]],[]);
    if(mode===1){
      snapTable(ev,"Đổi một ký tự cuối E thành F: dấu vân tay thay đổi hoàn toàn, khác nhau 126 trên 256 bit.",
        ["Văn bản","16 ký tự hex đầu của SHA-256"],
        [[mau[0][0],mau[0][1]],[mau[1][0],mau[1][1]]],[1]);
      snapBars(ev,"Hình Z — Hiệu ứng tuyết lở: thay đổi nhỏ ở đầu vào làm khoảng nửa số bit đầu ra đổi. Không tính ngược được văn bản từ dấu vân tay.",
        [126,256],[],[0],chipsExtra(["Bit khác: 126/256"],[0],[1]));
    }else{
      snapBars(ev,"Hình Z — Dấu vân tay cố định 256 bit bất kể văn bản dài bao nhiêu. Băm mật mã một chiều, khác mã hóa hai chiều có khóa giải.",
        [256],[],[0],chipsExtra(["Độ dài: 256 bit"],[0],[0]));
    }
    return ev;
  });
};
M.decisionTree=function(el,ctx){
  var nodes=[{id:"goc",label:"Trời mưa?",x:310,y:45,w:170},
    {id:"gio",label:"Gió mạnh?",x:160,y:150,w:170},{id:"am",label:"Độ ẩm cao?",x:460,y:150,w:190},
    {id:"khong1",label:"Không chơi",x:80,y:265,w:150},{id:"choi1",label:"Chơi",x:250,y:265,w:130},
    {id:"khong2",label:"Không chơi",x:400,y:265,w:150},{id:"choi2",label:"Chơi",x:545,y:265,w:130}];
  var edges=[["goc","gio","Có"],["goc","am","Không"],["gio","khong1","Có"],["gio","choi1","Không"],
    ["am","khong2","Có"],["am","choi2","Không"]];
  var mau=[{ten:"Mưa, gió nhẹ",duong:["goc","gio","choi1"],kq:"Chơi"},
           {ten:"Không mưa, ẩm cao",duong:["goc","am","khong2"],kq:"Không chơi"},
           {ten:"Mưa, gió mạnh",duong:["goc","gio","khong1"],kq:"Không chơi"}];
  mountChoice(el,ctx,mau.map(function(m){return m.ten;}),function(si){
    var m=mau[si],ev=[];
    snapTree(ev,"Hình A — Cây quyết định chơi ngoài trời: mỗi nút trong là một câu hỏi, mỗi lá là một kết luận.",
      nodes,edges,{hi:["goc"],viewBox:"0 0 620 320"});
    snapTree(ev,"Trường hợp <b>"+m.ten+"</b>: trả lời câu hỏi ở gốc rồi đi theo cạnh tương ứng.",
      nodes,edges,{hi:[m.duong[1]],viewBox:"0 0 620 320"});
    snapTree(ev,"Hình Z — Tới lá <b>"+m.kq+"</b> sau hai câu hỏi. Cây học từ dữ liệu chọn câu hỏi chia nhóm tinh khiết nhất ở mỗi nút.",
      nodes,edges,{done:[m.duong[2]],hi:m.duong.slice(0,2),viewBox:"0 0 620 320"});
    return ev;
  });
};

window.ALG_MODELS=M;
})();
