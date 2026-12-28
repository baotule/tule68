/* DATAVERSE — Vũ Trụ Dữ Liệu · dữ liệu 100 nút (10 miền × 10 nút)
   Khuôn ROBOVERSE/COSPUTER: mỗi nút code, title, grades, model, goal, situation,
   predict {q, options[3], answer, explain}, observe, explain,
   misconception {wrong, right}, apply, links[3 mã], slug.
   Số liệu trong nội dung là minh họa lớp học, tính đúng số học. */
window.DATA_DATA = {
 "domains": [
  {
   "id": 1,
   "name": "Thu thập dữ liệu",
   "tag": "Đi săn số liệu thật",
   "color": "#14b8a6",
   "status": "sau",
   "desc": "Mọi kết luận bắt đầu từ cách thu thập: đếm có dấu, hỏi đúng người, ghi đúng đơn vị và tôn trọng người được hỏi.",
   "slug": "thu-thap-du-lieu",
   "nodes": [
    {
     "code": "1.1",
     "title": "Quan sát và đếm",
     "grades": [
      3,
      4,
      5
     ],
     "model": "survey",
     "goal": "Đếm có hệ thống bằng cách chia khu vực và đánh dấu từng vật đã đếm để không sót, không trùng.",
     "situation": "Đếm ghế trống trong nhà ăn, em đếm vội hai lần ra hai số khác nhau: 23 và 27 ghế.",
     "predict": {
      "q": "Cách đếm nào cho kết quả đáng tin nhất?",
      "options": [
       "Đếm thật nhanh ba lần rồi lấy số lớn nhất",
       "Nhìn bao quát rồi ước lượng một con số tròn",
       "Chia nhà ăn thành từng dãy, đánh dấu từng ghế đã đếm rồi cộng các dãy lại"
      ],
      "answer": 2,
      "explain": "Đánh dấu biến việc đếm thành việc kiểm chứng được: ghế chưa có dấu là ghế chưa đếm, không thể sót hay trùng."
     },
     "observe": "Chạm vào từng ghế trên sa bàn: ghế đổi màu, bộ đếm tăng một; ghế chưa đếm vẫn sáng rõ để em rà soát.",
     "explain": "Đếm đáng tin là đếm có dấu vết: chia nhỏ khu vực, đánh dấu từng vật, cộng từng phần và kiểm lại phần chưa dấu.",
     "apply": "Đếm số sách trên một kệ thư viện theo từng ngăn, ghi bảng kiểm từng ngăn rồi cộng tổng.",
     "misconception": {
      "wrong": "Đếm càng nhanh càng giỏi và càng chính xác.",
      "right": "Đếm nhanh dễ sót và trùng; chậm mà có đánh dấu mới cho số liệu dùng được."
     },
     "links": [
      "1.10",
      "1.2",
      "2.2"
     ],
     "slug": "quan-sat-va-dem"
    },
    {
     "code": "1.2",
     "title": "Khảo sát lớp em",
     "grades": [
      3,
      4,
      5
     ],
     "model": "survey",
     "goal": "Khảo sát cả lớp bằng cùng một câu hỏi, mỗi bạn một lựa chọn, để biết ý kiến của tập thể.",
     "situation": "Lớp em có 32 bạn, cô muốn biết món ăn sáng nào được cả lớp yêu thích nhất để báo căng tin.",
     "predict": {
      "q": "Để trả lời đúng câu hỏi của cô, em cần hỏi ai?",
      "options": [
       "Hỏi 5 bạn thân nhất rồi suy ra cho cả lớp",
       "Hỏi tất cả 32 bạn, mỗi bạn chọn đúng một món",
       "Hỏi cô giáo đoán xem lớp thích món gì"
      ],
      "answer": 1,
      "explain": "Muốn nói về cả lớp thì phải nghe cả lớp: mỗi bạn một phiếu, không bạn nào bị bỏ sót hay được tính hai lần."
     },
     "observe": "Từng phiếu bầu rơi vào cột món ăn tương ứng; cột mọc cao dần và bộ đếm phiếu tiến về đủ 32.",
     "explain": "Khảo sát tốt gồm ba điều: cùng một câu hỏi cho mọi người, mỗi người một lựa chọn, đếm đủ không sót.",
     "apply": "Khảo sát môn học yêu thích của lớp bằng phiếu giấy, kiểm tra tổng phiếu bằng sĩ số lớp.",
     "misconception": {
      "wrong": "Hỏi vài bạn là đủ biết ý cả lớp.",
      "right": "Vài bạn chỉ nói thay cho chính họ; muốn kết luận về cả lớp phải hỏi đủ hoặc chọn mẫu cẩn thận."
     },
     "links": [
      "1.1",
      "1.3",
      "2.3"
     ],
     "slug": "khao-sat-lop-em"
    },
    {
     "code": "1.3",
     "title": "Phiếu hỏi tốt",
     "grades": [
      3,
      4,
      5
     ],
     "model": "survey",
     "goal": "Viết câu hỏi khảo sát rõ ràng, không dẫn dắt, với các lựa chọn không chồng chéo và phủ hết khả năng.",
     "situation": "Một phiếu hỏi ghi: 'Bạn có thích môn Tin học tuyệt vời không?' — hầu như ai cũng tick 'Có'.",
     "predict": {
      "q": "Câu hỏi nào tốt nhất để hỏi cách các bạn đến trường?",
      "options": [
       "'Bạn đi bộ đến trường, đúng không?'",
       "'Bạn thường đến trường bằng cách nào?' kèm lựa chọn: đi bộ, xe đạp, được chở, cách khác",
       "'Bạn có thích đi xe đạp tuyệt vời đến trường không?'"
      ],
      "answer": 1,
      "explain": "Câu hỏi tốt trung lập, hỏi một việc duy nhất, và các lựa chọn tách bạch, có thêm 'cách khác' để không ai bị kẹt."
     },
     "observe": "Sửa từng phiếu hỏi trên sa bàn và xem bạn trả lời thử: câu dẫn dắt làm đáp án lệch hẳn về một phía.",
     "explain": "Câu hỏi dẫn dắt gợi sẵn đáp án nên số liệu lệch ngay từ lúc thu; lựa chọn chồng chéo làm một bạn thuộc hai nhóm cùng lúc.",
     "apply": "Viết lại hai câu hỏi khảo sát dở thành câu hỏi tốt, thử hỏi một bạn và ghi lại phản ứng.",
     "misconception": {
      "wrong": "Câu hỏi càng dài, càng nhiều tính từ hay thì càng rõ ràng.",
      "right": "Tính từ khen ngợi trong câu hỏi là dẫn dắt; rõ ràng nghĩa là ngắn, trung lập, một ý duy nhất."
     },
     "links": [
      "1.2",
      "1.4",
      "2.4"
     ],
     "slug": "phieu-hoi-tot"
    },
    {
     "code": "1.4",
     "title": "Đếm bằng cảm biến",
     "grades": [
      3,
      4,
      5
     ],
     "model": "sensor",
     "goal": "Hiểu cảm biến đếm lượt qua bằng tín hiệu vật lí và vì sao số đếm tự động vẫn có thể lệch số người thật.",
     "situation": "Cổng trường lắp cảm biến hồng ngoại đếm lượt học sinh qua cổng: hai bạn đi sát nhau máy tính một lượt, một bạn đứng chắn tia máy tính nhiều lượt.",
     "predict": {
      "q": "Vì sao số của cảm biến có thể khác số học sinh thật?",
      "options": [
       "Cảm biến luôn đếm đúng, số người thật mới là số sai",
       "Cảm biến chỉ đếm số lần tia bị chắn, không nhận diện được từng người",
       "Cảm biến đếm sai vì nó không thích học sinh"
      ],
      "answer": 1,
      "explain": "Máy đếm sự kiện vật lí (tia bị chắn), không đếm con người: đi sát nhau thì gộp một, đứng chắn thì tính lặp."
     },
     "observe": "Cho học sinh đi qua tia hồng ngoại trên sa bàn: đi sát nhau, đi lẻ, đứng chắn — bộ đếm máy và bộ đếm người thật lệch nhau thấy rõ.",
     "explain": "Cảm biến đo tín hiệu chứ không hiểu ý nghĩa; cần hiệu chuẩn vị trí và kiểm chứng bằng đếm tay trên một mẫu ngắn.",
     "apply": "Đếm tay số bạn qua cổng lớp trong 5 phút, so với số một ứng dụng đếm lượt nếu có, ghi độ lệch.",
     "misconception": {
      "wrong": "Máy đếm tự động thì không bao giờ sai.",
      "right": "Máy đếm đúng tín hiệu nó nhận, nhưng tín hiệu có thể không tương ứng một-một với người thật."
     },
     "links": [
      "1.3",
      "1.5",
      "2.5"
     ],
     "slug": "dem-bang-cam-bien"
    },
    {
     "code": "1.5",
     "title": "Chọn mẫu",
     "grades": [
      3,
      4,
      5
     ],
     "model": "survey",
     "goal": "Chọn mẫu đại diện bằng cách bốc thăm ngẫu nhiên từ toàn bộ nhóm muốn tìm hiểu.",
     "situation": "Trường có 708 học sinh, em muốn ước lượng tỉ lệ bạn thích đọc sách mà không thể hỏi hết cả trường.",
     "predict": {
      "q": "Cách chọn 60 bạn để hỏi nào cho kết quả đáng tin nhất?",
      "options": [
       "Hỏi 60 bạn đang ngồi trong thư viện",
       "Bốc thăm ngẫu nhiên 60 bạn từ danh sách toàn trường, đủ các khối lớp",
       "Hỏi 60 bạn lớp em vì tiện nhất"
      ],
      "answer": 1,
      "explain": "Mẫu ngẫu nhiên từ toàn trường cho mọi bạn cơ hội như nhau, nên tỉ lệ trong mẫu phản ánh gần đúng tỉ lệ toàn trường."
     },
     "observe": "Bốc thẻ tên từ hộp chứa đủ các khối: tỉ lệ thích đọc sách của mẫu dao động quanh tỉ lệ thật của trường.",
     "explain": "Khi không hỏi hết được, mẫu phải đại diện: chọn ngẫu nhiên, đủ lớn và phủ các nhóm khác nhau trong tổng thể.",
     "apply": "Chọn mẫu 20 bạn từ 4 lớp khác nhau bằng bốc thăm để khảo sát cách đến trường, ghi cách em chọn.",
     "misconception": {
      "wrong": "Mẫu càng giống mình, càng tiện hỏi thì càng đúng.",
      "right": "Mẫu tiện lợi thường lệch: bạn trong thư viện thích đọc sách hơn mặt bằng chung của trường."
     },
     "links": [
      "1.4",
      "1.6",
      "2.6"
     ],
     "slug": "chon-mau"
    },
    {
     "code": "1.6",
     "title": "Mẫu thiên lệch",
     "grades": [
      4,
      5
     ],
     "model": "survey",
     "goal": "Nhận ra mẫu thiên lệch làm kết luận sai dù việc đếm hoàn toàn chính xác.",
     "situation": "Khảo sát 'môn thể thao yêu thích' chỉ hỏi đội bóng đá của trường: 18 trong 20 bạn chọn bóng đá.",
     "predict": {
      "q": "Kết luận nào đúng từ khảo sát này?",
      "options": [
       "Đội bóng đá thích bóng đá nhất; chưa nói được gì về cả trường",
       "90% học sinh toàn trường thích bóng đá nhất",
       "Bóng đá là môn thể thao yêu thích nhất của trường"
      ],
      "answer": 0,
      "explain": "18/20 bằng 90% nhưng đó là 90% của đội bóng, không phải của trường: người được hỏi quyết định đáp án."
     },
     "observe": "Đổi nhóm được hỏi trên sa bàn — đội bóng, đội bơi, cả trường — cột kết quả thay đổi hẳn dù cách đếm không đổi.",
     "explain": "Thiên lệch mẫu là lỗi ở khâu chọn người hỏi; đếm đúng từng phiếu vẫn cho kết luận sai về tổng thể.",
     "apply": "Tìm điểm thiên lệch trong một khảo sát mẫu: hỏi ở đâu, hỏi ai, và kết luận nào bị nói quá.",
     "misconception": {
      "wrong": "Đếm đúng từng phiếu thì kết luận chắc chắn đúng.",
      "right": "Đếm đúng chỉ bảo đảm số của nhóm đã hỏi; nhóm hỏi lệch thì kết luận về cả trường vẫn sai."
     },
     "links": [
      "1.5",
      "1.7",
      "2.7"
     ],
     "slug": "mau-thien-lech"
    },
    {
     "code": "1.7",
     "title": "Đơn vị đo",
     "grades": [
      3,
      4,
      5
     ],
     "model": "survey",
     "goal": "Ghi số đo kèm đơn vị và thống nhất một đơn vị cho cả bảng để so sánh được.",
     "situation": "Bảng chiều cao lớp ghi bạn An 1,35 và bạn Bình 135 — thật ra hai bạn cao bằng nhau, một số đo bằng mét, một số bằng xăng-ti-mét.",
     "predict": {
      "q": "Ghi thế nào để bảng không gây hiểu lầm?",
      "options": [
       "Thống nhất một đơn vị cho cả cột, ví dụ xăng-ti-mét, và ghi rõ đơn vị ở đầu cột",
       "Ai thích đơn vị nào thì ghi đơn vị đó cho vui",
       "Chỉ ghi con số, ai đọc tự hiểu đơn vị"
      ],
      "answer": 0,
      "explain": "1,35 m bằng đúng 135 cm; không thống nhất đơn vị thì số lớn hơn chưa chắc là người cao hơn."
     },
     "observe": "Kéo thước đo trên sa bàn đổi qua lại mét và xăng-ti-mét: con số nhảy vọt nhưng chiều cao thật không đổi.",
     "explain": "Số đo không có đơn vị là con số câm; cùng một cột phải cùng một đơn vị trước khi so sánh hay tính toán.",
     "apply": "Đo chiều dài bàn học, ghi bằng xăng-ti-mét và đổi sang mét, kiểm tra hai số khớp nhau.",
     "misconception": {
      "wrong": "Số 135 lớn hơn 1,35 nên bạn Bình cao hơn bạn An.",
      "right": "So sánh số đo phải cùng đơn vị: 135 cm và 1,35 m là một chiều cao duy nhất."
     },
     "links": [
      "1.6",
      "1.8",
      "2.8"
     ],
     "slug": "don-vi-do"
    },
    {
     "code": "1.8",
     "title": "Ghi chép cẩn thận",
     "grades": [
      3,
      4,
      5
     ],
     "model": "survey",
     "goal": "Ghi chép ngay tại chỗ, rõ ràng, kèm thời gian và người ghi để số liệu truy vết được.",
     "situation": "Đếm xe qua cổng trường, em ghi vội số 12 thành 21; cuối buổi nhìn lại không nhớ mình đếm lúc nào, ở cổng nào.",
     "predict": {
      "q": "Thói quen nào giúp giảm lỗi ghi chép nhất?",
      "options": [
       "Ghi tắt thật nhanh, chữ xấu cũng không sao",
       "Nhớ trong đầu, cuối buổi ghi một thể cho nhanh",
       "Ghi ngay tại chỗ, đọc lại con số, ghi rõ giờ đếm và người đếm"
      ],
      "answer": 2,
      "explain": "Ghi ngay và đọc lại bắt được lỗi đảo số; ghi giờ và người đếm giúp kiểm chứng khi có số lạ."
     },
     "observe": "Sổ ghi mờ, thiếu giờ đếm hiện cạnh sổ ghi rõ ràng: thử truy vết một con số lạ ở hai sổ.",
     "explain": "Lỗi ghi chép là nguồn lỗi dữ liệu phổ biến nhất; ghi nguồn, thời điểm, người ghi biến số liệu thành bằng chứng kiểm chứng được.",
     "apply": "Lập phiếu đếm xe có cột giờ, loại xe, người đếm và dùng thử 10 phút ở cổng trường cùng người lớn.",
     "misconception": {
      "wrong": "Trí nhớ tốt thì không cần ghi ngay, để cuối buổi ghi cũng vậy.",
      "right": "Trí nhớ trộn lẫn các lượt đếm rất nhanh; ghi ngay tại chỗ là cách rẻ nhất để giữ số đúng."
     },
     "links": [
      "1.7",
      "1.9",
      "2.9"
     ],
     "slug": "ghi-chep-can-than"
    },
    {
     "code": "1.9",
     "title": "Nguồn dữ liệu",
     "grades": [
      3,
      4,
      5
     ],
     "model": "survey",
     "goal": "Phân biệt nguồn dữ liệu và đánh giá độ tin cậy theo nguồn gốc, thời điểm cập nhật.",
     "situation": "Em cần số học sinh của trường: văn phòng cho một số, trang web trường ghi số khác, bạn cùng lớp kể một số nữa.",
     "predict": {
      "q": "Em nên tin và dùng số nào?",
      "options": [
       "Số lớn nhất trong ba số cho chắc",
       "Số bạn kể, vì bạn học ngay trong trường",
       "Số liệu chính thức của nhà trường, ghi rõ ngày cập nhật gần nhất"
      ],
      "answer": 2,
      "explain": "Nguồn chính thức và mới nhất đáng tin hơn lời kể; ghi rõ ngày vì sĩ số thay đổi theo năm học."
     },
     "observe": "Xếp các thẻ nguồn — văn phòng, trang web cũ, lời kể — lên thang độ tin cậy và xem số liệu đổi theo năm.",
     "explain": "Độ tin cậy của dữ liệu nằm ở nguồn gốc và thời điểm: ai đo, đo khi nào, bằng cách nào.",
     "apply": "Ghi nguồn và ngày cho ba số liệu em tìm được về trường, đánh dấu số nào đáng tin nhất và vì sao.",
     "misconception": {
      "wrong": "Số liệu tìm thấy trên mạng luôn đúng và mới nhất.",
      "right": "Trang web có thể chưa cập nhật nhiều năm; luôn kiểm tra nguồn và ngày của con số."
     },
     "links": [
      "1.8",
      "1.10",
      "2.10"
     ],
     "slug": "nguon-du-lieu"
    },
    {
     "code": "1.10",
     "title": "Đạo đức thu thập",
     "grades": [
      3,
      4,
      5
     ],
     "model": "survey",
     "goal": "Thu thập dữ liệu về con người một cách có đạo đức: giải thích mục đích, tự nguyện, không lộ danh tính.",
     "situation": "Nhóm em muốn vẽ biểu đồ cân nặng của lớp nên định hỏi từng bạn cân nặng rồi đọc to ghi lên bảng.",
     "predict": {
      "q": "Cách làm nào đúng đạo đức thu thập?",
      "options": [
       "Giải thích mục đích, bạn nào tự nguyện mới tham gia, khi công bố không ghi tên",
       "Bắt mọi bạn khai cân nặng, ai không khai thì ghi tên lên bảng",
       "Lén xem sổ sức khỏe của lớp rồi chép số"
      ],
      "answer": 0,
      "explain": "Dữ liệu về cơ thể là riêng tư: cần sự đồng ý tự nguyện và công bố ẩn danh; ép buộc vừa sai vừa làm số liệu giả."
     },
     "observe": "Chọn cách hỏi trên sa bàn và xem phản ứng của các bạn: ép buộc làm nhiều bạn khai số không thật.",
     "explain": "Đạo đức thu thập bảo vệ người được hỏi và cả chất lượng dữ liệu: người bị ép thường trả lời sai để tránh bị chú ý.",
     "apply": "Viết lời giới thiệu và xin phép cho một khảo sát lớp, gồm mục đích, quyền từ chối và cách giữ ẩn danh.",
     "misconception": {
      "wrong": "Vì mục đích học tập nên hỏi gì, hỏi thế nào cũng được.",
      "right": "Mục đích tốt không xóa quyền riêng tư; xin phép và ẩn danh là điều kiện bắt buộc."
     },
     "links": [
      "1.9",
      "1.1",
      "2.1"
     ],
     "slug": "dao-duc-thu-thap"
    }
   ]
  },
  {
   "id": 2,
   "name": "Bảng dữ liệu",
   "tag": "Hàng, cột và ô",
   "color": "#0ea5e9",
   "status": "sau",
   "desc": "Bảng là ngôi nhà của dữ liệu: mỗi hàng một đối tượng, mỗi cột một thuộc tính, khóa định danh giữ mọi thứ không lẫn nhau.",
   "slug": "bang-du-lieu",
   "nodes": [
    {
     "code": "2.1",
     "title": "Hàng và cột",
     "grades": [
      4,
      5
     ],
     "model": "table",
     "goal": "Hiểu cấu trúc bảng: mỗi hàng là một đối tượng, mỗi cột là một thuộc tính của đối tượng đó.",
     "situation": "Bảng lớp em: mỗi hàng là một học sinh, các cột là tên, chiều cao, môn yêu thích.",
     "predict": {
      "q": "Có bạn mới chuyển đến lớp, em cập nhật bảng thế nào?",
      "options": [
       "Thêm một hàng mới cho bạn và điền đủ các cột",
       "Thêm một cột mới mang tên bạn",
       "Viết chen thông tin của bạn vào ô của bạn khác"
      ],
      "answer": 0,
      "explain": "Bạn mới là một đối tượng mới nên thêm một hàng; cột là thuộc tính dùng chung cho mọi hàng."
     },
     "observe": "Thêm hàng và cột trên sa bàn: hàng mới trượt vào bảng, cột mới thêm thuộc tính cho mọi bạn cùng lúc.",
     "explain": "Cấu trúc hàng-cột đều đặn giúp cả người và máy đọc bảng: biết hàng là ai, cột là gì thì không lẫn dữ liệu.",
     "apply": "Lập bảng 5 bạn trong tổ với các cột tên, chiều cao, môn yêu thích và kiểm tra mỗi hàng đủ ô.",
     "misconception": {
      "wrong": "Bảng chỉ để trình bày cho đẹp, xếp sao cũng được.",
      "right": "Cấu trúc hàng-cột là quy ước để máy xử lí được; xếp tùy tiện làm dữ liệu không dùng được."
     },
     "links": [
      "2.10",
      "2.2",
      "3.3"
     ],
     "slug": "hang-va-cot"
    },
    {
     "code": "2.2",
     "title": "Khóa định danh",
     "grades": [
      3,
      4,
      5
     ],
     "model": "table",
     "goal": "Dùng khóa định danh duy nhất để phân biệt các đối tượng trùng tên.",
     "situation": "Lớp em có hai bạn cùng tên Minh Anh; bảng điểm ghi 'Minh Anh: 9' mà không ai biết là bạn nào.",
     "predict": {
      "q": "Cách phân biệt hai bạn chắc chắn nhất trong bảng dữ liệu là gì?",
      "options": [
       "Thêm dấu sao vào tên một bạn tùy lúc nhớ",
       "Gọi một bạn là Minh Anh cao, bạn kia là Minh Anh thấp",
       "Gán cho mỗi bạn một mã số riêng không trùng nhau, ví dụ HS07 và HS19"
      ],
      "answer": 2,
      "explain": "Mã định danh duy nhất và ổn định giúp máy và người luôn trỏ đúng một bạn, kể cả khi tên trùng hay đổi cách viết."
     },
     "observe": "Hai hàng trùng tên sáng lên trên sa bàn; gắn mã riêng xong, tìm kiếm và nối bảng đều trỏ đúng hàng.",
     "explain": "Khóa định danh là cột không bao giờ trùng và không đổi; tên người thì trùng, đổi dấu, viết tắt đủ kiểu.",
     "apply": "Gán mã HS01, HS02... cho danh sách tổ em và thử tìm một bạn bằng mã thay vì tên.",
     "misconception": {
      "wrong": "Tên đầy đủ là đủ để phân biệt mọi người trong bảng.",
      "right": "Tên trùng nhau rất phổ biến; chỉ mã duy nhất mới phân biệt chắc chắn."
     },
     "links": [
      "2.1",
      "2.3",
      "3.4"
     ],
     "slug": "khoa-dinh-danh"
    },
    {
     "code": "2.3",
     "title": "Kiểu dữ liệu",
     "grades": [
      4,
      5
     ],
     "model": "table",
     "goal": "Phân biệt kiểu dữ liệu số, chữ, ngày tháng và đúng/sai, vì kiểu quyết định phép xử lí được phép.",
     "situation": "Cột điểm kiểm tra có ô ghi chữ 'tám' thay vì số 8; máy tính trung bình cột điểm thì báo lỗi.",
     "predict": {
      "q": "Vì sao máy không tính được trung bình của cột đó?",
      "options": [
       "Cột điểm quá dài nên máy bỏ qua",
       "Máy không thích điểm tám",
       "Ô chứa chữ không phải số nên phép cộng không thực hiện được trên ô đó"
      ],
      "answer": 2,
      "explain": "Phép tính số học chỉ chạy trên dữ liệu kiểu số; chữ 'tám' phải đổi thành số 8 trước."
     },
     "observe": "Đổi kiểu từng ô trên sa bàn — số, chữ, ngày — và xem phép tính nào chạy được, phép nào báo lỗi.",
     "explain": "Mỗi cột nên một kiểu dữ liệu thống nhất; mã học sinh hay số điện thoại tuy toàn chữ số nhưng là kiểu chữ vì không ai cộng chúng.",
     "apply": "Phân loại kiểu dữ liệu cho 6 cột: tên, điểm, ngày sinh, mã học sinh, có mặt, chiều cao.",
     "misconception": {
      "wrong": "Cứ thấy chữ số là số để tính toán được.",
      "right": "Mã HS07 hay số điện thoại chứa chữ số nhưng không dùng để cộng trừ; đó là dữ liệu chữ."
     },
     "links": [
      "2.2",
      "2.4",
      "3.5"
     ],
     "slug": "kieu-du-lieu"
    },
    {
     "code": "2.4",
     "title": "Ô trống nói gì",
     "grades": [
      4,
      5
     ],
     "model": "table",
     "goal": "Hiểu ô trống nghĩa là chưa có dữ liệu, khác hẳn giá trị 0.",
     "situation": "Bốn bạn đo chiều cao được 130, 132, 128 cm và một bạn nghỉ học nên ô trống; một bạn điền 0 vào ô trống cho đầy bảng.",
     "predict": {
      "q": "Ô trống của bạn nghỉ học nên được hiểu là gì?",
      "options": [
       "Bạn đó là bạn thấp nhất lớp",
       "Chưa có số liệu đo, không phải chiều cao bằng 0",
       "Bạn đó cao 0 cm"
      ],
      "answer": 1,
      "explain": "Trung bình ba bạn đã đo là 130 cm; điền 0 kéo trung bình xuống 97,5 cm — một con số vô lí do hiểu sai ô trống."
     },
     "observe": "Điền 0 rồi xóa trắng ô trống trên sa bàn: trung bình lớp nhảy vọt giữa 97,5 và 130 cm.",
     "explain": "Thiếu dữ liệu và giá trị 0 là hai chuyện khác nhau; cách xử lí ô trống ảnh hưởng trực tiếp mọi phép tính sau đó.",
     "apply": "Tìm các ô trống trong một bảng mẫu và quyết định từng ô: để trống, đo bổ sung hay ghi chú lí do.",
     "misconception": {
      "wrong": "Bảng phải đầy mọi ô, trống thì điền 0 cho đủ.",
      "right": "Điền 0 là bịa ra một số đo không có thật và làm sai mọi kết quả tính từ cột đó."
     },
     "links": [
      "2.3",
      "2.5",
      "3.6"
     ],
     "slug": "o-trong-noi-gi"
    },
    {
     "code": "2.5",
     "title": "Dòng trùng lặp",
     "grades": [
      4,
      5
     ],
     "model": "table",
     "goal": "Nhận ra dòng trùng lặp do nhập hai lần và hệ quả của nó lên việc đếm.",
     "situation": "Danh sách mượn sách thư viện có hai hàng giống hệt nhau: cùng bạn An, cùng cuốn sách, cùng ngày mượn.",
     "predict": {
      "q": "Nếu giữ nguyên cả hai hàng khi thống kê, điều gì xảy ra?",
      "options": [
       "Cuốn sách tự nhân đôi thành hai cuốn",
       "Không sao cả, bảng dài hơn trông đầy đủ hơn",
       "Lượt mượn bị đếm thừa một lần, tổng số lượt mượn cao hơn thật"
      ],
      "answer": 2,
      "explain": "Một sự kiện thật bị ghi hai lần làm mọi tổng và đếm đều thừa; cần kiểm tra xem là nhập trùng hay hai lần mượn thật."
     },
     "observe": "Hai hàng giống hệt sáng đỏ trên sa bàn; gộp chúng lại, tổng lượt mượn giảm đúng một.",
     "explain": "Dòng trùng thường sinh ra khi nhập liệu hai lần hoặc gộp hai tệp; khóa định danh và ngày giờ giúp phân biệt trùng thật với sự kiện giống nhau.",
     "apply": "Rà một danh sách mẫu tìm các hàng giống hệt nhau và ghi lại cách em quyết định giữ hay bỏ.",
     "misconception": {
      "wrong": "Bảng càng nhiều hàng thì dữ liệu càng phong phú, càng tốt.",
      "right": "Hàng trùng không thêm thông tin, chỉ thêm sai lệch vào mọi con số tổng kết."
     },
     "links": [
      "2.4",
      "2.6",
      "3.7"
     ],
     "slug": "dong-trung-lap"
    },
    {
     "code": "2.6",
     "title": "Sắp xếp bảng",
     "grades": [
      4,
      5
     ],
     "model": "table",
     "goal": "Sắp xếp bảng theo một cột mà vẫn giữ nguyên vẹn từng hàng.",
     "situation": "Em sắp xếp bảng lớp theo chiều cao nhưng chỉ cột chiều cao di chuyển, cột tên đứng yên — bạn thấp nhất bỗng mang chiều cao của bạn cao nhất.",
     "predict": {
      "q": "Sắp xếp bảng đúng cách nghĩa là gì?",
      "options": [
       "Mỗi cột tự sắp xếp riêng cho gọn",
       "Chỉ cột được chọn sắp xếp lại, các cột khác giữ nguyên",
       "Cả hàng di chuyển cùng nhau, thứ tự hàng thay đổi theo cột được chọn"
      ],
      "answer": 2,
      "explain": "Hàng là một đối tượng nguyên vẹn: tên và chiều cao của cùng một bạn phải đi cùng nhau khi đổi thứ tự."
     },
     "observe": "Sắp xếp hai kiểu trên sa bàn: hàng trượt nguyên vẹn so với cột vỡ rời — kiểu vỡ gán nhầm dữ liệu cho mọi bạn.",
     "explain": "Sắp xếp là đổi thứ tự các hàng theo một tiêu chí, không bao giờ xáo trộn bên trong hàng.",
     "apply": "Sắp xếp bảng điểm của tổ theo điểm giảm dần và kiểm tra tên vẫn đi đúng với điểm của từng bạn.",
     "misconception": {
      "wrong": "Cột nào sắp xếp cột đó, độc lập với nhau.",
      "right": "Các cột trong một hàng gắn với cùng một đối tượng; tách chúng ra là phá hủy dữ liệu."
     },
     "links": [
      "2.5",
      "2.7",
      "3.8"
     ],
     "slug": "sap-xep-bang"
    },
    {
     "code": "2.7",
     "title": "Lọc theo điều kiện",
     "grades": [
      4,
      5
     ],
     "model": "filter",
     "goal": "Lọc bảng theo điều kiện để xem một phần dữ liệu mà không xóa phần còn lại.",
     "situation": "Bảng lớp 32 bạn, em lọc điều kiện 'môn yêu thích là Tin học' và màn hình chỉ còn hiện 9 hàng.",
     "predict": {
      "q": "23 bạn còn lại đang ở đâu?",
      "options": [
       "Đã chuyển sang lớp khác",
       "Vẫn nằm trong bảng, chỉ đang bị ẩn bởi bộ lọc",
       "Đã bị xóa khỏi bảng"
      ],
      "answer": 1,
      "explain": "Lọc là cách xem tạm thời: bỏ bộ lọc, đủ 32 hàng hiện lại nguyên vẹn."
     },
     "observe": "Phễu lọc trên sa bàn giữ lại các hàng thỏa điều kiện; tắt lọc, toàn bộ bảng trở lại.",
     "explain": "Lọc giúp trả lời câu hỏi về một nhóm con mà không phá dữ liệu gốc; xóa hàng thì không khôi phục dễ như bỏ lọc.",
     "apply": "Lọc bảng lớp tìm các bạn cao trên 135 cm, ghi số bạn tìm được rồi bỏ lọc kiểm tra tổng số hàng.",
     "misconception": {
      "wrong": "Lọc dữ liệu là xóa bỏ những hàng không cần.",
      "right": "Lọc chỉ ẩn tạm thời; dữ liệu gốc vẫn nguyên vẹn phía sau bộ lọc."
     },
     "links": [
      "2.6",
      "2.8",
      "3.9"
     ],
     "slug": "loc-theo-dieu-kien"
    },
    {
     "code": "2.8",
     "title": "Tìm trong bảng",
     "grades": [
      4,
      5
     ],
     "model": "table",
     "goal": "Tìm kiếm trong bảng lớn bằng từ khóa thay vì đọc từng hàng.",
     "situation": "Bảng toàn trường có 708 học sinh, em cần tìm bạn tên Ngọc Anh học lớp nào.",
     "predict": {
      "q": "Cách tìm nhanh và chắc chắn nhất là gì?",
      "options": [
       "Đi hỏi từng lớp một",
       "Đọc lần lượt từng hàng từ đầu bảng",
       "Dùng ô tìm kiếm gõ tên, máy quét mọi hàng và làm sáng hàng khớp"
      ],
      "answer": 2,
      "explain": "Máy quét 708 hàng trong tích tắc; đọc tay vừa chậm vừa dễ sót hàng cần tìm."
     },
     "observe": "Gõ từ khóa trên sa bàn: các hàng khớp sáng lên giữa hàng trăm hàng, kể cả khi gõ không dấu.",
     "explain": "Tìm kiếm máy tính quét toàn bộ bảng rất nhanh; gõ sai dấu có thể không thấy kết quả nên nhiều hệ thống hỗ trợ tìm không dấu.",
     "apply": "Bấm giờ tìm ba cái tên trong bảng lớp bằng mắt và bằng ô tìm kiếm, so sánh thời gian.",
     "misconception": {
      "wrong": "Bảng càng lớn thì càng không tìm được gì.",
      "right": "Bảng lớn chính là lúc tìm kiếm máy tính phát huy sức mạnh: quét nghìn hàng nhanh hơn mắt người rất nhiều."
     },
     "links": [
      "2.7",
      "2.9",
      "3.10"
     ],
     "slug": "tim-trong-bang"
    },
    {
     "code": "2.9",
     "title": "Nối hai bảng",
     "grades": [
      5
     ],
     "model": "join",
     "goal": "Nối hai bảng bằng cột khóa chung để ghép thông tin của cùng đối tượng.",
     "situation": "Một bảng ghi mã học sinh và điểm kiểm tra, bảng kia ghi mã học sinh và chiều cao; em muốn một bảng đầy đủ cả điểm lẫn chiều cao.",
     "predict": {
      "q": "Điều kiện cần để nối hai bảng đúng là gì?",
      "options": [
       "Hai bảng có cùng màu nền",
       "Hai bảng có cùng số hàng",
       "Hai bảng có cột mã chung với giá trị khớp nhau cho từng học sinh"
      ],
      "answer": 2,
      "explain": "Mã chung là cầu nối: máy ghép hàng có cùng mã ở hai bảng thành một hàng đầy đủ."
     },
     "observe": "Hai bảng trượt vào nhau trên sa bàn, các hàng khóa khớp nhau bằng mã; mã lệch một kí tự thì hàng bị bỏ lại.",
     "explain": "Nối bảng dựa trên khóa chung chính xác từng kí tự; đây là lí do khóa định danh phải thống nhất từ đầu.",
     "apply": "Nối bảng tên-mã với bảng mã-điểm của tổ em thành một bảng chung và kiểm tra không bạn nào bị mất.",
     "misconception": {
      "wrong": "Đặt hai bảng cạnh nhau là chúng tự nối thành một.",
      "right": "Không có khóa chung khớp nhau, máy không biết hàng nào thuộc về ai để ghép."
     },
     "links": [
      "2.8",
      "2.10",
      "3.1"
     ],
     "slug": "noi-hai-bang"
    },
    {
     "code": "2.10",
     "title": "Bảng chéo",
     "grades": [
      5
     ],
     "model": "crosstab",
     "goal": "Đọc bảng chéo: đếm theo hai thuộc tính cùng lúc, ô giao nhau là số lượng của cả hai điều kiện.",
     "situation": "Bảng chéo cách đến trường theo khối lớp: hàng là khối 3, 4, 5; cột là đi bộ, xe đạp, được chở; mỗi ô ghi một con số.",
     "predict": {
      "q": "Ô giao giữa hàng Khối 4 và cột Xe đạp cho biết điều gì?",
      "options": [
       "Số lớp của khối 4",
       "Số bạn khối 4 đi xe đạp đến trường",
       "Tổng số xe đạp của toàn trường"
      ],
      "answer": 1,
      "explain": "Ô trong bảng chéo đếm các bạn thỏa cả hai điều kiện cùng lúc: thuộc khối 4 và đi xe đạp."
     },
     "observe": "Chạm vào một ô trên sa bàn: hàng và cột của ô sáng lên, tổng hàng và tổng cột hiện ở biên để kiểm chứng.",
     "explain": "Bảng chéo tóm tắt hai chiều trong một hình; tổng ở biên giúp kiểm tra số đếm có khớp tổng thể không.",
     "apply": "Lập bảng chéo môn yêu thích theo giới tính cho lớp em và đọc ba ô bất kì thành câu đầy đủ.",
     "misconception": {
      "wrong": "Bảng chéo chỉ là bảng thường kẻ thêm đường cho đẹp.",
      "right": "Bảng chéo chứa số đếm hai điều kiện cùng lúc, đọc được cả theo hàng, theo cột và ô giao."
     },
     "links": [
      "2.9",
      "2.1",
      "3.2"
     ],
     "slug": "bang-cheo"
    }
   ]
  },
  {
   "id": 3,
   "name": "Làm sạch dữ liệu",
   "tag": "Gột rửa số liệu bẩn",
   "color": "#f43f5e",
   "status": "sau",
   "desc": "Dữ liệu thật luôn có dòng trùng, ô thiếu, đơn vị lẫn lộn: làm sạch cẩn thận trước khi tính toán hay kết luận.",
   "slug": "lam-sach-du-lieu",
   "nodes": [
    {
     "code": "3.1",
     "title": "Săn dòng trùng",
     "grades": [
      4,
      5
     ],
     "model": "clean",
     "goal": "Loại bỏ dòng trùng lặp, giữ lại một bản duy nhất và ghi lại việc đã làm.",
     "situation": "Danh sách đăng kí câu lạc bộ có 45 dòng; kiểm tra kĩ thấy 3 cặp dòng giống hệt nhau do nhập hai lần.",
     "predict": {
      "q": "Sau khi làm sạch đúng cách, danh sách còn bao nhiêu dòng?",
      "options": [
       "42 dòng, mỗi cặp trùng giữ lại một dòng",
       "45 dòng, giữ nguyên cho đủ",
       "39 dòng, xóa cả hai dòng trong mỗi cặp trùng"
      ],
      "answer": 0,
      "explain": "45 trừ 3 dòng thừa bằng 42; xóa cả hai dòng của cặp trùng sẽ làm mất luôn học sinh thật."
     },
     "observe": "Ba cặp trùng trên sa bàn rung đỏ rồi gộp thành một dòng xanh; bộ đếm dòng giảm từ 45 xuống 42.",
     "explain": "Làm sạch trùng lặp là giữ một bản đúng duy nhất, đồng thời ghi nhật ký đã bỏ dòng nào để kiểm chứng.",
     "apply": "Kiểm tra danh sách đăng kí một hoạt động lớp, đánh dấu dòng trùng và đề xuất số dòng sau làm sạch.",
     "misconception": {
      "wrong": "Trùng thì xóa hết cả hai dòng cho chắc chắn sạch.",
      "right": "Một trong hai dòng là dữ liệu thật; xóa cả hai là xóa mất đối tượng thật khỏi bảng."
     },
     "links": [
      "3.10",
      "3.2",
      "4.4"
     ],
     "slug": "san-dong-trung"
    },
    {
     "code": "3.2",
     "title": "Xử lí số thiếu",
     "grades": [
      4,
      5
     ],
     "model": "clean",
     "goal": "Xử lí số thiếu một cách trung thực: tính trên số đã có và ghi rõ phần thiếu.",
     "situation": "Đo chiều cao lớp 30 bạn, có 2 bạn nghỉ học chưa đo được nên hai ô còn trống.",
     "predict": {
      "q": "Cách tính chiều cao trung bình của lớp hợp lí nhất là gì?",
      "options": [
       "Tính trung bình trên 28 bạn đã đo và ghi chú rõ còn thiếu 2 bạn",
       "Điền 0 vào hai ô trống rồi tính trung bình 30 bạn",
       "Điền chiều cao của bạn cao nhất vào hai ô trống"
      ],
      "answer": 0,
      "explain": "Số thiếu không phải số 0 cũng không phải số cao nhất; tính trên dữ liệu thật và công khai phần thiếu là cách trung thực."
     },
     "observe": "Hai ô trống trên sa bàn được gắn nhãn 'chưa đo'; trung bình tính trên 28 bạn và ghi chú thiếu hiện cạnh kết quả.",
     "explain": "Thiếu ít thì ghi chú và tính trên phần có thật; bịa số điền vào tạo dữ liệu giả đội lốt dữ liệu thật.",
     "apply": "Quyết định cách xử lí các ô thiếu trong bảng lớp em và viết ghi chú kèm kết quả tính.",
     "misconception": {
      "wrong": "Bảng phải đầy mọi ô mới được phép tính toán.",
      "right": "Bảng thiếu vài ô vẫn tính được nếu ghi rõ phạm vi; điền bừa mới là điều làm sai kết quả."
     },
     "links": [
      "3.1",
      "3.3",
      "4.5"
     ],
     "slug": "xu-li-so-thieu"
    },
    {
     "code": "3.3",
     "title": "Số ngoại lai",
     "grades": [
      4,
      5
     ],
     "model": "outlier",
     "goal": "Phát hiện số ngoại lai xa bất thường và kiểm chứng nguồn trước khi quyết định giữ, sửa hay bỏ.",
     "situation": "Chiều cao lớp em dao động 128 đến 142 cm, nhưng một ô ghi 13,5 cm.",
     "predict": {
      "q": "Việc đầu tiên em nên làm với con số 13,5 là gì?",
      "options": [
       "Xóa ngay không cần hỏi ai",
       "Giữ nguyên và tính trung bình luôn",
       "Kiểm tra lại nguồn đo: nhiều khả năng gõ thiếu, số đúng có thể là 135 cm"
      ],
      "answer": 2,
      "explain": "13,5 cm là chiều cao không thể của học sinh; ngoại lai kiểu này thường là lỗi gõ dấu phẩy hoặc thiếu chữ số."
     },
     "observe": "Điểm 13,5 nằm xa hẳn bầy điểm trên sa bàn; phóng to ô dữ liệu để kiểm tra và sửa thành 135.",
     "explain": "Ngoại lai có thể là lỗi nhập hoặc sự thật hiếm như bạn cao vượt trội; kiểm chứng nguồn trước, quyết định sau.",
     "apply": "Tìm số ngoại lai trong một dãy điểm kiểm tra mẫu và viết lí do giữ, sửa hay loại từng số.",
     "misconception": {
      "wrong": "Số nào lạ, khác mọi người thì chắc chắn là số sai, xóa luôn.",
      "right": "Có ngoại lai là sự thật quý giá; xóa không kiểm chứng là vứt mất thông tin thật."
     },
     "links": [
      "3.2",
      "3.4",
      "4.6"
     ],
     "slug": "so-ngoai-lai"
    },
    {
     "code": "3.4",
     "title": "Chuẩn hóa đơn vị",
     "grades": [
      4,
      5
     ],
     "model": "clean",
     "goal": "Chuẩn hóa mọi số đo về cùng một đơn vị trước khi cộng, so sánh hay vẽ biểu đồ.",
     "situation": "Cột khối lượng đồ dùng lớp ghi lẫn lộn: 2 kg, 1500 g, 3 kg, 800 g.",
     "predict": {
      "q": "1500 g đổi ra ki-lô-gam là bao nhiêu?",
      "options": [
       "1,5 kg",
       "150 kg",
       "0,15 kg"
      ],
      "answer": 0,
      "explain": "1 kg bằng 1000 g nên 1500 g bằng 1,5 kg; đổi xong cả cột mới cộng và so sánh được."
     },
     "observe": "Cân trên sa bàn đổi đơn vị qua lại: 1500 g thành 1,5 kg và cột khối lượng xếp thứ tự đúng trở lại.",
     "explain": "Chuẩn hóa đơn vị là bước bắt buộc trước mọi phép tính; cộng 2 với 1500 bất kể đơn vị cho ra con số vô nghĩa.",
     "apply": "Đổi năm số đo lẫn lộn gam và ki-lô-gam về cùng một đơn vị rồi tính tổng.",
     "misconception": {
      "wrong": "Cứ cộng các con số lại, đơn vị chỉ là chữ ghi kèm.",
      "right": "Đơn vị quyết định độ lớn thật; bỏ qua đơn vị là cộng táo với cam."
     },
     "links": [
      "3.3",
      "3.5",
      "4.7"
     ],
     "slug": "chuan-hoa-don-vi"
    },
    {
     "code": "3.5",
     "title": "Nhãn viết thống nhất",
     "grades": [
      4,
      5
     ],
     "model": "clean",
     "goal": "Thống nhất cách viết nhãn để máy không tách một nhóm thành nhiều nhóm.",
     "situation": "Khảo sát môn yêu thích bị ghi ba kiểu: 'Tin học', 'tin hoc' và 'Tin' — máy đếm thành ba môn khác nhau.",
     "predict": {
      "q": "Cách sửa đúng là gì?",
      "options": [
       "Xóa hết các phiếu ghi 'tin hoc' và 'Tin'",
       "Giữ nguyên, máy tự hiểu ba nhãn là một",
       "Gộp cả ba kiểu viết về một nhãn chuẩn duy nhất là 'Tin học' rồi đếm lại"
      ],
      "answer": 2,
      "explain": "Máy so khớp từng kí tự nên ba cách viết là ba nhãn khác nhau; chuẩn hóa nhãn rồi số đếm mới cộng dồn đúng."
     },
     "observe": "Ba cột nhãn rời trên sa bàn hợp nhất thành một cột 'Tin học' và chiều cao cột cộng dồn cả ba phần.",
     "explain": "Nhãn thống nhất là điều kiện để đếm, lọc, vẽ biểu đồ đúng; tốt nhất là cho chọn từ danh sách có sẵn thay vì gõ tự do.",
     "apply": "Chuẩn hóa một danh sách nhãn viết lẫn lộn về các nhãn chuẩn và đếm lại từng nhóm.",
     "misconception": {
      "wrong": "Người đọc hiểu giống nhau thì máy cũng hiểu giống nhau.",
      "right": "Máy không hiểu ý, chỉ so kí tự; khác một dấu cũng thành nhãn khác."
     },
     "links": [
      "3.4",
      "3.6",
      "4.8"
     ],
     "slug": "nhan-viet-thong-nhat"
    },
    {
     "code": "3.6",
     "title": "Ngày tháng chuẩn",
     "grades": [
      4,
      5
     ],
     "model": "clean",
     "goal": "Ghi ngày tháng theo một định dạng thống nhất, rõ ràng để tránh đọc nhầm ngày và tháng.",
     "situation": "Một bạn ghi ngày sinh 03/04/2026 theo kiểu ngày/tháng; phần mềm kiểu Mỹ đọc thành tháng 3 ngày 4.",
     "predict": {
      "q": "Cách ghi nào tránh được nhầm lẫn này?",
      "options": [
       "Chỉ ghi ngày và tháng, bỏ năm cho gọn",
       "Ghi tắt 3/4, ai hiểu sao cũng được",
       "Thống nhất một định dạng rõ ràng cho cả bảng, ví dụ 2026-04-03 (năm-tháng-ngày)"
      ],
      "answer": 2,
      "explain": "Định dạng năm-tháng-ngày không thể đọc ngược và còn sắp xếp theo thứ tự thời gian rất tiện."
     },
     "observe": "Lịch trên sa bàn lật giữa hai cách đọc 03/04; chuyển sang định dạng chuẩn, ngày tháng khóa chặt một nghĩa.",
     "explain": "Ngày tháng là dữ liệu dễ nhầm nhất giữa các nước; một định dạng thống nhất trong cả bảng là bắt buộc.",
     "apply": "Viết lại bốn ngày ghi lẫn lộn định dạng về dạng năm-tháng-ngày và sắp xếp theo thứ tự thời gian.",
     "misconception": {
      "wrong": "Ngày tháng ghi kiểu nào máy cũng tự hiểu đúng.",
      "right": "Máy hiểu theo cài đặt vùng; cùng một dãy số có thể là hai ngày khác nhau."
     },
     "links": [
      "3.5",
      "3.7",
      "4.9"
     ],
     "slug": "ngay-thang-chuan"
    },
    {
     "code": "3.7",
     "title": "Khoảng giá trị hợp lí",
     "grades": [
      4,
      5
     ],
     "model": "clean",
     "goal": "Đặt khoảng giá trị hợp lí cho từng cột để tự động bắt lỗi nhập liệu.",
     "situation": "Cột điểm kiểm tra thang 10 của lớp bỗng xuất hiện một ô ghi 85 điểm.",
     "predict": {
      "q": "Vì sao con số 85 bị gắn cờ là lỗi?",
      "options": [
       "Vì số 85 có hai chữ số",
       "Vì 85 là điểm quá giỏi, không ai đạt được",
       "Vì điểm thang 10 chỉ nằm trong khoảng 0 đến 10, 85 nằm ngoài khoảng hợp lí"
      ],
      "answer": 2,
      "explain": "85 nhiều khả năng là 8,5 gõ thiếu dấu phẩy; khoảng hợp lí 0–10 bắt được lỗi này ngay khi nhập."
     },
     "observe": "Thanh thang điểm 0–10 trên sa bàn: điểm 85 rơi ra ngoài vùng xanh và bị gắn cờ đỏ kiểm tra.",
     "explain": "Mỗi cột có khoảng giá trị hợp lí riêng — điểm 0–10, tuổi học sinh 6–11, chiều cao 100–170 cm — dùng làm luật kiểm tra tự động.",
     "apply": "Đề xuất khoảng hợp lí cho ba cột tuổi, chiều cao, số anh chị em và tìm ô vi phạm trong bảng mẫu.",
     "misconception": {
      "wrong": "Máy tính tự biết điểm tối đa là bao nhiêu.",
      "right": "Máy chỉ biết luật người đặt ra; không đặt khoảng hợp lí thì 85 điểm vẫn lọt qua."
     },
     "links": [
      "3.6",
      "3.8",
      "4.10"
     ],
     "slug": "khoang-gia-tri-hop-li"
    },
    {
     "code": "3.8",
     "title": "Nhật ký sửa dữ liệu",
     "grades": [
      4,
      5
     ],
     "model": "clean",
     "goal": "Ghi nhật ký mọi lần sửa dữ liệu: sửa ô nào, từ gì thành gì, vì sao.",
     "situation": "Em sửa 5 ô trong bảng khảo sát lớp nhưng không ghi lại; hôm sau bạn hỏi số cũ là gì, em không trả lời được.",
     "predict": {
      "q": "Nhật ký sửa dữ liệu giúp ích gì?",
      "options": [
       "Truy vết được mọi thay đổi, kiểm chứng và khôi phục số cũ khi cần",
       "Khoe rằng mình đã làm việc chăm chỉ",
       "Làm bảng dài thêm cho trông chuyên nghiệp"
      ],
      "answer": 0,
      "explain": "Nhật ký biến việc sửa số thành việc minh bạch: ai sửa, sửa gì, lí do gì đều tra lại được."
     },
     "observe": "Mỗi lần sửa một ô trên sa bàn, một dòng nhật ký tự ghi lại giá trị cũ, giá trị mới và lí do.",
     "explain": "Dữ liệu gốc nên giữ nguyên một bản; mọi sửa đổi đi kèm nhật ký để người khác kiểm chứng được kết quả.",
     "apply": "Viết nhật ký cho ba lần sửa dữ liệu em thực hiện, gồm ô sửa, số cũ, số mới và lí do.",
     "misconception": {
      "wrong": "Sửa đúng rồi thì không cần ghi lại làm gì.",
      "right": "Không có nhật ký, không ai phân biệt được sửa lỗi với sửa số theo ý muốn."
     },
     "links": [
      "3.7",
      "3.9",
      "4.1"
     ],
     "slug": "nhat-ky-sua-du-lieu"
    },
    {
     "code": "3.9",
     "title": "Chấm chất lượng dữ liệu",
     "grades": [
      5
     ],
     "model": "clean",
     "goal": "Chấm chất lượng dữ liệu theo nhiều tiêu chí: đầy đủ, chính xác, nhất quán, cập nhật.",
     "situation": "Bảng A đủ 32 bạn nhưng 6 ô trống; bảng B đầy đủ mọi ô nhưng là số liệu của năm học trước.",
     "predict": {
      "q": "Đánh giá chất lượng một bảng dữ liệu cần dựa vào điều gì?",
      "options": [
       "Nhiều tiêu chí cùng lúc: đầy đủ, chính xác, nhất quán và còn mới",
       "Bảng nào nhiều hàng hơn thì tốt hơn",
       "Bảng nào trình bày màu đẹp hơn thì tốt hơn"
      ],
      "answer": 0,
      "explain": "Bảng A thiếu dữ liệu, bảng B lỗi thời; mỗi bảng yếu một mặt khác nhau nên phải chấm nhiều tiêu chí."
     },
     "observe": "Thang chấm bốn tiêu chí trên sa bàn: hai bảng được chấm điểm từng mặt và lộ rõ điểm yếu riêng.",
     "explain": "Chất lượng dữ liệu là khái niệm nhiều mặt; một mặt tốt không bù được mặt hỏng khi ra quyết định.",
     "apply": "Chấm điểm chất lượng bảng dữ liệu lớp em theo bốn tiêu chí và đề xuất cách cải thiện mặt yếu nhất.",
     "misconception": {
      "wrong": "Đủ số dòng, đầy mọi ô là dữ liệu tốt.",
      "right": "Đầy đủ mà sai hoặc cũ vẫn dẫn tới kết luận sai; phải xét cả chính xác và độ mới."
     },
     "links": [
      "3.8",
      "3.10",
      "4.2"
     ],
     "slug": "cham-chat-luong-du-lieu"
    },
    {
     "code": "3.10",
     "title": "Trước và sau làm sạch",
     "grades": [
      4,
      5
     ],
     "model": "clean",
     "goal": "So sánh kết quả trước và sau làm sạch để thấy tác động của lỗi dữ liệu.",
     "situation": "Mười bạn đo chiều cao, một bạn 135 cm bị gõ thành 13,5 cm: trung bình trước làm sạch là 122,9 cm, sau khi sửa là 135,0 cm.",
     "predict": {
      "q": "Vì sao chỉ sửa một ô mà trung bình thay đổi nhiều đến vậy?",
      "options": [
       "Làm sạch dữ liệu làm các bạn cao lên thật",
       "Một ô lỗi nặng kéo lệch cả trung bình của nhóm nhỏ",
       "Máy tính lại cho kết quả khác mỗi lần"
      ],
      "answer": 1,
      "explain": "Ô lỗi hụt 121,5 cm chia cho 10 bạn làm trung bình thấp đi hơn 12 cm; nhóm càng nhỏ, một lỗi càng nặng."
     },
     "observe": "Hai cột trung bình trước và sau làm sạch mọc cạnh nhau trên sa bàn: 122,9 so với 135,0 cm.",
     "explain": "Kết luận chỉ đáng tin sau làm sạch; báo cáo cả số trước và sau giúp người đọc thấy lỗi đã ảnh hưởng thế nào.",
     "apply": "Tính một chỉ số trước và sau khi làm sạch bảng mẫu, viết một câu nhận xét về độ chênh lệch.",
     "misconception": {
      "wrong": "Làm sạch dữ liệu là sửa số cho đẹp theo ý mình.",
      "right": "Làm sạch là sửa lỗi có bằng chứng và ghi nhật ký, không phải chỉnh số theo mong muốn."
     },
     "links": [
      "3.9",
      "3.1",
      "4.3"
     ],
     "slug": "truoc-va-sau-lam-sach"
    }
   ]
  },
  {
   "id": 4,
   "name": "Biểu đồ sống",
   "tag": "Số liệu biết kể chuyện",
   "color": "#f59e0b",
   "status": "sau",
   "desc": "Cột, đường, tròn, tranh, tần suất, điểm, hộp, nhiệt: mỗi biểu đồ trả lời một kiểu câu hỏi, chọn sai là kể sai chuyện.",
   "slug": "bieu-do-song",
   "nodes": [
    {
     "code": "4.1",
     "title": "Biểu đồ cột",
     "grades": [
      3,
      4,
      5
     ],
     "model": "chart",
     "goal": "Đọc và vẽ biểu đồ cột để so sánh số lượng giữa các nhóm.",
     "situation": "Khảo sát môn yêu thích của lớp 32 bạn: Tin học 12, Toán 9, Tiếng Việt 7, Mĩ thuật 4 bạn chọn.",
     "predict": {
      "q": "Cột cao nhất trong biểu đồ cho em biết điều gì?",
      "options": [
       "Môn khó nhất trong bốn môn",
       "Môn có nhiều tiết học nhất trong tuần",
       "Môn được nhiều bạn chọn nhất là Tin học với 12 bạn"
      ],
      "answer": 2,
      "explain": "Chiều cao cột tỉ lệ với số bạn chọn; cột Tin học cao nhất ứng với 12 bạn, nhiều nhất trong bốn môn."
     },
     "observe": "Kéo số liệu từng môn trên sa bàn: cột mọc lò xo theo số bạn, tổng số phiếu luôn giữ đủ 32.",
     "explain": "Biểu đồ cột hợp để so sánh các nhóm rời nhau; trục số phải bắt đầu từ 0 để chiều cao cột trung thực.",
     "apply": "Vẽ biểu đồ cột cho một khảo sát nhỏ của tổ em, ghi rõ số trên đầu mỗi cột.",
     "misconception": {
      "wrong": "Cột cao nhất là môn quan trọng nhất, nên học nhiều nhất.",
      "right": "Cột chỉ nói số người chọn; quan trọng hay không là câu hỏi khác, dữ liệu này không trả lời."
     },
     "links": [
      "4.10",
      "4.2",
      "5.5"
     ],
     "slug": "bieu-do-cot"
    },
    {
     "code": "4.2",
     "title": "Biểu đồ đường",
     "grades": [
      3,
      4,
      5
     ],
     "model": "chart",
     "goal": "Đọc biểu đồ đường để thấy sự thay đổi của một đại lượng theo thời gian.",
     "situation": "Nhiệt độ sân trường đo được: 7 giờ 26°C, 9 giờ 29°C, 11 giờ 32°C, 13 giờ 33°C, 15 giờ 31°C.",
     "predict": {
      "q": "Đoạn đường đi lên từ 7 giờ đến 13 giờ cho biết điều gì?",
      "options": [
       "Nhiệt độ đứng yên suốt buổi sáng",
       "Nhiệt độ tăng dần từ 26°C lên 33°C trong khoảng thời gian đó",
       "Trời sắp mưa vào buổi chiều"
      ],
      "answer": 1,
      "explain": "Đường đi lên nghĩa là giá trị tăng theo thời gian; độ dốc cho thấy tăng nhanh hay chậm."
     },
     "observe": "Các điểm nhiệt độ nối thành đường trên sa bàn; kéo thời gian chạy, điểm sáng di chuyển dọc đường cong.",
     "explain": "Biểu đồ đường hợp với dữ liệu theo thời gian có thứ tự; nối các nhóm không thứ tự như môn học bằng đường là vô nghĩa.",
     "apply": "Ghi nhiệt độ hoặc số bạn có mặt ở năm thời điểm trong ngày và vẽ biểu đồ đường.",
     "misconception": {
      "wrong": "Nối điểm nào bằng đường cũng được, kể cả các môn học.",
      "right": "Đường nối hàm ý thay đổi liên tục theo thứ tự; môn học không có thứ tự nên dùng cột."
     },
     "links": [
      "4.1",
      "4.3",
      "5.6"
     ],
     "slug": "bieu-do-duong"
    },
    {
     "code": "4.3",
     "title": "Biểu đồ tròn",
     "grades": [
      3,
      4,
      5
     ],
     "model": "chart",
     "goal": "Đọc biểu đồ tròn để thấy mỗi phần chiếm bao nhiêu trong tổng thể.",
     "situation": "Cách đến trường của lớp: đi bộ 40%, được chở 35%, đi xe đạp 25%.",
     "predict": {
      "q": "Miếng tròn lớn nhất ứng với nhóm nào?",
      "options": [
       "Nhóm đi xe đạp, chiếm 25% cả lớp",
       "Nhóm đi bộ, chiếm 40% cả lớp",
       "Nhóm chiếm đúng một nửa lớp"
      ],
      "answer": 1,
      "explain": "Góc của miếng tỉ lệ với phần trăm: 40% là phần lớn nhất nên miếng đi bộ rộng nhất, bằng 144 độ của vòng tròn."
     },
     "observe": "Miếng tròn quét góc trên sa bàn theo phần trăm; đổi số bạn từng nhóm, miếng nở ra co lại và tổng luôn 100%.",
     "explain": "Biểu đồ tròn chỉ hợp khi các phần cộng lại thành một tổng thể 100%; quá nhiều miếng nhỏ sẽ khó đọc và khó so sánh.",
     "apply": "Đổi số bạn ba nhóm trong lớp thành phần trăm và vẽ biểu đồ tròn, kiểm tra tổng bằng 100%.",
     "misconception": {
      "wrong": "Biểu đồ tròn dùng được cho mọi dữ liệu, kể cả nhiệt độ theo giờ.",
      "right": "Nhiệt độ theo giờ không phải các phần của một tổng thể; đó là việc của biểu đồ đường."
     },
     "links": [
      "4.2",
      "4.4",
      "5.7"
     ],
     "slug": "bieu-do-tron"
    },
    {
     "code": "4.4",
     "title": "Biểu đồ tranh",
     "grades": [
      3,
      4,
      5
     ],
     "model": "chart",
     "goal": "Đọc biểu đồ tranh với chú thích tỉ lệ: mỗi hình đại diện một lượng nhất định.",
     "situation": "Biểu đồ tranh số sách thư viện cho mượn ghi chú thích: mỗi hình cuốn sách tượng trưng 5 quyển; lớp 3A có 6 hình.",
     "predict": {
      "q": "6 hình cuốn sách trong biểu đồ nghĩa là bao nhiêu quyển?",
      "options": [
       "11 quyển sách",
       "6 quyển sách",
       "30 quyển sách"
      ],
      "answer": 2,
      "explain": "Mỗi hình bằng 5 quyển nên 6 hình bằng 6 nhân 5 bằng 30 quyển; chú thích tỉ lệ là chìa khóa đọc biểu đồ tranh."
     },
     "observe": "Hình cuốn sách xếp thành hàng trên sa bàn; đổi chú thích tỉ lệ, cùng một hàng hình mang nghĩa số lượng khác hẳn.",
     "explain": "Biểu đồ tranh thân thiện với người đọc nhỏ tuổi nhưng phải đọc chú thích trước; nửa hình nghĩa là nửa lượng.",
     "apply": "Vẽ biểu đồ tranh số cây xanh của ba lớp với chú thích mỗi hình bằng 2 cây.",
     "misconception": {
      "wrong": "Đếm số hình là ra ngay số lượng thật.",
      "right": "Số hình phải nhân với tỉ lệ trong chú thích mới ra lượng thật."
     },
     "links": [
      "4.3",
      "4.5",
      "5.8"
     ],
     "slug": "bieu-do-tranh"
    },
    {
     "code": "4.5",
     "title": "Biểu đồ tần suất",
     "grades": [
      3,
      4,
      5
     ],
     "model": "chart",
     "goal": "Đọc biểu đồ tần suất: gom số liệu liên tục thành các khoảng để thấy hình dáng phân bố.",
     "situation": "Chiều cao 32 bạn gom theo khoảng: 125–130 cm có 5 bạn, 130–135 cm có 12 bạn, 135–140 cm có 10 bạn, 140–145 cm có 5 bạn.",
     "predict": {
      "q": "Khoảng chiều cao nào có nhiều bạn nhất?",
      "options": [
       "Không thể biết được từ biểu đồ này",
       "Khoảng 130–135 cm với 12 bạn",
       "Khoảng 140–145 cm vì đó là khoảng cao nhất"
      ],
      "answer": 1,
      "explain": "Cột của khoảng 130–135 cm cao nhất với 12 bạn; các cột kề nhau cho thấy chiều cao tụ đông ở khoảng giữa."
     },
     "observe": "Chấm chiều cao từng bạn rơi vào các khoảng trên sa bàn, cột tần suất mọc lên và hình dáng phân bố hiện rõ.",
     "explain": "Biểu đồ tần suất gom số liên tục thành khoảng, các cột chạm nhau vì trục số liên tục — khác biểu đồ cột nhóm rời có khe hở.",
     "apply": "Gom điểm kiểm tra của tổ thành các khoảng 5 điểm và vẽ biểu đồ tần suất.",
     "misconception": {
      "wrong": "Biểu đồ tần suất giống hệt biểu đồ cột, chỉ khác tên gọi.",
      "right": "Cột tần suất là khoảng số liên tục chạm nhau; cột nhóm rời tách nhau và đổi thứ tự được."
     },
     "links": [
      "4.4",
      "4.6",
      "5.9"
     ],
     "slug": "bieu-do-tan-suat"
    },
    {
     "code": "4.6",
     "title": "Biểu đồ điểm",
     "grades": [
      3,
      4,
      5
     ],
     "model": "chart",
     "goal": "Đọc biểu đồ điểm: mỗi chấm là một cá nhân trên trục số.",
     "situation": "Biểu đồ điểm số sách mỗi bạn đọc trong tháng: các chấm chồng cao nhất ở vị trí số 3 trên trục.",
     "predict": {
      "q": "Chồng chấm cao nhất ở số 3 nghĩa là gì?",
      "options": [
       "Nhiều bạn đọc đúng 3 quyển sách nhất trong tháng",
       "Một bạn đọc được rất nhiều sách",
       "Cả lớp đọc tổng cộng 3 quyển sách"
      ],
      "answer": 0,
      "explain": "Mỗi chấm là một bạn; chồng cao nhất tại 3 cho thấy số sách phổ biến nhất của lớp là 3 quyển."
     },
     "observe": "Chấm từng bạn rơi xuống trục số trên sa bàn, chồng lên nhau thành tháp; chấm xa bầy hiện rõ là ngoại lai.",
     "explain": "Biểu đồ điểm giữ được từng cá nhân đồng thời cho thấy chỗ tụ đông và giá trị ngoại lai — hợp với nhóm nhỏ.",
     "apply": "Vẽ biểu đồ điểm số anh chị em của các bạn trong tổ và nhận xét chồng chấm cao nhất.",
     "misconception": {
      "wrong": "Chồng chấm cao nhất là bạn cao nhất lớp.",
      "right": "Chiều cao chồng chấm là số bạn, không phải chiều cao của ai; vị trí trên trục mới là giá trị."
     },
     "links": [
      "4.5",
      "4.7",
      "5.10"
     ],
     "slug": "bieu-do-diem"
    },
    {
     "code": "4.7",
     "title": "Biểu đồ hộp",
     "grades": [
      5
     ],
     "model": "chart",
     "goal": "Đọc biểu đồ hộp: trung vị, khoảng giữa và hai đầu min–max của một phân bố.",
     "situation": "Biểu đồ hộp điểm kiểm tra của lớp: hộp trải từ 6 đến 9 điểm, đường kẻ trong hộp ở vị trí 8, hai râu chạm 4 và 10.",
     "predict": {
      "q": "Đường kẻ nằm trong hộp cho biết điều gì?",
      "options": [
       "Trung vị của lớp là 8 điểm — một nửa lớp đạt từ 8 trở lên",
       "Điểm của cô giáo là 8",
       "Điểm cao nhất của lớp là 8"
      ],
      "answer": 0,
      "explain": "Đường trong hộp là trung vị; hộp chứa nửa số bạn ở giữa (6 đến 9), râu vươn tới điểm thấp nhất 4 và cao nhất 10."
     },
     "observe": "Hộp mở ra thành năm con số trên sa bàn; đặt hai hộp của hai lớp cạnh nhau để so sánh độ trải.",
     "explain": "Biểu đồ hộp tóm tắt phân bố bằng năm số, rất mạnh khi so sánh độ trải và trung vị của nhiều nhóm cùng lúc.",
     "apply": "Sắp xếp điểm của tổ, tìm min, trung vị, max và phác thảo biểu đồ hộp đơn giản.",
     "misconception": {
      "wrong": "Hộp càng dài thì lớp càng giỏi.",
      "right": "Hộp dài nghĩa là điểm trải rộng, chênh lệch lớn; giỏi hay không nhìn vào vị trí hộp và trung vị."
     },
     "links": [
      "4.6",
      "4.8",
      "5.1"
     ],
     "slug": "bieu-do-hop"
    },
    {
     "code": "4.8",
     "title": "Bản đồ nhiệt",
     "grades": [
      4,
      5
     ],
     "model": "heatmap",
     "goal": "Đọc bản đồ nhiệt: độ đậm của màu mã hóa độ lớn của giá trị theo hai chiều.",
     "situation": "Bảng lượt mượn sách thư viện theo thứ trong tuần và từng tuần được tô màu: ô thứ Sáu tuần 3 đậm nhất.",
     "predict": {
      "q": "Ô màu đậm nhất trong bản đồ nhiệt nghĩa là gì?",
      "options": [
       "Ô đó bị trống, không có dữ liệu",
       "Ngày hôm đó trời nóng nhất theo nghĩa đen",
       "Giá trị lớn nhất: thứ Sáu tuần 3 có lượt mượn sách nhiều nhất"
      ],
      "answer": 2,
      "explain": "Màu càng đậm giá trị càng lớn theo thang màu kèm theo; ô đậm nhất là nơi lượt mượn cao nhất."
     },
     "observe": "Màu lan trên lưới thứ × tuần trên sa bàn; rê qua từng ô, con số thật hiện lên cạnh thang màu.",
     "explain": "Bản đồ nhiệt biến bảng số hai chiều thành mẫu hình màu, giúp thấy ngay hàng, cột nào nổi bật mà không đọc từng ô.",
     "apply": "Tô bản đồ nhiệt cho bảng số bạn vắng theo thứ trong bốn tuần và tìm ô đậm nhất.",
     "misconception": {
      "wrong": "Màu đậm luôn nghĩa là xấu, màu nhạt là tốt.",
      "right": "Đậm hay nhạt chỉ là độ lớn; tốt hay xấu tùy đại lượng đang đo là lượt mượn sách hay số bạn vắng."
     },
     "links": [
      "4.7",
      "4.9",
      "5.2"
     ],
     "slug": "ban-do-nhiet"
    },
    {
     "code": "4.9",
     "title": "Biểu đồ gây hiểu lầm",
     "grades": [
      3,
      4,
      5
     ],
     "model": "chart-trap",
     "goal": "Nhận diện biểu đồ gây hiểu lầm, đặc biệt trục số bị cắt cụt phóng đại chênh lệch.",
     "situation": "Biểu đồ cột doanh số hai tháng ghi 92 và 95, nhưng trục số bắt đầu từ 90 nên cột 95 trông cao gấp đôi cột 92.",
     "predict": {
      "q": "Vì sao chênh lệch trông khổng lồ trong biểu đồ này?",
      "options": [
       "Trục số không bắt đầu từ 0 nên tỉ lệ chiều cao cột bị bóp méo",
       "Cột vẽ sai màu nên trông cao hơn",
       "Doanh số thật chênh nhau gấp đôi"
      ],
      "answer": 0,
      "explain": "Chênh lệch thật chỉ là 3 đơn vị, khoảng 3%; cắt trục từ 90 làm phần cột còn lại trông chênh gấp đôi."
     },
     "observe": "Kéo trục số về 0 trên sa bàn: hai cột cân lại gần bằng nhau và sự phóng đại biến mất.",
     "explain": "Kiểm tra biểu đồ trung thực gồm: trục bắt đầu từ đâu, tỉ lệ có đều không, khoảng thời gian có bị chọn lọc không.",
     "apply": "Săn một biểu đồ quảng cáo gây hiểu lầm và chỉ ra trục số hoặc tỉ lệ bị bóp méo ở đâu.",
     "misconception": {
      "wrong": "Biểu đồ in đẹp, có số liệu thật thì chắc chắn trung thực.",
      "right": "Số thật vẫn lừa được mắt nếu trục bị cắt, tỉ lệ méo hoặc chỉ chọn khoảng thời gian có lợi."
     },
     "links": [
      "4.8",
      "4.10",
      "5.3"
     ],
     "slug": "bieu-do-gay-hieu-lam"
    },
    {
     "code": "4.10",
     "title": "Chọn đúng biểu đồ",
     "grades": [
      3,
      4,
      5
     ],
     "model": "chart",
     "goal": "Chọn đúng loại biểu đồ theo loại dữ liệu và câu hỏi cần trả lời.",
     "situation": "Em muốn trình bày nhiệt độ sân trường thay đổi qua bảy ngày trong tuần cho cả lớp xem.",
     "predict": {
      "q": "Biểu đồ nào phù hợp nhất cho việc này?",
      "options": [
       "Biểu đồ đường theo từng ngày",
       "Biểu đồ tròn chia bảy miếng bằng nhau",
       "Biểu đồ tranh không có chú thích tỉ lệ"
      ],
      "answer": 0,
      "explain": "Dữ liệu theo thời gian cần biểu đồ đường để thấy tăng giảm; tròn dành cho phần của tổng thể."
     },
     "observe": "Thẻ câu hỏi khớp với thẻ biểu đồ trên sa bàn: so sánh nhóm, theo thời gian, phần tổng thể, phân bố.",
     "explain": "Quy tắc chọn biểu đồ: so sánh nhóm dùng cột, thay đổi theo thời gian dùng đường, phần của tổng dùng tròn, phân bố dùng tần suất, điểm hoặc hộp.",
     "apply": "Chọn biểu đồ cho bốn câu hỏi khác nhau của lớp và giải thích lí do từng lựa chọn.",
     "misconception": {
      "wrong": "Biểu đồ nào đẹp nhất, nhiều màu nhất thì dùng biểu đồ đó.",
      "right": "Biểu đồ đúng là biểu đồ khớp câu hỏi và loại dữ liệu; đẹp mà sai loại là kể sai chuyện."
     },
     "links": [
      "4.9",
      "4.1",
      "5.4"
     ],
     "slug": "chon-dung-bieu-do"
    }
   ]
  },
  {
   "id": 5,
   "name": "Thống kê mô tả",
   "tag": "Tóm tắt bằng con số",
   "color": "#8b5cf6",
   "status": "sau",
   "desc": "Trung bình, trung vị, mốt, khoảng, phần trăm, tỉ lệ: vài con số tóm tắt cả một lớp, miễn chọn đúng số đại diện.",
   "slug": "thong-ke-mo-ta",
   "nodes": [
    {
     "code": "5.1",
     "title": "Đếm và tổng",
     "grades": [
      4,
      5
     ],
     "model": "stats",
     "goal": "Đếm và tính tổng chính xác, nền tảng của mọi thống kê sau này.",
     "situation": "Số sách thư viện cho mượn năm ngày trong tuần lần lượt là 12, 15, 9, 14 và 10 quyển.",
     "predict": {
      "q": "Tổng số sách cho mượn trong năm ngày là bao nhiêu?",
      "options": [
       "70 quyển",
       "60 quyển",
       "50 quyển"
      ],
      "answer": 1,
      "explain": "12 cộng 15 cộng 9 cộng 14 cộng 10 bằng 60 quyển; cộng dồn từng ngày và kiểm lại là cách tránh nhầm."
     },
     "observe": "Sách từng ngày đổ vào một chồng chung trên sa bàn, bộ đếm tổng cộng dồn đến 60.",
     "explain": "Tổng là bước đầu của trung bình, phần trăm và mọi tóm tắt khác; đếm đúng đơn vị và đủ phạm vi trước khi cộng.",
     "apply": "Tính tổng số bạn vắng học của lớp trong một tuần từ sổ điểm danh.",
     "misconception": {
      "wrong": "Tổng lớn nghĩa là ngày nào cũng mượn nhiều sách.",
      "right": "Tổng 60 có thể gồm ngày 15 và ngày 9; tổng không nói gì về từng ngày riêng lẻ."
     },
     "links": [
      "5.10",
      "5.2",
      "6.6"
     ],
     "slug": "dem-va-tong"
    },
    {
     "code": "5.2",
     "title": "Trung bình cộng",
     "grades": [
      4,
      5
     ],
     "model": "stats",
     "goal": "Tính trung bình cộng như mức chia đều: tổng chia cho số lượng.",
     "situation": "Bốn bạn có lần lượt 6, 8, 10 và 12 viên bi; các bạn muốn chia đều số bi cho nhau.",
     "predict": {
      "q": "Sau khi chia đều, mỗi bạn có bao nhiêu viên bi?",
      "options": [
       "8 viên bi",
       "9 viên bi",
       "10 viên bi"
      ],
      "answer": 1,
      "explain": "Tổng số bi là 36, chia đều cho 4 bạn được 9 viên mỗi bạn — đó chính là trung bình cộng."
     },
     "observe": "Cột bi của bốn bạn san đều trên sa bàn như mực nước: cột cao hạ xuống, cột thấp dâng lên, gặp nhau ở mức 9.",
     "explain": "Trung bình là mức chia đều tưởng tượng; nó có thể không trùng số của bất kì bạn nào và rất nhạy với giá trị ngoại lai.",
     "apply": "Tính điểm trung bình năm bài kiểm tra của em và giải thích bằng hình ảnh chia đều.",
     "misconception": {
      "wrong": "Trung bình luôn là số của một bạn thật nào đó trong nhóm.",
      "right": "Không bạn nào có đúng 9 viên; trung bình là mức chia đều, không nhất thiết tồn tại thật."
     },
     "links": [
      "5.1",
      "5.3",
      "6.7"
     ],
     "slug": "trung-binh-cong"
    },
    {
     "code": "5.3",
     "title": "Trung vị",
     "grades": [
      4,
      5
     ],
     "model": "stats",
     "goal": "Tìm trung vị: giá trị đứng giữa sau khi sắp xếp dãy số theo thứ tự.",
     "situation": "Điểm kiểm tra của năm bạn là 5, 7, 8, 9 và 10 điểm.",
     "predict": {
      "q": "Trung vị của dãy điểm này là bao nhiêu?",
      "options": [
       "7 điểm, số đứng thứ hai",
       "8 điểm, số đứng giữa dãy đã sắp xếp",
       "9 điểm, số gần cao nhất"
      ],
      "answer": 1,
      "explain": "Dãy đã xếp tăng dần, số ở vị trí giữa của năm số là số thứ ba: 8 điểm."
     },
     "observe": "Năm bạn xếp hàng theo điểm trên sa bàn, bạn đứng giữa bước ra mang theo trung vị.",
     "explain": "Trung vị chia nhóm thành hai nửa bằng nhau và bền vững trước ngoại lai hơn trung bình cộng.",
     "apply": "Tìm trung vị chiều cao của tổ em sau khi sắp xếp số đo của từng bạn.",
     "misconception": {
      "wrong": "Trung vị là số nằm giữa bảng, chưa cần sắp xếp.",
      "right": "Phải sắp xếp tăng dần trước; số giữa của dãy chưa xếp không có ý nghĩa trung vị."
     },
     "links": [
      "5.2",
      "5.4",
      "6.8"
     ],
     "slug": "trung-vi"
    },
    {
     "code": "5.4",
     "title": "Số xuất hiện nhiều nhất",
     "grades": [
      4,
      5
     ],
     "model": "stats",
     "goal": "Tìm số xuất hiện nhiều nhất (mốt) và ứng dụng của nó trong quyết định thực tế.",
     "situation": "Thống kê cỡ giày của lớp: cỡ 34 có 9 bạn đi, nhiều hơn mọi cỡ khác.",
     "predict": {
      "q": "Số xuất hiện nhiều nhất ở đây cho em biết điều gì hữu ích?",
      "options": [
       "Cỡ giày phổ biến nhất của lớp là 34, nên chuẩn bị nhiều đôi cỡ này nhất",
       "Cỡ giày trung bình của lớp là 34",
       "Cỡ giày lớn nhất của lớp là 34"
      ],
      "answer": 0,
      "explain": "Mốt là giá trị có tần suất cao nhất; với cỡ giày, mốt giúp quyết định nhập số lượng từng cỡ."
     },
     "observe": "Giày từng cỡ xếp chồng trên sa bàn, chồng cỡ 34 cao nhất và được gắn cờ phổ biến nhất.",
     "explain": "Mốt hợp với dữ liệu nhóm như màu sắc, cỡ giày, môn yêu thích — nơi trung bình không có nghĩa; một dãy có thể có nhiều mốt.",
     "apply": "Tìm màu áo xuất hiện nhiều nhất trong lớp và đề xuất màu áo đồng phục cho hoạt động nhóm.",
     "misconception": {
      "wrong": "Số xuất hiện nhiều nhất là số lớn nhất trong dãy.",
      "right": "Mốt là số gặp nhiều lần nhất, không phải số có giá trị lớn nhất."
     },
     "links": [
      "5.3",
      "5.5",
      "6.9"
     ],
     "slug": "so-xuat-hien-nhieu-nhat"
    },
    {
     "code": "5.5",
     "title": "Khoảng biến thiên",
     "grades": [
      4,
      5
     ],
     "model": "stats",
     "goal": "Tính khoảng biến thiên bằng giá trị lớn nhất trừ giá trị nhỏ nhất để thấy độ trải của dữ liệu.",
     "situation": "Một ngày ở Đà Nẵng nhiệt độ thấp nhất 24°C vào sáng sớm và cao nhất 33°C vào trưa.",
     "predict": {
      "q": "Khoảng biến thiên nhiệt độ trong ngày là bao nhiêu?",
      "options": [
       "9°C",
       "28,5°C",
       "57°C"
      ],
      "answer": 0,
      "explain": "Khoảng biến thiên bằng 33 trừ 24 bằng 9 độ; nó cho biết nhiệt độ dao động rộng đến mức nào trong ngày."
     },
     "observe": "Thước nhiệt giãn từ 24 đến 33 trên sa bàn; hai ngày cùng trung bình nhưng khoảng giãn khác hẳn nhau.",
     "explain": "Khoảng biến thiên đo độ trải đơn giản nhất nhưng nhạy với một giá trị ngoại lai duy nhất ở hai đầu.",
     "apply": "Tính khoảng biến thiên điểm kiểm tra của tổ em và nhận xét độ chênh lệch giữa bạn cao nhất, thấp nhất.",
     "misconception": {
      "wrong": "Hai nhóm có trung bình bằng nhau thì giống hệt nhau.",
      "right": "Trung bình bằng nhau nhưng độ trải có thể khác xa: một nhóm đều nhau, một nhóm chênh lệch lớn."
     },
     "links": [
      "5.4",
      "5.6",
      "6.10"
     ],
     "slug": "khoang-bien-thien"
    },
    {
     "code": "5.6",
     "title": "Phần trăm",
     "grades": [
      4,
      5
     ],
     "model": "stats",
     "goal": "Đổi một phần của tổng thể thành phần trăm để so sánh các nhóm khác cỡ nhau.",
     "situation": "Lớp em có 40 bạn, trong đó 10 bạn thích môn bơi.",
     "predict": {
      "q": "10 bạn trong tổng số 40 bạn chiếm bao nhiêu phần trăm?",
      "options": [
       "10%",
       "25%",
       "40%"
      ],
      "answer": 1,
      "explain": "10 chia 40 bằng 0,25, tức 25 phần trong 100 phần — một phần tư của lớp."
     },
     "observe": "Lưới 100 ô trên sa bàn tô màu 25 ô; đổi cỡ lớp, phần tô vẫn giữ đúng tỉ lệ một phần tư.",
     "explain": "Phần trăm chuẩn hóa mọi nhóm về thang 100, giúp so sánh công bằng lớp 40 bạn với trường 708 bạn.",
     "apply": "Đổi các tỉ lệ 15/30 và 9/36 thành phần trăm và so sánh hai tỉ lệ đó.",
     "misconception": {
      "wrong": "Nhóm nào có số bạn nhiều hơn thì phần trăm luôn cao hơn.",
      "right": "Phần trăm còn phụ thuộc tổng số: 10 trong 40 là 25%, nhưng 12 trong 60 chỉ là 20%."
     },
     "links": [
      "5.5",
      "5.7",
      "6.1"
     ],
     "slug": "phan-tram"
    },
    {
     "code": "5.7",
     "title": "Tỉ lệ",
     "grades": [
      4,
      5
     ],
     "model": "stats",
     "goal": "Viết và rút gọn tỉ lệ giữa hai lượng, phân biệt tỉ lệ với phần trăm của tổng.",
     "situation": "Một tổ học tập có 6 bạn nữ và 4 bạn nam.",
     "predict": {
      "q": "Tỉ lệ bạn nữ so với bạn nam rút gọn là bao nhiêu?",
      "options": [
       "2 : 3",
       "6 : 10",
       "3 : 2"
      ],
      "answer": 2,
      "explain": "6 và 4 cùng chia hết cho 2 nên tỉ lệ nữ : nam rút gọn thành 3 : 2; thứ tự hai vế rất quan trọng."
     },
     "observe": "Chia tổ thành các nhóm nhỏ 3 nữ 2 nam trên sa bàn; tỉ lệ giữ nguyên khi nhân cả hai vế cùng một số.",
     "explain": "Tỉ lệ so sánh hai lượng với nhau, còn phần trăm so sánh một phần với tổng thể — 3:2 không phải 3 phần trăm.",
     "apply": "Viết tỉ lệ sách truyện so với sách khoa học trên kệ lớp và rút gọn.",
     "misconception": {
      "wrong": "Tỉ lệ và phần trăm là cùng một thứ, viết sao cũng được.",
      "right": "Tỉ lệ 3:2 nói quan hệ giữa hai nhóm; phần trăm nói một phần chiếm bao nhiêu của tổng."
     },
     "links": [
      "5.6",
      "5.8",
      "6.2"
     ],
     "slug": "ti-le"
    },
    {
     "code": "5.8",
     "title": "So sánh hai nhóm",
     "grades": [
      4,
      5
     ],
     "model": "stats",
     "goal": "So sánh hai nhóm một cách công bằng: nhìn cả cỡ nhóm và độ trải, không chỉ trung bình.",
     "situation": "Lớp A có 30 bạn, điểm trung bình 8,0; lớp B có 10 bạn, điểm trung bình 8,2.",
     "predict": {
      "q": "Khi so sánh hai lớp, điều gì cần chú ý ngoài con số trung bình?",
      "options": [
       "Lớp ít bạn luôn học giỏi hơn lớp đông bạn",
       "Chỉ cần trung bình lớn hơn là lớp đó giỏi hơn chắc chắn",
       "Cỡ nhóm và độ trải điểm: nhóm nhỏ dễ bị một vài điểm cao kéo trung bình lên"
      ],
      "answer": 2,
      "explain": "Chênh 0,2 điểm với nhóm 10 bạn có thể do may rủi của vài cá nhân; cần nhìn cả phân bố điểm của hai lớp."
     },
     "observe": "Hai phân bố điểm chồng lên nhau trên sa bàn: trung bình sát nhau nhưng hình dáng trải rộng khác hẳn.",
     "explain": "So sánh công bằng dùng cùng thước đo, xét cỡ mẫu và độ trải; chênh lệch nhỏ trong nhóm nhỏ chưa nói lên điều chắc chắn.",
     "apply": "So sánh điểm hai tổ bằng cả trung vị và khoảng biến thiên, viết kết luận thận trọng.",
     "misconception": {
      "wrong": "Trung bình cao hơn 0,2 là chắc chắn giỏi hơn.",
      "right": "Chênh lệch nhỏ có thể nằm trong dao động ngẫu nhiên, nhất là khi nhóm ít người."
     },
     "links": [
      "5.7",
      "5.9",
      "6.3"
     ],
     "slug": "so-sanh-hai-nhom"
    },
    {
     "code": "5.9",
     "title": "Số nào đại diện tốt",
     "grades": [
      5
     ],
     "model": "stats",
     "goal": "Chọn số đại diện phù hợp — trung bình, trung vị hay mốt — theo hình dáng dữ liệu.",
     "situation": "Tiền tiêu vặt mỗi tuần của 10 bạn: chín bạn được 10 nghìn đồng, một bạn được 200 nghìn đồng; trung bình là 29 nghìn, trung vị là 10 nghìn.",
     "predict": {
      "q": "Con số nào đại diện tốt nhất cho một bạn điển hình trong nhóm?",
      "options": [
       "Trung bình 29 nghìn đồng",
       "Trung vị 10 nghìn đồng, không bị bạn ngoại lai kéo lệch",
       "Số lớn nhất 200 nghìn đồng"
      ],
      "answer": 1,
      "explain": "Chín trong mười bạn ở mức 10 nghìn; trung bình 29 nghìn không giống bất kì bạn nào vì bị một giá trị lớn kéo lên."
     },
     "observe": "Cột tiền của mười bạn trên sa bàn: một cột vọt cao kéo đường trung bình lên xa khỏi chín cột còn lại.",
     "explain": "Dữ liệu lệch có ngoại lai thì trung vị đại diện tốt hơn; dữ liệu đều thì trung bình tốt; dữ liệu nhóm như cỡ giày thì dùng mốt.",
     "apply": "Chọn số đại diện cho ba tình huống: chiều cao lớp, tiền tiêu vặt có ngoại lai, cỡ giày đặt mua.",
     "misconception": {
      "wrong": "Trung bình cộng luôn là số đại diện tốt nhất cho mọi nhóm.",
      "right": "Trung bình nhạy với ngoại lai; chọn số đại diện phải nhìn hình dáng dữ liệu trước."
     },
     "links": [
      "5.8",
      "5.10",
      "6.4"
     ],
     "slug": "so-nao-dai-dien-tot"
    },
    {
     "code": "5.10",
     "title": "Kể chuyện bằng số",
     "grades": [
      4,
      5
     ],
     "model": "stats",
     "goal": "Kể chuyện bằng số: kết luận bám bằng chứng, nêu rõ mẫu và phạm vi, không nói quá dữ liệu.",
     "situation": "Khảo sát môn yêu thích của lớp 32 bạn: Tin học được 12 bạn chọn, cao nhất trong bốn môn được hỏi.",
     "predict": {
      "q": "Câu kết luận nào đúng và trung thực nhất?",
      "options": [
       "'Mọi bạn trong lớp đều mê Tin học nhất.'",
       "'Tin học là môn hay nhất của toàn trường.'",
       "'12 trong 32 bạn (37,5%) chọn Tin học, cao nhất trong bốn môn khảo sát.'"
      ],
      "answer": 2,
      "explain": "12/32 bằng 37,5%, là tỉ lệ cao nhất trong khảo sát của lớp — kết luận chỉ được nói trong phạm vi đã hỏi."
     },
     "observe": "Câu chuyện lắp ghép từ các mảnh số trên sa bàn: số đếm, tổng mẫu, phần trăm và phạm vi khảo sát.",
     "explain": "Kể chuyện bằng số tốt gồm bằng chứng cụ thể, mẫu và phạm vi rõ ràng; nói quá dữ liệu là cách nhanh nhất mất uy tín.",
     "apply": "Viết hai câu kết luận từ biểu đồ khảo sát lớp em, mỗi câu kèm số đếm và tổng số bạn được hỏi.",
     "misconception": {
      "wrong": "Kết luận càng mạnh, càng tuyệt đối thì càng thuyết phục.",
      "right": "Kết luận vượt quá dữ liệu bị phản bác ngay khi người đọc kiểm tra con số gốc."
     },
     "links": [
      "5.9",
      "5.1",
      "6.5"
     ],
     "slug": "ke-chuyen-bang-so"
    }
   ]
  },
  {
   "id": 6,
   "name": "Xác suất",
   "tag": "May rủi có quy luật",
   "color": "#ec4899",
   "status": "sau",
   "desc": "Đồng xu, xúc xắc, mô phỏng lặp lại: từng lần thì may rủi, nhiều lần thì quy luật hiện rõ.",
   "slug": "xac-suat",
   "nodes": [
    {
     "code": "6.1",
     "title": "Khả năng xảy ra",
     "grades": [
      4,
      5
     ],
     "model": "chance",
     "goal": "Đặt khả năng xảy ra lên thang từ 0 (không thể) đến 1 (chắc chắn).",
     "situation": "Một túi vải chứa 10 viên bi đỏ, không có viên bi màu nào khác; em nhắm mắt rút một viên.",
     "predict": {
      "q": "Khả năng rút được viên bi xanh là bao nhiêu?",
      "options": [
       "Chắc chắn xảy ra",
       "Không thể xảy ra, xác suất bằng 0",
       "Rất có thể xảy ra"
      ],
      "answer": 1,
      "explain": "Trong túi không có bi xanh nào nên sự kiện rút bi xanh không thể xảy ra, xác suất 0."
     },
     "observe": "Thang khả năng từ không thể đến chắc chắn trên sa bàn; kéo các sự kiện đặt đúng vị trí của chúng.",
     "explain": "Xác suất là con số từ 0 đến 1: 0 là không thể, 1 là chắc chắn, ở giữa là có thể với mức độ khác nhau.",
     "apply": "Xếp năm sự kiện quen thuộc lên thang khả năng và giải thích vị trí từng sự kiện.",
     "misconception": {
      "wrong": "Chuyện chưa từng xảy ra thì không thể xảy ra.",
      "right": "Chưa xảy ra khác với không thể; xác suất 0 chỉ dành cho sự kiện không có cách nào xảy ra."
     },
     "links": [
      "6.10",
      "6.2",
      "7.7"
     ],
     "slug": "kha-nang-xay-ra"
    },
    {
     "code": "6.2",
     "title": "Đồng xu công bằng",
     "grades": [
      4,
      5
     ],
     "model": "chance",
     "goal": "Hiểu đồng xu công bằng: mỗi lần tung, hai mặt có khả năng như nhau và không nhớ lần trước.",
     "situation": "Em tung một đồng xu công bằng bốn lần liên tiếp và cả bốn lần đều ra mặt ngửa.",
     "predict": {
      "q": "Lần tung thứ năm, khả năng ra mặt ngửa là bao nhiêu?",
      "options": [
       "Chắc chắn ra mặt sấp để bù lại bốn lần ngửa",
       "Gần như chắc chắn ngửa tiếp vì đang có đà may",
       "Vẫn một nửa, vì đồng xu không có trí nhớ"
      ],
      "answer": 2,
      "explain": "Mỗi lần tung là một sự kiện mới với hai mặt như nhau; bốn lần ngửa trước không đổi khả năng lần thứ năm."
     },
     "observe": "Tung xu thật trên sa bàn và đếm chuỗi kết quả: chuỗi ngửa dài vẫn xuất hiện tự nhiên trong dãy ngẫu nhiên.",
     "explain": "Sự kiện độc lập không có trí nhớ và không có món nợ phải bù; cảm giác 'đến lượt' là ảo giác của người chơi.",
     "apply": "Tung đồng xu 20 lần, ghi dãy kết quả và tìm chuỗi giống nhau dài nhất.",
     "misconception": {
      "wrong": "Ra ngửa nhiều lần rồi thì sấp 'đến lượt' phải xuất hiện.",
      "right": "Đồng xu không biết mình đã ra gì; mỗi lần tung khả năng vẫn một nửa cho mỗi mặt."
     },
     "links": [
      "6.1",
      "6.3",
      "7.8"
     ],
     "slug": "dong-xu-cong-bang"
    },
    {
     "code": "6.3",
     "title": "Xúc xắc",
     "grades": [
      4,
      5
     ],
     "model": "chance",
     "goal": "Tính xác suất với xúc xắc sáu mặt đều nhau: kết quả thuận lợi chia tổng kết quả.",
     "situation": "Một con xúc xắc chuẩn có sáu mặt đánh số 1 đến 6, mỗi mặt có khả năng xuất hiện như nhau.",
     "predict": {
      "q": "Xác suất gieo được mặt 6 là bao nhiêu?",
      "options": [
       "6/6",
       "1/2",
       "1/6"
      ],
      "answer": 2,
      "explain": "Chỉ một mặt trong sáu mặt là mặt 6 nên xác suất bằng 1/6; tương tự xác suất ra số chẵn là 3/6 bằng 1/2."
     },
     "observe": "Sáu mặt xúc xắc mở phẳng trên sa bàn; tô màu mặt thuận lợi và đếm tỉ lệ của chúng.",
     "explain": "Khi các kết quả đều khả năng như nhau, xác suất bằng số kết quả thuận lợi chia tổng số kết quả có thể.",
     "apply": "Tính xác suất gieo xúc xắc ra số lẻ và ra số lớn hơn 4.",
     "misconception": {
      "wrong": "Mặt 6 khó ra hơn các mặt khác vì số 6 là số lớn nhất.",
      "right": "Mỗi mặt có diện tích và khả năng như nhau; con số in trên mặt không làm nó nặng hay nhẹ hơn."
     },
     "links": [
      "6.2",
      "6.4",
      "7.9"
     ],
     "slug": "xuc-xac"
    },
    {
     "code": "6.4",
     "title": "Mô phỏng lặp lại",
     "grades": [
      4,
      5
     ],
     "model": "sim",
     "goal": "Dùng mô phỏng lặp lại nhiều lần để ước lượng xác suất khó tính trực tiếp.",
     "situation": "Một vòng quay may mắn chia các ô màu không đều nhau; em quay thử 200 lần và đếm số lần dừng ở ô đỏ.",
     "predict": {
      "q": "Quay mô phỏng nhiều lần giúp em điều gì?",
      "options": [
       "Ước lượng xác suất dừng ở ô đỏ qua tỉ lệ số lần trúng trong nhiều lần quay",
       "Đảm bảo lần quay tiếp theo trúng ô đỏ",
       "Làm vòng quay đổi màu theo ý muốn"
      ],
      "answer": 0,
      "explain": "Tỉ lệ trúng sau nhiều lần quay xấp xỉ xác suất thật của ô đỏ, dù khó đo góc ô chính xác."
     },
     "observe": "Vòng quay quay nhanh 200 lần trên sa bàn, bộ đếm từng màu tích lũy và tỉ lệ dần ổn định.",
     "explain": "Mô phỏng biến bài toán xác suất khó thành thí nghiệm lặp lại; càng nhiều lần, ước lượng càng gần sự thật.",
     "apply": "Mô phỏng rút bi từ túi 100 lần, ghi tỉ lệ từng màu và so với số bi thật trong túi.",
     "misconception": {
      "wrong": "Mô phỏng năm lần là đủ để kết luận xác suất.",
      "right": "Ít lần thì dao động may rủi rất lớn; cần nhiều lần lặp lại để tỉ lệ ổn định."
     },
     "links": [
      "6.3",
      "6.5",
      "7.10"
     ],
     "slug": "mo-phong-lap-lai"
    },
    {
     "code": "6.5",
     "title": "Luật số lớn",
     "grades": [
      4,
      5
     ],
     "model": "sim",
     "goal": "Hiểu luật số lớn: càng nhiều lần thử, tỉ lệ kết quả càng tiến gần xác suất thật.",
     "situation": "Tung đồng xu 10 lần được 8 lần ngửa (80%); tung tiếp tới 1000 lần, tỉ lệ ngửa khoảng 50,3%.",
     "predict": {
      "q": "Điều gì xảy ra với tỉ lệ mặt ngửa khi số lần tung tăng lên rất nhiều?",
      "options": [
       "Tỉ lệ tiến dần về 50%, xác suất thật của mặt ngửa",
       "Tỉ lệ giữ nguyên 80% như mười lần đầu",
       "Mặt ngửa dần biến mất"
      ],
      "answer": 0,
      "explain": "Dao động ngắn hạn có thể lệch xa, nhưng tỉ lệ dài hạn hội tụ về xác suất thật 50%."
     },
     "observe": "Đồ thị tỉ lệ ngửa theo số lần tung trên sa bàn: đầu đồ thị nhảy mạnh, càng về sau càng bám sát đường 50%.",
     "explain": "Luật số lớn nói về tỉ lệ dài hạn, không hứa hẹn kết quả bù trừ trong vài lần tung tới.",
     "apply": "Tung xu 10 lần rồi 100 lần, so tỉ lệ ngửa của hai đợt với 50%.",
     "misconception": {
      "wrong": "Luật số lớn ép đồng xu phải ra sấp ngay để bù chuỗi ngửa.",
      "right": "Không có lực bù trừ nào cả; tỉ lệ tự ổn định vì mẫu số lớn dần, không phải vì xu đổi tính."
     },
     "links": [
      "6.4",
      "6.6",
      "7.1"
     ],
     "slug": "luat-so-lon"
    },
    {
     "code": "6.6",
     "title": "Cây xác suất",
     "grades": [
      4,
      5
     ],
     "model": "tree",
     "goal": "Vẽ cây xác suất để liệt kê đầy đủ các kết quả của hai bước liên tiếp.",
     "situation": "Em tung một đồng xu hai lần liên tiếp và ghi lại mặt xuất hiện mỗi lần.",
     "predict": {
      "q": "Có bao nhiêu kết quả có thể xảy ra cho hai lần tung?",
      "options": [
       "3 kết quả: hai ngửa, một ngửa một sấp, hai sấp",
       "2 kết quả: ngửa hoặc sấp",
       "4 kết quả: ngửa-ngửa, ngửa-sấp, sấp-ngửa, sấp-sấp"
      ],
      "answer": 2,
      "explain": "Lần một có 2 nhánh, mỗi nhánh lần hai lại rẽ 2, tổng cộng 4 kết quả; ngửa-sấp khác sấp-ngửa vì thứ tự lần tung khác nhau."
     },
     "observe": "Cây rẽ nhánh mọc trên sa bàn qua hai lần tung; mỗi lá của cây là một kết quả, xác suất hai ngửa là 1/4.",
     "explain": "Cây xác suất liệt kê không sót, không trùng mọi kết quả của các bước liên tiếp và là nền để tính xác suất từng nhánh.",
     "apply": "Vẽ cây xác suất chọn một áo trong hai áo và một quần trong ba quần, đếm tổng số bộ đồ.",
     "misconception": {
      "wrong": "Ngửa-sấp và sấp-ngửa là cùng một kết quả nên chỉ đếm một lần.",
      "right": "Khi xét thứ tự hai lần tung, chúng là hai kết quả riêng; gộp lại sẽ tính sai xác suất."
     },
     "links": [
      "6.5",
      "6.7",
      "7.2"
     ],
     "slug": "cay-xac-suat"
    },
    {
     "code": "6.7",
     "title": "Hai sự kiện độc lập",
     "grades": [
      5
     ],
     "model": "chance",
     "goal": "Nhân xác suất của hai sự kiện độc lập khi cần cả hai cùng xảy ra.",
     "situation": "Em tung đồng xu một lần và gieo xúc xắc một lần, hai việc không ảnh hưởng nhau.",
     "predict": {
      "q": "Xác suất được mặt ngửa và mặt 6 cùng lúc là bao nhiêu?",
      "options": [
       "1/8",
       "1/2 nhân 1/6 bằng 1/12",
       "1/2 cộng 1/6 bằng 2/3"
      ],
      "answer": 1,
      "explain": "Cần cả hai sự kiện cùng xảy ra và chúng độc lập nên nhân xác suất: một nửa nhân một phần sáu bằng một phần mười hai."
     },
     "observe": "Bảng lưới 2 nhân 6 ô trên sa bàn: đúng một ô trong mười hai ô là ngửa kèm mặt 6.",
     "explain": "Độc lập nghĩa là kết quả này không đổi khả năng kết quả kia; xác suất cả hai cùng xảy ra bằng tích hai xác suất.",
     "apply": "Tính xác suất tung được mặt sấp và gieo được số chẵn trong cùng một lượt.",
     "misconception": {
      "wrong": "Cần cả hai xảy ra thì cộng hai xác suất lại.",
      "right": "Cộng dành cho trường hợp hoặc cái này hoặc cái kia; cả hai cùng xảy ra phải nhân."
     },
     "links": [
      "6.6",
      "6.8",
      "7.3"
     ],
     "slug": "hai-su-kien-doc-lap"
    },
    {
     "code": "6.8",
     "title": "Xác suất có điều kiện",
     "grades": [
      5
     ],
     "model": "chance",
     "goal": "Cập nhật xác suất khi biết thêm thông tin: xác suất có điều kiện.",
     "situation": "Túi có 3 viên bi đỏ và 2 viên bi xanh; em rút một viên đỏ ra và không bỏ lại vào túi.",
     "predict": {
      "q": "Xác suất lần rút tiếp theo được bi đỏ là bao nhiêu?",
      "options": [
       "2/5",
       "3/5 như lúc ban đầu",
       "2/4, tức một nửa, vì túi còn 2 đỏ và 2 xanh"
      ],
      "answer": 2,
      "explain": "Sau khi lấy đi một viên đỏ, túi còn 4 viên gồm 2 đỏ 2 xanh nên xác suất đỏ là 2/4."
     },
     "observe": "Viên bi đỏ rời túi trên sa bàn, thành phần túi thay đổi và xác suất lần rút sau cập nhật theo.",
     "explain": "Xác suất có điều kiện là xác suất sau khi biết một việc đã xảy ra; thông tin mới thu hẹp hoặc thay đổi các khả năng còn lại.",
     "apply": "Rút bi không hoàn lại hai lần từ túi tự chuẩn bị, tính xác suất lần hai theo kết quả lần một.",
     "misconception": {
      "wrong": "Xác suất trong túi không bao giờ thay đổi dù đã rút mất bi.",
      "right": "Rút không hoàn lại làm thành phần túi đổi, xác suất phải tính lại theo túi hiện tại."
     },
     "links": [
      "6.7",
      "6.9",
      "7.4"
     ],
     "slug": "xac-suat-co-dieu-kien"
    },
    {
     "code": "6.9",
     "title": "Rủi ro và quyết định",
     "grades": [
      4,
      5
     ],
     "model": "chance",
     "goal": "Ra quyết định cân bằng khả năng xảy ra và hậu quả, thay vì chờ chắc chắn.",
     "situation": "Dự báo thời tiết nói khả năng mưa ngày dã ngoại là 70%, còn 30% trời khô ráo.",
     "predict": {
      "q": "Quyết định hợp lí nhất cho lớp em là gì?",
      "options": [
       "Hủy mọi kế hoạch vì chắc chắn trời mưa",
       "Chuẩn bị áo mưa và phương án dự phòng vì khả năng mưa cao",
       "Không chuẩn bị gì vì vẫn còn 30% trời khô"
      ],
      "answer": 1,
      "explain": "70% là khả năng cao nhưng không phải chắc chắn; chuẩn bị dự phòng cân bằng được cả hai khả năng."
     },
     "observe": "Cán cân rủi ro trên sa bàn: một bên là khả năng mưa, một bên là hậu quả ướt hết cả lớp nếu không chuẩn bị.",
     "explain": "Quyết định tốt xét cả xác suất lẫn hậu quả: việc rẻ để phòng ngừa thì nên làm ngay cả khi rủi ro chưa chắc xảy ra.",
     "apply": "Lập kế hoạch dự phòng cho một hoạt động ngoài trời của lớp dựa trên dự báo khả năng mưa.",
     "misconception": {
      "wrong": "Dự báo 70% mà trời không mưa thì dự báo đó sai hoàn toàn.",
      "right": "Dự báo xác suất đúng nghĩa là trong nhiều ngày tương tự, khoảng 70% số ngày có mưa."
     },
     "links": [
      "6.8",
      "6.10",
      "7.5"
     ],
     "slug": "rui-ro-va-quyet-dinh"
    },
    {
     "code": "6.10",
     "title": "Trò chơi công bằng",
     "grades": [
      4,
      5
     ],
     "model": "chance",
     "goal": "Thiết kế trò chơi công bằng: mỗi người chơi có xác suất thắng bằng nhau.",
     "situation": "Hai bạn chơi vòng quay: một bạn thắng khi dừng ô đỏ, bạn kia thắng khi dừng ô xanh; vòng quay chia nửa đỏ, nửa xanh.",
     "predict": {
      "q": "Trò chơi này công bằng vì điều gì?",
      "options": [
       "Mỗi bạn có xác suất thắng bằng nhau, đều là một nửa",
       "Phần thưởng của trò chơi rất lớn",
       "Người chơi trước luôn thắng"
      ],
      "answer": 0,
      "explain": "Diện tích đỏ bằng diện tích xanh nên xác suất thắng của hai bạn bằng nhau — đó là định nghĩa trò chơi công bằng."
     },
     "observe": "Chỉnh diện tích các ô vòng quay trên sa bàn và mô phỏng nhiều ván: tỉ lệ thắng hai bên cân bằng khi ô bằng nhau.",
     "explain": "Công bằng trong xác suất là cơ hội bằng nhau, không phải thắng thua luân phiên đều đặn từng ván.",
     "apply": "Thiết kế một trò chơi xúc xắc hai người công bằng và kiểm chứng bằng mô phỏng 100 ván.",
     "misconception": {
      "wrong": "Trò chơi công bằng là hai người thắng thua luân phiên đều đặn.",
      "right": "Chuỗi thắng liên tiếp vẫn xảy ra trong trò chơi công bằng; công bằng nằm ở xác suất, không ở thứ tự thắng."
     },
     "links": [
      "6.9",
      "6.1",
      "7.6"
     ],
     "slug": "tro-choi-cong-bang"
    }
   ]
  },
  {
   "id": 7,
   "name": "Dự báo và xu hướng",
   "tag": "Nhìn trước bằng dữ liệu",
   "color": "#06b6d4",
   "status": "sau",
   "desc": "Xu hướng, mùa vụ, trung bình trượt, ba kịch bản: dự báo tốt nói kèm mức không chắc chắn và được chấm điểm.",
   "slug": "du-bao-va-xu-huong",
   "nodes": [
    {
     "code": "7.1",
     "title": "Nhìn xu hướng",
     "grades": [
      4,
      5
     ],
     "model": "trend",
     "goal": "Nhận diện xu hướng tăng, giảm hay ổn định của dữ liệu theo thời gian.",
     "situation": "Số sách thư viện cho mượn sáu tuần liên tiếp: 40, 44, 47, 52, 55 và 60 quyển.",
     "predict": {
      "q": "Xu hướng của số sách cho mượn trong sáu tuần là gì?",
      "options": [
       "Tăng dần đều qua các tuần",
       "Giảm dần qua các tuần",
       "Đứng yên không đổi"
      ],
      "answer": 0,
      "explain": "Mọi tuần sau đều cao hơn tuần trước, từ 40 lên 60 quyển: xu hướng tăng rõ ràng."
     },
     "observe": "Đường số liệu leo dốc trên sa bàn; một điểm dao động nhỏ không làm đổi hướng chung của đường.",
     "explain": "Xu hướng là hướng chung dài hạn của dữ liệu, đọc bằng cách nhìn toàn bộ đường chứ không một điểm lẻ.",
     "apply": "Mô tả xu hướng của một biểu đồ đường lớp em đã vẽ, kèm số đầu và số cuối.",
     "misconception": {
      "wrong": "Một tuần giảm nhẹ là xu hướng đã đảo chiều.",
      "right": "Dao động một điểm là nhiễu ngắn hạn; xu hướng đọc trên nhiều kỳ liên tiếp."
     },
     "links": [
      "7.10",
      "7.2",
      "8.8"
     ],
     "slug": "nhin-xu-huong"
    },
    {
     "code": "7.2",
     "title": "Mùa vụ quanh năm",
     "grades": [
      4,
      5
     ],
     "model": "trend",
     "goal": "Nhận diện mùa vụ: mẫu hình lặp lại theo thời điểm trong năm.",
     "situation": "Cửa hàng gần trường bán áo mưa nhiều nhất vào các tháng mưa, còn kem bán chạy nhất vào mùa hè.",
     "predict": {
      "q": "Vì sao dự báo bán hàng cần xét đến mùa vụ?",
      "options": [
       "Vì nhu cầu lặp lại theo thời điểm trong năm, tháng này khác hẳn tháng khác",
       "Vì tháng nào trong năm cũng bán như nhau",
       "Vì mùa không liên quan gì đến số liệu bán hàng"
      ],
      "answer": 0,
      "explain": "Áo mưa và kem có mùa cao điểm trái ngược nhau; dự báo bỏ qua mùa vụ sẽ sai lệch theo đúng chu kì năm."
     },
     "observe": "Sóng doanh số mười hai tháng trên sa bàn lặp lại hình dáng qua từng năm, đỉnh và đáy đúng mùa.",
     "explain": "So sánh công bằng là so cùng kỳ năm trước; mùa vụ là một trong những mẫu hình dự báo được nhất của dữ liệu.",
     "apply": "Tìm một hiện tượng quanh trường có mùa vụ và phác thảo biểu đồ mười hai tháng của nó.",
     "misconception": {
      "wrong": "Tháng này bán tăng thì tháng sau chắc chắn tăng tiếp mãi.",
      "right": "Tăng theo mùa sẽ giảm khi hết mùa; kéo dài đà tăng mùa vụ là lỗi dự báo kinh điển."
     },
     "links": [
      "7.1",
      "7.3",
      "8.9"
     ],
     "slug": "mua-vu-quanh-nam"
    },
    {
     "code": "7.3",
     "title": "Trung bình trượt",
     "grades": [
      5
     ],
     "model": "smooth",
     "goal": "Tính trung bình trượt để làm mượt dao động và thấy xu hướng rõ hơn.",
     "situation": "Số bạn vắng học ba ngày đầu tuần là 2, 5 và 3 bạn; con số nhảy lên xuống từng ngày rất khó nhìn xu hướng.",
     "predict": {
      "q": "Trung bình trượt ba ngày đầu tiên là bao nhiêu và giúp ích gì?",
      "options": [
       "10 bạn; nó cộng dồn số vắng cả tuần",
       "Khoảng 3,3 bạn; nó làm đường số liệu mượt hơn để thấy hướng chung",
       "5 bạn; nó lấy ngày vắng nhiều nhất làm đại diện"
      ],
      "answer": 1,
      "explain": "Trung bình của 2, 5, 3 là 10/3, khoảng 3,3; cửa sổ trượt thay từng điểm nhảy vọt bằng mức trung bình của các ngày kề nhau."
     },
     "observe": "Cửa sổ ba ngày trượt dọc dãy số trên sa bàn, đường trung bình trượt mượt mà hiện ra dưới các điểm gốc.",
     "explain": "Trung bình trượt giảm nhiễu ngắn hạn; cửa sổ càng lớn càng mượt nhưng càng chậm nhận ra điểm đổi chiều.",
     "apply": "Tính trung bình trượt ba ngày cho số bạn vắng của lớp trong hai tuần.",
     "misconception": {
      "wrong": "Đường trung bình trượt là số liệu thật của từng ngày.",
      "right": "Đó là đường đã làm mượt để nhìn xu hướng; số thật từng ngày vẫn là các điểm gốc."
     },
     "links": [
      "7.2",
      "7.4",
      "8.10"
     ],
     "slug": "trung-binh-truot"
    },
    {
     "code": "7.4",
     "title": "Kéo dài đường xu hướng",
     "grades": [
      4,
      5
     ],
     "model": "trend",
     "goal": "Kéo dài đường xu hướng để dự báo gần, đồng thời hiểu giới hạn của ngoại suy xa.",
     "situation": "Cây đậu của lớp cao thêm khoảng 2 cm mỗi tuần trong năm tuần đầu, từ 10 cm lên 20 cm.",
     "predict": {
      "q": "Kéo dài xu hướng này để khẳng định tuần 20 cây cao đúng 50 cm có chắc chắn không?",
      "options": [
       "Không, đó chỉ là ước lượng; cây không lớn đều mãi và điều kiện chăm sóc có thể đổi",
       "Chắc chắn cây còn cao hơn nữa vì xu hướng tăng không bao giờ dừng",
       "Chắc chắn đúng vì đường xu hướng là đường thẳng"
      ],
      "answer": 0,
      "explain": "Ngoại suy giả định mọi điều kiện giữ nguyên; cây lớn chậm lại khi trưởng thành nên dự báo xa ngày càng rủi ro."
     },
     "observe": "Đường xu hướng kéo dài trên sa bàn mờ dần theo khoảng cách dự báo, vùng không chắc chắn loe rộng ra.",
     "explain": "Dự báo càng xa hiện tại càng không chắc; dự báo gần kèm khoảng dao động trung thực hơn một con số khẳng định.",
     "apply": "Dự báo chiều cao cây đậu hai tuần tới kèm khoảng ước lượng và điều kiện giả định.",
     "misconception": {
      "wrong": "Xu hướng quá khứ kéo dài vô tận trong tương lai.",
      "right": "Mọi xu hướng đều có giới hạn vật lí và điều kiện; ngoại suy xa là lỗi dự báo phổ biến."
     },
     "links": [
      "7.3",
      "7.5",
      "8.1"
     ],
     "slug": "keo-dai-duong-xu-huong"
    },
    {
     "code": "7.5",
     "title": "Sai số dự báo",
     "grades": [
      4,
      5
     ],
     "model": "trend",
     "goal": "Đo sai số dự báo bằng độ chênh giữa số dự báo và số thật.",
     "situation": "Em dự báo tuần này thư viện cho mượn 30 quyển sách; cuối tuần đếm thật được 27 quyển.",
     "predict": {
      "q": "Sai số dự báo của em là bao nhiêu?",
      "options": [
       "Dự báo đúng hoàn toàn",
       "Lệch 57 quyển",
       "Lệch 3 quyển, dự báo cao hơn số thật"
      ],
      "answer": 2,
      "explain": "30 trừ 27 bằng 3 quyển; dự báo cao hơn thật 3 quyển là sai số của lần dự báo này."
     },
     "observe": "Thước đo độ lệch giữa điểm dự báo và điểm thật trên sa bàn; nhiều lần dự báo tạo thành dãy sai số.",
     "explain": "Sai số đo chất lượng dự báo; dự báo tốt là sai số nhỏ và ổn định qua nhiều lần, không phải đúng một lần may mắn.",
     "apply": "Tính sai số của năm dự báo em đã ghi và nhận xét dự báo thường cao hay thấp hơn thật.",
     "misconception": {
      "wrong": "Dự báo lệch khỏi số thật là dự báo vô dụng.",
      "right": "Mọi dự báo đều có sai số; dự báo hữu ích là dự báo sai ít và biết mình sai khoảng bao nhiêu."
     },
     "links": [
      "7.4",
      "7.6",
      "8.2"
     ],
     "slug": "sai-so-du-bao"
    },
    {
     "code": "7.6",
     "title": "Ba kịch bản",
     "grades": [
      4,
      5
     ],
     "model": "scenario",
     "goal": "Lập ba kịch bản thấp, trung bình, cao để thể hiện khoảng không chắc chắn của tương lai.",
     "situation": "Dự báo số học sinh đăng kí câu lạc bộ dữ liệu: kịch bản thấp 40 bạn, trung bình 55 bạn, cao 70 bạn.",
     "predict": {
      "q": "Vì sao đưa ra ba kịch bản thay vì một con số duy nhất?",
      "options": [
       "Để thể hiện khoảng không chắc chắn và chuẩn bị phòng học, tài liệu cho từng khả năng",
       "Để chọn con số đẹp nhất trong ba số",
       "Vì người dự báo không biết gì cả"
      ],
      "answer": 0,
      "explain": "Tương lai không phải một con số chắc chắn; ba kịch bản giúp chuẩn bị linh hoạt thay vì bị bất ngờ."
     },
     "observe": "Ba đường dự báo tỏa ra từ điểm hiện tại trên sa bàn, vùng giữa chúng là khoảng tương lai có thể.",
     "explain": "Kịch bản biến sự không chắc chắn thành kế hoạch: mỗi kịch bản gắn với một cách chuẩn bị cụ thể.",
     "apply": "Lập ba kịch bản số khách tham quan gian hàng hội chợ lớp và cách chuẩn bị cho từng kịch bản.",
     "misconception": {
      "wrong": "Dự báo giỏi là đưa ra một con số chắc chắn duy nhất.",
      "right": "Một con số chắc chắn về tương lai thường là giả vờ biết; khoảng kịch bản mới trung thực."
     },
     "links": [
      "7.5",
      "7.7",
      "8.3"
     ],
     "slug": "ba-kich-ban"
    },
    {
     "code": "7.7",
     "title": "Đường khớp dữ liệu",
     "grades": [
      5
     ],
     "model": "trend",
     "goal": "Vẽ đường khớp dữ liệu đi gần hầu hết các điểm, tóm tắt quan hệ chung.",
     "situation": "Chiều cao của các bạn theo tuổi vẽ thành các điểm rải rác quanh một đường cong đi lên.",
     "predict": {
      "q": "Đường khớp dữ liệu tốt là đường như thế nào?",
      "options": [
       "Đi thật xa các điểm cho thoáng",
       "Đi gần hầu hết các điểm, cân bằng số điểm nằm trên và dưới đường",
       "Nối đúng mọi điểm thành đường zíc zắc"
      ],
      "answer": 1,
      "explain": "Đường khớp tóm tắt quan hệ tuổi–chiều cao; đuổi theo từng điểm zíc zắc là đuổi theo nhiễu cá nhân."
     },
     "observe": "Kéo đường khớp trên sa bàn qua đám điểm; thước đo khoảng cách trung bình tới các điểm nhỏ nhất khi đường khớp tốt.",
     "explain": "Khớp dữ liệu là tìm mẫu hình chung đơn giản nhất giải thích được phần lớn điểm, chấp nhận lệch nhỏ ở từng cá nhân.",
     "apply": "Vẽ đường khớp bằng mắt cho biểu đồ điểm số trang đọc theo số ngày của tổ em.",
     "misconception": {
      "wrong": "Đường phải đi qua mọi điểm mới gọi là đúng.",
      "right": "Qua mọi điểm là học thuộc nhiễu; đường khớp tốt đi gần các điểm theo mẫu hình chung."
     },
     "links": [
      "7.6",
      "7.8",
      "8.4"
     ],
     "slug": "duong-khop-du-lieu"
    },
    {
     "code": "7.8",
     "title": "Điểm đổi chiều",
     "grades": [
      4,
      5
     ],
     "model": "trend",
     "goal": "Phân biệt điểm đổi chiều thật của xu hướng với dao động nhiễu ngắn hạn.",
     "situation": "Số bạn đi xe đạp đến trường tăng bốn tháng liên tiếp, rồi giảm ba tháng liên tiếp sau khi đường trước cổng trường sửa chữa.",
     "predict": {
      "q": "Dấu hiệu nào cho thấy đây là đổi chiều xu hướng thật?",
      "options": [
       "Màu của biểu đồ thay đổi",
       "Hướng giảm giữ vững nhiều tháng liên tiếp và có nguyên nhân rõ ràng",
       "Một tuần giảm nhẹ trong tháng tăng"
      ],
      "answer": 1,
      "explain": "Ba tháng giảm liên tiếp kèm nguyên nhân sửa đường cho thấy xu hướng mới, khác một dao động lẻ."
     },
     "observe": "Đường xu hướng gãy khúc trên sa bàn; điểm gãy được đánh dấu và nguyên nhân hiện cạnh đó.",
     "explain": "Đổi chiều thật bền vững qua nhiều kỳ và thường có nguyên nhân tìm được; nhiễu ngắn hạn tự quay lại hướng cũ.",
     "apply": "Đánh dấu điểm đổi chiều trên một biểu đồ đường và đề xuất nguyên nhân có thể.",
     "misconception": {
      "wrong": "Mọi dao động lên xuống đều là điểm đổi chiều.",
      "right": "Dao động một kỳ là nhiễu; đổi chiều cần hướng mới giữ vững nhiều kỳ."
     },
     "links": [
      "7.7",
      "7.9",
      "8.5"
     ],
     "slug": "diem-doi-chieu"
    },
    {
     "code": "7.9",
     "title": "Dự báo thời tiết lớp",
     "grades": [
      4,
      5
     ],
     "model": "trend",
     "goal": "Dự báo thời tiết của lớp từ số liệu tự thu thập và kiểm chứng lại mỗi ngày.",
     "situation": "Lớp em ghi nhiệt độ, lượng mây mỗi sáng suốt hai tuần và dự báo trời trưa nay nắng hay mưa.",
     "predict": {
      "q": "Dự báo dựa trên điều gì thì đáng tin hơn?",
      "options": [
       "Cảm giác của một bạn trong lớp",
       "Số liệu nhiều ngày kết hợp dấu hiệu mây, gió hiện tại, rồi kiểm chứng lại sau",
       "Hôm qua nắng nên hôm nay chắc chắn nắng"
      ],
      "answer": 1,
      "explain": "Dự báo tốt kết hợp lịch sử số liệu với quan sát hiện tại và được chấm điểm để cải thiện dần."
     },
     "observe": "Trạm thời tiết lớp trên sa bàn: nhiệt kế, thang mây và bảng dự báo đối chiếu kết quả thật từng ngày.",
     "explain": "Dự báo thời tiết là xác suất rút từ dữ liệu quá khứ và hiện tại, không phải lời khẳng định chắc chắn.",
     "apply": "Dự báo thời tiết trưa trong năm ngày, ghi lại kết quả thật và tính tỉ lệ dự báo đúng.",
     "misconception": {
      "wrong": "Dự báo thời tiết chỉ là đoán mò, không có cơ sở gì.",
      "right": "Dự báo dựa trên số liệu đo đạc và mẫu hình khí quyển; sai số có nhưng nhỏ hơn đoán mò nhiều."
     },
     "links": [
      "7.8",
      "7.10",
      "8.6"
     ],
     "slug": "du-bao-thoi-tiet-lop"
    },
    {
     "code": "7.10",
     "title": "Chấm điểm dự báo",
     "grades": [
      4,
      5
     ],
     "model": "trend",
     "goal": "Chấm điểm dự báo bằng sai số trung bình qua nhiều lần, không phải một lần may mắn.",
     "situation": "Hai bạn dự báo số sách mượn trong năm tuần: sai số trung bình của bạn A là 2 quyển, của bạn B là 6 quyển.",
     "predict": {
      "q": "Ai là người dự báo tốt hơn?",
      "options": [
       "Bạn A, vì sai số trung bình nhỏ hơn qua nhiều lần dự báo",
       "Bạn B, vì số dự báo của bạn ấy lớn hơn",
       "Ai đúng tuyệt đối một lần là người giỏi nhất"
      ],
      "answer": 0,
      "explain": "Sai số trung bình 2 nhỏ hơn 6 qua năm lần cho thấy A dự báo sát thật ổn định hơn B."
     },
     "observe": "Bảng sai số năm tuần của hai bạn trên sa bàn; cột sai số trung bình của A thấp rõ rệt.",
     "explain": "Chấm dự báo qua nhiều lần loại bỏ may rủi một lần; cũng nên so với dự báo đơn giản kiểu 'như tuần trước'.",
     "apply": "Chấm điểm các dự báo thời tiết của lớp bằng tỉ lệ đúng và sai số nhiệt độ trung bình.",
     "misconception": {
      "wrong": "Đúng một lần thật ngoạn mục là nhà dự báo giỏi.",
      "right": "Một lần đúng có thể là may mắn; giỏi là sai ít đều đặn qua nhiều lần."
     },
     "links": [
      "7.9",
      "7.1",
      "8.7"
     ],
     "slug": "cham-diem-du-bao"
    }
   ]
  },
  {
   "id": 8,
   "name": "Mô hình từ dữ liệu",
   "tag": "Máy học từ ví dụ",
   "color": "#6366f1",
   "status": "sau",
   "desc": "Dữ liệu huấn luyện, gắn nhãn, kiểm chứng, thiên kiến: mô hình chỉ giỏi bằng dữ liệu nó được học.",
   "slug": "mo-hinh-tu-du-lieu",
   "nodes": [
    {
     "code": "8.1",
     "title": "Dữ liệu huấn luyện",
     "grades": [
      4,
      5
     ],
     "model": "ml",
     "goal": "Hiểu dữ liệu huấn luyện là tập ví dụ để mô hình học mẫu hình chung.",
     "situation": "Để dạy máy nhận biết ảnh con mèo, người ta cho máy xem hàng nghìn ảnh mèo và không phải mèo đã gắn nhãn.",
     "predict": {
      "q": "Dữ liệu huấn luyện dùng để làm gì?",
      "options": [
       "Để mô hình tìm mẫu hình chung phân biệt mèo với không phải mèo từ nhiều ví dụ",
       "Để máy thuộc lòng từng bức ảnh và khoe trí nhớ",
       "Để trang trí bộ nhớ của máy"
      ],
      "answer": 0,
      "explain": "Từ nhiều ví dụ có nhãn, mô hình rút ra đặc điểm chung của mèo thay vì nhớ từng ảnh riêng lẻ."
     },
     "observe": "Ảnh ví dụ đổ vào mô hình trên sa bàn; sau khi học, ảnh mèo mới chưa từng thấy được nhận diện đúng.",
     "explain": "Mô hình học quan hệ từ ví dụ; số lượng và chất lượng ví dụ quyết định trần khả năng của mô hình.",
     "apply": "Gom bộ ví dụ ảnh lá cây hai loại để dạy một mô hình phân loại tưởng tượng, ghi rõ mỗi loại bao nhiêu ví dụ.",
     "misconception": {
      "wrong": "Máy tự hiểu con mèo như con người ngay từ đầu.",
      "right": "Máy chỉ học từ ví dụ được đưa vào; không có dữ liệu huấn luyện thì không có mô hình."
     },
     "links": [
      "8.10",
      "8.2",
      "9.9"
     ],
     "slug": "du-lieu-huan-luyen"
    },
    {
     "code": "8.2",
     "title": "Gắn nhãn",
     "grades": [
      4,
      5
     ],
     "model": "ml",
     "goal": "Gắn nhãn chính xác cho dữ liệu huấn luyện, vì nhãn là đáp án mẫu máy học theo.",
     "situation": "Trong bộ ảnh huấn luyện, một số ảnh con chó bị gắn nhãn nhầm thành 'mèo'.",
     "predict": {
      "q": "Hệ quả của nhãn sai đối với mô hình là gì?",
      "options": [
       "Mô hình trở nên thông minh hơn vì được thử thách",
       "Mô hình học mẫu hình sai và dễ nhận nhầm chó thành mèo",
       "Không sao, máy tự sửa nhãn cho đúng"
      ],
      "answer": 1,
      "explain": "Máy tin nhãn là đáp án đúng; nhãn sai dạy máy đặc điểm của chó thuộc về mèo."
     },
     "observe": "Ảnh gắn nhãn sai sáng đỏ trên sa bàn; sửa nhãn xong, mô hình phân biệt hai loài rõ ràng trở lại.",
     "explain": "Gắn nhãn là công việc con người dạy máy; nhãn sai hàng loạt làm hỏng mô hình dù thuật toán tốt đến đâu.",
     "apply": "Gắn nhãn hai mươi thẻ hình theo nhóm và nhờ bạn kiểm chéo, đếm số nhãn hai người không thống nhất.",
     "misconception": {
      "wrong": "Gắn nhãn qua loa cũng được, máy tự hiểu ý người.",
      "right": "Máy học đúng những gì nhãn nói; nhãn cẩu thả cho mô hình cẩu thả."
     },
     "links": [
      "8.1",
      "8.3",
      "9.10"
     ],
     "slug": "gan-nhan"
    },
    {
     "code": "8.3",
     "title": "Thiên kiến trong mẫu",
     "grades": [
      4,
      5
     ],
     "model": "ml",
     "goal": "Nhận diện thiên kiến trong mẫu huấn luyện và hệ quả của nó lên mô hình.",
     "situation": "Một mô hình nhận diện 'học sinh giỏi' chỉ được huấn luyện bằng ảnh học sinh của một trường duy nhất.",
     "predict": {
      "q": "Nguy cơ lớn nhất của mẫu huấn luyện này là gì?",
      "options": [
       "Mô hình thiên vị đặc điểm của trường đó và kém chính xác với học sinh trường khác",
       "Mô hình công bằng tuyệt đối với mọi học sinh",
       "Mô hình sẽ ghét học sinh trường khác"
      ],
      "answer": 0,
      "explain": "Mẫu chỉ chứa một nhóm nên mô hình học đặc điểm riêng của nhóm đó thay vì dấu hiệu giỏi thật sự."
     },
     "observe": "Mẫu huấn luyện một màu trên sa bàn cho ra mô hình lệch; bổ sung ví dụ đa dạng, mô hình cân bằng lại.",
     "explain": "Thiên kiến trong dữ liệu trở thành thiên kiến trong mô hình; mẫu đa dạng, đại diện là cách giảm lệch từ gốc.",
     "apply": "Kiểm tra một bộ ví dụ huấn luyện tưởng tượng xem đã đủ các nhóm chưa và đề xuất bổ sung.",
     "misconception": {
      "wrong": "Máy tính thì không bao giờ thiên vị ai.",
      "right": "Máy học từ dữ liệu con người chọn; dữ liệu lệch thì mô hình lệch theo."
     },
     "links": [
      "8.2",
      "8.4",
      "9.1"
     ],
     "slug": "thien-kien-trong-mau"
    },
    {
     "code": "8.4",
     "title": "Kiểm chứng mô hình",
     "grades": [
      5
     ],
     "model": "ml",
     "goal": "Kiểm chứng mô hình trên dữ liệu mới chưa từng học để đo khả năng thật.",
     "situation": "Một mô hình đạt 98% đúng trên ảnh đã học, nhưng khi thử với ảnh mới chưa từng thấy chỉ đúng 75%.",
     "predict": {
      "q": "Con số nào phản ánh khả năng thật của mô hình khi dùng ngoài đời?",
      "options": [
       "75% trên dữ liệu mới chưa từng thấy",
       "98% vì đó là con số cao hơn",
       "Trung bình của hai con số"
      ],
      "answer": 0,
      "explain": "Ảnh đã học giống đề thi bị lộ đáp án; ảnh mới mới đo được khả năng vận dụng thật của mô hình."
     },
     "observe": "Mô hình làm bài kiểm tra với bộ ảnh giữ riêng trên sa bàn; điểm số thật hiện cạnh điểm bài đã học.",
     "explain": "Kiểm chứng chuẩn là giữ riêng một phần dữ liệu không cho học, dùng làm đề thi công bằng cho mô hình.",
     "apply": "Chia bộ thẻ hình của em thành phần học và phần kiểm tra, thử phân loại phần kiểm tra mà không nhìn trước.",
     "misconception": {
      "wrong": "Đúng gần hết bài đã học là mô hình giỏi thật.",
      "right": "Thuộc bài đã học khác hẳn làm được bài mới; chỉ dữ liệu chưa thấy mới chứng minh khả năng."
     },
     "links": [
      "8.3",
      "8.5",
      "9.2"
     ],
     "slug": "kiem-chung-mo-hinh"
    },
    {
     "code": "8.5",
     "title": "Học thuộc quá mức",
     "grades": [
      5
     ],
     "model": "ml",
     "goal": "Hiểu học thuộc quá mức: mô hình nhớ chi tiết nhiễu, kém với dữ liệu mới.",
     "situation": "Mô hình nhận diện mèo thuộc từng vết xước trên ảnh huấn luyện; gặp con mèo chụp ở góc khác, nó nhận không ra.",
     "predict": {
      "q": "Hiện tượng này gọi là gì và vì sao xảy ra?",
      "options": [
       "Học thuộc quá mức: mô hình nhớ chi tiết riêng của ví dụ thay vì mẫu hình chung của mèo",
       "Mô hình học quá chăm nên trở nên giỏi hơn",
       "Con mèo trong ảnh mới đã đổi loài"
      ],
      "answer": 0,
      "explain": "Nhớ vết xước là nhớ nhiễu; mèo thật được nhận diện bằng tai, ria, hình dáng chung chứ không phải vết xước của một ảnh."
     },
     "observe": "Mô hình ôm chặt từng ảnh huấn luyện trên sa bàn nhưng lúng túng trước ảnh mới; thêm ví dụ đa dạng giúp nó tổng quát hóa.",
     "explain": "Học thuộc quá mức giống học sinh thuộc đáp án mà không hiểu bài: giỏi bài cũ, gục bài mới.",
     "apply": "So sánh hai cách học thuộc lòng và hiểu bài bằng một ví dụ môn Toán của chính em.",
     "misconception": {
      "wrong": "Càng thuộc lòng chi tiết càng giỏi.",
      "right": "Thuộc chi tiết nhiễu làm mô hình giòn; nắm mẫu hình chung mới dùng được cho tình huống mới."
     },
     "links": [
      "8.4",
      "8.6",
      "9.3"
     ],
     "slug": "hoc-thuoc-qua-muc"
    },
    {
     "code": "8.6",
     "title": "Gợi ý từ dữ liệu",
     "grades": [
      4,
      5
     ],
     "model": "ml",
     "goal": "Hiểu hệ gợi ý dự đoán sở thích từ lịch sử lựa chọn của người dùng và người giống họ.",
     "situation": "Em đọc ba truyện phiêu lưu liên tiếp trên ứng dụng; ứng dụng bắt đầu gợi ý toàn truyện phiêu lưu khác.",
     "predict": {
      "q": "Gợi ý của ứng dụng dựa trên điều gì?",
      "options": [
       "Mọi cuốn sách đều được gợi ý như nhau cho mọi người",
       "Lịch sử lựa chọn của em và của những bạn đọc có sở thích giống em",
       "Ứng dụng đọc được suy nghĩ trong đầu em"
      ],
      "answer": 1,
      "explain": "Hệ gợi ý học từ hành vi đã ghi lại: em thích phiêu lưu, bạn đọc giống em cũng thích các truyện kia."
     },
     "observe": "Dấu vết lựa chọn của em nối tới các truyện tương tự trên sa bàn; đổi lịch sử đọc, gợi ý đổi theo.",
     "explain": "Gợi ý là dự đoán sở thích từ dữ liệu, tiện lợi nhưng có thể nhốt người dùng trong bong bóng một thể loại duy nhất.",
     "apply": "Quan sát gợi ý video hoặc sách của một ứng dụng và ghi lại nó dựa trên dấu vết nào của em.",
     "misconception": {
      "wrong": "Gợi ý của ứng dụng là lựa chọn tốt nhất một cách khách quan.",
      "right": "Gợi ý tối ưu cho khả năng em bấm chọn, không phải cho điều tốt nhất với em."
     },
     "links": [
      "8.5",
      "8.7",
      "9.4"
     ],
     "slug": "goi-y-tu-du-lieu"
    },
    {
     "code": "8.7",
     "title": "Phân loại",
     "grades": [
      4,
      5
     ],
     "model": "classify",
     "goal": "Phân loại dữ liệu vào các nhóm đã định trước bằng mô hình học từ ví dụ gắn nhãn.",
     "situation": "Hộp thư tự xếp thư mới vào 'Hộp đến' hoặc 'Thư rác'; ứng dụng ảnh xếp ảnh vào 'mèo' hoặc 'chó'.",
     "predict": {
      "q": "Phân loại trong mô hình dữ liệu nghĩa là gì?",
      "options": [
       "Xóa bỏ mọi dữ liệu lạ không quen",
       "Gán mỗi dữ liệu mới vào một trong các nhóm đã định trước",
       "Tự tạo nhóm mới tùy ý cho mỗi dữ liệu"
      ],
      "answer": 1,
      "explain": "Nhóm được định trước và mô hình học ranh giới giữa chúng từ ví dụ gắn nhãn, rồi gán dữ liệu mới vào nhóm phù hợp."
     },
     "observe": "Cổng phân loại trên sa bàn đưa từng thư, từng ảnh về đúng ngăn; thư lạ bị gắn cờ độ tin cậy thấp.",
     "explain": "Phân loại cần ví dụ gắn nhãn cho từng nhóm; độ chính xác đo bằng dữ liệu kiểm chứng chưa học.",
     "apply": "Phân loại rác tái chế thành giấy, nhựa, kim loại và ghi tiêu chí em dùng cho từng nhóm.",
     "misconception": {
      "wrong": "Máy phân loại luôn đúng một trăm phần trăm.",
      "right": "Mô hình phân loại có tỉ lệ sai đo được; thư quan trọng vào nhầm thư rác là ví dụ quen thuộc."
     },
     "links": [
      "8.6",
      "8.8",
      "9.5"
     ],
     "slug": "phan-loai"
    },
    {
     "code": "8.8",
     "title": "Gom cụm",
     "grades": [
      5
     ],
     "model": "cluster",
     "goal": "Gom cụm dữ liệu theo độ giống nhau mà không cần nhãn định trước.",
     "situation": "Máy nhận số liệu chiều cao và cân nặng của 100 bạn, tự chia thành ba cụm bạn có thể trạng giống nhau, không ai gắn nhãn trước.",
     "predict": {
      "q": "Gom cụm khác phân loại ở điểm nào?",
      "options": [
       "Cụm chính là các lớp học trong trường",
       "Không có nhãn định trước; máy tự tìm các nhóm giống nhau trong dữ liệu",
       "Gom cụm bắt buộc gắn nhãn từng bạn trước"
      ],
      "answer": 1,
      "explain": "Phân loại học từ nhãn có sẵn; gom cụm khám phá cấu trúc nhóm ẩn mà không cần đáp án mẫu."
     },
     "observe": "Các điểm dữ liệu tụ thành ba cụm màu trên sa bàn; đổi số cụm yêu cầu, cách chia nhóm thay đổi theo.",
     "explain": "Gom cụm giúp khám phá mẫu hình chưa biết; số cụm do con người chọn và ý nghĩa từng cụm cần con người diễn giải.",
     "apply": "Gom cụm sở thích của lớp thành các nhóm giống nhau và đặt tên cho từng cụm.",
     "misconception": {
      "wrong": "Cụm máy tìm ra là sự thật tự nhiên duy nhất, không thể chia khác.",
      "right": "Đổi số cụm hoặc tiêu chí giống nhau sẽ cho cách chia khác; cụm là góc nhìn, không phải chân lí duy nhất."
     },
     "links": [
      "8.7",
      "8.9",
      "9.6"
     ],
     "slug": "gom-cum"
    },
    {
     "code": "8.9",
     "title": "Dữ liệu tốt, mô hình tốt",
     "grades": [
      4,
      5
     ],
     "model": "ml",
     "goal": "Hiểu nguyên tắc dữ liệu tốt cho mô hình tốt: dữ liệu xấu thì mô hình xấu.",
     "situation": "Một mô hình được huấn luyện bằng dữ liệu thiếu nhiều, nhãn sai hàng loạt và mẫu chỉ gồm một nhóm nhỏ.",
     "predict": {
      "q": "Mô hình này nhiều khả năng sẽ thế nào dù thuật toán rất hay?",
      "options": [
       "Tự sửa thành mô hình tốt nhờ thuật toán hay",
       "Chạy nhanh hơn mọi mô hình khác",
       "Kém chính xác và lệch, vì nó học từ dữ liệu xấu"
      ],
      "answer": 2,
      "explain": "Thuật toán chỉ học được những gì dữ liệu chứa; dữ liệu thiếu, sai, lệch cho ra mô hình thiếu, sai, lệch."
     },
     "observe": "Nguyên liệu hỏng đổ vào máy trên sa bàn cho ra sản phẩm hỏng; thay nguyên liệu sạch, sản phẩm tốt lên rõ rệt.",
     "explain": "Chất lượng dữ liệu là trần của mô hình; đầu tư làm sạch và bổ sung dữ liệu thường hiệu quả hơn đổi thuật toán.",
     "apply": "Lập danh sách kiểm tra chất lượng dữ liệu trước khi huấn luyện một mô hình tưởng tượng.",
     "misconception": {
      "wrong": "Thuật toán xịn cứu được mọi dữ liệu rác.",
      "right": "Không thuật toán nào bịa ra được thông tin đúng từ dữ liệu sai và thiếu."
     },
     "links": [
      "8.8",
      "8.10",
      "9.7"
     ],
     "slug": "du-lieu-tot-mo-hinh-tot"
    },
    {
     "code": "8.10",
     "title": "Con người kiểm tra",
     "grades": [
      4,
      5
     ],
     "model": "ml",
     "goal": "Hiểu vai trò con người kiểm tra, sửa sai và chịu trách nhiệm với quyết định của mô hình.",
     "situation": "Một mô hình gợi ý xếp loại học sinh dựa trên dữ liệu học tập; gợi ý của nó đôi khi sai với một số bạn.",
     "predict": {
      "q": "Vai trò đúng của con người trước gợi ý của mô hình là gì?",
      "options": [
       "Chỉ bấm nút cho máy chạy rồi không nhìn nữa",
       "Phó mặc cho máy quyết định mọi thứ",
       "Kiểm tra kết quả, sửa các trường hợp sai và chịu trách nhiệm quyết định cuối cùng"
      ],
      "answer": 2,
      "explain": "Mô hình có thể sai và thiên vị; quyết định ảnh hưởng đến con người cần người thật kiểm tra và chịu trách nhiệm."
     },
     "observe": "Vòng kiểm tra trên sa bàn: gợi ý của mô hình qua tay người duyệt, trường hợp sai bị chặn lại và sửa.",
     "explain": "Con người trong vòng lặp giữ trách nhiệm đạo đức và pháp lí; 'máy quyết' không phải lí do để không ai chịu trách nhiệm.",
     "apply": "Viết checklist kiểm tra một gợi ý của trí tuệ nhân tạo trước khi em tin và làm theo.",
     "misconception": {
      "wrong": "Máy đã quyết thì không ai phải chịu trách nhiệm nữa.",
      "right": "Trách nhiệm thuộc về con người triển khai và sử dụng mô hình, không thuộc về máy."
     },
     "links": [
      "8.9",
      "8.1",
      "9.8"
     ],
     "slug": "con-nguoi-kiem-tra"
    }
   ]
  },
  {
   "id": 9,
   "name": "Riêng tư và an toàn",
   "tag": "Giữ dữ liệu an toàn",
   "color": "#ef4444",
   "status": "sau",
   "desc": "Dữ liệu cá nhân, ẩn danh, xin phép, sao lưu, phân quyền: dùng dữ liệu có trách nhiệm với con người phía sau con số.",
   "slug": "rieng-tu-va-an-toan",
   "nodes": [
    {
     "code": "9.1",
     "title": "Dữ liệu cá nhân",
     "grades": [
      3,
      4,
      5
     ],
     "model": "privacy",
     "goal": "Nhận biết dữ liệu cá nhân: thông tin nhận diện được một người cụ thể.",
     "situation": "Bảng thông tin lớp gồm tên từng bạn, ngày sinh và số điện thoại của phụ huynh.",
     "predict": {
      "q": "Thông tin nào trong bảng là dữ liệu cá nhân cần bảo vệ?",
      "options": [
       "Màu sơn của tòa nhà trường",
       "Số bạn thích môn Tin học của cả lớp",
       "Tên kèm ngày sinh và số điện thoại, vì chúng nhận diện được từng người cụ thể"
      ],
      "answer": 2,
      "explain": "Dữ liệu gắn với một người nhận diện được là dữ liệu cá nhân; số tổng hợp của cả lớp không chỉ đích danh ai."
     },
     "observe": "Thẻ thông tin trên sa bàn được khóa lại từng mục: mục nhận diện người sáng đỏ cần bảo vệ, số tổng hợp mở công khai.",
     "explain": "Dữ liệu cá nhân càng nhạy cảm càng phải bảo vệ chặt; kết hợp nhiều mảnh thông tin nhỏ cũng nhận diện được một người.",
     "apply": "Phân loại mười thông tin quanh lớp thành dữ liệu cá nhân và dữ liệu chung, giải thích từng mục.",
     "misconception": {
      "wrong": "Dữ liệu nằm trong máy tính thì không thuộc về ai cả.",
      "right": "Dữ liệu về một người thuộc quyền riêng tư của người đó, dù nó nằm ở đâu."
     },
     "links": [
      "9.10",
      "9.2",
      "10.10"
     ],
     "slug": "du-lieu-ca-nhan"
    },
    {
     "code": "9.2",
     "title": "Ẩn danh",
     "grades": [
      3,
      4,
      5
     ],
     "model": "privacy",
     "goal": "Ẩn danh dữ liệu bằng cách gỡ mọi thông tin nhận diện trước khi chia sẻ.",
     "situation": "Nhóm em muốn công bố biểu đồ chiều cao của lớp lên bảng tin trường mà không lộ chiều cao của từng bạn.",
     "predict": {
      "q": "Cách ẩn danh đúng là gì?",
      "options": [
       "Gỡ tên và mã nhận diện, chỉ công bố số liệu tổng hợp như biểu đồ phân bố",
       "Giấu bảng đi, không cho ai xem gì hết",
       "Đổi tên thành Bạn A, Bạn B nhưng kèm ảnh rõ mặt từng bạn"
      ],
      "answer": 0,
      "explain": "Biểu đồ phân bố cho thấy bức tranh chung mà không gắn số đo với bất kì bạn nào cụ thể."
     },
     "observe": "Tên từng bạn mờ dần rồi biến mất trên sa bàn, còn lại biểu đồ phân bố chiều cao của cả lớp.",
     "explain": "Ẩn danh giúp chia sẻ giá trị của dữ liệu mà không lộ người; nhóm quá nhỏ vẫn có thể bị nhận diện qua chi tiết hiếm.",
     "apply": "Ẩn danh một bảng khảo sát lớp và kiểm tra xem còn manh mối nào nhận diện được từng bạn không.",
     "misconception": {
      "wrong": "Bỏ tên đi là ẩn danh tuyệt đối trong mọi trường hợp.",
      "right": "Ảnh, mã số hay chi tiết hiếm vẫn nhận diện được người dù đã bỏ tên."
     },
     "links": [
      "9.1",
      "9.3",
      "10.1"
     ],
     "slug": "an-danh"
    },
    {
     "code": "9.3",
     "title": "Xin phép trước khi dùng",
     "grades": [
      3,
      4,
      5
     ],
     "model": "privacy",
     "goal": "Xin phép trước khi dùng dữ liệu và hình ảnh của người khác, với mục đích rõ ràng.",
     "situation": "Nhóm em muốn dùng ảnh của một bạn trong lớp làm poster dữ liệu trưng bày ở hành lang trường.",
     "predict": {
      "q": "Việc cần làm trước khi dùng ảnh là gì?",
      "options": [
       "Cứ dùng vì bạn học cùng lớp với mình",
       "Hỏi phép bạn, nói rõ ảnh dùng vào việc gì, trưng bày ở đâu; cần thiết thì hỏi cả phụ huynh",
       "Dùng xong rồi mới báo cho bạn biết"
      ],
      "answer": 1,
      "explain": "Ảnh của người khác là dữ liệu cá nhân; sự đồng ý phải có trước, tự nguyện và hiểu rõ mục đích."
     },
     "observe": "Hộp thoại xin phép trên sa bàn: bạn được giải thích mục đích và chọn đồng ý hoặc từ chối, cả hai đều được tôn trọng.",
     "explain": "Đồng ý có hiểu biết gồm biết rõ việc gì, tự nguyện không bị ép và rút lại được; im lặng không phải đồng ý.",
     "apply": "Viết lời xin phép dùng ảnh và số liệu của bạn cho một poster lớp, gồm mục đích và quyền từ chối.",
     "misconception": {
      "wrong": "Bạn thân thì không cần xin phép, thân nhau hiểu nhau rồi.",
      "right": "Thân thiết càng cần tôn trọng quyền quyết định của bạn về hình ảnh của chính bạn."
     },
     "links": [
      "9.2",
      "9.4",
      "10.2"
     ],
     "slug": "xin-phep-truoc-khi-dung"
    },
    {
     "code": "9.4",
     "title": "Chia sẻ có trách nhiệm",
     "grades": [
      3,
      4,
      5
     ],
     "model": "privacy",
     "goal": "Chia sẻ dữ liệu có trách nhiệm: chỉ chia sẻ phần cần thiết, nghĩ đến hậu quả trước khi đăng.",
     "situation": "Một bạn định đăng bảng điểm đầy đủ của cả lớp lên mạng xã hội cho mọi người cùng xem.",
     "predict": {
      "q": "Lựa chọn chia sẻ có trách nhiệm là gì?",
      "options": [
       "Chỉ chia sẻ số liệu tổng hợp của lớp, không đăng điểm của từng bạn",
       "Đăng kèm số điện thoại phụ huynh để ai thắc mắc thì gọi",
       "Đăng toàn bộ bảng điểm cho minh bạch"
      ],
      "answer": 0,
      "explain": "Điểm từng bạn là dữ liệu cá nhân; đăng lên mạng rất khó thu hồi và có thể làm bạn xấu hổ hoặc bị trêu chọc."
     },
     "observe": "Nút chia sẻ trên sa bàn hiện cảnh báo hậu quả; chọn chia sẻ bản tổng hợp, thông tin cá nhân được giữ lại.",
     "explain": "Nguyên tắc chia sẻ tối thiểu: chỉ đưa ra phần thật cần cho mục đích, vì dữ liệu đã đăng gần như không lấy lại được.",
     "apply": "Viết ba câu hỏi kiểm tra trước khi đăng bất kì dữ liệu nào liên quan đến bạn bè.",
     "misconception": {
      "wrong": "Đăng lên rồi xóa đi là coi như chưa từng đăng.",
      "right": "Người khác có thể chụp màn hình và lưu lại; xóa bài gốc không xóa được các bản sao."
     },
     "links": [
      "9.3",
      "9.5",
      "10.3"
     ],
     "slug": "chia-se-co-trach-nhiem"
    },
    {
     "code": "9.5",
     "title": "Bảo vệ tệp dữ liệu",
     "grades": [
      3,
      4,
      5
     ],
     "model": "privacy",
     "goal": "Bảo vệ tệp dữ liệu bằng mật khẩu mạnh, khóa màn hình và giới hạn người mở được.",
     "situation": "Tệp điểm của lớp nằm trên máy tính không khóa màn hình, mật khẩu đăng nhập là 123456.",
     "predict": {
      "q": "Cách bảo vệ tệp dữ liệu tốt là gì?",
      "options": [
       "Mật khẩu mạnh riêng, khóa máy khi rời đi, chỉ người thật cần mới mở được tệp",
       "Đặt tên tệp thật khó đoán là đủ an toàn",
       "Để máy mở sẵn cho tiện, ai cần thì dùng"
      ],
      "answer": 0,
      "explain": "Nhiều lớp bảo vệ chồng nhau: mật khẩu mạnh chặn đoán mò, khóa màn hình chặn người qua đường, phân quyền giới hạn người xem."
     },
     "observe": "Ổ khóa tệp trên sa bàn đóng lại từng lớp: mật khẩu, khóa màn hình, danh sách người được mở.",
     "explain": "Bảo vệ dữ liệu là nhiều lớp; một lớp yếu như mật khẩu 123456 làm cả hệ thống mong manh.",
     "apply": "Kiểm tra khóa màn hình và độ mạnh mật khẩu của thiết bị em dùng, đề xuất cải thiện cùng người lớn.",
     "misconception": {
      "wrong": "Có mật khẩu là an toàn, mật khẩu nào cũng vậy.",
      "right": "Mật khẩu dễ đoán bị phá trong vài giây; độ mạnh của mật khẩu quyết định mức bảo vệ."
     },
     "links": [
      "9.4",
      "9.6",
      "10.4"
     ],
     "slug": "bao-ve-tep-du-lieu"
    },
    {
     "code": "9.6",
     "title": "Sao lưu dữ liệu",
     "grades": [
      3,
      4,
      5
     ],
     "model": "backup",
     "goal": "Sao lưu dữ liệu ở nơi khác và kiểm tra khôi phục được.",
     "situation": "Bảng khảo sát cả tháng của lớp chỉ nằm trên một máy tính; máy hỏng ổ cứng và toàn bộ số liệu biến mất.",
     "predict": {
      "q": "Sao lưu dữ liệu đúng cách là thế nào?",
      "options": [
       "Có bản sao ở thiết bị hoặc nơi khác, và thỉnh thoảng mở thử xem khôi phục được không",
       "Sao lưu thêm một bản trong cùng thư mục của cùng máy",
       "Nhớ số liệu trong đầu là đủ"
      ],
      "answer": 0,
      "explain": "Bản sao ở nơi khác sống sót khi máy hỏng; mở thử khôi phục bảo đảm bản sao không hỏng âm thầm."
     },
     "observe": "Tệp dữ liệu nhân bản bay sang USB và kho đám mây trên sa bàn; máy chính hỏng, bản sao khôi phục nguyên vẹn.",
     "explain": "Sao lưu chống hỏng máy, xóa nhầm và mã độc; sao lưu chưa từng thử khôi phục thì chưa chắc dùng được khi cần.",
     "apply": "Sao lưu một tệp quan trọng của lớp ra hai nơi khác nhau và mở thử bản sao.",
     "misconception": {
      "wrong": "Có một bản gốc cẩn thận giữ là đủ an toàn.",
      "right": "Một bản duy nhất mất là mất hết; sao lưu ở nơi khác mới là bảo hiểm thật."
     },
     "links": [
      "9.5",
      "9.7",
      "10.5"
     ],
     "slug": "sao-luu-du-lieu"
    },
    {
     "code": "9.7",
     "title": "Ai được xem gì",
     "grades": [
      3,
      4,
      5
     ],
     "model": "privacy",
     "goal": "Phân quyền xem dữ liệu theo vai trò: mỗi người chỉ xem phần cần cho việc của mình.",
     "situation": "Sổ điểm điện tử: giáo viên xem và sửa điểm cả lớp, phụ huynh xem điểm con mình, học sinh xem điểm của mình.",
     "predict": {
      "q": "Nguyên tắc phân quyền ở đây là gì?",
      "options": [
       "Mỗi người chỉ được xem phần dữ liệu cần thiết cho vai trò của mình",
       "Ai cũng xem được tất cả cho công bằng",
       "Không ai được xem, kể cả giáo viên"
      ],
      "answer": 0,
      "explain": "Quyền tối thiểu theo vai trò vừa đủ dùng vừa giảm thiệt hại nếu một tài khoản bị lộ."
     },
     "observe": "Chìa khóa theo vai trò trên sa bàn mở đúng ngăn dữ liệu của từng người, ngăn khác vẫn khóa.",
     "explain": "Phân quyền là nền của an toàn dữ liệu trong trường học, bệnh viện, ngân hàng: cần đến đâu, mở đến đó.",
     "apply": "Lập bảng quyền xem và sửa cho một tệp dữ liệu lớp với ba vai trò giáo viên, học sinh, phụ huynh.",
     "misconception": {
      "wrong": "Cho mọi người xem hết mọi thứ là minh bạch tốt nhất.",
      "right": "Minh bạch về quy trình khác với phơi bày dữ liệu cá nhân của từng người."
     },
     "links": [
      "9.6",
      "9.8",
      "10.6"
     ],
     "slug": "ai-duoc-xem-gi"
    },
    {
     "code": "9.8",
     "title": "Dấu vết số",
     "grades": [
      4,
      5
     ],
     "model": "privacy",
     "goal": "Hiểu dấu vết số: hoạt động trên mạng và thiết bị đều để lại dữ liệu.",
     "situation": "Em xem video, tìm kiếm bài học, dùng bản đồ chỉ đường; mỗi hoạt động đều được hệ thống ghi lại.",
     "predict": {
      "q": "Dấu vết số là gì?",
      "options": [
       "Chỉ khi đăng bài công khai mới có dấu vết",
       "Vết chân để lại trên cát khi đi biển",
       "Dữ liệu ghi lại hoạt động của em trên mạng và thiết bị, như video đã xem, từ đã tìm"
      ],
      "answer": 2,
      "explain": "Ngay cả xem và tìm kiếm thầm lặng cũng tạo dữ liệu; dấu vết này được dùng để gợi ý nội dung và quảng cáo."
     },
     "observe": "Bước chân số hiện sau mỗi hoạt động trên sa bàn; mở cài đặt riêng tư, một số dấu vết được giảm thu thập.",
     "explain": "Dấu vết số là nguyên liệu của gợi ý và quảng cáo; cài đặt riêng tư giúp em kiểm soát phần nào được thu thập.",
     "apply": "Xem lịch sử xem video hoặc tìm kiếm của em cùng người lớn và thảo luận dấu vết đó nói gì về em.",
     "misconception": {
      "wrong": "Xóa lịch sử trên máy là mất mọi dấu vết ở mọi nơi.",
      "right": "Máy chủ của dịch vụ vẫn có thể giữ bản ghi; xóa lịch sử cục bộ chỉ xóa một phần dấu vết."
     },
     "links": [
      "9.7",
      "9.9",
      "10.7"
     ],
     "slug": "dau-vet-so"
    },
    {
     "code": "9.9",
     "title": "Số liệu giả",
     "grades": [
      3,
      4,
      5
     ],
     "model": "privacy",
     "goal": "Kiểm chứng số liệu đáng ngờ: tìm nguồn, cách khảo sát và số người được hỏi.",
     "situation": "Một bài đăng trên mạng khẳng định '90% học sinh ghét đi học' nhưng không ghi khảo sát ở đâu, hỏi bao nhiêu người.",
     "predict": {
      "q": "Em nên làm gì trước khi tin và chia sẻ con số này?",
      "options": [
       "Chia sẻ ngay vì con số 90% rất ấn tượng",
       "Tin luôn vì bài đăng có phần trăm trông khoa học",
       "Kiểm tra nguồn, cách khảo sát và số người được hỏi; thiếu các thông tin đó thì chưa tin"
      ],
      "answer": 2,
      "explain": "Phần trăm không nguồn gốc có thể bịa ra trong vài giây; khảo sát thật luôn nói rõ hỏi ai, bao nhiêu người, khi nào."
     },
     "observe": "Kính lúp soi bài đăng trên sa bàn: nguồn, mẫu khảo sát và ngày tháng đều trống, cờ cảnh báo bật lên.",
     "explain": "Số liệu giả mượn vẻ khoa học của con số; thiếu nguồn và phương pháp là dấu hiệu cảnh báo đầu tiên.",
     "apply": "Kiểm chứng một con số em thấy trên mạng bằng ba câu hỏi nguồn, mẫu, thời điểm.",
     "misconception": {
      "wrong": "Có con số và phần trăm là có khoa học bảo chứng.",
      "right": "Con số chỉ đáng tin khi biết nó từ đâu ra và đo bằng cách nào."
     },
     "links": [
      "9.8",
      "9.10",
      "10.8"
     ],
     "slug": "so-lieu-gia"
    },
    {
     "code": "9.10",
     "title": "Đạo đức dữ liệu",
     "grades": [
      3,
      4,
      5
     ],
     "model": "privacy",
     "goal": "Đạo đức dữ liệu: dùng dữ liệu để giúp người, không làm hại hay bêu xấu người khác.",
     "situation": "Nhóm em có dữ liệu các bạn còn yếu môn Toán; một bạn đề xuất công bố danh sách yếu nhất lớp cho vui.",
     "predict": {
      "q": "Cách dùng dữ liệu đúng đạo đức là gì?",
      "options": [
       "Công bố danh sách yếu nhất lớp lên bảng tin",
       "Dùng dữ liệu để tổ chức hỗ trợ các bạn học tốt hơn, giữ kín thông tin từng bạn",
       "Bán dữ liệu lớp lấy tiền quỹ"
      ],
      "answer": 1,
      "explain": "Cùng một dữ liệu có thể giúp người hoặc làm hại người; đạo đức dữ liệu chọn cách giúp và bảo vệ phẩm giá của bạn."
     },
     "observe": "Cán cân đạo đức trên sa bàn nghiêng về phía hỗ trợ; danh sách bêu xấu bị chặn lại trước khi công bố.",
     "explain": "Làm được về kĩ thuật không có nghĩa là nên làm; dữ liệu về con người luôn gắn với trách nhiệm tôn trọng họ.",
     "apply": "Viết ba nguyên tắc đạo đức dữ liệu cho lớp em và dán cạnh góc học tập.",
     "misconception": {
      "wrong": "Dữ liệu mình thu thập được là của mình, muốn dùng sao cũng được.",
      "right": "Dữ liệu về người khác luôn kèm quyền của họ; thu thập được không đồng nghĩa sở hữu tuyệt đối."
     },
     "links": [
      "9.9",
      "9.1",
      "10.9"
     ],
     "slug": "dao-duc-du-lieu"
    }
   ]
  },
  {
   "id": 10,
   "name": "Xưởng dữ liệu lớp em",
   "tag": "Dự án thật của lớp em",
   "color": "#22c55e",
   "status": "sau",
   "desc": "Khảo sát lớp, đếm xe, thời tiết sân trường, rác thải, điện năng: trọn vòng dự án dữ liệu thật của chính lớp em.",
   "slug": "xuong-du-lieu-lop-em",
   "nodes": [
    {
     "code": "10.1",
     "title": "Khảo sát lớp em",
     "grades": [
      3,
      4,
      5
     ],
     "model": "project",
     "goal": "Thực hiện trọn vòng dự án khảo sát lớp: câu hỏi, phiếu hỏi, thu thập, biểu đồ, kết luận.",
     "situation": "Lớp em làm dự án tìm môn học yêu thích nhất, từ viết phiếu hỏi đến vẽ biểu đồ báo cáo trước lớp.",
     "predict": {
      "q": "Bước đầu tiên của dự án khảo sát là gì?",
      "options": [
       "Vẽ biểu đồ thật đẹp trước",
       "Xác định câu hỏi muốn trả lời, vì câu hỏi dẫn dắt mọi bước sau",
       "Viết kết luận trước rồi tìm số liệu ủng hộ"
      ],
      "answer": 1,
      "explain": "Câu hỏi rõ ràng quyết định hỏi ai, hỏi gì, vẽ biểu đồ nào; kết luận viết trước là ép dữ liệu theo ý mình."
     },
     "observe": "Vòng dự án quay trên sa bàn: câu hỏi, phiếu hỏi, thu thập, làm sạch, biểu đồ, kết luận nối thành một vòng.",
     "explain": "Dự án dữ liệu là một vòng khép kín bắt đầu bằng câu hỏi; mỗi bước sau phục vụ câu hỏi ban đầu.",
     "apply": "Thực hiện khảo sát nhỏ trong lớp theo trọn vòng dự án và trình bày kết quả trong hai phút.",
     "misconception": {
      "wrong": "Dự án dữ liệu bắt đầu bằng biểu đồ đẹp nhất.",
      "right": "Biểu đồ là bước gần cuối; không có câu hỏi tốt, biểu đồ đẹp cũng không trả lời được gì."
     },
     "links": [
      "10.10",
      "10.2",
      "1.1"
     ],
     "slug": "du-an-khao-sat-lop-em"
    },
    {
     "code": "10.2",
     "title": "Đếm xe cổng trường",
     "grades": [
      3,
      4,
      5
     ],
     "model": "project",
     "goal": "Đếm xe qua cổng trường theo loại và khung giờ, quan sát an toàn cùng người lớn.",
     "situation": "Nhóm em đếm xe máy, ô tô, xe đạp qua cổng trường trong 15 phút giờ tan học để báo cáo an toàn giao thông.",
     "predict": {
      "q": "Ghi chép đếm xe tốt cần những gì?",
      "options": [
       "Bảng kiểm theo từng loại xe, ghi rõ khung giờ đếm và vị trí đứng quan sát an toàn",
       "Đứng giữa đường đếm cho rõ từng chiếc xe",
       "Đếm tổng số xe chung, không cần phân loại hay ghi giờ"
      ],
      "answer": 0,
      "explain": "Phân loại theo xe và khung giờ mới so sánh được giữa các ngày; an toàn của người đếm luôn đặt trên hết."
     },
     "observe": "Xe qua cổng trường trên sa bàn được đếm vào bảng kiểm từng loại, đồng hồ khung giờ chạy kèm theo.",
     "explain": "Dữ liệu đếm có giá trị khi kèm điều kiện đếm: khi nào, ở đâu, đếm cái gì; thiếu điều kiện thì không so sánh được.",
     "apply": "Đếm xe hai khung giờ khác nhau cùng người lớn và so sánh lưu lượng hai khung giờ.",
     "misconception": {
      "wrong": "Đếm một lần năm phút là biết lưu lượng cả ngày.",
      "right": "Lưu lượng thay đổi mạnh theo giờ; một mẫu ngắn chỉ nói về khung giờ đã đếm."
     },
     "links": [
      "10.1",
      "10.3",
      "1.2"
     ],
     "slug": "dem-xe-cong-truong"
    },
    {
     "code": "10.3",
     "title": "Thời tiết sân trường",
     "grades": [
      3,
      4,
      5
     ],
     "model": "project",
     "goal": "Vận hành trạm thời tiết sân trường: đo cùng giờ, cùng chỗ, cùng dụng cụ mỗi ngày.",
     "situation": "Lớp em ghi nhiệt độ sân trường lúc 7 giờ sáng mỗi ngày trong hai tuần rồi vẽ biểu đồ đường.",
     "predict": {
      "q": "Điều gì làm các số đo so sánh được với nhau?",
      "options": [
       "Hôm đo chỗ nắng, hôm đo chỗ râm tùy ý",
       "Đo cùng một giờ, cùng một vị trí, bằng cùng một nhiệt kế mỗi ngày",
       "Đo lúc nào nhớ ra thì đo"
      ],
      "answer": 1,
      "explain": "Giữ điều kiện đo cố định thì thay đổi trong số liệu phản ánh thời tiết thật, không phải cách đo."
     },
     "observe": "Nhiệt kế sân trường trên sa bàn ghi số 7 giờ mỗi ngày; biểu đồ đường hai tuần mọc dần theo nhật ký.",
     "explain": "Nhất quán điều kiện đo là nền của mọi chuỗi số liệu theo thời gian đáng tin.",
     "apply": "Ghi nhật ký thời tiết bảy ngày cùng giờ và vẽ biểu đồ đường nhiệt độ.",
     "misconception": {
      "wrong": "Nhiệt độ một buổi trưa nóng là khí hậu của cả vùng.",
      "right": "Một số đo là thời tiết một lúc; khí hậu cần số liệu dài hạn nhiều năm."
     },
     "links": [
      "10.2",
      "10.4",
      "1.3"
     ],
     "slug": "thoi-tiet-san-truong"
    },
    {
     "code": "10.4",
     "title": "Sách thư viện",
     "grades": [
      3,
      4,
      5
     ],
     "model": "project",
     "goal": "Phân tích dữ liệu mượn sách thư viện để đề xuất bổ sung sách có căn cứ.",
     "situation": "Thống kê lượt mượn theo thể loại trong tháng cho thấy truyện tranh được mượn nhiều nhất, sách khoa học ít nhất.",
     "predict": {
      "q": "Kết luận nào được dữ liệu này ủng hộ?",
      "options": [
       "Bạn mượn nhiều sách nhất là bạn giỏi nhất lớp",
       "Truyện tranh là thể loại sách hay nhất mọi thời đại",
       "Thể loại được mượn nhiều nhất tháng này là truyện tranh, theo số lượt đã ghi"
      ],
      "answer": 2,
      "explain": "Dữ liệu lượt mượn nói về hành vi mượn trong tháng đó; nó không đo chất lượng sách tuyệt đối hay năng lực của bạn đọc."
     },
     "observe": "Kệ sách thư viện trên sa bàn: cột lượt mượn từng thể loại mọc lên, đề xuất mua thêm gắn với cột cao nhất.",
     "explain": "Dữ liệu hành vi giúp ra quyết định bổ sung sách, trưng bày; kết luận phải ở trong phạm vi dữ liệu đo được.",
     "apply": "Đề xuất ba đầu sách thư viện nên bổ sung dựa trên dữ liệu lượt mượn và lí do kèm số liệu.",
     "misconception": {
      "wrong": "Sách được mượn nhiều nhất là sách hay nhất.",
      "right": "Mượn nhiều phản ánh sở thích và số bản sẵn có; hay nhất là đánh giá khác, dữ liệu này không đo."
     },
     "links": [
      "10.3",
      "10.5",
      "1.4"
     ],
     "slug": "sach-thu-vien"
    },
    {
     "code": "10.5",
     "title": "Căng tin của trường",
     "grades": [
      3,
      4,
      5
     ],
     "model": "project",
     "goal": "Dùng dữ liệu bán hàng căng tin để chuẩn bị vừa đủ, giảm thức ăn thừa lãng phí.",
     "situation": "Căng tin ghi số phần bán từng món trong một tuần; một món thường xuyên thừa nhiều phần vào cuối ngày.",
     "predict": {
      "q": "Dữ liệu này giúp căng tin điều gì?",
      "options": [
       "Chuẩn bị lượng từng món vừa với nhu cầu từng ngày, giảm thức ăn thừa",
       "Tăng giá món hay thừa để bù lỗ",
       "Bỏ ngay mọi món ít người mua sau một ngày"
      ],
      "answer": 0,
      "explain": "Nhu cầu theo món và theo ngày cho biết chuẩn bị bao nhiêu là vừa; một ngày ít khách chưa đủ để bỏ món."
     },
     "observe": "Khay thức ăn căng tin trên sa bàn: số phần chuẩn bị khớp dần với số phần bán thật qua từng ngày dữ liệu.",
     "explain": "Dữ liệu nhu cầu biến việc chuẩn bị từ đoán mò thành kế hoạch; giảm thừa là giảm lãng phí tiền và thực phẩm.",
     "apply": "Khảo sát món yêu thích của lớp kết hợp số bán một tuần để đề xuất thực đơn căng tin.",
     "misconception": {
      "wrong": "Món bán ít trong một ngày là món nên bỏ ngay.",
      "right": "Một ngày có thể là ngày mưa, ngày thi; quyết định cần dữ liệu nhiều ngày."
     },
     "links": [
      "10.4",
      "10.6",
      "1.5"
     ],
     "slug": "cang-tin-cua-truong"
    },
    {
     "code": "10.6",
     "title": "Tiết kiệm điện lớp",
     "grades": [
      3,
      4,
      5
     ],
     "model": "project",
     "goal": "Đo hiện trạng tiêu thụ điện của lớp trước và sau khi tiết kiệm để chứng minh hiệu quả.",
     "situation": "Lớp em ghi số giờ đèn và quạt bật khi không có người trong phòng suốt một tuần.",
     "predict": {
      "q": "Bước dữ liệu đầu tiên của dự án tiết kiệm điện là gì?",
      "options": [
       "Tắt hết điện, học trong bóng tối",
       "Đo hiện trạng tiêu thụ trước, làm mốc so sánh cho sau khi tiết kiệm",
       "Đoán một con số điện tiết kiệm thật lớn để báo cáo"
      ],
      "answer": 1,
      "explain": "Không có số đo ban đầu thì không chứng minh được tiết kiệm bao nhiêu; đo trước và sau là cặp số của mọi dự án cải thiện."
     },
     "observe": "Công tơ điện lớp trên sa bàn quay theo giờ đèn quạt bật; tuần tiết kiệm, công tơ quay chậm lại rõ rệt.",
     "explain": "Tiết kiệm dựa trên dữ liệu là giảm lãng phí đo được, không phải cắt bỏ nhu cầu học tập chính đáng.",
     "apply": "Thực hiện tuần tiết kiệm điện lớp, đo lại cùng cách và báo cáo độ chênh lệch.",
     "misconception": {
      "wrong": "Tiết kiệm điện nghĩa là không dùng điện nữa.",
      "right": "Tiết kiệm là dùng đúng lúc, đúng nhu cầu và chứng minh bằng số đo trước sau."
     },
     "links": [
      "10.5",
      "10.7",
      "1.6"
     ],
     "slug": "tiet-kiem-dien-lop"
    },
    {
     "code": "10.7",
     "title": "Rác thải phân loại",
     "grades": [
      3,
      4,
      5
     ],
     "model": "project",
     "goal": "Kiểm toán rác thải của lớp theo loại để tìm chỗ giảm thải hiệu quả nhất.",
     "situation": "Một ngày lớp em thải ra: giấy 2 kg, nhựa 1,5 kg và rác hữu cơ 3 kg.",
     "predict": {
      "q": "Loại rác nào chiếm khối lượng nhiều nhất trong ngày đó?",
      "options": [
       "Giấy với 2 kg",
       "Nhựa với 1,5 kg",
       "Rác hữu cơ với 3 kg"
      ],
      "answer": 2,
      "explain": "So sánh cùng đơn vị ki-lô-gam: 3 lớn hơn 2 và 1,5 nên rác hữu cơ nặng nhất, là chỗ giảm thải đáng chú ý nhất."
     },
     "observe": "Ba thùng phân loại trên sa bàn được cân lần lượt; cột khối lượng từng loại rác mọc theo số cân thật.",
     "explain": "Dữ liệu thành phần rác chỉ đúng chỗ can thiệp: loại nhiều nhất, nguồn phát sinh và cách giảm từng loại.",
     "apply": "Kiểm toán rác lớp trong ba ngày, cân theo loại và đề xuất một cách giảm loại rác nhiều nhất.",
     "misconception": {
      "wrong": "Rác ít nhìn thấy thì chắc chắn ít thật.",
      "right": "Rác hữu cơ nặng và nhanh phân hủy nên dễ bị xem nhẹ; cân đo mới cho con số thật."
     },
     "links": [
      "10.6",
      "10.8",
      "1.7"
     ],
     "slug": "rac-thai-phan-loai"
    },
    {
     "code": "10.8",
     "title": "Nhật ký đọc sách",
     "grades": [
      3,
      4,
      5
     ],
     "model": "project",
     "goal": "Ghi nhật ký đọc sách để biến thói quen thành dữ liệu thấy được tiến bộ.",
     "situation": "Nhật ký đọc sách một tuần của em ghi số trang mỗi ngày: 20, 25, 15, 30, 25, 40 và 35 trang.",
     "predict": {
      "q": "Tổng số trang em đọc trong tuần là bao nhiêu?",
      "options": [
       "180 trang",
       "190 trang",
       "200 trang"
      ],
      "answer": 1,
      "explain": "Cộng bảy ngày: 20+25+15+30+25+40+35 bằng 190 trang, trung bình khoảng 27 trang mỗi ngày."
     },
     "observe": "Cuốn sách trên sa bàn dày thêm theo số trang từng ngày; biểu đồ cột tuần hiện rõ ngày đọc nhiều nhất.",
     "explain": "Nhật ký biến thói quen vô hình thành dữ liệu: thấy tiến bộ, ngày mạnh ngày yếu và đặt mục tiêu tuần sau.",
     "apply": "Ghi nhật ký đọc sách bảy ngày, vẽ biểu đồ cột và tính trung bình trang mỗi ngày.",
     "misconception": {
      "wrong": "Đọc càng nhiều trang là hiểu bài càng sâu.",
      "right": "Số trang đo lượng đọc; hiểu sâu cần thêm ghi chú nội dung và câu hỏi sau khi đọc."
     },
     "links": [
      "10.7",
      "10.9",
      "1.8"
     ],
     "slug": "nhat-ky-doc-sach"
    },
    {
     "code": "10.9",
     "title": "Báo cáo dữ liệu",
     "grades": [
      3,
      4,
      5
     ],
     "model": "project",
     "goal": "Viết báo cáo dữ liệu gồm câu hỏi, phương pháp, kết quả, kết luận và giới hạn.",
     "situation": "Nhóm em báo cáo dự án đếm xe cổng trường trước ban giám hiệu nhà trường.",
     "predict": {
      "q": "Một báo cáo dữ liệu tốt gồm những phần nào?",
      "options": [
       "Chỉ kết luận thật mạnh để gây ấn tượng",
       "Chỉ biểu đồ thật đẹp, không cần giải thích",
       "Câu hỏi, cách thu thập, biểu đồ kết quả, kết luận kèm giới hạn của dữ liệu"
      ],
      "answer": 2,
      "explain": "Người đọc cần biết hỏi gì, đo thế nào, thấy gì và kết luận tới đâu thì dữ liệu cho phép."
     },
     "observe": "Trang báo cáo lắp ghép từng phần trên sa bàn: câu hỏi, phương pháp, biểu đồ, kết luận và giới hạn.",
     "explain": "Báo cáo minh bạch phương pháp giúp người khác kiểm chứng và lặp lại được kết quả của nhóm.",
     "apply": "Viết báo cáo một trang cho dự án dữ liệu của lớp em theo đủ năm phần.",
     "misconception": {
      "wrong": "Báo cáo là khoe con số lớn nhất mình tìm được.",
      "right": "Báo cáo tốt kể trọn câu chuyện dữ liệu, kể cả phần giới hạn chưa chắc chắn."
     },
     "links": [
      "10.8",
      "10.10",
      "1.9"
     ],
     "slug": "bao-cao-du-lieu"
    },
    {
     "code": "10.10",
     "title": "Triển lãm dữ liệu",
     "grades": [
      3,
      4,
      5
     ],
     "model": "project",
     "goal": "Thiết kế poster triển lãm dữ liệu: một thông điệp chính, biểu đồ rõ, nguồn số liệu đầy đủ.",
     "situation": "Lớp em trưng bày poster dự án dữ liệu cho phụ huynh xem trong ngày hội trường.",
     "predict": {
      "q": "Poster dữ liệu hiệu quả là poster như thế nào?",
      "options": [
       "Màu sắc lòe loẹt che phủ nội dung chính",
       "Nhồi mọi số liệu bằng chữ thật nhỏ cho đầy poster",
       "Một thông điệp chính nổi bật, biểu đồ dễ đọc, số liệu ghi rõ nguồn và thời gian thu thập"
      ],
      "answer": 2,
      "explain": "Người xem chỉ có khoảng một phút; thông điệp chính và biểu đồ rõ truyền đạt được, chữ nhỏ dày đặc thì không."
     },
     "observe": "Gian triển lãm trên sa bàn: poster một thông điệp thu hút người xem dừng lại, poster dày chữ bị đi qua.",
     "explain": "Truyền thông dữ liệu là chọn lọc: ít mà rõ, mỗi con số trên poster đều truy được nguồn gốc.",
     "apply": "Làm poster cho dự án dữ liệu của nhóm và thuyết trình trong hai phút trước lớp.",
     "misconception": {
      "wrong": "Càng nhiều chữ và số trên poster càng ấn tượng.",
      "right": "Quá tải thông tin làm người xem bỏ qua; ấn tượng đến từ thông điệp rõ và bằng chứng chắc."
     },
     "links": [
      "10.9",
      "10.1",
      "1.10"
     ],
     "slug": "trien-lam-du-lieu"
    }
   ]
  }
 ]
};
