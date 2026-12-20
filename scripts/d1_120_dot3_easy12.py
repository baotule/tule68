"""Bài Dễ 01/02, các quy trình ở trường được thiết kế riêng."""
def plans(P):
    out={}
    d='Đã hoàn thành'
    def eq(a,b):return ('eq',a,b)
    def gt(a,b):return ('gt',a,b)
    def lt(a,b):return ('lt',a,b)
    def B(a,b):return ('and',a,b)
    def N(a):return ('not',a)
    def H(a,b):return ('has',a,b)
    def I(a,end,b):return ('itemeq',a,end,b)
    def S(a,b):return ('set',a,b)
    def A(a,b):return ('add',a,b)
    def D(a,end='first'):return ('del',a,end)
    def C(a,b):return ('chg',a,b)
    def G(c,*yes):return ('if',c,list(yes))
    def E(c,yes,no):return ('ife',c,list(yes),list(no))
    F=S(d,1)
    def put(mid,num,title,context,law,variables,actions,ok,edge,lists=None):
        keys=[(str(i),body) for i,(_,body) in enumerate(actions,1)]
        labels={str(i):name for i,(name,_) in enumerate(actions,1)}
        p=P('easy',law,keys,1,list(edge),list(ok),done=d,vars={d:0,**variables},lists=lists,labels=labels,bind=mid,family='de-'+str(num))
        out.setdefault(mid,[]).append(dict(p,title=title,context=context,exam_code=f'D1-120-E{num:03d}'))
    put('xanh',177,'Biển trực góc sân','Mượn chổi để quét sân, kiểm thêm hành lang rồi cất chổi trước khi nộp phiếu.',
        'Chỉ nộp khi đủ hai điểm đã kiểm và dụng cụ đã về tủ',{'Có chổi':0,'Sân đã kiểm':0,'Hành lang đã kiểm':0},
        [('Lấy hoặc cất chổi',[E(eq('Có chổi',0),[S('Có chổi',1)],[S('Có chổi',0)])]),('Quét và kiểm sân',[G(eq('Có chổi',1),S('Sân đã kiểm',1))]),('Kiểm hành lang',[S('Hành lang đã kiểm',1)]),('Nộp phiếu',[G(B(eq('Có chổi',0),B(eq('Sân đã kiểm',1),eq('Hành lang đã kiểm',1))),F)])],'12314','1234')
    put('vuon',178,'Nhãn luống rau và hoa','Chọn luống rồi gắn nhãn đúng tên; nhãn không khớp không được gắn.',
        'Hai luống cần đúng hai nhãn khác nhau',{'Luống chọn':'rau','Rau có nhãn':0,'Hoa có nhãn':0},
        [('Đổi luống',[E(eq('Luống chọn','rau'),[S('Luống chọn','hoa')],[S('Luống chọn','rau')])]),('Gắn nhãn rau',[G(eq('Luống chọn','rau'),S('Rau có nhãn',1),G(eq('Hoa có nhãn',1),F))]),('Gắn nhãn hoa',[G(eq('Luống chọn','hoa'),S('Hoa có nhãn',1),G(eq('Rau có nhãn',1),F))])],'213','231')
    put('nuoc',179,'Khóa vòi sau khi rót','Bình rỗng và vòi đóng lúc đầu; phải mở vòi mới rót, sau đó đóng vòi trước khi chốt.',
        'Chốt sau khi rót và đóng vòi',{'Vòi mở':0,'Bình có nước':0},
        [('Đổi trạng thái vòi',[E(eq('Vòi mở',0),[S('Vòi mở',1)],[S('Vòi mở',0)])]),('Rót vào bình',[G(eq('Vòi mở',1),S('Bình có nước',1))]),('Chốt tiết kiệm',[G(B(eq('Vòi mở',0),eq('Bình có nước',1)),F)])],'1213','123')
    put('duong',180,'Bản đồ lối có vạch','Đi đến trường qua vạch, không dùng lối tắt không có vạch; có thể quay lại ngã rẽ.',
        'Lối tắt không đưa bạn tới điểm qua đường',{'Vị trí':'Ngã rẽ'},
        [('Chọn lối có vạch',[G(eq('Vị trí','Ngã rẽ'),S('Vị trí','Vạch qua đường'))]),('Chọn lối tắt',[G(eq('Vị trí','Ngã rẽ'),S('Vị trí','Lối không có vạch'))]),('Quay lại ngã rẽ',[S('Vị trí','Ngã rẽ')]),('Đi từ vạch tới cổng',[G(eq('Vị trí','Vạch qua đường'),S('Vị trí','Cổng trường'),F)])],'14','24')
    put('doi',181,'Bản phân công buổi sinh hoạt','Xếp hai thẻ chuẩn bị cờ và giao việc tuần theo lịch; có thể lấy thẻ cuối ra sửa.',
        'Hai thẻ theo đúng thứ tự',{},
        [('Thêm thẻ chuẩn bị cờ',[A('Lịch sinh hoạt','Chuẩn bị cờ')]),('Thêm thẻ giao việc tuần',[A('Lịch sinh hoạt','Giao việc tuần')]),('Lấy lại thẻ cuối',[G(('lengt','Lịch sinh hoạt',0),D('Lịch sinh hoạt','last'))]),('Chốt lịch',[G(B(('leneq','Lịch sinh hoạt',2),B(I('Lịch sinh hoạt','first','Chuẩn bị cờ'),I('Lịch sinh hoạt','last','Giao việc tuần'))),F)])],'124','214',{'Lịch sinh hoạt':[]})
    put('khn',182,'Phiếu hộp và giấy kế hoạch nhỏ','Trạm cân giấy và vỏ hộp ở hai khay riêng. Chuyển lựa chọn trước khi cân loại khác.',
        'Cân lặp một khay không thay được loại kia',{'Khay hiện tại':'Giấy','Giấy đã cân':0,'Hộp đã cân':0},
        [('Đổi khay',[E(eq('Khay hiện tại','Giấy'),[S('Khay hiện tại','Vỏ hộp')],[S('Khay hiện tại','Giấy')])]),('Cân khay',[E(eq('Khay hiện tại','Giấy'),[S('Giấy đã cân',1)],[S('Hộp đã cân',1)])]),('In phiếu',[G(B(eq('Giấy đã cân',1),eq('Hộp đã cân',1)),F)])],'2123','223')
    put('tn',183,'Hộ chiếu hai trạm trải nghiệm','Hộ chiếu có ô thủ công rồi ô sân chơi. Bấm dấu sai ô không chuyển trang.',
        'Đóng dấu hai trạm đúng thứ tự trước khi trình hộ chiếu',{'Trang hiện tại':1},
        [('Dấu thủ công',[G(eq('Trang hiện tại',1),S('Trang hiện tại',2))]),('Dấu sân chơi',[G(eq('Trang hiện tại',2),S('Trang hiện tại',3))]),('Trình hộ chiếu',[G(eq('Trang hiện tại',3),F)])],'123','213')
    put('xanh',194,'Sửa nhãn dụng cụ trực nhật','Một dụng cụ ghi nhầm nhãn trên phiếu. Cần giữ vết nhãn cũ trước khi sửa thành chổi.',
        'Không bàn giao nếu chưa giữ vết nhãn cũ',{'Nhãn dụng cụ':'Khăn','Đã giữ nhãn cũ':0},
        [('Ghi lại nhãn cũ',[G(eq('Nhãn dụng cụ','Khăn'),S('Đã giữ nhãn cũ',1))]),('Sửa thành chổi',[S('Nhãn dụng cụ','Chổi')]),('Bàn giao',[G(B(eq('Nhãn dụng cụ','Chổi'),eq('Đã giữ nhãn cũ',1)),F)])],'123','213')
    put('vuon',195,'Cặp thẻ cây ưa bóng','Quy ước bài: dương xỉ ở râm, hướng dương ở nắng. Kiểm cặp râm trước.',
        'Kiểm cặp cây và vị trí, cặp sai không được đánh dấu',{'Giống cây':'Dương xỉ','Vị trí trồng':'Nắng','Đã thấy cặp râm':0},
        [('Đổi giống cây',[E(eq('Giống cây','Dương xỉ'),[S('Giống cây','Hướng dương')],[S('Giống cây','Dương xỉ')])]),('Đổi vị trí',[E(eq('Vị trí trồng','Nắng'),[S('Vị trí trồng','Râm')],[S('Vị trí trồng','Nắng')])]),('Kiểm cặp',[G(B(eq('Giống cây','Dương xỉ'),eq('Vị trí trồng','Râm')),S('Đã thấy cặp râm',1)),G(B(B(eq('Giống cây','Hướng dương'),eq('Vị trí trồng','Nắng')),eq('Đã thấy cặp râm',1)),F)])],'23123','13')
    put('rac',196,'Giấy sạch và giấy bẩn','Giấy sạch vào tái chế, giấy dính thức ăn vào nhóm còn lại. Mở cổng để phân loại, đóng cổng trước khi đóng sổ.',
        'Phân đúng thứ tự thẻ khi cổng mở, đóng cổng mới được chốt',{'Thẻ hiện tại':'Giấy khô sạch','Cổng thu gom mở':0,'Giấy sạch đã phân':0,'Giấy bẩn đã phân':0},
        [('Mở hoặc đóng cổng',[E(eq('Cổng thu gom mở',0),[S('Cổng thu gom mở',1)],[S('Cổng thu gom mở',0)])]),('Đưa vào tái chế',[G(B(eq('Cổng thu gom mở',1),eq('Thẻ hiện tại','Giấy khô sạch')),S('Giấy sạch đã phân',1),S('Thẻ hiện tại','Giấy dính thức ăn'))]),('Đưa vào nhóm còn lại',[G(B(eq('Cổng thu gom mở',1),eq('Thẻ hiện tại','Giấy dính thức ăn')),S('Giấy bẩn đã phân',1),S('Thẻ hiện tại','Không còn thẻ'))]),('Đóng sổ',[G(B(eq('Cổng thu gom mở',0),B(eq('Giấy sạch đã phân',1),eq('Giấy bẩn đã phân',1))),F)])],'12314','1234')
    put('nuoc',197,'Chia nước cho hai luống','Bình có ba đơn vị. Luống nhỏ nhận một, luống lớn nhận hai, mỗi luống nhận đúng một lần.',
        'Trừ đúng lượng trong cùng bình và không rót lặp',{'Nước trong bình':3,'Luống nhỏ đã nhận':0,'Luống lớn đã nhận':0},
        [('Rót luống nhỏ',[G(B(gt('Nước trong bình',0),eq('Luống nhỏ đã nhận',0)),C('Nước trong bình',-1),S('Luống nhỏ đã nhận',1))]),('Rót luống lớn',[G(B(gt('Nước trong bình',1),eq('Luống lớn đã nhận',0)),C('Nước trong bình',-2),S('Luống lớn đã nhận',1))]),('Kiểm bình và luống',[G(B(eq('Nước trong bình',0),eq('Luống nhỏ đã nhận',1)),F)])],'213','113')
    put('atgt',198,'Cổng nhỏ nhường người đi bộ','Cổng có một người đi bộ và một xe. Xe chờ đến khi người đi bộ qua hết; không tính tốc độ.',
        'Xin cho xe đi sớm thì ghi lại nhưng chưa mời xe',{'Người đi bộ đang đợi':1,'Xe đang đợi':1,'Đã xin xe sớm':0},
        [('Mời người đi bộ',[S('Người đi bộ đang đợi',0)]),('Mời xe',[E(eq('Người đi bộ đang đợi',0),[S('Xe đang đợi',0)],[S('Đã xin xe sớm',1)])]),('Khép lượt',[G(B(eq('Người đi bộ đang đợi',0),eq('Xe đang đợi',0)),F)])],'2123','231')
    put('duong',199,'Điểm hẹn trên bản đồ','Bình thường hẹn ở thư viện. Khi mưa, đổi về cổng và báo lại vì thông báo cũ hết hiệu lực.',
        'Xác nhận ở đúng điểm hẹn và đã báo sau lần đổi',{'Vị trí bạn':'Cổng','Điểm hẹn':'Thư viện','Đã báo bạn':0},
        [('Đi tới thư viện',[S('Vị trí bạn','Thư viện')]),('Quay về cổng',[S('Vị trí bạn','Cổng')]),('Đổi điểm hẹn khi mưa',[S('Điểm hẹn','Cổng'),S('Đã báo bạn',0)]),('Báo điểm hẹn',[S('Đã báo bạn',1)]),('Xác nhận gặp bạn',[G(B(eq('Vị trí bạn',('var','Điểm hẹn')),eq('Đã báo bạn',1)),F)])],'12345','14325')
    put('doi',200,'Đổi người trực sinh hoạt Đội','Mai, An và Bình trực đầu giờ. Mai xin đổi thì chuyển xuống cuối, An lên đầu.',
        'Chuyển người xin đổi xuống cuối, không xóa khỏi lịch',{},
        [('Mai xin đổi ca',[G(I('Hàng trực','first','Mai'),D('Hàng trực'),A('Hàng trực','Mai'))]),('Nhận lịch của An',[G(B(I('Hàng trực','first','An'),I('Hàng trực','last','Mai')),F)])],'12','2',{'Hàng trực':['Mai','An','Bình']})
    put('khn',201,'Ba tổ không trùng phiếu','Ba tổ có ba mã phiếu mẫu. Nhận lại cùng mã không được cộng thêm.',
        'Thêm mỗi mã một lần rồi kiểm đủ ba loại',{},
        [('Nhận mã tổ 1',[G(N(H('Các mã đã nhận','T1')),A('Các mã đã nhận','T1'))]),('Nhận mã tổ 2',[G(N(H('Các mã đã nhận','T2')),A('Các mã đã nhận','T2'))]),('Nhận mã tổ 3',[G(N(H('Các mã đã nhận','T3')),A('Các mã đã nhận','T3'))]),('Đóng đợt',[G(('leneq','Các mã đã nhận',3),F)])],'3124','1134',{'Các mã đã nhận':[]})
    put('tn',202,'Trạm đổi dụng cụ','Mượn bộ kéo giấy dùng chung để làm sản phẩm, trả về khay rồi mới nộp.',
        'Phải có sản phẩm và dụng cụ đã về khay',{'Giữ bộ kéo':0,'Đã làm sản phẩm':0},
        [('Mượn bộ kéo',[S('Giữ bộ kéo',1)]),('Làm sản phẩm giấy',[G(eq('Giữ bộ kéo',1),S('Đã làm sản phẩm',1))]),('Trả bộ kéo',[S('Giữ bộ kéo',0)]),('Nộp sản phẩm',[G(B(eq('Giữ bộ kéo',0),eq('Đã làm sản phẩm',1)),F)])],'1234','124')
    put('doc',184,'Thẻ đọc nối trang','Góc đọc có ba thẻ bắt đầu, chi tiết, kết. Lưu dấu sau khi đọc chi tiết rồi trình kết.',
        'Trình kết chỉ khi đã lưu dấu',{'Đã mở truyện':0,'Đã đọc chi tiết':0,'Đã lưu dấu':0},
        [('Mở truyện',[S('Đã mở truyện',1)]),('Đọc chi tiết',[G(eq('Đã mở truyện',1),S('Đã đọc chi tiết',1))]),('Lưu dấu',[G(eq('Đã đọc chi tiết',1),S('Đã lưu dấu',1))]),('Trình thẻ kết',[G(eq('Đã lưu dấu',1),F)])],'1234','2134')
    put('tv',185,'Phiếu mượn sách giữ chỗ','Kệ có một bản giữ cho phiếu đặt. Khách không có phiếu đặt không được lấy quyển đang giữ.',
        'Đúng phiếu mới nhận sách đang giữ, chốt khi đã trả',{'Sách trên kệ':1,'Giữ cho phiếu đặt':1,'Đã mượn':0},
        [('Khách hỏi mượn',[G(B(eq('Sách trên kệ',1),eq('Giữ cho phiếu đặt',0)),S('Sách trên kệ',0),S('Đã mượn',1))]),('Phiếu đặt đến nhận',[G(eq('Giữ cho phiếu đặt',1),S('Giữ cho phiếu đặt',0),S('Sách trên kệ',0),S('Đã mượn',1))]),('Trả về kệ',[G(B(eq('Đã mượn',1),eq('Sách trên kệ',0)),S('Sách trên kệ',1),F)])],'23','13')
    put('stem',186,'Bàn STEM ghi hai mẫu','Hai mẫu A và B có hai số đo mô phỏng. Chọn mẫu có số đo thấp hơn; dùng cùng thước.',
        'Đọc cả hai số và so sánh, không ưu tiên thứ tự nhập',{'Số đo A':0,'Số đo B':0,'Mẫu cần giới thiệu':'Chưa chọn'},
        [('Đo mẫu A',[S('Số đo A',4)]),('Đo mẫu B',[S('Số đo B',3)]),('So sánh và công bố',[G(B(gt('Số đo A',0),gt('Số đo B',0)),E(lt('Số đo A',('var','Số đo B')),[S('Mẫu cần giới thiệu','A')],[S('Mẫu cần giới thiệu','B')]),F)])],'213','13')
    put('chetao',187,'Lắp chốt và trục','Mô hình giấy gồm trục và chốt. Lắp chốt trước trục không bám, tháo trục thì chốt cũng rời.',
        'Chốt phụ thuộc vào trục',{'Đã lắp trục':0,'Đã lắp chốt':0},
        [('Lắp trục',[S('Đã lắp trục',1)]),('Gắn chốt',[G(eq('Đã lắp trục',1),S('Đã lắp chốt',1))]),('Tháo trục',[S('Đã lắp trục',0),S('Đã lắp chốt',0)]),('Kiểm mô hình',[G(eq('Đã lắp chốt',1),F)])],'124','12314')
    put('do',188,'Thước đo lệch gốc','Thước lệch vạch gốc hai đơn vị mô phỏng. Kim ở sáu; số đo thật trong bài bằng bốn.',
        'Trừ điểm gốc đúng một lần',{'Số nhìn trên thước':6,'Đã trừ gốc':0},
        [('Hiệu chỉnh số đo',[G(eq('Đã trừ gốc',0),C('Số nhìn trên thước',-2),S('Đã trừ gốc',1))]),('Đọc chiều dài',[G(B(eq('Đã trừ gốc',1),eq('Số nhìn trên thước',4)),F)])],'112','2')
    put('thu',189,'Thử bìa phẳng và gấp','Quả nặng mẫu cần đặt đúng vị trí. Bìa phẳng và bìa gấp cho kết quả khác theo quy ước bàn thử.',
        'Chỉ ghi mẫu gấp chịu thử khi tải đã đặt đúng',{'Mẫu bìa':'Phẳng','Quả ở vị trí thử':0,'Kết quả bàn thử':'Chưa thử'},
        [('Đổi sang bìa gấp',[S('Mẫu bìa','Gấp')]),('Đặt tải đúng vị trí',[S('Quả ở vị trí thử',1)]),('Chạy thử',[G(eq('Quả ở vị trí thử',1),E(eq('Mẫu bìa','Gấp'),[S('Kết quả bàn thử','Giữ được'),F],[S('Kết quả bàn thử','Chưa giữ được')]))])],'123','23')
    put('doc',203,'Bảng thẻ giới thiệu sách','Thẻ truyện ở bên trái, thẻ khoa học ở bên phải. Bạn trực chuyển chỗ giữa hai lượt.',
        'Phát theo đúng cặp vị trí và loại thẻ',{'Chỗ đứng':'Trái','Đã phát truyện':0,'Đã phát khoa học':0},
        [('Đổi chỗ đứng',[E(eq('Chỗ đứng','Trái'),[S('Chỗ đứng','Phải')],[S('Chỗ đứng','Trái')])]),('Phát thẻ truyện',[G(eq('Chỗ đứng','Trái'),S('Đã phát truyện',1))]),('Phát thẻ khoa học',[G(eq('Chỗ đứng','Phải'),S('Đã phát khoa học',1))]),('Chứng nhận góc đọc',[G(B(eq('Đã phát truyện',1),eq('Đã phát khoa học',1)),F)])],'2134','1234')
    put('tv',204,'Sách trả nhầm kệ','Sách khoa học đang nằm nhầm kệ truyện. Cầm sách lên rồi đặt lên kệ đúng.',
        'Phải cầm sách trước khi chuyển kệ',{'Sách nằm ở':'Kệ truyện'},
        [('Lấy sách',[G(eq('Sách nằm ở','Kệ truyện'),S('Sách nằm ở','Trong tay'))]),('Đặt lên kệ khoa học',[G(eq('Sách nằm ở','Trong tay'),S('Sách nằm ở','Kệ khoa học'))]),('Đặt lại kệ truyện',[G(eq('Sách nằm ở','Trong tay'),S('Sách nằm ở','Kệ truyện'))]),('Kiểm vị trí',[G(eq('Sách nằm ở','Kệ khoa học'),F)])],'124','1324')
    put('doisach',205,'Đổi sách luân phiên','An và Bình chọn lượt đầu tùy ý. Lượt thứ hai phải là bạn khác.',
        'Nhớ bạn vừa đổi để không ghi hai lượt cho cùng bạn',{'Bạn vừa đổi':'Chưa có','Đã đổi lượt đầu':0},
        [('An đổi',[G(N(eq('Bạn vừa đổi','An')),G(eq('Đã đổi lượt đầu',1),F),S('Bạn vừa đổi','An'),S('Đã đổi lượt đầu',1))]),('Bình đổi',[G(N(eq('Bạn vừa đổi','Bình')),G(eq('Đã đổi lượt đầu',1),F),S('Bạn vừa đổi','Bình'),S('Đã đổi lượt đầu',1))])],'21','22')
    put('stem',206,'Phiếu đo cùng mặt bàn','Chỉ ghi thử trên bàn phẳng. Hai mẫu đỏ và xanh dùng cùng tiêu chí.',
        'Chỉ ghi từng phiếu khi bàn đang phẳng',{'Bàn đang phẳng':0,'Đã đo mẫu đỏ':0,'Đã đo mẫu xanh':0},
        [('Đổi mặt bàn',[E(eq('Bàn đang phẳng',0),[S('Bàn đang phẳng',1)],[S('Bàn đang phẳng',0)])]),('Ghi mẫu đỏ',[G(eq('Bàn đang phẳng',1),S('Đã đo mẫu đỏ',1))]),('Ghi mẫu xanh',[G(eq('Bàn đang phẳng',1),S('Đã đo mẫu xanh',1))]),('In báo cáo',[G(B(eq('Đã đo mẫu đỏ',1),eq('Đã đo mẫu xanh',1)),F)])],'1324','12134')
    put('chetao',207,'Khay vật liệu mô hình','Bàn lắp cần đúng hai thanh và một tấm mặt. Có thể trả miếng vừa lấy.',
        'Kiểm cả tổng số miếng lẫn loại miếng',{},
        [('Lấy thanh',[A('Giỏ vật liệu','Thanh')]),('Lấy tấm',[G(N(H('Giỏ vật liệu','Tấm')),A('Giỏ vật liệu','Tấm'))]),('Trả miếng cuối',[G(('lengt','Giỏ vật liệu',0),D('Giỏ vật liệu','last'))]),('Ráp',[G(B(('leneq','Giỏ vật liệu',3),B(H('Giỏ vật liệu','Thanh'),H('Giỏ vật liệu','Tấm'))),F)])],'1124','1114',{'Giỏ vật liệu':[]})
    put('do',208,'Kẹp thước hai đầu','Kẹp trái ở 5, phải ở 3. Cần đặt lại hai đầu: trái 2, phải 5.',
        'Chỉ đọc khi cả hai đầu đúng vạch',{'Kẹp trái':5,'Kẹp phải':3},
        [('Hạ kẹp trái',[G(gt('Kẹp trái',2),C('Kẹp trái',-3))]),('Nâng kẹp phải',[G(lt('Kẹp phải',5),C('Kẹp phải',2))]),('Đọc hai đầu',[G(B(eq('Kẹp trái',2),eq('Kẹp phải',5)),F)])],'213','23')
    put('thu',209,'Xe giấy thử hai chiều','Đổi hướng không tự tạo lượt chạy. Cần thử lượt đi rồi lượt về.',
        'Chỉ ghi lượt về sau khi đã thử lượt đi',{'Hướng xe':'Đi','Đã chạy đi':0},
        [('Đổi hướng',[E(eq('Hướng xe','Đi'),[S('Hướng xe','Về')],[S('Hướng xe','Đi')])]),('Chạy thử',[E(eq('Hướng xe','Đi'),[S('Đã chạy đi',1)],[G(eq('Đã chạy đi',1),F)])])],'212','122')
    put('caitien',210,'Cầu giấy đổi nếp gấp','Cùng một tờ giấy, mẫu phẳng võng ba vạch; mẫu gấp võng một vạch trong mô phỏng.',
        'So sánh độ võng trước và sau, không chốt nếu chưa đo mẫu gốc',{'Mẫu đang đặt':'Phẳng','Võng trước':0,'Võng sau':0},
        [('Thêm nếp gấp',[S('Mẫu đang đặt','Gấp')]),('Ghi số võng',[E(eq('Mẫu đang đặt','Phẳng'),[S('Võng trước',3)],[S('Võng sau',1)])]),('Chốt cải tiến',[G(B(gt('Võng sau',0),lt('Võng sau',('var','Võng trước'))),F)])],'2123','1223')
    put('doc',211,'Hai nhánh đọc truyện','Chọn nhánh Theo sơ đồ hoặc Hỏi người hướng dẫn. Đổi nhánh trước kết thì phải đọc kết nhánh mới.',
        'Chỉ xác nhận khi đọc đúng kết của nhánh hiện tại',{'Nhánh đang chọn':'Chưa chọn','Đã đọc kết':0},
        [('Chọn theo sơ đồ',[S('Nhánh đang chọn','Sơ đồ'),S('Đã đọc kết',0)]),('Chọn hỏi người hướng dẫn',[S('Nhánh đang chọn','Hỏi bạn'),S('Đã đọc kết',0)]),('Đọc kết nhánh',[G(N(eq('Nhánh đang chọn','Chưa chọn')),S('Đã đọc kết',1))]),('Xác nhận lượt đọc',[G(B(eq('Đã đọc kết',1),N(eq('Nhánh đang chọn','Chưa chọn'))),F)])],'234','1324')
    put('tv',212,'Chuyển sách về kệ','Xe trả có sách thiên nhiên trước rồi sách truyện. Chỉ dỡ quyển đầu và ghi kệ nhận.',
        'Dỡ đúng loại ở đầu xe, kiểm xe rỗng và đủ hai dòng sổ',{},
        [('Dỡ vào kệ thiên nhiên',[G(I('Xe trả','first','Thiên nhiên'),D('Xe trả'),A('Sổ chuyển kệ','Thiên nhiên'))]),('Dỡ vào kệ truyện',[G(I('Xe trả','first','Truyện'),D('Xe trả'),A('Sổ chuyển kệ','Truyện'))]),('Chốt xe trả',[G(B(('leneq','Xe trả',0),('leneq','Sổ chuyển kệ',2)),F)])],'123','213',{'Xe trả':['Thiên nhiên','Truyện'],'Sổ chuyển kệ':[]})
    return out
