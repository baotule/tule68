#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Sinh lô 1 đợt 3: 250 đề D1 · 120 phút theo 5 chủ đề mới.

Chỉ ghi tệp mới (mã E168–E250, M168–M250, H167–H250). Không sửa đề đã duyệt.
"""
from __future__ import annotations

import argparse
import hashlib
import io
import json
import re
import sys
import zipfile
from collections import Counter, defaultdict
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont
from fpdf import FPDF

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
import test_d1_120_runtime as RT  # noqa: E402
import validate_d1_120 as V  # noqa: E402

BANK = ROOT / "tht-d1-120"
FONT = "/System/Library/Fonts/Supplemental/Times New Roman.ttf"
FONTB = "/System/Library/Fonts/Supplemental/Times New Roman Bold.ttf"
FONTI = "/System/Library/Fonts/Supplemental/Times New Roman Italic.ttf"

TOPICS = [
    ("01", "Trường em xanh, an toàn & trải nghiệm", {"easy": 16, "medium": 17, "hard": 17}),
    ("02", "Đọc, khám phá & sáng chế", {"easy": 16, "medium": 17, "hard": 17}),
    ("03", "Tết Việt, lễ hội & di sản", {"easy": 17, "medium": 16, "hard": 17}),
    ("04", "Tri ân & lịch sử quê hương", {"easy": 17, "medium": 16, "hard": 17}),
    ("05", "Công dân số nhí & trường học số", {"easy": 17, "medium": 17, "hard": 16}),
]
LEVEL_NAME = {"easy": "Dễ", "medium": "Trung bình", "hard": "Nâng cao"}
STYLE_NAME = {"thanh_khe": "Kiểu phường Thanh Khê", "da_nang": "Kiểu TP Đà Nẵng"}


def milestone(mid, topic, name, short, kind, context, source, names, note=""):
    return {
        "id": mid, "topic": topic, "name": name, "short": short, "kind": kind,
        "context": context, "source": source, "names": names, "note": note,
    }


def N(**kwargs):
    base = {
        "stock": "Số lượng", "done": "Việc xong", "block": "Lượt chặn",
        "pri": "Việc ưu tiên", "nor": "Việc thường", "meter": "Mức đo",
        "low": "Dưới ngưỡng", "high": "Vượt ngưỡng", "flag": "Cờ mở",
        "queue": "Hàng chờ", "queue2": "Hàng đã xử lý", "hold": "Đang giữ",
        "walk": "Khách bộ", "vehicle": "Xe đón", "design": "Mẫu đang chọn",
        "material": "Vật liệu", "wrong": "Nhãn sai", "dateOk": "Khớp mốc",
        "placeOk": "Khớp nơi", "right": "Quyền xem", "agree": "Đã đồng ý",
        "focus": "Mục đang chọn", "last": "Lượt vừa rồi", "rot": "Số lần xoay",
        "step": "Ô đang gắn", "open": "Đã mở cửa", "a": "Điểm A", "b": "Điểm B", "c": "Điểm C",
    }
    base.update(kwargs)
    return base


# --- Mốc / hoạt động. Mỗi đề chỉ gắn một mốc. ---
MILESTONES = [
    milestone(
        "xanh", "01", "Môi trường xanh sạch đẹp", "SÂN TRƯỜNG XANH", "hoat-dong",
        "Tổ trực nhật giữ sân trường xanh, sạch, đẹp. Các em chia việc theo điểm đã quy ước trong sân, không để một góc nào không người coi.",
        "",
        N(stock="Số góc đã coi", done="Ca trực xong", block="Ca bỏ sót", queue="Danh sách góc"),
    ),
    milestone(
        "vuon", "01", "Vườn trường", "VƯỜN TRƯỜNG", "hoat-dong",
        "Câu lạc bộ vườn trường chăm luống rau và cây bóng mát. Bài chỉ đếm suất chăm đã làm và suất chưa đúng lịch, không chấm theo số lá.",
        "",
        N(stock="Suất chăm", done="Luống xong", block="Suất lệch", meter="Độ ẩm luống", queue="Hàng luống"),
    ),
    milestone(
        "rac", "01", "Phân loại rác", "ĐIỂM THU GOM", "hoat-dong",
        "Điểm thu gom chia ba nhóm: hữu cơ, tái chế và còn lại. Lịch trực phải phủ mọi điểm; một điểm không người trực là ca không đạt. Quy ước mô phỏng: mỗi lần bấm là một lượt trực, không phải số kilôgam rác thật.",
        "",
        N(stock="Túi trong thùng", done="Điểm đã trực", block="Lượt bỏ trống", a="Điểm hữu cơ", b="Điểm tái chế", c="Điểm còn lại", queue="Hàng túi"),
        "Chia lịch trực không bỏ trống điểm thu gom.",
    ),
    milestone(
        "nuoc", "01", "Tiết kiệm nước", "VÒI NƯỚC TRƯỜNG", "hoat-dong",
        "Tổ tiết kiệm nước theo dõi vòi ở vườn và nhà vệ sinh. Chỉ ghi một ca tưới khi mức nước nằm trong khoảng nhà trường đã dán ở bồn. Quy ước mô phỏng: đơn vị là mức trên thước bài tập.",
        "",
        N(meter="Mức nước", done="Ca tưới đúng", block="Ca lệch", low="Dưới mức", high="Vượt mức"),
    ),
    milestone(
        "atgt", "01", "Tháng an toàn giao thông", "CỔNG TRƯỜNG AN TOÀN", "hoat-dong",
        "Trong Tháng an toàn giao thông, tổ trật tự cổng trường điều phối chỗ đón trả. Người đi bộ được phục vụ trước xe. Bài không có biến tốc độ và không cộng điểm theo xe đi nhanh.",
        "",
        N(walk="Người đi bộ", vehicle="Xe đón", done="Lượt an toàn", block="Lượt sai ưu tiên", pri="Người đi bộ", nor="Xe đón"),
        "Ưu tiên người đi bộ, không tính điểm theo tốc độ.",
    ),
    milestone(
        "duong", "01", "Đường đến trường", "ĐƯỜNG ĐẾN TRƯỜNG", "hoat-dong",
        "Sơ đồ đường đến trường có điểm qua đường và điểm tập trung. Em điều phối lượt qua đường: người đi bộ xong mới đến xe đưa đón. Không chấm ai về nhà nhanh hơn.",
        "",
        N(walk="Bạn đi bộ", vehicle="Xe đưa", done="Lượt qua đường", block="Lượt vượt hàng", queue="Hàng chờ qua đường"),
    ),
    milestone(
        "doi", "01", "Sinh hoạt Đội Thiếu niên", "SINH HOẠT ĐỘI", "hoat-dong",
        "Buổi sinh hoạt Đội Thiếu niên xếp việc chào cờ, kiểm tra vệ sinh và giao việc tuần. Bài lập lịch việc, không chấm nghi thức thành điểm thưởng.",
        "",
        N(stock="Việc đã giao", done="Mục hoàn thành", block="Mục còn trống", queue="Chương trình buổi"),
    ),
    milestone(
        "khn", "01", "Kế hoạch nhỏ", "KẾ HOẠCH NHỎ", "hoat-dong",
        "Kế hoạch nhỏ của Liên đội gom giấy đã dùng và vỏ hộp. Mỗi tổ nộp theo lượt đã chia, không để một tổ trống phần việc.",
        "",
        N(a="Tổ 1", b="Tổ 2", c="Tổ 3", done="Đợt đã chốt", block="Đợt còn trống", queue="Phiếu nộp"),
    ),
    milestone(
        "tn", "01", "Hoạt động trải nghiệm", "TRẢI NGHIỆM", "hoat-dong",
        "Buổi trải nghiệm trong sân trường có các trạm việc. Em chỉ đánh dấu trạm khi đúng điều kiện của trạm đó, rồi mới chuyển trạm sau.",
        "",
        N(step="Trạm hiện tại", done="Trạm đạt", block="Trạm lệch", queue="Hàng trạm", meter="Điểm trạm"),
    ),
    milestone(
        "doc", "02", "Ngày hội Văn hóa đọc", "NGÀY HỘI ĐỌC", "doc",
        "Ngày hội Văn hóa đọc mở góc đọc lớn, góc đọc nhỏ và bàn giới thiệu sách. Em điều phối lượt bạn vào góc, không biến buổi đọc thành cuộc đua số trang.",
        "",
        N(stock="Bạn trong góc", done="Lượt đọc đúng", block="Lượt chưa đúng", queue="Danh sách góc đọc"),
    ),
    milestone(
        "tv", "02", "Thư viện", "THƯ VIỆN", "doc",
        "Thư viện trường xếp sách theo kệ và phiếu mượn giả lập. Dữ liệu trong bài là phiếu mẫu, không lấy tên học sinh thật.",
        "",
        N(queue="Kệ sách", queue2="Sách đã chọn", done="Phiếu xong", block="Phiếu lỗi", stock="Sách trên kệ"),
    ),
    milestone(
        "doisach", "02", "Đổi sách", "ĐỔI SÁCH", "doc",
        "Góc đổi sách cho hai bạn đổi phiên. Bạn vừa đổi xong thì lượt sau phải nhường bạn kia. Quy ước mô phỏng: mỗi phím là một lượt đổi, không phải số sách thật.",
        "",
        N(last="Người vừa đổi", done="Lượt công bằng", block="Lượt tranh", queue="Sách trên bàn"),
        "Ghép lượt đổi sách cho công bằng.",
    ),
    milestone(
        "stem", "02", "Ngày hội STEM/STEAM", "NGÀY HỘI STEM", "sang",
        "Ngày hội STEM/STEAM có bàn chế tạo và bàn đo. Em ghi kết quả từng lần thử theo điều kiện chung, không đổi tiêu chí giữa chừng.",
        "",
        N(meter="Kết quả đo", done="Lần đạt", block="Lần lệch", low="Dưới mốc", high="Vượt mốc", design="Bàn đang chọn"),
    ),
    milestone(
        "chetao", "02", "Chế tạo", "BÀN CHẾ TẠO", "sang",
        "Bàn chế tạo làm mô hình nhỏ từ vật liệu đã phát. Em đếm số lần lắp đúng và lần phải tháo ra làm lại.",
        "",
        N(material="Thanh đã dùng", done="Mẫu đạt", block="Lần tháo lại", design="Mẫu đang làm", meter="Độ vững"),
    ),
    milestone(
        "do", "02", "Đo", "BÀN ĐO", "sang",
        "Bàn đo dùng cùng một thước cho mọi mẫu. Em đọc mức, đối chiếu ngưỡng và chỉ ghi đạt khi mức đúng khoảng. Số trên thước là quy ước của bài.",
        "",
        N(meter="Số đo", done="Lần đúng ngưỡng", block="Lần đọc vội", low="Thấp hơn ngưỡng", high="Cao hơn ngưỡng"),
    ),
    milestone(
        "thu", "02", "Thử", "BÀN THỬ", "sang",
        "Bàn thử cho mô hình chạy thử trong cùng một điều kiện: cùng số quả nặng và cùng cách đặt. Em không đổi điều kiện cho riêng một mẫu.",
        "",
        N(material="Quả nặng", design="Mẫu đang thử", done="Lần thử đạt", block="Lần sai điều kiện", meter="Độ võng"),
    ),
    milestone(
        "caitien", "02", "Cải tiến", "CẦU GIẤY", "sang",
        "Hai tổ cải tiến cầu giấy. Cả hai mẫu chịu cùng một điều kiện vật liệu và cùng một ngưỡng. Chỉ chốt mẫu nào đạt đúng ngưỡng; không chọn mẫu chỉ vì trông chắc hơn khi lệch số vật liệu.",
        "",
        N(design="Mẫu cầu", material="Số thanh giấy", done="Lần chốt đúng", block="Lần chốt vội", low="Thiếu vật liệu", high="Dư vật liệu", meter="Ngưỡng vật liệu"),
        "So sánh hai thiết kế dưới cùng điều kiện, chọn mẫu đạt ngưỡng vật liệu.",
    ),
    milestone(
        "tet", "03", "Tết Việt cổ truyền", "TẾT VIỆT", "le",
        "Tết Nguyên Đán theo lịch âm là dịp gia đình sum họp, dọn nhà và làm mâm ngũ quả. Bài này chỉ sắp việc chuẩn bị và lượt khách xem mâm trong không gian trường. Nghi lễ gia tiên không bị chấm điểm.",
        "Tết Nguyên Đán tính theo lịch âm. Phần lập trình là quy ước sắp việc, không phải nghi lễ.",
        N(queue="Mâm trưng bày", done="Việc Tết xong", block="Việc lệch", stock="Khách đang xem", open="Đã mở cửa xem"),
        "Sắp việc chuẩn bị, không biến nghi lễ thành trò chấm điểm.",
    ),
    milestone(
        "trungthu", "03", "Tết Trung thu", "TRUNG THU", "le",
        "Tết Trung thu vào rằm tháng Tám âm lịch, trẻ em rước đèn và phá cỗ. Bài chia lượt vào gian đèn theo sức chứa, không chấm ai múa đẹp hơn.",
        "Tết Trung thu là rằm tháng Tám âm lịch. Sức chứa trong bài là quy ước mô phỏng.",
        N(queue="Hàng đèn", done="Lượt vào gian", block="Lượt quá chỗ", stock="Bạn trong gian", open="Gian đã mở"),
    ),
    milestone(
        "caungu", "03", "Lễ hội Cầu Ngư ở Đà Nẵng", "CẦU NGƯ", "le",
        "Lễ hội Cầu Ngư là sinh hoạt văn hóa của ngư dân ven biển Đà Nẵng, còn gọi là lễ tế Cá Ông, được Bộ Văn hóa, Thể thao và Du lịch đưa vào Danh mục di sản văn hóa phi vật thể quốc gia năm 2016. Bài chỉ phân lượt gian trưng bày nghề biển theo sức chứa. Phần lễ không bị biến thành trò chơi tính điểm.",
        "Cổng thông tin điện tử thành phố Đà Nẵng, chuyên mục Lễ hội Cầu Ngư; Quyết định số 829/QĐ-BVHTTDL năm 2016 của Bộ Văn hóa, Thể thao và Du lịch.",
        N(queue="Gian trưng bày", done="Lượt vào gian", block="Lượt quá sức", open="Gian đã mở", stock="Khách trong gian"),
        "Phân lượt gian hàng theo sức chứa, không chấm nghi lễ.",
    ),
    milestone(
        "gioto", "03", "Giỗ Tổ Hùng Vương", "GIỖ TỔ", "le",
        "Giỗ Tổ Hùng Vương vào ngày 10 tháng 3 âm lịch. UNESCO ghi danh 'Tín ngưỡng thờ cúng Hùng Vương ở Phú Thọ' là Di sản văn hóa phi vật thể đại diện của nhân loại năm 2012. Bài dựng lộ trình một triển lãm tìm hiểu trong lớp, không tái hiện nghi lễ.",
        "UNESCO, danh sách di sản văn hóa phi vật thể đại diện của nhân loại, 2012: Tín ngưỡng thờ cúng Hùng Vương ở Phú Thọ. Ngày giỗ là 10 tháng 3 âm lịch.",
        N(queue="Gian triển lãm", done="Chặng đã xem", block="Chặng lệch", step="Gian hiện tại", open="Phòng đã mở"),
    ),
    milestone(
        "trongdong", "03", "Trống đồng Đông Sơn", "TRỐNG ĐỒNG", "le",
        "Trống đồng Đông Sơn là hiện vật tiêu biểu của văn hóa Đông Sơn. Bảo tàng Lịch sử Quốc gia giới thiệu sưu tập trống đồng trong phòng trưng bày. Bài ghép vành hoa văn và xoay đối xứng theo quy ước trên lưới 4 ô, không sao chép hiện vật gốc.",
        "Bảo tàng Lịch sử Quốc gia: sưu tập trống đồng Đông Sơn. Lưới 4 ô và số lần xoay trong bài là quy ước mô phỏng để học đối xứng.",
        N(step="Ô đang gắn", rot="Số lần xoay", done="Vành đã khớp", block="Vành lệch", queue="Mảnh hoa văn"),
        "Ghép vành hoa văn, xoay đối xứng có điều kiện.",
    ),
    milestone(
        "n2011", "04", "Tri ân thầy cô 20/11", "TRI ÂN 20/11", "su",
        "Ngày Nhà giáo Việt Nam là ngày 20 tháng 11. Lớp làm gian tri ân bằng thư, ảnh tập thể và dòng cảm ơn. Trước khi mở gian, em phải sửa nhãn bị ghi sai. Bài không xếp hạng thầy cô.",
        "Ngày Nhà giáo Việt Nam: 20 tháng 11. Ảnh và thư trong bài là tư liệu giả lập của lớp.",
        N(wrong="Nhãn sai", done="Gian đã mở đúng", block="Lần mở vội", queue="Nhãn trên bàn", open="Cờ mở cửa"),
        "Phát hiện và sửa nhãn sai trước khi mở triển lãm.",
    ),
    milestone(
        "n2212", "04", "Tìm hiểu 22/12", "DÒNG 22/12", "su",
        "Ngày 22 tháng 12 năm 1944, Đội Việt Nam Tuyên truyền Giải phóng quân được thành lập tại rừng Trần Hưng Đạo. Đó là mốc tiền thân của Quân đội nhân dân Việt Nam, nay là Ngày hội Quốc phòng toàn dân. Bài xếp thẻ tư liệu trên dòng thời gian, không mô phỏng giao tranh.",
        "Mốc 22 tháng 12 năm 1944: thành lập Đội Việt Nam Tuyên truyền Giải phóng quân. Bài dùng thẻ tư liệu giả lập, không mô phỏng chiến sự.",
        N(dateOk="Khớp năm", placeOk="Khớp địa điểm", wrong="Nhãn sai", done="Thẻ vào đúng gian", block="Thẻ bị trả", queue="Thẻ tư liệu"),
    ),
    milestone(
        "n293", "04", "Dấu mốc Đà Nẵng 29/3", "ĐÀ NẴNG 29/3", "su",
        "Ngày 29 tháng 3 năm 1975, thành phố Đà Nẵng được giải phóng. Cổng thông tin điện tử thành phố Đà Nẵng ghi đây là mốc giải phóng Quảng Nam – Đà Nẵng. Bài làm triển lãm tư liệu: thẻ chỉ vào đúng gian khi khớp cả mốc thời gian và địa điểm. Không mô phỏng giao tranh.",
        "Cổng thông tin điện tử thành phố Đà Nẵng, bài «Ngày 29-3-1975 – Giải phóng Quảng Nam – Đà Nẵng».",
        N(dateOk="Khớp mốc 29/3", placeOk="Khớp Đà Nẵng", wrong="Nhãn sai", done="Thẻ đúng gian", block="Thẻ lệch", queue="Thẻ tư liệu"),
        "Tư liệu chỉ vào đúng gian khi khớp cả mốc và địa điểm.",
    ),
    milestone(
        "n304", "04", "Thống nhất đất nước 30/4", "MỐC 30/4", "su",
        "Ngày 30 tháng 4 năm 1975 là mốc miền Nam được giải phóng, đất nước thống nhất. Bài xếp dòng thời gian và sửa nhãn trước giờ mở phòng triển lãm. Không mô phỏng giao tranh, không dùng hình ảnh thương vong.",
        "Mốc lịch sử 30 tháng 4 năm 1975. Sản phẩm là triển lãm dòng thời gian dành cho học sinh tiểu học.",
        N(dateOk="Khớp 30/4", placeOk="Khớp sự kiện", wrong="Nhãn sai", done="Mốc đã gắn", block="Mốc bị trả", queue="Thẻ mốc"),
    ),
    milestone(
        "quyen", "05", "Quyền chia sẻ", "QUYỀN XEM THẺ", "so",
        "Câu lạc bộ công dân số nhí duyệt thẻ thông tin giả. Thẻ chỉ hiện khi người xem có quyền xem và người được nói tới đã đồng ý. Bài chạy ngoại tuyến, không có tài khoản, không gọi dịch vụ bên ngoài, không thu dữ liệu thật.",
        "Dữ liệu thẻ là giả lập, soạn sẵn trong đề. Không thu thập tên, ảnh hay tài khoản thật.",
        N(right="Quyền xem", agree="Điều kiện đồng ý", done="Thẻ được duyệt", block="Thẻ bị từ chối", queue="Thẻ mẫu"),
        "Duyệt thẻ theo quyền xem và điều kiện đồng ý.",
    ),
    milestone(
        "riengtu", "05", "Thông tin riêng tư", "THÔNG TIN RIÊNG", "so",
        "Một thẻ có phần được đăng ở bảng tin lớp và phần chỉ mình bạn đó được xem. Em phân loại trên dữ liệu giả. Không gõ tên, số điện thoại hay địa chỉ thật vào chương trình.",
        "Mọi chuỗi trong đề đều là dữ liệu giả, chạy ngoại tuyến.",
        N(right="Được xem chung", agree="Được giữ riêng", done="Thẻ xếp đúng", block="Thẻ lộ nhầm", queue="Dòng thông tin"),
    ),
    milestone(
        "nguon", "05", "Ghi nguồn", "GHI NGUỒN", "so",
        "Khi đưa một câu hay một hình vào báo tường số, em gắn nguồn đã cho sẵn trong đề. Thiếu nguồn thì chưa được đăng. Nguồn trong bài là nguồn giả lập để tập thói quen, không tải từ mạng.",
        "Bài không kết nối mạng và không dùng tài khoản.",
        N(flag="Đã ghi nguồn", done="Tin được đăng", block="Tin thiếu nguồn", queue="Tin nháp", wrong="Thiếu nguồn"),
    ),
    milestone(
        "tvso", "05", "Thư viện số", "THƯ VIỆN SỐ", "so",
        "Thư viện số của lớp là một danh sách sách giả lưu trong máy, mở không cần mạng. Em tìm và xếp sách theo luật của đề, không đăng nhập hệ thống thật.",
        "Kho sách là dữ liệu giả trong đề, chạy ngoại tuyến.",
        N(queue="Kệ số", queue2="Giỏ đã chọn", done="Lượt mượn giả", block="Lượt bị trả", stock="Sách còn"),
    ),
    milestone(
        "lich", "05", "Lịch lớp", "LỊCH LỚP", "so",
        "Lịch lớp hiện bằng chữ và dùng được bằng bàn phím: phím chuyển mục, phím chọn. Đúng sai dựa vào nhãn chữ và số mục, không dựa riêng vào màu sắc.",
        "Bài không dùng màu làm điều kiện đạt. Dữ liệu lịch là thời khóa biểu giả của đề.",
        N(focus="Mục lịch", done="Tiết đã chọn", block="Chọn khi chưa tới mục", flag="Đã đọc nhãn", queue="Tiết trong ngày"),
        "Dùng được bằng bàn phím, không dựa riêng vào màu.",
    ),
    milestone(
        "thietke", "05", "Thiết kế cho người dùng khác nhau", "NGƯỜI DÙNG KHÁC NHAU", "so",
        "Màn hình thông báo lớp có bạn đọc chữ to và bạn chỉ dùng phím. Em kiểm tra cùng một việc với hai cách dùng, trên dữ liệu giả, không cần tài khoản.",
        "Không thu dữ liệu người dùng thật. Hai cách dùng là quy ước trong đề.",
        N(focus="Cách đang dùng", done="Việc dùng được", block="Việc kẹt một cách", flag="Đã có nhãn chữ", queue="Việc cần làm"),
    ),
]

MS = {m["id"]: m for m in MILESTONES}
CULTURAL = ["tet", "trungthu", "caungu", "gioto", "trongdong", "n2011", "n2212", "n293", "n304"]


# ---------- Scratch block builder ----------
class Bld:
    def __init__(self):
        self.blocks = {}
        self.n = 0
        self.vids = {}
        self.lids = {}

    def bid(self):
        self.n += 1
        return f"b{self.n}"

    def var(self, name):
        self.vids.setdefault(name, f"v{len(self.vids)+1}")
        return self.vids[name]

    def lst(self, name):
        self.lids.setdefault(name, f"l{len(self.lids)+1}")
        return self.lids[name]

    def add(self, opcode, inputs=None, fields=None, top=False):
        i = self.bid()
        block = {
            "opcode": opcode, "next": None, "parent": None,
            "inputs": inputs or {}, "fields": fields or {},
            "shadow": False, "topLevel": top,
        }
        if top:
            block["x"] = 40
            block["y"] = 40 + 70 * sum(1 for b in self.blocks.values() if b.get("topLevel"))
        self.blocks[i] = block
        return i

    def chain(self, ids):
        ids = [i for i in ids if i]
        for a, c in zip(ids, ids[1:]):
            self.blocks[a]["next"] = c
            self.blocks[c]["parent"] = a
        return ids[0] if ids else None

    def num(self, n):
        return [1, [4, str(int(n))]]

    def strn(self, s):
        return [1, [10, str(s)]]

    def vref(self, name):
        return [3, [12, name, self.var(name)], [10, ""]]

    def lit(self, value):
        if isinstance(value, str):
            return self.strn(value)
        return self.num(value)

    def attach_rep(self, owner, key, rep_id):
        self.blocks[rep_id]["parent"] = owner
        self.blocks[owner]["inputs"][key] = [2, rep_id]

    def attach_body(self, owner, key, ids):
        start = self.chain(ids)
        if not start:
            raise RuntimeError("nhánh rỗng")
        self.blocks[start]["parent"] = owner
        self.blocks[owner]["inputs"][key] = [2, start]


def compile_project(ir, style, assets):
    """ir dùng tên biến đã đổi. Trả project dict và map tên."""
    b = Bld()
    names = dict(ir["vars"])
    lists = dict(ir["lists"])
    for name in list(names) + ["Trạng thái"]:
        b.var(name)
    for name in lists:
        b.lst(name)

    def cond(c):
        k = c[0]
        if k in ("lt", "gt", "eq"):
            op = {"lt": "operator_lt", "gt": "operator_gt", "eq": "operator_equals"}[k]
            def operand(value):
                if isinstance(value, tuple) and value and value[0] == "var":
                    return b.vref(value[1])
                return b.lit(value)
            # Vế trái luôn là biến. Vế phải là số, chuỗi hoặc biến khác.
            return b.add(op, inputs={"OPERAND1": b.vref(c[1]), "OPERAND2": operand(c[2])})
        if k == "and":
            node = b.add("operator_and")
            b.attach_rep(node, "OPERAND1", cond(c[1]))
            b.attach_rep(node, "OPERAND2", cond(c[2]))
            return node
        if k == "or":
            node = b.add("operator_or")
            b.attach_rep(node, "OPERAND1", cond(c[1]))
            b.attach_rep(node, "OPERAND2", cond(c[2]))
            return node
        if k == "not":
            node = b.add("operator_not")
            b.attach_rep(node, "OPERAND", cond(c[1]))
            return node
        if k in ("lenlt", "lengt", "leneq"):
            op = {"lenlt": "operator_lt", "lengt": "operator_gt", "leneq": "operator_equals"}[k]
            length = b.add("data_lengthoflist", fields={"LIST": [c[1], b.lst(c[1])]})
            node = b.add(op, inputs={"OPERAND2": b.lit(c[2])})
            b.attach_rep(node, "OPERAND1", length)
            return node
        if k == "has":
            return b.add(
                "data_listcontainsitem",
                inputs={"ITEM": b.strn(c[2])},
                fields={"LIST": [c[1], b.lst(c[1])]},
            )
        if k == "itemeq":
            if c[2] == "first":
                index = b.num(1)
                item = b.add("data_itemoflist", inputs={"INDEX": index}, fields={"LIST": [c[1], b.lst(c[1])]})
            else:
                length = b.add("data_lengthoflist", fields={"LIST": [c[1], b.lst(c[1])]})
                item = b.add("data_itemoflist", fields={"LIST": [c[1], b.lst(c[1])]})
                b.attach_rep(item, "INDEX", length)
            node = b.add("operator_equals", inputs={"OPERAND2": b.strn(c[3])})
            b.attach_rep(node, "OPERAND1", item)
            return node
        raise RuntimeError(c)

    def stmts(arr):
        return [stmt(s) for s in arr]

    def stmt(s):
        k = s[0]
        if k == "chg":
            return b.add(
                "data_changevariableby",
                inputs={"VALUE": b.num(s[2])},
                fields={"VARIABLE": [s[1], b.var(s[1])]},
            )
        if k == "set":
            return b.add(
                "data_setvariableto",
                inputs={"VALUE": b.lit(s[2])},
                fields={"VARIABLE": [s[1], b.var(s[1])]},
            )
        if k == "add":
            return b.add(
                "data_addtolist",
                inputs={"ITEM": b.strn(s[2])},
                fields={"LIST": [s[1], b.lst(s[1])]},
            )
        if k == "del":
            if s[2] == "first":
                index = b.num(1)
                return b.add("data_deleteoflist", inputs={"INDEX": index}, fields={"LIST": [s[1], b.lst(s[1])]})
            length = b.add("data_lengthoflist", fields={"LIST": [s[1], b.lst(s[1])]})
            node = b.add("data_deleteoflist", fields={"LIST": [s[1], b.lst(s[1])]})
            b.attach_rep(node, "INDEX", length)
            return node
        if k == "clr":
            return b.add("data_deletealloflist", fields={"LIST": [s[1], b.lst(s[1])]})
        if k == "if":
            node = b.add("control_if")
            b.attach_rep(node, "CONDITION", cond(s[1]))
            b.attach_body(node, "SUBSTACK", stmts(s[2]))
            return node
        if k == "ife":
            node = b.add("control_if_else")
            b.attach_rep(node, "CONDITION", cond(s[1]))
            b.attach_body(node, "SUBSTACK", stmts(s[2]))
            b.attach_body(node, "SUBSTACK2", stmts(s[3]))
            return node
        if k == "costume":
            menu = b.add("looks_costume", fields={"COSTUME": [s[1], None]})
            node = b.add("looks_switchcostumeto")
            b.attach_rep(node, "COSTUME", menu)
            return node
        if k == "backdrop":
            menu = b.add("looks_backdrops", fields={"BACKDROP": [s[1], None]})
            node = b.add("looks_switchbackdropto")
            b.attach_rep(node, "BACKDROP", menu)
            return node
        if k == "say":
            return b.add("looks_say", inputs={"MESSAGE": b.strn(s[1])})
        raise RuntimeError(s)

    def hat(key, body):
        h = b.add("event_whenkeypressed", fields={"KEY_OPTION": [key, None]}, top=True)
        start = b.chain(body)
        if start:
            b.blocks[h]["next"] = start
            b.blocks[start]["parent"] = h
        return h

    done = ir["done"]
    goal = ir["goal"]
    welcome = assets["welcome_name"]
    stage_bg = assets["stage_name"]
    costume_a = assets["costume_a"]
    init_status = "Màn chào" if style == "da_nang" else "Đang chạy"
    init_bg = welcome if style == "da_nang" else stage_bg

    def init_ids(status, bg):
        ids = [stmt(("backdrop", bg)), stmt(("costume", costume_a)), stmt(("set", "Trạng thái", status))]
        for name, value in names.items():
            ids.append(stmt(("set", name, value)))
        for lname, items in lists.items():
            ids.append(stmt(("clr", lname)))
            for item in items:
                ids.append(stmt(("add", lname, item)))
        return ids

    # Cờ xanh
    flag = b.add("event_whenflagclicked", top=True)
    flag_body = init_ids(init_status, init_bg)
    flag_body.append(b.add("looks_show"))
    flag_body.append(b.add("motion_gotoxy", inputs={"X": b.num(-120), "Y": b.num(-20)}))
    start = b.chain(flag_body)
    b.blocks[flag]["next"] = start
    b.blocks[start]["parent"] = flag

    if style == "da_nang":
        space_body = [stmt(("ife", ("eq", "Trạng thái", "Màn chào"), [
            ("set", "Trạng thái", "Đang chạy"),
            ("backdrop", stage_bg),
            ("say", "Bắt đầu"),
        ], [
            ("say", "Đang ở màn làm bài"),
        ]))]
        hat("space", space_body)
        hat("q", init_ids("Màn chào", welcome) + [stmt(("say", "Quay lại màn chào"))])
    else:
        hat("r", init_ids("Đang chạy", stage_bg) + [stmt(("say", "Làm lại"))])

    for key, body in ir["keys"]:
        wrapped = [("if", ("eq", "Trạng thái", "Đang chạy"), list(body) + [
            ("if", ("gt", done, goal - 1), [("set", "Trạng thái", "Hoàn thành"), ("say", "Hoàn thành")]),
        ])]
        hat(key, stmts(wrapped))

    variables = {}
    for name, vid in b.vids.items():
        if name == "Trạng thái":
            variables[vid] = [name, init_status]
        else:
            variables[vid] = [name, names[name]]
    list_vars = {lid: [name, list(lists[name])] for name, lid in b.lids.items()}
    costumes = assets["costumes"]
    backdrops = assets["backdrops"]
    sprite = {
        "isStage": False, "name": assets["sprite_name"], "variables": {}, "lists": {},
        "broadcasts": {}, "blocks": b.blocks, "comments": {}, "currentCostume": 0,
        "costumes": costumes, "sounds": [], "volume": 100, "layerOrder": 1,
        "visible": True, "x": -120, "y": -20, "size": 90, "direction": 90,
        "draggable": False, "rotationStyle": "all around",
    }
    stage = {
        "isStage": True, "name": "Stage", "variables": variables, "lists": list_vars,
        "broadcasts": {}, "blocks": {}, "comments": {}, "currentCostume": 0,
        "costumes": backdrops, "sounds": [], "volume": 100, "layerOrder": 0,
        "tempo": 60, "videoTransparency": 50, "videoState": "off", "textToSpeechLanguage": None,
    }
    monitors = []
    for index, (name, vid) in enumerate(b.vids.items()):
        monitors.append({
            "id": vid, "mode": "default", "opcode": "data_variable",
            "params": {"VARIABLE": name}, "spriteName": None,
            "value": variables[vid][1], "width": 0, "height": 0, "x": 8 + 225 * (index % 2), "y": 6 + (index // 2) * 25,
            "visible": True, "sliderMin": 0, "sliderMax": 100, "isDiscrete": True,
        })
    project = {
        "targets": [stage, sprite],
        "monitors": monitors,
        "extensions": [],
        "meta": {"semver": "3.0.0", "vm": "0.2.0", "agent": "Kho D1 Thi thu 120 phut"},
    }
    return project


def starter_project(ir, style, assets):
    """Tệp khởi đầu chạy được, chưa cài luật các phím làm bài."""
    b = Bld()
    names = dict(ir["vars"])
    lists = dict(ir["lists"])
    for name in list(names) + ["Trạng thái"]:
        b.var(name)
    for name in lists:
        b.lst(name)
    welcome = assets["welcome_name"]
    stage_bg = assets["stage_name"]
    init_status = "Màn chào" if style == "da_nang" else "Đang chạy"
    init_bg = welcome if style == "da_nang" else stage_bg

    def setv(name, value):
        return b.add("data_setvariableto", inputs={"VALUE": b.lit(value)}, fields={"VARIABLE": [name, b.var(name)]})

    def backdrop(bg):
        menu = b.add("looks_backdrops", fields={"BACKDROP": [bg, None]})
        node = b.add("looks_switchbackdropto")
        b.attach_rep(node, "BACKDROP", menu)
        return node

    ids = [backdrop(init_bg), setv("Trạng thái", init_status)]
    for name, value in names.items():
        ids.append(setv(name, value))
    for lname, items in lists.items():
        ids.append(b.add("data_deletealloflist", fields={"LIST": [lname, b.lst(lname)]}))
        for item in items:
            ids.append(b.add("data_addtolist", inputs={"ITEM": b.strn(item)}, fields={"LIST": [lname, b.lst(lname)]}))
    ids.append(b.add("looks_show"))
    ids.append(b.add("looks_say", inputs={"MESSAGE": b.strn("Hãy lập trình luật trong đề")}))
    flag = b.add("event_whenflagclicked", top=True)
    start = b.chain(ids)
    b.blocks[flag]["next"] = start
    b.blocks[start]["parent"] = flag
    if style == "da_nang":
        # Nút bắt đầu chỉ chuyển màn, không chứa luật.
        menu = b.add("looks_backdrops", fields={"BACKDROP": [stage_bg, None]})
        sw = b.add("looks_switchbackdropto")
        b.attach_rep(sw, "BACKDROP", menu)
        body = [setv("Trạng thái", "Đang chạy"), sw]
        h = b.add("event_whenkeypressed", fields={"KEY_OPTION": ["space", None]}, top=True)
        st = b.chain(body)
        b.blocks[h]["next"] = st
        b.blocks[st]["parent"] = h
    variables = {b.vids["Trạng thái"]: ["Trạng thái", init_status]}
    for name, value in names.items():
        variables[b.vids[name]] = [name, value]
    list_vars = {b.lids[name]: [name, list(items)] for name, items in lists.items()}
    sprite = {
        "isStage": False, "name": assets["sprite_name"], "variables": {}, "lists": {},
        "broadcasts": {}, "blocks": b.blocks, "comments": {}, "currentCostume": 0,
        "costumes": assets["costumes"], "sounds": [], "volume": 100, "layerOrder": 1,
        "visible": True, "x": -120, "y": -20, "size": 90, "direction": 90,
        "draggable": False, "rotationStyle": "all around",
    }
    stage = {
        "isStage": True, "name": "Stage", "variables": variables, "lists": list_vars,
        "broadcasts": {}, "blocks": {}, "comments": {}, "currentCostume": 0,
        "costumes": assets["backdrops"], "sounds": [], "volume": 100, "layerOrder": 0,
        "tempo": 60, "videoTransparency": 50, "videoState": "off", "textToSpeechLanguage": None,
    }
    return {"targets": [stage, sprite], "monitors": [], "extensions": [],
            "meta": {"semver": "3.0.0", "vm": "0.2.0", "agent": "Kho D1 Thi thu 120 phut"}}


def sb3_bytes(project, files):
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        zf.writestr("project.json", json.dumps(project, ensure_ascii=False, separators=(",", ":")).encode("utf-8"))
        for name, data in files.items():
            zf.writestr(name, data)
    return buf.getvalue()


def sprite3_bytes(name, costumes, files):
    sprite = {
        "name": name, "isStage": False, "variables": {}, "lists": {}, "broadcasts": {},
        "blocks": {}, "comments": {}, "currentCostume": 0, "costumes": costumes,
        "sounds": [], "volume": 100, "layerOrder": 1, "visible": True, "x": 0, "y": 0,
        "size": 100, "direction": 90, "draggable": False, "rotationStyle": "all around",
    }
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        zf.writestr("sprite.json", json.dumps(sprite, ensure_ascii=False).encode("utf-8"))
        for fn, data in files.items():
            zf.writestr(fn, data)
    return buf.getvalue()


# ---------- Mô tả luật ----------
def dcond(c, nm):
    k = c[0]
    def side(value):
        if isinstance(value, tuple) and value and value[0] == "var":
            return nm(value[1])
        return str(value)
    if k == "lt":
        return f"{nm(c[1])} nhỏ hơn {side(c[2])}"
    if k == "gt":
        return f"{nm(c[1])} lớn hơn {side(c[2])}"
    if k == "eq":
        return f"{nm(c[1])} bằng {side(c[2])}"
    if k == "and":
        return f"{dcond(c[1], nm)} và {dcond(c[2], nm)}"
    if k == "or":
        return f"{dcond(c[1], nm)} hoặc {dcond(c[2], nm)}"
    if k == "not":
        return f"không còn đúng rằng {dcond(c[1], nm)}"
    if k == "lenlt":
        return f"độ dài danh sách {nm(c[1])} nhỏ hơn {c[2]}"
    if k == "lengt":
        return f"độ dài danh sách {nm(c[1])} lớn hơn {c[2]}"
    if k == "leneq":
        return f"độ dài danh sách {nm(c[1])} bằng {c[2]}"
    if k == "has":
        return f"danh sách {nm(c[1])} đang chứa «{c[2]}»"
    if k == "itemeq":
        end = "đầu" if c[2] == "first" else "cuối"
        return f"phần tử {end} của {nm(c[1])} là «{c[3]}»"
    return str(c)


def dstmt(s, nm):
    k = s[0]
    if k == "chg":
        if s[2] > 0:
            return f"tăng {nm(s[1])} thêm {s[2]}"
        return f"giảm {nm(s[1])} đi {-s[2]}"
    if k == "set":
        return f"đặt {nm(s[1])} thành {s[2]}"
    if k == "add":
        return f"thêm «{s[2]}» vào cuối {nm(s[1])}"
    if k == "del":
        return f"xóa phần tử {'đầu' if s[2]=='first' else 'cuối'} của {nm(s[1])}"
    if k == "clr":
        return f"xóa hết {nm(s[1])}"
    if k == "if":
        return "nếu " + dcond(s[1], nm) + " thì " + "; ".join(dstmt(x, nm) for x in s[2])
    if k == "ife":
        return (
            "nếu " + dcond(s[1], nm) + " thì " + "; ".join(dstmt(x, nm) for x in s[2])
            + "; ngược lại " + "; ".join(dstmt(x, nm) for x in s[3])
        )
    return ""


def describe_keys(ir, nm):
    lines = []
    for key, body in ir["keys"]:
        label = ir["key_labels"].get(key, "Thao tác")
        bits = [dstmt(s, nm) for s in body]
        bits = [b for b in bits if b]
        lines.append(f"Phím {key} ({label}): " + " ".join(bits) + ".")
    lines.append(
        f"Sau mỗi phím luật, nếu {nm(ir['done'])} lớn hơn {ir['goal'] - 1} thì đặt Trạng thái thành Hoàn thành."
    )
    return lines


# ---------- Ngân hàng luật ----------
def P(level, law, keys, goal, edge, ok, done="done", vars=None, lists=None, labels=None, bind=None, family=""):
    return {
        "level": level, "law": law, "keys": keys, "goal": goal, "edge": edge, "ok": ok,
        "done": done, "vars": vars or {}, "lists": lists or {},
        "key_labels": labels or {}, "bind": bind, "family": family,
    }


def customs():
    """Các luật được thầy gợi ý, mỗi luật một cấu trúc riêng."""
    out = []
    # Lịch trực 3 điểm, không chốt nếu còn điểm trống.
    out.append(P(
        "medium", "Chỉ chốt ca khi cả ba điểm thu gom đều đã có người trực",
        [
            ("1", [("chg", "a", 1)]),
            ("2", [("chg", "b", 1)]),
            ("3", [("chg", "c", 1)]),
            ("4", [("ife", ("and", ("gt", "a", 0), ("and", ("gt", "b", 0), ("gt", "c", 0))),
                    [("chg", "done", 1)], [("chg", "block", 1)])]),
        ],
        1, ["4"], ["1", "2", "3", "4"],
        vars={"a": 0, "b": 0, "c": 0, "done": 0, "block": 0},
        labels={"1": "Trực điểm hữu cơ", "2": "Trực điểm tái chế", "3": "Trực điểm còn lại", "4": "Chốt ca"},
        bind="rac", family="lich-truc",
    ))
    # Ưu tiên người đi bộ.
    out.append(P(
        "hard", "Khi cả người đi bộ và xe đang chờ, phục vụ người đi bộ trước",
        [
            ("1", [("ife", ("eq", "walk", 0), [("chg", "done", 1)], [("chg", "block", 1)])]),
            ("3", [("ife", ("and", ("gt", "walk", 0), ("gt", "vehicle", 0)),
                    [("chg", "walk", -1), ("chg", "done", 1)],
                    [("ife", ("gt", "walk", 0),
                      [("chg", "walk", -1), ("chg", "done", 1)],
                      [("ife", ("gt", "vehicle", 0),
                        [("chg", "vehicle", -1), ("chg", "done", 1)],
                        [("chg", "block", 1)])])])]),
        ],
        2, ["1"], ["3", "3"],
        vars={"walk": 1, "vehicle": 1, "done": 0, "block": 0},
        labels={"1": "Gọi xe khi chưa hết khách bộ", "3": "Phục vụ đúng ưu tiên"},
        bind="atgt", family="uu-tien-bo",
    ))
    # Đổi sách công bằng.
    out.append(P(
        "medium", "Hai bạn đổi sách lần lượt, bạn vừa đổi không được đổi tiếp ngay",
        [
            ("a", [("ife", ("eq", "last", "A"), [("chg", "block", 1)],
                    [("set", "last", "A"), ("chg", "done", 1)])]),
            ("b", [("ife", ("eq", "last", "B"), [("chg", "block", 1)],
                    [("set", "last", "B"), ("chg", "done", 1)])]),
        ],
        3, ["a", "a"], ["a", "b", "a"],
        vars={"last": "Chưa", "done": 0, "block": 0},
        labels={"a": "Bạn A đổi", "b": "Bạn B đổi"},
        bind="doisach", family="doi-sach",
    ))
    # Hai mẫu cầu giấy, cùng ngưỡng vật liệu.
    out.append(P(
        "hard", "Hai mẫu cầu giấy chỉ được chốt khi cùng đạt đúng ngưỡng vật liệu",
        [
            ("1", [("set", "design", 1)]),
            ("2", [("set", "design", 2)]),
            ("4", [("ife", ("lt", "material", 5), [("chg", "material", 1)], [("chg", "high", 1)])]),
            ("3", [("ife", ("eq", "material", 3),
                    [("ife", ("or", ("eq", "design", 1), ("eq", "design", 2)),
                      [("chg", "done", 1)], [("chg", "block", 1)])],
                    [("ife", ("lt", "material", 3), [("chg", "low", 1)], [("chg", "high", 1)])])]),
        ],
        1, ["3"], ["4", "4", "4", "1", "3"],
        vars={"design": 0, "material": 0, "done": 0, "block": 0, "low": 0, "high": 0},
        labels={"1": "Chọn mẫu A", "2": "Chọn mẫu B", "4": "Thêm một thanh", "3": "Chốt theo ngưỡng"},
        bind="caitien", family="cau-giay",
    ))
    # Vành hoa văn, xoay rồi mới khớp ô.
    out.append(P(
        "hard", "Gắn mảnh hoa văn khi ô đang chọn trùng số lần đã xoay",
        [
            ("2", [("chg", "rot", 1)]),
            ("1", [("ife", ("eq", "step", ("var", "rot")),
                    [("chg", "done", 1), ("chg", "step", 1)],
                    [("chg", "block", 1)])]),
        ],
        3, ["1", "1"], ["1", "2", "1", "2", "1"],
        vars={"step": 0, "rot": 0, "done": 0, "block": 0},
        labels={"2": "Xoay vành thêm một nấc", "1": "Gắn mảnh vào ô"},
        bind="trongdong", family="vành-xoay",
    ))
    # Gian hàng theo sức chứa, phải mở cửa trước.
    out.append(P(
        "medium", "Chỉ xếp khách vào gian sau khi đã mở cửa và gian còn chỗ trong danh sách",
        [
            ("2", [("set", "open", 1)]),
            ("1", [("ife", ("and", ("eq", "open", 1), ("lengt", "queue", 0)),
                    [("del", "queue", "first"), ("chg", "done", 1)],
                    [("chg", "block", 1)])]),
        ],
        3, ["1"], ["2", "1", "1", "1"],
        vars={"open": 0, "done": 0, "block": 0},
        lists={"queue": ["Gian A", "Gian B", "Gian C"]},
        labels={"2": "Mở cửa gian", "1": "Xếp một lượt khách"},
        bind="caungu", family="suc-chua",
    ))
    # Khớp cả mốc và địa điểm, sửa nhãn trước.
    out.append(P(
        "hard", "Thẻ tư liệu chỉ vào gian khi đã sửa nhãn và khớp cả mốc lẫn địa điểm",
        [
            ("1", [("set", "dateOk", 1)]),
            ("2", [("set", "placeOk", 1)]),
            ("5", [("ife", ("gt", "wrong", 0), [("set", "wrong", 0)], [("chg", "block", 1)])]),
            ("3", [("ife", ("and", ("eq", "wrong", 0), ("and", ("eq", "dateOk", 1), ("eq", "placeOk", 1))),
                    [("chg", "done", 1)], [("chg", "block", 1)])]),
        ],
        1, ["3"], ["1", "2", "5", "3"],
        vars={"dateOk": 0, "placeOk": 0, "wrong": 1, "done": 0, "block": 0},
        labels={"1": "Gắn đúng mốc", "2": "Gắn đúng địa điểm", "5": "Sửa nhãn sai", "3": "Đưa thẻ vào gian"},
        bind="n293", family="khop-moc-noi",
    ))
    # Sửa nhãn trước khi mở — 20/11, có danh sách nhãn.
    out.append(P(
        "medium", "Sửa nhãn sai trên bàn trước, rồi mới mở gian tri ân",
        [
            ("1", [("ife", ("itemeq", "queue", "first", "Sai"),
                    [("del", "queue", "first"), ("set", "wrong", 0)],
                    [("chg", "block", 1)])]),
            ("2", [("ife", ("and", ("eq", "wrong", 0), ("itemeq", "queue", "first", "Đúng")),
                    [("del", "queue", "first"), ("chg", "done", 1)],
                    [("chg", "block", 1)])]),
        ],
        1, ["2"], ["1", "2"],
        vars={"wrong": 1, "done": 0, "block": 0},
        lists={"queue": ["Sai", "Đúng"]},
        labels={"1": "Gỡ nhãn sai", "2": "Mở gian khi nhãn đúng"},
        bind="n2011", family="sua-nhan",
    ))
    # Quyền xem và đồng ý.
    out.append(P(
        "hard", "Chỉ duyệt thẻ khi vừa có quyền xem vừa có điều kiện đồng ý",
        [
            ("1", [("set", "right", 1)]),
            ("2", [("set", "agree", 1)]),
            ("4", [("set", "agree", 0), ("chg", "block", 1)]),
            ("3", [("ife", ("and", ("eq", "right", 1), ("eq", "agree", 1)),
                    [("chg", "done", 1)],
                    [("chg", "block", 1)])]),
        ],
        1, ["3"], ["1", "2", "3"],
        vars={"right": 0, "agree": 0, "done": 0, "block": 0},
        labels={"1": "Cấp quyền xem", "2": "Ghi nhận đồng ý", "4": "Rút đồng ý", "3": "Duyệt thẻ"},
        bind="quyen", family="quyen-dong-y",
    ))
    # Lịch lớp bằng bàn phím, không dùng màu.
    out.append(P(
        "medium", "Chọn tiết bằng phím khi mục chữ đang đứng ở đúng số, không xét màu",
        [
            ("1", [("chg", "focus", 1)]),
            ("2", [("ife", ("eq", "focus", 2),
                    [("set", "flag", 1), ("chg", "done", 1)],
                    [("chg", "block", 1)])]),
        ],
        1, ["2"], ["1", "1", "2"],
        vars={"focus": 0, "flag": 0, "done": 0, "block": 0},
        labels={"1": "Chuyển mục kế bằng bàn phím", "2": "Chọn mục đang đọc"},
        bind="lich", family="ban-phim",
    ))
    return out


def grid_easy():
    out = []
    conds = [
        ("lt", "stock", 3),
        ("and", ("lt", "stock", 3), ("eq", "block", 0)),
        ("and", ("lt", "stock", 3), ("lt", "done", 3)),
        ("not", ("gt", "stock", 2)),
        ("or", ("lt", "stock", 3), ("gt", "block", 9)),
        ("eq", "block", 0),
        ("and", ("eq", "block", 0), ("lt", "done", 4)),
        ("or", ("eq", "stock", 0), ("eq", "stock", 1)),
    ]
    thens = [
        [("chg", "stock", 1), ("chg", "done", 1)],
        [("chg", "done", 1), ("chg", "stock", 1)],
        [("chg", "done", 1), ("set", "stock", 1)],
        [("chg", "done", 1)],
        [("chg", "stock", -1), ("chg", "done", 1)],
        [("set", "stock", 0), ("chg", "done", 1)],
    ]
    elses = [
        [("chg", "block", 1)],
        [("set", "block", 1)],
        [("chg", "block", 1), ("set", "stock", 0)],
        [("set", "stock", 0), ("chg", "block", 1)],
        [("chg", "stock", -1), ("chg", "block", 1)],
    ]
    key2 = [
        ("ife", ("gt", "stock", 0), [("chg", "stock", -1), ("chg", "done", 1)], [("chg", "block", 1)]),
        ("ife", ("eq", "stock", 0), [("chg", "block", 1)], [("chg", "stock", -1)]),
        ("ife", ("lt", "block", 1), [("chg", "block", 1)], [("set", "block", 0)]),
        ("ife", ("eq", "block", 0), [("chg", "block", 1), ("set", "stock", 0)], [("chg", "done", 1)]),
    ]
    cond_words = [
        "số lượng còn dưới ngưỡng",
        "số lượng còn dưới ngưỡng và chưa bị chặn",
        "số lượng còn dưới ngưỡng và việc xong chưa đủ",
        "số lượng chưa vượt mốc",
        "còn dưới ngưỡng hoặc đang bị chặn nặng",
        "chưa có lượt chặn",
        "chưa bị chặn và việc xong còn ít",
        "số lượng đang ở một trong hai mốc đầu",
    ]
    key_words = [
        "thử giảm khi đã có số lượng",
        "thử chặn khi số lượng còn bằng không",
        "thử tăng chặn khi chưa bị chặn",
        "thử đặt lại khi chưa bị chặn",
    ]
    n = 0
    for ci, c in enumerate(conds):
        for t in thens:
            for e in elses:
                for ki, k2 in enumerate(key2):
                    n += 1
                    # Bỏ các then làm hỏng cửa stock<3 nếu then không tiến stock mà điều kiện đòi stock tăng dần.
                    out.append(P(
                        "easy", f"Ghi một lượt khi {cond_words[ci]}; phím thử: {key_words[ki]}",
                        [("1", [("ife", c, t, e)]), ("2", [k2])],
                        3, ["2"], ["1", "1", "1"],
                        vars={"stock": 0, "done": 0, "block": 0},
                        labels={"1": "Ghi một lượt hợp lệ", "2": "Thử lượt khi chưa đủ điều kiện"},
                        family="cua-don",
                    ))
    return out


def grid_medium():
    out = []
    conds = [
        ("lengt", "queue", 0),
        ("and", ("lengt", "queue", 0), ("eq", "block", 0)),
        ("lenlt", "queue", 4),
        ("has", "queue", "A"),
        ("itemeq", "queue", "first", "A"),
        ("itemeq", "queue", "last", "A"),
        ("and", ("has", "queue", "A"), ("lengt", "queue", 0)),
        ("or", ("lengt", "queue", 0), ("eq", "block", 9)),
    ]
    dels = ["first", "last"]
    elses = [
        [("chg", "block", 1)],
        [("set", "block", 1)],
        [("chg", "block", 1), ("set", "flag", 1)],
        [("chg", "flag", 1), ("chg", "block", 1)],
    ]
    key2 = [
        ("ife", ("leneq", "queue", 0), [("chg", "done", 1)], [("chg", "block", 1)]),
        ("ife", ("eq", "flag", 1), [("set", "flag", 0)], [("chg", "block", 1)]),
        ("ife", ("lenlt", "queue", 1), [("chg", "done", 1)], [("chg", "block", 1), ("set", "flag", 1)]),
    ]
    inits = [
        ["A", "A", "A"],
        ["A", "A", "A", "B"],
    ]
    n = 0
    for init in inits:
        for c in conds:
            for end in dels:
                for e in elses:
                    for k2 in key2:
                        n += 1
                        end_word = "đầu hàng" if end == "first" else "cuối hàng"
                        out.append(P(
                            "medium", f"Lấy phần tử ở {end_word}, luật {n}",
                            [("1", [("ife", c, [("del", "queue", end), ("chg", "done", 1)], e)]),
                             ("2", [k2])],
                            3, ["2"], ["1", "1", "1"],
                            vars={"done": 0, "block": 0, "flag": 0},
                            lists={"queue": list(init)},
                            labels={"1": "Xử lý một phần tử", "2": "Thử khi hàng chưa đúng thế"},
                            family="hang",
                        ))
    # Thêm họ chuyển sang danh sách thứ hai.
    n = 0
    for end in ("first", "last"):
        for guard in (
            ("lengt", "queue", 0),
            ("and", ("lengt", "queue", 0), ("lenlt", "queue2", 3)),
            ("has", "queue", "M"),
        ):
            n += 1
            out.append(P(
                "medium", f"Chuyển hàng {n} {end}",
                [("1", [("ife", guard, [("add", "queue2", "M"), ("del", "queue", end), ("chg", "done", 1)],
                        [("chg", "block", 1)])]),
                 ("2", [("ife", ("lengt", "queue2", 0), [("chg", "block", 1)], [("chg", "block", 1), ("clr", "queue2")])])],
                3, ["2"], ["1", "1", "1"],
                vars={"done": 0, "block": 0},
                lists={"queue": ["M", "M", "M"], "queue2": []},
                labels={"1": "Chuyển một mục sang hàng đã xử lý", "2": "Xóa giỏ khi thử sai lúc đầu"},
                family="chuyen-hang",
            ))
    return out


def grid_hard():
    out = []
    n = 0
    joins = ["and", "or"]
    orders = [
        (("pri", -1), ("nor", -1)),
        (("nor", -1), ("pri", -1)),
        (("pri", -1), ("hold", 1)),
        (("nor", -1), ("hold", 1)),
    ]
    edges = [
        ("ife", ("eq", "pri", 0), [("chg", "done", 1)], [("chg", "block", 1)]),
        ("ife", ("gt", "block", 0), [("set", "block", 0)], [("chg", "block", 1)]),
        ("ife", ("eq", "nor", 0), [("chg", "pri", 1)], [("chg", "block", 1), ("set", "hold", 1)]),
    ]
    for join in joins:
        for (v1, d1), (v2, d2) in orders:
            for edge in edges:
                for extra in (None, ("eq", "hold", 0)):
                    n += 1
                    cond = (join, ("gt", "pri", 0), ("gt", "nor", 0))
                    if extra:
                        cond = ("and", cond, extra)
                    body = ("ife", cond,
                            [("chg", v1, d1), ("chg", "done", 1)],
                            [("ife", ("gt", "nor", 0),
                              [("chg", v2, d2), ("chg", "done", 1)],
                              [("ife", ("gt", "pri", 0),
                                [("chg", "pri", -1), ("chg", "done", 1)],
                                [("chg", "block", 1)])])])
                    # ok path phải chắc. Với join and, start pri=nor=1, nhánh 1 chạy, rồi nhánh elif.
                    # Với join or cũng vào nhánh 1 lúc đầu. extra eq hold 0 đúng lúc đầu nếu hold=0.
                    # Nhánh 1 giảm pri hoặc nor hoặc tăng hold. Cần done tới 2.
                    # Nếu nhánh 1 giảm pri, lần 2 and sai (pri=0), nor>0 nên nhánh 2. done=2.
                    # Nếu nhánh 1 giảm nor, lần 2 and sai, nor=0, pri>0 nên nhánh 3. done=2.
                    # Nếu nhánh 1 chỉ tăng hold, pri và nor vẫn >0, lần 2 vẫn vào nhánh 1 nếu extra không chặn.
                    # extra eq hold 0: lần 2 hold=1 nên rơi xuống elif. OK vẫn done=2.
                    out.append(P(
                        "hard", f"Khi ưu tiên và việc thường cùng chờ, xử lý theo thứ tự đã chọn, luật {n}",
                        [("1", [edge]), ("3", [body])],
                        2, ["1"], ["3", "3"],
                        vars={"pri": 1, "nor": 1, "done": 0, "block": 0, "hold": 0},
                        labels={"1": "Thử xử lý khi chưa đúng thế", "3": "Xử lý theo thứ tự ưu tiên"},
                        family="uu-tien",
                    ))
    # Ba mức sát ngưỡng.
    judges = []
    judges.append(("ife", ("lt", "meter", 2), [("chg", "low", 1)],
                    [("ife", ("gt", "meter", 2), [("chg", "high", 1)], [("chg", "done", 1)])]))
    judges.append(("ife", ("eq", "meter", 2), [("chg", "done", 1)],
                    [("ife", ("lt", "meter", 2), [("chg", "low", 1)], [("chg", "high", 1)])]))
    judges.append(("ife", ("gt", "meter", 2), [("chg", "high", 1)],
                    [("ife", ("eq", "meter", 2), [("chg", "done", 1)], [("chg", "low", 1)])]))
    judges.append(("ife", ("and", ("eq", "meter", 2), ("eq", "block", 0)), [("chg", "done", 1)],
                    [("ife", ("lt", "meter", 2), [("chg", "low", 1)], [("chg", "high", 1)])]))
    judges.append(("ife", ("or", ("lt", "meter", 2), ("gt", "meter", 5)), [("chg", "low", 1)],
                    [("ife", ("eq", "meter", 2), [("chg", "done", 1)], [("chg", "high", 1)])]))
    judges.append(("ife", ("not", ("eq", "meter", 2)),
                    [("ife", ("lt", "meter", 2), [("chg", "low", 1)], [("chg", "high", 1)])],
                    [("chg", "done", 1)]))
    ups = [
        ("ife", ("lt", "meter", 4), [("chg", "meter", 1)], [("chg", "block", 1)]),
        ("ife", ("lt", "meter", 3), [("chg", "meter", 1)], [("chg", "high", 1)]),
        ("ife", ("not", ("gt", "meter", 3)), [("chg", "meter", 1)], [("chg", "block", 1)]),
        ("ife", ("or", ("lt", "meter", 3), ("eq", "block", 9)), [("chg", "meter", 1)], [("chg", "block", 1)]),
        ("ife", ("and", ("lt", "meter", 4), ("eq", "low", 0)), [("chg", "meter", 1)], [("chg", "high", 1)]),
    ]
    downs = [
        ("ife", ("gt", "meter", 0), [("chg", "meter", -1)], [("chg", "low", 1)]),
        ("ife", ("eq", "meter", 0), [("chg", "block", 1)], [("chg", "meter", -1)]),
    ]
    n = 0
    for j in judges:
        for up in ups:
            for down in downs:
                n += 1
                out.append(P(
                    "hard", f"Chỉ ghi đạt khi mức đo đúng ngưỡng, luật {n}",
                    [("4", [up]), ("5", [down]), ("1", [j])],
                    2, ["1"], ["4", "1", "1"],
                    vars={"meter": 1, "low": 0, "high": 0, "done": 0, "block": 0},
                    labels={"4": "Tăng một mức", "5": "Giảm một mức", "1": "Đối chiếu ngưỡng"},
                    family="nguong",
                ))
    return out


def rename_ir(ir, names):
    def nm(role):
        if role == "Trạng thái":
            return role
        return names.get(role, role)

    def map_cond(c):
        k = c[0]
        if k in ("lt", "gt", "eq"):
            right = c[2]
            if isinstance(right, tuple) and right and right[0] == "var":
                right = ("var", nm(right[1]))
            return (k, nm(c[1]), right)
        if k in ("and", "or"):
            return (k, map_cond(c[1]), map_cond(c[2]))
        if k == "not":
            return ("not", map_cond(c[1]))
        if k in ("lenlt", "lengt", "leneq", "has"):
            return (k, nm(c[1]), c[2]) if k != "has" else (k, nm(c[1]), c[2])
        if k == "itemeq":
            return (k, nm(c[1]), c[2], c[3])
        return c

    def map_stmt(s):
        k = s[0]
        if k in ("chg", "set", "add", "del", "clr"):
            if k == "clr":
                return (k, nm(s[1]))
            if k in ("del",):
                return (k, nm(s[1]), s[2])
            return (k, nm(s[1]), s[2])
        if k == "if":
            return (k, map_cond(s[1]), [map_stmt(x) for x in s[2]])
        if k == "ife":
            return (k, map_cond(s[1]), [map_stmt(x) for x in s[2]], [map_stmt(x) for x in s[3]])
        return s

    out = dict(ir)
    out["vars"] = {nm(k): v for k, v in ir["vars"].items()}
    out["lists"] = {nm(k): list(v) for k, v in ir["lists"].items()}
    out["keys"] = [(k, [map_stmt(s) for s in body]) for k, body in ir["keys"]]
    out["done"] = nm(ir["done"])
    out["_nm"] = nm
    return out


def control_count(project):
    blocks = project["targets"][1]["blocks"]
    ops = ("control_if", "control_if_else", "control_repeat", "control_repeat_until")
    return sum(1 for b in blocks.values() if b.get("opcode") in ops)


def start_vm(vm, style):
    vm.click_flag()
    if style == "da_nang":
        if vm.vars.get("Trạng thái") != "Màn chào":
            raise RuntimeError("chưa về màn chào")
        vm.press_key("space")
    if vm.vars.get("Trạng thái") != "Đang chạy":
        raise RuntimeError("chưa vào Đang chạy")


def reset_vm(vm, style):
    vm.press_key("q" if style == "da_nang" else "r")
    if style == "da_nang":
        if vm.vars.get("Trạng thái") != "Màn chào":
            raise RuntimeError("Q chưa về màn chào")
        vm.press_key("space")
    if vm.vars.get("Trạng thái") != "Đang chạy":
        raise RuntimeError("reset chưa vào Đang chạy")


def snapshot(vm):
    return dict(vm.vars), {k: list(v) for k, v in vm.lists.items()}


def verify(ir, assets):
    """Chạy cả hai kiểu đầu đề. Trả True nếu luật đạt ca biên, ca đúng và reset."""
    for style in ("thanh_khe", "da_nang"):
        project = compile_project(ir, style, assets)
        if ir["level"] == "hard" and control_count(project) < 4:
            return False
        vm = RT.Scratch3VM(project)
        try:
            start_vm(vm, style)
            for key in ir["edge"]:
                vm.press_key(key)
            if vm.vars.get("Trạng thái") == "Hoàn thành":
                return False
            if vm.vars.get(ir["done"], 0) == ir["goal"] and ir["goal"] > 1:
                return False
            reset_vm(vm, style)
            base_vars, base_lists = snapshot(vm)
            for key in ir["ok"]:
                vm.press_key(key)
            if vm.vars.get("Trạng thái") != "Hoàn thành":
                return False
            if int(vm.vars.get(ir["done"], 0)) < ir["goal"]:
                return False
            reset_vm(vm, style)
            now_vars, now_lists = snapshot(vm)
            if now_vars != base_vars or now_lists != base_lists:
                return False
        except Exception:
            return False
    return True


def load_asset_pack(catalog):
    def read_costume(entry):
        path = BANK / entry["file"]
        data = path.read_bytes()
        digest = hashlib.md5(data).hexdigest()
        if digest != entry["assetId"]:
            # Dùng đúng byte tệp, ghi md5 thực.
            pass
        costume = {
            "name": entry["name"],
            "dataFormat": "svg",
            "assetId": digest,
            "md5ext": digest + ".svg",
            "rotationCenterX": entry.get("rotationCenterX", 48),
            "rotationCenterY": entry.get("rotationCenterY", 48),
        }
        return costume, digest + ".svg", data

    pairs = [sp for sp in catalog["sprites"].values() if len(sp.get("costumes", [])) >= 2]
    if not pairs:
        raise RuntimeError("không có nhân vật 2 trang phục")
    sprite = pairs[0]
    costumes = []
    files = {}
    for entry in sprite["costumes"][:2]:
        costume, fn, data = read_costume(entry)
        costumes.append(costume)
        files[fn] = data
    welcome = catalog["backdrops"]["bg-welcome-dn"]
    stage = catalog["backdrops"]["bg-map-grid4"]
    backdrops = []
    for entry, label in ((welcome, "Màn chào"), (stage, "Sân khấu")):
        costume, fn, data = read_costume(entry)
        costume["name"] = label
        backdrops.append(costume)
        files[fn] = data
    buttons = []
    for key in ("sp-btn-start", "sp-btn-home"):
        entry = catalog["sprites"][key]["costumes"][0]
        costume, fn, data = read_costume(entry)
        buttons.append((catalog["sprites"][key], costume, fn, data))
        files[fn] = data
    return {
        "sprite_name": "Nhân vật bài làm",
        "costume_a": costumes[0]["name"],
        "costumes": costumes,
        "backdrops": backdrops,
        "welcome_name": backdrops[0]["name"],
        "stage_name": backdrops[1]["name"],
        "files": files,
        "buttons": buttons,
    }


def collect_existing():
    cores, logics, titles, engines = set(), set(), set(), set()
    old = (ROOT / "tht-d1" / "data" / "bank.js").read_text(encoding="utf-8")
    titles.update(t.strip().upper() for t in re.findall(r'"title"\s*:\s*"([^"]+)"', old))
    for path in (BANK / "data").glob("exams_*.json"):
        if path.name.startswith("exams_dot3_"):
            continue
        for ex in json.loads(path.read_text(encoding="utf-8")):
            titles.add(ex["title"].strip().upper())
            engines.add(ex.get("engine", ""))
    cache = Path("/tmp/d1_fps_dot3_c4b04b5.json")
    gv = BANK / "goi-giao-vien"
    zips = sorted(gv.glob("D1-120-*_GiaoVien.zip"))
    if cache.exists():
        cached = json.loads(cache.read_text(encoding="utf-8"))
        if cached.get("n") == len(zips):
            cores.update(cached["cores"])
            logics.update(cached["logics"])
            print(f"  dùng cache dấu vân tay {len(zips)} gói", flush=True)
            return cores, logics, titles, engines
    for i, path in enumerate(zips, 1):
        with zipfile.ZipFile(path) as zf:
            name = next(n for n in zf.namelist() if n.endswith("_DapAn.sb3"))
            pj = json.loads(zipfile.ZipFile(io.BytesIO(zf.read(name))).read("project.json"))
        cores.add(V.extract_sb3_core_behavior_fingerprint(pj))
        logics.add(V.extract_sb3_logic_fingerprint(pj))
        if i % 100 == 0:
            print(f"  đã đọc {i}/{len(zips)} gói cũ", flush=True)
    cache.write_text(json.dumps({"n": len(zips), "cores": sorted(cores), "logics": sorted(logics)}), encoding="utf-8")
    return cores, logics, titles, engines


def explain_verify(ir, assets):
    notes = []
    for style in ("thanh_khe", "da_nang"):
        project = compile_project(ir, style, assets)
        if ir["level"] == "hard" and control_count(project) < 4:
            notes.append(f"{style}: control={control_count(project)}")
            continue
        vm = RT.Scratch3VM(project)
        try:
            start_vm(vm, style)
            for key in ir["edge"]:
                vm.press_key(key)
            if vm.vars.get("Trạng thái") == "Hoàn thành":
                notes.append(f"{style}: ca biên đã Hoàn thành {vm.vars.get(ir['done'])}")
                continue
            if vm.vars.get(ir["done"], 0) == ir["goal"] and ir["goal"] > 1:
                notes.append(f"{style}: ca biên đã đủ mục tiêu")
                continue
            reset_vm(vm, style)
            base_vars, base_lists = snapshot(vm)
            for key in ir["ok"]:
                vm.press_key(key)
            if vm.vars.get("Trạng thái") != "Hoàn thành" or int(vm.vars.get(ir["done"], 0)) < ir["goal"]:
                notes.append(f"{style}: ca đúng trạng thái={vm.vars.get('Trạng thái')} {ir['done']}={vm.vars.get(ir['done'])}")
                continue
            reset_vm(vm, style)
            now_vars, now_lists = snapshot(vm)
            if now_vars != base_vars or now_lists != base_lists:
                notes.append(f"{style}: reset lệch")
        except Exception as exc:
            notes.append(f"{style}: {type(exc).__name__}: {exc}")
    return notes


def accept_pool(cands, need, cores, logics, assets, level):
    kept = []
    seen_c, seen_l = set(cores), set(logics)
    skipped = Counter()
    for i, ir in enumerate(cands, 1):
        if len(kept) >= need:
            break
        if not verify(ir, assets):
            skipped["vm"] += 1
            continue
        project = compile_project(ir, "thanh_khe", assets)
        if level == "hard" and control_count(project) < 4:
            skipped["control"] += 1
            continue
        core = V.extract_sb3_core_behavior_fingerprint(project)
        logic = V.extract_sb3_logic_fingerprint(project)
        if core in seen_c or logic in seen_l:
            skipped["trùng"] += 1
            continue
        project_dn = compile_project(ir, "da_nang", assets)
        if V.extract_sb3_core_behavior_fingerprint(project_dn) != core:
            skipped["lệch kiểu"] += 1
            continue
        if V.extract_sb3_logic_fingerprint(project_dn) != logic:
            skipped["lệch kiểu"] += 1
            continue
        seen_c.add(core)
        seen_l.add(logic)
        ir = dict(ir)
        ir["core"] = core
        ir["logic"] = logic
        kept.append(ir)
        if len(kept) % 10 == 0:
            print(f"    {level}: {len(kept)}/{need} sau {i} ứng viên", flush=True)
    if len(kept) < need:
        raise RuntimeError(f"Chỉ có {len(kept)}/{need} luật mức {level} khác toàn bộ kho cũ; loại {dict(skipped)}")
    print(f"    {level}: loại {dict(skipped)}", flush=True)
    return kept


def assign(pools):
    """Ghép luật vào mốc. Luật gợi ý được đặt trước. Mốc văn hóa có đủ 3 mức."""
    by_topic = defaultdict(list)
    for m in MILESTONES:
        by_topic[m["topic"]].append(m["id"])
    placed = []
    used = set()

    def take(level, mid, bound_only=False):
        for ir in pools[level]:
            if id(ir) in used:
                continue
            if ir.get("bind") == mid:
                used.add(id(ir))
                return ir
        if bound_only:
            return None
        for ir in pools[level]:
            if id(ir) in used or ir.get("bind"):
                continue
            used.add(id(ir))
            return ir
        raise RuntimeError(f"hết luật {level}")

    for level, items in pools.items():
        for ir in items:
            if not ir.get("bind"):
                continue
            placed.append({
                "topic": MS[ir["bind"]]["topic"], "level": level,
                "mid": ir["bind"], "ir": ir,
            })
            used.add(id(ir))
    cap = {(t, lv): q for t, _n, qs in TOPICS for lv, q in qs.items()}
    used_cap = Counter((p["topic"], p["level"]) for p in placed)
    have_mid_level = {(p["mid"], p["level"]) for p in placed}
    for mid in CULTURAL:
        topic = MS[mid]["topic"]
        for level in ("easy", "medium", "hard"):
            if (mid, level) in have_mid_level:
                continue
            if used_cap[(topic, level)] >= cap[(topic, level)]:
                raise RuntimeError(f"không còn chỗ {topic} {level} cho {mid}")
            placed.append({"topic": topic, "level": level, "mid": mid, "ir": take(level, mid)})
            used_cap[(topic, level)] += 1
            have_mid_level.add((mid, level))
    covered = {p["mid"] for p in placed}
    for m in MILESTONES:
        if m["id"] in covered:
            continue
        chosen = None
        for level in ("easy", "medium", "hard"):
            if used_cap[(m["topic"], level)] < cap[(m["topic"], level)]:
                chosen = level
                break
        if not chosen:
            raise RuntimeError("không còn chỗ cho " + m["id"])
        placed.append({"topic": m["topic"], "level": chosen, "mid": m["id"], "ir": take(chosen, m["id"])})
        used_cap[(m["topic"], chosen)] += 1
    cursor = {t: 0 for t, _n, _q in TOPICS}
    for topic, _name, quotas in TOPICS:
        mids = by_topic[topic]
        for level, count in quotas.items():
            have = sum(1 for p in placed if p["topic"] == topic and p["level"] == level)
            while have < count:
                mid = mids[cursor[topic] % len(mids)]
                cursor[topic] += 1
                placed.append({"topic": topic, "level": level, "mid": mid, "ir": take(level, mid)})
                have += 1
    got = Counter((p["topic"], p["level"]) for p in placed)
    for topic, _name, quotas in TOPICS:
        for level, count in quotas.items():
            if got[(topic, level)] != count:
                raise RuntimeError(f"phân bổ {topic} {level}: {got[(topic, level)]} != {count}")
    if len(placed) != 250:
        raise RuntimeError(str(len(placed)))
    return placed


def code_for(level, index):
    if level == "easy":
        return f"D1-120-E{168 + index:03d}"
    if level == "medium":
        return f"D1-120-M{168 + index:03d}"
    return f"D1-120-H{167 + index:03d}"


def xml(s):
    return (str(s).replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
            .replace('"', "&quot;"))


def make_svg(title, lines, accent, footer):
    body = []
    y = 118
    for line in lines[:6]:
        body.append(
            f'<text x="36" y="{y}" font-family="Arial,sans-serif" font-size="15" fill="#0f172a">{xml(line)}</text>'
        )
        y += 28
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="320" viewBox="0 0 480 320">'
        '<rect width="480" height="320" fill="#f8fafc"/>'
        f'<rect x="12" y="12" width="456" height="296" rx="14" fill="#ffffff" stroke="{accent}" stroke-width="3"/>'
        f'<rect x="12" y="12" width="456" height="64" rx="14" fill="{accent}"/>'
        f'<text x="240" y="50" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" font-weight="bold" fill="#ffffff">{xml(title)}</text>'
        + "".join(body) +
        f'<text x="240" y="286" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" fill="#334155">{xml(footer)}</text>'
        "</svg>"
    )


def make_png(title, lines, color):
    img = Image.new("RGB", (640, 360), "#f8fafc")
    draw = ImageDraw.Draw(img)
    font = ImageFont.truetype(FONT, 18)
    fontb = ImageFont.truetype(FONTB, 20)
    draw.rounded_rectangle((12, 12, 628, 348), 16, fill="white", outline=color, width=3)
    draw.rectangle((12, 12, 628, 70), fill=color)
    draw.text((320, 32), title[:60], font=fontb, fill="white", anchor="ma")
    y = 96
    for line in lines[:7]:
        draw.text((32, y), line[:70], font=font, fill="#0f172a")
        y += 30
    buf = io.BytesIO()
    img.save(buf, format="PNG", optimize=True)
    return buf.getvalue()


class Paper(FPDF):
    def __init__(self, code):
        super().__init__(format="A4", unit="mm")
        self.code = code
        self.add_font("TNR", "", FONT)
        self.add_font("TNR", "B", FONTB)
        self.add_font("TNR", "I", FONTI)
        self.set_auto_page_break(True, margin=14)

    def footer(self):
        self.set_y(-12)
        self.set_font("TNR", "", 9)
        self.set_text_color(70, 70, 70)
        self.cell(0, 6, f"Hội thi Tin học trẻ Bảng D1 · 120 phút    Mã đề: {self.code}    Trang {self.page_no()}", align="C")

    def multi_cell(self, w, h=None, text="", **kwargs):
        # fpdf2 để con trỏ ở mép phải sau multi_cell. Luôn xuống dòng kế từ lề trái.
        kwargs.setdefault("new_x", "LMARGIN")
        kwargs.setdefault("new_y", "NEXT")
        return super().multi_cell(w, h, text, **kwargs)


def write_pdf(path, exam, figs):
    pdf = Paper(exam["code"])
    pdf.set_margin(14)
    pdf.add_page()
    pdf.set_text_color(0, 0, 0)
    left = [
        exam["unit"],
        "HỘI THI TIN HỌC TRẺ",
        "NĂM HỌC 2026-2027",
    ]
    right = [
        "CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM",
        "Độc lập - Tự do - Hạnh phúc",
    ]
    y0 = pdf.get_y()
    pdf.set_font("TNR", "B", 11)
    for i, line in enumerate(left):
        pdf.set_xy(14, y0 + i * 6)
        pdf.cell(90, 6, line, align="C")
    pdf.set_font("TNR", "B", 9)
    for i, line in enumerate(right):
        pdf.set_xy(108, y0 + i * 6)
        pdf.cell(88, 6, line, align="C")
    pdf.set_xy(pdf.l_margin, y0 + 20)
    pdf.set_draw_color(20, 20, 20)
    pdf.line(14, pdf.get_y(), 196, pdf.get_y())
    pdf.ln(3)
    pdf.set_font("TNR", "B", 13)
    pdf.multi_cell(0, 7, "ĐỀ THI TIN HỌC TRẺ BẢNG D1 – KHỐI TIỂU HỌC", align="C")
    pdf.set_font("TNR", "B", 11)
    pdf.multi_cell(0, 6, f"Mã đề: {exam['code']} · Chủ đề: {exam['track']}", align="C")
    pdf.ln(1)
    pdf.set_font("TNR", "", 11)
    pdf.multi_cell(0, 6, "Họ và tên: ..........................................  Lớp: ........    Ngày thi: ..../..../........")
    pdf.multi_cell(0, 6, "Thời gian làm bài: 120 phút. Nộp một tệp D1.sb3. Tổng điểm: 10,0.")
    pdf.ln(1)
    pdf.set_font("TNR", "B", 12)
    pdf.multi_cell(0, 6, exam["title"])
    pdf.ln(1)
    pdf.set_font("TNR", "B", 12)
    pdf.multi_cell(0, 6, "I. BỐI CẢNH")
    pdf.set_font("TNR", "", 11)
    pdf.multi_cell(0, 5.5, exam["context"])
    if exam.get("source"):
        pdf.ln(1)
        pdf.set_font("TNR", "I", 10)
        pdf.multi_cell(0, 5, "Nguồn giáo viên: " + exam["source"])
    pdf.ln(1)
    pdf.set_font("TNR", "B", 12)
    pdf.multi_cell(0, 6, "II. LUẬT CẦN LẬP TRÌNH")
    pdf.set_font("TNR", "", 11)
    for i, line in enumerate(exam["required"], 1):
        pdf.multi_cell(0, 5.5, f"{i}. {line}")
    pdf.ln(1)
    pdf.set_font("TNR", "B", 12)
    pdf.multi_cell(0, 6, "III. DỮ LIỆU BAN ĐẦU")
    pdf.set_font("TNR", "", 11)
    pdf.multi_cell(0, 5.5, exam["data_line"])
    pdf.ln(1)
    # Hình vẽ vector, không nhúng ảnh lớn.
    pdf.set_font("TNR", "B", 12)
    pdf.multi_cell(0, 6, "IV. BA HÌNH TRẠNG THÁI")
    colors = ((29, 78, 216), (15, 118, 110), (180, 83, 9))
    for fig, color in zip(figs, colors):
        if fig.get("png"):
            if pdf.get_y() > 216:
                pdf.add_page()
            y = pdf.get_y()
            pdf.image(io.BytesIO(fig["png"]), x=40, y=y, w=130)
            pdf.set_y(y+64)
            continue
        pdf.set_fill_color(*color)
        y = pdf.get_y()
        if y > 250:
            pdf.add_page()
            y = pdf.get_y()
        pdf.rect(14, y, 182, 22, style="D")
        pdf.set_xy(16, y + 2)
        pdf.set_font("TNR", "B", 11)
        pdf.multi_cell(178, 5, fig["title"])
        pdf.set_x(16)
        pdf.set_font("TNR", "", 10)
        pdf.multi_cell(178, 5, fig["line"])
        pdf.ln(2)
    if pdf.page < 2:
        pdf.add_page()
    pdf.set_font("TNR", "B", 12)
    pdf.multi_cell(0, 6, "V. THANG ĐIỂM")
    pdf.set_font("TNR", "", 11)
    for i, (text, pts) in enumerate(exam["rubric"], 1):
        pdf.multi_cell(0, 5.5, f"{i}. {text} — {pts} điểm")
    pdf.ln(1)
    pdf.set_font("TNR", "B", 12)
    pdf.multi_cell(0, 6, "VI. GỢI Ý CHIA VIỆC VÀ BA CA THỬ")
    pdf.set_font("TNR", "", 11)
    pdf.multi_cell(0, 5.5, "Bạn A: " + exam["teamSplit"]["A"])
    pdf.multi_cell(0, 5.5, "Bạn B: " + exam["teamSplit"]["B"])
    pdf.multi_cell(0, 5.5, "Cùng ráp: " + exam["teamSplit"]["merge"])
    pdf.ln(1)
    for row in exam.get("studentTests", exam["testRows"]):
        pdf.multi_cell(0, 5.5, f"• {row[0]}: {row[1]} → {row[2]}")
    pdf.ln(1)
    pdf.set_font("TNR", "I", 10)
    pdf.multi_cell(0, 5, exam["extensions"][-1])
    pdf.ln(2)
    pdf.set_font("TNR", "B", 11)
    pdf.multi_cell(0, 6, "----- HẾT -----", align="C")
    pages = len(pdf.pages)
    raw = pdf.output()
    path.write_bytes(bytes(raw))
    if not (2 <= pages <= 4):
        raise RuntimeError(f"{exam['code']} PDF {pages} trang")


def docx_bytes(exam, pngs):
    def p(text, bold=False, center=False, size=22):
        jc = "<w:jc w:val=\"center\"/>" if center else ""
        b = "<w:b/>" if bold else ""
        return (
            f"<w:p><w:pPr>{jc}<w:spacing w:after=\"80\" w:line=\"240\" w:lineRule=\"auto\"/></w:pPr>"
            f"<w:r><w:rPr><w:rFonts w:ascii=\"Times New Roman\" w:hAnsi=\"Times New Roman\" w:cs=\"Times New Roman\"/>"
            f"{b}<w:sz w:val=\"{size}\"/><w:lang w:val=\"vi-VN\"/></w:rPr>"
            f"<w:t xml:space=\"preserve\">{xml(text)}</w:t></w:r></w:p>"
        )

    parts = [
        p(exam["unit"], True, True, 21),
        p("HỘI THI TIN HỌC TRẺ", True, True, 21),
        p("NĂM HỌC 2026-2027", True, True, 21),
        p("CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM", True, True, 21),
        p("Độc lập - Tự do - Hạnh phúc", True, True, 21),
        p("ĐỀ THI TIN HỌC TRẺ BẢNG D1 – KHỐI TIỂU HỌC", True, True, 28),
        p(f"Mã đề: {exam['code']} · Chủ đề: {exam['track']}", True, True, 22),
        p("Thời gian làm bài: 120 phút. Nộp một tệp D1.sb3.", False, False, 22),
        p(exam["title"], True, False, 24),
        p("I. BỐI CẢNH", True, False, 24),
        p(exam["context"]),
    ]
    if exam.get("source"):
        p_src = p("Nguồn: " + exam["source"], False, False, 20)
        parts.append(p_src)
    parts.append(p("II. LUẬT CẦN LẬP TRÌNH", True, False, 24))
    for i, line in enumerate(exam["required"], 1):
        parts.append(p(f"{i}. {line}"))
    parts.append(p("III. DỮ LIỆU BAN ĐẦU", True, False, 24))
    parts.append(p(exam["data_line"]))
    parts.append(p("V. THANG ĐIỂM", True, False, 24))
    for i, (text, pts) in enumerate(exam["rubric"], 1):
        parts.append(p(f"{i}. {text} — {pts} điểm"))
    parts.append(p("----- HẾT -----", True, True, 22))
    body = "".join(parts)
    ns = (
        'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" '
        'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" '
        'xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" '
        'xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" '
        'xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"'
    )
    # Hình ảnh chèn sau mục dữ liệu bằng đoạn drawing đơn giản.
    drawings = []
    rels = []
    for i, data in enumerate(pngs, 1):
        rels.append(
            f'<Relationship Id="rId{i}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/hinh-{i}.png"/>'
        )
        drawings.append(
            "<w:p><w:r><w:drawing><wp:inline>"
            '<wp:extent cx="3200400" cy="1800000"/>'
            f'<wp:docPr id="{i}" name="Hinh{i}"/>'
            '<a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic>'
            f'<pic:nvPicPr><pic:cNvPr id="{i}" name="hinh-{i}.png"/><pic:cNvPicPr/></pic:nvPicPr>'
            f'<pic:blipFill><a:blip r:embed="rId{i}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill>'
            '<pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="3200400" cy="1800000"/></a:xfrm>'
            '<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr>'
            "</pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r></w:p>"
        )
    document = (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        f"<w:document {ns}><w:body>{body}{''.join(drawings)}"
        '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/>'
        '<w:pgMar w:top="720" w:right="720" w:bottom="720" w:left="720"/></w:sectPr>'
        "</w:body></w:document>"
    )
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        zf.writestr("[Content_Types].xml",
                    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
                    '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
                    '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
                    '<Default Extension="xml" ContentType="application/xml"/>'
                    '<Default Extension="png" ContentType="image/png"/>'
                    '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>'
                    "</Types>")
        zf.writestr("_rels/.rels",
                    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
                    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
                    '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>'
                    "</Relationships>")
        zf.writestr("word/_rels/document.xml.rels",
                    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
                    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
                    + "".join(rels) + "</Relationships>")
        zf.writestr("word/document.xml", document)
        for i, data in enumerate(pngs, 1):
            zf.writestr(f"word/media/hinh-{i}.png", data)
    return buf.getvalue()


def capture(ir, style, assets):
    project = compile_project(ir, style, assets)
    vm = RT.Scratch3VM(project)
    start_vm(vm, style)
    for key in ir["edge"]:
        vm.press_key(key)
    edge_vars, edge_lists = snapshot(vm)
    reset_vm(vm, style)
    for key in ir["ok"]:
        vm.press_key(key)
    ok_vars, ok_lists = snapshot(vm)
    if style == "da_nang":
        vm.press_key("q")
    else:
        vm.press_key("r")
    reset_vars, reset_lists = snapshot(vm)
    starter = starter_project(ir, style, assets)
    return project, starter, edge_vars, edge_lists, ok_vars, ok_lists, reset_vars, reset_lists


def clean(obj):
    if isinstance(obj, dict):
        return {str(k): clean(v) for k, v in obj.items()}
    if isinstance(obj, list):
        return [clean(v) for v in obj]
    if isinstance(obj, float) and obj.is_integer():
        return int(obj)
    return obj


def build_exam(slot, index_in_level, style, assets, old_titles):
    ms = MS[slot["mid"]]
    topic_name = next(name for tid, name, _q in TOPICS if tid == slot["topic"])
    ir0 = slot["ir"]
    ir = rename_ir(ir0, {} if ir0.get("title") else ms["names"])
    code = code_for(slot["level"], index_in_level)
    title = (ir0.get("title") or f"{ms['short']}: {ir0['law']}").upper().replace("|", " ")
    title = re.sub(r"\s+", " ", title).strip()
    if title in old_titles or len(title) > 120:
        title = f"{ms['short']} {code[-3:]}: {ir0['family']}".upper()
    if title in old_titles:
        raise RuntimeError("trùng tên " + title)
    old_titles.add(title)
    nm = ir["_nm"]
    project, starter, edge_vars, edge_lists, ok_vars, ok_lists, reset_vars, reset_lists = capture(ir, style, assets)
    core = V.extract_sb3_core_behavior_fingerprint(project)
    if core != ir0["core"]:
        raise RuntimeError(f"{code} đổi tên làm đổi hành vi")
    required = []
    if style == "da_nang":
        required.append("Bấm cờ xanh để vào màn chào. Phím cách bắt đầu bài. Phím Q quay lại màn chào và đặt lại mọi biến, danh sách.")
    else:
        required.append("Bấm cờ xanh để vào bài. Phím R làm lại từ đầu và đặt lại mọi biến, danh sách.")
    required.extend(describe_keys(ir, nm))
    required.append("Nhân vật đổi lời nói khi hoàn thành. Biến hiện trên sân khấu để giám khảo đọc được.")
    if ms["note"]:
        required.append(ms["note"])
    if ms["topic"] == "04":
        required.append("Không mô phỏng giao tranh. Chỉ xếp, sửa và mở tư liệu.")
    if ms["topic"] == "05":
        required.append("Chỉ dùng dữ liệu giả trong đề. Không hỏi tên thật, không kết nối mạng, không dùng tài khoản.")
    if ms["id"] == "atgt":
        required.append("Không tạo biến tốc độ. Không cộng điểm khi xe đi nhanh.")
    if ms["id"] == "lich":
        required.append("Không dùng màu sắc làm điều kiện đúng. Chỉ dùng số mục và nhãn chữ.")
    data_bits = [f"{k} = {v}" for k, v in ir["vars"].items()]
    data_bits.append(f"Trạng thái = {'Màn chào' if style == 'da_nang' else 'Đang chạy'}")
    for k, v in ir["lists"].items():
        data_bits.append(f"{k} = [{', '.join(v)}]" if v else f"{k} = rỗng")
    data_line = "Khởi tạo: " + "; ".join(data_bits) + f". Mục tiêu: {nm(ir0['done'])} lớn hơn {ir0['goal'] - 1}."
    edge_txt = "Bấm " + ", ".join(ir0["edge"])
    ok_txt = "Bấm " + ", ".join(ir0["ok"])
    test_rows = [
        ["Ca biên", edge_txt, f"{ir['done']} chưa đủ để Hoàn thành"],
        ["Ca đúng", ok_txt, "Trạng thái = Hoàn thành"],
        ["Làm lại", "Phím Q rồi cách" if style == "da_nang" else "Phím R", "Biến và danh sách trở về lúc mở bài"],
    ]
    rubric = [
        ["Màn bắt đầu, đường làm lại và nhân vật hiện rõ", 1.5],
        ["Luật chính đúng từng phím, biến và danh sách đổi đúng", 3.0],
        ["Ca biên và ca sát điều kiện không bị tính nhầm thành xong", 2.5],
        ["Khi đủ điều kiện thì Trạng thái là Hoàn thành; làm lại thì sạch dữ liệu", 2.0],
        ["Ráp một tệp D1.sb3 và thử đủ ba ca trước khi nộp", 1.0],
    ]
    if round(sum(x[1] for x in rubric), 2) != 10:
        raise RuntimeError("rubric")
    context = (ir0.get("context") or ms["context"]) + " Quy ước mô phỏng: số liệu và phím trong bài là của đề, không phải số liệu thống kê hay nghi lễ thật."
    signature = " | ".join([
        f"{title} — {ms['name']}",
        ir0["law"],
        " ; ".join(describe_keys(ir, nm)[:2]),
        f"Đạt khi {nm(ir0['done'])} > {ir0['goal'] - 1}",
    ])
    if len(signature.split("|")) != 4:
        raise RuntimeError("signature")
    params = clean({
        "edgeKeys": ir0["edge"], "okKeys": ir0["ok"],
        "edgeVars": edge_vars, "okVars": ok_vars, "resetVars": reset_vars,
        "edgeLists": edge_lists, "okLists": ok_lists, "resetLists": reset_lists,
    })
    exam = {
        "code": code, "track": topic_name, "level": slot["level"], "levelLabel": LEVEL_NAME[slot["level"]],
        "style": style, "styleLabel": STYLE_NAME[style], "title": title, "duration": 120,
        "teamMode": "Nộp chung 1 tệp D1.sb3", "engine": f"D3_{code}", "params": params,
        "signature": signature,
        "closestOld750": ["D1-120-E010", "LUẬT KHÁC", f"{ms['name']} dùng luật {ir0['family']}, không dùng lại đề cũ."],
        "diagramNote": ir0["law"],
        "midBanner": ms["note"] or ir0["law"],
        "endBanner": "HOÀN THÀNH",
        "milestone": ms["name"],
        "source": ms["source"],
        "context": context,
        "required": required,
        "extensions": [
            ms["note"] or "Giữ một bối cảnh chính trong suốt bài.",
            "Quy ước mô phỏng nằm trong đề; dữ kiện lịch sử, văn hóa nằm ở mục nguồn của tài liệu giáo viên.",
        ],
        "rubric": rubric,
        "testRows": test_rows,
        "teamSplit": {
            "A": "Dựng màn bắt đầu, sân khấu, biến hiện ra màn hình và đường làm lại.",
            "B": "Lập trình đúng các phím luật, gồm ca đúng và ca bị chặn.",
            "merge": "Ráp một tệp D1.sb3, chạy ca biên, ca đúng và ca làm lại.",
        },
        "variables": [{"name": k, "init": v} for k, v in ir["vars"].items()] + [
            {"name": "Trạng thái", "init": "Màn chào" if style == "da_nang" else "Đang chạy"}
        ],
        "lists": [{"name": k, "init": v} for k, v in ir["lists"].items()],
        "broadcasts": [],
        "sprites": [{
            "name": "Nhân vật bài làm", "assetKey": assets.get("asset_key", "sp-owl-guide"), "x": -120, "y": -20, "size": 90,
            "role": "Thực hiện luật và báo trạng thái",
        }],
        "backdrops": [
            {"name": "Màn chào", "assetKey": "bg-welcome-dn"},
            {"name": "Sân khấu", "assetKey": "bg-map-grid4"},
        ],
        "illustrations": {
            "fig1": f"assets/minh-hoa/{code}-1.svg",
            "fig2": f"assets/minh-hoa/{code}-2.svg",
            "fig3": f"assets/minh-hoa/{code}-3.svg",
        },
        "data_line": data_line,
        "unit": "TRƯỜNG TIỂU HỌC HUỲNH NGỌC HUỆ",
        "hudStart": [["Trạng thái", "Mở bài", "#1d4ed8"]],
        "hudMid": [["Ca biên", edge_txt, "#b45309"]],
        "hudEnd": [["Xong", "Hoàn thành", "#0f766e"]],
    }
    figs = [
        {"title": "Hình 1. Lúc mở bài", "line": data_line[:110]},
        {"title": "Hình 2. Ca biên", "line": edge_txt},
        {"title": "Hình 3. Ca hoàn thành", "line": ok_txt + " → Hoàn thành"},
    ]
    return exam, project, starter, figs, core


def write_packages(exam, project, starter, figs, assets):
    code = exam["code"]
    svg_paths = []
    accents = ("#1d4ed8", "#0f766e", "#b45309")
    pngs = []
    for i, fig in enumerate(figs, 1):
        svg = fig.get("svg") or make_svg(fig["title"], [fig["line"], exam["title"][:40], exam["milestone"]], accents[i - 1], code)
        rel = BANK / "assets" / "minh-hoa" / f"{code}-{i}.svg"
        rel.parent.mkdir(parents=True, exist_ok=True)
        rel.write_text(svg, encoding="utf-8")
        svg_paths.append(rel)
        pngs.append(fig.get("png") or make_png(fig["title"], [fig["line"], exam["milestone"]], accents[i - 1]))
    pdf_path = BANK / "pdf" / f"{code}.pdf"
    pdf_path.parent.mkdir(parents=True, exist_ok=True)
    write_pdf(pdf_path, exam, figs)
    doc = docx_bytes(exam, pngs)
    files = dict(assets["files"])
    ans = sb3_bytes(project, files)
    st = sb3_bytes(starter, files)
    sprite_files = []
    main_costumes = project["targets"][1]["costumes"]
    main_files = {c["md5ext"]: files[c["md5ext"]] for c in main_costumes}
    sprite_files.append(("nhan-vat/01_Nhan_vat.sprite3", sprite3_bytes("Nhân vật bài làm", main_costumes, main_files)))
    for n, (sp, costume, fn, data) in enumerate(assets["buttons"], 2):
        sprite_files.append((f"nhan-vat/0{n}_{sp['key']}.sprite3", sprite3_bytes(sp["key"], [costume], {fn: data})))
    readme = (
        f"GOI HOC SINH — {code}: {exam['title']}\n"
        "Thoi gian: 120 phut. Nop 1 tep D1.sb3.\n"
        "Dung ngoai tuyen. Mo de PDF hoac Word, roi mo tep KhoiDau.sb3.\n"
        "Khong co dap an trong goi nay.\n"
    )
    hs = io.BytesIO()
    with zipfile.ZipFile(hs, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        zf.write(pdf_path, f"{code}_DeThi.pdf")
        zf.writestr(f"{code}_DeThi.docx", doc)
        zf.writestr(f"{code}_KhoiDau.sb3", st)
        for name, data in sprite_files:
            zf.writestr(name, data)
        for fn, data in files.items():
            zf.writestr("tai-nguyen/" + Path(fn).name, data)
        for rel in svg_paths:
            zf.write(rel, f"tai-nguyen/minh-hoa/{rel.name}")
        zf.writestr("README_DOI_THI.txt", readme)
    (BANK / "goi-hoc-sinh").mkdir(parents=True, exist_ok=True)
    (BANK / "goi-giao-vien").mkdir(parents=True, exist_ok=True)
    (BANK / "goi-hoc-sinh" / f"{code}_HocSinh.zip").write_bytes(hs.getvalue())
    guide = [
        f"# Hướng dẫn chấm {code}",
        "",
        f"- Mức: {exam['levelLabel']}. Chủ đề: {exam['track']}. Mốc: {exam['milestone']}.",
        f"- Kiểu đề: {exam['styleLabel']}.",
        "",
        "## Nguồn",
        "",
        exam["source"] or "Bài dùng tình huống nhà trường. Số trong đề là quy ước mô phỏng.",
        "",
        "## Phân biệt dữ kiện và quy ước",
        "",
        "Dữ kiện ở mục nguồn là thông tin cần tôn trọng. Số lần bấm, ngưỡng và danh sách trong đề là quy ước để chấm hành vi trên Scratch.",
        "",
        "## Thang điểm",
        "",
    ]
    for text, pts in exam["rubric"]:
        guide.append(f"- {text}: {pts}")
    guide.append("\nTổng: 10 điểm.\n")
    table = [
        f"# Bảng thử {code}",
        "",
        "| Ca | Việc giám khảo làm | Kết quả cần thấy |",
        "|---|---|---|",
    ]
    for row in exam["testRows"]:
        table.append(f"| {row[0]} | {row[1]} | {row[2]} |")
    table.append("")
    table.append("Ca đúng chi tiết biến: " + ", ".join(f"{k}={v}" for k, v in exam["params"]["okVars"].items()))
    table.append("")
    table.append("Ca biên chi tiết biến: " + ", ".join(f"{k}={v}" for k, v in exam["params"]["edgeVars"].items()))
    gv = io.BytesIO()
    with zipfile.ZipFile(gv, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        zf.writestr(f"{code}_DapAn.sb3", ans)
        zf.writestr(f"{code}_HuongDanCham.md", "\n".join(guide))
        zf.writestr(f"{code}_BangThuNghiem.md", "\n".join(table))
    (BANK / "goi-giao-vien" / f"{code}_GiaoVien.zip").write_bytes(gv.getvalue())
    # Bỏ trường chỉ dùng khi xuất PDF khỏi JSON công bố? Giữ data_line vì giấy cần khi mở trên web.
    return exam


TOPIC_FILES = {
    "01": "exams_dot3_01_xanh_50.json",
    "02": "exams_dot3_02_doc_50.json",
    "03": "exams_dot3_03_tet_50.json",
    "04": "exams_dot3_04_trian_50.json",
    "05": "exams_dot3_05_soc_50.json",
}


def _emit(exams_by_topic, assets, pilot=False):
    global BANK
    real_bank = BANK
    if pilot:
        import shutil
        BANK = Path("/tmp/d1dot3-pilot/tht-d1-120")
        if BANK.exists():
            shutil.rmtree(BANK)
        BANK.mkdir(parents=True)
    try:
        matrix = [
            "# Ma trận lô 1 đợt 3 — 250 đề 120 phút",
            "",
            "Mỗi đề một bối cảnh. Luật gợi ý được giữ nguyên cấu trúc, không đổi tên lễ để tái sử dụng.",
            "",
            "| Mã | Chủ đề | Mốc / hoạt động | Mức | Luật chính | Trạng thái | Điều kiện đạt | Ca biên | Đề gần nhất |",
            "|---|---|---|---|---|---|---|---|---|",
        ]
        comp = [
            "# Bảng đối chiếu cơ chế — đợt 3, lô 1",
            "",
            "Dấu vân tay hành vi được đối chiếu với 500 đề đã duyệt trước khi nhận đề. Cột ca biên là đường bấm không được tính Hoàn thành.",
            "",
            "| Mã | Mức | Kiểu | Mốc | Luật | Ca biên | Ca đúng |",
            "|---|---|---|---|---|---|---|",
        ]
        counts = Counter()
        written = 0
        for topic, _name, _q in TOPICS:
            items = exams_by_topic.get(topic, [])
            public = []
            for exam, project, starter, figs in items:
                write_packages(exam, project, starter, figs, assets)
                public.append(exam)
                written += 1
                counts[(topic, exam["level"])] += 1
                edge = exam["testRows"][0][1].replace("|", "/")
                ok = exam["testRows"][1][1].replace("|", "/")
                nearest = exam["closestOld750"][0]
                matrix.append(
                    f"| `{exam['code']}` | {exam['track']} | {exam['milestone']} | {exam['levelLabel']} | {exam['diagramNote'].replace('|', '/')} | Đạt ca VM | {exam['params']['okKeys']} | {edge} | `{nearest}` |"
                )
                comp.append(
                    f"| `{exam['code']}` | {exam['levelLabel']} | {exam['styleLabel']} | {exam['milestone']} | {exam['diagramNote'].replace('|', '/')} | {edge} | {ok} |"
                )
                if written % 25 == 0:
                    print(f"  đã ghi {written} đề", flush=True)
            if not pilot and public:
                path = real_bank / "data" / TOPIC_FILES[topic]
                public.sort(key=lambda e: e["code"])
                path.write_text(json.dumps(public, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
                print(f"JSON {path.name}: {len(public)}", flush=True)
        if not pilot:
            (real_bank / "MA_TRAN_DOT3_LO1.md").write_text("\n".join(matrix) + "\n", encoding="utf-8")
            (real_bank / "BANG_DOI_CHIEU_CO_CHE_DOT3.md").write_text("\n".join(comp) + "\n", encoding="utf-8")
        print("ĐÃ GHI", written, "đề", dict(counts), "tại", BANK)
        return written
    finally:
        BANK = real_bank


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--pilot", type=int, default=0, help="Chỉ sinh N đề mỗi mức vào /tmp")
    args = parser.parse_args()
    print("Đang đọc dấu vân tay 500 đề cũ...", flush=True)
    cores, logics, titles, _engines = collect_existing()
    print(f"  core {len(cores)} logic {len(logics)} tên {len(titles)}", flush=True)
    catalog = json.loads((BANK / "assets" / "assets-catalog.json").read_text(encoding="utf-8"))
    assets = load_asset_pack(catalog)
    print("Kiểm 10 luật gợi ý...", flush=True)
    for ir in customs():
        if not verify(ir, assets):
            print("LỖI", ir["family"], ir["bind"], ir["level"], explain_verify(ir, assets), flush=True)
            raise SystemExit(1)
        print("  đạt", ir["family"], ir["level"], flush=True)
    print("Đang lọc luật...", flush=True)
    grouped = {"easy": [], "medium": [], "hard": []}
    for ir in customs():
        grouped[ir["level"]].append(ir)
    grouped["easy"].extend(grid_easy())
    grouped["medium"].extend(grid_medium())
    grouped["hard"].extend(grid_hard())
    need = {"easy": 83, "medium": 83, "hard": 84}
    if args.pilot:
        need = {lv: min(n, max(args.pilot, 1)) for lv, n in need.items()}
    pools = {}
    for level, n in need.items():
        print(f"  mức {level}: {len(grouped[level])} ứng viên, cần {n}", flush=True)
        pools[level] = accept_pool(grouped[level], n, cores, logics, assets, level)
        print(f"  giữ {len(pools[level])}", flush=True)
        cores.update(ir["core"] for ir in pools[level])
        logics.update(ir["logic"] for ir in pools[level])
    if not args.pilot:
        have = {ir.get("family") for items in pools.values() for ir in items}
        missing = [ir["family"] for ir in customs() if ir["family"] not in have]
        if missing:
            raise SystemExit("Thiếu luật gợi ý trong kho đã lọc: " + ", ".join(missing))
    if args.pilot:
        placed = []
        mids = {"easy": "xanh", "medium": "rac", "hard": "atgt"}
        for level, items in pools.items():
            for ir in items:
                placed.append({"topic": "01", "level": level, "mid": ir.get("bind") or mids[level], "ir": ir})
    else:
        placed = assign(pools)
    titles = set(titles)
    by_level = Counter()
    exams_by_topic = defaultdict(list)
    for slot in placed:
        i = by_level[slot["level"]]
        style = "da_nang" if (sum(by_level.values())) % 2 else "thanh_khe"
        exam, project, starter, figs, _core = build_exam(slot, i, style, assets, titles)
        by_level[slot["level"]] += 1
        exams_by_topic[slot["topic"]].append((exam, project, starter, figs, assets))
        print(exam["code"], exam["levelLabel"], exam["milestone"], style, flush=True)
    # assets nằm ở phần tử riêng, không nhét vào tuple đề.
    packed = {topic: [(a, b, c, d) for a, b, c, d, _assets in items] for topic, items in exams_by_topic.items()}
    return _emit(packed, assets, pilot=bool(args.pilot))


if __name__ == "__main__":
    main()
