"""Luật theo từng hoạt động, không dùng chung quy trình nạp/chạy hai mẻ."""
from d1_lo2 import Task, eq, lt, gt, both, no, S, C, If, Either, win

def make(t, l, v):
    i=t*3+v
    E,G,L,B,N=eq,gt,lt,both,no
    def q(text, **initial): return Task(text, **initial)
    def finish(a, key, desc, cond, goal, ok, edge, wrong, want, after):
        a.key(key, desc, If(cond,win))
        a.expected=want
        a.mid=after
        return a.finish(goal,ok,edge,wrong)
    if i == 0:
        a=q("Xưởng ép giấy có tấm chắn. Cữ chỉ dùng khi đóng chắn; kiểm tra lối thoát trước khi ép nếu đề có cảm biến.",Chắn=0,Giấy=1 if not l else 0,Cữ=0,Tấm=0,Lỗi=0)
        a.key(1,"đóng tấm chắn",S("Chắn",1))
        a.key(2,"mở chắn để đặt đúng một tờ, thao tác này xóa cữ cũ",S("Chắn",0),S("Giấy",1),S("Cữ",0))
        if l:
            a.key(6,"khi đã đóng chắn và có giấy, đặt cữ",If(B(E("Chắn",1),E("Giấy",1)),S("Cữ",1)))
        if l==2:
            a.key(8,"khi máy đã báo lỗi, mở chắn, lấy giấy ra và xóa lỗi",If(E("Lỗi",1),S("Chắn",0),S("Giấy",0),S("Cữ",0),S("Lỗi",0)))
        permit=B(E("Chắn",1),E("Giấy",1),E("Lỗi",0),*( [E("Cữ",1)] if l else []))
        a.key(3,"ép một tấm khi đã đóng chắn, có giấy, không lỗi"+(" và đã đặt cữ" if l else "")+("; nếu thiếu điều kiện thì báo lỗi" if l==2 else ""),Either(permit,[S("Tấm",1),S("Giấy",0)],[S("Lỗi",1)]) if l==2 else If(permit,S("Tấm",1),S("Giấy",0)))
        return finish(a,4,"bàn giao khi đã ép một tấm",E("Tấm",1),"Ép an toàn",["134","21634","3821634"][l],["1","21","38"][l],"3",{"Tấm":1,"Giấy":0},{"Tấm":0})
    if i == 1:
        a=q("Bể gom cần đúng 3 gáo để tưới. Hai trận mưa liên tiếp đổ 2 rồi 3 gáo; người vận hành quyết định xả giữa hai trận. Sau trận thứ hai không có thêm mưa.",Bể=0,Trận=0,Tưới=0,Tràn=0)
        a.key(2,"nhận trận mưa kế tiếp; bể chứa tối đa 4, thừa thì ghi Tràn",Either(E("Trận",0),[S("Trận",1),C("Bể",2)],[If(E("Trận",1),S("Trận",2),Either(G("Bể",1),[S("Bể",4),S("Tràn",1)],[C("Bể",3)]))]))
        a.key(5,"xả cạn bể trước trận thứ hai",If(E("Trận",1),S("Bể",0)))
        if l:
            a.key(1,"sau hai trận, tưới đúng 3 gáo nếu bể có đúng 3 và không tràn",If(B(E("Trận",2),E("Bể",3),E("Tràn",0)),S("Tưới",1),S("Bể",0)))
        if l==2:
            a.values["Sổ"]=0
            a.key(7,"chốt sổ nếu đã tưới và không tràn",If(B(E("Tưới",1),E("Tràn",0)),S("Sổ",1)))
        cond=B(E("Trận",2),E("Tràn",0),E("Bể",3) if not l else E("Tưới",1),*([E("Sổ",1)] if l==2 else []))
        return finish(a,6,"xác nhận hai trận không tràn và "+(["bể có đúng 3 gáo","đã tưới đủ","đã tưới đủ và chốt sổ"][l]),cond,"Giữ đủ nước không tràn",["2526","25216","252176"][l],"22","5",{"Trận":2,"Tràn":0},{"Tràn":1,"Bể":4})
    if i == 2:
        start=[1,0,5][l]
        a=q("Thùng ủ có hai lớp lá. Chỉ ủ một lớp khi độ ẩm đúng 3; mỗi lớp ủ làm giảm độ ẩm 1. Chỉ có thể thêm nước theo từng gáo.",Ẩm=start,Lớp=0,Khí=0)
        a.key(3,"tăng độ ẩm 1 nếu chưa tới 5",If(L("Ẩm",5),C("Ẩm",1),S("Khí",0)))
        a.key(6,"đảo thùng để giảm 2 độ ẩm nếu đang có ít nhất 2; đánh dấu vừa đảo",If(G("Ẩm",1),C("Ẩm",-2),S("Khí",1)))
        if l==1:
            a.values["Nước còn"]=4
            # M dùng bình hữu hạn; 4 gáo đủ cho đường đúng, không thể tưới tùy ý.
            for j,(key,_) in enumerate(a.keys):
                if key=="3":
                    a.keys[j]=(key,[If(B(L("Ẩm",5),G("Nước còn",0)),C("Ẩm",1),C("Nước còn",-1),S("Khí",0))])
                    a.rules[j]="Phím 3 — thêm 1 độ ẩm và trừ 1 gáo trong bình nếu còn nước và độ ẩm chưa tới 5."
        if l==2:
            a.key(2,"thông khí nhưng không đổi độ ẩm",S("Khí",1))
        a.key(5,"ủ một lớp khi độ ẩm bằng 3"+(" và đã thông khí từ sau lần thêm nước gần nhất" if l==2 else "")+"; sau đó giảm ẩm 1 và xóa dấu Khí",If(B(E("Ẩm",3),L("Lớp",2),*([E("Khí",1)] if l==2 else [])),C("Lớp",1),C("Ẩm",-1),S("Khí",0)))
        return finish(a,4,"xác nhận khi đủ hai lớp",E("Lớp",2),"Ủ đủ hai lớp lá",["335354","3335354","653254"][l],"65","5",{"Lớp":2,"Ẩm":2},{"Lớp":1 if l==2 else 0})
    if i == 3:
        a=q("Đóng tập san: bìa trước và bìa sau phải kẹp đúng số trang trước khi ghim. Ghim rồi không thể thêm trang.",Bìa=0,Trang=0,Ghim=0,Lệch=0)
        n=l+2
        a.key(1,"đặt bìa trước khi chưa có bìa",If(E("Bìa",0),S("Bìa",1)))
        a.key(4,"thêm một trang khi mới có bìa trước và chưa đủ "+str(n)+" trang",If(B(E("Bìa",1),L("Trang",n)),C("Trang",1)))
        a.key(3,"đặt bìa sau khi đủ "+str(n)+" trang",If(B(E("Bìa",1),E("Trang",n)),S("Bìa",2)))
        if l==1:
            a.values["Gáy"]=0
            a.key(8,"dán gáy khi đủ hai bìa, chưa ghim",If(B(E("Bìa",2),E("Ghim",0)),S("Gáy",1)))
        if l==2:
            a.key(9,"kiểm mép tập giấy khi đủ hai bìa",If(E("Bìa",2),S("Lệch",1)))
        a.key(6,"ghim khi đủ hai bìa"+(" và mép giấy đã kiểm" if l==2 else " và gáy đã dán" if l==1 else ""),If(B(E("Bìa",2),*([E("Lệch",1)] if l==2 else [E("Gáy",1)] if l==1 else [])),S("Ghim",1)))
        return finish(a,7,"nộp tập đã ghim",E("Ghim",1),"Nộp một tập đúng thứ tự","1"+"4"*n+"3"+("9" if l==2 else "8" if l==1 else "")+"67","143","6",{"Trang":n,"Bìa":2},{"Bìa":1,"Trang":1})
    if i == 4:
        a=q("Nạp điện cho mô hình. Pin chỉ chứa 5 đơn vị; đèn thử tiêu 2, thiết bị chính tiêu 3. Tấm pin mặt trời chỉ cấp 2 mỗi lần.",Điện=1,Thử=0,Chạy=0,Đo=0)
        a.key(3,"nạp 2 nếu pin không vượt 5",If(L("Điện",4),C("Điện",2)))
        a.key(5,"thử đèn nếu còn ít nhất 2; trừ 2 và ghi Thử",If(B(G("Điện",1),E("Thử",0)),C("Điện",-2),S("Thử",1)))
        if l==2:
            a.key(8,"đo điện sau thử đèn khi đủ 3",If(B(E("Thử",1),G("Điện",2)),S("Đo",1)))
        a.key(1,"bật thiết bị nếu đủ 3"+(" và đã thử đèn" if l else "")+(" và đã đo" if l==2 else "")+"; trừ 3",If(B(G("Điện",2),E("Chạy",0),*([E("Thử",1)] if l else []),*([E("Đo",1)] if l==2 else [])),C("Điện",-3),S("Chạy",1)))
        return finish(a,7,"báo thành công nếu thiết bị đã chạy",E("Chạy",1),"Cấp điện an toàn",["317","35317","353817"][l],"333","1",{"Chạy":1,"Điện":0},{"Điện":5,"Chạy":0})
    if i == 5:
        a=q("Tái chế bột giấy: phối hai phần bột A và một phần bột B. Nếu cho thừa bất kỳ loại nào thì dùng rây bỏ đúng một phần A.",A=0,B=0,Ép=0,Khô=0)
        a.key(1,"thêm một phần A nếu chưa ép",If(E("Ép",0),C("A",1)))
        a.key(2,"thêm một phần B nếu chưa ép",If(E("Ép",0),C("B",1)))
        a.key(8,"rây bớt một phần A nếu chưa ép và có A",If(B(E("Ép",0),G("A",0)),C("A",-1)))
        a.key(3,"ép bìa khi A bằng 2 và B bằng 1"+(" và dùng đúng hỗn hợp không ép lại" if l else ""),If(B(E("A",2),E("B",1),E("Ép",0)),S("Ép",1)))
        if l:
            a.key(6,"phơi bìa đã ép, mỗi lần tăng Khô một đơn vị",If(B(E("Ép",1),L("Khô",l)),C("Khô",1)))
        if l==2:
            a.values["Kiểm"]=0
            a.key(9,"gõ thử tấm bìa đã phơi đúng hai lượt để kiểm độ khô mặt trong",If(E("Khô",2),S("Kiểm",1)))
        return finish(a,4,"nộp bìa đã ép"+(f" và đã phơi đủ {l} lượt" if l else "")+(" và đã kiểm" if l==2 else ""),B(E("Ép",1),E("Khô",l),*([E("Kiểm",1)] if l==2 else [])),"Tạo bìa đúng tỉ lệ","111823"+"6"*l+("9" if l==2 else "")+"4","112","23",{"A":2,"B":1,"Khô":l},{"Ép":0})
    if i == 6:
        a=q("Quầy bánh có hai đơn: nếp đậu và nếp mặn. Dùng riêng nhân; một bánh tiêu một lá. Ưu tiên đơn đậu trước.",Lá=0,Đậu=0,Mặn=0,Gói=0)
        a.key(3,"rửa đúng hai lá; không rửa thêm khi còn lá",If(E("Lá",0),S("Lá",2)))
        a.key(2,"gói bánh đậu nếu có lá và chưa gói đơn đậu",If(B(G("Lá",0),E("Đậu",0)),C("Lá",-1),S("Đậu",1)))
        a.key(1,"gói bánh mặn khi đã có bánh đậu và còn lá",If(B(G("Lá",0),E("Đậu",1),E("Mặn",0)),C("Lá",-1),S("Mặn",1)))
        if l:
            a.key(5,"gắn nhãn hai loại khi đã gói đủ",If(B(E("Đậu",1),E("Mặn",1)),S("Gói",1)))
        if l==2:
            a.values["Đổi"]=0
            a.key(9,"khách đổi đơn mặn: tháo bánh, thu lại lá và xóa nhãn cũ, chỉ đổi một lần",If(B(E("Gói",1),E("Đổi",0)),S("Mặn",0),S("Gói",0),C("Lá",1),S("Đổi",1)))
        return finish(a,4,"giao đủ hai đơn"+(" có nhãn" if l else "")+(" sau một lần đổi đơn" if l==2 else ""),B(E("Đậu",1),E("Mặn",1),*([E("Gói",1)] if l else []),*([E("Đổi",1)] if l==2 else [])),"Phân đúng hai loại bánh",["3214","32154","32159154"][l],["31","321","32159"][l],"1",{"Đậu":1,"Mặn":1,"Lá":0},{"Mặn":0 if l!=1 else 1})
    if i == 7:
        a=q("Đêm hội có một đèn yếu; ở bàn sửa mới được thay pin. Chỉ một pin tốt ở hộp dự phòng; cấm thử đèn đang treo.",Đèn="Treo",Pin=1,Soát=0,Bật=0)
        a.key(1,"hạ đèn xuống bàn",If(E("Đèn","Treo"),S("Đèn","Bàn")))
        a.key(7,"thử đèn ở bàn, đánh dấu đã soát",If(E("Đèn","Bàn"),S("Soát",1)))
        a.key(2,"thay pin đúng một lần ở bàn"+(" sau khi đã soát" if l else ""),If(B(E("Đèn","Bàn"),E("Pin",1),*([E("Soát",1)] if l else [])),S("Pin",0),S("Bật",1)))
        if l==2:
            a.key(6,"treo lại đèn đã bật và đã soát",If(B(E("Đèn","Bàn"),E("Bật",1),E("Soát",1)),S("Đèn","Sáng")))
        return finish(a,4,"báo bàn giao khi đèn đã bật"+(" và treo lại" if l==2 else ""),B(E("Bật",1),*([E("Đèn","Sáng")] if l==2 else [])),"Sửa đúng đèn yếu",["124","1724","17264"][l],"17","27",{"Bật":1,"Pin":0},{"Soát":1,"Bật":0})
    if i == 8:
        a=q("Hoa xuân làm từ mảnh vụn: hai cánh một màu và một nhụy khác màu. Bỏ cánh màu sai trước khi dán; sau khi dán không đổi cánh.",Đỏ=0,Vàng=0,Nhụy=0,Dán=0)
        a.key(1,"lấy một cánh đỏ khi chưa dán",If(E("Dán",0),C("Đỏ",1)))
        a.key(2,"lấy một cánh vàng khi chưa dán",If(E("Dán",0),C("Vàng",1)))
        a.key(3,"bỏ một cánh vàng nếu còn và chưa dán",If(B(G("Vàng",0),E("Dán",0)),C("Vàng",-1)))
        a.key(6,"đặt nhụy vàng sau khi có cặp cánh đỏ và không còn cánh vàng",If(B(E("Đỏ",2),E("Vàng",0)),S("Nhụy",1)))
        if l==2:
            a.values["Gập"]=0
            a.key(8,"gập đôi để so hai cánh rồi mở ra",If(B(E("Đỏ",2),E("Vàng",0),E("Dán",0)),S("Gập",1)))
        a.key(7,"dán khi có đúng hai cánh đỏ, không cánh vàng"+(" và có nhụy" if l else "")+(" và đã so hai cánh" if l==2 else ""),If(B(E("Đỏ",2),E("Vàng",0),*([E("Nhụy",1)] if l else []),*([E("Gập",1)] if l==2 else [])),S("Dán",1)))
        return finish(a,4,"trưng khi hoa đã dán",E("Dán",1),"Ghép hoa đúng màu","2113"+("6" if l else "")+("8" if l==2 else "")+"74","21167","7",{"Đỏ":2,"Vàng":0},{"Dán":0,"Vàng":1})
    if i == 9:
        a=q("In thiệp cần chừa chỗ cho chữ ký. Trước khi nhấn in, chọn mẫu, căn lề rồi xem thử. Đổi mẫu làm mất bản xem thử.",Mẫu=0,Lề=0,Xem=0,In=0)
        a.key(2,"chọn mẫu thiệp 20/11, xóa lần xem cũ",S("Mẫu",2),S("Xem",0))
        a.key(1,"chọn mẫu trống, xóa lần xem cũ",S("Mẫu",1),S("Xem",0))
        a.key(5,"căn lề để chừa đúng ô ký tên",S("Lề",1),S("Xem",0))
        if l:
            a.key(3,"xem thử nếu chọn đúng mẫu và đã căn lề",If(B(E("Mẫu",2),E("Lề",1)),S("Xem",1)))
        if l==2:
            a.values["Duyệt"]=0
            a.key(8,"duyệt bản xem thử hiện tại",If(E("Xem",1),S("Duyệt",1)))
            # Chọn mẫu hoặc căn lề lại làm mất duyệt cùng với bản xem cũ.
            for k,body in a.keys[:3]: body.append(S("Duyệt",0))
            for k in range(3): a.rules[k]=a.rules[k][:-1]+" và mất dấu đã duyệt."
        a.key(6,"in khi đúng mẫu và lề"+(" và đã xem thử" if l else "")+(" và đã duyệt" if l==2 else ""),If(B(E("Mẫu",2),E("Lề",1),*([E("Xem",1)] if l else []),*([E("Duyệt",1)] if l==2 else [])),S("In",1)))
        return finish(a,7,"nộp bản đã in",E("In",1),"In thiệp có chỗ ký",["2567","25367","25381253867"][l],["26","2531","25381"][l],"6",{"Mẫu":2,"In":1},{"In":0})
    if i == 10:
        a=q("Máy ghi âm giữ tối đa 5 đơn vị. Lời kể dài 4, nhạc nền dài 2. Chỉ lưu được lời kể đầy đủ; có thể cắt nhạc mà không cắt lời.",Nhạc=2,Lời=0,Kết=0,Nghe=0)
        a.key(2,"ghi lời kể 4 đơn vị nếu Nhạc không vượt 1",If(L("Nhạc",2),S("Lời",4),S("Nghe",0)))
        a.key(3,"cắt nhạc nền xuống 1, xóa lần nghe cũ",S("Nhạc",1),S("Nghe",0))
        a.key(1,"thử tăng nhạc lên 2 nếu không làm tổng vượt 5",If(L("Lời",4),S("Nhạc",2),S("Nghe",0)))
        if l:
            a.key(8,"nghe kiểm khi có đủ lời và còn nhạc",If(B(E("Lời",4),E("Nhạc",1)),S("Nghe",1)))
        if l==2:
            a.key(5,"giả lập ghi đè nhầm lên phần lời: xóa lời và lượt nghe nhưng giữ nhạc",S("Lời",0),S("Nghe",0),S("Kết",1))
        return finish(a,4,"lưu khi đủ lời kể và nền 1"+(" và đã nghe kiểm" if l else "")+(" sau lần khôi phục" if l==2 else ""),B(E("Lời",4),E("Nhạc",1),*([E("Nghe",1)] if l else []),*([E("Kết",1)] if l==2 else [])),"Lưu trọn lời kể",["324","3284","3285284"][l],"32","2",{"Lời":4,"Nhạc":1},{"Lời":4,"Nhạc":1})
    if i == 11:
        a=q("Làm hoa từ giấy đã dùng: xé tờ trước, ngâm, rồi hong. Giấy còn ướt không được tặng.",Mảnh=0,Ẩm=0,Hoa=0,Nếp=0,Ngâm=0)
        a.key(6,"xé tờ thành 3 mảnh nếu còn chưa có mảnh",If(B(E("Mảnh",0),E("Hoa",0)),S("Mảnh",3)))
        a.key(1,"ngâm nếu đã xé và chưa làm hoa; Ẩm lên 2",If(B(E("Mảnh",3),E("Hoa",0)),S("Ẩm",2),S("Nếp",0),S("Ngâm",1)))
        a.key(3,"hong, giảm mỗi lần 1 đơn vị nếu còn ẩm",If(G("Ẩm",0),C("Ẩm",-1)))
        if l:
            a.key(8,"tạo nếp khi giấy còn ẩm đúng 1",If(B(E("Mảnh",3),E("Ẩm",1)),S("Nếp",1)))
        a.key(2,"ghép hoa nếu đã ngâm 3 mảnh và không còn ẩm"+(" và đã tạo nếp" if l else ""),If(B(E("Mảnh",3),E("Ngâm",1),E("Ẩm",0),*([E("Nếp",1)] if l else [])),S("Hoa",1)))
        if l==2:
            a.values["Bền"]=0
            a.key(5,"thử nhấc hoa và ghi đạt độ bền nếu đã ghép",If(E("Hoa",1),S("Bền",1)))
        return finish(a,4,"tặng khi đã ghép"+(" và thử độ bền" if l==2 else ""),B(E("Hoa",1),*([E("Bền",1)] if l==2 else [])),"Tặng hoa khô đủ nếp",["613324","6138324","61383254"][l],"612","2",{"Hoa":1,"Ẩm":0},{"Hoa":0,"Ẩm":2})
    if i == 12:
        a=q("Tệp ảnh có dung lượng 8 và điểm rõ 5. Cần giảm xuống tối đa 5 nhưng vẫn đủ rõ; cắt phần viền trống không làm mờ ảnh.",Cỡ=8,Rõ=5,Cắt=0,Soát=0)
        a.key(1,"nén một lần giảm 3 kích thước và giảm 2 điểm rõ, chỉ nén khi còn lớn hơn 3",If(G("Cỡ",3),C("Cỡ",-3),C("Rõ",-2),S("Soát",0)))
        a.key(6,"cắt viền một lần giảm 1 kích thước, không đổi điểm rõ",If(E("Cắt",0),C("Cỡ",-1),S("Cắt",1),S("Soát",0)))
        if l:
            a.key(3,"phục hồi ảnh gốc và xóa lần cắt, lần soát",S("Cỡ",8),S("Rõ",5),S("Cắt",0),S("Soát",0))
        if l==2:
            a.key(2,"thu nhỏ nền trống nếu đã cắt: giảm thêm 2, không đổi độ rõ",If(B(E("Cắt",1),G("Cỡ",5)),C("Cỡ",-2),S("Soát",0)))
            a.key(8,"soát kích thước và độ rõ",If(B(L("Cỡ",6),G("Rõ",3)),S("Soát",1)))
        return finish(a,4,"xuất nếu cỡ tối đa 5 và rõ ít nhất "+str(4 if l==2 else 3)+(" và đã soát" if l==2 else ""),B(L("Cỡ",6),G("Rõ",3 if l==2 else 2),*([E("Soát",1)] if l==2 else [])),"Giảm tệp mà không mất rõ",["14","11314","136284"][l],"1" if l==2 else "6","4",{"Cỡ":5,"Rõ":5 if l==2 else 3},{"Đạt":0})
    if i == 13:
        a=q("Bộ đệm có bài A, bài B theo thứ tự. Tệp lỗi ở đầu chặn bài sau cho đến khi bỏ nó; sau khi máy nhận bài, chờ lấy bản in rồi nhận tiếp.",Đầu="A",Máy="Rảnh",In=0,Lỗi=0)
        a.key(9,"đánh dấu A lỗi trước khi gửi, giữ B trong đệm",If(B(E("Đầu","A"),E("Máy","Rảnh")),S("Lỗi",1)))
        a.key(1,"loại bài A lỗi khi máy rảnh",If(B(E("Đầu","A"),E("Lỗi",1),E("Máy","Rảnh")),S("Đầu","B"),S("Lỗi",0)))
        a.key(3,"gửi bài đầu tới máy khi rảnh và không lỗi; chuyển A sang B, B sang Hết",If(B(E("Máy","Rảnh"),E("Lỗi",0),N(E("Đầu","Hết"))),S("Máy","Bận"),Either(E("Đầu","A"),[S("Đầu","B")],[S("Đầu","Hết")])))
        a.key(5,"lấy bản in khi máy bận; tăng In và trả máy về rảnh",If(E("Máy","Bận"),S("Máy","Rảnh"),C("In",1)))
        if l==1:
            a.values["Biên nhận"]=0
            a.key(7,"xác nhận đã lấy đúng một bản sau khi hết hàng",If(B(E("Đầu","Hết"),E("Máy","Rảnh"),E("In",1)),S("Biên nhận",1)))
        if l==2:
            a.values["Mở"]=1
            a.key(2,"đóng phiên chỉ khi máy rảnh và không còn hàng",If(B(E("Máy","Rảnh"),E("Đầu","Hết")),S("Mở",0)))
        return finish(a,4,"báo hết hàng và đã lấy đủ "+str(1 if l else 2)+" bản"+(" sau khi đóng phiên" if l==2 else " và ghi đúng 1 ở biên nhận" if l==1 else ""),B(E("Đầu","Hết"),E("In",1 if l else 2),*([E("Mở",0)] if l==2 else [E("Biên nhận",1)] if l==1 else [])),"Xử lý hàng in đúng thứ tự",["35354","913574","913524"][l],"93","5",{"Máy":"Rảnh","In":1 if l else 2},{"Đầu":"A","Lỗi":1})
    a=q("Giấy in nháp được phân thành mặt trắng và giấy có dữ liệu. Tờ có dữ liệu phải gỡ khỏi khay dùng lại. Tờ tiếp theo chỉ xuất hiện sau khi phân xong.",Tờ=1,Dùng=0,Giữ=0,Nhầm=0)
    a.key(2,"đưa tờ 1 hoặc 3 vào khay dùng lại; ở tờ 2 thì ghi nhầm, chưa chuyển tờ",If(L("Tờ",4),Either(E("Tờ",2),[S("Nhầm",1)],[C("Dùng",1),C("Tờ",1)])))
    a.key(5,"lấy tờ 2 ra khỏi khay để giữ riêng; mở tờ 3",If(E("Tờ",2),S("Giữ",1),S("Tờ",3)))
    if l:
        a.key(1,"xác nhận không đưa giấy có dữ liệu ra ngoài; xóa báo nhầm sau khi đã tách tờ 2",If(E("Giữ",1),S("Nhầm",0)))
    if l==2:
        a.values["Khóa"]=0
        a.key(7,"khóa hộp lưu giấy dữ liệu sau khi đã giữ riêng",If(E("Giữ",1),S("Khóa",1)))
    return finish(a,4,"xác nhận khi có hai tờ dùng lại, một tờ giữ riêng, không còn báo nhầm"+(" và đã khóa hộp" if l==2 else ""),B(E("Dùng",2),E("Giữ",1),E("Nhầm",0),*([E("Khóa",1)] if l==2 else [])),"Thu hồi giấy đúng khay",["2524","225124","2251274"][l],"22","5",{"Dùng":2,"Giữ":1,"Nhầm":0},{"Dùng":1,"Nhầm":1})
