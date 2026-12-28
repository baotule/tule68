/* COSPUTER — dữ liệu nút tri thức (100 nút sâu, 10 miền, mỗi miền 10 nút)
   Mỗi nút: code, title, grades, goal, model, scenario,
   predict {q, options, answer, explain}, misconception {wrong, right}, links, slug. */
window.COS_DATA = {
 "domains": [
  {
   "id": 1,
   "name": "Điện và mạch",
   "tag": "Nơi mọi cú nhấp chuột bắt đầu",
   "color": "#f59e0b",
   "status": "sau",
   "desc": "Từ công tắc điện đến transistor: máy tính suy nghĩ bằng dòng điện bật và tắt hàng tỉ lần mỗi giây.",
   "nodes": [
    {
     "code": "1.1",
     "title": "Nguồn điện",
     "grades": [
      3,
      4
     ],
     "model": "power",
     "goal": "Hiểu máy tính cần điện để hoạt động và nguồn điện biến đổi điện lưới thành mức an toàn cho linh kiện.",
     "scenario": "Rút phích cắm, máy để bàn tắt ngay còn máy xách tay vẫn chạy. Điện đi đâu, qua đâu?",
     "predict": {
      "q": "Bộ nguồn trong máy tính làm nhiệm vụ gì?",
      "options": [
       "Tăng điện lên 220V",
       "Biến điện lưới thành điện áp thấp an toàn cho linh kiện",
       "Lưu điện như pin"
      ],
      "answer": 1,
      "explain": "Linh kiện chỉ chịu điện áp thấp. Bộ nguồn biến đổi và ổn định điện lưới thành các mức an toàn."
     },
     "misconception": {
      "wrong": "Máy tính dùng trực tiếp điện lưới 220V cho mọi linh kiện.",
      "right": "Điện lưới phải qua bộ nguồn biến đổi thành điện áp thấp, ổn định mới nuôi được linh kiện."
     },
     "links": [
      "1.5",
      "1.2",
      "3.1"
     ],
     "slug": "nguon-dien"
    },
    {
     "code": "1.2",
     "title": "Công tắc và mạch kín",
     "grades": [
      3,
      4
     ],
     "model": "circuit",
     "goal": "Đóng/mở mạch điện đơn giản, hiểu mạch kín mới có dòng điện chạy qua.",
     "scenario": "Một công tắc nhỏ điều khiển cả bóng đèn. Dòng điện chỉ chạy khi mạch kín hoàn chỉnh.",
     "predict": {
      "q": "Mạch điện hở ở một chỗ thì điều gì xảy ra?",
      "options": [
       "Đèn sáng yếu đi",
       "Dòng điện dừng hẳn, đèn tắt",
       "Đèn sáng mạnh hơn"
      ],
      "answer": 1,
      "explain": "Dòng điện cần một vòng kín. Hở bất kì chỗ nào, dòng điện cũng không chạy được nữa."
     },
     "misconception": {
      "wrong": "Công tắc tạo ra điện cho bóng đèn.",
      "right": "Công tắc chỉ đóng/mở đường đi; nguồn điện mới cấp năng lượng cho mạch."
     },
     "links": [
      "1.1",
      "1.3",
      "1.4"
     ],
     "slug": "cong-tac-va-mach-kin"
    },
    {
     "code": "1.3",
     "title": "Transistor",
     "grades": [
      5
     ],
     "model": "transistor",
     "goal": "Transistor là công tắc điện tử siêu nhỏ, nền tảng của mọi chip máy tính.",
     "scenario": "Trong con chip của em có hàng tỉ công tắc tí hon bật tắt hàng tỉ lần mỗi giây.",
     "predict": {
      "q": "Transistor đóng/mở bằng cách nào?",
      "options": [
       "Bằng tay gạt cơ học",
       "Bằng điện áp ở cực cổng",
       "Bằng nam châm"
      ],
      "answer": 1,
      "explain": "Điện áp ở cực cổng điều khiển kênh dẫn: có điện áp thì dòng qua (1), không thì chặn (0). Không bộ phận chuyển động nên cực nhanh và bền."
     },
     "misconception": {
      "wrong": "Chip máy tính chứa các công tắc cơ học siêu nhỏ.",
      "right": "Transistor là công tắc điện tử thuần túy, điều khiển bằng điện áp, nhỏ tới vài nanomet."
     },
     "links": [
      "1.4",
      "2.1",
      "3.2"
     ],
     "slug": "transistor"
    },
    {
     "code": "1.4",
     "title": "Cổng logic",
     "grades": [
      5
     ],
     "model": "logic",
     "goal": "Ghép các cổng VÀ, HOẶC, KHÔNG để máy tính ra quyết định đúng/sai.",
     "scenario": "Máy tính không hiểu chữ “đúng/sai” như người — nó ghép các cổng logic để ra quyết định.",
     "predict": {
      "q": "Cổng VÀ (AND) cho đầu ra đúng khi nào?",
      "options": [
       "Một trong hai đầu đúng",
       "Cả hai đầu cùng đúng",
       "Hai đầu khác nhau"
      ],
      "answer": 1,
      "explain": "AND chỉ đúng khi cả hai cùng đúng. OR đúng khi ít nhất một đầu đúng, NOT đảo ngược, XOR đúng khi hai đầu khác nhau."
     },
     "misconception": {
      "wrong": "Máy tính suy nghĩ như con người.",
      "right": "Máy tính chỉ ghép các quyết định đúng/sai đơn giản với tốc độ cực cao, tạo cảm giác thông minh."
     },
     "links": [
      "1.3",
      "2.1",
      "8.1"
     ],
     "slug": "cong-logic"
    },
    {
     "code": "1.5",
     "title": "Pin và an toàn điện",
     "grades": [
      3,
      4,
      5
     ],
     "model": "battery",
     "goal": "Dùng pin và điện an toàn: không chạm tay ướt, không tự mở thiết bị.",
     "scenario": "Pin giúp máy chạy khi mất điện, nhưng pin hỏng và tay ướt chạm điện là nguy hiểm thật.",
     "predict": {
      "q": "Thấy pin phồng, nóng bất thường, em nên làm gì?",
      "options": [
       "Tự tháo ra xem",
       "Ngừng dùng và báo người lớn ngay",
       "Chọc cho xì hơi"
      ],
      "answer": 1,
      "explain": "Pin phồng là dấu hiệu hỏng nguy hiểm. Ngừng dùng, không tự tháo, báo thầy cô/bố mẹ xử lí đúng cách."
     },
     "misconception": {
      "wrong": "Pin nhỏ thì không nguy hiểm.",
      "right": "Pin hỏng có thể cháy nổ; điện qua tay ướt vào cơ thể gây điện giật. An toàn điện không có ngoại lệ."
     },
     "links": [
      "1.1",
      "7.3",
      "1.6"
     ],
     "slug": "pin-va-an-toan-dien"
    },
    {
     "code": "1.6",
     "title": "Tản nhiệt và bảo vệ linh kiện",
     "grades": [
      5
     ],
     "model": "thermal",
     "goal": "Linh kiện nóng lên khi làm việc; quạt và tản nhiệt giữ máy mát để chạy ổn định.",
     "scenario": "Máy chạy nặng thì nóng và chậm lại. Quạt trong máy không phải để làm mát cho em.",
     "predict": {
      "q": "Vì sao máy quá nóng lại chạy chậm?",
      "options": [
       "Chip tự giảm tốc để bảo vệ linh kiện",
       "Điện yếu đi khi nóng",
       "Màn hình mờ đi"
      ],
      "answer": 0,
      "explain": "Chip tự giảm tốc (throttle) khi quá nhiệt để tránh hỏng. Tản nhiệt tốt giữ hiệu năng ổn định."
     },
     "misconception": {
      "wrong": "Quạt quay to là máy đang hỏng.",
      "right": "Quạt quay nhanh khi tải nặng là bình thường; chỉ bất thường khi máy nóng, giật, tắt đột ngột."
     },
     "links": [
      "3.2",
      "1.5",
      "9.2"
     ],
     "slug": "tan-nhiet-va-bao-ve-linh-kien"
    },
    {
     "code": "1.7",
     "title": "Cảm biến và tín hiệu số",
     "grades": [
      5
     ],
     "model": "sensoradc",
     "slug": "cam-bien-va-tin-hieu-so",
     "goal": "Hiểu cảm biến biến đại lượng vật lí thành điện áp, rồi ADC biến điện áp thành số để máy ra quyết định.",
     "scenario": "Máy không cảm thấy nóng như người, nhưng quạt vẫn tự bật đúng lúc nhờ cảm biến nhiệt độ.",
     "predict": {
      "q": "Nhiệt độ tăng thì điện áp cảm biến LM35 thay đổi thế nào?",
      "options": [
       "Tăng 10 mV mỗi °C",
       "Giảm về 0",
       "Không đổi"
      ],
      "answer": 0,
      "explain": "LM35 cho khoảng 10 mV/°C: 25°C cho 250 mV, 32°C cho 320 mV. ADC đổi điện áp ấy thành mã số."
     },
     "misconception": {
      "wrong": "Máy tính cảm thấy nóng giống con người.",
      "right": "Cảm biến đo đại lượng vật lí, ADC đổi thành số, chương trình so số với ngưỡng để điều khiển quạt."
     },
     "links": [
      "1.6",
      "1.4",
      "2.1"
     ]
    },
    {
     "code": "1.8",
     "title": "Điện trở và định luật Ôm",
     "grades": [
      5
     ],
     "model": "ohm",
     "goal": "Tính dòng điện qua điện trở bằng I = V/R và hiểu điện trở bảo vệ linh kiện như LED.",
     "scenario": "LED nhỏ chỉ chịu dòng vừa phải. Kéo điện áp và điện trở xem khi nào LED sáng đẹp, khi nào quá dòng.",
     "predict": {
      "q": "Giữ điện áp 5 V, tăng điện trở từ 100 Ω lên 500 Ω thì dòng điện thế nào?",
      "options": [
       "Tăng gấp 5 lần",
       "Giảm còn một phần năm",
       "Không đổi"
      ],
      "answer": 1,
      "explain": "I = V/R: 5/100 = 50 mA, còn 5/500 = 10 mA. Điện trở càng lớn, dòng càng nhỏ."
     },
     "misconception": {
      "wrong": "Điện trở làm mất điện nên mạch yếu đi vô ích.",
      "right": "Điện trở giới hạn dòng đúng mức linh kiện chịu được và biến phần năng lượng thừa thành nhiệt."
     },
     "links": [
      "1.2",
      "1.3",
      "1.10"
     ],
     "slug": "dien-tro-va-dinh-luat-om"
    },
    {
     "code": "1.9",
     "title": "Mạch nối tiếp và song song",
     "grades": [
      4,
      5
     ],
     "model": "seriesparallel",
     "goal": "So sánh hai cách mắc đèn: nối tiếp chia điện áp, song song mỗi đèn nhận đủ điện áp.",
     "scenario": "Hai đèn giống hệt nhau, một nguồn 6 V. Mắc nối tiếp đèn mờ, mắc song song đèn sáng hơn — và tháo một đèn thì sao?",
     "predict": {
      "q": "Tháo một đèn trong mạch song song, đèn còn lại thế nào?",
      "options": [
       "Tắt theo vì mạch hở",
       "Vẫn sáng vì nhánh của nó vẫn kín",
       "Sáng gấp đôi"
      ],
      "answer": 1,
      "explain": "Mỗi nhánh song song là một vòng kín riêng nối thẳng tới nguồn, nên đèn còn lại vẫn đủ 6 V."
     },
     "misconception": {
      "wrong": "Hai đèn mắc kiểu nào cũng sáng như nhau vì cùng một nguồn.",
      "right": "Nối tiếp: điện áp chia đôi cho hai đèn. Song song: mỗi đèn nhận trọn điện áp nguồn nên sáng hơn và độc lập hơn."
     },
     "links": [
      "1.2",
      "1.8",
      "1.1"
     ],
     "slug": "mach-noi-tiep-va-song-song"
    },
    {
     "code": "1.10",
     "title": "Công suất và điện năng",
     "grades": [
      5
     ],
     "model": "energy",
     "goal": "Tính điện năng tiêu thụ theo kWh và tiền điện từ công suất, thời gian dùng và giá điện.",
     "scenario": "Máy tính, quạt, điều hòa ăn điện khác nhau. Chọn thiết bị, số giờ dùng mỗi ngày và giá điện để tính tiền một tháng.",
     "predict": {
      "q": "Thiết bị 100 W chạy 10 giờ tiêu thụ bao nhiêu điện năng?",
      "options": [
       "1 kWh",
       "10 kWh",
       "100 kWh"
      ],
      "answer": 0,
      "explain": "Điện năng = 100 W × 10 h = 1000 Wh = 1 kWh. Muốn ra kWh phải đổi W thành kW rồi nhân giờ."
     },
     "misconception": {
      "wrong": "Thiết bị công suất lớn lúc nào cũng tốn tiền hơn thiết bị nhỏ.",
      "right": "Tiền điện phụ thuộc cả công suất lẫn thời gian dùng: thiết bị nhỏ chạy cả ngày có thể tốn hơn thiết bị lớn chạy ít phút."
     },
     "links": [
      "1.1",
      "1.5",
      "10.8"
     ],
     "slug": "cong-suat-va-dien-nang"
    }
   ],
   "slug": "dien-va-mach"
  },
  {
   "id": 2,
   "name": "Dữ liệu",
   "tag": "Mọi thứ đều thành số 0 và 1",
   "color": "#0e9f6e",
   "status": "sau",
   "desc": "Chữ, hình, tiếng, video — trong máy tính tất cả đều là dãy bit. Miền này cho em tự tay biến đổi chúng.",
   "nodes": [
    {
     "code": "2.1",
     "title": "Bit và byte",
     "grades": [
      4,
      5
     ],
     "model": "bits",
     "goal": "Bit là đơn vị nhỏ nhất (0 hoặc 1); 8 bit ghép thành 1 byte đếm được 256 giá trị.",
     "scenario": "Em là kỹ sư tín hiệu: chỉ có đèn bật/tắt, hãy gửi các con số cho bạn ở phòng bên.",
     "predict": {
      "q": "Thêm 1 bit vào dãy thì số giá trị đếm được thay đổi thế nào?",
      "options": [
       "Tăng thêm 1",
       "Gấp đôi",
       "Gấp mười lần"
      ],
      "answer": 1,
      "explain": "Mỗi bit mới nhân đôi số tổ hợp: 1 bit → 2, 2 bit → 4, 3 bit → 8… 8 bit (1 byte) → 256 giá trị."
     },
     "misconception": {
      "wrong": "Bit và byte là một, chỉ khác cách gọi.",
      "right": "1 byte = 8 bit. Nhầm hai đơn vị này làm dung lượng lệch nhau 8 lần."
     },
     "links": [
      "2.2",
      "2.6",
      "1.3"
     ],
     "slug": "bit-va-byte"
    },
    {
     "code": "2.2",
     "title": "Mã chữ",
     "grades": [
      4,
      5
     ],
     "model": "charcode",
     "goal": "Mỗi kí tự được gán một mã số; gõ chữ là gửi dãy số cho máy tính lưu trữ.",
     "scenario": "Bàn phím của em thực ra không gửi chữ — nó gửi mã số. Hãy gõ thử và xem máy nhận được gì.",
     "predict": {
      "q": "Gõ thêm dấu tiếng Việt (ví dụ “á” thay vì “a”) thì dung lượng tệp chữ thay đổi thế nào?",
      "options": [
       "Không đổi",
       "Có thể tốn thêm byte",
       "Nhẹ đi một nửa"
      ],
      "answer": 1,
      "explain": "Chữ có dấu trong bảng mã UTF-8 thường tốn 2 byte, trong khi chữ không dấu chỉ tốn 1 byte."
     },
     "misconception": {
      "wrong": "Máy tính lưu chữ giống hệt chữ em nhìn thấy trên màn hình.",
      "right": "Máy chỉ lưu mã số của kí tự; phông chữ mới vẽ mã số thành hình chữ cho em xem."
     },
     "links": [
      "2.1",
      "2.6",
      "4.2"
     ],
     "slug": "ma-chu"
    },
    {
     "code": "2.3",
     "title": "Hình ảnh và điểm ảnh",
     "grades": [
      3,
      4,
      5
     ],
     "model": "pixels",
     "goal": "Ảnh số là lưới điểm ảnh; tăng độ phân giải và số màu làm ảnh nét hơn nhưng nặng hơn.",
     "scenario": "Em chụp ảnh lớp để gửi cho thầy. Ảnh càng nét càng đẹp — nhưng gửi mãi không xong. Vì sao?",
     "predict": {
      "q": "Tăng chiều rộng và chiều cao ảnh lên gấp đôi (số điểm ảnh gấp 4) thì dung lượng ảnh thô thay đổi thế nào?",
      "options": [
       "Gấp đôi",
       "Gấp 4 lần",
       "Không đổi"
      ],
      "answer": 1,
      "explain": "Dung lượng tỉ lệ với tổng số điểm ảnh. Rộng gấp đôi × cao gấp đôi = điểm ảnh gấp 4, dung lượng cũng gấp khoảng 4."
     },
     "misconception": {
      "wrong": "Ảnh mờ là do màn hình xấu.",
      "right": "Ảnh mờ thường do ít điểm ảnh; phóng to trên màn hình tốt vẫn mờ vì thiếu thông tin gốc."
     },
     "links": [
      "2.5",
      "3.2",
      "3.3"
     ],
     "slug": "hinh-anh-va-diem-anh"
    },
    {
     "code": "2.4",
     "title": "Âm thanh số",
     "grades": [
      5
     ],
     "model": "audio",
     "goal": "Âm thanh được đo mẫu hàng chục nghìn lần mỗi giây; lấy mẫu càng dày, tiếng càng thật và tệp càng nặng.",
     "scenario": "Em thu âm bài hát của lớp. Thu càng “thật” thì tệp càng phình to — hãy tìm điểm cân bằng.",
     "predict": {
      "q": "Tăng tần số lấy mẫu gấp đôi (đo âm thanh dày gấp đôi) thì dung lượng bản thu thay đổi thế nào?",
      "options": [
       "Gấp đôi",
       "Giảm một nửa",
       "Không đổi"
      ],
      "answer": 0,
      "explain": "Mỗi giây có gấp đôi số mẫu đo, mỗi mẫu tốn như nhau nên dung lượng gấp đôi."
     },
     "misconception": {
      "wrong": "Máy tính lưu nguyên sóng âm thanh thật vào tệp.",
      "right": "Máy chỉ lưu dãy số đo tại từng thời điểm; khi phát, loa dựng lại sóng từ các số đo đó."
     },
     "links": [
      "2.1",
      "2.5",
      "2.6"
     ],
     "slug": "am-thanh-so"
    },
    {
     "code": "2.5",
     "title": "Nén dữ liệu",
     "grades": [
      4,
      5
     ],
     "model": "compress",
     "goal": "Nén không mất dữ liệu gói gọn phần lặp lại; nén mất dữ liệu bỏ bớt chi tiết để nhẹ hơn nữa.",
     "scenario": "Ảnh lớp nặng quá không gửi nổi. Em nén lại — nhưng nén kiểu nào thì ảnh vẫn nguyên vẹn?",
     "predict": {
      "q": "Nén một bức ảnh bằng cách bỏ bớt chi tiết (như JPEG) rồi giải nén, ảnh có trở lại y hệt ban đầu không?",
      "options": [
       "Có, y hệt",
       "Không, chi tiết đã bỏ không lấy lại được",
       "Chỉ khi nén hai lần"
      ],
      "answer": 1,
      "explain": "Nén mất dữ liệu bỏ hẳn một phần thông tin. Giải nén chỉ dựng lại gần đúng, không bao giờ nguyên vẹn như gốc."
     },
     "misconception": {
      "wrong": "Nén càng mạnh càng tốt vì tệp càng nhẹ.",
      "right": "Nén mất dữ liệu quá tay làm ảnh vỡ hạt, tiếng rè. Phải cân bằng dung lượng và chất lượng."
     },
     "links": [
      "2.3",
      "2.4",
      "3.3"
     ],
     "slug": "nen-du-lieu"
    },
    {
     "code": "2.6",
     "title": "Dung lượng và đơn vị",
     "grades": [
      3,
      4,
      5
     ],
     "model": "units",
     "goal": "Đổi đơn vị byte – KB – MB – GB và ước lượng tệp nào chứa vừa vào thiết bị nào.",
     "scenario": "USB của thầy còn trống 2 GB. Cả lớp muốn chép ảnh và video vào — thứ gì chứa vừa?",
     "predict": {
      "q": "Một tệp 1.500 MB có chứa vừa vào USB trống 2 GB không?",
      "options": [
       "Vừa",
       "Không vừa",
       "Phải nén mới biết"
      ],
      "answer": 0,
      "explain": "2 GB ≈ 2.000 MB, lớn hơn 1.500 MB nên chứa vừa và còn dư khoảng 500 MB."
     },
     "misconception": {
      "wrong": "Số GB càng lớn máy càng chạy nhanh.",
      "right": "GB đo sức chứa (ổ cứng, RAM). Tốc độ còn phụ thuộc CPU, loại ổ và nhiều yếu tố khác."
     },
     "links": [
      "2.1",
      "3.2",
      "3.3"
     ],
     "slug": "dung-luong-va-don-vi"
    },
    {
     "code": "2.7",
     "title": "Bit kiểm tra lỗi",
     "grades": [
      5
     ],
     "model": "parity",
     "slug": "bit-kiem-tra-loi",
     "goal": "Hiểu bit chẵn lẻ giúp phát hiện một bit bị lật khi truyền, nhưng không phát hiện mọi lỗi.",
     "scenario": "Một bit bị nhiễu lật trên đường truyền; máy nhận cần biết gói dữ liệu đã hỏng.",
     "predict": {
      "q": "Lật đúng 2 bit trong gói có bit chẵn lẻ thì máy nhận thế nào?",
      "options": [
       "Luôn phát hiện",
       "Có thể không phát hiện vì tổng vẫn chẵn",
       "Tự sửa được ngay"
      ],
      "answer": 1,
      "explain": "Hai lần lật đưa tính chẵn lẻ về như cũ, nên kiểm tra đơn giản này bỏ sót. Hệ thật dùng mã mạnh hơn như CRC."
     },
     "misconception": {
      "wrong": "Có bit kiểm tra là dữ liệu không bao giờ sai.",
      "right": "Bit chẵn lẻ chỉ phát hiện một số lỗi, không sửa được và bỏ sót lỗi lật hai bit."
     },
     "links": [
      "2.1",
      "2.2",
      "6.2"
     ]
    },
    {
     "code": "2.8",
     "title": "Cộng số nhị phân và tràn số",
     "grades": [
      5
     ],
     "model": "binaryadd",
     "goal": "Cộng hai số nhị phân 4 bit có nhớ và nhận biết tràn số khi kết quả vượt sức chứa.",
     "scenario": "Máy tính cộng bằng các bit 0 và 1. Bấm chọn hai số, cộng từng cột và xem bit nhớ chạy sang cột bên trái.",
     "predict": {
      "q": "Cộng 1111 (15) với 0001 (1) trong ô nhớ 4 bit thì sao?",
      "options": [
       "Được 16, ghi vừa 4 bit",
       "Tràn số vì 16 cần 5 bit (10000)",
       "Được 0 và không có gì xảy ra"
      ],
      "answer": 1,
      "explain": "15 + 1 = 16 = 10000₂ cần 5 bit. Ô 4 bit chỉ chứa 0–15 nên xảy ra tràn số, bit nhớ cuối bị mất nếu không xử lí."
     },
     "misconception": {
      "wrong": "Máy tính chứa số lớn vô hạn nên không bao giờ tràn.",
      "right": "Mọi ô nhớ đều có độ dài cố định; vượt quá giới hạn sẽ tràn và phải dùng ô dài hơn."
     },
     "links": [
      "2.1",
      "1.4",
      "3.1"
     ],
     "slug": "cong-so-nhi-phan-va-tran-so"
    },
    {
     "code": "2.9",
     "title": "Ngăn xếp và hàng đợi",
     "grades": [
      4,
      5
     ],
     "model": "stackqueue",
     "goal": "Phân biệt ngăn xếp (vào sau ra trước) với hàng đợi (vào trước ra trước) và sức chứa có hạn.",
     "scenario": "Chồng đĩa: lấy đĩa trên cùng trước. Hàng xếp mua vé: người đến trước được phục vụ trước. Thử thêm và lấy phần tử ở cả hai cấu trúc.",
     "predict": {
      "q": "Thêm A, B, C vào ngăn xếp rồi lấy ra một phần tử, nhận được phần tử nào?",
      "options": [
       "A",
       "B",
       "C"
      ],
      "answer": 2,
      "explain": "Ngăn xếp theo nguyên tắc LIFO: vào sau ra trước, C vào cuối cùng nên ra đầu tiên. Hàng đợi thì ngược lại: A ra trước."
     },
     "misconception": {
      "wrong": "Ngăn xếp và hàng đợi chỉ khác nhau ở tên gọi.",
      "right": "Thứ tự lấy ra khác hẳn nhau: ngăn xếp LIFO, hàng đợi FIFO — chọn sai cấu trúc là chương trình chạy sai thứ tự."
     },
     "links": [
      "2.10",
      "4.3",
      "5.10"
     ],
     "slug": "ngan-xep-va-hang-doi"
    },
    {
     "code": "2.10",
     "title": "Bảng dữ liệu và truy vấn",
     "grades": [
      4,
      5
     ],
     "model": "database",
     "goal": "Hiểu bảng dữ liệu gồm hàng (bản ghi) và cột (trường), lọc bản ghi bằng điều kiện kết hợp.",
     "scenario": "Danh sách câu lạc bộ của trường nằm trong một bảng. Lọc theo lớp và câu lạc bộ để tìm đúng nhóm em cần.",
     "predict": {
      "q": "Lọc đồng thời Lớp = 5 VÀ Câu lạc bộ = Robot cho kết quả thế nào so với chỉ lọc Lớp = 5?",
      "options": [
       "Nhiều hàng hơn",
       "Ít hàng hơn hoặc bằng",
       "Luôn bằng nhau"
      ],
      "answer": 1,
      "explain": "Thêm điều kiện VÀ chỉ thu hẹp kết quả: hàng phải thỏa cả hai điều kiện mới được giữ lại."
     },
     "misconception": {
      "wrong": "Bảng dữ liệu chỉ là bảng kẻ ô để trình bày cho đẹp.",
      "right": "Bảng là cách tổ chức dữ liệu để máy tìm, lọc và đếm nhanh theo điều kiện — nền của mọi cơ sở dữ liệu."
     },
     "links": [
      "2.9",
      "4.2",
      "8.1"
     ],
     "slug": "bang-du-lieu-va-truy-van"
    }
   ],
   "slug": "du-lieu"
  },
  {
   "id": 3,
   "name": "Phần cứng",
   "tag": "Cơ thể của máy tính",
   "color": "#2563eb",
   "status": "sau",
   "desc": "CPU suy nghĩ, RAM là bàn làm việc, ổ cứng là tủ hồ sơ. Mở máy ra và vận hành từng bộ phận.",
   "nodes": [
    {
     "code": "3.1",
     "title": "CPU — bộ não xử lí",
     "grades": [
      4,
      5
     ],
     "model": "cpu",
     "goal": "CPU thực hiện chu trình lấy lệnh – giải mã – thực thi, hàng tỉ lần mỗi giây theo nhịp đồng hồ.",
     "scenario": "Cùng một bài toán, máy của bạn An xong trước máy của em. CPU nhanh hơn nghĩa là gì?",
     "predict": {
      "q": "CPU 3 GHz so với CPU 2 GHz (cùng loại) xử lí cùng một việc sẽ thế nào?",
      "options": [
       "Nhanh hơn khoảng 1,5 lần",
       "Nhanh gấp 3 lần",
       "Chậm hơn"
      ],
      "answer": 0,
      "explain": "3 tỉ nhịp/giây so với 2 tỉ nhịp/giây: tỉ lệ 3:2 nên nhanh hơn khoảng 1,5 lần, nếu mọi thứ khác như nhau."
     },
     "misconception": {
      "wrong": "CPU là cả cái thùng máy tính.",
      "right": "CPU chỉ là con chip xử lí nhỏ trong thùng máy; thùng máy còn chứa RAM, ổ cứng, bo mạch…"
     },
     "links": [
      "1.3",
      "3.2",
      "4.3"
     ],
     "slug": "cpu"
    },
    {
     "code": "3.2",
     "title": "RAM — bàn làm việc",
     "grades": [
      4,
      5
     ],
     "model": "ram",
     "goal": "RAM chứa chương trình đang chạy; RAM đầy thì máy phải mượn ổ cứng và chậm hẳn đi.",
     "scenario": "Em mở cùng lúc trình duyệt, trò chơi và phần mềm vẽ — máy bỗng ì ạch. Bàn làm việc đã chật.",
     "predict": {
      "q": "Tắt máy rồi bật lại, dữ liệu đang nằm trong RAM sẽ thế nào?",
      "options": [
       "Vẫn còn nguyên",
       "Mất hết vì RAM cần điện để giữ dữ liệu",
       "Chuyển sang ổ cứng"
      ],
      "answer": 1,
      "explain": "RAM là bộ nhớ tạm: mất điện là mất dữ liệu. Muốn giữ lâu dài phải lưu vào ổ cứng."
     },
     "misconception": {
      "wrong": "RAM càng lớn ổ cứng càng chứa được nhiều tệp.",
      "right": "RAM là bàn làm việc tạm thời; sức chứa tệp lâu dài là việc của ổ cứng."
     },
     "links": [
      "3.1",
      "3.3",
      "4.3"
     ],
     "slug": "ram"
    },
    {
     "code": "3.3",
     "title": "Ổ cứng — tủ hồ sơ",
     "grades": [
      3,
      4,
      5
     ],
     "model": "disk",
     "goal": "Ổ cứng lưu tệp lâu dài kể cả khi tắt máy; SSD nhanh hơn HDD nhiều lần khi mở và chép tệp.",
     "scenario": "Tủ hồ sơ của lớp sắp đầy ảnh và video. Em dọn gì, giữ gì, và vì sao máy mở tệp chậm?",
     "predict": {
      "q": "Chép cùng một tệp 1 GB, ổ SSD và ổ HDD khác nhau rõ nhất ở điểm nào?",
      "options": [
       "SSD chép nhanh hơn nhiều",
       "HDD chứa được nhiều hơn luôn luôn",
       "Không khác gì nhau"
      ],
      "answer": 0,
      "explain": "SSD không có đĩa quay cơ học nên đọc/ghi nhanh hơn HDD nhiều lần; dung lượng thì tùy từng ổ."
     },
     "misconception": {
      "wrong": "Xóa tệp khỏi màn hình là tệp biến mất khỏi máy ngay.",
      "right": "Tệp thường vào Thùng rác trước; chỉ khi dọn Thùng rác mới thật sự giải phóng dung lượng."
     },
     "links": [
      "2.6",
      "3.2",
      "4.2"
     ],
     "slug": "o-cung"
    },
    {
     "code": "3.4",
     "title": "Bo mạch và kết nối",
     "grades": [
      5
     ],
     "model": "board",
     "goal": "Bo mạch chủ là “thành phố” nối CPU, RAM, ổ cứng và các cổng kết nối với nhau.",
     "scenario": "Mở thùng máy ra: mọi linh kiện đều cắm vào một tấm mạch lớn. Tấm mạch ấy làm nhiệm vụ gì?",
     "predict": {
      "q": "Nếu rút RAM ra khỏi bo mạch, máy tính sẽ thế nào khi bật?",
      "options": [
       "Vẫn chạy bình thường",
       "Không khởi động được vào hệ điều hành",
       "Chỉ mất tiếng"
      ],
      "answer": 1,
      "explain": "Không có RAM, CPU không có chỗ chứa chương trình đang chạy nên máy không khởi động được."
     },
     "misconception": {
      "wrong": "Cắm linh kiện vào cổng nào cũng được, vừa là chạy.",
      "right": "Mỗi linh kiện có khe và chuẩn riêng; cắm sai chuẩn có thể không nhận hoặc hỏng thiết bị."
     },
     "links": [
      "3.1",
      "3.5",
      "3.6"
     ],
     "slug": "bo-mach-va-ket-noi"
    },
    {
     "code": "3.5",
     "title": "Thiết bị vào và ra",
     "grades": [
      3,
      4
     ],
     "model": "io",
     "goal": "Phân biệt thiết bị đưa dữ liệu vào máy (chuột, bàn phím) và đưa kết quả ra (màn hình, loa); một số làm cả hai.",
     "scenario": "Phòng Tin nhận một thùng thiết bị mới. Em phân loại giúp thầy: món nào đưa vào, món nào đưa ra?",
     "predict": {
      "q": "Màn hình cảm ứng thuộc nhóm nào?",
      "options": [
       "Chỉ thiết bị ra",
       "Chỉ thiết bị vào",
       "Cả vào và ra"
      ],
      "answer": 2,
      "explain": "Màn hình cảm ứng hiển thị kết quả (ra) và nhận chạm của ngón tay (vào) nên thuộc cả hai nhóm."
     },
     "misconception": {
      "wrong": "Máy in là thiết bị vào vì phải cho giấy vào.",
      "right": "Xét theo dữ liệu: máy in nhận dữ liệu từ máy tính và đưa bản in ra, nên là thiết bị ra."
     },
     "links": [
      "3.4",
      "5.3",
      "1.2"
     ],
     "slug": "thiet-bi-vao-va-ra"
    },
    {
     "code": "3.6",
     "title": "Lắp máy và chẩn đoán",
     "grades": [
      5
     ],
     "model": "build",
     "goal": "Chọn linh kiện cân bằng theo nhu cầu và ngân sách; chẩn đoán lỗi phần cứng theo triệu chứng.",
     "scenario": "Thầy có một khoản ngân sách để lắp máy cho phòng Tin. Em chọn cấu hình nào cho nhu cầu học tập?",
     "predict": {
      "q": "Máy chủ yếu để học và soạn thảo, nâng cấp nào đáng tiền nhất?",
      "options": [
       "Card đồ họa thật mạnh",
       "Ổ SSD và đủ RAM",
       "Màn hình thật to"
      ],
      "answer": 1,
      "explain": "Học tập cần mở máy, mở tệp nhanh và chạy nhiều ứng dụng: SSD + RAM đủ dùng hiệu quả hơn card đồ họa mạnh."
     },
     "misconception": {
      "wrong": "Cứ mua linh kiện mạnh nhất từng món là máy tốt nhất.",
      "right": "Cấu hình phải cân bằng: một món quá yếu sẽ kéo cả máy chậm, một món quá mạnh gây lãng phí."
     },
     "links": [
      "3.1",
      "3.2",
      "9.1"
     ],
     "slug": "lap-may-va-chan-doan"
    },
    {
     "code": "3.7",
     "title": "GPU — xử lí song song",
     "grades": [
      4,
      5
     ],
     "model": "gpu",
     "slug": "gpu-xu-li-song-song",
     "goal": "Hiểu GPU mạnh ở nhiều phép tính giống nhau cùng lúc, nhất là tô hàng triệu điểm ảnh.",
     "scenario": "Một khung hình 1080p có hơn hai triệu điểm ảnh cần tính màu rất nhanh.",
     "predict": {
      "q": "1080p60 cần xử lí khoảng bao nhiêu điểm ảnh mỗi giây?",
      "options": [
       "2 triệu",
       "124,4 triệu",
       "60 nghìn"
      ],
      "answer": 1,
      "explain": "1920×1080 = 2.073.600 điểm ảnh/khung; nhân 60 khung/giây được 124.416.000 điểm ảnh/giây."
     },
     "misconception": {
      "wrong": "GPU chỉ là CPU nhanh hơn cho mọi việc.",
      "right": "GPU giỏi việc song song giống nhau; việc tuần tự nhiều rẽ nhánh vẫn hợp CPU hơn."
     },
     "links": [
      "2.3",
      "3.1",
      "3.4"
     ]
    },
    {
     "code": "3.8",
     "title": "Bộ nhớ đệm cache",
     "grades": [
      5
     ],
     "model": "cache",
     "goal": "Hiểu cache giữ dữ liệu hay dùng ở gần CPU để giảm số lần phải chờ RAM.",
     "scenario": "CPU cần một dãy dữ liệu lặp lại. Cache nhỏ nhưng nhanh: trúng cache thì nhanh, trượt phải xuống RAM chờ lâu hơn.",
     "predict": {
      "q": "Dữ liệu vừa dùng xong thường được CPU tìm thấy ở đâu nhanh nhất?",
      "options": [
       "Ổ cứng",
       "Cache gần CPU",
       "Mạng Internet"
      ],
      "answer": 1,
      "explain": "Cache nằm sát CPU và giữ dữ liệu vừa dùng/hay dùng, nên truy cập nhanh hơn RAM nhiều lần."
     },
     "misconception": {
      "wrong": "Cache càng lớn vô hạn thì máy càng nhanh mãi.",
      "right": "Cache lớn hơn giúp trúng nhiều hơn nhưng đắt và chậm dần; máy thật dùng nhiều tầng cache cân bằng tốc độ và dung lượng."
     },
     "links": [
      "3.1",
      "3.2",
      "4.8"
     ],
     "slug": "bo-nho-dem-cache"
    },
    {
     "code": "3.9",
     "title": "Màn hình và tần số quét",
     "grades": [
      4,
      5
     ],
     "model": "refresh",
     "goal": "Hiểu tần số quét (Hz) là số khung hình màn hình vẽ lại mỗi giây và ảnh hưởng độ mượt chuyển động.",
     "scenario": "Quả bóng bay ngang màn hình: 30 Hz nhảy từng nấc, 120 Hz mượt hơn. Đổi tần số và đo thời gian mỗi khung hình.",
     "predict": {
      "q": "Màn hình 60 Hz vẽ một khung hình trong bao lâu?",
      "options": [
       "Khoảng 16,7 mili giây",
       "60 mili giây",
       "1 giây"
      ],
      "answer": 0,
      "explain": "Thời gian khung = 1000 ms / 60 ≈ 16,7 ms. Tần số càng cao, mỗi khung càng ngắn, chuyển động càng mượt."
     },
     "misconception": {
      "wrong": "Hz của màn hình và FPS của trò chơi là một thứ giống hệt nhau.",
      "right": "Hz là khả năng vẽ lại của màn hình; FPS là số khung máy tạo ra. Hai số này phối hợp mới cho hình mượt."
     },
     "links": [
      "2.3",
      "3.7",
      "3.5"
     ],
     "slug": "man-hinh-va-tan-so-quet"
    },
    {
     "code": "3.10",
     "title": "Hệ thống trên một chip (SoC)",
     "grades": [
      5
     ],
     "model": "soc",
     "goal": "Nhận biết SoC gom CPU, GPU, khối AI, xử lí ảnh và modem lên một chip, nhất là trong điện thoại.",
     "scenario": "Điện thoại mỏng mà làm được nhiều việc: chụp ảnh, chơi trò chơi điện tử, gọi mạng. Bật từng khối trong SoC và xem nhiệm vụ nào cần khối nào.",
     "predict": {
      "q": "Chụp ảnh và làm đẹp ảnh nhanh trên điện thoại nhờ khối nào trong SoC?",
      "options": [
       "Khối xử lí tín hiệu ảnh (ISP) cùng CPU/GPU",
       "Ổ cứng cơ học",
       "Quạt tản nhiệt"
      ],
      "answer": 0,
      "explain": "ISP chuyên xử lí dữ liệu từ cảm biến ảnh; CPU/GPU/NPU hỗ trợ thêm. Gom trên một chip giúp nhanh và tiết kiệm điện."
     },
     "misconception": {
      "wrong": "Điện thoại chỉ có một CPU làm mọi việc như máy tính để bàn thu nhỏ.",
      "right": "SoC là cả một hệ thống nhiều khối chuyên dụng trên một chip; mỗi khối giỏi một việc riêng."
     },
     "links": [
      "3.1",
      "3.7",
      "1.6"
     ],
     "slug": "he-thong-tren-mot-chip"
    }
   ],
   "slug": "phan-cung"
  },
  {
   "id": 4,
   "name": "Hệ điều hành",
   "tag": "Người quản gia của máy",
   "color": "#7c3aed",
   "status": "sau",
   "desc": "Hệ điều hành khởi động máy, sắp xếp tệp, điều phối chương trình và báo lỗi. Tập làm quản gia cùng nó.",
   "nodes": [
    {
     "code": "4.1",
     "title": "Khởi động máy",
     "grades": [
      4,
      5
     ],
     "model": "boot",
     "goal": "Khi bật máy, phần cứng tự kiểm tra rồi nạp hệ điều hành theo từng bước trước khi hiện màn hình chính.",
     "scenario": "Em bấm nút nguồn: màn hình đen vài giây rồi mới hiện biểu tượng. Máy đang làm gì trong lúc chờ?",
     "predict": {
      "q": "Bước nào diễn ra đầu tiên khi bật máy?",
      "options": [
       "Mở trình duyệt",
       "Phần cứng tự kiểm tra (POST)",
       "Đăng nhập tài khoản"
      ],
      "answer": 1,
      "explain": "Máy tự kiểm tra CPU, RAM, ổ cứng trước; mọi thứ ổn mới nạp hệ điều hành và hiện màn hình đăng nhập."
     },
     "misconception": {
      "wrong": "Bấm nút nguồn là hệ điều hành chạy ngay lập tức.",
      "right": "Trước hệ điều hành còn bước kiểm tra phần cứng và chương trình khởi động trong bo mạch."
     },
     "links": [
      "3.4",
      "4.5",
      "4.6"
     ],
     "slug": "khoi-dong-may"
    },
    {
     "code": "4.2",
     "title": "Tệp và thư mục",
     "grades": [
      3,
      4,
      5
     ],
     "model": "files",
     "goal": "Tổ chức tệp trong thư mục theo đường dẫn rõ ràng để tìm lại nhanh và không thất lạc bài làm.",
     "scenario": "Bài làm của cả lớp nằm lẫn lộn trên màn hình. Em sắp xếp lại thành thư mục cho dễ tìm nhé.",
     "predict": {
      "q": "Đường dẫn “Lop4/TinHoc/Bai1.docx” cho biết điều gì?",
      "options": [
       "Tệp Bai1.docx nằm trong thư mục TinHoc, trong thư mục Lop4",
       "Tệp nặng 4 MB",
       "Tệp do lớp 4 tạo lúc 1 giờ"
      ],
      "answer": 0,
      "explain": "Đường dẫn đọc từ ngoài vào trong: thư mục Lop4 chứa TinHoc, TinHoc chứa tệp Bai1.docx."
     },
     "misconception": {
      "wrong": "Đổi tên tệp .docx thành .jpg là biến nó thành ảnh.",
      "right": "Phần mở rộng chỉ là nhãn báo loại tệp; đổi nhãn không đổi nội dung, máy sẽ mở sai cách."
     },
     "links": [
      "3.3",
      "2.2",
      "7.3"
     ],
     "slug": "tep-va-thu-muc"
    },
    {
     "code": "4.3",
     "title": "Tiến trình và cửa sổ",
     "grades": [
      4,
      5
     ],
     "model": "process",
     "goal": "Mỗi chương trình đang chạy là một tiến trình chiếm CPU và RAM; chương trình treo cần được đóng đúng cách.",
     "scenario": "Một cửa sổ trò chơi đứng hình, bấm gì cũng không đáp. Em xử lí thế nào mà không tắt cả máy?",
     "predict": {
      "q": "Đóng một chương trình đang treo bằng trình quản lí tác vụ sẽ thế nào?",
      "options": [
       "Mất toàn bộ dữ liệu trên máy",
       "Chỉ chương trình đó dừng, dữ liệu chưa lưu trong nó có thể mất",
       "Máy tự tắt luôn"
      ],
      "answer": 1,
      "explain": "Kết thúc tiến trình chỉ dừng chương trình treo; phần chưa lưu của riêng nó có thể mất, các chương trình khác vẫn chạy."
     },
     "misconception": {
      "wrong": "Máy chậm là do có quá nhiều biểu tượng trên màn hình.",
      "right": "Máy chậm chủ yếu do chương trình đang chạy chiếm CPU/RAM, không phải số biểu tượng tắt."
     },
     "links": [
      "3.1",
      "3.2",
      "4.5"
     ],
     "slug": "tien-trinh-va-cua-so"
    },
    {
     "code": "4.4",
     "title": "Cài đặt và phân quyền",
     "grades": [
      4,
      5
     ],
     "model": "permission",
     "goal": "Mỗi ứng dụng chỉ nên được cấp quyền cần thiết: máy ảnh, micrô, vị trí, tệp — cấp thừa là rủi ro.",
     "scenario": "Một trò chơi vẽ tranh xin quyền xem vị trí và danh bạ của em. Em có đồng ý không?",
     "predict": {
      "q": "Ứng dụng đèn pin xin quyền đọc danh bạ. Lựa chọn an toàn nhất là gì?",
      "options": [
       "Đồng ý cho nhanh",
       "Từ chối vì đèn pin không cần danh bạ",
       "Gỡ luôn hệ điều hành"
      ],
      "answer": 1,
      "explain": "Nguyên tắc quyền tối thiểu: ứng dụng chỉ được cấp đúng quyền phục vụ chức năng của nó."
     },
     "misconception": {
      "wrong": "Cấp hết quyền thì ứng dụng chạy mượt hơn.",
      "right": "Quyền thừa không làm ứng dụng nhanh hơn, chỉ mở thêm đường cho dữ liệu cá nhân bị lộ."
     },
     "links": [
      "7.4",
      "7.1",
      "5.1"
     ],
     "slug": "cai-dat-va-phan-quyen"
    },
    {
     "code": "4.5",
     "title": "Lỗi hệ thống",
     "grades": [
      4,
      5
     ],
     "model": "errors",
     "goal": "Đọc thông báo lỗi để đoán nguyên nhân: thiếu dung lượng, sai mật khẩu, mất mạng hay chương trình treo.",
     "scenario": "Màn hình hiện thông báo lạ. Đừng bấm bừa — hãy đọc, đoán nguyên nhân rồi chọn cách xử lí.",
     "predict": {
      "q": "Thông báo “Ổ đĩa đầy” xuất hiện khi lưu bài. Việc nên làm trước tiên là gì?",
      "options": [
       "Tắt máy ngay",
       "Kiểm tra và dọn bớt tệp lớn không cần, dọn Thùng rác",
       "Đổi mật khẩu"
      ],
      "answer": 1,
      "explain": "Ổ đầy nghĩa là hết chỗ lưu; giải phóng dung lượng (tệp lớn, Thùng rác) rồi mới lưu lại được."
     },
     "misconception": {
      "wrong": "Thấy thông báo lỗi là máy đã hỏng nặng.",
      "right": "Phần lớn thông báo lỗi chỉ là nhắc việc cần xử lí: hết chỗ, sai mật khẩu, mất kết nối…"
     },
     "links": [
      "4.3",
      "3.6",
      "9.3"
     ],
     "slug": "loi-he-thong"
    },
    {
     "code": "4.6",
     "title": "Tắt máy an toàn",
     "grades": [
      3,
      4
     ],
     "model": "shutdown",
     "goal": "Phân biệt tắt máy, khởi động lại và chế độ ngủ; luôn lưu bài trước khi tắt để không mất dữ liệu.",
     "scenario": "Chuông reo hết tiết, bài vẽ của em chưa lưu. Em tắt máy thế nào cho an toàn?",
     "predict": {
      "q": "Rút phích điện đột ngột khi đang lưu bài có thể gây ra điều gì?",
      "options": [
       "Bài lưu nhanh hơn",
       "Tệp đang lưu bị hỏng, mất bài",
       "Không sao cả"
      ],
      "answer": 1,
      "explain": "Đang ghi dữ liệu mà mất điện, tệp có thể hỏng. Hãy lưu xong và tắt máy đúng cách."
     },
     "misconception": {
      "wrong": "Chế độ ngủ và tắt máy là một.",
      "right": "Ngủ giữ trạng thái trong RAM và vẫn tốn ít điện; tắt máy đóng hết chương trình và không tốn điện."
     },
     "links": [
      "4.1",
      "3.2",
      "1.5"
     ],
     "slug": "tat-may-an-toan"
    },
    {
     "code": "4.7",
     "title": "Chia lượt CPU",
     "grades": [
      5
     ],
     "model": "scheduler",
     "slug": "chia-luot-cpu",
     "goal": "Hiểu hệ điều hành chia thời gian CPU cho nhiều tiến trình để máy đáp ứng công bằng.",
     "scenario": "Nhạc vẫn phát trong lúc em vẽ và soạn thảo dù CPU phải chia lượt.",
     "predict": {
      "q": "Chia lượt giúp việc ngắn thế nào?",
      "options": [
       "Không phải chờ việc dài làm xong hết",
       "Làm CPU nhân đôi",
       "Xóa mọi thời gian chờ"
      ],
      "answer": 0,
      "explain": "Việc ngắn nhận lượt sớm nên xong sớm hơn; đổi lại máy phải chuyển việc nhiều lần hơn."
     },
     "misconception": {
      "wrong": "Nhiều chương trình chạy cùng lúc nghĩa là CPU làm mọi việc cùng một thời điểm.",
      "right": "Hệ điều hành chuyển lượt rất nhanh; lượng tử quá nhỏ gây nhiều lần chuyển việc."
     },
     "links": [
      "3.1",
      "4.3",
      "9.7"
     ]
    },
    {
     "code": "4.8",
     "title": "Bộ nhớ ảo và hoán đổi",
     "grades": [
      5
     ],
     "model": "virtualmem",
     "goal": "Hiểu hệ điều hành dùng bộ nhớ ảo và hoán đổi trang với ổ cứng khi RAM không đủ chỗ.",
     "scenario": "RAM chỉ có 4 khung trang mà chương trình cần nhiều trang hơn. Chạy dãy truy cập và đếm số lần lỗi trang.",
     "predict": {
      "q": "Khi trang cần dùng không có trong RAM, hệ điều hành làm gì?",
      "options": [
       "Tắt máy ngay",
       "Nạp trang từ ổ cứng vào RAM (lỗi trang)",
       "Xóa chương trình"
      ],
      "answer": 1,
      "explain": "Đó là lỗi trang: hệ điều hành nạp trang cần thiết từ ổ cứng, có thể đẩy một trang ít dùng ra ngoài. Nhiều lỗi trang làm máy chậm rõ rệt."
     },
     "misconception": {
      "wrong": "Bộ nhớ ảo làm RAM thật to lên vô hạn mà không tốn gì.",
      "right": "Bộ nhớ ảo mượn ổ cứng chậm hơn RAM nhiều lần; dùng quá mức khiến máy ì ạch vì hoán đổi liên tục."
     },
     "links": [
      "3.2",
      "3.8",
      "4.3"
     ],
     "slug": "bo-nho-ao-va-hoan-doi"
    },
    {
     "code": "4.9",
     "title": "Trình điều khiển thiết bị",
     "grades": [
      4,
      5
     ],
     "model": "driver",
     "goal": "Hiểu driver là phiên dịch viên giữa hệ điều hành và thiết bị phần cứng.",
     "scenario": "Cắm máy in mới mà máy không in được. Ghép đúng driver cho từng thiết bị và xem chuỗi lệnh đi qua đâu.",
     "predict": {
      "q": "Cài driver của máy in cho chuột thì điều gì xảy ra?",
      "options": [
       "Chuột chạy nhanh hơn",
       "Thiết bị không hoạt động đúng vì driver không khớp",
       "Máy tự sửa được"
      ],
      "answer": 1,
      "explain": "Mỗi thiết bị cần driver đúng của nó. Driver sai khiến hệ điều hành không ra lệnh đúng cách cho thiết bị."
     },
     "misconception": {
      "wrong": "Cắm thiết bị vào là máy tự hiểu mọi thiết bị trên đời.",
      "right": "Hệ điều hành nói chuyện với thiết bị qua driver; thiếu hoặc sai driver là thiết bị không dùng được dù còn tốt."
     },
     "links": [
      "3.5",
      "3.4",
      "4.5"
     ],
     "slug": "trinh-dieu-khien-thiet-bi"
    },
    {
     "code": "4.10",
     "title": "Cập nhật hệ điều hành",
     "grades": [
      4,
      5
     ],
     "model": "osupdate",
     "goal": "Hiểu cập nhật vá lỗ hổng bảo mật, cần sao lưu trước và không ngắt điện giữa chừng.",
     "scenario": "Bản cập nhật mới vá các lỗ hổng đã biết. Đi từng bước: sao lưu, tải, cài, khởi động lại — và thử tình huống mất điện giữa chừng trong mô phỏng an toàn.",
     "predict": {
      "q": "Vì sao nên cập nhật hệ điều hành khi có bản vá bảo mật?",
      "options": [
       "Để máy nặng hơn",
       "Để bịt các lỗ hổng kẻ xấu đã biết cách khai thác",
       "Để đổi màu màn hình"
      ],
      "answer": 1,
      "explain": "Lỗ hổng đã công bố là đường kẻ xấu có thể lợi dụng; bản vá bịt các đường đó. Sao lưu trước giúp khôi phục nếu sự cố xảy ra."
     },
     "misconception": {
      "wrong": "Cập nhật chỉ thêm tính năng mới, bỏ qua cũng không sao.",
      "right": "Nhiều bản cập nhật là vá bảo mật quan trọng; trì hoãn lâu làm máy dễ bị tấn công hơn."
     },
     "links": [
      "4.5",
      "7.3",
      "7.8"
     ],
     "slug": "cap-nhat-he-dieu-hanh"
    }
   ],
   "slug": "he-dieu-hanh"
  },
  {
   "id": 5,
   "name": "Phần mềm",
   "tag": "Những chương trình phục vụ em",
   "color": "#db2777",
   "status": "sau",
   "desc": "Ứng dụng, trình duyệt, giao diện và vòng đời một chương trình — từ ý tưởng đến tay người dùng.",
   "nodes": [
    {
     "code": "5.1",
     "title": "Ứng dụng",
     "grades": [
      3,
      4
     ],
     "model": "apps",
     "goal": "Ứng dụng là chương trình phục vụ một việc cụ thể: vẽ, viết, học, chơi.",
     "scenario": "Một máy tính làm được nhiều việc nhờ nhiều ứng dụng, mỗi ứng dụng chuyên một nghề.",
     "predict": {
      "q": "Ứng dụng khác hệ điều hành ở điểm nào?",
      "options": [
       "Ứng dụng phục vụ một việc cụ thể, hệ điều hành quản lí toàn máy",
       "Không khác gì nhau",
       "Ứng dụng quan trọng hơn hệ điều hành"
      ],
      "answer": 0,
      "explain": "Hệ điều hành là nền quản lí phần cứng; ứng dụng chạy trên nền đó để phục vụ từng việc: vẽ, viết, tính, lập trình."
     },
     "misconception": {
      "wrong": "Máy tính chỉ cần một chương trình duy nhất.",
      "right": "Mỗi việc cần công cụ riêng; hệ điều hành điều phối nhiều ứng dụng cùng chạy."
     },
     "links": [
      "4.1",
      "5.6",
      "3.3"
     ],
     "slug": "ung-dung"
    },
    {
     "code": "5.2",
     "title": "Trình duyệt web",
     "grades": [
      4,
      5
     ],
     "model": "browser",
     "goal": "Trình duyệt tải trang web về và vẽ lên màn hình; tab, dấu trang, lịch sử hoạt động ra sao.",
     "scenario": "Gõ một địa chỉ, vài giây chờ đợi — trình duyệt đã làm cả chuỗi việc phía sau màn hình.",
     "predict": {
      "q": "Mở lại trang vừa xem thường nhanh hơn vì sao?",
      "options": [
       "Máy chủ chạy nhanh hơn",
       "Trình duyệt dùng bản sao trong bộ nhớ đệm",
       "Trang web nhẹ đi"
      ],
      "answer": 1,
      "explain": "Trình duyệt lưu bản sao phần không đổi trong bộ nhớ đệm, lần sau không phải tải lại tất cả."
     },
     "misconception": {
      "wrong": "Trang web nằm sẵn trong trình duyệt.",
      "right": "Trang nằm trên máy chủ; trình duyệt xin bản sao về rồi vẽ lên màn hình."
     },
     "links": [
      "6.3",
      "6.4",
      "5.3"
     ],
     "slug": "trinh-duyet-web"
    },
    {
     "code": "5.3",
     "title": "Giao diện người dùng",
     "grades": [
      4,
      5
     ],
     "model": "ui",
     "goal": "Nút bấm, biểu tượng, menu được thiết kế để người dùng đoán được cách dùng.",
     "scenario": "Biểu tượng thùng rác ai cũng hiểu ngay. Giao diện tốt tự giải thích cách dùng.",
     "predict": {
      "q": "Nút bấm trên điện thoại nên lớn khoảng bao nhiêu để chạm không nhầm?",
      "options": [
       "Càng nhỏ càng đẹp",
       "Từ khoảng 44px trở lên",
       "Bằng đầu kim"
      ],
      "answer": 1,
      "explain": "Ngón tay cần vùng chạm đủ lớn, khoảng 44px trở lên, kèm biểu tượng quen thuộc và nhãn rõ ràng."
     },
     "misconception": {
      "wrong": "Giao diện đẹp là giao diện nhiều màu nhất.",
      "right": "Giao diện tốt là người dùng đoán đúng cách dùng ngay lần đầu, ít bấm nhầm."
     },
     "links": [
      "5.1",
      "8.3",
      "4.3"
     ],
     "slug": "giao-dien-nguoi-dung"
    },
    {
     "code": "5.4",
     "title": "Kiểm thử chương trình",
     "grades": [
      5
     ],
     "model": "testing",
     "goal": "Chương trình phải được thử với nhiều tình huống để tìm lỗi trước khi đến tay người dùng.",
     "scenario": "Chương trình chạy đúng với dữ liệu bình thường chưa chắc đã đúng. Hãy cố làm nó gãy.",
     "predict": {
      "q": "Kiểm thử tốt nhất thiết phải thử điều gì?",
      "options": [
       "Chỉ dữ liệu đẹp, đúng chuẩn",
       "Cả trường hợp biên: 0, vượt thang, để trống",
       "Chỉ thử một lần"
      ],
      "answer": 1,
      "explain": "Lỗi hay trốn ở trường hợp biên. Thử dữ liệu sai, trống, cực trị mới tìm được lỗi trước người dùng."
     },
     "misconception": {
      "wrong": "Chạy thử một lần thấy đúng là chương trình đúng.",
      "right": "Một lần đúng không chứng minh gì; cần bộ ca kiểm thử bao phủ tình huống thường và biên."
     },
     "links": [
      "5.6",
      "8.4",
      "9.3"
     ],
     "slug": "kiem-thu-chuong-trinh"
    },
    {
     "code": "5.5",
     "title": "Bản quyền phần mềm",
     "grades": [
      4,
      5
     ],
     "model": "license",
     "goal": "Phần mềm có chủ sở hữu; dùng phần mềm có bản quyền và tôn trọng công sức người làm ra.",
     "scenario": "Phần mềm có chủ sở hữu như sách có tác giả. “Tải miễn phí” không phải lúc nào cũng đúng.",
     "predict": {
      "q": "Dùng bản bẻ khóa của phần mềm trả tiền có sao không?",
      "options": [
       "Không sao, ai cũng làm",
       "Vi phạm bản quyền và dễ dính mã độc",
       "Chỉ sai khi bị phát hiện"
      ],
      "answer": 1,
      "explain": "Phần mềm là công sức của người làm ra; giấy phép quy định cách dùng hợp lệ. Bản bẻ khóa còn hay kèm mã độc."
     },
     "misconception": {
      "wrong": "Trên Internet cái gì tải được là miễn phí hợp lệ.",
      "right": "Tải được không nghĩa là được phép dùng; phải xem giấy phép của phần mềm/tác phẩm."
     },
     "links": [
      "7.4",
      "5.6",
      "8.5"
     ],
     "slug": "ban-quyen-phan-mem"
    },
    {
     "code": "5.6",
     "title": "Vòng đời một chương trình",
     "grades": [
      5
     ],
     "model": "lifecycle",
     "goal": "Từ ý tưởng, viết mã, kiểm thử, phát hành đến cập nhật: chương trình sống và lớn lên ra sao.",
     "scenario": "Chương trình không sinh ra là hoàn hảo. Nó sống, lớn lên và phải cập nhật suốt đời.",
     "predict": {
      "q": "Vì sao phần mềm cứ phải cập nhật mãi?",
      "options": [
       "Để làm phiền người dùng",
       "Vá lỗi, bảo mật và thích ứng thiết bị mới",
       "Vì bản cũ tự hỏng theo lịch"
      ],
      "answer": 1,
      "explain": "Người dùng phát hiện lỗi mới, lỗ hổng bảo mật xuất hiện, thiết bị thay đổi — cập nhật giữ chương trình an toàn và hữu ích."
     },
     "misconception": {
      "wrong": "Phát hành xong là chương trình hoàn thành vĩnh viễn.",
      "right": "Phát hành chỉ là một giai đoạn; bảo trì và cập nhật chiếm phần lớn vòng đời phần mềm."
     },
     "links": [
      "5.4",
      "7.1",
      "4.6"
     ],
     "slug": "vong-doi-mot-chuong-trinh"
    },
    {
     "code": "5.7",
     "title": "Thuật toán tìm kiếm nhị phân",
     "grades": [
      4,
      5
     ],
     "model": "binarysearch",
     "slug": "thuat-toan-tim-kiem-nhi-phan",
     "goal": "Hiểu thuật toán loại bỏ một nửa khả năng sau mỗi lần so sánh khi dữ liệu đã sắp xếp.",
     "scenario": "Tìm một số trong 1–100 mà không cần đoán từng số từ đầu.",
     "predict": {
      "q": "Đoán một số bí mật trong 1–100, cách nào tìm nhanh nhất?",
      "options": [
       "Đoán lần lượt 1, 2, 3, 4…",
       "Luôn đoán giữa vùng còn lại, loại một nửa sau mỗi lần",
       "Đoán ngược 100, 99, 98…"
      ],
      "answer": 1,
      "explain": "Mỗi lần đoán ở giữa vùng còn khả thi và loại bỏ một nửa không chứa đáp án."
     },
     "misconception": {
      "wrong": "Tìm nhị phân dùng được trên mọi dãy.",
      "right": "Dãy phải được sắp xếp trước; nếu chưa sắp xếp, thuật toán có thể bỏ sót đáp án."
     },
     "links": [
      "5.4",
      "1.4",
      "2.1"
     ]
    },
    {
     "code": "5.8",
     "title": "Biến và gán giá trị",
     "grades": [
      3,
      4,
      5
     ],
     "model": "variables",
     "goal": "Dùng biến để lưu và thay đổi giá trị như điểm số, số mạng trong trò chơi.",
     "scenario": "Trò chơi cần nhớ điểm và số mạng. Chạy từng lệnh gán, cộng điểm, trừ mạng và xem giá trị biến thay đổi ra sao.",
     "predict": {
      "q": "Biến diem đang là 7, chạy lệnh diem = diem + 3 thì diem thành bao nhiêu?",
      "options": [
       "7",
       "10",
       "3"
      ],
      "answer": 1,
      "explain": "Máy lấy giá trị cũ 7 cộng 3 được 10 rồi gán lại vào diem. Dấu = ở đây là lệnh gán, không phải phép so sánh."
     },
     "misconception": {
      "wrong": "Biến là một số cố định không bao giờ thay đổi được.",
      "right": "Biến là ô nhớ có tên, giá trị thay đổi được trong lúc chương trình chạy — đó là sức mạnh của nó."
     },
     "links": [
      "5.9",
      "5.10",
      "2.1"
     ],
     "slug": "bien-va-gan-gia-tri"
    },
    {
     "code": "5.9",
     "title": "Điều kiện rẽ nhánh",
     "grades": [
      4,
      5
     ],
     "model": "condition",
     "goal": "Dùng câu lệnh điều kiện để chương trình chọn đường đi khác nhau theo dữ kiện.",
     "scenario": "Đạt từ 8 điểm thì nhận huy hiệu, chưa đạt thì luyện thêm. Kéo điểm số và xem chương trình rẽ theo nhánh nào.",
     "predict": {
      "q": "Điều kiện diem >= 8 đúng khi diem bằng bao nhiêu?",
      "options": [
       "Chỉ khi diem lớn hơn 8",
       "Khi diem bằng 8 hoặc lớn hơn 8",
       "Khi diem nhỏ hơn 8"
      ],
      "answer": 1,
      "explain": "Kí hiệu >= nghĩa là lớn hơn hoặc bằng, nên diem = 8 vẫn đúng và đi nhánh nhận huy hiệu."
     },
     "misconception": {
      "wrong": "Chương trình luôn chạy mọi dòng lệnh từ trên xuống dưới.",
      "right": "Điều kiện cho chương trình rẽ nhánh: chỉ một trong các nhánh được chạy tùy dữ kiện lúc đó."
     },
     "links": [
      "5.8",
      "5.10",
      "1.4"
     ],
     "slug": "dieu-kien-re-nhanh"
    },
    {
     "code": "5.10",
     "title": "Vòng lặp",
     "grades": [
      4,
      5
     ],
     "model": "loops",
     "goal": "Dùng vòng lặp để lặp lại thao tác nhiều lần và tính tổng bằng công thức kiểm chứng.",
     "scenario": "Vẽ 12 ngôi sao hay cộng các số 1 đến 12: viết một lần, lặp nhiều lần. Chạy từng vòng và đối chiếu tổng với công thức.",
     "predict": {
      "q": "Tổng các số từ 1 đến 10 bằng bao nhiêu?",
      "options": [
       "45",
       "55",
       "100"
      ],
      "answer": 1,
      "explain": "Tổng 1..n = n(n+1)/2 nên 10×11/2 = 55. Vòng lặp cộng dồn cho cùng kết quả."
     },
     "misconception": {
      "wrong": "Vòng lặp chạy mãi cũng không sao, máy tự dừng khi mệt.",
      "right": "Vòng lặp không có điều kiện dừng sẽ chạy vô hạn và treo chương trình; luôn phải có cách kết thúc."
     },
     "links": [
      "5.8",
      "5.9",
      "9.8"
     ],
     "slug": "vong-lap"
    }
   ],
   "slug": "phan-mem"
  },
  {
   "id": 6,
   "name": "Mạng và Internet",
   "tag": "Máy tính nối với thế giới",
   "color": "#0891b2",
   "status": "sau",
   "desc": "Gói tin chạy qua mạng lớp học, qua Internet toàn cầu để mang trang web và thư về máy của em.",
   "nodes": [
    {
     "code": "6.1",
     "title": "Mạng máy tính",
     "grades": [
      4,
      5
     ],
     "model": "network",
     "goal": "Nối các máy lại để chia sẻ tệp, máy in và Internet trong lớp học.",
     "scenario": "Phòng Tin có một máy in mà cả lớp cùng dùng. Một dây lỏng có thể làm cả dãy mất kết nối — hãy tìm chặng đứt.",
     "predict": {
      "q": "Tắt đường Internet thì cả lớp còn in chung được không?",
      "options": [
       "Không in được nữa",
       "Vẫn in được nhờ mạng nội bộ",
       "Chỉ máy giáo viên in được"
      ],
      "answer": 1,
      "explain": "In chung dùng mạng nội bộ qua bộ chuyển mạch, không cần Internet. Internet chỉ là đường ra thế giới bên ngoài."
     },
     "misconception": {
      "wrong": "Không có Internet là máy tính hoàn toàn vô dụng.",
      "right": "Mạng nội bộ vẫn chia sẻ tệp và máy in; nhiều việc trong lớp không cần Internet."
     },
     "links": [
      "6.6",
      "9.2",
      "6.2"
     ],
     "slug": "mang-may-tinh"
    },
    {
     "code": "6.2",
     "title": "Gói tin và tuyến đường",
     "grades": [
      5
     ],
     "model": "packets",
     "goal": "Dữ liệu được chia thành gói nhỏ, đi nhiều đường khác nhau rồi ghép lại ở nơi đến.",
     "scenario": "Em gửi một bức ảnh cho bạn ở tỉnh khác. Ảnh không đi nguyên khối — nó bị chia thành nhiều gói nhỏ.",
     "predict": {
      "q": "Một tuyến đường trên Internet bị đứt, bức ảnh có tới nơi không?",
      "options": [
       "Mất hẳn",
       "Các gói tìm đường vòng và vẫn tới",
       "Phải gửi lại từ đầu bằng tay"
      ],
      "answer": 1,
      "explain": "Mỗi gói mang địa chỉ và số thứ tự; bộ định tuyến chọn đường còn thông, máy nhận ghép lại đúng thứ tự."
     },
     "misconception": {
      "wrong": "Dữ liệu đi một đường thẳng duy nhất từ máy này sang máy kia.",
      "right": "Gói tin đi qua nhiều chặng, có thể khác đường nhau, rồi mới ghép lại ở nơi đến."
     },
     "links": [
      "6.1",
      "6.3",
      "2.5"
     ],
     "slug": "goi-tin-va-tuyen-duong"
    },
    {
     "code": "6.3",
     "title": "DNS — danh bạ Internet",
     "grades": [
      5
     ],
     "model": "dns",
     "goal": "DNS dịch tên miền dễ nhớ thành địa chỉ số của máy chủ.",
     "scenario": "Em gõ tên trang web dễ nhớ, nhưng máy tính chỉ tìm đường bằng địa chỉ số. Ai dịch giúp?",
     "predict": {
      "q": "Mở lại một trang vừa mở xong thường nhanh hơn vì sao?",
      "options": [
       "Máy chủ chạy nhanh hơn",
       "Địa chỉ đã nhớ trong bộ nhớ đệm",
       "Trang web nhẹ đi"
      ],
      "answer": 1,
      "explain": "Lần đầu máy hỏi DNS để dịch tên thành địa chỉ số, rồi nhớ vào bộ nhớ đệm cho lần sau."
     },
     "misconception": {
      "wrong": "Tên miền và địa chỉ số là một.",
      "right": "Tên miền là tên dễ nhớ cho người; địa chỉ số mới là địa chỉ máy tính dùng để tìm máy chủ."
     },
     "links": [
      "6.4",
      "7.2",
      "6.2"
     ],
     "slug": "dns"
    },
    {
     "code": "6.4",
     "title": "Website và máy chủ",
     "grades": [
      4,
      5
     ],
     "model": "webserver",
     "goal": "Trang web nằm trên máy chủ luôn bật; trình duyệt xin và nhận bản sao về hiển thị.",
     "scenario": "Trang web em xem không nằm trong máy của em. Nó được gửi từ một máy chủ luôn bật ở nơi khác.",
     "predict": {
      "q": "Tắt máy của em thì trang web có biến mất khỏi Internet không?",
      "options": [
       "Có, trang mất theo",
       "Không, bản gốc vẫn trên máy chủ",
       "Chỉ mất một nửa"
      ],
      "answer": 1,
      "explain": "Trình duyệt chỉ nhận bản sao để hiển thị. Bản gốc nằm trên máy chủ nên người khác vẫn xem được."
     },
     "misconception": {
      "wrong": "Trang web nằm sẵn trong mọi máy tính.",
      "right": "Máy chủ giữ bản gốc và gửi bản sao cho từng người mở trang."
     },
     "links": [
      "6.3",
      "6.5",
      "5.1"
     ],
     "slug": "website-va-may-chu"
    },
    {
     "code": "6.5",
     "title": "Thư điện tử và đám mây",
     "grades": [
      4,
      5
     ],
     "model": "cloudmail",
     "goal": "Gửi thư, lưu tệp trên đám mây và đồng bộ giữa các thiết bị.",
     "scenario": "Bài làm của em có thể xuất hiện trên máy tính bảng mà không cần chép tay. Bí mật nằm ở máy chủ đám mây.",
     "predict": {
      "q": "Gửi thư khi mất mạng thì thư đi đâu?",
      "options": [
       "Vẫn tới nơi ngay",
       "Nằm chờ trong hộp thư đi",
       "Bị xóa mất"
      ],
      "answer": 1,
      "explain": "Thư chờ trong hộp thư đi; có mạng trở lại, máy tự gửi và đồng bộ lên đám mây."
     },
     "misconception": {
      "wrong": "Đám mây là nơi chứa vô hình trên trời.",
      "right": "Đám mây là máy chủ thật trong trung tâm dữ liệu, do một tổ chức vận hành và bảo vệ."
     },
     "links": [
      "7.3",
      "6.4",
      "7.4"
     ],
     "slug": "thu-dien-tu-va-dam-may"
    },
    {
     "code": "6.6",
     "title": "Wi-Fi và mạng không dây",
     "grades": [
      4,
      5
     ],
     "model": "wifi",
     "goal": "Sóng vô tuyến mang dữ liệu thay dây cáp; vì sao càng xa bộ phát sóng càng yếu.",
     "scenario": "Góc cuối lớp sóng Wi-Fi yếu hơn bàn đầu. Khoảng cách và bức tường đang làm gì với sóng?",
     "predict": {
      "q": "Cách sửa sóng yếu ở góc lớp hiệu quả nhất là gì?",
      "options": [
       "Tăng độ sáng màn hình",
       "Dời bộ phát tới vị trí thoáng, gần hơn",
       "Đổi hình nền máy"
      ],
      "answer": 1,
      "explain": "Sóng vô tuyến yếu dần theo khoảng cách và bị tường hấp thụ. Vị trí bộ phát quyết định vùng phủ sóng."
     },
     "misconception": {
      "wrong": "Wi-Fi mạnh yếu chỉ do gói cước Internet.",
      "right": "Cùng một gói cước, vị trí đặt bộ phát và vật cản làm tốc độ từng góc phòng khác hẳn nhau."
     },
     "links": [
      "6.1",
      "1.5",
      "9.2"
     ],
     "slug": "wi-fi"
    },
    {
     "code": "6.7",
     "title": "Băng thông và độ trễ",
     "grades": [
      4,
      5
     ],
     "model": "bandwidth",
     "slug": "bang-thong-va-do-tre",
     "goal": "Phân biệt MB, Mbps và ms; ước lượng thời gian tải và chia sẻ đường truyền.",
     "scenario": "Mạng ghi 100 Mbps nhưng tệp 100 MB không tải xong trong một giây.",
     "predict": {
      "q": "Tệp 100 MB trên đường 100 Mbps cần ít nhất bao lâu?",
      "options": [
       "1 giây",
       "8 giây",
       "100 giây"
      ],
      "answer": 1,
      "explain": "100 MB = 800 Mb; 800/100 = 8 giây ở điều kiện lí tưởng."
     },
     "misconception": {
      "wrong": "100 Mbps nghĩa là tải 100 MB mỗi giây.",
      "right": "Mbps đếm bit, MB đếm byte; 1 byte = 8 bit, chưa kể hao phí và chia sẻ."
     },
     "links": [
      "2.6",
      "6.2",
      "6.6"
     ]
    },
    {
     "code": "6.8",
     "title": "Địa chỉ IP và mạng con",
     "grades": [
      5
     ],
     "model": "ipaddress",
     "goal": "Đọc địa chỉ IPv4 gồm 4 số 0–255 và kiểm tra hai máy có cùng mạng con /24 hay không.",
     "scenario": "Mỗi máy trong mạng có một địa chỉ IP. Đặt địa chỉ cho hai máy và xem chúng có gửi trực tiếp cho nhau được không.",
     "predict": {
      "q": "Địa chỉ 192.168.1.300 có hợp lệ không?",
      "options": [
       "Hợp lệ",
       "Không, mỗi phần chỉ từ 0 đến 255",
       "Hợp lệ nếu mạng nhanh"
      ],
      "answer": 1,
      "explain": "Mỗi octet của IPv4 là 8 bit nên chỉ chứa 0–255. Số 300 vượt quá giới hạn đó."
     },
     "misconception": {
      "wrong": "Địa chỉ IP là địa chỉ nhà của người dùng máy tính.",
      "right": "IP là địa chỉ logic của thiết bị trên mạng, có thể thay đổi khi đổi mạng; nó không phải địa chỉ nhà của con người."
     },
     "links": [
      "6.1",
      "6.3",
      "6.2"
     ],
     "slug": "dia-chi-ip-va-mang-con"
    },
    {
     "code": "6.9",
     "title": "HTTPS và mã hóa",
     "grades": [
      5
     ],
     "model": "https",
     "goal": "Phân biệt HTTP gửi chữ rõ với HTTPS mã hóa, và vai trò chứng chỉ xác thực máy chủ.",
     "scenario": "Đăng nhập qua Wi-Fi công cộng: kẻ nghe lén trên đường truyền nhìn thấy gì? So sánh HTTP và HTTPS từng bước.",
     "predict": {
      "q": "HTTPS giúp điều gì trên đường truyền?",
      "options": [
       "Làm mạng nhanh gấp đôi",
       "Mã hóa nội dung để kẻ nghe lén không đọc được",
       "Xóa mọi quảng cáo"
      ],
      "answer": 1,
      "explain": "HTTPS mã hóa dữ liệu giữa trình duyệt và máy chủ, đồng thời chứng chỉ giúp chắc chắn đang nói chuyện đúng máy chủ."
     },
     "misconception": {
      "wrong": "Có ổ khóa HTTPS là trang web chắc chắn tốt, không lừa đảo.",
      "right": "HTTPS chỉ bảo đảm đường truyền kín và đúng máy chủ; trang lừa đảo vẫn có thể có HTTPS. Vẫn phải kiểm tra tên miền và nội dung."
     },
     "links": [
      "6.4",
      "5.2",
      "7.2"
     ],
     "slug": "https-va-ma-hoa"
    },
    {
     "code": "6.10",
     "title": "Cáp quang",
     "grades": [
      5
     ],
     "model": "fiber",
     "goal": "Hiểu ánh sáng truyền trong sợi quang nhờ phản xạ toàn phần và tính độ trễ theo quãng đường.",
     "scenario": "Internet qua biển đi trong sợi thủy tinh mảnh hơn sợi tóc. Đổi góc tia sáng và quãng đường để xem ánh sáng có ở lại trong sợi không.",
     "predict": {
      "q": "Ánh sáng trong sợi quang đi nhanh khoảng bao nhiêu?",
      "options": [
       "Khoảng 200.000 km mỗi giây",
       "Khoảng 300 km mỗi giờ",
       "Tức thời, không tốn thời gian"
      ],
      "answer": 0,
      "explain": "Trong thủy tinh, ánh sáng chậm hơn trong chân không: v ≈ c/1,5 ≈ 200.000 km/s. Đi 10.000 km mất khoảng 50 mili giây."
     },
     "misconception": {
      "wrong": "Cáp quang truyền điện như dây đồng nhưng nhanh hơn.",
      "right": "Cáp quang truyền xung ánh sáng trong sợi thủy tinh; không có dòng điện chạy dọc sợi như dây đồng."
     },
     "links": [
      "6.7",
      "6.1",
      "6.6"
     ],
     "slug": "cap-quang"
    }
   ],
   "slug": "mang-internet"
  },
  {
   "id": 7,
   "name": "An toàn số",
   "tag": "Tự bảo vệ mình trên mạng",
   "color": "#ea580c",
   "status": "sau",
   "desc": "Mật khẩu mạnh, nhận diện thư giả, sao lưu và ứng xử văn minh — bám nội dung an toàn mạng của nhà trường.",
   "nodes": [
    {
     "code": "7.1",
     "title": "Mật khẩu mạnh",
     "grades": [
      3,
      4,
      5
     ],
     "model": "password",
     "goal": "Tạo mật khẩu dài, khó đoán, không dùng chung và không chia sẻ cho người khác.",
     "scenario": "Kẻ xấu không đoán mò từng mật khẩu — chúng thử hàng triệu mật khẩu quen thuộc trong vài giây.",
     "predict": {
      "q": "Điều gì làm mật khẩu mạnh lên nhanh nhất?",
      "options": [
       "Thêm một kí tự lạ",
       "Tăng độ dài thành một cụm từ",
       "Đổi mật khẩu mỗi ngày"
      ],
      "answer": 1,
      "explain": "Mỗi kí tự thêm vào nhân số tổ hợp lên nhiều lần. Cụm từ dài dễ nhớ mà khó đoán hơn dãy ngắn phức tạp."
     },
     "misconception": {
      "wrong": "Mật khẩu ngắn đầy kí tự lạ là mạnh nhất.",
      "right": "Độ dài thắng độ lạ: một cụm từ dài, riêng tư và không dùng lại nơi khác mới thật sự mạnh."
     },
     "links": [
      "7.2",
      "7.4",
      "4.6"
     ],
     "slug": "mat-khau-manh"
    },
    {
     "code": "7.2",
     "title": "Thư giả và lừa đảo",
     "grades": [
      4,
      5
     ],
     "model": "phishing",
     "goal": "Nhận diện thư, tin nhắn giả mạo xin mật khẩu hoặc dụ bấm vào liên kết lạ.",
     "scenario": "Ba bức thư đến hộp thư của em. Một số là thư giả mạo tinh vi. Hãy soi dấu hiệu trước khi quyết định.",
     "predict": {
      "q": "Thư thật của trường/thư viện thường không bao giờ làm điều gì?",
      "options": [
       "Nhắc hạn trả sách",
       "Xin mật khẩu qua liên kết",
       "Ghi tên người gửi"
      ],
      "answer": 1,
      "explain": "Không tổ chức uy tín nào xin mật khẩu qua thư. Thấy xin mật khẩu hoặc ép làm ngay là dấu hiệu lừa đảo."
     },
     "misconception": {
      "wrong": "Thư có logo đẹp và lời lẽ lịch sự thì chắc chắn là thật.",
      "right": "Kẻ lừa đảo sao chép logo rất dễ. Phải kiểm tra địa chỉ người gửi và không bấm liên kết lạ."
     },
     "links": [
      "7.1",
      "6.3",
      "7.4"
     ],
     "slug": "thu-gia-va-lua-dao"
    },
    {
     "code": "7.3",
     "title": "Sao lưu dữ liệu",
     "grades": [
      4,
      5
     ],
     "model": "backup",
     "goal": "Giữ thêm một bản sao bài làm ở nơi khác để phòng máy hỏng, tệp mất.",
     "scenario": "Bài làm cả tuần chỉ nằm trên một chiếc máy. Máy hỏng bất ngờ thì điều gì xảy ra?",
     "predict": {
      "q": "Sao lưu tốt nhất là sao lưu khi nào?",
      "options": [
       "Sau khi máy hỏng",
       "Trước khi sự cố xảy ra, đều đặn",
       "Chỉ khi thầy nhắc"
      ],
      "answer": 1,
      "explain": "Sao lưu là bảo hiểm làm trước: nhiều bản, ở nhiều nơi khác nhau, cập nhật đều đặn."
     },
     "misconception": {
      "wrong": "Lưu bài trên máy là đã an toàn.",
      "right": "Một bản duy nhất luôn mong manh trước hỏng máy, mất tệp hay xóa nhầm."
     },
     "links": [
      "6.5",
      "3.3",
      "4.2"
     ],
     "slug": "sao-luu-du-lieu"
    },
    {
     "code": "7.4",
     "title": "Quyền riêng tư và dấu chân số",
     "grades": [
      4,
      5
     ],
     "model": "footprint",
     "goal": "Thông tin đăng lên mạng để lại dấu vết lâu dài; nghĩ trước khi chia sẻ.",
     "scenario": "Mỗi thứ đăng lên mạng đều để lại dấu chân số. Hãy chọn đăng và xem rủi ro thay đổi.",
     "predict": {
      "q": "Xóa một bài đã đăng có xóa sạch dấu vết không?",
      "options": [
       "Có, mất hẳn",
       "Không, bản sao/chụp màn hình vẫn còn",
       "Chỉ còn trong máy của em"
      ],
      "answer": 1,
      "explain": "Người khác có thể đã chụp màn hình, tải về hoặc chia sẻ. Xóa bài gốc không thu hồi được mọi bản sao."
     },
     "misconception": {
      "wrong": "Đăng riêng tư thì không ai lấy được thông tin.",
      "right": "Ảnh chụp màn hình phá vỡ mọi chế độ riêng tư. Nghĩ trước khi đăng vẫn là lớp bảo vệ đầu tiên."
     },
     "links": [
      "7.2",
      "7.5",
      "6.5"
     ],
     "slug": "quyen-rieng-tu-va-dau-chan-so"
    },
    {
     "code": "7.5",
     "title": "Ứng xử văn minh",
     "grades": [
      3,
      4,
      5
     ],
     "model": "civility",
     "goal": "Lịch sự, tôn trọng bạn bè khi nhắn tin, chơi trò chơi điện tử và học trực tuyến.",
     "scenario": "Trên mạng không nhìn thấy mặt nhau, nhưng lời nói vẫn làm người thật tổn thương thật.",
     "predict": {
      "q": "Thấy bạn bị chê bai, bắt nạt trên mạng, em nên làm gì?",
      "options": [
       "Hùa theo cho vui",
       "Động viên bạn và báo người lớn",
       "Im lặng bỏ qua"
      ],
      "answer": 1,
      "explain": "Đứng về phía bạn bị tổn thương, không hùa theo và báo thầy cô/bố mẹ là cách ứng xử văn minh và dũng cảm."
     },
     "misconception": {
      "wrong": "Nói trên mạng không sao vì không ai biết mình là ai.",
      "right": "Tài khoản vẫn gắn với con người thật; lời nói trên mạng gây hậu quả thật ngoài đời."
     },
     "links": [
      "7.4",
      "7.2",
      "8.5"
     ],
     "slug": "ung-xu-van-minh"
    },
    {
     "code": "7.6",
     "title": "Trò chơi và thời gian màn hình",
     "grades": [
      3,
      4,
      5
     ],
     "model": "screentime",
     "goal": "Chơi trò chơi điện tử điều độ, nghỉ mắt, vận động và giữ cân bằng học — chơi — ngủ.",
     "scenario": "Chơi trò chơi điện tử không xấu — chơi mất cân bằng mới hại mắt, giấc ngủ và việc học. Hãy sắp xếp một ngày của em.",
     "predict": {
      "q": "Quy tắc 20-20-20 nghĩa là gì?",
      "options": [
       "Chơi 20 phút, nghỉ 20 phút, chơi tiếp 20 phút",
       "20 phút nhìn màn hình, nhìn xa 20 giây",
       "20 giờ chơi mỗi tuần"
      ],
      "answer": 1,
      "explain": "Sau khoảng 20 phút nhìn gần, hãy nhìn ra xa khoảng 20 giây để mắt thư giãn, rồi vận động cơ thể."
     },
     "misconception": {
      "wrong": "Chơi càng lâu càng giỏi nên không cần nghỉ.",
      "right": "Não và mắt cần nghỉ, vận động và ngủ đủ để học tốt; cân bằng mới bền."
     },
     "links": [
      "7.5",
      "3.5",
      "8.6"
     ],
     "slug": "tro-choi-va-thoi-gian-man-hinh"
    },
    {
     "code": "7.7",
     "title": "Xác thực hai bước",
     "grades": [
      4,
      5
     ],
     "model": "twofactor",
     "slug": "xac-thuc-hai-buoc",
     "goal": "Hiểu lớp khóa thứ hai bảo vệ tài khoản ngay cả khi mật khẩu bị lộ.",
     "scenario": "Kẻ xấu biết mật khẩu giả lập nhưng không giữ thiết bị nhận mã của em.",
     "predict": {
      "q": "Ai được phép xin mã xác thực của em?",
      "options": [
       "Người tự xưng quản trị",
       "Không ai",
       "Bạn thân"
      ],
      "answer": 1,
      "explain": "Mã xác thực chỉ nhập vào trang đăng nhập chính thức của mình, không đọc cho bất kì ai."
     },
     "misconception": {
      "wrong": "Có xác thực hai bước thì đọc mã cho người khác vẫn an toàn.",
      "right": "Đọc mã là trao luôn lớp khóa thứ hai; kẻ xấu có thể vào tài khoản."
     },
     "links": [
      "7.1",
      "7.2",
      "4.4"
     ]
    },
    {
     "code": "7.8",
     "title": "Phần mềm độc hại",
     "grades": [
      4,
      5
     ],
     "model": "malware",
     "goal": "Phân biệt virus, sâu, trojan, mã độc tống tiền và các bước xử lí an toàn cùng người lớn.",
     "scenario": "Một tệp lạ xuất hiện trên máy lớp học. Nhận diện loại mã độc theo cách nó lây lan, rồi quét, cách li và khôi phục từ bản sao lưu.",
     "predict": {
      "q": "Mã độc tự lây từ máy này sang máy khác qua mạng mà không cần người mở tệp gọi là gì?",
      "options": [
       "Sâu máy tính (worm)",
       "Trojan",
       "Phần mềm diệt virus"
      ],
      "answer": 0,
      "explain": "Sâu tự nhân bản và lây qua mạng. Trojan thì giả dạng chương trình hữu ích để lừa người dùng cài đặt."
     },
     "misconception": {
      "wrong": "Máy có phần mềm diệt virus là không bao giờ nhiễm mã độc.",
      "right": "Phần mềm bảo vệ giảm rủi ro lớn nhưng không tuyệt đối; vẫn cần cập nhật, sao lưu và không mở tệp lạ."
     },
     "links": [
      "7.3",
      "4.10",
      "7.2"
     ],
     "slug": "phan-mem-doc-hai"
    },
    {
     "code": "7.9",
     "title": "Tin giả và kiểm chứng nguồn",
     "grades": [
      4,
      5
     ],
     "model": "fakenews",
     "goal": "Kiểm chứng một tin bằng nguồn gốc, ngày tháng, bằng chứng và đối chiếu nguồn độc lập.",
     "scenario": "Một tin giật gân lan trong nhóm lớp. Chấm điểm kiểm chứng từng tiêu chí trước khi quyết định chia sẻ hay dừng lại.",
     "predict": {
      "q": "Việc đầu tiên nên làm khi gặp tin gây sốc trên mạng là gì?",
      "options": [
       "Chia sẻ ngay cho bạn bè",
       "Dừng lại, kiểm tra nguồn và đối chiếu nơi khác",
       "Tin vì nhiều người đã chia sẻ"
      ],
      "answer": 1,
      "explain": "Tin càng gây sốc càng cần kiểm chứng: ai đăng, khi nào, bằng chứng đâu, nguồn độc lập có nói giống vậy không."
     },
     "misconception": {
      "wrong": "Tin có nhiều lượt chia sẻ thì chắc chắn đúng.",
      "right": "Độ lan truyền không chứng minh độ đúng; tin giả thường lan nhanh chính vì gây cảm xúc mạnh."
     },
     "links": [
      "7.2",
      "8.4",
      "7.5"
     ],
     "slug": "tin-gia-va-kiem-chung-nguon"
    },
    {
     "code": "7.10",
     "title": "Quyền truy cập của ứng dụng",
     "grades": [
      4,
      5
     ],
     "model": "appperm",
     "goal": "Cấp quyền tối thiểu cho ứng dụng: chỉ cho quyền thật cần cho chức năng của nó.",
     "scenario": "Ứng dụng đèn pin xin quyền danh bạ và vị trí — có cần không? Bật tắt từng quyền và xem điểm rủi ro thay đổi.",
     "predict": {
      "q": "Ứng dụng đèn pin thật sự cần quyền nào nhất?",
      "options": [
       "Danh bạ",
       "Đèn flash của máy",
       "Vị trí mọi lúc"
      ],
      "answer": 1,
      "explain": "Đèn pin chỉ cần bật đèn flash. Quyền danh bạ hay vị trí là thừa và làm tăng rủi ro lộ thông tin."
     },
     "misconception": {
      "wrong": "Ứng dụng xin quyền gì cũng nên bấm đồng ý cho nhanh.",
      "right": "Nguyên tắc quyền tối thiểu: chỉ cấp quyền ứng dụng thật cần; quyền thừa là rủi ro thừa."
     },
     "links": [
      "7.4",
      "4.4",
      "7.1"
     ],
     "slug": "quyen-truy-cap-cua-ung-dung"
    }
   ],
   "slug": "an-toan-so"
  },
  {
   "id": 8,
   "name": "Trí tuệ nhân tạo",
   "tag": "Máy học từ dữ liệu",
   "color": "#9333ea",
   "status": "sau",
   "desc": "AI học từ ví dụ, nhận diện hình ảnh, nhưng cũng có thể sai. Con người vẫn là người chịu trách nhiệm.",
   "nodes": [
    {
     "code": "8.1",
     "title": "Máy học từ dữ liệu",
     "grades": [
      5
     ],
     "model": "mldat",
     "goal": "AI tìm quy luật trong nhiều ví dụ mẫu thay vì được lập trình từng trường hợp.",
     "scenario": "Máy phân biệt mèo và chó không bằng quy tắc ai viết sẵn, mà bằng quy luật tự tìm trong dữ liệu.",
     "predict": {
      "q": "AI học phân biệt mèo/chó bằng cách nào?",
      "options": [
       "Lập trình viên viết từng quy tắc",
       "Tìm quy luật từ nhiều ảnh mẫu có nhãn",
       "Máy tự biết từ khi chế tạo"
      ],
      "answer": 1,
      "explain": "Máy học từ ví dụ có nhãn: càng nhiều dữ liệu đa dạng, cân bằng, máy đoán trường hợp mới càng đúng."
     },
     "misconception": {
      "wrong": "AI hiểu con mèo như con người hiểu.",
      "right": "AI chỉ khớp mẫu thống kê trong dữ liệu; nó không hiểu ý nghĩa như con người."
     },
     "links": [
      "8.2",
      "2.3",
      "8.3"
     ],
     "slug": "may-hoc-tu-du-lieu"
    },
    {
     "code": "8.2",
     "title": "Huấn luyện mô hình",
     "grades": [
      5
     ],
     "model": "training",
     "goal": "Cho máy xem dữ liệu có nhãn, kiểm tra và sửa dần để máy đoán đúng hơn.",
     "scenario": "Huấn luyện AI giống dạy học trò: dữ liệu dạy sai thì trò học sai.",
     "predict": {
      "q": "Dữ liệu huấn luyện gán nhãn sai nhiều thì điều gì xảy ra?",
      "options": [
       "Máy tự sửa được hết",
       "Máy học quy luật sai, đoán sai theo",
       "Không ảnh hưởng gì"
      ],
      "answer": 1,
      "explain": "Mô hình học đúng những gì dữ liệu dạy, kể cả cái sai. Chất lượng dữ liệu quyết định chất lượng AI."
     },
     "misconception": {
      "wrong": "Luyện càng nhiều vòng càng đúng bất kể dữ liệu.",
      "right": "Dữ liệu sai luyện càng lâu càng củng cố cái sai. Sửa dữ liệu trước khi huấn luyện."
     },
     "links": [
      "8.1",
      "8.4",
      "5.4"
     ],
     "slug": "huan-luyen-mo-hinh"
    },
    {
     "code": "8.3",
     "title": "Nhận diện hình ảnh và tiếng nói",
     "grades": [
      4,
      5
     ],
     "model": "recognition",
     "goal": "AI nhận diện vật, chữ viết, giọng nói từ dữ liệu đã học.",
     "scenario": "Trợ lí ảo nghe nhầm tên em, máy ảnh nhận diện sai vật — tín hiệu nhiễu là thủ phạm.",
     "predict": {
      "q": "Điều gì làm AI nhận diện giọng nói sai nhiều nhất?",
      "options": [
       "Nói quá rõ",
       "Tiếng ồn xung quanh che giọng nói",
       "Micro quá tốt"
      ],
      "answer": 1,
      "explain": "AI so khớp tín hiệu với mẫu đã học; ồn, thiếu sáng làm tín hiệu méo, độ tin cậy giảm và đoán sai tăng."
     },
     "misconception": {
      "wrong": "AI nghe và nhìn hoàn hảo như người.",
      "right": "Nhận diện phụ thuộc chất lượng tín hiệu và dữ liệu đã học; điều kiện xấu thì sai nhiều."
     },
     "links": [
      "8.1",
      "2.4",
      "5.3"
     ],
     "slug": "nhan-dien-hinh-anh-va-tieng-noi"
    },
    {
     "code": "8.4",
     "title": "AI có thể sai",
     "grades": [
      4,
      5
     ],
     "model": "aiwrong",
     "goal": "AI đoán theo xác suất nên có lúc sai; luôn kiểm chứng lại thông tin quan trọng.",
     "scenario": "AI trả lời trôi chảy, tự tin — và đôi khi sai hoàn toàn, còn bịa cả nguồn.",
     "predict": {
      "q": "Khi AI đưa thông tin quan trọng, em nên làm gì?",
      "options": [
       "Tin ngay vì AI rất giỏi",
       "Kiểm chứng bằng nguồn uy tín khác",
       "Chia sẻ ngay cho bạn"
      ],
      "answer": 1,
      "explain": "AI đoán theo xác suất nên có thể sai và bịa nguồn. Thông tin quan trọng luôn phải kiểm chứng độc lập."
     },
     "misconception": {
      "wrong": "AI nói tự tin thì chắc chắn đúng.",
      "right": "Độ trôi chảy không phải độ đúng. AI có thể sai rất tự tin — kiểm chứng là bắt buộc."
     },
     "links": [
      "8.2",
      "7.2",
      "8.6"
     ],
     "slug": "ai-co-the-sai"
    },
    {
     "code": "8.5",
     "title": "Trách nhiệm con người",
     "grades": [
      5
     ],
     "model": "airesponsibility",
     "goal": "Con người quyết định cách dùng AI công bằng, an toàn và chịu trách nhiệm về kết quả.",
     "scenario": "AI tạo ảnh, viết bài, ra quyết định gợi ý. Nhưng khi hậu quả xảy ra, ai chịu trách nhiệm?",
     "predict": {
      "q": "AI làm sai gây hậu quả, ai chịu trách nhiệm?",
      "options": [
       "Chính AI",
       "Con người dùng và ra quyết định cuối cùng",
       "Không ai cả"
      ],
      "answer": 1,
      "explain": "Con người đặt mục tiêu, chọn cách dùng và quyết định cuối cùng nên chịu trách nhiệm về kết quả."
     },
     "misconception": {
      "wrong": "Lỗi do AI nên người dùng vô can.",
      "right": "AI là công cụ; trách nhiệm thuộc về người sử dụng và tổ chức triển khai."
     },
     "links": [
      "7.5",
      "8.4",
      "5.5"
     ],
     "slug": "trach-nhiem-con-nguoi"
    },
    {
     "code": "8.6",
     "title": "AI trong lớp học",
     "grades": [
      4,
      5
     ],
     "model": "aiclass",
     "goal": "Dùng AI hỗ trợ học tập đúng cách: hỏi gợi ý, kiểm chứng, không chép nguyên bài.",
     "scenario": "Nhờ AI làm hộ bài tập có phải là học không? Cách nhờ quyết định tất cả.",
     "predict": {
      "q": "Cách dùng AI nào giúp em học thật?",
      "options": [
       "Chép nguyên bài AI viết",
       "Nhờ gợi ý, tự làm, kiểm chứng rồi sửa",
       "Hỏi đáp án rồi ghi vào"
      ],
      "answer": 1,
      "explain": "AI làm gia sư gợi mở: em vẫn suy nghĩ, tự làm và kiểm chứng thì kiến thức mới ở lại."
     },
     "misconception": {
      "wrong": "Có AI thì không cần học nữa.",
      "right": "AI mạnh nhất khi em đã hiểu nền tảng để kiểm chứng nó; chép hộ làm mất chính quá trình học."
     },
     "links": [
      "8.4",
      "8.5",
      "7.5"
     ],
     "slug": "ai-trong-lop-hoc"
    },
    {
     "code": "8.7",
     "title": "AI dự đoán từ tiếp theo",
     "grades": [
      5
     ],
     "model": "nexttoken",
     "slug": "ai-du-doan-tu-tiep-theo",
     "goal": "Hiểu AI tạo chữ dự đoán đơn vị tiếp theo theo xác suất từ ngữ cảnh.",
     "scenario": "Sau cụm “Con mèo đang”, AI cân nhắc ngủ, ăn, chạy, kêu với xác suất khác nhau.",
     "predict": {
      "q": "Câu AI viết trôi chảy có chắc đúng không?",
      "options": [
       "Chắc chắn đúng",
       "Chưa chắc, cần kiểm chứng",
       "Sai hết"
      ],
      "answer": 1,
      "explain": "AI chọn từ có khả năng cao theo mẫu đã học; trôi chảy không đồng nghĩa đúng sự thật."
     },
     "misconception": {
      "wrong": "AI luôn tra một đáp án có sẵn rồi chép ra.",
      "right": "AI tạo chữ bằng dự đoán nối tiếp; vì vậy có thể sáng tạo nhưng cũng có thể bịa."
     },
     "links": [
      "8.1",
      "8.4",
      "8.6"
     ]
    },
    {
     "code": "8.8",
     "title": "Mạng nơ-ron và trọng số",
     "grades": [
      5
     ],
     "model": "neuralnet",
     "goal": "Tính đầu ra của một nơ-ron nhân tạo từ đầu vào, trọng số, độ lệch và ngưỡng kích hoạt.",
     "scenario": "Một nơ-ron nhân tạo cộng các tín hiệu có trọng số rồi quyết định bật hay tắt. Kéo trọng số để đổi quyết định của nó.",
     "predict": {
      "q": "Tổng có trọng số cộng độ lệch cho kết quả âm thì nơ-ron trong mô hình này làm gì?",
      "options": [
       "Bật (đầu ra 1)",
       "Tắt (đầu ra 0)",
       "Tự sửa trọng số ngay"
      ],
      "answer": 1,
      "explain": "Mô hình ngưỡng: tổng ≥ 0 thì bật, tổng < 0 thì tắt. Trọng số được điều chỉnh trong lúc huấn luyện, không tự đổi khi đang dự đoán."
     },
     "misconception": {
      "wrong": "Nơ-ron nhân tạo là tế bào thần kinh thật thu nhỏ trong máy.",
      "right": "Nơ-ron nhân tạo là phép tính toán học lấy cảm hứng từ não, không phải tế bào sống."
     },
     "links": [
      "8.2",
      "8.1",
      "1.4"
     ],
     "slug": "mang-no-ron-va-trong-so"
    },
    {
     "code": "8.9",
     "title": "AI tạo hình từ nhiễu",
     "grades": [
      5
     ],
     "model": "diffusion",
     "goal": "Hiểu mô hình tạo hình khử nhiễu từng bước theo gợi ý chữ, và hình tạo ra không phải ảnh chụp thật.",
     "scenario": "Bắt đầu từ màn nhiễu hạt, AI gọt dần thành hình theo câu gợi ý. Chạy từng bước khử nhiễu và đổi hạt giống để thấy hình khác nhau.",
     "predict": {
      "q": "Hình do AI tạo ra từ nhiễu có phải ảnh chụp một cảnh thật không?",
      "options": [
       "Phải, AI chụp lại cảnh thật",
       "Không, AI dựng hình mới từ mẫu đã học",
       "Phải nếu hình rất giống thật"
      ],
      "answer": 1,
      "explain": "Mô hình tạo hình mới dựa trên mẫu thống kê đã học; hình trông thật không có nghĩa cảnh đó từng xảy ra."
     },
     "misconception": {
      "wrong": "AI tạo hình sao chép nguyên một bức ảnh có sẵn trong kho.",
      "right": "AI khử nhiễu dần để dựng hình mới; nó học mẫu chung chứ không lấy nguyên một ảnh cụ thể ra dán."
     },
     "links": [
      "8.3",
      "8.4",
      "2.3"
     ],
     "slug": "ai-tao-hinh-tu-nhieu"
    },
    {
     "code": "8.10",
     "title": "Thiên kiến trong dữ liệu",
     "grades": [
      5
     ],
     "model": "aibias",
     "goal": "Thấy dữ liệu huấn luyện lệch nhóm làm AI đúng với nhóm này nhưng sai nhiều với nhóm kia.",
     "scenario": "AI nhận diện khuôn mặt học chủ yếu từ một nhóm người. Đổi mức cân bằng dữ liệu và so độ đúng giữa hai nhóm.",
     "predict": {
      "q": "Dữ liệu huấn luyện chỉ gồm một nhóm người thì AI dễ gặp vấn đề gì?",
      "options": [
       "Đúng đều cho mọi người",
       "Kém chính xác với nhóm ít xuất hiện trong dữ liệu",
       "Chạy nhanh hơn"
      ],
      "answer": 1,
      "explain": "Mô hình học từ dữ liệu nó thấy; nhóm ít dữ liệu sẽ bị nhận diện kém hơn — đó là thiên kiến dữ liệu."
     },
     "misconception": {
      "wrong": "AI là máy nên luôn công bằng, không thiên vị ai.",
      "right": "AI kế thừa lệch lạc từ dữ liệu và cách con người thiết kế; công bằng phải được kiểm tra bằng số liệu từng nhóm."
     },
     "links": [
      "8.1",
      "8.4",
      "8.5"
     ],
     "slug": "thien-kien-trong-du-lieu"
    }
   ],
   "slug": "tri-tue-nhan-tao"
  },
  {
   "id": 9,
   "name": "Phòng thí nghiệm",
   "tag": "Sa bàn thử và sửa lỗi",
   "color": "#0d9488",
   "status": "sau",
   "desc": "Nơi ghép mọi miền lại: lắp máy, dựng mạng lớp học, chẩn đoán sự cố và làm dự án cuối kì.",
   "nodes": [
    {
     "code": "9.1",
     "title": "Sa bàn lắp máy",
     "grades": [
      5
     ],
     "model": "buildpc",
     "goal": "Lắp một bộ máy hoàn chỉnh trên sa bàn: chọn linh kiện, nối dây, bật thử và sửa lỗi lắp ráp.",
     "scenario": "Lắp đủ linh kiện mà quên một sợi dây nguồn phụ, máy quạt quay nhưng màn hình tối đen.",
     "predict": {
      "q": "Máy quạt quay nhưng không lên hình, nguyên nhân thường gặp nhất là gì?",
      "options": [
       "Màn hình hỏng chắc chắn",
       "Thiếu dây nguồn phụ hoặc linh kiện chưa lắp chặt",
       "Máy thiếu phần mềm vẽ"
      ],
      "answer": 1,
      "explain": "Khởi động là chuỗi phụ thuộc: nguồn, CPU, RAM, ổ cứng, dây nối, màn hình. Thiếu một mắt xích, máy không lên hình dù quạt vẫn quay."
     },
     "misconception": {
      "wrong": "Lắp máy chỉ cần gắn đủ linh kiện lớn là chạy.",
      "right": "Dây nối và nguồn phụ cũng là mắt xích bắt buộc; kiểm tra theo chuỗi mới tìm đúng lỗi."
     },
     "links": [
      "3.1",
      "1.1",
      "9.3"
     ],
     "slug": "sa-ban-lap-may"
    },
    {
     "code": "9.2",
     "title": "Sa bàn mạng lớp học",
     "grades": [
      5
     ],
     "model": "classnet",
     "goal": "Dựng mạng cho phòng Tin: máy học sinh, máy giáo viên, bộ chuyển mạch và máy in dùng chung.",
     "scenario": "Tám máy cuối lớp mất mạng, các máy còn lại vẫn in chung được. Lỗi nằm ở đâu?",
     "predict": {
      "q": "Một dãy máy mất mạng còn các dãy khác vẫn ổn, nên kiểm tra gì trước?",
      "options": [
       "Cài lại mọi máy trong lớp",
       "Dây mạng và cổng nối của dãy đó",
       "Đổi hình nền máy giáo viên"
      ],
      "answer": 1,
      "explain": "Triệu chứng theo dãy giúp khoanh vùng: kiểm tra dây và cổng của dãy đó trước khi đụng tới toàn hệ thống."
     },
     "misconception": {
      "wrong": "Mất mạng là do Internet hỏng.",
      "right": "Mạng nội bộ và Internet là hai tầng khác nhau; mất Internet, mạng trong phòng vẫn chia sẻ và in chung được."
     },
     "links": [
      "6.1",
      "6.6",
      "9.3"
     ],
     "slug": "sa-ban-mang-lop-hoc"
    },
    {
     "code": "9.3",
     "title": "Trạm chẩn đoán",
     "grades": [
      4,
      5
     ],
     "model": "diagnose",
     "status": "sau",
     "goal": "Đọc triệu chứng, đoán nguyên nhân, chọn cách sửa — như kỹ sư hệ thống thật.",
     "scenario": "Phòng Tin sáng nay có mấy máy “ốm”. Em là kỹ sư trực: hãy chẩn đoán từng ca và sửa cho đúng.",
     "predict": {
      "q": "Gặp một sự cố lạ, bước đầu tiên của kỹ sư là gì?",
      "options": [
       "Tháo máy ra ngay",
       "Quan sát triệu chứng và kiểm tra những thứ đơn giản trước",
       "Cài lại toàn bộ máy"
      ],
      "answer": 1,
      "explain": "Chẩn đoán tốt bắt đầu từ quan sát triệu chứng, kiểm tra nguyên nhân đơn giản (dây, nguồn, dung lượng) trước khi can thiệp sâu."
     },
     "misconception": {
      "wrong": "Máy hỏng thì cứ khởi động lại là xong mọi lỗi.",
      "right": "Khởi động lại chữa được một số lỗi tạm thời, nhưng lỗi phần cứng, ổ đầy hay sai cấu hình cần sửa đúng nguyên nhân."
     },
     "links": [
      "4.5",
      "3.6",
      "3.2"
     ],
     "slug": "tram-chan-doan"
    },
    {
     "code": "9.4",
     "title": "Tối ưu cấu hình",
     "grades": [
      5
     ],
     "model": "optimize",
     "goal": "Cân bằng tốc độ, dung lượng và chi phí cho từng nhu cầu sử dụng thật.",
     "scenario": "Cùng 10 triệu nâng cấp: mua CPU mạnh nhất hay sửa đúng nút thắt đang kéo tụt cả máy?",
     "predict": {
      "q": "Máy học tập giật khi mở nhiều thẻ trình duyệt, nâng cấp nào lời nhất thường là gì?",
      "options": [
       "CPU mạnh nhất",
       "RAM và ổ SSD",
       "Vỏ máy đẹp hơn"
      ],
      "answer": 1,
      "explain": "Học tập thường nghẽn ở RAM và ổ cứng. Nâng đúng nút thắt cho hiệu quả trên mỗi đồng tiền cao hơn mua món đắt nhất."
     },
     "misconception": {
      "wrong": "Linh kiện đắt nhất luôn làm máy nhanh nhất.",
      "right": "Hiệu năng bị giới hạn bởi mắt xích yếu nhất; cân bằng theo nhu cầu mới là tối ưu."
     },
     "links": [
      "3.3",
      "3.4",
      "9.6"
     ],
     "slug": "toi-uu-cau-hinh"
    },
    {
     "code": "9.5",
     "title": "Dự án cuối kì",
     "grades": [
      5
     ],
     "model": "project",
     "goal": "Nhóm em thiết kế một hệ thống máy tính cho nhu cầu thật của lớp và trình bày trước cả lớp.",
     "scenario": "Nhóm em thiết kế hệ thống cho lớp với ngân sách thật. Đẹp mà vượt tiền, thiếu sao lưu thì có đạt không?",
     "predict": {
      "q": "Thiết kế hệ thống tốt nhất thiết phải có điều gì ngoài máy mạnh?",
      "options": [
       "Sao lưu và an toàn tài khoản",
       "Đèn trang trí nhiều màu",
       "Màn hình lớn nhất"
      ],
      "answer": 0,
      "explain": "Hệ thống thật phải sống qua ngày hỏng hóc: sao lưu cứu dữ liệu, an toàn tài khoản bảo vệ người dùng, ngân sách quyết định tính khả thi."
     },
     "misconception": {
      "wrong": "Dự án chỉ cần chọn máy mạnh nhất trong ngân sách.",
      "right": "Nhu cầu, ngân sách, sao lưu và an toàn phải cân bằng; thiếu một mặt, hệ thống vẫn hỏng khi gặp sự cố."
     },
     "links": [
      "9.4",
      "7.3",
      "9.2"
     ],
     "slug": "du-an-cuoi-ki"
    },
    {
     "code": "9.6",
     "title": "Thử thách kỹ sư nhí",
     "grades": [
      5
     ],
     "model": "engineer",
     "goal": "Sự cố tổng hợp nhiều nguyên nhân: ngân sách, tốc độ, dung lượng và an toàn cùng lúc.",
     "scenario": "Máy hỏng ba chỗ, ngân sách sửa chữa có hạn. Kỹ sư nhí sửa chỗ nào trước?",
     "predict": {
      "q": "Nhiều sự cố cùng lúc, nguyên tắc ưu tiên sửa chữa là gì?",
      "options": [
       "Chỗ đắt nhất trước",
       "Việc rẻ, ảnh hưởng nhiều người trước",
       "Chỗ nào nhìn thấy trước sửa trước"
      ],
      "answer": 1,
      "explain": "Ưu tiên theo mức ảnh hưởng và chi phí: việc rẻ cứu nhiều người làm ngay, việc tốn kém lên kế hoạch nhưng không bỏ quên."
     },
     "misconception": {
      "wrong": "Hỏng đâu sửa đó, không cần thứ tự.",
      "right": "Thứ tự sửa quyết định ngân sách và thời gian máy ngừng hoạt động; chẩn đoán rồi mới sửa."
     },
     "links": [
      "9.3",
      "9.4",
      "7.3"
     ],
     "slug": "thu-thach-ky-su-nhi"
    },
    {
     "code": "9.7",
     "title": "Hành trình một cú nhấp chuột",
     "grades": [
      5
     ],
     "model": "clicktrace",
     "slug": "hanh-trinh-mot-cu-nhap-chuot",
     "goal": "Tổng hợp toàn hệ thống thành chuỗi thời gian và tìm nút thắt làm máy chậm.",
     "scenario": "Từ lúc bấm chuột đến lúc trang hiện lên, thời gian mất ở nhiều chặng khác nhau.",
     "predict": {
      "q": "Muốn trang nhanh hơn, nên sửa chặng nào trước?",
      "options": [
       "Chặng dài nhất",
       "Chặng ngắn nhất",
       "Nâng mọi thứ như nhau"
      ],
      "answer": 0,
      "explain": "Sửa nút thắt dài nhất cho hiệu quả rõ nhất; nâng phần đã nhanh ít tác dụng."
     },
     "misconception": {
      "wrong": "Máy chậm chỉ do CPU yếu.",
      "right": "Mạng, DNS, máy chủ, tải dữ liệu và vẽ khung hình đều có thể là nút thắt."
     },
     "links": [
      "3.1",
      "6.3",
      "6.7"
     ]
    },
    {
     "code": "9.8",
     "title": "Sa bàn sắp xếp nổi bọt",
     "grades": [
      5
     ],
     "model": "bubblesort",
     "goal": "Chạy thuật toán sắp xếp nổi bọt từng bước, đếm số lần so sánh và hoán đổi.",
     "scenario": "Dãy số lộn xộn cần xếp tăng dần. So sánh từng cặp kề nhau, số lớn nổi dần về cuối như bong bóng.",
     "predict": {
      "q": "Trong sắp xếp nổi bọt, sau một lượt quét trọn dãy, phần tử nào chắc chắn về đúng chỗ cuối?",
      "options": [
       "Phần tử nhỏ nhất",
       "Phần tử lớn nhất",
       "Phần tử ở giữa"
      ],
      "answer": 1,
      "explain": "Mỗi lần so sánh, số lớn hơn bị đẩy sang phải, nên sau một lượt phần tử lớn nhất về cuối dãy."
     },
     "misconception": {
      "wrong": "Máy tính sắp xếp bằng cách đoán vị trí đúng của từng số trong một lần.",
      "right": "Thuật toán sắp xếp làm việc theo từng bước so sánh và hoán đổi có quy tắc; dãy càng dài càng nhiều bước."
     },
     "links": [
      "5.7",
      "5.10",
      "9.6"
     ],
     "slug": "sa-ban-sap-xep-noi-bot"
    },
    {
     "code": "9.9",
     "title": "Xưởng mật mã Caesar",
     "grades": [
      5
     ],
     "model": "caesar",
     "goal": "Mã hóa và giải mã bằng cách dịch chữ cái A–Z, thử mọi khóa để phá mã đơn giản.",
     "scenario": "Hoàng đế Caesar dịch mỗi chữ đi vài bước trong bảng chữ cái. Chọn khóa dịch, mã hóa một từ và thử phá mã bằng cách quét mọi khóa.",
     "predict": {
      "q": "Mã Caesar dịch 3: chữ A thành chữ gì?",
      "options": [
       "B",
       "D",
       "X"
      ],
      "answer": 1,
      "explain": "A dịch tiến 3 bước: B, C, D. Giải mã dịch ngược 3 bước. Chỉ có 25 khóa dịch khác 0 nên thử hết rất nhanh."
     },
     "misconception": {
      "wrong": "Mật mã Caesar đủ mạnh để bảo vệ mật khẩu ngày nay.",
      "right": "Caesar chỉ là trò chơi lịch sử: 25 khóa thử hết trong chớp mắt. Bảo mật thật dùng toán học phức tạp hơn nhiều."
     },
     "links": [
      "7.1",
      "6.9",
      "2.2"
     ],
     "slug": "xuong-mat-ma-caesar"
    },
    {
     "code": "9.10",
     "title": "Xưởng trang web HTML",
     "grades": [
      5
     ],
     "model": "htmllab",
     "goal": "Dựng trang web bằng các thẻ HTML tiêu đề, đoạn văn, ảnh có mô tả và nút bấm.",
     "scenario": "Bật tắt từng thẻ và xem mã HTML cùng trang dựng ra thay đổi thế nào. Đừng quên mô tả alt cho ảnh để ai cũng tiếp cận được.",
     "predict": {
      "q": "Thuộc tính alt của thẻ ảnh dùng để làm gì?",
      "options": [
       "Làm ảnh to hơn",
       "Mô tả ảnh cho trình đọc màn hình và khi ảnh không tải được",
       "Đổi màu ảnh"
      ],
      "answer": 1,
      "explain": "Alt là văn bản thay thế mô tả nội dung ảnh, giúp người khiếm thị dùng trình đọc màn hình hiểu được ảnh."
     },
     "misconception": {
      "wrong": "Trang web là một bức ảnh lớn mà trình duyệt hiển thị.",
      "right": "Trang web được dựng từ mã HTML mô tả cấu trúc; trình duyệt đọc mã và vẽ thành trang em nhìn thấy."
     },
     "links": [
      "5.2",
      "6.4",
      "5.3"
     ],
     "slug": "xuong-trang-web-html"
    }
   ],
   "slug": "phong-thi-nghiem"
  },
  {
   "id": 10,
   "name": "Kho tri thức",
   "tag": "Tra cứu và mở rộng",
   "color": "#b45309",
   "status": "sau",
   "desc": "Từ điển thuật ngữ, lịch sử máy tính, nhân vật công nghệ và tài liệu dành cho giáo viên.",
   "nodes": [
    {
     "code": "10.1",
     "title": "Từ điển thuật ngữ",
     "grades": [
      3,
      4,
      5
     ],
     "model": "glossary",
     "goal": "Tra nhanh nghĩa các từ: bit, RAM, CPU, mạng, tệp… bằng lời dễ hiểu cho học sinh.",
     "scenario": "RAM và ROM nghe giống nhau nhưng một cái là bàn làm việc tạm, một cái là sổ hướng dẫn in sẵn.",
     "predict": {
      "q": "RAM khác ROM ở điểm cốt lõi nào?",
      "options": [
       "RAM mất nội dung khi mất điện, ROM giữ cố định",
       "ROM nhanh hơn RAM mọi lúc",
       "Không khác gì nhau"
      ],
      "answer": 0,
      "explain": "RAM chứa việc đang làm, mất điện là mất. ROM giữ chương trình khởi động cố định, không đổi theo phiên làm việc."
     },
     "misconception": {
      "wrong": "Thuật ngữ Tin học là chữ khó, học thuộc là xong.",
      "right": "Gắn thuật ngữ với hình ảnh và cơ chế thật thì nhớ lâu và dùng đúng."
     },
     "links": [
      "3.3",
      "2.1",
      "10.5"
     ],
     "slug": "tu-dien-thuat-ngu"
    },
    {
     "code": "10.2",
     "title": "Lịch sử máy tính",
     "grades": [
      4,
      5
     ],
     "model": "history",
     "goal": "Từ bàn tính, máy cơ học đến máy tính điện tử và Internet ngày nay.",
     "scenario": "Máy tính đầu tiên to bằng cả căn phòng, nay nằm gọn trong túi áo. Điều gì đã thu nhỏ?",
     "predict": {
      "q": "Vì sao máy tính ngày càng nhỏ mà mạnh hơn?",
      "options": [
       "Linh kiện thu nhỏ: bóng đèn → transistor → chip tỉ công tắc",
       "Điện ngày nay mạnh hơn xưa",
       "Người dùng thích máy nhỏ nên máy tự nhỏ"
      ],
      "answer": 0,
      "explain": "Mỗi thế hệ linh kiện nhỏ hơn, nhanh hơn, ít tốn điện hơn. Chip hiện đại chứa hàng tỉ transistor trên móng tay."
     },
     "misconception": {
      "wrong": "Máy tính nhỏ đi vì màn hình mỏng đi.",
      "right": "Thu nhỏ nằm ở linh kiện xử lí: transistor và chip tích hợp là bước ngoặt quyết định."
     },
     "links": [
      "1.3",
      "10.3",
      "3.2"
     ],
     "slug": "lich-su-may-tinh"
    },
    {
     "code": "10.3",
     "title": "Nhân vật công nghệ",
     "grades": [
      4,
      5
     ],
     "model": "people",
     "goal": "Những con người đặt nền móng cho máy tính, Internet và trí tuệ nhân tạo.",
     "scenario": "Ai viết chương trình đầu tiên? Ai tặng Web miễn phí cho nhân loại? Công nghệ là công sức nhiều thế hệ.",
     "predict": {
      "q": "Người viết chương trình máy tính đầu tiên là ai?",
      "options": [
       "Ada Lovelace",
       "Tim Berners-Lee",
       "Grace Hopper"
      ],
      "answer": 0,
      "explain": "Ada Lovelace viết thuật toán cho máy phân tích của Babbage ở thế kỉ 19, trước khi máy tính điện tử ra đời."
     },
     "misconception": {
      "wrong": "Một thiên tài duy nhất phát minh toàn bộ máy tính.",
      "right": "Máy tính là thành quả nối tiếp của nhiều con người: lí thuyết, lập trình, biên dịch, Web và hơn nữa."
     },
     "links": [
      "10.2",
      "5.6",
      "8.5"
     ],
     "slug": "nhan-vat-cong-nghe"
    },
    {
     "code": "10.4",
     "title": "Tài liệu giáo viên",
     "grades": [
      5
     ],
     "model": "teacher",
     "goal": "Kho tự bồi dưỡng cho giáo viên Tin học: bản đồ hệ thống, câu hỏi gợi mở, hiểu lầm thường gặp và cách tra cứu sự cố khi cần, không chen vào phân phối chương trình.",
     "scenario": "Thầy cô gặp sự cố thật trong lớp: mở nút nào của COSPUTER, hỏi học sinh câu gì trước?",
     "predict": {
      "q": "Cách dùng COSPUTER trong tiết chính khóa hợp lí nhất là gì?",
      "options": [
       "Thay toàn bộ bài học bằng COSPUTER",
       "Minh họa 3–5 phút khi khớp bài, học sinh dự đoán trước",
       "Cho học sinh bấm tự do cả tiết"
      ],
      "answer": 1,
      "explain": "COSPUTER là kho tự khám phá, không chen phân phối chương trình. Trong tiết chỉ minh họa ngắn đúng chỗ; đào sâu để học sinh và thầy cô tự tìm hiểu."
     },
     "misconception": {
      "wrong": "Sản phẩm hay thì phải chiếm một tiết riêng mới có giá trị.",
      "right": "Giá trị nằm ở tra cứu đúng lúc và tự khám phá lâu dài, không nằm ở việc chen thêm tiết học."
     },
     "links": [
      "9.3",
      "7.2",
      "8.6"
     ],
     "slug": "tai-lieu-giao-vien"
    },
    {
     "code": "10.5",
     "title": "Thuật ngữ Anh – Việt",
     "grades": [
      4,
      5
     ],
     "model": "envocab",
     "goal": "Đối chiếu thuật ngữ Tin học tiếng Anh thường gặp với nghĩa tiếng Việt dễ hiểu.",
     "scenario": "Nút lưu bài có hình đĩa mềm dù học sinh chưa từng thấy đĩa mềm. Thuật ngữ mang theo lịch sử của nó.",
     "predict": {
      "q": "Vì sao biểu tượng Save là hình đĩa mềm?",
      "options": [
       "Ngày xưa bài được lưu vào đĩa mềm",
       "Đĩa mềm là hình đẹp nhất",
       "Máy tính thích hình vuông"
      ],
      "answer": 0,
      "explain": "Biểu tượng sinh ra từ vật thật của thời kì trước và ở lại vì mọi người đã quen. Hiểu gốc từ giúp đọc giao diện dễ hơn."
     },
     "misconception": {
      "wrong": "Tiếng Anh Tin học là rào cản không vượt được.",
      "right": "Mỗi thuật ngữ gắn với một cơ chế quen thuộc; học theo hình ảnh và việc thật thì nhớ rất lâu."
     },
     "links": [
      "10.1",
      "4.2",
      "5.3"
     ],
     "slug": "thuat-ngu-anh-viet"
    },
    {
     "code": "10.6",
     "title": "Nghề nghiệp công nghệ",
     "grades": [
      3,
      4,
      5
     ],
     "model": "careers",
     "slug": "nghe-nghiep-cong-nghe",
     "goal": "Biết nhiều nghề cùng tạo và vận hành thế giới máy tính, liên hệ sở thích với nút tri thức.",
     "scenario": "Ngoài lập trình viên còn có thiết kế, kiểm thử, mạng, dữ liệu, an toàn và giáo viên Tin học.",
     "predict": {
      "q": "Kết quả gợi ý nghề trong mô hình có phải quyết định tương lai không?",
      "options": [
       "Đúng, phải theo",
       "Không, chỉ để khám phá",
       "Chỉ đúng một nghề"
      ],
      "answer": 1,
      "explain": "Điểm sở thích chỉ gợi ý hướng khám phá; nghề thật cần học, thử và thay đổi theo thời gian."
     },
     "misconception": {
      "wrong": "Làm công nghệ chỉ có nghề lập trình.",
      "right": "Một sản phẩm cần nhiều nghề phối hợp, từ phần cứng, phần mềm đến hỗ trợ người dùng."
     },
     "links": [
      "10.3",
      "10.4",
      "9.5"
     ]
    },
    {
     "code": "10.7",
     "title": "Tư thế và mắt khi dùng máy",
     "grades": [
      3,
      4,
      5
     ],
     "model": "ergonomics",
     "goal": "Ngồi đúng tư thế, đặt màn hình hợp lí và nghỉ mắt theo quy tắc 20-20-20.",
     "scenario": "Ngồi học máy lâu dễ mỏi mắt, đau cổ. Chỉnh khoảng cách màn hình, kiểm tra tư thế và hẹn giờ nghỉ mắt.",
     "predict": {
      "q": "Quy tắc 20-20-20 nghĩa là gì?",
      "options": [
       "20 phút nhìn màn hình, nhìn xa khoảng 6 mét trong 20 giây",
       "Nhìn màn hình 20 giờ liên tục",
       "Chớp mắt 20 lần mỗi phút"
      ],
      "answer": 0,
      "explain": "Cứ 20 phút, nhìn ra xa khoảng 20 feet (gần 6 mét) trong 20 giây để mắt thư giãn."
     },
     "misconception": {
      "wrong": "Màn hình càng gần mắt càng tốt vì nhìn rõ hơn.",
      "right": "Màn hình nên cách mắt khoảng một cánh tay, ngang tầm mắt hoặc thấp hơn một chút, và cần nghỉ mắt đều đặn."
     },
     "links": [
      "7.6",
      "3.9",
      "10.4"
     ],
     "slug": "tu-the-va-mat-khi-dung-may"
    },
    {
     "code": "10.8",
     "title": "Rác thải điện tử",
     "grades": [
      3,
      4,
      5
     ],
     "model": "ewaste",
     "goal": "Phân loại rác điện tử, hiểu pin và linh kiện chứa chất nguy hại cần thu gom riêng.",
     "scenario": "Điện thoại cũ, pin hỏng, cáp đứt: bỏ vào thùng rác thường hay xử lí riêng? Phân loại từng món và đi theo đường tái chế.",
     "predict": {
      "q": "Pin hỏng nên xử lí thế nào?",
      "options": [
       "Bỏ chung rác sinh hoạt",
       "Đưa tới điểm thu gom pin/rác điện tử",
       "Đốt cho gọn"
      ],
      "answer": 1,
      "explain": "Pin chứa chất nguy hại, cần thu gom riêng để xử lí an toàn và thu hồi vật liệu, không bỏ chung rác thường hay đốt."
     },
     "misconception": {
      "wrong": "Thiết bị điện tử cũ bỏ đâu cũng được vì chúng trơ như đá.",
      "right": "Rác điện tử chứa cả chất nguy hại lẫn vật liệu quý; thu gom đúng cách bảo vệ môi trường và tái sử dụng tài nguyên."
     },
     "links": [
      "1.5",
      "1.10",
      "10.6"
     ],
     "slug": "rac-thai-dien-tu"
    },
    {
     "code": "10.9",
     "title": "Máy tính lượng tử và qubit",
     "grades": [
      5
     ],
     "model": "qubit",
     "goal": "Hiểu qubit khi đo cho kết quả 0 hoặc 1 theo xác suất, khác bit cổ điển luôn cố định.",
     "scenario": "Bit thường chỉ là 0 hoặc 1. Qubit trước khi đo mang xác suất cho cả hai kết quả. Kéo xác suất và đo nhiều lần để vẽ biểu đồ.",
     "predict": {
      "q": "Đo một qubit có xác suất 70% ra 1, đo một lần chắc chắn được gì?",
      "options": [
       "Chắc chắn ra 1",
       "Ra 1 với khả năng 70%, vẫn có thể ra 0",
       "Ra cả 0 và 1 cùng lúc để đọc"
      ],
      "answer": 1,
      "explain": "Một lần đo chỉ cho một kết quả: 1 với xác suất 70% hoặc 0 với xác suất 30%. Đo nhiều lần mới thấy tỉ lệ gần 70/30."
     },
     "misconception": {
      "wrong": "Máy tính lượng tử nhanh hơn máy thường ở mọi việc.",
      "right": "Máy lượng tử mạnh ở một số bài toán đặc biệt; việc thường ngày máy cổ điển vẫn phù hợp và phổ biến hơn."
     },
     "links": [
      "2.1",
      "1.3",
      "10.2"
     ],
     "slug": "may-tinh-luong-tu-va-qubit"
    },
    {
     "code": "10.10",
     "title": "Tự học công nghệ an toàn",
     "grades": [
      4,
      5
     ],
     "model": "selflearn",
     "goal": "Lập kế hoạch tự học công nghệ: chọn nguồn tin cậy, thử nghiệm nhỏ, ghi chép và hỏi người lớn khi cần.",
     "scenario": "Muốn học một điều mới về máy tính mà không lạc vào tin sai hay việc nguy hiểm. Dựng kế hoạch tự học và chấm điểm từng tiêu chí.",
     "predict": {
      "q": "Cách tự học công nghệ an toàn và hiệu quả nhất là gì?",
      "options": [
       "Làm theo bất kì video nào đầu tiên tìm thấy",
       "Chọn nguồn tin cậy, thử nhỏ, ghi lại kết quả, hỏi người lớn khi bí",
       "Tháo máy thật ra xem ngay"
      ],
      "answer": 1,
      "explain": "Nguồn tin cậy, thử nghiệm nhỏ an toàn, ghi chép và người lớn hỗ trợ giúp học chắc mà tránh rủi ro."
     },
     "misconception": {
      "wrong": "Tự học nghĩa là không bao giờ cần hỏi ai.",
      "right": "Tự học giỏi vẫn biết lúc nào cần kiểm chứng nguồn và nhờ người có kinh nghiệm, nhất là việc liên quan điện và tài khoản."
     },
     "links": [
      "10.4",
      "7.9",
      "9.5"
     ],
     "slug": "tu-hoc-cong-nghe-an-toan"
    }
   ],
   "slug": "kho-tri-thuc"
  }
 ],
 "entries": [
  {
   "id": "kham-pha",
   "icon": "flask",
   "title": "Em muốn khám phá",
   "desc": "Đi theo điều mình tò mò, thử mô hình và tự tìm lời giải.",
   "target": "root"
  },
  {
   "id": "thu-thach",
   "icon": "bolt",
   "title": "Em muốn thử thách",
   "desc": "Lắp máy, thay đổi thông số và đối mặt sự cố nhiều nguyên nhân.",
   "target": "3.6"
  },
  {
   "id": "giao-vien",
   "icon": "book",
   "title": "Thầy cô muốn tìm hiểu",
   "desc": "Tự bồi dưỡng hệ thống, tra cứu nhanh và chuẩn bị ví dụ khi cần.",
   "target": "10.4"
  },
  {
   "id": "su-co",
   "icon": "shield",
   "title": "Tra cứu sự cố nhanh",
   "desc": "Máy chậm, mất tệp, lỗi mạng hay tin giả: bắt đầu từ triệu chứng.",
   "target": "9.3"
  }
 ],
 "orbits": [
  {
   "id": 1,
   "name": "Khởi hành",
   "focus": "Nhận diện thiết bị, tệp và thư mục, công tắc điện, mật khẩu và ứng xử văn minh. Ít chữ, kết quả hiện rõ.",
   "audience": "Người mới bắt đầu",
   "time": "5–10 phút mỗi nút",
   "steps": [
    "1.2",
    "3.5",
    "4.2",
    "4.6",
    "3.3",
    "2.3",
    "7.1",
    "7.5",
    "7.7",
    "10.7",
    "7.10"
   ]
  },
  {
   "id": 2,
   "name": "Vận hành",
   "focus": "Thay đổi thông số để thấy quan hệ nhân quả: dữ liệu, điểm ảnh, CPU, RAM, tiến trình và lỗi hệ thống.",
   "audience": "Người đã quen máy tính",
   "time": "10–15 phút mỗi nút",
   "steps": [
    "2.1",
    "2.3",
    "3.1",
    "3.2",
    "4.3",
    "4.5",
    "6.4",
    "8.4",
    "6.7",
    "4.7",
    "1.8",
    "5.8",
    "5.9",
    "5.10"
   ]
  },
  {
   "id": 3,
   "name": "Chẩn đoán",
   "focus": "Đi từ triệu chứng đến nguyên nhân, kiểm chứng bằng bằng chứng rồi mới sửa. Sai dự đoán là một phần của việc học.",
   "audience": "Kỹ sư tập sự",
   "time": "10–20 phút mỗi ca",
   "steps": [
    "9.3",
    "4.5",
    "3.2",
    "3.3",
    "4.3",
    "7.2",
    "1.1",
    "7.3",
    "2.7",
    "7.8",
    "4.9",
    "4.10"
   ]
  },
  {
   "id": 4,
   "name": "Kiến trúc sư hệ thống",
   "focus": "Lắp máy, nén dữ liệu, gói tin, AI, tối ưu cấu hình và thiết kế hệ thống cho nhu cầu thật.",
   "audience": "Người muốn đi thật sâu",
   "time": "15–30 phút mỗi nút",
   "steps": [
    "3.6",
    "3.4",
    "2.5",
    "6.2",
    "8.1",
    "9.4",
    "9.2",
    "9.6",
    "9.7",
    "3.7",
    "3.8",
    "3.10",
    "8.8",
    "6.8"
   ]
  }
 ],
 "diagnosisCases": [
  {
   "symptom": "Bấm nút nguồn, máy không có tín hiệu gì: đèn không sáng, quạt không quay.",
   "causes": [
    "Ổ cứng đầy",
    "Dây nguồn lỏng hoặc ổ cắm mất điện",
    "Mật khẩu sai"
   ],
   "answer": 1,
   "fix": "Quan sát dấu hiệu rồi báo thầy cô kiểm tra nguồn điện — học sinh không tự chạm dây nguồn, ổ cắm hay công tắc sau thùng máy.",
   "link": "1.1"
  },
  {
   "symptom": "Mở nhiều chương trình cùng lúc thì máy chậm hẳn, chuyển cửa sổ phải chờ lâu.",
   "causes": [
    "RAM đầy, máy phải mượn ổ cứng",
    "Màn hình quá sáng",
    "Chuột hết pin"
   ],
   "answer": 0,
   "fix": "Đóng bớt chương trình không dùng; nếu thường xuyên thiếu, nâng cấp thêm RAM.",
   "link": "3.2"
  },
  {
   "symptom": "Lưu bài thì máy báo không đủ dung lượng, dù bài chỉ là tệp chữ nhỏ.",
   "causes": [
    "CPU quá yếu",
    "Ổ cứng đầy, Thùng rác chưa dọn",
    "Mất mạng Internet"
   ],
   "answer": 1,
   "fix": "Kiểm tra dung lượng ổ, xóa tệp lớn không cần và dọn Thùng rác rồi lưu lại.",
   "link": "3.3"
  },
  {
   "symptom": "Ảnh chụp lớp phóng to lên thì vỡ hạt, nhìn mờ dù màn hình rất tốt.",
   "causes": [
    "Ảnh có ít điểm ảnh (độ phân giải thấp)",
    "Loa bị rè",
    "Bàn phím kẹt phím"
   ],
   "answer": 0,
   "fix": "Chụp lại ở độ phân giải cao hơn; ảnh gốc ít điểm ảnh thì phóng to không nét lại được.",
   "link": "2.3"
  },
  {
   "symptom": "Một cửa sổ trò chơi đứng hình, bấm chuột không đáp, các chương trình khác vẫn chạy.",
   "causes": [
    "Cả máy đã hỏng",
    "Tiến trình trò chơi bị treo",
    "Ổ cứng đầy"
   ],
   "answer": 1,
   "fix": "Mở trình quản lí tác vụ, kết thúc riêng tiến trình bị treo, không cần tắt cả máy.",
   "link": "4.3"
  },
  {
   "symptom": "Nhận tin nhắn: “Bạn trúng thưởng, bấm vào liên kết và nhập mật khẩu để nhận quà”.",
   "causes": [
    "Tin thật từ nhà trường",
    "Thư giả lừa đảo xin mật khẩu",
    "Lỗi hệ điều hành"
   ],
   "answer": 1,
   "fix": "Không bấm liên kết, không nhập mật khẩu; báo thầy cô hoặc người lớn và xóa tin nhắn.",
   "link": "7.2"
  },
  {
   "symptom": "Bài làm hôm qua bỗng không thấy đâu, bạn nói em đã xóa nhầm.",
   "causes": [
    "Tệp có thể còn trong Thùng rác",
    "CPU đã ăn mất tệp",
    "RAM giữ tệp mãi mãi"
   ],
   "answer": 0,
   "fix": "Mở Thùng rác khôi phục tệp; từ nay sao lưu bài quan trọng thêm một bản ở nơi khác.",
   "link": "4.2"
  }
 ]
};
