window.COS_LESSONS={
 "domains": {
  "dien-va-mach": {
   "overview": "Chương này bắt đầu từ thứ vô hình nhất trong máy tính: dòng điện. Em sẽ lần theo điện từ nguồn vào mạch, gặp công tắc, transistor và cổng logic, rồi học cách dùng pin an toàn, tản nhiệt, cảm biến, điện trở và tính tiền điện. Học xong, em giải thích được vì sao một cú nhấp chuột thật ra là hàng tỉ lần bật tắt, và biết giữ thiết bị điện trong lớp an toàn, mát và tiết kiệm.",
   "svg": {
    "type": "flow",
    "title": "Điện đi vào máy tính",
    "items": [
     "Nguồn điện",
     "Mạch kín",
     "Transistor|bật tắt",
     "Chip xử lí",
     "Màn hình|sáng lên"
    ],
    "note": "Đi theo mũi tên: mọi việc máy làm đều bắt đầu từ dòng điện được điều khiển."
   },
   "pre": "Em chỉ cần biết đèn sáng khi có điện và tắt khi ngắt điện.",
   "next": "Chương Dữ liệu sẽ cho thấy các lần bật tắt ấy ghép thành chữ, hình và tiếng.",
   "roadmap": {
    "1.1": "Hiểu điện vào máy qua đâu, để không còn nghĩ máy tự có điện.",
    "1.2": "Nắm mạch kín và vai trò công tắc, nền cho mọi mạch sau này.",
    "1.3": "Gặp transistor, công tắc tí hon làm nên con chip.",
    "1.4": "Ghép cổng logic để máy ra quyết định đúng hoặc sai.",
    "1.5": "Dùng pin và điện an toàn trước khi tự tay thử mạch.",
    "1.6": "Biết vì sao máy nóng và quạt giữ máy chạy ổn định.",
    "1.7": "Thấy cảm biến biến nhiệt độ thành con số cho máy đọc.",
    "1.8": "Tính dòng điện qua điện trở để bảo vệ đèn LED nhỏ.",
    "1.9": "So sánh mắc nối tiếp và song song qua độ sáng của đèn.",
    "1.10": "Tính điện năng và tiền điện từ công suất với thời gian dùng."
   },
   "teacher": {
    "warm": "Bật tắt đèn pin của lớp, hỏi điện từ đâu tới và ai ra lệnh cho đèn.",
    "organize": "Chiếu hình mạch, cho học sinh chỉ tay lần theo đường điện rồi mới mở mô phỏng từng bài.",
    "ask": "Điện có nhìn thấy được không, ta biết nó đang chạy nhờ dấu hiệu nào?; Công tắc tạo ra điện hay chỉ mở đường cho điện?; Vì sao máy tính cần bật tắt nhanh đến vậy?",
    "time": "Mỗi bài khoảng 12–18 phút gồm đọc Bước 0, dự đoán, thử mô phỏng và chốt ý.",
    "primary": "Chỉ dùng pin điện áp thấp và mô phỏng; nhấn mạnh không chạm điện lưới, không mở thiết bị khi chưa được phép.",
    "secondary": "Mở rộng định luật Ôm, công suất, cổng logic hai đầu vào và cảm biến LM35 với số liệu thật.",
    "self": "Đọc Bước 0, tự dự đoán trước khi bấm mô phỏng, rồi ghi một câu giải thích vì sao kết quả lại như vậy."
   },
   "summary": "Máy tính chạy bằng dòng điện được đóng mở có kiểm soát: nguồn cấp điện an toàn, mạch kín cho điện chạy, transistor bật tắt hàng tỉ lần và cổng logic ghép thành quyết định. Kèm theo là thói quen dùng điện an toàn, giữ máy mát và tính được điện năng tiêu thụ."
  },
  "du-lieu": {
   "overview": "Trong máy tính không có chữ, hình hay tiếng thật; tất cả đều được dịch thành dãy số 0 và 1 gọi là bit. Chương này cho em tự tay dịch: chữ thành mã số, ảnh thành lưới điểm, tiếng thành dãy mẫu đo, rồi nén, đo dung lượng, kiểm tra lỗi và xếp dữ liệu vào ngăn xếp, hàng đợi, bảng. Học xong em ước lượng được tệp nặng nhẹ và hiểu vì sao gửi ảnh nét lại lâu.",
   "svg": {
    "type": "flow",
    "title": "Mọi thứ thành bit",
    "items": [
     "Chữ và hình",
     "Dịch thành số",
     "Dãy 0 và 1",
     "Lưu và gửi đi"
    ],
    "note": "Nhìn từ trái sang phải: máy chỉ lưu và gửi dãy 0, 1 sau khi đã dịch."
   },
   "pre": "Em nên biết transistor bật tắt ở chương Điện và mạch.",
   "next": "Chương Phần cứng sẽ chỉ nơi các dãy bit này được xử lí và lưu trữ.",
   "roadmap": {
    "2.1": "Hiểu bit và byte, viên gạch nhỏ nhất của mọi dữ liệu.",
    "2.2": "Biết chữ được gán mã số để máy lưu và hiển thị.",
    "2.3": "Thấy ảnh là lưới điểm ảnh, nét hơn thì nặng hơn.",
    "2.4": "Hiểu tiếng được đo mẫu nhiều lần mỗi giây thành số.",
    "2.5": "Phân biệt nén giữ nguyên và nén bỏ bớt chi tiết.",
    "2.6": "Đổi byte, KB, MB, GB để ước lượng chỗ chứa.",
    "2.7": "Dùng bit chẵn lẻ để phát hiện dữ liệu bị lật bit.",
    "2.8": "Cộng số nhị phân có nhớ và nhận ra tràn số.",
    "2.9": "Phân biệt ngăn xếp vào sau ra trước với hàng đợi.",
    "2.10": "Đọc bảng dữ liệu và lọc hàng theo điều kiện."
   },
   "teacher": {
    "warm": "Giơ hai thẻ 0 và 1, đố lớp mã hóa số đếm từ 0 tới 3 bằng hai thẻ.",
    "organize": "Cho học sinh dự đoán dung lượng trước, rồi mới mở mô phỏng đổi kích thước ảnh, tiếng, tệp.",
    "ask": "Vì sao máy chỉ cần hai trạng thái 0 và 1?; Ảnh nét hơn vì sao gửi lâu hơn?; Nén mạnh nhất có phải lúc nào cũng tốt nhất?",
    "time": "Mỗi bài khoảng 12–18 phút gồm đọc Bước 0, tính nhẩm, thử mô phỏng và chốt ý.",
    "primary": "Dùng đèn, thẻ số và ví dụ tệp thật của lớp; phép tính giữ ở nhân chia đơn giản, làm tròn dễ hiểu.",
    "secondary": "Mở rộng mã UTF-8, bit chẵn lẻ, tràn số 4 bit và điều kiện lọc kết hợp trong bảng dữ liệu.",
    "self": "Đọc Bước 0, tự tính thử một ví dụ khác số trong bài, rồi kiểm tra bằng mô phỏng và ghi lại chỗ mình đoán sai."
   },
   "summary": "Bit là đơn vị nhỏ nhất, tám bit thành một byte, và mọi chữ, hình, tiếng đều dịch thành dãy bit để lưu, nén, kiểm tra lỗi và truyền đi. Hiểu dung lượng giúp em chọn đúng cách gửi, lưu và sắp xếp dữ liệu trong máy."
  },
  "phan-cung": {
   "overview": "Mở thùng máy ra, em gặp một thành phố linh kiện: CPU xử lí như bộ não, RAM là bàn làm việc chứa việc đang làm, ổ cứng là tủ hồ sơ lưu lâu dài, bo mạch chủ nối mọi thứ lại. Chương này giúp em phân biệt thiết bị vào và ra, chọn cấu hình cân bằng cho phòng Tin, và hiểu GPU, bộ nhớ đệm, màn hình cùng con chip tất cả trong một của điện thoại.",
   "svg": {
    "type": "parts",
    "title": "Thành phố trong thùng máy",
    "items": [
     "Bo mạch chủ",
     "CPU|bộ não",
     "RAM|bàn làm việc",
     "Ổ cứng|tủ hồ sơ",
     "Quạt|tản nhiệt"
    ],
    "note": "Nhìn vào trung tâm: mọi linh kiện đều nối về bo mạch chủ."
   },
   "pre": "Em nên biết bit, byte và dung lượng ở chương Dữ liệu.",
   "next": "Chương Hệ điều hành sẽ cho thấy phần mềm quản gia điều phối các linh kiện này.",
   "roadmap": {
    "3.1": "Hiểu CPU lấy lệnh, giải mã, thực thi theo nhịp đồng hồ.",
    "3.2": "Biết RAM chứa chương trình đang chạy, đầy thì máy chậm.",
    "3.3": "Phân biệt ổ cứng lưu lâu dài, SSD nhanh hơn HDD.",
    "3.4": "Thấy bo mạch chủ nối mọi linh kiện thành một hệ thống.",
    "3.5": "Phân loại thiết bị vào, thiết bị ra và thiết bị hai chiều.",
    "3.6": "Chọn linh kiện cân bằng và chẩn đoán lỗi theo triệu chứng.",
    "3.7": "Hiểu GPU tính song song hàng triệu điểm ảnh cùng lúc.",
    "3.8": "Biết bộ nhớ đệm giữ dữ liệu hay dùng gần CPU.",
    "3.9": "Đọc tần số quét màn hình và thời gian mỗi khung hình.",
    "3.10": "Nhận ra điện thoại gom nhiều khối xử lí vào một chip."
   },
   "teacher": {
    "warm": "Đặt ba thẻ CPU, RAM, ổ cứng lên bàn, đố lớp thẻ nào là bàn làm việc, thẻ nào là tủ hồ sơ.",
    "organize": "Chiếu sơ đồ bộ phận, cho học sinh chỉ và gọi tên trước khi mở mô phỏng vận hành từng linh kiện.",
    "ask": "Vì sao RAM đầy máy lại chậm?; Ổ chứa lớn có làm máy nhanh không?; Điện thoại mỏng vậy linh kiện nằm ở đâu?",
    "time": "Mỗi bài khoảng 12–18 phút gồm đọc Bước 0, quan sát mô phỏng và thảo luận chọn cấu hình.",
    "primary": "Dùng ẩn dụ bàn làm việc và tủ hồ sơ xuyên suốt; không mở thùng máy thật khi đang cắm điện.",
    "secondary": "Mở rộng nhịp GHz, bộ nhớ đệm nhiều tầng, tần số quét và các khối trong SoC điện thoại.",
    "self": "Đọc Bước 0, vẽ lại sơ đồ linh kiện bằng tay, ghi vai trò mỗi bộ phận rồi mới thử mô phỏng."
   },
   "summary": "Phần cứng là cơ thể của máy tính: CPU xử lí, RAM giữ việc đang làm, ổ cứng lưu lâu dài, bo mạch nối kết, thiết bị vào ra giao tiếp với người dùng. Chọn linh kiện cân bằng theo nhu cầu giúp máy chạy mượt mà không lãng phí."
  },
  "he-dieu-hanh": {
   "overview": "Phần cứng mạnh đến đâu cũng cần một người quản gia: hệ điều hành khởi động máy, sắp xếp tệp thư mục, chia CPU và RAM cho các chương trình, cấp quyền cho ứng dụng, báo lỗi và cập nhật vá bảo mật. Chương này cho em tập làm quản gia cùng nó, từ lúc bấm nút nguồn tới khi tắt máy an toàn, kể cả những việc khó như chia lượt CPU và bộ nhớ ảo.",
   "svg": {
    "type": "parts",
    "title": "Người quản gia của máy",
    "items": [
     "Hệ điều hành",
     "Tệp và|thư mục",
     "Tiến trình|đang chạy",
     "Quyền ứng dụng",
     "Cập nhật|bảo mật"
    ],
    "note": "Nhìn vào trung tâm: hệ điều hành đứng giữa người dùng, ứng dụng và phần cứng."
   },
   "pre": "Em nên biết CPU, RAM và ổ cứng ở chương Phần cứng.",
   "next": "Chương Phần mềm sẽ xem các ứng dụng sống trên nền hệ điều hành ra sao.",
   "roadmap": {
    "4.1": "Theo dõi máy tự kiểm tra và nạp hệ điều hành khi bật.",
    "4.2": "Tổ chức tệp trong thư mục theo đường dẫn rõ ràng.",
    "4.3": "Hiểu tiến trình và cách đóng chương trình bị treo.",
    "4.4": "Cấp cho ứng dụng chỉ quyền thật sự cần thiết.",
    "4.5": "Đọc thông báo lỗi để đoán nguyên nhân và xử lí.",
    "4.6": "Phân biệt tắt máy, khởi động lại và chế độ ngủ.",
    "4.7": "Thấy hệ điều hành chia lượt CPU cho nhiều việc.",
    "4.8": "Hiểu bộ nhớ ảo mượn ổ cứng khi RAM chật chỗ.",
    "4.9": "Biết trình điều khiển phiên dịch cho từng thiết bị.",
    "4.10": "Cập nhật hệ điều hành an toàn để vá lỗ hổng."
   },
   "teacher": {
    "warm": "Bấm nút nguồn một máy và đếm giây tới màn hình chính, hỏi lớp máy đang làm gì trong lúc chờ.",
    "organize": "Cho học sinh thao tác thật trên máy lớp: tạo thư mục, mở trình quản lí tác vụ, đọc thông báo lỗi mẫu.",
    "ask": "Ai chia CPU cho các chương trình?; Vì sao ứng dụng vẽ tranh xin quyền vị trí?; Tắt máy và chế độ ngủ khác nhau chỗ nào?",
    "time": "Mỗi bài khoảng 12–18 phút gồm đọc Bước 0, thao tác thử và chốt quy tắc an toàn.",
    "primary": "Ưu tiên thói quen dùng máy đúng: lưu bài, tắt máy đúng cách, hỏi thầy cô trước khi cấp quyền lạ.",
    "secondary": "Mở rộng chia lượt CPU, lỗi trang bộ nhớ ảo và vai trò trình điều khiển thiết bị.",
    "self": "Đọc Bước 0, tự thao tác lại trên máy của mình một lần, ghi lại thông báo lạ gặp phải để hỏi thầy cô."
   },
   "summary": "Hệ điều hành là quản gia khởi động máy, quản lí tệp, tiến trình, quyền ứng dụng và cập nhật bảo mật. Dùng máy giỏi là biết tổ chức thư mục, đóng chương trình treo đúng cách, đọc thông báo lỗi và tắt máy an toàn."
  },
  "phan-mem": {
   "overview": "Một chiếc máy tính làm được nhiều việc nhờ nhiều chương trình, mỗi chương trình chuyên một nghề: vẽ, viết, duyệt web, học tập. Chương này phân biệt ứng dụng với hệ điều hành, theo chân trình duyệt tải trang, ngắm giao diện dễ dùng, thử làm chương trình gãy bằng kiểm thử, tôn trọng bản quyền, và chạm vào ba viên gạch lập trình là biến, điều kiện, vòng lặp cùng thuật toán tìm kiếm nhị phân.",
   "svg": {
    "type": "flow",
    "title": "Chương trình tới tay em",
    "items": [
     "Ý tưởng",
     "Viết mã",
     "Kiểm thử",
     "Phát hành",
     "Cập nhật"
    ],
    "note": "Đi theo mũi tên: chương trình sống tiếp sau ngày phát hành nhờ cập nhật."
   },
   "pre": "Em nên biết hệ điều hành quản lí máy ở chương trước.",
   "next": "Chương Mạng và Internet sẽ nối các chương trình này với thế giới bên ngoài.",
   "roadmap": {
    "5.1": "Phân biệt ứng dụng chuyên một việc với hệ điều hành.",
    "5.2": "Theo chân trình duyệt tải và vẽ trang web.",
    "5.3": "Nhận ra giao diện tốt tự giải thích cách dùng.",
    "5.4": "Kiểm thử chương trình bằng nhiều tình huống khó.",
    "5.5": "Tôn trọng bản quyền và tránh bản sao chép trái phép.",
    "5.6": "Thấy vòng đời chương trình từ ý tưởng tới cập nhật.",
    "5.7": "Tìm nhanh bằng cách loại bỏ một nửa mỗi lần.",
    "5.8": "Dùng biến lưu điểm số và số mạng thay đổi.",
    "5.9": "Rẽ nhánh chương trình theo điều kiện đúng sai.",
    "5.10": "Lặp thao tác nhiều lần bằng vòng lặp gọn gàng."
   },
   "teacher": {
    "warm": "Hỏi lớp máy tính ở nhà dùng để làm những việc gì, ghi mỗi việc thành một ứng dụng riêng.",
    "organize": "Cho học sinh thao tác thật: mở trình duyệt, thử nút bấm, chạy đoạn lệnh biến và vòng lặp mẫu.",
    "ask": "Vì sao một máy cần nhiều chương trình?; Giao diện đẹp có phải nhiều màu nhất?; Chạy thử một lần đúng đã đủ tin chương trình chưa?",
    "time": "Mỗi bài khoảng 12–18 phút gồm đọc Bước 0, thao tác thử và thảo luận.",
    "primary": "Gắn mỗi khái niệm với ứng dụng học sinh dùng hằng ngày; lập trình dùng khối lệnh trực quan trước.",
    "secondary": "Mở rộng tìm kiếm nhị phân, trường hợp biên khi kiểm thử và bản quyền phần mềm nguồn mở.",
    "self": "Đọc Bước 0, tự thử một ví dụ khác trên máy, ghi lại kết quả khác dự đoán của mình."
   },
   "summary": "Phần mềm gồm hệ điều hành quản lí toàn máy và các ứng dụng chuyên từng việc, được thiết kế giao diện dễ dùng, kiểm thử kĩ, tôn trọng bản quyền và cập nhật suốt vòng đời. Biến, điều kiện, vòng lặp là ba viên gạch đầu tiên để em tự viết chương trình."
  },
  "mang-internet": {
   "overview": "Máy tính nối với nhau thành mạng lớp học để chia sẻ máy in và tệp, rồi nối ra Internet toàn cầu qua gói tin, danh bạ DNS và máy chủ luôn bật. Chương này theo chân một bức ảnh bị chia thành gói nhỏ, đi qua Wi-Fi, tìm đường tới máy chủ, và học cách đọc băng thông, địa chỉ IP, ổ khóa HTTPS cùng sợi cáp quang dưới biển.",
   "svg": {
    "type": "flow",
    "title": "Gói tin đi qua mạng",
    "items": [
     "Máy của em",
     "Wi-Fi|lớp học",
     "Internet|nhiều tuyến đường",
     "Máy chủ|trang web"
    ],
    "note": "Đi theo mũi tên: dữ liệu rời máy em, qua Wi-Fi rồi ra Internet tới máy chủ."
   },
   "pre": "Em nên biết trình duyệt tải trang web ở chương Phần mềm.",
   "next": "Chương An toàn số sẽ dạy em tự bảo vệ trên chính mạng này.",
   "roadmap": {
    "6.1": "Hiểu mạng nội bộ chia sẻ máy in, tệp trong lớp.",
    "6.2": "Theo gói tin chia nhỏ, đi nhiều đường, ghép lại.",
    "6.3": "Biết DNS dịch tên miền thành địa chỉ số.",
    "6.4": "Phân biệt máy của em với máy chủ chứa trang web.",
    "6.5": "Gửi thư và đồng bộ tệp qua đám mây.",
    "6.6": "Giải thích sóng Wi-Fi yếu dần theo khoảng cách.",
    "6.7": "Phân biệt MB, Mbps và độ trễ khi tải tệp.",
    "6.8": "Đọc địa chỉ IP và kiểm tra cùng mạng con.",
    "6.9": "Hiểu HTTPS mã hóa nội dung trên đường truyền.",
    "6.10": "Thấy ánh sáng truyền trong sợi quang nhờ phản xạ."
   },
   "teacher": {
    "warm": "Hỏi lớp một máy in phục vụ cả phòng Tin bằng cách nào, vẽ sơ đồ nối dây lên bảng.",
    "organize": "Cho học sinh đóng vai gói tin đi qua các trạm trong lớp trước khi mở mô phỏng mạng.",
    "ask": "Mất Internet máy còn dùng được gì?; Ảnh gửi đi nguyên khối hay chia nhỏ?; Ổ khóa HTTPS có đảm bảo trang tốt không?",
    "time": "Mỗi bài khoảng 12–18 phút gồm đọc Bước 0, đóng vai hoặc thử mô phỏng, chốt ý.",
    "primary": "Dùng ẩn dụ bưu điện: gói tin như phong bì, địa chỉ như số nhà, máy chủ như thư viện luôn mở.",
    "secondary": "Mở rộng băng thông, độ trễ, mạng con /24, chứng chỉ HTTPS và phản xạ toàn phần.",
    "self": "Đọc Bước 0, vẽ lại hành trình một gói tin từ máy mình tới trang web hay dùng."
   },
   "summary": "Mạng nối các máy để chia sẻ tài nguyên; Internet chia dữ liệu thành gói tin, dùng DNS tra địa chỉ, máy chủ phục vụ trang web, Wi-Fi và cáp quang chở dữ liệu đi xa. Hiểu băng thông, địa chỉ IP và HTTPS giúp em dùng mạng nhanh và an toàn."
  },
  "an-toan-so": {
   "overview": "Mạng Internet mở ra thế giới học tập, nhưng cũng có thư giả, mã độc, tin giả và người lạ xin thông tin. Chương này bám nội dung an toàn mạng của nhà trường: tạo mật khẩu mạnh, bật xác thực hai bước, nhận diện lừa đảo, sao lưu bài làm, giữ quyền riêng tư, ứng xử văn minh và cân bằng thời gian màn hình để mắt và giấc ngủ đều khỏe.",
   "svg": {
    "type": "parts",
    "title": "Lá chắn an toàn số",
    "items": [
     "Em trên mạng",
     "Mật khẩu mạnh",
     "Xác thực|hai bước",
     "Sao lưu|bài làm",
     "Kiểm chứng|tin tức"
    ],
    "note": "Nhìn các nhãn quanh em: nhiều lớp bảo vệ cùng giữ tài khoản và dữ liệu an toàn."
   },
   "pre": "Em nên biết thư điện tử, đám mây và HTTPS ở chương Mạng.",
   "next": "Chương Trí tuệ nhân tạo sẽ xem máy học từ dữ liệu và vì sao vẫn cần em kiểm chứng.",
   "roadmap": {
    "7.1": "Tạo mật khẩu dài, khó đoán, không dùng chung.",
    "7.2": "Nhận diện thư giả xin mật khẩu, dụ bấm liên kết.",
    "7.3": "Sao lưu bài làm ở nơi khác phòng sự cố.",
    "7.4": "Hiểu dấu chân số và nghĩ trước khi chia sẻ.",
    "7.5": "Ứng xử văn minh, bảo vệ bạn trên mạng.",
    "7.6": "Cân bằng chơi, học, nghỉ mắt và giấc ngủ.",
    "7.7": "Bật lớp khóa thứ hai cho tài khoản quan trọng.",
    "7.8": "Phân biệt các loại phần mềm độc hại.",
    "7.9": "Kiểm chứng tin bằng nguồn và đối chiếu độc lập.",
    "7.10": "Cấp quyền tối thiểu cho ứng dụng trên máy."
   },
   "teacher": {
    "warm": "Kể một tình huống thư lạ xin mật khẩu, hỏi lớp dấu hiệu nào làm em nghi ngờ.",
    "organize": "Cho học sinh đóng vai xử lí tình huống an toàn theo nhóm, biểu quyết cách ứng xử đúng.",
    "ask": "Mật khẩu dài hay nhiều kí tự lạ mạnh hơn?; Ai được phép xin mã xác thực của em?; Xóa bài đăng có xóa sạch dấu vết không?",
    "time": "Mỗi bài khoảng 12–18 phút gồm đọc Bước 0, thảo luận tình huống và chốt quy tắc.",
    "primary": "Nhấn mạnh ba thói quen: không chia sẻ mật khẩu và mã, hỏi người lớn khi nghi ngờ, sao lưu bài làm.",
    "secondary": "Mở rộng phân loại mã độc, kiểm chứng nguồn tin và đánh giá rủi ro quyền ứng dụng.",
    "self": "Đọc Bước 0, tự kiểm tra một tài khoản của mình cùng người lớn: mật khẩu, xác thực hai bước, quyền ứng dụng."
   },
   "summary": "An toàn số là nhiều lớp bảo vệ: mật khẩu dài riêng biệt, xác thực hai bước, cảnh giác thư giả và tin giả, sao lưu đều đặn, quyền ứng dụng tối thiểu và ứng xử văn minh. Khi nghi ngờ, dừng lại và hỏi người lớn luôn là lựa chọn đúng."
  },
  "tri-tue-nhan-tao": {
   "overview": "Trí tuệ nhân tạo, gọi tắt là AI, học tìm quy luật từ nhiều ví dụ mẫu thay vì được lập trình từng trường hợp. Chương này cho em huấn luyện mô hình phân biệt hình ảnh, nghe AI nhận diện tiếng nói, thấy AI đoán sai và bịa nguồn, rồi hiểu vì sao con người vẫn phải chịu trách nhiệm và phải kiểm chứng mọi kết quả quan trọng.",
   "svg": {
    "type": "flow",
    "title": "AI học từ ví dụ",
    "items": [
     "Dữ liệu mẫu|có nhãn",
     "Máy tìm|quy luật",
     "Mô hình|đoán thử",
     "Con người|kiểm tra"
    ],
    "note": "Đi theo mũi tên: bước cuối luôn là con người kiểm tra kết quả của máy."
   },
   "pre": "Em nên biết dữ liệu thành số và kiểm chứng tin ở các chương trước.",
   "next": "Chương Phòng thí nghiệm sẽ ghép mọi miền vào sa bàn thực hành tổng hợp.",
   "roadmap": {
    "8.1": "Hiểu AI tìm quy luật trong ví dụ mẫu có nhãn.",
    "8.2": "Huấn luyện, kiểm tra và sửa mô hình dần dần.",
    "8.3": "Thấy AI nhận diện hình ảnh và tiếng nói.",
    "8.4": "Nhận ra AI có thể sai dù nói rất tự tin.",
    "8.5": "Biết con người chịu trách nhiệm khi dùng AI.",
    "8.6": "Dùng AI hỗ trợ học tập mà vẫn tự làm bài.",
    "8.7": "Hiểu AI tạo chữ dự đoán từ tiếp theo.",
    "8.8": "Tính đầu ra một nơ-ron nhân tạo đơn giản.",
    "8.9": "Thấy AI tạo hình bằng khử nhiễu từng bước.",
    "8.10": "Nhận ra thiên kiến khi dữ liệu huấn luyện lệch."
   },
   "teacher": {
    "warm": "Giơ ảnh mèo và chó, hỏi lớp em dựa vào dấu hiệu nào để phân biệt, máy sẽ học dấu hiệu ấy ra sao.",
    "organize": "Cho học sinh tự gán nhãn dữ liệu mẫu, huấn luyện mô hình nhỏ và kiểm tra bằng ví dụ mới.",
    "ask": "AI có hiểu con mèo như người không?; AI nói tự tin có chắc đúng không?; AI làm sai, ai chịu trách nhiệm?",
    "time": "Mỗi bài khoảng 12–18 phút gồm đọc Bước 0, thử mô hình và thảo luận kiểm chứng.",
    "primary": "Nhấn mạnh AI là máy tìm quy luật, không có cảm xúc như người; mọi kết quả quan trọng đều cần người kiểm tra.",
    "secondary": "Mở rộng trọng số nơ-ron, xác suất từ tiếp theo, khử nhiễu tạo hình và thiên kiến dữ liệu.",
    "self": "Đọc Bước 0, thử một mô hình mẫu, ghi lại một lần AI đoán sai và cách em phát hiện."
   },
   "summary": "AI học quy luật từ dữ liệu mẫu, nhận diện hình và tiếng, tạo chữ và hình theo xác suất, nhưng có thể sai và mang thiên kiến của dữ liệu. Con người chọn cách dùng, kiểm chứng kết quả và chịu trách nhiệm cuối cùng."
  },
  "phong-thi-nghiem": {
   "overview": "Phòng thí nghiệm là nơi ghép mọi miền đã học vào việc thật: lắp một bộ máy hoàn chỉnh, dựng mạng cho phòng Tin, chẩn đoán sự cố như kỹ sư hệ thống, tối ưu cấu hình theo ngân sách và thiết kế dự án cuối kì cho lớp. Kèm theo là xưởng sắp xếp, mật mã Caesar và dựng trang web HTML đầu tiên của chính các em học sinh.",
   "svg": {
    "type": "flow",
    "title": "Kỹ sư nhí làm việc",
    "items": [
     "Quan sát|triệu chứng",
     "Đoán nguyên nhân",
     "Thử sửa|từng bước",
     "Kiểm tra|lại kết quả"
    ],
    "note": "Đi theo mũi tên: sửa chữa có phương pháp, không đoán mò hay thay bừa linh kiện."
   },
   "pre": "Em nên học qua phần cứng, hệ điều hành, mạng và an toàn số.",
   "next": "Chương Kho tri thức mở ra từ điển, lịch sử và hướng tự học tiếp theo.",
   "roadmap": {
    "9.1": "Lắp bộ máy hoàn chỉnh và sửa lỗi lắp ráp.",
    "9.2": "Dựng mạng phòng Tin và tìm chặng đứt kết nối.",
    "9.3": "Chẩn đoán sự cố theo triệu chứng như kỹ sư.",
    "9.4": "Tối ưu cấu hình cân bằng tốc độ và chi phí.",
    "9.5": "Thiết kế hệ thống cho lớp và trình bày dự án.",
    "9.6": "Ưu tiên sửa nhiều sự cố trong ngân sách hạn chế.",
    "9.7": "Lần theo hành trình một cú nhấp chuột.",
    "9.8": "Chạy sắp xếp nổi bọt và đếm số lần hoán đổi.",
    "9.9": "Mã hóa, giải mã và phá mã Caesar đơn giản.",
    "9.10": "Dựng trang web bằng các thẻ HTML cơ bản."
   },
   "teacher": {
    "warm": "Đưa một sự cố giả định của phòng Tin, hỏi lớp kiểm tra gì đầu tiên và vì sao.",
    "organize": "Chia nhóm đóng vai kỹ sư trực, mỗi nhóm nhận một ca sự cố, trình bày chẩn đoán trước lớp.",
    "ask": "Sửa máy bắt đầu từ đâu?; Ngân sách hạn chế ưu tiên việc nào trước?; Máy mạnh có đủ cho một dự án tốt không?",
    "time": "Mỗi bài khoảng 15–20 phút gồm đọc Bước 0, thực hành sa bàn và trình bày kết quả.",
    "primary": "Mọi lắp ráp, sửa chữa đều trên sa bàn mô phỏng; máy thật chỉ quan sát khi đã rút điện, có thầy cô.",
    "secondary": "Mở rộng đếm so sánh hoán đổi, phá mã bằng quét khóa và cấu trúc trang HTML hoàn chỉnh.",
    "self": "Đọc Bước 0, tự chạy sa bàn một lượt, ghi lại quyết định của mình và kết quả sau mỗi lựa chọn."
   },
   "summary": "Phòng thí nghiệm rèn tư duy kỹ sư: quan sát triệu chứng, khoanh vùng nguyên nhân, ưu tiên việc ảnh hưởng nhiều người, tối ưu trong ngân sách và kiểm tra lại sau khi sửa. Dự án cuối kì gói mọi kĩ năng vào một hệ thống phục vụ nhu cầu thật của lớp."
  },
  "kho-tri-thuc": {
   "overview": "Kho tri thức là nơi tra cứu và mở rộng sau hành trình chín chương: từ điển thuật ngữ, lịch sử máy tính từ bàn tính tới chip tỉ transistor, những con người đặt nền móng công nghệ, thuật ngữ Anh Việt, nghề nghiệp tương lai, tư thế ngồi máy, rác thải điện tử, máy tính lượng tử và cách tự học công nghệ an toàn suốt đời cho em.",
   "svg": {
    "type": "tree",
    "title": "Kho tri thức mở rộng",
    "items": [
     "Kho tri thức",
     "Từ điển|thuật ngữ",
     "Lịch sử|và nhân vật",
     "Nghề nghiệp|tương lai",
     "Tự học|an toàn"
    ],
    "note": "Nhìn từ gốc tỏa xuống: bốn nhánh tra cứu và mở rộng cho em tự khám phá."
   },
   "pre": "Em nên đi qua các chương nền để thuật ngữ trong kho có chỗ bám.",
   "next": "Học xong kho này, em quay lại miền mình thích nhất và đào sâu thêm một tầng nữa.",
   "roadmap": {
    "10.1": "Tra nghĩa thuật ngữ bằng lời dễ hiểu.",
    "10.2": "Đi từ bàn tính tới máy tính hiện đại.",
    "10.3": "Gặp những người đặt nền móng công nghệ.",
    "10.4": "Tài liệu giúp giáo viên dùng COSPUTER hiệu quả.",
    "10.5": "Đối chiếu thuật ngữ Anh Việt thường gặp.",
    "10.6": "Khám phá nhiều nghề trong thế giới công nghệ.",
    "10.7": "Ngồi đúng tư thế, nghỉ mắt hợp lí.",
    "10.8": "Phân loại và xử lí rác thải điện tử.",
    "10.9": "Làm quen qubit và máy tính lượng tử.",
    "10.10": "Lập kế hoạch tự học công nghệ an toàn."
   },
   "teacher": {
    "warm": "Đố lớp một thuật ngữ nghe quen mà khó giải thích, mở kho tri thức tra cùng nhau.",
    "organize": "Cho học sinh tự chọn nút trong kho để khám phá, báo cáo lại một điều mới học được.",
    "ask": "Máy tính nhỏ dần nhờ điều gì?; Làm công nghệ có những nghề nào?; Tự học an toàn bắt đầu từ đâu?",
    "time": "Mỗi bài khoảng 10–15 phút gồm đọc Bước 0, tra cứu và chia sẻ điều mới.",
    "primary": "Khuyến khích tò mò và tra cứu; phần lượng tử chỉ dừng ở ý tưởng xác suất dễ hiểu.",
    "secondary": "Mở rộng lịch sử transistor, thuật ngữ chuyên ngành và nguyên lí qubit.",
    "self": "Đọc Bước 0, chọn một thuật ngữ hoặc nhân vật để tìm hiểu thêm từ nguồn uy tín, ghi lại ba ý chính."
   },
   "summary": "Kho tri thức gói thuật ngữ, lịch sử, nhân vật, nghề nghiệp và kĩ năng tự học an toàn. Nó nhắc em rằng máy tính là thành quả nhiều thế hệ, và hành trình học công nghệ của em chỉ mới bắt đầu."
  }
 },
 "nodes": {
  "1.1": {
   "open": "Giờ Tin học, một máy để bàn bỗng tắt phụp khi dây nguồn bị tuột khỏi ổ cắm, trong khi máy xách tay của thầy vẫn sáng bình thường. Cùng là máy tính, vì sao một máy mất điện ngay còn máy kia thì không?",
   "svg": {
    "type": "flow",
    "title": "Điện vào máy để bàn",
    "items": [
     "Ổ cắm|điện lưới",
     "Bộ nguồn|trong thùng máy",
     "Bo mạch|và linh kiện",
     "Màn hình|hiện hình"
    ],
    "note": "Hãy nhìn hộp bộ nguồn ở giữa: điện phải đi qua nó trước khi tới linh kiện."
   },
   "points": [
    [
     "Máy tính cần điện liên tục",
     "Mọi linh kiện trong máy, từ chip xử lí tới màn hình, đều chỉ làm việc khi có dòng điện chạy qua. Mất điện là hoạt động dừng lại, giống đèn tắt khi ngắt công tắc. Máy để bàn không có pin dự trữ nên tắt ngay khi mất nguồn."
    ],
    [
     "Bộ nguồn là người gác cổng",
     "Điện từ ổ cắm tường mạnh hơn nhiều so với mức linh kiện chịu được. Bộ nguồn trong thùng máy nhận điện ấy, hạ xuống các mức thấp và ổn định rồi mới chia cho bo mạch, ổ cứng, quạt. Nhờ vậy chip nhỏ xíu không bị quá tải."
    ],
    [
     "Máy xách tay có pin dự trữ",
     "Máy xách tay và máy tính bảng mang theo pin sạc bên trong. Khi rút dây sạc, pin tiếp tục cấp điện nên máy vẫn chạy một lúc. Máy để bàn thường không có pin lớn như vậy, trừ khi gắn thêm bộ lưu điện riêng."
    ],
    [
     "Nơi em gặp hằng ngày",
     "Cục sạc điện thoại, bộ nguồn máy tính và pin dự phòng đều làm cùng một việc: đưa điện về mức vừa với thiết bị. Thấy sạc nóng bất thường hay dây sờn, em báo người lớn thay vì tự dùng tiếp."
    ]
   ],
   "remember": "Máy tính chỉ chạy khi có điện ở mức phù hợp; bộ nguồn và cục sạc giữ vai trò đưa điện về mức an toàn cho linh kiện.",
   "ask": "Nếu bộ nguồn hỏng, máy có thể còn chạy được không?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, chiếu sơ đồ đường điện rồi hỏi lớp máy nào còn sáng khi rút dây. Nhấn mạnh bộ nguồn là trạm trung gian, tránh để học sinh nghĩ chip dùng thẳng điện ổ cắm. Không cho học sinh chạm vào ổ điện thật khi thảo luận.",
   "next": "Đã biết điện vào máy qua đâu, bài sau em tự đóng mở một mạch điện nhỏ bằng công tắc."
  },
  "1.2": {
   "open": "Trong hộp đồ dùng của thầy có một quạt mini chạy pin: gạt nhẹ chiếc cần nhỏ, cánh quạt quay vù vù; gạt ngược lại, quạt đứng yên. Chiếc cần nhỏ ấy không chứa pin, vậy nó điều khiển quạt bằng cách nào?",
   "svg": {
    "type": "circuit",
    "title": "Mạch đèn chạy pin",
    "items": [
     "Pin",
     "Dây dẫn",
     "Công tắc",
     "Đèn"
    ],
    "note": "Nhìn vòng dây khép kín: pin, dây dẫn, công tắc và đèn nối thành một vòng tròn hoàn chỉnh."
   },
   "points": [
    [
     "Bốn bộ phận, bốn vai trò",
     "Pin là nguồn cấp điện, giống bình nước dự trữ cho cả mạch. Dây dẫn là đường đi đưa điện từ pin tới nơi cần dùng. Công tắc là chiếc cổng đóng mở đường đi ấy. Đèn là nơi điện biến thành ánh sáng để ta nhìn thấy."
    ],
    [
     "Mạch kín là vòng khép hoàn chỉnh",
     "Dòng điện chỉ chạy khi có một vòng kín nối liền từ cực này của pin, qua dây dẫn, công tắc, đèn, rồi trở về cực còn lại của pin. Thiếu bất kì đoạn nào, vòng bị đứt và điện không còn đường để đi."
    ],
    [
     "Công tắc không tạo ra điện",
     "Nhiều bạn tưởng công tắc sinh ra điện cho đèn, nhưng công tắc chỉ nối hoặc ngắt đường dây. Khi đóng công tắc, hai mẩu kim loại chạm nhau, vòng kín hoàn thành. Khi mở, chúng tách ra, để lại một khoảng hở nhỏ chặn dòng điện."
    ],
    [
     "Ví dụ quanh em",
     "Đèn pin, chuông cửa chạy pin và đồ chơi điện đều dùng cùng nguyên tắc vòng kín này. Khi đồ chơi không chạy, người sửa thường kiểm tra pin còn tốt không, dây có đứt không và công tắc có đóng thật chưa."
    ]
   ],
   "remember": "Điện chỉ chạy trong một vòng kín hoàn chỉnh; pin cấp điện, dây dẫn đưa đường, công tắc đóng mở, đèn dùng điện để sáng.",
   "ask": "Nếu thay đèn bằng chuông nhỏ, mạch cần những bộ phận nào?",
   "teacher": "Đọc Bước 0 khoảng 4 phút, cho học sinh chỉ tay lần theo vòng mạch trên hình và gọi tên từng bộ phận. Lỗi hay gặp là nghĩ công tắc tạo điện; hãy tháo pin khỏi mô phỏng để lớp thấy đóng công tắc cũng không có gì xảy ra.",
   "next": "Công tắc tay gạt này rất chậm; bài sau em gặp công tắc điện tử tí hon đóng mở hàng tỉ lần."
  },
  "1.3": {
   "open": "Mở nắp một con chip ra, em sẽ không thấy bánh răng hay cần gạt nào cả. Bên trong chỉ có hàng tỉ cấu trúc nhỏ hơn sợi tóc, vậy mà chúng đóng mở nhanh hơn bất kì ngón tay nào trên đời.",
   "svg": {
    "type": "compare",
    "title": "Công tắc tay và transistor",
    "items": [
     [
      "Công tắc tay",
      "Gạt bằng ngón tay",
      "Đóng mở vài lần|mỗi giây"
     ],
     [
      "Transistor",
      "Điều khiển bằng điện",
      "Đóng mở hàng tỉ lần|mỗi giây"
     ]
    ],
    "note": "So sánh hai cột: khác nhau lớn nhất nằm ở cách đóng mở và tốc độ."
   },
   "points": [
    [
     "Transistor là công tắc điện tử",
     "Transistor là một cấu trúc bán dẫn siêu nhỏ có thể cho dòng điện đi qua hoặc chặn lại. Nó không có bộ phận chuyển động, nên không mòn như công tắc cơ học và có thể thu nhỏ tới mức hàng tỉ chiếc nằm gọn trên một con chip."
    ],
    [
     "Một tín hiệu nhỏ điều khiển dòng lớn hơn",
     "Transistor thường có ba cực: hai cực cho dòng chính đi qua và một cực điều khiển gọi là cực cổng. Chỉ cần thay đổi điện áp nhỏ ở cực cổng, trạng thái đóng mở của cả transistor thay đổi theo, giống ngón tay gạt một cánh cổng nặng."
    ],
    [
     "Bật tắt thành con số",
     "Khi transistor cho điện qua, máy ghi nhận trạng thái bật; khi chặn lại, máy ghi nhận tắt. Hai trạng thái ấy chính là nền của số 1 và 0. Ghép hàng tỉ transistor, máy tính đếm, so sánh và ghi nhớ được mọi thứ."
    ],
    [
     "Mở rộng cho anh chị THCS",
     "Transistor còn khuếch đại tín hiệu trong loa và đài, nhưng trong máy tính nó chủ yếu làm công tắc. Chip hiện đại chứa hàng chục tỉ transistor, mỗi chiếc nhỏ chỉ vài nanômét, tức nhỏ hơn vi khuẩn rất nhiều lần."
    ]
   ],
   "remember": "Transistor là công tắc điện tử không bộ phận chuyển động; một tín hiệu điện nhỏ ở cực cổng quyết định nó cho dòng điện qua hay chặn lại.",
   "ask": "Vì sao công tắc cơ học không thể làm nên con chip máy tính?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, so sánh tốc độ gạt công tắc tay với con số hàng tỉ lần mỗi giây. Nhấn mạnh không có cần gạt tí hon trong chip; lỗi hay gặp là tưởng transistor là công tắc cơ học thu nhỏ.",
   "next": "Một transistor chỉ bật hoặc tắt; bài sau ghép nhiều transistor thành cổng ra quyết định."
  },
  "1.4": {
   "open": "Trò chơi điện tử chỉ cho nhân vật qua cổng khi em vừa có chìa khóa vừa đủ điểm. Máy tính kiểm tra hai điều kiện ấy không bằng lời nói, mà bằng những mạch nhỏ chỉ biết đúng và sai.",
   "svg": {
    "type": "flow",
    "title": "Từ điều kiện tới quyết định",
    "items": [
     "Điều kiện 1|chìa khóa",
     "Điều kiện 2|điểm số",
     "Cổng logic|kiểm tra",
     "Quyết định|mở hay đóng"
    ],
    "note": "Đi theo mũi tên: hai điều kiện cùng đi vào cổng logic trước khi có quyết định."
   },
   "points": [
    [
     "Đúng và sai thành tín hiệu điện",
     "Trong mạch logic, điện áp cao thường được hiểu là đúng, tức số 1; điện áp thấp là sai, tức số 0. Nhờ quy ước đơn giản này, transistor bật tắt có thể thay mặt cho các câu trả lời đúng sai trong bài toán."
    ],
    [
     "Ba cổng cơ bản",
     "Cổng VÀ chỉ cho kết quả đúng khi mọi đầu vào đều đúng, như cần đủ cả chìa khóa lẫn điểm mới qua cổng. Cổng HOẶC chỉ cần một đầu vào đúng là đủ. Cổng KHÔNG thì đảo ngược: đúng thành sai, sai thành đúng."
    ],
    [
     "Ghép cổng thành quyết định lớn",
     "Ghép nhiều cổng lại, máy kiểm tra được những điều kiện phức tạp: mật khẩu khớp và tài khoản chưa khóa, hoặc pin yếu hay máy quá nóng thì giảm tốc. Mọi chương trình, dù lớn đến đâu, cuối cùng đều quy về các phép đúng sai nhỏ như vậy."
    ],
    [
     "Máy không suy nghĩ như người",
     "Cổng logic không hiểu ý nghĩa của chìa khóa hay điểm số; nó chỉ xử lí tín hiệu điện theo quy tắc cố định. Sự thông minh nằm ở cách con người thiết kế và ghép các quy tắc ấy thành chương trình hữu ích."
    ]
   ],
   "remember": "Cổng VÀ, HOẶC, KHÔNG biến tín hiệu bật tắt thành quyết định đúng sai; ghép nhiều cổng lại thành mọi phép kiểm tra của máy tính.",
   "ask": "Điều kiện nào trong lớp học cần cả hai việc cùng đúng mới được làm?",
   "teacher": "Đọc Bước 0 khoảng 4 phút, cho lớp đóng vai hai điều kiện qua cổng bằng cách giơ thẻ đúng sai. Nhấn mạnh máy không hiểu chữ nghĩa; lỗi hay gặp là gán cảm xúc hay suy nghĩ giống người cho mạch logic.",
   "next": "Máy đã biết ra quyết định bằng điện; bài sau học cách dùng chính nguồn điện ấy cho an toàn."
  },
  "1.5": {
   "open": "Chiếc máy tính bảng của lớp bỗng phồng nhẹ ở mặt lưng và ấm hơn mọi ngày, dù không ai đang dùng. Pin giúp máy chạy khi mất điện, nhưng khi pin có dấu hiệu lạ, ta phải xử lí rất cẩn thận.",
   "svg": {
    "type": "compare",
    "title": "Pin bình thường và pin lạ",
    "items": [
     [
      "Pin bình thường",
      "Mặt lưng phẳng",
      "Ấm nhẹ khi sạc"
     ],
     [
      "Pin có dấu hiệu lạ",
      "Phồng hoặc nóng bất thường",
      "Có mùi lạ"
     ]
    ],
    "note": "So sánh hai cột để nhận ra dấu hiệu pin không còn bình thường."
   },
   "points": [
    [
     "Pin là kho điện mang theo",
     "Pin sạc dự trữ năng lượng hóa học và nhả ra thành điện khi máy cần. Nhờ pin, máy xách tay và điện thoại chạy được xa ổ cắm. Nhưng kho năng lượng càng gọn, ta càng phải giữ nó nguyên vẹn, tránh va chạm và nhiệt nóng."
    ],
    [
     "Dấu hiệu pin không ổn",
     "Pin phồng, nóng bất thường, có mùi lạ hay rò rỉ đều là dấu hiệu hỏng bên trong. Khi ấy tuyệt đối không sạc tiếp, không ép phẳng, không tự cạy mở. Việc đúng là ngừng dùng, đặt máy nơi thoáng mát và báo ngay người lớn xử lí."
    ],
    [
     "An toàn với điện nói chung",
     "Tay ướt không chạm vào phích cắm hay thiết bị điện vì nước giúp điện truyền dễ hơn. Không tự mở thùng máy khi đang cắm điện, không dùng dây sờn hay sạc lạ không rõ nguồn gốc. Mọi thí nghiệm trong chương này chỉ dùng pin điện áp thấp."
    ],
    [
     "Pin nhỏ vẫn cần tôn trọng",
     "Pin cúc áo hay pin tiểu tưởng hiền nhưng vẫn có thể gây hại nếu bị nuốt, chập mạch hoặc vứt bừa. Pin hỏng cần đưa tới điểm thu gom riêng, không bỏ vào thùng rác thường cùng giấy vụn trong lớp."
    ]
   ],
   "remember": "Pin hỏng phồng nóng là tín hiệu dừng ngay và báo người lớn; tay khô, dây nguyên vẹn và không tự mở thiết bị là thói quen giữ an toàn.",
   "ask": "Em thấy bạn định sạc tiếp chiếc máy đang phồng pin, em sẽ nói gì?",
   "teacher": "Đọc Bước 0 khoảng 3 phút rồi cho lớp nhắc lại bốn bước trên hình bằng lời của mình. Nhấn mạnh chỉ thực hành với pin điện áp thấp dưới mắt thầy cô; tuyệt đối không hướng dẫn thao tác điện lưới hay mở pin hỏng.",
   "next": "Dùng điện an toàn rồi, bài sau tìm hiểu vì sao máy làm việc nặng lại nóng lên."
  },
  "1.6": {
   "open": "Đang dựng video cho buổi lễ, chiếc máy của thầy bỗng kêu vù vù và hơi nóng phả ra từ khe bên hông. Quạt trong máy không thổi mát cho người ngồi cạnh, vậy nó đang cứu ai?",
   "svg": {
    "type": "flow",
    "title": "Đường đi của hơi nóng",
    "items": [
     "Chip làm việc|sinh nhiệt",
     "Tấm tản nhiệt|hút nhiệt",
     "Quạt thổi|đẩy khí nóng ra",
     "Khe thoáng|khí mát vào"
    ],
    "note": "Lần theo mũi tên: nhiệt sinh ở chip và được đưa dần ra ngoài máy."
   },
   "points": [
    [
     "Làm việc là sinh nhiệt",
     "Khi transistor đóng mở hàng tỉ lần, một phần điện năng biến thành nhiệt. Chip càng bận, nhiệt sinh ra càng nhiều. Nếu nhiệt không thoát đi, linh kiện nóng dần lên và hoạt động kém ổn định, thậm chí hư hỏng theo thời gian."
    ],
    [
     "Tản nhiệt và quạt phối hợp",
     "Tấm kim loại nhiều lá mỏng gọi là tản nhiệt ôm lấy chip để hút nhiệt và tỏa ra diện tích lớn hơn. Quạt thổi khí mát qua lá ấy, đẩy khí nóng ra khe thoát. Quạt quay nhanh khi máy bận là dấu hiệu hệ thống làm đúng việc."
    ],
    [
     "Quá nóng thì máy tự chậm lại",
     "Để tự bảo vệ, chip có cảm biến nhiệt và sẽ giảm tốc độ xử lí khi quá nóng, giống vận động viên chạy chậm lại khi kiệt sức. Vì vậy máy nóng thường là máy ì ạch; để máy nơi thoáng, kê cao khe thoát giúp ích rõ rệt."
    ],
    [
     "Giữ máy mát trong lớp",
     "Không đặt máy lên chăn gối bịt khe thoáng, không để nắng chiếu thẳng lâu, và báo thầy cô khi quạt kêu lạ hay máy nóng bất thường. Vệ sinh bụi trong máy là việc của người lớn có dụng cụ phù hợp."
    ]
   ],
   "remember": "Chip sinh nhiệt khi làm việc; tản nhiệt và quạt đưa nhiệt ra ngoài, còn chip tự giảm tốc khi quá nóng để bảo vệ chính nó.",
   "ask": "Vì sao kê máy cao lên một chút lại giúp máy mát hơn?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, cho học sinh đặt tay gần khe thoát của máy đang chạy để cảm nhận khí ấm. Lỗi hay gặp là tưởng quạt kêu to nghĩa là máy hỏng; hãy giải thích đó thường là máy đang tự làm mát.",
   "next": "Chip biết mình nóng nhờ cảm biến; bài sau xem cảm biến biến nhiệt độ thành con số ra sao."
  },
  "1.7": {
   "open": "Không ai ngồi cạnh để quạt cho máy tính, vậy mà quạt tự tăng tốc đúng lúc máy nóng lên. Máy không có da để cảm thấy nóng, nhưng nó có một bộ phận đo nhiệt rồi báo thành tín hiệu điện.",
   "svg": {
    "type": "flow",
    "title": "Từ nhiệt độ tới quyết định",
    "items": [
     "Nhiệt độ|tăng lên",
     "Cảm biến|đổi điện áp",
     "Bộ ADC|đổi thành số",
     "Máy so sánh|với ngưỡng",
     "Quạt|tăng tốc"
    ],
    "note": "Nhìn chặng giữa: điện áp phải biến thành con số thì máy mới so sánh được."
   },
   "points": [
    [
     "Cảm biến là giác quan điện tử",
     "Cảm biến biến đại lượng vật lí như nhiệt độ, ánh sáng thành tín hiệu điện. Cảm biến nhiệt như LM35 cho điện áp thay đổi đều theo nhiệt độ: trời càng nóng, điện áp báo về càng cao theo quy luật cố định của nhà sản xuất."
    ],
    [
     "ADC dịch điện áp thành số",
     "Máy tính chỉ so sánh được con số, nên cần bộ chuyển đổi ADC đo điện áp rồi đổi thành giá trị số. ADC đọc mức điện áp ấy, đổi thành con số nhiệt độ tương ứng rồi báo cho chương trình điều khiển biết máy đang nóng tới đâu."
    ],
    [
     "Ngưỡng quyết định hành động",
     "Chương trình đặt sẵn các ngưỡng: dưới 60 độ quạt quay nhẹ, trên 80 độ quạt quay mạnh và chip giảm tốc. Cảm biến ánh sáng trong điện thoại cũng vậy, đo độ sáng quanh em để tự chỉnh màn hình cho vừa mắt."
    ],
    [
     "Máy đo, không cảm thấy",
     "Cảm biến cho con số, không cho cảm giác khó chịu như người. Nếu cảm biến hỏng hoặc bị bụi che, máy có thể quyết định sai. Vì thế số đo cần được kiểm tra khi hành động của máy trở nên bất thường."
    ]
   ],
   "remember": "Cảm biến biến nhiệt độ thành điện áp, ADC biến điện áp thành số, và chương trình so số ấy với ngưỡng để ra lệnh cho quạt.",
   "ask": "Cảm biến nào giúp điện thoại tự xoay màn hình khi em nghiêng máy?",
   "teacher": "Đọc Bước 0 khoảng 4 phút, cho lớp quan sát số nhiệt độ thay đổi khi che tay làm ấm cảm biến trong mô phỏng. Nhấn mạnh máy đo bằng số chứ không cảm thấy nóng; phần mili vôn là mở rộng, học sinh lớp 3 chỉ cần nắm chuỗi biến đổi.",
   "next": "Cảm biến cho điện áp nhỏ xíu; bài sau học cách điện trở giữ dòng điện ở mức vừa phải."
  },
  "1.8": {
   "open": "Đèn LED nhỏ trong hộp thí nghiệm chỉ sáng đẹp khi dòng điện vừa phải: yếu quá thì mờ, mạnh quá thì hỏng ngay. Một linh kiện bé xíu tên điện trở đứng chắn trước LED để giữ dòng điện đúng mức.",
   "svg": {
    "type": "chart",
    "title": "Dòng điện qua LED theo điện trở (mA)",
    "items": [
     [
      "100 Ω",
      30
     ],
     [
      "200 Ω",
      15
     ],
     [
      "300 Ω",
      10
     ],
     [
      "600 Ω",
      5
     ]
    ],
    "note": "Cùng nguồn 3 V: điện trở càng lớn, cột dòng điện càng thấp."
   },
   "points": [
    [
     "Điện trở cản dòng có chủ đích",
     "Điện trở là linh kiện cản trở dòng điện một cách có kiểm soát, đo bằng đơn vị ôm, kí hiệu Ω. Nó không làm mất điện vô ích; nó chia bớt điện áp và giữ dòng qua LED ở mức an toàn để đèn sáng bền."
    ],
    [
     "Định luật Ôm gọn trong một phép chia",
     "Dòng điện I bằng điện áp V chia cho điện trở R. Với nguồn 3 V và điện trở 300 Ω, dòng điện là 3 chia 300 bằng 0,01 ampe, tức 10 mili ampe. Điện trở tăng gấp đôi thì dòng điện giảm còn một nửa."
    ],
    [
     "Đọc biểu đồ để chọn điện trở",
     "Biểu đồ cho thấy cùng nguồn 3 V, điện trở 100 Ω cho dòng 30 mili ampe, còn 600 Ω chỉ cho 5 mili ampe. Người lắp mạch chọn điện trở đủ lớn để LED không quá dòng, nhưng không lớn tới mức đèn mờ tịt."
    ],
    [
     "Mở rộng cho anh chị THCS",
     "Công thức I bằng V chia R dùng cho cả mạch nhà: dây dẫn quá mảnh có điện trở cao sẽ nóng lên khi tải lớn. Trong lớp, ta chỉ tính và thử với pin điện áp thấp, không chạm tới điện lưới."
    ]
   ],
   "remember": "Dòng điện bằng điện áp chia điện trở; điện trở càng lớn dòng càng nhỏ, nhờ đó LED được bảo vệ khỏi quá dòng.",
   "ask": "Giữ nguyên pin, muốn LED mờ đi một chút em thay đổi điều gì?",
   "teacher": "Đọc Bước 0 khoảng 4 phút, tính mẫu một phép chia trên bảng rồi để lớp tự tính cột còn lại của biểu đồ. Lỗi hay gặp là nghĩ điện trở làm hại mạch; hãy nhấn vai trò bảo vệ và chỉ dùng pin điện áp thấp.",
   "next": "Đã biết giữ dòng cho một đèn, bài sau mắc hai đèn theo hai cách và so độ sáng."
  },
  "1.9": {
   "open": "Thầy có hai bóng đèn nhỏ giống hệt nhau và một nguồn pin 6 V. Mắc theo cách này đèn sáng rực, mắc theo cách kia cả hai đều mờ mờ. Cùng một nguồn, vì sao độ sáng lại khác nhau?",
   "svg": {
    "type": "compare",
    "title": "Hai cách mắc hai đèn",
    "items": [
     [
      "Nối tiếp",
      "Đèn nối đuôi nhau",
      "Chia nhau điện áp"
     ],
     [
      "Song song",
      "Mỗi đèn một nhánh",
      "Mỗi đèn đủ điện áp"
     ]
    ],
    "note": "So sánh hai cột: điểm khác là đèn xếp một hàng hay tách thành nhánh riêng."
   },
   "points": [
    [
     "Nối tiếp là xếp hàng một đường",
     "Mắc nối tiếp nghĩa là đèn này nối đuôi đèn kia trên cùng một vòng. Hai đèn giống nhau chia đều nguồn 6 V, mỗi đèn chỉ nhận khoảng 3 V nên sáng mờ hơn. Dòng điện đi qua đèn thứ nhất rồi mới tới đèn thứ hai."
    ],
    [
     "Song song là tách nhánh riêng",
     "Mắc song song, mỗi đèn có một nhánh riêng nối thẳng tới nguồn, nên mỗi đèn nhận đủ 6 V và sáng đúng mức. Đổi lại, nguồn phải cấp dòng cho cả hai nhánh, pin sẽ mau hết hơn so với một đèn."
    ],
    [
     "Tháo một đèn thì sao",
     "Ở mạch nối tiếp, tháo một đèn là vòng đứt, đèn còn lại tắt theo, như dây đèn trang trí cũ hỏng một bóng tối cả dãy. Ở mạch song song, mỗi nhánh có công tắc riêng, tắt một đèn không cần ngắt nguồn đèn kia."
    ],
    [
     "Điện trong nhà dùng song song",
     "Ổ cắm và đèn trong phòng được mắc song song để tắt đèn này không ảnh hưởng đèn kia, và mỗi thiết bị nhận đủ điện áp. Ta chỉ quan sát điều này, không tự thao tác với điện lưới trong nhà."
    ]
   ],
   "remember": "Nối tiếp chia điện áp nên đèn mờ và đứt một chỗ tắt cả dãy; song song cho mỗi đèn đủ điện áp và nhánh độc lập.",
   "ask": "Dây đèn trang trí hỏng một bóng mà cả dãy vẫn sáng thì mắc kiểu nào?",
   "teacher": "Đọc Bước 0 khoảng 4 phút, dự đoán độ sáng trước khi mở mô phỏng hai cách mắc. Nhấn mạnh chỉ thử với pin 6 V trong mô phỏng; lỗi hay gặp là nghĩ cùng nguồn thì đèn sáng như nhau bất kể cách mắc.",
   "next": "Đèn sáng hơn cũng ăn điện nhiều hơn; bài sau tính điện năng và tiền điện của thiết bị."
  },
  "1.10": {
   "open": "Hóa đơn điện tháng này cao hơn tháng trước, cả nhà thắc mắc thiết bị nào ăn điện nhất. Máy tính, quạt và điều hòa đều cắm điện, nhưng số tiền mỗi món gây ra khác nhau rất xa.",
   "svg": {
    "type": "chart",
    "title": "Điện năng một tháng (kWh)",
    "items": [
     [
      "Máy tính|100 W",
      12
     ],
     [
      "Quạt|50 W",
      18
     ],
     [
      "Điều hòa|1000 W",
      120
     ]
    ],
    "note": "Cột điều hòa cao vọt: công suất lớn và dùng nhiều giờ mỗi ngày."
   },
   "points": [
    [
     "Công suất là tốc độ ăn điện",
     "Công suất đo bằng oát, kí hiệu W, cho biết thiết bị tiêu thụ điện nhanh tới mức nào. Điều hòa 1000 W ăn điện gấp mười lần máy tính 100 W trong cùng một giờ, giống vòi nước mở to chảy nhanh hơn vòi mở nhỏ."
    ],
    [
     "Điện năng bằng công suất nhân thời gian",
     "Điện năng tính bằng ki-lô-oát giờ, kí hiệu kWh, chính là số điện ghi trên hóa đơn. Máy tính 100 W, tức 0,1 kW, chạy 4 giờ mỗi ngày trong 30 ngày sẽ dùng 0,1 nhân 4 nhân 30 bằng 12 kWh."
    ],
    [
     "Đọc biểu đồ tháng của một nhà",
     "Quạt chỉ 50 W nhưng chạy 12 giờ mỗi ngày nên một tháng hết 18 kWh, nhiều hơn máy tính. Điều hòa 1000 W chạy 4 giờ mỗi ngày đã tới 120 kWh. Vậy tiền điện phụ thuộc cả công suất lẫn số giờ sử dụng."
    ],
    [
     "Tiết kiệm bằng hai cách",
     "Muốn giảm hóa đơn, ta giảm công suất bằng thiết bị tiết kiệm điện, hoặc giảm thời gian dùng bằng cách tắt khi không cần. Tắt hẳn máy tính cuối ngày thay vì để chế độ chờ cũng góp phần nhỏ mà đều đặn."
    ]
   ],
   "remember": "Điện năng bằng công suất nhân thời gian dùng; thiết bị nhỏ chạy lâu vẫn có thể tốn điện hơn thiết bị lớn chạy ít giờ.",
   "ask": "Thiết bị nào trong nhà em chạy nhiều giờ nhất mỗi ngày?",
   "teacher": "Đọc Bước 0 khoảng 4 phút, tính mẫu máy tính 100 W trên bảng rồi cho lớp tính quạt. Lỗi hay gặp là chỉ nhìn công suất mà quên thời gian; nhấn mạnh đơn vị kWh là số điện trên hóa đơn.",
   "next": "Điện đã sẵn sàng và an toàn; chương sau xem các lần bật tắt ghép thành dữ liệu thế nào."
  },
  "2.1": {
   "open": "Em và bạn ở hai phòng kề nhau, chỉ liên lạc được bằng hai chiếc đèn nhỏ bật hoặc tắt. Làm sao gửi được các con số từ 0 tới 3 chỉ với hai chiếc đèn ấy, không nói một lời nào?",
   "svg": {
    "type": "table",
    "title": "Hai đèn gửi bốn số",
    "items": [
     [
      "Đèn A",
      "Đèn B",
      "Số gửi"
     ],
     [
      "Tắt",
      "Tắt",
      "0"
     ],
     [
      "Tắt",
      "Bật",
      "1"
     ],
     [
      "Bật",
      "Tắt",
      "2"
     ],
     [
      "Bật",
      "Bật",
      "3"
     ]
    ],
    "note": "Đọc từng hàng: mỗi cách bật tắt hai đèn ứng với một con số riêng."
   },
   "points": [
    [
     "Bit là một lựa chọn hai trạng thái",
     "Bit là đơn vị dữ liệu nhỏ nhất, chỉ mang một trong hai giá trị 0 hoặc 1, như đèn tắt hoặc bật. Một bit phân biệt được hai khả năng, chẳng hạn đúng sai, có không, hoặc hai màu đen trắng."
    ],
    [
     "Ghép bit thành nhiều tổ hợp",
     "Hai đèn trong bảng tạo bốn tổ hợp khác nhau nên gửi được bốn số. Thêm đèn thứ ba, mỗi tổ hợp cũ lại đi kèm đèn mới tắt hoặc bật, thành tám tổ hợp. Cứ thế, dãy bit càng dài càng mã hóa được nhiều giá trị khác nhau."
    ],
    [
     "Tám bit thành một byte",
     "Máy tính gom 8 bit thành 1 byte, đơn vị quen thuộc khi đo dung lượng tệp. Một byte có 256 tổ hợp, đủ mã hóa một số từ 0 tới 255, hoặc một kí tự đơn giản, hoặc một mức màu trong ảnh."
    ],
    [
     "Bit và byte không phải một",
     "Nói tệp nặng 8 byte khác hẳn 8 bit: 8 byte tức 64 bit. Khi đọc tốc độ mạng hay dung lượng, em để ý chữ B viết hoa thường chỉ byte, còn b viết thường chỉ bit, nhầm lẫn sẽ lệch nhau tám lần."
    ]
   ],
   "remember": "Bit chỉ có hai giá trị 0 và 1; ghép nhiều bit tạo nhiều tổ hợp, và 8 bit hợp thành 1 byte đếm được 256 giá trị.",
   "ask": "Ba chiếc đèn bật tắt gửi được tối đa bao nhiêu con số khác nhau?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, cho hai học sinh cầm thẻ 0 và 1 mã hóa số lớp hô. Nhấn mạnh bit khác byte; lỗi hay gặp là gọi hai đơn vị này như nhau nên tính dung lượng sai tám lần.",
   "next": "Đã có viên gạch bit, bài sau dùng byte để mã hóa từng chữ cái em gõ."
  },
  "2.2": {
   "open": "Em gõ chữ A trên bàn phím, màn hình hiện chữ A thật đẹp. Nhưng sợi dây từ bàn phím tới máy không chở theo hình chữ nào cả; nó chỉ chở một con số, và máy tra bảng để vẽ lại chữ.",
   "svg": {
    "type": "table",
    "title": "Bảng mã chữ rút gọn",
    "items": [
     [
      "Kí tự",
      "Mã số"
     ],
     [
      "A",
      "65"
     ],
     [
      "B",
      "66"
     ],
     [
      "a",
      "97"
     ],
     [
      "0",
      "48"
     ]
    ],
    "note": "Nhìn cột mã số: mỗi kí tự có một số riêng, chữ hoa và chữ thường khác nhau."
   },
   "points": [
    [
     "Mỗi kí tự một mã số",
     "Máy tính lưu chữ bằng cách gán cho mỗi kí tự một mã số duy nhất theo bảng mã chung. Chữ A hoa mang mã 65, chữ a thường mang mã 97. Khi mở tệp, máy đọc số rồi tra bảng để vẽ đúng hình chữ lên màn hình."
    ],
    [
     "Bảng mã phải đủ rộng",
     "Bảng mã cũ chỉ chứa chữ cái tiếng Anh, số và dấu cơ bản trong một byte. Tiếng Việt có dấu, chữ Hán hay biểu tượng cảm xúc cần bảng mã Unicode rộng hơn, trong đó nhiều kí tự được ghi bằng hai, ba hoặc bốn byte."
    ],
    [
     "Gõ chữ là gửi số",
     "Bấm phím, bàn phím gửi mã của phím; phần mềm kết hợp với dấu em gõ để tạo kí tự hoàn chỉnh rồi lưu mã của nó. Vì vậy cùng một tệp chữ mở ở máy khác vẫn hiện đúng, miễn hai máy dùng chung bảng mã."
    ],
    [
     "Lưu ý khi đổi tên tệp",
     "Đổi đuôi tệp không đổi mã bên trong. Tệp chữ vẫn là dãy mã số dù em đổi tên thế nào; muốn biến thành định dạng khác phải dùng phần mềm chuyển đổi thật sự, không chỉ sửa phần đuôi."
    ]
   ],
   "remember": "Máy lưu chữ dưới dạng mã số theo bảng mã chung; kí tự càng đặc biệt càng có thể cần nhiều byte để ghi lại.",
   "ask": "Vì sao chữ hoa và chữ thường phải mang hai mã số khác nhau?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, cho lớp tra mã của vài chữ trong bảng rồi đoán mã chữ C. Nhấn mạnh máy lưu số chứ không lưu hình chữ; lỗi hay gặp là tưởng màn hình chứa chữ thật bên trong tệp.",
   "next": "Chữ đã thành số, bài sau biến cả bức ảnh lớp thành lưới số điểm ảnh."
  },
  "2.3": {
   "open": "Em chụp ảnh cả lớp để gửi cho thầy, ảnh nhìn trên điện thoại rất nét. Nhưng khi gửi đi, vòng tròn chờ quay mãi không xong. Bức ảnh đẹp ấy nặng hơn em tưởng rất nhiều, vì sao?",
   "svg": {
    "type": "chart",
    "title": "Số điểm ảnh theo kích thước (nghìn điểm)",
    "items": [
     [
      "100×100",
      10
     ],
     [
      "200×100",
      20
     ],
     [
      "200×200",
      40
     ],
     [
      "400×200",
      80
     ]
    ],
    "note": "So các cột: tăng một chiều lên gấp đôi thì số điểm ảnh tăng gấp đôi."
   },
   "points": [
    [
     "Ảnh số là lưới điểm màu",
     "Ảnh trong máy là một lưới gồm nhiều điểm ảnh nhỏ, gọi là pixel, xếp thành hàng và cột. Mỗi điểm mang một màu được ghi bằng số. Đứng xa, mắt em trộn các điểm lại thành hình mượt mà như thật."
    ],
    [
     "Độ phân giải đếm số điểm",
     "Ảnh 200×200 có 40.000 điểm ảnh; ảnh 400×200 có 80.000 điểm. Tăng chiều rộng gấp đôi trong khi chiều cao giữ nguyên thì số điểm tăng gấp đôi, và dung lượng thô của ảnh cũng tăng tương ứng nếu màu mỗi điểm như cũ."
    ],
    [
     "Mỗi điểm còn tốn byte màu",
     "Ảnh màu thường dùng 3 byte cho mỗi điểm: đỏ, lục, lam. Ảnh 1000×1000 có một triệu điểm, tức khoảng 3 MB dữ liệu thô trước khi nén. Ảnh càng nhiều điểm và càng nhiều màu, tệp càng nặng và gửi càng lâu."
    ],
    [
     "Mờ không hẳn do màn hình",
     "Ảnh mờ thường vì ít điểm ảnh hoặc bị nén quá tay, phóng to lên các điểm lộ thành ô vuông. Màn hình chỉ hiển thị những gì tệp chứa; tệp ít điểm thì màn hình tốt đến đâu cũng không bịa thêm chi tiết được."
    ]
   ],
   "remember": "Ảnh số là lưới điểm ảnh mang màu bằng số; thêm điểm hoặc thêm màu đều làm ảnh nét hơn nhưng tệp nặng hơn.",
   "ask": "Ảnh 300×200 có bao nhiêu điểm ảnh tất cả?",
   "teacher": "Đọc Bước 0 khoảng 4 phút, phóng to một ảnh nhỏ để lớp thấy từng ô điểm ảnh. Lỗi hay gặp là đổ lỗi màn hình khi ảnh mờ; hãy cho học sinh đếm điểm ảnh và nhân với 3 byte màu.",
   "next": "Ảnh là lưới điểm đo một lần, bài sau đo âm thanh hàng chục nghìn lần mỗi giây."
  },
  "2.4": {
   "open": "Cả lớp thu âm bài hát tặng thầy. Bản thu nghe càng giống giọng thật, tệp càng phình to, tới mức gửi qua mạng lớp mãi không qua. Máy tính đã ghi lại giọng hát của em bằng cách nào?",
   "svg": {
    "type": "flow",
    "title": "Từ giọng hát tới tệp tiếng",
    "items": [
     "Giọng hát|rung không khí",
     "Micrô|thành tín hiệu điện",
     "Đo mẫu|nhiều lần mỗi giây",
     "Dãy số|lưu thành tệp"
    ],
    "note": "Nhìn chặng đo mẫu: sóng tiếng liên tục bị cắt thành nhiều lát số rời nhau."
   },
   "points": [
    [
     "Âm thanh là sóng rung liên tục",
     "Giọng hát làm không khí rung thành sóng, micrô biến sóng ấy thành tín hiệu điện lên xuống liên tục. Máy tính không lưu được đường cong liên tục, nên nó đo độ cao của sóng tại nhiều thời điểm rồi ghi các con số đo được."
    ],
    [
     "Lấy mẫu càng dày tiếng càng thật",
     "Mỗi lần đo gọi là một mẫu. Thu giọng nói thường đo 16.000 mẫu mỗi giây, nhạc chất lượng cao đo 44.100 mẫu mỗi giây. Đo càng dày, dãy số càng bám sát sóng thật, tiếng phát lại càng trong và giống bản gốc."
    ],
    [
     "Dày hơn thì nặng hơn",
     "Nếu mỗi mẫu tốn 2 byte, một giây thu ở 16.000 mẫu nặng khoảng 32 KB, còn thu 32.000 mẫu mỗi giây sẽ nặng khoảng 64 KB cho cùng một giây. Thời lượng dài gấp đôi cũng làm tệp nặng gấp đôi tương tự."
    ],
    [
     "Chọn mức vừa đủ",
     "Ghi âm bài giảng chỉ cần mức đo vừa phải để nghe rõ chữ, không cần chất lượng phòng thu. Chọn mức lấy mẫu hợp lí giúp tệp nhẹ, gửi nhanh, mà tai người vẫn nghe thoải mái trong lớp học."
    ]
   ],
   "remember": "Máy ghi âm bằng cách đo sóng tiếng nhiều lần mỗi giây thành dãy số; đo càng dày tiếng càng thật và tệp càng nặng.",
   "ask": "Thu âm 10 giây sẽ nặng gấp mấy lần thu âm 5 giây cùng mức đo?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, vỗ tay theo nhịp đo mẫu chậm rồi nhanh để lớp cảm nhận độ dày. Nhấn mạnh máy lưu dãy số đo, không lưu sóng thật; lỗi hay gặp là tưởng tệp chứa nguyên âm thanh gốc.",
   "next": "Tệp ảnh và tiếng đều nặng; bài sau học cách nén gọn chúng để gửi đi dễ hơn."
  },
  "2.5": {
   "open": "Ảnh lớp nặng quá, gửi ba lần đều thất bại. Bạn An bảo nén lại là xong, nhưng nén kiểu nào thì ảnh mở ra vẫn nguyên vẹn, nén kiểu nào thì chi tiết mất đi mãi mãi?",
   "svg": {
    "type": "compare",
    "title": "Hai kiểu nén dữ liệu",
    "items": [
     [
      "Không mất dữ liệu",
      "Gói gọn phần lặp lại",
      "Mở ra nguyên vẹn"
     ],
     [
      "Mất dữ liệu",
      "Bỏ bớt chi tiết khó thấy",
      "Nhẹ hơn nhiều"
     ]
    ],
    "note": "So sánh hai cột: một kiểu giữ nguyên vẹn, một kiểu đánh đổi chi tiết lấy độ nhẹ."
   },
   "points": [
    [
     "Nén là viết tắt thông minh",
     "Nén dữ liệu tìm cách ghi lại thông tin bằng ít byte hơn. Văn bản lặp chữ a mười lần có thể ghi thành a nhân 10 thay vì mười chữ a rời nhau. Giải nén là bung bản viết tắt trở lại dạng ban đầu để sử dụng."
    ],
    [
     "Nén không mất dữ liệu",
     "Kiểu nén này chỉ gói gọn phần lặp lại, không bỏ đi thông tin nào. Tệp văn bản, chương trình và ảnh PNG thường nén theo kiểu này. Giải nén xong, dữ liệu trở lại giống hệt từng bit so với bản gốc ban đầu."
    ],
    [
     "Nén mất dữ liệu bỏ chi tiết",
     "Ảnh JPEG và nhạc MP3 bỏ bớt chi tiết mắt tai khó nhận ra, như vùng màu chuyển rất nhẹ hoặc âm thanh bị tiếng lớn che khuất. Nhờ vậy tệp nhẹ đi nhiều lần, nhưng phần đã bỏ không còn nằm trong tệp nữa."
    ],
    [
     "Nén mạnh chưa chắc đã tốt",
     "Nén ảnh quá tay làm mặt người nhòe, chữ trong ảnh vỡ nét. Bài làm và tài liệu quan trọng nên giữ bản gốc hoặc nén không mất dữ liệu; chỉ nén mất dữ liệu khi gửi bản xem nhanh cho bạn bè."
    ]
   ],
   "remember": "Nén không mất dữ liệu gói gọn phần lặp và khôi phục nguyên vẹn; nén mất dữ liệu bỏ chi tiết để nhẹ hơn nhiều.",
   "ask": "Tệp bài tập của em nên nén theo kiểu nào, vì sao?",
   "teacher": "Đọc Bước 0 khoảng 4 phút, nén thử cùng một ảnh ở hai mức rồi phóng to so sánh. Lỗi hay gặp là nghĩ nén càng mạnh càng tốt; hãy cho lớp nhìn chi tiết bị mất khi nén quá tay.",
   "next": "Đã biết làm tệp nhẹ đi, bài sau đo dung lượng bằng KB, MB, GB cho đúng."
  },
  "2.6": {
   "open": "USB của thầy còn trống 2 GB, cả lớp tranh nhau chép ảnh, video và bài thuyết trình vào. Thứ nào chứa vừa, thứ nào phải để lại? Muốn trả lời, em cần đọc đúng các đơn vị dung lượng.",
   "svg": {
    "type": "table",
    "title": "Tệp nào vừa USB 2 GB",
    "items": [
     [
      "Tệp",
      "Dung lượng",
      "Vừa không"
     ],
     [
      "Ảnh lớp",
      "5 MB",
      "Vừa"
     ],
     [
      "Video lễ",
      "800 MB",
      "Vừa"
     ],
     [
      "Phim dài",
      "3 GB",
      "Không vừa"
     ]
    ],
    "note": "So cột dung lượng với 2 GB trống: tệp 3 GB vượt quá chỗ còn lại."
   },
   "points": [
    [
     "Bậc thang dung lượng",
     "Byte là bậc nhỏ nhất trong đời thường, rồi tới KB, MB, GB, TB. Mỗi bậc lớn hơn bậc trước khoảng một nghìn lần: 1 KB khoảng một nghìn byte, 1 MB khoảng một nghìn KB, 1 GB khoảng một nghìn MB."
    ],
    [
     "Ước lượng bằng mốc quen thuộc",
     "Một trang chữ khoảng vài chục KB, một ảnh chụp vài MB, một video ngắn vài trăm MB. Nhớ các mốc này, em đoán nhanh được USB 2 GB chứa được hàng trăm ảnh nhưng chỉ vài video dài."
    ],
    [
     "So sánh phải cùng đơn vị",
     "Muốn biết tệp có vừa thiết bị không, hãy đổi về cùng một đơn vị rồi so sánh. Tệp 800 MB đổi thành 0,8 GB, nhỏ hơn 2 GB trống nên chứa vừa. Tệp 3 GB lớn hơn hẳn chỗ trống nên phải cắt ngắn hoặc chọn USB khác."
    ],
    [
     "Dung lượng không phải tốc độ",
     "Ổ chứa nhiều GB chỉ nói sức chứa, không nói máy chạy nhanh hay chậm. Máy nhanh phụ thuộc chip, RAM và loại ổ. Đừng mua máy chỉ vì số GB lớn mà bỏ qua các bộ phận quyết định tốc độ."
    ]
   ],
   "remember": "Mỗi bậc KB, MB, GB lớn hơn bậc trước khoảng một nghìn lần; đổi về cùng đơn vị rồi mới so sánh tệp với chỗ trống.",
   "ask": "USB trống 1 GB chứa được khoảng bao nhiêu ảnh 5 MB?",
   "teacher": "Đọc Bước 0 khoảng 4 phút, cho lớp đổi 800 MB và 3 GB về cùng đơn vị với USB. Lỗi hay gặp là tưởng GB lớn thì máy nhanh; hãy tách rõ sức chứa với tốc độ xử lí.",
   "next": "Tệp chứa vừa rồi còn phải truyền đi nguyên vẹn; bài sau thêm bit kiểm tra lỗi."
  },
  "2.7": {
   "open": "Một gói dữ liệu bay qua mạng lớp, nhiễu điện làm một bit bị lật từ 0 thành 1 giữa đường. Máy nhận mở gói ra, làm sao biết dữ liệu đã hỏng để xin gửi lại thay vì dùng luôn bản sai?",
   "svg": {
    "type": "table",
    "title": "Thêm bit chẵn lẻ",
    "items": [
     [
      "Dữ liệu",
      "Số bit 1",
      "Bit thêm"
     ],
     [
      "1011",
      "Ba bit 1",
      "1"
     ],
     [
      "1000",
      "Một bit 1",
      "1"
     ],
     [
      "1100",
      "Hai bit 1",
      "0"
     ]
    ],
    "note": "Nhìn cột cuối: bit thêm được chọn để tổng số bit 1 luôn là số chẵn."
   },
   "points": [
    [
     "Bit chẵn lẻ là bit gác cổng",
     "Trước khi gửi, máy đếm số bit 1 trong gói rồi thêm một bit kiểm tra, gọi là bit chẵn lẻ, sao cho tổng số bit 1 thành số chẵn. Bit thêm này không chứa nội dung, nó chỉ phục vụ việc kiểm tra khi gói tới nơi."
    ],
    [
     "Máy nhận đếm lại",
     "Khi nhận gói, máy đếm lại số bit 1. Nếu tổng vẫn chẵn, gói được coi là nguyên vẹn. Nếu tổng thành số lẻ, chắc chắn đã có bit bị lật trên đường, máy sẽ báo lỗi và xin gửi lại gói ấy."
    ],
    [
     "Ví dụ một bit bị lật",
     "Gói 1011 kèm bit kiểm tra 1 có bốn bit 1, tổng chẵn. Nhiễu lật một bit thành 1001 kèm bit 1, tổng còn ba bit 1 thành số lẻ. Máy nhận phát hiện ngay sự bất thường dù không biết bit nào đã lật."
    ],
    [
     "Kiểm tra đơn giản có giới hạn",
     "Bit chẵn lẻ rẻ và nhanh nhưng chỉ nhìn tổng chẵn hay lẻ, nên một số kiểu hỏng vẫn có thể lọt qua. Dữ liệu quan trọng dùng mã kiểm tra mạnh hơn, dài hơn, để phát hiện và sửa được nhiều lỗi hơn."
    ]
   ],
   "remember": "Bit chẵn lẻ giữ tổng số bit 1 luôn chẵn; máy nhận đếm lại, thấy tổng lẻ là biết gói đã bị lật bit.",
   "ask": "Gói dữ liệu 1110 cần bit chẵn lẻ bằng mấy để tổng thành chẵn?",
   "teacher": "Đọc Bước 0 khoảng 4 phút, cho lớp tự đếm bit 1 trong bảng và chọn bit thêm. Nhấn mạnh bit kiểm tra chỉ phát hiện lỗi chứ không sửa được; lỗi hay gặp là tưởng có kiểm tra thì dữ liệu không bao giờ sai.",
   "next": "Dữ liệu truyền đúng rồi, bài sau xem máy cộng các dãy bit ấy như thế nào."
  },
  "2.8": {
   "open": "Máy tính cộng điểm cho cả lớp nhanh đến mức em chưa kịp chớp mắt. Bên trong, phép cộng ấy không dùng chữ số thập phân quen thuộc, mà cộng từng cột 0 và 1, có nhớ sang cột bên trái.",
   "svg": {
    "type": "steps",
    "title": "Cộng hai số nhị phân",
    "items": [
     "Viết hai số|thẳng cột nhau",
     "Cộng cột phải nhất|nhớ nếu đủ hai",
     "Cộng cột tiếp theo|cộng cả số nhớ",
     "Đọc kết quả|từ trái sang phải"
    ],
    "note": "Đi từng bước từ cột phải nhất, giống cộng số thập phân em đã học."
   },
   "points": [
    [
     "Nhị phân chỉ có 0 và 1",
     "Số nhị phân viết bằng hai kí hiệu 0 và 1, mỗi cột gấp đôi cột bên phải: 1, 2, 4, 8. Số 0101 nghĩa là 4 cộng 1 bằng 5. Máy thích nhị phân vì transistor chỉ cần hai trạng thái bật và tắt."
    ],
    [
     "Cộng có nhớ như số thường",
     "Cộng 0101 với 0011: cột phải 1 cộng 1 bằng 0 nhớ 1, các cột sau cộng thêm số nhớ, kết quả 1000 tức số 8. Quy tắc nhớ giống hệt phép cộng thập phân, chỉ khác là đủ hai đã phải nhớ sang cột trái."
    ],
    [
     "Ô nhớ có sức chứa giới hạn",
     "Máy dành một số bit cố định cho mỗi số, chẳng hạn ô 3 bit chứa tối đa 111 tức số 7. Cộng 111 với 001 cho kết quả cần bốn bit là 1000, vượt sức chứa của ô 3 bit, hiện tượng này gọi là tràn số."
    ],
    [
     "Tràn số gây lỗi thật",
     "Tràn số từng làm điểm số, bộ đếm thời gian trong máy cũ quay vòng về 0 gây sự cố. Lập trình viên chọn ô nhớ đủ lớn cho số lớn nhất dự kiến, và kiểm tra trường hợp biên trước khi phát hành chương trình."
    ]
   ],
   "remember": "Cộng nhị phân cũng có nhớ sang cột trái; kết quả vượt sức chứa của ô bit sẽ gây tràn số và cho đáp án sai.",
   "ask": "Số nhị phân 0110 ứng với số thập phân nào?",
   "teacher": "Đọc Bước 0 khoảng 5 phút, cộng mẫu 0101 với 0011 trên bảng từng cột. Lỗi hay gặp là tưởng máy chứa số lớn vô hạn; hãy chỉ ô 3 bit tràn khi cộng 111 với 001.",
   "next": "Số đã cộng được, bài sau xếp dữ liệu vào ngăn xếp và hàng đợi cho có trật tự."
  },
  "2.9": {
   "open": "Trong bếp, chồng đĩa sạch lấy từ trên cùng xuống; ngoài cổng trường, hàng xếp mua vé ai đến trước được phục vụ trước. Máy tính cũng có hai cách xếp dữ liệu y hệt hai cảnh đời thường ấy.",
   "svg": {
    "type": "stack",
    "title": "Ngăn xếp đĩa trong bếp",
    "items": [
     "Đĩa X|đặt đầu tiên",
     "Đĩa Y|đặt lên trên",
     "Đĩa Z|trên cùng"
    ],
    "note": "Nhìn chồng đĩa từ dưới lên: đĩa đặt sau cùng nằm trên cùng, lấy ra trước."
   },
   "points": [
    [
     "Ngăn xếp vào sau ra trước",
     "Ngăn xếp là cấu trúc chỉ thêm và lấy phần tử ở cùng một đầu, gọi là đỉnh. Đĩa Z đặt sau cùng nên lấy ra đầu tiên, rồi tới Y, cuối cùng X. Nút hoàn tác trong phần mềm vẽ nhớ các bước theo kiểu ngăn xếp này."
    ],
    [
     "Hàng đợi vào trước ra trước",
     "Hàng đợi thêm phần tử ở cuối hàng và lấy ra ở đầu hàng, như hàng mua vé hay hàng in tài liệu. Ai đến trước được phục vụ trước, công bằng và dễ đoán. Máy in của lớp xử lí các lệnh in theo đúng thứ tự hàng đợi."
    ],
    [
     "Sức chứa đều có hạn",
     "Ngăn xếp và hàng đợi trong máy đều chiếm bộ nhớ có giới hạn. Thêm phần tử khi đã đầy sẽ bị từ chối hoặc gây lỗi, giống chồng đĩa cao quá sẽ đổ. Chương trình tốt luôn kiểm tra còn chỗ trước khi thêm vào."
    ],
    [
     "Chọn đúng cấu trúc cho việc",
     "Cần quay lại bước gần nhất thì dùng ngăn xếp; cần phục vụ theo thứ tự đến thì dùng hàng đợi. Chọn sai cấu trúc không làm chương trình hỏng ngay, nhưng kết quả sẽ ngược thứ tự mong muốn."
    ]
   ],
   "remember": "Ngăn xếp lấy phần tử vào sau cùng ra trước, hàng đợi phục vụ phần tử vào trước; cả hai đều có sức chứa giới hạn.",
   "ask": "Lệnh in của ba bạn gửi cùng lúc sẽ in theo thứ tự nào?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, xếp ba quyển sách thành chồng và ba học sinh thành hàng để lớp quan sát thứ tự lấy ra. Lỗi hay gặp là nghĩ hai cấu trúc chỉ khác tên gọi.",
   "next": "Xếp một dãy đã xong, bài sau xếp dữ liệu thành bảng nhiều cột để lọc tìm."
  },
  "2.10": {
   "open": "Danh sách câu lạc bộ của trường có hàng trăm bạn, thầy cần tìm riêng các bạn lớp 5 thích Robot để lập đội thi. Cuộn danh sách bằng mắt rất lâu; bảng dữ liệu và bộ lọc sẽ làm việc này trong chớp mắt.",
   "svg": {
    "type": "table",
    "title": "Bảng câu lạc bộ rút gọn",
    "items": [
     [
      "Tên",
      "Lớp",
      "Câu lạc bộ"
     ],
     [
      "An",
      "5",
      "Robot"
     ],
     [
      "Bình",
      "4",
      "Robot"
     ],
     [
      "Chi",
      "5",
      "Cờ vua"
     ],
     [
      "Dũng",
      "5",
      "Robot"
     ]
    ],
    "note": "Mỗi hàng là một bạn, mỗi cột là một loại thông tin về bạn ấy."
   },
   "points": [
    [
     "Hàng là bản ghi, cột là trường",
     "Bảng dữ liệu gồm các hàng và cột: mỗi hàng, gọi là bản ghi, chứa thông tin của một đối tượng như một học sinh. Mỗi cột, gọi là trường, chứa một loại thông tin như tên, lớp hay câu lạc bộ của mọi học sinh."
    ],
    [
     "Lọc là giữ hàng thỏa điều kiện",
     "Lọc theo Lớp bằng 5 giữ lại An, Chi và Dũng, ẩn đi Bình lớp 4. Lọc không xóa dữ liệu gốc, nó chỉ tạm ẩn những hàng không thỏa điều kiện để em nhìn thấy đúng nhóm mình cần tìm."
    ],
    [
     "Kết hợp điều kiện bằng VÀ",
     "Thêm điều kiện Câu lạc bộ bằng Robot cùng lúc với Lớp bằng 5, bảng chỉ còn An và Dũng. Điều kiện kết hợp bằng VÀ càng nhiều, hàng thỏa mãn mọi điều kiện càng ít đi, giúp thu hẹp kết quả tới đúng nhóm cần tìm."
    ],
    [
     "Bảng đẹp chưa chắc là dữ liệu tốt",
     "Bảng dữ liệu tốt cần mỗi ô một giá trị rõ ràng, tên cột nhất quán, không gộp ô tùy tiện. Ghi lớp lúc là 5, lúc là Lớp 5 sẽ làm bộ lọc bỏ sót. Nhập liệu đều tay là nửa công việc của người làm dữ liệu."
    ]
   ],
   "remember": "Bảng dữ liệu gồm hàng bản ghi và cột trường; lọc theo điều kiện, nhất là điều kiện kết hợp, giúp tìm đúng nhóm cần thiết.",
   "ask": "Lọc Câu lạc bộ bằng Robot trong bảng trên giữ lại những bạn nào?",
   "teacher": "Đọc Bước 0 khoảng 4 phút, cho lớp tự lọc bảng trên giấy theo hai điều kiện. Nhấn mạnh lọc chỉ ẩn hàng chứ không xóa; lỗi hay gặp là tưởng bảng dữ liệu chỉ để trình bày cho đẹp.",
   "next": "Dữ liệu đã có trật tự; chương sau mở thùng máy xem phần cứng xử lí chúng ra sao."
  },
  "3.1": {
   "open": "Cùng mở một bài thuyết trình, máy của bạn An hiện xong trước máy của em vài giây. Hai máy trông giống nhau, vậy bộ phận nào bên trong quyết định ai xử lí nhanh hơn?",
   "svg": {
    "type": "cycle",
    "title": "Chu trình của CPU",
    "items": [
     "Lấy lệnh",
     "Giải mã lệnh",
     "Thực thi",
     "Ghi kết quả"
    ],
    "note": "Đi vòng quanh: CPU lặp chu trình này hàng tỉ lần mỗi giây."
   },
   "points": [
    [
     "CPU là bộ xử lí trung tâm",
     "CPU, viết tắt của bộ xử lí trung tâm, là con chip thực hiện mọi phép tính và điều phối hoạt động của máy. Nó không phải cả thùng máy; thùng máy còn chứa RAM, ổ cứng, bộ nguồn và nhiều linh kiện khác cùng làm việc."
    ],
    [
     "Chu trình ba bước lặp mãi",
     "CPU làm việc theo chu trình: lấy một lệnh từ bộ nhớ, giải mã xem lệnh yêu cầu gì, rồi thực thi như cộng số hay so sánh. Xong một lệnh, nó lấy lệnh tiếp theo. Chương trình em chạy là dãy lệnh dài thực thi lần lượt như vậy."
    ],
    [
     "Nhịp đồng hồ đo tốc độ",
     "Tốc độ CPU thường ghi bằng GHz, tức hàng tỉ nhịp mỗi giây. CPU 4 GHz có nhịp nhanh gấp đôi CPU 2 GHz cùng loại, nên thường hoàn thành cùng một việc trong khoảng nửa thời gian, nếu các bộ phận khác không cản trở."
    ],
    [
     "Nhanh còn phụ thuộc nhiều yếu tố",
     "Nhiều lõi xử lí giúp CPU làm nhiều việc cùng lúc, bộ nhớ đệm lớn giảm thời gian chờ dữ liệu. Vì vậy so sánh hai CPU khác đời chỉ bằng GHz là chưa đủ; hãy xem cả số lõi và kết quả thử nghiệm thực tế."
    ]
   ],
   "remember": "CPU thực hiện chu trình lấy lệnh, giải mã, thực thi theo nhịp đồng hồ hàng tỉ lần mỗi giây để chạy mọi chương trình.",
   "ask": "CPU có nhiều lõi giúp ích nhất khi em làm những việc nào?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, vỗ tay theo nhịp chậm rồi nhanh để lớp hình dung GHz. Lỗi hay gặp là gọi cả thùng máy là CPU; hãy chỉ rõ con chip nhỏ trên bo mạch trong hình.",
   "next": "CPU tính rất nhanh nhưng cần nơi để việc đang làm; bài sau gặp RAM, chiếc bàn làm việc của máy."
  },
  "3.2": {
   "open": "Em mở cùng lúc trình duyệt tra bài, phần mềm vẽ và một trò chơi điện tử, máy bỗng ì ạch, chuyển cửa sổ cũng giật. Chiếc bàn làm việc bên trong máy đã chật cứng đồ rồi.",
   "svg": {
    "type": "compare",
    "title": "Bàn làm việc và tủ hồ sơ",
    "items": [
     [
      "RAM",
      "Chứa việc đang làm",
      "Truy cập rất nhanh"
     ],
     [
      "Ổ cứng",
      "Lưu tệp lâu dài",
      "Chậm hơn RAM nhiều"
     ]
    ],
    "note": "So sánh hai cột: RAM phục vụ việc đang diễn ra, ổ cứng giữ tệp về lâu dài."
   },
   "points": [
    [
     "RAM là bàn làm việc tạm",
     "RAM là bộ nhớ chứa chương trình và dữ liệu đang được sử dụng, như mặt bàn bày sách vở cho bài đang học. CPU lấy dữ liệu từ RAM rất nhanh, nên mọi ứng dụng đang mở đều cần một phần chỗ trên chiếc bàn này."
    ],
    [
     "Bàn chật thì phải chạy đi lấy đồ",
     "Khi RAM đầy, hệ điều hành phải chuyển bớt dữ liệu xuống ổ cứng và lấy lên khi cần, giống học sinh chạy ra tủ lấy sách vì bàn hết chỗ. Việc chạy đi chạy lại ấy chậm hơn nhiều, khiến máy giật và ì ạch rõ rệt."
    ],
    [
     "RAM giữ việc trong lúc máy chạy",
     "RAM cần điện để giữ dữ liệu và chỉ phục vụ phiên làm việc hiện tại. Bài làm muốn giữ lại phải lưu thành tệp vào ổ cứng. Thói quen bấm lưu thường xuyên giúp em không mất công sức khi máy gặp sự cố bất ngờ."
    ],
    [
     "RAM lớn không thay ổ cứng",
     "Thêm RAM giúp mở nhiều ứng dụng mượt hơn, nhưng không làm ổ chứa thêm được tệp. Hai bộ phận hai nhiệm vụ: bàn rộng để làm việc thoải mái, tủ lớn để cất nhiều hồ sơ. Chọn máy cần cân bằng cả hai."
    ]
   ],
   "remember": "RAM chứa chương trình đang chạy như mặt bàn làm việc; bàn đầy, máy phải mượn ổ cứng và chậm hẳn đi.",
   "ask": "Mở mười thẻ trình duyệt cùng lúc, bộ phận nào trong máy bận nhất?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, bày sách lên bàn học cho tới khi chật để lớp thấy cảnh RAM đầy. Lỗi hay gặp là nghĩ RAM lớn thì chứa được nhiều tệp; hãy tách rõ bàn làm việc với tủ hồ sơ.",
   "next": "Việc đang làm nằm trên bàn RAM; bài sau mở tủ hồ sơ ổ cứng nơi tệp ở lâu dài."
  },
  "3.3": {
   "open": "Tủ hồ sơ của lớp sắp đầy ảnh và video lễ hội, thầy phải dọn bớt mới cất thêm được. Ổ cứng trong máy cũng là một chiếc tủ như vậy, và nó có hai loại rất khác nhau về tốc độ.",
   "svg": {
    "type": "chart",
    "title": "Thời gian mở máy (giây)",
    "items": [
     [
      "Ổ HDD",
      45
     ],
     [
      "Ổ SSD",
      12
     ]
    ],
    "note": "Cột thấp hơn là mở nhanh hơn: cùng một máy, đổi loại ổ rút ngắn thời gian chờ rõ rệt."
   },
   "points": [
    [
     "Ổ cứng lưu tệp lâu dài",
     "Ổ cứng giữ hệ điều hành, ứng dụng và mọi tệp của em ngay cả khi máy tắt hẳn, như tủ hồ sơ khóa lại cuối ngày. Dung lượng ổ quyết định em cất được bao nhiêu ảnh, video và bài làm trong máy."
    ],
    [
     "HDD quay đĩa, SSD dùng chip nhớ",
     "Ổ HDD chứa đĩa kim loại quay và đầu đọc di chuyển tới vị trí dữ liệu, nên chậm và sợ va chạm. Ổ SSD lưu dữ liệu trong chip nhớ, không bộ phận chuyển động, đọc ghi nhanh hơn nhiều lần và bền hơn khi mang đi."
    ],
    [
     "Nhanh thấy rõ khi mở và chép",
     "Biểu đồ cho thấy máy dùng SSD mở lên trong khoảng 12 giây, còn HDD mất 45 giây. Chép tệp lớn, mở ứng dụng nặng cũng chênh lệch tương tự. Vì vậy nâng cấp SSD thường là cách làm máy cũ nhanh lên rõ nhất."
    ],
    [
     "Xóa tệp chưa hẳn biến mất",
     "Xóa tệp thường chỉ đưa vào Thùng rác, tệp vẫn chiếm chỗ cho tới khi em dọn Thùng rác. Muốn tủ bớt đầy, hãy xóa hẳn tệp lớn không cần và giữ bản sao lưu quan trọng ở nơi khác trước khi dọn."
    ]
   ],
   "remember": "Ổ cứng là tủ hồ sơ lưu tệp lâu dài; SSD dùng chip nhớ nên mở máy và chép tệp nhanh hơn HDD quay đĩa nhiều lần.",
   "ask": "Vì sao máy xách tay mang đi nhiều nên dùng SSD thay vì HDD?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, so thời gian mở máy trên biểu đồ rồi hỏi lớp chờ 45 giây cảm giác thế nào. Lỗi hay gặp là tưởng xóa khỏi màn hình là tệp biến mất khỏi máy ngay.",
   "next": "Bàn và tủ đã rõ; bài sau xem tấm bo mạch nối mọi linh kiện thành một hệ thống."
  },
  "3.4": {
   "open": "Thầy mở nắp một thùng máy cũ đã rút điện cho cả lớp xem: mọi linh kiện đều cắm vào một tấm mạch lớn màu xanh. Tấm mạch ấy không tính toán, không lưu tệp, vậy nó quan trọng ở chỗ nào?",
   "svg": {
    "type": "parts",
    "title": "Bo mạch chủ và các kết nối",
    "items": [
     "Bo mạch chủ",
     "Khe cắm RAM",
     "Đế CPU",
     "Cổng ổ cứng",
     "Cổng USB, mạng"
    ],
    "note": "Nhìn các nhãn quanh trung tâm: mỗi linh kiện có một vị trí cắm riêng trên bo mạch."
   },
   "points": [
    [
     "Bo mạch là thành phố giao thông",
     "Bo mạch chủ là tấm mạch lớn chứa các đường dẫn điện nối CPU, RAM, ổ cứng, card đồ họa và các cổng kết nối. Dữ liệu và điện đi qua những con đường này để các linh kiện trao đổi với nhau liên tục."
    ],
    [
     "Mỗi linh kiện một vị trí riêng",
     "RAM cắm vào khe dài, CPU nằm trên đế vuông, ổ cứng nối bằng cáp hoặc khe riêng. Hình dạng khe cắm được thiết kế để cắm sai là không vừa. Cắm chưa chặt, linh kiện không nhận điện và máy có thể không khởi động được."
    ],
    [
     "Thiếu bộ phận thiết yếu máy báo lỗi",
     "CPU cần RAM để chứa chương trình đang chạy và cần ổ chứa hệ điều hành để khởi động. Thiếu một bộ phận thiết yếu, máy thường dừng lại, kêu tiếng bíp báo lỗi hoặc hiện màn hình đen thay vì vào được màn hình chính."
    ],
    [
     "An toàn khi quan sát phần cứng",
     "Chỉ quan sát thùng máy khi đã rút điện và có thầy cô bên cạnh. Không chạm tay vào linh kiện khi chưa được phép vì tĩnh điện trên người cũng có thể làm hỏng chip nhỏ. Lắp ráp thật là việc của người lớn có kinh nghiệm."
    ]
   ],
   "remember": "Bo mạch chủ nối mọi linh kiện bằng các đường dẫn và khe cắm riêng; thiếu bộ phận thiết yếu, máy không khởi động hoàn chỉnh được.",
   "ask": "Vì sao khe cắm RAM và khe cắm card đồ họa có hình dạng khác nhau?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, cho lớp chỉ vị trí từng linh kiện trên sơ đồ. Nhấn mạnh rút điện trước khi quan sát máy thật; lỗi hay gặp là nghĩ cắm vừa cổng nào cũng chạy được.",
   "next": "Linh kiện đã nối thành hệ thống; bài sau phân loại thiết bị đưa dữ liệu vào và ra."
  },
  "3.5": {
   "open": "Phòng Tin nhận một thùng thiết bị mới: chuột, bàn phím, màn hình, loa, máy in, máy quét. Thầy nhờ em phân loại giúp: món nào đưa dữ liệu vào máy, món nào đưa kết quả ra cho người dùng?",
   "svg": {
    "type": "compare",
    "title": "Thiết bị vào và thiết bị ra",
    "items": [
     [
      "Đưa vào",
      "Chuột, bàn phím",
      "Máy quét, micrô"
     ],
     [
      "Đưa ra",
      "Màn hình, loa",
      "Máy in, máy chiếu"
     ]
    ],
    "note": "So hai cột theo hướng dữ liệu: vào máy hay ra khỏi máy tới người dùng."
   },
   "points": [
    [
     "Thiết bị vào gửi dữ liệu cho máy",
     "Chuột báo vị trí con trỏ, bàn phím gửi mã chữ, micrô thu tiếng, máy quét đọc trang giấy thành ảnh số. Điểm chung của chúng là dữ liệu đi từ người dùng hoặc thế giới bên ngoài vào trong máy tính để xử lí."
    ],
    [
     "Thiết bị ra trình bày kết quả",
     "Màn hình hiện hình, loa phát tiếng, máy in in trang giấy, máy chiếu phóng hình lên bảng. Dữ liệu đi ngược lại: từ trong máy ra ngoài để người dùng nhìn, nghe hoặc cầm trên tay. Máy in cần giấy nhưng vẫn là thiết bị ra."
    ],
    [
     "Một số thiết bị làm cả hai chiều",
     "Máy in đa năng vừa in ra giấy vừa quét tài liệu vào máy. Tai nghe kèm micrô vừa phát tiếng vừa thu giọng nói. Màn hình cảm ứng hiện hình cho em xem, đồng thời nhận vị trí ngón tay chạm để báo về máy xử lí."
    ],
    [
     "Phân loại theo hướng dữ liệu",
     "Khi gặp thiết bị lạ, hãy hỏi dữ liệu đang đi hướng nào. Câu hỏi đơn giản này phân loại đúng gần như mọi thiết bị, kể cả cảm biến nhiệt độ gửi số đo vào máy hay đèn báo nhấp nháy đưa tín hiệu ra ngoài."
    ]
   ],
   "remember": "Thiết bị vào đưa dữ liệu vào máy, thiết bị ra đưa kết quả ra ngoài, và một số thiết bị như màn hình cảm ứng làm cả hai.",
   "ask": "Máy ảnh của điện thoại là thiết bị vào hay ra, vì sao?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, giơ thẻ tên thiết bị cho lớp hô vào hoặc ra. Lỗi hay gặp là xếp máy in vào nhóm vào vì phải cho giấy; hãy nhấn hướng đi của dữ liệu thông tin.",
   "next": "Đã phân loại được thiết bị; bài sau chọn linh kiện lắp máy cân bằng với ngân sách."
  },
  "3.6": {
   "open": "Thầy có một khoản ngân sách vừa phải để nâng cấp máy phòng Tin phục vụ học tập và soạn thảo. Mua linh kiện mạnh nhất từng món thì vượt tiền; chọn sao cho máy mượt mà không lãng phí?",
   "svg": {
    "type": "table",
    "title": "Ba cách chi ngân sách",
    "items": [
     [
      "Cách chi",
      "CPU",
      "RAM và ổ"
     ],
     [
      "Dồn vào CPU",
      "Rất mạnh",
      "Ít RAM, ổ chậm"
     ],
     [
      "Cân bằng",
      "Vừa đủ",
      "Đủ RAM, ổ SSD"
     ],
     [
      "Dồn vào ổ lớn",
      "Yếu",
      "Ổ rất lớn"
     ]
    ],
    "note": "Đọc từng hàng: cách cân bằng không có cột nào quá yếu kéo tụt cả máy."
   },
   "points": [
    [
     "Máy nhanh bằng bộ phận yếu nhất",
     "Hệ thống chạy theo nhịp của nút thắt chậm nhất. CPU rất mạnh mà RAM ít, ổ chậm thì vẫn phải chờ dữ liệu, giống xe đua chạy trên đường làng hẹp. Linh kiện cân bằng với nhau mới phát huy hết sức mạnh của từng món."
    ],
    [
     "Chọn theo nhu cầu thật",
     "Máy học tập và soạn thảo cần mở nhanh, chuyển cửa sổ mượt, ít khi tính toán nặng. Ngân sách ưu tiên ổ SSD, đủ RAM trước, CPU vừa phải là đủ. Máy dựng video, chơi trò chơi điện tử nặng mới cần CPU, card đồ họa mạnh hơn."
    ],
    [
     "Chẩn đoán theo triệu chứng",
     "Máy chậm khi mở nhiều ứng dụng thường thiếu RAM; mở máy và chép tệp lâu thường do ổ chậm; máy nóng và tắt đột ngột gợi ý tản nhiệt hoặc nguồn. Quan sát triệu chứng giúp đoán đúng bộ phận cần nâng cấp hay sửa chữa."
    ],
    [
     "Đắt nhất chưa chắc đáng nhất",
     "Linh kiện đắt nhất thường mạnh hơn nhu cầu một chút nhưng giá cao hơn nhiều. Người lắp máy giỏi chi tiền vào đúng nút thắt đang làm máy chậm, để lại ngân sách cho bảo hành, sao lưu và thiết bị ngoại vi cần thiết."
    ]
   ],
   "remember": "Chọn linh kiện cân bằng theo nhu cầu và sửa đúng nút thắt chậm nhất, thay vì dồn tiền vào một món mạnh nhất.",
   "ask": "Máy của lớp mở bài thuyết trình rất lâu, em kiểm tra bộ phận nào trước?",
   "teacher": "Đọc Bước 0 khoảng 4 phút, cho các nhóm tranh luận ba cách chi trong bảng. Lỗi hay gặp là cứ chọn món mạnh nhất; hãy hỏi lớp nút thắt của từng cách nằm ở đâu.",
   "next": "Một CPU làm việc tuần tự rất giỏi; bài sau gặp GPU tính hàng triệu việc giống nhau cùng lúc."
  },
  "3.7": {
   "open": "Một khung hình video sắc nét chứa hơn hai triệu điểm ảnh, mỗi điểm cần tính màu trong chớp mắt, sáu mươi khung hình mỗi giây. Một bộ xử lí làm từng điểm một sẽ không bao giờ kịp.",
   "svg": {
    "type": "chart",
    "title": "Điểm ảnh mỗi giây (triệu)",
    "items": [
     [
      "720p, 30 khung",
      28
     ],
     [
      "720p, 60 khung",
      55
     ],
     [
      "1080p, 30 khung",
      62
     ]
    ],
    "note": "Cột càng cao càng nhiều điểm phải tính mỗi giây; tăng độ nét hay số khung đều làm cột cao lên."
   },
   "points": [
    [
     "GPU chuyên tính song song",
     "GPU là bộ xử lí đồ họa gồm hàng nghìn lõi nhỏ, mỗi lõi tính một việc đơn giản. Thay vì một lõi mạnh làm lần lượt, GPU chia hàng triệu điểm ảnh cho hàng nghìn lõi tính cùng lúc, xong cả khung hình trong tích tắc."
    ],
    [
     "Tính thử lượng việc",
     "Khung hình 720p có 1280 nhân 720, khoảng 0,92 triệu điểm ảnh. Phát 30 khung mỗi giây nghĩa là xử lí khoảng 28 triệu điểm mỗi giây. Tăng lên 60 khung, lượng việc tăng gấp đôi thành khoảng 55 triệu điểm mỗi giây."
    ],
    [
     "Không chỉ để vẽ hình",
     "Vì giỏi tính nhiều phép giống nhau cùng lúc, GPU còn hỗ trợ trí tuệ nhân tạo, dựng video và mô phỏng khoa học. Nhưng việc tuần tự như soạn thảo văn bản, chạy chương trình nhiều rẽ nhánh vẫn là thế mạnh của CPU."
    ],
    [
     "GPU không thay thế CPU",
     "GPU và CPU bổ sung cho nhau: CPU điều phối chung và xử lí logic phức tạp, GPU gánh phần tính toán lặp lại khối lượng lớn. Máy cân bằng cần cả hai đủ mạnh cho nhu cầu của người dùng."
    ]
   ],
   "remember": "GPU dùng hàng nghìn lõi nhỏ tính song song hàng triệu điểm ảnh cùng lúc, bổ sung cho CPU giỏi việc tuần tự phức tạp.",
   "ask": "Vì sao tăng số khung hình mỗi giây làm GPU bận hơn?",
   "teacher": "Đọc Bước 0 khoảng 4 phút, tính lượng điểm ảnh 720p trên bảng từng bước. Lỗi hay gặp là tưởng GPU chỉ là CPU nhanh hơn cho mọi việc; hãy phân biệt song song với tuần tự.",
   "next": "Tính nhanh cần dữ liệu gần tay; bài sau xem bộ nhớ đệm giữ dữ liệu hay dùng cạnh CPU."
  },
  "3.8": {
   "open": "Em đang làm bài, cuốn sách hay tra nhất để ngay trên bàn, sách ít dùng cất trong tủ xa. CPU cũng có một chiếc kệ nhỏ sát bên như vậy, tên là bộ nhớ đệm hay cache.",
   "svg": {
    "type": "layers",
    "title": "Các tầng bộ nhớ gần CPU",
    "items": [
     "CPU",
     "Cache|nhỏ, rất nhanh",
     "RAM|lớn hơn, chậm hơn",
     "Ổ cứng|rất lớn, chậm nhất"
    ],
    "note": "Đọc từ trên xuống: càng xa CPU, bộ nhớ càng lớn nhưng càng chậm."
   },
   "points": [
    [
     "Cache là kệ sách sát bàn",
     "Cache là bộ nhớ nhỏ nằm ngay trong hoặc cạnh CPU, giữ bản sao dữ liệu và lệnh hay dùng nhất. CPU cần gì, nó tìm trong cache trước. Tìm thấy gọi là trúng cache, xử lí tiếp ngay mà không phải chờ đợi lâu."
    ],
    [
     "Trượt cache phải xuống RAM",
     "Nếu dữ liệu chưa có trong cache, CPU phải lấy từ RAM, chậm hơn nhiều lần, rồi cất một bản vào cache cho lần sau. Dữ liệu vừa dùng xong thường còn nằm trong cache, nên lần dùng kế tiếp rất nhanh."
    ],
    [
     "Nhỏ mà nhanh, lớn thì chậm",
     "Cache chỉ chứa vài MB nhưng truy cập trong vài nhịp đồng hồ; RAM chứa hàng GB nhưng chậm hơn hàng chục lần; ổ cứng chứa hàng trăm GB và chậm hơn nữa. Máy tính xếp bộ nhớ thành tầng để cân bằng tốc độ, dung lượng, giá tiền."
    ],
    [
     "Cache lớn vô hạn không có thật",
     "Cache càng lớn càng đắt và càng khó tìm nhanh, nên nhà sản xuất giữ nó nhỏ mà hiệu quả. Chương trình viết tốt dùng lại dữ liệu gần nhau để trúng cache nhiều, chạy nhanh hơn hẳn chương trình nhảy lung tung."
    ]
   ],
   "remember": "Cache giữ dữ liệu hay dùng ngay cạnh CPU; trúng cache thì nhanh, trượt cache phải chờ lấy dữ liệu từ RAM chậm hơn.",
   "ask": "Vì sao dữ liệu dùng lặp lại nhiều lần thường được xử lí nhanh hơn?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, ví von kệ sách sát bàn với tủ xa cho lớp dễ hình dung. Lỗi hay gặp là tưởng cache lớn vô hạn thì máy nhanh mãi; hãy nói rõ đánh đổi tốc độ, dung lượng, giá.",
   "next": "Dữ liệu đã tới CPU nhanh; bài sau xem màn hình vẽ khung hình nhanh tới mức nào."
  },
  "3.9": {
   "open": "Quả bóng bay ngang màn hình: ở máy này nó nhảy từng nấc giật giật, ở máy kia nó lướt mượt như thật. Sự khác biệt nằm ở số lần màn hình vẽ lại hình ảnh trong một giây.",
   "svg": {
    "type": "chart",
    "title": "Thời gian một khung hình (mili giây)",
    "items": [
     [
      "30 Hz",
      33
     ],
     [
      "120 Hz",
      8
     ]
    ],
    "note": "Cột thấp hơn nghĩa là mỗi khung hình được vẽ nhanh hơn, chuyển động mượt hơn."
   },
   "points": [
    [
     "Tần số quét đo bằng Hz",
     "Tần số quét cho biết màn hình vẽ lại hình ảnh bao nhiêu lần mỗi giây, đo bằng Hz. Màn hình 30 Hz vẽ 30 khung mỗi giây, mỗi khung tồn tại khoảng 33 mili giây. Màn hình 120 Hz vẽ 120 khung, mỗi khung chỉ khoảng 8 mili giây."
    ],
    [
     "Khung càng dày chuyển động càng mượt",
     "Quả bóng di chuyển liên tục nhưng màn hình chỉ hiện các khung rời nhau. Khung càng dày, khoảng nhảy giữa hai vị trí liên tiếp càng nhỏ, mắt em thấy chuyển động mượt mà. Màn hình tần số cao hợp trò chơi điện tử nhanh vì lí do này."
    ],
    [
     "Hz của màn hình khác FPS của trò chơi",
     "FPS là số khung hình máy tính vẽ ra mỗi giây, Hz là số khung màn hình hiển thị được. Máy vẽ 100 khung mà màn hình chỉ hiện 60 lần mỗi giây thì em vẫn chỉ thấy 60 khung. Hai con số cần khớp nhau mới tận dụng hết."
    ],
    [
     "Chọn màn hình cho lớp học",
     "Học tập và soạn thảo, màn hình 60 Hz đã đủ mượt và tiết kiệm. Tần số cao hơn chỉ thật sự đáng tiền khi chơi trò chơi điện tử nhanh hoặc dựng chuyển động chuyên nghiệp, không làm bài văn của em hay hơn."
    ]
   ],
   "remember": "Tần số quét là số khung hình màn hình vẽ mỗi giây; Hz càng cao mỗi khung càng ngắn và chuyển động càng mượt.",
   "ask": "Màn hình 50 Hz vẽ một khung hình trong bao nhiêu mili giây?",
   "teacher": "Đọc Bước 0 khoảng 4 phút, tính thời gian một khung ở 30 Hz và 120 Hz trên bảng. Lỗi hay gặp là nhầm Hz của màn hình với FPS của trò chơi điện tử; hãy tách rõ hai con số.",
   "next": "Màn hình đã mượt; bài cuối chương thu nhỏ cả hệ thống vào một con chip điện thoại."
  },
  "3.10": {
   "open": "Điện thoại mỏng nằm gọn trong túi mà chụp ảnh đẹp, chơi trò chơi điện tử, gọi mạng, nhận diện khuôn mặt. Bên trong không có thùng máy to; gần như mọi bộ phận xử lí được gom vào một con chip duy nhất.",
   "svg": {
    "type": "parts",
    "title": "Các khối trong một SoC",
    "items": [
     "Chip SoC",
     "CPU|điều phối chung",
     "GPU|đồ họa",
     "Khối AI, ảnh|nhận diện, chụp hình",
     "Modem|kết nối mạng"
    ],
    "note": "Nhìn các nhãn quanh chip: mỗi khối chuyên một loại việc riêng."
   },
   "points": [
    [
     "SoC là hệ thống trên một chip",
     "SoC, viết tắt của hệ thống trên một chip, gom CPU, GPU, bộ nhớ đệm, khối xử lí ảnh, khối AI và modem mạng lên cùng một miếng silicon. Điện thoại, máy tính bảng và nhiều máy xách tay mỏng đều dùng cách gom này."
    ],
    [
     "Mỗi khối chuyên một việc",
     "CPU điều phối chung, GPU vẽ đồ họa, khối AI nhận diện khuôn mặt và giọng nói, khối xử lí ảnh làm đẹp bức chụp ngay khi bấm máy, modem giữ kết nối mạng di động. Việc chuyên môn hóa giúp mỗi nhiệm vụ nhanh mà tốn ít điện."
    ],
    [
     "Gom lại thì tiết kiệm điện",
     "Các khối nằm sát nhau nên dữ liệu đi quãng đường ngắn, tốn ít điện và sinh ít nhiệt hơn linh kiện rời. Nhờ vậy điện thoại chạy cả ngày bằng pin nhỏ. Đổi lại, hỏng một khối thường phải thay cả chip, khó nâng cấp từng phần."
    ],
    [
     "Điện thoại không phải máy bàn thu nhỏ",
     "Máy để bàn dùng linh kiện rời để mạnh và dễ nâng cấp; điện thoại ưu tiên mỏng, mát và tiết kiệm pin. Hiểu sự đánh đổi này giúp em chọn thiết bị đúng nhu cầu thay vì chỉ so con số quảng cáo."
    ]
   ],
   "remember": "SoC gom CPU, GPU, khối AI, khối ảnh và modem vào một chip, giúp điện thoại mỏng, mát và tiết kiệm điện.",
   "ask": "Khối nào trong SoC bận nhất khi em gọi video qua mạng di động?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, cho lớp ghép nhiệm vụ chụp ảnh, chơi, gọi mạng với khối xử lí tương ứng. Lỗi hay gặp là tưởng điện thoại chỉ có một CPU làm mọi việc.",
   "next": "Phần cứng đã sẵn sàng; chương sau gặp hệ điều hành, người quản gia điều phối tất cả."
  },
  "4.1": {
   "open": "Em bấm nút nguồn, màn hình đen vài giây, hiện biểu tượng, rồi mới tới màn hình chính quen thuộc. Trong mấy giây chờ đợi ấy, máy không hề ngồi yên; nó đang kiểm tra và chuẩn bị rất nhiều việc.",
   "svg": {
    "type": "steps",
    "title": "Hành trình khởi động máy",
    "items": [
     "Cấp điện|cho linh kiện",
     "Phần cứng|tự kiểm tra",
     "Nạp hệ điều hành|từ ổ cứng",
     "Hiện màn hình|đăng nhập"
    ],
    "note": "Đọc từ trên xuống: hệ điều hành chỉ chạy sau khi phần cứng đã sẵn sàng."
   },
   "points": [
    [
     "Bật nguồn là cấp điện trước",
     "Bấm nút nguồn, bộ nguồn cấp điện cho bo mạch và các linh kiện. Một chương trình nhỏ in sẵn trong máy, gọi là chương trình khởi động, bắt đầu chạy ngay cả trước khi hệ điều hành xuất hiện trên màn hình."
    ],
    [
     "Phần cứng tự kiểm tra",
     "Chương trình khởi động kiểm tra CPU, RAM, bàn phím và ổ chứa có mặt và hoạt động không, bước này gọi là POST. Thiếu RAM hay ổ hỏng, máy dừng lại và báo lỗi bằng tiếng bíp hoặc dòng chữ thay vì đi tiếp."
    ],
    [
     "Nạp hệ điều hành vào RAM",
     "Kiểm tra xong, máy đọc hệ điều hành từ ổ cứng, nạp vào RAM và trao quyền điều khiển cho nó. Hệ điều hành tiếp tục nạp trình điều khiển, dịch vụ nền và cuối cùng hiện màn hình đăng nhập cho em sử dụng."
    ],
    [
     "Khởi động lâu nói lên điều gì",
     "Máy khởi động chậm dần thường do ổ cứng cũ chậm, quá nhiều chương trình tự chạy cùng lúc, hoặc bản cập nhật đang cài dở. Biết các bước khởi động giúp em đoán máy đang kẹt ở chặng nào để báo thầy cô chính xác."
    ]
   ],
   "remember": "Khởi động gồm cấp điện, phần cứng tự kiểm tra, nạp hệ điều hành vào RAM rồi mới hiện màn hình đăng nhập.",
   "ask": "Máy kêu bíp và không lên hình khi bật, khả năng hỏng nằm ở chặng nào?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, bấm giờ khởi động một máy lớp và gọi tên từng chặng khi biểu tượng xuất hiện. Lỗi hay gặp là tưởng bấm nguồn là hệ điều hành chạy ngay lập tức.",
   "next": "Máy đã vào màn hình chính; bài sau sắp xếp tệp và thư mục cho ngăn nắp dễ tìm."
  },
  "4.2": {
   "open": "Bài làm của cả lớp nằm lẫn lộn trên màn hình, tìm một tệp mất cả buổi. Em được giao sắp xếp lại thành thư mục rõ ràng, để bạn nào cũng tìm thấy bài của mình trong vài giây.",
   "svg": {
    "type": "tree",
    "title": "Cây thư mục của lớp",
    "items": [
     "Lop5",
     "TinHoc",
     "HinhAnh",
     "AmNhac",
     "BaiThuyetTrinh"
    ],
    "note": "Nhìn từ gốc Lop5 tỏa xuống: mỗi thư mục con chứa một loại bài riêng."
   },
   "points": [
    [
     "Tệp là đơn vị chứa thông tin",
     "Tệp là một gói thông tin có tên, như bài văn, bức ảnh hay bản nhạc, được lưu trên ổ cứng. Phần đuôi sau dấu chấm như .docx hay .jpg cho máy biết loại tệp để chọn đúng ứng dụng mở nó lên."
    ],
    [
     "Thư mục là ngăn chứa tệp",
     "Thư mục giống ngăn tủ chứa tệp và cả thư mục con bên trong. Sắp xếp theo lớp, môn học, rồi loại bài giúp em tìm lại nhanh. Để mọi tệp lẫn trên màn hình giống vứt giấy khắp sàn, tìm gì cũng lâu."
    ],
    [
     "Đường dẫn là địa chỉ của tệp",
     "Đường dẫn ghi lại hành trình từ thư mục gốc tới tệp, các tầng ngăn cách bằng dấu gạch chéo. Chẳng hạn HinhAnh/Lop5/anh-lop.jpg nghĩa là tệp anh-lop.jpg nằm trong thư mục Lop5, thư mục này lại nằm trong HinhAnh."
    ],
    [
     "Đổi đuôi không đổi bản chất",
     "Đổi tên tệp .docx thành .jpg không biến bài văn thành ảnh; bên trong vẫn là dữ liệu văn bản, ứng dụng ảnh mở sẽ báo lỗi. Muốn đổi định dạng thật phải dùng chức năng lưu dưới dạng khác của phần mềm."
    ]
   ],
   "remember": "Tệp chứa thông tin, thư mục chứa tệp, và đường dẫn là địa chỉ ghi rõ tệp nằm trong những thư mục nào.",
   "ask": "Em sẽ đặt tên thư mục thế nào cho bài làm của tổ mình?",
   "teacher": "Đọc Bước 0 khoảng 4 phút, cho lớp vẽ cây thư mục của tổ mình trên giấy trước khi tạo thật. Lỗi hay gặp là tưởng đổi đuôi tệp là đổi được loại tệp; hãy thử mở tệp đổi đuôi để lớp thấy lỗi.",
   "next": "Tệp đã ngăn nắp; bài sau xem các chương trình đang chạy chiếm CPU và RAM ra sao."
  },
  "4.3": {
   "open": "Cửa sổ trò chơi điện tử bỗng đứng hình, bấm chuột hay gõ phím đều không đáp, trong khi nhạc vẫn phát bình thường. Em xử lí thế nào để cứu cả máy mà không phải tắt nguồn đột ngột?",
   "svg": {
    "type": "flow",
    "title": "Xử lí chương trình bị treo",
    "items": [
     "Nhận ra|cửa sổ đứng hình",
     "Mở trình quản lí|tác vụ",
     "Chọn đúng|chương trình treo",
     "Kết thúc|tiến trình ấy"
    ],
    "note": "Đi theo mũi tên: chỉ đóng đúng chương trình treo, giữ nguyên phần còn lại."
   },
   "points": [
    [
     "Tiến trình là chương trình đang chạy",
     "Mỗi chương trình đang chạy gọi là một tiến trình, được hệ điều hành cấp một phần CPU và RAM. Mở trình duyệt, phần mềm vẽ và máy phát nhạc cùng lúc nghĩa là ba tiến trình đang chia nhau tài nguyên của máy."
    ],
    [
     "Treo là tiến trình không đáp",
     "Chương trình treo khi nó rơi vào vòng lặp vô tận hoặc chờ một thứ không bao giờ tới, nên không trả lời chuột phím nữa. Các tiến trình khác vẫn chạy bình thường vì hệ điều hành cách li chúng với nhau khá tốt."
    ],
    [
     "Đóng riêng tiến trình treo",
     "Trình quản lí tác vụ liệt kê mọi tiến trình cùng mức CPU, RAM chúng đang dùng. Chọn đúng chương trình treo và kết thúc nó, các chương trình khác vẫn nguyên vẹn. Dữ liệu chưa lưu trong chương trình bị đóng có thể mất, hãy lưu bài thường xuyên."
    ],
    [
     "Máy chậm không phải do nhiều biểu tượng",
     "Nhiều biểu tượng trên màn hình gần như không làm máy chậm. Thủ phạm thường là quá nhiều tiến trình chạy nền, RAM đầy hoặc ổ cứng chậm. Mở trình quản lí tác vụ xem ai đang ăn tài nguyên là cách chẩn đoán đúng."
    ]
   ],
   "remember": "Mỗi chương trình đang chạy là một tiến trình; chương trình treo có thể đóng riêng bằng trình quản lí tác vụ mà không tắt cả máy.",
   "ask": "Tiến trình nào trong máy lớp đang dùng nhiều RAM nhất?",
   "teacher": "Đọc Bước 0 khoảng 4 phút, mở trình quản lí tác vụ thật cho lớp xem cột CPU và RAM. Nhấn mạnh lưu bài trước khi đóng chương trình; lỗi hay gặp là đổ máy chậm cho nhiều biểu tượng màn hình.",
   "next": "Chương trình chạy dưới sự quản lí của hệ điều hành; bài sau xem ứng dụng được cấp quyền gì."
  },
  "4.4": {
   "open": "Một trò chơi vẽ tranh vừa cài xong xin quyền xem vị trí và danh bạ của em. Vẽ tranh thì cần vị trí để làm gì? Trước khi bấm đồng ý, em nên dừng lại suy nghĩ một chút.",
   "svg": {
    "type": "compare",
    "title": "Quyền cần và quyền thừa",
    "items": [
     [
      "Ứng dụng vẽ",
      "Cần lưu tệp tranh",
      "Cần thư viện ảnh"
     ],
     [
      "Xin thêm",
      "Vị trí của em",
      "Danh bạ bạn bè"
     ]
    ],
    "note": "So hai cột: cột trái phục vụ việc vẽ, cột phải không liên quan tới vẽ tranh."
   },
   "points": [
    [
     "Quyền là giấy phép truy cập",
     "Hệ điều hành giữ các tài nguyên nhạy cảm như máy ảnh, micrô, vị trí, danh bạ và tệp. Ứng dụng muốn dùng phải xin phép, và em là người quyết định cấp hay từ chối. Cấp quyền là trao chìa khóa vào một phần đời sống số của mình."
    ],
    [
     "Chỉ cấp quyền thật cần thiết",
     "Ứng dụng vẽ cần lưu tranh và mở thư viện ảnh, nhưng không cần biết em đang ở đâu hay bạn bè của em là ai. Nguyên tắc an toàn là cấp quyền tối thiểu: chỉ cho thứ phục vụ chức năng đang dùng, từ chối phần còn lại."
    ],
    [
     "Cấp thừa là rủi ro thật",
     "Ứng dụng giữ vị trí và danh bạ có thể gửi dữ liệu ấy về máy chủ của họ, và nếu dữ liệu bị lộ, em cùng bạn bè đều bị ảnh hưởng. Cấp hết quyền không làm ứng dụng mượt hơn; nó chỉ mở thêm cửa cho rủi ro."
    ],
    [
     "Xem lại quyền đã cấp",
     "Trong phần cài đặt, em xem được ứng dụng nào đang giữ quyền gì và thu hồi bất cứ lúc nào. Thỉnh thoảng rà soát danh sách này cùng người lớn là thói quen tốt, nhất là với ứng dụng lâu không dùng tới."
    ]
   ],
   "remember": "Chỉ cấp cho ứng dụng quyền thật cần cho chức năng của nó; quyền thừa như vị trí, danh bạ là rủi ro không đáng có.",
   "ask": "Ứng dụng chụp ảnh cần quyền nào, không cần quyền nào?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, chiếu một hộp thoại xin quyền mẫu và cho lớp biểu quyết cấp hay từ chối. Lỗi hay gặp là bấm đồng ý cho nhanh; hãy tập thói quen đọc kĩ trước khi cấp.",
   "next": "Cấp quyền đã cẩn thận; bài sau học đọc thông báo lỗi thay vì bấm bừa khi máy báo sự cố."
  },
  "4.5": {
   "open": "Đang lưu bài, màn hình hiện một thông báo lạ với dòng chữ dài và hai nút bấm. Nhiều bạn bấm đại nút đầu tiên cho qua. Thật ra thông báo ấy đang kể rõ máy gặp chuyện gì, nếu em chịu đọc.",
   "svg": {
    "type": "table",
    "title": "Đọc thông báo lỗi",
    "items": [
     [
      "Thông báo",
      "Nguyên nhân gợi ý"
     ],
     [
      "Mất kết nối mạng",
      "Wi-Fi yếu hoặc tắt"
     ],
     [
      "Sai mật khẩu",
      "Gõ nhầm hoặc bật Caps Lock"
     ],
     [
      "Không đủ dung lượng",
      "Ổ chứa đã đầy tệp"
     ]
    ],
    "note": "Đọc cột trái trước, cột phải giúp đoán nguyên nhân để xử lí đúng."
   },
   "points": [
    [
     "Thông báo lỗi là lời giải thích",
     "Hệ điều hành hiện thông báo khi một việc không làm được, kèm lí do ngắn gọn. Đọc kĩ dòng chữ đầu tiên thường đủ để biết chuyện gì xảy ra: mất mạng, sai mật khẩu, thiếu dung lượng hay chương trình không đáp."
    ],
    [
     "Đoán nguyên nhân từ dấu hiệu",
     "Mất mạng thì kiểm tra biểu tượng Wi-Fi và thử trang khác. Sai mật khẩu thì nhìn phím Caps Lock và gõ chậm lại. Mỗi thông báo gợi ý một hướng kiểm tra riêng; làm đúng hướng sẽ nhanh hơn bấm thử mọi nút."
    ],
    [
     "Ổ đầy thì dọn dẹp có chọn lọc",
     "Khi ổ chứa đầy, việc lưu bài mới sẽ thất bại. Hãy kiểm tra tệp lớn không còn cần, dọn Thùng rác, và hỏi thầy cô trước khi xóa tệp của lớp. Đừng xóa bừa tệp hệ thống, máy có thể hỏng nặng hơn."
    ],
    [
     "Lỗi không đồng nghĩa máy hỏng",
     "Phần lớn thông báo lỗi là sự cố nhỏ sửa được trong vài phút. Chỉ khi lỗi lặp lại, máy tắt đột ngột hay có tiếng kêu lạ mới cần báo thầy cô và kỹ thuật viên. Ghi lại nguyên văn thông báo giúp người sửa đoán bệnh nhanh hơn."
    ]
   ],
   "remember": "Đọc kĩ thông báo lỗi để đoán nguyên nhân rồi xử lí đúng hướng, thay vì bấm bừa hay nghĩ máy đã hỏng nặng.",
   "ask": "Thông báo nào em từng gặp trên máy lớp, em đã xử lí ra sao?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, chiếu ba thông báo mẫu và cho lớp đoán nguyên nhân. Nhấn mạnh ghi lại nguyên văn thông báo khi báo thầy cô; lỗi hay gặp là bấm nút đầu tiên mà không đọc chữ nào.",
   "next": "Biết đọc lỗi rồi; bài sau học tắt máy an toàn để không tự gây lỗi mất bài."
  },
  "4.6": {
   "open": "Chuông reo hết tiết, bài vẽ của em chưa kịp lưu mà cả lớp đã đứng dậy. Tắt máy thế nào cho nhanh mà vẫn an toàn, và chế độ ngủ khác tắt máy hẳn ở điểm nào?",
   "svg": {
    "type": "compare",
    "title": "Ngủ và tắt máy",
    "items": [
     [
      "Chế độ ngủ",
      "Giữ việc trong RAM",
      "Thức dậy rất nhanh"
     ],
     [
      "Tắt máy hẳn",
      "Đóng mọi chương trình",
      "Khởi động lại từ đầu"
     ]
    ],
    "note": "So hai cột: ngủ là tạm nghỉ, tắt máy là kết thúc phiên làm việc."
   },
   "points": [
    [
     "Lưu bài trước mọi thao tác",
     "Bài chưa lưu chỉ nằm trong RAM của chương trình đang mở. Lưu thành tệp vào ổ cứng là bước đầu tiên trước khi ngủ, khởi động lại hay tắt máy. Thói quen bấm lưu khi hoàn thành một phần việc cứu em khỏi nhiều phen mất bài đáng tiếc."
    ],
    [
     "Ngủ là tạm nghỉ giữ nguyên việc",
     "Chế độ ngủ giữ dữ liệu trong RAM bằng một ít điện, tắt màn hình và phần lớn linh kiện. Mở nắp máy là em quay lại đúng chỗ đang làm dở. Ngủ hợp với nghỉ ngắn giữa các tiết, nhưng pin vẫn hao dần theo thời gian."
    ],
    [
     "Tắt máy là đóng phiên làm việc",
     "Tắt máy hẳn sẽ đóng mọi chương trình, ghi nốt dữ liệu xuống ổ và ngắt điện hoàn toàn. Khởi động lại là tắt rồi bật ngay, hữu ích khi máy ì hoặc vừa cài cập nhật. Cuối ngày, tắt máy hẳn là lựa chọn tiết kiệm, an toàn nhất."
    ],
    [
     "Ngắt điện đột ngột gây hại",
     "Rút phích hay mất điện giữa lúc máy đang ghi tệp có thể làm tệp đang lưu bị hỏng dở dang, mất bài hoặc lỗi hệ thống. Vì vậy hãy tắt máy bằng nút lệnh trong hệ điều hành, chờ máy tắt hẳn mới rút điện nếu cần."
    ]
   ],
   "remember": "Lưu bài trước, ngủ để nghỉ ngắn giữ nguyên việc, tắt máy hẳn cuối ngày; ngắt điện đột ngột khi đang lưu dễ làm hỏng tệp.",
   "ask": "Nghỉ trưa một tiếng, em chọn ngủ hay tắt máy, vì sao?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, thực hành lưu bài rồi cho máy ngủ và thức dậy trước lớp. Lỗi hay gặp là nghĩ ngủ và tắt máy là một; hãy chỉ rõ điện vẫn nuôi RAM khi ngủ.",
   "next": "Máy tắt mở đã an toàn; bài sau xem hệ điều hành chia CPU cho nhiều chương trình cùng lúc."
  },
  "4.7": {
   "open": "Nhạc vẫn phát êm, em vẫn vẽ được, bạn bên cạnh vẫn soạn thảo trên cùng một máy, dù CPU chỉ có vài lõi. Bí mật nằm ở cách hệ điều hành chia thời gian xử lí thành từng lượt rất ngắn.",
   "svg": {
    "type": "queue",
    "title": "Hàng đợi chờ lượt CPU",
    "items": [
     "Soạn thảo",
     "Phát nhạc",
     "Vẽ tranh",
     "Trình duyệt"
    ],
    "note": "Nhìn hàng ngang: mỗi chương trình chờ tới lượt của mình rồi lại xếp hàng tiếp."
   },
   "points": [
    [
     "Chia lượt theo lát thời gian",
     "Hệ điều hành cắt thời gian CPU thành các lát rất ngắn, khoảng vài mili giây, và lần lượt cấp cho từng tiến trình. Chuyển đổi nhanh tới mức mắt em thấy mọi chương trình chạy cùng lúc, dù thật ra chúng thay phiên nhau."
    ],
    [
     "Việc ngắn không phải chờ việc dài",
     "Nhờ chia lượt, một việc ngắn như gõ phím hay bấm chuột được xử lí ngay ở lượt kế tiếp, không phải đợi việc dài như xuất video làm xong hết. Máy vì thế luôn đáp ứng nhanh với người dùng, dù phía sau đang bận nhiều việc."
    ],
    [
     "Ưu tiên cho việc quan trọng",
     "Một số tiến trình được ưu tiên lượt nhiều hơn, như phát nhạc cần đều đặn để không đứt tiếng, hay chương trình em đang nhìn thấy trên màn hình. Việc nền như quét vi rút nhận ít lượt hơn, chạy chậm rãi không làm phiền ai."
    ],
    [
     "Quá nhiều việc vẫn gây ì",
     "Chia lượt công bằng không tạo thêm sức mạnh. Mở quá nhiều chương trình nặng, mỗi chương trình nhận lượt ít đi và máy ì rõ rệt. Đóng bớt ứng dụng không dùng là cách đơn giản nhất để máy đáp ứng nhanh trở lại."
    ]
   ],
   "remember": "Hệ điều hành chia CPU thành từng lát thời gian cho các tiến trình thay phiên nhau, nên việc ngắn không phải chờ việc dài.",
   "ask": "Vì sao nhạc ít khi đứt tiếng dù máy đang bận việc khác?",
   "teacher": "Đọc Bước 0 khoảng 4 phút, cho bốn học sinh thay phiên cầm một quả bóng theo nhịp đếm để hình dung chia lượt. Lỗi hay gặp là tưởng CPU làm mọi việc cùng một thời điểm.",
   "next": "Chia CPU đã công bằng; bài sau giải quyết khi RAM không đủ chỗ cho mọi chương trình."
  },
  "4.8": {
   "open": "RAM của máy chỉ có bốn khung chứa, mà chương trình đang cần tới sáu phần dữ liệu khác nhau. Hệ điều hành xoay xở thế nào để chương trình vẫn chạy, dù chiếc bàn làm việc đã chật cứng?",
   "svg": {
    "type": "layers",
    "title": "Trang dữ liệu ở hai tầng",
    "items": [
     "CPU|cần trang đang dùng",
     "RAM|4 khung trang",
     "Ổ cứng|trang chờ hoán đổi"
    ],
    "note": "Nhìn từ trên xuống: CPU chỉ dùng trang đang nằm trong RAM."
   },
   "points": [
    [
     "Chia dữ liệu thành trang",
     "Hệ điều hành chia bộ nhớ của chương trình thành các trang bằng nhau, như chia cuốn sách thành từng chương. RAM chứa được một số trang nhất định; các trang còn lại tạm nằm trong vùng hoán đổi trên ổ cứng, chờ tới lượt được dùng."
    ],
    [
     "Trang cần dùng phải có trong RAM",
     "CPU chỉ làm việc với trang đang nằm trong RAM. Khi chương trình chạm tới trang chưa có mặt, hệ điều hành tạm dừng nó, nạp trang ấy từ ổ cứng vào một khung trống, hoặc hoán đổi với trang ít dùng nhất nếu RAM đã đầy."
    ],
    [
     "Ví dụ bốn khung chứa",
     "RAM có bốn khung đang giữ trang A, B, C, D. Chương trình cần trang E, hệ điều hành đưa trang ít dùng nhất, chẳng hạn B, xuống ổ cứng rồi nạp E lên. Mỗi lần hoán đổi như vậy tốn thời gian chờ ổ cứng chậm hơn RAM nhiều."
    ],
    [
     "Bộ nhớ ảo không phải phép màu",
     "Cách mượn ổ cứng này gọi là bộ nhớ ảo, giúp chạy chương trình lớn hơn RAM thật. Nhưng hoán đổi liên tục làm máy ì hẳn, gọi là thrashing. Thêm RAM thật vẫn là cách chữa tận gốc khi máy thường xuyên chật bộ nhớ."
    ]
   ],
   "remember": "Bộ nhớ ảo chia dữ liệu thành trang, giữ trang đang dùng trong RAM và hoán đổi phần còn lại với ổ cứng khi chật chỗ.",
   "ask": "Vì sao máy hoán đổi trang liên tục lại chạy rất chậm?",
   "teacher": "Đọc Bước 0 khoảng 5 phút, diễn cảnh bốn khung ghế và sáu thẻ trang cho lớp thấy hoán đổi. Đây là bài khó: lớp 3 chỉ cần ý mượn chỗ, phần lỗi trang để mở rộng THCS.",
   "next": "RAM đã biết mượn chỗ; bài sau gặp trình điều khiển phiên dịch cho từng thiết bị."
  },
  "4.9": {
   "open": "Cắm máy in mới vào, máy tính nhận ra có thiết bị lạ nhưng nhất quyết không in được. Thiếu một phiên dịch viên đứng giữa hệ điều hành và chiếc máy in, hai bên nói hai thứ tiếng khác nhau.",
   "svg": {
    "type": "flow",
    "title": "Lệnh in đi qua đâu",
    "items": [
     "Ứng dụng|ra lệnh in",
     "Hệ điều hành|tiếp nhận",
     "Trình điều khiển|phiên dịch",
     "Máy in|in ra giấy"
    ],
    "note": "Nhìn chặng phiên dịch ở giữa: không có nó, lệnh in không tới được máy in."
   },
   "points": [
    [
     "Driver là phiên dịch viên",
     "Trình điều khiển, gọi tắt là driver, là phần mềm dịch lệnh chung của hệ điều hành thành ngôn ngữ riêng của từng thiết bị. Lệnh in trang này được driver của máy in dịch thành tín hiệu điều khiển đầu phun, khay giấy và mực in cụ thể."
    ],
    [
     "Mỗi thiết bị một driver riêng",
     "Máy in, máy quét, chuột, card đồ họa đều có driver riêng do nhà sản xuất viết. Hệ điều hành chỉ cần biết cách nói chuyện với driver, không cần hiểu mọi thiết bị trên đời. Nhờ vậy cắm thiết bị mới vào là máy học thêm được nghề mới."
    ],
    [
     "Driver sai thì thiết bị tịt",
     "Cài driver của máy quét cho máy in, hai bên không hiểu nhau, thiết bị không hoạt động đúng hoặc báo lỗi. Driver cũ cũng gây trục trặc sau khi hệ điều hành cập nhật, nên nhà sản xuất thường phát hành driver mới kèm bản vá."
    ],
    [
     "Cài driver từ nguồn tin cậy",
     "Driver chạy sâu trong hệ thống nên chỉ tải từ trang chính thức của nhà sản xuất hoặc để hệ điều hành tự cài. Driver tải từ trang lạ có thể chứa mã độc, gây hại nhiều hơn lợi ích in được một trang giấy."
    ]
   ],
   "remember": "Driver phiên dịch giữa hệ điều hành và từng thiết bị; đúng driver thiết bị mới hoạt động, sai driver thì không hiểu nhau.",
   "ask": "Vì sao cùng một máy in cắm vào hai máy tính đều in được?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, đóng vai phiên dịch giữa hai bạn nói hai thứ tiếng giả định. Lỗi hay gặp là tưởng cắm thiết bị vào là máy tự hiểu mọi thiết bị trên đời.",
   "next": "Thiết bị đã nói chuyện được với máy; bài cuối chương cập nhật hệ điều hành vá lỗ hổng."
  },
  "4.10": {
   "open": "Máy hiện thông báo có bản cập nhật mới, nhiều bạn bấm nhắc lại sau rồi quên luôn. Bản cập nhật ấy không chỉ thêm tính năng; nó bịt những lỗ hổng mà người xấu đã biết cách lợi dụng.",
   "svg": {
    "type": "steps",
    "title": "Cập nhật an toàn từng bước",
    "items": [
     "Sao lưu|bài quan trọng",
     "Tải bản cập nhật|từ nguồn chính thức",
     "Cài đặt|giữ máy cắm điện",
     "Khởi động lại|hoàn tất"
    ],
    "note": "Đọc từ trên xuống: sao lưu trước, và không ngắt điện giữa lúc cài."
   },
   "points": [
    [
     "Lỗ hổng là cửa chưa khóa",
     "Phần mềm lớn luôn có lỗi tiềm ẩn, một số lỗi bị người xấu lợi dụng để xâm nhập máy, gọi là lỗ hổng bảo mật. Khi lỗ hổng bị công khai, mọi máy chưa vá đều thành mục tiêu dễ dàng cho mã độc tự động quét tìm."
    ],
    [
     "Bản vá bịt lỗ hổng đã biết",
     "Cập nhật bảo mật sửa các lỗi ấy và đôi khi thêm tính năng mới. Cài bản vá sớm nghĩa là đóng cửa trước khi người xấu ghé qua. Bỏ qua cập nhật nhiều tháng, máy tích tụ hàng loạt lỗ hổng đã có cách khai thác sẵn."
    ],
    [
     "Cập nhật cần chuẩn bị",
     "Trước khi cập nhật, sao lưu bài quan trọng, cắm điện cho máy xách tay và dành đủ thời gian. Tuyệt đối không ngắt điện hay tắt máy giữa lúc cài, vì hệ điều hành đang thay tệp cốt lõi, ngắt ngang có thể làm máy không khởi động được."
    ],
    [
     "Chọn thời điểm hợp lí",
     "Cập nhật vào cuối ngày hoặc giờ nghỉ, tránh lúc sắp nộp bài. Đọc ghi chú bản cập nhật để biết máy có cần khởi động lại không. Thói quen cập nhật đều đặn là một trong những cách bảo vệ máy rẻ và hiệu quả nhất."
    ]
   ],
   "remember": "Cập nhật vá các lỗ hổng bảo mật đã biết; hãy sao lưu trước, giữ điện ổn định và không ngắt máy giữa lúc cài đặt.",
   "ask": "Vì sao không nên cập nhật ngay trước giờ kiểm tra trên máy?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, cho lớp sắp xếp bốn thẻ bước cập nhật đúng thứ tự. Lỗi hay gặp là tưởng cập nhật chỉ thêm tính năng, bỏ qua cũng không sao; hãy nhấn vai trò vá bảo mật.",
   "next": "Quản gia đã vững; chương sau xem các ứng dụng phục vụ em trên nền hệ điều hành này."
  },
  "5.1": {
   "open": "Cùng một chiếc máy tính, sáng em soạn văn, trưa vẽ tranh, chiều học toán trực tuyến. Máy không thay đổi phần cứng chút nào; thứ thay đổi là chương trình đang chạy trên nó.",
   "svg": {
    "type": "parts",
    "title": "Một máy, nhiều ứng dụng",
    "items": [
     "Máy tính",
     "Soạn thảo",
     "Vẽ tranh",
     "Duyệt web",
     "Học trực tuyến"
    ],
    "note": "Nhìn các nhãn quanh trung tâm: mỗi ứng dụng chuyên một nghề riêng."
   },
   "points": [
    [
     "Ứng dụng chuyên một việc",
     "Ứng dụng là chương trình phục vụ một nhu cầu cụ thể: soạn thảo để viết, phần mềm vẽ để vẽ, trình duyệt để xem web. Mỗi ứng dụng có biểu tượng, cửa sổ và tệp dữ liệu riêng, mở lên là biết ngay nó làm nghề gì."
    ],
    [
     "Hệ điều hành đứng phía sau",
     "Hệ điều hành không trực tiếp giúp viết văn hay vẽ tranh; nó quản lí toàn máy, cấp CPU, RAM, tệp và quyền cho các ứng dụng. Không có hệ điều hành, ứng dụng không có nền chạy; không có ứng dụng, máy chỉ là hộp phần cứng im lặng."
    ],
    [
     "Cài thêm ứng dụng là thêm nghề",
     "Cài ứng dụng mới giống tuyển thêm một người thợ chuyên môn vào xưởng. Máy học được nghề mới mà không cần thay phần cứng. Gỡ ứng dụng không dùng giúp giải phóng dung lượng và giảm rủi ro bảo mật từ chương trình cũ."
    ],
    [
     "Chọn ứng dụng đúng việc",
     "Viết bài dài dùng soạn thảo, tính bảng điểm dùng bảng tính, chỉnh ảnh dùng phần mềm ảnh. Dùng sai công cụ vẫn làm được phần nào nhưng chậm và dễ lỗi. Biết chọn ứng dụng là một phần của kĩ năng số."
    ]
   ],
   "remember": "Ứng dụng phục vụ một việc cụ thể, còn hệ điều hành quản lí toàn máy và cấp tài nguyên cho mọi ứng dụng chạy trên nó.",
   "ask": "Ứng dụng nào em dùng nhiều nhất cho việc học?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, cho lớp kể tên ứng dụng theo từng việc học. Lỗi hay gặp là tưởng máy chỉ cần một chương trình duy nhất; hãy chỉ rõ mỗi nghề một ứng dụng riêng.",
   "next": "Ứng dụng quen thuộc nhất là trình duyệt; bài sau theo chân nó tải một trang web về máy."
  },
  "5.2": {
   "open": "Em gõ địa chỉ trang học tập, chờ vài giây, trang hiện ra đầy đủ chữ, hình và nút bấm. Trong vài giây ấy trình duyệt đã chạy một chuỗi việc dài phía sau màn hình mà em không nhìn thấy.",
   "svg": {
    "type": "flow",
    "title": "Trình duyệt tải một trang",
    "items": [
     "Gõ địa chỉ",
     "Xin trang|từ máy chủ",
     "Nhận chữ, hình|mã trang",
     "Vẽ lên|màn hình"
    ],
    "note": "Đi theo mũi tên: trang web được tải về rồi mới vẽ lên màn hình của em."
   },
   "points": [
    [
     "Trình duyệt là ứng dụng xem web",
     "Trình duyệt tải các tệp cấu thành trang web từ máy chủ về máy của em, rồi diễn giải mã trang để vẽ chữ, hình, nút bấm thành hình ảnh hoàn chỉnh. Trang web không nằm sẵn trong trình duyệt; nó được gửi tới mỗi khi em truy cập."
    ],
    [
     "Tab, dấu trang và lịch sử",
     "Mỗi tab là một trang đang mở độc lập. Dấu trang lưu địa chỉ hay dùng để mở lại nhanh. Lịch sử ghi lại các trang đã xem, tiện tra cứu nhưng cũng là thông tin riêng tư cần xóa khi dùng máy chung của lớp."
    ],
    [
     "Bộ nhớ đệm giúp mở lại nhanh",
     "Trình duyệt giữ bản sao một số tệp ít thay đổi như logo, biểu tượng, phông chữ trong bộ nhớ đệm. Mở lại trang, nó dùng bản sao ấy thay vì tải lại từ đầu, nên trang hiện nhanh hơn và tiết kiệm đường truyền."
    ],
    [
     "Trang lạ cần cẩn trọng",
     "Địa chỉ trang web cần đọc kĩ trước khi đăng nhập hay tải tệp. Trình duyệt cảnh báo trang không an toàn bằng biểu tượng ổ khóa gạch chéo; thấy cảnh báo ấy, hãy dừng lại và hỏi người lớn thay vì cố đi tiếp."
    ]
   ],
   "remember": "Trình duyệt xin trang từ máy chủ, tải chữ và hình về rồi vẽ lên màn hình; bộ nhớ đệm giúp mở lại trang nhanh hơn.",
   "ask": "Dấu trang khác lịch sử duyệt web ở điểm nào?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, mở một trang học tập và chỉ thanh địa chỉ, tab, dấu trang. Lỗi hay gặp là tưởng trang web nằm sẵn trong trình duyệt; hãy nhấn trang được tải về mỗi lần mở.",
   "next": "Trang đã hiện lên; bài sau ngắm giao diện giúp người dùng đoán được cách bấm."
  },
  "5.3": {
   "open": "Biểu tượng thùng rác, kính lúp tìm kiếm, mũi tên quay lại: chưa ai dạy mà em vẫn đoán đúng chúng làm gì. Giao diện tốt tự giải thích cách dùng bằng hình ảnh quen thuộc với đời sống.",
   "svg": {
    "type": "parts",
    "title": "Giao diện một ứng dụng học tập",
    "items": [
     "Màn hình chính",
     "Nút bắt đầu|lớn, rõ",
     "Biểu tượng|dễ đoán",
     "Menu|gọn gàng",
     "Chữ đủ lớn|dễ đọc"
    ],
    "note": "Nhìn các nhãn quanh màn hình: mỗi chi tiết giúp em đoán được cách dùng."
   },
   "points": [
    [
     "Giao diện là mặt tiền của chương trình",
     "Giao diện người dùng gồm nút bấm, biểu tượng, menu và chữ mà em nhìn thấy, chạm vào. Nó đứng giữa em và mã chương trình phức tạp bên trong, dịch ý muốn của em thành lệnh máy hiểu được."
    ],
    [
     "Biểu tượng mượn hình đời thật",
     "Thùng rác nghĩa là xóa, phong bì nghĩa là thư, bánh răng nghĩa là cài đặt. Mượn hình ảnh quen thuộc giúp người mới đoán đúng chức năng mà không cần đọc hướng dẫn dài. Biểu tượng lạ, khó đoán sẽ làm người dùng bấm nhầm liên tục."
    ],
    [
     "Nút bấm phải vừa ngón tay",
     "Trên điện thoại, nút bấm quá nhỏ khiến ngón tay chạm nhầm sang nút bên cạnh, nhất là với học sinh tay còn nhỏ. Các hãng khuyến nghị vùng chạm tối thiểu khoảng bốn mươi mấy điểm ảnh, đủ rộng để chạm thoải mái mà không chen chúc màn hình."
    ],
    [
     "Đẹp là rõ ràng, không phải nhiều màu",
     "Giao diện tốt dùng ít màu có chủ đích, chữ đủ lớn, khoảng cách thoáng, nút quan trọng nổi bật. Màu mè khắp nơi làm mắt mệt và che mất thông tin chính. Người yếu thị lực còn cần độ tương phản cao để đọc được chữ."
    ]
   ],
   "remember": "Giao diện tốt dùng biểu tượng dễ đoán, nút đủ lớn cho ngón tay và bố cục rõ ràng để người dùng tự hiểu cách dùng.",
   "ask": "Biểu tượng nào trên điện thoại em thấy khó đoán nhất?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, chiếu vài biểu tượng và cho lớp đoán chức năng. Lỗi hay gặp là nghĩ giao diện đẹp là nhiều màu nhất; hãy cho lớp so một màn hình rối với một màn hình gọn.",
   "next": "Giao diện đã dễ dùng; bài sau thử làm chương trình gãy để tìm lỗi trước khi phát hành."
  },
  "5.4": {
   "open": "Chương trình tính điểm của nhóm em chạy đúng với điểm 8, điểm 9. Nhưng nhập điểm 0, để trống ô, hay gõ chữ vào ô điểm thì sao? Kiểm thử giỏi là cố tình làm chương trình gãy trước người dùng.",
   "svg": {
    "type": "steps",
    "title": "Kiểm thử một chương trình",
    "items": [
     "Thử dữ liệu|bình thường",
     "Thử trường hợp|biên, cực trị",
     "Thử dữ liệu|sai, để trống",
     "Sửa lỗi|rồi thử lại"
    ],
    "note": "Đọc từ trên xuống: đừng chỉ thử trường hợp đẹp, hãy thử cả trường hợp khó."
   },
   "points": [
    [
     "Kiểm thử là tìm lỗi có hệ thống",
     "Kiểm thử là chạy chương trình với nhiều dữ liệu khác nhau để phát hiện lỗi trước khi phát hành. Người kiểm thử nghĩ như người dùng tò mò và cả người dùng vụng về: bấm nhầm, nhập sai, để trống, nhập số quá lớn."
    ],
    [
     "Trường hợp biên hay giấu lỗi",
     "Lỗi thường nấp ở biên: điểm 0 và điểm 10, số lượng bằng 0, danh sách trống, ngày cuối tháng. Chương trình tính điểm trung bình chia cho số môn; nếu số môn bằng 0, phép chia sẽ gãy. Thử các biên này là việc bắt buộc."
    ],
    [
     "Dữ liệu sai cũng phải thử",
     "Người dùng có thể gõ chữ vào ô số, nhập số âm cho tuổi, hay dán cả đoạn văn vào ô tên. Chương trình tốt báo lỗi nhẹ nhàng và hướng dẫn nhập lại, thay vì đứng hình hoặc cho kết quả vô lí."
    ],
    [
     "Sửa xong phải thử lại",
     "Sửa một lỗi có thể sinh lỗi mới ở chỗ khác, nên sau khi sửa phải chạy lại toàn bộ bộ kiểm thử cũ. Chạy thử một lần thấy đúng chưa nói lên điều gì; tin cậy đến từ nhiều lần thử khó mà vẫn đúng."
    ]
   ],
   "remember": "Kiểm thử tốt thử cả dữ liệu bình thường, trường hợp biên và dữ liệu sai, sửa lỗi xong còn thử lại toàn bộ.",
   "ask": "Chương trình đếm học sinh trong lớp nên thử với số nào trước tiên?",
   "teacher": "Đọc Bước 0 khoảng 4 phút, cho lớp đề xuất dữ liệu phá chương trình tính điểm. Lỗi hay gặp là chạy thử một lần đúng đã kết luận chương trình đúng; hãy nhấn vai trò trường hợp biên.",
   "next": "Chương trình đã qua kiểm thử; bài sau tôn trọng bản quyền của người viết chương trình."
  },
  "5.5": {
   "open": "Một bạn gửi liên kết tải miễn phí phần mềm vẽ trả tiền, bảo cứ cài đi không sao. Phần mềm có chủ sở hữu như sách có tác giả; tải được không có nghĩa là được phép dùng.",
   "svg": {
    "type": "compare",
    "title": "Miễn phí hợp lệ và sao chép trái phép",
    "items": [
     [
      "Hợp lệ",
      "Phần mềm miễn phí thật",
      "Bản dùng thử chính thức"
     ],
     [
      "Sao chép trái phép",
      "Bản bẻ khóa",
      "Nguồn tải lạ, không rõ"
     ]
    ],
    "note": "So hai cột: cùng không mất tiền, nhưng một bên được phép, một bên vi phạm."
   },
   "points": [
    [
     "Phần mềm có chủ sở hữu",
     "Người viết chương trình giữ bản quyền với sản phẩm của mình, như tác giả giữ bản quyền cuốn sách. Mua phần mềm là mua quyền sử dụng theo điều khoản, không phải mua luôn chương trình để muốn sao chép cho ai cũng được."
    ],
    [
     "Miễn phí hợp lệ có nhiều lựa chọn",
     "Nhiều phần mềm miễn phí thật sự hoặc nguồn mở cho phép dùng tự do, như trình duyệt, phần mềm vẽ và soạn thảo miễn phí nổi tiếng. Trường học thường chọn các phần mềm này để học sinh dùng hợp lệ mà không tốn ngân sách."
    ],
    [
     "Bản bẻ khóa gây hai rủi ro",
     "Dùng bản sao chép trái phép của phần mềm trả tiền là vi phạm bản quyền, không tôn trọng công sức người làm ra. Thêm nữa, tệp bẻ khóa từ nguồn lạ thường kèm mã độc, đánh cắp tài khoản hoặc khóa dữ liệu của chính người cài."
    ],
    [
     "Tôn trọng công sức sáng tạo",
     "Khi dùng hình, nhạc, chữ của người khác trong bài thuyết trình, em ghi nguồn rõ ràng. Thói quen tôn trọng bản quyền từ nhỏ giúp em trở thành người dùng số văn minh và sau này là người sáng tạo được tôn trọng."
    ]
   ],
   "remember": "Phần mềm có chủ sở hữu; hãy dùng bản miễn phí hợp lệ hoặc bản quyền chính thức, tránh sao chép trái phép kèm mã độc.",
   "ask": "Phần mềm miễn phí nào em đang dùng cho việc học?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, cho lớp phân loại các nguồn tải phần mềm vào hai cột của hình. Lỗi hay gặp là tưởng trên Internet tải được là miễn phí hợp lệ. Chốt bằng ví dụ thật của lớp.",
   "next": "Dùng phần mềm hợp lệ rồi; bài sau theo vòng đời một chương trình từ ý tưởng tới cập nhật."
  },
  "5.6": {
   "open": "Ứng dụng học tập em dùng hôm nay khác hẳn phiên bản năm ngoái: thêm tính năng, sửa lỗi, giao diện mới. Chương trình không sinh ra là hoàn hảo; nó sống, lớn lên và phải chăm sóc suốt đời.",
   "svg": {
    "type": "cycle",
    "title": "Vòng đời một chương trình",
    "items": [
     "Ý tưởng|và thiết kế",
     "Viết mã",
     "Kiểm thử|sửa lỗi",
     "Phát hành|cập nhật"
    ],
    "note": "Đi vòng quanh: phát hành chưa phải điểm cuối, cập nhật đưa chương trình đi tiếp."
   },
   "points": [
    [
     "Bắt đầu từ nhu cầu thật",
     "Vòng đời mở đầu bằng ý tưởng giải quyết một nhu cầu: giúp lớp điểm danh nhanh, giúp em luyện toán vui hơn. Nhóm phát triển thiết kế tính năng, vẽ giao diện mẫu và hỏi người dùng tương lai trước khi viết dòng mã đầu tiên."
    ],
    [
     "Viết mã và kiểm thử đan xen",
     "Lập trình viên viết mã từng phần, kiểm thử liên tục và sửa lỗi. Người dùng thử nghiệm góp ý chỗ khó hiểu. Giai đoạn này lặp lại nhiều vòng, vì chương trình càng lớn càng nhiều tình huống khó lường trước hết được."
    ],
    [
     "Phát hành chưa phải kết thúc",
     "Phát hành là đưa chương trình tới tay người dùng thật, nơi nó gặp đủ loại máy, mạng và thói quen sử dụng. Lỗi mới lộ ra, nhu cầu mới xuất hiện. Nhóm phát triển tiếp tục vá lỗi, bảo mật, thích ứng thiết bị mới qua bản cập nhật."
    ],
    [
     "Chương trình cũng có tuổi thọ",
     "Khi công nghệ thay đổi quá nhiều hoặc không còn ai bảo trì, chương trình bị khai tử, ngừng cập nhật. Dùng chương trình đã khai tử lâu ngày là rủi ro bảo mật, nên hãy chuyển sang lựa chọn còn được chăm sóc."
    ]
   ],
   "remember": "Chương trình đi từ ý tưởng, viết mã, kiểm thử, phát hành rồi cập nhật liên tục để vá lỗi và thích ứng thay đổi.",
   "ask": "Tính năng nào em muốn ứng dụng học tập của lớp có thêm?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, kể hành trình một ứng dụng quen thuộc qua các bản cập nhật. Lỗi hay gặp là tưởng phát hành xong là chương trình hoàn thành vĩnh viễn. Hỏi lớp bản cập nhật gần nhất.",
   "next": "Chương trình sống nhờ cập nhật; bài sau học thuật toán tìm kiếm nhanh trong dãy đã sắp xếp."
  },
  "5.7": {
   "open": "Tìm một từ trong từ điển dày, em không lật từng trang từ đầu; em mở khoảng giữa, xem từ cần tìm nằm trước hay sau, rồi thu hẹp dần. Máy tính tìm trong dãy đã sắp xếp cũng khôn ngoan như vậy.",
   "svg": {
    "type": "bars",
    "title": "Dãy đã sắp xếp để tìm kiếm",
    "items": [
     3,
     7,
     12,
     19,
     25,
     31,
     42
    ],
    "note": "Nhìn dãy số tăng dần: thứ tự sẵn có là chìa khóa để tìm nhanh."
   },
   "points": [
    [
     "Điều kiện tiên quyết là đã sắp xếp",
     "Tìm kiếm nhị phân chỉ dùng được khi dữ liệu đã sắp xếp theo thứ tự, như từ điển xếp theo vần hay dãy số tăng dần. Dãy lộn xộn không cho biết phần cần tìm nằm phía nào, buộc phải kiểm tra từng phần tử một."
    ],
    [
     "Mỗi lần loại bỏ một nửa",
     "Cách tìm là so sánh với phần tử ở giữa vùng còn lại. Nếu số cần tìm nhỏ hơn, bỏ toàn bộ nửa phải; lớn hơn, bỏ nửa trái. Mỗi lần so sánh loại một nửa khả năng, dãy một nghìn phần tử chỉ cần khoảng mười lần so sánh."
    ],
    [
     "Ví dụ tìm số 25",
     "Dãy 3, 7, 12, 19, 25, 31, 42 có phần tử giữa là 19. Số 25 lớn hơn 19 nên bỏ nửa trái, còn lại 25, 31, 42. Phần tử giữa của vùng này là 31, số 25 nhỏ hơn nên bỏ phía phải, còn đúng 25."
    ],
    [
     "Sắp xếp tốn công một lần, lợi nhiều lần",
     "Sắp xếp dãy tốn thời gian ban đầu, nhưng nếu phải tìm kiếm nhiều lần, cái lợi vượt xa. Danh bạ, danh sách lớp, mục lục sách đều sắp xếp sẵn vì lí do này. Dữ liệu thêm mới liên tục cần cân nhắc cách tổ chức khác."
    ]
   ],
   "remember": "Tìm kiếm nhị phân so sánh với phần tử giữa và loại bỏ một nửa sau mỗi lần, chỉ dùng được trên dãy đã sắp xếp.",
   "ask": "Tìm tên bạn trong danh sách lớp đã xếp vần, em mở ở đâu trước?",
   "teacher": "Đọc Bước 0 khoảng 5 phút, tìm số 25 trong dãy trên bảng từng bước. Lỗi hay gặp là áp dụng tìm nhị phân cho dãy chưa sắp xếp; hãy thử với dãy lộn xộn để lớp thấy nó gãy.",
   "next": "Tìm kiếm đã nhanh; bài sau dùng biến để chương trình nhớ điểm số thay đổi liên tục."
  },
  "5.8": {
   "open": "Trò chơi điện tử nhớ điểm của em tăng dần, số mạng giảm dần sau mỗi lần vấp ngã. Chương trình nhớ các con số thay đổi ấy trong những chiếc hộp có tên gọi là biến.",
   "svg": {
    "type": "flow",
    "title": "Biến thay đổi theo lệnh",
    "items": [
     "diem = 5",
     "diem = diem + 2",
     "diem thành 7",
     "Hiện điểm|lên màn hình"
    ],
    "note": "Đi theo mũi tên: giá trị cũ của biến được dùng để tính giá trị mới."
   },
   "points": [
    [
     "Biến là hộp có tên chứa giá trị",
     "Biến là vùng nhớ được đặt tên để chứa một giá trị, như hộp dán nhãn diem chứa số 5. Chương trình đọc giá trị trong hộp bất cứ lúc nào, và ghi giá trị mới đè lên giá trị cũ khi cần cập nhật."
    ],
    [
     "Gán là ghi giá trị mới vào hộp",
     "Lệnh diem = 5 nghĩa là cất số 5 vào hộp diem, không phải khẳng định hai vế bằng nhau như trong toán. Lệnh diem = diem + 2 lấy giá trị cũ cộng thêm 2 rồi cất kết quả trở lại, biến thành 7."
    ],
    [
     "Biến giữ trạng thái của chương trình",
     "Điểm số, số mạng, thời gian còn lại, vị trí nhân vật đều là biến. Mỗi sự kiện trong trò chơi điện tử cập nhật một vài biến, màn hình vẽ lại theo giá trị mới, tạo cảm giác thế giới đang sống và thay đổi."
    ],
    [
     "Đặt tên biến cho dễ hiểu",
     "Tên biến nên gợi đúng nội dung: diem, so_mang, thoi_gian_con_lai. Tên khó hiểu như x1, x2 làm chương trình khó đọc và dễ sửa nhầm. Biến không phải số cố định; giá trị của nó thay đổi suốt quá trình chạy."
    ]
   ],
   "remember": "Biến là hộp có tên chứa giá trị thay đổi được; lệnh gán cất giá trị mới vào hộp, thường tính từ giá trị cũ.",
   "ask": "Biến mang đang là 3, chạy lệnh mang = mang - 1 thì mang thành mấy?",
   "teacher": "Đọc Bước 0 khoảng 4 phút, diễn cảnh hộp giấy dán nhãn diem, thay thẻ số mỗi lệnh gán. Lỗi hay gặp là tưởng biến là số cố định không bao giờ thay đổi được.",
   "next": "Biến đã nhớ được điểm; bài sau cho chương trình rẽ nhánh theo điểm ấy."
  },
  "5.9": {
   "open": "Đạt từ mức khá trở lên thì nhận huy hiệu, chưa đạt thì luyện thêm một vòng. Chương trình không chạy mọi dòng lệnh như nhau; nó kiểm tra điều kiện rồi chọn đường đi phù hợp cho từng trường hợp.",
   "svg": {
    "type": "branch",
    "title": "Chương trình rẽ nhánh",
    "items": [
     "Tuổi từ 10|trở lên?",
     "Đúng: vào khu|trò chơi lớn",
     "Sai: ở khu|trò chơi nhỏ"
    ],
    "note": "Nhìn câu hỏi điều kiện ở đầu: hai đáp án dẫn tới hai đường khác nhau."
   },
   "points": [
    [
     "Điều kiện là câu hỏi đúng sai",
     "Câu lệnh điều kiện bắt đầu bằng một câu hỏi chỉ có hai đáp án đúng hoặc sai, như tuổi có từ 10 trở lên không, điểm có đạt mức yêu cầu không. Máy trả lời bằng cách so sánh giá trị biến với ngưỡng đã đặt."
    ],
    [
     "Đúng một đường, sai một đường",
     "Nếu điều kiện đúng, chương trình chạy khối lệnh của nhánh đúng; nếu sai, nó chạy nhánh còn lại và bỏ qua nhánh kia. Nhờ rẽ nhánh, cùng một chương trình ứng xử khác nhau với từng người dùng, từng tình huống."
    ],
    [
     "Ngưỡng gồm cả giá trị bằng",
     "Viết tuổi >= 10 nghĩa là tuổi bằng 10 cũng thỏa mãn, vì dấu lớn hơn hoặc bằng gồm cả trường hợp bằng nhau. Nhầm lẫn giữa lớn hơn và lớn hơn hoặc bằng là lỗi biên rất thường gặp, cần kiểm thử đúng giá trị ngưỡng."
    ],
    [
     "Điều kiện lồng nhau và kết hợp",
     "Chương trình có thể kiểm tra nhiều điều kiện nối bằng VÀ, HOẶC, hoặc lồng điều kiện trong điều kiện để ra quyết định tinh vi hơn. Nhưng lồng quá sâu làm mã khó đọc; hãy tách thành các bước rõ ràng."
    ]
   ],
   "remember": "Câu lệnh điều kiện kiểm tra đúng sai rồi rẽ chương trình theo một trong hai nhánh, ngưỡng lớn hơn hoặc bằng gồm cả giá trị bằng.",
   "ask": "Điều kiện diem >= 5 đúng với những điểm số nào?",
   "teacher": "Đọc Bước 0 khoảng 4 phút, cho lớp giơ thẻ đúng sai với các tuổi quanh ngưỡng 10. Lỗi hay gặp là tưởng chương trình chạy mọi dòng từ trên xuống dưới không bỏ dòng nào.",
   "next": "Rẽ nhánh đã xong; bài cuối chương lặp lại thao tác nhiều lần bằng vòng lặp."
  },
  "5.10": {
   "open": "Vẽ mười hai ngôi sao giống hệt nhau, cộng các số từ 1 tới 12: viết lệnh riêng cho từng lần vừa dài vừa dễ sai. Vòng lặp cho phép viết một lần rồi để máy tự lặp lại đủ số lần cần thiết.",
   "svg": {
    "type": "loop",
    "title": "Vòng lặp cộng dồn",
    "items": [
     "Cộng số tiếp theo|vào tổng",
     "Dừng khi|hết dãy số",
     "Bộ đếm tăng 1|mỗi vòng"
    ],
    "note": "Nhìn ba phần: việc lặp, điều kiện dừng và bộ đếm thay đổi mỗi vòng."
   },
   "points": [
    [
     "Vòng lặp là viết một lần chạy nhiều lần",
     "Vòng lặp ra lệnh cho máy thực hiện một khối lệnh lặp đi lặp lại. Vẽ ngôi sao, di chuyển một bước, vẽ ngôi sao tiếp theo: khối lệnh vẽ một ngôi sao được lặp mười hai lần thay vì sao chép mười hai đoạn mã giống nhau."
    ],
    [
     "Cộng dồn bằng biến tổng",
     "Cộng các số từ 1 tới 6: biến tong bắt đầu bằng 0, mỗi vòng cộng thêm số đếm hiện tại. Sau sáu vòng, tong lần lượt thành 1, 3, 6, 10, 15, 21. Đối chiếu công thức 6 nhân 7 chia 2 cũng cho 21, khớp với vòng lặp."
    ],
    [
     "Mỗi vòng lặp cần điều kiện dừng",
     "Vòng lặp phải biết khi nào dừng: đủ số lần, hết dãy số, hoặc đạt điều kiện nào đó. Quên điều kiện dừng, chương trình lặp vô tận, treo máy và không đáp ứng nữa. Bộ đếm tăng đều mỗi vòng giúp vòng lặp tiến gần điểm dừng."
    ],
    [
     "Lặp giúp sửa một chỗ đúng mọi nơi",
     "Muốn ngôi sao to hơn, em sửa một khối lệnh trong vòng lặp, cả mười hai ngôi sao cùng thay đổi. Sao chép mã nhiều lần thì phải sửa từng chỗ, dễ sót. Vòng lặp vì thế vừa ngắn gọn vừa dễ bảo trì."
    ]
   ],
   "remember": "Vòng lặp thực hiện một khối lệnh nhiều lần với bộ đếm và điều kiện dừng rõ ràng, giúp mã ngắn gọn, dễ sửa.",
   "ask": "Tổng các số từ 1 tới 5 bằng bao nhiêu nếu cộng dồn từng vòng?",
   "teacher": "Đọc Bước 0 khoảng 5 phút, chạy tay vòng lặp cộng 1 tới 6 trên bảng, ghi biến tong mỗi vòng. Lỗi hay gặp là quên điều kiện dừng khiến chương trình lặp vô tận.",
   "next": "Phần mềm đã đủ viên gạch; chương sau nối máy tính với thế giới qua mạng Internet."
  },
  "6.1": {
   "open": "Phòng Tin có một máy in mà cả lớp cùng in bài được, dù chỉ một máy nối dây trực tiếp tới máy in. Một sợi dây lỏng ở dãy cuối làm cả dãy mất kết nối. Mạng lớp học đang vận hành ra sao?",
   "svg": {
    "type": "parts",
    "title": "Mạng máy tính phòng Tin",
    "items": [
     "Bộ chuyển mạch",
     "Máy giáo viên",
     "Máy học sinh",
     "Máy in|dùng chung",
     "Đường Internet"
    ],
    "note": "Nhìn trung tâm bộ chuyển mạch: mọi máy trong phòng nối về đó để trao đổi."
   },
   "points": [
    [
     "Mạng là các máy nối với nhau",
     "Mạng máy tính nối nhiều máy lại để chia sẻ tệp, máy in và đường Internet. Trong phòng Tin, các máy nối về bộ chuyển mạch trung tâm bằng dây cáp hoặc sóng Wi-Fi, tạo thành mạng nội bộ của lớp học."
    ],
    [
     "Chia sẻ tài nguyên dùng chung",
     "Nhờ mạng nội bộ, mọi máy gửi lệnh in tới một máy in chung, mở tệp bài giảng từ máy giáo viên, nộp bài vào thư mục chung. Không cần chép USB từng máy, tiết kiệm thời gian và tránh lẫn phiên bản bài làm."
    ],
    [
     "Internet là đường ra thế giới",
     "Đường Internet nối mạng nội bộ của trường ra mạng toàn cầu. Mất đường này, em không mở được trang web bên ngoài, nhưng các máy trong phòng vẫn trao đổi với nhau qua mạng nội bộ như thường."
    ],
    [
     "Tìm chặng đứt theo phạm vi",
     "Một dãy máy mất mạng trong khi dãy khác vẫn ổn gợi ý lỗi ở dây hoặc cổng nối của riêng dãy ấy. Cả phòng mất mạng mới nghĩ tới bộ chuyển mạch hay đường Internet. Khoanh vùng theo phạm vi giúp sửa nhanh, không đoán mò."
    ]
   ],
   "remember": "Mạng nội bộ nối các máy trong lớp để chia sẻ máy in và tệp; Internet là đường nối mạng ấy ra thế giới bên ngoài.",
   "ask": "Máy của em mất mạng, em kiểm tra những gì trước khi gọi thầy?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, vẽ sơ đồ phòng Tin lên bảng và đánh dấu bộ chuyển mạch. Lỗi hay gặp là tưởng không có Internet là máy tính hoàn toàn vô dụng. Nhấn vai trò mạng nội bộ.",
   "next": "Mạng lớp đã thông; bài sau chia bức ảnh thành gói tin nhỏ để gửi đi xa."
  },
  "6.2": {
   "open": "Em gửi một bức ảnh cho bạn ở tỉnh khác, ảnh tới nơi nguyên vẹn sau vài giây. Nhưng ảnh không bay nguyên khối qua bầu trời; nó bị chia thành nhiều gói nhỏ, mỗi gói tự tìm đường đi riêng.",
   "svg": {
    "type": "flow",
    "title": "Hành trình của gói tin",
    "items": [
     "Ảnh gốc|chia thành gói",
     "Gói tin|qua Wi-Fi",
     "Nhiều tuyến đường|trên Internet",
     "Ghép lại|thành ảnh"
    ],
    "note": "Đi theo mũi tên: chia nhỏ ở đầu gửi, ghép lại nguyên vẹn ở đầu nhận."
   },
   "points": [
    [
     "Chia dữ liệu thành gói nhỏ",
     "Trước khi gửi, máy chia tệp thành nhiều gói tin, mỗi gói chứa một mảnh dữ liệu kèm địa chỉ nơi đến và số thứ tự. Chia nhỏ giúp nhiều cuộc trò chuyện dùng chung đường truyền, không ai chiếm đường quá lâu."
    ],
    [
     "Mỗi gói tự tìm đường",
     "Các bộ định tuyến trên Internet đọc địa chỉ trên gói và chuyển nó tới chặng kế tiếp gần đích hơn. Gói của cùng một ảnh có thể đi các tuyến khác nhau tùy tình trạng đường truyền, tới nơi không theo thứ tự ban đầu."
    ],
    [
     "Ghép lại và xin gửi lại gói thiếu",
     "Máy nhận dựa vào số thứ tự để ghép các gói thành ảnh gốc. Gói nào mất hoặc hỏng, máy nhận xin gửi lại đúng gói ấy. Nhờ vậy ảnh tới nơi nguyên vẹn dù đường truyền không hoàn hảo."
    ],
    [
     "Đứt một tuyến chưa phải hết đường",
     "Internet được thiết kế như lưới nhện nhiều đường vòng. Một tuyến bị đứt, bộ định tuyến chuyển gói sang tuyến khác còn thông. Đây là lí do mạng toàn cầu bền bỉ trước sự cố cục bộ ở một nơi."
    ]
   ],
   "remember": "Dữ liệu chia thành gói tin có địa chỉ và số thứ tự, đi nhiều tuyến đường khác nhau rồi ghép lại nguyên vẹn ở nơi đến.",
   "ask": "Vì sao chia ảnh thành gói nhỏ lại tốt hơn gửi nguyên khối?",
   "teacher": "Đọc Bước 0 khoảng 4 phút, cắt một bức tranh giấy thành mảnh đánh số, cho học sinh chuyền tay qua nhiều đường rồi ghép lại. Lỗi hay gặp là tưởng dữ liệu đi một đường thẳng duy nhất.",
   "next": "Gói tin cần địa chỉ đích; bài sau gặp DNS, cuốn danh bạ dịch tên miền thành địa chỉ số."
  },
  "6.3": {
   "open": "Em gõ tên trang học tập dễ nhớ, nhưng máy tính tìm đường bằng địa chỉ số khô khan. Ai đứng giữa dịch tên gọi thân thiện của em thành con số mà mạng hiểu được?",
   "svg": {
    "type": "flow",
    "title": "DNS tra địa chỉ giúp em",
    "items": [
     "Gõ tên miền|dễ nhớ",
     "Hỏi DNS|danh bạ Internet",
     "Nhận địa chỉ số|của máy chủ",
     "Kết nối|tới máy chủ"
    ],
    "note": "Nhìn chặng hỏi DNS: tên miền được dịch thành địa chỉ số trước khi kết nối."
   },
   "points": [
    [
     "Tên miền dành cho người, số dành cho máy",
     "Tên miền như tên gọi dễ nhớ của một trang web, còn địa chỉ IP là dãy số định vị máy chủ chứa trang. Con người nhớ tên, máy móc định tuyến bằng số. Hai thứ này liên kết với nhau nhưng không phải là một."
    ],
    [
     "DNS là danh bạ khổng lồ",
     "Hệ thống DNS giữ bảng tra cứu tên miền ứng với địa chỉ số, phân tán trên nhiều máy chủ khắp thế giới. Gõ tên miền, trình duyệt hỏi DNS, nhận địa chỉ số rồi mới kết nối tới máy chủ của trang web."
    ],
    [
     "Nhớ tạm kết quả tra cứu",
     "Máy tính và trình duyệt nhớ tạm địa chỉ vừa tra trong bộ nhớ đệm một thời gian. Mở lại trang vừa xem, máy dùng ngay địa chỉ đã nhớ, bỏ qua bước hỏi DNS nên trang bắt đầu tải nhanh hơn thấy rõ."
    ],
    [
     "DNS hỏng thì mạng như mất",
     "Khi DNS trục trặc, em gõ tên miền không vào được trang dù đường Internet vẫn thông, giống mất cuốn danh bạ nên không gọi được ai. Kỹ thuật viên kiểm tra DNS là một bước quen thuộc khi chẩn đoán sự cố mạng."
    ]
   ],
   "remember": "DNS dịch tên miền dễ nhớ thành địa chỉ số của máy chủ; địa chỉ vừa tra được nhớ tạm để mở lại trang nhanh hơn.",
   "ask": "Vì sao tên miền dễ nhớ quan trọng với người dùng Internet?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, ví DNS như danh bạ điện thoại của lớp. Lỗi hay gặp là tưởng tên miền và địa chỉ số là một; hãy viết cả hai dạng lên bảng cho lớp so sánh.",
   "next": "Đã tìm được địa chỉ máy chủ; bài sau xem trang web thật ra nằm ở đâu."
  },
  "6.4": {
   "open": "Trang học tập em xem mỗi ngày không nằm trong máy của em, cũng không nằm trong máy của bạn bên cạnh. Nó được gửi tới từ một chiếc máy luôn bật ở nơi khác, gọi là máy chủ.",
   "svg": {
    "type": "compare",
    "title": "Máy của em và máy chủ",
    "items": [
     [
      "Máy của em",
      "Xin trang web",
      "Hiển thị bản sao"
     ],
     [
      "Máy chủ",
      "Giữ bản gốc",
      "Phục vụ nhiều người"
     ]
    ],
    "note": "So hai cột: một bên xin và xem, một bên giữ gốc và phục vụ mọi người."
   },
   "points": [
    [
     "Máy chủ là máy phục vụ luôn bật",
     "Máy chủ là máy tính mạnh, kết nối mạng tốc độ cao, chạy suốt ngày đêm để phục vụ yêu cầu từ nhiều máy khác. Trang web, thư điện tử, trò chơi trực tuyến đều đặt dữ liệu gốc trên các máy chủ như vậy."
    ],
    [
     "Trình duyệt xin, máy chủ gửi bản sao",
     "Gõ địa chỉ, trình duyệt gửi yêu cầu tới máy chủ. Máy chủ gửi về bản sao của trang gồm chữ, hình, mã. Em xem và tương tác trên bản sao ấy; bản gốc vẫn nằm yên trên máy chủ cho người khác cùng xem."
    ],
    [
     "Tắt máy em, trang vẫn còn",
     "Tắt máy của em chỉ đóng bản sao đang xem. Trang web vẫn tồn tại trên máy chủ, bạn khác vẫn mở được. Ngược lại, máy chủ bảo trì hoặc hỏng thì mọi người cùng không vào được trang, dù máy cá nhân vẫn tốt."
    ],
    [
     "Một máy chủ phục vụ muôn người",
     "Trang học tập của trường phục vụ hàng nghìn học sinh cùng lúc nhờ máy chủ đủ mạnh và đường truyền đủ rộng. Giờ cao điểm nhiều người truy cập, trang chậm lại là dấu hiệu máy chủ hoặc đường truyền đang quá tải."
    ]
   ],
   "remember": "Trang web gốc nằm trên máy chủ luôn bật; trình duyệt xin và nhận bản sao về hiển thị trên máy của em.",
   "ask": "Vì sao trang web của trường đôi khi chậm vào giờ ra chơi?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, đóng vai thư viện giữ sách gốc và học sinh mượn bản phô tô. Lỗi hay gặp là tưởng trang web nằm sẵn trong mọi máy tính. Chốt bằng ví dụ tắt máy của em.",
   "next": "Máy chủ giữ trang web; bài sau gửi thư và lưu tệp trên đám mây máy chủ."
  },
  "6.5": {
   "open": "Bài làm em soạn trên máy tính ở trường, về nhà mở máy tính bảng đã thấy sẵn ở đó, không cần chép tay. Bí mật nằm ở những máy chủ đám mây giữ tệp và đồng bộ cho em.",
   "svg": {
    "type": "flow",
    "title": "Thư và tệp qua đám mây",
    "items": [
     "Soạn thư, lưu tệp",
     "Gửi lên|máy chủ đám mây",
     "Đồng bộ|xuống thiết bị khác",
     "Mở ra|dùng tiếp"
    ],
    "note": "Đi theo mũi tên: đám mây là chặng giữa giữ và chuyển dữ liệu cho em."
   },
   "points": [
    [
     "Thư điện tử đi qua máy chủ",
     "Gửi thư điện tử, thư rời máy em tới máy chủ thư của nhà cung cấp, rồi chuyển tiếp tới máy chủ của người nhận, chờ họ mở hộp thư. Mỗi địa chỉ thư gắn với một hộp thư trên máy chủ, không gắn với chiếc máy em đang cầm."
    ],
    [
     "Đám mây là máy chủ của người khác",
     "Đám mây không phải nơi chứa trên trời; đó là hệ thống máy chủ lớn của nhà cung cấp dịch vụ, đặt trong trung tâm dữ liệu. Lưu tệp lên đám mây nghĩa là gửi bản sao lên máy chủ ấy để truy cập từ nhiều thiết bị."
    ],
    [
     "Đồng bộ giữ các bản giống nhau",
     "Khi có mạng, ứng dụng đồng bộ tự tải bản mới nhất lên đám mây và kéo bản mới xuống các thiết bị khác. Em sửa bài ở trường, về nhà mở máy tính bảng thấy ngay bản mới, miễn cả hai nơi đều đã đồng bộ xong."
    ],
    [
     "Mất mạng thì thư chờ gửi",
     "Soạn thư khi mất mạng, thư nằm chờ trong hộp thư đi trên máy của em. Có mạng trở lại, ứng dụng tự gửi đi. Tệp đám mây sửa lúc mất mạng cũng chờ đồng bộ, nên hãy kiểm tra trạng thái đồng bộ trước khi tắt máy."
    ]
   ],
   "remember": "Thư và tệp đám mây đều qua máy chủ trung gian; mất mạng, thư chờ trong hộp thư đi và tệp chờ đồng bộ.",
   "ask": "Đồng bộ tệp khác sao lưu tệp ở điểm nào?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, vẽ hành trình một bức thư qua hai máy chủ thư. Lỗi hay gặp là tưởng đám mây là nơi chứa vô hình trên trời; hãy nói rõ đó là máy chủ thật.",
   "next": "Dữ liệu đã lên mây; bài sau xem sóng Wi-Fi chở dữ liệu trong lớp ra sao."
  },
  "6.6": {
   "open": "Góc cuối lớp sóng Wi-Fi yếu hơn hẳn bàn đầu, video học tập cứ quay vòng chờ tải. Khoảng cách và bức tường đang làm gì với sóng vô tuyến mang dữ liệu tới máy của em?",
   "svg": {
    "type": "chart",
    "title": "Độ mạnh sóng theo vị trí (%)",
    "items": [
     [
      "Cạnh bộ phát",
      95
     ],
     [
      "Giữa lớp",
      70
     ],
     [
      "Cuối lớp",
      40
     ],
     [
      "Sau tường",
      20
     ]
    ],
    "note": "Cột thấp dần theo khoảng cách và vật cản: sóng yếu đi rõ rệt ở góc xa."
   },
   "points": [
    [
     "Wi-Fi dùng sóng vô tuyến",
     "Wi-Fi truyền dữ liệu bằng sóng vô tuyến thay cho dây cáp. Bộ phát sóng trong lớp phát tín hiệu, máy của em thu và gửi lại. Sóng mang gói tin qua không khí với tốc độ ánh sáng, nhưng độ mạnh giảm dần theo khoảng cách."
    ],
    [
     "Xa và vật cản làm sóng yếu",
     "Biểu đồ cho thấy cạnh bộ phát sóng mạnh 95 phần trăm, cuối lớp còn 40, sau bức tường chỉ 20. Tường bê tông, tủ kim loại, nhiều người cùng dùng một bộ phát đều làm tín hiệu yếu và chậm đi."
    ],
    [
     "Sửa sóng yếu bằng vị trí",
     "Cách hiệu quả nhất là dời bộ phát tới vị trí thoáng, cao và gần khu vực dùng nhất, tránh giấu trong tủ hay sau tường dày. Thêm bộ phát phụ cho phòng xa cũng tốt hơn là chỉ tăng gói cước Internet."
    ],
    [
     "Mạnh yếu không chỉ do gói cước",
     "Gói cước quyết định tốc độ đường Internet vào trường, còn sóng trong lớp quyết định chặng cuối tới máy em. Đường vào nhanh mà sóng yếu ở góc lớp, em vẫn thấy chậm. Chẩn đoán đúng chặng mới sửa đúng chỗ."
    ]
   ],
   "remember": "Wi-Fi mang dữ liệu bằng sóng vô tuyến yếu dần theo khoảng cách và vật cản; đặt bộ phát thoáng, gần giúp sóng khỏe hơn.",
   "ask": "Vì sao ngồi cạnh bộ phát sóng tải bài nhanh hơn ngồi cuối lớp?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, đi quanh lớp xem vạch sóng trên máy tính bảng thay đổi. Lỗi hay gặp là tưởng Wi-Fi mạnh yếu chỉ do gói cước Internet. Cho lớp đề xuất vị trí đặt bộ phát tốt hơn.",
   "next": "Sóng đã khỏe; bài sau đo tốc độ mạng bằng băng thông và độ trễ cho đúng."
  },
  "6.7": {
   "open": "Mạng ghi 100 Mbps, em tải tệp 100 MB và thắc mắc sao không xong trong một giây. Hai con số trông giống nhau nhưng đơn vị khác nhau, và sự khác biệt ấy gấp tới tám lần.",
   "svg": {
    "type": "table",
    "title": "Đổi đơn vị tốc độ tải",
    "items": [
     [
      "Tệp",
      "Đường truyền",
      "Thời gian ít nhất"
     ],
     [
      "25 MB",
      "100 Mbps",
      "2 giây"
     ],
     [
      "50 MB",
      "100 Mbps",
      "4 giây"
     ],
     [
      "25 MB",
      "50 Mbps",
      "4 giây"
     ]
    ],
    "note": "Đọc từng hàng: tệp gấp đôi hoặc đường truyền giảm nửa đều làm thời gian gấp đôi."
   },
   "points": [
    [
     "Bit và byte lại gặp nhau",
     "Dung lượng tệp đo bằng byte, viết tắt MB. Tốc độ mạng đo bằng bit mỗi giây, viết tắt Mbps. Một byte bằng tám bit, nên tệp 25 MB chứa 200 megabit dữ liệu. Nhầm hai đơn vị này là tính thời gian tải sai tám lần."
    ],
    [
     "Tính thời gian tải ít nhất",
     "Thời gian tải bằng dung lượng tính theo megabit chia cho tốc độ Mbps. Tệp 25 MB tức 200 megabit, trên đường 100 Mbps cần ít nhất 2 giây. Thực tế lâu hơn một chút vì còn chi phí gói tin và chia sẻ đường truyền."
    ],
    [
     "Băng thông khác độ trễ",
     "Băng thông là lượng dữ liệu qua được mỗi giây, như độ rộng của ống nước. Độ trễ là thời gian gói tin đi tới nơi, đo bằng mili giây, như quãng đường ống dài ngắn. Chơi trực tuyến cần độ trễ thấp, tải phim cần băng thông lớn."
    ],
    [
     "Chia sẻ đường truyền trong lớp",
     "Đường 100 Mbps của lớp chia cho ba mươi máy cùng tải bài, mỗi máy chỉ còn một phần nhỏ. Tải tệp lớn vào giờ cả lớp cùng dùng sẽ chậm hơn hẳn lúc vắng người, dù gói cước không hề thay đổi."
    ]
   ],
   "remember": "Tệp đo bằng MB, mạng đo bằng Mbps, một byte bằng tám bit; băng thông là độ rộng đường, độ trễ là thời gian gói tin đi.",
   "ask": "Tệp 10 MB trên đường 80 Mbps cần ít nhất bao nhiêu giây?",
   "teacher": "Đọc Bước 0 khoảng 5 phút, tính hàng đầu của bảng trên bảng đen từng bước đổi byte sang bit. Lỗi hay gặp là tưởng 100 Mbps nghĩa là tải 100 MB mỗi giây. Nhấn mạnh đổi byte sang bit.",
   "next": "Tốc độ đã rõ; bài sau đọc địa chỉ IP của từng máy trong mạng lớp."
  },
  "6.8": {
   "open": "Mỗi máy trong mạng có một địa chỉ riêng để gói tin tìm đúng nơi đến, như số nhà trên phố. Địa chỉ ấy gồm bốn con số ngăn cách bằng dấu chấm, và không phải con số nào cũng hợp lệ.",
   "svg": {
    "type": "table",
    "title": "Địa chỉ IP trong lớp",
    "items": [
     [
      "Máy",
      "Địa chỉ IP",
      "Cùng mạng /24"
     ],
     [
      "Máy giáo viên",
      "192.168.1.10",
      "Có"
     ],
     [
      "Máy học sinh",
      "192.168.1.25",
      "Có"
     ],
     [
      "Máy phòng bên",
      "192.168.2.25",
      "Không"
     ]
    ],
    "note": "So ba số đầu: giống nhau là cùng mạng con, khác nhau là khác mạng."
   },
   "points": [
    [
     "Địa chỉ IPv4 gồm bốn phần",
     "Địa chỉ IPv4 viết thành bốn số ngăn cách bằng dấu chấm, mỗi số từ 0 tới 255 vì nó được chứa trong một byte. Chẳng hạn 192.168.1.25 là địa chỉ hợp lệ; bất kì phần nào vượt quá 255 đều không thể tồn tại."
    ],
    [
     "Mạng con gom các máy gần nhau",
     "Mạng con /24 nghĩa là ba số đầu xác định mạng, số cuối xác định từng máy trong mạng. Máy 192.168.1.10 và 192.168.1.25 cùng mạng con nên gửi trực tiếp cho nhau; máy 192.168.2.25 thuộc mạng khác, gói tin phải qua bộ định tuyến."
    ],
    [
     "Địa chỉ riêng trong mạng nội bộ",
     "Dãy 192.168 thường dùng cho mạng nội bộ trong nhà và trường học, không lộ ra Internet. Bộ định tuyến đứng giữa, dịch địa chỉ nội bộ thành địa chỉ công cộng khi gói tin ra thế giới bên ngoài."
    ],
    [
     "IP không phải địa chỉ nhà của em",
     "Địa chỉ IP định vị thiết bị trên mạng, thay đổi khi em đổi mạng Wi-Fi, không phải địa chỉ nhà ở của người dùng. Tuy vậy, nó vẫn là thông tin kĩ thuật không nên chia sẻ bừa bãi trên mạng."
    ]
   ],
   "remember": "Địa chỉ IPv4 gồm bốn số từ 0 tới 255; ba số đầu giống nhau nghĩa là hai máy cùng mạng con /24, gửi trực tiếp được.",
   "ask": "Địa chỉ 10.0.0.256 có hợp lệ không, vì sao?",
   "teacher": "Đọc Bước 0 khoảng 5 phút, cho lớp kiểm tra tính hợp lệ của vài địa chỉ mẫu. Đây là phần mở rộng: lớp 3 chỉ cần ý mỗi máy một địa chỉ, phần mạng con dành cho anh chị lớn.",
   "next": "Địa chỉ đã rõ; bài sau khóa nội dung gói tin bằng HTTPS khi đi qua mạng công cộng."
  },
  "6.9": {
   "open": "Đăng nhập tài khoản học tập qua Wi-Fi quán cà phê, dữ liệu của em đi qua nhiều thiết bị lạ. Nếu gửi như tấm bưu thiếp, ai dọc đường cũng đọc được mật khẩu; HTTPS biến nó thành phong bì dán kín.",
   "svg": {
    "type": "compare",
    "title": "HTTP và HTTPS",
    "items": [
     [
      "HTTP",
      "Gửi chữ rõ",
      "Ai dọc đường cũng đọc được"
     ],
     [
      "HTTPS",
      "Mã hóa nội dung",
      "Chỉ hai đầu đọc được"
     ]
    ],
    "note": "So hai cột: khác biệt nằm ở nội dung có được mã hóa trên đường đi hay không."
   },
   "points": [
    [
     "HTTP gửi nội dung chữ rõ",
     "Giao thức HTTP truyền dữ liệu dạng chữ rõ, không che giấu. Trên mạng công cộng, người quản lí mạng hoặc kẻ nghe lén có thể đọc nội dung gói tin, gồm cả thông tin đăng nhập gửi qua trang HTTP."
    ],
    [
     "HTTPS mã hóa đường truyền",
     "HTTPS thêm lớp mã hóa: trình duyệt và máy chủ thỏa thuận khóa bí mật, nội dung được xáo trộn thành dạng vô nghĩa trên đường đi. Chỉ hai đầu giữ khóa mới đọc được. Kẻ nghe lén chỉ thấy dãy kí tự rối, không lấy được mật khẩu."
    ],
    [
     "Chứng chỉ xác thực máy chủ",
     "Máy chủ trình chứng chỉ số do tổ chức uy tín cấp, chứng minh nó đúng là trang em muốn vào, không phải trang giả mạo đứng giữa. Trình duyệt kiểm tra chứng chỉ và hiện ổ khóa khi mọi thứ khớp."
    ],
    [
     "Ổ khóa không đảm bảo trang tốt",
     "Trang lừa đảo cũng có thể có HTTPS và ổ khóa, vì mã hóa chỉ bảo vệ đường truyền, không bảo chứng nội dung trung thực. Em vẫn phải đọc kĩ tên miền, cảnh giác trang xin mật khẩu bất thường và hỏi người lớn khi nghi ngờ."
    ]
   ],
   "remember": "HTTPS mã hóa nội dung trên đường truyền và dùng chứng chỉ xác thực máy chủ, nhưng ổ khóa không đảm bảo trang web trung thực.",
   "ask": "Vì sao đăng nhập qua Wi-Fi công cộng cần chú ý ổ khóa HTTPS?",
   "teacher": "Đọc Bước 0 khoảng 4 phút, ví HTTP như bưu thiếp, HTTPS như phong bì dán kín. Lỗi hay gặp là tưởng có ổ khóa là trang chắc chắn tốt, không lừa đảo. Tập đọc tên miền thật kĩ.",
   "next": "Đường truyền đã được khóa; bài cuối chương đi theo ánh sáng trong cáp quang dưới biển."
  },
  "6.10": {
   "open": "Internet qua biển không đi bằng vệ tinh là chính, mà chui trong sợi thủy tinh mảnh hơn sợi tóc nằm dưới đáy đại dương. Ánh sáng chạy trong sợi ấy, nảy qua nảy lại mà không thoát ra ngoài.",
   "svg": {
    "type": "flow",
    "title": "Ánh sáng trong sợi quang",
    "items": [
     "Nguồn sáng|phát xung",
     "Sợi thủy tinh|dẫn sáng",
     "Phản xạ|toàn phần bên trong",
     "Đầu nhận|đổi thành tín hiệu điện"
    ],
    "note": "Đi theo mũi tên: xung sáng mang dữ liệu dọc sợi thủy tinh tới đầu nhận."
   },
   "points": [
    [
     "Sợi quang dẫn ánh sáng",
     "Cáp quang chứa nhiều sợi thủy tinh trong suốt, mỗi sợi mảnh hơn sợi tóc. Dữ liệu được biến thành xung ánh sáng nhấp nháy cực nhanh: sáng là 1, tối là 0. Đầu kia thu xung sáng và dịch ngược thành tín hiệu điện cho máy tính."
    ],
    [
     "Phản xạ toàn phần giữ sáng bên trong",
     "Lõi sợi quang có chiết suất cao hơn lớp vỏ bao quanh. Ánh sáng tới mặt phân cách với góc đủ lớn sẽ phản xạ toàn bộ trở vào lõi, nảy zigzag dọc sợi mà không thoát ra. Góc quá nhỏ, sáng lọt ra ngoài, tín hiệu yếu đi."
    ],
    [
     "Nhanh và chứa được nhiều dữ liệu",
     "Ánh sáng trong thủy tinh đi chậm hơn trong chân không nhưng vẫn cực nhanh, hàng trăm nghìn ki-lô-mét mỗi giây. Nhiều màu sáng khác nhau cùng chạy trong một sợi, mỗi màu một kênh dữ liệu, nên một sợi quang chở được lượng thông tin khổng lồ."
    ],
    [
     "Cáp quang không truyền điện",
     "Khác dây đồng truyền tín hiệu điện, cáp quang truyền ánh sáng nên không bị nhiễu điện từ, không dẫn sét vào nhà. Đổi lại, sợi thủy tinh giòn, uốn gập quá mức sẽ gãy và mất tín hiệu, cần thi công cẩn thận."
    ]
   ],
   "remember": "Cáp quang truyền xung ánh sáng trong sợi thủy tinh nhờ phản xạ toàn phần, nhanh, nhiều kênh và không bị nhiễu điện.",
   "ask": "Vì sao uốn gập cáp quang quá mức làm mất tín hiệu?",
   "teacher": "Đọc Bước 0 khoảng 4 phút, chiếu đèn pin vào dòng nước chảy để lớp thấy sáng bị giữ trong dòng. Lỗi hay gặp là tưởng cáp quang truyền điện như dây đồng nhưng nhanh hơn.",
   "next": "Mạng đã thông suốt; chương sau học tự bảo vệ mình trên mạng ấy."
  },
  "7.1": {
   "open": "Kẻ xấu không ngồi đoán từng mật khẩu bằng tay; chúng dùng máy thử hàng triệu mật khẩu quen thuộc trong vài giây. Mật khẩu ngày sinh hay tên thú cưng của em nằm ngay trong danh sách thử đầu tiên.",
   "svg": {
    "type": "chart",
    "title": "Số tổ hợp theo độ dài mật khẩu (nghìn tỉ)",
    "items": [
     [
      "6 kí tự",
      1
     ],
     [
      "8 kí tự",
      50
     ],
     [
      "12 kí tự",
      900
     ],
     [
      "Cụm 4 từ",
      5000
     ]
    ],
    "note": "Cột cao vọt khi mật khẩu dài ra: thêm kí tự làm số tổ hợp nhân lên rất nhanh."
   },
   "points": [
    [
     "Dài thắng phức tạp ngắn",
     "Mỗi kí tự thêm vào nhân số tổ hợp phải thử lên nhiều lần. Mật khẩu ngắn đầy kí tự lạ vẫn ít tổ hợp hơn một cụm từ dài dễ nhớ. Biểu đồ cho thấy độ dài là yếu tố làm mật khẩu mạnh lên nhanh nhất."
    ],
    [
     "Cụm từ dễ nhớ, khó đoán",
     "Ghép bốn từ không liên quan thành cụm, thêm số và dấu, em được mật khẩu dài mà vẫn nhớ được, chẳng hạn một hình ảnh kì lạ tự nghĩ ra. Tránh tên, ngày sinh, tên trường và dãy số quen thuộc như 123456."
    ],
    [
     "Mỗi tài khoản một mật khẩu",
     "Dùng chung một mật khẩu cho mọi tài khoản, một nơi bị lộ là mọi nơi cùng nguy hiểm. Hãy đặt mật khẩu khác nhau, nhất là thư điện tử và tài khoản học tập, và nhờ người lớn quản lí bằng trình quản lí mật khẩu nếu cần."
    ],
    [
     "Không chia sẻ cho bất kì ai",
     "Mật khẩu chỉ mình em và người lớn trong nhà biết khi cần thiết. Bạn thân, người tự xưng nhân viên hỗ trợ, hay trang web lạ đều không có lí do chính đáng để xin mật khẩu của em qua tin nhắn."
    ]
   ],
   "remember": "Mật khẩu càng dài càng khó đoán; cụm từ dài, riêng cho từng tài khoản và không chia sẻ là lựa chọn an toàn.",
   "ask": "Vì sao mật khẩu chứa ngày sinh của em lại dễ bị đoán?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, cho lớp tự nghĩ cụm từ mật khẩu giả định, không dùng mật khẩu thật. Lỗi hay gặp là tưởng mật khẩu ngắn đầy kí tự lạ là mạnh nhất.",
   "next": "Mật khẩu đã mạnh; bài sau nhận diện thư giả mạo xin chính mật khẩu ấy."
  },
  "7.2": {
   "open": "Ba bức thư tới hộp thư của em: một từ thư viện trường, một báo trúng thưởng điện thoại, một tự xưng ngân hàng giục xác thực gấp. Ít nhất một bức giả mạo tinh vi; em soi dấu hiệu nào trước khi quyết định?",
   "svg": {
    "type": "table",
    "title": "Soi dấu hiệu thư giả",
    "items": [
     [
      "Dấu hiệu",
      "Thư đáng ngờ"
     ],
     [
      "Địa chỉ người gửi",
      "Lệch một kí tự so với thật"
     ],
     [
      "Nội dung",
      "Giục gấp|dọa khóa tài khoản"
     ],
     [
      "Yêu cầu",
      "Bấm liên kết|nhập mật khẩu"
     ]
    ],
    "note": "Đọc cột phải: địa chỉ lạ, giục gấp và xin mật khẩu là ba dấu hiệu đỏ."
   },
   "points": [
    [
     "Thư giả mượn uy tín người khác",
     "Thư lừa đảo giả danh trường học, ngân hàng, hãng chuyển phát, sao chép logo và lời lẽ lịch sự để em tin tưởng. Logo đẹp không chứng minh thư thật; kẻ giả mạo sao chép hình ảnh dễ dàng như em sao chép một bức tranh."
    ],
    [
     "Ba dấu hiệu cần soi",
     "Địa chỉ người gửi lệch một kí tự so với địa chỉ thật. Nội dung giục gấp, dọa khóa tài khoản trong vài giờ để em hoảng mà bấm vội. Liên kết dẫn tới trang lạ xin nhập mật khẩu hoặc thông tin cá nhân."
    ],
    [
     "Thư thật không xin mật khẩu",
     "Trường học, thư viện, ngân hàng thật không bao giờ xin mật khẩu qua liên kết trong thư. Cần đăng nhập, em tự gõ địa chỉ trang chính thức hoặc mở ứng dụng chính thức, không bấm liên kết trong thư lạ."
    ],
    [
     "Nghi ngờ thì dừng và hỏi",
     "Không bấm, không tải tệp đính kèm lạ, không trả lời thư đáng ngờ. Chụp màn hình, báo người lớn hoặc thầy cô, rồi xóa thư. Dừng lại vài phút kiểm chứng rẻ hơn nhiều so với mất tài khoản."
    ]
   ],
   "remember": "Thư giả thường lộ địa chỉ lệch, lời giục gấp và yêu cầu nhập mật khẩu; thư thật không đòi mật khẩu bằng liên kết lạ.",
   "ask": "Thư báo trúng thưởng bất ngờ có dấu hiệu đáng ngờ nào?",
   "teacher": "Đọc Bước 0 khoảng 4 phút, chiếu ba thư mẫu và cho lớp khoanh dấu hiệu giả. Lỗi hay gặp là tin thư có logo đẹp, lời lẽ lịch sự thì chắc chắn thật. Chốt ba dấu hiệu đỏ.",
   "next": "Đã tránh được thư giả; bài sau sao lưu bài làm phòng khi máy hỏng bất ngờ."
  },
  "7.3": {
   "open": "Bài thuyết trình cả tuần của nhóm chỉ nằm trên một chiếc máy duy nhất. Sáng nay máy không khởi động được nữa. Cả tuần công sức có còn cứu được không, tùy vào một thói quen đơn giản từ trước.",
   "svg": {
    "type": "flow",
    "title": "Sao lưu bài làm an toàn",
    "items": [
     "Bài gốc|trên máy",
     "Chép thêm|USB hoặc đám mây",
     "Kiểm tra|bản sao mở được",
     "Cập nhật|đều đặn mỗi tuần"
    ],
    "note": "Đi theo mũi tên: bản sao ở nơi khác và được kiểm tra mới thật sự cứu được em."
   },
   "points": [
    [
     "Sao lưu là giữ thêm bản sao",
     "Sao lưu nghĩa là chép thêm một bản của tệp quan trọng sang nơi khác: USB, ổ ngoài hoặc đám mây. Máy gốc hỏng, mất hay nhiễm mã độc, em vẫn còn bản sao để khôi phục bài làm và tiếp tục công việc."
    ],
    [
     "Một bản duy nhất là rủi ro",
     "Lưu bài trên máy chưa phải an toàn, vì máy có thể hỏng ổ, bị mất cắp, hoặc tệp bị xóa nhầm. Nguyên tắc quen thuộc là giữ ít nhất hai bản sao ở hai nơi khác nhau cho dữ liệu thật quan trọng."
    ],
    [
     "Sao lưu trước khi sự cố xảy ra",
     "Sao lưu chỉ có ích khi làm đều đặn trước lúc hỏng hóc. Sau mỗi buổi làm bài lớn, chép bản mới nhất sang nơi sao lưu. Sao lưu tự động lên đám mây giúp em không phải nhớ, miễn kiểm tra nó vẫn chạy tốt."
    ],
    [
     "Kiểm tra bản sao dùng được",
     "Thỉnh thoảng mở thử tệp sao lưu xem có nguyên vẹn không. Bản sao hỏng mà không biết thì tới lúc cần mới phát hiện đã muộn. Đặt tên tệp kèm ngày tháng giúp phân biệt phiên bản mới nhất khi khôi phục."
    ]
   ],
   "remember": "Sao lưu đều đặn một bản sao ở nơi khác, trước khi sự cố xảy ra, và kiểm tra bản sao mở được mới thật sự an toàn.",
   "ask": "Bài làm quan trọng nhất của em đang được sao lưu ở đâu?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, hỏi lớp ai từng mất bài vì máy hỏng. Lỗi hay gặp là tưởng lưu bài trên máy là đã an toàn; hãy nhấn bản sao phải ở nơi khác.",
   "next": "Bài làm đã có bản sao; bài sau giữ quyền riêng tư và dấu chân số của chính em."
  },
  "7.4": {
   "open": "Em đăng ảnh lớp kèm tên trường và lịch học lên mạng cho bạn bè xem. Bài đăng tưởng nhỏ, nhưng nó để lại dấu vết lâu dài mà em không kiểm soát hết được nữa.",
   "svg": {
    "type": "parts",
    "title": "Dấu chân số của em",
    "items": [
     "Bài đăng|của em",
     "Ảnh và|vị trí",
     "Bình luận|bạn bè",
     "Bản sao|chụp màn hình",
     "Máy chủ|dịch vụ lưu giữ"
    ],
    "note": "Nhìn các nhãn quanh bài đăng: dấu vết lan ra nhiều nơi ngoài trang của em."
   },
   "points": [
    [
     "Dấu chân số là vết em để lại",
     "Mỗi bài đăng, ảnh, bình luận, lượt thích đều để lại dấu chân số: thông tin về em lưu trên máy chủ của các dịch vụ. Dấu chân tốt giúp em được nhớ tới tích cực; dấu chân lộ thông tin riêng tư có thể gây hại lâu dài."
    ],
    [
     "Nghĩ trước khi chia sẻ",
     "Không đăng địa chỉ nhà, lịch trình, số điện thoại, ảnh đồng phục kèm tên trường rõ ràng cho người lạ xem. Cài đặt riêng tư giới hạn người xem, nhưng bạn bè vẫn có thể chụp màn hình và chia sẻ tiếp ra ngoài."
    ],
    [
     "Xóa không có nghĩa biến mất",
     "Xóa bài đăng chỉ gỡ bản trên trang của em. Bản sao trong máy chủ, ảnh chụp màn hình của người khác, bản lưu trữ của công cụ tìm kiếm có thể vẫn còn. Vì vậy quyết định đăng phải cân nhắc ngay từ đầu."
    ],
    [
     "Tôn trọng dấu chân của bạn",
     "Đăng ảnh có mặt bạn bè cần hỏi ý bạn trước. Gắn thẻ vị trí của bạn khi chưa được phép là xâm phạm riêng tư của bạn. Ứng xử số văn minh bắt đầu từ việc tôn trọng thông tin của người khác như của mình."
    ]
   ],
   "remember": "Mọi thứ đăng lên mạng để lại dấu chân số khó xóa sạch; hãy nghĩ kĩ, giữ riêng tư và hỏi ý bạn trước khi đăng.",
   "ask": "Thông tin nào về bản thân em không nên đăng công khai?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, cho lớp phân loại thông tin đăng được và không đăng được. Lỗi hay gặp là tưởng đăng riêng tư thì không ai lấy được thông tin. Nhắc chụp màn hình vẫn lan truyền được.",
   "next": "Dấu chân đã gọn; bài sau ứng xử văn minh với bạn bè trên mạng."
  },
  "7.5": {
   "open": "Trong nhóm lớp, một bạn bị chê bai vì bức vẽ chưa đẹp, vài bạn khác thả biểu tượng cười theo. Trên mạng không nhìn thấy mặt nhau, nhưng lời nói vẫn làm người thật tổn thương thật.",
   "svg": {
    "type": "branch",
    "title": "Thấy bạn bị bắt nạt trên mạng",
    "items": [
     "Bạn bị chê bai|trong nhóm?",
     "Đúng: động viên bạn|báo người lớn",
     "Sai: tiếp tục|trò chuyện vui vẻ"
    ],
    "note": "Nhìn nhánh đúng: đứng về phía bạn và nhờ người lớn can thiệp."
   },
   "points": [
    [
     "Sau màn hình là người thật",
     "Tên tài khoản và ảnh đại diện che đi khuôn mặt, nhưng phía sau vẫn là bạn học có cảm xúc thật. Lời chê bai trên mạng đọc đi đọc lại nhiều lần, còn đau hơn lời nói thoáng qua ngoài sân trường."
    ],
    [
     "Không hùa theo đám đông",
     "Thả biểu tượng cười, chia sẻ bài chê bai, hay im lặng xem đều tiếp tay cho bắt nạt. Em có thể nhắn riêng động viên bạn, không tham gia bình luận xấu, và báo thầy cô hoặc người lớn để can thiệp kịp thời."
    ],
    [
     "Viết như nói trực tiếp",
     "Trước khi gửi tin nhắn, tự hỏi em có nói câu này trước mặt bạn và thầy cô không. Tranh luận về ý tưởng thì được, công kích con người thì không. Giận quá, hãy chờ nguội rồi mới trả lời."
    ],
    [
     "Ẩn danh không phải lá chắn",
     "Tài khoản ẩn danh vẫn để lại dấu vết kĩ thuật, nhà trường và gia đình vẫn tìm được người gửi khi cần. Quan trọng hơn, văn minh là lựa chọn của chính em, không phụ thuộc việc có ai biết mình là ai."
    ]
   ],
   "remember": "Ứng xử trên mạng như ngoài đời: lịch sự, không hùa bắt nạt, đứng cạnh bạn, nhờ người lớn can thiệp khi bạn bị tổn thương.",
   "ask": "Em sẽ nhắn gì để động viên bạn bị chê bai trong nhóm lớp?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, đóng vai tình huống nhóm lớp và thảo luận cách ứng xử. Lỗi hay gặp là nghĩ nói trên mạng không sao vì không ai biết mình là ai.",
   "next": "Đã văn minh trên mạng; bài sau cân bằng thời gian chơi và nghỉ ngơi cho mắt khỏe."
  },
  "7.6": {
   "open": "Chơi trò chơi điện tử không xấu; chơi mất cân bằng mới hại mắt, giấc ngủ và việc học. Một ngày của em có học, chơi, vận động, ngủ; sắp xếp sao cho mọi thứ đều có chỗ?",
   "svg": {
    "type": "chart",
    "title": "Một ngày cân bằng (giờ)",
    "items": [
     [
      "Ngủ",
      9
     ],
     [
      "Học ở trường",
      6
     ],
     [
      "Vận động, chơi ngoài",
      2
     ],
     [
      "Màn hình giải trí",
      1
     ]
    ],
    "note": "So các cột: giấc ngủ chiếm phần lớn nhất, màn hình giải trí chỉ một phần nhỏ."
   },
   "points": [
    [
     "Mắt cần nghỉ khi nhìn gần lâu",
     "Nhìn màn hình gần liên tục làm mắt mỏi, khô và nhức đầu. Quy tắc quen thuộc là sau khoảng hai mươi phút nhìn màn hình, hãy nhìn ra xa khoảng sáu mét trong hai mươi giây để mắt thư giãn, rồi mới quay lại."
    ],
    [
     "Cân bằng học, chơi, ngủ",
     "Học sinh tiểu học cần ngủ đủ chín tới mười giờ, vận động ngoài trời mỗi ngày, và giới hạn màn hình giải trí theo thỏa thuận với gia đình. Chơi quá khuya làm hôm sau mệt, học không vào, dù trò chơi có hay đến đâu."
    ],
    [
     "Chơi điều độ vẫn giỏi",
     "Giỏi trò chơi điện tử đến từ luyện tập có mục tiêu và nghỉ ngơi hợp lí, không phải ngồi lì nhiều giờ. Đặt hẹn giờ trước khi chơi, dừng đúng lúc đã thỏa thuận, là kĩ năng tự quản lí đáng tự hào."
    ],
    [
     "Tư thế và ánh sáng",
     "Ngồi thẳng lưng, màn hình ngang tầm mắt, cách mắt khoảng một sải tay, phòng đủ sáng. Đau cổ, mỏi mắt thường xuyên là tín hiệu cần chỉnh lại tư thế và báo người lớn, không nên cố chịu đựng."
    ]
   ],
   "remember": "Chơi điều độ, nghỉ mắt nhìn xa thường xuyên, vận động và ngủ đủ giúp em khỏe mạnh và học tốt hơn.",
   "ask": "Hôm nay em đã vận động ngoài trời bao lâu?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, cho lớp vẽ biểu đồ một ngày của mình và so với hình mẫu. Lỗi hay gặp là tưởng chơi càng lâu càng giỏi nên không cần nghỉ. Thỏa thuận hẹn giờ chơi cùng lớp.",
   "next": "Thời gian đã cân bằng; bài sau thêm lớp khóa thứ hai bảo vệ tài khoản."
  },
  "7.7": {
   "open": "Kẻ xấu đoán được mật khẩu giả lập của em, nhưng vẫn không vào được tài khoản, vì máy còn đòi một mã ngắn gửi tới thiết bị của chính em. Lớp khóa thứ hai bảo vệ em ngay cả khi mật khẩu bị lộ.",
   "svg": {
    "type": "flow",
    "title": "Đăng nhập hai bước",
    "items": [
     "Nhập mật khẩu|đúng",
     "Máy gửi mã|tới thiết bị của em",
     "Nhập mã|vào trang chính thức",
     "Vào được|tài khoản"
    ],
    "note": "Đi theo mũi tên: biết mật khẩu chưa đủ, còn cần mã trên thiết bị của em."
   },
   "points": [
    [
     "Hai bước là hai loại bằng chứng",
     "Xác thực hai bước yêu cầu hai bằng chứng khác nhau: thứ em biết là mật khẩu, và thứ em giữ là điện thoại hoặc ứng dụng tạo mã. Kẻ xấu lấy được mật khẩu vẫn thiếu thiết bị của em nên bị chặn ở bước thứ hai."
    ],
    [
     "Mã chỉ dùng một lần, ngắn hạn",
     "Mã xác thực thường gồm sáu số, đổi mới sau vài chục giây và chỉ dùng một lần. Mã hết hạn nhanh nên dù bị nhìn thấy cũng ít giá trị. Em chỉ nhập mã vào trang hoặc ứng dụng chính thức đang đăng nhập."
    ],
    [
     "Không ai được xin mã của em",
     "Nhân viên ngân hàng, thầy cô, bạn bè, người tự xưng hỗ trợ kĩ thuật: không ai có lí do chính đáng để xin mã xác thực của em. Ai xin mã, người đó đang cố vào tài khoản của em. Hãy từ chối và báo người lớn ngay."
    ],
    [
     "Bật cho tài khoản quan trọng",
     "Thư điện tử, tài khoản học tập và tài khoản chứa dữ liệu quan trọng nên bật xác thực hai bước cùng người lớn. Lưu mã dự phòng ở nơi an toàn trong nhà, phòng khi mất điện thoại vẫn vào được tài khoản."
    ]
   ],
   "remember": "Xác thực hai bước thêm mã trên thiết bị của em sau mật khẩu; mã ấy không chia sẻ cho bất kì ai, dưới bất kì lí do nào.",
   "ask": "Vì sao mã xác thực đổi mới sau vài chục giây lại an toàn hơn?",
   "teacher": "Đọc Bước 0 khoảng 4 phút, diễn cảnh đăng nhập hai bước bằng thẻ mã giả định. Nhấn mạnh không đọc mã cho người khác; lỗi hay gặp là tưởng có hai bước thì chia sẻ mã vẫn an toàn.",
   "next": "Tài khoản đã hai lớp khóa; bài sau phân biệt các loại phần mềm độc hại."
  },
  "7.8": {
   "open": "Một tệp lạ xuất hiện trên máy lớp học, máy bắt đầu chậm và hiện quảng cáo bất thường. Phần mềm độc hại có nhiều loại, mỗi loại lây lan và gây hại theo cách riêng; nhận diện đúng mới xử lí đúng.",
   "svg": {
    "type": "table",
    "title": "Các loại phần mềm độc hại",
    "items": [
     [
      "Loại",
      "Cách hoạt động"
     ],
     [
      "Virus",
      "Bám vào tệp|lây khi mở tệp"
     ],
     [
      "Sâu máy tính",
      "Tự lan qua mạng|sang máy khác"
     ],
     [
      "Trojan",
      "Giả dạng phần mềm hữu ích"
     ],
     [
      "Mã độc tống tiền",
      "Khóa dữ liệu|đòi tiền chuộc"
     ]
    ],
    "note": "Đọc cột phải: mỗi loại khác nhau ở cách lây lan và gây hại."
   },
   "points": [
    [
     "Virus bám tệp, sâu tự lan",
     "Virus gắn vào tệp hoặc chương trình, lây sang máy khác khi tệp được mở và chia sẻ. Sâu máy tính tự nhân bản và lan qua mạng mà không cần ai mở tệp, nên lây rất nhanh trong mạng lớp học nếu không cách li kịp."
    ],
    [
     "Trojan giả dạng quà tặng",
     "Trojan đội lốt trò chơi điện tử miễn phí, phần mềm bẻ khóa hay tệp đính kèm hấp dẫn. Em tự tay cài nó vào máy, nó mở cửa sau cho kẻ xấu lấy dữ liệu. Nguồn tải không rõ ràng là dấu hiệu cảnh báo đầu tiên."
    ],
    [
     "Mã độc tống tiền khóa dữ liệu",
     "Loại mã độc này mã hóa tệp của nạn nhân rồi đòi tiền để mở khóa. Trả tiền không đảm bảo lấy lại dữ liệu. Bản sao lưu sạch ở nơi khác, như bài trước đã học, là cách khôi phục đáng tin cậy nhất."
    ],
    [
     "Xử lí cùng người lớn",
     "Nghi máy nhiễm mã độc, em ngừng dùng, ngắt mạng nếu được hướng dẫn, báo thầy cô ngay. Phần mềm diệt vi rút cập nhật giúp ngăn chặn nhiều loại, nhưng không phải lá chắn tuyệt đối; thói quen cẩn trọng vẫn quan trọng nhất."
    ]
   ],
   "remember": "Virus bám tệp, sâu tự lan qua mạng, trojan giả dạng phần mềm tốt, mã độc tống tiền khóa dữ liệu; nghi ngờ hãy báo người lớn.",
   "ask": "Tệp đính kèm lạ trong thư nên xử lí thế nào cho an toàn?",
   "teacher": "Đọc Bước 0 khoảng 4 phút, cho lớp ghép thẻ loại mã độc với cách hoạt động trong bảng. Lỗi hay gặp là tưởng có phần mềm diệt vi rút là không bao giờ nhiễm mã độc.",
   "next": "Đã nhận diện mã độc; bài sau kiểm chứng tin giả lan truyền trong nhóm lớp."
  },
  "7.9": {
   "open": "Một tin giật gân lan khắp nhóm lớp: trường sắp cho nghỉ học cả tuần vì lí do lạ. Nhiều bạn chia sẻ tiếp trong vài phút. Trước khi bấm chia sẻ, em kiểm chứng tin ấy bằng cách nào?",
   "svg": {
    "type": "steps",
    "title": "Kiểm chứng một tin tức",
    "items": [
     "Dừng lại|đừng chia sẻ vội",
     "Xem nguồn gốc|ai đăng, khi nào",
     "Đối chiếu|nguồn độc lập khác",
     "Quyết định|chia sẻ hay dừng"
    ],
    "note": "Đọc từ trên xuống: dừng lại là bước đầu tiên trước mọi tin gây sốc."
   },
   "points": [
    [
     "Tin giả đánh vào cảm xúc",
     "Tin giả thường gây sốc, giận dữ hoặc quá vui, thúc em chia sẻ ngay trước khi kịp nghĩ. Cảm xúc mạnh chính là tín hiệu cảnh báo: càng muốn bấm chia sẻ ngay, càng cần dừng lại kiểm chứng trước."
    ],
    [
     "Soi nguồn gốc và ngày tháng",
     "Ai đăng tin này, trang có uy tín không, tin đăng khi nào, ảnh kèm theo có thật sự chụp sự kiện ấy không? Ảnh cũ gắn tin mới là chiêu lừa phổ biến. Tin không ghi nguồn rõ đáng ngờ hơn tin có tác giả, ngày tháng cụ thể."
    ],
    [
     "Đối chiếu nguồn độc lập",
     "Tìm cùng thông tin trên báo chính thống, trang của trường hoặc cơ quan liên quan. Nếu chỉ một trang lạ đăng mà nơi uy tín không nhắc gì, khả năng tin giả rất cao. Nhiều lượt chia sẻ không làm tin thành đúng."
    ],
    [
     "Dừng lan truyền tin chưa rõ",
     "Chưa kiểm chứng được thì không chia sẻ, và nhẹ nhàng nhắc bạn bè kiểm tra nguồn. Em trở thành điểm dừng của tin giả thay vì mắt xích lan truyền. Khi tin liên quan an toàn trường học, hỏi thầy cô là cách nhanh và chắc nhất."
    ]
   ],
   "remember": "Gặp tin gây sốc, hãy dừng lại, soi nguồn gốc, đối chiếu nguồn độc lập rồi mới quyết định chia sẻ hay không.",
   "ask": "Tin nào gần đây làm em muốn chia sẻ ngay lập tức?",
   "teacher": "Đọc Bước 0 khoảng 4 phút, chấm điểm kiểm chứng một tin mẫu theo bốn bước. Lỗi hay gặp là tưởng tin nhiều lượt chia sẻ thì chắc chắn đúng. Nhấn dừng lại trước khi chia sẻ bất kì tin gây sốc nào.",
   "next": "Tin tức đã được kiểm chứng; bài cuối chương rà soát quyền truy cập của ứng dụng."
  },
  "7.10": {
   "open": "Ứng dụng đèn pin xin quyền danh bạ và vị trí, trong khi việc của nó chỉ là bật đèn sáng. Bật tắt từng quyền và xem điểm rủi ro thay đổi, em sẽ thấy cấp quyền tối thiểu quan trọng thế nào.",
   "svg": {
    "type": "compare",
    "title": "Quyền của ứng dụng đèn pin",
    "items": [
     [
      "Thật cần",
      "Đèn flash của máy"
     ],
     [
      "Không cần",
      "Danh bạ bạn bè",
      "Vị trí của em"
     ]
    ],
    "note": "So hai cột: đèn pin chỉ cần đèn flash, danh bạ và vị trí là thừa."
   },
   "points": [
    [
     "Mỗi quyền mở một cánh cửa",
     "Quyền truy cập cho ứng dụng chạm vào một phần dữ liệu hoặc thiết bị: máy ảnh, micrô, vị trí, danh bạ, tệp. Mỗi quyền cấp thêm là một cánh cửa mở thêm; ứng dụng nhiều quyền thừa có thể thu thập dữ liệu vượt xa chức năng của nó."
    ],
    [
     "Đèn pin chỉ cần đèn",
     "Ứng dụng đèn pin thật sự chỉ cần quyền dùng đèn flash. Danh bạ và vị trí không giúp đèn sáng hơn chút nào, nhưng giúp nhà phát triển biết em là ai, bạn bè gồm những ai, em đang ở đâu. Đó là dữ liệu cá nhân đáng giá."
    ],
    [
     "Điểm rủi ro tăng theo quyền thừa",
     "Cấp càng nhiều quyền nhạy cảm, điểm rủi ro càng cao, nhất là với ứng dụng ít tên tuổi. Trước khi cài, đọc danh sách quyền ứng dụng xin; thấy quyền không liên quan chức năng, hãy chọn ứng dụng khác minh bạch hơn."
    ],
    [
     "Rà soát định kì cùng người lớn",
     "Vào cài đặt xem ứng dụng nào đang giữ quyền gì, thu hồi quyền thừa, gỡ ứng dụng lâu không dùng. Thói quen rà soát vài tháng một lần giữ máy gọn, an toàn và tôn trọng quyền riêng tư của cả bạn bè trong danh bạ."
    ]
   ],
   "remember": "Cấp quyền tối thiểu cho ứng dụng: đèn pin chỉ cần đèn flash, quyền thừa như danh bạ, vị trí chỉ tăng rủi ro.",
   "ask": "Ứng dụng chụp ảnh xin quyền vị trí, em cân nhắc điều gì?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, bật tắt quyền trên mô phỏng và xem điểm rủi ro đổi. Lỗi hay gặp là bấm đồng ý mọi quyền cho nhanh mà không đọc. Tập đọc danh sách quyền trước khi cài ứng dụng.",
   "next": "An toàn số đã vững; chương sau gặp trí tuệ nhân tạo học từ dữ liệu của con người."
  },
  "8.1": {
   "open": "Máy phân biệt được ảnh táo và cam mà không ai viết sẵn quy tắc quả tròn màu đỏ là táo. Thay vào đó, máy xem hàng nghìn ảnh mẫu đã ghi nhãn, rồi tự tìm ra quy luật phân biệt hai loại quả.",
   "svg": {
    "type": "flow",
    "title": "Máy học phân biệt trái cây",
    "items": [
     "Ảnh táo, cam|có ghi nhãn",
     "Máy tìm|điểm khác nhau",
     "Quy luật|tự rút ra",
     "Ảnh mới|máy đoán loại"
    ],
    "note": "Đi theo mũi tên: nhãn mẫu dạy máy, ảnh mới là bài kiểm tra của máy."
   },
   "points": [
    [
     "Học từ ví dụ thay vì quy tắc viết sẵn",
     "Lập trình truyền thống viết quy tắc từng trường hợp: nếu thế này thì làm thế kia. Học máy thì khác: con người đưa nhiều ví dụ mẫu kèm đáp án đúng, máy tự tìm quy luật chung ẩn trong các ví dụ ấy."
    ],
    [
     "Nhãn là đáp án dạy máy",
     "Mỗi ảnh mẫu kèm nhãn táo hoặc cam do con người gán. Máy so sánh hàng nghìn ảnh, nhận ra táo thường có cuống lõm, màu đỏ hoặc xanh, hình hơi dẹt; cam tròn đều, vỏ sần, màu cam. Quy luật nằm trong con số, không nằm trong lời văn."
    ],
    [
     "Đoán ảnh chưa từng thấy",
     "Học xong, gặp ảnh quả mới, máy áp quy luật đã rút ra để đoán loại quả kèm mức tin cậy. Đoán đúng nhiều ảnh mới chứng tỏ máy học được quy luật thật, không chỉ nhớ thuộc lòng ảnh mẫu."
    ],
    [
     "Máy không hiểu như người",
     "Máy không biết vị chua ngọt của cam, không thích ăn táo. Nó chỉ xử lí mẫu số liệu trong điểm ảnh. Nói máy hiểu trái cây như người là cách nói tắt; chính xác hơn, máy tìm quy luật thống kê trong dữ liệu."
    ]
   ],
   "remember": "AI học bằng cách tìm quy luật trong nhiều ví dụ mẫu có nhãn, rồi áp quy luật ấy đoán trường hợp mới chưa từng thấy.",
   "ask": "Muốn dạy máy phân biệt lá bàng và lá phượng, em cần chuẩn bị gì?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, cho lớp kể dấu hiệu phân biệt táo cam rồi hỏi máy học dấu hiệu ấy từ đâu. Lỗi hay gặp là tưởng AI hiểu con vật, trái cây như con người hiểu.",
   "next": "Máy đã học từ ví dụ; bài sau huấn luyện mô hình và sửa khi nó đoán sai."
  },
  "8.2": {
   "open": "Huấn luyện AI giống dạy một học trò chăm chỉ nhưng chỉ biết đúng những gì được dạy. Dữ liệu dạy tốt, trò tiến bộ nhanh; dữ liệu dạy sai, trò học sai một cách rất tự tin.",
   "svg": {
    "type": "cycle",
    "title": "Vòng huấn luyện mô hình",
    "items": [
     "Cho xem|dữ liệu có nhãn",
     "Máy đoán|và so đáp án",
     "Điều chỉnh|quy luật bên trong",
     "Kiểm tra|bằng dữ liệu mới"
    ],
    "note": "Đi vòng quanh: đoán, so đáp án, điều chỉnh, lặp lại nhiều vòng."
   },
   "points": [
    [
     "Dữ liệu có nhãn là bài giảng",
     "Huấn luyện bắt đầu bằng tập dữ liệu mẫu đã gán nhãn đúng: ảnh kèm tên vật, câu nói kèm chữ viết. Chất lượng nhãn quyết định chất lượng bài học; nhãn gán ẩu, sai lẫn lộn sẽ dạy máy quy luật méo mó."
    ],
    [
     "Đoán, so đáp án, điều chỉnh",
     "Máy đoán nhãn cho từng mẫu, so với đáp án đúng, rồi điều chỉnh các con số bên trong mô hình để lần sau đoán gần đúng hơn. Quá trình lặp hàng nghìn vòng trên lượng dữ liệu lớn, máy tính mạnh thực hiện việc này."
    ],
    [
     "Kiểm tra bằng dữ liệu chưa học",
     "Sau huấn luyện, mô hình được kiểm tra trên dữ liệu mới chưa từng thấy. Điểm kiểm tra mới phản ánh khả năng thật; điểm trên dữ liệu đã học thuộc chỉ cho thấy máy nhớ bài, không chứng minh máy hiểu quy luật."
    ],
    [
     "Nhiều vòng không cứu dữ liệu sai",
     "Luyện thêm vòng trên dữ liệu gán nhãn sai chỉ làm máy thuộc quy luật sai kĩ hơn, đoán sai tự tin hơn. Muốn mô hình tốt, hãy sửa dữ liệu trước: nhãn đúng, mẫu đa dạng, đủ các trường hợp khó."
    ]
   ],
   "remember": "Huấn luyện là cho máy xem dữ liệu có nhãn, đoán, so đáp án, điều chỉnh dần; dữ liệu sai dạy máy quy luật sai.",
   "ask": "Vì sao phải kiểm tra mô hình bằng dữ liệu nó chưa từng thấy?",
   "teacher": "Đọc Bước 0 khoảng 4 phút, cho lớp gán nhãn vài ảnh mẫu rồi cố tình gán sai một ảnh xem mô hình học lệch ra sao. Lỗi hay gặp là tưởng luyện càng nhiều vòng càng đúng bất kể dữ liệu.",
   "next": "Mô hình đã được huấn luyện; bài sau dùng nó nhận diện hình ảnh và tiếng nói."
  },
  "8.3": {
   "open": "Trợ lí ảo nghe nhầm tên em thành một từ lạ, máy ảnh nhận diện chiếc ghế thành con vật. AI nhận diện giỏi trong điều kiện tốt, nhưng tín hiệu nhiễu là thủ phạm làm nó đoán sai.",
   "svg": {
    "type": "parts",
    "title": "AI nhận diện quanh em",
    "items": [
     "Mô hình nhận diện",
     "Ảnh|vật, chữ viết",
     "Tiếng nói|thành chữ",
     "Khuôn mặt|mở khóa máy",
     "Nhiễu|gây đoán sai"
    ],
    "note": "Nhìn các nhãn quanh mô hình: hình ảnh và tiếng nói đều thành dữ liệu để đoán."
   },
   "points": [
    [
     "Nhận diện là đoán từ tín hiệu",
     "AI nhận diện hình ảnh phân tích điểm ảnh để đoán vật, chữ viết hay khuôn mặt. AI nhận diện tiếng nói phân tích sóng âm để đoán từ ngữ. Cả hai đều áp quy luật học từ dữ liệu mẫu lên tín hiệu mới thu được."
    ],
    [
     "Nhiễu làm tín hiệu méo mó",
     "Tiếng ồn xung quanh che giọng nói, ảnh tối, mờ, che khuất một phần làm điểm ảnh khác xa mẫu đã học. Tín hiệu càng méo, mô hình càng đoán sai. Nói rõ, gần micrô, chụp đủ sáng giúp AI nghe nhìn chính xác hơn nhiều."
    ],
    [
     "Ứng dụng quanh lớp học",
     "Máy ảnh điện thoại nhận diện khuôn mặt để lấy nét, ứng dụng dịch chữ trên biển hiệu, trợ lí ảo ghi chép lời thầy giảng thành văn bản. Mỗi ứng dụng là một mô hình chuyên biệt, học từ dữ liệu riêng của nhiệm vụ ấy."
    ],
    [
     "Nhận diện không hoàn hảo như người",
     "Con người dùng ngữ cảnh để đoán ý: nghe thiếu một từ vẫn hiểu cả câu. AI dựa chủ yếu vào mẫu tín hiệu, nên dễ sai ở trường hợp lạ. Kết quả nhận diện quan trọng luôn cần người xem lại và sửa."
    ]
   ],
   "remember": "AI nhận diện hình và tiếng bằng quy luật học từ mẫu; nhiễu, tối, mờ làm tín hiệu méo và mô hình đoán sai nhiều hơn.",
   "ask": "Điều gì giúp trợ lí ảo nghe đúng tên em hơn?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, cho lớp nói một câu trong tiếng ồn giả lập rồi so kết quả nhận diện. Lỗi hay gặp là tưởng AI nghe nhìn hoàn hảo như người. Nhấn vai trò của nhiễu tín hiệu.",
   "next": "Nhận diện có lúc sai; bài sau tìm hiểu vì sao AI tự tin mà vẫn sai."
  },
  "8.4": {
   "open": "AI trả lời một câu hỏi lịch sử rất trôi chảy, còn kèm tên sách tham khảo trông rất uy tín. Kiểm tra lại, cuốn sách ấy không hề tồn tại. AI vừa bịa ra một nguồn nghe như thật.",
   "svg": {
    "type": "branch",
    "title": "Khi AI đưa thông tin quan trọng",
    "items": [
     "Thông tin có|quan trọng không?",
     "Có: kiểm chứng|nguồn uy tín khác",
     "Không: tham khảo|vẫn nên cẩn thận"
    ],
    "note": "Nhìn nhánh có: thông tin quan trọng luôn cần kiểm chứng độc lập."
   },
   "points": [
    [
     "AI đoán theo xác suất",
     "AI tạo câu trả lời bằng cách dự đoán từ ngữ hợp lí nhất theo quy luật đã học, không tra cứu sự thật như thư viện. Câu văn trôi chảy chỉ chứng tỏ quy luật ngôn ngữ tốt, không chứng tỏ nội dung đúng sự thật."
    ],
    [
     "Bịa nguồn là lỗi quen thuộc",
     "Khi thiếu dữ liệu, mô hình có thể ghép tên tác giả thật với tựa sách không tồn tại, tạo nguồn giả nghe rất thuyết phục. Hiện tượng này gọi là ảo giác của AI, xảy ra cả với số liệu, ngày tháng và trích dẫn."
    ],
    [
     "Kiểm chứng bằng nguồn độc lập",
     "Thông tin quan trọng như bài học, sức khỏe, lịch sử cần đối chiếu sách giáo khoa, trang chính thống hoặc hỏi thầy cô. Nếu AI và nguồn uy tín mâu thuẫn, tin nguồn uy tín và ghi nhận AI đã sai ở điểm nào."
    ],
    [
     "Dùng AI như bạn gợi ý",
     "AI giỏi gợi ý ý tưởng, dàn ý, cách diễn đạt khác. Quyết định cuối cùng về đúng sai thuộc về em và người lớn. Thói quen kiểm chứng biến AI thành trợ lí hữu ích thay vì nguồn tin mù quáng."
    ]
   ],
   "remember": "AI đoán câu chữ theo xác suất nên có thể sai và bịa nguồn dù nói tự tin; thông tin quan trọng phải kiểm chứng độc lập.",
   "ask": "Em kiểm chứng một đáp án của AI bằng cách nào?",
   "teacher": "Đọc Bước 0 khoảng 4 phút, cho lớp kiểm tra một trích dẫn mẫu của AI bằng sách giáo khoa. Lỗi hay gặp là tưởng AI nói tự tin thì chắc chắn đúng. Tập đối chiếu sách giáo khoa ngay tại lớp.",
   "next": "AI có thể sai; bài sau hỏi ai chịu trách nhiệm khi hậu quả xảy ra."
  },
  "8.5": {
   "open": "AI gợi ý một quyết định, con người làm theo và hậu quả xấu xảy ra. AI không có lương tâm, không ra tòa, không xin lỗi được. Vậy ai chịu trách nhiệm về quyết định ấy?",
   "svg": {
    "type": "parts",
    "title": "Con người quanh hệ thống AI",
    "items": [
     "Con người|chịu trách nhiệm",
     "Chọn dữ liệu|huấn luyện",
     "Quyết định|cách dùng AI",
     "Kiểm tra|kết quả cuối",
     "Sửa thiên kiến|trong dữ liệu"
    ],
    "note": "Nhìn các nhãn: mọi khâu quan trọng đều do con người lựa chọn và kiểm tra."
   },
   "points": [
    [
     "AI là công cụ, không phải chủ thể",
     "AI là phần mềm do con người viết, huấn luyện bằng dữ liệu con người chọn, chạy theo mục tiêu con người đặt. Nó không có ý chí, cảm xúc hay trách nhiệm đạo đức như một con người thật."
    ],
    [
     "Người dùng quyết định cuối cùng",
     "Bác sĩ dùng AI gợi ý chẩn đoán vẫn là người quyết định điều trị. Thầy cô dùng AI soạn đề vẫn kiểm tra đáp án trước khi phát cho lớp. Ai ra quyết định cuối cùng, người ấy chịu trách nhiệm về hậu quả."
    ],
    [
     "Công bằng cũng do con người lo",
     "Dữ liệu huấn luyện lệch có thể làm AI đối xử không công bằng với một nhóm người. Con người phải kiểm tra thiên kiến, sửa dữ liệu, đặt quy định sử dụng an toàn, thay vì đổ lỗi cho máy khi sự việc xảy ra."
    ],
    [
     "Quy tắc cho học sinh",
     "Dùng AI làm bài, em vẫn chịu trách nhiệm về bài nộp mang tên mình. Ghi rõ phần nào có AI hỗ trợ khi thầy cô yêu cầu, kiểm chứng nội dung, và không dùng AI vào việc gây hại cho bạn bè hay vi phạm nội quy."
    ]
   ],
   "remember": "Con người chọn dữ liệu, cách dùng và quyết định cuối cùng, nên con người chịu trách nhiệm về kết quả do AI hỗ trợ tạo ra.",
   "ask": "AI gợi ý đáp án sai trong bài kiểm tra, ai chịu trách nhiệm?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, thảo luận tình huống bác sĩ và thầy cô dùng AI. Lỗi hay gặp là nghĩ lỗi do AI nên người dùng vô can; hãy nhấn quyết định cuối cùng thuộc về người.",
   "next": "Trách nhiệm đã rõ; bài sau dùng AI trong lớp học sao cho học thật."
  },
  "8.6": {
   "open": "Nhờ AI làm hộ toàn bộ bài tập, bài nộp đẹp mà đầu em trống rỗng. Cũng là AI ấy, cách nhờ khác đi lại giúp em hiểu bài sâu hơn. Cách dùng quyết định tất cả.",
   "svg": {
    "type": "compare",
    "title": "Hai cách dùng AI học tập",
    "items": [
     [
      "Học thật",
      "Nhờ gợi ý từng bước",
      "Tự làm, kiểm chứng, sửa"
     ],
     [
      "Chép nguyên bài",
      "Dán đáp án của AI",
      "Không hiểu, dễ sai theo"
     ]
    ],
    "note": "So hai cột: một bên em vẫn là người học, một bên em chỉ là người chép."
   },
   "points": [
    [
     "Nhờ gợi ý thay vì nhờ đáp án",
     "Thay vì xin đáp án cuối, hãy nhờ AI gợi ý bước đầu, giải thích khái niệm khó, cho ví dụ tương tự. Em tự làm bước tiếp theo, bí ở đâu hỏi tiếp ở đó. Não em vẫn vận động, kiến thức mới ở lại lâu."
    ],
    [
     "Kiểm chứng rồi mới tin",
     "Đáp án và lời giải của AI có thể sai như bài trước đã thấy. Đối chiếu sách giáo khoa, tự tính lại, hỏi thầy cô khi mâu thuẫn. Việc kiểm chứng không chỉ tránh sai, nó còn dạy em tư duy phản biện."
    ],
    [
     "Trung thực với thầy cô",
     "Khi bài tập yêu cầu tự làm, chép nguyên bài AI là không trung thực, giống chép bài bạn. Khi được phép dùng AI hỗ trợ, ghi rõ em đã dùng vào phần nào. Trung thực giúp thầy cô đánh giá đúng sức học của em."
    ],
    [
     "AI không thay việc học",
     "Có AI không có nghĩa khỏi cần học. Người không có kiến thức nền sẽ không biết AI sai ở đâu, không đặt được câu hỏi hay. Học chắc kiến thức cơ bản chính là cách dùng AI giỏi hơn trong tương lai."
    ]
   ],
   "remember": "Dùng AI để gợi ý, tự làm, kiểm chứng và sửa giúp em học thật; chép nguyên bài vừa không hiểu vừa không trung thực.",
   "ask": "Câu hỏi nhờ AI gợi ý bài toán nên hỏi thế nào cho tốt?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, cho lớp viết lại một câu nhờ AI từ xin đáp án thành xin gợi ý. Lỗi hay gặp là tưởng có AI thì không cần học nữa. Nhấn kiến thức nền giúp phát hiện AI sai.",
   "next": "Đã dùng AI đúng cách; bài sau xem AI tạo chữ bằng dự đoán từ tiếp theo ra sao."
  },
  "8.7": {
   "open": "Sau cụm từ Con mèo đang, AI cân nhắc các từ ngủ, ăn, chạy, kêu với khả năng khác nhau, rồi chọn một từ và tiếp tục. Cả đoạn văn dài được dệt nên từ những lần đoán từ tiếp theo như vậy.",
   "svg": {
    "type": "chart",
    "title": "Khả năng từ tiếp theo (%)",
    "items": [
     [
      "ngủ",
      45
     ],
     [
      "ăn",
      25
     ],
     [
      "chạy",
      18
     ],
     [
      "kêu",
      12
     ]
    ],
    "note": "Cột cao nhất là từ AI thấy hợp lí nhất, nhưng các từ khác vẫn có khả năng được chọn."
   },
   "points": [
    [
     "Dự đoán đơn vị tiếp theo",
     "AI tạo chữ chia văn bản thành các đơn vị nhỏ, thường là mẩu từ. Dựa vào ngữ cảnh phía trước, mô hình tính khả năng của từng đơn vị tiếp theo, chọn một đơn vị, rồi lặp lại quá trình cho tới khi đủ đoạn văn."
    ],
    [
     "Xác suất tạo sự đa dạng",
     "Biểu đồ cho thấy sau Con mèo đang, từ ngủ khả năng 45 phần trăm, ăn 25, chạy 18, kêu 12. Chọn luôn từ cao nhất cho văn bản nhàm chán; thỉnh thoảng chọn từ thấp hơn tạo câu đa dạng, đôi khi bất ngờ và sai lệch."
    ],
    [
     "Trôi chảy không đồng nghĩa đúng",
     "Mô hình học quy luật ngôn ngữ từ lượng văn bản khổng lồ, nên câu viết ra mượt mà, đúng ngữ pháp. Nhưng nó không kiểm tra sự thật trong lúc viết, nên nội dung có thể sai, bịa số liệu, bịa nguồn như đã thấy."
    ],
    [
     "Không phải tra đáp án có sẵn",
     "AI không mở một kho đáp án rồi chép nguyên câu trả lời. Nó dựng câu mới từng đơn vị một theo xác suất. Vì vậy cùng một câu hỏi, hỏi hai lần có thể nhận hai câu trả lời diễn đạt khác nhau."
    ]
   ],
   "remember": "AI tạo chữ dự đoán đơn vị tiếp theo theo xác suất từ ngữ cảnh; câu trôi chảy vẫn có thể sai và cần kiểm chứng.",
   "ask": "Sau cụm Trời hôm nay rất, từ nào có khả năng cao nhất?",
   "teacher": "Đọc Bước 0 khoảng 4 phút, cho lớp đoán từ tiếp theo của một câu dở dang và so với biểu đồ. Lỗi hay gặp là tưởng AI tra một đáp án có sẵn rồi chép ra.",
   "next": "Dự đoán từ đã rõ; bài sau mở một nơ-ron nhân tạo xem nó tính toán thế nào."
  },
  "8.8": {
   "open": "Một nơ-ron nhân tạo nhận vài tín hiệu đầu vào, nhân mỗi tín hiệu với một trọng số, cộng lại rồi quyết định bật hay tắt. Kéo trọng số thay đổi, quyết định của nó cũng thay đổi theo.",
   "svg": {
    "type": "table",
    "title": "Tính đầu ra một nơ-ron",
    "items": [
     [
      "Đầu vào",
      "Trọng số",
      "Tích"
     ],
     [
      "1",
      "2",
      "2"
     ],
     [
      "0",
      "3",
      "0"
     ],
     [
      "1",
      "-1",
      "-1"
     ],
     [
      "Tổng cộng độ lệch 0",
      "",
      "1"
     ]
    ],
    "note": "Nhân từng hàng rồi cộng cột tích: tổng dương nên nơ-ron bật, đầu ra 1."
   },
   "points": [
    [
     "Nơ-ron nhân tạo là phép tính nhỏ",
     "Nơ-ron nhân tạo không phải tế bào thần kinh thật thu nhỏ; nó là một phép tính trong chương trình. Nó nhận các số đầu vào, nhân với trọng số tương ứng, cộng thêm độ lệch, rồi so tổng với ngưỡng để cho đầu ra."
    ],
    [
     "Trọng số đo mức quan trọng",
     "Trọng số lớn nghĩa là đầu vào ấy ảnh hưởng mạnh tới quyết định; trọng số âm nghĩa là đầu vào ấy kéo quyết định về phía tắt. Trong bảng, đầu vào thứ nhất đóng góp 2, đầu vào thứ ba đóng góp âm 1, tổng cuối cùng bằng 1."
    ],
    [
     "Ngưỡng quyết định bật tắt",
     "Trong mô hình đơn giản này, tổng dương thì nơ-ron bật, đầu ra 1; tổng âm hoặc bằng không thì tắt, đầu ra 0. Huấn luyện mô hình chính là điều chỉnh hàng triệu trọng số như vậy để đầu ra ngày càng đúng."
    ],
    [
     "Ghép nhiều nơ-ron thành mạng",
     "Hàng nghìn nơ-ron xếp thành lớp, đầu ra lớp này làm đầu vào lớp sau, tạo mạng nơ-ron sâu. Mạng lớn nhận diện được ảnh, tiếng nói, ngôn ngữ, dù mỗi nơ-ron riêng lẻ chỉ làm phép nhân cộng đơn giản."
    ]
   ],
   "remember": "Nơ-ron nhân tạo nhân đầu vào với trọng số, cộng độ lệch, so với ngưỡng để bật hoặc tắt; huấn luyện là chỉnh các trọng số ấy.",
   "ask": "Đổi trọng số đầu vào thứ ba thành -5, nơ-ron trong bảng còn bật không?",
   "teacher": "Đọc Bước 0 khoảng 5 phút, tính bảng trên bảng đen từng hàng. Đây là phần mở rộng: lớp 3 chỉ cần ý trọng số đo mức quan trọng, phép tính dành cho anh chị lớn.",
   "next": "Một nơ-ron đã rõ; bài sau xem AI tạo hình từ màn nhiễu hạt từng bước."
  },
  "8.9": {
   "open": "Bắt đầu từ màn hình nhiễu hạt như ti vi mất sóng, AI gọt dần từng bước theo câu gợi ý chữ, cuối cùng hiện ra một bức hình hoàn chỉnh. Hình ấy chưa từng được chụp bởi máy ảnh nào.",
   "svg": {
    "type": "steps",
    "title": "AI tạo hình từ nhiễu",
    "items": [
     "Màn nhiễu|ngẫu nhiên",
     "Khử nhiễu|từng bước nhỏ",
     "Hình dần rõ|theo gợi ý chữ",
     "Bức hình|hoàn chỉnh"
    ],
    "note": "Đọc từ trên xuống: hình hiện dần qua nhiều bước khử nhiễu, không có sẵn từ đầu."
   },
   "points": [
    [
     "Khử nhiễu là đi ngược quá trình làm mờ",
     "Mô hình được huấn luyện bằng cách xem ảnh thật bị thêm nhiễu dần tới khi thành hạt ngẫu nhiên, rồi học cách khử nhiễu ngược lại. Khi tạo hình, nó bắt đầu từ nhiễu thuần túy và gọt bỏ nhiễu từng bước nhỏ."
    ],
    [
     "Câu gợi ý dẫn hướng hình",
     "Câu gợi ý chữ, gọi là prompt, cho mô hình biết hình cần hướng tới: mèo cam đội mũ, lớp học dưới gốc phượng. Mỗi bước khử nhiễu, mô hình chỉnh hình gần hơn với mô tả, như họa sĩ phác thảo rồi tô chi tiết dần."
    ],
    [
     "Hạt giống khác, hình khác",
     "Điểm nhiễu ban đầu gọi là hạt giống. Cùng câu gợi ý, đổi hạt giống cho bức hình khác nhau về bố cục, màu sắc, chi tiết. AI không sao chép nguyên một ảnh có sẵn trong kho; nó dựng hình mới từ mẫu đã học."
    ],
    [
     "Hình tạo ra không phải ảnh chụp thật",
     "Hình AI tạo có thể giống ảnh chụp tới mức khó phân biệt, nhưng cảnh trong hình có thể chưa từng tồn tại. Dùng hình AI cần ghi rõ nguồn gốc, không dùng để giả mạo sự kiện, người thật hay bằng chứng."
    ]
   ],
   "remember": "AI tạo hình bằng cách khử nhiễu từng bước theo câu gợi ý, dựng hình mới từ mẫu đã học chứ không phải ảnh chụp thật.",
   "ask": "Cùng một câu gợi ý, vì sao AI tạo ra nhiều hình khác nhau?",
   "teacher": "Đọc Bước 0 khoảng 4 phút, chiếu chuỗi hình từ nhiễu tới rõ nét. Lỗi hay gặp là tưởng AI sao chép nguyên một bức ảnh có sẵn trong kho. Nhấn hình dựng mới từ mẫu đã học, không phải ảnh chụp.",
   "next": "Hình tạo ra đã rõ nguồn gốc; bài cuối chương xét thiên kiến khi dữ liệu huấn luyện lệch."
  },
  "8.10": {
   "open": "AI nhận diện khuôn mặt học chủ yếu từ ảnh của một nhóm người, nó nhận diện nhóm ấy rất đúng, nhưng sai nhiều với nhóm còn lại. Máy không cố ý thiên vị; dữ liệu dạy nó đã lệch từ đầu.",
   "svg": {
    "type": "chart",
    "title": "Độ đúng nhận diện theo nhóm (%)",
    "items": [
     [
      "Nhóm nhiều dữ liệu",
      96
     ],
     [
      "Nhóm ít dữ liệu",
      72
     ]
    ],
    "note": "Hai cột chênh lệch rõ: nhóm ít xuất hiện trong dữ liệu bị nhận diện kém hơn."
   },
   "points": [
    [
     "Thiên kiến đến từ dữ liệu lệch",
     "Thiên kiến trong AI là sự đối xử không đều giữa các nhóm, thường bắt nguồn từ dữ liệu huấn luyện thiếu cân bằng. Mô hình học kĩ đặc điểm nhóm đông, học sơ sài nhóm ít mẫu, nên độ đúng hai nhóm chênh lệch như biểu đồ."
    ],
    [
     "Ví dụ giọng nói vùng miền",
     "AI nhận diện tiếng nói huấn luyện chủ yếu bằng giọng một vùng sẽ nghe kém giọng vùng khác, dù người nói rất rõ. Bổ sung dữ liệu giọng đa dạng các vùng giúp mô hình công bằng và hữu ích cho mọi người dùng."
    ],
    [
     "Máy không tự công bằng",
     "AI là máy tìm quy luật trong dữ liệu được cho; dữ liệu lệch thì quy luật lệch theo. Không có phép màu nào làm mô hình tự công bằng nếu con người không kiểm tra độ đúng theo từng nhóm và sửa dữ liệu."
    ],
    [
     "Trách nhiệm kiểm tra thuộc về người",
     "Trước khi dùng AI vào việc quan trọng như tuyển chọn, chấm điểm, con người phải đo độ đúng trên từng nhóm người dùng, công khai kết quả và sửa thiên kiến. Học sinh dùng AI cũng nên hỏi: mô hình này học từ dữ liệu của ai?"
    ]
   ],
   "remember": "Dữ liệu huấn luyện lệch nhóm làm AI đúng với nhóm đông, sai nhiều với nhóm ít mẫu; con người phải kiểm tra và sửa thiên kiến.",
   "ask": "Dữ liệu huấn luyện cân bằng giúp AI công bằng hơn thế nào?",
   "teacher": "Đọc Bước 0 khoảng 4 phút, so hai cột độ đúng và hỏi lớp nguyên nhân chênh lệch. Lỗi hay gặp là tưởng AI là máy nên luôn công bằng, không thiên vị ai. Hỏi lớp dữ liệu của ai đang thiếu.",
   "next": "AI đã rõ cả sức mạnh lẫn giới hạn; chương sau ghép mọi miền vào phòng thí nghiệm."
  },
  "9.1": {
   "open": "Lắp đủ linh kiện lớn mà quên một sợi dây nguồn phụ, máy quạt quay vù vù nhưng màn hình tối đen. Sa bàn lắp máy cho em thử sai an toàn, trước khi chạm vào máy thật của phòng Tin.",
   "svg": {
    "type": "steps",
    "title": "Lắp máy theo trình tự",
    "items": [
     "Gắn CPU, RAM|vào bo mạch",
     "Lắp bo mạch|vào thùng máy",
     "Nối dây nguồn|chính và phụ",
     "Cắm ổ cứng, cáp màn hình",
     "Bật thử|kiểm tra hình"
    ],
    "note": "Đọc từ trên xuống: thứ tự lắp và nối dây quyết định máy có lên hình không."
   },
   "points": [
    [
     "Lắp đủ chưa chắc đã đúng",
     "Bộ máy cần CPU, RAM, bo mạch, ổ cứng, bộ nguồn và màn hình phối hợp. Thiếu một linh kiện thiết yếu hoặc cắm chưa chặt, máy không khởi động hoàn chỉnh dù các món còn lại đều tốt. Danh sách kiểm tra giúp không sót bước nào."
    ],
    [
     "Dây nguồn phụ hay bị quên",
     "Bo mạch thường cần dây nguồn chính lớn và dây nguồn phụ nhỏ cấp riêng cho CPU. Quên dây phụ, quạt vẫn quay vì có điện, nhưng CPU không đủ nguồn để chạy, màn hình tối đen. Đây là lỗi lắp ráp kinh điển của người mới."
    ],
    [
     "RAM phải cắm chặt hai đầu",
     "Thanh RAM cần ấn đều cho hai chốt hai đầu tự khóa. Cắm lệch một đầu, máy báo lỗi hoặc không lên hình. Trên sa bàn, em thử tháo lắp RAM nhiều lần để quen cảm giác chặt, không sợ hỏng linh kiện thật."
    ],
    [
     "Bật thử và lắng nghe dấu hiệu",
     "Lần bật đầu tiên, quan sát quạt, đèn báo, tiếng bíp và hình trên màn hình. Mỗi dấu hiệu gợi ý một nhóm nguyên nhân. Ghi lại triệu chứng trước khi tháo ra sửa, tránh sửa mò làm lỗi chồng thêm lỗi."
    ]
   ],
   "remember": "Lắp máy cần đủ linh kiện, cắm chặt và nối đủ dây nguồn chính lẫn phụ; quạt quay chưa chắc máy đã khởi động được.",
   "ask": "Máy bật không có đèn báo nào, em kiểm tra gì đầu tiên?",
   "teacher": "Đọc Bước 0 khoảng 4 phút, cho lớp sắp xếp thẻ trình tự lắp máy. Nhấn mạnh chỉ thực hành trên sa bàn; máy thật rút điện và có thầy cô mới được quan sát.",
   "next": "Máy đã lắp xong; bài sau dựng mạng nối các máy trong phòng Tin với nhau."
  },
  "9.2": {
   "open": "Tám máy cuối lớp bỗng mất mạng, các máy còn lại vẫn in chung và mở bài giảng bình thường. Lỗi nằm ở đâu trong mạng phòng Tin, và kiểm tra thế nào cho nhanh?",
   "svg": {
    "type": "parts",
    "title": "Mạng phòng Tin trên sa bàn",
    "items": [
     "Bộ chuyển mạch",
     "Máy giáo viên",
     "Dãy máy đầu",
     "Dãy máy cuối",
     "Máy in chung"
    ],
    "note": "Nhìn các dãy máy nối về trung tâm: một dãy mất mạng gợi ý lỗi riêng của dãy ấy."
   },
   "points": [
    [
     "Dựng mạng theo sơ đồ",
     "Mạng phòng Tin gồm máy giáo viên, các dãy máy học sinh, bộ chuyển mạch trung tâm, máy in chung và đường Internet. Vẽ sơ đồ trước khi nối dây giúp biết máy nào nối vào cổng nào, sửa chữa về sau dễ dàng hơn nhiều."
    ],
    [
     "Khoanh vùng theo phạm vi sự cố",
     "Chỉ một dãy mất mạng, phần còn lại vẫn ổn, lỗi gần như chắc chắn nằm ở dây mạng, cổng nối hoặc bộ chia của riêng dãy ấy. Kiểm tra tại chỗ trước, thay vì khởi động lại toàn bộ hệ thống làm gián đoạn cả lớp."
    ],
    [
     "Kiểm tra vật lí trước phần mềm",
     "Dây lỏng, đầu cắm gãy chốt, dây bị ghế đè là nguyên nhân thường gặp nhất. Nhìn đèn báo trên cổng mạng: đèn tắt nghĩa là không có kết nối vật lí. Sửa xong vật lí mới tới kiểm tra địa chỉ IP và cài đặt."
    ],
    [
     "Ghi nhãn dây và cổng",
     "Dán nhãn hai đầu mỗi sợi dây ghi rõ nối máy nào, cổng nào. Khi sự cố xảy ra, nhãn giúp tìm đúng sợi dây trong vài giây thay vì lần mò cả bó. Thói quen nhỏ này là dấu hiệu của người quản trị mạng chuyên nghiệp."
    ]
   ],
   "remember": "Dựng mạng theo sơ đồ, khoanh vùng sự cố theo phạm vi và kiểm tra dây, cổng của khu vực lỗi trước tiên.",
   "ask": "Cả phòng mất Internet nhưng vẫn in chung được, lỗi nằm ở chặng nào?",
   "teacher": "Đọc Bước 0 khoảng 4 phút, cho lớp khoanh vùng sự cố trên sơ đồ sa bàn. Lỗi hay gặp là tưởng mất mạng là do Internet hỏng, trong khi lỗi thường ở dây nối cục bộ.",
   "next": "Mạng đã thông; bài sau làm kỹ sư trực chẩn đoán nhiều ca máy ốm cùng lúc."
  },
  "9.3": {
   "open": "Phòng Tin sáng nay có mấy máy ốm: máy không lên hình, máy chậm bất thường, máy mất mạng. Em là kỹ sư trực; chẩn đoán từng ca theo triệu chứng, sửa cho đúng thay vì thử mọi cách.",
   "svg": {
    "type": "steps",
    "title": "Quy trình chẩn đoán sự cố",
    "items": [
     "Quan sát|triệu chứng rõ ràng",
     "Kiểm tra|đơn giản trước",
     "Đoán nguyên nhân|có căn cứ",
     "Sửa một việc|kiểm tra lại"
    ],
    "note": "Đọc từ trên xuống: đơn giản trước, phức tạp sau, sửa từng việc một."
   },
   "points": [
    [
     "Bắt đầu bằng quan sát",
     "Kỹ sư giỏi không vội tháo máy. Họ quan sát triệu chứng: đèn báo nào sáng, tiếng kêu ra sao, thông báo lỗi ghi gì, sự cố bắt đầu từ khi nào. Triệu chứng rõ ràng thu hẹp nguyên nhân xuống vài khả năng đáng kiểm tra."
    ],
    [
     "Kiểm tra đơn giản trước",
     "Dây nguồn đã cắm chặt chưa, màn hình đã bật chưa, dây mạng có lỏng không: những kiểm tra rẻ và nhanh này giải quyết phần lớn sự cố hằng ngày. Bỏ qua chúng để tháo máy ngay là tốn thời gian và dễ gây lỗi mới."
    ],
    [
     "Sửa một việc, kiểm tra lại",
     "Mỗi lần chỉ thay đổi một thứ rồi kiểm tra kết quả. Thay ba thứ cùng lúc, máy chạy lại cũng không biết thứ nào đã sửa đúng, lần sau gặp lại vẫn đoán mò. Ghi chép từng bước giúp tích lũy kinh nghiệm chẩn đoán."
    ],
    [
     "Khởi động lại không phải thuốc tiên",
     "Khởi động lại giúp ích khi chương trình treo hoặc bộ nhớ rối, nhưng không sửa được dây đứt, ổ hỏng hay cấu hình sai. Dùng nó như một bước kiểm tra có lí do, không phải phản xạ đầu tiên cho mọi sự cố lạ."
    ]
   ],
   "remember": "Chẩn đoán bắt đầu bằng quan sát triệu chứng, kiểm tra đơn giản trước, sửa từng việc một và kiểm tra lại kết quả.",
   "ask": "Máy chậm bất thường sau khi cài phần mềm mới, em nghi ngờ điều gì?",
   "teacher": "Đọc Bước 0 khoảng 4 phút, phát thẻ ca bệnh cho các nhóm chẩn đoán. Lỗi hay gặp là tưởng máy hỏng thì cứ khởi động lại là xong mọi lỗi. Nhấn kiểm tra đơn giản trước khi tháo máy.",
   "next": "Chẩn đoán đã có phương pháp; bài sau tối ưu cấu hình trong ngân sách cho trước."
  },
  "9.4": {
   "open": "Cùng mười triệu nâng cấp, mua CPU mạnh nhất hay sửa đúng nút thắt đang kéo tụt cả máy? Máy học tập giật khi mở nhiều thẻ trình duyệt; đồng tiền đặt vào đâu mới lời nhất?",
   "svg": {
    "type": "table",
    "title": "Ba cách chi mười triệu",
    "items": [
     [
      "Cách chi",
      "Kết quả dự kiến"
     ],
     [
      "CPU mạnh nhất",
      "Vẫn giật khi nhiều thẻ"
     ],
     [
      "Thêm RAM và SSD",
      "Mở thẻ mượt|khởi động nhanh"
     ],
     [
      "Màn hình lớn",
      "Hình đẹp, máy vẫn chậm"
     ]
    ],
    "note": "Đọc cột kết quả: chỉ cách sửa đúng nút thắt mới hết giật."
   },
   "points": [
    [
     "Tìm nút thắt trước khi chi tiền",
     "Máy giật khi mở nhiều thẻ trình duyệt gợi ý RAM chật, máy phải hoán đổi trang với ổ cứng liên tục. Khởi động và mở ứng dụng lâu gợi ý ổ chậm. Chẩn đoán đúng nút thắt quyết định đồng tiền nâng cấp có đáng hay không."
    ],
    [
     "RAM và SSD là cặp nâng cấp lời",
     "Thêm RAM cho trình duyệt đủ chỗ chứa thẻ, đổi ổ SSD giúp khởi động, mở ứng dụng và hoán đổi trang nhanh hơn hẳn. Với máy học tập, cặp này thường cải thiện cảm giác mượt rõ nhất trong cùng ngân sách."
    ],
    [
     "Linh kiện đắt nhất chưa chắc hợp nhất",
     "CPU mạnh nhất ăn phần lớn ngân sách nhưng không chữa được RAM chật. Màn hình lớn đẹp hơn nhưng không làm máy nhanh hơn. Tối ưu là cân bằng tốc độ, dung lượng, chi phí theo nhu cầu thật của người dùng."
    ],
    [
     "Đo trước và sau nâng cấp",
     "Ghi thời gian khởi động, mở ứng dụng trước khi nâng cấp, đo lại sau khi xong. Con số chứng minh tiền chi có hiệu quả, giúp thuyết phục nhà trường và rút kinh nghiệm cho lần nâng cấp sau."
    ]
   ],
   "remember": "Tối ưu cấu hình là sửa đúng nút thắt trong ngân sách; máy học tập giật vì nhiều thẻ thường lời nhất khi thêm RAM và SSD.",
   "ask": "Máy dựng video chậm khi xuất phim, nút thắt thường nằm ở đâu?",
   "teacher": "Đọc Bước 0 khoảng 4 phút, cho nhóm tranh luận ba cách chi trong bảng. Lỗi hay gặp là tưởng linh kiện đắt nhất luôn làm máy nhanh nhất. Yêu cầu nhóm nêu nút thắt trước khi chọn nâng cấp.",
   "next": "Cấu hình đã tối ưu; bài sau thiết kế cả hệ thống cho lớp trong dự án cuối kì."
  },
  "9.5": {
   "open": "Nhóm em thiết kế hệ thống máy tính cho lớp với ngân sách thật, nhu cầu thật. Máy mạnh mà vượt tiền, thiếu sao lưu, không an toàn tài khoản thì bản thiết kế có đạt không?",
   "svg": {
    "type": "parts",
    "title": "Hệ thống cho lớp học",
    "items": [
     "Hệ thống lớp em",
     "Máy học sinh|cân bằng",
     "Mạng và|máy in chung",
     "Sao lưu|bài làm",
     "Tài khoản|an toàn"
    ],
    "note": "Nhìn các nhãn quanh hệ thống: máy mạnh chỉ là một phần của thiết kế tốt."
   },
   "points": [
    [
     "Bắt đầu từ nhu cầu và ngân sách",
     "Thiết kế tốt trả lời rõ: ai dùng, dùng vào việc gì, ngân sách bao nhiêu, dùng trong bao lâu. Máy cho lớp học soạn thảo, trình chiếu, học trực tuyến cần cấu hình cân bằng, bền, dễ bảo trì hơn là mạnh nhất thị trường."
    ],
    [
     "Hệ thống gồm nhiều phần phối hợp",
     "Ngoài máy học sinh, hệ thống cần mạng ổn định, máy in chung, màn hình trình chiếu, phần mềm hợp lệ và chỗ lưu bài chung. Thiếu một phần, cả hệ thống vận hành trục trặc dù từng chiếc máy riêng lẻ rất mạnh."
    ],
    [
     "Sao lưu và an toàn là bắt buộc",
     "Thiết kế phải có sao lưu bài làm đều đặn, tài khoản riêng cho giáo viên và học sinh, mật khẩu mạnh, xác thực hai bước cho tài khoản quan trọng, cập nhật bảo mật định kì. Máy mạnh mà mất dữ liệu thì dự án vẫn thất bại."
    ],
    [
     "Trình bày và bảo vệ lựa chọn",
     "Nhóm trình bày bản thiết kế kèm bảng chi phí, lí do chọn từng phần, phương án dự phòng khi hỏng hóc. Biết bảo vệ lựa chọn bằng nhu cầu và số liệu là kĩ năng của kỹ sư thật, không chỉ chọn món đắt nhất."
    ]
   ],
   "remember": "Thiết kế hệ thống tốt cân bằng nhu cầu, ngân sách, mạng, bản sao dự phòng cùng tài khoản được bảo vệ, không chỉ chọn máy mạnh nhất.",
   "ask": "Nhóm em sẽ cắt giảm phần nào nếu ngân sách bị giảm một phần ba?",
   "teacher": "Đọc Bước 0 khoảng 5 phút, giao mỗi nhóm một ngân sách và nhu cầu khác nhau. Lỗi hay gặp là tưởng dự án chỉ cần chọn máy mạnh nhất trong ngân sách. Chấm điểm cả sao lưu và an toàn tài khoản.",
   "next": "Dự án đã hoàn chỉnh; bài sau xử lí nhiều sự cố cùng lúc với ngân sách sửa chữa hạn chế."
  },
  "9.6": {
   "open": "Máy hỏng ba chỗ cùng lúc: một máy mất mạng, cả dãy in không được, một máy chậm vì RAM chật. Ngân sách sửa chữa có hạn; kỹ sư nhí sửa chỗ nào trước, chỗ nào để sau?",
   "svg": {
    "type": "table",
    "title": "Ưu tiên sửa chữa sự cố",
    "items": [
     [
      "Sự cố",
      "Người bị ảnh hưởng",
      "Chi phí sửa"
     ],
     [
      "Máy in chung hỏng",
      "Cả lớp",
      "Thấp"
     ],
     [
      "Một máy mất mạng",
      "Một học sinh",
      "Thấp"
     ],
     [
      "Nâng cấp RAM",
      "Một máy",
      "Cao"
     ]
    ],
    "note": "So hai cột cuối: việc rẻ mà ảnh hưởng cả lớp nên làm trước."
   },
   "points": [
    [
     "Ưu tiên theo ảnh hưởng và chi phí",
     "Nguyên tắc sửa chữa là việc rẻ, ảnh hưởng nhiều người làm trước. Máy in chung hỏng làm cả lớp không in được bài, sửa nó trước dù chỉ là cắm lại dây. Một máy chậm có thể chờ tới đợt nâng cấp sau."
    ],
    [
     "An toàn luôn đứng đầu",
     "Sự cố liên quan an toàn điện, pin phồng, dữ liệu sắp mất phải xử lí ngay bất kể chi phí. Sao lưu dữ liệu của máy sắp hỏng ổ quan trọng hơn mọi nâng cấp tốc độ, vì dữ liệu mất là mất hẳn."
    ],
    [
     "Giải pháp tạm thời thông minh",
     "Chưa đủ tiền sửa triệt để, hãy tìm cách vòng: chuyển học sinh sang máy trống, in nhờ phòng bên, đóng bớt ứng dụng cho máy yếu. Giải pháp tạm giữ lớp học vận hành trong lúc chờ ngân sách chính thức."
    ],
    [
     "Lập danh sách và theo dõi",
     "Ghi mọi sự cố vào danh sách kèm mức ưu tiên, chi phí dự kiến, người phụ trách. Làm xong đánh dấu hoàn thành. Danh sách rõ ràng giúp không việc nào bị quên và thuyết phục nhà trường cấp ngân sách dễ hơn."
    ]
   ],
   "remember": "Nhiều sự cố cùng lúc, ưu tiên việc an toàn trước, rồi việc rẻ ảnh hưởng nhiều người, việc đắt ít ảnh hưởng để sau.",
   "ask": "Ba sự cố trong bảng, nhóm em sửa theo thứ tự nào?",
   "teacher": "Đọc Bước 0 khoảng 4 phút, cho nhóm xếp thứ tự sửa chữa và bảo vệ lựa chọn. Lỗi hay gặp là hỏng đâu sửa đó, không cần thứ tự ưu tiên. Nhấn an toàn và ảnh hưởng tới nhiều người trước.",
   "next": "Ưu tiên đã rõ; bài sau lần theo hành trình một cú nhấp chuột tìm nút thắt thời gian."
  },
  "9.7": {
   "open": "Từ lúc bấm chuột tới lúc trang hiện lên, thời gian mất ở nhiều chặng: máy em gửi yêu cầu, mạng truyền đi, máy chủ xử lí, dữ liệu quay về, trình duyệt vẽ trang. Chặng nào đang ăn nhiều thời gian nhất?",
   "svg": {
    "type": "chart",
    "title": "Thời gian từng chặng (mili giây)",
    "items": [
     [
      "Gửi yêu cầu",
      120
     ],
     [
      "Truyền qua mạng",
      650
     ],
     [
      "Máy chủ xử lí",
      480
     ],
     [
      "Vẽ trang",
      180
     ]
    ],
    "note": "Cột cao nhất là chặng truyền qua mạng: đó là nút thắt cần sửa trước."
   },
   "points": [
    [
     "Một cú nhấp chuột, nhiều chặng",
     "Bấm liên kết, trình duyệt tra DNS, gửi yêu cầu qua Wi-Fi, gói tin chạy trên Internet tới máy chủ, máy chủ chuẩn bị trang, dữ liệu quay về, trình duyệt vẽ lên màn hình. Tổng thời gian là tổng của mọi chặng cộng lại."
    ],
    [
     "Đo từng chặng để tìm nút thắt",
     "Biểu đồ cho thấy truyền qua mạng mất 650 mili giây, máy chủ xử lí 480, vẽ trang chỉ 180. Muốn trang nhanh hơn rõ rệt, sửa chặng dài nhất trước: cải thiện sóng Wi-Fi, đường truyền, hoặc máy chủ quá tải."
    ],
    [
     "Sửa chặng ngắn ít tác dụng",
     "Tối ưu vẽ trang từ 180 xuống 90 mili giây chỉ tiết kiệm 90, trong khi rút ngắn chặng mạng một nửa tiết kiệm hơn 300. Nguyên tắc nút thắt áp dụng cho mọi hệ thống: cải thiện chỗ chậm nhất mới thấy hiệu quả lớn."
    ],
    [
     "Máy chậm không chỉ do CPU",
     "Trang tải chậm có thể do sóng yếu, mạng nghẽn, máy chủ bận, trang quá nặng ảnh. Đo và khoanh vùng từng chặng giúp em báo sự cố chính xác thay vì kết luận vội máy yếu, CPU chậm."
    ]
   ],
   "remember": "Một cú nhấp chuột gồm nhiều chặng thời gian; sửa chặng tốn thời gian nhất, tức nút thắt, mới làm trang nhanh hơn rõ rệt.",
   "ask": "Trang tải chậm vào giờ ra chơi, chặng nào khả nghi nhất?",
   "teacher": "Đọc Bước 0 khoảng 4 phút, cộng tổng thời gian các chặng trên biểu đồ cùng lớp. Lỗi hay gặp là tưởng máy chậm chỉ do CPU yếu. Cho lớp cộng tổng thời gian và chỉ ra chặng dài nhất trên biểu đồ.",
   "next": "Hành trình đã rõ; bài sau chạy thuật toán sắp xếp nổi bọt từng bước."
  },
  "9.8": {
   "open": "Dãy số lộn xộn cần xếp tăng dần. So sánh từng cặp kề nhau, số lớn hơn đổi chỗ sang phải, cứ thế số lớn nổi dần về cuối như bong bóng trong nước. Đó là sắp xếp nổi bọt.",
   "svg": {
    "type": "bars",
    "title": "Dãy số trước khi sắp xếp",
    "items": [
     5,
     2,
     8,
     1,
     7
    ],
    "note": "Nhìn các cột: số lớn nhất là 8, nó sẽ nổi dần về phía cuối dãy."
   },
   "points": [
    [
     "So sánh cặp kề, đổi chỗ nếu ngược",
     "Sắp xếp nổi bọt duyệt dãy từ trái sang phải, so sánh từng cặp kề nhau. Cặp nào số trái lớn hơn số phải thì hoán đổi vị trí. Cặp đã đúng thứ tự thì giữ nguyên, chuyển sang cặp tiếp theo."
    ],
    [
     "Một lượt quét đưa số lớn nhất về cuối",
     "Với dãy 5, 2, 8, 1, 7: 5 và 2 đổi thành 2, 5; 5 và 8 giữ nguyên; 8 và 1 đổi; 8 và 7 đổi. Sau một lượt, dãy thành 2, 5, 1, 7, 8. Số lớn nhất 8 đã về đúng chỗ cuối cùng."
    ],
    [
     "Lặp lượt quét tới khi không đổi nữa",
     "Lượt quét tiếp theo chỉ cần xét phần chưa cố định ở đầu dãy. Khi một lượt trọn không còn hoán đổi nào, dãy đã sắp xếp xong. Đếm số lần so sánh và hoán đổi cho thấy thuật toán tốn bao nhiêu công."
    ],
    [
     "Đơn giản nhưng chậm với dãy dài",
     "Nổi bọt dễ hiểu, dễ lập trình, hợp dãy ngắn và dạy học. Dãy hàng triệu phần tử cần thuật toán nhanh hơn nhiều. Chọn thuật toán theo kích thước dữ liệu là bài học lớn của khoa học máy tính."
    ]
   ],
   "remember": "Sắp xếp nổi bọt so sánh cặp kề và hoán đổi số ngược thứ tự; sau mỗi lượt quét, số lớn nhất còn lại về đúng chỗ cuối.",
   "ask": "Sau lượt quét đầu của dãy trên, dãy số trông như thế nào?",
   "teacher": "Đọc Bước 0 khoảng 5 phút, cho năm học sinh cầm thẻ số diễn cảnh hoán đổi từng cặp. Lỗi hay gặp là tưởng máy sắp xếp bằng cách đoán vị trí đúng trong một lần.",
   "next": "Sắp xếp đã xong; bài sau mã hóa tin nhắn bằng mật mã Caesar cổ xưa."
  },
  "9.9": {
   "open": "Hoàng đế Caesar dịch mỗi chữ cái đi vài bước trong bảng chữ cái để gửi lệnh bí mật. Chọn khóa dịch, mã hóa một từ, rồi thử phá mã của bạn bằng cách quét mọi khóa có thể.",
   "svg": {
    "type": "table",
    "title": "Mã Caesar dịch 2",
    "items": [
     [
      "Chữ gốc",
      "B",
      "C",
      "D"
     ],
     [
      "Chữ mã",
      "D",
      "E",
      "F"
     ]
    ],
    "note": "Mỗi chữ gốc dịch tiến hai bước thành chữ mã ngay bên dưới."
   },
   "points": [
    [
     "Dịch chữ theo khóa cố định",
     "Mật mã Caesar dịch mỗi chữ cái trong bảng chữ cái A tới Z đi một số bước cố định gọi là khóa. Khóa dịch 2 biến B thành D, C thành E, D thành F. Chữ cuối bảng quay vòng về đầu, Y thành A, Z thành B."
    ],
    [
     "Giải mã là dịch ngược lại",
     "Người nhận biết khóa sẽ dịch ngược mỗi chữ mã về vị trí gốc. Không biết khóa, họ phải thử đoán. Vì bảng chữ cái chỉ có 26 chữ, số khóa khả thi chỉ là 25, thử hết mọi khóa là phá được mã."
    ],
    [
     "Phá mã bằng quét mọi khóa",
     "Quét khóa từ 1 tới 25, giải mã thử và đọc kết quả; khóa nào cho ra từ có nghĩa là khóa đúng. Cách phá này gọi là thử toàn bộ, khả thi vì không gian khóa quá nhỏ so với sức máy tính hiện nay."
    ],
    [
     "Mật mã cổ không bảo vệ được hôm nay",
     "Caesar chỉ hợp trò chơi và học khái niệm mã hóa. Mật khẩu và dữ liệu thật cần thuật toán mã hóa hiện đại với khóa dài khổng lồ, như HTTPS đã học. Đừng bao giờ tự chế mật mã để bảo vệ thông tin quan trọng."
    ]
   ],
   "remember": "Mã Caesar dịch mỗi chữ theo khóa cố định; chỉ có 25 khóa nên quét thử mọi khóa là phá được, không đủ an toàn ngày nay.",
   "ask": "Mã Caesar dịch 2 biến chữ H thành chữ gì?",
   "teacher": "Đọc Bước 0 khoảng 4 phút, cho hai bạn mã hóa và giải mã một từ ngắn cho nhau. Lỗi hay gặp là tưởng mật mã Caesar đủ mạnh để bảo vệ mật khẩu ngày nay.",
   "next": "Mật mã đã rõ; bài cuối chương dựng trang web HTML đầu tiên của em."
  },
  "9.10": {
   "open": "Bật tắt từng thẻ và xem mã HTML cùng trang dựng ra thay đổi thế nào. Trang web không phải một bức ảnh lớn; nó là văn bản có cấu trúc mà trình duyệt đọc và vẽ thành trang em nhìn thấy.",
   "svg": {
    "type": "steps",
    "title": "Dựng một trang web nhỏ",
    "items": [
     "Thẻ tiêu đề|tên trang",
     "Thẻ đoạn văn|nội dung chữ",
     "Thẻ ảnh|kèm mô tả alt",
     "Thẻ nút bấm|để tương tác"
    ],
    "note": "Đọc từ trên xuống: mỗi thẻ đóng góp một phần vào trang hoàn chỉnh."
   },
   "points": [
    [
     "HTML là ngôn ngữ đánh dấu",
     "HTML dùng các thẻ để đánh dấu cấu trúc trang: đâu là tiêu đề, đâu là đoạn văn, đâu là ảnh, đâu là nút bấm. Trình duyệt đọc thẻ và vẽ trang tương ứng. Thẻ thường đi thành cặp mở và đóng, nội dung nằm ở giữa."
    ],
    [
     "Tiêu đề và đoạn văn tạo khung",
     "Thẻ tiêu đề lớn nhất cho tên trang, các tiêu đề nhỏ hơn chia mục, thẻ đoạn văn chứa nội dung chữ. Cấu trúc rõ ràng giúp người đọc quét nhanh, công cụ tìm kiếm hiểu trang, và trình đọc màn hình dẫn đường cho người khiếm thị."
    ],
    [
     "Ảnh cần mô tả alt",
     "Thẻ ảnh chèn hình vào trang, kèm thuộc tính alt mô tả nội dung ảnh bằng chữ. Ảnh không tải được, chữ alt hiện thay thế; người dùng trình đọc màn hình nghe được mô tả ấy. Bỏ alt là khóa cửa trang web với một số người đọc."
    ],
    [
     "Nút bấm và liên kết tạo tương tác",
     "Thẻ nút bấm cho phép người dùng thực hiện hành động, thẻ liên kết nối trang này sang trang khác, tạo thành mạng lưới web. Trang đầu tiên của em chỉ cần tiêu đề, đoạn văn, một ảnh có alt và một nút bấm là đã hoàn chỉnh."
    ]
   ],
   "remember": "Trang web dựng bằng thẻ HTML đánh dấu tiêu đề, đoạn văn, ảnh kèm mô tả alt và nút bấm; trình duyệt đọc thẻ rồi vẽ trang.",
   "ask": "Trang giới thiệu lớp em cần những thẻ HTML nào?",
   "teacher": "Đọc Bước 0 khoảng 5 phút, bật tắt từng thẻ trên sa bàn và quan sát trang thay đổi. Lỗi hay gặp là tưởng trang web là một bức ảnh lớn trình duyệt hiển thị.",
   "next": "Phòng thí nghiệm khép lại; chương cuối mở kho tri thức để tra cứu và tự học tiếp."
  },
  "10.1": {
   "open": "RAM và ROM nghe giống hệt nhau, một chữ cái khác nhau, nhưng một cái là bàn làm việc tạm thời, một cái là sổ hướng dẫn in sẵn không sửa được. Từ điển thuật ngữ giúp gỡ những cặp từ dễ nhầm như vậy.",
   "svg": {
    "type": "compare",
    "title": "RAM và ROM",
    "items": [
     [
      "RAM",
      "Bàn làm việc tạm",
      "Đọc ghi liên tục khi chạy"
     ],
     [
      "ROM",
      "Sổ hướng dẫn in sẵn",
      "Giữ cố định|chỉ đọc là chính"
     ]
    ],
    "note": "So hai cột: một bên thay đổi liên tục, một bên giữ nội dung cố định."
   },
   "points": [
    [
     "Thuật ngữ là tên gọi tắt của khái niệm",
     "Mỗi thuật ngữ Tin học gói một khái niệm vào vài chữ cái: bit là đơn vị nhỏ nhất, CPU là bộ xử lí, RAM là bộ nhớ làm việc. Hiểu khái niệm phía sau, thuật ngữ trở thành bạn đồng hành thay vì chữ khó phải học thuộc."
    ],
    [
     "RAM thay đổi, ROM cố định",
     "RAM chứa chương trình đang chạy, nội dung thay đổi liên tục và cần điện để giữ. ROM chứa chương trình khởi động in sẵn từ nhà sản xuất, giữ nguyên khi tắt máy, người dùng thường chỉ đọc chứ không ghi đè."
    ],
    [
     "Tra từ điển theo ngữ cảnh",
     "Gặp thuật ngữ lạ, hãy tra nghĩa kèm ví dụ đời thường, rồi đặt câu với từ ấy trong bài học của mình. Tra một lần, dùng lại nhiều lần trong các chương khác, thuật ngữ sẽ tự nhiên trở thành vốn từ của em."
    ],
    [
     "Đừng học thuộc lòng máy móc",
     "Học thuộc định nghĩa mà không hiểu ví dụ sẽ quên rất nhanh. Cách bền là gắn mỗi thuật ngữ với một hình ảnh: RAM là bàn, ổ cứng là tủ, DNS là danh bạ. Hình ảnh giúp em nhớ và giải thích lại cho bạn."
    ]
   ],
   "remember": "Thuật ngữ gói khái niệm vào tên gọi tắt; RAM là bàn làm việc thay đổi liên tục, ROM là sổ hướng dẫn giữ cố định.",
   "ask": "Thuật ngữ nào em hay nhầm nhất, em sẽ gắn nó với hình ảnh gì?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, cho lớp tra ba thuật ngữ và đặt câu ví dụ. Lỗi hay gặp là tưởng thuật ngữ Tin học là chữ khó, học thuộc là xong. Gắn mỗi thuật ngữ với một hình ảnh đời thường.",
   "next": "Thuật ngữ đã rõ; bài sau đi dọc lịch sử máy tính từ bàn tính tới hôm nay."
  },
  "10.2": {
   "open": "Máy tính đầu tiên to bằng cả căn phòng, ngốn điện như một khu phố nhỏ, nay nằm gọn trong túi áo mà mạnh hơn gấp triệu lần. Điều gì đã thu nhỏ trong suốt hành trình ấy?",
   "svg": {
    "type": "steps",
    "title": "Lịch sử máy tính thu nhỏ",
    "items": [
     "Bàn tính|và máy cơ học",
     "Máy điện tử|bóng đèn chân không",
     "Transistor|nhỏ, mát, bền",
     "Chip chứa|tỉ transistor"
    ],
    "note": "Đọc từ trên xuống: mỗi thế hệ linh kiện nhỏ hơn và mạnh hơn thế hệ trước."
   },
   "points": [
    [
     "Từ bàn tính tới máy cơ học",
     "Con người tính toán bằng bàn tính hàng nghìn năm, rồi chế tạo máy cơ học bánh răng để cộng trừ tự động. Những máy này chậm, cồng kềnh, nhưng đặt nền ý tưởng chương trình và thuật toán cho máy tính sau này."
    ],
    [
     "Bóng đèn chân không làm máy khổng lồ",
     "Máy tính điện tử đầu tiên dùng hàng chục nghìn bóng đèn chân không làm công tắc: to, nóng, hay cháy. Một máy chiếm cả phòng, tính chậm hơn điện thoại ngày nay rất nhiều, nhưng đã chứng minh máy điện tử khả thi."
    ],
    [
     "Transistor thay đổi tất cả",
     "Transistor nhỏ, mát, bền và tiết kiệm điện hơn bóng đèn nhiều lần. Thu nhỏ tiếp thành mạch tích hợp, hàng tỉ transistor nằm trên một con chip nhỏ bằng móng tay. Linh kiện càng nhỏ, tín hiệu đi càng ngắn, máy càng nhanh và rẻ."
    ],
    [
     "Nhỏ hơn mà mạnh hơn",
     "Máy tính nhỏ đi không phải vì màn hình mỏng, mà vì linh kiện bên trong thu nhỏ không ngừng. Điện thoại trong túi em mạnh hơn máy tính đưa con người lên Mặt Trăng, nhờ hàng chục năm thu nhỏ transistor liên tục."
    ]
   ],
   "remember": "Máy tính nhỏ và mạnh dần nhờ linh kiện thu nhỏ: bóng đèn chân không thành transistor, rồi chip chứa hàng tỉ transistor.",
   "ask": "Thiết bị nào trong nhà em chứa nhiều transistor nhất?",
   "teacher": "Đọc Bước 0 khoảng 4 phút, cho lớp sắp xếp thẻ các thế hệ máy tính theo thời gian. Lỗi hay gặp là tưởng máy tính nhỏ đi vì màn hình mỏng đi. Nhấn linh kiện thu nhỏ.",
   "next": "Lịch sử đã rõ; bài sau gặp những con người đặt nền móng cho hành trình ấy."
  },
  "10.3": {
   "open": "Ai viết chương trình máy tính đầu tiên, ai tặng Web miễn phí cho nhân loại, ai giúp máy tính hiểu ngôn ngữ con người? Công nghệ hôm nay là công sức chồng chất của nhiều thế hệ, không của riêng một thiên tài.",
   "svg": {
    "type": "table",
    "title": "Những người đặt nền móng",
    "items": [
     [
      "Nhân vật",
      "Đóng góp"
     ],
     [
      "Alan Turing",
      "Nền tảng lí thuyết|máy tính"
     ],
     [
      "Tim Berners-Lee",
      "Phát minh Web|tặng miễn phí"
     ],
     [
      "Grace Hopper",
      "Ngôn ngữ lập trình dễ hiểu"
     ]
    ],
    "note": "Đọc từng hàng: mỗi người góp một viên gạch nền cho thế giới số."
   },
   "points": [
    [
     "Chương trình đầu tiên ra đời rất sớm",
     "Từ thế kỉ mười chín, khi máy tính cơ học còn trên bản vẽ, một nhà toán học nữ người Anh đã viết thuật toán cho chiếc máy ấy, được coi là chương trình máy tính đầu tiên. Tư duy lập trình ra đời trước cả máy tính điện tử."
    ],
    [
     "Nền tảng lí thuyết và ngôn ngữ",
     "Alan Turing đặt nền lí thuyết cho máy tính hiện đại và trí tuệ nhân tạo. Grace Hopper giúp tạo ngôn ngữ lập trình gần với tiếng Anh, để nhiều người viết chương trình được thay vì chỉ vài chuyên gia."
    ],
    [
     "Web được tặng cho nhân loại",
     "Tim Berners-Lee phát minh Web tại phòng thí nghiệm châu Âu, rồi thuyết phục nơi làm việc tặng phát minh miễn phí cho mọi người. Nhờ quyết định ấy, Web lan khắp thế giới thay vì bị khóa trong một công ty."
    ],
    [
     "Công nghệ là việc của tập thể",
     "Sau những tên tuổi lớn là hàng triệu kỹ sư, giáo viên, người dùng góp phần cải tiến. Học công nghệ hôm nay, em cũng là một mắt xích tiếp nối, dù bắt đầu từ bài học nhỏ trong phòng Tin của trường."
    ]
   ],
   "remember": "Máy tính và Web là thành quả nhiều thế hệ: người viết chương trình đầu tiên, người đặt nền lí thuyết, người tặng Web cho nhân loại.",
   "ask": "Nhân vật công nghệ nào em muốn tìm hiểu thêm nhất?",
   "teacher": "Đọc Bước 0 khoảng 4 phút, kể câu chuyện Web được tặng miễn phí. Lỗi hay gặp là tưởng một thiên tài duy nhất phát minh toàn bộ máy tính. Nhấn công sức nhiều thế hệ nối tiếp nhau.",
   "next": "Nhân vật đã rõ; bài sau dành cho thầy cô cách dùng COSPUTER trong tiết học."
  },
  "10.4": {
   "open": "Thầy cô gặp sự cố thật trong lớp, hoặc bài học hôm nay chạm đúng một khái niệm khó: mở nút nào của COSPUTER, hỏi học sinh câu gì trước, dùng trong bao lâu là vừa?",
   "svg": {
    "type": "flow",
    "title": "Dùng COSPUTER trong tiết học",
    "items": [
     "Bài học chạm|khái niệm khó",
     "Mở nút COSPUTER|khớp nội dung",
     "Học sinh dự đoán|trước khi thử",
     "Chốt ý|quay lại bài chính"
    ],
    "note": "Đi theo mũi tên: minh họa ngắn, dự đoán trước, rồi trở về bài học chính."
   },
   "points": [
    [
     "Bản đồ hệ thống cho giáo viên",
     "COSPUTER sắp xếp tri thức máy tính thành mười miền, một trăm nút, từ điện và mạch tới an toàn số. Giáo viên tra nhanh nút khớp bài đang dạy, xem hiểu lầm thường gặp và câu hỏi gợi mở kèm theo mỗi nút."
    ],
    [
     "Minh họa ngắn, không chiếm tiết",
     "Cách dùng hợp lí trong tiết chính khóa là minh họa ba tới năm phút khi nội dung khớp bài: chiếu hình, cho học sinh dự đoán, chạy mô phỏng kiểm chứng, chốt ý rồi quay lại bài chính. Sản phẩm hỗ trợ bài học, không thay thế chương trình."
    ],
    [
     "Dự đoán trước khi thử",
     "Câu hỏi dự đoán buộc học sinh suy nghĩ và cam kết một đáp án trước khi thấy kết quả. Dự đoán sai không bị trừ điểm; nó làm lộ hiểu lầm để giáo viên sửa đúng chỗ, và làm kết quả mô phỏng đáng nhớ hơn nhiều."
    ],
    [
     "Tra cứu sự cố khi cần",
     "Khi máy lớp gặp sự cố, nút chẩn đoán, mạng lớp học, lỗi hệ thống giúp giáo viên khoanh vùng nguyên nhân theo triệu chứng. Kho tri thức này không chen vào phân phối chương trình; nó là cẩm nang mở ra đúng lúc cần."
    ]
   ],
   "remember": "COSPUTER dùng tốt nhất để minh họa ngắn ba tới năm phút khớp bài học, học sinh dự đoán trước khi thử mô phỏng.",
   "ask": "Bài Tin học tuần này khớp với nút COSPUTER nào nhất?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, giáo viên tự chọn một nút khớp bài sắp dạy và soạn câu dự đoán. Lỗi hay gặp là tưởng sản phẩm hay thì phải chiếm một tiết riêng mới có giá trị.",
   "next": "Cách dùng đã rõ; bài sau đối chiếu thuật ngữ Anh Việt hay gặp trên máy."
  },
  "10.5": {
   "open": "Nút lưu bài có hình chiếc đĩa mềm, dù học sinh hôm nay chưa từng cầm đĩa mềm thật. Thuật ngữ và biểu tượng Tin học mang theo lịch sử của chúng; hiểu nguồn gốc, em nhớ nghĩa lâu hơn.",
   "svg": {
    "type": "table",
    "title": "Thuật ngữ Anh Việt thường gặp",
    "items": [
     [
      "Tiếng Anh",
      "Nghĩa tiếng Việt"
     ],
     [
      "Save",
      "Lưu bài"
     ],
     [
      "Download",
      "Tải xuống máy"
     ],
     [
      "Upload",
      "Tải lên mạng"
     ],
     [
      "Password",
      "Mật khẩu"
     ]
    ],
    "note": "Đọc từng hàng: nhiều thuật ngữ Anh đã quen thuộc trong đời sống số của em."
   },
   "points": [
    [
     "Thuật ngữ Anh xuất hiện khắp nơi",
     "Nút bấm, thông báo, tên ứng dụng thường dùng tiếng Anh: Save, Open, Delete, Settings. Hiểu các từ cốt lõi này giúp em dùng máy tự tin, đọc hướng dẫn và tìm kiếm thông tin học tập hiệu quả hơn."
    ],
    [
     "Biểu tượng Save và đĩa mềm",
     "Ngày xưa bài làm được lưu vào đĩa mềm, chiếc đĩa vuông nhỏ mang đi được. Biểu tượng lưu bài vẽ hình đĩa mềm ấy và giữ nguyên tới hôm nay, dù đĩa mềm đã biến mất. Biểu tượng trở thành quy ước chung ai cũng hiểu."
    ],
    [
     "Download và upload ngược hướng nhau",
     "Download là tải dữ liệu từ mạng xuống máy của em, upload là tải từ máy lên mạng, như nộp bài lên lớp học trực tuyến. Nhớ hướng mũi tên: xuống là nhận về, lên là gửi đi, sẽ không nhầm hai từ này nữa."
    ],
    [
     "Tiếng Anh là cầu nối, không phải rào cản",
     "Mỗi thuật ngữ học được mở thêm tài liệu, video, khóa học quốc tế cho em. Học theo cặp Anh Việt kèm ví dụ dùng thật, mười từ mỗi tuần, vốn từ công nghệ của em lớn dần rất nhanh."
    ]
   ],
   "remember": "Thuật ngữ Anh Việt cốt lõi giúp em dùng máy tự tin; biểu tượng Save hình đĩa mềm là di sản từ thời lưu bài vào đĩa mềm.",
   "ask": "Thuật ngữ tiếng Anh nào trên máy em chưa hiểu nghĩa?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, cho lớp đọc bảng thuật ngữ và tìm các từ ấy trên máy thật. Lỗi hay gặp là tưởng tiếng Anh Tin học là rào cản không vượt được.",
   "next": "Thuật ngữ đã thông; bài sau khám phá nghề nghiệp trong thế giới công nghệ."
  },
  "10.6": {
   "open": "Ngoài lập trình viên, thế giới công nghệ còn có người thiết kế giao diện, kiểm thử phần mềm, quản trị mạng, phân tích dữ liệu, bảo vệ an toàn và giáo viên Tin học. Sở thích của em hợp với nghề nào?",
   "svg": {
    "type": "parts",
    "title": "Nghề nghiệp công nghệ",
    "items": [
     "Thế giới công nghệ",
     "Lập trình|viết chương trình",
     "Thiết kế|giao diện đẹp",
     "Kiểm thử|tìm lỗi",
     "Mạng và|an toàn số"
    ],
    "note": "Nhìn các nhãn quanh trung tâm: nhiều nghề cùng tạo nên một sản phẩm số."
   },
   "points": [
    [
     "Một sản phẩm, nhiều nghề",
     "Ứng dụng em dùng là công sức của lập trình viên viết mã, nhà thiết kế vẽ giao diện, người kiểm thử tìm lỗi, kỹ sư mạng giữ hệ thống chạy, chuyên gia an toàn bảo vệ dữ liệu và giáo viên hướng dẫn người dùng."
    ],
    [
     "Mỗi nghề một thế mạnh",
     "Thích logic và giải đố hợp lập trình; thích vẽ và màu sắc hợp thiết kế; tỉ mỉ, hay hỏi vì sao hợp kiểm thử; thích giúp đỡ, giảng giải hợp giáo viên Tin học. Hiểu thế mạnh của mình giúp chọn hướng học tập phù hợp."
    ],
    [
     "Gợi ý nghề chỉ để khám phá",
     "Bài trắc nghiệm gợi ý nghề trong mô hình dựa trên vài câu trả lời sở thích, không quyết định tương lai của em. Nó mở ra lựa chọn để tìm hiểu thêm, còn nghề thật được chọn bằng học tập, trải nghiệm và đam mê lâu dài."
    ],
    [
     "Nghề nào cũng cần học suốt đời",
     "Công nghệ thay đổi nhanh, mọi nghề đều phải cập nhật kiến thức liên tục. Kĩ năng nền như đọc hiểu, toán, tiếng Anh, làm việc nhóm và tự học quan trọng không kém kĩ năng chuyên môn của từng nghề."
    ]
   ],
   "remember": "Thế giới công nghệ gồm nhiều nghề phối hợp; gợi ý nghề chỉ để khám phá sở thích, không quyết định tương lai của em.",
   "ask": "Nghề công nghệ nào em thấy gần với sở thích của mình nhất?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, cho lớp ghép sở thích với nghề tương ứng. Lỗi hay gặp là tưởng làm công nghệ chỉ có nghề lập trình. Cho lớp kể thêm nghề quanh một ứng dụng quen thuộc hằng ngày.",
   "next": "Nghề nghiệp đã mở; bài sau chăm sóc tư thế và đôi mắt khi dùng máy."
  },
  "10.7": {
   "open": "Ngồi học máy lâu, mắt mỏi, cổ đau, lưng gù dần mà em không nhận ra. Chỉnh khoảng cách màn hình, kiểm tra tư thế và hẹn giờ nghỉ mắt giúp em học máy khỏe mạnh mỗi ngày.",
   "svg": {
    "type": "compare",
    "title": "Tư thế đúng và sai",
    "items": [
     [
      "Đúng",
      "Lưng thẳng, chân chạm sàn",
      "Màn hình ngang tầm mắt"
     ],
     [
      "Sai",
      "Cúi gập cổ, rướn người",
      "Màn hình sát mặt"
     ]
    ],
    "note": "So hai cột: tư thế đúng giữ lưng, cổ, mắt đều thoải mái."
   },
   "points": [
    [
     "Ngồi thẳng, chân chạm sàn",
     "Ghế vừa tầm để bàn chân chạm sàn, lưng thẳng tựa nhẹ vào ghế, vai thả lỏng. Bàn phím và chuột đặt gần để khuỷu tay gập thoải mái. Tư thế đúng giảm đau cổ, vai, lưng khi học máy nhiều tiết trong tuần."
    ],
    [
     "Màn hình ngang tầm mắt, đủ xa",
     "Màn hình đặt ngang hoặc thấp hơn tầm mắt một chút, cách mắt khoảng một sải tay. Màn hình quá gần làm mắt điều tiết liên tục, mỏi nhanh; quá xa làm em rướn người, gù lưng để nhìn rõ chữ."
    ],
    [
     "Quy tắc nghỉ mắt 20-20-20",
     "Sau hai mươi phút nhìn màn hình, nhìn ra xa khoảng sáu mét, tức hai mươi feet, trong hai mươi giây. Quy tắc này cho cơ mắt thư giãn, giảm khô và mỏi mắt. Đặt hẹn giờ nhắc nghỉ là cách dễ thực hiện nhất."
    ],
    [
     "Vận động giữa các tiết",
     "Đứng dậy vươn vai, đi lại, nhìn ra cửa sổ giữa các tiết học giúp tuần hoàn tốt và mắt nghỉ ngơi. Đau mỏi kéo dài cần báo người lớn và đi khám, không cố chịu đựng vì nghĩ ai học máy cũng vậy."
    ]
   ],
   "remember": "Ngồi thẳng lưng, màn hình ngang tầm mắt cách một sải tay, nghỉ mắt theo quy tắc 20-20-20 giúp em học máy khỏe mạnh.",
   "ask": "Chỗ ngồi học máy của em cần chỉnh điều gì đầu tiên?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, cho lớp tự kiểm tra tư thế của nhau theo hai cột của hình. Lỗi hay gặp là tưởng màn hình càng gần mắt càng tốt vì nhìn rõ hơn.",
   "next": "Tư thế đã đúng; bài sau xử lí rác thải điện tử cho đúng cách."
  },
  "10.8": {
   "open": "Điện thoại cũ, pin hỏng, cáp đứt nằm trong ngăn kéo nhà em. Bỏ vào thùng rác thường hay xử lí riêng? Phân loại từng món và đi theo đường tái chế sẽ cho em câu trả lời.",
   "svg": {
    "type": "flow",
    "title": "Đường đi của rác điện tử",
    "items": [
     "Thiết bị cũ|pin hỏng",
     "Điểm thu gom|riêng",
     "Tháo tách|vật liệu quý",
     "Xử lí chất|nguy hại an toàn"
    ],
    "note": "Đi theo mũi tên: rác điện tử đi đường riêng, không lẫn rác sinh hoạt."
   },
   "points": [
    [
     "Rác điện tử chứa chất nguy hại",
     "Pin và linh kiện điện tử chứa kim loại nặng và hóa chất có thể ngấm vào đất, nước nếu chôn lấp bừa bãi. Đồng thời chúng chứa vật liệu quý như đồng, vàng, nhựa tốt có thể tái chế thành sản phẩm mới."
    ],
    [
     "Pin hỏng thu gom riêng",
     "Pin hỏng, pin phồng cần đưa tới điểm thu gom pin hoặc rác điện tử của trường, phường, siêu thị điện máy. Không bỏ pin vào thùng rác thường, không đốt, không tự tháo mở pin vì nguy cơ cháy nổ và hóa chất."
    ],
    [
     "Thiết bị cũ còn dùng được thì tặng lại",
     "Máy cũ còn chạy tốt có thể tặng người cần, bán lại, hoặc dùng làm máy phụ học tập. Kéo dài tuổi thọ thiết bị là cách giảm rác điện tử hiệu quả nhất, trước cả tái chế. Nhớ xóa dữ liệu cá nhân trước khi cho tặng."
    ],
    [
     "Mua sắm có trách nhiệm",
     "Chọn thiết bị bền, sửa được, dùng lâu thay vì thay mới liên tục theo mốt. Mỗi thiết bị em giữ dùng thêm một năm là một món rác điện tử được hoãn lại, tài nguyên được tiết kiệm cho tương lai."
    ]
   ],
   "remember": "Pin và thiết bị điện tử hỏng cần thu gom riêng để xử lí chất nguy hại và tái chế vật liệu quý, không bỏ rác thường.",
   "ask": "Điểm thu gom pin gần nhà hoặc trường em nằm ở đâu?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, cho lớp phân loại thẻ rác điện tử và rác thường. Lỗi hay gặp là tưởng thiết bị điện tử cũ bỏ đâu cũng được vì chúng trơ như đá.",
   "next": "Rác điện tử đã đúng chỗ; bài sau chạm vào máy tính lượng tử và qubit."
  },
  "10.9": {
   "open": "Bit thường chỉ là 0 hoặc 1 cố định. Qubit của máy tính lượng tử trước khi đo mang xác suất cho cả hai kết quả; đo nhiều lần, biểu đồ kết quả hiện ra đúng theo xác suất ấy.",
   "svg": {
    "type": "chart",
    "title": "Đo qubit 100 lần (số lần)",
    "items": [
     [
      "Kết quả 1",
      70
     ],
     [
      "Kết quả 0",
      30
     ]
    ],
    "note": "Hai cột cộng lại bằng 100 lần đo: kết quả 1 chiếm khoảng bảy phần mười."
   },
   "points": [
    [
     "Qubit mang xác suất",
     "Qubit là đơn vị thông tin của máy tính lượng tử. Khác bit cổ điển luôn cố định 0 hoặc 1, qubit trước khi đo được mô tả bằng xác suất cho mỗi kết quả, chẳng hạn bảy mươi phần trăm ra 1, ba mươi phần trăm ra 0."
    ],
    [
     "Đo một lần, kết quả ngẫu nhiên",
     "Đo qubit một lần, em nhận được hoặc 1 hoặc 0, không đoán chắc trước được dù xác suất nghiêng về 1. Đo một trăm lần như biểu đồ, khoảng bảy mươi lần ra 1, ba mươi lần ra 0, khớp xác suất ban đầu."
    ],
    [
     "Sức mạnh nằm ở cách tính khác",
     "Máy tính lượng tử xử lí xác suất của nhiều qubit cùng lúc, giải một số bài toán đặc biệt như mô phỏng phân tử, tối ưu phức tạp nhanh hơn hẳn máy thường. Soạn văn, xem phim, chơi trò chơi điện tử vẫn là việc của máy cổ điển."
    ],
    [
     "Công nghệ còn đang lớn lên",
     "Máy tính lượng tử hiện nay còn lớn, đắt, cần làm lạnh cực sâu và dễ nhiễu. Đây là hướng nghiên cứu hứa hẹn cho tương lai, không phải máy sẽ thay thế điện thoại của em trong vài năm tới."
    ]
   ],
   "remember": "Qubit khi đo cho kết quả 0 hoặc 1 theo xác suất; máy tính lượng tử mạnh ở một số bài toán đặc biệt, không phải mọi việc.",
   "ask": "Đo qubit xác suất bảy mươi phần trăm ra 1 đúng một lần, em chắc chắn được gì?",
   "teacher": "Đọc Bước 0 khoảng 4 phút, tung đồng xu lệch xác suất giả lập để lớp thấy đo một lần không chắc chắn. Lỗi hay gặp là tưởng máy tính lượng tử nhanh hơn máy thường ở mọi việc.",
   "next": "Qubit đã rõ ở mức ý tưởng; bài cuối cùng lập kế hoạch tự học công nghệ an toàn."
  },
  "10.10": {
   "open": "Muốn học một điều mới về máy tính mà không lạc vào tin sai hay việc nguy hiểm, em cần một kế hoạch tự học rõ ràng. Dựng kế hoạch và chấm điểm từng tiêu chí sẽ giúp em tự học bền vững.",
   "svg": {
    "type": "steps",
    "title": "Kế hoạch tự học an toàn",
    "items": [
     "Chọn nguồn|tin cậy",
     "Thử nghiệm nhỏ|an toàn",
     "Ghi chép|kết quả học được",
     "Hỏi người lớn|khi bí hoặc nguy hiểm"
    ],
    "note": "Đọc từ trên xuống: bốn bước giữ việc tự học vừa hiệu quả vừa an toàn."
   },
   "points": [
    [
     "Chọn nguồn tin cậy trước",
     "Sách giáo khoa, trang của trường, kênh giáo dục uy tín, tài liệu chính thức của nhà sản xuất là nguồn đáng tin. Video giật gân hứa hẹn mẹo hay, trang lạ đòi tải tệp cần cảnh giác và kiểm chứng như bài tin giả đã học."
    ],
    [
     "Thử nghiệm nhỏ và an toàn",
     "Học bằng thử nghiệm nhỏ trên mô phỏng, máy của mình, dữ liệu giả định. Không thử việc liên quan điện lưới, mở thiết bị, bẻ khóa phần mềm hay tài khoản của người khác. Thử nhỏ, sai cũng dễ sửa, không gây hậu quả lớn."
    ],
    [
     "Ghi chép để nhớ và tiến bộ",
     "Ghi lại điều học được, lỗi gặp phải, cách đã sửa vào sổ tay học tập. Ghi chép biến trải nghiệm rời rạc thành kiến thức tích lũy, và giúp em đặt câu hỏi rõ ràng khi cần nhờ thầy cô giải đáp."
    ],
    [
     "Hỏi người lớn khi cần",
     "Tự học không nghĩa là không bao giờ hỏi ai. Bí lâu, gặp nội dung lạ, yêu cầu nguy hiểm hay thông tin cá nhân, hãy dừng lại hỏi người lớn. Biết lúc nào cần giúp đỡ là một phần của năng lực tự học trưởng thành."
    ]
   ],
   "remember": "Tự học công nghệ an toàn gồm chọn nguồn tin cậy, thử nghiệm nhỏ, ghi chép kết quả và hỏi người lớn khi bí hoặc nguy hiểm.",
   "ask": "Điều công nghệ nào em muốn tự học trong tháng này?",
   "teacher": "Đọc Bước 0 khoảng 3 phút, cho lớp tự chấm kế hoạch tự học của mình theo bốn bước. Lỗi hay gặp là tưởng tự học nghĩa là không bao giờ cần hỏi ai. Nhấn hỏi người lớn khi gặp việc nguy hiểm.",
   "next": "Kho tri thức khép lại hành trình COSPUTER; em đã sẵn sàng đào sâu miền mình yêu thích nhất."
  }
 }
};
