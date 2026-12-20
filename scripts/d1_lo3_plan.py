"""Curriculum and acceptance criteria. No Scratch or answer generator imports."""

from pathlib import Path

quota = [(17, 17, 16), (17, 17, 16), (16, 17, 17), (16, 17, 17), (17, 16, 17)]
levels = ("easy", "medium", "hard")
labels = ("Dễ", "Trung bình", "Nâng cao")
groups = [
    "Trường em xanh",
    "Đọc và sáng chế",
    "Tết và di sản",
    "Tri ân quê hương",
    "Công dân số",
]
# Three different uses of each model, in rows of six.
scenes = [
    [
        "Chia sân cho các lớp chăm cây",
        "Sổ đếm bình tái sử dụng",
        "Dây chuyền ép giấy đã dùng",
        "Quyền xem ảnh vườn lớp",
        "Phục dựng tranh gieo hạt",
        "Giao nước và phân ủ cho vườn",
        "Chuyển lịch làm tổ chim",
        "Phiếu cân lá khô",
        "Bể gom nước mưa",
        "Nhóm sửa nhật ký vườn",
        "Nhường người đi bộ trước cổng trường",
        "Tiếp tế chuyến đi vườn sinh thái",
        "Ghép ca vệ sinh sân chơi",
        "Bảng đo nước tưới",
        "Ủ phân từ lá sân trường",
        "Bàn giao quyền giữ sơ đồ sân",
        "Dải ảnh làm chậu tái chế",
    ],
    [
        "Xếp phòng đọc ngày 21/4",
        "Sổ đếm truyện mới",
        "Xưởng đóng tập san",
        "Quyền đọc bản nháp truyện",
        "Ghép chỉ dẫn làm chong chóng",
        "Chuyển sách và giá tới góc đọc",
        "Chuyển giờ thử kính thiên văn",
        "Lượt đọc ở nhà sách nhỏ",
        "Bộ tích điện mô hình STEM",
        "Nhóm sửa bản vẽ robot",
        "Khôi phục trang truyện rách",
        "Chở linh kiện đến bàn sáng chế",
        "Ghép lịch thi kể chuyện",
        "Sổ đo chiều dài cầu giấy",
        "Tái chế bột giấy làm bìa",
        "Bàn giao quyền giữ tủ sách số",
        "Chuỗi tranh làm diều giấy",
    ],
    [
        "Xếp gian thư pháp hội xuân",
        "Kiểm đếm bao lì xì giấy",
        "Xưởng gói bánh ngày Tết",
        "Quyền xem ảnh hội làng",
        "Phục dựng cách làm đèn giấy",
        "Chở khung tre và giấy đến sân hội",
        "Đổi giờ tập múa lân",
        "Thống kê lượt tham quan trống đồng",
        "Kho đèn sạc đêm Trung thu",
        "Nhóm sửa thiệp chúc Tết",
        "Phục hồi lời dẫn hội trăng",
        "Tiếp tế gian hàng hoa xuân",
        "Ghép ca kể chuyện Giỗ Tổ",
        "Sổ đo dây treo cờ",
        "Tái dùng giấy vụn làm hoa xuân",
        "Bàn giao quyền giữ album lễ hội",
        "Dải ảnh trang trí mâm quả",
    ],
    [
        "Xếp phòng nghe chuyện Đà Nẵng 29/3",
        "Số thiệp tri ân nhận được",
        "Xưởng in thiệp 20/11",
        "Quyền nghe lời kể của thầy cô",
        "Ghép lời dẫn ngày 29/3/1975",
        "Đưa tranh và khung tới nhà truyền thống",
        "Đổi lịch thu âm ông bà",
        "Lượt xem mô hình làng xưa",
        "Bộ nhớ máy ghi âm ký ức",
        "Nhóm sửa bản tin tri ân",
        "Phục hồi trang sổ lưu niệm",
        "Tiếp tế gian trưng bày trường cũ",
        "Ghép lịch triển lãm 20/11",
        "Sổ đo dải ảnh trường xưa",
        "Tái chế giấy làm hoa tặng cô",
        "Bàn giao quyền giữ tư liệu lớp",
        "Dải ảnh làm mô hình phố xưa",
    ],
    [
        "Chia phòng máy cho các lớp",
        "Kiểm đếm tệp bài tập",
        "Xưởng nén ảnh ngoại tuyến",
        "Giới hạn người xem ảnh lớp",
        "Khôi phục hướng dẫn tạo thư mục",
        "Chuyển máy và dây nối cho lớp",
        "Chuyển lịch mượn máy chiếu",
        "Lượt dùng thư viện số",
        "Bộ đệm máy in trường",
        "Nhóm sửa bài báo số",
        "Phục hồi hướng dẫn báo tin nhắn lạ",
        "Chở thiết bị đến điểm hỗ trợ số",
        "Ghép ca thực hành bàn phím",
        "Sổ đo dung lượng tệp",
        "Thu hồi giấy in nháp",
        "Bàn giao quản trị phòng học số",
        "Dải ảnh tạo bài trình chiếu",
    ],
]
# Name, representation, learning aim, three decision rules, boundary, success, increments.
models = [
    (
        "Xếp lịch",
        "Bảng ca từng lớp",
        "Giải quyết yêu cầu trùng tài nguyên",
        ["Dời một lớp", "Chuyển cả cụm", "Gỡ trùng bằng chỗ đệm"],
        "Hai lớp cùng ca không được duyệt",
        "Mỗi lớp có một ca riêng",
        "Thêm yêu cầu thứ ba",
        "Khóa lịch sau đối chiếu và mở lại nếu sửa",
    ),
    (
        "Sửa số liệu",
        "Danh sách số và tổng chạy",
        "Phát hiện thẻ lỗi trước khi cộng",
        ["Điền số thiếu", "Xóa lần chép lặp", "Tách thẻ bị dính"],
        "Gặp lỗi phải dừng cộng",
        "Tổng khớp sổ sạch",
        "Phát hiện lỗi thứ hai",
        "Đối soát tổng từng phần trước khi công bố",
    ),
    (
        "Mô phỏng theo nhịp",
        "Kho đầu vào, đầu ra và nhịp",
        "Dự đoán tác động của thứ tự xử lý",
        ["Sản xuất theo lô", "Tích trữ có hao hụt", "Tận dụng phần dư"],
        "Không đủ nguyên liệu thì không sản xuất",
        "Giao đúng sản lượng",
        "Giới hạn kho",
        "Tạm dừng và bảo dưỡng giữa hai lượt",
    ),
    (
        "Quyền truy cập",
        "Danh sách người nhận và nhật ký thử quyền",
        "Kiểm tra quyền riêng biệt theo vai trò",
        ["Thu hồi quyền xem", "Tách quyền sửa khỏi quyền đọc", "Chuyển quyền quản lý"],
        "Người ngoài không được đọc",
        "Kiểm đúng người sau thay đổi",
        "Thử thêm vai trò",
        "Hủy kết quả cũ khi đổi chính sách",
    ),
    (
        "Ghép tư liệu",
        "Dải mảnh có tên và danh sách kết quả",
        "Suy ra quan hệ trước sau từ nội dung",
        ["Xếp mảnh theo quan hệ", "Khôi phục chỗ khuyết", "Lắp dải ảnh ngược"],
        "Mảnh sai vị trí không được ghép",
        "Xuất dải hoàn chỉnh",
        "Gỡ mảnh gây nhiễu",
        "Kiểm bản phục hồi trước khi in",
    ),
    (
        "Vận chuyển",
        "Điểm dừng, tải, năng lượng",
        "Chọn chặng phù hợp sức chở",
        ["Đi thẳng hay qua kho", "Tiếp sức hai chuyến"],
        "Thiếu năng lượng phải dừng",
        "Giao đủ hai kiện",
        "Giới hạn tải",
        "Xử lý chặng gián đoạn",
    ),
    (
        "Qua đường",
        "Đèn, số người trên vạch và vị trí xe",
        "Nhường người đi bộ cả khi đèn xanh",
        ["Quan sát và dừng"],
        "Còn người thì xe đứng yên",
        "Qua khi xanh và trống",
        "Đèn thay đổi",
        "Có người đến thêm, phải quan sát lại",
    ),
]


def plan():
    ids = [334, 333, 333]
    for t, row in enumerate(quota):
        for l, n in enumerate(row):
            for i in range(n):
                ids[l] += 1
                f, v = (6, 0) if t == 0 and i == 10 else (i % 6, i // 6)
                yield f'D1-120-{"EMH"[l]}{ids[l]}', t, l, f, v, scenes[t][i]


if __name__ == "__main__":
    rows = [
        "# Thiết kế lô 3 trước khi lập trình",
        "",
        "|Mã|Nhóm|Mức|Hoạt động|Họ|Mục tiêu học|Trạng thái|Cách giải|Biên|Đạt|",
        "|---|---|---|---|---|---|---|---|---|---|",
    ]
    for code, t, l, f, v, event in plan():
        name, data, aim, ops, edge, ok, *steps = models[f]
        rows.append(
            "| "
            + " | ".join(
                [
                    code,
                    groups[t],
                    labels[l],
                    event,
                    name,
                    aim,
                    data,
                    ". ".join([ops[v]] + steps[:l]),
                    edge,
                    ok,
                ]
            )
            + " |"
        )
    (Path(__file__).parents[1] / "tht-d1-120/THIET_KE_LO3.md").write_text(
        "\n".join(rows) + "\n"
    )
