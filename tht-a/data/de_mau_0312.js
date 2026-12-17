/* Đề mẫu hội thi cấp trường; dữ liệu đóng gói cho file://. */
(function (root) {
  const data = {
  "format": "tht-a-de-ngoai",
  "version": 1,
  "exam": {
    "title": "Đề mẫu Hội thi cấp trường 03/12/2026",
    "code": "0312",
    "year": "2026-2027",
    "date": "03/12/2026",
    "levelLabel": "Cấp trường",
    "duration": 60,
    "totalPoints": 10,
    "scaleDesc": "2 + 3 + 3 + 2 = 10 điểm",
    "headerLeft": [
      "UBND PHƯỜNG THANH KHÊ",
      "TRƯỜNG TH HUỲNH NGỌC HUỆ",
      "───────────"
    ],
    "headerRight": [
      "ĐỀ THI TIN HỌC TRẺ CẤP TRƯỜNG",
      "NĂM HỌC 2026 - 2027",
      "Ngày: 03/12/2026 - Thời gian làm bài: 60 phút"
    ],
    "overviewTitle": "Tổng quan về bài thi",
    "overviewColumns": [
      "TT",
      "Tên bài",
      "Tên tệp kết quả",
      "Điểm"
    ],
    "overview": [
      {
        "no": 1,
        "title": "Vé tham quan",
        "resultFile": "vethamquan.*",
        "points": 2
      },
      {
        "no": 2,
        "title": "Ba que tính",
        "resultFile": "tamgiac.*",
        "points": 3
      },
      {
        "no": 3,
        "title": "Chú heo đất của bé An",
        "resultFile": "heodat.*",
        "points": 3
      },
      {
        "no": 4,
        "title": "Ngày hội đọc sách",
        "resultFile": "docsach.*",
        "points": 2
      }
    ],
    "generalRequirementsTitle": "Yêu cầu chung:",
    "generalRequirements": [
      "Tạo thư mục có tên là số báo danh ở ngoài màn hình nền Desktop.",
      "Ví dụ: Học sinh có số báo danh là HNH006 thì tạo thư mục Desktop\\HNH006.",
      "Các bài làm được lưu trong thư mục vừa tạo, đặt tên tệp đúng như cột “Tên tệp kết quả” (ví dụ: vethamquan.sb3 hoặc vethamquan.py).",
      "Với Scratch: dùng khối hỏi và đợi để nhập lần lượt từng số, dùng khối nói để đưa ra kết quả (bài có hai kết quả thì nói kết quả thứ nhất trong 2 giây rồi nói kết quả thứ hai). Với Python: mỗi số nhập trên một dòng. Chỉ đưa ra đúng kết quả mà đề yêu cầu, không in thêm chữ khác."
    ],
    "endLine": "---------- HẾT ----------",
    "items": [
      {
        "points": 2,
        "problem": {
          "id": "MAU0312-1",
          "language": "python",
          "title": "Vé tham quan",
          "filename": "vethamquan.*",
          "difficulty": "easy",
          "category": "thuc-te",
          "outputType": "number",
          "largeLimit": false,
          "story": "Cuối tuần, trường tổ chức cho các bạn đi tham quan Bảo tàng Điêu khắc Chăm. Đoàn tham quan gồm a bạn học sinh và b người lớn (thầy cô và phụ huynh). Giá vé của mỗi bạn học sinh là 15000 đồng, giá vé của mỗi người lớn là 30000 đồng.",
          "requirement": "Sử dụng ngôn ngữ lập trình Scratch hoặc Python để tính tổng số tiền mua vé cho cả đoàn.",
          "inputDesc": "Dòng 1 ghi số nguyên dương a (1 ≤ a ≤ 1000).\nDòng 2 ghi số tự nhiên b (0 ≤ b ≤ 100).",
          "outputDesc": "Một dòng ghi tổng số tiền mua vé (chỉ ghi số, không ghi đơn vị, không dùng dấu chấm ngăn cách).",
          "constraints": "1 <= a <= 1000; 0 <= b <= 100.",
          "subtests": [],
          "examples": [
            {
              "input": "35\n3",
              "output": "615000",
              "explanation": "Vé học sinh: 35 × 15000 = 525000\nVé người lớn: 3 × 30000 = 90000\nTổng: 525000 + 90000 = 615000"
            }
          ],
          "steps": [],
          "solution": "# Bài 1: VÉ THAM QUAN\na = int(input())   # số học sinh\nb = int(input())   # số người lớn\ntien = a * 15000 + b * 30000\nprint(tien)",
          "tests": [
            {
              "input": "1\n0",
              "output": "15000"
            },
            {
              "input": "3\n2",
              "output": "105000"
            },
            {
              "input": "35\n3",
              "output": "615000"
            },
            {
              "input": "42\n4",
              "output": "750000"
            },
            {
              "input": "1000\n100",
              "output": "18000000"
            },
            {
              "input": "1\n100",
              "output": "3015000"
            },
            {
              "input": "28\n1",
              "output": "450000"
            },
            {
              "input": "999\n99",
              "output": "17955000"
            },
            {
              "input": "500\n0",
              "output": "7500000"
            },
            {
              "input": "123\n45",
              "output": "3195000"
            }
          ],
          "testCount": 10,
          "originalHeading": "Câu 1 (2 điểm): VÉ THAM QUAN"
        }
      },
      {
        "points": 3,
        "problem": {
          "id": "MAU0312-2",
          "language": "python",
          "title": "Ba que tính",
          "filename": "tamgiac.*",
          "difficulty": "medium",
          "category": "so-hoc",
          "outputType": "string",
          "largeLimit": false,
          "story": "Trong giờ Toán, cô giáo phát cho Minh ba que tính có độ dài lần lượt là a, b, c (xăng-ti-mét). Minh muốn đặt ba que nối đầu với nhau để tạo thành một hình tam giác.\nCô gợi ý: ba que tạo được tam giác khi mỗi que đều ngắn hơn tổng độ dài của hai que còn lại. Khi đã tạo được tam giác thì:\n+ Nếu ba que dài bằng nhau, đó là tam giác đều.\n+ Nếu chỉ có đúng hai que dài bằng nhau, đó là tam giác cân.\n+ Nếu ba que dài khác nhau, đó là tam giác thường.",
          "requirement": "Sử dụng ngôn ngữ lập trình Scratch hoặc Python để giúp Minh cho biết ba que tính có tạo thành tam giác không, nếu có thì đó là loại tam giác nào.",
          "inputDesc": "Dòng 1, dòng 2, dòng 3 lần lượt ghi các số nguyên dương a, b, c (mỗi số từ 1 đến 1000).",
          "outputDesc": "Một dòng ghi đúng một trong bốn thông báo sau:\n+ Không phải tam giác nếu ba que không tạo thành tam giác;\n+ Tam giác đều, Tam giác cân hoặc Tam giác thường tùy theo loại tam giác.",
          "constraints": "1 <= a, b, c <= 1000.",
          "subtests": [],
          "examples": [
            {
              "input": "3\n4\n5",
              "output": "Tam giác thường",
              "explanation": "3 < 4 + 5; 4 < 3 + 5; 5 < 3 + 4 nên tạo được tam giác. Ba que dài khác nhau."
            },
            {
              "input": "5\n8\n5",
              "output": "Tam giác cân",
              "explanation": "Tạo được tam giác, có đúng hai que dài 5 cm."
            },
            {
              "input": "2\n3\n10",
              "output": "Không phải tam giác",
              "explanation": "Que dài 10 cm không ngắn hơn 2 + 3 = 5."
            }
          ],
          "steps": [],
          "solution": "# Bài 2: BA QUE TÍNH\na = int(input())\nb = int(input())\nc = int(input())\nif a + b <= c or a + c <= b or b + c <= a:\n    print(\"Không phải tam giác\")\nelif a == b and b == c:\n    print(\"Tam giác đều\")\nelif a == b or b == c or a == c:\n    print(\"Tam giác cân\")\nelse:\n    print(\"Tam giác thường\")",
          "tests": [
            {
              "input": "3\n4\n5",
              "output": "Tam giác thường"
            },
            {
              "input": "5\n5\n5",
              "output": "Tam giác đều"
            },
            {
              "input": "5\n5\n8",
              "output": "Tam giác cân"
            },
            {
              "input": "1\n2\n3",
              "output": "Không phải tam giác"
            },
            {
              "input": "2\n3\n10",
              "output": "Không phải tam giác"
            },
            {
              "input": "7\n4\n7",
              "output": "Tam giác cân"
            },
            {
              "input": "1000\n1000\n1",
              "output": "Tam giác cân"
            },
            {
              "input": "6\n6\n12",
              "output": "Không phải tam giác"
            },
            {
              "input": "10\n20\n15",
              "output": "Tam giác thường"
            },
            {
              "input": "500\n1\n500",
              "output": "Tam giác cân"
            }
          ],
          "testCount": 10,
          "originalHeading": "Câu 2 (3 điểm): BA QUE TÍNH"
        }
      },
      {
        "points": 3,
        "problem": {
          "id": "MAU0312-3",
          "language": "python",
          "title": "Chú heo đất của bé An",
          "filename": "heodat.*",
          "difficulty": "medium",
          "category": "day-so",
          "outputType": "multi_line",
          "largeLimit": false,
          "story": "Đầu năm học, bé An được mẹ tặng một chú heo đất tròn xoe, xinh xắn. An tự hứa sẽ tập thói quen tiết kiệm thật đều đặn: ngày đầu tiên An bỏ vào heo đất a nghìn đồng; từ ngày thứ hai trở đi, mỗi ngày An bỏ vào nhiều hơn ngày liền trước d nghìn đồng. Chẳng hạn, với a = 2 và d = 3, số tiền An bỏ vào mỗi ngày lần lượt là: 2, 5, 8, 11, 14, … (nghìn đồng).\nSau n ngày kiên trì, An rất tò mò muốn biết: ngày cuối cùng mình đã bỏ vào bao nhiêu tiền, và chú heo đất đã “ăn no” được tất cả bao nhiêu tiền.",
          "requirement": "Sử dụng ngôn ngữ lập trình Scratch hoặc Python để giúp An tính số tiền bỏ vào ngày cuối cùng và tổng số tiền trong heo đất sau n ngày.",
          "inputDesc": "Dòng 1, dòng 2, dòng 3 lần lượt ghi các số nguyên dương a, d, n (mỗi số từ 1 đến 100).",
          "outputDesc": "Dòng 1 ghi số tiền An bỏ vào ngày cuối cùng; dòng 2 ghi tổng số tiền trong heo đất sau n ngày (chỉ ghi số, không ghi đơn vị).",
          "constraints": "1 <= a, d, n <= 100.",
          "subtests": [],
          "examples": [
            {
              "input": "2\n3\n5",
              "output": "14\n40",
              "explanation": "Số tiền 5 ngày: 2, 5, 8, 11, 14.\nNgày cuối: 14\nTổng: 40"
            }
          ],
          "steps": [],
          "solution": "# Bài 3: CHÚ HEO ĐẤT CỦA BÉ AN\na = int(input())   # số tiền bỏ vào ngày đầu tiên (nghìn đồng)\nd = int(input())   # mỗi ngày bỏ nhiều hơn ngày trước d nghìn đồng\nn = int(input())   # số ngày\ncuoi = a + (n - 1) * d          # số tiền bỏ vào ngày cuối cùng\ntong = (a + cuoi) * n // 2      # tổng = (đầu + cuối) × số ngày : 2\nprint(cuoi)\nprint(tong)",
          "tests": [
            {
              "input": "2\n3\n5",
              "output": "14\n40"
            },
            {
              "input": "1\n1\n1",
              "output": "1\n1"
            },
            {
              "input": "5\n2\n10",
              "output": "23\n140"
            },
            {
              "input": "10\n5\n4",
              "output": "25\n70"
            },
            {
              "input": "100\n100\n100",
              "output": "10000\n505000"
            },
            {
              "input": "7\n3\n1",
              "output": "7\n7"
            },
            {
              "input": "1\n1\n100",
              "output": "100\n5050"
            },
            {
              "input": "3\n4\n20",
              "output": "79\n820"
            },
            {
              "input": "50\n10\n7",
              "output": "110\n560"
            },
            {
              "input": "12\n9\n33",
              "output": "300\n5148"
            }
          ],
          "testCount": 10,
          "originalHeading": "Câu 3 (3 điểm): CHÚ HEO ĐẤT CỦA BÉ AN"
        }
      },
      {
        "points": 2,
        "problem": {
          "id": "MAU0312-4",
          "language": "python",
          "title": "Ngày hội đọc sách",
          "filename": "docsach.*",
          "difficulty": "easy",
          "category": "thoi-gian",
          "outputType": "multi_line",
          "largeLimit": false,
          "story": "Hưởng ứng Ngày hội đọc sách, mỗi bạn nhỏ trong trường được phát một cuốn sổ nhỏ để ghi lại thời gian đọc sách mỗi ngày. Cuối tháng, bạn Bin cộng lại và vui sướng thấy mình đã đọc được tất cả m phút.\nCô thủ thư muốn ghi thành tích của Bin lên bảng vinh danh theo dạng “giờ và phút”: cứ đủ 60 phút thì gom thành 1 giờ, số phút còn lại chưa đủ 1 giờ thì giữ nguyên là phút.",
          "requirement": "Sử dụng ngôn ngữ lập trình Scratch hoặc Python để đổi m phút thành số giờ và số phút còn lại giúp cô thủ thư.",
          "inputDesc": "Một dòng ghi số nguyên dương m (1 ≤ m ≤ 10000).",
          "outputDesc": "Dòng 1 ghi số giờ; dòng 2 ghi số phút còn lại (từ 0 đến 59).",
          "constraints": "1 <= m <= 10000.",
          "subtests": [],
          "examples": [
            {
              "input": "135",
              "output": "2\n15",
              "explanation": "135 phút = 60 + 60 + 15, tức 2 giờ 15 phút."
            },
            {
              "input": "600",
              "output": "10\n0",
              "explanation": "600 : 60 = 10, không dư: 10 giờ 0 phút."
            }
          ],
          "steps": [],
          "solution": "# Bài 4: NGÀY HỘI ĐỌC SÁCH\nm = int(input())   # tổng số phút đọc sách\ngio = m // 60      # chia lấy phần nguyên: số giờ trọn vẹn\nphut = m % 60      # chia lấy phần dư: số phút còn lại\nprint(gio)\nprint(phut)",
          "tests": [
            {
              "input": "135",
              "output": "2\n15"
            },
            {
              "input": "60",
              "output": "1\n0"
            },
            {
              "input": "59",
              "output": "0\n59"
            },
            {
              "input": "150",
              "output": "2\n30"
            },
            {
              "input": "1",
              "output": "0\n1"
            },
            {
              "input": "10000",
              "output": "166\n40"
            },
            {
              "input": "61",
              "output": "1\n1"
            },
            {
              "input": "600",
              "output": "10\n0"
            },
            {
              "input": "3599",
              "output": "59\n59"
            },
            {
              "input": "754",
              "output": "12\n34"
            }
          ],
          "testCount": 10,
          "originalHeading": "Câu 4 (2 điểm): NGÀY HỘI ĐỌC SÁCH"
        }
      }
    ]
  },
  "sources": {
    "examText": "Bản đề thầy Tú nộp trường duyệt: De-Hoi-thi-0312-ban-nop-truong.docx (tiêu đề, phần tổng quan, yêu cầu chung, nội dung 4 câu, ví dụ, điểm 2 + 3 + 3 + 2).",
    "solutionAndTests": "Bản soạn trước đó gồm Dap_an_THT_cap_truong_2026.docx, thư mục solutions/ và tests/. Đã chạy lại 4 lời giải trên 40 test, khớp 40/40. Bản nộp trường không có đáp án.",
    "derived": "constraints được lấy từ giới hạn ghi trong phần Dữ liệu vào của bản nộp trường; difficulty, category, outputType do MG gán để khớp định dạng ngân hàng; subtests và steps để trống vì đề gốc không có."
  }
}
;
  if (typeof module === "object" && module.exports) module.exports = data;
  else root.THT_SAMPLE_0312 = data;
})(globalThis);
