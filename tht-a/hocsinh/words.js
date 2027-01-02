(function(root){
'use strict';
const words={
'Vào phòng làm bài':'Join a coding room','Mã phòng':'Room code','Họ tên':'Full name','Lớp':'Class','Vào phòng':'Join room','Hướng dẫn':'Guide','Mở tệp đề':'Open exam file','Dùng tệp đề hoặc đường dẫn thầy gửi.':'Use the exam file or link from your teacher.',
'Đến nội dung':'Skip to content',
'HỘI THI TIN HỌC TRẺ · BẢNG A':'YOUTH INFORMATICS CONTEST · DIVISION A',
'Phòng làm bài':'Coding room','Tin học trẻ Bảng A':'Youth Informatics · Division A',
'Đọc đề, viết Python và xem kết quả chạy ngay trên máy.':'Read the problem, write Python and see results on this computer.',
'01 / KHÔNG TÍNH GIỜ':'01 / UNTIMED','02 / ĐỀ GIÁO VIÊN PHÁT':'02 / FROM YOUR TEACHER',
'Luyện tập':'Practice','Vào thi':'Join a contest','Làm đề mẫu, chạy ví dụ và tự sửa bài.':'Try a sample problem, run the examples and revise your code.',
'Mở link thầy gửi để vào đúng phòng thi.':'Open the link from your teacher to enter the right room.',
'Mở đề mẫu':'Open sample','Em đã có link':'I have a link','Dán link phòng thi của thầy':'Paste your teacher’s room link',
'Mở phòng thi':'Open room','Hoặc':'Or','mở tệp đề JSON thầy phát':'open the JSON exam file from your teacher',
'Tác giả:':'Author:','Chức vụ:':'Role:','Giáo viên Tin học':'Informatics teacher','Mã học sinh':'Student code',
'(không bắt buộc)':'(optional)','Bài luyện tập không tính giờ.':'Practice is untimed.','Chưa đúng':'Not quite','Đúng':'Correct','Lỗi Python':'Python error','Kết quả mong đợi':'Expected output','Kết quả của em':'Your output','Họ tên và lớp chỉ lưu trên máy này và trong tệp bài em tải xuống để gửi thầy.':'Your name and class stay on this device and in the file you download for your teacher.','Mã đề hoặc mã phiên trên phiếu thầy phát':'Exam or room code from your teacher’s sheet',
'Bắt đầu làm bài':'Start coding','Chọn đề khác':'Choose another set','01 Đọc đề':'01 Read','02 Viết mã':'02 Code','03 Chạy thử':'03 Test',
'01 / ĐỀ BÀI':'01 / PROBLEM','02 / TRÌNH SOẠN PYTHON':'02 / PYTHON EDITOR','03 / KẾT QUẢ CHẠY':'03 / RESULTS',
'Tải .py':'Download .py','Chạy ví dụ':'Run examples','Chốt bài':'Submit','Chốt bài làm?':'Submit your work?',
'Tiếp tục làm':'Keep working','Xác nhận chốt':'Submit now','Đã chốt bài':'Submitted','Đã hết giờ làm bài':'Time is up',
'Tải bài làm (.json)':'Download work (.json)','Về màn chào':'Back to start','Về trang Bảng A':'Back to Division A',
'Sau bước này em không sửa được bài trong lần làm hiện tại.':'You cannot edit this attempt after submitting.',
'Chưa chạy. Kết quả chỉ tính trên ví dụ công khai.':'Not run yet. Only public examples are checked.',
'Đề không cung cấp ví dụ để chạy thử.':'This problem does not include any examples to run.',
'Đang chạy ví dụ…':'Running examples…','Đang nạp Python lần đầu…':'Loading Python for the first time…','Không tính giờ':'Untimed',
'Lưu bản nháp trên máy':'Save drafts on this computer','Không lưu được bản nháp. Hãy tải tệp bài.':'Could not save your draft. Download your work.',
'Thời gian còn lại':'Time remaining','Các bài trong đề':'Problems','Vị trí con trỏ':'Cursor position','Phím hỗ trợ':'Editor keys',
'Cỡ chữ mã':'Code font size','Giảm cỡ chữ':'Smaller code font','Tăng cỡ chữ':'Larger code font','Thụt vào':'Indent','Lùi lề':'Outdent','Chèn dấu hai chấm':'Insert a colon',
'Em đã viết mã cho tất cả các bài.':'You wrote code for every problem.',
'Còn 1 phút hoặc ít hơn. Em kiểm tra và chốt bài nhé.':'One minute or less remains. Check and submit your work.',
'Còn tối đa 5 phút. Em nhớ kiểm tra bài nhé.':'Five minutes or less remain. Remember to check your work.',
'Phần soạn thảo đã khóa. Tải bài để gửi cho giáo viên; trang này chưa tự gửi bài lên Drive.':'Editing is locked. Download your work to give to your teacher; it is not sent to Drive automatically.',
'Chủ đề':'Themes','Ngôn ngữ':'Language','Chọn nhanh lớp (hoặc tự gõ bên dưới)':'Quick class picker (or type below)','Chọn nhanh lớp':'Quick class picker','Đề bài':'Problem','Gợi ý & Lưu ý':'Hints & Notes','Lời nhắc làm bài':'Coding reminders','Đọc kỹ dữ liệu vào và kết quả ví dụ trước khi viết mã.':'Read the sample input and output carefully before writing code.','Dùng Chạy ví dụ để kiểm tra trước khi chốt bài.':'Use Run examples to test before finalizing.'
};
const reverse=Object.fromEntries(Object.entries(words).map(([v,e])=>[e,v]));
const key='tht-a1-language';
let lang='vi';try{lang=root.localStorage.getItem(key)==='en'?'en':'vi';}catch(_){}
const excluded='textarea,pre,code,.brand,[data-no-i18n],#question,#schoolNote,#gateTitle,#roomTitle,#filename,#points';
function translate(sub){
  const dictionary=lang==='en'?words:reverse;
  const patch=s=>{const x=s.trim();return dictionary[x]?s.replace(x,dictionary[x]):s;};
  const text=n=>{const p=n.parentElement;if(!p||p.closest(excluded))return;const v=patch(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;};
  if(sub.nodeType===3){text(sub);return;}
  if(sub.nodeType!==1||sub.closest(excluded))return;
  const walk=document.createTreeWalker(sub,NodeFilter.SHOW_TEXT);
  while(walk.nextNode())text(walk.currentNode);
  for(const it of [sub,...sub.querySelectorAll('[aria-label],[title]')])for(const a of ['aria-label','title']){
    const y=it.getAttribute(a);if(y!==null&&patch(y)!==y)it.setAttribute(a,patch(y));
  }
}
let onChange=null;
function refresh(){document.documentElement.lang=lang;translate(document.body);onChange?.();}
function setLang(code){lang=code==='en'?'en':'vi';try{root.localStorage.setItem(key,lang);}catch(_){}refresh();}
function getLang(){return lang;}
function setup(btn,changed){
  onChange=changed||null;
  if(btn)btn.onclick=()=>setLang(lang==='vi'?'en':'vi');
  root.addEventListener('storage',e=>{if(e.key===key){lang=e.newValue==='en'?'en':'vi';refresh();}});
  new MutationObserver(list=>{if(lang!=='en')return;for(const r of list){
    if(r.type==='characterData')translate(r.target);else for(const n of r.addedNodes)translate(n);
  }}).observe(document.body,{childList:true,subtree:true,characterData:true});
  refresh();
}
root.THTStudentWords={setup,setLang,getLang,key};
})(window);
