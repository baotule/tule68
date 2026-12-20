# Kiểm tra bộ sinh đề M1

Chạy `node tht-m1/test-generators.cjs` từ thư mục gốc để kiểm tra và tạo lại báo cáo.

**Đạt 27000/27000 trường hợp** với 45 mẫu. Mỗi mẫu dùng 200 hạt giống khác nhau cho từng mức Cơ bản, Khá và Nâng cao. Mỗi trường hợp sinh cả Phần I và Phần II, tổng cộng 54000 lượt sinh. Có 5400 trường hợp kèm hình SVG.

Mỗi mẫu đối chiếu kết quả với một cách tính thứ hai trong hàm kiểm tra, chẳng hạn thử từng cách ghép thẻ, tính ngược hoặc duyệt các đường đi. Script kiểm tra bốn lựa chọn phân biệt, vị trí đáp án, sự khớp nhau giữa hai phần, độ dài câu trả lời và miền giá trị (số nguyên không âm tối đa sáu chữ số hoặc tên ngày trong tuần). Script cũng kiểm tra lỗi dữ liệu, từ ngữ cần tránh và câu trùng nguyên văn với kho gốc. Các phép kiểm tự động không đánh giá được toàn bộ sắc thái tiếng Việt hay độ khó sư phạm.

## Phân bố theo chuyên đề

| Mã | Chuyên đề | Số mẫu | Trường hợp đạt |
|---|---|---:|---:|
| 01 | Logic và suy luận | 3 | 1800 |
| 02 | Toán lời văn và sơ đồ đoạn thẳng | 3 | 1800 |
| 03 | Số học và chữ số | 3 | 1800 |
| 04 | Quy luật và dãy | 3 | 1800 |
| 05 | Lịch và đồng hồ | 3 | 1800 |
| 06 | Câu đố điền số | 3 | 1800 |
| 07 | Cực trị có ràng buộc | 3 | 1800 |
| 08 | Thuật toán và mô phỏng quy trình | 3 | 1800 |
| 09 | Mã hóa và biểu diễn thông tin | 3 | 1800 |
| 10 | Đồ thị và đường đi | 3 | 1800 |
| 11 | Đếm, đếm hình và tập hợp | 3 | 1800 |
| 12 | Hình học phẳng, cắt ghép hình | 3 | 1800 |
| 13 | Hình không gian | 3 | 1800 |
| 14 | Trò chơi chiến lược và bất biến | 3 | 1800 |
| 15 | Trường hợp xấu nhất, cân và tìm kiếm | 3 | 1800 |

## Độ đa dạng của sáu mẫu đã mở rộng

Mỗi ô là **số đáp án khác nhau thấp nhất** trong 10 nhóm, mỗi nhóm 20 hạt giống liên tiếp, không chồng lặp. Các mức lần lượt dùng hạt 1–200, 201–400 và 401–600. Cả 180 nhóm đều đạt ít nhất 6 đáp án khác nhau. Phép kiểm đếm giá trị đáp án, không đếm chữ cái A–D.

| STT | Mẫu | Cơ bản | Khá | Nâng cao |
|---:|---|---:|---:|---:|
| 23 | Ít lần bấm nhất | 7 | 7 | 6 |
| 28 | Đường đi trên lưới | 7 | 8 | 14 |
| 34 | Chu vi bậc thềm | 6 | 6 | 8 |
| 37 | Chồng khối theo tầng | 6 | 8 | 7 |
| 39 | Sơn hai mặt | 6 | 8 | 7 |
| 45 | Đoán số bằng câu hỏi | 6 | 6 | 6 |

## Ví dụ từng mẫu

Ví dụ dùng mức Cơ bản, Phần II và hạt giống bằng số thứ tự. Có thể xem hình và thử cả hai phần trong trang **Xem trước mẫu sinh**.

