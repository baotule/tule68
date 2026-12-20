"""Mười bảy đề Dễ về trường học số, dùng dữ liệu giả."""
def plans(P):
    out = {}
    D = "Việc hoàn tất"
    def eq(v,x): return ("eq",v,x)
    def S(v,x): return ("set",v,x)
    def A(l,x): return ("add",l,x)
    def Q(l,p="first"): return ("del",l,p)
    def L(l,n): return ("leneq",l,n)
    def J(x,y): return ("and",x,y)
    def H(l,x): return ("has",l,x)
    def I(l,x,p="first"): return ("itemeq",l,p,x)
    def F(c,*yes,no=()):
        return ("ife",c,list(yes),list(no)) if no else ("if",c,list(yes))
    def D1(): return S(D,1)
    def put(code,mid,f,title,context,law,vars,actions,wrong,right,lists=None):
        out.setdefault(mid,[]).append(dict(
            P("easy",law,[(k,body) for k,t,*body in actions],1,wrong.split(),right.split(),done=D,
              vars={D:0,**vars}, lists=lists,labels={k:t for k,t,*body in actions},bind=mid,family=f),
            exam_code=f"D1-120-E{code}", title=title, context=context))
    put(190,"riengtu","che-truoc-xem","CHE DÒNG RIÊNG",
        "Thẻ mẫu có ba dòng: Giờ mở cửa, Tên góc đọc, Mã liên hệ giả. Che dòng thứ ba và xem trước để giữ hai dòng còn lại.",
        "Thay đúng dòng riêng trong danh sách, không xóa giờ hoặc tên góc đọc",
        {"Màn hình":"Chưa mở"},
        [("1","Che dòng riêng",F(I("Các dòng","Mã liên hệ giả","last"),Q("Các dòng","last"),A("Các dòng","Đã che"))),
         ("2","Xem trước",F(J(L("Các dòng",3),I("Các dòng","Đã che","last")),S("Màn hình","Thông báo lớp"),D1(),no=[S("Màn hình","Cần che dòng riêng")]))],
        "2","1 2",{"Các dòng":["Giờ mở cửa","Tên góc đọc","Mã liên hệ giả"]})
    put(239,"riengtu","chuyen-khay-sau-doi-chieu","HAI KHAY THÔNG TIN",
        "Khung đang đọc cùng lúc có thẻ Lịch đọc và Mã phiếu. Lịch vào khay lớp, mã vào khay riêng. Sau khi chuyển, khung đọc phải về rỗng.",
        "Lấy đúng thẻ ở mỗi đầu và xác nhận hai khay đều đã nhận",
        {"Thông báo":"Chọn khay"},
        [("1","Chuyển lịch đọc",F(I("Khung đang đọc","Lịch đọc"),Q("Khung đang đọc"),A("Khay lớp","Lịch đọc"))),
         ("2","Chuyển mã phiếu",F(I("Khung đang đọc","Mã phiếu","last"),Q("Khung đang đọc","last"),A("Khay riêng","Mã phiếu"))),
         ("3","Kiểm hai khay",F(J(L("Khung đang đọc",0),J(L("Khay lớp",1),L("Khay riêng",1))),D1(),no=[S("Thông báo","Còn thẻ chưa xếp")]))],
        "2 3","2 1 3",{"Khung đang đọc":["Lịch đọc","Mã phiếu"],"Khay lớp":[],"Khay riêng":[]})
    put(245,"riengtu","xoa-nhap","DỌN BẢN NHÁP",
        "Kho nháp chứa Lịch lớp đã duyệt và Mã vé giả hết dùng. Chỉ được xóa mã vé ở cuối, dù học sinh thử bấm xóa hai lần.",
        "Xóa theo nội dung cuối hàng rồi kiểm tra thẻ cần giữ",
        {"Nhắc việc":"Chưa chốt"},
        [("1","Xóa mã vé hết dùng",F(I("Kho nháp","Mã vé giả","last"),Q("Kho nháp","last"),no=[S("Nhắc việc","Không còn mã vé")])),
         ("2","Xác nhận đã dọn",F(J(L("Kho nháp",1),I("Kho nháp","Lịch lớp")),D1()))],"2","1 1 2",{"Kho nháp":["Lịch lớp","Mã vé giả"]})
    put(191,"nguon","hai-caption","NHÃN NGUỒN ẢNH",
        "Báo tường có hai thẻ ảnh mẫu: Sân trường và Góc sách. Cần chọn thẻ trước khi lấy nguồn đúng từ phiếu đã cho: Nhóm Vẽ và Tổ Đọc.",
        "Ghi nguồn theo thẻ đang chọn, xác nhận hai thẻ đã có nhãn",
        {"Ảnh đang chọn":"Sân trường","Nhãn sân":"Trống","Nhãn sách":"Trống"},
        [("1","Đổi ảnh",F(eq("Ảnh đang chọn","Sân trường"),S("Ảnh đang chọn","Góc sách"),no=[S("Ảnh đang chọn","Sân trường")])),
         ("2","Lấy nguồn theo phiếu",F(eq("Ảnh đang chọn","Sân trường"),S("Nhãn sân","Nhóm Vẽ"),no=[S("Nhãn sách","Tổ Đọc")])),
         ("3","Chốt trình bày",F(J(eq("Nhãn sân","Nhóm Vẽ"),eq("Nhãn sách","Tổ Đọc")),D1(),no=[S("Ảnh đang chọn","Sân trường")]))],
        "1 2 3","2 1 2 3")
    put(240,"nguon","danh-muc-hai-nguon","DANH MỤC NGUỒN",
        "Bản nháp liệt kê Góc Mỹ thuật hai lần và Tủ sách một lần. Bỏ đúng bản ghi trùng đầu danh sách nhưng vẫn giữ bản Góc Mỹ thuật ở cuối.",
        "Khử bản ghi trùng mà không mất nguồn còn lại, rồi xác nhận thứ tự còn hai tên",
        {"Nhắc việc":"Chưa chốt"},
        [("1","Gộp tên bị lặp",F(J(L("Danh mục",3),J(I("Danh mục","Góc Mỹ thuật"),I("Danh mục","Góc Mỹ thuật","last"))),Q("Danh mục"))),
         ("2","Chốt danh mục",F(J(L("Danh mục",2),J(I("Danh mục","Tủ sách"),I("Danh mục","Góc Mỹ thuật","last"))),D1(),no=[S("Nhắc việc","Danh mục còn lặp")]))],
        "2","1 1 2",{"Danh mục":["Góc Mỹ thuật","Tủ sách","Góc Mỹ thuật"]})
    put(246,"nguon","sua-lich-su-nhan","SỬA NGUỒN TRƯỚC IN",
        "Thẻ giả gắn nhãn Chưa rõ. Cần ghi dấu nhãn trước khi gỡ, để người xem lịch sử biết thẻ đã được sửa rồi mới in.",
        "Giữ nhãn cũ trong lịch sử và in bản mới có nguồn đúng",
        {"Nhãn":"Chưa rõ","Kết quả kiểm":"Nháp"},
        [("g","Ghi lịch sử rồi gỡ",F(eq("Nhãn","Chưa rõ"),A("Lịch sử nhãn","Chưa rõ"),S("Nhãn","Trống"))),
         ("s","Gắn Tổ Sưu tầm",F(eq("Nhãn","Trống"),S("Nhãn","Tổ Sưu tầm"))),
         ("k","In thẻ",F(J(eq("Nhãn","Tổ Sưu tầm"),H("Lịch sử nhãn","Chưa rõ")),S("Kết quả kiểm","Đã in"),D1(),no=[S("Kết quả kiểm","Thiếu lịch sử hoặc nguồn")]))],
        "s k","g s k",{"Lịch sử nhãn":[]})
    put(192,"tvso","tra-ma","TÌM SÁCH THEO MÃ",
        "Thư viện số giả có T01 và K02. Mã K02 chỉ cuốn Cây quanh em. Chọn mã rồi tra, kết quả phải hiện tên sách.",
        "Chỉ trả tên sách nếu đúng mã yêu cầu và mã có trong kho",
        {"Mã đã chọn":"T00","Kết quả":"Chưa tra"},
        [("1","Chọn mã K02",S("Mã đã chọn","K02")),
         ("2","Tra mã",F(J(eq("Mã đã chọn","K02"),H("Mã trong kho","K02")),S("Kết quả","Cây quanh em"),D1(),no=[S("Kết quả","Chưa tìm đúng mã")]))],"2","1 2",{"Mã trong kho":["T01","K02"]})
    put(241,"tvso","doi-phieu-hang","MƯỢN SÁCH THEO LƯỢT",
        "Hàng phiếu có Mầm xanh rồi Sao nhỏ. Người đầu xin lùi lượt. Đưa phiếu đó xuống cuối, xử lý phiếu Sao nhỏ rồi xác nhận còn đúng phiếu Mầm xanh.",
        "Cho lùi một lần, giữ phiếu và xử lý phiếu đứng đầu sau khi đổi",
        {"Đã đổi lượt":0},
        [("1","Lùi phiếu Mầm xanh",F(J(eq("Đã đổi lượt",0),I("Hàng phiếu","Mầm xanh")),Q("Hàng phiếu"),A("Hàng phiếu","Mầm xanh"),S("Đã đổi lượt",1))),
         ("2","Gọi phiếu Sao nhỏ",F(I("Hàng phiếu","Sao nhỏ"),Q("Hàng phiếu"))),
         ("3","Kiểm phiếu còn lại",F(J(eq("Đã đổi lượt",1),J(L("Hàng phiếu",1),I("Hàng phiếu","Mầm xanh"))),D1()))],
        "2 1 3","1 1 2 3",{"Hàng phiếu":["Mầm xanh","Sao nhỏ"]})
    put(247,"tvso","ke-dung-loai","KỆ SÁCH CÙNG LOẠI",
        "Kệ truyện đang có Truyện mưa. Chọn giữa Truyện nắng và Thẻ thí nghiệm, rồi kiểm tra trước khi thêm.",
        "Chỉ thêm truyện chưa có vào kệ truyện",
        {"Loại đã chọn":"Chưa chọn","Ghi chú":"Chọn mục"},
        [("1","Chọn Thẻ thí nghiệm",S("Loại đã chọn","Khoa học")),("2","Chọn Truyện nắng",S("Loại đã chọn","Truyện")),
         ("3","Thêm vào kệ",F(J(eq("Loại đã chọn","Truyện"),("not",H("Kệ truyện","Truyện nắng"))),A("Kệ truyện","Truyện nắng"),D1(),no=[S("Ghi chú","Chỉ nhận truyện mới")]))],"1 3","2 3",{"Kệ truyện":["Truyện mưa"]})
    put(242,"lich","vong-lich","LỊCH LỚP BA MỤC",
        "Lịch giả có ba mục: Đọc, Tin học, Trực nhật. Qua mục cuối phải về mục đầu. Hãy mở Tin học bằng phím.",
        "Chuyển theo vòng ba và chỉ mở đúng mục 2",
        {"Mục đang trỏ":1,"Trang đang mở":"Chưa mở"},
        [("n","Chuyển tới mục sau",F(eq("Mục đang trỏ",3),S("Mục đang trỏ",1),no=[("chg","Mục đang trỏ",1)])),
         ("x","Xác nhận Tin học",F(eq("Mục đang trỏ",2),S("Trang đang mở","Tin học"),D1(),no=[S("Trang đang mở","Chọn mục 2")]))],"n n n x","n x")
    put(248,"lich","luot-quay-ve","QUAY VỀ LỊCH LỚP",
        "Bảng thông báo có phím mở lịch và phím trở về. Khi đã xem lịch, em trở về trang đầu và giữ nhãn Đã xem lịch.",
        "Chỉ hoàn thành khi trở về từ trang lịch đã mở",
        {"Trang":"Trang đầu","Nhãn đọc":"Chưa xem"},
        [("l","Mở lịch lớp",S("Trang","Lịch lớp"),S("Nhãn đọc","Đã xem lịch")),
         ("b","Quay về",F(J(eq("Trang","Lịch lớp"),eq("Nhãn đọc","Đã xem lịch")),S("Trang","Trang đầu"),D1()))],"b","l b")
    put(193,"thietke","hai-loi-doc","HAI CÁCH ĐỌC TIN",
        "Thông báo Góc sách đọc được ở chế độ chữ to lẫn phím tắt. Kiểm tra cả hai cách, dùng một cách hai lần không thay cho cách kia.",
        "Ghi nhớ riêng từng lối đọc trước khi chốt",
        {"Đã mở chữ to":0,"Đã mở phím tắt":0},
        [("t","Mở chữ to",S("Đã mở chữ to",1)),("p","Mở bằng phím tắt",S("Đã mở phím tắt",1)),
         ("x","Chốt hai cách",F(J(eq("Đã mở chữ to",1),eq("Đã mở phím tắt",1)),D1()))],"t t x","p t x")
    put(243,"thietke","kiem-nhan-khi-chuyen-muc","THẺ CÓ CHÚ THÍCH",
        "Màn hình thử có mục hình chấm tròn không nhãn và mục Mở thư viện có nhãn. Chế độ đọc chữ phải bỏ qua mục không nhãn khi chuyển mục.",
        "Chuyển qua danh sách mục, giữ lại mục có nhãn để mở bằng bàn phím",
        {"Chế độ":"Thường","Thông báo":"Chưa thử"},
        [("h","Bật hỗ trợ chữ",S("Chế độ","Đọc chữ")),
         ("n","Chuyển mục",F(J(eq("Chế độ","Đọc chữ"),I("Mục đang thử","Hình tròn")),Q("Mục đang thử"),no=[S("Thông báo","Giữ nguyên mục")])),
         ("x","Mở mục có nhãn",F(I("Mục đang thử","Mở thư viện"),S("Thông báo","Thư viện mở"),D1()))],
        "n h x","h n x",{"Mục đang thử":["Hình tròn","Mở thư viện"]})
    put(249,"thietke","hoan-co-chu","TRỞ LẠI BẢN DỄ ĐỌC",
        "Hãy thử chữ nhỏ rồi chọn Hủy để về chữ lớn; nội dung Góc sách mở phải giữ nguyên.",
        "Hủy thay đổi cỡ chữ, không làm mất nội dung",
        {"Cỡ chữ":"Lớn","Thông báo":"Góc sách mở","Đã thử chữ nhỏ":0},
        [("s","Thử chữ nhỏ",S("Cỡ chữ","Nhỏ"),S("Đã thử chữ nhỏ",1)),
         ("h","Hủy thay đổi",F(eq("Cỡ chữ","Nhỏ"),S("Cỡ chữ","Lớn"))),
         ("x","Chốt bản lớn",F(J(eq("Đã thử chữ nhỏ",1),J(eq("Cỡ chữ","Lớn"),eq("Thông báo","Góc sách mở"))),D1()))],"s x","s h x")
    put(238,"quyen","rut-dong-y","RÚT QUYỀN CHIA SẺ",
        "Thẻ ảnh giả đang hiện vì đã có đồng ý. Khi rút đồng ý, thẻ phải ẩn ngay; sau đó mới kiểm tra.",
        "Rút đồng ý đồng thời ẩn thẻ trước khi chốt",
        {"Đồng ý":1,"Thẻ đang hiện":1,"Nhắc việc":"Chưa kiểm"},
        [("r","Rút đồng ý",S("Đồng ý",0),S("Thẻ đang hiện",0)),
         ("k","Kiểm tra đã ẩn",F(J(eq("Đồng ý",0),eq("Thẻ đang hiện",0)),S("Nhắc việc","Đã ẩn"),D1()))],"k","r k")
    put(244,"quyen","gui-dung-nhom","GỬI ĐÚNG NHÓM",
        "Tranh màu là bản nháp của Nhóm Vẽ. Chọn Nhóm Vẽ hoặc Toàn lớp rồi gửi thử. Chọn sai thì giữ bản nháp.",
        "Gửi đúng người nhận, đóng cửa gửi sau lần hợp lệ",
        {"Người nhận":"Chưa chọn","Cửa chia sẻ":1,"Bản nháp":"Tranh màu"},
        [("1","Chọn Nhóm Vẽ",S("Người nhận","Nhóm Vẽ")),("2","Chọn Toàn lớp",S("Người nhận","Toàn lớp")),
         ("g","Gửi thử",F(J(eq("Người nhận","Nhóm Vẽ"),eq("Cửa chia sẻ",1)),A("Đã gửi","Tranh màu"),S("Bản nháp","Đã lưu"),S("Cửa chia sẻ",0),D1()))],"2 g","1 g",{"Đã gửi":[]})
    put(250,"quyen","phong-chieu-khach","MỜI XEM ĐÚNG BẢN",
        "Bản xem nội bộ có thẻ riêng; bản chiếu khách chỉ giữ phông thư viện. Đổi chế độ, tháo thẻ rồi mới mở trình chiếu.",
        "Chỉ chiếu khi là chế độ Khách và danh sách còn đúng phông",
        {"Chế độ":"Trong nhóm","Thông báo":"Chưa chiếu"},
        [("m","Đổi sang Khách",S("Chế độ","Khách")),
         ("a","Ẩn thẻ nội bộ",F(J(eq("Chế độ","Khách"),I("Đang hiện","Thẻ nội bộ","last")),Q("Đang hiện","last"))),
         ("c","Mở trình chiếu",F(J(eq("Chế độ","Khách"),L("Đang hiện",1)),S("Thông báo","Đang chiếu"),D1()))],"a m c","m a c",{"Đang hiện":["Phông thư viện","Thẻ nội bộ"]})
    return out
