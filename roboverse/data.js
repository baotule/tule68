/* ROBOVERSE — Vũ Trụ Robot · dữ liệu 100 nút (10 miền × 10 nút)
   Khuôn COSPUTER: mỗi nút code, title, grades, model, goal, scenario,
   predict {q, options[3], answer, explain}, misconception {wrong, right},
   apply, links[3 mã], slug. Số liệu trong nội dung là minh họa khi ghi rõ. */
window.ROBO_DATA = {
 "domains": [
  {
   "id": 1,
   "name": "Cơ thể robot",
   "tag": "Khung xương và các bộ phận",
   "color": "#f97316",
   "status": "sau",
   "desc": "Robot được ghép từ khung, khớp, bánh xe, tay gắp và vỏ bảo vệ: mỗi bộ phận có một việc riêng, thiếu một là cả cỗ máy trục trặc.",
   "slug": "co-the-robot",
   "nodes": [
    {
     "code": "1.1",
     "title": "Các bộ phận của robot",
     "grades": [
      3,
      4
     ],
     "model": "build",
     "goal": "Nhận biết bốn nhóm bộ phận chính: cảm biến, bộ điều khiển, động cơ và nguồn điện.",
     "scenario": "Tháo một robot đồ chơi ra, em thấy mắt cảm biến, bo mạch, mô-tơ và pin. Mỗi món giữ một vai trò như giác quan, não, cơ bắp và tim.",
     "predict": {
      "q": "Bộ phận nào đóng vai 'bộ não' ra quyết định cho robot?",
      "options": [
       "Bánh xe",
       "Bo mạch điều khiển (vi điều khiển)",
       "Vỏ nhựa bên ngoài"
      ],
      "answer": 1,
      "explain": "Bo mạch điều khiển nhận tín hiệu từ cảm biến, xử lí theo chương trình rồi ra lệnh cho động cơ."
     },
     "misconception": {
      "wrong": "Robot chỉ cần động cơ và pin là tự biết làm gì.",
      "right": "Động cơ chỉ quay khi được lệnh; phải có bộ điều khiển quyết định và cảm biến báo tình hình."
     },
     "apply": "Vẽ sơ đồ một robot giao hàng, ghi nhãn bốn nhóm bộ phận và mũi tên tín hiệu giữa chúng.",
     "links": [
      "1.10",
      "1.2",
      "2.1"
     ],
     "slug": "cac-bo-phan-robot"
    },
    {
     "code": "1.2",
     "title": "Khung và vỏ robot",
     "grades": [
      3,
      4
     ],
     "model": "build",
     "goal": "Hiểu khung chịu lực giữ các bộ phận cố định, vỏ bảo vệ bên trong khỏi va đập và bụi.",
     "scenario": "Robot va vào chân bàn mà vẫn chạy tốt nhờ vỏ cứng; nhưng vỏ quá nặng lại làm nó ì ạch, tốn pin.",
     "predict": {
      "q": "Khung robot có nhiệm vụ chính là gì?",
      "options": [
       "Phát ra âm thanh",
       "Lưu trữ chương trình",
       "Giữ các bộ phận đúng vị trí và chịu lực khi va chạm"
      ],
      "answer": 2,
      "explain": "Khung là 'bộ xương': gắn động cơ, pin, bo mạch đúng chỗ và chịu lực thay cho linh kiện mỏng manh."
     },
     "misconception": {
      "wrong": "Vỏ càng dày càng tốt, không có nhược điểm.",
      "right": "Vỏ dày bảo vệ tốt nhưng nặng, làm robot chậm và mau hết pin; kỹ sư phải cân bằng hai mặt."
     },
     "apply": "So sánh hai vỏ hộp (giấy và nhựa cứng) đựng một quả trứng nhựa: thả rơi từ độ cao minh họa 30 cm, ghi lại kết quả.",
     "links": [
      "1.1",
      "1.3",
      "2.2"
     ],
     "slug": "khung-va-vo-robot"
    },
    {
     "code": "1.3",
     "title": "Khớp quay và khớp trượt",
     "grades": [
      4,
      5
     ],
     "model": "arm",
     "goal": "Phân biệt khớp quay (xoay quanh trục) và khớp trượt (trượt thẳng) trong cánh tay robot.",
     "scenario": "Cánh tay robot gắp hộp: vai và khuỷu xoay tròn, còn ngón tay trượt ra vào để kẹp chặt vật.",
     "predict": {
      "q": "Khớp khuỷu tay của cánh tay robot thuộc loại nào?",
      "options": [
       "Khớp quay, xoay quanh một trục",
       "Khớp trượt, đi thẳng một đường",
       "Khớp cố định, không cử động"
      ],
      "answer": 0,
      "explain": "Khuỷu tay gập duỗi bằng cách xoay quanh trục, giống khuỷu tay người; khớp trượt thì di chuyển thẳng như ngăn kéo."
     },
     "misconception": {
      "wrong": "Mọi khớp robot đều quay tròn giống nhau.",
      "right": "Có khớp quay và khớp trượt; phối hợp nhiều khớp giúp tay robot tới được nhiều vị trí."
     },
     "apply": "Dùng thước và chốt giấy làm mô hình tay hai khớp quay, thử chạm tới ba điểm đánh dấu trên bàn.",
     "links": [
      "1.2",
      "1.4",
      "2.3"
     ],
     "slug": "khop-quay-khop-truot"
    },
    {
     "code": "1.4",
     "title": "Bánh xe và bánh xích",
     "grades": [
      3,
      4
     ],
     "model": "motor",
     "goal": "So sánh bánh xe (nhanh, êm trên sàn phẳng) và bánh xích (bám tốt trên cát, sỏi, bậc thấp).",
     "scenario": "Robot cứu hộ leo qua đống gạch vụn nhờ bánh xích bám rộng; robot trong nhà dùng bánh xe cho êm và nhanh.",
     "predict": {
      "q": "Vì sao xe tăng và robot địa hình dùng bánh xích?",
      "options": [
       "Xích quay nhanh hơn bánh xe trên đường nhựa",
       "Xích tiếp xúc mặt đất trên diện tích lớn nên bám tốt, ít lún",
       "Xích không cần động cơ"
      ],
      "answer": 1,
      "explain": "Diện tích tiếp xúc lớn giúp phân tán trọng lượng, bám địa hình gồ ghề; đổi lại xích nặng và chậm trên sàn phẳng."
     },
     "misconception": {
      "wrong": "Bánh xích luôn tốt hơn bánh xe mọi lúc.",
      "right": "Mỗi loại hợp một mặt đường: sàn phẳng chọn bánh xe, địa hình xấu chọn bánh xích."
     },
     "apply": "Cho xe đồ chơi bánh xe và xe xích chạy qua khay cát minh họa, đo quãng đường mỗi xe đi được.",
     "links": [
      "1.3",
      "1.5",
      "2.4"
     ],
     "slug": "banh-xe-banh-xich"
    },
    {
     "code": "1.5",
     "title": "Chân bước đi của robot",
     "grades": [
      4,
      5
     ],
     "model": "motor",
     "goal": "Hiểu robot hai chân khó giữ thăng bằng hơn robot bốn hoặc sáu chân.",
     "scenario": "Robot chó bốn chân chạy nhảy vững vàng, còn robot hai chân phải liên tục chỉnh trọng tâm kẻo ngã như em bé tập đi.",
     "predict": {
      "q": "Vì sao robot sáu chân khó ngã hơn robot hai chân?",
      "options": [
       "Sáu chân thì nhẹ hơn hai chân",
       "Chân càng nhiều robot càng thông minh",
       "Nhiều chân tạo vùng đỡ rộng, luôn có chân chống giữ thân"
      ],
      "answer": 2,
      "explain": "Khi vài chân nhấc lên bước, các chân còn lại vẫn tạo mặt đỡ rộng giữ thân không đổ."
     },
     "misconception": {
      "wrong": "Robot hai chân là giỏi nhất vì giống người.",
      "right": "Giống người không có nghĩa là dễ: hai chân đòi hỏi giữ thăng bằng cực khó, bốn/sáu chân ổn định hơn nhiều."
     },
     "apply": "Đứng một chân rồi hai chân, bấm giờ xem em giữ thăng bằng được bao lâu mỗi kiểu; liên hệ với robot.",
     "links": [
      "1.4",
      "1.6",
      "2.5"
     ],
     "slug": "chan-buoc-di-robot"
    },
    {
     "code": "1.6",
     "title": "Tay gắp hai ngón",
     "grades": [
      3,
      4,
      5
     ],
     "model": "arm",
     "goal": "Hiểu tay gắp kẹp vật bằng lực ép hai phía và ma sát ở đầu ngón.",
     "scenario": "Tay gắp của robot nhặt lon nước: hai ngón khép lại, đệm cao su bám chặt để lon không tuột khi nâng lên.",
     "predict": {
      "q": "Điều gì giúp vật không tuột khỏi tay gắp khi nâng?",
      "options": [
       "Lực kẹp đủ mạnh cộng ma sát giữa ngón và vật",
       "Nam châm giấu trong mọi tay gắp",
       "Vật tự dính vào ngón tay"
      ],
      "answer": 0,
      "explain": "Hai ngón ép vật từ hai phía; bề mặt nhám/cao su tăng ma sát nên vật không trượt xuống."
     },
     "misconception": {
      "wrong": "Kẹp càng mạnh càng tốt cho mọi vật.",
      "right": "Kẹp quá mạnh làm bẹp hộp giấy, vỡ trứng; robot khéo phải chỉnh lực theo vật."
     },
     "apply": "Dùng kẹp phơi đồ gắp các vật khác nhau (bút, hộp giấy, bóng bàn) và ghi vật nào dễ tuột nhất, vì sao.",
     "links": [
      "1.5",
      "1.7",
      "2.6"
     ],
     "slug": "tay-gap-hai-ngon"
    },
    {
     "code": "1.7",
     "title": "Đầu và cổ robot",
     "grades": [
      3,
      4
     ],
     "model": "vision",
     "goal": "Hiểu cổ xoay giúp camera và cảm biến trên đầu robot quét nhìn nhiều hướng mà thân không cần quay.",
     "scenario": "Robot lễ tân quay đầu chào khách bên trái rồi bên phải; thân đứng yên, chỉ cổ xoay đưa camera theo hướng nhìn.",
     "predict": {
      "q": "Lợi ích chính của cổ xoay được là gì?",
      "options": [
       "Làm robot cao thêm",
       "Hướng camera/cảm biến đi nhiều phía mà không quay cả thân",
       "Chứa thêm pin dự phòng"
      ],
      "answer": 1,
      "explain": "Xoay đầu nhẹ và nhanh hơn xoay cả thân, giúp robot quan sát xung quanh linh hoạt."
     },
     "misconception": {
      "wrong": "Đầu robot chứa bộ não nên phải to.",
      "right": "Não robot (bo mạch) thường nằm trong thân; đầu chủ yếu chứa camera, micro, loa và đèn biểu cảm."
     },
     "apply": "Ngồi yên, chỉ xoay đầu đếm số vật em nhìn thấy; so với khi phải xoay cả người.",
     "links": [
      "1.6",
      "1.8",
      "2.7"
     ],
     "slug": "dau-va-co-robot"
    },
    {
     "code": "1.8",
     "title": "Trọng tâm và thăng bằng",
     "grades": [
      4,
      5
     ],
     "model": "safety",
     "goal": "Hiểu trọng tâm thấp và nằm trong vùng đỡ giúp robot không lật khi rẽ nhanh hoặc leo dốc.",
     "scenario": "Robot chở hộp nặng đặt pin ở đáy xe nên rẽ gấp vẫn vững; chất hộp cao lên nóc thì dễ lật nghiêng.",
     "predict": {
      "q": "Đặt pin nặng ở đáy robot giúp điều gì?",
      "options": [
       "Làm robot chạy nhanh hơn hẳn",
       "Làm pin lâu hết hơn",
       "Hạ thấp trọng tâm, robot khó lật hơn"
      ],
      "answer": 2,
      "explain": "Trọng tâm càng thấp, robot càng cần nghiêng nhiều mới lật; pin nặng đặt thấp là mẹo của kỹ sư."
     },
     "misconception": {
      "wrong": "Robot lật là do động cơ yếu.",
      "right": "Lật do trọng tâm cao hoặc lệch khỏi vùng đỡ khi rẽ/leo dốc, không phải do động cơ yếu."
     },
     "apply": "Xếp sách thành tháp hai kiểu: sách nặng ở dưới và ở trên; nghiêng nhẹ mặt bàn minh họa xem tháp nào đổ trước.",
     "links": [
      "1.7",
      "1.9",
      "2.8"
     ],
     "slug": "trong-tam-thang-bang"
    },
    {
     "code": "1.9",
     "title": "Vật liệu làm robot",
     "grades": [
      4,
      5
     ],
     "model": "build",
     "goal": "Chọn vật liệu theo nhu cầu: nhựa nhẹ rẻ, nhôm cứng nhẹ, thép khỏe nhưng nặng, cao su tăng bám.",
     "scenario": "Khung robot thi đấu bằng nhôm cho cứng mà nhẹ; bánh xe bọc cao su để bám sàn; vỏ nhựa ABS chịu va đập.",
     "predict": {
      "q": "Vì sao khung robot thường làm bằng nhôm thay vì thép đặc?",
      "options": [
       "Nhôm cứng mà nhẹ hơn thép, robot đỡ tốn pin",
       "Nhôm dẫn điện tốt nên thay được dây điện",
       "Thép không thể khoan lỗ"
      ],
      "answer": 0,
      "explain": "Nhôm đủ cứng cho khung mà nhẹ hơn thép nhiều, giúp robot nhanh và tiết kiệm năng lượng."
     },
     "misconception": {
      "wrong": "Vật liệu đắt nhất luôn là lựa chọn đúng.",
      "right": "Kỹ sư chọn vật liệu vừa đủ bền, nhẹ, rẻ và dễ gia công cho từng bộ phận."
     },
     "apply": "Cân ba miếng cùng kích thước minh họa (gỗ, nhựa, kim loại) và xếp hạng nhẹ–nặng, đoán vật liệu cho khung và cho bánh.",
     "links": [
      "1.8",
      "1.10",
      "2.9"
     ],
     "slug": "vat-lieu-lam-robot"
    },
    {
     "code": "1.10",
     "title": "Lắp ráp robot mẫu",
     "grades": [
      3,
      4,
      5
     ],
     "model": "build",
     "goal": "Lắp robot theo trình tự: khung, động cơ, bánh, bo mạch, cảm biến, pin; kiểm tra từng bước.",
     "scenario": "Đội thi lắp robot theo bản vẽ: gắn động cơ trước khi đóng vỏ, nếu đóng vỏ trước sẽ không luồn được dây điện.",
     "predict": {
      "q": "Vì sao nên kiểm tra động cơ quay đúng chiều trước khi lắp vỏ kín?",
      "options": [
       "Vỏ kín làm động cơ quay ngược",
       "Sửa lỗi lúc còn mở dễ hơn nhiều so với tháo tung ra sau",
       "Kiểm tra sớm giúp pin đầy hơn"
      ],
      "answer": 1,
      "explain": "Kiểm tra từng bước giúp phát hiện dây nối ngược, ốc lỏng ngay khi còn dễ sửa."
     },
     "misconception": {
      "wrong": "Lắp xong hết rồi kiểm tra một lần cho nhanh.",
      "right": "Lỗi chôn sâu bên trong buộc tháo toàn bộ; kiểm tra từng chặng tiết kiệm thời gian hơn."
     },
     "apply": "Viết checklist lắp robot 6 bước theo thứ tự hợp lí và đánh dấu bước kiểm tra sau mỗi chặng.",
     "links": [
      "1.9",
      "1.1",
      "2.10"
     ],
     "slug": "lap-rap-robot-mau"
    }
   ]
  },
  {
   "id": 2,
   "name": "Cảm biến",
   "tag": "Đôi mắt, đôi tai của robot",
   "color": "#06b6d4",
   "status": "sau",
   "desc": "Cảm biến biến ánh sáng, âm thanh, nhiệt độ và khoảng cách thành số để robot 'cảm nhận' được thế giới xung quanh.",
   "slug": "cam-bien",
   "nodes": [
    {
     "code": "2.1",
     "title": "Cảm biến siêu âm đo khoảng cách",
     "grades": [
      4,
      5
     ],
     "model": "sensor",
     "goal": "Hiểu cảm biến siêu âm phát sóng âm, đo thời gian tiếng vọng quay lại để tính khoảng cách.",
     "scenario": "Robot dừng trước tường: nó 'hét' một tiếng siêu âm không nghe thấy, tiếng vọng về càng nhanh thì tường càng gần.",
     "predict": {
      "q": "Tiếng vọng quay lại càng nhanh nghĩa là vật cản thế nào?",
      "options": [
       "Càng gần robot",
       "Càng xa robot",
       "Càng mềm"
      ],
      "answer": 0,
      "explain": "Âm thanh đi và về với tốc độ gần như không đổi (khoảng 343 m/giây trong không khí ấm), nên thời gian ngắn nghĩa là quãng đường ngắn."
     },
     "misconception": {
      "wrong": "Cảm biến siêu âm 'nhìn' bằng ánh sáng.",
      "right": "Nó dùng sóng âm như dơi; bề mặt mềm hút âm hoặc nghiêng lệch có thể làm nó đo sai."
     },
     "apply": "Vỗ tay trước tường ở hai khoảng cách minh họa, lắng nghe tiếng vọng và nhận xét chỗ nào vọng rõ hơn.",
     "links": [
      "2.10",
      "2.2",
      "3.1"
     ],
     "slug": "cam-bien-sieu-am"
    },
    {
     "code": "2.2",
     "title": "Cảm biến hồng ngoại",
     "grades": [
      4,
      5
     ],
     "model": "line",
     "goal": "Hiểu cảm biến hồng ngoại phát tia hồng ngoại và nhận tia phản xạ để phát hiện vật gần hoặc vạch đen trắng.",
     "scenario": "Robot dò vạch dùng hồng ngoại: sàn trắng phản xạ mạnh, vạch đen hút tia nên tín hiệu yếu hẳn.",
     "predict": {
      "q": "Khi cảm biến hồng ngoại chĩa vào vạch đen, tín hiệu nhận về thường thế nào?",
      "options": [
       "Mạnh hơn vì đen phát sáng",
       "Yếu hơn so với sàn trắng vì đen hấp thụ tia",
       "Không đổi"
      ],
      "answer": 1,
      "explain": "Bề mặt đen hấp thụ phần lớn tia hồng ngoại, ít phản xạ về đầu thu; trắng phản xạ mạnh."
     },
     "misconception": {
      "wrong": "Hồng ngoại là ánh sáng đỏ mắt nhìn thấy.",
      "right": "Tia hồng ngoại nằm ngoài vùng mắt thấy; đèn đỏ nhỏ trên cảm biến chỉ là đèn báo."
     },
     "apply": "Dùng điều khiển tivi chĩa vào camera điện thoại (người lớn hỗ trợ) để thấy tia hồng ngoại nhấp nháy trên màn hình.",
     "links": [
      "2.1",
      "2.3",
      "3.2"
     ],
     "slug": "cam-bien-hong-ngoai"
    },
    {
     "code": "2.3",
     "title": "Cảm biến ánh sáng",
     "grades": [
      3,
      4
     ],
     "model": "sensor",
     "goal": "Đo độ sáng môi trường để robot bật đèn khi tối hoặc đi theo nguồn sáng.",
     "scenario": "Trời sập tối, robot sân vườn tự bật đèn; cảm biến ánh sáng báo số nhỏ dần khi hoàng hôn xuống.",
     "predict": {
      "q": "Số đo của cảm biến ánh sáng thay đổi thế nào khi phòng tối dần?",
      "options": [
       "Tăng vọt lên",
       "Giữ nguyên không đổi",
       "Giảm dần theo độ sáng"
      ],
      "answer": 2,
      "explain": "Cảm biến biến độ sáng thành tín hiệu điện: càng sáng tín hiệu càng lớn (tùy loại, có loại ngược lại nhưng đều đổi theo sáng)."
     },
     "misconception": {
      "wrong": "Cảm biến ánh sáng tự phát sáng để đo.",
      "right": "Nó chỉ nhận ánh sáng xung quanh; muốn phát sáng phải có đèn riêng."
     },
     "apply": "Che tay dần lên cảm biến ánh sáng của điện thoại (ứng dụng đo sáng) và quan sát số thay đổi.",
     "links": [
      "2.2",
      "2.4",
      "3.3"
     ],
     "slug": "cam-bien-anh-sang"
    },
    {
     "code": "2.4",
     "title": "Cảm biến chạm",
     "grades": [
      3,
      4
     ],
     "model": "sensor",
     "goal": "Hiểu công tắc chạm báo robot đã va vào vật để dừng hoặc lùi lại.",
     "scenario": "Robot hút bụi chạm chân ghế: công tắc ở cản trước bị ép, robot biết đường bị chặn và quay hướng khác.",
     "predict": {
      "q": "Cảm biến chạm khác cảm biến siêu âm ở điểm nào?",
      "options": [
       "Chỉ biết khi đã chạm thật, không đo được khoảng cách từ xa",
       "Đo khoảng cách xa hơn siêu âm",
       "Không cần điện"
      ],
      "answer": 0,
      "explain": "Chạm là tiếp xúc vật lí: đơn giản, rẻ, chắc chắn, nhưng robot phải đụng vào vật mới biết."
     },
     "misconception": {
      "wrong": "Robot có cảm biến chạm thì không bao giờ va đập.",
      "right": "Nó vẫn va nhẹ mới phát hiện; muốn tránh từ xa cần cảm biến khoảng cách."
     },
     "apply": "Bịt mắt, dùng tay lần theo tường tìm cửa: em đang dùng 'cảm biến chạm' như robot nào?",
     "links": [
      "2.3",
      "2.5",
      "3.4"
     ],
     "slug": "cam-bien-cham"
    },
    {
     "code": "2.5",
     "title": "Cảm biến màu",
     "grades": [
      4,
      5
     ],
     "model": "vision",
     "goal": "Phân biệt màu vật bằng cách chiếu sáng và đo lượng ánh sáng đỏ, xanh lá, xanh dương phản xạ.",
     "scenario": "Robot phân loại rác nhận ra chai nhựa xanh, lon đỏ nhờ cảm biến màu đọc tỉ lệ ba màu cơ bản phản xạ về.",
     "predict": {
      "q": "Cảm biến màu xác định màu vật bằng cách nào?",
      "options": [
       "Ngửi mùi sơn trên vật",
       "Đo ánh sáng phản xạ ở các thành phần đỏ, xanh lá, xanh dương",
       "Đo trọng lượng của vật"
      ],
      "answer": 1,
      "explain": "Mỗi màu phản xạ ba thành phần sáng theo tỉ lệ riêng; cảm biến so tỉ lệ đó với mẫu đã biết."
     },
     "misconception": {
      "wrong": "Cảm biến màu nhìn thấy màu y như mắt người trong mọi ánh sáng.",
      "right": "Ánh sáng môi trường đổi thì số đo đổi theo; robot thường tự chiếu đèn trắng để đo ổn định."
     },
     "apply": "Soi đèn pin qua giấy bóng kính đỏ/xanh lên tờ giấy trắng, nhận xét màu giấy thay đổi ra sao.",
     "links": [
      "2.4",
      "2.6",
      "3.5"
     ],
     "slug": "cam-bien-mau"
    },
    {
     "code": "2.6",
     "title": "Cảm biến nhiệt độ",
     "grades": [
      4,
      5
     ],
     "model": "sensor",
     "goal": "Đo nhiệt độ để robot cảnh báo nóng, bảo vệ pin và động cơ khỏi quá nhiệt.",
     "scenario": "Động cơ chạy lâu nóng lên; cảm biến nhiệt độ báo về, robot giảm tốc cho máy nguội bớt.",
     "predict": {
      "q": "Vì sao robot cần theo dõi nhiệt độ động cơ?",
      "options": [
       "Để robot biết trời sắp mưa",
       "Để đổi màu vỏ robot",
       "Quá nóng làm hỏng động cơ và pin, cần giảm tải kịp thời"
      ],
      "answer": 2,
      "explain": "Nhiệt độ cao làm giảm tuổi thọ linh kiện và nguy hiểm với pin; đo được mới phòng tránh được."
     },
     "misconception": {
      "wrong": "Động cơ nóng là dấu hiệu chạy khỏe, cứ để vậy.",
      "right": "Nóng vừa là bình thường, nóng quá mức là quá tải; cảm biến giúp phân biệt hai trường hợp."
     },
     "apply": "Sờ vỏ quạt điện sau khi chạy một lúc (cẩn thận, chỉ sờ vỏ ngoài) và ghi nhận xét nóng/ấm.",
     "links": [
      "2.5",
      "2.7",
      "3.6"
     ],
     "slug": "cam-bien-nhiet-do"
    },
    {
     "code": "2.7",
     "title": "Cảm biến nghiêng",
     "grades": [
      4,
      5
     ],
     "model": "sensor",
     "goal": "Hiểu cảm biến nghiêng (gia tốc kế) phát hiện robot bị lật, leo dốc hoặc rơi.",
     "scenario": "Robot leo dốc nghiêng 20 độ minh họa; cảm biến nghiêng báo góc, chương trình tăng lực kéo để không tuột dốc.",
     "predict": {
      "q": "Cảm biến nghiêng giúp robot biết điều gì?",
      "options": [
       "Thân robot đang nghiêng bao nhiêu so với mặt đất",
       "Màu của mặt đất",
       "Pin còn bao nhiêu phần trăm"
      ],
      "answer": 0,
      "explain": "Gia tốc kế đo hướng trọng lực, từ đó suy ra góc nghiêng của thân robot."
     },
     "misconception": {
      "wrong": "Chỉ điện thoại mới có cảm biến nghiêng.",
      "right": "Điện thoại, máy bay không người lái và robot đều dùng gia tốc kế để giữ thăng bằng."
     },
     "apply": "Nghiêng điện thoại chơi trò đua xe và quan sát xe rẽ theo góc nghiêng của máy.",
     "links": [
      "2.6",
      "2.8",
      "3.7"
     ],
     "slug": "cam-bien-nghieng"
    },
    {
     "code": "2.8",
     "title": "La bàn điện tử",
     "grades": [
      5
     ],
     "model": "map",
     "goal": "Dùng từ trường Trái Đất để robot biết hướng Bắc, giữ hướng đi thẳng ngoài trời.",
     "scenario": "Robot giao hàng ngoài sân giữ hướng Đông nhờ la bàn điện tử, dù bánh xe thỉnh thoảng trượt lệch.",
     "predict": {
      "q": "La bàn điện tử dựa vào hiện tượng nào?",
      "options": [
       "Ánh sáng Mặt Trời",
       "Từ trường của Trái Đất",
       "Sóng âm phản xạ"
      ],
      "answer": 1,
      "explain": "Cảm biến từ trường đo hướng của từ trường Trái Đất để suy ra hướng Bắc."
     },
     "misconception": {
      "wrong": "La bàn luôn chỉ đúng hướng trong mọi nơi.",
      "right": "Gần động cơ, nam châm hay khung thép, từ trường bị nhiễu làm la bàn chỉ sai; cần hiệu chuẩn."
     },
     "apply": "Đặt la bàn (hoặc ứng dụng la bàn) gần nam châm tủ lạnh và quan sát kim lệch đi.",
     "links": [
      "2.7",
      "2.9",
      "3.8"
     ],
     "slug": "la-ban-dien-tu"
    },
    {
     "code": "2.9",
     "title": "Camera thị giác máy",
     "grades": [
      4,
      5
     ],
     "model": "vision",
     "goal": "Hiểu camera chụp ảnh thành lưới điểm ảnh để chương trình phân tích hình dạng, màu và vị trí vật.",
     "scenario": "Robot nhặt bóng nhìn qua camera: bóng cam nổi bật trên sàn xanh, chương trình tìm cụm điểm ảnh màu cam rồi lái tới.",
     "predict": {
      "q": "Ảnh camera đưa vào chương trình dưới dạng gì?",
      "options": [
       "Một bức tranh giấy thu nhỏ",
       "Âm thanh đã mã hóa",
       "Lưới các điểm ảnh, mỗi điểm có giá trị màu/sáng"
      ],
      "answer": 2,
      "explain": "Máy tính chỉ xử lí số: mỗi điểm ảnh là các con số màu, chương trình tính toán trên các số đó."
     },
     "misconception": {
      "wrong": "Robot 'hiểu' bức ảnh như con người ngay khi chụp.",
      "right": "Camera chỉ ghi số; phải có chương trình phân tích mới nhận ra vật trong ảnh."
     },
     "apply": "Phóng to một ảnh số trên màn hình tới mức thấy từng ô vuông điểm ảnh, đếm số ô theo chiều ngang minh họa.",
     "links": [
      "2.8",
      "2.10",
      "3.9"
     ],
     "slug": "camera-thi-giac-may"
    },
    {
     "code": "2.10",
     "title": "Nhiễu và lọc tín hiệu",
     "grades": [
      5
     ],
     "model": "sensor",
     "goal": "Hiểu số đo cảm biến nhảy nhót do nhiễu và cách lấy trung bình nhiều lần đo để ổn định.",
     "scenario": "Số khoảng cách nhảy 28, 35, 29, 41 cm minh họa dù tường đứng yên: robot lấy trung bình vài lần đo mới quyết định dừng.",
     "predict": {
      "q": "Cách đơn giản để giảm nhiễu số đo cảm biến là gì?",
      "options": [
       "Đo nhiều lần rồi lấy trung bình hoặc giá trị giữa",
       "Đo một lần thật nhanh",
       "Tắt cảm biến đi"
      ],
      "answer": 0,
      "explain": "Trung bình nhiều lần đo làm các sai lệch ngẫu nhiên triệt tiêu bớt, số liệu ổn định hơn."
     },
     "misconception": {
      "wrong": "Cảm biến tốt thì số đo không bao giờ nhảy.",
      "right": "Mọi cảm biến đều có nhiễu; kỹ sư luôn lọc tín hiệu trước khi ra quyết định."
     },
     "apply": "Đo chiều dài bàn bằng thước 5 lần, ghi số liệu và tính trung bình; so với một lần đo duy nhất.",
     "links": [
      "2.9",
      "2.1",
      "3.10"
     ],
     "slug": "nhieu-va-loc-tin-hieu"
    }
   ]
  },
  {
   "id": 3,
   "name": "Động cơ & chuyển động",
   "tag": "Cơ bắp làm robot cử động",
   "color": "#8b5cf6",
   "status": "sau",
   "desc": "Động cơ biến điện thành chuyển động quay; bánh răng, PWM và phanh quyết định robot đi nhanh, khỏe hay dừng đúng chỗ.",
   "slug": "dong-co-chuyen-dong",
   "nodes": [
    {
     "code": "3.1",
     "title": "Động cơ DC quay liên tục",
     "grades": [
      3,
      4
     ],
     "model": "motor",
     "goal": "Hiểu động cơ DC quay khi có điện, đảo cực điện thì đảo chiều quay.",
     "scenario": "Nối pin vào mô-tơ đồ chơi, trục quay vù vù; đổi hai dây pin cho nhau, mô-tơ quay ngược lại.",
     "predict": {
      "q": "Muốn động cơ DC quay ngược chiều, ta làm gì?",
      "options": [
       "Tăng độ sáng đèn báo",
       "Quay vỏ động cơ",
       "Đảo hai cực điện nối vào động cơ"
      ],
      "answer": 2,
      "explain": "Chiều dòng điện quyết định chiều quay của động cơ DC; đảo cực là đảo chiều."
     },
     "misconception": {
      "wrong": "Động cơ DC tự biết dừng đúng góc mong muốn.",
      "right": "DC quay tự do khi có điện; muốn dừng đúng góc cần cảm biến hoặc động cơ servo/bước."
     },
     "apply": "Vẽ mạch pin–công tắc–động cơ và mũi tên chiều quay; vẽ thêm mạch khi đảo cực.",
     "links": [
      "3.10",
      "3.2",
      "4.1"
     ],
     "slug": "dong-co-dc"
    },
    {
     "code": "3.2",
     "title": "Động cơ servo giữ góc",
     "grades": [
      4,
      5
     ],
     "model": "arm",
     "goal": "Hiểu servo quay tới góc được lệnh (thường trong khoảng 0–180 độ ở loại phổ thông) và giữ nguyên góc đó.",
     "scenario": "Cổ robot quay đúng 45 độ minh họa rồi đứng yên nhìn khách; servo bên trong tự chỉnh để giữ góc dù bị chạm nhẹ.",
     "predict": {
      "q": "Servo khác động cơ DC thường ở điểm nào?",
      "options": [
       "Quay tới góc được lệnh và giữ góc đó",
       "Quay nhanh hơn mọi động cơ",
       "Không cần điện"
      ],
      "answer": 0,
      "explain": "Servo có mạch điều khiển và cảm biến góc bên trong, nhận lệnh góc và tự giữ vị trí."
     },
     "misconception": {
      "wrong": "Servo quay liên tục nhiều vòng như bánh xe.",
      "right": "Servo góc chuẩn chỉ quay trong một khoảng góc giới hạn; loại quay liên tục là biến thể riêng."
     },
     "apply": "Giơ cánh tay theo các góc 0, 45, 90 độ minh họa và giữ nguyên 5 giây như servo giữ góc.",
     "links": [
      "3.1",
      "3.3",
      "4.2"
     ],
     "slug": "dong-co-servo"
    },
    {
     "code": "3.3",
     "title": "Động cơ bước chính xác",
     "grades": [
      5
     ],
     "model": "motor",
     "goal": "Hiểu động cơ bước quay từng bước nhỏ đều nhau, đếm bước là biết đã quay bao nhiêu.",
     "scenario": "Máy in 3D dùng động cơ bước: mỗi bước quay một góc nhỏ cố định minh họa, hàng trăm bước mới hết một vòng, nên vị trí rất chính xác.",
     "predict": {
      "q": "Vì sao máy in và robot chính xác thích động cơ bước?",
      "options": [
       "Vì nó rẻ nhất mọi loại",
       "Quay từng bước đều, đếm bước suy ra vị trí chính xác",
       "Vì không cần điều khiển"
      ],
      "answer": 1,
      "explain": "Mỗi xung lệnh làm trục nhích đúng một bước; tổng số bước cho biết góc đã quay."
     },
     "misconception": {
      "wrong": "Động cơ bước quay êm và nhanh như DC.",
      "right": "Bước quay giật từng nấc và tốc độ tối đa thấp hơn; đánh đổi lấy độ chính xác."
     },
     "apply": "Đi bộ kiểu 'bước đều': mỗi bước 30 cm minh họa, đếm 10 bước rồi đo tổng quãng đường kiểm chứng.",
     "links": [
      "3.2",
      "3.4",
      "4.3"
     ],
     "slug": "dong-co-buoc"
    },
    {
     "code": "3.4",
     "title": "Bánh răng truyền lực",
     "grades": [
      3,
      4,
      5
     ],
     "model": "motor",
     "goal": "Hiểu cặp bánh răng đổi tốc độ và lực: bánh nhỏ dẫn bánh lớn thì chậm lại nhưng khỏe hơn.",
     "scenario": "Động cơ quay nhanh mà yếu; qua bánh răng giảm tốc, bánh xe quay chậm hơn nhưng leo dốc khỏe hẳn.",
     "predict": {
      "q": "Bánh răng nhỏ quay dẫn bánh răng lớn gấp đôi thì bánh lớn quay thế nào?",
      "options": [
       "Nhanh gấp đôi",
       "Đứng yên",
       "Chậm bằng một nửa nhưng lực xoắn mạnh hơn"
      ],
      "answer": 2,
      "explain": "Tỉ số truyền đổi tốc độ lấy lực: chậm đi bao nhiêu lần thì lực xoắn tăng bấy nhiêu lần (bỏ qua hao phí)."
     },
     "misconception": {
      "wrong": "Bánh răng chỉ để trang trí cho đẹp.",
      "right": "Bánh răng truyền chuyển động và biến đổi tốc độ/lực, là trái tim của hộp số."
     },
     "apply": "Quay tay quay của đồ chơi có bánh răng trong suốt (nếu có) và đếm vòng bánh nhỏ so với bánh lớn.",
     "links": [
      "3.3",
      "3.5",
      "4.4"
     ],
     "slug": "banh-rang-truyen-luc"
    },
    {
     "code": "3.5",
     "title": "Tốc độ và mô-men xoắn",
     "grades": [
      5
     ],
     "model": "motor",
     "goal": "Phân biệt tốc độ quay và mô-men xoắn (lực vặn): nhanh chưa chắc khỏe.",
     "scenario": "Robot đua cần tốc độ, robot kéo hàng cần lực vặn; cùng một động cơ không thể vừa nhanh nhất vừa khỏe nhất.",
     "predict": {
      "q": "Mô-men xoắn cho biết điều gì của động cơ?",
      "options": [
       "Lực vặn mạnh yếu khi quay",
       "Màu sơn của động cơ",
       "Độ ồn khi chạy"
      ],
      "answer": 0,
      "explain": "Mô-men xoắn là 'sức vặn': quyết định robot leo dốc, kéo nặng được hay bị khựng."
     },
     "misconception": {
      "wrong": "Động cơ quay càng nhanh thì kéo càng khỏe.",
      "right": "Qua hộp số, tăng tốc độ thường giảm lực vặn và ngược lại; phải chọn theo nhiệm vụ."
     },
     "apply": "Vặn nắp chai bằng tay nắm gần tâm và nắm xa tâm (dùng khăn), cảm nhận lực vặn khác nhau.",
     "links": [
      "3.4",
      "3.6",
      "4.5"
     ],
     "slug": "toc-do-mo-men-xoan"
    },
    {
     "code": "3.6",
     "title": "Điều khiển tốc độ bằng PWM",
     "grades": [
      5
     ],
     "model": "motor",
     "goal": "Hiểu PWM bật tắt điện rất nhanh; tỉ lệ thời gian bật quyết định tốc độ trung bình của động cơ.",
     "scenario": "Đèn LED mờ đi khi PWM bật 30% thời gian minh họa; động cơ cũng chạy chậm lại tương tự mà vẫn giữ lực.",
     "predict": {
      "q": "PWM 50% nghĩa là gì?",
      "options": [
       "Điện áp giảm còn một nửa cố định",
       "Điện bật một nửa thời gian trong mỗi chu kì rất ngắn",
       "Động cơ nghỉ một nửa ngày"
      ],
      "answer": 1,
      "explain": "Bật tắt hàng nghìn lần mỗi giây, động cơ chỉ cảm nhận mức trung bình nên chạy êm ở tốc độ tương ứng."
     },
     "misconception": {
      "wrong": "Giảm tốc độ chỉ có cách giảm điện áp pin.",
      "right": "PWM giữ nguyên điện áp khi bật nên lực kéo tốt hơn cách giảm áp đơn thuần."
     },
     "apply": "Nhấp nháy đèn pin thật nhanh bằng tay (bật tắt liên tục) và quan sát độ sáng cảm nhận được.",
     "links": [
      "3.5",
      "3.7",
      "4.6"
     ],
     "slug": "dieu-khien-toc-do-pwm"
    },
    {
     "code": "3.7",
     "title": "Quay tại chỗ hai bánh",
     "grades": [
      4,
      5
     ],
     "model": "motor",
     "goal": "Hiểu robot hai bánh quay tại chỗ khi hai bánh quay ngược chiều nhau.",
     "scenario": "Robot hút bụi tới góc phòng: bánh trái quay tới, bánh phải quay lui, thân xoay tròn tại chỗ rồi đi hướng mới.",
     "predict": {
      "q": "Muốn robot hai bánh quay tại chỗ sang trái, hai bánh phải thế nào?",
      "options": [
       "Cả hai bánh cùng quay tới",
       "Cả hai bánh đứng yên",
       "Bánh phải quay tới, bánh trái quay lui"
      ],
      "answer": 2,
      "explain": "Hai bánh ngược chiều tạo lực xoay quanh tâm xe; bánh phải tiến đẩy thân xoay sang trái."
     },
     "misconception": {
      "wrong": "Robot phải có bánh lái như ô tô mới rẽ được.",
      "right": "Nhiều robot rẽ bằng cách cho hai bánh chạy tốc độ khác nhau, không cần bánh lái."
     },
     "apply": "Đặt hai tay lên bàn làm hai bánh xe, mô phỏng các kiểu quay tới/lui và đoán hướng xoay của 'xe'.",
     "links": [
      "3.6",
      "3.8",
      "4.7"
     ],
     "slug": "quay-tai-cho-hai-banh"
    },
    {
     "code": "3.8",
     "title": "Đi thẳng không lệch",
     "grades": [
      4,
      5
     ],
     "model": "line",
     "goal": "Hiểu hai động cơ không bao giờ giống hệt nhau nên robot cần cảm biến/hiệu chỉnh để đi thẳng.",
     "scenario": "Lệnh hai bánh cùng tốc độ mà robot vẫn cong dần sang phải: động cơ phải yếu hơn một chút, ma sát hai bên cũng khác.",
     "predict": {
      "q": "Vì sao robot hai bánh hay đi lệch dù lệnh hai bánh bằng nhau?",
      "options": [
       "Động cơ, bánh và ma sát hai bên không hoàn toàn giống nhau",
       "Vì Trái Đất quay",
       "Vì pin đặt lệch màu"
      ],
      "answer": 0,
      "explain": "Sai khác nhỏ tích lũy dần thành lệch hướng; robot khéo dùng cảm biến hướng để tự sửa liên tục."
     },
     "misconception": {
      "wrong": "Lệch đường là do chương trình sai hoàn toàn.",
      "right": "Chương trình đúng vẫn lệch vì phần cứng không hoàn hảo; cần vòng phản hồi sửa sai."
     },
     "apply": "Thả xe đồ chơi chạy thẳng trên sàn 3 lần, đánh dấu điểm cuối mỗi lần và nhận xét độ lệch.",
     "links": [
      "3.7",
      "3.9",
      "4.8"
     ],
     "slug": "di-thang-khong-lech"
    },
    {
     "code": "3.9",
     "title": "Phanh và dừng chính xác",
     "grades": [
      4,
      5
     ],
     "model": "avoid",
     "goal": "Hiểu robot cần quãng đường phanh: chạy càng nhanh, dừng càng xa điểm ngắt điện.",
     "scenario": "Robot chạy nhanh ngắt điện ngay vạch đích vẫn trôi thêm một đoạn minh họa; muốn dừng đúng vạch phải giảm tốc từ sớm.",
     "predict": {
      "q": "Muốn robot dừng đúng vạch đích, cách nào hợp lí?",
      "options": [
       "Chạy hết tốc rồi ngắt điện tại vạch",
       "Giảm tốc dần khi gần đích rồi phanh",
       "Tăng tốc khi gần đích"
      ],
      "answer": 1,
      "explain": "Quán tính đẩy robot trôi tiếp; giảm tốc sớm giúp dừng đúng chỗ và êm."
     },
     "misconception": {
      "wrong": "Ngắt điện là robot dừng ngay lập tức.",
      "right": "Bánh xe và thân còn quán tính, robot trôi thêm; tốc độ càng cao đoạn trôi càng dài."
     },
     "apply": "Đẩy xe đồ chơi hai tốc độ khác nhau rồi chặn tay dừng, so sánh lực đẩy vào tay.",
     "links": [
      "3.8",
      "3.10",
      "4.9"
     ],
     "slug": "phanh-dung-chinh-xac"
    },
    {
     "code": "3.10",
     "title": "Chuyển động mượt mà",
     "grades": [
      4,
      5
     ],
     "model": "motor",
     "goal": "Hiểu tăng/giảm tốc từ từ giúp robot không giật, không làm đổ hàng và đỡ hao pin.",
     "scenario": "Robot bưng cốc nước tăng tốc nhẹ nhàng, nước không sóng sánh; robot giật cục làm nước đổ ra ngoài.",
     "predict": {
      "q": "Vì sao robot chở hàng dễ vỡ nên tăng tốc từ từ?",
      "options": [
       "Để pin đầy thêm",
       "Để cảm biến nhìn rõ màu",
       "Tránh giật mạnh làm hàng xô lệch, đổ vỡ"
      ],
      "answer": 2,
      "explain": "Thay đổi tốc độ đột ngột tạo lực quán tính lớn lên hàng hóa; tăng tốc êm giữ hàng ổn định."
     },
     "misconception": {
      "wrong": "Chuyển động mượt chỉ để cho đẹp mắt.",
      "right": "Mượt còn bảo vệ hàng, giảm mài mòn bánh răng và tiết kiệm năng lượng."
     },
     "apply": "Bưng cốc nước đầy đi nhanh dừng gấp rồi đi chậm dừng êm, so sánh mặt nước.",
     "links": [
      "3.9",
      "3.1",
      "4.10"
     ],
     "slug": "chuyen-dong-muot-ma"
    }
   ]
  },
  {
   "id": 4,
   "name": "Nguồn & pin",
   "tag": "Trái tim năng lượng",
   "color": "#eab308",
   "status": "sau",
   "desc": "Pin cấp điện cho mọi bộ phận. Hiểu điện áp, dung lượng và sạc an toàn giúp robot chạy lâu mà không hỏng, không nguy hiểm.",
   "slug": "nguon-va-pin",
   "nodes": [
    {
     "code": "4.1",
     "title": "Điện áp là gì",
     "grades": [
      4,
      5
     ],
     "model": "battery",
     "goal": "Hiểu điện áp (vôn) như áp lực đẩy dòng điện; mỗi thiết bị cần đúng mức điện áp.",
     "scenario": "Pin tiểu 1,5V, pin robot thường nhiều vôn hơn; cấp điện áp quá cao có thể làm cháy bo mạch.",
     "predict": {
      "q": "Điện áp được đo bằng đơn vị nào?",
      "options": [
       "Mét (m)",
       "Vôn (V)",
       "Kilôgam (kg)"
      ],
      "answer": 1,
      "explain": "Vôn đo 'áp lực' điện; pin và nguồn ghi rõ số vôn để nối đúng thiết bị."
     },
     "misconception": {
      "wrong": "Điện áp càng cao robot càng tốt.",
      "right": "Quá điện áp định mức làm hỏng linh kiện; đúng mức mới an toàn và bền."
     },
     "apply": "Đọc nhãn pin và bộ sạc ở nhà (không tháo mở), ghi lại số vôn của ba thiết bị.",
     "links": [
      "4.10",
      "4.2",
      "5.1"
     ],
     "slug": "dien-ap-la-gi"
    },
    {
     "code": "4.2",
     "title": "Dung lượng pin mAh",
     "grades": [
      4,
      5
     ],
     "model": "battery",
     "goal": "Hiểu mAh cho biết pin chứa bao nhiêu điện lượng: số càng lớn, chạy càng lâu ở cùng mức tiêu thụ.",
     "scenario": "Hai pin cùng điện áp, pin 2000 mAh minh họa chạy lâu gấp đôi pin 1000 mAh nếu robot tiêu thụ như nhau.",
     "predict": {
      "q": "Pin 2000 mAh cấp dòng 500 mA minh họa thì chạy khoảng bao lâu?",
      "options": [
       "Khoảng 30 phút",
       "Khoảng 40 giờ",
       "Khoảng 4 giờ"
      ],
      "answer": 2,
      "explain": "Thời gian ≈ dung lượng chia dòng tiêu thụ: 2000 ÷ 500 = 4 giờ (lí thuyết, thực tế ít hơn chút)."
     },
     "misconception": {
      "wrong": "mAh càng lớn thì điện áp càng cao.",
      "right": "mAh là dung lượng, vôn là điện áp: hai thông số khác nhau, cần cả hai khi chọn pin."
     },
     "apply": "Tính thời gian chạy minh họa cho robot tiêu thụ 250 mA với pin 1000 mAh và pin 3000 mAh.",
     "links": [
      "4.1",
      "4.3",
      "5.2"
     ],
     "slug": "dung-luong-pin-mah"
    },
    {
     "code": "4.3",
     "title": "Sạc pin an toàn",
     "grades": [
      3,
      4,
      5
     ],
     "model": "battery",
     "goal": "Biết quy tắc sạc: đúng bộ sạc, nơi thoáng mát, không sạc pin phồng/hỏng, có người lớn giám sát.",
     "scenario": "Pin robot phồng lên bất thường: đội thi dừng sạc ngay, để xa vật dễ cháy và báo người lớn xử lí.",
     "predict": {
      "q": "Thấy pin phồng hoặc nóng bất thường khi sạc, em nên làm gì?",
      "options": [
       "Ngừng sạc, tránh xa và báo người lớn",
       "Tiếp tục sạc cho đầy",
       "Chọc thủng cho xẹp xuống"
      ],
      "answer": 0,
      "explain": "Pin phồng là dấu hiệu hỏng nguy hiểm, có thể cháy nổ; tuyệt đối không chọc thủng hay dùng tiếp."
     },
     "misconception": {
      "wrong": "Sạc qua đêm không ai trông cũng không sao.",
      "right": "Sạc cần nơi thoáng, tránh vật dễ cháy và nên có người lớn để ý, nhất là pin đã cũ."
     },
     "apply": "Viết thẻ quy tắc sạc pin 5 điều dán cạnh góc sạc của lớp.",
     "links": [
      "4.2",
      "4.4",
      "5.3"
     ],
     "slug": "sac-pin-an-toan"
    },
    {
     "code": "4.4",
     "title": "Pin yếu robot biểu hiện sao",
     "grades": [
      3,
      4
     ],
     "model": "battery",
     "goal": "Nhận biết dấu hiệu pin yếu: chạy chậm, đèn mờ, cảm biến đo sai, tự tắt.",
     "scenario": "Cuối buổi, robot đi chậm dần và rẽ lệch: không phải hỏng động cơ mà điện áp pin đã tụt xuống.",
     "predict": {
      "q": "Dấu hiệu nào thường do pin yếu gây ra?",
      "options": [
       "Robot chạy nhanh hơn",
       "Robot chạy chậm, đèn mờ dần",
       "Vỏ robot đổi màu"
      ],
      "answer": 1,
      "explain": "Điện áp tụt làm động cơ yếu, đèn mờ, bo mạch có thể khởi động lại liên tục."
     },
     "misconception": {
      "wrong": "Robot chậm là chắc chắn động cơ hỏng.",
      "right": "Hãy kiểm tra pin trước: thay pin đầy mà hết chậm thì nguyên nhân là pin yếu."
     },
     "apply": "Quan sát đèn pin khi pin mới và pin cũ, ghi lại khác biệt độ sáng.",
     "links": [
      "4.3",
      "4.5",
      "5.4"
     ],
     "slug": "pin-yeu-bieu-hien"
    },
    {
     "code": "4.5",
     "title": "Tiết kiệm năng lượng cho robot",
     "grades": [
      4,
      5
     ],
     "model": "battery",
     "goal": "Biết các cách tiết kiệm: giảm tốc khi không cần nhanh, tắt đèn/cảm biến thừa, robot nhẹ.",
     "scenario": "Robot tuần tra tắt camera khi đứng yên chờ, chỉ bật khi chuyển động, pin dùng được lâu hơn hẳn.",
     "predict": {
      "q": "Cách nào giúp robot tiết kiệm pin rõ rệt?",
      "options": [
       "Bật mọi đèn cho sáng",
       "Chở thêm vật nặng",
       "Giảm tốc độ và tắt bộ phận không dùng tới"
      ],
      "answer": 2,
      "explain": "Động cơ và đèn là nơi tiêu thụ chính; dùng vừa đủ nhu cầu kéo dài thời gian chạy."
     },
     "misconception": {
      "wrong": "Tiết kiệm pin là việc của riêng viên pin.",
      "right": "Chương trình và thiết kế quyết định mức tiêu thụ: robot nhẹ, chạy êm, ngủ khi rảnh thì pin lâu hết."
     },
     "apply": "Liệt kê 5 bộ phận tiêu thụ điện của một robot và đánh dấu bộ phận nào tắt được khi chờ.",
     "links": [
      "4.4",
      "4.6",
      "5.5"
     ],
     "slug": "tiet-kiem-nang-luong-robot"
    },
    {
     "code": "4.6",
     "title": "Năng lượng mặt trời cho robot",
     "grades": [
      4,
      5
     ],
     "model": "battery",
     "goal": "Hiểu tấm pin mặt trời biến ánh sáng thành điện, hiệu quả phụ thuộc độ sáng và góc chiếu.",
     "scenario": "Robot sân trường sạc bằng tấm pin mặt trời buổi trưa nắng gắt nhanh hơn hẳn buổi chiều nhiều mây.",
     "predict": {
      "q": "Tấm pin mặt trời tạo điện tốt nhất khi nào?",
      "options": [
       "Nắng mạnh, tấm pin hướng thẳng về phía Mặt Trời",
       "Ban đêm trời quang",
       "Khi bị che bóng một nửa"
      ],
      "answer": 0,
      "explain": "Ánh sáng càng mạnh và chiếu vuông góc, điện tạo ra càng nhiều; che bóng làm giảm mạnh sản lượng."
     },
     "misconception": {
      "wrong": "Pin mặt trời lưu điện như pin sạc.",
      "right": "Tấm pin chỉ tạo điện khi có sáng; muốn dùng ban đêm phải sạc vào pin lưu trữ."
     },
     "apply": "Đặt máy tính bỏ túi dùng pin mặt trời dưới nắng và trong bóng râm, so sánh màn hình.",
     "links": [
      "4.5",
      "4.7",
      "5.6"
     ],
     "slug": "nang-luong-mat-troi-robot"
    },
    {
     "code": "4.7",
     "title": "Nguồn điện dự phòng",
     "grades": [
      4,
      5
     ],
     "model": "battery",
     "goal": "Hiểu vai trò pin dự phòng và chuyển nguồn để robot không tắt giữa nhiệm vụ quan trọng.",
     "scenario": "Robot bệnh viện mang thuốc: pin chính yếu, hệ thống tự chuyển sang pin dự phòng và báo kỹ thuật viên.",
     "predict": {
      "q": "Vì sao robot quan trọng cần nguồn dự phòng?",
      "options": [
       "Để robot nặng hơn cho vững",
       "Để không tắt đột ngột giữa nhiệm vụ khi pin chính hết/hỏng",
       "Để chạy nhanh gấp đôi"
      ],
      "answer": 1,
      "explain": "Dự phòng giúp robot hoàn thành hoặc dừng an toàn thay vì chết máy giữa chừng."
     },
     "misconception": {
      "wrong": "Có pin dự phòng thì không cần sạc pin chính.",
      "right": "Dự phòng chỉ là lưới an toàn; vẫn phải sạc và kiểm tra cả hai nguồn."
     },
     "apply": "Thiết kế phương án dự phòng cho buổi trình diễn robot: pin, dây, bộ sạc dự phòng gồm những gì?",
     "links": [
      "4.6",
      "4.8",
      "5.7"
     ],
     "slug": "nguon-dien-du-phong"
    },
    {
     "code": "4.8",
     "title": "Dòng điện và quá tải",
     "grades": [
      5
     ],
     "model": "motor",
     "goal": "Hiểu dòng điện (ampe) và quá tải: động cơ kẹt bánh hút dòng lớn làm nóng dây, cháy mạch.",
     "scenario": "Bánh robot kẹt vào thảm, động cơ gồng mình hút dòng gấp nhiều lần minh họa, dây điện nóng lên nhanh chóng.",
     "predict": {
      "q": "Khi bánh xe bị kẹt mà động cơ vẫn cố quay, điều gì xảy ra?",
      "options": [
       "Dòng điện giảm về không",
       "Pin tự đầy lại",
       "Dòng điện tăng vọt, động cơ và dây nóng lên"
      ],
      "answer": 2,
      "explain": "Động cơ kẹt không quay được nên điện năng biến thành nhiệt; cầu chì/mạch bảo vệ phải ngắt kịp thời."
     },
     "misconception": {
      "wrong": "Quá tải chỉ làm robot chạy chậm, không nguy hiểm.",
      "right": "Quá tải gây nóng, hỏng mạch, thậm chí cháy; robot tốt có bảo vệ quá dòng."
     },
     "apply": "Giải thích vì sao cầu chì trong nhà đứt khi dùng quá nhiều thiết bị cùng lúc.",
     "links": [
      "4.7",
      "4.9",
      "5.8"
     ],
     "slug": "dong-dien-qua-tai"
    },
    {
     "code": "4.9",
     "title": "Trạm sạc tự động",
     "grades": [
      4,
      5
     ],
     "model": "map",
     "goal": "Hiểu robot tự tìm trạm sạc bằng tín hiệu hồng ngoại/vạch dẫn và khớp nối sạc khi pin yếu.",
     "scenario": "Robot hút bụi pin yếu tự lần theo tín hiệu trạm sạc, lùi vào khớp nối và bắt đầu nạp điện.",
     "predict": {
      "q": "Robot hút bụi tìm về trạm sạc nhờ điều gì?",
      "options": [
       "Tín hiệu dẫn đường từ trạm (hồng ngoại/vạch) và cảm biến của robot",
       "Trạm sạc tự chạy đi tìm robot",
       "May mắn đi loanh quanh"
      ],
      "answer": 0,
      "explain": "Trạm phát tín hiệu định hướng, robot dùng cảm biến dò theo và căn chỉnh để khớp điểm sạc."
     },
     "misconception": {
      "wrong": "Robot nhớ đường về trạm hoàn hảo mọi lúc.",
      "right": "Đồ đạc thay đổi, tín hiệu bị che có thể làm robot lạc; thiết kế tốt có cách tìm lại."
     },
     "apply": "Vẽ sơ đồ phòng, đánh dấu vị trí đặt trạm sạc sao cho robot dễ tìm về nhất và giải thích.",
     "links": [
      "4.8",
      "4.10",
      "5.9"
     ],
     "slug": "tram-sac-tu-dong"
    },
    {
     "code": "4.10",
     "title": "Tuổi thọ pin",
     "grades": [
      5
     ],
     "model": "battery",
     "goal": "Hiểu pin sạc giảm dung lượng dần sau nhiều chu kì sạc xả và cách dùng để pin bền.",
     "scenario": "Sau vài năm, pin robot chạy được nửa thời gian ban đầu dù sạc đầy: pin đã lão hóa theo chu kì sử dụng.",
     "predict": {
      "q": "Điều gì làm pin sạc mau lão hóa hơn?",
      "options": [
       "Để pin nơi mát, sạc vừa đủ",
       "Nóng bức, sạc xả cạn kiệt liên tục",
       "Dùng bộ sạc đúng chuẩn"
      ],
      "answer": 1,
      "explain": "Nhiệt độ cao và xả cạn sâu thường xuyên làm pin xuống cấp nhanh; dùng điều độ giúp pin bền."
     },
     "misconception": {
      "wrong": "Pin sạc dùng mãi không giảm chất lượng.",
      "right": "Mọi pin sạc đều lão hóa theo thời gian và số chu kì; dung lượng giảm dần là bình thường."
     },
     "apply": "Hỏi người lớn về chiếc điện thoại cũ mau hết pin hơn xưa và ghi lại nguyên nhân có thể.",
     "links": [
      "4.9",
      "4.1",
      "5.10"
     ],
     "slug": "tuoi-tho-pin"
    }
   ]
  },
  {
   "id": 5,
   "name": "Điều khiển & lập trình",
   "tag": "Bộ não ra lệnh",
   "color": "#22c55e",
   "status": "sau",
   "desc": "Chương trình là dãy lệnh robot làm theo từng bước: tuần tự, rẽ nhánh nếu-thì, lặp lại và ghi nhớ bằng biến.",
   "slug": "dieu-khien-lap-trinh",
   "nodes": [
    {
     "code": "5.1",
     "title": "Lệnh tuần tự từng bước",
     "grades": [
      3,
      4
     ],
     "model": "code",
     "goal": "Hiểu chương trình chạy các lệnh theo thứ tự từ trên xuống, sai thứ tự là sai kết quả.",
     "scenario": "Robot pha nước: lấy cốc, rót nước, mới uống. Đảo thứ tự rót trước lấy cốc thì nước đổ ra bàn.",
     "predict": {
      "q": "Chương trình tuần tự thực hiện các lệnh theo cách nào?",
      "options": [
       "Lần lượt từng lệnh theo thứ tự đã viết",
       "Tất cả cùng một lúc",
       "Ngẫu nhiên lệnh nào trước cũng được"
      ],
      "answer": 0,
      "explain": "Máy tính/robot làm đúng thứ tự lệnh; người lập trình phải sắp xếp trình tự hợp lí."
     },
     "misconception": {
      "wrong": "Robot tự hiểu ý muốn nên thứ tự lệnh không quan trọng.",
      "right": "Robot chỉ làm đúng chữ trong chương trình, không tự sửa thứ tự sai."
     },
     "apply": "Viết 6 lệnh tuần tự cho robot đánh răng và nhờ bạn diễn đúng từng lệnh.",
     "links": [
      "5.10",
      "5.2",
      "6.1"
     ],
     "slug": "lenh-tuan-tu"
    },
    {
     "code": "5.2",
     "title": "Điều kiện nếu-thì",
     "grades": [
      3,
      4,
      5
     ],
     "model": "code",
     "goal": "Dùng nếu-thì để robot rẽ nhánh hành động tùy tình huống cảm biến báo về.",
     "scenario": "Nếu khoảng cách tới tường nhỏ hơn 20 cm minh họa thì dừng và rẽ phải, ngược lại cứ đi thẳng.",
     "predict": {
      "q": "Lệnh 'nếu trời mưa thì mang ô' trong chương trình robot tương ứng với cấu trúc nào?",
      "options": [
       "Vòng lặp vô hạn",
       "Điều kiện nếu-thì kiểm tra tình huống rồi mới hành động",
       "Lệnh tắt nguồn"
      ],
      "answer": 1,
      "explain": "Nếu-thì kiểm tra một điều kiện đúng/sai và chọn hành động phù hợp."
     },
     "misconception": {
      "wrong": "Robot dùng nếu-thì là đã có cảm xúc.",
      "right": "Nếu-thì chỉ là quy tắc logic do người viết, không phải cảm xúc hay suy nghĩ như người."
     },
     "apply": "Viết ba quy tắc nếu-thì cho robot tưới cây dựa trên cảm biến độ ẩm đất.",
     "links": [
      "5.1",
      "5.3",
      "6.2"
     ],
     "slug": "dieu-kien-neu-thi"
    },
    {
     "code": "5.3",
     "title": "Vòng lặp lặp lại việc",
     "grades": [
      3,
      4,
      5
     ],
     "model": "code",
     "goal": "Dùng vòng lặp để robot lặp một hành động nhiều lần mà không viết lại lệnh.",
     "scenario": "Robot vẽ hình vuông: lặp 4 lần 'đi thẳng, rẽ 90 độ' thay vì viết tám lệnh rời nhau.",
     "predict": {
      "q": "Vòng lặp giúp ích gì cho chương trình?",
      "options": [
       "Làm robot chạy nhanh hơn động cơ",
       "Thay thế pin",
       "Lặp lại hành động nhiều lần với ít lệnh hơn, dễ sửa"
      ],
      "answer": 2,
      "explain": "Một khối lệnh lặp lại theo số lần hoặc tới khi đủ điều kiện, chương trình gọn và dễ chỉnh."
     },
     "misconception": {
      "wrong": "Vòng lặp không bao giờ dừng được.",
      "right": "Vòng lặp có số lần hoặc điều kiện dừng; quên điều kiện dừng mới gây lặp vô hạn."
     },
     "apply": "Viết chương trình lặp cho robot nhấp nháy đèn 5 lần, mỗi lần sáng 1 giây minh họa.",
     "links": [
      "5.2",
      "5.4",
      "6.3"
     ],
     "slug": "vong-lap"
    },
    {
     "code": "5.4",
     "title": "Biến ghi nhớ trạng thái",
     "grades": [
      4,
      5
     ],
     "model": "code",
     "goal": "Hiểu biến là ô nhớ lưu giá trị thay đổi được như số vòng đã đi, mức pin, điểm số.",
     "scenario": "Robot đếm số hộp đã gắp bằng biến dem_hop: mỗi lần gắp xong, biến tăng thêm 1.",
     "predict": {
      "q": "Biến trong chương trình dùng để làm gì?",
      "options": [
       "Lưu giá trị có thể thay đổi trong lúc chạy",
       "Trang trí màn hình",
       "Thay dây điện"
      ],
      "answer": 0,
      "explain": "Biến giữ dữ liệu như bộ đếm, tốc độ hiện tại; chương trình đọc và cập nhật biến khi cần."
     },
     "misconception": {
      "wrong": "Biến chỉ lưu được một giá trị mãi mãi.",
      "right": "Giá trị biến thay đổi liên tục theo diễn biến chương trình, đó là sức mạnh của nó."
     },
     "apply": "Dùng thẻ giấy làm biến 'diem', cộng điểm mỗi lần trả lời đúng trong trò chơi lớp.",
     "links": [
      "5.3",
      "5.5",
      "6.4"
     ],
     "slug": "bien-trang-thai"
    },
    {
     "code": "5.5",
     "title": "Hàm dùng lại nhiều lần",
     "grades": [
      5
     ],
     "model": "code",
     "goal": "Gói một chuỗi lệnh thành hàm có tên để gọi lại nhiều nơi, sửa một chỗ là xong.",
     "scenario": "Hàm 'chao_khach' gồm vẫy tay, cúi đầu, phát tiếng chào; robot gọi hàm mỗi khi có khách thay vì viết lại ba lệnh.",
     "predict": {
      "q": "Lợi ích lớn nhất của hàm là gì?",
      "options": [
       "Làm chương trình dài hơn",
       "Viết một lần, gọi nhiều lần; sửa một chỗ áp dụng mọi nơi",
       "Giấu chương trình khỏi người khác"
      ],
      "answer": 1,
      "explain": "Hàm giúp chương trình gọn, dễ đọc, dễ sửa và ít lỗi sao chép."
     },
     "misconception": {
      "wrong": "Hàm chỉ dùng được một lần duy nhất.",
      "right": "Hàm sinh ra để gọi lại nhiều lần với các tình huống khác nhau."
     },
     "apply": "Đặt tên hàm cho chuỗi việc buổi sáng của em và liệt kê các bước bên trong.",
     "links": [
      "5.4",
      "5.6",
      "6.5"
     ],
     "slug": "ham-dung-lai"
    },
    {
     "code": "5.6",
     "title": "Điều khiển từ xa",
     "grades": [
      3,
      4
     ],
     "model": "talk",
     "goal": "Hiểu robot nhận lệnh qua sóng vô tuyến/hồng ngoại từ tay cầm và phản hồi gần như tức thì.",
     "scenario": "Em bấm nút tiến trên tay cầm, tín hiệu bay tới robot, robot chạy tới; thả nút, robot dừng.",
     "predict": {
      "q": "Tay cầm điều khiển gửi lệnh tới robot bằng cách nào?",
      "options": [
       "Dây thừng kéo",
       "Tiếng hét thật to",
       "Sóng vô tuyến hoặc tia hồng ngoại"
      ],
      "answer": 2,
      "explain": "Tín hiệu không dây mang mã lệnh; robot giải mã và thực hiện tương ứng."
     },
     "misconception": {
      "wrong": "Điều khiển từ xa nghĩa là robot tự quyết định mọi thứ.",
      "right": "Người vẫn ra lệnh từng bước; robot tự hành mới tự quyết định theo chương trình và cảm biến."
     },
     "apply": "So sánh ưu nhược điểm của điều khiển tay và robot tự chạy theo chương trình.",
     "links": [
      "5.5",
      "5.7",
      "6.6"
     ],
     "slug": "dieu-khien-tu-xa"
    },
    {
     "code": "5.7",
     "title": "Khối lệnh kéo thả",
     "grades": [
      3,
      4,
      5
     ],
     "model": "code",
     "goal": "Lập trình bằng khối kéo thả như Scratch: ghép khối đúng khớp mới chạy, tránh lỗi gõ chữ.",
     "scenario": "Kéo khối 'lặp 4 lần' ôm lấy khối 'đi thẳng, rẽ phải', robot vẽ ngay hình vuông trên sa bàn.",
     "predict": {
      "q": "Ưu điểm của lập trình khối kéo thả cho người mới là gì?",
      "options": [
       "Không lo lỗi chính tả lệnh, nhìn hình khối là hiểu cấu trúc",
       "Chạy nhanh hơn mọi ngôn ngữ",
       "Không cần suy nghĩ thuật toán"
      ],
      "answer": 0,
      "explain": "Khối lệnh loại bỏ lỗi gõ sai cú pháp, giúp tập trung vào logic; thuật toán vẫn phải tự nghĩ."
     },
     "misconception": {
      "wrong": "Kéo thả khối là trò chơi, không phải lập trình thật.",
      "right": "Đó là lập trình thật với cùng logic điều kiện, lặp, biến như viết chữ."
     },
     "apply": "Ghép chương trình khối cho robot đi hình tam giác và dự đoán góc rẽ mỗi đỉnh.",
     "links": [
      "5.6",
      "5.8",
      "6.7"
     ],
     "slug": "khoi-lenh-keo-tha"
    },
    {
     "code": "5.8",
     "title": "Gỡ lỗi chương trình robot",
     "grades": [
      4,
      5
     ],
     "model": "code",
     "goal": "Biết quy trình gỡ lỗi: quan sát hiện tượng, đoán nguyên nhân, thử sửa từng chỗ, kiểm tra lại.",
     "scenario": "Robot cứ rẽ trái thay vì phải: kiểm tra dây động cơ, rồi tới lệnh rẽ, cuối cùng phát hiện hai dây bị nối chéo.",
     "predict": {
      "q": "Bước đầu tiên khi gỡ lỗi robot nên là gì?",
      "options": [
       "Thay toàn bộ linh kiện",
       "Quan sát và mô tả rõ hiện tượng sai",
       "Viết lại chương trình từ đầu ngay"
      ],
      "answer": 1,
      "explain": "Hiểu rõ lỗi xảy ra khi nào, thế nào mới khoanh vùng nguyên nhân chính xác."
     },
     "misconception": {
      "wrong": "Lỗi là do robot 'không nghe lời'.",
      "right": "Lỗi luôn có nguyên nhân cụ thể ở chương trình, dây nối hoặc cảm biến; gỡ lỗi là truy tìm nguyên nhân đó."
     },
     "apply": "Tạo một lỗi cố ý trong chương trình khối của bạn cùng bàn và đổi nhau gỡ lỗi.",
     "links": [
      "5.7",
      "5.9",
      "6.8"
     ],
     "slug": "go-loi-chuong-trinh"
    },
    {
     "code": "5.9",
     "title": "Máy trạng thái của robot",
     "grades": [
      5
     ],
     "model": "code",
     "goal": "Hiểu robot chuyển giữa các trạng thái (chờ, đi, gắp, sạc) theo sự kiện và điều kiện rõ ràng.",
     "scenario": "Robot giao hàng: trạng thái CHỜ, nhận đơn chuyển sang ĐI, tới nơi chuyển GIAO, pin yếu chuyển SẠC.",
     "predict": {
      "q": "Trong máy trạng thái, điều gì làm robot chuyển trạng thái?",
      "options": [
       "Thời gian tự trôi qua bất kể tình huống",
       "Màu vỏ robot",
       "Sự kiện hoặc điều kiện thỏa mãn, ví dụ pin yếu thì đi sạc"
      ],
      "answer": 2,
      "explain": "Mỗi trạng thái có hành vi riêng và điều kiện chuyển rõ ràng, giúp chương trình phức tạp vẫn ngăn nắp."
     },
     "misconception": {
      "wrong": "Robot chỉ có một trạng thái là bật hoặc tắt.",
      "right": "Robot thật có nhiều trạng thái hoạt động; vẽ sơ đồ trạng thái giúp không sót tình huống."
     },
     "apply": "Vẽ sơ đồ trạng thái cho đèn giao thông: xanh, vàng, đỏ và điều kiện chuyển.",
     "links": [
      "5.8",
      "5.10",
      "6.9"
     ],
     "slug": "may-trang-thai"
    },
    {
     "code": "5.10",
     "title": "Nhiệm vụ nhiều bước",
     "grades": [
      4,
      5
     ],
     "model": "code",
     "goal": "Chia nhiệm vụ lớn thành các bước nhỏ có thứ tự và điểm kiểm tra hoàn thành.",
     "scenario": "Nhiệm vụ 'mang sách tới bàn cô': tìm sách, gắp sách, đi tới bàn, đặt xuống, quay về; mỗi bước xong mới sang bước sau.",
     "predict": {
      "q": "Vì sao chia nhiệm vụ lớn thành bước nhỏ giúp robot thành công hơn?",
      "options": [
       "Mỗi bước dễ lập trình, dễ kiểm tra và sửa lỗi riêng",
       "Robot thích việc nhỏ",
       "Pin dùng ít hơn hẳn"
      ],
      "answer": 0,
      "explain": "Chia nhỏ giúp xác định rõ đầu vào, đầu ra từng bước và biết chính xác bước nào hỏng khi thất bại."
     },
     "misconception": {
      "wrong": "Cứ viết một lệnh 'làm hết mọi việc' là robot hiểu.",
      "right": "Robot cần từng bước cụ thể; nhiệm vụ càng lớn càng phải chia nhỏ rõ ràng."
     },
     "apply": "Chia nhiệm vụ 'dọn bàn học' thành 6 bước nhỏ cho robot và ghi điều kiện xong của mỗi bước.",
     "links": [
      "5.9",
      "5.1",
      "6.10"
     ],
     "slug": "nhiem-vu-nhieu-buoc"
    }
   ]
  },
  {
   "id": 6,
   "name": "Định vị & bản đồ",
   "tag": "Robot biết mình ở đâu",
   "color": "#3b82f6",
   "status": "sau",
   "desc": "Dò vạch, đếm vòng bánh, đọc bản đồ lưới và tránh vật cản để robot đi đúng đường và quay về trạm sạc.",
   "slug": "dinh-vi-ban-do",
   "nodes": [
    {
     "code": "6.1",
     "title": "Dò vạch đen trên sàn",
     "grades": [
      3,
      4,
      5
     ],
     "model": "line",
     "goal": "Hiểu robot dò vạch dùng cảm biến hồng ngoại so sánh sáng/tối để bám theo đường kẻ.",
     "scenario": "Hai cảm biến dưới gầm: vạch đen lệch trái thì robot rẽ trái theo, giữ vạch luôn nằm giữa hai cảm biến.",
     "predict": {
      "q": "Robot dò vạch biết mình lệch khỏi vạch nhờ điều gì?",
      "options": [
       "Camera nhìn thấy biển báo",
       "La bàn chỉ hướng vạch",
       "Cảm biến hai bên đọc sáng/tối khác nhau khi vạch lệch"
      ],
      "answer": 2,
      "explain": "So sánh tín hiệu cảm biến trái/phải cho biết vạch đang lệch phía nào để lái sửa."
     },
     "misconception": {
      "wrong": "Robot dò vạch 'nhìn thấy' đường như người.",
      "right": "Nó chỉ đo sáng tối tại vài điểm dưới gầm và phản ứng theo quy tắc đã lập trình."
     },
     "apply": "Dán băng keo đen thành đường cong trên sàn, đẩy xe đồ chơi bám theo và mô tả cách lái sửa.",
     "links": [
      "6.10",
      "6.2",
      "7.1"
     ],
     "slug": "do-vach-den"
    },
    {
     "code": "6.2",
     "title": "Đếm vòng bánh xe",
     "grades": [
      4,
      5
     ],
     "model": "map",
     "goal": "Ước lượng quãng đường bằng cách đếm vòng quay bánh xe nhân chu vi bánh.",
     "scenario": "Bánh xe chu vi 20 cm minh họa quay 10 vòng thì robot đi khoảng 2 mét, nếu bánh không trượt.",
     "predict": {
      "q": "Bánh chu vi 25 cm minh họa quay 8 vòng, robot đi khoảng bao xa?",
      "options": [
       "Khoảng 2 mét",
       "Khoảng 25 cm",
       "Khoảng 8 mét"
      ],
      "answer": 0,
      "explain": "Quãng đường = chu vi × số vòng = 25 × 8 = 200 cm = 2 m (khi bánh lăn không trượt)."
     },
     "misconception": {
      "wrong": "Đếm vòng bánh cho vị trí chính xác tuyệt đối.",
      "right": "Bánh trượt, sàn trơn làm sai số tích lũy; cần kết hợp mốc và cảm biến khác để sửa."
     },
     "apply": "Đo chu vi bánh xe đạp đồ chơi bằng dây, lăn 5 vòng và kiểm chứng quãng đường bằng thước.",
     "links": [
      "6.1",
      "6.3",
      "7.2"
     ],
     "slug": "dem-vong-banh-xe"
    },
    {
     "code": "6.3",
     "title": "Bản đồ lưới ô vuông",
     "grades": [
      3,
      4,
      5
     ],
     "model": "map",
     "goal": "Đọc bản đồ lưới: mỗi ô là một vị trí, robot di chuyển theo hàng/cột và tránh ô vật cản.",
     "scenario": "Sàn lớp chia lưới minh họa 5×5 ô; robot ở ô (1,1) muốn tới ô (4,3) phải đi phải 3 ô, lên 2 ô, tránh ô bàn ghế.",
     "predict": {
      "q": "Trên bản đồ lưới, ô đánh dấu vật cản có ý nghĩa gì?",
      "options": [
       "Đó là ô đích đến",
       "Robot không được đi vào ô đó",
       "Đó là ô sạc pin"
      ],
      "answer": 1,
      "explain": "Bản đồ lưới biến không gian thật thành các ô đi được/không đi được để lập kế hoạch đường."
     },
     "misconception": {
      "wrong": "Bản đồ lưới chỉ dùng trong trò chơi điện tử.",
      "right": "Robot kho hàng thật cũng chia sàn thành lưới để quản lí vị trí và đường đi."
     },
     "apply": "Vẽ lưới 5×5 cho lớp học, đánh dấu bàn ghế là vật cản và tìm đường từ cửa tới bàn giáo viên.",
     "links": [
      "6.2",
      "6.4",
      "7.3"
     ],
     "slug": "ban-do-luoi-o-vuong"
    },
    {
     "code": "6.4",
     "title": "Robot thoát mê cung",
     "grades": [
      4,
      5
     ],
     "model": "map",
     "goal": "Hiểu chiến thuật bám tường: luôn giữ tay phải chạm tường giúp thoát nhiều mê cung đơn giản.",
     "scenario": "Robot trong mê cung luôn rẽ phải khi có thể, đi thẳng khi không rẽ được, cuối cùng tìm thấy lối ra.",
     "predict": {
      "q": "Chiến thuật bám tường phải hoạt động dựa trên nguyên tắc nào?",
      "options": [
       "Chạy thật nhanh ngẫu nhiên",
       "Phá tường đi tắt",
       "Luôn giữ một phía tiếp xúc tường để không đi vòng lặp vô ích"
      ],
      "answer": 2,
      "explain": "Bám một phía tường biến mê cung thành một đường liên tục dẫn tới lối ra trong mê cung đơn giản không có vòng cô lập."
     },
     "misconception": {
      "wrong": "Bám tường giải được mọi mê cung trên đời.",
      "right": "Mê cung có đảo tường tách rời hoặc lối ra ở giữa có thể làm chiến thuật này thất bại; cần ghi nhớ đường đã đi."
     },
     "apply": "Vẽ mê cung giấy và dùng ngón tay bám tường phải để tìm lối ra, đếm số bước.",
     "links": [
      "6.3",
      "6.5",
      "7.4"
     ],
     "slug": "robot-thoat-me-cung"
    },
    {
     "code": "6.5",
     "title": "Tránh vật cản chủ động",
     "grades": [
      3,
      4,
      5
     ],
     "model": "avoid",
     "goal": "Kết hợp cảm biến khoảng cách và quy tắc lái để robot vòng qua vật cản trước khi va chạm.",
     "scenario": "Cảm biến siêu âm báo vật cản cách 15 cm minh họa, robot giảm tốc, rẽ phải một đoạn rồi quay lại hướng cũ.",
     "predict": {
      "q": "Thứ tự hợp lí khi robot tránh vật cản là gì?",
      "options": [
       "Phát hiện từ xa, giảm tốc, lái vòng qua, tiếp tục đường cũ",
       "Va vào rồi mới tính",
       "Tăng tốc lao qua"
      ],
      "answer": 0,
      "explain": "Phát hiện sớm cho thời gian và khoảng trống để vòng tránh an toàn."
     },
     "misconception": {
      "wrong": "Tránh vật cản chỉ cần cảm biến chạm.",
      "right": "Chạm là đã va; tránh chủ động cần đo khoảng cách từ xa bằng siêu âm/hồng ngoại/camera."
     },
     "apply": "Đặt hộp giấy làm vật cản trên đường xe đồ chơi điều khiển, thử ba cách vòng qua và chọn cách êm nhất.",
     "links": [
      "6.4",
      "6.6",
      "7.5"
     ],
     "slug": "tranh-vat-can-chu-dong"
    },
    {
     "code": "6.6",
     "title": "Điểm mốc định vị",
     "grades": [
      4,
      5
     ],
     "model": "map",
     "goal": "Hiểu robot dùng điểm mốc dễ nhận biết (mã QR, vạch màu, biển số) để sửa sai số vị trí.",
     "scenario": "Robot kho hàng quét mã QR dán trên sàn mỗi vài mét minh họa, biết chính xác mình đang ở đâu và xóa sai số tích lũy.",
     "predict": {
      "q": "Điểm mốc giúp robot điều gì?",
      "options": [
       "Tăng tốc độ tối đa",
       "Xác định lại vị trí chính xác, sửa sai số tích lũy",
       "Sạc pin nhanh hơn"
      ],
      "answer": 1,
      "explain": "Giữa các mốc robot ước lượng bằng bánh xe; gặp mốc là 'chốt' lại vị trí thật."
     },
     "misconception": {
      "wrong": "Có bản đồ là robot không bao giờ lạc.",
      "right": "Sai số cảm biến tích lũy dần; mốc định vị là cách kéo robot về đúng vị trí thật."
     },
     "apply": "Đi bịt mắt (có bạn giữ an toàn) 10 bước rồi mở mắt kiểm tra lệch bao xa so với đích.",
     "links": [
      "6.5",
      "6.7",
      "7.6"
     ],
     "slug": "diem-moc-dinh-vi"
    },
    {
     "code": "6.7",
     "title": "GPS định vị vệ tinh",
     "grades": [
      5
     ],
     "model": "map",
     "goal": "Hiểu GPS tính vị trí từ tín hiệu nhiều vệ tinh, hoạt động tốt ngoài trời, yếu trong nhà.",
     "scenario": "Robot giao hàng ngoài sân định vị bằng GPS; chui vào nhà, tín hiệu vệ tinh bị mái che làm vị trí nhảy loạn.",
     "predict": {
      "q": "Vì sao GPS hoạt động kém trong nhà?",
      "options": [
       "Trong nhà không có điện",
       "Vệ tinh tắt khi trời tối",
       "Tín hiệu vệ tinh yếu, bị tường và mái nhà cản/phản xạ"
      ],
      "answer": 2,
      "explain": "Sóng GPS rất yếu khi tới mặt đất; vật liệu xây dựng cản và phản xạ làm phép đo sai lệch."
     },
     "misconception": {
      "wrong": "GPS cho vị trí chính xác tới từng centimet mọi lúc.",
      "right": "GPS dân dụng sai số vài mét là bình thường; robot cần thêm cảm biến khác để chính xác hơn."
     },
     "apply": "Mở bản đồ điện thoại trong lớp và ngoài sân (người lớn hỗ trợ), so sánh vòng tròn sai số vị trí.",
     "links": [
      "6.6",
      "6.8",
      "7.7"
     ],
     "slug": "gps-dinh-vi-ve-tinh"
    },
    {
     "code": "6.8",
     "title": "Định vị trong nhà",
     "grades": [
      5
     ],
     "model": "vision",
     "goal": "Biết các cách định vị trong nhà thay GPS: mã QR sàn, vạch dẫn, camera, sóng radio mốc.",
     "scenario": "Robot bệnh viện lần theo vạch màu trên sàn và quét mã ở mỗi ngã rẽ để tới đúng phòng bệnh.",
     "predict": {
      "q": "Cách nào phù hợp để robot định vị trong nhà?",
      "options": [
       "Mã QR/vạch dẫn/camera nhận diện mốc trong nhà",
       "Chỉ dựa vào GPS",
       "Nghe tiếng vọng của tường"
      ],
      "answer": 0,
      "explain": "Trong nhà dùng mốc nhân tạo và cảm biến cục bộ đáng tin cậy hơn tín hiệu vệ tinh."
     },
     "misconception": {
      "wrong": "Không có GPS thì robot trong nhà bó tay.",
      "right": "Kỹ sư có nhiều phương án trong nhà, mỗi phương án đánh đổi chi phí và độ chính xác."
     },
     "apply": "Thiết kế hệ thống mốc cho robot giao sách trong thư viện trường: mốc đặt ở đâu, robot đọc bằng gì?",
     "links": [
      "6.7",
      "6.9",
      "7.8"
     ],
     "slug": "dinh-vi-trong-nha"
    },
    {
     "code": "6.9",
     "title": "Lập kế hoạch đường đi",
     "grades": [
      4,
      5
     ],
     "model": "map",
     "goal": "Tìm đường ngắn/an toàn trên bản đồ trước khi đi, cân nhắc vật cản và quãng đường.",
     "scenario": "Robot xem bản đồ lưới, thử các tuyến: đường ngắn nhất sát bàn ghế, đường dài hơn một chút nhưng thoáng và an toàn.",
     "predict": {
      "q": "Đường đi tốt cho robot có phải luôn là đường ngắn nhất?",
      "options": [
       "Đúng, ngắn nhất luôn tốt nhất mọi mặt",
       "Không, còn cần an toàn, tránh chỗ hẹp và đông người",
       "Đường dài nhất mới tốt"
      ],
      "answer": 1,
      "explain": "Kế hoạch đường cân bằng độ dài, an toàn, năng lượng và độ tin cậy của cảm biến."
     },
     "misconception": {
      "wrong": "Robot cứ đi rồi tính, kế hoạch là thừa.",
      "right": "Lập kế hoạch trước giúp tránh ngõ cụt và tiết kiệm pin; gặp thay đổi thì tính lại."
     },
     "apply": "Trên bản đồ lưới lớp học, vẽ hai tuyến đường tới đích và so sánh độ dài, số vật cản gần kề.",
     "links": [
      "6.8",
      "6.10",
      "7.9"
     ],
     "slug": "lap-ke-hoach-duong-di"
    },
    {
     "code": "6.10",
     "title": "Quay về trạm sạc",
     "grades": [
      4,
      5
     ],
     "model": "battery",
     "goal": "Hiểu robot theo dõi pin và tự quay về trạm trước khi cạn, tính cả quãng đường về.",
     "scenario": "Pin còn 25% minh họa, robot hủy nhiệm vụ mới, quay về trạm sạc để không chết máy giữa hành lang.",
     "predict": {
      "q": "Vì sao robot phải về trạm khi pin còn một phần, chưa cạn hẳn?",
      "options": [
       "Pin còn lại để trang trí",
       "Trạm sạc chỉ nhận robot pin đầy",
       "Cần đủ pin cho quãng đường về và dự phòng sự cố"
      ],
      "answer": 2,
      "explain": "Về sớm đảm bảo tới nơi an toàn; chờ cạn pin là kẹt giữa đường, phải người tới cứu."
     },
     "misconception": {
      "wrong": "Robot cứ làm tới khi tắt rồi sạc cũng được.",
      "right": "Tắt giữa đường gây cản trở và hại pin; quản lí năng lượng là phần của nhiệm vụ."
     },
     "apply": "Tính minh họa: robot đi 1 mét tốn 2% pin, trạm cách 10 mét, pin còn bao nhiêu phần trăm thì phải về?",
     "links": [
      "6.9",
      "6.1",
      "7.10"
     ],
     "slug": "quay-ve-tram-sac"
    }
   ]
  },
  {
   "id": 7,
   "name": "Trí tuệ robot",
   "tag": "Nhận diện và quyết định",
   "color": "#ec4899",
   "status": "sau",
   "desc": "AI giúp robot nhận diện hình, phân loại vật, nghe giọng nói — nhưng cũng có thể sai, nên luôn cần kiểm chứng.",
   "slug": "tri-tue-robot",
   "nodes": [
    {
     "code": "7.1",
     "title": "Nhận diện hình dạng",
     "grades": [
      3,
      4
     ],
     "model": "vision",
     "goal": "Hiểu chương trình nhận diện hình qua cạnh, góc và tỉ lệ trong ảnh camera.",
     "scenario": "Robot phân loại khối gỗ: khối vuông có 4 cạnh bằng nhau, khối tròn không góc; camera chụp và chương trình đo các đặc điểm đó.",
     "predict": {
      "q": "Chương trình phân biệt hình vuông và hình tròn trong ảnh nhờ điều gì?",
      "options": [
       "Mùi của khối gỗ",
       "Số cạnh/góc và hình dáng đường viền",
       "Âm thanh khi gõ"
      ],
      "answer": 1,
      "explain": "Đặc điểm hình học của đường viền (cạnh thẳng, góc, độ cong) là dấu hiệu phân loại."
     },
     "misconception": {
      "wrong": "Robot nhìn hình và hiểu ngay như người.",
      "right": "Nó đo các đặc điểm số học rồi so với mẫu; hình bị che khuất một phần dễ làm nó nhầm."
     },
     "apply": "Vẽ hình vuông, tròn, tam giác bị che một góc và đố bạn nhận diện, liên hệ khó khăn của robot.",
     "links": [
      "7.10",
      "7.2",
      "8.1"
     ],
     "slug": "nhan-dien-hinh-dang"
    },
    {
     "code": "7.2",
     "title": "Nhận diện khuôn mặt",
     "grades": [
      5
     ],
     "model": "vision",
     "goal": "Hiểu nhận diện khuôn mặt đo khoảng cách các điểm đặc trưng và so với dữ liệu đã đăng kí, kèm vấn đề riêng tư.",
     "scenario": "Robot lễ tân chào đúng tên khách quen nhờ so khuôn mặt với ảnh đã đăng kí; khách lạ thì nó chỉ chào chung.",
     "predict": {
      "q": "Nhận diện khuôn mặt hoạt động dựa trên điều gì?",
      "options": [
       "Đọc suy nghĩ của người đối diện",
       "Nghe nhịp tim",
       "Đo vị trí tương đối của mắt, mũi, miệng rồi so mẫu"
      ],
      "answer": 2,
      "explain": "Các điểm đặc trưng khuôn mặt tạo thành 'dấu vân' số học để so khớp với hồ sơ đã lưu."
     },
     "misconception": {
      "wrong": "Nhận diện khuôn mặt luôn đúng 100%.",
      "right": "Ánh sáng, góc mặt, khẩu trang và người giống nhau đều gây nhầm; hệ thống tốt báo độ tin cậy và có phương án dự phòng."
     },
     "apply": "Thảo luận: trường có nên dùng nhận diện khuôn mặt điểm danh không, lợi ích và lo ngại là gì?",
     "links": [
      "7.1",
      "7.3",
      "8.2"
     ],
     "slug": "nhan-dien-khuon-mat"
    },
    {
     "code": "7.3",
     "title": "Phân loại vật thể",
     "grades": [
      4,
      5
     ],
     "model": "vision",
     "goal": "Hiểu robot phân loại vật theo màu, hình, kích thước để sắp xếp vào đúng nhóm.",
     "scenario": "Robot tái chế nhìn băng chuyền: chai nhựa vào thùng xanh, lon kim loại vào thùng xám, giấy vào thùng vàng.",
     "predict": {
      "q": "Robot phân loại rác quyết định thùng chứa dựa trên điều gì?",
      "options": [
       "Đặc điểm nhận diện được như hình dáng, màu, chất liệu cảm biến đo",
       "Sở thích của robot",
       "Thứ tự ngẫu nhiên"
      ],
      "answer": 0,
      "explain": "Cảm biến và chương trình phân loại gán mỗi vật một nhãn, tay gắp đưa vật tới đúng thùng."
     },
     "misconception": {
      "wrong": "Phân loại chỉ cần camera là đủ mọi trường hợp.",
      "right": "Vật giống nhau khác chất liệu cần thêm cảm biến; kết hợp nhiều dấu hiệu mới chắc chắn."
     },
     "apply": "Phân loại 12 đồ vật trong hộp bút theo hai tiêu chí khác nhau và ghi quy tắc của em.",
     "links": [
      "7.2",
      "7.4",
      "8.3"
     ],
     "slug": "phan-loai-vat-the"
    },
    {
     "code": "7.4",
     "title": "Học từ ví dụ",
     "grades": [
      5
     ],
     "model": "vision",
     "goal": "Hiểu học máy: cho máy nhiều ví dụ đã gắn nhãn để nó tự rút ra quy luật phân loại.",
     "scenario": "Cho robot xem hàng nghìn ảnh mèo và chó đã gắn nhãn minh họa, nó học dấu hiệu phân biệt rồi đoán ảnh mới chưa từng thấy.",
     "predict": {
      "q": "Học máy khác lập trình quy tắc cứng ở điểm nào?",
      "options": [
       "Máy không cần dữ liệu",
       "Máy tự rút quy luật từ ví dụ thay vì người viết mọi quy tắc",
       "Máy học bằng cách đọc sách giáo khoa"
      ],
      "answer": 1,
      "explain": "Người cung cấp ví dụ và nhãn, thuật toán tìm mẫu chung; chất lượng ví dụ quyết định chất lượng học."
     },
     "misconception": {
      "wrong": "Cho máy xem vài ví dụ là nó hiểu hoàn hảo.",
      "right": "Ít ví dụ hoặc ví dụ lệch làm máy học sai; cần nhiều ví dụ đa dạng và kiểm tra độc lập."
     },
     "apply": "Dạy bạn phân biệt hai loại lá bằng 5 ví dụ mỗi loại, rồi kiểm tra bằng lá mới.",
     "links": [
      "7.3",
      "7.5",
      "8.4"
     ],
     "slug": "hoc-tu-vi-du"
    },
    {
     "code": "7.5",
     "title": "Độ tin cậy của dự đoán",
     "grades": [
      5
     ],
     "model": "vision",
     "goal": "Hiểu AI đưa ra dự đoán kèm độ tin cậy; tin cậy thấp thì nên hỏi người hoặc kiểm tra thêm.",
     "scenario": "Robot đoán vật trước mặt là 'chai nước, tin cậy 55%' minh họa: quá mờ, nó tiến lại gần chụp rõ hơn trước khi gắp.",
     "predict": {
      "q": "Khi độ tin cậy dự đoán thấp, robot nên làm gì?",
      "options": [
       "Cứ hành động thật nhanh",
       "Tắt nguồn",
       "Thu thập thêm thông tin hoặc hỏi người trước khi hành động"
      ],
      "answer": 2,
      "explain": "Biết mình không chắc là trí tuệ: kiểm tra thêm tránh hành động sai gây hậu quả."
     },
     "misconception": {
      "wrong": "AI đã nói là chắc chắn đúng.",
      "right": "Dự đoán AI là xác suất; con số tin cậy cho biết mức chắc chắn, không phải bảo đảm tuyệt đối."
     },
     "apply": "Chơi trò đoán vật trong hộp kín bằng sờ: ghi mức chắc chắn của em trước khi mở hộp kiểm chứng.",
     "links": [
      "7.4",
      "7.6",
      "8.5"
     ],
     "slug": "do-tin-cay-du-doan"
    },
    {
     "code": "7.6",
     "title": "Tự học đường đi",
     "grades": [
      5
     ],
     "model": "map",
     "goal": "Hiểu robot ghi nhớ kết quả thử đường: đường thành công được ưu tiên, đường cụt bị tránh lần sau.",
     "scenario": "Lần đầu robot mất 5 phút minh họa tìm lối ra mê cung; ghi nhớ các ngã rẽ đúng, lần hai nó đi thẳng một mạch.",
     "predict": {
      "q": "Robot 'tự học đường' nhờ cơ chế nào?",
      "options": [
       "Ghi nhớ trải nghiệm và ưu tiên lựa chọn từng thành công",
       "Bản đồ tự vẽ lại sàn nhà",
       "Động cơ mạnh dần lên"
      ],
      "answer": 0,
      "explain": "Thử, ghi kết quả, điều chỉnh lựa chọn: đó là vòng học từ kinh nghiệm của robot."
     },
     "misconception": {
      "wrong": "Robot tự học nghĩa là không cần người lập trình nữa.",
      "right": "Người vẫn thiết kế cách học và giới hạn an toàn; robot chỉ tối ưu trong khuôn khổ đó."
     },
     "apply": "Đi từ lớp tới thư viện hai lần, ghi lại điểm mốc giúp lần hai nhanh và chắc chắn hơn.",
     "links": [
      "7.5",
      "7.7",
      "8.6"
     ],
     "slug": "tu-hoc-duong-di"
    },
    {
     "code": "7.7",
     "title": "Nhận diện giọng nói",
     "grades": [
      4,
      5
     ],
     "model": "talk",
     "goal": "Hiểu robot biến sóng âm thành chữ bằng cách so mẫu âm thanh với mô hình ngôn ngữ.",
     "scenario": "Em nói 'robot, tiến lên', micro thu sóng âm, chương trình nhận diện thành câu lệnh rồi robot mới chạy.",
     "predict": {
      "q": "Bước đầu tiên của nhận diện giọng nói là gì?",
      "options": [
       "Robot đoán ý nghĩ",
       "Micro thu âm thanh thành tín hiệu số",
       "Loa phát lại câu nói"
      ],
      "answer": 1,
      "explain": "Âm thanh phải thành số trước; sau đó mô hình so khớp mẫu âm với từ vựng đã học."
     },
     "misconception": {
      "wrong": "Robot nghe hiểu mọi giọng, mọi tiếng ồn như nhau.",
      "right": "Tiếng ồn, giọng địa phương, nói quá nhanh đều làm giảm độ chính xác nhận diện."
     },
     "apply": "Đọc cùng một câu ở nơi yên tĩnh và nơi ồn (sân trường) cho trợ lí giọng nói, so sánh kết quả.",
     "links": [
      "7.6",
      "7.8",
      "8.7"
     ],
     "slug": "nhan-dien-giong-noi"
    },
    {
     "code": "7.8",
     "title": "Quyết định an toàn của AI",
     "grades": [
      5
     ],
     "model": "safety",
     "goal": "Hiểu khi không chắc chắn, robot ưu tiên hành động an toàn: chậm lại, dừng, hỏi người.",
     "scenario": "Trẻ nhỏ bất ngờ chạy ngang trước robot giao hàng: AI chưa rõ vật gì, robot phanh ngay thay vì đoán rồi đi tiếp.",
     "predict": {
      "q": "Nguyên tắc an toàn khi AI không chắc chắn là gì?",
      "options": [
       "Tăng tốc cho qua nhanh",
       "Bỏ qua cảm biến",
       "Ưu tiên dừng/chậm lại để tránh gây hại"
      ],
      "answer": 2,
      "explain": "Hậu quả va chạm nặng hơn chậm vài giây; thiết kế an toàn đặt con người lên trước tốc độ."
     },
     "misconception": {
      "wrong": "AI thông minh thì không cần quy tắc an toàn cứng.",
      "right": "Quy tắc an toàn là hàng rào cuối cùng khi AI đoán sai; càng thông minh càng cần hàng rào rõ."
     },
     "apply": "Viết 4 quy tắc an toàn cho robot chạy trong hành lang trường giờ ra chơi.",
     "links": [
      "7.7",
      "7.9",
      "8.8"
     ],
     "slug": "quyet-dinh-an-toan-ai"
    },
    {
     "code": "7.9",
     "title": "Sai lầm của AI",
     "grades": [
      4,
      5
     ],
     "model": "vision",
     "goal": "Nhận biết AI có thể nhầm lẫn có hệ thống do dữ liệu học lệch hoặc tình huống lạ.",
     "scenario": "Robot phân loại nhầm túi nilon trong suốt là 'không có vật' vì lúc học nó chưa từng thấy vật trong suốt.",
     "predict": {
      "q": "Nguyên nhân phổ biến khiến AI nhận diện sai là gì?",
      "options": [
       "Tình huống lạ chưa có trong dữ liệu học hoặc dữ liệu học bị lệch",
       "AI cố tình phá hoại",
       "Pin yếu làm AI buồn"
      ],
      "answer": 0,
      "explain": "AI giỏi trong phạm vi đã học; ngoài phạm vi đó nó đoán mò và có thể sai tự tin."
     },
     "misconception": {
      "wrong": "AI sai một lần là đồ bỏ đi.",
      "right": "Sai lầm là dữ liệu quý: phân tích, bổ sung ví dụ, kiểm tra lại giúp hệ thống tốt dần."
     },
     "apply": "Tìm một ví dụ AI dịch/nhận diện sai mà em biết và đoán nguyên nhân.",
     "links": [
      "7.8",
      "7.10",
      "8.9"
     ],
     "slug": "sai-lam-cua-ai"
    },
    {
     "code": "7.10",
     "title": "Kiểm chứng thông tin AI",
     "grades": [
      4,
      5
     ],
     "model": "code",
     "goal": "Biết kiểm chứng câu trả lời của AI bằng nguồn tin cậy khác trước khi tin và làm theo.",
     "scenario": "AI nói một con số nghe rất chắc chắn; em tra sách giáo khoa và hỏi thầy cô, phát hiện con số đó sai.",
     "predict": {
      "q": "Cách đúng khi AI đưa thông tin quan trọng là gì?",
      "options": [
       "Tin ngay vì AI nói rất tự tin",
       "Đối chiếu với nguồn tin cậy khác trước khi sử dụng",
       "Chia sẻ ngay cho mọi người"
      ],
      "answer": 1,
      "explain": "AI có thể bịa thông tin nghe hợp lí; kiểm chứng độc lập là kĩ năng bắt buộc thời AI."
     },
     "misconception": {
      "wrong": "AI trả lời trôi chảy nghĩa là đúng.",
      "right": "Trôi chảy là khả năng ngôn ngữ, không bảo đảm sự thật; luôn kiểm chứng việc quan trọng."
     },
     "apply": "Hỏi AI một câu kiến thức, rồi kiểm chứng đáp án bằng sách giáo khoa, ghi lại khớp/lệch.",
     "links": [
      "7.9",
      "7.1",
      "8.10"
     ],
     "slug": "kiem-chung-thong-tin-ai"
    }
   ]
  },
  {
   "id": 8,
   "name": "Robot giao tiếp",
   "tag": "Nói, nghe và biểu cảm",
   "color": "#14b8a6",
   "status": "sau",
   "desc": "Robot giao tiếp bằng tiếng nói, đèn trạng thái, cử chỉ và biểu cảm để con người hiểu nó đang làm gì.",
   "slug": "robot-giao-tiep",
   "nodes": [
    {
     "code": "8.1",
     "title": "Robot phát tiếng nói",
     "grades": [
      3,
      4
     ],
     "model": "talk",
     "goal": "Hiểu tổng hợp giọng nói: chương trình biến chữ thành âm thanh phát qua loa.",
     "scenario": "Robot đọc to thông báo của lớp: chữ trên màn hình được biến thành giọng nói rõ ràng qua loa nhỏ.",
     "predict": {
      "q": "Robot phát tiếng nói từ văn bản nhờ công nghệ nào?",
      "options": [
       "Tổng hợp giọng nói biến chữ thành âm thanh",
       "Thu âm sẵn mọi câu trên đời",
       "Người nấp trong robot đọc"
      ],
      "answer": 0,
      "explain": "Hệ thống tổng hợp ghép các đơn vị âm thanh theo văn bản, đọc được cả câu chưa từng thu âm."
     },
     "misconception": {
      "wrong": "Giọng robot nghe giống người là do có người đọc trực tiếp.",
      "right": "Giọng tổng hợp ngày càng tự nhiên nhưng vẫn là máy tạo âm thanh từ chữ."
     },
     "apply": "Dùng tính năng đọc văn bản trên điện thoại/máy tính và nhận xét giọng đọc dấu câu.",
     "links": [
      "8.10",
      "8.2",
      "9.1"
     ],
     "slug": "robot-phat-tieng-noi"
    },
    {
     "code": "8.2",
     "title": "Nhận lệnh thoại",
     "grades": [
      4,
      5
     ],
     "model": "talk",
     "goal": "Hiểu chuỗi xử lí lệnh thoại: nghe, nhận diện chữ, hiểu ý định, thực hiện, phản hồi.",
     "scenario": "Em nói 'bật đèn bàn', robot nhận diện chữ, hiểu ý định bật đèn, bật đèn rồi đáp 'đã bật'.",
     "predict": {
      "q": "Sau khi nhận diện được chữ từ giọng nói, robot còn phải làm gì trước khi hành động?",
      "options": [
       "Sạc pin ngay",
       "Hiểu ý định của câu lệnh để chọn hành động đúng",
       "Đổi màu vỏ"
      ],
      "answer": 1,
      "explain": "Chữ mới là vỏ; hiểu ý định (muốn bật cái gì) mới quyết định hành động."
     },
     "misconception": {
      "wrong": "Nghe rõ chữ là robot tự hiểu mọi mệnh lệnh.",
      "right": "Câu nói mơ hồ, nhiều nghĩa làm robot hiểu sai; nói rõ ràng, ngắn gọn giúp nó chính xác hơn."
     },
     "apply": "Viết 5 lệnh thoại rõ ràng cho robot lớp học và 2 lệnh mơ hồ, giải thích khác biệt.",
     "links": [
      "8.1",
      "8.3",
      "9.2"
     ],
     "slug": "nhan-lenh-thoai"
    },
    {
     "code": "8.3",
     "title": "Biểu cảm khuôn mặt robot",
     "grades": [
      3,
      4
     ],
     "model": "talk",
     "goal": "Hiểu mắt, miệng trên màn hình/đèn LED thể hiện trạng thái và cảm xúc mô phỏng của robot.",
     "scenario": "Robot vui thì mắt cong hình trăng khuyết, buồn ngủ thì mí mắt sụp xuống; biểu cảm giúp em đoán nó đang 'nghĩ' gì.",
     "predict": {
      "q": "Biểu cảm robot có tác dụng chính là gì?",
      "options": [
       "Làm robot thông minh hơn",
       "Tiết kiệm pin",
       "Giúp con người hiểu trạng thái của robot và giao tiếp tự nhiên hơn"
      ],
      "answer": 2,
      "explain": "Biểu cảm là ngôn ngữ không lời: báo đang nghe, đang nghĩ, vui hay gặp lỗi."
     },
     "misconception": {
      "wrong": "Robot cười nghĩa là nó thật sự vui như người.",
      "right": "Đó là biểu cảm được lập trình để giao tiếp; robot không có cảm xúc thật như con người."
     },
     "apply": "Vẽ 4 biểu cảm cho robot: vui, ngạc nhiên, buồn ngủ, lỗi; đố bạn đoán trạng thái.",
     "links": [
      "8.2",
      "8.4",
      "9.3"
     ],
     "slug": "bieu-cam-khuon-mat-robot"
    },
    {
     "code": "8.4",
     "title": "Đèn trạng thái",
     "grades": [
      3,
      4
     ],
     "model": "sensor",
     "goal": "Đọc ý nghĩa màu đèn trạng thái: xanh sẵn sàng, vàng đang xử lí/cảnh báo nhẹ, đỏ lỗi/nguy hiểm.",
     "scenario": "Đèn robot chuyển đỏ nhấp nháy kèm tiếng bíp: bánh bị kẹt, em biết ngay cần tới giúp thay vì đoán mò.",
     "predict": {
      "q": "Đèn đỏ nhấp nháy trên robot thường báo điều gì?",
      "options": [
       "Lỗi hoặc cảnh báo cần chú ý ngay",
       "Pin đã đầy",
       "Robot đang ngủ ngon"
      ],
      "answer": 0,
      "explain": "Quy ước màu đèn giúp người hiểu tình trạng từ xa, không cần đọc màn hình."
     },
     "misconception": {
      "wrong": "Đèn trạng thái chỉ để trang trí cho đẹp.",
      "right": "Đó là kênh thông tin an toàn: màu và nhịp nhấp nháy đều mang ý nghĩa đã quy ước."
     },
     "apply": "Thiết kế bảng đèn trạng thái 4 màu cho robot lớp học và ghi ý nghĩa từng màu/nhịp nháy.",
     "links": [
      "8.3",
      "8.5",
      "9.4"
     ],
     "slug": "den-trang-thai"
    },
    {
     "code": "8.5",
     "title": "Cử chỉ chào hỏi",
     "grades": [
      3,
      4
     ],
     "model": "arm",
     "goal": "Hiểu cử chỉ vẫy tay, cúi đầu được lập trình bằng chuỗi góc khớp theo thời gian.",
     "scenario": "Robot lễ tân giơ tay vẫy ba nhịp minh họa, cúi đầu nhẹ rồi phát tiếng chào khi khách bước vào.",
     "predict": {
      "q": "Cử chỉ vẫy tay của robot được tạo ra bằng cách nào?",
      "options": [
       "Tay robot tự nghĩ ra",
       "Lập trình khớp tay xoay qua lại theo nhịp định sẵn",
       "Gió thổi tay đung đưa"
      ],
      "answer": 1,
      "explain": "Mỗi cử chỉ là chuỗi vị trí khớp theo thời gian do người lập trình biên đạo."
     },
     "misconception": {
      "wrong": "Cử chỉ giống người nghĩa là robot có tình cảm.",
      "right": "Cử chỉ là chương trình chuyển động; nó giúp giao tiếp thân thiện nhưng không phải cảm xúc thật."
     },
     "apply": "Biên đạo cử chỉ chào 4 nhịp cho robot và ghi góc tay từng nhịp minh họa.",
     "links": [
      "8.4",
      "8.6",
      "9.5"
     ],
     "slug": "cu-chi-chao-hoi"
    },
    {
     "code": "8.6",
     "title": "Robot kể chuyện",
     "grades": [
      3,
      4
     ],
     "model": "talk",
     "goal": "Hiểu robot kể chuyện kết hợp giọng đọc, biểu cảm, cử chỉ và hình ảnh theo kịch bản.",
     "scenario": "Giờ kể chuyện, robot đổi giọng nhân vật, mắt nhấp nháy theo tình tiết, dừng lại hỏi lớp đoán đoạn kết.",
     "predict": {
      "q": "Điều gì làm robot kể chuyện hấp dẫn hơn máy phát ghi âm?",
      "options": [
       "Loa to hơn",
       "Vỏ màu sặc sỡ hơn",
       "Kết hợp giọng, biểu cảm, cử chỉ và tương tác hỏi đáp với người nghe"
      ],
      "answer": 2,
      "explain": "Nhiều kênh cùng lúc và tương tác hai chiều giữ sự chú ý, biến nghe thụ động thành tham gia."
     },
     "misconception": {
      "wrong": "Robot tự sáng tác mọi câu chuyện nó kể.",
      "right": "Phần lớn kịch bản do người viết/nạp sẵn; AI có thể hỗ trợ biến tấu nhưng cần người kiểm duyệt nội dung cho trẻ."
     },
     "apply": "Viết kịch bản kể chuyện 6 câu cho robot, ghi kèm biểu cảm/cử chỉ từng câu.",
     "links": [
      "8.5",
      "8.7",
      "9.6"
     ],
     "slug": "robot-ke-chuyen"
    },
    {
     "code": "8.7",
     "title": "Robot hỗ trợ lớp học",
     "grades": [
      4,
      5
     ],
     "model": "talk",
     "goal": "Nhận biết vai trò robot trợ giảng: nhắc việc, phát tài liệu, luyện đọc, ghi điểm danh hỗ trợ.",
     "scenario": "Robot trợ giảng đi quanh lớp phát phiếu bài tập, nhắc nhóm hết giờ thảo luận và chiếu đáp án khi thầy cô ra lệnh.",
     "predict": {
      "q": "Vai trò đúng của robot trong lớp học là gì?",
      "options": [
       "Hỗ trợ thầy cô và học sinh, không thay thế thầy cô",
       "Thay thầy cô dạy mọi môn",
       "Chấm điểm và quyết định hạnh kiểm"
      ],
      "answer": 0,
      "explain": "Robot mạnh ở việc lặp lại, nhắc nhở, trình chiếu; dạy dỗ, thấu hiểu học sinh là việc của con người."
     },
     "misconception": {
      "wrong": "Có robot là không cần giáo viên nữa.",
      "right": "Robot là công cụ hỗ trợ; giáo viên vẫn là người dẫn dắt, đánh giá và chăm sóc học sinh."
     },
     "apply": "Đề xuất 3 việc robot trợ giảng làm tốt và 3 việc phải để thầy cô làm, giải thích lí do.",
     "links": [
      "8.6",
      "8.8",
      "9.7"
     ],
     "slug": "robot-ho-tro-lop-hoc"
    },
    {
     "code": "8.8",
     "title": "Robot làm việc nhóm",
     "grades": [
      5
     ],
     "model": "code",
     "goal": "Hiểu nhiều robot phối hợp bằng cách chia việc, chia sẻ vị trí và tránh va nhau.",
     "scenario": "Ba robot kho hàng chia nhau ba khu vực, liên tục báo vị trí cho nhau để không đâm vào nhau ở ngã rẽ.",
     "predict": {
      "q": "Điều kiện quan trọng để nhiều robot làm việc nhóm hiệu quả là gì?",
      "options": [
       "Mỗi robot chạy thật nhanh bất kể nhau",
       "Chia việc rõ ràng và liên tục chia sẻ thông tin vị trí/trạng thái",
       "Tất cả làm cùng một việc một chỗ"
      ],
      "answer": 1,
      "explain": "Phối hợp cần phân công và truyền thông; thiếu hai thứ đó, đông robot chỉ thêm hỗn loạn."
     },
     "misconception": {
      "wrong": "Càng nhiều robot càng nhanh theo tỉ lệ thuận.",
      "right": "Thêm robot gây tắc nghẽn và va chạm nếu không phối hợp; hiệu quả tăng chậm dần."
     },
     "apply": "Chia việc dọn lớp cho 4 robot tưởng tượng: phân khu vực và quy tắc tránh va nhau.",
     "links": [
      "8.7",
      "8.9",
      "9.8"
     ],
     "slug": "robot-lam-viec-nhom"
    },
    {
     "code": "8.9",
     "title": "Hai robot giao tiếp với nhau",
     "grades": [
      5
     ],
     "model": "talk",
     "goal": "Hiểu robot trao đổi dữ liệu qua sóng vô tuyến theo giao thức: gửi, nhận, xác nhận.",
     "scenario": "Robot A gửi tọa độ hộp hàng cho robot B qua Wi-Fi; B xác nhận đã nhận rồi mới chạy tới gắp.",
     "predict": {
      "q": "Vì sao robot gửi tin cần bên nhận xác nhận?",
      "options": [
       "Để tin bay nhanh hơn",
       "Để tiết kiệm điện",
       "Để chắc chắn tin đã tới nơi, tránh làm việc dựa trên tin bị mất"
      ],
      "answer": 2,
      "explain": "Xác nhận và gửi lại khi mất tin giúp hai robot luôn đồng bộ thông tin quan trọng."
     },
     "misconception": {
      "wrong": "Robot nói chuyện với nhau bằng tiếng người cho vui.",
      "right": "Chúng trao đổi dữ liệu số qua sóng radio; tiếng nói chỉ dành cho giao tiếp với người."
     },
     "apply": "Chơi trò truyền tin giấy trong lớp: thêm bước xác nhận và so sánh độ chính xác.",
     "links": [
      "8.8",
      "8.10",
      "9.9"
     ],
     "slug": "hai-robot-giao-tiep"
    },
    {
     "code": "8.10",
     "title": "Lịch sự với robot",
     "grades": [
      3,
      4,
      5
     ],
     "model": "talk",
     "goal": "Hiểu cách ứng xử văn minh với robot và vì sao thói quen lịch sự với máy ảnh hưởng cách ta đối xử với người.",
     "scenario": "Em nói 'cảm ơn robot' sau khi được giúp; bạn bè cười, nhưng thầy cô khen thói quen lịch sự đáng giữ.",
     "predict": {
      "q": "Vì sao nên ứng xử lịch sự với robot dù nó là máy?",
      "options": [
       "Thói quen lịch sự rèn cách ta đối xử với mọi người xung quanh",
       "Robot sẽ buồn và khóc thật",
       "Robot ghi thù và trả đũa"
      ],
      "answer": 0,
      "explain": "Cách ta nói với máy phản chiếu và củng cố thói quen giao tiếp với người thật."
     },
     "misconception": {
      "wrong": "Với máy thì nói sao cũng được, không ảnh hưởng ai.",
      "right": "Trẻ em học ứng xử qua mọi tương tác; lịch sự với robot là luyện tập lịch sự với người."
     },
     "apply": "Viết 5 câu nói lịch sự khi nhờ robot giúp việc và khi robot làm sai.",
     "links": [
      "8.9",
      "8.1",
      "9.10"
     ],
     "slug": "lich-su-voi-robot"
    }
   ]
  },
  {
   "id": 9,
   "name": "An toàn & đạo đức",
   "tag": "Robot ngoan, người yên tâm",
   "color": "#ef4444",
   "status": "sau",
   "desc": "Dừng khẩn cấp, bảo vệ riêng tư, dùng robot có trách nhiệm: công nghệ mạnh phải đi cùng quy tắc an toàn.",
   "slug": "an-toan-dao-duc",
   "nodes": [
    {
     "code": "9.1",
     "title": "Nút dừng khẩn cấp",
     "grades": [
      3,
      4,
      5
     ],
     "model": "safety",
     "goal": "Hiểu nút dừng khẩn cấp cắt điện động cơ ngay lập tức, đặt nơi dễ thấy dễ bấm.",
     "scenario": "Tay áo bạn vướng vào bánh robot thi đấu, trọng tài nhấn nút đỏ lớn: mọi động cơ dừng ngay trong tích tắc.",
     "predict": {
      "q": "Nút dừng khẩn cấp khác nút tắt thường ở điểm nào?",
      "options": [
       "Chỉ giảm tốc độ một nửa",
       "Phát nhạc cảnh báo",
       "Cắt điện động cơ ngay lập tức, không chờ chương trình xử lí"
      ],
      "answer": 2,
      "explain": "Dừng khẩn cấp là cơ chế an toàn cứng: bấm là ngắt lực động cơ, bất kể chương trình đang làm gì."
     },
     "misconception": {
      "wrong": "Chương trình tự dừng là đủ an toàn, không cần nút cứng.",
      "right": "Chương trình có thể treo/lỗi; nút cứng độc lập là lớp bảo vệ cuối cùng."
     },
     "apply": "Chỉ ra vị trí đặt nút dừng khẩn cấp hợp lí trên robot lớp học và giải thích.",
     "links": [
      "9.10",
      "9.2",
      "10.1"
     ],
     "slug": "nut-dung-khan-cap"
    },
    {
     "code": "9.2",
     "title": "Giới hạn tốc độ gần người",
     "grades": [
      4,
      5
     ],
     "model": "safety",
     "goal": "Hiểu robot giảm tốc khi gần người để đủ thời gian phanh và giảm lực va chạm.",
     "scenario": "Robot giao hàng chạy nhanh ở hành lang trống, tới gần nhóm học sinh thì tự chậm lại như đi bộ nhẹ nhàng.",
     "predict": {
      "q": "Vì sao robot phải giảm tốc khi gần người?",
      "options": [
       "Tốc độ thấp giúp phanh kịp và va chạm nếu có cũng nhẹ hơn",
       "Để người kịp ngắm robot",
       "Để tiết kiệm pin là chính"
      ],
      "answer": 0,
      "explain": "Quãng phanh tỉ lệ với tốc độ; chậm lại gần người là nguyên tắc an toàn cơ bản của robot cộng tác."
     },
     "misconception": {
      "wrong": "Cảm biến tốt thì chạy nhanh gần người vẫn an toàn tuyệt đối.",
      "right": "Cảm biến có thể trễ/sai; giới hạn tốc độ là lớp an toàn không phụ thuộc cảm biến."
     },
     "apply": "Đề xuất tốc độ tối đa minh họa cho robot ở sân trống, hành lang, trong lớp và lí do.",
     "links": [
      "9.1",
      "9.3",
      "10.2"
     ],
     "slug": "gioi-han-toc-do-gan-nguoi"
    },
    {
     "code": "9.3",
     "title": "Riêng tư camera robot",
     "grades": [
      4,
      5
     ],
     "model": "vision",
     "goal": "Hiểu camera robot ghi hình người xung quanh nên cần thông báo, xin phép và giới hạn lưu trữ.",
     "scenario": "Robot lớp học có camera: thầy cô dán thông báo, chỉ bật khi học bài nhận diện vật, không ghi hình giờ ra chơi.",
     "predict": {
      "q": "Việc nào tôn trọng riêng tư khi dùng robot có camera?",
      "options": [
       "Giấu camera ghi lén mọi lúc",
       "Thông báo rõ khi ghi hình và chỉ ghi khi cần thiết",
       "Đăng mọi video lên mạng"
      ],
      "answer": 1,
      "explain": "Người xung quanh có quyền biết mình bị ghi hình, ghi để làm gì và dữ liệu giữ bao lâu."
     },
     "misconception": {
      "wrong": "Camera robot nhỏ nên không cần quan tâm riêng tư.",
      "right": "Mọi ghi hình đều chạm quyền riêng tư; càng nhỏ càng phải thông báo rõ."
     },
     "apply": "Viết thông báo 3 dòng dán cạnh robot camera trong lớp học.",
     "links": [
      "9.2",
      "9.4",
      "10.3"
     ],
     "slug": "rieng-tu-camera-robot"
    },
    {
     "code": "9.4",
     "title": "Dữ liệu cá nhân và robot",
     "grades": [
      5
     ],
     "model": "safety",
     "goal": "Nhận biết dữ liệu cá nhân robot thu thập (giọng nói, khuôn mặt, thói quen) và cách bảo vệ.",
     "scenario": "Robot bạn học nhớ tên, giọng nói và bài em hay sai; dữ liệu đó quý nhưng lộ ra ngoài thì nguy hiểm.",
     "predict": {
      "q": "Dữ liệu nào của em cần được bảo vệ khi dùng robot?",
      "options": [
       "Màu vỏ robot",
       "Số bánh xe robot",
       "Giọng nói, khuôn mặt, tên và thói quen học tập"
      ],
      "answer": 2,
      "explain": "Dữ liệu cá nhân gắn với danh tính và đời sống riêng; thu thập càng ít, bảo vệ càng chặt càng tốt."
     },
     "misconception": {
      "wrong": "Dữ liệu trên robot là của hãng, em không cần quan tâm.",
      "right": "Đó là dữ liệu của em; em và gia đình có quyền biết, kiểm soát và yêu cầu xóa."
     },
     "apply": "Liệt kê dữ liệu một robot bạn học có thể thu thập và đánh dấu dữ liệu nhạy cảm nhất.",
     "links": [
      "9.3",
      "9.5",
      "10.4"
     ],
     "slug": "du-lieu-ca-nhan-robot"
    },
    {
     "code": "9.5",
     "title": "Robot và việc làm",
     "grades": [
      5
     ],
     "model": "build",
     "goal": "Hiểu robot thay đổi việc làm: máy làm việc lặp lại/nguy hiểm, người chuyển sang việc sáng tạo, chăm sóc, giám sát.",
     "scenario": "Robot hàn trong nhà máy làm việc nóng nguy hiểm; công nhân cũ được đào tạo thành kỹ thuật viên giám sát robot.",
     "predict": {
      "q": "Nhận định cân bằng về robot và việc làm là gì?",
      "options": [
       "Robot thay một số việc nhưng cũng tạo việc mới; người cần học kĩ năng mới",
       "Robot sẽ lấy hết mọi việc của con người",
       "Robot không ảnh hưởng gì tới việc làm"
      ],
      "answer": 0,
      "explain": "Lịch sử công nghệ cho thấy việc làm biến đổi chứ không biến mất toàn bộ; học suốt đời là chìa khóa."
     },
     "misconception": {
      "wrong": "Chỉ việc tay chân mới bị robot thay thế.",
      "right": "Cả việc văn phòng lặp lại cũng tự động hóa được; việc sáng tạo, cảm xúc, phán đoán khó thay hơn."
     },
     "apply": "Kể 3 việc robot làm tốt hơn người và 3 việc người làm tốt hơn robot, giải thích.",
     "links": [
      "9.4",
      "9.6",
      "10.5"
     ],
     "slug": "robot-va-viec-lam"
    },
    {
     "code": "9.6",
     "title": "Thiên kiến trong AI robot",
     "grades": [
      5
     ],
     "model": "vision",
     "goal": "Hiểu AI học từ dữ liệu lệch sẽ đối xử không công bằng với một số nhóm người.",
     "scenario": "Robot nhận diện khuôn mặt học chủ yếu từ ảnh một nhóm người nên nhận diện kém nhóm còn lại, gây bất công khi điểm danh.",
     "predict": {
      "q": "Thiên kiến AI thường sinh ra từ đâu?",
      "options": [
       "Robot cố tình ghét ai đó",
       "Dữ liệu học không đại diện đầy đủ mọi nhóm người",
       "Điện áp pin không ổn định"
      ],
      "answer": 1,
      "explain": "Dữ liệu lệch dạy máy quy luật lệch; kiểm tra công bằng trên nhiều nhóm là bước bắt buộc."
     },
     "misconception": {
      "wrong": "Máy móc thì luôn khách quan, không thiên kiến.",
      "right": "Máy học từ dữ liệu của người nên thừa hưởng cả thiên kiến trong dữ liệu đó."
     },
     "apply": "Thảo luận cách kiểm tra một robot nhận diện có công bằng với mọi bạn trong lớp không.",
     "links": [
      "9.5",
      "9.7",
      "10.6"
     ],
     "slug": "thien-kien-trong-ai-robot"
    },
    {
     "code": "9.7",
     "title": "Tái chế robot cũ",
     "grades": [
      3,
      4,
      5
     ],
     "model": "build",
     "goal": "Biết phân loại linh kiện robot cũ: pin xử lí riêng, bo mạch, nhựa, kim loại tái chế đúng nơi.",
     "scenario": "Robot hỏng được tháo ra: pin đưa điểm thu gom pin, khung nhôm bán phế liệu tái chế, bo mạch gửi nơi xử lí điện tử.",
     "predict": {
      "q": "Bộ phận nào của robot cũ tuyệt đối không vứt vào thùng rác thường?",
      "options": [
       "Vỏ nhựa sạch",
       "Bánh cao su",
       "Pin, vì chứa chất độc và nguy cơ cháy"
      ],
      "answer": 2,
      "explain": "Pin và bo mạch chứa chất nguy hại, cần thu gom xử lí riêng để không ô nhiễm đất nước."
     },
     "misconception": {
      "wrong": "Robot cũ vứt đâu cũng được vì là đồ chơi.",
      "right": "Rác điện tử là loại rác nguy hại; phân loại đúng bảo vệ môi trường và thu hồi vật liệu quý."
     },
     "apply": "Lập bảng phân loại 8 bộ phận robot cũ vào các nhóm xử lí tương ứng.",
     "links": [
      "9.6",
      "9.8",
      "10.7"
     ],
     "slug": "tai-che-robot-cu"
    },
    {
     "code": "9.8",
     "title": "An toàn điện với robot",
     "grades": [
      3,
      4,
      5
     ],
     "model": "safety",
     "goal": "Nắm quy tắc an toàn điện: tay khô, không tự mở nguồn điện lưới, báo người lớn khi dây hở, mùi khét.",
     "scenario": "Dây sạc robot bị hở lõi đồng: em không chạm tay ướt vào, rút phích bằng tay khô và báo thầy cô thay dây mới.",
     "predict": {
      "q": "Khi thấy dây điện robot hở lõi, em nên làm gì?",
      "options": [
       "Không chạm vào, báo người lớn xử lí",
       "Dùng tay ướt nắm thử",
       "Lấy kéo cắt bỏ đoạn hở khi đang cắm điện"
      ],
      "answer": 0,
      "explain": "Điện lưới nguy hiểm chết người; trẻ em chỉ nên dùng điện áp thấp của pin và báo người lớn khi có sự cố."
     },
     "misconception": {
      "wrong": "Điện của robot đồ chơi thì chạm sao cũng được.",
      "right": "Phần sạc nối điện lưới vẫn nguy hiểm; pin lớn chập mạch cũng gây bỏng, cháy."
     },
     "apply": "Viết thẻ 5 quy tắc an toàn điện dán ở góc chế tạo robot của lớp.",
     "links": [
      "9.7",
      "9.9",
      "10.8"
     ],
     "slug": "an-toan-dien-voi-robot"
    },
    {
     "code": "9.9",
     "title": "Ba luật robot Asimov",
     "grades": [
      5
     ],
     "model": "safety",
     "goal": "Biết ba luật robot của nhà văn Isaac Asimov trong truyện khoa học viễn tưởng và ý nghĩa gợi mở về an toàn.",
     "scenario": "Trong truyện của Asimov, robot không được làm hại người, phải vâng lời người trừ khi trái luật thứ nhất, và tự bảo vệ mình sau cùng.",
     "predict": {
      "q": "Ba luật robot của Asimov xuất phát từ đâu?",
      "options": [
       "Luật quốc tế bắt buộc mọi robot",
       "Truyện khoa học viễn tưởng, gợi ý tưởng cho đạo đức robot",
       "Sách hướng dẫn lắp robot"
      ],
      "answer": 1,
      "explain": "Asimov viết trong truyện từ những năm 1940; ngày nay nó là khung thảo luận đạo đức, không phải luật kĩ thuật thật."
     },
     "misconception": {
      "wrong": "Mọi robot thật đều được cài ba luật Asimov.",
      "right": "Robot thật dùng quy tắc an toàn cụ thể do kỹ sư thiết kế; ba luật chỉ là ý tưởng văn học."
     },
     "apply": "Viết lại ba luật Asimov bằng lời của em và thêm một luật thứ tư em đề xuất.",
     "links": [
      "9.8",
      "9.10",
      "10.9"
     ],
     "slug": "ba-luat-robot-asimov"
    },
    {
     "code": "9.10",
     "title": "Thiết kế robot có trách nhiệm",
     "grades": [
      5
     ],
     "model": "build",
     "goal": "Hiểu thiết kế có trách nhiệm: nghĩ tới an toàn, riêng tư, môi trường và người dùng yếu thế ngay từ đầu.",
     "scenario": "Đội thi thiết kế robot giao sách có cạnh bo tròn, tốc độ chậm gần người, nút dừng lớn và pin tháo rời để tái chế.",
     "predict": {
      "q": "Thiết kế robot có trách nhiệm nghĩa là gì?",
      "options": [
       "Làm robot đắt nhất có thể",
       "Giấu mọi nhược điểm của robot",
       "Tính trước an toàn, riêng tư, môi trường cho mọi người liên quan"
      ],
      "answer": 2,
      "explain": "Trách nhiệm nằm trong từng quyết định thiết kế, không phải dán thêm nhãn sau khi làm xong."
     },
     "misconception": {
      "wrong": "Robot chạy được là xong, hệ quả tính sau.",
      "right": "Hệ quả với người và môi trường phải nghĩ từ bản phác thảo đầu tiên."
     },
     "apply": "Rà soát một robot tưởng tượng theo 5 tiêu chí trách nhiệm và đề xuất cải tiến mỗi tiêu chí.",
     "links": [
      "9.9",
      "9.1",
      "10.10"
     ],
     "slug": "thiet-ke-robot-trach-nhiem"
    }
   ]
  },
  {
   "id": 10,
   "name": "Xưởng chế tạo",
   "tag": "Tự tay làm robot của em",
   "color": "#f59e0b",
   "status": "sau",
   "desc": "Từ ý tưởng, phác thảo đến lắp ráp, thử nghiệm và trình diễn: quy trình của một kỹ sư robot tập sự.",
   "slug": "xuong-che-tao",
   "nodes": [
    {
     "code": "10.1",
     "title": "Từ ý tưởng tới robot",
     "grades": [
      3,
      4,
      5
     ],
     "model": "build",
     "goal": "Biết biến ý tưởng thành bài toán rõ ràng: robot giúp ai, làm việc gì, thành công trông thế nào.",
     "scenario": "Ý tưởng 'robot giúp lớp' được cụ thể hóa thành 'robot phát phiếu bài tập tới từng bàn trong 2 phút minh họa'.",
     "predict": {
      "q": "Bước đầu tiên biến ý tưởng robot thành dự án khả thi là gì?",
      "options": [
       "Mua ngay linh kiện đắt nhất",
       "Xác định rõ robot giúp ai, làm việc gì, đo thành công bằng gì",
       "Vẽ logo thật đẹp"
      ],
      "answer": 1,
      "explain": "Bài toán rõ ràng dẫn dắt mọi quyết định sau: tính năng, linh kiện, cách kiểm tra."
     },
     "misconception": {
      "wrong": "Ý tưởng càng hoành tráng càng tốt, không cần cụ thể.",
      "right": "Ý tưởng mơ hồ không kiểm chứng được; cụ thể hóa là bước của kỹ sư thật."
     },
     "apply": "Viết thẻ ý tưởng robot: người dùng, việc cần giúp, tiêu chí thành công đo được.",
     "links": [
      "10.10",
      "10.2",
      "1.1"
     ],
     "slug": "tu-y-tuong-toi-robot"
    },
    {
     "code": "10.2",
     "title": "Phác thảo thiết kế robot",
     "grades": [
      3,
      4
     ],
     "model": "build",
     "goal": "Phác thảo robot nhiều góc nhìn, ghi kích thước và vị trí bộ phận trước khi lắp.",
     "scenario": "Trước khi cắt bìa cứng, đội vẽ robot nhìn từ trên và từ bên, ghi rõ chỗ đặt pin, động cơ, cảm biến.",
     "predict": {
      "q": "Vì sao phác thảo trước khi lắp giúp tiết kiệm thời gian?",
      "options": [
       "Bản vẽ làm robot chạy nhanh hơn",
       "Không vẽ thì không được thi",
       "Phát hiện chỗ chật, va chạm bộ phận ngay trên giấy, sửa rẻ hơn sửa thật"
      ],
      "answer": 2,
      "explain": "Sửa trên giấy tốn vài nét bút; sửa trên robot thật tốn tháo lắp và có thể hỏng linh kiện."
     },
     "misconception": {
      "wrong": "Kỹ sư giỏi thì lắp luôn không cần vẽ.",
      "right": "Kỹ sư thật luôn phác thảo, mô hình hóa trước khi chế tạo để giảm rủi ro."
     },
     "apply": "Phác thảo robot của em hai góc nhìn, ghi chú 5 bộ phận và kích thước minh họa.",
     "links": [
      "10.1",
      "10.3",
      "1.2"
     ],
     "slug": "phac-thao-thiet-ke-robot"
    },
    {
     "code": "10.3",
     "title": "Chọn linh kiện phù hợp",
     "grades": [
      4,
      5
     ],
     "model": "build",
     "goal": "Chọn linh kiện theo nhiệm vụ, ngân sách và khả năng tương thích điện áp/kết nối.",
     "scenario": "Robot cần đo khoảng cách chọn cảm biến siêu âm, cần bám vạch chọn hồng ngoại; cả hai phải hợp điện áp bo mạch.",
     "predict": {
      "q": "Tiêu chí quan trọng nhất khi chọn linh kiện robot là gì?",
      "options": [
       "Phù hợp nhiệm vụ và tương thích với hệ thống hiện có",
       "Đắt nhất trên thị trường",
       "Màu sắc giống nhau"
      ],
      "answer": 0,
      "explain": "Linh kiện tốt là linh kiện đúng việc, nối được, nuôi được bằng nguồn hiện có và vừa ngân sách."
     },
     "misconception": {
      "wrong": "Cứ mua linh kiện mạnh nhất là robot giỏi nhất.",
      "right": "Linh kiện thừa sức nặng, tốn pin, khó điều khiển; vừa đủ và tương thích mới là khôn ngoan."
     },
     "apply": "Lập bảng chọn linh kiện cho robot dò vạch: bộ phận, lựa chọn, lí do, điện áp.",
     "links": [
      "10.2",
      "10.4",
      "1.3"
     ],
     "slug": "chon-linh-kien-phu-hop"
    },
    {
     "code": "10.4",
     "title": "Lắp xe robot đầu tiên",
     "grades": [
      3,
      4,
      5
     ],
     "model": "motor",
     "goal": "Lắp xe robot hai bánh hoàn chỉnh: khung, động cơ, bánh, bo mạch, pin và kiểm tra chạy thử.",
     "scenario": "Chiếc xe đầu tiên chạy cong vòng tròn vì một bánh lắp lỏng; siết chặt ốc, xe chạy thẳng băng qua sân.",
     "predict": {
      "q": "Sau khi lắp xong xe robot, việc kiểm tra đầu tiên nên là gì?",
      "options": [
       "Chạy hết tốc độ đường dài ngay",
       "Cho chạy thử ngắn, quan sát hướng đi và tiếng động bất thường",
       "Tháo ra lắp lại toàn bộ"
      ],
      "answer": 1,
      "explain": "Chạy thử ngắn an toàn giúp phát hiện bánh lỏng, dây ngược trước khi vận hành thật."
     },
     "misconception": {
      "wrong": "Lắp đúng bản vẽ thì khỏi cần chạy thử.",
      "right": "Sai lệch nhỏ khi lắp luôn tồn tại; chạy thử là bước bắt buộc của mọi kỹ sư."
     },
     "apply": "Viết nhật kí lắp xe: từng bước, lỗi gặp phải, cách sửa, kết quả chạy thử.",
     "links": [
      "10.3",
      "10.5",
      "1.4"
     ],
     "slug": "lap-xe-robot-dau-tien"
    },
    {
     "code": "10.5",
     "title": "Lắp tay gắp robot",
     "grades": [
      4,
      5
     ],
     "model": "arm",
     "goal": "Lắp tay gắp hai ngón điều khiển bằng servo, chỉnh góc mở khép và lực kẹp.",
     "scenario": "Tay gắp mở quá hẹp không ôm được lon nước; đội chỉnh lại góc servo và đệm cao su, gắp chắc ngay.",
     "predict": {
      "q": "Điều chỉnh nào giúp tay gắp ôm vật lớn hơn?",
      "options": [
       "Giảm điện áp pin",
       "Sơn lại ngón tay",
       "Tăng góc mở của hai ngón khi đón vật"
      ],
      "answer": 2,
      "explain": "Góc mở quyết định kích thước vật lọt vào giữa hai ngón; lực kẹp quyết định giữ chắc khi nâng."
     },
     "misconception": {
      "wrong": "Tay gắp càng cứng càng gắp tốt mọi vật.",
      "right": "Ngón có đệm mềm, lực kẹp vừa phải mới gắp được cả vật cứng lẫn vật dễ vỡ."
     },
     "apply": "Thử gắp ba vật kích thước khác nhau bằng kẹp tự chế và ghi điều chỉnh cần thiết.",
     "links": [
      "10.4",
      "10.6",
      "1.5"
     ],
     "slug": "lap-tay-gap-robot"
    },
    {
     "code": "10.6",
     "title": "Robot giao hàng trong lớp",
     "grades": [
      4,
      5
     ],
     "model": "map",
     "goal": "Thiết kế robot giao đồ trong lớp: đường đi, điểm dừng, tín hiệu báo đã tới nơi.",
     "scenario": "Robot chở hộp bút từ bàn giáo viên tới từng tổ theo vạch sàn, tới nơi phát tiếng bíp và chờ bạn lấy đồ.",
     "predict": {
      "q": "Robot giao hàng trong lớp cần tính năng nào nhất?",
      "options": [
       "Đi đúng tuyến, dừng đúng điểm và báo hiệu rõ ràng",
       "Chạy nhanh nhất có thể",
       "Phát nhạc thật to"
      ],
      "answer": 0,
      "explain": "Giao hàng là bài toán định vị và giao tiếp: đúng nơi, đúng lúc, người nhận biết mà lấy."
     },
     "misconception": {
      "wrong": "Robot giao hàng chỉ cần chở được nặng.",
      "right": "Đường đi an toàn giữa bàn ghế và tín hiệu rõ ràng quan trọng không kém sức chở."
     },
     "apply": "Vẽ tuyến giao hàng trong lớp em, đánh dấu điểm dừng và chỗ cần đi chậm.",
     "links": [
      "10.5",
      "10.7",
      "1.6"
     ],
     "slug": "robot-giao-hang-trong-lop"
    },
    {
     "code": "10.7",
     "title": "Robot tưới cây tự động",
     "grades": [
      4,
      5
     ],
     "model": "sensor",
     "goal": "Kết hợp cảm biến độ ẩm đất và bơm nước: đất khô mới tưới, đủ ẩm thì dừng.",
     "scenario": "Chậu cây lớp học được robot đo độ ẩm mỗi giờ minh họa; đất khô, bơm chạy vài giây, đất đủ ẩm thì ngừng.",
     "predict": {
      "q": "Điều kiện đúng để robot tưới cây là gì?",
      "options": [
       "Cứ đúng giờ là tưới bất kể đất ướt khô",
       "Cảm biến báo đất khô dưới ngưỡng đã đặt",
       "Khi trời mưa to"
      ],
      "answer": 1,
      "explain": "Tưới theo nhu cầu thật của đất tiết kiệm nước và tránh úng rễ, hơn hẳn tưới theo lịch cứng."
     },
     "misconception": {
      "wrong": "Tưới càng nhiều nước cây càng tốt.",
      "right": "Thừa nước làm úng, thối rễ; robot khôn đo rồi mới tưới vừa đủ."
     },
     "apply": "Thiết kế ngưỡng tưới minh họa và quy tắc an toàn khi bình nước cạn.",
     "links": [
      "10.6",
      "10.8",
      "1.7"
     ],
     "slug": "robot-tuoi-cay-tu-dong"
    },
    {
     "code": "10.8",
     "title": "Robot dọn bàn học",
     "grades": [
      4,
      5
     ],
     "model": "arm",
     "goal": "Thiết kế robot dọn bàn: nhận diện đồ vật, gắp từng món về đúng hộp chứa.",
     "scenario": "Robot quét mặt bàn, nhận ra bút, tẩy, thước; gắp từng món thả vào hộp phân loại tương ứng.",
     "predict": {
      "q": "Thách thức lớn nhất của robot dọn bàn là gì?",
      "options": [
       "Bàn quá rộng",
       "Đèn lớp quá sáng",
       "Nhận diện và gắp nhiều vật nhỏ khác hình dạng, dễ lăn"
      ],
      "answer": 2,
      "explain": "Vật nhỏ, đa dạng, chồng chéo làm nhận diện và gắp khó hơn nhiều so với vật lớn đều đặn."
     },
     "misconception": {
      "wrong": "Dọn bàn là việc dễ nhất cho robot.",
      "right": "Việc nhà tưởng dễ với người lại rất khó với robot vì môi trường lộn xộn, khó đoán."
     },
     "apply": "Phân loại đồ trên bàn em thành nhóm robot gắp dễ và khó, giải thích lí do.",
     "links": [
      "10.7",
      "10.9",
      "1.8"
     ],
     "slug": "robot-don-ban-hoc"
    },
    {
     "code": "10.9",
     "title": "Thi đấu robot",
     "grades": [
      4,
      5
     ],
     "model": "battery",
     "goal": "Hiểu tinh thần thi đấu robot: luật rõ ràng, an toàn, tôn trọng đối thủ, học từ thất bại.",
     "scenario": "Robot đội em thua vì hết pin giữa trận; cả đội ghi lại bài học kiểm tra pin vào checklist trận sau.",
     "predict": {
      "q": "Điều quan trọng nhất rút ra sau một trận thua robot là gì?",
      "options": [
       "Phân tích nguyên nhân và cải tiến cho lần sau",
       "Trách trọng tài",
       "Bỏ cuộc không thi nữa"
      ],
      "answer": 0,
      "explain": "Thi đấu là vòng lặp học hỏi: thử, đo, sửa; thắng thua chỉ là dữ kiện để tiến bộ."
     },
     "misconception": {
      "wrong": "Thắng bằng mọi giá kể cả lách luật.",
      "right": "Luật và an toàn là khung của cuộc chơi; thắng nhờ gian lận không có giá trị học tập."
     },
     "apply": "Viết checklist trước trận đấu robot gồm pin, ốc vít, chương trình, dự phòng.",
     "links": [
      "10.8",
      "10.10",
      "1.9"
     ],
     "slug": "thi-dau-robot"
    },
    {
     "code": "10.10",
     "title": "Trình diễn và kể câu chuyện robot",
     "grades": [
      3,
      4,
      5
     ],
     "model": "talk",
     "goal": "Trình bày sản phẩm robot: vấn đề, giải pháp, demo trực tiếp, bài học rút ra.",
     "scenario": "Đội trình diễn robot tưới cây: kể nỗi lo cây chết dịp nghỉ, cho robot tưới thật trước lớp, chia sẻ lần bơm tràn và cách khắc phục.",
     "predict": {
      "q": "Bài trình diễn robot thuyết phục gồm những gì?",
      "options": [
       "Chỉ chiếu video đẹp, không demo",
       "Vấn đề rõ ràng, demo chạy thật, số liệu/bài học trung thực",
       "Khoe linh kiện đắt tiền"
      ],
      "answer": 1,
      "explain": "Khán giả tin vào demo thật và câu chuyện trung thực về khó khăn đã vượt qua."
     },
     "misconception": {
      "wrong": "Trình diễn chỉ cần robot chạy một lần thật đẹp.",
      "right": "Chuẩn bị phương án dự phòng khi demo trục trặc cũng là một phần chuyên nghiệp."
     },
     "apply": "Soạn kịch bản trình diễn 2 phút cho robot của em kèm phương án dự phòng sự cố.",
     "links": [
      "10.9",
      "10.1",
      "1.10"
     ],
     "slug": "trinh-dien-ke-chuyen-robot"
    }
   ]
  }
 ]
};
