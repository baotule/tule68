"""Design checkpoint. No Scratch generator imports. Numbers in paths are individual keys."""

from pathlib import Path

counts = [(17, 16, 17), (17, 16, 17), (17, 17, 16), (17, 17, 16), (16, 17, 17)]
levels = ["easy", "medium", "hard"]
labels = ["Dễ", "Trung bình", "Nâng cao"]
# Family, data model, objective, variants and independent acceptance examples.
# The final digit is a task action, never a general-purpose check button.
families = [
    (
        "Đường đi",
        "Tọa độ X, Y và trạm",
        "Đến (2,2) trên lưới 0–2, tránh ô (1,1)",
        "Đi từng ô/Đường trượt/Cầu một chiều",
        ["1122", "122", "1122"],
        "3",
    ),
    (
        "Hẹn giờ",
        "Đồng hồ, chủ chỗ và hạn",
        "Bàn giao chỗ cho Sen rồi để Sen sử dụng",
        "Hết hạn/Đổi ca",
        ["12234", "1534"],
        "14",
    ),
    (
        "Mượn trả",
        "Danh sách vật đã mượn và biên lai",
        "Mượn Sao và Lá, trả hết rồi đóng sổ",
        "Trả cuối/Trả đầu",
        ["12334", "12334"],
        "14",
    ),
    (
        "Truyện rẽ nhánh",
        "Cảnh và vật chứng",
        "Tới cảnh kết với bằng chứng đúng",
        "Đi tìm/Trao đổi",
        ["123", "8213"],
        "3",
    ),
    (
        "Phân loại",
        "Thẻ còn lại, số theo loại",
        "Phân hết bộ thẻ đúng hai khay",
        "Đọc từ trái/Đọc từ phải",
        ["12123", "21213"],
        "3",
    ),
    (
        "Lấy nét",
        "Chỉ số mục và trang đang xem",
        "Mở mục 4 bằng bàn phím",
        "Đi vòng/Đổi hàng",
        ["3334", "134"],
        "4",
    ),
    (
        "Cân vật liệu",
        "Hai khối lượng và bì",
        "Cân bằng hai đĩa có vật",
        "Thêm quả cân/Chuyển tải",
        ["1123", "113"],
        "3",
    ),
    (
        "Đối xứng",
        "Cặp tọa độ và trục",
        "Đặt ảnh của điểm (2,1) đúng trục",
        "Qua trục dọc/Qua trục ngang",
        ["1123", "4453"],
        "3",
    ),
]
# Each cell is a separate school activity, paired with its model above.
activities = [
    [
        "Tìm đường tới bồn cây",
        "Hẹn lượt trồng rau",
        "Mượn dụng cụ làm vườn",
        "Cứu cây non sau mưa",
        "Phân rác ở sân trường",
        "Tra cứu các điểm nước",
        "Cân hạt gieo vườn",
        "In lá qua gương",
        "Trượt trên sơ đồ sân chơi",
        "Đổi ca chăm hoa",
        "Trả đồ dã ngoại",
        "Tìm lại bình nước",
        "Kiểm kê vật tái dùng",
        "Bản đồ lối thoát mô phỏng",
        "San đất vào hai chậu",
        "Vẽ cánh bướm vườn trường",
        "Qua cầu ở vườn sinh thái",
    ],
    [
        "Tìm giá truyện",
        "Đặt chỗ đọc sách ngày 21/4",
        "Mượn sách thư viện",
        "Đi tìm trang truyện bị thiếu",
        "Phân loại sách tặng",
        "Mục lục sách nói",
        "Cân vật liệu STEM",
        "Gấp trang sách đối xứng",
        "Robot trượt tới bàn thí nghiệm",
        "Đổi lượt dùng kính lúp",
        "Trả mô hình khoa học",
        "Giải mã thư của nhà sáng chế",
        "Phân loại chi tiết máy",
        "Tìm chương sách bằng phím",
        "Chia hạt cho thí nghiệm",
        "Vẽ cánh máy bay giấy",
        "Qua cầu tới gian sáng chế",
    ],
    [
        "Tới gian gói bánh Tết",
        "Hẹn làm đèn hội xuân",
        "Mượn khuôn làm bánh",
        "Tìm lại thiệp chúc Tết",
        "Chia đồ trang trí hội xuân",
        "Xem lịch sân khấu xuân",
        "Cân gạo ngày Tết",
        "In hoa trên bao lì xì",
        "Xe đèn trượt trên sa bàn",
        "Đổi lượt kể chuyện Trung thu",
        "Trả nhạc cụ hội làng",
        "Tìm người làm đèn lồng",
        "Kiểm kê vật liệu làm đèn",
        "Tìm ảnh hội làng",
        "Chia hạt làm tranh Tết",
        "Vẽ mặt nạ hội trăng",
        "Qua cầu vào phố hoa",
    ],
    [
        "Tới phòng ảnh trường xưa",
        "Đặt giờ nghe chuyện quê",
        "Mượn ảnh lớp cũ",
        "Lần theo thư cảm ơn",
        "Chia tư liệu trường xưa",
        "Tìm lời kể của thầy cô ngày 20/11",
        "Cân giấy làm thiệp tri ân",
        "In hoa trên thiệp tặng cô 20/11",
        "Trượt trên bản đồ làng cũ",
        "Đổi lượt phỏng vấn ông bà",
        "Trả đạo cụ kể chuyện quê",
        "Tìm tác giả bức ảnh lớp",
        "Xếp kỷ vật vào tủ",
        "Nghe ký ức sân trường",
        "Chia đất nặn mô hình làng",
        "Vẽ mái trường bên hồ",
        "Qua cầu tới nhà truyền thống",
    ],
    [
        "Đi tới trạm trợ giúp số",
        "Hẹn giờ dùng máy chung",
        "Mượn thiết bị lớp học",
        "Tìm nguồn tin trong lớp",
        "Phân dữ liệu trước khi đăng",
        "Bật phụ đề bằng bàn phím",
        "Cân pin mô hình robot",
        "Vẽ biểu tượng hồ sơ",
        "Con trỏ trượt trên bàn phím",
        "Đổi ca dùng máy chiếu",
        "Trả thiết bị thu âm",
        "Xử lý tin nhắn lạ",
        "Lọc tệp thư viện số",
        "Mở mục quyền riêng tư",
        "Chia tải cho robot lớp",
        "Vẽ biểu tượng trường số",
        "Qua cầu trong sa bàn số",
    ],
]


