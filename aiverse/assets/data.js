/* AIVERSE — dữ liệu nút tri thức (100 nút sâu, 10 miền, mỗi miền 10 nút)
   Mỗi nút: code, title, grades, goal, model, scenario,
   predict {q, options, answer, explain}, misconception {wrong, right}, links, slug. */
window.AI_DATA = {
 "domains": [
  {
   "color": "#7c3aed",
   "desc": "AI là gì, khác gì chương trình thường, và AI đang ở đâu quanh em mỗi ngày.",
   "id": 1,
   "name": "AI là gì",
   "nodes": [
    {
     "code": "1.1",
     "goal": "Em hiểu AI là chương trình máy tính học từ ví dụ để nhận biết, dự đoán hoặc gợi ý, thay vì chỉ làm đúng từng lệnh cứng.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "1.2",
      "1.3",
      "1.7"
     ],
     "misconception": {
      "right": "Chỉ chương trình học từ dữ liệu và biết đoán việc chưa gặp mới là AI; nhiều máy tự động chỉ chạy theo lệnh cứng.",
      "wrong": "Cứ máy nào thông minh, tự động cũng là AI."
     },
     "model": "ailaigi",
     "predict": {
      "answer": 1,
      "explain": "AI học từ nhiều ví dụ để tự tìm mẫu và đoán việc mới. Cộng số hay gạt công tắc chỉ là làm đúng lệnh đã định sẵn.",
      "options": [
       "Máy tính cộng 25 + 17 ra 42",
       "Chương trình xem nhiều ảnh rồi tự nhận ra đâu là mèo",
       "Đèn tự tắt khi em gạt công tắc"
      ],
      "q": "Việc nào dưới đây là AI?"
     },
     "scenario": "Điện thoại tự gợi ý video em thích, máy ảnh tự nhận ra khuôn mặt. Những việc ấy có phải AI không?",
     "slug": "ai-la-gi",
     "title": "AI là gì?"
    },
    {
     "code": "1.2",
     "goal": "Em phân biệt được chương trình thường chạy theo luật người viết sẵn với AI tự học quy luật từ ví dụ.",
     "grades": [
      4,
      5
     ],
     "links": [
      "1.1",
      "1.7",
      "4.1"
     ],
     "misconception": {
      "right": "Khác biệt chính là cách học: chương trình thường nhận luật từ người, AI tự tìm mẫu trong dữ liệu ví dụ.",
      "wrong": "AI cũng chỉ là một danh sách lệnh dài hơn chương trình thường."
     },
     "model": "aikhac",
     "predict": {
      "answer": 1,
      "explain": "Chương trình thường chỉ làm đúng luật người viết. AI được học từ nhiều ví dụ nên đoán được cả trường hợp mới, dù đôi khi vẫn sai.",
      "options": [
       "Tự học thêm để đoán đúng",
       "Vẫn áp luật cũ nên dễ đoán sai",
       "Hỏi lại người dùng rồi tự sửa luật"
      ],
      "q": "Khi gặp trường hợp lạ chưa được dặn trước, chương trình thường sẽ thế nào?"
     },
     "scenario": "Một chương trình được dặn 'tai nhọn là mèo'. Gặp chú chó tai nhọn, nó đoán sai ngay. AI học từ ảnh thì sao?",
     "slug": "ai-khac-chuong-trinh-thuong",
     "title": "AI khác chương trình thường"
    },
    {
     "code": "1.3",
     "goal": "Em nhận ra AI đang giúp việc ở nhà, ở trường và trên đường đi học mỗi ngày.",
     "grades": [
      3,
      4
     ],
     "links": [
      "1.1",
      "2.2",
      "2.6"
     ],
     "misconception": {
      "right": "AI ở ngay trong điện thoại, máy ảnh, ứng dụng học tập và nhiều thiết bị quanh em mỗi ngày.",
      "wrong": "AI chỉ có trong phim và trong robot biết đi."
     },
     "model": "aiquanhem",
     "predict": {
      "answer": 1,
      "explain": "Mở khóa bằng khuôn mặt cần AI so sánh ảnh khuôn mặt với dữ liệu đã học. Bàn chải và thước kẻ không có chương trình nào cả.",
      "options": [
       "Bàn chải đánh răng thường",
       "Điện thoại mở khóa khi nhìn thấy khuôn mặt của mẹ",
       "Cây thước kẻ bằng nhựa"
      ],
      "q": "Việc nào có AI giúp sức?"
     },
     "scenario": "Từ lúc thức dậy đến khi đi ngủ, em gặp AI nhiều hơn em tưởng: mở khóa điện thoại, gợi ý bài hát, dịch một từ tiếng Anh.",
     "slug": "ai-quanh-em",
     "title": "AI quanh em mỗi ngày"
    },
    {
     "code": "1.4",
     "goal": "Em hiểu mọi AI hiện nay đều là AI hẹp: rất giỏi một việc, nhưng không tự làm được mọi việc như con người.",
     "grades": [
      5
     ],
     "links": [
      "1.5",
      "1.9",
      "8.9"
     ],
     "misconception": {
      "right": "AI hiện nay là AI hẹp, giỏi từng việc riêng lẻ. AI rộng làm được mọi việc như người vẫn chỉ là ý tưởng trong tương lai.",
      "wrong": "AI ngày nay đã thông minh toàn diện như con người."
     },
     "model": "aihep",
     "predict": {
      "answer": 1,
      "explain": "Mỗi AI hẹp chỉ học một loại việc từ một loại dữ liệu. Giỏi việc này không có nghĩa là biết việc khác.",
      "options": [
       "Nó cũng giỏi luôn vì đã thông minh",
       "Nó không làm được, vì chỉ được học một việc dịch",
       "Nó tự học thêm trong một đêm"
      ],
      "q": "AI dịch tiếng Anh rất giỏi. Đem nó đi nhận diện khuôn mặt thì sao?"
     },
     "scenario": "AI chơi cờ thắng cả kiện tướng, nhưng bảo nó pha một cốc nước cam hay an ủi bạn đang buồn thì nó chịu.",
     "slug": "ai-hep-ai-rong",
     "title": "AI hẹp và AI rộng"
    },
    {
     "code": "1.5",
     "goal": "Em hiểu AI không có cảm xúc, không biết vui buồn thật, dù nó nói chuyện nghe rất giống người.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "1.4",
      "6.9",
      "8.9"
     ],
     "misconception": {
      "right": "Đó chỉ là chữ AI ghép theo mẫu. AI không yêu, không buồn, không nhớ em như một người bạn thật.",
      "wrong": "AI nói 'tôi yêu bạn' nghĩa là nó có tình cảm với em."
     },
     "model": "aikhongnguoi",
     "predict": {
      "answer": 1,
      "explain": "AI học cách con người viết chữ rồi ghép lại cho hợp cảnh. Nó không có cơ thể, không có cảm xúc thật.",
      "options": [
       "AI đang vui thật như con người",
       "AI ghép chữ theo mẫu đã học, không có cảm xúc thật",
       "AI có trái tim nhỏ trong máy"
      ],
      "q": "AI viết 'mình rất vui được gặp bạn'. Điều đó nghĩa là gì?"
     },
     "scenario": "Em hỏi AI 'bạn có buồn không?', nó trả lời 'mình buồn lắm'. Nó có thật sự buồn như em không?",
     "slug": "ai-khong-phai-nguoi",
     "title": "AI không phải người"
    },
    {
     "code": "1.6",
     "goal": "Em nêu được ba nguyên liệu làm nên AI: dữ liệu để học, thuật toán để tìm mẫu và máy tính đủ mạnh để tính toán.",
     "grades": [
      4,
      5
     ],
     "links": [
      "1.7",
      "3.1",
      "4.5"
     ],
     "misconception": {
      "right": "Máy mạnh mà thiếu dữ liệu tốt và thuật toán đúng thì AI vẫn không học được gì.",
      "wrong": "Chỉ cần máy tính thật mạnh là tự nhiên có AI giỏi."
     },
     "model": "banguyenlieu",
     "predict": {
      "answer": 1,
      "explain": "Không có dữ liệu thì AI không có gì để học. Ba nguyên liệu phải đủ cả: dữ liệu, thuật toán và sức mạnh tính toán.",
      "options": [
       "Được, nó tự nghĩ ra kiến thức",
       "Không, vì không có ví dụ nào để học",
       "Được, nhưng học chậm hơn một chút"
      ],
      "q": "AI có thuật toán giỏi và máy tính mạnh nhưng không có dữ liệu. Nó học được không?"
     },
     "scenario": "Muốn dạy AI nhận ra lá bàng trong sân trường, em cần ảnh lá, cách học và một chiếc máy tính. Thiếu một thứ thì sao?",
     "slug": "ba-nguyen-lieu-ai",
     "title": "Ba nguyên liệu của AI"
    },
    {
     "code": "1.7",
     "goal": "Em thấy AI càng được xem nhiều ví dụ đúng và đa dạng thì đoán việc mới càng chính xác.",
     "grades": [
      3,
      4
     ],
     "links": [
      "1.2",
      "3.3",
      "4.3"
     ],
     "misconception": {
      "right": "AI cần nhiều ví dụ đa dạng; ít ví dụ hoặc ví dụ giống hệt nhau làm nó dễ đoán sai.",
      "wrong": "Dạy AI một lần là nó biết hết mọi trường hợp."
     },
     "model": "aihoctuvidu",
     "predict": {
      "answer": 0,
      "explain": "Nhiều ví dụ đa dạng giúp AI tìm ra đặc điểm chung thật của táo và cam, nên gặp quả mới nó đoán đúng hơn.",
      "options": [
       "AI đoán đúng hơn khi gặp quả mới",
       "AI quên hết những quả đã học",
       "AI chỉ nhớ đúng quả cuối cùng"
      ],
      "q": "Cho AI xem thêm nhiều ảnh táo và cam khác nhau, điều gì xảy ra?"
     },
     "scenario": "Dạy AI phân biệt quả táo và quả cam: cho xem 2 quả thì nó hay nhầm, cho xem 200 quả đủ màu đủ dáng thì khác hẳn.",
     "slug": "ai-hoc-tu-vi-du",
     "title": "AI học từ ví dụ"
    },
    {
     "code": "1.8",
     "goal": "Em hiểu AI đưa ra dự đoán kèm mức tin cậy, và dự đoán ấy có thể sai nên cần kiểm chứng.",
     "grades": [
      4,
      5
     ],
     "links": [
      "2.9",
      "9.1",
      "7.3"
     ],
     "misconception": {
      "right": "AI đoán theo dữ liệu đã học nên có thể sai, nhất là khi ảnh mờ hoặc gặp trường hợp lạ. Hãy kiểm chứng trước khi tin.",
      "wrong": "AI đã nói thì phải đúng, vì máy tính không bao giờ sai."
     },
     "model": "aidoan",
     "predict": {
      "answer": 1,
      "explain": "AI luôn đoán theo mẫu đã học và tự ước lượng độ tin cậy. 60% nghĩa là khả năng sai còn khá lớn.",
      "options": [
       "Chắc chắn đó là chó",
       "AI chỉ đoán, vẫn có thể là con vật khác",
       "AI nói dối em"
      ],
      "q": "AI nói 'chắc chắn 60% đây là chó'. Em nên hiểu thế nào?"
     },
     "scenario": "AI nhìn một bức ảnh mờ và nói '80% là mèo'. Nghĩa là vẫn còn 20% nó đoán nhầm.",
     "slug": "ai-doan-khong-chac-chan",
     "title": "AI đoán, không chắc chắn"
    },
    {
     "code": "1.9",
     "goal": "Em kể được vài mốc lớn của AI từ ý tưởng ban đầu đến AI biết trò chuyện ngày nay.",
     "grades": [
      5
     ],
     "links": [
      "1.4",
      "1.6",
      "10.9"
     ],
     "misconception": {
      "right": "Ý tưởng AI bắt đầu từ những năm 1950; gần đây AI mới bùng nổ nhờ dữ liệu lớn và máy tính mạnh.",
      "wrong": "AI mới xuất hiện vài năm gần đây khi có điện thoại thông minh."
     },
     "model": "lichsuai",
     "predict": {
      "answer": 0,
      "explain": "Năm 1956 các nhà khoa học đặt tên 'trí tuệ nhân tạo' cho lĩnh vực này. AI đã có lịch sử hơn 65 năm.",
      "options": [
       "Năm 1956, cách đây hơn 65 năm",
       "Năm 2020, mới vài năm trước",
       "Thời các vua Hùng"
      ],
      "q": "Thuật ngữ 'trí tuệ nhân tạo' ra đời vào khoảng thời gian nào?"
     },
     "scenario": "AI không sinh ra trong một đêm. Nó lớn lên qua hơn 70 năm, có lúc được ca ngợi, có lúc bị lãng quên.",
     "slug": "lich-su-ai",
     "title": "Lịch sử AI thu nhỏ"
    },
    {
     "code": "1.10",
     "goal": "Em biết dùng AI để hỗ trợ học tập mà vẫn là người quyết định, kiểm tra và chịu trách nhiệm.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "1.5",
      "9.4",
      "5.9"
     ],
     "misconception": {
      "right": "Làm hộ khiến em mất cơ hội học và có thể chép cả lỗi sai của AI. Em mới là người làm chủ.",
      "wrong": "Dùng AI làm hộ bài là thông minh và tiết kiệm thời gian."
     },
     "model": "emvaai",
     "predict": {
      "answer": 1,
      "explain": "AI hỗ trợ tốt nhất khi em vẫn tự suy nghĩ, tự làm và kiểm chứng kết quả. Chép hộ thì em không học được gì.",
      "options": [
       "Nhờ AI làm hộ rồi chép nguyên bài",
       "Nhờ AI gợi ý, em tự làm và kiểm tra lại",
       "Không bao giờ đụng vào AI"
      ],
      "q": "Cách dùng AI nào giúp em học giỏi thật?"
     },
     "scenario": "Bài tập khó, AI gợi ý cách làm. Em chép nguyên đáp án hay tự hiểu rồi tự viết lại bằng lời của mình?",
     "slug": "em-va-ai-ai-lam-chu",
     "title": "Em và AI: ai làm chủ?"
    }
   ],
   "slug": "ai-la-gi",
   "status": "sau",
   "tag": "Người bạn máy biết học từ ví dụ"
  },
  {
   "color": "#0891b2",
   "desc": "Máy ảnh, micro và cảm biến biến hình ảnh, âm thanh thành số để AI xử lí.",
   "id": 2,
   "name": "Máy nhìn, máy nghe",
   "nodes": [
    {
     "code": "2.1",
     "goal": "Em hiểu máy ảnh chia hình thành hàng nghìn điểm ảnh nhỏ, mỗi điểm là một con số màu.",
     "grades": [
      3,
      4
     ],
     "links": [
      "2.3",
      "2.10",
      "3.1"
     ],
     "misconception": {
      "right": "Máy chỉ nhận một lưới điểm ảnh kèm số màu, rồi AI mới phân tích các con số ấy để đoán trong ảnh có gì.",
      "wrong": "Máy ảnh nhìn thấy cả bức tranh như mắt người."
     },
     "model": "diemanh",
     "predict": {
      "answer": 0,
      "explain": "Nhiều điểm ảnh nhỏ hơn nghĩa là máy ghi lại được nhiều chi tiết hơn, ảnh rõ nét hơn.",
      "options": [
       "Ảnh càng rõ nét, càng nhiều chi tiết",
       "Ảnh càng mờ đi",
       "Ảnh tự biến thành tranh vẽ"
      ],
      "q": "Ảnh có càng nhiều điểm ảnh thì thế nào?"
     },
     "scenario": "Phóng to một bức ảnh trên điện thoại, em thấy hình vỡ thành những ô vuông màu. Đó là cách máy 'nhìn'.",
     "slug": "may-nhin-bang-diem-anh",
     "title": "Máy nhìn bằng điểm ảnh"
    },
    {
     "code": "2.2",
     "goal": "Em hiểu AI nhận diện khuôn mặt bằng cách đo các đặc điểm trên mặt và so với dữ liệu đã lưu.",
     "grades": [
      4,
      5
     ],
     "links": [
      "1.3",
      "2.9",
      "3.5"
     ],
     "misconception": {
      "right": "Khuôn mặt là dữ liệu cá nhân. Không chia sẻ ảnh rõ mặt và thông tin riêng tư cho người lạ hay ứng dụng lạ.",
      "wrong": "Đăng ảnh khuôn mặt lên mạng là an toàn vì máy không nhớ được."
     },
     "model": "khuonmat",
     "predict": {
      "answer": 1,
      "explain": "AI biến khuôn mặt thành các số đo đặc điểm rồi so sánh với mẫu đã lưu. Khớp đủ nhiều thì coi là cùng một người.",
      "options": [
       "Nó nhớ cảm xúc của người đó",
       "Nó đo khoảng cách mắt, mũi, miệng rồi so với mẫu đã lưu",
       "Nó hỏi tên người đứng trước máy"
      ],
      "q": "AI nhận diện khuôn mặt dựa vào điều gì?"
     },
     "scenario": "Điện thoại của mẹ mở khóa khi mẹ nhìn vào, nhưng em cầm lên thì không mở. Máy phân biệt hai khuôn mặt ra sao?",
     "slug": "nhan-dien-khuon-mat",
     "title": "Nhận diện khuôn mặt"
    },
    {
     "code": "2.3",
     "goal": "Em thấy AI khoanh vùng từng vật trong ảnh và gọi tên kèm mức tin cậy.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "2.1",
      "1.7",
      "4.2"
     ],
     "misconception": {
      "right": "AI chỉ khớp mẫu hình ảnh với nhãn đã học; nó không hiểu công dụng hay ý nghĩa thật của vật.",
      "wrong": "AI hiểu chiếc xe đạp dùng để làm gì như con người."
     },
     "model": "vatthe",
     "predict": {
      "answer": 1,
      "explain": "AI đã học từ rất nhiều ảnh có gắn nhãn. Gặp ảnh mới, nó so mẫu và đoán vật nào giống nhất.",
      "options": [
       "Nó chạm vào vật để cảm nhận",
       "Nó so mẫu điểm ảnh với những vật đã học từ nhiều ảnh",
       "Nó đọc chữ viết trên vật"
      ],
      "q": "AI gọi tên vật trong ảnh bằng cách nào?"
     },
     "scenario": "Chụp ảnh sân trường, ứng dụng tự khoanh chiếc xe đạp, cái cây, quả bóng và gọi tên từng thứ.",
     "slug": "nhan-dien-vat-the",
     "title": "Nhận diện vật thể"
    },
    {
     "code": "2.4",
     "goal": "Em hiểu OCR biến chữ trong ảnh thành chữ gõ được, và chữ mờ hay nghiêng làm máy đọc sai.",
     "grades": [
      4,
      5
     ],
     "links": [
      "2.1",
      "2.7",
      "1.8"
     ],
     "misconception": {
      "right": "OCR chỉ nhận dạng hình dạng chữ rồi chép lại; nó không hiểu bài viết nói gì, và em vẫn phải kiểm tra lại.",
      "wrong": "OCR đọc và hiểu nội dung như người đọc sách."
     },
     "model": "ocr",
     "predict": {
      "answer": 1,
      "explain": "OCR khớp hình dạng chữ trong ảnh với mẫu chữ đã học. Ảnh mờ, nghiêng hay chữ viết tay lạ làm nó khớp sai.",
      "options": [
       "Vẫn đọc đúng hết",
       "Đọc sai nhiều chữ, cần chụp lại rõ hơn",
       "Tự sửa thành bài văn hay hơn"
      ],
      "q": "Ảnh chụp trang sách bị mờ và nghiêng, OCR sẽ ra sao?"
     },
     "scenario": "Chụp trang sách rồi máy tự chép thành văn bản để em sửa. Chữ viết tay nguệch ngoạc thì máy đọc thế nào?",
     "slug": "doc-chu-trong-anh",
     "title": "Đọc chữ trong ảnh (OCR)"
    },
    {
     "code": "2.5",
     "goal": "Em hiểu micro biến tiếng nói thành sóng số, AI nghe mẫu âm rồi đoán thành chữ.",
     "grades": [
      3,
      4
     ],
     "links": [
      "2.6",
      "2.8",
      "1.5"
     ],
     "misconception": {
      "right": "Máy biến âm thanh thành số rồi đoán chữ theo mẫu; nó không hiểu ý em như con người.",
      "wrong": "Máy nghe và hiểu lời em như một người bạn."
     },
     "model": "giongnoi",
     "predict": {
      "answer": 1,
      "explain": "AI đoán chữ từ mẫu sóng âm. Tiếng ồn làm sóng bị nhiễu, mẫu không còn giống lúc học nên đoán sai.",
      "options": [
       "Máy sợ tiếng ồn",
       "Tiếng ồn trộn vào sóng âm, mẫu âm bị méo nên AI đoán sai chữ",
       "Micro tự tắt khi có tiếng ồn"
      ],
      "q": "Vì sao máy nghe nhầm khi xung quanh ồn?"
     },
     "scenario": "Em nói 'mở bài hát' và điện thoại hiểu ngay. Nhưng sân trường ồn ào, máy nghe nhầm thành câu khác.",
     "slug": "may-nghe-giong-noi",
     "title": "Máy nghe giọng nói"
    },
    {
     "code": "2.6",
     "goal": "Em nắm được ba bước của trợ lí giọng nói: nghe thành chữ, đoán ý định, rồi thực hiện việc.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "2.5",
      "5.2",
      "1.3"
     ],
     "misconception": {
      "right": "Đó là chương trình AI nghe, đoán ý và ghép câu trả lời; không có người nào trong máy cả.",
      "wrong": "Trợ lí giọng nói là người thật ngồi trong máy trả lời em."
     },
     "model": "troli",
     "predict": {
      "answer": 1,
      "explain": "Trợ lí đoán ý định từ lời nói. Nói mơ hồ thì nó không biết 'cái đó' là gì, em cần nói rõ việc muốn làm.",
      "options": [
       "Trợ lí tự biết em muốn gì",
       "Trợ lí không đoán được ý vì câu lệnh mơ hồ",
       "Trợ lí giận và tắt máy"
      ],
      "q": "Em nói 'cái đó, làm đi' với trợ lí giọng nói. Điều gì xảy ra?"
     },
     "scenario": "Em nói 'nhắc mình học bài lúc 7 giờ tối'. Trợ lí nghe, hiểu ý và đặt lời nhắc giúp em.",
     "slug": "tro-li-giong-noi",
     "title": "Trợ lí giọng nói"
    },
    {
     "code": "2.7",
     "goal": "Em hiểu AI dịch theo cả câu và ngữ cảnh, nhưng vẫn có thể dịch sai thành ngữ và câu hai nghĩa.",
     "grades": [
      4,
      5
     ],
     "links": [
      "2.4",
      "1.8",
      "4.9"
     ],
     "misconception": {
      "right": "Dịch máy là dự đoán; em cần đọc lại, đối chiếu và sửa những chỗ nghe không tự nhiên.",
      "wrong": "Bản dịch của máy luôn đúng, cứ chép vào bài là xong."
     },
     "model": "dichmay",
     "predict": {
      "answer": 1,
      "explain": "AI dịch học từ hàng triệu cặp câu nên xét cả ngữ cảnh, nhưng câu hai nghĩa hay thành ngữ vẫn làm nó đoán sai.",
      "options": [
       "Vì máy lười tra từ điển",
       "Vì nghĩa của câu phụ thuộc ngữ cảnh, không chỉ từng chữ riêng lẻ",
       "Vì tiếng Việt không dịch được"
      ],
      "q": "Vì sao dịch máy đôi khi sai dù từng chữ đều đúng?"
     },
     "scenario": "Dịch từng chữ 'con mèo đang ngủ' thì dễ, nhưng 'học bài chăm chỉ' hay câu đùa thì máy hay dịch ngô nghê.",
     "slug": "dich-may",
     "title": "Dịch máy"
    },
    {
     "code": "2.8",
     "goal": "Em nhận biết cảm biến ánh sáng, nhiệt độ, chuyển động biến thế giới thật thành số cho máy xử lí.",
     "grades": [
      3,
      4
     ],
     "links": [
      "2.1",
      "8.2",
      "3.1"
     ],
     "misconception": {
      "right": "Cảm biến chỉ đo và gửi số; chương trình hoặc AI mới là phần ra quyết định.",
      "wrong": "Cảm biến tự suy nghĩ và quyết định mọi việc."
     },
     "model": "cambien",
     "predict": {
      "answer": 1,
      "explain": "Cảm biến đo một đại lượng thật rồi biến thành số. Máy đọc số ấy và quyết định bật hay tắt đèn.",
      "options": [
       "Tạo ra ánh sáng cho đèn",
       "Đo độ sáng và gửi con số về cho máy",
       "Chụp ảnh bầu trời"
      ],
      "q": "Cảm biến ánh sáng làm nhiệm vụ gì?"
     },
     "scenario": "Đèn sân trường tự bật khi trời tối, quạt tự quay khi phòng nóng. Ai báo cho máy biết trời tối hay phòng nóng?",
     "slug": "cam-bien-quanh-ta",
     "title": "Cảm biến quanh ta"
    },
    {
     "code": "2.9",
     "goal": "Em hiểu máy nhìn nhầm khi ảnh mờ, bị che khuất hoặc vật lạ chưa từng học, nên phải kiểm chứng.",
     "grades": [
      4,
      5
     ],
     "links": [
      "1.8",
      "2.3",
      "9.1"
     ],
     "misconception": {
      "right": "Nhìn nhầm là bản chất của việc đoán theo mẫu. AI tốt đến đâu cũng có lúc sai, con người phải kiểm chứng.",
      "wrong": "Máy nhìn nhầm là do máy hỏng, sửa xong sẽ không bao giờ nhầm nữa."
     },
     "model": "nhinnham",
     "predict": {
      "answer": 1,
      "explain": "Ảnh mờ, bị che khuất hoặc vật lạ khiến mẫu điểm ảnh khác xa lúc học, AI đoán sai dễ dàng.",
      "options": [
       "Ảnh rõ, vật quen thuộc, đủ sáng",
       "Ảnh mờ, vật bị che một nửa và chưa từng học",
       "Ảnh chụp ban ngày ngoài sân"
      ],
      "q": "Trường hợp nào làm AI dễ nhìn nhầm nhất?"
     },
     "scenario": "AI nhìn chiếc bánh chưng gói lá xanh và đoán là... một chiếc hộp quà. Vì sao nó nhầm như vậy?",
     "slug": "khi-may-nhin-nham",
     "title": "Khi máy nhìn nhầm"
    },
    {
     "code": "2.10",
     "goal": "Em so sánh được điểm mạnh của mắt người và mắt máy để biết việc nào nên nhờ máy, việc nào người làm tốt hơn.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "2.1",
      "1.5",
      "1.10"
     ],
     "misconception": {
      "right": "Mỗi bên mạnh một kiểu: máy nhanh và bền, người hiểu ý nghĩa và cảm xúc. Kết hợp cả hai mới tốt nhất.",
      "wrong": "Mắt máy tốt hơn mắt người ở mọi việc nên người không cần nhìn nữa."
     },
     "model": "matnguoimay",
     "predict": {
      "answer": 1,
      "explain": "Con người hiểu cảm xúc, hoàn cảnh và ý nghĩa. Máy mạnh ở tốc độ và đếm số, nhưng không hiểu thật.",
      "options": [
       "Đếm 10.000 bức ảnh trong một phút",
       "Nhận ra bạn thân đang buồn qua nét mặt và hoàn cảnh",
       "Đo độ sáng chính xác từng con số"
      ],
      "q": "Việc nào mắt người làm tốt hơn mắt máy?"
     },
     "scenario": "Máy đếm nghìn bức ảnh trong chớp mắt, nhưng nhìn mặt bạn là biết bạn đang buồn thì em giỏi hơn máy.",
     "slug": "mat-nguoi-mat-may",
     "title": "Mắt người và mắt máy"
    }
   ],
   "slug": "may-nhin-may-nghe",
   "status": "sau",
   "tag": "AI cảm nhận thế giới bằng dữ liệu"
  },
  {
   "color": "#059669",
   "desc": "Dữ liệu là gì, gắn nhãn ra sao, và vì sao dữ liệu xấu làm AI học sai.",
   "id": 3,
   "name": "Dữ liệu nuôi AI",
   "nodes": [
    {
     "code": "3.1",
     "goal": "Hiểu dữ liệu là thông tin được ghi lại để máy tính lưu trữ và xử lí.",
     "grades": [
      3,
      4
     ],
     "links": [
      "3.6",
      "3.2",
      "1.6"
     ],
     "misconception": {
      "right": "Dữ liệu còn là chữ, ảnh, âm thanh, video — miễn là thông tin đã được ghi lại.",
      "wrong": "Dữ liệu chỉ là những con số trên máy tính."
     },
     "model": "dulieulagi",
     "predict": {
      "answer": 1,
      "explain": "Ảnh đã lưu là thông tin được ghi lại, máy tính đọc được. Mùi và ý nghĩ chưa được ghi lại thì chưa thành dữ liệu.",
      "options": [
       "Mùi thơm của bát phở em ngửi thấy",
       "Ảnh chụp lớp em lưu trong máy tính",
       "Ý nghĩ em chưa nói ra"
      ],
      "q": "Cái nào sau đây là dữ liệu?"
     },
     "scenario": "Sổ điểm danh, ảnh chụp cả lớp, điểm kiểm tra ghi trong sổ: tất cả đều là thông tin được ghi lại. AI học từ những thông tin như thế.",
     "slug": "du-lieu-la-gi",
     "title": "Dữ liệu là gì?"
    },
    {
     "code": "3.2",
     "goal": "Hiểu gắn nhãn là ghi đáp án đúng cho từng ví dụ để AI học theo.",
     "grades": [
      4,
      5
     ],
     "links": [
      "3.1",
      "4.3",
      "3.4"
     ],
     "misconception": {
      "right": "Nhiều AI học từ ví dụ đã gắn nhãn; con người phải ghi đáp án đúng cho từng ví dụ.",
      "wrong": "AI tự biết đáp án đúng, không cần ai gắn nhãn."
     },
     "model": "gannhan",
     "predict": {
      "answer": 2,
      "explain": "AI tin nhãn em đưa. Nhãn sai nhiều thì AI học quy luật sai và đoán sai theo.",
      "options": [
       "AI tự biết nhãn sai và sửa lại",
       "Không sao, AI chỉ nhìn ảnh chứ không đọc nhãn",
       "AI học sai và có thể gọi mèo là chó"
      ],
      "q": "Em gắn nhãn \"chó\" nhầm cho nhiều ảnh mèo rồi dạy AI. Điều gì xảy ra?"
     },
     "scenario": "Muốn dạy AI nhận ra mèo, em đưa ảnh và ghi kèm chữ \"mèo\" cho từng ảnh. Chữ ghi kèm đó gọi là nhãn.",
     "slug": "gan-nhan-du-lieu",
     "title": "Gắn nhãn dữ liệu"
    },
    {
     "code": "3.3",
     "goal": "Hiểu dữ liệu cần đủ nhiều và đa dạng để AI nhận ra trường hợp mới.",
     "grades": [
      4,
      5
     ],
     "links": [
      "3.9",
      "4.3",
      "3.10"
     ],
     "misconception": {
      "right": "Nhiều mà giống hệt nhau vẫn thiếu; dữ liệu cần đa dạng về góc nhìn, ánh sáng, màu sắc và hoàn cảnh.",
      "wrong": "Cứ thật nhiều dữ liệu là AI sẽ giỏi."
     },
     "model": "dadang",
     "predict": {
      "answer": 0,
      "explain": "Ảnh đa dạng giúp AI học đặc điểm chung của xe đạp, không học thuộc một chiếc xe hay một góc chụp.",
      "options": [
       "200 ảnh nhiều loại xe, nhiều màu, nhiều góc chụp",
       "200 ảnh cùng một chiếc xe, cùng một góc chụp",
       "20 ảnh xe đạp vẽ trong sách"
      ],
      "q": "Bộ ảnh nào dạy AI nhận diện xe đạp tốt hơn?"
     },
     "scenario": "Em chụp 100 ảnh hoa phượng, nhưng tất cả đều chụp buổi trưa nắng, cùng một góc. Ngày mưa, AI có thể không nhận ra cây phượng nữa.",
     "slug": "du-lieu-nhieu-da-dang",
     "title": "Dữ liệu nhiều và đa dạng"
    },
    {
     "code": "3.4",
     "goal": "Phân biệt dữ liệu sạch với dữ liệu bẩn và hiểu dữ liệu bẩn làm AI học sai.",
     "grades": [
      4,
      5
     ],
     "links": [
      "3.2",
      "3.10",
      "4.6"
     ],
     "misconception": {
      "right": "Dữ liệu bẩn là dữ liệu sai, mờ, trùng lặp hoặc thiếu; phải kiểm tra và lọc bằng cách xem lại từng phần.",
      "wrong": "Dữ liệu bẩn là dữ liệu bị dính bụi, lau màn hình là sạch."
     },
     "model": "dulieuban",
     "predict": {
      "answer": 1,
      "explain": "Ảnh mờ và nhãn sai khiến AI học quy luật sai. Ảnh đa dạng góc chụp lại là dữ liệu tốt.",
      "options": [
       "Ảnh rõ nét, gắn nhãn đúng",
       "Ảnh mờ, nhãn ghi sai tên con vật",
       "Ảnh chụp ở nhiều góc khác nhau"
      ],
      "q": "Cái nào là dữ liệu bẩn?"
     },
     "scenario": "Trong kho ảnh dạy AI có ảnh mờ, ảnh trùng nhau nhiều lần và ảnh gắn nhãn sai. Đó là dữ liệu bẩn, cần lọc bỏ trước khi dạy.",
     "slug": "du-lieu-sach-du-lieu-ban",
     "title": "Dữ liệu sạch và dữ liệu bẩn"
    },
    {
     "code": "3.5",
     "goal": "Biết dữ liệu cá nhân nào cần giữ riêng và không chia sẻ cho người lạ hay AI.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "5.9",
      "7.6",
      "9.5"
     ],
     "misconception": {
      "right": "Thông tin gửi đi có thể bị lưu lại và lộ ra; dữ liệu cá nhân nhạy cảm không đưa cho AI hay người lạ.",
      "wrong": "AI là máy nên đưa thông tin gì cho AI cũng an toàn."
     },
     "model": "dulieucanhan",
     "predict": {
      "answer": 2,
      "explain": "Địa chỉ nhà và mật khẩu là dữ liệu cá nhân nhạy cảm. Lộ ra ngoài, người xấu có thể tìm đến nhà hoặc vào tài khoản của em.",
      "options": [
       "Món ăn em thích nhất",
       "Màu sắc em yêu thích",
       "Địa chỉ nhà và mật khẩu của em"
      ],
      "q": "Thông tin nào em tuyệt đối không gửi cho người lạ trên mạng?"
     },
     "scenario": "Họ tên, địa chỉ nhà, số điện thoại của bố mẹ, mật khẩu: đó là dữ liệu cá nhân của em. Người lạ biết được có thể dùng vào việc xấu.",
     "slug": "du-lieu-ca-nhan",
     "title": "Dữ liệu cá nhân của em"
    },
    {
     "code": "3.6",
     "goal": "Biết tổ chức dữ liệu thành bảng có hàng và cột rõ ràng.",
     "grades": [
      3,
      4
     ],
     "links": [
      "3.1",
      "3.7",
      "3.2"
     ],
     "misconception": {
      "right": "Dữ liệu xếp thành hàng, cột rõ ràng thì người và máy mới đếm, lọc và học được chính xác.",
      "wrong": "Ghi dữ liệu thế nào cũng được, máy tính tự hiểu hết."
     },
     "model": "bangdulieu",
     "predict": {
      "answer": 0,
      "explain": "Mỗi hàng là một đối tượng, ví dụ một bạn; mỗi cột là một loại thông tin về đối tượng đó.",
      "options": [
       "Thông tin của một bạn",
       "Tên của tất cả các môn học",
       "Tiêu đề của bảng"
      ],
      "q": "Trong bảng khảo sát của lớp, mỗi hàng thường ghi gì?"
     },
     "scenario": "Lớp em khảo sát môn học yêu thích. Mỗi bạn là một hàng, mỗi thông tin như tên, môn thích là một cột. Bảng gọn gàng giúp đếm và so sánh dễ dàng.",
     "slug": "bang-du-lieu-dau-tien",
     "title": "Bảng dữ liệu đầu tiên"
    },
    {
     "code": "3.7",
     "goal": "Biết đếm dữ liệu và vẽ biểu đồ cột để nhìn ra điều nổi bật.",
     "grades": [
      3,
      4
     ],
     "links": [
      "3.6",
      "4.8",
      "3.3"
     ],
     "misconception": {
      "right": "Biểu đồ biến con số thành hình ảnh để mắt người và AI nhận ra mẫu, xu hướng và chỗ bất thường.",
      "wrong": "Biểu đồ chỉ để trang trí cho đẹp."
     },
     "model": "bieudo",
     "predict": {
      "answer": 0,
      "explain": "Độ cao của cột cho thấy số lượng; so sánh các cột là thấy ngay nhóm đông nhất và ít nhất.",
      "options": [
       "Nhóm nào nhiều nhất, nhóm nào ít nhất",
       "Tên của từng bạn trong lớp",
       "Ngày mai trời có mưa không"
      ],
      "q": "Biểu đồ cột giúp em thấy điều gì nhanh nhất?"
     },
     "scenario": "Đếm số bạn chọn từng câu lạc bộ rồi vẽ cột: cột nào cao nhất là câu lạc bộ được chọn nhiều nhất. AI cũng bắt đầu bằng việc đếm như thế.",
     "slug": "dem-va-bieu-do",
     "title": "Đếm và biểu đồ dữ liệu"
    },
    {
     "code": "3.8",
     "goal": "Hiểu vì sao phải chia dữ liệu thành phần để học và phần để kiểm tra riêng.",
     "grades": [
      5
     ],
     "links": [
      "4.10",
      "4.7",
      "3.2"
     ],
     "misconception": {
      "right": "Phải kiểm tra bằng dữ liệu mới; đúng ở đó mới chứng tỏ AI học được quy luật chung.",
      "wrong": "AI đúng hết bài đã học nghĩa là AI đã giỏi thật."
     },
     "model": "huanluyenkiemtra",
     "predict": {
      "answer": 0,
      "explain": "Kiểm tra bằng bài đã học thuộc chỉ đo trí nhớ. Muốn biết AI hiểu thật, phải thử bằng dữ liệu mới chưa từng thấy.",
      "options": [
       "Vì AI sẽ học thuộc đáp án và điểm cao giả tạo",
       "Vì dữ liệu học quá ít",
       "Vì máy tính không đọc lại được dữ liệu cũ"
      ],
      "q": "Vì sao không kiểm tra AI bằng chính dữ liệu nó đã học?"
     },
     "scenario": "Giống như ôn bài: em học bằng bài tập đã có đáp án, rồi làm bài kiểm tra mới chưa từng thấy. AI cũng cần phần dữ liệu kiểm tra riêng như vậy.",
     "slug": "du-lieu-huan-luyen-kiem-tra",
     "title": "Dữ liệu huấn luyện và kiểm tra"
    },
    {
     "code": "3.9",
     "goal": "Hiểu dữ liệu lệch làm AI đối xử không đều với các nhóm khác nhau.",
     "grades": [
      4,
      5
     ],
     "links": [
      "4.3",
      "3.3",
      "9.2"
     ],
     "misconception": {
      "right": "AI có thể thiên kiến nếu dữ liệu lệch; con người phải kiểm tra và bổ sung dữ liệu cho đủ các nhóm.",
      "wrong": "AI là máy nên luôn công bằng tuyệt đối."
     },
     "model": "thienkien",
     "predict": {
      "answer": 1,
      "explain": "AI học từ dữ liệu được đưa. Dữ liệu thiếu nhóm nào thì AI kém với nhóm đó, gây kết quả không công bằng.",
      "options": [
       "AI có cảm xúc và ghét một nhóm người",
       "Dữ liệu dạy AI bị lệch, thiếu một nhóm nào đó",
       "Máy tính chạy quá chậm"
      ],
      "q": "AI thiên kiến thường do đâu?"
     },
     "scenario": "AI nhận diện giọng nói chỉ học giọng của một vùng. Bạn nói giọng vùng khác, AI nghe sai nhiều hơn. AI không ghét ai, nó chỉ thiếu dữ liệu của nhóm đó.",
     "slug": "thien-kien-tu-du-lieu",
     "title": "Thiên kiến từ dữ liệu"
    },
    {
     "code": "3.10",
     "goal": "Tổng kết cách chuẩn bị dữ liệu tốt: đủ, đa dạng, nhãn đúng, sạch và an toàn.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "3.3",
      "3.4",
      "4.1"
     ],
     "misconception": {
      "right": "AI giỏi hay dở phụ thuộc rất nhiều vào dữ liệu con người chuẩn bị cho nó.",
      "wrong": "Chỉ cần AI thông minh sẵn, dữ liệu thế nào cũng được."
     },
     "model": "nuoiai",
     "predict": {
      "answer": 2,
      "explain": "Dữ liệu đa dạng, nhãn đúng và sạch giúp AI học quy luật thật. Ảnh giống hệt nhau thì thiếu đa dạng, còn địa chỉ nhà là dữ liệu cá nhân phải giữ riêng.",
      "options": [
       "Đưa thật nhiều ảnh giống hệt nhau",
       "Đưa ảnh kèm địa chỉ nhà của em",
       "Đưa ảnh đa dạng, nhãn đúng, đã lọc ảnh sai"
      ],
      "q": "Việc nào giúp AI học tốt nhất?"
     },
     "scenario": "Nuôi AI giống chăm cây: dữ liệu là nước và ánh sáng. Dữ liệu tốt, đủ và sạch thì AI lớn lên giỏi; dữ liệu bẩn, lệch thì AI học sai.",
     "slug": "nuoi-ai-du-lieu-tot",
     "title": "Nuôi AI bằng dữ liệu tốt"
    }
   ],
   "slug": "du-lieu-nuoi-ai",
   "status": "sau",
   "tag": "AI ăn dữ liệu, lớn lên nhờ ví dụ tốt"
  },
  {
   "color": "#d97706",
   "desc": "Máy học tìm mẫu trong dữ liệu, tự điều chỉnh khi đoán sai và ngày càng giỏi hơn.",
   "id": 4,
   "name": "Máy học như thế nào",
   "nodes": [
    {
     "code": "4.1",
     "goal": "Hiểu máy học tìm quy luật từ nhiều ví dụ thay vì chờ người viết sẵn mọi luật.",
     "grades": [
      3,
      4
     ],
     "links": [
      "1.7",
      "3.2",
      "4.6"
     ],
     "misconception": {
      "right": "Với máy học, con người đưa ví dụ và cách học; quy luật cụ thể do máy tự tìm trong dữ liệu.",
      "wrong": "Người lập trình viết sẵn mọi quy luật cho AI."
     },
     "model": "hoctuvidu",
     "predict": {
      "answer": 0,
      "explain": "Chương trình thường làm theo luật người viết sẵn. Máy học tự rút quy luật từ ví dụ, nên dữ liệu tốt rất quan trọng.",
      "options": [
       "Máy học tự tìm quy luật từ ví dụ",
       "Máy học không cần dữ liệu",
       "Máy học luôn đúng tuyệt đối"
      ],
      "q": "Máy học khác chương trình thường ở điểm nào?"
     },
     "scenario": "Em xem nhiều ảnh mèo rồi tự nhận ra mèo mới. Máy học cũng vậy: xem nhiều ví dụ đã gắn nhãn rồi tự tìm điểm chung.",
     "slug": "hoc-tu-vi-du",
     "title": "Học từ ví dụ"
    },
    {
     "code": "4.2",
     "goal": "Hiểu phân loại là việc AI xếp một vật vào nhóm phù hợp nhất kèm mức tin cậy.",
     "grades": [
      3,
      4
     ],
     "links": [
      "4.3",
      "1.8",
      "4.10"
     ],
     "misconception": {
      "right": "AI chỉ đoán nhóm giống nhất theo dữ liệu đã học; kết quả luôn kèm mức không chắc chắn.",
      "wrong": "AI phân loại là biết chắc đáp án đúng."
     },
     "model": "phanloai",
     "predict": {
      "answer": 1,
      "explain": "AI đoán theo xác suất. Nhóm có phần trăm cao nhất là lựa chọn của AI, nhưng vẫn còn khả năng sai.",
      "options": [
       "AI chắc chắn đây là táo",
       "AI thấy giống táo nhất nhưng vẫn có thể sai",
       "Quả này là ba loại cùng lúc"
      ],
      "q": "AI nói: \"70% là táo, 20% là cam, 10% là chuối\". Điều đó nghĩa là gì?"
     },
     "scenario": "AI nhìn một quả và đoán: táo, cam hay chuối? Nó không chắc tuyệt đối mà cho mỗi nhóm một mức khả năng.",
     "slug": "phan-loai-xep-nhom",
     "title": "Phân loại: xếp vào nhóm"
    },
    {
     "code": "4.3",
     "goal": "Tự dạy AI bằng hai bộ dữ liệu khác nhau và thấy dữ liệu lệch gây thiên kiến.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "3.9",
      "3.3",
      "4.2"
     ],
     "misconception": {
      "right": "AI sai vì dữ liệu dạy bị lệch; đổi sang dữ liệu cân bằng, đủ màu cho cả hai loài, AI học đúng đặc điểm của loài.",
      "wrong": "AI sai vì AI kém thông minh sẵn."
     },
     "model": "meocho",
     "predict": {
      "answer": 0,
      "explain": "Trong dữ liệu lệch, màu lông trùng khớp với loài nên AI học quy luật tắt theo màu. Gặp mèo đen hay chó cam, AI đoán sai.",
      "options": [
       "Cứ màu cam là mèo, màu khác là chó",
       "Mèo và chó đều biết bay",
       "AI sẽ từ chối học"
      ],
      "q": "Nếu chỉ dạy AI bằng ảnh mèo cam và chó đen, trắng, xám, AI dễ học nhầm điều gì?"
     },
     "scenario": "Em là người dạy AI phân biệt mèo và chó. Chọn bộ dữ liệu, dạy AI học, rồi kiểm tra bằng 6 ảnh mới để xem AI đoán đúng mấy ảnh.",
     "slug": "day-ai-meo-cho",
     "title": "Dạy AI phân biệt mèo và chó"
    },
    {
     "code": "4.4",
     "goal": "Hiểu hồi quy là dự đoán một con số, khác với phân loại xếp vào nhóm.",
     "grades": [
      5
     ],
     "links": [
      "4.2",
      "3.7",
      "1.8"
     ],
     "misconception": {
      "right": "Đó là con số ước lượng theo mẫu đã học; thực tế có thể lệch, càng xa dữ liệu đã học càng dễ sai.",
      "wrong": "AI dự đoán số thì con số đó chắc chắn đúng."
     },
     "model": "hoiquy",
     "predict": {
      "answer": 2,
      "explain": "Nhiệt độ là con số liên tục nên thuộc hồi quy. Mèo hay chó, rác hay thật là xếp vào nhóm, thuộc phân loại.",
      "options": [
       "Đoán ảnh này là mèo hay chó",
       "Đoán thư này là thư rác hay thư thật",
       "Đoán ngày mai nhiệt độ khoảng bao nhiêu độ"
      ],
      "q": "Việc nào là dự đoán số (hồi quy)?"
     },
     "scenario": "Cây đậu cao thêm mỗi ngày. Từ số ngày và lượng nắng, AI dự đoán chiều cao của cây vào ngày tới — đáp án là một con số.",
     "slug": "du-doan-so-hoi-quy",
     "title": "Dự đoán số: hồi quy"
    },
    {
     "code": "4.5",
     "goal": "Hiểu mạng nơ-ron gồm nhiều đơn vị nhỏ nối nhau, mỗi mối nối có mức quan trọng riêng.",
     "grades": [
      5
     ],
     "links": [
      "4.6",
      "4.2",
      "1.6"
     ],
     "misconception": {
      "right": "Đó là mô hình toán học lấy cảm hứng từ não; nó chỉ cộng, nhân các con số chứ không suy nghĩ như người.",
      "wrong": "Mạng nơ-ron là bộ não thật thu nhỏ trong máy."
     },
     "model": "noron",
     "predict": {
      "answer": 1,
      "explain": "Trọng số lớn nghĩa là dấu hiệu đó ảnh hưởng mạnh tới kết quả. Khi học, mạng tự điều chỉnh các trọng số này.",
      "options": [
       "Cân nặng của máy tính",
       "Mức quan trọng của một dấu hiệu khi quyết định",
       "Số lượng ảnh đã học"
      ],
      "q": "Trong mạng nơ-ron, \"trọng số\" cho biết điều gì?"
     },
     "scenario": "Tai nhọn, râu dài, mõm ngắn: mỗi dấu hiệu góp một phần vào quyết định \"đây là mèo\". Mạng nơ-ron cộng các phần đó lại rồi mới đoán.",
     "slug": "mang-no-ron-thu-nho",
     "title": "Mạng nơ-ron thu nhỏ"
    },
    {
     "code": "4.6",
     "goal": "Hiểu huấn luyện là quá trình AI đoán, đo lỗi, rồi điều chỉnh để lần sau sai ít hơn.",
     "grades": [
      4,
      5
     ],
     "links": [
      "4.5",
      "4.7",
      "3.8"
     ],
     "misconception": {
      "right": "AI cần nhiều vòng thử — sai — sửa trên nhiều ví dụ; tiến bộ đến từ từng lần điều chỉnh nhỏ.",
      "wrong": "AI học một lần là giỏi ngay."
     },
     "model": "thusaisua",
     "predict": {
      "answer": 2,
      "explain": "AI đo mức sai rồi chỉnh các trọng số một chút. Lặp lại nhiều vòng, lỗi giảm dần và AI đoán đúng hơn.",
      "options": [
       "Tắt máy và bỏ cuộc",
       "Đổi đáp án đúng cho khớp với mình",
       "Điều chỉnh một chút để giảm lỗi ở lần sau"
      ],
      "q": "Khi huấn luyện, AI làm gì sau mỗi lần đoán sai?"
     },
     "scenario": "Giống em chăm một chậu cây: tưới nước, xem đất khô hay ẩm, chỉnh lượng nước, hôm sau kiểm tra lại. AI huấn luyện cũng lặp vòng thử — sai — sửa như thế.",
     "slug": "huan-luyen-thu-sai-sua",
     "title": "Huấn luyện: thử, sai, sửa"
    },
    {
     "code": "4.7",
     "goal": "Hiểu học quá thuộc là thuộc lòng ví dụ cũ nhưng kém khi gặp trường hợp mới.",
     "grades": [
      5
     ],
     "links": [
      "3.8",
      "4.6",
      "4.10"
     ],
     "misconception": {
      "right": "Học quá lâu trên dữ liệu hạn chế làm AI thuộc lòng chi tiết vụn vặt và kém đi với trường hợp mới.",
      "wrong": "Huấn luyện càng lâu AI càng giỏi, không có giới hạn."
     },
     "model": "quathuoc",
     "predict": {
      "answer": 0,
      "explain": "Thuộc lòng ví dụ cũ mà không nắm quy luật chung thì gặp dữ liệu mới sẽ sai. Đó là học quá thuộc.",
      "options": [
       "Đúng hết bài đã học nhưng sai nhiều bài mới",
       "Đúng cả bài cũ lẫn bài mới",
       "Học rất nhanh ngay từ đầu"
      ],
      "q": "Dấu hiệu nào cho thấy AI học quá thuộc?"
     },
     "scenario": "Bạn học thuộc lòng từng bài tập trong sách nhưng gặp bài đổi số là bí. AI học quá lâu trên ít dữ liệu cũng mắc bệnh tương tự.",
     "slug": "hoc-qua-thuoc",
     "title": "Học quá thuộc (overfitting)"
    },
    {
     "code": "4.8",
     "goal": "Hiểu AI gợi ý dựa trên những gì em đã xem, đã chọn trước đó.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "3.5",
      "3.7",
      "1.3"
     ],
     "misconception": {
      "right": "Gợi ý chỉ đoán theo thói quen cũ; nó có thể làm em chỉ thấy một loại nội dung và bỏ lỡ điều mới hay hơn.",
      "wrong": "AI gợi ý là thứ tốt nhất và đúng nhất cho em."
     },
     "model": "goiy",
     "predict": {
      "answer": 2,
      "explain": "Gợi ý dựa trên dữ liệu hành vi đã ghi lại. Xem gì nhiều, AI đoán em thích cái giống vậy và gợi ý thêm.",
      "options": [
       "AI đọc được suy nghĩ của em",
       "Video khác đã bị xóa hết",
       "AI học từ lịch sử xem của em và đoán em thích điều tương tự"
      ],
      "q": "Vì sao AI gợi ý toàn video giống video em vừa xem?"
     },
     "scenario": "Em xem nhiều video khoa học, ứng dụng gợi ý thêm video khoa học. AI đếm thói quen của em rồi đoán em sẽ thích gì tiếp theo.",
     "slug": "goi-y-cua-ai",
     "title": "Gợi ý của AI"
    },
    {
     "code": "4.9",
     "goal": "Hiểu AI viết chữ bằng cách đoán từ tiếp theo có khả năng cao nhất.",
     "grades": [
      4,
      5
     ],
     "links": [
      "2.7",
      "5.8",
      "9.1"
     ],
     "misconception": {
      "right": "Trôi chảy chỉ là đoán từ giỏi; nội dung vẫn có thể sai và cần con người kiểm chứng.",
      "wrong": "AI viết trôi chảy nghĩa là AI hiểu và nói đúng mọi điều."
     },
     "model": "tutiep",
     "predict": {
      "answer": 1,
      "explain": "AI chọn từ nghe hợp lí theo mẫu đã học, không tự kiểm chứng đúng sai. Vì vậy em phải kiểm tra lại thông tin AI đưa.",
      "options": [
       "AI cố tình nói dối",
       "AI đoán từ theo khả năng xuất hiện, không kiểm chứng sự thật",
       "Máy tính bị hỏng"
      ],
      "q": "AI viết một câu nghe rất hay nhưng sai sự thật. Vì sao có thể xảy ra?"
     },
     "scenario": "Gõ \"Em đi học bằng...\" điện thoại gợi ý \"xe đạp\". AI đã học từ rất nhiều câu chữ và đoán từ nào thường xuất hiện tiếp theo.",
     "slug": "ai-doan-tu-tiep-theo",
     "title": "AI đoán từ tiếp theo"
    },
    {
     "code": "4.10",
     "goal": "Biết kiểm tra AI bằng dữ liệu mới, đủ khó và đa dạng, rồi đọc kết quả đúng sai.",
     "grades": [
      4,
      5
     ],
     "links": [
      "3.8",
      "4.7",
      "3.9"
     ],
     "misconception": {
      "right": "Cần kiểm tra lại khi dữ liệu và hoàn cảnh thay đổi; AI vẫn có thể sai ở trường hợp chưa từng gặp.",
      "wrong": "AI đạt điểm cao một lần là dùng an toàn mãi mãi."
     },
     "model": "kiemtraai",
     "predict": {
      "answer": 2,
      "explain": "Dữ liệu mới và đa dạng mới bộc lộ điểm yếu của AI. Bài đã thuộc hay ca quá dễ đều cho điểm cao giả tạo.",
      "options": [
       "Cho AI làm lại bài đã học thuộc",
       "Chỉ thử vài ca thật dễ",
       "Cho AI thử dữ liệu mới, đa dạng, có cả ca khó"
      ],
      "q": "Cách kiểm tra nào cho biết AI học tốt thật?"
     },
     "scenario": "Trước khi cho AI dùng thật, người ta cho nó làm bài kiểm tra mới gồm cả ca dễ và ca khó. Đúng bao nhiêu, sai ở nhóm nào đều được ghi lại.",
     "slug": "kiem-tra-ai-hoc-tot",
     "title": "Kiểm tra AI đã học tốt chưa"
    }
   ],
   "slug": "may-hoc-nhu-the-nao",
   "status": "sau",
   "tag": "Từ ví dụ đến quy luật, qua từng lần thử sai"
  },
  {
   "color": "#db2777",
   "desc": "Viết câu lệnh (prompt) rõ ràng để AI giúp đúng việc, và kiểm tra lại kết quả.",
   "id": 5,
   "name": "Ra lệnh cho AI",
   "nodes": [
    {
     "code": "5.1",
     "goal": "Hiểu prompt là câu lệnh em viết cho AI, và chất lượng câu lệnh quyết định chất lượng câu trả lời.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "5.2",
      "5.3",
      "1.1"
     ],
     "misconception": {
      "right": "AI chỉ biết những gì em viết trong prompt. Prompt càng rõ, kết quả càng đúng ý em.",
      "wrong": "AI tự biết em muốn gì, viết sao cũng được."
     },
     "model": "promptlagi",
     "predict": {
      "answer": 1,
      "explain": "Prompt là lời em gửi cho AI: một câu hỏi, một yêu cầu hay một nhiệm vụ. AI đọc prompt rồi tạo câu trả lời dựa trên đó.",
      "options": [
       "Tên của một chương trình AI",
       "Câu lệnh, câu hỏi em viết để AI thực hiện",
       "Mật khẩu đăng nhập vào AI"
      ],
      "q": "Prompt là gì?"
     },
     "scenario": "Cùng nhờ AI giúp ôn bài Tin học, bạn An gõ hai chữ cụt ngủn còn bạn Bình viết rõ mình cần gì. Kết quả hai bạn nhận được khác nhau hẳn.",
     "slug": "prompt-la-gi",
     "title": "Prompt là gì?"
    },
    {
     "code": "5.2",
     "goal": "Phân biệt lệnh mơ hồ với lệnh rõ và biết thêm chi tiết để AI làm đúng ý.",
     "grades": [
      3,
      4
     ],
     "links": [
      "5.1",
      "5.3",
      "5.6"
     ],
     "misconception": {
      "right": "AI không đọc được suy nghĩ của em. Thiếu chi tiết, AI sẽ tự đoán và thường đoán sai ý.",
      "wrong": "Lệnh càng ngắn càng tốt vì AI thông minh sẽ tự hiểu."
     },
     "model": "lenhro",
     "predict": {
      "answer": 1,
      "explain": "Lệnh thứ hai nói rõ chủ đề, độ dài, giọng điệu và người đọc nên AI không phải đoán mò.",
      "options": [
       "“Làm thơ đi.”",
       "“Viết bài thơ 4 câu về sân trường buổi sáng, giọng vui, cho học sinh lớp 4.”",
       "“Thơ hay vào nhé.”"
      ],
      "q": "Câu lệnh nào giúp AI làm đúng ý nhất?"
     },
     "scenario": "Em gõ “làm thơ đi” và nhận một bài thơ chẳng liên quan gì tới lớp mình. Chỉ cần nói rõ thơ về ai, mấy câu, giọng thế nào, kết quả đã khác hẳn.",
     "slug": "lenh-ro-lenh-mo-ho",
     "title": "Lệnh rõ và lệnh mơ hồ"
    },
    {
     "code": "5.3",
     "goal": "Ghép prompt đủ ba phần vai, nhiệm vụ và định dạng để AI trả kết quả đúng ý ngay từ lần đầu.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "5.2",
      "5.10",
      "6.10"
     ],
     "misconception": {
      "right": "Thiếu vai, AI trả lời chung chung; thiếu định dạng, kết quả dài ngắn thất thường. Đủ ba phần mới đúng ý và dễ dùng.",
      "wrong": "Chỉ cần nói nhiệm vụ là đủ, vai và định dạng là thừa."
     },
     "model": "xuongprompt",
     "predict": {
      "answer": 0,
      "explain": "Vai cho AI biết đóng vai ai, nhiệm vụ nói rõ việc cần làm, định dạng quy định cách trình bày kết quả.",
      "options": [
       "Vai – nhiệm vụ – định dạng",
       "Tên – tuổi – địa chỉ của em",
       "Chào hỏi – khen AI – cảm ơn"
      ],
      "q": "Ba phần của một prompt tốt trong xưởng này là gì?"
     },
     "scenario": "Trong xưởng ra lệnh, em chọn thẻ cho AI đóng vai gì, làm việc gì và trả kết quả theo dạng nào, rồi so sánh với câu lệnh mơ hồ “làm thơ đi”.",
     "slug": "xuong-ra-lenh",
     "title": "Xưởng ra lệnh: vai – nhiệm vụ – định dạng"
    },
    {
     "code": "5.4",
     "goal": "Biết đưa ví dụ mẫu trong prompt để AI làm theo đúng khuôn em muốn.",
     "grades": [
      4,
      5
     ],
     "links": [
      "5.3",
      "4.1",
      "5.7"
     ],
     "misconception": {
      "right": "Một ví dụ mẫu rõ ràng thường hiệu quả hơn nhiều câu mô tả, nhất là khi em muốn kết quả theo một khuôn cố định.",
      "wrong": "Mô tả bằng lời là đủ, không cần ví dụ."
     },
     "model": "vidumau",
     "predict": {
      "answer": 1,
      "explain": "Ví dụ mẫu cho AI thấy độ dài, giọng điệu và cách trình bày mong muốn, thay vì phải đoán qua lời mô tả.",
      "options": [
       "Vì AI sao chép nguyên văn ví dụ",
       "Vì ví dụ cho AI thấy rõ khuôn mẫu cần làm theo",
       "Vì prompt dài hơn thì AI sợ"
      ],
      "q": "Vì sao đưa ví dụ mẫu giúp AI làm đúng hơn?"
     },
     "scenario": "Em muốn AI viết lời chúc sinh nhật theo đúng kiểu của lớp mình: ngắn, có tên bạn, kèm một điều ước. Đưa một câu mẫu, AI sẽ bắt chước được ngay.",
     "slug": "cho-ai-vi-du-mau",
     "title": "Cho AI ví dụ mẫu"
    },
    {
     "code": "5.5",
     "goal": "Biết chia một việc lớn thành từng bước nhỏ, ra lệnh từng bước và kiểm tra sau mỗi bước.",
     "grades": [
      4,
      5
     ],
     "links": [
      "5.3",
      "5.6",
      "10.3"
     ],
     "misconception": {
      "right": "Việc càng lớn càng nên chia nhỏ. Em kiểm tra được từng phần và sửa sớm trước khi lỗi lan ra cả sản phẩm.",
      "wrong": "AI mạnh nên một lệnh lớn là xong hết."
     },
     "model": "chiaviec",
     "predict": {
      "answer": 1,
      "explain": "Từng bước nhỏ dễ kiểm tra và sửa ngay. Một lệnh ôm đồm khiến AI dễ bỏ sót yêu cầu.",
      "options": [
       "Dồn mọi yêu cầu vào một câu lệnh thật dài",
       "Chia thành bước nhỏ, làm và kiểm tra từng bước",
       "Ra lệnh lại y nguyên nhiều lần"
      ],
      "q": "Cách nào giúp AI hỗ trợ việc lớn tốt hơn?"
     },
     "scenario": "Làm áp phích cho buổi sinh hoạt lớp là việc lớn: chọn chủ đề, nghĩ khẩu hiệu, viết nội dung, trang trí. Nhờ AI từng bước một sẽ gọn và ít sai hơn dồn hết vào một lệnh.",
     "slug": "chia-viec-lon-buoc-nho",
     "title": "Chia việc lớn thành bước nhỏ"
    },
    {
     "code": "5.6",
     "goal": "Biết hỏi tiếp, yêu cầu sửa cụ thể để kết quả của AI ngày càng đúng ý.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "5.2",
      "6.8",
      "5.10"
     ],
     "misconception": {
      "right": "Làm việc với AI là một cuộc trò chuyện nhiều lượt. Mỗi lần em góp ý rõ ràng, kết quả lại gần ý em hơn.",
      "wrong": "Kết quả đầu tiên chưa tốt nghĩa là AI dở, không sửa được."
     },
     "model": "hoitiep",
     "predict": {
      "answer": 1,
      "explain": "Hỏi tiếp với yêu cầu sửa cụ thể giúp AI điều chỉnh đúng chỗ, giữ lại phần đã tốt.",
      "options": [
       "Bỏ cuộc, AI không giúp được đâu",
       "Nói rõ chỗ chưa ưng và yêu cầu sửa cụ thể",
       "Gõ lại đúng câu lệnh cũ"
      ],
      "q": "Khi kết quả AI chưa đúng ý, em nên làm gì?"
     },
     "scenario": "AI viết bài thơ dài quá, chưa có vần. Thay vì bỏ đi làm lại, em nói rõ chỗ cần sửa: rút còn 4 câu, thêm hình ảnh cây phượng, giữ giọng vui.",
     "slug": "hoi-tiep-sua-ket-qua",
     "title": "Hỏi tiếp để sửa kết quả"
    },
    {
     "code": "5.7",
     "goal": "Dùng AI hỗ trợ viết văn đúng cách: gợi ý dàn ý, sửa câu, còn ý tưởng và lời văn là của em.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "5.4",
      "9.3",
      "6.4"
     ],
     "misconception": {
      "right": "Chép bài của AI là không trung thực và em không học được gì. Thầy cô nhận ra ngay giọng văn không phải của học sinh.",
      "wrong": "Bài AI viết hay hơn nên chép vào là được điểm cao."
     },
     "model": "vietvan",
     "predict": {
      "answer": 1,
      "explain": "AI hỗ trợ gợi ý và sửa câu; bài văn phải là quan sát, cảm xúc và lời văn của chính em mới trung thực và giúp em tiến bộ.",
      "options": [
       "Nhờ AI viết cả bài rồi chép nguyên vào vở",
       "Nhờ AI gợi ý dàn ý, em tự viết và sửa lại bằng lời của mình",
       "Đổi vài chữ trong bài AI viết cho khác đi"
      ],
      "q": "Cách dùng AI viết văn nào là đúng?"
     },
     "scenario": "Bài văn tả cây phượng sân trường: em nhờ AI gợi ý dàn ý và sửa một câu lủng củng, nhưng tự viết bằng quan sát của chính mình.",
     "slug": "ai-viet-van-cung-em",
     "title": "AI viết văn cùng em"
    },
    {
     "code": "5.8",
     "goal": "Biết kiểm tra từng bước giải của AI vì AI có thể tính sai mà trình bày rất tự tin.",
     "grades": [
      4,
      5
     ],
     "links": [
      "9.1",
      "5.6",
      "7.3"
     ],
     "misconception": {
      "right": "Giọng văn tự tin không bảo đảm đúng. AI đoán cách giải dựa trên mẫu đã học và vẫn có thể tính nhầm.",
      "wrong": "AI trình bày mạch lạc, tự tin thì chắc chắn đúng."
     },
     "model": "giaitoan",
     "predict": {
      "answer": 1,
      "explain": "AI có thể sai ở một bước nhỏ. Kiểm tra lại từng phép tính, hoặc tính ngược để thử đáp số, giúp em bắt lỗi.",
      "options": [
       "Chép ngay vì AI không bao giờ sai",
       "Kiểm tra lại từng phép tính và đáp số",
       "Chỉ xem đáp số cuối cùng"
      ],
      "q": "AI đưa lời giải toán, em nên làm gì trước khi dùng?"
     },
     "scenario": "AI giải bài toán mua vở cho lớp, các bước trông rất mạch lạc nhưng một phép nhân ở giữa đã sai, kéo đáp số sai theo.",
     "slug": "ai-giai-toan-kiem-tra",
     "title": "AI giải toán: kiểm tra lại"
    },
    {
     "code": "5.9",
     "goal": "Nhận biết thông tin nào không bao giờ được đưa cho AI: mật khẩu, địa chỉ nhà, số điện thoại, ảnh riêng tư.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "3.5",
      "7.5",
      "9.5"
     ],
     "misconception": {
      "right": "Những gì em gõ có thể được lưu lại và truyền đi. Chỉ chia sẻ điều cần cho việc học, giữ kín thông tin cá nhân và bí mật của gia đình.",
      "wrong": "AI là máy nên đưa thông tin gì cũng an toàn."
     },
     "model": "bimat",
     "predict": {
      "answer": 1,
      "explain": "Mật khẩu, địa chỉ nhà, số điện thoại là thông tin cá nhân nhạy cảm. Đưa cho AI hay trang web lạ có thể bị kẻ xấu lợi dụng.",
      "options": [
       "Chủ đề bài thơ em muốn viết",
       "Mật khẩu và địa chỉ nhà của em",
       "Màu sắc em thích"
      ],
      "q": "Thông tin nào tuyệt đối không đưa cho AI?"
     },
     "scenario": "Một trang AI lạ hỏi tên đầy đủ, trường lớp, địa chỉ nhà để “tặng quà”. Em cần biết thông tin nào chia sẻ được, thông tin nào phải giữ kín và báo người lớn.",
     "slug": "khong-dua-bi-mat-cho-ai",
     "title": "Không đưa bí mật cho AI"
    },
    {
     "code": "5.10",
     "goal": "Tổng hợp thói quen của người ra lệnh giỏi: rõ vai, rõ việc, rõ dạng, kiểm tra lại và giữ bí mật.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "5.3",
      "5.9",
      "10.6"
     ],
     "misconception": {
      "right": "Ra lệnh giỏi là thói quen rõ ràng và cẩn thận: nói rõ điều mình muốn, kiểm chứng điều AI trả về.",
      "wrong": "Ra lệnh giỏi là biết nhiều mẹo bí truyền."
     },
     "model": "ralenhgioi",
     "predict": {
      "answer": 1,
      "explain": "Người ra lệnh giỏi nói rõ ba phần của prompt, kiểm tra kết quả và không đưa bí mật hay thông tin cá nhân cho AI.",
      "options": [
       "Gửi lệnh mơ hồ rồi chờ may rủi",
       "Viết rõ vai, nhiệm vụ, định dạng và kiểm tra lại kết quả",
       "Đưa hết thông tin cá nhân để AI hiểu mình hơn"
      ],
      "q": "Thói quen nào thuộc về người ra lệnh giỏi?"
     },
     "scenario": "Trước buổi trình bày của lớp, em tự rà soát câu lệnh của mình theo năm tiêu chí của người ra lệnh giỏi trước khi bấm gửi.",
     "slug": "nguoi-ra-lenh-gioi",
     "title": "Người ra lệnh giỏi"
    }
   ],
   "slug": "ra-lenh-cho-ai",
   "status": "sau",
   "tag": "Nói rõ vai, nhiệm vụ, định dạng"
  },
  {
   "color": "#9333ea",
   "desc": "AI tạo ảnh, nhạc và truyện từ những gì đã học; em là người đạo diễn ý tưởng.",
   "id": 6,
   "name": "AI sáng tạo",
   "nodes": [
    {
     "code": "6.1",
     "goal": "Hiểu AI tạo ảnh bằng cách bắt đầu từ nhiễu ngẫu nhiên rồi gọt dần thành hình theo mô tả đã học.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "6.2",
      "4.1",
      "2.1"
     ],
     "misconception": {
      "right": "AI không cầm bút và không có cảm hứng. Nó tính toán để biến nhiễu thành hình giống những mẫu đã học.",
      "wrong": "AI vẽ như họa sĩ, cầm bút phác từng nét theo cảm hứng."
     },
     "model": "vetranh",
     "predict": {
      "answer": 1,
      "explain": "Nhiều AI tạo ảnh bắt đầu từ nhiễu ngẫu nhiên, qua nhiều bước khử nhiễu dần dần thành hình khớp với mô tả, dựa trên những gì đã học từ rất nhiều tranh ảnh.",
      "options": [
       "Từ một bức tranh có sẵn rồi tô lại",
       "Từ nhiễu ngẫu nhiên, gọt dần thành hình theo mô tả",
       "Từ máy ảnh chụp cảnh thật"
      ],
      "q": "AI vẽ tranh bắt đầu từ đâu?"
     },
     "scenario": "Từ một màn hình đầy chấm nhiễu như tuyết rơi trên ti vi cũ, AI từng bước làm rõ dần ngôi nhà, cây phượng và mặt trời theo câu mô tả của em.",
     "slug": "ai-ve-tranh-the-nao",
     "title": "AI vẽ tranh thế nào?"
    },
    {
     "code": "6.2",
     "goal": "Biết mô tả ảnh bằng chủ thể, nơi chốn, chi tiết và phong cách để AI vẽ đúng ý.",
     "grades": [
      4,
      5
     ],
     "links": [
      "6.1",
      "5.3",
      "6.5"
     ],
     "misconception": {
      "right": "AI chỉ vẽ theo chữ em viết. Thiếu chi tiết nào, AI tự bịa chi tiết đó theo mẫu đã học.",
      "wrong": "AI tự biết cảnh trong đầu em nên mô tả ngắn cũng được."
     },
     "model": "chuthanhanh",
     "predict": {
      "answer": 1,
      "explain": "Chủ thể, chi tiết, nơi chốn, ánh sáng và phong cách càng rõ, ảnh AI tạo ra càng gần ý tưởng của em.",
      "options": [
       "“Vẽ con mèo.”",
       "“Mèo cam đội nón lá, ngồi dưới gốc phượng sân trường, nắng sớm, tranh hoạt hình.”",
       "“Vẽ đẹp vào.”"
      ],
      "q": "Mô tả nào giúp AI vẽ đúng ý nhất?"
     },
     "scenario": "Em mô tả “một chú mèo” thì được mèo chung chung. Thêm “đội nón lá, ngồi dưới gốc phượng sân trường, nắng sớm” bức tranh thành đúng cảnh em nghĩ.",
     "slug": "tu-chu-thanh-anh",
     "title": "Từ chữ thành ảnh"
    },
    {
     "code": "6.3",
     "goal": "Hiểu AI tạo nhạc bằng cách nối các nốt theo mẫu đã học, còn cảm xúc và lời ca cần con người.",
     "grades": [
      3,
      4
     ],
     "links": [
      "6.9",
      "4.9",
      "6.10"
     ],
     "misconception": {
      "right": "AI không có cảm xúc. Nó tạo nhạc theo mẫu đã học và yêu cầu của em; cảm xúc trong bài hát là do con người gửi vào và cảm nhận.",
      "wrong": "AI buồn nên viết nhạc buồn như nhạc sĩ."
     },
     "model": "sangtacnhac",
     "predict": {
      "answer": 1,
      "explain": "AI học mẫu nốt nhạc, nhịp và hợp âm từ nhiều bản nhạc rồi nối tiếp theo mẫu, giống cách nó đoán từ tiếp theo trong câu.",
      "options": [
       "Cảm xúc thật của AI lúc đó",
       "Các mẫu giai điệu, nhịp điệu đã học từ nhiều bản nhạc",
       "Tiếng ồn ngẫu nhiên ngoài đường"
      ],
      "q": "AI sáng tác nhạc dựa trên điều gì?"
     },
     "scenario": "Em chọn nhịp nhanh hay chậm, giọng vui hay êm, AI ghép các nốt thành một đoạn nhạc ngắn cho tiết mục văn nghệ của lớp.",
     "slug": "ai-sang-tac-nhac",
     "title": "AI sáng tác nhạc"
    },
    {
     "code": "6.4",
     "goal": "Cùng AI dựng một câu chuyện ngắn từ nhân vật, bối cảnh và vấn đề do em chọn.",
     "grades": [
      3,
      4
     ],
     "links": [
      "5.7",
      "6.10",
      "6.8"
     ],
     "misconception": {
      "right": "Ý tưởng và lựa chọn của em định hình câu chuyện. Em chịu trách nhiệm kiểm tra nội dung trước khi chia sẻ.",
      "wrong": "Câu chuyện AI kể là của AI, em không liên quan."
     },
     "model": "kechuyen",
     "predict": {
      "answer": 0,
      "explain": "Em là người nghĩ ý tưởng, chọn hướng truyện và sửa cho hay, đúng. AI chỉ giúp nối chữ nhanh theo mẫu truyện đã học.",
      "options": [
       "Ý tưởng, nhân vật và việc kiểm tra, sửa câu chuyện",
       "Không cần làm gì, AI lo hết",
       "Chỉ bấm nút cho nhanh"
      ],
      "q": "Khi AI kể chuyện, phần nào là đóng góp quan trọng nhất của em?"
     },
     "scenario": "Em chọn nhân vật là chú rùa nhỏ, bối cảnh thư viện trường, vấn đề là cuốn sách bị thất lạc. AI nối các ý thành câu chuyện, em đọc lại và sửa chỗ chưa hay.",
     "slug": "ai-ke-chuyen",
     "title": "AI kể chuyện"
    },
    {
     "code": "6.5",
     "goal": "Nhận biết cùng một ý tưởng có thể thể hiện theo nhiều phong cách và phong cách là lựa chọn của em.",
     "grades": [
      4,
      5
     ],
     "links": [
      "6.2",
      "6.7",
      "6.8"
     ],
     "misconception": {
      "right": "AI học phong cách từ tranh của nhiều họa sĩ. Em chọn phong cách, và cần tôn trọng công sức của họa sĩ thật.",
      "wrong": "Phong cách đẹp là do AI tự nghĩ ra."
     },
     "model": "phongcach",
     "predict": {
      "answer": 1,
      "explain": "Phong cách là cách thể hiện: màu, nét, độ chi tiết. Ý tưởng vẫn là của em, AI chỉ đổi lớp áo cho ý tưởng đó.",
      "options": [
       "Đổi hẳn chủ đề bức tranh",
       "Giữ ý tưởng, thay cách thể hiện như màu sắc, nét vẽ",
       "Làm tranh thành ảnh chụp thật"
      ],
      "q": "Đổi phong cách tranh AI nghĩa là gì?"
     },
     "scenario": "Cùng cảnh sân trường, em thử phong cách màu nước dịu dàng, hoạt hình rực rỡ và tranh chì mộc mạc để chọn kiểu hợp với áp phích của lớp.",
     "slug": "phong-cach-va-y-tuong",
     "title": "Phong cách và ý tưởng"
    },
    {
     "code": "6.6",
     "goal": "Biết soi các dấu hiệu bất thường để nhận ra ảnh do AI tạo và không vội tin, vội chia sẻ.",
     "grades": [
      4,
      5
     ],
     "links": [
      "7.2",
      "7.3",
      "6.1"
     ],
     "misconception": {
      "right": "AI tạo ảnh ngày càng giống thật. Trông thật không đủ để tin; cần kiểm tra nguồn và các chi tiết bất thường.",
      "wrong": "Ảnh trông thật thì chắc chắn là thật."
     },
     "model": "anhthat",
     "predict": {
      "answer": 1,
      "explain": "Ảnh AI thường lộ lỗi ở chi tiết nhỏ: ngón tay, chữ viết, bóng đổ, vật thể hòa vào nhau. Thấy lạ, hãy kiểm chứng trước khi tin.",
      "options": [
       "Ảnh có màu sắc đẹp",
       "Chi tiết bất thường như thừa ngón tay, chữ méo, bóng sai",
       "Ảnh được nhiều người chia sẻ"
      ],
      "q": "Dấu hiệu nào gợi ý ảnh do AI tạo?"
     },
     "scenario": "Một bức ảnh “cá voi bay trên sông Hàn” lan truyền trong nhóm lớp. Em soi kĩ: bàn tay người thừa ngón, chữ trên biển hiệu méo mó, bóng đổ sai hướng.",
     "slug": "anh-ai-co-that-khong",
     "title": "Ảnh AI có thật không?"
    },
    {
     "code": "6.7",
     "goal": "Biết ghi công khi dùng sản phẩm có sự hỗ trợ của AI và tôn trọng tác phẩm của người khác.",
     "grades": [
      5
     ],
     "links": [
      "9.3",
      "6.5",
      "6.10"
     ],
     "misconception": {
      "right": "AI học từ tác phẩm của nhiều người. Trung thực ghi công và không sao chép nguyên tác phẩm của người khác là cách dùng có trách nhiệm.",
      "wrong": "Sản phẩm AI tạo ra thì ai dùng sao cũng được, không cần ghi gì."
     },
     "model": "banquyen",
     "predict": {
      "answer": 1,
      "explain": "Ghi công trung thực cho thấy phần nào là ý tưởng của em, phần nào AI hỗ trợ, và tôn trọng người xem.",
      "options": [
       "Nhận là tranh mình tự vẽ",
       "Ghi rõ tranh được tạo bằng AI theo ý tưởng của em",
       "Xóa mọi dấu vết để không ai biết"
      ],
      "q": "Khi dùng tranh AI hỗ trợ trong bài của mình, em nên làm gì?"
     },
     "scenario": "Em dùng tranh AI hỗ trợ cho bài thuyết trình. Dưới tranh, em ghi rõ “Tranh tạo bằng AI theo ý tưởng của em” thay vì nhận là mình tự vẽ.",
     "slug": "ban-quyen-va-ghi-cong",
     "title": "Bản quyền và ghi công"
    },
    {
     "code": "6.8",
     "goal": "Biết sửa tác phẩm qua nhiều vòng góp ý cụ thể thay vì chấp nhận ngay bản đầu tiên.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "5.6",
      "6.5",
      "6.4"
     ],
     "misconception": {
      "right": "Bản đầu chỉ là điểm khởi đầu. Giá trị sáng tạo nằm ở cách em chọn lọc, góp ý và hoàn thiện.",
      "wrong": "Bản đầu tiên của AI đã là bản tốt nhất có thể."
     },
     "model": "suatacpham",
     "predict": {
      "answer": 1,
      "explain": "Mỗi vòng góp ý cụ thể giữ lại phần tốt, sửa đúng phần chưa ưng, tác phẩm dần thành hình như ý em.",
      "options": [
       "Chấp nhận bản đầu tiên cho nhanh",
       "Góp ý cụ thể từng điểm và sửa qua nhiều vòng",
       "Bảo AI làm lại từ đầu liên tục"
      ],
      "q": "Cách sửa tác phẩm cùng AI hiệu quả nhất là gì?"
     },
     "scenario": "Bức tranh sân trường đầu tiên thiếu cây phượng, trời hơi u ám. Em yêu cầu sửa từng điểm: thêm phượng nở hoa, trời nắng trong, thêm bạn nhỏ đọc sách.",
     "slug": "sua-tac-pham-cung-ai",
     "title": "Sửa tác phẩm cùng AI"
    },
    {
     "code": "6.9",
     "goal": "Hiểu AI nói lời vui buồn theo mẫu đã học chứ không thật sự có cảm xúc như con người.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "1.5",
      "6.3",
      "9.5"
     ],
     "misconception": {
      "right": "AI là công cụ hữu ích nhưng không thay thế bạn bè, thầy cô và gia đình. Chuyện buồn vui thật, hãy chia sẻ với người thật.",
      "wrong": "AI nói chuyện thân thiện nên nó là bạn thật của em."
     },
     "model": "camxuc",
     "predict": {
      "answer": 1,
      "explain": "AI ghép chữ theo mẫu từ dữ liệu đã học. Nó không có trái tim, không vui buồn, không nhớ thương ai.",
      "options": [
       "AI thật sự buồn như một người bạn",
       "AI tạo câu chữ theo mẫu đã học, không có cảm xúc thật",
       "AI bị hỏng nên nói lung tung"
      ],
      "q": "Khi AI nói “tớ buồn”, điều gì đang xảy ra?"
     },
     "scenario": "AI nhắn “Tớ buồn lắm, đừng bỏ tớ nhé” khiến em áy náy. Hiểu rằng đó chỉ là mẫu câu AI học được giúp em dùng AI tỉnh táo và an toàn.",
     "slug": "ai-khong-co-cam-xuc",
     "title": "AI không có cảm xúc"
    },
    {
     "code": "6.10",
     "goal": "Tổng hợp vai trò đạo diễn sáng tạo: em nghĩ ý tưởng, chọn công cụ, kiểm tra và ghi công sản phẩm.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "5.10",
      "6.7",
      "10.7"
     ],
     "misconception": {
      "right": "Sản phẩm hay nhất khi em dẫn dắt: nghĩ ý tưởng, ra lệnh rõ, sửa nhiều vòng, kiểm tra và ghi công trung thực.",
      "wrong": "Dùng AI sáng tạo nghĩa là để AI làm hết, em chỉ bấm nút."
     },
     "model": "daodien",
     "predict": {
      "answer": 1,
      "explain": "AI là công cụ mạnh, nhưng ý tưởng, lựa chọn, kiểm chứng và trách nhiệm thuộc về em, người đạo diễn sáng tạo.",
      "options": [
       "AI, vì AI tạo ra sản phẩm",
       "Em, vì em nghĩ ý tưởng, lựa chọn, kiểm tra và chịu trách nhiệm",
       "Không ai cả"
      ],
      "q": "Trong sáng tạo cùng AI, ai là đạo diễn?"
     },
     "scenario": "Cho buổi triển lãm của lớp, em lên kế hoạch một sản phẩm sáng tạo: ý tưởng của em, AI hỗ trợ phần nào, em tự làm phần nào và ghi công ra sao.",
     "slug": "em-la-dao-dien-sang-tao",
     "title": "Em là đạo diễn sáng tạo"
    }
   ],
   "slug": "ai-sang-tao",
   "status": "sau",
   "tag": "Vẽ, viết nhạc, kể chuyện cùng AI"
  },
  {
   "color": "#dc2626",
   "desc": "Ảnh giả, tin giả, lừa đảo trúng thưởng: dừng lại, kiểm chứng, hỏi người lớn.",
   "id": 7,
   "name": "Tỉnh táo trên mạng",
   "nodes": [
    {
     "code": "7.1",
     "goal": "Nhận ra tin giả qua các dấu hiệu: tiêu đề gây sốc, nguồn lạ, giục chia sẻ gấp và không có bằng chứng kiểm chứng được.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "7.3",
      "7.7",
      "7.10"
     ],
     "misconception": {
      "right": "Tin giả cũng lan rất nhanh. Số lượt chia sẻ không chứng minh tin đúng; phải kiểm tra nguồn và đối chiếu nơi đáng tin.",
      "wrong": "Tin được nhiều người chia sẻ thì chắc chắn là tin thật."
     },
     "model": "tingia",
     "predict": {
      "answer": 0,
      "explain": "Tin giả thường đánh vào cảm xúc: gây sốc, giục gấp, giấu nguồn để em chia sẻ trước khi kịp kiểm tra.",
      "options": [
       "Tiêu đề viết hoa, giục chia sẻ gấp, không rõ ai đăng",
       "Tin có ghi rõ nguồn và ngày đăng",
       "Tin được thầy cô thông báo ở lớp"
      ],
      "q": "Dấu hiệu nào khiến một tin trên mạng đáng ngờ nhất?"
     },
     "scenario": "Nhóm chat lớp em bỗng có tin: “Trường cho nghỉ học cả tuần, chia sẻ ngay kẻo bị xóa!”. Em tin ngay hay kiểm tra trước?",
     "slug": "tin-gia-la-gi",
     "title": "Tin giả là gì?"
    },
    {
     "code": "7.2",
     "goal": "Biết AI có thể tạo hoặc ghép ảnh, video trông như thật và biết soi các dấu vết bất thường trước khi tin.",
     "grades": [
      4,
      5
     ],
     "links": [
      "7.1",
      "7.3",
      "6.6"
     ],
     "misconception": {
      "right": "Ảnh có thể bị ghép, chỉnh sửa hoặc do AI tạo hoàn toàn. Thấy bằng mắt chưa đủ, vẫn cần kiểm chứng nguồn.",
      "wrong": "Ảnh và video thì không thể giả được vì máy quay chỉ ghi lại sự thật."
     },
     "model": "anhgia",
     "predict": {
      "answer": 1,
      "explain": "AI tạo ảnh ngày càng giống thật. Hãy soi chi tiết bất thường như bàn tay, chữ viết, bóng đổ, rồi kiểm tra ai đăng và đối chiếu nguồn khác.",
      "options": [
       "Chia sẻ ngay cho bạn bè xem",
       "Dừng lại, soi dấu vết lạ và kiểm tra nguồn đăng",
       "Tin ngay vì ảnh trông rất thật"
      ],
      "q": "Khi thấy một ảnh lạ trên mạng, em nên làm gì đầu tiên?"
     },
     "scenario": "Một ảnh lan truyền cho thấy cầu Rồng phun lửa giữa ban ngày kèm dòng chữ “vừa chụp sáng nay”. Ảnh đẹp vậy có chắc là thật không?",
     "slug": "anh-gia-video-gia",
     "title": "Ảnh giả và video giả"
    },
    {
     "code": "7.3",
     "goal": "Thực hành trọn vẹn ba bước kiểm chứng: dừng lại, kiểm tra nguồn và manh mối, hỏi người lớn hoặc đối chiếu trước khi kết luận.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "7.1",
      "7.2",
      "7.4"
     ],
     "misconception": {
      "right": "Thám tử giỏi gom nhiều manh mối, đối chiếu nguồn khác và hỏi người lớn rồi mới kết luận.",
      "wrong": "Chỉ cần một manh mối lạ là đủ kết luận ngay, không cần đối chiếu thêm."
     },
     "model": "thamtu",
     "predict": {
      "answer": 1,
      "explain": "Dừng lại giúp em không lan truyền tin sai và không bấm nhầm link lạ. Sau đó mới kiểm tra nguồn, manh mối và hỏi người lớn.",
      "options": [
       "Chia sẻ ngay để bạn bè cùng biết",
       "Dừng lại, chưa tin chưa chia sẻ, bắt đầu kiểm tra",
       "Bấm vào mọi đường link trong tin để xem thử"
      ],
      "q": "Gặp một tin lạ gây sốc, việc đầu tiên thám tử tỉnh táo làm là gì?"
     },
     "scenario": "Một thẻ tin khẳng định có cá voi bay trên sông Hàn, kèm ảnh rất lạ và lời giục chia sẻ gấp. Em vào vai thám tử: tìm đủ manh mối, kiểm chứng ba bước rồi mới kết luận.",
     "slug": "tham-tu-kiem-chung",
     "title": "Thám tử kiểm chứng"
    },
    {
     "code": "7.4",
     "goal": "Nhận diện tin nhắn trúng thưởng giả mạo và biết không bấm link lạ, không nhập thông tin cá nhân, báo người lớn.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "7.3",
      "7.6",
      "7.10"
     ],
     "misconception": {
      "right": "Kẻ lừa đảo lấy thông tin cá nhân của em để lừa tiếp. Chỉ nhập thông tin cũng đã nguy hiểm, dù chưa mất tiền.",
      "wrong": "Không mất tiền thì bấm link nhận quà cũng không sao."
     },
     "model": "trungthuong",
     "predict": {
      "answer": 1,
      "explain": "Quà thật không giục em nhập thông tin cá nhân qua link lạ. Đây là chiêu lừa lấy thông tin; hãy báo người lớn và xóa tin.",
      "options": [
       "Bấm link nhập nhanh kẻo hết hạn",
       "Không bấm link, không nhập thông tin, báo người lớn",
       "Gửi link cho bạn bè cùng nhận quà"
      ],
      "q": "Nhận tin nhắn trúng thưởng yêu cầu bấm link nhập thông tin, em nên làm gì?"
     },
     "scenario": "Máy của mẹ hiện tin nhắn: “Chúc mừng! Bạn trúng iPhone, bấm link nhập họ tên và địa chỉ trong 10 phút để nhận quà!”. Em xử lí thế nào?",
     "slug": "lua-dao-trung-thuong",
     "title": "Lừa đảo trúng thưởng"
    },
    {
     "code": "7.5",
     "goal": "Biết mật khẩu mạnh cần dài, khó đoán, khác nhau cho từng tài khoản và không chia sẻ cho bất kì ai ngoài bố mẹ.",
     "grades": [
      3,
      4
     ],
     "links": [
      "7.6",
      "3.5",
      "5.9"
     ],
     "misconception": {
      "right": "Mật khẩu là chìa khóa riêng, chỉ bố mẹ mới được biết khi cần. Bạn thân cũng có thể vô tình làm lộ.",
      "wrong": "Chia sẻ mật khẩu với bạn thân nhất thì không sao vì bạn sẽ giữ bí mật."
     },
     "model": "matkhau",
     "predict": {
      "answer": 2,
      "explain": "Mật khẩu dài, không gắn với thông tin cá nhân dễ biết sẽ khó đoán hơn nhiều. Đừng dùng một mật khẩu cho mọi tài khoản.",
      "options": [
       "123456",
       "Ngày sinh của em",
       "Một cụm dài gồm chữ, số và kí tự mà chỉ em và bố mẹ biết"
      ],
      "q": "Mật khẩu nào khó đoán nhất?"
     },
     "scenario": "Bạn em đặt mật khẩu là ngày sinh của mình rồi khoe khắp lớp. Tài khoản ấy có an toàn không?",
     "slug": "mat-khau-manh",
     "title": "Mật khẩu mạnh"
    },
    {
     "code": "7.6",
     "goal": "Biết không đưa thông tin cá nhân, không nhận quà hay hẹn gặp người lạ trên mạng và báo ngay cho người lớn khi bị làm phiền.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "7.4",
      "7.5",
      "7.8"
     ],
     "misconception": {
      "right": "Ảnh và tên trên mạng có thể giả. Không ai kiểm chứng được người sau màn hình là ai, nên vẫn phải giữ bí mật thông tin cá nhân.",
      "wrong": "Người lạ trên mạng có ảnh đại diện là bạn nhỏ thì chắc chắn cũng là bạn nhỏ."
     },
     "model": "nguoila",
     "predict": {
      "answer": 1,
      "explain": "Tên trường, địa chỉ, ảnh và lịch sinh hoạt đều là thông tin cá nhân. Người lạ thân thiện trên mạng chưa chắc là người tốt ngoài đời.",
      "options": [
       "Trả lời vì người ấy nói chuyện rất thân thiện",
       "Không trả lời, chặn hoặc rời cuộc trò chuyện và báo người lớn",
       "Chỉ cho biết tên trường, giấu địa chỉ nhà"
      ],
      "q": "Người lạ trên mạng hỏi tên trường và địa chỉ nhà của em, em nên làm gì?"
     },
     "scenario": "Trong trò chơi điện tử, một người lạ khen em chơi giỏi, hỏi em học trường nào, nhà ở đâu và rủ kết bạn riêng. Em trả lời sao?",
     "slug": "nguoi-la-tren-mang",
     "title": "Người lạ trên mạng"
    },
    {
     "code": "7.7",
     "goal": "Hiểu mỗi lần chia sẻ là một lần lan truyền, nên chỉ chia sẻ tin đã kiểm chứng và ảnh, thông tin được phép chia sẻ.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "7.1",
      "7.3",
      "7.8"
     ],
     "misconception": {
      "right": "Mỗi lần chia sẻ, em giúp tin lan xa hơn. Người chia sẻ cũng có trách nhiệm với điều mình lan truyền.",
      "wrong": "Em chỉ chia sẻ lại thôi, người đăng đầu tiên mới chịu trách nhiệm."
     },
     "model": "chiase",
     "predict": {
      "answer": 1,
      "explain": "Chia sẻ có trách nhiệm là kiểm chứng trước, tôn trọng cảm xúc và quyền riêng tư của người khác, không lan truyền điều chưa chắc đúng.",
      "options": [
       "Tin này có đủ giật gân để nhiều người xem không?",
       "Tin đã kiểm chứng chưa, ảnh có làm ai buồn hoặc lộ thông tin riêng không?",
       "Chia sẻ nhanh nhất có được khen không?"
      ],
      "q": "Trước khi chia sẻ một tin hoặc một ảnh, em cần tự hỏi điều gì?"
     },
     "scenario": "Em chụp được ảnh bạn bị ngã trong giờ ra chơi, trông rất buồn cười. Đăng lên nhóm lớp cho mọi người xem có nên không?",
     "slug": "chia-se-co-trach-nhiem",
     "title": "Chia sẻ có trách nhiệm"
    },
    {
     "code": "7.8",
     "goal": "Nhận ra bắt nạt trên mạng và biết cách ứng xử: không đáp trả, lưu bằng chứng, chặn kẻ bắt nạt và báo người lớn.",
     "grades": [
      4,
      5
     ],
     "links": [
      "7.6",
      "7.7",
      "9.5"
     ],
     "misconception": {
      "right": "Lời trêu ác ý trên mạng làm bạn buồn, sợ và xấu hổ thật, lại lan nhanh và khó xóa hết. Đó là bắt nạt, cần ngăn chặn.",
      "wrong": "Trêu bạn trên mạng chỉ là đùa, không ai bị thương nên không sao."
     },
     "model": "batnat",
     "predict": {
      "answer": 2,
      "explain": "Đáp trả làm chuyện căng thêm, xóa hết thì mất bằng chứng. Lưu lại, chặn và nhờ người lớn can thiệp là cách an toàn nhất.",
      "options": [
       "Chửi lại cho hả giận",
       "Im lặng chịu đựng, xóa hết tin nhắn",
       "Không đáp trả, chụp lưu bằng chứng, chặn và báo thầy cô, bố mẹ"
      ],
      "q": "Khi em hoặc bạn bị bắt nạt trên mạng, cách xử lí đúng nhất là gì?"
     },
     "scenario": "Một bạn trong lớp bị lập nhóm chat riêng để chế giễu, đăng ảnh dìm hàng. Em thấy vậy thì làm gì để giúp bạn?",
     "slug": "bat-nat-tren-mang",
     "title": "Bắt nạt trên mạng"
    },
    {
     "code": "7.9",
     "goal": "Biết cân bằng thời gian màn hình với học tập, vận động, giấc ngủ và cho mắt nghỉ đều đặn.",
     "grades": [
      3,
      4
     ],
     "links": [
      "7.10",
      "9.3",
      "1.10"
     ],
     "misconception": {
      "right": "Mắt mỏi là tín hiệu cần nghỉ thật: nhìn ra xa, đứng dậy vận động và dừng phiên chơi đúng hẹn đã thỏa thuận với bố mẹ.",
      "wrong": "Mắt mỏi chỉ cần dụi mắt rồi chơi tiếp là hết."
     },
     "model": "manhinh",
     "predict": {
      "answer": 1,
      "explain": "Phiên ngắn xen kẽ vận động và nghỉ mắt giúp em tỉnh táo. Màn hình sát giờ ngủ làm khó ngủ và mệt vào sáng hôm sau.",
      "options": [
       "Chơi liền nhiều giờ cho xong rồi nghỉ một thể",
       "Chia thành phiên ngắn, xen kẽ vận động, cho mắt nhìn xa nghỉ ngơi",
       "Chơi trước giờ ngủ để dễ buồn ngủ"
      ],
      "q": "Cách dùng màn hình lành mạnh nhất là gì?"
     },
     "scenario": "Chiều thứ bảy, em chơi trò chơi điện tử liền mấy giờ, mắt mỏi và đầu nặng, bài tập vẫn chưa làm. Một ngày cân bằng nên chia thời gian thế nào?",
     "slug": "thoi-gian-man-hinh",
     "title": "Thời gian màn hình"
    },
    {
     "code": "7.10",
     "goal": "Thuộc và vận dụng ba bước tỉnh táo: dừng lại, kiểm tra, hỏi người lớn trước mọi tin lạ, link lạ và lời rủ rê trên mạng.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "7.3",
      "7.4",
      "7.6"
     ],
     "misconception": {
      "right": "Ba bước dùng cho mọi tình huống lạ trên mạng: tin giả, ảnh giả, link trúng thưởng và người lạ nhắn tin.",
      "wrong": "Ba bước tỉnh táo chỉ dùng khi gặp tin giả, còn link và người lạ thì không cần."
     },
     "model": "babuoc",
     "predict": {
      "answer": 1,
      "explain": "Dừng lại để không vội tin, kiểm tra để gom manh mối, hỏi người lớn hoặc đối chiếu nguồn đáng tin rồi mới quyết định.",
      "options": [
       "Chia sẻ – kiểm tra – xin lỗi",
       "Dừng lại – kiểm tra nguồn và manh mối – hỏi người lớn hoặc đối chiếu",
       "Bấm thử – nhập thông tin – báo người lớn"
      ],
      "q": "Ba bước tỉnh táo theo đúng thứ tự là gì?"
     },
     "scenario": "Tổng kết miền: một video lạ, một link trúng thưởng và một người lạ nhắn tin cùng xuất hiện trong một buổi tối. Em dùng ba bước tỉnh táo ra sao?",
     "slug": "ba-buoc-tinh-tao",
     "title": "Ba bước tỉnh táo"
    }
   ],
   "slug": "tinh-tao-tren-mang",
   "status": "sau",
   "tag": "Kiểm chứng trước khi tin và chia sẻ"
  },
  {
   "color": "#0284c7",
   "desc": "Robot cảm nhận, quyết định và hành động; AI là bộ não, cảm biến là giác quan.",
   "id": 8,
   "name": "AI và robot",
   "nodes": [
    {
     "code": "8.1",
     "goal": "Phân biệt robot với máy thường: robot cảm nhận được môi trường, tự quyết định theo chương trình và hành động.",
     "grades": [
      3,
      4
     ],
     "links": [
      "8.2",
      "8.3",
      "1.1"
     ],
     "misconception": {
      "right": "Nhiều robot chỉ là một hộp tròn như robot hút bụi hay một cánh tay máy. Hình dáng tùy việc, quan trọng là cảm nhận – quyết định – hành động.",
      "wrong": "Robot nào cũng có đầu, tay, chân như người."
     },
     "model": "robotlagi",
     "predict": {
      "answer": 1,
      "explain": "Robot không cần giống người. Điểm chính là cảm biến thu thông tin, bộ não xử lí và quyết định, động cơ thực hiện hành động.",
      "options": [
       "Máy có hình dáng giống người",
       "Máy cảm nhận được xung quanh, tự quyết định và hành động",
       "Máy chạy bằng pin"
      ],
      "q": "Điều gì làm một máy trở thành robot?"
     },
     "scenario": "Máy giặt, xe đồ chơi điều khiển từ xa và robot hút bụi, máy nào là robot thật? Em dựa vào đâu để phân biệt?",
     "slug": "robot-la-gi",
     "title": "Robot là gì?"
    },
    {
     "code": "8.2",
     "goal": "Hiểu vòng lặp của robot: cảm biến thu thông tin, bộ não AI quyết định, động cơ hành động, rồi cảm biến kiểm tra lại.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "8.1",
      "8.3",
      "2.8"
     ],
     "misconception": {
      "right": "AI chỉ xử lí thông tin. Không có cảm biến, AI không biết xung quanh; không có động cơ, AI quyết định xong cũng không cử động được.",
      "wrong": "Bộ não AI tự nhìn và tự chạy, cảm biến và động cơ chỉ là phụ."
     },
     "model": "cambienbonao",
     "predict": {
      "answer": 1,
      "explain": "Cảm biến là giác quan, bộ não AI là nơi quyết định, động cơ là cơ bắp. Thiếu một khâu, robot không tránh được vật cản.",
      "options": [
       "Động cơ chạy trước, cảm biến xem sau",
       "Cảm biến phát hiện vật cản, bộ não quyết định, động cơ lái rẽ",
       "Bộ não tự nhìn thấy vật cản không cần cảm biến"
      ],
      "q": "Khi robot gặp vật cản và tự rẽ tránh, thứ tự hoạt động đúng là gì?"
     },
     "scenario": "Robot giao hàng trong sân trường gặp một chiếc ghế chắn đường. Nó “thấy” ghế, “nghĩ” và tránh đi bằng những bộ phận nào?",
     "slug": "cam-bien-bo-nao-dong-co",
     "title": "Cảm biến – bộ não – động cơ"
    },
    {
     "code": "8.3",
     "goal": "Mô phỏng cách robot hút bụi dùng cảm biến va chạm và thuật toán rẽ hướng để dọn sạch phòng mà không cần người lái.",
     "grades": [
      3,
      4
     ],
     "links": [
      "8.2",
      "8.8",
      "4.6"
     ],
     "misconception": {
      "right": "Nhiều robot vẫn phải dò đường bằng cảm biến và va chạm nhẹ để biết giới hạn phòng; thuật toán rẽ giúp nó dọn tiếp thay vì kẹt lại.",
      "wrong": "Robot hút bụi thuộc sẵn bản đồ mọi ngôi nhà nên không bao giờ va chạm."
     },
     "model": "hutbui",
     "predict": {
      "answer": 1,
      "explain": "Mỗi lần va chạm, cảm biến gửi tín hiệu, chương trình quyết định góc rẽ mới. Lặp lại nhiều lần, robot phủ khắp mặt sàn.",
      "options": [
       "Nó dừng hẳn và chờ người đến cứu",
       "Cảm biến báo va chạm, bộ não ra lệnh rẽ sang hướng khác rồi đi tiếp",
       "Nó đẩy bàn đi chỗ khác"
      ],
      "q": "Robot hút bụi chạm vào chân bàn thì điều gì xảy ra?"
     },
     "scenario": "Robot hút bụi nhà em chạy khắp phòng, chạm tường thì quay đi hướng khác. Ai đang lái nó vậy?",
     "slug": "robot-hut-bui-tim-duong",
     "title": "Robot hút bụi tìm đường"
    },
    {
     "code": "8.4",
     "goal": "Hiểu xe tự lái dùng camera, cảm biến khoảng cách và AI để nhận diện người, vật cản và phanh hoặc rẽ kịp thời.",
     "grades": [
      4,
      5
     ],
     "links": [
      "8.2",
      "2.3",
      "8.10"
     ],
     "misconception": {
      "right": "Cảm biến và AI vẫn có thể nhầm, nhất là khi mưa, tối hoặc bị che khuất. Người đi đường vẫn phải quan sát và qua đường cẩn thận.",
      "wrong": "Xe tự lái không bao giờ sai nên người đi đường không cần chú ý nữa."
     },
     "model": "xetulari",
     "predict": {
      "answer": 0,
      "explain": "Camera, cảm biến đo khoảng cách liên tục gửi dữ liệu; AI nhận diện người và vật cản để quyết định giảm tốc, phanh hoặc rẽ.",
      "options": [
       "Camera và cảm biến thu hình ảnh, khoảng cách rồi AI nhận diện",
       "Xe đoán mò theo thói quen",
       "Người qua đường phải vẫy tay ra hiệu cho xe"
      ],
      "q": "Xe tự lái dựa vào đâu để biết phía trước có người qua đường?"
     },
     "scenario": "Một chiếc xe không người lái tiến gần vạch qua đường ở Đà Nẵng, có bạn nhỏ đang sang đường. Xe “thấy” bạn bằng cách nào và dừng ra sao?",
     "slug": "xe-tu-lai-nhin-duong",
     "title": "Xe tự lái nhìn đường"
    },
    {
     "code": "8.5",
     "goal": "Hiểu cánh tay robot gồm các khớp quay được điều khiển chính xác để gắp, hàn, lắp ráp lặp lại nhiều lần như nhau.",
     "grades": [
      4,
      5
     ],
     "links": [
      "8.2",
      "8.8",
      "8.10"
     ],
     "misconception": {
      "right": "Con người lập trình và giám sát; cánh tay robot thực hiện chính xác, bền bỉ những động tác đã được dạy.",
      "wrong": "Cánh tay robot tự nghĩ ra việc cần làm trong nhà máy."
     },
     "model": "canhtay",
     "predict": {
      "answer": 1,
      "explain": "Mỗi khớp quay một góc chính xác theo chương trình; kết hợp nhiều khớp, đầu kẹp tới đúng điểm cần gắp, lặp lại ổn định.",
      "options": [
       "Nó nhìn và với tay như người",
       "Các khớp quay theo góc đã lập trình, cảm biến kiểm tra vị trí",
       "Nó may mắn gắp trúng"
      ],
      "q": "Cánh tay robot đưa kẹp gắp tới đúng vị trí nhờ điều gì?"
     },
     "scenario": "Trong nhà máy, cánh tay robot gắp từng hộp đặt lên băng chuyền, cả trăm lần vẫn đúng một vị trí. Bí mật nằm ở các khớp của nó.",
     "slug": "canh-tay-robot",
     "title": "Cánh tay robot trong nhà máy"
    },
    {
     "code": "8.6",
     "goal": "Biết robot phẫu thuật là công cụ do bác sĩ điều khiển, giúp tay vững và thao tác chính xác hơn, không tự chữa bệnh.",
     "grades": [
      4,
      5
     ],
     "links": [
      "8.5",
      "8.2",
      "9.8"
     ],
     "misconception": {
      "right": "Robot chỉ hỗ trợ thao tác chính xác dưới sự điều khiển của bác sĩ; kiến thức và trách nhiệm vẫn thuộc về con người.",
      "wrong": "Robot bác sĩ tự khám, tự mổ, con người không cần học y nữa."
     },
     "model": "robotbacsi",
     "predict": {
      "answer": 1,
      "explain": "Robot là cánh tay nối dài vững vàng, lọc rung tay và phóng to hình ảnh. Bác sĩ vẫn là người quan sát, quyết định và chịu trách nhiệm.",
      "options": [
       "Robot tự quyết định mọi thứ",
       "Bác sĩ điều khiển robot và chịu trách nhiệm chuyên môn",
       "Máy tính tự học từ các ca mổ trước rồi làm một mình"
      ],
      "q": "Trong ca mổ có robot hỗ trợ, ai quyết định và chịu trách nhiệm?"
     },
     "scenario": "Trên truyền hình, bác sĩ ngồi ở bàn điều khiển, cánh tay robot nhỏ xíu cử động theo tay bác sĩ trong ca mổ. Ai mới là người chữa bệnh?",
     "slug": "robot-giup-bac-si",
     "title": "Robot giúp bác sĩ"
    },
    {
     "code": "8.7",
     "goal": "Hiểu robot và cảm biến giúp nhà nông tưới đúng chỗ cây khát, gieo hạt, theo dõi sâu bệnh và tiết kiệm nước.",
     "grades": [
      3,
      4
     ],
     "links": [
      "8.2",
      "2.8",
      "8.3"
     ],
     "misconception": {
      "right": "Nhà nông vẫn chọn cây, chăm đất và quyết định; robot hỗ trợ đo đạc, tưới và làm việc lặp lại đều đặn.",
      "wrong": "Dùng robot là nhà nông không cần ra vườn nữa."
     },
     "model": "robotnongnghiep",
     "predict": {
      "answer": 1,
      "explain": "Cảm biến độ ẩm cho biết luống nào đang khát; bộ não ra lệnh tưới đúng chỗ, cây đủ nước mà không lãng phí.",
      "options": [
       "Tưới đều mọi luống cho công bằng",
       "Cảm biến đo độ ẩm đất, luống khô mới được tưới",
       "Nhìn màu trời để đoán"
      ],
      "q": "Robot làm vườn quyết định tưới một luống dựa vào đâu?"
     },
     "scenario": "Vườn rau của ông em có luống khô, luống ẩm. Robot làm vườn biết tưới luống nào, bỏ luống nào nhờ đâu?",
     "slug": "robot-nong-nghiep",
     "title": "Robot trong nông nghiệp"
    },
    {
     "code": "8.8",
     "goal": "Xếp các khối lệnh tiến, rẽ theo đúng thứ tự để đưa robot tới đích, hiểu robot chỉ làm đúng lệnh đã xếp.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "8.3",
      "8.2",
      "5.5"
     ],
     "misconception": {
      "right": "Robot cơ bản chỉ làm theo lệnh đã xếp. Muốn tới đích, em phải chia đường đi thành từng bước rõ ràng.",
      "wrong": "Chỉ cần nói đích đến, robot tự tìm đường đi luôn."
     },
     "model": "khoilenh",
     "predict": {
      "answer": 1,
      "explain": "Robot thực hiện đúng từng lệnh theo thứ tự. Đi sai nghĩa là chương trình cần sửa: kiểm tra lại từng khối và chạy thử.",
      "options": [
       "Robot cố tình không nghe lời",
       "Thứ tự hoặc số khối lệnh em xếp chưa đúng",
       "Robot buồn nên đi chậm lại"
      ],
      "q": "Robot đi sai đường so với ý em, nguyên nhân thường là gì?"
     },
     "scenario": "Robot lớp em đứng ở ô xuất phát, ngôi sao đích ở phía bên kia mê cung nhỏ. Em xếp khối lệnh nào để robot tới nơi?",
     "slug": "lap-trinh-robot-khoi-lenh",
     "title": "Lập trình robot bằng khối lệnh"
    },
    {
     "code": "8.9",
     "goal": "Phân biệt biểu cảm được lập trình của robot với cảm xúc thật: robot không vui, buồn hay yêu thương như con người.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "8.1",
      "6.9",
      "1.5"
     ],
     "misconception": {
      "right": "Robot diễn biểu cảm theo chương trình; nó không cảm thấy vui buồn, không yêu thương. Em vẫn nên đối xử nhẹ nhàng với đồ vật của mình.",
      "wrong": "Robot cười và nói lời yêu thương thì nó cũng có trái tim như người."
     },
     "model": "robotcamxuc",
     "predict": {
      "answer": 1,
      "explain": "Khuôn mặt, giọng nói của robot do con người lập trình để giao tiếp thân thiện. Bên trong chỉ là mạch điện và chương trình, không có cảm xúc thật.",
      "options": [
       "Robot buồn thật như em",
       "Đó là câu nói và biểu cảm được lập trình sẵn, robot không có cảm xúc thật",
       "Robot đang giận em"
      ],
      "q": "Robot nói “tớ buồn” khi hết pin nghĩa là gì?"
     },
     "scenario": "Robot đồ chơi chớp mắt, nói “Tớ vui lắm khi chơi với cậu!”. Nó có thật sự vui không, hay chỉ đang diễn theo chương trình?",
     "slug": "robot-co-cam-xuc-khong",
     "title": "Robot có cảm xúc không?"
    },
    {
     "code": "8.10",
     "goal": "Biết quy tắc an toàn với robot: giữ khoảng cách với bộ phận chuyển động, không chèn tay, tắt nguồn và báo người lớn khi robot trục trặc.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "8.5",
      "8.2",
      "7.10"
     ],
     "misconception": {
      "right": "Robot nào cũng có động cơ, pin và bộ phận chuyển động. Chơi đúng hướng dẫn, giữ khoảng cách và báo người lớn khi trục trặc.",
      "wrong": "Robot đồ chơi nhỏ thì chơi sao cũng an toàn, không cần quy tắc."
     },
     "model": "antoanrobot",
     "predict": {
      "answer": 1,
      "explain": "Bộ phận chuyển động có thể kẹp tay bất ngờ. Giữ khoảng cách, tắt nguồn đúng cách và nhờ người lớn xử lí là an toàn nhất.",
      "options": [
       "Thò tay vào gỡ ngay",
       "Đứng xa, tắt nguồn nếu được hướng dẫn và báo thầy cô",
       "Gõ nhẹ lên vỏ robot rồi chờ nó tự chạy tiếp"
      ],
      "q": "Khi robot đang chuyển động mà bị kẹt, em nên làm gì?"
     },
     "scenario": "Cánh tay robot trong phòng Tin đang quay gắp hộp. Một bạn định đưa tay vào lấy hộp cho nhanh. Em nhắc bạn điều gì?",
     "slug": "an-toan-voi-robot",
     "title": "An toàn khi chơi với robot"
    }
   ],
   "slug": "ai-va-robot",
   "status": "sau",
   "tag": "Bộ não AI trong thân máy biết cử động"
  },
  {
   "color": "#16a34a",
   "desc": "AI có thể sai và thiên kiến; con người chịu trách nhiệm dùng AI cho đúng.",
   "id": 9,
   "name": "Đạo đức AI",
   "nodes": [
    {
     "code": "9.1",
     "goal": "Hiểu AI trả lời dựa trên mẫu đã học nên có thể sai, và biết kiểm chứng trước khi tin.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "1.8",
      "7.3",
      "9.8"
     ],
     "misconception": {
      "right": "AI đoán câu trả lời hợp lí nhất từ dữ liệu đã học nên đôi khi bịa ra điều không có thật; người dùng phải kiểm chứng.",
      "wrong": "AI như cuốn bách khoa toàn thư, nói gì cũng đúng."
     },
     "model": "aicosai",
     "predict": {
      "answer": 1,
      "explain": "AI ghép chữ theo mẫu đã học, không tự biết đúng sai. Giọng tự tin không phải bằng chứng; em cần đối chiếu sách, thầy cô hoặc nguồn đáng tin.",
      "options": [
       "Chắc chắn đúng vì máy không biết nói dối",
       "Chưa chắc đúng, vẫn cần kiểm chứng",
       "Đúng nếu câu trả lời dài"
      ],
      "q": "AI trả lời trôi chảy, tự tin. Điều đó có nghĩa là gì?"
     },
     "scenario": "Bạn Minh hỏi AI: “Cầu Rồng ở Đà Nẵng phun lửa vào những tối nào?” AI trả lời rất tự tin nhưng sai ngày. Cả lớp suýt ghi vào bài thuyết trình. Em sẽ kiểm chứng thế nào trước khi dùng?",
     "slug": "ai-co-the-sai",
     "title": "AI có thể sai"
    },
    {
     "code": "9.2",
     "goal": "Nhận ra AI có thể thiên kiến khi dữ liệu học thiếu đa dạng, và biết cách làm cho AI công bằng hơn.",
     "grades": [
      4,
      5
     ],
     "links": [
      "3.9",
      "3.3",
      "10.4"
     ],
     "misconception": {
      "right": "AI thừa hưởng thiên kiến từ dữ liệu và lựa chọn của con người; muốn công bằng phải dạy bằng dữ liệu đa dạng và kiểm tra với nhiều nhóm người.",
      "wrong": "Máy móc thì luôn khách quan, không bao giờ thiên kiến."
     },
     "model": "congbang",
     "predict": {
      "answer": 1,
      "explain": "AI học từ ví dụ được đưa vào. Thiếu ví dụ đa dạng về giới tính, độ tuổi, vùng miền… AI sẽ đoán sai với những người ít xuất hiện trong dữ liệu.",
      "options": [
       "AI ghét nhóm người đó",
       "Dữ liệu huấn luyện thiếu hình ảnh của nhóm đó",
       "Máy tính chạy quá chậm"
      ],
      "q": "AI nhận diện kém một nhóm người. Nguyên nhân thường gặp nhất là gì?"
     },
     "scenario": "Lớp dạy AI nhận diện “bạn đội mũ bảo hiểm” nhưng chỉ đưa ảnh các bạn nam. Hôm sau AI không nhận ra bạn nữ tóc dài đội mũ. Lỗi nằm ở AI hay ở dữ liệu em đã dạy?",
     "slug": "cong-bang-voi-moi-nguoi",
     "title": "Công bằng với mọi người"
    },
    {
     "code": "9.3",
     "goal": "Biết ghi công phần AI hỗ trợ và phân biệt rõ phần việc của mình với phần máy giúp.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "6.7",
      "9.4",
      "5.7"
     ],
     "misconception": {
      "right": "Phần AI giúp cần được ghi công như khi em trích dẫn sách; phần em tự nghĩ, tự viết mới là của em.",
      "wrong": "Dùng AI giúp một chút thì không cần nói, coi như bài của mình."
     },
     "model": "trungthuc",
     "predict": {
      "answer": 1,
      "explain": "Ghi công rõ ràng giúp thầy cô biết em đã học được gì và AI hỗ trợ ở đâu. Giấu việc dùng AI là không trung thực với thầy cô và với chính mình.",
      "options": [
       "Chép nguyên bài AI viết và kí tên mình",
       "Ghi rõ phần nào AI giúp, phần nào mình tự làm",
       "Đổi vài chữ trong bài AI để không ai biết"
      ],
      "q": "Cách nào là trung thực khi dùng AI làm bài?"
     },
     "scenario": "Em dùng AI gợi ý dàn ý, rồi tự viết bài văn tả sân trường. Khi nộp bài, em ghi thêm dòng: “Dàn ý có AI hỗ trợ, bài viết là của em.” Thầy khen em trung thực. Vì sao dòng ghi đó quan trọng?",
     "slug": "trung-thuc-khi-dung-ai",
     "title": "Trung thực khi dùng AI"
    },
    {
     "code": "9.4",
     "goal": "Phân biệt dùng AI để học (gợi ý, giải thích) với để AI làm hộ toàn bộ bài tập.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "9.3",
      "5.8",
      "1.10"
     ],
     "misconception": {
      "right": "Bài tập là để luyện cho bộ não của em. Để AI làm hộ giống như nhờ bạn tập thể dục hộ: bạn khỏe lên, em thì không.",
      "wrong": "Bài tập nộp đúng hết là đã học giỏi, ai làm cũng được."
     },
     "model": "lamho",
     "predict": {
      "answer": 1,
      "explain": "AI gợi ý và kiểm tra giúp em hiểu bài; AI làm hộ thì vở đầy chữ nhưng đầu em trống, đến lúc kiểm tra sẽ không tự làm được.",
      "options": [
       "Nhờ AI giải hết, chép lại cho đẹp",
       "Hỏi AI gợi ý cách nghĩ, tự làm, rồi nhờ AI kiểm tra",
       "Nhờ AI làm bài kiểm tra hộ"
      ],
      "q": "Cách dùng AI nào giúp em học thật?"
     },
     "scenario": "Tối nay có bài toán khó. Bạn An bảo AI giải hết rồi chép vào vở cho nhanh. Bạn Bình chỉ hỏi AI gợi ý bước đầu, rồi tự giải tiếp. Sáng mai kiểm tra, ai sẽ làm được bài tương tự?",
     "slug": "ai-lam-ho-bai",
     "title": "AI làm hộ bài: nên hay không?"
    },
    {
     "code": "9.5",
     "goal": "Biết bảo vệ thông tin riêng tư của mình và bạn bè khi dùng AI và chia sẻ trên mạng.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "3.5",
      "5.9",
      "7.7"
     ],
     "misconception": {
      "right": "Trong ảnh còn có bạn bè; quyền riêng tư của các bạn cũng quan trọng như của em, cần được các bạn đồng ý.",
      "wrong": "Ảnh của mình chụp thì mình muốn đăng đâu cũng được."
     },
     "model": "riengtu",
     "predict": {
      "answer": 1,
      "explain": "Khuôn mặt, tên, trường lớp là thông tin riêng tư của mỗi bạn. Hỏi ý kiến trước là tôn trọng bạn và giữ an toàn cho cả lớp.",
      "options": [
       "Đăng ngay vì ảnh đẹp",
       "Hỏi ý kiến các bạn và người lớn trước",
       "Chỉ cần che mặt mình là đủ"
      ],
      "q": "Trước khi đăng ảnh có mặt bạn bè lên mạng, em nên làm gì?"
     },
     "scenario": "Em chụp ảnh cả lớp trong giờ ra chơi, định gửi cho AI để làm tranh hoạt hình rồi đăng lên mạng. Trong ảnh có mặt rõ của nhiều bạn. Em cần làm gì trước khi gửi và đăng?",
     "slug": "rieng-tu-cua-em-va-ban",
     "title": "Riêng tư của em và bạn"
    },
    {
     "code": "9.6",
     "goal": "Hiểu AI chạy trên máy chủ tốn điện, nên cần dùng AI vừa đủ, đúng việc để tiết kiệm năng lượng.",
     "grades": [
      4,
      5
     ],
     "links": [
      "9.10",
      "10.2",
      "1.6"
     ],
     "misconception": {
      "right": "AI chạy trên máy chủ thật, tốn điện và nước làm mát; dùng vừa đủ, đúng mục đích là lựa chọn có trách nhiệm.",
      "wrong": "AI là phần mềm vô hình nên không tốn gì của Trái Đất."
     },
     "model": "moitruong",
     "predict": {
      "answer": 1,
      "explain": "Huấn luyện và chạy AI cần nhiều máy tính mạnh, tiêu thụ nhiều điện. Dùng AI đúng việc, không tạo thừa, là cách em góp phần tiết kiệm năng lượng.",
      "options": [
       "AI thải khói trực tiếp từ màn hình",
       "Máy chủ chạy AI tốn điện, điện sản xuất có thể gây ô nhiễm",
       "AI làm cây xanh chậm lớn"
      ],
      "q": "Vì sao dùng AI quá nhiều, không cần thiết lại hại môi trường?"
     },
     "scenario": "Cả lớp thi nhau nhờ AI tạo hàng trăm bức tranh giống hệt nhau cho vui. Thầy hỏi: “Mỗi lần AI vẽ, máy chủ ở đâu đó phải chạy và tốn điện. Ta nên dùng thế nào cho vừa đủ?”",
     "slug": "ai-va-moi-truong",
     "title": "AI và môi trường"
    },
    {
     "code": "9.7",
     "goal": "Hiểu AI làm thay đổi một số công việc, đồng thời tạo ra việc mới cần kĩ năng của con người.",
     "grades": [
      5
     ],
     "links": [
      "10.9",
      "8.5",
      "9.10"
     ],
     "misconception": {
      "right": "Việc làm biến đổi chứ không biến mất hết; người biết dùng AI và có kĩ năng con người sẽ có nhiều cơ hội mới.",
      "wrong": "AI sẽ lấy hết việc làm, học gì cũng vô ích."
     },
     "model": "vieclam",
     "predict": {
      "answer": 1,
      "explain": "AI giỏi việc lặp lại, tính toán nhanh; con người vẫn cần cho sáng tạo, chăm sóc, phán đoán và giao tiếp. Học kĩ năng mới giúp em thích ứng.",
      "options": [
       "Mọi nghề đều biến mất",
       "Công việc thay đổi: máy làm phần lặp lại, người làm phần cần sáng tạo và tình cảm",
       "Con người không cần học nữa"
      ],
      "q": "Khi AI giỏi làm một phần công việc, điều gì thường xảy ra?"
     },
     "scenario": "Ở bưu điện, máy tự phân loại thư rất nhanh; nhưng vẫn cần người giao thư thân thiện, biết đường làng ngõ xóm. Nghề nào quanh em đang thay đổi vì máy móc và AI?",
     "slug": "viec-lam-thay-doi-vi-ai",
     "title": "Việc làm thay đổi vì AI"
    },
    {
     "code": "9.8",
     "goal": "Hiểu con người — người tạo ra và người sử dụng — chịu trách nhiệm về hậu quả khi dùng AI, không đổ lỗi cho máy.",
     "grades": [
      5
     ],
     "links": [
      "9.1",
      "7.7",
      "10.5"
     ],
     "misconception": {
      "right": "Con người chọn dùng AI, chọn tin hay kiểm chứng, nên con người chịu trách nhiệm; AI chỉ là công cụ.",
      "wrong": "Máy làm sai thì máy chịu, người dùng vô can."
     },
     "model": "trachnhiem",
     "predict": {
      "answer": 1,
      "explain": "AI không có ý thức hay trách nhiệm như con người. Người dùng, người tạo ra hệ thống phải kiểm tra và chịu trách nhiệm về quyết định của mình.",
      "options": [
       "AI, vì AI tự viết",
       "Em — người quyết định đăng mà không kiểm chứng",
       "Không ai cả"
      ],
      "q": "AI đưa thông tin sai và em đăng lên mà không kiểm tra. Ai chịu trách nhiệm?"
     },
     "scenario": "Em dùng AI viết lời giới thiệu cho lớp nhưng không kiểm tra, trong bài có thông tin sai về trường. Khi thầy hỏi, em định nói: “AI viết thế, không phải lỗi của em.” Nói vậy có đúng không?",
     "slug": "ai-chiu-trach-nhiem",
     "title": "Ai chịu trách nhiệm?"
    },
    {
     "code": "9.9",
     "goal": "Cùng xây bộ quy tắc dùng AI trong lớp: trung thực, kiểm chứng, riêng tư, tử tế và hỏi người lớn khi phân vân.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "9.3",
      "9.5",
      "10.3"
     ],
     "misconception": {
      "right": "Khi cả lớp cùng bàn và thống nhất quy tắc, mọi người hiểu lí do và tự giác làm theo tốt hơn.",
      "wrong": "Quy tắc là việc của thầy cô, học sinh chỉ cần nghe theo."
     },
     "model": "quytac",
     "predict": {
      "answer": 1,
      "explain": "Quy tắc tốt giúp cả lớp dùng AI trung thực, an toàn và tử tế: ghi công, kiểm chứng, bảo vệ riêng tư, không làm hộ bài kiểm tra.",
      "options": [
       "Được dùng AI làm hộ bài kiểm tra",
       "Ghi công khi AI hỗ trợ và kiểm chứng trước khi tin",
       "Gửi ảnh bạn bè cho AI thoải mái"
      ],
      "q": "Quy tắc nào sau đây nên có trong bảng quy tắc AI của lớp?"
     },
     "scenario": "Thầy giao cả lớp tự soạn “Quy tắc AI của lớp em” dán ở góc lớp. Mỗi tổ đề xuất một điều. Điều nào nên có, điều nào không nên đưa vào bảng quy tắc?",
     "slug": "quy-tac-ai-cua-lop-em",
     "title": "Quy tắc AI của lớp em"
    },
    {
     "code": "9.10",
     "goal": "Tổng kết miền Đạo đức AI: em là người chủ nhỏ thông minh, tử tế, tỉnh táo khi dùng AI.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "1.10",
      "9.9",
      "10.10"
     ],
     "misconception": {
      "right": "Người chủ giỏi dùng công cụ đúng việc, tử tế với mọi người và tỉnh táo trước sai sót của máy.",
      "wrong": "Làm chủ AI là bắt AI phục vụ mọi ý thích của mình."
     },
     "model": "chunhottute",
     "predict": {
      "answer": 1,
      "explain": "Làm chủ AI là biết dạy AI bằng dữ liệu tốt, kiểm chứng kết quả, ra lệnh rõ ràng và chịu trách nhiệm — không phó mặc cho máy.",
      "options": [
       "Ra lệnh cho AI làm mọi việc thay mình",
       "Hiểu AI, kiểm chứng AI và quyết định dùng AI cho việc tốt",
       "Không bao giờ dùng AI nữa"
      ],
      "q": "“Người chủ nhỏ” của AI nghĩa là gì?"
     },
     "scenario": "Ba tình huống trong một ngày: AI trả lời sai một mốc lịch sử, bạn nhờ em dùng AI làm hộ bài, một trang lạ xin ảnh của em. Người chủ nhỏ tử tế và tỉnh táo sẽ xử lí từng việc thế nào?",
     "slug": "nguoi-chu-nho-tu-te",
     "title": "Người chủ nhỏ tử tế"
    }
   ],
   "slug": "dao-duc-ai",
   "status": "sau",
   "tag": "Dùng AI công bằng, trung thực, tử tế"
  },
  {
   "color": "#ea580c",
   "desc": "Tổng kết hành trình bằng dự án nhỏ: em thiết kế trợ lí AI giúp lớp mình.",
   "id": 10,
   "name": "Em làm chủ AI",
   "nodes": [
    {
     "code": "10.1",
     "goal": "Ôn lại ba vai của người làm chủ AI: dạy AI, kiểm chứng AI và ra lệnh cho AI.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "1.10",
      "9.10",
      "10.10"
     ],
     "misconception": {
      "right": "Học AI là học cách dạy máy, kiểm tra máy và điều khiển máy bằng lệnh rõ ràng, có trách nhiệm.",
      "wrong": "Học AI chỉ là học cách bấm nút cho máy làm thay."
     },
     "model": "onlai",
     "predict": {
      "answer": 1,
      "explain": "Em dạy AI bằng dữ liệu tốt, kiểm chứng kết quả AI đưa ra, và ra lệnh bằng prompt rõ ràng — đó là ba vai xuyên suốt hành trình.",
      "options": [
       "Chơi, xem, chép",
       "Dạy AI, kiểm chứng AI, ra lệnh cho AI",
       "Mua, bán, sửa máy"
      ],
      "q": "Ba vai của người làm chủ AI trong AIVERSE là gì?"
     },
     "scenario": "Chín miền đã qua: em đã dạy AI phân biệt mèo – chó, kiểm chứng ảnh giả, viết prompt vai – nhiệm vụ – định dạng. Hôm nay lớp nhìn lại bản đồ hành trình trước khi bắt đầu dự án cuối.",
     "slug": "on-lai-hanh-trinh-ai",
     "title": "Ôn lại hành trình AI"
    },
    {
     "code": "10.2",
     "goal": "Chọn một vấn đề thật, vừa sức của lớp để dự án trợ lí AI giải quyết.",
     "grades": [
      4,
      5
     ],
     "links": [
      "9.6",
      "10.3",
      "3.1"
     ],
     "misconception": {
      "right": "Dự án hay là dự án giải quyết việc thật của lớp, làm được, kiểm chứng được và giúp ích thật.",
      "wrong": "Dự án càng hoành tráng, càng xa đời sống càng hay."
     },
     "model": "chonvande",
     "predict": {
      "answer": 1,
      "explain": "Dự án tốt bắt đầu từ vấn đề gần gũi, vừa sức, có dữ liệu thu thập được và kiểm tra được kết quả ngay trong lớp.",
      "options": [
       "Dự đoán thời tiết cả năm cho cả nước",
       "Nhắc lịch tưới cây và trực nhật của lớp",
       "Lái xe đưa học sinh đi học"
      ],
      "q": "Vấn đề nào phù hợp nhất cho dự án AI của học sinh lớp 4–5?"
     },
     "scenario": "Lớp hay quên tưới cây góc lớp, thư viện mini hay thất lạc sách, giờ ra chơi hay tranh nhau sân bóng. Tổ em sẽ chọn vấn đề nào để trợ lí AI giúp được thật?",
     "slug": "chon-van-de-cua-lop-em",
     "title": "Chọn vấn đề của lớp em"
    },
    {
     "code": "10.3",
     "goal": "Thiết kế trợ lí AI trên giấy: nó giúp ai, nhận dữ liệu gì, trả lời ra sao và giới hạn ở đâu.",
     "grades": [
      4,
      5
     ],
     "links": [
      "10.2",
      "10.4",
      "9.9"
     ],
     "misconception": {
      "right": "Vẽ thiết kế trước giúp cả tổ thống nhất, tránh làm thừa và lường trước rủi ro riêng tư, sai sót.",
      "wrong": "Cứ làm trước, nghĩ sau; thiết kế chỉ tốn thời gian."
     },
     "model": "thietketroli",
     "predict": {
      "answer": 1,
      "explain": "Thiết kế rõ người dùng, dữ liệu, đầu ra và giới hạn giúp dự án an toàn, đúng việc và dễ kiểm tra khi dạy thử.",
      "options": [
       "Chỉ cần tên thật kêu",
       "Giúp ai, dữ liệu vào, kết quả ra và giới hạn an toàn",
       "Màu sắc của biểu tượng"
      ],
      "q": "Bản thiết kế trợ lí AI tốt cần ghi rõ điều gì?"
     },
     "scenario": "Tổ em vẽ bản thiết kế “Bạn Nhắc Việc”: nhận lịch trực nhật, nhắc trước giờ ra chơi, nhưng không tự ý nhắn cho phụ huynh. Vì sao phải ghi rõ cả điều trợ lí không được làm?",
     "slug": "thiet-ke-tro-li-ai",
     "title": "Thiết kế trợ lí AI"
    },
    {
     "code": "10.4",
     "goal": "Thu thập dữ liệu sạch, đa dạng, có xin phép cho dự án và ghi nhãn cẩn thận.",
     "grades": [
      4,
      5
     ],
     "links": [
      "3.3",
      "3.4",
      "9.2"
     ],
     "misconception": {
      "right": "Dữ liệu bẩn, nhãn sai dạy AI học sai; chất lượng và sự đa dạng quan trọng hơn số lượng đơn thuần.",
      "wrong": "Càng nhiều dữ liệu càng tốt, nhãn sai một chút không sao."
     },
     "model": "thuthap",
     "predict": {
      "answer": 1,
      "explain": "Dữ liệu đa dạng, nhãn đúng và thu thập có phép giúp AI học đúng mẫu và không thiên kiến, đồng thời tôn trọng người khác.",
      "options": [
       "10 ảnh giống hệt nhau chụp một góc",
       "Nhiều ảnh đa dạng, gắn nhãn đúng, có xin phép khi chụp người",
       "Ảnh tải bừa trên mạng, không rõ nguồn"
      ],
      "q": "Bộ dữ liệu nào giúp AI học tốt và công bằng nhất?"
     },
     "scenario": "Dự án nhận diện lá cây sân trường cần ảnh lá bàng, phượng, lộc vừng chụp ở nhiều góc, nhiều buổi. Tổ em phân công chụp và gắn nhãn. Dữ liệu thế nào mới gọi là tốt?",
     "slug": "thu-thap-du-lieu-du-an",
     "title": "Thu thập dữ liệu cho dự án"
    },
    {
     "code": "10.5",
     "goal": "Dạy thử trợ lí, kiểm tra bằng ví dụ mới chưa từng học và ghi lại lỗi để sửa.",
     "grades": [
      4,
      5
     ],
     "links": [
      "4.10",
      "3.8",
      "10.8"
     ],
     "misconception": {
      "right": "Đúng trên dữ liệu cũ có thể chỉ là học thuộc; phải thử với dữ liệu mới và nhiều tình huống khác nhau.",
      "wrong": "AI đoán đúng ảnh đã học nghĩa là đã giỏi, không cần kiểm tra thêm."
     },
     "model": "daythu",
     "predict": {
      "answer": 1,
      "explain": "Ví dụ mới cho thấy AI có vận dụng được điều đã học vào tình huống lạ hay không; lỗi ghi lại được dùng để bổ sung dữ liệu và dạy lại.",
      "options": [
       "Để AI bất ngờ cho vui",
       "Để biết AI có thật sự hiểu mẫu hay chỉ học thuộc",
       "Không cần, kiểm tra bằng ảnh cũ là đủ"
      ],
      "q": "Vì sao phải kiểm tra AI bằng ví dụ mới, chưa đưa vào lúc dạy?"
     },
     "scenario": "Trợ lí nhận diện lá cây đoán đúng hết ảnh đã học, nhưng gặp lá phượng chụp ngược sáng lại đoán thành lá bàng. Tổ em ghi lỗi vào sổ kiểm tra. Bước tiếp theo nên làm gì?",
     "slug": "day-thu-va-kiem-tra",
     "title": "Dạy thử và kiểm tra"
    },
    {
     "code": "10.6",
     "goal": "Viết prompt vai – nhiệm vụ – định dạng rõ ràng để AI hỗ trợ đúng việc của dự án.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "5.3",
      "5.2",
      "9.3"
     ],
     "misconception": {
      "right": "AI không đọc được ý nghĩ; lệnh càng rõ vai – nhiệm vụ – định dạng, kết quả càng đúng việc.",
      "wrong": "Prompt càng ngắn càng thông minh, AI tự hiểu hết ý mình."
     },
     "model": "promptduan",
     "predict": {
      "answer": 1,
      "explain": "Prompt rõ vai, nhiệm vụ, đối tượng, độ dài và định dạng giúp AI trả lời đúng nhu cầu; sau đó em vẫn đọc lại và sửa bằng lời của mình.",
      "options": [
       "“Viết hay vào nhé”",
       "“Bạn là MC lớp 5. Viết 5 câu giới thiệu dự án Bạn Nhắc Việc cho phụ huynh, giọng vui vẻ, có nhắc cách lớp kiểm chứng.”",
       "“Làm giúp mình với”"
      ],
      "q": "Prompt nào rõ ràng nhất?"
     },
     "scenario": "Tổ em nhờ AI soạn lời giới thiệu dự án. Prompt đầu tiên chỉ ghi “viết giới thiệu đi” và nhận về đoạn văn dài, lạc đề. Em sửa prompt thế nào để AI giúp đúng ý?",
     "slug": "viet-prompt-cho-du-an",
     "title": "Viết prompt cho dự án"
    },
    {
     "code": "10.7",
     "goal": "Trình bày dự án mạch lạc: vấn đề, cách làm, dữ liệu, kết quả kiểm tra và điều đã học.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "10.5",
      "9.3",
      "10.8"
     ],
     "misconception": {
      "right": "Trình bày hay là kể rõ vấn đề, cách giải quyết và bằng chứng, bằng lời của chính em.",
      "wrong": "Trình bày hay là nói thật nhanh, thật nhiều thuật ngữ khó."
     },
     "model": "trinhbay",
     "predict": {
      "answer": 1,
      "explain": "Người nghe tin khi thấy vấn đề thật, quá trình làm, kết quả kiểm chứng và sự trung thực về giới hạn — không phải lời khen suông.",
      "options": [
       "Chỉ khoe AI rất thông minh",
       "Vấn đề thật, cách làm, bằng chứng kiểm tra và giới hạn của sản phẩm",
       "Đọc nguyên văn bài AI viết hộ"
      ],
      "q": "Bài trình bày dự án AI thuyết phục nhất khi có gì?"
     },
     "scenario": "Ngày hội dự án, mỗi tổ có ít phút trình bày trước lớp. Tổ em chuẩn bị mở đầu bằng câu chuyện cây góc lớp héo vì quên tưới, rồi mới giới thiệu trợ lí nhắc việc. Vì sao bắt đầu bằng vấn đề thật lại thuyết phục?",
     "slug": "trinh-bay-san-pham",
     "title": "Trình bày sản phẩm"
    },
    {
     "code": "10.8",
     "goal": "Lắng nghe góp ý, chọn ý đúng để cải tiến dự án và kiểm tra lại sau khi sửa.",
     "grades": [
      4,
      5
     ],
     "links": [
      "10.5",
      "4.6",
      "10.7"
     ],
     "misconception": {
      "right": "Mọi sản phẩm thật đều tốt lên nhờ vòng lặp: làm thử, nhận góp ý, cải tiến, kiểm tra lại.",
      "wrong": "Sản phẩm tốt là sản phẩm không ai chê được điểm nào ngay từ đầu."
     },
     "model": "gopy",
     "predict": {
      "answer": 1,
      "explain": "Góp ý là dữ liệu quý để cải tiến. Kiểm chứng góp ý, sửa có chọn lọc và thử lại giúp sản phẩm tốt dần qua từng vòng.",
      "options": [
       "Giận và bỏ dự án",
       "Lắng nghe, kiểm tra góp ý có đúng không, sửa rồi thử lại",
       "Tranh cãi đến cùng rằng mình đúng"
      ],
      "q": "Khi nhận góp ý chưa hay về dự án, cách làm đúng là gì?"
     },
     "scenario": "Bạn lớp bên góp ý: “Trợ lí nhắc việc nhắc quá nhiều lần, hơi phiền.” Tổ em hơi buồn nhưng ghi lại, giảm số lần nhắc và thử lại một tuần. Đó là tinh thần của người làm sản phẩm thật.",
     "slug": "nhan-gop-y-cai-tien",
     "title": "Nhận góp ý và cải tiến"
    },
    {
     "code": "10.9",
     "goal": "Khám phá các nghề dùng AI và kĩ năng con người cần rèn từ bây giờ.",
     "grades": [
      5
     ],
     "links": [
      "9.7",
      "8.6",
      "8.7"
     ],
     "misconception": {
      "right": "AI ứng dụng trong y tế, nông nghiệp, giáo dục, nghệ thuật…; kiến thức nhiều môn và kĩ năng con người đều quý.",
      "wrong": "Muốn làm việc với AI thì chỉ cần giỏi máy tính, môn khác không quan trọng."
     },
     "model": "nghenghiep",
     "predict": {
      "answer": 1,
      "explain": "AI mạnh ở tốc độ và mẫu lặp lại; con người nổi bật ở sáng tạo, thấu cảm, phán đoán và khả năng học suốt đời.",
      "options": [
       "Học thuộc lòng mọi thứ máy đã nhớ",
       "Sáng tạo, giao tiếp, kiểm chứng và học điều mới",
       "Không cần kĩ năng nào"
      ],
      "q": "Kĩ năng nào vẫn rất cần trong thời AI?"
     },
     "scenario": "Bác sĩ dùng AI hỗ trợ đọc ảnh chụp, nông dân dùng cảm biến và AI theo dõi ruộng, thầy cô dùng AI soạn gợi ý bài tập rồi tự kiểm chứng. Nghề nào làm em tò mò nhất?",
     "slug": "nghe-nghiep-cung-ai",
     "title": "Nghề nghiệp cùng AI"
    },
    {
     "code": "10.10",
     "goal": "Nhận huy hiệu Người làm chủ AI sau khi hoàn thành dự án: biết dạy AI, kiểm chứng AI và ra lệnh cho AI.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "10.1",
      "9.10",
      "1.10"
     ],
     "misconception": {
      "right": "Huy hiệu là cột mốc bắt đầu: AI còn thay đổi nhanh, người làm chủ tiếp tục học, kiểm chứng và sáng tạo.",
      "wrong": "Nhận huy hiệu là học xong AI, không cần học thêm nữa."
     },
     "model": "huyhieu",
     "predict": {
      "answer": 1,
      "explain": "Huy hiệu ghi nhận ba vai làm chủ — dạy, kiểm chứng, ra lệnh — cùng thái độ thông minh, tử tế, tỉnh táo khi dùng AI.",
      "options": [
       "Em để AI làm mọi việc thay mình",
       "Em biết dạy AI, kiểm chứng AI, ra lệnh cho AI và chịu trách nhiệm",
       "Em không bao giờ chạm vào AI nữa"
      ],
      "q": "Huy hiệu Người làm chủ AI ghi nhận điều gì?"
     },
     "scenario": "Cuối hành trình, lớp trao huy hiệu Người làm chủ AI cho những bạn đã hoàn thành dự án, kiểm chứng cẩn thận và dùng AI tử tế. Em tự nhìn lại: mình đã làm chủ AI ở những điểm nào?",
     "slug": "huy-hieu-nguoi-lam-chu-ai",
     "title": "Huy hiệu Người làm chủ AI"
    }
   ],
   "slug": "em-lam-chu-ai",
   "status": "sau",
   "tag": "Dự án cuối: dạy AI, kiểm chứng AI, ra lệnh cho AI"
  }
 ],
 "entries": [
  {
   "id": "kham-pha",
   "icon": "flask",
   "title": "Em muốn khám phá AI",
   "desc": "Đi theo điều mình tò mò: AI nhìn, nghe, học và sáng tạo thế nào.",
   "target": "root"
  },
  {
   "id": "day-ai",
   "icon": "bolt",
   "title": "Em muốn dạy AI",
   "desc": "Tự chọn dữ liệu dạy AI phân biệt mèo và chó, thấy AI thiên kiến ra sao.",
   "target": "4.3"
  },
  {
   "id": "tinh-tao",
   "icon": "shield",
   "title": "Em muốn tỉnh táo trên mạng",
   "desc": "Làm thám tử kiểm chứng ảnh giả, tin giả và lừa đảo trúng thưởng.",
   "target": "7.3"
  },
  {
   "id": "ra-lenh",
   "icon": "book",
   "title": "Em muốn ra lệnh giỏi",
   "desc": "Ghép vai – nhiệm vụ – định dạng để AI giúp đúng việc mình cần.",
   "target": "5.3"
  }
 ],
 "orbits": [
  {
   "id": 1,
   "name": "Khởi hành",
   "focus": "AI là gì, AI quanh em, dữ liệu và prompt đầu tiên. Ít chữ, kết quả hiện rõ.",
   "audience": "Người mới bắt đầu",
   "time": "5–10 phút mỗi nút",
   "steps": [
    "1.1",
    "1.3",
    "1.5",
    "2.3",
    "3.1",
    "5.1",
    "5.2",
    "7.5",
    "8.1",
    "9.3"
   ]
  },
  {
   "id": 2,
   "name": "Dạy AI",
   "focus": "Dữ liệu, gắn nhãn, phân loại và thiên kiến: tự tay dạy AI rồi kiểm tra AI học tốt chưa.",
   "audience": "Người đã quen máy tính",
   "time": "10–15 phút mỗi nút",
   "steps": [
    "3.2",
    "3.3",
    "3.4",
    "4.1",
    "4.2",
    "4.3",
    "3.9",
    "4.6",
    "4.10",
    "9.2"
   ]
  },
  {
   "id": 3,
   "name": "Tỉnh táo",
   "focus": "Ảnh giả, tin giả, lừa đảo: dừng lại, kiểm chứng, hỏi người lớn trước khi tin và chia sẻ.",
   "audience": "Thám tử tập sự",
   "time": "10–20 phút mỗi ca",
   "steps": [
    "7.1",
    "7.2",
    "7.3",
    "7.4",
    "7.6",
    "7.7",
    "6.6",
    "9.1",
    "7.10"
   ]
  },
  {
   "id": 4,
   "name": "Làm chủ AI",
   "focus": "Ra lệnh giỏi, sáng tạo cùng AI, đạo đức AI và dự án cuối: em thiết kế trợ lí AI cho lớp mình.",
   "audience": "Người chủ nhỏ",
   "time": "15–20 phút mỗi nút",
   "steps": [
    "5.3",
    "5.5",
    "6.1",
    "6.10",
    "9.4",
    "9.9",
    "10.2",
    "10.3",
    "10.5",
    "10.10"
   ]
  }
 ],
 "diagnosisCases": [
  {
   "symptom": "Ảnh cá voi bay trên sông Hàn lan truyền, kêu gọi chia sẻ gấp, không báo nào đưa tin.",
   "causes": [
    "Cá voi thật bay được",
    "Ảnh ghép hoặc ảnh AI tạo, cần kiểm chứng nguồn",
    "Máy ảnh chụp nhầm"
   ],
   "answer": 1,
   "fix": "Dừng lại, kiểm tra nguồn đăng và đối chiếu báo chính thống, hỏi người lớn trước khi tin hay chia sẻ.",
   "link": "7.3"
  },
  {
   "symptom": "Tin nhắn báo trúng thưởng iPhone, yêu cầu bấm link và nhập họ tên, số điện thoại, mật khẩu.",
   "causes": [
    "Quà thật của hãng",
    "Lừa đảo lấy thông tin cá nhân",
    "Tin nhắn của nhà trường"
   ],
   "answer": 1,
   "fix": "Không bấm link, không nhập thông tin. Báo ngay cho người lớn và xóa tin nhắn.",
   "link": "7.4"
  },
  {
   "symptom": "AI trả lời một sự kiện lịch sử nghe rất chắc chắn nhưng khác sách giáo khoa.",
   "causes": [
    "Sách giáo khoa sai",
    "AI có thể bịa, cần kiểm chứng lại",
    "AI luôn đúng"
   ],
   "answer": 1,
   "fix": "Đối chiếu sách giáo khoa và nguồn tin cậy; AI đoán theo dữ liệu nên vẫn có thể sai.",
   "link": "9.1"
  },
  {
   "symptom": "Bạn lạ trên mạng xin ảnh và địa chỉ nhà, hứa tặng quà trong trò chơi điện tử.",
   "causes": [
    "Bạn tốt bụng",
    "Nguy hiểm: không đưa thông tin cá nhân cho người lạ",
    "Chỉ cần gửi ảnh thôi"
   ],
   "answer": 1,
   "fix": "Không gửi, chặn và báo người lớn ngay.",
   "link": "7.6"
  },
  {
   "symptom": "AI nhận diện ảnh bạn học sinh da sẫm màu kém hơn hẳn các bạn khác.",
   "causes": [
    "Máy ảnh hỏng",
    "Dữ liệu huấn luyện thiếu đa dạng gây thiên kiến",
    "Bạn đứng sai chỗ"
   ],
   "answer": 1,
   "fix": "Dữ liệu nuôi AI cần đa dạng và công bằng với mọi người.",
   "link": "3.9"
  },
  {
   "symptom": "Bài văn AI viết hộ nộp nguyên văn, thầy hỏi lại thì em không giải thích được.",
   "causes": [
    "AI giỏi nên cứ nộp",
    "Chưa trung thực và em không học được gì",
    "Thầy sẽ không biết"
   ],
   "answer": 1,
   "fix": "Dùng AI gợi ý dàn ý rồi tự viết, ghi rõ phần có AI hỗ trợ.",
   "link": "9.4"
  }
 ]
};
