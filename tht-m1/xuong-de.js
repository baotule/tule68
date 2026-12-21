/* Xưởng đề M1: lớp trình bày riêng. Không can thiệp PIN, lịch sử hay xuất đề. */
(() => {
 'use strict';
 const h=document.documentElement, get=id=>document.getElementById(id);
 const nav=document.querySelector('.nav-tabs'), look=get('r-settings'), ruler=get('rv'), a=get('one'), b=get('three');
 if(!nav||!look||!ruler||!a||!b) return;
 const key='m1.workspace.appearance.v1', known=['lite','balanced','full'];
 let profile='balanced', override=false;
 try { const p=JSON.parse(localStorage.getItem(key)||'{}'); if(known.includes(p.profile)) profile=p.profile; override=p.override===true; } catch {}
 const vi={
  settings:'Cài đặt giao diện',close:'Đóng',mode:'Mức hiệu ứng',lite:'Nhẹ',balanced:'Cân bằng',full:'Đầy đủ',fast:'Ưu tiên hiệu năng',
  liteHelp:'Nền đặc, không làm mờ, không chuyển động của chủ đề.',balancedHelp:'Có ánh kính và chuyển động thước, không dùng blur.',fullHelp:'Kính mờ chỉ ở thanh trên và mảng đồ họa đầu màn.',
  fastHelp:'Tích để dùng mức Nhẹ ngay, bỏ tích để quay lại mức đã chọn. Lựa chọn được lưu trên trình duyệt này.',
  banner:'Bảng M1 · Toán và logic',ruler:'Cấu trúc đề',one:'I · Trắc nghiệm',two:'II · Trả lời ngắn',unit:'câu',none:'Chưa chọn câu nào.',
  hint:'Mỗi vạch nhỏ là một câu. Vạch đậm chia hai phần.',every:n=>'Mỗi khoảng nhỏ tương ứng '+n+' câu.',
  titles:['Xưởng soạn đề','Xem đề thi','Hướng dẫn chấm','Ngân hàng câu hỏi','Xem trước mẫu sinh','Lịch sử đề'],
  subs:['Soạn đề nhanh · 15 chuyên đề','Xem bố cục trang giấy trước khi xuất','Xem đáp án và từng bước giải','Tìm, lọc và xem câu hỏi theo chuyên đề','Thử một dạng bài trước khi lưu vào kho','Các đề trên trình duyệt này']
 };
 const en={
  settings:'Appearance settings',close:'Close',mode:'Effects',lite:'Lightweight',balanced:'Balanced',full:'Full',fast:'Prioritize performance',
  liteHelp:'Opaque surfaces, no backdrop blur or theme motion.',balancedHelp:'Reflective surfaces and ruler motion without blur.',fullHelp:'Backdrop blur on the header and artwork only.',
  fastHelp:'Turn on for Lightweight. Turn off to restore the selected level. This setting is saved in this browser.',
  banner:'M1 · Maths and logic',ruler:'Exam structure',one:'I · Multiple choice',two:'II · Short answer',unit:'questions',none:'No questions selected.',
  hint:'Each small tick is one question. The marker divides the two sections.',every:n=>'Each small division represents '+n+' questions.',
  titles:['Exam workspace','Exam paper','Marking guide','Question bank','Generator preview','Exam history'],
  subs:['Quick compose · 15 topics','Preview the paper layout before exporting','See the answers and explanations','Find and filter questions by topic','Try an item before saving it to the bank','Exams saved in this browser']
 };
 const isEnglish=()=>h.lang.toLowerCase().startsWith('en');
 const tr=()=>isEnglish()?en:vi;
 const switches=[get('m-gear'),get('m-gear-welcome')].filter(Boolean);
 function apply(save){
  h.toggleAttribute('data-ruler',true);h.dataset.profile=profile;
  h.toggleAttribute('data-override',override);h.toggleAttribute('data-fast',override||profile==='lite');
  look.querySelectorAll('[name="r-profile"]').forEach(el=>el.checked=el.value===profile);
  get('r-fast').checked=override;
  if(save) try {localStorage.setItem(key,JSON.stringify({profile,override}));} catch {}
 }
 let last='';
 function syncRuler(){
  const eng=isEnglish(), t=tr(), nf=new Intl.NumberFormat(eng?'en':'vi-VN');
  const count=el=>{const n=el.valueAsNumber;return Number.isFinite(n)?Math.max(0,Math.trunc(n)):0;};
  const x=count(a),y=count(b),n=x+y,ratio=n?x/n:0,step=n<=30?1:Math.ceil(n/20);
  const focused=document.activeElement===a?1:document.activeElement===b?2:0;
  const signature=[eng,x,y,focused].join('|');if(signature===last)return;last=signature;
  for(const [id,v] of [['rv-total',n],['rv-max',n],['rv-one',x],['rv-two',y]])get(id).textContent=nf.format(v);
  ruler.toggleAttribute('data-empty',n===0);
  ruler.style.setProperty('--rv-ratio',ratio);
  ruler.style.setProperty('--rv-cut',Math.max(.8,Math.min(99.2,ratio*100))+'%');
  ruler.style.setProperty('--rv-step',n?100*step/n+'%':'100%');
  get('rv-hint').textContent=n===0?t.none:n>30?t.every(nf.format(step)):t.hint;
  ruler.querySelectorAll('.rv-tag').forEach((el,i)=>el.classList.toggle('active',focused===i+1));
  get('rv-title').lastChild.textContent=' '+t.ruler;
  ruler.querySelector('.rv-total').lastChild.textContent=' '+t.unit;
  for(const [i,k] of ['one','two'].entries())ruler.querySelectorAll('.rv-tag')[i].childNodes[1].textContent=' '+t[k]+' ';
 }
 function heading(){
  const t=tr(), i=Array.from(nav.querySelectorAll('button')).findIndex(n=>n.classList.contains('on'));
  const ht=get('m-head-title'), hs=get('m-head-sub');
  if(ht.textContent!==t.titles[i<0?0:i])ht.textContent=t.titles[i<0?0:i];
  if(hs.textContent!==t.subs[i<0?0:i])hs.textContent=t.subs[i<0?0:i];
  syncRuler();
 }
 function localize(){
  const t=tr();
  look.querySelectorAll('[data-look]').forEach(el=>el.textContent=t[el.dataset.look]);
  get('r-close').setAttribute('aria-label',t.close);
  switches.forEach(n=>{n.title=t.settings;n.setAttribute('aria-label',t.settings);});
  const banner=document.querySelector('.m-kicker');if(banner)banner.textContent=t.banner;
  heading();
 }
 look.querySelectorAll('[name="r-profile"]').forEach(n=>n.addEventListener('change',()=>{if(known.includes(n.value)){profile=n.value;apply(true);}}));
 get('r-fast').addEventListener('change',e=>{override=e.target.checked;apply(true);});
 switches.forEach(n=>n.addEventListener('click',()=>{localize();if(!look.open)look.showModal();}));
 get('r-close').addEventListener('click',()=>look.close());
 [a,b].forEach(el=>['input','change','focus','blur'].forEach(evt=>el.addEventListener(evt,syncRuler)));
 // Existing app may reset the same inputs during a tab change or history restore.
 get('app')?.addEventListener('click',()=>requestAnimationFrame(syncRuler));
 new MutationObserver(heading).observe(nav,{subtree:true,attributes:true,attributeFilter:['class']});
 new MutationObserver(localize).observe(h,{attributes:true,attributeFilter:['lang']});
 apply(false);localize();
})();