def plan():
    numbers = [250] * 3
    for t, quota in enumerate(counts):
        for l, n in enumerate(quota):
            for i in range(n):
                if t == 3 and l == 1 and i in (0, 3):
                    i = 3 - i
                numbers[l] += 1
                yield f'D1-120-{"EMH"[l]}{numbers[l]}', t, l, i % 8, i // 8, activities[
                    t
                ][i]


progress = [
    ("Ghé trạm (2,0) trước đích", "Quản lý pin, sạc tại trạm"),
    ("Sen phải nhận vé", "Vé hết hạn nếu quá giờ"),
    ("Hoàn tác một lượt trả", "Biên lai phải khớp vật vừa trả"),
    ("Đối chiếu nhân chứng", "Sai nguồn thì quay về cảnh đầu"),
    ("Sửa lượt phân nhầm", "Sai hai lần phải phục hồi lượt"),
    ("Bỏ qua mục bị khóa", "Mở hộp thoại rồi quay lại đúng mục"),
    ("Trừ bì trước khi cân", "Chặn quá tải và xử lý đĩa kẹt"),
    ("Kiểm thêm điểm thứ hai", "Phản chiếu liên tiếp qua hai trục"),
]
if __name__ == "__main__":
    out = [
        "# Thiết kế trước khi dựng Scratch",
        "",
        "|Nhóm|Mức|Họ|Hoạt động|Dữ liệu|Thao tác và đích|Ca chưa đạt|",
        "|---|---|---|---|---|---|---|",
    ]
    for code, t, l, f, v, event in plan():
        name, data, target, variants, *_ = families[f]
        out.append(
            f'|{t+1}|{labels[l]}|{name}|{code} · {event}|{data}|{variants.split("/")[v]} · {target}. {" + ".join(progress[f][:l])}|{families[f][5]} chưa đạt, R về đầu|'
        )
    (Path(__file__).parents[1] / "tht-d1-120/THIET_KE_LO2.md").write_text(
        "\n".join(out) + "\n"
    )
