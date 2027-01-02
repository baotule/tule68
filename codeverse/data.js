/* CODEVERSE — Vũ Trụ Lập Trình · dữ liệu 100 nút (10 miền × 10 nút)
   Khuôn DATAVERSE/ROBOVERSE/COSPUTER: mỗi nút code, title, grades, model, goal, situation,
   predict {q, options[3], answer, explain}, observe, explain,
   misconception {wrong, right}, apply, links[3 mã], slug.
   Thêm riêng CODEVERSE: scratch (mảng khối lệnh chữ), python (snippet chạy được bằng python3,
   không input), pyout (output thật khi chạy snippet), exercises {easy, medium, hard, deep}.
   Đáp án predict không đánh dấu trong q/options; answer là chỉ số vị trí đúng. */
window.CODE_DATA = {
 "domains": [
  {
   "id": 1,
   "name": "Tư duy lập trình",
   "tag": "Nghĩ rõ trước khi gõ",
   "color": "#f59e0b",
   "status": "sau",
   "desc": "Nền móng của mọi chương trình: chia bài toán lớn thành bước nhỏ rõ ràng mà máy làm theo được, trước khi chạm vào bất kì khối lệnh hay dòng code nào.",
   "slug": "tu-duy-lap-trinh",
   "nodes": [
    {
     "code": "1.1",
     "title": "Thuật toán là gì",
     "grades": [
      3,
      4,
      5
     ],
     "model": "flow",
     "goal": "Hiểu thuật toán là dãy bước rõ ràng, có thứ tự, làm xong thì ra kết quả.",
     "situation": "Mèo Scratch đứng trước bát sữa nhưng cứ đi vòng vòng, không tới nơi.",
     "predict": {
      "q": "Muốn mèo tới bát sữa, dãy lệnh nào đáng tin nhất?",
      "options": [
       "Đi loanh quanh đến khi thấy bát sữa thì dừng",
       "Đi thật nhanh về phía trước, hy vọng không va tường",
       "Đi thẳng 5 bước, rẽ phải, đi tiếp 3 bước rồi dừng"
      ],
      "answer": 2,
      "explain": "Thuật toán tốt nói rõ từng bước và điểm dừng, nên người khác làm theo cũng ra cùng kết quả."
     },
     "observe": "Chạy từng dãy lệnh trên sa bàn: dãy rõ bước đưa mèo tới bát, dãy mơ hồ làm mèo lạc hoặc va tường.",
     "explain": "Thuật toán giống công thức nấu ăn: nguyên liệu là dữ liệu vào, các bước theo thứ tự, món ăn là kết quả. Thiếu thứ tự hoặc điểm dừng là chưa thành thuật toán.",
     "misconception": {
      "wrong": "Thuật toán là thứ gì đó chỉ máy tính mới hiểu được.",
      "right": "Thuật toán là cách giải quyết vấn đề theo bước; em vẫn dùng mỗi ngày khi đánh răng hay pha sữa."
     },
     "apply": "Viết thuật toán 5 bước để pha một cốc nước chanh cho bạn cùng bàn làm theo.",
     "links": [
      "1.10",
      "1.2",
      "2.1"
     ],
     "slug": "thuat-toan-la-gi",
     "scratch": [
      "khi bấm cờ xanh",
      "di chuyển 50 bước",
      "xoay phải 90 độ",
      "di chuyển 30 bước",
      "nói [Tới nơi rồi!] trong 2 giây"
     ],
     "python": "buoc = ['đi thẳng 5 bước', 'rẽ phải', 'đi tiếp 3 bước', 'dừng lại']\nfor i, b in enumerate(buoc, 1):\n    print(i, b)",
     "pyout": "1 đi thẳng 5 bước\n2 rẽ phải\n3 đi tiếp 3 bước\n4 dừng lại",
     "exercises": {
      "easy": "Liệt kê 4 bước buộc dây giày theo thứ tự.",
      "medium": "Viết thuật toán đưa robot từ cửa lớp tới bàn giáo viên.",
      "hard": "Tìm bước thừa trong một thuật toán cho sẵn và rút gọn nó.",
      "deep": "So sánh hai thuật toán cùng nhiệm vụ: cái nào ít bước hơn, vì sao vẫn đúng?"
     }
    },
    {
     "code": "1.2",
     "title": "Phân rã bài toán",
     "grades": [
      3,
      4,
      5
     ],
     "model": "flow",
     "goal": "Chia một việc lớn thành nhiều việc nhỏ vừa sức, làm từng phần rồi ghép lại.",
     "situation": "Cô giao làm trò chơi hứng táo, em nhìn màn hình trống và không biết bắt đầu từ đâu.",
     "predict": {
      "q": "Cách bắt đầu nào giúp em không bị choáng trước bài toán lớn?",
      "options": [
       "Chia trò chơi thành: nhân vật giỏ, táo rơi, tính điểm, kết thúc trò chơi",
       "Viết ngay toàn bộ trò chơi trong một mạch không dừng",
       "Chờ có cảm hứng rồi làm phần khó nhất trước"
      ],
      "answer": 0,
      "explain": "Chia nhỏ biến việc lớn thành các việc nhỏ kiểm tra được; xong từng phần là tiến bộ thật."
     },
     "observe": "Kéo các thẻ việc nhỏ vào bốn hộp phần việc; mỗi hộp xong, thanh tiến độ của trò chơi nhích lên.",
     "explain": "Phân rã là kĩ năng đầu tiên của lập trình viên: máy chỉ làm từng lệnh nhỏ, nên người cũng phải nghĩ theo từng phần nhỏ.",
     "misconception": {
      "wrong": "Chia nhỏ là làm chậm, người giỏi làm một lần là xong.",
      "right": "Người giỏi chia nhỏ để không sót việc và dễ tìm lỗi; làm một mạch mới dễ rối."
     },
     "apply": "Phân rã việc tổ chức góc đọc sách của lớp thành 5 việc nhỏ có người phụ trách.",
     "links": [
      "1.1",
      "1.3",
      "2.2"
     ],
     "slug": "phan-ra-bai-toan",
     "scratch": [
      "khi bấm cờ xanh",
      "phát tin [bắt đầu táo rơi]",
      "phát tin [bắt đầu tính điểm]",
      "phát tin [kiểm tra kết thúc]"
     ],
     "python": "phan_viec = ['giỏ hứng', 'táo rơi', 'tính điểm', 'kết thúc']\nfor p in phan_viec:\n    print('Làm phần:', p)\nprint('Tổng số phần:', len(phan_viec))",
     "pyout": "Làm phần: giỏ hứng\nLàm phần: táo rơi\nLàm phần: tính điểm\nLàm phần: kết thúc\nTổng số phần: 4",
     "exercises": {
      "easy": "Chia việc rửa bát thành 4 bước nhỏ.",
      "medium": "Phân rã trò chơi đua xe thành ít nhất 4 phần.",
      "hard": "Một phần việc vẫn còn to: chia tiếp phần đó thành 3 việc con.",
      "deep": "Vẽ sơ đồ phân rã cho dự án của em, đánh dấu phần làm trước và lí do."
     }
    },
    {
     "code": "1.3",
     "title": "Nhận diện mẫu",
     "grades": [
      3,
      4,
      5
     ],
     "model": "loop",
     "goal": "Tìm phần lặp lại trong bài toán để dùng một cách giải cho nhiều trường hợp giống nhau.",
     "situation": "Vẽ hàng rào 10 thanh, em vẽ tay từng thanh và thanh nào cũng lệch một kiểu.",
     "predict": {
      "q": "Nhận ra điều gì sẽ giúp em vẽ hàng rào nhanh và đều?",
      "options": [
       "Mỗi thanh là một hình hoàn toàn khác nhau",
       "Mỗi thanh giống nhau, chỉ khác vị trí: vẽ một thanh rồi lặp lại, dịch sang phải",
       "Vẽ thanh cuối cùng trước rồi đoán các thanh còn lại"
      ],
      "answer": 1,
      "explain": "Khi các phần giống nhau theo một quy luật, ta viết cách làm một lần rồi lặp lại có thay đổi vị trí."
     },
     "observe": "Một thanh rào mẫu được sao chép dọc sân; đổi màu thanh mẫu, cả hàng rào đổi theo.",
     "explain": "Mẫu là phần giống nhau lặp lại có quy luật. Nhận diện mẫu giúp dùng vòng lặp và hàm thay vì viết lại từng lần.",
     "misconception": {
      "wrong": "Lặp lại y hệt là nhàm chán, mỗi lần phải nghĩ cách mới.",
      "right": "Lặp có quy luật là sức mạnh của máy: nghĩ một lần đúng, máy làm nghìn lần đều như nhau."
     },
     "apply": "Tìm mẫu lặp trong thời khóa biểu tuần và ghi lại quy luật em thấy.",
     "links": [
      "1.2",
      "1.4",
      "2.3"
     ],
     "slug": "nhan-dien-mau",
     "scratch": [
      "khi bấm cờ xanh",
      "lặp lại 10 lần",
      "  đóng dấu",
      "  thay đổi x một lượng 40"
     ],
     "python": "for i in range(10):\n    print('Thanh rào', i + 1, 'ở vị trí x =', i * 40)",
     "pyout": "Thanh rào 1 ở vị trí x = 0\nThanh rào 2 ở vị trí x = 40\nThanh rào 3 ở vị trí x = 80\nThanh rào 4 ở vị trí x = 120\nThanh rào 5 ở vị trí x = 160\nThanh rào 6 ở vị trí x = 200\nThanh rào 7 ở vị trí x = 240\nThanh rào 8 ở vị trí x = 280\nThanh rào 9 ở vị trí x = 320\nThanh rào 10 ở vị trí x = 360",
     "exercises": {
      "easy": "Tìm mẫu trong dãy 2, 4, 6, 8 và viết số tiếp theo.",
      "medium": "Vẽ dãy hình lặp bằng Scratch với một khối lặp.",
      "hard": "Mẫu thay đổi dần: 1, 2, 4, 8 — viết quy luật và 3 số tiếp.",
      "deep": "Thiết kế hoa văn từ một mẫu duy nhất bằng lặp và xoay."
     }
    },
    {
     "code": "1.4",
     "title": "Trừu tượng hóa",
     "grades": [
      4,
      5
     ],
     "model": "flow",
     "goal": "Giữ lại thông tin quan trọng, bỏ chi tiết thừa để bài toán gọn và dễ giải.",
     "situation": "Làm bản đồ trường, em vẽ cả từng viên gạch sân trường nên bản đồ rối không đọc được.",
     "predict": {
      "q": "Bản đồ tốt cho bạn mới tới trường cần giữ lại điều gì?",
      "options": [
       "Màu từng viên gạch và số lá trên mỗi cây",
       "Vị trí từng chiếc ghế trong mỗi lớp",
       "Vị trí lớp học, cầu thang, nhà vệ sinh và lối đi chính"
      ],
      "answer": 2,
      "explain": "Trừu tượng hóa là chọn đúng chi tiết phục vụ mục đích; chi tiết thừa làm mờ thông tin chính."
     },
     "observe": "Gạt thanh trượt chi tiết: bản đồ từ rối tung dần hiện rõ các khu vực quan trọng.",
     "explain": "Cùng một sự vật, mỗi mục đích giữ một lớp thông tin khác nhau: bản đồ giữ vị trí, danh sách lớp giữ tên. Bỏ đúng thứ thừa là một kĩ năng.",
     "misconception": {
      "wrong": "Càng nhiều chi tiết càng tốt, bỏ đi là mất thông tin.",
      "right": "Chi tiết thừa che mất điều quan trọng; giữ đúng thứ cần dùng mới là giỏi."
     },
     "apply": "Tóm tắt một câu chuyện dài thành 3 ý chính mà vẫn hiểu được truyện.",
     "links": [
      "1.3",
      "1.5",
      "2.4"
     ],
     "slug": "truu-tuong-hoa",
     "scratch": [
      "khi bấm cờ xanh",
      "đặt [tên nhân vật] thành [Mèo]",
      "đặt [điểm] thành [100]",
      "nói (kết hợp [Điểm của ] [tên nhân vật]) trong 2 giây"
     ],
     "python": "nhan_vat = {'ten': 'Mèo', 'diem': 100, 'toc_do': 5}\nprint(nhan_vat['ten'], 'có', nhan_vat['diem'], 'điểm')",
     "pyout": "Mèo có 100 điểm",
     "exercises": {
      "easy": "Liệt kê 3 thông tin quan trọng nhất của một quyển sách.",
      "medium": "Thiết kế thẻ học sinh: giữ trường nào, bỏ trường nào?",
      "hard": "Cùng một lớp học, làm hai bản tóm tắt cho hai mục đích khác nhau.",
      "deep": "Tranh luận: bỏ chi tiết nào trong trò chơi của em mà trò chơi vẫn hay?"
     }
    },
    {
     "code": "1.5",
     "title": "Sơ đồ khối",
     "grades": [
      4,
      5
     ],
     "model": "flow",
     "goal": "Vẽ thuật toán bằng hình khối chuẩn: bắt đầu/kết thúc, xử lí, quyết định và mũi tên luồng.",
     "situation": "Em giải thích luật trò chơi bằng lời, mỗi bạn hiểu một kiểu và cãi nhau.",
     "predict": {
      "q": "Hình thoi trong sơ đồ khối dùng để làm gì?",
      "options": [
       "Đặt câu hỏi đúng/sai để rẽ hai đường đi khác nhau",
       "Ghi tên chương trình cho đẹp",
       "Chứa các lệnh lặp lại nhiều lần"
      ],
      "answer": 0,
      "explain": "Hình thoi là điểm quyết định: trả lời đúng đi một đường, sai đi đường còn lại."
     },
     "observe": "Chạy thử sơ đồ: viên bi sáng chạy theo mũi tên, tới hình thoi thì rẽ theo đáp án em chọn.",
     "explain": "Sơ đồ khối biến lời nói mơ hồ thành hình ai cũng đọc giống nhau. Ba hình cốt lõi: ô tròn bắt đầu/kết thúc, hình chữ nhật xử lí, hình thoi quyết định.",
     "misconception": {
      "wrong": "Vẽ sơ đồ khối chỉ để trang trí bài làm cho đẹp.",
      "right": "Sơ đồ khối là bản thiết kế: vẽ xong mới thấy chỗ thiếu, chỗ vòng vô hạn trước khi viết code."
     },
     "apply": "Vẽ sơ đồ khối cho việc quyết định mang áo mưa khi đi học.",
     "links": [
      "1.4",
      "1.6",
      "2.5"
     ],
     "slug": "so-do-khoi",
     "scratch": [
      "khi bấm cờ xanh",
      "nếu <(điểm) > [50]> thì",
      "  nói [Thắng!] trong 2 giây",
      "không thì",
      "  nói [Chơi tiếp nhé!] trong 2 giây"
     ],
     "python": "diem = 70\nif diem > 50:\n    print('Thắng!')\nelse:\n    print('Chơi tiếp nhé!')",
     "pyout": "Thắng!",
     "exercises": {
      "easy": "Vẽ sơ đồ khối pha một cốc trà với một hình thoi.",
      "medium": "Đọc sơ đồ khối cho sẵn và kể lại thuật toán bằng lời.",
      "hard": "Vẽ sơ đồ khối có vòng lặp cho việc học thuộc bảng cửu chương.",
      "deep": "Tìm lỗi trong sơ đồ khối bị thiếu mũi tên quay lại và sửa."
     }
    },
    {
     "code": "1.6",
     "title": "Mã giả",
     "grades": [
      4,
      5
     ],
     "model": "flow",
     "goal": "Viết thuật toán bằng lời gần ngôn ngữ lập trình nhưng chưa cần đúng cú pháp, để nghĩ rõ trước khi code thật.",
     "situation": "Em lao vào gõ Python ngay, sửa lỗi cú pháp cả buổi mà ý tưởng vẫn chưa rõ.",
     "predict": {
      "q": "Dòng mã giả nào tốt nhất cho bước tính điểm trung bình?",
      "options": [
       "tính điểm trung bình somehow",
       "trung_binh = (diem1 + diem2) / 2",
       "diem1+diem2 chia đôi chắc là vậy"
      ],
      "answer": 1,
      "explain": "Mã giả tốt giữ cấu trúc của code thật (gán, tính, điều kiện) nhưng bỏ qua chi tiết cú pháp."
     },
     "observe": "Biến từng dòng mã giả thành khối Scratch rồi thành dòng Python; ba cột sáng khớp nhau.",
     "explain": "Mã giả là cầu nối giữa ý nghĩ và code: viết bằng tiếng Việt có cấu trúc, kiểm tra logic xong mới dịch sang ngôn ngữ thật.",
     "misconception": {
      "wrong": "Mã giả là code sai, viết mã giả là phí thời gian.",
      "right": "Mã giả giúp tách lỗi tư duy khỏi lỗi cú pháp; sửa ý nghĩ trên giấy rẻ hơn sửa code."
     },
     "apply": "Viết mã giả 6 dòng cho trò đoán số bí mật từ 1 đến 10.",
     "links": [
      "1.5",
      "1.7",
      "2.6"
     ],
     "slug": "ma-gia",
     "scratch": [
      "khi bấm cờ xanh",
      "đặt [trung bình] thành (((điểm 1) + (điểm 2)) / (2))",
      "nói (trung bình) trong 2 giây"
     ],
     "python": "diem1 = 8\ndiem2 = 10\ntrung_binh = (diem1 + diem2) / 2\nprint('Trung bình:', trung_binh)",
     "pyout": "Trung bình: 9.0",
     "exercises": {
      "easy": "Viết mã giả tính chu vi hình chữ nhật.",
      "medium": "Dịch một đoạn mã giả cho sẵn thành Scratch.",
      "hard": "Viết mã giả có nếu/thì cho việc xếp loại điểm.",
      "deep": "So sánh mã giả và code thật của cùng bài toán: khác nhau ở đâu?"
     }
    },
    {
     "code": "1.7",
     "title": "Đầu vào – đầu ra",
     "grades": [
      3,
      4,
      5
     ],
     "model": "varbox",
     "goal": "Mọi chương trình đều nhận đầu vào, xử lí, rồi cho đầu ra; xác định rõ ba phần này trước khi viết.",
     "situation": "Máy bán nước nhận tiền, kêu ù ù rồi không nhả nước cũng không trả tiền thừa.",
     "predict": {
      "q": "Trong chương trình tính tuổi, đâu là đầu vào và đầu ra?",
      "options": [
       "Đầu vào: tuổi; đầu ra: năm sinh",
       "Cả hai đều là đầu ra",
       "Đầu vào: năm sinh; đầu ra: tuổi"
      ],
      "answer": 2,
      "explain": "Năm sinh là dữ liệu đưa vào, tuổi là kết quả tính ra; đảo ngược là sai bài toán."
     },
     "observe": "Thả thẻ dữ liệu vào hộp máy: máy xử lí và nhả thẻ kết quả; đổi đầu vào, đầu ra đổi theo.",
     "explain": "Nghĩ theo đầu vào – xử lí – đầu ra giúp biết chương trình cần dữ liệu gì, tính gì, hiện gì. Thiếu một phần là chương trình chưa rõ.",
     "misconception": {
      "wrong": "Chương trình chỉ cần đầu ra đẹp, đầu vào tính sau.",
      "right": "Không rõ đầu vào thì không biết xử lí cái gì; đầu ra đẹp mà sai dữ liệu vẫn vô ích."
     },
     "apply": "Phân tích máy tính cầm tay: đầu vào, xử lí, đầu ra là gì?",
     "links": [
      "1.6",
      "1.8",
      "2.7"
     ],
     "slug": "dau-vao-dau-ra",
     "scratch": [
      "khi bấm cờ xanh",
      "hỏi [Bạn sinh năm nào?] và đợi",
      "đặt [tuổi] thành ((2026) - (trả lời))",
      "nói (kết hợp [Bạn ] (tuổi)) trong 2 giây"
     ],
     "python": "nam_sinh = 2016\ntuoi = 2026 - nam_sinh\nprint('Tuổi của bạn:', tuoi)",
     "pyout": "Tuổi của bạn: 10",
     "exercises": {
      "easy": "Kể đầu vào/đầu ra của đèn giao thông thông minh.",
      "medium": "Thiết kế chương trình đổi độ C sang độ F: nêu ba phần.",
      "hard": "Đầu vào nào làm chương trình tính tuổi cho kết quả vô lí?",
      "deep": "Vẽ hộp đen cho ứng dụng dự báo thời tiết."
     }
    },
    {
     "code": "1.8",
     "title": "Kiểm thử ý tưởng",
     "grades": [
      4,
      5
     ],
     "model": "debug",
     "goal": "Thử thuật toán với vài trường hợp cụ thể bằng tay trước khi viết code để phát hiện chỗ sai sớm.",
     "situation": "Thuật toán tìm số lớn nhất chạy đúng với 3, 7, 5 nhưng bạn thử 9, 2, 4 thì ra sai.",
     "predict": {
      "q": "Trước khi code, cách nào phát hiện thuật toán sai sớm nhất?",
      "options": [
       "Chạy thử bằng tay với vài bộ số khác nhau, gồm cả số lớn nhất đứng đầu",
       "Đọc lại thuật toán một lần cho thuộc",
       "Viết code thật nhanh rồi chạy một lần duy nhất"
      ],
      "answer": 0,
      "explain": "Chạy tay nhiều trường hợp, kể cả trường hợp biên, lộ ra chỗ thuật toán chỉ đúng với ví dụ đầu tiên."
     },
     "observe": "Kéo từng bộ số qua thuật toán từng bước; bộ số làm thuật toán vấp sẽ sáng đỏ đúng bước sai.",
     "explain": "Kiểm thử là cho thuật toán ăn thử nhiều món: bình thường, biên, đặc biệt. Một ví dụ đúng chưa chứng minh thuật toán đúng.",
     "misconception": {
      "wrong": "Chạy đúng một ví dụ là thuật toán đúng rồi.",
      "right": "Một ví dụ chỉ chứng minh đúng với ví dụ đó; trường hợp khác có thể làm nó sụp."
     },
     "apply": "Chạy tay thuật toán đếm số chẵn với dãy 1, 2, 3, 4 và ghi từng bước.",
     "links": [
      "1.7",
      "1.9",
      "2.8"
     ],
     "slug": "kiem-thu-y-tuong",
     "scratch": [
      "khi bấm cờ xanh",
      "đặt [lớn nhất] thành [0]",
      "nếu <(9) > (lớn nhất)> thì",
      "  đặt [lớn nhất] thành [9]",
      "nói (lớn nhất) trong 2 giây"
     ],
     "python": "so = [9, 2, 4]\nlon_nhat = so[0]\nfor x in so:\n    if x > lon_nhat:\n        lon_nhat = x\nprint('Số lớn nhất:', lon_nhat)",
     "pyout": "Số lớn nhất: 9",
     "exercises": {
      "easy": "Chạy tay thuật toán cộng dãy số với 3 số tự chọn.",
      "medium": "Nghĩ một bộ số làm thuật toán cho sẵn bị sai.",
      "hard": "Lập bảng kiểm thử 4 trường hợp cho chương trình xếp loại.",
      "deep": "Giải thích vì sao kiểm thử bằng tay trước khi code tiết kiệm thời gian."
     }
    },
    {
     "code": "1.9",
     "title": "Gỡ lỗi tư duy",
     "grades": [
      4,
      5
     ],
     "model": "debug",
     "goal": "Khi kết quả sai, truy vết từng bước suy nghĩ để tìm đúng bước đầu tiên đi lệch, thay vì sửa mò.",
     "situation": "Chương trình tính tiền thừa luôn thiếu 1000 đồng, em sửa lung tung ba chỗ mà càng rối.",
     "predict": {
      "q": "Cách tìm lỗi tư duy hiệu quả nhất là gì?",
      "options": [
       "Xóa hết viết lại từ đầu cho nhanh",
       "Tính tay một ví dụ, so từng bước của máy với tay tính, tìm bước đầu tiên lệch nhau",
       "Thêm vài lệnh nữa xem có hết sai không"
      ],
      "answer": 1,
      "explain": "Bước đầu tiên lệch nhau là nơi lỗi sinh ra; các bước sau chỉ sai theo nó."
     },
     "observe": "Hai cột chạy song song: tay tính và máy tính; dòng đầu tiên khác nhau được khoanh đỏ.",
     "explain": "Gỡ lỗi tư duy là thám tử truy vết: biết kết quả đúng phải là gì, đi từng bước, dừng ở bước đầu tiên sai. Sửa mò chỉ thêm lỗi mới.",
     "misconception": {
      "wrong": "Chương trình sai là do máy tính tính nhầm.",
      "right": "Máy làm đúng y hệt lệnh đã viết; sai nằm ở suy nghĩ của người viết lệnh."
     },
     "apply": "Truy vết thuật toán đổi tiền của em với một ví dụ cụ thể trên giấy.",
     "links": [
      "1.8",
      "1.10",
      "2.9"
     ],
     "slug": "go-loi-tu-duy",
     "scratch": [
      "khi bấm cờ xanh",
      "đặt [tiền thừa] thành ((50000) - (47000))",
      "nói (tiền thừa) trong 2 giây"
     ],
     "python": "tien_dua = 50000\ngia = 47000\ntien_thua = tien_dua - gia\nprint('Tiền thừa:', tien_thua)",
     "pyout": "Tiền thừa: 3000",
     "exercises": {
      "easy": "Tìm bước sai trong bài tính tay cho sẵn.",
      "medium": "Truy vết chương trình Scratch chạy sai và chỉ ra khối gây lỗi.",
      "hard": "Viết nhật kí một lỗi em từng gặp: dấu hiệu, nguyên nhân, cách sửa.",
      "deep": "Đổi bài lỗi với bạn và gỡ lỗi cho nhau bằng truy vết."
     }
    },
    {
     "code": "1.10",
     "title": "Ý tưởng dự án",
     "grades": [
      3,
      4,
      5
     ],
     "model": "project",
     "goal": "Biến một ý tưởng mơ hồ thành dự án làm được: ai dùng, làm gì, phần nào làm trước.",
     "situation": "Em muốn làm trò chơi hay nhất thế giới nhưng một tuần trôi qua vẫn chưa có gì chạy được.",
     "predict": {
      "q": "Kế hoạch dự án nào khả thi nhất cho hai tuần?",
      "options": [
       "Trò chơi thế giới mở 100 màn, đồ họa 3D, chơi nhiều người",
       "Chờ học hết mọi lệnh Scratch rồi mới bắt đầu",
       "Trò chơi hứng táo: giỏ di chuyển, táo rơi, tính điểm; xong phần lõi rồi mới thêm nhạc"
      ],
      "answer": 2,
      "explain": "Dự án khả thi có phần lõi nhỏ chạy được trước; tính năng thêm vào sau khi lõi vững."
     },
     "observe": "Kéo thẻ tính năng vào cột Làm trước/Làm sau; cột Làm trước đủ nhỏ thì nút bắt đầu sáng xanh.",
     "explain": "Ý tưởng tốt cần ba câu trả lời: cho ai, giải quyết việc gì, bản đầu tiên gồm gì. Bản đầu tiên càng nhỏ càng sớm có thứ chạy được để cải tiến.",
     "misconception": {
      "wrong": "Dự án càng hoành tráng càng tốt, nhỏ là không đáng làm.",
      "right": "Dự án nhỏ chạy được dạy nhiều hơn dự án lớn bỏ dở; hoành tráng đến từ nhiều vòng cải tiến."
     },
     "apply": "Viết thẻ ý tưởng dự án của em: người dùng, việc chính, 3 tính năng làm trước.",
     "links": [
      "1.9",
      "1.1",
      "2.10"
     ],
     "slug": "y-tuong-du-an",
     "scratch": [
      "khi bấm cờ xanh",
      "nói [Dự án: Hứng táo] trong 2 giây",
      "phát tin [bắt đầu trò chơi]"
     ],
     "python": "du_an = 'Hứng táo'\ntinh_nang = ['giỏ di chuyển', 'táo rơi', 'tính điểm']\nprint('Dự án:', du_an)\nfor t in tinh_nang:\n    print('-', t)",
     "pyout": "Dự án: Hứng táo\n- giỏ di chuyển\n- táo rơi\n- tính điểm",
     "exercises": {
      "easy": "Viết ý tưởng một ứng dụng giúp lớp em.",
      "medium": "Cắt một ý tưởng lớn thành bản đầu tiên làm trong một buổi.",
      "hard": "Phỏng vấn một bạn về nhu cầu rồi sửa ý tưởng theo góp ý.",
      "deep": "Trình bày ý tưởng 1 phút: ai dùng, làm gì, làm trước phần nào."
     }
    }
   ]
  },
  {
   "id": 2,
   "name": "Khối lệnh Scratch",
   "tag": "Sân khấu của mèo Scratch",
   "color": "#0ea5e9",
   "status": "sau",
   "desc": "Làm chủ sân khấu Scratch: nhân vật, tọa độ, hướng, lời nói, âm thanh và sự kiện — nền tảng để mọi trò chơi và câu chuyện chạy được.",
   "slug": "khoi-lenh-scratch",
   "nodes": [
    {
     "code": "2.1",
     "title": "Sân khấu và nhân vật",
     "grades": [
      3,
      4,
      5
     ],
     "model": "stage",
     "goal": "Phân biệt sân khấu (phông nền) và nhân vật (sprite): mỗi nhân vật có lệnh riêng, sân khấu cũng có lệnh riêng.",
     "situation": "Em gắn lệnh di chuyển cho phông nền, bấm cờ xanh mà mèo đứng yên không nhúc nhích.",
     "predict": {
      "q": "Lệnh 'di chuyển 10 bước' phải gắn vào đâu để mèo đi?",
      "options": [
       "Gắn vào nhân vật mèo",
       "Gắn vào sân khấu",
       "Gắn vào đâu cũng được, Scratch tự hiểu"
      ],
      "answer": 0,
      "explain": "Mỗi nhân vật chạy kịch bản của chính nó; lệnh gắn nhầm chỗ thì nhân vật cần đi lại không nhận lệnh."
     },
     "observe": "Kéo khối lệnh thả vào mèo hoặc phông nền và bấm cờ xanh xem ai cử động.",
     "explain": "Scratch giống sân khấu kịch: phông nền đứng yên làm cảnh, diễn viên là nhân vật mang kịch bản riêng. Chọn đúng nhân vật trước khi gắn lệnh là thói quen đầu tiên.",
     "misconception": {
      "wrong": "Sân khấu và nhân vật dùng chung một kịch bản.",
      "right": "Mỗi nhân vật và cả sân khấu đều có vùng kịch bản riêng; lệnh ở đâu chạy cho đối tượng đó."
     },
     "apply": "Thêm một nhân vật thứ hai và cho nó kịch bản khác hẳn mèo.",
     "links": [
      "2.10",
      "2.2",
      "3.1"
     ],
     "slug": "san-khau-va-nhan-vat",
     "scratch": [
      "khi bấm cờ xanh",
      "di chuyển 50 bước",
      "nói [Xin chào!] trong 2 giây"
     ],
     "python": "nhan_vat = ['Mèo', 'Chó', 'Chim']\nfor nv in nhan_vat:\n    print(nv, 'sẵn sàng lên sân khấu')",
     "pyout": "Mèo sẵn sàng lên sân khấu\nChó sẵn sàng lên sân khấu\nChim sẵn sàng lên sân khấu",
     "exercises": {
      "easy": "Thêm nhân vật và đổi tên cho nó.",
      "medium": "Cho hai nhân vật hai kịch bản khác nhau cùng chạy.",
      "hard": "Giải thích vì sao lệnh gắn vào sân khấu không làm mèo đi.",
      "deep": "Thiết kế sân khấu 3 nhân vật, mỗi nhân vật một vai rõ ràng."
     }
    },
    {
     "code": "2.2",
     "title": "Tọa độ x–y",
     "grades": [
      3,
      4,
      5
     ],
     "model": "stage",
     "goal": "Định vị nhân vật bằng tọa độ: x ngang từ -240 đến 240, y dọc từ -180 đến 180, gốc ở giữa sân khấu.",
     "situation": "Mèo biến mất khỏi sân khấu sau khi em gõ đi tới x: 500 y: 500.",
     "predict": {
      "q": "Điểm (0, 0) trên sân khấu Scratch nằm ở đâu?",
      "options": [
       "Góc dưới bên trái",
       "Chính giữa sân khấu",
       "Góc trên bên phải"
      ],
      "answer": 1,
      "explain": "Gốc tọa độ Scratch ở giữa: x dương sang phải, y dương lên trên."
     },
     "observe": "Kéo mèo khắp sân khấu, hai số x và y chạy theo; đưa mèo về giữa thì cả hai về 0.",
     "explain": "Tọa độ là địa chỉ của nhân vật. Nhớ ba mốc: giữa (0,0), phải x=240, trên y=180. Ra ngoài khoảng này nhân vật bị khuất.",
     "misconception": {
      "wrong": "x là chiều dọc, y là chiều ngang.",
      "right": "Ngược lại: x ngang, y dọc — giống trục số em học trong Toán."
     },
     "apply": "Đặt mèo ở bốn góc sân khấu bằng lệnh đi tới x y.",
     "links": [
      "2.1",
      "2.3",
      "3.2"
     ],
     "slug": "toa-do-x-y",
     "scratch": [
      "khi bấm cờ xanh",
      "đi tới x: (0) y: (0)",
      "lướt trong 1 giây tới x: (150) y: (100)",
      "nói [Tới nơi!] trong 2 giây"
     ],
     "python": "x, y = 0, 0\nx, y = 150, 100\nprint('Mèo đang ở x =', x, 'y =', y)",
     "pyout": "Mèo đang ở x = 150 y = 100",
     "exercises": {
      "easy": "Đưa mèo về giữa sân khấu bằng một lệnh.",
      "medium": "Cho mèo lướt tới bốn góc theo thứ tự.",
      "hard": "Dự đoán vị trí mèo sau hai lệnh thay đổi x, y.",
      "deep": "Vẽ hình vuông bằng bốn lệnh đi tới tọa độ."
     }
    },
    {
     "code": "2.3",
     "title": "Hướng di chuyển",
     "grades": [
      3,
      4,
      5
     ],
     "model": "stage",
     "goal": "Hướng của nhân vật đo bằng độ: 0 lên trên, 90 sang phải, 180 xuống dưới, -90 sang trái.",
     "situation": "Mèo đi lùi như cua vì em đặt hướng 90 nhưng mèo đang quay mặt sang trái.",
     "predict": {
      "q": "Muốn mèo đi thẳng lên trên, đặt hướng bao nhiêu độ?",
      "options": [
       "90 độ",
       "180 độ",
       "0 độ"
      ],
      "answer": 2,
      "explain": "Trong Scratch, 0 độ là lên trên, tăng dần theo chiều kim đồng hồ: 90 phải, 180 dưới, -90 trái."
     },
     "observe": "Xoay núm hướng và bấm đi: mũi tên hướng quay, mèo đi đúng phía mũi tên chỉ.",
     "explain": "Lệnh di chuyển đi theo hướng mặt nhân vật đang quay. Muốn đi đâu, quay mặt về đó trước; kiểu xoay trái–phải giữ nhân vật không bị lộn ngược.",
     "misconception": {
      "wrong": "Hướng 0 độ là sang phải như trục x.",
      "right": "Scratch tính hướng từ phía trên: 0 lên, 90 phải. Nhầm mốc này là mèo đi lệch 90 độ."
     },
     "apply": "Cho mèo đi một vòng hình vuông bằng hướng và di chuyển.",
     "links": [
      "2.2",
      "2.4",
      "3.3"
     ],
     "slug": "huong-di-chuyen",
     "scratch": [
      "khi bấm cờ xanh",
      "đặt hướng thành (0)",
      "di chuyển 80 bước",
      "xoay phải 90 độ",
      "di chuyển 80 bước"
     ],
     "python": "huong = 0\nfor i in range(4):\n    print('Đi theo hướng', huong)\n    huong = (huong + 90) % 360",
     "pyout": "Đi theo hướng 0\nĐi theo hướng 90\nĐi theo hướng 180\nĐi theo hướng 270",
     "exercises": {
      "easy": "Đặt hướng cho mèo đi sang trái.",
      "medium": "Vẽ tam giác bằng hướng và bước đi.",
      "hard": "Mèo đi chéo lên phải: hướng khoảng bao nhiêu độ?",
      "deep": "Giải thích kiểu xoay trái–phải dùng khi nào."
     }
    },
    {
     "code": "2.4",
     "title": "Nói và nghĩ",
     "grades": [
      3,
      4,
      5
     ],
     "model": "blocks",
     "goal": "Dùng bong bóng nói và nghĩ có thời gian để nhân vật giao tiếp, kể chuyện theo lượt.",
     "situation": "Hai nhân vật nói cùng lúc, bong bóng chồng nhau, người xem không đọc kịp câu nào.",
     "predict": {
      "q": "Cách nào làm cuộc trò chuyện dễ theo dõi nhất?",
      "options": [
       "Cho từng nhân vật nói có thời gian, nối tiếp nhau bằng chờ hoặc phát tin",
       "Cho cả hai nói mãi mãi cùng lúc",
       "Bỏ hết lời thoại, chỉ để nhân vật nhảy"
      ],
      "answer": 0,
      "explain": "Nói có thời gian và nối tiếp theo lượt giống hội thoại thật: người này dứt câu, người kia mới nói."
     },
     "observe": "Bấm chạy đoạn hội thoại: bong bóng hiện lần lượt, thanh thời gian cho thấy ai đang nói.",
     "explain": "Khối nói trong X giây giữ bong bóng đúng thời gian rồi tự tắt, chương trình chờ hết mới đi tiếp. Đó là cách kể chuyện có nhịp.",
     "misconception": {
      "wrong": "Khối 'nói' không có thời gian cũng tự tắt sau một lúc.",
      "right": "Khối nói không thời gian giữ bong bóng đến khi có lệnh khác thay; muốn tự tắt phải dùng bản có số giây."
     },
     "apply": "Viết hội thoại 4 câu giữa mèo và chó, nói nối tiếp không chồng nhau.",
     "links": [
      "2.3",
      "2.5",
      "3.4"
     ],
     "slug": "noi-va-nghi",
     "scratch": [
      "khi bấm cờ xanh",
      "nói [Chào bạn!] trong 2 giây",
      "nghĩ [Hôm nay chơi gì nhỉ?] trong 2 giây",
      "nói [Chơi hứng táo nhé!] trong 2 giây"
     ],
     "python": "thoai = ['Chào bạn!', 'Hôm nay chơi gì nhỉ?', 'Chơi hứng táo nhé!']\nfor cau in thoai:\n    print('Mèo:', cau)",
     "pyout": "Mèo: Chào bạn!\nMèo: Hôm nay chơi gì nhỉ?\nMèo: Chơi hứng táo nhé!",
     "exercises": {
      "easy": "Cho mèo nói một câu trong 3 giây.",
      "medium": "Hội thoại hai nhân vật mỗi người hai câu.",
      "hard": "Thêm bong bóng nghĩ trước khi nhân vật quyết định.",
      "deep": "Kể một mẩu chuyện 6 câu thoại có mở đầu và kết thúc."
     }
    },
    {
     "code": "2.5",
     "title": "Âm thanh",
     "grades": [
      3,
      4,
      5
     ],
     "model": "blocks",
     "goal": "Phát âm thanh đúng lúc: hiệu ứng ngắn cho sự kiện, nhạc nền lặp nhẹ, chỉnh âm lượng vừa tai.",
     "situation": "Trò chơi của em im phăng phắc; bạn thêm nhạc thì nhạc át hết tiếng hiệu ứng và rè loa.",
     "predict": {
      "q": "Khi nhân vật ăn điểm, cách dùng âm thanh nào hợp nhất?",
      "options": [
       "Phát bản nhạc dài 3 phút mỗi lần ăn điểm",
       "Phát một hiệu ứng ngắn đúng lúc ăn điểm, nhạc nền để âm lượng nhỏ",
       "Tăng âm lượng tối đa cho mọi âm thanh"
      ],
      "answer": 1,
      "explain": "Hiệu ứng ngắn báo sự kiện tức thì; nhạc nền nhỏ tiếng tạo không khí mà không át hiệu ứng."
     },
     "observe": "Chạm vào táo: tiếng 'bíp' vang đúng khoảnh khắc điểm tăng; kéo thanh âm lượng nghe nhạc nền nhỏ lại.",
     "explain": "Âm thanh có hai vai: hiệu ứng báo việc vừa xảy ra, nhạc nền giữ không khí. Khối phát và đợi chờ hết tiếng mới đi tiếp, khối phát thường cho chương trình chạy tiếp ngay.",
     "misconception": {
      "wrong": "Âm thanh càng to càng hay.",
      "right": "To quá rè loa và át nhau; cân bằng âm lượng mới nghe rõ từng lớp tiếng."
     },
     "apply": "Thêm tiếng hiệu ứng khi nhân vật nhảy và khi thắng trò chơi.",
     "links": [
      "2.4",
      "2.6",
      "3.5"
     ],
     "slug": "am-thanh",
     "scratch": [
      "khi bấm cờ xanh",
      "đặt âm lượng thành (40)%",
      "phát âm thanh [Nhạc nền]",
      "khi chạm táo",
      "phát âm thanh [Bíp]"
     ],
     "python": "am_luong_nhac = 40\nam_luong_hieu_ung = 100\nprint('Nhạc nền:', am_luong_nhac, '% - Hiệu ứng:', am_luong_hieu_ung, '%')",
     "pyout": "Nhạc nền: 40 % - Hiệu ứng: 100 %",
     "exercises": {
      "easy": "Phát một tiếng trống khi bấm cờ xanh.",
      "medium": "Nhạc nền lặp suốt trò chơi với âm lượng nhỏ.",
      "hard": "Ba hiệu ứng khác nhau cho nhảy, ăn điểm, thua.",
      "deep": "Thiết kế âm thanh cho một màn chơi: liệt kê sự kiện và tiếng tương ứng."
     }
    },
    {
     "code": "2.6",
     "title": "Cờ xanh khởi động",
     "grades": [
      3,
      4,
      5
     ],
     "model": "blocks",
     "goal": "Cờ xanh là nút bắt đầu: mọi kịch bản gắn cờ xanh chạy cùng lúc, nên phải đặt lại trạng thái ban đầu ở đây.",
     "situation": "Chơi lần hai, điểm vẫn giữ số cũ và mèo đứng ở chỗ kết thúc lần trước.",
     "predict": {
      "q": "Đầu mỗi lượt chơi, kịch bản cờ xanh nên làm gì trước tiên?",
      "options": [
       "Tăng điểm lên thật cao cho vui",
       "Ẩn hết nhân vật đi",
       "Đặt lại điểm về 0 và đưa nhân vật về vị trí xuất phát"
      ],
      "answer": 2,
      "explain": "Khởi tạo lại trạng thái giúp mỗi lượt chơi bắt đầu công bằng như nhau, không dính dữ liệu lượt trước."
     },
     "observe": "Bấm cờ xanh hai lần liên tiếp: điểm và vị trí đều trở về mốc đầu, trò chơi sẵn sàng như mới.",
     "explain": "Cờ xanh khởi động mọi kịch bản cùng lúc. Việc đầu tiên của mỗi kịch bản là dọn sân: đặt biến, vị trí, hiện/ẩn đúng trạng thái đầu.",
     "misconception": {
      "wrong": "Bấm cờ xanh là Scratch tự xóa hết dữ liệu cũ.",
      "right": "Scratch không tự đặt lại biến hay vị trí; người viết phải tự khởi tạo trong kịch bản cờ xanh."
     },
     "apply": "Thêm khối khởi tạo cho trò chơi của em: điểm, mạng, vị trí.",
     "links": [
      "2.5",
      "2.7",
      "3.6"
     ],
     "slug": "co-xanh-khoi-dong",
     "scratch": [
      "khi bấm cờ xanh",
      "đặt [điểm] thành [0]",
      "đi tới x: (0) y: (-120)",
      "hiện"
     ],
     "python": "diem = 0\nx, y = 0, -120\nprint('Bắt đầu: điểm =', diem, 'vị trí =', x, y)",
     "pyout": "Bắt đầu: điểm = 0 vị trí = 0 -120",
     "exercises": {
      "easy": "Đặt lại điểm khi bấm cờ xanh.",
      "medium": "Khởi tạo điểm, mạng và vị trí cùng lúc.",
      "hard": "Tìm xem biến nào trong trò chơi của em chưa được khởi tạo.",
      "deep": "Giải thích vì sao chơi lần hai khác lần một nếu thiếu khởi tạo."
     }
    },
    {
     "code": "2.7",
     "title": "Điều khiển bằng phím",
     "grades": [
      3,
      4,
      5
     ],
     "model": "blocks",
     "goal": "Đọc phím bấm để điều khiển nhân vật: dùng vòng lặp kiểm tra phím đang giữ để di chuyển mượt.",
     "situation": "Mèo nhích từng bước giật cục mỗi lần em gõ phím mũi tên.",
     "predict": {
      "q": "Cách nào làm mèo di chuyển mượt khi giữ phím?",
      "options": [
       "Vòng lặp mãi mãi kiểm tra: nếu phím mũi tên phải đang bấm thì thay đổi x một ít",
       "Một khối khi bấm phím thì di chuyển 100 bước",
       "Bấm phím càng mạnh mèo đi càng nhanh"
      ],
      "answer": 0,
      "explain": "Kiểm tra liên tục trong vòng lặp biến việc giữ phím thành chuyển động đều, không giật."
     },
     "observe": "Giữ phím phải: mèo lướt đều; thả phím mèo dừng ngay. So với cách gõ từng lần giật cục.",
     "explain": "Hai cách đọc phím: sự kiện 'khi bấm phím' chạy một lần mỗi lần gõ; vòng lặp + 'phím đang bấm?' cho chuyển động mượt khi giữ. Trò chơi hành động dùng cách thứ hai.",
     "misconception": {
      "wrong": "Gõ phím nhanh hơn thì mèo chạy mượt hơn.",
      "right": "Độ mượt nằm ở cách chương trình kiểm tra phím, không nằm ở tốc độ gõ của người chơi."
     },
     "apply": "Điều khiển nhân vật bằng bốn phím mũi tên thật mượt.",
     "links": [
      "2.6",
      "2.8",
      "3.7"
     ],
     "slug": "dieu-khien-bang-phim",
     "scratch": [
      "khi bấm cờ xanh",
      "liên tục",
      "  nếu <phím [mũi tên phải] đang được bấm?> thì",
      "    thay đổi x một lượng (5)",
      "  nếu <phím [mũi tên trái] đang được bấm?> thì",
      "    thay đổi x một lượng (-5)"
     ],
     "python": "x = 0\nfor buoc in range(5):\n    x += 5\n    print('x =', x)",
     "pyout": "x = 5\nx = 10\nx = 15\nx = 20\nx = 25",
     "exercises": {
      "easy": "Di chuyển mèo bằng phím phải và trái.",
      "medium": "Thêm phím lên/xuống cho đủ bốn hướng.",
      "hard": "Giới hạn mèo không đi ra khỏi mép sân khấu.",
      "deep": "So sánh hai cách đọc phím và chọn cách cho trò chơi đua xe."
     }
    },
    {
     "code": "2.8",
     "title": "Chạm và va chạm",
     "grades": [
      3,
      4,
      5
     ],
     "model": "branch",
     "goal": "Phát hiện va chạm bằng khối chạm: chạm nhân vật khác, chạm màu, chạm cạnh sân khấu.",
     "situation": "Táo rơi xuyên qua giỏ mà điểm không tăng, như thể giỏ vô hình.",
     "predict": {
      "q": "Điều kiện nào đúng để cộng điểm khi táo vào giỏ?",
      "options": [
       "Nếu táo chạm cạnh dưới thì tăng điểm",
       "Nếu táo đang chạm giỏ thì tăng điểm và đưa táo về trên cao",
       "Cứ mỗi giây tự tăng điểm một lần"
      ],
      "answer": 1,
      "explain": "Chạm giỏ là sự kiện ăn điểm; chạm cạnh dưới là táo rơi mất, hai việc khác nhau."
     },
     "observe": "Táo rơi xuống: chạm giỏ thì điểm nhảy và táo biến mất; chạm sàn thì mất một mạng.",
     "explain": "Va chạm là trái tim của trò chơi: chương trình liên tục hỏi 'có đang chạm không?' trong vòng lặp. Chạm đúng đối tượng mới xử lí đúng việc.",
     "misconception": {
      "wrong": "Hai hình vẽ chồng lên nhau trên màn hình là chương trình tự biết.",
      "right": "Chương trình chỉ biết khi em dùng khối chạm để hỏi; không hỏi thì không có va chạm nào được xử lí."
     },
     "apply": "Làm táo biến mất và cộng điểm khi chạm giỏ.",
     "links": [
      "2.7",
      "2.9",
      "3.8"
     ],
     "slug": "cham-va-va-cham",
     "scratch": [
      "khi bấm cờ xanh",
      "liên tục",
      "  nếu <đang chạm [Giỏ]?> thì",
      "    thay đổi [điểm] một lượng (1)",
      "    đi tới x: (số ngẫu nhiên từ (-200) đến (200)) y: (170)"
     ],
     "python": "tao_x, gio_x = 30, 40\nif abs(tao_x - gio_x) < 20:\n    print('Táo vào giỏ! +1 điểm')\nelse:\n    print('Táo rơi mất')",
     "pyout": "Táo vào giỏ! +1 điểm",
     "exercises": {
      "easy": "Mèo kêu khi chạm chó.",
      "medium": "Táo cộng điểm khi chạm giỏ, trừ mạng khi chạm sàn.",
      "hard": "Phân biệt chạm màu và chạm nhân vật trong một ví dụ.",
      "deep": "Thiết kế va chạm cho trò chơi mê cung: chạm tường thì dừng."
     }
    },
    {
     "code": "2.9",
     "title": "Phát tin – nhận tin",
     "grades": [
      4,
      5
     ],
     "model": "blocks",
     "goal": "Các nhân vật phối hợp bằng tin nhắn: một nhân vật phát tin, nhân vật khác nhận tin rồi hành động.",
     "situation": "Mèo thắng trò chơi nhưng bảng 'Chúc mừng' không hiện vì không ai báo cho nó biết.",
     "predict": {
      "q": "Cách phối hợp nào gọn nhất giữa mèo và bảng chúc mừng?",
      "options": [
       "Mèo tự vẽ bảng chúc mừng lên người mình",
       "Bảng chúc mừng liên tục đoán xem mèo thắng chưa",
       "Mèo phát tin 'thắng', bảng chúc mừng khi nhận tin 'thắng' thì hiện"
      ],
      "answer": 2,
      "explain": "Phát tin là chuông báo: nhân vật này báo việc, nhân vật kia nghe và làm phần của mình."
     },
     "observe": "Mèo chạm đích, làn sóng tin lan tới bảng chúc mừng và pháo hoa cùng lúc.",
     "explain": "Tin nhắn giúp tách việc: mỗi nhân vật lo phần của mình, chỉ cần thống nhất tên tin. Phát tin và đợi chờ mọi người làm xong mới đi tiếp.",
     "misconception": {
      "wrong": "Phát tin là gửi tin nhắn qua mạng cho bạn khác.",
      "right": "Tin trong Scratch chỉ chạy trong chương trình, giữa các nhân vật với nhau."
     },
     "apply": "Dùng phát tin để chuyển cảnh: bấm nút, phông nền và nhân vật cùng đổi.",
     "links": [
      "2.8",
      "2.10",
      "3.9"
     ],
     "slug": "phat-tin-nhan-tin",
     "scratch": [
      "khi bấm cờ xanh",
      "nếu <(điểm) > [9]> thì",
      "  phát tin [thắng]",
      "khi nhận tin [thắng]",
      "hiện",
      "nói [Chúc mừng!] trong 3 giây"
     ],
     "python": "tin = 'thắng'\nif tin == 'thắng':\n    print('Bảng chúc mừng hiện lên!')",
     "pyout": "Bảng chúc mừng hiện lên!",
     "exercises": {
      "easy": "Bấm mèo, mèo phát tin cho chó nhảy.",
      "medium": "Chuyển cảnh bằng phát tin cho cả sân khấu.",
      "hard": "Phân biệt phát tin và phát tin và đợi.",
      "deep": "Thiết kế hệ tin cho trò chơi ba màn: bắt đầu, qua màn, kết thúc."
     }
    },
    {
     "code": "2.10",
     "title": "Trang phục và hoạt hình",
     "grades": [
      3,
      4,
      5
     ],
     "model": "stage",
     "goal": "Hoạt hình bằng cách đổi trang phục liên tiếp có chờ ngắn: bước đi, vỗ cánh, nhấp nháy.",
     "situation": "Mèo trượt đi như tượng, chân không động đậy, trông rất giả.",
     "predict": {
      "q": "Cách nào làm mèo trông như đang bước đi?",
      "options": [
       "Đổi qua lại hai trang phục chân bước, mỗi lần chờ 0,1 giây, lặp khi di chuyển",
       "Đổi trang phục một lần duy nhất lúc bắt đầu",
       "Phóng to mèo lên gấp đôi"
      ],
      "answer": 0,
      "explain": "Đổi hình nhanh có nhịp tạo ảo giác chuyển động, giống phim hoạt hình vẽ từng khung hình."
     },
     "observe": "Mèo bước đi: hai trang phục luân phiên, chỉnh tốc độ chờ thấy bước nhanh hay chậm.",
     "explain": "Hoạt hình là chuỗi hình tĩnh đổi đủ nhanh. Trang phục là các khung hình; khối chờ nhỏ giữa mỗi lần đổi quyết định độ mượt.",
     "misconception": {
      "wrong": "Nhân vật tự cử động chân khi di chuyển.",
      "right": "Scratch không tự vẽ chuyển động; người làm phải chuẩn bị trang phục và đổi chúng theo nhịp."
     },
     "apply": "Làm chim vỗ cánh bằng hai trang phục khi bay ngang sân khấu.",
     "links": [
      "2.9",
      "2.1",
      "3.10"
     ],
     "slug": "trang-phuc-va-hoat-hinh",
     "scratch": [
      "khi bấm cờ xanh",
      "liên tục",
      "  trang phục tiếp theo",
      "  đợi (0.1) giây",
      "  di chuyển 3 bước"
     ],
     "python": "trang_phuc = ['chân trái', 'chân phải']\nfor i in range(6):\n    print('Khung hình', i + 1, ':', trang_phuc[i % 2])",
     "pyout": "Khung hình 1 : chân trái\nKhung hình 2 : chân phải\nKhung hình 3 : chân trái\nKhung hình 4 : chân phải\nKhung hình 5 : chân trái\nKhung hình 6 : chân phải",
     "exercises": {
      "easy": "Đổi trang phục mèo khi bấm phím cách.",
      "medium": "Hoạt hình bước đi hai trang phục.",
      "hard": "Nhân vật nhấp nháy khi bị chạm bằng đổi trang phục.",
      "deep": "Làm hoạt hình 4 khung hình cho một nhân vật tự vẽ."
     }
    }
   ]
  },
  {
   "id": 3,
   "name": "Biến và dữ liệu",
   "tag": "Hộp nhớ của chương trình",
   "color": "#14b8a6",
   "status": "sau",
   "desc": "Chương trình nhớ được nhờ biến: điểm, mạng, tên, danh sách. Hiểu hộp nhớ là hiểu cách máy giữ và thay đổi dữ liệu.",
   "slug": "bien-va-du-lieu",
   "nodes": [
    {
     "code": "3.1",
     "title": "Hộp nhớ biến",
     "grades": [
      3,
      4,
      5
     ],
     "model": "varbox",
     "goal": "Biến là hộp có tên chứa một giá trị; gán giá trị mới thì giá trị cũ bị thay thế.",
     "situation": "Em đặt điểm = 5 rồi đặt điểm = 8, bạn hỏi điểm cũ 5 đâu mất rồi.",
     "predict": {
      "q": "Sau hai lệnh đặt điểm = 5 rồi điểm = 8, hộp điểm chứa gì?",
      "options": [
       "Cả 5 và 8 cùng nằm trong hộp",
       "Chỉ còn 8, số 5 đã bị thay thế",
       "Hộp trống vì hai số triệt tiêu nhau"
      ],
      "answer": 1,
      "explain": "Một hộp biến giữ một giá trị tại một thời điểm; gán mới là thay cũ."
     },
     "observe": "Thả thẻ số 5 vào hộp điểm, rồi thẻ 8 đẩy thẻ 5 ra ngoài; hộp luôn chỉ có một thẻ.",
     "explain": "Hình dung biến là hộp dán nhãn tên. Đọc biến là nhìn vào hộp; gán là bỏ giá trị mới vào thay giá trị cũ.",
     "misconception": {
      "wrong": "Biến chứa mọi giá trị từng gán như một cuốn sổ.",
      "right": "Biến thường chỉ giữ giá trị mới nhất; muốn giữ nhiều giá trị phải dùng danh sách."
     },
     "apply": "Tạo biến tên của em, gán tên em rồi cho mèo nói tên đó.",
     "links": [
      "3.10",
      "3.2",
      "4.1"
     ],
     "slug": "hop-nho-bien",
     "scratch": [
      "khi bấm cờ xanh",
      "đặt [điểm] thành [5]",
      "đặt [điểm] thành [8]",
      "nói (điểm) trong 2 giây"
     ],
     "python": "diem = 5\ndiem = 8\nprint('Điểm bây giờ:', diem)",
     "pyout": "Điểm bây giờ: 8",
     "exercises": {
      "easy": "Tạo biến tuổi và in ra.",
      "medium": "Gán lại biến hai lần, dự đoán giá trị cuối.",
      "hard": "Hoán đổi giá trị hai biến bằng biến tạm.",
      "deep": "Giải thích vì sao cần biến tạm khi hoán đổi."
     }
    },
    {
     "code": "3.2",
     "title": "Biến số",
     "grades": [
      3,
      4,
      5
     ],
     "model": "varbox",
     "goal": "Biến số dùng để tính toán: cộng, trừ, nhân, chia và tăng giảm dần theo sự kiện.",
     "situation": "Điểm của em cứ nhảy từ 0 lên 100 sau một quả táo, bạn bè kêu trò chơi lỗi.",
     "predict": {
      "q": "Lệnh nào tăng điểm đúng một đơn vị mỗi quả táo?",
      "options": [
       "Đặt điểm thành 100",
       "Đặt điểm thành điểm nhân 10",
       "Thay đổi điểm một lượng 1"
      ],
      "answer": 2,
      "explain": "'Thay đổi một lượng' cộng thêm vào giá trị hiện tại; 'đặt thành' ghi đè hẳn."
     },
     "observe": "Mỗi quả táo vào giỏ, hộp điểm nhích lên một; phân biệt rõ với lệnh đặt thẳng một số.",
     "explain": "Hai lệnh dễ nhầm: đặt thành X (ghi đè) và thay đổi một lượng X (cộng thêm). Tính điểm, đếm lượt đều dùng thay đổi.",
     "misconception": {
      "wrong": "Đặt điểm thành 1 và thay đổi điểm một lượng 1 là như nhau.",
      "right": "Đặt thành 1 luôn cho điểm bằng 1; thay đổi một lượng 1 cộng dồn qua mỗi lần ăn."
     },
     "apply": "Làm bộ đếm số lần bấm vào mèo, hiện số đếm trên sân khấu.",
     "links": [
      "3.1",
      "3.3",
      "4.2"
     ],
     "slug": "bien-so",
     "scratch": [
      "khi bấm vào nhân vật này",
      "thay đổi [số lần bấm] một lượng (1)",
      "nói (số lần bấm) trong 1 giây"
     ],
     "python": "so_lan_bam = 0\nfor i in range(5):\n    so_lan_bam += 1\nprint('Đã bấm', so_lan_bam, 'lan')",
     "pyout": "Đã bấm 5 lan",
     "exercises": {
      "easy": "Tăng biến đếm mỗi lần bấm phím cách.",
      "medium": "Tính tổng tiền 3 món hàng bằng biến.",
      "hard": "Biến giảm dần: đếm ngược từ 10 về 0.",
      "deep": "Tìm lỗi: điểm không cộng dồn vì dùng nhầm lệnh đặt."
     }
    },
    {
     "code": "3.3",
     "title": "Biến chuỗi",
     "grades": [
      3,
      4,
      5
     ],
     "model": "varbox",
     "goal": "Biến chuỗi giữ chữ: tên, lời chào; nối chuỗi bằng khối kết hợp để tạo câu hoàn chỉnh.",
     "situation": "Mèo chào 'Xin chào' trống trơn, không gọi tên người chơi dù bạn đã nhập tên.",
     "predict": {
      "q": "Cách nào để mèo chào đúng tên người chơi?",
      "options": [
       "Kết hợp 'Xin chào ' với biến tên rồi nói câu đó",
       "Nói biến tên mười lần liên tiếp",
       "Đặt tên thành số 0"
      ],
      "answer": 0,
      "explain": "Nối chuỗi ghép phần cố định với phần thay đổi, tạo câu cá nhân hóa cho từng người chơi."
     },
     "observe": "Hai mảnh chữ 'Xin chào ' và tên bạn trượt vào nhau thành một câu hoàn chỉnh trong bong bóng.",
     "explain": "Chuỗi là dữ liệu chữ, đặt trong dấu ngoặc. Kết hợp nối hai chuỗi; muốn nối nhiều phần thì lồng kết hợp vào nhau.",
     "misconception": {
      "wrong": "Chuỗi số '5' cộng chuỗi '3' cho ra 8.",
      "right": "Nối chuỗi '5' và '3' cho '53'; muốn tính toán phải là số thật, không phải chữ giống số."
     },
     "apply": "Hỏi tên bạn rồi chào bằng câu có tên bạn trong đó.",
     "links": [
      "3.2",
      "3.4",
      "4.3"
     ],
     "slug": "bien-chuoi",
     "scratch": [
      "khi bấm cờ xanh",
      "hỏi [Tên bạn là gì?] và đợi",
      "đặt [tên] thành (trả lời)",
      "nói (kết hợp [Xin chào ] (tên)) trong 2 giây"
     ],
     "python": "ten = 'An'\nloi_chao = 'Xin chào ' + ten + '!'\nprint(loi_chao)",
     "pyout": "Xin chào An!",
     "exercises": {
      "easy": "Lưu tên vào biến và in lời chào.",
      "medium": "Nối họ và tên thành tên đầy đủ.",
      "hard": "Tạo câu giới thiệu từ ba biến: tên, lớp, sở thích.",
      "deep": "Phân biệt '5' + '3' và 5 + 3 bằng ví dụ chạy thử."
     }
    },
    {
     "code": "3.4",
     "title": "Đúng – sai (Boolean)",
     "grades": [
      4,
      5
     ],
     "model": "varbox",
     "goal": "Giá trị đúng/sai là công tắc hai trạng thái dùng để bật tắt tính năng và ghi nhớ điều kiện.",
     "situation": "Nhạc nền cứ phát chồng lên nhau mỗi lần em bấm nút nhạc.",
     "predict": {
      "q": "Cách nào giúp nút nhạc bật/tắt luân phiên đúng một bản nhạc?",
      "options": [
       "Mỗi lần bấm phát thêm một bản nhạc nữa",
       "Biến dang_phat đúng/sai: bấm nút thì đảo trạng thái, đúng thì phát, sai thì dừng",
       "Xóa nút nhạc đi cho khỏi rối"
      ],
      "answer": 1,
      "explain": "Công tắc đúng/sai nhớ trạng thái hiện tại nên lần bấm sau làm ngược lại lần trước."
     },
     "observe": "Bấm nút nhạc: công tắc lật qua lại, đèn trạng thái sáng khi nhạc đang phát.",
     "explain": "Boolean chỉ có hai giá trị: đúng hoặc sai. Nó là bộ nhớ của các câu hỏi có/không: đang chơi chưa, đã thắng chưa, nhạc đang bật không.",
     "misconception": {
      "wrong": "Biến đúng/sai chứa được cả trạng thái 'hơi đúng'.",
      "right": "Boolean chỉ hai trạng thái; cần nhiều mức hơn thì dùng biến số hoặc chuỗi."
     },
     "apply": "Làm nút bật/tắt đèn sân khấu bằng biến đúng/sai.",
     "links": [
      "3.3",
      "3.5",
      "4.4"
     ],
     "slug": "dung-sai-boolean",
     "scratch": [
      "khi bấm vào nhân vật này",
      "đặt [đang phát] thành <không phải (đang phát)>",
      "nếu <(đang phát) = [đúng]> thì",
      "  phát âm thanh [Nhạc]",
      "không thì",
      "  dừng mọi âm thanh"
     ],
     "python": "dang_phat = False\nfor lan in range(3):\n    dang_phat = not dang_phat\n    print('Lần bấm', lan + 1, '- nhạc đang phát:', dang_phat)",
     "pyout": "Lần bấm 1 - nhạc đang phát: True\nLần bấm 2 - nhạc đang phát: False\nLần bấm 3 - nhạc đang phát: True",
     "exercises": {
      "easy": "Tạo biến da_thang và in giá trị của nó.",
      "medium": "Nút bật/tắt bằng đảo trạng thái.",
      "hard": "Kết hợp hai biến đúng/sai bằng 'và'.",
      "deep": "Thiết kế ba công tắc cho trò chơi: nhạc, hiệu ứng, chế độ khó."
     }
    },
    {
     "code": "3.5",
     "title": "Danh sách",
     "grades": [
      4,
      5
     ],
     "model": "varbox",
     "goal": "Danh sách giữ nhiều giá trị theo thứ tự, truy cập bằng vị trí bắt đầu từ 1 trong Scratch.",
     "situation": "Em tạo 30 biến mon1, mon2... để chứa thực đơn căng tin và rối tung.",
     "predict": {
      "q": "Danh sách giúp việc chứa thực đơn gọn hơn thế nào?",
      "options": [
       "Danh sách tự nấu các món ăn",
       "Danh sách làm thực đơn ngắn lại còn một món",
       "Một danh sách chứa mọi món theo thứ tự, thêm món chỉ cần một lệnh thêm"
      ],
      "answer": 2,
      "explain": "Danh sách gom nhiều giá trị cùng loại vào một tên duy nhất, quản lí bằng vị trí."
     },
     "observe": "Thêm từng món vào danh sách: các ô nối dài ra, mỗi ô đánh số vị trí rõ ràng.",
     "explain": "Danh sách là dãy hộp nối nhau: thêm vào cuối, lấy theo vị trí, xóa, đếm độ dài. Trong Scratch vị trí đầu tiên là 1.",
     "misconception": {
      "wrong": "Phần tử đầu tiên của danh sách ở vị trí 0 trong Scratch.",
      "right": "Scratch đếm từ 1; Python đếm từ 0 — khác biệt cần nhớ khi chuyển ngôn ngữ."
     },
     "apply": "Tạo danh sách 5 món ăn yêu thích và cho mèo đọc từng món.",
     "links": [
      "3.4",
      "3.6",
      "4.5"
     ],
     "slug": "danh-sach",
     "scratch": [
      "khi bấm cờ xanh",
      "xóa tất cả khỏi [thực đơn]",
      "thêm [Phở] vào [thực đơn]",
      "thêm [Bánh mì] vào [thực đơn]",
      "nói (mục (1) của [thực đơn]) trong 2 giây"
     ],
     "python": "thuc_don = ['Phở', 'Bánh mì', 'Cơm tấm']\nprint('Món đầu tiên:', thuc_don[0])\nprint('Số món:', len(thuc_don))",
     "pyout": "Món đầu tiên: Phở\nSố món: 3",
     "exercises": {
      "easy": "Tạo danh sách 4 màu và in màu thứ hai.",
      "medium": "Thêm và xóa phần tử khỏi danh sách.",
      "hard": "Duyệt danh sách in từng phần tử kèm số thứ tự.",
      "deep": "Tìm món ăn trong danh sách và báo vị trí của nó."
     }
    },
    {
     "code": "3.6",
     "title": "Điểm và mạng sống",
     "grades": [
      3,
      4,
      5
     ],
     "model": "varbox",
     "goal": "Quản lí điểm và mạng như hai biến có luật rõ: cộng khi đúng, trừ khi sai, hết mạng thì kết thúc.",
     "situation": "Mạng sống xuống số âm -3 mà trò chơi vẫn chạy, nhân vật bất tử.",
     "predict": {
      "q": "Luật nào làm hệ điểm/mạng hợp lí?",
      "options": [
       "Mạng về 0 thì kết thúc trò chơi; điểm chỉ tăng khi làm đúng",
       "Mạng âm vẫn chơi tiếp cho vui",
       "Điểm tự tăng theo thời gian dù không làm gì"
      ],
      "answer": 0,
      "explain": "Biến trạng thái cần luật biên: chạm ngưỡng thì chuyển trạng thái, không để trôi vô hạn."
     },
     "observe": "Thanh mạng rút dần mỗi lần sai; chạm 0, màn hình kết thúc hiện và điểm cuối được chốt.",
     "explain": "Điểm và mạng là hai biến kể câu chuyện của lượt chơi. Thiết kế luật cho chúng: tăng bao nhiêu, trừ bao nhiêu, ngưỡng nào kết thúc.",
     "misconception": {
      "wrong": "Điểm càng tăng nhanh trò chơi càng hay.",
      "right": "Điểm tăng quá dễ làm mất thử thách; luật điểm phải thưởng đúng kĩ năng."
     },
     "apply": "Thêm hệ 3 mạng vào trò chơi hứng táo của em.",
     "links": [
      "3.5",
      "3.7",
      "4.6"
     ],
     "slug": "diem-va-mang-song",
     "scratch": [
      "khi bấm cờ xanh",
      "đặt [mạng] thành [3]",
      "nếu <táo chạm sàn> thì",
      "  thay đổi [mạng] một lượng (-1)",
      "nếu <(mạng) = [0]> thì",
      "  phát tin [kết thúc]"
     ],
     "python": "mang = 3\nfor lan_sai in range(3):\n    mang -= 1\n    print('Mạng còn lại:', mang)\nprint('Hết mạng - kết thúc trò chơi')",
     "pyout": "Mạng còn lại: 2\nMạng còn lại: 1\nMạng còn lại: 0\nHết mạng - kết thúc trò chơi",
     "exercises": {
      "easy": "Hiển thị điểm và mạng trên sân khấu.",
      "medium": "Trừ mạng khi sai, cộng điểm khi đúng.",
      "hard": "Thưởng thêm mạng khi đạt 50 điểm.",
      "deep": "Thiết kế luật điểm cho trò chơi trắc nghiệm và giải thích."
     }
    },
    {
     "code": "3.7",
     "title": "Đồng hồ bấm giờ",
     "grades": [
      4,
      5
     ],
     "model": "varbox",
     "goal": "Dùng bộ đếm thời gian của Scratch để đo thời gian chơi, giới hạn lượt và tính tốc độ.",
     "situation": "Bạn khoe phá đảo trong 10 giây nhưng không ai kiểm chứng được.",
     "predict": {
      "q": "Cách nào đo đúng thời gian một lượt chơi?",
      "options": [
       "Đếm nhẩm trong đầu rồi ghi lại",
       "Đặt lại đồng hồ khi bắt đầu, đọc giá trị đồng hồ khi kết thúc",
       "Nhìn đồng hồ treo tường của lớp"
      ],
      "answer": 1,
      "explain": "Đồng hồ trong chương trình đo chính xác từ lúc đặt lại đến lúc đọc, không phụ thuộc người đếm."
     },
     "observe": "Bấm bắt đầu: đồng hồ chạy; chạm đích, đồng hồ đóng băng hiện thời gian của em.",
     "explain": "Scratch có đồng hồ bấm giờ tích hợp: đặt lại về 0, đọc giá trị bất cứ lúc nào. Kết hợp biến kỉ lục để lưu thành tích tốt nhất.",
     "misconception": {
      "wrong": "Đồng hồ Scratch là giờ thật ngoài đời.",
      "right": "Nó là bộ đếm giây từ lần đặt lại gần nhất, không phải giờ đồng hồ treo tường."
     },
     "apply": "Đo thời gian bạn bấm mèo 10 lần và ghi kỉ lục.",
     "links": [
      "3.6",
      "3.8",
      "4.7"
     ],
     "slug": "dong-ho-bam-gio",
     "scratch": [
      "khi bấm cờ xanh",
      "đặt lại đồng hồ bấm giờ",
      "đợi đến khi <(số lần bấm) = [10]>",
      "nói (đồng hồ bấm giờ) trong 3 giây"
     ],
     "python": "import time\nbat_dau = time.time()\ntong = sum(range(100000))\nprint('Tổng:', tong)\nprint('Thời gian tính (giây):', round(time.time() - bat_dau, 3))",
     "pyout": "Tổng: 4999950000\nThời gian tính (giây): 0.002",
     "exercises": {
      "easy": "Hiện đồng hồ bấm giờ trên sân khấu.",
      "medium": "Giới hạn 30 giây cho một lượt chơi.",
      "hard": "Lưu kỉ lục thời gian nhanh nhất vào biến.",
      "deep": "Đếm ngược 10 giây rồi kết thúc lượt."
     }
    },
    {
     "code": "3.8",
     "title": "Số ngẫu nhiên",
     "grades": [
      3,
      4,
      5
     ],
     "model": "varbox",
     "goal": "Số ngẫu nhiên tạo bất ngờ có kiểm soát: xúc xắc, vị trí táo rơi, câu hỏi bất kì.",
     "situation": "Táo luôn rơi đúng một chỗ, người chơi đứng yên một chỗ là thắng mãi.",
     "predict": {
      "q": "Cách nào làm táo rơi bất ngờ mà vẫn công bằng?",
      "options": [
       "Táo rơi ngoài sân khấu cho khó đoán",
       "Táo rơi nhanh gấp mười lần",
       "Mỗi quả táo chọn x ngẫu nhiên trong khoảng sân khấu"
      ],
      "answer": 2,
      "explain": "Ngẫu nhiên trong khoảng giới hạn tạo bất ngờ nhưng vẫn chơi được; ngoài khoảng là bất công."
     },
     "observe": "Táo rơi ở các vị trí khác nhau mỗi lần; biểu đồ vị trí cho thấy chúng trải đều khắp sân.",
     "explain": "Máy tính tạo số giả ngẫu nhiên trong khoảng em đặt. Khoảng càng rộng càng bất ngờ; chọn khoảng vừa với sân chơi.",
     "misconception": {
      "wrong": "Số ngẫu nhiên của máy là hoàn toàn không đoán được theo nghĩa tuyệt đối.",
      "right": "Nó là giả ngẫu nhiên đủ tốt cho trò chơi; điều quan trọng là khoảng giá trị em chọn."
     },
     "apply": "Làm xúc xắc điện tử: bấm vào xúc xắc hiện số 1 đến 6.",
     "links": [
      "3.7",
      "3.9",
      "4.8"
     ],
     "slug": "so-ngau-nhien",
     "scratch": [
      "khi bấm vào nhân vật này",
      "đặt [số xúc xắc] thành (số ngẫu nhiên từ (1) đến (6))",
      "chuyển sang trang phục (số xúc xắc)"
     ],
     "python": "import random\nrandom.seed(7)\nfor lan in range(5):\n    print('Xúc xắc:', random.randint(1, 6))",
     "pyout": "Xúc xắc: 3\nXúc xắc: 2\nXúc xắc: 4\nXúc xắc: 6\nXúc xắc: 1",
     "exercises": {
      "easy": "Tung xúc xắc và in kết quả.",
      "medium": "Táo rơi ở x ngẫu nhiên mỗi lần.",
      "hard": "Chọn ngẫu nhiên một bạn trong danh sách lớp.",
      "deep": "Thống kê 60 lần tung xúc xắc xem mặt nào ra nhiều nhất."
     }
    },
    {
     "code": "3.9",
     "title": "Nhập dữ liệu",
     "grades": [
      3,
      4,
      5
     ],
     "model": "varbox",
     "goal": "Chương trình hỏi và nhận câu trả lời từ người dùng, kiểm tra dữ liệu nhập trước khi dùng.",
     "situation": "Bạn nhập tuổi là 'mười' bằng chữ, chương trình tính tuổi bị lỗi và dừng.",
     "predict": {
      "q": "Cách xử lí nào tốt khi người dùng nhập sai kiểu dữ liệu?",
      "options": [
       "Kiểm tra câu trả lời, nếu không phải số thì hỏi lại nhẹ nhàng",
       "Cứ tính tiếp, sai cũng kệ",
       "Đóng chương trình ngay lập tức"
      ],
      "answer": 0,
      "explain": "Kiểm tra đầu vào và hỏi lại giúp chương trình bền bỉ trước lỗi gõ của người dùng."
     },
     "observe": "Nhập chữ vào ô tuổi: chương trình nhắc nhập số; nhập đúng số, chương trình đi tiếp.",
     "explain": "Khối hỏi và đợi lưu câu trả lời vào biến trả lời. Người viết giỏi luôn nghĩ: nếu người dùng nhập trống, nhập chữ, nhập số âm thì sao?",
     "misconception": {
      "wrong": "Người dùng luôn nhập đúng như hướng dẫn.",
      "right": "Người dùng thật hay gõ nhầm; chương trình tốt phải dự phòng các trường hợp nhập sai."
     },
     "apply": "Hỏi tuổi và kiểm tra tuổi nằm trong khoảng 5 đến 15.",
     "links": [
      "3.8",
      "3.10",
      "4.9"
     ],
     "slug": "nhap-du-lieu",
     "scratch": [
      "khi bấm cờ xanh",
      "hỏi [Bạn bao nhiêu tuổi?] và đợi",
      "nếu <<(trả lời) > [4]> và <(trả lời) < [16]>> thì",
      "  nói [Cảm ơn bạn!] trong 2 giây",
      "không thì",
      "  nói [Tuổi chưa hợp lí, thử lại nhé!] trong 2 giây"
     ],
     "python": "tuoi_nhap = '10'\nif tuoi_nhap.isdigit() and 5 <= int(tuoi_nhap) <= 15:\n    print('Tuổi hợp lí:', tuoi_nhap)\nelse:\n    print('Tuổi chưa hợp lí, thử lại nhé!')",
     "pyout": "Tuổi hợp lí: 10",
     "exercises": {
      "easy": "Hỏi tên và chào lại.",
      "medium": "Hỏi tuổi, kiểm tra khoảng hợp lí.",
      "hard": "Hỏi lại đến khi nhập đúng số.",
      "deep": "Thiết kế phiếu hỏi 3 câu có kiểm tra từng câu."
     }
    },
    {
     "code": "3.10",
     "title": "Lưu và khôi phục",
     "grades": [
      4,
      5
     ],
     "model": "varbox",
     "goal": "Lưu trạng thái quan trọng (điểm cao, tiến trình) để lần mở sau khôi phục đúng chỗ đã dừng.",
     "situation": "Tắt máy mở lại, điểm cao nhất của em biến mất, phải chơi lại từ đầu.",
     "predict": {
      "q": "Dữ liệu nào đáng lưu lại giữa các lần chơi?",
      "options": [
       "Vị trí từng quả táo đang rơi",
       "Điểm cao nhất và màn đã mở khóa",
       "Màu bong bóng thoại"
      ],
      "answer": 1,
      "explain": "Lưu thứ người chơi đã gây dựng: kỉ lục và tiến trình; chi tiết thoáng qua không cần giữ."
     },
     "observe": "Đóng trò chơi rồi mở lại: điểm cao và màn đã mở vẫn còn, trò chơi chào em quay lại.",
     "explain": "Biến thường mất khi đóng chương trình. Muốn giữ lâu phải ghi vào nơi lưu trữ: biến đám mây của Scratch, tệp, hoặc bộ nhớ trình duyệt.",
     "misconception": {
      "wrong": "Mọi biến đều tự được lưu khi tắt chương trình.",
      "right": "Chỉ dữ liệu ghi vào nơi lưu trữ mới còn; biến trong bộ nhớ tạm sẽ mất."
     },
     "apply": "Thiết kế nút lưu điểm cao và hiện lại khi mở trò chơi.",
     "links": [
      "3.9",
      "3.1",
      "4.10"
     ],
     "slug": "luu-va-khoi-phuc",
     "scratch": [
      "khi bấm cờ xanh",
      "nếu <(điểm) > (điểm cao)> thì",
      "  đặt [điểm cao] thành (điểm)",
      "nói (kết hợp [Điểm cao nhất: ] (điểm cao)) trong 2 giây"
     ],
     "python": "diem_cao = 85\ndiem_moi = 92\nif diem_moi > diem_cao:\n    diem_cao = diem_moi\nprint('Điểm cao nhất đã lưu:', diem_cao)",
     "pyout": "Điểm cao nhất đã lưu: 92",
     "exercises": {
      "easy": "So sánh điểm mới với điểm cao đã lưu.",
      "medium": "Lưu tên người chơi và chào lại lần sau.",
      "hard": "Lưu màn đã mở khóa, khôi phục khi mở trò chơi.",
      "deep": "Thiết kế dữ liệu lưu cho trò chơi của em: giữ gì, bỏ gì, vì sao?"
     }
    }
   ]
  },
  {
   "id": 4,
   "name": "Điều kiện",
   "tag": "Máy biết lựa chọn",
   "color": "#f43f5e",
   "status": "sau",
   "desc": "Điều kiện cho chương trình khả năng quyết định: nếu thế này thì làm kia. Đây là nơi chương trình bắt đầu thông minh.",
   "slug": "dieu-kien",
   "nodes": [
    {
     "code": "4.1",
     "title": "Nếu thì",
     "grades": [
      3,
      4,
      5
     ],
     "model": "branch",
     "goal": "Khối nếu-thì chạy lệnh bên trong chỉ khi điều kiện đúng; sai thì bỏ qua.",
     "situation": "Mèo kêu meo liên tục dù không ai chạm vào nó.",
     "predict": {
      "q": "Muốn mèo chỉ kêu khi bị chạm, cấu trúc nào đúng?",
      "options": [
       "Phát tiếng kêu mãi mãi không điều kiện",
       "Kêu một lần lúc bắt đầu rồi thôi",
       "Liên tục kiểm tra: nếu đang chạm con trỏ chuột thì phát tiếng kêu"
      ],
      "answer": 2,
      "explain": "Điều kiện là cổng gác: đúng mới cho lệnh bên trong chạy."
     },
     "observe": "Đưa chuột chạm mèo: cổng điều kiện mở, tiếng kêu vang; rời chuột, cổng đóng.",
     "explain": "Nếu-thì gồm câu hỏi đúng/sai và khối lệnh bên trong. Đặt trong vòng lặp liên tục để chương trình luôn canh điều kiện.",
     "misconception": {
      "wrong": "Khối nếu tự kiểm tra liên tục dù không có vòng lặp.",
      "right": "Nếu chỉ kiểm tra một lần khi chương trình chạy tới nó; muốn canh liên tục phải đặt trong vòng lặp."
     },
     "apply": "Đèn bật sáng khi nhân vật chạm công tắc.",
     "links": [
      "4.10",
      "4.2",
      "5.1"
     ],
     "slug": "neu-thi",
     "scratch": [
      "khi bấm cờ xanh",
      "liên tục",
      "  nếu <đang chạm [Con trỏ chuột]?> thì",
      "    phát âm thanh [Meo]"
     ],
     "python": "cham_chuot = True\nif cham_chuot:\n    print('Mèo!')\nprint('Chương trình tiếp tục')",
     "pyout": "Mèo!\nChương trình tiếp tục",
     "exercises": {
      "easy": "Mèo nói khi chạm cạnh sân khấu.",
      "medium": "Cộng điểm nếu trả lời đúng.",
      "hard": "Đèn đổi màu nếu trời tối.",
      "deep": "Tìm lỗi: khối nếu không nằm trong vòng lặp nên chỉ chạy một lần."
     }
    },
    {
     "code": "4.2",
     "title": "Nếu – không thì",
     "grades": [
      3,
      4,
      5
     ],
     "model": "branch",
     "goal": "Nếu-không-thì chia hai đường: đúng làm việc này, sai làm việc kia, không đường nào bị bỏ trống.",
     "situation": "Trả lời sai câu hỏi mà chương trình im lặng, người chơi không biết mình sai.",
     "predict": {
      "q": "Cấu trúc nào phản hồi được cả hai trường hợp đúng và sai?",
      "options": [
       "Nếu đáp án đúng thì khen và cộng điểm, không thì báo sai và cho thử lại",
       "Chỉ khen khi đúng, sai thì không làm gì",
       "Khen cả khi sai cho người chơi vui"
      ],
      "answer": 0,
      "explain": "Hai nhánh phủ hết hai khả năng, người chơi luôn nhận được phản hồi rõ ràng."
     },
     "observe": "Chọn đáp án: nhánh đúng sáng xanh hoặc nhánh sai sáng đỏ, chương trình đi đúng một đường.",
     "explain": "Nếu-không-thì đảm bảo đúng một trong hai nhánh chạy. Dùng khi cả hai trường hợp đều cần hành động.",
     "misconception": {
      "wrong": "Cả hai nhánh của nếu-không-thì đều chạy lần lượt.",
      "right": "Chỉ một nhánh chạy tùy điều kiện; nhánh còn lại bị bỏ qua hoàn toàn."
     },
     "apply": "Xếp loại đạt/chưa đạt theo điểm với phản hồi hai nhánh.",
     "links": [
      "4.1",
      "4.3",
      "5.2"
     ],
     "slug": "neu-khong-thi",
     "scratch": [
      "khi bấm cờ xanh",
      "nếu <(điểm) >= [5]> thì",
      "  nói [Đạt rồi!] trong 2 giây",
      "không thì",
      "  nói [Cố gắng thêm nhé!] trong 2 giây"
     ],
     "python": "diem = 4\nif diem >= 5:\n    print('Đạt rồi!')\nelse:\n    print('Cố gắng thêm nhé!')",
     "pyout": "Cố gắng thêm nhé!",
     "exercises": {
      "easy": "Báo chẵn/lẻ cho một số.",
      "medium": "Khen hoặc động viên tùy điểm số.",
      "hard": "Đèn xanh nếu đủ điểm qua màn, đỏ nếu chưa.",
      "deep": "Vẽ sơ đồ hai nhánh cho trò đoán số lớn/nhỏ."
     }
    },
    {
     "code": "4.3",
     "title": "So sánh",
     "grades": [
      3,
      4,
      5
     ],
     "model": "branch",
     "goal": "Ba phép so sánh lớn hơn, nhỏ hơn, bằng nhau là câu hỏi cơ bản của mọi điều kiện.",
     "situation": "Trò chơi báo thắng khi điểm bằng 10, nhưng người chơi đạt 12 điểm mà vẫn chưa thắng.",
     "predict": {
      "q": "Điều kiện thắng nào đúng khi cần đạt ít nhất 10 điểm?",
      "options": [
       "Điểm bằng đúng 10",
       "Điểm lớn hơn hoặc bằng 10",
       "Điểm nhỏ hơn 10"
      ],
      "answer": 1,
      "explain": "'Ít nhất' nghĩa là bằng hoặc hơn; dùng bằng đúng sẽ bỏ sót người vượt mốc."
     },
     "observe": "Thanh điểm chạy qua mốc 10: điều kiện lớn hơn hoặc bằng bật sáng và giữ sáng.",
     "explain": "So sánh cho kết quả đúng/sai. Chọn đúng phép so sánh theo lời bài toán: 'ít nhất' là >=, 'nhiều nhất' là <=, 'hơn' là > nghiêm ngặt.",
     "misconception": {
      "wrong": "Bằng nhau là phép so sánh an toàn nhất cho mọi mốc.",
      "right": "Bằng đúng rất dễ bị nhảy qua khi giá trị tăng theo bước lớn; mốc ngưỡng nên dùng >= hoặc <=."
     },
     "apply": "Kiểm tra đủ tuổi xem phim: từ 13 tuổi trở lên.",
     "links": [
      "4.2",
      "4.4",
      "5.3"
     ],
     "slug": "so-sanh",
     "scratch": [
      "khi bấm cờ xanh",
      "nếu <(điểm) >= [10]> thì",
      "  nói [Thắng rồi!] trong 2 giây"
     ],
     "python": "diem = 12\nif diem >= 10:\n    print('Thắng rồi!')\nelse:\n    print('Chưa đủ điểm')",
     "pyout": "Thắng rồi!",
     "exercises": {
      "easy": "So sánh hai số và in số lớn hơn.",
      "medium": "Kiểm tra điểm đạt mốc 50 trở lên.",
      "hard": "Phân biệt > và >= bằng ví dụ điểm bằng đúng mốc.",
      "deep": "Thiết kế ba mốc huy chương đồng, bạc, vàng theo điểm."
     }
    },
    {
     "code": "4.4",
     "title": "Và – hoặc – không",
     "grades": [
      4,
      5
     ],
     "model": "branch",
     "goal": "Kết hợp điều kiện bằng và (cả hai đúng), hoặc (một đúng), không (đảo ngược).",
     "situation": "Cửa kho báu mở khi chỉ cần một trong hai chìa, ai cũng vào lấy hết vàng.",
     "predict": {
      "q": "Muốn cửa chỉ mở khi có cả chìa vàng và chìa bạc, dùng phép nào?",
      "options": [
       "Chìa vàng HOẶC chìa bạc",
       "KHÔNG chìa vàng",
       "Chìa vàng VÀ chìa bạc"
      ],
      "answer": 2,
      "explain": "'Và' đòi cả hai cùng đúng; 'hoặc' chỉ cần một, quá dễ cho cửa kho báu."
     },
     "observe": "Hai ổ khóa trên cửa: chỉ khi cả hai chìa cùng cắm, cửa mới mở; thử từng tổ hợp xem kết quả.",
     "explain": "Ba phép logic xây mọi điều kiện phức tạp: và chặt chẽ, hoặc linh hoạt, không đảo ngược. Bảng đúng/sai giúp kiểm tra từng tổ hợp.",
     "misconception": {
      "wrong": "'Hoặc' trong lập trình nghĩa là chỉ một trong hai, không được cả hai.",
      "right": "Hoặc trong lập trình gồm cả trường hợp cả hai cùng đúng; khác cách nói hằng ngày."
     },
     "apply": "Điều kiện qua màn: điểm từ 50 và còn ít nhất 1 mạng.",
     "links": [
      "4.3",
      "4.5",
      "5.4"
     ],
     "slug": "va-hoac-khong",
     "scratch": [
      "khi bấm cờ xanh",
      "nếu <<(điểm) >= [50]> và <(mạng) > [0]>> thì",
      "  nói [Qua màn!] trong 2 giây"
     ],
     "python": "diem = 65\nmang = 2\nif diem >= 50 and mang > 0:\n    print('Qua màn!')\nelse:\n    print('Chưa qua màn')",
     "pyout": "Qua màn!",
     "exercises": {
      "easy": "Kiểm tra số vừa chẵn vừa lớn hơn 10.",
      "medium": "Điều kiện giảm giá: học sinh hoặc người cao tuổi.",
      "hard": "Đảo ngược điều kiện bằng không.",
      "deep": "Lập bảng đúng/sai cho phép và với hai điều kiện."
     }
    },
    {
     "code": "4.5",
     "title": "Điều kiện lồng nhau",
     "grades": [
      4,
      5
     ],
     "model": "branch",
     "goal": "Đặt nếu bên trong nếu để xét nhiều tầng quyết định theo thứ tự ưu tiên.",
     "situation": "Xếp loại học lực: điểm 9 mà chương trình báo 'Trung bình' vì xét điều kiện sai thứ tự.",
     "predict": {
      "q": "Thứ tự xét nào đúng để xếp loại Giỏi, Khá, Trung bình?",
      "options": [
       "Xét Giỏi trước (từ 9), rồi Khá (từ 7), còn lại Trung bình",
       "Xét Trung bình trước (từ 5), rồi Khá, rồi Giỏi",
       "Xét theo thứ tự nào cũng cho kết quả như nhau"
      ],
      "answer": 0,
      "explain": "Điều kiện rộng xét trước sẽ nuốt mất trường hợp hẹp; phải xét từ cao xuống thấp."
     },
     "observe": "Điểm 9 chạy qua các cổng: cổng Giỏi mở trước nên dừng đúng loại; đổi thứ tự, cổng Trung bình nuốt mất.",
     "explain": "Lồng điều kiện tạo cây quyết định nhiều tầng. Nguyên tắc: xét trường hợp đặc biệt, ngưỡng cao trước, trường hợp chung sau.",
     "misconception": {
      "wrong": "Thứ tự các nhánh không ảnh hưởng kết quả.",
      "right": "Nhánh đầu tiên đúng sẽ chạy và các nhánh sau bị bỏ; thứ tự quyết định kết quả."
     },
     "apply": "Xếp loại 4 mức theo điểm bằng điều kiện lồng nhau.",
     "links": [
      "4.4",
      "4.6",
      "5.5"
     ],
     "slug": "dieu-kien-long-nhau",
     "scratch": [
      "khi bấm cờ xanh",
      "nếu <(điểm) >= [9]> thì",
      "  nói [Giỏi] trong 2 giây",
      "không thì",
      "  nếu <(điểm) >= [7]> thì",
      "    nói [Khá] trong 2 giây",
      "  không thì",
      "    nói [Trung bình] trong 2 giây"
     ],
     "python": "diem = 9\nif diem >= 9:\n    print('Giỏi')\nelif diem >= 7:\n    print('Khá')\nelse:\n    print('Trung bình')",
     "pyout": "Giỏi",
     "exercises": {
      "easy": "Xếp loại ba mức theo điểm.",
      "medium": "Giá vé theo độ tuổi ba nhóm.",
      "hard": "Tìm lỗi thứ tự nhánh trong đoạn chương trình cho sẵn.",
      "deep": "Thiết kế cây quyết định chọn trang phục theo thời tiết."
     }
    },
    {
     "code": "4.6",
     "title": "Cảm biến",
     "grades": [
      4,
      5
     ],
     "model": "branch",
     "goal": "Đọc dữ liệu cảm biến (chuột, phím, âm lượng, video) làm điều kiện cho chương trình phản ứng với thế giới thật.",
     "situation": "Em vỗ tay thật to mà nhân vật không nhảy như quảng cáo của bạn.",
     "predict": {
      "q": "Điều kiện nào làm nhân vật nhảy khi em vỗ tay?",
      "options": [
       "Nếu nhân vật đang hiện thì nhảy",
       "Nếu âm lượng lớn hơn ngưỡng thì nhảy",
       "Nếu điểm bằng 0 thì nhảy"
      ],
      "answer": 1,
      "explain": "Cảm biến âm lượng biến tiếng vỗ tay thành con số; vượt ngưỡng là sự kiện nhảy."
     },
     "observe": "Vỗ tay vào micro: thanh âm lượng vọt lên, vượt vạch ngưỡng thì nhân vật bật nhảy.",
     "explain": "Cảm biến là giác quan của chương trình: chuột, phím, âm lượng, chuyển động video. Mỗi cảm biến cho một con số hoặc trạng thái để đặt điều kiện.",
     "misconception": {
      "wrong": "Máy tính tự hiểu tiếng vỗ tay nghĩa là nhảy.",
      "right": "Máy chỉ thấy con số âm lượng; người viết phải đặt ngưỡng và gắn hành động vào đó."
     },
     "apply": "Điều khiển nhân vật bằng tiếng vỗ tay qua cảm biến âm lượng.",
     "links": [
      "4.5",
      "4.7",
      "5.6"
     ],
     "slug": "cam-bien",
     "scratch": [
      "khi bấm cờ xanh",
      "liên tục",
      "  nếu <(âm lượng) > [30]> thì",
      "    thay đổi y một lượng (40)",
      "    đợi (0.3) giây",
      "    thay đổi y một lượng (-40)"
     ],
     "python": "am_luong = 45\nnguong = 30\nif am_luong > nguong:\n    print('Nhân vật nhảy!')\nelse:\n    print('Yên tĩnh')",
     "pyout": "Nhân vật nhảy!",
     "exercises": {
      "easy": "Hiện giá trị âm lượng trên sân khấu.",
      "medium": "Nhân vật nhảy khi vỗ tay.",
      "hard": "Chỉnh ngưỡng để tiếng nói thường không kích hoạt nhảy.",
      "deep": "Thiết kế trò chơi điều khiển bằng cảm biến video."
     }
    },
    {
     "code": "4.7",
     "title": "Chạm màu",
     "grades": [
      4,
      5
     ],
     "model": "branch",
     "goal": "Dùng chạm màu để làm đường biên, vùng đích, chướng ngại trong mê cung và trò chơi đua.",
     "situation": "Xe đua chạy xuyên qua vạch đích màu đỏ mà không tính thắng.",
     "predict": {
      "q": "Điều kiện nào nhận biết xe đã chạm vạch đích màu đỏ?",
      "options": [
       "Nếu xe đang hiện thì báo thắng",
       "Nếu điểm lớn hơn 0 thì báo thắng",
       "Nếu đang chạm màu đỏ thì báo thắng"
      ],
      "answer": 2,
      "explain": "Chạm màu biến màu vẽ trên phông nền thành cảm biến: chạm đúng màu đích là thắng."
     },
     "observe": "Xe lăn tới vạch đỏ: cảm biến màu bật sáng, đồng hồ dừng, bảng thắng hiện.",
     "explain": "Chạm màu mạnh cho mê cung: tường một màu, đích một màu, vùng nguy hiểm một màu. Cần chọn màu tách bạch, tránh màu trùng với nhân vật.",
     "misconception": {
      "wrong": "Màu nào cũng dùng làm tường được, kể cả màu giống nhân vật.",
      "right": "Nhân vật chứa màu tường sẽ tự chạm chính mình và kẹt cứng; màu cảm biến phải riêng biệt."
     },
     "apply": "Làm mê cung: chạm tường đen thì quay về điểm xuất phát.",
     "links": [
      "4.6",
      "4.8",
      "5.7"
     ],
     "slug": "cham-mau",
     "scratch": [
      "khi bấm cờ xanh",
      "liên tục",
      "  nếu <đang chạm màu [#000000]?> thì",
      "    đi tới x: (-200) y: (150)",
      "  nếu <đang chạm màu [#ff0000]?> thì",
      "    nói [Về đích!] trong 2 giây"
     ],
     "python": "mau_cham = 'đỏ'\nif mau_cham == 'đỏ':\n    print('Về đích!')\nelif mau_cham == 'đen':\n    print('Chạm tường, quay về xuất phát')",
     "pyout": "Về đích!",
     "exercises": {
      "easy": "Nhân vật dừng khi chạm màu tường.",
      "medium": "Đích màu đỏ báo thắng, vùng xanh cộng điểm.",
      "hard": "Chọn bảng màu cảm biến không trùng màu nhân vật.",
      "deep": "Thiết kế mê cung ba màu: tường, đích, bẫy."
     }
    },
    {
     "code": "4.8",
     "title": "Giới hạn biên",
     "grades": [
      4,
      5
     ],
     "model": "branch",
     "goal": "Kẹp giá trị trong khoảng cho phép: nhân vật không ra khỏi sân, điểm không âm, tốc độ không quá nhanh.",
     "situation": "Giữ phím phải một lúc, mèo chạy mất hút khỏi sân khấu không quay lại được.",
     "predict": {
      "q": "Cách nào giữ mèo luôn trong sân khấu?",
      "options": [
       "Sau mỗi lần di chuyển, nếu x vượt 220 thì đặt x về 220",
       "Cấm người chơi giữ phím lâu",
       "Thu nhỏ mèo lại cho khó ra ngoài"
      ],
      "answer": 0,
      "explain": "Kẹp biên sau mỗi bước đi giữ nhân vật trong vùng chơi mà vẫn điều khiển mượt."
     },
     "observe": "Mèo chạy tới mép phải thì dừng khựng ở biên; kéo thanh giới hạn thấy vùng an toàn co giãn.",
     "explain": "Kẹp giá trị là kĩ thuật dùng khắp nơi: vị trí trong sân, âm lượng 0–100, điểm không âm. Công thức: nhỏ hơn min thì lấy min, lớn hơn max thì lấy max.",
     "misconception": {
      "wrong": "Nhân vật tự biết biên sân khấu và dừng lại.",
      "right": "Scratch chỉ có khối bật lại ở cạnh cho di chuyển thẳng; điều khiển bằng phím phải tự kẹp biên."
     },
     "apply": "Kẹp nhân vật trong sân khấu khi điều khiển bằng phím.",
     "links": [
      "4.7",
      "4.9",
      "5.8"
     ],
     "slug": "gioi-han-bien",
     "scratch": [
      "khi bấm cờ xanh",
      "liên tục",
      "  thay đổi x một lượng (5)",
      "  nếu <(vị trí x) > [220]> thì",
      "    đặt x thành (220)"
     ],
     "python": "x = 235\nx = max(-220, min(220, x))\nprint('x sau khi kẹp biên:', x)",
     "pyout": "x sau khi kẹp biên: 220",
     "exercises": {
      "easy": "Kẹp điểm không xuống dưới 0.",
      "medium": "Giữ nhân vật trong bốn biên sân khấu.",
      "hard": "Kẹp âm lượng trong khoảng 0 đến 100.",
      "deep": "Giải thích hàm kẹp giá trị dùng cho ba tình huống khác nhau."
     }
    },
    {
     "code": "4.9",
     "title": "Máy trạng thái",
     "grades": [
      5
     ],
     "model": "branch",
     "goal": "Chương trình có các trạng thái rõ ràng (chờ, chơi, thắng, thua) và chỉ chuyển trạng thái khi có sự kiện đúng.",
     "situation": "Trò chơi vừa báo thắng vừa báo thua cùng lúc, nhân vật vẫn chạy khi đã hết mạng.",
     "predict": {
      "q": "Cách tổ chức nào tránh được các mâu thuẫn trạng thái này?",
      "options": [
       "Thêm nhiều biến đúng/sai chồng chéo nhau",
       "Một biến trạng thái duy nhất: chờ/chơi/thắng/thua, mỗi sự kiện chỉ chuyển một trạng thái",
       "Để mọi kịch bản chạy tự do không quản lí"
      ],
      "answer": 1,
      "explain": "Một biến trạng thái duy nhất đảm bảo chương trình ở đúng một trạng thái tại một thời điểm."
     },
     "observe": "Sơ đồ bốn trạng thái sáng theo trò chơi: chờ, chơi, thắng; mũi tên chuyển trạng thái ghi rõ sự kiện.",
     "explain": "Máy trạng thái là cách nghĩ của trò chơi chuyên nghiệp: liệt kê trạng thái, sự kiện chuyển, hành động mỗi trạng thái. Hết rối khi trò chơi lớn dần.",
     "misconception": {
      "wrong": "Càng nhiều biến đúng/sai càng dễ quản lí trò chơi.",
      "right": "Nhiều công tắc chồng chéo tạo tổ hợp vô lí như vừa thắng vừa thua; một biến trạng thái gọn hơn."
     },
     "apply": "Vẽ máy trạng thái cho trò chơi của em với ít nhất ba trạng thái.",
     "links": [
      "4.8",
      "4.10",
      "5.9"
     ],
     "slug": "may-trang-thai",
     "scratch": [
      "khi bấm cờ xanh",
      "đặt [trạng thái] thành [chờ]",
      "khi nhận tin [bắt đầu]",
      "đặt [trạng thái] thành [đang chơi]",
      "khi nhận tin [thắng]",
      "đặt [trạng thái] thành [thắng]"
     ],
     "python": "trang_thai = 'cho'\nsu_kien = ['bat dau', 'thắng']\nfor sk in su_kien:\n    if sk == 'bat dau':\n        trang_thai = 'đang chơi'\n    elif sk == 'thắng':\n        trang_thai = 'thắng'\n    print('Trạng thái:', trang_thai)",
     "pyout": "Trạng thái: đang chơi\nTrạng thái: thắng",
     "exercises": {
      "easy": "Liệt kê trạng thái của đèn giao thông.",
      "medium": "Chuyển trạng thái trò chơi bằng biến duy nhất.",
      "hard": "Vẽ sơ đồ trạng thái cho máy bán nước.",
      "deep": "Tìm tổ hợp vô lí trong hệ nhiều công tắc và sửa bằng máy trạng thái."
     }
    },
    {
     "code": "4.10",
     "title": "Cây quyết định",
     "grades": [
      4,
      5
     ],
     "model": "branch",
     "goal": "Chuỗi câu hỏi đúng/sai dẫn tới kết luận: trò đoán vật, chẩn đoán lỗi, gợi ý chọn môn học.",
     "situation": "Trò đoán con vật hỏi 20 câu vẫn chưa ra đáp án, bạn chơi bỏ cuộc giữa chừng.",
     "predict": {
      "q": "Cách hỏi nào đoán nhanh nhất trong trò 20 câu hỏi?",
      "options": [
       "Hỏi lần lượt từng con vật một",
       "Hỏi câu khó nhất trước cho oách",
       "Hỏi câu chia đôi khả năng: nó có bốn chân không, rồi thu hẹp dần"
      ],
      "answer": 2,
      "explain": "Mỗi câu hỏi chia đôi tập khả năng giúp số ứng viên giảm một nửa sau mỗi câu."
     },
     "observe": "Cây quyết định hiện rõ: mỗi câu trả lời đi một nhánh, số con vật còn lại giảm dần tới một.",
     "explain": "Cây quyết định là điều kiện lồng nhau có tổ chức: mỗi nút một câu hỏi, mỗi lá một kết luận. Hỏi khéo thì cây thấp, đoán nhanh.",
     "misconception": {
      "wrong": "Hỏi nhiều câu thì chắc chắn đoán đúng nhanh hơn.",
      "right": "Số câu không quan trọng bằng chất lượng câu hỏi; câu chia đôi tốt hơn mười câu mò mẫm."
     },
     "apply": "Làm cây quyết định đoán 4 loại quả bằng 2 câu hỏi.",
     "links": [
      "4.9",
      "4.1",
      "5.10"
     ],
     "slug": "cay-quyet-dinh",
     "scratch": [
      "khi bấm cờ xanh",
      "hỏi [Quả có màu đỏ không?] và đợi",
      "nếu <(trả lời) = [có]> thì",
      "  nói [Đó là táo hoặc dâu!] trong 2 giây",
      "không thì",
      "  nói [Đó là chuối hoặc cam!] trong 2 giây"
     ],
     "python": "mau_do = True\nco_hat_lon = False\nif mau_do and not co_hat_lon:\n    print('Đó là dâu tây!')\nelif mau_do:\n    print('Đó là táo!')\nelse:\n    print('Đó là chuối hoặc cam!')",
     "pyout": "Đó là dâu tây!",
     "exercises": {
      "easy": "Cây quyết định chọn trang phục theo trời mưa/nắng.",
      "medium": "Đoán 4 con vật bằng 2 câu hỏi chia đôi.",
      "hard": "Thêm tầng câu hỏi thứ ba cho 8 khả năng.",
      "deep": "Giải thích vì sao câu hỏi chia đôi đoán nhanh nhất."
     }
    }
   ]
  },
  {
   "id": 5,
   "name": "Vòng lặp",
   "tag": "Máy làm việc không biết mệt",
   "color": "#8b5cf6",
   "status": "sau",
   "desc": "Vòng lặp biến vài lệnh thành nghìn lần thực hiện: vẽ hoa văn, chuyển động, đếm và xử lí cả danh sách.",
   "slug": "vong-lap",
   "nodes": [
    {
     "code": "5.1",
     "title": "Lặp số lần",
     "grades": [
      3,
      4,
      5
     ],
     "model": "loop",
     "goal": "Khối lặp lại N lần thực hiện khối lệnh bên trong đúng N lần rồi đi tiếp.",
     "situation": "Vẽ cầu thang 10 bậc, em kéo thả 10 khối di chuyển giống hệt nhau.",
     "predict": {
      "q": "Cách nào vẽ 10 bậc cầu thang gọn nhất?",
      "options": [
       "Lặp lại 10 lần: di chuyển và đóng dấu một bậc",
       "Kéo 10 bộ khối giống nhau xếp chồng",
       "Vẽ một bậc thật to thay cho 10 bậc"
      ],
      "answer": 0,
      "explain": "Phần giống nhau lặp lại là việc của vòng lặp: viết một lần, máy làm đủ số lần."
     },
     "observe": "Bộ đếm vòng lặp chạy 1 đến 10, mỗi lượt một bậc thang hiện ra đều tăm tắp.",
     "explain": "Lặp số lần dùng khi biết trước số lượt. Bên trong vòng lặp đặt đúng phần việc lặp lại; phần khác nhau mỗi lượt xử lí bằng biến.",
     "misconception": {
      "wrong": "Vòng lặp chỉ dùng được khi lặp vô hạn.",
      "right": "Lặp số lần xác định là dạng cơ bản nhất: biết trước bao nhiêu lượt thì dùng nó."
     },
     "apply": "Vẽ hàng 8 ngôi sao bằng một vòng lặp.",
     "links": [
      "5.10",
      "5.2",
      "6.1"
     ],
     "slug": "lap-so-lan",
     "scratch": [
      "khi bấm cờ xanh",
      "lặp lại (8) lần",
      "  đóng dấu",
      "  thay đổi x một lượng (50)"
     ],
     "python": "for i in range(8):\n    print('Ngôi sao thứ', i + 1, 'ở x =', i * 50)",
     "pyout": "Ngôi sao thứ 1 ở x = 0\nNgôi sao thứ 2 ở x = 50\nNgôi sao thứ 3 ở x = 100\nNgôi sao thứ 4 ở x = 150\nNgôi sao thứ 5 ở x = 200\nNgôi sao thứ 6 ở x = 250\nNgôi sao thứ 7 ở x = 300\nNgôi sao thứ 8 ở x = 350",
     "exercises": {
      "easy": "Lặp lại 5 lần câu chào.",
      "medium": "Vẽ 6 chấm tròn cách đều nhau.",
      "hard": "Đếm từ 1 đến 10 bằng vòng lặp.",
      "deep": "So sánh độ dài chương trình có và không có vòng lặp."
     }
    },
    {
     "code": "5.2",
     "title": "Lặp mãi mãi",
     "grades": [
      3,
      4,
      5
     ],
     "model": "loop",
     "goal": "Vòng lặp liên tục giữ chương trình luôn canh sự kiện: điều khiển, va chạm, hoạt hình nền.",
     "situation": "Nhân vật chỉ kiểm tra va chạm một lần lúc đầu rồi đứng im, táo rơi xuyên qua.",
     "predict": {
      "q": "Cấu trúc nào giúp chương trình luôn canh va chạm suốt trò chơi?",
      "options": [
       "Một khối nếu duy nhất ở đầu chương trình",
       "Vòng lặp liên tục chứa khối kiểm tra va chạm",
       "Đợi 100 giây rồi kiểm tra một lần"
      ],
      "answer": 1,
      "explain": "Trò chơi sống nhờ vòng lặp liên tục: mỗi vòng kiểm tra phím, va chạm, cập nhật màn hình."
     },
     "observe": "Vòng lặp quay không nghỉ, đèn kiểm tra nhấp nháy mỗi vòng; tắt vòng lặp, trò chơi đóng băng.",
     "explain": "Liên tục là nhịp tim của trò chơi. Bên trong đặt mọi việc cần canh: phím bấm, chạm, đổi trang phục. Nhớ điều kiện dừng khi cần kết thúc.",
     "misconception": {
      "wrong": "Vòng lặp mãi mãi làm hỏng máy tính.",
      "right": "Vòng lặp liên tục là bình thường trong trò chơi; chỉ nguy hiểm khi không có cách dừng và chiếm hết sức máy."
     },
     "apply": "Cho nhân vật liên tục đuổi theo con trỏ chuột.",
     "links": [
      "5.1",
      "5.3",
      "6.2"
     ],
     "slug": "lap-mai-mai",
     "scratch": [
      "khi bấm cờ xanh",
      "liên tục",
      "  hướng về phía [con trỏ chuột]",
      "  di chuyển 2 bước"
     ],
     "python": "x = 0\nfor vong in range(5):\n    x += 2\n    print('Vong', vong + 1, '- x =', x)",
     "pyout": "Vong 1 - x = 2\nVong 2 - x = 4\nVong 3 - x = 6\nVong 4 - x = 8\nVong 5 - x = 10",
     "exercises": {
      "easy": "Nhân vật nhấp nháy liên tục.",
      "medium": "Canh phím bấm trong vòng lặp liên tục.",
      "hard": "Thêm điều kiện dừng cho vòng lặp liên tục.",
      "deep": "Giải thích vòng lặp liên tục là nhịp tim của trò chơi."
     }
    },
    {
     "code": "5.3",
     "title": "Lặp đến khi",
     "grades": [
      4,
      5
     ],
     "model": "loop",
     "goal": "Lặp lại cho đến khi điều kiện đúng thì dừng: dùng khi chưa biết trước số lượt.",
     "situation": "Trò đoán số: bạn đoán mãi chưa trúng mà chương trình đã kết thúc sau 3 lượt cố định.",
     "predict": {
      "q": "Cấu trúc nào hợp với trò đoán đến khi trúng?",
      "options": [
       "Lặp lại đúng 3 lần rồi dừng bất kể",
       "Lặp mãi mãi không điều kiện dừng",
       "Lặp lại cho đến khi đoán đúng số bí mật"
      ],
      "answer": 2,
      "explain": "Chưa biết trước số lượt thì lặp theo điều kiện: trúng mới dừng."
     },
     "observe": "Mỗi lượt đoán sai, vòng lặp quay tiếp; đoán trúng, cổng điều kiện mở và vòng lặp dừng.",
     "explain": "Ba dạng lặp: biết số lượt dùng lặp N lần, không biết dùng lặp đến khi, canh sự kiện dùng liên tục. Chọn dạng theo bài toán.",
     "misconception": {
      "wrong": "Lặp đến khi và lặp mãi mãi là một.",
      "right": "Lặp đến khi có điều kiện dừng rõ ràng; lặp mãi mãi chỉ dừng khi có lệnh dừng riêng."
     },
     "apply": "Đếm ngược đến khi chạm 0 thì báo hết giờ.",
     "links": [
      "5.2",
      "5.4",
      "6.3"
     ],
     "slug": "lap-den-khi",
     "scratch": [
      "khi bấm cờ xanh",
      "đặt [số bí mật] thành (số ngẫu nhiên từ (1) đến (10))",
      "lặp lại cho đến khi <(trả lời) = (số bí mật)>",
      "  hỏi [Đoán số từ 1 đến 10?] và đợi",
      "nói [Đúng rồi!] trong 2 giây"
     ],
     "python": "so_bi_mat = 7\ndoan = 0\nlan = 0\nwhile doan != so_bi_mat:\n    lan += 1\n    doan = lan * 2 + 1\n    print('Lan', lan, 'đoán', doan)\nprint('Đúng rồi sau', lan, 'lần!')",
     "pyout": "Lan 1 đoán 3\nLan 2 đoán 5\nLan 3 đoán 7\nĐúng rồi sau 3 lần!",
     "exercises": {
      "easy": "Lặp hỏi đến khi trả lời đúng.",
      "medium": "Đếm tăng đến khi đạt 100.",
      "hard": "Nhân vật đi đến khi chạm tường.",
      "deep": "Phân biệt ba dạng vòng lặp bằng ví dụ của em."
     }
    },
    {
     "code": "5.4",
     "title": "Biến đếm",
     "grades": [
      4,
      5
     ],
     "model": "loop",
     "goal": "Biến đếm tăng mỗi vòng lặp để biết đang ở lượt thứ mấy và dùng số đếm trong tính toán.",
     "situation": "In bảng cửu chương 7, chương trình in toàn số 7 giống nhau mười lần.",
     "predict": {
      "q": "Cách nào in đúng 7, 14, 21 đến 70?",
      "options": [
       "Biến đếm chạy 1 đến 10, mỗi vòng in 7 nhân biến đếm",
       "In số 7 mười lần rồi sửa tay",
       "Cộng 7 vào chính nó một lần duy nhất"
      ],
      "answer": 0,
      "explain": "Biến đếm cho mỗi vòng một số thứ tự khác nhau để tính kết quả khác nhau."
     },
     "observe": "Biến đếm nhích từng nấc 1, 2, 3; cạnh nó tích 7 nhân đếm hiện ra thành bảng cửu chương.",
     "explain": "Vòng lặp cộng biến đếm là cặp bài trùng: đếm lượt, đánh số, tính dãy số. Trong Python, for với range cho sẵn biến đếm.",
     "misconception": {
      "wrong": "Biến đếm tự tăng mà không cần lệnh.",
      "right": "Trong Scratch phải tự tăng biến đếm trong vòng lặp; quên tăng là vòng lặp đứng yên một giá trị."
     },
     "apply": "In bảng cửu chương 6 bằng biến đếm.",
     "links": [
      "5.3",
      "5.5",
      "6.4"
     ],
     "slug": "bien-dem",
     "scratch": [
      "khi bấm cờ xanh",
      "đặt [đếm] thành [1]",
      "lặp lại (10) lần",
      "  nói ((6) * (đếm)) trong 1 giây",
      "  thay đổi [đếm] một lượng (1)"
     ],
     "python": "for dem in range(1, 11):\n    print('6 x', dem, '=', 6 * dem)",
     "pyout": "6 x 1 = 6\n6 x 2 = 12\n6 x 3 = 18\n6 x 4 = 24\n6 x 5 = 30\n6 x 6 = 36\n6 x 7 = 42\n6 x 8 = 48\n6 x 9 = 54\n6 x 10 = 60",
     "exercises": {
      "easy": "Đếm từ 1 đến 20 bằng biến đếm.",
      "medium": "Tính tổng 1 đến 10 bằng biến đếm và biến tổng.",
      "hard": "In số chẵn từ 2 đến 20.",
      "deep": "Tìm lỗi quên tăng biến đếm trong chương trình cho sẵn."
     }
    },
    {
     "code": "5.5",
     "title": "Vòng lặp lồng nhau",
     "grades": [
      4,
      5
     ],
     "model": "loop",
     "goal": "Vòng lặp trong vòng lặp tạo lưới, bảng và hoa văn hai chiều: vòng ngoài chạy một lượt, vòng trong chạy hết.",
     "situation": "Vẽ lưới 5x5 chấm, em viết 25 lệnh đặt chấm và sai vị trí tùm lum.",
     "predict": {
      "q": "Cấu trúc nào vẽ lưới 5 hàng, 5 cột gọn nhất?",
      "options": [
       "Một vòng lặp 25 lần không có hàng cột",
       "Vòng ngoài 5 hàng, vòng trong 5 cột: mỗi ô đóng một chấm",
       "Vẽ tay từng chấm bằng chuột"
      ],
      "answer": 1,
      "explain": "Lồng nhau nhân số lượt: 5 nhân 5 bằng 25 ô, mỗi vòng lo một chiều."
     },
     "observe": "Vòng ngoài bước từng hàng, vòng trong quét từng cột; lưới chấm hiện ra hàng nào ra hàng đó.",
     "explain": "Lồng vòng lặp là cách máy xử lí bảng hai chiều. Tổng số lượt bằng tích hai vòng; cẩn thận vì vòng trong chạy hết mỗi lượt vòng ngoài.",
     "misconception": {
      "wrong": "Vòng trong và vòng ngoài chạy cùng lúc song song.",
      "right": "Vòng trong chạy trọn vẹn trong mỗi lượt của vòng ngoài, không chạy song song."
     },
     "apply": "Vẽ lưới 4x6 ngôi sao bằng vòng lặp lồng nhau.",
     "links": [
      "5.4",
      "5.6",
      "6.5"
     ],
     "slug": "vong-lap-long-nhau",
     "scratch": [
      "khi bấm cờ xanh",
      "lặp lại (5) lần",
      "  lặp lại (5) lần",
      "    đóng dấu",
      "    thay đổi x một lượng (40)",
      "  thay đổi y một lượng (-40)"
     ],
     "python": "for hang in range(1, 6):\n    dong = ''\n    for cot in range(1, 6):\n        dong += '* '\n    print(dong)",
     "pyout": "* * * * * \n* * * * * \n* * * * * \n* * * * * \n* * * * * ",
     "exercises": {
      "easy": "In bảng nhân 3x3 bằng vòng lồng nhau.",
      "medium": "Vẽ lưới chấm 4 hàng 6 cột.",
      "hard": "Đếm tổng số lượt chạy của hai vòng lồng nhau.",
      "deep": "Tạo hoa văn bàn cờ hai màu bằng vòng lồng nhau."
     }
    },
    {
     "code": "5.6",
     "title": "Vẽ đa giác",
     "grades": [
      4,
      5
     ],
     "model": "loop",
     "goal": "Vẽ đa giác đều bằng lặp: đi thẳng, xoay góc ngoài 360 chia số cạnh.",
     "situation": "Vẽ hình vuông bằng bút vẽ, góc cuối không khép, hình méo xẹo.",
     "predict": {
      "q": "Vẽ ngũ giác đều, mỗi lần xoay bao nhiêu độ?",
      "options": [
       "90 độ như hình vuông",
       "60 độ cho mọi hình",
       "72 độ, vì 360 chia 5 cạnh"
      ],
      "answer": 2,
      "explain": "Tổng góc xoay quanh một vòng là 360 độ; chia đều cho số cạnh được góc xoay mỗi đỉnh."
     },
     "observe": "Bút vẽ ngũ giác: mỗi cạnh đi thẳng rồi xoay 72 độ, cạnh cuối khép đúng điểm đầu.",
     "explain": "Công thức đa giác đều: lặp số cạnh lần (đi thẳng, xoay 360/số cạnh). Đổi số cạnh là đổi hình, cùng một chương trình.",
     "misconception": {
      "wrong": "Mọi đa giác đều xoay 90 độ ở mỗi góc.",
      "right": "Chỉ hình vuông xoay 90; tam giác xoay 120, ngũ giác 72 — góc phụ thuộc số cạnh."
     },
     "apply": "Vẽ lục giác đều bằng bút vẽ và vòng lặp.",
     "links": [
      "5.5",
      "5.7",
      "6.6"
     ],
     "slug": "ve-da-giac",
     "scratch": [
      "khi bấm cờ xanh",
      "xóa tất cả",
      "đặt bút xuống",
      "lặp lại (6) lần",
      "  di chuyển 80 bước",
      "  xoay phải (60) độ"
     ],
     "python": "so_canh = 6\ngoc_xoay = 360 / so_canh\nprint('Lục giác: mỗi lần xoay', goc_xoay, 'độ')\nfor i in range(so_canh):\n    print('Cạnh', i + 1)",
     "pyout": "Lục giác: mỗi lần xoay 60.0 độ\nCạnh 1\nCạnh 2\nCạnh 3\nCạnh 4\nCạnh 5\nCạnh 6",
     "exercises": {
      "easy": "Vẽ hình vuông bằng vòng lặp.",
      "medium": "Vẽ tam giác đều và ngũ giác đều.",
      "hard": "Chương trình hỏi số cạnh rồi vẽ đa giác tương ứng.",
      "deep": "Giải thích vì sao góc xoay bằng 360 chia số cạnh."
     }
    },
    {
     "code": "5.7",
     "title": "Hoa văn lặp",
     "grades": [
      4,
      5
     ],
     "model": "loop",
     "goal": "Kết hợp lặp, xoay và đổi màu để tạo hoa văn đối xứng từ một nét vẽ đơn giản.",
     "situation": "Bông hoa vẽ tay từng cánh, cánh nào cũng lệch, nhìn không ra hoa.",
     "predict": {
      "q": "Cách nào tạo bông hoa 12 cánh đều đẹp?",
      "options": [
       "Vẽ một cánh, xoay 30 độ, lặp lại 12 lần",
       "Vẽ 12 cánh riêng lẻ bằng tay",
       "Vẽ một cánh thật to thay cho cả bông"
      ],
      "answer": 0,
      "explain": "Một cánh mẫu cộng phép xoay đều tạo đối xứng hoàn hảo mà tay vẽ không bì được."
     },
     "observe": "Cánh hoa đầu tiên nhân bản quanh tâm theo từng góc 30 độ, bông hoa nở dần đủ 12 cánh.",
     "explain": "Hoa văn là toán học nhìn thấy được: lặp cộng xoay tạo đối xứng quay. Đổi góc xoay và số lần lặp là ra họ hoa văn mới.",
     "misconception": {
      "wrong": "Hoa văn đẹp phải vẽ tay từng chi tiết mới có hồn.",
      "right": "Máy tạo đối xứng chính xác tuyệt đối; hồn nằm ở cách em chọn góc, màu và nhịp lặp."
     },
     "apply": "Tạo hoa văn tuyết bằng lặp và xoay 60 độ.",
     "links": [
      "5.6",
      "5.8",
      "6.7"
     ],
     "slug": "hoa-van-lap",
     "scratch": [
      "khi bấm cờ xanh",
      "xóa tất cả",
      "lặp lại (12) lần",
      "  di chuyển 60 bước",
      "  di chuyển -60 bước",
      "  xoay phải (30) độ"
     ],
     "python": "for canh in range(12):\n    print('Cánh hoa', canh + 1, 'ở góc', canh * 30, 'độ')",
     "pyout": "Cánh hoa 1 ở góc 0 độ\nCánh hoa 2 ở góc 30 độ\nCánh hoa 3 ở góc 60 độ\nCánh hoa 4 ở góc 90 độ\nCánh hoa 5 ở góc 120 độ\nCánh hoa 6 ở góc 150 độ\nCánh hoa 7 ở góc 180 độ\nCánh hoa 8 ở góc 210 độ\nCánh hoa 9 ở góc 240 độ\nCánh hoa 10 ở góc 270 độ\nCánh hoa 11 ở góc 300 độ\nCánh hoa 12 ở góc 330 độ",
     "exercises": {
      "easy": "Hoa 8 cánh bằng xoay 45 độ.",
      "medium": "Đổi màu mỗi cánh hoa.",
      "hard": "Hoa văn hai lớp cánh lệch nhau nửa góc.",
      "deep": "Thiết kế hoa văn riêng và ghi công thức góc của em."
     }
    },
    {
     "code": "5.8",
     "title": "Chuyển động lặp",
     "grades": [
      3,
      4,
      5
     ],
     "model": "loop",
     "goal": "Chuyển động mượt là nhiều bước nhỏ lặp nhanh: di chuyển ít, chờ ngắn, đổi trang phục theo nhịp.",
     "situation": "Nhân vật nhảy cóc từng đoạn dài, trông như dịch chuyển tức thời.",
     "predict": {
      "q": "Cách nào làm nhân vật đi mượt qua sân khấu?",
      "options": [
       "Một lệnh di chuyển 300 bước duy nhất",
       "Lặp nhiều lần: di chuyển 3 bước, chờ 0,02 giây",
       "Di chuyển 100 bước rồi chờ 2 giây, lặp lại"
      ],
      "answer": 1,
      "explain": "Bước nhỏ lặp nhanh đánh lừa mắt thành chuyển động liên tục, như phim chiếu nhiều khung hình."
     },
     "observe": "Hai cách đi cạnh nhau: nhảy cóc giật cục và bước nhỏ mượt mà; mắt em tự chọn cách đẹp hơn.",
     "explain": "Mọi hoạt hình đều là hình tĩnh đổi nhanh. Trong Scratch: bước nhỏ, chờ ngắn, trang phục đổi theo nhịp tạo chuyển động sống.",
     "misconception": {
      "wrong": "Di chuyển càng xa trong một lệnh càng mượt.",
      "right": "Một lệnh xa là một lần nhảy vị trí; mượt đến từ nhiều bước nhỏ liên tiếp."
     },
     "apply": "Cho bóng nảy qua lại hai mép sân khấu thật mượt.",
     "links": [
      "5.7",
      "5.9",
      "6.8"
     ],
     "slug": "chuyen-dong-lap",
     "scratch": [
      "khi bấm cờ xanh",
      "liên tục",
      "  di chuyển 4 bước",
      "  nếu chạm cạnh, bật lại",
      "  đợi (0.02) giây"
     ],
     "python": "x = 0\nfor khung in range(10):\n    x += 4\n    print('Khung', khung + 1, '- x =', x)",
     "pyout": "Khung 1 - x = 4\nKhung 2 - x = 8\nKhung 3 - x = 12\nKhung 4 - x = 16\nKhung 5 - x = 20\nKhung 6 - x = 24\nKhung 7 - x = 28\nKhung 8 - x = 32\nKhung 9 - x = 36\nKhung 10 - x = 40",
     "exercises": {
      "easy": "Nhân vật đi mượt bằng bước nhỏ.",
      "medium": "Bóng nảy bật lại ở cạnh sân khấu.",
      "hard": "Chỉnh tốc độ bằng độ dài bước và thời gian chờ.",
      "deep": "Kết hợp bước đi với đổi trang phục cho khớp nhịp."
     }
    },
    {
     "code": "5.9",
     "title": "Thoát vòng lặp",
     "grades": [
      4,
      5
     ],
     "model": "loop",
     "goal": "Dừng vòng lặp đúng lúc bằng điều kiện dừng hoặc lệnh dừng kịch bản, tránh lặp thừa và treo máy.",
     "situation": "Đã tìm thấy bạn trong danh sách lớp mà chương trình vẫn kiểm tra tiếp 30 bạn còn lại.",
     "predict": {
      "q": "Khi đã tìm thấy kết quả, chương trình nên làm gì?",
      "options": [
       "Kiểm tra hết cho chắc rồi mới báo",
       "Bắt đầu lại vòng lặp từ đầu",
       "Dừng vòng lặp ngay, không kiểm tra phần còn lại"
      ],
      "answer": 2,
      "explain": "Thoát sớm tiết kiệm thời gian và tránh kết quả bị ghi đè bởi các lượt sau."
     },
     "observe": "Quét danh sách tìm tên bạn: chạm đúng tên, vòng lặp dừng và tên sáng lên.",
     "explain": "Vòng lặp tốt biết dừng: điều kiện đến khi, lệnh dừng, hoặc biến cờ báo đã xong. Lặp thừa vừa chậm vừa dễ sai.",
     "misconception": {
      "wrong": "Vòng lặp phải chạy hết mọi lượt mới đúng quy trình.",
      "right": "Đã có kết quả thì dừng là đúng; chạy tiếp chỉ tốn sức và có thể làm hỏng kết quả."
     },
     "apply": "Tìm một số trong danh sách và dừng ngay khi thấy.",
     "links": [
      "5.8",
      "5.10",
      "6.9"
     ],
     "slug": "thoat-vong-lap",
     "scratch": [
      "khi bấm cờ xanh",
      "đặt [vị trí] thành [1]",
      "lặp lại cho đến khi <(mục (vị trí) của [danh sách]) = [An]>",
      "  thay đổi [vị trí] một lượng (1)",
      "nói (vị trí) trong 2 giây"
     ],
     "python": "lop = ['Bình', 'An', 'Chi', 'Dũng']\nfor i, ten in enumerate(lop):\n    print('Kiểm tra', ten)\n    if ten == 'An':\n        print('Tìm thấy An ở vị trí', i + 1)\n        break",
     "pyout": "Kiểm tra Bình\nKiểm tra An\nTìm thấy An ở vị trí 2",
     "exercises": {
      "easy": "Dừng đếm khi gặp số 7.",
      "medium": "Tìm tên trong danh sách, dừng khi thấy.",
      "hard": "So sánh số lượt kiểm tra có và không thoát sớm.",
      "deep": "Thiết kế vòng lặp có hai điều kiện dừng khác nhau."
     }
    },
    {
     "code": "5.10",
     "title": "Hiệu năng vòng lặp",
     "grades": [
      5
     ],
     "model": "loop",
     "goal": "Số lượt lặp quyết định tốc độ: lồng vòng lặp nhân số lượt lên rất nhanh, cần nghĩ trước khi chạy.",
     "situation": "Chương trình kiểm tra mọi cặp học sinh trong lớp 40 bạn chạy mãi không xong.",
     "predict": {
      "q": "Kiểm tra mọi cặp trong 40 bạn cần khoảng bao nhiêu lượt so sánh?",
      "options": [
       "Khoảng 1600 lượt, vì 40 nhân 40",
       "40 lượt, mỗi bạn một lượt",
       "80 lượt, gấp đôi số bạn"
      ],
      "answer": 0,
      "explain": "Vòng lồng nhau nhân số lượt: 40 vòng ngoài, mỗi vòng 40 lượt trong thành 1600."
     },
     "observe": "Đếm lượt chạy tăng vọt khi thêm bạn vào lớp; biểu đồ cho thấy đường cong dốc đứng của vòng lồng nhau.",
     "explain": "Hiệu năng là lí do thuật toán thông minh quan trọng: cùng một việc, cách làm ít lượt lặp hơn chạy nhanh hơn hẳn khi dữ liệu lớn.",
     "misconception": {
      "wrong": "Máy tính nhanh nên số lượt lặp không quan trọng.",
      "right": "Dữ liệu lớn làm số lượt bùng nổ; thuật toán dở có thể chạy hàng giờ dù máy mạnh."
     },
     "apply": "Đếm số lượt lặp của chương trình của em và tìm cách giảm.",
     "links": [
      "5.9",
      "5.1",
      "6.10"
     ],
     "slug": "hieu-nang-vong-lap",
     "scratch": [
      "khi bấm cờ xanh",
      "đặt [lượt] thành [0]",
      "lặp lại (40) lần",
      "  lặp lại (40) lần",
      "    thay đổi [lượt] một lượng (1)",
      "nói (lượt) trong 2 giây"
     ],
     "python": "so_ban = 40\nluot = so_ban * so_ban\nprint('Số lượt so sánh:', luot)",
     "pyout": "Số lượt so sánh: 1600",
     "exercises": {
      "easy": "Đếm lượt lặp của vòng đơn 100 lần.",
      "medium": "So sánh vòng đơn và vòng lồng nhau cùng dữ liệu.",
      "hard": "Tìm cách kiểm tra cặp mà không lặp thừa.",
      "deep": "Giải thích vì sao dữ liệu gấp đôi làm vòng lồng nhau chậm gấp bốn."
     }
    }
   ]
  },
  {
   "id": 6,
   "name": "Hàm và tái sử dụng",
   "tag": "Viết một lần, dùng nhiều lần",
   "color": "#ec4899",
   "status": "sau",
   "desc": "Đóng gói lệnh thành khối riêng và hàm: chương trình ngắn hơn, sửa một chỗ, dùng khắp nơi.",
   "slug": "ham-va-tai-su-dung",
   "nodes": [
    {
     "code": "6.1",
     "title": "Khối lệnh riêng",
     "grades": [
      4,
      5
     ],
     "model": "func",
     "goal": "Tạo khối lệnh riêng trong Scratch để đặt tên cho một chuỗi lệnh hay dùng.",
     "situation": "Mỗi lần nhân vật nhảy em lại kéo 4 khối giống nhau, sửa một chỗ phải sửa năm nơi.",
     "predict": {
      "q": "Khối lệnh riêng 'nhảy' giúp ích gì nhất?",
      "options": [
       "Làm nhân vật nhảy cao hơn tự động",
       "Viết chuỗi nhảy một lần, gọi ở nhiều nơi; sửa một chỗ, mọi nơi đổi theo",
       "Xóa bớt nhân vật khỏi sân khấu"
      ],
      "answer": 1,
      "explain": "Đóng gói biến chuỗi lệnh thành một khối có tên: gọn, dễ đọc, sửa một lần."
     },
     "observe": "Năm chỗ gọi khối nhảy; sửa độ cao trong định nghĩa, cả năm lần nhảy cùng cao lên.",
     "explain": "Khối riêng là hàm trong Scratch: định nghĩa một lần, gọi nhiều lần. Tên khối nên nói rõ việc nó làm.",
     "misconception": {
      "wrong": "Khối riêng chỉ là trang trí cho chương trình đẹp.",
      "right": "Nó giảm lặp code và lỗi sửa sót; chương trình lớn không có khối riêng sẽ rối không quản nổi."
     },
     "apply": "Tạo khối riêng 'chào hỏi' gồm nói và vẫy tay.",
     "links": [
      "6.10",
      "6.2",
      "7.1"
     ],
     "slug": "khoi-lenh-rieng",
     "scratch": [
      "định nghĩa nhảy",
      "thay đổi y một lượng (40)",
      "đợi (0.2) giây",
      "thay đổi y một lượng (-40)",
      "khi bấm phím [cách]",
      "nhảy"
     ],
     "python": "def nhay():\n    print('Bật lên cao 40')\n    print('Rơi xuống')\nnhay()\nnhay()",
     "pyout": "Bật lên cao 40\nRơi xuống\nBật lên cao 40\nRơi xuống",
     "exercises": {
      "easy": "Tạo khối riêng cho nhân vật cúi chào.",
      "medium": "Gọi khối riêng ở ba sự kiện khác nhau.",
      "hard": "Sửa định nghĩa và quan sát mọi lần gọi đổi theo.",
      "deep": "Đặt tên khối riêng sao cho đọc là hiểu việc nó làm."
     }
    },
    {
     "code": "6.2",
     "title": "Tham số",
     "grades": [
      4,
      5
     ],
     "model": "func",
     "goal": "Tham số là dữ liệu đưa vào khối riêng để cùng một khối làm được nhiều biến thể khác nhau.",
     "situation": "Khối vẽ hình vuông của em chỉ vẽ được một kích thước duy nhất.",
     "predict": {
      "q": "Thêm tham số cạnh vào khối vẽ hình vuông giúp gì?",
      "options": [
       "Hình vuông tự đổi màu",
       "Không cần bút vẽ nữa",
       "Gọi khối với cạnh 50 hay 100 đều vẽ đúng kích thước yêu cầu"
      ],
      "answer": 2,
      "explain": "Tham số biến khối cứng nhắc thành công cụ linh hoạt: cùng cách làm, dữ liệu khác nhau."
     },
     "observe": "Kéo thanh tham số cạnh: hình vuông co giãn theo số em đưa vào, chương trình không đổi.",
     "explain": "Tham số là đầu vào của hàm. Định nghĩa khối nhận tham số, lúc gọi truyền giá trị cụ thể. Một khối, vô số biến thể.",
     "misconception": {
      "wrong": "Mỗi kích thước hình cần một khối riêng.",
      "right": "Tham số sinh ra để tránh điều đó: một khối nhận kích thước và vẽ theo."
     },
     "apply": "Khối vẽ đa giác nhận tham số số cạnh và độ dài cạnh.",
     "links": [
      "6.1",
      "6.3",
      "7.2"
     ],
     "slug": "tham-so",
     "scratch": [
      "định nghĩa vẽ hình vuông (cạnh)",
      "lặp lại (4) lần",
      "  di chuyển (cạnh) bước",
      "  xoay phải (90) độ",
      "khi bấm cờ xanh",
      "vẽ hình vuông (50)",
      "vẽ hình vuông (100)"
     ],
     "python": "def ve_hinh_vuong(canh):\n    print('Vẽ hình vuông cạnh', canh, '- chu vi', canh * 4)\nve_hinh_vuong(50)\nve_hinh_vuong(100)",
     "pyout": "Vẽ hình vuông cạnh 50 - chu vi 200\nVẽ hình vuông cạnh 100 - chu vi 400",
     "exercises": {
      "easy": "Khối chào nhận tham số tên.",
      "medium": "Khối vẽ hình chữ nhật hai tham số.",
      "hard": "Gọi một khối với ba bộ tham số khác nhau.",
      "deep": "Thiết kế khối tính tiền nhận giá và số lượng."
     }
    },
    {
     "code": "6.3",
     "title": "Giá trị trả về",
     "grades": [
      5
     ],
     "model": "func",
     "goal": "Hàm trả về kết quả để nơi gọi dùng tiếp trong tính toán, khác hàm chỉ làm một việc rồi thôi.",
     "situation": "Khối tính điểm của em nói kết quả ra màn hình nhưng chương trình không dùng lại được số đó.",
     "predict": {
      "q": "Hàm tính điểm nên trả về điều gì để dùng tiếp được?",
      "options": [
       "Trả về con số điểm để gán vào biến và so sánh, cộng dồn",
       "Chỉ nói điểm thật to",
       "In điểm ra giấy"
      ],
      "answer": 0,
      "explain": "Giá trị trả về biến hàm thành máy tính con: đưa dữ liệu vào, nhận kết quả ra dùng tiếp."
     },
     "observe": "Hàm nhận hai điểm, trả về trung bình; kết quả chảy vào biến và được xếp loại ngay.",
     "explain": "Hai loại hàm: làm việc (nói, vẽ) và tính toán trả kết quả. Scratch khối riêng không trả về trực tiếp nên thường dùng biến chung; Python có return rõ ràng.",
     "misconception": {
      "wrong": "Hàm nào cũng phải in kết quả ra màn hình.",
      "right": "In chỉ để người xem; trả về mới để chương trình dùng tiếp. Hai việc khác nhau."
     },
     "apply": "Viết hàm tính diện tích trả về kết quả và dùng nó hai lần.",
     "links": [
      "6.2",
      "6.4",
      "7.3"
     ],
     "slug": "gia-tri-tra-ve",
     "scratch": [
      "khi bấm cờ xanh",
      "đặt [diện tích] thành ((chiều dài) * (chiều rộng))",
      "nói (diện tích) trong 2 giây"
     ],
     "python": "def dien_tich(dai, rong):\n    return dai * rong\nprint('Diện tích 1:', dien_tich(5, 3))\nprint('Diện tích 2:', dien_tich(10, 4))",
     "pyout": "Diện tích 1: 15\nDiện tích 2: 40",
     "exercises": {
      "easy": "Hàm trả về tổng hai số.",
      "medium": "Dùng kết quả trả về trong phép tính khác.",
      "hard": "Phân biệt in ra và trả về bằng ví dụ.",
      "deep": "Hàm trả về xếp loại từ điểm số."
     }
    },
    {
     "code": "6.4",
     "title": "Thư viện khối",
     "grades": [
      4,
      5
     ],
     "model": "func",
     "goal": "Gom các khối riêng hay dùng thành thư viện của riêng em để mang sang dự án mới.",
     "situation": "Dự án nào em cũng viết lại khối nhảy, khối chào từ đầu, mất cả buổi.",
     "predict": {
      "q": "Thư viện khối riêng giúp em thế nào ở dự án mới?",
      "options": [
       "Dự án tự hoàn thành không cần làm",
       "Mang theo các khối đã kiểm chứng, bắt đầu dự án ở mức cao hơn",
       "Không cần kiểm tra lại khối nào nữa"
      ],
      "answer": 1,
      "explain": "Tái sử dụng khối đã đúng giúp tiết kiệm thời gian và giảm lỗi lặp lại."
     },
     "observe": "Kéo khối từ thư viện vào dự án trống: nhân vật nhảy và chào ngay trong một phút.",
     "explain": "Lập trình viên chuyên nghiệp sống nhờ thư viện. Của em bắt đầu từ vài khối tốt: nhảy, chào, vẽ hình, tính điểm.",
     "misconception": {
      "wrong": "Dùng lại khối của mình là lười biếng.",
      "right": "Tái sử dụng là kĩ năng nghề nghiệp; viết lại từ đầu thứ đã đúng mới là lãng phí."
     },
     "apply": "Lập danh sách 5 khối thư viện đầu tiên của em.",
     "links": [
      "6.3",
      "6.5",
      "7.4"
     ],
     "slug": "thu-vien-khoi",
     "scratch": [
      "định nghĩa chào (tên)",
      "nói (kết hợp [Xin chào ] (tên)) trong 2 giây",
      "khi bấm cờ xanh",
      "chào (An)",
      "chào (Bình)"
     ],
     "python": "def chao(ten):\n    print('Xin chào', ten)\nfor ten in ['An', 'Bình', 'Chi']:\n    chao(ten)",
     "pyout": "Xin chào An\nXin chào Bình\nXin chào Chi",
     "exercises": {
      "easy": "Gom ba khối hay dùng vào một dự án mẫu.",
      "medium": "Xuất một nhân vật kèm khối riêng để dùng lại.",
      "hard": "Viết hướng dẫn dùng cho một khối thư viện.",
      "deep": "Đánh giá khối nào đáng vào thư viện, khối nào không."
     }
    },
    {
     "code": "6.5",
     "title": "Chia nhỏ chương trình",
     "grades": [
      4,
      5
     ],
     "model": "func",
     "goal": "Tổ chức chương trình thành các phần có tên rõ ràng: khởi tạo, điều khiển, tính điểm, kết thúc.",
     "situation": "Kịch bản của em dài 200 khối một mạch, tìm chỗ sửa điểm mất mười phút cuộn chuột.",
     "predict": {
      "q": "Cách tổ chức nào giúp tìm và sửa chương trình nhanh nhất?",
      "options": [
       "Xếp mọi khối thành một cột dài duy nhất",
       "Đặt tên biến bằng số cho ngắn",
       "Chia thành các khối riêng có tên: khởi tạo, điều khiển, tính điểm, kết thúc"
      ],
      "answer": 2,
      "explain": "Chương trình chia phần có tên giống sách có chương: muốn sửa phần nào mở đúng chương đó."
     },
     "observe": "Kịch bản dài được gấp thành bốn khối có tên; bấm vào tên phần cần sửa, nội dung mở ra.",
     "explain": "Chia nhỏ là phân rã áp vào code: mỗi hàm một việc, tên hàm nói rõ việc. Đây là thói quen phân biệt chương trình nghiệp dư và chuyên nghiệp.",
     "misconception": {
      "wrong": "Chương trình dài một mạch chứng tỏ người viết giỏi.",
      "right": "Giỏi là người khác đọc hiểu và sửa được; dài một mạch là gánh nặng bảo trì."
     },
     "apply": "Chia chương trình trò chơi của em thành bốn phần có tên.",
     "links": [
      "6.4",
      "6.6",
      "7.5"
     ],
     "slug": "chia-nho-chuong-trinh",
     "scratch": [
      "khi bấm cờ xanh",
      "khởi tạo",
      "liên tục",
      "  điều khiển",
      "  tính điểm"
     ],
     "python": "def khoi_tao():\n    print('Khởi tạo trò chơi')\ndef dieu_khien():\n    print('Đọc phím bấm')\ndef tinh_diem():\n    print('Cập nhật điểm')\nkhoi_tao()\ndieu_khien()\ntinh_diem()",
     "pyout": "Khởi tạo trò chơi\nĐọc phím bấm\nCập nhật điểm",
     "exercises": {
      "easy": "Đặt tên cho ba phần của một chương trình.",
      "medium": "Tách phần khởi tạo thành khối riêng.",
      "hard": "Vẽ sơ đồ các phần của trò chơi của em.",
      "deep": "Đổi chương trình với bạn và tìm chỗ sửa trong 1 phút."
     }
    },
    {
     "code": "6.6",
     "title": "Bản sao nhân vật",
     "grades": [
      4,
      5
     ],
     "model": "blocks",
     "goal": "Tạo bản sao (clone) để nhiều vật giống nhau cùng hoạt động: mưa, sao, bong bóng, lá rơi.",
     "situation": "Làm mưa rơi, em tạo 50 nhân vật giọt mưa giống hệt nhau và máy chậm hẳn.",
     "predict": {
      "q": "Cách nào tạo cơn mưa gọn và nhẹ nhất?",
      "options": [
       "Một nhân vật giọt mưa tự tạo bản sao liên tục, mỗi bản sao rơi rồi tự xóa",
       "Tạo 50 nhân vật riêng lẻ giống nhau",
       "Vẽ mưa lên phông nền cho nhanh"
      ],
      "answer": 0,
      "explain": "Bản sao nhân bản một nhân vật thành nhiều thể hiện cùng kịch bản, quản lí gọn nhẹ."
     },
     "observe": "Giọt mưa gốc sinh bản sao ở vị trí ngẫu nhiên; mỗi bản sao rơi xuống và tự xóa ở đáy.",
     "explain": "Bản sao là cách Scratch xử lí số lượng lớn vật giống nhau. Nhớ xóa bản sao khi xong việc, nếu không chương trình nặng dần.",
     "misconception": {
      "wrong": "Bản sao là nhân vật mới hoàn toàn, sửa gốc không ảnh hưởng bản sao đã tạo.",
      "right": "Bản sao mang kịch bản của gốc lúc tạo; quản lí vòng đời bản sao là việc của người viết."
     },
     "apply": "Làm tuyết rơi bằng bản sao bông tuyết.",
     "links": [
      "6.5",
      "6.7",
      "7.6"
     ],
     "slug": "ban-sao-nhan-vat",
     "scratch": [
      "khi bấm cờ xanh",
      "liên tục",
      "  tạo bản sao của [chính tôi]",
      "  đợi (0.2) giây",
      "khi tôi bắt đầu là một bản sao",
      "đi tới x: (số ngẫu nhiên từ (-240) đến (240)) y: (180)",
      "lặp lại cho đến khi <(vị trí y) < [-170]>",
      "  thay đổi y một lượng (-5)",
      "xóa bản sao này"
     ],
     "python": "ban_sao = []\nfor i in range(5):\n    ban_sao.append('giọt mưa ' + str(i + 1))\nprint('Đã tạo', len(ban_sao), 'bản sao')\nfor b in ban_sao:\n    print(b, 'đang rơi')",
     "pyout": "Đã tạo 5 bản sao\ngiọt mưa 1 đang rơi\ngiọt mưa 2 đang rơi\ngiọt mưa 3 đang rơi\ngiọt mưa 4 đang rơi\ngiọt mưa 5 đang rơi",
     "exercises": {
      "easy": "Tạo 10 bản sao ngôi sao.",
      "medium": "Bản sao rơi và tự xóa ở đáy.",
      "hard": "Đếm số bản sao đang sống bằng biến.",
      "deep": "Thiết kế bong bóng xuất hiện bằng bản sao có giới hạn số lượng."
     }
    },
    {
     "code": "6.7",
     "title": "Sự kiện",
     "grades": [
      3,
      4,
      5
     ],
     "model": "blocks",
     "goal": "Chương trình phản ứng theo sự kiện: bấm cờ, bấm phím, bấm nhân vật, nhận tin, chạm biên.",
     "situation": "Chương trình của em chạy một mạch từ đầu đến cuối, người chơi không can thiệp được gì.",
     "predict": {
      "q": "Điều gì biến chương trình thành tương tác thật sự?",
      "options": [
       "Thêm nhiều lệnh chạy thẳng một mạch",
       "Các kịch bản chờ sự kiện: bấm phím, bấm chuột, nhận tin rồi mới hành động",
       "Làm chương trình chạy nhanh hơn"
      ],
      "answer": 1,
      "explain": "Sự kiện là điểm người dùng chạm vào chương trình; không sự kiện thì chỉ là phim chiếu sẵn."
     },
     "observe": "Bảng sự kiện sáng lên mỗi lần em bấm phím, chạm nhân vật; kịch bản tương ứng chạy ngay.",
     "explain": "Lập trình sự kiện đảo ngược tư duy: không viết trình tự cứng, mà viết phản ứng cho từng sự kiện có thể xảy ra.",
     "misconception": {
      "wrong": "Chương trình tốt phải chạy theo một trình tự cố định duy nhất.",
      "right": "Chương trình tương tác sống nhờ sự kiện; trình tự do người dùng tạo ra qua hành động của họ."
     },
     "apply": "Gắn ba sự kiện khác nhau cho cùng một nhân vật.",
     "links": [
      "6.6",
      "6.8",
      "7.7"
     ],
     "slug": "su-kien",
     "scratch": [
      "khi bấm cờ xanh",
      "nói [Sẵn sàng!] trong 1 giây",
      "khi bấm phím [cách]",
      "nhảy",
      "khi bấm vào nhân vật này",
      "phát âm thanh [Meo]"
     ],
     "python": "su_kien = ['bấm cờ xanh', 'bấm phím cách', 'bấm vào mèo']\nfor sk in su_kien:\n    print('Sự kiện:', sk, '-> chạy kịch bản tương ứng')",
     "pyout": "Sự kiện: bấm cờ xanh -> chạy kịch bản tương ứng\nSự kiện: bấm phím cách -> chạy kịch bản tương ứng\nSự kiện: bấm vào mèo -> chạy kịch bản tương ứng",
     "exercises": {
      "easy": "Nhân vật phản ứng khi bấm vào nó.",
      "medium": "Ba phím ba hành động khác nhau.",
      "hard": "Sự kiện nhận tin điều khiển nhân vật khác.",
      "deep": "Liệt kê mọi sự kiện trong trò chơi của em và phản ứng của chúng."
     }
    },
    {
     "code": "6.8",
     "title": "Mô-đun",
     "grades": [
      5
     ],
     "model": "func",
     "goal": "Mô-đun là gói chức năng độc lập có giao diện rõ: bên trong thay đổi không làm hỏng bên ngoài.",
     "situation": "Sửa cách tính điểm trong trò chơi làm hỏng cả phần hiển thị và âm thanh.",
     "predict": {
      "q": "Tổ chức mô-đun giúp tránh hỏng dây chuyền thế nào?",
      "options": [
       "Gộp mọi thứ vào một kịch bản khổng lồ",
       "Không bao giờ sửa chương trình nữa",
       "Mỗi mô-đun lo một việc và chỉ giao tiếp qua vài lệnh rõ ràng; sửa bên trong không ảnh hưởng ngoài"
      ],
      "answer": 2,
      "explain": "Ranh giới mô-đun cách li thay đổi: sửa ruột mô-đun điểm, phần hiển thị vẫn nguyên."
     },
     "observe": "Ba hộp mô-đun nối bằng mũi tên lệnh; thay ruột hộp điểm, hai hộp còn lại không chớp đèn lỗi.",
     "explain": "Mô-đun là cấp độ tổ chức cao hơn hàm: cả một mảng chức năng đóng gói. Python có mô-đun sẵn như math, random; em cũng tự tạo được.",
     "misconception": {
      "wrong": "Mô-đun chỉ dành cho chương trình của công ty lớn.",
      "right": "Trò chơi lớp học cũng hưởng lợi: tách điểm, âm thanh, điều khiển là sửa đâu yên đó."
     },
     "apply": "Vẽ sơ đồ mô-đun cho dự án của em và mũi tên giao tiếp.",
     "links": [
      "6.7",
      "6.9",
      "7.8"
     ],
     "slug": "mo-dun",
     "scratch": [
      "khi bấm cờ xanh",
      "phát tin [khởi tạo điểm]",
      "phát tin [khởi tạo âm thanh]",
      "phát tin [bắt đầu điều khiển]"
     ],
     "python": "import math\nprint('Căn bậc hai của 144 là', math.sqrt(144))\nprint('Số pi xấp xỉ', round(math.pi, 2))",
     "pyout": "Căn bậc hai của 144 là 12.0\nSố pi xấp xỉ 3.14",
     "exercises": {
      "easy": "Dùng mô-đun math tính căn bậc hai.",
      "medium": "Tách phần âm thanh thành mô-đun riêng bằng phát tin.",
      "hard": "Liệt kê giao diện của một mô-đun em thiết kế.",
      "deep": "Giải thích vì sao sửa mô-đun này không hỏng mô-đun kia."
     }
    },
    {
     "code": "6.9",
     "title": "Giao diện lệnh",
     "grades": [
      5
     ],
     "model": "func",
     "goal": "Thiết kế lệnh cho người khác dùng: tên rõ, tham số hợp lí, không bắt người dùng biết ruột bên trong.",
     "situation": "Bạn dùng khối vẽ hình của em nhưng không biết phải truyền số gì vào.",
     "predict": {
      "q": "Khối lệnh thân thiện với người dùng cần điều gì nhất?",
      "options": [
       "Tên khối nói rõ việc, tham số có tên dễ hiểu như cạnh, màu",
       "Tên khối càng ngắn càng tốt, ví dụ khối X1",
       "Bắt người dùng đọc hết ruột khối trước khi dùng"
      ],
      "answer": 0,
      "explain": "Giao diện tốt tự giải thích: nhìn tên khối và tham số là biết cách dùng."
     },
     "observe": "Hai khối cạnh nhau: khối X1 bí ẩn và khối vẽ hình vuông (cạnh) rõ ràng; bạn em chọn đúng khối dễ dùng.",
     "explain": "Giao diện là mặt tiền của hàm: tên, tham số, kết quả. Ruột bên trong là chuyện riêng; giao diện rõ thì người khác dùng không cần hỏi.",
     "misconception": {
      "wrong": "Người dùng giỏi thì tự đoán được cách dùng mọi khối.",
      "right": "Thiết kế tốt không bắt người dùng đoán; rõ ràng là trách nhiệm của người viết lệnh."
     },
     "apply": "Đặt lại tên và tham số cho một khối khó hiểu thành dễ dùng.",
     "links": [
      "6.8",
      "6.10",
      "7.9"
     ],
     "slug": "giao-dien-lenh",
     "scratch": [
      "định nghĩa vẽ hình vuông cạnh (cạnh) màu (màu)",
      "đặt màu bút thành (màu)",
      "lặp lại (4) lần",
      "  di chuyển (cạnh) bước",
      "  xoay phải (90) độ"
     ],
     "python": "def ve_hinh_vuong(canh, mau):\n    print('Vẽ hình vuông cạnh', canh, 'màu', mau)\nve_hinh_vuong(80, 'xanh')",
     "pyout": "Vẽ hình vuông cạnh 80 màu xanh",
     "exercises": {
      "easy": "Đặt tên tham số dễ hiểu cho một khối.",
      "medium": "Viết ví dụ dùng kèm cho khối của em.",
      "hard": "Nhờ bạn dùng khối của em không hướng dẫn và ghi chỗ bạn vấp.",
      "deep": "Thiết kế giao diện cho khối tính điểm thưởng."
     }
    },
    {
     "code": "6.10",
     "title": "Tái sử dụng thông minh",
     "grades": [
      5
     ],
     "model": "func",
     "goal": "Nhận biết khi nào nên tái sử dụng, khi nào viết mới: giống nhau về bản chất mới dùng chung.",
     "situation": "Em ép khối vẽ hình vuông vẽ cả hình tròn bằng cách thêm mười điều kiện rối rắm.",
     "predict": {
      "q": "Khi nào nên viết khối mới thay vì cố tái sử dụng khối cũ?",
      "options": [
       "Không bao giờ, mọi việc phải dùng chung một khối",
       "Khi việc mới khác bản chất và việc sửa khối cũ làm nó rối, dễ hỏng phần đang chạy tốt",
       "Khi khối cũ dài hơn năm lệnh"
      ],
      "answer": 1,
      "explain": "Tái sử dụng tốt dựa trên giống nhau thật sự; ép dùng chung cho việc khác bản chất tạo rối rắm."
     },
     "observe": "Hai khối cạnh nhau: khối đa năng rối như mì và hai khối riêng gọn gàng; chọn cách dễ sửa hơn.",
     "explain": "Tái sử dụng là cân bằng: dùng chung phần giống nhau, tách phần khác nhau. Dấu hiệu nên tách: khối đầy điều kiện đặc biệt cho từng trường hợp.",
     "misconception": {
      "wrong": "Tái sử dụng càng nhiều càng chuyên nghiệp, bất kể thế nào.",
      "right": "Ép tái sử dụng tạo khối quái vật khó sửa; chuyên nghiệp là biết lúc nào tách ra."
     },
     "apply": "Rà chương trình của em: chỗ nào nên gom, chỗ nào nên tách?",
     "links": [
      "6.9",
      "6.1",
      "7.10"
     ],
     "slug": "tai-su-dung-thong-minh",
     "scratch": [
      "định nghĩa vẽ đa giác (số cạnh) (cạnh)",
      "lặp lại (số cạnh) lần",
      "  di chuyển (cạnh) bước",
      "  xoay phải ((360) / (số cạnh)) độ",
      "khi bấm cờ xanh",
      "vẽ đa giác (4) (80)",
      "vẽ đa giác (6) (60)"
     ],
     "python": "def ve_da_giac(so_canh, canh):\n    goc = 360 / so_canh\n    print('Đa giác', so_canh, 'cạnh, mỗi cạnh', canh, 'góc xoay', goc)\nve_da_giac(4, 80)\nve_da_giac(6, 60)",
     "pyout": "Đa giác 4 cạnh, mỗi cạnh 80 góc xoay 90.0\nĐa giác 6 cạnh, mỗi cạnh 60 góc xoay 60.0",
     "exercises": {
      "easy": "Gom hai đoạn lệnh giống nhau thành một khối.",
      "medium": "Nhận diện khối đang bị ép dùng chung quá mức.",
      "hard": "Tham số hóa điểm khác nhau giữa hai đoạn lệnh.",
      "deep": "Tranh luận một trường hợp tái sử dụng gây hại."
     }
    }
   ]
  },
  {
   "id": 7,
   "name": "Python nhập môn",
   "tag": "Dòng code đầu tiên",
   "color": "#22c55e",
   "status": "sau",
   "desc": "Từ khối lệnh sang chữ thật: print, biến, input, điều kiện và vòng lặp trong Python — ngôn ngữ của nhà khoa học và kĩ sư.",
   "slug": "python-nhap-mon",
   "nodes": [
    {
     "code": "7.1",
     "title": "print – in ra màn hình",
     "grades": [
      4,
      5
     ],
     "model": "pyrun",
     "goal": "Dùng print() để hiện chữ và số; chữ đặt trong dấu ngoặc kép, mỗi print một dòng.",
     "situation": "Em gõ print Xin chào không ngoặc, Python báo lỗi đỏ lòm.",
     "predict": {
      "q": "Dòng nào in đúng câu Xin chào các bạn?",
      "options": [
       "print Xin chào các bạn",
       "Print('Xin chào các bạn')",
       "print('Xin chào các bạn')"
      ],
      "answer": 2,
      "explain": "print là hàm cần cặp ngoặc; chữ phải nằm trong dấu ngoặc kép; Python phân biệt hoa thường."
     },
     "observe": "Gõ từng dòng và chạy: dòng đúng hiện câu chào, dòng sai hiện lỗi kèm gợi ý sửa.",
     "explain": "print() là cửa sổ đầu tiên của Python: mọi kết quả đều qua đây. Nhớ ba điều: ngoặc tròn, ngoặc kép cho chữ, viết thường.",
     "misconception": {
      "wrong": "Python tự hiểu chữ không cần dấu ngoặc kép.",
      "right": "Không ngoặc kép, Python tưởng đó là tên biến và báo lỗi chưa định nghĩa."
     },
     "apply": "In tên, lớp và trường của em, mỗi thông tin một dòng.",
     "links": [
      "7.10",
      "7.2",
      "8.1"
     ],
     "slug": "print-in-ra-man-hinh",
     "scratch": [
      "khi bấm cờ xanh",
      "nói [Xin chào các bạn] trong 2 giây"
     ],
     "python": "print('Xin chào các bạn')\nprint('Tôi là học sinh lớp 5')",
     "pyout": "Xin chào các bạn\nTôi là học sinh lớp 5",
     "exercises": {
      "easy": "In một câu chào bằng print.",
      "medium": "In ba dòng giới thiệu bản thân.",
      "hard": "In số và chữ trong cùng một print.",
      "deep": "Tìm lỗi trong ba dòng print cho sẵn."
     }
    },
    {
     "code": "7.2",
     "title": "Biến trong Python",
     "grades": [
      4,
      5
     ],
     "model": "pyrun",
     "goal": "Gán biến bằng dấu bằng, đặt tên không dấu, không khoảng trắng, dùng dấu gạch dưới.",
     "situation": "Em đặt tên biến là điểm số có dấu và khoảng trắng, Python không nhận.",
     "predict": {
      "q": "Tên biến nào hợp lệ và dễ đọc trong Python?",
      "options": [
       "diem_so",
       "điểm số",
       "diem so"
      ],
      "answer": 0,
      "explain": "Tên biến Python gồm chữ không dấu, số, gạch dưới và không bắt đầu bằng số."
     },
     "observe": "Thử các tên biến: tên hợp lệ sáng xanh, tên có dấu và khoảng trắng bị gạch đỏ.",
     "explain": "Biến Python giống hộp nhớ Scratch nhưng viết bằng chữ: diem = 9. Tên rõ nghĩa giúp đọc code như đọc văn.",
     "misconception": {
      "wrong": "Dấu bằng trong Python nghĩa là hai vế bằng nhau như Toán.",
      "right": "Trong lập trình, dấu bằng là gán: lấy giá trị bên phải bỏ vào biến bên trái."
     },
     "apply": "Tạo ba biến tên, tuổi, lớp và in ra.",
     "links": [
      "7.1",
      "7.3",
      "8.2"
     ],
     "slug": "bien-trong-python",
     "scratch": [
      "khi bấm cờ xanh",
      "đặt [điểm] thành [9]",
      "nói (điểm) trong 2 giây"
     ],
     "python": "ten = 'An'\ntuoi = 10\ndiem = 9\nprint(ten, tuoi, 'tuổi, điểm', diem)",
     "pyout": "An 10 tuổi, điểm 9",
     "exercises": {
      "easy": "Gán biến và in giá trị.",
      "medium": "Đổi giá trị biến rồi in lại.",
      "hard": "Đặt tên biến đúng chuẩn cho 5 dữ liệu.",
      "deep": "Dự đoán kết quả: a = 3, a = a + 2, print(a)."
     }
    },
    {
     "code": "7.3",
     "title": "input – nhập dữ liệu",
     "grades": [
      4,
      5
     ],
     "model": "pyrun",
     "goal": "input() nhận dữ liệu người dùng gõ, luôn trả về chuỗi; muốn tính số phải đổi bằng int() hoặc float().",
     "situation": "Chương trình cộng tuổi: bạn nhập 10, máy in ra 101 thay vì 11.",
     "predict": {
      "q": "Vì sao 10 nhập vào cộng 1 lại thành 101?",
      "options": [
       "Máy tính cộng sai",
       "input trả về chuỗi '10', cộng chuỗi '1' nối thành '101'; phải đổi int trước khi cộng số",
       "Tuổi bạn thật ra là 101"
      ],
      "answer": 1,
      "explain": "Chuỗi cộng chuỗi là nối chữ; đổi sang số bằng int() mới cộng toán học được."
     },
     "observe": "Nhập tuổi và chạy hai bản: bản nối chuỗi ra 101, bản đổi int ra 11 đúng.",
     "explain": "input() luôn cho chuỗi. Quy tắc vàng: nhập xong, cần tính số thì int() hoặc float() ngay. Đây là lỗi kinh điển của người mới.",
     "misconception": {
      "wrong": "input tự nhận biết số và trả về số.",
      "right": "input không đoán kiểu; mọi thứ gõ vào đều là chuỗi cho đến khi em đổi kiểu."
     },
     "apply": "Hỏi năm sinh, tính và in tuổi. (Bản chạy mẫu dùng số sẵn thay cho gõ phím.)",
     "links": [
      "7.2",
      "7.4",
      "8.3"
     ],
     "slug": "input-nhap-du-lieu",
     "scratch": [
      "khi bấm cờ xanh",
      "hỏi [Bạn sinh năm nào?] và đợi",
      "nói ((2026) - (trả lời)) trong 2 giây"
     ],
     "python": "# Bản chạy mẫu: dùng số sẵn thay cho nhập từ bàn phím\nnam_sinh = int('2016')\ntuoi = 2026 - nam_sinh\nprint('Tuổi của bạn:', tuoi)",
     "pyout": "Tuổi của bạn: 10",
     "exercises": {
      "easy": "Hỏi tên và chào lại bằng input.",
      "medium": "Hỏi tuổi, đổi int và cộng thêm 1.",
      "hard": "Hỏi hai số và in tổng đúng kiểu số.",
      "deep": "Giải thích lỗi 101 và cách sửa."
     }
    },
    {
     "code": "7.4",
     "title": "Số học Python",
     "grades": [
      4,
      5
     ],
     "model": "pyrun",
     "goal": "Bốn phép tính cộng trừ nhân chia, chia lấy dư %, lũy thừa ** và thứ tự ưu tiên như Toán.",
     "situation": "Em tính 2 + 3 * 4 ra 20, Python ra 14, em tưởng máy sai.",
     "predict": {
      "q": "Python tính 2 + 3 * 4 bằng bao nhiêu và vì sao?",
      "options": [
       "20, vì tính từ trái sang phải",
       "24, vì cộng trước nhân sau",
       "14, vì nhân chia trước cộng trừ như Toán"
      ],
      "answer": 2,
      "explain": "Python tuân thứ tự ưu tiên toán học: ngoặc, lũy thừa, nhân chia, cộng trừ."
     },
     "observe": "Biểu thức sáng từng phần theo thứ tự tính: 3*4 trước, cộng 2 sau, ra 14.",
     "explain": "Dấu nhân là *, chia là / cho số thập phân, // chia lấy phần nguyên, % lấy dư, ** lũy thừa. Muốn đổi thứ tự thì thêm ngoặc.",
     "misconception": {
      "wrong": "Dấu x trên bàn phím là phép nhân trong Python.",
      "right": "Phép nhân viết bằng dấu *; chữ x chỉ là tên biến."
     },
     "apply": "Tính tiền mua 3 quyển vở 8000 đồng và 2 cây bút 5000 đồng.",
     "links": [
      "7.3",
      "7.5",
      "8.4"
     ],
     "slug": "so-hoc-python",
     "scratch": [
      "khi bấm cờ xanh",
      "đặt [tổng] thành (((3) * (8000)) + ((2) * (5000)))",
      "nói (tổng) trong 2 giây"
     ],
     "python": "tong = 3 * 8000 + 2 * 5000\nprint('Tổng tiền:', tong, 'đồng')\nprint('17 chia 5 dư:', 17 % 5)",
     "pyout": "Tổng tiền: 34000 đồng\n17 chia 5 dư: 2",
     "exercises": {
      "easy": "Tính chu vi và diện tích hình chữ nhật.",
      "medium": "Dùng % kiểm tra số chẵn lẻ.",
      "hard": "Tính lũy thừa 2 mũ 10.",
      "deep": "Thêm ngoặc để đổi kết quả một biểu thức."
     }
    },
    {
     "code": "7.5",
     "title": "Chuỗi và f-string",
     "grades": [
      4,
      5
     ],
     "model": "pyrun",
     "goal": "f-string chèn biến thẳng vào câu chữ: f'Xin chào {ten}' gọn và dễ đọc hơn nối chuỗi.",
     "situation": "Câu chào của em nối năm mảnh chuỗi bằng dấu cộng, đọc rối và thiếu khoảng trắng.",
     "predict": {
      "q": "Cách nào tạo câu chào có tên và tuổi gọn nhất?",
      "options": [
       "f'Xin chào {ten}, bạn {tuoi} tuổi'",
       "'Xin chào' + ten + 'bạn' + tuoi + 'tuổi'",
       "'Xin chào ten, bạn tuoi tuổi'"
      ],
      "answer": 0,
      "explain": "f-string đặt biến trong ngoặc nhọn ngay vị trí cần hiện, câu chữ đọc liền mạch."
     },
     "observe": "Câu chào lắp ráp: biến tên và tuổi trượt vào đúng ô trống trong câu mẫu.",
     "explain": "Chuỗi có nhiều phép biến hóa: upper, lower, len, cắt lát. f-string là cách hiện đại nhất để trộn chữ và dữ liệu.",
     "misconception": {
      "wrong": "Trong f-string, ngoặc nhọn chỉ để trang trí.",
      "right": "Ngoặc nhọn là chỗ Python thay biến bằng giá trị thật khi chạy."
     },
     "apply": "Tạo thẻ giới thiệu bằng f-string với tên, lớp, sở thích.",
     "links": [
      "7.4",
      "7.6",
      "8.5"
     ],
     "slug": "chuoi-va-f-string",
     "scratch": [
      "khi bấm cờ xanh",
      "nói (kết hợp [Xin chào ] (tên)) trong 2 giây"
     ],
     "python": "ten = 'An'\ntuoi = 10\nprint(f'Xin chào {ten}, bạn {tuoi} tuổi')\nprint('Độ dài tên:', len(ten))",
     "pyout": "Xin chào An, bạn 10 tuổi\nĐộ dài tên: 2",
     "exercises": {
      "easy": "In câu chào bằng f-string.",
      "medium": "Thẻ giới thiệu ba thông tin bằng f-string.",
      "hard": "Đếm độ dài chuỗi và viết hoa toàn bộ.",
      "deep": "Định dạng điểm trung bình hai chữ số thập phân trong f-string."
     }
    },
    {
     "code": "7.6",
     "title": "if trong Python",
     "grades": [
      4,
      5
     ],
     "model": "pyrun",
     "goal": "if/elif/else với dấu hai chấm và thụt lề: thụt lề quyết định lệnh nào thuộc nhánh nào.",
     "situation": "Chương trình xếp loại của em in cả 'Giỏi' lẫn 'Trung bình' cho cùng một điểm.",
     "predict": {
      "q": "Điều gì quyết định một dòng lệnh thuộc nhánh if trong Python?",
      "options": [
       "Màu chữ của dòng lệnh",
       "Độ thụt lề của dòng đó so với dòng if",
       "Dấu chấm phẩy cuối dòng"
      ],
      "answer": 1,
      "explain": "Python dùng thụt lề thay ngoặc nhọn: dòng thụt vào thuộc khối if, dòng thẳng hàng là ngoài khối."
     },
     "observe": "Kéo các dòng lệnh thụt ra thụt vào và chạy: kết quả đổi theo cấu trúc thụt lề.",
     "explain": "Cú pháp điều kiện Python: if điều kiện: rồi các dòng thụt 4 khoảng trắng. elif cho nhánh tiếp, else cho còn lại.",
     "misconception": {
      "wrong": "Thụt lề chỉ để code đẹp, Python không quan tâm.",
      "right": "Thụt lề là cú pháp bắt buộc; thụt sai là chương trình chạy khác ý hoặc báo lỗi."
     },
     "apply": "Xếp loại điểm ba mức bằng if/elif/else.",
     "links": [
      "7.5",
      "7.7",
      "8.6"
     ],
     "slug": "if-trong-python",
     "scratch": [
      "khi bấm cờ xanh",
      "nếu <(điểm) >= [9]> thì",
      "  nói [Giỏi] trong 2 giây",
      "không thì",
      "  nói [Cố gắng nhé] trong 2 giây"
     ],
     "python": "diem = 8\nif diem >= 9:\n    print('Giỏi')\nelif diem >= 7:\n    print('Khá')\nelse:\n    print('Cố gắng nhé')",
     "pyout": "Khá",
     "exercises": {
      "easy": "Kiểm tra số dương, âm hay bằng 0.",
      "medium": "Xếp loại bốn mức bằng elif.",
      "hard": "Tìm lỗi thụt lề trong đoạn code cho sẵn.",
      "deep": "Điều kiện lồng nhau kiểm tra tuổi và chiều cao đi tàu lượn."
     }
    },
    {
     "code": "7.7",
     "title": "for và range",
     "grades": [
      4,
      5
     ],
     "model": "pyrun",
     "goal": "for duyệt từng phần tử; range(n) cho dãy 0 đến n-1, range(a, b) từ a đến b-1.",
     "situation": "Em in số 1 đến 5 bằng range(5) nhưng máy in 0 đến 4.",
     "predict": {
      "q": "Muốn in 1, 2, 3, 4, 5 dùng range nào?",
      "options": [
       "range(5)",
       "range(1, 5)",
       "range(1, 6)"
      ],
      "answer": 2,
      "explain": "range dừng trước số cuối: range(1, 6) cho 1 đến 5."
     },
     "observe": "Thanh số range hiện rõ điểm bắt đầu và điểm dừng bị loại trừ; kéo hai đầu xem dãy thay đổi.",
     "explain": "for + range là vòng lặp đếm của Python. Nhớ quy tắc: bắt đầu gồm, kết thúc loại. range có thêm bước nhảy range(0, 10, 2).",
     "misconception": {
      "wrong": "range(5) cho các số 1 đến 5.",
      "right": "range(5) cho 0, 1, 2, 3, 4 — bắt đầu từ 0 và dừng trước 5."
     },
     "apply": "In bảng cửu chương 7 bằng for và range.",
     "links": [
      "7.6",
      "7.8",
      "8.7"
     ],
     "slug": "for-va-range",
     "scratch": [
      "khi bấm cờ xanh",
      "đặt [đếm] thành [1]",
      "lặp lại (10) lần",
      "  nói ((7) * (đếm)) trong 1 giây",
      "  thay đổi [đếm] một lượng (1)"
     ],
     "python": "for i in range(1, 11):\n    print('7 x', i, '=', 7 * i)",
     "pyout": "7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56\n7 x 9 = 63\n7 x 10 = 70",
     "exercises": {
      "easy": "In số 1 đến 10 bằng range.",
      "medium": "Tính tổng 1 đến 100 bằng vòng for.",
      "hard": "In số chẵn từ 2 đến 20 bằng bước nhảy.",
      "deep": "Duyệt danh sách tên và chào từng bạn."
     }
    },
    {
     "code": "7.8",
     "title": "while trong Python",
     "grades": [
      4,
      5
     ],
     "model": "pyrun",
     "goal": "while lặp khi điều kiện còn đúng; phải có lệnh làm điều kiện tiến tới sai để tránh lặp vô hạn.",
     "situation": "Chương trình đếm ngược của em chạy mãi không dừng, phải tắt máy.",
     "predict": {
      "q": "Thiếu điều gì làm vòng while đếm ngược chạy vô hạn?",
      "options": [
       "Lệnh giảm biến đếm trong vòng lặp để điều kiện dần thành sai",
       "Câu lệnh print trong vòng lặp",
       "Dấu hai chấm sau while"
      ],
      "answer": 0,
      "explain": "while chỉ dừng khi điều kiện sai; không thay đổi biến điều kiện là lặp mãi mãi."
     },
     "observe": "Vòng while quay, biến đếm giảm dần tới 0 và vòng dừng; bỏ lệnh giảm, vòng quay không nghỉ.",
     "explain": "while hợp khi chưa biết số lượt: đoán số, chờ nhập đúng. Luôn tự hỏi: điều gì làm vòng lặp này dừng?",
     "misconception": {
      "wrong": "while tự dừng sau 100 vòng cho an toàn.",
      "right": "while không tự dừng; điều kiện không đổi thì chạy đến khi tắt chương trình."
     },
     "apply": "Đếm ngược 5 đến 1 rồi in 'Phóng!'.",
     "links": [
      "7.7",
      "7.9",
      "8.8"
     ],
     "slug": "while-trong-python",
     "scratch": [
      "khi bấm cờ xanh",
      "đặt [đếm] thành [5]",
      "lặp lại cho đến khi <(đếm) = [0]>",
      "  nói (đếm) trong 1 giây",
      "  thay đổi [đếm] một lượng (-1)"
     ],
     "python": "dem = 5\nwhile dem > 0:\n    print(dem)\n    dem -= 1\nprint('Phóng!')",
     "pyout": "5\n4\n3\n2\n1\nPhóng!",
     "exercises": {
      "easy": "Đếm tăng bằng while đến 10.",
      "medium": "Cộng dồn đến khi tổng vượt 50.",
      "hard": "Tìm vòng while vô hạn trong code cho sẵn và sửa.",
      "deep": "Trò đoán số bằng while với số đoán sẵn trong danh sách."
     }
    },
    {
     "code": "7.9",
     "title": "Danh sách Python",
     "grades": [
      4,
      5
     ],
     "model": "pyrun",
     "goal": "list Python: tạo bằng ngoặc vuông, chỉ số từ 0, thêm bằng append, duyệt bằng for.",
     "situation": "Em lấy phần tử đầu tiên bằng danh_sach[1] và nhận về món thứ hai.",
     "predict": {
      "q": "Phần tử đầu tiên của list Python ở chỉ số nào?",
      "options": [
       "1",
       "0",
       "-1"
      ],
      "answer": 1,
      "explain": "Python đếm từ 0: phần tử đầu chỉ số 0, phần tử cuối chỉ số -1 hoặc len-1."
     },
     "observe": "Danh sách hiện các ô đánh số 0, 1, 2; chạm ô đầu tiên, chỉ số 0 sáng lên.",
     "explain": "list là danh sách Scratch phiên bản Python, mạnh hơn: append thêm, remove xóa, sort sắp xếp, in kiểm tra tồn tại.",
     "misconception": {
      "wrong": "Chỉ số list bắt đầu từ 1 như Scratch.",
      "right": "Python bắt đầu từ 0; đây là khác biệt hay gây lỗi nhất khi chuyển từ Scratch sang."
     },
     "apply": "Tạo danh sách điểm, thêm điểm mới, tính trung bình.",
     "links": [
      "7.8",
      "7.10",
      "8.9"
     ],
     "slug": "danh-sach-python",
     "scratch": [
      "khi bấm cờ xanh",
      "thêm [9] vào [điểm]",
      "thêm [8] vào [điểm]",
      "nói (mục (1) của [điểm]) trong 2 giây"
     ],
     "python": "diem = [9, 8, 10]\ndiem.append(7)\nprint('Danh sách điểm:', diem)\nprint('Trung bình:', sum(diem) / len(diem))",
     "pyout": "Danh sách điểm: [9, 8, 10, 7]\nTrung bình: 8.5",
     "exercises": {
      "easy": "Tạo list 4 môn học và in môn đầu tiên.",
      "medium": "Thêm, xóa phần tử khỏi list.",
      "hard": "Tính tổng và trung bình list điểm.",
      "deep": "Tìm điểm cao nhất và thấp nhất trong list."
     }
    },
    {
     "code": "7.10",
     "title": "Dự án Python đầu tiên",
     "grades": [
      4,
      5
     ],
     "model": "project",
     "goal": "Ghép print, biến, điều kiện, vòng lặp, list thành chương trình hoàn chỉnh đầu tiên: trắc nghiệm mini.",
     "situation": "Em học từng lệnh riêng lẻ thì hiểu, ghép thành chương trình thật lại không biết bắt đầu.",
     "predict": {
      "q": "Thứ tự xây chương trình trắc nghiệm mini nào hợp lí?",
      "options": [
       "Báo kết quả trước rồi mới hỏi",
       "Viết phần trang trí trước, logic tính sau",
       "Danh sách câu hỏi, vòng lặp hỏi từng câu, kiểm tra đáp án, cộng điểm, báo kết quả"
      ],
      "answer": 2,
      "explain": "Chương trình hoàn chỉnh có luồng rõ: dữ liệu, vòng lặp xử lí, điều kiện chấm, kết quả cuối."
     },
     "observe": "Chạy trắc nghiệm mini ba câu: điểm cập nhật sau mỗi câu, tổng kết hiện ở cuối.",
     "explain": "Dự án đầu tiên không cần lớn, cần trọn vẹn: chạy được từ đầu đến cuối. Mỗi lệnh đã học đều có chỗ trong một chương trình thật.",
     "misconception": {
      "wrong": "Phải học hết Python mới làm được dự án.",
      "right": "Dự án nhỏ dùng đúng phần đã học; học tới đâu làm dự án tới đó mới nhớ lâu."
     },
     "apply": "Mở rộng trắc nghiệm mini thành 5 câu hỏi của riêng em.",
     "links": [
      "7.9",
      "7.1",
      "8.10"
     ],
     "slug": "du-an-python-dau-tien",
     "scratch": [
      "khi bấm cờ xanh",
      "đặt [điểm] thành [0]",
      "hỏi [2 + 3 bằng mấy?] và đợi",
      "nếu <(trả lời) = [5]> thì",
      "  thay đổi [điểm] một lượng (1)",
      "nói (điểm) trong 2 giây"
     ],
     "python": "cau_hoi = [('2 + 3 = ?', '5'), ('4 x 2 = ?', '8'), ('10 - 6 = ?', '4')]\ntra_loi = ['5', '8', '3']\ndiem = 0\nfor i in range(len(cau_hoi)):\n    print(cau_hoi[i][0], 'Bạn trả lời:', tra_loi[i])\n    if tra_loi[i] == cau_hoi[i][1]:\n        diem += 1\nprint('Điểm của bạn:', diem, '/', len(cau_hoi))",
     "pyout": "2 + 3 = ? Bạn trả lời: 5\n4 x 2 = ? Bạn trả lời: 8\n10 - 6 = ? Bạn trả lời: 3\nĐiểm của bạn: 2 / 3",
     "exercises": {
      "easy": "Trắc nghiệm 3 câu chạy trọn vẹn.",
      "medium": "Thêm phản hồi đúng/sai từng câu.",
      "hard": "Xếp loại theo điểm cuối chương trình.",
      "deep": "Thêm câu hỏi từ danh sách của em và chơi thử với bạn."
     }
    }
   ]
  },
  {
   "id": 8,
   "name": "Python nâng cao",
   "tag": "Lên trình kĩ sư nhí",
   "color": "#6366f1",
   "status": "sau",
   "desc": "Hàm, từ điển, tệp, ngoại lệ, lớp và thuật toán kinh điển: bộ công cụ để viết chương trình thật sự hữu ích.",
   "slug": "python-nang-cao",
   "nodes": [
    {
     "code": "8.1",
     "title": "Hàm def",
     "grades": [
      5
     ],
     "model": "func",
     "goal": "Định nghĩa hàm bằng def, tham số trong ngoặc, return trả kết quả; gọi hàm nhiều lần với dữ liệu khác nhau.",
     "situation": "Ba chỗ trong chương trình cùng tính diện tích, em chép cùng công thức ba lần và sửa sót một chỗ.",
     "predict": {
      "q": "Hàm def giải quyết việc chép công thức thế nào?",
      "options": [
       "Định nghĩa một lần, gọi ba lần; sửa công thức một chỗ, cả ba lần gọi đúng theo",
       "Hàm tự tìm và sửa mọi chỗ chép",
       "Hàm làm chương trình dài hơn nên tốt hơn"
      ],
      "answer": 0,
      "explain": "Hàm gom logic lặp lại thành một định nghĩa duy nhất có tên."
     },
     "observe": "Ba lần gọi hàm diện tích với số khác nhau; sửa công thức trong hàm, cả ba kết quả cập nhật.",
     "explain": "def tên_hàm(tham_số): rồi thân hàm thụt lề, return kết quả. Hàm tốt làm một việc, tên nói rõ việc đó.",
     "misconception": {
      "wrong": "Hàm chỉ chạy khi định nghĩa xong là tự chạy luôn.",
      "right": "Định nghĩa chỉ đăng kí hàm; phải gọi tên hàm mới thực thi thân hàm."
     },
     "apply": "Viết hàm tính chu vi hình tròn và gọi với ba bán kính.",
     "links": [
      "8.10",
      "8.2",
      "9.1"
     ],
     "slug": "ham-def",
     "scratch": [
      "định nghĩa diện tích (dài) (rộng)",
      "đặt [kết quả] thành ((dài) * (rộng))",
      "khi bấm cờ xanh",
      "diện tích (5) (3)"
     ],
     "python": "def dien_tich(dai, rong):\n    return dai * rong\nfor cap in [(5, 3), (10, 4), (7, 7)]:\n    print(cap, '-> diện tích', dien_tich(cap[0], cap[1]))",
     "pyout": "(5, 3) -> diện tích 15\n(10, 4) -> diện tích 40\n(7, 7) -> diện tích 49",
     "exercises": {
      "easy": "Hàm chào nhận tên và trả lời chào.",
      "medium": "Hàm kiểm tra số chẵn trả True/False.",
      "hard": "Hàm tính điểm trung bình của một list.",
      "deep": "Thiết kế ba hàm cho chương trình quản lí điểm."
     }
    },
    {
     "code": "8.2",
     "title": "Từ điển dict",
     "grades": [
      5
     ],
     "model": "varbox",
     "goal": "dict lưu cặp khóa–giá trị: tra cứu theo tên thay vì vị trí, hợp cho hồ sơ và bảng tra.",
     "situation": "Hồ sơ học sinh lưu bằng list, em phải nhớ vị trí 0 là tên, 1 là tuổi, rất dễ nhầm.",
     "predict": {
      "q": "dict giúp hồ sơ học sinh rõ ràng hơn list thế nào?",
      "options": [
       "dict tự sắp xếp học sinh theo tên",
       "Mỗi dữ liệu có khóa tên như 'ten', 'tuoi' nên tra đúng thứ cần, không nhớ vị trí",
       "dict chứa được nhiều học sinh hơn list"
      ],
      "answer": 1,
      "explain": "Khóa có tên tự giải thích dữ liệu; list chỉ có vị trí vô nghĩa."
     },
     "observe": "Hồ sơ hiện dạng khóa–giá trị; tra khóa 'diem' sáng đúng ô điểm.",
     "explain": "dict là bảng tra cứu: khóa duy nhất, giá trị bất kì. Thêm, sửa, tra, kiểm tra khóa tồn tại bằng in.",
     "misconception": {
      "wrong": "Khóa trong dict được trùng nhau thoải mái.",
      "right": "Khóa trùng sẽ ghi đè giá trị cũ; mỗi khóa chỉ giữ một giá trị."
     },
     "apply": "Tạo dict hồ sơ của em và in từng thông tin theo khóa.",
     "links": [
      "8.1",
      "8.3",
      "9.2"
     ],
     "slug": "tu-dien-dict",
     "scratch": [
      "khi bấm cờ xanh",
      "đặt [tên] thành [An]",
      "đặt [tuổi] thành [10]",
      "nói (tên) trong 2 giây"
     ],
     "python": "hoc_sinh = {'ten': 'An', 'tuoi': 10, 'diem': 9}\nprint('Tên:', hoc_sinh['ten'])\nprint('Điểm:', hoc_sinh['diem'])\nhoc_sinh['diem'] = 10\nprint('Điểm sau khi sửa:', hoc_sinh['diem'])",
     "pyout": "Tên: An\nĐiểm: 9\nĐiểm sau khi sửa: 10",
     "exercises": {
      "easy": "Tạo dict thông tin một quyển sách.",
      "medium": "Thêm khóa mới vào dict.",
      "hard": "Đếm số lần xuất hiện của từng màu bằng dict.",
      "deep": "Quản lí điểm cả lớp bằng dict tên–điểm."
     }
    },
    {
     "code": "8.3",
     "title": "Tuple và set",
     "grades": [
      5
     ],
     "model": "varbox",
     "goal": "tuple là dãy không đổi được cho dữ liệu cố định; set là tập không trùng cho việc loại bỏ lặp và kiểm tra thuộc.",
     "situation": "Danh sách bạn đăng kí câu lạc bộ có tên trùng ba lần, em đếm sĩ số sai.",
     "predict": {
      "q": "Cấu trúc nào loại bỏ tên trùng nhanh nhất?",
      "options": [
       "Sắp xếp rồi nhìn bằng mắt",
       "Xóa tay từng tên trùng",
       "Chuyển danh sách thành set, phần tử trùng tự biến mất"
      ],
      "answer": 2,
      "explain": "set theo định nghĩa không chứa phần tử trùng; chuyển đổi là lọc trùng tức thì."
     },
     "observe": "Danh sách tên đổ vào set: tên trùng chồng lên nhau thành một, số lượng giảm đúng.",
     "explain": "Ba anh em: list có thứ tự đổi được, tuple có thứ tự không đổi, set không thứ tự không trùng. Chọn theo tính chất dữ liệu.",
     "misconception": {
      "wrong": "set giữ nguyên thứ tự như list.",
      "right": "set không cam kết thứ tự; cần thứ tự thì dùng list."
     },
     "apply": "Lọc trùng danh sách màu yêu thích của lớp bằng set.",
     "links": [
      "8.2",
      "8.4",
      "9.3"
     ],
     "slug": "tuple-va-set",
     "scratch": [
      "khi bấm cờ xanh",
      "xóa tất cả khỏi [đăng kí]",
      "thêm [An] vào [đăng kí]",
      "thêm [An] vào [đăng kí]"
     ],
     "python": "dang_ki = ['An', 'Bình', 'An', 'Chi', 'Bình']\nduy_nhat = set(dang_ki)\nprint('Số bạn đăng kí thật:', len(duy_nhat))\nprint(sorted(duy_nhat))\ntoa_do = (150, 100)\nprint('Tọa độ cố định:', toa_do)",
     "pyout": "Số bạn đăng kí thật: 3\n['An', 'Bình', 'Chi']\nTọa độ cố định: (150, 100)",
     "exercises": {
      "easy": "Tạo tuple tọa độ và in ra.",
      "medium": "Lọc trùng một list bằng set.",
      "hard": "Kiểm tra một tên có trong set không.",
      "deep": "So sánh list, tuple, set bằng bảng của em."
     }
    },
    {
     "code": "8.4",
     "title": "Đọc ghi tệp",
     "grades": [
      5
     ],
     "model": "pyrun",
     "goal": "Lưu dữ liệu vào tệp để giữ qua các lần chạy: mở, ghi, đóng; đọc lại và xử lí từng dòng.",
     "situation": "Điểm cao của trò chơi mất mỗi lần tắt chương trình vì chỉ nằm trong biến.",
     "predict": {
      "q": "Cách nào giữ điểm cao qua các lần chạy chương trình?",
      "options": [
       "Ghi điểm cao vào tệp, lần chạy sau đọc tệp lên so sánh",
       "Giữ chương trình chạy mãi không tắt",
       "In điểm ra giấy rồi nhập lại"
      ],
      "answer": 0,
      "explain": "Tệp là bộ nhớ lâu dài của chương trình; biến chỉ sống trong một lần chạy."
     },
     "observe": "Ghi điểm vào tệp, tắt chương trình, mở lại: điểm cao đọc lên nguyên vẹn.",
     "explain": "Làm việc với tệp theo nhịp mở–xử lí–đóng, tốt nhất dùng with. Bản chạy mẫu ở đây dùng bộ nhớ đệm thay tệp thật để chạy tự động, logic đọc ghi từng dòng giữ nguyên.",
     "misconception": {
      "wrong": "Ghi tệp xong không cần đóng, dữ liệu tự lưu hết.",
      "right": "Không đóng tệp có thể mất dữ liệu chưa ghi xong; with tự đóng an toàn."
     },
     "apply": "Lưu danh sách điểm vào tệp và đọc lại tính trung bình.",
     "links": [
      "8.3",
      "8.5",
      "9.4"
     ],
     "slug": "doc-ghi-tep",
     "scratch": [
      "khi bấm cờ xanh",
      "đặt [điểm cao] thành (điểm)",
      "nói (điểm cao) trong 2 giây"
     ],
     "python": "import io\ntep = io.StringIO()\ntep.write('An 9\\nBình 8\\nChi 10\\n')\ntep.seek(0)\ntong = 0\nso_dong = 0\nfor dong in tep:\n    ten, diem = dong.split()\n    tong += int(diem)\n    so_dong += 1\n    print(ten, diem)\nprint('Trung bình:', tong / so_dong)",
     "pyout": "An 9\nBình 8\nChi 10\nTrung bình: 9.0",
     "exercises": {
      "easy": "Ghi ba dòng chữ vào tệp.",
      "medium": "Đọc tệp và in từng dòng.",
      "hard": "Lưu điểm cao, đọc lại ở lần chạy sau.",
      "deep": "Đếm số dòng và số từ trong tệp văn bản."
     }
    },
    {
     "code": "8.5",
     "title": "Ngoại lệ try–except",
     "grades": [
      5
     ],
     "model": "debug",
     "goal": "try/except bắt lỗi khi chạy để chương trình xử lí nhẹ nhàng thay vì sụp đổ.",
     "situation": "Bạn nhập chữ vào ô số, chương trình sụp với màn hình lỗi đỏ đáng sợ.",
     "predict": {
      "q": "Cách nào giúp chương trình không sụp khi nhập sai kiểu?",
      "options": [
       "Cấm bạn nhập chữ bằng cách giấu bàn phím",
       "Bọc phần đổi số trong try, except ValueError thì nhắc nhập lại",
       "Bỏ qua mọi lỗi và tính tiếp bằng số 0"
      ],
      "answer": 1,
      "explain": "try/except biến lỗi sụp đổ thành tình huống xử lí được: báo rõ và cho cơ hội sửa."
     },
     "observe": "Nhập chữ: chương trình bắt lỗi, hiện lời nhắc thân thiện thay vì màn hình đỏ.",
     "explain": "Ngoại lệ là lỗi lúc chạy: chia cho 0, đổi chữ thành số, tệp không tồn tại. Bắt đúng loại lỗi, xử lí rõ ràng, không nuốt lỗi im lặng.",
     "misconception": {
      "wrong": "try/except dùng để che giấu mọi lỗi cho chương trình trông hoàn hảo.",
      "right": "Nó để xử lí lỗi dự đoán được một cách tử tế; che giấu lỗi thật làm chương trình sai âm thầm."
     },
     "apply": "Bọc phép chia trong try/except ZeroDivisionError.",
     "links": [
      "8.4",
      "8.6",
      "9.5"
     ],
     "slug": "ngoai-le-try-except",
     "scratch": [
      "khi bấm cờ xanh",
      "hỏi [Nhập một số?] và đợi",
      "nếu <(trả lời) là số> thì",
      "  nói [Cảm ơn!] trong 2 giây"
     ],
     "python": "du_lieu = ['10', 'mười', '7']\nfor x in du_lieu:\n    try:\n        so = int(x)\n        print(x, '-> số', so)\n    except ValueError:\n        print(x, 'không phải số, bỏ qua')",
     "pyout": "10 -> số 10\nmười không phải số, bỏ qua\n7 -> số 7",
     "exercises": {
      "easy": "Bắt lỗi chia cho 0.",
      "medium": "Đổi chuỗi thành số an toàn bằng try/except.",
      "hard": "Vòng hỏi lại đến khi nhập đúng số, dùng try/except.",
      "deep": "Phân biệt lỗi cú pháp và ngoại lệ lúc chạy."
     }
    },
    {
     "code": "8.6",
     "title": "Lớp và đối tượng",
     "grades": [
      5
     ],
     "model": "func",
     "goal": "class là khuôn, đối tượng là sản phẩm từ khuôn: mỗi đối tượng giữ dữ liệu riêng và hành vi chung.",
     "situation": "Vườn trường có 20 cây con, em tạo 20 bộ biến chiều cao, vị trí riêng lẻ và rối tung.",
     "predict": {
      "q": "class CayCon giúp quản lí 20 cây con gọn thế nào?",
      "options": [
       "class làm cây con tự biến mất",
       "class gộp 20 cây con thành một cây duy nhất",
       "Mỗi cây con là một đối tượng từ cùng khuôn: dữ liệu riêng, hành vi chung, tạo thêm chỉ một dòng"
      ],
      "answer": 2,
      "explain": "Khuôn class định nghĩa thuộc tính và hành vi; mỗi đối tượng là một thể hiện độc lập."
     },
     "observe": "Khuôn cây con tạo ra từng đối tượng với chiều cao và vị trí riêng; gọi hành vi tưới nước cho từng cây.",
     "explain": "Lập trình hướng đối tượng gom dữ liệu và hành vi vào một gói. __init__ khởi tạo, self là chính đối tượng đó.",
     "misconception": {
      "wrong": "Đối tượng và class là một, gọi tên nào cũng vậy.",
      "right": "class là khuôn thiết kế; đối tượng là vật thật tạo từ khuôn, mỗi vật dữ liệu riêng."
     },
     "apply": "Tạo class HocSinh với tên, điểm và phương thức giới thiệu.",
     "links": [
      "8.5",
      "8.7",
      "9.6"
     ],
     "slug": "lop-va-doi-tuong",
     "scratch": [
      "khi bấm cờ xanh",
      "tạo bản sao của [chính tôi]",
      "khi tôi bắt đầu là một bản sao",
      "đặt [điểm] thành [100]"
     ],
     "python": "class CayCon:\n    def __init__(self, ten, chieu_cao):\n        self.ten = ten\n        self.chieu_cao = chieu_cao\n    def gioi_thieu(self):\n        print(self.ten, 'cao', self.chieu_cao, 'cm')\ncay1 = CayCon('Cây xoài', 50)\ncay2 = CayCon('Cây phượng', 80)\ncay1.gioi_thieu()\ncay2.gioi_thieu()",
     "pyout": "Cây xoài cao 50 cm\nCây phượng cao 80 cm",
     "exercises": {
      "easy": "Tạo class Sach với tên và tác giả.",
      "medium": "Thêm phương thức cho class của em.",
      "hard": "Tạo ba đối tượng từ một class.",
      "deep": "Thêm thuộc tính điểm và phương thức cộng điểm."
     }
    },
    {
     "code": "8.7",
     "title": "Thuật toán kinh điển",
     "grades": [
      5
     ],
     "model": "flow",
     "goal": "Các thuật toán nền tảng: tìm lớn nhất, tính tổng, đếm, đảo ngược — mẫu giải quyết dùng khắp nơi.",
     "situation": "Mỗi bài toán dãy số em lại nghĩ cách giải từ đầu, dù chúng giống nhau đến lạ.",
     "predict": {
      "q": "Bài tìm điểm cao nhất, tính tổng điểm, đếm bạn đạt giỏi có điểm chung gì?",
      "options": [
       "Đều duyệt dãy một lượt, giữ một biến kết quả cập nhật dần",
       "Đều cần sắp xếp dãy trước",
       "Đều phải dùng vòng lặp lồng nhau"
      ],
      "answer": 0,
      "explain": "Mẫu duyệt một lượt giữ biến tích lũy giải cả họ bài toán dãy số."
     },
     "observe": "Dãy điểm chạy qua ba thuật toán cùng lúc: tổng tăng, lớn nhất cập nhật, bộ đếm giỏi nhích lên.",
     "explain": "Thuật toán kinh điển là vốn liếng: duyệt tích lũy, tìm cực trị, đếm điều kiện, đảo ngược. Nhận diện mẫu bài toán là chọn đúng thuật toán.",
     "misconception": {
      "wrong": "Mỗi bài toán cần một thuật toán hoàn toàn mới.",
      "right": "Phần lớn bài toán là biến thể của vài mẫu kinh điển; giỏi là nhận ra mẫu quen trong bài lạ."
     },
     "apply": "Viết chương trình duyệt điểm cho ra tổng, cao nhất, số bạn giỏi trong một lượt.",
     "links": [
      "8.6",
      "8.8",
      "9.7"
     ],
     "slug": "thuat-toan-kinh-dien",
     "scratch": [
      "khi bấm cờ xanh",
      "đặt [tổng] thành [0]",
      "đặt [lớn nhất] thành [0]",
      "lặp lại (số mục của [điểm]) lần",
      "  thay đổi [tổng] một lượng (mục (đếm) của [điểm])"
     ],
     "python": "diem = [7, 9, 8, 10, 6, 9]\ntong = 0\nlon_nhat = diem[0]\nso_gioi = 0\nfor d in diem:\n    tong += d\n    if d > lon_nhat:\n        lon_nhat = d\n    if d >= 9:\n        so_gioi += 1\nprint('Tổng:', tong, '- Cao nhất:', lon_nhat, '- Số bạn giỏi:', so_gioi)",
     "pyout": "Tổng: 49 - Cao nhất: 10 - Số bạn giỏi: 3",
     "exercises": {
      "easy": "Tìm số nhỏ nhất trong dãy.",
      "medium": "Đếm số chẵn trong dãy.",
      "hard": "Đảo ngược một dãy số.",
      "deep": "Gộp ba thuật toán duyệt vào một chương trình."
     }
    },
    {
     "code": "8.8",
     "title": "Sắp xếp",
     "grades": [
      5
     ],
     "model": "flow",
     "goal": "Sắp xếp đưa dữ liệu vào thứ tự: hiểu ý tưởng đổi chỗ cặp kề nhau trước khi dùng sort() sẵn.",
     "situation": "Bảng xếp hạng điểm của lớp lộn xộn, không biết ai đứng đầu.",
     "predict": {
      "q": "Thuật toán sắp xếp nổi bọt hoạt động thế nào?",
      "options": [
       "Xáo trộn dãy đến khi tình cờ có thứ tự",
       "So sánh từng cặp kề nhau, sai thứ tự thì đổi chỗ, lặp đến khi dãy có thứ tự",
       "Xóa các số nhỏ cho dãy tự có thứ tự"
      ],
      "answer": 1,
      "explain": "Đổi chỗ cặp kề đẩy số lớn dần về cuối như bong bóng nổi lên."
     },
     "observe": "Dãy số xáo trộn: từng cặp kề so sánh và đổi chỗ, số lớn nhất trôi về cuối sau mỗi lượt.",
     "explain": "Hiểu thuật toán sắp xếp bằng tay giúp hiểu chi phí và tính đúng đắn; khi làm thật dùng sorted() nhanh và chắc chắn.",
     "misconception": {
      "wrong": "sort() của Python là phép màu không tốn thời gian.",
      "right": "Đằng sau sort() là thuật toán thật chạy nhiều bước; dữ liệu càng lớn càng tốn thời gian."
     },
     "apply": "Sắp xếp điểm lớp giảm dần và in ba bạn đầu bảng.",
     "links": [
      "8.7",
      "8.9",
      "9.8"
     ],
     "slug": "sap-xep",
     "scratch": [
      "khi bấm cờ xanh",
      "đặt [đếm] thành [1]",
      "lặp lại ((số mục của [điểm]) - (1)) lần",
      "  nếu <(mục (đếm) của [điểm]) < (mục ((đếm) + (1)) của [điểm])> thì",
      "    đổi chỗ hai mục kề nhau"
     ],
     "python": "diem = [7, 9, 8, 10, 6]\nn = len(diem)\nfor i in range(n):\n    for j in range(n - 1):\n        if diem[j] < diem[j + 1]:\n            diem[j], diem[j + 1] = diem[j + 1], diem[j]\nprint('Điểm giảm dần:', diem)\nprint('Ba bạn đầu bảng:', diem[:3])",
     "pyout": "Điểm giảm dần: [10, 9, 8, 7, 6]\nBa bạn đầu bảng: [10, 9, 8]",
     "exercises": {
      "easy": "Sắp xếp tăng dần bằng sorted.",
      "medium": "Mô phỏng nổi bọt một lượt bằng tay.",
      "hard": "Xếp hạng tên theo điểm bằng dict và sort.",
      "deep": "So sánh số lần đổi chỗ của hai dãy khác nhau."
     }
    },
    {
     "code": "8.9",
     "title": "Tìm kiếm",
     "grades": [
      5
     ],
     "model": "flow",
     "goal": "Tìm tuần tự quét từng phần tử; tìm nhị phân chia đôi dãy đã sắp xếp, nhanh hơn hẳn.",
     "situation": "Tìm tên bạn trong danh bạ 1000 người, em đọc từ đầu đến cuối mất cả buổi.",
     "predict": {
      "q": "Tìm nhị phân trong danh bạ đã sắp xếp hoạt động thế nào?",
      "options": [
       "Đọc nhanh gấp đôi từ đầu",
       "Mở trang ngẫu nhiên đến khi trúng",
       "Mở giữa, so sánh, loại bỏ nửa không chứa tên, lặp lại với nửa còn lại"
      ],
      "answer": 2,
      "explain": "Chia đôi mỗi bước làm 1000 tên còn 500, 250, 125... chỉ khoảng 10 bước là thấy."
     },
     "observe": "Danh bạ thu hẹp một nửa sau mỗi lần so sánh; bộ đếm bước dừng ở con số nhỏ bất ngờ.",
     "explain": "Tìm nhị phân cần dãy đã sắp xếp. Sức mạnh chia đôi là ý tưởng lớn của thuật toán: dữ liệu gấp đôi chỉ thêm một bước.",
     "misconception": {
      "wrong": "Tìm nhị phân dùng được cho mọi danh sách.",
      "right": "Chỉ dùng khi danh sách đã sắp xếp; chưa sắp xếp thì phải tìm tuần tự hoặc sắp xếp trước."
     },
     "apply": "Tìm một số trong dãy đã sắp xếp bằng chia đôi và đếm bước.",
     "links": [
      "8.8",
      "8.10",
      "9.9"
     ],
     "slug": "tim-kiem",
     "scratch": [
      "khi bấm cờ xanh",
      "đặt [trái] thành [1]",
      "đặt [phải] thành (số mục của [danh sách])",
      "lặp lại cho đến khi <(trái) > (phải)>",
      "  đặt [giữa] thành (((trái) + (phải)) / (2))"
     ],
     "python": "day = [3, 7, 12, 19, 25, 31, 42, 56, 68, 77]\ncan_tim = 42\ntrai, phai = 0, len(day) - 1\nbuoc = 0\nwhile trai <= phai:\n    buoc += 1\n    giua = (trai + phai) // 2\n    if day[giua] == can_tim:\n        print('Tìm thấy', can_tim, 'ở vị trí', giua, 'sau', buoc, 'buoc')\n        break\n    elif day[giua] < can_tim:\n        trai = giua + 1\n    else:\n        phai = giua - 1",
     "pyout": "Tìm thấy 42 ở vị trí 6 sau 4 buoc",
     "exercises": {
      "easy": "Tìm tuần tự một tên trong danh sách.",
      "medium": "Tìm nhị phân một số và đếm bước.",
      "hard": "So sánh số bước hai cách tìm trên 100 phần tử.",
      "deep": "Giải thích vì sao tìm nhị phân cần dãy đã sắp xếp."
     }
    },
    {
     "code": "8.10",
     "title": "Thư viện chuẩn",
     "grades": [
      5
     ],
     "model": "func",
     "goal": "Thư viện chuẩn Python cho sẵn math, random, datetime...: đứng trên vai người khổng lồ thay vì viết lại.",
     "situation": "Em tự viết hàm căn bậc hai bằng vòng lặp dài, kết quả vẫn sai số lớn.",
     "predict": {
      "q": "Cách nào tính căn bậc hai chính xác và gọn nhất trong Python?",
      "options": [
       "import math rồi dùng math.sqrt() của thư viện chuẩn",
       "Tự viết vòng lặp đoán căn",
       "Nhân số với chính nó đến khi gần đúng"
      ],
      "answer": 0,
      "explain": "Thư viện chuẩn đã kiểm chứng kĩ; dùng lại vừa nhanh vừa đúng."
     },
     "observe": "Kệ thư viện mở ra: math, random, datetime sáng lên; kéo hàm cần dùng vào chương trình.",
     "explain": "import mở kho công cụ có sẵn: math tính toán, random ngẫu nhiên, datetime ngày giờ, statistics thống kê. Biết thư viện có gì là một nửa sức mạnh Python.",
     "misconception": {
      "wrong": "Dùng thư viện là ăn gian, lập trình viên thật tự viết mọi thứ.",
      "right": "Chuyên nghiệp dùng thư viện đã kiểm chứng; tự viết lại thứ có sẵn là lãng phí và dễ sai."
     },
     "apply": "Dùng random và math trong một chương trình tung xúc xắc tính trung bình.",
     "links": [
      "8.9",
      "8.1",
      "9.10"
     ],
     "slug": "thu-vien-chuan",
     "scratch": [
      "khi bấm cờ xanh",
      "đặt [số] thành (số ngẫu nhiên từ (1) đến (6))",
      "nói (số) trong 2 giây"
     ],
     "python": "import random\nimport math\nrandom.seed(3)\nket_qua = [random.randint(1, 6) for _ in range(10)]\nprint('10 lần tung:', ket_qua)\nprint('Trung bình:', sum(ket_qua) / len(ket_qua))\nprint('Căn bậc hai của 2:', round(math.sqrt(2), 3))",
     "pyout": "10 lần tung: [2, 5, 5, 2, 3, 5, 4, 6, 5, 1]\nTrung bình: 3.8\nCăn bậc hai của 2: 1.414",
     "exercises": {
      "easy": "Dùng math tính diện tích hình tròn.",
      "medium": "Dùng random chọn bạn trực nhật.",
      "hard": "Dùng datetime in ngày hôm nay.",
      "deep": "Khám phá một mô-đun thư viện và trình bày hàm hay nhất."
     }
    }
   ]
  },
  {
   "id": 9,
   "name": "Gỡ lỗi và kiểm thử",
   "tag": "Thám tử của chương trình",
   "color": "#ef4444",
   "status": "sau",
   "desc": "Lỗi là chuyện thường ngày của lập trình viên. Khác biệt nằm ở cách đọc lỗi, truy vết và kiểm thử có hệ thống.",
   "slug": "go-loi-va-kiem-thu",
   "nodes": [
    {
     "code": "9.1",
     "title": "Đọc thông báo lỗi",
     "grades": [
      4,
      5
     ],
     "model": "debug",
     "goal": "Thông báo lỗi Python chỉ rõ tệp, dòng và loại lỗi: đọc dòng cuối trước, rồi tới số dòng.",
     "situation": "Màn hình đỏ đầy chữ tiếng Anh, em hoảng và tắt luôn chương trình.",
     "predict": {
      "q": "Khi Python báo lỗi, nên đọc phần nào trước tiên?",
      "options": [
       "Đọc từ dòng đầu tiên thật chậm như đọc truyện",
       "Dòng cuối cùng cho biết loại lỗi, rồi số dòng xảy ra lỗi",
       "Không đọc, bấm chạy lại vài lần hy vọng hết"
      ],
      "answer": 1,
      "explain": "Dòng cuối là kết luận của Python về lỗi; số dòng chỉ đúng chỗ cần sửa."
     },
     "observe": "Thông báo lỗi được tô sáng từng phần: tên tệp, số dòng, loại lỗi và mũi tên chỉ vị trí.",
     "explain": "Thông báo lỗi là bạn, không phải kẻ thù: nó nói lỗi gì, ở đâu. Đọc được lỗi là gỡ được nửa lỗi.",
     "misconception": {
      "wrong": "Thông báo lỗi dài nghĩa là chương trình hỏng nặng không sửa được.",
      "right": "Dài hay ngắn không nói độ nặng; thường chỉ một dòng sai gây cả trang báo lỗi."
     },
     "apply": "Chạy một chương trình cố ý sai và ghi lại loại lỗi cùng số dòng.",
     "links": [
      "9.10",
      "9.2",
      "10.1"
     ],
     "slug": "doc-thong-bao-loi",
     "scratch": [
      "khi bấm cờ xanh",
      "nói [Chạy thử và đọc lỗi] trong 2 giây"
     ],
     "python": "code_sai = 'print(xin chao)'\nprint('Dòng code:', code_sai)\ntry:\n    compile(code_sai, '<chuong trinh>', 'exec')\nexcept SyntaxError as e:\n    print('Loại lỗi:', type(e).__name__)\n    print('Dòng lỗi:', e.lineno)",
     "pyout": "Dòng code: print(xin chao)\nLoại lỗi: SyntaxError\nDòng lỗi: 1",
     "exercises": {
      "easy": "Gây một lỗi cú pháp và đọc thông báo.",
      "medium": "Phân biệt ba loại lỗi thường gặp.",
      "hard": "Tìm số dòng lỗi trong thông báo dài.",
      "deep": "Dịch một thông báo lỗi sang tiếng Việt dễ hiểu."
     }
    },
    {
     "code": "9.2",
     "title": "Lỗi thụt lề",
     "grades": [
      4,
      5
     ],
     "model": "debug",
     "goal": "IndentationError: dòng trong khối phải thụt đều 4 khoảng trắng, không trộn tab và khoảng trắng.",
     "situation": "Thêm một dòng vào if, chương trình báo IndentationError dù em thấy dòng đó đã thụt vào.",
     "predict": {
      "q": "Nguyên nhân nào hay gây lỗi thụt lề nhất?",
      "options": [
       "Dòng lệnh quá dài",
       "Tên biến quá ngắn",
       "Thụt không đều với các dòng cùng khối, hoặc trộn tab với khoảng trắng"
      ],
      "answer": 2,
      "explain": "Python so độ thụt chính xác: lệch một khoảng trắng cũng thành khối khác."
     },
     "observe": "Thước đo thụt lề hiện từng khoảng trắng; dòng lệch một ô sáng đỏ.",
     "explain": "Thụt lề là cấu trúc chương trình trong Python. Chuẩn 4 khoảng trắng mỗi cấp, editor tốt tự thụt đúng; đừng trộn tab.",
     "misconception": {
      "wrong": "Thụt lề lệch một chút máy vẫn hiểu ý mình.",
      "right": "Python không đoán ý: thụt lệch là lỗi hoặc chạy khác hẳn ý định."
     },
     "apply": "Sửa một đoạn code lỗi thụt lề cho chạy đúng.",
     "links": [
      "9.1",
      "9.3",
      "10.2"
     ],
     "slug": "loi-thut-le",
     "scratch": [
      "khi bấm cờ xanh",
      "nếu <(điểm) >= [5]> thì",
      "  nói [Đạt] trong 2 giây"
     ],
     "python": "code = 'if True:\\nprint(\"Đạt\")'\ntry:\n    compile(code, '<chuong trinh>', 'exec')\nexcept IndentationError:\n    print('Lỗi thụt lề: dòng trong if phải thụt vào')\ncode_dung = 'if True:\\n    print(\"Đạt\")'\nexec(code_dung)",
     "pyout": "Lỗi thụt lề: dòng trong if phải thụt vào\nĐạt",
     "exercises": {
      "easy": "Sửa lỗi thụt lề trong if.",
      "medium": "Thụt đúng hai cấp lồng nhau.",
      "hard": "Bật hiển thị khoảng trắng trong editor và kiểm tra.",
      "deep": "Giải thích vì sao trộn tab và khoảng trắng gây lỗi."
     }
    },
    {
     "code": "9.3",
     "title": "Thiếu dấu hai chấm",
     "grades": [
      4,
      5
     ],
     "model": "debug",
     "goal": "if, for, while, def đều kết thúc bằng dấu hai chấm trước khối thụt lề.",
     "situation": "Viết if diem >= 5 rồi xuống dòng thụt lề, Python báo SyntaxError.",
     "predict": {
      "q": "Dòng if đúng cú pháp Python là dòng nào?",
      "options": [
       "if diem >= 5:",
       "if diem >= 5",
       "if (diem >= 5) then"
      ],
      "answer": 0,
      "explain": "Dấu hai chấm báo hiệu khối lệnh thụt lề sắp bắt đầu; thiếu nó là lỗi cú pháp."
     },
     "observe": "Bốn dòng mở khối if, for, while, def cùng sáng dấu hai chấm ở cuối.",
     "explain": "Dấu hai chấm là dấu hiệu mở khối trong Python, thay cho ngoặc nhọn của ngôn ngữ khác. Thấy if/for/while/def là nhớ hai chấm.",
     "misconception": {
      "wrong": "Dấu hai chấm chỉ để trang trí cuối dòng.",
      "right": "Thiếu hai chấm chương trình không chạy được chút nào; nó là cú pháp bắt buộc."
     },
     "apply": "Viết bốn dòng mở khối đúng cú pháp: if, for, while, def.",
     "links": [
      "9.2",
      "9.4",
      "10.3"
     ],
     "slug": "thieu-dau-hai-cham",
     "scratch": [
      "khi bấm cờ xanh",
      "nếu <(điểm) >= [5]> thì",
      "  nói [Đạt, nhớ dấu hai chấm ở dòng if] trong 2 giây"
     ],
     "python": "diem = 7\nif diem >= 5:\n    print('Đạt')\nfor i in range(3):\n    print('Lan', i + 1)",
     "pyout": "Đạt\nLan 1\nLan 2\nLan 3",
     "exercises": {
      "easy": "Sửa dòng if thiếu hai chấm.",
      "medium": "Viết vòng for đúng cú pháp.",
      "hard": "Tìm ba chỗ thiếu hai chấm trong code cho sẵn.",
      "deep": "Giải thích vai trò dấu hai chấm cho bạn mới học."
     }
    },
    {
     "code": "9.4",
     "title": "Biến chưa gán",
     "grades": [
      4,
      5
     ],
     "model": "debug",
     "goal": "NameError khi dùng biến chưa gán hoặc gõ sai tên biến: kiểm tra chính tả và thứ tự gán.",
     "situation": "Chương trình báo NameError: name 'diem' is not defined dù em nhớ đã tạo biến điểm.",
     "predict": {
      "q": "Nguyên nhân nào hay gây NameError nhất?",
      "options": [
       "Máy tính hết bộ nhớ",
       "Gõ sai tên biến hoặc dùng biến trước khi gán giá trị",
       "Biến chứa số quá lớn"
      ],
      "answer": 1,
      "explain": "Python phân biệt từng chữ cái: diem và dien là hai biến khác nhau."
     },
     "observe": "Hai tên biến gần giống nhau đặt cạnh nhau, chữ khác biệt sáng lên; dòng gán nằm sau dòng dùng cũng bị chỉ ra.",
     "explain": "NameError nghĩa là Python chưa từng thấy tên đó. Kiểm tra: đã gán chưa, gõ đúng chưa, có lẫn dấu tiếng Việt không.",
     "misconception": {
      "wrong": "Python tự đoán biến em muốn dùng khi gõ gần đúng.",
      "right": "Python không đoán tên biến; sai một chữ là biến khác hẳn."
     },
     "apply": "Tìm và sửa lỗi NameError trong đoạn code cho sẵn.",
     "links": [
      "9.3",
      "9.5",
      "10.4"
     ],
     "slug": "bien-chua-gan",
     "scratch": [
      "khi bấm cờ xanh",
      "đặt [điểm] thành [9]",
      "nói (kết hợp [Điểm: ] (điểm)) trong 2 giây"
     ],
     "python": "diem = 9\nprint('Điểm của bạn:', diem)\ntry:\n    print(dien)\nexcept NameError:\n    print('Lỗi: biến dien chưa được gán - có phải bạn muốn diem?')",
     "pyout": "Điểm của bạn: 9\nLỗi: biến dien chưa được gán - có phải bạn muốn diem?",
     "exercises": {
      "easy": "Gây NameError rồi sửa.",
      "medium": "Kiểm tra thứ tự gán và dùng biến.",
      "hard": "Đặt tên biến nhất quán trong cả chương trình.",
      "deep": "Dùng gợi ý của editor tránh gõ sai tên biến."
     }
    },
    {
     "code": "9.5",
     "title": "Vòng lặp vô hạn",
     "grades": [
      4,
      5
     ],
     "model": "debug",
     "goal": "Nhận diện vòng lặp không có đường dừng và thêm điều kiện thoát hoặc biến đếm giới hạn.",
     "situation": "Chương trình chạy mãi, quạt máy kêu to, em không biết làm sao dừng.",
     "predict": {
      "q": "Dấu hiệu nào cho thấy vòng lặp vô hạn?",
      "options": [
       "Chương trình in ra nhiều dòng",
       "Chương trình chạy chậm hơn bình thường một chút",
       "Chương trình chạy không kết thúc và biến điều kiện không hề thay đổi"
      ],
      "answer": 2,
      "explain": "Điều kiện không tiến tới sai thì vòng lặp không bao giờ tự dừng."
     },
     "observe": "Vòng while quay với biến điều kiện đứng yên; thêm lệnh thay đổi, vòng dừng đúng lúc.",
     "explain": "Mọi vòng lặp phải trả lời được câu hỏi: điều gì làm nó dừng? Thêm giới hạn lượt tối đa là lưới an toàn khi chưa chắc.",
     "misconception": {
      "wrong": "Vòng lặp vô hạn chỉ xảy ra với while, for luôn an toàn.",
      "right": "for trên dãy khổng lồ cũng treo máy; nhưng while thiếu điều kiện dừng là thủ phạm kinh điển."
     },
     "apply": "Thêm giới hạn 1000 lượt cho một vòng while chưa chắc chắn.",
     "links": [
      "9.4",
      "9.6",
      "10.5"
     ],
     "slug": "vong-lap-vo-han",
     "scratch": [
      "khi bấm cờ xanh",
      "đặt [đếm] thành [0]",
      "lặp lại cho đến khi <(đếm) >= [10]>",
      "  thay đổi [đếm] một lượng (1)"
     ],
     "python": "dem = 0\ngioi_han = 1000\nwhile dem < 10 and dem < gioi_han:\n    dem += 1\nprint('Dừng sau', dem, 'vòng')",
     "pyout": "Dừng sau 10 vòng",
     "exercises": {
      "easy": "Nhận diện vòng while thiếu lệnh thay đổi.",
      "medium": "Thêm điều kiện dừng cho vòng lặp.",
      "hard": "Giới hạn lượt tối đa làm lưới an toàn.",
      "deep": "Giải thích cách dừng chương trình đang treo an toàn."
     }
    },
    {
     "code": "9.6",
     "title": "Kiểm tra biên",
     "grades": [
      5
     ],
     "model": "debug",
     "goal": "Lỗi hay trốn ở biên: giá trị 0, giá trị lớn nhất, danh sách rỗng, đúng ngưỡng chuyển trạng thái.",
     "situation": "Chương trình xếp loại đúng mọi điểm trừ điểm đúng 5 thì báo chưa đạt dù 5 là đạt.",
     "predict": {
      "q": "Ca kiểm tra nào bắt được lỗi ở ngưỡng điểm 5?",
      "options": [
       "Thử đúng điểm 5, cùng 4 và 6 hai phía ngưỡng",
       "Thử điểm 10 thật cao",
       "Thử điểm ngẫu nhiên vài lần"
      ],
      "answer": 0,
      "explain": "Biên là nơi điều kiện chuyển trạng thái; thử đúng biên và hai phía kề bên mới chắc."
     },
     "observe": "Thanh điểm trượt qua ngưỡng 5: tại đúng 5, nhãn đạt/chưa đạt lật; lỗi hiện rõ ở điểm biên.",
     "explain": "Kiểm tra biên là thói quen chuyên nghiệp: 0, âm, rỗng, lớn nhất, đúng ngưỡng. Lỗi thích trốn ở những chỗ này nhất.",
     "misconception": {
      "wrong": "Chương trình đúng ở giá trị thường thì đúng ở mọi giá trị.",
      "right": "Biên là nơi phép so sánh dễ sai nhất: lớn hơn và lớn hơn hoặc bằng khác nhau đúng tại biên."
     },
     "apply": "Lập ca kiểm tra biên cho chương trình xếp loại điểm.",
     "links": [
      "9.5",
      "9.7",
      "10.6"
     ],
     "slug": "kiem-tra-bien",
     "scratch": [
      "khi bấm cờ xanh",
      "nếu <(điểm) >= [5]> thì",
      "  nói [Đạt] trong 2 giây",
      "không thì",
      "  nói [Chưa đạt] trong 2 giây"
     ],
     "python": "def xep_loai(diem):\n    return 'Đạt' if diem >= 5 else 'Chưa đạt'\nfor diem in [4, 5, 6]:\n    print(diem, '->', xep_loai(diem))",
     "pyout": "4 -> Chưa đạt\n5 -> Đạt\n6 -> Đạt",
     "exercises": {
      "easy": "Thử biên 0 và số âm cho chương trình tuổi.",
      "medium": "Danh sách rỗng làm chương trình của em thế nào?",
      "hard": "Thử đúng ngưỡng và hai phía kề bên.",
      "deep": "Lập bảng ca biên cho một hàm tự viết."
     }
    },
    {
     "code": "9.7",
     "title": "Ca kiểm thử",
     "grades": [
      5
     ],
     "model": "debug",
     "goal": "Ca kiểm thử gồm đầu vào, kết quả mong đợi và kết quả thật; chạy lại sau mỗi lần sửa để tránh hỏng chỗ cũ.",
     "situation": "Sửa xong lỗi này, chương trình lại hỏng chỗ khác mà tuần sau mới phát hiện.",
     "predict": {
      "q": "Bộ ca kiểm thử giúp tránh hỏng chỗ cũ thế nào?",
      "options": [
       "Ca kiểm thử tự sửa chương trình",
       "Chạy lại toàn bộ ca cũ sau mỗi lần sửa; ca nào đỏ là biết ngay chỗ vừa hỏng",
       "Chỉ cần kiểm thử một lần lúc viết xong"
      ],
      "answer": 1,
      "explain": "Kiểm thử hồi quy chạy lại ca cũ để đảm bảo sửa mới không phá vỡ điều đã đúng."
     },
     "observe": "Bảng ca kiểm thử xanh đỏ: sửa code xong chạy lại, một ca chuyển đỏ chỉ đúng chỗ hỏng.",
     "explain": "Ca kiểm thử tốt: đầu vào rõ, mong đợi rõ, chạy tự động được. Viết ca trước khi sửa lỗi để chứng minh lỗi đã hết.",
     "misconception": {
      "wrong": "Kiểm thử là việc của người khác, người viết code chỉ cần viết đúng.",
      "right": "Người viết kiểm thử chính mình là thói quen nghề nghiệp; không kiểm thử là giao lỗi cho người dùng."
     },
     "apply": "Viết ba ca kiểm thử cho hàm tính điểm trung bình.",
     "links": [
      "9.6",
      "9.8",
      "10.7"
     ],
     "slug": "ca-kiem-thu",
     "scratch": [
      "khi bấm cờ xanh",
      "nói [Kiểm thử: trung bình của 8 và 10 phải là 9] trong 2 giây"
     ],
     "python": "def trung_binh(a, b):\n    return (a + b) / 2\nca = [((8, 10), 9), ((5, 5), 5), ((0, 10), 5)]\nfor (a, b), mong_doi in ca:\n    ket_qua = trung_binh(a, b)\n    print(a, b, '->', ket_qua, 'dung' if ket_qua == mong_doi else 'SAI')",
     "pyout": "8 10 -> 9.0 dung\n5 5 -> 5.0 dung\n0 10 -> 5.0 dung",
     "exercises": {
      "easy": "Viết ca kiểm thử cho hàm cộng hai số.",
      "medium": "Ca biên: số 0 và số âm.",
      "hard": "Chạy lại bộ ca sau khi sửa hàm.",
      "deep": "Viết ca kiểm thử trước khi viết hàm."
     }
    },
    {
     "code": "9.8",
     "title": "In để kiểm tra",
     "grades": [
      4,
      5
     ],
     "model": "debug",
     "goal": "Chèn print tạm thời xem giá trị biến giữa chương trình để truy vết, gỡ bỏ khi xong.",
     "situation": "Kết quả cuối sai nhưng em không biết sai từ bước nào trong mười bước tính.",
     "predict": {
      "q": "Cách truy vết nhanh nhất bằng print là gì?",
      "options": [
       "In mọi biến ở mọi dòng cho chắc",
       "Chỉ in kết quả cuối thật to",
       "In giá trị biến sau mỗi bước quan trọng, so với tính tay để tìm bước đầu tiên lệch"
      ],
      "answer": 2,
      "explain": "Print chiến lược ở các mốc quan trọng khoanh vùng lỗi nhanh hơn in tràn lan."
     },
     "observe": "Chương trình chạy, các print mốc hiện giá trị từng bước; bước đầu tiên lệch tính tay sáng đỏ.",
     "explain": "In kiểm tra là đèn pin của lập trình viên: soi vào giữa chương trình. Nhớ gỡ print tạm trước khi nộp sản phẩm.",
     "misconception": {
      "wrong": "Thêm print vào chương trình là làm bẩn code, không nên.",
      "right": "Print tạm là kĩ thuật gỡ lỗi chính thống; bẩn là khi quên gỡ sau khi xong."
     },
     "apply": "Chèn print truy vết vào chương trình tính tổng bị sai.",
     "links": [
      "9.7",
      "9.9",
      "10.8"
     ],
     "slug": "in-de-kiem-tra",
     "scratch": [
      "khi bấm cờ xanh",
      "đặt [tổng] thành [0]",
      "thay đổi [tổng] một lượng (5)",
      "nói (tổng) trong 1 giây"
     ],
     "python": "diem = [7, 9, 8]\ntong = 0\nfor d in diem:\n    tong += d\n    print('Cộng', d, '- tổng tạm thời:', tong)\nprint('Tổng cuối:', tong)",
     "pyout": "Cộng 7 - tổng tạm thời: 7\nCộng 9 - tổng tạm thời: 16\nCộng 8 - tổng tạm thời: 24\nTổng cuối: 24",
     "exercises": {
      "easy": "In biến giữa vòng lặp để truy vết.",
      "medium": "So print truy vết với tính tay.",
      "hard": "Gỡ print tạm sau khi sửa xong lỗi.",
      "deep": "Dùng print kiểm tra điều kiện if có chạy không."
     }
    },
    {
     "code": "9.9",
     "title": "Chia nhỏ để tìm lỗi",
     "grades": [
      5
     ],
     "model": "debug",
     "goal": "Tắt dần từng nửa chương trình để khoanh vùng lỗi: tìm kiếm nhị phân áp vào gỡ lỗi.",
     "situation": "Chương trình 200 dòng cho kết quả sai, em đọc từ đầu đến cuối ba lần vẫn không thấy lỗi.",
     "predict": {
      "q": "Cách khoanh vùng lỗi nhanh nhất trong chương trình dài?",
      "options": [
       "Kiểm tra điểm giữa: nửa đầu đúng thì lỗi ở nửa sau, cứ chia đôi thu hẹp",
       "Đọc lại từ đầu thật chậm lần thứ tư",
       "Viết lại toàn bộ chương trình"
      ],
      "answer": 0,
      "explain": "Chia đôi mỗi lần loại bỏ một nửa chương trình; vài lần là khoanh được đoạn lỗi."
     },
     "observe": "Chương trình chia hai nửa, nửa đúng mờ đi, nửa chứa lỗi sáng lên và tiếp tục chia nhỏ.",
     "explain": "Gỡ lỗi chia đôi dùng chính ý tưởng tìm nhị phân. Điều kiện: kiểm tra được trạng thái ở điểm giữa bằng print hoặc chạy thử phần đầu.",
     "misconception": {
      "wrong": "Đọc kĩ toàn bộ chương trình là cách duy nhất tìm lỗi.",
      "right": "Đọc mò chậm và dễ sót; khoanh vùng có hệ thống nhanh hơn nhiều."
     },
     "apply": "Áp dụng chia đôi tìm lỗi trong chương trình của bạn cùng bàn.",
     "links": [
      "9.8",
      "9.10",
      "10.9"
     ],
     "slug": "chia-nho-de-tim-loi",
     "scratch": [
      "khi bấm cờ xanh",
      "phát tin [kiểm tra nửa đầu]",
      "nói [Nửa đầu đúng, lỗi ở nửa sau] trong 2 giây"
     ],
     "python": "cac_buoc = ['nhập liệu', 'lọc dữ liệu', 'tính tổng', 'xếp loại', 'in kết quả']\nprint('Kiểm tra điểm giữa:', cac_buoc[len(cac_buoc) // 2])\nprint('Nửa đầu đúng -> lỗi ở nửa sau:', cac_buoc[3:])",
     "pyout": "Kiểm tra điểm giữa: tính tổng\nNửa đầu đúng -> lỗi ở nửa sau: ['xếp loại', 'in kết quả']",
     "exercises": {
      "easy": "Tắt một nửa chương trình kiểm tra kết quả.",
      "medium": "Chia đôi hai lần khoanh đoạn lỗi.",
      "hard": "Ghi lại vùng đã loại trừ sau mỗi lần kiểm tra.",
      "deep": "So sánh đọc mò và khoanh vùng bằng thời gian thật."
     }
    },
    {
     "code": "9.10",
     "title": "Nhật ký gỡ lỗi",
     "grades": [
      5
     ],
     "model": "debug",
     "goal": "Ghi lại lỗi đã gặp: dấu hiệu, nguyên nhân, cách sửa — để lần sau nhận diện trong vài giây.",
     "situation": "Lỗi thụt lề em đã sửa tháng trước, nay gặp lại vẫn mất nửa buổi loay hoay.",
     "predict": {
      "q": "Nhật ký gỡ lỗi giúp lần gặp lại nhanh hơn thế nào?",
      "options": [
       "Nhật ký tự sửa lỗi thay em",
       "Tra dấu hiệu lỗi trong nhật ký, thấy nguyên nhân và cách sửa đã ghi",
       "Viết nhật ký làm lỗi không bao giờ quay lại"
      ],
      "answer": 1,
      "explain": "Kinh nghiệm ghi lại thành tra cứu được; không ghi thì mỗi lần gặp lỗi lại như lần đầu."
     },
     "observe": "Sổ nhật ký mở ra: dấu hiệu lỗi khớp một mục cũ, cách sửa hiện ngay bên cạnh.",
     "explain": "Lập trình viên giỏi không ít lỗi hơn, họ nhận diện lỗi nhanh hơn nhờ vốn kinh nghiệm có tổ chức. Nhật ký là cách tích lũy vốn đó.",
     "misconception": {
      "wrong": "Ghi nhật ký lỗi là thừa nhận mình yếu.",
      "right": "Đội kĩ thuật chuyên nghiệp đều ghi sự cố và cách xử lí; đó là dấu hiệu chuyên nghiệp."
     },
     "apply": "Lập nhật ký gỡ lỗi với ba lỗi em từng gặp nhất.",
     "links": [
      "9.9",
      "9.1",
      "10.10"
     ],
     "slug": "nhat-ky-go-loi",
     "scratch": [
      "khi bấm cờ xanh",
      "nói [Nhật ký: lỗi thụt lề - kiểm tra 4 khoảng trắng] trong 3 giây"
     ],
     "python": "nhat_ky = [\n    ('IndentationError', 'Thụt lề không đều', 'Thụt 4 khoảng trắng mỗi cấp'),\n    ('NameError', 'Gõ sai tên biến', 'Kiểm tra chính tả tên biến'),\n    ('Thiếu hai chấm', 'Quên dấu : sau if', 'Thêm : cuối dòng if'),\n]\nfor dau_hieu, nguyen_nhan, cach_sua in nhat_ky:\n    print(dau_hieu, '|', nguyen_nhan, '|', cach_sua)",
     "pyout": "IndentationError | Thụt lề không đều | Thụt 4 khoảng trắng mỗi cấp\nNameError | Gõ sai tên biến | Kiểm tra chính tả tên biến\nThiếu hai chấm | Quên dấu : sau if | Thêm : cuối dòng if",
     "exercises": {
      "easy": "Ghi một lỗi vừa sửa vào nhật ký.",
      "medium": "Phân loại nhật ký theo loại lỗi.",
      "hard": "Tra nhật ký trước khi hỏi người khác.",
      "deep": "Chia sẻ nhật ký với nhóm để học lỗi của nhau."
     }
    }
   ]
  },
  {
   "id": 10,
   "name": "Xưởng dự án",
   "tag": "Làm sản phẩm thật",
   "color": "#06b6d4",
   "status": "sau",
   "desc": "Mọi kĩ năng hội tụ thành sản phẩm: trò chơi, truyện, nhạc, mô phỏng và triển lãm — nơi lập trình thành niềm vui chia sẻ.",
   "slug": "xuong-du-an",
   "nodes": [
    {
     "code": "10.1",
     "title": "Trò chơi hứng vật",
     "grades": [
      3,
      4,
      5
     ],
     "model": "project",
     "goal": "Dự án trò chơi hoàn chỉnh: điều khiển giỏ, vật rơi ngẫu nhiên, điểm, mạng, thắng thua.",
     "situation": "Trò chơi hứng táo của em táo rơi một chỗ, giỏ đứng yên cũng thắng.",
     "predict": {
      "q": "Yếu tố nào làm trò chơi hứng vật thành thử thách thật?",
      "options": [
       "Táo rơi đúng một chỗ cố định",
       "Giỏ to bằng cả sân khấu",
       "Vật rơi ngẫu nhiên, tốc độ tăng dần, hụt thì mất mạng"
      ],
      "answer": 2,
      "explain": "Thử thách đến từ bất ngờ và áp lực tăng dần, cân bằng để thắng được mà không dễ."
     },
     "observe": "Chơi thử một lượt: táo rơi khắp nơi, tốc độ nhích dần, điểm và mạng cập nhật liên tục.",
     "explain": "Trò chơi hứng vật gói trọn kĩ năng: sự kiện phím, bản sao, va chạm, biến điểm/mạng, ngẫu nhiên, trạng thái thắng thua.",
     "misconception": {
      "wrong": "Trò chơi càng khó càng hay, cho táo rơi nhanh tối đa ngay từ đầu.",
      "right": "Khó quá người chơi bỏ cuộc; độ khó tăng dần mới giữ người chơi ở lại."
     },
     "apply": "Hoàn thiện trò chơi hứng táo với đủ điểm, mạng và màn kết thúc.",
     "links": [
      "10.10",
      "10.2",
      "1.1"
     ],
     "slug": "game-hung-vat",
     "scratch": [
      "khi bấm cờ xanh",
      "đặt [điểm] thành [0]",
      "đặt [mạng] thành [3]",
      "liên tục",
      "  nếu <phím [mũi tên phải] đang được bấm?> thì",
      "    thay đổi x một lượng (6)",
      "  nếu <phím [mũi tên trái] đang được bấm?> thì",
      "    thay đổi x một lượng (-6)"
     ],
     "python": "import random\nrandom.seed(5)\ndiem = 0\nmang = 3\nfor qua in range(8):\n    tao_x = random.randint(-200, 200)\n    gio_x = tao_x + random.choice([-10, 0, 30])\n    if abs(tao_x - gio_x) < 25:\n        diem += 1\n        print('Hứng được! Điểm:', diem)\n    else:\n        mang -= 1\n        print('Hụt! Mạng còn:', mang)\nprint('Kết thúc - điểm:', diem, 'mạng:', mang)",
     "pyout": "Hứng được! Điểm: 1\nHứng được! Điểm: 2\nHụt! Mạng còn: 2\nHụt! Mạng còn: 1\nHứng được! Điểm: 3\nHứng được! Điểm: 4\nHứng được! Điểm: 5\nHứng được! Điểm: 6\nKết thúc - điểm: 6 mạng: 1",
     "exercises": {
      "easy": "Giỏ di chuyển bằng phím mượt.",
      "medium": "Táo rơi ngẫu nhiên bằng bản sao.",
      "hard": "Điểm, mạng và điều kiện kết thúc.",
      "deep": "Tốc độ tăng dần theo điểm và bảng điểm cao."
     }
    },
    {
     "code": "10.2",
     "title": "Trò chơi mê cung",
     "grades": [
      4,
      5
     ],
     "model": "project",
     "goal": "Mê cung với tường chạm màu, đích đến, đồng hồ tính giờ và nhiều màn chơi.",
     "situation": "Nhân vật đi xuyên tường mê cung như bóng ma, về đích trong hai giây.",
     "predict": {
      "q": "Cách nào ngăn nhân vật xuyên tường mê cung?",
      "options": [
       "Kiểm tra chạm màu tường sau mỗi bước, chạm thì lùi lại vị trí trước",
       "Vẽ tường dày gấp mười lần",
       "Cấm nhân vật di chuyển nhanh"
      ],
      "answer": 0,
      "explain": "Va chạm tường phải được kiểm tra và xử lí mỗi bước đi, không phải vẽ tường dày."
     },
     "observe": "Nhân vật chạm tường bị đẩy lùi; đi đúng đường mòn tới đích, đồng hồ dừng.",
     "explain": "Mê cung dạy va chạm và thiết kế màn chơi: tường một màu riêng, đích rõ, độ khó tăng theo màn.",
     "misconception": {
      "wrong": "Mê cung càng rối càng hay, không cần đường ra.",
      "right": "Mê cung hay có đường ra tìm được bằng quan sát; không lối thoát chỉ gây bực."
     },
     "apply": "Thiết kế mê cung hai màn, màn sau khó hơn màn trước.",
     "links": [
      "10.1",
      "10.3",
      "1.2"
     ],
     "slug": "game-me-cung",
     "scratch": [
      "khi bấm cờ xanh",
      "đi tới x: (-200) y: (150)",
      "liên tục",
      "  nếu <phím [mũi tên phải] đang được bấm?> thì",
      "    thay đổi x một lượng (4)",
      "    nếu <đang chạm màu [#000000]?> thì",
      "      thay đổi x một lượng (-4)"
     ],
     "python": "me_cung = ['#####', '#...#', '#.#.#', '#..D#', '#####']\nfor dong in me_cung:\n    print(dong)\nprint('Đi từ góc trên trái đến D')",
     "pyout": "#####\n#...#\n#.#.#\n#..D#\n#####\nĐi từ góc trên trái đến D",
     "exercises": {
      "easy": "Nhân vật di chuyển bốn hướng trong mê cung.",
      "medium": "Chạm tường thì lùi lại.",
      "hard": "Đích đến và đồng hồ tính giờ.",
      "deep": "Ba màn mê cung độ khó tăng dần."
     }
    },
    {
     "code": "10.3",
     "title": "Kể chuyện tương tác",
     "grades": [
      3,
      4,
      5
     ],
     "model": "project",
     "goal": "Truyện có lựa chọn của người đọc: mỗi lựa chọn rẽ sang diễn biến khác bằng điều kiện và phát tin.",
     "situation": "Truyện của em chiếu một mạch như phim, người xem không được chọn gì.",
     "predict": {
      "q": "Điều gì biến truyện thành tương tác?",
      "options": [
       "Thêm thật nhiều nhân vật",
       "Điểm lựa chọn: người đọc chọn hướng đi, truyện rẽ theo lựa chọn đó",
       "Truyện dài gấp đôi"
      ],
      "answer": 1,
      "explain": "Lựa chọn có hậu quả là trái tim của kể chuyện tương tác."
     },
     "observe": "Tới ngã ba truyện, hai nút lựa chọn hiện; chọn đường rừng, câu chuyện rẽ hẳn sang cảnh mới.",
     "explain": "Kể chuyện tương tác dùng điều kiện và chuyển cảnh: mỗi lựa chọn là một nhánh. Viết sơ đồ nhánh trước khi dựng cảnh.",
     "misconception": {
      "wrong": "Truyện tương tác chỉ là truyện thường thêm nút bấm trang trí.",
      "right": "Lựa chọn phải đổi diễn biến thật; nút bấm không hậu quả chỉ là trang trí."
     },
     "apply": "Viết truyện ngắn hai điểm lựa chọn, bốn kết thúc khác nhau.",
     "links": [
      "10.2",
      "10.4",
      "1.3"
     ],
     "slug": "ke-chuyen-tuong-tac",
     "scratch": [
      "khi bấm cờ xanh",
      "nói [Bạn tới ngã ba đường] trong 2 giây",
      "hỏi [Đi rừng hay đi biển?] và đợi",
      "nếu <(trả lời) = [rừng]> thì",
      "  phát tin [cảnh rừng]",
      "không thì",
      "  phát tin [cảnh biển]"
     ],
     "python": "lua_chon = 'rừng'\nif lua_chon == 'rừng':\n    print('Bạn vào rừng và gặp chú thỏ trắng.')\nelse:\n    print('Bạn ra biển và thấy thuyền buồm xa.')",
     "pyout": "Bạn vào rừng và gặp chú thỏ trắng.",
     "exercises": {
      "easy": "Truyện một điểm lựa chọn hai kết thúc.",
      "medium": "Chuyển cảnh bằng phát tin theo lựa chọn.",
      "hard": "Sơ đồ nhánh cho truyện của em.",
      "deep": "Truyện ba lựa chọn có kết thúc bí mật."
     }
    },
    {
     "code": "10.4",
     "title": "Xưởng vẽ số",
     "grades": [
      3,
      4,
      5
     ],
     "model": "project",
     "goal": "Công cụ vẽ của riêng em: bút vẽ theo chuột, đổi màu, đổi cỡ nét, xóa và đóng dấu hình.",
     "situation": "Em dùng phần mềm vẽ có sẵn mãi, chưa từng tự làm công cụ vẽ cho mình.",
     "predict": {
      "q": "Tính năng cốt lõi của xưởng vẽ số tự làm gồm gì?",
      "options": [
       "Chỉ một màu đen duy nhất",
       "Vẽ xong tự xóa sau một giây",
       "Bút theo chuột, chọn màu, chọn cỡ nét, nút xóa"
      ],
      "answer": 2,
      "explain": "Công cụ vẽ tốt cho người dùng quyền kiểm soát: màu, nét, và làm lại từ đầu."
     },
     "observe": "Kéo chuột vẽ nét cong, đổi màu và cỡ nét giữa chừng, bấm xóa làm lại trang mới.",
     "explain": "Xưởng vẽ dạy sự kiện chuột, bút vẽ Scratch và thiết kế giao diện công cụ: nút bấm rõ ràng, phản hồi tức thì.",
     "misconception": {
      "wrong": "Làm công cụ vẽ là việc của công ty phần mềm lớn.",
      "right": "Bản vẽ cơ bản chỉ cần vài chục khối lệnh; em làm được và hiểu nó hoạt động ra sao."
     },
     "apply": "Làm xưởng vẽ có 4 màu, 3 cỡ nét và nút xóa.",
     "links": [
      "10.3",
      "10.5",
      "1.4"
     ],
     "slug": "xuong-ve-so",
     "scratch": [
      "khi bấm cờ xanh",
      "xóa tất cả",
      "liên tục",
      "  đi tới [con trỏ chuột]",
      "  nếu <chuột đang được bấm?> thì",
      "    đặt bút xuống",
      "  không thì",
      "    nhấc bút lên"
     ],
     "python": "mau = ['đỏ', 'xanh', 'vàng', 'tím']\nco_net = [2, 5, 10]\nprint('Bảng màu:', mau)\nprint('Cỡ nét:', co_net)",
     "pyout": "Bảng màu: ['đỏ', 'xanh', 'vàng', 'tím']\nCỡ nét: [2, 5, 10]",
     "exercises": {
      "easy": "Bút vẽ theo chuột khi bấm giữ.",
      "medium": "Nút chọn màu và cỡ nét.",
      "hard": "Đóng dấu hình ngôi sao, trái tim.",
      "deep": "Lưu tác phẩm và vẽ lại từ đầu."
     }
    },
    {
     "code": "10.5",
     "title": "Ban nhạc số",
     "grades": [
      4,
      5
     ],
     "model": "project",
     "goal": "Lập trình âm nhạc: nốt, nhịp, vòng lặp giai điệu và nhạc cụ tương tác bằng phím.",
     "situation": "Em bấm phím đàn ảo, tiếng kêu rời rạc không thành giai điệu.",
     "predict": {
      "q": "Điều gì biến các nốt rời rạc thành giai điệu?",
      "options": [
       "Nốt xếp theo thứ tự có nhịp đều, lặp lại thành đoạn nhạc nhận ra được",
       "Bấm càng nhiều phím cùng lúc càng hay",
       "Chỉ dùng một nốt duy nhất thật to"
      ],
      "answer": 0,
      "explain": "Giai điệu là nốt cộng nhịp cộng trật tự; vòng lặp giữ nhịp đều như máy đếm."
     },
     "observe": "Các nốt sáng theo nhịp trên khuông nhạc; đoạn giai điệu lặp lại, tai nhận ra bài hát.",
     "explain": "Âm nhạc là lập trình nghe được: dãy nốt là danh sách, nhịp là thời gian chờ, điệp khúc là vòng lặp.",
     "misconception": {
      "wrong": "Máy tính không làm nhạc được, chỉ người mới có cảm xúc âm nhạc.",
      "right": "Máy giữ nhịp và trật tự hoàn hảo; cảm xúc nằm ở giai điệu em sáng tác cho nó chơi."
     },
     "apply": "Lập trình giai điệu 8 nốt và lặp lại hai lần.",
     "links": [
      "10.4",
      "10.6",
      "1.5"
     ],
     "slug": "ban-nhac-so",
     "scratch": [
      "khi bấm cờ xanh",
      "đặt nhạc cụ thành (1)",
      "lặp lại (2) lần",
      "  chơi nốt (60) trong (0.5) nhịp",
      "  chơi nốt (64) trong (0.5) nhịp",
      "  chơi nốt (67) trong (1) nhịp"
     ],
     "python": "giai_dieu = [('Đô', 60), ('Mi', 64), ('Sol', 67), ('Mi', 64)]\nfor vong in range(2):\n    for ten, not_nhac in giai_dieu:\n        print(ten, not_nhac, end=' ')\n    print()",
     "pyout": "Đô 60 Mi 64 Sol 67 Mi 64 \nĐô 60 Mi 64 Sol 67 Mi 64 ",
     "exercises": {
      "easy": "Chơi ba nốt theo thứ tự.",
      "medium": "Giai điệu 8 nốt có nhịp.",
      "hard": "Đàn phím tương tác: phím chữ phát nốt.",
      "deep": "Sáng tác điệp khúc lặp và đoạn dạo khác nhau."
     }
    },
    {
     "code": "10.6",
     "title": "Trắc nghiệm thông minh",
     "grades": [
      4,
      5
     ],
     "model": "project",
     "goal": "Ứng dụng trắc nghiệm có ngân hàng câu hỏi, xáo trộn thứ tự, chấm điểm và phản hồi giải thích.",
     "situation": "Trắc nghiệm của em câu hỏi cố định một thứ tự, bạn thuộc lòng vị trí đáp án.",
     "predict": {
      "q": "Cách nào làm trắc nghiệm công bằng và khó thuộc lòng máy móc?",
      "options": [
       "Giữ nguyên thứ tự cho dễ nhớ",
       "Xáo trộn thứ tự câu hỏi và đáp án mỗi lượt, phản hồi kèm giải thích",
       "Bỏ phản hồi, chỉ báo điểm cuối"
      ],
      "answer": 1,
      "explain": "Xáo trộn buộc người chơi hiểu nội dung thay vì nhớ vị trí; giải thích biến sai thành bài học."
     },
     "observe": "Bắt đầu lượt mới: câu hỏi xáo trộn thứ tự, chọn sai hiện giải thích ngay.",
     "explain": "Trắc nghiệm thông minh là dự án dữ liệu: ngân hàng câu hỏi dạng danh sách/dict, thuật toán xáo trộn, chấm và thống kê.",
     "misconception": {
      "wrong": "Trắc nghiệm hay chỉ cần nhiều câu hỏi.",
      "right": "Chất lượng câu hỏi, phản hồi giải thích và xáo trộn quan trọng hơn số lượng thô."
     },
     "apply": "Làm trắc nghiệm 10 câu có xáo trộn và giải thích đáp án.",
     "links": [
      "10.5",
      "10.7",
      "1.6"
     ],
     "slug": "trac-nghiem-thong-minh",
     "scratch": [
      "khi bấm cờ xanh",
      "đặt [điểm] thành [0]",
      "hỏi [Thủ đô của Việt Nam là gì?] và đợi",
      "nếu <(trả lời) = [Hà Nội]> thì",
      "  thay đổi [điểm] một lượng (1)",
      "  nói [Đúng! Hà Nội là thủ đô.] trong 2 giây",
      "không thì",
      "  nói [Chưa đúng. Đáp án là Hà Nội.] trong 2 giây"
     ],
     "python": "import random\nrandom.seed(2)\ncau_hoi = ['Thủ đô Việt Nam?', '2 + 3 = ?', 'Màu cờ Việt Nam?']\nrandom.shuffle(cau_hoi)\nfor i, cau in enumerate(cau_hoi, 1):\n    print('Câu', i, ':', cau)",
     "pyout": "Câu 1 : 2 + 3 = ?\nCâu 2 : Màu cờ Việt Nam?\nCâu 3 : Thủ đô Việt Nam?",
     "exercises": {
      "easy": "Trắc nghiệm 5 câu chấm điểm.",
      "medium": "Phản hồi giải thích từng câu.",
      "hard": "Xáo trộn thứ tự câu hỏi mỗi lượt.",
      "deep": "Thống kê câu nào lớp sai nhiều nhất."
     }
    },
    {
     "code": "10.7",
     "title": "Mô phỏng",
     "grades": [
      5
     ],
     "model": "project",
     "goal": "Mô phỏng hiện tượng thật bằng luật đơn giản: lây lan, giao thông, hệ sinh thái chạy theo từng bước thời gian.",
     "situation": "Em muốn hiểu dịch bệnh lây thế nào nhưng không thể thử trên người thật.",
     "predict": {
      "q": "Mô phỏng giúp hiểu hiện tượng thật bằng cách nào?",
      "options": [
       "Đoán kết quả rồi vẽ biểu đồ cho đẹp",
       "Sao chép hiện tượng thật từng chi tiết một",
       "Đặt luật đơn giản cho từng cá thể, chạy nhiều bước và quan sát mẫu hình nảy sinh"
      ],
      "answer": 2,
      "explain": "Luật đơn giản của từng cá thể tạo hành vi tập thể phức tạp; mô phỏng cho thấy điều đó an toàn."
     },
     "observe": "Các chấm người di chuyển, chạm người bệnh thì đổi màu; đường cong lây lan vẽ ra theo thời gian.",
     "explain": "Mô phỏng là phòng thí nghiệm ảo: thay đổi tham số, chạy lại, so sánh. Kết luận phải nhớ mô hình đơn giản hơn đời thật.",
     "misconception": {
      "wrong": "Mô phỏng cho kết quả đúng y hệt đời thật.",
      "right": "Mô phỏng chỉ đúng trong luật đã đặt; đời thật còn nhiều yếu tố mô hình bỏ qua."
     },
     "apply": "Mô phỏng lây lan với hai mức tiếp xúc và so sánh đường cong.",
     "links": [
      "10.6",
      "10.8",
      "1.7"
     ],
     "slug": "mo-phong",
     "scratch": [
      "khi bấm cờ xanh",
      "đặt [số bệnh] thành [1]",
      "liên tục",
      "  nếu <chạm người bệnh> thì",
      "    thay đổi [số bệnh] một lượng (1)"
     ],
     "python": "benh = 1\ntong = 100\nfor ngay in range(1, 8):\n    benh = min(tong, benh * 2)\n    print('Ngày', ngay, '- số bệnh:', benh)",
     "pyout": "Ngày 1 - số bệnh: 2\nNgày 2 - số bệnh: 4\nNgày 3 - số bệnh: 8\nNgày 4 - số bệnh: 16\nNgày 5 - số bệnh: 32\nNgày 6 - số bệnh: 64\nNgày 7 - số bệnh: 100",
     "exercises": {
      "easy": "Mô phỏng tăng trưởng gấp đôi theo ngày.",
      "medium": "Thêm giới hạn tổng số cá thể.",
      "hard": "Thay đổi tham số và so sánh kết quả.",
      "deep": "Nêu ba điều mô hình của em bỏ qua so với đời thật."
     }
    },
    {
     "code": "10.8",
     "title": "Trợ lí theo luật",
     "grades": [
      4,
      5
     ],
     "model": "project",
     "goal": "Chatbot theo luật: nhận diện từ khóa trong câu hỏi và trả lời theo kịch bản đã viết.",
     "situation": "Trợ lí của em trả lời 'Tôi không hiểu' cho mọi câu hỏi của bạn bè.",
     "predict": {
      "q": "Cách nào làm trợ lí theo luật trả lời được nhiều câu hơn?",
      "options": [
       "Nhận diện từ khóa chính trong câu và trả lời theo nhóm chủ đề, kèm câu dự phòng thân thiện",
       "Viết sẵn câu trả lời cho mọi câu hỏi có thể nghĩ ra",
       "Trả lời ngẫu nhiên cho vui"
      ],
      "answer": 0,
      "explain": "Từ khóa gom nhiều cách hỏi khác nhau về cùng một chủ đề trả lời."
     },
     "observe": "Gõ câu hỏi có từ 'thời khóa biểu': trợ lí bắt từ khóa và trả lời đúng chủ đề.",
     "explain": "Trợ lí theo luật là điều kiện trên chuỗi: chứa từ khóa nào thì trả lời nấy. Giới hạn của nó dạy em vì sao AI hiện đại cần học từ dữ liệu.",
     "misconception": {
      "wrong": "Chatbot theo luật hiểu câu hỏi như con người.",
      "right": "Nó chỉ khớp mẫu chữ đã viết sẵn; đổi cách hỏi lạ là nó không hiểu."
     },
     "apply": "Làm trợ lí lớp học trả lời 5 chủ đề theo từ khóa.",
     "links": [
      "10.7",
      "10.9",
      "1.8"
     ],
     "slug": "tro-li-theo-luat",
     "scratch": [
      "khi bấm cờ xanh",
      "hỏi [Bạn cần giúp gì?] và đợi",
      "nếu <(trả lời) chứa [thời khóa biểu]?> thì",
      "  nói [Tiết 1 hôm nay là Tin học] trong 3 giây",
      "không thì",
      "  nói [Mình chưa hiểu, bạn hỏi khác nhé] trong 2 giây"
     ],
     "python": "def tra_loi(cau_hoi):\n    cau = cau_hoi.lower()\n    if 'thời khóa biểu' in cau:\n        return 'Tiết 1 hôm nay là Tin học'\n    if 'trực nhật' in cau:\n        return 'Hôm nay tổ 2 trực nhật'\n    return 'Mình chưa hiểu, bạn hỏi khác nhé'\nprint(tra_loi('Thời khóa biểu hôm nay thế nào?'))\nprint(tra_loi('Ai trực nhật vậy?'))\nprint(tra_loi('Trời có mưa không?'))",
     "pyout": "Tiết 1 hôm nay là Tin học\nHôm nay tổ 2 trực nhật\nMình chưa hiểu, bạn hỏi khác nhé",
     "exercises": {
      "easy": "Trợ lí trả lời hai chủ đề theo từ khóa.",
      "medium": "Câu dự phòng khi không hiểu.",
      "hard": "Thêm chủ đề và từ khóa đồng nghĩa.",
      "deep": "Thử phá trợ lí bằng câu hỏi lạ và ghi giới hạn của nó."
     }
    },
    {
     "code": "10.9",
     "title": "Dữ liệu lớp em",
     "grades": [
      4,
      5
     ],
     "model": "project",
     "goal": "Thu thập, xử lí và trình bày dữ liệu thật của lớp: khảo sát, thống kê, biểu đồ bằng chương trình.",
     "situation": "Khảo sát môn yêu thích xong, em đếm phiếu bằng tay và cộng sai tổng.",
     "predict": {
      "q": "Chương trình giúp xử lí khảo sát lớp chính xác hơn thế nào?",
      "options": [
       "Chương trình tự đoán ý kiến cả lớp",
       "Đếm tự động theo từng lựa chọn, kiểm tra tổng phiếu bằng sĩ số, vẽ biểu đồ ngay",
       "Bỏ qua phiếu khó đọc cho nhanh"
      ],
      "answer": 1,
      "explain": "Máy đếm không mệt và không cộng sai; kiểm tra tổng là lưới an toàn dữ liệu."
     },
     "observe": "Phiếu bầu đổ vào chương trình: cột biểu đồ mọc lên, tổng phiếu khớp sĩ số lớp.",
     "explain": "Dự án dữ liệu thật dạy trọn vòng đời: đặt câu hỏi, thu thập, làm sạch, thống kê, trình bày và kết luận có căn cứ.",
     "misconception": {
      "wrong": "Dữ liệu lớp nhỏ nên đếm tay cũng đủ, chương trình không cần thiết.",
      "right": "Chính dữ liệu nhỏ là nơi luyện quy trình; quy trình đúng thì dữ liệu lớn cũng xử lí được."
     },
     "apply": "Khảo sát lớp một câu hỏi và trình bày kết quả bằng biểu đồ chương trình vẽ.",
     "links": [
      "10.8",
      "10.10",
      "1.9"
     ],
     "slug": "du-lieu-lop-em",
     "scratch": [
      "khi bấm cờ xanh",
      "xóa tất cả khỏi [phiếu]",
      "thêm [Tin học] vào [phiếu]",
      "thêm [Toán] vào [phiếu]",
      "thêm [Tin học] vào [phiếu]",
      "nói (số mục của [phiếu]) trong 2 giây"
     ],
     "python": "phieu = ['Tin học', 'Toan', 'Tin học', 'Tieng Viet', 'Tin học', 'Toan']\ndem = {}\nfor mon in phieu:\n    dem[mon] = dem.get(mon, 0) + 1\nfor mon, so in dem.items():\n    print(mon, ':', '#' * so, so)\nprint('Tong phieu:', len(phieu))",
     "pyout": "Tin học : ### 3\nToan : ## 2\nTieng Viet : # 1\nTong phieu: 6",
     "exercises": {
      "easy": "Đếm phiếu khảo sát bằng dict.",
      "medium": "Vẽ biểu đồ cột bằng kí tự.",
      "hard": "Kiểm tra tổng phiếu khớp sĩ số.",
      "deep": "Kết luận từ dữ liệu và nêu giới hạn khảo sát."
     }
    },
    {
     "code": "10.10",
     "title": "Triển lãm dự án",
     "grades": [
      3,
      4,
      5
     ],
     "model": "project",
     "goal": "Đóng gói và giới thiệu sản phẩm: hướng dẫn chơi, ghi công, trình diễn và nhận góp ý để cải tiến vòng sau.",
     "situation": "Dự án hay của em không ai chơi được vì không có hướng dẫn và lỗi ngay màn đầu.",
     "predict": {
      "q": "Trước khi triển lãm, việc quan trọng nhất là gì?",
      "options": [
       "Thêm thật nhiều tính năng mới vào phút cuối",
       "Đổi tên dự án cho kêu",
       "Chơi thử trọn vẹn từ đầu, viết hướng dẫn ngắn và sửa lỗi chặn đường người chơi"
      ],
      "answer": 2,
      "explain": "Sản phẩm triển lãm phải chạy trọn vẹn trong tay người lạ, không cần tác giả đứng cạnh giải thích."
     },
     "observe": "Bạn khách bấm vào dự án: màn hướng dẫn hiện, chơi trọn một lượt không lỗi, để lại góp ý.",
     "explain": "Triển lãm là vòng cuối của làm sản phẩm: kiểm thử, tài liệu, trình diễn, lắng nghe. Góp ý thật là dữ liệu cho phiên bản sau.",
     "misconception": {
      "wrong": "Dự án xong là không cần sửa nữa.",
      "right": "Mọi sản phẩm tốt đều qua nhiều vòng góp ý và cải tiến; triển lãm là bắt đầu vòng mới."
     },
     "apply": "Chuẩn bị triển lãm: hướng dẫn, chơi thử, phiếu góp ý cho dự án của em.",
     "links": [
      "10.9",
      "10.1",
      "1.10"
     ],
     "slug": "trien-lam-du-an",
     "scratch": [
      "khi bấm cờ xanh",
      "nói [Chào mừng đến dự án của mình!] trong 2 giây",
      "nói [Dùng phím mũi tên để chơi] trong 2 giây",
      "phát tin [bắt đầu]"
     ],
     "python": "du_an = 'Trò chơi hứng táo'\nhuong_dan = ['Dùng phím mũi tên để di chuyển giỏ', 'Hứng táo được 1 điểm', 'Hụt 3 quả là thua']\nprint('Dự án:', du_an)\nfor i, dong in enumerate(huong_dan, 1):\n    print(i, dong)",
     "pyout": "Dự án: Trò chơi hứng táo\n1 Dùng phím mũi tên để di chuyển giỏ\n2 Hứng táo được 1 điểm\n3 Hụt 3 quả là thua",
     "exercises": {
      "easy": "Viết hướng dẫn chơi ba dòng cho dự án.",
      "medium": "Nhờ bạn chơi thử và ghi chỗ bạn vấp.",
      "hard": "Sửa lỗi quan trọng nhất từ góp ý.",
      "deep": "Trình diễn dự án 2 phút và trả lời câu hỏi."
     }
    }
   ]
  }
 ]
};