| STT | Mẫu | Đề bài | Đáp án |
|---:|---|---|---|
| 1 | 01 · Vị trí trong hàng | Trong hàng vào thư viện, Ngọc đứng thứ 2 từ đầu. Bạn đứng thứ 7 từ cuối ở sau Ngọc. Giữa hai bạn có 3 bạn khác. Hàng có bao nhiêu bạn? | 12 |
| 2 | 01 · Hai lời dự đoán | Quân chọn một số từ 6 đến 12. Một bạn nói số đó chia hết cho 3, bạn khác nói số đó chia hết cho 6. Chỉ một bạn nói đúng. Số đã chọn là bao nhiêu? | 9 |
| 3 | 01 · Mã tủ sách | Mã tủ sách của Quân có hai chữ số tổng bằng 3. Đổi chỗ hai chữ số thì số giảm 9 đơn vị. Mã ban đầu là bao nhiêu? | 21 |
| 4 | 02 · Chia quýt ngày Tết | Vy để riêng 1 quả quýt trong 13 quả ngày Tết, rồi chia hết phần còn lại vào hai giỏ. Giỏ lớn có số quả gấp 2 lần giỏ nhỏ. Giỏ nhỏ có mấy quả? | 4 |
| 5 | 02 · Tính ngược số nhãn vở | Phúc tặng bạn 3 nhãn vở rồi chia đều số còn lại vào 3 túi. Sau khi thêm 2 nhãn vào mỗi túi thì mỗi túi có 10 nhãn. Ban đầu Phúc có bao nhiêu nhãn? | 27 |
| 6 | 02 · Hai loại vé hội chợ | Nhóm Minh mua 7 vé hội chợ gồm hai loại giá 2 và 4 nghìn đồng, hết 24 nghìn đồng. Có mấy vé loại 4 nghìn đồng? | 5 |
| 7 | 03 · Đánh số trang | An đánh số các trang sổ từ 1 đến 17. Bạn viết tất cả bao nhiêu chữ số? | 25 |
| 8 | 03 · Bội chung trên thẻ | Trong các thẻ đánh số từ 1 đến 45, Dũng chọn tất cả thẻ có số chia hết cho cả 4 và 5. Có mấy thẻ được chọn? | 2 |
| 9 | 03 · Gói hạt giống | Dũng có 5 túi, mỗi túi 12 hạt sen và thêm 5 hạt rời. Gói lại thành từng gói 7 hạt đến khi không đủ một gói thì còn dư mấy hạt? | 2 |
| 10 | 04 · Hàng ghế tăng đều | Minh xếp ghế cho ngày hội. Hàng đầu có 10 ghế, mỗi hàng sau nhiều hơn hàng trước 3 ghế. Tổng cộng 9 hàng có mấy ghế? | 198 |
| 11 | 04 · Bước nhảy tăng dần | Minh viết số đầu là 7. Để được số kế tiếp, bạn lần lượt cộng 2, 4, 6, … (mỗi lần tăng số cộng thêm 2). Số thứ 7 là bao nhiêu? | 49 |
| 12 | 04 · Dây cờ ngày hội | Hạnh treo cờ theo nhóm lặp lại gồm 1 lá vàng rồi 3 lá xanh. Trong 44 lá đầu có mấy lá vàng? | 11 |
| 13 | 05 · Đọc giờ vào thư viện | Buổi sáng Nam vào thư viện lúc 8 giờ như hình. Bạn ra về lúc 8 giờ 15 phút cùng ngày. Bạn ở thư viện bao nhiêu phút? | 15 |
| 14 | 05 · Ngày sinh hoạt tiếp theo | Hôm nay là thứ Tư. Đúng 14 ngày nữa nhóm Linh sinh hoạt đọc sách. Hôm đó là ngày nào trong tuần? | thứ Tư |
| 15 | 05 · Đồng hồ chạy chậm | Lúc 7 giờ sáng, Hà chỉnh đồng hồ đúng giờ. Cứ sau 1 giờ thực, đồng hồ chỉ chạy được 58 phút. Sau 4 giờ thực, đồng hồ chậm bao nhiêu phút? | 8 |
| 16 | 06 · Ô đáy tháp số | Ngọc xây tháp số. Mỗi ô phía trên là tổng hai ô ngay dưới. Đỉnh là 24, đáy từ trái sang phải là 3, X, 5. Tìm X. | 8 |
| 17 | 06 · Hai hàng cùng tổng | Phúc điền bảng có hai hàng cùng tổng. Hàng trên là 3, 8, 1. Hàng dưới là 2, 1, X. Tìm X. | 9 |
| 18 | 06 · Giá trị của ngôi sao | Trong sổ của Lan, một sao và một hoa có tổng 14 điểm. 2 sao và một hoa có tổng 21 điểm. Mỗi hình cùng loại có giá trị như nhau. Một sao được mấy điểm? | 7 |
| 19 | 07 · Ghép số chẵn lớn nhất | Bình có các thẻ 1, 8, 5, 9. Dùng mỗi thẻ đúng một lần để ghép số chẵn lớn nhất. Số đó là bao nhiêu? | 9518 |
| 20 | 07 · Mua vở theo gói | Thảo cần mua đúng 12 quyển vở. Một gói 4 quyển giá 22 nghìn đồng, mỗi quyển lẻ giá 6 nghìn đồng. Cần trả ít nhất mấy nghìn đồng? | 66 |
| 21 | 07 · Luống rau rộng nhất | Linh dùng vừa hết 20 m dây viền một luống rau hình chữ nhật (có thể là hình vuông). Hai cạnh tính bằng mét là số nguyên dương. Diện tích lớn nhất là bao nhiêu mét vuông? | 25 |
| 22 | 08 · Máy biến đổi số | Ngọc nhập 8 vào máy. Mỗi lượt, nếu số hiện tại chẵn thì chia đôi, nếu lẻ thì cộng 1. Sau 3 lượt được số nào? | 1 |
| 23 | 08 · Ít lần bấm nhất | Máy của Bình hiện số 1, có hai nút cộng 1 và nhân 2. Cần ít nhất mấy lần bấm để được 3? | 2 |
| 24 | 08 · Chuyển đầu hàng xuống cuối | Khoa xếp 8 thẻ theo thứ tự 1 đến 8. Mỗi lượt chuyển thẻ đầu xuống cuối hàng. Sau 12 lượt, thẻ nào ở đầu? | 5 |
| 25 | 09 · Điểm của chữ cái | Nam quy ước A = 1, B = 2, … theo thứ tự ABCDEFGHIJKL. Mã của một dãy chữ bằng tổng giá trị các chữ. Mã của EDE là bao nhiêu? | 14 |
| 26 | 09 · Nén dãy hạt màu | Minh ghi gọn vòng hạt bằng số lượng rồi đến màu (V là vàng, X là xanh). Chẳng hạn 2V là hai hạt vàng. Dãy 4V3X1V5X có bao nhiêu hạt xanh? | 8 |
| 27 | 09 · Chữ số kiểm tra | Linh thêm một chữ số vào cuối mã 112 sao cho tổng các chữ số mới chia hết cho 10. Cần thêm chữ số nào? | 6 |
| 28 | 10 · Đường đi trên lưới | Linh đi từ tâm ô A ở góc trên trái đến tâm ô B ở góc dưới phải của bảng 4 hàng, 5 cột. Mỗi bước sang ô bên phải hoặc xuống ô dưới. Có mấy đường đi? | 35 |
| 29 | 10 · Lối ngắn qua vườn | Vườn trường có các lối hai chiều dài tính bằng mét gồm AB 3, BD 4, AC 3, CD 5, BC 4. Đường ngắn nhất để Hà đi từ A đến D dài mấy mét? | 7 |
| 30 | 10 · Nối các điểm quanh hồ | Tú nối 4 đèn quanh hồ bằng dây theo các cạnh của một vòng kín, độ dài lần lượt là 9, 5, 3, 3 m. Chỉ cần mọi đèn nối được với nhau qua dây. Cần ít nhất mấy mét dây? | 11 |
| 31 | 11 · Chọn màu trang trí | Phúc có 6 màu giấy và 4 kiểu hoa. Mỗi tấm thiệp có nền và viền khác màu nhau, cùng chọn từ các màu giấy, và một kiểu hoa. Có mấy kiểu thiệp? | 120 |
| 32 | 11 · Đổi thiệp theo cặp | Nhóm Lan gồm 9 bạn. Mỗi cặp bạn đổi thiệp với nhau đúng một lần. Có tất cả bao nhiêu lượt đổi thiệp? | 36 |
| 33 | 11 · Hai câu lạc bộ | Lớp Nam có 8 bạn thích cờ vua, 6 bạn thích vẽ, 1 bạn thích cả hai. Có mấy bạn thích ít nhất một trong hai hoạt động? | 13 |
| 34 | 12 · Chu vi bậc thềm | Ngọc tô một hình chữ nhật rộng 7 ô, cao 2 ô rồi bỏ phần góc trên phải rộng 3 ô, cao 1 ô. Mỗi ô vuông cạnh 1 cm. Chu vi phần tô còn lại là bao nhiêu cm? | 18 |
| 35 | 12 · Diện tích khung ảnh | An tô viền phía trong một bảng 6 hàng, 5 cột, mỗi ô vuông cạnh 1 cm. Viền rộng 1 ô dọc cả bốn cạnh. Phần tô rộng bao nhiêu xăng-ti-mét vuông? | 18 |
| 36 | 12 · Cắt giấy thành ô vuông | Yến cắt hết tờ giấy 10 cm × 6 cm thành các hình vuông cạnh 2 cm. Mỗi nhát cắt thẳng chỉ chia một mảnh thành hai, không xếp chồng. Cần mấy nhát cắt? | 14 |
| 37 | 13 · Chồng khối theo tầng | Minh xếp 10 tầng khối gỗ đặc. Tầng trên cùng có 1 khối, tầng thứ hai từ trên có 2 × 2 khối, cứ thế đến tầng dưới cùng có 10 × 10 khối. Có tất cả mấy khối? | 385 |
| 38 | 13 · Nhìn kệ từ phía trước | Quân xếp các cột khối lập phương bằng nhau trên bảng. Chiều cao từng hàng từ trước ra sau là 1, 4, 4, 2 / 2, 1, 4, 2. Nhìn thẳng từ phía trước (mép dưới hình), thấy bao nhiêu mặt vuông? | 12 |
| 39 | 13 · Sơn hai mặt | Bình sơn cả sáu mặt ngoài một khối lập phương lớn ghép kín từ các khối nhỏ giống nhau, mỗi cạnh có 9 khối. Có mấy khối nhỏ được sơn đúng hai mặt? | 84 |
| 40 | 14 · Nước đi đầu tiên | Có 16 viên sỏi. Ngọc và bạn lần lượt lấy từ 1 đến 5 viên mỗi lượt. Ai lấy viên cuối thì thắng. Ngọc đi trước, cần lấy mấy viên đầu tiên để chắc thắng? | 4 |
| 41 | 14 · Đổi phiếu lấy hoa | Tú có 24 phiếu. Cứ 4 phiếu đổi được một bông hoa kèm một phiếu mới có thể dùng tiếp. Bạn đổi được nhiều nhất mấy bông hoa? | 7 |
| 42 | 14 · Lật thẻ theo lượt | Ngọc đặt 14 thẻ đánh số từ 1 đến 14, mặt trắng ở trên, mặt xanh ở dưới. Bạn lật một lần các thẻ có số chia hết cho 5, sau đó lật một lần các thẻ có số chia hết cho 8. Có mấy thẻ hiện mặt xanh? | 3 |
| 43 | 15 · Tìm bút màu trong túi | Túi có 5 bút xanh, 5 bút vàng và 2 bút đỏ. Không nhìn và không trả lại bút, Yến phải lấy ít nhất mấy bút để chắc chắn có 1 bút xanh? | 8 |
| 44 | 15 · Chia sách vào ngăn | Trang xếp 17 quyển sách vào 3 ngăn, mỗi ngăn đều đủ rộng. Dù xếp thế nào cũng có một ngăn chứa ít nhất bao nhiêu quyển? Tìm số lớn nhất chắc chắn đúng. | 6 |
| 45 | 15 · Đoán số bằng câu hỏi | An nghĩ một số nguyên từ 1 đến 458. Mỗi câu hỏi chỉ được trả lời có hoặc không và luôn đúng sự thật. Cần chuẩn bị ít nhất mấy câu hỏi để chắc chắn xác định được số đó? | 9 |
